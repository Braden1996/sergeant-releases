// Draws the benchmark charts from window.BENCHMARKS (written by data.mjs). Each panel is a
// list of labelled horizontal bars on a shared scale, so panels side by side compare.
window.Chart = (() => {
  const time = (s) => (s < 1 ? `${Math.round(s * 1000)} ms` : s < 10 ? `${s.toFixed(2)} s` : `${s.toFixed(1)} s`);
  const times = (r) => `${r >= 100 ? r.toFixed(0) : r >= 10 ? r.toFixed(1) : r.toFixed(2)}×`;

  // A log scale from `lo` to `hi` seconds, mapped to 0..1. The bar always starts at `lo`.
  const log = (lo, hi) => (s) => Math.max(0, Math.min(1, Math.log(s / lo) / Math.log(hi / lo)));
  const linear = (hi) => (s) => Math.max(0, Math.min(1, s / hi));

  // ticks: seconds to draw as gridlines, with labels.
  function axis(scale, ticks, width) {
    return `<div class="axis" style="width:${width}px">${ticks
      .map((t) => `<span style="left:${scale(t) * width}px">${t === 0 ? "0" : t < 1 ? `${Math.round(t * 1000)} ms` : `${t} s`}</span>`)
      .join("")}</div>`;
  }

  function grid(scale, ticks, width) {
    return ticks.map((t) => `<i class="tick" style="left:${scale(t) * width}px"></i>`).join("");
  }

  // bars: [{ name, seconds, me, note, noteKind }]. A bar without seconds says "not measured".
  function panel({ bars, scale, ticks, width, nameWidth = 92 }) {
    const rows = bars
      .map((b) => {
        if (b.seconds == null) {
          return `<div class="row"><span class="name" style="width:${nameWidth}px">${b.name}</span><span class="missing">not measured</span></div>`;
        }
        const w = Math.max(3, scale(b.seconds) * width);
        const note = b.note ? ` <b class="note ${b.noteKind ?? ""}">${b.note}</b>` : "";
        return `<div class="row ${b.me ? "me" : ""}"><span class="name" style="width:${nameWidth}px">${b.name}</span><span class="track" style="width:${width}px">${grid(scale, ticks, width)}<span class="fill" style="width:${w}px"></span><span class="val" style="left:${w + 8}px">${time(b.seconds)}${note}</span></span></div>`;
      })
      .join("");
    return `<div class="panel">${rows}<div class="row"><span class="name" style="width:${nameWidth}px"></span>${axis(scale, ticks, width)}</div></div>`;
  }

  function ready() {
    document.fonts.ready.then(() => {
      document.body.dataset.ready = "1";
    });
  }

  return { time, times, log, linear, panel, ready };
})();
