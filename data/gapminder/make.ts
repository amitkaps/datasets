/** @prose
 * # gapminder
 *
 * The income, life expectancy and population of 195 countries, every five years from 1950 to 2025,
 * as [its review](../../docs/candidates.md#gapminder) agreed. The source is Gapminder's Fast Track
 * tables, which [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * Income is rounded to the dollar, since Gapminder's decimals come from its own conversions. A
 * country with no life expectancy or no income in any year, like Liechtenstein, is left out. A single
 * year with none keeps its row, with the cell empty.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { BASE, SNAPSHOT, YEARS } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "7e1086900698ce46ea7c6ce4b383ce8033b94ef4379c7a7b30120791f3ccaff2",
  url: BASE,
};

/** Each region by Gapminder's id for it. */
const REGIONS: ReadonlyMap<string, string> = new Map([
  ["africa", "Africa"],
  ["americas", "Americas"],
  ["asia", "Asia"],
  ["europe", "Europe"],
]);

const HEADER = ["country", "region", "year", "income", "life", "population"];

/** The countries the source holds in full, which the build expects. */
const COUNTRIES = 195;

/**
 * A measure's value, or `null` where the source has none, failing on one it can't read. A 0
 * is none too, since the source writes it for Liechtenstein, where it has no life expectancy.
 */
function measure(text: string | undefined, what: string): number | null {
  if (text === "" || text === "0") return null;
  const value = Number(text);
  if (!(value > 0)) throw new Error(`${what} is "${text ?? ""}"`);
  return value;
}

/** Writes `gapminder.csv` into the folder `out`, by country, then year. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const countries = new Map<string, Value[][]>();
  for (const row of rows) {
    const cell = (name: string): string => row[header.indexOf(name)] ?? "";
    const country = cell("name");
    const region = REGIONS.get(cell("world_4region"));
    if (region === undefined) throw new Error(`${country} has no region`);
    const what = `${country} in ${cell("time")}`;
    const income = measure(cell("gdp_pcap"), `the income of ${what}`);
    const life = measure(cell("lex"), `the life expectancy of ${what}`);
    const people = measure(cell("pop"), `the population of ${what}`);
    const kept = countries.get(country) ?? [];
    countries.set(country, kept);
    kept.push([
      country,
      region,
      Number(cell("time")),
      income === null ? null : Math.round(income),
      life,
      people,
    ]);
  }
  const whole = [...countries].filter(([, years]) =>
    [3, 4, 5].every((at) => years.some((year) => year[at] !== null)),
  );
  if (whole.length !== COUNTRIES) throw new Error(`${whole.length} countries are whole`);
  if (whole.some(([, years]) => years.length !== YEARS.length))
    throw new Error("a year is missing");
  whole.sort(([a], [b]) => a.localeCompare(b, "en"));
  writeCsv(
    join(out, "gapminder.csv"),
    HEADER,
    whole.flatMap(([, years]) => years),
  );
}
