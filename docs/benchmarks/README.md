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

We ran [the save stress test](save-storm.txt) on 27 December 2026 using optimized builds of `4349b4a5` on Windows x64,
macOS arm64 and Ubuntu arm64. Each of four worktrees saved a file every 1.5 seconds,
for 32 saves in total. In the slow case, each check deliberately takes three seconds. Each cell shows the peak
sampled memory across the processes and the time to settle after the last save.

| Machine | Check on save off | Check on save on | Slow check |
| --- | ---: | ---: | ---: |
| Windows, Ryzen 9 9950X3D | 801 MiB / 0.4 s | 1,171 MiB / 0.3 s | 1,908 MiB / 7.8 s |
| macOS, Apple M5 | 261 MiB / 0.1 s | 502 MiB / 0.1 s | 931 MiB / 9.4 s |
| Ubuntu in OrbStack, two CPUs and 11 GiB | 389 MiB / 0.1 s | 674 MiB / 0.1 s | 1,956 MiB / 10.2 s |

The first Windows monitor mistook six unrelated processes for children of a test process. They were older than
the test. We fixed the monitor to check each parent's start time and repeated the four-worktree run.
All six single- and four-worktree cases passed. Checks agreed with an empty cache. One second after shutdown,
a fresh process scan found none of the sampled daemons or children still running. Short-lived children can fall
between samples. Windows counts the larger of working set and private commit for each process. The other systems
count resident memory. Compare the settings on the same machine.

The slow case varies with load. An earlier Windows run at `518e845c` reached 2,255 MiB and took 22.4 seconds to
settle. Leave check on save off, the default, if background work must stop promptly after a burst of edits.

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

On the large Ubuntu workspace, an empty-cache check took 703 ms through Sergeant. Direct tools took 475 ms
and Turborepo with a single root task took 534 ms. A cold type check took 373 ms through Sergeant and 253 ms
directly. The sealed cold test took 1.44 s against 644 ms for unsealed Bun. After the shared edit the same
comparison took 1.52 s against 701 ms.

When the tests were unchanged, Sergeant took 85 ms. Turborepo with one root task took 69 ms. **Fresh-checkout
test times varied from 126 ms to 888 ms** for Sergeant, with a median of 163 ms. Across both workspace sizes,
43 of the 222 timing series had a slowest round more than 1.5 times the fastest. These spanned 22 of the 34
scenarios. We kept all seven rounds. Avoid drawing conclusions from small differences.

On Windows, a first Vitest run across 2,000 files took 50.18 s through Sergeant and 37.55 s directly. The
unchanged repeat took 378 ms through Sergeant and 37.78 s directly. A change that reached one test took
1.53 s and ran that one test.

On the 10,050-file Windows Bun fixture, a change to a shared type took 552 ms through Sergeant and 542 ms with the
tools run directly. On the smaller fixture even a cold check was slower, 173 ms against 123 ms.

The harness flagged the type-only comparator on the shared function body edit. We retained the first timings
and repeated that row for [Bun](windows-body-repeat.json) and [Vitest](vitest-windows-body-repeat.json).
On the large workspace the slowest `tsgo` round still took twice as long as its fastest.

## Linux, against other build systems

<!-- rivals:start -->
| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 703 ms | 4.57 s<br><sub>6.54× [6.26, 6.64]</sub> | 534 ms<br><sub>0.77× [0.71, 0.79]</sub> | 16.50 s<br><sub>23.41× [22.81, 24.60]</sub> | 12.86 s<br><sub>18.57× [17.62, 18.96]</sub> | 11.00 s<br><sub>15.37× [15.27, 16.07]</sub> |
| `check`, nothing changed | 26 ms | 91 ms<br><sub>3.46× [2.71, 3.78]</sub> | 73 ms<br><sub>2.74× [2.39, 2.96]</sub> | 377 ms<br><sub>13.79× [11.75, 14.98]</sub> | 7.89 s<br><sub>298.38× [253.83, 317.26]</sub> | 131 ms<br><sub>4.36× [4.15, 5.25]</sub> |
| `check` after editing a shared file | 154 ms | 4.60 s<br><sub>30.17× [26.69, 31.34]</sub> | 544 ms<br><sub>3.48× [2.94, 3.96]</sub> | 16.43 s<br><sub>106.77× [94.78, 110.99]</sub> | 13.23 s<br><sub>86.10× [76.81, 92.78]</sub> | 7.16 s<br><sub>44.76× [42.60, 48.82]</sub> |
| `check` after editing inside a function of a shared file | 145 ms | 4.62 s<br><sub>32.12× [31.37, 32.86]</sub> | 566 ms<br><sub>3.93× [3.57, 4.14]</sub> | 16.40 s<br><sub>113.44× [110.68, 117.62]</sub> | 13.13 s<br><sub>90.87× [89.08, 94.44]</sub> | 6.89 s<br><sub>47.62× [47.04, 52.11]</sub> |
| `check` after adding a field to a type other files use | 350 ms | 4.60 s<br><sub>13.31× [12.56, 13.53]</sub> | 564 ms<br><sub>1.59× [1.43, 1.69]</sub> | 16.41 s<br><sub>46.60× [43.84, 49.21]</sub> | 13.25 s<br><sub>37.50× [35.72, 39.22]</sub> | 6.99 s<br><sub>20.55× [19.01, 21.15]</sub> |
| `check` after editing a leaf file | 105 ms | 135 ms<br><sub>1.25× [1.20, 1.36]</sub> | 514 ms<br><sub>5.10× [4.80, 5.13]</sub> | 514 ms<br><sub>4.83× [4.77, 4.92]</sub> | 8.01 s<br><sub>75.15× [71.12, 79.48]</sub> | 189 ms<br><sub>1.87× [1.62, 2.18]</sub> |
| `check` in a fresh checkout, cache shared | 46 ms | 139 ms<br><sub>2.82× [2.54, 3.72]</sub> | 71 ms<br><sub>1.57× [1.48, 1.60]</sub> | — | — | 5.76 s<br><sub>119.61× [116.50, 140.78]</sub> |
| `test`, cold | 359 ms | 999 ms<br><sub>2.76× [2.49, 2.85]</sub> | 760 ms<br><sub>2.01× [1.86, 2.17]</sub> | 12.33 s<br><sub>34.34× [30.09, 35.67]</sub> | 10.21 s<br><sub>27.26× [25.41, 29.36]</sub> | 15.82 s<br><sub>43.44× [39.36, 45.82]</sub> |
| `test --sealed`, cold, as CI runs it | 1.44 s | 1.01 s<br><sub>0.71× [0.68, 0.73]</sub> | 740 ms<br><sub>0.51× [0.50, 0.53]</sub> | 12.34 s<br><sub>8.67× [8.08, 8.82]</sub> | 10.19 s<br><sub>7.11× [6.74, 7.27]</sub> | 16.05 s<br><sub>11.23× [10.64, 11.40]</sub> |
| `test`, nothing changed | 85 ms | 86 ms<br><sub>1.01× [0.90, 1.43], inconclusive</sub> | 69 ms<br><sub>0.84× [0.72, 0.87]</sub> | 401 ms<br><sub>4.64× [4.46, 5.15]</sub> | 8.08 s<br><sub>95.09× [87.70, 99.40]</sub> | 210 ms<br><sub>2.56× [1.82, 2.99]</sub> |
| `test` in a fresh checkout, cache shared | 163 ms | 216 ms<br><sub>1.36× [1.09, 1.71]</sub> | 94 ms<br><sub>0.64× [0.47, 0.66]</sub> | — | — | 18.02 s<br><sub>121.37× [100.50, 133.87]</sub> |
| `test` after editing a shared file | 349 ms | 1.13 s<br><sub>3.28× [3.12, 3.74]</sub> | 792 ms<br><sub>2.31× [2.16, 2.55]</sub> | 13.27 s<br><sub>38.49× [37.52, 44.69]</sub> | 11.70 s<br><sub>33.77× [32.18, 37.75]</sub> | 13.81 s<br><sub>39.94× [32.48, 48.24]</sub> |
| `test --sealed` after editing a shared file | 1.52 s | 1.19 s<br><sub>0.80× [0.68, 0.87]</sub> | 812 ms<br><sub>0.51× [0.48, 0.59]</sub> | 13.44 s<br><sub>9.01× [7.86, 9.61]</sub> | 11.55 s<br><sub>7.68× [6.84, 8.18]</sub> | 13.51 s<br><sub>8.34× [7.84, 9.84]</sub> |
| `test` after editing a leaf file | 89 ms | 107 ms<br><sub>1.13× [1.08, 1.20]</sub> | 743 ms<br><sub>8.19× [6.30, 8.33]</sub> | 502 ms<br><sub>5.21× [3.70, 5.82]</sub> | 9.36 s<br><sub>104.05× [74.72, 105.35]</sub> | 249 ms<br><sub>2.86× [2.44, 4.60]</sub> |
| `test` after editing a producer reached by one test | 106 ms | 103 ms<br><sub>1.00× [0.85, 1.25], inconclusive</sub> | 743 ms<br><sub>6.88× [6.03, 7.32]</sub> | 502 ms<br><sub>4.69× [4.04, 4.97]</sub> | 9.27 s<br><sub>88.62× [75.18, 90.26]</sub> | 259 ms<br><sub>2.20× [2.18, 2.45]</sub> |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on an unknown processor (2 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 2), source snapshot `e4d3e62d4180afe07a35df1238525c5e716dd41e`. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Package checks use tsrs 7.1.0-beta.tsrs1 and isolated tests use Bun 1.4.4. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. A dash marks an unmeasured arm. [Method](#method) · [Raw timings](rivals.json)</sub>

<details>
<summary>Detailed Linux timings against other build systems</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on an unknown processor (2 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 2), source snapshot `e4d3e62d4180afe07a35df1238525c5e716dd41e`. Package checks use tsrs 7.1.0-beta.tsrs1 and tests use Bun 1.4.4 with isolation. Build systems measured include Turborepo 2.11.11, Turborepo, one root task 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. Time ranges span the fastest to slowest observations. Work counts describe the last round. Sergeant counts check results or test files. Each rival counts unit tasks. A dash marks an unmeasured arm._ [Raw timings and tool fingerprints](rivals.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 81 ms<br><sub>77 ms–127 ms, 5,027 of 5,027 redone</sub> | 437 ms<br><sub>5.39× [5.31, 5.78]</sub><br><sub>420 ms–487 ms, 25 of 25 redone</sub> | 81 ms<br><sub>1.04× [0.94, 1.18], inconclusive</sub><br><sub>75 ms–116 ms, 1 of 1 redone</sub> | 1.57 s<br><sub>19.88× [18.92, 21.72]</sub><br><sub>1.55 s–1.88 s, 25 of 25 redone</sub> | 735 ms<br><sub>9.05× [8.50, 9.50]</sub><br><sub>733 ms–743 ms, 25 of 25 redone</sub> | 2.60 s<br><sub>32.08× [30.03, 33.05]</sub><br><sub>2.49 s–3.29 s, 25 of 25 redone</sub> |
| `check`, nothing changed | 9 ms<br><sub>8 ms–18 ms, 0 of 5,027 redone</sub> | 22 ms<br><sub>2.50× [2.00, 2.58]</sub><br><sub>20 ms–23 ms, 0 of 25 redone</sub> | 18 ms<br><sub>2.10× [1.80, 2.29]</sub><br><sub>17 ms–19 ms, 0 of 1 redone</sub> | 218 ms<br><sub>23.57× [20.90, 27.53]</sub><br><sub>200 ms–254 ms, 0 of 25 redone</sub> | 228 ms<br><sub>25.58× [21.62, 27.51]</sub><br><sub>219 ms–239 ms, 0 of 25 redone</sub> | 79 ms<br><sub>8.19× [6.26, 9.82]</sub><br><sub>67 ms–147 ms, 0 of 25 redone</sub> |
| `check` after editing a shared file | 24 ms<br><sub>22 ms–28 ms, 5 of 5,027 redone</sub> | 439 ms<br><sub>18.31× [16.74, 19.88]</sub><br><sub>410 ms–451 ms, 25 of 25 redone</sub> | 77 ms<br><sub>3.18× [3.13, 3.35]</sub><br><sub>75 ms–87 ms, 1 of 1 redone</sub> | 1.61 s<br><sub>67.47× [61.85, 72.53]</sub><br><sub>1.57 s–1.65 s, 25 of 25 redone</sub> | 734 ms<br><sub>30.33× [28.16, 32.39]</sub><br><sub>730 ms–741 ms, 25 of 25 redone</sub> | 661 ms<br><sub>28.83× [25.49, 31.10]</sub><br><sub>620 ms–741 ms, 25 of 25 redone</sub> |
| `check` after editing inside a function of a shared file | 23 ms<br><sub>22 ms–27 ms, 5 of 5,027 redone</sub> | 454 ms<br><sub>19.16× [17.38, 20.59]</sub><br><sub>433 ms–461 ms, 25 of 25 redone</sub> | 82 ms<br><sub>3.50× [3.09, 3.72]</sub><br><sub>75 ms–105 ms, 1 of 1 redone</sub> | 1.61 s<br><sub>71.03× [61.00, 74.34]</sub><br><sub>1.59 s–1.64 s, 25 of 25 redone</sub> | 733 ms<br><sub>32.41× [28.04, 33.36]</sub><br><sub>731 ms–738 ms, 25 of 25 redone</sub> | 686 ms<br><sub>30.00× [25.78, 31.59]</sub><br><sub>656 ms–821 ms, 25 of 25 redone</sub> |
| `check` after adding a field to a type other files use | 50 ms<br><sub>45 ms–52 ms, 689 of 5,027 redone</sub> | 459 ms<br><sub>9.12× [8.94, 10.47]</sub><br><sub>441 ms–485 ms, 25 of 25 redone</sub> | 77 ms<br><sub>1.54× [1.48, 1.67]</sub><br><sub>75 ms–84 ms, 1 of 1 redone</sub> | 1.62 s<br><sub>32.62× [31.00, 35.64]</sub><br><sub>1.59 s–1.64 s, 25 of 25 redone</sub> | 732 ms<br><sub>14.63× [14.38, 16.08]</sub><br><sub>722 ms–743 ms, 25 of 25 redone</sub> | 717 ms<br><sub>14.36× [13.72, 14.58]</sub><br><sub>633 ms–792 ms, 25 of 25 redone</sub> |
| `check` after editing a leaf file | 32 ms<br><sub>29 ms–49 ms, 5 of 5,027 redone</sub> | 63 ms<br><sub>1.94× [1.89, 2.04]</sub><br><sub>61 ms–71 ms, 1 of 25 redone</sub> | 79 ms<br><sub>2.46× [1.99, 2.67]</sub><br><sub>75 ms–90 ms, 1 of 1 redone</sub> | 349 ms<br><sub>11.02× [9.22, 11.38]</sub><br><sub>332 ms–387 ms, 1 of 25 redone</sub> | 329 ms<br><sub>10.22× [8.76, 10.72]</sub><br><sub>323 ms–338 ms, 1 of 25 redone</sub> | 130 ms<br><sub>4.06× [3.80, 4.20]</sub><br><sub>123 ms–200 ms, 1 of 25 redone</sub> |
| `check` in a fresh checkout, cache shared | 13 ms<br><sub>12 ms–17 ms, 0 of 5,027 redone</sub> | 25 ms<br><sub>2.04× [1.55, 2.24]</sub><br><sub>24 ms–29 ms, 0 of 25 redone</sub> | 22 ms<br><sub>1.62× [1.39, 1.69]</sub><br><sub>19 ms–24 ms, 0 of 1 redone</sub> | — | — | 2.64 s<br><sub>201.87× [175.31, 224.25]</sub><br><sub>2.62 s–2.78 s, 0 of 25 redone</sub> |
| `test`, cold | 100 ms<br><sub>72 ms–152 ms, 200 of 200 redone</sub> | 97 ms<br><sub>0.97× [0.84, 1.16], inconclusive</sub><br><sub>91 ms–113 ms, 25 of 25 redone</sub> | 84 ms<br><sub>0.83× [0.74, 1.10], inconclusive</sub><br><sub>77 ms–106 ms, 1 of 1 redone</sub> | 1.23 s<br><sub>12.29× [10.64, 15.64]</sub><br><sub>1.21 s–1.28 s, 25 of 25 redone</sub> | 433 ms<br><sub>4.31× [3.75, 5.54]</sub><br><sub>431 ms–439 ms, 25 of 25 redone</sub> | 3.60 s<br><sub>35.66× [31.56, 44.99]</sub><br><sub>3.40 s–3.76 s, 25 of 25 redone</sub> |
| `test --sealed`, cold, as CI runs it | 187 ms<br><sub>171 ms–242 ms, 200 of 200 redone</sub> | 101 ms<br><sub>0.55× [0.53, 0.58]</sub><br><sub>93 ms–127 ms, 25 of 25 redone</sub> | 83 ms<br><sub>0.45× [0.40, 0.46]</sub><br><sub>78 ms–90 ms, 1 of 1 redone</sub> | 1.23 s<br><sub>6.48× [5.43, 7.18]</sub><br><sub>1.20 s–1.28 s, 25 of 25 redone</sub> | 432 ms<br><sub>2.31× [1.93, 2.48]</sub><br><sub>431 ms–435 ms, 25 of 25 redone</sub> | 3.49 s<br><sub>18.62× [15.65, 19.86]</sub><br><sub>3.45 s–3.65 s, 25 of 25 redone</sub> |
| `test`, nothing changed | 14 ms<br><sub>13 ms–19 ms, 0 of 200 redone</sub> | 23 ms<br><sub>1.77× [1.26, 2.05]</sub><br><sub>21 ms–45 ms, 0 of 25 redone</sub> | 20 ms<br><sub>1.45× [1.24, 1.50]</sub><br><sub>19 ms–22 ms, 0 of 1 redone</sub> | 223 ms<br><sub>15.36× [11.15, 16.85]</sub><br><sub>202 ms–238 ms, 0 of 25 redone</sub> | 221 ms<br><sub>16.56× [14.73, 17.84]</sub><br><sub>219 ms–358 ms, 0 of 25 redone</sub> | 85 ms<br><sub>6.14× [5.82, 8.96]</sub><br><sub>77 ms–223 ms, 0 of 25 redone</sub> |
| `test` in a fresh checkout, cache shared | 19 ms<br><sub>18 ms–24 ms, 0 of 200 redone</sub> | 26 ms<br><sub>1.29× [1.27, 1.44]</sub><br><sub>24 ms–32 ms, 0 of 25 redone</sub> | 22 ms<br><sub>1.09× [1.04, 1.17]</sub><br><sub>19 ms–25 ms, 0 of 1 redone</sub> | — | — | 3.98 s<br><sub>206.33× [197.28, 223.49]</sub><br><sub>3.79 s–8.76 s, 0 of 25 redone</sub> |
| `test` after editing a shared file | 32 ms<br><sub>30 ms–40 ms, 58 of 200 redone</sub> | 98 ms<br><sub>3.00× [2.87, 3.21]</sub><br><sub>95 ms–114 ms, 25 of 25 redone</sub> | 80 ms<br><sub>2.43× [2.37, 2.64]</sub><br><sub>77 ms–92 ms, 1 of 1 redone</sub> | 1.25 s<br><sub>38.96× [32.28, 39.59]</sub><br><sub>1.23 s–1.29 s, 25 of 25 redone</sub> | 434 ms<br><sub>13.49× [11.12, 14.17]</sub><br><sub>431 ms–451 ms, 25 of 25 redone</sub> | 516 ms<br><sub>15.77× [14.97, 19.43]</sub><br><sub>468 ms–836 ms, 25 of 25 redone</sub> |
| `test --sealed` after editing a shared file | 125 ms<br><sub>120 ms–146 ms, 168 of 200 redone</sub> | 97 ms<br><sub>0.78× [0.74, 0.81]</sub><br><sub>94 ms–107 ms, 25 of 25 redone</sub> | 81 ms<br><sub>0.64× [0.63, 0.67]</sub><br><sub>79 ms–93 ms, 1 of 1 redone</sub> | 1.23 s<br><sub>10.06× [9.45, 10.65]</sub><br><sub>1.21 s–1.75 s, 25 of 25 redone</sub> | 433 ms<br><sub>3.48× [3.32, 3.54]</sub><br><sub>431 ms–436 ms, 25 of 25 redone</sub> | 548 ms<br><sub>4.56× [3.85, 4.87]</sub><br><sub>468 ms–745 ms, 25 of 25 redone</sub> |
| `test` after editing a leaf file | 14 ms<br><sub>14 ms–42 ms, 0 of 200 redone</sub> | 30 ms<br><sub>2.11× [1.32, 2.25]</sub><br><sub>28 ms–35 ms, 1 of 25 redone</sub> | 83 ms<br><sub>5.72× [3.90, 6.03]</sub><br><sub>76 ms–113 ms, 1 of 1 redone</sub> | 314 ms<br><sub>21.77× [15.01, 22.82]</sub><br><sub>299 ms–358 ms, 1 of 25 redone</sub> | 233 ms<br><sub>16.34× [10.93, 16.54]</sub><br><sub>221 ms–354 ms, 1 of 25 redone</sub> | 145 ms<br><sub>7.63× [6.73, 10.72]</sub><br><sub>95 ms–261 ms, 1 of 25 redone</sub> |
| `test` after editing a producer reached by one test | 24 ms<br><sub>21 ms–49 ms, 1 of 200 redone</sub> | 31 ms<br><sub>1.31× [1.19, 1.47]</sub><br><sub>28 ms–62 ms, 1 of 25 redone</sub> | 83 ms<br><sub>3.35× [3.33, 3.70]</sub><br><sub>78 ms–94 ms, 1 of 1 redone</sub> | 310 ms<br><sub>12.81× [12.56, 13.32]</sub><br><sub>281 ms–321 ms, 1 of 25 redone</sub> | 234 ms<br><sub>9.87× [8.92, 15.09]</sub><br><sub>220 ms–333 ms, 1 of 25 redone</sub> | 112 ms<br><sub>4.48× [4.06, 5.35]</sub><br><sub>102 ms–131 ms, 1 of 25 redone</sub> |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Turborepo | Turborepo, one root task | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 703 ms<br><sub>649 ms–732 ms, 50,252 of 50,252 redone</sub> | 4.57 s<br><sub>6.54× [6.26, 6.64]</sub><br><sub>4.47 s–4.66 s, 250 of 250 redone</sub> | 534 ms<br><sub>0.77× [0.71, 0.79]</sub><br><sub>500 ms–555 ms, 1 of 1 redone</sub> | 16.50 s<br><sub>23.41× [22.81, 24.60]</sub><br><sub>15.73 s–16.69 s, 250 of 250 redone</sub> | 12.86 s<br><sub>18.57× [17.62, 18.96]</sub><br><sub>12.79 s–13.07 s, 250 of 250 redone</sub> | 11.00 s<br><sub>15.37× [15.27, 16.07]</sub><br><sub>10.80 s–11.26 s, 250 of 250 redone</sub> |
| `check`, nothing changed | 26 ms<br><sub>25 ms–56 ms, 0 of 50,252 redone</sub> | 91 ms<br><sub>3.46× [2.71, 3.78]</sub><br><sub>84 ms–105 ms, 0 of 250 redone</sub> | 73 ms<br><sub>2.74× [2.39, 2.96]</sub><br><sub>62 ms–92 ms, 0 of 1 redone</sub> | 377 ms<br><sub>13.79× [11.75, 14.98]</sub><br><sub>344 ms–409 ms, 0 of 250 redone</sub> | 7.89 s<br><sub>298.38× [253.83, 317.26]</sub><br><sub>7.79 s–8.00 s, 0 of 250 redone</sub> | 131 ms<br><sub>4.36× [4.15, 5.25]</sub><br><sub>102 ms–358 ms, 0 of 250 redone</sub> |
| `check` after editing a shared file | 154 ms<br><sub>139 ms–179 ms, 5 of 50,252 redone</sub> | 4.60 s<br><sub>30.17× [26.69, 31.34]</sub><br><sub>4.57 s–4.66 s, 250 of 250 redone</sub> | 544 ms<br><sub>3.48× [2.94, 3.96]</sub><br><sub>494 ms–588 ms, 1 of 1 redone</sub> | 16.43 s<br><sub>106.77× [94.78, 110.99]</sub><br><sub>16.09 s–16.53 s, 250 of 250 redone</sub> | 13.23 s<br><sub>86.10× [76.81, 92.78]</sub><br><sub>13.01 s–13.74 s, 250 of 250 redone</sub> | 7.16 s<br><sub>44.76× [42.60, 48.82]</sub><br><sub>6.75 s–7.71 s, 250 of 250 redone</sub> |
| `check` after editing inside a function of a shared file | 145 ms<br><sub>136 ms–151 ms, 5 of 50,252 redone</sub> | 4.62 s<br><sub>32.12× [31.37, 32.86]</sub><br><sub>4.60 s–4.68 s, 250 of 250 redone</sub> | 566 ms<br><sub>3.93× [3.57, 4.14]</sub><br><sub>515 ms–596 ms, 1 of 1 redone</sub> | 16.40 s<br><sub>113.44× [110.68, 117.62]</sub><br><sub>16.23 s–16.50 s, 250 of 250 redone</sub> | 13.13 s<br><sub>90.87× [89.08, 94.44]</sub><br><sub>12.99 s–13.94 s, 250 of 250 redone</sub> | 6.89 s<br><sub>47.62× [47.04, 52.11]</sub><br><sub>6.78 s–7.87 s, 250 of 250 redone</sub> |
| `check` after adding a field to a type other files use | 350 ms<br><sub>333 ms–463 ms, 7,133 of 50,252 redone</sub> | 4.60 s<br><sub>13.31× [12.56, 13.53]</sub><br><sub>4.55 s–4.68 s, 250 of 250 redone</sub> | 564 ms<br><sub>1.59× [1.43, 1.69]</sub><br><sub>522 ms–570 ms, 1 of 1 redone</sub> | 16.41 s<br><sub>46.60× [43.84, 49.21]</sub><br><sub>16.26 s–16.64 s, 250 of 250 redone</sub> | 13.25 s<br><sub>37.50× [35.72, 39.22]</sub><br><sub>13.13 s–13.29 s, 250 of 250 redone</sub> | 6.99 s<br><sub>20.55× [19.01, 21.15]</sub><br><sub>6.80 s–9.00 s, 250 of 250 redone</sub> |
| `check` after editing a leaf file | 105 ms<br><sub>100 ms–113 ms, 5 of 50,252 redone</sub> | 135 ms<br><sub>1.25× [1.20, 1.36]</sub><br><sub>119 ms–169 ms, 1 of 250 redone</sub> | 514 ms<br><sub>5.10× [4.80, 5.13]</sub><br><sub>500 ms–593 ms, 1 of 1 redone</sub> | 514 ms<br><sub>4.83× [4.77, 4.92]</sub><br><sub>488 ms–542 ms, 1 of 250 redone</sub> | 8.01 s<br><sub>75.15× [71.12, 79.48]</sub><br><sub>7.84 s–8.10 s, 1 of 250 redone</sub> | 189 ms<br><sub>1.87× [1.62, 2.18]</sub><br><sub>160 ms–454 ms, 1 of 250 redone</sub> |
| `check` in a fresh checkout, cache shared | 46 ms<br><sub>43 ms–71 ms, 0 of 50,252 redone</sub> | 139 ms<br><sub>2.82× [2.54, 3.72]</sub><br><sub>114 ms–173 ms, 0 of 250 redone</sub> | 71 ms<br><sub>1.57× [1.48, 1.60]</sub><br><sub>69 ms–83 ms, 0 of 1 redone</sub> | — | — | 5.76 s<br><sub>119.61× [116.50, 140.78]</sub><br><sub>5.23 s–14.20 s, 0 of 250 redone</sub> |
| `test`, cold | 359 ms<br><sub>338 ms–408 ms, 2,000 of 2,000 redone</sub> | 999 ms<br><sub>2.76× [2.49, 2.85]</sub><br><sub>973 ms–1.05 s, 250 of 250 redone</sub> | 760 ms<br><sub>2.01× [1.86, 2.17]</sub><br><sub>704 ms–781 ms, 1 of 1 redone</sub> | 12.33 s<br><sub>34.34× [30.09, 35.67]</sub><br><sub>12.07 s–12.49 s, 250 of 250 redone</sub> | 10.21 s<br><sub>27.26× [25.41, 29.36]</sub><br><sub>9.74 s–10.54 s, 250 of 250 redone</sub> | 15.82 s<br><sub>43.44× [39.36, 45.82]</sub><br><sub>15.52 s–15.96 s, 250 of 250 redone</sub> |
| `test --sealed`, cold, as CI runs it | 1.44 s<br><sub>1.38 s–1.55 s, 2,000 of 2,000 redone</sub> | 1.01 s<br><sub>0.71× [0.68, 0.73]</sub><br><sub>990 ms–1.10 s, 250 of 250 redone</sub> | 740 ms<br><sub>0.51× [0.50, 0.53]</sub><br><sub>694 ms–799 ms, 1 of 1 redone</sub> | 12.34 s<br><sub>8.67× [8.08, 8.82]</sub><br><sub>12.19 s–12.50 s, 250 of 250 redone</sub> | 10.19 s<br><sub>7.11× [6.74, 7.27]</sub><br><sub>9.90 s–10.32 s, 250 of 250 redone</sub> | 16.05 s<br><sub>11.23× [10.64, 11.40]</sub><br><sub>15.50 s–16.78 s, 250 of 250 redone</sub> |
| `test`, nothing changed | 85 ms<br><sub>81 ms–107 ms, 0 of 2,000 redone</sub> | 86 ms<br><sub>1.01× [0.90, 1.43], inconclusive</sub><br><sub>81 ms–161 ms, 0 of 250 redone</sub> | 69 ms<br><sub>0.84× [0.72, 0.87]</sub><br><sub>63 ms–82 ms, 0 of 1 redone</sub> | 401 ms<br><sub>4.64× [4.46, 5.15]</sub><br><sub>376 ms–437 ms, 0 of 250 redone</sub> | 8.08 s<br><sub>95.09× [87.70, 99.40]</sub><br><sub>8.00 s–8.22 s, 0 of 250 redone</sub> | 210 ms<br><sub>2.56× [1.82, 2.99]</sub><br><sub>147 ms–663 ms, 0 of 250 redone</sub> |
| `test` in a fresh checkout, cache shared | 163 ms<br><sub>126 ms–888 ms, 0 of 2,000 redone</sub> | 216 ms<br><sub>1.36× [1.09, 1.71]</sub><br><sub>155 ms–546 ms, 0 of 250 redone</sub> | 94 ms<br><sub>0.64× [0.47, 0.66]</sub><br><sub>69 ms–143 ms, 0 of 1 redone</sub> | — | — | 18.02 s<br><sub>121.37× [100.50, 133.87]</sub><br><sub>14.10 s–29.75 s, 0 of 250 redone</sub> |
| `test` after editing a shared file | 349 ms<br><sub>284 ms–513 ms, 685 of 2,000 redone</sub> | 1.13 s<br><sub>3.28× [3.12, 3.74]</sub><br><sub>1.12 s–1.23 s, 250 of 250 redone</sub> | 792 ms<br><sub>2.31× [2.16, 2.55]</sub><br><sub>764 ms–856 ms, 1 of 1 redone</sub> | 13.27 s<br><sub>38.49× [37.52, 44.69]</sub><br><sub>12.83 s–13.63 s, 250 of 250 redone</sub> | 11.70 s<br><sub>33.77× [32.18, 37.75]</sub><br><sub>11.33 s–12.19 s, 250 of 250 redone</sub> | 13.81 s<br><sub>39.94× [32.48, 48.24]</sub><br><sub>11.61 s–14.58 s, 250 of 250 redone</sub> |
| `test --sealed` after editing a shared file | 1.52 s<br><sub>1.37 s–1.73 s, 1,848 of 2,000 redone</sub> | 1.19 s<br><sub>0.80× [0.68, 0.87]</sub><br><sub>1.10 s–1.35 s, 250 of 250 redone</sub> | 812 ms<br><sub>0.51× [0.48, 0.59]</sub><br><sub>780 ms–860 ms, 1 of 1 redone</sub> | 13.44 s<br><sub>9.01× [7.86, 9.61]</sub><br><sub>13.00 s–13.70 s, 250 of 250 redone</sub> | 11.55 s<br><sub>7.68× [6.84, 8.18]</sub><br><sub>11.09 s–13.20 s, 250 of 250 redone</sub> | 13.51 s<br><sub>8.34× [7.84, 9.84]</sub><br><sub>12.68 s–14.33 s, 250 of 250 redone</sub> |
| `test` after editing a leaf file | 89 ms<br><sub>87 ms–170 ms, 0 of 2,000 redone</sub> | 107 ms<br><sub>1.13× [1.08, 1.20]</sub><br><sub>98 ms–177 ms, 1 of 250 redone</sub> | 743 ms<br><sub>8.19× [6.30, 8.33]</sub><br><sub>713 ms–860 ms, 1 of 1 redone</sub> | 502 ms<br><sub>5.21× [3.70, 5.82]</sub><br><sub>451 ms–548 ms, 1 of 250 redone</sub> | 9.36 s<br><sub>104.05× [74.72, 105.35]</sub><br><sub>9.27 s–9.57 s, 1 of 250 redone</sub> | 249 ms<br><sub>2.86× [2.44, 4.60]</sub><br><sub>214 ms–956 ms, 1 of 250 redone</sub> |
| `test` after editing a producer reached by one test | 106 ms<br><sub>99 ms–190 ms, 1 of 2,000 redone</sub> | 103 ms<br><sub>1.00× [0.85, 1.25], inconclusive</sub><br><sub>95 ms–242 ms, 1 of 250 redone</sub> | 743 ms<br><sub>6.88× [6.03, 7.32]</sub><br><sub>706 ms–847 ms, 1 of 1 redone</sub> | 502 ms<br><sub>4.69× [4.04, 4.97]</sub><br><sub>481 ms–586 ms, 1 of 250 redone</sub> | 9.27 s<br><sub>88.62× [75.18, 90.26]</sub><br><sub>9.05 s–9.42 s, 1 of 250 redone</sub> | 259 ms<br><sub>2.20× [2.18, 2.45]</sub><br><sub>224 ms–331 ms, 1 of 250 redone</sub> |

</details>
<!-- rivals:end -->

## Linux, against the tools run directly

"Directly" means every file, with no build system. The `tsgo` columns cover types only.

<!-- benchmarks:start -->
With no edits, Sergeant reused all 50,252 check results in 26 ms, versus 447 ms for the direct pipeline run afresh. Sergeant reused results for all 2,000 test files in 85 ms, while direct Bun ran those files in 629 ms. Times are medians.

| Situation | Sergeant | Work redone | Direct tool and time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| `check`, cold | 703 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS 475 ms | 0.66× [0.64, 0.76] | 660 ms | 0.96× [0.91, 0.98] |
| `types` alone, cold | 373 ms | 10,050 of 10,050 | TSRS 253 ms | 0.69× [0.65, 0.78] | 636 ms | 1.71× [1.61, 1.96] |
| `check`, nothing changed | 26 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS 447 ms | 16.22× [14.68, 17.49] | 553 ms | 21.46× [19.06, 25.14] |
| `check` after editing a shared file | 154 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 486 ms | 3.00× [2.82, 3.36] | 1.16 s | 7.95× [6.90, 8.26] |
| `check` after editing inside a function of a shared file | 145 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 453 ms | 3.31× [3.10, 3.33] | 747 ms | 5.34× [5.04, 5.81] |
| `check` after adding a field to a type other files use | 350 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS 457 ms | 1.30× [1.23, 1.34] | 1.15 s | 3.24× [2.93, 3.48] |
| `check` after editing a leaf file | 105 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 451 ms | 4.33× [3.97, 4.40] | 871 ms | 8.32× [7.74, 9.25] |
| the same, daemon running | 49 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 438 ms | 9.27× [7.60, 9.37] | 815 ms | 16.59× [12.62, 17.92] |
| `check` in a fresh checkout, cache shared | 46 ms | 0 of 50,252 | — | — | — | — |
| `test`, cold | 359 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 647 ms | 1.79× [1.64, 1.83] | — | — |
| `test --sealed`, cold, as CI runs it | 1.44 s | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 644 ms | 0.45× [0.43, 0.46] | — | — |
| `test`, nothing changed | 85 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 629 ms | 7.50× [6.63, 7.68] | — | — |
| `test` in a fresh checkout, cache shared | 163 ms | 0 of 2,000 | — | — | — | — |
| `test` after editing a shared file | 349 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) 714 ms | 2.01× [1.98, 2.40] | — | — |
| `test --sealed` after editing a shared file | 1.52 s | 1,848 of 2,000 | `bun test --isolate` (all 2,000) 701 ms | 0.47× [0.42, 0.49] | — | — |
| `test` after editing a leaf file | 89 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 640 ms | 6.93× [5.21, 7.18] | — | — |
| `test` after editing a producer reached by one test | 106 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) 627 ms | 5.92× [5.62, 6.05] | — | — |

<sub>10,050 files in 250 units. Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on an unknown processor (2 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 2), source snapshot `e4d3e62d4180afe07a35df1238525c5e716dd41e`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. [Method](#method) · [Raw timings](results.json)</sub>

<details>
<summary>Detailed Linux timings against the direct tools</summary>

_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on an unknown processor (2 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 2), source snapshot `e4d3e62d4180afe07a35df1238525c5e716dd41e`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](results.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 81 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 60 ms | 0.73× [0.67, 0.83] | 110 ms | 1.32× [1.13, 1.42] |
| `types` alone, cold | 55 ms | 1,005 of 1,005 | TSRS | 38 ms | 0.71× [0.66, 0.71] | 106 ms | 1.91× [1.78, 1.93] |
| `check`, nothing changed | 9 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 56 ms | 6.04× [5.21, 6.72] | 108 ms | 11.76× [10.32, 13.49] |
| `check` after editing a shared file | 24 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 59 ms | 2.33× [2.26, 2.68] | 146 ms | 6.19× [5.64, 6.56] |
| `check` after editing inside a function of a shared file | 23 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 61 ms | 2.57× [2.39, 2.70] | 129 ms | 5.76× [4.85, 6.47] |
| `check` after adding a field to a type other files use | 50 ms | 689 of 5,027 | `typos`, OXC, declarations, TSRS | 58 ms | 1.13× [1.10, 1.29] | 144 ms | 2.90× [2.70, 4.12] |
| `check` after editing a leaf file | 32 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 58 ms | 1.81× [1.45, 1.99] | 130 ms | 4.02× [3.50, 4.27] |
| the same, daemon running | 14 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 57 ms | 4.33× [4.08, 4.53] | 131 ms | 9.40× [7.81, 10.26] |
| `check` in a fresh checkout, cache shared | 13 ms | 0 of 5,027 | — | — | — | — | — |
| `test`, cold | 100 ms | 200 of 200 | `bun test --isolate` (all 200) | 59 ms | 0.63× [0.57, 0.69] | — | — |
| `test --sealed`, cold, as CI runs it | 187 ms | 200 of 200 | `bun test --isolate` (all 200) | 60 ms | 0.32× [0.28, 0.36] | — | — |
| `test`, nothing changed | 14 ms | 0 of 200 | `bun test --isolate` (all 200) | 60 ms | 4.36× [3.29, 4.50] | — | — |
| `test` in a fresh checkout, cache shared | 19 ms | 0 of 200 | — | — | — | — | — |
| `test` after editing a shared file | 32 ms | 58 of 200 | `bun test --isolate` (all 200) | 60 ms | 1.78× [1.67, 1.83] | — | — |
| `test --sealed` after editing a shared file | 125 ms | 168 of 200 | `bun test --isolate` (all 200) | 59 ms | 0.47× [0.43, 0.48] | — | — |
| `test` after editing a leaf file | 14 ms | 0 of 200 | `bun test --isolate` (all 200) | 59 ms | 4.14× [3.00, 4.24] | — | — |
| `test` after editing a producer reached by one test | 24 ms | 1 of 200 | `bun test --isolate` (all 200) | 57 ms | 2.30× [2.25, 2.58] | — | — |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 703 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 475 ms | 0.66× [0.64, 0.76] | 660 ms | 0.96× [0.91, 0.98] |
| `types` alone, cold | 373 ms | 10,050 of 10,050 | TSRS | 253 ms | 0.69× [0.65, 0.78] | 636 ms | 1.71× [1.61, 1.96] |
| `check`, nothing changed | 26 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 447 ms | 16.22× [14.68, 17.49] | 553 ms | 21.46× [19.06, 25.14] |
| `check` after editing a shared file | 154 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 486 ms | 3.00× [2.82, 3.36] | 1.16 s | 7.95× [6.90, 8.26] |
| `check` after editing inside a function of a shared file | 145 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 453 ms | 3.31× [3.10, 3.33] | 747 ms | 5.34× [5.04, 5.81] |
| `check` after adding a field to a type other files use | 350 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS | 457 ms | 1.30× [1.23, 1.34] | 1.15 s | 3.24× [2.93, 3.48] |
| `check` after editing a leaf file | 105 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 451 ms | 4.33× [3.97, 4.40] | 871 ms | 8.32× [7.74, 9.25] |
| the same, daemon running | 49 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 438 ms | 9.27× [7.60, 9.37] | 815 ms | 16.59× [12.62, 17.92] |
| `check` in a fresh checkout, cache shared | 46 ms | 0 of 50,252 | — | — | — | — | — |
| `test`, cold | 359 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 647 ms | 1.79× [1.64, 1.83] | — | — |
| `test --sealed`, cold, as CI runs it | 1.44 s | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 644 ms | 0.45× [0.43, 0.46] | — | — |
| `test`, nothing changed | 85 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 629 ms | 7.50× [6.63, 7.68] | — | — |
| `test` in a fresh checkout, cache shared | 163 ms | 0 of 2,000 | — | — | — | — | — |
| `test` after editing a shared file | 349 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 714 ms | 2.01× [1.98, 2.40] | — | — |
| `test --sealed` after editing a shared file | 1.52 s | 1,848 of 2,000 | `bun test --isolate` (all 2,000) | 701 ms | 0.47× [0.42, 0.49] | — | — |
| `test` after editing a leaf file | 89 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 640 ms | 6.93× [5.21, 7.18] | — | — |
| `test` after editing a producer reached by one test | 106 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 627 ms | 5.92× [5.62, 6.05] | — | — |

</details>
<!-- benchmarks:end -->

## Windows, against the tools run directly

The first tables use Bun. The Vitest tables cover the same edits in a workspace configured for Vitest.

<!-- windows:start -->
_Median elapsed times across 7 rounds (7 cold). Measured 2026-12-27 on AMD Ryzen 9 9950X3D 16-Core Processor (32 available CPUs, MSYS_NT-10.0-26300 3.6.12-7ca9ca52.x86_64, job limit 32), source snapshot `e4d3e62d4180afe07a35df1238525c5e716dd41e`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](windows.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 173 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 123 ms | 0.73× [0.65, 0.74] | 162 ms | 0.92× [0.90, 1.01], inconclusive |
| `types` alone, cold | 149 ms | 1,005 of 1,005 | TSRS | 108 ms | 0.73× [0.72, 0.79] | 154 ms | 1.03× [0.99, 1.07], inconclusive |
| `check`, nothing changed | 54 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 114 ms | 2.09× [2.05, 2.13] | 138 ms | 2.56× [2.49, 2.63] |
| `check` after editing a shared file | 96 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 112 ms | 1.17× [1.13, 1.20] | 194 ms | 2.04× [1.96, 2.24] |
| `check` after editing inside a function of a shared file | 97 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 114 ms | 1.17× [1.16, 1.18] | 162 ms | 1.71× [1.65, 1.73] |
| `check` after adding a field to a type other files use | 157 ms | 689 of 5,027 | `typos`, OXC, declarations, TSRS | 114 ms | 0.73× [0.71, 0.75] | 195 ms | 1.24× [1.21, 1.36] |
| `check` after editing a leaf file | 129 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 111 ms | 0.85× [0.83, 0.87] | 171 ms | 1.31× [1.29, 1.35] |
| the same, daemon running | 131 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 114 ms | 0.87× [0.81, 0.89] | 175 ms | 1.34× [1.27, 1.48] |
| `check` in a fresh checkout, cache shared | 61 ms | 0 of 5,027 | — | — | — | — | — |
| `test`, cold | 206 ms | 200 of 200 | `bun test --isolate` (all 200) | 217 ms | 1.02× [0.97, 1.07], inconclusive | — | — |
| `test`, nothing changed | 57 ms | 0 of 200 | `bun test --isolate` (all 200) | 198 ms | 3.44× [3.40, 3.52] | — | — |
| `test` in a fresh checkout, cache shared | 62 ms | 0 of 200 | — | — | — | — | — |
| `test` after editing a shared file | 163 ms | 58 of 200 | `bun test --isolate` (all 200) | 206 ms | 1.25× [1.22, 1.32] | — | — |
| `test` after editing a leaf file | 56 ms | 0 of 200 | `bun test --isolate` (all 200) | 200 ms | 3.59× [3.48, 3.70] | — | — |
| `test` after editing a producer reached by one test | 127 ms | 1 of 200 | `bun test --isolate` (all 200) | 205 ms | 1.61× [1.60, 1.65] | — | — |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 533 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 542 ms | 1.02× [1.00, 1.18], inconclusive | 800 ms | 1.50× [1.22, 1.54] |
| `types` alone, cold | 438 ms | 10,050 of 10,050 | TSRS | 489 ms | 1.12× [1.08, 1.32] | 770 ms | 1.72× [1.64, 1.77] |
| `check`, nothing changed | 130 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 545 ms | 4.10× [4.05, 4.31] | 653 ms | 5.03× [4.87, 5.07] |
| `check` after editing a shared file | 335 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 536 ms | 1.61× [1.60, 1.62] | 1.19 s | 3.59× [3.45, 3.62] |
| `check` after editing inside a function of a shared file | 337 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 535 ms | 1.59× [1.49, 1.62] | 862 ms | 2.56× [2.56, 2.64] |
| `check` after adding a field to a type other files use | 552 ms | 7,133 of 50,252 | `typos`, OXC, declarations, TSRS | 542 ms | 0.99× [0.96, 1.03], inconclusive | 1.14 s | 2.10× [1.99, 2.21] |
| `check` after editing a leaf file | 321 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 538 ms | 1.71× [1.64, 1.79] | 963 ms | 3.04× [2.89, 3.19] |
| the same, daemon running | 186 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 542 ms | 2.91× [2.74, 2.98] | 962 ms | 5.11× [4.97, 5.26] |
| `check` in a fresh checkout, cache shared | 148 ms | 0 of 50,252 | — | — | — | — | — |
| `test`, cold | 566 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 1.96 s | 3.41× [3.31, 3.58] | — | — |
| `test`, nothing changed | 183 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 1.83 s | 10.05× [9.96, 10.29] | — | — |
| `test` in a fresh checkout, cache shared | 211 ms | 0 of 2,000 | — | — | — | — | — |
| `test` after editing a shared file | 488 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 1.95 s | 3.87× [3.56, 4.08] | — | — |
| `test` after editing a leaf file | 183 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 1.87 s | 10.27× [10.02, 10.33] | — | — |
| `test` after editing a producer reached by one test | 267 ms | 1 of 2,000 | `bun test --isolate` (all 2,000) | 1.94 s | 7.21× [6.91, 7.45] | — | — |
<!-- windows:end -->

### With Vitest

Seven paired rounds on Windows with Vitest 3.2.7. Running Vitest directly runs the whole suite. The single-test
edit changes a producer with one dependent test. Brackets show the 95% bootstrap interval for the paired ratio.

#### 10,051 files in 250 units, 2,000 Vitest files

| Situation | Sergeant | Tests rerun | Direct Vitest | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| `test`, cold | 50.18 s | 2,000 of 2,000 | 37.55 s | 0.75× [0.74, 0.76] |
| `test`, nothing changed | 378 ms | 0 of 2,000 | 37.78 s | 102.03× [96.56, 121.41] |
| `test` in a fresh checkout, cache shared | 380 ms | 0 of 2,000 | — | — |
| `test` after editing a shared file | 20.10 s | 685 of 2,000 | 38.50 s | 1.93× [1.89, 1.96] |
| `test` after editing a leaf file | 317 ms | 0 of 2,000 | 37.95 s | 120.76× [103.40, 126.29] |
| `test` after editing a producer reached by one test | 1.53 s | 1 of 2,000 | 39.11 s | 25.35× [25.11, 27.67] |

#### 1,006 files in 25 units, 200 Vitest files

| Situation | Sergeant | Tests rerun | Direct Vitest | Direct / Sergeant |
| --- | ---: | ---: | ---: | ---: |
| `test`, cold | 5.24 s | 200 of 200 | 4.45 s | 0.85× [0.83, 0.86] |
| `test`, nothing changed | 74 ms | 0 of 200 | 4.49 s | 61.05× [54.92, 61.44] |
| `test` in a fresh checkout, cache shared | 82 ms | 0 of 200 | — | — |
| `test` after editing a shared file | 2.52 s | 58 of 200 | 4.57 s | 1.82× [1.79, 1.84] |
| `test` after editing a leaf file | 73 ms | 0 of 200 | 4.44 s | 61.02× [58.98, 62.84] |
| `test` after editing a producer reached by one test | 1.60 s | 1 of 200 | 4.75 s | 2.96× [2.85, 3.07] |

## Machines and raw timings

All four files record Sergeant 0.34.0 at `e4d3e62d` on 27 December 2026. The two Linux tables share a single
seven-round run. `results.json` and `rivals.json` are identical copies. OrbStack reported ten logical CPUs and no
model name. The Ubuntu container had a two-CPU quota and 11 GiB of memory on an Apple M5 Mac.

| Run | Environment | Data |
| --- | --- | --- |
| Linux, direct tools | Ubuntu 24.04.5 ARM64, OrbStack, two jobs | [results.json](results.json) |
| Linux, build systems | Same run with Bazel 9.3.2, moon 2.6.5, Nx 24.0.6 and Turborepo 2.11.11 | [rivals.json](rivals.json) |
| Windows, Bun | Windows 11 x64, Ryzen 9 9950X3D, 32 jobs | [windows.json](windows.json) |
| Windows, Vitest | Same machine, 32 jobs, Vitest 3.2.7 on Node 22.23.4 | [vitest-windows.json](vitest-windows.json) |

These runs used tsrs 7.1.0-beta.tsrs1, Bun 1.4.4 and tsgo 7.0.0-dev.20260707.2. The [save stress test](#while-files-change)
also covers macOS. We did not use macOS for the build system comparison.

## Update this page

`sgt-bench render`, in the source repository, writes the tables between the markers from the JSON files. The homepage uses
`rivals.json`. The README chart uses the AI SDK measurements in `assets/src/numbers.json`. To redraw those pictures
with the source repository checked out beside this one, run the following commands.

```sh
cd assets
pnpm install --frozen-lockfile
pnpm build ../../sergeant
```
