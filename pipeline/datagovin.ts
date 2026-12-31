/** @prose
 * # data.gov.in
 *
 * Fetches every record a data.gov.in resource holds for a set of filters, one page at a time, as
 * [scraped politely](../docs/design.md#polite) says. The key comes from `DATA_GOV_IN_KEY`, as
 * [keys stay out](../docs/design.md#keys) says, and never reaches a file.
 *
 * Each page is kept in a cache folder as the JSON it came as, so a second run asks the site only for
 * the pages it hasn't got. A run fails when the records it got differ in number from the total the
 * site states, since a short fetch would be read as a short history.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const API = "https://api.data.gov.in/resource";

/** Records a page asks for, unless a resource's records are too wide for the API to send so many. */
const PAGE = 1000;

/** The pause between two asks, in milliseconds. */
const PAUSE = 1000;

/** A record as the API gives it, each value as it came. */
export type Record = Readonly<Partial<globalThis.Record<string, string | number | null>>>;

/** What a resource holds for a set of filters: its fields' ids in order, and its records. */
export interface Fetched {
  fields: string[];
  records: Record[];
}

interface Page {
  total: number;
  fields: string[];
  records: Record[];
}

/** The key, failing with where to set it when it's missing. */
function key(): string {
  const value = process.env.DATA_GOV_IN_KEY;
  if (value === undefined || value === "") {
    throw new Error("DATA_GOV_IN_KEY isn't set. Set it to a data.gov.in API key.");
  }
  return value;
}

/** A page's parts, failing on a body the API doesn't give for a page. */
function pageOf(body: unknown): Page {
  if (typeof body !== "object" || body === null) throw new Error("a page isn't an object");
  const { total, field, records, error } = body as globalThis.Record<string, unknown>;
  if (typeof error === "string") throw new Error(`data.gov.in refused: ${error}`);
  if (typeof total !== "number" || !Array.isArray(field) || !Array.isArray(records)) {
    throw new Error("a page has no total, field or records");
  }
  const fields = field.map((entry: unknown) => {
    const id = typeof entry === "object" && entry !== null ? (entry as { id?: unknown }).id : null;
    if (typeof id !== "string") throw new Error("a field has no id");
    return id;
  });
  return { total, fields, records: records as Record[] };
}

/** What to ask the API for, where to keep each page and how many records a page holds. */
interface Ask {
  resource: string;
  filters: Readonly<globalThis.Record<string, string>>;
  cache: string;
  size: number;
}

/** One page, from the cache when it's there, or else from the API, then kept in the cache. */
async function page({ resource, filters, cache, size }: Ask, offset: number): Promise<Page> {
  const path = join(cache, `${offset}.json`);
  if (existsSync(path)) return pageOf(JSON.parse(readFileSync(path, "utf8")));
  const url = new URL(`${API}/${resource}`);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", String(size));
  url.searchParams.set("offset", String(offset));
  for (const [name, value] of Object.entries(filters))
    url.searchParams.set(`filters[${name}]`, value);
  console.log(`asking for ${size} records from ${offset}`);
  url.searchParams.set("api-key", key());
  const response = await fetch(url);
  const text = await response.text();
  const parsed = pageOf(JSON.parse(text));
  await new Promise((resolve) => setTimeout(resolve, PAUSE));
  mkdirSync(cache, { recursive: true });
  writeFileSync(path, text);
  return parsed;
}

/** Every record a resource holds for its filters, failing when their number isn't its total. */
export async function fetchAll(
  resource: string,
  filters: Readonly<globalThis.Record<string, string>>,
  cache: string,
  size = PAGE,
): Promise<Fetched> {
  const ask: Ask = { resource, filters, cache, size };
  const first = await page(ask, 0);
  const records = [...first.records];
  while (records.length < first.total) {
    const next = await page(ask, records.length);
    if (next.records.length === 0) break;
    records.push(...next.records);
  }
  if (records.length !== first.total) {
    throw new Error(`data.gov.in gave ${records.length} records of the ${first.total} it states`);
  }
  return { fields: first.fields, records };
}
