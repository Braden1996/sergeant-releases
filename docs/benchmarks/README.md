# Benchmarks

These are the timings behind the chart in the [README](../../README.md#speed). We made and ran this benchmark ourselves.
The code in it is generated, so your results will differ.

## Method

The harness generates two TypeScript workspaces with 1,005 and 10,050 files. The large one has 250 packages and
2,000 test files. Before it times a tool, the harness makes sure that the tool passes a correct workspace and fails a
broken one. Every tool runs the same type checker and the same tests.

Each time is the median of six runs. A ratio compares the other tool with Sergeant in the same run, and is the median of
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

- A first check with an empty cache took 285 ms. Running the same tools directly took 187 ms.
- A first typecheck with an empty cache took 227 ms. Running the type checker directly took 130 ms.
- A check after an edit to a file that nothing imports took 168 ms. Turborepo took 132 ms.

## Linux, against other build systems

<!-- rivals:start -->
| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 354 ms | 1.82 s<br><sub>5.12× [4.48, 5.58]</sub> | 6.20 s<br><sub>17.80× [14.60, 20.27]</sub> | 4.83 s<br><sub>14.19× [11.91, 14.66]</sub> | 5.90 s<br><sub>17.45× [14.41, 19.42]</sub> |
| `check`, nothing changed | 35 ms | 66 ms<br><sub>2.15× [1.76, 2.56]</sub> | 373 ms<br><sub>12.40× [8.95, 15.16]</sub> | 3.12 s<br><sub>108.25× [82.69, 119.21]</sub> | 210 ms<br><sub>5.62× [5.17, 7.17]</sub> |
| `check` after editing a shared file | 135 ms | 1.79 s<br><sub>13.43× [12.79, 13.77]</sub> | 6.45 s<br><sub>49.09× [44.69, 51.04]</sub> | 4.67 s<br><sub>34.83× [33.07, 37.39]</sub> | 3.64 s<br><sub>25.73× [25.50, 31.26]</sub> |
| `check` after editing inside a function of a shared file | 224 ms | 3.69 s<br><sub>14.31× [13.10, 17.50]</sub> | 21.77 s<br><sub>56.35× [46.24, 132.70]</sub> | 12.71 s<br><sub>40.78× [33.65, 81.53]</sub> | 9.94 s<br><sub>34.28× [28.96, 50.16]</sub> |
| `check` after editing a leaf file | 168 ms | 132 ms<br><sub>0.80× [0.70, 0.87]</sub> | 554 ms<br><sub>3.44× [2.63, 3.78]</sub> | 2.97 s<br><sub>17.69× [14.25, 20.68]</sub> | 325 ms<br><sub>2.05× [1.59, 2.44]</sub> |
| `check` in a fresh checkout, cache shared | 54 ms | 125 ms<br><sub>2.44× [1.97, 6.09]</sub> | — | — | 5.06 s<br><sub>107.12× [83.08, 165.78]</sub> |
| `test`, cold | 356 ms | 538 ms<br><sub>1.57× [1.31, 2.03]</sub> | 5.77 s<br><sub>16.23× [13.19, 19.40]</sub> | 4.50 s<br><sub>13.82× [10.54, 18.66]</sub> | 14.87 s<br><sub>51.94× [33.67, 57.46]</sub> |
| `test`, nothing changed | 71 ms | 89 ms<br><sub>1.14× [0.76, 1.57], inconclusive</sub> | 387 ms<br><sub>5.15× [3.90, 6.74]</sub> | 3.22 s<br><sub>43.88× [27.49, 58.23]</sub> | 288 ms<br><sub>4.04× [2.70, 5.09]</sub> |
| `test` in a fresh checkout, cache shared | 102 ms | 471 ms<br><sub>2.61× [1.74, 5.47]</sub> | — | — | 31.31 s<br><sub>265.17× [170.62, 341.87]</sub> |
| `test` after editing a shared file | 294 ms | 713 ms<br><sub>3.25× [1.22, 3.74]</sub> | 7.02 s<br><sub>24.99× [14.37, 33.37]</sub> | 5.63 s<br><sub>21.72× [11.32, 29.44]</sub> | 14.54 s<br><sub>46.42× [27.55, 72.66]</sub> |
| `test` after editing a leaf file | 54 ms | 97 ms<br><sub>1.78× [1.53, 1.99]</sub> | 450 ms<br><sub>8.27× [7.85, 11.08]</sub> | 3.47 s<br><sub>64.72× [60.12, 70.09]</sub> | 269 ms<br><sub>4.95× [4.31, 6.50]</sub> |

<sub>10,050 files in 250 units. Median elapsed times across 6 rounds (6 cold). Measured 2026-12-21 on an unknown processor (10 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 10), source snapshot `e7dde9b9aa3c22543b249fb75275e8f3875ed6d1`. Build systems measured include Turborepo 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Package checks use tsrs 7.1.0-beta.tsrs1 and isolated tests use Bun 1.4.4. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. A dash marks an unmeasured arm. [Method](#method) · [Raw timings](rivals.json)</sub>

<details>
<summary>Detailed Linux timings against other build systems</summary>

_Median elapsed times across 6 rounds (6 cold). Measured 2026-12-21 on an unknown processor (10 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 10), source snapshot `e7dde9b9aa3c22543b249fb75275e8f3875ed6d1`. Package checks use tsrs 7.1.0-beta.tsrs1 and tests use Bun 1.4.4 with isolation. Build systems measured include Turborepo 2.11.11, Nx 24.0.6, Moon 2.6.5 and Bazel 9.3.2. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. Time ranges span the fastest to slowest observations. Work counts describe the last round. Sergeant counts check results or test files. Each rival counts unit tasks. A dash marks an unmeasured arm._ [Raw timings and tool fingerprints](rivals.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 48 ms<br><sub>42 ms–77 ms, 5,027 of 5,027 redone</sub> | 192 ms<br><sub>4.04× [3.00, 4.37]</sub><br><sub>177 ms–200 ms, 25 of 25 redone</sub> | 713 ms<br><sub>15.24× [11.48, 16.06]</sub><br><sub>696 ms–741 ms, 25 of 25 redone</sub> | 429 ms<br><sub>9.08× [6.91, 9.83]</sub><br><sub>427 ms–439 ms, 25 of 25 redone</sub> | 1.74 s<br><sub>39.10× [33.92, 45.97]</sub><br><sub>1.66 s–4.05 s, 25 of 25 redone</sub> |
| `check`, nothing changed | 8 ms<br><sub>6 ms–11 ms, 0 of 5,027 redone</sub> | 22 ms<br><sub>2.60× [2.00, 3.75]</sub><br><sub>19 ms–22 ms, 0 of 25 redone</sub> | 193 ms<br><sub>24.07× [19.89, 33.24]</sub><br><sub>188 ms–218 ms, 0 of 25 redone</sub> | 225 ms<br><sub>27.37× [22.11, 39.15]</sub><br><sub>220 ms–225 ms, 0 of 25 redone</sub> | 95 ms<br><sub>12.18× [9.59, 16.97]</sub><br><sub>79 ms–146 ms, 0 of 25 redone</sub> |
| `check` after editing a shared file | 21 ms<br><sub>18 ms–26 ms, 5 of 5,027 redone</sub> | 194 ms<br><sub>9.06× [8.72, 10.70]</sub><br><sub>186 ms–269 ms, 25 of 25 redone</sub> | 776 ms<br><sub>35.89× [32.74, 40.05]</sub><br><sub>746 ms–809 ms, 25 of 25 redone</sub> | 427 ms<br><sub>19.84× [17.73, 22.02]</sub><br><sub>424 ms–434 ms, 25 of 25 redone</sub> | 327 ms<br><sub>14.77× [14.60, 17.22]</sub><br><sub>316 ms–387 ms, 25 of 25 redone</sub> |
| `check` after editing inside a function of a shared file | 21 ms<br><sub>18 ms–24 ms, 5 of 5,027 redone</sub> | 201 ms<br><sub>10.11× [8.32, 11.24]</sub><br><sub>184 ms–244 ms, 25 of 25 redone</sub> | 785 ms<br><sub>38.41× [32.83, 43.61]</sub><br><sub>755 ms–866 ms, 25 of 25 redone</sub> | 428 ms<br><sub>20.88× [18.56, 22.62]</sub><br><sub>427 ms–435 ms, 25 of 25 redone</sub> | 331 ms<br><sub>17.33× [14.10, 17.77]</sub><br><sub>305 ms–420 ms, 25 of 25 redone</sub> |
| `check` after editing a leaf file | 25 ms<br><sub>24 ms–27 ms, 5 of 5,027 redone</sub> | 65 ms<br><sub>2.57× [2.44, 2.82]</sub><br><sub>63 ms–75 ms, 1 of 25 redone</sub> | 304 ms<br><sub>12.13× [11.59, 12.44]</sub><br><sub>300 ms–313 ms, 1 of 25 redone</sub> | 329 ms<br><sub>12.60× [9.12, 13.14]</sub><br><sub>222 ms–338 ms, 1 of 25 redone</sub> | 151 ms<br><sub>5.90× [5.40, 7.05]</sub><br><sub>128 ms–183 ms, 1 of 25 redone</sub> |
| `check` in a fresh checkout, cache shared | 7 ms<br><sub>7 ms–12 ms, 0 of 5,027 redone</sub> | 28 ms<br><sub>3.72× [2.80, 4.19]</sub><br><sub>25 ms–31 ms, 0 of 25 redone</sub> | — | — | 3.69 s<br><sub>505.84× [374.83, 546.34]</sub><br><sub>3.59 s–3.90 s, 0 of 25 redone</sub> |
| `test`, cold | 56 ms<br><sub>51 ms–97 ms, 200 of 200 redone</sub> | 61 ms<br><sub>1.08× [0.75, 1.18], inconclusive</sub><br><sub>55 ms–69 ms, 25 of 25 redone</sub> | 588 ms<br><sub>10.72× [7.15, 11.15]</sub><br><sub>568 ms–607 ms, 25 of 25 redone</sub> | 327 ms<br><sub>5.92× [4.02, 6.16]</sub><br><sub>324 ms–332 ms, 25 of 25 redone</sub> | 2.14 s<br><sub>37.78× [26.05, 40.71]</sub><br><sub>2.04 s–2.20 s, 25 of 25 redone</sub> |
| `test`, nothing changed | 11 ms<br><sub>10 ms–13 ms, 0 of 200 redone</sub> | 23 ms<br><sub>2.11× [1.92, 2.37]</sub><br><sub>21 ms–24 ms, 0 of 25 redone</sub> | 215 ms<br><sub>19.18× [17.84, 31.47]</sub><br><sub>196 ms–381 ms, 0 of 25 redone</sub> | 225 ms<br><sub>20.96× [18.84, 22.92]</sub><br><sub>221 ms–226 ms, 0 of 25 redone</sub> | 108 ms<br><sub>9.47× [8.96, 14.61]</sub><br><sub>88 ms–204 ms, 0 of 25 redone</sub> |
| `test` in a fresh checkout, cache shared | 13 ms<br><sub>11 ms–14 ms, 0 of 200 redone</sub> | 27 ms<br><sub>2.02× [1.80, 2.46]</sub><br><sub>22 ms–30 ms, 0 of 25 redone</sub> | — | — | 4.32 s<br><sub>329.34× [301.11, 388.71]</sub><br><sub>4.09 s–4.51 s, 0 of 25 redone</sub> |
| `test` after editing a shared file | 27 ms<br><sub>25 ms–32 ms, 58 of 200 redone</sub> | 58 ms<br><sub>2.16× [1.95, 2.27]</sub><br><sub>56 ms–63 ms, 25 of 25 redone</sub> | 633 ms<br><sub>23.38× [21.95, 26.54]</sub><br><sub>608 ms–803 ms, 25 of 25 redone</sub> | 334 ms<br><sub>12.25× [11.29, 12.96]</sub><br><sub>328 ms–344 ms, 25 of 25 redone</sub> | 308 ms<br><sub>11.33× [10.41, 17.61]</sub><br><sub>270 ms–741 ms, 25 of 25 redone</sub> |
| `test` after editing a leaf file | 10 ms<br><sub>8 ms–11 ms, 0 of 200 redone</sub> | 30 ms<br><sub>3.00× [2.78, 3.53]</sub><br><sub>28 ms–32 ms, 1 of 25 redone</sub> | 277 ms<br><sub>28.36× [24.85, 33.27]</sub><br><sub>271 ms–287 ms, 1 of 25 redone</sub> | 229 ms<br><sub>24.43× [20.89, 30.40]</sub><br><sub>221 ms–332 ms, 1 of 25 redone</sub> | 142 ms<br><sub>15.21× [12.82, 17.56]</sub><br><sub>117 ms–216 ms, 1 of 25 redone</sub> |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Turborepo | Nx | Moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| `check`, cold | 354 ms<br><sub>332 ms–424 ms, 50,252 of 50,252 redone</sub> | 1.82 s<br><sub>5.12× [4.48, 5.58]</sub><br><sub>1.73 s–2.09 s, 250 of 250 redone</sub> | 6.20 s<br><sub>17.80× [14.60, 20.27]</sub><br><sub>5.91 s–7.07 s, 250 of 250 redone</sub> | 4.83 s<br><sub>14.19× [11.91, 14.66]</sub><br><sub>4.57 s–6.11 s, 250 of 250 redone</sub> | 5.90 s<br><sub>17.45× [14.41, 19.42]</sub><br><sub>5.37 s–7.53 s, 250 of 250 redone</sub> |
| `check`, nothing changed | 35 ms<br><sub>27 ms–55 ms, 0 of 50,252 redone</sub> | 66 ms<br><sub>2.15× [1.76, 2.56]</sub><br><sub>60 ms–118 ms, 0 of 250 redone</sub> | 373 ms<br><sub>12.40× [8.95, 15.16]</sub><br><sub>348 ms–802 ms, 0 of 250 redone</sub> | 3.12 s<br><sub>108.25× [82.69, 119.21]</sub><br><sub>2.55 s–6.51 s, 0 of 250 redone</sub> | 210 ms<br><sub>5.62× [5.17, 7.17]</sub><br><sub>142 ms–346 ms, 0 of 250 redone</sub> |
| `check` after editing a shared file | 135 ms<br><sub>127 ms–147 ms, 5 of 50,252 redone</sub> | 1.79 s<br><sub>13.43× [12.79, 13.77]</sub><br><sub>1.73 s–1.90 s, 250 of 250 redone</sub> | 6.45 s<br><sub>49.09× [44.69, 51.04]</sub><br><sub>6.20 s–6.95 s, 250 of 250 redone</sub> | 4.67 s<br><sub>34.83× [33.07, 37.39]</sub><br><sub>4.57 s–5.09 s, 250 of 250 redone</sub> | 3.64 s<br><sub>25.73× [25.50, 31.26]</sub><br><sub>3.37 s–4.09 s, 250 of 250 redone</sub> |
| `check` after editing inside a function of a shared file | 224 ms<br><sub>152 ms–443 ms, 5 of 50,252 redone</sub> | 3.69 s<br><sub>14.31× [13.10, 17.50]</sub><br><sub>2.14 s–6.42 s, 250 of 250 redone</sub> | 21.77 s<br><sub>56.35× [46.24, 132.70]</sub><br><sub>7.68 s–32.07 s, 250 of 250 redone</sub> | 12.71 s<br><sub>40.78× [33.65, 81.53]</sub><br><sub>5.91 s–15.14 s, 250 of 250 redone</sub> | 9.94 s<br><sub>34.28× [28.96, 50.16]</sub><br><sub>4.66 s–14.10 s, 250 of 250 redone</sub> |
| `check` after editing a leaf file | 168 ms<br><sub>137 ms–220 ms, 5 of 50,252 redone</sub> | 132 ms<br><sub>0.80× [0.70, 0.87]</sub><br><sub>114 ms–177 ms, 1 of 250 redone</sub> | 554 ms<br><sub>3.44× [2.63, 3.78]</sub><br><sub>518 ms–624 ms, 1 of 250 redone</sub> | 2.97 s<br><sub>17.69× [14.25, 20.68]</sub><br><sub>2.85 s–3.16 s, 1 of 250 redone</sub> | 325 ms<br><sub>2.05× [1.59, 2.44]</sub><br><sub>245 ms–568 ms, 1 of 250 redone</sub> |
| `check` in a fresh checkout, cache shared | 54 ms<br><sub>34 ms–63 ms, 0 of 50,252 redone</sub> | 125 ms<br><sub>2.44× [1.97, 6.09]</sub><br><sub>92 ms–518 ms, 0 of 250 redone</sub> | — | — | 5.06 s<br><sub>107.12× [83.08, 165.78]</sub><br><sub>4.64 s–9.79 s, 0 of 250 redone</sub> |
| `test`, cold | 356 ms<br><sub>270 ms–461 ms, 2,000 of 2,000 redone</sub> | 538 ms<br><sub>1.57× [1.31, 2.03]</sub><br><sub>421 ms–730 ms, 250 of 250 redone</sub> | 5.77 s<br><sub>16.23× [13.19, 19.40]</sub><br><sub>5.16 s–5.85 s, 250 of 250 redone</sub> | 4.50 s<br><sub>13.82× [10.54, 18.66]</sub><br><sub>4.32 s–7.40 s, 250 of 250 redone</sub> | 14.87 s<br><sub>51.94× [33.67, 57.46]</sub><br><sub>14.25 s–21.19 s, 250 of 250 redone</sub> |
| `test`, nothing changed | 71 ms<br><sub>57 ms–153 ms, 0 of 2,000 redone</sub> | 89 ms<br><sub>1.14× [0.76, 1.57], inconclusive</sub><br><sub>68 ms–102 ms, 0 of 250 redone</sub> | 387 ms<br><sub>5.15× [3.90, 6.74]</sub><br><sub>318 ms–560 ms, 0 of 250 redone</sub> | 3.22 s<br><sub>43.88× [27.49, 58.23]</sub><br><sub>2.88 s–3.69 s, 0 of 250 redone</sub> | 288 ms<br><sub>4.04× [2.70, 5.09]</sub><br><sub>220 ms–458 ms, 0 of 250 redone</sub> |
| `test` in a fresh checkout, cache shared | 102 ms<br><sub>80 ms–223 ms, 0 of 2,000 redone</sub> | 471 ms<br><sub>2.61× [1.74, 5.47]</sub><br><sub>112 ms–511 ms, 0 of 250 redone</sub> | — | — | 31.31 s<br><sub>265.17× [170.62, 341.87]</sub><br><sub>21.55 s–40.15 s, 0 of 250 redone</sub> |
| `test` after editing a shared file | 294 ms<br><sub>174 ms–493 ms, 685 of 2,000 redone</sub> | 713 ms<br><sub>3.25× [1.22, 3.74]</sub><br><sub>579 ms–1.24 s, 250 of 250 redone</sub> | 7.02 s<br><sub>24.99× [14.37, 33.37]</sub><br><sub>5.99 s–8.01 s, 250 of 250 redone</sub> | 5.63 s<br><sub>21.72× [11.32, 29.44]</sub><br><sub>5.30 s–7.03 s, 250 of 250 redone</sub> | 14.54 s<br><sub>46.42× [27.55, 72.66]</sub><br><sub>12.32 s–15.14 s, 250 of 250 redone</sub> |
| `test` after editing a leaf file | 54 ms<br><sub>50 ms–58 ms, 0 of 2,000 redone</sub> | 97 ms<br><sub>1.78× [1.53, 1.99]</sub><br><sub>76 ms–120 ms, 1 of 250 redone</sub> | 450 ms<br><sub>8.27× [7.85, 11.08]</sub><br><sub>413 ms–750 ms, 1 of 250 redone</sub> | 3.47 s<br><sub>64.72× [60.12, 70.09]</sub><br><sub>3.38 s–3.57 s, 1 of 250 redone</sub> | 269 ms<br><sub>4.95× [4.31, 6.50]</sub><br><sub>217 ms–403 ms, 1 of 250 redone</sub> |

</details>
<!-- rivals:end -->

## Linux, against the tools run directly

"Directly" means every file, with no build system. The `tsgo` columns cover types only.

<!-- benchmarks:start -->
With no edits, Sergeant reused all 50,252 check results in 28 ms, versus 206 ms for the direct pipeline run afresh. Sergeant reused results for all 2,000 test files in 42 ms, while direct Bun ran those files in 646 ms. Times are medians.

| Situation | Sergeant | Work redone | Direct tool and time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| `check`, cold | 285 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS 187 ms | 0.67× [0.64, 0.73] | 387 ms | 1.24× [1.10, 1.41] |
| `types` alone, cold | 227 ms | 10,050 of 10,050 | TSRS 130 ms | 0.57× [0.55, 0.59] | 320 ms | 1.42× [1.34, 1.57] |
| `check`, nothing changed | 28 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS 206 ms | 7.65× [7.10, 8.07] | 377 ms | 13.79× [12.78, 15.97] |
| `check` after editing a shared file | 133 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 214 ms | 1.61× [1.52, 1.80] | 774 ms | 5.86× [5.40, 6.99] |
| `check` after editing inside a function of a shared file | 136 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 209 ms | 1.54× [1.40, 1.63] | 516 ms | 3.81× [3.13, 5.91] |
| `check` after editing a leaf file | 122 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 192 ms | 1.57× [1.52, 1.71] | 568 ms | 4.66× [4.20, 4.73] |
| the same, daemon running | 75 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS 195 ms | 2.55× [2.22, 2.82] | 593 ms | 7.98× [6.77, 8.52] |
| `check` in a fresh checkout, cache shared | 43 ms | 0 of 50,252 | — | — | — | — |
| `test`, cold | 172 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) 1.05 s | 5.25× [4.27, 6.44] | — | — |
| `test`, nothing changed | 42 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 646 ms | 15.39× [14.87, 15.92] | — | — |
| `test` in a fresh checkout, cache shared | 63 ms | 0 of 2,000 | — | — | — | — |
| `test` after editing a shared file | 118 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) 637 ms | 5.38× [5.14, 5.55] | — | — |
| `test` after editing a leaf file | 41 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) 614 ms | 14.89× [14.16, 15.33] | — | — |

<sub>10,050 files in 250 units. Median elapsed times across 6 rounds (6 cold). Measured 2026-12-21 on an unknown processor (10 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 10), source snapshot `e7dde9b9aa3c22543b249fb75275e8f3875ed6d1`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds. [Method](#method) · [Raw timings](results.json)</sub>

<details>
<summary>Detailed Linux timings against the direct tools</summary>

_Median elapsed times across 6 rounds (6 cold). Measured 2026-12-21 on an unknown processor (10 available CPUs, Linux 7.0.11-orbstack-00360-gc9bc4d96ac70, job limit 10), source snapshot `e7dde9b9aa3c22543b249fb75275e8f3875ed6d1`. Check arms use tsrs 7.1.0-beta.tsrs1 and test arms use Bun 1.4.4 with isolation. The `tsgo` arm is version 7.0.0-dev.20260707.2 and checks types only. Work counts come from the last round. Ratios divide each comparison time by Sergeant’s time in the same round and take the median on a log scale. Above 1× means Sergeant took less time. Brackets show 95% bootstrap intervals. The inconclusive label uses the unrounded bounds._ [Raw timings and tool fingerprints](results.json)

#### 1,005 files in 25 units, 200 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 49 ms | 5,027 of 5,027 | `typos`, OXC, declarations, TSRS | 40 ms | 0.80× [0.44, 0.84] | 81 ms | 1.56× [0.99, 1.64], inconclusive |
| `types` alone, cold | 39 ms | 1,005 of 1,005 | TSRS | 30 ms | 0.80× [0.69, 0.84] | 80 ms | 2.04× [1.69, 2.25] |
| `check`, nothing changed | 10 ms | 0 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 4.16× [3.32, 6.22] | 68 ms | 7.68× [6.13, 10.70] |
| `check` after editing a shared file | 21 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 1.75× [1.72, 2.06] | 111 ms | 5.36× [4.72, 6.56] |
| `check` after editing inside a function of a shared file | 22 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 37 ms | 1.70× [1.51, 1.82] | 95 ms | 4.49× [3.96, 5.23] |
| `check` after editing a leaf file | 27 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 1.42× [1.30, 1.57] | 96 ms | 3.60× [3.31, 3.82] |
| the same, daemon running | 14 ms | 5 of 5,027 | `typos`, OXC, declarations, TSRS | 39 ms | 2.72× [2.03, 3.58] | 92 ms | 7.39× [5.09, 7.86] |
| `check` in a fresh checkout, cache shared | 8 ms | 0 of 5,027 | — | — | — | — | — |
| `test`, cold | 55 ms | 200 of 200 | `bun test --isolate` (all 200) | 66 ms | 1.17× [1.05, 1.30] | — | — |
| `test`, nothing changed | 10 ms | 0 of 200 | `bun test --isolate` (all 200) | 62 ms | 5.86× [5.04, 7.32] | — | — |
| `test` in a fresh checkout, cache shared | 11 ms | 0 of 200 | — | — | — | — | — |
| `test` after editing a shared file | 34 ms | 58 of 200 | `bun test --isolate` (all 200) | 65 ms | 1.95× [1.39, 2.36] | — | — |
| `test` after editing a leaf file | 10 ms | 0 of 200 | `bun test --isolate` (all 200) | 61 ms | 6.02× [3.43, 7.14] | — | — |

#### 10,050 files in 250 units, 2,000 of them tests

| Situation | Sergeant | Work done | Direct tool | Direct time | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| `check`, cold | 285 ms | 50,252 of 50,252 | `typos`, OXC, declarations, TSRS | 187 ms | 0.67× [0.64, 0.73] | 387 ms | 1.24× [1.10, 1.41] |
| `types` alone, cold | 227 ms | 10,050 of 10,050 | TSRS | 130 ms | 0.57× [0.55, 0.59] | 320 ms | 1.42× [1.34, 1.57] |
| `check`, nothing changed | 28 ms | 0 of 50,252 | `typos`, OXC, declarations, TSRS | 206 ms | 7.65× [7.10, 8.07] | 377 ms | 13.79× [12.78, 15.97] |
| `check` after editing a shared file | 133 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 214 ms | 1.61× [1.52, 1.80] | 774 ms | 5.86× [5.40, 6.99] |
| `check` after editing inside a function of a shared file | 136 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 209 ms | 1.54× [1.40, 1.63] | 516 ms | 3.81× [3.13, 5.91] |
| `check` after editing a leaf file | 122 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 192 ms | 1.57× [1.52, 1.71] | 568 ms | 4.66× [4.20, 4.73] |
| the same, daemon running | 75 ms | 5 of 50,252 | `typos`, OXC, declarations, TSRS | 195 ms | 2.55× [2.22, 2.82] | 593 ms | 7.98× [6.77, 8.52] |
| `check` in a fresh checkout, cache shared | 43 ms | 0 of 50,252 | — | — | — | — | — |
| `test`, cold | 172 ms | 2,000 of 2,000 | `bun test --isolate` (all 2,000) | 1.05 s | 5.25× [4.27, 6.44] | — | — |
| `test`, nothing changed | 42 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 646 ms | 15.39× [14.87, 15.92] | — | — |
| `test` in a fresh checkout, cache shared | 63 ms | 0 of 2,000 | — | — | — | — | — |
| `test` after editing a shared file | 118 ms | 685 of 2,000 | `bun test --isolate` (all 2,000) | 637 ms | 5.38× [5.14, 5.55] | — | — |
| `test` after editing a leaf file | 41 ms | 0 of 2,000 | `bun test --isolate` (all 2,000) | 614 ms | 14.89× [14.16, 15.33] | — | — |

</details>
<!-- benchmarks:end -->

## Windows, against the tools run directly

These are older results, from Sergeant 0.27.2. We have not measured 0.29 on Windows.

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
| Linux, direct tools | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-21, Sergeant v0.29.1 at `e7dde9b`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4, tsgo 7.0.0-dev.20260707.2 | [results.json](results.json) |
| Linux, build systems | Apple Silicon, 10 vCPUs, Linux VM in OrbStack, 2026-12-21, Sergeant v0.29.1 at `e7dde9b`, tsrs 7.1.0-beta.tsrs1, Bun 1.4.4, tsgo 7.0.0-dev.20260707.2, Bazel 9.3.2, Moon 2.6.5, Nx 24.0.6, Turborepo 2.11.11 | [rivals.json](rivals.json) |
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
