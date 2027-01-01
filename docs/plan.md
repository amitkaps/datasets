# Plan

What's next, in order, and what works now. The next release is 0.6.0, which generates products, flows through stages, trees with values at their ends and messy cells.

## Next, in order

- [ ] Draw the [coverage](design.md#coverage) matrix on the site, from [each dataset's stated coverage](../pipeline/coverage.ts).
- [ ] Review [the later batches](candidates.md#later), by shape.
- [ ] Draw every [test pair](design.md#pairs) on the site, before and after, with what to look for.

## Where it is

- **Started.** It follows [craftz's rules](https://craftz.amitkaps.com/docs/rules.md), as a package with a static site.
- **Made from source.** Each dataset's script writes its CSV, and [the checks](../tests/data.test.ts) rebuild each one and its Data Package and compare the bytes, as [built and checked](design.md#built-checked) says.
- **A page each.** Each dataset has [its page](design.md#pages) on the site, and [the index](../data/README.md) lists them.
- **Thirty-eight datasets.** [`sample`](candidates.md#sample), [`money`](candidates.md#money), [`updates`](candidates.md#updates), [`phones`](candidates.md#phones), [`diwali`](candidates.md#diwali) and [`onion`](candidates.md#onion) are made and checked. Money reads its pinned XLSX, and `updates` reads files from one commit of endoflife.date. Phones is compiled, with a quote for each figure, and checked against the list of models in `updates`. Diwali reads a table that Python extracted, run with uv. Onion reads a gzipped snapshot of data.gov.in's daily prices for 13 markets. [`monsoon`](candidates.md#monsoon), [`migration`](candidates.md#migration), [`languages`](candidates.md#languages), [`census`](candidates.md#census) and [`trade`](candidates.md#trade) read snapshots of data.gov.in's tables, and [`oscars`](candidates.md#oscars) one of Wikidata's. [`penguins`](candidates.md#penguins) and [`diamonds`](candidates.md#diamonds) read tables committed from the R packages that made them known. [`heat`](candidates.md#heat) and [`flights`](candidates.md#flights) read data.gov.in too, [`weather`](candidates.md#weather) reads NOAA's daily summaries and [`quakes`](candidates.md#quakes) its earthquake database, and [`gapminder`](candidates.md#gapminder) one commit of Gapminder's tables. [`countries`](candidates.md#countries) reads the World Bank's indicators. [`roads`](candidates.md#roads) and [`power`](candidates.md#power) read data.gov.in, and [`jobs`](candidates.md#jobs) the values of Data For India's charts, as [`hours`](candidates.md#hours) does. [`prices`](candidates.md#prices) and [`tigers`](candidates.md#tigers) read data.gov.in, [`pockets`](candidates.md#pockets), [`shades`](candidates.md#shades) and [`film`](candidates.md#film) The Pudding's tables, and [`censor`](candidates.md#censor) a sample of CBFC Watch's. [`cricket`](candidates.md#cricket) adds up Cricsheet's record of every ball. [`metro`](candidates.md#metro) reads one commit of a timetable feed, and [`stars`](candidates.md#stars) The Pudding's table. [`basket`](candidates.md#basket) reads the statistics ministry's XLSX, [`tongues`](candidates.md#tongues) a table from the census's site, and [`mughals`](candidates.md#mughals) two from Wikidata. [`alphabet`](candidates.md#alphabet) and [`mahabharata`](candidates.md#mahabharata) are counted from books in the public domain.
- **A package to import.** [Each dataset](usage.md#dataset) has its own import, beside [a list of them all](usage.md#list) and [the files](usage.md#files).
- **Used by visframe.** Its samples, stories, examples and gallery are written from the package, so a change here reaches it with a release.
- **One generator.** [Fields, parts and recipes](design.md#generator) make any table from a size and a seed. [Test pairs](design.md#pairs) cover eleven families of data, each pair checked in its rows.

## Later

## Open questions

- None yet.
