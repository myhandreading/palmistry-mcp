import { z } from "zod";
import {
  FEATURE_KEYS,
  findPalmFeature,
} from "../knowledge/featuresAndMounts.js";
import {
  COMPLIANCE_DISCLAIMER,
  MYHANDREADING_URLS,
  SCANNER_CTA,
} from "../knowledge/links.js";

export const lookupPalmFeatureSchema = {
  feature: z
    .string()
    .min(1)
    .describe(
      `Palm line, mount, special mark, or principle to look up. Supports canonical keys (${FEATURE_KEYS.join(", ")}) or natural-language / fuzzy queries such as 'Letter M', 'Simian Line', 'Mount of Venus', or 'left vs right hand'.`
    ),
};

export interface LookupPalmFeatureInput {
  feature: string;
}

export function runLookupPalmFeature(input: LookupPalmFeatureInput) {
  const match = findPalmFeature(input.feature);

  if (!match.entry) {
    const summary = {
      tool: "lookup_palm_feature",
      query: input.feature,
      matched: false,
      suggestions: match.suggestions,
      available_features: FEATURE_KEYS,
      links: {
        palm_lines_overview: MYHANDREADING_URLS.palmLines,
        palmistry_guide: MYHANDREADING_URLS.palmistry,
        ai_palm_scanner: MYHANDREADING_URLS.scanner,
      },
    };

    const md = [
      `# Palm Feature Lookup: No Exact Match for "${input.feature}"`,
      "",
      "Try one of these supported feature keys:",
      ...match.suggestions.map((k) => `- \`${k}\``),
      "",
      `All supported keys: ${FEATURE_KEYS.map((k) => `\`${k}\``).join(", ")}`,
      "",
      `- Browse all lines: [Palm Lines Guide](${MYHANDREADING_URLS.palmLines})`,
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

  const entry = match.entry;
  const summary = {
    tool: "lookup_palm_feature",
    query: input.feature,
    matched: true,
    exact_match: match.exact,
    feature_key: entry.key,
    title: entry.title,
    category: entry.category,
    related_suggestions: match.suggestions,
    links: {
      guide: entry.guideUrl,
      palm_lines_overview: MYHANDREADING_URLS.palmLines,
      photo_guide: MYHANDREADING_URLS.photoGuide,
      ai_palm_scanner: MYHANDREADING_URLS.scanner,
    },
  };

  const md = [
    `# ${entry.title}`,
    "",
    match.exact
      ? `- **Feature Key**: \`${entry.key}\` (${entry.category.replace(/_/g, " ")})`
      : `- **Closest Match**: \`${entry.key}\` (from query "${input.feature}")`,
    `- **Where to Find It**: ${entry.location}`,
    "",
    "## How to Identify It Accurately",
    ...entry.howToIdentify.map((step, idx) => `${idx + 1}. ${step}`),
    "",
    "## Common Variations & Traditional Meanings",
    "| Visual Pattern | Traditional Interpretation |",
    "| --- | --- |",
    ...entry.variations.map((v) => `| ${v.pattern} | ${v.meaning} |`),
    "",
    "## Common Myths Clarified",
    ...entry.commonMyths.map((myth) => `- ${myth}`),
    "",
    "## Visual Guide & Next Steps",
    `- Illustrated Guide: [${entry.title} on MyHandReading](${entry.guideUrl})`,
    `- Photo Tips: [Palm Photo Guide](${MYHANDREADING_URLS.photoGuide})`,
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
