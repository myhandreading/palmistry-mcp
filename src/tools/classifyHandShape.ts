import { z } from "zod";
import { resolveHandShape } from "../knowledge/handShapes.js";
import {
  COMPLIANCE_DISCLAIMER,
  MYHANDREADING_URLS,
  SCANNER_CTA,
} from "../knowledge/links.js";

export const classifyHandShapeSchema = {
  palm_shape: z
    .enum(["square", "rectangular", "oval"])
    .describe(
      "Observed overall shape of the palm body (excluding fingers): 'square' (width roughly equals length), 'rectangular' (noticeably taller than wide), or 'oval' (softly rounded, tapered contour)."
    ),
  finger_length: z
    .enum(["short", "balanced", "long"])
    .describe(
      "Length of the middle finger relative to palm length: 'short' (shorter than palm height), 'balanced' (roughly equal), or 'long' (as long as or longer than palm height)."
    ),
  flexibility: z
    .enum(["firm", "moderate", "flexible"])
    .optional()
    .describe(
      "Optional perceived firmness/flexibility of the palm and fingers when gently extended."
    ),
  dominant_hand: z
    .enum(["left", "right"])
    .optional()
    .describe("Optional user dominant (writing/active) hand for active-vs-passive comparison guidance."),
};

export type ClassifyHandShapeInput = {
  palm_shape: "square" | "rectangular" | "oval";
  finger_length: "short" | "balanced" | "long";
  flexibility?: "firm" | "moderate" | "flexible";
  dominant_hand?: "left" | "right";
};

export function runClassifyHandShape(input: ClassifyHandShapeInput) {
  const result = resolveHandShape(input);
  const { primary } = result;

  const summary = {
    tool: "classify_hand_shape",
    archetype: primary.id,
    display_name: primary.displayName,
    western_element: primary.westernElement,
    five_element_equivalent: primary.fiveElementEquivalent,
    matched_rule: result.matchedRule,
    inputs: {
      palm_shape: input.palm_shape,
      finger_length: input.finger_length,
      flexibility: input.flexibility ?? "moderate",
      dominant_hand: input.dominant_hand ?? null,
    },
    links: {
      palmistry_guide: MYHANDREADING_URLS.palmistry,
      ai_palm_scanner: MYHANDREADING_URLS.scanner,
    },
  };

  const lines: string[] = [
    `# Hand Shape Classification: ${primary.displayName}`,
    "",
    `- **Archetype**: ${primary.displayName} (Western Element: **${primary.westernElement}** | Five Elements: **${primary.fiveElementEquivalent}**)`,
    `- **Rule Matched**: ${result.matchedRule}`,
    `- **Visual Basis**: ${primary.visualCriteria}`,
  ];

  if (result.secondaryNuance) {
    lines.push(`- **Blend Nuance**: ${result.secondaryNuance}`);
  }

  lines.push(
    "",
    "## Core Personality Strengths",
    ...primary.coreStrengths.map((s) => `- ${s}`),
    "",
    "## Communication & Career Preferences",
    `- **Communication Style**: ${primary.communicationStyle}`,
    `- **Career Affinities**: ${primary.careerAffinities.join("; ")}`,
    `- **Flexibility Note**: ${result.flexibilityNote}`,
    "",
    "## Active vs. Passive Hand Guidance",
    result.dominantHandNote,
    "",
    "## Growth Reflections",
    ...primary.growthTips.map((tip) => `- ${tip}`),
    "",
    "## Further Reading & Visual Scanner",
    `- Palmistry & Hand Shapes Guide: [MyHandReading Palmistry Guide](${MYHANDREADING_URLS.palmistry})`,
    `- ${SCANNER_CTA}`,
    "",
    "```json",
    JSON.stringify(summary, null, 2),
    "```",
    "",
    `> ${COMPLIANCE_DISCLAIMER}`
  );

  return {
    markdown: lines.join("\n"),
    summary,
  };
}
