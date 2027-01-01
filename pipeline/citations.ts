/** @prose
 * # Citations
 *
 * The full citation of each source whose `CREDIT` is shorter than it, as
 * [a short credit](../docs/design.md#short-credit) says. It names the table, the edition or the
 * chain a figure came through, which a chart's source line has no room for. [The page](./page.ts)
 * prints it under the source.
 */

/** Each dataset's full citation, by its slug, where its `CREDIT` leaves something out. */
export const CITATIONS: Readonly<Record<string, string>> = {
  alphabet: "Counted from six novels in the public domain, on Project Gutenberg.",
  basket:
    "Ministry of Statistics and Programme Implementation, Expert Group Report on Comprehensive Updation of Consumer Price Index, January 2026, Annexure 5.3. Adapted by adding up the states and rounding, so it isn't an official statistic.",
  censor:
    "CBFC Watch, by Diagram Chasing, from the Central Board of Film Certification's records, under the Open Database Licence.",
  census:
    "Office of the Registrar General and Census Commissioner, India, Primary Census Abstract 2011, via data.gov.in.",
  countries:
    "World Bank, World Development Indicators, CC BY 4.0, read on 1 January 2027, with figures rounded to four digits and two wrong series left out.",
  cricket:
    "Cricsheet, ball-by-ball data of the Indian Premier League, under the Open Data Commons Attribution Licence.",
  diamonds: "The diamonds table of ggplot2 4.0.0. The 5,000 rows are drawn from its 53,940.",
  diwali: "The holidays package, version 0.111, by Vacanza Team, which cites timeanddate.com.",
  film: "The Pudding, Film or Digital, by Damar Aji Pramudita, with facts from IMDb and The Numbers.",
  flights:
    "Ministry of Civil Aviation, Airline-wise City-Pair wise Scheduled International Passengers and Freight, 2015-16, via data.gov.in.",
  gapminder: "Free data from Gapminder.org, Fast Track, CC BY 4.0, with income rounded.",
  heat: "India Meteorological Department, Ministry of Earth Sciences, Monthly, Seasonal and Annual Mean and Minimum Temperature Series, 1901-2021, via data.gov.in.",
  hours:
    "Data For India, How Indians spend their day, from the National Statistics Office's Time Use Survey, CC BY 4.0.",
  jobs: "Data For India, The move away from agriculture, by Abhishek Waghmare, from the National Statistics Office's surveys, CC BY 4.0.",
  languages:
    "Office of the Registrar General and Census Commissioner, India, Census 2011 Table C-16, via data.gov.in.",
  mahabharata:
    "Counted from Kisari Mohan Ganguli's English translation, 1883 to 1896, on Project Gutenberg.",
  metro:
    "Vonter's timetable feed, from the Bangalore Metro Rail Corporation and OpenStreetMap contributors, under the Open Database Licence.",
  migration:
    "Office of the Registrar General and Census Commissioner, India, Census 2001 Table D-3, via data.gov.in.",
  money: "Reserve Bank of India, Handbook of Statistics on the Indian Economy, Table 151.",
  monsoon:
    "India Meteorological Department, Ministry of Earth Sciences, All India area weighted monthly, seasonal and annual rainfall from 1901-2015, via data.gov.in.",
  onion:
    "Agmarknet, Directorate of Marketing and Inspection, Variety-wise Daily Market Prices Data of Commodity, via data.gov.in. A daily low or high of 0 is one not reported, and is left out.",
  penguins:
    "Dr. Kristen Gorman and Palmer Station Antarctica LTER, via the palmerpenguins package, version 0.1.0.",
  phones: "The pages of Apple, Google and Samsung, as sources/evidence.csv quotes them.",
  pockets: "The Pudding, Women's Pockets are Inferior, by Jan Diehm and Amber Thomas.",
  power:
    "Ministry of Power, State/UT-wise Details of Generation Data from Various Sources from 2020-21 to 2025-26, via data.gov.in.",
  prices:
    "Office of the Economic Adviser, Ministry of Commerce and Industry, Wholesale Price Index, base year 2011-12, via data.gov.in.",
  roads:
    "Ministry of Road Transport and Highways, Year-wise Details of Road Accidents, Persons Killed and Injured from 1970 to 2024, via data.gov.in.",
  quakes:
    "National Geophysical Data Center / World Data Service, NCEI/WDS Global Significant Earthquake Database, NOAA National Centers for Environmental Information, read on 1 January 2027.",
  shades: "The Pudding, Beauty Brawl, by Jason Li and others.",
  stars: "The Pudding, How many high school stars make it in the NBA, from Basketball Reference.",
  tigers:
    "Ministry of Environment, Forest and Climate Change, State-wise Details of Tiger Estimation Pertaining to Tiger Landscapes from 2006 to 2022, via data.gov.in.",
  tongues:
    "Office of the Registrar General and Census Commissioner, India, Census 2011 Table C-16.",
  trade: "Ministry of Commerce and Industry, in reply to the Rajya Sabha, via data.gov.in.",
};
