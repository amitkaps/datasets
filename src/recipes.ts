/** @prose
 * # Recipes
 *
 * Tables asked for often enough to have a name, each a few fields and one number. They cover every
 * generator visframe's guide and speed tests use, so a size limit is tested at the limit and one
 * past it. A table with no recipe is written with [`table`](table.ts), since a recipe only saves
 * typing.
 */
import {
  above,
  category,
  date,
  key,
  link,
  missing,
  mixed,
  number,
  onLeaves,
  parent,
} from "./fields.ts";
import { type Link, linksOf } from "./links.ts";
import { product } from "./parts.ts";
import { type Field, type RowOf, type Fields, table, type Value } from "./table.ts";
import { written } from "./written.ts";

/** India's 28 states, by the names they have now. */
export const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

/** What a wide table states past its columns. */
export interface WideOptions {
  /** 1,000 when left out. */
  readonly rows?: number;
  /** How many columns are numbers, half when left out. The rest are categories. */
  readonly numbers?: number;
  /** How many levels each category has, 8 when left out. */
  readonly levels?: number;
  readonly seed?: number;
}

/** The fields of a wide table, numbers `m0` and on, then categories `c0` and on. */
export function wideFields(numbers: number, categories: number, levels = 8): Record<string, Field> {
  const fields: Record<string, Field> = {};
  for (let i = 0; i < numbers; i++) fields[`m${i}`] = number({ to: 1000 });
  for (let i = 0; i < categories; i++) fields[`c${i}`] = category({ levels, prefix: "v" });
  return fields;
}

const made = <F extends Fields>(fields: F, rows: number): RowOf<F>[] => table(fields, { rows });

/** A table by the one number that sets its size. */
export type Recipe<Row> = (n: number) => Row[];

/** Every named table, with the row each makes. */
export interface Recipes {
  readonly spread: Recipe<{ readonly value: number }>;
  readonly points: Recipe<{ readonly a: number; readonly b: number }>;
  readonly levels: Recipe<{ readonly a: number; readonly b: number; readonly c: string }>;
  readonly tagged: Recipe<{ readonly a: number; readonly b: number; readonly c: string }>;
  readonly gaps: Recipe<{ readonly value: number | null; readonly other: number }>;
  readonly days: Recipe<{ readonly date: string; readonly value: number }>;
  readonly skewed: Recipe<{ readonly value: number }>;
  readonly halves: Recipe<{ readonly value: number; readonly group: string }>;
  readonly grouped: Recipe<{
    readonly date: string;
    readonly value: number;
    readonly group: string;
  }>;
  readonly flows: Recipe<{ readonly first: string; readonly second: string }>;
  readonly edges: Recipe<{ readonly origin: string; readonly destination: string }>;
  readonly tree: Recipe<{
    readonly child: string;
    readonly parent: string;
    readonly value: number;
  }>;
  readonly branches: Recipe<{
    readonly node: string;
    readonly parent: string | null;
    readonly value: number;
  }>;
  readonly leaves: Recipe<{
    readonly node: string;
    readonly parent: string | null;
    readonly value: number | null;
  }>;
  readonly areas: Recipe<{
    readonly width: number;
    readonly height: number;
    readonly area: number;
  }>;
  readonly stages: Recipe<Link>;
  readonly messy: Recipe<{
    readonly date: string;
    readonly amount: string;
    readonly score: number | string;
    readonly size: number | string;
  }>;
  readonly states: Recipe<{ readonly state: string; readonly value: number }>;
  readonly nodes: Recipe<{ readonly node: string }>;
  readonly wide: (columns: number, options?: WideOptions) => Readonly<Record<string, Value>>[];
}

/** Each named table, by the one number that sets its size. */
export const recipes: Recipes = {
  /** `n` values at equal steps. */
  spread: (n: number) => made({ value: number({ shape: "even" }) }, n),
  /** Two unrelated numbers over `n` rows. */
  points: (n: number) => made({ a: number(), b: number() }, n),
  /** Two numbers and a category of `n` levels, over 1,001 rows. */
  levels: (n: number) => made({ a: number(), b: number(), c: category({ levels: n }) }, 1001),
  /** Two numbers and a category of `n` levels, over 8 rows. */
  tagged: (n: number) => made({ a: number(), b: number(), c: category({ levels: n }) }, 8),
  /** A hundred rows of a number with `n` of them empty, beside a small whole number. */
  gaps: (n: number) =>
    made({ value: missing(number(), n), other: number({ to: 4, step: 1 }) }, 100),
  /** `n` days in a row, each with a value. */
  days: (n: number) => made({ date: date(), value: number() }, n),
  /** `n` values, most near 0 and a few far above. */
  skewed: (n: number) => made({ value: number({ shape: "skewed", to: 1000 }) }, n),
  /** `n` values in each of two groups. */
  halves: (n: number) =>
    made({ value: number(), group: category({ levels: ["a", "b"], each: 1 }) }, n * 2),
  /** Two groups over `n` days, each with a value. */
  grouped: (n: number) =>
    made(
      {
        date: date({ each: 2 }),
        value: number(),
        group: category({ levels: ["a", "b"], each: 1 }),
      },
      n * 2,
    ),
  /** Two categories of `n` levels over 1,000 rows, with no name in both, so they flow. */
  flows: (n: number) =>
    made(
      { first: category({ levels: n, prefix: "a" }), second: category({ levels: n, prefix: "b" }) },
      1000,
    ),
  /** Two links from each of `n` nodes, each pair once. */
  edges: (n: number) =>
    made(
      {
        origin: category({ levels: n, prefix: "n", each: 1 }),
        destination: link("origin", { nodes: n }),
      },
      n * 2,
    ),
  /** Forty children in `n` parents, each with a value. */
  tree: (n: number) =>
    made({ child: key("c"), parent: above("child", n), value: number({ from: 1 }) }, 40),
  /** `n` nodes, each naming its parent, two to a parent. */
  branches: (n: number) =>
    made({ node: key(), parent: parent("node"), value: number({ from: 1 }) }, n),
  /** `n` nodes, each naming its parent, with a value only on those that are no one's parent. */
  leaves: (n: number) =>
    made(
      {
        node: key(),
        parent: parent("node"),
        value: onLeaves(number({ from: 1 }), "node", "parent"),
      },
      n,
    ),
  /** `n` widths and heights, unrelated, each with the area the two make. */
  areas: (n: number) =>
    made(
      {
        width: number({ from: 1, to: 10, step: 0.1 }),
        height: number({ from: 1, to: 10, step: 0.1 }),
        area: number({ from: 0, to: 0, plus: [product("width", "height")] }),
      },
      n,
    ),
  /** The links of 1,000 rows through three stages of `n` nodes, with amounts that add up. */
  stages: (n: number) =>
    linksOf(
      made(
        {
          first: category({ levels: n, prefix: "a" }),
          second: category({ levels: n, prefix: "b" }),
          third: category({ levels: n, prefix: "c" }),
          amount: number({ from: 1, step: 1 }),
        },
        1000,
      ),
      ["first", "second", "third"],
      "amount",
    ),
  /**
   * `n` rows as a real file holds them. Dates come in three forms and amounts with a sign and
   * commas. A tenth of the scores say "N/A", and a tenth of the sizes are words.
   */
  messy: (n: number) =>
    made(
      {
        date: written(date(), ["31/12/2024", "31 Dec 2024", "Dec 31, 2024"]),
        amount: written(number({ from: 1000, to: 1_000_000 }), "₹12,34,567.50"),
        score: mixed(number({ step: 1 }), category({ levels: ["N/A"] }), Math.ceil(n / 10)),
        size: mixed(number(), category({ levels: ["small", "large"] }), Math.ceil(n / 10)),
      },
      n,
    ),
  /** `n` rows over India's states in turn, each with a value. */
  states: (n: number) => made({ state: category({ levels: STATES, each: 1 }), value: number() }, n),
  /** `n` nodes, the keys that `edges(n)` links. */
  nodes: (n: number) => made({ node: key() }, n),
  /** Many columns, half numbers and half categories, to test speed. */
  wide: (columns: number, options: WideOptions = {}): Readonly<Record<string, Value>>[] => {
    const { rows = 1000, numbers = Math.floor(columns / 2), levels = 8, seed = 1 } = options;
    if (numbers > columns) throw new Error(`${columns} columns can't hold ${numbers} numbers`);
    return table(wideFields(numbers, columns - numbers, levels), { rows, seed });
  },
};
