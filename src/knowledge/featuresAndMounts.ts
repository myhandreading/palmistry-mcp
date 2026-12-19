import { MYHANDREADING_URLS } from "./links.js";

export type SpecialMarkKey =
  | "letter_m"
  | "simian_line"
  | "mystic_cross"
  | "money_triangle"
  | "apollo_trident"
  | "mars_guardian_line";

export type FeatureKey =
  | "life_line"
  | "heart_line"
  | "head_line"
  | "fate_line"
  | "money_line"
  | "money_triangle"
  | "sun_line"
  | "marriage_line"
  | "letter_m"
  | "simian_line"
  | "mystic_cross"
  | "apollo_trident"
  | "mars_guardian_line"
  | "mount_of_venus"
  | "mount_of_jupiter"
  | "mount_of_saturn"
  | "mount_of_apollo"
  | "mount_of_mercury"
  | "mount_of_mars"
  | "mount_of_luna"
  | "left_vs_right_hand";

export interface PalmFeatureEntry {
  key: FeatureKey;
  title: string;
  category: "major_line" | "minor_line" | "special_mark" | "mount" | "principle";
  aliases: string[];
  location: string;
  howToIdentify: string[];
  variations: Array<{ pattern: string; meaning: string }>;
  commonMyths: string[];
  guideUrl: string;
}

export const PALM_FEATURES: Record<FeatureKey, PalmFeatureEntry> = {
  life_line: {
    key: "life_line",
    title: "Life Line",
    category: "major_line",
    aliases: ["life", "vitality line", "生命线"],
    location:
      "Starts on the radial edge of the palm between the thumb and index finger and curves downward around the base of the thumb (Mount of Venus) toward the wrist.",
    howToIdentify: [
      "Look under indirect natural light with the palm relaxed, not stretched tight.",
      "Trace the arc wrapping around the fleshy thumb pad—do not confuse it with the horizontal Head Line.",
      "Note arc width, line depth, continuity, and any parallel sister line inside the arc.",
    ],
    variations: [
      { pattern: "Wide, deep curve", meaning: "Warmth, robust baseline energy, curiosity for new environments." },
      { pattern: "Closer/narrower curve", meaning: "Conserved energy, selective socializing, thrives on calm pacing." },
      { pattern: "Overlapping break", meaning: "A constructive transition—relocation, lifestyle reset, or career chapter change." },
      { pattern: "Forked lower end", meaning: "Restless curiosity, frequent travel, or living in multiple places." },
      { pattern: "Short visible line", meaning: "Self-reliant bursts of effort; zero relationship to lifespan." },
    ],
    commonMyths: [
      "A short Life Line does NOT mean a short life.",
      "A break in the Life Line is NOT a medical diagnosis or omen of danger.",
    ],
    guideUrl: MYHANDREADING_URLS.lifeLine,
  },
  heart_line: {
    key: "heart_line",
    title: "Heart Line",
    category: "major_line",
    aliases: ["heart", "love line", "感情线"],
    location:
      "Runs horizontally across the upper palm, starting near the outer edge below the little finger and traveling toward the index or middle finger.",
    howToIdentify: [
      "Find the topmost of the two major horizontal creases across the palm.",
      "Observe whether it curves upward toward the fingers or stays relatively straight.",
      "Note where it terminates: under the index finger (Jupiter), between index and middle, or under the middle finger (Saturn).",
    ],
    variations: [
      { pattern: "Curved upward", meaning: "Warm, expressive, open about feelings and empathy." },
      { pattern: "Straight across", meaning: "Steady, action-oriented affection; shows love through reliability." },
      { pattern: "Ends between index & middle", meaning: "Balanced idealism and practical care in relationships." },
      { pattern: "Forked ending", meaning: "Emotionally flexible; able to reconcile empathy with objectivity." },
    ],
    commonMyths: [
      "A straight Heart Line does not mean a person is unfeeling—they simply express care through deeds.",
      "Chained or feathered lines do not guarantee heartbreak; they often indicate rich emotional sensitivity.",
    ],
    guideUrl: MYHANDREADING_URLS.heartLine,
  },
  head_line: {
    key: "head_line",
    title: "Head Line",
    category: "major_line",
    aliases: ["head", "wisdom line", "智慧线"],
    location:
      "Starts on the thumb side between the thumb and index finger (either touching or slightly above the Life Line) and travels across the center of the palm.",
    howToIdentify: [
      "Check whether its starting point joins the Life Line or starts with a clear gap.",
      "Observe the slope: straight toward the outer edge vs. sloping downward toward the Mount of Luna.",
      "Check for a two-pronged ending ('writer's fork').",
    ],
    variations: [
      { pattern: "Straight", meaning: "Logical, pragmatic, evidence-focused reasoning." },
      { pattern: "Gentle slope", meaning: "Balanced analytical and creative synthesis." },
      { pattern: "Deep downward slope", meaning: "Vivid imagination, storytelling, associative intuition." },
      { pattern: "Joined start with Life Line", meaning: "Cautious, deliberate, checks foundations before leaping." },
      { pattern: "Clear gap from Life Line", meaning: "Independent, self-starting, willing to pioneer early." },
    ],
    commonMyths: [
      "Head Line length is NOT a measure of IQ or academic intelligence.",
      "A sloped line does not mean irrationality—it reflects creative pattern recognition.",
    ],
    guideUrl: MYHANDREADING_URLS.headLine,
  },
  fate_line: {
    key: "fate_line",
    title: "Fate Line (Career / Saturn Line)",
    category: "minor_line",
    aliases: ["fate", "career line", "saturn line", "事业线", "命运线"],
    location:
      "Runs vertically up the center of the palm from near the wrist or mid-palm toward the base of the middle finger (Mount of Saturn).",
    howToIdentify: [
      "Tilt the palm slightly under side light—this line is often lighter than the three major lines.",
      "Note where it begins (near wrist, inside Life Line, or mid-palm) and whether it shifts direction.",
    ],
    variations: [
      { pattern: "Deep and continuous", meaning: "Strong vocational structure and early sense of responsibility." },
      { pattern: "Starts mid-palm", meaning: "Self-directed path shaped by personal discoveries rather than an early blueprint." },
      { pattern: "Broken or shifted segments", meaning: "Deliberate career pivots or evolving professional identities." },
      { pattern: "Absent", meaning: "Common among adaptable, independent thinkers who thrive outside rigid tracks." },
    ],
    commonMyths: [
      "Having no Fate Line does NOT mean bad luck or lack of career success—it often highlights personal freedom.",
    ],
    guideUrl: MYHANDREADING_URLS.moneyLine,
  },
  money_line: {
    key: "money_line",
    title: "Money Line (Mercury / Resource Line)",
    category: "minor_line",
    aliases: ["money", "wealth line", "mercury line", "财运线"],
    location:
      "Small vertical crease(s) rising toward the base of the little finger (Mount of Mercury), often reviewed together with the Fate Line and Money Triangle.",
    howToIdentify: [
      "Inspect the region directly below the little finger above the Heart Line.",
      "Also look in the center of the palm where diagonal lines intersect the Head and Fate Lines.",
    ],
    variations: [
      { pattern: "Clear straight vertical crease", meaning: "Organized commercial sense and clear resource communication." },
      { pattern: "Multiple fine lines", meaning: "Varied income ideas or multi-channel curiosity." },
      { pattern: "Not visible", meaning: "Completely normal; financial habits are built through skills and discipline." },
    ],
    commonMyths: [
      "Money lines cannot predict windfalls, lottery wins, or guaranteed wealth.",
    ],
    guideUrl: MYHANDREADING_URLS.moneyLine,
  },
  money_triangle: {
    key: "money_triangle",
    title: "Money Triangle",
    category: "special_mark",
    aliases: ["wealth triangle", "triangle of wealth", "财库", "财富三角"],
    location:
      "Located in the center of the palm, formed by the intersection of the Head Line, Fate Line, and a diagonal Mercury/health-style connector line.",
    howToIdentify: [
      "Locate the Head Line and Fate Line intersection in the central palm.",
      "Check if a third diagonal line closes the lower-right corner into a distinct triangle.",
      "Note whether the three corners meet cleanly ('closed') or leave visible gaps ('open').",
    ],
    variations: [
      { pattern: "Closed triangle", meaning: "Traditionally linked with steady saving habits and intentional capital retention." },
      { pattern: "Open corner(s)", meaning: "Strong earning drive paired with a cue to tighten budgeting or cash-flow buffers." },
      { pattern: "Absent", meaning: "Very common; does not limit financial capability." },
    ],
    commonMyths: [
      "An open or absent Money Triangle does not doom anyone to financial loss—it is a symbolic prompt for mindful budgeting.",
    ],
    guideUrl: MYHANDREADING_URLS.moneyLine,
  },
  sun_line: {
    key: "sun_line",
    title: "Sun Line (Apollo / Success Line)",
    category: "minor_line",
    aliases: ["sun", "apollo line", "success line", "太阳线", "成功线"],
    location:
      "A vertical crease rising toward the base of the ring finger (Mount of Apollo), running parallel to the Fate Line.",
    howToIdentify: [
      "Look below the ring finger—either starting above the Heart Line or extending lower into the palm.",
      "It is frequently shorter and subtler than the Fate Line.",
    ],
    variations: [
      { pattern: "Long and clear", meaning: "Sustained creative pride, charisma, and recognition for craft." },
      { pattern: "Starts above Heart Line", meaning: "Deepening artistic satisfaction and visibility in later chapters." },
      { pattern: "Double or trident tip", meaning: "Versatile talent spanning multiple creative or public spheres." },
      { pattern: "Absent", meaning: "Normal and common; success does not require a visible Sun Line." },
    ],
    commonMyths: [
      "No Sun Line does NOT mean no success—it simply means fulfillment is quieter or internally measured.",
    ],
    guideUrl: MYHANDREADING_URLS.sunLine,
  },
  marriage_line: {
    key: "marriage_line",
    title: "Marriage / Relationship Line",
    category: "minor_line",
    aliases: ["marriage", "relationship line", "affection line", "婚姻线"],
    location:
      "Short horizontal crease(s) on the outer percussion edge of the palm between the Heart Line and the base of the little finger.",
    howToIdentify: [
      "Slightly curve your hand inward and view the outer edge below the little finger.",
      "Focus only on clearly etched lines rather than tiny skin wrinkles.",
    ],
    variations: [
      { pattern: "Single clear crease", meaning: "Focused, steady orientation toward deep long-term partnership." },
      { pattern: "Two clear creases", meaning: "Strong capacity for meaningful emotional chapters and connection." },
      { pattern: "Upward-curving tip", meaning: "Optimistic, supportive partnership outlook." },
      { pattern: "Forked tip", meaning: "Highlights the value of open dialogue when lifestyles diverge." },
    ],
    commonMyths: [
      "Marriage lines do NOT count the exact number of weddings, divorces, or children.",
    ],
    guideUrl: MYHANDREADING_URLS.marriageLine,
  },
  letter_m: {
    key: "letter_m",
    title: "Letter M in the Palm",
    category: "special_mark",
    aliases: ["m line", "palm m", "m字纹", "letter m"],
    location:
      "Spanning the center of the palm where the Life, Head, Fate, and Heart Lines connect to visually sketch the capital letter 'M'.",
    howToIdentify: [
      "Trace up the Life Line, down the Head Line, up the Fate Line, and across the Heart Line.",
      "A true Letter M requires a visible Fate Line bridging the Head and Heart Lines cleanly.",
    ],
    variations: [
      { pattern: "Crisp, balanced M", meaning: "Traditionally symbolizes integrated intuition, discipline, and aligned head-heart-action habits." },
      { pattern: "Partial M", meaning: "Shows emerging alignment between career direction and personal values." },
    ],
    commonMyths: [
      "The Letter M is relatively common among people with a clear Fate Line; it is a reflective motif for integration, not a guaranteed prophecy of riches.",
    ],
    guideUrl: MYHANDREADING_URLS.palmLines,
  },
  simian_line: {
    key: "simian_line",
    title: "Simian Line (Single Transverse Palmar Crease)",
    category: "special_mark",
    aliases: ["simian", "single palmar crease", "断掌"],
    location:
      "A single continuous horizontal crease running straight across the palm where the Head Line and Heart Line merge into one.",
    howToIdentify: [
      "Confirm that there is ONE unified line spanning edge-to-edge rather than two separate parallel lines.",
      "Note whether it appears on one hand (unilateral) or both hands (bilateral).",
    ],
    variations: [
      { pattern: "Classic unified crease", meaning: "Traditionally linked with intense single-minded focus—feelings and thoughts move as one unified force." },
      { pattern: "Simian-like with minor branches", meaning: "High drive with softer outlets for reflection and flexibility." },
    ],
    commonMyths: [
      "In healthy individuals, a single palmar crease is a normal anatomical variation—it is NOT a curse, nor does it predict relationship failure or medical issues.",
    ],
    guideUrl: MYHANDREADING_URLS.palmLines,
  },
  mystic_cross: {
    key: "mystic_cross",
    title: "Mystic Cross",
    category: "special_mark",
    aliases: ["cross of intuition", "神秘十字纹"],
    location:
      "An independent X- or +-shaped cross sitting inside the Quadrangle (the open space between the Heart Line and Head Line), often beneath the middle or ring finger.",
    howToIdentify: [
      "Look in the space between the Heart and Head Lines.",
      "Distinguish an independent cross from the ordinary crossing of the Fate Line and a stray line.",
    ],
    variations: [
      { pattern: "Centered under middle finger", meaning: "Traditionally associated with philosophical curiosity, intuition, and interest in human psychology or symbolism." },
      { pattern: "Slightly toward ring finger", meaning: "Blends intuitive insight with creative or aesthetic appreciation." },
    ],
    commonMyths: [
      "The Mystic Cross represents curiosity and reflective intuition—not supernatural abilities.",
    ],
    guideUrl: MYHANDREADING_URLS.palmLines,
  },
  apollo_trident: {
    key: "apollo_trident",
    title: "Apollo Trident (Trident on the Sun Mount)",
    category: "special_mark",
    aliases: ["trident", "sun trident", "三叉戟纹"],
    location:
      "Three upward prongs branching cleanly from the top of the Sun Line beneath the ring finger (Mount of Apollo).",
    howToIdentify: [
      "Verify that all three prongs rise smoothly from a single vertical stem rather than random crossing creases.",
    ],
    variations: [
      { pattern: "Clear symmetrical three-prong fork", meaning: "Traditionally viewed as a mark of broad creative talent, warmth, and multi-faceted expression." },
    ],
    commonMyths: [
      "A trident mark symbolizes versatile expression, not effortless luck without work.",
    ],
    guideUrl: MYHANDREADING_URLS.sunLine,
  },
  mars_guardian_line: {
    key: "mars_guardian_line",
    title: "Mars / Guardian (Sister) Line",
    category: "special_mark",
    aliases: ["mars line", "guardian angel line", "sister line", "火星线", "贵人线"],
    location:
      "A secondary line curving smoothly along the inner side of the Life Line (on the thumb/Mount of Venus side).",
    howToIdentify: [
      "Look just inside the Life Line curve toward the thumb.",
      "It runs roughly parallel to a segment or the full arc of the Life Line.",
    ],
    variations: [
      { pattern: "Parallel inner sister line", meaning: "Traditionally symbolizes resilience, strong social support, and extra stamina during busy chapters." },
    ],
    commonMyths: [
      "It is a symbolic metaphor for inner grit and supportive allies, not literal supernatural intervention.",
    ],
    guideUrl: MYHANDREADING_URLS.lifeLine,
  },
  mount_of_venus: {
    key: "mount_of_venus",
    title: "Mount of Venus",
    category: "mount",
    aliases: ["venus", "venus mount", "金星丘"],
    location: "The large cushioned pad at the base of the thumb, enclosed by the Life Line.",
    howToIdentify: [
      "Observe fullness, firmness, and surface grid lines when the hand rests naturally.",
    ],
    variations: [
      { pattern: "Well-developed, elastic", meaning: "Warmth, hospitality, sensory appreciation, and vitality." },
      { pattern: "Flatter or leaner", meaning: "Calm restraint, intellectual focus, and selective emotional output." },
    ],
    commonMyths: ["A full Mount of Venus reflects general warmth and appreciation for beauty, not lack of self-control."],
    guideUrl: MYHANDREADING_URLS.palmistry,
  },
  mount_of_jupiter: {
    key: "mount_of_jupiter",
    title: "Mount of Jupiter",
    category: "mount",
    aliases: ["jupiter", "jupiter mount", "木星丘"],
    location: "The cushioned pad directly beneath the index finger.",
    howToIdentify: ["Check how full the pad is relative to neighboring mounts under the other fingers."],
    variations: [
      { pattern: "Balanced fullness", meaning: "Healthy confidence, mentorship, vision, and leadership drive." },
      { pattern: "Flat", meaning: "Prefers behind-the-scenes contribution over formal spotlight." },
    ],
    commonMyths: ["A prominent Jupiter Mount suggests constructive ambition rather than arrogance."],
    guideUrl: MYHANDREADING_URLS.palmistry,
  },
  mount_of_saturn: {
    key: "mount_of_saturn",
    title: "Mount of Saturn",
    category: "mount",
    aliases: ["saturn", "saturn mount", "土星丘"],
    location: "The area directly beneath the middle finger.",
    howToIdentify: ["Usually flatter than Jupiter or Venus; check for balance and vertical Fate Line arrival."],
    variations: [
      { pattern: "Moderate, balanced", meaning: "Patience, conscientiousness, and love of deep study." },
      { pattern: "Notably prominent", meaning: "Strong solitude preference, analytical seriousness, and high personal standards." },
    ],
    commonMyths: ["Saturn traits symbolize discipline and reflection, not gloom or misfortune."],
    guideUrl: MYHANDREADING_URLS.palmistry,
  },
  mount_of_apollo: {
    key: "mount_of_apollo",
    title: "Mount of Apollo (Sun Mount)",
    category: "mount",
    aliases: ["apollo", "sun mount", "太阳丘"],
    location: "The cushioned pad directly beneath the ring finger.",
    howToIdentify: ["Inspect fullness and look for a rising Sun Line or fine vertical lines."],
    variations: [
      { pattern: "Well-formed", meaning: "Aesthetic appreciation, optimism, storytelling, and creative flair." },
      { pattern: "Flat", meaning: "Practical focus over theatrical self-expression." },
    ],
    commonMyths: ["Apollo traits apply to everyday taste and craftsmanship, not only fame."],
    guideUrl: MYHANDREADING_URLS.sunLine,
  },
  mount_of_mercury: {
    key: "mount_of_mercury",
    title: "Mount of Mercury",
    category: "mount",
    aliases: ["mercury", "mercury mount", "水星丘"],
    location: "The cushioned pad directly beneath the little finger.",
    howToIdentify: ["Observe fullness under the pinky and check for crisp vertical communication/money creases."],
    variations: [
      { pattern: "Well-developed", meaning: "Quick wit, commercial instinct, persuasive communication, and adaptability." },
      { pattern: "Flat", meaning: "Prefers listening and thoughtful reflection before speaking." },
    ],
    commonMyths: ["Mercury agility denotes communication skill and resourcefulness, not trickery."],
    guideUrl: MYHANDREADING_URLS.moneyLine,
  },
  mount_of_mars: {
    key: "mount_of_mars",
    title: "Mounts of Mars (Inner, Outer & Plain of Mars)",
    category: "mount",
    aliases: ["mars", "mars mount", "火星丘", "火星平原"],
    location:
      "Three zones: Inner Mars sits between the thumb base and Jupiter; Outer Mars sits on the outer edge between Mercury and Luna; the Plain of Mars is the center of the palm.",
    howToIdentify: ["Gently press the outer edge below the Heart Line (Outer Mars) and above Venus (Inner Mars) to sense firmness."],
    variations: [
      { pattern: "Firm Outer Mars", meaning: "Quiet persistence, moral courage, and composure under pressure." },
      { pattern: "Firm Inner Mars", meaning: "Active initiative, assertiveness, and willingness to take action." },
    ],
    commonMyths: ["Strong Mars mounts represent healthy courage and resilience, not aggression."],
    guideUrl: MYHANDREADING_URLS.palmistry,
  },
  mount_of_luna: {
    key: "mount_of_luna",
    title: "Mount of Luna (Moon Mount)",
    category: "mount",
    aliases: ["luna", "moon mount", "太阴丘", "月丘"],
    location: "The lower outer heel of the palm on the little-finger side, opposite the thumb pad.",
    howToIdentify: ["Look at the fullness along the lower outer edge and whether the Head Line slopes toward it."],
    variations: [
      { pattern: "Full and rounded", meaning: "Rich imagination, love of travel, empathy, and artistic intuition." },
      { pattern: "Leaner", meaning: "Concrete, grounded focus anchored in immediate realities." },
    ],
    commonMyths: ["A developed Mount of Luna reflects creative depth, not impracticality."],
    guideUrl: MYHANDREADING_URLS.palmistry,
  },
  left_vs_right_hand: {
    key: "left_vs_right_hand",
    title: "Left Hand vs. Right Hand in Palmistry",
    category: "principle",
    aliases: ["left vs right", "which hand", "dominant hand", "male palm reading", "左右手", "男左女右"],
    location:
      "Applies to both hands: compare your Dominant (Active) hand against your Non-Dominant (Passive) hand.",
    howToIdentify: [
      "Identify which hand you write and perform primary daily tasks with—that is your Active (Dominant) hand.",
      "Look at your Passive (Non-Dominant) hand first for baseline temperament and inherited tendencies.",
      "Compare with your Active hand to see how habits, choices, and experiences have shaped you over time.",
    ],
    variations: [
      { pattern: "Modern Active vs. Passive approach", meaning: "Works equally for all genders: Passive = innate potential; Active = lived reality and conscious choices." },
      { pattern: "Traditional 'Male Left / Female Right' folklore", meaning: "Historical cultural custom; modern palmists prefer the dominant-hand rule while comparing both hands for fuller context." },
      { pattern: "Noticeable differences between hands", meaning: "Suggests active personal growth—you have intentionally cultivated habits beyond your starting temperament." },
    ],
    commonMyths: [
      "You do not need to ignore one hand based on gender; comparing both hands gives the clearest reflective picture.",
    ],
    guideUrl: MYHANDREADING_URLS.maleReading,
  },
};

export const SPECIAL_MARK_KEYS: SpecialMarkKey[] = [
  "letter_m",
  "simian_line",
  "mystic_cross",
  "money_triangle",
  "apollo_trident",
  "mars_guardian_line",
];

export const FEATURE_KEYS: FeatureKey[] = Object.keys(PALM_FEATURES) as FeatureKey[];

export function findPalmFeature(query: string): {
  exact: boolean;
  entry?: PalmFeatureEntry;
  suggestions: FeatureKey[];
} {
  const normalized = query.trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (normalized in PALM_FEATURES) {
    return { exact: true, entry: PALM_FEATURES[normalized as FeatureKey], suggestions: [] };
  }

  const plainQuery = query.trim().toLowerCase();
  for (const entry of Object.values(PALM_FEATURES)) {
    if (
      entry.title.toLowerCase() === plainQuery ||
      entry.aliases.some((alias) => alias.toLowerCase() === plainQuery)
    ) {
      return { exact: true, entry, suggestions: [] };
    }
  }

  // Fuzzy substring score (ignoring generic palmistry stop-words on token matching)
  const genericTokens = new Set([
    "line",
    "lines",
    "mount",
    "mounts",
    "of",
    "the",
    "palm",
    "palmar",
    "hand",
    "crease",
    "mark",
    "vs",
    "and",
  ]);
  const queryTokens = plainQuery
    .split(/[\s_/-]+/)
    .filter((t) => t.length >= 2 && !genericTokens.has(t));

  const scored = Object.values(PALM_FEATURES)
    .map((entry) => {
      const haystacks = [
        entry.key.replace(/_/g, " "),
        entry.title.toLowerCase(),
        ...entry.aliases.map((a) => a.toLowerCase()),
      ];
      let score = 0;
      for (const h of haystacks) {
        if (h.includes(plainQuery) || plainQuery.includes(h)) {
          score += 3;
        } else {
          for (const t of queryTokens) {
            if (h.includes(t)) {
              score += 1;
            }
          }
        }
      }
      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    return {
      exact: false,
      entry: scored[0].entry,
      suggestions: scored.slice(0, 4).map((s) => s.entry.key),
    };
  }

  return {
    exact: false,
    suggestions: ["life_line", "heart_line", "head_line", "money_line", "left_vs_right_hand"],
  };
}
