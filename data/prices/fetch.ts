/** @prose
 * # Fetching prices
 *
 * Fetches India's Wholesale Price Index from data.gov.in, by month and by year, and writes the
 * records of [the goods](source.ts) as two tables under `sources/`, the snapshots that
 * [the build](make.ts) pins. It needs `DATA_GOV_IN_KEY` and the network, so it runs on a laptop,
 * never in CI, as [built and checked](../../docs/design.md#built-checked) says.
 *
 * The API cuts a large page short, and a record here has 142 fields, so it asks for 150 at a time.
 */
import { join } from "node:path";
import { fetchSnapshot } from "../../pipeline/snapshot.ts";
import { GOODS, MONTHLY, YEARLY } from "./source.ts";

const PAGE = 150;

for (const { resource, snapshot } of [MONTHLY, YEARLY]) {
  await fetchSnapshot(resource, snapshot, join(import.meta.dirname, "cache", resource), {
    page: PAGE,
    keep: (record) => GOODS.has(String(record.COMM_CODE)),
  });
}
