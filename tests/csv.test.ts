/** @prose
 * # CSV
 *
 * How [the writer](../pipeline/csv.ts) quotes and formats values, that the reader reads back what
 * it wrote, and that the reader refuses a quote out of place rather than guessing.
 */
import { describe, expect, test } from "vite-plus/test";
import { csvText, readCsv } from "../pipeline/csv.ts";

describe("csvText", () => {
  test("writes a header and rows with LF line ends and a final one", () => {
    expect(csvText(["a", "b"], [[1, "x"]])).toBe("a,b\n1,x\n");
  });

  test("quotes only a value holding a comma, a quote or a line end", () => {
    expect(csvText(["v"], [["a,b"], ['say "hi"'], ["two\nlines"], ["plain text"]])).toBe(
      'v\n"a,b"\n"say ""hi"""\n"two\nlines"\nplain text\n',
    );
  });

  test("writes a missing value empty, and a number in its shortest form", () => {
    expect(csvText(["a", "b", "c"], [[null, 0.1, 1e21]])).toBe("a,b,c\n,0.1,1e+21\n");
  });

  test("refuses a number that isn't finite", () => {
    expect(() => csvText(["a"], [[Number.NaN]])).toThrow("can't be NaN");
  });

  test("refuses a row as wide as the header isn't", () => {
    expect(() => csvText(["a", "b"], [[1]])).toThrow("row 1 has 1 values for 2 fields");
  });
});

describe("readCsv", () => {
  test("reads back what the writer wrote", () => {
    const rows = [
      ["a,b", 'say "hi"'],
      ["two\nlines", ""],
    ];
    expect(readCsv(csvText(["x", "y"], rows))).toEqual([["x", "y"], ...rows]);
  });

  test("refuses a quote inside an unquoted value", () => {
    expect(() => readCsv('ab"c\n')).toThrow("a quote out of place");
  });

  test("refuses text after a closing quote", () => {
    expect(() => readCsv('"a"b\n')).toThrow("a quote out of place");
  });

  test("refuses a quoted value that isn't closed", () => {
    expect(() => readCsv('"abc\n')).toThrow("isn't closed");
  });
});
