# Plan

What's next, in order, and what works now.

## Next, in order

- [ ] Agree the verdicts for `cars` and `onion` in [the candidates](candidates.md#own), one at a time.
- [ ] Bring in `onion` and `cars`, each from its source, as agreed.
- [ ] Draw the [coverage](design.md#coverage) matrix on the site, with a page for each dataset.
- [ ] Review [the later batches](candidates.md#later), by shape.

## Where it is

- **Started.** It follows [craftz's rules](https://craftz.amitkaps.com/docs/rules.md), as a package with a static site.
- **Made from source.** Each dataset's script writes its CSV, and [the checks](../tests/data.test.ts) rebuild each one and its Data Package and compare the bytes, as [built and checked](design.md#built-checked) says.
- **Two datasets.** [`sample`](candidates.md#sample) and [`money`](candidates.md#money) are made and checked. Money reads its pinned XLSX.

## Later

- Visframe takes up the package in place of its own copies, as its own change.
- uv joins the toolchain with the first source that only Python reads well, as [Python only to extract](design.md#python-extract) says.

## Open questions

- None yet.
