/** @prose
 * # diwali
 *
 * The day of Diwali in India each year, as [its review](../../docs/candidates.md#diwali) agreed. It
 * sits beside [onion](../../docs/candidates.md#onion), whose prices peak near the festival. The
 * source is the `holidays` library's table, which cites timeanddate.com. It's
 * [extracted with Python](extract.py) into a plain table under `sources/`, and this script pins it.
 *
 * Diwali falls in October or November, so `month` names one of the two. Any other month, a year
 * twice or a gap between years stops the build. Years still to come are the dates almanacs give
 * ahead, not ones observed.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "diwali-india-dates.csv"),
  sha256: "9f90c16bd7c0ef63bb6af24423c107faa4921585ec25c32ae8c936a23387ecf4",
  url: "https://files.pythonhosted.org/packages/cf/78/36a8a5913b8db1c61e6de5e804f224aef9913646749bc03dbcc8aba1898c/holidays-0.111.tar.gz",
};

const HEADER = ["year", "date", "month"];

/** The months Diwali may fall in, by the source's name, with their number and full name. */
const MONTHS: Record<string, { number: number; name: string }> = {
  OCT: { number: 10, name: "October" },
  NOV: { number: 11, name: "November" },
};

const pad = (n: number): string => String(n).padStart(2, "0");

/** A row of the dataset from one of the source's, failing on a month or a day it doesn't expect. */
function rowOf([year = "", month = "", day = ""]: string[]): Value[] {
  const known = MONTHS[month];
  const [y, d] = [Number(year), Number(day)];
  if (known === undefined) throw new Error(`${year}: Diwali can't fall in ${month}`);
  if (!Number.isInteger(y) || !Number.isInteger(d) || d < 1 || d > 31) {
    throw new Error(`${year}, ${month} ${day} isn't a day`);
  }
  return [y, `${y}-${pad(known.number)}-${pad(d)}`, known.name];
}

/** Writes `diwali.csv` into the folder `out`, from the pinned table. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  if (header.join(",") !== "year,month,day") throw new Error(`the source's header is ${header}`);
  const table = rows.map(rowOf).toSorted((a, b) => Number(a[0]) - Number(b[0]));
  table.forEach((row, i) => {
    const before = table[i - 1];
    if (before !== undefined && Number(row[0]) !== Number(before[0]) + 1) {
      throw new Error(`${String(before[0])} isn't followed by the next year`);
    }
  });
  writeCsv(join(out, "diwali.csv"), HEADER, table);
}
