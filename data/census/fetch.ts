/** @prose
 * # Fetching the census
 *
 * Fetches the Primary Census Abstract of 2011 for India and its states from data.gov.in, and writes
 * it as one table under `sources/`, the snapshot that [the build](make.ts) pins. It needs
 * `DATA_GOV_IN_KEY` and the network, so it runs on a laptop, never in CI, as
 * [built and checked](../../docs/design.md#built-checked) says.
 *
 * The API lists its code fields twice, so the snapshot keeps each field once. The records stay in
 * the API's order.
 */
import { join } from "node:path";
import { fetchSnapshot } from "../../pipeline/snapshot.ts";
import { RESOURCE, SNAPSHOT } from "./source.ts";

await fetchSnapshot(RESOURCE, SNAPSHOT, join(import.meta.dirname, "cache"));
