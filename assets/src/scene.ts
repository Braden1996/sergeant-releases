// The glass repository of sergeant.build, drawn by the site's own engine, one still at a time.
import { place } from "@sgt/scene/field";
import { PRICE } from "@sgt/scene/first";
import { links, morning, open, pose } from "@sgt/scene/journey";
import { aim, apartFrom, onScreen, type Vector } from "@sgt/scene/matrix";
import { edit, type Keeping, sweep, warm } from "@sgt/scene/show";
import { UNCOVERED } from "@sgt/scene/view";
import { createRenderer } from "@source/web/scene/src/renderer.ts";

export interface Look {
  readonly keeping?: Keeping;
  /** Seconds since the edit. Below zero, nothing has happened yet. */
  readonly time?: number;
  /** How much of a package edit has run, from 0 to 1. */
  readonly swept?: number;
  /** 0 is over the repository, 1 over one package, and 2 beside one open file. */
  readonly at?: number;
  /** The end of the page, where the morning comes. */
  readonly dawn?: number;
  readonly shift?: readonly [number, number];
  /** Under 1 is nearer. */
  readonly near?: number;
  /** How bright the lines are. */
  readonly lines?: number;
}

export function createScene(canvas: HTMLCanvasElement) {
  const renderer = createRenderer(canvas);
  if (renderer === undefined) throw new Error("no WebGL");
  return {
    built: () => renderer.built(),
    draw(wide: number, high: number, { keeping = "type", time = 1, swept, at = 0, dawn, shift, near = 1, lines = 0.75 }: Look) {
      renderer.resize(wide, high);
      const shown = edit(PRICE, keeping);
      const from = dawn === undefined ? pose(at, PRICE, 2.4) : morning(dawn);
      const eye = from.target.map((to, axis) => to + ((from.eye[axis] ?? 0) - to) * near) as unknown as Vector;
      const camera = aim(eye, from.target, from.angle, wide / high, shift ?? from.shift);
      warm(renderer.heat, shown, swept === undefined ? time : sweep(shown, swept), swept === undefined ? {} : { clock: 1 });
      const apart = Math.max(0, at - 1);
      const opened = open(PRICE, apart, -1);
      const { x, z } = place(PRICE);
      renderer.draw({
        camera,
        time: 1,
        edges: 0,
        cover: UNCOVERED,
        dim: 1 - apart * 0.5,
        dawn: dawn ?? 0,
        spot: [x, z, Math.min(1, Math.max(0, time * 2.5))],
        lamp: opened.lamp[1],
        lens: [apartFrom(eye, from.target), from.blur],
        far: from.far,
        opened: apart > 0 ? PRICE : -1,
        parts: opened.parts,
        links: links(shown.users, opened.lamp, PRICE, time, lines),
      });
      return opened.slabs.map(({ name, edited, middle: [a, b, c], half: [reach] }) => ({
        name,
        edited,
        at: onScreen(camera, [a + reach, b, c]),
      }));
    },
  };
}
