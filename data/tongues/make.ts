/** @prose
 * # tongues
 *
 * India's languages and the mother tongues the census counts within each, as
 * [its review](../../docs/candidates.md#tongues) agreed. The source is Census 2011's C-16 table for
 * the whole country, kept as a snapshot under `sources/`, and this script pins it.
 *
 * A language's code ends in three zeros, and its mother tongues follow it. The build stops when a
 * language's people aren't the sum of its mother tongues', or when they all don't add up to India's.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { languageName } from "../languages/names.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "india.csv"),
  sha256: "51a09330d83c5200f775003042e199bb25108aa2a4908a0c1720ad9a6d9188f1",
  url: "https://censusindia.gov.in/nada/index.php/catalog/10191",
};

/** A language's codes, from the language itself to the last of its mother tongues. */
const CODES = 1000;

/** The code of the languages too small to be named, which has no mother tongues under it. */
const UNNAMED = 124;

/** What the rows too small to be named are called. */
const OTHER = "Other";

const INDIA = 1_210_854_977;

/** A mother tongue's name from the census's, without its note of the language it's in. */
function tongueName(written: string): string {
  if (/^\d+ Others$/.test(written)) return OTHER;
  return written.replace(/\s*[([]Ori[)\]]$/, "").replace("/ ", "/");
}

/** Writes `tongues.csv` into the folder `out`, the largest language first, then mother tongue. */
export function build(out: string): void {
  const [, ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const languages = new Map<number, { name: string; people: number }>();
  const tongues = new Map<number, [name: string, people: number][]>();
  for (const [written = "", name = "", count] of rows) {
    const [code, people] = [Number(written), Number(count)];
    if (!(people > 0)) throw new Error(`${name} has ${count} people`);
    const language = Math.floor(code / CODES);
    if (code % CODES === 0) languages.set(language, { name: languageName(name), people });
    else tongues.set(language, [...(tongues.get(language) ?? []), [tongueName(name), people]]);
  }
  const total = [...languages.values()].reduce((sum, { people }) => sum + people, 0);
  if (total !== INDIA) throw new Error(`the languages add up to ${total} people`);

  const table: Value[][] = [];
  for (const [code, { name, people }] of [...languages].toSorted(
    ([a, left], [b, right]) =>
      Number(a === UNNAMED) - Number(b === UNNAMED) || right.people - left.people,
  )) {
    const within =
      code === UNNAMED ? [[OTHER, people] as [string, number]] : (tongues.get(code) ?? []);
    const sum = within.reduce((so, [, count]) => so + count, 0);
    if (sum !== people) throw new Error(`${name} has ${people} people, and its tongues ${sum}`);
    within.sort(
      ([a, left], [b, right]) => Number(a === OTHER) - Number(b === OTHER) || right - left,
    );
    for (const [tongue, count] of within) {
      table.push([code === UNNAMED ? "Other languages" : name, tongue, count]);
    }
  }
  writeCsv(join(out, "tongues.csv"), ["language", "tongue", "people"], table);
}
