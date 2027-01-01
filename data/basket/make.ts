/** @prose
 * # basket
 *
 * What India's consumer price index counts and how much each item weighs, as a tree, as
 * [its review](../../docs/candidates.md#basket) agreed. The source is Annexure 5.3 of the report
 * that set the 2024 series, an XLSX committed as it came.
 *
 * The source has a row for each item in each state, rural and urban, and no row for the whole
 * country. So an item's weight here is the sum of its shares of all India. The build stops when
 * those sums differ from the group weights that the source states on another sheet.
 */
import { join } from "node:path";
import readXlsxFile from "read-excel-file/node";
import { type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "annexure-5-3.xlsx"),
  sha256: "cae0f770cdace596929a1ccb89d2b4bca15c573accf9fa06a17222ce2be9b80d",
  url: "https://www.mospi.gov.in/uploads/documents/documents/1769670019171-Annex_5.3.xlsx",
};

const HEADER = ["code", "parent", "name", "level", "weight"];

/** The sheets read, and the cell that opens each one's heading row. */
const ITEMS = { sheet: "5.3d", opens: "State" };
const GROUPS = { sheet: "5.3b", opens: "Group Code" };

/** The levels under the root, widest first, each with the columns of its code and its name. */
const LEVELS = [
  { level: "division", code: "Division Code", name: "Division Name" },
  { level: "group", code: "Group Code", name: "Group Name" },
  { level: "class", code: "Class Code", name: "Class Name" },
  { level: "subclass", code: "Subclass Code", name: "Subclass Name" },
  { level: "item", code: "Item Code", name: "Item Name" },
] as const;

/** The root, which the source doesn't name, so that the tree has one start. */
const ROOT = { code: "all", name: "All items", level: "all" };

/** The decimals a weight keeps. The lightest item weighs 0.00036. */
const DECIMALS = 5;

/** How far a sum of the source's figures may be from the sum the source states. */
const SLACK = 1e-9;

type Cell = string | number | boolean | Date | null;

/** A place in the tree, with the source's shares added up when it's an item. */
interface Node {
  parent: string;
  name: string;
  level: string;
  weight: number | null;
}

/** A sheet's rows under its heading row, each read by a column's name. */
function table(
  sheets: readonly { sheet: string; data: Cell[][] }[],
  { sheet, opens }: typeof ITEMS,
): ((column: string) => Cell)[] {
  const rows = sheets.find((one) => one.sheet === sheet)?.data ?? [];
  const top = rows.findIndex((row) => row[0] === opens);
  if (top < 0) throw new Error(`${sheet} has no heading row that opens with ${opens}`);
  const heads = (rows[top] ?? []).map((cell) => String(cell ?? "").trim());
  return rows.slice(top + 1).map((row) => (column) => {
    const at = heads.indexOf(column);
    if (at < 0) throw new Error(`${sheet} has no column ${column}`);
    return row[at] ?? null;
  });
}

const textOf = (cell: Cell, what: string): string => {
  if (typeof cell !== "string" || cell.trim() === "") throw new Error(`${what} isn't text`);
  return cell.trim();
};

const shareOf = (cell: Cell, what: string): number => {
  if (typeof cell !== "number" || cell < 0) throw new Error(`${what} isn't a weight`);
  return cell;
};

/** A name with its spaces set right, without a mark like `(ND)` for how long the goods last. */
const plain = (name: string): string =>
  name
    .replace(/\s+/g, " ")
    .replace(/ ,/g, ",")
    .replace(/ \((?:ND|SD|D|S)\)$/, "");

/** Every division, group, class, subclass and item, failing where two rows disagree on one. */
function nodesOf(rows: readonly ((column: string) => Cell)[]): Map<string, Node> {
  const nodes = new Map<string, Node>();
  for (const row of rows) {
    // The notes under the table have no item code.
    if (row("Item Code") === null) continue;
    let parent: string = ROOT.code;
    for (const { level, code: codeColumn, name: nameColumn } of LEVELS) {
      const code = textOf(row(codeColumn), codeColumn);
      const name = plain(textOf(row(nameColumn), nameColumn));
      if (parent !== ROOT.code && !code.startsWith(`${parent}.`))
        throw new Error(`${code} isn't within ${parent}`);
      const node = nodes.get(code) ?? { parent, name, level, weight: level === "item" ? 0 : null };
      if (node.parent !== parent || node.name !== name || node.level !== level)
        throw new Error(`${code} is stated two ways`);
      if (node.weight !== null) node.weight += shareOf(row("Share in All India**"), code);
      nodes.set(code, node);
      parent = code;
    }
  }
  return nodes;
}

/** The items' weight within a code, or within everything. */
const within = (nodes: ReadonlyMap<string, Node>, code?: string): number =>
  [...nodes]
    .filter(([each]) => code === undefined || each.startsWith(`${code}.`))
    .reduce((sum, [, { weight }]) => sum + (weight ?? 0), 0);

/** Writes `basket.csv` into the folder `out`, the root first and then by code. */
export async function build(out: string): Promise<void> {
  const sheets = await readXlsxFile(pinned(SOURCE));
  const nodes = nodesOf(table(sheets, ITEMS));
  const stated = new Map(
    table(sheets, GROUPS)
      .filter((row) => row("Group Code") !== null)
      .map((row) => [textOf(row("Group Code"), "a group"), shareOf(row("Combined"), "a group")]),
  );
  const groups = [...nodes].filter(([, { level }]) => level === "group");
  if (groups.length !== stated.size) throw new Error("the two sheets differ in their groups");
  for (const [code] of groups) {
    const gap = Math.abs(within(nodes, code) - (stated.get(code) ?? NaN));
    if (!(gap < SLACK)) throw new Error(`the items of ${code} don't add up to its weight`);
  }
  if (Math.abs(within(nodes) - 100) > SLACK) throw new Error("the items don't add up to 100");

  const rows: Value[][] = [[ROOT.code, null, ROOT.name, ROOT.level, null]];
  for (const code of [...nodes.keys()].sort()) {
    const { parent, name, level, weight } = nodes.get(code) as Node;
    rows.push([code, parent, name, level, weight === null ? null : +weight.toFixed(DECIMALS)]);
  }
  writeCsv(join(out, "basket.csv"), HEADER, rows);
}
