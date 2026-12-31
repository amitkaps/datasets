/** @prose
 * # mughals
 *
 * The family tree of the Mughal emperors, as [its review](../../docs/candidates.md#mughals) agreed.
 * The source is Wikidata, whose facts [fetch.ts](fetch.ts) keeps as a snapshot, and this script pins
 * it.
 *
 * It keeps the emperors, their children, and the princes who link one emperor to the next.
 * [People](people.ts) states the reigns and corrects a few names and years. The build stops on two
 * years it isn't told how to choose between, and on a life that doesn't fit its parent's or reign.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { DOUBTFUL, NAMES, REIGNS, YEARS } from "./people.ts";
import { SERVICE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "2f58550d5f1b0f9f01231025a349c75c6a24bc278d6b5b923738a47f1088021b",
  url: SERVICE,
};

const HEADER = ["person", "parent", "gender", "born", "died", "reign_start", "reign_end"];

/** Where the tree starts, and how many people it holds. */
const BABUR = "Q797848";
const PEOPLE = 82;

/** The fewest years between a father's birth and his child's. */
const GENERATION = 13;

interface Person {
  name: string;
  father: string;
  gender: string;
  born: number | "";
  died: number | "";
}

/** The one year stated for a person, or the one chosen for them. */
function yearOf(rows: readonly string[][], at: number, chosen: number | undefined): number | "" {
  if (chosen !== undefined) return chosen;
  const [year = "", ...others] = new Set(rows.map((row) => row[at] ?? ""));
  if (others.length > 0)
    throw new Error(`${rows[0]?.[1]} has the years ${year} and ${others.join()}`);
  return year === "" ? "" : Number(year);
}

/** Everyone the source states, by their id. */
function family(): Map<string, Person> {
  const [, ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const people = new Map<string, Person>();
  for (const [id, facts] of Map.groupBy(rows, ([person = ""]) => person)) {
    const [, name = "", father = "", gender = ""] = facts[0] ?? [];
    if (facts.some((row) => row[2] !== father)) throw new Error(`${name} has two fathers`);
    const chosen = YEARS.get(id);
    if (!REIGNS.has(id) && !REIGNS.has(father) && !isLink(id, rows)) continue;
    const [born, died] = [yearOf(facts, 4, chosen?.born), yearOf(facts, 5, chosen?.died)];
    people.set(id, { name: NAMES.get(id) ?? name, father, gender, born, died });
  }
  return people;
}

/** Whether a person is the father or a forefather of an emperor. */
function isLink(id: string, rows: readonly string[][]): boolean {
  return rows.some(
    ([child = "", , father]) => father === id && (REIGNS.has(child) || isLink(child, rows)),
  );
}

/** Stops on a life that doesn't fit the father's, or the reign. */
function fits(id: string, { name, born, died }: Person, father: Person | undefined): void {
  if (born !== "" && died !== "" && died < born) throw new Error(`${name} died before birth`);
  if (father !== undefined && born !== "" && father.born !== "" && father.died !== "") {
    if (born < father.born + GENERATION || born > father.died + 1) {
      throw new Error(`${name} doesn't fit ${father.name}'s life`);
    }
  }
  const reign = REIGNS.get(id);
  if (reign && (born === "" || died === "" || reign[0] < born || reign[1] > died)) {
    throw new Error(`${name}'s reign doesn't fit their life`);
  }
}

/** Writes `mughals.csv` into the folder `out`, each child after their father, the eldest first. */
export function build(out: string): void {
  const people = family();
  for (const id of DOUBTFUL) if (!people.delete(id)) throw new Error(`${id} isn't in the source`);
  const table: Value[][] = [];
  const add = (id: string, parent: Person | undefined): void => {
    const person = people.get(id);
    if (person === undefined) throw new Error(`${id} isn't in the source`);
    fits(id, person, parent);
    const { name, gender, born, died } = person;
    if (gender !== "male" && gender !== "female") throw new Error(`${name} is ${gender}`);
    const [from = "", until = ""] = REIGNS.get(id) ?? [];
    table.push([name, parent?.name ?? "", gender, born, died, from, until]);
    const children = [...people].filter(([, { father }]) => father === id);
    children.sort(
      ([, a], [, b]) => (a.born || Infinity) - (b.born || Infinity) || (a.name < b.name ? -1 : 1),
    );
    for (const [child] of children) add(child, person);
  };
  add(BABUR, undefined);
  const names = new Set(table.map(([name]) => name));
  if (table.length !== PEOPLE || names.size !== PEOPLE || people.size !== PEOPLE) {
    throw new Error(`the tree has ${table.length} people and ${names.size} names`);
  }
  writeCsv(join(out, "mughals.csv"), HEADER, table);
}
