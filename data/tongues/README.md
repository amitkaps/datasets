# Tongues

India's languages and the mother tongues the census counts within each, in 2011. Hindi holds 56, so 528 million people count as its speakers, and 322 million of them named Hindi itself.

|  |  |
| --- | --- |
| Size | 356 rows, 3 fields |
| Shape | tree |
| Good for | hierarchy, composition, extremes |
| Watch for | skew, a child with its parent's name, parents with one child |
| Source | [Census of India](https://censusindia.gov.in/nada/index.php/catalog/10191) |
| Cited in full | Office of the Registrar General and Census Commissioner, India, Census 2011 Table C-16. |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/tongues/tongues.csv), or read [its descriptor](tongues.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#tongues).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `language` | categorical nominal |  | Those with fewer than 10,000 speakers are together as Other languages. |
| `tongue` | categorical nominal |  | As people named it, so Hindi is one of those within Hindi. Those with fewer than 10,000 speakers are together as Other. |
| `people` | quantitative count |  | All the rows add up to India's 1.21 billion. |

## First rows

| language | tongue | people |
| --- | --- | --- |
| Hindi | Hindi | 322230097 |
| Hindi | Bhojpuri | 50579447 |
| Hindi | Rajasthani | 25806344 |
| Hindi | Chhattisgarhi | 16245190 |
| Hindi | Magadhi/Magahi | 12706825 |
| Hindi | Haryanvi | 9806519 |
| Hindi | Khortha/Khotta | 8038735 |
| Hindi | Marwari | 7831749 |
