/** @prose
 * # best-picture's source
 *
 * What both [the fetch](fetch.ts) and [the build](make.ts) read, which is where the snapshot lies,
 * its header and where it came from.
 */
import { join } from "node:path";

/** Wikidata's query service, which answers a question put to its graph. */
export const SERVICE = "https://query.wikidata.org/sparql";

/** The snapshot of the winners, as Wikidata states them. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "winners.csv");

/** The snapshot's header. A row is one fact of a film, so a film has several. */
export const FACTS = ["film", "title", "fact", "value", "unit", "rank", "cut"];
