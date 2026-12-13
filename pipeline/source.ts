/** @prose
 * # Pinned sources
 *
 * Reads a dataset's source only when its bytes are the ones pinned, as
 * [pinned sources](../docs/design.md#pinned-source) says. A source that changed is refused, never
 * read silently. A source [downloaded by hand](../docs/design.md#by-hand) that isn't there yet is
 * refused with the URL to fetch it from and the path to save it at.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";

/** A source file: where the script reads it, the sha256 of its bytes, and where it comes from. */
export interface Pin {
  path: string;
  sha256: string;
  url: string;
}

/** The bytes of a pinned source, failing when it's missing or its sum differs from the pin. */
export function pinned(pin: Pin): Buffer {
  if (!existsSync(pin.path)) {
    throw new Error(`${pin.path} is missing. Download it from ${pin.url} and save it there.`);
  }
  const bytes = readFileSync(pin.path);
  const sum = createHash("sha256").update(bytes).digest("hex");
  if (sum !== pin.sha256) {
    throw new Error(`${pin.path} has the sha256 ${sum}, and its pin is ${pin.sha256}.`);
  }
  return bytes;
}
