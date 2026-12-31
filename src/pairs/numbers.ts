/** @prose
 * # Pairs of numbers
 *
 * What a chart of one number, or of two, should show. The base of one number is a single peak. The
 * base of two is a rising cloud, whose three groups lie one after another along it.
 *
 * Most of these keep a summary as it was while the shape changes, as Anscombe's quartet does. So a
 * chart that draws only the summary fails them.
 */
import { category, number } from "../fields.ts";
import { bowl, levels, one, rise } from "../parts.ts";
import {
  correlation,
  deviation,
  type Family,
  groups,
  mean,
  numbers,
  type Row,
  type Rows,
  sameFacts,
  shuffle,
} from "./twist.ts";

const PEAK = { shape: "peak", from: 20, to: 80 } as const;
/** The band the gap empties. */
const BAND = [54, 62] as const;

/** How many values lie within 3 of a point. */
const near = (rows: Rows, point: number) =>
  numbers(rows, "value").filter((v) => Math.abs(v - point) < 3).length;

/** One number. */
export const oneNumber: Family = {
  base: () => ({ value: number(PEAK) }),
  twists: {
    "second-peak": {
      expect: "shows",
      change: "One peak becomes two, with the same mean and standard deviation.",
      look: "Shows two peaks. A mean with an error bar can't.",
      fields: () => ({ value: number({ ...PEAK, shape: "two-peaks" }) }),
      found: (rows) => near(rows, 50) < Math.min(near(rows, 39), near(rows, 61)),
    },
    gap: {
      expect: "shows",
      change: `No value lies between ${BAND[0]} and ${BAND[1]}.`,
      look: "Shows an empty band. Wide bins or a smooth curve can fill it in.",
      fields: () => ({ value: number({ ...PEAK, without: BAND }) }),
      found: (rows) => !numbers(rows, "value").some((v) => v > BAND[0] && v < BAND[1]),
    },
    outlier: {
      expect: "shows",
      change: "One value is far above the rest.",
      look: "Shows the one value, and still shows the shape of the rest.",
      fields: () => ({ value: number({ ...PEAK, plus: [one(120)] }) }),
      found: (rows) => {
        const values = numbers(rows, "value");
        const middle = mean(values);
        const far = middle + 4 * deviation(values);
        return values.some((v) => v > far);
      },
    },
    heaped: {
      expect: "shows",
      change: "Every value is rounded to the nearest 5, as people round when they report.",
      look: "Shows values piled on a few points. Bins 5 wide can hide it.",
      fields: () => ({ value: number({ ...PEAK, step: 5 }) }),
      found: (rows) => numbers(rows, "value").every((v) => v % 5 === 0),
    },
    "number-shuffled": shuffle("Draws the same picture."),
    rescaled: {
      expect: "same",
      change: "Every value is 1,000 times larger, as when kilograms become grams.",
      look: "Draws the same shape, with only the axis's numbers changed.",
      edit: (rows) => rows.map((row) => ({ value: Math.round(Number(row["value"]) * 1000) })),
      same: (before, after) =>
        sameFacts(
          before,
          after.map((row) => ({ value: Number(row["value"]) / 1000 })),
        ),
    },
  },
};

const NOISE = { shape: "peak", from: -10, to: 10 } as const;
/** The point a third of the rows pile on. */
const PILE = { x: 45, y: 30 } as const;

/** How many rows share the commonest point. */
function pile(rows: Rows): number {
  const points = groups(
    rows.map((row) => ({ point: `${row["x"]} ${row["y"]}` })),
    "point",
  );
  return [...points.values()].reduce((most, held) => Math.max(most, held.length), 0);
}

/** Whether a row stands more than 4 deviations off the straight line through them all. */
function strays(rows: Rows): boolean {
  const [xs, ys] = [numbers(rows, "x"), numbers(rows, "y")];
  const [mx, my] = [mean(xs), mean(ys)];
  const slope = (correlation(rows, "x", "y") * deviation(ys)) / deviation(xs);
  const off = ys.map((y, i) => y - my - slope * ((xs[i] ?? mx) - mx));
  const far = 4 * deviation(off);
  return off.some((v) => Math.abs(v) > far);
}

/** Two numbers, with a group. */
export const twoNumbers: Family = {
  base: () => ({
    group: category({ levels: 3 }),
    x: number({ to: 30, plus: [levels("group", 30)] }),
    y: number({ ...NOISE, plus: [rise("x", 60)] }),
  }),
  twists: {
    curve: {
      expect: "shows",
      change: "The rising line becomes a bowl, high at both ends, with almost no correlation.",
      look: "Shows the bowl. A straight trend line, or a correlation, says there is nothing.",
      fields: () => ({ y: number({ ...NOISE, plus: [bowl("x", 60)] }) }),
      found: (rows) => {
        const middle = mean(numbers(rows, "x"));
        const bent = rows.map((row) => ({ ...row, x: Math.abs(Number(row["x"]) - middle) }));
        return Math.abs(correlation(rows, "x", "y")) < 0.4 && correlation(bent, "x", "y") > 0.7;
      },
    },
    "reversed-groups": {
      expect: "shows",
      change: "`y` still rises with `x` over all the rows, and falls within each group.",
      look: "Shows the groups, by colour or in panels, so the fall in each can be seen.",
      fields: () => ({
        y: number({ ...NOISE, plus: [levels("group", 30), rise("x", -25, { within: "group" })] }),
      }),
      found: (rows) =>
        correlation(rows, "x", "y") > 0.4 &&
        [...groups(rows, "group").values()].every((held) => correlation(held, "x", "y") < -0.4),
    },
    pile: {
      expect: "shows",
      change: "A third of the rows lie on one point.",
      look: "Shows that the point holds many rows, by its size, its count or a jitter.",
      edit: (rows) =>
        rows.map((row, i): Row => (i < Math.floor(rows.length / 3) ? { ...row, ...PILE } : row)),
      found: (rows) => pile(rows) >= rows.length / 4,
    },
    "off-trend": {
      expect: "shows",
      change: "One row is far off the trend, though its `x` and its `y` are each ordinary.",
      look: "Shows the one row. A chart of either number alone can't.",
      edit: (rows) => rows.map((row, i): Row => (i === 0 ? { ...row, x: 12, y: 58 } : row)),
      found: strays,
    },
    "points-shuffled": shuffle("Draws the same picture, with the same dots on top of others."),
  },
};
