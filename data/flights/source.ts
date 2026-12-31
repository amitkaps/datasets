/** @prose
 * # The flights' source
 *
 * Where [the fetch](fetch.ts) asks for the passengers on India's international routes and where it
 * keeps the snapshot that [the build](make.ts) pins.
 */
import { join } from "node:path";

/** data.gov.in's scheduled international passengers and freight by airline and city pair, 2015-16. */
export const RESOURCE = "cc70f2ff-a08a-4fb5-a87f-71d009eb045a";

/** The snapshot of every record, as the API gave it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "city-pairs.csv");
