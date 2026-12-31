/** @prose
 * # The Mahabharata's source
 *
 * Which volumes [the fetch](fetch.ts) reads on Project Gutenberg, and where it keeps the snapshot
 * that [the build](make.ts) pins.
 */
import { join } from "node:path";

/** The four volumes of Kisari Mohan Ganguli's translation, by their numbers on Project Gutenberg. */
export const VOLUMES = [15474, 15475, 15476, 15477] as const;

/** The snapshot's header. A row is a name as a section writes it, and how many times. */
export const FIELDS = ["book", "section", "name", "times"];

/** The snapshot of every name in every section, gzipped. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "names.csv.gz");
