/** @prose
 * # Pairs over time
 *
 * What a chart of a number over time should show, for one line and for four. The base is a slow
 * rise with a weekly wave and some noise, so a change has to stand out from an ordinary week.
 */
import { category, date, number } from "../fields.ts";
import { cycle, jump, levels, one, type Part, rise } from "../parts.ts";
import { type Family, groups, mean, numbers, type Rows, shuffle } from "./twist.ts";

const DAY = 86_400_000;
const day = (rows: Rows, i: number) => Date.parse(String(rows[i]?.["date"])) / DAY;

/** The base's value over time, with what a twist adds. */
const value = (...more: Part[]) =>
  number({
    shape: "peak",
    from: 96,
    to: 104,
    plus: [rise("date", 20), cycle("date", 6), ...more],
  });

/** The mean of the week of rows from an index. */
const week = (rows: Rows, from: number) => mean(numbers(rows.slice(from, from + 7), "value"));

/** One number over time. */
export const oneLine: Family = {
  base: () => ({ date: date(), value: value() }),
  twists: {
    "level-shift": {
      expect: "shows",
      change: "Every value from the middle day on is 30 higher.",
      look: "Shows a step on one day. Monthly totals can make it look like a slope.",
      fields: () => ({ value: value(jump("date", 30)) }),
      found: (rows) => {
        const middle = Math.floor(rows.length / 2);
        return week(rows, middle) - week(rows, middle - 7) > 15;
      },
    },
    "missing-days": {
      expect: "shows",
      change: "A fifth of the days, all in a row, have no rows.",
      look: "Shows that the days are missing. A line drawn straight across hides it.",
      edit: (rows) => rows.filter((_, i) => i < rows.length * 0.4 || i >= rows.length * 0.6),
      found: (rows) => rows.some((_, i) => i > 0 && day(rows, i) - day(rows, i - 1) > 1),
    },
    spike: {
      expect: "shows",
      change: "One day is 60 higher.",
      look: "Shows the one day. Averaging or thinning the rows can lose it.",
      fields: () => ({ value: value(one(60, 1 / 3)) }),
      found: (rows) => {
        const values = numbers(rows, "value");
        return values.some(
          (v, i) => v - Math.max(values[i - 1] ?? Infinity, values[i + 1] ?? Infinity) > 30,
        );
      },
    },
    "line-shuffled": shuffle("Draws the same line, in the order of the days."),
  },
};

/** The line the twists change, of the four. */
const LINE = { of: "line", level: 2 } as const;
/** Keeps the lines from lying on one another, so the end of one can be seen. */
const APART = levels("line", 25);

/** How far each line climbs from its first row to its last. */
const climbs = (rows: Rows) =>
  [...groups(rows, "line").values()].map((held) => {
    const values = numbers(held, "value");
    return (values.at(-1) ?? 0) - (values[0] ?? 0);
  });

/** Four numbers over the same days. */
export const fourLines: Family = {
  base: () => ({
    date: date({ each: 4 }),
    line: category({ levels: 4, prefix: "line-", each: 1 }),
    value: value(APART),
  }),
  twists: {
    "one-climbs": {
      expect: "shows",
      change: "One of the four lines climbs 60 more than the rest.",
      look: "Shows which line leaves the others. A total or a mean of the four hides it.",
      fields: () => ({ value: value(APART, rise("date", 60, { only: LINE })) }),
      found: (rows) => {
        const [most = 0, next = 0] = climbs(rows).toSorted((a, b) => b - a);
        return most - next > 30;
      },
    },
    "one-stops": {
      expect: "shows",
      change: "One of the four lines has no rows after the middle day.",
      look: "Shows the line end. A stack or a total shows a fall that never happened.",
      edit: (rows) =>
        rows.filter(
          (row, i) => row[LINE.of] !== `line-${LINE.level}` || i < Math.floor(rows.length / 2),
        ),
      found: (rows) => {
        const ends = [...groups(rows, "line").values()].map((held) => day(held, held.length - 1));
        return Math.max(...ends) - Math.min(...ends) > 1;
      },
    },
    "lines-shuffled": shuffle("Draws the same four lines, each in the order of the days."),
  },
};
