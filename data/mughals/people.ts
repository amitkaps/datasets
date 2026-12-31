/** @prose
 * # The Mughals' names, dates and reigns
 *
 * What Wikidata doesn't say, or says wrongly, for the people [the build](make.ts) keeps. The reigns
 * are the ones histories commonly give, by the year each began and ended.
 */

/** Each emperor's id in Wikidata, with the years their reign began and ended, in order. */
export const REIGNS: ReadonlyMap<string, readonly [from: number, until: number]> = new Map([
  ["Q797848", [1526, 1530]],
  ["Q486188", [1530, 1556]],
  ["Q8597", [1556, 1605]],
  ["Q83653", [1605, 1627]],
  ["Q83672", [1628, 1658]],
  ["Q485547", [1658, 1707]],
  ["Q544228", [1707, 1712]],
  ["Q544182", [1712, 1713]],
  ["Q559490", [1713, 1719]],
  ["Q3236324", [1719, 1719]],
  ["Q3238719", [1719, 1719]],
  ["Q558714", [1719, 1748]],
  ["Q400807", [1748, 1754]],
  ["Q732026", [1754, 1759]],
  ["Q719449", [1760, 1806]],
  ["Q2091579", [1806, 1837]],
  ["Q127369", [1837, 1857]],
]);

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
