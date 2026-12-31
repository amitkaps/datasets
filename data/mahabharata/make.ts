/** @prose
 * # mahabharata
 *
 * The Mahabharata's main characters, linked by how many sections name them both, as
 * [its review](../../docs/candidates.md#mahabharata) agreed. The source is every name in each section
 * of an English translation, which [fetch.ts](fetch.ts) keeps as a snapshot, and this script pins it.
 *
 * [Characters](characters.ts) states who's counted and by which names. A pair is kept when ten
 * sections or more name them both, since nearly every pair shares one or two. The build stops when a
 * name belongs to two characters, or when one ends with no link.
 */
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { CHARACTERS, CONTENTS, SHARED } from "./characters.ts";
import { SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "9150c0ccb1615aec8d145ce4eb7a42119e453447692303090f928c4a7a9f0467",
  url: "https://www.gutenberg.org/ebooks/15474",
};

const HEADER = ["source", "source_side", "target", "target_side", "sections"];

const SECTIONS = 2108;

/** The fewest sections that make a link. */
const FEWEST = 10;

/** Every way the translation names a character, with the character it means. */
function namings(): Map<string, string> {
  const means = new Map<string, string>();
  const add = (name: string, character: string): void => {
    if (means.has(name)) throw new Error(`${name} is both ${means.get(name)} and ${character}`);
    means.set(name, character);
  };
  for (const [character, { names = [], sonOf = [], daughterOf = [] }] of Object.entries(
    CHARACTERS,
  )) {
    for (const name of [character, ...names]) add(name, character);
    for (const [child, parents] of [
      ["son", sonOf],
      ["daughter", daughterOf],
    ] as const) {
      for (const parent of parents) {
        for (const phrase of [`${parent}'s ${child}`, `${child} of ${parent}`]) {
          add(phrase, character);
        }
      }
    }
  }
  for (const phrase of ["son of the Suta", "son of a Suta"]) add(phrase, "Karna");
  for (const phrase of ["Sini's grandson", "grandson of Sini"]) add(phrase, "Satyaki");
  return means;
}

/** Who each section names, by the names it uses. */
function casts(): Set<string>[] {
  const [, ...rows] = readCsv(gunzipSync(pinned(SOURCE)).toString("utf8"));
  const sections = Map.groupBy(rows, ([book, section]) => `${book}.${section}`);
  if (sections.size !== SECTIONS) throw new Error(`the source has ${sections.size} sections`);
  const means = namings();
  const found: Set<string>[] = [];
  for (const names of sections.values()) {
    const [book, section] = [Number(names[0]?.[0]), Number(names[0]?.[1])];
    if (book === CONTENTS.book && section <= CONTENTS.sections) continue;
    const cast = new Set<string>();
    for (const [, , name = ""] of names) {
      const character = means.get(name);
      if (character === undefined) continue;
      if (name === SHARED.name && book <= SHARED.books) continue;
      cast.add(character);
    }
    found.push(cast);
  }
  return found;
}

/** Writes `mahabharata.csv` into the folder `out`, the pair with the most sections first. */
export function build(out: string): void {
  const names = Object.keys(CHARACTERS).toSorted();
  const found = casts();
  const table: Value[][] = [];
  const linked = new Set<string>();
  for (const [index, source] of names.entries()) {
    const shared = found.filter((cast) => cast.has(source));
    for (const target of names.slice(index + 1)) {
      const sections = shared.filter((cast) => cast.has(target)).length;
      if (sections < FEWEST) continue;
      linked.add(source).add(target);
      const sides = [CHARACTERS[source]?.side ?? "", CHARACTERS[target]?.side ?? ""] as const;
      table.push([source, sides[0], target, sides[1], sections]);
    }
  }
  const alone = names.filter((name) => !linked.has(name));
  if (alone.length > 0) throw new Error(`${alone.join(", ")} have no link`);
  table.sort((a, b) => Number(b[4]) - Number(a[4]));
  writeCsv(join(out, "mahabharata.csv"), HEADER, table);
}
