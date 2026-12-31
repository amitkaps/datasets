/** @prose
 * # film
 *
 * What the biggest films in US cinemas were shot on, as
 * [its review](../../docs/candidates.md#film) agreed. The source is The Pudding's own table,
 * committed under its MIT licence, which this script pins.
 *
 * It keeps the films whose medium The Pudding could tell. From them it works out how many each
 * director has, and the path each took from film to digital.
 */
import { join } from "node:path";
import { readCsv, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "top_movies_data.csv"),
  sha256: "b80d84594bd271023c2f6a4e65479e1c0ea2e17f740f7676e25e287255b9940b",
  url: "https://raw.githubusercontent.com/the-pudding/data/7a5f4394bededfe8f255d7266ab4d2343c66d178/filmordigital/top_movies_data.csv",
};

/** Each medium, by the source's code. The two codes with a `U` in them are unclear. */
const MEDIA: ReadonlyMap<string, string | undefined> = new Map([
  ["F", "Film"],
  ["D|F", "Both"],
  ["D", "Digital"],
  ["U", undefined],
  ["F|U", undefined],
]);

/** The films whose medium is clear. */
const CLEAR = 1139;

type Film = Readonly<{ title: string; year: number; medium: string; director: string }>;

/** The source's `Coen, Ethan|Coen, Joel` as `Ethan Coen and Joel Coen`. */
const named = (directors: string): string =>
  directors
    .split("|")
    .map((name) => name.split(", ").toReversed().join(" "))
    .join(" and ");

/** The path of one director's `films`. A switch is a last year not on digital alone, then only digital. */
function pathOf(films: readonly Film[]): string {
  const digital = films.filter((film) => film.medium === "Digital").map((film) => film.year);
  const rest = films.filter((film) => film.medium !== "Digital").map((film) => film.year);
  if (rest.length === 0) return "always digital";
  if (digital.length === 0) return "never digital";
  return Math.max(...rest) < Math.min(...digital) ? "switched" : "back and forth";
}

/** Writes `film.csv` into the folder `out`, by year, then in the source's order. */
export function build(out: string): void {
  const text = new TextDecoder().decode(pinned(SOURCE)).replaceAll("\r\n", "\n");
  const [header = [], ...rows] = readCsv(text);
  const cell = (row: readonly string[], name: string): string => {
    const value = row[header.indexOf(name)];
    if (value === undefined || value === "") throw new Error(`a film has no ${name}`);
    return value;
  };
  const films = rows
    .flatMap((row): Film[] => {
      const code = cell(row, "film_type");
      if (!MEDIA.has(code)) throw new Error(`${code} isn't a medium`);
      const medium = MEDIA.get(code);
      if (medium === undefined) return [];
      const year = Number(cell(row, "production_year"));
      return [{ title: cell(row, "title"), year, medium, director: named(cell(row, "directors")) }];
    })
    .toSorted((a, b) => a.year - b.year);
  if (films.length !== CLEAR) throw new Error(`the source has ${films.length} clear films`);
  const byDirector = Map.groupBy(films, (film) => film.director);
  const table = films.map(({ title, year, medium, director }) => {
    const own = byDirector.get(director) ?? [];
    return [title, year, medium, director, own.length, pathOf(own)];
  });
  writeCsv(join(out, "film.csv"), ["title", "year", "medium", "director", "hits", "path"], table);
}
