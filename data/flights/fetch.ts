/** @prose
 * # Fetching the flights
 *
 * Fetches the passengers on India's international routes from data.gov.in, and writes them as one table under
 * `sources/`, the snapshot that [the build](make.ts) pins. It needs `DATA_GOV_IN_KEY` and the
 * network, so it runs on a laptop, never in CI, as [built and checked](../../docs/design.md#built-checked)
 * says.
 */
import { join } from "node:path";
import { fetchSnapshot } from "../../pipeline/snapshot.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

await fetchSnapshot(RESOURCE, SNAPSHOT, join(import.meta.dirname, "cache"));
