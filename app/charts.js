// Hand-drawn SVG charts for JAPAN IN FIGURES. No library: each function returns an SVG string
// sized by viewBox, so charts stay crisp and weigh almost nothing on first load.

const INK = '#1d2733';
const GRID = '#d8dee6';
const ACCENT = '#b03a2e';
const BLUE = '#2456a6';
const TEAL = '#177e70';
const GOLD = '#9a6a0a';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

export function lineChart({ points, valueKey, labelKey, unit, color = BLUE, min = null, max = null, height = 210 }) {
  const width = 640;
  const pad = { left: 52, right: 14, top: 16, bottom: 30 };
  const values = points.map((p) => p[valueKey]);
  const lo = min ?? Math.floor(Math.min(...values) * 0.92);
  const hi = max ?? Math.ceil(Math.max(...values) * 1.04);
  // Position points by their numeric label (a year) when every label is numeric, so a 25-year
  // gap takes 25 times the width of a 1-year gap; fall back to even spacing otherwise.
  const labelValues = points.map((p) => Number(p[labelKey]));
  const byValue = labelValues.every((v) => Number.isFinite(v)) && labelValues.length > 1;
  const labelLo = Math.min(...labelValues);
  const labelHi = Math.max(...labelValues);
  const x = byValue
    ? (i) => pad.left + ((labelValues[i] - labelLo) * (width - pad.left - pad.right)) / (labelHi - labelLo)
    : (i) => pad.left + (i * (width - pad.left - pad.right)) / (points.length - 1);
  const y = (v) => pad.top + ((hi - v) * (height - pad.top - pad.bottom)) / (hi - lo);
  const ticks = [lo, (lo + hi) / 2, hi];
  const grid = ticks
    .map((t) => `<line x1="${pad.left}" y1="${y(t)}" x2="${width - pad.right}" y2="${y(t)}" stroke="${GRID}"/><text x="${pad.left - 8}" y="${y(t) + 4}" text-anchor="end" class="tick">${Math.round(t * 10) / 10}</text>`)
    .join('');
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p[valueKey]).toFixed(1)}`).join(' ');
  const dots = points
    .map((p, i) => `<circle cx="${x(i)}" cy="${y(p[valueKey])}" r="3.2" fill="${color}"><title>${esc(p[labelKey])}: ${p[valueKey]}${unit}</title></circle>`)
    .join('');
  // Pick x labels greedily so no two sit closer than about 46 units: with true time spacing the
  // recent, closely spaced years would otherwise print on top of each other.
  const labelIdx = [];
  let lastLabelX = -Infinity;
  points.forEach((p, i) => {
    if (x(i) - lastLabelX >= 46 || i === points.length - 1) {
      labelIdx.push(i);
      lastLabelX = x(i);
    }
  });
  if (labelIdx.length > 1 && x(labelIdx[labelIdx.length - 1]) - x(labelIdx[labelIdx.length - 2]) < 46) {
    labelIdx.splice(labelIdx.length - 2, 1);
  }
  const labels = labelIdx
    .map((i) => `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" class="tick">${esc(points[i][labelKey])}</text>`)
    .join('');
  const last = points[points.length - 1];
  const zeroLine = lo < 0 && hi > 0 ? `<line x1="${pad.left}" y1="${y(0)}" x2="${width - pad.right}" y2="${y(0)}" stroke="${INK}" stroke-width="1.2"/>` : '';
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart from ${points[0][labelKey]} to ${last[labelKey]}, latest value ${last[valueKey]}${unit}" class="chart"><title>Line chart, ${points[0][labelKey]} to ${last[labelKey]}, latest ${last[valueKey]}${unit}</title>${grid}${zeroLine}<path d="${path}" fill="none" stroke="${color}" stroke-width="2.4"/>${dots}${labels}<text x="${x(points.length - 1)}" y="${y(last[valueKey]) - 10}" text-anchor="end" class="chart-last" fill="${color}">${last[valueKey]}${unit}</text></svg>`;
}

export function barChart({ rows, valueKey, labelKey, unit, color = TEAL, height = null }) {
  const width = 640;
  const rowH = 30;
  const h = height ?? rows.length * rowH + 12;
  const max = Math.max(...rows.map((r) => r[valueKey]));
  const bars = rows
    .map((r, i) => {
      const y0 = 6 + i * rowH;
      const w = Math.max(2, ((width - 250) * r[valueKey]) / max);
      return `<text x="0" y="${y0 + 17}" class="bar-label">${esc(r[labelKey])}</text><rect x="178" y="${y0 + 3}" width="${w}" height="17" rx="3" fill="${color}"><title>${esc(r[labelKey])}: ${r[valueKey]}${unit}</title></rect><text x="${186 + w}" y="${y0 + 17}" class="bar-value">${r[valueKey]}${unit}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${h}" role="img" class="chart">${bars}</svg>`;
}

export function groupedBars({ rows, series, height = 230 }) {
  const width = 640;
  const pad = { left: 46, right: 12, top: 22, bottom: 30 };
  const max = Math.max(...rows.flatMap((r) => series.map((s) => r[s.key])));
  const hi = Math.ceil(max / 500) * 500;
  const groupW = (width - pad.left - pad.right) / rows.length;
  const barW = Math.min(26, (groupW - 18) / series.length);
  const y = (v) => pad.top + ((hi - v) * (height - pad.top - pad.bottom)) / hi;
  const grid = [0, hi / 2, hi]
    .map((t) => `<line x1="${pad.left}" y1="${y(t)}" x2="${width - pad.right}" y2="${y(t)}" stroke="${GRID}"/><text x="${pad.left - 8}" y="${y(t) + 4}" text-anchor="end" class="tick">${t}</text>`)
    .join('');
  const groups = rows
    .map((r, i) => {
      const gx = pad.left + i * groupW + groupW / 2;
      const bars = series
        .map((s, j) => {
          const bx = gx + (j - (series.length - 1) / 2) * (barW + 3) - barW / 2;
          return `<rect x="${bx}" y="${y(r[s.key])}" width="${barW}" height="${y(0) - y(r[s.key])}" fill="${s.color}"><title>${r.year} ${esc(s.label)}: ${r[s.key]}k</title></rect>`;
        })
        .join('');
      return `${bars}<text x="${gx}" y="${height - 8}" text-anchor="middle" class="tick">${r.year}</text>`;
    })
    .join('');
  const legend = series
    .map((s, i) => `<rect x="${pad.left + i * 130}" y="2" width="11" height="11" fill="${s.color}"/><text x="${pad.left + i * 130 + 16}" y="12" class="tick">${esc(s.label)}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">${legend}${grid}${groups}</svg>`;
}

export function donutShares({ rows, valueKey, labelKey }) {
  const total = rows.reduce((sum, r) => sum + r[valueKey], 0);
  const colours = [BLUE, TEAL, GOLD, ACCENT];
  let angle = -90;
  const cx = 110;
  const cy = 110;
  const rOuter = 96;
  const rInner = 58;
  const slices = rows
    .map((row, i) => {
      const sweep = (row[valueKey] / total) * 360;
      const a0 = (angle * Math.PI) / 180;
      const a1 = ((angle + sweep) * Math.PI) / 180;
      const large = sweep > 180 ? 1 : 0;
      const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      const d = `M${p(rOuter, a0)} A${rOuter},${rOuter} 0 ${large} 1 ${p(rOuter, a1)} L${p(rInner, a1)} A${rInner},${rInner} 0 ${large} 0 ${p(rInner, a0)} Z`;
      angle += sweep;
      return `<path d="${d}" fill="${colours[i % colours.length]}"><title>${esc(row[labelKey])}: ${row[valueKey]}%</title></path>`;
    })
    .join('');
  const legend = rows
    .map((row, i) => `<div class="legend-row"><span class="swatch" style="background:${colours[i % colours.length]}"></span>${esc(row[labelKey])} — <strong>${row[valueKey]}%</strong></div>`)
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 220 220" role="img" class="donut">${slices}<text x="${cx}" y="${cy + 5}" text-anchor="middle" class="donut-centre">2024</text></svg><div>${legend}</div></div>`;
}

export const chartColours = { INK, ACCENT, BLUE, TEAL, GOLD };
