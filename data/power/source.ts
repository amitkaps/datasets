/** @prose
 * # The power's source
 *
 * Where [the fetch](fetch.ts) asks for each state's electricity by source and where it keeps the snapshot that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** data.gov.in's state-wise generation by source, 2020-21 to 2025-26. */
export const RESOURCE = "680a78ee-343a-4ddb-b033-af105f5ff75d";

/** The snapshot of every record, as the API gave it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "generation.csv");
