# Film

What 1,139 of the biggest films in US cinemas from 2006 to 2017 were shot on. Film alone fell from 77% of them to 7%, as digital took over.

|  |  |
| --- | --- |
| Size | 1,139 rows, 6 fields |
| Shape | cross-section |
| Good for | trend, composition, groups, distribution |
| Watch for | a count repeated on each row, directors who work together, levels in an order |
| Source | [The Pudding](https://pudding.cool/2018/08/filmordigital/) |
| Cited in full | The Pudding, Film or Digital, by Damar Aji Pramudita, with facts from IMDb and The Numbers. |
| Licence | MIT |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/film/film.csv), or read [its descriptor](film.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#film).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `title` | identifier name |  |  |
| `year` | temporal instant |  | The year it was made. |
| `medium` | categorical ordinal |  | The Pudding worked it out from the cameras and negatives listed on IMDb. |
| `director` | categorical nominal |  | Those who direct together count as one. |
| `hits` | quantitative count |  | How many of these films the director made. |
| `path` | categorical nominal |  | The director's way through these films. Switched means that every film after their first digital one was digital. |

## First rows

| title | year | medium | director | hits | path |
| --- | --- | --- | --- | --- | --- |
| Pirates of the Caribbean: Dead Man's Chest | 2006 | Film | Gore Verbinski | 4 | back and forth |
| Night at the Museum | 2006 | Film | Shawn Levy | 8 | back and forth |
| Cars | 2006 | Digital | John Lasseter and Joe Ranft | 1 | always digital |
| X-Men: The Last Stand | 2006 | Film | Brett Ratner | 4 | switched |
| The Da Vinci Code | 2006 | Film | Ron Howard | 6 | switched |
| Superman Returns | 2006 | Both | Bryan Singer | 5 | back and forth |
| Happy Feet | 2006 | Digital | Warren Coleman and George Miller and Judy Morris | 1 | always digital |
| Ice Age: The Meltdown | 2006 | Digital | Carlos Saldanha | 4 | always digital |
