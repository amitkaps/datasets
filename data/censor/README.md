# Censor

What India's film censor board asked films to remove or change, from 2018 to 2024, as a sample of 5,000 cuts from about 49,000. Swearing and violence are the most common reasons.

|  |  |
| --- | --- |
| Size | 5,000 rows, 9 fields |
| Shape | cross-section |
| Good for | groups, composition, distribution, trend |
| Watch for | a list in one column, empty cells, skew, labels a model gave |
| Source | [CBFC Watch, by Diagram Chasing](https://github.com/diagram-chasing/censor-board-cuts) |
| Cited in full | CBFC Watch, by Diagram Chasing, from the Central Board of Film Certification's records, under the Open Database Licence. |
| Licence | ODbL-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/censor/censor.csv), or read [its descriptor](censor.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#censor).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `film` | categorical nominal |  |  |
| `language` | categorical nominal |  | The less common languages are together as Other. |
| `date` | temporal instant |  | The day the film was certified. |
| `rating` | categorical ordinal |  | U is for everyone, UA for children with a parent's guidance, and A for adults only. |
| `cut` | categorical rank |  | The cut's number in the film's list. The film's other cuts may not be in the sample. |
| `action` | categorical nominal |  | What was done. Muted covers any change to the sound, and added is mostly a warning, like one against smoking. |
| `medium` | categorical nominal |  | What it was done to. A notice is a disclaimer, a warning or the credits. |
| `reasons` | categorical nominal |  | What the cut was about. A language model sorted them from the board's own words, so some are wrong. |
| `seconds` | quantitative amount | s | How much of the film was cut or changed. Empty where the board gave no time, as for most muted words. |

## First rows

| film | language | date | rating | cut | action | medium | reasons | seconds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BLADE RUNNER 2049 | English | 2018-01-10 | UA | 13 | removed | scene | suggestive | 15 |
| BLADE RUNNER 2049 | English | 2018-01-10 | UA | 14 | removed | scene | violence | 9 |
| BLADE RUNNER 2049 | English | 2018-01-10 | UA | 22 | removed | scene | violence | 17 |
| DHAIVAME KAITHOZHAM K KUMARAKANAM (FEATURE FILM) | Malayalam | 2018-01-10 | U | 1 | reworded | words | swearing |  |
| 12 STRONG | English | 2018-01-11 | A | 1 | reworded | words | swearing |  |
| HHACKER | English | 2018-01-11 | UA | 5 | muted | words | swearing |  |
| NIRDOSH | Hindi | 2018-01-11 | A | 1 | added | notice | drink and drugs |  |
| ONCE UPON A TIME IN AMERICA | English | 2018-01-12 | UA | 2 | muted | words | swearing |  |
