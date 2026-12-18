# Benchmark data and charts

This directory holds the recorded benchmark runs rendered into the top-level
[README](../../README.md#benchmarks):

- `rivals.json` — Linux comparison against Turborepo, Nx, Moon, and Bazel
- `results.json` — Linux comparison against the direct tools (OXC, declarations, TSRS, Bun)
- `windows.json` — Windows comparison against the direct tools (Bun)
- `vitest-windows.json` — Windows comparison against direct `vitest run` on 200 and 2,000 test files

## Rebuilding the benchmark charts

The chart inputs are the JSON runs in this directory. After refreshing them, regenerate the
charts and print the matching Markdown tables from the same inputs:

```sh
cd assets
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm build bench-headline bench-check bench-test bench-direct
node data.mjs --release --tables
```
