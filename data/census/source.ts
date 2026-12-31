/** @prose
 * # The census's source
 *
 * Where [the fetch](fetch.ts) asks for the states' counts and where it keeps the snapshot that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** data.gov.in's Primary Census Abstract 2011 - India. */
export const RESOURCE = "0764657f-00ec-4c6b-9ece-2d7b8a7401fa";

/** The snapshot of every record, as the API gave it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "abstract-2011.csv");
