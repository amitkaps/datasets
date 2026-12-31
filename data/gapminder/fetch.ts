/** @prose
 * # Fetching Gapminder's countries
 *
 * Fetches Gapminder's countries and three of its measures from one commit on GitHub, and joins them
 * into one table under `sources/`, the snapshot that [the build](make.ts) pins. It needs the network,
 * so it runs on a laptop, never in CI, as [built and checked](../../docs/design.md#built-checked) says.
 *
 * Gapminder's tables hold every year from 1800 to 2100. Only the years the dataset uses are kept,
 * each value as Gapminder wrote it, and empty where it has none. A country with no measure at all,
 * like a former one, is left out.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { csvText, readCsv } from "../../pipeline/csv.ts";
import { BASE, MEASURES, SNAPSHOT, YEARS } from "./source.ts";

/** One file's rows, each by its header's names. */
async function table(path: string): Promise<Map<string, string>[]> {
  const response = await fetch(`${BASE}/${path}`);
  if (!response.ok) throw new Error(`${path} gave ${response.status}`);
  const [header = [], ...rows] = readCsv((await response.text()).replaceAll("\r\n", "\n"));
  return rows.map((row) => new Map(header.map((name, at) => [name, row[at] ?? ""])));
}

const countries = await table("ddf--entities--geo--country.csv");
const measures: Map<string, string>[] = [];
for (const measure of MEASURES) {
  const points = await table(
    `countries_etc_datapoints/ddf--datapoints--${measure}--by--country--time.csv`,
  );
  measures.push(
    new Map(
      points.map((point) => [
        `${point.get("country")} ${point.get("time")}`,
        point.get(measure) ?? "",
      ]),
    ),
  );
}
const rows = countries.flatMap((country) => {
  const id = country.get("country") ?? "";
  const about = [id, country.get("name") ?? "", country.get("world_4region") ?? ""];
  const points = YEARS.map((year) => [
    ...about,
    year,
    ...measures.map((measure) => measure.get(`${id} ${year}`) ?? ""),
  ]);
  return points.some((point) => point.slice(4).some((value) => value !== "")) ? points : [];
});
mkdirSync(dirname(SNAPSHOT), { recursive: true });
writeFileSync(SNAPSHOT, csvText(["country", "name", "world_4region", "time", ...MEASURES], rows));
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
