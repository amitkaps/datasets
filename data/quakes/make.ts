/** @prose
 * # quakes
 *
 * The world's significant earthquakes from 1950 to 2025, as
 * [its review](../../docs/candidates.md#quakes) agreed. The source is NOAA's Significant Earthquake
 * Database, which [fetch.ts](fetch.ts) keeps as a snapshot under `sources/`, and this script pins it.
 *
 * NOAA leaves out what it has no record of, so that cell is empty, and never 0. The country and
 * place stay as NOAA writes them, in capitals and with uneven spacing, since a wide, untidy table is
 * what this dataset is for.
 *
 * NOAA gives each toll twice, for the quake alone and in total with what it set off, like a tsunami.
 * The total is used, and the quake's own where NOAA gives no total.
 */
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { type Event, SERVICE, SNAPSHOT, YEARS } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "69a0c7175a9a625aa82430b6802c56cbdcdaf71c2e431094faa14c8c42e62afd",
  url: SERVICE,
};

const HEADER = [
  "id",
  "date",
  "region",
  "country",
  "place",
  "latitude",
  "longitude",
  "depth",
  "magnitude",
  "intensity",
  "tsunami",
  "damage",
  "cost",
  "deaths",
  "injuries",
  "destroyed",
  "damaged",
];

/** NOAA's regions by their code, in its words, from `descriptors/earthquake/regions` of its service. */
const REGIONS: ReadonlyMap<number, string> = new Map([
  [10, "Central, Western and S. Africa"],
  [15, "Northern Africa"],
  [20, "Antarctica"],
  [30, "East Asia"],
  [40, "Central Asia and Caucasus"],
  [50, "Kamchatka and Kuril Islands"],
  [60, "S. and SE. Asia and Indian Ocean"],
  [70, "Atlantic Ocean"],
  [80, "Bering Sea"],
  [90, "Caribbean"],
  [100, "Central America"],
  [110, "Eastern Europe"],
  [120, "Northern and Western Europe"],
  [130, "Southern Europe"],
  [140, "Middle East"],
  [150, "North America and Hawaii"],
  [160, "South America"],
  [170, "Central and South Pacific"],
]);

/** NOAA's levels of damage by their code, from `descriptors/effect/damage` of its service. */
const DAMAGE: ReadonlyMap<number, string> = new Map([
  [1, "Limited"],
  [2, "Moderate"],
  [3, "Severe"],
  [4, "Extreme"],
]);

/** A number the event gives, or `null` where it gives none. */
function numberOf(event: Event, field: string): number | null {
  const value = event[field];
  if (value === undefined) return null;
  if (typeof value !== "number") throw new Error(`${String(event.id)}'s ${field} isn't a number`);
  return value;
}

/** A word the event gives, failing where it gives none. */
function wordOf(event: Event, field: string): string {
  const value = event[field];
  if (typeof value !== "string") throw new Error(`${String(event.id)} has no ${field}`);
  return value;
}

/** A toll in total, or the quake's own where NOAA gives no total. */
function tollOf(event: Event, field: string): number | null {
  return numberOf(event, `${field}Total`) ?? numberOf(event, field);
}

/** The name a code stands for, failing on a code NOAA doesn't list. */
function nameOf(names: ReadonlyMap<number, string>, code: number, event: Event): string {
  const name = names.get(code);
  if (name === undefined) throw new Error(`${String(event.id)} has the code ${code}`);
  return name;
}

/** The day by Greenwich time, or `null` where NOAA knows only the month. */
function dayOf(event: Event): string | null {
  const [year, month, day] = ["year", "month", "day"].map((field) => numberOf(event, field));
  if (typeof year !== "number" || year < YEARS[0] || year > YEARS[1]) {
    throw new Error(`${String(event.id)} is outside the years`);
  }
  if (typeof month !== "number" || typeof day !== "number") return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1) throw new Error(`${String(event.id)} has no such day`);
  return date.toISOString().slice(0, 10);
}

/** Where an event falls in time, with one whose day isn't known at the start of its month. */
function orderOf(event: Event): number {
  const [year, month, day] = ["year", "month", "day"].map((field) => numberOf(event, field) ?? 0);
  return ((year ?? 0) * 100 + (month ?? 0)) * 100 + (day ?? 0);
}

/** The row of an event. */
function rowOf(event: Event): Value[] {
  const region = numberOf(event, "regionCode");
  if (region === null) throw new Error(`${String(event.id)} has no region`);
  const damage = tollOf(event, "damageAmountOrder");
  return [
    numberOf(event, "id"),
    dayOf(event),
    nameOf(REGIONS, region, event),
    wordOf(event, "country"),
    wordOf(event, "locationName"),
    numberOf(event, "latitude"),
    numberOf(event, "longitude"),
    numberOf(event, "eqDepth"),
    numberOf(event, "eqMagnitude"),
    numberOf(event, "intensity"),
    event.tsunamiEventId === undefined ? "no" : "yes",
    damage === null ? null : nameOf(DAMAGE, damage, event),
    tollOf(event, "damageMillionsDollars"),
    tollOf(event, "deaths"),
    tollOf(event, "injuries"),
    tollOf(event, "housesDestroyed"),
    tollOf(event, "housesDamaged"),
  ];
}

/** Writes `quakes.csv` into the folder `out`, by day, then NOAA's number for the event. */
export function build(out: string): void {
  const events = JSON.parse(gunzipSync(pinned(SOURCE)).toString("utf8")) as Event[];
  const rows = events
    .toSorted((a, b) => orderOf(a) - orderOf(b) || Number(a.id) - Number(b.id))
    .map(rowOf);
  writeCsv(join(out, "quakes.csv"), HEADER, rows);
}
