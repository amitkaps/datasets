/** @prose
 * # Pinned sources
 *
 * That [a pinned source](../pipeline/source.ts) returns its bytes only when their sum matches the
 * pin. A missing file names where to download it, and a changed file names both sums.
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vite-plus/test";
import { pinned } from "../pipeline/source.ts";

const SUM = "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824";
const URL = "https://example.org/hello";

function fileOf(text: string): string {
  const path = join(mkdtempSync(join(tmpdir(), "source-")), "hello.txt");
  writeFileSync(path, text);
  return path;
}

test("returns the bytes when their sum matches", () => {
  expect(pinned({ path: fileOf("hello"), sha256: SUM, url: URL }).toString()).toBe("hello");
});

test("names the URL to download from when the file is missing", () => {
  const path = join(tmpdir(), "no-such-source.txt");
  expect(() => pinned({ path, sha256: SUM, url: URL })).toThrow(URL);
});

test("refuses bytes whose sum differs, naming both", () => {
  expect(() => pinned({ path: fileOf("hello!"), sha256: SUM, url: URL })).toThrow(SUM);
});
