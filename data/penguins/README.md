# Penguins

The size of 344 penguins of three species, measured on three islands near Palmer Station, Antarctica, from 2007 to 2009. Bill depth falls with bill length over them all, and rises within each species.

|  |  |
| --- | --- |
| Size | 344 rows, 8 fields |
| Shape | cross-section |
| Good for | correlation, distribution, groups |
| Watch for | a trend that reverses within groups, empty cells |
| Source | [Dr. Kristen Gorman and Palmer Station Antarctica LTER, via the palmerpenguins package](https://github.com/allisonhorst/palmerpenguins/tree/v0.1.0) |
| Licence | CC0-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/penguins/penguins.csv), or read [its descriptor](penguins.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#penguins).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `species` | categorical nominal |  | The penguin's species. |
| `island` | categorical nominal |  | The island in the Palmer Archipelago it was measured on. Only Adelies were measured on all three. |
| `bill_length` | quantitative amount | mm | How long its bill is. |
| `bill_depth` | quantitative amount | mm | How deep its bill is, from top to bottom. |
| `flipper` | quantitative amount | mm | How long its flipper is. |
| `mass` | quantitative amount | g | How heavy it is. |
| `sex` | categorical nominal |  | Its sex, female or male, empty for the 11 where it wasn't recorded. |
| `year` | temporal instant |  | The year it was measured. |

## First rows

| species | island | bill_length | bill_depth | flipper | mass | sex | year |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Adelie | Torgersen | 39.1 | 18.7 | 181 | 3750 | male | 2007 |
| Adelie | Torgersen | 39.5 | 17.4 | 186 | 3800 | female | 2007 |
| Adelie | Torgersen | 40.3 | 18 | 195 | 3250 | female | 2007 |
| Adelie | Torgersen |  |  |  |  |  | 2007 |
| Adelie | Torgersen | 36.7 | 19.3 | 193 | 3450 | female | 2007 |
| Adelie | Torgersen | 39.3 | 20.6 | 190 | 3650 | male | 2007 |
| Adelie | Torgersen | 38.9 | 17.8 | 181 | 3625 | female | 2007 |
| Adelie | Torgersen | 39.2 | 19.6 | 195 | 4675 | male | 2007 |
