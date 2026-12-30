# A real repository: the Vercel AI SDK

This page has the results behind the first chart in the [README](../../README.md#speed). We made and ran this benchmark
ourselves. The first table is from 25 December 2026, with Sergeant 0.32.0. The other tables are from 23 December 2026, with
Sergeant 0.31.0. In each row, all systems ran on the same day and took turns.

The code is the [Vercel AI SDK](https://github.com/vercel/ai) at commit `c8bde597`: 60 packages, about 3,300 files and 810
test files. We moved a copy of it to Sergeant, and then made the same edits in both copies.

See the [separate results for Sergeant 0.35.0](README.md#ai-sdk-with-sergeant-0350). That run used
a different machine and compared a full Sergeant check with three Turborepo type checks.

## Which code each system ran

- Turborepo, Nx, moon and Bazel ran the **original** code, because that is what their users have.
- Sergeant ran a **migrated copy**, which follows its rules.
- Turborepo also ran the migrated copy. This shows how much comes from the code, and how much from the build system.

Turborepo is in the tables four times: as the authors of the SDK set it up, tuned by us, tuned on the migrated copy, and
with one task for the whole repository. Nx, moon and Bazel ran the same tuned scripts.

## Check

`check` is types, lint and formatting for every system. Sergeant also checked spelling, package boundaries and import
cycles. Lower is better, and the best time in each row is bold.

**Sergeant 0.32.0, 25 December 2026**

| | Sergeant | Turborepo, authors' set-up | Turborepo, tuned | Turborepo, tuned, migrated code | Turborepo, one task for everything | Nx | moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Nothing cached | **8.6 s** | 49.1 s | 64.8 s | 63.1 s | 14.5 s | 72.1 s | 62.3 s | 58.6 s |
| Nothing changed | **105 ms** | 3.0 s | 126 ms | 124 ms | 134 ms | 374 ms | 4.4 s | 315 ms |
| Edit one provider | **248 ms** | 3.9 s | 1.4 s | 1.4 s | 14.2 s | 1.8 s | 5.8 s | 1.3 s |
| Edit inside a helper that every provider uses | **326 ms** | 46.0 s | 35.5 s | 36.3 s | 14.1 s | 38.1 s | 42.2 s | 35.3 s |
| Add a field to a type that every provider uses | **2.8 s** | 42.8 s | 35.2 s | 33.1 s | 13.9 s | 37.6 s | 42.0 s | 34.4 s |

**Sergeant 0.31.0, 23 December 2026**

| | Sergeant | Turborepo, authors' set-up | Turborepo, tuned | Turborepo, tuned, migrated code | Turborepo, one task for everything | Nx | moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Edit one file in every package | **4.0 s** | 67.2 s | 82.9 s | 76.6 s | 19.1 s | 92.6 s | 63.6 s | 67.2 s |
| Undo an edit that was already checked | 232 ms | 4.9 s | 341 ms | **216 ms** | 274 ms | 692 ms | 5.9 s | 753 ms |
| Nothing changed, and no background process | 317 ms | 4.7 s | 210 ms | **183 ms** | **183 ms** | 1.3 s | 5.9 s | 5.3 s |

## Test

From 23 December 2026, with Sergeant 0.31.0.

| | Sergeant | Turborepo, authors' set-up | Turborepo, tuned | Turborepo, tuned, migrated code | Turborepo, one task for everything | Nx | moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Nothing cached | 182.9 s | 256.2 s | 220.9 s | **164.3 s** | 262.9 s | 208.6 s | 205.7 s | 174.1 s |
| Nothing changed | 434 ms | 467 ms | 187 ms | 200 ms | **177 ms** | 543 ms | 4.6 s | 449 ms |
| Edit one provider | **2.7 s** | 7.3 s | 5.7 s | 5.2 s | 239.6 s | 6.3 s | 7.8 s | 5.7 s |
| Edit inside a helper that every provider uses | **121.2 s** | 194.7 s | 173.9 s | 170.2 s | 201.9 s | 157.6 s | 162.1 s | 152.1 s |
| Add a field to a type that every provider uses | **350 ms** | 201.4 s | 176.5 s | 155.9 s | 189.9 s | 150.9 s | 165.2 s | 137.2 s |

The last row is short because no test runs. The edited file holds only types, and types are gone before a test starts.
Sergeant sees that nothing a test loads has changed. The other systems see a changed file.

## Where Sergeant is slower

- **When you undo an edit, and for tests when nothing changed.** Turborepo is a little faster. All of these take less than
  half a second.
- **When every test runs from nothing.** Bazel, and Turborepo on the migrated copy, were a little ahead. The gain comes
  from what Sergeant can skip.

## Is the answer correct?

A fast wrong answer is worse than a slow right one. We made 26 awkward changes, one at a time, and compared each answer
with the plain tools. A wrong pass means that the system said that all is well when it was not.

| | Sergeant | Turborepo, tuned | Nx | moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Wrong passes, out of 26 | **1** | 4 | 7 | 5 | 4 |

Sergeant's wrong pass is an edit to the code of an installed package, by hand, inside `node_modules`. The other four systems
got that one wrong too. In three cases Sergeant refused the code before the change, because it depends on something that
Sergeant cannot follow: a file that Git ignores, a file outside the package that nothing declares, and a source file that
is a link.

On 27 December 2026 we repeated the installed-package case in a smaller Vitest 4.1.11 project on Windows. We
changed a directly imported package without touching the lockfile. The original build reused a passing result.
A development build reran the test and reported the same failure as an empty cache. This targeted check leaves
the historical score above unchanged. It does not cover every transitive dependency or dynamic import.

In another historical case a test read an undeclared environment variable. The direct runner failed while Sergeant
passed both with and without the cache. The harness records that separately because both Sergeant runs saw the
same filtered environment. Declare the variables that a test needs.

We also made 399 random breakages, and compared Sergeant with the plain tools file by file. There was no wrong pass and
no false alarm. Only Sergeant went through that test, and 14 of the breakages were in shared packages.

## What the move changed

| Rule | What we did |
| --- | --- |
| Import from the file that holds the code | Rewrote the imports in about 2,100 files, and deleted 98 index files that only passed names on |
| Write the type of every export | Added types in 812 files, about 46,000 lines. This is the largest cost. 28,000 of the lines are in 41 files of model lists and API schemas |
| One version of each dependency, and none unused | Removed 307 unused entries |
| Strict TypeScript | Turned on every strict setting but three |
| No work while a file loads | Changed 11 model lists that filled themselves in when imported |

Scripts made most of the edits. 688 exceptions remain, each one recorded with a reason.

## What to know before you compare

- **The code is not the same.** Only Turborepo also ran the migrated copy, and that copy did not make it faster after an
  edit to a shared file.
- **We know Sergeant best.** Someone who knows another system better could perhaps make it faster.
- **No system ran its tests in a sandbox.** Bazel would need about 200,000 installed files for each action.
- **The numbers are medians.** They come from two to five runs for the `check` rows and the quick `test` rows, and one or two
  for the slow `test` rows. Read a gap of less than 20% there as a tie.
- **The days differ.** The cloud computer was faster on 25 December, for every system. Compare the systems within a row, and
  not one table with the other.
- **The machine** had 4 Intel Xeon cores and ran Node 22.
- **Six test files are left out for every system**, because they read files that their imports do not show.

[AI SDK timing samples](real-repository.json)

## Did the cache change the results on other projects?

On 27 December 2026, we used a development build on Windows x64 to replay five commits each from XState, Valibot
and TanStack Query. For each commit, we compared `sgt check` with a separate checkout and an empty cache. The first
commit in each project started with no saved results. Across the other 12 commits, Sergeant reused 51,535 results.

All 15 pairs reported the same diagnostics in the same order. Each run exited with code 1 because the projects
already violated the selected rules. This comparison measured repeatability. It did not time checks, run tests or
compare the diagnostics with another tool.

[Windows replay and benchmarks with generated code](README.md)
