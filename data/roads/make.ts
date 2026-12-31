/** @prose
 * # roads
 *
 * India's road accidents, deaths and injuries by year, as [its review](../../docs/candidates.md#roads)
 * agreed. The source is a table on data.gov.in, which [fetch.ts](fetch.ts) keeps as a snapshot under
 * `sources/`, and this script pins it.
 *
 * The source ends with a row of growth rates, which isn't a year and is left out. Its other rates
 * can be worked out from the counts, so they're left out too. The build stops when a year's deaths
 * per lakh people don't agree with the counts.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "42f6b733642361cdfe293420b12544837f6620c3a0070f58e4751bed2a509627",
  url: `https://api.data.gov.in/resource/${RESOURCE}`,
};

const HEADER = ["year", "accidents", "killed", "injured", "people", "vehicles"];

/** The source's first and last years, and how many it has. */
const YEARS = { first: 1970, last: 2024, count: 33 } as const;

/** What the source writes where it has no figure. */
const NONE = "NA";

const THOUSAND = 1000;
const LAKH = 100_000;

/** Writes `roads.csv` into the folder `out`, by year. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const cell = (row: readonly string[], name: string): string => {
    const value = row[header.indexOf(name)];
    if (value === undefined || value === "") throw new Error(`a record has no ${name}`);
    return value;
  };
  const number = (row: readonly string[], name: string): number => {
    const value = Number(cell(row, name));
    if (!(value > 0)) throw new Error(`${name} is ${cell(row, name)}`);
    return value;
  };
  const years = rows.filter((row) => !cell(row, "years").startsWith("CAGR"));
  const table: Value[][] = years.map((row) => {
    const year = number(row, "years");
    const killed = number(row, "total_number_of_persons_killed__in_numbers_");
    const people = Math.round(number(row, "population_of_india__in_thousands_") * THOUSAND);
    const stated = number(row, "number_of_persons_killed_per_lakh_population");
    if (Math.abs((killed / people) * LAKH - stated) > 0.1) {
      throw new Error(`${year}'s deaths aren't ${stated} per lakh people`);
    }
    const vehicles = "total_number_of_registered_motor_vehicles__in_thousands_";
    return [
      year,
      number(row, "total_number_of_road_accidents__in_numbers_"),
      killed,
      number(row, "total_number_of_persons_injured__in_numbers_"),
      people,
      cell(row, vehicles) === NONE ? "" : Math.round(number(row, vehicles) * THOUSAND),
    ];
  });
  table.sort((a, b) => Number(a[0]) - Number(b[0]));
  const [first, last] = [table[0]?.[0], table.at(-1)?.[0]];
  if (first !== YEARS.first || last !== YEARS.last || table.length !== YEARS.count) {
    throw new Error(`the source has ${table.length} years, from ${first} to ${last}`);
  }
  writeCsv(join(out, "roads.csv"), HEADER, table);
}
