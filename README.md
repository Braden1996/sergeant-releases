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

<sub>Measured on 4 Linux vCPUs with each tool’s cache warm. Sergeant is not faster everywhere: see
[Benchmarks](#benchmarks) for every situation, including the ones it loses.</sub>

**Contents:** [What a build system does](#what-a-build-system-does) ·
[Quick start](#quick-start) · [A monorepo at a glance](#a-monorepo-at-a-glance) ·
[How it compares](#how-it-compares) · [Benchmarks](#benchmarks) ·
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
curl -fsSL https://github.com/Braden1996/sergeant-releases/releases/download/v0.18.2/install.sh | SGT_VERSION=v0.18.2 sh
export PATH="$HOME/.local/bin:$PATH"
sgt --version
```

<details>
<summary>Windows (PowerShell) and pinning with mise</summary>

Windows, x86-64:

```powershell
$env:SGT_VERSION = 'v0.18.2'
irm https://github.com/Braden1996/sergeant-releases/releases/download/v0.18.2/install.ps1 | iex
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
version = "0.18.2"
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

Start a new workspace with two libraries, where `orders` imports `shared`. In an existing
repo, run `sgt init` instead: it writes `sergeant.jsonc` from the workspaces you already have.

```console
$ sgt new library shared
ok: made libraries/shared, code other units import
$ sgt new library orders
ok: made libraries/orders, code other units import
$ sgt add shared --to orders
ok: added @demo/shared workspace:* to libraries/orders
```

`sgt check` runs every static check, and `sgt test` runs every test file:

```console
$ sgt check
ok: fmt, lint, decl, types and boundaries on 19 files
$ sgt test
ok: test on 3 files, 3 run and 0 already passed
```

Run it again and nothing has changed, so every result is replayed:

```console
$ sgt test
ok: test on 3 files, 0 run and 3 already passed
```

Now edit `libraries/orders/src/orders.ts`. Only the one test that imports it runs:

```console
$ sgt test
ok: test on 3 files, 1 run and 2 already passed
```

When you want to know why something did or didn't rerun, `sgt explain` lists everything a
result's key is made from. Add `--since main` to see which of those inputs changed:

```console
$ sgt explain test libraries/orders/src/orders.test.ts
test libraries/orders/src/orders.test.ts
key     a9bd26eda079
result  kept, with 0 problem(s), from a run of 96 ms
made from
  …
  runner            bun 1.4.4                            the program that runs it, by its version
  …
  path              libraries/orders/src/orders.test.ts
  reach             70145d291977                         the declarations it can run, in the files listed below
  …
  packages          750601827c4a                         the installed packages those files import, as the lockfile has them
  …
files
  libraries/orders/src/orders.test.ts  a49dc0b92b44
  libraries/orders/src/orders.ts       c8e174d588dd
  libraries/shared/src/shared.ts       9802d560ff6f
```

Checks catch structural mistakes too. If `runtimes/api` declares `@demo/shared` but never
imports it, `sgt check` fails and names the fix:

```console
$ sgt check
runtimes/api/package.json:9:5 boundaries/unused declares `@demo/shared`, which no file in `runtimes/api` imports. Run `sgt remove @demo/shared --from runtimes/api`
1 problem in 1 file
```

Other commands you'll use early on: `sgt build`, `sgt fmt` and `sgt fix` to apply fixes,
`sgt graph units` to see what Sergeant found, and `sgt doctor` to find missing tools and
mismatched dependencies (`sgt doctor --fix` repairs what it can).

## A monorepo at a glance

This is what the quick start above leaves behind, plus a Bun service. Sergeant calls each
package a **unit**: a **library** is code other units import, and a **runtime** is
something that runs, like a server or a web app.

```text
.
├── sergeant.jsonc          where the units are, which plugins run
├── pnpm-workspace.yaml     package manager workspace, kept in step by `sgt install`
├── pnpm-lock.yaml
├── mise.toml               tool versions (optional)
├── libraries/
│   ├── shared/
│   │   ├── package.json    name, dependencies, exports
│   │   ├── tsconfig.json
│   │   └── src/
│   │       ├── shared.ts
│   │       └── shared.test.ts
│   └── orders/
│       ├── package.json    depends on "@demo/shared": "workspace:*"
│       └── src/…
└── runtimes/
    └── api/
        ├── package.json
        ├── sergeant.jsonc  optional: kind, extra inputs, tasks for this unit
        └── src/main.ts
```

The root `sergeant.jsonc` says where units live. Every folder a glob matches is a unit:

```jsonc
{
  "$schema": "./.sergeant/schema.json",
  "plugins": ["ts", "bun", "oxlint"],
  "workspace": {
    "libraries": ["libraries/*"],
    "runtimes": ["runtimes/*"],
  },
}
```

A unit needs no Sergeant config of its own. Its `package.json` (or `Cargo.toml`, or
`woof.toml`) is enough. Add a `sergeant.jsonc` beside it only to say something Sergeant can't
work out, such as its kind:

```jsonc
{ "kind": "bun:service" }
```

Commit your source, manifests and lockfiles. `.sergeant/` is rebuilt by Sergeant, so add it
to `.gitignore`. The [language playbooks](docs/languages.md) give the full set of root files
for TypeScript with Bun, Luau, Rust, Astro, and mixed workspaces.

## How it compares

The short version: Sergeant reruns the least work after an edit and has the most checks built
in. The others are older, have far larger communities, and some do things Sergeant doesn't do
at all, such as remote execution or a hosted dashboard. Links go to each tool's own
documentation.

| | Sergeant | [Turborepo](https://turborepo.dev) | [Nx](https://nx.dev) | [Moon](https://moonrepo.dev) | [Bazel](https://bazel.build) |
| --- | --- | --- | --- | --- | --- |
| **What reruns after an edit** | Only the checks and tests that reach the changed file through imports | Every task in the changed package and its dependents ([docs](https://turborepo.dev/docs/crafting-your-repository/caching)) | Every task in the changed project and its dependents ([docs](https://nx.dev/docs/concepts/how-caching-works)) | Every task in the changed project and its dependents | Every action whose declared inputs changed, as fine as your `BUILD` files are |
| **What you write to set it up** | One `sergeant.jsonc`; checks and tests are found for you | `turbo.json` tasks that wrap `package.json` scripts | `nx.json`, plus project config or inference plugins | `.moon/workspace.yml` and a `moon.yml` per project | A `BUILD` file for every target, with rules per language |
| **Built-in checks** | Format, lint, types, declarations, dependency rules and spelling; secrets, Actions and Markdown linting through plugins | Runs your scripts | Runs your scripts and plugin executors | Runs your scripts | Runs your rules |
| **Languages** | TypeScript and JavaScript (Bun, Node, Vitest, Vite, Astro, WXT and more), Rust, Luau | JavaScript and TypeScript workspaces | JavaScript and TypeScript first, others through plugins | Many, through toolchain plugins | Any, through rules |
| **Shared cache between machines** | Any plain HTTP store such as `bazel-remote`, or the GitHub Actions cache with no server ([docs](#ci)) | Vercel's free cache, or any server that implements its open API ([docs](https://turborepo.dev/docs/core-concepts/remote-caching)) | Nx Cloud, or your own server from its OpenAPI spec ([docs](https://nx.dev/docs/kb/self-hosted-caching)) | Bazel Remote API or HTTP, such as `bazel-remote` ([docs](https://moonrepo.dev/docs/guides/remote-cache)) | HTTP or gRPC remote cache ([docs](https://bazel.build/remote/caching)) |
| **Spreading work over machines** | `sgt ci` splits tests across CI jobs by past timings | Not built in | Workers on Nx Cloud plans ([docs](https://nx.dev/docs/features/ci-features/distribute-task-execution)) | `moon ci --job --job-total` ([docs](https://moonrepo.dev/docs/guides/ci)) | Remote execution ([docs](https://bazel.build/docs/sandboxing)) |
| **Sandboxed runs** | On Linux: namespaces and Landlock, on by default in CI. Not on macOS or Windows | No | Nx Cloud add-on ([docs](https://nx.dev/docs/features/ci-features/sandboxing)) | No | Yes, by default on Linux and macOS ([docs](https://bazel.build/docs/sandboxing)) |
| **"Why did this rerun?"** | `sgt explain --since main`, input by input | `--dry` and `--summarize` list hashes and inputs ([docs](https://turborepo.dev/docs/reference/run)) | Task hash details ([docs](https://nx.dev/docs/concepts/how-caching-works)) | `moon query hash-diff` ([docs](https://moonrepo.dev/docs/commands/query/hash-diff)) | `--explain` and execution logs ([docs](https://bazel.build/docs/user-manual)) |
| **Coding agents** | `sgt mcp` serves every command as an MCP tool | Agent skill, `AGENTS.md` guidance, `turbo docs` ([docs](https://turborepo.dev/docs/guides/ai)) | MCP server, mostly for Nx Cloud and docs ([docs](https://nx.dev/docs/reference/nx-mcp)) | `moon mcp` ([docs](https://moonrepo.dev/docs/commands/mcp)) | Not built in |
| **Dependency rules** | Built into `sgt check`: layers and unused dependencies | `turbo boundaries`, experimental ([docs](https://turborepo.dev/docs/reference/boundaries)) | ESLint or Oxlint rule, or Conformance ([docs](https://nx.dev/docs/features/enforce-module-boundaries)) | Tag and layer constraints ([docs](https://moonrepo.dev/docs/config/workspace#constraints)) | Target `visibility` ([docs](https://bazel.build/concepts/visibility)) |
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
| Check, cold | **1.36 s** | 3.51 s (2.49×) | 11.30 s (8.51×) | 7.48 s (5.46×) | 7.79 s (5.61×) |
| Check, nothing changed | **89 ms** | 65 ms (0.67×) | 356 ms (3.69×) | 3.34 s (37.3×) | 129 ms (1.40×) |
| Check after editing a shared file | **1.29 s** | 3.71 s (2.89×) | 11.46 s (8.92×) | 8.03 s (6.02×) | 5.46 s (3.91×) |
| Check after editing inside a function | **116 ms** | 3.44 s (28.0×) | 11.23 s (92.4×) | 7.86 s (64.4×) | 4.29 s (37.1×) |
| Check after editing a leaf file | **116 ms** | 123 ms (1.07×) | 515 ms (4.39×) | 3.80 s (33.4×) | 198 ms (1.80×) |
| Check in a fresh checkout, cache shared | **118 ms** | 86 ms (0.74×) | not measured | not measured | 4.82 s (39.9×) |
| Test, cold | **544 ms** | 792 ms (1.48×) | 8.44 s (15.6×) | 5.60 s (9.66×) | 12.30 s (23.6×) |
| Test, nothing changed | **69 ms** | 81 ms (1.08×) | 363 ms (4.81×) | 3.69 s (52.3×) | 151 ms (2.16×) |
| Test in a fresh checkout, cache shared | **124 ms** | 150 ms (1.21×) | not measured | not measured | 11.98 s (93.2×) |
| Test after editing a shared file | **434 ms** | 891 ms (2.25×) | 9.00 s (20.4×) | 6.10 s (14.8×) | 6.18 s (12.8×) |
| Test after editing a leaf file | **72 ms** | 116 ms (1.48×) | 466 ms (6.66×) | 4.59 s (60.1×) | 262 ms (2.89×) |

</details>

<details>
<summary>Table: against other build systems, 1,005 files</summary>

Median times. In brackets: the other tool's time divided by Sergeant's, so above 1× means
Sergeant was faster.

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Check, cold | **129 ms** | 404 ms (3.05×) | 1.36 s (10.9×) | 691 ms (5.41×) | 2.42 s (18.2×) |
| Check, nothing changed | **22 ms** | 27 ms (1.17×) | 248 ms (11.5×) | 329 ms (14.3×) | 105 ms (4.74×) |
| Check after editing a shared file | **108 ms** | 404 ms (3.78×) | 1.32 s (12.2×) | 688 ms (6.56×) | 605 ms (5.36×) |
| Check after editing inside a function | **26 ms** | 339 ms (13.0×) | 1.23 s (46.1×) | 581 ms (21.1×) | 499 ms (18.5×) |
| Check after editing a leaf file | **33 ms** | 76 ms (2.31×) | 339 ms (10.4×) | 332 ms (9.92×) | 159 ms (5.15×) |
| Check in a fresh checkout, cache shared | **23 ms** | 27 ms (1.14×) | not measured | not measured | 3.10 s (131×) |
| Test, cold | **164 ms** | 81 ms (0.48×) | 938 ms (5.71×) | 333 ms (2.01×) | 2.87 s (17.3×) |
| Test, nothing changed | **11 ms** | 24 ms (2.07×) | 217 ms (20.1×) | 229 ms (20.1×) | 120 ms (10.1×) |
| Test in a fresh checkout, cache shared | **15 ms** | 27 ms (1.76×) | not measured | not measured | 4.00 s (266×) |
| Test after editing a shared file | **118 ms** | 76 ms (0.63×) | 896 ms (7.67×) | 333 ms (2.81×) | 375 ms (3.12×) |
| Test after editing a leaf file | **11 ms** | 36 ms (3.04×) | 333 ms (29.1×) | 330 ms (28.6×) | 162 ms (12.9×) |

</details>

**Against no build system at all.** If you run the formatter, linter, type checker and test
runner yourself, each command invokes its tools again. Sergeant can reuse results when their inputs match.
Cold runs include the work of filling the cache. The tables show the cost of cold runs and
what each tool reruns after an edit.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/bench-direct-dark.png">
  <img alt="Sergeant and the direct tools on Linux and Windows, comparing cold, unchanged, and edited runs" src="assets/bench-direct.png">
</picture>

<details>
<summary>Tables: against the tools run directly, Linux and Windows</summary>

**Linux VM, 4 vCPUs, 10,050 files**

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **1.14 s** | 50,252 of 50,252 | 242 ms | 0.23× |
| Check, nothing changed | **101 ms** | 0 of 50,252 | 4.37 s | 42.5× |
| Check after editing a shared file | **991 ms** | 7,156 of 50,252 | 4.40 s | 4.41× |
| Check after editing inside a function | **125 ms** | 5 of 50,252 | 4.24 s | 34.2× |
| Check after editing a leaf file | **114 ms** | 5 of 50,252 | 4.07 s | 37.0× |
| The same, daemon running | **60 ms** | 5 of 50,252 | 3.86 s | 63.0× |
| Test, cold | **328 ms** | 2,000 of 2,000 | 716 ms | 2.19× |
| Test, nothing changed | **53 ms** | 0 of 2,000 | 659 ms | 13.1× |
| Test after editing a shared file | **265 ms** | 685 of 2,000 | 667 ms | 2.49× |
| Test after editing a leaf file | **53 ms** | 0 of 2,000 | 718 ms | 13.6× |

**Linux VM, 4 vCPUs, 1,005 files**

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **154 ms** | 5,027 of 5,027 | 55 ms | 0.36× |
| Check, nothing changed | **21 ms** | 0 of 5,027 | 60 ms | 2.87× |
| Check after editing a shared file | **95 ms** | 691 of 5,027 | 78 ms | 0.81× |
| Check after editing inside a function | **27 ms** | 5 of 5,027 | 69 ms | 2.54× |
| Check after editing a leaf file | **33 ms** | 5 of 5,027 | 59 ms | 1.86× |
| The same, daemon running | **14 ms** | 5 of 5,027 | 56 ms | 4.00× |
| Test, cold | **169 ms** | 200 of 200 | 65 ms | 0.38× |
| Test, nothing changed | **10 ms** | 0 of 200 | 64 ms | 6.53× |
| Test after editing a shared file | **112 ms** | 58 of 200 | 62 ms | 0.55× |
| Test after editing a leaf file | **10 ms** | 0 of 200 | 63 ms | 6.10× |

**Windows, 32 threads, 10,050 files** (Sergeant 0.18.2)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **3.75 s** | 50,252 of 50,252 | 1.51 s | 0.37× |
| Check, nothing changed | **1.55 s** | 0 of 50,252 | 17.57 s | 10.2× |
| Check after editing a shared file | **3.17 s** | 7,156 of 50,252 | 13.28 s | 5.12× |
| Check after editing inside a function | **758 ms** | 5 of 50,252 | 8.65 s | 11.4× |
| Check after editing a leaf file | **653 ms** | 5 of 50,252 | 7.49 s | 10.8× |
| The same, daemon running | **139 ms** | 5 of 50,252 | 7.80 s | 56.8× |
| Test, cold | **648 ms** | 2,000 of 2,000 | 2.12 s | 3.31× |
| Test, nothing changed | **183 ms** | 0 of 2,000 | 2.37 s | 11.4× |
| Test after editing a shared file | **538 ms** | 685 of 2,000 | 2.01 s | 3.63× |
| Test after editing a leaf file | **173 ms** | 0 of 2,000 | 2.00 s | 11.5× |

**Windows, 32 threads, 1,005 files** (Sergeant 0.18.2)

| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| Check, cold | **1.63 s** | 5,027 of 5,027 | 681 ms | 0.36× |
| Check, nothing changed | **423 ms** | 0 of 5,027 | 751 ms | 1.78× |
| Check after editing a shared file | **1.44 s** | 691 of 5,027 | 1.43 s | 0.82× |
| Check after editing inside a function | **521 ms** | 5 of 5,027 | 553 ms | 1.35× |
| Check after editing a leaf file | **445 ms** | 5 of 5,027 | 570 ms | 1.25× |
| The same, daemon running | **356 ms** | 5 of 5,027 | 427 ms | 1.46× |
| Test, cold | **2.78 s** | 200 of 200 | 1.77 s | 0.64× |
| Test, nothing changed | **1.00 s** | 0 of 200 | 2.07 s | 2.06× |
| Test after editing a shared file | **1.68 s** | 58 of 200 | 2.11 s | 1.37× |
| Test after editing a leaf file | **282 ms** | 0 of 200 | 1.05 s | 4.08× |

</details>

**Read these with care.** We wrote the harness, and its fixture suits Sergeant: many small
TypeScript files and cheap checks. Moon's "nothing changed" and leaf-edit times are probably
too slow, because of how the harness has to declare Moon's inputs. The Linux comparison was measured 2026-11-30 at `2c5dbc1`. [How the benchmarks are measured](docs/benchmarks/README.md) covers the method and
these caveats, and the raw timings are in [`rivals.json`](docs/benchmarks/rivals.json),
[`results.json`](docs/benchmarks/results.json), and [`windows.json`](docs/benchmarks/windows.json).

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
      - uses: Braden1996/sergeant-releases/actions/setup@v0.18.2
      - uses: Braden1996/sergeant-releases/actions/ci@v0.18.2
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
