/** @prose
 * # rainfall-india
 *
 * India's rainfall each month from 1901 to 2015, averaged over the country's area, as IMD measures
 * it and [its review](../../docs/candidates.md#monsoon) agreed. The source is data.gov.in's table,
 * which [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * The source has a column a month, so the table turns each year into twelve rows, each with IMD's
 * season. A year whose months don't add up to its annual total, within half a millimetre of
 * rounding, stops the build, as does a month with no rainfall stated.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "ac9dc939504472370f53d0e0b3b235009dac268ca47a8351bfed7cb9bf6eb613",
  url: `https://api.data.gov.in/resource/${RESOURCE}`,
};

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** IMD's four seasons, by the months they start on, counted from 0. */
const SEASONS: [number, string][] = [
  [0, "winter"],
  [2, "pre-monsoon"],
  [5, "monsoon"],
  [9, "post-monsoon"],
];

const HEADER = ["month", "season", "rain"];

/** The season a month falls in, by the month counted from 0. */
function seasonOf(month: number): string {
  return SEASONS.findLast(([start]) => start <= month)?.[1] ?? "winter";
}

/** A millimetre value of the source, failing on one it can't read. */
function rain(text: string | undefined, what: string): number {
  const value = Number(text);
  if (text === undefined || text === "" || !Number.isFinite(value) || value < 0) {
    throw new Error(`${what} is "${text ?? ""}"`);
  }
  return value;
}

/** Writes `rainfall-india.csv` into the folder `out`, from the pinned snapshot. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const at = (name: string): number => header.indexOf(name);
  if ([...MONTHS, "year", "annual"].some((name) => at(name) < 0)) {
    throw new Error(`the source's header is ${header.join(",")}`);
  }
  const table: Value[][] = rows.flatMap((row) => {
    const year = row[at("year")] ?? "";
    const months = MONTHS.map((month) => rain(row[at(month)], `${year}'s ${month}`));
    const total = months.reduce((a, b) => a + b, 0);
    if (Math.abs(total - rain(row[at("annual")], `${year}'s total`)) > 0.5) {
      throw new Error(`${year}'s months add up to ${total}, not its annual total`);
    }
    return months.map((mm, i) => [`${year}-${String(i + 1).padStart(2, "0")}-01`, seasonOf(i), mm]);
  });
  table.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
  writeCsv(join(out, "rainfall-india.csv"), HEADER, table);
}
