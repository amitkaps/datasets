/** @prose
 * # Onion's markets
 *
 * The markets [onion-monthly](make.ts) keeps, and where their snapshot sits. Each is a large
 * wholesale market with onion prices from about 2002, and together they span the country. Lasalgaon
 * and Pimpalgaon, in Nashik, set the country's price. The rest are the big markets of the regions
 * that eat it, by the name data.gov.in gives each.
 */
import { join } from "node:path";

/** data.gov.in's Variety-wise Daily Market Prices Data of Commodity. */
export const RESOURCE = "35985678-0d79-46b4-9ed6-6f13308a1d24";

/** The kept markets, in the order the snapshot and the table list them. */
export const MARKETS: readonly string[] = [
  "Lasalgaon",
  "Pimpalgaon",
  "Pune",
  "Mumbai",
  "Azadpur",
  "Lucknow",
  "Jaipur (F&V)",
  "Mahuva(Station Road)",
  "Bara Bazar (Posta Bazar)",
  "Bangalore",
  "Hubli (Amaragol)",
  "Kurnool",
  "Bowenpally",
];

/** Every onion record of the kept markets, as fetched. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "onion-daily.csv.gz");
