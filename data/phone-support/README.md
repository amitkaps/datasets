# Phone support

How long each phone of six makers gets Android upgrades and security updates, from its release, as endoflife.date records it.

|  |  |
| --- | --- |
| Size | 731 rows, 6 fields |
| Shape | cross-section |
| Good for | distribution, groups, trend |
| Watch for | empty end dates, ends still to come |
| Source | [endoflife.date contributors, MIT licence](https://github.com/endoflife-date/endoflife.date/tree/2770fbdd2ef5ec84ae3bbbc462223675a8b66f21/products) |
| Licence | MIT |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/phone-support/phone-support.csv), or read [its descriptor](phone-support.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#phone-support).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `maker` | categorical nominal |  | The phone's maker. |
| `model` | categorical nominal |  | The model, by the name endoflife.date gives it. |
| `released` | temporal instant |  | The day it was first released, anywhere. |
| `upgrades_end` | temporal instant |  | The day its Android upgrades end. Empty where the maker states no day, as Apple and Motorola don't. |
| `security_end` | temporal instant |  | The day its security updates end. Empty where the source says they ended or continue without a day. |
| `supported` | categorical nominal |  | Whether security updates still came on 13 December 2026, the day of the pinned commit. |

## First rows

| maker | model | released | upgrades_end | security_end | supported |
| --- | --- | --- | --- | --- | --- |
| Apple | iPhone 1 | 2007-06-29 |  | 2010-06-20 | no |
| Apple | iPhone 3G | 2008-07-11 |  | 2011-03-03 | no |
| Apple | iPhone 3GS | 2009-06-19 |  | 2014-02-21 | no |
| Apple | iPhone 4 | 2010-06-24 |  | 2014-09-17 | no |
| Apple | iPhone 4S | 2011-10-14 |  | 2019-07-22 | no |
| Apple | iPhone 5 | 2012-09-21 |  | 2019-07-22 | no |
| Apple | iPhone 5C | 2013-09-20 |  | 2017-09-19 | no |
| Apple | iPhone 5S | 2013-09-20 |  | 2023-01-23 | no |
