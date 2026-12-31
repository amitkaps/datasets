/** @prose
 * # The prices' source
 *
 * Which goods the dataset holds, where [the fetch](fetch.ts) asks for them and where it keeps the
 * two snapshots that [the build](make.ts) pins. One has an index for each month, and the other the
 * Office of the Economic Adviser's own average for each financial year, which the build checks against.
 */
import { join } from "node:path";

/** data.gov.in's Wholesale Price Index, base year 2011-12, by month. */
export const MONTHLY = {
  resource: "239ac3d0-f08d-40d0-b03c-9b7a426a62d5",
  snapshot: join(import.meta.dirname, "sources", "monthly.csv"),
};

/** The same index by year, for calendar years and financial years. */
export const YEARLY = {
  resource: "07b59cc2-3489-4146-9700-c3acc817cf54",
  snapshot: join(import.meta.dirname, "sources", "yearly.csv"),
};

/** Each good's name here, by its code in the index, in the order of the rows. */
export const GOODS: ReadonlyMap<string, string> = new Map([
  ["1101020103", "Onion"],
  ["1101020107", "Tomato"],
  ["1101030001", "Milk"],
  ["1202000002", "Petrol"],
  ["1202000001", "LPG"],
  ["1102010001", "Cotton"],
  ["1322010001", "Gold"],
]);
