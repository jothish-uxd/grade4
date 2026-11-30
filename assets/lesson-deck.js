/* Shared one-question-at-a-time lesson carousel.
   A page defines LESSONS (and optionally window.LESSON_SUBJECT), includes the #deck markup, then loads this script. */
const L = 'ABCD', N = LESSONS.length;
const deck = document.getElementById('deck');
const state = {};            // lesson index -> {tries, done, firstTry}
let cur = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function slideHTML(x, i) {
  return `<div class="slide" id="s${i}" role="group" aria-roledescription="slide" aria-label="Question ${i + 1} of ${N}">
    <article class="lesson" aria-labelledby="h${i}">
      <div class="lhead"><span class="qbadge">Question ${i + 1} of ${N}</span><span class="ltag">${x.tag} · Grade 4 ${window.LESSON_SUBJECT || ''}</span></div>
      <h2 id="h${i}">${x.q}</h2>
      <section class="box answer-box"><h3>Answer:</h3>${x.answer}</section>
      ${x.examples}
      ${x.remember}
      <section class="test" aria-labelledby="t${i}">
        <span class="ttab">Test your knowledge!</span>
        <div class="tgrid">
          <div><p class="tq" id="t${i}">${x.test.q}</p>
            <ul class="choices" role="list">${x.test.choices.map((c, j) => `<li><button class="choice" data-l="${i}" data-c="${j}"><span class="l" aria-hidden="true">${L[j]}</span><span>${c}</span></button></li>`).join('')}</ul></div>
          <div class="tside">${x.test.art}<div class="feedback" id="f${i}" aria-live="polite"><p class="hint">Tap an answer to check it.</p></div></div>
        </div>
      </section>
      <div class="slide-nav">
        <button class="btn" data-go="${i - 1}" ${i === 0 ? 'disabled' : ''}>← Previous</button>
        <button class="btn go" data-go="${i + 1}" ${i === N - 1 ? 'disabled' : ''}>Next question →</button>
      </div>
    </article></div>`;
}

function render() {
  deck.innerHTML = LESSONS.map(slideHTML).join('');
  document.getElementById('dots').innerHTML = LESSONS.map((x, i) => `<li><button class="dot" data-go="${i}" aria-label="Question ${i + 1}: ${x.q.replace(/"/g, '&quot;')}"></button></li>`).join('');
  ro.disconnect(); deck.querySelectorAll('.slide').forEach(s => ro.observe(s));
  score();
}

function setCur(i, { updateHash = true } = {}) {
  cur = i;
  document.getElementById('counter').textContent = `Question ${i + 1} of ${N}`;
  document.getElementById('prev').disabled = i === 0;
  document.getElementById('next').disabled = i === N - 1;
  deck.querySelectorAll('.slide').forEach((s, k) => { s.inert = k !== i; });
  document.querySelectorAll('.dot').forEach((d, k) => { if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
  fitHeight();
  if (updateHash) try { history.replaceState(null, '', '#q' + (i + 1)); } catch (e) {}
}
function fitHeight() { const s = deck.children[cur]; if (s) deck.style.height = s.offsetHeight + 'px'; }
const ro = new ResizeObserver(() => fitHeight());

function go(i, smooth = true) {
  i = Math.max(0, Math.min(N - 1, i));
  // show the target slide's height before scrolling so nothing gets clipped
  setCur(i);
  deck.scrollTo({ left: i * deck.clientWidth, behavior: smooth && !reduced ? 'smooth' : 'auto' });
  const top = document.querySelector('.toolbar').getBoundingClientRect().top;
  if (top < 0 || deck.getBoundingClientRect().top < 0) document.querySelector('.toolbar').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

// keep the current slide in sync when the user swipes with the trackpad or touch
let scrollTimer;
deck.addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => { const i = Math.round(deck.scrollLeft / deck.clientWidth); if (i !== cur) setCur(i); }, 90);
}, { passive: true });
// inert slides can't be scrolled into view by the browser, so un-inert neighbours during a swipe
// trackpad: one two-finger swipe = one question. Ignore the swipe's coasting until it goes quiet.
let swipeAcc = 0, swipeLocked = false, quietTimer;
deck.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // vertical scrolling still scrolls the page
  e.preventDefault();
  clearTimeout(quietTimer);
  quietTimer = setTimeout(() => { swipeLocked = false; swipeAcc = 0; }, 220);
  if (swipeLocked) return;
  swipeAcc += e.deltaX;
  if (Math.abs(swipeAcc) > 40) { const dir = swipeAcc > 0 ? 1 : -1; swipeLocked = true; swipeAcc = 0; if (cur + dir >= 0 && cur + dir < N) go(cur + dir); }
}, { passive: false });
deck.addEventListener('touchstart', () => deck.querySelectorAll('.slide').forEach(s => s.inert = false), { passive: true });

function pick(i, j) {
  const x = LESSONS[i].test, s = state[i] || (state[i] = { tries: 0, done: false });
  if (s.done) return;
  s.tries++;
  const btn = deck.querySelector(`.choice[data-l="${i}"][data-c="${j}"]`), fb = document.getElementById('f' + i);
  if (j === x.a) {
    s.done = true; s.firstTry = s.tries === 1;
    btn.classList.add('right');
    deck.querySelectorAll(`.choice[data-l="${i}"]`).forEach(b => b.disabled = true);
    fb.innerHTML = `<div class="v ok"><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#2e7d4f"/><path d="M8,15 l5,5 l9,-10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>Correct!</div><p>${x.right}</p>`;
  } else {
    btn.classList.add('wrong'); btn.disabled = true;
    fb.innerHTML = `<div class="v no">Not quite.</div><p>${x.hints[j] || 'Try again!'}</p>`;
  }
  score();
}
function score() {
  const vals = Object.values(state), done = vals.filter(s => s.done).length, first = vals.filter(s => s.done && s.firstTry).length;
  document.getElementById('score').innerHTML = `${done} of ${N} done · <span>${first} right on the first try</span>`;
  document.querySelectorAll('.dot').forEach((d, k) => { const s = state[k]; d.classList.toggle('done', !!(s && s.done && !s.firstTry)); d.classList.toggle('first', !!(s && s.done && s.firstTry)); });
}

document.addEventListener('click', e => {
  const c = e.target.closest('.choice'); if (c && !c.disabled) { pick(+c.dataset.l, +c.dataset.c); return; }
  const g = e.target.closest('[data-go]'); if (g && !g.disabled) { go(+g.dataset.go); return; }
});
document.getElementById('prev').onclick = () => go(cur - 1);
document.getElementById('next').onclick = () => go(cur + 1);
document.addEventListener('keydown', e => {
  if (e.altKey || e.metaKey || e.ctrlKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
});
window.addEventListener('resize', () => { deck.scrollTo({ left: cur * deck.clientWidth }); fitHeight(); });
window.addEventListener('hashchange', () => { const m = location.hash.match(/^#q(\d+)$/); if (m && +m[1] - 1 !== cur) go(+m[1] - 1); });
document.getElementById('reset').onclick = () => { for (const k in state) delete state[k]; render(); go(0, false); };

render();
const m = location.hash.match(/^#q(\d+)$/);
const start = m ? Math.max(0, Math.min(N - 1, +m[1] - 1)) : 0;
requestAnimationFrame(() => { deck.scrollTo({ left: start * deck.clientWidth }); setCur(start, { updateHash: !!m }); });
