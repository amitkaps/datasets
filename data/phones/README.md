# Phones

Every iPhone, Pixel and Galaxy S and Z released from January 2024 and sold in India, each at its base variant, with its launch price and specifications as its maker published them.

|  |  |
| --- | --- |
| Size | 49 rows, 11 fields |
| Shape | cross-section |
| Good for | correlation, groups, extremes |
| Watch for | empty cells for one maker, numbers in a few fixed steps, prices in lakh |
| Source | [Apple, Google and Samsung, as sources/evidence.csv quotes their pages](https://github.com/amitkaps/datasets/blob/main/data/phones/sources/evidence.csv) |
| Licence | CC0-1.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/phones/phones.csv), or read [its descriptor](phones.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#phones).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `maker` | categorical nominal |  | The phone's maker. |
| `model` | categorical nominal |  | The model, by the name the updates dataset gives it, so the two join on maker and model. |
| `form` | categorical nominal |  | Whether the phone is a single slab, folds open like a book, or folds shut like a compact. |
| `launched` | temporal instant |  | The month its maker announced it in India with its price, written as the month's first day. Sales may start the month after. |
| `price` | quantitative rate |  | The launch price in India of the base variant, in rupees, before offers. |
| `ram` | quantitative amount |  | The base variant's memory, in GB. Empty for iPhones, since Apple doesn't publish it. |
| `storage` | quantitative amount |  | The base variant's storage, in GB. |
| `battery` | quantitative amount | mAh | The battery's typical capacity, in mAh. Empty for iPhones, since Apple doesn't publish it. |
| `screen` | quantitative amount | inch | The main screen's diagonal, in inches, as the maker states it. A fold's is its inner screen. |
| `weight` | quantitative amount | g | The weight in grams, of the lightest colour where it differs. |
| `camera` | quantitative amount |  | The main rear camera's resolution, in megapixels. |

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
