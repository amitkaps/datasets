# Onion prices by month

Onion's wholesale price in 13 large Indian markets each month, from 2001 to October 2025, with each market's state and district. Lasalgaon and Pimpalgaon, in Nashik, set the country's price.

|  |  |
| --- | --- |
| Size | 3,083 rows, 8 fields |
| Shape | panel |
| Good for | trend, extremes, groups |
| Watch for | months with no row, a rate that doesn't sum |
| Source | [Agmarknet, Directorate of Marketing and Inspection, via data.gov.in, Variety-wise Daily Market Prices Data of Commodity](https://data.gov.in/catalog/variety-wise-daily-market-prices-data-commodity) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/onion-monthly/onion-monthly.csv), or read [its descriptor](onion-monthly.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#onion).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `month` | temporal instant |  | The month, written as its first day. A month a market didn't report has no row. |
| `state` | categorical nominal |  | The state the market lies in. |
| `district` | categorical nominal |  | The district the market lies in. |
| `market` | categorical nominal |  | The wholesale market, by the name Agmarknet gives it. |
| `low` | quantitative rate | ₹/quintal | The median of the month's daily lowest prices, over every variety and grade, in rupees a quintal. A daily low of 0 is one not reported, and is left out. |
| `modal` | quantitative rate | ₹/quintal | The median of the month's daily modal prices, the price most lots sold at, over every variety and grade, in rupees a quintal. |
| `high` | quantitative rate | ₹/quintal | The median of the month's daily highest prices, over every variety and grade, in rupees a quintal. A daily high of 0 is one not reported, and is left out. |
| `days` | quantitative amount |  | How many days of the month the market reported a price. |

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
