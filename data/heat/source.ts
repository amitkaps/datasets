/** @prose
 * # The heat's sources
 *
 * Where [the fetch](fetch.ts) asks for India's temperatures and where it keeps the snapshots that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** A table of data.gov.in, and the snapshot of every record in it, as the API gave them. */
interface Table {
  resource: string;
  snapshot: string;
}

/** IMD's monthly mean temperature of India, 1901 to 2021. */
export const MEAN: Table = {
  resource: "08d46edd-f960-43b9-912b-271e22836976",
  snapshot: join(import.meta.dirname, "sources", "mean.csv"),
};

/** IMD's monthly minimum temperature of India, 1901 to 2021. */
export const LOW: Table = {
  resource: "75f1818d-0a88-4e3e-9fe4-7dc1c00c224d",
  snapshot: join(import.meta.dirname, "sources", "minimum.csv"),
};
