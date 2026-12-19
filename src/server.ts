import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { FEATURE_KEYS, PALM_FEATURES } from "./knowledge/featuresAndMounts.js";
import { HAND_SHAPE_PROFILES } from "./knowledge/handShapes.js";
import {
  COMPLIANCE_DISCLAIMER,
  MYHANDREADING_URLS,
} from "./knowledge/links.js";
import {
  analyzePalmLinesSchema,
  runAnalyzePalmLines,
} from "./tools/analyzePalmLines.js";
import {
  classifyHandShapeSchema,
  runClassifyHandShape,
} from "./tools/classifyHandShape.js";
import {
  lookupPalmFeatureSchema,
  runLookupPalmFeature,
} from "./tools/lookupPalmFeature.js";
import {
  palmCompatibilitySchema,
  runPalmCompatibility,
} from "./tools/palmCompatibility.js";

export const SERVER_NAME = "@myhandreading/palmistry-mcp";
export const SERVER_VERSION = "0.1.0";

export function createPalmistryServer(): McpServer {
  const server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION,
  });

  // 1. classify_hand_shape
  server.tool(
    "classify_hand_shape",
    "Classify a hand into its traditional palmistry element archetype (Earth, Fire, Air/Metal, Water, or East Asian Wood) from observed palm shape, relative finger length, and optional flexibility/dominant hand. Pure local deterministic rules; for entertainment and self-reflection only.",
    classifyHandShapeSchema,
    async (args) => {
      const { markdown } = runClassifyHandShape(args);
      return {
        content: [{ type: "text", text: markdown }],
      };
    }
  );

  // 2. analyze_palm_lines
  server.tool(
    "analyze_palm_lines",
    "Generate a structured, calm, non-superstitious palmistry reading from observed palm line features (Life, Heart, Head, Fate/Money, Sun, Marriage lines, and special marks like Letter M, Simian Line, Mystic Cross, or Money Triangle) plus optional hand shape. Returns cross-line synthesis, myth checks, and links to verified MyHandReading guides. Never predicts lifespan, fertility, or medical conditions.",
    analyzePalmLinesSchema,
    async (args) => {
      const { markdown } = runAnalyzePalmLines(args);
      return {
        content: [{ type: "text", text: markdown }],
      };
    }
  );

  // 3. lookup_palm_feature
  server.tool(
    "lookup_palm_feature",
    "Look up the exact anatomical location, step-by-step identification tips, common visual variations, myth clarifications, and illustrated guide URL for any palm line, palm mount (Venus, Jupiter, Saturn, Apollo, Mercury, Mars, Luna), special mark, or left-vs-right hand rule.",
    lookupPalmFeatureSchema,
    async (args) => {
      const { markdown } = runLookupPalmFeature(args);
      return {
        content: [{ type: "text", text: markdown }],
      };
    }
  );

  // 4. palm_compatibility
  server.tool(
    "palm_compatibility",
    "Compare two people's hand shape elements, Heart Line emotional expression styles, and Head Line thinking styles to highlight synergy, potential friction points, and practical communication tips. For entertainment and self-reflection only.",
    palmCompatibilitySchema,
    async (args) => {
      const { markdown } = runPalmCompatibility(args);
      return {
        content: [{ type: "text", text: markdown }],
      };
    }
  );

  // Resource 1: Structured palmistry quick-reference overview
  server.resource(
    "palmistry-overview",
    "palmistry://guide/overview",
    {
      description:
        "Quick-reference guide to the five hand shapes, six palm lines, left-vs-right hand rules, compliance boundaries, and verified MyHandReading reference URLs.",
      mimeType: "text/markdown",
    },
    async () => {
      const text = [
        "# MyHandReading Palmistry Reference Overview",
        "",
        "## Hand Shape Archetypes",
        ...Object.values(HAND_SHAPE_PROFILES).map(
          (p) => `- **${p.displayName}** (${p.westernElement} / ${p.fiveElementEquivalent}): ${p.visualCriteria}`
        ),
        "",
        "## Verified Reference Guides",
        `- Palmistry Overview: ${MYHANDREADING_URLS.palmistry}`,
        `- All Palm Lines: ${MYHANDREADING_URLS.palmLines}`,
        `- Life Line: ${MYHANDREADING_URLS.lifeLine}`,
        `- Heart Line: ${MYHANDREADING_URLS.heartLine}`,
        `- Head Line: ${MYHANDREADING_URLS.headLine}`,
        `- Money & Fate Line: ${MYHANDREADING_URLS.moneyLine}`,
        `- Sun Line: ${MYHANDREADING_URLS.sunLine}`,
        `- Marriage Line: ${MYHANDREADING_URLS.marriageLine}`,
        `- Left vs. Right / Male Reading Guide: ${MYHANDREADING_URLS.maleReading}`,
        `- Palm Photo Guide: ${MYHANDREADING_URLS.photoGuide}`,
        `- Compatibility Match: ${MYHANDREADING_URLS.match}`,
        `- Free Browser AI Palm Reading Scanner: ${MYHANDREADING_URLS.scanner}`,
        "",
        `> ${COMPLIANCE_DISCLAIMER}`,
      ].join("\n");

      return {
        contents: [
          {
            uri: "palmistry://guide/overview",
            mimeType: "text/markdown",
            text,
          },
        ],
      };
    }
  );

  // Resource 2: Canonical features catalog JSON
  server.resource(
    "palmistry-features-catalog",
    "palmistry://guide/features-catalog",
    {
      description:
        "JSON catalog of all canonical palm lines, mounts, special marks, and principles supported by lookup_palm_feature.",
      mimeType: "application/json",
    },
    async () => {
      const catalog = FEATURE_KEYS.map((key) => {
        const entry = PALM_FEATURES[key];
        return {
          key: entry.key,
          title: entry.title,
          category: entry.category,
          aliases: entry.aliases,
          guideUrl: entry.guideUrl,
        };
      });

      return {
        contents: [
          {
            uri: "palmistry://guide/features-catalog",
            mimeType: "application/json",
            text: JSON.stringify(
              {
                service: SERVER_NAME,
                version: SERVER_VERSION,
                count: catalog.length,
                features: catalog,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // Prompt 1: Guided photo/observation palmistry reading
  server.prompt(
    "palmistry-photo-reading",
    "Step-by-step multimodal workflow for inspecting a user's palm photo or description and producing a grounded, non-superstitious reading using classify_hand_shape and analyze_palm_lines.",
    {
      dominant_hand: z
        .enum(["left", "right"])
        .optional()
        .describe("Optional dominant hand if already known."),
    },
    async ({ dominant_hand }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: [
              "Conduct a calm, structured palmistry reading for the user:",
              `1. Check image clarity and lighting first. If the creases are blurry or overexposed, refer the user to ${MYHANDREADING_URLS.photoGuide} for retake tips.`,
              `2. Confirm whether the palm shown is the user's dominant (active) or non-dominant (passive) hand${dominant_hand ? ` (noted dominant hand: ${dominant_hand})` : ""}.`,
              "3. Observe palm shape (square/rectangular/oval) and relative finger length (short/balanced/long), then call `classify_hand_shape`.",
              "4. Observe the three major lines (Life, Heart, Head) plus any clearly visible secondary lines (Fate/Money, Sun, Marriage) or special marks (Letter M, Simian Line, Mystic Cross, Money Triangle, Apollo Trident, Mars/Guardian Line), then call `analyze_palm_lines`.",
              "5. Present a warm, reflective summary strictly for entertainment and self-reflection—never make lifespan, fertility, or medical predictions. Offer the free no-signup browser scanner at " +
                MYHANDREADING_URLS.scanner +
                " if the user wants automated visual line annotation.",
            ].join("\n"),
          },
        },
      ],
    })
  );

  // Prompt 2: Guided compatibility reading
  server.prompt(
    "palmistry-compatibility-check",
    "Workflow for comparing two people's hand shapes, Heart Lines, and Head Lines using palm_compatibility.",
    {},
    async () => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: [
              "Compare two people's palm profiles constructively:",
              "1. Gather each person's hand shape (earth, fire, air, water, or wood), Heart Line expression style (curved_expressive, straight_action, or balanced_forked), and Head Line thinking style (analytical_straight or creative_sloping). If needed, run `classify_hand_shape` first.",
              "2. Call `palm_compatibility` with `person_a` and `person_b`.",
              `3. Highlight strengths, communication translations, and practical tips for entertainment and reflection. Link to ${MYHANDREADING_URLS.match} for interactive pairing exploration.`,
            ].join("\n"),
          },
        },
      ],
    })
  );

  return server;
}
