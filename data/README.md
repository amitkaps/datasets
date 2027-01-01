# Data

The datasets, a folder and a page for each. A page says what the rows are, where they came from, what each field holds and what to watch for.

| Dataset | Rows | Shape | Good for |
| --- | --- | --- | --- |
| [Alphabet](alphabet/README.md) | 26 | cross-section | extremes, distribution |
| [Basket](basket/README.md) | 668 | tree | hierarchy, composition, extremes |
| [Censor](censor/README.md) | 5,000 | cross-section | groups, composition, distribution, trend |
| [Census](census/README.md) | 70 | cross-section | groups, composition, extremes, hierarchy |
| [Countries](countries/README.md) | 217 | cross-section | correlation, distribution, groups, extremes, hierarchy |
| [Cricket](cricket/README.md) | 3,354 | panel | trend, correlation, extremes, groups, distribution |
| [Diamonds](diamonds/README.md) | 5,000 | cross-section | correlation, distribution, groups |
| [Diwali](diwali/README.md) | 35 | time series | distribution |
| [Film](film/README.md) | 1,139 | cross-section | trend, composition, groups, distribution |
| [Flights](flights/README.md) | 552 | network | flow, extremes, composition, hierarchy |
| [Gapminder](gapminder/README.md) | 3,120 | panel | correlation, trend, groups, distribution |
| [Heat](heat/README.md) | 1,452 | time series | trend, extremes, distribution |
| [Hours](hours/README.md) | 28 | cross-section | composition, groups |
| [Jobs](jobs/README.md) | 112 | panel | composition, trend, correlation, hierarchy |
| [Languages](languages/README.md) | 506 | cross-section | groups, distribution, extremes |
| [Mahabharata](mahabharata/README.md) | 789 | network | overview, groups, flow, extremes |
| [Metro](metro/README.md) | 91 | network | spatial, flow, overview |
| [Migration](migration/README.md) | 1,190 | network | flow, extremes, composition |
| [Money](money/README.md) | 519 | panel | composition, trend, extremes |
| [Monsoon](monsoon/README.md) | 1,380 | time series | trend, composition, extremes |
| [Mughals](mughals/README.md) | 85 | tree | hierarchy, trend, overview |
| [Onion](onion/README.md) | 3,083 | panel | trend, extremes, groups |
| [Oscars](oscars/README.md) | 98 | cross-section | groups, distribution, trend |
| [Penguins](penguins/README.md) | 344 | cross-section | correlation, distribution, groups |
| [Phones](phones/README.md) | 49 | cross-section | correlation, groups, extremes |
| [Pockets](pockets/README.md) | 80 | cross-section | groups, correlation, distribution |
| [Power](power/README.md) | 870 | panel | composition, trend, groups, hierarchy |
| [Prices](prices/README.md) | 973 | panel | trend, groups, extremes |
| [Quakes](quakes/README.md) | 2,950 | cross-section | spatial, correlation, distribution, groups, extremes, trend |
| [Roads](roads/README.md) | 33 | time series | correlation, trend, extremes |
| [Sample](sample/README.md) | 5 | cross-section | groups, composition |
| [Shades](shades/README.md) | 625 | cross-section | groups, distribution, extremes |
| [Stars](stars/README.md) | 1,535 | cross-section | groups, distribution, extremes |
| [Tigers](tigers/README.md) | 93 | panel | trend, groups, extremes, spatial |
| [Tongues](tongues/README.md) | 356 | tree | hierarchy, composition, extremes |
| [Trade](trade/README.md) | 72 | panel | trend, composition, groups |
| [Updates](updates/README.md) | 731 | cross-section | distribution, groups, trend |
| [Weather](weather/README.md) | 4,383 | panel | trend, groups, extremes, distribution |

Each folder holds the script that makes the CSV, the CSV, its descriptor and its Data Package, with any snapshots of its sources, as [the layout](../docs/design.md#layout) says. `pnpm data` makes this page and each dataset's, so neither is edited by hand.
