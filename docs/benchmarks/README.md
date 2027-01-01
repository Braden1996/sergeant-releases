# Benchmarks

The [AI SDK benchmark](real-repository.md) supplies the chart in the [README](../../README.md#speed). This page
covers checks on other projects and timings on generated workspaces.

The comparison tables for Linux, macOS and Windows cover **Sergeant 0.36.0**.
The [Apple Silicon report](macos-foreground.md) describes the separate 41-step check against a fresh cache.

## Foreground checks on macOS

Median elapsed time over seven rounds on an Apple M5. The generated workspace had 10,050 files in 250 packages.

| Scenario | Sergeant | Direct tools |
| --- | ---: | ---: |
| Check with an empty cache | 331 ms | 279 ms |
| Unchanged check | 28 ms | 266 ms |
| Edit a shared type | 230 ms | 288 ms |
| Edit a leaf | 72 ms | 279 ms |
| First run of 2,000 tests | 749 ms | 525 ms |
| Repeat unchanged tests | 82 ms | 501 ms |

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

In 0.36.0, cached and fresh results agreed at all 84 steps of the Windows replay. Each of four
configurations ran 21 steps, including edits, a deliberate type error and a rollback. Windows,
macOS and Ubuntu each passed 39 monorepo cases, 10 process lifecycle cases, five save patterns
and a four-worktree stress test.

For the earlier 0.35.0 release, exit codes and ordered diagnostics matched across all 41
[macOS replay steps](macos-foreground.md).

### Earlier checks with and without a daemon

These measurements describe earlier versions. Sergeant 0.36.0 runs each command in the foreground.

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

On 10,050 files, a cold check on Ubuntu took 432 ms against 288 ms directly. Running
sealed tests with an empty cache took 888 ms against 615 ms for unsealed Bun.
An unchanged check took 16 ms against 294 ms directly.

On macOS, the direct tools were faster for a cold check and the first test run. Sergeant was faster
after a shared type edit and on unchanged tests. See [the timings](#foreground-checks-on-macos).

On Windows the first run of 2,000 Vitest files took 67.43 s against 44.51 s directly.
The unchanged repeat took 347 ms against 44.99 s directly.
After an edit that reached one test, Sergeant took 1.92 s.

**Variation across rounds.** We kept all seven rounds. The slowest round took over 1.5 times as long as
the fastest in 4 of 52 Windows Bun series, 5 of 52 Windows Vitest series,
2 of 74 Ubuntu direct series, 29 of 216 Ubuntu build system series and 9 of 66 macOS series.
Other workloads can affect these timings. Compare tools in the same run and treat small differences with caution.

## Linux, against other build systems

<!-- rivals:start -->
| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 512 ms | 3.05 s<br><sub>5.96× [5.83, 6.50]</sub> | 388 ms<br><sub>0.77× [0.73, 0.83]</sub> | 9.67 s<br><sub>18.61× [18.55, 20.84]</sub> | 7.53 s<br><sub>14.58× [14.47, 16.16]</sub> | 7.52 s<br><sub>14.78× [13.99, 16.42]</sub> |
| `check`, nothing changed | 21 ms | 71 ms<br><sub>3.43× [2.89, 3.90]</sub> | 61 ms<br><sub>2.90× [2.32, 3.70]</sub> | 305 ms<br><sub>13.77× [12.59, 18.15]</sub> | 3.98 s<br><sub>188.60× [158.50, 231.42]</sub> | 110 ms<br><sub>5.45× [4.64, 6.69]</sub> |
| `check` after editing a shared file | 103 ms | 3.12 s<br><sub>29.90× [27.94, 30.50]</sub> | 393 ms<br><sub>3.56× [3.29, 4.01]</sub> | 9.90 s<br><sub>95.71× [85.96, 97.20]</sub> | 7.62 s<br><sub>73.92× [67.23, 74.10]</sub> | 4.58 s<br><sub>43.30× [39.83, 45.04]</sub> |
| `check` after editing inside a function of a shared file | 104 ms | 3.04 s<br><sub>29.21× [26.66, 31.33]</sub> | 405 ms<br><sub>3.97× [3.42, 4.15]</sub> | 9.72 s<br><sub>93.03× [83.44, 101.01]</sub> | 7.43 s<br><sub>71.07× [63.68, 77.14]</sub> | 4.43 s<br><sub>42.37× [40.80, 47.04]</sub> |
| `check` after adding a field to a type other files use | 216 ms | 3.03 s<br><sub>13.98× [12.35, 14.43]</sub> | 383 ms<br><sub>1.72× [1.45, 1.83]</sub> | 9.64 s<br><sub>44.33× [37.81, 46.94]</sub> | 7.40 s<br><sub>33.83× [29.43, 35.36]</sub> | 4.47 s<br><sub>20.61× [19.09, 20.91]</sub> |
| `check` after editing a leaf file | 71 ms | 105 ms<br><sub>1.49× [1.48, 1.53]</sub> | 375 ms<br><sub>5.20× [4.63, 5.64]</sub> | 418 ms<br><sub>5.89× [5.54, 6.00]</sub> | 3.98 s<br><sub>55.96× [51.47, 57.69]</sub> | 162 ms<br><sub>2.31× [2.20, 2.84]</sub> |
| `check` in a fresh checkout, cache shared | 35 ms | 92 ms<br><sub>2.59× [2.12, 2.92]</sub> | 72 ms<br><sub>1.96× [1.66, 11.51]</sub> | — | — | 5.14 s<br><sub>152.35× [123.90, 159.56]</sub> |
| `test`, cold | 278 ms | 670 ms<br><sub>2.40× [2.18, 2.46]</sub> | 691 ms<br><sub>2.43× [2.37, 2.55]</sub> | 7.30 s<br><sub>25.95× [23.41, 27.10]</sub> | 5.36 s<br><sub>19.27× [17.86, 19.32]</sub> | 11.69 s<br><sub>40.81× [38.57, 42.43]</sub> |
| `test --sealed`, cold, as CI runs it | 959 ms | 670 ms<br><sub>0.71× [0.68, 0.71]</sub> | 722 ms<br><sub>0.75× [0.73, 0.76]</sub> | 7.50 s<br><sub>7.77× [7.72, 8.02]</sub> | 5.40 s<br><sub>5.61× [5.60, 5.70]</sub> | 11.90 s<br><sub>12.26× [12.21, 12.53]</sub> |
| `test`, nothing changed | 73 ms | 68 ms<br><sub>0.95× [0.88, 1.08], inconclusive</sub> | 63 ms<br><sub>0.86× [0.79, 0.88]</sub> | 311 ms<br><sub>4.27× [3.73, 4.57]</sub> | 4.05 s<br><sub>54.77× [51.03, 55.09]</sub> | 149 ms<br><sub>2.00× [1.77, 2.98]</sub> |
| `test` in a fresh checkout, cache shared | 104 ms | 106 ms<br><sub>1.02× [0.91, 1.14], inconclusive</sub> | 74 ms<br><sub>0.71× [0.68, 0.73]</sub> | — | — | 11.31 s<br><sub>108.16× [100.50, 112.77]</sub> |
| `test` after editing a shared file | 214 ms | 708 ms<br><sub>3.42× [3.30, 3.70]</sub> | 733 ms<br><sub>3.53× [3.34, 3.60]</sub> | 8.03 s<br><sub>38.03× [36.23, 39.22]</sub> | 6.30 s<br><sub>30.03× [28.23, 31.54]</sub> | 5.79 s<br><sub>26.78× [26.36, 29.54]</sub> |
| `test --sealed` after editing a shared file | 929 ms | 710 ms<br><sub>0.76× [0.75, 0.78]</sub> | 722 ms<br><sub>0.79× [0.73, 0.80]</sub> | 7.94 s<br><sub>8.55× [8.46, 8.61]</sub> | 6.22 s<br><sub>6.75× [6.46, 6.83]</sub> | 5.43 s<br><sub>5.80× [5.63, 6.16]</sub> |
| `test` after editing a leaf file | 81 ms | 84 ms<br><sub>0.97× [0.94, 1.08], inconclusive</sub> | 709 ms<br><sub>8.71× [8.10, 8.95]</sub> | 427 ms<br><sub>5.15× [4.74, 5.38]</sub> | 4.81 s<br><sub>58.95× [55.07, 60.02]</sub> | 192 ms<br><sub>2.28× [2.19, 3.40]</sub> |
| `test` after editing a producer reached by one test | 95 ms | 84 ms<br><sub>0.88× [0.76, 0.92]</sub> | 707 ms<br><sub>7.42× [6.95, 7.88]</sub> | 431 ms<br><sub>4.41× [4.00, 4.80]</sub> | 4.90 s<br><sub>50.57× [47.88, 54.78]</sub> | 194 ms<br><sub>1.93× [1.79, 2.32]</sub> |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2027-01-01 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `4a59bdd57906db48caaa3b3d14d1c57504743f50`. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Package checks use tsrs 7.1.0-beta.tsrs1 and isolated tests use Bun 1.4.4. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. A dash marks an unmeasured arm. [Method](#method) · [Raw timings](rivals.json)</sub>

<details>
<summary>Detailed Linux timings against other build systems</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2027-01-01 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `4a59bdd57906db48caaa3b3d14d1c57504743f50`. Package checks use tsrs 7.1.0-beta.tsrs1 and tests use Bun 1.4.4 with isolation. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. Time ranges span the fastest to slowest observations. Work counts describe the last round. Sergeant counts check results or test files. Each rival counts unit tasks. A dash marks an unmeasured arm._ [Raw timings and tool fingerprints](rivals.json)

### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 65 ms<br><sub>60 ms–95 ms, 5,027 of 5,027 redone</sub> | 289 ms<br><sub>4.42× [4.13, 4.59]</sub><br><sub>274 ms–296 ms, 25 of 25 redone</sub> | 63 ms<br><sub>0.99× [0.88, 1.05], inconclusive</sub><br><sub>60 ms–67 ms, 1 of 1 redone</sub> | 1.09 s<br><sub>16.79× [15.04, 18.12]</sub><br><sub>1.08 s–1.13 s, 25 of 25 redone</sub> | 532 ms<br><sub>8.23× [7.41, 8.84]</sub><br><sub>524 ms–536 ms, 25 of 25 redone</sub> | 1.93 s<br><sub>29.80× [28.19, 32.38]</sub><br><sub>1.79 s–3.53 s, 25 of 25 redone</sub> |
| `check`, nothing changed | 7 ms<br><sub>7 ms–12 ms, 0 of 5,027 redone</sub> | 21 ms<br><sub>2.94× [2.14, 3.23]</sub><br><sub>19 ms–24 ms, 0 of 25 redone</sub> | 20 ms<br><sub>2.80× [2.04, 3.18]</sub><br><sub>18 ms–22 ms, 0 of 1 redone</sub> | 194 ms<br><sub>27.85× [20.34, 29.68]</sub><br><sub>188 ms–241 ms, 0 of 25 redone</sub> | 228 ms<br><sub>33.11× [24.58, 33.47]</sub><br><sub>219 ms–230 ms, 0 of 25 redone</sub> | 77 ms<br><sub>10.82× [10.35, 11.52]</sub><br><sub>72 ms–129 ms, 0 of 25 redone</sub> |
| `check` after editing a shared file | 19 ms<br><sub>17 ms–24 ms, 5 of 5,027 redone</sub> | 300 ms<br><sub>15.21× [13.60, 17.45]</sub><br><sub>292 ms–325 ms, 25 of 25 redone</sub> | 61 ms<br><sub>3.12× [2.63, 3.46]</sub><br><sub>57 ms–68 ms, 1 of 1 redone</sub> | 1.15 s<br><sub>57.39× [50.01, 63.63]</sub><br><sub>1.11 s–1.19 s, 25 of 25 redone</sub> | 530 ms<br><sub>26.91× [22.78, 30.09]</sub><br><sub>523 ms–533 ms, 25 of 25 redone</sub> | 450 ms<br><sub>23.03× [20.52, 24.52]</sub><br><sub>426 ms–481 ms, 25 of 25 redone</sub> |
| `check` after editing inside a function of a shared file | 20 ms<br><sub>17 ms–25 ms, 5 of 5,027 redone</sub> | 309 ms<br><sub>14.45× [13.17, 16.45]</sub><br><sub>285 ms–321 ms, 25 of 25 redone</sub> | 60 ms<br><sub>2.96× [2.62, 3.12]</sub><br><sub>59 ms–64 ms, 1 of 1 redone</sub> | 1.15 s<br><sub>56.45× [48.20, 59.19]</sub><br><sub>1.12 s–1.16 s, 25 of 25 redone</sub> | 531 ms<br><sub>26.05× [22.11, 27.29]</sub><br><sub>527 ms–536 ms, 25 of 25 redone</sub> | 449 ms<br><sub>22.09× [21.41, 24.10]</sub><br><sub>432 ms–513 ms, 25 of 25 redone</sub> |
| `check` after adding a field to a type other files use | 39 ms<br><sub>36 ms–48 ms, 689 of 5,027 redone</sub> | 316 ms<br><sub>7.64× [6.98, 8.31]</sub><br><sub>287 ms–321 ms, 25 of 25 redone</sub> | 61 ms<br><sub>1.56× [1.33, 1.68]</sub><br><sub>59 ms–67 ms, 1 of 1 redone</sub> | 1.16 s<br><sub>29.78× [25.57, 31.28]</sub><br><sub>1.14 s–1.20 s, 25 of 25 redone</sub> | 532 ms<br><sub>13.50× [11.68, 14.00]</sub><br><sub>527 ms–539 ms, 25 of 25 redone</sub> | 468 ms<br><sub>12.49× [11.67, 13.03]</sub><br><sub>430 ms–588 ms, 25 of 25 redone</sub> |
| `check` after editing a leaf file | 26 ms<br><sub>24 ms–29 ms, 5 of 5,027 redone</sub> | 62 ms<br><sub>2.36× [2.24, 2.56]</sub><br><sub>58 ms–68 ms, 1 of 25 redone</sub> | 62 ms<br><sub>2.40× [2.18, 2.51]</sub><br><sub>59 ms–64 ms, 1 of 1 redone</sub> | 309 ms<br><sub>12.04× [11.61, 12.43]</sub><br><sub>299 ms–346 ms, 1 of 25 redone</sub> | 224 ms<br><sub>8.86× [8.24, 12.30]</sub><br><sub>218 ms–331 ms, 1 of 25 redone</sub> | 122 ms<br><sub>4.75× [4.28, 4.96]</sub><br><sub>113 ms–164 ms, 1 of 25 redone</sub> |
| `check` in a fresh checkout, cache shared | 10 ms<br><sub>10 ms–15 ms, 0 of 5,027 redone</sub> | 25 ms<br><sub>2.48× [1.85, 2.63]</sub><br><sub>24 ms–27 ms, 0 of 25 redone</sub> | 20 ms<br><sub>1.97× [1.39, 2.21]</sub><br><sub>19 ms–22 ms, 0 of 1 redone</sub> | — | — | 3.21 s<br><sub>320.95× [218.81, 323.92]</sub><br><sub>3.19 s–3.23 s, 0 of 25 redone</sub> |
| `test`, cold | 57 ms<br><sub>52 ms–86 ms, 200 of 200 redone</sub> | 74 ms<br><sub>1.36× [1.05, 1.37]</sub><br><sub>71 ms–80 ms, 25 of 25 redone</sub> | 80 ms<br><sub>1.43× [1.16, 1.47]</sub><br><sub>77 ms–82 ms, 1 of 1 redone</sub> | 880 ms<br><sub>15.60× [12.84, 16.73]</sub><br><sub>861 ms–898 ms, 25 of 25 redone</sub> | 331 ms<br><sub>5.86× [4.76, 6.33]</sub><br><sub>323 ms–336 ms, 25 of 25 redone</sub> | 2.54 s<br><sub>44.98× [37.35, 46.96]</sub><br><sub>2.44 s–2.71 s, 25 of 25 redone</sub> |
| `test --sealed`, cold, as CI runs it | 126 ms<br><sub>119 ms–141 ms, 200 of 200 redone</sub> | 72 ms<br><sub>0.58× [0.53, 0.60]</sub><br><sub>71 ms–83 ms, 25 of 25 redone</sub> | 79 ms<br><sub>0.64× [0.56, 0.66]</sub><br><sub>75 ms–86 ms, 1 of 1 redone</sub> | 881 ms<br><sub>6.89× [6.48, 7.40]</sub><br><sub>871 ms–896 ms, 25 of 25 redone</sub> | 330 ms<br><sub>2.61× [2.43, 2.70]</sub><br><sub>323 ms–331 ms, 25 of 25 redone</sub> | 2.53 s<br><sub>20.01× [18.79, 20.76]</sub><br><sub>2.48 s–2.61 s, 25 of 25 redone</sub> |
| `test`, nothing changed | 13 ms<br><sub>12 ms–17 ms, 0 of 200 redone</sub> | 20 ms<br><sub>1.53× [1.41, 1.69]</sub><br><sub>19 ms–43 ms, 0 of 25 redone</sub> | 19 ms<br><sub>1.46× [1.35, 1.69]</sub><br><sub>18 ms–22 ms, 0 of 1 redone</sub> | 198 ms<br><sub>15.26× [14.01, 15.70]</sub><br><sub>183 ms–206 ms, 0 of 25 redone</sub> | 220 ms<br><sub>17.14× [15.49, 17.60]</sub><br><sub>219 ms–228 ms, 0 of 25 redone</sub> | 90 ms<br><sub>6.30× [5.62, 8.01]</sub><br><sub>73 ms–889 ms, 0 of 25 redone</sub> |
| `test` in a fresh checkout, cache shared | 18 ms<br><sub>16 ms–21 ms, 0 of 200 redone</sub> | 25 ms<br><sub>1.28× [1.20, 1.45]</sub><br><sub>22 ms–27 ms, 0 of 25 redone</sub> | 22 ms<br><sub>1.20× [1.04, 1.30]</sub><br><sub>19 ms–24 ms, 0 of 1 redone</sub> | — | — | 4.05 s<br><sub>222.83× [196.07, 234.39]</sub><br><sub>3.97 s–4.29 s, 0 of 25 redone</sub> |
| `test` after editing a shared file | 30 ms<br><sub>28 ms–34 ms, 58 of 200 redone</sub> | 74 ms<br><sub>2.39× [2.32, 2.48]</sub><br><sub>71 ms–80 ms, 25 of 25 redone</sub> | 80 ms<br><sub>2.66× [2.45, 2.73]</sub><br><sub>77 ms–87 ms, 1 of 1 redone</sub> | 902 ms<br><sub>30.21× [28.13, 30.60]</sub><br><sub>889 ms–920 ms, 25 of 25 redone</sub> | 331 ms<br><sub>10.78× [10.33, 11.16]</sub><br><sub>324 ms–350 ms, 25 of 25 redone</sub> | 381 ms<br><sub>12.20× [11.23, 13.35]</sub><br><sub>333 ms–514 ms, 25 of 25 redone</sub> |
| `test --sealed` after editing a shared file | 90 ms<br><sub>84 ms–96 ms, 168 of 200 redone</sub> | 73 ms<br><sub>0.82× [0.78, 0.88]</sub><br><sub>71 ms–82 ms, 25 of 25 redone</sub> | 80 ms<br><sub>0.90× [0.87, 0.92]</sub><br><sub>76 ms–86 ms, 1 of 1 redone</sub> | 899 ms<br><sub>9.83× [9.70, 10.37]</sub><br><sub>882 ms–948 ms, 25 of 25 redone</sub> | 331 ms<br><sub>3.70× [3.54, 3.79]</sub><br><sub>328 ms–332 ms, 25 of 25 redone</sub> | 361 ms<br><sub>4.02× [3.72, 5.67]</sub><br><sub>338 ms–586 ms, 25 of 25 redone</sub> |
| `test` after editing a leaf file | 13 ms<br><sub>12 ms–14 ms, 0 of 200 redone</sub> | 30 ms<br><sub>2.31× [2.14, 2.38]</sub><br><sub>28 ms–32 ms, 1 of 25 redone</sub> | 83 ms<br><sub>6.23× [5.91, 6.56]</sub><br><sub>78 ms–89 ms, 1 of 1 redone</sub> | 276 ms<br><sub>20.23× [19.91, 21.85]</sub><br><sub>264 ms–282 ms, 1 of 25 redone</sub> | 228 ms<br><sub>17.26× [16.25, 17.62]</sub><br><sub>218 ms–230 ms, 1 of 25 redone</sub> | 107 ms<br><sub>8.20× [7.68, 10.84]</sub><br><sub>95 ms–225 ms, 1 of 25 redone</sub> |
| `test` after editing a producer reached by one test | 23 ms<br><sub>21 ms–28 ms, 1 of 200 redone</sub> | 29 ms<br><sub>1.33× [1.16, 1.51]</sub><br><sub>27 ms–35 ms, 1 of 25 redone</sub> | 82 ms<br><sub>3.58× [3.41, 3.80]</sub><br><sub>75 ms–85 ms, 1 of 1 redone</sub> | 283 ms<br><sub>12.84× [12.24, 12.98]</sub><br><sub>267 ms–326 ms, 1 of 25 redone</sub> | 229 ms<br><sub>9.86× [9.53, 10.62]</sub><br><sub>223 ms–231 ms, 1 of 25 redone</sub> | 103 ms<br><sub>4.30× [4.00, 4.49]</sub><br><sub>94 ms–109 ms, 1 of 25 redone</sub> |

### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 512 ms<br><sub>458 ms–527 ms, 50,252 of 50,252 redone</sub> | 3.05 s<br><sub>5.96× [5.83, 6.50]</sub><br><sub>2.97 s–3.12 s, 250 of 250 redone</sub> | 388 ms<br><sub>0.77× [0.73, 0.83]</sub><br><sub>360 ms–421 ms, 1 of 1 redone</sub> | 9.67 s<br><sub>18.61× [18.55, 20.84]</sub><br><sub>9.48 s–9.78 s, 250 of 250 redone</sub> | 7.53 s<br><sub>14.58× [14.47, 16.16]</sub><br><sub>7.38 s–7.82 s, 250 of 250 redone</sub> | 7.52 s<br><sub>14.78× [13.99, 16.42]</sub><br><sub>7.23 s–14.73 s, 250 of 250 redone</sub> |
| `check`, nothing changed | 21 ms<br><sub>17 ms–29 ms, 0 of 50,252 redone</sub> | 71 ms<br><sub>3.43× [2.89, 3.90]</sub><br><sub>64 ms–100 ms, 0 of 250 redone</sub> | 61 ms<br><sub>2.90× [2.32, 3.70]</sub><br><sub>59 ms–77 ms, 0 of 1 redone</sub> | 305 ms<br><sub>13.77× [12.59, 18.15]</sub><br><sub>291 ms–334 ms, 0 of 250 redone</sub> | 3.98 s<br><sub>188.60× [158.50, 231.42]</sub><br><sub>3.86 s–4.01 s, 0 of 250 redone</sub> | 110 ms<br><sub>5.45× [4.64, 6.69]</sub><br><sub>102 ms–254 ms, 0 of 250 redone</sub> |
| `check` after editing a shared file | 103 ms<br><sub>98 ms–118 ms, 5 of 50,252 redone</sub> | 3.12 s<br><sub>29.90× [27.94, 30.50]</sub><br><sub>3.03 s–3.23 s, 250 of 250 redone</sub> | 393 ms<br><sub>3.56× [3.29, 4.01]</sub><br><sub>339 ms–414 ms, 1 of 1 redone</sub> | 9.90 s<br><sub>95.71× [85.96, 97.20]</sub><br><sub>9.70 s–9.99 s, 250 of 250 redone</sub> | 7.62 s<br><sub>73.92× [67.23, 74.10]</sub><br><sub>7.49 s–7.76 s, 250 of 250 redone</sub> | 4.58 s<br><sub>43.30× [39.83, 45.04]</sub><br><sub>4.39 s–4.95 s, 250 of 250 redone</sub> |
| `check` after editing inside a function of a shared file | 104 ms<br><sub>94 ms–127 ms, 5 of 50,252 redone</sub> | 3.04 s<br><sub>29.21× [26.66, 31.33]</sub><br><sub>2.99 s–3.06 s, 250 of 250 redone</sub> | 405 ms<br><sub>3.97× [3.42, 4.15]</sub><br><sub>352 ms–417 ms, 1 of 1 redone</sub> | 9.72 s<br><sub>93.03× [83.44, 101.01]</sub><br><sub>9.58 s–9.84 s, 250 of 250 redone</sub> | 7.43 s<br><sub>71.07× [63.68, 77.14]</sub><br><sub>7.31 s–7.51 s, 250 of 250 redone</sub> | 4.43 s<br><sub>42.37× [40.80, 47.04]</sub><br><sub>4.38 s–4.69 s, 250 of 250 redone</sub> |
| `check` after adding a field to a type other files use | 216 ms<br><sub>203 ms–292 ms, 7,133 of 50,252 redone</sub> | 3.03 s<br><sub>13.98× [12.35, 14.43]</sub><br><sub>2.97 s–3.11 s, 250 of 250 redone</sub> | 383 ms<br><sub>1.72× [1.45, 1.83]</sub><br><sub>346 ms–420 ms, 1 of 1 redone</sub> | 9.64 s<br><sub>44.33× [37.81, 46.94]</sub><br><sub>9.51 s–9.74 s, 250 of 250 redone</sub> | 7.40 s<br><sub>33.83× [29.43, 35.36]</sub><br><sub>7.30 s–7.53 s, 250 of 250 redone</sub> | 4.47 s<br><sub>20.61× [19.09, 20.91]</sub><br><sub>4.30 s–4.80 s, 250 of 250 redone</sub> |
| `check` after editing a leaf file | 71 ms<br><sub>67 ms–81 ms, 5 of 50,252 redone</sub> | 105 ms<br><sub>1.49× [1.48, 1.53]</sub><br><sub>104 ms–115 ms, 1 of 250 redone</sub> | 375 ms<br><sub>5.20× [4.63, 5.64]</sub><br><sub>356 ms–401 ms, 1 of 1 redone</sub> | 418 ms<br><sub>5.89× [5.54, 6.00]</sub><br><sub>408 ms–448 ms, 1 of 250 redone</sub> | 3.98 s<br><sub>55.96× [51.47, 57.69]</sub><br><sub>3.97 s–4.07 s, 1 of 250 redone</sub> | 162 ms<br><sub>2.31× [2.20, 2.84]</sub><br><sub>151 ms–365 ms, 1 of 250 redone</sub> |
| `check` in a fresh checkout, cache shared | 35 ms<br><sub>32 ms–237 ms, 0 of 50,252 redone</sub> | 92 ms<br><sub>2.59× [2.12, 2.92]</sub><br><sub>86 ms–103 ms, 0 of 250 redone</sub> | 72 ms<br><sub>1.96× [1.66, 11.51]</sub><br><sub>67 ms–398 ms, 0 of 1 redone</sub> | — | — | 5.14 s<br><sub>152.35× [123.90, 159.56]</sub><br><sub>5.10 s–11.39 s, 0 of 250 redone</sub> |
| `test`, cold | 278 ms<br><sub>268 ms–324 ms, 2,000 of 2,000 redone</sub> | 670 ms<br><sub>2.40× [2.18, 2.46]</sub><br><sub>643 ms–726 ms, 250 of 250 redone</sub> | 691 ms<br><sub>2.43× [2.37, 2.55]</sub><br><sub>677 ms–722 ms, 1 of 1 redone</sub> | 7.30 s<br><sub>25.95× [23.41, 27.10]</sub><br><sub>7.13 s–7.52 s, 250 of 250 redone</sub> | 5.36 s<br><sub>19.27× [17.86, 19.32]</sub><br><sub>5.18 s–6.01 s, 250 of 250 redone</sub> | 11.69 s<br><sub>40.81× [38.57, 42.43]</sub><br><sub>11.18 s–11.87 s, 250 of 250 redone</sub> |
| `test --sealed`, cold, as CI runs it | 959 ms<br><sub>936 ms–986 ms, 2,000 of 2,000 redone</sub> | 670 ms<br><sub>0.71× [0.68, 0.71]</sub><br><sub>647 ms–755 ms, 250 of 250 redone</sub> | 722 ms<br><sub>0.75× [0.73, 0.76]</sub><br><sub>681 ms–782 ms, 1 of 1 redone</sub> | 7.50 s<br><sub>7.77× [7.72, 8.02]</sub><br><sub>7.44 s–7.60 s, 250 of 250 redone</sub> | 5.40 s<br><sub>5.61× [5.60, 5.70]</sub><br><sub>5.21 s–5.46 s, 250 of 250 redone</sub> | 11.90 s<br><sub>12.26× [12.21, 12.53]</sub><br><sub>11.37 s–12.06 s, 250 of 250 redone</sub> |
| `test`, nothing changed | 73 ms<br><sub>70 ms–84 ms, 0 of 2,000 redone</sub> | 68 ms<br><sub>0.95× [0.88, 1.08], inconclusive</sub><br><sub>65 ms–85 ms, 0 of 250 redone</sub> | 63 ms<br><sub>0.86× [0.79, 0.88]</sub><br><sub>62 ms–67 ms, 0 of 1 redone</sub> | 311 ms<br><sub>4.27× [3.73, 4.57]</sub><br><sub>300 ms–403 ms, 0 of 250 redone</sub> | 4.05 s<br><sub>54.77× [51.03, 55.09]</sub><br><sub>3.98 s–4.11 s, 0 of 250 redone</sub> | 149 ms<br><sub>2.00× [1.77, 2.98]</sub><br><sub>125 ms–425 ms, 0 of 250 redone</sub> |
| `test` in a fresh checkout, cache shared | 104 ms<br><sub>103 ms–110 ms, 0 of 2,000 redone</sub> | 106 ms<br><sub>1.02× [0.91, 1.14], inconclusive</sub><br><sub>85 ms–135 ms, 0 of 250 redone</sub> | 74 ms<br><sub>0.71× [0.68, 0.73]</sub><br><sub>71 ms–78 ms, 0 of 1 redone</sub> | — | — | 11.31 s<br><sub>108.16× [100.50, 112.77]</sub><br><sub>10.45 s–16.25 s, 0 of 250 redone</sub> |
| `test` after editing a shared file | 214 ms<br><sub>192 ms–234 ms, 685 of 2,000 redone</sub> | 708 ms<br><sub>3.42× [3.30, 3.70]</sub><br><sub>704 ms–794 ms, 250 of 250 redone</sub> | 733 ms<br><sub>3.53× [3.34, 3.60]</sub><br><sub>701 ms–776 ms, 1 of 1 redone</sub> | 8.03 s<br><sub>38.03× [36.23, 39.22]</sub><br><sub>7.78 s–8.15 s, 250 of 250 redone</sub> | 6.30 s<br><sub>30.03× [28.23, 31.54]</sub><br><sub>6.12 s–6.76 s, 250 of 250 redone</sub> | 5.79 s<br><sub>26.78× [26.36, 29.54]</sub><br><sub>5.42 s–6.20 s, 250 of 250 redone</sub> |
| `test --sealed` after editing a shared file | 929 ms<br><sub>898 ms–983 ms, 1,848 of 2,000 redone</sub> | 710 ms<br><sub>0.76× [0.75, 0.78]</sub><br><sub>697 ms–749 ms, 250 of 250 redone</sub> | 722 ms<br><sub>0.79× [0.73, 0.80]</sub><br><sub>707 ms–811 ms, 1 of 1 redone</sub> | 7.94 s<br><sub>8.55× [8.46, 8.61]</sub><br><sub>7.83 s–8.22 s, 250 of 250 redone</sub> | 6.22 s<br><sub>6.75× [6.46, 6.83]</sub><br><sub>6.11 s–6.32 s, 250 of 250 redone</sub> | 5.43 s<br><sub>5.80× [5.63, 6.16]</sub><br><sub>5.08 s–6.09 s, 250 of 250 redone</sub> |
| `test` after editing a leaf file | 81 ms<br><sub>78 ms–94 ms, 0 of 2,000 redone</sub> | 84 ms<br><sub>0.97× [0.94, 1.08], inconclusive</sub><br><sub>76 ms–91 ms, 1 of 250 redone</sub> | 709 ms<br><sub>8.71× [8.10, 8.95]</sub><br><sub>694 ms–754 ms, 1 of 1 redone</sub> | 427 ms<br><sub>5.15× [4.74, 5.38]</sub><br><sub>400 ms–512 ms, 1 of 250 redone</sub> | 4.81 s<br><sub>58.95× [55.07, 60.02]</sub><br><sub>4.76 s–4.98 s, 1 of 250 redone</sub> | 192 ms<br><sub>2.28× [2.19, 3.40]</sub><br><sub>176 ms–492 ms, 1 of 250 redone</sub> |
| `test` after editing a producer reached by one test | 95 ms<br><sub>89 ms–132 ms, 1 of 2,000 redone</sub> | 84 ms<br><sub>0.88× [0.76, 0.92]</sub><br><sub>76 ms–98 ms, 1 of 250 redone</sub> | 707 ms<br><sub>7.42× [6.95, 7.88]</sub><br><sub>695 ms–756 ms, 1 of 1 redone</sub> | 431 ms<br><sub>4.41× [4.00, 4.80]</sub><br><sub>407 ms–482 ms, 1 of 250 redone</sub> | 4.90 s<br><sub>50.57× [47.88, 54.78]</sub><br><sub>4.81 s–5.01 s, 1 of 250 redone</sub> | 194 ms<br><sub>1.93× [1.79, 2.32]</sub><br><sub>162 ms–318 ms, 1 of 250 redone</sub> |

</details>
<!-- rivals:end -->

## Linux, against the tools run directly

"Directly" means every file, with no build system. Where measured, the `tsgo` columns cover types only.

<!-- benchmarks:start -->
With no edits, Sergeant reused all 50,252 check results in 16 ms, versus 294 ms for the direct pipeline run afresh. Sergeant reused results for all 2,000 test files in 71 ms, while direct Bun ran those files in 590 ms. Times are medians.

| Situation | Sergeant | Work redone | Direct tool and time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| `check`, cold | 432 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS 288 ms | 0.66× [0.64, 0.69] | 443 ms | 1.03× [0.97, 1.08], inconclusive |
| `types` alone, cold | 244 ms | 10,050 of 10,050 | TSRS 154 ms | 0.63× [0.60, 0.77] | 435 ms | 1.82× [1.68, 1.86] |
| `check`, nothing changed | 16 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS 294 ms | 17.29× [15.18, 18.08] | 406 ms | 24.34× [20.03, 26.03] |
| `check` after editing a shared file | 92 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 300 ms | 3.10× [3.05, 3.38] | 828 ms | 9.13× [8.95, 9.44] |
| `check` after editing inside a function of a shared file | 93 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 321 ms | 3.36× [3.11, 3.63] | 546 ms | 5.98× [5.76, 6.12] |
| `check` after adding a field to a type other files use | 228 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS 318 ms | 1.48× [1.22, 1.52] | 839 ms | 3.87× [3.63, 4.09] |
| `check` after editing a leaf file | 69 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 320 ms | 4.48× [4.30, 4.71] | 675 ms | 9.71× [9.55, 9.97] |
| `check` in a fresh checkout, cache shared | 33 ms | 0 of 50,252 | — | — | — | — |
| `test`, cold | 246 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 597 ms | 2.41× [2.31, 2.45] | — | — |
| `test --sealed`, cold, as CI runs it | 888 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 615 ms | 0.68× [0.66, 0.69] | — | — |
| `test`, nothing changed | 71 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 590 ms | 8.32× [8.00, 8.45] | — | — |
| `test` in a fresh checkout, cache shared | 98 ms | 0 of 2,000 | — | — | — | — |
| `test` after editing a shared file | 179 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) 592 ms | 3.31× [3.31, 3.33] | — | — |
| `test --sealed` after editing a shared file | 821 ms | 1,848 of 2,000 | `bun test --isolate` (all 2,000) 594 ms | 0.73× [0.71, 0.73] | — | — |
| `test` after editing a leaf file | 72 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 588 ms | 8.25× [7.83, 8.38] | — | — |
| `test` after editing a producer reached by one test | 82 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) 592 ms | 7.25× [7.05, 7.28] | — | — |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2027-01-01 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `4a59bdd57906db48caaa3b3d14d1c57504743f50`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. [Method](#method) · [Raw timings](results.json)</sub>

<details>
<summary>Detailed Linux timings against the direct tools</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2027-01-01 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `4a59bdd57906db48caaa3b3d14d1c57504743f50`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](results.json)

### Linux tools with 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 65 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 41 ms | 0.64× [0.61, 0.66] | 72 ms | 1.11× [1.03, 1.16] |
| `types` alone, cold | 44 ms | 1,005 of 1,005 | TSRS | 28 ms | 0.64× [0.60, 0.68] | 73 ms | 1.72× [1.57, 1.83] |
| `check`, nothing changed | 7 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 42 ms | 5.79× [5.49, 6.62] | 77 ms | 11.25× [10.09, 11.96] |
| `check` after editing a shared file | 21 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 42 ms | 2.00× [1.92, 2.37] | 116 ms | 6.09× [5.50, 6.19] |
| `check` after editing inside a function of a shared file | 19 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 42 ms | 2.31× [2.05, 2.50] | 87 ms | 4.85× [4.44, 6.34] |
| `check` after adding a field to a type other files use | 36 ms | 689 of 5,027 | `typos`, OXC, declarations, TSRS | 41 ms | 1.16× [1.04, 1.18] | 113 ms | 3.16× [3.11, 3.29] |
| `check` after editing a leaf file | 25 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 40 ms | 1.61× [1.44, 1.65] | 97 ms | 3.96× [3.31, 4.12] |
| `check` in a fresh checkout, cache shared | 10 ms | 0 of 5,027 | — | — | — | — | — |
| `test`, cold | 54 ms | 200 of 200 | `bun test --isolate` (all 200) | 56 ms | 1.04× [1.01, 1.08] | — | — |
| `test --sealed`, cold, as CI runs it | 115 ms | 200 of 200 | `bun test --isolate` (all 200) | 58 ms | 0.50× [0.50, 0.51] | — | — |
| `test`, nothing changed | 12 ms | 0 of 200 | `bun test --isolate` (all 200) | 57 ms | 4.60× [4.29, 4.83] | — | — |
| `test` in a fresh checkout, cache shared | 16 ms | 0 of 200 | — | — | — | — | — |
| `test` after editing a shared file | 29 ms | 58 of 200 | `bun test --isolate` (all 200) | 58 ms | 1.98× [1.86, 2.02] | — | — |
| `test --sealed` after editing a shared file | 81 ms | 168 of 200 | `bun test --isolate` (all 200) | 58 ms | 0.73× [0.69, 0.74] | — | — |
| `test` after editing a leaf file | 12 ms | 0 of 200 | `bun test --isolate` (all 200) | 57 ms | 4.85× [4.23, 5.19] | — | — |
| `test` after editing a producer reached by one test | 21 ms | 1 of 200 | `bun test --isolate` (all 200) | 59 ms | 2.84× [2.48, 2.95] | — | — |

### Linux tools with 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 432 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 288 ms | 0.66× [0.64, 0.69] | 443 ms | 1.03× [0.97, 1.08], inconclusive |
| `types` alone, cold | 244 ms | 10,050 of 10,050 | TSRS | 154 ms | 0.63× [0.60, 0.77] | 435 ms | 1.82× [1.68, 1.86] |
| `check`, nothing changed | 16 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 294 ms | 17.29× [15.18, 18.08] | 406 ms | 24.34× [20.03, 26.03] |
| `check` after editing a shared file | 92 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 300 ms | 3.10× [3.05, 3.38] | 828 ms | 9.13× [8.95, 9.44] |
| `check` after editing inside a function of a shared file | 93 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 321 ms | 3.36× [3.11, 3.63] | 546 ms | 5.98× [5.76, 6.12] |
| `check` after adding a field to a type other files use | 228 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS | 318 ms | 1.48× [1.22, 1.52] | 839 ms | 3.87× [3.63, 4.09] |
| `check` after editing a leaf file | 69 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 320 ms | 4.48× [4.30, 4.71] | 675 ms | 9.71× [9.55, 9.97] |
| `check` in a fresh checkout, cache shared | 33 ms | 0 of 50,252 | — | — | — | — | — |
| `test`, cold | 246 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 597 ms | 2.41× [2.31, 2.45] | — | — |
| `test --sealed`, cold, as CI runs it | 888 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 615 ms | 0.68× [0.66, 0.69] | — | — |
| `test`, nothing changed | 71 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 590 ms | 8.32× [8.00, 8.45] | — | — |
| `test` in a fresh checkout, cache shared | 98 ms | 0 of 2,000 | — | — | — | — | — |
| `test` after editing a shared file | 179 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 592 ms | 3.31× [3.31, 3.33] | — | — |
| `test --sealed` after editing a shared file | 821 ms | 1,848 of 2,000 | `bun test --isolate` (all 2,000) | 594 ms | 0.73× [0.71, 0.73] | — | — |
| `test` after editing a leaf file | 72 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 588 ms | 8.25× [7.83, 8.38] | — | — |
| `test` after editing a producer reached by one test | 82 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 592 ms | 7.25× [7.05, 7.28] | — | — |

</details>
<!-- benchmarks:end -->

## Windows, against the tools run directly

The first tables use Bun. The Vitest tables cover the same edits in a workspace configured for Vitest.

<!-- windows:start -->
_Median elapsed times across 7 rounds (7 cold). Measured 2027-01-01 on AMD Ryzen 9 9950X3D 16-Core Processor (32 available CPUs, MSYS_NT-10.0-26300 3.6.12-7ca9ca52.x86_64, job limit 32), source snapshot `4a59bdd57906db48caaa3b3d14d1c57504743f50`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](windows.json)

### Windows tools with 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: |
| `check`, cold | 170 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 116 ms | 0.72× [0.67, 0.77] |
| `types` alone, cold | 138 ms | 1,005 of 1,005 | TSRS | 111 ms | 0.78× [0.72, 0.81] |
| `check`, nothing changed | 42 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 105 ms | 2.46× [2.42, 2.70] |
| `check` after editing a shared file | 82 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 105 ms | 1.28× [1.23, 1.32] |
| `check` after editing inside a function of a shared file | 82 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 108 ms | 1.28× [1.21, 1.41] |
| `check` after adding a field to a type other files use | 140 ms | 689 of 5,027 | `typos`, OXC, declarations, TSRS | 106 ms | 0.76× [0.74, 0.82] |
| `check` after editing a leaf file | 109 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 107 ms | 1.02× [0.99, 1.05], inconclusive |
| `check` in a fresh checkout, cache shared | 47 ms | 0 of 5,027 | — | — | — |
| `test`, cold | 191 ms | 200 of 200 | `bun test --isolate` (all 200) | 226 ms | 1.22× [1.17, 1.32] |
| `test`, nothing changed | 51 ms | 0 of 200 | `bun test --isolate` (all 200) | 198 ms | 3.68× [3.64, 4.07] |
| `test` in a fresh checkout, cache shared | 56 ms | 0 of 200 | — | — | — |
| `test` after editing a shared file | 145 ms | 58 of 200 | `bun test --isolate` (all 200) | 230 ms | 1.52× [1.46, 1.62] |
| `test` after editing a leaf file | 55 ms | 0 of 200 | `bun test --isolate` (all 200) | 216 ms | 4.08× [3.80, 4.17] |
| `test` after editing a producer reached by one test | 109 ms | 1 of 200 | `bun test --isolate` (all 200) | 223 ms | 2.03× [1.99, 2.04] |

### Windows tools with 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: |
| `check`, cold | 591 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 621 ms | 0.98× [0.96, 1.08], inconclusive |
| `types` alone, cold | 426 ms | 10,050 of 10,050 | TSRS | 542 ms | 1.25× [1.12, 1.30] |
| `check`, nothing changed | 68 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 532 ms | 7.91× [6.95, 8.89] |
| `check` after editing a shared file | 267 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 534 ms | 1.99× [1.89, 2.16] |
| `check` after editing inside a function of a shared file | 271 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 524 ms | 1.98× [1.91, 2.02] |
| `check` after adding a field to a type other files use | 480 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS | 508 ms | 1.05× [1.01, 1.08] |
| `check` after editing a leaf file | 178 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 526 ms | 2.96× [2.71, 3.09] |
| `check` in a fresh checkout, cache shared | 147 ms | 0 of 50,252 | — | — | — |
| `test`, cold | 532 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 2.09 s | 3.89× [3.79, 4.08] |
| `test`, nothing changed | 177 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 2.13 s | 12.48× [11.82, 13.48] |
| `test` in a fresh checkout, cache shared | 402 ms | 0 of 2,000 | — | — | — |
| `test` after editing a shared file | 460 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 2.23 s | 4.95× [4.82, 5.16] |
| `test` after editing a leaf file | 194 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 2.72 s | 14.49× [12.37, 15.41] |
| `test` after editing a producer reached by one test | 255 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 2.63 s | 10.67× [9.69, 11.12] |
<!-- windows:end -->

### With Vitest

Seven paired rounds on Windows with Vitest 3.2.7. Running Vitest directly runs the whole suite.
The single-test edit changes a producer with one dependent test. Brackets show the 95% bootstrap
interval for the paired ratio. See [the raw timings](vitest-windows.json).

#### 10,051 files in 250 units, 2,000 Vitest files

| Situation | Sergeant | Tests rerun | Direct Vitest | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| `test`, cold | 67.43 s | 2,000 of 2,000 | 44.51 s | 0.66× [0.55, 0.79] |
| `test`, nothing changed | 347 ms | 0 of 2,000 | 44.99 s | 124.91× [120.97, 134.85] |
| `test` in a fresh checkout, cache shared | 916 ms | 0 of 2,000 | — | — |
| `test` after editing a shared file | 28.74 s | 685 of 2,000 | 46.84 s | 1.87× [1.37, 1.94] |
| `test` after editing a leaf file | 369 ms | 0 of 2,000 | 46.50 s | 123.86× [107.31, 139.58] |
| `test` after editing a producer reached by one test | 1.92 s | 1 of 2,000 | 46.28 s | 23.76× [22.45, 24.39] |

#### 1,006 files in 25 units, 200 Vitest files

| Situation | Sergeant | Tests rerun | Direct Vitest | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| `test`, cold | 6.34 s | 200 of 200 | 4.92 s | 0.78× [0.72, 0.82] |
| `test`, nothing changed | 77 ms | 0 of 200 | 5.36 s | 69.76× [64.38, 72.57] |
| `test` in a fresh checkout, cache shared | 84 ms | 0 of 200 | — | — |
| `test` after editing a shared file | 3.08 s | 58 of 200 | 5.07 s | 1.61× [1.58, 1.73] |
| `test` after editing a leaf file | 79 ms | 0 of 200 | 5.52 s | 70.88× [66.09, 76.58] |
| `test` after editing a producer reached by one test | 1.88 s | 1 of 200 | 5.65 s | 3.01× [2.44, 3.34] |

## Machines and raw timings

Sergeant 0.36.0 at `4a59bdd5` ran on 1 January 2027. An Apple M5 hosted the native macOS
runs and the Ubuntu ARM64 runs in OrbStack. We limited Ubuntu to three CPUs. A separate Windows PC
ran Bun and Vitest. Compare tools within one run.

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
