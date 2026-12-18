/** @prose
 * # onion-monthly
 *
 * Onion's wholesale price in 13 large Indian markets, each month, as [its review](../../docs/candidates.md#onion)
 * agreed. The source is data.gov.in's daily prices from Agmarknet, which [fetch.ts](fetch.ts) keeps
 * as a snapshot under `sources/`, and this script pins it. [The markets](markets.ts) say which are kept.
 *
 * A month's low, modal and high price are the medians of its daily ones, over every variety and
 * grade the market reported. A low or high of 0 is a price not reported, so it's left out of the
 * median. A month with no record has no row. The table stops at the last whole month the snapshot
 * holds, since a part month would read as a full one.
 */
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { MARKETS, RESOURCE, SNAPSHOT } from "./markets.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "6487362549e90477b689ebcf1ecf18ac3abde96288aed866cf65888e36dba8df",
  url: `https://api.data.gov.in/resource/${RESOURCE}`,
};

/** The source's header, as the API names its fields. */
const FIELDS = [
  "Arrival_Date",
  "Commodity",
  "Commodity_Code",
  "District",
  "Grade",
  "Market",
  "Max_Price",
  "Min_Price",
  "Modal_Price",
  "State",
  "Variety",
];

/** The last month the table holds, the last whole one before the snapshot's records stop. */
const LAST = "2025-10";

const HEADER = ["month", "state", "district", "market", "low", "modal", "high", "days"];

/** One record's market, place, month, day and prices, failing on a date or a price it can't read. */
interface Day {
  market: string;
  state: string;
  district: string;
  month: string;
  date: string;
  low: number;
  modal: number;
  high: number;
}

function price(text: string, what: string): number {
  const value = Number(text);
  if (text === "" || !Number.isFinite(value) || value < 0) throw new Error(`${what} is "${text}"`);
  return value;
}

function dayOf(row: string[]): Day {
  const field = (name: string): string => row[FIELDS.indexOf(name)] ?? "";
  const [d, m, y] = field("Arrival_Date").split("/");
  if (d?.length !== 2 || m?.length !== 2 || y?.length !== 4 || Number(m) < 1 || Number(m) > 12) {
    throw new Error(`"${field("Arrival_Date")}" isn't a day as dd/mm/yyyy`);
  }
  const where = `${field("Market")} on ${field("Arrival_Date")}`;
  if (field("Commodity") !== "Onion") throw new Error(`${where} is ${field("Commodity")}`);
  return {
    market: field("Market"),
    state: field("State"),
    district: field("District"),
    month: `${y}-${m}`,
    date: `${y}-${m}-${d}`,
    low: price(field("Min_Price"), `${where}'s low`),
    modal: price(field("Modal_Price"), `${where}'s modal`),
    high: price(field("Max_Price"), `${where}'s high`),
  };
}

/** The median of some prices, or `null` when there are none. */
function median(values: number[]): number | null {
  const sorted = values.toSorted((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length === 0) return null;
  return sorted.length % 2 === 1
    ? (sorted[mid] ?? null)
    : ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
}

/** Writes `onion-monthly.csv` into the folder `out`, from the pinned snapshot. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(gunzipSync(pinned(SOURCE)).toString("utf8"));
  if (header.join(",") !== FIELDS.join(","))
    throw new Error(`the source's header is ${header.join(",")}`);
  const months = new Map<string, Day[]>();
  for (const day of rows.map(dayOf)) {
    if (!MARKETS.includes(day.market as (typeof MARKETS)[number])) {
      throw new Error(`${day.market} isn't a kept market`);
    }
    if (day.month > LAST) continue;
    const key = `${day.market}\n${day.month}`;
    months.set(key, [...(months.get(key) ?? []), day]);
  }
  const table: Value[][] = [...months.values()].map((days) => {
    const [first] = days;
    if (first === undefined) throw new Error("a month with no days");
    const places = new Set(days.map((day) => `${day.state}, ${day.district}`));
    if (places.size !== 1) throw new Error(`${first.market} lies in ${[...places].join(" and ")}`);
    return [
      `${first.month}-01`,
      first.state,
      first.district,
      first.market,
      median(days.map((day) => day.low).filter((low) => low > 0)),
      median(days.map((day) => day.modal)),
      median(days.map((day) => day.high).filter((high) => high > 0)),
      new Set(days.map((day) => day.date)).size,
    ];
  });
  const order = (row: Value[]): number => MARKETS.indexOf(row[3] as (typeof MARKETS)[number]);
  table.sort((a, b) => order(a) - order(b) || String(a[0]).localeCompare(String(b[0])));
  writeCsv(join(out, "onion-monthly.csv"), HEADER, table);
}
