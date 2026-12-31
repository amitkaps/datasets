/** @prose
 * # A dataset's page
 *
 * Makes each dataset's `README.md`, its page on the site, and the index of them all, as
 * [the pages](../docs/design.md#pages) says. A page is made from the descriptor, the CSV and
 * [the coverage](./coverage.ts), so it can't drift from the data, and it's never edited.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { coverageOf } from "./coverage.ts";
import { readCsv } from "./csv.ts";
import { DATA, paths, slugs } from "./datasets.ts";
import { type Descriptor, type Field, readDescriptor } from "./descriptor.ts";

const RAW = "https://raw.githubusercontent.com/amitkaps/datasets/main";

/** How many of a dataset's rows its page shows. */
const SHOWN = 8;

/** Where a dataset's review sits in the candidates, when it isn't under its slug. */
const REVIEWS: Readonly<Record<string, string>> = {
  "onion-monthly": "onion",
  "rainfall-india": "monsoon",
};

const escaped = (text: string): string => text.replaceAll(/[\\|*_[\]<>`$]/g, "\\$&");

/** A Markdown table, its cells already Markdown. */
function table(header: readonly string[], rows: readonly (readonly string[])[]): string {
  const line = (cells: readonly string[]) => `| ${cells.join(" | ")} |`;
  return [line(header), line(header.map(() => "---")), ...rows.map(line)].join("\n");
}

const statement = (descriptor: Descriptor, key: string): string =>
  descriptor.statements[key]?.join(" ") ?? "";

/** The source as a link, when the descriptor says where it is. */
function creditOf(descriptor: Descriptor): string {
  const [title = "", at, url] = descriptor.statements.CREDIT ?? [];
  if (at !== "at" || url === undefined) return escaped(title);
  const address = url.replaceAll("[", "%5B").replaceAll("]", "%5D");
  return `[${escaped(title)}](${address})`;
}

const fieldRow = (field: Field): string[] => [
  `\`${field.name}\``,
  `${field.family} ${field.meaning}`,
  escaped(field.statements.UNIT?.join(" ") ?? ""),
  escaped(field.statements.ABOUT?.join(" ") ?? ""),
];

/** The Markdown of a dataset's page, from its descriptor and its CSV's text. */
export function pageText(descriptor: Descriptor, csv: string): string {
  const { name, fields } = descriptor;
  const { shape, tasks, hazards } = coverageOf(name);
  const [header = [], ...rows] = readCsv(csv);
  const facts = [
    ["Size", `${rows.length.toLocaleString("en-IN")} rows, ${fields.length} fields`],
    ["Shape", shape],
    ["Good for", tasks.join(", ")],
    ["Watch for", hazards.join(", ")],
    ["Source", creditOf(descriptor)],
    ["Licence", statement(descriptor, "LICENSE")],
  ];
  const shown = rows.slice(0, SHOWN).map((row) => row.map(escaped));
  return `# ${statement(descriptor, "LABEL")}

${escaped(statement(descriptor, "ABOUT"))}

${table(["", ""], facts)}

[Download the CSV](${RAW}/data/${name}/${name}.csv), or read [its descriptor](${name}.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#${REVIEWS[name] ?? name}).

## Fields

${table(["Field", "Kind", "Unit", "What it holds"], fields.map(fieldRow))}

## First rows

${table(header, shown)}
`;
}

/** The Markdown of the index, a row for each dataset's descriptor and CSV text. */
export function indexText(datasets: readonly { descriptor: Descriptor; csv: string }[]): string {
  const rows = datasets.map(({ descriptor, csv }) => {
    const { shape, tasks } = coverageOf(descriptor.name);
    return [
      `[${statement(descriptor, "LABEL")}](${descriptor.name}/README.md)`,
      (readCsv(csv).length - 1).toLocaleString("en-IN"),
      shape,
      tasks.join(", "),
    ];
  });
  return `# Data

The datasets, a folder and a page for each. A page says what the rows are, where they came from, what each field holds and what to watch for.

${table(["Dataset", "Rows", "Shape", "Good for"], rows)}

Each folder holds the script that makes the CSV, the CSV, its descriptor and its Data Package, with any snapshots of its sources, as [the layout](../docs/design.md#layout) says. \`pnpm data\` makes this page and each dataset's, so neither is edited by hand.
`;
}

const read = (slug: string) => {
  const { csv, data } = paths(slug);
  return { descriptor: readDescriptor(data), csv: readFileSync(csv, "utf8") };
};

/** The path and text of a dataset's page. */
export function pageOf(slug: string): { path: string; text: string } {
  const { descriptor, csv } = read(slug);
  return { path: join(DATA, slug, "README.md"), text: pageText(descriptor, csv) };
}

/** The path and text of the index, over the datasets already made. */
export function indexOf(): { path: string; text: string } {
  const made = slugs().filter((slug) => existsSync(paths(slug).csv));
  return { path: join(DATA, "README.md"), text: indexText(made.map(read)) };
}
