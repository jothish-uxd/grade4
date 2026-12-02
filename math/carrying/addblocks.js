/* Base-ten block workspace for addition with carrying.
   AddWorkspace.mount(el, top, bottom, { story, onDone })
   One column at a time, starting with the ones:
     1. tap the column to push the two groups (and any carried block) together,
     2. if there are 10 or more, tap 10 blocks to bundle them into 1 of the next place, which moves left (the carry),
     3. count what's left in the column and type it.
   The written addition beside the blocks shows each carried 1 above the next column. */
const AW_PLACE = ['ones', 'tens', 'hundreds', 'thousands'];
const AW_ONE = ['one', 'ten', 'hundred', 'thousand'];
const AW_TITLE = ['Ones', 'Tens', 'Hundreds', 'Thousands'];
const awDigits = n => String(n).split('').reverse().map(Number);
const AW_FACE = `<svg class="face" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#f4c04e"/><circle cx="15" cy="19" r="2.6" fill="#1f2a37"/><circle cx="29" cy="19" r="2.6" fill="#1f2a37"/><path d="M14,27 q8,7 16,0" stroke="#1f2a37" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
const AW_KIND = ['cube', 'rod', 'flat', 'thou'];
let awUid = 0;

class AddWorkspace {
  constructor(el, top, bot, o = {}) { this.el = el; this.top = top; this.bot = bot; this.o = o; this.id = 'aw' + (++awUid); this.reset(); }
  reset() {
    this.result = this.top + this.bot;
    this.n = String(this.result).length;
    const td = awDigits(this.top), bd = awDigits(this.bot);
    this.a = [...Array(this.n)].map((_, k) => td[k] || 0);
    this.b = [...Array(this.n)].map((_, k) => bd[k] || 0);
    this.carry = [...Array(this.n)].map(() => 0);       // carried blocks waiting in each column
    this.merged = [...Array(this.n)].map(() => false);
    this.total = [];                                     // blocks in a column after pushing together
    this.left = [];                                      // blocks left after bundling
    this.picked = new Set();
    this.ans = [];
    this.k = 0; this.phase = 'combine'; this.done = false; this.wrong = 0; this.fresh = -1;
    this.startColumn();
  }
  parts(k) { const p = [`${this.a[k]} ${this.a[k] === 1 ? AW_ONE[k] : AW_PLACE[k]}`, `${this.b[k]} ${this.b[k] === 1 ? AW_ONE[k] : AW_PLACE[k]}`]; if (this.carry[k]) p.push(`the ${this.carry[k]} ${AW_ONE[k]} you carried`); return p.join(' + '); }
  startColumn(prefix = '') {
    const k = this.k;
    if (k >= this.n) return this.finish(prefix);
    this.phase = 'combine';
    if (this.b[k] === 0 && this.carry[k] === 0) { this.merge(prefix + `<p><b>${AW_TITLE[k]}:</b> there's nothing to add here, just the ${this.a[k]} on top.</p>`); return; }
    if (this.a[k] === 0 && this.b[k] === 0) { this.merge(prefix + `<p><b>${AW_TITLE[k]}:</b> only the carried ${AW_ONE[k]} is here.</p>`); return; }
    this.say(`${prefix}<p><b>${AW_TITLE[k]}:</b> ${this.parts(k)}.</p><p>Tap a block in the <b>${AW_PLACE[k]}</b> to push them all together.</p>`);
  }
  merge(prefix = '') {
    const k = this.k;
    this.merged[k] = true; this.total[k] = this.a[k] + this.b[k] + this.carry[k]; this.left[k] = this.total[k];
    if (this.total[k] >= 10) { this.phase = 'bundle'; this.picked = new Set(); return this.say(`${prefix}<p>Now there are <b>${this.total[k]} ${AW_PLACE[k]}</b>. But each place can only hold <b>0 to 9</b>!</p><p><b>Make a bundle:</b> tap 10 ${AW_PLACE[k]} to bundle them into 1 ${AW_ONE[k + 1]}.</p>`, 'ok'); }
    this.phase = 'count';
    return this.say(`${prefix}<p>That's <b>less than 10</b>, so <b>no carrying</b> is needed here.</p><p>How many ${AW_PLACE[k]} are there? Count and type the number.</p>`, '', true);
  }
  tap(col, idx) {
    if (this.done) return;
    this.lastCol = col;
    const k = this.k;
    if (col < k) return this.say(`<p>The ${AW_PLACE[col]} are finished. Now we're working on the <b>${AW_PLACE[k]}</b>.</p>`);
    if (col > k) return this.say(`<p>Always start with the <b>ones</b> and move left. We're working on the <b>${AW_PLACE[k]}</b> right now.</p>`, 'no');
    if (this.phase === 'combine') return this.merge(`<p>Pushed together! ✓</p>`);
    if (this.phase === 'count') return this.say(`<p>${this.total[k] >= 10 ? `You already made your bundle. ` : ''}Count the ${AW_PLACE[k]} that are left and type the number in the answer box.</p>`, '', true);
    if (this.phase === 'bundle') {
      idx = +idx; if (this.picked.has(idx)) return;
      this.picked.add(idx);
      if (this.picked.size < 10) return this.say(`<p>${this.picked.size} picked. Keep going until you have <b>10</b>!</p>`);
      return this.bundle();
    }
  }
  bundle() {
    const k = this.k;
    this.left[k] = this.total[k] - 10; this.carry[k + 1] += 1; this.picked = new Set(); this.fresh = k + 1;
    this.phase = 'count';
    this.say(`<p>You bundled 10 ${AW_PLACE[k]} into <b>1 ${AW_ONE[k + 1]}</b> and carried it to the ${AW_PLACE[k + 1]}! ✓</p><p>Look at the written problem: there's a small <b>1</b> above the ${AW_PLACE[k + 1]}. That's the carry.</p><p>How many ${AW_PLACE[k]} are <b>left</b> in this column? Type the number.</p>`, 'ok', true);
  }
  answer(v) {
    const k = this.k, want = this.left[k];
    if (v === want) {
      this.ans[k] = v; this.k++; this.wrong = 0;
      return this.startColumn(`<p>Yes, ${want} ${want === 1 ? AW_ONE[k] : AW_PLACE[k]}. ✓</p>`);
    }
    this.wrong++;
    let hint = `Count again: how many ${AW_PLACE[k]} are in the column now?`;
    if (this.total[k] >= 10 && v === this.total[k]) hint = `That's how many there were <b>before</b> you made the bundle. The bundle of 10 moved to the ${AW_PLACE[k + 1]}. How many are left?`;
    if (this.total[k] >= 10 && v === 1) hint = `The 1 is the bundle you carried to the ${AW_PLACE[k + 1]}. How many ${AW_PLACE[k]} are still in this column?`;
    this.say(`<p>${hint} ${this.wrong >= 2 ? 'Tap <b>Show me</b> if you need help.' : ''}</p>`, 'no', true);
  }
  showMe() {
    if (this.done) return;
    if (this.phase === 'combine') return this.merge(`<p>Pushed together! ✓</p>`);
    if (this.phase === 'bundle') { for (let i = 0; i < this.total[this.k] && this.picked.size < 10; i++) this.picked.add(i); return this.bundle(); }
    if (this.phase === 'count') return this.answer(this.left[this.k]);
  }
  finish(prefix = '') {
    this.done = true; this.phase = 'done';
    this.say(`${prefix}<p class="big-ans">${this.top} + ${this.bot} = ${this.result}</p>${this.o.story ? `<p>${this.o.story(this.result)}</p>` : ''}<p>Check: ${this.result} − ${this.bot} = ${this.result - this.bot} ✓</p>`, 'ok');
    this.o.onDone && this.o.onDone(this.result);
  }
  /* ---------- drawing ---------- */
  blk(k, i, cls = '', lab = '') { return `<button class="blk ${AW_KIND[k]} ${cls}" data-aw="${this.id}" data-col="${k}" data-i="${i}" aria-label="${AW_ONE[k]} block${lab}"></button>`; }
  column(k) {
    if (this.merged[k]) {
      const n = k < this.k || this.done ? this.left[k] : (this.phase === 'bundle' ? this.total[k] : this.left[k]);
      return `<div class="blocks">${[...Array(n)].map((_, i) => this.blk(k, i, this.picked.has(i) && k === this.k ? 'picked' : '', this.picked.has(i) ? ', picked for the bundle' : '')).join('')}</div>`;
    }
    const carried = this.carry[k] ? `<div class="grp carried-grp"><span class="grp-l">carried</span><div class="blocks">${[...Array(this.carry[k])].map((_, i) => this.blk(k, 'c' + i, 'carried' + (this.fresh === k ? ' pop' : ''), ', carried')).join('')}</div></div>` : '';
    return `${carried}<div class="grp"><span class="grp-l">top</span><div class="blocks">${[...Array(this.a[k])].map((_, i) => this.blk(k, 'a' + i, 'from-top')).join('')}</div></div>
      <div class="grp"><span class="grp-l">+ bottom</span><div class="blocks">${[...Array(this.b[k])].map((_, i) => this.blk(k, 'b' + i, 'from-bot')).join('')}</div></div>`;
  }
  mats() {
    const ks = [...Array(this.n).keys()].reverse();
    return `<div class="mats" style="--n:${this.n}">${ks.map(k => {
      const info = this.merged[k] ? `${k < this.k || this.done ? this.left[k] : this.phase === 'bundle' ? this.total[k] : this.left[k]} here${this.phase === 'bundle' && k === this.k ? ` · ${this.picked.size} picked` : ''}` : `${this.a[k]} + ${this.b[k]}${this.carry[k] ? ` + ${this.carry[k]} carried` : ''}`;
      return `<div class="mat c${k}${!this.done && k === this.k ? ' cur' : ''}"><div class="mat-h">${AW_TITLE[k]}<small>${info}</small></div>${this.column(k)}</div>`;
    }).join('')}</div>`;
  }
  written() {
    const ks = [...Array(this.n).keys()].reverse(), tl = String(this.top).length, bl = String(this.bot).length, cur = k => !this.done && k === this.k ? ' col-cur' : '';
    let h = `<div class="board" style="--cols:${this.n}" role="group" aria-label="Written addition">`;
    h += `<div></div>` + ks.map(k => `<div class="hcell c${k}${cur(k)}">${AW_TITLE[k]}</div>`).join('');
    h += `<div></div>` + ks.map(k => `<div class="cell aux c${k}${cur(k)}">${this.carry[k] ? `<span class="newnum">${this.carry[k]}</span>` : ''}</div>`).join('');
    h += `<div></div>` + ks.map(k => `<div class="cell c${k}${cur(k)}"><span class="dig">${k < tl ? this.a[k] : ''}</span></div>`).join('');
    h += `<div class="sign" aria-label="plus">+</div>` + ks.map(k => `<div class="cell c${k}${cur(k)}"><span class="dig">${k < bl ? this.b[k] : ''}</span></div>`).join('');
    h += `<div class="sign ans"></div>` + ks.map(k => {
      const active = !this.done && k === this.k && this.phase === 'count';
      return `<div class="cell ans c${k}${cur(k)}">${active ? `<input class="abox" id="${this.id}-ans" inputmode="numeric" maxlength="2" aria-label="How many ${AW_PLACE[k]}">` : `<span class="dig">${this.ans[k] ?? ''}</span>`}</div>`;
    }).join('');
    return h + `</div>`;
  }
  say(msg, kind = '', focusAnswer = false) {
    this.msg = msg; this.kind = kind; this.render();
    const inp = focusAnswer && document.getElementById(this.id + '-ans');
    if (inp) inp.focus({ preventScroll: true });
    else if (this.lastCol != null && document.activeElement === document.body) {
      const b = this.el.querySelector(`[data-col="${this.lastCol}"]:not(.picked)`) || this.el.querySelector(`[data-col="${this.k}"]`); if (b) b.focus({ preventScroll: true });
    }
  }
  render() {
    this.el.innerHTML = `<div class="ws"><div class="ws-blocks"><h4>Blocks</h4>${this.mats()}</div><div class="ws-written"><h4>Written</h4>${this.written()}</div></div>
    <div class="coach ${this.kind}" role="status" aria-live="polite">${AW_FACE}<div>${this.msg}
      <div class="coach-actions">${this.done ? `<button class="btn" data-aw-reset="${this.id}">Do it again</button>` : `${this.phase === 'count' ? `<button class="btn primary" data-aw-check="${this.id}">Check</button>` : ''}<button class="btn" data-aw-show="${this.id}">Show me</button>`}</div></div></div>`;
    this.fresh = -1;
  }
}
AddWorkspace.all = {};
AddWorkspace.mount = (el, top, bot, o) => { const w = new AddWorkspace(el, top, bot, o); AddWorkspace.all[w.id] = w; return w; };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-aw],[data-aw-check],[data-aw-show],[data-aw-reset]'); if (!b) return;
  const w = AddWorkspace.all[b.dataset.aw || b.dataset.awCheck || b.dataset.awShow || b.dataset.awReset]; if (!w) return;
  if (b.dataset.aw) w.tap(+b.dataset.col, b.dataset.i);
  else if (b.dataset.awCheck) { const inp = document.getElementById(w.id + '-ans'); if (inp && inp.value !== '') w.answer(+inp.value); }
  else if (b.dataset.awShow) w.showMe();
  else if (b.dataset.awReset) w.reset();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.id || !/^aw\d+-ans$/.test(e.target.id)) return;
  const w = AddWorkspace.all[e.target.id.replace(/-ans$/, '')]; if (w && e.target.value !== '') { e.preventDefault(); w.answer(+e.target.value); }
});
document.addEventListener('input', e => { if (e.target.id && /^aw\d+-ans$/.test(e.target.id)) e.target.value = e.target.value.replace(/\D/g, ''); });
