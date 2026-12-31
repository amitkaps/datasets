# Cricket

Every player's batting and bowling in each season of the Indian Premier League, from 2008 to 2026. Join a player's seasons to see how a career rises and falls.

|  |  |
| --- | --- |
| Size | 3,354 rows, 13 fields |
| Shape | panel |
| Good for | trend, correlation, extremes, groups, distribution |
| Watch for | many short lines, skew, a 0 that means didn't bowl, teams that change names |
| Source | [Cricsheet, ball-by-ball data of the Indian Premier League, Open Data Commons Attribution Licence](https://cricsheet.org) |
| Licence | ODC-By-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/cricket/cricket.csv), or read [its descriptor](cricket.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#cricket).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `player` | categorical nominal |  | The player's name as on a scorecard, mostly initials and a surname, like V Kohli. |
| `year` | temporal instant |  | The year of the season. |
| `season` | categorical ordinal |  | Which season of the player's own it is, where 1 is the first they played in. So careers that began in different years can start together. |
| `team` | categorical nominal |  | The team, by its name that year. Delhi, Punjab and Bangalore have each changed theirs. |
| `matches` | quantitative count |  | How many matches the player was in. |
| `runs` | quantitative amount |  | The runs they scored with the bat. |
| `balls` | quantitative count |  | How many balls they faced. Runs for each 100 balls is the strike rate. |
| `fours` | quantitative count |  | How many times they scored four off a ball. A few were run and not hit to the rope. |
| `sixes` | quantitative count |  | How many times they scored six off a ball. |
| `outs` | quantitative count |  | How many times they were out. Runs for each out is the batting average. |
| `wickets` | quantitative count |  | How many batters they got out as the bowler, so not by a run out. |
| `bowled` | quantitative count |  | How many balls they bowled, without wides and no-balls. It's 0 for a player who didn't bowl. |
| `conceded` | quantitative amount |  | The runs scored off their bowling, with wides and no-balls. Conceded for each six bowled is the economy rate. |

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
