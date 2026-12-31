/** @prose
 * # Draws from a seed
 *
 * The random draws a generator makes, the same on every machine. A seed gives the same rows each
 * time, so a failing chart can be drawn again.
 *
 * Values come from a triangle, one peak with sloping sides and hard ends. It needs only a square
 * root, which every engine rounds the same way, where a normal's logarithm and cosine may differ in
 * the last digit. Its ends also mean that no outlier turns up by chance.
 */

/** A stream of numbers from 0 up to 1. */
export type Random = () => number;

/** The stream a seed gives, by mulberry32. */
export function seeded(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The value that a share `p` of a triangle lies below, for its middle and its half width. */
export function triangle(p: number, middle: number, half: number): number {
  return p < 0.5
    ? middle - half * (1 - Math.sqrt(2 * p))
    : middle + half * (1 - Math.sqrt(2 * (1 - p)));
}

/** `count` shares from 0 up to 1, one from each equal step, so a shape is true at any size. */
export function shares(count: number, random: Random): number[] {
  return Array.from({ length: count }, (_, i) => (i + random()) / count);
}

/**
 * The items in a random order, as a new list. The datasets drawn as samples read it too, so another
 * way to shuffle would change their committed rows.
 */
export function shuffled<T>(items: readonly T[], random: Random): T[] {
  return items
    .map((item) => ({ item, at: random() }))
    .toSorted((a, b) => a.at - b.at)
    .map(({ item }) => item);
}

/** The stream for one name under a seed, so what one name draws never moves another's draws. */
export function streamOf(seed: number, name: string): Random {
  let hash = 0x811c9dc5;
  for (const char of name) hash = Math.imul(hash ^ (char.codePointAt(0) ?? 0), 0x01000193);
  return seeded(Math.imul(seed, 0x9e3779b1) ^ hash);
}
