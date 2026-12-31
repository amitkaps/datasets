/** @prose
 * # Fetching the cuts
 *
 * Fetches CBFC Watch's table at the pinned commit and keeps the fields the dataset needs, gzipped,
 * as the snapshot that [the build](make.ts) pins.
 *
 * The whole table is 90 MB. It also holds each cut's
 * words and the names of the officers and applicants, which the dataset doesn't use. It needs the
 * network, so it runs on a laptop, as [built and checked](../../docs/design.md#built-checked) says.
 */
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { csvText, readCsv } from "../../pipeline/csv.ts";
import { FIELDS, SNAPSHOT, TABLE } from "./source.ts";

const sum = (bytes: Uint8Array): string => createHash("sha256").update(bytes).digest("hex");

const response = await fetch(TABLE.url);
if (!response.ok) throw new Error(`${TABLE.url} answered ${response.status}`);
const bytes = new Uint8Array(await response.arrayBuffer());
if (sum(bytes) !== TABLE.sha256) throw new Error(`the table's sum is ${sum(bytes)}`);

const [header = [], ...rows] = readCsv(new TextDecoder().decode(bytes));
const from = FIELDS.map((name) => header.indexOf(name));
if (from.includes(-1)) throw new Error(`the table's header is ${header.join(",")}`);
const table = rows.map((row) => from.map((at) => row[at] ?? ""));
const snapshot = gzipSync(csvText([...FIELDS], table), { level: 9 });
writeFileSync(SNAPSHOT, snapshot);
console.log(`wrote ${rows.length} rows to ${SNAPSHOT}, sha256 ${sum(snapshot)}`);
