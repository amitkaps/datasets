# Diamonds

The price, cut, colour, clarity and size of 5,000 round diamonds, drawn from ggplot2's 53,940. The best cut, Ideal, costs the least on average, since those stones tend to be smaller.

|  |  |
| --- | --- |
| Size | 5,000 rows, 10 fields |
| Shape | cross-section |
| Good for | correlation, distribution, groups |
| Watch for | skew, points on top of each other, grades whose order isn't alphabetical |
| Source | [ggplot2, MIT licence](https://github.com/tidyverse/ggplot2/blob/v4.0.0/data-raw/diamonds.csv) |
| Licence | MIT |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/diamonds/diamonds.csv), or read [its descriptor](diamonds.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#diamonds).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `carat` | quantitative amount | carat | The diamond's weight, in carats of 0.2 grams. Weights bunch just above round numbers like 1. |
| `cut` | categorical ordinal |  | The quality of its cut, from Fair to Ideal. |
| `color` | categorical ordinal |  | Its colour grade, from J, the most tinted, to D, the clearest. |
| `clarity` | categorical ordinal |  | How free of flaws it is, from I1, the most flawed, to IF, flawless inside. |
| `depth` | quantitative fraction | % | Its height as a share of its mean width. |
| `table` | quantitative fraction | % | The width of its flat top as a share of its widest point. |
| `price` | quantitative amount |  | Its price in US dollars. |
| `x` | quantitative amount | mm | Its length, empty where it wasn't recorded. |
| `y` | quantitative amount | mm | Its width, empty where it wasn't recorded. |
| `z` | quantitative amount | mm | Its height, empty where it wasn't recorded. |

## First rows

| carat | cut | color | clarity | depth | table | price | x | y | z |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0.21 | Premium | E | SI1 | 59.8 | 61 | 326 | 3.89 | 3.84 | 2.31 |
| 0.3 | Good | J | SI1 | 63.4 | 54 | 351 | 4.23 | 4.29 | 2.7 |
| 0.23 | Very Good | H | VS1 | 61 | 57 | 353 | 3.94 | 3.96 | 2.41 |
| 0.32 | Good | H | SI2 | 63.8 | 56 | 403 | 4.36 | 4.38 | 2.79 |
| 0.3 | Ideal | D | SI1 | 62.1 | 56 | 552 | 4.3 | 4.33 | 2.68 |
| 0.38 | Ideal | I | SI2 | 61.6 | 56 | 554 | 4.65 | 4.67 | 2.87 |
| 0.96 | Fair | F | SI2 | 66.3 | 62 | 2759 | 6.27 | 5.95 | 4.07 |
| 0.8 | Ideal | F | SI2 | 61.4 | 57 | 2761 | 5.96 | 6 | 3.67 |
