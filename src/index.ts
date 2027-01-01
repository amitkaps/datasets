/** @prose
 * # Making data
 *
 * What the package gives, all of it made from a size and a seed. [`table`](table.ts) makes rows
 * from [fields](fields.ts) and [the parts](parts.ts) that relate them. [`recipes`](recipes.ts) are
 * tables with a name, and [`pair`](pairs/index.ts) gives two that differ in one known way.
 */
export {
  above,
  category,
  type CategoryOptions,
  date,
  type DateOptions,
  key,
  link,
  type LinkOptions,
  missing,
  mixed,
  number,
  type NumberOptions,
  onLeaves,
  parent,
  type Shape,
} from "./fields.ts";
export { type Link, linksOf } from "./links.ts";
export {
  type FamilyName,
  FEWEST,
  type Pair,
  pair,
  pairIds,
  type PairOptions,
} from "./pairs/index.ts";
export type { Row, Rows } from "./pairs/twist.ts";
export {
  bowl,
  cycle,
  jump,
  level,
  levels,
  one,
  type Part,
  product,
  rise,
  type RiseOptions,
  split,
} from "./parts.ts";
export { type Recipe, recipes, type Recipes, STATES, type WideOptions } from "./recipes.ts";
export {
  type Column,
  type Draw,
  type Field,
  type Fields,
  type RowOf,
  type Size,
  table,
  type Value,
} from "./table.ts";
export { type DateForm, type NumberForm, written } from "./written.ts";
