/** @prose
 * # shades
 *
 * The colour of each shade of 39 foundations, as [its review](../../docs/candidates.md#shades)
 * agreed. The source is The Pudding's own table, committed under its MIT licence, which this script
 * pins.
 *
 * It keeps every shade and numbers each foundation's from light to dark, since the makers' names
 * for them aren't in the source. The source's group mixes a country with a reason, so it's split into
 * the two. Its first five groups came from lists for the United States.
 *
 * One foundation has no hue, saturation or value in the source, so all three are worked out from the
 * hex code. The build stops when they differ from the source where it has them.
 */
import { join } from "node:path";
import { readCsv, type Value, writeCsv } from "../../pipeline/csv.ts";
import { type Pin, pinned } from "../../pipeline/source.ts";

const SOURCE: Pin = {
  path: join(import.meta.dirname, "sources", "shades.csv"),
  sha256: "b1e625267e741461d4bfe555e82e9bc6857e1e036aa8f57ea7198bd3203f1783",
  url: "https://raw.githubusercontent.com/the-pudding/data/7a5f4394bededfe8f255d7266ab4d2343c66d178/makeup-shades/shades.csv",
};

const HEADER = [
  "brand",
  "product",
  "country",
  "group",
  "shade",
  "color",
  "hue",
  "saturation",
  "value",
  "lightness",
];

/** Each group's country and reason, by the number the source gives it. */
const GROUPS: ReadonlyMap<string, readonly [country: string, group: string]> = new Map([
  ["0", ["United States", "Fenty"]],
  ["1", ["United States", "Make Up For Ever"]],
  ["2", ["United States", "Best seller"]],
  ["3", ["United States", "BIPOC founder"]],
  ["4", ["United States", "White founder"]],
  ["5", ["Nigeria", "Best seller"]],
  ["6", ["Japan", "Best seller"]],
  ["7", ["India", "Best seller"]],
]);

const SHADES = 625;

/** What the source writes where it has no figure. */
const NONE = "NA";

/** How far each worked-out part may be from the source's, which rounds in its own way. */
const SLACK = { hue: 1.5, share: 0.015 } as const;

const hundredth = (value: number): number => Math.round(value * 100) / 100;

/** A hex colour's hue in degrees, and its saturation and value from 0 to 1. */
function partsOf(hex: string): [hue: number, saturation: number, value: number] {
  const [red = 0, green = 0, blue = 0] = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16));
  const most = Math.max(red, green, blue);
  const spread = most - Math.min(red, green, blue);
  let sixth = 0;
  if (spread > 0) {
    if (most === red) sixth = ((green - blue) / spread + 6) % 6;
    else if (most === green) sixth = (blue - red) / spread + 2;
    else sixth = (red - green) / spread + 4;
  }
  return [Math.round(sixth * 60) % 360, hundredth(most && spread / most), hundredth(most / 255)];
}

/** Writes `shades.csv` into the folder `out`, in the source's order of foundations, light to dark. */
export function build(out: string): void {
  const [header = [], ...rows] = readCsv(pinned(SOURCE).toString("utf8"));
  const cell = (row: readonly string[], name: string): string => {
    const value = row[header.indexOf(name)]?.trim();
    if (value === undefined || value === "") throw new Error(`a shade has no ${name}`);
    return value;
  };
  const number = (row: readonly string[], name: string, most: number): number => {
    const value = Number(cell(row, name));
    if (!(value >= 0 && value <= most)) throw new Error(`${name} is ${cell(row, name)}`);
    return value;
  };
  if (rows.length !== SHADES) throw new Error(`the source has ${rows.length} shades`);
  const foundations = Map.groupBy(rows, (row) =>
    ["group", "brand", "product"].map((name) => cell(row, name)).join("|"),
  );
  const table = [...foundations.values()].flatMap((shades) =>
    shades
      .toSorted((a, b) => number(b, "L", 100) - number(a, "L", 100))
      .map((row, at): Value[] => {
        const group = GROUPS.get(cell(row, "group"));
        const hex = cell(row, "hex");
        if (group === undefined) throw new Error(`${cell(row, "group")} isn't a group`);
        if (!/^[0-9a-f]{6}$/i.test(hex)) throw new Error(`${hex} isn't a colour`);
        const [hue, saturation, value] = partsOf(hex);
        if (cell(row, "H") !== NONE) {
          const turn = Math.abs(hue - number(row, "H", 360));
          const far =
            Math.min(turn, 360 - turn) > SLACK.hue ||
            Math.abs(saturation - number(row, "S", 1)) > SLACK.share ||
            Math.abs(value - number(row, "V", 1)) > SLACK.share;
          if (far) throw new Error(`${hex} is ${hue}, ${saturation}, ${value}, unlike the source`);
        }
        return [
          cell(row, "brand"),
          cell(row, "product"),
          ...group,
          at + 1,
          `#${hex.toLowerCase()}`,
          hue,
          saturation,
          value,
          number(row, "L", 100),
        ];
      }),
  );
  writeCsv(join(out, "shades.csv"), HEADER, table);
}
