# Stars

The 1,535 best high school basketball players in the US from 1998 to 2013, and the highest level each had reached by 2019. Two in three stopped at college, and only 31 became superstars.

|  |  |
| --- | --- |
| Size | 1,535 rows, 5 fields |
| Shape | cross-section |
| Good for | groups, distribution, extremes |
| Watch for | levels whose order isn't alphabetical, skew, names that repeat |
| Source | [The Pudding, How many high school stars make it in the NBA, from Basketball Reference](https://pudding.cool/2019/03/hype/) |
| Licence | MIT |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/stars/stars.csv), or read [its descriptor](stars.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#stars).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `year` | temporal instant |  | The year they left high school. |
| `place` | quantitative number |  | Their place among that year's players, by rank. Players who share a rank get places of their own, so each has a spot on an axis. |
| `name` | id name |  | The player's name. Eight names belong to two players each. |
| `rank` | quantitative number |  | Their rank at high school, from 1 to 100, on an index that joins the lists of several scouts. |
| `level` | categorical ordinal |  | The highest level they reached. Under 2 years is their time in the NBA. The four after it rate their best five seasons, where a superstar is among the top 30 players. |

## First rows

| year | place | name | rank | level |
| --- | --- | --- | --- | --- |
| 1998 | 1 | Al Harrington | 1 | Mediocre |
| 1998 | 2 | Rashard Lewis | 2 | Superstar |
| 1998 | 3 | Korleone Young | 3 | Under 2 years |
| 1998 | 4 | Dan Gadzuric | 4 | Mediocre |
| 1998 | 5 | Stromile Swift | 5 | Below average |
| 1998 | 6 | Ronald Curry | 6 | College |
| 1998 | 7 | JaRon Rush | 7 | College |
| 1998 | 8 | Joel Przybilla | 8 | Mediocre |
