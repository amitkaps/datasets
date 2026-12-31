/** @prose
 * # The cricket source
 *
 * Where [the fetch](fetch.ts) downloads Cricsheet's record of every ball, and where it keeps the two
 * snapshots that [the build](make.ts) pins.
 */
import { join } from "node:path";

/** Cricsheet's archive of the men's Indian Premier League, which grows with each match. */
export const ARCHIVE = "https://cricsheet.org/downloads/ipl_male_csv2.zip";

/** The fields of a ball that the snapshot keeps. */
export const BALL_FIELDS = [
  "match_id",
  "innings",
  "striker",
  "bowler",
  "runs_off_bat",
  "wides",
  "noballs",
  "wicket_type",
  "player_dismissed",
  "other_player_dismissed",
] as const;

/** The fields of a player in a match that the other snapshot keeps. */
export const PLAYER_FIELDS = ["match_id", "date", "team", "player", "id"] as const;

/** The snapshot of every ball, gzipped. */
export const BALLS = join(import.meta.dirname, "sources", "balls.csv.gz");

/** The snapshot of who played in each match, gzipped. */
export const PLAYERS = join(import.meta.dirname, "sources", "players.csv.gz");
