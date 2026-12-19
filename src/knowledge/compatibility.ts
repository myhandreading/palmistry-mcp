import type { HandElementId } from "./handShapes.js";

export type HeartLineStyle = "curved_expressive" | "straight_action" | "balanced_forked";
export type HeadLineStyle = "analytical_straight" | "creative_sloping";

export interface PersonPalmProfile {
  hand_shape: HandElementId;
  heart_line_style: HeartLineStyle;
  head_line_style: HeadLineStyle;
}

export interface ElementPairingInsight {
  dynamicLabel: string;
  synergySummary: string;
  frictionPoint: string;
  communicationTip: string;
}

const ELEMENT_ORDER: Record<HandElementId, number> = {
  earth: 0,
  fire: 1,
  air: 2,
  water: 3,
  wood: 4,
};

function pairKey(a: HandElementId, b: HandElementId): string {
  return ELEMENT_ORDER[a] <= ELEMENT_ORDER[b] ? `${a}:${b}` : `${b}:${a}`;
}

const ELEMENT_MATRIX: Record<string, ElementPairingInsight> = {
  "earth:earth": {
    dynamicLabel: "Grounded Anchor Pairing",
    synergySummary:
      "Shared realism, dependability, and mutual appreciation for steady effort make everyday coordination effortless.",
    frictionPoint:
      "Both partners can grow overly routine-bound or wait for the other to verbalize unspoken feelings.",
    communicationTip:
      "Schedule occasional novelty together and practice naming emotions plainly instead of relying solely on practical gestures.",
  },
  "earth:fire": {
    dynamicLabel: "Builder & Catalyst",
    synergySummary:
      "Fire brings bold sparks and momentum while Earth turns ambitious ideas into lasting, concrete reality.",
    frictionPoint:
      "Pace mismatch—Fire may feel slowed down by caution, while Earth may feel rushed by spontaneous pivots.",
    communicationTip:
      "Agree on quick time-boxed experiments so Fire can test ideas while Earth protects key stability commitments.",
  },
  "earth:air": {
    dynamicLabel: "Blueprint & Execution",
    synergySummary:
      "Air contributes structured ideas and clarity while Earth grounds concepts in practical, real-world follow-through.",
    frictionPoint:
      "Air enjoys exploring hypothetical possibilities longer than Earth prefers before taking action.",
    communicationTip:
      "Clarify upfront whether a conversation is brainstorming ('let's explore') or decision mode ('let's pick one next step').",
  },
  "earth:water": {
    dynamicLabel: "Nurturing Sanctuary",
    synergySummary:
      "Classic complementary pairing: Earth offers steady reliability and safety while Water brings warmth, depth, and imagination.",
    frictionPoint:
      "Earth can lean toward immediate problem-solving when Water primarily wants emotional empathy first.",
    communicationTip:
      "Validate feelings before proposing solutions, and share practical expectations clearly to avoid guessing games.",
  },
  "earth:wood": {
    dynamicLabel: "Roots & Growth",
    synergySummary:
      "Earth provides a dependable base while Wood brings long-term vision, curiosity, and adaptive growth.",
    frictionPoint:
      "Wood may stretch across multiple ambitious goals faster than Earth feels comfortable supporting.",
    communicationTip:
      "Align on one or two shared priorities per season so expansion feels sustainable for both sides.",
  },
  "fire:fire": {
    dynamicLabel: "High-Voltage Duo",
    synergySummary:
      "Electric enthusiasm, shared courage, and vibrant energy keep life dynamic and inspiring.",
    frictionPoint:
      "Two strong wills can escalate debates rapidly or burn out if neither pauses to handle quiet maintenance.",
    communicationTip:
      "Take a brief cool-down pause during heated disagreements and alternate who takes the lead on joint projects.",
  },
  "fire:air": {
    dynamicLabel: "Spark & Wind",
    synergySummary:
      "Naturally energizing match: Air feeds Fire with fresh ideas and lively dialogue, while Fire gives Air decisive momentum.",
    frictionPoint:
      "Both can jump to the next exciting chapter before closing out smaller emotional or logistical loose ends.",
    communicationTip:
      "Keep a shared simple checklist for commitments and carve out device-free time to stay emotionally grounded.",
  },
  "fire:water": {
    dynamicLabel: "Steam & Transformation",
    synergySummary:
      "Intense, passionate, and deeply creative when balanced—Fire inspires courage while Water adds empathy and nuance.",
    frictionPoint:
      "Blunt directness from Fire can bruise Water's sensitivity, while Water's indirect cues can confuse Fire.",
    communicationTip:
      "Fire: soften delivery without losing honesty. Water: express needs directly instead of hoping they are sensed automatically.",
  },
  "fire:wood": {
    dynamicLabel: "Visionary Momentum",
    synergySummary:
      "Wood fuels Fire's initiative with thoughtful purpose and long-term creativity, producing energetic shared growth.",
    frictionPoint:
      "Over-committing to too many ambitions simultaneously can crowd out rest.",
    communicationTip:
      "Celebrate finished milestones together before adding the next big goal.",
  },
  "air:air": {
    dynamicLabel: "Meeting of Minds",
    synergySummary:
      "Effortless intellectual rapport, curiosity, humor, and mutual respect for independence.",
    frictionPoint:
      "Tendency to over-analyze feelings from a distance rather than sitting with vulnerability.",
    communicationTip:
      "Check in on how you both feel—not just what you think—during important conversations.",
  },
  "air:water": {
    dynamicLabel: "Clarity & Empathy",
    synergySummary:
      "Air brings perspective and calm structure while Water adds intuitive depth, compassion, and creative richness.",
    frictionPoint:
      "Air may default to detached logic during moments when Water seeks warmth and emotional reassurance.",
    communicationTip:
      "Pair empathy with clarity: acknowledge the emotional core first, then explore options together.",
  },
  "air:wood": {
    dynamicLabel: "Strategist & Innovator",
    synergySummary:
      "Sharp analytical communication blends smoothly with Wood's idealistic, growth-focused planning.",
    frictionPoint:
      "Air's crisp critique can occasionally feel overly clinical to Wood's enthusiastic early drafts.",
    communicationTip:
      "Highlight what is working before refining details so ideas keep flowing freely.",
  },
  "water:water": {
    dynamicLabel: "Deep Emotional Resonance",
    synergySummary:
      "High intuitive attunement, tenderness, shared aesthetic sensibility, and compassionate listening.",
    frictionPoint:
      "Both can absorb each other's stress or hesitate to raise practical boundaries out of fear of hurting feelings.",
    communicationTip:
      "Practice gentle, explicit boundaries and keep light-hearted routines that reset the mood.",
  },
  "water:wood": {
    dynamicLabel: "Creative Flow & Cultivation",
    synergySummary:
      "Water nourishes Wood's imagination and growth with empathy, while Wood gives Water gentle forward structure.",
    frictionPoint:
      "Avoiding difficult practical decisions in favor of preserving short-term harmony.",
    communicationTip:
      "Treat honest logistical conversations as an act of care that protects your creative connection.",
  },
  "wood:wood": {
    dynamicLabel: "Parallel Growers",
    synergySummary:
      "Mutual encouragement, shared love of learning, and collaborative long-range vision.",
    frictionPoint:
      "Competing schedules or spreading attention across too many parallel projects.",
    communicationTip:
      "Protect dedicated shared rituals each week so personal growth stays connected rather than drifting apart.",
  },
};

export function evaluateCompatibility(a: PersonPalmProfile, b: PersonPalmProfile) {
  const elementInsight = ELEMENT_MATRIX[pairKey(a.hand_shape, b.hand_shape)];

  let heartDynamic: string;
  if (a.heart_line_style === b.heart_line_style) {
    if (a.heart_line_style === "curved_expressive") {
      heartDynamic =
        "Both share warm, expressive emotional styles—affection is spoken openly, though keeping calm pauses during strong emotions helps.";
    } else if (a.heart_line_style === "straight_action") {
      heartDynamic =
        "Both express loyalty through dependable actions and quiet steadiness—remembering to voice appreciation aloud adds extra warmth.";
    } else {
      heartDynamic =
        "Both hold balanced, adaptable heart styles—capable of blending empathy with thoughtful boundaries.";
    }
  } else if (
    (a.heart_line_style === "curved_expressive" && b.heart_line_style === "straight_action") ||
    (a.heart_line_style === "straight_action" && b.heart_line_style === "curved_expressive")
  ) {
    heartDynamic =
      "Complementary expression gap: one leads with verbal warmth and emotional immediacy while the other demonstrates care through consistent actions. Translating each other's 'love language' turns difference into strength.";
  } else {
    heartDynamic =
      "Harmonious emotional bridge: the balanced/forked partner naturally translates between expressive openness and steady action-oriented care.";
  }

  let headDynamic: string;
  if (a.head_line_style === b.head_line_style) {
    headDynamic =
      a.head_line_style === "analytical_straight"
        ? "Shared analytical thinking style: efficient, clear-headed problem solving—just leave space for playful intuition."
        : "Shared creative thinking style: rich brainstorming and imaginative storytelling—writing down concrete next steps keeps plans moving.";
  } else {
    headDynamic =
      "Complementary thinking styles: one brings crisp analytical structure while the other brings associative creativity—strong team synergy when both voices are respected.";
  }

  return {
    elementInsight,
    heartDynamic,
    headDynamic,
    conflictResolutionTips: [
      elementInsight.communicationTip,
      "Name intent before critique ('I want us on the same team, here is how I experienced that').",
      "Match conversation timing to energy: avoid heavy decisions when either person is exhausted.",
    ],
  };
}
