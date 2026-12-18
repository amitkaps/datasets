/** @prose
 * # India's rainfall source
 *
 * Where [the fetch](fetch.ts) asks for India's rainfall and where it keeps the snapshot that
 * [the build](make.ts) pins.
 */
import { join } from "node:path";

/** data.gov.in's All India area weighted monthly, seasonal and annual rainfall from 1901-2015. */
export const RESOURCE = "722e2530-dcb1-4104-bd8f-5a0b22e68999";

/** The snapshot of every year's record, as the API gave it. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "rainfall-india.csv");
