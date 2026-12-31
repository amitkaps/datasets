/** @prose
 * # weather
 *
 * The heat, rain, wind and sky of Bangalore, Delhi and Mumbai each day from 2020 to 2023, as
 * [its review](../../docs/candidates.md#weather) agreed. The source is NOAA's Global Surface Summary
 * of the Day, which [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * NOAA writes Fahrenheit, inches and knots, so they're turned into °C, millimetres and km/h. A
 * field of nines is one it has no figure for, so its cell is empty. A day it has no record of keeps
 * its row, with every cell but the city and date empty, so each city has all 1,461 days.
 */
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { BUCKET, SNAPSHOT, STATIONS, YEARS } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "c9f6166fabdd2399aa73915db7e01f0e3999f9b0cfcdaa83975eb8c45ed5ee0d",
  url: BUCKET,
};

const HEADER = ["city", "date", "high", "low", "rain", "wind", "sky"];

const DAY = 86_400_000;

const tenth = (value: number): number => Math.round(value * 10) / 10 + 0;

const celsius = (fahrenheit: number): number => tenth(((fahrenheit - 32) * 5) / 9);
const millimetres = (inches: number): number => tenth(inches * 25.4);
const kmh = (knots: number): number => tenth(knots * 1.852);

/** A figure in the source's unit turned into ours, or `null` where the source has none. */
function figure(text: string, none: string, turn: (value: number) => number): number | null {
  const trimmed = text.trim();
  if (trimmed === none) return null;
  const value = Number(trimmed);
  if (trimmed === "" || !Number.isFinite(value)) throw new Error(`a figure is "${text}"`);
  return turn(value);
}

/**
 * The day's sky. The source flags fog, rain, snow, hail, thunder and tornado, a digit each. Hail and
 * its one flag of snow or ice count as rain. A day with no flag and no rain figure isn't known.
 */
function skyOf(flags: string, rain: number | null): string | null {
  if (!/^[01]{6}$/.test(flags)) throw new Error(`the flags are "${flags}"`);
  const [fog, wet, snow, hail, thunder] = flags.split("").map((flag) => flag === "1");
  if (thunder) return "thunder";
  if (wet || snow || hail || (rain ?? 0) > 0) return "rain";
  if (fog) return "fog";
  return rain === null ? null : "dry";
}

/** Writes `weather.csv` into the folder `out`, by city, then day. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(gunzipSync(pinned(SOURCE)).toString("utf8"));
  const days = new Map<string, Value[]>();
  for (const row of rows) {
    const cell = (name: string): string => row[header.indexOf(name)] ?? "";
    const city = STATIONS.get(cell("STATION"));
    if (city === undefined) throw new Error(`"${cell("STATION")}" isn't a station`);
    const key = `${city} ${cell("DATE")}`;
    if (days.has(key)) throw new Error(`${key} is there twice`);
    const [high, low] = ["MAX", "MIN"].map((name) => figure(cell(name), "9999.9", celsius));
    const rain = figure(cell("PRCP"), "99.99", millimetres);
    const wind = figure(cell("WDSP"), "999.9", kmh);
    if (typeof high === "number" && typeof low === "number" && low > high) {
      throw new Error(`${key}'s lowest is above its highest`);
    }
    days.set(key, [high ?? null, low ?? null, rain, wind, skyOf(cell("FRSHTT"), rain)]);
  }
  const [first, last] = [Date.UTC(YEARS[0], 0, 1), Date.UTC(YEARS[1], 11, 31)];
  const table: Value[][] = [];
  let found = 0;
  for (const city of STATIONS.values()) {
    for (let at = first; at <= last; at += DAY) {
      const date = new Date(at).toISOString().slice(0, 10);
      const day = days.get(`${city} ${date}`);
      if (day !== undefined) found += 1;
      table.push([city, date, ...(day ?? [null, null, null, null, null])]);
    }
  }
  if (found !== days.size) throw new Error(`${days.size - found} days are outside the years`);
  writeCsv(join(out, "weather.csv"), HEADER, table);
}
