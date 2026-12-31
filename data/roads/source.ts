/** @prose
 * # The roads' source
 *
 * Where [the fetch](fetch.ts) asks for India's road accidents by year and where it keeps the snapshot that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** data.gov.in's year-wise road accidents, persons killed and injured, 1970 to 2024. */
export const RESOURCE = "1414414c-bab9-4fbd-afdb-294ec5ad9b80";

/** The snapshot of every record, as the API gave it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "accidents.csv");
