# Metro

The 88 stations of Bangalore's Namma Metro in December 2026, in the order each of its four lines runs. Join a line's stops in order for its map, true or straightened like Harry Beck's of the London Underground.

|  |  |
| --- | --- |
| Size | 91 rows, 6 fields |
| Shape | network |
| Good for | spatial, flow, overview |
| Watch for | an order to join by, stations on two lines, long names |
| Source | [Vonter's timetable feed, from the Bangalore Metro Rail Corporation and OpenStreetMap contributors, Open Database Licence](https://github.com/Vonter/bmrcl-gtfs) |
| Licence | ODbL-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/metro/metro.csv), or read [its descriptor](metro.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#metro).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `line` | categorical nominal |  | The line, which is also its colour on the official map. |
| `stop` | categorical ordinal |  | The station's place in the line's order, from 1 at one end. |
| `station` | categorical nominal |  | The station's official name. Three stations are on two lines, so each has two rows, and that's where the lines meet. |
| `code` | categorical nominal |  | The operator's short code for the station. |
| `latitude` | geographic latitude |  | How far north the station is, in degrees. |
| `longitude` | geographic longitude |  | How far east the station is, in degrees. |

## First rows

| line | stop | station | code | latitude | longitude |
| --- | --- | --- | --- | --- | --- |
| Purple | 1 | Whitefield (Kadugodi) | WHTM | 12.995743 | 77.75795 |
| Purple | 2 | Hopefarm Channasandra | UWVL | 12.987343 | 77.7538 |
| Purple | 3 | Kadugodi Tree Park | KDGD | 12.98565 | 77.74701 |
| Purple | 4 | Pattandur Agrahara | ITPL | 12.987639 | 77.73777 |
| Purple | 5 | Sri Sathya Sai Hospital | SSHP | 12.981195 | 77.72754 |
| Purple | 6 | Nallurahalli | VDHP | 12.976641 | 77.724884 |
| Purple | 7 | Kundalahalli | KDNH | 12.977594 | 77.71556 |
| Purple | 8 | Seetharampalya | VWIA | 12.980856 | 77.708786 |
