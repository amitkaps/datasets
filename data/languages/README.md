# Languages

The mother tongues of the 506 Indian cities and towns of at least 100,000 people in 2011. A language is the census's group, so Bhojpuri and Rajasthani count as Hindi.

|  |  |
| --- | --- |
| Size | 506 rows, 6 fields |
| Shape | cross-section |
| Good for | groups, distribution, extremes |
| Watch for | a list in one column, groups that overlap, a city's name in two states |
| Source | [Census of India](https://api.data.gov.in/lists?filters%5Btitle%5D=Population%20by%20Mother%20Tongue,%202011) |
| Cited in full | Office of the Registrar General and Census Commissioner, India, Census 2011 Table C-16, via data.gov.in. |
| Licence | GODL-India |

[Download the CSV](https://raw.githubusercontent.com/amitkaps/datasets/main/data/languages/languages.csv), or read [its descriptor](languages.data), [its Data Package](datapackage.json), [the script that makes it](make.ts) and [why it's here](../../docs/candidates.md#languages).

## Fields

| Field | Kind | Unit | What it holds |
| --- | --- | --- | --- |
| `city` | categorical nominal |  |  |
| `state` | categorical nominal |  | As of 2011, so Andhra Pradesh includes Telangana. |
| `people` | quantitative count |  |  |
| `language` | categorical nominal |  | The mother tongue of the most people there. |
| `share` | quantitative fraction | % | How much of its people have that language. |
| `languages` | categorical nominal |  | Each mother tongue of 5% or more of its people, the most common first. |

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
