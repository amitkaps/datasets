/** @prose
 * # city-languages
 *
 * Every Indian city or town of at least 100,000 people in Census 2011, with its most common mother
 * tongue. Beside it is each language that 5% of its people or more have as theirs, as
 * [its review](../../docs/candidates.md#city-languages) agreed. The source is the census's C-16
 * table, which [fetch.ts](fetch.ts) keeps as a snapshot, and this script pins it.
 *
 * A language is the census's group of mother tongues, so Bhojpuri and Rajasthani count as Hindi. The
 * census puts the smallest ones together as others, which isn't a language, so a city's list leaves
 * that out.
 *
 * The census counts a town apart in each district or sub-district it lies in, so its parts are
 * summed by its code. The build checks that each state's towns add up to its urban people, language
 * by language. It stops where they don't, on a name it can't clean and on two cities of one name in
 * a state.
 */
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { languageName, townName } from "./names.ts";
import { NOT_A_TOWN, SNAPSHOT, STATES } from "./states.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "64f588ebd332c0b70a3bfb1c28be6ecb0af1c64522dd7e5d9529a844b428678f",
  url: "https://api.data.gov.in/lists?filters[title]=Population%20by%20Mother%20Tongue,%202011",
};

/** The fewest people a city holds. */
const CITY = 100_000;

/** The least share of a city's people a language in its list has, in percent. */
const COMMON = 5;

/** The census's name for the languages it doesn't list. */
const OTHERS = "Others";

const HEADER = ["city", "state", "people", "language", "share", "languages"];

/** People by language. */
type Counts = Map<string, number>;

interface Town {
  city: string;
  state: string;
  counts: Counts;
}

const add = (counts: Counts, language: string, people: number): void => {
  counts.set(language, (counts.get(language) ?? 0) + people);
};

/** A count, failing on a cell that isn't a whole number. */
function count(cell: string): number {
  if (!/^\d+$/.test(cell)) throw new Error(`a count is "${cell}"`);
  return Number(cell);
}

/** A state's name by its code, which counts the states in census order from 1. */
function stateOf(code: string): string {
  const state = STATES[Number(code) - 1]?.[0];
  if (state === undefined) throw new Error(`no state has the code ${code}`);
  return state;
}

/** Each town by its code, and each state's urban people, from the snapshot's records. */
function read([header = [], ...rows]: string[][]) {
  const at = (name: string): number => {
    const index = header.indexOf(name);
    if (index < 0) throw new Error(`the source has no ${name}`);
    return index;
  };
  const [stateAt, townAt, nameAt] = [at("state_code"), at("town_code"), at("area_name")];
  const [languageAt, allAt] = [at("mother_tongue_name"), at("total___persons")];
  const urbanAt = at("urban___persons");
  const towns = new Map<string, Town>();
  const urban = new Map<string, Counts>();
  for (const row of rows) {
    const cell = (index: number): string => row[index] ?? "";
    const state = stateOf(cell(stateAt));
    const language = languageName(cell(languageAt));
    const code = cell(townAt);
    if (code === NOT_A_TOWN) {
      const counts = urban.get(state) ?? new Map<string, number>();
      urban.set(state, counts);
      add(counts, language, count(cell(urbanAt)));
    } else {
      const town = towns.get(code) ?? {
        city: townName(code, cell(nameAt)),
        state,
        counts: new Map(),
      };
      towns.set(code, town);
      add(town.counts, language, count(cell(allAt)));
    }
  }
  return { towns: [...towns.values()], urban };
}

/** Fails unless each state's towns add up to its urban people in every language. */
function checkUrban(towns: readonly Town[], urban: ReadonlyMap<string, Counts>): void {
  const summed = new Map<string, Counts>();
  for (const { state, counts } of towns) {
    const all = summed.get(state) ?? new Map<string, number>();
    summed.set(state, all);
    for (const [language, people] of counts) add(all, language, people);
  }
  for (const [state] of STATES) {
    const [stated, found] = [urban.get(state), summed.get(state)];
    if (!stated || !found) throw new Error(`${state} has no towns or no total`);
    for (const language of new Set([...stated.keys(), ...found.keys()])) {
      const [want, got] = [stated.get(language) ?? 0, found.get(language) ?? 0];
      if (want !== got) throw new Error(`${state}'s towns hold ${got} of ${want} in ${language}`);
    }
  }
}

function rowOf({ city, state, counts }: Town, people: number): Value[] {
  const shares = [...counts]
    .map(([language, speakers]) => ({ language, share: (100 * speakers) / people }))
    .toSorted((a, b) => b.share - a.share);
  const [first] = shares;
  if (first === undefined || first.language === OTHERS) throw new Error(`${city} has no language`);
  const common = shares.filter(({ language, share }) => share >= COMMON && language !== OTHERS);
  return [
    city,
    state,
    people,
    first.language,
    Math.round(first.share * 10) / 10,
    common.map(({ language }) => language).join("|"),
  ];
}

/** Writes `city-languages.csv` into the folder `out`, the largest city first. */
export function build(out: string): void {
  const { towns, urban } = read(readCsv(gunzipSync(pinned(SOURCE)).toString("utf8")));
  checkUrban(towns, urban);
  const cities = towns
    .map((town) => ({ town, people: [...town.counts.values()].reduce((a, b) => a + b, 0) }))
    .filter(({ people }) => people >= CITY)
    .toSorted((a, b) => b.people - a.people);
  const names = new Set<string>();
  for (const { town } of cities) {
    const name = `${town.city}, ${town.state}`;
    if (names.has(name) || /[()]/.test(town.city)) throw new Error(`${name} isn't one city's name`);
    names.add(name);
  }
  writeCsv(
    join(out, "city-languages.csv"),
    HEADER,
    cities.map(({ town, people }) => rowOf(town, people)),
  );
}
