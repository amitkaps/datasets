# Pockets

The pockets of 80 pairs of jeans from 20 brands, measured in shops in 2018, half women's and half men's, all for a 32 inch waist. The women's front pockets go 14 cm deep on average, and the men's 23.

|  |  |
| --- | --- |
| Size | 80 rows, 9 fields |
| Shape | cross-section |
| Good for | groups, correlation, distribution |
| Watch for | two groups that hardly overlap, sizes that don't sum |
| Source | [The Pudding, Women's Pockets are Inferior, by Jan Diehm and Amber Thomas, MIT licence](https://pudding.cool/2018/08/pockets/) |
| Licence | MIT |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/pockets/pockets.csv), or read [its descriptor](pockets.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#pockets).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `brand` | categorical nominal |  | The brand. Each has two pairs of women's jeans and two of men's. |
| `gender` | categorical nominal |  | Whether the jeans were sold as women's or men's. |
| `style` | categorical nominal |  | The cut. Slim counts as skinny, and boot-cut and regular as straight. |
| `name` | categorical nominal |  | The name on the tag. |
| `price` | quantitative amount |  | The price in a US shop in 2018. |
| `front_depth` | quantitative amount | cm | How deep the front pocket goes, from its top rivet to its lowest point. |
| `front_width` | quantitative amount | cm | How wide the front pocket is at its widest. |
| `back_depth` | quantitative amount | cm | How deep the back pocket goes at its deepest. |
| `back_width` | quantitative amount | cm | How wide the back pocket is at its opening. |

## First rows

| brand | gender | style | name | price | front_depth | front_width | back_depth | back_width |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Arizona | women | skinny | Fave Super Skinny | 42 | 14.5 | 16.5 | 15 | 13.7 |
| Arizona | women | straight | Perfect Boot | 42 | 14.5 | 16 | 15.5 | 13 |
| Ralph Lauren | women | skinny | Modern Skinny Slimming Fit | 89.5 | 13 | 14.5 | 15.5 | 13.5 |
| Ralph Lauren | women | straight | Premier Straight Slimming Fit | 89.5 | 13 | 14.5 | 14.5 | 13 |
| Uniqlo | women | skinny | Skinny Fit | 39.9 | 13 | 14 | 14 | 14.2 |
| Uniqlo | women | straight | High-Rise Straight | 39.9 | 15.5 | 16.5 | 14.5 | 12.5 |
| Calvin Klein | women | skinny | Midrise Skinny | 79.5 | 12 | 14.5 | 16.5 | 13 |
| Calvin Klein | women | straight | Straight | 69.5 | 14 | 15.5 | 15 | 14 |
