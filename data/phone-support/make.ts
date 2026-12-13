/** @prose
 * # phone-support
 *
 * How long each phone of six makers gets software updates, from endoflife.date, as
 * [its review](../../docs/candidates.md#phone-support) agreed. Each maker's file comes from one
 * commit of its repository, committed under its MIT licence and read with a YAML parser.
 *
 * An end date the source gives as `true` ended on a day it doesn't state, and one given as `false`
 * hasn't ended or wasn't announced. Neither is a date, so the cell stays empty. `supported` keeps
 * what the source knows, whether security updates still came on the day of the pinned commit.
 *
 * OnePlus's file holds its tablets too. They're left out by their cycle, since the dataset is of
 * phones. Any other value the script doesn't expect stops the build.
 */
import { join } from "node:path";
import { parse } from "yaml";
import { type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

/** The commit of endoflife.date the files come from, and the day it was made. */
const COMMIT = "2770fbdd2ef5ec84ae3bbbc462223675a8b66f21";
const PINNED_ON = "2026-12-13";

/** A maker, its file and the sha256 of its bytes, and the name a bare label is prefixed with. */
interface Maker {
  maker: string;
  file: string;
  sha256: string;
  prefix: string;
}

const MAKERS: Maker[] = [
  {
    maker: "Apple",
    file: "iphone",
    sha256: "0afb559933dbdbed70c25a6d89b78d8c504e331a9972a2a7b2a5d05483de5f1b",
    prefix: "iPhone",
  },
  {
    maker: "Google",
    file: "pixel",
    sha256: "c2f16ed0e451fe7b72e9cf8608b00b934c0fe93bd6300041ccc06b1b0f082448",
    prefix: "Pixel",
  },
  {
    maker: "Motorola",
    file: "motorola-mobility",
    sha256: "efed27e25f8baa675be83d7a95d634ba756a2a18725cc0e7ee901b14bd348b16",
    prefix: "",
  },
  {
    maker: "OnePlus",
    file: "oneplus",
    sha256: "50a1b33a95f1fad0034bb056530e7ffaa298dca9b190348c0d1d52a576cc71ac",
    prefix: "OnePlus",
  },
  {
    maker: "Samsung",
    file: "samsung-mobile",
    sha256: "f1f77f1d43b5c4a64b0b00858dc61dfc9189fbed9795a9a227acfe9c27705a0c",
    prefix: "",
  },
  {
    maker: "Sony",
    file: "sony-xperia",
    sha256: "bfe224b4cffdee2a7388a20b80d420da7bfd5e4d34193328afa6994d257555eb",
    prefix: "",
  },
];

/** The cycles that aren't phones, by maker. */
const NOT_PHONES: Record<string, string[]> = { OnePlus: ["pad1", "pad2", "pad3"] };

const HEADER = ["maker", "model", "released", "upgrades_end", "security_end", "supported"];

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** An end the source states: a day, `true` for ended on a day not stated, `false` for not ended. */
type End = string | boolean;

/** A day as the source writes it, failing on anything else. */
function dayOf(value: unknown, where: string): string {
  if (typeof value !== "string" || !DAY.test(value)) {
    throw new Error(`${where} is ${String(value)}, not a day`);
  }
  return value;
}

/** An end date, a flag, or nothing when the maker's file has no such column. */
function endOf(value: unknown, where: string): End | undefined {
  if (value === undefined || typeof value === "boolean") return value;
  return dayOf(value, where);
}

/** The model's name, with the maker's prefix where the source's label leaves it out. */
function modelOf(label: string, prefix: string): string {
  return prefix === "" || label.startsWith(prefix) ? label : `${prefix} ${label}`;
}

/** The releases listed in a maker's file, from the YAML between its two `---` lines. */
function releasesOf(text: string, file: string): Record<string, unknown>[] {
  const [, front] = text.split(/^---$/m);
  if (front === undefined) throw new Error(`${file} has no front matter`);
  const data: unknown = parse(front);
  const releases =
    typeof data === "object" && data !== null && "releases" in data ? data.releases : undefined;
  if (!Array.isArray(releases)) throw new Error(`${file} lists no releases`);
  return releases as Record<string, unknown>[];
}

/** A row for each phone in a maker's file. */
function rowsOf({ maker, file, sha256, prefix }: Maker): Value[][] {
  const pin: Pin = {
    path: join(import.meta.dirname, "sources", `${file}.md`),
    sha256,
    url: `https://github.com/endoflife-date/endoflife.date/blob/${COMMIT}/products/${file}.md`,
  };
  const releases = releasesOf(pinned(pin).toString("utf8"), file);
  return releases.flatMap((release) => {
    const cycle = String(release.releaseCycle);
    if (NOT_PHONES[maker]?.includes(cycle)) return [];
    const where = `${file} ${cycle}`;
    const label = release.releaseLabel ?? cycle;
    if (typeof label !== "string") throw new Error(`${where} has no label`);
    const upgrades = endOf(release.eoas, `${where} eoas`);
    const security = endOf(release.eol, `${where} eol`);
    if (security === undefined) throw new Error(`${where} has no end of security updates`);
    const supported = typeof security === "boolean" ? !security : security > PINNED_ON;
    return [
      [
        maker,
        modelOf(label, prefix),
        dayOf(release.releaseDate, `${where} releaseDate`),
        typeof upgrades === "string" ? upgrades : null,
        typeof security === "string" ? security : null,
        supported ? "yes" : "no",
      ],
    ];
  });
}

/** Writes `phone-support.csv` into the folder `out`, by maker, then release, then model. */
export function build(out: string): void {
  const rows = MAKERS.flatMap(rowsOf).toSorted(
    (a, b) =>
      String(a[0]).localeCompare(String(b[0])) ||
      String(a[2]).localeCompare(String(b[2])) ||
      String(a[1]).localeCompare(String(b[1])),
  );
  writeCsv(join(out, "phone-support.csv"), HEADER, rows);
}
