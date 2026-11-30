/* Patterns lessons. Each lesson: tag, q, answer, examples, remember, test {q, choices, a, art, right, hints}.
   Add a question by adding an object to LESSONS. */
const TAG = { basics: 'Pattern basics', grow: 'Increasing and decreasing', rules: 'Pattern rules', tables: 'Tables and charts', eq: 'Equations', review: 'Review' };
const ans = (big, more = '') => `<p class="big">${big}</p>${more}`;
const pic = (title, art, cap = '') => `<section class="examples"><h3>${title}</h3><figure class="pic">${art}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure></section>`;
const remember = (note, words = []) => `<section class="box remember"><h3>Remember this!</h3><p class="rnote">${note}</p>${words.length ? `<ul class="vocab">${words.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}</section>`;
/* a two-column table; column headings sit above their values */
const table = (h1, h2, rows, o = {}) => `<table class="ptable"><thead><tr><th scope="col">${h1}</th><th scope="col">${h2}</th></tr></thead><tbody>${rows.map(([a, b]) => `<tr${o.hl === a ? ' class="hl"' : ''}><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`;
const picTable = (title, art, tbl, cap = '') => `<section class="examples"><h3>${title}</h3><div class="pic-table"><figure class="pic">${art}</figure>${tbl}</div>${cap ? `<p class="cap">${cap}</p>` : ''}</section>`;

const LESSONS = [
  /* 1 */ {
    tag: TAG.basics, q: `What is a pattern?`,
    answer: ans(`A <mark>pattern</mark> is something that repeats or changes in a way you can <mark>predict</mark>.`, `<p>Every pattern follows a <b>rule</b>. Once you figure out the rule, you can tell what comes next. Patterns can be made with shapes, colours, numbers, sounds and movements. You can even find them in nature, like the stripes on a bee!</p>`),
    examples: pic(`A shape pattern`, ART.q1a, `Red circle, blue triangle, red circle, blue triangle… The rule keeps going.`),
    remember: remember(`If you can <b>predict</b> what comes next, it's a pattern.`, ['Pattern', 'Rule', 'Predict']),
    test: { q: `What comes next in this pattern?`, choices: ['Red circle', 'Blue triangle', 'Green square', 'Yellow star'], a: 1, art: ART.q1,
      right: `A blue triangle comes next. The pattern goes circle, triangle, circle, triangle…`,
      hints: { 0: `Look at what comes right after each red circle. Try again!`, 2: `There are no green squares in this pattern. Try again!`, 3: `There are no yellow stars in this pattern. Try again!` } }
  },
  /* 2 */ {
    tag: TAG.basics, q: `What is the core of a repeating pattern?`,
    answer: ans(`In a <mark>repeating pattern</mark>, the same group of items repeats again and again. That group is called the <mark>core</mark>.`, `<p>To find the core, look for the place where the pattern starts over. In the pattern star, heart, heart, star, heart, heart…, the core is <b>star, heart, heart</b>.</p>`),
    examples: pic(`Finding the core`, ART.q2, `Each dashed box is one copy of the core.`),
    remember: remember(`The <b>core</b> is the smallest part that repeats. Cover up the rest and see if the core alone can build the whole pattern.`, ['Repeating pattern', 'Core']),
    test: { q: `What is the core of this pattern?`, choices: ['Red circle, blue square', 'Red circle, blue square, blue square', 'Blue square, blue square', 'Red circle'], a: 1, art: ART.q2t,
      right: `The core is red circle, blue square, blue square. Then it starts over with another red circle.`,
      hints: { 0: `Count the blue squares between the red circles. There are two! Try again!`, 2: `The core needs the red circle too. Try again!`, 3: `If the core were just a red circle, every shape would be a red circle. Try again!` } }
  },
  /* 3 */ {
    tag: TAG.grow, q: `What is an increasing pattern?`,
    answer: ans(`In an <mark>increasing pattern</mark>, the numbers (or shapes) get <mark>bigger</mark> each time, usually by the same amount.`, `<p>In 2, 4, 6, 8, 10, each number is 2 more than the one before it. To find how much a pattern grows, subtract one number from the next: 4 − 2 = 2.</p>`),
    examples: pic(`Going up by 2`, ART.q3),
    remember: remember(`<b>Increasing</b> means going up. Find the change by subtracting each number from the next one.`, ['Increasing pattern', 'Increase']),
    test: { q: `What number comes next?`, choices: ['21', '25', '30', '40'], a: 1, art: ART.q3t,
      right: `25! The pattern goes up by 5 each time: 20 + 5 = 25.`,
      hints: { 0: `How much bigger is 10 than 5? Add that to 20. Try again!`, 2: `That's adding 10. The pattern adds a smaller number each time. Try again!`, 3: `That's doubling 20. This pattern adds the same number each time. Try again!` } }
  },
  /* 4 */ {
    tag: TAG.grow, q: `What is a decreasing pattern?`,
    answer: ans(`In a <mark>decreasing pattern</mark>, the numbers (or shapes) get <mark>smaller</mark> each time, usually by the same amount.`, `<p>In 30, 27, 24, 21, 18, each number is 3 less than the one before it. A countdown is a decreasing pattern: 10, 9, 8, 7…</p>`),
    examples: pic(`Going down by 3`, ART.q4),
    remember: remember(`<b>Decreasing</b> means going down. Subtract to find how much smaller each number gets.`, ['Decreasing pattern', 'Decrease']),
    test: { q: `What number comes next?`, choices: ['15', '20', '24', '30'], a: 1, art: ART.q4t,
      right: `20! The pattern goes down by 5 each time: 25 − 5 = 20.`,
      hints: { 0: `That's going down by 10. Check how much the numbers drop each time. Try again!`, 2: `That's only 1 less than 25. Try again!`, 3: `30 is bigger than 25, but this pattern is going down. Try again!` } }
  },
  /* 5 */ {
    tag: TAG.rules, q: `What is a pattern rule?`,
    answer: ans(`A <mark>pattern rule</mark> tells you the <mark>starting number</mark> and <mark>how the pattern changes</mark> each time.`, `<p>For 3, 7, 11, 15, 19 the rule is: <b>Start at 3. Add 4 each time.</b> A good rule lets someone else make the exact same pattern without seeing it.</p>`),
    examples: pic(`Start at 3, add 4 each time`, ART.q5),
    remember: remember(`A full pattern rule has two parts: <b>where it starts</b> and <b>what you do each time</b>.`, ['Pattern rule', 'Start', 'Add', 'Subtract']),
    test: { q: `Which rule matches this pattern?`, choices: ['Start at 6. Add 3 each time.', 'Start at 3. Add 6 each time.', 'Start at 6. Add 6 each time.', 'Start at 18. Subtract 3 each time.'], a: 0, art: ART.q5t,
      right: `Start at 6, and add 3 each time: 6, 9, 12, 15, 18.`,
      hints: { 1: `The pattern starts with 6, not 3. Try again!`, 2: `6 + 6 = 12, but the next number is 9. Try again!`, 3: `This pattern goes up, starting at 6. Try again!` } }
  },
  /* 6 */ {
    tag: TAG.rules, q: `How do you write a rule for a decreasing pattern?`,
    answer: ans(`Tell where it <mark>starts</mark>, then how much to <mark>subtract</mark> each time.`, `<p>For 50, 45, 40, 35, 30 the rule is: <b>Start at 50. Subtract 5 each time.</b></p>`),
    examples: pic(`Start at 50, subtract 5 each time`, ART.q6),
    remember: remember(`Increasing rules usually <b>add</b>. Decreasing rules usually <b>subtract</b>.`, ['Subtract', 'Decreasing']),
    test: { q: `Which rule matches this pattern?`, choices: ['Start at 100. Add 10 each time.', 'Start at 60. Add 10 each time.', 'Start at 100. Subtract 10 each time.', 'Start at 100. Subtract 5 each time.'], a: 2, art: ART.q6t,
      right: `Start at 100, and subtract 10 each time: 100, 90, 80, 70, 60.`,
      hints: { 0: `The numbers are getting smaller, so you don't add. Try again!`, 1: `The pattern starts at 100, not 60. Try again!`, 3: `100 − 5 = 95, but the next number is 90. Try again!` } }
  },
  /* 7 */ {
    tag: TAG.grow, q: `How can a picture pattern grow?`,
    answer: ans(`In a <mark>growing picture pattern</mark>, each step adds the same number of pieces.`, `<p>Look at these L shapes. Step 1 has 1 tile, step 2 has 3, step 3 has 5 and step 4 has 7. Each step adds <b>2 tiles</b>: one on top (purple) and one at the end (yellow).</p>`),
    examples: pic(`Growing L shapes`, ART.q7),
    remember: remember(`Count the pieces in each step and write the numbers down. That turns the picture into a number pattern: 1, 3, 5, 7…`, ['Step', 'Growing pattern']),
    test: { q: `How many tiles will step 5 have?`, choices: ['8', '9', '10', '11'], a: 1, art: ART.q7t,
      right: `9 tiles! The pattern adds 2 each step: 1, 3, 5, 7, 9.`,
      hints: { 0: `Step 4 has 7 tiles. Each step adds 2, not 1. Try again!`, 2: `Count the tiles in step 4 again, then add 2. Try again!`, 3: `That's adding 4. Each step only adds 2 tiles. Try again!` } }
  },
  /* 8 */ {
    tag: TAG.tables, q: `How can a table help us see a pattern?`,
    answer: ans(`A <mark>table</mark> lines up each step with its number, so the change is easy to see.`, `<p>Each step adds one more triangle, and each triangle uses 3 toothpicks. The table shows the toothpicks go up by <b>3</b> each step.</p>`),
    examples: picTable(`Toothpick triangles`, ART.q8, table('Step', 'Toothpicks', [[1, 3], [2, 6], [3, 9], [4, 12]])),
    remember: remember(`Read down the right-hand column to find the rule: 3, 6, 9, 12 means <b>add 3 each time</b>.`, ['Table', 'Column', 'Step']),
    test: { q: `If the pattern keeps going, how many toothpicks are in step 5?`, choices: ['13', '14', '15', '16'], a: 2, art: ART.q8,
      right: `15 toothpicks. 12 + 3 = 15.`,
      hints: { 0: `Each step adds 3 toothpicks, not 1. Try again!`, 1: `Each step adds 3. What's 12 + 3? Try again!`, 3: `That's adding 4. Look at the table again. Try again!` } }
  },
  /* 9 */ {
    tag: TAG.tables, q: `How does a table show a decreasing pattern?`,
    answer: ans(`In a decreasing pattern, the numbers in the table <mark>go down</mark> by the same amount each row.`, `<p>A family eats 2 cookies from the jar every day. The table shows 12, 10, 8, 6. The rule is <b>start at 12, subtract 2 each day</b>.</p>`),
    examples: picTable(`Cookies left in the jar`, ART.q9, table('Day', 'Cookies left', [[1, 12], [2, 10], [3, 8], [4, 6]])),
    remember: remember(`A table can show patterns about <b>time</b>, like days or weeks. Each row is one step.`, ['Table', 'Row', 'Decreasing']),
    test: { q: `If the pattern keeps going, how many cookies are left on day 5?`, choices: ['2', '4', '5', '6'], a: 1, art: ART.q9,
      right: `4 cookies. 6 − 2 = 4.`,
      hints: { 0: `That's subtracting 4. They eat 2 each day. Try again!`, 2: `They eat 2 cookies each day, not 1. Try again!`, 3: `6 is how many were left on day 4. What about day 5? Try again!` } }
  },
  /* 10 */ {
    tag: TAG.grow, q: `How can a number line show a pattern?`,
    answer: ans(`On a <mark>number line</mark>, a pattern looks like <mark>equal hops</mark>.`, `<p>Start at 0 and hop by 3: you land on 0, 3, 6, 9, 12, 15. Every hop is the same size, so the pattern is <b>add 3</b>.</p>`),
    examples: pic(`Hops of 3`, ART.q10),
    remember: remember(`Equal hops forward = an increasing pattern. Equal hops backward = a decreasing pattern.`, ['Number line', 'Skip counting']),
    test: { q: `Starting at 2, a frog hops 4 each time. Where does it land next?`, choices: ['16', '17', '18', '20'], a: 2, art: ART.q10t,
      right: `18! 2, 6, 10, 14, 18: each hop adds 4.`,
      hints: { 0: `That's a hop of 2. Each hop is 4. Try again!`, 1: `That's a hop of 3. Each hop is 4. Try again!`, 3: `That's a hop of 6. Each hop is 4. Try again!` } }
  },
  /* 11 */ {
    tag: TAG.tables, q: `What patterns can you find on a hundred chart?`,
    answer: ans(`When you <mark>skip count</mark> on a hundred chart, the numbers make patterns like columns and diagonals.`, `<p>Counting by 5s colours two columns. Every number ends in <b>5 or 0</b>. Counting by 10s makes one straight column, where every number ends in 0.</p>`),
    examples: pic(`Counting by 5s`, ART.q11),
    remember: remember(`Numbers you land on when counting by 5s always end in <b>5 or 0</b>.`, ['Hundred chart', 'Skip count', 'Column']),
    test: { q: `Keep counting by 5s on this chart. Which number will be coloured?`, choices: ['52', '63', '85', '99'], a: 2, art: ART.q11t,
      right: `85 ends in 5, so it's in the counting-by-5s pattern.`,
      hints: { 0: `52 ends in 2. Counting by 5s numbers end in 5 or 0. Try again!`, 1: `63 ends in 3. Try again!`, 3: `99 ends in 9. Try again!` } }
  },
  /* 12 */ {
    tag: TAG.rules, q: `How can you find a mistake in a pattern?`,
    answer: ans(`Find the <mark>rule</mark>, then check that <mark>every number</mark> follows it.`, `<p>In 4, 8, 12, 15, 20 most numbers go up by 4. But 12 + 4 = 16, not 15. So <b>15 is the mistake</b>. It should be 16.</p>`),
    examples: pic(`Spot the mistake`, ART.q12, `15 breaks the rule "add 4".`),
    remember: remember(`Check each step: subtract each number from the next one. The step that's different shows the mistake.`, ['Mistake', 'Check']),
    test: { q: `This pattern should add 10 each time. Which number is wrong?`, choices: ['20', '30', '45', '50'], a: 2, art: ART.q12t,
      right: `45 is wrong. 30 + 10 = 40, so it should be 40.`,
      hints: { 0: `10 + 10 = 20, so 20 is correct. Try again!`, 1: `20 + 10 = 30, so 30 is correct. Try again!`, 3: `40 + 10 = 50, so 50 is correct. Check the number before it! Try again!` } }
  },
  /* 13 */ {
    tag: TAG.rules, q: `How do you find a missing number in a pattern?`,
    answer: ans(`Use the numbers you <mark>can</mark> see to find the rule, then use the rule to fill the gap.`, `<p>In 7, ?, 21, 28, 35 the numbers go up by 7 (21 → 28 → 35). So the missing number is 7 + 7 = <b>14</b>.</p>`),
    examples: pic(`Fill the gap`, ART.q13, ``) + pic(`The pattern is add 7`, ART.q13a),
    remember: remember(`Look at the numbers <b>side by side</b> that you know. They tell you the rule.`, ['Missing number', 'Rule']),
    test: { q: `What is the missing number?`, choices: ['30', '36', '40', '42'], a: 1, art: ART.q13t,
      right: `36! The pattern adds 12 each time: 12, 24, 36, 48.`,
      hints: { 0: `24 + 12 = ? Try again!`, 2: `That's adding 16. The pattern adds 12. Try again!`, 3: `Check: 42 + 12 = 54, not 48. Try again!` } }
  },
  /* 14 */ {
    tag: TAG.grow, q: `Do increasing patterns always add the same number?`,
    answer: ans(`No! Some patterns <mark>multiply</mark>, like <mark>doubling</mark>.`, `<p>In 1, 2, 4, 8, 16, each number is <b>2 times</b> the one before it. The jumps get bigger and bigger: +1, +2, +4, +8.</p>`),
    examples: pic(`Doubling`, ART.q14),
    remember: remember(`If the jumps between numbers keep getting bigger, try <b>multiplying</b> instead of adding.`, ['Double', 'Multiply']),
    test: { q: `What comes next: 1, 2, 4, 8, 16, ?`, choices: ['18', '20', '32', '24'], a: 2, art: cards([1, 2, 4, 8, 16, '?'], 'Number cards 1, 2, 4, 8, 16 and a question mark'),
      right: `32! Each number doubles: 16 × 2 = 32.`,
      hints: { 0: `That's adding 2. Look at how the numbers change: 1 to 2, 2 to 4, 4 to 8… Try again!`, 1: `That's adding 4. Try doubling instead. Try again!`, 3: `That's adding 8. The jumps keep doubling too. Try again!` } }
  },
  /* 15 */ {
    tag: TAG.tables, q: `Where do we see patterns in real life?`,
    answer: ans(`Patterns are everywhere, like <mark>saving money</mark>, calendars and clocks!`, `<p>Mia has $5. She saves $3 more every week. A table helps her see how her savings grow:</p>`),
    examples: picTable(`Mia's savings`, ART.q15, table('Week', 'Money saved', [[0, '$5'], [1, '$8'], [2, '$11'], [3, '$14']]), `Week 0 is today, before she starts saving.`),
    remember: remember(`Other real-life patterns: each week on a calendar is 7 days, and the minute hand goes around once every hour.`, ['Pattern', 'Table', 'Saving']),
    test: { q: `If Mia keeps saving $3 every week, how much will she have after week 4?`, choices: ['$15', '$17', '$18', '$20'], a: 1, art: ART.q15,
      right: `$17. Week 3 was $14, and $14 + $3 = $17.`,
      hints: { 0: `That's adding $1. She saves $3 each week. Try again!`, 2: `$14 + $3 is less than $18. Try again!`, 3: `That's adding $6. She saves $3 a week. Try again!` } }
  },
  /* 16 */ {
    tag: TAG.eq, q: `What does the equal sign (=) mean?`,
    answer: ans(`The equal sign means <mark>"is the same as."</mark> Both sides of an <mark>equation</mark> must have the same value.`, `<p>Think of a balance scale. In 6 + 4 = 10, the left side (6 + 4) and the right side (10) weigh the same, so the scale stays level.</p>`),
    examples: pic(`An equation is like a balance`, ART.q16),
    remember: remember(`An <b>equation</b> is a number sentence with an equal sign. It's only true if both sides are the same amount.`, ['Equation', 'Equal sign', 'Balance']),
    test: { q: `Which equation is true?`, choices: ['7 + 3 = 11', '12 − 5 = 7', '4 × 2 = 6', '9 = 3 + 5'], a: 1, art: ART.q16t,
      right: `12 − 5 = 7 is true. Both sides are 7.`,
      hints: { 0: `7 + 3 is 10, not 11. Try again!`, 2: `4 × 2 is 8, not 6. Try again!`, 3: `3 + 5 is 8, not 9. Try again!` } }
  },
  /* 17 */ {
    tag: TAG.eq, q: `How do you find an unknown number in an addition equation?`,
    answer: ans(`A <mark>symbol</mark> like □ stands for the <mark>unknown number</mark>. Ask, "What number makes both sides the same?"`, `<p>For □ + 4 = 15, think: "What plus 4 makes 15?" You can count up from 4 to 15, or subtract: 15 − 4 = 11. So <b>□ = 11</b>.</p>`),
    examples: pic(`Before`, ART.q17) + pic(`After`, ART.q17a, `11 + 4 = 15, so the scale balances.`),
    remember: remember(`To find a missing part of an addition, <b>subtract</b> the part you know from the total.`, ['Unknown', 'Symbol', 'Equation']),
    test: { q: `□ + 7 = 20. What number is □?`, choices: ['12', '13', '27', '14'], a: 1, art: balanceEq('□ + 7', '20', 'A level balance scale with box plus 7 on one side and 20 on the other', { eq: '□ + 7 = 20' }),
      right: `□ = 13, because 13 + 7 = 20.`,
      hints: { 0: `Check: 12 + 7 = 19. Try again!`, 2: `That's 20 + 7. You need a number that adds to 7 to make 20. Try again!`, 3: `Check: 14 + 7 = 21. Try again!` } }
  },
  /* 18 */ {
    tag: TAG.eq, q: `How do you find an unknown number in a subtraction equation?`,
    answer: ans(`A <mark>letter</mark> like <mark>n</mark> can also stand for the unknown number.`, `<p>For 20 − n = 12, think: "20 take away what leaves 12?" Count back from 20 to 12, or subtract: 20 − 12 = 8. So <b>n = 8</b>.</p>`),
    examples: pic(`Before`, ART.q18) + pic(`After`, ART.q18a, `20 − 8 = 12, so the scale balances.`),
    remember: remember(`Check your answer by putting it back into the equation. If both sides match, you're right!`, ['Unknown', 'n', 'Check']),
    test: { q: `30 − n = 18. What number is n?`, choices: ['12', '48', '18', '10'], a: 0, art: balanceEq('30 − n', '18', 'A level balance scale with 30 minus n on one side and 18 on the other', { eq: '30 − n = 18' }),
      right: `n = 12, because 30 − 12 = 18.`,
      hints: { 1: `That's 30 + 18. Subtracting 48 from 30 doesn't give 18. Try again!`, 2: `Check: 30 − 18 = 12, not 18. Try again!`, 3: `Check: 30 − 10 = 20. Try again!` } }
  },
  /* 19 */ {
    tag: TAG.eq, q: `How do you find an unknown number in a multiplication equation?`,
    answer: ans(`Think of <mark>equal groups</mark>: "How many in each group?"`, `<p>For 3 × ▲ = 18, think: "3 groups of what make 18?" Count by 3s or use division: 18 ÷ 3 = 6. So <b>▲ = 6</b>.</p>`),
    examples: pic(`3 groups of 6`, ART.q19),
    remember: remember(`Multiplication and division are opposites. Use one to check the other.`, ['Multiply', 'Equal groups', 'Divide']),
    test: { q: `4 × ▲ = 20. What number is ▲?`, choices: ['4', '5', '16', '24'], a: 1, art: ART.mystery,
      right: `▲ = 5, because 4 × 5 = 20.`,
      hints: { 0: `Check: 4 × 4 = 16. Try again!`, 2: `That's 20 − 4. This is multiplication. Try again!`, 3: `That's 20 + 4. This is multiplication. Try again!` } }
  },
  /* 20 */ {
    tag: TAG.eq, q: `How do you find an unknown number in a division equation?`,
    answer: ans(`Think about <mark>sharing</mark> into equal groups.`, `<p>For 24 ÷ □ = 4, think: "24 shared into how many groups gives 4 in each?" Because 4 × 6 = 24, <b>□ = 6</b>.</p>`),
    examples: pic(`24 shared into 4 boxes`, ART.q20, `Here 24 ÷ 4 = 6, and 24 ÷ 6 = 4. The same facts work both ways!`),
    remember: remember(`To solve a division with a missing number, think of the <b>multiplication fact</b> that goes with it.`, ['Divide', 'Share', 'Fact family']),
    test: { q: `15 ÷ □ = 5. What number is □?`, choices: ['3', '5', '10', '20'], a: 0, art: ART.mystery,
      right: `□ = 3, because 15 ÷ 3 = 5 (and 3 × 5 = 15).`,
      hints: { 1: `Check: 15 ÷ 5 = 3, not 5. Try again!`, 2: `That's 15 − 5. This is division. Try again!`, 3: `That's 15 + 5. This is division. Try again!` } }
  },
  /* 21 */ {
    tag: TAG.eq, q: `How do you turn a story problem into an equation?`,
    answer: ans(`Use a <mark>symbol</mark> for the number you don't know, and write what happens in the story.`, `<p>"Sam had some stickers. He got 6 more, and now he has 14." The equation is <b>□ + 6 = 14</b>. Since 14 − 6 = 8, Sam had <b>8 stickers</b> at first.</p>`),
    examples: pic(`Sam's stickers`, ART.q21),
    remember: remember(`Words like <b>more, got, added</b> often mean +. Words like <b>gave away, ate, left</b> often mean −.`, ['Story problem', 'Equation', 'Symbol']),
    test: { q: `Lily has 9 crayons. She buys some more and now has 15. Which equation matches the story?`, choices: ['9 + □ = 15', '9 − □ = 15', '15 + 9 = □', '9 × □ = 15'], a: 0, art: ART.mystery,
      right: `9 + □ = 15. She added some crayons to her 9. (□ = 6!)`,
      hints: { 1: `She bought more, so she has more, not less. Try again!`, 2: `Lily ends up with 15, so 15 is the answer, not something you add. Try again!`, 3: `She bought some crayons once. That's adding, not multiplying. Try again!` } }
  },
  /* 22 */ {
    tag: TAG.review, q: `Can you tell the kinds of patterns apart?`,
    answer: ans(`<mark>Repeating</mark> patterns repeat a core. <mark>Increasing</mark> patterns go up. <mark>Decreasing</mark> patterns go down.`, `<ul class="states-list"><li><b>Repeating:</b> A, B, A, B, A, B</li><li><b>Increasing:</b> 3, 6, 9, 12 (add 3)</li><li><b>Decreasing:</b> 20, 16, 12, 8 (subtract 4)</li><li><b>Doubling:</b> 1, 2, 4, 8 (multiply by 2)</li></ul>`),
    examples: pic(`Up or down?`, ART.q22),
    remember: remember(`Every pattern has a <b>rule</b>. Find the rule, and you can predict what comes next, find missing numbers and spot mistakes.`, ['Repeating', 'Increasing', 'Decreasing', 'Rule']),
    test: { q: `Which pattern is decreasing?`, choices: ['3, 6, 9, 12', '20, 16, 12, 8', '1, 2, 4, 8', 'A, B, A, B'], a: 1, art: ART.q22,
      right: `20, 16, 12, 8 is decreasing. It goes down by 4 each time. You've finished all the pattern questions!`,
      hints: { 0: `3, 6, 9, 12 goes up, so it's increasing. Try again!`, 2: `1, 2, 4, 8 goes up by doubling. Try again!`, 3: `A, B, A, B is a repeating pattern. Try again!` } }
  },
];
