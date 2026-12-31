# Roads

India's road accidents each year from 1970 to 2024, with the people killed and injured. Accidents and deaths rose together until 2010. Since then accidents have levelled off, and deaths have kept rising.

|  |  |
| --- | --- |
| Size | 33 rows, 6 fields |
| Shape | time series |
| Good for | correlation, trend, extremes |
| Watch for | a path that turns back, gaps of ten years, then none, empty cells in the last years |
| Source | [Ministry of Road Transport and Highways, via data.gov.in, Year-wise Details of Road Accidents, Persons Killed and Injured from 1970 to 2024](https://api.data.gov.in/resource/1414414c-bab9-4fbd-afdb-294ec5ad9b80) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/roads/roads.csv), or read [its descriptor](roads.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#roads).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `year` | temporal instant |  | The year. It's every ten years to 1990, then every year from 1995, so join the points in this order. |
| `accidents` | quantitative count |  | How many road accidents the police recorded. |
| `killed` | quantitative count |  | How many people died in them. |
| `injured` | quantitative count |  | How many people were injured in them. |
| `people` | quantitative count |  | How many people lived in India, to the nearest thousand. It dips after 2011, since that year is the census's count and the others are projections. |
| `vehicles` | quantitative count |  | How many motor vehicles were registered, to the nearest thousand. It's empty for 2023 and 2024, which the source doesn't have yet. |

## First rows

| year | accidents | killed | injured | people | vehicles |
| --- | --- | --- | --- | --- | --- |
| 1970 | 114100 | 14500 | 70100 | 539000000 | 1401000 |
| 1980 | 153200 | 24000 | 109100 | 673000000 | 4521000 |
| 1990 | 282600 | 54100 | 244100 | 835000000 | 19152000 |
| 1995 | 351999 | 70781 | 323200 | 924359000 | 30295000 |
| 1996 | 371204 | 74665 | 369502 | 941579000 | 33786000 |
| 1997 | 373671 | 76977 | 378361 | 959792000 | 37332000 |
| 1998 | 385018 | 79919 | 390674 | 978081000 | 41368000 |
| 1999 | 386456 | 81966 | 375051 | 996130000 | 44875000 |
