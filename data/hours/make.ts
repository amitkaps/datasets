/** @prose
 * # hours
 *
 * The hours women and men spend on each activity of a day, as
 * [its review](../../docs/candidates.md#hours) agreed. The source is a chart of Data For India, whose
 * values are kept as a table under `sources/`, and this script pins it.
 *
 * It only shortens the names and puts women first. The build stops when a group's hours don't add
 * up to a whole day.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "hours.csv"),
  sha256: "b80a0d4f3689c4e9257b2d1e3d230a24ef7a511070e968df9bf48e4ee32dbb74",
  url: "https://www.dataforindia.com/time-use/",
};

const GENDERS = [
  ["women", "Female"],
  ["men", "Male"],
] as const;

const WORK = [
  ["inside", "In labour force"],
  ["outside", "Out of labour force"],
] as const;

/** Each activity's name here, and in the source. */
const ACTIVITIES = [
  ["Paid work", "Mean Employment And Related Activities"],
  ["Unpaid work", "Mean Unpaid Caregiving And Domestic Work"],
  ["Study", "Mean Learning"],
  ["Socialising", "Mean Socialising"],
  ["Leisure", "Mean Leisure"],
  ["Self-care", "Mean Self Care And Maintenance (Excluding Sleep)"],
  ["Sleep", "Mean Sleep And Related Activities"],
] as const;

const DAY = 24;

/** How far a group's rounded hours may be from a day. */
const SLACK = 0.01;

/** Writes `hours.csv` into the folder `out`, by gender, then labour force, then activity. */
export function build(out: string): void {
  const [, ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const table: Value[][] = [];
  for (const [gender, sourceGender] of GENDERS) {
    for (const [work, sourceWork] of WORK) {
      let sum = 0;
      for (const [activity, sourceActivity] of ACTIVITIES) {
        const row = rows.find(
          ([force, who, what]) =>
            force === sourceWork && who === sourceGender && what === sourceActivity,
        );
        const hours = Number(row?.[3]);
        if (!(hours > 0)) throw new Error(`${gender} ${work} have no hours of ${activity}`);
        sum += hours;
        table.push([gender, work, activity, hours]);
      }
      if (Math.abs(sum - DAY) > SLACK) throw new Error(`${gender} ${work} spend ${sum} hours`);
    }
  }
  writeCsv(join(out, "hours.csv"), ["gender", "work", "activity", "hours"], table);
}
