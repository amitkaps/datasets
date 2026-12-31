/** @prose
 * # A table from its fields
 *
 * A made table is a list of fields, a number of rows and a seed, as
 * [the generator](../docs/design.md#generator) says. Each field makes its own column, and may read
 * the fields stated before it.
 *
 * Every field draws from a stream of its own, named by the field. So adding or changing one field
 * leaves every other column as it was, which is what lets a pair differ in one thing.
 */
import { type Random, streamOf } from "./random.ts";

/** A value a cell holds, with `null` for a missing one. */
export type Value = string | number | null;

/**
 * A field's cells, and the number behind each. The number is the value of a number, the level of a
 * category and the step of a date, so a relation reads any field the same way.
 */
export interface Column<T extends Value> {
  readonly values: readonly T[];
  readonly codes: readonly number[];
}

/** What a field draws with. */
export interface Draw {
  readonly rows: number;
  readonly random: Random;
  /** A field stated before this one, by name. */
  readonly read: (name: string) => Column<Value>;
}

/** A field, as the way its column is made. */
export type Field<T extends Value = Value> = (draw: Draw) => Column<T>;

/** A table's fields by name, in the order of its columns. */
export type Fields = Readonly<Record<string, Field>>;

/** The rows some fields make. */
export type RowOf<F extends Fields> = {
  readonly [K in keyof F]: F[K] extends Field<infer T> ? T : never;
};

/** How many rows to make, and the seed they're drawn from. */
export interface Size {
  readonly rows: number;
  /** A whole number, 1 when left out. */
  readonly seed?: number;
}

/** The rows of a table with these fields, the same for the same size and seed. */
export function table<F extends Fields>(fields: F, { rows, seed = 1 }: Size): RowOf<F>[] {
  if (!Number.isSafeInteger(rows) || rows < 0)
    throw new Error(`a table takes a whole number of rows, not ${rows}`);
  if (!Number.isSafeInteger(seed)) throw new Error(`a seed is a whole number, not ${seed}`);
  const made = new Map<string, Column<Value>>();
  const read = (name: string) => {
    const column = made.get(name);
    if (!column) throw new Error(`no field ${name} is stated before the one that reads it`);
    return column;
  };
  for (const [name, field] of Object.entries(fields))
    made.set(name, field({ rows, random: streamOf(seed, name), read }));
  const columns = [...made];
  return Array.from({ length: rows }, (_, i) => {
    const row: Record<string, Value> = {};
    for (const [name, { values }] of columns) row[name] = values[i] ?? null;
    return row as RowOf<F>;
  });
}
