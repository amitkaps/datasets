/** @prose
 * # The datasets
 *
 * Finds each dataset's folder under `data/`, and loads its script, as [the layout](../docs/design.md#layout)
 * says. A script is `make.ts`, whose `build(out)` writes the dataset's CSV into the folder `out`.
 * `make` and the checks both call it, so the two can't disagree on how a dataset is built.
 */
import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

/** The repository's root. */
export const ROOT = resolve(import.meta.dirname, "..");

/** The folder that holds a folder for each dataset. */
export const DATA = join(ROOT, "data");

/** What a dataset's script exports: a build that writes its CSV into a folder. */
export type Build = (out: string) => void | Promise<void>;

/** Every dataset's slug, as the folders under `data/` name them, in order. */
export function slugs(): string[] {
  return readdirSync(DATA, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .toSorted((a, b) => a.localeCompare(b));
}

/** The paths of a dataset's script, CSV, descriptor and Data Package. */
export function paths(slug: string): { script: string; csv: string; data: string; pkg: string } {
  const folder = join(DATA, slug);
  return {
    script: join(folder, "make.ts"),
    csv: join(folder, `${slug}.csv`),
    data: join(folder, `${slug}.data`),
    pkg: join(folder, "datapackage.json"),
  };
}

/** Loads a dataset's build, failing when its script is missing or exports none. */
export async function buildOf(slug: string): Promise<Build> {
  const { script } = paths(slug);
  if (!existsSync(script)) throw new Error(`data/${slug}/make.ts isn't there`);
  const module: unknown = await import(pathToFileURL(script).href);
  const build: unknown =
    typeof module === "object" && module !== null && "build" in module ? module.build : undefined;
  if (typeof build !== "function") throw new Error(`data/${slug}/make.ts exports no build(out)`);
  return build as Build;
}
