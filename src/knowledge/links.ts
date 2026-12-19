/**
 * Canonical public URLs on myhandreading.com and compliance disclaimer copy.
 * Only verified live public pages are listed here.
 */

export const MYHANDREADING_URLS = {
  home: "https://myhandreading.com",
  scanner: "https://myhandreading.com/ai-palm-reading-scanner/",
  palmistry: "https://myhandreading.com/palmistry/",
  palmLines: "https://myhandreading.com/palm-lines/",
  lifeLine: "https://myhandreading.com/life-line/",
  heartLine: "https://myhandreading.com/heart-line/",
  headLine: "https://myhandreading.com/head-line/",
  moneyLine: "https://myhandreading.com/money-line/",
  sunLine: "https://myhandreading.com/sun-line/",
  marriageLine: "https://myhandreading.com/palm-reading-marriage-line/",
  maleReading: "https://myhandreading.com/palm-reading-for-male/",
  photoGuide: "https://myhandreading.com/palm-photo-guide/",
  match: "https://myhandreading.com/match/",
} as const;

export const COMPLIANCE_DISCLAIMER =
  "Disclaimer: Traditional palmistry (chiromancy) interpretations are provided strictly for entertainment, cultural exploration, and personal self-reflection. They do not predict lifespan, fertility, or medical conditions and should never replace professional healthcare, legal, or financial advice.";

export const SCANNER_CTA =
  `Want automated computer-vision line detection and visual annotation directly in your browser? Try the free, no-signup [AI Palm Reading Scanner](${MYHANDREADING_URLS.scanner}).`;
