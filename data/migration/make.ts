/** @prose
 * # migration
 *
 * How many people each Indian state or union territory counted in Census 2001 whose last residence
 * was in another, by that state and by their reason for moving, as [its review](../../docs/candidates.md#migration)
 * agreed. The source is the census's D-3 table on data.gov.in, one resource a state, which
 * [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * A row is a pair of states, where people were counted and where they last lived. The rows that
 * sum over places, like the district of enumeration or the whole country, and those from outside
 * India, are left out, as is a state's row for itself, which holds none. The census spells a few places differently as a last residence, so
 * those names are mended to the ones its states' tables give. A place it doesn't
 * know, a pair twice, or reasons that don't add up to the migrants stop the build.
 */
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { SNAPSHOT, STATES } from "./states.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "1a842d32870ea976d7d69b1307f5466da5eed412bb85666e7c3b0c89186cb728",
  url: "https://api.data.gov.in/lists?filters[title]=Migrants%20By%20Place%20of%20Last%20Residence,%20Duration%20of%20Residence%20and%20Reason%20for%20Migration,%202001",
};

/** The rows that sum over places, or count people from outside India, which the table leaves out. */
const SUMS = new Set([
  "Total",
  "Last residence elsewhere in India",
  "Within the state of enumeration but outside the place of enumeration",
  "Elsewhere in the district of enumeration",
  "In other districts of the state of enumeration",
  "States in India beyond the state of enumeration",
  "Last residence outside India",
  "Countries in Asia beyond India",
  "Other Countries",
  "Unclassifiable",
]);

/** The census's last residences spelled otherwise than its states' tables name them. */
const SPELLINGS: Record<string, string> = {
  "A & N Islands": "Andaman & Nicobar Islands",
  Chandigargh: "Chandigarh",
  Chhatisgargh: "Chhattisgarh",
  Uttranchal: "Uttaranchal",
};

/** The reasons for moving, by the source's column and the table's. */
const REASONS: [string, string][] = [
  ["work_employment", "work"],
  ["business", "business"],
  ["education", "education"],
  ["marriage", "marriage"],
  ["moved_after_birth", "birth"],
  ["moved_with_household", "household"],
  ["others", "other"],
];

const HEADER = ["destination", "origin", "migrants", ...REASONS.map(([, name]) => name)];

const NAMES = STATES.map(([name]) => name);

/** A count of the source, failing on one it can't read. */
function count(text: string | undefined, what: string): number {
  const value = Number(text);
  if (text === undefined || text === "" || !Number.isInteger(value) || value < 0) {
    throw new Error(`${what} is "${text ?? ""}"`);
  }
  return value;
}

/** The state a row was counted in, by its census code, failing on a code with no state. */
function stateOf(code: string | undefined): string {
  const name = NAMES[Number(code) - 1];
  if (name === undefined) throw new Error(`no state has the code ${code ?? ""}`);
  return name;
}

/** Writes `migration.csv` into the folder `out`, from the pinned snapshot. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(gunzipSync(pinned(SOURCE)).toString("utf8"));
  const at = (name: string): number => {
    const i = header.indexOf(name);
    if (i < 0) throw new Error(`the source has no ${name}`);
    return i;
  };
  const seen = new Set<string>();
  const table: Value[][] = [];
  for (const row of rows) {
    const place = row[at("last_residence")] ?? "";
    if (SUMS.has(place)) continue;
    const from = SPELLINGS[place] ?? place;
    const state = stateOf(row[at("state_code")]);
    if (!NAMES.includes(from)) throw new Error(`${state} counts people from ${place}`);
    const what = `${state}'s migrants from ${from}`;
    const migrants = count(row[at("total_migrants___persons")], what);
    if (from === state && migrants === 0) continue;
    if (from === state || seen.has(`${state}\n${from}`)) {
      throw new Error(`${state} counts people from ${from} twice or from itself`);
    }
    seen.add(`${state}\n${from}`);
    const reasons = REASONS.map(([column]) =>
      count(row[at(`reason_for_migration___${column}_persons`)], `${what} for ${column}`),
    );
    if (reasons.reduce((a, b) => a + b, 0) !== migrants) {
      throw new Error(`${what}'s reasons don't add up to them`);
    }
    table.push([state, from, migrants, ...reasons]);
  }
  const order = (name: Value | undefined): number => NAMES.indexOf(String(name));
  table.sort((a, b) => order(a[0]) - order(b[0]) || order(a[1]) - order(b[1]));
  writeCsv(join(out, "migration.csv"), HEADER, table);
}
