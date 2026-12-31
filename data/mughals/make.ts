/** @prose
 * # mughals
 *
 * The family tree of the Mughal emperors, as [its review](../../docs/candidates.md#mughals) agreed.
 * The source is Wikidata, whose facts [fetch.ts](fetch.ts) keeps as a snapshot, and this script pins
 * it.
 *
 * It keeps the emperors, their children, and the princes who link one emperor to the next.
 * [People](people.ts) corrects a few names and years. The build stops on two years it isn't told how
 * to choose between, and on a life that doesn't fit its parent's or reign.
 *
 * Wikidata's service gives every day in today's calendar, even for years before it. So a day before
 * the calendar changed in 1582 is turned back to the one people used, as histories do.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { DOUBTFUL, NAMES, YEARS } from "./people.ts";
import { REIGNS, SERVICE, SNAPSHOT } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "2f58550d5f1b0f9f01231025a349c75c6a24bc278d6b5b923738a47f1088021b",
  url: SERVICE,
};

const THRONE: Pin = {
  path: REIGNS,
  sha256: "04ee57a460a293acd39595eade950a0f4e3b10e11a59b8da39adf4411a5f5ed9",
  url: SERVICE,
};

const HEADER = ["person", "parent", "gender", "born", "died", "reign_start", "reign_end"];

/** Where the tree starts, and how many people it holds. */
const BABUR = "Q797848";
const PEOPLE = 85;
const EMPERORS = 20;

/** The first day of today's calendar, and how many days the old one was behind it in the 1500s. */
const REFORM = "1582-10-15";
const BEHIND = 10;
const DAY = 86_400_000;

/** The fewest years between a father's birth and his child's. */
const GENERATION = 13;

interface Reign {
  start: string;
  end: string;
}

interface Person {
  name: string;
  father: string;
  gender: string;
  born: number | "";
  died: number | "";
}

/** A day in the calendar people used on it. */
function dayThen(day: string): string {
  if (day >= REFORM) return day;
  return new Date(Date.parse(day) - BEHIND * DAY).toISOString().slice(0, 10);
}

/** Each emperor's reign by their id, from the first day they held the throne to the last. */
function reigns(): Map<string, Reign> {
  const [, ...rows] = readCsv(pinned(THRONE).toString("utf8"));
  const held = new Map<string, Reign>();
  for (const [person = "", from = "", until = ""] of rows) {
    const [start, end] = [dayThen(from), dayThen(until)];
    const before = held.get(person);
    if (end <= start || (before && before.end > start)) throw new Error(`${person} reigns twice`);
    held.set(person, { start: before?.start ?? start, end });
  }
  if (held.size !== EMPERORS) throw new Error(`the source has ${held.size} emperors`);
  return held;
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
function family(throne: ReadonlyMap<string, Reign>): Map<string, Person> {
  const [, ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const people = new Map<string, Person>();
  for (const [id, facts] of Map.groupBy(rows, ([person = ""]) => person)) {
    const [, name = "", father = "", gender = ""] = facts[0] ?? [];
    if (facts.some((row) => row[2] !== father)) throw new Error(`${name} has two fathers`);
    const chosen = YEARS.get(id);
    if (!throne.has(id) && !throne.has(father) && !isLink(id, rows, throne)) continue;
    const [born, died] = [yearOf(facts, 4, chosen?.born), yearOf(facts, 5, chosen?.died)];
    people.set(id, { name: NAMES.get(id) ?? name, father, gender, born, died });
  }
  return people;
}

/** Whether a person is the father or a forefather of an emperor. */
function isLink(
  id: string,
  rows: readonly string[][],
  throne: ReadonlyMap<string, Reign>,
): boolean {
  return rows.some(
    ([child = "", , father]) => father === id && (throne.has(child) || isLink(child, rows, throne)),
  );
}

/** Stops on a life that doesn't fit the father's, or the reign. */
function fits(
  { name, born, died }: Person,
  father: Person | undefined,
  reign: Reign | undefined,
): void {
  if (born !== "" && died !== "" && died < born) throw new Error(`${name} died before birth`);
  if (father !== undefined && born !== "" && father.born !== "" && father.died !== "") {
    if (born < father.born + GENERATION || born > father.died + 1) {
      throw new Error(`${name} doesn't fit ${father.name}'s life`);
    }
  }
  if (reign === undefined) return;
  const [from, until] = [Number(reign.start.slice(0, 4)), Number(reign.end.slice(0, 4))];
  if (born === "" || died === "" || from < born || until > died) {
    throw new Error(`${name}'s reign doesn't fit their life`);
  }
}

/** Writes `mughals.csv` into the folder `out`, each child after their father, the eldest first. */
export function build(out: string): void {
  const throne = reigns();
  const people = family(throne);
  for (const id of DOUBTFUL) if (!people.delete(id)) throw new Error(`${id} isn't in the source`);
  const table: Value[][] = [];
  const add = (id: string, parent: Person | undefined): void => {
    const person = people.get(id);
    if (person === undefined) throw new Error(`${id} isn't in the source`);
    const reign = throne.get(id);
    fits(person, parent, reign);
    const { name, gender, born, died } = person;
    if (gender !== "male" && gender !== "female") throw new Error(`${name} is ${gender}`);
    table.push([
      name,
      parent?.name ?? "",
      gender,
      born,
      died,
      reign?.start ?? "",
      reign?.end ?? "",
    ]);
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
