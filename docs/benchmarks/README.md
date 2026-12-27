# Benchmarks

The [AI SDK benchmark](real-repository.md) supplies the chart in the [README](../../README.md#speed). This page
covers checks on other projects and timings on generated workspaces.

## Does a cached check give the same answer?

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
For a one-off check on a large TypeScript checkout, try `sgt --no-daemon check`.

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
Leave check on save off, the default, if you need background work to stop promptly after a burst of edits.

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

On the 10,050-file Ubuntu workspace, an empty-cache check took 466 ms through Sergeant and 319 ms directly.
A cold type check took 260 ms through Sergeant and 162 ms directly. Running the tests sealed with an empty
cache took 1.07 s against 610 ms for unsealed Bun. On a warm cache with no changes, a check took
28 ms through Sergeant and 332 ms directly.

In a separate Ubuntu run, the cold check took 512 ms through Sergeant and 402 ms with a single
Turborepo root task. The unchanged test run took 86 ms and 67 ms respectively. Sergeant's test runs
from a fresh checkout with a shared cache ranged from 119 ms to 174 ms. On macOS, an empty-cache
check took 384 ms through Sergeant and 295 ms directly. An unchanged check took 40 ms through Sergeant and 300 ms directly.

On the large Windows fixture, a change to a shared type took 1.13 s through Sergeant and 949 ms directly.
A first run across 2,000 Vitest files took 141.05 s through Sergeant and 75.47 s directly. The unchanged repeat took
441 ms through Sergeant and 56.96 s directly. A change that reached one test took 2.96 s through Sergeant.

**Windows was busy with other work.** During the Vitest suite we sampled total CPU use roughly once a
minute. The mean across 95 samples was 97%. Unchanged Bun checks ranged from 187 ms to 441 ms.
We kept all seven rounds per measurement. The slowest time exceeded 1.5 times the fastest in
23 of 56 Windows Bun series and 21 of 56 Windows Vitest series. That also happened for
7 of 80 Ubuntu direct series, 40 of 222 Ubuntu build system series and 6 of 72 macOS series.
Small differences here may come from background load.

## Linux, against other build systems

<!-- rivals:start -->
| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 512 ms | 3.34 s<br><sub>6.29× [5.97, 6.56]</sub> | 402 ms<br><sub>0.81× [0.78, 0.84]</sub> | 11.35 s<br><sub>22.45× [20.62, 22.72]</sub> | 9.75 s<br><sub>18.89× [17.76, 19.24]</sub> | 8.32 s<br><sub>16.21× [14.91, 17.04]</sub> |
| `check`, nothing changed | 31 ms | 70 ms<br><sub>2.41× [1.96, 2.62]</sub> | 64 ms<br><sub>2.16× [1.90, 2.44]</sub> | 546 ms<br><sub>16.87× [13.40, 30.71]</sub> | 5.84 s<br><sub>187.56× [171.78, 214.32]</sub> | 110 ms<br><sub>3.83× [3.47, 4.30]</sub> |
| `check` after editing a shared file | 133 ms | 3.21 s<br><sub>24.42× [22.36, 25.92]</sub> | 399 ms<br><sub>2.99× [2.96, 3.10]</sub> | 11.47 s<br><sub>90.27× [80.96, 92.67]</sub> | 9.50 s<br><sub>73.06× [67.47, 76.20]</sub> | 5.03 s<br><sub>37.88× [35.42, 38.67]</sub> |
| `check` after editing inside a function of a shared file | 127 ms | 3.10 s<br><sub>24.36× [21.11, 25.30]</sub> | 417 ms<br><sub>3.18× [2.87, 3.30]</sub> | 11.71 s<br><sub>91.06× [83.69, 101.64]</sub> | 9.14 s<br><sub>71.87× [64.09, 74.85]</sub> | 4.83 s<br><sub>39.08× [32.25, 39.95]</sub> |
| `check` after adding a field to a type other files use | 293 ms | 3.11 s<br><sub>10.40× [10.04, 12.54]</sub> | 397 ms<br><sub>1.32× [1.31, 1.57]</sub> | 11.19 s<br><sub>38.25× [36.28, 44.42]</sub> | 9.12 s<br><sub>31.53× [29.11, 37.88]</sub> | 4.76 s<br><sub>16.65× [14.99, 19.42]</sub> |
| `check` after editing a leaf file | 92 ms | 118 ms<br><sub>1.23× [1.18, 1.32]</sub> | 383 ms<br><sub>4.27× [3.64, 4.37]</sub> | 422 ms<br><sub>4.43× [4.38, 5.10]</sub> | 5.86 s<br><sub>63.44× [61.41, 65.28]</sub> | 169 ms<br><sub>1.84× [1.71, 2.26]</sub> |
| `check` in a fresh checkout, cache shared | 42 ms | 103 ms<br><sub>2.38× [2.19, 2.61]</sub> | 72 ms<br><sub>1.72× [1.63, 1.93]</sub> | — | — | 5.34 s<br><sub>130.27× [120.62, 145.19]</sub> |
| `test`, cold | 325 ms | 763 ms<br><sub>2.27× [2.19, 2.41]</sub> | 751 ms<br><sub>2.30× [2.21, 2.38]</sub> | 9.19 s<br><sub>28.19× [26.61, 29.58]</sub> | 7.62 s<br><sub>23.53× [22.44, 24.02]</sub> | 14.54 s<br><sub>43.33× [39.20, 44.90]</sub> |
| `test --sealed`, cold, as CI runs it | 1.17 s | 740 ms<br><sub>0.64× [0.60, 0.69]</sub> | 741 ms<br><sub>0.63× [0.60, 0.71]</sub> | 9.00 s<br><sub>7.67× [7.44, 8.36]</sub> | 7.43 s<br><sub>6.43× [6.02, 6.89]</sub> | 13.33 s<br><sub>11.53× [11.02, 12.47]</sub> |
| `test`, nothing changed | 86 ms | 79 ms<br><sub>0.96× [0.85, 1.13], inconclusive</sub> | 67 ms<br><sub>0.84× [0.76, 0.88]</sub> | 352 ms<br><sub>4.02× [3.84, 4.45]</sub> | 6.05 s<br><sub>70.73× [65.93, 75.25]</sub> | 171 ms<br><sub>1.75× [1.49, 2.60]</sub> |
| `test` in a fresh checkout, cache shared | 133 ms | 158 ms<br><sub>1.18× [1.03, 1.31]</sub> | 91 ms<br><sub>0.72× [0.64, 0.87]</sub> | — | — | 17.70 s<br><sub>145.97× [101.77, 154.15]</sub> |
| `test` after editing a shared file | 291 ms | 847 ms<br><sub>3.04× [2.51, 3.48]</sub> | 788 ms<br><sub>2.83× [2.37, 3.13]</sub> | 9.79 s<br><sub>33.73× [28.67, 39.56]</sub> | 8.61 s<br><sub>29.45× [27.18, 36.16]</sub> | 11.59 s<br><sub>39.33× [31.70, 45.34]</sub> |
| `test --sealed` after editing a shared file | 1.34 s | 827 ms<br><sub>0.67× [0.60, 0.78]</sub> | 827 ms<br><sub>0.64× [0.56, 0.73]</sub> | 9.43 s<br><sub>7.23× [6.99, 7.66]</sub> | 8.76 s<br><sub>6.69× [6.53, 6.97]</sub> | 11.64 s<br><sub>9.07× [8.64, 9.29]</sub> |
| `test` after editing a leaf file | 86 ms | 107 ms<br><sub>1.15× [1.04, 1.28]</sub> | 732 ms<br><sub>8.50× [7.69, 8.52]</sub> | 468 ms<br><sub>5.01× [4.70, 5.79]</sub> | 7.30 s<br><sub>83.64× [79.07, 84.81]</sub> | 253 ms<br><sub>2.98× [2.20, 3.33]</sub> |
| `test` after editing a producer reached by one test | 104 ms | 131 ms<br><sub>1.15× [0.74, 1.55], inconclusive</sub> | 732 ms<br><sub>7.07× [4.25, 7.31]</sub> | 504 ms<br><sub>4.47× [2.82, 5.20]</sub> | 7.22 s<br><sub>69.03× [43.73, 70.08]</sub> | 216 ms<br><sub>1.94× [1.42, 2.20]</sub> |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `573b41b0bd174838355d26f102b144f9b2eb5ec0`. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Package checks use tsrs 7.1.0-beta.tsrs1 and isolated tests use Bun 1.4.4. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. A dash marks an unmeasured arm. [Method](#method) · [Raw timings](rivals.json)</sub>

<details>
<summary>Detailed Linux timings against other build systems</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `573b41b0bd174838355d26f102b144f9b2eb5ec0`. Package checks use tsrs 7.1.0-beta.tsrs1 and tests use Bun 1.4.4 with isolation. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. Time ranges span the fastest to slowest observations. Work counts describe the last round. Sergeant counts check results or test files. Each rival counts unit tasks. A dash marks an unmeasured arm._ [Raw timings and tool fingerprints](rivals.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 75 ms<br><sub>70 ms–101 ms, 5,027 of 5,027 redone</sub> | 334 ms<br><sub>4.40× [3.87, 4.70]</sub><br><sub>314 ms–357 ms, 25 of 25 redone</sub> | 75 ms<br><sub>0.90× [0.83, 1.05], inconclusive</sub><br><sub>64 ms–87 ms, 1 of 1 redone</sub> | 1.26 s<br><sub>16.72× [14.03, 17.04]</sub><br><sub>1.19 s–1.34 s, 25 of 25 redone</sub> | 544 ms<br><sub>7.59× [6.23, 8.51]</sub><br><sub>522 ms–642 ms, 25 of 25 redone</sub> | 2.25 s<br><sub>29.79× [25.69, 32.22]</sub><br><sub>2.07 s–3.74 s, 25 of 25 redone</sub> |
| `check`, nothing changed | 9 ms<br><sub>8 ms–10 ms, 0 of 5,027 redone</sub> | 23 ms<br><sub>2.52× [2.24, 2.54]</sub><br><sub>21 ms–25 ms, 0 of 25 redone</sub> | 21 ms<br><sub>2.23× [1.98, 2.48]</sub><br><sub>18 ms–23 ms, 0 of 1 redone</sub> | 202 ms<br><sub>22.34× [20.17, 23.49]</sub><br><sub>195 ms–223 ms, 0 of 25 redone</sub> | 231 ms<br><sub>24.12× [22.59, 26.72]</sub><br><sub>225 ms–233 ms, 0 of 25 redone</sub> | 75 ms<br><sub>8.21× [7.75, 9.61]</sub><br><sub>69 ms–116 ms, 0 of 25 redone</sub> |
| `check` after editing a shared file | 22 ms<br><sub>21 ms–28 ms, 5 of 5,027 redone</sub> | 343 ms<br><sub>15.17× [13.46, 15.61]</sub><br><sub>334 ms–393 ms, 25 of 25 redone</sub> | 67 ms<br><sub>2.98× [2.43, 3.20]</sub><br><sub>65 ms–80 ms, 1 of 1 redone</sub> | 1.27 s<br><sub>57.23× [46.66, 58.86]</sub><br><sub>1.23 s–1.32 s, 25 of 25 redone</sub> | 633 ms<br><sub>25.66× [23.52, 28.34]</sub><br><sub>537 ms–639 ms, 25 of 25 redone</sub> | 521 ms<br><sub>23.11× [22.47, 23.68]</sub><br><sub>478 ms–653 ms, 25 of 25 redone</sub> |
| `check` after editing inside a function of a shared file | 25 ms<br><sub>21 ms–48 ms, 5 of 5,027 redone</sub> | 339 ms<br><sub>13.53× [12.23, 14.60]</sub><br><sub>332 ms–399 ms, 25 of 25 redone</sub> | 68 ms<br><sub>2.73× [2.38, 2.97]</sub><br><sub>65 ms–71 ms, 1 of 1 redone</sub> | 1.24 s<br><sub>50.66× [44.11, 53.43]</sub><br><sub>1.23 s–1.34 s, 25 of 25 redone</sub> | 533 ms<br><sub>23.28× [18.86, 25.44]</sub><br><sub>524 ms–637 ms, 25 of 25 redone</sub> | 512 ms<br><sub>21.10× [18.52, 22.87]</sub><br><sub>476 ms–577 ms, 25 of 25 redone</sub> |
| `check` after adding a field to a type other files use | 43 ms<br><sub>41 ms–46 ms, 689 of 5,027 redone</sub> | 338 ms<br><sub>7.75× [7.71, 9.53]</sub><br><sub>324 ms–417 ms, 25 of 25 redone</sub> | 67 ms<br><sub>1.59× [1.49, 1.61]</sub><br><sub>64 ms–69 ms, 1 of 1 redone</sub> | 1.23 s<br><sub>28.80× [28.19, 29.93]</sub><br><sub>1.22 s–1.32 s, 25 of 25 redone</sub> | 530 ms<br><sub>12.75× [11.92, 14.95]</sub><br><sub>522 ms–640 ms, 25 of 25 redone</sub> | 509 ms<br><sub>12.13× [10.97, 14.06]</sub><br><sub>480 ms–648 ms, 25 of 25 redone</sub> |
| `check` after editing a leaf file | 31 ms<br><sub>27 ms–33 ms, 5 of 5,027 redone</sub> | 66 ms<br><sub>2.28× [2.01, 2.43]</sub><br><sub>61 ms–83 ms, 1 of 25 redone</sub> | 70 ms<br><sub>2.39× [2.11, 2.50]</sub><br><sub>63 ms–78 ms, 1 of 1 redone</sub> | 304 ms<br><sub>10.15× [9.53, 10.87]</sub><br><sub>296 ms–337 ms, 1 of 25 redone</sub> | 334 ms<br><sub>10.25× [7.09, 10.90]</sub><br><sub>221 ms–338 ms, 1 of 25 redone</sub> | 140 ms<br><sub>4.44× [4.18, 5.23]</sub><br><sub>127 ms–170 ms, 1 of 25 redone</sub> |
| `check` in a fresh checkout, cache shared | 12 ms<br><sub>11 ms–17 ms, 0 of 5,027 redone</sub> | 25 ms<br><sub>2.05× [1.53, 2.40]</sub><br><sub>24 ms–29 ms, 0 of 25 redone</sub> | 22 ms<br><sub>1.97× [1.38, 2.00]</sub><br><sub>22 ms–26 ms, 0 of 1 redone</sub> | — | — | 3.58 s<br><sub>285.92× [255.94, 360.65]</sub><br><sub>3.26 s–9.28 s, 0 of 25 redone</sub> |
| `test`, cold | 66 ms<br><sub>62 ms–88 ms, 200 of 200 redone</sub> | 78 ms<br><sub>1.20× [1.10, 1.39]</sub><br><sub>73 ms–124 ms, 25 of 25 redone</sub> | 82 ms<br><sub>1.21× [1.03, 1.33]</sub><br><sub>79 ms–92 ms, 1 of 1 redone</sub> | 942 ms<br><sub>14.10× [12.39, 14.48]</sub><br><sub>925 ms–983 ms, 25 of 25 redone</sub> | 331 ms<br><sub>5.01× [4.19, 5.07]</sub><br><sub>322 ms–343 ms, 25 of 25 redone</sub> | 2.83 s<br><sub>43.12× [37.60, 45.30]</sub><br><sub>2.65 s–2.98 s, 25 of 25 redone</sub> |
| `test --sealed`, cold, as CI runs it | 149 ms<br><sub>133 ms–241 ms, 200 of 200 redone</sub> | 80 ms<br><sub>0.58× [0.51, 0.59]</sub><br><sub>77 ms–106 ms, 25 of 25 redone</sub> | 82 ms<br><sub>0.54× [0.49, 0.59]</sub><br><sub>79 ms–97 ms, 1 of 1 redone</sub> | 959 ms<br><sub>6.29× [5.75, 6.88]</sub><br><sub>940 ms–975 ms, 25 of 25 redone</sub> | 332 ms<br><sub>2.18× [2.06, 2.36]</sub><br><sub>323 ms–347 ms, 25 of 25 redone</sub> | 2.99 s<br><sub>18.43× [17.23, 22.07]</sub><br><sub>2.75 s–3.13 s, 25 of 25 redone</sub> |
| `test`, nothing changed | 14 ms<br><sub>13 ms–20 ms, 0 of 200 redone</sub> | 22 ms<br><sub>1.62× [1.25, 1.77]</sub><br><sub>20 ms–28 ms, 0 of 25 redone</sub> | 20 ms<br><sub>1.44× [1.14, 1.47]</sub><br><sub>18 ms–23 ms, 0 of 1 redone</sub> | 217 ms<br><sub>16.11× [10.29, 17.20]</sub><br><sub>193 ms–260 ms, 0 of 25 redone</sub> | 231 ms<br><sub>17.15× [11.87, 17.57]</sub><br><sub>224 ms–231 ms, 0 of 25 redone</sub> | 95 ms<br><sub>6.28× [5.11, 8.62]</sub><br><sub>79 ms–217 ms, 0 of 25 redone</sub> |
| `test` in a fresh checkout, cache shared | 18 ms<br><sub>17 ms–21 ms, 0 of 200 redone</sub> | 25 ms<br><sub>1.39× [1.29, 1.62]</sub><br><sub>25 ms–28 ms, 0 of 25 redone</sub> | 22 ms<br><sub>1.25× [1.15, 1.33]</sub><br><sub>20 ms–24 ms, 0 of 1 redone</sub> | — | — | 4.37 s<br><sub>247.72× [214.37, 253.76]</sub><br><sub>4.19 s–4.72 s, 0 of 25 redone</sub> |
| `test` after editing a shared file | 32 ms<br><sub>30 ms–46 ms, 58 of 200 redone</sub> | 77 ms<br><sub>2.44× [2.14, 2.52]</sub><br><sub>75 ms–90 ms, 25 of 25 redone</sub> | 81 ms<br><sub>2.56× [2.15, 2.72]</sub><br><sub>79 ms–84 ms, 1 of 1 redone</sub> | 1.02 s<br><sub>31.14× [26.90, 32.83]</sub><br><sub>948 ms–1.07 s, 25 of 25 redone</sub> | 332 ms<br><sub>10.61× [8.78, 10.89]</sub><br><sub>324 ms–335 ms, 25 of 25 redone</sub> | 439 ms<br><sub>14.43× [11.62, 15.17]</sub><br><sub>424 ms–559 ms, 25 of 25 redone</sub> |
| `test --sealed` after editing a shared file | 99 ms<br><sub>96 ms–119 ms, 168 of 200 redone</sub> | 78 ms<br><sub>0.77× [0.76, 0.82]</sub><br><sub>75 ms–89 ms, 25 of 25 redone</sub> | 82 ms<br><sub>0.82× [0.77, 0.85]</sub><br><sub>80 ms–98 ms, 1 of 1 redone</sub> | 1.03 s<br><sub>10.14× [10.05, 10.70]</sub><br><sub>970 ms–1.12 s, 25 of 25 redone</sub> | 333 ms<br><sub>3.36× [3.13, 3.44]</sub><br><sub>323 ms–334 ms, 25 of 25 redone</sub> | 474 ms<br><sub>4.61× [4.01, 4.91]</sub><br><sub>373 ms–599 ms, 25 of 25 redone</sub> |
| `test` after editing a leaf file | 14 ms<br><sub>12 ms–16 ms, 0 of 200 redone</sub> | 31 ms<br><sub>2.36× [2.23, 2.59]</sub><br><sub>30 ms–37 ms, 1 of 25 redone</sub> | 80 ms<br><sub>5.91× [5.55, 6.27]</sub><br><sub>78 ms–89 ms, 1 of 1 redone</sub> | 306 ms<br><sub>22.45× [20.29, 22.52]</sub><br><sub>263 ms–345 ms, 1 of 25 redone</sub> | 230 ms<br><sub>17.65× [16.42, 18.58]</sub><br><sub>227 ms–332 ms, 1 of 25 redone</sub> | 120 ms<br><sub>8.85× [8.36, 11.31]</sub><br><sub>108 ms–263 ms, 1 of 25 redone</sub> |
| `test` after editing a producer reached by one test | 23 ms<br><sub>22 ms–25 ms, 1 of 200 redone</sub> | 30 ms<br><sub>1.28× [1.26, 1.31]</sub><br><sub>28 ms–31 ms, 1 of 25 redone</sub> | 80 ms<br><sub>3.59× [3.31, 3.69]</sub><br><sub>78 ms–87 ms, 1 of 1 redone</sub> | 298 ms<br><sub>13.28× [12.37, 13.42]</sub><br><sub>280 ms–329 ms, 1 of 25 redone</sub> | 230 ms<br><sub>10.04× [9.41, 10.19]</sub><br><sub>225 ms–232 ms, 1 of 25 redone</sub> | 113 ms<br><sub>4.64× [4.54, 5.36]</sub><br><sub>102 ms–132 ms, 1 of 25 redone</sub> |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 512 ms<br><sub>493 ms–570 ms, 50,252 of 50,252 redone</sub> | 3.34 s<br><sub>6.29× [5.97, 6.56]</sub><br><sub>3.10 s–3.43 s, 250 of 250 redone</sub> | 402 ms<br><sub>0.81× [0.78, 0.84]</sub><br><sub>368 ms–449 ms, 1 of 1 redone</sub> | 11.35 s<br><sub>22.45× [20.62, 22.72]</sub><br><sub>11.12 s–11.66 s, 250 of 250 redone</sub> | 9.75 s<br><sub>18.89× [17.76, 19.24]</sub><br><sub>9.32 s–10.04 s, 250 of 250 redone</sub> | 8.32 s<br><sub>16.21× [14.91, 17.04]</sub><br><sub>7.66 s–9.63 s, 250 of 250 redone</sub> |
| `check`, nothing changed | 31 ms<br><sub>27 ms–38 ms, 0 of 50,252 redone</sub> | 70 ms<br><sub>2.41× [1.96, 2.62]</sub><br><sub>66 ms–92 ms, 0 of 250 redone</sub> | 64 ms<br><sub>2.16× [1.90, 2.44]</sub><br><sub>64 ms–73 ms, 0 of 1 redone</sub> | 546 ms<br><sub>16.87× [13.40, 30.71]</sub><br><sub>321 ms–1.51 s, 0 of 250 redone</sub> | 5.84 s<br><sub>187.56× [171.78, 214.32]</sub><br><sub>5.76 s–6.03 s, 0 of 250 redone</sub> | 110 ms<br><sub>3.83× [3.47, 4.30]</sub><br><sub>101 ms–326 ms, 0 of 250 redone</sub> |
| `check` after editing a shared file | 133 ms<br><sub>120 ms–149 ms, 5 of 50,252 redone</sub> | 3.21 s<br><sub>24.42× [22.36, 25.92]</sub><br><sub>3.13 s–3.36 s, 250 of 250 redone</sub> | 399 ms<br><sub>2.99× [2.96, 3.10]</sub><br><sub>385 ms–448 ms, 1 of 1 redone</sub> | 11.47 s<br><sub>90.27× [80.96, 92.67]</sub><br><sub>11.26 s–12.13 s, 250 of 250 redone</sub> | 9.50 s<br><sub>73.06× [67.47, 76.20]</sub><br><sub>9.21 s–9.87 s, 250 of 250 redone</sub> | 5.03 s<br><sub>37.88× [35.42, 38.67]</sub><br><sub>4.65 s–5.93 s, 250 of 250 redone</sub> |
| `check` after editing inside a function of a shared file | 127 ms<br><sub>120 ms–152 ms, 5 of 50,252 redone</sub> | 3.10 s<br><sub>24.36× [21.11, 25.30]</sub><br><sub>3.08 s–3.13 s, 250 of 250 redone</sub> | 417 ms<br><sub>3.18× [2.87, 3.30]</sub><br><sub>364 ms–445 ms, 1 of 1 redone</sub> | 11.71 s<br><sub>91.06× [83.69, 101.64]</sub><br><sub>11.37 s–13.58 s, 250 of 250 redone</sub> | 9.14 s<br><sub>71.87× [64.09, 74.85]</sub><br><sub>9.02 s–9.35 s, 250 of 250 redone</sub> | 4.83 s<br><sub>39.08× [32.25, 39.95]</sub><br><sub>4.70 s–5.59 s, 250 of 250 redone</sub> |
| `check` after adding a field to a type other files use | 293 ms<br><sub>240 ms–321 ms, 7,133 of 50,252 redone</sub> | 3.11 s<br><sub>10.40× [10.04, 12.54]</sub><br><sub>3.04 s–3.14 s, 250 of 250 redone</sub> | 397 ms<br><sub>1.32× [1.31, 1.57]</sub><br><sub>375 ms–427 ms, 1 of 1 redone</sub> | 11.19 s<br><sub>38.25× [36.28, 44.42]</sub><br><sub>11.09 s–11.29 s, 250 of 250 redone</sub> | 9.12 s<br><sub>31.53× [29.11, 37.88]</sub><br><sub>9.02 s–9.45 s, 250 of 250 redone</sub> | 4.76 s<br><sub>16.65× [14.99, 19.42]</sub><br><sub>4.61 s–5.49 s, 250 of 250 redone</sub> |
| `check` after editing a leaf file | 92 ms<br><sub>90 ms–108 ms, 5 of 50,252 redone</sub> | 118 ms<br><sub>1.23× [1.18, 1.32]</sub><br><sub>105 ms–127 ms, 1 of 250 redone</sub> | 383 ms<br><sub>4.27× [3.64, 4.37]</sub><br><sub>345 ms–398 ms, 1 of 1 redone</sub> | 422 ms<br><sub>4.43× [4.38, 5.10]</sub><br><sub>397 ms–469 ms, 1 of 250 redone</sub> | 5.86 s<br><sub>63.44× [61.41, 65.28]</sub><br><sub>5.81 s–6.08 s, 1 of 250 redone</sub> | 169 ms<br><sub>1.84× [1.71, 2.26]</sub><br><sub>153 ms–345 ms, 1 of 250 redone</sub> |
| `check` in a fresh checkout, cache shared | 42 ms<br><sub>39 ms–67 ms, 0 of 50,252 redone</sub> | 103 ms<br><sub>2.38× [2.19, 2.61]</sub><br><sub>90 ms–117 ms, 0 of 250 redone</sub> | 72 ms<br><sub>1.72× [1.63, 1.93]</sub><br><sub>68 ms–88 ms, 0 of 1 redone</sub> | — | — | 5.34 s<br><sub>130.27× [120.62, 145.19]</sub><br><sub>5.11 s–10.73 s, 0 of 250 redone</sub> |
| `test`, cold | 325 ms<br><sub>308 ms–540 ms, 2,000 of 2,000 redone</sub> | 763 ms<br><sub>2.27× [2.19, 2.41]</sub><br><sub>729 ms–781 ms, 250 of 250 redone</sub> | 751 ms<br><sub>2.30× [2.21, 2.38]</sub><br><sub>707 ms–864 ms, 1 of 1 redone</sub> | 9.19 s<br><sub>28.19× [26.61, 29.58]</sub><br><sub>9.03 s–9.46 s, 250 of 250 redone</sub> | 7.62 s<br><sub>23.53× [22.44, 24.02]</sub><br><sub>7.50 s–7.75 s, 250 of 250 redone</sub> | 14.54 s<br><sub>43.33× [39.20, 44.90]</sub><br><sub>13.22 s–18.73 s, 250 of 250 redone</sub> |
| `test --sealed`, cold, as CI runs it | 1.17 s<br><sub>1.08 s–2.91 s, 2,000 of 2,000 redone</sub> | 740 ms<br><sub>0.64× [0.60, 0.69]</sub><br><sub>716 ms–903 ms, 250 of 250 redone</sub> | 741 ms<br><sub>0.63× [0.60, 0.71]</sub><br><sub>706 ms–813 ms, 1 of 1 redone</sub> | 9.00 s<br><sub>7.67× [7.44, 8.36]</sub><br><sub>8.88 s–9.25 s, 250 of 250 redone</sub> | 7.43 s<br><sub>6.43× [6.02, 6.89]</sub><br><sub>7.28 s–7.62 s, 250 of 250 redone</sub> | 13.33 s<br><sub>11.53× [11.02, 12.47]</sub><br><sub>13.22 s–16.31 s, 250 of 250 redone</sub> |
| `test`, nothing changed | 86 ms<br><sub>76 ms–145 ms, 0 of 2,000 redone</sub> | 79 ms<br><sub>0.96× [0.85, 1.13], inconclusive</sub><br><sub>69 ms–108 ms, 0 of 250 redone</sub> | 67 ms<br><sub>0.84× [0.76, 0.88]</sub><br><sub>63 ms–85 ms, 0 of 1 redone</sub> | 352 ms<br><sub>4.02× [3.84, 4.45]</sub><br><sub>339 ms–396 ms, 0 of 250 redone</sub> | 6.05 s<br><sub>70.73× [65.93, 75.25]</sub><br><sub>6.01 s–6.38 s, 0 of 250 redone</sub> | 171 ms<br><sub>1.75× [1.49, 2.60]</sub><br><sub>131 ms–442 ms, 0 of 250 redone</sub> |
| `test` in a fresh checkout, cache shared | 133 ms<br><sub>119 ms–174 ms, 0 of 2,000 redone</sub> | 158 ms<br><sub>1.18× [1.03, 1.31]</sub><br><sub>108 ms–244 ms, 0 of 250 redone</sub> | 91 ms<br><sub>0.72× [0.64, 0.87]</sub><br><sub>79 ms–132 ms, 0 of 1 redone</sub> | — | — | 17.70 s<br><sub>145.97× [101.77, 154.15]</sub><br><sub>12.06 s–26.86 s, 0 of 250 redone</sub> |
| `test` after editing a shared file | 291 ms<br><sub>238 ms–468 ms, 685 of 2,000 redone</sub> | 847 ms<br><sub>3.04× [2.51, 3.48]</sub><br><sub>813 ms–1.15 s, 250 of 250 redone</sub> | 788 ms<br><sub>2.83× [2.37, 3.13]</sub><br><sub>755 ms–905 ms, 1 of 1 redone</sub> | 9.79 s<br><sub>33.73× [28.67, 39.56]</sub><br><sub>9.32 s–10.54 s, 250 of 250 redone</sub> | 8.61 s<br><sub>29.45× [27.18, 36.16]</sub><br><sub>8.26 s–9.58 s, 250 of 250 redone</sub> | 11.59 s<br><sub>39.33× [31.70, 45.34]</sub><br><sub>10.31 s–12.56 s, 250 of 250 redone</sub> |
| `test --sealed` after editing a shared file | 1.34 s<br><sub>1.18 s–1.38 s, 1,848 of 2,000 redone</sub> | 827 ms<br><sub>0.67× [0.60, 0.78]</sub><br><sub>790 ms–1.10 s, 250 of 250 redone</sub> | 827 ms<br><sub>0.64× [0.56, 0.73]</sub><br><sub>732 ms–1.03 s, 1 of 1 redone</sub> | 9.43 s<br><sub>7.23× [6.99, 7.66]</sub><br><sub>9.27 s–9.66 s, 250 of 250 redone</sub> | 8.76 s<br><sub>6.69× [6.53, 6.97]</sub><br><sub>8.58 s–9.22 s, 250 of 250 redone</sub> | 11.64 s<br><sub>9.07× [8.64, 9.29]</sub><br><sub>11.01 s–12.80 s, 250 of 250 redone</sub> |
| `test` after editing a leaf file | 86 ms<br><sub>83 ms–189 ms, 0 of 2,000 redone</sub> | 107 ms<br><sub>1.15× [1.04, 1.28]</sub><br><sub>88 ms–196 ms, 1 of 250 redone</sub> | 732 ms<br><sub>8.50× [7.69, 8.52]</sub><br><sub>711 ms–816 ms, 1 of 1 redone</sub> | 468 ms<br><sub>5.01× [4.70, 5.79]</sub><br><sub>410 ms–639 ms, 1 of 250 redone</sub> | 7.30 s<br><sub>83.64× [79.07, 84.81]</sub><br><sub>6.94 s–7.50 s, 1 of 250 redone</sub> | 253 ms<br><sub>2.98× [2.20, 3.33]</sub><br><sub>184 ms–664 ms, 1 of 250 redone</sub> |
| `test` after editing a producer reached by one test | 104 ms<br><sub>98 ms–218 ms, 1 of 2,000 redone</sub> | 131 ms<br><sub>1.15× [0.74, 1.55], inconclusive</sub><br><sub>110 ms–175 ms, 1 of 250 redone</sub> | 732 ms<br><sub>7.07× [4.25, 7.31]</sub><br><sub>718 ms–845 ms, 1 of 1 redone</sub> | 504 ms<br><sub>4.47× [2.82, 5.20]</sub><br><sub>448 ms–616 ms, 1 of 250 redone</sub> | 7.22 s<br><sub>69.03× [43.73, 70.08]</sub><br><sub>6.88 s–7.97 s, 1 of 250 redone</sub> | 216 ms<br><sub>1.94× [1.42, 2.20]</sub><br><sub>193 ms–285 ms, 1 of 250 redone</sub> |

</details>
<!-- rivals:end -->

## Linux, against the tools run directly

"Directly" means every file, with no build system. Where measured, the `tsgo` columns cover types only.

<!-- benchmarks:start -->
With no edits, Sergeant reused all 50,252 check results in 28 ms, versus 332 ms for the direct pipeline run afresh. Sergeant reused results for all 2,000 test files in 79 ms, while direct Bun ran those files in 608 ms. Times are medians.

| Situation | Sergeant | Work redone | Direct tool and time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| `check`, cold | 466 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS 319 ms | 0.68× [0.56, 0.70] | 464 ms | 0.95× [0.95, 1.01], inconclusive |
| `types` alone, cold | 260 ms | 10,050 of 10,050 | TSRS 162 ms | 0.60× [0.57, 0.65] | 491 ms | 1.83× [1.62, 2.10] |
| `check`, nothing changed | 28 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS 332 ms | 11.81× [10.84, 12.82] | 441 ms | 16.25× [15.05, 17.02] |
| `check` after editing a shared file | 119 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 303 ms | 2.56× [2.44, 2.93] | 945 ms | 7.48× [7.09, 8.17] |
| `check` after editing inside a function of a shared file | 125 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 323 ms | 2.52× [2.20, 2.77] | 596 ms | 4.86× [3.95, 5.04] |
| `check` after adding a field to a type other files use | 253 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS 301 ms | 1.23× [1.16, 1.40] | 884 ms | 3.57× [3.19, 4.08] |
| `check` after editing a leaf file | 96 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 307 ms | 3.33× [3.03, 3.41] | 712 ms | 7.70× [7.14, 8.00] |
| the same, daemon running | 49 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 312 ms | 6.51× [5.80, 6.70] | 718 ms | 14.73× [12.60, 15.29] |
| `check` in a fresh checkout, cache shared | 45 ms | 0 of 50,252 | — | — | — | — |
| `test`, cold | 272 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 616 ms | 2.27× [2.20, 2.34] | — | — |
| `test --sealed`, cold, as CI runs it | 1.07 s | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 610 ms | 0.57× [0.56, 0.58] | — | — |
| `test`, nothing changed | 79 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 608 ms | 7.64× [7.53, 7.72] | — | — |
| `test` in a fresh checkout, cache shared | 116 ms | 0 of 2,000 | — | — | — | — |
| `test` after editing a shared file | 198 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) 610 ms | 3.10× [2.97, 3.16] | — | — |
| `test --sealed` after editing a shared file | 996 ms | 1,848 of 2,000 | `bun test --isolate` (all 2,000) 608 ms | 0.61× [0.60, 0.62] | — | — |
| `test` after editing a leaf file | 79 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 603 ms | 7.63× [7.58, 7.65] | — | — |
| `test` after editing a producer reached by one test | 101 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) 608 ms | 6.18× [5.70, 6.37] | — | — |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `573b41b0bd174838355d26f102b144f9b2eb5ec0`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. [Method](#method) · [Raw timings](results.json)</sub>

<details>
<summary>Detailed Linux timings against the direct tools</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on an unknown processor (3 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 3), source snapshot `573b41b0bd174838355d26f102b144f9b2eb5ec0`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](results.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 66 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 41 ms | 0.61× [0.61, 0.63] | 75 ms | 1.17× [1.11, 1.22] |
| `types` alone, cold | 47 ms | 1,005 of 1,005 | TSRS | 31 ms | 0.62× [0.58, 0.73] | 79 ms | 1.58× [1.45, 1.72] |
| `check`, nothing changed | 9 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 41 ms | 4.41× [3.81, 4.64] | 75 ms | 8.05× [6.27, 9.40] |
| `check` after editing a shared file | 21 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 40 ms | 1.90× [1.60, 2.13] | 118 ms | 5.40× [5.02, 5.99] |
| `check` after editing inside a function of a shared file | 22 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 1.80× [1.75, 1.88] | 92 ms | 4.29× [3.93, 5.05] |
| `check` after adding a field to a type other files use | 41 ms | 689 of 5,027 | `typos`, OXC, declarations, TSRS | 43 ms | 1.05× [0.95, 1.08], inconclusive | 115 ms | 2.80× [2.57, 3.04] |
| `check` after editing a leaf file | 29 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 40 ms | 1.45× [1.38, 1.51] | 97 ms | 3.45× [3.22, 3.84] |
| the same, daemon running | 13 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 40 ms | 2.99× [2.89, 3.25] | 100 ms | 7.64× [7.44, 8.71] |
| `check` in a fresh checkout, cache shared | 13 ms | 0 of 5,027 | — | — | — | — | — |
| `test`, cold | 57 ms | 200 of 200 | `bun test --isolate` (all 200) | 56 ms | 0.99× [0.95, 1.05], inconclusive | — | — |
| `test --sealed`, cold, as CI runs it | 132 ms | 200 of 200 | `bun test --isolate` (all 200) | 56 ms | 0.43× [0.37, 0.45] | — | — |
| `test`, nothing changed | 13 ms | 0 of 200 | `bun test --isolate` (all 200) | 56 ms | 4.44× [4.38, 4.74] | — | — |
| `test` in a fresh checkout, cache shared | 17 ms | 0 of 200 | — | — | — | — | — |
| `test` after editing a shared file | 31 ms | 58 of 200 | `bun test --isolate` (all 200) | 55 ms | 1.82× [1.81, 1.88] | — | — |
| `test --sealed` after editing a shared file | 95 ms | 168 of 200 | `bun test --isolate` (all 200) | 56 ms | 0.60× [0.55, 0.62] | — | — |
| `test` after editing a leaf file | 13 ms | 0 of 200 | `bun test --isolate` (all 200) | 60 ms | 4.77× [4.43, 4.79] | — | — |
| `test` after editing a producer reached by one test | 22 ms | 1 of 200 | `bun test --isolate` (all 200) | 58 ms | 2.61× [2.54, 2.79] | — | — |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 466 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 319 ms | 0.68× [0.56, 0.70] | 464 ms | 0.95× [0.95, 1.01], inconclusive |
| `types` alone, cold | 260 ms | 10,050 of 10,050 | TSRS | 162 ms | 0.60× [0.57, 0.65] | 491 ms | 1.83× [1.62, 2.10] |
| `check`, nothing changed | 28 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 332 ms | 11.81× [10.84, 12.82] | 441 ms | 16.25× [15.05, 17.02] |
| `check` after editing a shared file | 119 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 303 ms | 2.56× [2.44, 2.93] | 945 ms | 7.48× [7.09, 8.17] |
| `check` after editing inside a function of a shared file | 125 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 323 ms | 2.52× [2.20, 2.77] | 596 ms | 4.86× [3.95, 5.04] |
| `check` after adding a field to a type other files use | 253 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS | 301 ms | 1.23× [1.16, 1.40] | 884 ms | 3.57× [3.19, 4.08] |
| `check` after editing a leaf file | 96 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 307 ms | 3.33× [3.03, 3.41] | 712 ms | 7.70× [7.14, 8.00] |
| the same, daemon running | 49 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 312 ms | 6.51× [5.80, 6.70] | 718 ms | 14.73× [12.60, 15.29] |
| `check` in a fresh checkout, cache shared | 45 ms | 0 of 50,252 | — | — | — | — | — |
| `test`, cold | 272 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 616 ms | 2.27× [2.20, 2.34] | — | — |
| `test --sealed`, cold, as CI runs it | 1.07 s | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 610 ms | 0.57× [0.56, 0.58] | — | — |
| `test`, nothing changed | 79 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 608 ms | 7.64× [7.53, 7.72] | — | — |
| `test` in a fresh checkout, cache shared | 116 ms | 0 of 2,000 | — | — | — | — | — |
| `test` after editing a shared file | 198 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 610 ms | 3.10× [2.97, 3.16] | — | — |
| `test --sealed` after editing a shared file | 996 ms | 1,848 of 2,000 | `bun test --isolate` (all 2,000) | 608 ms | 0.61× [0.60, 0.62] | — | — |
| `test` after editing a leaf file | 79 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 603 ms | 7.63× [7.58, 7.65] | — | — |
| `test` after editing a producer reached by one test | 101 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 608 ms | 6.18× [5.70, 6.37] | — | — |

</details>
<!-- benchmarks:end -->

## Windows, against the tools run directly

The first tables use Bun. The Vitest tables cover the same edits in a workspace configured for Vitest.

<!-- windows:start -->
_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on AMD Ryzen 9 9950X3D 16-Core Processor (32 available CPUs, MSYS_NT-10.0-26300 3.6.12-7ca9ca52.x86_64, job limit 32), source snapshot `573b41b0bd174838355d26f102b144f9b2eb5ec0`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](windows.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: |
| `check`, cold | 287 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 200 ms | 0.67× [0.62, 0.79] |
| `types` alone, cold | 241 ms | 1,005 of 1,005 | TSRS | 192 ms | 0.74× [0.45, 0.85] |
| `check`, nothing changed | 122 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 241 ms | 1.98× [1.64, 2.40] |
| `check` after editing a shared file | 185 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 183 ms | 1.01× [0.89, 1.06], inconclusive |
| `check` after editing inside a function of a shared file | 136 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 161 ms | 1.21× [1.16, 1.22] |
| `check` after adding a field to a type other files use | 218 ms | 689 of 5,027 | `typos`, OXC, declarations, TSRS | 164 ms | 0.74× [0.68, 0.76] |
| `check` after editing a leaf file | 194 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 156 ms | 0.81× [0.74, 0.86] |
| the same, daemon running | 944 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 185 ms | 0.20× [0.08, 0.79] |
| `check` in a fresh checkout, cache shared | 123 ms | 0 of 5,027 | — | — | — |
| `test`, cold | 365 ms | 200 of 200 | `bun test --isolate` (all 200) | 449 ms | 1.07× [0.97, 1.63], inconclusive |
| `test`, nothing changed | 86 ms | 0 of 200 | `bun test --isolate` (all 200) | 397 ms | 4.33× [4.24, 4.94] |
| `test` in a fresh checkout, cache shared | 184 ms | 0 of 200 | — | — | — |
| `test` after editing a shared file | 277 ms | 58 of 200 | `bun test --isolate` (all 200) | 434 ms | 1.51× [1.26, 1.59] |
| `test` after editing a leaf file | 89 ms | 0 of 200 | `bun test --isolate` (all 200) | 389 ms | 4.38× [4.23, 4.80] |
| `test` after editing a producer reached by one test | 334 ms | 1 of 200 | `bun test --isolate` (all 200) | 498 ms | 1.61× [1.25, 1.85] |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: |
| `check`, cold | 1.08 s | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 1.21 s | 1.04× [0.91, 1.30], inconclusive |
| `types` alone, cold | 751 ms | 10,050 of 10,050 | TSRS | 1.05 s | 1.40× [1.11, 1.48] |
| `check`, nothing changed | 198 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 913 ms | 4.30× [3.12, 4.38] |
| `check` after editing a shared file | 547 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 761 ms | 1.42× [1.36, 1.44] |
| `check` after editing inside a function of a shared file | 855 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 1.25 s | 1.52× [1.17, 1.57] |
| `check` after adding a field to a type other files use | 1.13 s | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS | 949 ms | 0.88× [0.74, 0.90] |
| `check` after editing a leaf file | 443 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 742 ms | 1.67× [1.65, 1.85] |
| the same, daemon running | 318 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 824 ms | 2.58× [1.75, 2.80] |
| `check` in a fresh checkout, cache shared | 314 ms | 0 of 50,252 | — | — | — |
| `test`, cold | 829 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 3.94 s | 4.51× [4.05, 4.93] |
| `test`, nothing changed | 347 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 4.27 s | 13.78× [11.23, 17.71] |
| `test` in a fresh checkout, cache shared | 359 ms | 0 of 2,000 | — | — | — |
| `test` after editing a shared file | 786 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 3.80 s | 4.73× [4.63, 5.14] |
| `test` after editing a leaf file | 243 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 3.42 s | 14.15× [13.46, 15.36] |
| `test` after editing a producer reached by one test | 430 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 5.11 s | 9.67× [8.16, 12.50] |
<!-- windows:end -->

### With Vitest

Seven paired rounds on Windows with Vitest 3.2.7. Running Vitest directly runs the whole suite. The single-test
edit changes a producer with one dependent test. Brackets show the 95% bootstrap interval for the paired ratio.

#### 10,051 files in 250 units, 2,000 Vitest files

| Situation | Sergeant | Tests rerun | Direct Vitest | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| `test`, cold | 141.05 s | 2,000 of 2,000 | 75.47 s | 0.48× [0.34, 0.65] |
| `test`, nothing changed | 441 ms | 0 of 2,000 | 56.96 s | 123.47× [111.63, 142.08] |
| `test` in a fresh checkout, cache shared | 572 ms | 0 of 2,000 | — | — |
| `test` after editing a shared file | 37.20 s | 685 of 2,000 | 58.02 s | 1.57× [1.49, 1.61] |
| `test` after editing a leaf file | 470 ms | 0 of 2,000 | 54.07 s | 111.55× [105.97, 125.74] |
| `test` after editing a producer reached by one test | 2.96 s | 1 of 2,000 | 75.34 s | 24.81× [6.45, 27.99] |

#### 1,006 files in 25 units, 200 Vitest files

| Situation | Sergeant | Tests rerun | Direct Vitest | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| `test`, cold | 13.49 s | 200 of 200 | 8.23 s | 0.58× [0.50, 0.68] |
| `test`, nothing changed | 150 ms | 0 of 200 | 8.66 s | 62.20× [57.65, 71.02] |
| `test` in a fresh checkout, cache shared | 146 ms | 0 of 200 | — | — |
| `test` after editing a shared file | 5.59 s | 58 of 200 | 9.31 s | 1.54× [1.31, 1.93] |
| `test` after editing a leaf file | 107 ms | 0 of 200 | 8.33 s | 64.62× [56.99, 74.53] |
| `test` after editing a producer reached by one test | 2.73 s | 1 of 200 | 8.26 s | 2.83× [2.40, 3.52] |

## Machines and raw timings

All five files record Sergeant 0.34.1 at `573b41b0` on 27 December 2026. Linux ran each suite separately.
Ubuntu ran in OrbStack on an Apple M5 Mac. The container had three CPUs and 11 GiB of memory.
Windows ran other jobs during these measurements. Compare tools within one run.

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
