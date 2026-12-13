/** @prose
 * # sample
 *
 * Five zones of India with their sales and profit, the smallest dataset, as
 * [its review](../../docs/candidates.md#sample) agreed. It has no source beyond itself, so its rows
 * are written here, in the order visframe's guide lists the zones.
 */
import { join } from "node:path";
import { writeCsv } from "../../pipeline/csv.ts";

const HEADER = ["country", "zone", "sales", "profit"];
const ROWS = [
  ["India", "North", 5, 2],
  ["India", "East", 25, 8],
  ["India", "West", 15, 6],
  ["India", "South", 20, 5],
  ["India", "Central", 10, 3],
];

/** Writes `sample.csv` into the folder `out`. */
export function build(out: string): void {
  writeCsv(join(out, "sample.csv"), HEADER, ROWS);
}
