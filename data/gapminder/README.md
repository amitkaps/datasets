# Gapminder

The income, life expectancy and population of 195 countries, every five years from 1950 to 2025. Richer countries live longer, and most have moved up on both.

|  |  |
| --- | --- |
| Size | 3,120 rows, 6 fields |
| Shape | panel |
| Good for | correlation, trend, groups, distribution |
| Watch for | a rate that needs a weight, skew, estimates beside records |
| Source | [Free data from Gapminder.org](https://github.com/open-numbers/ddf--gapminder--fasttrack) |
| Cited in full | Free data from Gapminder.org, Fast Track, CC BY 4.0, with income rounded. |
| Licence | CC-BY-4.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/gapminder/gapminder.csv), or read [its descriptor](gapminder.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#gapminder).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `country` | geographic region |  | In its present borders. |
| `region` | categorical nominal |  | Gapminder's own. Asia holds Oceania and the Middle East. |
| `year` | temporal instant |  | Early years are often Gapminder's own estimates, and the latest can be a forecast. |
| `income` | quantitative rate | USD | GDP per person in a year, at 2021 prices in international dollars, so countries and years compare. Rounded here. |
| `life` | quantitative rate | years | The years a newborn would live if that year's death rates stayed the same. |
| `population` | quantitative count |  |  |

## First rows

| country | region | year | income | life | population |
| --- | --- | --- | --- | --- | --- |
| Afghanistan | Asia | 1950 | 1729 | 49.1 | 7776176 |
| Afghanistan | Asia | 1955 | 2010 | 50.8 | 8326979 |
| Afghanistan | Asia | 1960 | 2278 | 52.3 | 9035043 |
| Afghanistan | Asia | 1965 | 2360 | 53.6 | 10036008 |
| Afghanistan | Asia | 1970 | 2478 | 54.8 | 11290128 |
| Afghanistan | Asia | 1975 | 2228 | 55.6 | 12773954 |
| Afghanistan | Asia | 1980 | 2251 | 51.4 | 13169311 |
| Afghanistan | Asia | 1985 | 3068 | 46.5 | 11426852 |
