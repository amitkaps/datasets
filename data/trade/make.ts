/** @prose
 * # trade
 *
 * India's exports to and imports from four partners each financial year, as
 * [its review](../../docs/candidates.md#trade) agreed. The source is a Ministry of Commerce table on
 * data.gov.in, which [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * The source has a column for each partner and measure, so the table turns them long. The UK is left
 * out, since the EU's figures count it until it left, and so is a year that isn't whole. A year is
 * named by the one it ends in, as [money](../money/make.ts) names it. The build stops when a balance
 * isn't the exports less the imports, within a million dollars of rounding.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "c0ce57dd3f782ee853609fc06505e662fb4d11fc2e19e07758b0b91ce877921e",
  url: `https://api.data.gov.in/resource/${RESOURCE}`,
};

/** Each partner kept, by the prefix of its columns. */
const PARTNERS = [
  ["usa", "United States"],
  ["russia", "Russia"],
  ["china_p_rp", "China"],
  ["european_union", "European Union"],
] as const;

const HEADER = ["year", "partner", "exports", "imports", "balance"];

/** The one part year the source ends on. */
const PART_YEAR = "2022-23 (Apr-Jan)";

/** The year a financial year ends in, like 2005 for `2004-05`. */
function endOf(text: string): number {
  const [start, end] = text.split("-").map(Number);
  if (start === undefined || end === undefined || (start + 1) % 100 !== end) {
    throw new Error(`"${text}" isn't a financial year`);
  }
  return start + 1;
}

/** Writes `trade.csv` into the folder `out`, by year, then partner in the source's order. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const table: Value[][] = [];
  for (const row of rows) {
    const label = row[header.indexOf("_year")] ?? "";
    if (label === PART_YEAR) continue;
    const year = endOf(label);
    for (const [prefix, partner] of PARTNERS) {
      const [exports, imports, balance] = ["export", "import", "trade_balance"].map((measure) => {
        const text = row[header.indexOf(`${prefix}___${measure}`)];
        if (text === undefined || text === "")
          throw new Error(`${label} has no ${partner} ${measure}`);
        return Number(text);
      }) as [number, number, number];
      if (!(Math.abs(exports - imports - balance) <= 1)) {
        throw new Error(`${partner}'s balance in ${label} is ${balance}`);
      }
      table.push([year, partner, exports, imports, balance]);
    }
  }
  writeCsv(join(out, "trade.csv"), HEADER, table);
}
