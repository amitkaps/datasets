/** @prose
 * # The Data Package
 *
 * Makes a dataset's [Data Package](https://datapackage.org/standard/data-package/) from its
 * descriptor, so tools that don't know visframe's language can read the dataset, as
 * [both descriptors](../docs/design.md#data-package) says. The `.data` file is the source, and
 * `datapackage.json` is made from it and never edited.
 *
 * A statement the standard has a property for maps to it, like `LABEL` to `title` and `KEY` to
 * `primaryKey`. Every other statement, like `UNIT`, `SUMS` or `ROLLUP`, goes under `semantics` as
 * it's written, with each field's family and meaning, so nothing in the descriptor is lost. A count
 * and a rank are integers by their meaning, as they are in visframe, so neither states a type.
 */
import { boundsOf, type Descriptor, type Field, type Statements } from "./descriptor.ts";

/** A JSON value, as the package is written. */
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** What joins a list's items in a cell, visframe's default. */
const LIST_JOIN = "|";

function typeOf(field: Field): string {
  const datatype = field.statements.DATATYPE?.[0];
  if (field.meaning === "count" || field.meaning === "rank") return "integer";
  switch (field.family) {
    case "quantitative":
      return "number";
    case "categorical":
    case "textual":
      return datatype === "list" ? "list" : "string";
    case "geographic":
    case "identifier":
      return "string";
    case "temporal":
      if (field.meaning === "instant") return instantType(field);
      throw new Error(
        `${field.name} is a temporal ${field.meaning}, which no Data Package type stands for`,
      );
    default:
      throw new Error(
        `${field.name} has a family no Data Package type stands for: ${field.family}`,
      );
  }
}

/** An instant is a date, a timestamp when it holds a clock, and a whole year where its `EVERY` counts years. */
function instantType(field: Field): string {
  if (field.statements.DATATYPE?.[0] === "timestamp") return "datetime";
  return ["year", "years"].includes(field.statements.EVERY?.at(-1) ?? "") ? "year" : "date";
}

/** The statements left once those mapped to a standard property are taken out. */
function rest(statements: Statements, mapped: readonly string[]): Record<string, Json> {
  return Object.fromEntries(Object.entries(statements).filter(([key]) => !mapped.includes(key)));
}

const text = (statements: Statements, key: string): string | undefined =>
  statements[key]?.join(" ");

function fieldOf(field: Field): Record<string, Json> {
  const { statements } = field;
  const out: Record<string, Json> = { name: field.name, type: typeOf(field) };
  const title = text(statements, "LABEL");
  const description = text(statements, "ABOUT");
  if (title !== undefined) out.title = title;
  if (description !== undefined) out.description = description;
  if (out.type === "list") {
    out.delimiter = LIST_JOIN;
    out.itemType = text(statements, "ITEMS") ?? "string";
  }
  if (statements.PLACEHOLDER) out.missingValues = ["", ...statements.PLACEHOLDER];
  if (statements.ORDER) {
    out.categories = statements.ORDER;
    out.categoriesOrdered = true;
  }
  const semantics: Record<string, Json> = { family: field.family, meaning: field.meaning };
  const [first, ...values] = field.qualifier;
  if (field.family === "categorical" && first === "in") out.constraints = { enum: values };
  else if (first === "in") {
    const [minimum = 0, maximum = 0] = boundsOf(field) ?? [];
    out.constraints = { minimum, maximum };
  } else if (field.qualifier.length > 0) semantics.qualifier = field.qualifier;
  out.semantics = {
    ...semantics,
    ...rest(statements, ["LABEL", "ABOUT", "PLACEHOLDER", "DATATYPE", "ITEMS", "ORDER"]),
  };
  return out;
}

function sourceOf(statements: Statements): Json[] {
  const [title, at, path] = statements.CREDIT ?? [];
  if (title === undefined) return [];
  return [at === "at" && path !== undefined ? { title, path } : { title }];
}

/** The Data Package for a dataset, from its descriptor. */
export function dataPackage(descriptor: Descriptor): Record<string, Json> {
  const { name, statements, fields } = descriptor;
  const schema: Record<string, Json> = { fields: fields.map(fieldOf) };
  if (statements.KEY) schema.primaryKey = statements.KEY.filter((word) => word !== "by");
  const out: Record<string, Json> = {
    $schema: "https://datapackage.org/profiles/2.0/datapackage.json",
    name,
    title: text(statements, "LABEL") ?? name,
    description: text(statements, "ABOUT") ?? "",
    licenses: (statements.LICENSE ?? []).map((licence) => ({ name: licence })),
    sources: sourceOf(statements),
    resources: [
      {
        name,
        path: `${name}.csv`,
        type: "table",
        format: "csv",
        mediatype: "text/csv",
        encoding: "utf-8",
        schema,
      },
    ],
  };
  const semantics = rest(statements, ["LABEL", "ABOUT", "LICENSE", "CREDIT", "KEY"]);
  if (Object.keys(semantics).length > 0) out.semantics = semantics;
  return out;
}

/** The text of a dataset's `datapackage.json`, from its descriptor. */
export function dataPackageText(descriptor: Descriptor): string {
  return `${JSON.stringify(dataPackage(descriptor), null, 2)}\n`;
}
