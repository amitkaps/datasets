/** @prose
 * # Fetching the Mughals
 *
 * Asks Wikidata for Babur and everyone descended from him through their fathers, with the years they
 * were born and died, and writes the snapshot that [the build](make.ts) pins. It needs the network,
 * so it runs on a laptop, as [built and checked](../../docs/design.md#built-checked) says.
 *
 * Only a date exact to the year or better is asked for, since a century would read as its first
 * year. Its rows are sorted, so a second fetch of the same facts writes the same bytes.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";
import { readCsv, writeCsv } from "../../pipeline/csv.ts";
import { FACTS, SERVICE, SNAPSHOT } from "./source.ts";

/** The year of a date property, where it's known to the year. */
const year = (property: string, name: string): string => `
  OPTIONAL {
    ?who p:${property}/psv:${property} [ wikibase:timeValue ?${name}Date ; wikibase:timePrecision ?${name}To ]
    FILTER(?${name}To >= 9) BIND(YEAR(?${name}Date) AS ?${name})
  }`;

/** Q797848 is Babur, P22 is a father, and Q6581072 is female. */
const QUERY = `
SELECT DISTINCT ?person ?name ?father ?gender ?born ?died WHERE {
  ?who wdt:P22* wd:Q797848 .
  OPTIONAL { ?who wdt:P22 ?parent }
  OPTIONAL { ?who wdt:P21 ?sex . ?sex rdfs:label ?gender . FILTER(LANG(?gender) = "en") }
  OPTIONAL { ?who rdfs:label ?en . FILTER(LANG(?en) = "en") }
  OPTIONAL { ?who rdfs:label ?mul . FILTER(LANG(?mul) = "mul") }
  BIND(COALESCE(?en, ?mul, "") AS ?name)
  BIND(STRAFTER(STR(?who), "entity/") AS ?person)
  BIND(STRAFTER(STR(?parent), "entity/") AS ?father)
  ${year("P569", "born")}
  ${year("P570", "died")}
}`;

const url = new URL(SERVICE);
url.searchParams.set("query", QUERY);
const response = await fetch(url, {
  headers: { Accept: "text/csv", "User-Agent": "sparql-client/1.0" },
});
const text = await response.text();
if (!response.ok) throw new Error(`Wikidata answered ${response.status}: ${text.slice(0, 200)}`);
const [header = [], ...rows] = readCsv(text.replaceAll("\r\n", "\n"));
if (header.join() !== FACTS.join()) throw new Error(`the answer's header is ${header.join()}`);
const sorted = rows.toSorted((a, b) => {
  const [left, right] = [JSON.stringify(a), JSON.stringify(b)];
  return left < right ? -1 : Number(left > right);
});
mkdirSync(dirname(SNAPSHOT), { recursive: true });
writeCsv(SNAPSHOT, FACTS, sorted);
const sum = createHash("sha256").update(readFileSync(SNAPSHOT)).digest("hex");
console.log(`wrote ${sorted.length} rows to ${SNAPSHOT}, sha256 ${sum}`);
