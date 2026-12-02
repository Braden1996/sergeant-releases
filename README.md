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

<sub>Sergeant v0.20.0, measured on Apple Silicon (10 vCPUs, Linux VM in OrbStack) with each tool’s cache warm. Sergeant is not faster everywhere: see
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
version = "0.20.0"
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
| **Maturity** | New (v0.20), one maintainer, small community | Mature, backed by Vercel | Mature, backed by Nx (Nrwl) | Established, smaller team | Mature, backed by Google, large ecosystem |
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
| Check, cold | **339 ms** | 2.13 s (6.50×) | 5.78 s (16.5×) | 5.03 s (14.3×) | 5.90 s (18.8×) |
| Check, nothing changed | **29 ms** | 50 ms (1.66×) | 315 ms (10.9×) | 2.35 s (79.4×) | 118 ms (4.35×) |
| Check after editing a shared file | **205 ms** | 2.18 s (10.1×) | 5.67 s (27.7×) | 4.88 s (23.0×) | 3.68 s (17.1×) |
| Check after editing inside a function | **106 ms** | 2.12 s (19.9×) | 5.74 s (52.5×) | 4.48 s (41.4×) | 3.72 s (34.4×) |
| Check after editing a leaf file | **89 ms** | 103 ms (1.14×) | 420 ms (4.64×) | 2.35 s (25.1×) | 197 ms (2.16×) |
| Check in a fresh checkout, cache shared | **41 ms** | 86 ms (2.19×) | not measured | not measured | 3.70 s (92.2×) |
| Test, cold | **277 ms** | 516 ms (1.68×) | 4.06 s (14.7×) | 4.12 s (14.6×) | 11.29 s (40.9×) |
| Test, nothing changed | **21 ms** | 56 ms (2.57×) | 321 ms (15.0×) | 2.51 s (114×) | 179 ms (8.72×) |
| Test in a fresh checkout, cache shared | **87 ms** | 240 ms (2.15×) | not measured | not measured | 11.63 s (157×) |
| Test after editing a shared file | **445 ms** | 528 ms (1.58×) | 4.97 s (11.5×) | 4.10 s (9.04×) | 9.23 s (21.7×) |
| Test after editing a leaf file | **76 ms** | 98 ms (1.40×) | 469 ms (6.27×) | 2.92 s (42.6×) | 296 ms (3.72×) |

</details>

<details>
<summary>Table: against other build systems, 1,005 files</summary>

Median times. In brackets: the other tool's time divided by Sergeant's, so above 1× means
Sergeant was faster.

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **55 ms** | 212 ms (3.96×) | 815 ms (13.4×) | 436 ms (7.88×) | 1.77 s (31.8×) |
| Check, nothing changed | **8 ms** | 23 ms (2.83×) | 201 ms (25.1×) | 230 ms (29.4×) | 92 ms (12.0×) |
| Check after editing a shared file | **41 ms** | 240 ms (5.64×) | 800 ms (19.2×) | 433 ms (11.2×) | 387 ms (9.52×) |
| Check after editing inside a function | **25 ms** | 204 ms (8.09×) | 773 ms (30.9×) | 435 ms (17.4×) | 370 ms (13.8×) |
| Check after editing a leaf file | **31 ms** | 71 ms (2.35×) | 328 ms (10.6×) | 333 ms (10.1×) | 163 ms (5.47×) |
| Check in a fresh checkout, cache shared | **9 ms** | 25 ms (2.69×) | not measured | not measured | 3.09 s (330×) |
| Test, cold | **60 ms** | 59 ms (0.98×) | 579 ms (9.42×) | 332 ms (5.00×) | 2.26 s (37.8×) |
| Test, nothing changed | **7 ms** | 22 ms (2.95×) | 192 ms (26.8×) | 231 ms (30.9×) | 109 ms (13.7×) |
| Test in a fresh checkout, cache shared | **10 ms** | 26 ms (2.69×) | not measured | not measured | 3.52 s (363×) |
| Test after editing a shared file | **40 ms** | 60 ms (1.56×) | 599 ms (15.6×) | 332 ms (8.41×) | 319 ms (10.2×) |
| Test after editing a leaf file | **12 ms** | 34 ms (2.73×) | 297 ms (23.9×) | 277 ms (21.1×) | 157 ms (11.7×) |

</details>

**Against no build system at all.** If you run the formatter, linter, type checker and test
runner yourself, each command invokes its tools again. **Where Sergeant is slower:** Sergeant
beats the direct tools on both Windows cold checks (1.14× on 10,050 files, 1.42× on 1,005
files) and on all cold Bun test runs (2.90× Linux and 3.21× Windows on 10,050 files; 1.03×
Linux and 1.06× Windows on 1,005 files), but trails on Linux cold checks (0.68× on 10,050
files, 302 ms vs 201 ms; 0.69× on 1,005 files, 51 ms vs 35 ms), 1,005-file Windows leaf-edit
checks without the daemon (0.89×, 1.07× with the daemon), and cold Vitest runs (0.89×, where
all 200 test files run in one Vitest process after staging the view). Against Turborepo, Nx,
Moon, and Bazel on the 10-vCPU ARM64 Linux VM, Sergeant wins all 11 scenarios on 10,050 files
and 10 of 11 on 1,005 files (trailing Turborepo by 1 ms on 1,005-file cold tests: 60 ms vs
59 ms, 0.98×). After a shared edit on Vitest (58 of 200 files rerun), single-process Vitest
execution beats plain `vitest run` at 1.83× (4.20 s vs 7.70 s). On warm runs, leaf edits,
function-body edits, and shared-cache checkouts, Sergeant reuses prior results and finishes in
a fraction of the time.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-direct-dark.png">
  <img alt="Sergeant vs direct tools on Linux and Windows (v0.20.0, 10,050 files): Sergeant beats direct tools on every Windows row including cold check (1.14x) and cold test (3.21x), and on every Linux row except cold check (302 ms vs 201 ms)" src="assets/bench-direct.png">
</picture>

<details>
<summary>Tables: against the tools run directly, Linux and Windows</summary>

**Linux, 10 vCPUs (Apple Silicon OrbStack), 10,050 files** (Sergeant 0.20.0)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **302 ms** | 50,252 of 50,252 | 201 ms | 0.68× |
| Check, nothing changed | **26 ms** | 0 of 50,252 | 3.64 s | 139× |
| Check after editing a shared file | **188 ms** | 7,156 of 50,252 | 3.95 s | 21.0× |
| Check after editing inside a function | **93 ms** | 5 of 50,252 | 3.66 s | 40.2× |
| Check after editing a leaf file | **92 ms** | 5 of 50,252 | 3.68 s | 40.4× |
| The same, daemon running | **91 ms** | 5 of 50,252 | 3.69 s | 41.2× |
| Test, cold | **215 ms** | 2,000 of 2,000 | 614 ms | 2.90× |
| Test, nothing changed | **19 ms** | 0 of 2,000 | 662 ms | 35.4× |
| Test after editing a shared file | **190 ms** | 685 of 2,000 | 615 ms | 3.23× |
| Test after editing a leaf file | **59 ms** | 0 of 2,000 | 599 ms | 10.2× |

**Linux, 10 vCPUs (Apple Silicon OrbStack), 1,005 files** (Sergeant 0.20.0)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **51 ms** | 5,027 of 5,027 | 35 ms | 0.69× |
| Check, nothing changed | **8 ms** | 0 of 5,027 | 51 ms | 5.86× |
| Check after editing a shared file | **41 ms** | 691 of 5,027 | 74 ms | 1.87× |
| Check after editing inside a function | **24 ms** | 5 of 5,027 | 50 ms | 2.08× |
| Check after editing a leaf file | **28 ms** | 5 of 5,027 | 49 ms | 1.72× |
| The same, daemon running | **29 ms** | 5 of 5,027 | 49 ms | 1.70× |
| Test, cold | **55 ms** | 200 of 200 | 58 ms | 1.03× |
| Test, nothing changed | **7 ms** | 0 of 200 | 57 ms | 8.40× |
| Test after editing a shared file | **45 ms** | 58 of 200 | 59 ms | 1.33× |
| Test after editing a leaf file | **32 ms** | 0 of 200 | 62 ms | 1.97× |

**Windows, 32 threads, 10,050 files** (Sergeant 0.20.0)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **728 ms** | 50,252 of 50,252 | 843 ms | 1.14× |
| Check, nothing changed | **175 ms** | 0 of 50,252 | 7.82 s | 51.8× |
| Check after editing a shared file | **1.07 s** | 7,156 of 50,252 | 10.61 s | 10.0× |
| Check after editing inside a function | **745 ms** | 5 of 50,252 | 7.66 s | 9.56× |
| Check after editing a leaf file | **706 ms** | 5 of 50,252 | 10.00 s | 13.7× |
| The same, daemon running | **630 ms** | 5 of 50,252 | 6.03 s | 9.75× |
| Test, cold | **636 ms** | 2,000 of 2,000 | 2.12 s | 3.21× |
| Test, nothing changed | **122 ms** | 0 of 2,000 | 1.98 s | 17.0× |
| Test after editing a shared file | **586 ms** | 685 of 2,000 | 2.09 s | 3.62× |
| Test after editing a leaf file | **183 ms** | 0 of 2,000 | 1.90 s | 10.5× |

**Windows, 32 threads, 1,005 files** (Sergeant 0.20.0)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **160 ms** | 5,027 of 5,027 | 229 ms | 1.42× |
| Check, nothing changed | **46 ms** | 0 of 5,027 | 233 ms | 5.36× |
| Check after editing a shared file | **185 ms** | 691 of 5,027 | 282 ms | 1.41× |
| Check after editing inside a function | **332 ms** | 5 of 5,027 | 550 ms | 1.49× |
| Check after editing a leaf file | **1.30 s** | 5 of 5,027 | 1.10 s | 0.89× |
| The same, daemon running | **477 ms** | 5 of 5,027 | 464 ms | 1.07× |
| Test, cold | **282 ms** | 200 of 200 | 298 ms | 1.06× |
| Test, nothing changed | **48 ms** | 0 of 200 | 316 ms | 7.10× |
| Test after editing a shared file | **203 ms** | 58 of 200 | 268 ms | 1.30× |
| Test after editing a leaf file | **80 ms** | 0 of 200 | 261 ms | 3.37× |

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
| Linux, build systems | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-02, Sergeant v0.20.0 at 92d2f1a. Bazel 9.3.2, Moon 2.6.5, Nx 24.0.6, Turborepo 2.11.11. | [rivals.json](docs/benchmarks/rivals.json) |
| Linux, direct tools | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-02, Sergeant v0.20.0 at 92d2f1a. | [results.json](docs/benchmarks/results.json) |
| Windows, direct tools (Bun) | Windows 11, AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, 2026-12-02, Sergeant v0.20.0 at 92d2f1a. | [windows.json](docs/benchmarks/windows.json) |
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
      - uses: Braden1996/sergeant-releases/actions/setup@v0.20.0
      - uses: Braden1996/sergeant-releases/actions/ci@v0.20.0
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
