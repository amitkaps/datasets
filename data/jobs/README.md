# Jobs

The share of India's workers in each industry from 1983 to 2025, beside its share of the economy. Farming went from 69% of workers to 43%, and still employs the most people. It makes less than a fifth of the economy.

|  |  |
| --- | --- |
| Size | 112 rows, 5 fields |
| Shape | panel |
| Good for | composition, trend, correlation, hierarchy |
| Watch for | uneven gaps between years, shares that don't sum over years, empty cells |
| Source | [Data For India, The move away from agriculture, by Abhishek Waghmare, from the National Statistics Office's surveys, CC BY 4.0](https://www.dataforindia.com/agriculture-shift/) |
| Licence | CC-BY-4.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/jobs/jobs.csv), or read [its descriptor](jobs.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#jobs).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `year` | temporal instant |  | The year of the survey. The surveys came about every five years until 2018, and every year since. |
| `sector` | categorical ordinal |  | The sector the industry belongs to. |
| `industry` | categorical nominal |  | The industry. Finance and other services also holds real estate, professional services, government, health and education. |
| `workers` | quantitative fraction | % | The share of the country's workers in the industry. A year's shares add up to 100. |
| `economy` | quantitative fraction | % | The industry's share of gross value added, the value of what the country makes. It's empty in the years the source gives it only for whole sectors, from 2019 on for most industries. |

## First rows

| year | sector | industry | workers | economy |
| --- | --- | --- | --- | --- |
| 1983 | Agriculture | Agriculture | 68.71 | 33.37 |
| 1983 | Industry | Mining | 0.59 | 3.2 |
| 1983 | Industry | Manufacturing | 10.66 | 17.87 |
| 1983 | Industry | Utilities | 0.43 | 2.18 |
| 1983 | Industry | Construction | 2.26 | 5.3 |
| 1983 | Services | Trade & hotels | 6.46 | 7.75 |
| 1983 | Services | Transport & communication | 2.61 | 4.6 |
| 1983 | Services | Finance & other services | 8.29 | 25.75 |
