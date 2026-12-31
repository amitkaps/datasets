/** @prose
 * # Fetching the Mughals
 *
 * Asks Wikidata for Babur and everyone descended from him through their fathers, with the years they
 * were born and died. Then it asks when each was the Mughal emperor. It writes the two snapshots that
 * [the build](make.ts) pins, and needs the network, so it runs on a laptop, as
 * [built and checked](../../docs/design.md#built-checked) says.
 *
 * Only a date exact to the year or better is asked for, since a century would read as its first
 * year. The rows are sorted, so a second fetch of the same facts writes the same bytes.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";
import { readCsv, writeCsv } from "../../pipeline/csv.ts";
import { FACTS, REIGN_FACTS, REIGNS, SERVICE, SNAPSHOT } from "./source.ts";

/** The year of a date property, where it's known to the year. */
const year = (property: string, name: string): string => `
  OPTIONAL {
    ?who p:${property}/psv:${property} [ wikibase:timeValue ?${name}Date ; wikibase:timePrecision ?${name}To ]
    FILTER(?${name}To >= 9) BIND(YEAR(?${name}Date) AS ?${name})
  }`;

/** Q797848 is Babur, P22 is a father, and Q6581072 is female. */
const FAMILY = `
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

/** Q15390704 is the Mughal emperor. A reign's day has the precision 11, and a rougher one is refused. */
const THRONE = `
SELECT ?person ?start ?end WHERE {
  ?who p:P39 ?held . ?held ps:P39 wd:Q15390704 ; pqv:P580 ?from ; pqv:P582 ?until .
  ?from wikibase:timeValue ?startDate ; wikibase:timePrecision 11 .
  ?until wikibase:timeValue ?endDate ; wikibase:timePrecision 11 .
  BIND(STRAFTER(STR(?who), "entity/") AS ?person)
  BIND(SUBSTR(STR(?startDate), 1, 10) AS ?start)
  BIND(SUBSTR(STR(?endDate), 1, 10) AS ?end)
}`;

/** Asks Wikidata a question and writes its answer, sorted. */
async function keep(query: string, facts: readonly string[], path: string): Promise<void> {
  const url = new URL(SERVICE);
  url.searchParams.set("query", query);
  const response = await fetch(url, {
    headers: { Accept: "text/csv", "User-Agent": "sparql-client/1.0" },
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`Wikidata answered ${response.status}: ${text.slice(0, 200)}`);
  const [header = [], ...rows] = readCsv(text.replaceAll("\r\n", "\n"));
  if (header.join() !== facts.join()) throw new Error(`the answer's header is ${header.join()}`);
  const sorted = rows.toSorted((a, b) => {
    const [left, right] = [JSON.stringify(a), JSON.stringify(b)];
    return left < right ? -1 : Number(left > right);
  });
  mkdirSync(dirname(path), { recursive: true });
  writeCsv(path, [...facts], sorted);
  const sum = createHash("sha256").update(readFileSync(path)).digest("hex");
  console.log(`wrote ${sorted.length} rows to ${path}, sha256 ${sum}`);
}

await keep(FAMILY, FACTS, SNAPSHOT);
await keep(THRONE, REIGN_FACTS, REIGNS);
