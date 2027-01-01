/** @prose
 * # countries
 *
 * How 217 countries and territories stand on 53 measures, grouped under the UN's Sustainable
 * Development Goals, as [its review](../../docs/candidates.md#countries) agreed. The source is the
 * World Bank, which [fetch.ts](fetch.ts) keeps as snapshots under `sources/`, and this script pins them.
 *
 * A country's cell is its latest value from 2015 to 2025, so a row mixes years. A country with no
 * value in those years has an empty cell, and none is filled in from a neighbour or an older survey.
 *
 * Two series are dropped, since the Bank gives Venezuela's spending on research and Somalia's taxes as
 * thousands of times the size of its economy. Any other share of an economy above 100% stops the build.
 *
 * Each figure but a whole number is rounded to four digits, since the Bank gives up to fifteen. An
 * indicator whose licence isn't CC BY 4.0 stops the build.
 */
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { COLUMNS, COUNTRIES, INDICATORS, SERVICE, VALUES, YEARS } from "./source.ts";

const url = SERVICE;
const COUNTRIES_PIN: Pin = {
  path: COUNTRIES,
  sha256: "91c5a8c4ac07ffc44856e4d73abbe3fda97b05469c17da37b393589ab1f185a9",
  url,
};
const INDICATORS_PIN: Pin = {
  path: INDICATORS,
  sha256: "d884beadc666ddb3acc1ba44534f4fb537963219124632df87a2910b2b6145a3",
  url,
};
const VALUES_PIN: Pin = {
  path: VALUES,
  sha256: "3f503a1b714ec5bc9fefff2096575dcebadc8c46c2e674873d12db43dd02b5d1",
  url,
};

const LICENCE = "CC BY-4.0";
const INCOMES = ["Low income", "Lower middle income", "Upper middle income", "High income"];

/** Each series whose figures can't be true, by its indicator and country. */
const WRONG: ReadonlySet<string> = new Set(["GB.XPD.RSDV.GD.ZS VEN", "GC.TAX.TOTL.GD.ZS SOM"]);

/** The indicators given as a percent of the economy, which the Bank's codes end with. */
const isShareOfEconomy = (code: string): boolean => /\.(GD|GN|RT)\.ZS$/.test(code);

/** The rows of a CSV after its header, which must be the one given. */
function bodyOf(text: string, header: string): string[][] {
  const [first = [], ...rows] = readCsv(text);
  if (first.join() !== header) throw new Error(`the header is ${first.join()}, not ${header}`);
  return rows;
}

/** An income group without the word income, or `null` for a country the Bank leaves unclassified. */
function incomeOf(name: string): string | null {
  if (name === "Not classified") return null;
  if (!INCOMES.includes(name)) throw new Error(`"${name}" isn't an income group`);
  return name.replace(" income", "");
}

/** A figure to four digits, with a whole number kept whole. */
function rounded(text: string): number {
  const value = Number(text);
  if (text === "" || !Number.isFinite(value)) throw new Error(`a figure is "${text}"`);
  return Number.isInteger(value) ? value : Number(value.toPrecision(4));
}

/** Writes `countries.csv` into the folder `out`, by the country's name. */
export function build(out: string): void {
  const licences = bodyOf(pinned(INDICATORS_PIN).toString("utf8"), "code,name,licence,source");
  for (const [, code] of COLUMNS) {
    const licence = licences.find(([each]) => each === code)?.[2];
    if (licence !== LICENCE) throw new Error(`${code}'s licence is ${licence}`);
  }
  const values = gunzipSync(pinned(VALUES_PIN)).toString("utf8");
  const latest = new Map<string, { year: number; value: number }>();
  for (const [code, country, when, value = ""] of bodyOf(values, "indicator,country,year,value")) {
    const [key, year] = [`${code} ${country}`, Number(when)];
    if (!(year >= YEARS[0] && year <= YEARS[1])) throw new Error(`${key} is from ${when}`);
    if (WRONG.has(key)) continue;
    if (isShareOfEconomy(code ?? "") && Number(value) > 100) {
      throw new Error(`${key} is ${value}% of its economy in ${when}`);
    }
    if (year > (latest.get(key)?.year ?? 0)) latest.set(key, { year, value: rounded(value) });
  }
  const table = bodyOf(pinned(COUNTRIES_PIN).toString("utf8"), "code,name,region,income")
    .map(([id = "", name = "", region = "", income = ""]): Value[] => [
      name,
      id,
      region,
      incomeOf(income),
      ...COLUMNS.map(([, code]) => latest.get(`${code} ${id}`)?.value ?? null),
    ])
    .toSorted((a, b) => String(a[0]).localeCompare(String(b[0]), "en"));
  const header = ["country", "code", "region", "income", ...COLUMNS.map(([column]) => column)];
  writeCsv(join(out, "countries.csv"), header, table);
}
