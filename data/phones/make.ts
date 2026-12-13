/** @prose
 * # phones
 *
 * Every iPhone, Pixel and Galaxy S and Z released from January 2024 and sold in India, each at its
 * base variant, as [its review](../../docs/candidates.md#phones) agreed. The source is
 * [a compiled table](../../docs/design.md#compiled) with a quote for each figure.
 *
 * Which phones belong is read from phone-support's committed CSV, so it's a rule, not a choice. The
 * build fails on a listed phone with neither a row in `phones.csv` nor a reason in `excluded.csv`.
 * It also fails on a row or a reason for a phone the rule doesn't list.
 *
 * Each figure needs a quote in `evidence.csv` that holds it, from its page and the page's archived
 * copy. A quote that no longer holds its figure fails too, so a corrected figure can't keep a stale
 * quote. RAM and battery may be empty, since Apple publishes neither. A bar needs no quote for its
 * form, since it's what a phone is unless its page says fold or flip.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { isSnapshot, quotesMonth, quotesNumber, quotesWord } from "../../pipeline/evidence.ts";

const SOURCES = join(import.meta.dirname, "sources");
const SUPPORT = join(import.meta.dirname, "..", "phone-support", "phone-support.csv");
const SUPPORT_HEADER = ["maker", "model", "released", "upgrades_end", "security_end", "supported"];

/** The first day a phone may be released on and belong. */
const FROM = "2024-01-01";

const MEASURES = ["price", "ram", "storage", "battery", "screen", "weight", "camera"] as const;

/** The figures a quote stands behind. */
const FIGURES = ["form", "launched", ...MEASURES] as const;

/** The measures written as whole numbers. */
const WHOLE: readonly string[] = ["price", "ram", "storage", "battery", "weight", "camera"];

/** The measures a maker may leave unpublished, so their cells may be empty. */
const MAY_BE_EMPTY: readonly string[] = ["ram", "battery"];

const FORMS = ["bar", "fold", "flip"];

const HEADER = ["maker", "model", "form", "launched", ...MEASURES];

/** A CSV's rows as records by its header, failing on a header other than the one expected. */
function recordsOf(path: string, expected: readonly string[]): Record<string, string>[] {
  const [header = [], ...rows] = readCsv(readFileSync(path, "utf8"));
  if (header.join(",") !== expected.join(",")) {
    throw new Error(`${path} has the header ${header.join(",")}, not ${expected.join(",")}`);
  }
  return rows.map((row) => Object.fromEntries(header.map((name, i) => [name, row[i] ?? ""])));
}

const keyOf = (cells: Record<string, string>): string => `${cells.maker} ${cells.model}`;

/** Whether phone-support's row is a phone this dataset covers. */
function belongs({ maker = "", model = "", released = "" }: Record<string, string>): boolean {
  if (released < FROM) return false;
  if (maker === "Apple" || maker === "Google") return true;
  return maker === "Samsung" && /^Galaxy [SZ]/.test(model);
}

/** The phones the rule lists, by key, failing where the rows and reasons don't cover them once. */
function checkCovered(rows: Record<string, string>[], excluded: Record<string, string>[]): void {
  const listed = new Set(recordsOf(SUPPORT, SUPPORT_HEADER).filter(belongs).map(keyOf));
  const given = [...rows, ...excluded].map(keyOf);
  const twice = given.filter((key, i) => given.indexOf(key) !== i);
  const missing = [...listed].filter((key) => !given.includes(key));
  const stray = given.filter((key) => !listed.has(key));
  const unreasoned = excluded.filter((cells) => (cells.reason ?? "") === "").map(keyOf);
  const problems = [
    ...twice.map((key) => `${key} has a row or a reason twice`),
    ...missing.map((key) => `${key} has neither a row nor a reason`),
    ...stray.map((key) => `${key} isn't a phone the rule lists`),
    ...unreasoned.map((key) => `${key} is left out with no reason`),
  ];
  if (problems.length > 0) throw new Error(problems.join("\n"));
}

/** A measure as a number, or `null` for an empty cell a maker may leave out. */
function measureOf(cells: Record<string, string>, name: string): number | null {
  const text = cells[name] ?? "";
  if (text === "" && MAY_BE_EMPTY.includes(name)) return null;
  const value = Number(text);
  const whole = WHOLE.includes(name);
  if (text === "" || !Number.isFinite(value) || value <= 0 || (whole && !Number.isInteger(value))) {
    throw new Error(`${keyOf(cells)}'s ${name} isn't a ${whole ? "whole " : ""}number: "${text}"`);
  }
  return value;
}

/** Whether a quote holds a phone's figure. */
function holds(quote: string, field: string, text: string): boolean {
  if (field === "form") return quotesWord(quote, text);
  if (field === "launched") return quotesMonth(quote, text);
  return quotesNumber(quote, Number(text));
}

/** Fails on a figure with no quote that holds it, and on a quote that holds no figure. */
function checkEvidence(rows: Record<string, string>[], evidence: Record<string, string>[]): void {
  const byKey = new Map(rows.map((cells) => [keyOf(cells), cells]));
  const problems = evidence.flatMap((quote) => {
    const where = `${keyOf(quote)} ${quote.field}`;
    const cells = byKey.get(keyOf(quote));
    const field = quote.field ?? "";
    if (cells === undefined) return [`${where} quotes a phone with no row`];
    if (!(FIGURES as readonly string[]).includes(field)) return [`${where} isn't a figure`];
    if (!(quote.page ?? "").startsWith("https://")) return [`${where} names no page`];
    if (!isSnapshot(quote.snapshot ?? "")) return [`${where} has no archived copy`];
    const text = cells[field] ?? "";
    return holds(quote.quote ?? "", field, text)
      ? []
      : [`${where}: "${quote.quote}" lacks ${text}`];
  });
  const quoted = new Set(evidence.map((quote) => `${keyOf(quote)} ${quote.field}`));
  const unquoted = rows.flatMap((cells) =>
    FIGURES.filter((field) => (cells[field] ?? "") !== "" && cells[field] !== "bar")
      .map((field) => `${keyOf(cells)} ${field}`)
      .filter((where) => !quoted.has(where))
      .map((where) => `${where} has no quote`),
  );
  if (problems.length + unquoted.length > 0) throw new Error([...problems, ...unquoted].join("\n"));
}

/** The output row for one compiled row, failing on a value missing or out of place. */
function rowOf(cells: Record<string, string>): Value[] {
  const { maker = "", model = "", form = "", launched = "" } = cells;
  if (!FORMS.includes(form))
    throw new Error(`${keyOf(cells)}'s form isn't one of ${FORMS.join(", ")}`);
  if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(launched)) {
    throw new Error(`${keyOf(cells)}'s launch isn't a month: "${launched}"`);
  }
  return [maker, model, form, `${launched}-01`, ...MEASURES.map((name) => measureOf(cells, name))];
}

/** Writes `phones.csv` into the folder `out`, from the compiled table, its quotes and its reasons. */
export function build(out: string): void {
  const rows = recordsOf(join(SOURCES, "phones.csv"), [...HEADER, "notes"]);
  const evidence = recordsOf(join(SOURCES, "evidence.csv"), [
    "maker",
    "model",
    "field",
    "quote",
    "page",
    "snapshot",
  ]);
  const excluded = recordsOf(join(SOURCES, "excluded.csv"), ["maker", "model", "reason"]);
  checkCovered(rows, excluded);
  const output = rows.map(rowOf);
  checkEvidence(rows, evidence);
  writeCsv(
    join(out, "phones.csv"),
    HEADER,
    output.toSorted(
      (a, b) =>
        String(a[0]).localeCompare(String(b[0])) ||
        String(a[3]).localeCompare(String(b[3])) ||
        String(a[1]).localeCompare(String(b[1])),
    ),
  );
}
