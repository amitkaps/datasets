# Usage

## Install

```sh
pnpm add @amitkaps/datasets
```

It needs the Node that `engines` in its `package.json` names, the Node it's built and tested on.

## Use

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
```

[A test pair](design.md#pairs) is two tables that differ in one known way. Draw both with the same chart, and compare them with what `look` says.

```ts
import { pair, pairIds } from "@amitkaps/datasets";

const { before, after, look } = pair("second-peak", { rows: 300 });
pairIds("network"); // ["hub", "islands", "links-shuffled"]
```

## For agents

What an agent using datasets should know, as a snippet to copy into its instructions.
