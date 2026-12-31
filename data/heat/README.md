# Heat

India's average temperature each month from 1901 to 2021, with how far each month is from its usual. The 2010s were about 0.8 °C warmer than the 1900s.

|  |  |
| --- | --- |
| Size | 1,452 rows, 5 fields |
| Shape | time series |
| Good for | trend, extremes, distribution |
| Watch for | a slow trend under a strong season, values on both sides of 0 |
| Source | [India Meteorological Department, Ministry of Earth Sciences, via data.gov.in, Monthly, Seasonal and Annual Mean and Minimum Temperature Series, 1901-2021](https://api.data.gov.in/resource/08d46edd-f960-43b9-912b-271e22836976) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/heat/heat.csv), or read [its descriptor](heat.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#heat).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `month` | temporal instant |  | The month, written as its first day. |
| `season` | categorical ordinal |  | IMD's season: winter is January and February, pre-monsoon March to May, monsoon June to September and post-monsoon October to December. |
| `mean` | quantitative reading | °C | The month's mean temperature over India. |
| `low` | quantitative reading | °C | The daily lowest temperature, averaged over the month and over India. |
| `change` | quantitative amount | °C | How much warmer the month was than the same month's average over 1961 to 1990, or cooler, below 0. The season is out of it, so the warming shows. |

## First rows

| month | season | mean | low | change |
| --- | --- | --- | --- | --- |
| 1901-01-01 | winter | 19.32 | 14.46 | -0.02 |
| 1901-02-01 | winter | 20.89 | 15.76 | -0.4 |
| 1901-03-01 | pre-monsoon | 24.95 | 19.02 | 0.2 |
| 1901-04-01 | pre-monsoon | 28.22 | 22.45 | 0.28 |
| 1901-05-01 | pre-monsoon | 29.76 | 24.5 | 0.24 |
| 1901-06-01 | monsoon | 29.85 | 25.26 | 0.68 |
| 1901-07-01 | monsoon | 28.24 | 24.64 | 0.49 |
| 1901-08-01 | monsoon | 27.33 | 24.17 | 0.02 |
