/** @prose
 * # jobs
 *
 * The share of India's workers and of its economy in each industry, in the years of the job surveys,
 * as [its review](../../docs/candidates.md#jobs) agreed. The source is four charts of Data For India,
 * whose values are kept as one table under `sources/`, and this script pins it.
 *
 * One chart has the workers in every survey year. The others have the economy's shares, by industry
 * for most years and by sector for all. The build stops when a year's workers don't add up to 100, or
 * a sector's industries to the share its sector chart gives.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "shares.csv"),
  sha256: "9cc0bdddb323a63e39d9ebcfd0eded4a1c0f9efeac556666e0a6d34bc7350f7f",
  url: "https://www.dataforindia.com/agriculture-shift/",
};

/** The charts, by what each gives. */
const CHARTS = {
  sectors: "4ef52bb52020495287e108420bc45be6",
  industry: "0aae783fdb27481396a0f0fc47677a38",
  services: "cd0b8cefaef4448181cf87e4efa5b395",
  workers: "b826a004f1d64e3288a7ceaa3011e88d",
} as const;

const HEADER = ["year", "sector", "industry", "workers", "economy"];

/** An industry, with its label in the chart of workers and in the chart of the economy. */
interface Industry {
  name: string;
  sector: string;
  workers: string;
  chart: string;
  economy: string;
}

const same = (sector: string, name: string, chart: string, label = name): Industry => ({
  name,
  sector,
  workers: label,
  chart,
  economy: label,
});

const INDUSTRIES: readonly Industry[] = [
  same("Agriculture", "Agriculture", CHARTS.sectors),
  same("Industry", "Mining", CHARTS.industry),
  same("Industry", "Manufacturing", CHARTS.industry),
  same("Industry", "Utilities", CHARTS.industry),
  same("Industry", "Construction", CHARTS.industry),
  same("Services", "Trade & hotels", CHARTS.services, "Trade & Hotels"),
  same("Services", "Transport & communication", CHARTS.services, "Transport & Communication"),
  {
    name: "Finance & other services",
    sector: "Services",
    workers: "Real Estate, Financial, Professional & Other Services",
    chart: CHARTS.services,
    economy: "Real estate, financial, professional and other services",
  },
];

/** How far a sum of rounded shares may be from its whole, in points. */
const SLACK = 0.1;

/** Writes `jobs.csv` into the folder `out`, by year, then the order of the industries. */
export function build(out: string): void {
  const [, ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const shares = new Map<string, number>();
  for (const [chart, year, indicator, sector, text] of rows) {
    const value = Number(text);
    if (!(value > 0 && value < 100)) throw new Error(`${sector} in ${year} is ${text}`);
    shares.set([chart, year, indicator, sector].join("|"), value);
  }
  const share = (chart: string, year: string, indicator: string, label: string) =>
    shares.get([chart, year, indicator, label].join("|"));

  const years = new Set(
    rows.flatMap(([chart, year]) => (chart === CHARTS.workers && year ? [year] : [])),
  );
  const near = (parts: readonly number[], whole: number | undefined, what: string): void => {
    const sum = parts.reduce((total, part) => total + part, 0);
    if (whole === undefined || Math.abs(sum - whole) > SLACK) {
      throw new Error(`${what} adds up to ${sum}, not ${whole}`);
    }
  };
  const table: Value[][] = [];
  for (const year of years) {
    const found = INDUSTRIES.map((industry) => {
      const workers = share(CHARTS.workers, year, "Employment", industry.workers);
      if (workers === undefined) throw new Error(`${industry.name} has no workers in ${year}`);
      return {
        ...industry,
        share: workers,
        value: share(industry.chart, year, "Economy", industry.economy),
      };
    });
    near(
      found.map((industry) => industry.share),
      100,
      `workers in ${year}`,
    );
    for (const sector of new Set(INDUSTRIES.map((industry) => industry.sector))) {
      const parts = found.filter((industry) => industry.sector === sector);
      const values = parts.flatMap(({ value }) => value ?? []);
      if (values.length === 0) continue;
      if (values.length < parts.length) throw new Error(`${sector} in ${year} is in part`);
      near(values, share(CHARTS.sectors, year, "Economy", sector), `${sector} in ${year}`);
    }
    for (const { name, sector, share: workers, value } of found) {
      table.push([Number(year), sector, name, workers, value ?? ""]);
    }
  }
  writeCsv(join(out, "jobs.csv"), HEADER, table);
}
