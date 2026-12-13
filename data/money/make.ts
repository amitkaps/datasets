/** @prose
 * # money
 *
 * India's notes and coins in circulation by value, each year from 1987-88, as
 * [its review](../../docs/candidates.md#money) agreed. The source is Table 151 of the Reserve Bank's
 * Handbook of Statistics, an XLSX [downloaded by hand](../../docs/design.md#by-hand) and committed
 * as it came, as the Reserve Bank allows with credit.
 *
 * The script finds the table by its headings and fails on one it doesn't know, so a new edition
 * that changes the table stops the build. Each column is a piece, a coin or a note of one
 * denomination. A `-` marks a piece not issued that year and makes no row. A `0` is a piece
 * withdrawn but still counted, and stays a row.
 */
import { join } from "node:path";
import readXlsxFile from "read-excel-file/node";
import { type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "handbook-2025-26-table-151.xlsx"),
  sha256: "5b81b3771e71d13315def8aa0bd4851e37f9290c2409d50cba263c51ad267373",
  url: "https://www.rbi.org.in/Scripts/AnnualPublications.aspx?head=Handbook%20of%20Statistics%20on%20Indian%20Economy",
};

const HEADER = ["year", "form", "denomination", "value"];

/** A cell as the reader gives it. */
type Cell = string | number | boolean | Date | null;

/** A column of the table: a coin or a note of one denomination. */
interface Piece {
  column: number;
  form: "coin" | "note";
  denomination: string;
}

const label = (cell: Cell | undefined): string | undefined =>
  typeof cell === "string" ? cell.trim() : undefined;

/** The piece a column holds, from its group, its subgroup and its denomination. */
function pieceOf(
  group: string,
  sub: string | undefined,
  denomination: Cell | undefined,
): Piece["form"] {
  if (group === "Small Coins" && denomination === null) return "coin";
  if (typeof denomination !== "number") throw new Error(`${group} has no denomination`);
  if (group === "Rupee" && sub === "Notes" && denomination === 1) return "note";
  if (group === "Rupee" && sub === "Coins") return "coin";
  if (group === "Notes" && sub === undefined) return "note";
  throw new Error(`a column headed ${group}, ${sub ?? "nothing"}, ${denomination} isn't a piece`);
}

/** The pieces, from the three heading rows, where a merged heading spans the columns after it. */
function piecesOf(rows: Cell[][], top: number, first: number): Piece[] {
  const [groups = [], subs = [], denominations = []] = rows.slice(top, top + 3);
  const pieces: Piece[] = [];
  let group: string | undefined;
  let sub: string | undefined;
  for (let column = first; column < groups.length; column += 1) {
    const nextGroup = label(groups[column]);
    if (nextGroup !== undefined) [group, sub] = [nextGroup, undefined];
    sub = label(subs[column]) ?? sub;
    if (group === undefined) throw new Error(`column ${column} has no heading`);
    const denomination = denominations[column] ?? null;
    const form = pieceOf(group, sub, denomination);
    pieces.push({
      column,
      form,
      denomination: denomination === null ? "small" : String(denomination),
    });
  }
  return pieces;
}

/** The year a financial year like `1999-00` ends in, failing on any other text. */
function yearOf(text: string): number {
  const [start, end] = text.split("-").map(Number);
  if (start === undefined || end === undefined || (start + 1) % 100 !== end) {
    throw new Error(`${text} isn't a financial year`);
  }
  return start + 1;
}

/** A row for each piece issued in a year, failing on a cell that's neither a value nor `-`. */
function rowsOf(cells: Cell[], year: number, pieces: Piece[]): Value[][] {
  return pieces.flatMap(({ column, form, denomination }) => {
    const cell = cells[column];
    if (cell === "-") return [];
    if (typeof cell !== "number" || !Number.isInteger(cell) || cell < 0) {
      throw new Error(`${year}, ${form} ${denomination}: ${String(cell)} isn't a value in crore`);
    }
    return [[year, form, denomination, cell]];
  });
}

/** The table's rows, from the sheet whose heading row starts with `Year`. */
function tableOf(rows: Cell[][]): Value[][] {
  const top = rows.findIndex((row) => row.some((cell) => label(cell) === "Year"));
  const yearColumn = rows[top]?.findIndex((cell) => label(cell) === "Year") ?? -1;
  if (top < 0) throw new Error("no heading row starts with Year");
  if (!rows.slice(0, top).some((row) => row.some((cell) => label(cell) === "(₹ Crore)"))) {
    throw new Error("the table isn't in ₹ crore");
  }
  const pieces = piecesOf(rows, top, yearColumn + 1);
  const body = rows.slice(top + 4);
  const end = body.findIndex((row) => !/^\d{4}-\d{2}$/.test(label(row[yearColumn]) ?? ""));
  return body
    .slice(0, end < 0 ? body.length : end)
    .flatMap((row) => rowsOf(row, yearOf(label(row[yearColumn]) ?? ""), pieces));
}

/** Writes `money.csv` into the folder `out`, from the pinned XLSX. */
export async function build(out: string): Promise<void> {
  const sheets = await readXlsxFile(pinned(SOURCE));
  if (sheets.length !== 1 || sheets[0] === undefined) throw new Error("the XLSX holds one sheet");
  writeCsv(join(out, "money.csv"), HEADER, tableOf(sheets[0].data));
}
