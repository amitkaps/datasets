# Candidates

Every dataset proposed for the collection, with its review and verdict, as [the review](design.md#review) says. A verdict here is proposed until it's agreed. Each dataset is decided on its own, in batches by shape.

{#own}

## Our own

The datasets built for earlier teaching, in [ivis](https://github.com/amitkaps/ivis), [vis](https://github.com/amitkaps/vis), cars, onion and [onions-dataset](https://github.com/amitkaps/onions-dataset). Each has copies in several repositories, and the review picks one.

{#sample}

### sample

Five zones of India with their sales and profit, from `ivis/data/sample.csv`. It's the smallest dataset, a tiny cross-section with two measures in one unit. So it draws grouped bars, a dumbbell and parts of a whole. Visframe's guide uses it as its first example. It has no source beyond itself, so its script writes its rows.

- Visframe's guide adds a `country` column, `India` in every row. The column is kept, since a field with one value is a hazard a tool must handle.
- The `area` column is renamed `zone`, India's word for its North, East, West, South and Central groups of states. `area` read as a measure of land.
- Profit is a part of sales and may fall below zero, as visframe's descriptor states.

**Verdict:** host, with the columns `country`, `zone`, `sales` and `profit`. Agreed.

{#cars}

### cars

Indian cars, from carzoom.in around 2016, kept in three stages. The raw scrape has 42,286 rows of specifications as text, and the tidy table has 833 models with about 60 fields. The small tables have 85 or 41 rows. It fills the many-measures cross-section, with correlation between price, mileage and power, and groups by body and fuel. Its prices are written as `Rs. 7,49,990`, a lakh-grouping hazard.

- The copies differ. `cars/data/cars.csv` has 85 rows with fuel. `ivis` and `vis` have 41 rows with `type` or `category`. Prices are in thousands of rupees in the small tables and in rupees in the tidy one.
- Publishing the scrape is a risk. Single facts aren't protected, but Indian courts have protected compilations as literary works, and the site's terms may forbid scraping. The raw and tidy stages stay out.
- The prices are a decade old.

**Proposed verdict:** host a small table only, about 50 cars, [compiled](design.md#compiled) afresh from makers' published specifications and prices. Each row names its source. It keeps the old columns, so the old examples still read it.

{#money}

### money

The currency India has in circulation, from the Reserve Bank's annual reports. `notes.csv` holds the notes by denomination from 1977 to 2015, long, with value and count. `notesWide.csv` holds the same in wide form, and `rbi_money_circulation.csv` adds coins. It fills a panel of denomination by year and composition over time. It also shows a ranking that changes, and value and count as two views of one fact.

- It ends in 2015, before the 2016 demonetisation and the 2,000-rupee note's life to 2023. Those are the events it's for.
- The long and wide forms are one dataset, so the wide form is made by a script, not kept as a second source.

The source is Table 151, Notes and Coins in Circulation, in the Reserve Bank's [Handbook of Statistics on the Indian Economy](https://www.rbi.org.in/Scripts/AnnualPublications.aspx?head=Handbook%20of%20Statistics%20on%20Indian%20Economy). A new edition comes each year, as a PDF and an XLSX. The 2025-26 edition holds the value in crore rupees of each note and coin, for each year from 1987-88 to 2025-26.

- The Reserve Bank's documents sit behind a bot check, so each edition is [downloaded by hand](design.md#by-hand). The script reads the XLSX, finds the table by its headings and writes the same columns for every edition.
- The table holds value, not the count of pieces. The count comes from the Annual Report's table of banknotes in circulation, which gives three years in each edition. It's a second table of the family, built later.
- The table marks a note not issued with `-`, and one withdrawn but still counted with `0`. These differ, and the descriptor keeps them apart.
- The years are financial years, like `2025-26`, ending on 31 March. The 1,000-rupee note was withdrawn in 1978, brought back in 2000-01 and withdrawn again in 2016.
- The Reserve Bank's [copyright policy](https://www.rbi.org.in/Scripts/Disclaimer.aspx) lets its material be reproduced accurately and without change, with credit to it as the source. So the XLSX is committed as it came, and the dataset credits the Reserve Bank rather than taking CC0.
- The 2- and 5-rupee coins count the coins minted, not those in circulation, as the table's notes say.

**Verdict:** rebuild as `money`, every note and coin by value, from Table 151 of the latest edition. It's long, with `year`, `form`, `denomination` and `value`, and a piece not issued has no row. Each year's update downloads the new edition and reruns the script. Agreed.

{#onion}

### onion

Onion arrivals and prices at Indian markets, which our copies took from the National Horticultural Research and Development Foundation. The daily table has 140,045 rows from 2005 to 2016, and the monthly one 10,320 rows by market, with each market's place. A production table by state and an export table from 1992 sit beside them, and `onions-dataset` adds daily rows for 2020 to 2022. It fills a panel of market by month, a price range with a low, a modal and a high, and points on a map. It also shows seasons and the price shocks of 2013 and 2019, at every scale.

The new source is data.gov.in's [Variety-wise Daily Market Prices Data of Commodity](https://data.gov.in/catalog/variety-wise-daily-market-prices-data-commodity), from Agmarknet, under the Government Open Data Licence. Its API serves each market's lowest, highest and modal price for each day, with the state, district, variety and grade. It has onion rows from 2005 to the day before, and is updated daily.

- It holds no arrival quantity, which NHRDF's tables had. So the old scatter of price against quantity is lost, unless NHRDF's quantities join later as a second table.
- It changes every day, so a build is pinned by the range of dates it asked for, and the rows it got are kept with their sum.
- Twenty years of daily rows run to millions, too many to commit. The fetched rows stay in a local cache, and what's committed is built from them.
- The API needs a key, read from the environment, as [keys](design.md#keys) says.
- Dates come as `23/01/2026`, and grades include `FAQ` and `Non-FAQ`, hazards the script states.

NHRDF has rebuilt [its database](https://nhrdf.org/DatabaseReports.php), and its terms of reuse aren't stated, so it isn't the source. The old scripts in `onion` and `onions-dataset` aren't carried over.

**Proposed verdict:** host as a family, from data.gov.in. A monthly table by market leads, with each market's state and district, and a daily table for one recent year is the large one. The production and export tables are reviewed with their own sources.

{#own-other}

### Others found

- `indairport`, in multidim, holds 124 Indian airports, a counterpart to vega's airports. OurAirports may be a better first source.
- `pincode`, in multidim, holds 39,727 pincodes. Its coordinates look rescaled, not latitudes, so it needs a new source.
- `pop2021`, in vaccines, holds states' projected population with ISO codes and zones.
- `punjab` holds the census codes of Punjab's districts, sub-districts, towns and villages, a tree. Its codes keep leading zeros, a hazard.

Each of these is reviewed with its shape's batch.

{#later}

## Later batches

- **Visframe's samples.** The 15 in `static/sample-data`, each with its descriptor, reviewed against the cells above.
- **Visframe's labelled and benchmark files.** These are mostly pinned, since several can't be shared again. The hand labels stay in visframe, since the profiler is scored against them.
- **New Indian sources.** These are monsoon rainfall by subdivision, electricity by source, migration between states and the tree of states, districts and sub-districts. Cyclone tracks, crop production and election results follow, each with its licence checked.
- **Generators.** One for each cell no real dataset fills, and for the hazards.
