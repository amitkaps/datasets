/** @prose
 * # The packed datasets
 *
 * That [the package's files](../pipeline/pack.ts) hold every dataset as it's committed, that each
 * module runs, and that the package stays within its size.
 */
import { readFileSync } from "node:fs";
import { expect, test } from "vite-plus/test";
import { paths, slugs } from "../pipeline/datasets.ts";
import { packed } from "../pipeline/pack.ts";

const files = packed();

/** Runs a packed module from its text, as an app that imports it does. */
const run = async (path: string): Promise<Record<string, unknown>> => {
  const module: unknown = await import(
    `data:text/javascript,${encodeURIComponent(files[path] ?? "")}`
  );
  return { ...(module as Record<string, unknown>) };
};

test.each(slugs())("holds %s as a module and as files", async (slug) => {
  const csv = readFileSync(paths(slug).csv, "utf8");
  const data = readFileSync(paths(slug).data, "utf8");
  expect(await run(`data/${slug}.js`)).toEqual({ csv, data });
  expect(files[`data/${slug}.csv`]).toBe(csv);
  expect(files[`data/${slug}.data`]).toBe(data);
});

test("lists every dataset, with its size and its licence", async () => {
  const { datasets } = (await run("data/list.js")) as { datasets: Record<string, unknown>[] };
  expect(datasets.map((dataset) => dataset.slug)).toEqual(slugs());
  expect(datasets.find((dataset) => dataset.slug === "sample")).toMatchObject({
    label: "Sample",
    credit: "amitkaps/datasets",
    url: "https://github.com/amitkaps/datasets",
    licence: "CC0-1.0",
    rows: 5,
    fields: ["country", "zone", "sales", "profit"],
  });
});

test("names no dataset list, since that's the list's own path", () => {
  expect(slugs()).not.toContain("list");
});

test("ships the notice of each source under the MIT licence", () => {
  const mit = slugs().filter((slug) => files[`data/${slug}.data`]?.includes("LICENSE MIT"));
  expect(mit.filter((slug) => !files[`data/${slug}.LICENSE`]?.includes("Copyright"))).toEqual([]);
});

test("stays under 5 MB unpacked", () => {
  const size = Object.values(files).reduce((sum, file) => sum + Buffer.byteLength(file), 0);
  expect(size).toBeLessThan(5_000_000);
});
