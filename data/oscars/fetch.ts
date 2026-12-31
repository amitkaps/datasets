/** @prose
 * # Fetching the Best Picture winners
 *
 * Asks Wikidata for each film that won Best Picture, with its ceremony, its lengths and its genres,
 * and writes the snapshot that [the build](make.ts) pins. It needs the network, so it runs on a
 * laptop, never in CI, as [built and checked](../../docs/design.md#built-checked) says.
 *
 * Wikidata moved many names to one label for every language, `mul`, with no English one beside it.
 * So each name is asked for in both, and a fetch that asks only for English finds half the winners.
 *
 * Its rows are sorted, so a second fetch of the same facts writes the same bytes.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";
import { readCsv, writeCsv } from "../../pipeline/csv.ts";
import { FACTS, SERVICE, SNAPSHOT } from "./source.ts";

/** The English label of a node, or its label for every language. */
const label = (node: string, name: string): string => `
  OPTIONAL { ${node} rdfs:label ${name}En . FILTER(LANG(${name}En) = "en") }
  OPTIONAL { ${node} rdfs:label ${name}Mul . FILTER(LANG(${name}Mul) = "mul") }
  BIND(COALESCE(${name}En, ${name}Mul) AS ${name})`;

/** Q102427 is the award for Best Picture, which its producers hold too, and Q11424 is a film. */
const QUERY = `
SELECT DISTINCT ?film ?title ?fact ?value ?unit ?rank ?cut WHERE {
  ?film wdt:P31/wdt:P279* wd:Q11424 ; p:P166 ?award .
  ?award ps:P166 wd:Q102427 .
  ${label("?film", "?title")}
  {
    ?award pq:P805 ?ceremony . ?ceremony wdt:P585 ?value . BIND("ceremony" AS ?fact)
  } UNION {
    ?film p:P2047 ?length . ?length wikibase:rank ?ranked ; psv:P2047 ?amount .
    ?amount wikibase:quantityAmount ?value ; wikibase:quantityUnit ?unitNode .
    BIND("length" AS ?fact) BIND(STRAFTER(STR(?ranked), "#") AS ?rank)
    ${label("?unitNode", "?unit")}
    OPTIONAL { ?length pq:P518|pq:P1013 ?cutNode . ${label("?cutNode", "?cut")} }
  } UNION {
    ?film wdt:P136 ?genre . BIND("genre" AS ?fact) ${label("?genre", "?value")}
  }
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
