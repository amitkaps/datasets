# Onion

Onion's wholesale price in 13 large Indian markets each month, from 2001 to October 2025. Lasalgaon and Pimpalgaon, in Nashik, set the country's price.

|  |  |
| --- | --- |
| Size | 3,083 rows, 8 fields |
| Shape | panel |
| Good for | trend, extremes, groups |
| Watch for | months with no row, a rate that doesn't sum |
| Source | [Agmarknet](https://data.gov.in/catalog/variety-wise-daily-market-prices-data-commodity) |
| Cited in full | Agmarknet, Directorate of Marketing and Inspection, Variety-wise Daily Market Prices Data of Commodity, via data.gov.in. A daily low or high of 0 is one not reported, and is left out. |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/onion/onion.csv), or read [its descriptor](onion.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#onion).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `month` | temporal instant |  | A month a market didn't report has no row. |
| `state` | categorical nominal |  |  |
| `district` | categorical nominal |  |  |
| `market` | categorical nominal |  |  |
| `low` | quantitative rate | ₹/quintal | The median of the month's daily lowest prices. |
| `modal` | quantitative rate | ₹/quintal | The median of the month's daily modal prices, the price most lots sold at. |
| `high` | quantitative rate | ₹/quintal | The median of the month's daily highest prices. |
| `days` | quantitative count |  | How many days the market reported a price. |

## First rows

| month | state | district | market | low | modal | high | days |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2002-08-01 | Maharashtra | Nashik | Lasalgaon | 107 | 425 | 478 | 3 |
| 2002-09-01 | Maharashtra | Nashik | Lasalgaon | 135 | 435 | 502 | 5 |
| 2002-10-01 | Maharashtra | Nashik | Lasalgaon | 195 | 571 | 711 | 17 |
| 2002-11-01 | Maharashtra | Nashik | Lasalgaon | 199.5 | 498 | 574 | 10 |
| 2002-12-01 | Maharashtra | Nashik | Lasalgaon | 90 | 235 | 316 | 9 |
| 2003-01-01 | Maharashtra | Nashik | Lasalgaon | 70 | 161 | 194 | 5 |
| 2003-02-01 | Maharashtra | Nashik | Lasalgaon | 67 | 138 | 192.5 | 14 |
| 2003-03-01 | Maharashtra | Nashik | Lasalgaon | 120 | 235 | 277 | 10 |
