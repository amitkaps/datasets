# Tigers

The wild tigers in each Indian state, counted every four years from 2006 to 2022. India's tigers went from 1,411 to 3,682. Madhya Pradesh has the most, and Odisha has fewer than half of those it had.

|  |  |
| --- | --- |
| Size | 93 rows, 5 fields |
| Shape | panel |
| Good for | trend, groups, extremes, spatial |
| Watch for | a missing row that differs from a 0, one state in two landscapes, skew |
| Source | [Ministry of Environment, Forest and Climate Change, via data.gov.in, State-wise Details of Tiger Estimation Pertaining to Tiger Landscapes from 2006 to 2022](https://api.data.gov.in/resource/eb145e81-f49d-4f9e-a40a-0be55588e7af) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/tigers/tigers.csv), or read [its descriptor](tigers.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#tigers).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `state` | geographic region |  | The state. West Bengal has two rows a year, for its northern hills and for the Sundarbans. |
| `code` | categorical nominal |  | The state's two-letter code, as on its number plates, like MP for Madhya Pradesh. |
| `landscape` | categorical nominal |  | The stretch of forest the tigers were counted in. Shivalik is the plain at the foot of the Himalayas, and Central holds the Eastern Ghats. |
| `year` | temporal instant |  | The year the count is named for. |
| `tigers` | quantitative count |  | How many tigers the survey estimated. A state that wasn't assessed in a year has no row, and a 0 means none were found. A year's states make up to 4 more or fewer than India's stated total, as in the source. |

## First rows

| state | code | landscape | year | tigers |
| --- | --- | --- | --- | --- |
| Uttarakhand | UK | Shivalik | 2006 | 178 |
| Uttarakhand | UK | Shivalik | 2010 | 227 |
| Uttarakhand | UK | Shivalik | 2014 | 340 |
| Uttarakhand | UK | Shivalik | 2018 | 442 |
| Uttarakhand | UK | Shivalik | 2022 | 560 |
| Uttar Pradesh | UP | Shivalik | 2006 | 109 |
| Uttar Pradesh | UP | Shivalik | 2010 | 118 |
| Uttar Pradesh | UP | Shivalik | 2014 | 117 |
