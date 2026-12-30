# Foreground checks on Apple Silicon

On 29 December 2026 the native arm64 release on a MacBook (Mac17,2, Apple M5, four performance and six efficiency cores, 32 GiB, APFS, macOS 26.6.2 build 25G83, Darwin 25.6.0) took **30.51 ms** for the median unchanged check and **74.84 ms** after a leaf comment edit. The most consistent benefit was lower CPU time. The concurrent median moved up 0.26 ms and the slowest concurrent command took 87.56 ms.

## Reproduction

The baseline is `690087c07a31e964fba18cd4346e80ba55a52ab5`. Build each revision in its own worktree with Rust 1.100.0. Save each executable outside the Cargo target before switching builds.

```sh
export CARGO_TARGET_DIR=.sergeant/work/cargo
cargo build --release --locked --bin sgt --bin sgt-bench
"$CARGO_TARGET_DIR/release/sgt-bench" generate --files 10000 --out .sergeant/work/fixtures
```

Use the generated `ws10000` with its pnpm lock and installed declarations. Make four independent Git worktrees of that fixture, including the same dependencies in each. There are 250 units, 10,050 TypeScript sources and 10,051 reported files. Give each checkout its own absolute `SGT_CACHE_DIR`. Remove only the fixture's `.sergeant` and private cache for empty-cache runs. The OS file cache stays warm.

- Invoke `sgt --json check` with default jobs (nine here). A Python 3.14 harness timed process launch through pipe collection and exit with `monotonic_ns`. It recorded output, status, load average and `wait4` resource usage. No builds or tests ran alongside the timings.
- Restore inputs, wait over two seconds, prime each tree twice, then run four rounds of 101 standalone checks and 201 simultaneous pairs per executable. Start the two callers together at a barrier. Alternate which build goes first, reversing the starting order between rounds. Assign baseline/candidate to AB/CD, CD/AB, BA/DC and DC/BA, using the first checkout of each pair for standalone checks.
- Repeat edits in two independently primed rounds with assignments AB/CD then CD/AB. Rewrite `runtimes/app49/src/m31.ts` with a distinct trailing comment, a changed multiplier in the function body or a new exported number. For `libraries/lib000/src/m0.ts`, change the multiplier or add a new optional interface property. Each edit starts from original bytes for that file. Check immediately, without a settling delay. Run empty-cache checks separately on restored sources.
- Each scenario starts with one additional unmeasured iteration per executable. Include every measured run. Percentiles use nearest rank. For small samples high percentiles often equal the maximum. All raw observations and experimental binaries are local in ignored scratch space.

## End-to-end results

Times are milliseconds, **median / p95 / p99 / maximum**. Counts are per build. A slower-pair sample is the larger of the two command times.

| Scenario | Count | Baseline | Candidate |
| --- | ---: | ---: | ---: |
| Unchanged | 404 | 33.16 / 34.23 / 34.60 / 38.55 | 30.51 / 31.96 / 32.37 / 33.22 |
| Concurrent | 1,608 | 45.02 / 47.70 / 48.84 / 53.73 | 45.28 / 46.87 / 48.00 / 87.56 |
| Slower per pair | 804 | 45.55 / 47.87 / 48.96 / 53.73 | 45.65 / 46.94 / 48.10 / 87.56 |
| Leaf comment | 102 | 82.50 / 84.37 / 85.36 / 86.39 | 74.84 / 76.77 / 79.08 / 79.14 |
| Leaf body | 62 | 82.12 / 83.53 / 102.64 / 102.64 | 74.73 / 75.88 / 78.25 / 78.25 |
| Leaf export | 62 | 82.81 / 84.29 / 86.02 / 86.02 | 74.95 / 76.62 / 76.99 / 76.99 |
| Hub body | 26 | 115.93 / 117.90 / 119.51 / 119.51 | 108.46 / 112.06 / 112.22 / 112.22 |
| Hub interface | 22 | 320.95 / 381.15 / 389.32 / 389.32 | 317.42 / 361.58 / 380.41 / 380.41 |
| Empty cache | 21 | 351.45 / 358.76 / 359.09 / 359.09 | 339.87 / 353.19 / 373.68 / 373.68 |

The empty-cache median fell 3.3%, with a higher maximum. The reference 61 ms historical macOS daemon edit used a different benchmark. The current leaf median is about 14 ms above that number.

### Sustained rounds

Each cell gives baseline → candidate. The one-minute load average ranged from 3.44 to 10.37. Between rounds `pmset -g therm` recorded no thermal or performance warning. These are observational results with normal scheduling and no core pinning. We did not measure temperatures or battery energy.

| Round | Standalone median / p95 | Concurrent median / p95 | Concurrent p99 | Slower per pair p95 |
| --- | ---: | ---: | ---: | ---: |
| 1 | 33.12 / 34.20 → 30.39 / 31.50 | 44.81 / 47.33 → 45.13 / 46.73 | 48.34 → 47.33 | 47.40 → 46.82 |
| 2 | 33.13 / 34.15 → 30.53 / 32.12 | 45.03 / 47.45 → 45.38 / 46.67 | 48.47 → 47.30 | 47.53 → 46.74 |
| 3 | 33.27 / 34.14 → 30.58 / 31.70 | 45.07 / 48.07 → 45.41 / 46.91 | 49.22 → 48.45 | 48.19 → 46.95 |
| 4 | 33.16 / 34.34 → 30.47 / 31.87 | 45.08 / 47.67 → 45.25 / 47.05 | 48.77 → 74.54 | 47.89 → 47.12 |

Seven candidate commands in four pairs exceeded 60 ms in rounds 3 and 4. In three pairs both callers slowed. Their CPU times were lower than usual. The observations do not identify the cause. The p95 benefit held in all four rounds, but the p99 benefit did not.

| Edit | Round 1 median / p95 | Round 2 median / p95 |
| --- | ---: | ---: |
| Leaf comment | 82.41 / 84.63 → 74.60 / 75.81 | 82.55 / 84.10 → 74.95 / 77.74 |
| Leaf body | 81.90 / 83.53 → 74.73 / 76.66 | 82.19 / 83.67 → 74.72 / 75.88 |
| Leaf export | 82.62 / 84.51 → 75.04 / 76.74 | 82.84 / 84.29 → 74.82 / 75.74 |
| Hub body | 116.09 / 119.51 → 108.47 / 109.73 | 114.56 / 117.27 → 108.03 / 112.22 |
| Hub interface | 320.85 / 381.15 → 316.80 / 361.58 | 321.06 / 389.32 → 318.04 / 380.41 |

### Resource use

Median per-command user plus system CPU time and peak resident memory, baseline → candidate. The largest reduction came from kernel time, which fell from 115.84 to 72.74 CPU ms on unchanged checks.

| Scenario | CPU ms | Peak MiB |
| --- | ---: | ---: |
| Unchanged | 142.44 → 95.54 | 50.56 → 48.75 |
| Concurrent | 158.19 → 140.10 | 50.80 → 48.80 |
| Leaf comment | 371.17 → 305.28 | 146.42 → 145.42 |
| Hub interface | 1,666.53 → 1,605.25 | 369.68 → 369.01 |
| Empty cache | 2,313.92 → 2,261.33 | 413.19 → 412.27 |

The generator links the bundled declarations from `sgt_testkit`. They stayed read-only in timed runs. Separate replay trees received private copies for mutation. In two extra unchanged checks per build, only the 668-byte log changed. Five more leaf edits per build each changed 13 files totalling about 1.98 MB, almost all the atomically replaced graph state. No dependency tree or restored installation changes appeared. This compares inode, size and nanosecond mtime snapshots under the workspace state, dependency and private cache directories. Darwin reported zero output blocks even on edits. File deltas cannot count transient files, write calls or physical SSD traffic.

### Private dependency copies

To test the effect of the generator's shared read-only declaration fixture, replace the link in each of the four trees with an independent copy. Clear the private caches and prime again. Two additional rounds used 51 standalone, 81 paired and 25 leaf iterations each, swapping tree assignments between rounds. Keep these separate from the primary comparison.

| Scenario | Round 1 median / p95 | Round 2 median / p95 | Pooled median / p95 |
| --- | ---: | ---: | ---: |
| Unchanged | 32.87 / 34.09 → 31.38 / 32.69 | 33.59 / 35.75 → 30.32 / 31.61 | 33.28 / 35.71 → 30.85 / 31.99 |
| Concurrent | 44.23 / 46.61 → 45.53 / 46.82 | 43.56 / 46.99 → 44.39 / 46.12 | 43.83 / 46.88 → 44.94 / 46.61 |
| Leaf comment | 82.20 / 84.16 → 74.81 / 75.97 | 82.61 / 83.76 → 74.99 / 75.98 | 82.54 / 83.99 → 74.95 / 75.98 |

The candidate's slowest leaf sample was 87.90 ms versus 84.35 ms. The concurrent median again rose slightly and CPU time per concurrent command fell from 153.69 to 137.97 ms.

### Follow-up on shared types

After the first pass, a change to an exported type still spent much of the check opening and hashing source files. On macOS, the TypeScript reader now splits large reads into about four batches. It checks each file against the same digest as before. Parsing and diagnostics can still use the full thread pool.

This comparison starts from the **first optimized build above**. It isolates the additional change to the TypeScript reader. Repeat the private-copy setup twice, swapping the two pairs of worktrees. Alternate build order and discard one priming iteration per case. The shared type edit adds a uniquely named optional number property. The body edit changes arithmetic without changing the signature. Each row gives pooled elapsed milliseconds and median process CPU milliseconds.

| Case | Runs per build | Median | p95 | CPU |
| --- | ---: | ---: | ---: | ---: |
| Shared type | 50 | 295.72 → 267.48 | 356.66 → 331.40 | 1495.75 → 1090.02 |
| Shared body | 22 | 109.27 → 109.57 | 116.45 → 115.91 | 359.49 → 359.53 |
| Leaf comment | 62 | 75.82 → 75.22 | 77.86 → 76.92 | 307.74 → 299.75 |
| Leaf body | 42 | 75.92 → 74.98 | 77.10 → 76.07 | 306.52 → 297.99 |
| Leaf export | 42 | 75.77 → 75.22 | 77.31 → 76.36 | 307.06 → 297.38 |
| Unchanged | 102 | 30.76 → 30.80 | 32.20 → 31.99 | 95.67 → 95.80 |
| Two worktrees, per command | 324 | 45.71 → 45.59 | 47.29 → 47.25 | 140.75 → 140.72 |
| Cold | 14 | 331.84 → 329.81 | 349.05 → 351.03 | 2190.13 → 2203.44 |

The shared type edit saved 9.5% elapsed time and 27% CPU. Median kernel CPU fell from 820 to 422 ms. Peak resident memory stayed near 379 MiB. Two batches saved more CPU but took longer. Changing read buffers and indexing the overlay by position added complexity with little benefit. The final build repeated all 41 replay steps below with identical ordered diagnostics and exit codes.

## What moved the critical path

An instrumented build put launch to Rust main around 5.7 ms, pool setup around 0.17 ms and main return through pipe collection and exit around 1.8 ms. Those stage estimates use synchronized wall-clock stamps across processes. The end-to-end tables use monotonic time. The macOS sampler captured too little of one short process. Temporary internal timings and `--trace` were more useful.

- In an exploratory randomized sweep with 21 warm runs and 17 pairs per setting, 1, 2, 4, 6, 8, 9 (automatic) and 10 workers gave standalone medians of 43.99, 34.82, 30.18, 31.58, 32.31, 32.54 and 32.08 ms. Concurrent p95 was 54.62, 45.06, 46.19, 46.98, 46.95, 48.70 and 48.34 ms. CPU time rose from about 82 to 162 ms across the sweep.
- Restrict only the macOS workspace walk to at most four workers and target four batches of warm source verification. Respect smaller pools. Leave cold hashing and parsing on the normal pool. With less contention, installed validation dropped from about 6.5 to 2 ms while overlapping the source pass. The first paired experiment reduced standalone CPU time from 147 to 97 ms and wall time from 33.36 to 31.00 ms.
- When boundaries already request all sources, use the workspace list directly. Loading still filters source paths, checks captured digests and resolves imported data. Scoped checks retain the reachability walk. Skip duplicate TypeScript member collection on a complete configured selection, query just the unit's config range and rule out paths without a fixtures directory before looking up their unit. Together these changes reduced leaf time from 81.45 to 75.57 ms over 35 pairs.
- Keep the verified index encoded when a recently touched source needs a read but cannot supply a settled stamp. The next consumer needing facts still expands the verified snapshot. In 41 rapid touch pairs the median went from 32.92 to 30.73 ms and peak RSS from 58.36 to 50.67 MiB. That trial also used binary search for config keys, dropped after no measurable benefit on unchanged or edited inputs. Repeating just the deferred decoding comparison on private dependency copies gave 31.96 → 30.24 ms and 53.41 → 46.31 MiB over 61 pairs.
- A candidate trace spent 7.75 ms walking, 6.07 ms validating source digests, 3.32 ms constructing the whole key, 6.56 ms loading the graph and 30.63 ms checking types after one leaf edit. A single TypeScript miss still built a 174-file program (4.88 ms overlay, 10.32 ms build). Boundary work overlapped types. Public hub changes invalidate much more of the graph. Those costs and the graph write are the next places to look.

### Experiments left out

- A scratch C probe compared `getattrlistbulk` with `stat` for all 10,050 stationary regular files. Requested attribute masks, inode, device, file size, mtime and ctime agreed. Sixteen serial passes per API gave 8.42 vs 10.82 ms medians. That does not prove equivalence for a replaced path, a link, a partial attribute response or a race between enumeration and validation. The parallel verification pass already takes about 6 ms. Keep live stamp checks and the open-file checks around reads.
- Removing three dylib loads with the linker changed the unchanged median from 30.95 to 30.96 ms. Switching to the system allocator reduced leaf peak RSS from 149 to 125 MiB but increased leaf time from 76.66 to 87.02 ms and cold time from 328.53 to 382.17 ms. Neither change survived. The measured release executable grew from 94,686,832 to 94,726,464 bytes.

## Worktree readiness

Use a local pnpm 10.28.0 checkout with a successful install and check, an eligible receipt and a shared action cache. Add plain JavaScript payload files of about 9.9 KB each under the root installation, with absolute sibling and relative payload links in unit installations. The 24-unit case has 480 TS sources and 600 payload files. The single-unit case has 20 TS sources and 5,000 payload files. No network downloads are timed.

Create a new branch and checkout each time. Alternate method and build order, with one warmup per cell. Time until dependencies are ready, then through the first successful check. Verify the graph state, distinct inodes, rebased links and independent writes before removing the disposable checkout. All times are milliseconds, baseline → candidate. The p95 here is the maximum.

| Fixture and method | Runs per build | Ready median | First check median | Total median | Total p95 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 24 units, Git + install | 17 | 274.35 → 245.47 | 20.85 → 18.10 | 295.04 → 263.09 | 331.43 → 268.48 |
| 24 units, sgt worktree add | 17 | 283.69 → 253.47 | 20.86 → 18.09 | 303.86 → 272.64 | 311.69 → 306.37 |
| One unit, Git + install | 9 | 691.86 → 702.97 | 14.22 → 12.15 | 705.36 → 715.08 | 765.80 → 736.91 |
| One unit, sgt worktree add | 9 | 721.19 → 700.54 | 14.36 → 12.08 | 735.90 → 712.61 | 786.63 → 794.52 |

For Git-created worktrees the install itself took 225.10 → 195.98 ms and 672.76 → 683.61 ms respectively. The gain comes from staging separate private unit installations in up to three batches alongside the root on the existing pool. The shared source lock, link checks, before/after stamp checks, pending marker and serial publication with the receipt last still apply. The large single installation dominates its case and shows no consistent speedup.

On this APFS volume `/bin/cp -cRp` took about 532 ms for 5,000 files. An isolated directory clone took 447 ms initially, then 27–29 ms. [Apple discourages directory cloning](https://github.com/apple-oss-distributions/xnu/blob/main/bsd/man/man2/clonefile.2). A regular-file prototype took 226–245 ms at four workers versus 419–430 ms serial, but omitted full metadata and link handling. Keep the bounded copy command and its private-copy fallback. The isolation probes do not establish how many extents the filesystem shared.

## Verification and portability

Two cached checkouts (baseline and candidate) and a third candidate checkout with `--fresh` and both cache locations cleared agreed on exit status and ordered JSON, normalizing checkout roots. The 21-step sequence was cold, nine unchanged, nine comments, one type failure and rollback. Twenty more steps exercised settlement, same-size restored mtime, atomic replacement, hard links, Unicode and long paths, symlink changes, config and lockfile edits, installed declarations, truncated graph state, hub edits and recovery. Four callers also reproduced the same error concurrently.

A separate nine-step fixture checked actual changes to an imported symlink, an installed package's declared type and lockfile presence. Each broke and recovered as expected. In an additional four-worktree shared-cache exercise, first population took about two seconds with contention. The next five groups completed within 77 ms per command. Status showed zero active commands, running jobs or waiters afterward.

This comparison covers foreground checks. The repository separately documents a [test-runner gap](../../packages/tools/sgt/tests/adversarial/cases/README.md#known-gaps) involving an extensionless import resolving to JavaScript. Reproducing the case with both builds gave the same failure category and exit status with and without a cache. Module resolution is unchanged.

The graph, fixture, TypeScript and delayed decoding changes are portable. Repeat the edit and fresh-result comparisons on Linux and Windows before drawing conclusions about either. The macOS walk and batching settings are specific to the measured host. Windows keeps its eight-batch validation policy. For Linux CI, measure metadata contention on the runner filesystem and whether multiple independent reflink copies actually help before changing either setting.

The local release passed doctor and check (1,803 files). The Rust workspace suite reported 2,119 passes, zero failures and eight ignored tests. All 158 optimized adversarial tests also passed. After isolating the offline Mise fixture, the CLI suite passed again and the final `sgt test` covered 68 files (one run, 67 previously passed, eight individual tests skipped). Strict Clippy, formatting and the locked test build passed. No dependency or on-disk format changed.

### Release checks after the shared type change

The new preload test exercised held text, stale text, missing files and a concurrent edit. The repository passed
`sgt check` on 1,801 files after sync and `sgt test` on 68 files (11 run, 57 reused, eight individual tests skipped).
`sgt verify` reported the same answers with and without the cache for checks, tests and build outputs.
Strict workspace Clippy, rustdoc and the second-pass sample workspace passed too.

All 39 monorepo and 10 lifecycle cases passed on macOS arm64, Windows x64,
Ubuntu arm64 and emulated Ubuntu x86-64.
The five save patterns and the four-worktree run also passed on each. Saves alone triggered no checks.
These stress runs overlapped other validation work. They test correctness and resource limits, not relative speed.

### Final packaging checks

The first Windows archive printed the version but failed to link installed providers. The launcher
fix at `c31066cb` adds the Windows SDK libraries for automation and properties. The rebuilt native
archive passed offline installs and frozen reinstalls with Rust alone and with all 30 providers.
This fix did not change the benchmarked executables.

The final Mac verification passed for checks, tests and builds. Two earlier attempts exposed a
named browser test failure. The detailed repeat showed the expected pass on stdout and a timeout
warning on stderr during a staged Node version probe. The assertion checks both streams. We used
a temporary read-only copy of the same Node 22.23.4 binary, verified byte for byte. Another attempt
hit a 450 ms silence limit in a test of progress reporting. That fixture now runs for four seconds,
checks all 20 progress messages and must outlast the same three-second limit used on Windows.
Production timeout settings are unchanged.

## Release comparison at 426a7e7f

`sgt-bench compare` ran against the original Windows handoff on the same Mac. Seven scenarios improved
and two were within the tolerance. The separate procedural performance gate also passed.

On Ubuntu arm64, Callgrind counted the same instructions in all nine measured paths at `690087c0`
and `426a7e7f`. The container kept address randomization enabled. These are instruction counts only.

On the M5, `sgt unused` checked 10,000 leaf modules in 158 ms cold, 125 ms unchanged and 120 ms
after a function body edit. It found the newly unused module in 121 ms after we removed its last
consumer. These are single runs with an expected result for each edit.

### Wall-clock comparison

1207 files, changes within 5% count as the same.

| Scenario | Base | Head | Change | 99% interval | Rounds | Verdict |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| check, cold | 65.5 ms | 64.3 ms | -1.8% | -3.5% to +1.8% | 10 | same |
| check, nothing changed | 13.9 ms | 11.5 ms | -17.4% | -18.2% to -16.1% | 10 | faster |
| check, one hub file edited | 29.2 ms | 27.2 ms | -6.7% | -8.1% to -5.6% | 10 | faster |
| fmt --check, cold | 29.9 ms | 28.0 ms | -5.7% | -7.0% to -4.9% | 50 | faster |
| lint, cold | 32.9 ms | 30.9 ms | -5.9% | -6.7% to -4.8% | 80 | faster |
| types, cold | 57.6 ms | 56.9 ms | -0.8% | -3.5% to +1.4% | 20 | same |
| types, one hub file edited | 25.1 ms | 23.1 ms | -8.6% | -9.5% to -5.9% | 10 | faster |
| rdeps --tests of a hub file | 12.4 ms | 10.3 ms | -16.3% | -17.6% to -13.1% | 10 | faster |
| test, every pass cached | 20.4 ms | 17.9 ms | -11.9% | -12.6% to -9.9% | 10 | faster |

### Cold Luau checks

The direct-tool gate passed for Rust. On this Mac, the cold Luau case exceeded its 0.53 s budget with the
writable Mise executables. The first run took 0.75 s. In a five-round comparison, the best time was 0.80 s
on the handoff build and 0.70 s on the candidate. Direct `luau-lsp` took 0.02 s.

The trace put almost all the time in the types phase. Each cold run stages private copies of writable
executables. With byte-identical read-only copies of `luau-lsp` and Lune, both builds passed in 0.11 s.
Sergeant can hard-link those files. These measurements use separate empty caches on every round.
The user's installed tools and the rules for writable files are unchanged.
