/** @prose
 * # Fetching the weather
 *
 * Fetches each station's file for each year from NOAA's open bucket, and writes them as one table
 * under `sources/`, the snapshot that [the build](make.ts) pins. It needs the network, so it runs on a
 * laptop, never in CI, as [built and checked](../../docs/design.md#built-checked) says.
 *
 * The snapshot keeps each field as NOAA wrote it, gzipped, by station and then by day.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { gzipSync } from "node:zlib";
import { csvText, readCsv } from "../../pipeline/csv.ts";
import { BUCKET, SNAPSHOT, STATIONS, YEARS } from "./source.ts";

const [first, last] = YEARS;
let fields: string[] = [];
const rows: string[][] = [];
for (const station of STATIONS.keys()) {
  for (let year = first; year <= last; year += 1) {
    const response = await fetch(`${BUCKET}/${year}/${station}.csv`);
    if (!response.ok) throw new Error(`${station}'s ${year} gave ${response.status}`);
    const [header = [], ...days] = readCsv(await response.text());
    if (fields.length === 0) fields = header;
    if (header.join() !== fields.join()) throw new Error(`${station}'s ${year} has other fields`);
    rows.push(...days);
  }
}
mkdirSync(dirname(SNAPSHOT), { recursive: true });
writeFileSync(SNAPSHOT, gzipSync(csvText(fields, rows), { level: 9 }));
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
