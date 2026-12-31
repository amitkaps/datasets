/** @prose
 * # Every dataset
 *
 * Checks each dataset under `data/`, as [built and checked](../docs/design.md#built-checked) says.
 * Its CSV is rebuilt into a temporary folder, and it, its Data Package and its page must match
 * the committed bytes.
 *
 * Its files are there, and its descriptor names it and states what [the design](../docs/design.md#states-little)
 * asks. Its CSV is written to the rules, with the descriptor's fields as its header, and each value
 * belongs in its field.
 */
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { afterAll, describe, expect, test } from "vite-plus/test";
import { csvProblems, statementProblems, valueProblems } from "../pipeline/check.ts";
import { CITATIONS } from "../pipeline/citations.ts";
import { COVERAGE } from "../pipeline/coverage.ts";
import { dataPackageText } from "../pipeline/datapackage.ts";
import { buildOf, paths, slugs } from "../pipeline/datasets.ts";
import { readDescriptor } from "../pipeline/descriptor.ts";
import { indexOf, pageOf } from "../pipeline/page.ts";

const out = mkdtempSync(join(tmpdir(), "datasets-"));
afterAll(() => rmSync(out, { recursive: true, force: true }));

test("there is a dataset", () => {
  expect(slugs().length).toBeGreaterThan(0);
});

test("has a stated coverage for each dataset, and no other", () => {
  expect(Object.keys(COVERAGE).toSorted()).toEqual(slugs().toSorted());
});

test("cites only datasets it has", () => {
  expect(Object.keys(CITATIONS).filter((slug) => !slugs().includes(slug))).toEqual([]);
});

test("has the index its datasets make", () => {
  const { path, text } = indexOf();
  expect(readFileSync(path, "utf8")).toBe(text);
});

describe.each(slugs())("%s", (slug) => {
  const files = paths(slug);

  test("has its script, CSV, descriptor and Data Package", () => {
    expect(Object.values(files).filter((path) => !existsSync(path))).toEqual([]);
  });

  test("has a descriptor that names it and states what it should, and no more", () => {
    const descriptor = readDescriptor(files.data);
    expect(descriptor.name).toBe(slug);
    expect(statementProblems(descriptor)).toEqual([]);
  });

  test("has a CSV written to the rules, with the descriptor's fields", () => {
    const fields = readDescriptor(files.data).fields.map((field) => field.name);
    expect(csvProblems(readFileSync(files.csv), fields)).toEqual([]);
  });

  test("holds only values that belong in each field, and no key twice", () => {
    const csv = readFileSync(files.csv, "utf8");
    expect(valueProblems(readDescriptor(files.data), csv)).toEqual([]);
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
    expect(readFileSync(files.pkg, "utf8")).toBe(
      dataPackageText(readDescriptor(files.data), readFileSync(files.csv, "utf8")),
    );
  });
  test("has the page its descriptor and CSV make", () => {
    const { path, text } = pageOf(slug);
    expect(readFileSync(path, "utf8")).toBe(text);
  });
});
