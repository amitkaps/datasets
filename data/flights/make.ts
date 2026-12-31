/** @prose
 * # flights
 *
 * The passengers and freight each airline carried between India and each city abroad in 2015-16, as
 * [its review](../../docs/candidates.md#flights) agreed. The source is a table on data.gov.in, which
 * [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * The source lists the routes that touch India, then their subtotal, then the routes that don't.
 * Only the first list is kept, and the build stops when its passengers don't add up to the subtotal.
 * The freight is rounded in each row, so it may be off by a tonne or so. A route listed twice for an
 * airline is added together, and one that carried nothing is left out.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { ABROAD, AIRLINES, INDIAN } from "./names.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "98a86e793710842e10e6a31cc8b4afaf4b02708966be56a2b88cc75acad76d49",
  url: `https://api.data.gov.in/resource/${RESOURCE}`,
};

/** The source's fields the counts are read from, and how far each may be from its subtotal. */
const COUNTS = [
  ["passengers_to_city_2", 0],
  ["passengers_from_city_2", 0],
  ["freight_to_city_2", 2],
  ["freight_from_city_2", 2],
] as const;

const HEADER = [
  "airline",
  "city",
  "country",
  "india",
  "arriving",
  "leaving",
  "freight_in",
  "freight_out",
];

const SUBTOTAL = "SUB TOTAL";

/** A name in capitals as a title, like `Air India` for `AIR INDIA`. */
const titled = (name: string): string =>
  name
    .split(" ")
    .map((word) => word.slice(0, 1) + word.slice(1).toLowerCase())
    .join(" ");

const tenth = (value: number): number => Math.round(value * 10) / 10;

/** Writes `flights.csv` into the folder `out`, by airline, then city abroad, then Indian city. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const cell = (row: readonly string[], name: string): string => {
    const value = row[header.indexOf(name)];
    if (value === undefined || value === "") throw new Error(`a record has no ${name}`);
    return value;
  };
  const countsOf = (row: readonly string[]): number[] =>
    COUNTS.map(([name]) => {
      const value = Number(cell(row, name));
      if (!(value >= 0)) throw new Error(`${name} is ${cell(row, name)}`);
      return value;
    });
  const end = rows.findIndex((row) => cell(row, "name_of_the_airline") === SUBTOTAL);
  const subtotal = rows[end];
  if (subtotal === undefined) throw new Error("the source has no subtotal");

  const routes = new Map<string, { names: string[]; counts: number[] }>();
  for (const row of rows.slice(0, end)) {
    const airline = cell(row, "name_of_the_airline");
    const abroad = ABROAD.get(cell(row, "city_1"));
    if (abroad === undefined) throw new Error(`${cell(row, "city_1")} isn't listed`);
    const indian = cell(row, "city_2");
    const names = [
      AIRLINES.get(airline) ?? titled(airline),
      ...abroad,
      INDIAN.get(indian) ?? titled(indian),
    ];
    const key = names.join("|");
    const counts = countsOf(row);
    const before = routes.get(key)?.counts;
    routes.set(key, { names, counts: counts.map((count, at) => count + (before?.[at] ?? 0)) });
  }
  const stated = countsOf(subtotal);
  for (const [at, [name, slack]] of COUNTS.entries()) {
    const total = [...routes.values()].reduce((sum, { counts }) => sum + (counts[at] ?? 0), 0);
    if (!(Math.abs(total - (stated[at] ?? NaN)) <= slack)) {
      throw new Error(`${name} adds up to ${total}, not ${stated[at]}`);
    }
  }
  const table: Value[][] = [...routes.values()]
    .filter(({ counts }) => counts.some((count) => count > 0))
    .map(({ names, counts }) => [...names, ...counts.map(tenth)]);
  const at = [0, 1, 3];
  table.sort((a, b) => {
    const differs = at.find((column) => a[column] !== b[column]) ?? 0;
    return String(a[differs]).localeCompare(String(b[differs]), "en");
  });
  writeCsv(join(out, "flights.csv"), HEADER, table);
}
