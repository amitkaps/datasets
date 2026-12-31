/** @prose
 * # Fetching India's temperatures
 *
 * Fetches IMD's monthly mean and minimum temperatures from data.gov.in, and writes each as a table
 * under `sources/`, the snapshots that [the build](make.ts) pins. It needs `DATA_GOV_IN_KEY` and the
 * network, so it runs on a laptop, never in CI, as [built and checked](../../docs/design.md#built-checked)
 * says.
 */
import { join } from "node:path";
import { fetchSnapshot } from "../../pipeline/snapshot.ts";
import { LOW, MEAN } from "./source.ts";

for (const { resource, snapshot } of [MEAN, LOW]) {
  await fetchSnapshot(resource, snapshot, join(import.meta.dirname, "cache", resource));
}
