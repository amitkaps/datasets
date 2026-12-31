/** @prose
 * # diamonds
 *
 * The price, grades and size of 5,000 round diamonds, as
 * [its review](../../docs/candidates.md#diamonds) agreed. The source is ggplot2's table of 53,940,
 * committed gzipped under its MIT licence, which this script pins.
 *
 * The 5,000 are drawn from a seed, without repeats, and stay in the source's order. A length, width
 * or height of 0 isn't a size a stone can have, so it's one not recorded, and its cell is empty.
 */
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readCsv, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { seeded, shuffled } from "../../src/random.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "diamonds.csv.gz"),
  sha256: "937edfaa3b414fb2599edb49823d87c1f18d1347b744a00072891bc276690a0b",
  url: "https://raw.githubusercontent.com/tidyverse/ggplot2/v4.0.0/data-raw/diamonds.csv",
};

/** How many diamonds the source holds, and how many are drawn from it. */
const HELD = 53_940;
const DRAWN = 5000;

const SEED = 1;

const HEADER = ["carat", "cut", "color", "clarity", "depth", "table", "price", "x", "y", "z"];

/** The fields where a 0 is a size not recorded. */
const SIZES = new Set(["x", "y", "z"]);

/** Writes `diamonds.csv` into the folder `out`, in the source's order. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(gunzipSync(pinned(SOURCE)).toString("utf8"));
  if (header.join() !== HEADER.join()) throw new Error(`the source's header is ${header.join()}`);
  if (rows.length !== HELD) throw new Error(`the source holds ${rows.length} diamonds`);
  const drawn = new Set(shuffled([...rows.keys()], seeded(SEED)).slice(0, DRAWN));
  const table = rows
    .filter((_, at) => drawn.has(at))
    .map((row) =>
      row.map((value, at) => (SIZES.has(HEADER[at] ?? "") && Number(value) === 0 ? null : value)),
    );
  writeCsv(join(out, "diamonds.csv"), HEADER, table);
}
