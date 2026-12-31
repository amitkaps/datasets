/** @prose
 * # power
 *
 * The electricity each Indian state made from each source, by financial year, as
 * [its review](../../docs/candidates.md#power) agreed. The source is a table on data.gov.in, which
 * [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * The source has a column for each year and source, beside totals. The totals are left out, and the
 * build stops when the states don't add up to the all-India row, or a state's sources to its total.
 * The last year is only eleven months, so it's left out. So is the power bought from Bhutan, which no
 * state made. A source that made nothing has no row.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { STATES } from "./names.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "bae105715e13d4897430ff9b44b9f18de33d7abcb392391508b4ddd081cea95b",
  url: `https://api.data.gov.in/resource/${RESOURCE}`,
};

const HEADER = ["state", "code", "year", "source", "kind", "units"];

/** The start of a year's columns, and the year it ends in. */
const YEARS = [
  ["_2020_21", 2021],
  ["_2021_22", 2022],
  ["_2022_23", 2023],
  ["_2023_24", 2024],
  ["_2024_25", 2025],
] as const;

/** Each source's name and kind, by the rest of its column's name. Diesel's is spelled in two ways. */
const SOURCES: ReadonlyMap<string, readonly [source: string, kind: string]> = new Map([
  ["thermal___coal", ["Coal", "fossil"]],
  ["thermal___lignite", ["Lignite", "fossil"]],
  ["thermal___natural_gas", ["Gas", "fossil"]],
  ["thermal___diesel__hsd", ["Diesel", "fossil"]],
  ["thermal___diesel_hsd", ["Diesel", "fossil"]],
  ["thermal___naptha", ["Naphtha", "fossil"]],
  ["nuclear", ["Nuclear", "nuclear"]],
  ["renewable___large_hydro", ["Large hydro", "renewable"]],
  ["renewable___small_hydro", ["Small hydro", "renewable"]],
  ["renewable___wind", ["Wind", "renewable"]],
  ["renewable___solar", ["Solar", "renewable"]],
  ["renewable___biomass", ["Biomass", "renewable"]],
  ["renewable___bagasse", ["Bagasse", "renewable"]],
  ["renewable___others", ["Other renewable", "renewable"]],
]);

/** The totals the source states beside its sources. */
const TOTALS: ReadonlySet<string> = new Set([
  "total_thermal",
  "total_conventional",
  "renewable___total_renewable_energy",
  "grand_total",
]);

const INDIA = "All India Total";

/** The rows that aren't a state. */
const OTHER_ROWS: ReadonlySet<string> = new Set([INDIA, "Import from Bhutan", "Grand Total"]);

/** How far a sum may be from the total the source rounded, in million units. */
const SLACK = 1;

/** A column of one source in one year. */
interface Column {
  at: number;
  year: number;
  source: string;
  kind: string;
}

/** The year's columns, failing on one that's neither a source nor a total. */
function columnsOf(header: readonly string[], prefix: string, year: number): Column[] {
  return header.flatMap((name, at) => {
    if (!name.startsWith(`${prefix}___`)) return [];
    const rest = name.slice(prefix.length + 3);
    if (TOTALS.has(rest)) return [];
    const named = SOURCES.get(rest);
    if (named === undefined) throw new Error(`${rest} isn't a source the table lists`);
    return [{ at, year, source: named[0], kind: named[1] }];
  });
}

/** What a cell says was made, none where the source writes `NA`. */
function madeIn(row: readonly string[], at: number): number {
  const text = row[at];
  if (text === "NA") return 0;
  const value = Number(text);
  if (text === undefined || text === "" || !(value >= 0))
    throw new Error(`${text} isn't an amount`);
  return value;
}

/** Writes `power.csv` into the folder `out`, by state, then year, then the order of the sources. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const nameAt = header.indexOf("state_ut_system__region");
  const states = rows.filter((row) => !OTHER_ROWS.has(row[nameAt] ?? ""));
  const india = rows.find((row) => row[nameAt] === INDIA);
  if (india === undefined || states.length !== STATES.size) {
    throw new Error(`the source has ${states.length} states, or no total`);
  }
  const order = [...new Set([...SOURCES.values()].map(([source]) => source))];
  const near = (sum: number, stated: number, what: string): void => {
    if (Math.abs(sum - stated) > SLACK) throw new Error(`${what} adds up to ${sum}, not ${stated}`);
  };
  const table: Value[][] = [];
  for (const [prefix, year] of YEARS) {
    const columns = columnsOf(header, prefix, year);
    const total = header.indexOf(`${prefix}___grand_total`);
    for (const { at, source } of columns) {
      const sum = states.reduce((made, row) => made + madeIn(row, at), 0);
      near(sum, madeIn(india, at), `${source} in ${year}`);
    }
    for (const row of states) {
      const named = STATES.get(row[nameAt] ?? "");
      if (named === undefined) throw new Error(`${row[nameAt]} isn't a state the table lists`);
      const made = columns.reduce((sum, { at }) => sum + madeIn(row, at), 0);
      near(made, madeIn(row, total), `${named[0]} in ${year}`);
      for (const { at, source, kind } of columns) {
        const units = madeIn(row, at);
        if (units > 0) table.push([...named, year, source, kind, units]);
      }
    }
  }
  table.sort(
    (a, b) =>
      String(a[0]).localeCompare(String(b[0]), "en") ||
      Number(a[2]) - Number(b[2]) ||
      order.indexOf(String(a[3])) - order.indexOf(String(b[3])),
  );
  writeCsv(join(out, "power.csv"), HEADER, table);
}
