# Flights

The passengers and freight each airline carried between Indian cities and cities abroad, in the financial year 2015-16. Mumbai to Dubai is the busiest route.

|  |  |
| --- | --- |
| Size | 552 rows, 8 fields |
| Shape | network |
| Good for | flow, extremes, composition, hierarchy |
| Watch for | skew, many categories at each end, airlines with no passengers |
| Source | [Ministry of Civil Aviation, India](https://api.data.gov.in/resource/cc70f2ff-a08a-4fb5-a87f-71d009eb045a) |
| Cited in full | Ministry of Civil Aviation, Airline-wise City-Pair wise Scheduled International Passengers and Freight, 2015-16, via data.gov.in. |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/flights/flights.csv), or read [its descriptor](flights.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#flights).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `airline` | categorical nominal |  | A few carry only freight. |
| `city` | categorical nominal |  | A city's airports are counted together, but Newark is apart from New York. |
| `country` | geographic region |  |  |
| `india` | categorical nominal |  |  |
| `arriving` | quantitative count |  | Passengers to India. |
| `leaving` | quantitative count |  | Passengers from India. |
| `freight_in` | quantitative amount | tonne |  |
| `freight_out` | quantitative amount | tonne |  |

## First rows

| airline | city | country | india | arriving | leaving | freight_in | freight_out |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Aeroflot | Moscow | Russia | Delhi | 69020 | 76133 | 348.5 | 2489.8 |
| AeroLogic | Ashgabat | Turkmenistan | Delhi | 0 | 0 | 0.3 | 0 |
| AeroLogic | Bahrain | Bahrain | Bangalore | 0 | 0 | 4.1 | 0 |
| AeroLogic | Bahrain | Bahrain | Delhi | 0 | 0 | 0.1 | 0 |
| AeroLogic | Dhaka | Bangladesh | Delhi | 0 | 0 | 0 | 0.3 |
| AeroLogic | Frankfurt | Germany | Bangalore | 0 | 0 | 0 | 2.7 |
| AeroLogic | Frankfurt | Germany | Chennai | 0 | 0 | 3.1 | 1.1 |
| AeroLogic | Frankfurt | Germany | Delhi | 0 | 0 | 1 | 0.8 |
