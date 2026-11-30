/* Shared math drawing helpers (used by every math topic). Shapes get the soft #wc watercolour filter; numbers and labels stay crisp. */
const W = (inner, alt, labels = '', vb = '0 0 200 120') =>
  `<svg viewBox="${vb}" role="img" aria-label="${alt}"><g filter="url(#wc)">${inner}</g>${labels}</svg>`;
const T = (x, y, t, o = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || '#1f2a37'}" font-family="var(--head-font)">${t}</text>`;
const C = { red: '#e0675a', blue: '#4f8fd6', green: '#6fbf73', yellow: '#f4c04e', purple: '#9b7fd1', orange: '#f29a4a' };

/* a single shape centred at x,y */
function shape(kind, x, y, r = 15, color) {
  const c = C[color] || color || C.blue;
  if (kind === 'circle') return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  if (kind === 'square') return `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="3" fill="${c}"/>`;
  if (kind === 'tri') return `<path d="M${x},${y - r * 1.1} L${x + r * 1.1},${y + r * 0.85} L${x - r * 1.1},${y + r * 0.85}Z" fill="${c}"/>`;
  if (kind === 'star') { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.48 : r * 1.1; p += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ',' + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${p}Z" fill="${c}"/>`; }
  if (kind === 'heart') return `<path d="M${x},${y + r} C${x - r * 1.6},${y - r * 0.2} ${x - r * 0.7},${y - r * 1.4} ${x},${y - r * 0.5} C${x + r * 0.7},${y - r * 1.4} ${x + r * 1.6},${y - r * 0.2} ${x},${y + r}Z" fill="${c}"/>`;
  return '';
}
/* a row of shapes like ['circle:red','tri:blue','?'] */
function shapeRow(items, alt, gap = 42) {
  const w = items.length * gap + 10, cy = 36;
  const inner = items.map((it, i) => it === '?' ? '' : shape(it.split(':')[0], 26 + i * gap, cy, 15, it.split(':')[1])).join('');
  const qs = items.map((it, i) => it === '?' ? `<rect x="${8 + i * gap}" y="${cy - 18}" width="36" height="36" rx="8" fill="#fff" stroke="#2563a6" stroke-width="2.5" stroke-dasharray="5 4"/>` + T(26 + i * gap, cy + 7, '?', { s: 22, c: '#c8553d' }) : '').join('');
  return W(inner, alt, qs, `0 0 ${w} 72`);
}
/* number cards like [5,10,15,'?'] ; mark: index to circle in red ; ok: index to highlight green */
function cards(nums, alt, o = {}) {
  const gap = 52, w = nums.length * gap + 12;
  const body = nums.map((n, i) => {
    const x = 8 + i * gap, isQ = n === '?' || n === '__';
    const stroke = o.mark === i ? '#c8553d' : o.ok === i ? '#2e7d4f' : '#b7cfe9';
    return `<rect x="${x}" y="12" width="44" height="44" rx="10" fill="${o.ok === i ? '#e7f5ec' : '#fff'}" stroke="${stroke}" stroke-width="${o.mark === i || o.ok === i ? 3.5 : 2.5}" ${isQ ? 'stroke-dasharray="5 4"' : ''}/>` +
      T(x + 22, 42, isQ ? '?' : n, { s: String(n).length > 2 ? 17 : 21, c: isQ ? '#c8553d' : '#1f2a37' });
  }).join('');
  const arrows = o.step ? nums.slice(0, -1).map((_, i) => `<path d="M${30 + i * gap},8 Q${56 + i * gap},-8 ${82 + i * gap},8" fill="none" stroke="#9b7fd1" stroke-width="2"/>` + T(56 + i * gap, -4, o.step, { s: 12, c: '#6b4fa0' })).join('') : '';
  return `<svg viewBox="0 ${o.step ? -18 : 0} ${w} ${o.step ? 86 : 68}" role="img" aria-label="${alt}">${arrows}${body}</svg>`;
}
/* a number line from a to b with hops */
function numberLine(a, b, hops, alt, o = {}) {
  const x0 = 16, x1 = 344, sx = (x1 - x0) / (b - a), X = n => x0 + (n - a) * sx;
  let s = `<path d="M${x0 - 6},70 H${x1 + 6}" stroke="#1f2a37" stroke-width="2.5"/>`;
  for (let n = a; n <= b; n++) s += `<path d="M${X(n)},${n % (o.major || 1) === 0 ? 63 : 66} V${n % (o.major || 1) === 0 ? 77 : 74}" stroke="#1f2a37" stroke-width="2"/>` + ((o.labelEvery ? n % o.labelEvery === 0 : true) ? T(X(n), 94, n, { s: 12, w: 600 }) : '');
  for (let i = 0; i < hops.length - 1; i++) { const p = X(hops[i]), q = X(hops[i + 1]); s += `<path d="M${p},62 Q${(p + q) / 2},${22} ${q},62" fill="none" stroke="#2563a6" stroke-width="3"/><path d="M${q - 6},55 L${q},62 L${q - 8},62" fill="none" stroke="#2563a6" stroke-width="3"/>` + (o.hopLabel ? T((p + q) / 2, 36, o.hopLabel, { s: 12, c: '#2563a6' }) : ''); }
  hops.forEach((h, i) => { s += `<circle cx="${X(h)}" cy="70" r="5" fill="${i === 0 ? '#c8553d' : '#2563a6'}"/>`; });
  if (o.q != null) s += `<rect x="${X(o.q) - 14}" y="98" width="28" height="18" rx="5" fill="#fff" stroke="#c8553d" stroke-width="2" stroke-dasharray="4 3"/>` + T(X(o.q), 112, '?', { s: 13, c: '#c8553d' });
  return `<svg viewBox="0 0 360 ${o.q != null ? 120 : 104}" role="img" aria-label="${alt}">${s}</svg>`;
}
/* hundred chart with highlighted numbers */
function hundred(pick, alt, o = {}) {
  let s = '';
  for (let n = 1; n <= 100; n++) {
    const r = Math.floor((n - 1) / 10), c = (n - 1) % 10, x = 4 + c * 30, y = 4 + r * 22, on = pick(n);
    s += `<rect x="${x}" y="${y}" width="28" height="20" rx="4" fill="${on ? (o.color || '#f4c04e') : '#fff'}" stroke="#d6dee8" stroke-width="1"/>` + T(x + 14, y + 15, n, { s: 10, w: on ? 800 : 500, c: on ? '#1f2a37' : '#5b6675' });
  }
  return `<svg viewBox="0 0 308 228" role="img" aria-label="${alt}">${s}</svg>`;
}
/* a balance with text on each side */
function balanceEq(left, right, alt, o = {}) {
  const tilt = o.tilt || 0, yl = 50 + tilt, yr = 50 - tilt;
  const body = `<path d="M120,118 V44" stroke="#6b5a4a" stroke-width="6"/><path d="M92,124 H148" stroke="#6b5a4a" stroke-width="8" stroke-linecap="round"/>
    <path d="M40,${yl} L200,${yr}" stroke="#6b5a4a" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="50" r="6" fill="#6b5a4a"/>
    <path d="M40,${yl} L20,${yl + 26} M40,${yl} L60,${yl + 26} M200,${yr} L180,${yr + 26} M200,${yr} L220,${yr + 26}" stroke="#8a7a6a" stroke-width="2"/>
    <path d="M6,${yl + 26} H74 Q70,${yl + 36} 40,${yl + 36} Q10,${yl + 36} 6,${yl + 26}Z" fill="#c9a56b"/><path d="M166,${yr + 26} H234 Q230,${yr + 36} 200,${yr + 36} Q170,${yr + 36} 166,${yr + 26}Z" fill="#c9a56b"/>`;
  const tag = (x, y, t) => `<rect x="${x - 34}" y="${y - 22}" width="68" height="24" rx="7" fill="#fff" stroke="#2563a6" stroke-width="2"/>` + T(x, y - 4, t, { s: 14 });
  return W(body, alt, tag(40, yl + 24, left) + tag(200, yr + 24, right) + (o.eq ? T(120, 22, o.eq, { s: 15, c: '#2563a6' }) : ''), '0 0 240 130');
}
/* a mystery box symbol */
const mysteryBox = `<svg viewBox="0 0 120 100" role="img" aria-label="A mystery box with a question mark on it"><g filter="url(#wc)"><path d="M20,40 L60,24 L100,40 L60,56Z" fill="#f4c04e"/><path d="M20,40 L60,56 V92 L20,76Z" fill="#e0a92e"/><path d="M60,56 L100,40 V76 L60,92Z" fill="#c98f1c"/></g>${T(40, 72, '?', { s: 22, c: '#fff' })}${T(80, 72, '?', { s: 22, c: '#fff' })}</svg>`;
