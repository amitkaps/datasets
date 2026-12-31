# Gapminder

The income, life expectancy and population of 195 countries, every five years from 1950 to 2025. Richer countries live longer, and most countries have moved up on both. India's life expectancy went from 39 years to 72.

|  |  |
| --- | --- |
| Size | 3,120 rows, 6 fields |
| Shape | panel |
| Good for | correlation, trend, groups, distribution |
| Watch for | a rate that needs a weight, skew, estimates beside records |
| Source | [Free data from Gapminder.org, Fast Track, CC BY 4.0, with income rounded](https://github.com/open-numbers/ddf--gapminder--fasttrack) |
| Licence | CC-BY-4.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/gapminder/gapminder.csv), or read [its descriptor](gapminder.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#gapminder).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `country` | geographic region |  | The country, by Gapminder's name for it, in its present borders. |
| `region` | categorical nominal |  | Gapminder's region of the world. Asia holds Oceania and the Middle East. |
| `year` | temporal instant |  | The year. Early years are often Gapminder's own estimates, and the latest can be a forecast. |
| `income` | quantitative rate |  | GDP per person in a year, in international dollars at 2021 prices, so countries and years compare. Steps of doubling fit it better than equal steps. |
| `life` | quantitative rate | years | The years a newborn would live if the death rates of that year stayed the same. It dips with wars and famines. |
| `population` | quantitative count |  | How many people lived in the country. |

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
