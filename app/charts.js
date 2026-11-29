// charts.js — small SVG chart builders, written for STATNUSA. No libraries: every chart
// is plain SVG so the site loads fast and works fully offline.

const NS = "http://www.w3.org/2000/svg";
const INK = "#0f3d3e";
const TEAL = "#0e7c7b";
const AMBER = "#e8a317";
const GRID = "#e3e8e6";
const MUTED = "#5c6b69";

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text !== null) node.textContent = text;
  return node;
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const stepRaw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const start = Math.ceil(min / step) * step;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += step) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return v.toLocaleString("id-ID");
  return String(v).replace(".", ",");
}

// Line chart with area fill, dots and year labels. data: [{year, value}].
export function lineChart(data, opts = {}) {
  const w = opts.width || 720, h = opts.height || 300;
  const pad = { l: 52, r: 16, t: 18, b: 34 };
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": opts.label || "Grafik garis", class: "chart" });
  const values = data.map((d) => d.value);
  let min = Math.min(...values), max = Math.max(...values);
  const padY = (max - min) * 0.15 || 1;
  min -= padY; max += padY;
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const x = (i) => pad.l + (i / (data.length - 1)) * iw;
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * ih;

  for (const t of niceTicks(min, max)) {
    const yy = y(t);
    svg.appendChild(el("line", { x1: pad.l, y1: yy, x2: w - pad.r, y2: yy, stroke: GRID, "stroke-width": 1 }));
    svg.appendChild(el("text", { x: pad.l - 8, y: yy + 4, "text-anchor": "end", class: "axis-label" }, fmtTick(t)));
  }
  const area = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
  svg.appendChild(el("path", { d: `${area} L${x(data.length - 1).toFixed(1)},${pad.t + ih} L${x(0).toFixed(1)},${pad.t + ih} Z`, fill: TEAL, opacity: 0.10 }));
  svg.appendChild(el("path", { d: area, fill: "none", stroke: TEAL, "stroke-width": 2.5, "stroke-linejoin": "round", "stroke-linecap": "round" }));
  data.forEach((d, i) => {
    const dot = el("circle", { cx: x(i), cy: y(d.value), r: 3.4, fill: "#fff", stroke: TEAL, "stroke-width": 2 });
    dot.appendChild(el("title", {}, `${d.year}: ${fmtTick(d.value)}${opts.unit ? " " + opts.unit : ""}`));
    svg.appendChild(dot);
    if (i % 2 === 0 || i === data.length - 1) {
      svg.appendChild(el("text", { x: x(i), y: h - 10, "text-anchor": "middle", class: "axis-label" }, String(d.year)));
    }
  });
  const last = data[data.length - 1];
  svg.appendChild(el("text", { x: x(data.length - 1), y: y(last.value) - 10, "text-anchor": "end", class: "chart-value" }, fmtTick(last.value) + (opts.unit ? " " + opts.unit : "")));
  return svg;
}

// Vertical bar chart. data: [{label, value}].
export function barChart(data, opts = {}) {
  const w = opts.width || 720, h = opts.height || 300;
  const pad = { l: 52, r: 16, t: 26, b: 34 };
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": opts.label || "Grafik batang", class: "chart" });
  const values = data.map((d) => d.value);
  const max = Math.max(...values, 0) * 1.12;
  const min = Math.min(0, ...values) * 1.12;
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const bw = iw / data.length;
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * ih;
  const zeroY = y(0);
  for (const t of niceTicks(min, max)) {
    svg.appendChild(el("line", { x1: pad.l, y1: y(t), x2: w - pad.r, y2: y(t), stroke: GRID, "stroke-width": 1 }));
    svg.appendChild(el("text", { x: pad.l - 8, y: y(t) + 4, "text-anchor": "end", class: "axis-label" }, fmtTick(t)));
  }
  data.forEach((d, i) => {
    const bx = pad.l + i * bw + bw * 0.18;
    const bw2 = bw * 0.64;
    const top = Math.min(y(d.value), zeroY);
    const height = Math.abs(zeroY - y(d.value));
    const bar = el("rect", { x: bx, y: top, width: bw2, height: Math.max(height, 1.5), rx: 3, fill: d.value < 0 ? "#c0392b" : (opts.highlight === i ? AMBER : TEAL) });
    bar.appendChild(el("title", {}, `${d.label}: ${fmtTick(d.value)}${opts.unit ? " " + opts.unit : ""}`));
    svg.appendChild(bar);
    svg.appendChild(el("text", { x: pad.l + i * bw + bw / 2, y: h - 10, "text-anchor": "middle", class: "axis-label" }, d.label));
    if (opts.showValues) {
      svg.appendChild(el("text", { x: pad.l + i * bw + bw / 2, y: top - 6, "text-anchor": "middle", class: "chart-value-sm" }, fmtTick(d.value)));
    }
  });
  return svg;
}

// Horizontal bar list with labels and values. data: [{label, value, note}].
export function hbarChart(data, opts = {}) {
  const rowH = opts.rowHeight || 34;
  const w = opts.width || 720;
  const h = rowH * data.length + 8;
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": opts.label || "Grafik batang horizontal", class: "chart" });
  const max = Math.max(...data.map((d) => d.value)) * 1.08;
  const labelW = opts.labelWidth || 190;
  data.forEach((d, i) => {
    const y = 6 + i * rowH;
    const barW = ((w - labelW - 70) * d.value) / max;
    const t = el("text", { x: 0, y: y + 15, class: "hbar-label" }, d.label);
    svg.appendChild(t);
    const bar = el("rect", { x: labelW, y, width: Math.max(barW, 2), height: 18, rx: 4, fill: opts.color || TEAL });
    bar.appendChild(el("title", {}, `${d.label}: ${fmtTick(d.value)}${opts.unit ? " " + opts.unit : ""}`));
    svg.appendChild(bar);
    svg.appendChild(el("text", { x: labelW + barW + 8, y: y + 15, class: "chart-value-sm" }, fmtTick(d.value) + (opts.unit ? " " + opts.unit : "")));
  });
  return svg;
}

// Donut chart with a centre label. data: [{label, value}].
export function donutChart(data, opts = {}) {
  const size = opts.size || 260;
  const thick = opts.thickness || 42;
  const r = size / 2 - thick / 2 - 6;
  const cx = size / 2, cy = size / 2;
  const svg = el("svg", { viewBox: `0 0 ${size} ${size}`, role: "img", "aria-label": opts.label || "Grafik donat", class: "chart donut" });
  const total = data.reduce((s, d) => s + d.value, 0);
  const palette = ["#0e7c7b", "#e8a317", "#2a9d8f", "#1d3557", "#e76f51", "#6d9dc5", "#8ab17d", "#b5838d", "#457b9d", "#c9ada7"];
  let offset = 25;
  data.forEach((d, i) => {
    const frac = d.value / total;
    const circle = el("circle", { cx, cy, r, fill: "none", stroke: palette[i % palette.length], "stroke-width": thick, "stroke-dasharray": `${Math.max(frac * 2 * Math.PI * r - 2, 1)} ${2 * Math.PI * r}`, "stroke-dashoffset": -offset, transform: `rotate(-90 ${cx} ${cy})` });
    circle.appendChild(el("title", {}, `${d.label}: ${fmtTick(d.value)}${opts.unit ? " " + opts.unit : ""}`));
    svg.appendChild(circle);
    offset += frac * 2 * Math.PI * r;
  });
  const centre = el("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "donut-centre" }, opts.centre || "");
  svg.appendChild(centre);
  svg.appendChild(el("text", { x: cx, y: cy + 18, "text-anchor": "middle", class: "donut-centre-sub" }, opts.centreSub || ""));
  return svg;
}

// Population pyramid (male left, female right). data: [{band, male, female}] in thousands.
export function pyramidChart(data, opts = {}) {
  const w = opts.width || 720, h = opts.height || 420;
  const pad = { l: 8, r: 8, t: 26, b: 30 };
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": opts.label || "Piramida penduduk", class: "chart" });
  const max = Math.max(...data.flatMap((d) => [d.male, d.female])) * 1.05;
  const mid = w / 2;
  const rowH = (h - pad.t - pad.b) / data.length;
  const half = (w - pad.l - pad.r) / 2 - 44;
  svg.appendChild(el("text", { x: mid - 50, y: 16, "text-anchor": "end", class: "axis-label" }, "Laki-laki"));
  svg.appendChild(el("text", { x: mid + 50, y: 16, "text-anchor": "start", class: "axis-label" }, "Perempuan"));
  data.forEach((d, i) => {
    const y = pad.t + i * rowH;
    const mw = (d.male / max) * half;
    const fw = (d.female / max) * half;
    const mb = el("rect", { x: mid - 44 - mw, y: y + 2, width: mw, height: rowH - 4, rx: 2, fill: TEAL });
    mb.appendChild(el("title", {}, `${d.band} tahun, laki-laki: ${fmtTick(d.male)} ribu jiwa`));
    svg.appendChild(mb);
    const fb = el("rect", { x: mid + 44, y: y + 2, width: fw, height: rowH - 4, rx: 2, fill: AMBER });
    fb.appendChild(el("title", {}, `${d.band} tahun, perempuan: ${fmtTick(d.female)} ribu jiwa`));
    svg.appendChild(fb);
    svg.appendChild(el("text", { x: mid, y: y + rowH / 2 + 4, "text-anchor": "middle", class: "axis-label" }, d.band));
  });
  svg.appendChild(el("text", { x: pad.l, y: h - 8, class: "axis-label" }, "Ribu jiwa"));
  svg.appendChild(el("text", { x: w - pad.r, y: h - 8, "text-anchor": "end", class: "axis-label" }, "Ribu jiwa"));
  return svg;
}

// Tiny sparkline for KPI cards. values: number[].
export function sparkline(values, opts = {}) {
  const w = opts.width || 180, h = opts.height || 40;
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": "Tren", class: "spark" });
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => `${((i / (values.length - 1)) * (w - 4) + 2).toFixed(1)},${(h - 4 - ((v - min) / span) * (h - 8)).toFixed(1)}`).join(" ");
  svg.appendChild(el("polyline", { points: pts, fill: "none", stroke: TEAL, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }));
  const last = values[values.length - 1];
  svg.appendChild(el("circle", { cx: w - 2, cy: h - 4 - ((last - min) / span) * (h - 8), r: 3, fill: AMBER, stroke: "#fff", "stroke-width": 1 }));
  return svg;
}

export { INK, TEAL, AMBER, MUTED };
