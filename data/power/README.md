# Power

The electricity made in each Indian state from each source, in the financial years 2020-21 to 2024-25. Solar more than doubled. Coal grew by more units still, and makes about seven of every ten.

|  |  |
| --- | --- |
| Size | 870 rows, 6 fields |
| Shape | panel |
| Good for | composition, trend, groups, hierarchy |
| Watch for | skew, a source with no row where it made nothing, financial years |
| Source | [Ministry of Power, via data.gov.in, State/UT-wise Details of Generation Data from Various Sources from 2020-21 to 2025-26](https://api.data.gov.in/resource/680a78ee-343a-4ddb-b033-af105f5ff75d) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/power/power.csv), or read [its descriptor](power.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#power).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `state` | geographic region |  | The state or union territory the power was made in, which may not be where it's used. Dadra and Nagar Haveli and Daman and Diu are apart, as in the source, though they merged in 2020. |
| `code` | categorical nominal |  | The state's two-letter code, as on its number plates, like UP for Uttar Pradesh. It fits where the name is too long to draw. |
| `year` | temporal instant |  | The financial year, named by the year it ends in, so 2025 is April 2024 to March 2025. |
| `source` | categorical nominal |  | What the power was made from. Bagasse is the dry pulp left from sugarcane. |
| `kind` | categorical nominal |  | The kind of source. Large hydro counts as renewable, as in the source. |
| `units` | quantitative amount | GWh | How much was made, in millions of units. A unit is a kilowatt-hour, as on an electricity bill. |

## First rows

| state | code | year | source | kind | units |
| --- | --- | --- | --- | --- | --- |
| Andaman & Nicobar Islands | AN | 2021 | Diesel | fossil | 118.48 |
| Andaman & Nicobar Islands | AN | 2021 | Small hydro | renewable | 14.69 |
| Andaman & Nicobar Islands | AN | 2021 | Solar | renewable | 24.82 |
| Andaman & Nicobar Islands | AN | 2022 | Diesel | fossil | 117.24 |
| Andaman & Nicobar Islands | AN | 2022 | Small hydro | renewable | 13.26 |
| Andaman & Nicobar Islands | AN | 2022 | Solar | renewable | 21.51 |
| Andaman & Nicobar Islands | AN | 2023 | Diesel | fossil | 214.57 |
| Andaman & Nicobar Islands | AN | 2023 | Small hydro | renewable | 13.94 |
