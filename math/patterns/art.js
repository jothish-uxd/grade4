/* Drawings for the Patterns lessons. Shapes get the soft #wc watercolour filter; numbers and labels stay crisp. */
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
/* growing L-shaped tile steps: step k has 2k-1 tiles */
function lSteps(n, alt, q = false) {
  const t = 16; let s = '', x = 8, labels = '';
  for (let k = 1; k <= n; k++) {
    const isQ = q && k === n;
    for (let i = 0; i < k; i++) s += isQ ? '' : `<rect x="${x}" y="${100 - (i + 1) * t}" width="${t - 2}" height="${t - 2}" rx="2" fill="${C.purple}"/>`;
    for (let j = 1; j < k; j++) s += isQ ? '' : `<rect x="${x + j * t}" y="${100 - t}" width="${t - 2}" height="${t - 2}" rx="2" fill="${C.yellow}"/>`;
    labels += isQ ? `<rect x="${x}" y="${100 - k * t}" width="${k * t}" height="${k * t}" rx="6" fill="#fff" stroke="#c8553d" stroke-width="2.5" stroke-dasharray="5 4"/>` + T(x + k * t / 2, 100 - k * t / 2 + 7, '?', { s: 20, c: '#c8553d' }) : '';
    labels += T(x + k * t / 2, 118, `Step ${k}`, { s: 11, w: 600 });
    x += k * t + 14;
  }
  return W(s, alt, labels, `0 0 ${x} 124`);
}
/* toothpick triangles: step k has k separate triangles */
function triSteps(n, alt) {
  let s = '', lab = '', x = 10;
  for (let k = 1; k <= n; k++) {
    for (let i = 0; i < k; i++) { const cx = x + i * 30 + 14; s += `<path d="M${cx},${30} L${cx + 14},${58} L${cx - 14},${58}Z" fill="none" stroke="#c98a3c" stroke-width="4" stroke-linejoin="round"/>`; }
    lab += T(x + k * 15 + 4, 80, `Step ${k}`, { s: 11, w: 600 });
    x += k * 30 + 18;
  }
  return W(s, alt, lab, `0 0 ${x} 90`);
}
/* cookie jar with k cookies */
const jar = (k, x = 0) => `<g transform="translate(${x},0)"><rect x="6" y="20" width="56" height="64" rx="12" fill="#eef6fb" stroke="#8a96a3" stroke-width="2.5"/><rect x="14" y="12" width="40" height="10" rx="4" fill="#c98a3c"/>
  ${Array.from({ length: k }, (_, i) => `<circle cx="${18 + (i % 4) * 11}" cy="${76 - Math.floor(i / 4) * 11}" r="5" fill="#c98a3c"/><circle cx="${17 + (i % 4) * 11}" cy="${75 - Math.floor(i / 4) * 11}" r="1.3" fill="#5b3b22"/>`).join('')}</g>`;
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
/* piggy bank */
const piggy = `<g><ellipse cx="60" cy="62" rx="40" ry="30" fill="#f2a7b6"/><circle cx="96" cy="58" r="12" fill="#f2a7b6"/><ellipse cx="104" cy="60" rx="6" ry="5" fill="#e88ea1"/><circle cx="90" cy="50" r="2.5" fill="#1f2a37"/>
  <path d="M40,36 l6,-12 l8,10Z" fill="#e88ea1"/><rect x="34" y="84" width="10" height="14" rx="3" fill="#e88ea1"/><rect x="70" y="84" width="10" height="14" rx="3" fill="#e88ea1"/><rect x="50" y="34" width="20" height="5" rx="2" fill="#a55b6c"/></g>`;
const coin = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#f4c04e" stroke="#c98f1c" stroke-width="2"/>`;

const ART = {
  q1: shapeRow(['circle:red', 'tri:blue', 'circle:red', 'tri:blue', 'circle:red', '?'], 'A row of shapes: red circle, blue triangle, red circle, blue triangle, red circle, then a question mark'),
  q1a: shapeRow(['circle:red', 'tri:blue', 'circle:red', 'tri:blue', 'circle:red', 'tri:blue'], 'A row of shapes: red circle, blue triangle, repeating'),
  q2: W([0, 1, 2].map(g => shape('star', 26 + g * 120, 36, 14, 'yellow') + shape('heart', 66 + g * 120, 38, 13, 'red') + shape('heart', 106 + g * 120, 38, 13, 'red')).join(''), 'A repeating pattern of star, heart, heart, three times, with the core star heart heart outlined',
    [0, 1, 2].map(g => `<rect x="${6 + g * 120}" y="10" width="118" height="52" rx="12" fill="none" stroke="#2563a6" stroke-width="2.5" stroke-dasharray="6 4"/>`).join('') + T(184, 82, 'core: star, heart, heart', { s: 13, c: '#2563a6' }), '0 0 368 90'),
  q2t: shapeRow(['circle:red', 'square:blue', 'square:blue', 'circle:red', 'square:blue', 'square:blue', 'circle:red', 'square:blue', 'square:blue'], 'A row of shapes: red circle, blue square, blue square, repeating three times', 40),
  q3: cards([2, 4, 6, 8, 10], 'Number cards 2, 4, 6, 8, 10, going up by 2 each time', { step: '+2' }),
  q3t: cards([5, 10, 15, 20, '?'], 'Number cards 5, 10, 15, 20 and a question mark'),
  q4: cards([30, 27, 24, 21, 18], 'Number cards 30, 27, 24, 21, 18, going down by 3 each time', { step: '−3' }),
  q4t: cards([40, 35, 30, 25, '?'], 'Number cards 40, 35, 30, 25 and a question mark'),
  q5: cards([3, 7, 11, 15, 19], 'Number cards 3, 7, 11, 15, 19, going up by 4 each time', { step: '+4' }),
  q5t: cards([6, 9, 12, 15, 18], 'Number cards 6, 9, 12, 15, 18'),
  q6: cards([50, 45, 40, 35, 30], 'Number cards 50, 45, 40, 35, 30, going down by 5 each time', { step: '−5' }),
  q6t: cards([100, 90, 80, 70, 60], 'Number cards 100, 90, 80, 70, 60'),
  q7: lSteps(4, 'Growing L shapes made of tiles: step 1 has 1 tile, step 2 has 3, step 3 has 5, step 4 has 7'),
  q7t: lSteps(5, 'Growing L shapes made of tiles for steps 1 to 4, and step 5 hidden behind a question mark', true),
  q8: triSteps(4, 'Toothpick triangles: step 1 has 1 triangle, step 2 has 2, step 3 has 3, step 4 has 4'),
  q9: W(jar(12) + jar(10, 74) + jar(8, 148) + jar(6, 222), 'Four cookie jars with 12, 10, 8 and 6 cookies, getting smaller each day', T(34, 104, 'Day 1', { s: 12 }) + T(108, 104, 'Day 2', { s: 12 }) + T(182, 104, 'Day 3', { s: 12 }) + T(256, 104, 'Day 4', { s: 12 }), '0 0 296 112'),
  q10: numberLine(0, 15, [0, 3, 6, 9, 12, 15], 'A number line from 0 to 15 with hops of 3: 0, 3, 6, 9, 12, 15', { hopLabel: '+3' }),
  q10t: numberLine(0, 20, [2, 6, 10, 14], 'A number line from 0 to 20 with hops of 4 starting at 2: 2, 6, 10, 14, and a question mark at the next stop', { hopLabel: '+4', labelEvery: 2, q: 18 }),
  q11: hundred(n => n % 5 === 0, 'A hundred chart with every multiple of 5 shaded: two columns, ending in 5 and 0'),
  q11t: hundred(n => n % 5 === 0 && n <= 40, 'A hundred chart with 5, 10, 15 up to 40 shaded'),
  q12: cards([4, 8, 12, 15, 20], 'Number cards 4, 8, 12, 15, 20 with 15 circled in red as the mistake', { mark: 3 }),
  q12t: cards([10, 20, 30, 45, 50], 'Number cards 10, 20, 30, 45, 50'),
  q13: cards([7, '?', 21, 28, 35], 'Number cards 7, question mark, 21, 28, 35'),
  q13a: cards([7, 14, 21, 28, 35], 'Number cards 7, 14, 21, 28, 35 with 14 filled in', { ok: 1, step: '+7' }),
  q13t: cards([12, 24, '?', 48], 'Number cards 12, 24, question mark, 48'),
  q14: W([1, 2, 4, 8].map((n, k) => Array.from({ length: n }, (_, i) => `<circle cx="${[20, 60, 112, 190][k] + (i % 4) * 16}" cy="${30 + Math.floor(i / 4) * 16}" r="6" fill="${C.green}"/>`).join('')).join(''), 'Groups of dots that double: 1, 2, 4, 8',
    T(20, 78, '1', { s: 15 }) + T(68, 78, '2', { s: 15 }) + T(136, 78, '4', { s: 15 }) + T(214, 78, '8', { s: 15 }) + T(42, 96, '×2', { s: 12, c: '#2563a6' }) + T(100, 96, '×2', { s: 12, c: '#2563a6' }) + T(176, 96, '×2', { s: 12, c: '#2563a6' }), '0 0 270 104'),
  q15: W(piggy + [coin(130, 30), coin(150, 30), coin(170, 30), coin(140, 50), coin(160, 50)].join(''), 'A piggy bank with coins being saved', T(155, 80, '+$3 a week', { s: 13, c: '#2563a6' }), '0 0 200 110'),
  q16: balanceEq('6 + 4', '10', 'A balance scale, level, with 6 plus 4 on one side and 10 on the other', { eq: '6 + 4 = 10' }),
  q16t: balanceEq('?', '?', 'A level balance scale with question marks on both sides'),
  q17: balanceEq('□ + 4', '15', 'A level balance scale with box plus 4 on one side and 15 on the other', { eq: '□ + 4 = 15' }),
  q17a: balanceEq('11 + 4', '15', 'A level balance scale with 11 plus 4 on one side and 15 on the other', { eq: '11 + 4 = 15' }),
  q18: balanceEq('20 − n', '12', 'A level balance scale with 20 minus n on one side and 12 on the other', { eq: '20 − n = 12' }),
  q18a: balanceEq('20 − 8', '12', 'A level balance scale with 20 minus 8 on one side and 12 on the other', { eq: '20 − 8 = 12' }),
  q19: W([0, 1, 2].map(g => `<rect x="${10 + g * 76}" y="20" width="66" height="60" rx="10" fill="#eaf2fb" stroke="#b7cfe9" stroke-width="2"/>` + Array.from({ length: 6 }, (_, i) => shape('star', 26 + g * 76 + (i % 3) * 17, 38 + Math.floor(i / 3) * 22, 7, 'yellow')).join('')).join(''), 'Three bags, each with 6 stars, for 18 stars in all', T(120, 100, '3 groups of 6 = 18', { s: 14, c: '#2563a6' }), '0 0 240 110'),
  q20: W([0, 1, 2, 3].map(g => `<rect x="${8 + g * 58}" y="24" width="50" height="58" rx="10" fill="#eaf2fb" stroke="#b7cfe9" stroke-width="2"/>` + Array.from({ length: 6 }, (_, i) => `<circle cx="${21 + g * 58 + (i % 2) * 24}" cy="${38 + Math.floor(i / 2) * 16}" r="6" fill="${C.orange}"/>`).join('')).join(''), '24 oranges shared equally into 4 boxes with 6 in each', T(120, 102, '24 ÷ 4 = 6', { s: 15, c: '#2563a6' }), '0 0 240 110'),
  q21: W(`${[0, 1, 2, 3, 4, 5, 6, 7].map(i => shape('star', 22 + (i % 4) * 22, 34 + Math.floor(i / 4) * 24, 8, 'yellow')).join('')}${[0, 1, 2, 3, 4, 5].map(i => shape('star', 140 + (i % 3) * 22, 34 + Math.floor(i / 3) * 24, 8, 'purple')).join('')}`, 'Some yellow stickers that Sam had at first, plus 6 purple stickers he got, making 14',
    T(54, 100, '□ at first', { s: 13 }) + T(162, 100, '+ 6 more', { s: 13 }) + T(110, 64, '+', { s: 22, c: '#2563a6' }) + T(110, 118, '□ + 6 = 14', { s: 15, c: '#2563a6' }), '0 0 220 124'),
  q22: `<svg viewBox="0 0 220 80" role="img" aria-label="Two arrows: one going up for increasing patterns, one going down for decreasing patterns"><g filter="url(#wc)"><path d="M20,66 L90,16" stroke="${C.green}" stroke-width="10" stroke-linecap="round"/><path d="M74,14 L92,14 L90,32" fill="none" stroke="${C.green}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M130,16 L200,66" stroke="${C.red}" stroke-width="10" stroke-linecap="round"/><path d="M200,48 L202,66 L184,66" fill="none" stroke="${C.red}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>${T(50, 76, 'increasing', { s: 12 })}${T(170, 76, 'decreasing', { s: 12 })}</svg>`,
  mystery: mysteryBox,
};
