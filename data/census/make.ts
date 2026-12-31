/** @prose
 * # census
 *
 * India's states and union territories in Census 2011, each split into its rural and urban people,
 * as [its review](../../docs/candidates.md#census) agreed. The source is the census's Primary Census
 * Abstract, which [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * The source gives each state's total beside its two parts. The totals are left out, since they're
 * sums, and the build stops when a state's parts don't add up to its total, or the states' to
 * India's. It stops too on a state [the table](states.ts) doesn't list, or one it lists and didn't get.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";
import { STATES } from "./states.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "e743f2f33aa2a926f31d3a13cc1008fcd216dd9cb9c201d335f91fa583713d8d",
  url: `https://api.data.gov.in/resource/${RESOURCE}`,
};

/** The source's fields the counts are read from. */
const COUNTS = {
  people: "total_population_person",
  female: "total_population_female",
  children: "population_in_the_age_group_0_6_person",
  literate: "literates_population_person",
} as const;

const HEADER = [
  "state",
  "code",
  "zone",
  "residence",
  "people",
  "female",
  "over_6",
  "literate",
  "literacy",
];

type Counts = Record<keyof typeof COUNTS, number>;

const KEYS = Object.keys(COUNTS) as (keyof typeof COUNTS)[];

const sum = (parts: readonly Counts[], key: keyof Counts): number =>
  parts.reduce((total, part) => total + part[key], 0);

/** Fails when parts don't add up to the total the source states for them. */
function checkSum(parts: readonly Counts[], whole: Counts | undefined, what: string): void {
  if (whole === undefined) throw new Error(`the source has no total for ${what}`);
  for (const key of KEYS) {
    if (sum(parts, key) !== whole[key]) {
      throw new Error(`${what}'s ${key} add up to ${sum(parts, key)}, not ${whole[key]}`);
    }
  }
}

/** Each place's counts by its residence, `Total`, `Rural` or `Urban`, as the source writes them. */
function placesIn(text: string): Map<string, Map<string, Counts>> {
  const [header = [], ...rows] = readCsv(text);
  const cell = (row: string[], name: string): string => {
    const value = row[header.indexOf(name)];
    if (value === undefined || value === "") throw new Error(`a record has no ${name}`);
    return value;
  };
  const count = (row: string[], name: string): number => {
    const value = Number(cell(row, name));
    if (!Number.isInteger(value) || value < 0) throw new Error(`${name} is ${value}`);
    return value;
  };
  const places = new Map<string, Map<string, Counts>>();
  for (const row of rows) {
    const name = cell(row, "name");
    const place = places.get(name) ?? new Map<string, Counts>();
    places.set(name, place);
    const counts = Object.fromEntries(KEYS.map((key) => [key, count(row, COUNTS[key])])) as Counts;
    place.set(cell(row, "tru"), counts);
  }
  return places;
}

/** Writes `census.csv` into the folder `out`, by state, its rural row before its urban one. */
export function build(out: string): void {
  const places = placesIn(pinned(SOURCE).toString("utf8"));
  const india = places.get("India")?.get("Total");
  places.delete("India");
  if (places.size !== STATES.size) throw new Error(`the source has ${places.size} states`);
  const totals: Counts[] = [];
  const table: Value[][] = [];
  for (const [name, [state, code, zone]] of STATES) {
    const place = places.get(name);
    const [rural, urban] = [place?.get("Rural"), place?.get("Urban")];
    if (rural === undefined || urban === undefined) throw new Error(`${name} isn't in two parts`);
    checkSum([rural, urban], place?.get("Total"), state);
    totals.push(rural, urban);
    for (const [residence, part] of [
      ["rural", rural],
      ["urban", urban],
    ] as const) {
      const older = part.people - part.children;
      const literacy = Math.round((part.literate / older) * 1000) / 10;
      table.push([
        state,
        code,
        zone,
        residence,
        part.people,
        part.female,
        older,
        part.literate,
        literacy,
      ]);
    }
  }
  checkSum(totals, india, "India");
  table.sort((a, b) => String(a[0]).localeCompare(String(b[0]), "en"));
  writeCsv(join(out, "census.csv"), HEADER, table);
}
