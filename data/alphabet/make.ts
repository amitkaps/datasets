/** @prose
 * # alphabet
 *
 * How often each letter appears in English, as [its review](../../docs/candidates.md#alphabet)
 * agreed. The source is each letter's count in six novels, which [fetch.ts](fetch.ts) keeps as a
 * snapshot, and this script pins it.
 *
 * It adds up the novels, so a long one weighs more. The build stops when a novel has a letter
 * missing, or when E and T aren't the two most common, as in any long English text.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { BOOKS, SNAPSHOT } from "./books.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "eb6432b741536ace4b04afbfabd9a30fbca5c1db43864c9a3d8bab5e05079fd4",
  url: "https://www.gutenberg.org",
};

const LETTERS = 26;
const PERCENT = 100;

/** Writes `alphabet.csv` into the folder `out`, from A to Z. */
export function build(out: string): void {
  const [, ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  if (rows.length !== BOOKS.length * LETTERS) throw new Error(`the source has ${rows.length} rows`);
  const counts = new Map<string, number>();
  let total = 0;
  for (const [, letter = "", count] of rows) {
    counts.set(letter, (counts.get(letter) ?? 0) + Number(count));
    total += Number(count);
  }
  const [first, second] = [...counts].toSorted(([, a], [, b]) => b - a);
  if (first?.[0] !== "e" || second?.[0] !== "t") {
    throw new Error(`${first?.[0]} and ${second?.[0]} are the most common`);
  }
  const table = [...counts]
    .toSorted(([a], [b]) => (a < b ? -1 : 1))
    .map(([letter, count]): Value[] => [
      letter.toUpperCase(),
      Number(((count / total) * PERCENT).toFixed(2)),
    ]);
  writeCsv(join(out, "alphabet.csv"), ["letter", "share"], table);
}
