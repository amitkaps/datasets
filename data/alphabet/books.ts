/** @prose
 * # The alphabet's books
 *
 * The novels whose letters are counted, by their numbers on Project Gutenberg, and where
 * [the fetch](fetch.ts) keeps the counts that [the build](make.ts) pins. All six are in the public
 * domain, by six authors, so no one book's names weigh too much.
 */
import { join } from "node:path";

/** Each book's number and title. */
export const BOOKS = [
  [1342, "Pride and Prejudice"],
  [84, "Frankenstein"],
  [2701, "Moby Dick"],
  [98, "A Tale of Two Cities"],
  [11, "Alice's Adventures in Wonderland"],
  [1661, "The Adventures of Sherlock Holmes"],
] as const;

/** The snapshot of each book's count of each letter. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "letters.csv");
