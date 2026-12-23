# @myhandreading/palmistry-mcp

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Node.js >= 20](https://img.shields.io/badge/Node.js-%3E%3D20-339933.svg)](https://nodejs.org/)
[![MCP Dual-Mode](https://img.shields.io/badge/MCP-Stdio%20%2B%20Streamable%20HTTP-6b46c1.svg)](https://modelcontextprotocol.io/)
[![npm version](https://img.shields.io/npm/v/@myhandreading/palmistry-mcp.svg)](https://www.npmjs.com/package/@myhandreading/palmistry-mcp)
[![Glama MCP Server](https://glama.ai/mcp/servers/myhandreading/palmistry-mcp/badges/score.svg)](https://glama.ai/mcp/servers/myhandreading/palmistry-mcp)

An open-source, zero-compute, zero-upload **Palmistry (Chiromancy) MCP Server + Agent Skills** package from [MyHandReading — Free Palm Reading Online](https://myhandreading.com/). It gives Claude, Cursor, Claude Code, ChatGPT, and Gemini a deterministic structured palmistry knowledge engine for hand shapes, major and minor palm lines, mounts, rare marks, and compatibility—paired with our browser-based [AI Palm Reading Scanner](https://myhandreading.com/ai-palm-reading-scanner/).

Built for privacy and clarity, every tool runs 100% locally with zero external API calls and no photo uploads. When you also want computer-vision line detection directly on a palm photo, start with [Free Palm Reading Online](https://myhandreading.com/) or launch the dedicated [AI Palm Reading Photo Scanner](https://myhandreading.com/ai-palm-reading-scanner/). Try an instant browser-based preview covering hand shape and the Life, Heart, and Head lines—no account, payment card, or app download required.

---

## Features

- **4 Structured MCP Tools** (`zod`-validated schemas returning rich Markdown + compact JSON summaries):
  1. `classify_hand_shape` — Classifies palm & finger proportions into Western Four-Element & Five-Element archetypes (**Earth**, **Fire**, **Air/Metal**, **Water**, and **Wood**), plus flexibility & active/passive hand guidance.
  2. `analyze_palm_lines` — Synthesizes multimodal AI or manual observations across the **Life**, **Heart**, **Head**, **Fate/Money**, **Sun**, and **Marriage** lines, cross-line synergy (Head–Life junction & Quadrangle balance), and special marks (**Letter M**, **Simian Line**, **Mystic Cross**, **Money Triangle**, **Apollo Trident**, **Mars/Guardian Line**).
  3. `lookup_palm_feature` — Instant reference lookup (exact or fuzzy) for 21 palm lines, all 7 mounts (**Venus**, **Jupiter**, **Saturn**, **Apollo**, **Mercury**, **Mars**, **Luna**), rare marks, and Left vs. Right hand principles.
  4. `palm_compatibility` — Evaluates elemental hand-shape dynamics, Heart Line emotional expression, Head Line problem-solving alignment, and practical communication tips for two people.
- **Built-in MCP Resources & Prompts**:
  - Resources: `palmistry://guide/overview`, `palmistry://guide/features-catalog`
  - Prompts: `palmistry-photo-reading`, `palmistry-compatibility-check`
- **Dual-Mode Transport**:
  - **Stdio** (default) for instant `npx -y @myhandreading/palmistry-mcp` usage
  - **Streamable HTTP** (`--http` or `MCP_TRANSPORT=http`) with `/mcp`, `/health`, CORS, stateless per-request isolation, and built-in rate limiting
- **3 Ready-to-Use Agent Skills** in [`skills/`](./skills):
  - [`skills/palmistry-reading/SKILL.md`](./skills/palmistry-reading/SKILL.md)
  - [`skills/palm-line-guide/SKILL.md`](./skills/palm-line-guide/SKILL.md)
  - [`skills/palm-compatibility/SKILL.md`](./skills/palm-compatibility/SKILL.md)

---

## Quick Start

### Option A: Hosted Remote MCP (Streamable HTTP — Zero Install)

Connect directly to the hosted stateless endpoint:

```text
https://mcp.myhandreading.com/mcp
```

### Option B: Local MCP via `npx` (Stdio — Zero Upload)

```bash
npx -y @myhandreading/palmistry-mcp
```

---

## Client Configuration

### Claude Desktop

Add to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "palmistry": {
      "command": "npx",
      "args": ["-y", "@myhandreading/palmistry-mcp"]
    }
  }
}
```

### Cursor

Add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):

**Local Stdio:**

```json
{
  "mcpServers": {
    "palmistry": {
      "command": "npx",
      "args": ["-y", "@myhandreading/palmistry-mcp"]
    }
  }
}
```

**Remote Streamable HTTP:**

```json
{
  "mcpServers": {
    "palmistry": {
      "url": "https://mcp.myhandreading.com/mcp"
    }
  }
}
```

### Claude Code

```bash
# Local Stdio
claude mcp add palmistry -- npx -y @myhandreading/palmistry-mcp

# Or Remote Streamable HTTP
claude mcp add --transport http palmistry https://mcp.myhandreading.com/mcp
```

### Gemini Custom Connectors / Remote MCP Clients

Configure a Streamable HTTP MCP connector with:

```json
{
  "name": "MyHandReading Palmistry MCP",
  "transport": "streamable-http",
  "url": "https://mcp.myhandreading.com/mcp"
}
```

---

## Tool Reference

| Tool | Purpose | Key Inputs |
| --- | --- | --- |
| `classify_hand_shape` | Identify Earth / Fire / Air-Metal / Water / Wood hand archetype | `palm_shape`, `finger_length`, `flexibility?`, `dominant_hand?` |
| `analyze_palm_lines` | Full structured palm reading & cross-line synthesis | `dominant_hand`, `is_active_hand`, `hand_shape?`, `life_line?`, `heart_line?`, `head_line?`, `fate_money_line?`, `sun_line?`, `marriage_line?`, `special_marks?` |
| `lookup_palm_feature` | Look up any line, mount, rare mark, or hand rule | `feature` (canonical key or fuzzy query) |
| `palm_compatibility` | Compare two people's hand shapes, heart & head styles | `person_a`, `person_b` |

---

## Self-Hosting Streamable HTTP Mode

```bash
npm install
npm run build

# Start Streamable HTTP server (defaults: HOST=127.0.0.1, PORT=3002)
HOST=127.0.0.1 PORT=3002 node dist/index.js --http
# Or via environment variable
MCP_TRANSPORT=http PORT=3002 node dist/index.js
```

Health check:

```bash
curl http://127.0.0.1:3002/health
# {"status":"ok","service":"@myhandreading/palmistry-mcp","version":"0.1.0"}
```

---

## Palmistry Reference Guides & Line Scanners

Explore illustrated step-by-step guides and interactive active-vs-passive hand lenses on [Free Palm Reading Online (MyHandReading)](https://myhandreading.com/):

- [Palmistry Overview & Five-Element Hand Shapes](https://myhandreading.com/palmistry/)
- [All Major & Minor Palm Lines Guide](https://myhandreading.com/palm-lines/)
- [Life Line Meaning & Fork Patterns](https://myhandreading.com/life-line/)
- [Heart Line Meaning & Emotional Styles](https://myhandreading.com/heart-line/)
- [Head Line Meaning & Cognitive Styles](https://myhandreading.com/head-line/)
- [Fate Line (Saturn Career Path) Guide](https://myhandreading.com/fate-line/)
- [Money Line & Wealth Triangle Guide](https://myhandreading.com/money-line/)
- [Sun Line (Apollo Fame & Craft Line) Guide](https://myhandreading.com/sun-line/)
- [Marriage & Relationship Line Guide](https://myhandreading.com/palm-reading-marriage-line/)
- [Simian Line (Single Transverse Palmar Crease) Guide](https://myhandreading.com/simian-line/)
- [Left vs. Right Hand Active-Passive Rule](https://myhandreading.com/left-vs-right-hand/)
- [Palm Reading for Female (Dominant vs. Passive Hand)](https://myhandreading.com/palm-reading-for-female/)
- [Palm Reading for Male (Dominant vs. Passive Hand)](https://myhandreading.com/palm-reading-for-male/)
- [Palm Photo Lighting & Camera Framing Guide](https://myhandreading.com/palm-photo-guide/)
- [AI Palm Reading Photo Scanner](https://myhandreading.com/ai-palm-reading-scanner/)

---

## Responsible Use & Disclaimer

Traditional palmistry (chiromancy) interpretations provided by `@myhandreading/palmistry-mcp` are strictly **for entertainment, cultural exploration, and personal self-reflection only**. This software does **not** predict lifespan, fertility, or medical conditions, and must never be used as a substitute for qualified medical, psychological, legal, or financial advice.

## License

[MIT](./LICENSE) © 2026 [MyHandReading](https://myhandreading.com/)
