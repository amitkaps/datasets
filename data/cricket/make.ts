/** @prose
 * # cricket
 *
 * Each player's record in each season of the Indian Premier League, as
 * [its review](../../docs/candidates.md#cricket) agreed. The source is Cricsheet's record of every
 * ball, of which [fetch.ts](fetch.ts) keeps two snapshots under `sources/`, and this script pins them.
 *
 * The sums follow the scorecard. A wide isn't a ball faced, and neither a wide nor a no-ball counts
 * among the six of an over. Byes and leg byes aren't the bowler's runs, and a run out isn't the
 * bowler's wicket. Super overs, which settle a tie, are left out, as in the league's own records. A
 * player is told apart by Cricsheet's id, so two spellings of a name are one player.
 */
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { ARCHIVE, BALL_FIELDS, BALLS, PLAYER_FIELDS, PLAYERS } from "./source.ts";

const BALLS_SOURCE: Pin = {
  path: BALLS,
  sha256: "c820a0dc0b6a369e5561a6e8e4be087313f4de64f37c1aeb7f1cdfd9dc8f7331",
  url: ARCHIVE,
};

const PLAYERS_SOURCE: Pin = {
  path: PLAYERS,
  sha256: "24a189a77ec962e375c3d7596139b8b7b0f3b699b24c83e2d5d7ca151d672efd",
  url: ARCHIVE,
};

/** The counts of a season, in the order of their columns. */
const COUNTS = [
  "matches",
  "runs",
  "balls",
  "fours",
  "sixes",
  "outs",
  "wickets",
  "bowled",
  "conceded",
] as const;

const HEADER = ["player", "year", "season", "team", ...COUNTS];

type Counts = Record<(typeof COUNTS)[number], number>;

/** A player's year. */
interface Season {
  id: string;
  year: number;
  team: string;
  counts: Counts;
}

/** The ways of getting out that are the bowler's wicket. */
const BOWLERS: ReadonlySet<string> = new Set([
  "bowled",
  "caught",
  "caught and bowled",
  "lbw",
  "stumped",
  "hit wicket",
]);

/** The ways of getting out that aren't. */
const OTHERS: ReadonlySet<string> = new Set(["run out", "retired out", "obstructing the field"]);

/** Leaving hurt isn't getting out. */
const HURT = "retired hurt";

/** The innings of a match, after which come super overs. */
const INNINGS: ReadonlySet<string> = new Set(["1", "2"]);

const empty = (): Counts => Object.fromEntries(COUNTS.map((name) => [name, 0])) as Counts;

/** A snapshot's rows, each field by its name, failing on a header that isn't the one it was written with. */
function rowsIn<Field extends string>(
  source: Pin,
  fields: readonly Field[],
): Record<Field, string>[] {
  const [header = [], ...rows] = readCsv(gunzipSync(pinned(source)).toString("utf8"));
  if (header.join() !== fields.join()) throw new Error(`a header is ${header.join()}`);
  return rows.map(
    (row) =>
      Object.fromEntries(fields.map((name, at) => [name, row[at] ?? ""])) as Record<Field, string>,
  );
}

/** The players' seasons, by player and year and by the match they played in, with each player's name. */
interface Players {
  seasons: Season[];
  played: ReadonlyMap<string, Season>;
  names: ReadonlyMap<string, string>;
}

/** Reads who played in each match, by date, so a player keeps the latest spelling of their name. */
function playersIn(): Players {
  const names = new Map<string, string>();
  const seasons = new Map<string, Season>();
  const played = new Map<string, Season>();
  const lists = rowsIn(PLAYERS_SOURCE, PLAYER_FIELDS).toSorted((a, b) =>
    a.date < b.date ? -1 : Number(a.date > b.date),
  );
  for (const { match_id, date, team, player, id } of lists) {
    const year = Number(date.slice(0, 4));
    const key = `${id}|${year}`;
    const season = seasons.get(key) ?? { id, year, team, counts: empty() };
    if (season.team !== team) throw new Error(`${player} has two teams in ${year}`);
    season.counts.matches += 1;
    seasons.set(key, season);
    played.set(`${match_id}|${player}`, season);
    names.set(id, player);
  }
  if (new Set(names.values()).size !== names.size) throw new Error("two players share a name");
  return { seasons: [...seasons.values()], played, names };
}

type Ball = Record<(typeof BALL_FIELDS)[number], string>;

/** The runs in a cell, where an empty one is none. */
function runsIn(text: string): number {
  const runs = Number(text);
  if (!Number.isInteger(runs) || runs < 0) throw new Error(`${text} isn't a number of runs`);
  return runs;
}

/** Adds a ball's runs to its batter and its bowler. */
function addRuns(ball: Ball, batter: Counts, bowler: Counts): void {
  const [runs, wides, noballs] = [ball.runs_off_bat, ball.wides, ball.noballs].map(runsIn) as [
    number,
    number,
    number,
  ];
  batter.runs += runs;
  if (wides === 0) batter.balls += 1;
  if (runs === 4) batter.fours += 1;
  if (runs === 6) batter.sixes += 1;
  if (wides === 0 && noballs === 0) bowler.bowled += 1;
  bowler.conceded += runs + wides + noballs;
}

/** Adds a ball's wicket to the player who's out, and to the bowler when it's theirs. */
function addWicket(ball: Ball, dismissed: (player: string) => Counts, bowler: Counts): void {
  if (ball.other_player_dismissed !== "") throw new Error("two players are out on one ball");
  const way = ball.wicket_type;
  if (way === "" || way === HURT) return;
  if (!BOWLERS.has(way) && !OTHERS.has(way)) throw new Error(`${way} isn't a way of getting out`);
  dismissed(ball.player_dismissed).outs += 1;
  if (BOWLERS.has(way)) bowler.wickets += 1;
}

/** Writes `cricket.csv` into the folder `out`, by year, then team, then player. */
export function build(out: string): void {
  const { seasons, played, names } = playersIn();
  for (const ball of rowsIn(BALLS_SOURCE, BALL_FIELDS)) {
    if (!INNINGS.has(ball.innings)) continue;
    const countsOf = (player: string): Counts => {
      const season = played.get(`${ball.match_id}|${player}`);
      if (season === undefined) throw new Error(`${player} isn't listed in ${ball.match_id}`);
      return season.counts;
    };
    const bowler = countsOf(ball.bowler);
    addRuns(ball, countsOf(ball.striker), bowler);
    addWicket(ball, countsOf, bowler);
  }

  const nth = new Map<string, number>();
  const table = seasons
    .toSorted((a, b) => a.year - b.year)
    .map(({ id, year, team, counts }): Value[] => {
      const season = (nth.get(id) ?? 0) + 1;
      nth.set(id, season);
      return [names.get(id) ?? "", year, season, team, ...COUNTS.map((name) => counts[name])];
    });
  table.sort(
    (a, b) =>
      Number(a[1]) - Number(b[1]) ||
      String(a[3]).localeCompare(String(b[3]), "en") ||
      String(a[0]).localeCompare(String(b[0]), "en"),
  );
  writeCsv(join(out, "cricket.csv"), HEADER, table);
}
