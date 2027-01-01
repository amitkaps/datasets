/** @prose
 * # Fetching the quakes
 *
 * Asks NOAA's service for each significant earthquake in the years the dataset covers, a page at a
 * time, and writes them under `sources/`, the snapshot that [the build](make.ts) pins. It needs the
 * network, so it runs by hand, never in CI, as
 * [built and checked](../../docs/design.md#built-checked) says.
 *
 * NOAA adds events and corrects old ones, so a later fetch gives other bytes and needs a new pin.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { gzipSync } from "node:zlib";
import { type Event, SERVICE, SNAPSHOT, YEARS } from "./source.ts";

const [first, last] = YEARS;
const events: Event[] = [];
let pages = 1;
for (let page = 1; page <= pages; page += 1) {
  const response = await fetch(`${SERVICE}?minYear=${first}&maxYear=${last}&page=${page}`);
  if (!response.ok) throw new Error(`page ${page} gave ${response.status}`);
  const body = (await response.json()) as { items: Event[]; totalPages: number };
  pages = body.totalPages;
  events.push(...body.items);
}
const lines = events.map((event) => JSON.stringify(event)).join(",\n");
mkdirSync(dirname(SNAPSHOT), { recursive: true });
writeFileSync(SNAPSHOT, gzipSync(`[\n${lines}\n]\n`, { level: 9 }));
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${events.length} events to ${SNAPSHOT}, sha256 ${sum}`);
