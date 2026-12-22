// The banner. Every block is a file and every square of blocks is a package. A file is edited, the
// files that import it light up, and the rest stay as they were.
import { heading, logo, mono, picture, text } from "./draw.mjs";

const WIDE = 1280;
const TALL = 440;
const HALF = 21;
const DEEP = 11.5;
const SIDE = 4;
const PACKAGES = 5;
const STREET = 0.8;
const CENTRE = [905, -8];
const SECONDS = 5;
const RISE = 16;

/** The files each scene edits, as package column, package row, file column, file row, then the files that import it. */
const SCENES = [
  { name: "price.ts", files: [[2, 1, 1, 2], [3, 2, 1, 0], [1, 2, 2, 1], [3, 0, 2, 3]] },
  { name: "session.ts", files: [[1, 1, 2, 2], [2, 2, 2, 1], [3, 1, 0, 2]] },
  { name: "invoice.ts", files: [[2, 2, 1, 1], [3, 1, 2, 2]] },
];

const place = ([px, py, fx, fy]) => [px * (SIDE + STREET) + fx, py * (SIDE + STREET) + fy];
const onPage = (x, y, up) => [CENTRE[0] + (x - y) * HALF, CENTRE[1] + (x + y) * DEEP - up];
const n = (value) => value.toFixed(1).replace(/\.0$/, "");
const points = (corners) => corners.map(([x, y]) => `${n(x)},${n(y)}`).join(" ");
/** Always the same mixture of heights, so that a rebuild draws the same picture. */
const height = (x, y) => 12 + ((Math.imul(x * 73 + 11, y * 151 + 7) >>> 3) % 19);

function faces(x, y, tall) {
  const [from, to] = [0.07, 0.93];
  const back = onPage(x + from, y + from, tall);
  const east = onPage(x + to, y + from, tall);
  const front = onPage(x + to, y + to, tall);
  const west = onPage(x + from, y + to, tall);
  const down = ([across, along]) => [across, along + tall];
  return [points([back, east, front, west]), points([west, front, down(front), down(west)]), points([front, east, down(east), down(front)])];
}

export function banner(colours, scheme) {
  const cycle = SCENES.length * SECONDS;
  const lit = new Map();
  SCENES.forEach(({ files }, scene) =>
    files.forEach((file, index) => lit.set(file.join(), [...(lit.get(file.join()) ?? []), { scene, edited: index === 0 }])),
  );
  const blocks = [];
  for (let px = 0; px < PACKAGES; px += 1)
    for (let py = 0; py < PACKAGES; py += 1)
      for (let fx = 0; fx < SIDE; fx += 1)
        for (let fy = 0; fy < SIDE; fy += 1) blocks.push([px, py, fx, fy]);
  const depth = (file) => place(file)[0] + place(file)[1];
  blocks.sort((a, b) => depth(a) - depth(b));

  const field = blocks.map((file) => {
    const [x, y] = place(file);
    const tall = height(file[0] * SIDE + file[2], file[1] * SIDE + file[3]);
    const [top, left, right] = faces(x, y, tall);
    const plain = `<path class="t" d="M${top}z"/><path class="l" d="M${left}z"/><path class="r" d="M${right}z"/>`;
    const turns = lit.get(file.join());
    if (turns === undefined) return plain;
    // A lit file stands taller, so that the files in front of it do not hide it.
    const [up, near, side] = faces(x, y, tall + RISE);
    const glows = turns
      .map(({ scene, edited }) => `<g class="on ${edited ? "e" : "i"}${scene}"><path fill="${colours.accentSoft}" d="M${up}z"/><path fill="${colours.accent}" d="M${near}z"/><path fill="${colours.accentDeep}" d="M${side}z"/></g>`)
      .join("");
    return `<g>${plain}${glows}</g>`;
  });

  const over = (file) => {
    const [x, y] = place(file);
    return onPage(x + 0.5, y + 0.5, height(file[0] * SIDE + file[2], file[1] * SIDE + file[3]) + RISE);
  };
  const wires = SCENES.map(({ files: [edited, ...importers] }, scene) => {
    const [ax, ay] = over(edited);
    return importers
      .map((file) => {
        const [bx, by] = over(file);
        const lift = 46 + Math.abs(bx - ax) * 0.22;
        return `<path class="w w${scene}" pathLength="1" d="M${n(ax)} ${n(ay)}Q${n((ax + bx) / 2)} ${n(Math.min(ay, by) - lift)} ${n(bx)} ${n(by)}"/>`;
      })
      .join("");
  }).join("");

  const beams = SCENES.map(({ files: [edited] }, scene) => {
    const [x, y] = over(edited);
    return `<path class="on e${scene}" fill="url(#beam)" d="M${n(x - 9)} ${n(y)}L${n(x - 2)} 0h4L${n(x + 9)} ${n(y)}z"/>`;
  }).join("");

  const lines = ["The build system", "that reads your code"].map((line, index) =>
    heading(line, { x: 62, y: 212 + index * 72, size: 78, fill: colours.ink }),
  );
  const about = ["Edit one file, and Sergeant checks only the files", "that use it. For TypeScript, Rust and Luau."].map((line, index) =>
    text(line, { x: 64, y: 338 + index * 32, size: 23, wght: 430, fill: colours.body }),
  );
  const labels = SCENES.map(({ name, files }, scene) => {
    const start = mono(name, { x: WIDE - 40, y: TALL - 56, size: 21, wght: 600, fill: colours.ink, anchor: "end" });
    const what = mono(`${files.length} checked, ${blocks.length - files.length} reused`, { x: WIDE - 40, y: TALL - 30, size: 17, wght: 480, fill: colours.accentText, anchor: "end" });
    return `<g class="s s${scene}">${start.svg}${what.svg}</g>`;
  }).join("");

  const at = (seconds) => `${((seconds / cycle) * 100).toFixed(2)}%`;
  const style = `
    .t{fill:${colours.blockTop};stroke:${colours.blockEdge};stroke-width:.8;stroke-linejoin:round} .l{fill:${colours.blockLeft}} .r{fill:${colours.blockRight}}
    .w{fill:none;stroke:${colours.wire};stroke-width:2.2;stroke-linecap:round;stroke-dasharray:1 1}
    .on,.w,.s{opacity:0} .e0,.i0,.w0,.s0{opacity:1}
    @media (prefers-reduced-motion:no-preference){
      .on,.w,.s{animation:${cycle}s infinite both}
      ${SCENES.map(
        (_, scene) => `
      .e${scene}{animation-name:edit;animation-delay:${scene * SECONDS}s}
      .i${scene}{animation-name:reach;animation-delay:${scene * SECONDS}s}
      .w${scene}{animation-name:wire;animation-delay:${scene * SECONDS}s}
      .s${scene}{animation-name:say;animation-delay:${scene * SECONDS}s}`,
      ).join("")}
    }
    @keyframes edit{0%{opacity:0}${at(0.25)},${at(4.3)}{opacity:1}${at(4.8)},to{opacity:0}}
    @keyframes reach{0%,${at(0.95)}{opacity:0}${at(1.2)},${at(4.3)}{opacity:1}${at(4.8)},to{opacity:0}}
    @keyframes wire{0%,${at(0.3)}{opacity:1;stroke-dashoffset:1}${at(1.05)},${at(3.9)}{opacity:1;stroke-dashoffset:0}${at(4.5)}{opacity:0;stroke-dashoffset:0}to{opacity:0;stroke-dashoffset:1}}
    @keyframes say{0%{opacity:0}${at(0.3)},${at(4.4)}{opacity:1}${at(4.8)},to{opacity:0}}`;

  const defs = `<defs>
    <clipPath id="card"><rect width="${WIDE}" height="${TALL}" rx="20"/></clipPath>
    <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset=".35" stop-color="${colours.back}"/><stop offset="1" stop-color="${colours.raised}"/></linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop stop-color="${colours.glow}" stop-opacity=".34"/><stop offset="1" stop-color="${colours.glow}" stop-opacity="0"/></radialGradient>
    <linearGradient id="fade"><stop offset=".45" stop-color="${colours.back}"/><stop offset=".68" stop-color="${colours.back}" stop-opacity="0"/></linearGradient>
    <radialGradient id="foot" cx="1" cy="1" r="1"><stop offset=".3" stop-color="${colours.back}" stop-opacity=".94"/><stop offset="1" stop-color="${colours.back}" stop-opacity="0"/></radialGradient>
    <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="190"><stop stop-color="${colours.accent}" stop-opacity=".12"/><stop offset="1" stop-color="${colours.accent}" stop-opacity=".8"/></linearGradient>
  </defs>`;
  const body = `${defs}<g clip-path="url(#card)"><rect width="${WIDE}" height="${TALL}" fill="url(#sky)"/>
    <ellipse cx="960" cy="210" rx="470" ry="290" fill="url(#glow)"/>
    ${field.join("")}${beams}${wires}
    <rect width="${WIDE}" height="${TALL}" fill="url(#fade)"/><rect x="${WIDE - 520}" y="${TALL - 190}" width="520" height="190" fill="url(#foot)"/>
    ${logo(scheme, 64, 54, 54)}${lines.map((line) => line.svg).join("")}${about.map((line) => line.svg).join("")}${labels}</g>
    <rect x=".75" y=".75" width="${WIDE - 1.5}" height="${TALL - 1.5}" rx="19.5" fill="none" stroke="${colours.line}" stroke-width="1.5"/>`;
  return picture(WIDE, TALL, "Sergeant. The build system that reads your code", body.replace(/\n\s+/g, ""), style);
}
