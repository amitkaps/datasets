# Prices

The wholesale price of seven goods in India each month, from April 2012 to October 2023. Onion and tomato leap and fall back within a year, and LPG ends about where it began.

|  |  |
| --- | --- |
| Size | 973 rows, 3 fields |
| Shape | panel |
| Good for | trend, groups, extremes |
| Watch for | an index whose level doesn't compare goods, lines to rebase at a common start, sharp spikes |
| Source | [Office of the Economic Adviser, India](https://api.data.gov.in/resource/239ac3d0-f08d-40d0-b03c-9b7a426a62d5) |
| Cited in full | Office of the Economic Adviser, Ministry of Commerce and Industry, Wholesale Price Index, base year 2011-12, via data.gov.in. |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/prices/prices.csv), or read [its descriptor](prices.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#prices).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `good` | categorical nominal |  | LPG is cooking gas, cotton is raw, and gold includes ornaments. |
| `month` | temporal instant |  |  |
| `index` | quantitative amount |  | Each good's own average in 2011-12 is 100, so it shows how far a price has moved, not which good costs more. |

## First rows

| good | month | index |
| --- | --- | --- |
| Onion | 2012-04-01 | 72.8 |
| Onion | 2012-05-01 | 72 |
| Onion | 2012-06-01 | 80.1 |
| Onion | 2012-07-01 | 94.1 |
| Onion | 2012-08-01 | 105.6 |
| Onion | 2012-09-01 | 104.5 |
| Onion | 2012-10-01 | 111.8 |
| Onion | 2012-11-01 | 145.2 |
