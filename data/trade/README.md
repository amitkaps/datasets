# Trade

India's trade in goods with the United States, Russia, China and the European Union, each financial year from 2004-05 to 2021-22. India sells more to the United States than it buys, and buys far more from China.

|  |  |
| --- | --- |
| Size | 72 rows, 5 fields |
| Shape | panel |
| Good for | trend, composition, groups |
| Watch for | values on both sides of 0, financial years |
| Source | [Ministry of Commerce and Industry, in reply to the Rajya Sabha, via data.gov.in](https://api.data.gov.in/resource/316ea4dc-aef6-4e87-a2de-b1150ab18d1d) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/trade/trade.csv), or read [its descriptor](trade.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#trade).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `year` | temporal instant |  | The financial year, named by the year it ends in on 31 March, so 2022 is 2021-22. |
| `partner` | categorical nominal |  | The country or union India traded with. The European Union counts the UK until it left in 2020. |
| `exports` | quantitative amount | USD million | Goods India sold to the partner, in millions of US dollars. |
| `imports` | quantitative amount | USD million | Goods India bought from the partner, in millions of US dollars. |
| `balance` | quantitative amount | USD million | Exports less imports, a surplus above 0 and a deficit below, as the source rounds it. |

## First rows

| year | partner | exports | imports | balance |
| --- | --- | --- | --- | --- |
| 2005 | United States | 13775 | 7011 | 6764 |
| 2005 | Russia | 632 | 1324 | -691 |
| 2005 | China | 5654 | 7116 | -1462 |
| 2005 | European Union | 14631 | 15778 | -1147 |
| 2006 | United States | 17343 | 9463 | 7880 |
| 2006 | Russia | 733 | 2021 | -1288 |
| 2006 | China | 6750 | 10856 | -4106 |
| 2006 | European Union | 18190 | 22096 | -3906 |
