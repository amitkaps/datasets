/** @prose
 * # Rechecking quotes
 *
 * The recheck reads an archived page's visible text and looks for each quote in it, as
 * [compiled sources](../docs/design.md#compiled) says. These tests pin how a page becomes text.
 *
 * Scripts and styles are dropped, entities are decoded, and each run of whitespace is one space. A
 * tag between two words counts as a space, so `<b>50</b>MP` reads as `50 MP`. The fetching itself
 * needs the network, so it runs by hand and isn't tested here.
 */
import { gzipSync } from "node:zlib";
import { expect, test } from "vite-plus/test";
import { onPage, pageText, unwrapped } from "../pipeline/recheck.ts";

test("reads only the text a reader sees", () => {
  const html =
    "<html><head><style>p{}</style><script>var price = 1;</script></head>" +
    "<body><p>Starts at&nbsp;INR&#160;79900</p><noscript>enable JS</noscript></body></html>";
  expect(pageText(html)).toBe("Starts at INR 79900");
});

test("counts a tag between words as a space", () => {
  expect(pageText("<td>Weight (g)</td><td>218</td>")).toBe("Weight (g) 218");
  expect(pageText("<b>50</b>MP")).toBe("50 MP");
});

test("finds a quote whatever its spacing", () => {
  const text = pageText("<p>Galaxy S25 Edge   12GB\n256GB</p>");
  expect(onPage("Galaxy S25 Edge 12GB 256GB", text)).toBe(true);
  expect(onPage("Galaxy S25 Edge 12GB 512GB", text)).toBe(false);
});

test("opens a capture the archive stored still compressed", () => {
  const html = "<p>4300 mAh</p>";
  expect(unwrapped(gzipSync(gzipSync(html)))).toBe(html);
  expect(unwrapped(Buffer.from(html))).toBe(html);
});
