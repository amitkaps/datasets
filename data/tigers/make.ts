/** @prose
 * # tigers
 *
 * India's tigers by state and landscape, every four years, as
 * [its review](../../docs/candidates.md#tigers) agreed. The source is a table on data.gov.in, which
 * [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * The source gives each landscape's total and India's beside the states. They're left out, and the
 * build stops when the parts don't add up to them. A few don't in the source itself. Central's states in 2010 make 602 and its total is 601, and the North-East's in 2022
 * make 240 and its total is 236. India's in 2006 is 1 more than its
 * landscapes'. They're stated here, so any other slip still stops the build.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "85245c1b622b2bbafa862f8891aff33f64ad3b1c408c93f1e30e24708737fe83",
  url: `https://api.data.gov.in/resource/${RESOURCE}`,
};

/** The source's columns, by year. */
const YEARS = [
  [2006, "tiger_population___2006_"],
  [2010, "tiger_population___2010_"],
  [2014, "tiger_population___2014_"],
  [2018, "tiger_population___2018"],
  [2022, "tiger_population___2022"],
] as const;

/** Each landscape's name here, by the source's. */
const LANDSCAPES: ReadonlyMap<string, string> = new Map([
  ["Shivalik Gangetic Plain Landscape Complex", "Shivalik"],
  ["Central Indian Landscape Complex and Eastern Ghats Landscape Complex", "Central"],
  ["Western Ghats Landscape Complex", "Western Ghats"],
  ["North Eastern Hills and Brahmaputra Flood Plains", "North-East"],
  ["Sunderbans", "Sundarbans"],
]);

/** The two rows of West Bengal, which the source names by their place. */
const WEST_BENGAL: ReadonlySet<string> = new Set(["Northern West Bengal", "Sunderbans"]);

/** Each state's two-letter code. */
const CODES: ReadonlyMap<string, string> = new Map([
  ["Andhra Pradesh", "AP"],
  ["Arunachal Pradesh", "AR"],
  ["Assam", "AS"],
  ["Bihar", "BR"],
  ["Chhattisgarh", "CG"],
  ["Goa", "GA"],
  ["Jharkhand", "JH"],
  ["Karnataka", "KA"],
  ["Kerala", "KL"],
  ["Madhya Pradesh", "MP"],
  ["Maharashtra", "MH"],
  ["Mizoram", "MZ"],
  ["Nagaland", "NL"],
  ["Odisha", "OD"],
  ["Rajasthan", "RJ"],
  ["Tamil Nadu", "TN"],
  ["Telangana", "TG"],
  ["Uttar Pradesh", "UP"],
  ["Uttarakhand", "UK"],
  ["West Bengal", "WB"],
]);

/** How much more the parts make than their stated total, where the source disagrees with itself. */
const KNOWN: ReadonlyMap<string, number> = new Map([
  ["Central 2010", 1],
  ["North-East 2022", 4],
  ["India 2006", -1],
]);

const TOTAL = "Total";

/** Writes `tigers.csv` into the folder `out`, by landscape, then state in the source's order, then year. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const cell = (row: readonly string[], name: string): string => {
    const value = row[header.indexOf(name)];
    if (value === undefined || value === "") throw new Error(`a record has no ${name}`);
    return value;
  };
  const count = (row: readonly string[], name: string): number | undefined => {
    const text = cell(row, name);
    if (text === "NA") return undefined;
    const value = Number(text);
    if (!Number.isInteger(value) || value < 0) throw new Error(`${name} is ${text}`);
    return value;
  };
  const sum = (parts: readonly string[][], name: string): number =>
    parts.reduce((total, row) => total + (count(row, name) ?? 0), 0);

  const check = (parts: readonly string[][], whole: readonly string[], name: string): void => {
    for (const [year, column] of YEARS) {
      const over = sum(parts, column) - (count(whole, column) ?? 0);
      if (over !== (KNOWN.get(`${name} ${year}`) ?? 0)) {
        throw new Error(`${name} in ${year} is ${over} over its total`);
      }
    }
  };

  const table: Value[][] = [];
  const totals: string[][] = [];
  for (const [landscape, name] of LANDSCAPES) {
    const found = rows.filter((row) => cell(row, "landscape") === landscape);
    const whole = found.find((row) => cell(row, "sl__no_") === landscape);
    if (whole === undefined) throw new Error(`${name} has no total`);
    totals.push(whole);
    const states = found.length === 1 ? found : found.filter((row) => row !== whole);
    check(states, whole, name);
    for (const row of states) {
      const place = cell(row, "state_wise");
      const state = WEST_BENGAL.has(place) ? "West Bengal" : place;
      const code = CODES.get(state);
      if (code === undefined) throw new Error(`${state} isn't a state the table lists`);
      for (const [year, column] of YEARS) {
        const tigers = count(row, column);
        if (tigers !== undefined) table.push([state, code, name, year, tigers]);
      }
    }
  }
  const india = rows.find((row) => cell(row, "landscape") === TOTAL);
  if (india === undefined) throw new Error("the source has no total for India");
  check(totals, india, "India");
  writeCsv(join(out, "tigers.csv"), ["state", "code", "landscape", "year", "tigers"], table);
}
