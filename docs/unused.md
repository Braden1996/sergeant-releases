# Finding unused code

Run `sgt unused` from a Sergeant workspace. Start with an inventory, check a library,
and inspect the path from an entry point to each name in a file.

```sh
sgt unused --coverage
sgt unused --entries
sgt unused --graph-only
sgt unused libraries/orders
sgt explain unused libraries/orders/src/index.ts
sgt unused --watch
```

Use `--graph-only` on a fast CI runner without a native toolchain. It still checks the
whole source graph and enabled manifest rules against the current files. It skips
code generation, native compilation and rust-analyzer. Generate any missing sources first.
Run `sgt check` on a full runner with the unused check enabled to include
compiler diagnostics.

A target limits where findings appear. Consumers in the rest of the workspace still count.
An unreachable file gets one file finding in place of a finding for every declaration.
If an export is still used locally, keep the declaration and its effects. If a public
API has external consumers, register its entry point before reviewing results.

Keep shared test helpers in a `testing/`, `tests/` or `__tests__/` directory inside
the package. An export there or in a package rooted at `fixtures/` can serve tests
alone, even with `--production`.
Sergeant still reports unreachable modules and exports that no test or other
caller uses. Importing a production module from a helper still counts as test use.

## Choosing entry points

Run `sgt unused --entries [package]` to list the effective roots and their roles.
An entry matched by `unused.entries` shows the configuration file that declared
it (`configuredIn` in JSON). A star keeps every export of a module. A named symbol keeps just that framework
callback. A module entry keeps initialization. Uncertain roots preserve code the
analyzer cannot resolve.

By default, adapters infer roots from manifests and runtime conventions. To own
the production list in one package, put this in its `sergeant.jsonc`.

```jsonc
{
  "unused": {
    "autoEntries": false,
    "entries": ["src/start.ts", "src/worker.ts"]
  }
}
```

This disables inferred production roots for that package. Test roots, explicit
task inputs, service entries, workspace configuration and library API protection
still apply. Set `entryExports` to `internal` only for a closed workspace.
Leave `autoEntries` enabled and add just the special entries for custom loaders
when the package already has correct manifest or framework roots.

## Previewing and applying a cleanup

```sh
sgt unused --preview 'libraries/orders/src/checkout.ts#placeOrder'
sgt unused --preview runtimes/shop/src/old-worker.ts
sgt unused --fix --dry-run libraries/orders
sgt unused --fix libraries/orders
```

A preview shows the additional findings after cutting a file or symbol from the
graph. It follows dependencies through other units and cycles. A helper with
another live caller stays live. For an already unused item, the first pass
temporarily treats it as live to reveal what it alone could reach. This is a
read-only model. It does not rewrite callers or guarantee that removal compiles.

The fixer removes only the `export` keyword from named functions, async functions
and single-name constants in internal JS and TS modules. Each binding must still
be used locally and another export must remain. The fixer skips ambiguous imports,
multi-binding statements and overloads. It refuses uncertain graphs. Dry runs
list files and names without editing. Apply mode checks the original content,
replaces each changed file atomically and reruns the unused check. Review the
diff and run type checks. No declarations, initializers, files, Rust code or
dependencies are deleted.

## Resolved Rust references

Install the rust-analyzer and rust-src components for the workspace toolchain
with `rustup component add rust-analyzer rust-src`. In an internal Rust package,
set the following options in its `sergeant.jsonc`.

```jsonc
{
  "unused": {
    "entryExports": "internal",
    "rules": { "rustSymbols": "warn" }
  }
}
```

Run `sgt unused` or preview a named item with
`sgt unused --preview 'packages/orders/src/lib.rs#Order::submit'`.
Sergeant runs one rust-analyzer LSIF index per requested Cargo workspace and
resolves references by definition. It follows calls across files and crates,
including inherent methods with the same spelling. A reference from a test
or outside the candidate set keeps the item live. Recursion alone does not.
A use of a local trait keeps its method implementations together. Implementations
of foreign traits stay live because dispatch can be implicit.

Use this option on a trusted checkout. Indexing can invoke Cargo. It can be
expensive and depends on the active toolchain, features and target. The check
skips definitions outside the index and conservatively treats annotated or
generated declarations as external callers. It cannot prove the absence of
consumers on other targets or in other repositories. Missing tooling or a
failed index is an error. Like compiler diagnostics, these findings come from
the current checkout even with `--since`. The source-only `publicItems` rule
remains a separate, cheaper name-count heuristic.

## Adopting the check in CI

For a pull request, fetch enough history for a merge base and run the following command.

```sh
sgt unused --since origin/main --json --limit 0
```

Sergeant compares findings by file, rule and name with a source snapshot of the merge
base. Removing the final caller can introduce a finding in an untouched file. The base
revision's build scripts never run. Compiler diagnostics for Rust describe the current
checkout and are always included. JSON output is one record per line with a final
summary. Static findings carry an `identity` that also identifies them in the baseline.
Errors fail the check. Warnings alone do not.

To include the check in `sgt check`, its CI shards and `sgt allow`, add an `unused`
section to the root `sergeant.jsonc`. Standalone use needs no opt-in.

```jsonc
{
  "unused": {
    "enabled": true,
    "entryExports": "public",
    "entries": ["runtimes/shop/src/jobs/**"],
    "ignore": ["**/generated/**"],
    "rules": {
      "dependencies": "warn",
      "declarations": "warn",
      "subsystems": "warn"
    }
  }
}
```

Root globs are workspace relative. Unit globs are relative to that unit and add to
the root globs. Rule levels are `off`, `warn` and `error`. A unit can set
`enabled: false` to silence its unused findings while preserving its consumers.
An ignored file is treated as a build entry. This protects declarations referenced
by generated code. An exception suppresses one rule by exact name in its scope.
Use a unit exception to limit it to that unit.

```jsonc
{
  "unused": {
    "entryExports": "internal",
    "exceptions": [
      { "rule": "unused/dependency", "name": "example-cli", "reason": "Called by the deployment runner" }
    ]
  }
}
```

By default, library entry exports are public. `internal` asks for evidence of use
within this workspace. `auto` applies that policy to private units. Explicit
`entries` always retain the whole exported surface of each matched module.
A package exposing compiled output under a different path may need its source
entries listed here.

To adopt an existing backlog, run `sgt allow --reason "Track existing findings during migration"`
and review the diff. This records eligible findings from **all** configured checks.
A replacement export with a different name needs its own allowance. `sgt fix` tightens
stale allowances. Run `sgt unused --production` separately to promote test-only and
development-only warnings to errors. Disabled rules stay disabled.

| Rule settings                            | Default | What to inspect                                                                                                |
| ---------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------- |
| `files`, `exports`, `types`, `reexports` | error   | Unreachable modules and unused names in reachable modules                                                      |
| `dependencies`                           | warn    | Production package dependencies and declared Luau workspace dependencies without a reachable import            |
| `units`                                  | warn    | Closed units with orphan files and no live non-test module                                                     |
| `testOnly`, `devOnly`                    | warn    | Exports reached only through tests, stories or other development roots                                         |
| `declarations`                           | off     | Unused top-level declarations in modules with analyzable effects                                               |
| `members`                                | off     | Private TS enum members and Luau returned table fields. Luau fields use `exports` until configured separately. |
| `subsystems`                             | off     | Connected groups of unreachable modules, including cycles                                                      |
| `rustSymbols`                            | off     | Resolved Rust public functions, inherent methods, traits and implementations in internal crates                |
| `publicItems`, `features`                | off     | Optional Rust source and manifest audits                                                                       |

## Coverage and limitations

- **TypeScript and JavaScript** use the build graph's import resolution and symbol
  facts. Named imports, aliases, re-exports, types, namespaces and side effects
  are tracked separately. Named reads follow star re-exports, even through cycles.
  An escaped namespace can retain an entire surface. Executable statements keep
  the local declarations and bindings they reference. Types referenced in the
  return annotations of live functions stay exported for downstream declaration
  emission. Inferred and generated types still need a typecheck after cleanup.
- **Frameworks** contribute roots through enabled adapters. Sources include
  package entries and scripts, service and task settings, HTML module scripts,
  Wrangler settings, Next.js routes, Expo, Electron, Vite, Rsbuild, WXT, Tauri,
  AWS, Pulumi, Vitest, Playwright and Storybook conventions. Astro script
  imports keep their targets. Templates do not receive per-symbol diagnostics.
  The dependency check counts CSS, SCSS and Less `@import` package references.
  It skips units whose framework consumes packages outside the graph, such as
  Astro apps. Add explicit entries for custom loaders or conventions.
- **Luau and Lua** follow literal requires and statically accessed returned
  table fields. Dynamic table access retains the table. WoW adds files named in
  TOC and XML manifests. Check global callbacks and registration by string manually.
- **Rust** uses the existing all-target Cargo/Clippy invocation for dead code,
  unused imports, variables, macros, assignments and unused crate dependencies
  when emitted. Compiler findings retain the existing error policy. They depend
  on the current platform, features and lint settings. Normal linting still
  applies in units excluded from the unused check. Enable `dependencies` explicitly
  to audit non-optional Cargo dependencies by identifier. `features` looks for empty,
  unreferenced features. Set `publicItems` at the root and use `internal` in a crate
  to find top-level public functions whose name occurs only once in workspace Rust
  source. These are review candidates. Macros, generated code, renames and external
  consumers can change the answer.

`--coverage` lists provider capabilities, graph file counts, uncertain counts and
sources of uncertainty. It does not run Cargo. `sgt explain unused FILE` provides
one witness chain for each reachable graph symbol. For a reachable unresolvable
dynamic import, glob or incomplete parse, Sergeant protects the owning unit and
its declared workspace dependencies. List any other dynamic targets in `entries`.
The check cannot infer every runtime convention or reflection target.

## Cost and verification

Adapters supply root patterns, implicit dependencies and audit candidates via
`Integration.usage`. The linker assigns dense IDs to module loads, declarations and
exports. A worklist propagates entry categories through edges. Each category crosses
each edge at most once per pass. Re-marking from roots handles the loss of the last
incoming edge to a cycle. Newly reachable opaque loaders can require another pass.

The daemon and watch session reuse content-keyed symbols. A separate cache key
covers the linked topology and root categories. Literal-only edits can reuse marks.
Changing a reference can invalidate them even if the imports stay identical.
Linking and reporting still visit the workspace. Source positions and severity
are applied after propagation. Full predecessor chains are kept only for explanations.

Run a reproducible CLI smoke benchmark with an installed `sgt` or set `SGT` to
the binary. Set `KNIP` to an installed Knip executable to include a comparison.

```sh
SGT=.sergeant/work/cargo/debug/sgt node packages/tools/sgt_bench/scripts/unused.effect.mjs 10000
```

The script creates a temporary application with groups of 100 leaf modules.
It times a fresh process with a new cache, a warm repeat, a body edit and removal
of the last consumer. Both tools must report the orphaned leaf. Times include
startup. Compare repeated runs on an idle machine using the same build profile.
