/** @prose
 * # best-picture
 *
 * Every film that won the Academy Award for Best Picture, with its ceremony's year, its length and
 * its genres, as [its review](../../docs/candidates.md#best-picture) agreed. The source is Wikidata,
 * which [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * The year is the ceremony's, since each film has one. A film's release has several dates, one a
 * country, and Wikidata lacks the first for some.
 *
 * A film's length is the cut shown in cinemas where one is marked, or else the one Wikidata prefers,
 * or else the longest. An unmarked shorter one is mostly a later cut, or a slip, like the 165
 * minutes given beside 202 for The Godfather Part II.
 *
 * Its genres are [the broad ones](genres.ts), joined by a bar. The build stops on a genre it doesn't
 * know, a film with none, a film with two ceremonies and a ceremony with no winner.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { BROAD, GENRES } from "./genres.ts";
import { FACTS, SERVICE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "b315eceb4b87d13a001c850cccb4e9c2916260c29e89b69cefc997ce83496856",
  url: SERVICE,
};

/** How many ceremonies the snapshot holds, one winner each, the last in March 2026. */
const CEREMONIES = 98;

const HEADER = ["film", "year", "length", "genres"];

/** One fact of a film, as the snapshot states it. */
interface Fact {
  film: string;
  title: string;
  fact: string;
  value: string;
  unit: string;
  rank: string;
  cut: string;
}

function factOf(row: string[]): Fact {
  const at = (name: string): string => row[FACTS.indexOf(name)] ?? "";
  if (at("title") === "") throw new Error(`${at("film")} has no title`);
  return {
    film: at("film"),
    title: at("title"),
    fact: at("fact"),
    value: at("value"),
    unit: at("unit"),
    rank: at("rank"),
    cut: at("cut"),
  };
}

function minutes({ title, value, unit }: Fact): number {
  const amount = Number(value);
  if (!(amount > 0)) throw new Error(`${title}'s length is "${value}"`);
  if (unit === "minute") return Math.round(amount);
  if (unit === "second") return Math.round(amount / 60);
  throw new Error(`${title}'s length is in "${unit}"`);
}

/** The length of the cut shown in cinemas, as the summary says it's picked. */
function lengthOf(facts: Fact[]): number {
  const lengths = facts.filter(({ fact }) => fact === "length");
  const picks = [
    lengths.filter(({ cut }) => cut === "theatrical version"),
    lengths.filter(({ rank }) => rank === "PreferredRank"),
    lengths.filter(({ rank }) => rank === "NormalRank"),
  ];
  const picked = picks.find((some) => some.length > 0);
  if (picked === undefined) throw new Error(`${facts[0]?.title ?? "a film"} has no length`);
  return Math.max(...picked.map(minutes));
}

function genresOf(facts: Fact[], title: string): string {
  const broad = facts
    .filter(({ fact }) => fact === "genre")
    .flatMap(({ value }) => {
      const found = BROAD[value];
      if (found === undefined) throw new Error(`${title} has a genre genres.ts lacks: ${value}`);
      return found;
    });
  const genres = GENRES.filter((genre) => broad.includes(genre));
  if (genres.length === 0) throw new Error(`${title} has no broad genre`);
  return genres.join("|");
}

/** A film's row, after the day of its ceremony, which sorts it. */
function rowOf(facts: Fact[]): { day: string; row: Value[] } {
  const title = facts[0]?.title ?? "";
  const days = facts.filter(({ fact }) => fact === "ceremony").map(({ value }) => value);
  const [day] = days;
  if (day === undefined || days.length !== 1 || !/^\d{4}-\d{2}-\d{2}T/.test(day)) {
    throw new Error(`${title} has the ceremonies ${days.join(" and ")}`);
  }
  return { day, row: [title, Number(day.slice(0, 4)), lengthOf(facts), genresOf(facts, title)] };
}

/** Writes `best-picture.csv` into the folder `out`, from the pinned snapshot. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  if (header.join() !== FACTS.join()) throw new Error(`the source's header is ${header.join()}`);
  const films = Map.groupBy(rows.map(factOf), ({ film }) => film);
  const winners = [...films.values()].map(rowOf).toSorted((a, b) => (a.day < b.day ? -1 : 1));
  const ceremonies = new Set(winners.map(({ day }) => day)).size;
  if (winners.length !== CEREMONIES || ceremonies !== CEREMONIES) {
    throw new Error(`${winners.length} winners of ${ceremonies} ceremonies, not ${CEREMONIES}`);
  }
  writeCsv(
    join(out, "best-picture.csv"),
    HEADER,
    winners.map(({ row }) => row),
  );
}
