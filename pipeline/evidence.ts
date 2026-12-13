/** @prose
 * # Quotes as evidence
 *
 * Whether a short quote from a page holds a compiled figure, as
 * [compiled sources](../docs/design.md#compiled) says.
 *
 * A quote is free text as a maker wrote it, so no parser reads it. Its numbers are read whole, with digit-grouping commas dropped, and a figure
 * must equal one of them. So 500 isn't found in 5000. A month is found by its name and its year,
 * or in a day written day first, as Indian pages write it.
 */

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;

const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
] as const;

/** The numbers a quote holds, each read whole. */
function numbersIn(quote: string): number[] {
  return [...quote.matchAll(NUMBER)].map(([text]) => Number(text.replaceAll(",", "")));
}

/** The quote's words, in lower case. */
function wordsIn(quote: string): string[] {
  return quote.toLowerCase().split(/[^a-z0-9]+/);
}

/** Whether a quote holds a number, read whole. */
export function quotesNumber(quote: string, value: number): boolean {
  return numbersIn(quote).includes(value);
}

/** Whether a quote names a month, given as `YYYY-MM`, by its name and its year. */
export function quotesMonth(quote: string, month: string): boolean {
  const [year, index] = month.split("-").map(Number);
  const name = index === undefined ? undefined : MONTHS[index - 1];
  if (year === undefined || name === undefined) throw new Error(`${month} isn't a month`);
  const named =
    numbersIn(quote).includes(year) && wordsIn(quote).some((word) => word.startsWith(name));
  return named || daysIn(quote).some((day) => day.startsWith(month));
}

/**
 * The days a quote writes day first with hyphens, as `13-05-2025`, each as `YYYY-MM-DD`. Indian
 * pages write a day this way, like Samsung's India newsroom. A day that isn't a real one, like
 * `05-13-2025` read day first, is left out.
 */
function daysIn(quote: string): string[] {
  return [...quote.matchAll(/\b(\d{2})-(\d{2})-(\d{4})\b/g)].flatMap(([, day, month, year]) => {
    const iso = `${year}-${month}-${day}`;
    const date = new Date(`${iso}T00:00:00Z`);
    return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== iso ? [] : [iso];
  });
}

/** Whether a quote has a word that starts with a stem, in any case. */
export function quotesWord(quote: string, stem: string): boolean {
  return wordsIn(quote).some((word) => word.startsWith(stem));
}

/** Whether a URL is a Wayback Machine snapshot, fixed to the second it was taken. */
export function isSnapshot(url: string): boolean {
  return /^https:\/\/web\.archive\.org\/web\/\d{14}\/https?:\/\//.test(url);
}
