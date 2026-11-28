// Hand-rolled SVG charts. No library: the site draws its own donut
// and bars, so the first load stays small and nothing comes from a CDN.

function polar(cx, cy, r, degrees) {
  const rad = ((degrees - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

// segments: [{label, value, color}] — returns an SVG donut with a hole
// that carries the total in its middle.
export function donutChart(segments, total, size = 220) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 30;
  let angle = 0;
  let paths = '';
  for (const s of segments) {
    const frac = total > 0 ? s.value / total : 0;
    const sweep = frac * 360;
    if (sweep <= 0) continue;
    const [x1, y1] = polar(cx, cy, r, angle);
    const [x2, y2] = polar(cx, cy, r, angle + sweep);
    const [ix2, iy2] = polar(cx, cy, inner, angle + sweep);
    const [ix1, iy1] = polar(cx, cy, inner, angle);
    const large = sweep > 180 ? 1 : 0;
    paths += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${ix2.toFixed(1)} ${iy2.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix1.toFixed(1)} ${iy1.toFixed(1)} Z" fill="${s.color}"/>`;
    angle += sweep;
  }
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category" class="donut">${paths}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">$${Math.round(total).toLocaleString('en-US')}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-caption">spent</text></svg>`;
}

// bars: [{label, income, spent}] — grouped bars, income green, spent terracotta.
export function cashFlowBars(bars, width = 640, height = 220) {
  const padL = 8;
  const padB = 26;
  const padT = 12;
  const max = Math.max(...bars.map((b) => Math.max(b.income, b.spent)), 1);
  const slot = (width - padL * 2) / bars.length;
  const barW = Math.min(26, slot / 3);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Income versus spending by month" class="bars">`;
  bars.forEach((b, i) => {
    const x = padL + i * slot + slot / 2;
    const hI = ((height - padB - padT) * b.income) / max;
    const hS = ((height - padB - padT) * b.spent) / max;
    const yBase = height - padB;
    out += `<rect x="${(x - barW - 3).toFixed(1)}" y="${(yBase - hI).toFixed(1)}" width="${barW}" height="${hI.toFixed(1)}" rx="3" fill="#1f6f4a"><title>${b.label} income $${Math.round(b.income).toLocaleString('en-US')}</title></rect>`;
    out += `<rect x="${(x + 3).toFixed(1)}" y="${(yBase - hS).toFixed(1)}" width="${barW}" height="${hS.toFixed(1)}" rx="3" fill="#c96f3f"><title>${b.label} spending $${Math.round(b.spent).toLocaleString('en-US')}</title></rect>`;
    out += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="bar-label">${b.label}</text>`;
  });
  out += `<line x1="${padL}" y1="${height - padB}" x2="${width - padL}" y2="${height - padB}" stroke="#d8cfc0" stroke-width="1"/>`;
  out += '</svg>';
  return out;
}
