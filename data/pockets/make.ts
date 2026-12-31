/** @prose
 * # pockets
 *
 * The size of the pockets in 80 pairs of jeans, as [its review](../../docs/candidates.md#pockets)
 * agreed. The source is The Pudding's own table, committed under its MIT licence, which this script
 * pins.
 *
 * It keeps every pair, in the source's order, and the largest depth and width of each pocket. The
 * styles fold into two, as The Pudding's essay did, and a brand written in two ways gets one name.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "measurements.csv"),
  sha256: "d81e54f8c7f7cd6e8e649927c41f8734a00e0cec57bb74c4db0caff879bca4e2",
  url: "https://raw.githubusercontent.com/the-pudding/data/7a5f4394bededfe8f255d7266ab4d2343c66d178/pockets/measurements.csv",
};

/** Each measured field's name here, and in the source. */
const SIZES = [
  ["price", "price"],
  ["front_depth", "maxHeightFront"],
  ["front_width", "maxWidthFront"],
  ["back_depth", "maxHeightBack"],
  ["back_width", "maxWidthBack"],
] as const;

const STYLES: ReadonlyMap<string, string> = new Map([
  ["skinny", "skinny"],
  ["slim", "skinny"],
  ["straight", "straight"],
  ["boot-cut", "straight"],
  ["regular", "straight"],
]);

/** The one brand the source writes in two ways, by the way that's changed. */
const BRANDS: ReadonlyMap<string, string> = new Map([["7 for all Mankind", "7 for All Mankind"]]);

const PAIRS = 80;

/** Writes `pockets.csv` into the folder `out`, in the source's order. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const cell = (row: readonly string[], name: string): string => {
    const value = row[header.indexOf(name)]?.trim();
    if (value === undefined || value === "") throw new Error(`a pair has no ${name}`);
    return value;
  };
  const table = rows.map((row): Value[] => {
    const brand = cell(row, "brand");
    const style = STYLES.get(cell(row, "style"));
    if (style === undefined) throw new Error(`${cell(row, "style")} isn't a style`);
    const sizes = SIZES.map(([, name]) => {
      const size = Number(cell(row, name));
      if (!(size > 0)) throw new Error(`${name} is ${cell(row, name)}`);
      return size;
    });
    const name = cell(row, "name");
    return [BRANDS.get(brand) ?? brand, cell(row, "menWomen"), style, name, ...sizes];
  });
  if (table.length !== PAIRS) throw new Error(`the source has ${table.length} pairs`);
  const fields = SIZES.map(([name]) => name);
  writeCsv(join(out, "pockets.csv"), ["brand", "gender", "style", "name", ...fields], table);
}
