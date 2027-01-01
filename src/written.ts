/** @prose
 * # Cells as people write them
 *
 * A number or a date as text, in the forms real files carry, like `$1,234.50` or `31 Dec 2024`. A
 * tool that reads files meets these long before it draws a chart.
 *
 * Each form is named by how it writes one value, `1234567.5` or 31 December 2024. So a form's name
 * says what it does, and [the tests](../tests/messy.test.ts) hold each to its name.
 */
import { shares, shuffled } from "./random.ts";
import type { Field, Value } from "./table.ts";

/** How a number is written, as each form writes `1234567.5`. */
export type NumberForm =
  | "1,234,567.5"
  | "12,34,567.5"
  | "1.234.567,5"
  | "$1,234,567.50"
  | "₹12,34,567.50";

/** How a date is written, as each form writes 31 December 2024. */
export type DateForm = "31/12/2024" | "12/31/2024" | "2024/12/31" | "31 Dec 2024" | "Dec 31, 2024";

/** Whole digits in threes, or as India groups them, in twos above the last three. */
function grouped(digits: string, mark: string, above: 2 | 3 = 3): string {
  const groups = [digits.slice(-3)];
  for (let end = digits.length - 3; end > 0; end -= above)
    groups.unshift(digits.slice(Math.max(0, end - above), end));
  return groups.join(mark);
}

const NUMBERS: Readonly<
  Record<NumberForm, { mark: string; point: string; above: 2 | 3; sign: string }>
> = {
  "1,234,567.5": { mark: ",", point: ".", above: 3, sign: "" },
  "12,34,567.5": { mark: ",", point: ".", above: 2, sign: "" },
  "1.234.567,5": { mark: ".", point: ",", above: 3, sign: "" },
  "$1,234,567.50": { mark: ",", point: ".", above: 3, sign: "$" },
  "₹12,34,567.50": { mark: ",", point: ".", above: 2, sign: "₹" },
};

/** A number in a form. An amount of money has two decimals, and any other number keeps its own. */
function numberIn(form: NumberForm, value: number): string {
  const { mark, point, above, sign } = NUMBERS[form];
  const size = Math.abs(value);
  const [whole = "", part] = (sign ? size.toFixed(2) : String(size)).split(".");
  const digits = grouped(whole, mark, above) + (part === undefined ? "" : point + part);
  return `${value < 0 ? "-" : ""}${sign}${digits}`;
}

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

const DATES: Readonly<Record<DateForm, (y: string, m: string, d: string) => string>> = {
  "31/12/2024": (y, m, d) => `${d}/${m}/${y}`,
  "12/31/2024": (y, m, d) => `${m}/${d}/${y}`,
  "2024/12/31": (y, m, d) => `${y}/${m}/${d}`,
  "31 Dec 2024": (y, m, d) => `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`,
  "Dec 31, 2024": (y, m, d) => `${MONTHS[Number(m) - 1]} ${Number(d)}, ${y}`,
};

/** An ISO date in a form. */
function dateIn(form: DateForm, value: string): string {
  const [y, m, d, ...rest] = value.split("-");
  if (!y || !m || !d || rest.length > 0 || Number.isNaN(Date.parse(value)))
    throw new Error(`${value} is no date, so it can't be written as ${form}`);
  return DATES[form](y, m, d);
}

const isDateForm = (form: NumberForm | DateForm): form is DateForm => form in DATES;

/**
 * A number or a date as text, in one form, or in each of several for an equal share of the rows.
 * An empty cell stays empty. What other fields read is still the value behind the text.
 */
export function written<T extends number | null>(
  field: Field<T>,
  forms: NumberForm | readonly NumberForm[],
): Field<string | Extract<T, null>>;
export function written<T extends string | null>(
  field: Field<T>,
  forms: DateForm | readonly DateForm[],
): Field<string | Extract<T, null>>;
export function written(
  field: Field,
  forms: NumberForm | DateForm | readonly (NumberForm | DateForm)[],
): Field<string | null> {
  const all = typeof forms === "string" ? [forms] : forms;
  if (all.length === 0) throw new Error("a written field takes one form or more");
  const inForm = (form: NumberForm | DateForm, value: Value): string | null => {
    if (value === null) return null;
    if (isDateForm(form)) return dateIn(form, String(value));
    if (typeof value !== "number") throw new Error(`${value} is no number to write as ${form}`);
    return numberIn(form, value);
  };
  return (draw) => {
    const { values, codes } = field(draw);
    const picks = shuffled(shares(draw.rows, draw.random), draw.random);
    return {
      values: values.map((value, i) => {
        const form = all[Math.floor((picks[i] ?? 0) * all.length)];
        if (form === undefined) throw new Error(`row ${i} drew no form`);
        return inForm(form, value);
      }),
      codes,
    };
  };
}
