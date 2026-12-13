# Development

How datasets is built and changed. What every repository shares, like the scripts, CI, releases and deploys, is in [craftz's rules](https://craftz.amitkaps.com/docs/rules.md), and isn't repeated here.

## Build and test

```sh
pnpm install
pnpm dev
pnpm verify    # what CI runs
```

## Make and check the data

```sh
pnpm data sample               # make one dataset's CSV and Data Package
pnpm data                      # make every dataset
pnpm test tests/data.test.ts   # check every dataset
```

A new dataset is a folder under `data/` with a `make.ts` that exports `build(out)`, and a descriptor, as [the layout](design.md#layout) says. Make it, then check it, and commit what it made with its script.
