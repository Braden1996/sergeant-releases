// Draws every README graphic from theme.json, once for a light page and once for a dark one.
//
//   pnpm install --frozen-lockfile && pnpm build
//   pnpm build ../../sergeant     also puts them in the source repository's docs/assets
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { banner } from "./src/banner.mjs";
import { buttons } from "./src/buttons.mjs";
import { shapes, theme } from "./src/draw.mjs";
import { race } from "./src/race.mjs";
import { reach } from "./src/reach.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const run = JSON.parse(await readFile(join(here, "..", "docs", "benchmarks", "rivals.json"), "utf8"));

const pictures = new Map();
for (const scheme of ["light", "dark"]) {
  const colours = theme[scheme];
  const add = (name, svg) => pictures.set(`${name}-${scheme}.svg`, svg);
  add("banner", banner(colours, scheme));
  add("reach", reach(colours));
  add("race", race(colours, run));
  for (const [name, svg] of buttons(colours)) add(`button-${name}`, svg);
}

/** The live badges come from shields.io, which takes their colours and logo from the address. */
const { box, paths } = shapes(theme.badge.mark);
const mark = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${paths}</svg>`).toString("base64");
const badge = `labelColor=${theme.badge.label}&color=${theme.badge.value}&logo=${encodeURIComponent(`data:image/svg+xml;base64,${mark}`)}`;

const other = process.argv[2];
const places = [{ readme: join(here, "..", "README.md"), images: here }];
if (other !== undefined) {
  places.push({ readme: resolve(other, "README.md"), images: resolve(other, "docs", "assets") });
}
for (const { readme, images } of places) {
  await mkdir(images, { recursive: true });
  const page = await readFile(readme, "utf8");
  const shown = [...pictures].filter(([name]) => page.includes(`/${name}`));
  for (const [name, svg] of shown) await writeFile(join(images, name), svg);
  await writeFile(readme, page.replace(/labelColor=[^"\s)]*/g, () => badge));
  console.log(`assets: ${shown.length} pictures in ${images}`);
}
