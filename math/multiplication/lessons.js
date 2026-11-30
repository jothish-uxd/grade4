/* Multiplication & division lessons. Each lesson: tag, q, answer, examples, remember, test {q, choices, a, art, right, hints}. */
const TAG = { mult: 'What multiplication means', facts: 'Multiplication facts', div: 'What division means', big: 'Bigger numbers', solve: 'Solving problems', review: 'Review' };
const ans = (big, more = '') => `<p class="big">${big}</p>${more}`;
const pic = (title, art, cap = '') => `<section class="examples"><h3>${title}</h3><figure class="pic">${art}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure></section>`;
const pics2 = (title, a, b, cap = '') => `<section class="examples"><h3>${title}</h3><div class="pic-pair"><figure class="pic">${a}</figure><figure class="pic">${b}</figure></div>${cap ? `<p class="cap">${cap}</p>` : ''}</section>`;
const remember = (note, words = []) => `<section class="box remember"><h3>Remember this!</h3><p class="rnote">${note}</p>${words.length ? `<ul class="vocab">${words.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}</section>`;

const LESSONS = [
  /* 1 */ {
    tag: TAG.mult, q: `What does multiplication mean?`,
    answer: ans(`Multiplication means putting together <mark>equal groups</mark>.`, `<p>3 plates with 4 oranges on each plate is <b>3 groups of 4</b>. We write it as <b>3 × 4 = 12</b> and say "3 times 4 equals 12." The first number tells how many groups, and the second tells how many are in each group.</p>`),
    examples: pic(`3 groups of 4`, ART.g3x4),
    remember: remember(`The answer to a multiplication is called the <b>product</b>. In 3 × 4 = 12, the product is 12.`, ['Multiply', 'Equal groups', 'Times (×)', 'Product']),
    test: { q: `There are 4 bags with 5 apples in each bag. Which multiplication matches?`, choices: ['4 + 5', '4 × 5', '5 − 4', '4 × 4'], a: 1, art: ART.g4x5,
      right: `4 × 5: 4 groups of 5 apples, which is 20 apples.`,
      hints: { 0: `4 + 5 would be 4 apples and 5 more apples. Here every bag has 5. Try again!`, 2: `Subtracting doesn't make equal groups. Try again!`, 3: `Each bag has 5 apples, not 4. Try again!` } }
  },
  /* 2 */ {
    tag: TAG.mult, q: `How is multiplication like adding?`,
    answer: ans(`Multiplication is a quick way to do <mark>repeated addition</mark>, adding the same number again and again.`, `<p>5 + 5 + 5 is three 5s, so it's the same as <b>3 × 5 = 15</b>. Instead of adding 5 three times, you multiply once.</p>`),
    examples: pic(`Three 5s`, ART.add5),
    remember: remember(`Count how many times the number is added. That's the number of groups.`, ['Repeated addition', 'Multiply']),
    test: { q: `6 + 6 + 6 + 6 is the same as which multiplication?`, choices: ['6 × 6', '4 × 6', '6 + 4', '24 × 6'], a: 1, art: ART.add6,
      right: `4 × 6. There are four 6s, and 4 × 6 = 24.`,
      hints: { 0: `Count the 6s. Are there six of them? Try again!`, 2: `That's adding 4, not adding 6 four times. Try again!`, 3: `24 is the answer, not the number of groups. Try again!` } }
  },
  /* 3 */ {
    tag: TAG.mult, q: `What is an array?`,
    answer: ans(`An <mark>array</mark> is objects arranged in equal <mark>rows</mark> and <mark>columns</mark>.`, `<p>This array has 3 rows with 6 dots in each row, so it shows <b>3 × 6 = 18</b>. Egg cartons, muffin trays and chocolate bars are real-life arrays!</p>`),
    examples: pic(`3 rows of 6`, ART.arr3x6),
    remember: remember(`<b>Rows</b> go across ↔. <b>Columns</b> go up and down ↕. Rows × number in each row = total.`, ['Array', 'Row', 'Column']),
    test: { q: `How many dots are in this array?`, choices: ['11', '24', '28', '32'], a: 2, art: ART.arr4x7,
      right: `28 dots. There are 4 rows of 7, and 4 × 7 = 28.`,
      hints: { 0: `That's 4 + 7. An array multiplies the rows by the number in each row. Try again!`, 1: `Count the dots in one row again. Try again!`, 3: `That's 4 × 8. Count the dots in each row. Try again!` } }
  },
  /* 4 */ {
    tag: TAG.mult, q: `Does the order of the numbers matter in multiplication?`,
    answer: ans(`No! You can multiply in <mark>any order</mark> and get the same product.`, `<p>3 × 5 = 15 and 5 × 3 = 15. If you turn an array on its side, the rows become columns, but the number of dots doesn't change. This is called the <b>commutative property</b>.</p>`),
    examples: pics2(`Turn the array`, ART.arr3x5, ART.arr5x3),
    remember: remember(`Knowing one fact gives you a second fact for free: if you know 3 × 8, you know 8 × 3.`, ['Commutative property', 'Turn around fact']),
    test: { q: `6 × 8 = 48. What is 8 × 6?`, choices: ['14', '42', '48', '56'], a: 2, art: ART.arr6x8,
      right: `48. Changing the order doesn't change the product.`,
      hints: { 0: `That's 8 + 6. Try again!`, 1: `That's 6 × 7. Try again!`, 3: `That's 8 × 7. Try again!` } }
  },
  /* 5 */ {
    tag: TAG.facts, q: `How can skip counting help with multiplying by 2, 5 and 10?`,
    answer: ans(`Skip count by the number to multiply. To find 7 × 5, count by 5s seven times: <mark>5, 10, 15, 20, 25, 30, 35</mark>.`, `<p>The 2s, 5s and 10s are great facts to know by heart. Counting by 2s gives even numbers. Counting by 5s gives numbers ending in 5 or 0. Counting by 10s gives numbers ending in 0.</p>`),
    examples: pic(`7 jumps of 5`, ART.skip5),
    remember: remember(`× 2 = double it. × 5 = half of × 10. × 10 = add a zero on the end.`, ['Skip count', 'Multiple']),
    test: { q: `What is 7 × 5?`, choices: ['12', '30', '35', '40'], a: 2, art: ART.skip5,
      right: `35. Counting by 5s seven times lands on 35.`,
      hints: { 0: `That's 7 + 5. Try again!`, 1: `That's 6 jumps of 5. Count one more! Try again!`, 3: `That's 8 jumps of 5. Try again!` } }
  },
  /* 6 */ {
    tag: TAG.facts, q: `What happens when you multiply by 10?`,
    answer: ans(`When you multiply a whole number by 10, <mark>add a zero</mark> to the end.`, `<p>4 × 10 = 40 because 4 groups of 10 is 4 tens. Each digit moves one place to the left, and a 0 fills the ones place.</p>`),
    examples: pic(`4 tens`, ART.tens),
    remember: remember(`<b>× 10</b>: 3 → 30, 7 → 70, 12 → 120.`, ['Tens', 'Place value']),
    test: { q: `What is 9 × 10?`, choices: ['19', '90', '900', '910'], a: 1, art: ART.tens,
      right: `90. Nine tens make 90.`,
      hints: { 0: `That's 9 + 10. Try again!`, 2: `That's 9 × 100. Try again!`, 3: `Just add one zero to 9. Try again!` } }
  },
  /* 7 */ {
    tag: TAG.facts, q: `What happens when you multiply by 0 or by 1?`,
    answer: ans(`Any number × <mark>0 = 0</mark>. Any number × <mark>1 = the same number</mark>.`, `<p>4 groups of 0 is nothing at all, so 4 × 0 = 0. 4 groups of 1 is just 4, so 4 × 1 = 4. These rules work for every number, even really big ones!</p>`),
    examples: pics2(`Groups of 0 and groups of 1`, ART.zero, ART.one),
    remember: remember(`<b>Zero rule:</b> × 0 always gives 0. <b>One rule:</b> × 1 keeps the number the same.`, ['Zero', 'One']),
    test: { q: `What is 25 × 0?`, choices: ['0', '1', '25', '250'], a: 0, art: ART.zero,
      right: `0. Any number times 0 is 0.`,
      hints: { 1: `Multiplying by 0 doesn't give 1. Think about 25 empty plates. Try again!`, 2: `That's 25 × 1. Try again!`, 3: `That's 25 × 10. Try again!` } }
  },
  /* 8 */ {
    tag: TAG.facts, q: `How can doubling help you multiply by 4?`,
    answer: ans(`To multiply by 4, <mark>double</mark> the number, then <mark>double again</mark>.`, `<p>For 4 × 6: double 6 is 12, and double 12 is <b>24</b>. That works because 4 is 2 × 2.</p>`),
    examples: pic(`Double, then double again`, ART.dbl),
    remember: remember(`<b>× 2</b> = double. <b>× 4</b> = double double. <b>× 8</b> = double double double!`, ['Double', 'Strategy']),
    test: { q: `Use doubling: what is 4 × 8?`, choices: ['12', '16', '32', '48'], a: 2, art: ART.dbl,
      right: `32. Double 8 is 16, and double 16 is 32.`,
      hints: { 0: `That's 4 + 8. Try again!`, 1: `16 is double 8, but you need to double one more time. Try again!`, 3: `That's 6 × 8. Try again!` } }
  },
  /* 9 */ {
    tag: TAG.facts, q: `How can a fact you know help with a harder fact?`,
    answer: ans(`Start with an easy fact <mark>nearby</mark>, then add or take away one group.`, `<p>For 9 × 6, think 10 × 6 = 60. Nine groups is one group fewer, so take away one 6: 60 − 6 = <b>54</b>.</p>`),
    examples: pic(`9 rows of 6`, ART.nine),
    remember: remember(`<b>× 9</b> trick: multiply by 10, then subtract the number once.`, ['Strategy', 'Known fact']),
    test: { q: `Use the × 10 trick: what is 9 × 7?`, choices: ['63', '70', '56', '16'], a: 0, art: ART.mystery,
      right: `63. 10 × 7 = 70, and 70 − 7 = 63.`,
      hints: { 1: `70 is 10 × 7. Now take away one 7. Try again!`, 2: `That's 8 × 7. Try again!`, 3: `That's 9 + 7. Try again!` } }
  },
  /* 10 */ {
    tag: TAG.div, q: `What does division mean?`,
    answer: ans(`Division means <mark>sharing equally</mark> or splitting into <mark>equal groups</mark>.`, `<p>12 cookies shared equally on 3 plates gives 4 cookies on each plate. We write <b>12 ÷ 3 = 4</b> and say "12 divided by 3 equals 4."</p>`),
    examples: pic(`12 cookies, 3 plates`, ART.share12),
    remember: remember(`The answer to a division is called the <b>quotient</b>. In 12 ÷ 3 = 4, the quotient is 4.`, ['Divide', 'Share', 'Divided by (÷)', 'Quotient']),
    test: { q: `4 friends share 20 stickers equally. How many stickers does each friend get?`, choices: ['4', '5', '16', '24'], a: 1, art: ART.share20,
      right: `5 stickers each, because 20 ÷ 4 = 5.`,
      hints: { 0: `That's the number of friends. How many does each one get? Try again!`, 2: `That's 20 − 4. Try again!`, 3: `That's 20 + 4. Try again!` } }
  },
  /* 11 */ {
    tag: TAG.div, q: `What's another way to think about division?`,
    answer: ans(`Division can also mean <mark>"How many groups can I make?"</mark>`, `<p>You have 15 balls and put 3 in each group. How many groups? Make groups of 3 until you run out: you get <b>5 groups</b>. So 15 ÷ 3 = 5.</p>`),
    examples: pic(`Groups of 3`, ART.group15),
    remember: remember(`Division asks one of two questions: <b>how many in each group?</b> or <b>how many groups?</b>`, ['Grouping', 'Sharing']),
    test: { q: `A baker packs 24 cookies, 6 in each box. How many boxes does she fill?`, choices: ['3', '4', '6', '18'], a: 1, art: ART.boxes,
      right: `4 boxes, because 24 ÷ 6 = 4.`,
      hints: { 0: `Check: 3 boxes of 6 is only 18. Try again!`, 2: `6 is how many go in each box. Try again!`, 3: `That's 24 − 6. Try again!` } }
  },
  /* 12 */ {
    tag: TAG.div, q: `What is a fact family?`,
    answer: ans(`A <mark>fact family</mark> is a set of multiplication and division facts that use the <mark>same three numbers</mark>.`, `<p>3, 4 and 12 make this family: <b>3 × 4 = 12</b>, <b>4 × 3 = 12</b>, <b>12 ÷ 3 = 4</b> and <b>12 ÷ 4 = 3</b>. Multiplication and division undo each other.</p>`),
    examples: pic(`The 3, 4, 12 family`, ART.fam),
    remember: remember(`If you know a multiplication fact, you also know two division facts!`, ['Fact family', 'Inverse']),
    test: { q: `Which fact belongs to the same family as 5 × 6 = 30?`, choices: ['30 ÷ 6 = 5', '30 − 6 = 24', '5 + 6 = 11', '6 × 6 = 36'], a: 0, art: ART.fam30,
      right: `30 ÷ 6 = 5 uses the same three numbers: 5, 6 and 30.`,
      hints: { 1: `Fact families with × use ÷, not −. Try again!`, 2: `That's an addition fact. Try again!`, 3: `This uses 36, which isn't in the family. Try again!` } }
  },
  /* 13 */ {
    tag: TAG.div, q: `What is a remainder?`,
    answer: ans(`A <mark>remainder</mark> is what's <mark>left over</mark> when a number can't be shared equally.`, `<p>4 children share 13 apples. Each child gets 3 apples (that uses 12), and 1 apple is left over. We write <b>13 ÷ 4 = 3 R1</b>. "R" stands for remainder.</p>`),
    examples: pic(`13 apples, 4 children`, ART.rem13),
    remember: remember(`The remainder is always <b>smaller</b> than the number you're dividing by. If it isn't, you can share some more!`, ['Remainder', 'Left over', 'R']),
    test: { q: `What is 17 ÷ 5?`, choices: ['3 R2', '3 R1', '4', '2 R7'], a: 0, art: ART.rem17,
      right: `3 R2. Three groups of 5 make 15, and 2 are left over.`,
      hints: { 1: `3 × 5 = 15. How many more to get to 17? Try again!`, 2: `4 × 5 = 20, which is more than 17. Try again!`, 3: `A remainder of 7 is bigger than 5, so you could make another group. Try again!` } }
  },
  /* 14 */ {
    tag: TAG.big, q: `How do you multiply a 2-digit number by a 1-digit number?`,
    answer: ans(`<mark>Break apart</mark> the bigger number into tens and ones, multiply each part, then <mark>add</mark>.`, `<p>For 23 × 3: 23 is 20 + 3. So 20 × 3 = 60 and 3 × 3 = 9. Then 60 + 9 = <b>69</b>.</p>`),
    examples: pic(`Three groups of 23`, ART.b23x3),
    remember: remember(`Tens first, then ones: <b>(tens × number) + (ones × number)</b>.`, ['Tens', 'Ones', 'Break apart']),
    test: { q: `What is 14 × 4?`, choices: ['44', '56', '18', '416'], a: 1, art: ART.b14x4,
      right: `56. 10 × 4 = 40, 4 × 4 = 16, and 40 + 16 = 56.`,
      hints: { 0: `Don't forget to multiply the ones: 4 × 4 = 16. Try again!`, 2: `That's 14 + 4. Try again!`, 3: `Add the two parts together, don't write them side by side. Try again!` } }
  },
  /* 15 */ {
    tag: TAG.big, q: `What is an area model?`,
    answer: ans(`An <mark>area model</mark> is a rectangle split into parts that helps you multiply big numbers.`, `<p>For 32 × 4, split 32 into 30 and 2. The rectangle has two parts: 30 × 4 = 120 and 2 × 4 = 8. Add them: 120 + 8 = <b>128</b>.</p>`),
    examples: pic(`32 × 4`, ART.area32),
    remember: remember(`Each box in the area model is a smaller multiplication. Add all the boxes to get the answer.`, ['Area model', 'Partial products']),
    test: { q: `Use the area model: what is 25 × 3?`, choices: ['65', '75', '28', '615'], a: 1, art: ART.area25,
      right: `75. 20 × 3 = 60, 5 × 3 = 15, and 60 + 15 = 75.`,
      hints: { 0: `5 × 3 is 15, not 5. Try again!`, 2: `That's 25 + 3. Try again!`, 3: `Add 60 and 15 together. Try again!` } }
  },
  /* 16 */ {
    tag: TAG.big, q: `How do you multiply a 3-digit number by a 1-digit number?`,
    answer: ans(`Break it into <mark>hundreds, tens and ones</mark>, multiply each part, then add.`, `<p>For 123 × 2: 100 × 2 = 200, 20 × 2 = 40, and 3 × 2 = 6. Then 200 + 40 + 6 = <b>246</b>.</p>`),
    examples: pic(`123 × 2`, ART.area123),
    remember: remember(`It's the same strategy as with 2-digit numbers. There's just one more part!`, ['Hundreds', 'Tens', 'Ones']),
    test: { q: `What is 213 × 3?`, choices: ['639', '216', '609', '6,039'], a: 0, art: ART.area213,
      right: `639. 200 × 3 = 600, 10 × 3 = 30, 3 × 3 = 9, and 600 + 30 + 9 = 639.`,
      hints: { 1: `That's 213 + 3. Try again!`, 2: `Don't forget the tens: 10 × 3 = 30. Try again!`, 3: `Add the parts: 600 + 30 + 9. Try again!` } }
  },
  /* 17 */ {
    tag: TAG.big, q: `How do you divide a 2-digit number by a 1-digit number?`,
    answer: ans(`Share the <mark>tens</mark> first, then share the <mark>ones</mark>.`, `<p>For 48 ÷ 4: 4 tens shared into 4 groups is 1 ten each, and 8 ones shared into 4 groups is 2 ones each. So each group gets 1 ten and 2 ones: <b>12</b>.</p>`),
    examples: pic(`48 shared into 4 groups`, ART.div48),
    remember: remember(`Check your division by multiplying: 12 × 4 = 48. ✓`, ['Divide', 'Tens', 'Ones', 'Check']),
    test: { q: `What is 69 ÷ 3?`, choices: ['23', '22', '33', '66'], a: 0, art: ART.div69,
      right: `23. 6 tens ÷ 3 = 2 tens, and 9 ones ÷ 3 = 3 ones.`,
      hints: { 1: `Check the ones: 9 ÷ 3 = 3. Try again!`, 2: `Check the tens: 6 ÷ 3 = 2. Try again!`, 3: `That's 69 − 3. Try again!` } }
  },
  /* 18 */ {
    tag: TAG.solve, q: `How can estimating help with multiplication?`,
    answer: ans(`<mark>Round</mark> to a friendly number to get a quick, close answer.`, `<p>For 29 × 4, round 29 to 30. Then 30 × 4 = 120, so the answer is a bit less than 120. (The exact answer is 116.) Estimating helps you check whether an answer makes sense.</p>`),
    examples: pic(`29 is close to 30`, ART.est),
    remember: remember(`An <b>estimate</b> is a close guess, not the exact answer. Use it to catch mistakes.`, ['Estimate', 'Round', 'About']),
    test: { q: `Which is the best estimate for 51 × 6?`, choices: ['30', '60', '300', '3,000'], a: 2, art: ART.mystery,
      right: `300. 51 is close to 50, and 50 × 6 = 300.`,
      hints: { 0: `That's way too small. 51 is about 50, not 5. Try again!`, 1: `That's 10 × 6. 51 is much bigger than 10. Try again!`, 3: `That's too big. Try 50 × 6. Try again!` } }
  },
  /* 19 */ {
    tag: TAG.solve, q: `How do you know whether to multiply or divide in a story problem?`,
    answer: ans(`<mark>Multiply</mark> when you know the groups and want the <mark>total</mark>. <mark>Divide</mark> when you know the total and want to <mark>share or group</mark> it.`, `<ul class="states-list"><li>"5 packs with 6 in each. How many <b>in all</b>?" → multiply: 5 × 6.</li><li>"30 juice boxes shared by 5 kids. How many <b>each</b>?" → divide: 30 ÷ 5.</li></ul>`),
    examples: pic(`5 packs of 6`, ART.juice),
    remember: remember(`Words like <b>in all, total, altogether</b> often mean multiply. Words like <b>share, each, split, equal groups of</b> often mean divide.`, ['Story problem', 'Multiply', 'Divide']),
    test: { q: `A pack has 6 juice boxes. How many juice boxes are in 5 packs?`, choices: ['11', '30', '1', '56'], a: 1, art: ART.juice,
      right: `30 juice boxes. You know the groups, so multiply: 5 × 6 = 30.`,
      hints: { 0: `That's 5 + 6. Every pack has 6, so multiply. Try again!`, 2: `That's 6 − 5. Try again!`, 3: `Write 5 × 6 as a number, don't put 5 and 6 together. Try again!` } }
  },
  /* 20 */ {
    tag: TAG.review, q: `What do you do with a remainder in a real problem?`,
    answer: ans(`Think about the <mark>story</mark>. Sometimes the remainder means you need <mark>one more</mark>.`, `<p>26 kids are going on a trip, and each car holds 4 kids. 26 ÷ 4 = 6 R2. Six cars are full, but the 2 kids left over still need a ride, so you need <b>7 cars</b>.</p>`),
    examples: pic(`Cars for 26 kids`, ART.cars26),
    remember: remember(`Ask: <b>what does the leftover mean?</b> If people or things still need a place, round up to one more group.`, ['Remainder', 'Round up']),
    test: { q: `30 students need tables. Each table seats 4. How many tables are needed so everyone has a seat?`, choices: ['6', '7', '8', '26'], a: 2, art: ART.mystery,
      right: `8 tables. 30 ÷ 4 = 7 R2, and the 2 extra students need a table too. You've finished all the multiplication and division questions!`,
      hints: { 0: `6 tables only seat 24 students. Try again!`, 1: `7 tables seat 28, so 2 students would have no seat. Try again!`, 3: `That's 30 − 4. Try again!` } }
  },
];
