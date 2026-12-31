# Data

The datasets, a folder and a page for each. A page says what the rows are, where they came from, what each field holds and what to watch for.

| Dataset | Rows | Shape | Good for |
| --- | --- | --- | --- |
| [Best Picture winners](best-picture/README.md) | 98 | cross-section | groups, distribution, trend |
| [City mother tongues](city-languages/README.md) | 506 | cross-section | groups, distribution, extremes |
| [Diwali](diwali/README.md) | 35 | time series | distribution |
| [Migration between states](migration/README.md) | 1,190 | network | flow, extremes, composition |
| [Money](money/README.md) | 519 | panel | composition, trend, extremes |
| [Onion prices by month](onion-monthly/README.md) | 3,083 | panel | trend, extremes, groups |
| [Phone support](phone-support/README.md) | 731 | cross-section | distribution, groups, trend |
| [Phones](phones/README.md) | 49 | cross-section | correlation, groups, extremes |
| [India's rainfall by month](rainfall-india/README.md) | 1,380 | time series | trend, composition, extremes |
| [Sample](sample/README.md) | 5 | cross-section | groups, composition |

Each folder holds the script that makes the CSV, the CSV, its descriptor and its Data Package, with any snapshots of its sources, as [the layout](../docs/design.md#layout) says. `pnpm data` makes this page and each dataset's, so neither is edited by hand.
