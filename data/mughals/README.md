# Mughals

The family tree of the 20 Mughal emperors, from Babur in 1526 to Bahadur Shah Zafar in 1857, and how the throne passed down it. It holds their recorded children, and the princes who link one emperor to the next.

|  |  |
| --- | --- |
| Size | 85 rows, 7 fields |
| Shape | tree |
| Good for | hierarchy, trend, overview |
| Watch for | a deep and narrow tree, empty years, reigns of less than a year |
| Source | [Wikidata](https://www.wikidata.org/wiki/Q33296) |
| Licence | CC0-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/mughals/mughals.csv), or read [its descriptor](mughals.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#mughals).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `person` | categorical nominal |  | The person's name. Two princes were called Mirza Jawan Bakht, so each has his birth year beside his name. |
| `parent` | categorical nominal |  | Their father, who has a row of his own. It's empty for Babur, where the tree starts. |
| `gender` | categorical nominal |  | Male or female, as Wikidata states it. Fewer daughters than sons are recorded. |
| `born` | temporal instant |  | The year they were born. It's empty where Wikidata has none. |
| `died` | temporal instant |  | The year they died. It's empty where Wikidata has none. |
| `reign_start` | temporal instant |  | The day their reign began, for an emperor. Six of them reigned for less than a year, and a few of those had rivals who also claimed the throne. |
| `reign_end` | temporal instant |  | The day their reign ended. Two lost the throne and won it back, Humayun from 1540 to 1555 and Shah Alam II for 11 weeks in 1788, and their reigns run through the gap. |

## First rows

| person | parent | gender | born | died | reign_start | reign_end |
| --- | --- | --- | --- | --- | --- | --- |
| Babur |  | male | 1483 | 1530 | 1526-04-21 | 1530-12-26 |
| Fakhr-un-Nissa | Babur | female | 1501 | 1501 |  |  |
| Humayun | Babur | male | 1508 | 1556 | 1530-12-26 | 1556-01-27 |
| Al-aman Mirza | Humayun | male | 1528 | 1540 |  |  |
| Bakshi Banu Begum | Humayun | female | 1540 | 1596 |  |  |
| Akbar | Humayun | male | 1542 | 1605 | 1556-02-11 | 1605-10-25 |
| Prince Hussain | Akbar | male | 1564 | 1564 |  |  |
| Jahangir | Akbar | male | 1569 | 1627 | 1605-11-03 | 1627-10-28 |
