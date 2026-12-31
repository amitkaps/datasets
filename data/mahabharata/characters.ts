/** @prose
 * # The Mahabharata's characters
 *
 * The 51 characters that [the build](make.ts) links, each with a side in the war and every name the
 * translation calls them by. Its volumes spell some names in two ways, like Salya and Shalya.
 *
 * A side is the one a character fought for or belongs to. Those who kept out of the war, died before
 * it or advised both are on neither. The list is written by hand, so [its
 * review](../../docs/candidates.md#mahabharata) says who's left out.
 */

/** Which side a character is on. */
export type Side = "Pandava" | "Kaurava" | "neither";

export interface Character {
  side: Side;
  /** Every spelling and other name, beside the character's own. */
  names?: readonly string[];
  /** The parents who, in a phrase like `son of Drona`, mean this character. */
  sonOf?: readonly string[];
  daughterOf?: readonly string[];
}

/** Each character, by the name used for them here. */
export const CHARACTERS: Readonly<Record<string, Character>> = {
  Yudhishthira: {
    side: "Pandava",
    names: ["Yudhisthira", "Ajatasatru", "Ajatashatru"],
    sonOf: ["Dharma"],
  },
  Bhima: { side: "Pandava", names: ["Bhimasena", "Vrikodara"] },
  Arjuna: {
    side: "Pandava",
    names: [
      "Dhananjaya",
      "Phalguna",
      "Phalguni",
      "Savyasachin",
      "Savyasaci",
      "Savyasachi",
      "Vibhatsu",
      "Kiritin",
      "Jishnu",
      "Gudakesa",
      "Partha",
    ],
  },
  Nakula: { side: "Pandava" },
  Sahadeva: { side: "Pandava" },
  Draupadi: {
    side: "Pandava",
    names: ["Panchali", "Yajnaseni", "Pancali"],
    daughterOf: ["Drupada"],
  },
  Kunti: { side: "Pandava", names: ["Pritha"] },
  Pandu: { side: "Pandava" },
  Madri: { side: "Pandava" },
  Krishna: {
    side: "Pandava",
    names: [
      "Vasudeva",
      "Kesava",
      "Keshava",
      "Janardana",
      "Govinda",
      "Hrishikesa",
      "Hrishikesha",
      "Achyuta",
      "Madhava",
    ],
    sonOf: ["Vasudeva", "Devaki"],
  },
  Abhimanyu: { side: "Pandava", sonOf: ["Subhadra"] },
  Subhadra: { side: "Pandava" },
  Ghatotkacha: { side: "Pandava", names: ["Ghatotkaca"], sonOf: ["Hidimva"] },
  Hidimva: { side: "Pandava", names: ["Hidimba"] },
  Drupada: { side: "Pandava", names: ["Yajnasena"] },
  Dhrishtadyumna: { side: "Pandava", names: ["Dhrishtadyumana"] },
  Sikhandin: { side: "Pandava", names: ["Shikhandi", "Sikhandi", "Shikhandin"] },
  Virata: { side: "Pandava" },
  Satyaki: { side: "Pandava", names: ["Yuyudhana"] },
  Dhrishtaketu: { side: "Pandava" },
  Dhaumya: { side: "Pandava" },
  Duryodhana: { side: "Kaurava", names: ["Suyodhana"] },
  Dussasana: { side: "Kaurava", names: ["Duhsasana", "Duhshasana", "Dushasana"] },
  Vikarna: { side: "Kaurava" },
  Yuyutsu: { side: "Pandava" },
  Dhritarashtra: { side: "Kaurava" },
  Gandhari: { side: "Kaurava", daughterOf: ["Suvala", "Subala"] },
  Karna: {
    side: "Kaurava",
    names: ["Vasusena", "Radheya"],
    sonOf: ["Suta", "Radha", "Vikartana", "Adhiratha"],
  },
  Sakuni: { side: "Kaurava", names: ["Shakuni", "Saubala"], sonOf: ["Suvala", "Subala"] },
  Drona: { side: "Kaurava", sonOf: ["Bharadwaja"] },
  Aswatthaman: {
    side: "Kaurava",
    names: ["Ashvatthama", "Ashvatthaman", "Aswatthama"],
    sonOf: ["Drona"],
  },
  Kripa: { side: "Kaurava", sonOf: ["Saradwat"] },
  Kritavarman: { side: "Kaurava", names: ["Kritavarma"], sonOf: ["Hridika"] },
  Bhishma: {
    side: "Kaurava",
    names: ["Devavrata", "Gangeya"],
    sonOf: ["Santanu", "Shantanu", "Ganga"],
  },
  Salya: { side: "Kaurava", names: ["Shalya"] },
  Jayadratha: { side: "Kaurava" },
  Bhurisravas: {
    side: "Kaurava",
    names: ["Bhurishrava", "Bhurishravas", "Bhurisrava"],
    sonOf: ["Somadatta"],
  },
  Bhagadatta: { side: "Kaurava" },
  Somadatta: { side: "Kaurava" },
  Susarman: { side: "Kaurava", names: ["Susharma", "Susarma"] },
  Vrishasena: { side: "Kaurava" },
  Alambusha: { side: "Kaurava", names: ["Alamvusha"] },
  Vidura: { side: "neither", names: ["Kshattri"] },
  Vyasa: { side: "neither", names: ["Dwaipayana", "Krishna-Dwaipayana"], sonOf: ["Satyavati"] },
  Santanu: { side: "neither", names: ["Shantanu"] },
  Satyavati: { side: "neither" },
  Valarama: { side: "neither", names: ["Valadeva", "Baladeva", "Balarama", "Halayudha"] },
  Sisupala: { side: "neither", names: ["Shishupala"] },
  Jarasandha: { side: "neither" },
  Kichaka: { side: "neither" },
  Pradyumna: { side: "neither" },
};

/**
 * The first books, where Draupadi is often called Krishna too. There the name alone says neither, so
 * Krishna counts only in a section that also uses another of his names.
 */
export const SHARED = { name: "Krishna", books: 4 } as const;

/** The opening sections that list the whole story's contents, so nearly everyone is in them. */
export const CONTENTS = { book: 1, sections: 2 } as const;
