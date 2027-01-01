# Countries

How 217 countries and territories stand on 53 measures, two to four for each of the UN's 17 goals for 2030. Each cell is the latest figure from 2015 to 2025, so a row mixes years.

|  |  |
| --- | --- |
| Size | 217 rows, 58 fields |
| Shape | cross-section |
| Good for | correlation, distribution, groups, extremes, hierarchy |
| Watch for | a very wide table, empty cells, a row that mixes years, rates that need a weight, percents above 100 |
| Source | [World Bank, World Development Indicators](https://databank.worldbank.org/source/world-development-indicators) |
| Cited in full | World Bank, World Development Indicators, CC BY 4.0, read on 1 January 2027, with figures rounded to four digits and two wrong series left out. |
| Licence | CC-BY-4.0 |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/countries/countries.csv), or read [its descriptor](countries.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#countries).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `country` | geographic region |  | In the World Bank's words, as in Korea, Rep. |
| `code` | identifier code |  | Its three letters, by ISO 3166. |
| `region` | categorical nominal |  |  |
| `income` | categorical ordinal |  | The World Bank's, by income per person. Empty where it gives none. |
| `population` | quantitative count |  | In 2025. |
| `poverty` | quantitative fraction | % | Goal 1. People living on less than that, at 2021 prices. Half are from 2022 or later. |
| `national_poverty` | quantitative fraction | % | Goal 1. Each country draws its own line, so countries don't compare. Half are from 2021 or later. |
| `protected` | quantitative fraction | % | Goal 1. People in a programme, by surveys. Half are from 2019 or later. |
| `undernourished` | quantitative fraction | % | Goal 2. The source gives 2.5 for anything lower. Half are from 2024 or later. |
| `stunted` | quantitative fraction | % | Goal 2. Children under 5 who are short for their age. Half are from 2020 or later. |
| `overweight` | quantitative fraction | % | Goal 2. Children under 5. Half are from 2020 or later. |
| `maternal_deaths` | quantitative rate |  | Goal 3. For each 100,000 live births, as modelled. All are from 2023. |
| `child_deaths` | quantitative rate |  | Goal 3. Before the age of 5, for each 1,000 live births. All are from 2024. |
| `tobacco` | quantitative fraction | % | Goal 3. Adults who use it now. All are from 2024. |
| `suicides` | quantitative rate |  | Goal 3. For each 100,000 people. All are from 2021. |
| `literacy` | quantitative fraction | % | Goal 4. People aged 15 or more. Half are from 2022 or later. |
| `primary_completion` | quantitative rate | % | Goal 4. Of children at the age to finish. Above 100 where older or younger ones finish too. Half are from 2024 or later. |
| `trained_teachers` | quantitative fraction | % | Goal 4. Primary teachers with the training their country asks for. Half are from 2025 or later. |
| `education_spending` | quantitative rate | % | Goal 4. By government, of GDP. Zimbabwe's 60 is the Bank's figure and looks wrong. Half are from 2024 or later. |
| `women_in_parliament` | quantitative fraction | % | Goal 5. Seats in the lower or only house. Half are from 2025 or later. |
| `women_managers` | quantitative fraction | % | Goal 5. Of senior and middle managers. Half are from 2024 or later. |
| `married_by_18` | quantitative fraction | % | Goal 5. Women aged 20 to 24. Half are from 2020 or later. |
| `safe_water` | quantitative fraction | % | Goal 6. At home, when needed and free of contamination. Half are from 2024 or later. |
| `safe_toilets` | quantitative fraction | % | Goal 6. Not shared, with the waste treated. Half are from 2024 or later. |
| `water_stress` | quantitative rate | % | Goal 6. Fresh water drawn, of what can be drawn. Above 100 where a country uses more, as in the Gulf. Half are from 2022 or later. |
| `electricity` | quantitative fraction | % | Goal 7. All are from 2024. |
| `clean_cooking` | quantitative fraction | % | Goal 7. People who cook mainly with clean fuels. All are from 2024. |
| `renewables` | quantitative fraction | % | Goal 7. Of all energy used, with firewood counted. Half are from 2021 or later. |
| `growth` | quantitative difference | % | Goal 8. Change in GDP per person over the year, after inflation. Half are from 2025 or later. |
| `unemployment` | quantitative fraction | % | Goal 8. Of those working or looking for work, as modelled. Half are from 2025 or later. |
| `bank_account` | quantitative fraction | % | Goal 8. Aged 15 or more, with mobile money counted. Half are from 2024 or later. |
| `manufacturing` | quantitative fraction | % | Goal 9. Of GDP. Half are from 2025 or later. |
| `research_spending` | quantitative fraction | % | Goal 9. Of GDP. Half are from 2023 or later. |
| `researchers` | quantitative rate |  | Goal 9. For each million people. Half are from 2023 or later. |
| `gini` | quantitative number |  | Goal 10. Inequality, where 0 is everyone with the same and 100 is one person with it all. Half are from 2022 or later. |
| `below_half_median` | quantitative fraction | % | Goal 10. Half are from 2022 or later. |
| `top_tenth` | quantitative fraction | % | Goal 10. The share of all income that goes to them. Half are from 2022 or later. |
| `slums` | quantitative fraction | % | Goal 11. Of people in cities. Half are from 2022 or later. |
| `fine_dust` | quantitative rate | µg/m³ | Goal 11. PM2.5 in the air that people breathe, over a year. All are from 2023. |
| `largest_city` | quantitative fraction | % | Goal 11. Of people in cities. All are from 2025. |
| `depletion` | quantitative fraction | % | Goal 12. Forests, fuels and minerals used up, of national income. Half are from 2021 or later. |
| `resource_rents` | quantitative fraction | % | Goal 12. What oil, gas, coal, minerals and forests earn above their cost, of GDP. Half are from 2021 or later. |
| `greenhouse_gases` | quantitative rate | t | Goal 13. In CO2's terms, without land use. All are from 2024. |
| `carbon` | quantitative rate | t | Goal 13. Without land use. Palau's 83 is far above the rest. All are from 2024. |
| `carbon_intensity` | quantitative rate | kg | Goal 13. For each dollar of GDP, at 2021 prices that compare countries. Half are from 2024 or later. |
| `protected_seas` | quantitative fraction | % | Goal 14. Of a country's own waters. All are from 2025. |
| `fish_catch` | quantitative amount | t | Goal 14. Caught and farmed. Half are from 2024 or later. |
| `threatened_fish` | quantitative count |  | Goal 14. Species. Many live in several countries, so they don't sum. All are from 2022. |
| `forest` | quantitative fraction | % | Goal 15. Of land. Half are from 2024 or later. |
| `protected_land` | quantitative fraction | % | Goal 15. All are from 2025. |
| `threatened_mammals` | quantitative count |  | Goal 15. Species. Many live in several countries, so they don't sum. All are from 2022. |
| `homicides` | quantitative rate |  | Goal 16. For each 100,000 people. Half are from 2023 or later. |
| `registered_births` | quantitative fraction | % | Goal 16. Children under 5 whose birth is registered. Half are from 2019 or later. |
| `bribes` | quantitative fraction | % | Goal 16. Firms asked at least once. Half are from 2024 or later. |
| `internet` | quantitative fraction | % | Goal 17. Half are from 2024 or later. |
| `broadband` | quantitative rate |  | Goal 17. Subscriptions for each 100 people. Half are from 2025 or later. |
| `remittances` | quantitative fraction | % | Goal 17. Money sent home from abroad, of GDP. Half are from 2025 or later. |
| `tax_revenue` | quantitative fraction | % | Goal 17. To the central government, of GDP. Half are from 2024 or later. |

## First rows

| country | code | region | income | population | poverty | national_poverty | protected | undernourished | stunted | overweight | maternal_deaths | child_deaths | tobacco | suicides | literacy | primary_completion | trained_teachers | education_spending | women_in_parliament | women_managers | married_by_18 | safe_water | safe_toilets | water_stress | electricity | clean_cooking | renewables | growth | unemployment | bank_account | manufacturing | research_spending | researchers | gini | below_half_median | top_tenth | slums | fine_dust | largest_city | depletion | resource_rents | greenhouse_gases | carbon | carbon_intensity | protected_seas | fish_catch | threatened_fish | forest | protected_land | threatened_mammals | homicides | registered_births | bribes | internet | broadband | remittances | tax_revenue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Afghanistan | AFG | Middle East, North Africa, Afghanistan & Pakistan | Low | 43844111 |  | 47.1 |  | 27.8 | 44.6 | 4.5 | 521 | 53 | 22.1 | 3.6 | 37.27 | 88.89 |  | 4.343 | 27.02 | 5.889 | 28.7 | 30.55 | 24.78 | 54.76 | 87.8 | 30 | 20 | -0.9759 | 13.35 | 9.654 | 8.418 |  |  |  |  |  | 71.59 | 37.95 | 42.88 | 0.3359 | 0.4285 | 0.7746 | 0.283 | 0.1441 |  | 14170 | 11 | 1.854 | 3.6 | 12 | 4.032 | 42.3 | 9.488 | 16.09 | 0.08009 | 3.953 | 9.898 |
| Albania | ALB | Europe & Central Asia | Upper middle | 2349622 | 0.3 | 19.7 | 48.5 | 5.6 | 11.3 | 16.4 | 7 | 9.2 | 21.4 | 2.75 | 97.68 | 107.3 | 61.77 | 3.099 | 35 | 33.41 | 11.8 | 70.79 | 69.28 | 4.79 | 100 | 89 | 41.9 | 4.874 | 10.93 | 46.07 | 6.462 | 0.2 | 428.7 | 29.4 | 9.6 | 22.8 | 2.7 | 15.51 | 38.73 | 0.8012 | 1.443 | 2.997 | 1.785 | 0.08262 | 3.4 | 16452 | 60 | 34.34 | 23.6 | 4 | 1.387 | 98.4 | 15.12 | 85.86 | 26.45 | 8.399 | 18.7 |
| Algeria | DZA | Middle East, North Africa, Afghanistan & Pakistan | Upper middle | 47435312 |  |  |  | 2.5 | 9.8 | 12.8 | 62 | 21.6 | 22.4 | 2.18 |  | 103 | 81.97 | 6.383 | 7.862 |  | 3.8 | 69.03 | 62.49 | 144.8 | 100 | 100 | 0.1 | 2.456 | 11.63 | 35.29 | 9.455 | 0.4345 | 1764 |  |  |  | 13.25 | 16.54 | 8.353 | 12.79 | 22.59 | 5.398 | 3.981 | 0.2568 | 0.1 | 97950 | 65 | 0.7104 | 4.7 | 15 | 1.161 | 99.6 |  | 77.42 | 14.51 | 0.5891 |  |
| American Samoa | ASM | East Asia & Pacific | High | 46029 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 90.54 | 42.93 |  |  |  | 0.4 | 3.593 |  |  |  |  |  |  |  |  |  | 4.326 |  |  | 0 | 0.1903 | 0.002138 |  | 8.7 | 1527 | 24 | 79.65 | 16.4 | 1 | 25.54 |  |  |  |  |  |  |
| Andorra | AND | Europe & Central Asia | High | 82904 |  |  |  |  |  |  | 11 | 2.5 | 35.5 |  |  | 71.29 | 100 | 2.096 | 50 |  |  | 90.64 | 100 |  | 100 | 100 | 18.7 | 2.658 |  |  | 3.125 | 0.3714 | 1550 |  |  |  | 0 | 8.883 |  |  | 0 |  |  |  |  | 0 | 0 | 38.91 | 27.3 | 2 | 2.585 | 100 |  | 94.4 | 53.25 | 0.8757 | 15.57 |
| Angola | AGO | Sub-Saharan Africa | Lower middle | 39040039 | 39.3 | 32.3 | 10.33 | 17.4 | 37.6 | 3.4 | 183 | 49 |  | 8.11 | 68.18 | 47.86 | 82.44 | 1.014 | 39.09 | 16.2 | 23.1 |  |  | 1.872 | 55.5 | 56 | 52.9 | 0.08447 | 14.11 |  | 6.843 | 0.02804 | 18.94 | 51.3 | 22.8 | 39.6 | 62.7 | 19.91 | 35.94 | 23.27 | 29.97 | 1.846 | 0.7417 | 0.08474 | 0 | 631800 | 82 | 51.15 | 10.8 | 24 | 4.098 | 25 | 21.51 | 40.7 | 0.3779 | 0.04265 | 7.588 |
| Antigua and Barbuda | ATG | Latin America & Caribbean | High | 94209 |  |  |  |  |  |  | 35 | 9.1 |  | 1.46 |  | 108.4 | 47.54 | 2.761 | 5.556 |  |  |  |  | 8.462 | 100 | 99 | 0.9 | 1.601 |  |  | 2.305 |  |  |  |  |  | 2.646 | 8.416 |  |  | 0 | 4.553 | 3.799 | 0.1296 | 0.7 | 3305 | 49 | 17.85 | 16.5 | 2 | 10.72 |  | 5.501 | 72.73 | 10.68 | 0.9797 |  |
| Argentina | ARG | Latin America & Caribbean | Upper middle | 45851378 | 1 | 28.2 | 56.63 | 2.8 | 8.7 | 12.4 | 33 | 9.5 | 23.5 | 7.94 | 99.14 | 101.6 |  | 4.235 | 41.25 | 34.07 | 15.5 |  | 48.54 | 10.46 | 98.4 | 100 | 9.2 | 4.13 | 7.145 | 81.74 | 13.43 | 0.598 | 1313 | 42.4 | 19.6 | 31.2 | 14.5 | 14.35 | 37.2 | 2.052 | 2.653 | 8.192 | 4.011 | 0.1498 | 12 | 918100 | 83 | 17.09 | 8.8 | 39 | 4.493 | 99.7 | 9.265 | 89.67 | 28.33 | 0.1347 | 10.42 |
