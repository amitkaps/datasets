/** @prose
 * # Fields
 *
 * The kinds of field a made table holds. A number, a category and a date stand alone. The rest
 * link rows, as a tree and a network do, or change some cells of another field.
 *
 * A number and a category are drawn by equal steps and then shuffled. So the shape or the shares
 * asked for are there at any size, and not only on average.
 */
import type { Part } from "./parts.ts";
import { type Random, shares, shuffled, triangle } from "./random.ts";
import type { Column, Field, Value } from "./table.ts";

/** How a number spreads between its ends. */
export type Shape = "even" | "flat" | "peak" | "two-peaks" | "skewed";

/** How far each of two peaks stands from the middle, as a share of the half width. */
const APART = 11 / 30;
/** Each peak's own half width, which gives the two the deviation of the one peak. */
const NARROW = Math.sqrt(1 - 6 * APART * APART);

/** Where a share of each shape lies, from -1 to 1. */
const SHAPES: Record<Shape, (p: number) => number> = {
  even: (p) => 2 * p - 1,
  flat: (p) => 2 * p - 1,
  peak: (p) => triangle(p, 0, 1),
  "two-peaks": (p) =>
    p < 0.5 ? triangle(2 * p, -APART, NARROW) : triangle(2 * p - 1, APART, NARROW),
  skewed: (p) => 2 * p * p * p * p - 1,
};

/** What a number field states. */
export interface NumberOptions {
  /** Its spread, `flat` when left out. `even` puts the values at equal steps. */
  readonly shape?: Shape;
  /** The lowest value its shape reaches, 0 when left out. */
  readonly from?: number;
  /** The highest value its shape reaches, 100 when left out. */
  readonly to?: number;
  /** What values are rounded to, 0.01 when left out. */
  readonly step?: number;
  /** A band its shape leaves empty. */
  readonly without?: readonly [number, number];
  /** What is added to the shape, so the number depends on other fields. */
  readonly plus?: readonly Part[];
}

/** A value to the nearest step, with no stray digits from a step below 1. */
function rounded(value: number, step: number): number {
  const per = Math.round(1 / step);
  return step < 1 ? Math.round(value * per) / per : Math.round(value / step) * step;
}

/** A number, with a shape and what it depends on. */
export function number(options: NumberOptions = {}): Field<number> {
  const { shape = "flat", from = 0, to = 100, step = 0.01, without, plus = [] } = options;
  const at = (p: number) => from + ((SHAPES[shape](p) + 1) / 2) * (to - from);
  const empty = (v: number) => without !== undefined && v > without[0] && v < without[1];
  if (without && without[0] <= from && without[1] >= to)
    throw new Error("a number's empty band can't cover its whole range");
  return (draw) => {
    const { rows, random } = draw;
    const steps =
      shape === "even" ? Array.from({ length: rows }, (_, i) => i / rows) : shares(rows, random);
    const base = shuffled(steps, random).map(at);
    // Only the values in the band are drawn again, so the rest stay as they were.
    for (const [i, first] of base.entries()) {
      let value = first;
      while (empty(value)) value = at(random());
      base[i] = value;
    }
    const added = plus.map((part) => part(draw));
    const values = base.map((v, i) =>
      rounded(
        added.reduce((sum, part) => sum + (part[i] ?? 0), v),
        step,
      ),
    );
    return { values, codes: values };
  };
}

/** What a category field states. */
export interface CategoryOptions {
  /** How many levels it has, or their names. */
  readonly levels: number | readonly string[];
  /** What a level's name starts with, `g` when left out, so the levels are `g0` and on. */
  readonly prefix?: string;
  /** The levels' shares of the rows: equal, most in the first few, or a weight for each. */
  readonly share?: "even" | "skewed" | readonly number[];
  /** Gives the levels in turn, each for this many rows, in place of a shuffle. */
  readonly each?: number;
  /** Another category whose level this one takes, in a share of the rows. */
  readonly follows?: { readonly of: string; readonly share: number };
}

/** The level a share of the rows falls in. */
function levelAt(p: number, count: number, share: "even" | "skewed" | readonly number[]): number {
  if (share === "even") return Math.floor(p * count);
  if (share === "skewed") return Math.floor(p * p * count);
  const total = share.reduce((sum, weight) => sum + weight, 0);
  let below = 0;
  const level = share.findIndex((weight) => (below += weight / total) > p);
  return level < 0 ? count - 1 : level;
}

/** A category, with its levels and their shares. */
export function category(options: CategoryOptions): Field<string> {
  const { levels, prefix = "g", share = "even", each, follows } = options;
  const count = typeof levels === "number" ? levels : levels.length;
  if (!Number.isSafeInteger(count) || count < 1)
    throw new Error(`a category takes one level or more, not ${count}`);
  if (typeof share !== "string" && share.length !== count)
    throw new Error(`${share.length} weights don't fit ${count} levels`);
  const name = (code: number) =>
    typeof levels === "number" ? `${prefix}${code}` : (levels[code] ?? "");
  return ({ rows, random, read }) => {
    const codes =
      each === undefined
        ? shuffled(shares(rows, random), random).map((p) => levelAt(p, count, share))
        : Array.from({ length: rows }, (_, i) => Math.floor(i / each) % count);
    if (follows) {
      const others = read(follows.of).codes;
      const picks = shuffled(shares(rows, random), random);
      for (const [i, p] of picks.entries())
        if (p < follows.share) codes[i] = (others[i] ?? 0) % count;
    }
    return { values: codes.map(name), codes };
  };
}

/** What a date field states. */
export interface DateOptions {
  /** The first date, 2024-01-01 when left out. */
  readonly start?: string;
  /** What a step is, a day when left out. */
  readonly step?: "day" | "month" | "year";
  /** How many rows share a date, 1 when left out, so that many lines each have a row on it. */
  readonly each?: number;
}

/** A date in order, one step after another, as ISO text. */
export function date({
  start = "2024-01-01",
  step = "day",
  each = 1,
}: DateOptions = {}): Field<string> {
  const [year = 0, month = 1, day = 1] = start.split("-").map(Number);
  if (step !== "day" && day > 28) throw new Error(`${start} has no such day in every month`);
  const at = (i: number) =>
    step === "day"
      ? Date.UTC(year, month - 1, day + i)
      : Date.UTC(year + (step === "year" ? i : 0), month - 1 + (step === "month" ? i : 0), day);
  return ({ rows }) => {
    const codes = Array.from({ length: rows }, (_, i) => Math.floor(i / each));
    return { values: codes.map((i) => new Date(at(i)).toISOString().slice(0, 10)), codes };
  };
}

/** A name of its own for each row, like `n0`, as a table's key. */
export function key(prefix = "n"): Field<string> {
  return ({ rows }) => {
    const codes = Array.from({ length: rows }, (_, i) => i);
    return { values: codes.map((i) => `${prefix}${i}`), codes };
  };
}

/** The name of each row's parent in a tree, among the rows of a key, with none for the root. */
export function parent(of: string, children = 2): Field<string | null> {
  return ({ read }) => {
    const { values, codes } = read(of);
    const parents = codes.map((_, i) => (i === 0 ? -1 : Math.floor((i - 1) / children)));
    return {
      values: parents.map((p) => (p < 0 ? null : String(values[p]))),
      codes: parents,
    };
  };
}

/** A category that another fixes, as a district fixes its state. */
export function above(of: string, levels: number, prefix = "p"): Field<string> {
  return ({ read }) => {
    const codes = read(of).codes.map((code) => code % levels);
    return { values: codes.map((code) => `${prefix}${code}`), codes };
  };
}

/** What a link states. */
export interface LinkOptions {
  /** How many nodes there are. */
  readonly nodes: number;
  /** The share of the links that go to the first node, none when left out. */
  readonly hub?: number;
  /** How many parts the network falls into, 1 when left out. */
  readonly parts?: number;
  readonly prefix?: string;
}

/** The node each row links to, from the node another field names. Links in one part never leave it. */
export function link(
  of: string,
  { nodes, hub = 0, parts = 1, prefix = "n" }: LinkOptions,
): Field<string> {
  const size = Math.floor(nodes / parts);
  if (size < 2) throw new Error(`${nodes} nodes are too few for ${parts} parts`);
  return ({ rows, random, read }) => {
    const picks = shuffled(shares(rows, random), random);
    const codes = read(of).codes.map((from, i) => {
      if ((picks[i] ?? 1) < hub && from !== 0) return 0;
      const part = Math.min(Math.floor(from / size), parts - 1);
      const first = part * size;
      const count = part === parts - 1 ? nodes - first : size;
      const reach = 1 + ((2 * Math.floor(i / nodes)) % (count - 1));
      return first + ((from - first + reach) % count);
    });
    return { values: codes.map((code) => `${prefix}${code}`), codes };
  };
}

/** A field with some cells left empty, in rows picked at random. */
export function missing<T extends Value>(field: Field<T>, count: number): Field<T | null> {
  return (draw) => {
    const column: Column<T> = field(draw);
    const empty = pickedRows(draw.rows, count, draw.random);
    return { ...column, values: column.values.map((v, i) => (empty.has(i) ? null : v)) };
  };
}

/**
 * A field whose cells come from another in some rows picked at random. A word among numbers is one,
 * like `mixed(number(), category({ levels: ["N/A"] }), 5)`. What other fields read is unchanged.
 */
export function mixed<T extends Value, U extends Value>(
  field: Field<T>,
  other: Field<U>,
  count: number,
): Field<T | U> {
  return (draw) => {
    const column = field(draw);
    const others = other(draw).values;
    const picked = pickedRows(draw.rows, count, draw.random);
    return { ...column, values: column.values.map((v, i) => (picked.has(i) ? others[i]! : v)) };
  };
}

/** A field with a value only on a tree's leaves, the rows whose key no row names as its parent. */
export function onLeaves<T extends Value>(
  field: Field<T>,
  of: string,
  parentField: string,
): Field<T | null> {
  return (draw) => {
    const column = field(draw);
    const parents = new Set(draw.read(parentField).values);
    const keys = draw.read(of).values;
    return { ...column, values: column.values.map((v, i) => (parents.has(keys[i]!) ? null : v)) };
  };
}

function pickedRows(rows: number, count: number, random: Random): Set<number> {
  const all = Array.from({ length: rows }, (_, i) => i);
  return new Set(shuffled(all, random).slice(0, count));
}
