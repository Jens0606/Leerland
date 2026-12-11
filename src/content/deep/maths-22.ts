// Deep course "maths", units 11–20 of the ages 6–8 set (Grades 1–2): coins and notes, patterns, position, solids and
// flat shapes, symmetry, time words and the calendar, measuring and sorting, numbers to 200, adding and subtracting
// to 99, and mental maths. Short pages, big pictures, short questions.
import { B, type Ask, type Unit } from './kit';

type P = [string, string];
/** one question: hardness, question, right answer, three wrong answers, why (each as [Afrikaans, English]) */
const k = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  hard,
  q: B(...q),
  a: B(...a),
  wrong: [B(...w[0]), B(...w[1]), B(...w[2])],
  why: B(...why),
  ...(pic ? { pic } : {}),
});
/** a question whose answers are the same in both languages (numbers, amounts) */
const m = (hard: Ask['hard'], q: P, a: string, w: [string, string, string], why: P, pic?: string): Ask =>
  k(hard, q, [a, a], [[w[0], w[0]], [w[1], w[1]], [w[2], w[2]]], why, pic);

// ---- small SVG helpers (400 × 300 space, flat pastel colours, stroke #333 width 2) ----
const S = 'stroke="#333" stroke-width="2"';
const BLUE = '#cfe8ff';
const YEL = '#ffe7a8';
const GRN = '#d3f0d3';
const PNK = '#ffd3d3';
const ORG = '#ffd2a1';
const rect = (x: number, y: number, w: number, h: number, fill: string, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${S} ${extra}/>`;
const circ = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${S}/>`;
const line = (x1: number, y1: number, x2: number, y2: number, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${S} ${extra}/>`;
const poly = (pts: string, fill: string, extra = '') => `<polygon points="${pts}" fill="${fill}" ${S} stroke-linejoin="round" ${extra}/>`;
const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}" ${S} stroke-linejoin="round" ${extra}/>`;
const DASH = 'stroke-dasharray="7 5"';
const part = (id: string, x: number, y: number, naf: string, nen: string, iaf: string, ien: string) => ({
  id, x, y, name: B(naf, nen), info: B(iaf, ien),
});

// 11: coins and notes
const D_COINS = (() => {
  let s = '';
  [[60, '#e8e8e8'], [140, YEL], [220, '#e8e8e8'], [300, YEL]].forEach(([x, f]) => {
    s += circ(x as number, 75, 30, f as string) + `<circle cx="${x}" cy="75" r="22" fill="none" stroke="#999" stroke-width="2"/>`;
  });
  s += rect(30, 150, 150, 90, GRN) + rect(40, 160, 130, 70, 'none', 'stroke="#999"') + circ(105, 195, 20, '#e6f6e6');
  s += rect(215, 150, 150, 90, ORG) + rect(225, 160, 130, 70, 'none', 'stroke="#999"') + circ(290, 195, 20, '#ffe6cc');
  return s;
})();
// 12: a pattern
const D_PATTERN = (() => {
  let s = '';
  [40, 100, 160, 220, 280].forEach((x, i) => (s += i % 2 === 0 ? circ(x, 120, 22, BLUE) : rect(x - 22, 98, 44, 44, ORG)));
  s += rect(318, 98, 44, 44, 'none', DASH);
  s += `<path d="M18 175 L18 190 L122 190 L122 175" fill="none" ${S}/>`;
  s += `<path d="M178 175 L178 190 L282 190 L282 175" fill="none" ${S}/>`;
  return s;
})();
// 13: position
const D_POS = (() => {
  let s = circ(240, 150, 26, PNK);
  s += rect(150, 140, 100, 80, YEL);
  s += circ(175, 114, 26, BLUE);
  s += circ(200, 242, 24, GRN);
  s += circ(320, 205, 22, ORG);
  return s;
})();
// 14: solids and flat shapes
const D_SOLIDS = (() => {
  let s = circ(70, 165, 45, BLUE) + `<path d="M42 145 Q55 128 75 125" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
  s += rect(120, 130, 70, 70, YEL);
  s += poly('120,130 145,110 215,110 190,130', '#fff2c8') + poly('190,130 215,110 215,180 190,200', '#f3d98e');
  s += `<path d="M260 205 L260 135 L340 135 L340 205 A40 12 0 0 1 260 205 Z" fill="${GRN}" ${S}/>`;
  s += `<ellipse cx="300" cy="135" rx="40" ry="12" fill="#e9f8e9" ${S}/>`;
  return s;
})();
const D_FLAT = (() => {
  let s = circ(65, 105, 45, BLUE) + poly('135,150 235,150 185,65', PNK) + rect(270, 60, 85, 85, GRN);
  s += rect(160, 225, 70, 55, YEL) + poly('150,225 240,225 195,185', ORG);
  return s;
})();
// 15: symmetry
const WING = (() => {
  let s = path('M208 130 C 260 40, 350 50, 335 120 C 330 150, 260 150, 208 140 Z', BLUE);
  s += path('M208 145 C 260 150, 320 170, 300 225 C 285 260, 235 230, 208 175 Z', PNK);
  s += circ(290, 95, 14, '#fff') + circ(272, 200, 10, '#fff');
  return s;
})();
const D_BUTTERFLY = (() => {
  let s = `<g>${WING}</g><g transform="translate(400,0) scale(-1,1)">${WING}</g>`;
  s += `<ellipse cx="200" cy="150" rx="9" ry="58" fill="#9a8cc4" ${S}/>`;
  s += `<path d="M196 95 Q185 60 165 50 M204 95 Q215 60 235 50" fill="none" ${S} stroke-linecap="round"/>`;
  s += line(200, 20, 200, 280, `stroke="#e0453a" ${DASH}`);
  return s;
})();
const D_SYM2 = (() => {
  let s = path('M80 175 C 20 130, 25 70, 55 70 C 70 70, 80 82, 80 90 C 80 82, 90 70, 105 70 C 135 70, 140 130, 80 175 Z', PNK);
  s += line(80, 50, 80, 195, `stroke="#e0453a" ${DASH}`);
  s += rect(180, 70, 190, 70, BLUE) + line(170, 105, 380, 105, `stroke="#e0453a" ${DASH}`);
  s += poly('200,165 235,165 235,245 350,245 350,280 200,280', GRN);
  return s;
})();
// 16: the week
const D_WEEK = (() => {
  let s = '';
  for (let i = 0; i < 7; i++) s += rect(15 + i * 54, 110, 50, 80, i < 5 ? BLUE : YEL, 'rx="6"');
  return s;
})();
// 17: balance and pictogram
const D_BALANCE = (() => {
  let s = rect(150, 250, 100, 20, '#e6e6e6') + rect(194, 110, 12, 140, '#e6e6e6');
  s += `<line x1="80" y1="150" x2="320" y2="90" stroke="#333" stroke-width="7" stroke-linecap="round"/>`;
  s += line(80, 150, 50, 205) + line(80, 150, 110, 205) + poly('40,205 120,205 105,220 55,220', '#dcdcdc');
  s += rect(60, 165, 40, 40, PNK);
  s += line(320, 90, 290, 130) + line(320, 90, 350, 130) + poly('280,130 360,130 345,145 295,145', '#dcdcdc');
  s += circ(320, 114, 16, GRN) + circ(200, 110, 9, '#fff');
  return s;
})();
const D_PICTO = (() => {
  let s = rect(20, 30, 360, 200, '#fff');
  [100, 160].forEach((y) => (s += line(20, y, 380, y)));
  s += rect(30, 45, 40, 40, PNK) + rect(30, 115, 40, 40, YEL) + rect(30, 175, 40, 40, ORG);
  s += line(85, 30, 85, 230);
  for (let i = 0; i < 3; i++) s += circ(120 + i * 45, 65, 17, '#f5a3a3');
  for (let i = 0; i < 5; i++) s += `<ellipse cx="${120 + i * 45}" cy="130" rx="19" ry="12" fill="#ffe27a" ${S}/>`;
  for (let i = 0; i < 2; i++) s += circ(120 + i * 45, 195, 17, '#ffb55c');
  s += circ(50, 265, 14, '#eee');
  return s;
})();
// 18: tens and ones, number line to 200
const D_TENS = (() => {
  let s = '';
  for (let r = 0; r < 4; r++) {
    s += rect(40 + r * 30, 80, 20, 100, BLUE);
    for (let i = 1; i < 10; i++) s += line(40 + r * 30, 80 + i * 10, 60 + r * 30, 80 + i * 10, 'stroke-width="1"');
  }
  for (let i = 0; i < 7; i++) s += rect(230 + (i % 4) * 26, 120 + Math.floor(i / 4) * 26, 22, 22, YEL);
  return s;
})();
const D_LINE200 = (() => {
  let s = rect(30, 110, 170, 26, BLUE) + rect(200, 110, 170, 26, GRN) + line(30, 150, 370, 150);
  [30, 115, 200, 285, 370].forEach((x) => (s += line(x, 138, x, 162)));
  return s;
})();
// 19: number line jumps
const D_JUMPS = (() => {
  let s = line(20, 200, 380, 200);
  [20, 80, 140, 200, 260, 320, 380].forEach((x) => (s += line(x, 192, x, 208)));
  s += `<path d="M80 200 Q140 120 200 200" fill="none" stroke="#3a7bd5" stroke-width="4"/>`;
  s += `<path d="M200 200 Q248 130 296 200" fill="none" stroke="#e08a1e" stroke-width="4"/>`;
  s += circ(80, 200, 8, BLUE) + circ(200, 200, 8, YEL) + circ(296, 200, 8, GRN);
  return s;
})();
// 20: a hundred chart (1–50)
const D_CHART = (() => {
  let s = '';
  for (let i = 0; i < 50; i++) {
    const r = Math.floor(i / 10), c = i % 10;
    const hi = c === 6 && r >= 1 && r <= 3;
    s += `<rect x="${50 + c * 30}" y="${60 + r * 30}" width="30" height="30" fill="${hi ? '#ffd98a' : '#ffffff'}" stroke="#7a7a7a" stroke-width="1"/>`;
  }
  s += `<rect x="50" y="60" width="300" height="150" fill="none" ${S}/>`;
  return s;
})();

// ================= 11 =================
const u11: Unit = {
  id: 'maths-g1-coins-and-notes',
  title: B('Munte en note', 'Coins and notes'),
  blurb: B('Wat kan jy by die snoepwinkel koop?', 'What can you buy at the tuck shop?'),
  pic: 'coin',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: money (coins and notes), problems to R10' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: money to R20' }],
  pages: [
    {
      title: B('Munte', 'Coins'),
      text: B(
        'Geld het munte en note. Ons munte is 5c, 10c, 20c, 50c, R1, R2 en R5. Die c is vir sent.',
        'Money has coins and notes. Our coins are 5c, 10c, 20c, 50c, R1, R2 and R5. The c is for cents.',
      ),
      diagram: {
        svg: D_COINS,
        parts: [
          part('c10', 60, 75, '10c', '10c', 'Dit is tien sent.', 'This is ten cents.'),
          part('c50', 140, 75, '50c', '50c', 'Dit is vyftig sent.', 'This is fifty cents.'),
          part('r1', 220, 75, 'R1', 'R1', 'Dit is een rand.', 'This is one rand.'),
          part('r5', 300, 75, 'R5', 'R5', 'Dit is vyf rand.', 'This is five rand.'),
          part('n10', 105, 195, 'R10-noot', 'R10 note', 'Dit is tien rand.', 'This is ten rand.'),
          part('n20', 290, 195, 'R20-noot', 'R20 note', 'Dit is twintig rand.', 'This is twenty rand.'),
        ],
      },
      fun: B("'n Rand is 100 sent werd.", 'One rand is worth 100 cents.'),
    },
    {
      title: B('Note', 'Notes'),
      text: B(
        "'n Noot is papiergeld. Ons het R10- en R20-note. 'n R20-noot is meer werd as 'n R10-noot.",
        'A note is paper money. We have R10 and R20 notes. A R20 note is worth more than a R10 note.',
      ),
      pic: 'dollar-banknote',
    },
    {
      title: B('Geld tel', 'Counting money'),
      text: B(
        "Tel die waardes bymekaar. R5 en R2 is R7. Kleingeld is die geld wat jy terugkry. Jy betaal R10 vir 'n speelding van R6. Jou kleingeld is R4.",
        'Add the values. R5 and R2 make R7. Change is the money you get back. You pay R10 for a R6 toy. Your change is R4.',
      ),
      pic: 'shopping-cart',
    },
  ],
  asks: [
    m(1, ['Watter munt is die meeste werd?', 'Which coin is worth the most?'], 'R5', ['R2', 'R1', '50c'], ['R5 is vyf rand.', 'R5 is five rand, more than the others.']),
    m(1, ['Watter een is \'n noot?', 'Which one is a note?'], 'R20', ['R5', 'R2', 'R1'], ['R20 is papiergeld.', 'R20 is paper money.']),
    k(1, ['Waarvoor staan die c in 50c?', 'What does the c in 50c mean?'], ['Sent', 'Cents'], [['Rand', 'Rand'], ['Munt', 'Coin'], ['Tel', 'Count']], ['c is vir sent.', 'The c is for cents.']),
    m(1, ['Hoeveel is R5 + R2?', 'How much is R5 + R2?'], 'R7', ['R3', 'R6', 'R10'], ['5 en 2 is 7.', '5 and 2 make 7.']),
    m(2, ['Hoeveel is 10c + 10c?', 'How much is 10c + 10c?'], '20c', ['10c', '30c', '15c'], ['10 en 10 is 20.', '10 and 10 make 20.']),
    m(2, ['Hoeveel is R5 + R5?', 'How much is R5 + R5?'], 'R10', ['R5', 'R55', 'R7'], ['5 en 5 is 10.', '5 and 5 make 10.']),
    k(2, ['Watter twee munte maak R7?', 'Which two coins make R7?'], ['R5 en R2', 'R5 and R2'], [['R5 en R1', 'R5 and R1'], ['R2 en R2', 'R2 and R2'], ['R5 en R5', 'R5 and R5']], ['R5 en R2 is R7.', 'R5 and R2 make R7.']),
    m(2, ['Watter munt is meer werd as R2?', 'Which coin is worth more than R2?'], 'R5', ['R1', '50c', '20c'], ['R5 is meer as R2.', 'R5 is more than R2.']),
    m(2, ['Watter een is die minste werd?', 'Which is worth the least?'], '5c', ['10c', '20c', '50c'], ['5c is die kleinste bedrag.', '5c is the smallest amount.']),
    m(3, ['Twee R10-note is hoeveel werd?', 'Two R10 notes are worth how much?'], 'R20', ['R10', 'R12', 'R100'], ['10 en 10 is 20.', '10 and 10 make 20.']),
    m(3, ["'n Speelding kos R6. Jy betaal R10. Wat is die kleingeld?", 'A toy costs R6. You pay R10. What is the change?'], 'R4', ['R16', 'R6', 'R5'], ['10 min 6 is 4.', '10 take away 6 is 4.'], 'teddy-bear'),
    k(3, ["'n Speelding kos R7. Jy het R5 en R2. Is dit genoeg?", 'A toy costs R7. You have R5 and R2. Is it enough?'], ['Ja, presies R7', 'Yes, exactly R7'], [['Nee, R1 te min', 'No, R1 short'], ['Nee, R2 te min', 'No, R2 short'], ['Ja, R3 oor', 'Yes, R3 left']], ['5 en 2 is 7.', 'R5 and R2 make R7.'], 'teddy-bear'),
    m(3, ["Jy het R5. 'n Appel kos R3. Wat is die kleingeld?", 'You have R5. An apple costs R3. What is the change?'], 'R2', ['R8', 'R3', 'R5'], ['5 min 3 is 2.', '5 take away 3 is 2.'], 'red-apple'),
    k(3, ['Watter munte maak 30c?', 'Which coins make 30c?'], ['20c en 10c', '20c and 10c'], [['20c en 5c', '20c and 5c'], ['10c en 5c', '10c and 5c'], ['50c en 10c', '50c and 10c']], ['20 en 10 is 30.', '20 and 10 make 30.']),
    m(3, ['Jy het R10 en spandeer R7. Wat is die kleingeld?', 'You have R10 and spend R7. What is the change?'], 'R3', ['R17', 'R7', 'R4'], ['10 min 7 is 3.', '10 take away 7 is 3.']),
    m(4, ['Hoeveel 50c-munte maak R1?', 'How many 50c coins make R1?'], '2', ['1', '5', '10'], ['R1 is 100c. 50c en 50c is 100c.', 'R1 is 100c. 50c and 50c make 100c.']),
    m(4, ["'n Lekker kos R4 en 'n speelding R3. Jy betaal R10. Kleingeld?", 'A sweet costs R4 and a toy R3. You pay R10. Change?'], 'R3', ['R7', 'R13', 'R6'], ['4 en 3 is 7. 10 min 7 is 3.', '4 and 3 make 7. 10 take away 7 is 3.'], 'candy'),
    k(4, ['Watter munte maak R7 met die minste munte?', 'Which coins make R7 with the fewest coins?'], ['R5 en R2', 'R5 and R2'], [['R2, R2, R2 en R1', 'R2, R2, R2 and R1'], ['R5, R1 en R1', 'R5, R1 and R1'], ['R1 sewe keer', 'R1 seven times']], ['Twee munte is die minste.', 'Two coins is the fewest.']),
    m(5, ['Sipho betaal R20 vir \'n speelding van R13. Kleingeld?', 'Sipho pays R20 for a R13 toy. What is the change?'], 'R7', ['R17', 'R13', 'R33'], ['20 min 13 is 7.', '20 take away 13 is 7.']),
  ],
};

// ================= 12 =================
const u12: Unit = {
  id: 'maths-g1-patterns',
  title: B('Patrone', 'Patterns'),
  blurb: B('Kyk wat herhaal en sê wat volgende kom.', 'Spot what repeats and say what comes next.'),
  pic: 'zebra',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Mathematics', topic: 'Patterns, Functions and Algebra: copy and extend patterns' }, { grade: 1, term: 3, subject: 'Mathematics', topic: 'Patterns, Functions and Algebra: number patterns to 80' }],
  pages: [
    {
      title: B("Wat is 'n patroon?", 'What is a pattern?'),
      text: B(
        "'n Patroon herhaal. Sirkel, vierkant, sirkel, vierkant. Soek die deel wat weer en weer kom.",
        'A pattern repeats. Circle, square, circle, square. Look for the part that comes again and again.',
      ),
      diagram: {
        svg: D_PATTERN,
        parts: [
          part('p1', 40, 120, 'Sirkel', 'Circle', 'Die patroon begin met die sirkel.', 'The pattern starts with the circle.'),
          part('p2', 100, 120, 'Vierkant', 'Square', 'Na die sirkel kom die vierkant.', 'After the circle comes the square.'),
          part('p3', 160, 120, 'Weer', 'Again', 'Hier begin die patroon van vooraf.', 'Here the pattern starts again.'),
          part('p4', 340, 120, 'Wat volg?', 'What next?', 'Na die sirkel kom die vierkant.', 'After a circle comes a square.'),
        ],
      },
    },
    {
      title: B('Patrone rondom ons', 'Patterns around us'),
      text: B(
        'Patrone is in krale, matte en vlindervlerke. Sebras het strepe. Kyk of jy patrone sien.',
        'Patterns are in beads, mats and butterfly wings. Zebras have stripes. See if you can spot patterns.',
      ),
      pic: 'zebra',
      fun: B('Ndebele-huise het helderkleurige patrone.', 'Ndebele houses have brightly painted patterns.'),
    },
    {
      title: B('Getalpatrone', 'Number patterns'),
      text: B(
        'Getalle maak ook patrone. 2, 4, 6, 8: ons tel elke keer 2 by. 5, 10, 15: ons tel elke keer 5 by.',
        'Numbers make patterns too. 2, 4, 6, 8: we add 2 each time. 5, 10, 15: we add 5 each time.',
      ),
      pic: 'keycap-10',
    },
  ],
  asks: [
    k(1, ['Wat kom volgende: rooi, blou, rooi, blou, ?', 'What comes next: red, blue, red, blue, ?'], ['Rooi', 'Red'], [['Blou', 'Blue'], ['Groen', 'Green'], ['Swart', 'Black']], ['Rooi en blou wissel af.', 'Red and blue take turns.']),
    k(1, ['Wat kom volgende: sirkel, vierkant, sirkel, vierkant, sirkel, ?', 'What comes next: circle, square, circle, square, circle, ?'], ['Vierkant', 'Square'], [['Sirkel', 'Circle'], ['Driehoek', 'Triangle'], ['Ster', 'Star']], ['Die vierkant volg op die sirkel.', 'The square follows the circle.']),
    m(1, ['Wat kom volgende: 1, 2, 1, 2, 1, ?', 'What comes next: 1, 2, 1, 2, 1, ?'], '2', ['1', '3', '4'], ['1 en 2 wissel af.', '1 and 2 take turns.']),
    k(1, ['Wat doen \'n patroon?', 'What does a pattern do?'], ['Dit herhaal', 'It repeats'], [['Dit verander elke keer', 'It changes every time'], ['Dit het geen orde nie', 'It has no order'], ['Dit is altyd \'n getal', 'It is always a number']], ["'n Patroon herhaal.", 'A pattern repeats.']),
    m(2, ['Watter getal kom volgende: 2, 4, 6, 8, ?', 'Which number comes next: 2, 4, 6, 8, ?'], '10', ['9', '12', '7'], ['Ons tel 2 by.', 'We add 2.']),
    m(2, ['Watter getal kom volgende: 5, 10, 15, ?', 'Which number comes next: 5, 10, 15, ?'], '20', ['16', '25', '17'], ['Ons tel 5 by.', 'We add 5.']),
    m(2, ['Watter getal kom volgende: 10, 20, 30, ?', 'Which number comes next: 10, 20, 30, ?'], '40', ['31', '50', '25'], ['Ons tel 10 by.', 'We add 10.']),
    k(2, ['Wat kom volgende: driehoek, driehoek, sirkel, driehoek, driehoek, ?', 'What comes next: triangle, triangle, circle, triangle, triangle, ?'], ['Sirkel', 'Circle'], [['Driehoek', 'Triangle'], ['Vierkant', 'Square'], ['Ster', 'Star']], ['Twee driehoeke, dan \'n sirkel.', 'Two triangles, then a circle.']),
    m(2, ['Watter getal ontbreek: 10, 20, ?, 40', 'Which number is missing: 10, 20, ?, 40'], '30', ['25', '35', '50'], ['Ons tel 10 by.', 'We add 10.']),
    m(3, ['Watter getal kom volgende: 1, 3, 5, 7, ?', 'Which number comes next: 1, 3, 5, 7, ?'], '9', ['8', '10', '11'], ['Ons tel 2 by.', 'We add 2.']),
    k(3, ['Wat kom volgende: rooi, rooi, blou, rooi, rooi, blou, rooi, rooi, ?', 'What comes next: red, red, blue, red, red, blue, red, red, ?'], ['Blou', 'Blue'], [['Rooi', 'Red'], ['Groen', 'Green'], ['Geel', 'Yellow']], ['Na twee rooi kom een blou.', 'After two reds comes one blue.']),
    m(3, ['Hoeveel tel ons elke keer by: 5, 10, 15, 20?', 'How much do we add each time: 5, 10, 15, 20?'], '5', ['10', '4', '1'], ['Elke sprong is 5.', 'Each jump is 5.']),
    m(3, ['Hoeveel verskillende vorms herhaal: sirkel, vierkant, driehoek, sirkel, vierkant, driehoek?', 'How many different shapes repeat: circle, square, triangle, circle, square, triangle?'], '3', ['2', '6', '1'], ['Sirkel, vierkant, driehoek herhaal.', 'Circle, square, triangle repeats.']),
    k(3, ['Watter een is \'n patroon?', 'Which one is a pattern?'], ['Ster, maan, ster, maan', 'Star, moon, star, moon'], [['Hond, kat, voël, vis', 'Dog, cat, bird, fish'], ['Boom, kar, bal, hoed', 'Tree, car, ball, hat'], ['1, 7, 3, 9', '1, 7, 3, 9']], ['Ster en maan herhaal.', 'Star and moon repeat.']),
    m(3, ['Watter getal kom volgende: 15, 20, 25, ?', 'Which number comes next: 15, 20, 25, ?'], '30', ['26', '35', '29'], ['Ons tel 5 by.', 'We add 5.']),
    m(4, ['Watter getal kom volgende: 20, 18, 16, 14, ?', 'Which number comes next: 20, 18, 16, 14, ?'], '12', ['16', '13', '10'], ['Ons trek 2 af.', 'We take away 2.']),
    m(4, ['Watter patroon gaan op in tiene?', 'Which pattern goes up in tens?'], '10, 20, 30, 40', ['1, 2, 3, 4', '2, 4, 6, 8', '5, 10, 15, 20'], ['Elke keer 10 meer.', 'Each time 10 more.']),
    k(4, ['Die patroon is: sirkel, sirkel, vierkant. Wat is die 6de vorm?', 'The pattern is circle, circle, square. What is the 6th shape?'], ['Vierkant', 'Square'], [['Sirkel', 'Circle'], ['Driehoek', 'Triangle'], ['Ster', 'Star']], ['Die 3de en 6de is vierkante.', 'The 3rd and 6th are squares.']),
    k(5, ['Die patroon is: rooi, blou, blou, rooi, blou, blou. Watter kleur is die 9de?', 'The pattern is red, blue, blue, red, blue, blue. What colour is the 9th?'], ['Blou', 'Blue'], [['Rooi', 'Red'], ['Groen', 'Green'], ['Geel', 'Yellow']], ['Die 3de, 6de en 9de is blou.', 'The 3rd, 6th and 9th are blue.']),
  ],
};

// ================= 13 =================
const u13: Unit = {
  id: 'maths-g1-position-and-direction',
  title: B('Posisie en rigting', 'Position and direction'),
  blurb: B('Bo-op, onder, links, regs: waar is dit?', 'On top, under, left, right: where is it?'),
  pic: 'compass',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Mathematics', topic: 'Space and Shape (Geometry): position and direction' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Space and Shape (Geometry): give and follow directions' }],
  pages: [
    {
      title: B('Waar is dit?', 'Where is it?'),
      text: B(
        'Ons sê waar iets is. Die bal is bo-op die boks. Een bal is voor, een is agter en een is langsaan.',
        'We say where things are. A ball is on top of the box. One ball is in front, one is behind and one is next to it.',
      ),
      diagram: {
        svg: D_POS,
        parts: [
          part('top', 175, 112, 'Bo-op', 'On top', 'Die bal sit bo-op die boks.', 'This ball sits on top of the box.'),
          part('behind', 258, 150, 'Agter', 'Behind', 'Die boks versteek amper hierdie bal.', 'The box hides most of this ball.'),
          part('front', 200, 242, 'Voor', 'In front', 'Hierdie bal is voor die boks.', 'This ball is in front of the box.'),
          part('next', 320, 205, 'Langsaan', 'Next to', 'Hierdie bal is langsaan die boks.', 'This ball is next to the box.'),
        ],
      },
    },
    {
      title: B('Links en regs', 'Left and right'),
      text: B(
        'Staan reg en kyk voor. Jou linkerhand is aan die linkerkant. Jou regterhand is aan die regterkant.',
        'Stand up and look to the front. Your left hand is on the left side. Your right hand is on the right side.',
      ),
      pic: 'raised-hand',
    },
    {
      title: B('Volg aanwysings', 'Follow directions'),
      text: B(
        'Aanwysings sê waarheen jy moet gaan. Loop vorentoe. Draai links. Draai regs. Gaan op of af.',
        'Directions tell you where to go. Walk forward. Turn left. Turn right. Go up or down.',
      ),
      pic: 'footprints',
      fun: B('Links en regs hang af van na watter kant jy kyk.', 'Left and right depend on which way you face.'),
    },
  ],
  asks: [
    k(1, ['Die kat sit bo-op die boks. Waar is die kat?', 'The cat sits on top of the box. Where is the cat?'], ['Op die boks', 'On the box'], [['Onder die boks', 'Under the box'], ['Agter die boks', 'Behind the box'], ['Langsaan die boks', 'Next to the box']], ['Bo-op is op die boks.', 'On top means on the box.'], 'cat'),
    k(1, ['Wat is die teenoorgestelde van voor?', 'What is the opposite of in front?'], ['Agter', 'Behind'], [['Langsaan', 'Next to'], ['Onder', 'Under'], ['Links', 'Left']], ['Voor en agter is teenoorgesteld.', 'In front and behind are opposites.']),
    k(1, ['Wat is die teenoorgestelde van links?', 'What is the opposite of left?'], ['Regs', 'Right'], [['Op', 'Up'], ['Af', 'Down'], ['Voor', 'Front']], ['Links en regs is teenoorgesteld.', 'Left and right are opposites.']),
    k(1, ['Wat is die teenoorgestelde van op?', 'What is the opposite of up?'], ['Af', 'Down'], [['Oor', 'Over'], ['Links', 'Left'], ['Agter', 'Behind']], ['Op en af is teenoorgesteld.', 'Up and down are opposites.']),
    k(2, ['Wat is die teenoorgestelde van bo-op?', 'What is the opposite of on top?'], ['Onder', 'Under'], [['Langsaan', 'Next to'], ['Agter', 'Behind'], ['Links', 'Left']], ['Bo-op en onder is teenoorgesteld.', 'On top and under are opposites.']),
    k(2, ['Watter woord beteken langsaan?', 'Which word means beside?'], ['Langsaan', 'Next to'], [['Onder', 'Under'], ['Bo-op', 'On top'], ['Agter', 'Behind']], ['Langsaan is langs iets.', 'Next to is by the side of something.']),
    k(2, ['Jy staan in \'n ry. Thabo is voor jou. Waar is jy?', 'You stand in a line. Thabo is in front of you. Where are you?'], ['Agter hom', 'Behind him'], [['Voor hom', 'In front of him'], ['Bo-op hom', 'On top of him'], ['Onder hom', 'Under him']], ['Jy is agter hom.', 'You are behind him.']),
    k(2, ['Sit die potlood in die boks. Waar is die potlood?', 'Put the pencil in the box. Where is the pencil?'], ['In die boks', 'Inside the box'], [['Op die boks', 'On the box'], ['Onder die boks', 'Under the box'], ['Agter die boks', 'Behind the box']], ['In beteken binne.', 'In means inside.']),
    k(2, ['Watter een is NIE \'n posisiewoord nie?', 'Which one is NOT a position word?'], ['Rooi', 'Red'], [['Onder', 'Under'], ['Agter', 'Behind'], ['Langsaan', 'Next to']], ['Rooi is \'n kleur.', 'Red is a colour.']),
    k(3, ['Anele kyk na die deur. Die venster is aan haar regterhand. Watter kant is dit?', 'Anele faces the door. The window is by her right hand. Which side is it?'], ['Regs', 'Right'], [['Links', 'Left'], ['Voor', 'Front'], ['Agter', 'Back']], ['Regterhand beteken regs.', 'Right hand means right.']),
    k(3, ['Die boek is bo-op die tafel. Die pen is onder die tafel. Wat is hoër?', 'The book is on top of the table. The pen is under the table. Which is higher?'], ['Die boek', 'The book'], [['Die pen', 'The pen'], ['Hulle is ewe hoog', 'They are the same height'], ['Die vloer', 'The floor']], ['Bo-op is hoër as onder.', 'On top is higher than under.'], 'books'),
    k(3, ['Thabo is eerste in die ry. Naledi is agter hom. Wie is heel agter?', 'Thabo is first in the line. Naledi is behind him. Who is at the back?'], ['Naledi', 'Naledi'], [['Thabo', 'Thabo'], ['Albei', 'Both'], ['Niemand', 'Nobody']], ['Sy staan agter hom.', 'She stands behind him.']),
    k(3, ['Die bus is links van die kar. Die vragmotor is regs van die kar. Wat is in die middel?', 'The bus is left of the car. The truck is right of the car. Which is in the middle?'], ['Die kar', 'The car'], [['Die bus', 'The bus'], ['Die vragmotor', 'The truck'], ['Geeneen', 'None of them']], ['Die kar is tussen die twee.', 'The car is between the other two.'], 'automobile'),
    k(3, ['Kat, hond en voël staan van links na regs. Wie is heel regs?', 'Cat, dog and bird stand from left to right. Which is at the right end?'], ['Die voël', 'The bird'], [['Die kat', 'The cat'], ['Die hond', 'The dog'], ['Die middelste een', 'The one in the middle']], ['Die laaste van links is regs.', 'The last one from the left is on the right.']),
    k(4, ['Kat, hond en voël staan van links na regs. Wie is in die middel?', 'Cat, dog and bird stand from left to right. Which one is in the middle?'], ['Die hond', 'The dog'], [['Die kat', 'The cat'], ['Die voël', 'The bird'], ['Almal', 'All three']], ['Die hond is tussen die ander twee.', 'The dog is between the other two.']),
    k(4, ['Die bus is agter die taxi. Die taxi is agter die kar. Wie is heel voor?', 'The bus is behind the taxi. The taxi is behind the car. Which is at the very front?'], ['Die kar', 'The car'], [['Die taxi', 'The taxi'], ['Die bus', 'The bus'], ['Hulle is langs mekaar', 'They are side by side']], ['Die kar het niks voor hom nie.', 'Nothing is in front of the car.'], 'minibus'),
    k(4, ['Die son is bokant die boom. Die boom is bokant die gras. Wat is die laagste?', 'The sun is above the tree. The tree is above the grass. Which is the lowest?'], ['Die gras', 'The grass'], [['Die boom', 'The tree'], ['Die son', 'The sun'], ['Die lug', 'The sky']], ['Die gras is onder die boom en die son.', 'The grass is under the tree and the sun.'], 'deciduous-tree'),
    k(5, ['Ann is links van Ben. Ben is links van Chloe. Wie staan heel regs?', 'Ann is left of Ben. Ben is left of Chloe. Who stands furthest right?'], ['Chloe', 'Chloe'], [['Ann', 'Ann'], ['Ben', 'Ben'], ['Niemand', 'Nobody']], ['Van links: Ann, Ben, Chloe.', 'From the left: Ann, Ben, Chloe.']),
    k(2, ['Watter rigting is op?', 'Which way is up?'], ['Na die lug', 'Towards the sky'], [['Na die grond', 'Towards the ground'], ['Na links', 'To the left'], ['Na regs', 'To the right']], ['Op wys na die lug.', 'Up points to the sky.']),
  ],
};

// ================= 14 =================
const u14: Unit = {
  id: 'maths-g1-solids-and-flat-shapes',
  title: B('Balvorms, boksvorms en plat vorms', 'Ball shapes, box shapes and flat shapes'),
  blurb: B('Wat rol, wat gly en hoeveel sye het dit?', 'What rolls, what slides and how many sides?'),
  pic: 'soccer-ball',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Mathematics', topic: 'Space and Shape (Geometry): 2-D shapes (circles, triangles, squares)' }, { grade: 1, term: 3, subject: 'Mathematics', topic: 'Space and Shape (Geometry): 3-D objects (ball and box shapes)' }],
  pages: [
    {
      title: B('Bal, boks en blik', 'Ball, box and tin'),
      text: B(
        "'n Bal is 'n balvorm. 'n Dosie is 'n boksvorm. 'n Blik is rond en het plat bo- en onderkante.",
        'A ball is a ball shape. A cereal box is a box shape. A tin is round and has a flat top and bottom.',
      ),
      diagram: {
        svg: D_SOLIDS,
        parts: [
          part('ball', 70, 165, 'Balvorm', 'Ball shape', "Dit is rond oral. Dit kan rol.", 'It is round all over. It can roll.'),
          part('box', 155, 165, 'Boksvorm', 'Box shape', 'Dit het plat kante. Dit kan gly en stapel.', 'It has flat sides. It can slide and stack.'),
          part('tin', 300, 175, 'Blik', 'Tin', 'Dit kan rol op sy sy en stapel op sy bokant.', 'It rolls on its side and stacks on its top.'),
        ],
      },
    },
    {
      title: B('Rol, gly, stapel', 'Roll, slide, stack'),
      text: B(
        "'n Bal rol, maar jy kan nie bal op bal stapel nie. 'n Boks gly en stapel mooi.",
        'A ball rolls, but you cannot stack balls well. A box slides and stacks nicely.',
      ),
      pic: 'soccer-ball',
      fun: B("'n Wiel is rond sodat dit goed rol.", 'A wheel is round so that it rolls well.'),
    },
    {
      title: B('Plat vorms', 'Flat shapes'),
      text: B(
        "'n Sirkel is rond. 'n Driehoek het 3 reguit sye. 'n Vierkant het 4 reguit sye wat ewe lank is.",
        'A circle is round. A triangle has 3 straight sides. A square has 4 straight sides that are all the same length.',
      ),
      diagram: {
        svg: D_FLAT,
        parts: [
          part('circle', 65, 105, 'Sirkel', 'Circle', 'Dit het geen reguit sye nie.', 'It has no straight sides.'),
          part('tri', 185, 125, 'Driehoek', 'Triangle', 'Dit het 3 reguit sye.', 'It has 3 straight sides.'),
          part('sq', 312, 102, 'Vierkant', 'Square', 'Dit het 4 reguit sye.', 'It has 4 straight sides.'),
          part('roof', 195, 213, 'Dak', 'Roof', "Die dak van die huis is 'n driehoek.", 'The roof of the house is a triangle.'),
          part('wall', 195, 255, 'Muur', 'Wall', "Die muur van die huis is 'n vierkant.", 'The wall of the house is a square.'),
        ],
      },
    },
  ],
  asks: [
    k(1, ["Watter een is 'n balvorm?", 'Which one is a ball shape?'], ['Sokkerbal', 'Football'], [['Boek', 'Book'], ['Baksteen', 'Brick'], ['Dosie', 'Cereal box']], ["'n Sokkerbal is rond oral.", 'A football is round all over.']),
    m(1, ['Hoeveel reguit sye het \'n driehoek?', 'How many straight sides has a triangle?'], '3', ['4', '2', '0'], ["'n Driehoek het 3 sye.", 'A triangle has 3 sides.'], 'red-triangle-pointed-up'),
    m(1, ['Hoeveel reguit sye het \'n vierkant?', 'How many straight sides has a square?'], '4', ['3', '5', '0'], ["'n Vierkant het 4 sye.", 'A square has 4 sides.'], 'blue-square'),
    k(1, ['Watter vorm het geen reguit sye nie?', 'Which shape has no straight sides?'], ['Sirkel', 'Circle'], [['Vierkant', 'Square'], ['Driehoek', 'Triangle'], ['Vierkant en driehoek', 'Square and triangle']], ["'n Sirkel is rond.", 'A circle is round.']),
    k(2, ['Watter een rol?', 'Which one rolls?'], ["'n Bal", 'A ball'], [["'n Boek", 'A book'], ["'n Baksteen", 'A brick'], ["'n Skoenboks", 'A shoe box']], ["'n Bal is rond en rol.", 'A ball is round and rolls.']),
    k(2, ['Watter een gly maar rol nie?', 'Which one slides but does not roll?'], ["'n Boks", 'A box'], [["'n Bal", 'A ball'], ["'n Albaster", 'A marble'], ["'n Lemoen", 'An orange']], ["'n Boks het plat kante.", 'A box has flat sides.']),
    k(2, ['Watter vorm het drie hoeke?', 'Which shape has three corners?'], ['Driehoek', 'Triangle'], [['Vierkant', 'Square'], ['Sirkel', 'Circle'], ['Ster', 'Star']], ["'n Driehoek het 3 hoeke en 3 sye.", 'A triangle has 3 corners and 3 sides.']),
    k(2, ['Ek het 3 reguit sye. Wat is ek?', 'I have 3 straight sides. What am I?'], ['Driehoek', 'Triangle'], [['Vierkant', 'Square'], ['Sirkel', 'Circle'], ['Bal', 'Ball']], ['3 sye is \'n driehoek.', '3 sides is a triangle.']),
    k(2, ["'n Wiel het watter vorm?", 'What shape is a wheel?'], ['Sirkel', 'Circle'], [['Vierkant', 'Square'], ['Driehoek', 'Triangle'], ['Boks', 'Box']], ["'n Wiel is rond.", 'A wheel is round.']),
    k(2, ['Watter een stapel mooi?', 'Which one stacks well?'], ["'n Boks", 'A box'], [["'n Bal", 'A ball'], ["'n Albaster", 'A marble'], ["'n Ronde lemoen", 'A round orange']], ['Plat kante stapel mooi.', 'Flat sides stack well.']),
    m(3, ["Hoeveel reguit sye het 'n driehoek en 'n vierkant saam?", 'How many straight sides do a triangle and a square have together?'], '7', ['8', '12', '6'], ['3 en 4 is 7.', '3 and 4 make 7.']),
    k(3, ["Watter plat vorm is die gesig van 'n muntstuk?", 'Which flat shape is the face of a coin?'], ['Sirkel', 'Circle'], [['Vierkant', 'Square'], ['Driehoek', 'Triangle'], ['Ster', 'Star']], ["'n Muntstuk is rond.", 'A coin is round.'], 'coin'),
    k(3, ['Watter een kan nie rol nie?', 'Which one cannot roll?'], ["'n Plat boks", 'A flat box'], [["'n Bal", 'A ball'], ["'n Albaster", 'A marble'], ["'n Lemoen", 'An orange']], ["'n Boks het plat kante.", 'A box has flat sides.']),
    k(3, ["Die huis het 'n vierkant en 'n driehoek. Watter een is die dak?", 'The house has a square and a triangle. Which one is the roof?'], ['Driehoek', 'Triangle'], [['Vierkant', 'Square'], ['Sirkel', 'Circle'], ['Muur', 'Wall']], ['Die dak is bo en is \'n driehoek.', 'The roof is on top and is a triangle.'], 'house'),
    k(3, ['Watter vorm het 4 sye wat ewe lank is?', 'Which shape has 4 sides that are all the same length?'], ['Vierkant', 'Square'], [['Driehoek', 'Triangle'], ['Sirkel', 'Circle'], ['Halwe sirkel', 'Half circle']], ["'n Vierkant het 4 ewe lang sye.", 'A square has 4 equal sides.']),
    m(4, ['Sirkel, vierkant, driehoek, sirkel. Hoeveel het net reguit sye?', 'Circle, square, triangle, circle. How many have only straight sides?'], '2', ['3', '1', '4'], ['Net die vierkant en driehoek.', 'Only the square and the triangle.']),
    k(4, ['Watter sin is waar?', 'Which sentence is true?'], ["'n Bal rol, maar stapel nie goed nie", 'A ball rolls but does not stack well'], [["'n Bal stapel baie goed", 'A ball stacks very well'], ["'n Boks rol soos 'n bal", 'A box rolls like a ball'], ["'n Sirkel het drie sye", 'A circle has three sides']], ["'n Bal is rond en rol.", 'A ball is round and rolls.']),
    k(4, ['Ek is rond en kan rol. Ek is nie plat nie. Wat is ek?', 'I am round and I can roll. I am not flat. What am I?'], ["'n Bal", 'A ball'], [["'n Sirkel", 'A circle'], ["'n Boks", 'A box'], ["'n Vierkant", 'A square']], ["'n Sirkel is plat; 'n bal is nie.", 'A circle is flat; a ball is not.']),
    m(4, ['Hoeveel reguit sye het twee driehoeke saam?', 'How many straight sides do two triangles have together?'], '6', ['5', '3', '8'], ['3 en 3 is 6.', '3 and 3 make 6.']),
    m(5, ['Hoeveel meer reguit sye het \'n vierkant as \'n driehoek?', 'How many more straight sides does a square have than a triangle?'], '1', ['2', '3', '7'], ['4 min 3 is 1.', '4 take away 3 is 1.']),
  ],
};

// ================= 15 =================
const u15: Unit = {
  id: 'maths-g1-symmetry',
  title: B('Simmetrie', 'Symmetry'),
  blurb: B('Vou die vorm: pas die twee helftes?', 'Fold the shape: do the two halves match?'),
  pic: 'butterfly',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Mathematics', topic: 'Space and Shape (Geometry): symmetry of the body and of shapes' }],
  pages: [
    {
      title: B('Twee helftes', 'Two halves'),
      text: B(
        "Vou 'n papier in die helfte. As die twee helftes presies pas, is dit simmetries. Die vou is die simmetrielyn.",
        'Fold a paper in half. If the two halves match exactly, it is symmetrical. The fold is the line of symmetry.',
      ),
      diagram: {
        svg: D_BUTTERFLY,
        parts: [
          part('line', 200, 60, 'Simmetrielyn', 'Line of symmetry', 'Die lyn deel die vlinder in twee ewe helftes.', 'The line cuts the butterfly into two matching halves.'),
          part('left', 130, 95, 'Linkervleuel', 'Left wing', 'Dit pas by die regtervleuel.', 'It matches the right wing.'),
          part('right', 270, 95, 'Regtervleuel', 'Right wing', 'Dit pas by die linkervleuel.', 'It matches the left wing.'),
          part('body', 200, 150, 'Liggaam', 'Body', 'Die lyn loop deur die middel van die liggaam.', 'The line goes through the middle of the body.'),
        ],
      },
    },
    {
      title: B('Jou liggaam', 'Your body'),
      text: B(
        'Jou liggaam is amper simmetries. Jou linkeroog pas by jou regteroog. Jou linkerarm pas by jou regterarm.',
        'Your body is nearly symmetrical. Your left eye matches your right eye. Your left arm matches your right arm.',
      ),
      pic: 'smiling-face',
    },
    {
      title: B('Nie altyd regop nie', 'Not always upright'),
      text: B(
        'Die lyn kan op en af loop of dwars oor. Nie elke vorm het een nie.',
        'The line can go up and down or across. Not every shape has one.',
      ),
      diagram: {
        svg: D_SYM2,
        parts: [
          part('heart', 80, 120, 'Hart', 'Heart', 'Die lyn loop op en af.', 'The line goes up and down.'),
          part('bar', 275, 105, 'Reghoek', 'Rectangle', 'Die lyn loop dwars oor.', 'The line goes across.'),
          part('l', 260, 225, 'L-vorm', 'L shape', 'Geen lyn laat die helftes pas nie.', 'No line makes the halves match.'),
        ],
      },
      fun: B("'n Blaar het dikwels 'n simmetrielyn.", 'A leaf often has a line of symmetry.'),
    },
  ],
  asks: [
    k(1, ['Wat noem ons die vou wat twee ewe helftes maak?', 'What do we call the fold that makes two matching halves?'], ['Simmetrielyn', 'Line of symmetry'], [['Getallelyn', 'Number line'], ['Vormlyn', 'Shape line'], ['Snylyn', 'Cutting line']], ['Dit is die simmetrielyn.', 'It is the line of symmetry.']),
    k(1, ['Watter twee dele van jou liggaam pas by mekaar?', 'Which two parts of your body match each other?'], ['Twee oë', 'Two eyes'], [['Oog en voet', 'Eye and foot'], ['Neus en knie', 'Nose and knee'], ['Oor en vinger', 'Ear and finger']], ['Jou oë is ewe.', 'Your two eyes are alike.']),
    k(1, ["'n Vlinder se vlerke pas by mekaar. Hoe is die vlinder?", 'A butterfly\'s wings match each other. What is the butterfly?'], ['Simmetries', 'Symmetrical'], [['Skeef', 'Crooked'], ['Geskeur', 'Torn'], ['Leeg', 'Empty']], ['Ewe helftes is simmetries.', 'Matching halves are symmetrical.'], 'butterfly'),
    k(1, ['Hoe vind jy \'n simmetrielyn?', 'How do you find a line of symmetry?'], ['Vou die vorm', 'Fold the shape'], [['Tel die sye', 'Count the sides'], ['Tel die getalle', 'Count the numbers'], ['Rol die vorm', 'Roll the shape']], ['Jy vou en kyk of dit pas.', 'You fold and see if it matches.']),
    k(1, ['Jou linkeroog pas by jou ...', 'Your left eye matches your ...'], ['regteroog', 'right eye'], [['linkeroor', 'left ear'], ['neus', 'nose'], ['mond', 'mouth']], ['Die twee oë is \'n paar.', 'The two eyes are a pair.']),
    k(2, ['Jy vou \'n papier en die helftes pas presies. Wat het dit?', 'You fold a paper and the halves match exactly. What does it have?'], ["'n Simmetrielyn", 'A line of symmetry'], [['Drie hoeke', 'Three corners'], ['Geen sye', 'No sides'], ['Baie getalle', 'Many numbers']], ['Die vou is die simmetrielyn.', 'The fold is the line of symmetry.']),
    k(2, ['Watter een is simmetries?', 'Which one is symmetrical?'], ["'n Hart", 'A heart'], [["'n Geskeurde papier", 'A torn paper'], ["'n Krabbel", 'A scribble'], ["'n Verkreukelde papier", 'A crumpled paper']], ["'n Hart se twee helftes pas.", 'The two halves of a heart match.'], 'red-heart'),
    k(2, ['Watter vorm kan jy vou sodat die helftes pas?', 'Which shape can you fold so the halves match?'], ["'n Vierkant", 'A square'], [["'n Geskeurde stukkie papier", 'A torn bit of paper'], ["'n Krabbel", 'A scribble'], ["'n Wolk", 'A cloud']], ["'n Vierkant pas as jy hom vou.", 'A square matches when you fold it.']),
    k(2, ["Waar is die simmetrielyn van 'n vlinder?", 'Where is the line of symmetry of a butterfly?'], ['Af die middel van sy liggaam', 'Down the middle of its body'], [['Dwars oor sy vlerke', 'Across its wings'], ['Langs een vlerk', 'Along one wing'], ['Om sy pote', 'Around its legs']], ['Die twee vlerke is aan weerskante.', 'The two wings are on either side.'], 'butterfly'),
    m(3, ['Watter letter het \'n simmetrielyn: A, F, G of R?', 'Which letter has a line of symmetry: A, F, G or R?'], 'A', ['F', 'G', 'R'], ['Die A se twee helftes pas.', 'The two halves of A match.']),
    k(3, ["Een vlerk van 'n vlinder het 'n spikkel. Waar kom die ander spikkel?", 'One wing of a butterfly has a spot. Where does the matching spot go?'], ['Op die ander vlerk, dieselfde plek', 'On the other wing, same place'], [['Op dieselfde vlerk', 'On the same wing'], ['In die middel', 'In the middle'], ['Nêrens', 'Nowhere']], ['Die helftes moet pas.', 'The halves must match.']),
    k(3, ['Kan die simmetrielyn dwars oor loop?', 'Can the line of symmetry go across?'], ['Ja, dit kan dwars oor loop', 'Yes, it can go across'], [['Nee, net op en af', 'No, only up and down'], ['Nee, net skuins', 'No, only slanted'], ['Nee, nooit', 'No, never']], ['Die lyn kan op en af of dwars oor loop.', 'The line can go up and down or across.']),
    m(3, ["Hoeveel simmetrielyne het 'n hart?", 'How many lines of symmetry has a heart?'], '1', ['2', '3', '0'], ["'n Hart het een lyn: op en af.", 'A heart has one line, up and down.'], 'red-heart'),
    k(3, ['Watter een het GEEN simmetrielyn nie?', 'Which one has NO line of symmetry?'], ["'n Krabbel", 'A random scribble'], [["'n Vlinder", 'A butterfly'], ["'n Hart", 'A heart'], ["'n Vierkant", 'A square']], ["'n Krabbel se helftes pas nie.", 'The halves of a scribble do not match.']),
    m(4, ["Die linkervlerk het 3 kolle. Die regtervlerk pas. Hoeveel kolle altesaam?", 'The left wing has 3 spots. The right wing matches. How many spots in all?'], '6', ['3', '5', '8'], ['3 en 3 is 6.', '3 and 3 make 6.'], 'butterfly'),
    k(4, ['Jy vou \'n papierhart langs die simmetrielyn. Wat gebeur?', 'You fold a paper heart along its line of symmetry. What happens?'], ['Die helftes pas presies', 'The halves fit exactly'], [['Een helfte steek uit', 'One half sticks out'], ['Dit word \'n sirkel', 'It becomes a circle'], ['Dit word rooi', 'It turns red']], ['Dit is wat simmetrie beteken.', 'That is what symmetry means.']),
    k(4, ["Jy sit 'n spieël op die simmetrielyn. Wat sien jy?", 'You put a mirror on the line of symmetry. What do you see?'], ['Die hele vorm weer', 'The whole shape again'], [['Net die helfte', 'Only half the shape'], ['Niks', 'Nothing'], ['Net die lyn', 'Only the line']], ['Die spieël wys die ander helfte.', 'The mirror shows the other half.']),
    k(5, ['Watter woord het net letters met \'n lyn af die middel, soos A en M?', 'Which word has only letters with a line down the middle, like A and M?'], ['MOM', 'MOM'], [['DAD', 'DAD'], ['MAD', 'MAD'], ['BAT', 'BAT']], ['M, O en M se helftes pas.', 'The halves of M, O and M match.']),
    m(4, ['\'n Simmetriese prentjie het 4 sterre links en 4 sterre regs. Hoeveel altesaam?', 'A symmetrical picture has 4 stars on the left and 4 on the right. How many in all?'], '8', ['4', '6', '7'], ['4 en 4 is 8.', '4 and 4 make 8.'], 'star'),
  ],
};

// ================= 16 =================
const u16: Unit = {
  id: 'maths-g1-time-and-calendar',
  title: B('Tyd: dae en maande', 'Time: days and months'),
  blurb: B('Gister, vandag, môre en al die dae van die week.', 'Yesterday, today, tomorrow and all the days of the week.'),
  pic: 'calendar',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Mathematics', topic: 'Measurement: time (days, months, calendar)' }, { grade: 1, term: 4, subject: 'Mathematics', topic: 'Measurement: time vocabulary' }],
  pages: [
    {
      title: B('Gister, vandag, môre', 'Yesterday, today, tomorrow'),
      text: B(
        'Vandag is nou. Gister was die dag voor vandag. Môre is die dag ná vandag.',
        'Today is now. Yesterday was the day before today. Tomorrow is the day after today.',
      ),
      pic: 'calendar',
    },
    {
      title: B('Dae van die week', 'Days of the week'),
      text: B(
        "Daar is 7 dae in 'n week: Maandag, Dinsdag, Woensdag, Donderdag, Vrydag, Saterdag en Sondag. Ons skoolweek begin op Maandag.",
        'There are 7 days in a week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday. Our school week starts on Monday.',
      ),
      diagram: {
        svg: D_WEEK,
        parts: [
          part('mon', 40, 150, 'Maandag', 'Monday', 'Die eerste skooldag van die week.', 'The first school day of the week.'),
          part('wed', 148, 150, 'Woensdag', 'Wednesday', 'Die middelste skooldag.', 'The middle school day.'),
          part('sat', 310, 150, 'Saterdag', 'Saturday', 'Die eerste dag van die naweek.', 'The first day of the weekend.'),
          part('sun', 364, 150, 'Sondag', 'Sunday', 'Die laaste dag van die week.', 'The last day of the week.'),
        ],
      },
    },
    {
      title: B('Maande van die jaar', 'Months of the year'),
      text: B(
        "Daar is 12 maande in 'n jaar: Januarie, Februarie, Maart, April, Mei, Junie, Julie, Augustus, September, Oktober, November, Desember.",
        'There are 12 months in a year: January, February, March, April, May, June, July, August, September, October, November, December.',
      ),
      pic: 'spiral-calendar',
      fun: B('Jou verjaarsdag kom een keer per jaar.', 'Your birthday comes once every year.'),
    },
    {
      title: B('Dele van die dag', 'Parts of the day'),
      text: B(
        "'n Dag het oggend, middag, aand en nag. Vroeg is naby die begin. Laat is naby die einde.",
        'A day has morning, afternoon, evening and night. Early is near the start. Late is near the end.',
      ),
      pic: 'sunrise',
    },
  ],
  asks: [
    k(1, ['Vandag is Dinsdag. Watter dag is môre?', 'Today is Tuesday. What day is tomorrow?'], ['Woensdag', 'Wednesday'], [['Maandag', 'Monday'], ['Donderdag', 'Thursday'], ['Sondag', 'Sunday']], ['Woensdag kom ná Dinsdag.', 'Wednesday comes after Tuesday.']),
    k(1, ['Vandag is Dinsdag. Watter dag was gister?', 'Today is Tuesday. What day was yesterday?'], ['Maandag', 'Monday'], [['Woensdag', 'Wednesday'], ['Sondag', 'Sunday'], ['Vrydag', 'Friday']], ['Maandag kom voor Dinsdag.', 'Monday comes before Tuesday.']),
    m(1, ["Hoeveel dae is daar in 'n week?", 'How many days are in a week?'], '7', ['5', '6', '12'], ['Maandag tot Sondag is 7 dae.', 'Monday to Sunday is 7 days.']),
    k(1, ['Watter maand kom ná Mei?', 'Which month comes after May?'], ['Junie', 'June'], [['April', 'April'], ['Julie', 'July'], ['Maart', 'March']], ['Junie volg op Mei.', 'June follows May.']),
    k(1, ['Watter deel van die dag kom eerste ná jy wakker word?', 'Which part of the day comes first after you wake up?'], ['Oggend', 'Morning'], [['Middag', 'Afternoon'], ['Aand', 'Evening'], ['Nag', 'Night']], ['Dit is die begin van die dag.', 'It is the start of the day.'], 'sunrise'),
    k(2, ['Watter dag kom ná Vrydag?', 'Which day comes after Friday?'], ['Saterdag', 'Saturday'], [['Donderdag', 'Thursday'], ['Sondag', 'Sunday'], ['Maandag', 'Monday']], ['Saterdag volg op Vrydag.', 'Saturday follows Friday.']),
    m(2, ["Hoeveel maande is daar in 'n jaar?", 'How many months are in a year?'], '12', ['7', '10', '30'], ['Januarie tot Desember is 12.', 'January to December is 12.']),
    k(2, ['Wat is die eerste maand van die jaar?', 'What is the first month of the year?'], ['Januarie', 'January'], [['Februarie', 'February'], ['Desember', 'December'], ['Maart', 'March']], ['Die jaar begin in Januarie.', 'The year starts in January.']),
    k(2, ['Watter dag is die eerste skooldag van die week?', 'Which day is the first school day of the week?'], ['Maandag', 'Monday'], [['Sondag', 'Sunday'], ['Vrydag', 'Friday'], ['Saterdag', 'Saturday']], ['Die skoolweek begin op Maandag.', 'The school week starts on Monday.']),
    k(2, ['Wat kom laaste: ontbyt, middagete of aandete?', 'What comes last: breakfast, lunch or supper?'], ['Aandete', 'Supper'], [['Ontbyt', 'Breakfast'], ['Middagete', 'Lunch'], ['Speeltyd', 'Playtime']], ['Aandete is in die aand.', 'Supper is in the evening.']),
    k(3, ['Wat is die laaste maand van die jaar?', 'What is the last month of the year?'], ['Desember', 'December'], [['November', 'November'], ['Januarie', 'January'], ['Oktober', 'October']], ['Die jaar eindig in Desember.', 'The year ends in December.']),
    k(3, ['Wat neem langer: tande borsel of skool toe gaan?', 'Which takes longer: brushing teeth or going to school?'], ['Skool toe gaan', 'Going to school'], [['Tande borsel', 'Brushing teeth'], ['Ewe lank', 'The same time'], ['Hande klap', 'Clapping your hands']], ['Tande borsel is vinnig.', 'Brushing teeth is quick.']),
    k(3, ['Watter twee dae is die naweek?', 'Which two days are the weekend?'], ['Saterdag en Sondag', 'Saturday and Sunday'], [['Maandag en Dinsdag', 'Monday and Tuesday'], ['Vrydag en Saterdag', 'Friday and Saturday'], ['Sondag en Maandag', 'Sunday and Monday']], ['Die naweek is Saterdag en Sondag.', 'The weekend is Saturday and Sunday.']),
    k(3, ['Watter maand is tussen Maart en Mei?', 'Which month is between March and May?'], ['April', 'April'], [['Junie', 'June'], ['Februarie', 'February'], ['Julie', 'July']], ['Maart, April, Mei.', 'March, April, May.']),
    k(3, ['Gister was Sondag. Watter dag is vandag?', 'Yesterday was Sunday. What day is today?'], ['Maandag', 'Monday'], [['Saterdag', 'Saturday'], ['Dinsdag', 'Tuesday'], ['Sondag', 'Sunday']], ['Maandag kom ná Sondag.', 'Monday comes after Sunday.']),
    k(3, ['Môre is Vrydag. Watter dag is vandag?', 'Tomorrow is Friday. What day is today?'], ['Donderdag', 'Thursday'], [['Saterdag', 'Saturday'], ['Woensdag', 'Wednesday'], ['Vrydag', 'Friday']], ['Donderdag kom voor Vrydag.', 'Thursday comes before Friday.']),
    k(4, ['Watter maand is twee maande ná Maart?', 'Which month is two months after March?'], ['Mei', 'May'], [['April', 'April'], ['Junie', 'June'], ['Februarie', 'February']], ['Maart, April, Mei.', 'March, April, May.']),
    k(4, ['Watter maand is twee maande voor Oktober?', 'Which month is two months before October?'], ['Augustus', 'August'], [['September', 'September'], ['Julie', 'July'], ['Desember', 'December']], ['Augustus, September, Oktober.', 'August, September, October.']),
    k(4, ['Vandag is Donderdag. Watter dag was dit eergister?', 'Today is Thursday. What day was it the day before yesterday?'], ['Dinsdag', 'Tuesday'], [['Woensdag', 'Wednesday'], ['Vrydag', 'Friday'], ['Maandag', 'Monday']], ['Twee dae terug van Donderdag is Dinsdag.', 'Two days back from Thursday is Tuesday.']),
    k(5, ['Vandag is Saterdag. Watter dag is dit oor 3 dae?', 'Today is Saturday. What day will it be in 3 days?'], ['Dinsdag', 'Tuesday'], [['Maandag', 'Monday'], ['Woensdag', 'Wednesday'], ['Sondag', 'Sunday']], ['Sondag, Maandag, Dinsdag.', 'Sunday, Monday, Tuesday.']),
  ],
};

// ================= 17 =================
const u17: Unit = {
  id: 'maths-g1-measure-and-sort',
  title: B('Meet en sorteer', 'Measure and sort'),
  blurb: B('Langer, swaarder, vol en leeg, en prentgrafieke.', 'Longer, heavier, full and empty, and picture graphs.'),
  pic: 'straight-ruler',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Mathematics', topic: 'Measurement: length (informal units)' }, { grade: 1, term: 3, subject: 'Mathematics', topic: 'Measurement: mass and capacity (informal)' }, { grade: 1, term: 2, subject: 'Mathematics', topic: 'Data Handling: sort objects and picture graphs' }],
  pages: [
    {
      title: B('Langer en korter', 'Longer and shorter'),
      text: B(
        'Ons vergelyk lengtes. Die bus is langer as die potlood. Ons kan meet met handspanne, treë of blokkies. Tel hoeveel.',
        'We compare lengths. The bus is longer than the pencil. We can measure with hand spans, steps or blocks. Count how many.',
      ),
      pic: 'straight-ruler',
    },
    {
      title: B('Swaarder en ligter', 'Heavier and lighter'),
      text: B(
        "Op 'n balans gaan die swaarder kant af. Die ligter kant gaan op.",
        'On a balance the heavier side goes down. The lighter side goes up.',
      ),
      diagram: {
        svg: D_BALANCE,
        parts: [
          part('heavy', 80, 185, 'Swaarder kant', 'Heavier side', 'Hierdie kant gaan af.', 'This side goes down.'),
          part('light', 320, 114, 'Ligter kant', 'Lighter side', 'Hierdie kant gaan op.', 'This side goes up.'),
          part('pivot', 200, 120, 'Draaipunt', 'Pivot', 'Die balk draai hier.', 'The beam turns here.'),
          part('post', 200, 200, 'Paal', 'Post', 'Die paal hou die balans regop.', 'The post holds the balance up.'),
        ],
      },
    },
    {
      title: B('Vol en leeg', 'Full and empty'),
      text: B(
        "'n Beker kan vol of leeg wees. 'n Emmer hou meer as 'n koppie. Ons tel hoeveel koppies 'n bottel vul.",
        'A cup can be full or empty. A bucket holds more than a cup. We count how many cups fill a bottle.',
      ),
      pic: 'glass-of-milk',
    },
    {
      title: B('Prentgrafiek', 'Picture graph'),
      text: B(
        "'n Prentgrafiek gebruik prentjies om te wys hoeveel. Een prentjie is een kind. Tel die prentjies in elke ry.",
        'A picture graph uses pictures to show how many. One picture is one child. Count the pictures in each row.',
      ),
      diagram: {
        svg: D_PICTO,
        parts: [
          part('apple', 120, 65, 'Appels', 'Apples', '3 kinders het appels gekies.', '3 children chose apples.'),
          part('banana', 120, 130, 'Piesangs', 'Bananas', '5 kinders het piesangs gekies.', '5 children chose bananas.'),
          part('orange', 120, 195, 'Lemoene', 'Oranges', '2 kinders het lemoene gekies.', '2 children chose oranges.'),
          part('key', 50, 265, 'Sleutel', 'Key', 'Een prentjie is een kind.', 'One picture is one child.'),
        ],
      },
    },
  ],
  asks: [
    k(1, ['Watter een is die langste?', 'Which one is the longest?'], ["'n Bus", 'A bus'], [["'n Potlood", 'A pencil'], ["'n Muntstuk", 'A coin'], ["'n Skoen", 'A shoe']], ["'n Bus is baie lank.", 'A bus is very long.'], 'bus'),
    k(1, ['Watter een is die swaarste?', 'Which one is the heaviest?'], ["'n Olifant", 'An elephant'], [["'n Kat", 'A cat'], ["'n Muis", 'A mouse'], ["'n Voël", 'A bird']], ["'n Olifant is baie swaar.", 'An elephant is very heavy.'], 'elephant'),
    k(1, ['Watter een hou die meeste water?', 'Which one holds the most water?'], ["'n Emmer", 'A bucket'], [["'n Koppie", 'A cup'], ["'n Lepel", 'A spoon'], ["'n Eierkoppie", 'An egg cup']], ["'n Emmer is die grootste.", 'A bucket is the biggest.']),
    k(1, ["'n Potlood is lank. Wat is die teenoorgestelde van lank?", 'A pencil is long. What is the opposite of long?'], ['Kort', 'Short'], [['Swaar', 'Heavy'], ['Vol', 'Full'], ['Leeg', 'Empty']], ['Lank en kort is teenoorgesteld.', 'Long and short are opposites.']),
    k(2, ["Op 'n balans gaan die linkerkant af. Watter kant is swaarder?", 'On a balance the left side goes down. Which side is heavier?'], ['Die linkerkant', 'The left side'], [['Die regterkant', 'The right side'], ['Albei kante', 'Both sides'], ['Die middel', 'The middle']], ['Die swaarder kant gaan af.', 'The heavier side goes down.'], 'balance-scale'),
    k(2, ['Wat is die teenoorgestelde van swaar?', 'What is the opposite of heavy?'], ['Lig', 'Light'], [['Lank', 'Long'], ['Hoog', 'Tall'], ['Vol', 'Full']], ['Swaar en lig is teenoorgesteld.', 'Heavy and light are opposites.']),
    k(2, ["'n Beker het geen water in nie. Dit is ...", 'A cup has no water in it. It is ...'], ['leeg', 'empty'], [['vol', 'full'], ['swaar', 'heavy'], ['lank', 'long']], ['Geen water beteken leeg.', 'No water means empty.']),
    k(2, ['Watter een is hoër: \'n kameelperd of \'n hond?', 'Which is taller: a giraffe or a dog?'], ["'n Kameelperd", 'A giraffe'], [["'n Hond", 'A dog'], ['Ewe hoog', 'The same'], ["'n Muis", 'A mouse']], ["'n Kameelperd is baie hoog.", 'A giraffe is very tall.'], 'giraffe'),
    k(2, ["Waarmee wys 'n prentgrafiek hoeveel?", 'What does a picture graph use to show how many?'], ['Prentjies', 'Pictures'], [['Letters', 'Letters'], ['Klanke', 'Sounds'], ['Geure', 'Smells']], ["'n Prentgrafiek gebruik prentjies.", 'A picture graph uses pictures.']),
    k(2, ['Watter een is nie vrug nie: appel, piesang, lemoen, wortel?', 'Which one is not a fruit: apple, banana, orange, carrot?'], ['Wortel', 'Carrot'], [['Appel', 'Apple'], ['Piesang', 'Banana'], ['Lemoen', 'Orange']], ["'n Wortel is 'n groente.", 'A carrot is a vegetable.'], 'carrot'),
    k(3, ['Die tafel is 6 handspanne lank. Die lessenaar is 4 handspanne lank. Watter een is langer?', 'The table is 6 hand spans long. The desk is 4 hand spans long. Which is longer?'], ['Die tafel', 'The table'], [['Die lessenaar', 'The desk'], ['Ewe lank', 'The same'], ['Geeneen', 'Neither']], ['6 is meer as 4.', '6 is more than 4.']),
    k(3, ['Bottel A is 4 koppies. Bottel B is 6 koppies. Watter een hou meer?', 'Bottle A is 4 cups. Bottle B is 6 cups. Which holds more?'], ['Bottel B', 'Bottle B'], [['Bottel A', 'Bottle A'], ['Ewe veel', 'The same'], ['Die koppie', 'The cup']], ['6 koppies is meer as 4.', '6 cups is more than 4.'], 'baby-bottle'),
    k(3, ["'n Baksteen is swaarder as 'n veer. Watter een gaan op op die balans?", 'A brick is heavier than a feather. Which one goes up on the balance?'], ['Die veer', 'The feather'], [['Die baksteen', 'The brick'], ['Albei', 'Both'], ['Geeneen', 'Neither']], ['Die ligter kant gaan op.', 'The lighter side goes up.']),
    k(3, ['In die prentgrafiek: appels 3 prentjies, piesangs 5, lemoene 2. Watter vrug het die meeste kinders gekies?', 'In the picture graph: apples 3 pictures, bananas 5, oranges 2. Which fruit did most children choose?'], ['Piesangs', 'Bananas'], [['Appels', 'Apples'], ['Lemoene', 'Oranges'], ['Druiwe', 'Grapes']], ['5 is die meeste.', '5 is the most.'], 'banana'),
    m(3, ['Appels 3 prentjies, piesangs 5, lemoene 2. Een prentjie is een kind. Hoeveel kinders het appels gekies?', 'Apples 3 pictures, bananas 5, oranges 2. One picture is one child. How many children chose apples?'], '3', ['5', '2', '1'], ['Tel die prentjies: 3.', 'Count the pictures: 3.'], 'red-apple'),
    k(3, ['Appels 3 prentjies, piesangs 5, lemoene 2. Watter vrug het die minste kinders gekies?', 'Apples 3 pictures, bananas 5, oranges 2. Which fruit did the fewest children choose?'], ['Lemoene', 'Oranges'], [['Appels', 'Apples'], ['Piesangs', 'Bananas'], ['Druiwe', 'Grapes']], ['2 is die minste.', '2 is the fewest.'], 'tangerine'),
    k(3, ['Watter een pas nie by die ander nie: kar, bus, fiets, taxi?', 'Which one is the odd one out: car, bus, bicycle, taxi?'], ['Fiets', 'Bicycle'], [['Kar', 'Car'], ['Bus', 'Bus'], ['Taxi', 'Taxi']], ["'n Fiets het nie 'n enjin nie.", 'A bicycle has no engine.'], 'bicycle'),
    m(4, ['Piesangs 5 prentjies, lemoene 2. Hoeveel meer piesangs?', 'Bananas 5 pictures, oranges 2. How many more bananas?'], '3', ['2', '5', '7'], ['5 min 2 is 3.', '5 take away 2 is 3.']),
    m(4, ['Appels 3, piesangs 5, lemoene 2. Hoeveel kinders het gekies altesaam?', 'Apples 3, bananas 5, oranges 2. How many children chose in all?'], '10', ['8', '5', '11'], ['3 en 5 en 2 is 10.', '3 and 5 and 2 make 10.']),
    k(4, ['Thabo meet die klas met 5 treë. Sipho se treë is groter. Hoeveel treë neem Sipho?', 'Thabo measures the room in 5 steps. Sipho\'s steps are bigger. How many steps will Sipho take?'], ['Minder as 5', 'Fewer than 5'], [['Meer as 5', 'More than 5'], ['Presies 5', 'Exactly 5'], ['10', '10']], ['Groter treë beteken minder treë.', 'Bigger steps mean fewer steps.'], 'footprints'),
    m(5, ["'n Bottel hou 5 koppies. 2 koppies is al in. Hoeveel meer koppies om dit vol te maak?", 'A bottle holds 5 cups. 2 cups are already in. How many more cups to fill it?'], '3', ['2', '5', '7'], ['5 min 2 is 3.', '5 take away 2 is 3.']),
  ],
};

// ================= 18 =================
const u18: Unit = {
  id: 'maths-g2-numbers-to-200',
  title: B('Getalle tot 200', 'Numbers to 200'),
  blurb: B('Tiene en ene, groter en kleiner, en verby 100.', 'Tens and ones, greater and smaller, and past 100.'),
  pic: 'input-numbers',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: count, compare and place value of 2-digit numbers' }, { grade: 2, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: numbers to 200, ordinals to twentieth' }],
  pages: [
    {
      title: B('Tiene en ene', 'Tens and ones'),
      text: B(
        '47 is 4 tiene en 7 ene. Die 4 staan vir 40 en die 7 staan vir 7.',
        '47 is 4 tens and 7 ones. The 4 stands for 40 and the 7 stands for 7.',
      ),
      diagram: {
        svg: D_TENS,
        parts: [
          part('rod', 50, 130, 'Tien-staaf', 'Ten rod', "Een staaf is 10.", 'One rod is 10.'),
          part('tens', 140, 130, '4 tiene', '4 tens', '4 staafies is 40.', '4 rods make 40.'),
          part('one', 241, 131, 'Een blokkie', 'One cube', 'Een blokkie is 1.', 'One cube is 1.'),
          part('ones', 319, 131, '7 ene', '7 ones', '7 blokkies is 7.', '7 cubes make 7.'),
        ],
      },
    },
    {
      title: B('Groter of kleiner?', 'Greater or smaller?'),
      text: B(
        'Kyk eers na die tiene. 74 het 7 tiene. 47 het 4 tiene. Dus is 74 groter as 47.',
        'Look at the tens first. 74 has 7 tens. 47 has 4 tens. So 74 is greater than 47.',
      ),
      pic: 'balance-scale',
    },
    {
      title: B('Verby 100', 'Past 100'),
      text: B(
        'Ná 99 kom 100. Dit is tien tiene. Ons tel verder tot 200.',
        'After 99 comes 100. That is ten tens. We keep counting up to 200.',
      ),
      diagram: {
        svg: D_LINE200,
        parts: [
          part('z', 30, 150, '0', '0', 'Hier begin ons tel.', 'We start counting here.'),
          part('h', 200, 150, '100', '100', 'Honderd is die middel.', 'One hundred is the middle.'),
          part('f', 285, 150, '150', '150', 'Halfpad tussen 100 en 200.', 'Halfway between 100 and 200.'),
          part('t', 370, 150, '200', '200', 'Twee honderd.', 'Two hundred.'),
        ],
      },
    },
    {
      title: B('Eerste tot twintigste', 'First to twentieth'),
      text: B(
        'Ons sê 1ste eerste, 2de tweede, 10de tiende, 15de vyftiende en 20ste twintigste. Dit wys die plek in \'n ry.',
        'We say 1st first, 2nd second, 10th tenth, 15th fifteenth and 20th twentieth. They show the place in a line.',
      ),
      pic: 'input-numbers',
      fun: B('In 135 staan die 1 vir 100.', 'In 135 the 1 stands for 100.'),
    },
  ],
  asks: [
    m(1, ['Watter getal is groter: 47 of 74?', 'Which number is greater: 47 or 74?'], '74', ['47', '40', '70'], ['74 het meer tiene.', '74 has more tens.']),
    m(1, ['Watter getal is 4 tiene en 7 ene?', 'Which number is 4 tens and 7 ones?'], '47', ['74', '11', '407'], ['40 en 7 is 47.', '40 and 7 make 47.']),
    m(1, ['Hoeveel tiene is daar in 60?', 'How many tens are in 60?'], '6', ['60', '0', '10'], ['6 tiene is 60.', '6 tens make 60.']),
    m(1, ['Wat kom ná 99?', 'What comes after 99?'], '100', ['90', '110', '1000'], ['Ná 99 kom 100.', 'After 99 comes 100.']),
    m(2, ['In 63, waarvoor staan die 6?', 'In 63, what does the 6 stand for?'], '60', ['6', '63', '36'], ['Die 6 is in die tiene-plek.', 'The 6 is in the tens place.']),
    m(2, ['Watter getal is 8 tiene en 2 ene?', 'Which number is 8 tens and 2 ones?'], '82', ['28', '10', '802'], ['80 en 2 is 82.', '80 and 2 make 82.']),
    m(2, ['Watter getal is kleiner: 58 of 85?', 'Which number is smaller: 58 or 85?'], '58', ['85', '50', '80'], ['5 tiene is minder as 8 tiene.', '5 tens is less than 8 tens.']),
    m(2, ['Waarvoor staan die 3 in 35?', 'What does the 3 stand for in 35?'], '30', ['3', '5', '35'], ['Die 3 is 3 tiene.', 'The 3 is 3 tens.']),
    k(2, ['Wat kom ná die 14de?', 'What comes after the 14th?'], ['15de', '15th'], [['13de', '13th'], ['16de', '16th'], ['41ste', '41st']], ['15 kom ná 14.', '15 comes after 14.']),
    m(3, ['Watter getal is 100 + 5?', 'Which number is 100 + 5?'], '105', ['15', '150', '1005'], ['Een honderd en 5 ene.', 'One hundred and 5 ones.']),
    m(3, ['Watter getal is tussen 130 en 132?', 'Which number is between 130 and 132?'], '131', ['133', '129', '140'], ['130, 131, 132.', '130, 131, 132.']),
    m(3, ['Rangskik van klein: 62, 26, 66. Watter is eerste?', 'Order from small: 62, 26, 66. Which is first?'], '26', ['62', '66', '60'], ['26 het die minste tiene.', '26 has the fewest tens.']),
    m(3, ['Waarvoor staan die 3 in 135?', 'What does the 3 stand for in 135?'], '30', ['3', '300', '130'], ['Die 3 is in die tiene-plek.', 'The 3 is in the tens place.']),
    m(3, ['Watter getal is 1 honderd, 4 tiene en 6 ene?', 'Which number is 1 hundred, 4 tens and 6 ones?'], '146', ['164', '106', '460'], ['100, 40 en 6 is 146.', '100, 40 and 6 make 146.']),
    m(3, ['Watter getal is groter: 99 of 101?', 'Which number is greater: 99 or 101?'], '101', ['99', '100', '110'], ['101 kom ná 99.', '101 comes after 99.']),
    m(4, ['Watter syfer is in die tiene-plek van 128?', 'Which digit is in the tens place of 128?'], '2', ['1', '8', '12'], ['128 is 1 honderd, 2 tiene, 8 ene.', '128 is 1 hundred, 2 tens, 8 ones.']),
    m(4, ['Watter getal het 7 in die tiene-plek?', 'Which number has 7 in the tens place?'], '172', ['127', '217', '721'], ['172 is 1 honderd, 7 tiene, 2 ene.', '172 is 1 hundred, 7 tens, 2 ones.']),
    m(4, ['Watter getal is die grootste: 87, 78, 108, 99?', 'Which number is the greatest: 87, 78, 108, 99?'], '108', ['99', '87', '78'], ['108 het honderde; die res nie.', '108 has a hundred; the others do not.']),
    m(4, ['Naledi is die 18de in \'n ry van 20 kinders. Hoeveel is agter haar?', 'Naledi is 18th in a line of 20 children. How many are behind her?'], '2', ['1', '3', '18'], ['Die 19de en 20de is agter haar.', 'The 19th and 20th are behind her.']),
    m(5, ['Watter getal is 3 tiene en 14 ene?', 'Which number is 3 tens and 14 ones?'], '44', ['34', '314', '17'], ['30 en 14 is 44.', '30 and 14 make 44.']),
    m(5, ['Ek is tussen 40 en 50. My ene is 2 meer as my tiene. Watter getal is ek?', 'I am between 40 and 50. My ones are 2 more than my tens. Which number am I?'], '46', ['42', '44', '26'], ['4 tiene en 6 ene.', '4 tens and 6 ones.']),
  ],
};

// ================= 19 =================
const u19: Unit = {
  id: 'maths-g2-add-subtract-to-99',
  title: B('Optel en aftrek tot 99', 'Adding and subtracting to 99'),
  blurb: B('Spring op die getallelyn en breek getalle op.', 'Jump on the number line and break numbers up.'),
  pic: 'abacus',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: add and subtract to 75' }, { grade: 2, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: add and subtract to 99' }],
  pages: [
    {
      title: B('Spring om te tel', 'Jump to add'),
      text: B(
        'Begin by 25. Spring 10 na 35. Spring nog 8 na 43. Dus is 25 + 18 = 43.',
        'Start at 25. Jump 10 to 35. Jump 8 more to 43. So 25 + 18 = 43.',
      ),
      diagram: {
        svg: D_JUMPS,
        parts: [
          part('start', 80, 200, 'Begin: 25', 'Start: 25', 'Ons begin by 25.', 'We start at 25.'),
          part('j1', 140, 160, 'Spring 10', 'Jump 10', 'Van 25 na 35.', 'From 25 to 35.'),
          part('j2', 248, 165, 'Spring 8', 'Jump 8', 'Van 35 na 43.', 'From 35 to 43.'),
          part('end', 296, 200, 'Antwoord: 43', 'Answer: 43', 'Ons land by 43.', 'We land on 43.'),
        ],
      },
    },
    {
      title: B('Breek op', 'Break it up'),
      text: B(
        '25 + 18: 20 + 10 is 30. 5 + 8 is 13. Dan is 30 + 13 = 43.',
        '25 + 18: 20 + 10 is 30. 5 + 8 is 13. Then 30 + 13 = 43.',
      ),
      pic: 'abacus',
    },
    {
      title: B('Trek af', 'Take away'),
      text: B(
        '63 − 27: trek eers 20 af, dan is dit 43. Trek 7 af, dan is dit 36.',
        '63 − 27: take away 20 first, that makes 43. Take away 7, that makes 36.',
      ),
      pic: 'scissors',
    },
    {
      title: B('Storiesomme', 'Story sums'),
      text: B(
        "Nola het lekkers. Simon gee haar 18. Nou het sy 43. Optel en aftrek is maats: 43 − 18 = 25.",
        'Nola has sweets. Simon gives her 18. Now she has 43. Adding and taking away are friends: 43 − 18 = 25.',
      ),
      pic: 'candy',
    },
  ],
  asks: [
    m(1, ['20 + 30 = ?', '20 + 30 = ?'], '50', ['23', '10', '60'], ['2 tiene en 3 tiene is 5 tiene.', '2 tens and 3 tens make 5 tens.']),
    m(1, ['50 − 20 = ?', '50 − 20 = ?'], '30', ['70', '20', '25'], ['5 tiene min 2 tiene is 3 tiene.', '5 tens take away 2 tens is 3 tens.']),
    m(1, ['10 + 35 = ?', '10 + 35 = ?'], '45', ['36', '25', '135'], ['Een tien meer.', 'One more ten.']),
    m(1, ['45 − 5 = ?', '45 − 5 = ?'], '40', ['50', '41', '4'], ['45 min 5 is 40.', '45 take away 5 is 40.']),
    m(2, ['24 + 5 = ?', '24 + 5 = ?'], '29', ['28', '74', '19'], ['4 en 5 is 9; die tiene bly 2.', '4 and 5 make 9; the tens stay 2.']),
    m(2, ['38 − 4 = ?', '38 − 4 = ?'], '34', ['42', '35', '33'], ['8 min 4 is 4.', '8 take away 4 is 4.']),
    m(2, ['40 + 27 = ?', '40 + 27 = ?'], '67', ['47', '13', '77'], ['4 tiene en 2 tiene is 6 tiene, dus 67.', '4 tens and 2 tens make 6 tens, so 67.']),
    m(2, ['35 + 20 = ?', '35 + 20 = ?'], '55', ['37', '15', '65'], ['3 tiene en 2 tiene is 5 tiene.', '3 tens and 2 tens make 5 tens.']),
    m(3, ['25 + 18 = ?', '25 + 18 = ?'], '43', ['33', '42', '53'], ['25 + 10 = 35; 35 + 8 = 43.', '25 + 10 = 35; 35 + 8 = 43.']),
    m(3, ['63 − 27 = ?', '63 − 27 = ?'], '36', ['44', '46', '34'], ['63 − 20 = 43; 43 − 7 = 36.', '63 − 20 = 43; 43 − 7 = 36.']),
    m(3, ['37 + 19 = ?', '37 + 19 = ?'], '56', ['46', '55', '66'], ['37 + 20 = 57; min 1 is 56.', '37 + 20 = 57; take away 1 is 56.']),
    m(3, ['52 − 8 = ?', '52 − 8 = ?'], '44', ['56', '46', '54'], ['52 − 2 = 50; 50 − 6 = 44.', '52 − 2 = 50; 50 − 6 = 44.']),
    m(3, ['28 + 14 = ?', '28 + 14 = ?'], '42', ['32', '41', '52'], ['28 + 2 = 30; 30 + 12 = 42.', '28 + 2 = 30; 30 + 12 = 42.']),
    m(3, ['80 − 35 = ?', '80 − 35 = ?'], '45', ['55', '35', '115'], ['80 − 30 = 50; 50 − 5 = 45.', '80 − 30 = 50; 50 − 5 = 45.']),
    m(3, ['Jy het R38 en spandeer R19. Hoeveel het jy oor?', 'You have R38 and spend R19. How much is left?'], 'R19', ['R29', 'R57', 'R21'], ['38 − 20 = 18; plus 1 is 19.', '38 − 20 = 18; plus 1 is 19.']),
    m(4, ['37 groen en 19 blou driehoeke. Hoeveel driehoeke altesaam?', '37 green and 19 blue triangles. How many triangles in all?'], '56', ['18', '46', '55'], ['37 + 19 = 56.', '37 + 19 = 56.'], 'red-triangle-pointed-up'),
    m(4, ['Nola het lekkers. Simon gee haar 18. Nou het sy 43. Hoeveel het sy eers gehad?', 'Nola has some sweets. Simon gives her 18. Now she has 43. How many did she have at first?'], '25', ['61', '35', '18'], ['43 − 18 = 25.', '43 − 18 = 25.'], 'candy'),
    m(4, ['\'n Winkel het 64 appels en verkoop 29. Hoeveel is oor?', 'A shop has 64 apples and sells 29. How many are left?'], '35', ['45', '93', '37'], ['64 − 29 = 35.', '64 − 29 = 35.'], 'red-apple'),
    m(4, ['As 25 + 18 = 43, wat is 43 − 18?', 'If 25 + 18 = 43, what is 43 − 18?'], '25', ['18', '61', '43'], ['Optel en aftrek is maats.', 'Adding and taking away are friends.']),
    k(4, ['Watter som is groter: 36 + 25 of 40 + 20?', 'Which sum is greater: 36 + 25 or 40 + 20?'], ['36 + 25', '36 + 25'], [['40 + 20', '40 + 20'], ['Hulle is ewe groot', 'They are equal'], ['Geeneen', 'Neither']], ['36 + 25 = 61 en 40 + 20 = 60.', '36 + 25 = 61 and 40 + 20 = 60.']),
    m(5, ['Anele het 45 plakkers. Sy gee 17 weg en kry dan 20 by. Hoeveel het sy nou?', 'Anele has 45 stickers. She gives away 17 and then gets 20 more. How many now?'], '48', ['28', '82', '38'], ['45 − 17 = 28; 28 + 20 = 48.', '45 − 17 = 28; 28 + 20 = 48.']),
    m(5, ["'n Getal min 27 is 36. Wat is die getal?", 'A number take away 27 is 36. What is the number?'], '63', ['9', '53', '62'], ['36 + 27 = 63.', '36 + 27 = 63.']),
  ],
};

// ================= 20 =================
const u20: Unit = {
  id: 'maths-g2-mental-maths',
  title: B('Hoofrekene', 'Mental maths'),
  blurb: B('Vinnig reken in jou kop met slim truuks.', 'Calculate fast in your head with clever tricks.'),
  pic: 'brain',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: mental maths and number combinations' }, { grade: 2, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: add and subtract multiples of 10' }],
  pages: [
    {
      title: B('10 meer, 10 minder', '10 more, 10 less'),
      text: B(
        'Op die honderdtafel gaan een ry af 10 meer. Een ry op is 10 minder. 17, 27, 37: elke keer 10 meer.',
        'On the hundred chart one row down is 10 more. One row up is 10 less. 17, 27, 37: each time 10 more.',
      ),
      diagram: {
        svg: D_CHART,
        parts: [
          part('a', 245, 105, '17', '17', 'Begin hier.', 'Start here.'),
          part('b', 245, 135, '27', '27', 'Een ry af: 10 meer.', 'One row down: 10 more.'),
          part('c', 245, 165, '37', '37', 'Nog \'n ry af: weer 10 meer.', 'Another row down: 10 more again.'),
          part('row', 65, 75, 'Een ry', 'One row', "Elke ry het 10 getalle.", 'Each row has 10 numbers.'),
        ],
      },
    },
    {
      title: B('Maak 10 en 20', 'Make 10 and 20'),
      text: B(
        '6 en 4 maak 10. 12 en 8 maak 20. Hierdie getalle is maats.',
        '6 and 4 make 10. 12 and 8 make 20. These numbers are friends.',
      ),
      pic: 'handshake',
    },
    {
      title: B('Dubbels', 'Doubles'),
      text: B(
        'Dubbel 7 is 7 + 7 = 14. Byna-dubbel: 7 + 8 is een meer as 14. Dit is 15.',
        'Double 7 is 7 + 7 = 14. Near double: 7 + 8 is one more than 14. That is 15.',
      ),
      pic: 'victory-hand',
    },
    {
      title: B('Begin by die groot getal', 'Start with the big number'),
      text: B(
        '3 + 27: begin by 27 en tel 3 aan. Dit is 30. Ook: 40 + 30 = 70, want 4 tiene en 3 tiene is 7 tiene.',
        '3 + 27: start at 27 and count on 3. That is 30. Also: 40 + 30 = 70, because 4 tens and 3 tens make 7 tens.',
      ),
      pic: 'brain',
    },
  ],
  asks: [
    m(1, ['10 meer as 47?', '10 more than 47?'], '57', ['48', '37', '147'], ['Een tien meer: 5 tiene en 7.', 'One more ten: 5 tens and 7.']),
    m(1, ['10 minder as 47?', '10 less than 47?'], '37', ['57', '46', '40'], ['Een tien minder: 3 tiene en 7.', 'One ten less: 3 tens and 7.']),
    m(1, ['1 meer as 29?', '1 more than 29?'], '30', ['28', '39', '20'], ['29 en 1 is 30.', '29 and 1 make 30.']),
    m(1, ['6 + 4 = ?', '6 + 4 = ?'], '10', ['24', '2', '9'], ['6 en 4 maak 10.', '6 and 4 make 10.']),
    m(2, ['5 minder as 32?', '5 less than 32?'], '27', ['37', '28', '25'], ['32 − 2 = 30; 30 − 3 = 27.', '32 − 2 = 30; 30 − 3 = 27.']),
    m(2, ['2 meer as 49?', '2 more than 49?'], '51', ['41', '50', '52'], ['49 + 1 = 50; plus 1 is 51.', '49 + 1 = 50; plus 1 is 51.']),
    m(2, ['12 + ? = 20', '12 + ? = 20'], '8', ['7', '10', '32'], ['12 en 8 maak 20.', '12 and 8 make 20.']),
    m(2, ['Dubbel 8 = ?', 'Double 8 = ?'], '16', ['14', '18', '64'], ['8 + 8 = 16.', '8 + 8 = 16.']),
    m(2, ['3 minder as 20?', '3 less than 20?'], '17', ['23', '18', '13'], ['20 − 3 = 17.', '20 − 3 = 17.']),
    m(3, ['40 + 30 = ?', '40 + 30 = ?'], '70', ['60', '7', '43'], ['4 tiene en 3 tiene is 7 tiene.', '4 tens and 3 tens make 7 tens.']),
    m(3, ['90 − 50 = ?', '90 − 50 = ?'], '40', ['140', '50', '39'], ['9 tiene min 5 tiene is 4 tiene.', '9 tens take away 5 tens is 4 tens.']),
    m(3, ['3 + 27 = ?', '3 + 27 = ?'], '30', ['24', '29', '20'], ['Begin by 27 en tel 3 aan.', 'Start at 27 and count on 3.']),
    m(3, ['7 + 8 = ?', '7 + 8 = ?'], '15', ['14', '16', '13'], ['Dubbel 7 is 14; plus 1 is 15.', 'Double 7 is 14; plus 1 is 15.']),
    m(3, ['13 + ? = 20', '13 + ? = 20'], '7', ['6', '33', '20'], ['13 en 7 maak 20.', '13 and 7 make 20.']),
    m(3, ['Watter som is dieselfde as dubbel 8?', 'Which sum is the same as double 8?'], '8 + 8', ['8 + 7', '8 + 9', '7 + 7'], ['Dubbel beteken twee dieselfde.', 'Double means two of the same.']),
    m(4, ['10 meer as 95?', '10 more than 95?'], '105', ['195', '85', '100'], ['9 tiene en 1 tien is 10 tiene: 100, en 5.', '9 tens and 1 ten make 10 tens: 100, and 5.']),
    m(4, ['Op die honderdtafel: begin by 56 en gaan twee rye af. Waar land jy?', 'On the hundred chart: start at 56 and go down two rows. Where do you land?'], '76', ['58', '66', '36'], ['Elke ry af is 10 meer.', 'Each row down is 10 more.']),
    m(4, ['Dubbel 15 = ?', 'Double 15 = ?'], '30', ['25', '20', '35'], ['15 + 15 = 30.', '15 + 15 = 30.']),
    k(5, ['Watter een is groter: 10 meer as 54 of 10 minder as 84?', 'Which is greater: 10 more than 54 or 10 less than 84?'], ['10 minder as 84', '10 less than 84'], [['10 meer as 54', '10 more than 54'], ['Hulle is ewe groot', 'They are equal'], ['Geeneen', 'Neither']], ['64 en 74: 74 is groter.', '64 and 74: 74 is greater.']),
    m(5, ['Op die honderdtafel: begin by 56, gaan een ry op en een blokkie na regs. Waar land jy?', 'On the hundred chart: start at 56, go up one row and one square to the right. Where do you land?'], '47', ['45', '67', '65'], ['Een ry op is 46; een na regs is 47.', 'One row up is 46; one to the right is 47.']),
  ],
};

export const UNITS_MATHS22: Unit[] = [u11, u12, u13, u14, u15, u16, u17, u18, u19, u20];
