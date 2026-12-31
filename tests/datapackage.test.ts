/** @prose
 * # The Data Package
 *
 * How [a descriptor's statements](../pipeline/datapackage.ts) map to a Data Package's types and
 * properties, and that a field it can't type is refused rather than written as a string.
 */
import { expect, test } from "vite-plus/test";
import { dataPackage } from "../pipeline/datapackage.ts";
import { parseDescriptor } from "../pipeline/descriptor.ts";

const fieldsOf = (lines: string, csv = ""): unknown => {
  const pkg = dataPackage(parseDescriptor(`DATA\n  SOURCE x.csv\n${lines}`), csv);
  const [resource] = pkg.resources as { schema: { fields: unknown } }[];
  return resource?.schema.fields;
};

test("types a measure as a number, and a count as an integer", () => {
  expect(fieldsOf("  FIELD a is quantitative amount\n  FIELD b is quantitative count\n")).toEqual([
    { name: "a", type: "number", semantics: { family: "quantitative", meaning: "amount" } },
    { name: "b", type: "integer", semantics: { family: "quantitative", meaning: "count" } },
  ]);
});

test("maps LABEL, ABOUT and PLACEHOLDER, and keeps the rest under semantics", () => {
  expect(
    fieldsOf('  FIELD a is quantitative amount LABEL "A" ABOUT "An a." PLACEHOLDER . UNIT mm\n'),
  ).toEqual([
    {
      name: "a",
      type: "number",
      title: "A",
      description: "An a.",
      missingValues: ["", "."],
      semantics: { family: "quantitative", meaning: "amount", UNIT: ["mm"] },
    },
  ]);
});

test("types an instant as a date, a year where its values are years, and a datetime with a clock", () => {
  const types = (
    fieldsOf(
      "  FIELD a is temporal instant\n  FIELD b is temporal instant EVERY year\n  FIELD c is temporal instant DATATYPE timestamp\n",
      "a,b,c\n2020-01-01,2020,2020-01-01T10:00\n",
    ) as { type: string }[]
  ).map((field) => field.type);
  expect(types).toEqual(["date", "year", "datetime"]);
});

test("refuses a temporal meaning other than an instant", () => {
  expect(() => fieldsOf("  FIELD d is temporal duration\n")).toThrow("no Data Package type");
});

test("maps an ordinal's ORDER to its ordered categories", () => {
  expect(fieldsOf('  FIELD s is categorical ordinal\n    ORDER small, 1, "Very Big"\n')).toEqual([
    {
      name: "s",
      type: "string",
      categories: ["small", "1", "Very Big"],
      categoriesOrdered: true,
      semantics: { family: "categorical", meaning: "ordinal" },
    },
  ]);
});

test("types a list by its items, with the bar that joins them", () => {
  expect(fieldsOf("  FIELD g is categorical nominal DATATYPE list ITEMS string\n")).toEqual([
    {
      name: "g",
      type: "list",
      delimiter: "|",
      itemType: "string",
      semantics: { family: "categorical", meaning: "nominal" },
    },
  ]);
});

test("refuses a family no Data Package type stands for", () => {
  expect(() => fieldsOf("  FIELD d is mystery thing\n")).toThrow("no Data Package type");
});

test("maps the dataset's statements, and its credit to a source", () => {
  const pkg = dataPackage(
    parseDescriptor(
      'DATA\n  SOURCE x.csv\n  LABEL "X"\n  LICENSE CC0-1.0\n  CREDIT "Us" at https://example.org\n  ROLLUP a to b\n',
    ),
    "",
  );
  expect(pkg).toMatchObject({
    name: "x",
    title: "X",
    licenses: [{ name: "CC0-1.0" }],
    sources: [{ title: "Us", path: "https://example.org" }],
    semantics: { ROLLUP: ["a", "to", "b"] },
  });
});

test("maps a field's valid values, stated with in, to an enum constraint", () => {
  expect(fieldsOf("  FIELD f is categorical nominal in coin, note\n")).toEqual([
    {
      name: "f",
      type: "string",
      constraints: { enum: ["coin", "note"] },
      semantics: { family: "categorical", meaning: "nominal" },
    },
  ]);
});

test("maps a number's bounds, stated with in, to a least and a most", () => {
  expect(fieldsOf("  FIELD n is quantitative number in 1 to 100\n")).toMatchObject([
    { constraints: { minimum: 1, maximum: 100 } },
  ]);
});

test("leaves the by of a KEY out of the primary key", () => {
  const pkg = dataPackage(parseDescriptor("DATA\n  SOURCE x.csv\n  KEY a, b by year\n"), "");
  expect(pkg).toMatchObject({ resources: [{ schema: { primaryKey: ["a", "b", "year"] } }] });
});
