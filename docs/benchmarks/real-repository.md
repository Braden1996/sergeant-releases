# A real repository: the Vercel AI SDK

This page has the results behind the first chart in the [README](../../README.md#speed). We made and ran this benchmark
ourselves, on 23 December 2026.

The code is the [Vercel AI SDK](https://github.com/vercel/ai) at commit `c8bde597`: 60 packages, about 3,300 files and 810
test files. We moved a copy of it to Sergeant, and then made the same edits in both copies.

> [!IMPORTANT]
> Sergeant's times come from the code that will be the next release. Version 0.30.1 cannot run this repository as it is,
> because it does not read a lockfile that pnpm 11 or later wrote. We changed the lockfile to try it: the edit to the
> shared helper then took 2.4 s, against 0.34 s here. 0.30.1 cannot run the tests of this repository.

## Which code each system ran

- Turborepo, Nx, moon and Bazel ran the **original** code, because that is what their users have.
- Sergeant ran a **migrated copy**, which follows its rules.
- Turborepo also ran the migrated copy. This shows how much comes from the code, and how much from the build system.

Turborepo is in the tables four times: as the authors of the SDK set it up, tuned by us, tuned on the migrated copy, and
with one task for the whole repository. Nx, moon and Bazel ran the same tuned scripts.

## Check

`check` is types, lint and formatting for every system. Sergeant also checked spelling, package boundaries and import
cycles. Lower is better, and the best time in each row is bold.

| | Sergeant | Turborepo, authors' set-up | Turborepo, tuned | Turborepo, tuned, migrated code | Turborepo, one task for everything | Nx | moon | Bazel |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Nothing cached | **9.2 s** | 62.0 s | 68.5 s | 82.1 s | 17.6 s | 75.2 s | 57.1 s | 56.5 s |
| Nothing changed | 203 ms | 4.2 s | **179 ms** | 202 ms | 205 ms | 574 ms | 5.2 s | 464 ms |
| Edit one provider | **362 ms** | 5.6 s | 1.9 s | 2.1 s | 17.2 s | 2.5 s | 5.9 s | 1.9 s |
| Edit inside a helper that every provider uses | **344 ms** | 55.1 s | 43.3 s | 50.3 s | 17.8 s | 47.7 s | 44.5 s | 37.9 s |
| Add a field to a type that every provider uses | **4.5 s** | 54.3 s | 42.1 s | 47.3 s | 17.4 s | 48.7 s | 41.8 s | 37.8 s |
| Edit one file in every package | **4.0 s** | 67.2 s | 82.9 s | 76.6 s | 19.1 s | 92.6 s | 63.6 s | 67.2 s |
| Undo an edit that was already checked | 232 ms | 4.9 s | 341 ms | **216 ms** | 274 ms | 692 ms | 5.9 s | 753 ms |
| Nothing changed, and no background process | 317 ms | 4.7 s | 210 ms | **183 ms** | **183 ms** | 1.3 s | 5.9 s | 5.3 s |

## Test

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

- **When nothing changed.** Turborepo is a little faster, and also when you undo an edit. All of these take less than half a
  second.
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
- **The numbers are medians.** They come from five runs for the quick rows, two or three for the slow `check` rows, and one
  or two for the slow `test` rows. Read a gap of less than 20% there as a tie.
- **The machine** was a cloud computer with 4 cores (Intel Xeon, 2.10 GHz) and Node 22.
- **Six test files are left out for every system**, because they read files that their imports do not show.

[Every sample](real-repository.json) · [The benchmark with generated code](README.md)
