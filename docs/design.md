# Design

Datasets for visualisation, chosen to cover the shapes, tasks and hazards a chart meets, with Indian datasets beside the global ones. Each dataset is made from its source by a script in this repository, so every file can be rebuilt and checked. Each one is reviewed on its own before it lands.

{#what-it-is}

## What it is

A collection of datasets, each a CSV with a descriptor beside it, published as a package and shown on a site. The package serves the files and the generators. The site is a catalogue, with one page for each dataset and the coverage it adds.

It grew out of the datasets that [visframe](https://github.com/amitkaps/visframe) holds in five places and the teaching data spread over older repositories. Visframe takes it up later, as its own change. Until then nothing here is shaped by visframe's needs alone.

{#why}

## Why

Collections like vega-datasets grew by accident, each dataset added because an example needed it. So they hold several weather series and almost no trees or flows. This collection grows by coverage instead. A dataset earns its place by filling a gap the others leave.

Indian data has shapes and hazards that Western collections never test. Lakh and crore grouping, the April to March financial year and states that split or merged all break tools that work on US data. An Indian dataset here is chosen to test these, not only to change the place names.

{#coverage}

## Coverage

Four axes say what a dataset covers. The words for shape and task follow [visframe's shapes](https://github.com/amitkaps/visframe/blob/main/docs/areas/recommender/shapes.md), so the two can be read together.

- [**Shape.**]{#shape} What the rows are together. It's one of a cross-section, a time series, a panel, a repeated cross-section, a network, a tree or a geography.
- [**Task.**]{#task} What a reader asks of the chart. It's one of overview, distribution, correlation, groups, extremes, trend, composition, hierarchy, flow or spatial.
- [**Hazard.**]{#hazard} What breaks a tool that reads the file. Examples are codes that look like numbers, placeholders for a missing value, rates that need a weight, skew, gaps, mixed date formats, wide tables and many categories. Indian number formats and the financial year are hazards too.
- [**Scale.**]{#scale} How big it is. It's tiny when it fits on a slide, medium when it can be read row by row in a browser, and large when it tests speed.

The cells of shape by task form the matrix that the site draws. A cell with no dataset is a gap, and a gap is filled by a real dataset where one fits, or by a generator where none does.

{#from-source}

## From source to CSV

Every committed CSV is the output of a script in this repository, run on a pinned source. Nothing is edited by hand. A reader can rebuild any file and get the same bytes, and `verify` checks that it does.

- [**Pinned sources.**]{#pinned-source} A source is a URL with the sha256 of its bytes, and the commit when it comes from git. A source that changes in place is caught by its sum, never read silently.
- [**Snapshots.**]{#snapshot} A source that's gone, sits behind a form or changes in place is committed as it was fetched, when its licence allows. The Reserve Bank's XLSX is one.
- [**Downloads by hand.**]{#by-hand} A source behind a bot check, like the Reserve Bank's documents, can't be fetched by a script. Its script names the URL and the sum, and asks for the file to be saved where it reads it. The rest runs as for any source.
- [**Compiled sources.**]{#compiled} A small table compiled from published facts, like phones' specifications from their makers' pages, is a source written by hand. Its rows follow a stated rule, checked against a list of what belongs, so nothing is left out unseen. Each figure keeps a short quote from its page and the page's archived copy. The script checks each figure against its quote and writes the CSV, so the output is still never edited. `pnpm recheck` fetches each archived copy and confirms its quote is on it, by hand, since it needs the network.
- [**Scraped politely.**]{#polite} A script that reads a public form asks one page at a time, with a pause between, and keeps each page it fetched as a snapshot. So a rebuild reads the snapshots and asks the site nothing.
- [**Node by default.**]{#node-default} Every script, check and generator is TypeScript on the Node the package names, tested with Vitest in `verify`. The generators ship in the package and run in visframe, so they're TypeScript anyway. One toolchain keeps the checks in craftz's own CI, where they block a merge.
- [**Python only to extract.**]{#python-extract} A source Node reads badly, like a PDF table, R's `.rda` or a shapefile, is extracted with Python, run with uv. Its script only turns the source into a plain table under `sources/`, with no cleaning, and that table is committed as a snapshot. The cleaning stays in TypeScript, so CI rebuilds and checks it without Python. The first dataset that needs it brings uv in. R is out.
- [**Keys stay out.**]{#keys} A source that needs a key, like data.gov.in's API, reads it from the environment, never from a file in the repository.
- [**Same bytes.**]{#same-bytes} A script writes UTF-8 with LF line ends, a header row and quotes only where a value needs them. Rows come out in a stated order, and a sample is drawn from a stated seed. So a rebuild that differs means the script or the source changed.

- [**Built on a laptop, checked in CI.**]{#built-checked} Building needs the network, keys and downloads by hand, so it runs on a laptop and never in CI. `verify` runs [the checks](../tests/data.test.ts) on every pull request. They rebuild each CSV only from what the repository holds, and compare the bytes.

A generator that fills a cell is a script with no source. It takes its sizes and a seed, and writes the same CSV and descriptor as a real dataset. A generator that tests a chart makes [a pair](#pairs) instead, and commits no CSV.

{#pairs}

## Test pairs

A real dataset shows whether a chart works on it, and not why it fails. A pair does, since its two datasets differ in one known way. Each pair says what a good chart does about the difference, so it tests any charting tool, not only visframe.

- [**A base and a twist.**]{#base-twist} A base is a plain shape, like one peak or a year of days. A twist makes one change to it. Every twist of a base starts from the same rows, so a difference in the picture comes from the twist alone.
- [**Shows or same.**]{#shows-same} A twist like a second peak must show in a good chart. A twist like shuffled rows must not, since the facts are the same. The second kind catches a tool that reads meaning into the order of a file.
- [**Checked in the rows.**]{#pair-check} Each twist has a check that reads the rows. What it plants is found after the twist and not before, at every size and seed [the tests](../tests/index.test.ts) try. So a chart that shows nothing is the chart's fault.
- [**Judged by eye.**]{#pair-eye} Whether a chart shows the change is judged by a person for now. Comparing pictures says that two differ, and not that a reader would notice.
- [**Made when asked.**]{#pair-made} A size and a seed give the same rows on every machine, so the package ships the generators and no files. The rows use no logarithm or sine, which engines may round differently.
- [**One change at a time.**]{#one-twist} Twists aren't combined, since a chart that fails on two at once doesn't say which one it missed.

The idea comes from [Surfacing Visualization Mirages](https://arxiv.org/abs/2001.02316), which changes a chart's data and checks how the chart responds. [Twists](../src/twists.ts) lists every twist, with its change and what to look for.

{#layout}

## Layout

Each dataset has a folder named by its slug.

- [**One word.**]{#one-word} A dataset's slug and its label are the same plain noun, like `money` or `phones`, so people remember it and call it that. Its year, place and source go in what its descriptor says about it. A family's second table adds a word, like `onion-daily`.

```
data/<slug>/
  make.ts          its sources, and how their bytes become the CSV
  <slug>.csv       the output, committed
  <slug>.data      its descriptor, written by hand
  datapackage.json its Data Package, made from the descriptor
  README.md        its page, made from the descriptor, the CSV and the coverage
  sources/         its snapshots, when it has any
```

A family of related tables, like the onion prices and production, is a folder for each table, linked in their descriptors. A dataset kept in stages, like the car specifications from the raw scrape to a small table, makes each stage a table of the family.

{#descriptor}

## The descriptor

The `.data` file states what the CSV can't. It gives the label, what the rows are, the credit and the licence, then each field's type, unit and meaning. It also says whether a measure sums, which field weights a rate and which key rolls up to which. It's visframe's `DATA` language, read here only for its structure, and checked against the CSV's header.

- [**A Data Package too.**]{#data-package} `pnpm data` makes each dataset's `datapackage.json` from its descriptor, in [Data Package](https://datapackage.org/) 2.0. Tools that don't know visframe's language read the dataset through it. A statement the standard has a property for maps to it, and the rest go under `semantics`, so nothing is lost. The `.data` file stays the one written by hand.
- [**The current language.**]{#current-language} Descriptors are written in the `DATA` language visframe reads today, as its samples are. Visframe plans a new form, and when it lands, a script converts every descriptor at once.

- [**Our own licence.**]{#own-licence} A dataset this repository writes itself, like `sample` or a generator's, is under CC0-1.0, so anyone can use it without credit. A dataset from a source keeps its source's licence. The code is under MIT.

{#pages}

## The pages

Each dataset has a page on the site, at `/data/<slug>`, and [the index](../data/README.md) lists them. A page says what the rows are, their source and licence, what the dataset is good for and what to watch for. Then it shows the fields and the first rows.

- [**Made, not written.**]{#page-made} `pnpm data` makes a page from the descriptor, the CSV and [the coverage](../pipeline/coverage.ts). A test compares it byte for byte, so a page can't say what the data doesn't.
- [**Pages before the package.**]{#pages-first} Every dataset in use has its page before the first version goes on npm, so a reader can judge the data before installing it.

{#review}

## The review

Each candidate is reviewed before it lands, one at a time, in [the candidates](candidates.md). The review is written down, so a dataset turned away isn't proposed again.

A review states these, then its verdict.

- The cells it fills, and what it adds over the datasets already there.
- Where it comes from, its licence, and whether that lets it be committed.
- Its size, and whether it's sampled.
- Its Indian counterpart, or why it has none.
- Where it was found, when there were several copies, and which one was chosen.

The verdict is one of four. **Host** commits the CSV. **Pin** keeps only the source and its sum, for data that can't be shared again. **Generate** makes the shape with a generator instead. **Reject** says why not.

{#what-it-isnt}

## What it isn't

- **Not a mirror.** A dataset from another collection is here only when it fills a cell, and it's rebuilt from its first source where it can be.
- **Not machine-learning data.** Loans, churn, images and ratings teach models, not charts. One comes in only when it fills a cell no other does.
- **Not visframe's fixtures.** The engine's witnesses and its corpus's inline rows test visframe's code, so they stay there. So do the fuzzers that write designs from its grammar. A generator belongs here when it covers a task or [tests any chart](#pairs).
- **Not every source as it is.** A file too large for a browser is sampled from a seed, and the sample is what's committed.
