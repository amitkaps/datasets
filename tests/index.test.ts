/** @prose
 * # Every pair
 *
 * Holds each pair to its own check, at three sizes and twenty seeds, as
 * [the pairs](../docs/design.md#pairs) say. What a twist plants is in the rows after it and not in
 * the rows before. A twist that must not show changes the rows but not their facts.
 */
import { describe, expect, test } from "vite-plus/test";
import {
  FEWEST,
  type NumberPairId,
  numberPair,
  numberPairs,
  type SeriesPairId,
  seriesPair,
  seriesPairs,
} from "../src/index.ts";
import { numberTwists, seriesTwists, type Twist } from "../src/twists.ts";

const SIZES = [FEWEST, 300, 3000];
const DRAWS = SIZES.flatMap((rows) =>
  Array.from({ length: 20 }, (_, i) => ({ rows, seed: i + 1 })),
);

/** What a twist's check says of a pair's two sides, `null` when it holds. */
function broken<Row>(twist: Twist<Row>, before: readonly Row[], after: readonly Row[]) {
  if (twist.expect === "same")
    return twist.same(before, after) && JSON.stringify(before) !== JSON.stringify(after)
      ? null
      : "the facts changed, or nothing did";
  if (twist.found(before)) return "found before the twist";
  return twist.found(after) ? null : "not found after the twist";
}

describe("a pair of one number", () => {
  test.each(Object.entries(numberTwists))("%s holds its check", (id, twist) => {
    const failed = DRAWS.flatMap((draw) => {
      const { before, after } = numberPair(id as NumberPairId, draw);
      const why = broken(twist, before, after);
      return why ? [{ ...draw, why }] : [];
    });
    expect(failed).toEqual([]);
  });

  test("second-peak keeps the mean and the deviation", () => {
    const { before, after } = numberPair("second-peak");
    const summary = (rows: readonly { value: number }[]) => {
      const mean = rows.reduce((sum, row) => sum + row.value, 0) / rows.length;
      const spread = rows.reduce((sum, row) => sum + (row.value - mean) ** 2, 0) / rows.length;
      return [mean, Math.sqrt(spread)].map((v) => v.toFixed(1));
    };
    expect(summary(after)).toEqual(summary(before));
  });
});

describe("a pair of a number over time", () => {
  test.each(Object.entries(seriesTwists))("%s holds its check", (id, twist) => {
    const failed = DRAWS.flatMap((draw) => {
      const { before, after } = seriesPair(id as SeriesPairId, draw);
      const why = broken(twist, before, after);
      return why ? [{ ...draw, why }] : [];
    });
    expect(failed).toEqual([]);
  });
});

test("the same size and seed give the same rows, and another seed gives others", () => {
  expect(numberPairs()).toEqual(numberPairs());
  expect(seriesPairs()).toEqual(seriesPairs());
  expect(numberPair("gap", { seed: 2 }).before).not.toEqual(numberPair("gap").before);
});

test("every twist of a base starts from the same rows", () => {
  const starts = [numberPairs(), seriesPairs()].map(
    (pairs) => new Set(pairs.map((pair) => JSON.stringify(pair.before))).size,
  );
  expect(starts).toEqual([1, 1]);
});

test("a size too small or not whole is refused", () => {
  expect(() => numberPair("gap", { rows: FEWEST - 1 })).toThrow("30 rows or more");
  expect(() => seriesPair("spike", { rows: 40.5 })).toThrow("whole number");
  expect(() => seriesPair("spike", { seed: 0.5 })).toThrow("a seed is a whole number");
});
