/** @prose
 * # Gapminder's source
 *
 * The commit of Gapminder's Fast Track tables that [the fetch](fetch.ts) reads, the years it keeps,
 * and where it keeps the snapshot that [the build](make.ts) pins.
 */
import { join } from "node:path";

/** The repository's files at the commit that's read. */
export const BASE =
  "https://raw.githubusercontent.com/open-numbers/ddf--gapminder--fasttrack/1f82fd693b2cf3cdba4e55c1a3770350d01b6c30";

/** The measures read, by Gapminder's names for them. */
export const MEASURES = ["gdp_pcap", "lex", "pop"] as const;

/** Every fifth year, from 1950 to 2025. */
export const YEARS: readonly number[] = Array.from({ length: 16 }, (_, at) => 1950 + 5 * at);

/** The snapshot of each country in each year, each value as Gapminder wrote it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "countries.csv");
