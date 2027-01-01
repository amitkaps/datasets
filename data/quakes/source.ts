/** @prose
 * # The quakes' source
 *
 * The years [the fetch](fetch.ts) asks NOAA for, and where it keeps the snapshot that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** NOAA's service for its Significant Earthquake Database, a page of events at a time. */
export const SERVICE = "https://www.ngdc.noaa.gov/hazel/hazard-service/api/v1/earthquakes";

/** The first year and the last, which is the latest one that's over. */
export const YEARS: readonly [first: number, last: number] = [1950, 2025];

/** The snapshot of every event in those years, each field as NOAA wrote it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "events.json.gz");

/** An event as the service gives it, which leaves out a field it has no value for. */
export type Event = Readonly<Record<string, unknown>>;
