// The links under the banner, drawn as buttons.
import { picture, text } from "./draw.mjs";

const BUTTONS = [
  { id: "start", label: "Quick start", main: true },
  { id: "docs", label: "Documentation" },
  { id: "compare", label: "Compare" },
  { id: "benchmarks", label: "Benchmarks" },
  { id: "migrate", label: "Migrate" },
];
const TALL = 40;

export function buttons(colours) {
  return BUTTONS.map(({ id, label, main = false }) => {
    const words = text(label, { x: 18, y: 25.5, size: 16, wght: main ? 640 : 560, fill: main ? colours.back : colours.ink });
    const wide = Math.ceil(words.width + 36);
    const plate = `<rect x=".75" y=".75" width="${wide - 1.5}" height="${TALL - 1.5}" rx="10" fill="${main ? colours.ink : colours.back}" stroke="${main ? colours.ink : colours.line}" stroke-width="1.5"/>`;
    return [id, picture(wide, TALL, label, plate + words.svg)];
  });
}
