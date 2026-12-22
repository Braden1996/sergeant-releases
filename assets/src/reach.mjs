// What one edit reruns, in nine files: by package on the left, and by file on the right.
import { mono, picture, text } from "./draw.mjs";

const PACKAGES = [
  { name: "domain", files: ["price.ts", "address.ts", "customer.ts"] },
  { name: "orders", files: ["cart.ts", "history.ts", "refund.ts"] },
  { name: "web", files: ["checkout.ts", "profile.ts", "search.ts"] },
];
const EDITED = "price.ts";
const REACHED = new Set(["price.ts", "cart.ts", "checkout.ts"]);
const WIDE = 1000;
const TALL = 462;
const PANEL = 486;
const CHIP = { width: 143, height: 42, gap: 9 };

function panel(left, colours, { title, note, runs }) {
  const parts = [];
  let count = 0;
  PACKAGES.forEach(({ name, files }, row) => {
    const top = 84 + row * 88;
    parts.push(mono(name, { x: left + 20, y: top + 12, size: 15.5, wght: 500, fill: colours.quiet }).svg);
    files.forEach((file, column) => {
      const x = left + 20 + column * (CHIP.width + CHIP.gap);
      const y = top + 22;
      const run = runs(file);
      count += run ? 1 : 0;
      const [fill, edge, ink] = file === EDITED ? [colours.accent, colours.accent, colours.onAccent] : run ? [`${colours.accent}26`, colours.accent, colours.ink] : ["none", colours.line, colours.quiet];
      parts.push(`<rect x="${x}" y="${y}" width="${CHIP.width}" height="${CHIP.height}" rx="9" fill="${fill}" stroke="${edge}" stroke-width="1.5"/>`);
      parts.push(mono(file, { x: x + CHIP.width / 2, y: y + 27, size: 17, wght: run ? 600 : 430, fill: ink, anchor: "middle" }).svg);
    });
  });
  const total = text(String(count), { x: left + 20, y: TALL - 30, size: 66, wght: 640, wdth: 108, tracking: -0.04, fill: colours.ink });
  return [
    `<rect x="${left + 0.75}" y=".75" width="${PANEL - 1.5}" height="${TALL - 1.5}" rx="16" fill="${colours.back}" stroke="${colours.line}" stroke-width="1.5"/>`,
    text(title, { x: left + 20, y: 44, size: 25, wght: 620, wdth: 104, tracking: -0.02, fill: colours.ink }).svg,
    ...parts,
    total.svg,
    text(count === 1 ? "file checked again" : "files checked again", { x: total.right + 14, y: TALL - 54, size: 20, wght: 600, fill: colours.ink }).svg,
    text(note, { x: total.right + 14, y: TALL - 30, size: 18, wght: 430, fill: colours.body }).svg,
  ].join("");
}

export function reach(colours) {
  const body =
    panel(0, colours, { title: "Results kept per package", note: "Every file in each package that depends on it", runs: () => true }) +
    panel(WIDE - PANEL, colours, { title: "Results kept per file, in Sergeant", note: "The edited file, and the files that import it", runs: (file) => REACHED.has(file) });
  return picture(WIDE, TALL, "What one edit to price.ts checks again", body);
}
