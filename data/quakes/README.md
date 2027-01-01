# Quakes

The world's 2,950 significant earthquakes from 1950 to 2025, those that killed, did about \$1 million of damage, were very strong or raised a tsunami. Most tolls are empty.

|  |  |
| --- | --- |
| Size | 2,950 rows, 17 fields |
| Shape | cross-section |
| Good for | spatial, correlation, distribution, groups, extremes, trend |
| Watch for | a wide table, many empty cells, empty that can mean none or not known, strong skew, places in untidy capitals |
| Source | [NOAA National Centers for Environmental Information](https://doi.org/10.7289/V5TD9V7K) |
| Cited in full | National Geophysical Data Center / World Data Service, NCEI/WDS Global Significant Earthquake Database, NOAA National Centers for Environmental Information, read on 1 January 2027. |
| Licence | other-open |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/quakes/quakes.csv), or read [its descriptor](quakes.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#quakes).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `id` | identifier record |  |  |
| `date` | temporal instant |  | By Greenwich time. Empty for two whose day isn't known. |
| `region` | categorical nominal |  |  |
| `country` | categorical nominal |  | As NOAA writes it, with a sea or an ocean for some. |
| `place` | categorical nominal |  | As NOAA writes it. Some name several places, or several countries. |
| `latitude` | geographic latitude |  |  |
| `longitude` | geographic longitude |  |  |
| `depth` | quantitative amount | km |  |
| `magnitude` | quantitative reading |  | On the scale NOAA prefers for that quake. A step of 1 is about 32 times the energy. |
| `intensity` | quantitative number |  | How hard it shook at its worst, on the Mercalli scale. |
| `tsunami` | categorical nominal |  | Whether NOAA links a tsunami to it. |
| `damage` | categorical ordinal |  | NOAA's levels. Limited is under \$1 million, Moderate up to 5, Severe up to 24, and Extreme 25 or more. |
| `cost` | quantitative amount | USD million | The damage in dollars of its time, where an estimate was made. |
| `deaths` | quantitative count |  | With those from what it set off, like a tsunami. Empty means none recorded, not none. |
| `injuries` | quantitative count |  | Empty means none recorded, not none. |
| `destroyed` | quantitative count |  | Empty means none recorded, not none. |
| `damaged` | quantitative count |  | Empty means none recorded, not none. |

## First rows

| id | date | region | country | place | latitude | longitude | depth | magnitude | intensity | tsunami | damage | cost | deaths | injuries | destroyed | damaged |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3931 | 1950-01-19 | Middle East | IRAN | IRAN: BUSHIRE | 27.255 | 53.029 | 15 | 5.7 | 7 | no | Severe |  | 30 |  |  |  |
| 6588 | 1950-01-30 | South America | CHILE | CHILE:  SOUTHERN | -53.5 | -71.5 | 33 | 7 | 6 | yes |  |  |  |  |  |  |
| 8025 | 1950-02-02 | East Asia | CHINA | CHINA:  YUNNAN PROVINCE | 21.7 | 100.1 |  | 7 |  | no | Limited |  |  |  |  |  |
| 3933 | 1950-02-04 | Middle East | TURKEY | TURKEY | 40 | 40 |  |  |  | no | Limited |  | 20 |  |  |  |
| 3935 | 1950-02-28 | Kamchatka and Kuril Islands | RUSSIA | RUSSIA:  SEA OF OKHOTSK | 46 | 144 | 340 | 7.9 | 6 | no |  |  |  |  |  |  |
| 3937 | 1950-03-07 | South America | BRAZIL | BRAZIL | -8 | -71 | 550 |  | 5 | no |  |  |  |  |  |  |
| 6361 | 1950-03-14 | Central and South Pacific | NEW ZEALAND | N. NEW ZEALAND | -37.8 | 177.2 |  | 5.8 |  | yes |  |  |  |  |  |  |
| 10123 | 1950-04-30 | Central America | PANAMA | PANAMA | 6.5 | -83 |  |  |  | yes |  |  |  |  |  |  |
