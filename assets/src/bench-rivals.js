// Draws bench-check.html and bench-test.html; the page's <body data-verb> picks which.
const verb = document.body.dataset.verb;
const { linux, rivalNames } = window.BENCHMARKS;
const fmt = (n) => n.toLocaleString("en-US");
const ids = verb === "check"
  ? ["check-cold", "check-warm", "check-hub", "check-hub-body", "check-leaf", "check-fresh"]
  : ["test-cold", "test-warm", "test-hub", "test-leaf", "test-fresh"];
document.getElementById("title").textContent = verb === "check"
  ? "sgt check against other build systems"
  : "sgt test against other build systems";
document.getElementById("sub").textContent =
  "Two generated TypeScript monorepos. Log scale: each gridline is ten times the one before. Lower is better.";
const scale = Chart.log(0.02, 120);
const ticks = [0.1, 1, 10, 100];
let html = linux.sizes
  .map((s) => `<div class="colhead">${fmt(s.files)} files · ${s.units} packages · ${fmt(s.tests)} test files</div>`)
  .join("");
for (const id of ids) {
  html += `<div class="situation">${linux.sizes[0].rows.find((r) => r.id === id).label}</div>`;
  for (const s of linux.sizes) {
    const row = s.rows.find((r) => r.id === id);
    const bars = [
      { name: "Sergeant", seconds: row.sergeant.median, me: true },
      ...Object.entries(rivalNames).map(([rid, name]) => {
        const a = row.rivals[rid];
        if (!a) return { name, seconds: null };
        const faster = a.ratio < 1;
        return { name, seconds: a.median, note: faster ? `faster, ${Chart.times(1 / a.ratio)}` : null, noteKind: "loss" };
      }),
    ];
    html += Chart.panel({ bars, scale, ticks, width: 400, nameWidth: 70 });
  }
}
document.getElementById("cols").innerHTML = html;
const v = linux.versions;
document.getElementById("foot").textContent =
  `Median of ${linux.rounds} rounds, measured ${linux.date} on ${linux.machine} with Sergeant ${linux.version} (${linux.commit}). ` +
  `Turborepo ${v.turbo}, Nx ${v.nx}, Moon ${v.moon}, Bazel ${v.bazel}, each given one cached task per package; ` +
  `${linux.checker} and Bun ${linux.bun}. The harness has no fresh-checkout arm for Nx or Moon. ` +
  `Moon's "nothing changed" and leaf-edit times reflect how the harness lists every reachable package's sources as task inputs.`;
Chart.ready();
