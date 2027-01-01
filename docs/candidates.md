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

Compiling it afresh failed in December 2026. Four passes over makers' websites found all of a car's price, engine, power and mileage for 9 of 40 models.

- Makers give a starting price but rarely the variant or the engine it's for, and their variant tables need JavaScript.
- Hyundai, Kia, Tata, Mahindra, Renault and Skoda publish no ARAI mileage on their sites or in their brochures.
- SIAM's table of declared fuel efficiency by variant stops at 1 April 2020, has no price or power, and its terms forbid reuse without written consent.
- BEE's CAFE reports give each maker's fleet average, not a model's.

**Verdict:** not now. [phones](#phones) fills the many-measures cross-section in its place. Cars come back with a source that gives a variant's price, power and mileage together and can be shared again.

{#phones}

### phones

Every Apple iPhone, Google Pixel and Samsung Galaxy S and Z released from January 2024 and sold in India, a new table [compiled](design.md#compiled) from makers' own pages. It fills the many-measures cross-section that cars once did, and more Indians use a phone than drive a car. These three makers publish each phone's specifications and its India launch price.

- The three lines cover the same range. Each starts near ₹50,000, with the iPhone e, the Pixel a and the Galaxy S FE, and each has a fold, with the iPhone Duo, the Pixel Pro Fold and the Galaxy Z Fold. Samsung's A, M and F phones sit below that range, so they're left out.
- Which phones belong is a rule, not a choice. [updates](#updates) lists every model each maker released, and the build fails on a listed model with neither a row nor a stated reason, like a phone sold only in Korea.
- A model keeps the name `updates` gives it, so the two datasets join on maker and model.
- Each figure is checked against a short quote from its page, committed beside the rows with the page's archived copy. The pages themselves are the makers' copyright, so their text isn't committed.
- A phone is described at its launch, so its rows never need updating. A lower store price later isn't its price.
- A `form` column says whether a phone is a bar, a fold or a flip. Only Samsung makes a flip.
- A fold's screen is its inner one, the one its maker leads with.
- Price runs from about ₹50,000 to ₹1.8 lakh or more, with the folds at the top.
- RAM and storage come in powers of two, so they're discrete.
- Apple publishes neither RAM nor battery capacity, so those cells are empty for iPhones, a missing-value hazard with a known cause.

A first pass compiled 40 phones by hand from 15 brands. Half had no launch price, since Xiaomi, Realme, Motorola, Nothing and iQOO don't publish one on pages that can be read. The hand-picked list also missed every phone of 2026.

**Verdict:** host every iPhone, Pixel and Galaxy S and Z released from January 2024 and sold in India, each at its base variant, about 50 rows. The columns are `maker`, `model`, `form`, `launched`, `price`, `ram`, `storage`, `battery`, `screen`, `weight` and `camera`. Agreed.

{#updates}

### updates

How long each phone gets software updates, from [endoflife.date](https://endoflife.date), whose [repository](https://github.com/endoflife-date/endoflife.date) keeps one file for each maker under the MIT licence. Each model has its release date, the end of its Android upgrades and the end of its security updates, most with a cited source. It fills intervals on a timeline, and support that grew from two years to seven.

- It covers Samsung, Apple, Google, OnePlus, Motorola and Sony, 731 models. Nokia released nothing after 2023, and Fairphone has only six models, so both stay out.
- The files are pinned to one commit of the repository and committed with its licence. They're read with a YAML parser.
- An end date may be `true`, ended on a day not stated, or `false`, not ended or not announced. Neither is a date, so the cell is empty, and a `supported` column says whether security updates still came on the day the files were pinned.
- Apple announces no end date for 34 iPhones, and Samsung gives none for 181 models. Apple, Motorola and Sony give no Android upgrade date at all.
- Its OnePlus list has 9 phones and misses every Nord, a gap the dataset states.

**Verdict:** host every phone of the six makers, with `maker`, `model`, `released`, `upgrades_end`, `security_end` and `supported`. Agreed.

{#fuel-efficiency}

### Fuel efficiency, proposed

Two official tables found while compiling cars, each its own dataset.

- **SIAM's declared fuel efficiency.** 303 car variants as on 1 April 2020, with kerb weight, engine size, fuel, km a litre and CO₂. Its CNG rows are in km a kilogram in the same column, a hazard. Its terms forbid reuse without SIAM's written consent, so it waits on asking.
- **BEE's CAFE compliance.** Each maker's fleet-average CO₂ against its target, from 2017-18 to 2021-22, about 20 makers a year. It fits actual against target and a ranking that changes. BEE's terms are to be checked.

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
- Twenty years of daily rows run to 3.4 million, too many to commit. So 13 large markets are kept, and their 81,014 daily rows are committed gzipped, at 540 KB, since CI rebuilds only from what the repository holds.
- The API needs a key, read from the environment, as [keys](design.md#keys) says.
- Dates come as `23/01/2026`, and grades include `FAQ` and `Non-FAQ`, hazards the script states.
- Prices come as rupees a quintal, some with a half. A low or high of 0 means not reported. The records stop on 5 November 2025, though the resource is updated daily.

NHRDF has rebuilt [its database](https://nhrdf.org/DatabaseReports.php), and its terms of reuse aren't stated, so it isn't the source. The old scripts in `onion` and `onions-dataset` aren't carried over.

**Verdict:** host as a family, from data.gov.in. A monthly table by market leads, with each market's state and district, and a daily table for one recent year is the large one. The production and export tables are reviewed with their own sources. Agreed, with [diwali](#diwali) beside it.

{#diwali}

### diwali

The day of Diwali in India each year, a small table that marks the festival on [onion](#onion)'s prices. Visframe's landing page tells that story, that onions cost most at Diwali. It's a time series of one date a year, tiny, with a month that's October or November.

- The source is the `DIWALI_INDIA_DATES` table of the [holidays](https://github.com/vacanza/holidays) library, under MIT. The library cites timeanddate.com for each date.
- The table is Python, so it's [extracted with Python](design.md#python-extract) into a plain CSV, and that's committed.
- It runs from 2001 to 2035, so the later years are dates almanacs give ahead.

**Verdict:** host, with the columns `year`, `date` and `month`. Agreed.

{#monsoon}

### monsoon

India's rainfall each month, as `monsoon`, for visframe's story that the monsoon brings most of the year's rain. It's a long monthly series with a season for each month, so it shows the same rain at the grain of a month, a season and a year, and the drought years stand out.

- The source is IMD's [all-India area-weighted rainfall](https://api.data.gov.in/resource/722e2530-dcb1-4104-bd8f-5a0b22e68999) on data.gov.in, under the Government Open Data Licence, from 1901 to 2015. It needs a key, as [keys](design.md#keys) says.
- Each year is a row with a column a month, so the script turns it long, a row a month. Its seasonal and annual totals are left out, since they're sums of the months, and the script checks they agree.
- The subdivisions' table, 36 regions to 2017, is the next table of this family.

**Verdict:** host as `monsoon`, with `month`, `season` and `rain`. Agreed.

{#migration}

### migration

How many people each state counted in Census 2001 had last lived in another, for visframe's story of who leaves and who takes them in. It's a matrix of 35 places by 35, as 1,190 pairs, a relation between states, with the reasons for moving beside each count.

- The source is the census's Table D-3 on data.gov.in, one resource a state, under the Government Open Data Licence. A whole table often comes back cut short, so the fetch asks only for the rows the build reads.
- The census spells a few last residences otherwise, like `Chandigargh` and `Uttranchal`, so the script mends them to the states' own names, and stops on any it doesn't know.
- The names are 2001's, like Orissa, Uttaranchal and Pondicherry. Census 2011's D-3 table isn't on data.gov.in yet, so the later census waits for its source.

**Verdict:** host as `migration`, a row a pair of states, its `destination` and `origin`, with the reasons. The names aren't `from` and `to`, which read as words of a design. Agreed.

{#oscars}

### oscars

Every film that won the Academy Award for Best Picture, with its ceremony's year, its length and its genres. It fills overlapping sets, a list in one column, which no other dataset here has. So it draws a count by genre, a dot grid of the combinations and each genre over time. A bubble set doesn't read over it, since the outlines of three genres cross everywhere among 98 films.

- The source is Wikidata, under CC0. IMDb's files allow only non-commercial use, and other film tables copy them, so they're out.
- It's complete, 98 ceremonies with a winner each, and the build checks that.
- Wikidata's genres are fine, 75 for 98 films, so the script folds them into 12 broad ones by [a stated table](../data/oscars/genres.ts). Most labels that name a form or a subject, like a silent film, fold into nothing.
- Editors tag films unevenly, and The Godfather has 11 genres where Hamlet has one. So a genre's count says how Wikidata tags the winners, not what the Academy likes.
- The year is the ceremony's, since a film's release has a date in each country.
- Its Indian counterpart is the National Film Award for Best Feature Film, by the language of each film. It isn't reviewed yet.

**Verdict:** host as `oscars`, with `film`, `year`, `length` and `genres`. Agreed.

{#languages}

### languages

The mother tongues of every Indian city and town of at least 100,000 people in Census 2011, 506 of them. It's the Indian set of overlapping groups, since 350 cities have two or more languages common in them, like Hindi beside Urdu.

- The source is the census's Table C-16 on data.gov.in, one resource a state, under the Government Open Data Licence. Each state's towns add up to its urban people in every language, and the build checks that.
- The table counts towns only, so villages have no row, and a city's suburbs are cities of their own.
- A language is the census's group of mother tongues, so Bhojpuri, Rajasthani and Chhattisgarhi count as Hindi. A story of those needs the finer rows, which the source has.
- A language is common in a city when 5% or more of its people have it as their mother tongue. The languages people speak second are in Table C-17, which isn't on data.gov.in.
- The names are 2011's, like Bangalore and Gurgaon, and Andhra Pradesh includes Telangana. Aurangabad names a city in two states, so the key is the city and its state.

**Verdict:** host as `languages`, with `city`, `state`, `people`, `language`, `share` and `languages`. Agreed.

{#own-other}

### Others found

- `indairport`, in multidim, holds 124 Indian airports, a counterpart to vega's airports. OurAirports may be a better first source.
- `pincode`, in multidim, holds 39,727 pincodes. Its coordinates look rescaled, not latitudes, so it needs a new source.
- `pop2021`, in vaccines, holds states' projected population with ISO codes and zones.
- `punjab` holds the census codes of Punjab's districts, sub-districts, towns and villages, a tree. Its codes keep leading zeros, a hazard.

Each of these is reviewed with its shape's batch.

{#visframe}

## Visframe's samples

The samples in visframe's `static/sample-data`, reviewed one at a time against the cells above, as its copies move here.

{#census}

### census

The states and union territories of Census 2011, each split into rural and urban people. Visframe's `india-census-2011` is a cross-section with a rate that needs a weight, and a state that rolls up to a zone. Splitting each state adds a composition.

- Visframe's copy says its figures are approximate and names no table. Against the census it's wrong in a few places, like a density of 56 for Jammu & Kashmir where the census says 124. So it's rebuilt, not copied.
- The source is the Primary Census Abstract on data.gov.in, under the Government Open Data Licence. Each state's rural and urban counts add up to its total, and the states' to India's, and the build checks both.
- It leaves out three subdivisions of Manipur's Senapati district, so Manipur has 2.57 million people here where the census's final total has 2.86 million.
- It has no land area, so there's no density. That waits for a second source that states area.
- Visframe's regions name no source, so the zones here follow India's Zonal Councils.

**Verdict:** host as `census`, rebuilt, with `state`, its two-letter `code`, `zone`, `residence`, `people`, `female`, `over_6`, `literate` and `literacy`. Agreed.

{#trade}

### trade

India's exports to and imports from the United States, Russia, China and the European Union, from visframe's `india-trade`. It fills a measure on both sides of 0, a surplus against a deficit, which no other dataset here has.

- The source is a Ministry of Commerce table on data.gov.in, under the Government Open Data Licence. All 72 of visframe's rows match it.
- The UK is left out, since the European Union counts it until it left. So is 2022-23, which counts ten months.
- A later table gives the European Union to 2024-25, but the other partners would need theirs before a year is added.
- Visframe names a financial year by the year it starts in. Here it's the year it ends in, as [money](#money) has it, so the two join.

**Verdict:** host as `trade`, with `year`, `partner`, `exports`, `imports` and `balance`. Agreed.

{#penguins}

### penguins

Three species of penguin, measured on three islands near Palmer Station, Antarctica. It's the set most people learn a scatter plot on, and the reason to have it is the trend that reverses. Bill depth falls with bill length over all the penguins, and rises within each species.

- The first source is the palmerpenguins package, under CC0. Visframe's copy came through vega-datasets, and all its rows match but one, whose sex it writes as `.` where the source has none.
- The source also gives the year each penguin was measured, which visframe's copy lacks, so it's kept.
- Visframe names the bill a beak. The source says bill, so it's `bill_length` and `bill_depth` here.
- It has no Indian counterpart yet. A bird or animal survey with sizes for each animal would be one.

**Verdict:** host all 344, with `species`, `island`, `bill_length`, `bill_depth`, `flipper`, `mass`, `sex` and `year`. Agreed.

{#diamonds}

### diamonds

The price, grades and size of round diamonds, from ggplot2. It fills the medium scale, and it's the set for points on top of each other. Price is skewed, weights bunch just above round numbers, and the best cut costs the least on average until weight is held.

- The first source is ggplot2's own table of 53,940, under MIT. All 5,000 of visframe's rows are in it.
- 5,000 are drawn from a seed, so a browser can draw every row. The whole table is committed gzipped at 565 KB, since CI rebuilds only from what the repository holds.
- Some sizes are 0, which no stone has, so those cells are empty.
- ggplot2 doesn't say where or when the prices were collected.

**Verdict:** host 5,000, with the source's own field names, since people know them. Agreed.

{#stocks}

### stocks

The monthly price of five US technology companies from 2000 to 2010, from vega-datasets. It fills a small panel of lines, with one company starting later than the rest.

- Vega-datasets states no source and no licence for it. Visframe's descriptor traces it to Yahoo Finance, whose data isn't free to share again.
- [onion](#onion) and [trade](#trade) already fill a panel over time.
- No Indian share index can stand in. The Nifty and the Sensex belong to their exchanges, which license them, and the Reserve Bank's monthly Sensex table names BSE as its source. Data.gov.in has neither.
- Shares of single Indian companies, like TCS and Wipro, can't either. [NSE's policy](https://www.nseindia.com/static/market-data/nse-data-policy) says it owns the data and bars subscribers from redistributing it. Its data for research needs a declaration of confidentiality. BSE's terms for its daily files weren't found.
- [`prices`](#prices) takes its place, as lines indexed to a common start.
- The rupee against the US dollar, each month from January 2019 to June 2022, is on data.gov.in too. It's one line of 42 points, so it isn't proposed.

**Verdict:** not hosted, since its licence doesn't allow it. Agreed.

{#prices}

### prices

The wholesale price of seven goods in India each month, in place of visframe's `stocks`. It fills a panel of lines that share an axis only once each is indexed to a common start.

- The source is the Office of the Economic Adviser's Wholesale Price Index on data.gov.in, under the Government Open Data Licence. It has 869 goods and groups, from April 2012 to October 2023, with no month missing.
- Seven are kept that people buy and whose prices move apart. They're onion, tomato, milk, petrol, LPG, cotton and gold.
- Each financial year's months average to the figure the source states for that year, for every good, and the build checks it.
- It ends in October 2023. A newer series has its base in 2022-23 and starts in April 2023, and joining the two would be an estimate, so it's left out.
- `index` is stated as an amount that doesn't sum, not as visframe's `index`. That word has no true zero there, so visframe would refuse to rebase it, and a price at 200 is twice one at 100.
- [`onion`](#onion) holds prices in rupees for 13 markets. This holds one figure for the country, as an index.

**Verdict:** host as `prices`, with `good`, `month` and `index`. Agreed.

{#weather}

### weather

The daily heat, rain and wind of Delhi, Mumbai and Bangalore from 2020 to 2023, in place of visframe's `seattle-weather`. It fills a calendar of days, and compares three climates. Delhi swings from 1 to 46 °C, Mumbai takes most of its rain in four months, and Bangalore stays mild.

- The source is NOAA's Global Surface Summary of the Day, read from its open bucket on AWS. NOAA lets anyone use it, asks for credit, and asks that changed data isn't called its own.
- The stations are Safdarjung, Mumbai's airport and Bangalore's city observatory. They're measured, where NASA's POWER is a model over squares of about 50 km, and its square for Mumbai runs well inland.
- NOAA's longer daily record, GHCN-Daily, was looked at first. It lacks most of Mumbai's highest temperatures from 2016.
- 2020 to 2023 misses 3 to 5 days a city, where 2024 misses 13 to 16. A missing day keeps its row with empty cells, so a line breaks there.
- Rain is empty on 90 more days. On more than half the days the station sent no rain figure and saw none, and NOAA writes 0. Those stay 0, and the field says so.
- NOAA's day runs on Greenwich time, so rain can fall on the day beside its Indian date.
- The units are turned from Fahrenheit, inches and knots into °C, mm and km/h.
- It isn't made longer to show climate change. NOAA has these stations from 1973, but the early years lack many days of rain, and a growing city warms its own station. [`heat`](#heat) shows it instead.

**Verdict:** host as `weather`, with `city`, `date`, `high`, `low`, `rain`, `wind` and `sky`, which is thunder, rain, fog or dry. It has 4,383 rows. Agreed.

{#heat}

### heat

India's average temperature each month from 1901 to 2021, asked for as a longer series beside [`weather`](#weather) that shows climate change. It fills a slow trend under a strong season.

- The sources are IMD's monthly mean and minimum tables on data.gov.in, under the Government Open Data Licence. Each year's months average to the annual figure the source states, and the build checks it.
- It's for the whole country, so no one city's growth is in it. The 2010s were 0.8 °C warmer than the 1900s.
- `change` is each month against the same month's average over 1961 to 1990. The World Meteorological Organization keeps that base for long-term change.
- An older IMD table, to 2019, starts more than a degree cooler, so it would show nearly twice the warming. The newer one is used.
- IMD's matching table of highest temperatures wasn't found to 2021, so it's left out.
- It pairs with [`monsoon`](#monsoon), which has the same months and seasons to 2015.

**Verdict:** host as `heat`, with `month`, `season`, `mean`, `low` and `change`. Built on the ask for a longer series, and open to change.

{#movies}

### movies

The budget, takings and ratings of about 3,200 films, from vega-datasets. It's a wide, untidy table, with many empty cells and two ratings of the same thing.

- Vega-datasets states no source and no licence for it. The ratings are named for Rotten Tomatoes and IMDb, and neither allows its ratings to be shared again.
- [`oscars`](#oscars) already covers films, from Wikidata, which is open.
- What it loses is a wide table with many empty cells, which [`quakes`](#quakes) fills.

**Verdict:** not hosted, since its licence doesn't allow it. Agreed.

{#quakes}

### quakes

The world's significant earthquakes from 1950 to 2025, in place of [`movies`](#movies) as the wide, untidy table with many empty cells. It has 17 fields and 2,950 rows, close to the size of `movies`.

- The source is NOAA's Significant Earthquake Database. NOAA's record says access is unrestricted and asks for a citation. [Its data policy](https://www.ncei.noaa.gov/sites/default/files/2023-12/NCEI%20PD-10-2-02%20-%20Open%20Data%20Policy%20Signed.pdf) puts federal data in the public domain in the United States, and aims for CC0 elsewhere. No page names a licence for this table, so the descriptor says `other-open`.
- The gaps are real. About 79% of quakes have no cost, 56% no deaths recorded and 55% no intensity, while 2% have no magnitude.
- An empty toll can mean that nobody died or that nobody wrote it down. NOAA never writes a toll of 0, so neither does this.
- The years before 1950 are left out, since most of their tolls and depths are empty. So is 2026, which NOAA is still adding to.
- The country and place stay in NOAA's capitals, with their uneven spacing. Tidying them would lose what the table is for.
- The World Bank's country indicators have clearer terms, but fewer rows, no dates and little text. Films from Wikidata would be a fourth set about films.

**Verdict:** host as `quakes`, with `id`, `date`, `region`, `country`, `place`, `latitude`, `longitude`, `depth`, `magnitude`, `intensity`, `tsunami`, `damage`, `cost`, `deaths`, `injuries`, `destroyed` and `damaged`. Agreed.

{#countries}

### countries

How 217 countries and territories stand on 53 measures, grouped under the UN's 17 Sustainable Development Goals. It's the widest table here, at 58 fields, beside the untidy one in [`quakes`](#quakes).

- The source is the World Bank's World Development Indicators. Its service states CC BY 4.0 for each of the 53, and the build stops if one doesn't.
- The UN's own database has fewer gaps and the official indicators, but no terms for sharing it were found. So the goals are the UN's and the figures are the Bank's. Some indicators stand in for a goal, like resource rents for goal 12.
- Each cell is a country's latest figure from 2015 to 2025, so a row mixes years. Each field says which year half its figures reach.
- About 20% of the cells are empty, and they stay empty.
- The Bank gives Venezuela's research spending and Somalia's taxes as thousands of times their economies, so both are left out. Zimbabwe's education spending, at 60% of GDP, looks wrong too, but can't be ruled out, so its field says so.
- [`gapminder`](#gapminder) has three measures over 75 years, and this has many at one time.

**Verdict:** host as `countries`, with `country`, `code`, `region`, `income`, `population` and the 53 measures, as [its source](../data/countries/source.ts) lists them by goal. Agreed.

{#flights}

### flights

The number of flights between each pair of twelve US airports, 132 rows, from vega-datasets. It's a small network, with each airport as both an origin and a destination. An Indian table takes its place here.

- Vega-datasets gives no year for it, so a reader can't say what the counts are of.
- Data.gov.in has the passengers and freight each airline carried on each international route to or from India in 2015-16, under the Government Open Data Licence. It counts both directions.
- It has 332 routes and 86 airlines, over 583 rows. The passengers add up to the totals it states, both ways.
- It fills a network whose two sides differ, Indian cities and foreign ones. [`migration`](#migration) has the same states on both sides.
- City names need tidying, like Brusells and Muenchen. Three pairs of rows share an airline and a route, so they would be added together. Routes between two foreign cities have a subtotal of their own, so they would be left out.
- No table of flights within India turned up there.

**Verdict:** host as `flights`, from the Indian table, with `airline`, `city` and `country` abroad, `india`, `arriving`, `leaving` and the freight each way. Agreed.

{#gapminder}

### gapminder

The income, life expectancy and population of each country, which most people know from Hans Rosling's moving bubbles. It fills two rates that need a log scale and a weight, and a path for each country over time.

- Visframe's copy is one year, 2015, with 187 countries. Gapminder has revised its figures since, so Afghanistan's life expectancy in 2015 was 57.6 there and is 66.3 now. So it's rebuilt, not copied.
- The source is Gapminder's Fast Track tables on GitHub, under CC BY 4.0. They're pinned to one commit.
- Every five years from 1950 to 2025 gives 16 points a country and about 3,100 rows. India goes from a life of 39 years to 72.
- Recent years are partly Gapminder's own estimates, and the tables run on to 2100, so the projections are left out.

**Verdict:** host as `gapminder`, with `country`, `region`, `year`, `income`, `life` and `population`. Agreed.

{#roads}

### roads

India's road accidents and road deaths since 1970, in place of visframe's `driving`. That's the set for a connected scatter plot, where a path through two measures says what two lines don't.

- Visframe's `driving` is miles driven and the price of petrol in the United States. Vega-datasets states no licence for it.
- Accidents and deaths rose together until 2010, to about 5 lakh accidents. Then accidents levelled off and deaths kept rising, from 1.35 lakh to 1.77 lakh in 2024. So the path turns upward, with a sharp loop in 2020.
- The source is a Ministry of Road Transport table on data.gov.in, under the Government Open Data Licence. It gives 1970, 1980 and 1990, then each year from 1995 to 2024, 33 points.
- It also has the injured, the population and the registered vehicles to 2022, so deaths can be read against vehicles.

**Verdict:** host as `roads`, with `year`, `accidents`, `killed`, `injured`, `people` and `vehicles`. Agreed.

{#power}

### power

The electricity each Indian state made from each source, in place of visframe's `iowa-electricity`. It fills a composition over time, and adds a place to it.

- The source is a table of the Ministry of Power on data.gov.in, under the Government Open Data Licence. The states add up to its all-India total, for every source and year.
- It runs from 2020-21 to 2024-25. The part year to February 2026 is left out.
- Solar more than doubles, from 60 to 144 billion units. Coal grows more in units, from 951 to 1,299, so it stays most of the total.
- It's five years where Iowa has 17, since no longer table by source was found. The states make up for it.

**Verdict:** host as `power`, with `state`, `code`, `year`, `source`, `kind` and `units`. Agreed.

{#jobs}

### jobs

The share of India's workers and of its economy in each industry, from 1983 to 2025, in place of visframe's `industries`. That's the monthly unemployed of the United States by industry, from the Bureau of Labor Statistics.

- India has no monthly count like it. The nearest is [Data For India's charts](https://www.dataforindia.com/agriculture-shift/), which join forty years of the National Statistics Office's job surveys. They're under CC BY 4.0, and each chart downloads as a CSV.
- Farming falls from 69% of workers in 1983 to under half by 2025, and still employs the most people. It was a third of the economy in 1983.
- The surveys came every few years until 2017, so the gaps between points differ. The set keeps the survey years, so the economy's yearly shares between them are left out.
- Shares can't be summed over years, unlike the American counts, so a streamgraph isn't its chart.
- The economy's share of each industry stops at 2018, but for services in 2024 and industry in 2025. The other cells are empty.

**Verdict:** host as `jobs`, with `year`, `sector`, `industry`, `workers` and `economy`, both as shares. Agreed.

{#pudding}

## The Pudding's datasets

Visframe uses 15 files of [The Pudding](https://github.com/the-pudding/data), two in its examples and 13 to test its profiler. All are under the MIT licence. That covers The Pudding's own work, and not always what it was gathered from. So the rule is to keep what The Pudding measured itself, and to tell the rest with Indian data.

**Verdict:** mix and match. Keep `pockets` and `shades`, and add `tigers`, `hours`, `censor`, `film` and `cricket`. Agreed.

{#pockets}

### pockets

The pockets of 80 pairs of jeans, which two of The Pudding's writers measured in shops in 2018. It's kept as it is, since it's iconic and its own.

- Women's front pockets are 14 cm deep on average, and men's 23. Only one of the women's is deeper than the shallowest of the men's, so the two groups hardly overlap.
- Each of the 20 brands has two pairs for women and two for men, all for a 32 inch waist. So brands and prices compare fairly.
- The source also has the narrowest and shallowest measures, the rivets and the fabric. They're left out, since they only served to draw the pocket's shape.

**Verdict:** host as `pockets`, with `brand`, `gender`, `style`, `name`, `price` and the depth and width of the front and back pockets. Agreed.

{#shades}

### shades

The 625 shades of 39 foundations, which The Pudding gathered from makers' sites in 2018. It's kept too, since it's its own work and has India's best sellers beside those of the United States, Nigeria and Japan.

- It's the one set here whose data is a colour, so a mark can be drawn in the value it stands for.
- The source's group mixes a country with a reason for being picked, so it's split in two.
- One foundation has no hue, saturation or value in the source. All three are worked out from the hex code, and agree with the source elsewhere.

**Verdict:** host as `shades`, with `brand`, `product`, `country`, `group`, `shade`, `color`, `hue`, `saturation`, `value` and `lightness`. Agreed.

{#tigers}

### tigers

India's tigers in each state every four years from 2006 to 2022, in place of The Pudding's whales and dolphins in captivity.

- The source is a table on data.gov.in, under the Government Open Data Licence. The tigers go from 1,411 to 3,682.
- It suits a slope or a line for each state. Madhya Pradesh and Karnataka climb, while Odisha and Chhattisgarh fall.
- A state not assessed in a year has no row, which differs from the 0 of Mizoram.
- Three of the source's totals are 1 to 4 off the parts they're made of. The build states each, and stops on any other.

**Verdict:** host as `tigers`, with `state`, `code`, `landscape`, `year` and `tigers`. Agreed.

{#hours}

### hours

How women and men spend the 24 hours of a day, in place of The Pudding's women in headlines.

- The source is the National Statistics Office's Time Use Survey of 2024, through [Data For India](https://www.dataforindia.com/time-use/), under CC BY 4.0.
- In the labour force, women do 4.8 hours of unpaid work a day and men 1.1. Outside it, women do 6.6 and men 0.6.
- Each group's seven activities add up to 24, so it's a composition that every reader knows the whole of.
- The article's other charts split activities in other ways, so they can't join this one. The survey's own files could give states and ages, and would be a review of their own.

**Verdict:** host as `hours`, with `gender`, `work`, `activity` and `hours`, 28 rows. Agreed.

{#censor}

### censor

What India's censor board asked films to remove or change. It's the Indian set about films, beside [`film`](#film).

- The source is [CBFC Watch](https://github.com/diagram-chasing/censor-board-cuts), a table of 102,983 cuts read from the board's site. It's under the Open Database Licence, so this one dataset carries that licence too.
- 5,000 are drawn from the 49,000 certified from 2018 to 2024 that have a reason. A language model sorted the reasons, so some are wrong.
- The board's words for each cut are left out, since many are the swearing itself. So are the names of the officers and applicants.

**Verdict:** host as `censor`, with `film`, `language`, `date`, `rating`, `cut`, `action`, `medium`, `reasons` and `seconds`. Agreed.

{#film}

### film

What the biggest films in US cinemas were shot on, as digital took over from film. Visframe's example and story follow each film's dot from one pack to its year and its director.

- The source is The Pudding's own table for [its essay](https://pudding.cool/2018/08/filmordigital/), under its MIT licence. The Pudding worked out the medium itself, from the cameras and negatives on IMDb. The list of top films came from The Numbers.
- The page says where the facts came from. The budgets, genres and cameras are left out, since they're those sites' facts and no chart here needs them.
- 1,139 of the 1,195 films are kept, and the rest have an unclear medium. No table of what Indian films were shot on was found.
- `hits` and `path` are worked out here, for the story of the directors who switched.

**Verdict:** host as `film`, with `title`, `year`, `medium`, `director`, `hits` and `path`. Agreed.

{#cricket}

### cricket

How players' careers in the Indian Premier League run, in place of three basketball files. Those are `players`, from school star to the NBA, one-hit wonders and clutch shooting. Their facts came from Basketball Reference.

- The source is [Cricsheet](https://cricsheet.org/licensing/), which has every ball of 1,243 matches under the Open Data Commons Attribution Licence.
- It covers all 19 seasons from 2008 to 2026, with 3,354 rows for 809 players. The archive grows, so a new season is a new fetch.
- Every ball is too many rows for a chart's sample, and a match is too short to show a career. A season is the step at which careers rise and fall.
- It keeps counts and no rates, since a strike rate or an average can be worked out from them for any group.
- The build follows the scorecard's rules, and gives the known records, like Virat Kohli's 973 runs in 2016.

**Verdict:** host as `cricket`, with `player`, `year`, `season`, `team`, `matches` and the counts of batting and bowling. Agreed.

{#pudding-out}

### Not matched

- **Mars weather.** [`weather`](#weather) and [`heat`](#heat) already do its work.
- **Boy bands and top films.** No open Indian match was found.
- **Two of school dress codes, the words Kidz Bop drops and a comedian's captions.** The captions are the comedian's words, and the others mean little outside the United States.

The files visframe tests its profiler with stay pinned there. A dataset hosted here can reach visframe's gallery, so a test file that moves should be swapped for a fresh one there.

{#networks}

## Networks and trees

What takes the place of visframe's last five samples. `alphabet` is kept. `miserables` and `flare` make way for an Indian network and an Indian tree.

{#alphabet}

### alphabet

How often each letter appears in English text, 26 rows. It's kept, since everyone knows what to expect of it.

- Visframe's shares come from a book on codes, through a web page that states no licence. So they're counted again from six novels in the public domain, which hold three million letters.
- Each new share is within half a point of the old one, and E, T, A and O still lead in that order.

**Verdict:** host as `alphabet`, with `letter` and `share`. Agreed.

{#metro}

### metro

Bangalore's Namma Metro, for a map in the style of Harry Beck's of the London Underground. It's a network with places, lines and an order along each.

- The source is [an unofficial timetable feed](https://github.com/Vonter/bmrcl-gtfs), built from the operator's timetables and OpenStreetMap, under the Open Database Licence. It has 88 stations on four lines, with the Pink Line that opened in November 2026.
- A row is a line's stop, with the station, its place in the line's order and its coordinates. Three stations are on two lines each. So Beck's straightened map and the true map come from the same rows.
- [A second source](https://github.com/Vonter/bmrcl-ridership-hourly) has the passengers between each pair of 83 stations for 18 days of August 2025. The operator gave it under the Right to Information Act, and it's under the same licence. It could follow as a flow of its own, and it's older than the Pink Line.

**Verdict:** host as `metro`, with `line`, `stop`, `station`, `code`, `latitude` and `longitude`. Agreed.

{#mahabharata}

### mahabharata

The Mahabharata's characters, linked when a section names them both, in place of `miserables`, which does the same for Les Misérables.

- No open table of this was found. It's counted from Kisari Mohan Ganguli's English translation, which is in the public domain.
- The names are a list written by hand, since Arjuna is also Partha and Dhananjaya. A phrase like `son of Drona` counts as the son and not as Drona.
- Draupadi is often called Krishna in the first four books. There Krishna counts only by his other names.
- Characters who share a name with another are left out, like Uttara, Chitrasena, Lakshmana and the three called Rama. So are gods, and Sanjaya and Vaisampayana, who tell the story.
- Nearly every pair shares a section or two, so a link needs ten. It's still a dense network, with 789 links, and a chart may ask for more.
- A family tree is the other way to draw them. Wikidata's links join 94 of its characters, and [one atlas](https://github.com/siddhartha047/epic-character-atlas) has read only the first part of the book. Both have gaps, so the family would follow once it's checked by hand.

**Verdict:** host as `mahabharata`, with `source`, `source_side`, `target`, `target_side` and `sections`. Agreed.

{#tongues}

### tongues

India's languages and the mother tongues within each, as a tree with a size, in place of `flare`.

- The source is Census 2011's Table C-16 for the whole country, from the census's own site. The copy on data.gov.in that [`languages`](#languages) reads counts towns only, where Bhojpuri has a tenth of its speakers.
- The census groups the mother tongues into 121 languages, and leaves the rest unnamed. It names a mother tongue when 10,000 people or more speak it.
- It says something people argue about, that Bhojpuri, Rajasthani and Chhattisgarhi are counted within Hindi.

**Verdict:** host as `tongues`, with `language`, `tongue` and `people`. Agreed.

{#basket}

### basket

What India's consumer price index counts, as a tree six levels deep with a weight on each item. [`tongues`](#tongues) is a tree of two levels, and [`mughals`](#mughals) has no size. So this takes over from visframe's `flare`, where each row names its parent and the end rows carry an amount.

- The source is Annexure 5.3 of the report that set the 2024 series, from the statistics ministry. It gives 358 items by state, rural and urban, under 12 divisions, 43 groups, 92 classes and 162 subclasses.
- The source has no row for the whole country. Each item's weight is the sum of its shares over the states, and the items add up to the weights the source states for its groups.
- [The ministry's copyright policy](https://www.mospi.gov.in/CopyrightPolicy) lets anyone share and adapt its Category A data, for any use, with credit. Its guidelines of 2019 list the consumer price index in that category. The final text of 2026, which the policy names, wasn't read.
- The policy asks that adapted data says so and isn't called official, so the citation does.
- The report's own tree names six items of ration grain with no weight, like ragi and barley. They aren't in the weights table, so they're left out.
- The source ends most names of classes and subclasses with a mark like `(ND)`, for how long the goods last. The marks are dropped.
- Of the 310 parents, 178 hold one child, since the UN's levels go deeper than India's items do. They're kept, as a hazard.
- The split into rural, urban and states is left out, since a tree needs one size.

**Verdict:** host as `basket`, with `code`, `parent`, `name`, `level` and `weight`. Agreed.

{#mughals}

### mughals

The family tree of the Mughal emperors, for a tree with no size, where the order of birth matters.

- The source is Wikidata, under CC0. It holds 124 people from Babur down. The tree keeps the 20 emperors, their children and the princes between them, 85 people in all.
- Wikidata gives two years for seven people, and it writes some names oddly. The script states each choice, and leaves out four children who are a legend, stated twice or doubtful.
- The reigns are Wikidata's too, to the day. It took most of them from Wikipedia, so they're one account and not a second check. The years usually given for 17 emperors agree with it once its days are in the calendar of the time.
- Wikidata also counts three who held the throne for less than a year, Azam Shah, Shah Jahan III and Jahan Shah IV. They're kept, since others reigned as briefly.
- It's for showing how the throne passed down the family. The reigns' days also allow a timeline, where 1719 has four emperors.

**Verdict:** host as `mughals`, with `person`, `parent`, `gender`, `born`, `died`, `reign_start` and `reign_end`. Agreed.

{#stars}

### stars

How far America's best high school basketball players went, for the story where each player falls to the level they stopped at.

- The source is The Pudding's own table for [its essay](https://pudding.cool/2019/03/hype/), under its MIT licence. The Pudding worked out the levels itself, from Basketball Reference's facts. So its names, ranks and levels are kept, and the statistics aren't.
- It covers every ranked player from 1998 to 2013, 1,535 of them. Visframe's story reads the 100 of 2002, which are the rows of that year.
- [`cricket`](#cricket) stays, since it tells how careers rise and fall by season, and this tells where they end.

**Verdict:** host as `stars`, with `year`, `place`, `name`, `rank` and `level`. Agreed.

{#networks-out}

### Left out

- **`penguin-flows`.** It's the penguins counted again, and [`migration`](#migration) is a flow of its own.
- **`pizza`.** It states no licence, and its story is a shop's sales. [`money`](#money) and [`power`](#power) do its work.
- **Trains between stations.** [An open copy](https://github.com/datameet/railways) under CC0 has 5,208 trains and 8,990 stations, but from 2016. It's too large for a sample, and the metro does its work.

{#later}

## Later batches

- **Visframe's labelled and benchmark files.** These are mostly pinned, since several can't be shared again. The hand labels stay in visframe, since the profiler is scored against them.
- **New Indian sources.** These are monsoon rainfall by subdivision, migration between states and the tree of states, districts and sub-districts. Cyclone tracks, crop production and election results follow, each with its licence checked.
- **Generators.** One for each cell no real dataset fills, and for the hazards.
