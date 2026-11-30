# How the benchmarks are measured

The charts and tables in the [README](../../README.md#benchmarks) come from the two runs in this
folder. Every number in them is read from these files by
[`assets/data.mjs`](../../assets/data.mjs); none is typed by hand.

| File | What it holds |
| --- | --- |
| [`rivals.json`](rivals.json) | Linux, 2 CPUs (AMD EPYC 9V45, Azure), 2026-11-21, Sergeant 0.3.0 (`176b920`). Sergeant, the tools run directly, Turborepo 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. |
| [`windows.json`](windows.json) | Windows 11 Pro 25H2, AMD Ryzen 9 9950X3D (16 cores, 32 threads), 2026-11-30, Sergeant 0.18.1 (`fc3af39`). Sergeant and the tools run directly; the other build systems were not timed on Windows. |

## The workspaces

The harness (`sgt-bench`, in Sergeant's source repository) generates two TypeScript
monorepos from a fixed seed: 1,005 files in 25 packages with 200 test files, and 10,050
files in 250 packages with 2,000 test files. Packages import each other, so some files are
"shared" (most packages reach them) and some are "leaves" (nothing imports them).

## What each arm runs

- **Sergeant** runs `sgt check` (format, lint, declarations and type checks on every file)
  or `sgt test`.
- **Tools run directly** run the same OXC formatter and linter, the same declaration
  emit, and `tsrs` (7.1.0-beta.tsrs1) resuming from its own incremental build info for
  checks, and `bun test --isolate` (Bun 1.4.4) over every test file for tests. This is the
  "no build system" baseline: every run does all the work.
- **Turborepo, Nx, Moon and Bazel** each get one cached `check` task and one cached `test`
  task per package, set up the way each tool's documentation describes, with every
  package's dependencies declared. Each task runs the same tools on that package's files.
  The "fresh checkout" rows give Turborepo and Bazel a cache directory outside the checkout.
  The harness has no fresh-checkout arm for Nx or Moon, so those cells say "not measured".

## Situations

| Situation | What happens before the timed run |
| --- | --- |
| Cold | Every cache is deleted. |
| Nothing changed | The same command ran just before. |
| Editing a shared file | A file most packages import changes. |
| Editing inside a function | Only the body of a function in that shared file changes, so nothing it exports changes. |
| Editing a leaf file | A file nothing imports changes. |
| The same, daemon running | As above, with Sergeant's background daemon already watching the workspace. |
| Fresh checkout, cache shared | A new clone, with only the cache another checkout filled. |

## How the numbers are summarised

Each situation runs 6 times (6 cold rounds as well), with the arms in a different order each
round. A table cell is the median time. A ratio divides the other arm's time by Sergeant's
time **in the same round** and takes the median of those on a log scale, so above 1× means
Sergeant took less time. Before any timing, every arm must pass on a clean workspace and
fail on a broken one, so no arm can look fast by skipping work.

## Things to keep in mind

- **We wrote this harness, and the fixture is TypeScript.** It plays to what Sergeant does
  best: many small files, cheap per-file checks, and edits that don't change a file's
  exported types. A repo with a few large packages, slow builds, or non-TypeScript work
  will see different numbers.
- **Moon's "nothing changed" and leaf-edit times are probably pessimistic.** Moon hashes a
  task's own inputs, not what its dependencies read, so the harness lists the sources of
  every package a task can reach as that task's inputs. On 250 packages that means hashing
  far more files per task than a hand-tuned Moon setup might. Treat those two rows as an
  upper bound.
- **The Linux run is Sergeant 0.3.0.** It was measured at `176b920`, well before 0.18.1, and the
  other build systems have not been re-timed since. The
  Windows run is 0.18.1, which also runs a spellcheck on every file, so its check counts are
  higher.
- **Two CPUs is small.** It is close to a default CI runner. More cores help the tools that
  run many packages in parallel, which the Windows run (32 threads, no other build
  systems) does not show.
- **None of the build systems used a remote cache, remote execution, or a paid service.**
