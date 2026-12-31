/** @prose
 * # stars
 *
 * The level that America's best high school basketball players reached, as
 * [its review](../../docs/candidates.md#stars) agreed. The source is The Pudding's own table,
 * committed under its MIT licence, which this script pins.
 *
 * It keeps the players who were ranked at high school, and their level but not their statistics.
 * Players can share a rank, so each also gets a place of their own, in the source's order.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "paths.csv"),
  sha256: "258f676b419ec2e0435c7ea36f2cc42ac1f64150c9a302d713fca2e9d08eac9b",
  url: "https://raw.githubusercontent.com/the-pudding/data/7a5f4394bededfe8f255d7266ab4d2343c66d178/hype/paths.csv",
};

/** Each level's name, by the source's. */
const LEVELS: ReadonlyMap<string, string> = new Map([
  ["highSchool", "High school"],
  ["college", "College"],
  ["draft", "Drafted"],
  ["rookie", "Under 2 years"],
  ["bad", "Below average"],
  ["good", "Mediocre"],
  ["great", "Great"],
  ["allstar", "Superstar"],
]);

/** The players the source ranks at high school, and the lowest rank it gives. */
const RANKED = 1535;
const LAST_RANK = 100;

/** Writes `stars.csv` into the folder `out`, by year, then rank. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const cell = (row: readonly string[], name: string): string => {
    const value = row[header.indexOf(name)];
    if (value === undefined || value === "") throw new Error(`a player has no ${name}`);
    return value;
  };
  const players = rows
    .filter((row) => cell(row, "top") === "1")
    .map((row) => {
      const [year, rank] = [Number(cell(row, "recruit_year")), Number(cell(row, "rank"))];
      const level = LEVELS.get(cell(row, "highest"));
      if (level === undefined) throw new Error(`${cell(row, "highest")} isn't a level`);
      if (!(rank >= 1 && rank <= LAST_RANK)) throw new Error(`${cell(row, "name")} is ${rank}`);
      return { name: cell(row, "name"), year, rank, level };
    })
    .toSorted((a, b) => a.year - b.year || a.rank - b.rank);
  if (players.length !== RANKED) throw new Error(`the source ranks ${players.length} players`);
  const places = new Map<number, number>();
  const table = players.map(({ name, year, rank, level }): Value[] => {
    const place = (places.get(year) ?? 0) + 1;
    places.set(year, place);
    return [year, place, name, rank, level];
  });
  writeCsv(join(out, "stars.csv"), ["year", "place", "name", "rank", "level"], table);
}
