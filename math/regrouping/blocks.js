/* Base-ten block workspace for subtraction with regrouping.
   new BlockWorkspace(el, top, bottom, { story, onDone })
   The student works one column at a time, starting with the ones:
     1. tap blocks to take away the bottom number's digit,
     2. if there aren't enough, tap a block in the next column to trade it for 10 (chains across zeros),
     3. count what's left and type it.
   The written subtraction beside the blocks shows every trade: the old digit is crossed out and the new number appears above it. */
const BW_PLACE = ['ones', 'tens', 'hundreds', 'thousands'];
const BW_ONE = ['one', 'ten', 'hundred', 'thousand'];
const BW_TITLE = ['Ones', 'Tens', 'Hundreds', 'Thousands'];
const bwDigits = n => String(n).split('').reverse().map(Number);
const BW_FACE = `<svg class="face" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#f4c04e"/><circle cx="15" cy="19" r="2.6" fill="#1f2a37"/><circle cx="29" cy="19" r="2.6" fill="#1f2a37"/><path d="M14,27 q8,7 16,0" stroke="#1f2a37" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
let bwUid = 0;

class BlockWorkspace {
  constructor(el, top, bot, o = {}) {
    this.el = el; this.top = top; this.bot = bot; this.o = o; this.id = 'bw' + (++bwUid);
    this.reset();
  }
  reset() {
    const td = bwDigits(this.top), bd = bwDigits(this.bot);
    this.n = td.length;
    this.orig = td.slice();
    this.cnt = td.slice();                         // blocks currently in each column
    this.need = [...Array(this.n)].map((_, k) => bd[k] || 0);
    this.gone = [...Array(this.n)].map(() => new Set());   // indexes of blocks taken away
    this.fresh = [...Array(this.n)].map(() => new Set());  // blocks that just arrived from a trade (animate)
    this.aux = [];                                  // new numbers written above after trades
    this.ans = [];
    this.k = 0; this.phase = 'take'; this.done = false; this.wrong = 0;
    this.result = this.top - this.bot;
    this.startColumn();
  }
  /* ---------- logic ---------- */
  left(k) { return this.cnt[k] - this.gone[k].size; }
  startColumn(prefix = '') {
    const k = this.k;
    if (k >= this.n) return this.finish();
    // nothing to write in a leading column that ends up empty
    if (k >= String(this.result).length && this.cnt[k] - this.need[k] === 0 && this.need[k] === 0) { this.k++; return this.startColumn(prefix); }
    const need = this.need[k], have = this.cnt[k];
    if (need === 0) { this.phase = 'count'; return this.say(`${prefix}<p><b>${BW_TITLE[k]}:</b> take away 0 ${BW_ONE[k]}s, so nothing changes. How many ${BW_PLACE[k]} are left?</p>`, '', true); }
    this.phase = 'take';
    if (have < need) return this.say(`${prefix}<p><b>${BW_TITLE[k]}:</b> we need to take away <b>${need}</b> ${need === 1 ? BW_ONE[k] : BW_PLACE[k]}, but there ${have === 1 ? 'is' : 'are'} only <b>${have}</b>.</p><p>Not enough! <b>Trade</b> 1 ${BW_ONE[k + 1]} for 10 ${BW_PLACE[k]}: tap a block in the <b>${BW_PLACE[k + 1]}</b>.${this.cnt[k + 1] === 0 ? ` (There are no ${BW_PLACE[k + 1]}, so you'll need to start further left.)` : ''}</p>`);
    return this.say(`${prefix}<p><b>${BW_TITLE[k]}:</b> take away <b>${need}</b> ${need === 1 ? BW_ONE[k] : BW_PLACE[k]}. Tap ${need === 1 ? 'one block' : need + ' blocks'} in the ${BW_PLACE[k]} to take ${need === 1 ? 'it' : 'them'} away.</p><p>There ${have === 1 ? 'is' : 'are'} ${have}, which is enough, so no trade is needed.</p>`);
  }
  tap(col) {
    if (this.done) return;
    this.lastCol = col;
    const k = this.k;
    if (col < k) return this.say(`<p>The ${BW_PLACE[col]} are finished. Now we're working on the <b>${BW_PLACE[k]}</b>.</p>`);
    if (col === k) {
      if (this.phase === 'count') return this.say(`<p>Now count the ${BW_PLACE[k]} that are left and type the number in the answer box.</p>`, '', true);
      if (this.cnt[k] < this.need[k]) return this.say(`<p>There aren't enough ${BW_PLACE[k]} to take away ${this.need[k]}. First <b>trade</b>: tap a block in the <b>${BW_PLACE[k + 1]}</b>.</p>`, 'no');
      if (this.gone[k].size >= this.need[k]) return;
      // take away the last block that's still there
      for (let i = this.cnt[k] - 1; i >= 0; i--) if (!this.gone[k].has(i)) { this.gone[k].add(i); break; }
      if (this.gone[k].size === this.need[k]) { this.phase = 'count'; return this.say(`<p>You took away ${this.need[k]}. ✓</p><p>How many ${BW_PLACE[k]} are left? Count the blocks without an ✕ and type the number.</p>`, 'ok', true); }
      return this.say(`<p>Took away ${this.gone[k].size} of ${this.need[k]}. Keep tapping!</p>`);
    }
    // tapped a column to the left: this is a trade
    if (this.phase === 'count' || this.cnt[k] >= this.need[k]) return this.say(`<p>You have enough ${BW_PLACE[k]} already, so you <b>don't need to trade</b>. Only trade when there aren't enough to take away.</p>`, 'no');
    // find which column is allowed to trade: the nearest column to the left that has blocks
    let j = k + 1; while (j < this.n && this.cnt[j] === 0) j++;
    if (col !== j) {
      if (col > j) return this.say(`<p>Trade from the closest column that has blocks: the <b>${BW_PLACE[j]}</b>.</p>`, 'no');
      return;
    }
    this.trade(col);
  }
  trade(col) {
    this.cnt[col]--; this.cnt[col - 1] += 10;
    this.aux[col] = this.cnt[col]; this.aux[col - 1] = this.cnt[col - 1];
    this.fresh = this.fresh.map(() => new Set()); for (let i = this.cnt[col - 1] - 10; i < this.cnt[col - 1]; i++) this.fresh[col - 1].add(i);
    const k = this.k, total = this.cnt.map((c, i) => `${c} ${c === 1 ? BW_ONE[i] : BW_PLACE[i]}`).reverse().join(', ');
    const same = `<p>That's ${total}: still <b>${this.top}</b>, just traded around!</p>`;
    if (col - 1 > k) return this.say(`<p>You traded 1 ${BW_ONE[col]} for <b>10 ${BW_PLACE[col - 1]}</b>. ✓</p>${same}<p>The ${BW_PLACE[k]} still need more. Now trade 1 of those ${BW_PLACE[col - 1]}: tap a block in the <b>${BW_PLACE[col - 1]}</b>.</p>`, 'ok');
    this.say(`<p>You traded 1 ${BW_ONE[col]} for <b>10 ${BW_PLACE[k]}</b>. ✓ Look at the written problem: the ${this.orig[col]} is crossed out and the new numbers are written on top.</p>${same}<p>Now there are <b>${this.cnt[k]}</b> ${BW_PLACE[k]}. Tap ${this.need[k]} of them to take them away.</p>`, 'ok');
  }
  answer(v) {
    const k = this.k, want = this.left(k);
    if (v === want) {
      this.ans[k] = v; this.k++; this.wrong = 0;
      const msg = `<p>Yes, ${want} ${want === 1 ? BW_ONE[k] : BW_PLACE[k]} left. ✓</p>`;
      if (this.k >= this.n || this.allDoneFrom(this.k)) return this.finish(msg);
      return this.startColumn(msg);
    }
    this.wrong++;
    this.say(`<p>Count again: how many ${BW_PLACE[k]} <b>don't</b> have an ✕? ${this.wrong >= 2 ? 'Tap <b>Show me</b> if you need help.' : ''}</p>`, 'no', true);
  }
  allDoneFrom(k) { for (let i = k; i < this.n; i++) if (this.cnt[i] - this.need[i] !== 0 || i < String(this.result).length) return false; return true; }
  showMe() {
    const k = this.k; if (this.done) return;
    if (this.phase === 'count') return this.answer(this.left(k));
    if (this.cnt[k] < this.need[k]) { let j = k + 1; while (this.cnt[j] === 0) j++; return this.trade(j); }
    while (this.gone[k].size < this.need[k]) this.tap(k);
  }
  finish(prefix = '') {
    this.done = true; this.phase = 'done';
    this.say(`${prefix}<p class="big-ans">${this.top} − ${this.bot} = ${this.result}</p>${this.o.story ? `<p>${this.o.story(this.result)}</p>` : ''}<p>Check: ${this.result} + ${this.bot} = ${this.result + this.bot} ✓</p>`, 'ok');
    this.o.onDone && this.o.onDone(this.result);
  }
  /* ---------- drawing ---------- */
  block(k, i) {
    const kind = ['cube', 'rod', 'flat', 'flat'][k], g = this.gone[k].has(i), f = this.fresh[k].has(i);
    const label = `${BW_ONE[k]} block${g ? ', taken away' : ''}`;
    return `<button class="blk ${kind}${g ? ' gone' : ''}${f ? ' pop' : ''}" data-bw="${this.id}" data-col="${k}" aria-label="${label}" ${g ? 'disabled' : ''}></button>`;
  }
  mats() {
    const ks = [...Array(this.n).keys()].reverse();
    return `<div class="mats" style="--n:${this.n}">${ks.map(k => `<div class="mat c${k}${!this.done && k === this.k ? ' cur' : ''}"><div class="mat-h">${BW_TITLE[k]}<small>${this.left(k)} left${this.gone[k].size ? ` · ${this.gone[k].size} taken` : ''}</small></div><div class="blocks">${[...Array(this.cnt[k]).keys()].map(i => this.block(k, i)).join('')}</div></div>`).join('')}</div>`;
  }
  written() {
    const ks = [...Array(this.n).keys()].reverse(), bd = bwDigits(this.bot), cur = k => !this.done && k === this.k ? ' col-cur' : '';
    let h = `<div class="board" style="--cols:${this.n}" role="group" aria-label="Written subtraction">`;
    h += `<div></div>` + ks.map(k => `<div class="hcell c${k}${cur(k)}">${BW_TITLE[k]}</div>`).join('');
    h += `<div></div>` + ks.map(k => `<div class="cell aux c${k}${cur(k)}">${this.aux[k] != null ? `<span class="newnum">${this.aux[k]}</span>` : ''}</div>`).join('');
    h += `<div></div>` + ks.map(k => `<div class="cell c${k}${cur(k)}"><span class="dig${this.aux[k] != null ? ' struck' : ''}">${this.orig[k]}</span></div>`).join('');
    h += `<div class="sign" aria-label="minus">−</div>` + ks.map(k => `<div class="cell c${k}${cur(k)}"><span class="dig">${k < bd.length ? bd[k] : ''}</span></div>`).join('');
    h += `<div class="sign ans"></div>` + ks.map(k => {
      const active = !this.done && k === this.k && this.phase === 'count';
      return `<div class="cell ans c${k}${cur(k)}">${active ? `<input class="abox" id="${this.id}-ans" inputmode="numeric" maxlength="2" aria-label="How many ${BW_PLACE[k]} are left">` : `<span class="dig">${this.ans[k] ?? ''}</span>`}</div>`;
    }).join('');
    return h + `</div>`;
  }
  say(msg, kind = '', focusAnswer = false) {
    this.msg = msg; this.kind = kind; this.render();
    const inp = focusAnswer && document.getElementById(this.id + '-ans');
    if (inp) inp.focus({ preventScroll: true });
    else if (this.lastCol != null && this.el.contains(document.activeElement) === false && document.activeElement === document.body) {
      const b = this.el.querySelector(`[data-col="${this.lastCol}"]:not([disabled])`) || this.el.querySelector(`[data-col="${this.k}"]:not([disabled])`);
      if (b) b.focus({ preventScroll: true });
    }
  }
  render() {
    this.el.innerHTML = `<div class="ws">
      <div class="ws-blocks"><h4>Blocks</h4>${this.mats()}</div>
      <div class="ws-written"><h4>Written</h4>${this.written()}</div>
    </div>
    <div class="coach ${this.kind}" role="status" aria-live="polite">${BW_FACE}<div>${this.msg}
      <div class="coach-actions">${this.done ? `<button class="btn" data-bw-reset="${this.id}">Do it again</button>` : `${this.phase === 'count' ? `<button class="btn primary" data-bw-check="${this.id}">Check</button>` : ''}<button class="btn" data-bw-show="${this.id}">Show me</button>`}</div></div></div>`;
    this.fresh = this.fresh.map(() => new Set());
  }
}
BlockWorkspace.all = {};
BlockWorkspace.mount = (el, top, bot, o) => { const w = new BlockWorkspace(el, top, bot, o); BlockWorkspace.all[w.id] = w; return w; };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-bw],[data-bw-check],[data-bw-show],[data-bw-reset]'); if (!b) return;
  const w = BlockWorkspace.all[b.dataset.bw || b.dataset.bwCheck || b.dataset.bwShow || b.dataset.bwReset]; if (!w) return;
  if (b.dataset.bw) w.tap(+b.dataset.col);
  else if (b.dataset.bwCheck) { const inp = document.getElementById(w.id + '-ans'); if (inp && inp.value !== '') w.answer(+inp.value); }
  else if (b.dataset.bwShow) w.showMe();
  else if (b.dataset.bwReset) w.reset();
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.id || !e.target.id.endsWith('-ans')) return;
  const w = BlockWorkspace.all[e.target.id.replace(/-ans$/, '')]; if (w && e.target.value !== '') { e.preventDefault(); w.answer(+e.target.value); }
});
document.addEventListener('input', e => { if (e.target.id && e.target.id.endsWith('-ans')) e.target.value = e.target.value.replace(/\D/g, ''); });
