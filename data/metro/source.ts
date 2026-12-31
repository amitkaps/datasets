/** @prose
 * # The metro's source
 *
 * Where [the fetch](fetch.ts) downloads the timetable feed of Namma Metro, and where it keeps the
 * snapshot that [the build](make.ts) pins.
 */
import { join } from "node:path";

/** The feed at one commit, dated 5 December 2026. */
export const FEED =
  "https://raw.githubusercontent.com/Vonter/bmrcl-gtfs/b5c5a690bb2a3c9a7eb836119660cfee63e16e13/gtfs/bmrcl.zip";

/** The snapshot's fields, one row for each stop of a line's longest trip each way. */
export const FIELDS = [
  "route_id",
  "direction_id",
  "stop_sequence",
  "stop_code",
  "stop_name",
  "stop_lat",
  "stop_lon",
] as const;

/** The snapshot of each line's stops. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "stops.csv");
