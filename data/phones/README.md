# Phones

Every iPhone, Pixel and Galaxy S and Z released from January 2024 and sold in India, each at its base variant, with its launch price and specifications.

|  |  |
| --- | --- |
| Size | 49 rows, 11 fields |
| Shape | cross-section |
| Good for | correlation, groups, extremes |
| Watch for | empty cells for one maker, numbers in a few fixed steps, prices in lakh |
| Source | [Apple, Google and Samsung](https://github.com/amitkaps/datasets/blob/main/data/phones/sources/evidence.csv) |
| Cited in full | The pages of Apple, Google and Samsung, as sources/evidence.csv quotes them. |
| Licence | CC0-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/phones/phones.csv), or read [its descriptor](phones.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#phones).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `maker` | categorical nominal |  |  |
| `model` | categorical nominal |  | As in the updates dataset, so the two join on maker and model. |
| `form` | categorical nominal |  | A single slab, a fold that opens like a book, or a flip that shuts like a compact. |
| `launched` | temporal instant |  | The month it was announced in India with its price. Sales may start the month after. |
| `price` | quantitative rate | INR | The launch price in India, before offers. |
| `ram` | quantitative amount | GB | Empty for iPhones, since Apple doesn't publish it. |
| `storage` | quantitative amount | GB |  |
| `battery` | quantitative amount | mAh | Its typical capacity. Empty for iPhones, since Apple doesn't publish it. |
| `screen` | quantitative amount | inch | The diagonal. A fold's is its inner screen. |
| `weight` | quantitative amount | g | The lightest colour's, where they differ. |
| `camera` | quantitative amount | MP | The main rear camera. |

## First rows

| maker | model | form | launched | price | ram | storage | battery | screen | weight | camera |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Apple | iPhone 16 | bar | 2024-09-01 | 79900 |  | 128 |  | 6.1 | 170 | 48 |
| Apple | iPhone 16 Plus | bar | 2024-09-01 | 89900 |  | 128 |  | 6.7 | 199 | 48 |
| Apple | iPhone 16 Pro | bar | 2024-09-01 | 119900 |  | 128 |  | 6.3 | 199 | 48 |
| Apple | iPhone 16 Pro Max | bar | 2024-09-01 | 144900 |  | 256 |  | 6.9 | 227 | 48 |
| Apple | iPhone 16e | bar | 2025-02-01 | 59900 |  | 128 |  | 6.1 | 167 | 48 |
| Apple | iPhone 17 | bar | 2025-09-01 | 82900 |  | 256 |  | 6.3 | 177 | 48 |
| Apple | iPhone 17 Air | bar | 2025-09-01 | 119900 |  | 256 |  | 6.5 | 165 | 48 |
| Apple | iPhone 17 Pro | bar | 2025-09-01 | 134900 |  | 256 |  | 6.3 | 204 | 48 |
