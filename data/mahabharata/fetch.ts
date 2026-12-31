/** @prose
 * # Fetching the Mahabharata
 *
 * Reads Kisari Mohan Ganguli's translation on Project Gutenberg, and lists every name in each of its
 * sections, as the snapshot that [the build](make.ts) pins. It needs the network, so it runs on a
 * laptop, as [built and checked](../../docs/design.md#built-checked) says.
 *
 * It lists every word that starts with a capital, so it judges nothing, and the build picks the
 * characters. A phrase like `son of Drona` or `Drona's son` is one name, since it means the son and
 * not Drona. The translator's footnotes are left out.
 */
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { csvText } from "../../pipeline/csv.ts";
import { bookText } from "../../pipeline/gutenberg.ts";
import { FIELDS, SNAPSHOT, VOLUMES } from "./source.ts";

const CHILD =
  "(?:sons?|daughters?|child|children|grandsons?|race|line|scions?|descendants?|offspring)";
const WORD = "[A-Z][a-z]+(?:-[A-Z][a-z]+)*";

/** A child named by a parent, in either order, or else a word that starts with a capital. */
const NAME = new RegExp(
  `\\b(?:${CHILD} of (?:the |a )?${WORD}|${WORD}'s? (?:[a-z]+ )?${CHILD}|${WORD})\\b`,
  "g",
);

/** A section's heading, as `SECTION XII` in most books and `12` in some. */
const HEADING = /^ *(?:SECTION [IVXLCDM-]+(?: *\(.*)?|\d{1,3}) *$/im;

const rows: [number, number, string, number][] = [];
for (const volume of VOLUMES) {
  const text = await bookText(volume, join(import.meta.dirname, "cache"));
  for (const part of text.split(/^BOOK (?=\d+ *$)/m).slice(1)) {
    const book = Number(/^\d+/.exec(part)?.[0]);
    const [body = ""] = part.slice(part.indexOf("\n")).split("\nFOOTNOTES");
    for (const [index, section] of body.split(HEADING).slice(1).entries()) {
      const times = new Map<string, number>();
      for (const [name] of section.replaceAll(/\s+/g, " ").matchAll(NAME)) {
        times.set(name, (times.get(name) ?? 0) + 1);
      }
      const names = [...times].toSorted(([a], [b]) => (a < b ? -1 : 1));
      for (const [name, count] of names) rows.push([book, index + 1, name, count]);
    }
  }
}
mkdirSync(join(import.meta.dirname, "sources"), { recursive: true });
const snapshot = gzipSync(csvText(FIELDS, rows), { level: 9 });
writeFileSync(SNAPSHOT, snapshot);
const sum = createHash("sha256").update(snapshot).digest("hex");
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
