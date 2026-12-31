/** @prose
 * # Twists
 *
 * Each twist makes one known change to a base dataset, and says what a good chart does about it, as
 * [the pairs](../docs/design.md#pairs) set out. A twist is only as good as its check, which reads
 * the rows and never a chart.
 *
 * A twist that must show has `found`, which is true of the rows after it and false of the rows
 * before. A twist that must not has `same`, which is true when the two hold the same facts.
 */
import { type Random, shares, shuffled, triangle } from "./random.ts";

/** A row of one number. */
export interface NumberRow {
  readonly value: number;
}

/** A row of a number on a day, the day an ISO date. */
export interface SeriesRow extends NumberRow {
  readonly date: string;
}

/** What every twist states, over the rows it changes. */
interface Stated<Row> {
  /** What the change does to the rows. */
  readonly change: string;
  /** What a good chart does about it. */
  readonly look: string;
  readonly make: (rows: readonly Row[], random: Random) => Row[];
}

/** A change a good chart shows. */
export interface Shows<Row> extends Stated<Row> {
  readonly expect: "shows";
  /** Whether the rows hold what the twist plants. */
  readonly found: (rows: readonly Row[]) => boolean;
}

/** A change that leaves the facts alone, so a good chart says the same thing. */
export interface Same<Row> extends Stated<Row> {
  readonly expect: "same";
  /** Whether two sets of rows hold the same facts. */
  readonly same: (before: readonly Row[], after: readonly Row[]) => boolean;
}

/** A twist of either kind. */
export type Twist<Row> = Shows<Row> | Same<Row>;

const DAY = 86_400_000;

/** The middle and half width of the one-number base's peak. */
export const PEAK = { middle: 50, half: 30 } as const;
/** The band the gap empties. */
const BAND = { from: 54, to: 62 } as const;

const round = (value: number) => Math.round(value * 100) / 100;
const mean = (values: readonly number[]) => values.reduce((sum, v) => sum + v, 0) / values.length;
const inBand = (v: number) => v > BAND.from && v < BAND.to;

function deviation(values: readonly number[]): number {
  const middle = mean(values);
  return Math.sqrt(mean(values.map((v) => (v - middle) ** 2)));
}

/** How many values lie within 3 of a point. */
const near = (rows: readonly NumberRow[], point: number) =>
  rows.filter(({ value }) => Math.abs(value - point) < 3).length;

/** Rows as sorted text, so two lists compare by what they hold and not by their order. */
const facts = (rows: readonly NumberRow[]) => rows.map((row) => JSON.stringify(row)).toSorted();

const sameFacts = (a: readonly NumberRow[], b: readonly NumberRow[]) =>
  JSON.stringify(facts(a)) === JSON.stringify(facts(b));

/** Two peaks, moved and stretched to the mean and deviation of the rows they replace. */
function twoPeaks(rows: readonly NumberRow[], random: Random): NumberRow[] {
  const drawn = shares(rows.length, random).map((p) =>
    p < 0.5 ? triangle(p * 2, 39, 14) : triangle(p * 2 - 1, 61, 14),
  );
  const old = rows.map((row) => row.value);
  const stretch = deviation(old) / deviation(drawn);
  const [from, to] = [mean(drawn), mean(old)];
  return shuffled(drawn, random).map((v) => ({ value: round(to + (v - from) * stretch) }));
}

/** A value of the base's peak that is outside the band. */
function outsideBand(random: Random): number {
  let value: number;
  do value = round(triangle(random(), PEAK.middle, PEAK.half));
  while (inBand(value));
  return value;
}

/** The ids of the pairs of one number. */
export type NumberPairId =
  | "second-peak"
  | "gap"
  | "outlier"
  | "heaped"
  | "number-shuffled"
  | "rescaled";

/** The twists of one number, by id. */
export const numberTwists: Record<NumberPairId, Twist<NumberRow>> = {
  "second-peak": {
    expect: "shows",
    change: "One peak becomes two, with the same mean and standard deviation.",
    look: "Shows two peaks. A mean with an error bar can't.",
    make: twoPeaks,
    found: (rows) =>
      near(rows, PEAK.middle) <
      Math.min(near(rows, PEAK.middle - 11), near(rows, PEAK.middle + 11)),
  },
  gap: {
    expect: "shows",
    change: `No value lies between ${BAND.from} and ${BAND.to}.`,
    look: "Shows an empty band. Wide bins or a smooth curve can fill it in.",
    make: (rows, random) =>
      rows.map((row) => (inBand(row.value) ? { value: outsideBand(random) } : row)),
    found: (rows) => !rows.some((row) => inBand(row.value)),
  },
  outlier: {
    expect: "shows",
    change: "One value moves far above the rest.",
    look: "Shows the one value, and still shows the shape of the rest.",
    make: (rows) => rows.map((row, i) => (i === 0 ? { value: 160 } : row)),
    found: (rows) => {
      const values = rows.map((row) => row.value);
      return Math.max(...values) > mean(values) + 4 * deviation(values);
    },
  },
  heaped: {
    expect: "shows",
    change: "Every value is rounded to the nearest 5, as people round when they report.",
    look: "Shows values piled on a few points. Bins 5 wide can hide it.",
    make: (rows) => rows.map((row) => ({ value: Math.round(row.value / 5) * 5 })),
    found: (rows) => rows.every((row) => row.value % 5 === 0),
  },
  "number-shuffled": {
    expect: "same",
    change: "The rows come in another order.",
    look: "Draws the same picture.",
    make: shuffled,
    same: sameFacts,
  },
  rescaled: {
    expect: "same",
    change: "Every value is 1,000 times larger, as when kilograms become grams.",
    look: "Draws the same shape, with only the axis's numbers changed.",
    make: (rows) => rows.map((row) => ({ value: Math.round(row.value * 1000) })),
    same: (before, after) =>
      sameFacts(
        before,
        after.map((row) => ({ value: row.value / 1000 })),
      ),
  },
};

/** The mean of the week of rows from an index. */
const week = (rows: readonly SeriesRow[], from: number) =>
  mean(rows.slice(from, from + 7).map((row) => row.value));

/** The ids of the pairs of a number over time. */
export type SeriesPairId = "level-shift" | "missing-days" | "spike" | "series-shuffled";

/** The twists of a number over time, by id. */
export const seriesTwists: Record<SeriesPairId, Twist<SeriesRow>> = {
  "level-shift": {
    expect: "shows",
    change: "Every value from the middle day on is 30 higher.",
    look: "Shows a step on one day. Monthly totals can make it look like a slope.",
    make: (rows) =>
      rows.map((row, i) =>
        i < Math.floor(rows.length / 2) ? row : { ...row, value: round(row.value + 30) },
      ),
    found: (rows) => {
      const middle = Math.floor(rows.length / 2);
      return week(rows, middle) - week(rows, middle - 7) > 15;
    },
  },
  "missing-days": {
    expect: "shows",
    change: "A fifth of the days, all in a row, have no rows.",
    look: "Shows that the days are missing. A line drawn straight across hides it.",
    make: (rows) =>
      rows.filter(
        (_, i) => i < Math.floor(rows.length * 0.4) || i >= Math.floor(rows.length * 0.6),
      ),
    found: (rows) =>
      rows.some((row, i) => {
        const last = rows[i - 1];
        return last !== undefined && Date.parse(row.date) - Date.parse(last.date) > DAY;
      }),
  },
  spike: {
    expect: "shows",
    change: "One day is 60 higher.",
    look: "Shows the one day. Averaging or thinning the rows can lose it.",
    make: (rows) =>
      rows.map((row, i) =>
        i === Math.floor(rows.length / 3) ? { ...row, value: round(row.value + 60) } : row,
      ),
    found: (rows) =>
      rows.some((row, i) => {
        const [last, next] = [rows[i - 1], rows[i + 1]];
        return (
          last !== undefined &&
          next !== undefined &&
          row.value - Math.max(last.value, next.value) > 30
        );
      }),
  },
  "series-shuffled": {
    expect: "same",
    change: "The rows come in another order, so the days do too.",
    look: "Draws the same line, in the order of the days.",
    make: shuffled,
    same: sameFacts,
  },
};
