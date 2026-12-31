/** @prose
 * # censor
 *
 * The cuts India's censor board asked of films, as [its review](../../docs/candidates.md#censor)
 * agreed. The source is CBFC Watch's table, of which [fetch.ts](fetch.ts) keeps a snapshot under
 * `sources/`, and this script pins it.
 *
 * It keeps the cuts of films certified from 2018 to 2024 that have a language, a certificate and a
 * reason, since the years at each end are only partly covered. The 5,000 are drawn from those by a
 * seed. A time of 0 is one the board didn't give, and one longer than the film is a slip in reading
 * its words, so both leave the cell empty.
 */
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";
import { seeded, shuffled } from "../../src/random.ts";
import { FIELDS, SNAPSHOT, TABLE } from "./source.ts";

const SOURCE: Pin = {
  path: SNAPSHOT,
  sha256: "e27c1410f9efc1e51815e24f8c0846427c774e4ba7ac7ca90ea2972bbfcb5b01",
  url: TABLE.url,
};

const HEADER = [
  "film",
  "language",
  "date",
  "rating",
  "cut",
  "action",
  "medium",
  "reasons",
  "seconds",
];

const FIRST = "2018-01-01";
const LAST = "2024-12-31";

const DRAWN = 5000;

const SEED = 1;

const LANGUAGES: ReadonlySet<string> = new Set([
  "Hindi",
  "English",
  "Tamil",
  "Telugu",
  "Kannada",
  "Malayalam",
  "Bhojpuri",
  "Marathi",
  "Bengali",
  "Gujarati",
  "Punjabi",
  "Odia",
]);

/** The certificates, by the source's name. The board split UA by age at the end of 2024. */
const RATINGS: ReadonlyMap<string, string> = new Map([
  ["U", "U"],
  ["UA", "UA"],
  ["UA 7+", "UA"],
  ["UA 13+", "UA"],
  ["UA 16+", "UA"],
  ["A", "A"],
]);

const ACTIONS: ReadonlyMap<string, string> = new Map([
  ["deletion", "removed"],
  ["audio_modification", "muted"],
  ["visual_modification", "altered"],
  ["replacement", "replaced"],
  ["text_modification", "reworded"],
  ["insertion", "added"],
  ["content_overlay", "covered"],
]);

const MEDIA: ReadonlyMap<string, string> = new Map([
  ["visual_scene", "scene"],
  ["text_dialogue", "words"],
  ["metadata", "notice"],
  ["music", "music"],
  ["other", "other"],
]);

const REASONS: ReadonlyMap<string, string> = new Map([
  ["profanity", "swearing"],
  ["violence", "violence"],
  ["substance", "drink and drugs"],
  ["sexual_suggestive", "suggestive"],
  ["sexual_explicit", "explicit"],
  ["religious", "religion"],
  ["political", "politics"],
  ["identity_reference", "identity"],
]);

/** The name a map gives, failing on a word it doesn't list. */
function named(map: ReadonlyMap<string, string>, word: string): string {
  const name = map.get(word);
  if (name === undefined) throw new Error(`${word} isn't listed`);
  return name;
}

/** A title without the quotes around it or the full stop after it. */
const titled = (name: string): string =>
  name
    .replaceAll(/\s+/g, " ")
    .replaceAll('"', "")
    .trim()
    .replace(/(?<!\.)\.$/, "")
    .trim();

/** Writes `censor.csv` into the folder `out`, by date, then film, then cut. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(gunzipSync(pinned(SOURCE)).toString("utf8"));
  if (header.join() !== FIELDS.join()) throw new Error(`the source's header is ${header.join()}`);
  const cuts = new Map<string, Value[]>();
  for (const row of rows) {
    const cell = (name: (typeof FIELDS)[number]): string => row[FIELDS.indexOf(name)] ?? "";
    const date = cell("cert_date");
    const rating = RATINGS.get(cell("rating"));
    const reasons = cell("ai_content_types");
    const language = cell("language");
    if (date < FIRST || date > LAST || rating === undefined) continue;
    if (reasons === "" || language === "") continue;
    const film = titled(cell("movie_name"));
    const cut = Number(cell("cut_no"));
    if (film === "" || !Number.isInteger(cut)) throw new Error(`a cut of ${date} has no film`);
    const seconds = Number(cell("total_modified_time_secs"));
    const stated = seconds > 0 && seconds <= Number(cell("duration_secs"));
    const group = LANGUAGES.has(language) ? language : "Other";
    const key = [film, group, date, cut].join("|");
    if (cuts.has(key)) continue;
    cuts.set(key, [
      film,
      group,
      date,
      rating,
      cut,
      named(ACTIONS, cell("ai_action")),
      named(MEDIA, cell("ai_media_element")),
      reasons
        .split("|")
        .map((reason) => named(REASONS, reason))
        .join("|"),
      stated ? seconds : null,
    ]);
  }
  const drawn = shuffled([...cuts.values()], seeded(SEED)).slice(0, DRAWN);
  if (drawn.length < DRAWN) throw new Error(`the source has only ${drawn.length} cuts`);
  const order = [2, 0, 1];
  drawn.sort((a, b) => {
    const differs = order.find((at) => a[at] !== b[at]);
    if (differs === undefined) return Number(a[4]) - Number(b[4]);
    return String(a[differs]) < String(b[differs]) ? -1 : 1;
  });
  writeCsv(join(out, "censor.csv"), HEADER, drawn);
}
