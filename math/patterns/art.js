/* Drawings for the Patterns lessons. Uses helpers from ../math-art.js. */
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
