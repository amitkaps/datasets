/** @prose
 * # The towns' and languages' names
 *
 * Turns the census's names into ones a reader knows. A town's carries its civic status, like
 * `(M Corp. + OG)`, and `(Part)` where it lies in several places, and both are cut. A few are only
 * the initials of a corporation, and a few towns share a name with the one beside them, so each of
 * those is stated here by its code.
 */

/** Each town whose census name a reader can't use, by its code. */
const NAMED: Readonly<Record<string, string>> = {
  "332836": "Bally Census Town",
  "800266": "Mohali",
  "800441": "Delhi",
  "800442": "New Delhi",
  "801006": "Kanpur Cantonment",
  "801820": "Raurkela Industrial Township",
  "802351": "Katni",
  "802918": "Hyderabad",
  "802947": "Visakhapatnam",
  "803162": "Bangalore",
};

/** The civic statuses the census writes in brackets, with `OG` for an outgrowth beside the town. */
const STATUS =
  /\s*\((?:CB|CMC|CT|ITS|M|M ?B|MC|MCI|M Cl|M Corp\.?|N|NA|NAC|NP|NPP|NT|P|TMC|TP|TS|U|UA|Nagar Parishad)(?: \+ OG)?\)/g;

const PART = /\s*\(\s*(?:Major |Minor )?[Pp]art\)/g;

/** A town's name, by its code, from the census's. */
export function townName(code: string, written: string): string {
  return NAMED[code] ?? written.replace(PART, "").replace(STATUS, "").trim();
}

/** A language's name from the census's, as `Lushai/Mizo` from `82 LUSHAI/MIZO`. */
export function languageName(written: string): string {
  const [, name] = /^\d+ ([A-Z][A-Z /-]*)$/.exec(written.trim()) ?? [];
  if (name === undefined) throw new Error(`a language is written ${written}`);
  return name.toLowerCase().replace(/(^|[ /-])[a-z]/g, (start) => start.toUpperCase());
}
