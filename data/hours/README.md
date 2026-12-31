# Hours

How women and men in India aged 15 to 59 spent the 24 hours of a day in 2024, by whether they're in the labour force. Women in it did 4.8 hours of unpaid work at home, and men in it 1.1.

|  |  |
| --- | --- |
| Size | 28 rows, 4 fields |
| Shape | cross-section |
| Good for | composition, groups |
| Watch for | parts that sum to 24, averages that need a weight |
| Source | [Data For India, How Indians spend their day, from the National Statistics Office's Time Use Survey, CC BY 4.0](https://www.dataforindia.com/time-use/) |
| Licence | CC-BY-4.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/hours/hours.csv), or read [its descriptor](hours.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#hours).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `gender` | categorical nominal |  | Women or men, the two the source gives. |
| `work` | categorical nominal |  | Whether they're inside or outside the labour force. Those who work for less than six months a year count as outside. |
| `activity` | categorical nominal |  | What the time went on. Unpaid work is housework and caring for the family, and self-care is eating, washing and dressing. |
| `hours` | quantitative amount | h | The average hours a day. The seven activities of one group add up to 24. |

## First rows

| gender | work | activity | hours |
| --- | --- | --- | --- |
| women | inside | Paid work | 4.774 |
| women | inside | Unpaid work | 4.755 |
| women | inside | Study | 0.135 |
| women | inside | Socialising | 1.809 |
| women | inside | Leisure | 1.603 |
| women | inside | Self-care | 2.474 |
| women | inside | Sleep | 8.45 |
| women | outside | Paid work | 0.155 |
