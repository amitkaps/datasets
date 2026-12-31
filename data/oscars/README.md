# Oscars

Every film that won the Academy Award for Best Picture, from 1929 to 2026, with its length and its genres. Most have two or more genres, so the genres overlap.

|  |  |
| --- | --- |
| Size | 98 rows, 4 fields |
| Shape | cross-section |
| Good for | groups, distribution, trend |
| Watch for | a list in one column, groups that overlap |
| Source | [Wikidata](https://www.wikidata.org/wiki/Q102427) |
| Licence | CC0-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/oscars/oscars.csv), or read [its descriptor](oscars.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#oscars).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `film` | categorical nominal |  |  |
| `year` | temporal instant |  | The year of the ceremony, mostly the year after the film's release. Two were held in 1930 and none in 1933. |
| `length` | quantitative amount | min | As the cut shown in cinemas, where Wikidata marks one. |
| `genres` | categorical nominal |  | Of 12 broad genres that Wikidata's finer ones fold into. |

## First rows

| film | year | length | genres |
| --- | --- | --- | --- |
| Wings | 1929 | 141 | drama\|romance\|war\|action |
| The Broadway Melody | 1930 | 110 | romance\|musical |
| All Quiet on the Western Front | 1930 | 136 | drama\|war |
| Cimarron | 1931 | 131 | drama\|western |
| Grand Hotel | 1932 | 113 | drama\|romance |
| Cavalcade | 1934 | 110 | drama\|war |
| It Happened One Night | 1935 | 105 | comedy\|romance |
| Mutiny on the Bounty | 1936 | 132 | history\|action |
