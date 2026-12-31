/** @prose
 * # Keeping a snapshot
 *
 * Fetches a data.gov.in resource, or the records of it a dataset keeps, and writes it as one CSV under a dataset's `sources/`, as
 * [snapshots](../docs/design.md#snapshot) says. It prints the sum that the dataset's script pins.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { csvText } from "./csv.ts";
import { fetchAll, type Record } from "./datagovin.ts";

/** How many records to ask for at a time, and which to keep. */
export interface SnapshotOptions {
  page?: number;
  keep?: (record: Record) => boolean;
}

/** Writes a resource's records to a path, in the API's order, each field once. */
export async function fetchSnapshot(
  resource: string,
  path: string,
  cache: string,
  { page, keep = () => true }: SnapshotOptions = {},
): Promise<void> {
  const fetched = await fetchAll(resource, {}, cache, page);
  const fields = [...new Set(fetched.fields)];
  const rows = fetched.records
    .filter(keep)
    .map((record) => fields.map((field) => String(record[field] ?? "")));
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, csvText(fields, rows));
  const sum = createHash("sha256").update(readFileSync(path)).digest("hex");
  console.log(`wrote ${rows.length} rows to ${path}, sha256 ${sum}`);
}
