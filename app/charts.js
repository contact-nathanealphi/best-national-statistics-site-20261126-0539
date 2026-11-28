// AngkaNusa — charts: small SVG chart builders, no library.
// Every chart is drawn from the numbers passed in, with labelled axes and
// value labels, so a screenshot of a chart can be read without its code.

const TEAL = '#0e7c6b';
const AMBER = '#e8a33d';
const INK = '#123033';
const MUTED = '#5d6f71';
const GRID = '#dfe6e3';
const NEG = '#b4452f';

function fmt(n, digits = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function niceMax(values) {
  const m = Math.max(...values.map((v) => Math.abs(v)));
  if (m <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(m));
  return Math.ceil(m / pow) * pow;
}

function gridLabel(g) {
  return Math.abs(g) < 0.5 ? '0' : fmt(g, 0);
}

// Line chart with dots, value labels and a zero line when values go negative.
export function lineChart(series, opts = {}) {
  const w = opts.width ?? 640;
  const h = opts.height ?? 220;
  const padL = 44;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const values = series.map((p) => p.value);
  const lo = Math.min(0, ...values);
  const hi = niceMax(values);
  const span = hi - lo || 1;
  const x = (i) => padL + (i * (w - padL - padR)) / (series.length - 1);
  const y = (v) => padT + ((hi - v) / span) * (h - padT - padB);
  const zeroY = y(0);
  const gridVals = [0, 0.25, 0.5, 0.75, 1].map((f) => lo + f * span);
  const grid = gridVals
    .map((g) => `<line x1="${padL}" y1="${y(g)}" x2="${w - padR}" y2="${y(g)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 6}" y="${y(g) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${gridLabel(g)}</text>`)
    .join('');
  const points = series.map((p, i) => `${x(i)},${y(p.value)}`).join(' ');
  const dots = series
    .map(
      (p, i) => {
        // The first and last labels sit beside their dot, not above it, so
        // they never collide with the axis labels at the chart's edge.
        const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
        const lx = i === 0 ? x(i) + 9 : i === series.length - 1 ? x(i) - 9 : x(i);
        return `<circle cx="${x(i)}" cy="${y(p.value)}" r="4.5" fill="${p.value < 0 ? NEG : TEAL}" stroke="#fff" stroke-width="1.5"/>` +
        `<text x="${lx}" y="${y(p.value) - 10}" text-anchor="${anchor}" font-size="12" font-weight="700" fill="${p.value < 0 ? NEG : INK}">${fmt(p.value)}</text>`;
      },
    )
    .join('');
  const labels = series.map((p, i) => `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.year}</text>`).join('');
  const zero = lo < 0 ? `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3"/>` : '';
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${opts.label ?? 'Grafik garis'}">${grid}${zero}<polyline points="${points}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</svg>`;
}

// Horizontal bars, longest first by default, with a value at each bar's end.
export function barChart(items, opts = {}) {
  const w = opts.width ?? 640;
  const rowH = opts.rowHeight ?? 26;
  const h = items.length * rowH + 14;
  const padL = opts.labelWidth ?? 190;
  const padR = 56;
  const max = Math.max(...items.map((it) => it.value));
  const rows = items
    .map((it, i) => {
      const y = 8 + i * rowH;
      const bw = Math.max(2, ((w - padL - padR) * it.value) / max);
      return `<text x="${padL - 8}" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${it.name}</text>` +
        `<rect x="${padL}" y="${y + 4}" width="${bw}" height="16" rx="3" fill="${opts.color ?? TEAL}"/>` +
        `<text x="${padL + bw + 6}" y="${y + 17}" font-size="12" font-weight="700" fill="${INK}">${fmt(it.value, opts.digits ?? 1)}${opts.unit ?? ''}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${opts.label ?? 'Grafik batang'}">${rows}</svg>`;
}

// Vertical bars for a short yearly series.
export function columnChart(series, opts = {}) {
  const w = opts.width ?? 640;
  const h = opts.height ?? 220;
  const padL = 44;
  const padR = 10;
  const padT = 22;
  const padB = 28;
  const values = series.map((p) => p.value);
  const lo = Math.min(0, ...values);
  const hi = niceMax(values);
  const span = hi - lo || 1;
  const slot = (w - padL - padR) / series.length;
  const bw = Math.min(46, slot * 0.55);
  const y = (v) => padT + ((hi - v) / span) * (h - padT - padB);
  const gridVals = [0, 0.5, 1].map((f) => lo + f * span);
  const grid = gridVals
    .map((g) => `<line x1="${padL}" y1="${y(g)}" x2="${w - padR}" y2="${y(g)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 6}" y="${y(g) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${gridLabel(g)}</text>`)
    .join('');
  const bars = series
    .map((p, i) => {
      const bx = padL + i * slot + (slot - bw) / 2;
      const top = y(Math.max(p.value, 0));
      const bottom = y(Math.min(p.value, 0));
      const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
      const lx = i === 0 ? bx : i === series.length - 1 ? bx + bw : bx + bw / 2;
      return `<rect x="${bx}" y="${top}" width="${bw}" height="${Math.max(2, bottom - top)}" rx="3" fill="${p.value < 0 ? NEG : opts.color ?? AMBER}"/>` +
        `<text x="${lx}" y="${top - 6}" text-anchor="${anchor}" font-size="12" font-weight="700" fill="${INK}">${fmt(p.value)}</text>` +
        `<text x="${bx + bw / 2}" y="${h - 6}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.year}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${opts.label ?? 'Grafik kolom'}">${grid}${bars}</svg>`;
}
