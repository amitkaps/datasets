/** @prose
 * # Links from rows
 *
 * A flow through stages, as the links a Sankey draws. Each row of a table is one thing that passes
 * through every stage, like an order from a region to a shop to a customer. Summing the rows gives
 * the links, so what enters a node always equals what leaves it.
 */
import type { Value } from "./table.ts";

/** An amount that goes from one node to another. */
export interface Link {
  readonly origin: string;
  readonly destination: string;
  readonly value: number;
}

/** A row's node at a stage, which every row has, since a row that stops would lose its amount. */
function nodeAt(row: Readonly<Record<string, Value>>, stage: string): string {
  const node = row[stage];
  if (node === undefined || node === null) throw new Error(`a row has no ${stage}`);
  return String(node);
}

/**
 * The links between each stage and the next, each pair of nodes once. A link's value is the sum of
 * an amount over its rows, or how many rows it has when none is named.
 */
export function linksOf<Row extends Readonly<Record<string, Value>>>(
  rows: readonly Row[],
  stages: readonly (keyof Row & string)[],
  amount?: keyof Row & string,
): Link[] {
  if (stages.length < 2) throw new Error("links take two stages or more");
  const stageOf = new Map<string, string>();
  for (const stage of stages)
    for (const row of rows) {
      const node = nodeAt(row, stage);
      const held = stageOf.get(node);
      if (held !== undefined && held !== stage)
        throw new Error(`${node} is in ${held} and ${stage}, so its links would loop`);
      stageOf.set(node, stage);
    }
  return stages.slice(1).flatMap((to, i) => {
    const from = stages[i] ?? to;
    const sums = new Map<string, Link>();
    for (const row of rows) {
      const [origin, destination] = [nodeAt(row, from), nodeAt(row, to)];
      const add = amount === undefined ? 1 : row[amount];
      if (typeof add !== "number") throw new Error(`a row's ${amount} is no number`);
      const id = JSON.stringify([origin, destination]);
      sums.set(id, { origin, destination, value: (sums.get(id)?.value ?? 0) + add });
    }
    // A sum of decimals carries stray digits, which would differ on a node's two sides.
    return [...sums.values()].map((link) => ({
      ...link,
      value: Math.round(link.value * 1e6) / 1e6,
    }));
  });
}
