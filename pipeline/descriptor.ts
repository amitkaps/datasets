/** @prose
 * # Reading a descriptor
 *
 * Reads a `.data` descriptor into its dataset's statements and fields, as
 * [the descriptor](../docs/design.md#descriptor) says. It reads the subset of visframe's `DATA`
 * language that a Data Package needs, and keeps every other statement as it's written. The full
 * meaning of each statement is visframe's to parse.
 *
 * A line splits into words at spaces and commas, where a quoted word keeps both and is never a keyword.
 * A keyword opens a statement, and the words after it are its arguments. The keywords are a closed
 * list, since a unit like `USD` or a grade like `IF` is written in capitals too. The dataset's name
 * is its `SOURCE` file's, as the `DATA` line names nothing in visframe. A `FIELD` line
 * names its field, then `is`, its family and its meaning, then any qualifier, like `of state`, before
 * its first statement. A deeper line under a field adds statements to it.
 */
import { readFileSync } from "node:fs";

/** One word of a line, and whether it was quoted. */
interface Word {
  text: string;
  quoted: boolean;
}

/** A statement's keyword and its arguments, like `UNIT` and `["mm"]`. */
export type Statements = Record<string, string[]>;

/** A field: its name, family, meaning, the words qualifying the meaning, and its statements. */
export interface Field {
  name: string;
  family: string;
  meaning: string;
  qualifier: string[];
  statements: Statements;
}

/** A descriptor: the dataset's name, its top-level statements and its fields in order. */
export interface Descriptor {
  name: string;
  statements: Statements;
  fields: Field[];
}

/** The statements every descriptor makes, besides its name. */
export const REQUIRED = ["LABEL", "ABOUT", "CREDIT", "LICENSE"] as const;

function words(line: string, where: string): Word[] {
  const found: Word[] = [];
  const pattern = /"((?:[^"\\]|\\.)*)"|([^\s,]+)/g;
  for (const match of line.matchAll(pattern)) {
    const [, quoted, bare] = match;
    if (quoted !== undefined) found.push({ text: quoted.replaceAll('\\"', '"'), quoted: true });
    else if (bare?.includes('"')) throw new Error(`${where}: a quote isn't closed`);
    else if (bare !== undefined) found.push({ text: bare, quoted: false });
  }
  return found;
}

/** The words that open a statement of a field, as visframe's grammar lists them. */
const KEYWORDS: ReadonlySet<string> = new Set([
  "LABEL",
  "ABOUT",
  "DATATYPE",
  "ITEMS",
  "ZONE",
  "ORDER",
  "SEPARATOR",
  "UNIT",
  "GRAIN",
  "WEIGHT",
  "TARGET",
  "SUMS",
  "MID",
  "CYCLIC",
  "ABSENCE",
  "PLACEHOLDER",
  "REFERENCES",
  "PRECISION",
  "NAMES",
  "COLOR",
  "PART",
  "SIGNED",
  "NUMERATOR",
  "COMPARES",
  "INDEX",
  "TAKES",
  "BELOW",
  "SAME",
]);

const isKeyword = (word: Word): boolean => !word.quoted && KEYWORDS.has(word.text);

/** The words before the first keyword, and the statements from it on. */
function statementsOf(list: Word[]): { lead: string[]; statements: Statements } {
  const lead: string[] = [];
  const statements: Statements = {};
  let current: string[] | undefined;
  for (const word of list) {
    if (isKeyword(word)) {
      current = [];
      statements[word.text] = current;
    } else (current ?? lead).push(word.text);
  }
  return { lead, statements };
}

function fieldOf(list: Word[], where: string): Field {
  const { lead, statements } = statementsOf(list);
  const [name, is, family, meaning, ...qualifier] = lead;
  if (name === undefined || is !== "is" || family === undefined || meaning === undefined) {
    throw new Error(`${where}: a FIELD reads "FIELD <name> is <family> <meaning>"`);
  }
  return { name, family, meaning, qualifier, statements };
}

/** Reads a descriptor's text, failing on a line it can't read or a missing name. */
export function parseDescriptor(text: string, path = "descriptor"): Descriptor {
  let name: string | undefined;
  const statements: Statements = {};
  const fields: Field[] = [];
  for (const [index, line] of text.split("\n").entries()) {
    const where = `${path}:${index + 1}`;
    const list = words(line, where);
    const [head, ...rest] = list;
    if (head === undefined) continue;
    const depth = line.length - line.trimStart().length;
    const field = depth > 2 ? fields.at(-1) : undefined;
    if (head.text === "DATA" && depth === 0) {
      if (rest.length > 0) throw new Error(`${where}: the DATA line names nothing`);
    } else if (head.text === "SOURCE") {
      const file = rest[0]?.text ?? "";
      if (name !== undefined || !file.endsWith(".csv")) {
        throw new Error(`${where}: a descriptor's SOURCE names one CSV, once`);
      }
      name = file.slice(0, -".csv".length);
    } else if (head.text === "FIELD") fields.push(fieldOf(rest, where));
    else if (field) Object.assign(field.statements, statementsOf(list).statements);
    else statements[head.text] = rest.map((word) => word.text);
  }
  if (name === undefined) throw new Error(`${path}: no SOURCE line names the CSV`);
  return { name, statements, fields };
}

/** The categories a field may hold, from its `ORDER` or its `in`, or none where it states none. */
export function categoriesOf(field: Field): readonly string[] {
  const [first, ...listed] = field.qualifier;
  if (field.statements.ORDER) return field.statements.ORDER;
  return first === "in" && field.family === "categorical" ? listed : [];
}

/** The least and greatest a number may be, from its `in`, like `in 0 to 100`, or its meaning. */
export function boundsOf(field: Field): readonly [number, number] | undefined {
  const [first, least, to, most] = field.qualifier;
  if (first === "in" && to === "to") return [Number(least), Number(most)];
  if (field.meaning === "fraction") return [0, field.statements.UNIT?.[0] === "%" ? 100 : 1];
  const signed = field.statements.SIGNED !== undefined;
  if (["count", "amount", "rate"].includes(field.meaning) && !signed) return [0, Infinity];
  return undefined;
}

/** Reads the descriptor at a path. */
export function readDescriptor(path: string): Descriptor {
  return parseDescriptor(readFileSync(path, "utf8"), path);
}
