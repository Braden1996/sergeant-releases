# README graphics

These scripts draw the pictures in the README as SVG, once for a light page and once for a dark one.

```sh
cd assets
pnpm install --frozen-lockfile
pnpm build                       # this repository
pnpm build ../../sergeant        # this repository, and docs/assets in a checkout of the source
```

To change the look, edit `theme.json`. It holds the colours, the fonts and the shape of the
buttons. The logo files are in `brand/`. To use a new brand, change those two and build again. The build also puts the badge colours and the mark into the badge addresses in both READMEs.

| Source | What it draws |
| --- | --- |
| `src/banner.mjs` | The banner. The blocks are files, and three example edits play in turn |
| `src/reach.mjs` | What one edit checks again, by package and by file |
| `src/race.mjs` | One benchmark, played at real speed from `docs/benchmarks/rivals.json` |
| `src/buttons.mjs` | The links under the banner |
| `src/draw.mjs` | Text, the logo and the frame that the others share |

GitHub does not load fonts for a picture, so text is drawn as outlines. The movement stops for people who
ask their system for less motion.
