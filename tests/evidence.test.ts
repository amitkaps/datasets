/** @prose
 * # Quotes as evidence
 *
 * A compiled figure stands only on a quote from its page that holds it, as
 * [compiled sources](../docs/design.md#compiled) says.
 *
 * These tests pin what holding means, on the ways makers write figures. A unit before its number, lakh grouping and a unit joined to the
 * number all still hold it. A figure inside a larger number doesn't. A date may be written day
 * first with hyphens, as Indian pages write it.
 */
import { expect, test } from "vite-plus/test";
import { isSnapshot, quotesMonth, quotesNumber, quotesWord } from "../pipeline/evidence.ts";

test("finds a number however a maker writes it", () => {
  expect(quotesNumber("Weight (g) 218", 218)).toBe(true);
  expect(quotesNumber("Starting at ₹1,29,999", 129999)).toBe(true);
  expect(quotesNumber("6.3-inch Super Retina XDR", 6.3)).toBe(true);
  expect(quotesNumber("50MP main camera", 50)).toBe(true);
  expect(quotesNumber("weighs 212gram", 212)).toBe(true);
});

test("doesn't find a number inside a larger one", () => {
  expect(quotesNumber("5000 mAh", 500)).toBe(false);
  expect(quotesNumber("6.67 inch", 6.6)).toBe(false);
  expect(quotesNumber("₹79,999", 79)).toBe(false);
});

test("finds a month by its name and its year", () => {
  expect(quotesMonth("Available from 19 September 2025", "2025-09")).toBe(true);
  expect(quotesMonth("pre-orders open Sept. 12, 2025", "2025-09")).toBe(true);
  expect(quotesMonth("Available from 19 September 2025", "2025-10")).toBe(false);
  expect(quotesMonth("Available from 19 September 2024", "2025-09")).toBe(false);
});

test("reads a date written day first with hyphens, as Indian pages write it", () => {
  expect(quotesMonth("Price Starts INR 109999 13-05-2025", "2025-05")).toBe(true);
  expect(quotesMonth("Powerful Performance 14-09-2026", "2026-09")).toBe(true);
  expect(quotesMonth("05-13-2025", "2025-05")).toBe(false);
});

test("finds a word by its stem, in any case", () => {
  expect(quotesWord("Foldable. Posable.", "fold")).toBe(true);
  expect(quotesWord("Galaxy Z Flip7", "flip")).toBe(true);
  expect(quotesWord("Galaxy S25", "fold")).toBe(false);
});

test("takes only a Wayback Machine snapshot as an archived copy", () => {
  expect(isSnapshot("https://web.archive.org/web/20250919083000/https://www.apple.com/in/")).toBe(
    true,
  );
  expect(isSnapshot("https://www.apple.com/in/")).toBe(false);
  expect(isSnapshot("https://web.archive.org/web/2025/https://www.apple.com/in/")).toBe(false);
});
