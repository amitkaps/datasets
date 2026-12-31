/** @prose
 * # The tigers' source
 *
 * Where [the fetch](fetch.ts) asks for the count of tigers in each state and where it keeps the snapshot that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** data.gov.in's state-wise tiger estimation by landscape, 2006 to 2022. */
export const RESOURCE = "eb145e81-f49d-4f9e-a40a-0be55588e7af";

/** The snapshot of every record, as the API gave it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "estimates.csv");
