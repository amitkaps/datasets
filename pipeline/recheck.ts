/** @prose
 * # Rechecking quotes
 *
 * Fetches the archived copy behind each quote in a dataset's `sources/evidence.csv`, and checks the
 * quote is still on it, as [compiled sources](../docs/design.md#compiled) says. `pnpm recheck phones`
 * runs it. It needs the network, so it runs by hand, never in `verify`.
 *
 * Each copy is read as its original bytes, through the archive's `id_` address, and its visible
 * text is cached in the dataset's `cache/` folder, which git leaves out. A rerun reads the cache and
 * asks the archive only for what's new. The archive limits how fast it answers, so the script asks
 * one page at a time, with a pause, and retries a refused request after a longer one.
 *
 * A quote missing from its copy and a copy that can't be fetched both fail the run. Neither is
 * passed over in silence.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { gunzipSync } from "node:zlib";
import { Parser } from "htmlparser2";
import { readCsv } from "./csv.ts";
import { DATA } from "./datasets.ts";
import { isSnapshot } from "./evidence.ts";

/** The elements whose text a reader never sees. */
const HIDDEN = new Set(["script", "style", "noscript", "template"]);

/** The waits before each retry of a refused request, in milliseconds. */
const RETRIES = [5000, 15_000, 45_000];

const PAUSE = 2000;

/** Text with each run of whitespace, no-break spaces among it, made one space. */
const squeezed = (text: string): string => text.replaceAll(/\s+/g, " ").trim();

/** A page's visible text, with scripts and styles dropped and a space where each tag was. */
export function pageText(html: string): string {
  const parts: string[] = [];
  let hidden = 0;
  const parser = new Parser(
    {
      onopentagname(name) {
        if (HIDDEN.has(name)) hidden += 1;
      },
      onclosetag(name) {
        if (HIDDEN.has(name) && hidden > 0) hidden -= 1;
      },
      ontext(text) {
        if (hidden === 0) parts.push(text);
      },
    },
    { decodeEntities: true },
  );
  parser.end(html);
  return squeezed(parts.join(" "));
}

/** Whether a quote is on a page's text, whatever its spacing. */
export function onPage(quote: string, text: string): boolean {
  return text.includes(squeezed(quote));
}

/** A capture's text, opening it as often as the archive stored it compressed. */
export function unwrapped(bytes: Buffer): string {
  let data = bytes;
  while (data[0] === 0x1f && data[1] === 0x8b) data = gunzipSync(data);
  return data.toString("utf8");
}

/** The address of a snapshot's original bytes, without the archive's own banner and links. */
const originalOf = (snapshot: string): string =>
  snapshot.replace(/^(https:\/\/web\.archive\.org\/web\/\d{14})\//, "$1id_/");

/** A snapshot's bytes, retrying a request the archive refused or dropped. */
async function fetched(url: string): Promise<Buffer> {
  for (let attempt = 0; ; attempt += 1) {
    const wait = RETRIES[attempt];
    const response = await fetch(url, { headers: { "User-Agent": "datasets-recheck" } }).catch(
      (error: unknown) => {
        if (wait === undefined) throw error;
        return undefined;
      },
    );
    if (response?.ok) return Buffer.from(await response.arrayBuffer());
    const refused = response === undefined || response.status === 429 || response.status >= 500;
    if (!refused || wait === undefined) {
      throw new Error(`${url} answered ${response?.status ?? "nothing"}`);
    }
    await sleep(wait);
  }
}

/** A snapshot's visible text, from the cache or else from the archive. */
async function textOf(snapshot: string, cache: string): Promise<string> {
  const path = join(cache, `${createHash("sha256").update(snapshot).digest("hex")}.txt`);
  if (existsSync(path)) return readFileSync(path, "utf8");
  const text = pageText(unwrapped(await fetched(originalOf(snapshot))));
  writeFileSync(path, text);
  await sleep(PAUSE);
  return text;
}

/** The problems with a dataset's quotes, one line each, empty when every quote is on its copy. */
export async function recheck(slug: string): Promise<string[]> {
  const folder = join(DATA, slug);
  const [header = [], ...rows] = readCsv(
    readFileSync(join(folder, "sources", "evidence.csv"), "utf8"),
  );
  const [quoteAt, snapshotAt] = ["quote", "snapshot"].map((name) => header.indexOf(name));
  if (quoteAt === undefined || snapshotAt === undefined || quoteAt < 0 || snapshotAt < 0) {
    throw new Error(`data/${slug}/sources/evidence.csv has no quote or snapshot column`);
  }
  const named = header.flatMap((name, i) =>
    ["quote", "page", "snapshot"].includes(name) ? [] : [i],
  );
  const cache = join(folder, "cache");
  mkdirSync(cache, { recursive: true });
  const problems: string[] = [];
  for (const row of rows) {
    const where = named.map((i) => row[i]).join(" ");
    const [quote = "", snapshot = ""] = [row[quoteAt], row[snapshotAt]];
    if (!isSnapshot(snapshot)) {
      problems.push(`${where} has no archived copy`);
      continue;
    }
    try {
      if (!onPage(quote, await textOf(snapshot, cache))) {
        problems.push(`${where}: "${quote}" isn't on ${snapshot}`);
      }
    } catch (error) {
      problems.push(`${where}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  return problems;
}

if (import.meta.main) {
  const [slug] = process.argv.slice(2);
  if (slug === undefined) throw new Error("name a dataset, as in pnpm recheck phones");
  const problems = await recheck(slug);
  for (const problem of problems) console.error(problem);
  console.log(`${problems.length} problems in data/${slug}, its cache kept in data/${slug}/cache`);
  if (problems.length > 0) process.exitCode = 1;
}
