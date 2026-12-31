# Mughals

The family tree of the 17 Mughal emperors, from Babur in 1526 to Bahadur Shah Zafar in 1857. It holds their recorded children, and the princes who link one emperor to the next.

|  |  |
| --- | --- |
| Size | 82 rows, 7 fields |
| Shape | tree |
| Good for | hierarchy, trend, overview |
| Watch for | a deep and narrow tree, empty years, reigns of less than a year |
| Source | [Wikidata, with the reigns as histories commonly give them](https://www.wikidata.org/wiki/Q33296) |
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
| `reign_start` | temporal instant |  | The year their reign began, for an emperor. Rivals who held the throne for less than a year aren't counted, like Azam Shah. |
| `reign_end` | temporal instant |  | The year their reign ended. Humayun's holds the 15 years from 1540 when he had lost the throne to the Suri dynasty. |

## First rows

| person | parent | gender | born | died | reign_start | reign_end |
| --- | --- | --- | --- | --- | --- | --- |
| Babur |  | male | 1483 | 1530 | 1526 | 1530 |
| Fakhr-un-Nissa | Babur | female | 1501 | 1501 |  |  |
| Humayun | Babur | male | 1508 | 1556 | 1530 | 1556 |
| Al-aman Mirza | Humayun | male | 1528 | 1540 |  |  |
| Bakshi Banu Begum | Humayun | female | 1540 | 1596 |  |  |
| Akbar | Humayun | male | 1542 | 1605 | 1556 | 1605 |
| Prince Hussain | Akbar | male | 1564 | 1564 |  |  |
| Jahangir | Akbar | male | 1569 | 1627 | 1605 | 1627 |
