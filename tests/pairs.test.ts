/** @prose
 * # Every pair
 *
 * Holds each pair to its own check, at three sizes and twenty seeds, as
 * [the pairs](../docs/design.md#pairs) say. What a twist plants is in the rows after it and not in
 * the rows before. A twist that must not show changes the rows but not their facts.
 */
import { describe, expect, test } from "vite-plus/test";
import { FEWEST, pair, pairIds } from "../src/index.ts";
import { families } from "../src/pairs/index.ts";
import {
  deviation,
  type Family,
  mean,
  numbers,
  type Rows,
  type Twist,
} from "../src/pairs/twist.ts";

const DRAWS = [FEWEST, 300, 3000].flatMap((rows) =>
  Array.from({ length: 20 }, (_, i) => ({ rows, seed: i + 1 })),
);
const TWISTS = Object.values<Family>(families).flatMap((family) => Object.entries(family.twists));

/** What a twist's check says of a pair's two sides, `null` when it holds. */
function broken(twist: Twist, before: Rows, after: Rows): string | null {
  if (twist.expect === "same") {
    if (JSON.stringify(before) === JSON.stringify(after)) return "nothing changed";
    return twist.same(before, after) ? null : "the facts changed";
  }
  if (twist.found(before)) return "found before the twist";
  return twist.found(after) ? null : "not found after the twist";
}

test.each(TWISTS)("%s holds its check", (id, twist) => {
  const failed = DRAWS.flatMap((draw) => {
    const { before, after } = pair(id, draw);
    const why = broken(twist, before, after);
    return why ? [{ ...draw, why }] : [];
  });
  expect(failed).toEqual([]);
});

describe("a pair", () => {
  test("starts from the same rows as the rest of its family", () => {
    for (const twist of pairIds("two numbers"))
      expect(pair(twist).before).toEqual(pair("curve").before);
  });

  test("changes only the fields its twist names", () => {
    const { before, after } = pair("curve");
    const kept = (rows: Rows) => rows.map(({ group, x }) => [group, x]);
    expect(kept(after)).toEqual(kept(before));
  });

  test("keeps the mean and the deviation when a second peak comes", () => {
    const { before, after } = pair("second-peak");
    const [was, is] = [numbers(before, "value"), numbers(after, "value")];
    expect(Math.abs(mean(is) - mean(was))).toBeLessThan(0.1);
    expect(Math.abs(deviation(is) - deviation(was))).toBeLessThan(0.1);
  });

  test("is refused by a name no pair has, and at a size too small", () => {
    expect(() => pair("curves")).toThrow("no pair is named curves");
    expect(() => pair("curve", { rows: FEWEST - 1 })).toThrow("30 rows or more");
  });
});
