/** @prose
 * # The build
 *
 * One Vite+ config packs the package and checks it. The format and lint are the ones the rules ask
 * every config to write out.
 *
 * `vp pack` writes ESM for Node and browsers, with its types from Oxc. It adds
 * [the datasets' files](pipeline/pack.ts), then runs publint, which fails the build on a package npm
 * would serve badly. The site is the repository read as prose, the folder `prose
 * build` writes, so Vite doesn't build it. `pnpm ship` uploads it, as `craftz deploy .prose`, to
 * the Worker [cloudflare.config.ts](cloudflare.config.ts) states.
 */
import { defineConfig } from "vite-plus";
import { datasets } from "./pipeline/pack.ts";

export default defineConfig({
  pack: {
    entry: ["src/index.ts"],
    format: ["esm"],
    clean: true,
    fixedExtension: false,
    platform: "neutral",
    target: ["chrome150", "edge150", "firefox153", "safari18.6", "ios18.6", "node26.15.1"],
    deps: { neverBundle: [/^node:/] },
    plugins: [datasets],
    publint: { strict: true },
    dts: { generator: "oxc" },
  },

  run: {
    cache: { scripts: false, tasks: true },
    tasks: {
      checked: {
        command: "pnpm run check",
        cache: { input: [{ auto: true }, "!.prose/**", "!dist/**"], env: ["CRAFTZ_PACKED"] },
      },
      tested: {
        command: "pnpm run test",
        cache: { input: [{ auto: true }, "!.prose/**", "!dist/**"] },
      },
      built: { command: "pnpm run build", cache: { input: [{ auto: true }, "!.prose/**"] } },
      all: { command: "true", cache: false, dependsOn: ["checked", "tested", "built", "site"] },
    },
  },

  test: {
    expect: { requireAssertions: true },
    include: ["tests/**/*.test.ts"],
    exclude: ["**/node_modules/**", "**/.git/**", ".claude/worktrees/**"],
  },

  lint: {
    plugins: ["typescript", "unicorn", "import"],
    categories: { correctness: "error" },
    options: { typeAware: true, typeCheck: true },
    rules: {
      "no-empty": "error",
      "no-case-declarations": "error",
      "import/no-empty-named-blocks": "error",
      "typescript/no-unnecessary-type-assertion": "error",
      "typescript/no-unnecessary-condition": "error",
      "typescript/no-floating-promises": "error",
      "typescript/no-misused-promises": "error",
      "typescript/await-thenable": "error",
      "typescript/no-base-to-string": "error",
      "typescript/no-deprecated": "error",
      "typescript/require-array-sort-compare": "error",
      "typescript/restrict-template-expressions": "error",
      "typescript/no-unsafe-enum-comparison": "error",
      "typescript/only-throw-error": "error",
      "typescript/no-redundant-type-constituents": "error",
      "typescript/restrict-plus-operands": "error",
      "typescript/unbound-method": "error",
      "typescript/prefer-promise-reject-errors": "error",
      "typescript/no-unsafe-function-type": "error",
      "typescript/no-misused-spread": "error",
      "typescript/no-explicit-any": "error",
      "typescript/no-unsafe-return": "error",
      "typescript/no-unsafe-argument": "error",
      "typescript/use-unknown-in-catch-callback-variable": "error",
      "typescript/no-unsafe-assignment": "error",
      "typescript/no-unsafe-member-access": "error",
      "typescript/no-unsafe-call": "error",
      "typescript/no-unnecessary-type-parameters": "error",
      "typescript/switch-exhaustiveness-check": [
        "error",
        { considerDefaultExhaustiveForUnions: true },
      ],
    },
  },

  // A Data Package and a page are made by `pnpm data` and checked byte for byte, so the formatter leaves them.
  // A source snapshot stays as it came, so its bytes match its pinned sum.
  fmt: {
    proseWrap: "never",
    ignorePatterns: [
      "data/*/datapackage.json",
      "data/README.md",
      "data/*/README.md",
      "data/*/sources/**",
      "!data/*/sources/README.md",
    ],
  },
});
