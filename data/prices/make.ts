/** @prose
 * # prices
 *
 * The wholesale price of seven goods in India each month, as an index, as
 * [its review](../../docs/candidates.md#prices) agreed. The source is the Wholesale Price Index on
 * data.gov.in, which [fetch.ts](fetch.ts) keeps as snapshots under `sources/`, and this script pins them.
 *
 * The source has a row for each good and a column for each month, so each cell becomes a row here.
 * The build stops when a month is missing. It also stops when a financial year's twelve months don't
 * average to the figure the source states for the year.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { GOODS, MONTHLY, YEARLY } from "./source.ts";

const pin = ({ resource, snapshot }: typeof MONTHLY, sha256: string): Pin => ({
  path: snapshot,
  sha256,
  url: `https://api.data.gov.in/resource/${resource}`,
});

const MONTHS = pin(MONTHLY, "def47ee59aa3dc345d148366c45799ab6e0642acf62728a3c894679823623e7e");
const YEARS = pin(YEARLY, "007ef76195a3108af7c36fdad3e3eed88b6adeedca2af05f1f4c39a6db597fd1");

const HEADER = ["good", "month", "index"];

/** The first and last months the source has, each as a year and a month. */
const FIRST = [2012, 4] as const;
const LAST = [2023, 10] as const;

/** The financial years the source states an average for, by the year each starts in. */
const STATED = { from: 2012, to: 2022 };

/** How far an average may be from the one the source rounded to a tenth. */
const SLACK = 0.051;

/** Each month from the first to the last, as `[year, month]`. */
const months = Array.from(
  { length: (LAST[0] - FIRST[0]) * 12 + LAST[1] - FIRST[1] + 1 },
  (_, step) => {
    const at = FIRST[1] - 1 + step;
    return [FIRST[0] + Math.floor(at / 12), (at % 12) + 1] as const;
  },
);

const two = (month: number): string => String(month).padStart(2, "0");

/** A snapshot's index by good and column, failing on a cell that isn't one. */
function table(source: Pin): (code: string, column: string) => number {
  const [header = [], ...rows] = readCsv(pinned(source).toString("utf8"));
  const byCode = new Map(rows.map((row) => [row[header.indexOf("COMM_CODE")], row]));
  return (code, column) => {
    const index = Number(byCode.get(code)?.[header.indexOf(column)]);
    if (!(index > 0)) throw new Error(`the source has no ${column} for ${GOODS.get(code)}`);
    return index;
  };
}

/** Writes `prices.csv` into the folder `out`, by good, then month. */
export function build(out: string): void {
  const inMonth = table(MONTHS);
  const inYear = table(YEARS);
  const rows: Value[][] = [];
  for (const [code, good] of GOODS) {
    const index = (year: number, month: number) => inMonth(code, `INDX${two(month)}${year}`);
    for (let year = STATED.from; year <= STATED.to; year++) {
      const twelve = Array.from({ length: 12 }, (_, at) =>
        at < 9 ? index(year, at + 4) : index(year + 1, at - 8),
      );
      const average = twelve.reduce((sum, value) => sum + value, 0) / 12;
      const stated = inYear(code, `INDEX${year}${year + 1}`);
      if (Math.abs(average - stated) > SLACK)
        throw new Error(`${good} averages ${average} in ${year}-${year + 1}, not ${stated}`);
    }
    for (const [year, month] of months)
      rows.push([good, `${year}-${two(month)}-01`, index(year, month)]);
  }
  writeCsv(join(out, "prices.csv"), HEADER, rows);
}
