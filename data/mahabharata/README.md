# Mahabharata

The Mahabharata's main characters, linked by how many sections of the epic name them both. It's counted from Kisari Mohan Ganguli's English translation, and covers all 18 books.

|  |  |
| --- | --- |
| Size | 789 rows, 5 fields |
| Shape | network |
| Good for | overview, groups, flow, extremes |
| Watch for | a dense network, links with no direction, one character with many names |
| Source | [Counted from Kisari Mohan Ganguli's translation, 1883 to 1896, on Project Gutenberg](https://www.gutenberg.org/ebooks/15474) |
| Licence | CC0-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/mahabharata/mahabharata.csv), or read [its descriptor](mahabharata.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#mahabharata).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `source` | categorical nominal |  | One of the two characters, the first by alphabet. A link has no direction. |
| `source_side` | categorical nominal |  | The side that character is on in the war. Neither means they kept out of it, died before it or advised both. |
| `target` | categorical nominal |  | The other character. |
| `target_side` | categorical nominal |  | The side the other character is on. |
| `sections` | quantitative count |  | How many sections name them both, of 2,106. Pairs that share fewer than 10 are left out. A character is counted under every name, so Partha is Arjuna. |

## First rows

| source | source_side | target | target_side | sections |
| --- | --- | --- | --- | --- |
| Arjuna | Pandava | Yudhishthira | Pandava | 534 |
| Bhishma | Kaurava | Yudhishthira | Pandava | 522 |
| Arjuna | Pandava | Krishna | Pandava | 470 |
| Arjuna | Pandava | Bhima | Pandava | 469 |
| Bhima | Pandava | Yudhishthira | Pandava | 453 |
| Arjuna | Pandava | Duryodhana | Kaurava | 433 |
| Krishna | Pandava | Yudhishthira | Pandava | 416 |
| Duryodhana | Kaurava | Yudhishthira | Pandava | 388 |
