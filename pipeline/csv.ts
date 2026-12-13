/** @prose
 * # CSV
 *
 * The one way a dataset's CSV is written and read, so a rebuild gives the same bytes, as
 * [same bytes](../docs/design.md#same-bytes) says. It writes UTF-8 with no byte order mark, LF line
 * ends and a header row, and quotes only a value holding a comma, a quote or a line end.
 *
 * Rows are written in the order given, so each script sorts its own. A missing value is written
 * empty. A number is written as JavaScript's shortest form that reads back to it, so no digits are
 * invented or lost, and one that isn't finite is refused.
 *
 * The reader is strict, the inverse of the writer. It's what the checks read a committed CSV with,
 * so it refuses a stray quote rather than guessing.
 */
import { writeFileSync } from "node:fs";

/** A value a CSV cell holds, with `null` for a missing one. */
export type Value = string | number | null;

const NEEDS_QUOTES = /[",\n\r]/;

function cell(value: Value): string {
  if (value === null) return "";
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error(`a CSV value can't be ${value}`);
    return String(value);
  }
  return NEEDS_QUOTES.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

/** The CSV text of a header and its rows, each row as long as the header. */
export function csvText(header: readonly string[], rows: Iterable<readonly Value[]>): string {
  const lines = [header.map(cell).join(",")];
  let number = 0;
  for (const row of rows) {
    number += 1;
    if (row.length !== header.length) {
      throw new Error(`row ${number} has ${row.length} values for ${header.length} fields`);
    }
    lines.push(row.map(cell).join(","));
  }
  return `${lines.join("\n")}\n`;
}

/** Writes the CSV of a header and its rows to a path. */
export function writeCsv(
  path: string,
  header: readonly string[],
  rows: Iterable<readonly Value[]>,
): void {
  writeFileSync(path, csvText(header, rows));
}

/** The rows of a CSV's text, each a list of its cells, failing on a quote out of place. */
export function readCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let value = "";
  let quoted = false;
  let closed = false;
  let i = 0;
  while (i < text.length) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        value += '"';
        i += 1;
      } else if (char === '"') [quoted, closed] = [false, true];
      else value += char;
    } else if (char === ",") {
      row.push(value);
      [value, closed] = ["", false];
    } else if (char === "\n") {
      rows.push([...row, value]);
      [row, value, closed] = [[], "", false];
    } else if (closed || char === '"') {
      if (closed || value !== "") throw new Error(`a quote out of place, at ${i}`);
      quoted = true;
    } else value += char;
    i += 1;
  }
  if (quoted) throw new Error("a quoted value isn't closed");
  if (value !== "" || row.length > 0) rows.push([...row, value]);
  return rows;
}
