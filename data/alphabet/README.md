# Alphabet

How often each letter appears in English, counted in the three million letters of six novels. One in eight is an E, and Z is the rarest.

|  |  |
| --- | --- |
| Size | 26 rows, 2 fields |
| Shape | cross-section |
| Good for | extremes, distribution |
| Watch for | an order that differs from the size |
| Source | [Project Gutenberg](https://www.gutenberg.org) |
| Cited in full | Counted from six novels in the public domain, on Project Gutenberg. |
| Licence | CC0-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/alphabet/alphabet.csv), or read [its descriptor](alphabet.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#alphabet).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `letter` | categorical nominal |  | A small letter and its capital count together. |
| `share` | quantitative amount | % | Its share of all the letters. |

## First rows

| letter | share |
| --- | --- |
| A | 8.03 |
| B | 1.58 |
| C | 2.42 |
| D | 4.33 |
| E | 12.57 |
| F | 2.22 |
| G | 2 |
| H | 6.49 |
