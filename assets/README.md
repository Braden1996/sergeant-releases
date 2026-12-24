# README pictures

These are the pictures of the two READMEs. They are drawn by the code of [sergeant.build](https://sergeant.build), so they
have the same 3D scene, chart, colours and fonts as the site.

You need a checkout of the source repository, with its packages installed:

```sh
cd assets
pnpm install --frozen-lockfile
pnpm build ../../sergeant                # every picture, here and in docs/assets of the checkout
pnpm build ../../sergeant race agents    # only these
STILL=1 pnpm build ../../sergeant        # without the two moving pictures, which take several minutes
```

| File | What it holds |
| --- | --- |
| `src/numbers.json` | The measured times that the pictures show. Change them after a new benchmark, and change the `alt` texts and the tables with them |
| `src/pictures.ts` | The words and the layout of each picture |
| `src/scene.ts` | The views of the site's 3D scene |
| `src/style.css` | The look of the frames, the windows and the buttons |
| `build.mjs` | Opens each picture in Chromium, and saves it as WebP |
| `brand/` | The logo, from the site |

Each picture has a version for a wide page and one for a phone. A picture that moves also has a still, which people see if
they ask their system for less motion. The pictures are dark cards, so that one file works on a light page and on a dark
one.
