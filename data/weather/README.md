# Weather

The highest and lowest temperature, rain, wind and sky each day in Bangalore, Delhi and Mumbai, from 2020 to 2023. Delhi swings between hot and cold, Mumbai takes most of its rain in four months, and Bangalore stays mild.

|  |  |
| --- | --- |
| Size | 4,383 rows, 7 fields |
| Shape | panel |
| Good for | trend, groups, extremes, distribution |
| Watch for | days with no record, a 0 that can mean not reported, skew |
| Source | [Made from NOAA's Global Surface Summary of the Day, with its units changed](https://registry.opendata.aws/noaa-gsod/) |
| Licence | other-open |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/weather/weather.csv), or read [its descriptor](weather.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#weather).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `city` | categorical nominal |  | The city. The stations are Bangalore's city observatory, Safdarjung in Delhi and Mumbai's airport. |
| `date` | temporal instant |  | The day, by Greenwich time, so rain can fall on the day beside its Indian date. A day with no record has empty cells. |
| `high` | quantitative reading | °C | The day's highest temperature. |
| `low` | quantitative reading | °C | The day's lowest temperature. |
| `rain` | quantitative amount | mm | The day's rain. A 0 can also mean that the station reported no rain figure and saw none. It's empty where the source says it doesn't know. |
| `wind` | quantitative amount | km/h | The day's mean wind speed. |
| `sky` | categorical nominal |  | The day's weather, which is thunder, rain, fog or dry, the first of them that was seen. |

## First rows

| city | date | high | low | rain | wind | sky |
| --- | --- | --- | --- | --- | --- | --- |
| Bangalore | 2020-01-01 | 27.2 | 19.2 | 0 | 3.3 | dry |
| Bangalore | 2020-01-02 | 26 | 19.4 | 0 | 2 | dry |
| Bangalore | 2020-01-03 | 28.4 | 19.4 | 0 | 3.5 | dry |
| Bangalore | 2020-01-04 | 30.5 | 19 | 0 | 1.3 | dry |
| Bangalore | 2020-01-05 | 30.5 | 20.4 | 0 | 1.3 | dry |
| Bangalore | 2020-01-06 | 30.8 | 20.4 | 0 | 3.9 | dry |
| Bangalore | 2020-01-07 | 26.2 | 18.8 | 0 | 5 | dry |
| Bangalore | 2020-01-08 | 28.6 | 18.2 | 0 | 3 | dry |
