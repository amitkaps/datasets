/** @prose
 * # Test pairs
 *
 * Every pair by its id, two tables that differ in one known way, with what a good chart does about
 * it. [The design](../../docs/design.md#pairs) says why they come in pairs. The families cover the
 * shapes a chart meets, from one number to a network.
 */
import { streamOf } from "../random.ts";
import { table } from "../table.ts";
import { byState, numberByGroup, oneCategory, twoCategories } from "./categories.ts";
import { manyColumns, network, tree } from "./links.ts";
import { oneNumber, twoNumbers } from "./numbers.ts";
import { fourLines, oneLine } from "./time.ts";
import type { Family, Rows, Twist } from "./twist.ts";

/** The name of a family. */
export type FamilyName =
  | "one number"
  | "two numbers"
  | "one category"
  | "number by group"
  | "two categories"
  | "one line"
  | "four lines"
  | "by state"
  | "tree"
  | "network"
  | "many columns";

/** The families of pairs, by name. */
export const families: Readonly<Record<FamilyName, Family>> = {
  "one number": oneNumber,
  "two numbers": twoNumbers,
  "one category": oneCategory,
  "number by group": numberByGroup,
  "two categories": twoCategories,
  "one line": oneLine,
  "four lines": fourLines,
  "by state": byState,
  tree,
  network,
  "many columns": manyColumns,
};

/** The fewest rows a pair takes, below which a shape can't be told from chance. */
export const FEWEST = 30;

/** How big a pair is, and the seed it's drawn from. */
export interface PairOptions {
  /** The rows of the base, 300 when left out. */
  readonly rows?: number;
  /** A whole number, 1 when left out. */
  readonly seed?: number;
}

/** Two tables that differ in one known way. */
export interface Pair {
  readonly id: string;
  readonly family: FamilyName;
  /** Whether a good chart shows the change, or says the same thing before and after. */
  readonly expect: "shows" | "same";
  /** What the change does to the rows. */
  readonly change: string;
  /** What a good chart does about it. */
  readonly look: string;
  readonly before: Rows;
  readonly after: Rows;
}

/** Each twist with its family, by id. */
const TWISTS = new Map<string, { name: FamilyName; family: Family; twist: Twist }>();
for (const [name, family] of Object.entries(families) as [FamilyName, Family][])
  for (const [id, twist] of Object.entries(family.twists)) {
    if (TWISTS.has(id)) throw new Error(`two pairs are named ${id}`);
    TWISTS.set(id, { name, family, twist });
  }

/** Every pair's id, or those of one family. */
export function pairIds(family?: FamilyName): string[] {
  return [...TWISTS].filter(([, { name }]) => !family || name === family).map(([id]) => id);
}

/** A pair by its id, the same rows for the same size and seed. */
export function pair(id: string, { rows = 300, seed = 1 }: PairOptions = {}): Pair {
  const held = TWISTS.get(id);
  if (!held) throw new Error(`no pair is named ${id}, only ${pairIds().join(", ")}`);
  if (rows < FEWEST) throw new Error(`a pair takes ${FEWEST} rows or more, not ${rows}`);
  const { name, family, twist } = held;
  const base = family.base(rows);
  const before = table(base, { rows, seed });
  const made = twist.fields ? table({ ...base, ...twist.fields(rows) }, { rows, seed }) : before;
  const after = twist.edit ? twist.edit(made, streamOf(seed, id)) : made;
  const { expect, change, look } = twist;
  return { id, family: name, expect, change, look, before, after };
}
