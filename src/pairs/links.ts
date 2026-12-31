/** @prose
 * # Pairs of links
 *
 * What a chart of a tree, of a network and of many columns should show. The base tree is full, with
 * three children to a parent. The base network is a ring with some longer links, so no node stands
 * out. The columns of the wide table are unrelated.
 */
import { category, key, link, number, parent } from "../fields.ts";
import { rise } from "../parts.ts";
import { wideFields } from "../recipes.ts";
import type { Value } from "../table.ts";
import {
  correlation,
  type Family,
  groups,
  numbers,
  type Rows,
  sameFacts,
  shuffle,
} from "./twist.ts";

/** How many steps the farthest node is from the root. */
function depth(rows: Rows): number {
  const above = new Map(rows.map((row) => [row["node"], row["parent"]]));
  const steps = new Map<Value | undefined, number>();
  for (const row of rows) steps.set(row["node"], 1 + (steps.get(above.get(row["node"])) ?? 0));
  return Math.max(...steps.values());
}

/** A tree, each row a node that names its parent. */
export const tree: Family = {
  base: () => ({
    node: key(),
    parent: parent("node", 3),
    value: number({ from: 1 }),
  }),
  twists: {
    chain: {
      expect: "shows",
      change: "Each node has one child, so the tree is as deep as it can be.",
      look: "Shows the depth, or says it can't. A treemap nests boxes until none can be seen.",
      fields: () => ({ parent: parent("node", 1) }),
      found: (rows) => depth(rows) > rows.length / 2,
    },
    lopsided: {
      expect: "shows",
      change: "One leaf holds half of the total.",
      look: "Shows the one leaf far ahead, and the small ones still there.",
      edit: (rows) => {
        const rest = numbers(rows.slice(0, -1), "value").reduce((sum, v) => sum + v, 0);
        return rows.map((row, i) =>
          i === rows.length - 1 ? { ...row, value: Math.round(rest) } : row,
        );
      },
      found: (rows) => {
        const values = numbers(rows, "value");
        return Math.max(...values) > values.reduce((sum, v) => sum + v, 0) * 0.4;
      },
    },
    orphan: {
      expect: "shows",
      change: "One node names a parent that has no row.",
      look: "Says that the parent is missing. Dropping the node loses its value unseen.",
      edit: (rows) =>
        rows.map((row, i) => (i === rows.length - 1 ? { ...row, parent: "gone" } : row)),
      found: (rows) => {
        const nodes = groups(rows, "node");
        return rows.some((row) => row["parent"] !== null && !nodes.has(String(row["parent"])));
      },
    },
    "tree-shuffled": shuffle("Draws the same tree, though a child may come before its parent."),
  },
};

const nodes = (rows: number) => Math.ceil(rows / 2);

/** How many parts a network falls into, by joining each link's two ends. */
function parts(rows: Rows): number {
  const up = new Map<string, string>();
  const top = (name: string): string => {
    let at = name;
    for (let next = up.get(at); next !== undefined; next = up.get(at)) at = next;
    return at;
  };
  const names = new Set<string>();
  for (const row of rows) {
    const from = String(row["origin"]);
    const to = String(row["destination"]);
    names.add(from).add(to);
    const [a, b] = [top(from), top(to)];
    if (a !== b) up.set(a, b);
  }
  return names.size - up.size;
}

/** A network, each row a link from one node to another. */
export const network: Family = {
  base: (rows) => ({
    origin: category({ levels: nodes(rows), prefix: "n", each: 1 }),
    destination: link("origin", { nodes: nodes(rows) }),
  }),
  twists: {
    hub: {
      expect: "shows",
      change: "Four links in ten go to one node.",
      look: "Shows the one node that most others reach.",
      fields: (rows) => ({ destination: link("origin", { nodes: nodes(rows), hub: 0.4 }) }),
      found: (rows) =>
        [...groups(rows, "destination").values()].some((held) => held.length > rows.length * 0.25),
    },
    islands: {
      expect: "shows",
      change: "The network falls into two parts with no link between them.",
      look: "Shows two parts. A layout that pulls every node to the middle can lay one on the other.",
      fields: (rows) => ({ destination: link("origin", { nodes: nodes(rows), parts: 2 }) }),
      found: (rows) => parts(rows) > 1,
    },
    "links-shuffled": shuffle("Draws the same network, with the same nodes joined."),
  },
};

const NUMBERS = 6;

/** The strongest correlation between two of the wide table's numbers. */
function strongest(rows: Rows): number {
  let most = 0;
  for (let a = 0; a < NUMBERS; a++)
    for (let b = a + 1; b < NUMBERS; b++)
      most = Math.max(most, Math.abs(correlation(rows, `m${a}`, `m${b}`)));
  return most;
}

/** Many columns, six numbers and two categories. */
export const manyColumns: Family = {
  base: () => wideFields(NUMBERS, 2),
  twists: {
    "one-related": {
      expect: "shows",
      change: "One pair of the six numbers rises together, where none did.",
      look: "Shows which pair, among the fifteen there are.",
      fields: () => ({
        m4: number({ shape: "peak", from: 0, to: 200, plus: [rise("m1", 800)] }),
      }),
      found: (rows) => strongest(rows) > 0.85,
    },
    "columns-reordered": {
      expect: "same",
      change: "The columns come in the other order.",
      look: "Offers the same charts. A tool that reads the first two columns picks others.",
      edit: (rows) => rows.map((row) => Object.fromEntries(Object.entries(row).toReversed())),
      same: sameFacts,
    },
  },
};
