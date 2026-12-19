import http, { type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import {
  createPalmistryServer,
  SERVER_NAME,
  SERVER_VERSION,
} from "./server.js";

export interface HttpServerOptions {
  host?: string;
  port?: number;
  rateLimitWindowMs?: number;
  rateLimitMaxRequests?: number;
  maxBodyBytes?: number;
}

export interface RunningHttpServer {
  server: http.Server;
  host: string;
  port: number;
  close: () => Promise<void>;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

function setCorsHeaders(res: ServerResponse): void {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Accept, Mcp-Session-Id, Last-Event-ID, Authorization"
  );
  res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim().length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket.remoteAddress ?? "unknown";
}

async function readJsonBody(
  req: IncomingMessage,
  maxBytes: number
): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on("data", (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        reject(new Error("PAYLOAD_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) {
        resolve(undefined);
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });

    req.on("error", (err) => reject(err));
  });
}

function writeJson(
  res: ServerResponse,
  statusCode: number,
  payload: unknown
): void {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

export async function startHttpServer(
  options: HttpServerOptions = {}
): Promise<RunningHttpServer> {
  const host = options.host ?? process.env.HOST ?? "127.0.0.1";
  const envPort = process.env.PORT ? Number.parseInt(process.env.PORT, 10) : 3002;
  const port =
    options.port !== undefined
      ? options.port
      : Number.isFinite(envPort)
        ? envPort
        : 3002;
  const windowMs = options.rateLimitWindowMs ?? 60_000;
  const maxRequests = options.rateLimitMaxRequests ?? 120;
  const maxBodyBytes = options.maxBodyBytes ?? 256 * 1024;

  const rateBuckets = new Map<string, RateBucket>();

  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [ip, bucket] of rateBuckets.entries()) {
      if (bucket.resetAt <= now) {
        rateBuckets.delete(ip);
      }
    }
  }, windowMs);
  cleanupTimer.unref();

  function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
    const now = Date.now();
    const existing = rateBuckets.get(ip);
    if (!existing || existing.resetAt <= now) {
      rateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
      return { allowed: true, retryAfterSec: 0 };
    }
    if (existing.count >= maxRequests) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }
    existing.count += 1;
    return { allowed: true, retryAfterSec: 0 };
  }

  const server = http.createServer(async (req, res) => {
    setCorsHeaders(res);

    const urlPath = (req.url ?? "/").split("?")[0];
    const method = (req.method ?? "GET").toUpperCase();

    if (method === "OPTIONS") {
      res.statusCode = 204;
      res.end();
      return;
    }

    if (urlPath === "/health" && method === "GET") {
      writeJson(res, 200, {
        status: "ok",
        service: SERVER_NAME,
        version: SERVER_VERSION,
      });
      return;
    }

    if (urlPath === "/mcp") {
      const ip = getClientIp(req);
      const rate = checkRateLimit(ip);
      if (!rate.allowed) {
        res.setHeader("Retry-After", String(rate.retryAfterSec));
        writeJson(res, 429, {
          jsonrpc: "2.0",
          error: {
            code: -32000,
            message: "Too many requests. Please slow down and retry shortly.",
          },
          id: null,
        });
        return;
      }

      if (method === "POST") {
        let parsedBody: unknown;
        try {
          parsedBody = await readJsonBody(req, maxBodyBytes);
        } catch (err) {
          const message =
            err instanceof Error && err.message === "PAYLOAD_TOO_LARGE"
              ? "Request body too large"
              : "Invalid JSON payload";
          const code =
            err instanceof Error && err.message === "PAYLOAD_TOO_LARGE"
              ? 413
              : 400;
          writeJson(res, code, {
            jsonrpc: "2.0",
            error: { code: -32700, message },
            id: null,
          });
          return;
        }

        const mcpServer = createPalmistryServer();
        const transport = new StreamableHTTPServerTransport({
          sessionIdGenerator: undefined,
        });

        let cleanedUp = false;
        const cleanup = async () => {
          if (cleanedUp) return;
          cleanedUp = true;
          try {
            await transport.close();
          } catch {
            // ignore cleanup errors on disconnect
          }
          try {
            await mcpServer.close();
          } catch {
            // ignore cleanup errors on disconnect
          }
        };

        res.on("close", () => {
          void cleanup();
        });

        try {
          await mcpServer.connect(transport);
          await transport.handleRequest(req, res, parsedBody);
        } catch (err) {
          console.error("[palmistry-mcp] HTTP /mcp error:", err);
          if (!res.headersSent) {
            writeJson(res, 500, {
              jsonrpc: "2.0",
              error: { code: -32603, message: "Internal server error" },
              id: null,
            });
          }
          await cleanup();
        }
        return;
      }

      if (method === "GET" || method === "DELETE") {
        res.setHeader("Allow", "POST, OPTIONS");
        writeJson(res, 405, {
          jsonrpc: "2.0",
          error: {
            code: -32000,
            message:
              "Method not allowed in stateless Streamable HTTP mode. Use POST /mcp for JSON-RPC requests.",
          },
          id: null,
        });
        return;
      }
    }

    writeJson(res, 404, {
      error: "Not Found",
      endpoints: ["/health", "/mcp"],
    });
  });

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, host, () => {
      server.removeListener("error", reject);
      resolve();
    });
  });

  const addr = server.address() as AddressInfo;
  const boundPort = addr?.port ?? port;

  console.error(
    `[palmistry-mcp] Streamable HTTP listening on http://${host}:${boundPort} (endpoints: /mcp, /health)`
  );

  return {
    server,
    host,
    port: boundPort,
    close: async () => {
      clearInterval(cleanupTimer);
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
    },
  };
}
