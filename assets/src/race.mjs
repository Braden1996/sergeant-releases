// One row of the benchmark, drawn at real speed. Every number comes from docs/benchmarks/rivals.json.
import { heading, mono, picture, text } from "./draw.mjs";

const ROW = "check-hub";
const NAMES = { turbo: "Turborepo", "turbo-root": "Turborepo (root)", bazel: "Bazel", moon: "moon", nx: "Nx" };
const WIDE = 1000;
const LEFT = 262;
const RIGHT = 872;
const CYCLE = 14;
const count = new Intl.NumberFormat("en");
const time = (seconds) => (seconds < 1 ? `${Math.round(seconds * 1000)} ms` : `${seconds.toFixed(2)} s`);

export function race(colours, run) {
  const size = run.sizes.toSorted((a, b) => b.files - a.files)[0];
  const row = size.rows.find(({ id }) => id === ROW);
  const lanes = [
    { name: "Sergeant", timing: row.sergeant, unit: "checks", ours: true },
    ...Object.entries(row.rivals)
      .filter(([id]) => id in NAMES)
      .map(([id, timing]) => ({
        name: NAMES[id],
        timing,
        unit: id === "turbo-root" ? "root task" : "package tasks",
        ours: false,
      })),
  ].sort((a, b) => a.timing.median - b.timing.median);
  const longest = Math.max(...lanes.map(({ timing }) => timing.median));
  const top = 116;
  const step = 68;
  const tall = top + lanes.length * step + 14;

  const rows = lanes.map(({ name, timing, unit, ours }, index) => {
    const y = top + index * step;
    const width = Math.max(10, ((RIGHT - LEFT) * timing.median) / longest);
    const thick = ours ? 20 : 12;
    const ink = ours ? colours.ink : colours.body;
    const { ran, reused } = timing.work;
    return [
      text(name, { x: 30, y: y + 18, size: ours ? 24 : 21, wght: ours ? 660 : 540, fill: ink }).svg,
      text(`ran ${count.format(ran)} of ${count.format(ran + reused)} ${unit}`, { x: 30, y: y + 40, size: 15.5, wght: 430, fill: colours.quiet }).svg,
      `<rect class="b b${index}" x="${LEFT}" y="${y + 20 - thick / 2}" width="${width.toFixed(1)}" height="${thick}" rx="${Math.min(thick / 2, width / 2.6).toFixed(1)}" fill="${ours ? colours.accent : colours.waste}"/>`,
      `<g class="v v${index}">${mono(time(timing.median), { x: LEFT + width + 14, y: y + 27, size: ours ? 23 : 19, wght: ours ? 660 : 500, fill: ink }).svg}</g>`,
    ].join("");
  });
  const style = `
    .b{transform-origin:${LEFT}px 0}
    @media (prefers-reduced-motion:no-preference){
      .b,.v{animation:${CYCLE}s linear infinite both}
      ${lanes.map((_, index) => `.b${index}{animation-name:run${index}} .v${index}{animation-name:say${index}}`).join("")}
    }
    ${lanes
      .map(({ timing }, index) => {
        const end = ((0.6 + timing.median) / CYCLE) * 100;
        const start = (0.6 / CYCLE) * 100;
        return `@keyframes run${index}{0%,${start.toFixed(2)}%{transform:scaleX(0)}${end.toFixed(2)}%,to{transform:scaleX(1)}}@keyframes say${index}{0%,${end.toFixed(2)}%{opacity:0}${(end + 1).toFixed(2)}%,to{opacity:1}}`;
      })
      .join("")}`;
  const body = `<rect x=".75" y=".75" width="${WIDE - 1.5}" height="${tall - 1.5}" rx="16" fill="${colours.back}" stroke="${colours.line}" stroke-width="1.5"/>
    ${heading("Check again after one edit to a shared file", { x: 30, y: 50, size: 31, fill: colours.ink }).svg}
    ${text(`${count.format(size.files)} TypeScript files in ${size.units} packages. Shorter is faster.`, { x: 30, y: 80, size: 18, wght: 430, fill: colours.body }).svg}
    ${rows.join("")}`;
  return picture(WIDE, tall, "Time to check again after one edit to a shared file", body.replace(/\n\s+/g, ""), style);
}
