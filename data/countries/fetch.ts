/** @prose
 * # Fetching the countries
 *
 * Asks the World Bank for its countries, then for each indicator's licence and its values, and
 * writes them under `sources/`, the snapshots that [the build](make.ts) pins. It needs the network,
 * so it runs by hand, never in CI, as [built and checked](../../docs/design.md#built-checked) says.
 *
 * The groups of countries the Bank lists beside them, like the world, are left out. Its figures are
 * revised through the year, so a later fetch gives other bytes and needs new pins.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { gzipSync } from "node:zlib";
import { csvText } from "../../pipeline/csv.ts";
import { COLUMNS, COUNTRIES, INDICATORS, SERVICE, VALUES, YEARS } from "./source.ts";

/** How many indicators to ask for at a time, so the service isn't crowded. */
const AT_ONCE = 4;

interface Named {
  value: string;
}
interface Country {
  id: string;
  name: string;
  region: Named;
  incomeLevel: Named;
}
interface Point {
  countryiso3code: string;
  date: string;
  value: number | null;
}
interface Metadata {
  source: { concept: { variable: { metatype: { id: string; value: string }[] }[] }[] }[];
}

async function ask(path: string): Promise<unknown> {
  const response = await fetch(`${SERVICE}/${path}`);
  if (!response.ok) throw new Error(`${path} gave ${response.status}`);
  return response.json();
}

/** The one page of a list, failing when the service holds more. */
async function listOf<Item>(path: string): Promise<Item[]> {
  const [page, items] = (await ask(path)) as [{ pages?: number }, Item[] | undefined];
  if (page.pages !== 1 || !items) throw new Error(`${path} isn't one page`);
  return items;
}

/** An indicator's name, source and licence, and its values by country, then year. */
async function indicator(code: string): Promise<{ about: string[]; values: string[][] }> {
  const metadata = (await ask(`sources/2/series/${code}/metadata?format=json`)) as Metadata;
  const facts = metadata.source[0]?.concept[0]?.variable[0]?.metatype ?? [];
  const fact = (id: string): string => {
    const value = facts.find((each) => each.id === id)?.value;
    if (value === undefined) throw new Error(`${code} states no ${id}`);
    return value.replaceAll(/\s+/g, " ").trim();
  };
  const [first, last] = YEARS;
  const points = await listOf<Point>(
    `country/all/indicator/${code}?format=json&date=${first}:${last}&per_page=5000`,
  );
  const values = points
    .filter(({ countryiso3code, value }) => value !== null && ids.has(countryiso3code))
    .map(({ countryiso3code, date, value }) => [code, countryiso3code, date, String(value)])
    .toSorted((a, b) => (a.join() < b.join() ? -1 : 1));
  return { about: [code, fact("IndicatorName"), fact("License_Type"), fact("Source")], values };
}

const listed = await listOf<Country>("country?format=json&per_page=400");
const countries = listed.filter(({ region }) => region.value !== "Aggregates");
const ids = new Set(countries.map(({ id }) => id));
const codes = COLUMNS.map(([, code]) => code);
const found: Awaited<ReturnType<typeof indicator>>[] = [];
for (let at = 0; at < codes.length; at += AT_ONCE) {
  found.push(...(await Promise.all(codes.slice(at, at + AT_ONCE).map(indicator))));
}

const files: [path: string, bytes: string | Buffer][] = [
  [
    COUNTRIES,
    csvText(
      ["code", "name", "region", "income"],
      countries.map(({ id, name, region, incomeLevel }) => [
        id,
        name.trim(),
        region.value.trim(),
        incomeLevel.value.trim(),
      ]),
    ),
  ],
  [
    INDICATORS,
    csvText(
      ["code", "name", "licence", "source"],
      found.map(({ about }) => about),
    ),
  ],
  [
    VALUES,
    gzipSync(
      csvText(
        ["indicator", "country", "year", "value"],
        found.flatMap(({ values }) => values),
      ),
      {
        level: 9,
      },
    ),
  ],
];
mkdirSync(dirname(VALUES), { recursive: true });
for (const [path, bytes] of files) {
  writeFileSync(path, bytes);
  const sum = createHash("sha256").update(readFileSync(path)).digest("hex");
  console.log(`wrote ${path}, sha256 ${sum}`);
}
