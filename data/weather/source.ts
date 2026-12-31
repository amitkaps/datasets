/** @prose
 * # The weather's source
 *
 * The stations and years [the fetch](fetch.ts) asks NOAA for, and where it keeps the snapshot that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** The bucket NOAA keeps its Global Surface Summary of the Day in, a file for each station and year. */
export const BUCKET = "https://noaa-gsod-pds.s3.amazonaws.com";

/** Each city by its station's id. */
export const STATIONS: ReadonlyMap<string, string> = new Map([
  ["43295099999", "Bangalore"],
  ["42182099999", "Delhi"],
  ["43003099999", "Mumbai"],
]);

/** The first year and the last. */
export const YEARS: readonly [first: number, last: number] = [2020, 2023];

/** The snapshot of every day, each field as NOAA wrote it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "days.csv.gz");
