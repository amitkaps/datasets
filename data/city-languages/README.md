# City mother tongues

The mother tongues of the 506 Indian cities and towns of at least 100,000 people in Census 2011, with each language common there. A language is the census's group, so Bhojpuri and Rajasthani count as Hindi.

|  |  |
| --- | --- |
| Size | 506 rows, 6 fields |
| Shape | cross-section |
| Good for | groups, distribution, extremes |
| Watch for | a list in one column, groups that overlap, a city's name in two states |
| Source | [Office of the Registrar General and Census Commissioner, India, Census 2011 Table C-16, via data.gov.in](https://api.data.gov.in/lists?filters%5Btitle%5D=Population%20by%20Mother%20Tongue,%202011) |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/city-languages/city-languages.csv), or read [its descriptor](city-languages.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#city-languages).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `city` | categorical nominal |  | The city or town's name, as the census writes it, without its civic status. |
| `state` | categorical nominal |  | The state or union territory it lay in, in 2011. Andhra Pradesh includes Telangana, which was made in 2014. |
| `people` | quantitative amount |  | How many people the census counted in it. |
| `language` | categorical nominal |  | The language most of its people have as their mother tongue, or the largest group do. |
| `share` | quantitative amount | % | How much of its people have that language as their mother tongue. |
| `languages` | categorical nominal |  | Each language that 5% or more of its people have as their mother tongue, the most common first, joined by a bar. |

## First rows

| city | state | people | language | share | languages |
| --- | --- | --- | --- | --- | --- |
| Greater Mumbai | Maharashtra | 12442373 | Marathi | 35.4 | Marathi\|Hindi\|Urdu\|Gujarati |
| Delhi | Delhi | 11034555 | Hindi | 81.8 | Hindi\|Punjabi\|Urdu |
| Bangalore | Karnataka | 8495492 | Kannada | 42.1 | Kannada\|Tamil\|Telugu\|Urdu\|Hindi |
| Hyderabad | Andhra Pradesh | 6993262 | Telugu | 58.5 | Telugu\|Urdu\|Hindi |
| Ahmadabad | Gujarat | 5633927 | Gujarati | 68.5 | Gujarati\|Hindi |
| Chennai | Tamil Nadu | 4646732 | Tamil | 78.3 | Tamil\|Telugu |
| Surat | Gujarat | 4501610 | Gujarati | 54.7 | Gujarati\|Hindi\|Marathi |
| Kolkata | West Bengal | 4496694 | Bengali | 61.5 | Bengali\|Hindi\|Urdu |
