# Data

The datasets, a folder and a page for each. A page says what the rows are, where they came from, what each field holds and what to watch for.

| Dataset | Rows | Shape | Good for |
| --- | --- | --- | --- |
| [Census](census/README.md) | 70 | cross-section | groups, composition, extremes, hierarchy |
| [Diamonds](diamonds/README.md) | 5,000 | cross-section | correlation, distribution, groups |
| [Diwali](diwali/README.md) | 35 | time series | distribution |
| [Flights](flights/README.md) | 552 | network | flow, extremes, composition, hierarchy |
| [Gapminder](gapminder/README.md) | 3,120 | panel | correlation, trend, groups, distribution |
| [Heat](heat/README.md) | 1,452 | time series | trend, extremes, distribution |
| [Jobs](jobs/README.md) | 112 | panel | composition, trend, correlation, hierarchy |
| [Languages](languages/README.md) | 506 | cross-section | groups, distribution, extremes |
| [Migration](migration/README.md) | 1,190 | network | flow, extremes, composition |
| [Money](money/README.md) | 519 | panel | composition, trend, extremes |
| [Monsoon](monsoon/README.md) | 1,380 | time series | trend, composition, extremes |
| [Onion](onion/README.md) | 3,083 | panel | trend, extremes, groups |
| [Oscars](oscars/README.md) | 98 | cross-section | groups, distribution, trend |
| [Penguins](penguins/README.md) | 344 | cross-section | correlation, distribution, groups |
| [Phones](phones/README.md) | 49 | cross-section | correlation, groups, extremes |
| [Power](power/README.md) | 870 | panel | composition, trend, groups, hierarchy |
| [Roads](roads/README.md) | 33 | time series | correlation, trend, extremes |
| [Sample](sample/README.md) | 5 | cross-section | groups, composition |
| [Trade](trade/README.md) | 72 | panel | trend, composition, groups |
| [Updates](updates/README.md) | 731 | cross-section | distribution, groups, trend |
| [Weather](weather/README.md) | 4,383 | panel | trend, groups, extremes, distribution |

Each folder holds the script that makes the CSV, the CSV, its descriptor and its Data Package, with any snapshots of its sources, as [the layout](../docs/design.md#layout) says. `pnpm data` makes this page and each dataset's, so neither is edited by hand.
