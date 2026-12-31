/** @prose
 * # Test pairs
 *
 * Pairs of datasets that differ in one known way, to test whether a chart shows what it should. A
 * pair is a base dataset before and after one [twist](twists.ts), with what a good chart does about
 * it. [The design](../docs/design.md#pairs) says why they come in pairs.
 *
 * A base depends only on its size and seed. So every twist of one base starts from the same rows,
 * and one picture of the base serves them all.
 */
import { type Random, seeded, shares, shuffled, triangle } from "./random.ts";
import {
  type NumberPairId,
  type NumberRow,
  numberTwists,
  PEAK,
  type SeriesPairId,
  type SeriesRow,
  seriesTwists,
  type Twist,
} from "./twists.ts";

export type { NumberPairId, NumberRow, SeriesPairId, SeriesRow } from "./twists.ts";

/** The fewest rows a pair takes, below which a shape can't be told from chance. */
export const FEWEST = 30;

/** How big a pair is, and the seed it's drawn from. */
export interface PairOptions {
  /** The rows of the base, 300 when left out. */
  readonly rows?: number;
  /** A whole number, 1 when left out. */
  readonly seed?: number;
}

/** Two datasets that differ in one known way. */
export interface Pair<Row> {
  readonly id: string;
  /** Whether a good chart shows the change, or says the same thing before and after. */
  readonly expect: "shows" | "same";
  /** What the change does to the rows. */
  readonly change: string;
  /** What a good chart does about it. */
  readonly look: string;
  readonly before: readonly Row[];
  readonly after: readonly Row[];
}

/** One peak, its rows in no order. */
function numberBase(rows: number, random: Random): NumberRow[] {
  const values = shares(rows, random).map((p) => triangle(p, PEAK.middle, PEAK.half));
  return shuffled(values, random).map((value) => ({ value: Math.round(value * 100) / 100 }));
}

/** What each day of the week adds, which sums to nothing over a week. */
const WEEK = [0, 2, 4, 4, 2, -6, -6];

/** A day after another from 2024, a Monday, with a slow rise, a weekly pattern and some noise. */
function seriesBase(rows: number, random: Random): SeriesRow[] {
  return Array.from({ length: rows }, (_, i) => {
    const value = 100 + (20 * i) / rows + (WEEK[i % 7] ?? 0) + triangle(random(), 0, 4);
    const date = new Date(Date.UTC(2024, 0, 1 + i)).toISOString().slice(0, 10);
    return { date, value: Math.round(value * 100) / 100 };
  });
}

function pairOf<Row>(
  id: string,
  twist: Twist<Row>,
  base: (rows: number, random: Random) => Row[],
  { rows = 300, seed = 1 }: PairOptions,
): Pair<Row> {
  if (!Number.isSafeInteger(rows) || rows < FEWEST)
    throw new Error(`a pair takes ${FEWEST} rows or more, as a whole number, not ${rows}`);
  if (!Number.isSafeInteger(seed)) throw new Error(`a seed is a whole number, not ${seed}`);
  const before = base(rows, seeded(seed));
  // The twist draws from its own stream, so the base's rows never depend on it.
  const after = twist.make(before, seeded(seed ^ 0x5bd1e995));
  const { expect, change, look } = twist;
  return { id, expect, change, look, before, after };
}

/** A pair of one number, each row a `value`. */
export function numberPair(id: NumberPairId, options: PairOptions = {}): Pair<NumberRow> {
  return pairOf(id, numberTwists[id], numberBase, options);
}

/** A pair of a number over time, each row a `date` and its `value`. */
export function seriesPair(id: SeriesPairId, options: PairOptions = {}): Pair<SeriesRow> {
  return pairOf(id, seriesTwists[id], seriesBase, options);
}

/** Every pair of one number, at one size and seed. */
export function numberPairs(options: PairOptions = {}): Pair<NumberRow>[] {
  return (Object.keys(numberTwists) as NumberPairId[]).map((id) => numberPair(id, options));
}

/** Every pair of a number over time, at one size and seed. */
export function seriesPairs(options: PairOptions = {}): Pair<SeriesRow>[] {
  return (Object.keys(seriesTwists) as SeriesPairId[]).map((id) => seriesPair(id, options));
}
