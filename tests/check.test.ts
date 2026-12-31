/** @prose
 * # Checking a dataset
 *
 * That [the checks](../pipeline/check.ts) find each way a CSV or a descriptor can break the rules, so a dataset
 * that passes it passes for a reason.
 */
import { expect, test } from "vite-plus/test";
import { csvProblems, statementProblems, valueProblems } from "../pipeline/check.ts";
import { parseDescriptor } from "../pipeline/descriptor.ts";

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

const HEAD = `DATA
  SOURCE x.csv
  LABEL X
  ABOUT "What it is."
  CREDIT Us
  LICENSE CC0-1.0
`;

test("finds what a descriptor lacks, and what it says twice", () => {
  const problems = (lines: string) => statementProblems(parseDescriptor(`${HEAD}${lines}`));
  expect(problems("  FIELD n is quantitative count\n")).toEqual([]);
  expect(problems("  FIELD n is quantitative amount DATATYPE integer\n")).toEqual([
    "n states DATATYPE integer, so make it a count or a rank, or drop it",
  ]);
  expect(problems("  FIELD s is categorical ordinal in S, M\n")).toEqual([
    "s is ordinal with no ORDER",
  ]);
  expect(statementProblems(parseDescriptor("DATA\n  SOURCE x.csv\n"))).toEqual([
    "no LABEL",
    "no ABOUT",
    "no CREDIT",
    "no LICENSE",
  ]);
});

test("finds a value that doesn't belong in its field", () => {
  const descriptor = parseDescriptor(`${HEAD}  FIELD form is categorical nominal in coin, note
  FIELD share is quantitative fraction UNIT %
  FIELD people is quantitative count
  FIELD rank is quantitative number in 1 to 100
`);
  const problems = (row: string) =>
    valueProblems(descriptor, `form,share,people,rank\ncoin,40,3,1\n${row}\n`);
  expect(problems("note,,2,100")).toEqual([]);
  expect(problems("Coin,140,2.5,0")).toEqual([
    "form: Coin isn't one of its categories",
    "share: 140 is outside 0 to 100",
    "people: 2.5 isn't whole",
    "rank: 0 is outside 1 to 100",
  ]);
});

test("finds an EVERY that visframe refuses", () => {
  const problems = (every: string, kind = "temporal instant") =>
    statementProblems(parseDescriptor(`${HEAD}  FIELD y is ${kind} EVERY ${every}\n`)).filter(
      (one) => one.startsWith("y "),
    );
  expect(["year", "month", "4 years", "2 quarters"].flatMap((every) => problems(every))).toEqual(
    [],
  );
  for (const every of ["years", "1 years", "4 year", "4", "2.5 years", "decade"]) {
    expect(problems(every)).toEqual([`y can't be EVERY ${every}`]);
  }
  expect(problems("year", "quantitative number")).toEqual(["y has an EVERY, not an instant"]);
});

test("finds years that don't keep the step their EVERY states", () => {
  const problems = (every: string, years: readonly number[]) =>
    valueProblems(
      parseDescriptor(`${HEAD}  FIELD y is temporal instant EVERY ${every}\n`),
      `y\n${years.join("\n")}\n`,
    );
  expect(problems("4 years", [2006, 2010, 2014])).toEqual([]);
  expect(problems("year", [1983, 1988, 1994])).toEqual([]);
  const keyed = parseDescriptor(`${HEAD}  FIELD y is temporal instant EVERY year\n  KEY y\n`);
  expect(valueProblems(keyed, "y\n1983\n1988\n1994\n")).toEqual([
    "y is uneven, so it states no EVERY",
  ]);
  expect(problems("year", [2006, 2010, 2014])).toEqual([
    "y steps by 4 years, not as its EVERY says",
  ]);
  expect(problems("4 years", [2006, 2010, 2015])).toEqual([
    "y steps by a year or unevenly, not as its EVERY says",
  ]);
});

test("finds two rows that share a key", () => {
  const descriptor = parseDescriptor(
    `${HEAD}  FIELD a is categorical nominal\n  FIELD y is temporal instant EVERY year\n  KEY a by y\n`,
  );
  expect(valueProblems(descriptor, "a,y\nx,2020\nx,2021\n")).toEqual([]);
  expect(valueProblems(descriptor, "a,y\nx,2020\nx,2020\n")).toEqual([
    "two rows share the key x, 2020",
  ]);
});
