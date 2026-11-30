/* Drawings for the Multiplication & division lessons. Uses helpers from ../math-art.js (W, T, C, shape, cards, numberLine, mysteryBox). */

/* equal groups: plates (or bags) each holding the same number of items */
function groups(n, per, alt, o = {}) {
  const kind = o.kind || 'circle', color = o.color || 'orange', pw = o.pw || 70, gap = 12, cols = Math.max(1, o.cols || Math.min(per, 3));
  const rows = Math.ceil(per / cols), ph = Math.max(46, rows * 18 + 16), w = n * (pw + gap) + gap;
  let s = '', lab = '';
  for (let g = 0; g < n; g++) {
    const x = gap + g * (pw + gap);
    s += o.bag ? `<path d="M${x + 6},16 H${x + pw - 6} L${x + pw},${ph + 14} H${x}Z" fill="#eaf2fb" stroke="#b7cfe9" stroke-width="2"/>`
               : `<ellipse cx="${x + pw / 2}" cy="${14 + ph / 2}" rx="${pw / 2}" ry="${ph / 2}" fill="#f6f1e7" stroke="#d6cbb6" stroke-width="2"/>`;
    const cnt = o.counts ? o.counts[g] : per;
    for (let i = 0; i < cnt; i++) {
      const cx = x + pw / 2 + ((i % cols) - (cols - 1) / 2) * 18, cy = 14 + ph / 2 + (Math.floor(i / cols) - (Math.ceil(cnt / cols) - 1) / 2) * 18;
      s += shape(kind, cx, cy, 7, color);
    }
    if (o.label) lab += T(x + pw / 2, ph + 34, o.label(g), { s: 12, w: 600 });
  }
  if (o.extra) { const x = n * (pw + gap) + gap; for (let i = 0; i < o.extra; i++) s += shape(kind, x + 12 + i * 18, 14 + ph / 2, 7, 'red'); lab += T(x + 12 + (o.extra - 1) * 9, ph + 34, 'left over', { s: 12, c: '#c8553d' }); }
  const ww = w + (o.extra ? o.extra * 18 + 30 : 0);
  return W(s, alt, lab + (o.caption ? T(ww / 2, ph + (o.label || o.extra ? 56 : 40), o.caption, { s: 15, c: '#2563a6' }) : ''), `0 0 ${ww} ${ph + (o.caption ? 64 : o.label || o.extra ? 44 : 30)}`);
}
/* array of dots, r rows by c columns */
function array(r, c, alt, o = {}) {
  const d = 22, y0 = 18, h = y0 + r * d + (o.caption ? 30 : 8);
  const gridW = (o.rowLabels ? 46 : 18) + c * d + 14, w = Math.max(gridW, o.caption ? o.caption.length * 8.6 + 20 : 0);
  const x0 = (o.rowLabels ? 46 : 18) + (w - gridW) / 2;
  let s = '', lab = '';
  for (let i = 0; i < r; i++) {
    if (o.bands) s += `<rect x="${x0 - 10}" y="${y0 + i * d - 10}" width="${c * d}" height="${d - 2}" rx="9" fill="${i % 2 ? '#eaf2fb' : '#fdf0d6'}"/>`;
    for (let j = 0; j < c; j++) s += shape(o.kind || 'circle', x0 + j * d, y0 + i * d, 7, o.color || 'blue');
    if (o.rowLabels) lab += T(x0 - 28, y0 + i * d + 5, `row ${i + 1}`, { s: 10, w: 600, a: 'middle' });
  }
  return W(s, alt, lab + (o.caption ? T(w / 2, h - 8, o.caption, { s: 15, c: '#2563a6' }) : ''), `0 0 ${w} ${h}`);
}
/* base-ten blocks: tens rods and ones cubes */
function blocks(tens, ones, x = 0, y = 0, o = {}) {
  const u = o.u || 8; let s = '';
  for (let t = 0; t < tens; t++) { s += `<rect x="${x + t * (u + 4)}" y="${y}" width="${u}" height="${u * 10}" rx="2" fill="#6fbf73" stroke="#3f7d3a" stroke-width="1"/>`; for (let k = 1; k < 10; k++) s += `<path d="M${x + t * (u + 4)},${y + k * u} h${u}" stroke="#3f7d3a" stroke-width=".6"/>`; }
  const ox = x + tens * (u + 4) + 6;
  for (let i = 0; i < ones; i++) s += `<rect x="${ox + (i % 3) * (u + 2)}" y="${y + u * 10 - u - Math.floor(i / 3) * (u + 2)}" width="${u}" height="${u}" rx="1.5" fill="#f4c04e" stroke="#c98f1c" stroke-width="1"/>`;
  return s;
}
function blocksRow(groupsArr, alt, o = {}) { // groupsArr: [[tens, ones], ...]
  let s = '', x = 10, lab = '';
  const u = o.u || 8;
  groupsArr.forEach(([t, n], i) => { s += blocks(t, n, x, 14, { u }); const gw = t * (u + 4) + 6 + Math.min(n, 3) * (u + 2) + 6; if (o.labels) lab += T(x + gw / 2 - 4, 14 + u * 10 + 18, o.labels[i], { s: 12, w: 600 }); x += gw + 22; });
  return W(s, alt, lab + (o.caption ? T(x / 2, 14 + u * 10 + (o.labels ? 40 : 24), o.caption, { s: 15, c: '#2563a6' }) : ''), `0 0 ${x} ${14 + u * 10 + (o.caption ? 48 : o.labels ? 26 : 10)}`);
}
/* area model: a rectangle split into parts */
function areaModel(parts, m, alt, o = {}) {
  const total = parts.reduce((a, b) => a + b, 0), W0 = 300, H0 = 70, x0 = 34, y0 = 30;
  let x = x0, s = '', lab = '';
  const fills = ['#fdf0d6', '#eaf2fb', '#e7f5ec'];
  parts.forEach((p, i) => { const w = Math.max(74, W0 * p / total); s += `<rect x="${x}" y="${y0}" width="${w}" height="${H0}" fill="${fills[i % 3]}" stroke="#2563a6" stroke-width="2"/>`; lab += T(x + w / 2, y0 - 8, p, { s: 15 }) + T(x + w / 2, y0 + H0 / 2 - 4, `${p} × ${m}`, { s: 13, w: 600 }) + T(x + w / 2, y0 + H0 / 2 + 16, `= ${p * m}`, { s: 14, c: '#2563a6' }); x += w; });
  lab += T(x0 - 14, y0 + H0 / 2 + 6, m, { s: 15 });
  if (o.caption) lab += T((x0 + x) / 2, y0 + H0 + 28, o.caption, { s: 15, c: '#2563a6' });
  return `<svg viewBox="0 0 ${x + 14} ${y0 + H0 + (o.caption ? 40 : 12)}" role="img" aria-label="${alt}">${s}${lab}</svg>`;
}
/* fact family triangle */
function factTriangle(a, b, c, alt, q) {
  const s = `<path d="M110,14 L196,140 H24Z" fill="#eaf2fb" stroke="#2563a6" stroke-width="3" stroke-linejoin="round"/><path d="M58,100 H162" stroke="#2563a6" stroke-width="2" stroke-dasharray="5 4"/>`;
  return `<svg viewBox="0 0 220 150" role="img" aria-label="${alt}">${s}${T(110, 74, q ? '?' : c, { s: 24, c: q ? '#c8553d' : '#1f2a37' })}${T(70, 128, a, { s: 22 })}${T(150, 128, b, { s: 22 })}${T(110, 114, '×  ÷', { s: 12, c: '#2563a6' })}</svg>`;
}
/* cars carrying kids */
function cars(total, per, alt) {
  const n = Math.ceil(total / per); let s = '', lab = '';
  for (let k = 0; k < n; k++) {
    const x = 8 + (k % 4) * 78, y = 10 + Math.floor(k / 4) * 62, kids = Math.min(per, total - k * per), last = kids < per;
    s += `<path d="M${x},${y + 36} V${y + 22} Q${x + 4},${y + 12} ${x + 16},${y + 10} H${x + 46} Q${x + 58},${y + 12} ${x + 66},${y + 22} V${y + 36}Z" fill="${last ? '#f4c04e' : '#9b7fd1'}"/><circle cx="${x + 16}" cy="${y + 38}" r="7" fill="#3b3f45"/><circle cx="${x + 52}" cy="${y + 38}" r="7" fill="#3b3f45"/>`;
    for (let i = 0; i < kids; i++) s += `<circle cx="${x + 14 + i * 13}" cy="${y + 22}" r="5" fill="#f2c9a0"/>`;
  }
  lab += T(170, 10 + Math.ceil(n / 4) * 62 + 8, `${total} kids, ${per} in each car → ${n} cars`, { s: 14, c: '#2563a6' });
  return W(s, alt, lab, `0 0 330 ${10 + Math.ceil(n / 4) * 62 + 18}`);
}
const jumps = (step, n, alt, o = {}) => numberLine(0, step * n, Array.from({ length: n + 1 }, (_, i) => i * step), alt, { hopLabel: `+${step}`, labelEvery: o.labelEvery || step, ...o });

const ART = {
  g3x4: groups(3, 4, '3 plates with 4 oranges on each plate, 12 oranges in all', { cols: 2, caption: '3 groups of 4 = 12' }),
  g4x5: groups(4, 5, '4 bags with 5 apples in each bag', { kind: 'circle', color: 'red', bag: true, cols: 3 }),
  add5: groups(3, 5, '3 groups of 5 stars', { kind: 'star', color: 'yellow', cols: 3, caption: '5 + 5 + 5 = 3 × 5 = 15' }),
  add6: groups(4, 6, '4 groups of 6 hearts', { kind: 'heart', color: 'red', cols: 3 }),
  arr3x6: array(3, 6, 'An array of 3 rows with 6 dots in each row, 18 dots', { rowLabels: true, bands: true, caption: '3 rows of 6 = 3 × 6 = 18' }),
  arr4x7: array(4, 7, 'An array of 4 rows with 7 dots in each row', { bands: true, color: 'green' }),
  arr3x5: array(3, 5, 'An array of 3 rows of 5 dots', { bands: true, caption: '3 × 5 = 15' }),
  arr5x3: array(5, 3, 'The same array turned: 5 rows of 3 dots', { bands: true, color: 'purple', caption: '5 × 3 = 15' }),
  arr6x8: array(6, 8, 'An array of 6 rows of 8 dots', { color: 'orange' }),
  skip5: jumps(5, 7, 'A number line with 7 jumps of 5 from 0 to 35', { labelEvery: 5 }),
  tens: blocksRow([[1, 0], [1, 0], [1, 0], [1, 0]], 'Four tens rods, which make 40', { labels: ['10', '10', '10', '10'], caption: '4 × 10 = 40' }),
  zero: groups(4, 0, '4 empty plates with nothing on them', { caption: '4 groups of 0 = 0' }),
  one: groups(4, 1, '4 plates with 1 orange on each', { caption: '4 groups of 1 = 4' }),
  dbl: array(4, 6, '4 rows of 6 dots: the top 2 rows make 12, and doubling that gives 24', { bands: true, caption: 'double 6 = 12, then double 12 = 24' }),
  nine: array(9, 6, '9 rows of 6 dots, shown as 10 rows of 6 minus one row', { color: 'blue', caption: '10 × 6 − 6 = 54' }),
  share12: groups(3, 4, '12 cookies shared equally on 3 plates, 4 on each plate', { kind: 'circle', color: '#c98a3c', cols: 2, caption: '12 ÷ 3 = 4' }),
  share20: groups(4, 5, '4 friends each with 5 stickers', { kind: 'star', color: 'purple', cols: 3, label: g => `friend ${g + 1}` }),
  group15: groups(5, 3, '15 balls put into groups of 3, making 5 groups', { kind: 'circle', color: 'green', cols: 3, caption: '15 ÷ 3 = 5 groups' }),
  boxes: groups(4, 6, '24 cookies packed 6 to a box, filling 4 boxes', { kind: 'circle', color: '#c98a3c', cols: 3, bag: true }),
  fam: factTriangle(3, 4, 12, 'A fact family triangle with 12 at the top and 3 and 4 at the bottom'),
  fam30: factTriangle(5, 6, 30, 'A fact family triangle with 30 at the top and 5 and 6 at the bottom'),
  rem13: groups(4, 3, '13 apples shared by 4 children: each gets 3 and 1 is left over', { kind: 'circle', color: 'red', cols: 3, extra: 1, label: g => `child ${g + 1}` }),
  rem17: groups(3, 5, '17 balls in groups of 5: 3 full groups and 2 left over', { kind: 'circle', color: 'green', cols: 3, extra: 2 }),
  b23x3: blocksRow([[2, 3], [2, 3], [2, 3]], 'Three groups of 23 in base-ten blocks: 2 tens and 3 ones each', { caption: '6 tens + 9 ones = 69' }),
  b14x4: blocksRow([[1, 4], [1, 4], [1, 4], [1, 4]], 'Four groups of 14 in base-ten blocks'),
  area32: areaModel([30, 2], 4, 'An area model for 32 times 4: 30 times 4 is 120, and 2 times 4 is 8', { caption: '120 + 8 = 128' }),
  area25: areaModel([20, 5], 3, 'An area model for 25 times 3, split into 20 and 5'),
  area123: areaModel([100, 20, 3], 2, 'An area model for 123 times 2: 200, 40 and 6', { caption: '200 + 40 + 6 = 246' }),
  area213: areaModel([200, 10, 3], 3, 'An area model for 213 times 3, split into 200, 10 and 3'),
  div48: blocksRow([[1, 2], [1, 2], [1, 2], [1, 2]], '48 split into 4 equal groups, each with 1 ten and 2 ones', { caption: '48 ÷ 4 = 12 in each group' }),
  div69: blocksRow([[6, 9]], '69 in base-ten blocks: 6 tens and 9 ones'),
  est: numberLine(20, 40, [29, 30], '29 is very close to 30 on a number line', { labelEvery: 5, major: 5 }),
  cars26: cars(26, 4, '26 kids riding in cars that hold 4 each: 6 full cars and a 7th car with 2 kids'),
  juice: groups(5, 6, '5 packs with 6 juice boxes in each', { kind: 'square', color: 'green', cols: 3, bag: true }),
  mystery: mysteryBox,
};
