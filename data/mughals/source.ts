/** @prose
 * # The Mughals' source
 *
 * What both [the fetch](fetch.ts) and [the build](make.ts) read, which is where the snapshot lies
 * and its header.
 */
import { join } from "node:path";

/** Wikidata's query service, which answers a question put to its graph. */
export const SERVICE = "https://query.wikidata.org/sparql";

/** The snapshot of Babur and his descendants, as Wikidata states them. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "family.csv");

/** The snapshot's header. A person has a row for each pair of dates stated. */
export const FACTS = ["person", "name", "father", "gender", "born", "died"];
