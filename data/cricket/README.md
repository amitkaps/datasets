# Cricket

Every player's batting and bowling in each season of the Indian Premier League, from 2008 to 2026. Join a player's seasons to see a career rise and fall.

|  |  |
| --- | --- |
| Size | 3,354 rows, 13 fields |
| Shape | panel |
| Good for | trend, correlation, extremes, groups, distribution |
| Watch for | many short lines, skew, a 0 that means didn't bowl, teams that change names |
| Source | [Cricsheet](https://cricsheet.org) |
| Cited in full | Cricsheet, ball-by-ball data of the Indian Premier League, under the Open Data Commons Attribution Licence. |
| Licence | ODC-By-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/cricket/cricket.csv), or read [its descriptor](cricket.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#cricket).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `player` | categorical nominal |  | As on a scorecard, mostly initials and a surname, like V Kohli. |
| `year` | temporal instant |  |  |
| `season` | categorical rank |  | Which season of the player's own it is, where 1 is their first. So careers that began in different years can start together. |
| `team` | categorical nominal |  | By its name that year. Delhi, Punjab and Bangalore have each changed theirs. |
| `matches` | quantitative count |  |  |
| `runs` | quantitative count |  | Scored with the bat. |
| `balls` | quantitative count |  | Balls faced. Runs for each 100 is the strike rate. |
| `fours` | quantitative count |  |  |
| `sixes` | quantitative count |  |  |
| `outs` | quantitative count |  | Times out. Runs for each is the batting average. |
| `wickets` | quantitative count |  | Batters out to their bowling, so not by a run out. |
| `bowled` | quantitative count |  | Balls bowled, without wides and no-balls. |
| `conceded` | quantitative count |  | Runs scored off their bowling, with wides and no-balls. Runs for each six balls bowled is the economy rate. |

## First rows

| player | year | season | team | matches | runs | balls | fours | sixes | outs | wickets | bowled | conceded |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A Mukund | 2008 | 1 | Chennai Super Kings | 2 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| CK Kapugedera | 2008 | 1 | Chennai Super Kings | 5 | 16 | 23 | 0 | 0 | 3 | 0 | 17 | 49 |
| JA Morkel | 2008 | 1 | Chennai Super Kings | 13 | 241 | 163 | 18 | 14 | 7 | 17 | 288 | 399 |
| JDP Oram | 2008 | 1 | Chennai Super Kings | 4 | 18 | 12 | 1 | 1 | 1 | 3 | 96 | 149 |
| Joginder Sharma | 2008 | 1 | Chennai Super Kings | 8 | 16 | 11 | 1 | 1 | 2 | 8 | 148 | 239 |
| L Balaji | 2008 | 1 | Chennai Super Kings | 9 | 0 | 4 | 0 | 0 | 1 | 11 | 198 | 286 |
| M Muralitharan | 2008 | 1 | Chennai Super Kings | 15 | 0 | 3 | 0 | 0 | 1 | 11 | 348 | 404 |
| M Ntini | 2008 | 1 | Chennai Super Kings | 9 | 11 | 18 | 2 | 0 | 1 | 7 | 210 | 242 |
