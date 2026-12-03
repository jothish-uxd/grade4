# Learning Hub

Illustrated practice quizzes for students in BC, organised by subject. It covers **Grade 4** for now, with room to add other grades later.

| Subject | Page | Status |
|---|---|---|
| Social Studies | [`social-studies/`](social-studies/) | Regions of Canada, one question at a time, two versions: **Full quiz** (21 questions, `#q5` links) and **Landforms only** (19 questions, `#landforms` or `#landforms-q5`) |
| Math | [`math/`](math/) | Topics menu, in Grade 4 teaching order: Numbers to 10 000 → Carrying → Regrouping → Story Problem Solver → Patterns → Multiplication & Division → Comparing Fractions → Decimals → Fractions and Decimals → Adding and Subtracting Decimals → Money → Telling Time → Perimeter. **Patterns** (`math/patterns/`): 22 lessons on pattern rules, tables, number lines and one-step equations. **Multiplication & Division** (`math/multiplication/`): 20 lessons on equal groups, arrays, fact strategies, remainders, and 2–3 digit × and ÷ by 1 digit. **Adding & Subtracting** (`math/add-subtract/`): interactive Story Problem Solver, 11 story problems plus "make my own". **Regrouping in Subtraction** (`math/regrouping/`): 12 steps with tappable base-ten blocks that trade 1 ten for 10 ones, mirrored by the written problem, plus endless practice. **Carrying in Addition** (`math/carrying/`): 12 steps where 10 blocks are bundled into 1 of the next place and carried left, mirrored by the written problem, plus endless practice. **Telling Time** (`math/time/`): analog clocks with draggable hands, digital clocks, a.m./p.m., the 24-hour clock, and set-the-clock and read-the-clock challenges. **Perimeter** (`math/perimeter/`): tap-the-sides walk, grid counting, adding sides, rectangle and regular-polygon shortcuts, regular vs. irregular polygons, polygon names, missing sides, a tap-the-squares shape builder and an endless perimeter challenge. **Money** (`math/money/`): Canadian coins and bills (simple drawings), counting money, making amounts in a tap-to-add tray, cash rounding to 5¢, making change by counting up and by subtracting, story problems, spend/save/give jars, a cashier game and a change quiz. **Decimals** (`math/decimals/`): tap-or-drag tenths bars and hundredths grids, place value, reading decimals, fractions as decimals, equal decimals, comparing, number lines, a shade-the-grid challenge and a mixed challenge. **Fractions and Decimals** (`math/fractions-decimals/`): a linked fraction ↔ decimal model (tenths, hundredths, halves, quarters, fifths), decimal → fraction, equivalent tenths and hundredths, a shared number line, money, comparing, a match-the-pairs game and a switch-it challenge. **Comparing Fractions** (`math/fractions/`): a two-fraction compare tool with aligned bars, same denominator, same numerator, benchmark ½, close to 0 or 1, equivalent fractions, number lines, ordering, and compare and order challenges. **Numbers to 10 000** (`math/numbers/`): a place-value builder with base-ten blocks, reading and writing numbers, expanded form, zero as a placeholder, comparing, ordering, number lines, rounding, a build-the-number challenge and a mixed challenge. **Adding and Subtracting Decimals** (`math/decimal-add-sub/`): a column solver (decimal points lined up, padded zeros in grey, right-to-left answer boxes, per-column hints and "Show me"), hundredths-grid models, carrying, regrouping, zeros, estimating, money stories, and column and story challenges |
| Science | [`science/`](science/) | Topics menu. **Matter** (`science/matter/`): 30 lessons shown one at a time (arrows, trackpad swipe, ← → keys, `#q5` links), each with an answer, pictures, a "Remember this!" box and a test question |
| Language Arts | [`language-arts/`](language-arts/) | Topics menu. **Parts of Speech** (`language-arts/parts-of-speech/`): 8 lessons with sentence-board questions, an endless sentence board with points, and a circle word sort (tap or drag), matching the English trail in the Roblox game. **Story Elements** (`language-arts/story-elements/`): two original stories with read-aloud, lessons on character, setting, plot, conflict and theme, a story map, literary devices, a device detective game and a plot mountain challenge. **French** (`language-arts/french/`): tap-to-hear vocabulary cards with sound guides (device French voice, fr-CA preferred), Canadian French words, phrases, a quiz per lesson, a listening game and a match game |

## Run it

It's a plain static site with no build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

It publishes to GitHub Pages through `.github/workflows/pages.yml` on every push to `main`. Under **Settings → Pages**, **Source** must be set to **GitHub Actions**.

## Structure

```
index.html              Home page and subject menu
assets/site.css         Shared fonts and the subject nav
assets/fonts/           Andika (body) and Fredoka (headings), bundled under the SIL OFL
social-studies/
  index.html            Regions of Canada quiz with a version picker: Full quiz (Q_FULL) or
                        Landforms only (LQ). Tap answers; worksheet view for printing
  mapdata.js            Pre-projected Canada map geometry
science/
  index.html            Science topics menu (add a card per topic)
  matter/index.html     Matter page: one-question-at-a-time carousel
  matter/lessons.js     Matter questions (the LESSONS array)
  matter/art.js         Watercolour-style SVG drawings for the lessons
  matter/images/        Lesson illustrations
math/
  index.html            Math topics menu
  math-art.js           Shared math drawing helpers (shapes, number cards, number lines, balance)
  patterns/             Patterns lessons (index.html, lessons.js, art.js)
  multiplication/       Multiplication & Division lessons (index.html, lessons.js, art.js)
  add-subtract/         Story Problem Solver: read → find numbers → add or subtract → set up place-value boxes →
                        solve column by column (carry / regroup, incl. across zeros) → answer sentence + check.
                        Problems live in the PROBLEMS array in index.html
  regrouping/           Regrouping in Subtraction: index.html (slides) + blocks.js (BlockWorkspace: tap to take
                        away, tap the next column to trade 1 for 10, chains across zeros, written view mirrors trades)
  carrying/             Carrying in Addition: index.html (slides) + addblocks.js (AddWorkspace: push a column
  time/                 Telling Time: makeClock (drag hands, arrow keys) and SLIDES in index.html
  perimeter/            Perimeter: gridSVG/boundary (grid shapes), polySVG (labelled polygons) and SLIDES in index.html
  money/                Money: art() coins and bills, makeTray, countUp and SLIDES in index.html
  decimals/             Decimals: gridSVG/barSVG/lineSVG, makeModel (tap or drag to shade) and SLIDES in index.html
  fractions-decimals/   Fractions and Decimals: makeLink, makeMatch, quizQ and SLIDES in index.html
  fractions/            Comparing Fractions: makeTool, explain(), makeOrder, pairFor and SLIDES in index.html
  numbers/              Numbers to 10 000: makeBuilder, words(), roundInfo, cmpExplain and SLIDES in index.html
  decimal-add-sub/      Adding and Subtracting Decimals: plan() (column steps), makeSolver, randProblem and SLIDES in index.html
                        together, tap 10 to bundle, the bundle moves left as the carry, written view shows the 1)
language-arts/
  index.html            Language Arts topics menu
  parts-of-speech/      Parts of Speech: SENTENCES (word|TAG) and SORT_WORDS banks in index.html
  story-elements/       Story Elements: STORIES, PLOTS and DEV_BANK in index.html
  french/               French: SETS vocabulary ([french, english, sound guide, picture]), speak(), games in index.html
assets/lesson.css       Shared styles for learn-then-test lesson pages (body.theme-math = blue)
assets/deck-nav.js      Shared one-question-at-a-time navigation (arrows, swipe, ← → keys, dots, #qN links)
assets/deck.css         Styles for that navigation (theme with --deck-accent, --deck-line, --deck-bg)
assets/lesson-deck.js   Learn-then-test lesson pages built on deck-nav.js
tools/build-map.mjs     Script that generated mapdata.js
```

To add a subject, create a folder (for example `math/index.html`), link `../assets/site.css`, copy the `<nav class="site-nav">` block, and change its "soon" entry to a link in every page's nav.

## Regenerating the map

`tools/build-map.mjs` projects [Natural Earth](https://www.naturalearthdata.com/) 1:50m data (public domain) with `d3-geo`. It expects `ne50.geojson` (admin-1 provinces), `ne_50m_admin_0.geojson`, `ne_50m_lakes.geojson` and `ne_50m_rivers_lake_centerlines.geojson` next to it, and writes `mapdata.json`. Wrap that output as `const D = …;` in `social-studies/mapdata.js`. The landform region borders are simplified for Grade 4.

## Curriculum

Social Studies follows [BC Curriculum, Social Studies 4](https://curriculum.gov.bc.ca/curriculum/social-studies/4/core) (*First Peoples and European Contact*), which covers Canada's landforms and natural resources.
