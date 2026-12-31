/** @prose
 * # penguins
 *
 * The 344 penguins measured near Palmer Station, Antarctica, as
 * [its review](../../docs/candidates.md#penguins) agreed. The source is the palmerpenguins package's
 * table, committed under CC0, which this script pins.
 *
 * It keeps every row in the source's order, and only shortens the names of the fields. A value the
 * source writes as `NA` wasn't recorded, so its cell is empty.
 */
import { join } from "node:path";
import { readCsv, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "penguins.csv"),
  sha256: "f204db2c753b0937caac3cb35258562c14f073e4bbc76be24b4c51ce22767a93",
  url: "https://raw.githubusercontent.com/allisonhorst/palmerpenguins/v0.1.0/inst/extdata/penguins.csv",
};

/** Each field's name here, and in the source. */
const FIELDS = [
  ["species", "species"],
  ["island", "island"],
  ["bill_length", "bill_length_mm"],
  ["bill_depth", "bill_depth_mm"],
  ["flipper", "flipper_length_mm"],
  ["mass", "body_mass_g"],
  ["sex", "sex"],
  ["year", "year"],
] as const;

/** Writes `penguins.csv` into the folder `out`, in the source's order. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const from = FIELDS.map(([, source]) => header.indexOf(source));
  if (from.includes(-1)) throw new Error(`the source's header is ${header.join(",")}`);
  const table = rows.map((row) =>
    from.map((at) => {
      const value = row[at];
      if (value === undefined || value === "") throw new Error("a penguin has an empty cell");
      return value === "NA" ? null : value;
    }),
  );
  writeCsv(
    join(out, "penguins.csv"),
    FIELDS.map(([name]) => name),
    table,
  );
}
