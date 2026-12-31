/** @prose
 * # Pairs of categories
 *
 * What a chart of counts, of groups and of places should show. The bases are level on purpose, with
 * groups alike, categories unrelated and states alike, so any difference seen is the twist's. The
 * kinds to count are the exception, each with fewer rows than the last, so their order shows.
 */
import { category, number } from "../fields.ts";
import { level, split } from "../parts.ts";
import { STATES } from "../recipes.ts";
import {
  deviation,
  type Family,
  groups,
  mean,
  numbers,
  renamed,
  type Rows,
  sameFacts,
  shuffle,
} from "./twist.ts";

/** How many rows each value of a field has. */
const counts = (rows: Rows, field: string) =>
  [...groups(rows, field).values()].map((held) => held.length);

/** One category, to count. */
export const oneCategory: Family = {
  base: () => ({ kind: category({ levels: 6, share: [6, 5, 4, 3, 2, 1] }) }),
  twists: {
    dominant: {
      expect: "shows",
      change: "The rarest of the six kinds comes to have half of the rows.",
      look: "Shows the one kind far ahead, and the rest still told apart.",
      fields: () => ({ kind: category({ levels: 6, share: [6, 5, 4, 3, 2, 20] }) }),
      found: (rows) => Math.max(...counts(rows, "kind")) > rows.length * 0.4,
    },
    "kinds-renamed": renamed("kind", "Draws the same counts, under the new names."),
    "kinds-shuffled": shuffle("Draws the same counts, in the same order."),
  },
};

const VALUE = { shape: "peak", from: 20, to: 80 } as const;
const GROUPS = { levels: 3 } as const;

/** A number by a category. */
export const numberByGroup: Family = {
  base: () => ({ group: category(GROUPS), value: number(VALUE) }),
  twists: {
    "one-higher": {
      expect: "shows",
      change: "One of the three groups is 30 higher.",
      look: "Shows which group is higher, and by how much.",
      fields: () => ({ value: number({ ...VALUE, plus: [level("group", 1, 30)] }) }),
      found: (rows) => {
        const means = [...groups(rows, "group").values()].map((held) =>
          mean(numbers(held, "value")),
        );
        const [most = 0, next = 0] = means.toSorted((a, b) => b - a);
        return most - next > 14;
      },
    },
    "one-splits": {
      expect: "shows",
      change: "One group pulls apart into a high half and a low half, with about the same mean.",
      look: "Shows the group in two halves. A bar or a box for each group can't.",
      fields: () => ({ value: number({ ...VALUE, plus: [split("group", 1, 40)] }) }),
      found: (rows) =>
        [...groups(rows, "group").values()].some((held) => deviation(numbers(held, "value")) > 30),
    },
    "one-tiny": {
      expect: "shows",
      change: "One group has 6 in 100 of the rows, where each had a third.",
      look: "Shows how few rows the group rests on. A bar of means makes the three look alike.",
      fields: () => ({ group: category({ ...GROUPS, share: [47, 6, 47] }) }),
      found: (rows) => Math.min(...counts(rows, "group")) < rows.length * 0.15,
    },
    "groups-renamed": renamed("group", "Draws the same groups, under the new names."),
    "groups-shuffled": shuffle("Draws the same groups, in the same order."),
  },
};

/** How many rows each pair of kinds has, none among them. */
function cells(rows: Rows): number[] {
  const seconds = [...groups(rows, "second").keys()];
  return [...groups(rows, "first").values()].flatMap((held) => {
    const by = groups(held, "second");
    return seconds.map((name) => by.get(name)?.length ?? 0);
  });
}

const FIRST = { levels: 3, prefix: "a", each: 1 } as const;
const SECOND = { levels: 3, prefix: "b", each: 3 } as const;

/** Two categories. */
export const twoCategories: Family = {
  base: () => ({ first: category(FIRST), second: category(SECOND) }),
  twists: {
    linked: {
      expect: "shows",
      change: "`second` goes with `first` in most rows, where the two were unrelated.",
      look: "Shows which pairs go together. A chart of either category alone looks the same.",
      fields: () => ({ second: category({ ...SECOND, follows: { of: "first", share: 0.8 } }) }),
      found: (rows) => {
        const most = cells(rows)
          .toSorted((a, b) => b - a)
          .slice(0, 3);
        return most.reduce((sum, count) => sum + count, 0) > rows.length * 0.6;
      },
    },
    "empty-pair": {
      expect: "shows",
      change: "One pair of kinds has no rows.",
      look: "Shows the pair as empty, and doesn't close the space it would take.",
      edit: (rows) => rows.filter((row) => row["first"] !== "a1" || row["second"] !== "b1"),
      found: (rows) => cells(rows).includes(0),
    },
    "pairs-renamed": renamed("second", "Draws the same pairs, under the new names."),
    "pairs-shuffled": shuffle("Draws the same pairs, in the same order."),
  },
};

const NAMES = { now: "Odisha", old: "Orissa" } as const;

/** A number by state, for a map. */
export const byState: Family = {
  base: () => ({ state: category({ levels: STATES, each: 1 }), value: number(VALUE) }),
  twists: {
    "state-high": {
      expect: "shows",
      change: "One state, Goa, is 90 higher than it was.",
      look: "Shows Goa, though it is small. A map shaded by value can lose it.",
      fields: () => ({
        value: number({ ...VALUE, plus: [level("state", STATES.indexOf("Goa"), 90)] }),
      }),
      found: (rows) => {
        const means = [...groups(rows, "state").values()].map((held) =>
          mean(numbers(held, "value")),
        );
        const [most = 0, next = 0] = means.toSorted((a, b) => b - a);
        return most > next * 1.3;
      },
    },
    "state-missing": {
      expect: "shows",
      change: "One state, Bihar, has no rows.",
      look: "Shows that Bihar has no data, and doesn't shade it as zero.",
      edit: (rows) => rows.filter((row) => row["state"] !== "Bihar"),
      found: (rows) => !groups(rows, "state").has("Bihar"),
    },
    "old-name": {
      expect: "same",
      change: "Odisha is written Orissa, its name until 2011.",
      look: "Draws the same map. A tool that knows only new names leaves the state blank.",
      edit: (rows) =>
        rows.map((row) => (row["state"] === NAMES.now ? { ...row, state: NAMES.old } : row)),
      same: (before, after) =>
        sameFacts(
          before,
          after.map((row) => (row["state"] === NAMES.old ? { ...row, state: NAMES.now } : row)),
        ),
    },
    "states-shuffled": shuffle("Draws the same map."),
  },
};
