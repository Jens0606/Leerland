// Deep course "maths", ages 6–8 only (Grade 1): units 1–10 of the Foundation Phase outline
// (counting, reading numbers, counting on and back, comparing, ordinals, tens and ones,
// adding and subtracting to 20, number combinations, doubling and halving, sharing and grouping).
// Short pages, big pictures, short questions with answers of 1–4 words: the voice reads everything aloud.
import { B, type Ask, type Page, type Unit } from './kit';

type L = string | [string, string];
type H = 1 | 2 | 3 | 4 | 5;
type P = [string, string];

const both = (x: L) => B(typeof x === 'string' ? x : x[0], typeof x === 'string' ? x : x[1]);
/** one question: hardness, question, right answer, three wrong answers, why; a plain string is used for both languages */
const k = (hard: H, q: L, a: L, w: [L, L, L], why: P, pic?: string): Ask => ({
  q: both(q),
  a: both(a),
  wrong: [both(w[0]), both(w[1]), both(w[2])],
  why: both(why),
  hard,
  ...(pic ? { pic } : {}),
});
const pg = (title: P, text: P, o: { pic?: string; diagram?: Page['diagram']; fun?: P } = {}): Page => ({
  title: B(title[0], title[1]),
  text: both(text),
  ...(o.pic ? { pic: o.pic } : {}),
  ...(o.diagram ? { diagram: o.diagram } : {}),
  ...(o.fun ? { fun: both(o.fun) } : {}),
});
const part = (id: string, x: number, y: number, n: P, i: P) => ({ id, x, y, name: B(n[0], n[1]), info: B(i[0], i[1]) });

// ---------- small SVG helpers (stroke always #333, width 2) ----------
const S = 'stroke="#333" stroke-width="2"';
const RED = '#ef8a8a';
const BLUE = '#8ab8ef';
const GREEN = '#9bd98a';
const YEL = '#f6dfa8';
const rect = (x: number, y: number, w: number, h: number, f: string, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${S}/>`;
const circ = (x: number, y: number, r: number, f: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${S}/>`;
const line = (x1: number, y1: number, x2: number, y2: number, w = 2, c = '#333') => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const poly = (pts: Array<[number, number]>, f: string) => `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="${f}" ${S} stroke-linejoin="round"/>`;
const cross = (x: number, y: number, r: number) => line(x - r, y - r, x + r, y + r, 4, '#c0392b') + line(x - r, y + r, x + r, y - r, 4, '#c0392b');
const bg = '<rect x="0" y="0" width="400" height="300" fill="#fffaf0"/>';

/** ten-frame cells: 5 columns, `rows` rows; counters filled in order with the colours in `fills` (one colour per counter) */
const frame = (x0: number, y0: number, c: number, rows: number, fills: string[]) => {
  let s = '';
  for (let r = 0; r < rows; r++) for (let i = 0; i < 5; i++) s += rect(x0 + i * c, y0 + r * c, c, c, '#ffffff');
  fills.forEach((f, n) => {
    s += circ(x0 + (n % 5) * c + c / 2, y0 + Math.floor(n / 5) * c + c / 2, c * 0.36, f);
  });
  return s;
};
/** a number line from 0 to max across x 30..370 at height y; the helper X gives the x of a number */
const numLine = (max: number, y: number) => {
  const X = (i: number) => 30 + (340 * i) / max;
  let s = line(30, y, 370, y, 3);
  for (let i = 0; i <= max; i++) s += line(X(i), y - (i % 5 === 0 ? 12 : 7), X(i), y + (i % 5 === 0 ? 12 : 7), 2);
  return { s, X };
};
/** a curved jump from x1 to x2 above the line (arrow head at the end) */
const jump = (x1: number, x2: number, y: number, col: string, h = 55) => {
  return `<path d="M${x1.toFixed(1)} ${y} Q${((x1 + x2) / 2).toFixed(1)} ${y - h} ${x2.toFixed(1)} ${y}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>` + poly([[x2, y - 2], [x2 - 7, y - 14], [x2 + 7, y - 14]], col);
};
const dots = (x: number, y: number, n: number, gap: number, r: number, f: string) => Array.from({ length: n }, (_, i) => circ(x + i * gap, y, r, f)).join('');
const house = (x: number, y: number, f: string) => rect(x, y + 14, 30, 28, f) + poly([[x - 3, y + 14], [x + 15, y], [x + 33, y + 14]], '#e8b27a') + rect(x + 11, y + 26, 9, 16, '#ffffff');
/** a bicycle seen from the side, left edge at x, wheels on y */
const bike = (x: number, y: number) =>
  `<circle cx="${x + 16}" cy="${y}" r="16" fill="#ffffff" ${S}/><circle cx="${x + 64}" cy="${y}" r="16" fill="#ffffff" ${S}/>` +
  line(x + 16, y, x + 36, y - 28) + line(x + 36, y - 28, x + 64, y) + line(x + 16, y, x + 44, y) + line(x + 36, y - 28, x + 52, y - 28) + line(x + 52, y - 28, x + 64, y) + line(x + 30, y - 34, x + 42, y - 34, 3);
const plate = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="46" fill="#ffffff" ${S}/><circle cx="${x}" cy="${y}" r="34" fill="#f4f4f4" stroke="#bbb" stroke-width="1.5"/>`;
const eggBox = (x: number, y: number, n: number) => {
  let s = rect(x, y, 96, 64, '#d9c7a0', 8);
  for (let i = 0; i < 6; i++) s += `<ellipse cx="${x + 18 + (i % 3) * 30}" cy="${y + 18 + Math.floor(i / 3) * 28}" rx="11" ry="12" fill="${i < n ? '#fff3d6' : '#c4b08a'}" ${S}/>`;
  return s;
};

// ---------- Unit 1: count and read numbers ----------
const d1a = {
  svg: bg + frame(60, 90, 56, 2, Array(8).fill(RED)),
  parts: [
    part('row', 200, 118, ['Ry van vyf', 'A row of five'], ['Hierdie ry het vyf blokkies. Dit help ons vinnig tel.', 'This row has five boxes. It helps us count fast.']),
    part('counters', 88, 174, ['Skyfies', 'Counters'], ['Tel elke skyfie een keer: 6, 7, 8.', 'Count each counter once: 6, 7, 8.']),
    part('empty', 312, 174, ['Leë plekke', 'Empty places'], ['Twee plekke is leeg. 8 en 2 maak 10.', 'Two places are empty. 8 and 2 make 10.']),
  ],
};
let d1bSvg = bg;
for (let i = 0; i < 3; i++) d1bSvg += rect(48, 40 + i * 55, 300, 40, '#fff1cc', 10) + dots(62, 60 + i * 55, 10, 28, 11, GREEN);
d1bSvg += dots(62, 225, 4, 28, 11, RED);
const d1b = {
  svg: d1bSvg,
  parts: [
    part('ten1', 28, 60, ['Die eerste tien', 'The first ten'], ['Tien skyfies in ’n ry: 10.', 'Ten counters in a row: 10.']),
    part('ten3', 28, 170, ['Die derde tien', 'The third ten'], ['Drie rye van tien: 10, 20, 30.', 'Three rows of ten: 10, 20, 30.']),
    part('ones', 200, 225, ['Die los skyfies', 'The loose counters'], ['Hierdie vier is oor: 31, 32, 33, 34.', 'These four are left over: 31, 32, 33, 34.']),
  ],
};
const U1: Unit = {
  id: 'maths-g1-count-and-read-numbers',
  title: B('Tel en lees getalle', 'Count and read numbers'),
  blurb: B('Tel tot 100 en lees die syfers!', 'Count to 100 and read the numerals!'),
  pic: 'input-numbers',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: count objects, read and write numerals' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: count to 50 objects, numerals to 100' }],
  pages: [
    pg(['Tel een vir een', 'Count one by one'], ['Raak elke ding een keer aan. Sê die getalle in orde. Die laaste getal sê hoeveel daar is.', 'Touch each thing once. Say the numbers in order. The last number tells how many there are.'], { diagram: d1a, fun: ['Jy het tien vingers om mee te tel!', 'You have ten fingers to count with!'] }),
    pg(['Tel in tiene', 'Count in tens'], ['Maak groepe van tien. Tel die groepe: 10, 20, 30. Tel dan die res: 31, 32, 33, 34.', 'Make groups of ten. Count the groups: 10, 20, 30. Then count the rest: 31, 32, 33, 34.'], { diagram: d1b }),
    pg(['Skat eers', 'Guess first'], ['’n Skatting is ’n slim raaiskoot. Jy skat eers en tel dan om te kyk.', 'An estimate is a clever guess. First you guess, then you count to check.'], { pic: 'thinking-face', fun: ['’n Skatting hoef nie presies reg te wees nie.', 'An estimate does not have to be exactly right.'] }),
    pg(['Syfers en woorde', 'Numerals and words'], ['Ons skryf getalle met syfers: 8. Ons skryf hulle ook met woorde: agt. Een, twee, drie, vier, vyf, ses, sewe, agt, nege, tien.', 'We write numbers with numerals: 8. We also write them with words: eight. One, two, three, four, five, six, seven, eight, nine, ten.'], { pic: 'input-numbers' }),
  ],
  asks: [
    k(1, ['Watter syfer is “ses”?', 'Which numeral is “six”?'], '6', ['9', '5', '8'], ['Ses skryf ons as 6.', 'We write six as 6.']),
    k(1, ['Watter woord is die syfer 3?', 'Which word is the numeral 3?'], ['drie', 'three'], [['twee', 'two'], ['vyf', 'five'], ['vier', 'four']], ['3 is drie.', '3 is three.']),
    k(1, ['Tel: 1, 2, 3, 4, __', 'Count: 1, 2, 3, 4, __'], '5', ['3', '6', '7'], ['Na 4 kom 5.', 'After 4 comes 5.']),
    k(1, ['Hoeveel vingers het twee hande?', 'How many fingers are on two hands?'], '10', ['5', '8', '20'], ['5 en 5 is 10.', '5 and 5 is 10.'], 'raised-hand'),
    k(2, ['Tel in tiene: 10, 20, 30, __', 'Count in tens: 10, 20, 30, __'], '40', ['31', '50', '4'], ['Na 30 kom 40.', 'After 30 comes 40.']),
    k(2, ['Watter woord is die syfer 7?', 'Which word is the numeral 7?'], ['sewe', 'seven'], [['ses', 'six'], ['agt', 'eight'], ['tien', 'ten']], ['7 is sewe.', '7 is seven.']),
    k(2, ['Tel aan: 17, 18, __', 'Count on: 17, 18, __'], '19', ['20', '71', '16'], ['Na 18 kom 19.', 'After 18 comes 19.']),
    k(2, ['4 rye van tien stokkies. Hoeveel stokkies?', '4 rows of ten sticks. How many sticks?'], '40', ['4', '14', '10'], ['Tel in tiene: 10, 20, 30, 40.', 'Count in tens: 10, 20, 30, 40.'], 'wood'),
    k(2, ['Wat doen ons ná ’n skatting?', 'What do we do after a guess?'], ['Tel om te kyk', 'Count to check'], [['Raai weer', 'Guess again'], ['Hou op', 'Stop'], ['Tel by 10', 'Add 10']], ['Ons tel om te kyk of die skatting naby is.', 'We count to see if the guess is close.']),
    k(3, ['Tel in tiene: 50, 60, __, 80', 'Count in tens: 50, 60, __, 80'], '70', ['65', '71', '90'], ['Na 60 kom 70.', 'After 60 comes 70.']),
    k(3, ['2 rye van tien en 5 los. Watter getal?', '2 rows of ten and 5 loose. Which number?'], '25', ['52', '7', '205'], ['2 tiene is 20, en nog 5 is 25.', '2 tens is 20, and 5 more is 25.']),
    k(3, ['Watter getal kom tussen 59 en 61?', 'Which number comes between 59 and 61?'], '60', ['58', '62', '50'], ['59, 60, 61.', '59, 60, 61.']),
    k(3, ['Tel aan: 48, 49, __, 51', 'Count on: 48, 49, __, 51'], '50', ['40', '59', '41'], ['Na 49 kom 50.', 'After 49 comes 50.']),
    k(3, ['3 rye van tien en 6 los. Watter getal?', '3 rows of ten and 6 loose. Which number?'], '36', ['63', '9', '306'], ['3 tiene is 30, en nog 6 is 36.', '3 tens is 30, and 6 more is 36.']),
    k(4, ['Watter getal kom ná 99?', 'Which number comes after 99?'], '100', ['90', '101', '19'], ['Na 99 kom 100.', 'After 99 comes 100.']),
    k(4, ['Ana tel 10, 20, 30, 40, 50 en dan 51, 52. Hoeveel is dit?', 'Ana counts 10, 20, 30, 40, 50 and then 51, 52. How many is that?'], '52', ['502', '25', '5'], ['Die laaste getal wat jy sê, is die antwoord.', 'The last number you say is the answer.']),
    k(4, ['Watter groep het die meeste: 4 rye van tien of 3 rye van tien?', 'Which has the most: 4 rows of ten or 3 rows of ten?'], ['4 rye van tien', '4 rows of ten'], [['3 rye van tien', '3 rows of ten'], ['Ewe veel', 'The same'], ['Kan nie sê nie', 'Cannot say']], ['40 is meer as 30.', '40 is more than 30.']),
    k(5, ['Lebo het 4 rye van tien en 7 los. Dumi het 74. Wie het meer?', 'Lebo has 4 rows of ten and 7 loose. Dumi has 74. Who has more?'], ['Dumi het meer', 'Dumi has more'], [['Lebo het meer', 'Lebo has more'], ['Ewe veel', 'The same'], ['Lebo het 74', 'Lebo has 74']], ['Lebo het 47. 74 is meer as 47.', 'Lebo has 47. 74 is more than 47.']),
    k(2, ['Hoeveel is ’n volle tienraam?', 'How many are in a full ten-frame?'], '10', ['5', '20', '8'], ['Twee rye van vyf is tien.', 'Two rows of five make ten.']),
  ],
};

// ---------- Unit 2: count on and back ----------
const nl2a = numLine(20, 190);
let d2aSvg = bg + nl2a.s;
for (let i = 0; i < 4; i++) d2aSvg += jump(nl2a.X(i * 5), nl2a.X(i * 5 + 5), 190, i % 2 ? BLUE : RED, 70);
for (let i = 0; i <= 20; i += 5) d2aSvg += circ(nl2a.X(i), 190, 6, YEL);
const d2a = {
  svg: d2aSvg,
  parts: [
    part('start', nl2a.X(0), 220, ['Begin by 0', 'Start at 0'], ['Hier begin ons tel.', 'This is where we start counting.']),
    part('jump', nl2a.X(2.5), 148, ['Een sprong', 'One jump'], ['Elke sprong is 5 groot: 0, 5, 10, 15, 20.', 'Each jump is 5 long: 0, 5, 10, 15, 20.']),
    part('ten', nl2a.X(10), 220, ['Tien', 'Ten'], ['Na twee spronge kom ons by 10.', 'After two jumps we reach 10.']),
    part('twenty', nl2a.X(20), 220, ['Twintig', 'Twenty'], ['Na vier spronge van 5 is dit 20.', 'After four jumps of 5 it is 20.']),
  ],
};
const nl2b = numLine(10, 190);
let d2bSvg = bg + nl2b.s;
for (let i = 0; i < 5; i++) d2bSvg += jump(nl2b.X(i * 2), nl2b.X(i * 2 + 2), 190, i % 2 ? BLUE : GREEN, 50);
for (let i = 0; i <= 10; i += 2) d2bSvg += circ(nl2b.X(i), 190, 6, YEL);
const d2b = {
  svg: d2bSvg,
  parts: [
    part('s0', nl2b.X(0), 220, ['0', '0'], ['Begin by 0.', 'Start at 0.']),
    part('s4', nl2b.X(4), 220, ['4', '4'], ['2, 4: twee spronge van 2.', '2, 4: two jumps of 2.']),
    part('s10', nl2b.X(10), 220, ['10', '10'], ['2, 4, 6, 8, 10: vyf spronge van 2.', '2, 4, 6, 8, 10: five jumps of 2.']),
  ],
};
const U2: Unit = {
  id: 'maths-g1-count-on-and-back',
  title: B('Tel aan en terug', 'Count on and back'),
  blurb: B('Spring in 1’e, 2’e, 5’e en 10’e!', 'Hop in 1s, 2s, 5s and 10s!'),
  pic: 'rocket',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: count on and back in 1s, 2s, 5s and 10s' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: count on and back to 100' }],
  pages: [
    pg(['Tel aan', 'Count on'], ['Begin by ’n getal. Sê die volgende getalle. Aantel maak die getal groter. Ons kan in 1’e, 2’e, 5’e of 10’e tel.', 'Start at a number. Say the next numbers. Counting on makes the number bigger. We can count in 1s, 2s, 5s or 10s.'], { diagram: d2a }),
    pg(['Tel terug', 'Count back'], ['10, 9, 8, 7 … wegspring! Terugtel maak die getal kleiner.', '10, 9, 8, 7 … blast off! Counting back makes the number smaller.'], { pic: 'rocket', fun: ['’n Vuurpylaftelling tel terug na nul.', 'A rocket countdown counts back to zero.'] }),
    pg(['Tel in 2’e', 'Count in 2s'], ['2, 4, 6, 8, 10. Skoene kom in pare. Twee skoene, vier skoene, ses skoene!', '2, 4, 6, 8, 10. Shoes come in pairs. Two shoes, four shoes, six shoes!'], { diagram: d2b }),
    pg(['Vind die reël', 'Find the rule'], ['5, 10, 15, 20. Elke keer kom daar 5 by. Dit is ’n patroon. Die reël sê wat elke keer gebeur.', '5, 10, 15, 20. Each time 5 is added. This is a pattern. The rule says what happens each time.'], { pic: 'puzzle-piece' }),
  ],
  asks: [
    k(1, ['Tel aan: 5, 6, 7, __', 'Count on: 5, 6, 7, __'], '8', ['4', '9', '10'], ['Na 7 kom 8.', 'After 7 comes 8.']),
    k(1, ['Tel terug: 10, 9, 8, __', 'Count back: 10, 9, 8, __'], '7', ['6', '9', '11'], ['Terug van 8 is 7.', 'Back from 8 is 7.']),
    k(1, ['Tel in 2’e: 2, 4, __', 'Count in 2s: 2, 4, __'], '6', ['5', '8', '3'], ['Twee meer as 4 is 6.', 'Two more than 4 is 6.']),
    k(1, ['Tel in 10’e: 10, 20, __', 'Count in 10s: 10, 20, __'], '30', ['21', '25', '40'], ['10 meer as 20 is 30.', '10 more than 20 is 30.']),
    k(2, ['Tel in 5’e: 5, 10, 15, __', 'Count in 5s: 5, 10, 15, __'], '20', ['16', '18', '25'], ['5 meer as 15 is 20.', '5 more than 15 is 20.']),
    k(2, ['Tel terug: 20, 19, 18, __', 'Count back: 20, 19, 18, __'], '17', ['16', '19', '21'], ['Een minder as 18 is 17.', 'One less than 18 is 17.']),
    k(2, ['Tel aan van 14: 14, 15, __', 'Count on from 14: 14, 15, __'], '16', ['24', '13', '41'], ['Na 15 kom 16.', 'After 15 comes 16.']),
    k(2, ['Tel in 2’e: 4, 6, 8, __', 'Count in 2s: 4, 6, 8, __'], '10', ['9', '12', '7'], ['Twee meer as 8 is 10.', 'Two more than 8 is 10.']),
    k(2, ['Tel in 10’e: 30, 40, 50, __', 'Count in 10s: 30, 40, 50, __'], '60', ['51', '55', '70'], ['10 meer as 50 is 60.', '10 more than 50 is 60.']),
    k(3, ['Tel terug in 2’e: 10, 8, 6, __', 'Count back in 2s: 10, 8, 6, __'], '4', ['5', '7', '2'], ['Twee minder as 6 is 4.', 'Two less than 6 is 4.']),
    k(3, ['Tel in 5’e: 20, 25, 30, __', 'Count in 5s: 20, 25, 30, __'], '35', ['31', '40', '32'], ['5 meer as 30 is 35.', '5 more than 30 is 35.']),
    k(3, ['Wat is die reël: 5, 10, 15, 20?', 'What is the rule: 5, 10, 15, 20?'], ['Tel elke keer 5 aan', 'Count on 5 each time'], [['Tel elke keer 10 aan', 'Count on 10 each time'], ['Tel elke keer 5 terug', 'Count back 5 each time'], ['Tel elke keer 1 aan', 'Count on 1 each time']], ['Elke getal is 5 meer.', 'Each number is 5 more.']),
    k(3, ['Tel in 10’e: 70, 80, __, 100', 'Count in 10s: 70, 80, __, 100'], '90', ['85', '91', '99'], ['10 meer as 80 is 90.', '10 more than 80 is 90.']),
    k(3, ['Hoeveel skoene dra 4 kinders? Tel in 2’e.', 'How many shoes do 4 children wear? Count in 2s.'], '8', ['6', '4', '10'], ['2, 4, 6, 8.', '2, 4, 6, 8.'], 'running-shoe'),
    k(4, ['Tel terug in 5’e: 30, 25, 20, __', 'Count back in 5s: 30, 25, 20, __'], '15', ['10', '16', '25'], ['5 minder as 20 is 15.', '5 less than 20 is 15.']),
    k(4, ['Tel in 5’e van 5. Watter getal sê jy?', 'Count in 5s from 5. Which number do you say?'], '35', ['33', '36', '38'], ['5, 10, 15, 20, 25, 30, 35.', '5, 10, 15, 20, 25, 30, 35.']),
    k(4, ['Thandi tel in 10’e van 0. Watter getal sê sy?', 'Thandi counts in 10s from 0. Which number does she say?'], '60', ['55', '65', '61'], ['Tiene eindig op 0.', 'Tens end in 0.']),
    k(5, ['Jy tel in 2’e van 2. Watter getal sê jy nie?', 'You count in 2s from 2. Which number do you not say?'], '15', ['14', '16', '18'], ['2, 4, 6 … 14, 16, 18. 15 word oorgeslaan.', '2, 4, 6 … 14, 16, 18. 15 is skipped.']),
  ],
};

// ---------- Unit 3: compare and order ----------
let d3aSvg = bg + rect(30, 60, 160, 120, '#ffe4e4', 12) + rect(210, 60, 160, 120, '#e4eeff', 12);
for (let i = 0; i < 14; i++) d3aSvg += circ(52 + (i % 5) * 29, 86 + Math.floor(i / 5) * 32, 11, RED);
for (let i = 0; i < 9; i++) d3aSvg += circ(232 + (i % 5) * 29, 86 + Math.floor(i / 5) * 32, 11, BLUE);
d3aSvg += rect(30, 215, 14 * 11, 22, RED, 6) + rect(210, 215, 9 * 11, 22, BLUE, 6);
const d3a = {
  svg: d3aSvg,
  parts: [
    part('more', 110, 120, ['Meer', 'More'], ['Die rooi groep het 14. Dit is meer.', 'The red group has 14. It has more.']),
    part('less', 290, 120, ['Minder', 'Fewer'], ['Die blou groep het 9. Dit is minder.', 'The blue group has 9. It has fewer.']),
    part('arrow', 110, 226, ['Groter as', 'Greater than'], ['14 is groter as 9.', '14 is greater than 9.']),
  ],
};
const nl3 = numLine(20, 200);
const d3b = {
  svg: bg + nl3.s + circ(nl3.X(9), 170, 10, BLUE) + circ(nl3.X(14), 170, 10, RED) + jump(nl3.X(9), nl3.X(14), 200, '#e0a526', 60),
  parts: [
    part('nine', nl3.X(9), 140, ['9', '9'], ['9 lê links op die getallelyn. Dit is kleiner.', '9 is on the left of the number line. It is smaller.']),
    part('fourteen', nl3.X(14), 140, ['14', '14'], ['14 lê regs. Dit is groter.', '14 is on the right. It is bigger.']),
    part('hop', nl3.X(11.5), 160, ['5 meer', '5 more'], ['Van 9 na 14 is 5 spronge.', 'From 9 to 14 is 5 hops.']),
  ],
};
const U3: Unit = {
  id: 'maths-g1-compare-and-order',
  title: B('Vergelyk en rangskik', 'Compare and order'),
  blurb: B('Wie het meer? Watter getal is groter?', 'Who has more? Which number is bigger?'),
  pic: 'balance-scale',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: compare and order numbers to 10, number line' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: compare and order to 20, before, after, between' }],
  pages: [
    pg(['Meer en minder', 'More and fewer'], ['Een groep het meer. Die ander het minder. 14 is groter as 9. 9 is kleiner as 14. Soms is groepe gelyk.', 'One group has more. The other has fewer. 14 is greater than 9. 9 is smaller than 14. Sometimes groups are equal.'], { diagram: d3a }),
    pg(['Die getallelyn', 'The number line'], ['Op die getallelyn is groter getalle regs. Kleiner getalle is links.', 'On the number line bigger numbers are on the right. Smaller numbers are on the left.'], { diagram: d3b }),
    pg(['Voor, ná, tussen', 'Before, after, between'], ['Voor 12 kom 11. Ná 12 kom 13. Tussen 11 en 13 is 12.', 'Before 12 comes 11. After 12 comes 13. Between 11 and 13 is 12.'], { pic: 'input-numbers' }),
    pg(['Rangskik getalle', 'Put numbers in order'], ['Begin by die kleinste getal. Gaan dan na die grootste. 5, 9, 12.', 'Start with the smallest number. Then go to the biggest. 5, 9, 12.'], { pic: 'bar-chart' }),
  ],
  asks: [
    k(1, ['Watter is meer: 14 of 9?', 'Which is more: 14 or 9?'], '14', ['9', ['Ewe veel', 'The same'], ['Kan nie sê nie', 'Cannot tell']], ['14 is groter as 9.', '14 is bigger than 9.']),
    k(1, ['Watter is minder: 6 of 12?', 'Which is less: 6 or 12?'], '6', ['12', ['Ewe veel', 'The same'], ['Kan nie sê nie', 'Cannot tell']], ['6 is kleiner as 12.', '6 is smaller than 12.']),
    k(1, ['Watter getal kom ná 12?', 'Which number comes after 12?'], '13', ['11', '14', '21'], ['Na 12 kom 13.', 'After 12 comes 13.']),
    k(1, ['Watter getal kom voor 10?', 'Which number comes before 10?'], '9', ['11', '8', '1'], ['Voor 10 kom 9.', 'Before 10 comes 9.']),
    k(2, ['Watter getal is tussen 7 en 9?', 'Which number is between 7 and 9?'], '8', ['6', '10', '79'], ['7, 8, 9.', '7, 8, 9.']),
    k(2, ['Watter een is die grootste: 5, 15 of 12?', 'Which is the biggest: 5, 15 or 12?'], '15', ['5', '12', ['Almal ewe veel', 'All the same']], ['15 is groter as 12 en 5.', '15 is bigger than 12 and 5.']),
    k(2, ['8 is __ 13.', '8 is __ 13.'], ['kleiner as', 'smaller than'], [['groter as', 'greater than'], ['gelyk aan', 'equal to'], ['ná', 'after']], ['8 lê links van 13.', '8 is to the left of 13.']),
    k(2, ['2 meer as 12', '2 more than 12'], '14', ['10', '13', '24'], ['12, 13, 14.', '12, 13, 14.']),
    k(2, ['1 minder as 20', '1 less than 20'], '19', ['21', '18', '10'], ['Een terug van 20 is 19.', 'One back from 20 is 19.']),
    k(3, ['2 minder as 15', '2 less than 15'], '13', ['17', '14', '12'], ['15, 14, 13.', '15, 14, 13.']),
    k(3, ['Rangskik, kleinste eerste: 12, 5, 9', 'Put in order, smallest first: 12, 5, 9'], '5, 9, 12', ['12, 9, 5', '9, 5, 12', '5, 12, 9'], ['5 is kleinste, dan 9, dan 12.', '5 is smallest, then 9, then 12.']),
    k(3, ['Watter getal is tussen 14 en 16?', 'Which number is between 14 and 16?'], '15', ['13', '17', '41'], ['14, 15, 16.', '14, 15, 16.']),
    k(3, ['Ek is groter as 6 en kleiner as 8. Watter getal is ek?', 'I am bigger than 6 and smaller than 8. Which number am I?'], '7', ['6', '8', '9'], ['7 is tussen 6 en 8.', '7 is between 6 and 8.']),
    k(3, ['Sam het 11 albasters. Lisa het 17. Wie het minder?', 'Sam has 11 marbles. Lisa has 17. Who has fewer?'], 'Sam', ['Lisa', ['Ewe veel', 'The same'], ['Kan nie sê nie', 'Cannot tell']], ['11 is kleiner as 17.', '11 is smaller than 17.'], 'blue-circle'),
    k(4, ['Rangskik, grootste eerste: 9, 19, 14', 'Put in order, biggest first: 9, 19, 14'], '19, 14, 9', ['9, 14, 19', '14, 19, 9', '19, 9, 14'], ['19 is groter as 14, en 14 is groter as 9.', '19 is bigger than 14, and 14 is bigger than 9.']),
    k(4, ['Ek is meer as 12 en minder as 14. Watter getal is ek?', 'I am more than 12 and less than 14. Which number am I?'], '13', ['12', '14', '31'], ['13 is tussen 12 en 14.', '13 is between 12 and 14.']),
    k(4, ['2 meer as 18', '2 more than 18'], '20', ['16', '19', '28'], ['18, 19, 20.', '18, 19, 20.']),
    k(5, ['Ek is 2 minder as 11 en 2 meer as 7. Watter getal is ek?', 'I am 2 less than 11 and 2 more than 7. Which number am I?'], '9', ['13', '5', '11'], ['11 − 2 = 9 en 7 + 2 = 9.', '11 − 2 = 9 and 7 + 2 = 9.']),
  ],
};

// ---------- Unit 4: first to tenth ----------
const d4a = {
  svg:
    bg +
    rect(150, 120, 100, 130, '#ffe08a', 4) + rect(30, 160, 100, 90, '#e0e0e0', 4) + rect(270, 190, 100, 60, '#e8b27a', 4) +
    circ(200, 85, 22, '#fcd9b6') + rect(184, 108, 32, 12, '#e53935', 3) +
    circ(80, 128, 22, '#fcd9b6') + rect(64, 150, 32, 10, '#3b82f6', 3) +
    circ(320, 158, 22, '#fcd9b6') + rect(304, 180, 32, 10, '#43a047', 3),
  parts: [
    part('first', 200, 190, ['Eerste', 'First'], ['Die wenner staan op 1. Eerste plek.', 'The winner stands on 1. First place.']),
    part('second', 80, 210, ['Tweede', 'Second'], ['Tweede plek is ná die eerste.', 'Second place comes after first.']),
    part('third', 320, 225, ['Derde', 'Third'], ['Derde plek kom ná die tweede.', 'Third place comes after second.']),
  ],
};
let d4bSvg = bg;
const cols4 = ['#ffe08a', '#d9e8ff', '#d9f2d0', '#ffd9e8', '#d9d9f5', '#f9e6c8', '#d4efe9', '#f6d3d3', '#e7e1ff', '#ffcab3'];
for (let i = 0; i < 10; i++) d4bSvg += house(20 + i * 36, 130, i === 0 ? '#ffd24d' : i === 4 ? '#8ab8ef' : i === 9 ? '#ef8a8a' : cols4[i]);
const d4b = {
  svg: d4bSvg,
  parts: [
    part('h1', 36, 200, ['Eerste huis', 'First house'], ['Ons tel van links. Die eerste huis is geel.', 'We count from the left. The first house is yellow.']),
    part('h5', 36 + 4 * 36, 200, ['Vyfde huis', 'Fifth house'], ['Tel: 1, 2, 3, 4, 5. Die vyfde huis is blou.', 'Count: 1, 2, 3, 4, 5. The fifth house is blue.']),
    part('h10', 36 + 9 * 36, 200, ['Laaste huis', 'Last house'], ['Die tiende huis is ook die laaste een.', 'The tenth house is also the last one.']),
  ],
};
const U4: Unit = {
  id: 'maths-g1-first-to-tenth',
  title: B('Eerste tot tiende', 'First to tenth'),
  blurb: B('Wie is eerste in die ry?', 'Who is first in the line?'),
  pic: '1st-place-medal',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: ordinal numbers (first to tenth)' }],
  pages: [
    pg(['Eerste, tweede, derde', 'First, second, third'], ['Eerste, tweede, derde wys die plek in ’n ry. Die wenner van ’n wedloop is eerste.', 'First, second, third show the place in a line. The winner of a race is first.'], { diagram: d4a, fun: ['In ’n wedloop kry die eerste plek ’n goue medalje.', 'In a race, first place gets a gold medal.'] }),
    pg(['Tot by tiende', 'Up to tenth'], ['Vierde, vyfde, sesde, sewende, agtste, negende, tiende. Die laaste een is aan die einde.', 'Fourth, fifth, sixth, seventh, eighth, ninth, tenth. The last one is at the end.'], { diagram: d4b }),
    pg(['Getal of plek?', 'Number or place?'], ['5 sê hoeveel. Vyfde sê watter een. In ’n ry van 10 is daar tien kinders, maar net een is vyfde.', '5 says how many. Fifth says which one. In a line of 10 there are ten children, but only one is fifth.'], { pic: 'busts-in-silhouette' }),
  ],
  asks: [
    k(1, ['Watter woord beteken die nommer 1 in ’n ry?', 'Which word means number 1 in a line?'], ['eerste', 'first'], [['tweede', 'second'], ['laaste', 'last'], ['tiende', 'tenth']], ['Nommer 1 is die eerste.', 'Number 1 is first.']),
    k(1, ['Watter woord beteken nommer 2?', 'Which word means number 2?'], ['tweede', 'second'], [['eerste', 'first'], ['derde', 'third'], ['laaste', 'last']], ['2 is tweede.', '2 is second.']),
    k(1, ['Watter plek kom ná tweede?', 'Which place comes after second?'], ['derde', 'third'], [['eerste', 'first'], ['vierde', 'fourth'], ['laaste', 'last']], ['Na tweede kom derde.', 'After second comes third.']),
    k(1, ['Watter woord beteken die een heel agter in die ry?', 'Which word means the one at the very back of the line?'], ['laaste', 'last'], [['eerste', 'first'], ['tweede', 'second'], ['middelste', 'middle']], ['Die laaste een is agter.', 'The last one is at the back.']),
    k(2, ['Watter plek is nommer 5?', 'Which place is number 5?'], ['vyfde', 'fifth'], [['eerste', 'first'], ['vierde', 'fourth'], ['sesde', 'sixth']], ['5 is vyfde.', '5 is fifth.']),
    k(2, ['Watter plek is nommer 8?', 'Which place is number 8?'], ['agtste', 'eighth'], [['sesde', 'sixth'], ['sewende', 'seventh'], ['negende', 'ninth']], ['8 is agtste.', '8 is eighth.']),
    k(2, ['Watter plek is nommer 10?', 'Which place is number 10?'], ['tiende', 'tenth'], [['negende', 'ninth'], ['vyfde', 'fifth'], ['eerste', 'first']], ['10 is tiende.', '10 is tenth.']),
    k(2, ['Zola is 4de in die ry. Watter getal is dit?', 'Zola is 4th in the line. Which number is that?'], '4', ['3', '5', '40'], ['4de is nommer 4.', '4th is number 4.']),
    k(2, ['Daar is 6 kinders. Wie is die 6de?', 'There are 6 children. Who is the 6th?'], ['Die laaste kind', 'The last child'], [['Die eerste kind', 'The first child'], ['Die derde kind', 'The third child'], ['Die vyfde kind', 'The fifth child']], ['Die 6de is die laaste.', 'The 6th is the last.']),
    k(3, ['Sam is derde. Wie staan reg agter Sam?', 'Sam is third. Who stands right behind Sam?'], ['Die vierde kind', 'The fourth child'], [['Die tweede kind', 'The second child'], ['Die eerste kind', 'The first child'], ['Die vyfde kind', 'The fifth child']], ['Na derde kom vierde.', 'After third comes fourth.']),
    k(3, ['Mia is 5de. Wie staan reg voor Mia?', 'Mia is 5th. Who stands right in front of Mia?'], ['Die 4de kind', 'The 4th child'], [['Die 6de kind', 'The 6th child'], ['Die 5de kind', 'The 5th child'], ['Die 1ste kind', 'The 1st child']], ['Voor 5de kom 4de.', 'Before 5th comes 4th.']),
    k(3, ['Watter een is “sewende”?', 'Which one is “seventh”?'], ['7de', '7th'], [['6de', '6th'], ['8ste', '8th'], ['17de', '17th']], ['Sewende is nommer 7.', 'Seventh is number 7.']),
    k(3, ['In ’n ry van 10 huise: watter huis is die 9de?', 'In a row of 10 houses: which house is the 9th?'], ['Die een voor die laaste', 'The one before the last'], [['Die laaste een', 'The last one'], ['Die eerste een', 'The first one'], ['Die tweede een', 'The second one']], ['Die 10de is laaste, die 9de is net voor dit.', 'The 10th is last, the 9th is just before it.'], 'house'),
    k(3, ['Ben is 2de. Cara is een plek agter Ben. Watter plek is Cara?', 'Ben is 2nd. Cara is one place behind Ben. Which place is Cara?'], ['derde', 'third'], [['eerste', 'first'], ['tweede', 'second'], ['vierde', 'fourth']], ['Een agter 2de is 3de.', 'One behind 2nd is 3rd.']),
    k(4, ['Thandi is 3de. Sy gaan verby een hardloper. Watter plek is sy nou?', 'Thandi is 3rd. She passes one runner. Which place is she now?'], ['tweede', 'second'], [['derde', 'third'], ['vierde', 'fourth'], ['eerste', 'first']], ['Sy beweeg een plek vorentoe: 2de.', 'She moves one place forward: 2nd.'], 'person-running'),
    k(4, ['10 kinders hardloop. 6 het klaargemaak. Wie kom nou in?', '10 children run. 6 have finished. Who finishes next?'], ['Die sewende', 'The seventh'], [['Die sesde', 'The sixth'], ['Die tiende', 'The tenth'], ['Die vyfde', 'The fifth']], ['Ná sesde kom sewende.', 'After sixth comes seventh.'], 'chequered-flag'),
    k(4, ['Lu is 4de in die ry. Hoeveel kinders staan voor Lu?', 'Lu is 4th in the line. How many children stand in front of Lu?'], '3', ['4', '5', '1'], ['Plek 1, 2 en 3 is voor Lu.', 'Places 1, 2 and 3 are in front of Lu.']),
    k(5, ['Ana is 6de. Zee staan 3 plekke voor Ana. Watter plek is Zee?', 'Ana is 6th. Zee stands 3 places in front of Ana. Which place is Zee?'], ['derde', 'third'], [['negende', 'ninth'], ['tweede', 'second'], ['vierde', 'fourth']], ['6 − 3 = 3.', '6 − 3 = 3.']),
  ],
};

// ---------- Unit 5: tens and ones ----------
const d5a = {
  svg: bg + frame(20, 90, 34, 2, Array(10).fill(RED)) + frame(210, 90, 34, 2, Array(3).fill(BLUE)),
  parts: [
    part('ten', 105, 124, ['Een tien', 'One ten'], ['Die raam is vol: 10.', 'This frame is full: 10.']),
    part('ones', 244, 107, ['Ene', 'Ones'], ['Drie los skyfies: 3 ene.', 'Three loose counters: 3 ones.']),
    part('thirteen', 195, 190, ['Dertien', 'Thirteen'], ['13 is 10 en 3.', '13 is 10 and 3.']),
  ],
};
let d5bSvg = bg;
for (let i = 0; i < 10; i++) d5bSvg += rect(40 + i * 10, 60, 8, 150, '#e8b27a', 2);
d5bSvg += rect(34, 105, 112, 14, '#e53935', 4);
for (let i = 0; i < 6; i++) d5bSvg += rect(210 + i * 24, 120 + (i % 2) * 10, 10, 90 - (i % 2) * 10, '#e8b27a', 2);
const d5b = {
  svg: d5bSvg,
  parts: [
    part('bundle', 90, 80, ['’n Tien', 'A ten'], ['Tien stokkies is vasgebind: een tien.', 'Ten sticks tied together: one ten.']),
    part('band', 90, 112, ['Die band', 'The band'], ['Die band hou die tien bymekaar.', 'The band keeps the ten together.']),
    part('loose', 270, 160, ['Los stokkies', 'Loose sticks'], ['Ses stokkies is oor: 6 ene. Saam is dit 16.', 'Six sticks are left: 6 ones. Together it is 16.']),
  ],
};
const U5: Unit = {
  id: 'maths-g1-tens-and-ones',
  title: B('Tiene en ene', 'Tens and ones'),
  blurb: B('Wat steek in die getalle 11 tot 19?', 'What is hiding inside 11 to 19?'),
  pic: 'wood',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: place value (11 to 19)' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: tens and ones to 19' }],
  pages: [
    pg(['Tien en nog bietjie', 'Ten and a bit more'], ['’n Volle tienraam is 10. 13 is 10 en 3. Die 10 is ’n tien. Die 3 is ene.', 'A full ten-frame is 10. 13 is 10 and 3. The 10 is a ten. The 3 are ones.'], { diagram: d5a }),
    pg(['Bondels stokkies', 'Bundles of sticks'], ['Ons bind 10 stokkies in een bondel. Een bondel en 6 los stokkies is 16.', 'We tie 10 sticks in one bundle. One bundle and 6 loose sticks is 16.'], { diagram: d5b, fun: ['Mense het lank gelede stokkies in tiene gebind om te tel.', 'People long ago tied sticks in tens to count.'] }),
    pg(['Breek die getal', 'Break the number'], ['15 is 10 en 5. 12 is 10 en 2. 19 is 10 en 9. Elke getal van 11 tot 19 is ’n tien en ene.', '15 is 10 and 5. 12 is 10 and 2. 19 is 10 and 9. Every number from 11 to 19 is a ten and some ones.'], { pic: 'input-numbers' }),
  ],
  asks: [
    k(1, ['13 is 10 en hoeveel?', '13 is 10 and how many?'], '3', ['1', '2', '10'], ['13 is 10 en 3.', '13 is 10 and 3.']),
    k(1, ['12 is 10 en __', '12 is 10 and __'], '2', ['12', '1', '20'], ['12 is 10 en 2.', '12 is 10 and 2.']),
    k(1, ['Watter getal is 10 en 4?', 'Which number is 10 and 4?'], '14', ['41', '4', '104'], ['10 en 4 is 14.', '10 and 4 is 14.']),
    k(1, ['Hoeveel is in ’n vol tienraam?', 'How many are in a full ten-frame?'], '10', ['5', '20', '8'], ['Dit is 10.', 'It is 10.']),
    k(2, ['15 = 10 + ?', '15 = 10 + ?'], '5', ['1', '10', '15'], ['15 is 10 en 5.', '15 is 10 and 5.']),
    k(2, ['Watter getal is 10 en 6?', 'Which number is 10 and 6?'], '16', ['61', '6', '15'], ['10 en 6 is 16.', '10 and 6 is 16.']),
    k(2, ['1 bondel en 7 los stokkies. Hoeveel stokkies?', '1 bundle and 7 loose sticks. How many sticks?'], '17', ['71', '10', '7'], ['10 en 7 is 17.', '10 and 7 is 17.']),
    k(2, ['19 is 10 en __', '19 is 10 and __'], '9', ['1', '10', '8'], ['19 is 10 en 9.', '19 is 10 and 9.']),
    k(2, ['10 + 8 = ?', '10 + 8 = ?'], '18', ['81', '8', '108'], ['10 en 8 is 18.', '10 and 8 is 18.']),
    k(3, ['Hoeveel tiene is in 16?', 'How many tens are in 16?'], '1', ['6', '10', '16'], ['16 is een tien en 6 ene.', '16 is one ten and 6 ones.']),
    k(3, ['Hoeveel ene is in 17?', 'How many ones are in 17?'], '7', ['1', '10', '17'], ['17 is 10 en 7 ene.', '17 is 10 and 7 ones.']),
    k(3, ['Watter getal is 10 en 3: 13 of 31?', 'Which number is 10 and 3: 13 or 31?'], '13', ['31', '3', '103'], ['13 is 1 tien en 3 ene.', '13 is 1 ten and 3 ones.']),
    k(3, ['’n Volle raam en ’n raam met 5 skyfies. Watter getal?', 'One full frame and one frame with 5 counters. Which number?'], '15', ['51', '10', '25'], ['10 en 5 is 15.', '10 and 5 is 15.']),
    k(3, ['Watter getal het 1 tien en 9 ene?', 'Which number has 1 ten and 9 ones?'], '19', ['91', '10', '9'], ['1 tien en 9 ene is 19.', '1 ten and 9 ones is 19.']),
    k(4, ['Bou 16 met ’n vol raam. Hoeveel ekstra skyfies?', 'Build 16 with a full frame. How many extra counters?'], '6', ['1', '10', '16'], ['16 is 10 en 6.', '16 is 10 and 6.']),
    k(4, ['Watter is groter: 10 en 8, of 10 en 5?', 'Which is bigger: 10 and 8, or 10 and 5?'], ['10 en 8', '10 and 8'], [['10 en 5', '10 and 5'], ['Ewe groot', 'The same'], ['Kan nie sê nie', 'Cannot tell']], ['18 is groter as 15.', '18 is bigger than 15.']),
    k(4, ['Watter een is waar?', 'Which one is true?'], '14 = 10 + 4', ['14 = 10 + 1', '14 = 4 + 1', '14 = 10 + 10'], ['14 is 10 en 4.', '14 is 10 and 4.']),
    k(5, ['Zoe het een bondel van 10 en 3 los stokkies. Sy kry nog 4 los stokkies. Hoeveel het sy nou?', 'Zoe has one bundle of 10 and 3 loose sticks. She finds 4 more loose sticks. How many does she have now?'], '17', ['14', '7', '13'], ['10 + 3 + 4 = 17.', '10 + 3 + 4 = 17.']),
  ],
};

// ---------- Unit 6: add within 20 ----------
let d6aSvg = bg;
for (let i = 0; i < 5; i++) d6aSvg += circ(40 + i * 28, 120, 12, GREEN);
d6aSvg += rect(190, 118, 24, 4, '#333') + rect(200, 108, 4, 24, '#333');
for (let i = 0; i < 8; i++) d6aSvg += circ(240 + (i % 4) * 28, 100 + Math.floor(i / 4) * 30, 12, BLUE);
d6aSvg += line(40, 175, 350, 175, 3, '#e0a526') + line(40, 168, 40, 182, 3, '#e0a526') + line(350, 168, 350, 182, 3, '#e0a526');
const d6a = {
  svg: d6aSvg,
  parts: [
    part('green', 100, 120, ['5 groen', '5 green'], ['Vyf groen albasters.', 'Five green marbles.']),
    part('blue', 296, 100, ['8 blou', '8 blue'], ['Agt blou albasters.', 'Eight blue marbles.']),
    part('all', 195, 175, ['Saam: 13', 'Altogether: 13'], ['5 + 8 = 13. Die lyn wys alles saam.', '5 + 8 = 13. The line shows all together.']),
  ],
};
const nl6 = numLine(20, 190);
const d6b = {
  svg: bg + nl6.s + circ(nl6.X(8), 190, 7, BLUE) + jump(nl6.X(8), nl6.X(13), 190, RED, 70) + circ(nl6.X(13), 190, 7, RED),
  parts: [
    part('start', nl6.X(8), 222, ['Begin by 8', 'Start at 8'], ['Ons begin by 8.', 'We start at 8.']),
    part('hop', nl6.X(10.5), 140, ['5 spronge', '5 hops'], ['5 spronge vorentoe: 9, 10, 11, 12, 13.', '5 hops forward: 9, 10, 11, 12, 13.']),
    part('end', nl6.X(13), 222, ['Eindig by 13', 'End at 13'], ['8 + 5 = 13.', '8 + 5 = 13.']),
  ],
};
const U6: Unit = {
  id: 'maths-g1-add-within-20',
  title: B('Optel tot 20', 'Adding to 20'),
  blurb: B('Sit groepe saam en kry die antwoord!', 'Put groups together and find the answer!'),
  pic: 'plus',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: addition to 10' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: addition to 20' }],
  pages: [
    pg(['Sit saam', 'Put together'], ['Optel beteken om groepe saam te sit. 5 groen en 8 blou albasters is 13 albasters. Ons skryf 5 + 8 = 13.', 'Adding means putting groups together. 5 green and 8 blue marbles make 13 marbles. We write 5 + 8 = 13.'], { diagram: d6a }),
    pg(['Spring op die lyn', 'Hop on the line'], ['Begin by 8. Spring 5 vorentoe. Jy land op 13. Teken die spronge as jy wil.', 'Start at 8. Hop 5 forward. You land on 13. Draw the hops if you like.'], { diagram: d6b }),
    pg(['Begin by die grootste', 'Start with the bigger one'], ['2 + 9? Begin by 9 en tel 2 aan: 10, 11. Die antwoord is 11. Dit is vinniger.', '2 + 9? Start at 9 and count on 2: 10, 11. The answer is 11. That is faster.'], { pic: 'plus', fun: ['2 + 9 en 9 + 2 het dieselfde antwoord.', '2 + 9 and 9 + 2 have the same answer.'] }),
    pg(['Tekens', 'Signs'], ['+ sê optel. = sê dit is gelyk aan. 4 + 6 = 10.', '+ says add. = says it is equal to. 4 + 6 = 10.'], { pic: 'plus' }),
  ],
  asks: [
    k(1, '3 + 2 = ?', '5', ['6', '1', '4'], ['3 en 2 is 5.', '3 and 2 make 5.']),
    k(1, '4 + 4 = ?', '8', ['6', '7', '9'], ['Dubbel 4 is 8.', 'Double 4 is 8.']),
    k(1, '7 + 1 = ?', '8', ['6', '9', '17'], ['Een meer as 7 is 8.', 'One more than 7 is 8.']),
    k(1, '5 + 5 = ?', '10', ['55', '25', '9'], ['5 en 5 is 10.', '5 and 5 make 10.']),
    k(2, ['Sus het 5 groen en 8 blou albasters. Hoeveel altesaam?', 'Sus has 5 green and 8 blue marbles. How many altogether?'], '13', ['3', '12', '58'], ['5 + 8 = 13.', '5 + 8 = 13.'], 'blue-circle'),
    k(2, '9 + 3 = ?', '12', ['11', '13', '93'], ['Tel 3 aan van 9: 10, 11, 12.', 'Count on 3 from 9: 10, 11, 12.']),
    k(2, '6 + 7 = ?', '13', ['12', '14', '11'], ['6 + 7 = 13.', '6 + 7 = 13.']),
    k(2, ['2 + 9: begin by watter getal?', '2 + 9: start at which number?'], '9', ['2', '11', '7'], ['Begin by die groter getal.', 'Start at the bigger number.']),
    k(2, '8 + 6 = ?', '14', ['13', '15', '86'], ['8 + 6 = 14.', '8 + 6 = 14.']),
    k(3, ['Tom het 12 plakkers. Hy kry 5 meer. Hoeveel nou?', 'Tom has 12 stickers. He gets 5 more. How many now?'], '17', ['7', '16', '18'], ['12 + 5 = 17.', '12 + 5 = 17.']),
    k(3, '5 + ? = 9', '4', ['14', '5', '3'], ['5 en 4 is 9.', '5 and 4 make 9.']),
    k(3, '9 + 9 = ?', '18', ['17', '19', '16'], ['Dubbel 9 is 18.', 'Double 9 is 18.']),
    k(3, ['4 eende en 6 eende swem. Watter som pas?', '4 ducks and 6 ducks swim. Which sum fits?'], '4 + 6 = 10', ['4 − 6 = 10', '4 + 6 = 2', '6 + 6 = 10'], ['Groepe saamsit is optel.', 'Putting groups together is adding.'], 'duck'),
    k(3, '10 + 6 = ?', '16', ['61', '106', '15'], ['10 en 6 is 16.', '10 and 6 make 16.']),
    k(4, ['Lena het 7 rooi en 6 geel krale. Hoeveel krale?', 'Lena has 7 red and 6 yellow beads. How many beads?'], '13', ['1', '12', '14'], ['7 + 6 = 13.', '7 + 6 = 13.']),
    k(4, '8 + ? = 15', '7', ['8', '6', '23'], ['8 + 7 = 15.', '8 + 7 = 15.']),
    k(4, '10 + 7 + 3 = ?', '20', ['10', '19', '21'], ['10 + 7 = 17, en 17 + 3 = 20.', '10 + 7 = 17, and 17 + 3 = 20.']),
    k(5, ['Ali het 9 lekkers. Ma gee hom nog. Nou het hy 16. Hoeveel het Ma gegee?', 'Ali had 9 sweets. Mum gave him some more. Now he has 16. How many did Mum give?'], '7', ['25', '8', '6'], ['9 + 7 = 16.', '9 + 7 = 16.'], 'candy'),
  ],
};

// ---------- Unit 7: subtract within 20 ----------
let d7aSvg = bg;
for (let i = 0; i < 13; i++) {
  const x = 50 + (i % 7) * 46;
  const y = 90 + Math.floor(i / 7) * 60;
  d7aSvg += `<ellipse cx="${x}" cy="${y}" rx="17" ry="12" fill="${i >= 8 ? '#e8e0c0' : '#ffd93d'}" ${S}/>`;
  if (i >= 8) d7aSvg += cross(x, y, 12);
}
const d7a = {
  svg: d7aSvg,
  parts: [
    part('left', 96, 90, ['Wat oorbly', 'What is left'], ['Die geel piesangs bly oor: 8.', 'The yellow bananas are left: 8.']),
    part('gone', 142, 150, ['Weggeneem', 'Taken away'], ['Die deurgekruisde 5 is weggeneem.', 'The 5 crossed out are taken away.']),
    part('all', 326, 90, ['Almal: 13', 'All: 13'], ['Ons het met 13 begin. 13 − 5 = 8.', 'We started with 13. 13 − 5 = 8.']),
  ],
};
const nl7 = numLine(20, 190);
const d7b = {
  svg: bg + nl7.s + circ(nl7.X(13), 190, 7, BLUE) + jump(nl7.X(13), nl7.X(8), 190, RED, 70) + circ(nl7.X(8), 190, 7, RED),
  parts: [
    part('start', nl7.X(13), 222, ['Begin by 13', 'Start at 13'], ['Ons begin by 13.', 'We start at 13.']),
    part('back', nl7.X(10.5), 140, ['5 terug', '5 back'], ['Spring 5 terug: 12, 11, 10, 9, 8.', 'Hop 5 back: 12, 11, 10, 9, 8.']),
    part('end', nl7.X(8), 222, ['Eindig by 8', 'End at 8'], ['13 − 5 = 8.', '13 − 5 = 8.']),
  ],
};
const U7: Unit = {
  id: 'maths-g1-subtract-within-20',
  title: B('Trek af tot 20', 'Subtracting from 20'),
  blurb: B('Haal weg en kyk wat oorbly!', 'Take away and see what is left!'),
  pic: 'minus',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: subtraction to 10' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: subtraction to 20' }],
  pages: [
    pg(['Haal weg', 'Take away'], ['Aftrek beteken om weg te haal. 13 piesangs, 5 word geëet. 8 bly oor. Ons skryf 13 − 5 = 8.', 'Subtracting means taking away. 13 bananas, 5 are eaten. 8 are left. We write 13 − 5 = 8.'], { diagram: d7a }),
    pg(['Spring terug', 'Hop back'], ['Begin by 13. Spring 5 terug. Jy land op 8. Terugtel maak die getal kleiner.', 'Start at 13. Hop 5 back. You land on 8. Counting back makes the number smaller.'], { diagram: d7b }),
    pg(['Hoeveel meer?', 'How many more?'], ['Sus het 13. Tom het 5. Hoeveel meer het Sus? Trek af: 13 − 5 = 8. Sus het 8 meer.', 'Sus has 13. Tom has 5. How many more does Sus have? Subtract: 13 − 5 = 8. Sus has 8 more.'], { pic: 'banana', fun: ['Optel en aftrek is vriende. 8 + 5 = 13, so 13 − 5 = 8.', 'Adding and subtracting are friends. 8 + 5 = 13, so 13 − 5 = 8.'] }),
    pg(['Die onbekende', 'The unknown'], ['Soms weet ons nie die begin nie. Daar was ’n paar appels. Ma gee 8. Nou is daar 13. Trek af: 13 − 8 = 5.', 'Sometimes we do not know the start. There were some apples. Mum gives 8. Now there are 13. Subtract: 13 − 8 = 5.'], { pic: 'red-apple' }),
  ],
  asks: [
    k(1, '5 − 2 = ?', '3', ['7', '2', '4'], ['5 min 2 is 3.', '5 take away 2 is 3.']),
    k(1, '10 − 1 = ?', '9', ['11', '8', '1'], ['Een terug van 10 is 9.', 'One back from 10 is 9.']),
    k(1, '8 − 3 = ?', '5', ['11', '4', '6'], ['8 − 3 = 5.', '8 − 3 = 5.']),
    k(1, '4 − 4 = ?', '0', ['8', '4', '1'], ['As jy alles wegneem, bly niks oor.', 'If you take everything away, nothing is left.']),
    k(2, '13 − 5 = ?', '8', ['18', '7', '9'], ['Tel 5 terug van 13: 8.', 'Count back 5 from 13: 8.']),
    k(2, '12 − 2 = ?', '10', ['14', '11', '9'], ['12 − 2 = 10.', '12 − 2 = 10.']),
    k(2, '15 − 6 = ?', '9', ['21', '8', '10'], ['15 − 6 = 9.', '15 − 6 = 9.']),
    k(2, ['Sus het 14 piesangs. Sy eet 6. Hoeveel bly oor?', 'Sus has 14 bananas. She eats 6. How many are left?'], '8', ['20', '7', '9'], ['14 − 6 = 8.', '14 − 6 = 8.'], 'banana'),
    k(2, '16 − 8 = ?', '8', ['24', '7', '9'], ['Half van 16 is 8.', 'Half of 16 is 8.']),
    k(3, ['Sam het 13 plakkers. Jo het 5. Hoeveel meer het Sam?', 'Sam has 13 stickers. Jo has 5. How many more does Sam have?'], '8', ['18', '9', '7'], ['13 − 5 = 8.', '13 − 5 = 8.']),
    k(3, ['17 − 3: tel terug van 17: 16, 15, __', '17 − 3: count back from 17: 16, 15, __'], '14', ['13', '15', '16'], ['Drie spronge terug: 16, 15, 14.', 'Three hops back: 16, 15, 14.']),
    k(3, '18 − 9 = ?', '9', ['27', '8', '10'], ['9 + 9 = 18.', '9 + 9 = 18.']),
    k(3, ['9 + 5 = 14, so 14 − 5 = ?', '9 + 5 = 14, so 14 − 5 = ?'], '9', ['19', '10', '4'], ['Optel en aftrek is vriende.', 'Adding and subtracting are friends.']),
    k(3, ['Zan het 20 plakkers. Hy gee 12 weg. Hoeveel bly oor?', 'Zan has 20 stickers. He gives 12 away. How many are left?'], '8', ['32', '7', '9'], ['20 − 12 = 8.', '20 − 12 = 8.']),
    k(4, ['Daar is 17 voëls. Party vlieg weg. Nou is 9 oor. Hoeveel het weggevlieg?', 'There are 17 birds. Some fly away. Now 9 are left. How many flew away?'], '8', ['26', '9', '7'], ['17 − 9 = 8.', '17 − 9 = 8.'], 'dove'),
    k(4, ['Nola het appels gehad. Simon gee haar 8. Nou het sy 13. Hoeveel het sy eers gehad?', 'Nola had some apples. Simon gave her 8. Now she has 13. How many did she have at first?'], '5', ['21', '8', '6'], ['13 − 8 = 5.', '13 − 8 = 5.'], 'red-apple'),
    k(4, ['Watter som maak NIE 10 nie?', 'Which sum does NOT make 10?'], '17 − 6', ['15 − 5', '12 − 2', '20 − 10'], ['17 − 6 = 11.', '17 − 6 = 11.']),
    k(5, ['Ek dink aan ’n getal. Ek trek 6 af en kry 9. Wat was my getal?', 'I think of a number. I take away 6 and get 9. What was my number?'], '15', ['3', '14', '16'], ['15 − 6 = 9.', '15 − 6 = 9.']),
  ],
};

// ---------- Unit 8: number combinations ----------
const d8a = {
  svg: bg + frame(60, 90, 56, 2, [...Array(6).fill(RED), ...Array(4).fill(BLUE)]),
  parts: [
    part('red', 116, 118, ['6 rooi', '6 red'], ['Ses rooi skyfies.', 'Six red counters.']),
    part('blue', 256, 174, ['4 blou', '4 blue'], ['Vier blou skyfies.', 'Four blue counters.']),
    part('ten', 200, 230, ['Saam is 10', 'Together 10'], ['6 en 4 maak 10.', '6 and 4 make 10.']),
  ],
};
const ladybird = (x: number, y: number) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="10" fill="#e53935" ${S}/><circle cx="${x - 3}" cy="${y - 2}" r="2" fill="#333"/><circle cx="${x + 4}" cy="${y + 3}" r="2" fill="#333"/>`;
let d8bSvg = bg + `<ellipse cx="110" cy="150" rx="85" ry="50" fill="#9bd98a" ${S}/><ellipse cx="290" cy="150" rx="85" ry="50" fill="#b6e5a4" ${S}/>`;
[[70, 140], [105, 130], [140, 150], [95, 165]].forEach(([x, y]) => (d8bSvg += ladybird(x, y)));
[[250, 140], [290, 130], [325, 150]].forEach(([x, y]) => (d8bSvg += ladybird(x, y)));
const d8b = {
  svg: d8bSvg,
  parts: [
    part('leaf1', 110, 195, ['4 op die eerste blaar', '4 on the first leaf'], ['Vier kewers hier.', 'Four ladybirds here.']),
    part('leaf2', 290, 195, ['3 op die tweede blaar', '3 on the second leaf'], ['Drie kewers hier.', 'Three ladybirds here.']),
    part('seven', 200, 95, ['7 saam', '7 together'], ['4 en 3 maak 7.', '4 and 3 make 7.']),
  ],
};
const U8: Unit = {
  id: 'maths-g1-number-combinations',
  title: B('Getalkombinasies', 'Number combinations'),
  blurb: B('Watter getalle maak saam 10?', 'Which numbers make 10 together?'),
  pic: 'lady-beetle',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: number combinations to 9' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: number combinations to 10' }],
  pages: [
    pg(['Maak 10', 'Make 10'], ['6 en 4 maak 10. 7 en 3 maak 10. 5 en 5 maak 10. Onthou hierdie pare!', '6 and 4 make 10. 7 and 3 make 10. 5 and 5 make 10. Remember these pairs!'], { diagram: d8a }),
    pg(['Breek ’n getal', 'Break a number'], ['7 is 4 en 3. 7 is ook 5 en 2. ’n Getal kan op baie maniere breek.', '7 is 4 and 3. 7 is also 5 and 2. A number can break in many ways.'], { diagram: d8b }),
    pg(['Dubbels', 'Doubles'], ['’n Dubbel is dieselfde getal twee keer. 4 en 4 is 8. Dubbel 4 is 8.', 'A double is the same number twice. 4 and 4 is 8. Double 4 is 8.'], { pic: 'game-die', fun: ['Ses en ses is dubbel 6. Dit is 12 kolletjies op twee dobbelstene.', 'Six and six is double 6. That is 12 dots on two dice.'] }),
    pg(['Familie van getalle', 'Number families'], ['3 + 4 = 7 en 4 + 3 = 7. Dan 7 − 3 = 4 en 7 − 4 = 3. Hulle is een familie.', '3 + 4 = 7 and 4 + 3 = 7. Then 7 − 3 = 4 and 7 − 4 = 3. They are one family.'], { pic: 'busts-in-silhouette' }),
  ],
  asks: [
    k(1, ['Watter paar maak 10?', 'Which pair makes 10?'], ['6 en 4', '6 and 4'], [['5 en 4', '5 and 4'], ['7 en 2', '7 and 2'], ['8 en 1', '8 and 1']], ['6 + 4 = 10.', '6 + 4 = 10.']),
    k(1, ['Wat is dubbel 2?', 'What is double 2?'], '4', ['2', '3', '22'], ['2 + 2 = 4.', '2 + 2 = 4.']),
    k(1, ['Watter paar maak 5?', 'Which pair makes 5?'], ['3 en 2', '3 and 2'], [['3 en 3', '3 and 3'], ['4 en 2', '4 and 2'], ['1 en 5', '1 and 5']], ['3 + 2 = 5.', '3 + 2 = 5.']),
    k(1, '7 = 4 + ?', '3', ['11', '4', '2'], ['4 + 3 = 7.', '4 + 3 = 7.'], 'lady-beetle'),
    k(2, ['Dubbel 4 is __', 'Double 4 is __'], '8', ['4', '6', '44'], ['4 + 4 = 8.', '4 + 4 = 8.']),
    k(2, ['Watter paar maak 9?', 'Which pair makes 9?'], ['5 en 4', '5 and 4'], [['5 en 5', '5 and 5'], ['6 en 4', '6 and 4'], ['7 en 3', '7 and 3']], ['5 + 4 = 9.', '5 + 4 = 9.']),
    k(2, '10 = 3 + ?', '7', ['13', '6', '8'], ['3 + 7 = 10.', '3 + 7 = 10.']),
    k(2, ['Dubbel 5 is __', 'Double 5 is __'], '10', ['5', '8', '15'], ['5 + 5 = 10.', '5 + 5 = 10.']),
    k(2, '8 = 5 + ?', '3', ['13', '4', '2'], ['5 + 3 = 8.', '5 + 3 = 8.']),
    k(3, ['Dubbel 6 is __', 'Double 6 is __'], '12', ['6', '11', '66'], ['6 + 6 = 12.', '6 + 6 = 12.'], 'game-die'),
    k(3, ['7 + 3 = 10, so 3 + 7 = ?', '7 + 3 = 10, so 3 + 7 = ?'], '10', ['4', '9', '73'], ['Die volgorde maak nie saak nie.', 'The order does not matter.']),
    k(3, ['10 − 4 = 6, so 4 + 6 = ?', '10 − 4 = 6, so 4 + 6 = ?'], '10', ['6', '14', '2'], ['4 en 6 is die familie van 10.', '4 and 6 are in the family of 10.']),
    k(3, '9 = 4 + ?', '5', ['13', '4', '6'], ['4 + 5 = 9.', '4 + 5 = 9.']),
    k(3, ['Watter een is ’n dubbel?', 'Which one is a double?'], '7 + 7', ['7 + 8', '7 + 6', '7 + 3'], ['Dieselfde getal twee keer.', 'The same number twice.']),
    k(4, ['2 meer as dubbel 3 is __', '2 more than double 3 is __'], '8', ['6', '9', '12'], ['Dubbel 3 is 6, en 6 + 2 = 8.', 'Double 3 is 6, and 6 + 2 = 8.']),
    k(4, ['Watter paar maak NIE 10 nie?', 'Which pair does NOT make 10?'], ['6 en 3', '6 and 3'], [['7 en 3', '7 and 3'], ['5 en 5', '5 and 5'], ['8 en 2', '8 and 2']], ['6 + 3 = 9.', '6 + 3 = 9.']),
    k(4, ['4 + 3 = 7. Watter som is in dieselfde familie?', '4 + 3 = 7. Which sum is in the same family?'], '7 − 3 = 4', ['7 + 3 = 4', '3 − 4 = 7', '4 − 3 = 7'], ['Die familie is 3, 4 en 7.', 'The family is 3, 4 and 7.']),
    k(5, ['Dubbel van ’n getal is 14. Watter getal is dit?', 'The double of a number is 14. Which number is it?'], '7', ['28', '6', '8'], ['7 + 7 = 14.', '7 + 7 = 14.']),
  ],
};

// ---------- Unit 9: double, half, repeat ----------
let d9aSvg = bg;
for (let i = 0; i < 4; i++) d9aSvg += bike(20 + (i % 2) * 190, 100 + Math.floor(i / 2) * 100);
const d9a = {
  svg: d9aSvg,
  parts: [
    part('bike', 60, 72, ['Een fiets', 'One bicycle'], ['Een fiets het 2 wiele.', 'One bicycle has 2 wheels.']),
    part('wheels', 84, 100, ['2 wiele', '2 wheels'], ['Elke fiets het 2 wiele. Dit is ’n dubbel.', 'Each bicycle has 2 wheels. That is a double.']),
    part('all', 250, 172, ['4 fietse', '4 bicycles'], ['2 + 2 + 2 + 2 = 8 wiele.', '2 + 2 + 2 + 2 = 8 wheels.']),
  ],
};
const d9b = {
  svg:
    bg +
    rect(30, 70, 150, 120, '#ffe4e4', 12) + rect(220, 70, 150, 120, '#e4eeff', 12) +
    [0, 1, 2, 3].map((i) => circ(70 + (i % 2) * 50, 110 + Math.floor(i / 2) * 50, 14, RED)).join('') +
    [0, 1, 2, 3].map((i) => circ(260 + (i % 2) * 50, 110 + Math.floor(i / 2) * 50, 14, BLUE)).join('') +
    line(200, 50, 200, 210, 3, '#e0a526'),
  parts: [
    part('left', 105, 130, ['4', '4'], ['Vier aan hierdie kant.', 'Four on this side.']),
    part('right', 295, 130, ['4', '4'], ['Vier aan daardie kant. Dieselfde!', 'Four on that side. The same!']),
    part('cut', 200, 60, ['Die snit', 'The cut'], ['Halveer 8: twee gelyke dele van 4.', 'Halve 8: two equal parts of 4.']),
  ],
};
const U9: Unit = {
  id: 'maths-g1-double-half-repeat',
  title: B('Verdubbel, halveer, herhaal', 'Double, halve, repeat'),
  blurb: B('Hoeveel wiele het 4 fietse?', 'How many wheels do 4 bicycles have?'),
  pic: 'bicycle',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: repeated addition' }, { grade: 1, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: doubling and halving' }],
  pages: [
    pg(['Verdubbel', 'Double'], ['Verdubbel beteken twee keer so veel. Een fiets het 2 wiele. Vier fietse het 8 wiele.', 'To double means twice as many. One bicycle has 2 wheels. Four bicycles have 8 wheels.'], { diagram: d9a }),
    pg(['Halveer', 'Halve'], ['Halveer beteken in twee gelyke dele deel. Die helfte van 8 is 4.', 'To halve means to split into two equal parts. Half of 8 is 4.'], { diagram: d9b, fun: ['’n Helfte en ’n dubbel is eintlik vriende.', 'A half and a double are really friends.'] }),
    pg(['Dieselfde getal weer', 'The same number again'], ['3 + 3 + 3 is dieselfde getal drie keer. Drie sakke met 5 lekkers elk: 5 + 5 + 5 = 15.', '3 + 3 + 3 is the same number three times. Three bags with 5 sweets each: 5 + 5 + 5 = 15.'], { pic: 'candy' }),
  ],
  asks: [
    k(1, ['Hoeveel wiele het een fiets?', 'How many wheels does one bicycle have?'], '2', ['1', '3', '4'], ['’n Fiets het twee wiele.', 'A bicycle has two wheels.'], 'bicycle'),
    k(1, ['Dubbel 3 is __', 'Double 3 is __'], '6', ['3', '5', '33'], ['3 + 3 = 6.', '3 + 3 = 6.']),
    k(1, ['Die helfte van 6 is __', 'Half of 6 is __'], '3', ['2', '6', '12'], ['3 + 3 = 6.', '3 + 3 = 6.']),
    k(1, '2 + 2 + 2 = ?', '6', ['4', '8', '22'], ['Drie keer 2 is 6.', 'Three twos make 6.']),
    k(2, ['4 fietse. Hoeveel wiele?', '4 bicycles. How many wheels?'], '8', ['4', '6', '10'], ['2 + 2 + 2 + 2 = 8.', '2 + 2 + 2 + 2 = 8.'], 'bicycle'),
    k(2, ['Die helfte van 8 is __', 'Half of 8 is __'], '4', ['16', '2', '8'], ['4 + 4 = 8.', '4 + 4 = 8.']),
    k(2, '3 + 3 + 3 = ?', '9', ['6', '8', '12'], ['Drie keer 3 is 9.', 'Three threes make 9.']),
    k(2, '5 + 5 + 5 = ?', '15', ['10', '20', '55'], ['5, 10, 15.', '5, 10, 15.']),
    k(2, ['Dubbel 7 is __', 'Double 7 is __'], '14', ['7', '12', '21'], ['7 + 7 = 14.', '7 + 7 = 14.']),
    k(3, ['Hoeveel skoene dra 5 kinders?', 'How many shoes do 5 children wear?'], '10', ['5', '7', '12'], ['Elke kind dra 2: 2, 4, 6, 8, 10.', 'Each child wears 2: 2, 4, 6, 8, 10.'], 'running-shoe'),
    k(3, ['Die helfte van 10 is __', 'Half of 10 is __'], '5', ['2', '10', '20'], ['5 + 5 = 10.', '5 + 5 = 10.']),
    k(3, '4 + 4 + 4 = ?', '12', ['8', '16', '44'], ['Drie keer 4 is 12.', 'Three fours make 12.']),
    k(3, ['3 sakke met 5 lekkers elk. Watter som pas?', '3 bags with 5 sweets each. Which sum fits?'], '5 + 5 + 5', ['5 + 3', '3 + 3 + 3', '5 + 5'], ['Drie sakke, 5 in elk.', 'Three bags, 5 in each.'], 'candy'),
    k(3, ['Die helfte van 12 is __', 'Half of 12 is __'], '6', ['24', '10', '4'], ['6 + 6 = 12.', '6 + 6 = 12.']),
    k(4, ['Dubbel 9 is __', 'Double 9 is __'], '18', ['9', '16', '19'], ['9 + 9 = 18.', '9 + 9 = 18.']),
    k(4, ['’n Hond het 4 pote. Hoeveel pote het 3 honde?', 'A dog has 4 legs. How many legs do 3 dogs have?'], '12', ['7', '9', '16'], ['4 + 4 + 4 = 12.', '4 + 4 + 4 = 12.'], 'dog-face'),
    k(4, ['Die helfte van 18 is __', 'Half of 18 is __'], '9', ['36', '8', '6'], ['9 + 9 = 18.', '9 + 9 = 18.']),
    k(4, ['6 vase met 2 blomme elk. Hoeveel blomme?', '6 vases with 2 flowers each. How many flowers?'], '12', ['8', '6', '22'], ['2 + 2 + 2 + 2 + 2 + 2 = 12.', '2 + 2 + 2 + 2 + 2 + 2 = 12.'], 'sunflower'),
    k(5, ['Die helfte van ’n getal is 7. Watter getal is dit?', 'Half of a number is 7. Which number is it?'], '14', ['7', '8', '21'], ['Dubbel 7 is 14.', 'Double 7 is 14.']),
  ],
};

// ---------- Unit 10: share and group ----------
let d10aSvg = bg;
[85, 200, 315].forEach((cx) => {
  d10aSvg += plate(cx, 110);
  [[-14, -10], [14, -10], [-14, 14], [14, 14]].forEach(([dx, dy]) => (d10aSvg += circ(cx + dx, 110 + dy, 9, '#ff9fc4')));
});
d10aSvg += dots(130, 235, 2, 40, 10, '#ff9fc4');
const d10a = {
  svg: d10aSvg,
  parts: [
    part('plate', 85, 160, ['’n Bord', 'A plate'], ['Elke bord kry 4 lekkers. Almal kry ewe veel.', 'Each plate gets 4 sweets. Everyone gets the same.']),
    part('each', 315, 160, ['Ewe veel', 'The same'], ['12 lekkers, 3 borde: 4 elk.', '12 sweets, 3 plates: 4 each.']),
    part('left', 190, 235, ['Oor', 'Left over'], ['Dié 2 lekkers kan nie verdeel word nie: 2 oor.', 'These 2 sweets cannot be shared: 2 left over.']),
  ],
};
const d10b = {
  svg: bg + eggBox(30, 80, 6) + eggBox(150, 80, 6) + eggBox(270, 80, 3),
  parts: [
    part('full1', 78, 112, ['Vol doos', 'Full box'], ['Ses eiers in ’n doos: vol.', 'Six eggs in a box: full.']),
    part('full2', 198, 112, ['Nog ’n vol doos', 'Another full box'], ['2 volle bokse van 6.', '2 full boxes of 6.']),
    part('part', 318, 112, ['Nie vol nie', 'Not full'], ['Net 3 eiers. Ons het nog ’n boks nodig.', 'Only 3 eggs. We still need a box.']),
  ],
};
const U10: Unit = {
  id: 'maths-g1-share-and-group',
  title: B('Deel en groepeer', 'Share and group'),
  blurb: B('Wie kry hoeveel lekkers?', 'Who gets how many sweets?'),
  pic: 'candy',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: grouping and sharing to 10, remainders' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: grouping and sharing to 20' }],
  pages: [
    pg(['Deel eerlik', 'Share fairly'], ['Eerlik deel beteken almal kry ewe veel. 12 lekkers vir 3 kinders: elkeen kry 4.', 'Sharing fairly means everyone gets the same. 12 sweets for 3 children: each gets 4.'], { diagram: d10a }),
    pg(['Wat oorbly', 'What is left over'], ['14 lekkers vir 3 kinders: elkeen kry 4. Daar is 2 oor. Die res is wat oorbly.', '14 sweets for 3 children: each gets 4. There are 2 left over. The remainder is what is left.'], { pic: 'candy', fun: ['Dit gebeur dikwels dat iets oorbly.', 'It often happens that something is left over.'] }),
    pg(['Groepeer', 'Group'], ['Pak 12 appels in sakke van 3. Dit is 4 sakke. Ons maak groepe van dieselfde grootte.', 'Pack 12 apples in bags of 3. That is 4 bags. We make groups of the same size.'], { pic: 'red-apple' }),
    pg(['Nog ’n boks nodig?', 'Need one more box?'], ['15 eiers in bokse van 6. Daar is 2 volle bokse en 3 eiers oor. Ons het 3 bokse nodig as ons al die eiers wil dra.', '15 eggs in boxes of 6. There are 2 full boxes and 3 eggs left. We need 3 boxes if we want to carry all the eggs.'], { diagram: d10b }),
  ],
  asks: [
    k(1, ['Deel 6 lekkers tussen 2 kinders. Hoeveel elk?', 'Share 6 sweets between 2 children. How many each?'], '3', ['2', '4', '12'], ['3 + 3 = 6.', '3 + 3 = 6.'], 'candy'),
    k(1, ['Deel 8 lekkers tussen 2 kinders. Hoeveel elk?', 'Share 8 sweets between 2 children. How many each?'], '4', ['2', '6', '16'], ['4 + 4 = 8.', '4 + 4 = 8.'], 'candy'),
    k(1, ['As ons eerlik deel, kry almal die __ hoeveelheid.', 'When we share fairly, everyone gets the __ amount.'], ['selfde', 'same'], [['grootste', 'biggest'], ['kleinste', 'smallest'], ['verskillende', 'different']], ['Eerlik is ewe veel.', 'Fair means the same.']),
    k(1, ['10 lekkers op 5 borde, ewe veel. Hoeveel op elk?', '10 sweets on 5 plates, the same on each. How many on each?'], '2', ['3', '5', '10'], ['2 + 2 + 2 + 2 + 2 = 10.', '2 + 2 + 2 + 2 + 2 = 10.']),
    k(2, ['12 lekkers vir 3 kinders. Hoeveel elk?', '12 sweets for 3 children. How many each?'], '4', ['3', '9', '36'], ['4 + 4 + 4 = 12.', '4 + 4 + 4 = 12.']),
    k(2, ['10 appels in sakke van 5. Hoeveel sakke?', '10 apples in bags of 5. How many bags?'], '2', ['5', '10', '15'], ['5 + 5 = 10.', '5 + 5 = 10.'], 'red-apple'),
    k(2, ['14 lekkers vir 3 kinders. Hoeveel kry elkeen?', '14 sweets for 3 children. How many does each get?'], '4', ['5', '3', '14'], ['3 × 4 = 12, so 4 elk en 2 bly oor.', '3 × 4 = 12, so 4 each and 2 are left.']),
    k(2, ['14 lekkers vir 3 kinders. Hoeveel is oor?', '14 sweets for 3 children. How many are left over?'], '2', ['4', '3', '0'], ['14 − 12 = 2.', '14 − 12 = 2.']),
    k(2, ['Watter getal kan jy tussen 2 kinders deel met niks oor?', 'Which number can you share between 2 children with nothing left?'], '10', ['7', '9', '11'], ['Net 10 is 5 en 5.', 'Only 10 is 5 and 5.']),
    k(3, ['15 eiers in bokse van 6. Hoeveel volle bokse?', '15 eggs in boxes of 6. How many full boxes?'], '2', ['3', '9', '6'], ['6 + 6 = 12, en 3 eiers bly oor.', '6 + 6 = 12, and 3 eggs are left.'], 'egg'),
    k(3, ['15 eiers in bokse van 6. Hoeveel eiers is oor?', '15 eggs in boxes of 6. How many eggs are left over?'], '3', ['2', '6', '0'], ['15 − 12 = 3.', '15 − 12 = 3.'], 'egg'),
    k(3, ['12 appels in sakke van 3. Hoeveel sakke?', '12 apples in bags of 3. How many bags?'], '4', ['3', '9', '15'], ['3 + 3 + 3 + 3 = 12.', '3 + 3 + 3 + 3 = 12.'], 'red-apple'),
    k(3, ['13 potlode vir 4 kinders. Hoeveel is oor?', '13 pencils for 4 children. How many are left over?'], '1', ['3', '4', '0'], ['4 × 3 = 12, en 13 − 12 = 1.', '4 × 3 = 12, and 13 − 12 = 1.'], 'pencil'),
    k(3, ['17 lekkers vir 5 kinders. Hoeveel kry elkeen?', '17 sweets for 5 children. How many does each get?'], '3', ['2', '4', '12'], ['5 × 3 = 15, en 2 bly oor.', '5 × 3 = 15, and 2 are left.']),
    k(4, ['15 eiers, bokse van 6. Ons wil AL die eiers dra. Hoeveel bokse?', '15 eggs, boxes of 6. We want to carry ALL the eggs. How many boxes?'], '3', ['2', '4', '9'], ['2 bokse is nie genoeg nie. Die 3 oorblywende eiers het ’n derde boks nodig.', '2 boxes are not enough. The 3 left-over eggs need a third box.'], 'egg'),
    k(4, ['16 kinders ry in karre. Elke kar hou 5. Hoeveel karre sodat almal ’n sitplek het?', '16 children ride in cars. Each car holds 5. How many cars so that everyone has a seat?'], '4', ['3', '5', '11'], ['3 karre hou 15. Een kind is oor, so ons het 4 karre nodig.', '3 cars hold 15. One child is left, so we need 4 cars.'], 'automobile'),
    k(4, ['18 lekkers vir 4 kinders. Hoeveel elk, hoeveel oor?', '18 sweets for 4 children. How many each, how many left?'], ['4 elk, 2 oor', '4 each, 2 left'], [['5 elk, 2 oor', '5 each, 2 left'], ['4 elk, 0 oor', '4 each, 0 left'], ['4 elk, 1 oor', '4 each, 1 left']], ['4 × 4 = 16, en 18 − 16 = 2.', '4 × 4 = 16, and 18 − 16 = 2.']),
    k(5, ['20 plakkers vir 6 kinders. Watter antwoord is reg?', '20 stickers for 6 children. Which answer is right?'], ['3 elk, 2 oor', '3 each, 2 left'], [['3 elk, 3 oor', '3 each, 3 left'], ['4 elk, 2 oor', '4 each, 2 left'], ['2 elk, 3 oor', '2 each, 3 left']], ['6 × 3 = 18, en 20 − 18 = 2.', '6 × 3 = 18, and 20 − 18 = 2.']),
  ],
};

export const UNITS_MATHS21: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8, U9, U10];
