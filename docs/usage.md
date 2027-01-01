# Usage

## Install

```sh
pnpm add @amitkaps/datasets
```

It runs in browsers, and in the Node that `engines` in its `package.json` names.

{#dataset}

## Load a dataset

Each dataset has its own import, so an app holds only the ones it names.

```ts
import { csv, data } from "@amitkaps/datasets/money";
```

`csv` is the rows, as text with a header. `data` is [the descriptor](design.md#descriptor), which says what each field means, in the language visframe reads. [The data](../data/README.md) lists every name.

{#list}

## List them all

The list says what each dataset is, for a menu or a gallery, and holds no rows. `load` fetches one when it's picked, and a bundler keeps each in a file of its own.

```ts
import { datasets } from "@amitkaps/datasets/list";

for (const { slug, label, rows, licence } of datasets) console.log(slug, label, rows, licence);

const { csv, data } = await datasets[0].load();
```

Each also states its `about`, `credit`, `url`, `fields` and `bytes`. Print the credit and the licence beside a chart, since most of the licences ask for it.

{#files}

## Use the files

The CSVs and the descriptors are in the package as files too, for a tool that isn't JavaScript. A bundler finds one at `@amitkaps/datasets/money.csv` or `@amitkaps/datasets/money.data`. In an installed copy they're under `dist/data/`, and a web page can read them from a CDN that serves npm.

```
https://cdn.jsdelivr.net/npm/@amitkaps/datasets@0.1/dist/data/money.csv
```

{#generate}

## Generate a table

Make a table from its fields, a number of rows and a seed.

```ts
import { category, cycle, date, level, number, rise, table } from "@amitkaps/datasets";

const sales = table(
  {
    date: date({ each: 3 }),
    shop: category({ levels: 3, prefix: "shop-", each: 1 }),
    value: number({
      from: 95,
      to: 105,
      plus: [rise("date", 20), cycle("date", 6), level("shop", 1, 30)],
    }),
  },
  { rows: 300, seed: 1 },
);
```

Each shop has a value a day, which rises by 20, waves each week and is 30 higher in one shop. [Fields](../src/fields.ts) and [parts](../src/parts.ts) list the rest.

A table asked for often has a name.

```ts
import { recipes } from "@amitkaps/datasets";

recipes.spread(1001); // 1,001 values at equal steps
recipes.wide(50, { rows: 10000 }); // 25 numbers and 25 categories
recipes.areas(100); // a width, a height and the area they make
recipes.stages(5); // links through three stages, with amounts that add up
recipes.leaves(31); // a tree with values only at its ends
recipes.messy(100); // dates in three forms, amounts like ₹8,70,723.17, and words among numbers
```

Make your own the same way. Each form is named by how it writes one value, and a field left unwritten gives the clean values for the same seed.

```ts
import { category, linksOf, mixed, number, table, written } from "@amitkaps/datasets";

const messy = table(
  {
    price: written(number({ to: 5000 }), ["$1,234,567.50", "1,234,567.5"]),
    score: mixed(number(), category({ levels: ["N/A", "-"] }), 5),
  },
  { rows: 100 },
);

const orders = table(
  {
    region: category({ levels: 3, prefix: "region-" }),
    shop: category({ levels: 4, prefix: "shop-" }),
    amount: number({ step: 1 }),
  },
  { rows: 200 },
);
const links = linksOf(orders, ["region", "shop"], "amount"); // origin, destination and value
```

[A test pair](design.md#pairs) is two tables that differ in one known way. Draw both with the same chart, and compare them with what `look` says.

```ts
import { pair, pairIds } from "@amitkaps/datasets";

const { before, after, look } = pair("second-peak", { rows: 300 });
pairIds("network"); // ["hub", "islands", "links-shuffled"]
```

## For agents

What an agent using datasets should know, as a snippet to copy into its instructions.
