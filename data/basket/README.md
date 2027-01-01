# Basket

What India's consumer price index counts from 2024, and how much of a household's spending each item stands for. The 358 items sit in 12 divisions, and house rent weighs the most, at 10.9 of 100.

|  |  |
| --- | --- |
| Size | 668 rows, 5 fields |
| Shape | tree |
| Good for | hierarchy, composition, extremes |
| Watch for | a deep tree, parents with one child, codes that look like numbers, names that repeat, skew, sizes on the end rows alone |
| Source | [Ministry of Statistics and Programme Implementation, India](https://www.mospi.gov.in/uploads/documents/documents/1769670019171-Annex_5.3.xlsx) |
| Cited in full | Ministry of Statistics and Programme Implementation, Expert Group Report on Comprehensive Updation of Consumer Price Index, January 2026, Annexure 5.3. Adapted by adding up the states and rounding, so it isn't an official statistic. |
| Licence | other-open |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/basket/basket.csv), or read [its descriptor](basket.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#basket).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `code` | identifier code |  | Its place in the tree, by the UN's classification of spending, COICOP 2018. Rice is 01.1.1.1.1.01. |
| `parent` | categorical nominal |  | The code it sits within. Empty for all items, where the tree starts. |
| `name` | categorical nominal |  | A name can repeat, as a class with one subclass often shares its name. PDS marks food from ration shops. |
| `level` | categorical ordinal |  |  |
| `weight` | quantitative amount | % | Its share of all spending in the index, for the whole country. Only items have one, and they add up to 100. |

## First rows

| code | parent | name | level | weight |
| --- | --- | --- | --- | --- |
| all |  | All items | all |  |
| 01 | all | Food and beverages | division |  |
| 01.1 | 01 | Food | group |  |
| 01.1.1 | 01.1 | Cereals and cereal products | class |  |
| 01.1.1.1 | 01.1.1 | Cereals | subclass |  |
| 01.1.1.1.1.01 | 01.1.1.1 | Rice | item | 2.01319 |
| 01.1.1.1.1.02 | 01.1.1.1 | Wheat | item | 0.76755 |
| 01.1.1.1.1.03 | 01.1.1.1 | Jowar and its products | item | 0.06223 |
