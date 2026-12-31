# Flights

The passengers and freight each airline carried between Indian cities and cities abroad, in the financial year 2015-16. Dubai is the busiest city abroad, and Mumbai to Dubai the busiest route.

|  |  |
| --- | --- |
| Size | 552 rows, 8 fields |
| Shape | network |
| Good for | flow, extremes, composition, hierarchy |
| Watch for | skew, many categories at each end, airlines with no passengers |
| Source | [Ministry of Civil Aviation, via data.gov.in, Airline-wise City-Pair wise Scheduled International Passengers and Freight, 2015-16](https://api.data.gov.in/resource/cc70f2ff-a08a-4fb5-a87f-71d009eb045a) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/flights/flights.csv), or read [its descriptor](flights.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#flights).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `airline` | categorical nominal |  | The airline. A few carry only freight. |
| `city` | categorical nominal |  | The city abroad. A city's airports are counted together, but Newark is apart from New York. |
| `country` | geographic region |  | The country or territory the city is in. |
| `india` | categorical nominal |  | The Indian city. |
| `arriving` | quantitative count |  | How many passengers flew from the city abroad to the Indian city. |
| `leaving` | quantitative count |  | How many passengers flew from the Indian city to the city abroad. |
| `freight_in` | quantitative amount | tonne | Freight flown from the city abroad to the Indian city. |
| `freight_out` | quantitative amount | tonne | Freight flown from the Indian city to the city abroad. |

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
