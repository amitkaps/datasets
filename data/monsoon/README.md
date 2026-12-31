# Monsoon

India's rainfall each month from 1901 to 2015, averaged over the country's area. The monsoon, June to September, brings about three quarters of the year's rain.

|  |  |
| --- | --- |
| Size | 1,380 rows, 3 fields |
| Shape | time series |
| Good for | trend, composition, extremes |
| Watch for | a long series with a strong season |
| Source | [India Meteorological Department](https://api.data.gov.in/resource/722e2530-dcb1-4104-bd8f-5a0b22e68999) |
| Cited in full | India Meteorological Department, Ministry of Earth Sciences, All India area weighted monthly, seasonal and annual rainfall from 1901-2015, via data.gov.in. |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/monsoon/monsoon.csv), or read [its descriptor](monsoon.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#monsoon).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `month` | temporal instant |  |  |
| `season` | categorical ordinal |  | Winter is January and February, pre-monsoon March to May, monsoon June to September and post-monsoon October to December. |
| `rain` | quantitative amount | mm |  |

## First rows

| month | season | rain |
| --- | --- | --- |
| 1901-01-01 | winter | 34.7 |
| 1901-02-01 | winter | 37.7 |
| 1901-03-01 | pre-monsoon | 18 |
| 1901-04-01 | pre-monsoon | 39.3 |
| 1901-05-01 | pre-monsoon | 50.8 |
| 1901-06-01 | monsoon | 113.4 |
| 1901-07-01 | monsoon | 242.2 |
| 1901-08-01 | monsoon | 272.9 |
