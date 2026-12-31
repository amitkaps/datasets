/** @prose
 * # Reading a descriptor
 *
 * That [the reader](../pipeline/descriptor.ts) reads the shapes visframe's samples write. Those are
 * quoted names, a statement on the `FIELD` line or on deeper lines, and a qualifier like `of state`.
 * It refuses a descriptor it can't read.
 */
import { describe, expect, test } from "vite-plus/test";
import { parseDescriptor } from "../pipeline/descriptor.ts";

const TEXT = `DATA
  SOURCE penguins.csv
  LABEL "Palmer Penguins"
  CREDIT "Palmer Station LTER" at https://example.org/penguins.json
  LICENSE CC0-1.0
  FIELD Species is categorical nominal ABOUT "Penguin species."
  FIELD "Beak Length" is quantitative amount
    ABOUT "Culmen length in millimetres."
    UNIT mm
    SUMS none
  FIELD state is geographic region of state
  KEY Species
`;

describe("parseDescriptor", () => {
  const descriptor = parseDescriptor(TEXT);

  test("reads the name and the top-level statements", () => {
    expect(descriptor.name).toBe("penguins");
    expect(descriptor.statements).toEqual({
      LABEL: ["Palmer Penguins"],
      CREDIT: ["Palmer Station LTER", "at", "https://example.org/penguins.json"],
      LICENSE: ["CC0-1.0"],
      KEY: ["Species"],
    });
  });

  test("reads a statement on the FIELD line", () => {
    expect(descriptor.fields[0]).toEqual({
      name: "Species",
      family: "categorical",
      meaning: "nominal",
      qualifier: [],
      statements: { ABOUT: ["Penguin species."] },
    });
  });

  test("reads a quoted name, and statements on deeper lines", () => {
    expect(descriptor.fields[1]).toEqual({
      name: "Beak Length",
      family: "quantitative",
      meaning: "amount",
      qualifier: [],
      statements: { ABOUT: ["Culmen length in millimetres."], UNIT: ["mm"], SUMS: ["none"] },
    });
  });

  test("reads a qualifier after the meaning", () => {
    expect(descriptor.fields[2]?.qualifier).toEqual(["of", "state"]);
  });
});

describe("parseDescriptor's words and refusals", () => {
  test("refuses a descriptor with no name", () => {
    expect(() => parseDescriptor("  LABEL x\n")).toThrow("no SOURCE line");
  });

  test("refuses a FIELD that doesn't say what it is", () => {
    expect(() => parseDescriptor("DATA\n  SOURCE x.csv\n  FIELD a categorical\n")).toThrow(
      "FIELD <name> is",
    );
  });

  test("refuses a quote that isn't closed", () => {
    expect(() => parseDescriptor('DATA\n  SOURCE x.csv\n  LABEL "open\n')).toThrow("isn't closed");
  });

  test("reads a comma as a break between values, except inside quotes", () => {
    const [field] = parseDescriptor(
      'DATA\n  SOURCE x.csv\n  FIELD a is categorical ordinal\n    ORDER S,M, "L, XL"\n',
    ).fields;
    expect(field?.statements.ORDER).toEqual(["S", "M", "L, XL"]);
  });

  test("reads a word in capitals that opens no statement as a value", () => {
    const [field] = parseDescriptor(
      "DATA\n  SOURCE x.csv\n  FIELD a is quantitative amount\n    UNIT USD\n    SUMS none\n",
    ).fields;
    expect(field?.statements).toEqual({ UNIT: ["USD"], SUMS: ["none"] });
  });
});
