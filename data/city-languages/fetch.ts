/** @prose
 * # Fetching the towns' languages
 *
 * Fetches each state's table of Census 2011's C-16 from data.gov.in, and writes them as one table
 * under `sources/`, the snapshot that [the build](make.ts) pins. It needs `DATA_GOV_IN_KEY` and the
 * network, so it runs on a laptop, never in CI, as
 * [built and checked](../../docs/design.md#built-checked) says. Each page is kept in `cache/`,
 * which git leaves out.
 *
 * The tables hold about 310,000 records, a count for each mother tongue in each town. The snapshot
 * keeps the ones the build reads, which are the totals of each language in a town or a whole state.
 * A language's code ends in three zeros, and its mother tongues follow it. Each kept record has its
 * fields as the API gave them, gzipped, in [the states'](states.ts) order and then the API's, so a
 * second fetch writes the same bytes.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";
import { csvText } from "../../pipeline/csv.ts";
import { fetchAll, type Record } from "../../pipeline/datagovin.ts";
import { NOT_A_TOWN, SNAPSHOT, STATES } from "./states.ts";

/** Whether a record is a language's total in a town or in the whole state, not in a district. */
const kept = ({ mother_tongue_code, town_code, district_code }: Record): boolean =>
  String(mother_tongue_code).endsWith("000") &&
  (town_code !== NOT_A_TOWN || district_code === "000");

let fields: string[] = [];
const rows: string[][] = [];
for (const [state, resource] of STATES) {
  const fetched = await fetchAll(resource, {}, join(import.meta.dirname, "cache", state));
  if (fields.length === 0) fields = fetched.fields;
  if (fetched.fields.join() !== fields.join()) throw new Error(`${state}'s fields differ`);
  const records = fetched.records.filter(kept);
  for (const record of records) rows.push(fields.map((field) => String(record[field] ?? "")));
  console.log(`${state}: ${fetched.records.length} records, ${records.length} kept`);
}
mkdirSync(join(import.meta.dirname, "sources"), { recursive: true });
writeFileSync(SNAPSHOT, gzipSync(csvText(fields, rows), { level: 9 }));
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
