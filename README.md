<p align="center"><img src="assets/banner.png" alt="Sergeant" width="100%"></p>

# Sergeant

**Sergeant is one command line tool that formats, lints, type-checks, tests and builds every
package in your monorepo, and only redoes the work that an edit actually affects.**

- **It reruns files, not packages.** Most build systems rerun every task in every package
  that depends on the one you changed. Sergeant follows imports file by file, so changing
  one function reruns the handful of checks and tests that can see it.
- **The checks are built in.** Formatting, linting, type checks, spelling and dependency rules
  run in one `sgt check`, using fast native tools such as Oxc, tsgo and Bun. You don't write
  a task for each one.
- **It's made for many agents working at once.** Worktrees on one machine share one cache,
  `sgt explain` says why anything reran, and `sgt mcp` gives coding agents the same commands
  you use.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-headline-dark.png">
  <img alt="Sergeant, Turborepo, Nx, Moon and Bazel after editing inside a shared function in a 10,050-file TypeScript repo" src="assets/bench-headline.png">
</picture>

<sub>Sergeant (commit `b1aacc4`), measured on Intel(R) Xeon(R) 6975P-C (2 CPUs, Linux) with each tool’s cache warm. Sergeant is not faster everywhere: see
[Benchmarks](#benchmarks) for every situation, including the ones it loses.</sub>

**Contents:** [What a build system does](#what-a-build-system-does) ·
[Quick start](#quick-start) · [A monorepo at a glance](#a-monorepo-at-a-glance) ·
[Existing repos](#bringing-in-an-existing-repo) · [How it compares](#how-it-compares) · [Benchmarks](#benchmarks) ·
[Languages and plugins](#languages-and-plugins) · [CI](#ci)

## What a build system does

In a monorepo, "run the tests" quickly turns into "run the tests of 40 packages", and most of
them haven't changed since the last run. A build system's job is to skip that work. It
remembers what each task read and what it produced, and when the inputs are the same, it
hands back the old result instead of running the task again. Shared caches stretch that
across machines, so CI and your teammates don't redo work someone already did.

The tools differ in **what counts as an input**. Turborepo, Nx and Moon key each task on a
package's files: edit any file in `domain`, and every task in `domain` and in every package
that depends on it runs again. Sergeant reads the import graph, so it knows that only
`cart.ts` and `checkout.ts` can see your change to `price.ts`:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/granularity-dark.png">
  <img alt="Package-level tools rerun all 10 files across three packages after an edit to price.ts. Sergeant reruns the 3 files that reach price.ts." src="assets/granularity.png">
</picture>

For every check and test, Sergeant hashes exactly what it can read: the file, what it
imports, the tool and its version. If that key has been seen before, on this machine, in
another worktree, or in CI, the result is replayed. If not, it runs, sealed off on Linux so
it can't read anything the key doesn't cover, and the result is stored.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/how-it-works-dark.png">
  <img alt="A file changes, Sergeant finds what it reaches through imports, hashes exactly those inputs, then either replays a stored result or runs sealed and stores it." src="assets/how-it-works.png">
</picture>

## Quick start

### Install

Linux and macOS (x86-64 or arm64):

```sh
curl -fsSL https://github.com/Braden1996/sergeant-releases/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
sgt --version
```

<details>
<summary>Windows (PowerShell) and pinning with mise</summary>

Windows, x86-64:

```powershell
irm https://github.com/Braden1996/sergeant-releases/releases/latest/download/install.ps1 | iex
$env:Path = "$env:LOCALAPPDATA\sergeant\bin;$env:Path"
sgt --version
```

Add the bin directory it prints to your user PATH for future terminals. Both installers
check the archive's SHA-256 before extracting it.

To pin Sergeant with [mise](https://mise.jdx.dev/dev-tools/backends/http.html), add this to
`mise.toml`, then run `mise trust`, `mise install` and `mise exec -- sgt --version`. Keep Bun
and Node if your project uses them.

```toml
[tools]
bun = "1.4.4"
node = "24.14.0"

[tools."http:sgt"]
version = "0.23.0"
checksum_url = "https://github.com/Braden1996/sergeant-releases/releases/download/v{{ version }}/SHA256SUMS"

[tools."http:sgt".platforms]
linux-x64 = { url = "https://github.com/Braden1996/sergeant-releases/releases/download/v{{ version }}/sgt-x86_64-unknown-linux-musl.tar.gz" }
linux-arm64 = { url = "https://github.com/Braden1996/sergeant-releases/releases/download/v{{ version }}/sgt-aarch64-unknown-linux-musl.tar.gz" }
macos-x64 = { url = "https://github.com/Braden1996/sergeant-releases/releases/download/v{{ version }}/sgt-x86_64-apple-darwin.tar.gz" }
macos-arm64 = { url = "https://github.com/Braden1996/sergeant-releases/releases/download/v{{ version }}/sgt-aarch64-apple-darwin.tar.gz" }
windows-x64 = { url = "https://github.com/Braden1996/sergeant-releases/releases/download/v{{ version }}/sgt-x86_64-pc-windows-msvc.tar.gz" }
```

</details>

### Your first run

Start a new Bun workspace called `shop` with two libraries, where `orders` imports `shared`.
In an existing repo, run `sgt init` instead: it writes `sergeant.jsonc` from the workspaces you
already have.

Create `shop/sergeant.jsonc` (this is the whole file; [A monorepo at a glance](#a-monorepo-at-a-glance)
explains it):

```jsonc
{
  "$schema": "./.sergeant/schema.json",
  "plugins": ["ts", "bun", "oxlint"],
  "workspace": {
    "libraries": ["libraries/*"],
    "runtimes": ["runtimes/*"],
    "manager": "bun",
  },
}
```

Then, inside `shop/`, make the two libraries, give them Bun's types, and let `orders` depend on
`shared`:

```console
$ sgt new library shared
ok: made libraries/shared, code other units import
$ sgt new library orders
ok: made libraries/orders, code other units import
$ sgt add @types/bun --dev --to shared
ok: added @types/bun ^1.4.5 to libraries/shared
$ sgt add @types/bun --dev --to orders
ok: added @types/bun ^1.4.5 to libraries/orders
$ sgt add shared --to orders
ok: added @shop/shared workspace:* to libraries/orders
```

Write a function in `libraries/orders/src/orders.ts` that imports `greet` from
`@shop/shared/shared.ts`, and a test beside it.

`sgt check` runs every static check, and `sgt test` runs every test file:

```console
$ sgt check
ok: fmt, lint, decl, types and boundaries on 14 files
$ sgt test
ok: test on 2 files, 2 run and 0 already passed
```

Run it again and nothing has changed, so every result is replayed:

```console
$ sgt test
ok: test on 2 files, 0 run and 2 already passed
```

Now edit `libraries/orders/src/orders.ts`. Only the one test that imports it runs:

```console
$ sgt test
ok: test on 2 files, 1 run and 1 already passed
```

When you want to know why something did or didn't rerun, `sgt explain` lists everything a
result's key is made from. Add `--since main` to see which of those inputs changed:

```console
$ sgt explain test libraries/orders/src/orders.test.ts
test libraries/orders/src/orders.test.ts
key     c2a1cbfca4ec
result  kept, with 0 problem(s), from a run of 76 ms
made from
  …
  runner            bun 1.4.4                            the program that runs it, by its version
  …
  path              libraries/orders/src/orders.test.ts
  reach             713304911c14                         the declarations it can run, in the files listed below
  …
  packages          750601827c4a                         the installed packages those files import, as the lockfile has them
  …
files
  libraries/orders/src/orders.test.ts  319e32b3dd61
  libraries/orders/src/orders.ts       d36247adc3f8
  libraries/shared/src/shared.ts       024e0f7876dc
```

Checks catch structural mistakes too. Add a service with `sgt new service api`, and
make it depend on `shared` without importing it. `sgt check` fails and names the fix:

```console
$ sgt check
runtimes/api/package.json:9:5 boundaries/unused declares `@shop/shared`, which no file in `runtimes/api` imports. Run `sgt remove @shop/shared --from runtimes/api`
  rerun: sgt boundaries runtimes/api/package.json
```

Other commands you'll use early on: `sgt build`, `sgt fmt` and `sgt fix` to apply fixes,
`sgt graph units` to see what Sergeant found, and `sgt doctor` to find missing tools and
mismatched dependencies (`sgt doctor --fix` repairs what it can).

## A monorepo at a glance

This is what the quick start above leaves behind, with the `api` service. Sergeant calls each
package a **unit**: a **library** is code other units import, and a **runtime** is
something that runs, like a server or a web app.

```text
.
├── sergeant.jsonc          where the units are, which plugins run
├── package.json            Bun workspaces and a version catalog, kept in step by `sgt add`
├── bun.lock
├── .gitignore              node_modules/ and .sergeant/
├── libraries/
│   ├── shared/
│   │   ├── package.json    name, dependencies, exports
│   │   ├── tsconfig.json
│   │   └── src/
│   │       ├── shared.ts
│   │       └── shared.test.ts
│   └── orders/
│       ├── package.json    depends on "@shop/shared": "workspace:*"
│       └── src/…
└── runtimes/
    └── api/
        ├── package.json
        ├── sergeant.jsonc  optional: kind, visibility, tags, tasks for this unit
        └── src/
            ├── main.ts
            └── handle.ts
```

The root `sergeant.jsonc` from the quick start says where units live, under `workspace`. Every
folder a glob matches is a unit: `libraries` for code other units import, `runtimes` for things
that run, and `packages` for units Sergeant should classify itself. `manager` names the
package manager (Bun here; pnpm, npm and Yarn also work). This `workspace` form is what
`sgt init` and `sgt new` write. Older configs with top-level `packages` and `manager` keys still
load.

A unit needs no Sergeant config of its own. Its `package.json` (or `Cargo.toml`, or
`woof.toml`) is enough. Add a `sergeant.jsonc` beside it only to say something Sergeant can't
work out, such as its kind:

```jsonc
{ "kind": "bun:service" }
```

Commit your source, manifests and lockfiles. `.sergeant/` is rebuilt by Sergeant, so add it
to `.gitignore`. The [language playbooks](docs/languages.md) give the full set of root files
for TypeScript with Bun, Luau, Rust, Astro, and mixed workspaces.

## Bringing in an existing repo

Run `sgt init` at the root. It writes `sergeant.jsonc` from the workspaces your package manager
already knows, and `sgt graph units` shows what it found. Then run `sgt doctor`, which lists
missing tools and dependency mismatches (`sgt doctor --fix` repairs what it can), and
`sgt check`. Three things decide how much work Sergeant can save you and how much the move
costs.

### Explicit types decide what an edit reruns

When you edit a file, Sergeant reruns that file's checks. Whether it also reruns every file
that imports it depends on whether the file's **exported types** changed. Each file's type
checks are cached twice: once under the exact bytes of everything it imports, and once under
just the declarations those imports export (what `tsc --declaration` would write for them).
If every export states its type, an edit inside a function body changes no declaration, so
only the edited file is rechecked. That is the 5-of-50,252 result in the chart at the top.

If an export's type is inferred from its code, the declaration *is* that code, and editing the
body reruns everything downstream. So Sergeant's TypeScript presets turn on
[`isolatedDeclarations`](https://www.typescriptlang.org/tsconfig/#isolatedDeclarations), which
makes the compiler insist on explicit types for exports, and `sgt check` reports each missing
one:

```console
libraries/shared/src/shared.ts:2:14 decl/TS9010 Variable must have an explicit type annotation.
  rerun: sgt decl libraries/shared/src/shared.ts
```

In an existing codebase this is usually the biggest one-off cost: a pass that adds return and
variable types to exported functions and constants. Repos with their own `tsconfig.json` (one
that doesn't extend `@sgt-build/tsconfig/*`) keep their settings. Their body edits then rerun
downstream checks wherever an export's type is inferred.

### Vitest suites

Tests run on Bun by default, because Bun starts faster. Vitest is supported in two ways:

- **Keep your Vitest setup for a whole unit.** A unit with a `vitest.config.ts` at its root
  has every `*.test.ts` run by Vitest on Node, with that config's `environment`, `pool` and
  `poolOptions` (including `vmMemoryLimit`, `forks`, `threads`, and worker limits),
  `setupFiles`, plugins, and aliases. Sergeant merges your config and only overrides which
  files run (`include`, `dir`), where the report goes (`reporters`, `outputFile`), `watch: false`,
  `fsModuleCache: false`, and disables coverage (`coverage.enabled: false`); `pool` and
  `poolOptions` are preserved. The config and every setup file it names are inputs of every
  test in the unit, so editing them reruns the unit's tests and nothing else.
- **Move test by test.** Leave a test on Bun, or rename it to `*.node.test.ts` to run it with
  Vitest on Node. Use Vitest for tests that need it: `vi.mock` hoisted above imports,
  `expectTypeOf`, Node-only modules, or a DOM. For a DOM, add
  `// @vitest-environment happy-dom` (or `jsdom`) to the test file, and set
  `{ "platform": "browser" }` in the unit's `sergeant.jsonc` so the code is typed against the
  DOM.

**Reuse granularity.** Closed Vitest Node tests (pure workspace imports plus `vitest`) get
**per-declaration (symbol-level) reuse** and surgical per-test lockfile package hashing, just
like Bun tests—an edit to an unused export doesn't rerun them. Vitest Node tests with external
runtime imports or opaque patterns (such as barrel `export *` or `vi.mock`), and Vitest
browser tests, fall back to per-file runtime closures (where barrel files widen reruns). All
of a unit's Vitest tests share one Vitest process, which keeps each file isolated from the
others while respecting your `pool` and `poolOptions`. You need Vitest 3.1 or newer, installed
in the unit.

**`vi.mock` and the lint preset.** Sergeant runs `vi.mock` tests as they are. The `base` preset
in `@sgt-build/oxlint-config`, which the [playbooks](docs/languages.md) use, includes
`anti-slop/no-module-mocking`. That rule reports `vi.mock`, `vi.doMock`, `jest.mock` and Bun's
`mock.module` as errors and suggests passing dependencies in instead. In a suite that leans on
module mocks, turn it off, for tests only or everywhere, in `oxlint.config.ts`:

```ts
import { base, compose } from "@sgt-build/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig(
  compose(base, {
    overrides: [{ files: ["**/*.test.ts", "**/*.test.tsx"], rules: { "anti-slop/no-module-mocking": "off" } }],
  }),
);
```

### Dependency rules

`sgt check` enforces the structure of the repo along with the code. With no configuration it
already reports:
- an import cycle;
- a dependency a unit declares but never imports, or imports without declaring;
- a test file imported by non-test code;
- `src/internal/` reached from outside its unit;
- browser and server code importing each other.

On top of that, the root `sergeant.jsonc` can set rules under `boundaries`:

```jsonc
{
  "boundaries": {
    // Lower layers can't import higher ones.
    "layers": [["@shop/shared"], ["@shop/orders"]],
    // Units tagged `domain:<name>` can only import across domains through a shared one.
    "domains": { "isolate": true, "shared": ["core"] },
    // `shared` must not reach the filesystem or network, even through its own imports.
    "rules": [{ "from": "@shop/shared", "forbidTransitive": ["capability:fs", "capability:net"] }],
  },
}
```

Each unit's own `sergeant.jsonc` can set `visibility` (who may import it: `public`, `subtree`,
`internal`, or a list of units) and `tags` such as `domain:billing`. A broken rule fails the
check and says why:

```console
libraries/orders/src/orders.ts:1:23 boundaries/domain is in `libraries/orders` (domain [checkout]) and imports `libraries/shared` (domain [billing]). Cross-domain imports must go through shared domains [core] or an explicit allowlist
```

Rules can also ban specific packages (`forbidExternal`, with a suggested replacement), cap the
number of third-party dependencies, or ban cycles between units. The schema at
`.sergeant/schema.json` documents every option, and editors read it for completion.

## How it compares

The short version: Sergeant reruns the least work after an edit and has the most checks built
in. The others are older, have far larger communities, and some do things Sergeant doesn't do
at all, such as remote execution or a hosted dashboard. Links go to each tool's own
documentation.

| | Sergeant | [Turborepo](https://turborepo.dev) | [Nx](https://nx.dev) | [Moon](https://moonrepo.dev) | [Bazel](https://bazel.build) |
| --- | --- | --- | --- | --- | --- |
| **What reruns after an edit** | Only the checks and tests that reach the changed file through imports | Every task in the changed package and its dependents, unless you narrow inputs per task ([docs](https://turborepo.dev/docs/crafting-your-repository/caching)) | Every task in the changed project and its dependents, unless you narrow inputs per task ([docs](https://nx.dev/docs/concepts/how-caching-works)) | Every task in the changed project and its dependents, unless you narrow inputs per task | Every action whose declared inputs changed, as fine as your `BUILD` files are |
| **What you write to set it up** | One `sergeant.jsonc`; checks and tests are found for you | `turbo.json` tasks that wrap `package.json` scripts | `nx.json`, plus project config or inference plugins | `.moon/workspace.yml` and a `moon.yml` per project | A `BUILD` file for every target, with rules per language |
| **Built-in checks** | Format, lint, types, declarations, dependency rules and spelling; secrets, Actions and Markdown linting through plugins | Runs your scripts | Runs your scripts and plugin executors | Runs your scripts | Runs your rules |
| **Languages** | TypeScript and JavaScript (Bun, Node, Vitest, Vite, Astro, WXT and more), Rust, Luau | JavaScript and TypeScript workspaces | JavaScript and TypeScript first, others through plugins | Many, through toolchain plugins | Any, through rules |
| **Shared cache between machines** | Any plain HTTP store such as `bazel-remote`, or the GitHub Actions cache with no server ([docs](#ci)) | Vercel's free cache, or any server that implements its open API ([docs](https://turborepo.dev/docs/core-concepts/remote-caching)) | Nx Cloud, or your own server from its OpenAPI spec ([docs](https://nx.dev/docs/kb/self-hosted-caching)) | Bazel Remote API or HTTP, such as `bazel-remote` ([docs](https://moonrepo.dev/docs/guides/remote-cache)) | HTTP or gRPC remote cache ([docs](https://bazel.build/remote/caching)) |
| **Spreading work over machines** | `sgt ci` splits tests across CI jobs by past timings | Not built in | Workers on Nx Cloud plans ([docs](https://nx.dev/docs/features/ci-features/distribute-task-execution)) | `moon ci --job --job-total` ([docs](https://moonrepo.dev/docs/guides/ci)) | Remote execution ([docs](https://bazel.build/docs/sandboxing)) |
| **Sandboxed runs** | On Linux: namespaces and Landlock, on by default in CI. Not on macOS or Windows | No | Nx Cloud add-on ([docs](https://nx.dev/docs/features/ci-features/sandboxing)) | No | Yes, by default on Linux and macOS ([docs](https://bazel.build/docs/sandboxing)) |
| **"Why did this rerun?"** | `sgt explain --since main`, input by input | `--dry` and `--summarize` list hashes and inputs ([docs](https://turborepo.dev/docs/reference/run)) | Task hash details ([docs](https://nx.dev/docs/concepts/how-caching-works)) | `moon query hash-diff` ([docs](https://moonrepo.dev/docs/commands/query/hash-diff)) | `--explain` and execution logs ([docs](https://bazel.build/docs/user-manual)) |
| **Coding agents** | `sgt mcp` serves every command as an MCP tool | Agent skill, `AGENTS.md` guidance, `turbo docs` ([docs](https://turborepo.dev/docs/guides/ai)) | MCP server, mostly for Nx Cloud and docs ([docs](https://nx.dev/docs/reference/nx-mcp)) | `moon mcp` ([docs](https://moonrepo.dev/docs/commands/mcp)) | Not built in |
| **Dependency rules** | Built into `sgt check`: layers, unit visibility, domain isolation, bans on reaching the filesystem or network, unused dependencies ([below](#dependency-rules)) | `turbo boundaries`, experimental ([docs](https://turborepo.dev/docs/reference/boundaries)) | ESLint or Oxlint rule, or Conformance ([docs](https://nx.dev/docs/features/enforce-module-boundaries)) | Tag and layer constraints ([docs](https://moonrepo.dev/docs/config/workspace#constraints)) | Target `visibility` ([docs](https://bazel.build/concepts/visibility)) |
| **Code generators** | `sgt new library`, `service` or `web` | `turbo gen` ([docs](https://turborepo.dev/docs/reference/generate)) | Generators from every plugin | `moon generate` with templates ([docs](https://moonrepo.dev/docs/guides/codegen)) | Not built in |
| **Windows** | Yes, x86-64, without sandboxing | Yes | Yes | Yes | Yes |
| **Maturity** | New (v0.23), one maintainer, small community | Mature, backed by Vercel | Mature, backed by Nx (Nrwl) | Established, smaller team | Mature, backed by Google, large ecosystem |
| **Cost and licence** | Free binaries; the source is not public yet | MIT, free | MIT; Nx Cloud is paid beyond its free tier | MIT | Apache 2.0 |

### When to pick something else

- **You need remote execution, or you build many languages at large scale.** Bazel is built
  for that, and Sergeant does not run work on remote machines.
- **You want a hosted service** with dashboards, flaky-test detection and managed CI agents.
  Nx Cloud offers that.
- **Your repo is a few large packages** and the slow part is a bundler or a compiler, not
  checks and tests. File-level reuse matters less there, and Turborepo is a simple,
  well-supported choice.
- **You need a big plugin ecosystem or long-term support guarantees.** Sergeant is young and
  its source isn't public yet.

## Benchmarks

The benchmark uses two generated TypeScript monorepos with 1,005 and 10,050 files. Each build system runs the same tools on the same
files, so the difference is how much work each one decides to redo. The charts use a log
scale: each gridline is ten times the one before.

**Against other build systems.** These charts compare checks and tests across all five systems
on both workspace sizes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-check-dark.png">
  <img alt="Check timings for Sergeant, Turborepo, Nx, Moon, and Bazel on two workspace sizes" src="assets/bench-check.png">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-test-dark.png">
  <img alt="Test timings for Sergeant, Turborepo, Nx, Moon, and Bazel on two workspace sizes" src="assets/bench-test.png">
</picture>

<details>
<summary>Table: against other build systems, 10,050 files</summary>

Median times. In brackets: the other tool's time divided by Sergeant's, so above 1× means
Sergeant was faster.

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **1.56 s** | 20.14 s (13.1×) | 54.23 s (34.8×) | 28.83 s (18.3×) | 31.77 s (20.4×) |
| Check, nothing changed | **78 ms** | 225 ms (2.91×) | 828 ms (10.5×) | 6.78 s (87.6×) | 303 ms (3.82×) |
| Check after editing a shared file | **261 ms** | 19.88 s (76.9×) | 54.55 s (205×) | 28.87 s (111×) | 24.30 s (94.2×) |
| Check after editing inside a function | **257 ms** | 20.42 s (77.8×) | 54.45 s (210×) | 28.89 s (111×) | 23.68 s (91.9×) |
| Check after editing a leaf file | **258 ms** | 408 ms (1.57×) | 1.11 s (4.29×) | 6.98 s (27.2×) | 497 ms (1.84×) |
| Check in a fresh checkout, cache shared | **92 ms** | 444 ms (4.84×) | not measured | not measured | 9.33 s (103×) |
| Test, cold | **832 ms** | 4.53 s (5.55×) | 35.84 s (43.1×) | 16.52 s (19.5×) | 35.09 s (42.3×) |
| Test, nothing changed | **119 ms** | 231 ms (1.95×) | 811 ms (6.80×) | 6.99 s (58.7×) | 521 ms (4.38×) |
| Test in a fresh checkout, cache shared | **218 ms** | 510 ms (2.39×) | not measured | not measured | 24.09 s (110×) |
| Test after editing a shared file | **467 ms** | 4.54 s (9.74×) | 35.83 s (77.2×) | 15.65 s (33.4×) | 16.07 s (34.3×) |
| Test after editing a leaf file | **125 ms** | 305 ms (2.60×) | 975 ms (7.79×) | 6.88 s (55.0×) | 595 ms (5.10×) |

</details>

<details>
<summary>Table: against other build systems, 1,005 files</summary>

Median times. In brackets: the other tool's time divided by Sergeant's, so above 1× means
Sergeant was faster.

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **208 ms** | 1.97 s (9.24×) | 5.54 s (26.5×) | 2.46 s (11.9×) | 6.92 s (33.9×) |
| Check, nothing changed | **24 ms** | 74 ms (3.18×) | 550 ms (23.0×) | 449 ms (18.8×) | 256 ms (9.83×) |
| Check after editing a shared file | **61 ms** | 2.02 s (33.7×) | 5.61 s (91.8×) | 2.46 s (41.0×) | 2.54 s (41.3×) |
| Check after editing inside a function | **58 ms** | 1.94 s (33.0×) | 5.45 s (93.1×) | 2.36 s (40.0×) | 2.47 s (41.1×) |
| Check after editing a leaf file | **80 ms** | 215 ms (2.63×) | 822 ms (10.3×) | 550 ms (6.86×) | 386 ms (4.71×) |
| Check in a fresh checkout, cache shared | **23 ms** | 75 ms (3.28×) | not measured | not measured | 5.27 s (233×) |
| Test, cold | **194 ms** | 456 ms (2.43×) | 3.79 s (19.5×) | 1.05 s (5.47×) | 8.25 s (42.9×) |
| Test, nothing changed | **29 ms** | 71 ms (2.41×) | 521 ms (18.2×) | 448 ms (15.6×) | 273 ms (9.33×) |
| Test in a fresh checkout, cache shared | **46 ms** | 77 ms (1.66×) | not measured | not measured | 8.08 s (179×) |
| Test after editing a shared file | **82 ms** | 474 ms (5.64×) | 3.89 s (46.9×) | 1.05 s (12.4×) | 1.72 s (20.4×) |
| Test after editing a leaf file | **27 ms** | 107 ms (3.82×) | 712 ms (25.9×) | 449 ms (16.5×) | 379 ms (13.2×) |

</details>

**Against no build system at all.** If you run the formatter, linter, type checker and test
runner yourself, each command invokes its tools again. **Where Sergeant is slower:** On cold
10,050-file checks, Sergeant trails the direct tools run afresh on Windows (0.75×) and is within
noise of them on Linux (0.93×). It trails direct TSRS on cold standalone `types` (0.87× Linux,
0.55× Windows; against `tsgo`, Sergeant is 1.80× faster on Linux and 0.74× on Windows), and
`tsgo` on 1,005-file Windows `types` (0.91×). It also trails direct Bun on 1,005-file Linux cold
tests (0.85×) and plain `vitest run` on cold Vitest runs (0.89×, where all 200 test files run in
one Vitest process after staging the view). On 1,005-file cold checks Sergeant is ahead of the
direct tools (1.12× Linux, 1.06× Windows). Against Turborepo, Nx, Moon, and Bazel on Linux,
Sergeant wins all 11 scenarios on both 1,005 and 10,050 files.
After a shared edit on Vitest (58 of 200 files rerun), single-process Vitest execution beats
plain `vitest run` at 1.83× (4.20 s vs 7.70 s). On every warm run, incremental edit,
shared-cache fresh checkout, and 10,050-file cold Bun test (1.58× Linux, 3.65× Windows),
Sergeant beats both the direct tools and `tsgo`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-direct-dark.png">
  <img alt="Sergeant vs direct tools on Linux and Windows (10,050 files): Sergeant beats direct tools run afresh on every warm, incremental, and cold-test row (up to 18.5x on Linux warm check and 12.3x on Windows test after a leaf edit), trailing only on cold check" src="assets/bench-direct.png">
</picture>

<details>
<summary>Tables: against the tools run directly, Linux and Windows</summary>

**Linux, 2 CPUs (AMD EPYC 9V74), 10,050 files** (commit `96284ac`)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **2.34 s** | 50,252 of 50,252 | 2.20 s | 0.93× | 2.59 s | 1.11× |
| Types alone, cold | **1.44 s** | 10,050 of 10,050 | 1.24 s | 0.87× | 2.55 s | 1.80× |
| Check, nothing changed | **111 ms** | 0 of 50,252 | 2.07 s | 18.5× | 1.96 s | 17.5× |
| Check after editing a shared file | **369 ms** | 5 of 50,252 | 2.09 s | 5.65× | 3.61 s | 9.78× |
| Check after editing inside a function | **367 ms** | 5 of 50,252 | 2.06 s | 5.65× | 2.54 s | 6.89× |
| Check after editing a leaf file | **364 ms** | 5 of 50,252 | 2.08 s | 5.71× | 2.71 s | 7.40× |
| The same, daemon running | **369 ms** | 5 of 50,252 | 2.07 s | 5.62× | 2.72 s | 7.42× |
| Test, cold | **1.23 s** | 2,000 of 2,000 | 1.97 s | 1.58× | — | — |
| Test, nothing changed | **166 ms** | 0 of 2,000 | 1.98 s | 11.9× | — | — |
| Test after editing a shared file | **706 ms** | 685 of 2,000 | 1.97 s | 2.79× | — | — |
| Test after editing a leaf file | **167 ms** | 0 of 2,000 | 1.99 s | 12.0× | — | — |

**Linux, 2 CPUs (AMD EPYC 9V74), 1,005 files** (commit `96284ac`)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **313 ms** | 5,027 of 5,027 | 352 ms | 1.12× | 424 ms | 1.36× |
| Types alone, cold | **220 ms** | 1,005 of 1,005 | 250 ms | 1.14× | 435 ms | 1.94× |
| Check, nothing changed | **28 ms** | 0 of 5,027 | 329 ms | 11.9× | 376 ms | 14.0× |
| Check after editing a shared file | **82 ms** | 5 of 5,027 | 352 ms | 4.11× | 583 ms | 7.00× |
| Check after editing inside a function | **86 ms** | 5 of 5,027 | 337 ms | 3.98× | 445 ms | 5.02× |
| Check after editing a leaf file | **108 ms** | 5 of 5,027 | 351 ms | 3.17× | 472 ms | 4.40× |
| The same, daemon running | **107 ms** | 5 of 5,027 | 334 ms | 3.15× | 478 ms | 4.42× |
| Test, cold | **257 ms** | 200 of 200 | 218 ms | 0.85× | — | — |
| Test, nothing changed | **39 ms** | 0 of 200 | 223 ms | 5.86× | — | — |
| Test after editing a shared file | **124 ms** | 58 of 200 | 218 ms | 1.75× | — | — |
| Test after editing a leaf file | **38 ms** | 0 of 200 | 226 ms | 5.93× | — | — |

**Windows, 32 threads, 10,050 files** (commit `96284ac`)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **678 ms** | 50,252 of 50,252 | 502 ms | 0.75× | 669 ms | 0.99× |
| Types alone, cold | **879 ms** | 10,050 of 10,050 | 485 ms | 0.55× | 656 ms | 0.74× |
| Check, nothing changed | **123 ms** | 0 of 50,252 | 495 ms | 4.05× | 619 ms | 5.00× |
| Check after editing a shared file | **265 ms** | 5 of 50,252 | 519 ms | 1.96× | 1.09 s | 4.14× |
| Check after editing inside a function | **266 ms** | 5 of 50,252 | 508 ms | 1.91× | 790 ms | 2.97× |
| Check after editing a leaf file | **271 ms** | 5 of 50,252 | 508 ms | 1.89× | 921 ms | 3.42× |
| The same, daemon running | **136 ms** | 5 of 50,252 | 505 ms | 3.73× | 935 ms | 6.91× |
| Test, cold | **430 ms** | 2,000 of 2,000 | 1.61 s | 3.65× | — | — |
| Test, nothing changed | **130 ms** | 0 of 2,000 | 1.55 s | 12.0× | — | — |
| Test after editing a shared file | **374 ms** | 685 of 2,000 | 1.62 s | 4.35× | — | — |
| Test after editing a leaf file | **128 ms** | 0 of 2,000 | 1.57 s | 12.3× | — | — |

**Windows, 32 threads, 1,005 files** (commit `96284ac`)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **133 ms** | 5,027 of 5,027 | 144 ms | 1.06× | 140 ms | 1.05× |
| Types alone, cold | **149 ms** | 1,005 of 1,005 | 136 ms | 0.92× | 136 ms | 0.91× |
| Check, nothing changed | **45 ms** | 0 of 5,027 | 163 ms | 3.55× | 144 ms | 3.16× |
| Check after editing a shared file | **85 ms** | 5 of 5,027 | 144 ms | 1.68× | 177 ms | 2.04× |
| Check after editing inside a function | **82 ms** | 5 of 5,027 | 139 ms | 1.70× | 152 ms | 1.88× |
| Check after editing a leaf file | **96 ms** | 5 of 5,027 | 143 ms | 1.52× | 159 ms | 1.66× |
| The same, daemon running | **67 ms** | 5 of 5,027 | 139 ms | 2.20× | 159 ms | 2.46× |
| Test, cold | **175 ms** | 200 of 200 | 182 ms | 1.04× | — | — |
| Test, nothing changed | **43 ms** | 0 of 200 | 173 ms | 3.93× | — | — |
| Test after editing a shared file | **133 ms** | 58 of 200 | 177 ms | 1.32× | — | — |
| Test after editing a leaf file | **44 ms** | 0 of 200 | 173 ms | 3.94× | — | — |

**Windows, 32 threads, 1,006 files — Vitest 3.2.4** (Sergeant 0.18.5, 200 `*.node.test.ts` files, 5 rounds)

| Situation | Sergeant | Work Sergeant redid | `vitest run` directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Test, cold | **7.66 s** | 200 of 200 | 6.79 s | 0.89× |
| Test, nothing changed | **58 ms** | 0 of 200 | 6.71 s | 115.7× |
| Test in a fresh checkout, cache shared | **137 ms** | 0 of 200 | — | — |
| Test after editing a shared file | **4.20 s** | 58 of 200 | 7.70 s | 1.83× |
| Test after editing a leaf file | **68 ms** | 0 of 200 | 10.13 s | 149.0× |

</details>

### Benchmark methodology

We wrote the harness, and its fixture suits Sergeant: a generated TypeScript monorepo from a fixed seed with clean unit boundaries, many small files, and isolated declarations. The [sgt-bench](https://github.com/Braden1996/sergeant/tree/main/packages/tools/sgt_bench) harness (in the private source repo) generates a 25-unit workspace with 1,005 files and 200 tests and a 250-unit workspace with 10,050 files and 2,000 tests. Each arm passes on a clean fixture and fails on a deliberately broken one before timing begins.

Sergeant runs its standard checks and tests. The direct arms run `typos` (built-in dictionary), OXC formatting and lint, declaration checks, and fresh TSRS 7.1.0-beta.tsrs1 for checks (plus `tsgo 7.0.0-dev.20260707.2 --noEmit`, with `--incremental` after the first run, for types only), and Bun 1.4.4 with test isolation (plus Vitest 3.2.4 via `--runner vitest`) for tests. Turborepo, Nx, Moon, and Bazel run those tools as cached tasks per package with dependencies declared. Cold runs start with empty caches. Fresh checkouts use a cache populated by another checkout. The harness records that scenario for Sergeant, Turborepo, and Bazel.

Each Bun scenario runs six times (Vitest runs five times) in varied arm order. Tables report elapsed-time medians. Ratios are paired by round and summarized on the log scale. The raw results include the individual samples, work counts, and tool fingerprints. All runs used local caches.

| Run | Environment | Recorded timings |
| --- | --- | --- |
| Linux, build systems | Intel(R) Xeon(R) 6975P-C, 2 CPUs, Linux, 2026-12-08, Sergeant at `b1aacc4`. Bazel 9.3.2, Moon 2.6.5, Nx 24.0.6, Turborepo 2.11.11. | [rivals.json](docs/benchmarks/rivals.json) |
| Linux, direct tools | AMD EPYC 9V74 80-Core Processor, 2 CPUs, Linux, 2026-12-10, Sergeant at `96284ac`. `tsgo` 7.0.0-dev.20260707.2. | [results.json](docs/benchmarks/results.json) |
| Windows, direct tools (Bun) | Windows 11, AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, 2026-12-10, Sergeant at `96284ac`. `tsgo` 7.0.0-dev.20260707.2. | [windows.json](docs/benchmarks/windows.json) |
| Windows, direct tools (Vitest) | Windows 11, AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, 2026-12-01, Sergeant v0.18.5, Vitest 3.2.4. | [vitest-windows.json](docs/benchmarks/vitest-windows.json) |

Moon's unchanged-run and leaf-edit times reflect the harness hashing the sources of every reachable package; treat those rows as upper bounds for this configuration. Compare arms within a run because the hardware and workload differ across environments. Instructions for rebuilding the charts from these JSON runs live in [docs/benchmarks/README.md](docs/benchmarks/README.md).

## Languages and plugins

List plugins in `"plugins"` in the root `sergeant.jsonc`, and install the tools for the tasks
you run. The [language playbooks](docs/languages.md) show complete setups.

<details>
<summary>All plugins</summary>

| Plugin | Use it for | External tools |
| --- | --- | --- |
| `ts` | TypeScript checks, declarations, and framework-neutral units | A supported TypeScript checker (`tsgo`, `tsc`, or `tsrs`) when the project selects one |
| `bun` | Bun tests, services, and JavaScript dependency installation | Bun |
| `vitest` | Existing Vitest suites, including DOM tests | Project-local Vitest and its Node or Bun runtime |
| `oxlint` | JavaScript and TypeScript lint rules | Native Oxlint for TypeScript configs or JS plugins |
| `astro` | Astro static-site builds and dev server | Project-local Astro and Node |
| `wxt` | Browser extension builds | Project-local WXT and its runtime |
| `vite` | Vite web builds or dev server | Project-local Vite and its runtime |
| `luau` | Luau source checks and library units | luau-lsp for type checks |
| `lune` | Lune tests and service runtimes | Lune |
| `woof` | Frozen Luau dependency installation and lockfile checks | Woof |
| `wow` | WoW libraries and Lua 5.1 addon output | darklua for bundles, LuaJIT for Lua 5.1 execution |
| `rust` | Rust crate checks, tests, and binaries | Cargo, rustc, rustfmt, and Clippy |
| `actionlint` | GitHub workflow syntax and expression checks | actionlint |
| `zizmor` | Offline GitHub Actions security checks | zizmor |
| `rumdl` | Markdown linting | rumdl |
| `lychee` | Offline Markdown link and fragment checks | lychee |
| `shellcheck` | Shell script diagnostics | ShellCheck |
| `secrets` | Offline secret scanning of the workspace | Kingfisher or Gitleaks |

</details>

## CI

The smallest useful workflow installs Sergeant and runs the same gate you run locally:
`sgt install`, `check`, `test` and `build`.

```yaml
name: CI
on: [push, pull_request]
permissions:
  contents: read
jobs:
  gate:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@de0fac2e4500dabe0009e67214ff5f5447ce83dd # v6.0.2
        with:
          persist-credentials: false
      - uses: oven-sh/setup-bun@3d267786b128fe76c2f16a390aa2448b815359f3 # v2.1.2
        with:
          bun-version-file: package.json
      - uses: Braden1996/sergeant-releases/actions/setup@v0.23.0
      - uses: Braden1996/sergeant-releases/actions/ci@v0.23.0
```

To share results between CI runs and laptops, set `SGT_REMOTE_CACHE` to an HTTP cache such as
`bazel-remote`, or to `github` to use the Actions cache with no server. Only processes with
`SGT_REMOTE_CACHE_WRITE=1` write to it, and they write only results from sealed runs. The
[GitHub Actions cookbook](docs/ci.md) has the Pages deploy, npm and Woof release, and PR title
workflows.

## Credits

Sergeant builds on Oxc, TypeScript, StyLua, Selene, Lune, Bun, Vitest, Playwright, Rsbuild and
pnpm, with ideas from Bazel and Buck2. This repository distributes the public binaries,
installers, schemas and GitHub Actions.
