/** @prose
 * # Checking a CSV
 *
 * That [the check](../pipeline/check.ts) finds each way a CSV can break the rules, so a dataset
 * that passes it passes for a reason.
 */
import { expect, test } from "vite-plus/test";
import { csvProblems } from "../pipeline/check.ts";

const bytes = (text: string): Uint8Array => new TextEncoder().encode(text);
const fields = ["a", "b"];

test("finds nothing in a CSV written to the rules", () => {
  expect(csvProblems(bytes("a,b\n1,2\n"), fields)).toEqual([]);
});

test("finds bytes that aren't UTF-8", () => {
  expect(csvProblems(new Uint8Array([0x61, 0xff, 0x0a]), fields)).toEqual(["it isn't UTF-8"]);
});

test("finds a byte order mark, CR line ends and a missing last line end", () => {
  expect(csvProblems(bytes("\uFEFFa,b\r\n1,2"), fields)).toEqual([
    "it starts with a byte order mark",
    "it has CR line ends",
    "it doesn't end with a line end",
    // The mark and the CR are read as part of the first and last field's name.
    "its header is \uFEFFa, b\r, not the fields a, b",
  ]);
});

test("finds a header that isn't the descriptor's fields", () => {
  expect(csvProblems(bytes("a,c\n1,2\n"), fields)).toEqual([
    "its header is a, c, not the fields a, b",
  ]);
});

test("finds a row that isn't as wide as the header", () => {
  expect(csvProblems(bytes("a,b\n1,2\n3\n"), fields)).toEqual(["line 3 has 1 values"]);
});

test("finds a quote out of place", () => {
  expect(csvProblems(bytes('a,b\n1,2"\n'), fields)).toEqual(["a quote out of place, at 7"]);
});
