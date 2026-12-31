/** @prose
 * # Packing the datasets
 *
 * Writes each dataset into the package beside the generator, as [the package](../docs/design.md#package)
 * says. A dataset is a module that exports its CSV and its descriptor as text, and the same two as
 * files. [The list](../docs/usage.md#list) is a module that names every one and loads it when asked.
 *
 * It's a plugin of the build and not a step after it, so publint reads the files the package's
 * `exports` name. The files under `data/` are read as they're committed, so nothing is built twice.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { readCsv } from "./csv.ts";
import { DATA, paths, slugs } from "./datasets.ts";
import { type Descriptor, parseDescriptor } from "./descriptor.ts";

/** The files of the package, each path in `dist` and its text. */
type Files = Record<string, string>;

const text = (value: unknown): string => JSON.stringify(value);

const statement = ({ statements }: Descriptor, head: string): string =>
  statements[head]?.join(" ") ?? "";

/** What the list says of a dataset, as an object's source, with how to load it. */
function entryOf(slug: string, csv: string, descriptor: Descriptor): string {
  const [credit = "", , url = ""] = descriptor.statements.CREDIT ?? [];
  const facts = {
    slug,
    label: statement(descriptor, "LABEL"),
    about: statement(descriptor, "ABOUT"),
    credit,
    url,
    licence: statement(descriptor, "LICENSE"),
    rows: readCsv(csv).length - 1,
    fields: descriptor.fields.map((field) => field.name),
    bytes: Buffer.byteLength(csv),
  };
  const stated = Object.entries(facts).map(([name, value]) => `${name}: ${text(value)}`);
  return `  { ${stated.join(", ")}, load: () => import("./${slug}.js") },\n`;
}

const MODULE_TYPES = `/** The rows, as the text of a CSV with a header. */
export declare const csv: string;
/** What the rows are and what each field means, as the text of a descriptor. */
export declare const data: string;
`;

const listTypes = (names: readonly string[]): string => `/** A dataset's name in the package. */
export type Slug = ${names.map(text).join(" | ")};
/** A dataset's files, as text. */
export interface Files {
  /** The rows, as the text of a CSV with a header. */
  readonly csv: string;
  /** What the rows are and what each field means, as the text of a descriptor. */
  readonly data: string;
}
/** What the list says of a dataset, without loading its rows. */
export interface Dataset {
  readonly slug: Slug;
  /** Its name for a reader. */
  readonly label: string;
  /** What its rows are, in a sentence or two. */
  readonly about: string;
  /** Who to credit. */
  readonly credit: string;
  /** Where its source is. */
  readonly url: string;
  /** Its licence, as an SPDX id where it has one. */
  readonly licence: string;
  /** How many rows it has. */
  readonly rows: number;
  /** Its fields' names, in order. */
  readonly fields: readonly string[];
  /** The size of its CSV. */
  readonly bytes: number;
  /** Loads its files. */
  readonly load: () => Promise<Files>;
}
/** Every dataset, by name. */
export declare const datasets: readonly Dataset[];
`;

/** Every file the package holds for the datasets, by its path in `dist`. */
export function packed(): Files {
  const files: Files = {};
  let entries = "";
  for (const slug of slugs()) {
    const { csv, data } = paths(slug);
    const rows = readFileSync(csv, "utf8");
    const descriptor = readFileSync(data, "utf8");
    files[`data/${slug}.csv`] = rows;
    files[`data/${slug}.data`] = descriptor;
    files[`data/${slug}.js`] =
      `export const csv = ${text(rows)};\nexport const data = ${text(descriptor)};\n`;
    files[`data/${slug}.d.ts`] = MODULE_TYPES;
    const licence = join(DATA, slug, "sources", "LICENSE");
    if (existsSync(licence)) files[`data/${slug}.LICENSE`] = readFileSync(licence, "utf8");
    entries += entryOf(slug, rows, parseDescriptor(descriptor, data));
  }
  files["data/list.js"] = `export const datasets = [\n${entries}];\n`;
  files["data/list.d.ts"] = listTypes(slugs());
  return files;
}

/** The build's plugin, which adds the datasets' files to the package. */
export const datasets = {
  name: "datasets",
  generateBundle(this: {
    emitFile: (file: { type: "asset"; fileName: string; source: string }) => string;
  }): void {
    for (const [fileName, source] of Object.entries(packed())) {
      this.emitFile({ type: "asset", fileName, source });
    }
  },
};
