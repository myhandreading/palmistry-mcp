import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { startHttpServer, type RunningHttpServer } from "../src/http.js";
import { FEATURE_KEYS } from "../src/knowledge/featuresAndMounts.js";
import { MYHANDREADING_URLS } from "../src/knowledge/links.js";
import { runAnalyzePalmLines } from "../src/tools/analyzePalmLines.js";
import { runClassifyHandShape } from "../src/tools/classifyHandShape.js";
import { runLookupPalmFeature } from "../src/tools/lookupPalmFeature.js";
import { runPalmCompatibility } from "../src/tools/palmCompatibility.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

const ALLOWED_MYHANDREADING_URLS = new Set<string>(
  Object.values(MYHANDREADING_URLS)
);

function assertOnlyAllowedUrls(markdown: string) {
  const matches = markdown.match(/https:\/\/myhandreading\.com[^\s)"'`<>]*/g) ?? [];
  expect(matches.length).toBeGreaterThan(0);
  for (const url of matches) {
    expect(ALLOWED_MYHANDREADING_URLS.has(url)).toBe(true);
  }
}

describe("classify_hand_shape", () => {
  it("classifies all five canonical hand shape archetypes", () => {
    expect(
      runClassifyHandShape({ palm_shape: "square", finger_length: "short" }).summary.archetype
    ).toBe("earth");
    expect(
      runClassifyHandShape({ palm_shape: "rectangular", finger_length: "short" }).summary.archetype
    ).toBe("fire");
    expect(
      runClassifyHandShape({ palm_shape: "square", finger_length: "long" }).summary.archetype
    ).toBe("air");
    expect(
      runClassifyHandShape({ palm_shape: "rectangular", finger_length: "long" }).summary.archetype
    ).toBe("water");
    expect(
      runClassifyHandShape({ palm_shape: "oval", finger_length: "balanced" }).summary.archetype
    ).toBe("wood");
  });

  it("handles optional flexibility, dominant_hand, and blend nuances with allowed URLs", () => {
    const res = runClassifyHandShape({
      palm_shape: "square",
      finger_length: "balanced",
      flexibility: "flexible",
      dominant_hand: "left",
    });
    expect(res.summary.archetype).toBe("air");
    expect(res.markdown).toContain("Earth-like steadiness");
    expect(res.markdown).toContain("Dominant hand noted as left");
    expect(res.markdown).toContain(MYHANDREADING_URLS.palmistry);
    expect(res.markdown).toContain(MYHANDREADING_URLS.scanner);
    expect(res.markdown).toContain("entertainment");
    assertOnlyAllowedUrls(res.markdown);
  });
});

describe("analyze_palm_lines", () => {
  it("analyzes full major/minor lines and special marks with synergy and myth checks", () => {
    const res = runAnalyzePalmLines({
      dominant_hand: "right",
      is_active_hand: true,
      hand_shape: "air",
      life_line: {
        curve: "wide",
        depth: "deep",
        length: "short",
        trait: "broken_overlapping",
      },
      heart_line: {
        shape: "curved_upward",
        ending_under: "between_index_middle",
        trait: "forked_tip",
      },
      head_line: {
        slope: "straight",
        start_with_life_line: "slight_gap",
        trait: "writers_fork",
      },
      fate_money_line: {
        presence: "starts_mid_palm",
        money_triangle: "closed",
      },
      sun_line: {
        presence: "absent",
      },
      marriage_line: {
        pattern: "single_deep",
        position: "middle",
      },
      special_marks: ["letter_m", "mystic_cross", "mars_guardian_line"],
    });

    expect(res.summary.analyzed_lines).toEqual([
      "life_line",
      "heart_line",
      "head_line",
      "fate_money_line",
      "sun_line",
      "marriage_line",
    ]);
    expect(res.markdown).toContain("zero connection to lifespan");
    expect(res.markdown).toContain("NEVER predicts lifespan");
    expect(res.markdown).toContain("Not a prerequisite for success".toLowerCase().replace("not", "not"));
    expect(res.markdown).toContain("Letter M in the Palm");
    expect(res.markdown).toContain("Mystic Cross");
    expect(res.markdown).toContain("Mars / Guardian (Sister) Line");
    assertOnlyAllowedUrls(res.markdown);
  });

  it("handles minimal empty-line input gracefully without crashing", () => {
    const res = runAnalyzePalmLines({
      dominant_hand: "left",
      is_active_hand: false,
    });
    expect(res.summary.analyzed_lines).toEqual([]);
    expect(res.markdown).toContain("Passive / Non-Dominant");
    expect(res.markdown).toContain(MYHANDREADING_URLS.photoGuide);
    assertOnlyAllowedUrls(res.markdown);
  });
});

describe("lookup_palm_feature", () => {
  it("resolves every canonical feature key", () => {
    expect(FEATURE_KEYS.length).toBeGreaterThanOrEqual(20);
    for (const key of FEATURE_KEYS) {
      const res = runLookupPalmFeature({ feature: key });
      expect(res.summary.matched).toBe(true);
      expect(res.summary.feature_key).toBe(key);
      assertOnlyAllowedUrls(res.markdown);
    }
  });

  it("supports fuzzy natural-language queries and unknown fallbacks", () => {
    const fuzzy = runLookupPalmFeature({ feature: "Simian Line" });
    expect(fuzzy.summary.matched).toBe(true);
    expect(fuzzy.summary.feature_key).toBe("simian_line");

    const mount = runLookupPalmFeature({ feature: "Mount of Venus" });
    expect(mount.summary.matched).toBe(true);
    expect(mount.summary.feature_key).toBe("mount_of_venus");

    const handRule = runLookupPalmFeature({ feature: "left vs right" });
    expect(handRule.summary.matched).toBe(true);
    expect(handRule.summary.feature_key).toBe("left_vs_right_hand");

    const missing = runLookupPalmFeature({ feature: "zzzz-unknown-crease-xyz" });
    expect(missing.summary.matched).toBe(false);
    expect(missing.summary.suggestions.length).toBeGreaterThan(0);
    assertOnlyAllowedUrls(missing.markdown);
  });
});

describe("palm_compatibility", () => {
  it("evaluates elemental synergy, heart/head dynamics, and verified match links", () => {
    const res = runPalmCompatibility({
      person_a: {
        hand_shape: "fire",
        heart_line_style: "curved_expressive",
        head_line_style: "creative_sloping",
      },
      person_b: {
        hand_shape: "water",
        heart_line_style: "straight_action",
        head_line_style: "analytical_straight",
      },
    });
    expect(res.summary.dynamic_label).toBe("Steam & Transformation");
    expect(res.markdown).toContain("Complementary expression gap");
    expect(res.markdown).toContain("Complementary thinking styles");
    expect(res.markdown).toContain(MYHANDREADING_URLS.match);
    expect(res.markdown).toContain(MYHANDREADING_URLS.scanner);
    assertOnlyAllowedUrls(res.markdown);
  });

  it("supports Wood element combinations symmetrically", () => {
    const ab = runPalmCompatibility({
      person_a: {
        hand_shape: "wood",
        heart_line_style: "balanced_forked",
        head_line_style: "analytical_straight",
      },
      person_b: {
        hand_shape: "earth",
        heart_line_style: "balanced_forked",
        head_line_style: "analytical_straight",
      },
    });
    const ba = runPalmCompatibility({
      person_a: {
        hand_shape: "earth",
        heart_line_style: "balanced_forked",
        head_line_style: "analytical_straight",
      },
      person_b: {
        hand_shape: "wood",
        heart_line_style: "balanced_forked",
        head_line_style: "analytical_straight",
      },
    });
    expect(ab.summary.dynamic_label).toBe("Roots & Growth");
    expect(ba.summary.dynamic_label).toBe("Roots & Growth");
  });
});

describe("Stdio MCP transport end-to-end", () => {
  it("handshakes cleanly over stdio and lists all 4 tools, resources, and prompts", async () => {
    const transport = new StdioClientTransport({
      command: process.execPath,
      args: [path.join(PROJECT_ROOT, "dist/index.js")],
      stderr: "pipe",
    });

    const client = new Client({
      name: "palmistry-mcp-test-client",
      version: "0.1.0",
    });

    await client.connect(transport);
    try {
      const tools = await client.listTools();
      const toolNames = tools.tools.map((t) => t.name).sort();
      expect(toolNames).toEqual([
        "analyze_palm_lines",
        "classify_hand_shape",
        "lookup_palm_feature",
        "palm_compatibility",
      ]);

      const resources = await client.listResources();
      expect(resources.resources.map((r) => r.uri)).toContain(
        "palmistry://guide/overview"
      );

      const prompts = await client.listPrompts();
      expect(prompts.prompts.map((p) => p.name)).toContain(
        "palmistry-photo-reading"
      );

      const callRes = await client.callTool({
        name: "classify_hand_shape",
        arguments: { palm_shape: "square", finger_length: "short" },
      });
      const textContent = (callRes.content as Array<{ type: string; text: string }>)[0]?.text ?? "";
      expect(textContent).toContain("Earth Hand");
    } finally {
      await client.close();
    }
  });
});

describe("Streamable HTTP transport end-to-end", () => {
  let running: RunningHttpServer;
  let baseUrl: string;

  beforeAll(async () => {
    running = await startHttpServer({
      host: "127.0.0.1",
      port: 0,
      rateLimitMaxRequests: 50,
    });
    baseUrl = `http://${running.host}:${running.port}`;
  });

  afterAll(async () => {
    await running.close();
  });

  it("responds 200 OK on GET /health", async () => {
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({
      status: "ok",
      service: "@myhandreading/palmistry-mcp",
      version: "0.1.0",
    });
  });

  it("serves discovery metadata at GET / and server-card at GET /.well-known/mcp/server-card.json", async () => {
    const rootRes = await fetch(`${baseUrl}/`);
    expect(rootRes.status).toBe(200);
    const rootJson = await rootRes.json();
    expect(rootJson.name).toBe("@myhandreading/palmistry-mcp");
    expect(rootJson.website).toBe(MYHANDREADING_URLS.home);
    expect(rootJson.homepage).toBe(MYHANDREADING_URLS.scanner);
    expect(rootJson.repository).toBe("https://github.com/myhandreading/palmistry-mcp");
    expect(rootJson.tools).toHaveLength(4);

    const cardRes = await fetch(`${baseUrl}/.well-known/mcp/server-card.json`);
    expect(cardRes.status).toBe(200);
    const cardJson = await cardRes.json();
    expect(cardJson.serverInfo.homepage).toBe(MYHANDREADING_URLS.scanner);
    expect(cardJson.serverInfo.website).toBe(MYHANDREADING_URLS.home);
    expect(cardJson.serverInfo.repository).toBe(
      "https://github.com/myhandreading/palmistry-mcp"
    );
    expect(cardJson.tools).toHaveLength(4);
  });

  it("supports CORS preflight and rejects GET /mcp in stateless mode", async () => {
    const optRes = await fetch(`${baseUrl}/mcp`, { method: "OPTIONS" });
    expect(optRes.status).toBe(204);
    expect(optRes.headers.get("access-control-allow-origin")).toBe("*");

    const getRes = await fetch(`${baseUrl}/mcp`, { method: "GET" });
    expect(getRes.status).toBe(405);
  });

  it("handles initialize, tools/list, and tools/call over POST /mcp", async () => {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    };

    const parseMcpResponse = async (res: Response) => {
      const contentType = res.headers.get("content-type") ?? "";
      const text = await res.text();
      if (contentType.includes("text/event-stream")) {
        const dataLine = text
          .split("\n")
          .find((line) => line.startsWith("data:"));
        return JSON.parse((dataLine ?? "").replace(/^data:\s*/, ""));
      }
      return JSON.parse(text);
    };

    const initRes = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2025-03-26",
          capabilities: {},
          clientInfo: { name: "http-test", version: "1.0.0" },
        },
      }),
    });
    expect(initRes.status).toBe(200);
    const initJson = await parseMcpResponse(initRes);
    expect(initJson.result.serverInfo.name).toBe("@myhandreading/palmistry-mcp");

    const listRes = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 2,
        method: "tools/list",
        params: {},
      }),
    });
    expect(listRes.status).toBe(200);
    const listJson = await parseMcpResponse(listRes);
    const names = listJson.result.tools.map((t: { name: string }) => t.name).sort();
    expect(names).toEqual([
      "analyze_palm_lines",
      "classify_hand_shape",
      "lookup_palm_feature",
      "palm_compatibility",
    ]);

    const callRes = await fetch(`${baseUrl}/mcp`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: {
          name: "lookup_palm_feature",
          arguments: { feature: "money_triangle" },
        },
      }),
    });
    expect(callRes.status).toBe(200);
    const callJson = await parseMcpResponse(callRes);
    expect(callJson.result.content[0].text).toContain("Money Triangle");
    expect(callJson.result.content[0].text).toContain(MYHANDREADING_URLS.moneyLine);
  });

  it("enforces basic rate limiting on /mcp", async () => {
    const tight = await startHttpServer({
      host: "127.0.0.1",
      port: 0,
      rateLimitMaxRequests: 2,
      rateLimitWindowMs: 60_000,
    });
    try {
      const url = `http://${tight.host}:${tight.port}/mcp`;
      const payload = JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/list",
        params: {},
      });
      const headers = {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      };
      const r1 = await fetch(url, { method: "POST", headers, body: payload });
      const r2 = await fetch(url, { method: "POST", headers, body: payload });
      const r3 = await fetch(url, { method: "POST", headers, body: payload });
      expect(r1.status).toBe(200);
      expect(r2.status).toBe(200);
      expect(r3.status).toBe(429);
    } finally {
      await tight.close();
    }
  });
});
