# Usage

## Install

```sh
pnpm add @amitkaps/datasets
```

It needs the Node that `engines` in its `package.json` names, the Node it's built and tested on.

## Use

The package makes [test pairs](design.md#pairs), two datasets that differ in one known way.

```ts
import { numberPair, seriesPairs } from "@amitkaps/datasets";

const pair = numberPair("second-peak", { rows: 300, seed: 1 });
pair.before; // [{ value: 65.07 }, …], one peak
pair.after; // the same mean and spread, with two peaks
pair.expect; // "shows", so a good chart looks different after

seriesPairs(); // every pair of a number over time
```

Draw `before` and `after` with the same chart, and compare them with what `pair.look` says.

## For agents

What an agent using datasets should know, as a snippet to copy into its instructions.
