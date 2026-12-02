/* Shared navigation for one-question-at-a-time decks.
   Handles side arrows, Previous/Next buttons ([data-go]), progress dots, two-finger trackpad swipes,
   touch swipes, ← → keys and deep links. Pages build the slides; this only moves between them.

   const nav = DeckNav({
     deck, toolbar, counter, dots, prev, next,   // elements
     dotLabel: i => 'Question 1: …',              // accessible name for each dot
     hashFor: i => '#q' + (i + 1),                // link for slide i
     paused: () => false,                         // true while every slide is shown at once (e.g. worksheet view)
   });
   nav.rebuild(start)   // after the slides are (re)rendered
   nav.go(i)            // move to slide i
   nav.setStatus(i, 'first' | 'done' | 'miss' | null)   // colour a dot
*/
function DeckNav(o) {
  const deck = o.deck, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paused = () => !!(o.paused && o.paused());
  const api = { cur: 0 };
  const count = () => deck.children.length;

  function fit() { if (paused()) { deck.style.height = ''; return; } const s = deck.children[api.cur]; if (s) deck.style.height = s.offsetHeight + 'px'; }
  const ro = new ResizeObserver(fit);

  function setCur(i, { updateHash = true } = {}) {
    const n = count();
    api.cur = i;
    o.counter.textContent = `Question ${i + 1} of ${n}`;
    o.prev.disabled = i === 0;
    o.next.disabled = i === n - 1;
    [...deck.children].forEach((s, k) => { s.inert = !paused() && k !== i; });
    o.dots.querySelectorAll('.dot').forEach((d, k) => { if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
    fit();
    if (updateHash && o.hashFor) try { history.replaceState(null, '', o.hashFor(i)); } catch (e) {}
  }

  api.go = (i, smooth = true) => {
    if (paused()) return;
    i = Math.max(0, Math.min(count() - 1, i));
    setCur(i);
    // ignore scroll-position syncing until this move has finished
    moving = true; clearTimeout(movingTimer); movingTimer = setTimeout(() => { moving = false; }, 700);
    // bring the top of the slide into view first (just under the sticky toolbar), without scrolling the deck itself
    const tb = o.toolbar ? o.toolbar.getBoundingClientRect().height : 0, top = deck.getBoundingClientRect().top;
    if (top < tb) window.scrollTo({ top: window.scrollY + top - tb - 8, behavior: 'auto' });
    deck.scrollTo({ left: i * deck.clientWidth, behavior: smooth && !reduced ? 'smooth' : 'auto' });
  };
  let moving = false, movingTimer;

  api.rebuild = (start = 0, { updateHash = false } = {}) => {
    ro.disconnect(); [...deck.children].forEach(s => ro.observe(s));
    o.dots.innerHTML = [...deck.children].map((_, i) => `<li><button class="dot" data-go="${i}" aria-label="${(o.dotLabel ? o.dotLabel(i) : `Question ${i + 1}`).replace(/"/g, '&quot;')}"></button></li>`).join('');
    start = Math.max(0, Math.min(count() - 1, start));
    requestAnimationFrame(() => { deck.scrollTo({ left: start * deck.clientWidth }); setCur(start, { updateHash }); });
  };

  api.setStatus = (i, cls) => {
    const d = o.dots.querySelectorAll('.dot')[i]; if (!d) return;
    d.classList.remove('first', 'done', 'miss'); if (cls) d.classList.add(cls);
  };
  // re-fit after content changes; never scrolls the page or touches the link (a tap mid-slide must not jump to the top)
  api.refresh = () => { if (paused()) { [...deck.children].forEach(s => s.inert = false); deck.style.height = ''; } else { setCur(api.cur, { updateHash: false }); deck.scrollTo({ left: api.cur * deck.clientWidth }); } };

  /* keep in sync after a touch swipe (scroll-snap) */
  let scrollTimer;
  deck.addEventListener('scroll', () => {
    if (paused()) return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => { if (moving) return; const i = Math.round(deck.scrollLeft / deck.clientWidth); if (i !== api.cur) setCur(i); }, 90);
  }, { passive: true });
  deck.addEventListener('touchstart', () => { if (!paused()) [...deck.children].forEach(s => s.inert = false); }, { passive: true });

  /* trackpad: one two-finger swipe = one question; ignore the swipe's coasting until it goes quiet */
  let swipeAcc = 0, swipeLocked = false, quietTimer;
  deck.addEventListener('wheel', e => {
    if (paused() || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // vertical scrolling still scrolls the page
    e.preventDefault();
    clearTimeout(quietTimer);
    quietTimer = setTimeout(() => { swipeLocked = false; swipeAcc = 0; }, 220);
    if (swipeLocked) return;
    swipeAcc += e.deltaX;
    if (Math.abs(swipeAcc) > 40) { const dir = swipeAcc > 0 ? 1 : -1; swipeLocked = true; swipeAcc = 0; const t = api.cur + dir; if (t >= 0 && t < count()) api.go(t); }
  }, { passive: false });

  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g && !g.disabled) api.go(+g.dataset.go); });
  o.prev.addEventListener('click', () => api.go(api.cur - 1));
  o.next.addEventListener('click', () => api.go(api.cur + 1));
  document.addEventListener('keydown', e => {
    if (paused() || e.altKey || e.metaKey || e.ctrlKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); api.go(api.cur + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); api.go(api.cur - 1); }
  });
  window.addEventListener('resize', () => { if (!paused()) { deck.scrollTo({ left: api.cur * deck.clientWidth }); fit(); } });
  // the deck's width can change without a window resize (e.g. a scrollbar appears), so re-align when it does
  let lastW = deck.clientWidth;
  new ResizeObserver(() => { const w = deck.clientWidth; if (w !== lastW && !paused()) { lastW = w; deck.scrollTo({ left: api.cur * w }); } else lastW = w; }).observe(deck);
  return api;
}
