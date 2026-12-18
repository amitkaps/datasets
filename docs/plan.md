# Plan

What's next, in order, and what works now.

## Next, in order

- [ ] Bring in [`onion`](candidates.md#onion) from data.gov.in, a monthly table by market. It waits on a working data.gov.in key in the cloud environment.
- [ ] Draw the [coverage](design.md#coverage) matrix on the site, with a page for each dataset.
- [ ] Review [the later batches](candidates.md#later), by shape.

## Where it is

- **Started.** It follows [craftz's rules](https://craftz.amitkaps.com/docs/rules.md), as a package with a static site.
- **Made from source.** Each dataset's script writes its CSV, and [the checks](../tests/data.test.ts) rebuild each one and its Data Package and compare the bytes, as [built and checked](design.md#built-checked) says.
- **Five datasets.** [`sample`](candidates.md#sample), [`money`](candidates.md#money), [`phone-support`](candidates.md#phone-support), [`phones`](candidates.md#phones) and [`diwali`](candidates.md#diwali) are made and checked. Money reads its pinned XLSX, and phone-support its files from one commit of endoflife.date. Phones is compiled, with a quote for each figure, and checked against phone-support's list of models. Diwali reads a table that Python extracted, run with uv.

## Later

- The first version goes on npm by hand only once there are enough datasets to use. Until then the package stays unpublished, and the release workflow stops before it stages anything.
- Visframe takes up the package in place of its own copies, as its own change.

## Open questions

- None yet.
