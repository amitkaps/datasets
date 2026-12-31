/** @prose
 * # Fetching the metro
 *
 * Downloads the timetable feed of Namma Metro and keeps each line's longest trip each way, as the
 * snapshot that [the build](make.ts) pins. Many trips turn back early, so only the longest one calls
 * at every station.
 *
 * The feed is a zip of tables, unpacked by `unzip` into `cache/`, which git leaves out. It needs the
 * network, so it runs on a laptop, as [built and checked](../../docs/design.md#built-checked) says.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { csvText, readCsv } from "../../pipeline/csv.ts";
import { FEED, FIELDS, SNAPSHOT } from "./source.ts";

const CACHE = join(import.meta.dirname, "cache");
const ZIP = join(CACHE, "feed.zip");

mkdirSync(CACHE, { recursive: true });
if (!existsSync(ZIP)) {
  const response = await fetch(FEED);
  if (!response.ok) throw new Error(`${FEED} answered ${response.status}`);
  writeFileSync(ZIP, new Uint8Array(await response.arrayBuffer()));
}
execFileSync("unzip", ["-qo", ZIP, "-d", CACHE]);

/** A table's rows, each picked down to the named fields. */
function table(name: string, fields: readonly string[]): string[][] {
  const [header = [], ...rows] = readCsv(readFileSync(join(CACHE, `${name}.txt`), "utf8"));
  const from = fields.map((field) => header.indexOf(field));
  if (from.includes(-1)) throw new Error(`${name}'s header is ${header.join(",")}`);
  return rows.map((row) => from.map((at) => row[at] ?? ""));
}

const calls = new Map<string, [order: number, stop: string][]>();
for (const [trip = "", order, stop = ""] of table("stop_times", [
  "trip_id",
  "stop_sequence",
  "stop_id",
])) {
  const stops = calls.get(trip) ?? [];
  stops.push([Number(order), stop]);
  calls.set(trip, stops);
}

const longest = new Map<string, string>();
for (const [route, direction, trip = ""] of table("trips", [
  "route_id",
  "direction_id",
  "trip_id",
])) {
  const way = `${route},${direction}`;
  const best = calls.get(longest.get(way) ?? "")?.length ?? 0;
  if ((calls.get(trip)?.length ?? 0) > best) longest.set(way, trip);
}

const stops = new Map(
  table("stops", [
    "stop_id",
    "parent_station",
    "stop_code",
    "stop_name",
    "stop_lat",
    "stop_lon",
  ]).map(([id = "", ...rest]) => [id, rest] as const),
);
const rows = [...longest]
  .toSorted(([a], [b]) => (a < b ? -1 : 1))
  .flatMap(([way, trip]) =>
    (calls.get(trip) ?? [])
      .toSorted(([a], [b]) => a - b)
      .map(([order, platform]): string[] => {
        const station = stops.get(stops.get(platform)?.[0] ?? "");
        if (station === undefined) throw new Error(`${platform} is in no station`);
        return [...way.split(","), String(order), ...station.slice(1)];
      }),
  );
mkdirSync(join(import.meta.dirname, "sources"), { recursive: true });
writeFileSync(SNAPSHOT, csvText([...FIELDS], rows));
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
