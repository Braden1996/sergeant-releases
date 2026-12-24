import { PICTURES } from "./pictures.ts";

const ask = new URLSearchParams(location.search);
const [name, narrow] = [ask.get("name") ?? "", ask.has("narrow")];
const { html, draw, moves } = PICTURES[name] ?? { html: "" };
document.body.classList.toggle("narrow", narrow);
document.body.innerHTML = html;
await document.fonts.load("600 20px Words");
await document.fonts.load("500 20px Code");
const drawn = await draw?.(document.body, narrow);
Object.assign(window, { moves, step: drawn?.step, ready: true });
drawn?.step?.(moves?.still ?? 0);
