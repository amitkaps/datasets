# Metro

The 88 stations of Bangalore's Namma Metro in December 2026. Join a line's stops in order for its map, true or straightened like Harry Beck's of the London Underground.

|  |  |
| --- | --- |
| Size | 91 rows, 6 fields |
| Shape | network |
| Good for | spatial, flow, overview |
| Watch for | an order to join by, stations on two lines, long names |
| Source | [Vonter, BMRCL and OpenStreetMap contributors](https://github.com/Vonter/bmrcl-gtfs) |
| Cited in full | Vonter's timetable feed, from the Bangalore Metro Rail Corporation and OpenStreetMap contributors, under the Open Database Licence. |
| Licence | ODbL-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/metro/metro.csv), or read [its descriptor](metro.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#metro).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `line` | categorical nominal |  | Also its colour on the official map. |
| `stop` | categorical rank |  | Its place along the line, from 1 at one end. |
| `station` | categorical nominal |  | Three are on two lines, so each has two rows, and that's where the lines meet. |
| `code` | categorical nominal |  | The operator's own. |
| `latitude` | geographic latitude |  |  |
| `longitude` | geographic longitude |  |  |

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
