# Census

The people of India's 35 states and union territories in Census 2011, each split into rural and urban, with how many are female and how many can read and write.

|  |  |
| --- | --- |
| Size | 70 rows, 9 fields |
| Shape | cross-section |
| Good for | groups, composition, extremes, hierarchy |
| Watch for | a rate that needs a weight, counts from thousands to crores, state names of 2011 |
| Source | [Office of the Registrar General and Census Commissioner, India, Primary Census Abstract 2011, via data.gov.in](https://api.data.gov.in/resource/0764657f-00ec-4c6b-9ece-2d7b8a7401fa) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/census/census.csv), or read [its descriptor](census.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#census).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `state` | geographic region |  | The state or union territory, as of 2011, so Andhra Pradesh includes Telangana. Manipur leaves out three subdivisions of Senapati district, which the source doesn't count. |
| `code` | categorical nominal |  | The state's two-letter code, as on its number plates, like UP for Uttar Pradesh. It fits where the name is too long to draw. |
| `zone` | categorical nominal |  | The zone the state belongs to, by India's Zonal Councils and the North Eastern Council. |
| `residence` | categorical nominal |  | Whether the people live in villages or in towns. |
| `people` | quantitative count |  | How many people the census counted. |
| `female` | quantitative amount |  | How many of them are female. |
| `over_6` | quantitative amount |  | How many of them are aged seven or more, the people a literacy rate is taken over. |
| `literate` | quantitative amount |  | How many of those aged seven or more can read and write with understanding in any language. |
| `literacy` | quantitative fraction | % | The share of those aged seven or more who are literate. A state's rate weights its two rows by over\_6. |

## First rows

| state | code | zone | residence | people | female | over_6 | literate | literacy |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Andaman & Nicobar Islands | AN | South | rural | 237093 | 110806 | 210678 | 178025 | 84.5 |
| Andaman & Nicobar Islands | AN | South | urban | 143488 | 66904 | 129025 | 116256 | 90.1 |
| Andhra Pradesh | AP | South | rural | 56361702 | 28118461 | 50209680 | 30351065 | 60.4 |
| Andhra Pradesh | AP | South | urban | 28219075 | 14020170 | 25228295 | 20205695 | 80.1 |
| Arunachal Pradesh | AR | North-East | rural | 1066358 | 520347 | 894069 | 535902 | 59.9 |
| Arunachal Pradesh | AR | North-East | urban | 317369 | 149468 | 277470 | 230103 | 82.9 |
| Assam | AS | North-East | rural | 26807034 | 13128045 | 22619711 | 15685436 | 69.3 |
| Assam | AS | North-East | urban | 4398542 | 2138088 | 3947735 | 3492541 | 88.5 |
