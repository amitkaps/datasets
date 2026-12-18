/** @prose
 * # Fetching onion's markets
 *
 * Fetches every onion record of each kept market from data.gov.in, and writes them as one table
 * under `sources/`, the snapshot that [the build](make.ts) pins. It needs `DATA_GOV_IN_KEY` and the
 * network, so it runs on a laptop, never in CI, as [built and checked](../../docs/design.md#built-checked)
 * says. Each page is kept in `cache/`, which git leaves out.
 *
 * The snapshot keeps each record's fields as the API gave them, with no cleaning, gzipped. Its rows are
 * sorted by market, then by the record's fields in order, so a second fetch of the same records
 * writes the same bytes.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";
import { csvText } from "../../pipeline/csv.ts";
import { fetchAll } from "../../pipeline/datagovin.ts";
import { MARKETS, RESOURCE, SNAPSHOT } from "./markets.ts";

const cache = join(import.meta.dirname, "cache");
let fields: string[] = [];
const rows: string[][] = [];
for (const market of MARKETS) {
  const fetched = await fetchAll(
    RESOURCE,
    { Commodity: "Onion", Market: market },
    join(cache, market),
  );
  if (fields.length === 0) fields = fetched.fields;
  if (fetched.fields.join() !== fields.join()) throw new Error(`${market}'s fields differ`);
  for (const record of fetched.records)
    rows.push(fields.map((field) => String(record[field] ?? "")));
  console.log(`${market}: ${fetched.records.length} records`);
}
const at = fields.indexOf("Market");
const sorted = rows.toSorted(
  (a, b) =>
    MARKETS.indexOf(a[at] ?? "") - MARKETS.indexOf(b[at] ?? "") || a.join().localeCompare(b.join()),
);
mkdirSync(join(import.meta.dirname, "sources"), { recursive: true });
writeFileSync(SNAPSHOT, gzipSync(csvText(fields, sorted), { level: 9 }));
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${sorted.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
