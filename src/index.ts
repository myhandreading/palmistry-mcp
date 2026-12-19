#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { startHttpServer } from "./http.js";
import { createPalmistryServer } from "./server.js";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const useHttp =
    args.includes("--http") ||
    (process.env.MCP_TRANSPORT ?? "").toLowerCase() === "http";

  if (useHttp) {
    const running = await startHttpServer();
    const shutdown = async () => {
      console.error("[palmistry-mcp] Shutting down HTTP server...");
      await running.close();
      process.exit(0);
    };
    process.on("SIGINT", () => void shutdown());
    process.on("SIGTERM", () => void shutdown());
    return;
  }

  const server = createPalmistryServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("[palmistry-mcp] Running in Stdio MCP mode");
}

main().catch((err) => {
  console.error("[palmistry-mcp] Fatal startup error:", err);
  process.exit(1);
});
