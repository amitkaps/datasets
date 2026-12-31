/** @prose
 * # Project Gutenberg
 *
 * Fetches a book's plain text from Project Gutenberg and keeps it in a cache folder, which git leaves
 * out. A dataset counted from a book commits the counts, and not the book.
 *
 * The text is cut to the book itself, between the two lines that Project Gutenberg writes around it.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Where a book's text is, by its number. */
export const textUrl = (id: number): string =>
  `https://www.gutenberg.org/cache/epub/${id}/pg${id}.txt`;

/** A book's own text, with one kind of line end. */
export async function bookText(id: number, cache: string): Promise<string> {
  const path = join(cache, `${id}.txt`);
  if (!existsSync(path)) {
    const response = await fetch(textUrl(id));
    if (!response.ok) throw new Error(`${textUrl(id)} answered ${response.status}`);
    mkdirSync(cache, { recursive: true });
    writeFileSync(path, await response.text());
  }
  const text = readFileSync(path, "utf8").replaceAll("\r\n", "\n");
  const [start, end] = [/^\*\*\* START OF .*$/m.exec(text), /^\*\*\* END OF .*$/m.exec(text)];
  if (start === null || end === null) throw new Error(`book ${id} has no start or end`);
  return text.slice(start.index + start[0].length, end.index);
}
