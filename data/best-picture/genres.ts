/** @prose
 * # The genres
 *
 * Folds Wikidata's 75 fine genres into 12 broad ones, so films share them and their sets overlap.
 * Wikidata splits crime into gangster, heist and police films, and most of its genres hold a film or
 * two. A fine genre may join two broad ones, as a crime thriller is both crime and thriller.
 *
 * Some labels name a film's form, subject or audience rather than its genre, like a silent film or
 * a buddy film. They fold into nothing. Film noir folds into nothing too, since it's a style, and
 * Casablanca isn't a crime film.
 */

/** The broad genres, in the order a film lists them. */
export const GENRES = [
  "drama",
  "comedy",
  "romance",
  "musical",
  "biography",
  "history",
  "war",
  "western",
  "crime",
  "thriller",
  "action",
  "fantasy",
] as const;

export type Genre = (typeof GENRES)[number];

/** The broad genres of each fine one. A label missing here stops the build. */
export const BROAD: Readonly<Partial<Record<string, readonly Genre[]>>> = {
  "drama film": ["drama"],
  melodrama: ["drama"],
  "psychological drama film": ["drama"],
  "medical drama": ["drama"],
  "social problem film": ["drama"],
  "comedy film": ["comedy"],
  "black comedy": ["comedy"],
  "black comedy film": ["comedy"],
  "absurdist fiction": ["comedy"],
  "comedy drama": ["comedy", "drama"],
  tragicomedy: ["comedy", "drama"],
  "romance film": ["romance"],
  "romantic drama film": ["romance", "drama"],
  "romantic comedy": ["romance", "comedy"],
  "romantic comedy film": ["romance", "comedy"],
  "screwball comedy film": ["romance", "comedy"],
  "musical film": ["musical"],
  "biographical film": ["biography"],
  "historical film": ["history"],
  "medieval film": ["history"],
  "historical drama": ["history", "drama"],
  "historical drama film": ["history", "drama"],
  "period drama film": ["history", "drama"],
  "war film": ["war"],
  "anti-war film": ["war"],
  "war drama": ["war", "drama"],
  "Western film": ["western"],
  "contemporary Western film": ["western"],
  "crime film": ["crime"],
  "gangster film": ["crime"],
  "heist film": ["crime"],
  "detective film": ["crime"],
  "police procedural film": ["crime"],
  "crime drama film": ["crime", "drama"],
  "crime thriller film": ["crime", "thriller"],
  "buddy cop film": ["crime"],
  "thriller film": ["thriller"],
  "suspense film": ["thriller"],
  "mystery film": ["thriller"],
  "spy film": ["thriller"],
  "political thriller film": ["thriller"],
  "psychological thriller film": ["thriller"],
  "erotic thriller film": ["thriller"],
  "horror film": ["thriller"],
  "psychological horror film": ["thriller"],
  "action film": ["action"],
  "adventure film": ["action"],
  "martial arts film": ["action"],
  "disaster film": ["action"],
  "sword-and-sandal film": ["action", "history"],
  "action comedy film": ["action", "comedy"],
  "action thriller": ["action", "thriller"],
  "chase film": ["action"],
  "fantasy film": ["fantasy"],
  "magic realist film": ["fantasy"],
  "science fiction film": ["fantasy"],
  "American football film": [],
  "boxing film": [],
  "buddy film": [],
  "Christmas film": [],
  "coming-of-age film": [],
  "epic film": [],
  "film noir": [],
  "flashback film": [],
  "independent film": [],
  "LGBTQ-related film": [],
  "neo-noir": [],
  "prison film": [],
  "propaganda film": [],
  "psychedelic film": [],
  "road movie": [],
  "silent film": [],
  "sport film": [],
  "trial film": [],
  "white savior film": [],
};
