/** @prose
 * # Fetching cricket
 *
 * Downloads Cricsheet's archive of the Indian Premier League and keeps two tables from it, gzipped,
 * as the snapshots that [the build](make.ts) pins. One is every ball, and the other is who played in
 * each match.
 *
 * The archive is two files for each match, unpacked by `unzip` into `cache/`, which git leaves out.
 * It only picks fields, so every sum is made in the build. It needs the network, so it runs on a
 * laptop, as [built and checked](../../docs/design.md#built-checked) says. The archive grows with
 * each season, so delete `cache/` to fetch it again.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { csvText, readCsv } from "../../pipeline/csv.ts";
import { ARCHIVE, BALL_FIELDS, BALLS, PLAYER_FIELDS, PLAYERS } from "./source.ts";

const CACHE = join(import.meta.dirname, "cache");
const ZIP = join(CACHE, "ipl.zip");
const MATCHES = join(CACHE, "matches");

mkdirSync(MATCHES, { recursive: true });
if (!existsSync(ZIP)) {
  const response = await fetch(ARCHIVE);
  if (!response.ok) throw new Error(`${ARCHIVE} answered ${response.status}`);
  writeFileSync(ZIP, new Uint8Array(await response.arrayBuffer()));
}
execFileSync("unzip", ["-qo", ZIP, "-d", MATCHES]);

const ids = readdirSync(MATCHES)
  .flatMap((name) => /^(\d+)_info\.csv$/.exec(name)?.[1] ?? [])
  .toSorted((a, b) => Number(a) - Number(b));

const balls: string[][] = [];
const players: string[][] = [];
for (const id of ids) {
  const [header = [], ...rows] = readCsv(readFileSync(join(MATCHES, `${id}.csv`), "utf8"));
  const from = BALL_FIELDS.map((name) => header.indexOf(name));
  if (from.includes(-1)) throw new Error(`${id}'s header is ${header.join(",")}`);
  for (const row of rows) balls.push(from.map((at) => row[at] ?? ""));

  const info = readFileSync(join(MATCHES, `${id}_info.csv`), "utf8")
    .split("\n")
    .filter((line) => /^info,(?:date|player|registry),/.test(line));
  const facts = info.flatMap((line) => readCsv(`${line}\n`));
  const date = facts.find(([, kind]) => kind === "date")?.[2];
  if (date === undefined) throw new Error(`${id} has no date`);
  const people = new Map(
    facts.flatMap(([, kind, , name = "", person = ""]) =>
      kind === "registry" ? [[name, person] as const] : [],
    ),
  );
  for (const [, kind, team = "", name = ""] of facts) {
    if (kind !== "player") continue;
    const person = people.get(name);
    if (person === undefined) throw new Error(`${name} of ${id} isn't registered`);
    players.push([id, date.replaceAll("/", "-"), team, name, person]);
  }
}

const TABLES = [
  [BALLS, BALL_FIELDS, balls],
  [PLAYERS, PLAYER_FIELDS, players],
] as const;
for (const [path, fields, rows] of TABLES) {
  const snapshot = gzipSync(csvText([...fields], rows), { level: 9 });
  writeFileSync(path, snapshot);
  const sum = createHash("sha256").update(snapshot).digest("hex");
  console.log(`wrote ${rows.length} rows to ${path}, sha256 ${sum}`);
}
