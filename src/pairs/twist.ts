/** @prose
 * # What a twist is
 *
 * A family of pairs is one base table and the twists that change it, each in one known way, as
 * [the pairs](../../docs/design.md#pairs) say. A twist states another way to make some of the
 * base's fields, or edits its rows. Its check reads the rows, never a chart.
 *
 * This file also holds what the families share. Those are the readings a check takes of a column,
 * and the twists that fit any table, like a shuffle.
 */
import { type Random, shuffled } from "../random.ts";
import type { Fields, Value } from "../table.ts";

/** A row of a pair, by its fields' names. */
export type Row = Readonly<Record<string, Value>>;
/** A pair's rows, before or after its twist. */
export type Rows = readonly Row[];

/** What every twist states. */
interface Stated {
  /** What the change does to the rows. */
  readonly change: string;
  /** What a good chart does about it. */
  readonly look: string;
  /** The base's fields it makes another way, for a number of rows. */
  readonly fields?: (rows: number) => Fields;
  /** What it does to the rows once they're made. */
  readonly edit?: (rows: Rows, random: Random) => Rows;
}

/** A change a good chart shows. `found` says whether some rows hold what the twist plants. */
export interface Shows extends Stated {
  readonly expect: "shows";
  readonly found: (rows: Rows) => boolean;
}

/** A change that leaves the facts alone. `same` says whether two sets of rows hold the same ones. */
export interface Same extends Stated {
  readonly expect: "same";
  readonly same: (before: Rows, after: Rows) => boolean;
}

/** A twist of either kind. */
export type Twist = Shows | Same;

/** A base table, for a number of rows, and its twists by id. */
export interface Family {
  readonly base: (rows: number) => Fields;
  readonly twists: Readonly<Record<string, Twist>>;
}

/** A field's numbers, without its empty cells. */
export const numbers = (rows: Rows, field: string): number[] =>
  rows.map((row) => row[field]).filter((v) => typeof v === "number");

/** The rows under each value of a field. */
export function groups(rows: Rows, field: string): Map<string, Rows> {
  const out = new Map<string, Row[]>();
  for (const row of rows) {
    const name = String(row[field]);
    const held = out.get(name);
    if (held) held.push(row);
    else out.set(name, [row]);
  }
  return out;
}

/** The mean of some numbers. */
export const mean = (values: readonly number[]): number =>
  values.reduce((sum, v) => sum + v, 0) / values.length;

/** The standard deviation of some numbers. */
export function deviation(values: readonly number[]): number {
  const middle = mean(values);
  return Math.sqrt(mean(values.map((v) => (v - middle) * (v - middle))));
}

/** Pearson's correlation of two fields. */
export function correlation(rows: Rows, x: string, y: string): number {
  const [xs, ys] = [numbers(rows, x), numbers(rows, y)];
  const [mx, my] = [mean(xs), mean(ys)];
  const together = mean(xs.map((v, i) => (v - mx) * ((ys[i] ?? my) - my)));
  return together / (deviation(xs) * deviation(ys));
}

/** Rows as sorted text, each with its fields in order, so neither order counts. */
const facts = (rows: Rows): string =>
  JSON.stringify(
    rows
      .map((row) =>
        JSON.stringify(Object.entries(row).toSorted(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))),
      )
      .toSorted(),
  );

/** Whether two tables hold the same rows, in any order of rows or columns. */
export const sameFacts = (before: Rows, after: Rows): boolean => facts(before) === facts(after);

/** The rows in another order, which changes nothing they say. */
export const shuffle = (look: string): Same => ({
  expect: "same",
  change: "The rows come in another order.",
  look,
  edit: shuffled,
  same: sameFacts,
});

/** A category's levels under other names, in the other order by letter. */
export const renamed = (field: string, look: string): Same => ({
  expect: "same",
  change: `Each \`${field}\` has another name, and the names sort the other way.`,
  look,
  edit: (rows) => {
    const names = [...groups(rows, field).keys()].toSorted();
    const others = new Map(names.map((name, i) => [name, `k${names.length - 1 - i}`]));
    return rows.map((row) => ({ ...row, [field]: others.get(String(row[field])) ?? null }));
  },
  same: (before, after) => {
    const forth = new Map<Value | undefined, Value | undefined>();
    for (const [i, row] of before.entries()) forth.set(row[field], after[i]?.[field]);
    const back = before.map((row) => ({ ...row, [field]: forth.get(row[field]) ?? null }));
    return new Set(forth.values()).size === forth.size && sameFacts(back, after);
  },
});
