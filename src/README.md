# Source

The code the package ships, with [index.ts](index.ts) as its entry. It is [the generator](../docs/design.md#generator), whose tables are made of [fields](fields.ts) and [parts](parts.ts), with [recipes](recipes.ts) for the common ones. [Written cells](written.ts) are values as people type them, and [links](links.ts) sum rows into a flow. [Pairs](pairs/README.md) are two tables that differ in one known way.
