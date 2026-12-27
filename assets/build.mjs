// Draws the README pictures with the site's own code, as WebP, for a wide page and for a phone.
//
//   pnpm install --frozen-lockfile
//   pnpm build ../../sergeant              all pictures, here and in docs/assets of the source
//   pnpm build ../../sergeant banner edit  only these
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { chromium } from "playwright";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const [source = "../../sergeant", ...only] = process.argv.slice(2);
const checkout = resolve(source);
const packages = join(checkout, "packages");
const work = join(here, "node_modules/.pictures");
const FRAMES = 16;

/** The pictures that the source repository shows too. */
const SHARED = ["banner", "steps", "closing", "button-docs", "button-site"];
const ALL = ["banner", "edit", "race", "inside", "steps", "rules", "agents", "closing", "button-start", "button-migrate", "button-docs", "button-site"];

/** `@source/x` is a file of the source repository, and `@sgt/x` one of its packages. */
const fromSource = {
  name: "source",
  setup(b) {
    b.onResolve({ filter: /^@source\// }, ({ path }) => ({ path: join(packages, path.slice(8)) }));
    // The site has the times of an earlier build. Here they are the ones in the tables of docs/benchmarks.
    b.onResolve({ filter: /real-edit\.ts$/ }, () => ({ path: join(here, "src/real-edit.ts") }));
    b.onResolve({ filter: /^@sgt\// }, async ({ path }) => {
      const [, name, ...rest] = path.split("/");
      const root = join(packages, "web", name);
      const { exports } = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
      const at = exports[["." , ...rest].join("/")];
      return { path: join(root, at) };
    });
  },
};
await rm(work, { recursive: true, force: true });
await mkdir(work, { recursive: true });
await build({ entryPoints: [join(here, "src/main.ts")], outfile: join(work, "main.js"), bundle: true, format: "esm", loader: { ".svg": "text", ".webp": "file" }, plugins: [fromSource], logLevel: "warning" });
const fonts = join(packages, "web/baseline/src/styles/fonts");
await copyFile(join(fonts, "atkinson-hyperlegible-next.woff2"), join(work, "words.woff2"));
await copyFile(join(fonts, "fira-code.woff2"), join(work, "code.woff2"));
await copyFile(join(here, "src/style.css"), join(work, "style.css"));
await writeFile(join(work, "index.html"), `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="style.css"><body></body><script type="module" src="main.js"></script>`);

const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-file-access-from-files"],
});
async function open(name, narrow, deviceScaleFactor) {
  const page = await browser.newPage({ deviceScaleFactor, viewport: { width: 1000, height: 800 } });
  page.on("pageerror", (error) => {
    console.error(name, error.stack ?? error.message);
    process.exitCode = 1;
  });
  await page.goto(`file://${work}/index.html?name=${name}${narrow ? "&narrow" : ""}`);
  await page.waitForFunction("window.ready", undefined, { timeout: 120_000 });
  return page;
}
const save = async (name, bytes) => {
  await writeFile(join(here, `${name}.webp`), bytes);
  console.log(`${name}.webp`.padEnd(28), `${Math.round(bytes.length / 1024)} kB`);
};
for (const name of ALL.filter((one) => only.length === 0 || only.includes(one))) {
  for (const narrow of name.startsWith("button") ? [false] : [false, true]) {
    const page = await open(name, narrow, 2);
    const shown = page.locator("body > *");
    const shoot = () => shown.screenshot({ omitBackground: true, type: "png" });
    const file = narrow ? `${name}-phone` : name;
    const moves = await page.evaluate("window.moves");
    await save(moves ? `${file}-still` : file, await sharp(await shoot()).webp({ quality: 86, alphaQuality: 90, effort: 5 }).toBuffer());
    if (moves && !process.env.STILL) {
      await page.close();
      // A little smaller than the still, because it is many pictures.
      const film = await open(name, narrow, 1.7);
      const shoot = () => film.locator("body > *").screenshot({ omitBackground: true, type: "png" });
      const frames = [];
      for (let frame = 0; frame < moves.seconds * FRAMES; frame += 1) {
        await film.evaluate((time) => window.step(time), frame / FRAMES);
        frames.push(await shoot());
      }
      await save(file, await sharp(frames, { join: { animated: true } }).webp({ quality: 80, alphaQuality: 80, effort: 3, loop: 0, delay: frames.map(() => Math.round(1000 / FRAMES)) }).toBuffer());
      await film.close();
    } else {
      await page.close();
    }
  }
}
await browser.close();
await mkdir(join(checkout, "docs/assets"), { recursive: true });
for (const name of SHARED) {
  for (const file of [name, `${name}-phone`, `${name}-still`, `${name}-phone-still`]) {
    await copyFile(join(here, `${file}.webp`), join(checkout, "docs/assets", `${file}.webp`)).catch(() => {});
  }
}
