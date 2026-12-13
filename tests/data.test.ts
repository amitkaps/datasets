/** @prose
 * # Every dataset
 *
 * Checks each dataset under `data/`, as [built and checked](../docs/design.md#built-checked) says.
 * Its CSV is rebuilt into a temporary folder, and both it and its Data Package must match the
 * committed bytes.
 *
 * Its files are there, and its descriptor names it and makes every required statement. Its CSV is
 * written to the rules, with the descriptor's fields as its header. A category holds only the
 * values its `ORDER` or its `in` lists.
 */
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { afterAll, describe, expect, test } from "vite-plus/test";
import { csvProblems } from "../pipeline/check.ts";
import { readCsv } from "../pipeline/csv.ts";
import { dataPackageText } from "../pipeline/datapackage.ts";
import { buildOf, paths, slugs } from "../pipeline/datasets.ts";
import { readDescriptor, REQUIRED } from "../pipeline/descriptor.ts";

const out = mkdtempSync(join(tmpdir(), "datasets-"));
afterAll(() => rmSync(out, { recursive: true, force: true }));

test("there is a dataset", () => {
  expect(slugs().length).toBeGreaterThan(0);
});

describe.each(slugs())("%s", (slug) => {
  const files = paths(slug);

  test("has its script, CSV, descriptor and Data Package", () => {
    expect(Object.values(files).filter((path) => !existsSync(path))).toEqual([]);
  });

  test("has a descriptor that names it and makes every required statement", () => {
    const descriptor = readDescriptor(files.data);
    expect(descriptor.name).toBe(slug);
    expect(REQUIRED.filter((head) => !(head in descriptor.statements))).toEqual([]);
  });

  test("has a CSV written to the rules, with the descriptor's fields", () => {
    const fields = readDescriptor(files.data).fields.map((field) => field.name);
    expect(csvProblems(readFileSync(files.csv), fields)).toEqual([]);
  });

  test("holds in each category only the values its ORDER or in lists", () => {
    const { fields } = readDescriptor(files.data);
    const [header = [], ...rows] = readCsv(readFileSync(files.csv, "utf8"));
    const stray = fields.flatMap((field) => {
      const [first, ...listed] = field.qualifier;
      const order = field.statements.ORDER ?? (first === "in" ? listed : []);
      const column = header.indexOf(field.name);
      const values = order.length === 0 ? [] : rows.map((row) => row[column] ?? "");
      return values
        .filter((value) => !order.includes(value))
        .map((value) => `${field.name}: ${value}`);
    });
    expect([...new Set(stray)]).toEqual([]);
  });

  test("rebuilds to the same CSV", async () => {
    const folder = mkdtempSync(join(out, `${slug}-`));
    await (
      await buildOf(slug)
    )(folder);
    expect(readFileSync(join(folder, basename(files.csv)), "utf8")).toBe(
      readFileSync(files.csv, "utf8"),
    );
  });

  test("has the Data Package its descriptor makes", () => {
    expect(readFileSync(files.pkg, "utf8")).toBe(dataPackageText(readDescriptor(files.data)));
  });
});
