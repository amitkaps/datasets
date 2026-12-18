/** @prose
 * # Fetching India's rainfall
 *
 * Fetches every year of IMD's all-India monthly rainfall from data.gov.in, and writes them as one
 * table under `sources/`, the snapshot that [the build](make.ts) pins. It needs `DATA_GOV_IN_KEY`
 * and the network, so it runs on a laptop, never in CI, as [built and checked](../../docs/design.md#built-checked)
 * says. Each page is kept in `cache/`, which git leaves out.
 *
 * The snapshot keeps each record's fields as the API gave them, sorted by year, so a second fetch
 * of the same records writes the same bytes.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { csvText } from "../../pipeline/csv.ts";
import { fetchAll } from "../../pipeline/datagovin.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

const { fields, records } = await fetchAll(RESOURCE, {}, join(import.meta.dirname, "cache"));
const rows = records
  .map((record) => fields.map((field) => String(record[field] ?? "")))
  .toSorted((a, b) => Number(a[fields.indexOf("year")]) - Number(b[fields.indexOf("year")]));
mkdirSync(join(import.meta.dirname, "sources"), { recursive: true });
writeFileSync(SNAPSHOT, csvText(fields, rows));
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
