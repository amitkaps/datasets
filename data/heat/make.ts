/** @prose
 * # heat
 *
 * India's mean and lowest temperature each month from 1901 to 2021, as
 * [its review](../../docs/candidates.md#heat) says. The sources are two of IMD's tables on
 * data.gov.in, which [fetch.ts](fetch.ts) keeps as snapshots under `sources/`, and this script pins them.
 *
 * Each table has a column a month, so the build turns each year into twelve rows. It adds how far
 * each month is from the same month's average over 1961 to 1990, the World Meteorological
 * Organization's base for long-term change. That takes the season out, so the warming shows.
 *
 * The tables end with a few records that aren't years, so those are skipped. The build stops when a
 * year is missing, when its months don't average to its annual figure, or when a month's lowest
 * isn't under its mean.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { firstDay, MONTHS, seasonOf } from "../../pipeline/imd.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { LOW, MEAN } from "./source.ts";

const pinOf = (table: typeof MEAN, sha256: string): Pin => ({
  path: table.snapshot,
  sha256,
  url: `https://api.data.gov.in/resource/${table.resource}`,
});

const MEANS = pinOf(MEAN, "3f0472b9cb9a6f7a3f78e1928a9b92ddc11f4c3e5b8d09aed2431cc7a8bd433b");
const LOWS = pinOf(LOW, "22380cedbbbcc16876c76eb2347e447b24b7c090c697e57a9791f7850b10b816");

const [FIRST, LAST] = [1901, 2021];

/** The years a month's usual temperature is averaged over. */
const BASE = [1961, 1990] as const;

const HEADER = ["month", "season", "mean", "low", "change"];

/** The mark the source's records that aren't years have in place of one. */
const NOT_A_YEAR = "NA";

/** Each year's twelve temperatures, failing on a year that's missing or doesn't average right. */
function yearsOf(pin: Pin): Map<number, number[]> {
  const [header = [], ...rows] = readCsv(pinned(pin).toString("utf8"));
  const years = new Map<number, number[]>();
  for (const row of rows) {
    const cell = (name: string): string => row[header.indexOf(name)] ?? "";
    if (cell("year") === NOT_A_YEAR) continue;
    const year = Number(cell("year"));
    const months = MONTHS.map((month) => {
      const text = cell(`_${month}`);
      const value = Number(text);
      if (text === "" || !(value > 0 && value < 50)) throw new Error(`${month} ${year} is ${text}`);
      return value;
    });
    const average = months.reduce((total, value) => total + value, 0) / months.length;
    if (!(Math.abs(average - Number(cell("_annual"))) <= 0.06)) {
      throw new Error(`${year}'s months average ${average}, not ${cell("_annual")}`);
    }
    years.set(year, months);
  }
  for (let year = FIRST; year <= LAST; year += 1) {
    if (!years.has(year)) throw new Error(`the source has no ${year}`);
  }
  if (years.size !== LAST - FIRST + 1) throw new Error(`the source has ${years.size} years`);
  return years;
}

/** Writes `heat.csv` into the folder `out`, by month. */
export function build(out: string): void {
  const [means, lows] = [yearsOf(MEANS), yearsOf(LOWS)];
  const based = [...means].filter(([year]) => year >= BASE[0] && year <= BASE[1]);
  const usual = MONTHS.map(
    (_, at) => based.reduce((total, [, months]) => total + (months[at] ?? NaN), 0) / based.length,
  );
  const table: Value[][] = [...means]
    .toSorted(([a], [b]) => a - b)
    .flatMap(([year, months]) =>
      months.map((mean, at) => {
        const low = lows.get(year)?.[at] ?? NaN;
        if (!(low < mean)) throw new Error(`${MONTHS[at]} ${year}'s lowest is ${low}`);
        const change = Math.round((mean - (usual[at] ?? NaN)) * 100) / 100;
        // A change that rounds to 0 from below is written as 0, not -0.
        return [firstDay(String(year), at), seasonOf(at), mean, low, change + 0];
      }),
    );
  writeCsv(join(out, "heat.csv"), HEADER, table);
}
