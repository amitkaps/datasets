/** @prose
 * # The recipes
 *
 * What each named table holds at the size it's asked for. A size limit is tested at the limit and
 * one past it, so a count that is off by one would test nothing.
 */
import { describe, expect, test } from "vite-plus/test";
import { recipes, type Value } from "../src/index.ts";

const distinct = (rows: readonly Readonly<Record<string, Value>>[], field: string) =>
  new Set(rows.map((row) => row[field])).size;

describe("a recipe", () => {
  test.each([
    ["spread", recipes.spread(1001), "value", 1001],
    ["levels", recipes.levels(201), "c", 201],
    ["tagged", recipes.tagged(8), "c", 8],
    ["days", recipes.days(400), "date", 400],
    ["halves", recipes.halves(50), "group", 2],
    ["grouped", recipes.grouped(50), "date", 50],
    ["flows", recipes.flows(12), "second", 12],
    ["tree", recipes.tree(9), "parent", 9],
    ["branches", recipes.branches(31), "node", 31],
    ["leaves", recipes.leaves(31), "node", 31],
    ["areas", recipes.areas(50), "area", 50],
    ["stages", recipes.stages(5), "origin", 10],
    ["states", recipes.states(28), "state", 28],
    ["nodes", recipes.nodes(17), "node", 17],
  ])("%s holds as many as it says", (_, rows, field, count) => {
    expect(distinct(rows, field)).toBe(count);
  });

  test("gaps leaves out as many as it says, of a hundred", () => {
    const rows = recipes.gaps(31);
    expect([rows.length, rows.filter((row) => row.value === null).length]).toEqual([100, 31]);
  });

  test("edges links each node twice, no pair twice and none to itself", () => {
    const rows = recipes.edges(17);
    expect(rows).toHaveLength(34);
    expect(new Set(rows.map((row) => `${row.origin} ${row.destination}`)).size).toBe(34);
    expect(rows.some((row) => row.origin === row.destination)).toBe(false);
  });

  test("skewed piles most values low", () => {
    const low = recipes.skewed(1000).filter((row) => row.value < 100);
    expect(low.length).toBeGreaterThan(500);
  });
});

describe("a recipe whose fields relate", () => {
  test("leaves holds a value on each node that is no parent, and on no other", () => {
    const rows = recipes.leaves(31);
    const parents = new Set(rows.map((row) => row.parent));
    expect(rows.every((row) => (row.value === null) === parents.has(row.node))).toBe(true);
    expect(rows.filter((row) => row.value !== null)).toHaveLength(16);
  });

  test("areas multiplies its width and its height", () => {
    for (const { width, height, area } of recipes.areas(200))
      expect(area).toBeCloseTo(width * height, 2);
  });

  test("stages passes on all that enters a middle node, at any size", () => {
    for (const n of [2, 5, 12]) {
      const rows = recipes.stages(n);
      const sum = (side: "origin" | "destination", node: string) =>
        rows.filter((row) => row[side] === node).reduce((total, row) => total + row.value, 0);
      for (let i = 0; i < n; i++) expect(sum("destination", `b${i}`)).toBe(sum("origin", `b${i}`));
    }
  });
});

describe("the wide recipe", () => {
  test("takes its rows, numbers and levels, with half of each when left out", () => {
    const [first = {}] = recipes.wide(50);
    expect(Object.values(first).filter((v) => typeof v === "number")).toHaveLength(25);
    const rows = recipes.wide(10, { rows: 2000, numbers: 6, levels: 30 });
    expect([rows.length, distinct(rows, "c0")]).toEqual([2000, 30]);
    expect(() => recipes.wide(4, { numbers: 5 })).toThrow("can't hold 5 numbers");
  });
});
