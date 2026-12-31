/** @prose
 * # Making a dataset
 *
 * Runs a dataset's script, writing its CSV, then writes its Data Package and [its page](./page.ts)
 * from its descriptor. The index of the pages is written last.
 * `pnpm data sample` makes one, and `pnpm data` makes every one. It's the only way a committed CSV,
 * Data Package or page is written, as [from source to CSV](../docs/design.md#from-source) says.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { dataPackageText } from "./datapackage.ts";
import { buildOf, paths, slugs } from "./datasets.ts";
import { readDescriptor } from "./descriptor.ts";
import { indexOf, pageOf } from "./page.ts";

/** Makes one dataset's CSV, Data Package and page. */
export async function make(slug: string): Promise<void> {
  const { csv, data, pkg } = paths(slug);
  const build = await buildOf(slug);
  await build(dirname(csv));
  writeFileSync(pkg, dataPackageText(readDescriptor(data), readFileSync(csv, "utf8")));
  const page = pageOf(slug);
  writeFileSync(page.path, page.text);
}

if (import.meta.main) {
  const named = process.argv.slice(2);
  for (const slug of named.length > 0 ? named : slugs()) {
    await make(slug);
    console.log(`made data/${slug}`);
  }
  const index = indexOf();
  writeFileSync(index.path, index.text);
}
