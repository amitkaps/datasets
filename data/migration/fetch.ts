/** @prose
 * # Fetching the states' migrants
 *
 * Fetches each state's own rows of Census 2001's D-3 table from data.gov.in, and writes them as one table under `sources/`, the snapshot that [the build](make.ts)
 * pins. It needs `DATA_GOV_IN_KEY` and the network, so it runs on a laptop, never in CI, as
 * [built and checked](../../docs/design.md#built-checked) says. Each page is kept in `cache/`, which
 * git leaves out.
 *
 * Asking for a state's whole table often comes back cut short, so the filters keep only the rows
 * the build reads. The snapshot keeps each record's fields as the API gave them, gzipped, in
 * [the states'](states.ts) order and then the API's, so a second fetch writes the same bytes.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";
import { csvText } from "../../pipeline/csv.ts";
import { fetchAll } from "../../pipeline/datagovin.ts";
import { FILTERS, SNAPSHOT, STATES } from "./states.ts";

let fields: string[] = [];
const rows: string[][] = [];
for (const [state, resource] of STATES) {
  const fetched = await fetchAll(resource, FILTERS, join(import.meta.dirname, "cache", state));
  if (fields.length === 0) fields = fetched.fields;
  if (fetched.fields.join() !== fields.join()) throw new Error(`${state}'s fields differ`);
  for (const record of fetched.records)
    rows.push(fields.map((field) => String(record[field] ?? "")));
  console.log(`${state}: ${fetched.records.length} records`);
}
mkdirSync(join(import.meta.dirname, "sources"), { recursive: true });
writeFileSync(SNAPSHOT, gzipSync(csvText(fields, rows), { level: 9 }));
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
