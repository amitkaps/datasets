/** @prose
 * # The Mughals' names and years
 *
 * What Wikidata says oddly or in two ways, for the people [the build](make.ts) keeps. The reigns
 * need nothing here, since Wikidata states one day for the start and end of each.
 */

/** The names Wikidata writes in a way a reader wouldn't, or that two people share. */
export const NAMES: ReadonlyMap<string, string> = new Map([
  ["Q83653", "Jahangir"],
  ["Q7462296", "Shahryar"],
  ["Q76237531", "Sulaiman Shikoh"],
  ["Q6932749", "Muhammad Sultan"],
  ["Q204282", "Zinat-un-Nissa"],
  ["Q169346", "Zeb-un-Nissa"],
  ["Q16859415", "Mirza Jawan Bakht (born 1749)"],
  ["Q1938563", "Mirza Jawan Bakht (born 1841)"],
]);

/** The years chosen where Wikidata states two, or one a year out from a change of calendar. */
export const YEARS: ReadonlyMap<string, { born?: number; died?: number }> = new Map([
  ["Q797848", { died: 1530 }],
  ["Q2041521", { born: 1523 }],
  ["Q4807138", { died: 1557 }],
  ["Q1645415", { died: 1661 }],
  ["Q559490", { born: 1683 }],
  ["Q3238719", { born: 1696 }],
  ["Q558714", { died: 1748 }],
  ["Q6874837", { born: 1816 }],
]);

/** The children left out: a legend, one stated twice, and two whose facts don't hold together. */
export const DOUBTFUL: ReadonlySet<string> = new Set([
  "Q4737026",
  "Q108772762",
  "Q136652098",
  "Q4778084",
]);
