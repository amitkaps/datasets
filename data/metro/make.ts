/** @prose
 * # metro
 *
 * Each stop of Bangalore's Namma Metro in the order its line runs, as
 * [its review](../../docs/candidates.md#metro) agreed. The source is a timetable feed, whose stops
 * [fetch.ts](fetch.ts) keeps as a snapshot, and this script pins it.
 *
 * The build stops when a line's way back doesn't call at the same stations in reverse. It also stops
 * on a station that has two places or names, and on two neighbours too far apart.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { FEED, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "05cbf855672fe6125778fd3b75a1de33a2d47b39f2a8d5986a9b76e90635021f",
  url: FEED,
};

const HEADER = ["line", "stop", "station", "code", "latitude", "longitude"];

/** Each line's name, its id in the source and how many stations it has, in the order they opened. */
const LINES = [
  ["Purple", "PURPLE", 37],
  ["Green", "GREEN", 32],
  ["Yellow", "YELLOW", 16],
  ["Pink", "PINK", 6],
] as const;

const STATIONS = 88;

/** The most degrees between two neighbours, about 4 km. */
const NEAR = 0.036;

interface Stop {
  code: string;
  name: string;
  latitude: number;
  longitude: number;
}

/** A line's stops one way, in order. */
function way(rows: readonly string[][], id: string, direction: string): Stop[] {
  return rows
    .filter(([route, towards]) => route === id && towards === direction)
    .map(([, , order, code = "", name = "", latitude, longitude], index) => {
      if (Number(order) !== index + 1) throw new Error(`${id} has no stop ${index + 1}`);
      return { code, name, latitude: Number(latitude), longitude: Number(longitude) };
    });
}

/** Writes `metro.csv` into the folder `out`, by line, then stop. */
export function build(out: string): void {
  const [, ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const stations = new Map<string, string>();
  const table: Value[][] = [];
  for (const [line, id, count] of LINES) {
    const [there, back] = [way(rows, id, "0"), way(rows, id, "1")];
    const codes = (stops: readonly Stop[]): string => stops.map(({ code }) => code).join();
    if (there.length !== count) throw new Error(`${line} has ${there.length} stations`);
    if (codes(there) !== codes(back.toReversed()))
      throw new Error(`${line} differs on its way back`);
    for (const [index, { code, name, latitude, longitude }] of there.entries()) {
      const before = there[index - 1];
      if (before && Math.hypot(before.latitude - latitude, before.longitude - longitude) > NEAR) {
        throw new Error(`${name} is too far from ${before.name}`);
      }
      const facts = [name, latitude, longitude].join();
      if ((stations.get(code) ?? facts) !== facts) throw new Error(`${name} is in two places`);
      stations.set(code, facts);
      table.push([line, index + 1, name, code, latitude, longitude]);
    }
  }
  if (stations.size !== STATIONS) throw new Error(`the source has ${stations.size} stations`);
  writeCsv(join(out, "metro.csv"), HEADER, table);
}
