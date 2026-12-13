/** @prose
 * # Checking a CSV
 *
 * What's wrong with a committed CSV's bytes against its descriptor's fields, as a list a test
 * expects to be empty. It checks that the bytes are written as [same bytes](../docs/design.md#same-bytes)
 * says, that the header is the descriptor's fields in order, and that every row is as wide.
 *
 * It's a function of the bytes alone, so its own test feeds it broken files and reads what it finds.
 */
import { readCsv } from "./csv.ts";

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
