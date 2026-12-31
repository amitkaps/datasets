/** @prose
 * # The Mughals' source
 *
 * What both [the fetch](fetch.ts) and [the build](make.ts) read, which is where the two
 * snapshots lie and their headers.
 */
import { join } from "node:path";

/** Wikidata's query service, which answers a question put to its graph. */
export const SERVICE = "https://query.wikidata.org/sparql";

/** The snapshot of Babur and his descendants, as Wikidata states them. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "family.csv");

/** The snapshot's header. A person has a row for each pair of dates stated. */
export const FACTS = ["person", "name", "father", "gender", "born", "died"];

/** The snapshot of who was emperor and when, as Wikidata states it. */
export const REIGNS = join(import.meta.dirname, "sources", "reigns.csv");

/** The reigns' header. An emperor who lost the throne and won it back has a row for each reign. */
export const REIGN_FACTS = ["person", "start", "end"];
