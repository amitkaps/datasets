/** @prose
 * # Tables, fields and parts
 *
 * What [the generator](../docs/design.md#generator) promises of any table. The same size and seed
 * give the same rows, a field never moves another's, and each field holds what its options state.
 */
import { describe, expect, test } from "vite-plus/test";
import {
  category,
  date,
  link,
  missing,
  number,
  parent,
  key,
  rise,
  type Shape,
  table,
} from "../src/index.ts";

describe("a table", () => {
  const fields = { a: number(), b: category({ levels: 4 }) };

  test("is the same for the same seed, and another for another", () => {
    expect(table(fields, { rows: 50 })).toEqual(table(fields, { rows: 50 }));
    expect(table(fields, { rows: 50, seed: 2 })).not.toEqual(table(fields, { rows: 50 }));
  });

  test("keeps its first rows' bytes, so a change to the draws is seen", () => {
    expect(table({ d: date({ step: "month" }), ...fields }, { rows: 3 })).toMatchInlineSnapshot(`
      [
        {
          "a": 74.27,
          "b": "g0",
          "d": "2024-01-01",
        },
        {
          "a": 29.21,
          "b": "g1",
          "d": "2024-02-01",
        },
        {
          "a": 35.77,
          "b": "g2",
          "d": "2024-03-01",
        },
      ]
    `);
  });

  test("keeps each field as it was when another comes or changes", () => {
    const more = table({ z: number(), ...fields }, { rows: 50 });
    expect(more.map(({ a, b }) => ({ a, b }))).toEqual(table(fields, { rows: 50 }));
  });

  test("is refused when a field reads one that isn't stated before it", () => {
    const y = number({ plus: [rise("x", 10)] });
    expect(() => table({ y, x: number() }, { rows: 5 })).toThrow("no field x is stated before");
  });

  test("is refused at a size or a seed that isn't whole", () => {
    expect(() => table(fields, { rows: 1.5 })).toThrow("whole number of rows");
    expect(() => table(fields, { rows: 5, seed: 0.5 })).toThrow("a seed is a whole number");
  });
});

describe("a field", () => {
  test.each<Shape>(["even", "flat", "peak", "two-peaks", "skewed"])(
    "of shape %s stays between its ends",
    (shape) => {
      const values = table({ v: number({ shape, from: -5, to: 5 }) }, { rows: 999 });
      expect(values.every(({ v }) => v >= -5 && v <= 5)).toBe(true);
    },
  );

  test("gives each level its share at any size", () => {
    const rows = table({ g: category({ levels: 2, share: [9, 1] }) }, { rows: 100 });
    expect(rows.filter(({ g }) => g === "g1")).toHaveLength(10);
  });

  test("leaves out as many cells as it says", () => {
    const rows = table({ v: missing(number(), 7) }, { rows: 40 });
    expect(rows.filter(({ v }) => v === null)).toHaveLength(7);
  });

  test("steps by calendar months", () => {
    const rows = table({ d: date({ start: "2023-11-01", step: "month" }) }, { rows: 3 });
    expect(rows.map(({ d }) => d)).toEqual(["2023-11-01", "2023-12-01", "2024-01-01"]);
  });

  test("names a parent among the nodes, and none for the root", () => {
    const rows = table({ n: key(), p: parent("n", 2) }, { rows: 5 });
    expect(rows.map(({ p }) => p)).toEqual([null, "n0", "n0", "n1", "n1"]);
  });

  test("refuses options that can't hold", () => {
    expect(() => category({ levels: 0 })).toThrow("one level or more");
    expect(() => category({ levels: 3, share: [1, 2] })).toThrow("2 weights don't fit 3 levels");
    expect(() => link("f", { nodes: 3, parts: 2 })).toThrow("too few");
    expect(() => number({ without: [0, 100] })).toThrow("empty band");
    expect(() => date({ start: "2024-01-31", step: "month" })).toThrow("no such day");
  });
});
