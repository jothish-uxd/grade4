/* Shared one-question-at-a-time lesson page (learn, then test).
   A page defines LESSONS (and optionally window.LESSON_SUBJECT), includes the #deck markup, loads deck-nav.js, then this script. */
const L = 'ABCD', N = LESSONS.length;
const deck = document.getElementById('deck');
const state = {};            // lesson index -> {tries, done, firstTry}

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

const nav = DeckNav({
  deck, toolbar: document.querySelector('.toolbar'), counter: document.getElementById('counter'), dots: document.getElementById('dots'),
  prev: document.getElementById('prev'), next: document.getElementById('next'),
  dotLabel: i => `Question ${i + 1}: ${LESSONS[i].q}`, hashFor: i => '#q' + (i + 1),
});
const go = (i, smooth) => nav.go(i, smooth);   // handy for testing in the console

function render(start = 0, opts) {
  deck.innerHTML = LESSONS.map(slideHTML).join('');
  nav.rebuild(start, opts);
  score();
}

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
  LESSONS.forEach((_, k) => { const s = state[k]; nav.setStatus(k, s && s.done ? (s.firstTry ? 'first' : 'done') : null); });
}

document.addEventListener('click', e => { const c = e.target.closest('.choice'); if (c && !c.disabled) pick(+c.dataset.l, +c.dataset.c); });
window.addEventListener('hashchange', () => { const m = location.hash.match(/^#q(\d+)$/); if (m && +m[1] - 1 !== nav.cur) nav.go(+m[1] - 1); });
document.getElementById('reset').onclick = () => { for (const k in state) delete state[k]; render(0, { updateHash: true }); };

const m0 = location.hash.match(/^#q(\d+)$/);
render(m0 ? +m0[1] - 1 : 0, { updateHash: !!m0 });
