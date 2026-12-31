/** @prose
 * # Fetching the alphabet
 *
 * Counts each letter in six novels from Project Gutenberg, and writes the counts as the snapshot that
 * [the build](make.ts) pins. It needs the network, so it runs on a laptop, as
 * [built and checked](../../docs/design.md#built-checked) says.
 *
 * A capital counts as its small letter, and a letter with an accent isn't counted.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { writeCsv } from "../../pipeline/csv.ts";
import { bookText } from "../../pipeline/gutenberg.ts";
import { BOOKS, SNAPSHOT } from "./books.ts";

const rows: [string, string, number][] = [];
for (const [id, title] of BOOKS) {
  const counts = new Map<string, number>();
  for (const [letter] of (await bookText(id, join(import.meta.dirname, "cache")))
    .toLowerCase()
    .matchAll(/[a-z]/g)) {
    counts.set(letter, (counts.get(letter) ?? 0) + 1);
  }
  for (const [letter, count] of [...counts].toSorted(([a], [b]) => (a < b ? -1 : 1)))
    rows.push([title, letter, count]);
}
mkdirSync(join(import.meta.dirname, "sources"), { recursive: true });
writeCsv(SNAPSHOT, ["book", "letter", "count"], rows);
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
