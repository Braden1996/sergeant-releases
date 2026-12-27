// Every picture in the READMEs: the words around it, and the drawing from sergeant.build that goes in it.
import { FIRST, type Scene } from "@source/sites/www/src/home/why/aim.ts";
import { FILES, PIECES, PRICE } from "@source/sites/www/src/home/why/graph.ts";
import { RULES, reachOf } from "@source/sites/www/src/home/why/rules.ts";
import { createStage, type Rooms } from "@source/sites/www/src/home/why/stage.ts";
import { HOUR, finished, SIDES, waited } from "@source/sites/www/src/home/agents/fleet.ts";
import { createPicture, everyone } from "@source/sites/www/src/home/agents/picture.ts";
import mark from "../brand/mark-on-dark.svg";
import numbers from "./numbers.json";
import { createScene, type Look } from "./scene.ts";

/** One picture. `step` draws a moment of a picture that moves, in seconds. */
interface Drawn {
  readonly step?: (time: number) => void;
}
export interface Picture {
  readonly html: string;
  readonly draw?: (root: HTMLElement, narrow: boolean) => Promise<Drawn | void>;
  /** How long a picture that moves is, and which moment stands for all of it. */
  readonly moves?: { readonly seconds: number; readonly still: number };
}

const find = <T extends HTMLElement>(root: HTMLElement, what: string): T => root.querySelector<T>(what) ?? fail(what);
const fail = (what: string): never => {
  throw new Error(`nothing matches ${what}`);
};
const logo = `<div class="name"><svg viewBox="0 0 100 100">${[...mark.matchAll(/<path[^>]*\/>/g)].map(([path]) => path).join("")}</svg>sergeant</div>`;
const wait = (seconds: number): string => (seconds < 1 ? `${Math.round(seconds * 1000)} ms` : `${seconds.toFixed(1)} s`);
const many = new Intl.NumberFormat("en");
const ease = (part: number): number => {
  const held = Math.min(1, Math.max(0, part));
  return held * held * (3 - 2 * held);
};

/** A place for the glass repository. */
const FIELD = `<canvas class="fill"></canvas>`;
async function field(canvas: HTMLCanvasElement) {
  const scene = createScene(canvas);
  while (!scene.built()) await new Promise((done) => setTimeout(done, 20));
  const [wide, high] = [canvas.clientWidth * devicePixelRatio, canvas.clientHeight * devicePixelRatio];
  return (look: Look) => scene.draw(wide, high, look);
}
/** The same for a picture that moves. As it ends, what it began with comes back over it, so that it can start again. */
async function loop(canvas: HTMLCanvasElement, first: Look) {
  const draw = await field(canvas);
  draw(first);
  const start = new Image();
  start.className = "fill";
  start.src = canvas.toDataURL();
  await start.decode();
  canvas.after(start);
  return (look: Look, back: number): void => {
    draw(look);
    start.style.opacity = String(back);
  };
}

const COLOURS: readonly (readonly [RegExp, string])[] = [
  [/^\/\/.*/, "#7a968c"],
  [/^(["'`])(?:(?!\1).)*\1/, "#a6da95"],
  [/^(?:import|from|export|function|return|const)\b/, "#c6a0f6"],
  [/^(?:string|number)\b/, "#eed49f"],
  [/^\w+(?=\()/, "#8aadf4"],
  [/^\d+/, "#f5a97f"],
  [/^[{}();:,.]+/, "#7f9c91"],
  [/^[*/+=]+/, "#91d7e3"],
  [/^(?:\w+|\s+|.)/, ""],
];
const escaped = (text: string): string => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
function coloured(line: string): string {
  let [rest, all] = [line, ""];
  while (rest !== "") {
    for (const [what, colour] of COLOURS) {
      const [found] = what.exec(rest) ?? [];
      if (found !== undefined) {
        all += colour === "" ? escaped(found) : `<span style="color:${colour}">${escaped(found)}</span>`;
        rest = rest.slice(found.length);
        break;
      }
    }
  }
  return all;
}
/** Code in an editor. A line that begins with a sign was added or taken away. */
const editor = (name: string, code: string, foot = ""): string => `<div class="window"><div class="bar">
  <i style="background:#ed6a5e"></i><i style="background:#f4bf4f"></i><i style="background:#61c554"></i><div class="tab">${name}</div></div>
  <div class="pane"><pre>${code
    .split("\n")
    .map((line) => {
      const [sign] = line;
      const changed = sign === "+" || sign === "-";
      const tint = sign === "+" ? "#a6da95" : "#ff9474";
      return `<div class="${sign === "+" ? "plus" : sign === "-" ? "minus" : ""}"><span style="color:${tint}">${changed ? sign : " "}</span> ${coloured(changed ? line.slice(1) : line) || " "}</div>`;
    })
    .join("")}</pre>${foot}</div></div>`;

/** The map of a small repository, as the site draws it. */
async function map(canvas: HTMLCanvasElement, scene: Partial<Scene>, rooms: Partial<Rooms> = {}): Promise<void> {
  canvas.style.fontFamily = "Code";
  const [wide, high] = [canvas.clientWidth, canvas.clientHeight];
  const all = { left: 0, top: 0, wide, high };
  const stage = createStage(canvas, () => ({ read: high, rules: high, tests: PIECES.map(() => all), label: 0, all, ...rooms }));
  await new Promise((done) => setTimeout(done, 120));
  stage?.rest(false);
  stage?.show({ ...FIRST, ...scene }, true);
  await new Promise((done) => setTimeout(done, 200));
}

const HUES = ["#5fe0d3", "#79b4ff", "#b69cff", "#ff9ad2", "#b7e36b", "#e8f6ff"];
const boxes = (says: (index: number) => readonly [says: string, tint: string]): string =>
  `<div class="boxes">${PIECES.map(({ test }, index) => {
    const [words, tint] = says(index);
    return `<div style="color:${tint}"><b>${FILES[test]?.name.replace(".test.ts", "") ?? ""}</b><span>${words}</span></div>`;
  }).join("")}</div>`;
/** Give the site's stage a room for each test, with its label at the bottom. */
async function tests(card: HTMLElement, step: "reuse" | "seal"): Promise<void> {
  const list = find<HTMLElement>(card, ".boxes");
  const all = { left: list.offsetLeft, top: list.offsetTop, wide: list.offsetWidth, high: list.offsetHeight };
  const labels = [...list.querySelectorAll<HTMLElement>("div")];
  const label = labels[0]?.offsetHeight ?? 0;
  const high = all.high / 2;
  const tests = labels.map((element) => ({
    left: all.left + element.offsetLeft,
    top: all.top + element.offsetTop + label - high,
    wide: element.offsetWidth,
    high,
  }));
  await map(find(card, "canvas"), { step }, { tests, all, label });
}

const { edit, race } = numbers;
const again = (kept: boolean): number => reachOf(PRICE, 0, kept).size;
const holds = PIECES.map(({ files }) => files.includes(PRICE));

export const PICTURES: Readonly<Record<string, Picture>> = {
  banner: {
    html: `<div class="card banner">${FIELD}<div class="fill shade"></div><div class="words">${logo}
      <h1>Check your<br>whole monorepo<br>in milliseconds</h1><p>The build system for the agentic era</p></div></div>`,
    moves: { seconds: 8, still: 4.4 },
    draw: async (root, narrow) => {
      const look: Look = narrow ? { shift: [0.05, -0.62], near: 0.62 } : { shift: [0.42, -0.06], near: 0.72 };
      const draw = await loop(find(root, "canvas"), { ...look, time: -1 });
      return {
        step: (time) => {
          draw({ ...look, time: time - 0.4 }, ease((time - 7) / 0.9));
        },
      };
    },
  },
  edit: {
    html: `<div class="edit">
      <div class="card">${FIELD}<div class="fill shade"></div><div class="words"><h2>Most build systems<br>see packages</h2><p>They check the whole package again, and every package that depends on it.</p></div>
        <div class="sums waste"><div><div class="tally" data-files></div><span>files checked again</span></div><div><div class="tally" data-wait></div><span>until you have the answer</span></div></div></div>
      <div class="card">${FIELD}<div class="fill shade"></div><div class="words"><h2>Sergeant looks<br>inside the file</h2><p>The edit changed no type, so no other file can have<br>a new type error.</p></div>
        <div class="sums ours"><div><div class="tally" data-files></div><span>file checked again</span></div><div><div class="tally" data-wait></div><span>until you have the answer</span></div></div></div></div>`,
    moves: { seconds: 8, still: 6.4 },
    draw: async (root) => {
      const sides = [...root.querySelectorAll<HTMLElement>(".card")];
      const look = { shift: [0, 0.02], near: 1.15, keeping: "file" } as const;
      const draws = await Promise.all(sides.map((side) => loop(find(side, "canvas"), { ...look, time: -1 })));
      return {
        step: (time) => {
          const part = Math.min(1, Math.max(0, (time - 0.8) / 4.6));
          const out = ease((time - 7.2) / 0.6);
          const shows = [
            { files: Math.max(time > 0.8 ? 1 : 0, Math.round(edit.packages.files * part)), seconds: edit.packages.seconds * part },
            { files: time > 0.8 ? 1 : 0, seconds: time > 0.8 ? edit.sergeant.seconds : 0 },
          ];
          for (const [index, side] of sides.entries()) {
            const now = shows[index] ?? fail("a side");
            find(side, "[data-files]").textContent = many.format(now.files);
            find(side, "[data-wait]").textContent = now.seconds === 0 ? "0 s" : wait(now.seconds);
            find(side, ".sums").style.opacity = String(1 - out);
          }
          draws[0]?.(time < 0.8 ? { ...look, time: time - 0.4 } : { ...look, keeping: "package", time, swept: part }, out);
          draws[1]?.({ ...look, time: time - 0.4 }, out);
        },
      };
    },
  },
  race: {
    html: `<div class="card glow race"><h2>One edit, in a real repository</h2><p>Types, lint and formatting in the Vercel AI SDK, after an edit to a helper that every provider uses</p>
      <ol>${race
        .map(
          ({ name, says, seconds }) =>
            `<li class="${name === "Sergeant" ? "mine" : ""}"><div>${name}<small>${says}</small></div><div class="lane"><div class="bar2" style="width:${(seconds / 42.2) * 80}%"></div><div class="tally">${wait(seconds)}</div></div></li>`,
        )
        .join("")}</ol></div>`,
  },
  steps: {
    html: `<div class="steps">
      <div class="card glow"><canvas></canvas><div class="words"><div class="no">1</div><h3>It reads your code</h3><p>Sergeant follows imports to see which files depend on each other.</p></div></div>
      <div class="card glow"><canvas></canvas><div class="words"><div class="no">2</div><h3>Strict rules narrow the search</h3><p>An edit inside a function can leave the type its callers see unchanged.</p></div></div>
      <div class="card glow"><canvas></canvas><div class="words"><div class="no">3</div><h3>Tests declare extra inputs</h3><p>Each box holds the files a test imports and any extra inputs you declare.</p></div>${boxes((index) => [`${PIECES[index]?.files.length ?? 0} files`, HUES[index] ?? ""])}</div>
      <div class="card glow"><canvas></canvas><div class="words"><div class="no">4</div><h3>Reuse a passing result</h3><p>If an input changes, the tests that use it run again.</p></div>${boxes((index) => (holds[index] ? ["runs", "#fff0b0"] : ["reused", "#8fdcc2"]))}</div></div>`,
    draw: async (root) => {
      const [read, rules, seal, reuse] = [...root.querySelectorAll<HTMLElement>(".card")];
      for (const card of [read, rules]) if (card) Object.assign(find(card, "canvas").style, { top: "120px", height: "310px" });
      if (read && rules && seal && reuse) {
        await map(find(read, "canvas"), { step: "read" });
        await map(find(rules, "canvas"), { step: "rules", rule: 0, kept: true });
        await tests(seal, "seal");
        await tests(reuse, "reuse");
      }
    },
  },
  inside: {
    html: `<div class="card inside">${FIELD}<div class="fill shade"></div>${editor(
      "price.ts",
      "import * as money from \"./money.ts\";\n\nexport function price(n: number): string {\n-  return `£${(n / 100).toFixed(2)}`;\n+  return money.format(n / 100);\n}",
      `<div class="foot"><p>The function still returns a string. Sergeant checks this file, runs its tests, and leaves everything else alone.</p><div class="ours"><div class="tally">1</div><span>file checked again</span></div></div>`,
    )}</div>`,
    draw: async (root, narrow) => {
      const card = find(root, ".card");
      const draw = await field(find(card, "canvas"));
      for (const { name, edited, at } of draw({ at: 2, keeping: "file", time: 1, shift: narrow ? [-0.12, -0.62] : [0.46, 0], near: narrow ? 1.75 : 1.02 })) {
        const tag = document.createElement("div");
        tag.className = `tag ${edited ? "ours" : ""}`;
        tag.textContent = name;
        Object.assign(tag.style, { left: `${at.x * card.clientWidth + 14}px`, top: `${at.y * card.clientHeight}px` });
        card.append(tag);
      }
    },
  },
  rules: {
    html: `<div class="rules">${[false, true]
      .map(
        (kept) => `<div class="card glow"><canvas></canvas>${editor(
          "cart.ts",
          (RULES[0]?.code[kept ? 1 : 0] ?? "").split("\n").slice(0, 1).join("\n"),
        )}<div class="foot"><div class="tally ${kept ? "ours" : "waste"}">${again(kept)}</div><span>of ${FILES.length} files are reached</span></div></div>`,
      )
      .join("")}</div>`,
    draw: async (root) => {
      const [before, after] = [...root.querySelectorAll<HTMLCanvasElement>("canvas")];
      if (before && after) {
        await map(before, { step: "rules", rule: 0, kept: false });
        await map(after, { step: "rules", rule: 0, kept: true });
      }
    },
  },
  agents: {
    html: `<div class="card glow agents"><canvas></canvas><div class="words"><h2>Twelve agents,<br>one hour</h2><p>Each agent has its own worktree. They share one computer, so a slow check also holds up every agent behind it.</p>
      <div class="sums">${SIDES.map(({ name, seconds, ours }, index) => {
        const { all = [] } = everyone[index] ?? {};
        const hours = waited(all, HOUR) / HOUR;
        return `<div class="side ${ours ? "ours" : "waste"}"><p>${name}, ${wait(seconds)} a check</p><div><div class="tally">${hours < 1 ? `${Math.round(hours * 60)} min` : `${hours.toFixed(1)} h`}</div><span>spent waiting</span></div><div><div class="tally">${many.format(finished(all, HOUR))}</div><span>changes finished</span></div></div>`;
      }).join("")}</div></div></div>`,
    draw: async (root) => {
      const canvas = find<HTMLCanvasElement>(root, "canvas");
      canvas.style.fontFamily = "Code";
      const picture = createPicture(canvas, () => {});
      await new Promise((done) => setTimeout(done, 120));
      picture?.play(3, true);
    },
  },
  closing: {
    html: `<div class="card closing">${FIELD}<div class="fill shade"></div><div class="words">${logo}<h1>Give your agents<br>an answer in milliseconds</h1></div></div>`,
    draw: async (root) => {
      (await field(find(root, "canvas")))({ dawn: 1, shift: [0, -0.3], keeping: "file", time: -1 });
    },
  },
  ...Object.fromEntries(
    Object.entries({ start: "Quick start", migrate: "Migrate with one prompt", docs: "Documentation", site: "sergeant.build" }).map(
      ([name, words]) => [`button-${name}`, { html: `<div class="button ${name === "start" ? "main" : ""}">${words}</div>` }],
    ),
  ),
};
