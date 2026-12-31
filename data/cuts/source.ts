/** @prose
 * # The cuts' source
 *
 * Where [the fetch](fetch.ts) reads CBFC Watch's table of cuts, the fields it keeps, and where it
 * keeps the snapshot that [the build](make.ts) pins.
 */
import { join } from "node:path";

/** CBFC Watch's table at one commit, 90 MB, with the sum of its bytes. */
export const TABLE = {
  url: "https://raw.githubusercontent.com/diagram-chasing/censor-board-cuts/8fa3aed6ba1ba5ebc3e15dd569958e4a9192f130/data/data.csv",
  sha256: "09986728442736f708404aeda059bd52f5f9c4587e86f1964cae110ef3794ce2",
} as const;

/** The fields the snapshot keeps. */
export const FIELDS = [
  "certificate_id",
  "cut_no",
  "movie_name",
  "language",
  "duration_secs",
  "cert_date",
  "rating",
  "ai_action",
  "ai_media_element",
  "ai_content_types",
  "total_modified_time_secs",
] as const;

/** The snapshot of every cut, with those fields, gzipped. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "cuts.csv.gz");
