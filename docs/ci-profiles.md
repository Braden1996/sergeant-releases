# CI profiles

A profile keeps the same verification steps available in a checkout and on a runner.
Define profiles under `ci` in the root `sergeant.jsonc`. For example, this workspace has
an application named `desktop` and a unit named `renderer`.

```json
{
  "ci": {
    "groups": { "launcher": ["desktop", "renderer"] },
    "inputs": { "desktop": ["scripts/package.ts", "assets/icons/**"] },
    "profiles": {
      "quick": {
        "affected": true,
        "steps": [{ "verb": "check" }, { "verb": "test" }]
      },
      "full": {
        "minFreeMiB": 2048,
        "steps": [
          { "verb": "check", "jobs": 1, "childMemoryMiB": 7168 },
          { "verb": "test", "select": { "excludeKind": ["rust", "rust-lib"] } },
          { "verb": "build", "select": { "group": ["launcher"] } }
        ]
      }
    }
  }
}
```

```sh
sgt ci explain --profile quick --since origin/main
sgt ci run --profile quick --since origin/main
sgt ci run --profile full
sgt ci plan --profile full --since origin/main --emit github >> "$GITHUB_OUTPUT"
sgt check --language rust --since origin/main
sgt test --exclude-kind rust,rust-lib
sgt build --group launcher
```

## Selection

Use a revision available in the local clone. A missing revision or merge base is an error.
Sergeant compares the merge base to the working tree, including untracked and removed
files. Use a clean checkout for repeatable results. Profiles with `affected: true` require
a base. Omit the base on other profiles to run the whole profile. For a plan preview,
`--paths-stdin` accepts NUL-terminated workspace paths in place of a Git comparison.
It is unavailable on run and gate.

Groups take unit roots, unique short names or package names. Use letters, digits and
underscores in group names. GitHub output contains one boolean per group, based on
selection before individual step filters. Name shared files with workspace-relative
globs in `ci.inputs`. Unit inputs with a `//` prefix are also workspace-relative.
Profiles may list `ignore` globs for files that do not affect any step in that profile.
Apply this only to reviewed exclusions. A removed or unowned file otherwise widens
selection to the whole workspace. A changed unit selects its consumers through imports,
language edges and declared dependencies. Declare indirect inputs such as code generators
and build scripts explicitly.

Filters accept comma-separated values on the CLI and arrays in a step. Values inside one
filter are alternatives. Different filters must all match. Exclusions win. The available
filters are `--kind`, `--exclude-kind`, `--language`, `--platform` and `--group`.
Platform means the source platform, such as browser or node. It does not select a runner OS.
An empty match skips the step. With selection, positional targets must name units.
Direct `sgt test --since` retains its file-level cache comparison.

## Execution

Steps run in order. A failed step stops the profile. The verbs are `check`, `test`, `build`,
`fmt` (check only), `lint`, `types`, `decl`, `boundaries` and `run`. Give a run step a
`task` such as `desktop:bundle`. Selection gates the task once. It does not append unit
names to the task's arguments. Use explicit tasks for tool-specific arguments.

The disk check inspects the volume containing the checkout before each step. It never
deletes runner software. Each step starts the same Sergeant executable. Command-line
jobs and an explicit `SGT_CHILD_MEMORY_LIMIT` take precedence over step defaults.
Oxlint groups loose files by their nearest TypeScript project. Each project reserves
memory using earlier peaks. A watched memory-limit failure retries the two halves once.
The last run stores stage durations and exit codes in `.sergeant/last-profile.json`.
Use `sgt ci explain --profile full --json` to see these alongside the next plan.

## Tasks and artifacts

In a task argv array, the following first arguments expand before task execution.

| Recipe             | Program and fixed arguments                     |
| ------------------ | ----------------------------------------------- |
| `sgt:cargo-fetch`  | `cargo fetch --locked`                          |
| `sgt:cargo-test`   | `cargo test --locked`                           |
| `sgt:cargo-build`  | `cargo build --locked`                          |
| `sgt:tauri-build`  | `tauri build --ci`                              |
| `sgt:astro-build`  | `astro build`                                   |
| `sgt:astro-check`  | `astro check`                                   |
| `sgt:worker-check` | `wrangler deploy --dry-run`                     |
| `sgt:powershell`   | `pwsh -NoLogo -NoProfile -NonInteractive -File` |

Pin the toolchain in the consuming repository. Arguments stay separate. The recipes do
not install packages. A unit command starts in the unit's own directory.

```sh
sgt ci artifacts dist/app.zip dist/app.dmg > candidate.json
sgt ci artifacts --verify candidate.json dist/app.zip dist/app.dmg
sgt doctor --adoption --json
```

Verification compares the complete named set, sizes and BLAKE3 digests with a trusted
manifest. Keep authorization, signing and promotion in a protected release job. A
profile cannot create a sealed receipt. Continue to use `ci plan --shards N`,
`ci run --shard i/N` and `ci gate` for distributed sealed execution.

The adoption audit examines tracked package scripts and GitHub workflow steps and
flags tasks with outputs but no declared inputs. It returns 1 for findings. Inspect
the locations before changing anything. Shell analysis is heuristic and cannot prove
what a dynamic command or an external action runs.
