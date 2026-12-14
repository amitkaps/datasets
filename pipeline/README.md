# Pipeline

The TypeScript every dataset's script shares, and what the checks call. `pnpm data <slug>` runs [make.ts](make.ts) to make a dataset's CSV and Data Package, and [the tests](../tests/data.test.ts) check every one. `pnpm recheck <slug>` runs [recheck.ts](recheck.ts) by hand, to confirm a compiled dataset's quotes are still on their archived pages.
