# Shades

The 625 shades of 39 foundations sold in the United States, Nigeria, Japan and India in 2018. India's best sellers offer 57 shades between them, and Fenty alone offers 40.

|  |  |
| --- | --- |
| Size | 625 rows, 10 fields |
| Shape | cross-section |
| Good for | groups, distribution, extremes |
| Watch for | a colour as data, groups from 2 to 42 rows, a hue that wraps around |
| Source | [The Pudding](https://pudding.cool/2018/06/makeup-shades/) |
| Cited in full | The Pudding, Beauty Brawl, by Jason Li and others. |
| Licence | MIT |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/shades/shades.csv), or read [its descriptor](shades.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#shades).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `brand` | categorical nominal |  | Maybelline and L'Oréal are in both the United States and India, with different foundations. |
| `product` | categorical nominal |  | The brand's foundation with the most shades. |
| `country` | geographic region |  | Where it was listed as a best seller or a recommended brand, not where it's made. |
| `group` | categorical nominal |  | Why it was picked. Two stand alone, and the rest are best sellers, or brands recommended to people of colour, split by who founded them. |
| `shade` | categorical rank |  | Its place in its foundation, where 1 is the lightest. |
| `color` | categorical nominal |  | The swatch on the maker's site, as a hex code. A few share one. |
| `hue` | quantitative direction |  | In degrees around the colour wheel, where 30 is orange. |
| `saturation` | quantitative fraction |  | From 0 for grey to 1. |
| `value` | quantitative fraction |  | How bright, from 0 for black to 1. |
| `lightness` | quantitative amount |  | How light it looks, from 0 for black to 100 for white, on the CIE Lab scale. |

## First rows

| brand | product | country | group | shade | color | hue | saturation | value | lightness |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Maybelline | Fit Me | United States | Best seller | 1 | #ffe3c2 | 32 | 0.24 | 1 | 92 |
| Maybelline | Fit Me | United States | Best seller | 2 | #ffe0cd | 23 | 0.2 | 1 | 91 |
| Maybelline | Fit Me | United States | Best seller | 3 | #ffd3be | 19 | 0.25 | 1 | 88 |
| Maybelline | Fit Me | United States | Best seller | 4 | #fbd2ad | 28 | 0.31 | 0.98 | 87 |
| Maybelline | Fit Me | United States | Best seller | 5 | #f3cfb3 | 26 | 0.26 | 0.95 | 86 |
| Maybelline | Fit Me | United States | Best seller | 6 | #edcfb9 | 25 | 0.22 | 0.93 | 85 |
| Maybelline | Fit Me | United States | Best seller | 7 | #eabda6 | 20 | 0.29 | 0.92 | 80 |
| Maybelline | Fit Me | United States | Best seller | 8 | #f0b996 | 23 | 0.38 | 0.94 | 80 |
