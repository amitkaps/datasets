# Migration between states

How many people each Indian state or union territory counted in Census 2001 had last lived in another, by their reason for moving. Uttar Pradesh and Bihar sent the most, and Maharashtra and Delhi took in the most.

|  |  |
| --- | --- |
| Size | 1,190 rows, 10 fields |
| Shape | network |
| Good for | flow, extremes, composition |
| Watch for | 35 categories at each end, state names of 2001, skew |
| Source | [Office of the Registrar General and Census Commissioner, India, Census 2001 Table D-3, via data.gov.in](https://api.data.gov.in/lists?filters%5Btitle%5D=Migrants%20By%20Place%20of%20Last%20Residence,%20Duration%20of%20Residence%20and%20Reason%20for%20Migration,%202001) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/migration/migration.csv), or read [its descriptor](migration.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#migration).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `destination` | categorical nominal |  | The state or union territory people were counted in, by its 2001 name. |
| `origin` | categorical nominal |  | The state or union territory they last lived in, by its 2001 name. |
| `migrants` | quantitative amount |  | How many people counted in the state had last lived in the other, however long ago they moved. |
| `work` | quantitative amount |  | Those of them who moved for work or employment. |
| `business` | quantitative amount |  | Those who moved for business. |
| `education` | quantitative amount |  | Those who moved for education. |
| `marriage` | quantitative amount |  | Those who moved on marriage. |
| `birth` | quantitative amount |  | Those who moved after birth, born away from their mother's home. |
| `household` | quantitative amount |  | Those who moved with their household. |
| `other` | quantitative amount |  | Those who moved for any other reason. |

## First rows

| destination | origin | migrants | work | business | education | marriage | birth | household | other |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Jammu & Kashmir | Himachal Pradesh | 9843 | 1402 | 161 | 93 | 2977 | 86 | 2577 | 2547 |
| Jammu & Kashmir | Punjab | 41845 | 6958 | 721 | 226 | 15483 | 519 | 11132 | 6806 |
| Jammu & Kashmir | Chandigarh | 1460 | 352 | 26 | 21 | 186 | 34 | 466 | 375 |
| Jammu & Kashmir | Uttaranchal | 5310 | 639 | 32 | 64 | 223 | 27 | 1993 | 2332 |
| Jammu & Kashmir | Haryana | 7109 | 969 | 57 | 65 | 566 | 58 | 3429 | 1965 |
| Jammu & Kashmir | Delhi | 4062 | 635 | 88 | 39 | 869 | 90 | 1455 | 886 |
| Jammu & Kashmir | Rajasthan | 5504 | 755 | 54 | 37 | 198 | 50 | 3201 | 1209 |
| Jammu & Kashmir | Uttar Pradesh | 19292 | 4512 | 274 | 173 | 796 | 140 | 8173 | 5224 |
