# README assets

The banner and diagrams in the README are rendered from the pages in `src/`, so they draw
the same anywhere GitHub shows them and can be changed by editing HTML, not pixels.

```sh
cd assets
pnpm install --frozen-lockfile
pnpm exec playwright install chromium   # once, or set CHROMIUM to a Chromium you have
pnpm build                              # every image; `pnpm build bench-check` for one
```

Each page is rendered twice, for a light and a dark GitHub, as `<name>.png` and
`<name>-dark.png`, at twice its size. A page whose `<body>` has `data-variants="single"`
is rendered once. Fonts come from `node_modules`, pinned by `pnpm-lock.yaml`.

The benchmark charts read `src/benchmarks.js`, which `data.mjs` writes from the raw runs in
`docs/benchmarks/`. `pnpm build` runs it first. To refresh the charts, replace those JSON files
with a newer run and build; `node data.mjs --tables` prints the README's tables from the same
data.

| Source | What it draws |
| --- | --- |
| `src/banner.html` | The banner. |
| `src/granularity.html` | Package-level against file-level reruns for one edit. |
| `src/how-it-works.html` | Edit, trace, key, then reuse or run sealed. |
| `src/agents.html` | Many worktrees sharing one machine, with the measured result. |
| `src/bench-headline.html` | The README's first chart: one edit inside a shared function, every build system. |
| `src/bench-check.html`, `src/bench-test.html` | `sgt check` and `sgt test` against the other build systems, drawn by `src/bench-rivals.js`. |
| `src/bench-direct.html` | Sergeant against running the same tools directly, on Linux and Windows. |
| `src/chart.js`, `src/chart.css` | The bars, scales and labels the benchmark charts share. |
| `src/theme.css`, `src/diagram.js` | Colours, fonts, and the edges between boxes. |
