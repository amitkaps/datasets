# Tongues

India's languages and the mother tongues the census counts within each, with their speakers in 2011. Hindi holds 56 that are named, so 528 million people count as its speakers and 322 million of them named Hindi itself.

|  |  |
| --- | --- |
| Size | 356 rows, 3 fields |
| Shape | tree |
| Good for | hierarchy, composition, extremes |
| Watch for | skew, a child with its parent's name, parents with one child |
| Source | [Office of the Registrar General and Census Commissioner, India, Census 2011 Table C-16](https://censusindia.gov.in/nada/index.php/catalog/10191) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/tongues/tongues.csv), or read [its descriptor](tongues.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#tongues).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `language` | categorical nominal |  | The language, as the census groups mother tongues. Languages with fewer than 10,000 speakers are together as Other languages. |
| `tongue` | categorical nominal |  | The mother tongue people named. A language's own name is mostly one of them, like Hindi within Hindi. Those with fewer than 10,000 speakers are together as Other. |
| `people` | quantitative amount |  | How many people have it as their mother tongue. All the rows add up to India's 1.21 billion. |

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
