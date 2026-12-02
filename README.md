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

<sub>Sergeant v0.19.0, measured on Apple Silicon (10 vCPUs, Linux VM in OrbStack) with each tool’s cache warm. Sergeant is not faster everywhere: see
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
version = "0.19.1"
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
only the edited file is rechecked. That is the 4-of-40,201 result in the chart at the top.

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
| **Maturity** | New (v0.19), one maintainer, small community | Mature, backed by Vercel | Mature, backed by Nx (Nrwl) | Established, smaller team | Mature, backed by Google, large ecosystem |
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
| Check, cold | **310 ms** | 2.09 s (7.05×) | 5.79 s (19.9×) | 5.57 s (19.5×) | 5.86 s (19.7×) |
| Check, nothing changed | **75 ms** | 53 ms (0.71×) | 329 ms (4.24×) | 3.52 s (45.7×) | 127 ms (1.65×) |
| Check after editing a shared file | **190 ms** | 2.02 s (10.5×) | 6.32 s (30.6×) | 5.64 s (28.9×) | 3.68 s (19.2×) |
| Check after editing inside a function | **101 ms** | 1.77 s (17.8×) | 6.08 s (58.8×) | 5.42 s (54.3×) | 3.61 s (35.2×) |
| Check after editing a leaf file | **90 ms** | 103 ms (1.12×) | 450 ms (4.99×) | 3.52 s (39.6×) | 195 ms (2.21×) |
| Check in a fresh checkout, cache shared | **90 ms** | 80 ms (0.90×) | not measured | not measured | 3.35 s (37.7×) |
| Test, cold | **263 ms** | 457 ms (1.74×) | 4.19 s (15.7×) | 4.53 s (17.9×) | 10.82 s (39.7×) |
| Test, nothing changed | **49 ms** | 55 ms (1.09×) | 334 ms (6.90×) | 3.79 s (79.4×) | 168 ms (3.57×) |
| Test in a fresh checkout, cache shared | **94 ms** | 100 ms (1.04×) | not measured | not measured | 11.15 s (115×) |
| Test after editing a shared file | **430 ms** | 499 ms (1.24×) | 5.32 s (12.2×) | 6.00 s (14.8×) | 6.58 s (14.8×) |
| Test after editing a leaf file | **59 ms** | 76 ms (1.28×) | 462 ms (7.90×) | 4.35 s (75.7×) | 285 ms (4.34×) |

</details>

<details>
<summary>Table: against other build systems, 1,005 files</summary>

Median times. In brackets: the other tool's time divided by Sergeant's, so above 1× means
Sergeant was faster.

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **55 ms** | 228 ms (4.01×) | 762 ms (13.7×) | 434 ms (7.86×) | 1.82 s (32.7×) |
| Check, nothing changed | **22 ms** | 23 ms (1.11×) | 221 ms (10.6×) | 231 ms (11.1×) | 102 ms (4.74×) |
| Check after editing a shared file | **43 ms** | 234 ms (5.40×) | 862 ms (19.6×) | 435 ms (10.1×) | 351 ms (8.06×) |
| Check after editing inside a function | **25 ms** | 216 ms (8.85×) | 833 ms (33.8×) | 436 ms (17.8×) | 363 ms (14.7×) |
| Check after editing a leaf file | **30 ms** | 76 ms (2.50×) | 326 ms (11.0×) | 335 ms (11.2×) | 152 ms (4.87×) |
| Check in a fresh checkout, cache shared | **22 ms** | 26 ms (1.14×) | not measured | not measured | 2.63 s (116×) |
| Test, cold | **63 ms** | 60 ms (0.98×) | 589 ms (9.21×) | 334 ms (5.30×) | 2.18 s (35.0×) |
| Test, nothing changed | **11 ms** | 22 ms (1.96×) | 203 ms (18.0×) | 230 ms (20.0×) | 102 ms (8.77×) |
| Test in a fresh checkout, cache shared | **14 ms** | 25 ms (1.81×) | not measured | not measured | 3.19 s (223×) |
| Test after editing a shared file | **121 ms** | 58 ms (0.49×) | 637 ms (5.19×) | 332 ms (2.76×) | 299 ms (2.54×) |
| Test after editing a leaf file | **12 ms** | 31 ms (2.69×) | 290 ms (24.8×) | 231 ms (19.3×) | 135 ms (12.1×) |

</details>

**Against no build system at all.** If you run the formatter, linter, type checker and test
runner yourself, each command invokes its tools again. **Where Sergeant is slower:** Sergeant
beats the direct tools on both Windows cold checks (1.20× on 10,050 files, 1.23× on 1,005
files) and on 10,050-file cold Bun tests (2.89× Linux, 3.56× Windows), but trails on Linux
cold checks (0.70× on 10,050 files, 251 ms vs 172 ms; 0.68× on 1,005 files, 49 ms vs 35 ms),
1,005-file Linux shared-edit Bun tests (0.54×), 1,005-file cold Bun tests (0.97× Linux, 0.99×
Windows), and cold Vitest runs (0.89×, where all 200 test files run in one Vitest process
after staging the view). Against Turborepo on the 10-vCPU ARM64 Linux VM, Turborepo edges out
Sergeant on 10,050-file unchanged checks (53 ms vs 75 ms) and fresh-checkout checks (80 ms vs
90 ms), as well as 1,005-file cold and shared-edit tests. After a shared edit on Vitest (58
of 200 files rerun), single-process Vitest execution beats plain `vitest run` at 1.83× (4.20 s
vs 7.70 s). On warm runs, leaf edits, function-body edits, and shared-cache checkouts,
Sergeant reuses prior results and finishes in a fraction of the time.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-direct-dark.png">
  <img alt="Sergeant vs direct tools on Linux and Windows (v0.19.0, 10,050 files): Sergeant beats direct tools on every Windows row including cold check (1.20x) and cold test (3.56x), and on every Linux row except cold check (251 ms vs 172 ms)" src="assets/bench-direct.png">
</picture>

<details>
<summary>Tables: against the tools run directly, Linux and Windows</summary>

**Linux, 10 vCPUs (Apple Silicon OrbStack), 10,050 files** (Sergeant 0.19.0)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **251 ms** | 50,252 of 50,252 | 172 ms | 0.70× |
| Check, nothing changed | **72 ms** | 0 of 50,252 | 3.59 s | 50.0× |
| Check after editing a shared file | **182 ms** | 7,156 of 50,252 | 3.75 s | 20.9× |
| Check after editing inside a function | **89 ms** | 5 of 50,252 | 3.70 s | 41.8× |
| Check after editing a leaf file | **88 ms** | 5 of 50,252 | 3.63 s | 41.1× |
| The same, daemon running | **174 ms** | 10,054 of 50,252 | 3.75 s | 21.6× |
| Test, cold | **214 ms** | 2,000 of 2,000 | 623 ms | 2.89× |
| Test, nothing changed | **51 ms** | 0 of 2,000 | 654 ms | 12.9× |
| Test after editing a shared file | **261 ms** | 685 of 2,000 | 620 ms | 2.38× |
| Test after editing a leaf file | **49 ms** | 0 of 2,000 | 616 ms | 12.5× |

**Linux, 10 vCPUs (Apple Silicon OrbStack), 1,005 files** (Sergeant 0.19.0)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **49 ms** | 5,027 of 5,027 | 35 ms | 0.68× |
| Check, nothing changed | **20 ms** | 0 of 5,027 | 53 ms | 2.68× |
| Check after editing a shared file | **39 ms** | 691 of 5,027 | 71 ms | 1.85× |
| Check after editing inside a function | **24 ms** | 5 of 5,027 | 53 ms | 2.22× |
| Check after editing a leaf file | **30 ms** | 5 of 5,027 | 57 ms | 1.88× |
| The same, daemon running | **34 ms** | 1,009 of 5,027 | 53 ms | 1.55× |
| Test, cold | **57 ms** | 200 of 200 | 55 ms | 0.97× |
| Test, nothing changed | **12 ms** | 0 of 200 | 57 ms | 4.81× |
| Test after editing a shared file | **104 ms** | 58 of 200 | 56 ms | 0.54× |
| Test after editing a leaf file | **12 ms** | 0 of 200 | 70 ms | 5.46× |

**Windows, 32 threads, 10,050 files** (Sergeant 0.19.0)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **463 ms** | 50,252 of 50,252 | 588 ms | 1.20× |
| Check, nothing changed | **442 ms** | 0 of 50,252 | 5.31 s | 12.1× |
| Check after editing a shared file | **677 ms** | 7,156 of 50,252 | 5.70 s | 8.42× |
| Check after editing inside a function | **460 ms** | 5 of 50,252 | 5.31 s | 11.5× |
| Check after editing a leaf file | **445 ms** | 5 of 50,252 | 5.14 s | 11.6× |
| The same, daemon running | **369 ms** | 10,054 of 50,252 | 5.26 s | 14.3× |
| Test, cold | **474 ms** | 2,000 of 2,000 | 1.68 s | 3.56× |
| Test, nothing changed | **140 ms** | 0 of 2,000 | 1.63 s | 11.4× |
| Test after editing a shared file | **437 ms** | 685 of 2,000 | 1.66 s | 3.77× |
| Test after editing a leaf file | **146 ms** | 0 of 2,000 | 1.64 s | 11.4× |

**Windows, 32 threads, 1,005 files** (Sergeant 0.19.0)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **117 ms** | 5,027 of 5,027 | 142 ms | 1.23× |
| Check, nothing changed | **76 ms** | 0 of 5,027 | 156 ms | 2.03× |
| Check after editing a shared file | **115 ms** | 691 of 5,027 | 175 ms | 1.53× |
| Check after editing inside a function | **88 ms** | 5 of 5,027 | 159 ms | 1.75× |
| Check after editing a leaf file | **102 ms** | 5 of 5,027 | 163 ms | 1.58× |
| The same, daemon running | **119 ms** | 1,009 of 5,027 | 157 ms | 1.34× |
| Test, cold | **181 ms** | 200 of 200 | 181 ms | 0.99× |
| Test, nothing changed | **39 ms** | 0 of 200 | 167 ms | 4.28× |
| Test after editing a shared file | **176 ms** | 58 of 200 | 201 ms | 1.12× |
| Test after editing a leaf file | **43 ms** | 0 of 200 | 175 ms | 4.11× |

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

Sergeant runs its standard checks and tests. The direct arms use OXC, declaration checks, incremental TSRS 7.1.0-beta.tsrs1, and Bun 1.4.4 with test isolation (plus Vitest 3.2.4 via `--runner vitest`). Turborepo, Nx, Moon, and Bazel run those tools as cached tasks per package with dependencies declared. Cold runs start with empty caches. Fresh checkouts use a cache populated by another checkout. The harness records that scenario for Sergeant, Turborepo, and Bazel.

Each Bun scenario runs six times (Vitest runs five times) in varied arm order. Tables report elapsed-time medians. Ratios are paired by round and summarized on the log scale. The raw results include the individual samples, work counts, and tool fingerprints. All runs used local caches.

| Run | Environment | Recorded timings |
| --- | --- | --- |
| Linux, build systems | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-02, Sergeant v0.19.0 at 9979899. Bazel 9.3.2, Moon 2.6.5, Nx 24.0.6, Turborepo 2.11.11. | [rivals.json](docs/benchmarks/rivals.json) |
| Linux, direct tools | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-02, Sergeant v0.19.0 at 9979899. | [results.json](docs/benchmarks/results.json) |
| Windows, direct tools (Bun) | Windows 11, AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, 2026-12-02, Sergeant v0.19.0 at 9979899. | [windows.json](docs/benchmarks/windows.json) |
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
      - uses: Braden1996/sergeant-releases/actions/setup@v0.19.1
      - uses: Braden1996/sergeant-releases/actions/ci@v0.19.1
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
