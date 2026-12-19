import { MYHANDREADING_URLS } from "./links.js";

export interface LifeLineInput {
  curve?: "wide" | "moderate" | "narrow";
  depth?: "deep" | "moderate" | "faint";
  length?: "long" | "medium" | "short";
  trait?: "continuous" | "broken_overlapping" | "forked_base" | "chained" | "double_sister_line";
}

export interface HeartLineInput {
  shape?: "curved_upward" | "straight" | "gentle_curve";
  ending_under?: "index" | "between_index_middle" | "middle";
  trait?: "clean" | "forked_tip" | "chained" | "feathered" | "broken";
}

export interface HeadLineInput {
  slope?: "straight" | "gentle_slope" | "deep_slope";
  start_with_life_line?: "joined" | "slight_gap" | "wide_gap";
  trait?: "clean" | "writers_fork" | "short_crisp" | "broken";
}

export interface FateMoneyLineInput {
  presence?: "deep_continuous" | "starts_mid_palm" | "faint" | "absent" | "broken_pivot";
  money_triangle?: "closed" | "open" | "not_visible";
}

export interface SunLineInput {
  presence?: "long_unbroken" | "above_heart_line" | "double" | "trident" | "absent";
}

export interface MarriageLineInput {
  pattern?: "single_deep" | "two_parallel" | "forked" | "upward_curve" | "faint_or_absent";
  position?: "lower" | "middle" | "upper";
}

export interface LineAnalysisSection {
  lineKey: string;
  title: string;
  summary: string;
  observations: string[];
  mythBuster?: string;
  guideUrl: string;
}

export function interpretLifeLine(input: LifeLineInput): LineAnalysisSection {
  const observations: string[] = [];

  if (input.curve === "wide") {
    observations.push(
      "Wide, sweeping arc around the Mount of Venus: traditionally associated with generous vitality, warmth, curiosity for travel/new experiences, and openness to life."
    );
  } else if (input.curve === "moderate") {
    observations.push(
      "Balanced arc: suggests steady day-to-day stamina and a practical rhythm between socializing and recharging."
    );
  } else if (input.curve === "narrow") {
    observations.push(
      "Closer curve near the thumb: traditionally reflects a self-protective, energy-conscious nature that thrives with intentional pacing and quiet recovery time."
    );
  }

  if (input.depth === "deep") {
    observations.push(
      "Deep, clear crease: points to consistent baseline resilience and strong recovery habits."
    );
  } else if (input.depth === "moderate") {
    observations.push(
      "Moderate depth: indicates adaptable energy levels that respond well to sleep, exercise, and routine."
    );
  } else if (input.depth === "faint") {
    observations.push(
      "Fainter crease: traditionally read as sensitivity to stress or overstimulation—favoring sustainable pacing over marathon sprints."
    );
  }

  if (input.length === "long") {
    observations.push(
      "Long path curving toward the wrist: symbolizes sustained life engagement and long-horizon stamina."
    );
  } else if (input.length === "medium") {
    observations.push(
      "Medium span: very common; reflects focused energy invested into distinct chapters of life."
    );
  } else if (input.length === "short") {
    observations.push(
      "Shorter visible span: in modern palmistry, a shorter life line simply reflects self-reliant, focused bursts of energy or an energy style that leans on external structure and rest—it has zero connection to lifespan."
    );
  }

  if (input.trait === "continuous") {
    observations.push(
      "Continuous flow: suggests steady continuity in core lifestyle habits and personal grounding."
    );
  } else if (input.trait === "broken_overlapping") {
    observations.push(
      "Broken or overlapping segment: traditionally viewed as a positive chapter transition—relocation, career shift, or lifestyle reinvention—with overlapping lines signifying a cushioned bridge between chapters."
    );
  } else if (input.trait === "forked_base") {
    observations.push(
      "Forked base near the wrist: often linked with travel, living away from one's birthplace, or balancing two distinct lifestyles."
    );
  } else if (input.trait === "chained") {
    observations.push(
      "Chained texture in segments: reflects periods of heightened sensitivity or juggling competing demands, highlighting the value of restorative routines."
    );
  } else if (input.trait === "double_sister_line") {
    observations.push(
      "Double / Mars sister line running alongside: traditionally regarded as a supportive buffer symbolizing extra grit, loyal allies, and bounce-back capacity."
    );
  }

  return {
    lineKey: "life_line",
    title: "Life Line (Vitality & Lifestyle Rhythm)",
    summary:
      observations[0] ??
      "The Life Line reflects personal energy style, grounding, and major lifestyle transitions.",
    observations,
    mythBuster:
      "Myth check: The Life Line NEVER predicts lifespan, longevity, or medical outcomes. A short or broken life line reflects lifestyle shifts or energy-management style—not longevity.",
    guideUrl: MYHANDREADING_URLS.lifeLine,
  };
}

export function interpretHeartLine(input: HeartLineInput): LineAnalysisSection {
  const observations: string[] = [];

  if (input.shape === "curved_upward") {
    observations.push(
      "Curved upward: expresses warmth openly, values emotional resonance, and usually feels comfortable articulating affection."
    );
  } else if (input.shape === "gentle_curve") {
    observations.push(
      "Gentle curve: blends heartfelt empathy with calm composure—warm without being impulsive."
    );
  } else if (input.shape === "straight") {
    observations.push(
      "Straight, horizontal path: expresses care through reliability, thoughtful actions, and steady consistency rather than dramatic gestures."
    );
  }

  if (input.ending_under === "index") {
    observations.push(
      "Ending beneath the index finger (Jupiter): holds high relationship ideals, values mutual respect, and looks for shared purpose in close bonds."
    );
  } else if (input.ending_under === "between_index_middle") {
    observations.push(
      "Ending between the index and middle fingers: balances romantic idealism with practical give-and-take—often seen as a harmonious emotional signature."
    );
  } else if (input.ending_under === "middle") {
    observations.push(
      "Ending beneath the middle finger (Saturn): approaches intimacy with selectivity, privacy, and deep loyalty once trust is earned."
    );
  }

  if (input.trait === "clean") {
    observations.push("Clean, uncluttered line: suggests clear emotional boundaries and straightforward attachment needs.");
  } else if (input.trait === "forked_tip") {
    observations.push(
      "Forked tip: signals emotional versatility—able to see both sides in a disagreement and balance head with heart."
    );
  } else if (input.trait === "chained") {
    observations.push(
      "Chained sections: reflects heightened emotional nuance, deep sensitivity to atmosphere, and thoughtful processing of relationships."
    );
  } else if (input.trait === "feathered") {
    observations.push(
      "Feathered fine branches: suggests friendliness, sociability, and warmth across many connections."
    );
  } else if (input.trait === "broken") {
    observations.push(
      "Break in the line: symbolizes an emotional turning point or lesson that reshaped how you set boundaries and communicate needs."
    );
  }

  return {
    lineKey: "heart_line",
    title: "Heart Line (Emotional Expression & Connection Style)",
    summary:
      observations[0] ??
      "The Heart Line describes how you experience affection, emotional boundaries, and interpersonal warmth.",
    observations,
    mythBuster:
      "Myth check: A straight or broken Heart Line does not mean someone is cold or unlucky in love; it simply reflects action-oriented expression or meaningful personal growth.",
    guideUrl: MYHANDREADING_URLS.heartLine,
  };
}

export function interpretHeadLine(input: HeadLineInput): LineAnalysisSection {
  const observations: string[] = [];

  if (input.slope === "straight") {
    observations.push(
      "Straight across the palm: favors structured logic, concrete evidence, practical planning, and clear-eyed problem-solving."
    );
  } else if (input.slope === "gentle_slope") {
    observations.push(
      "Gentle downward slope: bridges practical reasoning with creative intuition—effective at translating big ideas into real plans."
    );
  } else if (input.slope === "deep_slope") {
    observations.push(
      "Deep curve toward the Mount of Luna: signals vivid imagination, associative storytelling, artistic flair, and strong lateral thinking."
    );
  }

  if (input.start_with_life_line === "joined") {
    observations.push(
      "Joined at the start with the Life Line: thoughtful, family-aware, and cautious before making major leaps; prefers checking fundamentals first."
    );
  } else if (input.start_with_life_line === "slight_gap") {
    observations.push(
      "Slight gap from the Life Line: independent thinker with healthy confidence who still weighs risks before committing."
    );
  } else if (input.start_with_life_line === "wide_gap") {
    observations.push(
      "Wide gap from the Life Line: bold, self-directed, and unconventional; learns fastest through direct initiative and experimentation."
    );
  }

  if (input.trait === "clean") {
    observations.push("Clean single track: strong mental concentration and steady focus on chosen priorities.");
  } else if (input.trait === "writers_fork") {
    observations.push(
      "Writer's fork (bifurcated ending): classic indicator of dual-mode thinking—combining pragmatic communication with imaginative synthesis."
    );
  } else if (input.trait === "short_crisp") {
    observations.push(
      "Short, crisp line: quick, pragmatic decision-maker who cuts straight to the essence without overcomplicating matters."
    );
  } else if (input.trait === "broken") {
    observations.push(
      "Break in the Head Line: traditionally marks a deliberate mindset shift, career re-skilling, or change in worldview."
    );
  }

  return {
    lineKey: "head_line",
    title: "Head Line (Thinking Style & Decision Making)",
    summary:
      observations[0] ??
      "The Head Line highlights cognitive style—how you learn, reason, imagine, and make decisions.",
    observations,
    mythBuster:
      "Myth check: Head Line length does not measure IQ; a shorter crisp line reflects concise, action-oriented thinking rather than lower intelligence.",
    guideUrl: MYHANDREADING_URLS.headLine,
  };
}

export function interpretFateMoneyLine(input: FateMoneyLineInput): LineAnalysisSection {
  const observations: string[] = [];

  if (input.presence === "deep_continuous") {
    observations.push(
      "Deep, continuous vertical line: suggests an early sense of direction, strong accountability, and steady career progression."
    );
  } else if (input.presence === "starts_mid_palm") {
    observations.push(
      "Starts mid-palm: reflects self-made momentum—finding your clearest vocational stride through lived experience rather than a pre-set script."
    );
  } else if (input.presence === "faint") {
    observations.push(
      "Faint or subtle path: signals flexibility and openness to portfolio careers or varied creative roles."
    );
  } else if (input.presence === "absent") {
    observations.push(
      "No prominent Fate Line: completely normal and common among self-directed, multi-passionate people who prefer freedom over a single rigid career track."
    );
  } else if (input.presence === "broken_pivot") {
    observations.push(
      "Broken or shifting segments: traditionally reflects intentional career pivots, industry changes, or reinvention phases."
    );
  }

  if (input.money_triangle === "closed") {
    observations.push(
      "Closed Money Triangle (formed by Head, Fate, and Mercury/minor lines): traditionally symbolizes disciplined saving habits and structured resource stewardship."
    );
  } else if (input.money_triangle === "open") {
    observations.push(
      "Open Money Triangle: suggests strong earning creativity paired with a helpful reminder to automate savings and track recurring expenses."
    );
  } else if (input.money_triangle === "not_visible") {
    observations.push(
      "No distinct Money Triangle visible: financial outcomes still depend on skills, habits, and strategy—many practical earners do not show a geometric triangle crease."
    );
  }

  return {
    lineKey: "fate_money_line",
    title: "Fate & Money Line (Career Direction & Resource Habits)",
    summary:
      observations[0] ??
      "The Fate / Money Line reflects vocational structure, career pivots, and personal approach to building resources.",
    observations,
    mythBuster:
      "Myth check: Lacking a Fate Line or Money Triangle does not predict financial hardship—it commonly marks autonomy and non-linear career paths.",
    guideUrl: MYHANDREADING_URLS.moneyLine,
  };
}

export function interpretSunLine(input: SunLineInput): LineAnalysisSection {
  const observations: string[] = [];

  if (input.presence === "long_unbroken") {
    observations.push(
      "Long, unbroken Sun (Apollo) Line: traditionally linked with sustained creative fulfillment, personal warmth, and recognizable craft."
    );
  } else if (input.presence === "above_heart_line") {
    observations.push(
      "Appears above the Heart Line: reflects maturing creative satisfaction and recognition that deepens through experience."
    );
  } else if (input.presence === "double") {
    observations.push(
      "Double Sun Lines: suggests multi-disciplinary talents—balancing two complementary creative or professional arenas."
    );
  } else if (input.presence === "trident") {
    observations.push(
      "Trident-like ending under the ring finger: a rare traditional motif symbolizing expressive breadth, optimism, and multifaceted visibility."
    );
  } else if (input.presence === "absent") {
    observations.push(
      "Absent Sun Line: very common! Many fulfilled, accomplished people do not have a visible Sun Line—it simply means satisfaction comes from steady craftsmanship rather than chasing spotlight."
    );
  }

  return {
    lineKey: "sun_line",
    title: "Sun / Apollo Line (Creative Expression & Fulfillment)",
    summary:
      observations[0] ??
      "The Sun Line is a secondary marker associated with creative expression, personal charisma, and public visibility.",
    observations,
    mythBuster:
      "Myth check: The Sun Line is a bonus indicator, not a prerequisite for success. Its absence never means a lack of achievement or happiness.",
    guideUrl: MYHANDREADING_URLS.sunLine,
  };
}

export function interpretMarriageLine(input: MarriageLineInput): LineAnalysisSection {
  const observations: string[] = [];

  if (input.pattern === "single_deep") {
    observations.push(
      "Single clear horizontal crease: traditionally reflects deep focus on one committed partnership style and valuing long-term stability."
    );
  } else if (input.pattern === "two_parallel") {
    observations.push(
      "Two parallel creases: represents strong capacity for meaningful bonding—often reflecting significant formative relationships or distinct chapters of emotional closeness."
    );
  } else if (input.pattern === "forked") {
    observations.push(
      "Forked ending: invites intentional communication when partners have different schedules, ambitions, or viewpoints."
    );
  } else if (input.pattern === "upward_curve") {
    observations.push(
      "Gentle upward curve: traditionally read as optimism, mutual encouragement, and buoyant companionship."
    );
  } else if (input.pattern === "faint_or_absent") {
    observations.push(
      "Faint or absent crease: completely normal—skin folds on the outer palm edge vary greatly and never prevent fulfilling relationships."
    );
  }

  if (input.position === "lower") {
    observations.push(
      "Positioned lower (closer to the Heart Line): traditionally associated with earlier-chapter awareness of emotional commitment."
    );
  } else if (input.position === "middle") {
    observations.push(
      "Positioned centrally on the Mount of Mercury edge: reflects balanced timing—building partnership alongside personal maturity."
    );
  } else if (input.position === "upper") {
    observations.push(
      "Positioned higher (closer to the pinky base): traditionally associated with valuing independence first and choosing partnership deliberately."
    );
  }

  return {
    lineKey: "marriage_line",
    title: "Marriage / Relationship Line (Partnership Style)",
    summary:
      observations[0] ??
      "Relationship creases on the outer edge below the little finger symbolize attitudes toward closeness and commitment.",
    observations,
    mythBuster:
      "Myth check: Relationship lines do NOT count how many marriages or children a person will have—they symbolize emotional bonding themes only.",
    guideUrl: MYHANDREADING_URLS.marriageLine,
  };
}
