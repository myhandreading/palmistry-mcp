import { z } from "zod";
import {
  PALM_FEATURES,
  type SpecialMarkKey,
} from "../knowledge/featuresAndMounts.js";
import { HAND_SHAPE_PROFILES, type HandElementId } from "../knowledge/handShapes.js";
import {
  COMPLIANCE_DISCLAIMER,
  MYHANDREADING_URLS,
  SCANNER_CTA,
} from "../knowledge/links.js";
import {
  interpretFateMoneyLine,
  interpretHeadLine,
  interpretHeartLine,
  interpretLifeLine,
  interpretMarriageLine,
  interpretSunLine,
  type FateMoneyLineInput,
  type HeadLineInput,
  type HeartLineInput,
  type LifeLineInput,
  type LineAnalysisSection,
  type MarriageLineInput,
  type SunLineInput,
} from "../knowledge/palmLines.js";

export const analyzePalmLinesSchema = {
  dominant_hand: z
    .enum(["left", "right"])
    .default("right")
    .describe("The user's dominant (active/writing) hand. Defaults to 'right'."),
  is_active_hand: z
    .boolean()
    .default(true)
    .describe(
      "Whether the palm currently being analyzed is the user's dominant (active) hand. True = active/current habits; False = passive/innate temperament."
    ),
  hand_shape: z
    .enum(["earth", "fire", "air", "water", "wood"])
    .optional()
    .describe("Optional hand shape archetype from classify_hand_shape."),
  life_line: z
    .object({
      curve: z.enum(["wide", "moderate", "narrow"]).optional(),
      depth: z.enum(["deep", "moderate", "faint"]).optional(),
      length: z.enum(["long", "medium", "short"]).optional(),
      trait: z
        .enum([
          "continuous",
          "broken_overlapping",
          "forked_base",
          "chained",
          "double_sister_line",
        ])
        .optional(),
    })
    .optional()
    .describe("Observed traits of the Life Line wrapping around the Mount of Venus."),
  heart_line: z
    .object({
      shape: z.enum(["curved_upward", "straight", "gentle_curve"]).optional(),
      ending_under: z
        .enum(["index", "between_index_middle", "middle"])
        .optional(),
      trait: z
        .enum(["clean", "forked_tip", "chained", "feathered", "broken"])
        .optional(),
    })
    .optional()
    .describe("Observed traits of the Heart Line running across the upper palm."),
  head_line: z
    .object({
      slope: z.enum(["straight", "gentle_slope", "deep_slope"]).optional(),
      start_with_life_line: z
        .enum(["joined", "slight_gap", "wide_gap"])
        .optional(),
      trait: z
        .enum(["clean", "writers_fork", "short_crisp", "broken"])
        .optional(),
    })
    .optional()
    .describe("Observed traits of the Head Line running across the middle palm."),
  fate_money_line: z
    .object({
      presence: z
        .enum([
          "deep_continuous",
          "starts_mid_palm",
          "faint",
          "absent",
          "broken_pivot",
        ])
        .optional(),
      money_triangle: z.enum(["closed", "open", "not_visible"]).optional(),
    })
    .optional()
    .describe("Observed traits of the vertical Fate/Money Line and central Money Triangle."),
  sun_line: z
    .object({
      presence: z
        .enum([
          "long_unbroken",
          "above_heart_line",
          "double",
          "trident",
          "absent",
        ])
        .optional(),
    })
    .optional()
    .describe("Observed traits of the Sun / Apollo Line beneath the ring finger."),
  marriage_line: z
    .object({
      pattern: z
        .enum([
          "single_deep",
          "two_parallel",
          "forked",
          "upward_curve",
          "faint_or_absent",
        ])
        .optional(),
      position: z.enum(["lower", "middle", "upper"]).optional(),
    })
    .optional()
    .describe("Observed traits of the horizontal Marriage / Relationship Line(s) below the pinky."),
  special_marks: z
    .array(
      z.enum([
        "letter_m",
        "simian_line",
        "mystic_cross",
        "money_triangle",
        "apollo_trident",
        "mars_guardian_line",
      ])
    )
    .optional()
    .describe("Optional notable secondary or rare palmar patterns observed on the palm."),
};

export interface AnalyzePalmLinesInput {
  dominant_hand?: "left" | "right";
  is_active_hand?: boolean;
  hand_shape?: HandElementId;
  life_line?: LifeLineInput;
  heart_line?: HeartLineInput;
  head_line?: HeadLineInput;
  fate_money_line?: FateMoneyLineInput;
  sun_line?: SunLineInput;
  marriage_line?: MarriageLineInput;
  special_marks?: SpecialMarkKey[];
}

function buildCrossLineSynergy(input: AnalyzePalmLinesInput): string[] {
  const insights: string[] = [];

  if (input.hand_shape) {
    const shape = HAND_SHAPE_PROFILES[input.hand_shape];
    insights.push(
      `Hand Shape Baseline (${shape.displayName}): ${shape.coreStrengths[0]}.`
    );
  }

  if (input.head_line?.start_with_life_line === "joined") {
    insights.push(
      "Head–Life Junction (Joined): Grounded, cautious launch style—you typically validate fundamentals before taking big leaps."
    );
  } else if (input.head_line?.start_with_life_line === "slight_gap") {
    insights.push(
      "Head–Life Junction (Slight Gap): Balanced autonomy—independent decision-making paired with healthy situational awareness."
    );
  } else if (input.head_line?.start_with_life_line === "wide_gap") {
    insights.push(
      "Head–Life Junction (Wide Gap): Self-directed trailblazer energy—comfortable initiating unconventional paths early."
    );
  }

  if (input.heart_line && input.head_line) {
    const expressiveHeart = input.heart_line.shape === "curved_upward";
    const analyticalHead = input.head_line.slope === "straight";
    const creativeHead = input.head_line.slope === "deep_slope";

    if (expressiveHeart && analyticalHead) {
      insights.push(
        "Heart–Head Balance (Quadrangle Dynamic): Warm emotional expression paired with crisp analytical reasoning—you care deeply yet still organize decisions logically."
      );
    } else if (input.heart_line.shape === "straight" && creativeHead) {
      insights.push(
        "Heart–Head Balance (Quadrangle Dynamic): Calm, steady outward affection paired with vivid inner imagination—deeply inventive even when composed externally."
      );
    } else if (expressiveHeart && creativeHead) {
      insights.push(
        "Heart–Head Balance (Quadrangle Dynamic): Rich empathy and imaginative flow reinforce each other—great for storytelling, art, and human connection; grounding routines help channel inspiration."
      );
    } else if (input.heart_line.shape === "straight" && analyticalHead) {
      insights.push(
        "Heart–Head Balance (Quadrangle Dynamic): Composed, objective, and dependable—decisions stay clear-headed even in emotionally noisy situations."
      );
    } else {
      insights.push(
        "Heart–Head Balance (Quadrangle Dynamic): Harmonious interplay between emotional warmth and adaptable reasoning."
      );
    }
  }

  if (input.special_marks?.includes("simian_line")) {
    insights.push(
      "Unified Focus Note: With a Simian Line noted, intellect and emotion operate in tight alignment—channeling intense focus into constructive goals works especially well."
    );
  }

  if (insights.length === 0) {
    insights.push(
      "No individual line traits were supplied yet. Share observations for at least the Life, Heart, and Head lines (or upload a clear palm photo following the Palm Photo Guide) for a tailored synthesis."
    );
  }

  return insights;
}

export function runAnalyzePalmLines(input: AnalyzePalmLinesInput) {
  const dominantHand = input.dominant_hand ?? "right";
  const isActiveHand = input.is_active_hand ?? true;
  const analyzedHandLabel = isActiveHand
    ? `${dominantHand} hand (Active / Dominant — reflects current habits, conscious choices, and lived evolution)`
    : `${dominantHand === "right" ? "left" : "right"} hand (Passive / Non-Dominant — reflects baseline temperament and innate potential)`;

  const sections: LineAnalysisSection[] = [];
  if (input.life_line) sections.push(interpretLifeLine(input.life_line));
  if (input.heart_line) sections.push(interpretHeartLine(input.heart_line));
  if (input.head_line) sections.push(interpretHeadLine(input.head_line));
  if (input.fate_money_line) sections.push(interpretFateMoneyLine(input.fate_money_line));
  if (input.sun_line) sections.push(interpretSunLine(input.sun_line));
  if (input.marriage_line) sections.push(interpretMarriageLine(input.marriage_line));

  const synergy = buildCrossLineSynergy(input);
  const uniqueMarks = Array.from(new Set(input.special_marks ?? []));
  const markDetails = uniqueMarks.map((key) => PALM_FEATURES[key]);

  const guideLinks = new Map<string, string>([
    ["Palm Lines Overview", MYHANDREADING_URLS.palmLines],
    ["Palm Photo Lighting Guide", MYHANDREADING_URLS.photoGuide],
    ["Left vs. Right & Male Palm Reading Guide", MYHANDREADING_URLS.maleReading],
  ]);

  for (const s of sections) {
    guideLinks.set(s.title.split(" (")[0] + " Guide", s.guideUrl);
  }
  for (const m of markDetails) {
    guideLinks.set(m.title + " Reference", m.guideUrl);
  }

  const summary = {
    tool: "analyze_palm_lines",
    dominant_hand: dominantHand,
    is_active_hand: isActiveHand,
    hand_shape: input.hand_shape ?? null,
    analyzed_lines: sections.map((s) => s.lineKey),
    special_marks: uniqueMarks,
    synergy_highlights: synergy,
    links: {
      overview: MYHANDREADING_URLS.palmLines,
      ai_palm_scanner: MYHANDREADING_URLS.scanner,
      photo_guide: MYHANDREADING_URLS.photoGuide,
      guides: Object.fromEntries(guideLinks),
    },
  };

  const md: string[] = [
    "# Structured Palmistry Reading",
    "",
    `- **Hand Context**: ${analyzedHandLabel}`,
    `- **Hand Shape**: ${input.hand_shape ? HAND_SHAPE_PROFILES[input.hand_shape].displayName : "Not specified (use `classify_hand_shape` to add element baseline)"}`,
    "",
    "## Overall Energy & Cross-Line Synthesis",
    ...synergy.map((item) => `- ${item}`),
  ];

  if (sections.length > 0) {
    md.push("", "## Line-by-Line Analysis");
    for (const section of sections) {
      md.push("", `### ${section.title}`);
      if (section.observations.length > 0) {
        for (const obs of section.observations) {
          md.push(`- ${obs}`);
        }
      } else {
        md.push(`- ${section.summary}`);
      }
      if (section.mythBuster) {
        md.push(`- *${section.mythBuster}*`);
      }
      md.push(`- Deep-dive guide: [${section.title.split(" (")[0]}](${section.guideUrl})`);
    }
  } else {
    md.push(
      "",
      "## Next Step to Complete This Reading",
      `Provide observed traits for \`life_line\`, \`heart_line\`, \`head_line\`, or secondary lines (\`fate_money_line\`, \`sun_line\`, \`marriage_line\`). If reading from a photo, make sure lighting is clear using the [Palm Photo Guide](${MYHANDREADING_URLS.photoGuide}).`
    );
  }

  if (markDetails.length > 0) {
    md.push("", "## Special Palm Marks & Highlights");
    for (const mark of markDetails) {
      const primaryMeaning = mark.variations[0]?.meaning ?? mark.location;
      md.push(`- **${mark.title}**: ${primaryMeaning}`);
      if (mark.commonMyths[0]) {
        md.push(`  - *Perspective*: ${mark.commonMyths[0]}`);
      }
    }
  }

  md.push(
    "",
    "## Reference Guides & Automated Visual Scan",
    ...Array.from(guideLinks.entries()).map(([label, url]) => `- [${label}](${url})`),
    `- ${SCANNER_CTA}`,
    "",
    "```json",
    JSON.stringify(summary, null, 2),
    "```",
    "",
    `> ${COMPLIANCE_DISCLAIMER}`
  );

  return {
    markdown: md.join("\n"),
    summary,
  };
}
