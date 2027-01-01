/** @prose
 * # Parts
 *
 * What a number adds to its shape, so it depends on the fields before it. A number over time is
 * noise plus a [`rise`](#rise) and a [`cycle`](#cycle), and a group difference is a
 * [`levels`](#levels). Parts only add, so what a number is made of can be read off its field.
 *
 * - [`rise`]{#rise}: a straight line over another field.
 * - [`bowl`]{#bowl}: a curve that is high at both ends, which has no correlation.
 * - [`cycle`]{#cycle}: a wave that repeats, like a week.
 * - [`jump`]{#jump}: a step up partway along a field.
 * - [`levels`]{#levels}: a step up from each level of a category to the next.
 * - [`level`]{#level}: one level of a category higher than the rest.
 * - [`split`]{#split}: one level pulled into two, half up and half down.
 * - [`one`]{#one}: one row higher than the rest.
 * - [`product`]{#product}: other fields multiplied, as an area is a width times a height.
 */
import type { Draw } from "./table.ts";

/** What a part adds to each row. */
export type Part = (draw: Draw) => readonly number[];

/** Which rows a rise reads as one line. */
export interface RiseOptions {
  /** A category whose levels each have a line of their own. */
  readonly within?: string;
  /** The one level of a category that rises, where the rest add nothing. */
  readonly only?: { readonly of: string; readonly level: number };
}

/** Where each code lies between the least and the greatest of its group, from 0 to 1. */
function places(codes: readonly number[], groups?: readonly number[]): number[] {
  const ends = new Map<number, [number, number]>();
  for (const [i, code] of codes.entries()) {
    const group = groups?.[i] ?? 0;
    const [low, high] = ends.get(group) ?? [code, code];
    ends.set(group, [Math.min(low, code), Math.max(high, code)]);
  }
  return codes.map((code, i) => {
    const [low, high] = ends.get(groups?.[i] ?? 0) ?? [code, code];
    return high > low ? (code - low) / (high - low) : 0;
  });
}

/** A straight line over a field, from 0 at its least to `by` at its greatest. */
export function rise(of: string, by: number, { within, only }: RiseOptions = {}): Part {
  return ({ read }) => {
    const groups = within === undefined ? undefined : read(within).codes;
    const rising = only && read(only.of).codes;
    return places(read(of).codes, groups).map((p, i) =>
      rising && rising[i] !== only.level ? 0 : p * by,
    );
  };
}

/** A curve over a field, `by` at both ends and 0 in the middle. */
export function bowl(of: string, by: number): Part {
  return ({ read }) => places(read(of).codes).map((p) => (2 * p - 1) * (2 * p - 1) * by);
}

/** A wave over a field's steps, from `-by` to `by` and back every so many steps. */
export function cycle(of: string, by: number, every = 7): Part {
  return ({ read }) =>
    read(of).codes.map((code) => (1 - 4 * Math.abs((code % every) / every - 0.5)) * by);
}

/** A step of `by` from a place along a field on, halfway when left out. */
export function jump(of: string, by: number, at = 0.5): Part {
  return ({ read }) => places(read(of).codes).map((p) => (p >= at ? by : 0));
}

/** `by` more for each level of a category than for the level before. */
export function levels(of: string, by: number): Part {
  return ({ read }) => read(of).codes.map((code) => code * by);
}

/** `by` more for one level of a category. */
export function level(of: string, which: number, by: number): Part {
  return ({ read }) => read(of).codes.map((code) => (code === which ? by : 0));
}

/** One level of a category pulled apart, its rows in turn `by` higher and `by` lower. */
export function split(of: string, which: number, by: number): Part {
  return ({ read }) => {
    let up = false;
    return read(of).codes.map((code) => {
      if (code !== which) return 0;
      up = !up;
      return up ? by : -by;
    });
  };
}

/** `by` more for one row, at a share of the way down the table, the first when left out. */
export function one(by: number, at = 0): Part {
  return ({ rows }) =>
    Array.from({ length: rows }, (_, i) => (i === Math.floor(rows * at) ? by : 0));
}

/** The product of two fields or more, which neither shows alone. */
export function product(...of: readonly [string, string, ...string[]]): Part {
  return ({ rows, read }) => {
    const columns = of.map((name) => read(name).codes);
    return Array.from({ length: rows }, (_, i) =>
      columns.reduce((so, codes) => so * (codes[i] ?? 0), 1),
    );
  };
}
