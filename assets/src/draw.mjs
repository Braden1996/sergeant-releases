// Text and shapes as SVG. GitHub shows a README image without loading fonts, so every
// string is drawn as outlines from the font files the theme names.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as fontkit from "fontkit";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
export const theme = JSON.parse(readFileSync(join(here, "..", "theme.json"), "utf8"));

function open({ package: name, file }) {
  const root = dirname(require.resolve(`${name}/package.json`));
  return fontkit.create(readFileSync(join(root, "files", file)));
}
const fonts = { sans: open(theme.sans), mono: open(theme.mono) };
const cuts = new Map();

function cut(family, wght, wdth) {
  const key = `${family} ${wght} ${wdth}`;
  if (!cuts.has(key)) {
    cuts.set(key, fonts[family].getVariation(family === "sans" ? { wght, wdth } : { wght }));
  }
  return cuts.get(key);
}

const short = (value) => String(Math.round(value * 10) / 10);

/** Outlines of `text` with its baseline at `x`, `y`, and how wide it came out. */
export function text(string, { x = 0, y = 0, size = 20, wght = 450, wdth = 100, family = "sans", tracking = 0, fill, anchor = "start" }) {
  const font = cut(family, wght, wdth);
  const scale = size / font.unitsPerEm;
  // Glyphs that join would run together once their outlines are placed one by one.
  const run = font.layout(string, { liga: false, calt: false });
  let width = 0;
  const places = run.glyphs.map((glyph, index) => {
    if (glyph.id === 0) {
      throw new Error(`The ${family} font has no glyph for a character in "${string}"`);
    }
    const at = width + run.positions[index].xOffset * scale;
    width += run.positions[index].xAdvance * scale + tracking * size;
    return { glyph, at };
  });
  width -= tracking * size;
  const left = anchor === "middle" ? x - width / 2 : anchor === "end" ? x - width : x;
  const outline = places
    .map(({ glyph, at }) =>
      glyph.path.commands
        .map(({ command, args }) => {
          const points = args.map((value, index) => short(index % 2 === 0 ? left + at + value * scale : y - value * scale));
          const letter = { moveTo: "M", lineTo: "L", quadraticCurveTo: "Q", bezierCurveTo: "C", closePath: "Z" }[command];
          return `${letter}${points.join(" ")}`;
        })
        .join(""),
    )
    .join("");
  return { svg: `<path fill="${fill}" d="${outline}"/>`, width, left, right: left + width };
}

export const heading = (string, options) => text(string, { ...theme.heading, ...options });
export const mono = (string, options) => text(string, { family: "mono", ...options });

/** The shapes of a brand file, without the metadata that comes with it. The original stays in `brand/`. */
export function shapes(file) {
  const source = readFileSync(join(here, "..", file), "utf8");
  const [, box] = source.match(/viewBox="([^"]+)"/);
  return { box, paths: [...source.matchAll(/<path[^>]*\/>/g)].map(([path]) => path).join("") };
}

/** The logo for `scheme`, `height` tall, with its top left corner at `x`, `y`. */
export function logo(scheme, x, y, height) {
  const { box, paths } = shapes(theme.logo[scheme]);
  const [left, top, , tall] = box.split(/\s+/).map(Number);
  const scale = height / tall;
  return `<g transform="translate(${short(x - left * scale)} ${short(y - top * scale)}) scale(${scale.toFixed(4)})">${paths}</g>`;
}

/** A whole picture. `title` is what a screen reader says if the page gives no other text. */
export function picture(width, height, title, body, style = "") {
  const css = style === "" ? "" : `<style>${style.replace(/\s+/g, " ")}</style>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img"><title>${title}</title>${css}${body}</svg>\n`;
}
