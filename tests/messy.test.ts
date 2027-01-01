/** @prose
 * # Cells changed and rows summed
 *
 * What [the written forms](../src/written.ts), [the mixed cells](../src/fields.ts) and
 * [the links](../src/links.ts) promise. Each form writes the one value it's named by as its name.
 * The clean values stay within reach, since the same field unwritten gives them under one seed.
 */
import { describe, expect, test } from "vite-plus/test";
import {
  category,
  date,
  type DateForm,
  linksOf,
  missing,
  mixed,
  number,
  type NumberForm,
  product,
  recipes,
  table,
  written,
} from "../src/index.ts";

/** A number field that holds one value in every row. */
const only = (value: number) => number({ from: value, to: value });

describe("a written field", () => {
  test.each<NumberForm>([
    "1,234,567.5",
    "12,34,567.5",
    "1.234.567,5",
    "$1,234,567.50",
    "₹12,34,567.50",
  ])("writes a number as %s", (form) => {
    expect(table({ v: written(only(1_234_567.5), form) }, { rows: 1 })).toEqual([{ v: form }]);
  });

  test.each<DateForm>(["31/12/2024", "12/31/2024", "2024/12/31", "31 Dec 2024", "Dec 31, 2024"])(
    "writes a date as %s",
    (form) => {
      const field = written(date({ start: "2024-12-31" }), form);
      expect(table({ v: field }, { rows: 1 })).toEqual([{ v: form }]);
    },
  );

  test.each([
    [0, "0"],
    [999, "999"],
    [1000, "1,000"],
    [99_999, "99,999"],
    [100_000, "1,00,000"],
    [-1234.5, "-1,234.5"],
  ])("groups %s as India does", (value, text) => {
    expect(table({ v: written(only(value), "12,34,567.5") }, { rows: 1 })).toEqual([{ v: text }]);
  });

  test("takes each of its forms for an equal share of the rows", () => {
    const rows = table(
      { v: written(date(), ["31/12/2024", "31 Dec 2024", "Dec 31, 2024"]) },
      { rows: 30 },
    );
    expect(rows.filter(({ v }) => v.includes("/"))).toHaveLength(10);
    expect(rows.filter(({ v }) => v.includes(","))).toHaveLength(10);
  });

  test("keeps an empty cell empty, and the values the clean field gives", () => {
    const clean = missing(number({ to: 9000 }), 4);
    const size = { rows: 20 };
    const values = table({ v: clean }, size);
    const texts = table({ v: written(clean, "1,234,567.5") }, size);
    expect(texts.map(({ v }) => (v === null ? null : Number(v.replaceAll(",", ""))))).toEqual(
      values.map(({ v }) => v),
    );
  });

  test("refuses a date that isn't one, and no form at all", () => {
    const names = written(category({ levels: ["a"] }), "31/12/2024");
    expect(() => table({ v: names }, { rows: 1 })).toThrow("a is no date");
    expect(() => written(number(), [])).toThrow("one form or more");
  });
});

describe("a mixed field", () => {
  const word = category({ levels: ["N/A"] });

  test("takes as many cells from the other field as it says, and keeps the rest", () => {
    const clean = table({ v: number() }, { rows: 40 });
    const rows = table({ v: mixed(number(), word, 7) }, { rows: 40 });
    expect(rows.filter(({ v }) => v === "N/A")).toHaveLength(7);
    expect(rows.every(({ v }, i) => v === "N/A" || v === clean[i]?.v)).toBe(true);
  });

  test("is still read as its numbers by another field", () => {
    const rows = table(
      { a: only(3), b: mixed(only(2), word, 5), c: number({ to: 0, plus: [product("a", "b")] }) },
      { rows: 5 },
    );
    expect(rows).toEqual(Array.from({ length: 5 }, () => ({ a: 3, b: "N/A", c: 6 })));
  });
});

test("messy holds text dates and amounts, and a tenth of its scores and sizes as words", () => {
  const rows = recipes.messy(50);
  expect(rows.every(({ amount }) => /^₹\d{1,2}(,\d{2})*,\d{3}\.\d{2}$/.test(amount))).toBe(true);
  expect(rows.filter(({ score }) => score === "N/A")).toHaveLength(5);
  expect(rows.filter(({ size }) => typeof size === "string")).toHaveLength(5);
});

describe("links of rows", () => {
  const rows = [
    { from: "x", by: "m", to: "p", n: 0.1 },
    { from: "x", by: "m", to: "q", n: 0.2 },
    { from: "y", by: "m", to: "p", n: 1 },
  ];

  test("sum an amount between each stage and the next, or count the rows", () => {
    expect(linksOf(rows, ["from", "by", "to"], "n")).toEqual([
      { origin: "x", destination: "m", value: 0.3 },
      { origin: "y", destination: "m", value: 1 },
      { origin: "m", destination: "p", value: 1.1 },
      { origin: "m", destination: "q", value: 0.2 },
    ]);
    expect(linksOf(rows, ["from", "by"]).map(({ value }) => value)).toEqual([2, 1]);
  });

  test("are refused over a node in two stages, a row that stops and an amount that's no number", () => {
    expect(() => linksOf([{ a: "x", b: "x" }], ["a", "b"])).toThrow("would loop");
    expect(() => linksOf([{ a: "x", b: null }], ["a", "b"])).toThrow("a row has no b");
    expect(() => linksOf([{ a: "x", b: "y" }], ["a", "b"], "b")).toThrow("is no number");
    expect(() => linksOf(rows, ["from"])).toThrow("two stages");
  });
});
