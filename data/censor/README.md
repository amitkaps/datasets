# Censor

What India's film censor board asked films to remove or change before it certified them from 2018 to 2024, as 5,000 cuts drawn from about 49,000. Swearing and violence are the most common reasons.

|  |  |
| --- | --- |
| Size | 5,000 rows, 9 fields |
| Shape | cross-section |
| Good for | groups, composition, distribution, trend |
| Watch for | a list in one column, empty cells, skew, labels a model gave |
| Source | [CBFC Watch, by Diagram Chasing, from the Central Board of Film Certification's records, Open Database Licence](https://github.com/diagram-chasing/censor-board-cuts) |
| Licence | ODbL-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/censor/censor.csv), or read [its descriptor](censor.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#censor).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `film` | categorical nominal |  | The film's title in capitals, as on its certificate. |
| `language` | categorical nominal |  | The film's language, with the less common ones together as Other. |
| `date` | temporal instant |  | The day the film was certified. |
| `rating` | categorical ordinal |  | The certificate it got. U is for everyone, UA for children with a parent's guidance, and A for adults only. |
| `cut` | categorical ordinal |  | The cut's number in the film's list. The dataset is a sample, so a film's other cuts may be missing. |
| `action` | categorical nominal |  | What was done. Muted covers any change to the sound, and added is mostly a warning, like one against smoking. |
| `medium` | categorical nominal |  | What it was done to. A notice is a disclaimer, a warning or the credits. |
| `reasons` | categorical nominal |  | What the cut was about, joined by a bar where there's more than one. A language model sorted them from the board's own words, so some are wrong. |
| `seconds` | quantitative amount | s | How much of the film was removed, replaced or added. It's empty where the board gave no time, as for most muted words. |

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
