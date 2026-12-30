# Benchmarks

The [AI SDK benchmark](real-repository.md) supplies the chart in the [README](../../README.md#speed). This page
covers checks on other projects and timings on generated workspaces.

The comparison tables for Linux, macOS and Windows cover **Sergeant 0.35.0**.
The [Apple Silicon report](macos-foreground.md) describes the separate 41-step check against a fresh cache.

## Foreground checks on macOS

Median elapsed time over seven rounds on an Apple M5. The generated workspace had 10,050 files in 250 packages.

| Scenario | Sergeant | Direct tools |
| --- | ---: | ---: |
| Check with an empty cache | 325 ms | 266 ms |
| Unchanged check | 28 ms | 263 ms |
| Edit a shared type | 224 ms | 286 ms |
| Edit a leaf | 73 ms | 292 ms |
| First run of 2,000 tests | 746 ms | 526 ms |
| Repeat unchanged tests | 78 ms | 502 ms |

## AI SDK with Sergeant 0.35.0

On 29 December 2026 we ran four copies of the [Vercel AI SDK](https://github.com/vercel/ai/tree/c8bde5970259d470a37519566329d95ccf1813dc)
on Ubuntu ARM64 in OrbStack on an Apple M5, with ten CPUs available. The copies took turns.
These are medians of two cold rounds and five rounds for each other row.

**The checks differ.** Sergeant ran its full check, including types, lint, formatting and boundaries.
Turborepo 2.11.11 ran type checks alone. The SDK tasks build dependencies first. The tuned tasks
read source directly, either per package or in one root task. Tests used Vitest 4.1.11 on Node 22.23.4
without a sandbox in each copy. All four setups caught a wrong return type and a broken helper.

| Scenario | Sergeant | SDK tasks | Tuned per package | One root task |
| --- | ---: | ---: | ---: | ---: |
| Check, empty cache | 3.09 s | 13.99 s | 10.30 s | 5.07 s |
| Check, unchanged | 82 ms | 79 ms | 71 ms | 75 ms |
| Check, one provider | 139 ms | 712 ms | 726 ms | 5.02 s |
| Check, shared helper body | 133 ms | 12.78 s | 10.31 s | 5.05 s |
| Check, shared type | 1.29 s | 13.29 s | 10.34 s | 5.00 s |
| Test, empty cache | 122.15 s | 102.32 s | 80.56 s | 107.81 s |
| Test, unchanged | 2.34 s | 156 ms | 69 ms | 73 ms |
| Test, one provider | 2.47 s | 2.27 s | 1.73 s | 107.21 s |
| Test, shared helper body | 103.69 s | 106.79 s | 98.43 s | 111.20 s |
| Test, shared type | 103.16 s | 106.12 s | 96.50 s | 111.57 s |

Each copy covered 60 packages. We kept 118 type assertions as TypeScript sources, excluded tests of
unrelated repository tools and omitted the same six incompatible test files in every copy. Sergeant
used source imports, formatted the files and recorded 1,844 existing findings before timing.
Two follow-up traces of unchanged tests showed 809 files reused and one run. Sergeant could not
verify an installed dependency for `global.test.ts`, so it ran that file again. Three individual tests
were skipped. The earlier five-way chart used different hardware, checks and code transformations.
Compare times within a row only.

[AI SDK timing samples](vercel-ai-035.json)

## Does a cached check give the same answer?

In 0.35.0, cached and fresh checks returned the same exit codes and ordered diagnostics in all 41
[macOS replay steps](macos-foreground.md). All 49 workspace and process tests passed on Windows,
macOS and Linux. Each system also passed five save patterns and a four-worktree stress test.

### Earlier checks with and without a daemon

These measurements describe earlier versions. Sergeant 0.35.0 runs each command in the foreground.

On 27 December 2026 we ran `sgt check` across 43 commits from three open source projects. For each project,
we moved through its history, then jumped back and forth five times. At each step we compared two checkouts
that kept their results, one with the daemon and one without, against a third checkout with an empty cache.

| Project | Commits | Revisits | Matches without daemon | Matches with daemon | Results reused per mode |
| --- | ---: | ---: | ---: | ---: | ---: |
| XState | 11 | 5 | 16 of 16 | 16 of 16 | 26,090 |
| Valibot | 16 | 5 | 21 of 21 | 21 of 21 | 114,549 |
| TanStack Query | 16 | 5 | 21 of 21 | 21 of 21 | 108,205 |

All **116 comparisons** matched, including the order of diagnostics and exit codes. The checks reused 248,844
results per mode, or 497,688 across both. The daemons logged all 58 requests and three exits. A process scan
found none still running. See the [commits and per-step counts](windows-replay.json).

We used an optimized Windows x64 build at `573b41b0` and selected one library per project. Every run reported
existing rule violations and exited with code 1. These comparisons test repeatability. We did not run the projects'
own test suites or compare against an independent checker.

The completed replay used a 600-second ceiling per check. The first daemon check took 51 seconds on
XState, 106 seconds on TanStack Query and 47 seconds on Valibot. The fresh checks at the same commits
took 2.7, 16.7 and 14.4 seconds. The daemon indexes installed declarations and prepares a private copy.

We kept three earlier trials separate. One stopped at the 12 GiB system memory reserve. In another,
the XState daemon retired under memory pressure and its replacement completed the remaining checks.
A TanStack Query daemon exceeded 180 seconds on the first check. After cancellation it logged
`wedged=true` and exited. We found no remaining process from that trial. The final run used the same
memory reserve and waited when necessary. The order of projects differed from the earlier release.
We verified the revision sequence within each project and checked all 116 results.

### A change across 27 packages

We repeated this [27-package check](tanstack-types.json) three times on Windows x64 with an optimized build at
`6033aa96`. At [TanStack Query commit cada88a](https://github.com/TanStack/query/tree/cada88ab416ad432d949aea23d43f1476a44e7f5),
we checked 654 files using our own TypeScript settings. We assigned a string to a number in `query-core`. Each time
the cached and fresh runs reported exactly one new error, TS2322 on the edited line. Undoing the edit restored the
original 867 diagnostics in the same order. Of those, 344 were for files outside the selected packages. Every run
exited with code 1. We did not run the project's own build.

| Step | Median elapsed | Diagnostics |
| --- | ---: | ---: |
| New cache | 4.938 s | 867 |
| No change | 0.563 s | 867 |
| Edit shared core | 5.094 s | 868 |
| Same edit with an empty cache | 4.953 s | 868 |
| Undo the edit | 0.891 s | 867 |

Reusing the cache helped on repeat checks and after the undo. **The edit to the shared core took slightly longer
with the cache** in this sample. Three runs are too few to estimate a reliable difference. Each sequence ran
without the daemon inside a 12 GiB Windows job. The largest peak was 1,631 MiB. Only the monitor remained one
second after each command.

### Ubuntu replay

On Ubuntu ARM64 we checked five revisions each of RbxUtil, Tower, XState and TanStack Query.
We compared a warm checkout and a checkout using the daemon with an empty cache at every step.
All [40 comparisons](ubuntu-replay.json) at `8e5adea8` matched on ordered diagnostics and exit codes.
Each retained mode reused 3,986 results. Every check reported existing errors.
We ran offline with two CPUs and 6 GiB of memory. Tower used a fresh offline lockfile.
A separate RbxUtil test attempt stopped on a dynamic import before the daemon received it.
The comparison counts cover checks only. [Earlier check and test timings](ubuntu-replay.csv) used a different revision.

## While files change

We ran [66 cases](stability.json) on Windows, macOS and Ubuntu on 27 December 2026 at `662831e7`.
All 27 lifecycle cases and 39 monorepo cases passed on each system. For the monorepo cases we compared
fresh reads, a disk cache and a daemon before an edit, after it and after undoing it. We also checked for
the expected diagnostics independently. In one case, a package link changed under a linked `node_modules`
directory. All three modes reported a new type error and cleared it when the link was restored.

| System | Idle memory | Idle CPU in cores | Memory change after 3,600 scratch files | Full rescans during churn |
| --- | ---: | ---: | ---: | ---: |
| Windows x64 | 64.24 MiB | 0.000 | +29.71 MiB | 0 |
| macOS arm64 | 24.30 MiB | 0.000 | +3.06 MiB | 0 |
| Ubuntu arm64 | 42.35 MiB | 0.005 | +1.67 MiB | 0 |

These are single samples. Zero means that the sample showed no measurable CPU use.
On Windows the harness tracked 20 checker processes across 39 workspaces. None of those processes
or their daemons were still running after shutdown. On all three systems we stopped a daemon while
an on-save worker held a private copy of a saved file. Shutdown removed the copy and stopped the worker.

We also ran [the save stress test](save-storm.txt) on the same optimized builds. Each of four worktrees
saved a file every 1.5 seconds, for 32 saves in total. In the slow case each check deliberately takes
three seconds. The table shows peak sampled memory across the processes and time to settle after the last save.

| Machine | Check on save off | Check on save on | Slow check |
| --- | ---: | ---: | ---: |
| Windows, Ryzen 9 9950X3D | 816 MiB / 0.1 s | 890 MiB / 0.1 s | 1,550 MiB / 9.2 s |
| macOS, Apple M5 | 279 MiB / 0.1 s | 570 MiB / 0.1 s | 942 MiB / 9.5 s |
| Ubuntu in OrbStack on that Mac, three CPUs and 11 GiB | 399 MiB / 0.1 s | 738 MiB / 0.1 s | 1,989 MiB / 9.6 s |

All six single- and four-worktree commands passed. The checks agreed with fresh results. No new action
directories remained after the runs. Sampling can miss short-lived processes. Windows counts the larger
of working set and private commit for each process. The other systems count resident memory.
Compare settings on the same machine.

Windows was also running other jobs. The slowest single-worktree case took 9.6 seconds to settle.
Earlier Windows candidates took 19.4 and 41.7 seconds under load. The latter missed the 20-second limit.

### What these runs miss

We interrupted named tasks. An app launched in watch mode uses a different process path.
Forcing the daemon itself to quit can also prevent it from removing a temporary directory.
A successful stop request alone does not establish that all processes have exited.

The full development suites passed on each system, including a fresh verification of checks, tests and builds.
A macOS test missed a watch event under load. On Ubuntu one randomized selection test disagreed with a
fresh run. On an earlier Windows build we also saw one difference in a randomized build test.
Repeated runs passed without increasing the time limits. We could not isolate the causes of those differences.

### Deleting a build cache

We deleted 25,000 files in `.sergeant/work` in a small Windows workspace. With `e4d3e62d` the daemon's private
memory went from 68.11 to 75.05 MiB. The next request took 314 ms. With `4349b4a5` it went from 68.12 to
68.06 MiB and the next request took 3 ms. This was one run of each build. The request had no boundary rules
to evaluate. It measured the cost of processing file events.

## Windows under load

On 27 December 2026 we ran seven rounds of the Bun benchmark on Windows x64 with a development build at
`a1fac6a3`, Bun 1.4.4 and 32 jobs. Rust builds and tests ran on the same machine during the experiment.

With no changes to the 10,050 generated files, `sgt check` reused all 50,252 check results and `sgt test` reused all
2,000 test results. After an edit to one leaf file, Sergeant ran five checks in each round with or without the daemon. The
median time was 545 ms without the daemon and 2.19 s with it. The slowest daemon run took 6.87 s.

The load varied. Even the first check with an empty cache on the smaller workspace ranged from 0.39 s to 6.93 s.
We cannot isolate the cost of the daemon from these [samples](windows-load.json). We kept this run separate
from the Windows comparison tables below.

## Method

The harness generates two TypeScript workspaces with 1,005 and 10,050 files. The large one has 250 packages and
2,000 test files. Before it times a tool, the harness makes sure that the tool passes a correct workspace and fails a
broken one. Every tool runs the same type checker and the same tests.

Each time is the median of seven runs. Each ratio compares a tool with Sergeant in the same round. We take the median
of the paired ratios on a logarithmic scale. Above 1× means Sergeant took less time. A cold run starts with an empty
cache. A fresh checkout can use results from another checkout. A dash means we did not run that combination.

Know these points before you compare:

- **The layout suits Sergeant.** The workspaces have clear package boundaries, and every export states its type. In code
  with inferred export types, Sergeant checks more files after an edit.
- **The other build systems keep one result per package.** That is how they work by default. You can configure most of
  them to rerun less.
- **moon does extra work here.** The harness lists every reachable source file as an input for moon. This can add time to
  a run where little changed.
- **Compare tools within one table only.** The Linux and Windows machines are different.

## Where Sergeant is slower

On the 10,050-file Ubuntu workspace, an empty-cache check took 431 ms through Sergeant and 284 ms directly.
A cold type check took 244 ms through Sergeant and 163 ms directly. Sealed tests with an empty cache took
910 ms against 603 ms for unsealed Bun. An unchanged check took 17 ms through Sergeant and 293 ms directly.

In the separate Ubuntu run against build systems, one Turborepo root task beat Sergeant on cold checks
(383 ms against 480 ms), unchanged tests (66 ms against 78 ms) and tests in a fresh checkout (76 ms against 107 ms).
Sergeant was faster for an unchanged check (22 ms against 65 ms) and a shared type edit (258 ms against 354 ms).

On macOS, the direct tools were faster for a cold check and the first test run. Sergeant was faster after a
shared type change and when repeating the tests. See [the timings](#foreground-checks-on-macos).

On the 10,050-file Windows workspace, changing a shared type took 580 ms through Sergeant and 684 ms directly.
A first run across 2,000 Vitest files took 98.44 s through Sergeant and 67.74 s directly.
The unchanged repeat took 417 ms through Sergeant and 51.76 s directly.
After an edit that reached one test, Sergeant took 9.13 s.

**Windows was busy with other work.** CPU use reached 100% during the Vitest run. Unchanged Bun checks
ranged from 81 ms to 188 ms. We kept all seven rounds. The slowest time exceeded 1.5 times the fastest in
14 of 52 Windows Bun series and 39 of 52 Windows Vitest series. That also happened for
4 of 74 Ubuntu direct series, 43 of 216 Ubuntu build system series and 7 of 66 macOS series.
Small differences here may come from background load. These runs cannot establish a change from 0.34.1.

## Linux, against other build systems

<!-- rivals:start -->
| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 480 ms | 3.11 s<br><sub>6.55× [6.28, 6.60]</sub> | 383 ms<br><sub>0.82× [0.69, 0.85]</sub> | 9.72 s<br><sub>20.25× [19.81, 20.98]</sub> | 8.93 s<br><sub>18.61× [18.34, 19.20]</sub> | 7.42 s<br><sub>14.96× [14.87, 15.60]</sub> |
| `check`, nothing changed | 22 ms | 74 ms<br><sub>3.40× [2.57, 4.39]</sub> | 65 ms<br><sub>3.09× [2.47, 3.62]</sub> | 321 ms<br><sub>16.69× [12.74, 17.36]</sub> | 5.85 s<br><sub>307.47× [222.99, 343.05]</sub> | 109 ms<br><sub>5.31× [4.92, 6.60]</sub> |
| `check` after editing a shared file | 105 ms | 3.11 s<br><sub>29.73× [29.12, 31.38]</sub> | 393 ms<br><sub>3.74× [3.72, 3.82]</sub> | 9.86 s<br><sub>97.24× [91.80, 100.65]</sub> | 9.03 s<br><sub>87.88× [83.49, 91.12]</sub> | 4.36 s<br><sub>42.03× [40.91, 46.02]</sub> |
| `check` after editing inside a function of a shared file | 105 ms | 3.05 s<br><sub>29.02× [24.94, 30.35]</sub> | 379 ms<br><sub>3.65× [2.82, 3.96]</sub> | 9.85 s<br><sub>93.67× [79.77, 99.56]</sub> | 8.85 s<br><sub>84.03× [71.17, 90.26]</sub> | 4.42 s<br><sub>41.15× [36.53, 44.76]</sub> |
| `check` after adding a field to a type other files use | 258 ms | 3.11 s<br><sub>11.94× [11.91, 13.30]</sub> | 354 ms<br><sub>1.42× [1.29, 1.49]</sub> | 9.81 s<br><sub>39.16× [36.56, 43.32]</sub> | 9.02 s<br><sub>35.96× [34.19, 39.99]</sub> | 4.38 s<br><sub>18.08× [16.16, 20.04]</sub> |
| `check` after editing a leaf file | 76 ms | 106 ms<br><sub>1.46× [1.35, 1.54]</sub> | 343 ms<br><sub>4.46× [4.15, 5.04]</sub> | 423 ms<br><sub>5.69× [5.02, 6.08]</sub> | 5.76 s<br><sub>72.90× [68.66, 84.99]</sub> | 171 ms<br><sub>2.40× [1.87, 2.88]</sub> |
| `check` in a fresh checkout, cache shared | 34 ms | 96 ms<br><sub>2.71× [2.22, 3.00]</sub> | 69 ms<br><sub>1.96× [1.59, 2.18]</sub> | — | — | 6.22 s<br><sub>168.09× [143.16, 198.03]</sub> |
| `test`, cold | 283 ms | 695 ms<br><sub>2.44× [2.31, 2.65]</sub> | 717 ms<br><sub>2.63× [2.42, 2.65]</sub> | 7.69 s<br><sub>26.71× [26.18, 27.85]</sub> | 7.09 s<br><sub>24.96× [24.28, 26.05]</sub> | 11.58 s<br><sub>40.57× [39.31, 43.01]</sub> |
| `test --sealed`, cold, as CI runs it | 1.01 s | 692 ms<br><sub>0.67× [0.67, 0.70]</sub> | 733 ms<br><sub>0.71× [0.70, 0.73]</sub> | 7.76 s<br><sub>7.59× [7.33, 7.95]</sub> | 7.10 s<br><sub>7.00× [6.74, 7.25]</sub> | 11.50 s<br><sub>11.24× [10.78, 11.83]</sub> |
| `test`, nothing changed | 78 ms | 77 ms<br><sub>0.92× [0.87, 1.01], inconclusive</sub> | 66 ms<br><sub>0.83× [0.74, 0.88]</sub> | 312 ms<br><sub>3.84× [3.38, 4.10]</sub> | 5.92 s<br><sub>73.74× [62.94, 79.99]</sub> | 148 ms<br><sub>1.87× [1.57, 2.64]</sub> |
| `test` in a fresh checkout, cache shared | 107 ms | 95 ms<br><sub>0.89× [0.86, 0.91]</sub> | 76 ms<br><sub>0.67× [0.66, 0.69]</sub> | — | — | 11.47 s<br><sub>102.00× [96.94, 109.41]</sub> |
| `test` after editing a shared file | 215 ms | 717 ms<br><sub>3.41× [3.22, 3.56]</sub> | 721 ms<br><sub>3.51× [3.32, 3.60]</sub> | 8.00 s<br><sub>38.87× [34.80, 40.72]</sub> | 7.89 s<br><sub>37.24× [34.77, 40.00]</sub> | 5.09 s<br><sub>24.25× [21.91, 26.21]</sub> |
| `test --sealed` after editing a shared file | 902 ms | 721 ms<br><sub>0.80× [0.77, 0.81]</sub> | 730 ms<br><sub>0.79× [0.79, 0.83]</sub> | 7.85 s<br><sub>8.71× [8.64, 8.72]</sub> | 7.85 s<br><sub>8.63× [8.60, 8.71]</sub> | 5.03 s<br><sub>5.51× [5.08, 5.68]</sub> |
| `test` after editing a leaf file | 79 ms | 82 ms<br><sub>1.02× [0.93, 1.12], inconclusive</sub> | 719 ms<br><sub>9.18× [8.61, 9.37]</sub> | 417 ms<br><sub>5.41× [4.94, 5.56]</sub> | 6.78 s<br><sub>85.01× [82.01, 88.50]</sub> | 185 ms<br><sub>2.35× [2.28, 3.44]</sub> |
| `test` after editing a producer reached by one test | 89 ms | 89 ms<br><sub>0.94× [0.87, 1.00]</sub> | 713 ms<br><sub>7.93× [7.31, 8.07]</sub> | 422 ms<br><sub>4.72× [4.42, 4.86]</sub> | 6.85 s<br><sub>76.62× [70.99, 78.48]</sub> | 169 ms<br><sub>1.89× [1.82, 2.15]</sub> |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2026-12-29 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `426a7e7f72b1e880f98864c547290f72fb506650`. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Package checks use tsrs 7.1.0-beta.tsrs1 and isolated tests use Bun 1.4.4. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. A dash marks an unmeasured arm. [Method](#method) · [Raw timings](rivals.json)</sub>

<details>
<summary>Detailed Linux timings against other build systems</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-29 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `426a7e7f72b1e880f98864c547290f72fb506650`. Package checks use tsrs 7.1.0-beta.tsrs1 and tests use Bun 1.4.4 with isolation. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. Time ranges span the fastest to slowest observations. Work counts describe the last round. Sergeant counts check results or test files. Each rival counts unit tasks. A dash marks an unmeasured arm._ [Raw timings and tool fingerprints](rivals.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 67 ms<br><sub>61 ms–98 ms, 5,027 of 5,027 redone</sub> | 290 ms<br><sub>4.40× [4.11, 4.52]</sub><br><sub>283 ms–296 ms, 25 of 25 redone</sub> | 62 ms<br><sub>0.97× [0.89, 0.99]</sub><br><sub>60 ms–66 ms, 1 of 1 redone</sub> | 1.11 s<br><sub>16.22× [15.47, 17.60]</sub><br><sub>1.08 s–1.13 s, 25 of 25 redone</sub> | 531 ms<br><sub>7.92× [7.55, 8.45]</sub><br><sub>529 ms–535 ms, 25 of 25 redone</sub> | 1.88 s<br><sub>29.33× [27.39, 31.04]</sub><br><sub>1.85 s–3.55 s, 25 of 25 redone</sub> |
| `check`, nothing changed | 10 ms<br><sub>7 ms–12 ms, 0 of 5,027 redone</sub> | 21 ms<br><sub>2.16× [1.91, 3.08]</sub><br><sub>20 ms–25 ms, 0 of 25 redone</sub> | 20 ms<br><sub>2.21× [1.60, 2.63]</sub><br><sub>18 ms–23 ms, 0 of 1 redone</sub> | 202 ms<br><sub>19.90× [17.46, 28.15]</sub><br><sub>187 ms–212 ms, 0 of 25 redone</sub> | 229 ms<br><sub>22.35× [20.11, 32.02]</sub><br><sub>223 ms–230 ms, 0 of 25 redone</sub> | 74 ms<br><sub>9.64× [6.99, 10.53]</sub><br><sub>72 ms–116 ms, 0 of 25 redone</sub> |
| `check` after editing a shared file | 19 ms<br><sub>17 ms–25 ms, 5 of 5,027 redone</sub> | 299 ms<br><sub>15.19× [14.30, 15.79]</sub><br><sub>288 ms–314 ms, 25 of 25 redone</sub> | 61 ms<br><sub>3.16× [3.01, 3.71]</sub><br><sub>60 ms–72 ms, 1 of 1 redone</sub> | 1.12 s<br><sub>59.14× [53.96, 60.42]</sub><br><sub>1.10 s–1.15 s, 25 of 25 redone</sub> | 532 ms<br><sub>27.77× [25.49, 29.21]</sub><br><sub>523 ms–536 ms, 25 of 25 redone</sub> | 421 ms<br><sub>22.90× [20.12, 26.90]</sub><br><sub>409 ms–546 ms, 25 of 25 redone</sub> |
| `check` after editing inside a function of a shared file | 21 ms<br><sub>18 ms–26 ms, 5 of 5,027 redone</sub> | 300 ms<br><sub>14.57× [12.79, 15.49]</sub><br><sub>298 ms–311 ms, 25 of 25 redone</sub> | 64 ms<br><sub>2.75× [2.54, 3.38]</sub><br><sub>59 ms–65 ms, 1 of 1 redone</sub> | 1.13 s<br><sub>52.95× [47.95, 58.46]</sub><br><sub>1.12 s–1.15 s, 25 of 25 redone</sub> | 532 ms<br><sub>25.35× [22.69, 27.45]</sub><br><sub>522 ms–541 ms, 25 of 25 redone</sub> | 449 ms<br><sub>22.05× [20.17, 23.49]</sub><br><sub>427 ms–529 ms, 25 of 25 redone</sub> |
| `check` after adding a field to a type other files use | 41 ms<br><sub>38 ms–47 ms, 689 of 5,027 redone</sub> | 313 ms<br><sub>7.80× [7.18, 8.11]</sub><br><sub>298 ms–327 ms, 25 of 25 redone</sub> | 62 ms<br><sub>1.49× [1.46, 1.69]</sub><br><sub>60 ms–69 ms, 1 of 1 redone</sub> | 1.18 s<br><sub>29.41× [27.62, 30.42]</sub><br><sub>1.16 s–1.25 s, 25 of 25 redone</sub> | 532 ms<br><sub>13.06× [12.55, 13.91]</sub><br><sub>529 ms–639 ms, 25 of 25 redone</sub> | 457 ms<br><sub>11.52× [10.99, 12.52]</sub><br><sub>437 ms–585 ms, 25 of 25 redone</sub> |
| `check` after editing a leaf file | 25 ms<br><sub>23 ms–32 ms, 5 of 5,027 redone</sub> | 60 ms<br><sub>2.30× [2.22, 2.54]</sub><br><sub>58 ms–64 ms, 1 of 25 redone</sub> | 62 ms<br><sub>2.44× [2.21, 2.60]</sub><br><sub>59 ms–67 ms, 1 of 1 redone</sub> | 317 ms<br><sub>12.59× [10.90, 13.72]</sub><br><sub>304 ms–344 ms, 1 of 25 redone</sub> | 228 ms<br><sub>8.78× [8.17, 9.50]</sub><br><sub>224 ms–326 ms, 1 of 25 redone</sub> | 127 ms<br><sub>5.39× [4.24, 5.84]</sub><br><sub>113 ms–940 ms, 1 of 25 redone</sub> |
| `check` in a fresh checkout, cache shared | 13 ms<br><sub>9 ms–19 ms, 0 of 5,027 redone</sub> | 28 ms<br><sub>2.35× [1.70, 2.49]</sub><br><sub>22 ms–30 ms, 0 of 25 redone</sub> | 20 ms<br><sub>1.72× [1.56, 1.89]</sub><br><sub>19 ms–23 ms, 0 of 1 redone</sub> | — | — | 3.25 s<br><sub>293.23× [240.90, 349.11]</sub><br><sub>3.20 s–4.24 s, 0 of 25 redone</sub> |
| `test`, cold | 88 ms<br><sub>51 ms–150 ms, 200 of 200 redone</sub> | 74 ms<br><sub>1.32× [1.04, 1.34]</sub><br><sub>71 ms–200 ms, 25 of 25 redone</sub> | 85 ms<br><sub>1.07× [1.03, 1.40]</sub><br><sub>77 ms–157 ms, 1 of 1 redone</sub> | 1.40 s<br><sub>12.65× [11.97, 21.75]</sub><br><sub>889 ms–1.79 s, 25 of 25 redone</sub> | 641 ms<br><sub>5.67× [5.12, 8.48]</sub><br><sub>330 ms–766 ms, 25 of 25 redone</sub> | 3.62 s<br><sub>37.98× [33.84, 49.39]</sub><br><sub>2.45 s–5.32 s, 25 of 25 redone</sub> |
| `test --sealed`, cold, as CI runs it | 126 ms<br><sub>119 ms–142 ms, 200 of 200 redone</sub> | 73 ms<br><sub>0.58× [0.55, 0.63]</sub><br><sub>70 ms–89 ms, 25 of 25 redone</sub> | 80 ms<br><sub>0.65× [0.61, 0.70]</sub><br><sub>77 ms–88 ms, 1 of 1 redone</sub> | 896 ms<br><sub>7.05× [6.92, 7.46]</sub><br><sub>886 ms–908 ms, 25 of 25 redone</sub> | 330 ms<br><sub>2.62× [2.52, 2.69]</sub><br><sub>322 ms–331 ms, 25 of 25 redone</sub> | 2.54 s<br><sub>21.11× [20.09, 21.28]</sub><br><sub>2.52 s–3.47 s, 25 of 25 redone</sub> |
| `test`, nothing changed | 14 ms<br><sub>13 ms–17 ms, 0 of 200 redone</sub> | 21 ms<br><sub>1.52× [1.35, 1.66]</sub><br><sub>20 ms–23 ms, 0 of 25 redone</sub> | 20 ms<br><sub>1.40× [1.20, 1.45]</sub><br><sub>18 ms–20 ms, 0 of 1 redone</sub> | 194 ms<br><sub>13.48× [12.32, 15.04]</sub><br><sub>187 ms–202 ms, 0 of 25 redone</sub> | 228 ms<br><sub>15.62× [14.06, 17.80]</sub><br><sub>224 ms–234 ms, 0 of 25 redone</sub> | 88 ms<br><sub>6.43× [5.67, 7.19]</sub><br><sub>75 ms–180 ms, 0 of 25 redone</sub> |
| `test` in a fresh checkout, cache shared | 18 ms<br><sub>15 ms–22 ms, 0 of 200 redone</sub> | 25 ms<br><sub>1.38× [1.21, 1.68]</sub><br><sub>23 ms–31 ms, 0 of 25 redone</sub> | 23 ms<br><sub>1.30× [1.07, 1.45]</sub><br><sub>20 ms–24 ms, 0 of 1 redone</sub> | — | — | 4.13 s<br><sub>225.81× [198.18, 387.19]</sub><br><sub>3.95 s–6.83 s, 0 of 25 redone</sub> |
| `test` after editing a shared file | 31 ms<br><sub>29 ms–34 ms, 58 of 200 redone</sub> | 73 ms<br><sub>2.28× [2.21, 2.46]</sub><br><sub>70 ms–80 ms, 25 of 25 redone</sub> | 77 ms<br><sub>2.48× [2.39, 2.62]</sub><br><sub>76 ms–83 ms, 1 of 1 redone</sub> | 902 ms<br><sub>29.35× [27.33, 29.83]</sub><br><sub>876 ms–914 ms, 25 of 25 redone</sub> | 331 ms<br><sub>10.76× [10.19, 11.02]</sub><br><sub>330 ms–332 ms, 25 of 25 redone</sub> | 361 ms<br><sub>12.25× [10.64, 13.74]</sub><br><sub>299 ms–580 ms, 25 of 25 redone</sub> |
| `test --sealed` after editing a shared file | 92 ms<br><sub>86 ms–95 ms, 168 of 200 redone</sub> | 74 ms<br><sub>0.84× [0.78, 0.90]</sub><br><sub>70 ms–98 ms, 25 of 25 redone</sub> | 79 ms<br><sub>0.88× [0.85, 0.90]</sub><br><sub>76 ms–85 ms, 1 of 1 redone</sub> | 920 ms<br><sub>9.91× [9.80, 10.29]</sub><br><sub>881 ms–937 ms, 25 of 25 redone</sub> | 329 ms<br><sub>3.59× [3.45, 3.76]</sub><br><sub>324 ms–337 ms, 25 of 25 redone</sub> | 368 ms<br><sub>3.89× [3.68, 5.67]</sub><br><sub>323 ms–570 ms, 25 of 25 redone</sub> |
| `test` after editing a leaf file | 13 ms<br><sub>12 ms–20 ms, 0 of 200 redone</sub> | 29 ms<br><sub>2.23× [2.01, 2.31]</sub><br><sub>28 ms–41 ms, 1 of 25 redone</sub> | 81 ms<br><sub>6.22× [5.25, 6.51]</sub><br><sub>78 ms–83 ms, 1 of 1 redone</sub> | 277 ms<br><sub>21.40× [17.89, 22.42]</sub><br><sub>272 ms–284 ms, 1 of 25 redone</sub> | 229 ms<br><sub>17.44× [14.97, 18.09]</sub><br><sub>222 ms–230 ms, 1 of 25 redone</sub> | 108 ms<br><sub>8.34× [7.47, 9.68]</sub><br><sub>94 ms–207 ms, 1 of 25 redone</sub> |
| `test` after editing a producer reached by one test | 21 ms<br><sub>21 ms–24 ms, 1 of 200 redone</sub> | 28 ms<br><sub>1.31× [1.21, 1.34]</sub><br><sub>27 ms–31 ms, 1 of 25 redone</sub> | 80 ms<br><sub>3.73× [3.42, 3.78]</sub><br><sub>77 ms–85 ms, 1 of 1 redone</sub> | 270 ms<br><sub>12.27× [11.71, 13.33]</sub><br><sub>259 ms–311 ms, 1 of 25 redone</sub> | 228 ms<br><sub>10.66× [9.93, 10.90]</sub><br><sub>220 ms–330 ms, 1 of 25 redone</sub> | 100 ms<br><sub>4.79× [4.13, 5.20]</sub><br><sub>94 ms–121 ms, 1 of 25 redone</sub> |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 480 ms<br><sub>451 ms–509 ms, 50,252 of 50,252 redone</sub> | 3.11 s<br><sub>6.55× [6.28, 6.60]</sub><br><sub>2.95 s–3.74 s, 250 of 250 redone</sub> | 383 ms<br><sub>0.82× [0.69, 0.85]</sub><br><sub>332 ms–472 ms, 1 of 1 redone</sub> | 9.72 s<br><sub>20.25× [19.81, 20.98]</sub><br><sub>9.50 s–10.08 s, 250 of 250 redone</sub> | 8.93 s<br><sub>18.61× [18.34, 19.20]</sub><br><sub>8.66 s–9.33 s, 250 of 250 redone</sub> | 7.42 s<br><sub>14.96× [14.87, 15.60]</sub><br><sub>7.07 s–17.86 s, 250 of 250 redone</sub> |
| `check`, nothing changed | 22 ms<br><sub>18 ms–29 ms, 0 of 50,252 redone</sub> | 74 ms<br><sub>3.40× [2.57, 4.39]</sub><br><sub>66 ms–111 ms, 0 of 250 redone</sub> | 65 ms<br><sub>3.09× [2.47, 3.62]</sub><br><sub>63 ms–69 ms, 0 of 1 redone</sub> | 321 ms<br><sub>16.69× [12.74, 17.36]</sub><br><sub>297 ms–370 ms, 0 of 250 redone</sub> | 5.85 s<br><sub>307.47× [222.99, 343.05]</sub><br><sub>5.68 s–8.92 s, 0 of 250 redone</sub> | 109 ms<br><sub>5.31× [4.92, 6.60]</sub><br><sub>101 ms–276 ms, 0 of 250 redone</sub> |
| `check` after editing a shared file | 105 ms<br><sub>95 ms–112 ms, 5 of 50,252 redone</sub> | 3.11 s<br><sub>29.73× [29.12, 31.38]</sub><br><sub>2.97 s–3.46 s, 250 of 250 redone</sub> | 393 ms<br><sub>3.74× [3.72, 3.82]</sub><br><sub>343 ms–418 ms, 1 of 1 redone</sub> | 9.86 s<br><sub>97.24× [91.80, 100.65]</sub><br><sub>9.58 s–10.70 s, 250 of 250 redone</sub> | 9.03 s<br><sub>87.88× [83.49, 91.12]</sub><br><sub>8.70 s–10.12 s, 250 of 250 redone</sub> | 4.36 s<br><sub>42.03× [40.91, 46.02]</sub><br><sub>4.19 s–5.42 s, 250 of 250 redone</sub> |
| `check` after editing inside a function of a shared file | 105 ms<br><sub>96 ms–137 ms, 5 of 50,252 redone</sub> | 3.05 s<br><sub>29.02× [24.94, 30.35]</sub><br><sub>3.00 s–3.37 s, 250 of 250 redone</sub> | 379 ms<br><sub>3.65× [2.82, 3.96]</sub><br><sub>348 ms–444 ms, 1 of 1 redone</sub> | 9.85 s<br><sub>93.67× [79.77, 99.56]</sub><br><sub>9.72 s–10.27 s, 250 of 250 redone</sub> | 8.85 s<br><sub>84.03× [71.17, 90.26]</sub><br><sub>8.79 s–9.23 s, 250 of 250 redone</sub> | 4.42 s<br><sub>41.15× [36.53, 44.76]</sub><br><sub>4.31 s–4.74 s, 250 of 250 redone</sub> |
| `check` after adding a field to a type other files use | 258 ms<br><sub>222 ms–311 ms, 7,133 of 50,252 redone</sub> | 3.11 s<br><sub>11.94× [11.91, 13.30]</sub><br><sub>2.98 s–3.33 s, 250 of 250 redone</sub> | 354 ms<br><sub>1.42× [1.29, 1.49]</sub><br><sub>331 ms–393 ms, 1 of 1 redone</sub> | 9.81 s<br><sub>39.16× [36.56, 43.32]</sub><br><sub>9.68 s–10.37 s, 250 of 250 redone</sub> | 9.02 s<br><sub>35.96× [34.19, 39.99]</sub><br><sub>8.83 s–10.90 s, 250 of 250 redone</sub> | 4.38 s<br><sub>18.08× [16.16, 20.04]</sub><br><sub>4.26 s–5.63 s, 250 of 250 redone</sub> |
| `check` after editing a leaf file | 76 ms<br><sub>68 ms–99 ms, 5 of 50,252 redone</sub> | 106 ms<br><sub>1.46× [1.35, 1.54]</sub><br><sub>103 ms–120 ms, 1 of 250 redone</sub> | 343 ms<br><sub>4.46× [4.15, 5.04]</sub><br><sub>337 ms–381 ms, 1 of 1 redone</sub> | 423 ms<br><sub>5.69× [5.02, 6.08]</sub><br><sub>410 ms–435 ms, 1 of 250 redone</sub> | 5.76 s<br><sub>72.90× [68.66, 84.99]</sub><br><sub>5.53 s–5.81 s, 1 of 250 redone</sub> | 171 ms<br><sub>2.40× [1.87, 2.88]</sub><br><sub>158 ms–307 ms, 1 of 250 redone</sub> |
| `check` in a fresh checkout, cache shared | 34 ms<br><sub>31 ms–45 ms, 0 of 50,252 redone</sub> | 96 ms<br><sub>2.71× [2.22, 3.00]</sub><br><sub>86 ms–731 ms, 0 of 250 redone</sub> | 69 ms<br><sub>1.96× [1.59, 2.18]</sub><br><sub>65 ms–74 ms, 0 of 1 redone</sub> | — | — | 6.22 s<br><sub>168.09× [143.16, 198.03]</sub><br><sub>5.29 s–11.54 s, 0 of 250 redone</sub> |
| `test`, cold | 283 ms<br><sub>260 ms–317 ms, 2,000 of 2,000 redone</sub> | 695 ms<br><sub>2.44× [2.31, 2.65]</sub><br><sub>661 ms–749 ms, 250 of 250 redone</sub> | 717 ms<br><sub>2.63× [2.42, 2.65]</sub><br><sub>701 ms–749 ms, 1 of 1 redone</sub> | 7.69 s<br><sub>26.71× [26.18, 27.85]</sub><br><sub>7.47 s–7.90 s, 250 of 250 redone</sub> | 7.09 s<br><sub>24.96× [24.28, 26.05]</sub><br><sub>6.93 s–7.64 s, 250 of 250 redone</sub> | 11.58 s<br><sub>40.57× [39.31, 43.01]</sub><br><sub>11.24 s–12.13 s, 250 of 250 redone</sub> |
| `test --sealed`, cold, as CI runs it | 1.01 s<br><sub>963 ms–1.19 s, 2,000 of 2,000 redone</sub> | 692 ms<br><sub>0.67× [0.67, 0.70]</sub><br><sub>656 ms–736 ms, 250 of 250 redone</sub> | 733 ms<br><sub>0.71× [0.70, 0.73]</sub><br><sub>695 ms–756 ms, 1 of 1 redone</sub> | 7.76 s<br><sub>7.59× [7.33, 7.95]</sub><br><sub>7.58 s–7.95 s, 250 of 250 redone</sub> | 7.10 s<br><sub>7.00× [6.74, 7.25]</sub><br><sub>6.97 s–7.40 s, 250 of 250 redone</sub> | 11.50 s<br><sub>11.24× [10.78, 11.83]</sub><br><sub>11.05 s–11.78 s, 250 of 250 redone</sub> |
| `test`, nothing changed | 78 ms<br><sub>73 ms–102 ms, 0 of 2,000 redone</sub> | 77 ms<br><sub>0.92× [0.87, 1.01], inconclusive</sub><br><sub>67 ms–129 ms, 0 of 250 redone</sub> | 66 ms<br><sub>0.83× [0.74, 0.88]</sub><br><sub>64 ms–76 ms, 0 of 1 redone</sub> | 312 ms<br><sub>3.84× [3.38, 4.10]</sub><br><sub>298 ms–348 ms, 0 of 250 redone</sub> | 5.92 s<br><sub>73.74× [62.94, 79.99]</sub><br><sub>5.75 s–6.07 s, 0 of 250 redone</sub> | 148 ms<br><sub>1.87× [1.57, 2.64]</sub><br><sub>129 ms–432 ms, 0 of 250 redone</sub> |
| `test` in a fresh checkout, cache shared | 107 ms<br><sub>101 ms–575 ms, 0 of 2,000 redone</sub> | 95 ms<br><sub>0.89× [0.86, 0.91]</sub><br><sub>89 ms–843 ms, 0 of 250 redone</sub> | 76 ms<br><sub>0.67× [0.66, 0.69]</sub><br><sub>69 ms–78 ms, 0 of 1 redone</sub> | — | — | 11.47 s<br><sub>102.00× [96.94, 109.41]</sub><br><sub>10.50 s–11.59 s, 0 of 250 redone</sub> |
| `test` after editing a shared file | 215 ms<br><sub>194 ms–233 ms, 685 of 2,000 redone</sub> | 717 ms<br><sub>3.41× [3.22, 3.56]</sub><br><sub>691 ms–769 ms, 250 of 250 redone</sub> | 721 ms<br><sub>3.51× [3.32, 3.60]</sub><br><sub>699 ms–772 ms, 1 of 1 redone</sub> | 8.00 s<br><sub>38.87× [34.80, 40.72]</sub><br><sub>7.82 s–8.42 s, 250 of 250 redone</sub> | 7.89 s<br><sub>37.24× [34.77, 40.00]</sub><br><sub>7.75 s–8.02 s, 250 of 250 redone</sub> | 5.09 s<br><sub>24.25× [21.91, 26.21]</sub><br><sub>4.90 s–5.89 s, 250 of 250 redone</sub> |
| `test --sealed` after editing a shared file | 902 ms<br><sub>887 ms–927 ms, 1,848 of 2,000 redone</sub> | 721 ms<br><sub>0.80× [0.77, 0.81]</sub><br><sub>687 ms–763 ms, 250 of 250 redone</sub> | 730 ms<br><sub>0.79× [0.79, 0.83]</sub><br><sub>697 ms–768 ms, 1 of 1 redone</sub> | 7.85 s<br><sub>8.71× [8.64, 8.72]</sub><br><sub>7.80 s–7.96 s, 250 of 250 redone</sub> | 7.85 s<br><sub>8.63× [8.60, 8.71]</sub><br><sub>7.73 s–7.93 s, 250 of 250 redone</sub> | 5.03 s<br><sub>5.51× [5.08, 5.68]</sub><br><sub>4.50 s–6.21 s, 250 of 250 redone</sub> |
| `test` after editing a leaf file | 79 ms<br><sub>75 ms–89 ms, 0 of 2,000 redone</sub> | 82 ms<br><sub>1.02× [0.93, 1.12], inconclusive</sub><br><sub>74 ms–123 ms, 1 of 250 redone</sub> | 719 ms<br><sub>9.18× [8.61, 9.37]</sub><br><sub>703 ms–766 ms, 1 of 1 redone</sub> | 417 ms<br><sub>5.41× [4.94, 5.56]</sub><br><sub>404 ms–444 ms, 1 of 250 redone</sub> | 6.78 s<br><sub>85.01× [82.01, 88.50]</sub><br><sub>6.67 s–6.96 s, 1 of 250 redone</sub> | 185 ms<br><sub>2.35× [2.28, 3.44]</sub><br><sub>174 ms–479 ms, 1 of 250 redone</sub> |
| `test` after editing a producer reached by one test | 89 ms<br><sub>87 ms–125 ms, 1 of 2,000 redone</sub> | 89 ms<br><sub>0.94× [0.87, 1.00]</sub><br><sub>76 ms–97 ms, 1 of 250 redone</sub> | 713 ms<br><sub>7.93× [7.31, 8.07]</sub><br><sub>693 ms–751 ms, 1 of 1 redone</sub> | 422 ms<br><sub>4.72× [4.42, 4.86]</sub><br><sub>413 ms–437 ms, 1 of 250 redone</sub> | 6.85 s<br><sub>76.62× [70.99, 78.48]</sub><br><sub>6.70 s–6.90 s, 1 of 250 redone</sub> | 169 ms<br><sub>1.89× [1.82, 2.15]</sub><br><sub>159 ms–221 ms, 1 of 250 redone</sub> |

</details>
<!-- rivals:end -->

## Linux, against the tools run directly

"Directly" means every file, with no build system. Where measured, the `tsgo` columns cover types only.

<!-- benchmarks:start -->
With no edits, Sergeant reused all 50,252 check results in 17 ms, versus 293 ms for the direct pipeline run afresh. Sergeant reused results for all 2,000 test files in 76 ms, while direct Bun ran those files in 592 ms. Times are medians.

| Situation | Sergeant | Work redone | Direct tool and time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| `check`, cold | 431 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS 284 ms | 0.66× [0.59, 0.70] | 434 ms | 1.00× [0.98, 1.05], inconclusive |
| `types` alone, cold | 244 ms | 10,050 of 10,050 | TSRS 163 ms | 0.64× [0.61, 0.80] | 419 ms | 1.76× [1.64, 1.80] |
| `check`, nothing changed | 17 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS 293 ms | 16.97× [11.41, 17.66] | 400 ms | 23.81× [15.52, 24.21] |
| `check` after editing a shared file | 93 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 299 ms | 3.13× [3.09, 3.44] | 818 ms | 8.81× [8.79, 9.13] |
| `check` after editing inside a function of a shared file | 95 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 284 ms | 3.00× [2.88, 3.41] | 562 ms | 6.05× [5.38, 6.09] |
| `check` after adding a field to a type other files use | 227 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS 298 ms | 1.31× [1.26, 1.45] | 841 ms | 4.03× [3.60, 4.17] |
| `check` after editing a leaf file | 70 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 313 ms | 4.56× [4.23, 5.21] | 680 ms | 9.70× [9.42, 10.09] |
| `check` in a fresh checkout, cache shared | 33 ms | 0 of 50,252 | — | — | — | — |
| `test`, cold | 246 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 612 ms | 2.45× [2.43, 2.51] | — | — |
| `test --sealed`, cold, as CI runs it | 910 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 603 ms | 0.66× [0.65, 0.67] | — | — |
| `test`, nothing changed | 76 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 592 ms | 7.78× [7.54, 8.24] | — | — |
| `test` in a fresh checkout, cache shared | 100 ms | 0 of 2,000 | — | — | — | — |
| `test` after editing a shared file | 182 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) 607 ms | 3.33× [3.27, 3.40] | — | — |
| `test --sealed` after editing a shared file | 857 ms | 1,848 of 2,000 | `bun test --isolate` (all 2,000) 601 ms | 0.70× [0.68, 0.72] | — | — |
| `test` after editing a leaf file | 77 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 592 ms | 7.68× [7.61, 7.85] | — | — |
| `test` after editing a producer reached by one test | 89 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) 595 ms | 6.76× [6.62, 6.89] | — | — |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2026-12-29 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `426a7e7f72b1e880f98864c547290f72fb506650`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. [Method](#method) · [Raw timings](results.json)</sub>

<details>
<summary>Detailed Linux timings against the direct tools</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-29 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `426a7e7f72b1e880f98864c547290f72fb506650`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](results.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 63 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 0.62× [0.59, 0.64] | 71 ms | 1.10× [1.06, 1.26] |
| `types` alone, cold | 44 ms | 1,005 of 1,005 | TSRS | 28 ms | 0.63× [0.62, 0.70] | 73 ms | 1.56× [1.53, 1.85] |
| `check`, nothing changed | 7 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 5.78× [5.51, 6.03] | 70 ms | 10.55× [10.00, 11.35] |
| `check` after editing a shared file | 19 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 1.98× [1.76, 2.27] | 111 ms | 5.89× [5.30, 6.19] |
| `check` after editing inside a function of a shared file | 18 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 41 ms | 2.17× [1.82, 2.54] | 88 ms | 5.01× [4.71, 5.36] |
| `check` after adding a field to a type other files use | 38 ms | 689 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 1.11× [1.02, 1.13] | 109 ms | 3.01× [2.84, 3.25] |
| `check` after editing a leaf file | 25 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 1.61× [1.44, 1.65] | 98 ms | 3.96× [3.77, 4.24] |
| `check` in a fresh checkout, cache shared | 10 ms | 0 of 5,027 | — | — | — | — | — |
| `test`, cold | 53 ms | 200 of 200 | `bun test --isolate` (all 200) | 55 ms | 1.05× [1.03, 1.10] | — | — |
| `test --sealed`, cold, as CI runs it | 116 ms | 200 of 200 | `bun test --isolate` (all 200) | 56 ms | 0.48× [0.46, 0.49] | — | — |
| `test`, nothing changed | 12 ms | 0 of 200 | `bun test --isolate` (all 200) | 55 ms | 4.43× [4.37, 4.56] | — | — |
| `test` in a fresh checkout, cache shared | 16 ms | 0 of 200 | — | — | — | — | — |
| `test` after editing a shared file | 29 ms | 58 of 200 | `bun test --isolate` (all 200) | 56 ms | 1.86× [1.80, 1.99] | — | — |
| `test --sealed` after editing a shared file | 80 ms | 168 of 200 | `bun test --isolate` (all 200) | 56 ms | 0.71× [0.68, 0.74] | — | — |
| `test` after editing a leaf file | 12 ms | 0 of 200 | `bun test --isolate` (all 200) | 53 ms | 4.42× [4.21, 4.80] | — | — |
| `test` after editing a producer reached by one test | 21 ms | 1 of 200 | `bun test --isolate` (all 200) | 55 ms | 2.71× [2.51, 2.73] | — | — |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 431 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 284 ms | 0.66× [0.59, 0.70] | 434 ms | 1.00× [0.98, 1.05], inconclusive |
| `types` alone, cold | 244 ms | 10,050 of 10,050 | TSRS | 163 ms | 0.64× [0.61, 0.80] | 419 ms | 1.76× [1.64, 1.80] |
| `check`, nothing changed | 17 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 293 ms | 16.97× [11.41, 17.66] | 400 ms | 23.81× [15.52, 24.21] |
| `check` after editing a shared file | 93 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 299 ms | 3.13× [3.09, 3.44] | 818 ms | 8.81× [8.79, 9.13] |
| `check` after editing inside a function of a shared file | 95 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 284 ms | 3.00× [2.88, 3.41] | 562 ms | 6.05× [5.38, 6.09] |
| `check` after adding a field to a type other files use | 227 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS | 298 ms | 1.31× [1.26, 1.45] | 841 ms | 4.03× [3.60, 4.17] |
| `check` after editing a leaf file | 70 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 313 ms | 4.56× [4.23, 5.21] | 680 ms | 9.70× [9.42, 10.09] |
| `check` in a fresh checkout, cache shared | 33 ms | 0 of 50,252 | — | — | — | — | — |
| `test`, cold | 246 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 612 ms | 2.45× [2.43, 2.51] | — | — |
| `test --sealed`, cold, as CI runs it | 910 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 603 ms | 0.66× [0.65, 0.67] | — | — |
| `test`, nothing changed | 76 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 592 ms | 7.78× [7.54, 8.24] | — | — |
| `test` in a fresh checkout, cache shared | 100 ms | 0 of 2,000 | — | — | — | — | — |
| `test` after editing a shared file | 182 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 607 ms | 3.33× [3.27, 3.40] | — | — |
| `test --sealed` after editing a shared file | 857 ms | 1,848 of 2,000 | `bun test --isolate` (all 2,000) | 601 ms | 0.70× [0.68, 0.72] | — | — |
| `test` after editing a leaf file | 77 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 592 ms | 7.68× [7.61, 7.85] | — | — |
| `test` after editing a producer reached by one test | 89 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 595 ms | 6.76× [6.62, 6.89] | — | — |

</details>
<!-- benchmarks:end -->

## Windows, against the tools run directly

The first tables use Bun. The Vitest tables cover the same edits in a workspace configured for Vitest.

<!-- windows:start -->
_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-29 on AMD Ryzen 9 9950X3D 16-Core Processor (32 available CPUs, MSYS_NT-10.0-26300 3.6.12-7ca9ca52.x86_64, job limit 32), source snapshot `426a7e7f72b1e880f98864c547290f72fb506650`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](windows.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: |
| `check`, cold | 167 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 128 ms | 0.74× [0.72, 0.80] |
| `types` alone, cold | 153 ms | 1,005 of 1,005 | TSRS | 127 ms | 0.80× [0.76, 0.87] |
| `check`, nothing changed | 47 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 121 ms | 2.75× [2.39, 2.79] |
| `check` after editing a shared file | 87 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 123 ms | 1.42× [1.36, 1.47] |
| `check` after editing inside a function of a shared file | 86 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 119 ms | 1.39× [1.33, 1.42] |
| `check` after adding a field to a type other files use | 152 ms | 689 of 5,027 | `typos`, OXC, declarations, TSRS | 123 ms | 0.81× [0.78, 0.83] |
| `check` after editing a leaf file | 119 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 121 ms | 1.02× [0.99, 1.03], inconclusive |
| `check` in a fresh checkout, cache shared | 58 ms | 0 of 5,027 | — | — | — |
| `test`, cold | 264 ms | 200 of 200 | `bun test --isolate` (all 200) | 273 ms | 1.08× [0.97, 1.20], inconclusive |
| `test`, nothing changed | 66 ms | 0 of 200 | `bun test --isolate` (all 200) | 262 ms | 4.06× [3.81, 4.18] |
| `test` in a fresh checkout, cache shared | 73 ms | 0 of 200 | — | — | — |
| `test` after editing a shared file | 193 ms | 58 of 200 | `bun test --isolate` (all 200) | 241 ms | 1.31× [1.18, 1.44] |
| `test` after editing a leaf file | 55 ms | 0 of 200 | `bun test --isolate` (all 200) | 224 ms | 4.02× [3.86, 4.57] |
| `test` after editing a producer reached by one test | 153 ms | 1 of 200 | `bun test --isolate` (all 200) | 281 ms | 1.87× [1.60, 2.36] |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: |
| `check`, cold | 565 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 692 ms | 1.23× [1.17, 1.33] |
| `types` alone, cold | 475 ms | 10,050 of 10,050 | TSRS | 622 ms | 1.31× [1.27, 1.33] |
| `check`, nothing changed | 90 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 815 ms | 9.85× [7.13, 10.23] |
| `check` after editing a shared file | 348 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 733 ms | 2.29× [2.28, 2.60] |
| `check` after editing inside a function of a shared file | 286 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 590 ms | 2.07× [1.95, 2.42] |
| `check` after adding a field to a type other files use | 580 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS | 684 ms | 1.28× [1.03, 1.35] |
| `check` after editing a leaf file | 227 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 674 ms | 2.97× [2.72, 3.27] |
| `check` in a fresh checkout, cache shared | 238 ms | 0 of 50,252 | — | — | — |
| `test`, cold | 783 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 2.47 s | 3.27× [2.96, 3.70] |
| `test`, nothing changed | 215 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 3.01 s | 13.99× [12.16, 14.80] |
| `test` in a fresh checkout, cache shared | 432 ms | 0 of 2,000 | — | — | — |
| `test` after editing a shared file | 1.99 s | 685 of 2,000 | `bun test --isolate` (all 2,000) | 5.10 s | 2.74× [1.98, 3.06] |
| `test` after editing a leaf file | 320 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 3.96 s | 12.88× [9.25, 15.11] |
| `test` after editing a producer reached by one test | 635 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 4.09 s | 6.82× [6.26, 7.41] |
<!-- windows:end -->

### With Vitest

Seven paired rounds on Windows with Vitest 3.2.7. Running Vitest directly runs the whole suite. The single-test
edit changes a producer with one dependent test. Brackets show the 95% bootstrap interval for the paired ratio.

#### 10,051 files in 250 units, 2,000 Vitest files

| Situation | Sergeant | Tests rerun | Direct Vitest | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| `test`, cold | 98.44 s | 2,000 of 2,000 | 67.74 s | 0.69× [0.29, 1.11], inconclusive |
| `test`, nothing changed | 417 ms | 0 of 2,000 | 51.76 s | 149.84× [106.00, 158.23] |
| `test` in a fresh checkout, cache shared | 574 ms | 0 of 2,000 | — | — |
| `test` after editing a shared file | 25.62 s | 685 of 2,000 | 46.60 s | 1.84× [1.74, 1.88] |
| `test` after editing a leaf file | 451 ms | 0 of 2,000 | 58.49 s | 128.12× [98.67, 162.68] |
| `test` after editing a producer reached by one test | 9.13 s | 1 of 2,000 | 107.75 s | 16.38× [6.66, 16.93] |

#### 1,006 files in 25 units, 200 Vitest files

| Situation | Sergeant | Tests rerun | Direct Vitest | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| `test`, cold | 15.77 s | 200 of 200 | 10.01 s | 0.64× [0.58, 0.70] |
| `test`, nothing changed | 654 ms | 0 of 200 | 34.39 s | 46.46× [34.49, 59.74] |
| `test` in a fresh checkout, cache shared | 1.31 s | 0 of 200 | — | — |
| `test` after editing a shared file | 31.85 s | 58 of 200 | 43.03 s | 1.22× [0.68, 2.45], inconclusive |
| `test` after editing a leaf file | 159 ms | 0 of 200 | 13.39 s | 91.02× [58.39, 99.85] |
| `test` after editing a producer reached by one test | 9.11 s | 1 of 200 | 20.16 s | 2.04× [0.59, 2.41], inconclusive |

## Machines and raw timings

Sergeant 0.35.0 at `426a7e7f` ran on 29 December 2026 on an Apple M5. We ran each Ubuntu suite
for generated workspaces in OrbStack with a CPU quota of three. Windows ran the same revision under load.
The later Windows launcher fix changed only the system libraries used to link installed providers.
Compare tools within one run.

| Run | Environment | Data |
| --- | --- | --- |
| Linux, direct tools | Ubuntu 24.04.5 ARM64, OrbStack, 3 jobs | [results.json](results.json) |
| Linux, build systems | Same machine with Bazel 9.3.2, moon 2.6.5, Nx 24.0.6 and Turborepo 2.11.11 | [rivals.json](rivals.json) |
| macOS, direct tools | Apple M5, ARM64, 10 jobs | [macos.json](macos.json) |
| Windows, Bun | Windows 11 x64, Ryzen 9 9950X3D, 32 jobs | [windows.json](windows.json) |
| Windows, Vitest | Same machine, 32 jobs, Vitest 3.2.7 on Node 22.23.4 | [vitest-windows.json](vitest-windows.json) |

These runs used tsrs 7.1.0-beta.tsrs1 and Bun 1.4.4. Linux and macOS also timed tsgo 7.0.0-dev.20260707.2.
The [save stress test](#while-files-change) covers all three systems.

## Update this page

`sgt-bench render`, in the source repository, writes the tables between the markers from the JSON files. The homepage uses
`rivals.json`. The README chart uses the AI SDK measurements in `assets/src/numbers.json`. To redraw those pictures
with the source repository checked out beside this one, run the following commands.

```sh
cd assets
pnpm install --frozen-lockfile
pnpm build ../../sergeant
```
