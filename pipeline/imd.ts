/** @prose
 * # IMD's months and seasons
 *
 * How the India Meteorological Department's tables name the months, a column each, and the season it
 * puts each month in. [monsoon](../data/monsoon/make.ts) and [heat](../data/heat/make.ts) share it.
 */

/** The months by their column names in IMD's tables, in order. */
export const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
] as const;

/** IMD's four seasons, by the months they start on, counted from 0. */
const SEASONS: [number, string][] = [
  [0, "winter"],
  [2, "pre-monsoon"],
  [5, "monsoon"],
  [9, "post-monsoon"],
];

/** The season a month falls in, by the month counted from 0. */
export function seasonOf(month: number): string {
  return SEASONS.findLast(([start]) => start <= month)?.[1] ?? "winter";
}

/** A month as its first day, by its year and the month counted from 0. */
export function firstDay(year: string, month: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-01`;
}
