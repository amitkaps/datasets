# Money

The value of India's notes and coins in circulation, by denomination, each year from 1987-88. It covers the 1,000-rupee note's return and withdrawal, and the 2,000-rupee note's life.

|  |  |
| --- | --- |
| Size | 519 rows, 4 fields |
| Shape | panel |
| Good for | composition, trend, extremes |
| Watch for | values in crore, financial years, a missing row that differs from a 0 |
| Source | [Reserve Bank of India, Handbook of Statistics on the Indian Economy, Table 151](https://www.rbi.org.in/Scripts/AnnualPublications.aspx?head=Handbook%20of%20Statistics%20on%20Indian%20Economy) |
| Licence | other-open |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/money/money.csv), or read [its descriptor](money.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#money).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `year` | temporal instant |  | The financial year, named by the year it ends in on 31 March, so 2026 is 2025-26. |
| `form` | categorical nominal |  | Whether the piece is a coin or a note. |
| `denomination` | categorical ordinal |  | The piece's face value in rupees. Small coins are those below a rupee, together. |
| `value` | quantitative amount | ₹ crore | The value in circulation, in crore rupees. A 0 is a piece withdrawn but still counted. The 2- and 5-rupee coins count those minted. |

## First rows

| year | form | denomination | value |
| --- | --- | --- | --- |
| 1988 | coin | small | 498 |
| 1988 | note | 1 | 352 |
| 1988 | coin | 1 | 501 |
| 1988 | note | 2 | 653 |
| 1988 | note | 5 | 1429 |
| 1988 | note | 10 | 2825 |
| 1988 | note | 20 | 2331 |
| 1988 | note | 50 | 7267 |
