/** @prose
 * # The trade's source
 *
 * Where [the fetch](fetch.ts) asks for India's trade and where it keeps the snapshot that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** data.gov.in's value of merchandise trade with USA, Russia, England, China and the EU, 2004-05 to 2022-23. */
export const RESOURCE = "316ea4dc-aef6-4e87-a2de-b1150ab18d1d";

/** The snapshot of every record, as the API gave it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "partners.csv");
