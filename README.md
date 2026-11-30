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
  <img alt="Checking a 10,050-file TypeScript repo after changing one line inside a shared function: Sergeant 184 ms, reran 4 of 40,201 file checks. Turborepo 21.0 s, Nx 51.1 s, Moon 28.5 s and Bazel 25.1 s, each rerunning all 250 packages." src="assets/bench-headline.png">
</picture>

<sub>**Measured with Sergeant 0.3.0 on a 2-CPU Linux machine, not with the current release.** The
other build systems haven't been re-timed against 0.18.1 yet. On 0.18.1, which runs five
checks per file including spelling, the same edit took 616 ms on a 32-thread Windows machine,
against 5.52 s for running the tools directly. Sergeant is not faster everywhere: see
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

Linux (x86-64 or arm64):

```sh
curl -fsSL https://github.com/Braden1996/sergeant-releases/releases/download/v0.18.1/install.sh | SGT_VERSION=v0.18.1 sh
export PATH="$HOME/.local/bin:$PATH"
sgt --version
```

macOS (Apple silicon or Intel). The v0.18.1 release has no macOS builds yet, so install
v0.18.0, the latest release that has them:

```sh
curl -fsSL https://github.com/Braden1996/sergeant-releases/releases/download/v0.18.0/install.sh | SGT_VERSION=v0.18.0 sh
export PATH="$HOME/.local/bin:$PATH"
sgt --version
```

<details>
<summary>Windows (PowerShell) and pinning with mise</summary>

Windows, x86-64:

```powershell
$env:SGT_VERSION = 'v0.18.1'
irm https://github.com/Braden1996/sergeant-releases/releases/download/v0.18.1/install.ps1 | iex
$env:Path = "$env:LOCALAPPDATA\sergeant\bin;$env:Path"
sgt --version
```

Add the bin directory it prints to your user PATH for future terminals. Both installers
check the archive's SHA-256 before extracting it.

To pin Sergeant with [mise](https://mise.jdx.dev/dev-tools/backends/http.html), add this to
`mise.toml`, then run `mise trust`, `mise install` and `mise exec -- sgt --version`. Keep Bun
and Node if your project uses them. On macOS, set `version = "0.18.0"` until v0.18.1 has
macOS builds.

```toml
[tools]
bun = "1.4.4"
node = "24.14.0"

[tools."http:sgt"]
version = "0.18.1"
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
  has every `*.test.ts` run by Vitest on Node, with that config's `environment`, `setupFiles`,
  plugins and aliases. Sergeant still picks which files run and where the report goes, and
  turns coverage off. The config and every setup file it names are inputs of every test in the
  unit, so editing them reruns the unit's tests and nothing else.
- **Move test by test.** Leave a test on Bun, or rename it to `*.node.test.ts` to run it with
  Vitest on Node. Use Vitest for tests that need it: `vi.mock` hoisted above imports,
  `expectTypeOf`, Node-only modules, or a DOM. For a DOM, add
  `// @vitest-environment happy-dom` (or `jsdom`) to the test file, and set
  `{ "platform": "browser" }` in the unit's `sergeant.jsonc` so the code is typed against the
  DOM.

**Reuse is per test file.** A Vitest file's pass is stored under the files it imports, so an
edit reruns only the test files that can reach it. Bun tests can go finer: when the code they
load sticks to plain declarations, they are kept per declaration, and an edit to a function a
test never calls doesn't rerun it. All of a unit's Vitest tests share one Vitest process, which
keeps each file isolated from the others. You need Vitest 3.1 or newer, installed in the unit.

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
| **Maturity** | New (v0.18), one maintainer, small community | Mature, backed by Vercel | Mature, backed by Nx (Nrwl) | Established, smaller team | Mature, backed by Google, large ecosystem |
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

Two generated TypeScript monorepos (1,005 and 10,050 files), timed on a 2-CPU Linux machine,
which is close to a default CI runner. **The comparison with other build systems was measured
with Sergeant 0.3.0** and has not been re-run on 0.18.1. The Windows numbers further down are
0.18.1. Each build system runs the same tools on the same
files, so the difference is how much work each one decides to redo. The charts use a log
scale: each gridline is ten times the one before.

**Against other build systems.** Sergeant is fastest in most situations, by the widest margin
after edits, because it reruns files instead of whole packages. Turborepo is faster at running
every test from cold, replaying unchanged tests, and starting from a fresh checkout on the
smaller repo.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-check-dark.png">
  <img alt="sgt check against Turborepo, Nx, Moon and Bazel in six situations on two repo sizes. Sergeant is fastest in every check situation." src="assets/bench-check.png">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-test-dark.png">
  <img alt="sgt test against Turborepo, Nx, Moon and Bazel in five situations on two repo sizes. Turborepo is faster on the 1,005-file repo for cold tests, unchanged tests and a fresh checkout. Sergeant is fastest everywhere else." src="assets/bench-test.png">
</picture>

<details>
<summary>Table: against other build systems, 10,050 files</summary>

Median times. In brackets: the other tool's time divided by Sergeant's, so above 1× means
Sergeant was faster.

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **1.01 s** | 21.20 s (20.8×) | 50.45 s (50.1×) | 27.81 s (27.6×) | 33.66 s (33.0×) |
| Check, nothing changed | **126 ms** | 242 ms (1.89×) | 771 ms (6.19×) | 7.58 s (59.7×) | 339 ms (2.65×) |
| Check after editing a shared file | **620 ms** | 22.57 s (36.8×) | 52.99 s (84.5×) | 29.15 s (46.6×) | 26.12 s (42.0×) |
| Check after editing inside a function | **184 ms** | 21.02 s (120×) | 51.13 s (282×) | 28.52 s (156×) | 25.07 s (141×) |
| Check after editing a leaf file | **179 ms** | 378 ms (2.14×) | 1.06 s (6.01×) | 8.02 s (44.9×) | 504 ms (2.86×) |
| Check in a fresh checkout, cache shared | **205 ms** | 510 ms (2.49×) | not measured | not measured | 9.26 s (44.6×) |
| Test, cold | **3.43 s** | 5.02 s (1.46×) | 34.68 s (10.1×) | 18.06 s (5.23×) | 48.43 s (14.0×) |
| Test, nothing changed | **136 ms** | 240 ms (1.79×) | 825 ms (5.84×) | 8.17 s (58.3×) | 545 ms (3.86×) |
| Test in a fresh checkout, cache shared | **261 ms** | 571 ms (2.23×) | not measured | not measured | 48.15 s (183×) |
| Test after editing a shared file | **1.94 s** | 5.61 s (2.93×) | 36.99 s (19.0×) | 18.99 s (9.84×) | 23.29 s (11.6×) |
| Test after editing a leaf file | **146 ms** | 305 ms (2.11×) | 1.14 s (7.36×) | 9.50 s (65.1×) | 706 ms (4.88×) |

</details>

<details>
<summary>Table: against other build systems, 1,005 files</summary>

Median times. In brackets: the other tool's time divided by Sergeant's, so above 1× means
Sergeant was faster.

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **155 ms** | 2.01 s (13.1×) | 4.97 s (32.1×) | 2.26 s (14.9×) | 6.09 s (39.9×) |
| Check, nothing changed | **30 ms** | 67 ms (2.21×) | 474 ms (15.6×) | 446 ms (14.8×) | 243 ms (7.04×) |
| Check after editing a shared file | **113 ms** | 2.23 s (19.3×) | 5.38 s (47.3×) | 2.36 s (21.0×) | 2.63 s (23.5×) |
| Check after editing inside a function | **53 ms** | 1.94 s (38.4×) | 4.97 s (98.5×) | 2.25 s (43.8×) | 2.44 s (48.6×) |
| Check after editing a leaf file | **68 ms** | 191 ms (2.80×) | 721 ms (10.8×) | 545 ms (7.97×) | 370 ms (5.35×) |
| Check in a fresh checkout, cache shared | **39 ms** | 73 ms (1.92×) | not measured | not measured | 4.73 s (125×) |
| Test, cold | **551 ms** | 462 ms (0.82×) | 3.38 s (5.96×) | 1.05 s (1.91×) | 7.61 s (13.8×) |
| Test, nothing changed | **85 ms** | 70 ms (0.78×) | 500 ms (5.80×) | 449 ms (5.31×) | 313 ms (3.59×) |
| Test in a fresh checkout, cache shared | **102 ms** | 75 ms (0.72×) | not measured | not measured | 8.05 s (77.3×) |
| Test after editing a shared file | **293 ms** | 492 ms (1.66×) | 3.40 s (11.4×) | 1.15 s (3.93×) | 1.78 s (6.14×) |
| Test after editing a leaf file | **88 ms** | 106 ms (1.20×) | 670 ms (7.72×) | 450 ms (5.17×) | 425 ms (4.85×) |

</details>

**Against no build system at all.** If you run the formatter, linter, type checker and test
runner yourself, every run does everything. Sergeant wins as soon as anything can be reused.
From cold it does the same work plus its own bookkeeping, so it is slower there: checking
from cold takes 1.1 times as long on Linux and 2.4 times on Windows, and running every test
from cold on 2 CPUs takes 2.7 times as long. On Linux it is also slower to rerun tests after
editing a shared file, and on the 1,005-file repo, where Bun alone finishes in about 130 ms,
the overhead shows more.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-direct-dark.png">
  <img alt="Sergeant against running the tools directly on Linux and Windows. Sergeant is slower checking from cold, and on Linux slower running tests from cold and after a shared edit. It is 3.6 to 51 times faster in every other situation." src="assets/bench-direct.png">
</picture>

<details>
<summary>Tables: against the tools run directly, Linux and Windows</summary>

**Linux, 2 CPUs, 10,050 files**

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **1.01 s** | 40,201 of 40,201 | 929 ms | 0.91× |
| Check, nothing changed | **126 ms** | 0 of 40,201 | 6.54 s | 51.2× |
| Check after editing a shared file | **620 ms** | 7,155 of 40,201 | 6.95 s | 11.2× |
| Check after editing inside a function | **184 ms** | 4 of 40,201 | 6.53 s | 36.1× |
| Check after editing a leaf file | **179 ms** | 4 of 40,201 | 6.47 s | 36.3× |
| The same, daemon running | **186 ms** | 4 of 40,201 | 6.50 s | 35.0× |
| Test, cold | **3.43 s** | 2,000 of 2,000 | 1.25 s | 0.37× |
| Test, nothing changed | **136 ms** | 0 of 2,000 | 1.26 s | 9.38× |
| Test after editing a shared file | **1.94 s** | 685 of 2,000 | 1.64 s | 0.73× |
| Test after editing a leaf file | **146 ms** | 0 of 2,000 | 1.45 s | 9.85× |

**Linux, 2 CPUs, 1,005 files**

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **155 ms** | 4,021 of 4,021 | 167 ms | 1.08× |
| Check, nothing changed | **30 ms** | 0 of 4,021 | 197 ms | 6.40× |
| Check after editing a shared file | **113 ms** | 690 of 4,021 | 274 ms | 2.47× |
| Check after editing inside a function | **53 ms** | 4 of 4,021 | 209 ms | 4.17× |
| Check after editing a leaf file | **68 ms** | 4 of 4,021 | 197 ms | 2.92× |
| The same, daemon running | **67 ms** | 4 of 4,021 | 196 ms | 2.89× |
| Test, cold | **551 ms** | 200 of 200 | 129 ms | 0.24× |
| Test, nothing changed | **85 ms** | 0 of 200 | 136 ms | 1.60× |
| Test after editing a shared file | **293 ms** | 58 of 200 | 133 ms | 0.45× |
| Test after editing a leaf file | **88 ms** | 0 of 200 | 135 ms | 1.52× |

**Windows, 32 threads, 10,050 files** (Sergeant 0.18.1, which also spellchecks every file)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **1.64 s** | 50,252 of 50,252 | 669 ms | 0.42× |
| Check, nothing changed | **635 ms** | 0 of 50,252 | 5.63 s | 9.89× |
| Check after editing a shared file | **1.86 s** | 7,156 of 50,252 | 7.10 s | 3.89× |
| Check after editing inside a function | **616 ms** | 5 of 50,252 | 5.52 s | 8.84× |
| Check after editing a leaf file | **576 ms** | 5 of 50,252 | 5.52 s | 9.50× |
| The same, daemon running | **152 ms** | 5 of 50,252 | 6.28 s | 43.4× |
| Test, cold | **610 ms** | 2,000 of 2,000 | 1.84 s | 2.92× |
| Test, nothing changed | **172 ms** | 0 of 2,000 | 1.70 s | 9.76× |
| Test after editing a shared file | **526 ms** | 685 of 2,000 | 1.87 s | 3.61× |
| Test after editing a leaf file | **196 ms** | 0 of 2,000 | 2.02 s | 11.1× |

**Windows, 32 threads, 1,005 files**

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **211 ms** | 5,027 of 5,027 | 158 ms | 0.74× |
| Check, nothing changed | **89 ms** | 0 of 5,027 | 165 ms | 1.85× |
| Check after editing a shared file | **190 ms** | 691 of 5,027 | 196 ms | 1.04× |
| Check after editing inside a function | **154 ms** | 5 of 5,027 | 226 ms | 1.72× |
| Check after editing a leaf file | **195 ms** | 5 of 5,027 | 298 ms | 1.53× |
| The same, daemon running | **84 ms** | 5 of 5,027 | 275 ms | 3.25× |
| Test, cold | **371 ms** | 200 of 200 | 292 ms | 0.77× |
| Test, nothing changed | **69 ms** | 0 of 200 | 273 ms | 3.85× |
| Test after editing a shared file | **254 ms** | 58 of 200 | 227 ms | 0.96× |
| Test after editing a leaf file | **74 ms** | 0 of 200 | 281 ms | 3.69× |

</details>

**Read these with care.** We wrote the harness, and its fixture suits Sergeant: many small
TypeScript files and cheap checks. Moon's "nothing changed" and leaf-edit times are probably
too slow, because of how the harness has to declare Moon's inputs. The Linux run used
Sergeant 0.3.0. [How the benchmarks are measured](docs/benchmarks/README.md) covers the method and
these caveats, and the raw timings are in [`rivals.json`](docs/benchmarks/rivals.json) and
[`windows.json`](docs/benchmarks/windows.json).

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
      - uses: Braden1996/sergeant-releases/actions/setup@v0.18.1
      - uses: Braden1996/sergeant-releases/actions/ci@v0.18.1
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
