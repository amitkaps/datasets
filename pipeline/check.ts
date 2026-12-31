/** @prose
 * # Checking a dataset
 *
 * What's wrong with a CSV or its descriptor, each as a list a test expects to be empty.
 * `csvProblems` reads the bytes, `statementProblems` the descriptor, and `valueProblems` each value
 * against what its field may hold.
 *
 * `csvProblems` checks that the bytes are written as [same bytes](../docs/design.md#same-bytes)
 * says, that the header is the descriptor's fields in order, and that every row is as wide.
 *
 * `statementProblems` holds a descriptor to [what it states](../docs/design.md#states-little), so
 * none grows a clause its meaning already implies. `valueProblems` finds a category its field
 * doesn't list, a number out of its bounds, and two rows with one key. Visframe finds the first and
 * the last too, but not a share of 140% whose field states no `in`.
 */
import { readCsv } from "./csv.ts";
import { boundsOf, categoriesOf, type Descriptor, type Field, REQUIRED } from "./descriptor.ts";

/** Each problem with a CSV's bytes, given the fields its descriptor states. */
export function csvProblems(bytes: Uint8Array, fields: readonly string[]): string[] {
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    return ["it isn't UTF-8"];
  }
  const problems: string[] = [];
  if (text.startsWith("\uFEFF")) problems.push("it starts with a byte order mark");
  if (text.includes("\r")) problems.push("it has CR line ends");
  if (!text.endsWith("\n")) problems.push("it doesn't end with a line end");
  let rows: string[][];
  try {
    rows = readCsv(text);
  } catch (error) {
    return [...problems, error instanceof Error ? error.message : String(error)];
  }
  const [header, ...body] = rows;
  if (header === undefined) return [...problems, "it's empty"];
  if (header.join("\n") !== fields.join("\n")) {
    problems.push(`its header is ${header.join(", ")}, not the fields ${fields.join(", ")}`);
  }
  for (const [index, row] of body.entries()) {
    if (row.length !== header.length) problems.push(`line ${index + 2} has ${row.length} values`);
  }
  return problems;
}

/** The most characters visframe takes in an `ABOUT`, by its rule `about-short`. */
const ABOUT_MOST = 200;

/** The most characters of a `CREDIT`, so it fits on a chart's source line. */
const CREDIT_MOST = 80;

/** The periods an `EVERY` may name. */
const PERIODS = ["year", "quarter", "month", "week", "day", "hour", "minute"];

/** Whether an `EVERY` reads as visframe takes it: `year`, or `4 years` from 2 up. */
function isStep(words: readonly string[]): boolean {
  if (words.length === 1) return PERIODS.includes(words[0] ?? "");
  const [count = "", period = ""] = words;
  const plural = PERIODS.some((one) => period === `${one}s`);
  return words.length === 2 && /^[1-9]\d*$/.test(count) && Number(count) >= 2 && plural;
}

/**
 * Why a column of years doesn't keep the step its `EVERY` states, or nothing when it does. Visframe
 * breaks a line where a step is missing, so years a table is keyed by state no `EVERY` where uneven.
 */
function stepProblem(
  { name, statements }: Field,
  values: readonly string[],
  keyed: boolean,
): string | undefined {
  const [first, period] = statements.EVERY ?? [];
  if (first !== "year" && period !== "years") return undefined;
  const stated = period === undefined ? 1 : Number(first);
  const years = [...new Set(values.filter((value) => value !== "").map(Number))].toSorted(
    (a, b) => a - b,
  );
  const gaps = new Set(years.slice(1).map((year, index) => year - (years[index] ?? year)));
  if (keyed && gaps.size > 1) return `${name} is uneven, so it states no EVERY`;
  const [step = stated] = gaps;
  const even = gaps.size <= 1 ? step : 1;
  if (even === stated) return undefined;
  return `${name} steps by ${even === 1 ? "a year or unevenly" : `${even} years`}, not as its EVERY says`;
}

function fieldProblems({ name, meaning, qualifier, statements }: Field): string[] {
  const problems: string[] = [];
  if ((statements.ABOUT?.[0]?.length ?? 0) > ABOUT_MOST) problems.push(`${name}'s ABOUT is long`);
  if (statements.DATATYPE?.[0] === "integer") {
    problems.push(`${name} states DATATYPE integer, so make it a count or a rank, or drop it`);
  }
  if (meaning === "ordinal" && !statements.ORDER) problems.push(`${name} is ordinal with no ORDER`);
  if (meaning !== "ordinal" && statements.ORDER) problems.push(`${name} has an ORDER, unordered`);
  if (statements.EVERY && meaning !== "instant")
    problems.push(`${name} has an EVERY, not an instant`);
  if (statements.EVERY && !isStep(statements.EVERY)) {
    problems.push(`${name} can't be EVERY ${statements.EVERY.join(" ")}`);
  }
  if (qualifier[0] === "in" && statements.ORDER) problems.push(`${name} lists its values twice`);
  return problems;
}

/** Each statement a descriptor lacks, or writes where its meaning says it already. */
export function statementProblems({ statements, fields }: Descriptor): string[] {
  const problems = REQUIRED.filter((head) => !(head in statements)).map((head) => `no ${head}`);
  if ((statements.ABOUT?.[0]?.length ?? 0) > ABOUT_MOST) problems.push("its ABOUT is long");
  if ((statements.CREDIT?.[0]?.length ?? 0) > CREDIT_MOST) problems.push("its CREDIT is long");
  return [...problems, ...fields.flatMap(fieldProblems)];
}

/** Why a value doesn't belong in its field, or nothing when it does. */
function misfit(value: string, field: Field, listed: readonly string[]): string | undefined {
  if (value === "") return undefined;
  if (listed.length > 0 && !listed.includes(value)) return "isn't one of its categories";
  const bounds = boundsOf(field);
  if (field.family === "quantitative" && Number.isNaN(Number(value))) return "isn't a number";
  if (bounds && (Number(value) < bounds[0] || Number(value) > bounds[1])) {
    return `is outside ${bounds[0]} to ${bounds[1]}`;
  }
  const whole = field.meaning === "count" || field.meaning === "rank";
  return whole && !Number.isInteger(Number(value)) ? "isn't whole" : undefined;
}

/** Each value that doesn't belong in its field, and each key two rows share. */
export function valueProblems(descriptor: Descriptor, csv: string): string[] {
  const { fields, statements } = descriptor;
  const [header = [], ...rows] = readCsv(csv);
  const problems = new Set<string>();
  for (const field of fields) {
    const listed = categoriesOf(field);
    const column = header.indexOf(field.name);
    for (const row of rows) {
      const why = misfit(row[column] ?? "", field, listed);
      if (why) problems.add(`${field.name}: ${row[column]} ${why}`);
    }
    const uneven = stepProblem(
      field,
      rows.map((row) => row[column] ?? ""),
      (statements.KEY ?? []).includes(field.name),
    );
    if (uneven) problems.add(uneven);
  }
  const key = (statements.KEY ?? []).filter((word) => word !== "by").map((n) => header.indexOf(n));
  const seen = new Set<string>();
  for (const row of key.length > 0 ? rows : []) {
    const cells = key.map((column) => row[column] ?? "").join(", ");
    if (seen.has(cells)) problems.add(`two rows share the key ${cells}`);
    seen.add(cells);
  }
  return [...problems];
}
