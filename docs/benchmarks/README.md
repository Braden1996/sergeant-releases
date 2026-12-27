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

We used an optimized Windows x64 build at `6033aa96` and selected one library per project. Every run reported
existing rule violations and exited with code 1. These comparisons test repeatability. We did not run the projects'
own test suites or compare against an independent checker.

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

We also compared commands on Ubuntu 24.04 ARM64 in OrbStack on 27 December 2026. The container had two CPUs
and 6 GiB of memory. We ran the development build at `1570e68c` with two jobs. We compared a warm run and a
daemon run separately with a fresh cache for each check and test. This used different commits from the Windows run.

| Project | Exact matches | Other outcomes |
| --- | ---: | --- |
| RbxUtil | 36 of 36 | All the commands reported existing problems. |
| Tower | 12 of 12 | Both independent offline Cargo runs failed, so they could not establish a reference answer. |
| XState | 0 of 36 | 18 tests differed only in absolute checkout paths. 18 checks stopped at an unsupported formatter option. |

The [recorded comparisons](ubuntu-replay.csv) include timings and exit codes. The two rows marked `truth`
are the independent Cargo attempts, outside the 84 comparisons. All commands returned nonzero exit codes.
These results give no estimate of the time to complete a passing build.

## While files change

We ran [the save stress test](save-storm.txt) on 27 December 2026 using optimized builds for Windows x64
(`6033aa96`), macOS arm64 and Ubuntu arm64 (`765d6e6f`). Each of four worktrees saved a file every 1.5 seconds,
for 32 saves in total. In the slow case, each check deliberately takes three seconds. Each cell shows the peak
sampled memory across the processes and the time to settle after the last save.

| Machine | Check on save off | Check on save on | Slow check |
| --- | ---: | ---: | ---: |
| Windows, Ryzen 9 9950X3D | 810 MiB / 0.4 s | 1,130 MiB / 0.3 s | 1,818 MiB / 8.5 s |
| macOS, Apple M5 | 278 MiB / 0.1 s | 568 MiB / 0.1 s | 927 MiB / 9.4 s |
| Ubuntu in OrbStack, two CPUs and 11 GiB | 385 MiB / 0.1 s | 684 MiB / 0.1 s | 1,926 MiB / 11.0 s |

All six single- and four-worktree runs passed. Checks agreed with an empty cache. One second after shutdown,
a fresh process scan found none of the sampled daemons or children still running. Short-lived children can fall
between samples. Windows counts the larger of working set and private commit for each process. The other systems
count resident memory. Compare the settings on the same machine.

The slow case varies with load. An earlier Windows run at `518e845c` reached 2,255 MiB and took 22.4 seconds to
settle. Leave check on save off, the default, if background work must stop promptly after a burst of edits.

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

Each time is the median of seven runs on Linux (six on the older Windows run). A ratio compares the other tool with Sergeant in the same run, and is the median of
those on a logarithmic scale. Above 1× means that Sergeant took less time. A cold run starts with an empty cache. A fresh
checkout can use results from another checkout. A dash means that we did not run that combination.

Know these points before you compare:

- **The layout suits Sergeant.** The workspaces have clear package boundaries, and every export states its type. In code
  with inferred export types, Sergeant checks more files after an edit.
- **The other build systems keep one result per package.** That is how they work by default. You can configure most of
  them to rerun less.
- **moon does extra work here.** The harness lists every reachable source file as an input for moon. This can add time to
  a run where little changed.
- **Compare tools within one table only.** The Linux and Windows machines are different.

## Where Sergeant is slower

On the large Linux workspace:

- A first check with an empty cache took 406 ms. Running the same tools directly took 274 ms. In the rivals run,
  Turborepo with one root task took 294 ms against 327 ms.
- A first typecheck with an empty cache took 291 ms. Running the type checker directly took 190 ms.
- A test run with nothing changed took 66 ms. Turborepo took 55 ms.
- A sealed test run (`test --sealed`), where Sergeant sandboxes each test in a Linux user namespace, took 1.83 s cold
  and 1.66 s after a shared edit (1.39 s and 1.76 s in the rivals run). Unsealed direct Bun took 795 ms and 786 ms, and
  Turborepo took 414 ms and 469 ms.

## Linux, against other build systems

<!-- rivals:start -->
| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 327 ms | 3.15 s<br><sub>10.03× [9.91, 10.74]</sub> | 294 ms<br><sub>0.91× [0.87, 1.00]</sub> | 6.44 s<br><sub>20.21× [19.20, 21.04]</sub> | 6.18 s<br><sub>19.48× [18.11, 19.86]</sub> | 5.47 s<br><sub>17.30× [16.13, 20.29]</sub> |
| `check`, nothing changed | 20 ms | 49 ms<br><sub>2.43× [2.05, 2.60]</sub> | 60 ms<br><sub>3.09× [2.85, 3.14]</sub> | 294 ms<br><sub>14.51× [13.01, 15.13]</sub> | 3.46 s<br><sub>169.93× [141.66, 184.52]</sub> | 108 ms<br><sub>5.96× [4.83, 6.53]</sub> |
| `check` after editing a shared file | 83 ms | 3.14 s<br><sub>36.59× [33.68, 43.67]</sub> | 284 ms<br><sub>3.50× [3.25, 3.76]</sub> | 6.42 s<br><sub>73.72× [72.42, 83.29]</sub> | 6.08 s<br><sub>73.05× [67.94, 78.36]</sub> | 3.42 s<br><sub>41.08× [40.72, 43.42]</sub> |
| `check` after editing inside a function of a shared file | 87 ms | 3.13 s<br><sub>35.94× [34.84, 38.88]</sub> | 285 ms<br><sub>3.53× [3.11, 4.07]</sub> | 7.02 s<br><sub>76.90× [76.15, 83.78]</sub> | 6.22 s<br><sub>69.82× [68.48, 77.73]</sub> | 3.64 s<br><sub>41.22× [38.66, 42.08]</sub> |
| `check` after adding a field to a type other files use | 224 ms | 3.39 s<br><sub>14.53× [13.38, 14.95]</sub> | 300 ms<br><sub>1.37× [1.11, 1.46]</sub> | 7.30 s<br><sub>31.20× [30.17, 32.80]</sub> | 6.59 s<br><sub>29.00× [27.59, 32.07]</sub> | 3.99 s<br><sub>16.89× [16.37, 17.32]</sub> |
| `check` after editing a leaf file | 71 ms | 125 ms<br><sub>1.67× [1.64, 1.79]</sub> | 271 ms<br><sub>3.80× [3.58, 3.93]</sub> | 451 ms<br><sub>6.35× [5.98, 7.16]</sub> | 3.56 s<br><sub>51.21× [48.27, 51.39]</sub> | 200 ms<br><sub>2.67× [2.48, 3.19]</sub> |
| `check` in a fresh checkout, cache shared | 38 ms | 88 ms<br><sub>2.33× [2.13, 2.38]</sub> | 68 ms<br><sub>1.83× [1.69, 1.97]</sub> | — | — | 4.74 s<br><sub>126.51× [121.85, 130.77]</sub> |
| `test`, cold | 211 ms | 408 ms<br><sub>2.10× [1.82, 2.39]</sub> | 725 ms<br><sub>3.51× [3.30, 3.82]</sub> | 3.82 s<br><sub>19.44× [17.62, 19.80]</sub> | 4.26 s<br><sub>20.60× [20.14, 21.99]</sub> | 10.83 s<br><sub>52.37× [48.86, 54.18]</sub> |
| `test --sealed`, cold, as CI runs it | 1.39 s | 414 ms<br><sub>0.30× [0.27, 0.32]</sub> | 734 ms<br><sub>0.54× [0.49, 0.55]</sub> | 3.99 s<br><sub>2.99× [2.57, 3.03]</sub> | 4.37 s<br><sub>3.01× [2.86, 3.44]</sub> | 10.73 s<br><sub>7.45× [7.36, 8.06]</sub> |
| `test`, nothing changed | 66 ms | 55 ms<br><sub>0.77× [0.60, 0.98]</sub> | 68 ms<br><sub>0.96× [0.91, 1.13], inconclusive</sub> | 391 ms<br><sub>5.93× [4.89, 8.04]</sub> | 3.96 s<br><sub>55.29× [49.44, 65.76]</sub> | 175 ms<br><sub>2.41× [2.29, 3.36]</sub> |
| `test` in a fresh checkout, cache shared | 91 ms | 88 ms<br><sub>1.02× [0.84, 1.14], inconclusive</sub> | 78 ms<br><sub>0.81× [0.79, 0.92]</sub> | — | — | 12.14 s<br><sub>130.34× [121.78, 139.71]</sub> |
| `test` after editing a shared file | 206 ms | 448 ms<br><sub>2.39× [1.90, 2.62]</sub> | 771 ms<br><sub>3.67× [3.47, 4.13]</sub> | 4.49 s<br><sub>22.41× [17.66, 25.72]</sub> | 5.19 s<br><sub>24.13× [19.72, 28.27]</sub> | 6.64 s<br><sub>32.24× [28.13, 37.52]</sub> |
| `test --sealed` after editing a shared file | 1.76 s | 469 ms<br><sub>0.26× [0.23, 0.33]</sub> | 781 ms<br><sub>0.45× [0.42, 0.48]</sub> | 4.42 s<br><sub>2.56× [2.37, 2.91]</sub> | 5.28 s<br><sub>3.24× [2.40, 3.55]</sub> | 7.06 s<br><sub>3.87× [3.41, 4.59]</sub> |
| `test` after editing a leaf file | 66 ms | 77 ms<br><sub>1.08× [1.03, 1.27]</sub> | 766 ms<br><sub>11.24× [10.91, 11.33]</sub> | 420 ms<br><sub>5.83× [5.38, 6.60]</sub> | 4.46 s<br><sub>66.81× [53.41, 68.75]</sub> | 243 ms<br><sub>3.66× [3.19, 3.76]</sub> |
| `test` after editing a producer reached by one test | 82 ms | 81 ms<br><sub>1.02× [0.99, 1.05], inconclusive</sub> | 770 ms<br><sub>9.08× [8.62, 10.36]</sub> | 434 ms<br><sub>5.09× [4.62, 5.68]</sub> | 4.30 s<br><sub>52.52× [50.80, 54.67]</sub> | 239 ms<br><sub>2.94× [2.42, 3.17]</sub> |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2026-12-24 on an unknown processor (10 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 10), source snapshot `3004273ba9f5dd11b534219dc89e5e371fba91b8`. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Package checks use tsrs 7.1.0-beta.tsrs1 and isolated tests use Bun 1.4.4. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. A dash marks an unmeasured arm. [Method](#method) · [Raw timings](rivals.json)</sub>

<details>
<summary>Detailed Linux timings against other build systems</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-24 on an unknown processor (10 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 10), source snapshot `3004273ba9f5dd11b534219dc89e5e371fba91b8`. Package checks use tsrs 7.1.0-beta.tsrs1 and tests use Bun 1.4.4 with isolation. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. Time ranges span the fastest to slowest observations. Work counts describe the last round. Sergeant counts check results or test files. Each rival counts unit tasks. A dash marks an unmeasured arm._ [Raw timings and tool fingerprints](rivals.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 56 ms<br><sub>51 ms–90 ms, 5,027 of 5,027 redone</sub> | 332 ms<br><sub>5.68× [5.20, 6.33]</sub><br><sub>320 ms–384 ms, 25 of 25 redone</sub> | 74 ms<br><sub>1.30× [1.21, 1.41]</sub><br><sub>70 ms–86 ms, 1 of 1 redone</sub> | 844 ms<br><sub>14.51× [13.48, 15.60]</sub><br><sub>791 ms–943 ms, 25 of 25 redone</sub> | 530 ms<br><sub>9.42× [8.42, 9.83]</sub><br><sub>529 ms–532 ms, 25 of 25 redone</sub> | 1.81 s<br><sub>31.61× [29.68, 35.66]</sub><br><sub>1.69 s–4.75 s, 25 of 25 redone</sub> |
| `check`, nothing changed | 9 ms<br><sub>8 ms–13 ms, 0 of 5,027 redone</sub> | 21 ms<br><sub>2.23× [1.84, 2.40]</sub><br><sub>20 ms–23 ms, 0 of 25 redone</sub> | 21 ms<br><sub>2.28× [1.73, 2.47]</sub><br><sub>21 ms–26 ms, 0 of 1 redone</sub> | 204 ms<br><sub>21.77× [19.04, 22.25]</sub><br><sub>189 ms–288 ms, 0 of 25 redone</sub> | 225 ms<br><sub>23.96× [17.54, 25.50]</sub><br><sub>219 ms–227 ms, 0 of 25 redone</sub> | 91 ms<br><sub>9.44× [6.89, 10.72]</sub><br><sub>76 ms–146 ms, 0 of 25 redone</sub> |
| `check` after editing a shared file | 21 ms<br><sub>18 ms–28 ms, 5 of 5,027 redone</sub> | 350 ms<br><sub>17.07× [12.94, 18.25]</sub><br><sub>327 ms–400 ms, 25 of 25 redone</sub> | 76 ms<br><sub>3.83× [2.68, 3.84]</sub><br><sub>67 ms–92 ms, 1 of 1 redone</sub> | 874 ms<br><sub>42.61× [35.80, 45.48]</sub><br><sub>815 ms–991 ms, 25 of 25 redone</sub> | 529 ms<br><sub>25.69× [19.84, 28.79]</sub><br><sub>524 ms–531 ms, 25 of 25 redone</sub> | 358 ms<br><sub>17.10× [15.77, 21.70]</sub><br><sub>339 ms–892 ms, 25 of 25 redone</sub> |
| `check` after editing inside a function of a shared file | 21 ms<br><sub>19 ms–26 ms, 5 of 5,027 redone</sub> | 346 ms<br><sub>16.57× [14.91, 17.59]</sub><br><sub>322 ms–425 ms, 25 of 25 redone</sub> | 75 ms<br><sub>3.80× [2.99, 4.24]</sub><br><sub>69 ms–88 ms, 1 of 1 redone</sub> | 926 ms<br><sub>44.40× [40.17, 45.68]</sub><br><sub>893 ms–989 ms, 25 of 25 redone</sub> | 531 ms<br><sub>25.67× [22.98, 27.75]</sub><br><sub>525 ms–635 ms, 25 of 25 redone</sub> | 394 ms<br><sub>19.02× [15.17, 20.11]</sub><br><sub>334 ms–453 ms, 25 of 25 redone</sub> |
| `check` after adding a field to a type other files use | 40 ms<br><sub>36 ms–42 ms, 691 of 5,027 redone</sub> | 334 ms<br><sub>8.97× [7.88, 9.16]</sub><br><sub>322 ms–415 ms, 25 of 25 redone</sub> | 74 ms<br><sub>1.89× [1.81, 2.06]</sub><br><sub>68 ms–90 ms, 1 of 1 redone</sub> | 837 ms<br><sub>22.58× [20.07, 25.31]</sub><br><sub>830 ms–1.19 s, 25 of 25 redone</sub> | 530 ms<br><sub>13.29× [12.71, 14.43]</sub><br><sub>527 ms–645 ms, 25 of 25 redone</sub> | 332 ms<br><sub>8.83× [7.81, 10.26]</sub><br><sub>310 ms–649 ms, 25 of 25 redone</sub> |
| `check` after editing a leaf file | 30 ms<br><sub>25 ms–55 ms, 5 of 5,027 redone</sub> | 95 ms<br><sub>3.35× [2.77, 3.89]</sub><br><sub>87 ms–153 ms, 1 of 25 redone</sub> | 76 ms<br><sub>2.74× [1.97, 3.10]</sub><br><sub>68 ms–139 ms, 1 of 1 redone</sub> | 336 ms<br><sub>12.49× [9.55, 14.16]</sub><br><sub>324 ms–587 ms, 1 of 25 redone</sub> | 327 ms<br><sub>12.20× [9.60, 13.21]</sub><br><sub>324 ms–546 ms, 1 of 25 redone</sub> | 153 ms<br><sub>5.15× [4.11, 6.18]</sub><br><sub>139 ms–212 ms, 1 of 25 redone</sub> |
| `check` in a fresh checkout, cache shared | 15 ms<br><sub>13 ms–18 ms, 0 of 5,027 redone</sub> | 27 ms<br><sub>1.80× [1.57, 2.04]</sub><br><sub>23 ms–32 ms, 0 of 25 redone</sub> | 22 ms<br><sub>1.50× [1.33, 1.57]</sub><br><sub>21 ms–24 ms, 0 of 1 redone</sub> | — | — | 3.85 s<br><sub>260.62× [223.82, 289.46]</sub><br><sub>3.56 s–5.27 s, 0 of 25 redone</sub> |
| `test`, cold | 54 ms<br><sub>50 ms–74 ms, 200 of 200 redone</sub> | 55 ms<br><sub>1.07× [0.88, 1.20], inconclusive</sub><br><sub>52 ms–76 ms, 25 of 25 redone</sub> | 82 ms<br><sub>1.47× [1.36, 1.57]</sub><br><sub>79 ms–84 ms, 1 of 1 redone</sub> | 543 ms<br><sub>10.29× [9.05, 10.78]</sub><br><sub>534 ms–577 ms, 25 of 25 redone</sub> | 327 ms<br><sub>5.54× [4.38, 6.49]</sub><br><sub>220 ms–331 ms, 25 of 25 redone</sub> | 2.07 s<br><sub>39.42× [34.49, 41.45]</sub><br><sub>2.01 s–2.25 s, 25 of 25 redone</sub> |
| `test --sealed`, cold, as CI runs it | 168 ms<br><sub>142 ms–204 ms, 200 of 200 redone</sub> | 62 ms<br><sub>0.37× [0.33, 0.39]</sub><br><sub>55 ms–73 ms, 25 of 25 redone</sub> | 81 ms<br><sub>0.51× [0.45, 0.55]</sub><br><sub>77 ms–128 ms, 1 of 1 redone</sub> | 542 ms<br><sub>3.50× [3.01, 3.83]</sub><br><sub>534 ms–722 ms, 25 of 25 redone</sub> | 328 ms<br><sub>1.85× [1.61, 2.22]</sub><br><sub>219 ms–330 ms, 25 of 25 redone</sub> | 2.20 s<br><sub>13.24× [11.33, 14.92]</sub><br><sub>2.02 s–2.28 s, 25 of 25 redone</sub> |
| `test`, nothing changed | 14 ms<br><sub>12 ms–15 ms, 0 of 200 redone</sub> | 23 ms<br><sub>1.68× [1.49, 1.95]</sub><br><sub>18 ms–32 ms, 0 of 25 redone</sub> | 21 ms<br><sub>1.68× [1.59, 1.77]</sub><br><sub>20 ms–30 ms, 0 of 1 redone</sub> | 204 ms<br><sub>16.26× [14.78, 17.19]</sub><br><sub>183 ms–242 ms, 0 of 25 redone</sub> | 225 ms<br><sub>19.14× [16.21, 23.53]</sub><br><sub>222 ms–333 ms, 0 of 25 redone</sub> | 110 ms<br><sub>7.98× [7.39, 9.47]</sub><br><sub>74 ms–249 ms, 0 of 25 redone</sub> |
| `test` in a fresh checkout, cache shared | 18 ms<br><sub>16 ms–24 ms, 0 of 200 redone</sub> | 28 ms<br><sub>1.42× [1.35, 1.68]</sub><br><sub>24 ms–33 ms, 0 of 25 redone</sub> | 24 ms<br><sub>1.32× [1.10, 1.49]</sub><br><sub>21 ms–31 ms, 0 of 1 redone</sub> | — | — | 4.45 s<br><sub>234.17× [194.90, 292.59]</sub><br><sub>3.93 s–6.00 s, 0 of 25 redone</sub> |
| `test` after editing a shared file | 31 ms<br><sub>29 ms–40 ms, 58 of 200 redone</sub> | 57 ms<br><sub>1.82× [1.64, 1.92]</sub><br><sub>54 ms–62 ms, 25 of 25 redone</sub> | 84 ms<br><sub>2.68× [2.56, 2.89]</sub><br><sub>79 ms–91 ms, 1 of 1 redone</sub> | 611 ms<br><sub>19.76× [17.22, 20.31]</sub><br><sub>584 ms–761 ms, 25 of 25 redone</sub> | 327 ms<br><sub>10.58× [9.22, 10.98]</sub><br><sub>324 ms–328 ms, 25 of 25 redone</sub> | 320 ms<br><sub>10.35× [9.56, 10.64]</sub><br><sub>281 ms–494 ms, 25 of 25 redone</sub> |
| `test --sealed` after editing a shared file | 122 ms<br><sub>113 ms–138 ms, 168 of 200 redone</sub> | 58 ms<br><sub>0.47× [0.46, 0.48]</sub><br><sub>52 ms–64 ms, 25 of 25 redone</sub> | 84 ms<br><sub>0.72× [0.65, 0.73]</sub><br><sub>80 ms–98 ms, 1 of 1 redone</sub> | 580 ms<br><sub>4.92× [4.67, 5.05]</sub><br><sub>561 ms–714 ms, 25 of 25 redone</sub> | 327 ms<br><sub>2.67× [2.39, 2.83]</sub><br><sub>226 ms–329 ms, 25 of 25 redone</sub> | 315 ms<br><sub>2.53× [2.27, 2.80]</sub><br><sub>263 ms–479 ms, 25 of 25 redone</sub> |
| `test` after editing a leaf file | 14 ms<br><sub>12 ms–17 ms, 0 of 200 redone</sub> | 33 ms<br><sub>2.48× [1.96, 2.72]</sub><br><sub>28 ms–40 ms, 1 of 25 redone</sub> | 93 ms<br><sub>6.45× [5.84, 7.51]</sub><br><sub>79 ms–112 ms, 1 of 1 redone</sub> | 291 ms<br><sub>20.35× [19.90, 23.37]</sub><br><sub>268 ms–332 ms, 1 of 25 redone</sub> | 225 ms<br><sub>17.52× [16.10, 24.37]</sub><br><sub>220 ms–332 ms, 1 of 25 redone</sub> | 137 ms<br><sub>10.05× [8.24, 13.53]</sub><br><sub>113 ms–248 ms, 1 of 25 redone</sub> |
| `test` after editing a producer reached by one test | 23 ms<br><sub>20 ms–25 ms, 1 of 200 redone</sub> | 30 ms<br><sub>1.36× [1.24, 1.43]</sub><br><sub>28 ms–34 ms, 1 of 25 redone</sub> | 83 ms<br><sub>3.53× [3.41, 3.96]</sub><br><sub>81 ms–88 ms, 1 of 1 redone</sub> | 278 ms<br><sub>12.27× [11.47, 13.00]</sub><br><sub>272 ms–286 ms, 1 of 25 redone</sub> | 224 ms<br><sub>9.74× [9.34, 10.24]</sub><br><sub>222 ms–227 ms, 1 of 25 redone</sub> | 115 ms<br><sub>5.25× [4.31, 5.45]</sub><br><sub>103 ms–125 ms, 1 of 25 redone</sub> |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 327 ms<br><sub>294 ms–337 ms, 50,252 of 50,252 redone</sub> | 3.15 s<br><sub>10.03× [9.91, 10.74]</sub><br><sub>3.09 s–3.65 s, 250 of 250 redone</sub> | 294 ms<br><sub>0.91× [0.87, 1.00]</sub><br><sub>284 ms–315 ms, 1 of 1 redone</sub> | 6.44 s<br><sub>20.21× [19.20, 21.04]</sub><br><sub>6.15 s–7.08 s, 250 of 250 redone</sub> | 6.18 s<br><sub>19.48× [18.11, 19.86]</sub><br><sub>5.86 s–7.21 s, 250 of 250 redone</sub> | 5.47 s<br><sub>17.30× [16.13, 20.29]</sub><br><sub>5.14 s–10.10 s, 250 of 250 redone</sub> |
| `check`, nothing changed | 20 ms<br><sub>18 ms–33 ms, 0 of 50,252 redone</sub> | 49 ms<br><sub>2.43× [2.05, 2.60]</sub><br><sub>47 ms–55 ms, 0 of 250 redone</sub> | 60 ms<br><sub>3.09× [2.85, 3.14]</sub><br><sub>58 ms–83 ms, 0 of 1 redone</sub> | 294 ms<br><sub>14.51× [13.01, 15.13]</sub><br><sub>284 ms–346 ms, 0 of 250 redone</sub> | 3.46 s<br><sub>169.93× [141.66, 184.52]</sub><br><sub>3.36 s–3.77 s, 0 of 250 redone</sub> | 108 ms<br><sub>5.96× [4.83, 6.53]</sub><br><sub>99 ms–264 ms, 0 of 250 redone</sub> |
| `check` after editing a shared file | 83 ms<br><sub>77 ms–100 ms, 5 of 50,252 redone</sub> | 3.14 s<br><sub>36.59× [33.68, 43.67]</sub><br><sub>2.99 s–3.42 s, 250 of 250 redone</sub> | 284 ms<br><sub>3.50× [3.25, 3.76]</sub><br><sub>279 ms–339 ms, 1 of 1 redone</sub> | 6.42 s<br><sub>73.72× [72.42, 83.29]</sub><br><sub>6.13 s–7.02 s, 250 of 250 redone</sub> | 6.08 s<br><sub>73.05× [67.94, 78.36]</sub><br><sub>6.07 s–6.28 s, 250 of 250 redone</sub> | 3.42 s<br><sub>41.08× [40.72, 43.42]</sub><br><sub>3.29 s–3.98 s, 250 of 250 redone</sub> |
| `check` after editing inside a function of a shared file | 87 ms<br><sub>79 ms–94 ms, 5 of 50,252 redone</sub> | 3.13 s<br><sub>35.94× [34.84, 38.88]</sub><br><sub>2.97 s–3.28 s, 250 of 250 redone</sub> | 285 ms<br><sub>3.53× [3.11, 4.07]</sub><br><sub>269 ms–439 ms, 1 of 1 redone</sub> | 7.02 s<br><sub>76.90× [76.15, 83.78]</sub><br><sub>6.25 s–7.92 s, 250 of 250 redone</sub> | 6.22 s<br><sub>69.82× [68.48, 77.73]</sub><br><sub>5.87 s–6.59 s, 250 of 250 redone</sub> | 3.64 s<br><sub>41.22× [38.66, 42.08]</sub><br><sub>3.25 s–3.81 s, 250 of 250 redone</sub> |
| `check` after adding a field to a type other files use | 224 ms<br><sub>210 ms–278 ms, 7,156 of 50,252 redone</sub> | 3.39 s<br><sub>14.53× [13.38, 14.95]</sub><br><sub>3.05 s–3.79 s, 250 of 250 redone</sub> | 300 ms<br><sub>1.37× [1.11, 1.46]</sub><br><sub>282 ms–388 ms, 1 of 1 redone</sub> | 7.30 s<br><sub>31.20× [30.17, 32.80]</sub><br><sub>6.46 s–8.49 s, 250 of 250 redone</sub> | 6.59 s<br><sub>29.00× [27.59, 32.07]</sub><br><sub>6.37 s–7.29 s, 250 of 250 redone</sub> | 3.99 s<br><sub>16.89× [16.37, 17.32]</sub><br><sub>3.55 s–4.28 s, 250 of 250 redone</sub> |
| `check` after editing a leaf file | 71 ms<br><sub>64 ms–86 ms, 5 of 50,252 redone</sub> | 125 ms<br><sub>1.67× [1.64, 1.79]</sub><br><sub>113 ms–150 ms, 1 of 250 redone</sub> | 271 ms<br><sub>3.80× [3.58, 3.93]</sub><br><sub>243 ms–303 ms, 1 of 1 redone</sub> | 451 ms<br><sub>6.35× [5.98, 7.16]</sub><br><sub>443 ms–538 ms, 1 of 250 redone</sub> | 3.56 s<br><sub>51.21× [48.27, 51.39]</sub><br><sub>3.37 s–3.87 s, 1 of 250 redone</sub> | 200 ms<br><sub>2.67× [2.48, 3.19]</sub><br><sub>170 ms–442 ms, 1 of 250 redone</sub> |
| `check` in a fresh checkout, cache shared | 38 ms<br><sub>35 ms–44 ms, 0 of 50,252 redone</sub> | 88 ms<br><sub>2.33× [2.13, 2.38]</sub><br><sub>75 ms–96 ms, 0 of 250 redone</sub> | 68 ms<br><sub>1.83× [1.69, 1.97]</sub><br><sub>66 ms–839 ms, 0 of 1 redone</sub> | — | — | 4.74 s<br><sub>126.51× [121.85, 130.77]</sub><br><sub>4.38 s–10.23 s, 0 of 250 redone</sub> |
| `test`, cold | 211 ms<br><sub>185 ms–230 ms, 2,000 of 2,000 redone</sub> | 408 ms<br><sub>2.10× [1.82, 2.39]</sub><br><sub>375 ms–632 ms, 250 of 250 redone</sub> | 725 ms<br><sub>3.51× [3.30, 3.82]</sub><br><sub>682 ms–826 ms, 1 of 1 redone</sub> | 3.82 s<br><sub>19.44× [17.62, 19.80]</sub><br><sub>3.70 s–4.27 s, 250 of 250 redone</sub> | 4.26 s<br><sub>20.60× [20.14, 21.99]</sub><br><sub>4.06 s–5.18 s, 250 of 250 redone</sub> | 10.83 s<br><sub>52.37× [48.86, 54.18]</sub><br><sub>10.32 s–11.67 s, 250 of 250 redone</sub> |
| `test --sealed`, cold, as CI runs it | 1.39 s<br><sub>1.28 s–1.55 s, 2,000 of 2,000 redone</sub> | 414 ms<br><sub>0.30× [0.27, 0.32]</sub><br><sub>373 ms–500 ms, 250 of 250 redone</sub> | 734 ms<br><sub>0.54× [0.49, 0.55]</sub><br><sub>705 ms–762 ms, 1 of 1 redone</sub> | 3.99 s<br><sub>2.99× [2.57, 3.03]</sub><br><sub>3.71 s–4.20 s, 250 of 250 redone</sub> | 4.37 s<br><sub>3.01× [2.86, 3.44]</sub><br><sub>4.15 s–4.68 s, 250 of 250 redone</sub> | 10.73 s<br><sub>7.45× [7.36, 8.06]</sub><br><sub>9.98 s–11.52 s, 250 of 250 redone</sub> |
| `test`, nothing changed | 66 ms<br><sub>60 ms–99 ms, 0 of 2,000 redone</sub> | 55 ms<br><sub>0.77× [0.60, 0.98]</sub><br><sub>49 ms–99 ms, 0 of 250 redone</sub> | 68 ms<br><sub>0.96× [0.91, 1.13], inconclusive</sub><br><sub>60 ms–91 ms, 0 of 1 redone</sub> | 391 ms<br><sub>5.93× [4.89, 8.04]</sub><br><sub>319 ms–794 ms, 0 of 250 redone</sub> | 3.96 s<br><sub>55.29× [49.44, 65.76]</sub><br><sub>3.46 s–4.88 s, 0 of 250 redone</sub> | 175 ms<br><sub>2.41× [2.29, 3.36]</sub><br><sub>126 ms–383 ms, 0 of 250 redone</sub> |
| `test` in a fresh checkout, cache shared | 91 ms<br><sub>80 ms–677 ms, 0 of 2,000 redone</sub> | 88 ms<br><sub>1.02× [0.84, 1.14], inconclusive</sub><br><sub>82 ms–124 ms, 0 of 250 redone</sub> | 78 ms<br><sub>0.81× [0.79, 0.92]</sub><br><sub>65 ms–91 ms, 0 of 1 redone</sub> | — | — | 12.14 s<br><sub>130.34× [121.78, 139.71]</sub><br><sub>10.55 s–15.95 s, 0 of 250 redone</sub> |
| `test` after editing a shared file | 206 ms<br><sub>168 ms–300 ms, 685 of 2,000 redone</sub> | 448 ms<br><sub>2.39× [1.90, 2.62]</sub><br><sub>398 ms–570 ms, 250 of 250 redone</sub> | 771 ms<br><sub>3.67× [3.47, 4.13]</sub><br><sub>728 ms–894 ms, 1 of 1 redone</sub> | 4.49 s<br><sub>22.41× [17.66, 25.72]</sub><br><sub>4.32 s–4.77 s, 250 of 250 redone</sub> | 5.19 s<br><sub>24.13× [19.72, 28.27]</sub><br><sub>4.97 s–5.88 s, 250 of 250 redone</sub> | 6.64 s<br><sub>32.24× [28.13, 37.52]</sub><br><sub>5.69 s–7.61 s, 250 of 250 redone</sub> |
| `test --sealed` after editing a shared file | 1.76 s<br><sub>1.54 s–2.49 s, 1,848 of 2,000 redone</sub> | 469 ms<br><sub>0.26× [0.23, 0.33]</sub><br><sub>413 ms–611 ms, 250 of 250 redone</sub> | 781 ms<br><sub>0.45× [0.42, 0.48]</sub><br><sub>749 ms–932 ms, 1 of 1 redone</sub> | 4.42 s<br><sub>2.56× [2.37, 2.91]</sub><br><sub>4.17 s–5.23 s, 250 of 250 redone</sub> | 5.28 s<br><sub>3.24× [2.40, 3.55]</sub><br><sub>5.07 s–6.29 s, 250 of 250 redone</sub> | 7.06 s<br><sub>3.87× [3.41, 4.59]</sub><br><sub>5.55 s–8.11 s, 250 of 250 redone</sub> |
| `test` after editing a leaf file | 66 ms<br><sub>62 ms–123 ms, 0 of 2,000 redone</sub> | 77 ms<br><sub>1.08× [1.03, 1.27]</sub><br><sub>70 ms–126 ms, 1 of 250 redone</sub> | 766 ms<br><sub>11.24× [10.91, 11.33]</sub><br><sub>717 ms–939 ms, 1 of 1 redone</sub> | 420 ms<br><sub>5.83× [5.38, 6.60]</sub><br><sub>387 ms–450 ms, 1 of 250 redone</sub> | 4.46 s<br><sub>66.81× [53.41, 68.75]</sub><br><sub>4.16 s–4.56 s, 1 of 250 redone</sub> | 243 ms<br><sub>3.66× [3.19, 3.76]</sub><br><sub>187 ms–444 ms, 1 of 250 redone</sub> |
| `test` after editing a producer reached by one test | 82 ms<br><sub>76 ms–119 ms, 1 of 2,000 redone</sub> | 81 ms<br><sub>1.02× [0.99, 1.05], inconclusive</sub><br><sub>80 ms–127 ms, 1 of 250 redone</sub> | 770 ms<br><sub>9.08× [8.62, 10.36]</sub><br><sub>710 ms–832 ms, 1 of 1 redone</sub> | 434 ms<br><sub>5.09× [4.62, 5.68]</sub><br><sub>388 ms–480 ms, 1 of 250 redone</sub> | 4.30 s<br><sub>52.52× [50.80, 54.67]</sub><br><sub>4.08 s–4.58 s, 1 of 250 redone</sub> | 239 ms<br><sub>2.94× [2.42, 3.17]</sub><br><sub>202 ms–266 ms, 1 of 250 redone</sub> |

</details>
<!-- rivals:end -->

## Linux, against the tools run directly

"Directly" means every file, with no build system. The `tsgo` columns cover types only.

<!-- benchmarks:start -->
With no edits, Sergeant reused all 50,252 check results in 26 ms, versus 259 ms for the direct pipeline run afresh. Sergeant reused results for all 2,000 test files in 76 ms, while direct Bun ran those files in 797 ms. Times are medians.

| Situation | Sergeant | Work redone | Direct tool and time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| `check`, cold | 406 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS 274 ms | 0.68× [0.66, 0.72] | 464 ms | 1.12× [1.08, 1.19] |
| `types` alone, cold | 291 ms | 10,050 of 10,050 | TSRS 190 ms | 0.67× [0.57, 0.68] | 473 ms | 1.61× [1.55, 1.81] |
| `check`, nothing changed | 26 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS 259 ms | 10.33× [9.33, 10.79] | 458 ms | 18.63× [15.93, 19.44] |
| `check` after editing a shared file | 98 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 262 ms | 2.77× [2.73, 2.79] | 973 ms | 10.19× [9.35, 11.09] |
| `check` after editing inside a function of a shared file | 105 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 273 ms | 2.62× [2.58, 2.79] | 678 ms | 6.49× [6.42, 7.23] |
| `check` after adding a field to a type other files use | 236 ms | 7,156 of 50,252 | `typos`, OXC, declarations, TSRS 268 ms | 1.12× [1.04, 1.15] | 969 ms | 4.04× [3.43, 4.24] |
| `check` after editing a leaf file | 86 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 254 ms | 2.93× [2.89, 3.03] | 807 ms | 9.55× [9.16, 9.84] |
| the same, daemon running | 49 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 272 ms | 5.55× [5.06, 5.77] | 802 ms | 16.35× [14.64, 16.51] |
| `check` in a fresh checkout, cache shared | 44 ms | 0 of 50,252 | — | — | — | — |
| `test`, cold | 232 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 797 ms | 3.50× [2.98, 3.54] | — | — |
| `test --sealed`, cold, as CI runs it | 1.83 s | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 795 ms | 0.43× [0.43, 0.44] | — | — |
| `test`, nothing changed | 76 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 797 ms | 10.43× [10.35, 10.51] | — | — |
| `test` in a fresh checkout, cache shared | 100 ms | 0 of 2,000 | — | — | — | — |
| `test` after editing a shared file | 218 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) 802 ms | 3.82× [3.49, 4.44] | — | — |
| `test --sealed` after editing a shared file | 1.66 s | 1,848 of 2,000 | `bun test --isolate` (all 2,000) 786 ms | 0.48× [0.46, 0.50] | — | — |
| `test` after editing a leaf file | 73 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 802 ms | 10.77× [9.90, 11.50] | — | — |
| `test` after editing a producer reached by one test | 73 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) 620 ms | 8.79× [8.47, 8.83] | — | — |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2026-12-24 on an unknown processor (10 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 10), source snapshot `3004273ba9f5dd11b534219dc89e5e371fba91b8`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. [Method](#method) · [Raw timings](results.json)</sub>

<details>
<summary>Detailed Linux timings against the direct tools</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-24 on an unknown processor (10 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 10), source snapshot `3004273ba9f5dd11b534219dc89e5e371fba91b8`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](results.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 75 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 60 ms | 0.80× [0.75, 0.96] | 101 ms | 1.34× [1.21, 1.50] |
| `types` alone, cold | 52 ms | 1,005 of 1,005 | TSRS | 54 ms | 0.97× [0.94, 1.05], inconclusive | 93 ms | 1.73× [1.60, 1.99] |
| `check`, nothing changed | 11 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 61 ms | 5.65× [4.63, 6.36] | 98 ms | 9.22× [7.88, 9.92] |
| `check` after editing a shared file | 24 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 61 ms | 2.52× [2.25, 2.69] | 130 ms | 5.55× [5.14, 6.34] |
| `check` after editing inside a function of a shared file | 24 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 62 ms | 2.60× [2.47, 2.85] | 119 ms | 4.95× [4.77, 5.78] |
| `check` after adding a field to a type other files use | 48 ms | 691 of 5,027 | `typos`, OXC, declarations, TSRS | 61 ms | 1.25× [1.21, 1.30] | 137 ms | 3.10× [2.68, 3.26] |
| `check` after editing a leaf file | 33 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 60 ms | 1.85× [1.72, 1.90] | 135 ms | 4.24× [3.50, 4.51] |
| the same, daemon running | 17 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 61 ms | 3.53× [2.43, 4.12] | 125 ms | 7.24× [5.63, 9.08] |
| `check` in a fresh checkout, cache shared | 16 ms | 0 of 5,027 | — | — | — | — | — |
| `test`, cold | 68 ms | 200 of 200 | `bun test --isolate` (all 200) | 75 ms | 1.08× [1.02, 1.14] | — | — |
| `test --sealed`, cold, as CI runs it | 237 ms | 200 of 200 | `bun test --isolate` (all 200) | 85 ms | 0.39× [0.35, 0.42] | — | — |
| `test`, nothing changed | 16 ms | 0 of 200 | `bun test --isolate` (all 200) | 72 ms | 4.62× [4.53, 4.98] | — | — |
| `test` in a fresh checkout, cache shared | 18 ms | 0 of 200 | — | — | — | — | — |
| `test` after editing a shared file | 39 ms | 58 of 200 | `bun test --isolate` (all 200) | 74 ms | 1.91× [1.75, 1.96] | — | — |
| `test --sealed` after editing a shared file | 158 ms | 168 of 200 | `bun test --isolate` (all 200) | 78 ms | 0.48× [0.46, 0.51] | — | — |
| `test` after editing a leaf file | 16 ms | 0 of 200 | `bun test --isolate` (all 200) | 72 ms | 4.71× [4.22, 5.09] | — | — |
| `test` after editing a producer reached by one test | 25 ms | 1 of 200 | `bun test --isolate` (all 200) | 73 ms | 2.82× [2.60, 3.05] | — | — |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 406 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 274 ms | 0.68× [0.66, 0.72] | 464 ms | 1.12× [1.08, 1.19] |
| `types` alone, cold | 291 ms | 10,050 of 10,050 | TSRS | 190 ms | 0.67× [0.57, 0.68] | 473 ms | 1.61× [1.55, 1.81] |
| `check`, nothing changed | 26 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 259 ms | 10.33× [9.33, 10.79] | 458 ms | 18.63× [15.93, 19.44] |
| `check` after editing a shared file | 98 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 262 ms | 2.77× [2.73, 2.79] | 973 ms | 10.19× [9.35, 11.09] |
| `check` after editing inside a function of a shared file | 105 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 273 ms | 2.62× [2.58, 2.79] | 678 ms | 6.49× [6.42, 7.23] |
| `check` after adding a field to a type other files use | 236 ms | 7,156 of 50,252 | `typos`, OXC, declarations, TSRS | 268 ms | 1.12× [1.04, 1.15] | 969 ms | 4.04× [3.43, 4.24] |
| `check` after editing a leaf file | 86 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 254 ms | 2.93× [2.89, 3.03] | 807 ms | 9.55× [9.16, 9.84] |
| the same, daemon running | 49 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 272 ms | 5.55× [5.06, 5.77] | 802 ms | 16.35× [14.64, 16.51] |
| `check` in a fresh checkout, cache shared | 44 ms | 0 of 50,252 | — | — | — | — | — |
| `test`, cold | 232 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 797 ms | 3.50× [2.98, 3.54] | — | — |
| `test --sealed`, cold, as CI runs it | 1.83 s | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 795 ms | 0.43× [0.43, 0.44] | — | — |
| `test`, nothing changed | 76 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 797 ms | 10.43× [10.35, 10.51] | — | — |
| `test` in a fresh checkout, cache shared | 100 ms | 0 of 2,000 | — | — | — | — | — |
| `test` after editing a shared file | 218 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 802 ms | 3.82× [3.49, 4.44] | — | — |
| `test --sealed` after editing a shared file | 1.66 s | 1,848 of 2,000 | `bun test --isolate` (all 2,000) | 786 ms | 0.48× [0.46, 0.50] | — | — |
| `test` after editing a leaf file | 73 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 802 ms | 10.77× [9.90, 11.50] | — | — |
| `test` after editing a producer reached by one test | 73 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 620 ms | 8.79× [8.47, 8.83] | — | — |

</details>
<!-- benchmarks:end -->

## Windows, against the tools run directly

These are older results, from Sergeant 0.27.2. We have not measured 0.31 on Windows.

<!-- windows:start -->
_Median elapsed times across 6 rounds (6 cold). Measured 2026-12-19 on AMD Ryzen 9 9950X3D 16-Core Processor (32 available CPUs, MSYS_NT-10.0-26300 3.6.12-7ca9ca52.x86_64, job limit 32), source snapshot `d94a596c693e8308add35bf6461632df31c1fb23`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](windows.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: |
| `check`, cold | 179 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 198 ms | 1.09× [1.01, 1.14] |
| `types` alone, cold | 183 ms | 1,005 of 1,005 | TSRS | 178 ms | 0.97× [0.93, 1.03], inconclusive |
| `check`, nothing changed | 52 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 181 ms | 3.47× [3.37, 4.03] |
| `check` after editing a shared file | 86 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 176 ms | 2.09× [2.04, 2.16] |
| `check` after editing inside a function of a shared file | 83 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 176 ms | 2.12× [2.01, 2.15] |
| `check` after editing a leaf file | 103 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 173 ms | 1.67× [1.63, 1.89] |
| the same, daemon running | 100 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 174 ms | 1.75× [1.70, 1.96] |
| `check` in a fresh checkout, cache shared | 52 ms | 0 of 5,027 | — | — | — |
| `test`, cold | 211 ms | 200 of 200 | `bun test --isolate` (all 200) | 234 ms | 1.10× [1.06, 1.14] |
| `test`, nothing changed | 55 ms | 0 of 200 | `bun test --isolate` (all 200) | 218 ms | 3.98× [3.75, 4.26] |
| `test` in a fresh checkout, cache shared | 62 ms | 0 of 200 | — | — | — |
| `test` after editing a shared file | 169 ms | 58 of 200 | `bun test --isolate` (all 200) | 233 ms | 1.38× [1.32, 1.42] |
| `test` after editing a leaf file | 55 ms | 0 of 200 | `bun test --isolate` (all 200) | 221 ms | 4.06× [3.95, 4.14] |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: |
| `check`, cold | 881 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 685 ms | 0.76× [0.71, 0.84] |
| `types` alone, cold | 1.10 s | 10,050 of 10,050 | TSRS | 653 ms | 0.59× [0.52, 0.66] |
| `check`, nothing changed | 147 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 612 ms | 4.21× [4.09, 4.37] |
| `check` after editing a shared file | 313 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 625 ms | 1.98× [1.95, 2.03] |
| `check` after editing inside a function of a shared file | 304 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 583 ms | 1.96× [1.89, 2.27] |
| `check` after editing a leaf file | 297 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 626 ms | 2.09× [1.98, 2.16] |
| the same, daemon running | 308 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 621 ms | 2.01× [1.82, 2.18] |
| `check` in a fresh checkout, cache shared | 563 ms | 0 of 50,252 | — | — | — |
| `test`, cold | 527 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 1.94 s | 3.63× [3.58, 3.77] |
| `test`, nothing changed | 147 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 1.88 s | 12.74× [12.10, 13.11] |
| `test` in a fresh checkout, cache shared | 602 ms | 0 of 2,000 | — | — | — |
| `test` after editing a shared file | 438 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 1.92 s | 4.44× [4.11, 4.64] |
| `test` after editing a leaf file | 150 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 1.88 s | 12.58× [12.01, 12.84] |
<!-- windows:end -->

### With Vitest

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

## Machines and raw timings

| Run | Environment | Data |
| --- | --- | --- |
| Linux, direct tools | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-24, Sergeant v0.31.0 at `3004273`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4, tsgo 7.0.0-dev.20260707.2 | [results.json](results.json) |
| Linux, build systems | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-24, Sergeant v0.31.0 at `3004273`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4, tsgo 7.0.0-dev.20260707.2, Bazel 9.3.2, Moon 2.6.5, Nx 24.0.6, Turborepo 2.11.11 | [rivals.json](rivals.json) |
| Windows, Bun | AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, Windows 11, 2026-12-19, Sergeant v0.27.2 at `d94a596`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4 | [windows.json](windows.json) |
| Windows, Vitest | AMD Ryzen 9 9950X3D 16-Core Processor, 32 threads, Windows 11, 2026-12-19, Sergeant v0.27.2 at `d94a596`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4, Vitest 3.2.7 | [vitest-windows.json](vitest-windows.json) |

There are no macOS timings yet.

## Update this page

`sgt-bench render`, in the source repository, writes the tables between the markers from the JSON files. The README chart
reads `rivals.json`. After you replace that file, draw the chart again:

```sh
cd assets
pnpm install --frozen-lockfile
pnpm build
```
