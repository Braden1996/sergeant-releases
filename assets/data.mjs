// Reads the raw benchmark runs in docs/benchmarks/ and writes src/benchmarks.js, the only
// numbers the benchmark charts draw. Nothing in a chart is typed by hand: to refresh the
// charts, replace the JSON files with a newer run and build again.
//
//   node data.mjs            writes src/benchmarks.js
//   node data.mjs --tables   also prints the README's Markdown tables
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const runs = join(here, "..", "docs", "benchmarks");
const linux = JSON.parse(await readFile(join(runs, "rivals.json"), "utf8"));
const linuxDirect = await readFile(join(runs, "results.json"), "utf8").then(JSON.parse, (error) => {
  if (error.code === "ENOENT") return linux;
  throw error;
});
const windows = JSON.parse(await readFile(join(runs, "windows.json"), "utf8"));
const vitest = JSON.parse(await readFile(join(runs, "vitest-windows.json"), "utf8"));
if (process.argv.includes("--release")) {
  for (const run of [linux, linuxDirect, windows, vitest]) {
    if (!/^[0-9a-f]{40}$/.test(run.commit) || run.commit !== linux.commit ||
        !/^\d{4}-\d{2}-\d{2}$/.test(run.date) || run.sizes.length !== 2 ||
        run.rounds < 6 || run.cold_rounds < 6) {
      throw new Error("Expected two sizes and six rounds from the same release commit in all four runs");
    }
    for (const { rows } of run.sizes) {
      for (const row of rows) {
        const count = row.id.endsWith("-cold") ? run.cold_rounds : run.rounds;
        for (const sample of [row.sergeant, row.plain, row.compiler, ...Object.values(row.rivals ?? {})]) {
          if (sample && (sample.seconds.length !== count || sample.seconds.some((s) => !(s > 0)) || !(sample.median > 0))) {
            throw new Error(`Invalid timing for ${run.commit} ${row.id}`);
          }
        }
      }
    }
  }
}

export const SITUATIONS = {
  "check-cold": "Check, cold",
  "types-cold": "Types alone, cold",
  "check-warm": "Check, nothing changed",
  "check-hub": "Check after editing a shared file",
  "check-hub-body": "Check after editing inside a function",
  "check-leaf": "Check after editing a leaf file",
  "check-leaf-daemon": "The same, daemon running",
  "check-fresh": "Check in a fresh checkout, cache shared",
  "test-cold": "Test, cold",
  "test-warm": "Test, nothing changed",
  "test-hub": "Test after editing a shared file",
  "test-leaf": "Test after editing a leaf file",
  "test-fresh": "Test in a fresh checkout, cache shared",
};
const RIVALS = [
  ["turbo", "Turborepo"],
  ["nx", "Nx"],
  ["moon", "Moon"],
  ["bazel", "Bazel"],
];

// The harness's own ratio: each round's comparison time over Sergeant's time in the same
// round, then the median on a log scale (the geometric mean of the middle two for an even
// count). Above 1 means Sergeant took less time.
function ratio(sergeant, other) {
  const logs = other.seconds.map((s, i) => Math.log(s / sergeant.seconds[i])).sort((a, b) => a - b);
  const mid = logs.length / 2;
  const median = logs.length % 2 ? logs[Math.floor(mid)] : (logs[mid - 1] + logs[mid]) / 2;
  return Math.exp(median);
}

function arm(sergeant, other) {
  if (!other) return null;
  return { median: other.median, ratio: ratio(sergeant, other), work: other.work };
}

function size(run, s) {
  return {
    files: s.files,
    units: s.units,
    tests: s.tests,
    rows: s.rows.map((row) => ({
      id: row.id,
      label: SITUATIONS[row.id] ?? row.id,
      sergeant: { median: row.sergeant.median, work: row.sergeant.work },
      plain: arm(row.sergeant, row.plain),
      compiler: arm(row.sergeant, row.compiler),
      rivals: Object.fromEntries(RIVALS.map(([id]) => [id, arm(row.sergeant, row.rivals?.[id])])),
    })),
  };
}

function about(run, machine) {
  return {
    date: run.date,
    commit: run.commit.slice(0, 7),
    machine,
    cores: run.machine.cores,
    checker: run.checker,
    bun: run.bun,
    rounds: run.rounds,
    versions: run.rivals ?? {},
    sizes: run.sizes.map((s) => size(run, s)),
  };
}

function linuxMachine({ machine }) {
  return machine.os.includes("orbstack")
    ? `Apple Silicon, ${machine.cores} vCPUs, Linux VM in OrbStack`
    : `${machine.cpu}, ${machine.cores} CPUs, Linux`;
}

export const DATA = {
  rivalNames: Object.fromEntries(RIVALS),
  linux: about(linux, linuxMachine(linux)),
  linuxDirect: about(linuxDirect, linuxMachine(linuxDirect)),
  windows: about(windows, [windows.machine.cpu.trim(), windows.machine.cores + " threads", "Windows 11"].join(", ")),
};

const banner =
  "// Written by data.mjs from docs/benchmarks/*.json. Do not edit: run `node data.mjs`.\n";
await writeFile(join(here, "src", "benchmarks.js"), `${banner}window.BENCHMARKS = ${JSON.stringify(DATA, null, 1)};\n`);
console.log("assets: src/benchmarks.js");

// ---- Markdown tables for the README ----
const time = (s) => (s < 1 ? `${Math.round(s * 1000)} ms` : `${s.toFixed(2)} s`);
const times = (r) => `${r.toFixed(r >= 100 ? 0 : r >= 10 ? 1 : 2)}×`;
const count = (n) => n.toLocaleString("en-US");
const work = (w) => (w ? `${count(w.ran)} of ${count(w.ran + w.reused)}` : "");

function rivalsTable(s) {
  const head = `| Situation | Sergeant | ${RIVALS.map(([, n]) => n).join(" | ")} |\n| --- | ---: |${" ---: |".repeat(RIVALS.length)}`;
  const rows = s.rows
    .filter((r) => RIVALS.some(([id]) => r.rivals[id]))
    .map((r) => {
      const cells = RIVALS.map(([id]) => {
        const a = r.rivals[id];
        return a ? `${time(a.median)} (${times(a.ratio)})` : "not measured";
      });
      return `| ${r.label} | **${time(r.sergeant.median)}** | ${cells.join(" | ")} |`;
    });
  return [head, ...rows].join("\n");
}

function plainTable(s) {
  const hasCompiler = s.rows.some((r) => r.compiler);
  const head = hasCompiler
    ? "| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant | `tsgo`, types only | `tsgo` / Sergeant |\n| --- | ---: | ---: | ---: | ---: | ---: | ---: |"
    : "| Situation | Sergeant | Work Sergeant redid | Tools run directly | Direct / Sergeant |\n| --- | ---: | ---: | ---: | ---: |";
  const rows = s.rows
    .filter((r) => r.plain)
    .map((r) => {
      const base = `| ${r.label} | **${time(r.sergeant.median)}** | ${work(r.sergeant.work)} | ${time(r.plain.median)} | ${times(r.plain.ratio)} |`;
      if (!hasCompiler) return base;
      const comp = r.compiler ? ` ${time(r.compiler.median)} | ${times(r.compiler.ratio)} |` : " — | — |";
      return base + comp;
    });
  return [head, ...rows].join("\n");
}

if (process.argv.includes("--tables")) {
  for (const [name, run] of [["linux", DATA.linuxDirect], ["windows", DATA.windows]]) {
    for (const s of run.sizes) {
      const title = `${count(s.files)} files in ${s.units} units, ${count(s.tests)} test files`;
      if (name === "linux") {
        const rivalSize = DATA.linux.sizes.find((rival) => rival.files === s.files);
        if (rivalSize) console.log(`\n<!-- ${name} rivals ${s.files} -->\n#### ${title}\n\n${rivalsTable(rivalSize)}`);
      }
      console.log(`\n<!-- ${name} direct ${s.files} -->\n#### ${title}\n\n${plainTable(s)}`);
    }
  }
  for (const fixture of vitest.sizes) {
    const s = size(vitest, fixture);
    const rows = s.rows.filter((row) => row.id.startsWith("test-"));
    console.log(`\n<!-- windows vitest ${s.files} -->\n#### ${count(s.files)} files in ${s.units} units, ${count(s.tests)} Vitest files\n\n${plainTable({ rows })}`);
  }
}
