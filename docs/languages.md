# Setting up a workspace, language by language

Each playbook gives the root files a workspace of that kind needs. Start with the [quick start](../README.md#quick-start), then come here for the language you use.

Every root `sergeant.jsonc` here uses the `workspace` form that `sgt init` and `sgt new` write: `libraries` for code other units import, `runtimes` for things that run, `packages` for units Sergeant should classify itself, and `manager` for the package manager. Older configs with top-level `packages` and `manager` keys still load.

## Minimal repo anatomy

A TypeScript/Bun workspace can start with seven root files.

| Commit | What it owns |
| --- | --- |
| `sergeant.jsonc` | Unit discovery, selected plugins, and shared tasks |
| `mise.toml` | CLI and runtime versions |
| `package.json` | Dependencies and workspace membership |
| `bun.lock` | Reproducible dependency resolution |
| `tsconfig.base.json` | Shared editor and compiler settings |
| `oxlint.config.ts` | Native lint rules |
| `.gitignore` | Ignore `.sergeant/`, `node_modules/`, and, for Luau, `luau_packages/` |

Add a `sergeant.jsonc` inside each unit that needs an explicit kind or dependencies. Commit source, unit manifests, and tool-native lockfiles. Sergeant recreates `.sergeant/`, including its schemas and build output.

For an existing repo, move Moon task dependencies and inputs into Sergeant and compare both CI gates before removing `.moon/`. Move formatting rules into the native formatters you still use before removing dprint. Drop `lefthook.yml` and avoid local git hooks altogether: local pre-commit/pre-push hooks slow down coding agents, break in fresh isolated worktrees, and duplicate CI. Instead, keep every static gate (`secrets`, `actionlint`, `zizmor`, `lychee`, formatting, linting, types, boundaries) inside `sgt check` and run `sgt doctor`, `sgt check`, and `sgt test` directly and in CI. Package scripts that run your app, generate code, or ship infrastructure can stay where the team already runs them.

## TypeScript + Bun

Use the following root `sergeant.jsonc`. The package manager and Sergeant each need to know where the workspace units live.

```jsonc
{
  "$schema": "./.sergeant/schema.json",
  "plugins": ["ts", "bun", "oxlint"],
  "workspace": {
    "libraries": ["packages/*"],
    "runtimes": ["runtimes/*"],
    "manager": "bun"
  }
}
```

Root `package.json`:

```json
{
  "name": "example-workspace",
  "private": true,
  "packageManager": "bun@1.4.4",
  "workspaces": ["packages/*", "runtimes/*"],
  "devDependencies": {
    "@sgt-build/oxlint-config": "0.36.0",
    "@sgt-build/tsconfig": "0.36.0",
    "@types/bun": "1.4.5",
    "oxlint": "1.95.0",
    "oxlint-tsgolint": "7.0.2009"
  }
}
```

Root `tsconfig.base.json`:

```json
{
  "extends": "@sgt-build/tsconfig/base",
  "compilerOptions": { "noEmit": true }
}
```

Root `oxlint.config.ts`:

```ts
import { base, compose } from "@sgt-build/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig(compose(base));
```

Put source in `packages/shared/src/` and add `packages/shared/sergeant.jsonc` with `{"name":"@example/shared","kind":"ts:pure"}`. Give Bun-managed units their own `package.json` with the matching name. Use `bun:service` for a Bun runtime. Run `sgt install`, `sgt sync`, and `sgt fmt`, then commit `bun.lock` and any unit editor configs you keep. Add `vitest` if your repo already uses it.

## Luau + Woof + WoW

Root `sergeant.jsonc`:

```jsonc
{
  "$schema": "./.sergeant/schema.json",
  "plugins": ["luau", "woof", "wow"],
  "workspace": {
    "libraries": ["packages/*"],
    "runtimes": ["runtimes/*"]
  }
}
```

For a WoW-targeted library, add this `woof.toml` in `packages/combat-log/`, put the entry file at `packages/combat-log/src/init.luau`, and set that unit's `sergeant.jsonc` to `{"name":"@example/combat-log","kind":"wow:lib"}`.

```toml
[package]
name = "combat-log"
version = "0.1.0"
kind = "library"
target = "wow"
entry = "src/init.luau"

[luaurc]
sync = true

[dependencies]
```

Add a root `woof.toml` to manage member packages together:

```toml
[workspace]
members = ["packages/*"]
```

Run `woof install` at the root and commit `woof.lock`. Choose `luau:lib` and `target = "luau"` for a standalone library, `wow:addon` for a runtime addon with its own addon metadata, or enable `lune` for Lune tests and runtimes.

Merge these entries into the mise tool table in the [install guide](https://sergeant.build/docs/install/) for local development. Install LuaJIT from your platform's package manager or use the `setup-luau` action from the [GitHub Actions cookbook](ci.md).

```toml
[tools]
"github:Braden1996/woof" = "0.3.7"
"github:lune-org/lune" = "0.11.1"
"github:JohnnyMorganz/luau-lsp" = "1.70.1"
"github:seaofvoices/darklua" = "0.17.1"
```

## Blood

Put the [Blood toolchain](https://github.com/anomalyco/blood) on the project path. The plugin targets Blood 0.0.29.
Create a package with `blood new app`. In the root `sergeant.jsonc`, enable the plugin and list the package.

```jsonc
{
  "plugins": ["blood"],
  "workspace": { "packages": ["app"] }
}
```

In `app/sergeant.jsonc`, set the name and kind.

```jsonc
{ "name": "@example/app", "kind": "blood:bin" }
```

Run `sgt doctor`, then `sgt install`, and commit the Blood lockfile. Run `sgt check`, `sgt test` and
`sgt build app`. Use `sgt test --no-cache` to bypass Blood's verdict cache. Keep dependencies in
`package.blood` and workspace membership in `workspace.blood`. See the
[plugin reference](https://sergeant.build/docs/reference/plugins/#blood) for native libraries,
WebAssembly and the limits of Windows isolation.

## Rust

Keep `Cargo.toml`, `Cargo.lock`, and your `rust-toolchain.toml`. Add this root `sergeant.jsonc` and set `crates/core/sergeant.jsonc` to `{"name":"@example/core","kind":"rust:lib"}`. Use `rust:bin` for a binary crate. Install the rustfmt and Clippy components for the toolchain your repo pins.

```jsonc
{
  "$schema": "./.sergeant/schema.json",
  "plugins": ["rust"],
  "workspace": {
    "packages": ["crates/*"]
  }
}
```

Run `sgt check`, `sgt test`, and `sgt build` alongside your regular Cargo development commands.

## Astro / Starlight docs runtime

Add `ts` and `astro` to the root plugin list. Include `runtimes/*` in both `workspace.runtimes` in `sergeant.jsonc` and the Bun workspaces. A docs-only repo can use this root `sergeant.jsonc`.

```jsonc
{
  "$schema": "./.sergeant/schema.json",
  "plugins": ["ts", "astro"],
  "workspace": {
    "runtimes": ["runtimes/*"],
    "manager": "bun"
  }
}
```

Set `runtimes/docs/sergeant.jsonc` to `{"name":"@example/docs","kind":"astro:app"}` and use this `runtimes/docs/package.json`:

```json
{
  "name": "@example/docs",
  "private": true,
  "type": "module",
  "dependencies": {
    "astro": "7.4.13",
    "@astrojs/starlight": "0.43.2",
    "@astrojs/markdown-remark": "7.3.10"
  }
}
```

Sergeant's `astro` plugin merges your unit's `astro.config.*` (including Starlight integrations, Content Layer collections, and Pages `site`/`base` settings) directly into `sgt build`. In `runtimes/docs/astro.config.mjs`, set `site` and `base` to the deployed URL and path. Replace the example owner and repository in both settings.

```js
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example.github.io",
  base: "/example-workspace",
  output: "static",
  integrations: [starlight({ title: "Example docs" })],
});
```

Set up a Starlight content collection in `runtimes/docs/src/content.config.ts` and add a `getting-started.md` with a `title` in its frontmatter under `runtimes/docs/src/content/docs/`.

```ts
import { defineCollection } from "astro:content";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

export const collections = { docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }) };
```

Sergeant discovers Astro pages under `src/pages/`. Add `runtimes/docs/src/pages/index.astro` as an entry page for the docs.

```astro
<!doctype html>
<html lang="en">
  <head><title>Example docs</title></head>
  <body><h1>Example docs</h1></body>
</html>
```

Run `sgt install` and `sgt build runtimes/docs` to generate the full Starlight site in `.sergeant/out/example/docs/`. For Luau API references, add `starlight-luau@0.3.0` to the docs package, register the plugin in your Starlight config, and enable `luau-ast: true` in CI. Follow the plugin's example for choosing which Luau source and modules to document. [starlight-luau](https://github.com/Braden1996/starlight-luau)

## Polyglot workspace

Combine the root globs, tools, and plugin lists from the language playbooks. Keep Bun, Cargo, and Woof workspace membership in their respective manifests and commit all three lockfiles when used. Add repository checks as you adopt the corresponding native tools.

```jsonc
{
  "$schema": "./.sergeant/schema.json",
  "plugins": ["ts", "bun", "oxlint", "astro", "luau", "woof", "wow", "rust", "actionlint", "rumdl"],
  "workspace": {
    "libraries": ["packages/*"],
    "runtimes": ["runtimes/*"],
    "packages": ["crates/*"],
    "manager": "bun"
  }
}
```

