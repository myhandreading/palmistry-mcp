export type PalmShapeInput = "square" | "rectangular" | "oval";
export type FingerLengthInput = "short" | "balanced" | "long";
export type FlexibilityInput = "firm" | "moderate" | "flexible";
export type DominantHandInput = "left" | "right";
export type HandElementId = "earth" | "fire" | "air" | "water" | "wood";

export interface HandShapeProfile {
  id: HandElementId;
  displayName: string;
  westernElement: string;
  fiveElementEquivalent: string;
  visualCriteria: string;
  coreStrengths: string[];
  communicationStyle: string;
  careerAffinities: string[];
  growthTips: string[];
}

export const HAND_SHAPE_PROFILES: Record<HandElementId, HandShapeProfile> = {
  earth: {
    id: "earth",
    displayName: "Earth Hand",
    westernElement: "Earth",
    fiveElementEquivalent: "Earth (Tu)",
    visualCriteria:
      "Broad, square-shaped palm paired with relatively short, sturdy fingers and fewer but clearer major creases.",
    coreStrengths: [
      "Grounded, practical, and dependable under pressure",
      "Strong hands-on execution and preference for tangible results",
      "Steady loyalty and calm, realistic decision-making",
    ],
    communicationStyle:
      "Direct, concise, and concrete. Prefers plain facts, clear action items, and proven examples over abstract speculation.",
    careerAffinities: [
      "Operations, engineering, and construction",
      "Craftsmanship, architecture, and culinary arts",
      "Finance operations, logistics, and project delivery",
    ],
    growthTips: [
      "Leave room for experimentation when routines become overly rigid.",
      "Share feelings verbally rather than assuming actions alone communicate everything.",
    ],
  },
  fire: {
    id: "fire",
    displayName: "Fire Hand",
    westernElement: "Fire",
    fiveElementEquivalent: "Fire (Huo)",
    visualCriteria:
      "Noticeably rectangular (longer) palm paired with shorter fingers, often accompanied by energetic, pronounced lines.",
    coreStrengths: [
      "High initiative, enthusiasm, and bold momentum",
      "Natural leadership and comfort taking calculated risks",
      "Charismatic presence that energizes teams and ideas",
    ],
    communicationStyle:
      "Expressive, fast-paced, and big-picture oriented. Thrives on inspiring visions and decisive conversations rather than repetitive micro-details.",
    careerAffinities: [
      "Entrepreneurship, product leadership, and sales",
      "Performing arts, marketing, and public speaking",
      "Athletics, hospitality, and high-tempo management",
    ],
    growthTips: [
      "Pause before reacting when patience runs thin.",
      "Pair rapid launches with structured follow-through systems to avoid burnout.",
    ],
  },
  air: {
    id: "air",
    displayName: "Air / Metal Hand",
    westernElement: "Air",
    fiveElementEquivalent: "Metal (Jin)",
    visualCriteria:
      "Square, structured palm paired with long, articulate fingers (or well-proportioned balanced fingers with crisp knuckles).",
    coreStrengths: [
      "Analytical clarity, curiosity, and structured problem-solving",
      "Strong verbal precision and capacity to synthesize complex ideas",
      "Objective perspective and disciplined attention to detail",
    ],
    communicationStyle:
      "Thoughtful, articulate, and idea-driven. Values logical coherence, nuance, and intellectual exchange.",
    careerAffinities: [
      "Software engineering, data science, and research",
      "Writing, journalism, law, and strategy consulting",
      "Teaching, systems design, and editorial work",
    ],
    growthTips: [
      "Watch for analysis paralysis when all variables cannot be known in advance.",
      "Balance intellectual processing with embodied rest and emotional check-ins.",
    ],
  },
  water: {
    id: "water",
    displayName: "Water Hand",
    westernElement: "Water",
    fiveElementEquivalent: "Water (Shui)",
    visualCriteria:
      "Long rectangular or softly oval palm paired with long, slender fingers and often a delicate network of fine secondary lines.",
    coreStrengths: [
      "Deep empathy, emotional intelligence, and creative imagination",
      "Strong aesthetic sensitivity and intuitive pattern recognition",
      "Adaptability and genuine care for people's inner experiences",
    ],
    communicationStyle:
      "Warm, nuanced, and attuned to tone and subtext. Connects best in trusting, unhurried conversations.",
    careerAffinities: [
      "Visual design, music, film, and creative writing",
      "Counseling, coaching, user research, and human-centered care",
      "Brand storytelling, curation, and community building",
    ],
    growthTips: [
      "Set clear personal boundaries so you do not absorb everyone else's stress.",
      "Translate rich inspiration into small, scheduled milestones.",
    ],
  },
  wood: {
    id: "wood",
    displayName: "Wood Hand (East Asian Five-Element Archetype)",
    westernElement: "Air–Water Bridge (Balanced Elongated)",
    fiveElementEquivalent: "Wood (Mu)",
    visualCriteria:
      "Gracefully tapered oval or moderately elongated palm with balanced-to-long fingers, prominent joints or slender proportions signaling steady growth.",
    coreStrengths: [
      "Visionary planning, adaptability, and continuous self-improvement",
      "Idealistic drive paired with patient long-term cultivation",
      "Diplomatic bridge-building between analytical and creative perspectives",
    ],
    communicationStyle:
      "Encouraging, forward-looking, and collaborative. Enjoys exploring possibilities, learning curves, and shared purpose.",
    careerAffinities: [
      "Education, organizational development, and sustainability",
      "Product design, editorial curation, and strategic partnerships",
      "Wellness, cultural projects, and independent creative ventures",
    ],
    growthTips: [
      "Prioritize your top one or two commitments instead of branching into too many projects at once.",
      "Give yourself credit for incremental progress rather than holding out for perfection.",
    ],
  },
};

export interface HandShapeClassification {
  primary: HandShapeProfile;
  secondaryNuance?: string;
  flexibilityNote: string;
  dominantHandNote: string;
  matchedRule: string;
}

export function resolveHandShape(params: {
  palm_shape: PalmShapeInput;
  finger_length: FingerLengthInput;
  flexibility?: FlexibilityInput;
  dominant_hand?: DominantHandInput;
}): HandShapeClassification {
  const { palm_shape, finger_length, flexibility = "moderate", dominant_hand } = params;

  let primaryId: HandElementId;
  let secondaryNuance: string | undefined;
  let matchedRule: string;

  if (palm_shape === "square") {
    if (finger_length === "short") {
      primaryId = "earth";
      matchedRule = "Square palm + short fingers -> Earth Hand";
    } else if (finger_length === "long") {
      primaryId = "air";
      matchedRule = "Square palm + long fingers -> Air / Metal Hand";
    } else {
      primaryId = "air";
      secondaryNuance =
        "With balanced finger length on a square palm, you blend Air/Metal analytical structure with Earth-like steadiness.";
      matchedRule = "Square palm + balanced fingers -> Air / Metal Hand (Earth blend)";
    }
  } else if (palm_shape === "rectangular") {
    if (finger_length === "short") {
      primaryId = "fire";
      matchedRule = "Rectangular palm + short fingers -> Fire Hand";
    } else if (finger_length === "long") {
      primaryId = "water";
      matchedRule = "Rectangular palm + long fingers -> Water Hand";
    } else {
      primaryId = "fire";
      secondaryNuance =
        "A rectangular palm with balanced fingers bridges Fire initiative with Water sensitivity, giving both drive and interpersonal awareness.";
      matchedRule = "Rectangular palm + balanced fingers -> Fire Hand (Water blend)";
    }
  } else {
    // oval palm
    if (finger_length === "long") {
      primaryId = "water";
      secondaryNuance =
        "An oval palm with long fingers aligns closely with the classic Water Hand, with subtle East Asian Wood-element refinement.";
      matchedRule = "Oval palm + long fingers -> Water Hand (Wood nuance)";
    } else if (finger_length === "balanced") {
      primaryId = "wood";
      matchedRule = "Oval palm + balanced fingers -> Wood Hand (Five-Element archetype)";
    } else {
      primaryId = "wood";
      secondaryNuance =
        "An oval palm with shorter fingers combines Wood adaptability with pragmatic Earth/Fire directness.";
      matchedRule = "Oval palm + short fingers -> Wood Hand (Earth/Fire blend)";
    }
  }

  const flexibilityNotes: Record<FlexibilityInput, string> = {
    firm:
      "Firm palm/finger flexibility traditionally reflects strong convictions, reliable boundaries, and deliberate change management.",
    moderate:
      "Moderate flexibility suggests a healthy balance between holding steady principles and adapting when circumstances shift.",
    flexible:
      "High flexibility traditionally signals mental openness, curiosity, and ease adjusting to new environments—paired with a reminder to protect focus.",
  };

  const dominantHandNote = dominant_hand
    ? `Dominant hand noted as ${dominant_hand}: in modern palmistry, your ${dominant_hand} (active) hand reflects current habits, conscious choices, and lived experience, while your ${dominant_hand === "right" ? "left" : "right"} (passive) hand reflects baseline temperament and innate tendencies.`
    : "Tip: Compare both hands—your dominant (active) hand reflects current habits and conscious development, while your non-dominant (passive) hand reflects innate temperament.";

  return {
    primary: HAND_SHAPE_PROFILES[primaryId],
    secondaryNuance,
    flexibilityNote: flexibilityNotes[flexibility],
    dominantHandNote,
    matchedRule,
  };
}
