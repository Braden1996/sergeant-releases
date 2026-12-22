<p align="center"><img src="assets/banner.png" alt="Sergeant" width="100%"></p>

# Sergeant

Sergeant checks, tests and builds TypeScript, Luau and Rust workspaces. It follows imports
file by file to find the work an edit can affect. One command runs the built-in checks.
Worktrees on the same machine share a cache, so a second checkout can reuse previous results.

**New in v0.29.2**

The Windows build works again. In v0.29.0 and v0.29.1 the program that `sgt providers install`
links crashed at startup. If a linked program crashes, `sgt` now says so. Cold TypeScript checks no longer stall, and a
build output that the cache has dropped is built again.

**Provider installation**

Choose providers in `sergeant.jsonc`, run `sgt providers install` and commit `sergeant.lock`.
Sergeant verifies the SHA-256 of each package and links the selected providers into one executable.
Run `sgt providers install --frozen` on a new machine. The linker needs GNU binutils on Linux,
the Xcode Command Line Tools on macOS, or the Visual Studio C++ Build Tools and Windows SDK on Windows.

For a custom check, use `{ "deps": "fixtures/run.luau" }` in `inputs` to include the files it imports,
or `{ "project": "@example/library" }` for a package and its dependencies. Editing a dependency
invalidates the cached result.

**CI profiles**

Define the steps once in `sergeant.jsonc`. Run the same [CI profile](docs/ci-profiles.md)
locally and on a runner. Use `sgt ci explain --profile full` to see what will run and why.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-headline-dark.png">
  <img alt="After an edit inside a shared function, Sergeant took 224 ms to check 10,050 files. Turborepo took 3.69 s." src="assets/bench-headline.png">
</picture>

<sub>Sergeant v0.29.1 at `e7dde9b` on Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-21. [See all benchmarks](#benchmarks).</sub>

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
version = "0.29.2"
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
| **Maturity** | New (v0.29), one maintainer, small community | Mature, backed by Vercel | Mature, backed by Nx (Nrwl) | Established, smaller team | Mature, backed by Google, large ecosystem |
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

The harness generates two TypeScript workspaces with 1,005 and 10,050 files. Each tool must pass a clean fixture and fail a broken fixture before timing starts. The large workspace has 250 packages and 2,000 tests.

With no edits, Sergeant v0.29.1 checked the large workspace on Linux in 28 ms. Running the tools directly took 206 ms. The Windows results below are from v0.27.2. We have yet to measure v0.29.1 on Windows.

### Where Sergeant is slower

On the large Linux workspace, the direct tools took less time in these cases.

- Cold type check took 227 ms with Sergeant and 130 ms with the direct tools.
- Cold check took 285 ms with Sergeant and 187 ms with the direct tools.

Check after a leaf edit on 10,050 files took 132 ms with Turborepo and 168 ms with Sergeant.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-check-dark.png">
  <img alt="Check times for both workspace sizes on Linux. The horizontal scale is logarithmic." src="assets/bench-check.png">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-test-dark.png">
  <img alt="Test times for Sergeant, Turborepo, Nx, Moon and Bazel on Linux." src="assets/bench-test.png">
</picture>

<details>
<summary>Linux comparisons with four build systems</summary>

<!-- rivals:start -->
#### 10,050 files in 250 units, 2,000 test files

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **354 ms** | 1.82 s (5.12×) | 6.20 s (17.8×) | 4.83 s (14.2×) | 5.90 s (17.4×) |
| Check, nothing changed | **35 ms** | 66 ms (2.15×) | 373 ms (12.4×) | 3.12 s (108×) | 210 ms (5.62×) |
| Check after editing a shared file | **135 ms** | 1.79 s (13.4×) | 6.45 s (49.1×) | 4.67 s (34.8×) | 3.64 s (25.7×) |
| Check after editing inside a function | **224 ms** | 3.69 s (14.3×) | 21.77 s (56.4×) | 12.71 s (40.8×) | 9.94 s (34.3×) |
| Check after editing a leaf file | **168 ms** | 132 ms (0.80×) | 554 ms (3.44×) | 2.97 s (17.7×) | 325 ms (2.05×) |
| Check in a fresh checkout, cache shared | **54 ms** | 125 ms (2.44×) | not measured | not measured | 5.06 s (107×) |
| Test, cold | **356 ms** | 538 ms (1.57×) | 5.77 s (16.2×) | 4.50 s (13.8×) | 14.87 s (51.9×) |
| Test, nothing changed | **71 ms** | 89 ms (1.14×) | 387 ms (5.15×) | 3.22 s (43.9×) | 288 ms (4.04×) |
| Test in a fresh checkout, cache shared | **102 ms** | 471 ms (2.61×) | not measured | not measured | 31.31 s (265×) |
| Test after editing a shared file | **294 ms** | 713 ms (3.25×) | 7.02 s (25.0×) | 5.63 s (21.7×) | 14.54 s (46.4×) |
| Test after editing a leaf file | **54 ms** | 97 ms (1.78×) | 450 ms (8.27×) | 3.47 s (64.7×) | 269 ms (4.95×) |

#### 1,005 files in 25 units, 200 test files

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **48 ms** | 192 ms (4.04×) | 713 ms (15.2×) | 429 ms (9.08×) | 1.74 s (39.1×) |
| Check, nothing changed | **8 ms** | 22 ms (2.60×) | 193 ms (24.1×) | 225 ms (27.4×) | 95 ms (12.2×) |
| Check after editing a shared file | **21 ms** | 194 ms (9.06×) | 776 ms (35.9×) | 427 ms (19.8×) | 327 ms (14.8×) |
| Check after editing inside a function | **21 ms** | 201 ms (10.1×) | 785 ms (38.4×) | 428 ms (20.9×) | 331 ms (17.3×) |
| Check after editing a leaf file | **25 ms** | 65 ms (2.57×) | 304 ms (12.1×) | 329 ms (12.6×) | 151 ms (5.90×) |
| Check in a fresh checkout, cache shared | **7 ms** | 28 ms (3.72×) | not measured | not measured | 3.69 s (506×) |
| Test, cold | **56 ms** | 61 ms (1.08×) | 588 ms (10.7×) | 327 ms (5.92×) | 2.14 s (37.8×) |
| Test, nothing changed | **11 ms** | 23 ms (2.11×) | 215 ms (19.2×) | 225 ms (21.0×) | 108 ms (9.47×) |
| Test in a fresh checkout, cache shared | **13 ms** | 27 ms (2.02×) | not measured | not measured | 4.32 s (329×) |
| Test after editing a shared file | **27 ms** | 58 ms (2.16×) | 633 ms (23.4×) | 334 ms (12.3×) | 308 ms (11.3×) |
| Test after editing a leaf file | **10 ms** | 30 ms (3.00×) | 277 ms (28.4×) | 229 ms (24.4×) | 142 ms (15.2×) |
<!-- rivals:end -->

</details>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-direct-dark.png">
  <img alt="Warm checks on 10,050 files took 28 ms on Linux with v0.29.1 and 147 ms on Windows with v0.27.2." src="assets/bench-direct.png">
</picture>

<details>
<summary>Linux checks and Bun tests against the direct tools</summary>

<!-- benchmarks:start -->
#### 10,050 files in 250 units, 2,000 test files

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **285 ms** | 50,252 of 50,252 | 187 ms | 0.67× | 387 ms | 1.24× |
| Types alone, cold | **227 ms** | 10,050 of 10,050 | 130 ms | 0.57× | 320 ms | 1.42× |
| Check, nothing changed | **28 ms** | 0 of 50,252 | 206 ms | 7.65× | 377 ms | 13.8× |
| Check after editing a shared file | **133 ms** | 5 of 50,252 | 214 ms | 1.61× | 774 ms | 5.86× |
| Check after editing inside a function | **136 ms** | 5 of 50,252 | 209 ms | 1.54× | 516 ms | 3.81× |
| Check after editing a leaf file | **122 ms** | 5 of 50,252 | 192 ms | 1.57× | 568 ms | 4.66× |
| The same, daemon running | **75 ms** | 5 of 50,252 | 195 ms | 2.55× | 593 ms | 7.98× |
| Test, cold | **172 ms** | 2,000 of 2,000 | 1.05 s | 5.25× | — | — |
| Test, nothing changed | **42 ms** | 0 of 2,000 | 646 ms | 15.4× | — | — |
| Test after editing a shared file | **118 ms** | 685 of 2,000 | 637 ms | 5.38× | — | — |
| Test after editing a leaf file | **41 ms** | 0 of 2,000 | 614 ms | 14.9× | — | — |

#### 1,005 files in 25 units, 200 test files

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **49 ms** | 5,027 of 5,027 | 40 ms | 0.80× | 81 ms | 1.56× |
| Types alone, cold | **39 ms** | 1,005 of 1,005 | 30 ms | 0.80× | 80 ms | 2.04× |
| Check, nothing changed | **10 ms** | 0 of 5,027 | 39 ms | 4.16× | 68 ms | 7.68× |
| Check after editing a shared file | **21 ms** | 5 of 5,027 | 39 ms | 1.75× | 111 ms | 5.36× |
| Check after editing inside a function | **22 ms** | 5 of 5,027 | 37 ms | 1.70× | 95 ms | 4.49× |
| Check after editing a leaf file | **27 ms** | 5 of 5,027 | 39 ms | 1.42× | 96 ms | 3.60× |
| The same, daemon running | **14 ms** | 5 of 5,027 | 39 ms | 2.72× | 92 ms | 7.39× |
| Test, cold | **55 ms** | 200 of 200 | 66 ms | 1.17× | — | — |
| Test, nothing changed | **10 ms** | 0 of 200 | 62 ms | 5.86× | — | — |
| Test after editing a shared file | **34 ms** | 58 of 200 | 65 ms | 1.95× | — | — |
| Test after editing a leaf file | **10 ms** | 0 of 200 | 61 ms | 6.02× | — | — |
<!-- benchmarks:end -->

</details>

<details>
<summary>Earlier Windows checks and Bun tests with v0.27.2</summary>

<!-- windows:start -->
#### 10,050 files in 250 units, 2,000 test files

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **881 ms** | 50,252 of 50,252 | 685 ms | 0.76× |
| Types alone, cold | **1.10 s** | 10,050 of 10,050 | 653 ms | 0.59× |
| Check, nothing changed | **147 ms** | 0 of 50,252 | 612 ms | 4.21× |
| Check after editing a shared file | **313 ms** | 5 of 50,252 | 625 ms | 1.98× |
| Check after editing inside a function | **304 ms** | 5 of 50,252 | 583 ms | 1.96× |
| Check after editing a leaf file | **297 ms** | 5 of 50,252 | 626 ms | 2.09× |
| The same, daemon running | **308 ms** | 5 of 50,252 | 621 ms | 2.01× |
| Test, cold | **527 ms** | 2,000 of 2,000 | 1.94 s | 3.63× |
| Test, nothing changed | **147 ms** | 0 of 2,000 | 1.88 s | 12.7× |
| Test after editing a shared file | **438 ms** | 685 of 2,000 | 1.92 s | 4.44× |
| Test after editing a leaf file | **150 ms** | 0 of 2,000 | 1.88 s | 12.6× |

#### 1,005 files in 25 units, 200 test files

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **179 ms** | 5,027 of 5,027 | 198 ms | 1.09× |
| Types alone, cold | **183 ms** | 1,005 of 1,005 | 178 ms | 0.97× |
| Check, nothing changed | **52 ms** | 0 of 5,027 | 181 ms | 3.47× |
| Check after editing a shared file | **86 ms** | 5 of 5,027 | 176 ms | 2.09× |
| Check after editing inside a function | **83 ms** | 5 of 5,027 | 176 ms | 2.12× |
| Check after editing a leaf file | **103 ms** | 5 of 5,027 | 173 ms | 1.67× |
| The same, daemon running | **100 ms** | 5 of 5,027 | 174 ms | 1.75× |
| Test, cold | **211 ms** | 200 of 200 | 234 ms | 1.10× |
| Test, nothing changed | **55 ms** | 0 of 200 | 218 ms | 3.98× |
| Test after editing a shared file | **169 ms** | 58 of 200 | 233 ms | 1.38× |
| Test after editing a leaf file | **55 ms** | 0 of 200 | 221 ms | 4.06× |
<!-- windows:end -->

</details>

<details>
<summary>Earlier Windows tests with v0.27.2 and Vitest 3.2.7</summary>

#### 10,051 files in 250 units, 2,000 Vitest files

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Test, cold | **49.00 s** | 2,000 of 2,000 | 40.77 s | 0.89× |
| Test, nothing changed | **244 ms** | 0 of 2,000 | 56.91 s | 179× |
| Test after editing a shared file | **25.43 s** | 685 of 2,000 | 60.54 s | 2.32× |
| Test after editing a leaf file | **193 ms** | 0 of 2,000 | 43.50 s | 214× |

#### 1,006 files in 25 units, 200 Vitest files

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Test, cold | **5.06 s** | 200 of 200 | 4.75 s | 0.94× |
| Test, nothing changed | **61 ms** | 0 of 200 | 4.77 s | 76.9× |
| Test after editing a shared file | **2.77 s** | 58 of 200 | 5.38 s | 1.86× |
| Test after editing a leaf file | **69 ms** | 0 of 200 | 7.99 s | 111× |

</details>

### Benchmark methodology

Linux runs used the v0.29.1 release launcher at `e7dde9b`. Provider installation ran before timing. Each timed command includes launcher startup. The earlier Windows runs used v0.27.2 at `d94a596`. No macOS timings appear here.

Each row reports the median of six rounds. Each ratio compares the other tool with Sergeant in the same round. The harness takes the median on a logarithmic scale. A ratio above 1 means Sergeant took less time. Compare tools within one run. The machines have different processor counts.

The fixtures use a fixed seed, explicit package boundaries and isolated declarations. This layout suits Sergeant. Cold runs start with an empty cache. A fresh checkout can reuse results from another checkout. The direct checks run spelling, formatting, lint, declarations and type checks on all files. Sergeant also checks import boundaries. The separate `tsgo` columns cover types only. The test runners use `bun test --isolate` or `vitest run`.

Turborepo, Nx, Moon and Bazel run the same tools as cached package tasks. The harness lists all reachable package sources as Moon inputs. This can increase its time for an unchanged workspace or a leaf edit. A missing entry means the harness did not measure that combination.

<details>
<summary>Machines, tool versions and raw samples by platform</summary>

| Run | Environment | Data |
| --- | --- | --- |
| Linux, direct tools | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-21, Sergeant v0.29.1 at `e7dde9b`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4, tsgo 7.0.0-dev.20260707.2 | [results.json](docs/benchmarks/results.json) |
| Linux, build systems | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-21, Sergeant v0.29.1 at `e7dde9b`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4, tsgo 7.0.0-dev.20260707.2, Bazel 9.3.2, Moon 2.6.5, Nx 24.0.6, Turborepo 2.11.11 | [rivals.json](docs/benchmarks/rivals.json) |
| Windows, Bun | AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, Windows 11, 2026-12-19, Sergeant v0.27.2 at `d94a596`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4 | [windows.json](docs/benchmarks/windows.json) |
| Windows, Vitest | AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, Windows 11, 2026-12-19, Sergeant v0.27.2 at `d94a596`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4, Vitest 3.2.7 | [vitest-windows.json](docs/benchmarks/vitest-windows.json) |

</details>

[How to reproduce the benchmarks](docs/benchmarks/README.md)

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
      - uses: Braden1996/sergeant-releases/actions/setup@v0.29.2
      - uses: Braden1996/sergeant-releases/actions/ci@v0.29.2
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
