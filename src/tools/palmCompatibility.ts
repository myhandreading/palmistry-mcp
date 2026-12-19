import { z } from "zod";
import {
  evaluateCompatibility,
  type PersonPalmProfile,
} from "../knowledge/compatibility.js";
import { HAND_SHAPE_PROFILES } from "../knowledge/handShapes.js";
import {
  COMPLIANCE_DISCLAIMER,
  MYHANDREADING_URLS,
  SCANNER_CTA,
} from "../knowledge/links.js";

const personSchema = z.object({
  hand_shape: z
    .enum(["earth", "fire", "air", "water", "wood"])
    .describe("Person's elemental hand shape archetype."),
  heart_line_style: z
    .enum(["curved_expressive", "straight_action", "balanced_forked"])
    .describe(
      "Emotional expression style from the Heart Line: 'curved_expressive', 'straight_action', or 'balanced_forked'."
    ),
  head_line_style: z
    .enum(["analytical_straight", "creative_sloping"])
    .describe(
      "Thinking style from the Head Line: 'analytical_straight' or 'creative_sloping'."
    ),
});

export const palmCompatibilitySchema = {
  person_a: personSchema.describe("Palm profile for Person A."),
  person_b: personSchema.describe("Palm profile for Person B."),
};

export interface PalmCompatibilityInput {
  person_a: PersonPalmProfile;
  person_b: PersonPalmProfile;
}

export function runPalmCompatibility(input: PalmCompatibilityInput) {
  const result = evaluateCompatibility(input.person_a, input.person_b);
  const shapeA = HAND_SHAPE_PROFILES[input.person_a.hand_shape];
  const shapeB = HAND_SHAPE_PROFILES[input.person_b.hand_shape];

  const summary = {
    tool: "palm_compatibility",
    dynamic_label: result.elementInsight.dynamicLabel,
    person_a: input.person_a,
    person_b: input.person_b,
    links: {
      palm_match: MYHANDREADING_URLS.match,
      ai_palm_scanner: MYHANDREADING_URLS.scanner,
    },
  };

  const md = [
    `# Palm Compatibility: ${shapeA.displayName} × ${shapeB.displayName}`,
    "",
    `- **Pairing Archetype**: **${result.elementInsight.dynamicLabel}**`,
    `- **Person A**: ${shapeA.displayName} | Heart: \`${input.person_a.heart_line_style}\` | Head: \`${input.person_a.head_line_style}\``,
    `- **Person B**: ${shapeB.displayName} | Heart: \`${input.person_b.heart_line_style}\` | Head: \`${input.person_b.head_line_style}\``,
    "",
    "## Elemental Interaction & Synergy",
    result.elementInsight.synergySummary,
    "",
    "## Emotional & Thinking Style Dynamics",
    `- **Heart Line Expression**: ${result.heartDynamic}`,
    `- **Head Line Problem Solving**: ${result.headDynamic}`,
    `- **Potential Friction Point**: ${result.elementInsight.frictionPoint}`,
    "",
    "## Practical Conflict-Resolution & Communication Tips",
    ...result.conflictResolutionTips.map((tip) => `- ${tip}`),
    "",
    "## Try Visual Compatibility & Scanning",
    `- Interactive Palm Match: [MyHandReading Compatibility Match](${MYHANDREADING_URLS.match})`,
    `- ${SCANNER_CTA}`,
    "",
    "```json",
    JSON.stringify(summary, null, 2),
    "```",
    "",
    `> ${COMPLIANCE_DISCLAIMER}`,
  ].join("\n");

  return { markdown: md, summary };
}
