/** @prose
 * # Coverage
 *
 * What each dataset covers, on [the axes](../docs/design.md#coverage) the collection grows by. That's
 * its shape, the tasks it serves and the hazards it holds. [The page](./page.ts) of each dataset
 * prints its line, and [the index](../data/README.md) lists them all.
 *
 * It's stated here and not in the descriptor, since visframe's `DATA` language has no word for it.
 * The shapes and tasks are fixed sets, so a word outside them fails to compile. A hazard is a phrase.
 */

/** What a dataset's rows are together. */
export type Shape =
  | "cross-section"
  | "time series"
  | "panel"
  | "repeated cross-section"
  | "network"
  | "tree"
  | "geography";

/** What a reader asks of the chart. */
export type Task =
  | "overview"
  | "distribution"
  | "correlation"
  | "groups"
  | "extremes"
  | "trend"
  | "composition"
  | "hierarchy"
  | "flow"
  | "spatial";

/** A dataset's place on the axes. Its scale is its rows, which the page counts. */
export interface Coverage {
  shape: Shape;
  tasks: readonly [Task, ...Task[]];
  hazards: readonly string[];
}

/** Each dataset's coverage, by its slug. */
export const COVERAGE: Readonly<Record<string, Coverage>> = {
  oscars: {
    shape: "cross-section",
    tasks: ["groups", "distribution", "trend"],
    hazards: ["a list in one column", "groups that overlap"],
  },
  languages: {
    shape: "cross-section",
    tasks: ["groups", "distribution", "extremes"],
    hazards: ["a list in one column", "groups that overlap", "a city's name in two states"],
  },
  census: {
    shape: "cross-section",
    tasks: ["groups", "composition", "extremes", "hierarchy"],
    hazards: [
      "a rate that needs a weight",
      "counts from thousands to crores",
      "state names of 2011",
    ],
  },
  diamonds: {
    shape: "cross-section",
    tasks: ["correlation", "distribution", "groups"],
    hazards: ["skew", "points on top of each other", "grades whose order isn't alphabetical"],
  },
  diwali: {
    shape: "time series",
    tasks: ["distribution"],
    hazards: ["dates still to come"],
  },
  migration: {
    shape: "network",
    tasks: ["flow", "extremes", "composition"],
    hazards: ["35 categories at each end", "state names of 2001", "skew"],
  },
  money: {
    shape: "panel",
    tasks: ["composition", "trend", "extremes"],
    hazards: ["values in crore", "financial years", "a missing row that differs from a 0"],
  },
  onion: {
    shape: "panel",
    tasks: ["trend", "extremes", "groups"],
    hazards: ["months with no row", "a rate that doesn't sum"],
  },
  updates: {
    shape: "cross-section",
    tasks: ["distribution", "groups", "trend"],
    hazards: ["empty end dates", "ends still to come"],
  },
  penguins: {
    shape: "cross-section",
    tasks: ["correlation", "distribution", "groups"],
    hazards: ["a trend that reverses within groups", "empty cells"],
  },
  phones: {
    shape: "cross-section",
    tasks: ["correlation", "groups", "extremes"],
    hazards: ["empty cells for one maker", "numbers in a few fixed steps", "prices in lakh"],
  },
  monsoon: {
    shape: "time series",
    tasks: ["trend", "composition", "extremes"],
    hazards: ["a long series with a strong season"],
  },
  heat: {
    shape: "time series",
    tasks: ["trend", "extremes", "distribution"],
    hazards: ["a slow trend under a strong season", "values on both sides of 0"],
  },
  weather: {
    shape: "panel",
    tasks: ["trend", "groups", "extremes", "distribution"],
    hazards: ["days with no record", "a 0 that can mean not reported", "skew"],
  },
  flights: {
    shape: "network",
    tasks: ["flow", "extremes", "composition", "hierarchy"],
    hazards: ["skew", "many categories at each end", "airlines with no passengers"],
  },
  quakes: {
    shape: "cross-section",
    tasks: ["spatial", "correlation", "distribution", "groups", "extremes", "trend"],
    hazards: [
      "a wide table",
      "many empty cells",
      "empty that can mean none or not known",
      "strong skew",
      "places in untidy capitals",
    ],
  },
  countries: {
    shape: "cross-section",
    tasks: ["correlation", "distribution", "groups", "extremes", "hierarchy"],
    hazards: [
      "a very wide table",
      "empty cells",
      "a row that mixes years",
      "rates that need a weight",
      "percents above 100",
    ],
  },
  gapminder: {
    shape: "panel",
    tasks: ["correlation", "trend", "groups", "distribution"],
    hazards: ["a rate that needs a weight", "skew", "estimates beside records"],
  },
  roads: {
    shape: "time series",
    tasks: ["correlation", "trend", "extremes"],
    hazards: [
      "a path that turns back",
      "gaps of ten years, then none",
      "empty cells in the last years",
    ],
  },
  prices: {
    shape: "panel",
    tasks: ["trend", "groups", "extremes"],
    hazards: [
      "an index whose level doesn't compare goods",
      "lines to rebase at a common start",
      "sharp spikes",
    ],
  },
  power: {
    shape: "panel",
    tasks: ["composition", "trend", "groups", "hierarchy"],
    hazards: ["skew", "a source with no row where it made nothing", "financial years"],
  },
  jobs: {
    shape: "panel",
    tasks: ["composition", "trend", "correlation", "hierarchy"],
    hazards: ["uneven gaps between years", "shares that don't sum over years", "empty cells"],
  },
  pockets: {
    shape: "cross-section",
    tasks: ["groups", "correlation", "distribution"],
    hazards: ["two groups that hardly overlap", "sizes that don't sum"],
  },
  shades: {
    shape: "cross-section",
    tasks: ["groups", "distribution", "extremes"],
    hazards: ["a colour as data", "groups from 2 to 42 rows", "a hue that wraps around"],
  },
  tigers: {
    shape: "panel",
    tasks: ["trend", "groups", "extremes", "spatial"],
    hazards: ["a missing row that differs from a 0", "one state in two landscapes", "skew"],
  },
  hours: {
    shape: "cross-section",
    tasks: ["composition", "groups"],
    hazards: ["parts that sum to 24", "averages that need a weight"],
  },
  censor: {
    shape: "cross-section",
    tasks: ["groups", "composition", "distribution", "trend"],
    hazards: ["a list in one column", "empty cells", "skew", "labels a model gave"],
  },
  film: {
    shape: "cross-section",
    tasks: ["trend", "composition", "groups", "distribution"],
    hazards: ["a count repeated on each row", "directors who work together", "levels in an order"],
  },
  cricket: {
    shape: "panel",
    tasks: ["trend", "correlation", "extremes", "groups", "distribution"],
    hazards: ["many short lines", "skew", "a 0 that means didn't bowl", "teams that change names"],
  },
  metro: {
    shape: "network",
    tasks: ["spatial", "flow", "overview"],
    hazards: ["an order to join by", "stations on two lines", "long names"],
  },
  stars: {
    shape: "cross-section",
    tasks: ["groups", "distribution", "extremes"],
    hazards: ["levels whose order isn't alphabetical", "skew", "names that repeat"],
  },
  tongues: {
    shape: "tree",
    tasks: ["hierarchy", "composition", "extremes"],
    hazards: ["skew", "a child with its parent's name", "parents with one child"],
  },
  basket: {
    shape: "tree",
    tasks: ["hierarchy", "composition", "extremes"],
    hazards: [
      "a deep tree",
      "parents with one child",
      "codes that look like numbers",
      "names that repeat",
      "skew",
      "sizes on the end rows alone",
    ],
  },
  mughals: {
    shape: "tree",
    tasks: ["hierarchy", "trend", "overview"],
    hazards: ["a deep and narrow tree", "empty years", "reigns of less than a year"],
  },
  mahabharata: {
    shape: "network",
    tasks: ["overview", "groups", "flow", "extremes"],
    hazards: ["a dense network", "links with no direction", "one character with many names"],
  },
  alphabet: {
    shape: "cross-section",
    tasks: ["extremes", "distribution"],
    hazards: ["an order that differs from the size"],
  },
  sample: {
    shape: "cross-section",
    tasks: ["groups", "composition"],
    hazards: ["a field with one value"],
  },
  trade: {
    shape: "panel",
    tasks: ["trend", "composition", "groups"],
    hazards: ["values on both sides of 0", "financial years"],
  },
};

/** A dataset's coverage, failing when none is stated. */
export function coverageOf(slug: string): Coverage {
  const coverage = COVERAGE[slug];
  if (coverage === undefined) throw new Error(`pipeline/coverage.ts states nothing for ${slug}`);
  return coverage;
}
