// Deep course "maths" (Wiskunde), units 21–30 of the 6–8 set (Grades 2–3): multiplying, sharing, fractions, money,
// shapes and symmetry, clock and calendar, measuring, patterns and data, numbers to 1 000, adding and subtracting to 999.
import { B, type Ask, type Unit } from './kit';

type P = [string, string];
type Part = NonNullable<Unit['pages'][number]['diagram']>['parts'][number];

/** one question: hardness, question, right answer, three wrong answers, why (each as [Afrikaans, English]) */
const k = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  hard,
  q: B(...q),
  a: B(...a),
  wrong: [B(...w[0]), B(...w[1]), B(...w[2])],
  why: B(...why),
  ...(pic ? { pic } : {}),
});
/** a question whose answers are the same in both languages (numbers, money, times) */
const n = (hard: Ask['hard'], q: P, a: string, w: [string, string, string], why: P, pic?: string): Ask =>
  k(hard, q, [a, a], [[w[0], w[0]], [w[1], w[1]], [w[2], w[2]]], why, pic);
/** a diagram part (dot) */
const pt = (id: string, x: number, y: number, name: P, info: P): Part => ({ id, x, y, name: B(...name), info: B(...info) });

// ───────────── small drawing helpers (inner SVG markup, 400 × 300) ─────────────
const ST = 'stroke="#333" stroke-width="2"';
const r1 = (v: number) => Math.round(v * 10) / 10;
const circ = (cx: number, cy: number, r: number, fill: string) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${ST}/>`;
const rect = (x: number, y: number, w: number, h: number, fill: string, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${ST} stroke-linejoin="round"/>`;
const ln = (x1: number, y1: number, x2: number, y2: number, w = 2, col = '#333') => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const poly = (pts: Array<[number, number]>, fill: string) => `<path d="M${pts.map((p) => p.join(' ')).join(' L')}Z" fill="${fill}" ${ST} stroke-linejoin="round"/>`;
const dashed = (x1: number, y1: number, x2: number, y2: number) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#e53935" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round" fill="none"/>`;

/** numbers drawn as seven-segment digits (there are no text elements in diagrams); (cx, cy) is the centre */
const SEG: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abdeg', '3': 'abcdg', '4': 'bcfg', '5': 'acdfg', '6': 'acdefg', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' };
const digit = (d: string, x: number, y: number, h: number, col: string): string => {
  const w = h * 0.55;
  const L: Record<string, [number, number, number, number]> = {
    a: [x, y, x + w, y], b: [x + w, y, x + w, y + h / 2], c: [x + w, y + h / 2, x + w, y + h],
    d: [x, y + h, x + w, y + h], e: [x, y + h / 2, x, y + h], f: [x, y, x, y + h / 2], g: [x, y + h / 2, x + w, y + h / 2],
  };
  return [...SEG[d]].map((s) => ln(...L[s].map(r1) as [number, number, number, number], Math.max(1.6, h * 0.13), col)).join('');
};
const num = (s: string | number, cx: number, cy: number, h: number, col = '#333'): string => {
  const t = String(s);
  const w = h * 0.55;
  const gap = h * 0.32;
  const total = t.length * w + (t.length - 1) * gap;
  return [...t].map((c, i) => digit(c, r1(cx - total / 2 + i * (w + gap)), r1(cy - h / 2), h, col)).join('');
};

/** a plate (circle) holding k small dots */
const plate = (cx: number, cy: number, r: number, k: number, fill: string, dotFill: string): string => {
  const pos: Array<[number, number]>[] = [[], [[0, 0]], [[-0.4, 0], [0.4, 0]], [[-0.4, 0.3], [0.4, 0.3], [0, -0.4]], [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]], [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4], [0, 0]]];
  return circ(cx, cy, r, fill) + pos[k].map(([dx, dy]) => circ(r1(cx + dx * r), r1(cy + dy * r), r * 0.27, dotFill)).join('');
};
/** a grid of dots, rows × cols */
const grid = (x0: number, y0: number, rows: number, cols: number, dx: number, dy: number, r: number, fill: string, lit = rows * cols): string => {
  let s = '';
  for (let i = 0; i < rows * cols; i++) s += circ(x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy, r, i < lit ? fill : '#ffffff');
  return s;
};
/** a number line from x0 to x1 at height y with one tick per label; labels are drawn above the ticks; arcs join the marked steps */
const nline = (x0: number, x1: number, y: number, labels: Array<string | null>, arcs: number[] = [], numH = 16): string => {
  const m = labels.length - 1;
  const xs = labels.map((_, i) => r1(x0 + ((x1 - x0) * i) / m));
  let s = ln(x0 - 14, y, x1 + 14, y) + ln(x1 + 6, y - 6, x1 + 15, y) + ln(x1 + 6, y + 6, x1 + 15, y);
  xs.forEach((x, i) => {
    s += ln(x, y - 8, x, y + 8);
    const lab = labels[i];
    if (lab) s += num(lab, x, y + 28, numH);
  });
  arcs.forEach((a, i) => {
    const xa = xs[a], xb = xs[a + 1];
    s += `<path d="M${xa} ${y - 8} Q${r1((xa + xb) / 2)} ${y - 62} ${xb} ${y - 8}" fill="none" stroke="${['#e57373', '#64b5f6', '#81c784', '#ffb74d', '#ba68c8', '#4db6ac'][i % 6]}" stroke-width="4" stroke-linecap="round"/>`;
  });
  return s;
};
/** a pie cut into `parts` equal slices with `lit` shaded */
const pie = (cx: number, cy: number, r: number, parts: number, lit: number, on = '#f7b267', off = '#fff3d6'): string => {
  let s = '';
  for (let i = 0; i < parts; i++) {
    const a1 = ((360 * i) / parts - 90) * Math.PI / 180, a2 = ((360 * (i + 1)) / parts - 90) * Math.PI / 180;
    const big = 360 / parts > 180 ? 1 : 0;
    s += `<path d="M${cx} ${cy} L${r1(cx + r * Math.cos(a1))} ${r1(cy + r * Math.sin(a1))} A${r} ${r} 0 ${big} 1 ${r1(cx + r * Math.cos(a2))} ${r1(cy + r * Math.sin(a2))}Z" fill="${i < lit ? on : off}" ${ST} stroke-linejoin="round"/>`;
  }
  return s;
};
/** a bar of equal parts with the first `lit` shaded */
const bar = (x: number, y: number, w: number, h: number, parts: number, lit: number, on = '#9ad0f5'): string => {
  let s = '';
  for (let i = 0; i < parts; i++) s += `<rect x="${r1(x + (w * i) / parts)}" y="${y}" width="${r1(w / parts)}" height="${h}" fill="${i < lit ? on : '#ffffff'}" ${ST}/>`;
  return s;
};
/** an analogue clock with numbers, hour hand and minute hand */
const clock = (cx: number, cy: number, r: number, hour: number, min: number): string => {
  let s = circ(cx, cy, r, '#fffdf2');
  for (let i = 1; i <= 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    s += num(i, r1(cx + r * 0.76 * Math.cos(a)), r1(cy + r * 0.76 * Math.sin(a)), r * 0.2);
  }
  const ha = ((hour % 12) * 30 + min * 0.5 - 90) * Math.PI / 180, ma = (min * 6 - 90) * Math.PI / 180;
  s += ln(cx, cy, r1(cx + r * 0.42 * Math.cos(ha)), r1(cy + r * 0.42 * Math.sin(ha)), 6, '#c62828');
  s += ln(cx, cy, r1(cx + r * 0.62 * Math.cos(ma)), r1(cy + r * 0.62 * Math.sin(ma)), 4, '#1565c0');
  return s + circ(cx, cy, 5, '#333');
};

// ───────────────────────── Unit 21: repeated addition and multiplication ─────────────────────────

const U21_P1 = (() => {
  let s = '';
  [60, 153, 247, 340].forEach((x) => { s += plate(x, 120, 40, 3, '#fff3d6', '#e53935'); });
  const cols = ['#ef9a9a', '#90caf9', '#a5d6a7', '#ffcc80'];
  for (let g = 0; g < 4; g++) for (let j = 0; j < 3; j++) s += circ(48 + g * 88 + j * 26, 235, 10, cols[g]);
  return s;
})();
const U21_P2 = rect(60, 40, 280, 222, '#d7b98e', 12) + grid(100, 80, 3, 5, 50, 70, 22, '#8bc34a');
const U21_P3 = nline(50, 350, 190, ['0', '5', '10', '15', '20', '25', '30'], [0, 1, 2, 3, 4, 5]);

const U21: Unit = {
  id: 'maths-g2-repeat-and-multiply',
  title: B('Herhaalde optelling en maal', 'Repeated addition and times'),
  blurb: B('Tel groepe vinnig: 4 borde met 3 appels elk!', 'Count groups fast: 4 plates with 3 apples each!'),
  pic: 'bicycle',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: repeated addition and multiplication (x2, x5)' }, { grade: 2, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: multiplication (x4)' }, { grade: 2, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: multiplication (x3)' }],
  pages: [
    {
      title: B('Weer en weer', 'Again and again'),
      text: B('4 borde. Op elke bord is 3 appels.\n3 + 3 + 3 + 3 = 12.\nOns skryf: 4 × 3 = 12. Dit beteken 4 groepe van 3.', '4 plates. On each plate are 3 apples.\n3 + 3 + 3 + 3 = 12.\nWe write: 4 × 3 = 12. It means 4 groups of 3.'),
      diagram: {
        svg: U21_P1,
        parts: [
          pt('p1', 60, 120, ['Bord 1', 'Plate 1'], ['3 appels.', '3 apples.']),
          pt('p2', 153, 120, ['Bord 2', 'Plate 2'], ['Nog 3 appels.', 'Another 3 apples.']),
          pt('p4', 340, 120, ['Bord 4', 'Plate 4'], ['Die laaste groep van 3.', 'The last group of 3.']),
          pt('all', 162, 235, ['Almal saam', 'All together'], ['3 + 3 + 3 + 3 = 12 appels.', '3 + 3 + 3 + 3 = 12 apples.']),
        ],
      },
      fun: B('Die teken × beteken “groepe van”.', 'The sign × means “groups of”.'),
    },
    {
      title: B('Rye', 'Rows'),
      text: B('Die kool staan in rye.\n3 rye. 5 koolkoppe in elke ry.\n5 + 5 + 5 = 15. Dus 3 × 5 = 15.', 'The cabbages grow in rows.\n3 rows. 5 cabbages in each row.\n5 + 5 + 5 = 15. So 3 × 5 = 15.'),
      diagram: {
        svg: U21_P2,
        parts: [
          pt('row', 200, 80, ['Ry', 'Row'], ['Een ry het 5 koolkoppe.', 'One row has 5 cabbages.']),
          pt('col', 300, 150, ['Kolom', 'Column'], ['Een kolom het 3 koolkoppe.', 'One column has 3 cabbages.']),
          pt('one', 100, 220, ['Een koolkop', 'One cabbage'], ['Tel dit net een keer.', 'Count it only once.']),
          pt('all', 200, 252, ['Grond', 'Soil'], ['Al die koolkoppe saam is 15.', 'All the cabbages together are 15.']),
        ],
      },
    },
    {
      title: B('Tel in sprongte', 'Count in jumps'),
      text: B('Tel in 2’s: 2, 4, 6, 8.\nTel in 5’s: 5, 10, 15, 20.\nTel in 10’s: 10, 20, 30.\nElke sprong is ewe groot.', 'Count in 2s: 2, 4, 6, 8.\nCount in 5s: 5, 10, 15, 20.\nCount in 10s: 10, 20, 30.\nEvery jump is the same size.'),
      diagram: {
        svg: U21_P3,
        parts: [
          pt('start', 50, 190, ['Begin by 0', 'Start at 0'], ['Ons spring vanaf 0.', 'We jump from 0.']),
          pt('j1', 75, 155, ['Eerste sprong', 'First jump'], ['Spring 5: van 0 na 5.', 'Jump 5: from 0 to 5.']),
          pt('n15', 150, 190, ['Vyftien', 'Fifteen'], ['3 sprongte van 5 is 15.', '3 jumps of 5 is 15.']),
          pt('end', 350, 190, ['Dertig', 'Thirty'], ['6 sprongte van 5 is 30.', '6 jumps of 5 is 30.']),
        ],
      },
      fun: B('Een fiets het 2 wiele. 10 fietse het 20 wiele.', 'A bicycle has 2 wheels. 10 bicycles have 20 wheels.'),
    },
  ],
  asks: [
    n(1, ['Wat is 2 + 2 + 2?', 'What is 2 + 2 + 2?'], '6', ['4', '5', '8'], ['Drie keer 2 is 6.', 'Three 2s make 6.']),
    k(1, ['Watter teken beteken “groepe van”?', 'Which sign means “groups of”?'], ['×', '×'], [['+', '+'], ['−', '−'], ['=', '=']], ['Die teken × beteken groepe van.', 'The sign × means groups of.']),
    n(1, ['Hoeveel wiele het 3 fietse?', 'How many wheels do 3 bicycles have?'], '6', ['3', '5', '9'], ['Elke fiets het 2 wiele: 2 + 2 + 2 = 6.', 'Each bicycle has 2 wheels: 2 + 2 + 2 = 6.'], 'bicycle'),
    n(1, ['Wat is 5 + 5?', 'What is 5 + 5?'], '10', ['5', '15', '55'], ['Twee 5’s is 10.', 'Two 5s are 10.']),
    n(2, ['Wat is 2 × 5?', 'What is 2 × 5?'], '10', ['7', '12', '25'], ['2 groepe van 5 is 5 + 5 = 10.', '2 groups of 5 is 5 + 5 = 10.']),
    n(2, ['Wat is 3 × 5?', 'What is 3 × 5?'], '15', ['8', '10', '20'], ['5 + 5 + 5 = 15.', '5 + 5 + 5 = 15.']),
    n(2, ['Tel in 2’s: 2, 4, 6, 8, …', 'Count in 2s: 2, 4, 6, 8, …'], '10', ['9', '11', '12'], ['Elke keer 2 meer.', 'Each time 2 more.']),
    n(2, ['Tel in 5’s: 5, 10, 15, …', 'Count in 5s: 5, 10, 15, …'], '20', ['16', '25', '30'], ['Na 15 kom 20.', 'After 15 comes 20.']),
    n(2, ['4 borde. 2 koekies op elke bord. Hoeveel koekies?', '4 plates. 2 cookies on each plate. How many cookies?'], '8', ['6', '10', '12'], ['2 + 2 + 2 + 2 = 8.', '2 + 2 + 2 + 2 = 8.'], 'cookie'),
    n(2, ['Tel in 10’s: 10, 20, 30, …', 'Count in 10s: 10, 20, 30, …'], '40', ['31', '35', '50'], ['Na 30 kom 40.', 'After 30 comes 40.']),
    k(3, ['Watter som is dieselfde as 4 × 3?', 'Which sum is the same as 4 × 3?'], ['3 + 3 + 3 + 3', '3 + 3 + 3 + 3'], [['4 + 3', '4 + 3'], ['3 + 3 + 3', '3 + 3 + 3'], ['4 + 4 + 4 + 4', '4 + 4 + 4 + 4']], ['4 × 3 is 4 groepe van 3.', '4 × 3 is 4 groups of 3.']),
    n(3, ['4 rye koolkoppe. 5 in elke ry. Hoeveel koolkoppe?', '4 rows of cabbages. 5 in each row. How many cabbages?'], '20', ['9', '15', '25'], ['4 × 5 = 20.', '4 × 5 = 20.'], 'leafy-green'),
    n(3, ['’n Hond het 4 pote. Hoeveel pote het 3 honde?', 'A dog has 4 legs. How many legs do 3 dogs have?'], '12', ['7', '9', '10'], ['4 + 4 + 4 = 12.', '4 + 4 + 4 = 12.'], 'dog'),
    n(3, ['Tel in 3’s: 3, 6, 9, …', 'Count in 3s: 3, 6, 9, …'], '12', ['10', '11', '15'], ['9 + 3 = 12.', '9 + 3 = 12.']),
    n(3, ['Tel in 4’s: 4, 8, 12, …', 'Count in 4s: 4, 8, 12, …'], '16', ['14', '15', '20'], ['12 + 4 = 16.', '12 + 4 = 16.']),
    n(3, ['Een worsrolletjie kos R4. Hoeveel kos 3?', 'One sausage roll costs R4. How much do 3 cost?'], 'R12', ['R7', 'R10', 'R16'], ['R4 + R4 + R4 = R12.', 'R4 + R4 + R4 = R12.']),
    k(4, ['Watter is groter: 5 × 4 of 3 × 6?', 'Which is more: 5 × 4 or 3 × 6?'], ['5 × 4', '5 × 4'], [['3 × 6', '3 × 6'], ['Hulle is gelyk', 'They are equal'], ['2 × 9', '2 × 9']], ['5 × 4 = 20 en 3 × 6 = 18.', '5 × 4 = 20 and 3 × 6 = 18.']),
    n(4, ['’n Bus het 5 rye met 4 sitplekke elk. 3 plekke is leeg. Hoeveel is vol?', 'A bus has 5 rows with 4 seats each. 3 seats are empty. How many are full?'], '17', ['20', '23', '12'], ['5 × 4 = 20, en 20 − 3 = 17.', '5 × 4 = 20, and 20 − 3 = 17.'], 'bus'),
    n(4, ['Ma koop 2 pakkies met 5 rolletjies en 1 pakkie met 4. Hoeveel rolletjies?', 'Mum buys 2 packs of 5 rolls and 1 pack of 4. How many rolls?'], '14', ['9', '11', '20'], ['5 + 5 + 4 = 14.', '5 + 5 + 4 = 14.'], 'bread'),
    n(5, ['Ek tel in 5’s en sê 35. Hoeveel getalle het ek gesê?', 'I count in 5s and say 35. How many numbers did I say?'], '7', ['5', '6', '8'], ['5, 10, 15, 20, 25, 30, 35: dis 7. 7 × 5 = 35.', '5, 10, 15, 20, 25, 30, 35: that is 7. 7 × 5 = 35.']),
  ],
};

// ───────────────────────── Unit 22: sharing, grouping and what is left over ─────────────────────────

const U22_P1 = (() => {
  let s = '';
  [70, 200, 330].forEach((x) => { s += plate(x, 115, 52, 4, '#fff3d6', '#ec407a'); });
  for (let i = 0; i < 12; i++) s += circ(62 + i * 25, 240, 10, '#f48fb1');
  return s;
})();
const eggBox = (x: number, y: number, eggs: number): string => {
  let s = rect(x, y, 120, 80, '#e0c9a6', 8);
  for (let i = 0; i < eggs; i++) s += `<ellipse cx="${x + 24 + (i % 3) * 36}" cy="${y + 24 + Math.floor(i / 3) * 34}" rx="13" ry="15" fill="#fff8e1" ${ST}/>`;
  return s;
};
const U22_P2 = eggBox(30, 80, 6) + eggBox(160, 80, 6) + rect(300, 80, 70, 80, '#dcedc8', 8) +
  `<ellipse cx="322" cy="108" rx="13" ry="15" fill="#fff8e1" ${ST}/><ellipse cx="350" cy="136" rx="13" ry="15" fill="#fff8e1" ${ST}/>` +
  num(6, 90, 200, 28) + num(6, 220, 200, 28) + num(2, 335, 200, 28, '#c62828');

const U22: Unit = {
  id: 'maths-g2-share-group-remainders',
  title: B('Deel, groepeer en die res', 'Share, group and what is left'),
  blurb: B('Wat doen jy met die eiers wat oorbly?', 'What do you do with the eggs that are left over?'),
  pic: 'egg',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: grouping and sharing with remainders' }, { grade: 2, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: grouping and sharing to 100' }],
  pages: [
    {
      title: B('Regverdig deel', 'Sharing fairly'),
      text: B('12 lekkers. 3 vriende.\nElkeen kry ewe veel: 4 lekkers.\nDit is deel.', '12 sweets. 3 friends.\nEach gets the same: 4 sweets.\nThis is sharing.'),
      diagram: {
        svg: U22_P1,
        parts: [
          pt('p1', 70, 115, ['Bord 1', 'Plate 1'], ['4 lekkers.', '4 sweets.']),
          pt('p2', 200, 115, ['Bord 2', 'Plate 2'], ['Ook 4 lekkers.', 'Also 4 sweets.']),
          pt('p3', 330, 115, ['Bord 3', 'Plate 3'], ['Ewe veel vir almal.', 'The same for everyone.']),
          pt('all', 200, 240, ['Al die lekkers', 'All the sweets'], ['Daar is 12 lekkers.', 'There are 12 sweets.']),
        ],
      },
    },
    {
      title: B('Die res', 'The remainder'),
      text: B('14 eiers. ’n Boks hou 6.\n2 bokse is vol: 12 eiers.\n2 eiers bly oor. Dit is die res.', '14 eggs. A box holds 6.\n2 boxes are full: 12 eggs.\n2 eggs are left over. This is the remainder.'),
      diagram: {
        svg: U22_P2,
        parts: [
          pt('b1', 90, 120, ['Boks 1', 'Box 1'], ['Vol: 6 eiers.', 'Full: 6 eggs.']),
          pt('b2', 220, 120, ['Boks 2', 'Box 2'], ['Ook vol: 6 eiers.', 'Also full: 6 eggs.']),
          pt('rest', 335, 120, ['Die res', 'The remainder'], ['2 eiers pas nie in ’n volle boks nie.', '2 eggs do not fill a box.']),
          pt('egg', 54, 104, ['Een eier', 'One egg'], ['Tel almal: 6 + 6 + 2 = 14.', 'Count them all: 6 + 6 + 2 = 14.']),
        ],
      },
      fun: B('Die res is altyd kleiner as die groep.', 'The remainder is always smaller than the group.'),
    },
    {
      title: B('Wat doen ons met die res?', 'What do we do with the rest?'),
      text: B('11 kinders. ’n Kar neem 4.\n2 karre is vol. 3 kinders bly oor.\nNog ’n kar is nodig. Dus 3 karre.', '11 children. A car takes 4.\n2 cars are full. 3 children are left.\nWe need one more car. So 3 cars.'),
      pic: 'minibus',
    },
  ],
  asks: [
    n(1, ['12 lekkers. 3 kinders deel gelyk. Hoeveel kry elkeen?', '12 sweets. 3 children share them equally. How many does each get?'], '4', ['3', '9', '15'], ['3 groepe van 4 is 12.', '3 groups of 4 make 12.'], 'candy'),
    n(1, ['20 appels in sakke van 5. Hoeveel sakke?', '20 apples in bags of 5. How many bags?'], '4', ['5', '15', '25'], ['4 sakke van 5 is 20.', '4 bags of 5 make 20.'], 'red-apple'),
    k(1, ['Wat is die res?', 'What is the remainder?'], ['Wat oorbly', 'What is left over'], [['Die antwoord', 'The answer'], ['Die eerste groep', 'The first group'], ['Die grootste getal', 'The biggest number']], ['Die res is wat oorbly.', 'The remainder is what is left over.']),
    n(1, ['10 koekies. 2 borde. Hoeveel op elke bord?', '10 cookies. 2 plates. How many on each plate?'], '5', ['2', '8', '12'], ['5 + 5 = 10.', '5 + 5 = 10.'], 'cookie'),
    n(2, ['80 appels in sakke van 10. Hoeveel sakke?', '80 apples in bags of 10. How many bags?'], '8', ['7', '9', '70'], ['8 sakke van 10 is 80.', '8 bags of 10 make 80.'], 'red-apple'),
    n(2, ['14 eiers. ’n Boks hou 6. Hoeveel bokse is vol?', '14 eggs. A box holds 6. How many boxes are full?'], '2', ['1', '3', '8'], ['6 + 6 = 12, en 3 bokse sou 18 nodig hê.', '6 + 6 = 12, and 3 boxes would need 18.'], 'egg'),
    n(2, ['14 eiers in bokse van 6. Hoeveel bly oor?', '14 eggs in boxes of 6. How many are left over?'], '2', ['1', '6', '8'], ['14 − 12 = 2.', '14 − 12 = 2.'], 'egg'),
    n(2, ['15 lekkers. 5 kinders deel gelyk. Hoeveel kry elkeen?', '15 sweets. 5 children share equally. How many does each get?'], '3', ['2', '5', '10'], ['5 groepe van 3 is 15.', '5 groups of 3 make 15.'], 'candy'),
    n(2, ['18 appels word gelyk tussen 2 kinders gedeel. Hoeveel kry elkeen?', '18 apples are shared equally between 2 children. How many does each get?'], '9', ['8', '6', '16'], ['9 + 9 = 18.', '9 + 9 = 18.'], 'red-apple'),
    n(2, ['30 balle in sakke van 10. Hoeveel sakke?', '30 balls in bags of 10. How many bags?'], '3', ['2', '4', '20'], ['10 + 10 + 10 = 30.', '10 + 10 + 10 = 30.'], 'soccer-ball'),
    n(3, ['17 kinders. ’n Kar neem 4. Hoeveel karre is nodig vir almal?', '17 children. A car takes 4. How many cars are needed for everyone?'], '5', ['4', '3', '13'], ['4 karre neem 16. Een kind bly oor, so 5 karre.', '4 cars take 16. One child is left, so 5 cars.'], 'minibus'),
    n(3, ['47 eiers in bokse van 6. Hoeveel bokse is vol?', '47 eggs in boxes of 6. How many boxes are full?'], '7', ['6', '8', '41'], ['7 × 6 = 42, en 8 × 6 = 48 is te veel.', '7 × 6 = 42, and 8 × 6 = 48 is too many.'], 'egg'),
    n(3, ['47 eiers in bokse van 6. Hoeveel eiers bly oor?', '47 eggs in boxes of 6. How many eggs are left over?'], '5', ['1', '6', '7'], ['47 − 42 = 5.', '47 − 42 = 5.'], 'egg'),
    n(3, ['13 lekkers word onder 4 kinders gedeel. Hoeveel kry elkeen vol?', '13 sweets are shared among 4 children. How many whole sweets does each get?'], '3', ['4', '1', '9'], ['4 × 3 = 12, en 1 bly oor.', '4 × 3 = 12, and 1 is left over.'], 'candy'),
    n(3, ['Watter getal gee geen res as jy in 5’s groepeer?', 'Which number leaves no remainder when you group in 5s?'], '30', ['31', '33', '34'], ['30 = 6 × 5.', '30 = 6 × 5.']),
    n(3, ['100 koeksisters in sakke van 10. Hoeveel sakke?', '100 koeksisters in bags of 10. How many bags?'], '10', ['9', '11', '90'], ['10 sakke van 10 is 100.', '10 bags of 10 make 100.']),
    n(3, ['20 kinders word in spanne van 4 verdeel. Hoeveel spanne?', '20 children are put in teams of 4. How many teams?'], '5', ['4', '6', '16'], ['5 × 4 = 20.', '5 × 4 = 20.']),
    k(4, ['54 lekkers word onder 7 vriende gedeel. Hoeveel kry elkeen en hoeveel bly oor?', '54 sweets are shared among 7 friends. How many does each get and how many are left?'], ['7 elk, 5 oor', '7 each, 5 left'], [['6 elk, 12 oor', '6 each, 12 left'], ['7 elk, 4 oor', '7 each, 4 left'], ['8 elk, 3 oor', '8 each, 3 left']], ['7 × 7 = 49, en 54 − 49 = 5.', '7 × 7 = 49, and 54 − 49 = 5.']),
    n(4, ['’n Sak hou 6 appels. Jy het 40 appels. Hoeveel sakke het jy nodig vir almal?', 'A bag holds 6 apples. You have 40 apples. How many bags do you need for all of them?'], '7', ['6', '8', '34'], ['6 sakke hou 36. Die laaste 4 appels het nog ’n sak nodig.', '6 bags hold 36. The last 4 apples need one more bag.'], 'red-apple'),
    n(4, ['Ma het 20 eiers en ’n boks hou 6. Hoeveel eiers het die laaste boks nodig om vol te wees?', 'Mum has 20 eggs and a box holds 6. How many more eggs does the last box need to be full?'], '4', ['2', '3', '6'], ['3 bokse is vol (18). Die vierde het 2 eiers, dus 4 te min.', '3 boxes are full (18). The fourth has 2 eggs, so it needs 4 more.'], 'egg'),
    n(5, ['Sipho het 23 koekies in bakkies van 4. Alle bakkies is vol en 3 koekies bly oor. Hoeveel bakkies?', 'Sipho puts 23 cookies in tubs of 4. All the tubs are full and 3 cookies are left. How many tubs?'], '5', ['4', '6', '20'], ['23 − 3 = 20, en 5 × 4 = 20.', '23 − 3 = 20, and 5 × 4 = 20.'], 'cookie'),
  ],
};

// ───────────────────────── Unit 23: halves, quarters, thirds and fifths ─────────────────────────

const U23_P1 = pie(110, 140, 70, 2, 1) + pie(290, 140, 70, 4, 1);
const U23_P2 = bar(40, 40, 320, 50, 3, 1) + bar(40, 120, 320, 50, 5, 1, '#f4a6a6') + bar(40, 200, 320, 50, 3, 2, '#b5e0a3');
const U23_P3 = (() => {
  let s = '';
  for (let c = 0; c < 4; c++) {
    s += `<rect x="${40 + c * 70}" y="35" width="62" height="190" rx="14" fill="${c === 0 ? '#ffe0b2' : '#f5f5f5'}" ${ST}/>`;
    for (let r = 0; r < 3; r++) s += circ(71 + c * 70, 75 + r * 60, 22, c === 0 ? '#fb8c00' : '#ffcc80');
  }
  return s;
})();

const U23: Unit = {
  id: 'maths-g2-fractions',
  title: B('Halwes, kwarte en derdes', 'Halves, quarters and thirds'),
  blurb: B('Sny die pizza reg, sodat almal ewe veel kry!', 'Cut the pizza so that everyone gets the same!'),
  pic: 'pizza',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: fractions (halves and quarters)' }, { grade: 2, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: fractions (thirds and fifths), fraction of a collection' }],
  pages: [
    {
      title: B('Gelyke dele', 'Equal parts'),
      text: B('Sny ’n pizza in 2 gelyke dele. Elke deel is ’n halwe.\nSny dit in 4 gelyke dele. Elke deel is ’n kwart.', 'Cut a pizza into 2 equal parts. Each part is a half.\nCut it into 4 equal parts. Each part is a quarter.'),
      diagram: {
        svg: U23_P1,
        parts: [
          pt('half', 145, 140, ['’n Halwe', 'A half'], ['Een van 2 gelyke dele.', 'One of 2 equal parts.']),
          pt('half2', 75, 140, ['Die ander halwe', 'The other half'], ['2 helftes maak ’n heel pizza.', '2 halves make a whole pizza.']),
          pt('q', 325, 110, ['’n Kwart', 'A quarter'], ['Een van 4 gelyke dele.', 'One of 4 equal parts.']),
          pt('q2', 255, 180, ['Nog ’n kwart', 'Another quarter'], ['4 kwarte maak ’n heel.', '4 quarters make a whole.']),
        ],
      },
      fun: B('Die dele moet ewe groot wees.', 'The parts must be equal in size.'),
    },
    {
      title: B('Derdes en vyfdes', 'Thirds and fifths'),
      text: B('3 gelyke dele: elke deel is ’n derde.\n5 gelyke dele: elke deel is ’n vyfde.\n2 derdes is twee van die drie dele.', '3 equal parts: each part is a third.\n5 equal parts: each part is a fifth.\n2 thirds is two of the three parts.'),
      diagram: {
        svg: U23_P2,
        parts: [
          pt('third', 93, 65, ['’n Derde', 'A third'], ['Een van 3 gelyke dele.', 'One of 3 equal parts.']),
          pt('rest', 250, 65, ['Die res', 'The rest'], ['2 derdes bly oor.', '2 thirds are left.']),
          pt('fifth', 72, 145, ['’n Vyfde', 'A fifth'], ['Een van 5 gelyke dele.', 'One of 5 equal parts.']),
          pt('two', 200, 225, ['Twee derdes', 'Two thirds'], ['2 van die 3 dele is gekleur.', '2 of the 3 parts are coloured.']),
        ],
      },
    },
    {
      title: B('’n Deel van ’n groep', 'Part of a group'),
      text: B('12 lemoene in 4 gelyke groepe.\nElke groep het 3 lemoene.\n’n Kwart van 12 is 3.', '12 oranges in 4 equal groups.\nEach group has 3 oranges.\nA quarter of 12 is 3.'),
      diagram: {
        svg: U23_P3,
        parts: [
          pt('g1', 71, 135, ['’n Kwart', 'A quarter'], ['Een groep van 3 is ’n kwart van 12.', 'One group of 3 is a quarter of 12.']),
          pt('g2', 141, 135, ['Tweede groep', 'Second group'], ['Ook 3 lemoene.', 'Also 3 oranges.']),
          pt('g4', 281, 135, ['Vierde groep', 'Fourth group'], ['4 groepe van 3 is 12.', '4 groups of 3 make 12.']),
          pt('one', 211, 75, ['Een lemoen', 'One orange'], ['Tel die lemoene in elke groep.', 'Count the oranges in each group.']),
        ],
      },
    },
  ],
  asks: [
    k(1, ['’n Pizza word in 2 gelyke dele gesny. Elke deel is …', 'A pizza is cut into 2 equal parts. Each part is …'], ['’n halwe', 'a half'], [['’n kwart', 'a quarter'], ['’n derde', 'a third'], ['twee', 'two']], ['2 gelyke dele: elkeen is ’n halwe.', '2 equal parts: each is a half.'], 'pizza'),
    k(1, ['’n Pizza word in 4 gelyke dele gesny. Elke deel is …', 'A pizza is cut into 4 equal parts. Each part is …'], ['’n kwart', 'a quarter'], [['’n halwe', 'a half'], ['’n derde', 'a third'], ['’n vyfde', 'a fifth']], ['4 gelyke dele: elkeen is ’n kwart.', '4 equal parts: each is a quarter.'], 'pizza'),
    n(1, ['Hoeveel helftes maak ’n heel?', 'How many halves make a whole?'], '2', ['1', '3', '4'], ['2 helftes maak een heel.', '2 halves make one whole.']),
    n(1, ['Hoeveel kwarte maak ’n heel?', 'How many quarters make a whole?'], '4', ['2', '3', '8'], ['4 kwarte maak een heel.', '4 quarters make one whole.']),
    k(2, ['Vir ’n breuk moet die dele …', 'For a fraction the parts must be …'], ['ewe groot wees', 'equal in size'], [['verskillende groottes wees', 'different sizes'], ['rooi wees', 'red'], ['ronde vorms wees', 'round']], ['Gelyke dele maak ’n regte breuk.', 'Equal parts make a true fraction.']),
    k(2, ['’n Sjokoladereep word in 3 gelyke dele gebreek. Elke deel is …', 'A chocolate bar is broken into 3 equal parts. Each part is …'], ['’n derde', 'a third'], [['’n halwe', 'a half'], ['’n kwart', 'a quarter'], ['’n vyfde', 'a fifth']], ['3 gelyke dele: elkeen is ’n derde.', '3 equal parts: each is a third.'], 'chocolate-bar'),
    k(2, ['’n Reep word in 5 gelyke dele gesny. Elke deel is …', 'A bar is cut into 5 equal parts. Each part is …'], ['’n vyfde', 'a fifth'], [['’n halwe', 'a half'], ['’n derde', 'a third'], ['’n kwart', 'a quarter']], ['5 gelyke dele: elkeen is ’n vyfde.', '5 equal parts: each is a fifth.'], 'chocolate-bar'),
    n(2, ['Wat is ’n halwe van 10 appels?', 'What is half of 10 apples?'], '5', ['2', '10', '20'], ['5 + 5 = 10.', '5 + 5 = 10.'], 'red-apple'),
    n(2, ['Wat is ’n halwe van 8 koekies?', 'What is half of 8 cookies?'], '4', ['2', '6', '16'], ['4 + 4 = 8.', '4 + 4 = 8.'], 'cookie'),
    n(2, ['Hoeveel derdes maak ’n heel?', 'How many thirds make a whole?'], '3', ['1', '2', '4'], ['3 derdes maak een heel.', '3 thirds make one whole.']),
    n(3, ['Wat is ’n kwart van 12 lemoene?', 'What is a quarter of 12 oranges?'], '3', ['4', '6', '8'], ['4 groepe van 3 is 12.', '4 groups of 3 make 12.'], 'tangerine'),
    n(3, ['Wat is ’n derde van 12 lekkers?', 'What is a third of 12 sweets?'], '4', ['3', '6', '9'], ['3 groepe van 4 is 12.', '3 groups of 4 make 12.'], 'candy'),
    k(3, ['’n Reep is in 4 dele gesny, maar een deel is baie groter. Is elke deel ’n kwart?', 'A bar is cut into 4 parts, but one part is much bigger. Is each part a quarter?'], ['Nee, die dele is nie gelyk nie', 'No, the parts are not equal'], [['Ja, daar is 4 dele', 'Yes, there are 4 parts'], ['Ja, die grootste is ’n kwart', 'Yes, the biggest is a quarter'], ['Ja, as dit rooi is', 'Yes, if it is red']], ['Kwarte moet ewe groot wees.', 'Quarters must be equal in size.']),
    n(3, ['Wat is ’n halwe van 20?', 'What is half of 20?'], '10', ['2', '5', '40'], ['10 + 10 = 20.', '10 + 10 = 20.']),
    n(3, ['2 derdes van ’n pizza is gekleur. Hoeveel derdes is nie gekleur nie?', '2 thirds of a pizza are coloured. How many thirds are not coloured?'], '1', ['2', '3', '0'], ['3 derdes − 2 derdes = 1 derde.', '3 thirds − 2 thirds = 1 third.'], 'pizza'),
    k(3, ['Wat is groter van dieselfde pizza: ’n halwe of ’n kwart?', 'Which is more of the same pizza: a half or a quarter?'], ['’n Halwe', 'A half'], [['’n Kwart', 'A quarter'], ['Hulle is dieselfde', 'They are the same'], ['’n Vyfde', 'A fifth']], ['Minder dele beteken elke deel is groter.', 'Fewer parts means each part is bigger.'], 'pizza'),
    k(3, ['3 kinders deel een pizza gelyk. Elkeen kry …', '3 children share one pizza equally. Each child gets …'], ['’n derde', 'a third'], [['’n halwe', 'a half'], ['’n kwart', 'a quarter'], ['’n vyfde', 'a fifth']], ['3 gelyke dele is derdes.', '3 equal parts are thirds.'], 'pizza'),
    n(4, ['’n Derde van my 15 lekkers is vir Ma. Hoeveel is dit?', 'A third of my 15 sweets is for Mum. How many is that?'], '5', ['3', '10', '12'], ['3 × 5 = 15.', '3 × 5 = 15.'], 'candy'),
    k(4, ['Jy eet ’n kwart van ’n pizza en jou suster eet ’n kwart. Watter deel is oor?', 'You eat a quarter of a pizza and your sister eats a quarter. How much is left?'], ['’n Halwe', 'A half'], [['’n Kwart', 'A quarter'], ['’n Derde', 'A third'], ['Niks', 'Nothing']], ['2 kwarte is geëet. 2 kwarte bly oor: ’n halwe.', '2 quarters are eaten. 2 quarters are left: a half.'], 'pizza'),
    n(4, ['’n Halwe van ’n getal is 6. Wat is die getal?', 'Half of a number is 6. What is the number?'], '12', ['3', '6', '8'], ['6 + 6 = 12.', '6 + 6 = 12.']),
    k(5, ['Watter een is die grootste?', 'Which one is the biggest?'], ['’n halwe van 14', 'half of 14'], [['’n kwart van 20', 'a quarter of 20'], ['’n derde van 12', 'a third of 12'], ['Hulle is almal gelyk', 'They are all equal']], ['Halwe van 14 is 7, kwart van 20 is 5, derde van 12 is 4.', 'Half of 14 is 7, a quarter of 20 is 5, a third of 12 is 4.']),
  ],
};

// ───────────────────────── Unit 24: money to R99 ─────────────────────────

const coin = (cx: number, cy: number, r: number, v: string, fill: string): string => circ(cx, cy, r, fill) + circ(cx, cy, r - 4, 'none') + num(v, cx, cy, v.length > 1 ? 16 : 24);
const U24_P1 = coin(30, 140, 20, '10', '#e6c36a') + coin(86, 140, 22, '20', '#e6c36a') + coin(146, 140, 25, '50', '#e6c36a') +
  coin(214, 140, 28, '1', '#dfe3e8') + coin(288, 140, 31, '2', '#dfe3e8') + coin(362, 140, 34, '5', '#cfd8dc');
const note = (x: number, y: number, w: number, v: string, fill: string): string => rect(x, y, w, 62, fill, 6) + num(v, x + w / 2 + 6, y + 31, 24);
const U24_P2 = note(20, 40, 100, '10', '#a5d6a7') + note(150, 40, 100, '20', '#d7b58f') + note(280, 40, 100, '50', '#ef9a9a') +
  note(20, 170, 100, '10', '#a5d6a7') + note(130, 170, 100, '10', '#a5d6a7') + ln(250, 192, 276, 192, 5) + ln(250, 208, 276, 208, 5) + note(290, 170, 90, '20', '#d7b58f');
const U24_P3 = nline(50, 350, 200, ['13', '14', '15', '16', '17', '18', '19', '20'], [], 14) +
  `<path d="M50 192 Q200 80 350 192" fill="none" stroke="#e57373" stroke-width="5" stroke-linecap="round"/>`;

const U24: Unit = {
  id: 'maths-g2-money-to-r99',
  title: B('Geld tot R99', 'Money to R99'),
  blurb: B('Tel munte en note en bereken jou kleingeld!', 'Count coins and notes and work out your change!'),
  pic: 'coin',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: money problems to R20' }, { grade: 2, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: money to R99, change' }],
  pages: [
    {
      title: B('Munte', 'Coins'),
      text: B('Ons het munte van 10c, 20c, 50c, R1, R2 en R5.\nHoe groter die waarde, hoe meer kan jy koop.\nTwee 50c-munte maak R1.', 'We have coins of 10c, 20c, 50c, R1, R2 and R5.\nThe bigger the value, the more you can buy.\nTwo 50c coins make R1.'),
      diagram: {
        svg: U24_P1,
        parts: [
          pt('c10', 30, 140, ['10c', '10c'], ['Tien sent.', 'Ten cents.']),
          pt('c50', 146, 140, ['50c', '50c'], ['Vyftig sent: ’n halwe rand.', 'Fifty cents: half a rand.']),
          pt('r1', 214, 140, ['R1', 'R1'], ['Een rand.', 'One rand.']),
          pt('r2', 288, 140, ['R2', 'R2'], ['Twee rand.', 'Two rand.']),
          pt('r5', 362, 140, ['R5', 'R5'], ['Vyf rand: die grootste munt.', 'Five rand: the biggest coin.']),
        ],
      },
    },
    {
      title: B('Note', 'Notes'),
      text: B('Ons het ook note: R10, R20 en R50.\nR10 + R10 = R20.\nTel die waardes bymekaar om te sien hoeveel geld jy het.', 'We also have notes: R10, R20 and R50.\nR10 + R10 = R20.\nAdd up the values to see how much money you have.'),
      diagram: {
        svg: U24_P2,
        parts: [
          pt('n10', 34, 71, ['R10-noot', 'R10 note'], ['Tien rand.', 'Ten rand.']),
          pt('n20', 164, 71, ['R20-noot', 'R20 note'], ['Twintig rand.', 'Twenty rand.']),
          pt('n50', 294, 71, ['R50-noot', 'R50 note'], ['Vyftig rand.', 'Fifty rand.']),
          pt('two', 44, 201, ['Twee R10’s', 'Two R10s'], ['R10 + R10 = R20.', 'R10 + R10 = R20.']),
        ],
      },
      fun: B('Die rand het 100 sent.', 'A rand has 100 cents.'),
    },
    {
      title: B('Kleingeld', 'Change'),
      text: B('’n Boek kos R13. Jy betaal R20.\nTel aan van 13 tot 20.\nDit is R7 kleingeld.', 'A book costs R13. You pay R20.\nCount on from 13 to 20.\nThat is R7 change.'),
      diagram: {
        svg: U24_P3,
        parts: [
          pt('price', 50, 200, ['R13', 'R13'], ['Die prys van die boek.', 'The price of the book.']),
          pt('jump', 200, 136, ['R7', 'R7'], ['Die kleingeld: 20 − 13 = 7.', 'The change: 20 − 13 = 7.']),
          pt('pay', 350, 200, ['R20', 'R20'], ['Dit is wat jy betaal.', 'This is what you pay.']),
        ],
      },
    },
  ],
  asks: [
    k(1, ['Watter munt is die meeste werd?', 'Which coin is worth the most?'], ['R5', 'R5'], [['R2', 'R2'], ['R1', 'R1'], ['50c', '50c']], ['R5 is die grootste munt.', 'R5 is the biggest coin.'], 'coin'),
    n(1, ['Hoeveel is R2 + R2?', 'How much is R2 + R2?'], 'R4', ['R2', 'R3', 'R22'], ['2 + 2 = 4.', '2 + 2 = 4.']),
    k(1, ['Twee 50c-munte is saam …', 'Two 50c coins together are …'], ['R1', 'R1'], [['R2', 'R2'], ['50c', '50c'], ['R5', 'R5']], ['50c + 50c = R1.', '50c + 50c = R1.']),
    n(1, ['Hoeveel is R10 + R10?', 'How much is R10 + R10?'], 'R20', ['R2', 'R30', 'R100'], ['10 + 10 = 20.', '10 + 10 = 20.'], 'dollar-banknote'),
    k(2, ['Watter twee munte maak R7?', 'Which two coins make R7?'], ['R5 en R2', 'R5 and R2'], [['R5 en R5', 'R5 and R5'], ['R2 en R2', 'R2 and R2'], ['R5 en R1', 'R5 and R1']], ['5 + 2 = 7.', '5 + 2 = 7.'], 'coin'),
    n(2, ['Hoeveel is R20 + R5?', 'How much is R20 + R5?'], 'R25', ['R15', 'R20', 'R30'], ['20 + 5 = 25.', '20 + 5 = 25.']),
    n(2, ['Jy het R10 en koop ’n pen vir R4. Hoeveel kleingeld kry jy?', 'You have R10 and buy a pen for R4. How much change do you get?'], 'R6', ['R4', 'R14', 'R5'], ['10 − 4 = 6.', '10 − 4 = 6.'], 'pencil'),
    n(2, ['Hoeveel is R5 + R2 + R1?', 'How much is R5 + R2 + R1?'], 'R8', ['R7', 'R10', 'R6'], ['5 + 2 = 7, en 7 + 1 = 8.', '5 + 2 = 7, and 7 + 1 = 8.']),
    n(2, ['Hoeveel is R50 − R10?', 'How much is R50 − R10?'], 'R40', ['R41', 'R45', 'R60'], ['5 tiene − 1 tien = 4 tiene.', '5 tens − 1 ten = 4 tens.']),
    n(2, ['Hoeveel is 50c + 20c?', 'How much is 50c + 20c?'], '70c', ['30c', '60c', '80c'], ['50 + 20 = 70.', '50 + 20 = 70.']),
    k(3, ['Watter is die meeste geld?', 'Which is the most money?'], ['’n R20-noot', 'a R20 note'], [['R10 + R5 + R2', 'R10 + R5 + R2'], ['R5 + R5 + R5', 'R5 + R5 + R5'], ['R10 + R5', 'R10 + R5']], ['R10 + R5 + R2 is net R17. R20 is meer.', 'R10 + R5 + R2 is only R17. R20 is more.']),
    n(3, ['’n Boek kos R13. Jy betaal R20. Hoeveel kleingeld?', 'A book costs R13. You pay R20. How much change?'], 'R7', ['R3', 'R13', 'R33'], ['Tel aan van 13 tot 20: R7.', 'Count on from 13 to 20: R7.'], 'books'),
    n(3, ['Hoeveel is R25 + R18?', 'How much is R25 + R18?'], 'R43', ['R33', 'R42', 'R53'], ['25 + 10 = 35, en 35 + 8 = 43.', '25 + 10 = 35, and 35 + 8 = 43.'], 'money-bag'),
    n(3, ['’n Roomys kos R9. Jy betaal R10. Hoeveel kleingeld?', 'An ice cream costs R9. You pay R10. How much change?'], 'R1', ['R2', 'R9', 'R11'], ['10 − 9 = 1.', '10 − 9 = 1.'], 'ice-cream'),
    n(3, ['Wat is die kleinste aantal munte wat R7 maak?', 'What is the smallest number of coins that make R7?'], '2', ['3', '4', '7'], ['R5 en R2 is net 2 munte.', 'R5 and R2 is only 2 coins.']),
    n(3, ['Hoeveel is R30 − R12?', 'How much is R30 − R12?'], 'R18', ['R22', 'R28', 'R42'], ['30 − 10 = 20, en 20 − 2 = 18.', '30 − 10 = 20, and 20 − 2 = 18.']),
    n(3, ['Jy het R50 en koop brood vir R15. Hoeveel kleingeld?', 'You have R50 and buy bread for R15. How much change?'], 'R35', ['R25', 'R45', 'R65'], ['50 − 15 = 35.', '50 − 15 = 35.'], 'bread'),
    n(4, ['Jy koop ’n bal vir R12 en ’n koek vir R8. Jy betaal met R50. Kleingeld?', 'You buy a ball for R12 and a cake for R8. You pay with R50. Change?'], 'R30', ['R20', 'R38', 'R42'], ['12 + 8 = 20, en 50 − 20 = 30.', '12 + 8 = 20, and 50 − 20 = 30.'], 'soccer-ball'),
    n(4, ['Thandi het R10, R5 en R2. ’n Speelding kos R20. Hoeveel meer het sy nodig?', 'Thandi has R10, R5 and R2. A toy costs R20. How much more does she need?'], 'R3', ['R2', 'R5', 'R7'], ['10 + 5 + 2 = 17, en 20 − 17 = 3.', '10 + 5 + 2 = 17, and 20 − 17 = 3.'], 'teddy-bear'),
    k(4, ['Watter een maak NIE R10 nie?', 'Which one does NOT make R10?'], ['R5 + R2 + R2', 'R5 + R2 + R2'], [['R5 + R5', 'R5 + R5'], ['R2 + R2 + R2 + R2 + R2', 'R2 + R2 + R2 + R2 + R2'], ['R5 + R2 + R2 + R1', 'R5 + R2 + R2 + R1']], ['R5 + R2 + R2 is net R9.', 'R5 + R2 + R2 is only R9.']),
    k(5, ['Sipho het 4 munte van R2. Lindi het 2 munte van R5. Wie het meer en hoeveel?', 'Sipho has 4 coins of R2. Lindi has 2 coins of R5. Who has more, and how much more?'], ['Lindi, R2 meer', 'Lindi, R2 more'], [['Sipho, R2 meer', 'Sipho, R2 more'], ['Lindi, R6 meer', 'Lindi, R6 more'], ['Ewe veel', 'The same']], ['Sipho: 8. Lindi: 10. Dus R2 meer.', 'Sipho: 8. Lindi: 10. So R2 more.']),
  ],
};

// ───────────────────────── Unit 25: 3-D objects, 2-D shapes and symmetry ─────────────────────────

const U25_P1 =
  circ(80, 150, 55, '#90caf9') + `<path d="M50 125 Q60 100 85 98" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M150 105 V200 A50 16 0 0 0 250 200 V105Z" fill="#ffcc80" ${ST} stroke-linejoin="round"/><ellipse cx="200" cy="105" rx="50" ry="16" fill="#ffe0b2" ${ST}/>` +
  rect(290, 130, 70, 70, '#a5d6a7') + poly([[290, 130], [312, 108], [382, 108], [360, 130]], '#c8e6c9') + poly([[360, 130], [382, 108], [382, 178], [360, 200]], '#81c784');
const U25_P2 =
  circ(52, 150, 38, '#f48fb1') + poly([[105, 192], [185, 192], [145, 110]], '#ffe082') + rect(205, 110, 80, 80, '#90caf9') + rect(300, 125, 90, 50, '#a5d6a7');
const U25_P3 =
  `<ellipse cx="82" cy="115" rx="40" ry="30" fill="#ffcc80" ${ST}/><ellipse cx="158" cy="115" rx="40" ry="30" fill="#ffcc80" ${ST}/>` +
  `<ellipse cx="92" cy="180" rx="28" ry="24" fill="#f48fb1" ${ST}/><ellipse cx="148" cy="180" rx="28" ry="24" fill="#f48fb1" ${ST}/>` +
  `<ellipse cx="120" cy="150" rx="8" ry="52" fill="#5d4037" ${ST}/>` + circ(82, 115, 8, '#fff') + circ(158, 115, 8, '#fff') +
  dashed(120, 70, 120, 238) + rect(250, 100, 120, 100, '#b3e5fc') + dashed(310, 88, 310, 212) + dashed(238, 150, 382, 150);

const U25: Unit = {
  id: 'maths-g2-shapes-and-symmetry',
  title: B('Vorms en simmetrie', 'Shapes and symmetry'),
  blurb: B('Watter voorwerp rol en watter een skuif?', 'Which object rolls and which one slides?'),
  pic: 'soccer-ball',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Mathematics', topic: 'Space and Shape (Geometry): 3-D objects (balls, boxes, cylinders)' }, { grade: 2, term: 2, subject: 'Mathematics', topic: 'Space and Shape (Geometry): 2-D shapes and symmetry' }],
  pages: [
    {
      title: B('Voorwerpe wat jy vashou', 'Objects you can hold'),
      text: B('’n Bal rol oral heen.\n’n Blikkie is ’n silinder. Dit rol en dit stapel.\n’n Boks skuif en stapel, maar dit rol nie.', 'A ball rolls everywhere.\nA tin is a cylinder. It rolls and it stacks.\nA box slides and stacks, but it does not roll.'),
      diagram: {
        svg: U25_P1,
        parts: [
          pt('ball', 80, 150, ['Bal', 'Ball'], ['Rond. Dit rol.', 'Round. It rolls.']),
          pt('tin', 200, 160, ['Silinder', 'Cylinder'], ['Soos ’n blikkie. Dit rol en stapel.', 'Like a tin. It rolls and stacks.']),
          pt('top', 200, 105, ['Sirkel', 'Circle'], ['Die bokant van ’n blikkie is ’n sirkel.', 'The top of a tin is a circle.']),
          pt('box', 325, 165, ['Boks', 'Box'], ['Platte kante. Dit skuif en stapel.', 'Flat sides. It slides and stacks.']),
        ],
      },
    },
    {
      title: B('Vlak vorms', 'Flat shapes'),
      text: B('’n Sirkel het ’n ronde sy.\n’n Driehoek het 3 reguit sye.\n’n Vierkant het 4 gelyke sye.\n’n Reghoek het 4 reguit sye.', 'A circle has a round side.\nA triangle has 3 straight sides.\nA square has 4 equal sides.\nA rectangle has 4 straight sides.'),
      diagram: {
        svg: U25_P2,
        parts: [
          pt('circle', 52, 150, ['Sirkel', 'Circle'], ['Een ronde sy. Geen reguit sye.', 'One round side. No straight sides.']),
          pt('tri', 145, 165, ['Driehoek', 'Triangle'], ['3 reguit sye en 3 hoeke.', '3 straight sides and 3 corners.']),
          pt('sq', 245, 150, ['Vierkant', 'Square'], ['4 reguit sye. Almal ewe lank.', '4 straight sides. All the same length.']),
          pt('rect', 345, 150, ['Reghoek', 'Rectangle'], ['4 reguit sye. Twee lang, twee kort.', '4 straight sides. Two long, two short.']),
        ],
      },
    },
    {
      title: B('Simmetrie', 'Symmetry'),
      text: B('Vou ’n vlinder in die middel. Die twee helftes pas op mekaar.\nDie vou-lyn is die simmetrielyn.\n’n Reghoek het twee simmetrielyne.', 'Fold a butterfly down the middle. The two halves match.\nThe fold line is the line of symmetry.\nA rectangle has two lines of symmetry.'),
      diagram: {
        svg: U25_P3,
        parts: [
          pt('line', 120, 85, ['Simmetrielyn', 'Line of symmetry'], ['Dit sny die vlinder in twee gelyke helftes.', 'It cuts the butterfly into two matching halves.']),
          pt('lw', 82, 115, ['Linkervlerk', 'Left wing'], ['Dit lyk soos die regtervlerk.', 'It looks like the right wing.']),
          pt('rw', 158, 115, ['Regtervlerk', 'Right wing'], ['Die spieëlbeeld van die linkervlerk.', 'The mirror image of the left wing.']),
          pt('l1', 310, 120, ['Lyn 1', 'Line 1'], ['Die reghoek se regop simmetrielyn.', 'The rectangle’s upright line of symmetry.']),
          pt('l2', 350, 150, ['Lyn 2', 'Line 2'], ['Die plat simmetrielyn. Dus is daar 2 lyne.', 'The flat line of symmetry. So there are 2 lines.']),
        ],
      },
    },
  ],
  asks: [
    k(1, ['Watter voorwerp rol die beste?', 'Which object rolls best?'], ['’n Bal', 'A ball'], [['’n Skoenboks', 'A shoebox'], ['’n Boek', 'A book'], ['’n Dobbelsteen', 'A dice']], ['Ronde voorwerpe rol.', 'Round objects roll.'], 'soccer-ball'),
    n(1, ['Hoeveel reguit sye het ’n sirkel?', 'How many straight sides does a circle have?'], '0', ['1', '3', '4'], ['’n Sirkel het net ’n ronde sy.', 'A circle has only a round side.']),
    n(1, ['Hoeveel sye het ’n driehoek?', 'How many sides does a triangle have?'], '3', ['2', '4', '5'], ['Drie-hoek: 3 sye.', 'Tri-angle: 3 sides.']),
    n(1, ['Hoeveel sye het ’n vierkant?', 'How many sides does a square have?'], '4', ['3', '5', '6'], ['’n Vierkant het 4 gelyke sye.', 'A square has 4 equal sides.']),
    k(2, ['Watter voorwerp is ’n silinder?', 'Which object is a cylinder?'], ['’n Blikkie', 'A tin'], [['’n Bal', 'A ball'], ['’n Skoenboks', 'A shoebox'], ['’n Dobbelsteen', 'A dice']], ['’n Blikkie het 2 sirkels en ’n gebuigde kant.', 'A tin has 2 circles and a curved side.'], 'canned-food'),
    n(2, ['Hoeveel reguit sye het ’n reghoek?', 'How many straight sides does a rectangle have?'], '4', ['3', '5', '6'], ['’n Reghoek het 4 reguit sye.', 'A rectangle has 4 straight sides.']),
    k(2, ['Watter vorm het net ’n ronde sy?', 'Which shape has only a round side?'], ['Sirkel', 'Circle'], [['Vierkant', 'Square'], ['Driehoek', 'Triangle'], ['Reghoek', 'Rectangle']], ['Al die ander het reguit sye.', 'All the others have straight sides.']),
    k(2, ['Watter voorwerp skuif en stapel maklik, maar rol nie?', 'Which object slides and stacks easily but does not roll?'], ['’n Skoenboks', 'A shoebox'], [['’n Bal', 'A ball'], ['’n Lemoen', 'An orange'], ['’n Tennisbal', 'A tennis ball']], ['Plat kante skuif en stapel.', 'Flat sides slide and stack.'], 'package'),
    k(2, ['’n Dobbelsteen het die vorm van ’n …', 'A dice has the shape of a …'], ['boks', 'box'], [['bal', 'ball'], ['blikkie', 'tin'], ['driehoek', 'triangle']], ['Dit het plat kante soos ’n boks.', 'It has flat sides like a box.'], 'game-die'),
    k(2, ['’n Bord lyk van bo af soos watter vorm?', 'From above, a plate looks like which shape?'], ['Sirkel', 'Circle'], [['Vierkant', 'Square'], ['Driehoek', 'Triangle'], ['Reghoek', 'Rectangle']], ['’n Bord is rond.', 'A plate is round.']),
    k(3, ['Watter voorwerp rol EN stapel?', 'Which object rolls AND stacks?'], ['’n Blikkie', 'A tin'], [['’n Bal', 'A ball'], ['’n Boek', 'A book'], ['’n Dobbelsteen', 'A dice']], ['’n Blikkie rol op sy sy en stapel regop.', 'A tin rolls on its side and stacks upright.'], 'canned-food'),
    k(3, ['Wat doen ’n simmetrielyn met ’n vorm?', 'What does a line of symmetry do to a shape?'], ['Dit sny dit in twee gelyke helftes', 'It cuts it into two matching halves'], [['Dit maak dit groter', 'It makes it bigger'], ['Dit verander die kleur', 'It changes the colour'], ['Dit tel die sye', 'It counts the sides']], ['Die twee helftes pas presies op mekaar.', 'The two halves match exactly.']),
    k(3, ['’n Vlinder se twee vlerke is …', 'A butterfly’s two wings are …'], ['mekaar se spieëlbeeld', 'mirror images of each other'], [['een groot en een klein', 'one big and one small'], ['bo-op mekaar', 'on top of each other'], ['van verskillende vorms', 'different shapes']], ['Die een vlerk is die spieëlbeeld van die ander.', 'One wing is the mirror image of the other.'], 'butterfly'),
    n(3, ['Hoeveel simmetrielyne het ’n gewone hart?', 'How many lines of symmetry does an ordinary heart have?'], '1', ['0', '2', '4'], ['Net een lyn, reg af die middel.', 'Only one line, straight down the middle.'], 'red-heart'),
    k(3, ['Watter vorm het 3 reguit sye en 3 hoeke?', 'Which shape has 3 straight sides and 3 corners?'], ['Driehoek', 'Triangle'], [['Vierkant', 'Square'], ['Reghoek', 'Rectangle'], ['Sirkel', 'Circle']], ['Dit is ’n driehoek.', 'That is a triangle.']),
    k(3, ['Watter twee vorms het 4 reguit sye?', 'Which two shapes have 4 straight sides?'], ['Vierkant en reghoek', 'Square and rectangle'], [['Driehoek en sirkel', 'Triangle and circle'], ['Driehoek en vierkant', 'Triangle and square'], ['Sirkel en reghoek', 'Circle and rectangle']], ['Albei het 4 reguit sye.', 'Both have 4 straight sides.']),
    k(3, ['Watter sin oor ’n vierkant en ’n reghoek is waar?', 'Which sentence about a square and a rectangle is true?'], ['Albei het 4 reguit sye', 'Both have 4 straight sides'], [['Albei het ronde sye', 'Both have round sides'], ['Albei het 3 hoeke', 'Both have 3 corners'], ['Albei het geen hoeke', 'Both have no corners']], ['Albei het 4 reguit sye en 4 hoeke.', 'Both have 4 straight sides and 4 corners.']),
    n(4, ['Hoeveel simmetrielyne het ’n reghoek wat nie ’n vierkant is nie?', 'How many lines of symmetry does a rectangle that is not a square have?'], '2', ['1', '3', '4'], ['Een regop en een plat lyn.', 'One upright and one flat line.']),
    k(4, ['Ek vou papier presies in die middel en sny ’n halwe hart by die vou uit. Wat kry ek as ek oopmaak?', 'I fold paper exactly in the middle and cut half a heart along the fold. What do I get when I open it?'], ['’n Volle hart', 'A whole heart'], [['Twee harte', 'Two hearts'], ['’n Halwe hart', 'Half a heart'], ['’n Vierkant', 'A square']], ['Die twee helftes vorm een volle hart.', 'The two halves make one whole heart.'], 'red-heart'),
    k(4, ['Ek het 4 reguit sye. Al my sye is ewe lank. Wat is ek?', 'I have 4 straight sides. All my sides are the same length. What am I?'], ['Vierkant', 'Square'], [['Driehoek', 'Triangle'], ['Sirkel', 'Circle'], ['Silinder', 'Cylinder']], ['Net ’n vierkant het 4 gelyke sye.', 'A square has 4 equal sides.']),
    n(5, ['Hoeveel simmetrielyne het ’n vierkant?', 'How many lines of symmetry does a square have?'], '4', ['1', '2', '3'], ['Twee deur die middel, twee deur die hoeke.', 'Two through the middle, two through the corners.']),
  ],
};

// ───────────────────────── Unit 26: clock and calendar ─────────────────────────

const U26_P1 = clock(105, 150, 85, 3, 0) + clock(295, 150, 85, 6, 30);
const U26_P2 = clock(105, 150, 85, 2, 15) + clock(295, 150, 85, 3, 45);
const U26_P3 = (() => {
  let s = '';
  for (let c = 0; c < 7; c++) {
    const we = c >= 5;
    s += `<rect x="${25 + c * 50}" y="20" width="50" height="26" fill="${we ? '#f48fb1' : '#90caf9'}" ${ST}/>`;
    for (let r = 0; r < 5; r++) {
      const d = r * 7 + c + 1;
      s += `<rect x="${25 + c * 50}" y="${46 + r * 40}" width="50" height="40" fill="${we ? '#fde4ec' : '#ffffff'}" ${ST}/>`;
      if (d <= 30) s += num(d, 50 + c * 50, 66 + r * 40, 18);
    }
  }
  return s;
})();

const U26: Unit = {
  id: 'maths-g2-clock-and-calendar',
  title: B('Horlosie en kalender', 'Clock and calendar'),
  blurb: B('Lees die tyd en vind die regte dag!', 'Read the time and find the right day!'),
  pic: 'alarm-clock',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Mathematics', topic: 'Measurement: time (hours and half hours)' }, { grade: 2, term: 3, subject: 'Mathematics', topic: 'Measurement: time (quarter hours), calendar' }],
  pages: [
    {
      title: B('Hele en halwe ure', 'Whole and half hours'),
      text: B('Die kort wyser wys die uur. Die lang wyser wys die minute.\nLang wyser op 12: dit is 3 uur.\nLang wyser op 6: dit is ’n half-uur verder, soos 6:30.', 'The short hand shows the hour. The long hand shows the minutes.\nLong hand on 12: it is 3 o’clock.\nLong hand on 6: it is half an hour later, like 6:30.'),
      diagram: {
        svg: U26_P1,
        parts: [
          pt('s1', 128, 150, ['Kort wyser', 'Short hand'], ['Dit wys na 3: die uur.', 'It points to 3: the hour.']),
          pt('l1', 105, 110, ['Lang wyser', 'Long hand'], ['Dit wys na 12: presies op die uur.', 'It points to 12: exactly on the hour.']),
          pt('l2', 295, 200, ['Lang wyser op 6', 'Long hand on 6'], ['’n Half-uur is verby.', 'Half an hour has passed.']),
          pt('s2', 290, 167, ['Kort wyser', 'Short hand'], ['Tussen 6 en 7: dit is 6:30.', 'Between 6 and 7: it is 6:30.']),
        ],
      },
    },
    {
      title: B('Kwart oor en kwart voor', 'Quarter past and quarter to'),
      text: B('Lang wyser op 3: kwart oor. 2:15.\nLang wyser op 9: kwart voor. 3:45 is kwart voor 4.\nEen kwart van ’n uur is 15 minute.', 'Long hand on 3: quarter past. 2:15.\nLong hand on 9: quarter to. 3:45 is quarter to 4.\nOne quarter of an hour is 15 minutes.'),
      diagram: {
        svg: U26_P2,
        parts: [
          pt('q1', 152, 150, ['Lang wyser op 3', 'Long hand on 3'], ['Kwart oor 2: 2:15.', 'Quarter past 2: 2:15.']),
          pt('h1', 133, 143, ['Kort wyser', 'Short hand'], ['Net verby die 2.', 'Just past the 2.']),
          pt('q2', 250, 150, ['Lang wyser op 9', 'Long hand on 9'], ['Kwart voor 4: 3:45.', 'Quarter to 4: 3:45.']),
          pt('h2', 316, 158, ['Kort wyser', 'Short hand'], ['Amper by die 4.', 'Almost at the 4.']),
        ],
      },
    },
    {
      title: B('Die kalender', 'The calendar'),
      text: B('7 dae maak ’n week: Maandag tot Sondag.\nSaterdag en Sondag is die naweek.\n12 maande maak ’n jaar.', '7 days make a week: Monday to Sunday.\nSaturday and Sunday are the weekend.\n12 months make a year.'),
      diagram: {
        svg: U26_P3,
        parts: [
          pt('mon', 50, 33, ['Maandag', 'Monday'], ['Die eerste dag van die week.', 'The first day of the week.']),
          pt('sun', 350, 33, ['Sondag', 'Sunday'], ['Die laaste dag van die week.', 'The last day of the week.']),
          pt('week', 32, 51, ['Een week', 'One week'], ['Een ry is 7 dae.', 'One row is 7 days.']),
          pt('we', 300, 238, ['Naweek', 'Weekend'], ['Die pienk dae: Saterdag en Sondag.', 'The pink days: Saturday and Sunday.']),
        ],
      },
      fun: B('Daar is 12 maande, van Januarie tot Desember.', 'There are 12 months, from January to December.'),
    },
  ],
  asks: [
    k(1, ['Die kort wyser wys na 3 en die lang wyser na 12. Hoe laat is dit?', 'The short hand points to 3 and the long hand to 12. What time is it?'], ['3 uur', '3 o’clock'], [['12 uur', '12 o’clock'], ['3:30', '3:30'], ['3:15', '3:15']], ['Lang wyser op 12 is presies op die uur.', 'Long hand on 12 means exactly on the hour.'], 'three-oclock'),
    n(1, ['Hoeveel dae is daar in ’n week?', 'How many days are there in a week?'], '7', ['5', '6', '10'], ['Maandag tot Sondag is 7 dae.', 'Monday to Sunday is 7 days.']),
    k(1, ['Watter dag kom ná Maandag?', 'Which day comes after Monday?'], ['Dinsdag', 'Tuesday'], [['Sondag', 'Sunday'], ['Woensdag', 'Wednesday'], ['Vrydag', 'Friday']], ['Maandag, dan Dinsdag.', 'Monday, then Tuesday.'], 'calendar'),
    n(1, ['Hoeveel maande is daar in ’n jaar?', 'How many months are there in a year?'], '12', ['7', '10', '52'], ['Januarie tot Desember is 12 maande.', 'January to December is 12 months.']),
    n(2, ['Die kort wyser is tussen 4 en 5 en die lang wyser wys na 6. Hoe laat is dit?', 'The short hand is between 4 and 5 and the long hand points to 6. What time is it?'], '4:30', ['5:30', '4:06', '6:04'], ['Lang wyser op 6 is ’n half-uur ná 4 uur.', 'Long hand on 6 is half an hour after 4 o’clock.']),
    k(2, ['Watter dag is 3 dae ná Maandag?', 'Which day is 3 days after Monday?'], ['Donderdag', 'Thursday'], [['Woensdag', 'Wednesday'], ['Vrydag', 'Friday'], ['Dinsdag', 'Tuesday']], ['Dinsdag, Woensdag, Donderdag.', 'Tuesday, Wednesday, Thursday.']),
    k(2, ['Watter maand kom ná Mei?', 'Which month comes after May?'], ['Junie', 'June'], [['April', 'April'], ['Julie', 'July'], ['Maart', 'March']], ['Mei, dan Junie.', 'May, then June.']),
    n(2, ['Die lang wyser wys na 3. Hoeveel minute ná die uur is dit?', 'The long hand points to 3. How many minutes past the hour is it?'], '15', ['3', '30', '45'], ['’n Kwart van ’n uur is 15 minute.', 'A quarter of an hour is 15 minutes.']),
    n(2, ['Hoeveel dae is dit van die 5de tot die 12de?', 'How many days is it from the 5th to the 12th?'], '7', ['5', '6', '8'], ['12 − 5 = 7: een week.', '12 − 5 = 7: one week.']),
    k(2, ['Watter dag kom net voor Sondag?', 'Which day comes just before Sunday?'], ['Saterdag', 'Saturday'], [['Vrydag', 'Friday'], ['Maandag', 'Monday'], ['Donderdag', 'Thursday']], ['Saterdag en Sondag is die naweek.', 'Saturday and Sunday are the weekend.']),
    n(3, ['Wat is kwart oor 2?', 'What is quarter past 2?'], '2:15', ['2:45', '2:30', '3:15'], ['15 minute ná 2 uur.', '15 minutes after 2 o’clock.'], 'two-oclock'),
    n(3, ['Wat is kwart voor 4?', 'What is quarter to 4?'], '3:45', ['4:15', '3:15', '4:45'], ['15 minute voor 4 uur is 3:45.', '15 minutes before 4 o’clock is 3:45.']),
    k(3, ['Hoe laat is half ses?', 'What time is half past five?'], ['5:30', '5:30'], [['6:30', '6:30'], ['6:00', '6:00'], ['5:15', '5:15']], ['Half ses en half-uur ná vyf is dieselfde: 5:30.', 'Half past five is 5:30.']),
    k(3, ['Skool begin om 8:00 en eindig om 2:00 (middag). Hoe lank is dit?', 'School starts at 8:00 and ends at 2:00 (afternoon). How long is that?'], ['6 uur', '6 hours'], [['2 uur', '2 hours'], ['8 uur', '8 hours'], ['10 uur', '10 hours']], ['8 → 12 is 4 uur, en 12 → 2 is 2 uur: 6 uur.', '8 → 12 is 4 hours, and 12 → 2 is 2 hours: 6 hours.']),
    k(3, ['Vandag is Woensdag. Watter dag is môre?', 'Today is Wednesday. Which day is tomorrow?'], ['Donderdag', 'Thursday'], [['Dinsdag', 'Tuesday'], ['Vrydag', 'Friday'], ['Maandag', 'Monday']], ['Môre is die dag ná vandag.', 'Tomorrow is the day after today.']),
    n(3, ['Hoeveel dae is 2 weke?', 'How many days are 2 weeks?'], '14', ['7', '12', '20'], ['7 + 7 = 14.', '7 + 7 = 14.']),
    k(3, ['Watter maand is die laaste van die jaar?', 'Which month is the last of the year?'], ['Desember', 'December'], [['November', 'November'], ['Januarie', 'January'], ['Junie', 'June']], ['Desember is die twaalfde maand.', 'December is the twelfth month.']),
    n(4, ['Vandag is die 5de. My verjaarsdag is oor 7 dae. Watter datum is dit?', 'Today is the 5th. My birthday is in 7 days. Which date is it?'], '12de', ['2de', '7de', '13de'], ['5 + 7 = 12.', '5 + 7 = 12.'], 'tear-off-calendar'),
    k(4, ['’n Fliek begin om 2:00 en eindig om 4:30. Hoe lank is dit?', 'A film starts at 2:00 and ends at 4:30. How long is it?'], ['2 uur 30 minute', '2 hours 30 minutes'], [['2 uur', '2 hours'], ['3 uur 30 minute', '3 hours 30 minutes'], ['4 uur 30 minute', '4 hours 30 minutes']], ['2:00 → 4:00 is 2 uur, en 4:00 → 4:30 is ’n half-uur.', '2:00 → 4:00 is 2 hours, and 4:00 → 4:30 is half an hour.']),
    k(4, ['Vandag is Vrydag. Watter dag is dit oor 4 dae?', 'Today is Friday. Which day is it in 4 days?'], ['Dinsdag', 'Tuesday'], [['Maandag', 'Monday'], ['Woensdag', 'Wednesday'], ['Sondag', 'Sunday']], ['Saterdag, Sondag, Maandag, Dinsdag.', 'Saturday, Sunday, Monday, Tuesday.']),
    n(5, ['Dit is kwart voor 3. Hoe laat is dit oor 30 minute?', 'It is quarter to 3. What time is it in 30 minutes?'], '3:15', ['3:30', '2:15', '3:45'], ['2:45 + 15 minute = 3:00, en nog 15 minute is 3:15.', '2:45 + 15 minutes = 3:00, and 15 more minutes is 3:15.']),
  ],
};

// ───────────────────────── Unit 27: metres, kilograms and litres ─────────────────────────

const U27_P1 = (() => {
  let s = rect(30, 60, 340, 34, '#ffe082');
  for (let i = 1; i < 10; i++) s += ln(30 + i * 34, 60, 30 + i * 34, i === 5 ? 82 : 74);
  s += num(0, 30, 118, 16) + num(1, 370, 118, 16) + ln(30, 200, 370, 200, 10, '#a1887f');
  for (let i = 0; i < 17; i++) s += ln(38 + i * 20, 194, 44 + i * 20, 206, 2, '#6d4c41');
  return s;
})();
const U27_P2 = (() => {
  let s = rect(150, 8, 100, 42, '#fff8e1', 6) + num(2, 200, 29, 22, '#c62828') + rect(110, 50, 180, 14, '#b0bec5', 4) + rect(90, 64, 220, 206, '#cfd8dc', 18) + circ(200, 165, 80, '#ffffff');
  for (let v = 0; v <= 5; v++) {
    const a = (-135 + v * 54) * Math.PI / 180;
    s += ln(r1(200 + 66 * Math.sin(a)), r1(165 - 66 * Math.cos(a)), r1(200 + 76 * Math.sin(a)), r1(165 - 76 * Math.cos(a)), 3);
    s += num(v, r1(200 + 50 * Math.sin(a)), r1(165 - 50 * Math.cos(a)), 14);
  }
  const t = (-135 + 2 * 54) * Math.PI / 180;
  return s + ln(200, 165, r1(200 + 44 * Math.sin(t)), r1(165 - 44 * Math.cos(t)), 4, '#e53935') + circ(200, 165, 6, '#333');
})();
const U27_P3 = (() => {
  const L = (y: number) => r1(140 + (10 * (y - 40)) / 210);
  let s = poly([[L(150), 150], [r1(400 - L(150)), 150], [250, 250], [150, 250]], '#81d4fa');
  s += `<path d="M260 80 Q312 80 306 130 Q300 172 254 182" fill="none" stroke="#333" stroke-width="8" stroke-linecap="round"/>`;
  s += `<path d="M140 40 L150 250 H250 L260 40" fill="none" ${ST} stroke-linejoin="round"/>`;
  for (const [y, v] of [[200, 1], [150, 2], [100, 3]] as Array<[number, number]>) s += ln(L(y), y, L(y) + 24, y, 3) + num(v, 112, y, 16);
  return s;
})();

const U27: Unit = {
  id: 'maths-g2-measure-metre-kg-litre',
  title: B('Meter, kilogram en liter', 'Metres, kilograms and litres'),
  blurb: B('Hoe lank, hoe swaar, hoeveel water?', 'How long, how heavy, how much water?'),
  pic: 'balance-scale',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Mathematics', topic: 'Measurement: length (metre), mass (kilogram), capacity (litre)' }],
  pages: [
    {
      title: B('Meter', 'Metres'),
      text: B('Ons meet lengte in meter.\n’n Meterstok is 1 meter lank.\nHierdie tou is ook 1 meter lank.', 'We measure length in metres.\nA metre stick is 1 metre long.\nThis rope is also 1 metre long.'),
      diagram: {
        svg: U27_P1,
        parts: [
          pt('start', 30, 77, ['Begin: 0', 'Start: 0'], ['Hier begin ons meet.', 'This is where we start to measure.']),
          pt('half', 200, 77, ['’n Halwe meter', 'Half a metre'], ['Die middel van die meterstok.', 'The middle of the metre stick.']),
          pt('end', 370, 77, ['1 meter', '1 metre'], ['Die einde van die meterstok.', 'The end of the metre stick.']),
          pt('rope', 200, 200, ['Tou', 'Rope'], ['Dit is ewe lank as die meterstok.', 'It is as long as the metre stick.']),
        ],
      },
    },
    {
      title: B('Kilogram', 'Kilograms'),
      text: B('Ons meet massa in kilogram (kg).\nOp die skaal staan ’n sak rys.\nDie naald wys na 2. Die rys weeg 2 kg.', 'We measure mass in kilograms (kg).\nOn the scale is a bag of rice.\nThe needle points to 2. The rice weighs 2 kg.'),
      diagram: {
        svg: U27_P2,
        parts: [
          pt('bag', 200, 14, ['Sak rys', 'Bag of rice'], ['Dit staan op die skaal.', 'It stands on the scale.']),
          pt('needle', 188, 143, ['Naald', 'Needle'], ['Dit wys na 2: dit is 2 kg.', 'It points to 2: that is 2 kg.']),
          pt('dial', 262, 190, ['Syfers', 'Numbers'], ['0 tot 5 kilogram.', '0 to 5 kilograms.']),
          pt('scale', 120, 240, ['Skaal', 'Scale'], ['Dit weeg dinge vir ons.', 'It weighs things for us.']),
        ],
      },
    },
    {
      title: B('Liter', 'Litres'),
      text: B('Ons meet water en melk in liter.\nDie kan het lyne vir 1, 2 en 3 liter.\nDie water kom by die 2-lyn: 2 liter.', 'We measure water and milk in litres.\nThe jug has lines for 1, 2 and 3 litres.\nThe water reaches the 2 line: 2 litres.'),
      diagram: {
        svg: U27_P3,
        parts: [
          pt('water', 200, 190, ['Water', 'Water'], ['Dit kom by die 2-lyn.', 'It reaches the 2 line.']),
          pt('l2', 153, 150, ['2-lyn', '2 line'], ['Dit beteken 2 liter.', 'It means 2 litres.']),
          pt('l3', 153, 100, ['3-lyn', '3 line'], ['Nog ’n liter bo die water.', 'One more litre above the water.']),
          pt('handle', 303, 130, ['Handvatsel', 'Handle'], ['Hiermee hou jy die kan vas.', 'You hold the jug by this.']),
        ],
      },
      fun: B('’n Melkhouer van 2 liter is dieselfde as 2 bottels van 1 liter.', 'A 2 litre milk bottle holds the same as two 1 litre bottles.'),
    },
  ],
  asks: [
    k(1, ['Wat meet ons met ’n meterstok?', 'What do we measure with a metre stick?'], ['Lengte', 'Length'], [['Massa', 'Mass'], ['Water', 'Water'], ['Tyd', 'Time']], ['’n Meterstok meet hoe lank iets is.', 'A metre stick measures how long something is.'], 'straight-ruler'),
    k(1, ['Waarmee meet ons massa?', 'What do we use to measure mass?'], ['’n Skaal', 'A scale'], [['’n Liniaal', 'A ruler'], ['’n Horlosie', 'A clock'], ['’n Maatbeker', 'A measuring jug']], ['’n Skaal weeg dinge.', 'A scale weighs things.'], 'balance-scale'),
    k(1, ['Waarmee meet ons hoeveel water in ’n bottel is?', 'What do we use to measure how much water is in a bottle?'], ['’n Maatbeker', 'A measuring jug'], [['’n Skaal', 'A scale'], ['’n Meterstok', 'A metre stick'], ['’n Kalender', 'A calendar']], ['’n Maatbeker meet liters.', 'A measuring jug measures litres.']),
    k(1, ['Wat is swaarder?', 'Which is heavier?'], ['’n Baksteen', 'A brick'], [['’n Pen', 'A pen'], ['Ewe swaar', 'The same'], ['’n Potlood', 'A pencil']], ['’n Baksteen is baie swaar.', 'A brick is very heavy.'], 'brick'),
    n(2, ['Hoeveel is 2 m en 3 m saam?', 'How long are 2 m and 3 m together?'], '5 m', ['6 m', '1 m', '23 m'], ['2 + 3 = 5.', '2 + 3 = 5.']),
    k(2, ['Watter eenheid gebruik ons vir ’n sak rys?', 'Which unit do we use for a bag of rice?'], ['kilogram', 'kilogram'], [['meter', 'metre'], ['liter', 'litre'], ['uur', 'hour']], ['Massa meet ons in kilogram.', 'We measure mass in kilograms.'], 'sheaf-of-rice'),
    k(2, ['Watter eenheid gebruik ons vir melk in ’n bottel?', 'Which unit do we use for milk in a bottle?'], ['liter', 'litre'], [['kilogram', 'kilogram'], ['meter', 'metre'], ['uur', 'hour']], ['Melk meet ons in liter.', 'We measure milk in litres.'], 'glass-of-milk'),
    k(2, ['Wat is swaarder: 2 kg rys of 1 kg meel?', 'Which is heavier: 2 kg of rice or 1 kg of flour?'], ['2 kg rys', '2 kg of rice'], [['1 kg meel', '1 kg of flour'], ['Hulle weeg dieselfde', 'They weigh the same'], ['Meel, want dis fyn', 'Flour, because it is fine']], ['2 kg is meer as 1 kg.', '2 kg is more than 1 kg.']),
    n(2, ['Die naald op die skaal wys na 3. Hoeveel weeg die pakkie?', 'The needle on the scale points to 3. How much does the parcel weigh?'], '3 kg', ['2 kg', '4 kg', '30 kg'], ['Die syfer waarna die naald wys.', 'The number the needle points to.'], 'package'),
    n(2, ['Die water kom by die 2-lyn van die kan. Hoeveel water is dit?', 'The water reaches the 2 line of the jug. How much water is it?'], '2 liter', ['1 liter', '3 liter', '20 liter'], ['Die lyn sê hoeveel liter.', 'The line tells how many litres.']),
    n(3, ['Hoeveel liter is 2 bottels van 1 liter saam?', 'How many litres are 2 bottles of 1 litre together?'], '2 liter', ['1 liter', '3 liter', '4 liter'], ['1 + 1 = 2.', '1 + 1 = 2.']),
    n(3, ['’n Tou is 4 m lank. Jy sny 1 m af. Hoeveel is oor?', 'A rope is 4 m long. You cut off 1 m. How much is left?'], '3 m', ['5 m', '2 m', '1 m'], ['4 − 1 = 3.', '4 − 1 = 3.']),
    n(3, ['Daar is 5 liter verf. Jy gebruik 2 liter. Hoeveel is oor?', 'There are 5 litres of paint. You use 2 litres. How much is left?'], '3 liter', ['7 liter', '2 liter', '10 liter'], ['5 − 2 = 3.', '5 − 2 = 3.']),
    n(3, ['’n Sak rys is 2 kg en ’n sak meel is 1 kg. Hoeveel weeg hulle saam?', 'A bag of rice is 2 kg and a bag of flour is 1 kg. How much do they weigh together?'], '3 kg', ['1 kg', '2 kg', '21 kg'], ['2 + 1 = 3.', '2 + 1 = 3.']),
    k(3, ['Die naald is net verby die 2, maar nog voor die 3. Hoeveel weeg dit omtrent?', 'The needle is just past 2 but before 3. About how much does it weigh?'], ['’n Bietjie meer as 2 kg', 'A little more than 2 kg'], [['Presies 2 kg', 'Exactly 2 kg'], ['Presies 3 kg', 'Exactly 3 kg'], ['’n Bietjie minder as 2 kg', 'A little less than 2 kg']], ['Dit is tussen 2 en 3 kg, nader aan 2.', 'It is between 2 and 3 kg, nearer to 2.']),
    n(3, ['Watter tou is die langste: 2 m, 5 m, 3 m of 4 m?', 'Which rope is the longest: 2 m, 5 m, 3 m or 4 m?'], '5 m', ['2 m', '3 m', '4 m'], ['5 is die grootste getal.', '5 is the biggest number.']),
    n(3, ['Watter bottel hou die meeste water?', 'Which bottle holds the most water?'], '5 liter', ['1 liter', '2 liter', '3 liter'], ['5 liter is meer as die ander.', '5 litres is more than the others.']),
    n(4, ['Ma koop 3 sakke rys van 2 kg elk. Hoeveel kg is dit?', 'Mum buys 3 bags of rice of 2 kg each. How many kg is that?'], '6 kg', ['5 kg', '3 kg', '8 kg'], ['2 + 2 + 2 = 6.', '2 + 2 + 2 = 6.'], 'sheaf-of-rice'),
    n(4, ['Jy het 2 bottels van 2 liter. Jy drink 1 liter. Hoeveel is oor?', 'You have 2 bottles of 2 litres. You drink 1 litre. How much is left?'], '3 liter', ['4 liter', '1 liter', '2 liter'], ['2 + 2 = 4, en 4 − 1 = 3.', '2 + 2 = 4, and 4 − 1 = 3.']),
    n(4, ['Tou A is 3 m. Tou B is 2 m langer. Hoe lank is tou B?', 'Rope A is 3 m. Rope B is 2 m longer. How long is rope B?'], '5 m', ['1 m', '6 m', '23 m'], ['3 + 2 = 5.', '3 + 2 = 5.']),
    n(5, ['’n Pakkie weeg 3 kg. Dit is 1 kg swaarder as ’n ander pakkie. Hoeveel weeg die twee saam?', 'A parcel weighs 3 kg. It is 1 kg heavier than another parcel. How much do the two weigh together?'], '5 kg', ['4 kg', '6 kg', '7 kg'], ['Die ander is 2 kg. 3 + 2 = 5.', 'The other is 2 kg. 3 + 2 = 5.']),
  ],
};

// ───────────────────────── Unit 28: patterns and data ─────────────────────────

const U28_P1 = (() => {
  let s = '';
  for (let i = 0; i < 3; i++) {
    s += rect(10 + 100 * i, 60, 90, 110, '#e3f2fd', 8);
    for (let j = 0; j <= i; j++) for (let r = 0; r < 2; r++) s += circ(32 + 100 * i + j * 28, 105 + r * 40, 10, '#ef5350');
  }
  return s + `<rect x="308" y="60" width="86" height="110" rx="8" fill="none" stroke="#888" stroke-width="3" stroke-dasharray="8 6"/>`;
})();
const tallyGroup = (x: number, y: number, strokes: number): string => {
  let s = '';
  for (let i = 0; i < Math.min(strokes, 4); i++) s += ln(x + i * 10, y - 20, x + i * 10, y + 20, 3);
  if (strokes >= 5) s += ln(x - 6, y + 14, x + 36, y - 14, 3, '#c62828');
  return s;
};
const U28_P3 = circ(40, 70, 18, '#ef5350') + circ(40, 140, 18, '#42a5f5') + circ(40, 210, 18, '#66bb6a') +
  tallyGroup(90, 70, 5) + tallyGroup(142, 70, 2) + tallyGroup(90, 140, 4) + tallyGroup(90, 210, 5) + tallyGroup(142, 210, 4);
const U28_P4 = (() => {
  let s = '';
  [[5, '#ef5350'], [3, '#ffee58'], [4, '#ffa726']].forEach(([c, col], row) => {
    s += circ(50, 70 + row * 80, 22, col as string);
    for (let i = 0; i < (c as number); i++) s += circ(130 + i * 44, 70 + row * 80, 16, col as string);
  });
  return s;
})();

const U28: Unit = {
  id: 'maths-g2-patterns-and-data',
  title: B('Patrone en prentgrafieke', 'Patterns and picture graphs'),
  blurb: B('Vind die reël en lees die grafiek!', 'Find the rule and read the graph!'),
  pic: 'bar-chart',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Mathematics', topic: 'Patterns, Functions and Algebra: growing patterns' }, { grade: 2, term: 2, subject: 'Mathematics', topic: 'Data Handling: tally tables and pictograms' }],
  pages: [
    {
      title: B('Patrone wat groei', 'Growing patterns'),
      text: B('Kyk: 2 kolletjies, 4 kolletjies, 6 kolletjies.\nElke keer kom 2 kolletjies by.\nDie volgende een het 8.', 'Look: 2 dots, 4 dots, 6 dots.\nEach time 2 more dots are added.\nThe next one has 8.'),
      diagram: {
        svg: U28_P1,
        parts: [
          pt('f1', 55, 78, ['Prent 1', 'Picture 1'], ['2 kolletjies.', '2 dots.']),
          pt('f2', 155, 78, ['Prent 2', 'Picture 2'], ['4 kolletjies: 2 meer.', '4 dots: 2 more.']),
          pt('f3', 255, 78, ['Prent 3', 'Picture 3'], ['6 kolletjies: weer 2 meer.', '6 dots: 2 more again.']),
          pt('next', 355, 115, ['Volgende prent', 'Next picture'], ['Dit sal 8 kolletjies hê.', 'It will have 8 dots.']),
        ],
      },
    },
    {
      title: B('Die reël', 'The rule'),
      text: B('3, 6, 9, 12 …\nDie reël is: tel elke keer 3 by.\n20, 18, 16 …\nDie reël is: trek elke keer 2 af.', '3, 6, 9, 12 …\nThe rule is: add 3 each time.\n20, 18, 16 …\nThe rule is: take away 2 each time.'),
      pic: 'abacus',
    },
    {
      title: B('Tellings', 'Tally marks'),
      text: B('Ons maak ’n streepie vir elke kind.\nVier streepies en een deurstreep is 5.\nRooi: 5 + 2 = 7. Blou: 4. Groen: 5 + 4 = 9.', 'We make a stroke for each child.\nFour strokes and one line across make 5.\nRed: 5 + 2 = 7. Blue: 4. Green: 5 + 4 = 9.'),
      diagram: {
        svg: U28_P3,
        parts: [
          pt('five', 105, 70, ['Bondel van 5', 'Bundle of 5'], ['4 streepies met ’n deurstreep.', '4 strokes with a line across.']),
          pt('two', 147, 70, ['2 streepies', '2 strokes'], ['Rooi: 5 + 2 = 7.', 'Red: 5 + 2 = 7.']),
          pt('blue', 105, 140, ['Blou: 4', 'Blue: 4'], ['4 streepies.', '4 strokes.']),
          pt('green', 160, 210, ['Groen: 9', 'Green: 9'], ['5 + 4 = 9.', '5 + 4 = 9.']),
        ],
      },
    },
    {
      title: B('Prentgrafiek', 'Picture graph'),
      text: B('Elke prentjie is een kind.\nAppels: 5 kinders. Piesangs: 3. Lemoene: 4.\nDie langste ry wys wat die meeste kies.', 'Each picture is one child.\nApples: 5 children. Bananas: 3. Oranges: 4.\nThe longest row shows what most children chose.'),
      diagram: {
        svg: U28_P4,
        parts: [
          pt('apples', 130, 70, ['Appels', 'Apples'], ['5 kinders: die langste ry.', '5 children: the longest row.']),
          pt('bananas', 130, 150, ['Piesangs', 'Bananas'], ['3 kinders: die kortste ry.', '3 children: the shortest row.']),
          pt('oranges', 130, 230, ['Lemoene', 'Oranges'], ['4 kinders.', '4 children.']),
          pt('one', 174, 70, ['Een prentjie', 'One picture'], ['Een prentjie is een kind.', 'One picture is one child.']),
        ],
      },
      fun: B('5 + 3 + 4 = 12 kinders het gekies.', '5 + 3 + 4 = 12 children chose.'),
    },
  ],
  asks: [
    k(1, ['Rooi, blou, rooi, blou, … Wat kom volgende?', 'Red, blue, red, blue, … What comes next?'], ['rooi', 'red'], [['blou', 'blue'], ['groen', 'green'], ['geel', 'yellow']], ['Die patroon herhaal: rooi, blou.', 'The pattern repeats: red, blue.']),
    n(1, ['2, 4, 6, 8, … Wat kom volgende?', '2, 4, 6, 8, … What comes next?'], '10', ['9', '12', '7'], ['Tel 2 by.', 'Add 2.']),
    n(1, ['’n Tellingbondel met ’n deurstreep is hoeveel?', 'A tally bundle with a line across it is how many?'], '5', ['4', '6', '10'], ['4 streepies en een deurstreep is 5.', '4 strokes and one line across make 5.']),
    n(1, ['Een prentjie is een kind. 4 prentjies is hoeveel kinders?', 'One picture is one child. 4 pictures is how many children?'], '4', ['1', '5', '14'], ['Een prentjie vir elke kind.', 'One picture for each child.']),
    n(2, ['5, 10, 15, 20, … Wat kom volgende?', '5, 10, 15, 20, … What comes next?'], '25', ['21', '30', '35'], ['Tel 5 by.', 'Add 5.']),
    n(2, ['Prente met 2, 4, 6 kolletjies. Hoeveel is in die volgende prent?', 'Pictures with 2, 4, 6 dots. How many dots are in the next picture?'], '8', ['7', '10', '12'], ['6 + 2 = 8.', '6 + 2 = 8.']),
    k(2, ['Wat is die reël: 3, 6, 9, 12?', 'What is the rule: 3, 6, 9, 12?'], ['Tel 3 by', 'Add 3'], [['Tel 2 by', 'Add 2'], ['Tel 4 by', 'Add 4'], ['Trek 3 af', 'Take away 3']], ['Elke getal is 3 meer.', 'Each number is 3 more.']),
    n(2, ['Tel in 10’s: 20, 30, 40, … Wat kom volgende?', 'Count in 10s: 20, 30, 40, … What comes next?'], '50', ['41', '45', '60'], ['40 + 10 = 50.', '40 + 10 = 50.']),
    k(2, ['Sirkel, vierkant, driehoek, sirkel, vierkant, … Wat kom volgende?', 'Circle, square, triangle, circle, square, … What comes next?'], ['driehoek', 'triangle'], [['sirkel', 'circle'], ['vierkant', 'square'], ['reghoek', 'rectangle']], ['Die patroon van 3 herhaal.', 'The pattern of 3 repeats.']),
    n(2, ['’n Bondel van 5 en 3 streepies. Hoeveel is dit?', 'A bundle of 5 and 3 strokes. How many is that?'], '8', ['5', '3', '53'], ['5 + 3 = 8.', '5 + 3 = 8.']),
    k(3, ['Appels 5, piesangs 3, lemoene 4 kinders. Watter vrug het die meeste gekies?', 'Apples 5, bananas 3, oranges 4 children. Which fruit did most children choose?'], ['appels', 'apples'], [['piesangs', 'bananas'], ['lemoene', 'oranges'], ['Hulle is gelyk', 'They are equal']], ['5 is die grootste getal.', '5 is the biggest number.'], 'red-apple'),
    n(3, ['Appels 5, piesangs 3. Hoeveel meer kinders het appels as piesangs gekies?', 'Apples 5, bananas 3. How many more children chose apples than bananas?'], '2', ['1', '3', '8'], ['5 − 3 = 2.', '5 − 3 = 2.'], 'banana'),
    n(3, ['Appels 5, piesangs 3, lemoene 4. Hoeveel kinders het altesaam gekies?', 'Apples 5, bananas 3, oranges 4. How many children chose altogether?'], '12', ['9', '11', '15'], ['5 + 3 + 4 = 12.', '5 + 3 + 4 = 12.']),
    n(3, ['Begin by 4 en tel elke keer 4 by. Wat is die derde getal?', 'Start at 4 and add 4 each time. What is the third number?'], '12', ['8', '16', '7'], ['4, 8, 12.', '4, 8, 12.']),
    n(3, ['Tel in 2’s: 40, 42, 44, … Wat kom volgende?', 'Count in 2s: 40, 42, 44, … What comes next?'], '46', ['45', '48', '50'], ['44 + 2 = 46.', '44 + 2 = 46.']),
    k(3, ['Wat is die reël: 20, 18, 16, 14?', 'What is the rule: 20, 18, 16, 14?'], ['Trek 2 af', 'Take away 2'], [['Tel 2 by', 'Add 2'], ['Trek 4 af', 'Take away 4'], ['Tel 20 by', 'Add 20']], ['Elke getal is 2 minder.', 'Each number is 2 less.']),
    n(3, ['Rooi 6 streepies, blou 2 streepies. Hoeveel meer is rooi?', 'Red has 6 strokes, blue has 2 strokes. How many more is red?'], '4', ['2', '6', '8'], ['6 − 2 = 4.', '6 − 2 = 4.']),
    n(4, ['Elke prent het 2 meer stokkies: 3, 5, 7, … Hoeveel is in die 5de prent?', 'Each picture has 2 more sticks: 3, 5, 7, … How many are in the 5th picture?'], '11', ['9', '10', '13'], ['3, 5, 7, 9, 11.', '3, 5, 7, 9, 11.']),
    k(4, ['Wat is die reël vir: 7, 10, 13, 16?', 'What is the rule for: 7, 10, 13, 16?'], ['Tel 3 by', 'Add 3'], [['Tel 7 by', 'Add 7'], ['Tel 2 by', 'Add 2'], ['Tel 10 by', 'Add 10']], ['10 − 7 = 3, 13 − 10 = 3.', '10 − 7 = 3, 13 − 10 = 3.']),
    k(4, ['Die patroon is rooi, rooi, blou, rooi, rooi, blou, … Watter kleur is die 9de?', 'The pattern is red, red, blue, red, red, blue, … What colour is the 9th?'], ['blou', 'blue'], [['rooi', 'red'], ['groen', 'green'], ['geel', 'yellow']], ['Die 3de, 6de en 9de is blou.', 'The 3rd, 6th and 9th are blue.']),
    n(5, ['Ek begin by 5 en tel elke keer 5 by tot 40. Hoeveel getalle sê ek, met die 5 ingesluit?', 'I start at 5 and add 5 each time up to 40. How many numbers do I say, counting the 5?'], '8', ['5', '7', '9'], ['5, 10, 15, 20, 25, 30, 35, 40: dis 8.', '5, 10, 15, 20, 25, 30, 35, 40: that is 8.']),
  ],
};

// ───────────────────────── Unit 29: numbers to 1 000 ─────────────────────────

const flat = (x: number, y: number): string => {
  let s = rect(x, y, 60, 60, '#90caf9');
  for (let i = 1; i < 10; i++) s += ln(x + i * 6, y, x + i * 6, y + 60, 1, '#5c8fbd') + ln(x, y + i * 6, x + 60, y + i * 6, 1, '#5c8fbd');
  return s;
};
const rod = (x: number, y: number): string => {
  let s = rect(x, y, 12, 60, '#a5d6a7');
  for (let i = 1; i < 10; i++) s += ln(x, y + i * 6, x + 12, y + i * 6, 1, '#5e9a62');
  return s;
};
const U29_P1 = flat(20, 40) + flat(90, 40) + flat(160, 40) + rod(250, 40) + rod(272, 40) +
  rect(310, 88, 12, 12, '#ffcc80') + rect(330, 88, 12, 12, '#ffcc80') + rect(350, 88, 12, 12, '#ffcc80') + rect(370, 88, 12, 12, '#ffcc80') +
  num(3, 110, 140, 22) + num(2, 270, 140, 22) + num(4, 346, 140, 22) + num(324, 200, 230, 44, '#c62828');
const U29_P2 = nline(30, 360, 190, ['0', null, '200', null, '400', null, '600', null, '800', null, '1000'], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 14);

const U29: Unit = {
  id: 'maths-g3-numbers-to-1000',
  title: B('Getalle tot 1 000', 'Numbers to 1 000'),
  blurb: B('Honderde, tiene en ene: hoe groot kan jy tel?', 'Hundreds, tens and ones: how big can you count?'),
  pic: 'abacus',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: count, compare and place value to 500' }, { grade: 3, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: numbers to 1 000' }],
  pages: [
    {
      title: B('Honderde, tiene en ene', 'Hundreds, tens and ones'),
      text: B('Die blou blok is 100. Die groen stafie is 10. Die klein blokkie is 1.\n3 honderde, 2 tiene en 4 ene is 324.', 'The blue block is 100. The green rod is 10. The small block is 1.\n3 hundreds, 2 tens and 4 ones make 324.'),
      diagram: {
        svg: U29_P1,
        parts: [
          pt('flat', 50, 70, ['Honderd', 'Hundred'], ['Een plat blok is 100.', 'One flat block is 100.']),
          pt('rod', 256, 70, ['Tien', 'Ten'], ['Een stafie is 10.', 'One rod is 10.']),
          pt('one', 316, 94, ['Een', 'One'], ['Een klein blokkie is 1.', 'One small block is 1.']),
          pt('all', 264, 230, ['324', '324'], ['3 honderde + 2 tiene + 4 ene.', '3 hundreds + 2 tens + 4 ones.']),
        ],
      },
    },
    {
      title: B('Tel in groot sprongte', 'Count in big jumps'),
      text: B('Tel in 100’s: 100, 200, 300 …\nTel in 50’s: 350, 400, 450 …\nTel in 10’s: 270, 280, 290, 300.\nTien honderde is 1 000.', 'Count in 100s: 100, 200, 300 …\nCount in 50s: 350, 400, 450 …\nCount in 10s: 270, 280, 290, 300.\nTen hundreds make 1 000.'),
      diagram: {
        svg: U29_P2,
        parts: [
          pt('zero', 30, 190, ['0', '0'], ['Hier begin ons.', 'We start here.']),
          pt('j1', 46, 155, ['Eerste sprong', 'First jump'], ['Spring 100: van 0 na 100.', 'Jump 100: from 0 to 100.']),
          pt('half', 195, 190, ['500', '500'], ['Vyf sprongte van 100.', 'Five jumps of 100.']),
          pt('end', 360, 190, ['1 000', '1 000'], ['10 sprongte van 100.', '10 jumps of 100.']),
        ],
      },
      fun: B('Daar is 1 000 millimeter in een meter.', 'There are 1 000 millimetres in one metre.'),
    },
    {
      title: B('Watter getal is groter?', 'Which number is bigger?'),
      text: B('Kyk eers na die honderde.\n435 is groter as 354, want 4 honderde is meer as 3 honderde.\nAs die honderde dieselfde is, kyk na die tiene.', 'Look at the hundreds first.\n435 is bigger than 354, because 4 hundreds is more than 3 hundreds.\nIf the hundreds are the same, look at the tens.'),
      pic: 'balance-scale',
    },
  ],
  asks: [
    n(1, ['Watter syfer is die honderde in 358?', 'Which digit is the hundreds in 358?'], '3', ['5', '8', '0'], ['358 is 3 honderde, 5 tiene en 8 ene.', '358 is 3 hundreds, 5 tens and 8 ones.']),
    n(1, ['10 tiene is hoeveel?', 'How much is 10 tens?'], '100', ['10', '20', '1 000'], ['10 × 10 = 100.', '10 × 10 = 100.']),
    n(1, ['Tel in 100’s: 100, 200, 300, …', 'Count in 100s: 100, 200, 300, …'], '400', ['310', '350', '500'], ['300 + 100 = 400.', '300 + 100 = 400.']),
    n(1, ['Watter getal is 4 honderde, 0 tiene en 0 ene?', 'Which number is 4 hundreds, 0 tens and 0 ones?'], '400', ['4', '40', '404'], ['4 honderde is 400.', '4 hundreds is 400.']),
    n(2, ['Wat is die waarde van die 5 in 358?', 'What is the value of the 5 in 358?'], '50', ['5', '500', '8'], ['Die 5 staan in die tiene: 5 tiene is 50.', 'The 5 is in the tens: 5 tens is 50.']),
    n(2, ['Watter getal is 6 honderde, 0 tiene en 4 ene?', 'Which number is 6 hundreds, 0 tens and 4 ones?'], '604', ['640', '64', '460'], ['600 + 0 + 4 = 604.', '600 + 0 + 4 = 604.']),
    n(2, ['Tel in 50’s: 350, 400, …', 'Count in 50s: 350, 400, …'], '450', ['410', '500', '360'], ['400 + 50 = 450.', '400 + 50 = 450.']),
    k(2, ['Watter getal is die grootste: 345, 435 of 354?', 'Which number is the biggest: 345, 435 or 354?'], ['435', '435'], [['345', '345'], ['354', '354'], ['Hulle is almal gelyk', 'They are all equal']], ['435 het die meeste honderde.', '435 has the most hundreds.']),
    n(2, ['Wat kom net ná 399?', 'What comes just after 399?'], '400', ['390', '300', '499'], ['399 + 1 = 400.', '399 + 1 = 400.']),
    n(2, ['Tel in 10’s: 270, 280, …', 'Count in 10s: 270, 280, …'], '290', ['271', '300', '285'], ['280 + 10 = 290.', '280 + 10 = 290.']),
    n(3, ['Wat is die waarde van die 2 in 725?', 'What is the value of the 2 in 725?'], '20', ['2', '200', '700'], ['Die 2 staan in die tiene.', 'The 2 is in the tens place.']),
    n(3, ['Watter getal is kleiner as 520?', 'Which number is less than 520?'], '502', ['525', '550', '580'], ['502 het 0 tiene, 520 het 2 tiene.', '502 has 0 tens, 520 has 2 tens.']),
    n(3, ['Skryf 400 + 60 + 3 as een getal.', 'Write 400 + 60 + 3 as one number.'], '463', ['4 063', '403', '436'], ['4 honderde, 6 tiene, 3 ene.', '4 hundreds, 6 tens, 3 ones.']),
    n(3, ['Watter getal kom net voor 600?', 'Which number comes just before 600?'], '599', ['500', '590', '601'], ['600 − 1 = 599.', '600 − 1 = 599.']),
    n(3, ['Tel terug in 100’s: 800, 700, …', 'Count back in 100s: 800, 700, …'], '600', ['500', '690', '780'], ['700 − 100 = 600.', '700 − 100 = 600.']),
    k(3, ['Rangskik van klein na groot: 345, 435, 354.', 'Put in order from small to big: 345, 435, 354.'], ['345, 354, 435', '345, 354, 435'], [['345, 435, 354', '345, 435, 354'], ['435, 354, 345', '435, 354, 345'], ['354, 345, 435', '354, 345, 435']], ['Eers die honderde, dan die tiene.', 'First the hundreds, then the tens.']),
    n(3, ['Hoeveel tiene is daar in 130?', 'How many tens are there in 130?'], '13', ['3', '30', '130'], ['130 = 13 tiene.', '130 = 13 tens.']),
    n(4, ['Wat is 10 meer as 395?', 'What is 10 more than 395?'], '405', ['396', '385', '495'], ['395 + 10 = 405.', '395 + 10 = 405.']),
    n(4, ['Wat is 100 minder as 450?', 'What is 100 less than 450?'], '350', ['440', '460', '550'], ['Die honderde word een minder.', 'The hundreds go down by one.']),
    n(4, ['Ek het 3 honderde en 12 tiene. Watter getal is dit?', 'I have 3 hundreds and 12 tens. Which number is that?'], '420', ['312', '330', '432'], ['12 tiene is 120, en 300 + 120 = 420.', '12 tens is 120, and 300 + 120 = 420.']),
    n(5, ['My getal het 5 honderde en 3 ene. Die tiene is 2 meer as die ene. Watter getal is dit?', 'My number has 5 hundreds and 3 ones. The tens are 2 more than the ones. Which number is it?'], '553', ['523', '535', '503'], ['3 + 2 = 5 tiene. Dus 5 honderde, 5 tiene, 3 ene.', '3 + 2 = 5 tens. So 5 hundreds, 5 tens, 3 ones.']),
  ],
};

// ───────────────────────── Unit 30: adding and subtracting to 999 ─────────────────────────

const U30_P1 = nline(60, 340, 190, ['256', '356', '386', '394'], [0, 1, 2], 16) + num(100, 107, 128, 14, '#c62828') + num(30, 200, 128, 14, '#c62828') + num(8, 293, 128, 14, '#c62828');
const card = (x: number, y: number, v: string, fill: string): string => rect(x, y, 100, 50, fill, 8) + num(v, x + 50, y + 25, 24);
const U30_P2 = card(30, 20, '200', '#90caf9') + card(150, 20, '50', '#a5d6a7') + card(270, 20, '6', '#ffcc80') +
  card(30, 90, '100', '#90caf9') + card(150, 90, '30', '#a5d6a7') + card(270, 90, '8', '#ffcc80') +
  card(30, 160, '300', '#64b5f6') + card(150, 160, '80', '#66bb6a') + card(270, 160, '14', '#ffa726') + num(394, 200, 262, 30, '#c62828');
const U30_P3 = nline(40, 360, 190, ['40', null, null, null, null, '45', null, null, null, null, '50'], [], 16) + circ(264, 190, 9, '#e53935') +
  `<path d="M264 178 Q312 122 360 178" fill="none" stroke="#43a047" stroke-width="5" stroke-linecap="round"/>`;

const U30: Unit = {
  id: 'maths-g3-add-subtract-to-999',
  title: B('Optel en aftrek tot 999', 'Add and subtract to 999'),
  blurb: B('Spring op die getallelyn en rond af: hoe vinnig kan jy dit doen?', 'Jump on the number line and round off: how fast can you do it?'),
  pic: 'abacus',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 2, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: add and subtract to 400' }, { grade: 3, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: add and subtract to 999, rounding off' }],
  pages: [
    {
      title: B('Spring op die getallelyn', 'Jump on the number line'),
      text: B('256 + 138.\nSpring eers 100: 356.\nDan 30: 386.\nDan 8: 394.', '256 + 138.\nJump 100 first: 356.\nThen 30: 386.\nThen 8: 394.'),
      diagram: {
        svg: U30_P1,
        parts: [
          pt('start', 60, 190, ['256', '256'], ['Hier begin ons.', 'We start here.']),
          pt('j100', 107, 156, ['+ 100', '+ 100'], ['256 + 100 = 356.', '256 + 100 = 356.']),
          pt('j30', 200, 156, ['+ 30', '+ 30'], ['356 + 30 = 386.', '356 + 30 = 386.']),
          pt('end', 340, 190, ['394', '394'], ['386 + 8 = 394. Dit is die antwoord.', '386 + 8 = 394. That is the answer.']),
        ],
      },
    },
    {
      title: B('Breek getalle op', 'Break numbers apart'),
      text: B('256 is 200 + 50 + 6.\n138 is 100 + 30 + 8.\nTel honderde, tiene en ene apart op:\n300 + 80 + 14 = 394.', '256 is 200 + 50 + 6.\n138 is 100 + 30 + 8.\nAdd hundreds, tens and ones separately:\n300 + 80 + 14 = 394.'),
      diagram: {
        svg: U30_P2,
        parts: [
          pt('h', 38, 28, ['Honderde', 'Hundreds'], ['200 + 100 = 300.', '200 + 100 = 300.']),
          pt('t', 158, 98, ['Tiene', 'Tens'], ['50 + 30 = 80.', '50 + 30 = 80.']),
          pt('o', 278, 168, ['Ene', 'Ones'], ['6 + 8 = 14.', '6 + 8 = 14.']),
          pt('sum', 252, 262, ['Almal saam', 'All together'], ['300 + 80 + 14 = 394.', '300 + 80 + 14 = 394.']),
        ],
      },
    },
    {
      title: B('Rond af', 'Round off'),
      text: B('47 is tussen 40 en 50.\n47 is nader aan 50.\nOns rond 47 af na 50.\nSo kan jy gou skat.', '47 is between 40 and 50.\n47 is closer to 50.\nWe round 47 off to 50.\nThis helps you estimate fast.'),
      diagram: {
        svg: U30_P3,
        parts: [
          pt('forty', 40, 190, ['40', '40'], ['Die tiental voor 47.', 'The ten before 47.']),
          pt('mid', 200, 190, ['45', '45'], ['Halfpad tussen 40 en 50.', 'Halfway between 40 and 50.']),
          pt('n47', 264, 190, ['47', '47'], ['Verby die middel, naby 50.', 'Past the middle, close to 50.']),
          pt('fifty', 360, 190, ['50', '50'], ['47 word afgerond na 50.', '47 rounds to 50.']),
        ],
      },
    },
  ],
  asks: [
    n(1, ['Wat is 200 + 300?', 'What is 200 + 300?'], '500', ['50', '230', '600'], ['2 honderde + 3 honderde = 5 honderde.', '2 hundreds + 3 hundreds = 5 hundreds.']),
    n(1, ['Wat is 70 + 20?', 'What is 70 + 20?'], '90', ['50', '92', '9'], ['7 tiene + 2 tiene = 9 tiene.', '7 tens + 2 tens = 9 tens.']),
    n(1, ['Wat is 600 − 100?', 'What is 600 − 100?'], '500', ['400', '700', '6'], ['6 honderde − 1 honderd = 5 honderde.', '6 hundreds − 1 hundred = 5 hundreds.']),
    n(1, ['Rond 47 af na die naaste 10.', 'Round 47 to the nearest 10.'], '50', ['40', '45', '70'], ['47 is nader aan 50 as aan 40.', '47 is closer to 50 than to 40.']),
    n(2, ['Wat is 256 + 100?', 'What is 256 + 100?'], '356', ['266', '257', '456'], ['Net die honderde verander: 2 word 3.', 'Only the hundreds change: 2 becomes 3.']),
    n(2, ['Wat is 356 + 30?', 'What is 356 + 30?'], '386', ['359', '396', '656'], ['Net die tiene verander: 5 tiene + 3 tiene = 8 tiene.', 'Only the tens change: 5 tens + 3 tens = 8 tens.']),
    n(2, ['Wat is 400 − 150?', 'What is 400 − 150?'], '250', ['350', '550', '300'], ['400 − 100 = 300, en 300 − 50 = 250.', '400 − 100 = 300, and 300 − 50 = 250.']),
    n(2, ['Rond 83 af na die naaste 10.', 'Round 83 to the nearest 10.'], '80', ['90', '70', '100'], ['83 is nader aan 80.', '83 is closer to 80.']),
    n(2, ['Wat is 300 + 450?', 'What is 300 + 450?'], '750', ['650', '760', '150'], ['3 honderde + 4 honderde = 7 honderde, plus 50.', '3 hundreds + 4 hundreds = 7 hundreds, plus 50.']),
    n(2, ['Wat is 280 + 20?', 'What is 280 + 20?'], '300', ['290', '310', '200'], ['280 + 20 bring ons by die volgende honderd.', '280 + 20 takes us to the next hundred.']),
    n(3, ['Wat is 256 + 138?', 'What is 256 + 138?'], '394', ['384', '494', '364'], ['300 + 80 + 14 = 394.', '300 + 80 + 14 = 394.']),
    n(3, ['Wat is 700 − 275?', 'What is 700 − 275?'], '425', ['525', '435', '575'], ['700 − 200 = 500, 500 − 75 = 425.', '700 − 200 = 500, 500 − 75 = 425.']),
    n(3, ['’n Skool het 345 seuns en 238 meisies. Hoeveel kinders?', 'A school has 345 boys and 238 girls. How many children?'], '583', ['483', '573', '683'], ['345 + 238 = 583.', '345 + 238 = 583.']),
    n(3, ['Watter is die beste skatting vir 298 + 203?', 'Which is the best estimate for 298 + 203?'], '500', ['100', '400', '600'], ['298 is byna 300 en 203 is byna 200.', '298 is nearly 300 and 203 is nearly 200.']),
    n(3, ['Wat is 52 + 39?', 'What is 52 + 39?'], '91', ['81', '90', '101'], ['52 + 40 = 92, minus 1 is 91.', '52 + 40 = 92, minus 1 is 91.']),
    n(3, ['Rond 362 af na die naaste 10.', 'Round 362 to the nearest 10.'], '360', ['370', '350', '400'], ['362 is nader aan 360.', '362 is closer to 360.']),
    n(3, ['Sipho het 450 knikkers. Hy gee 120 weg. Hoeveel is oor?', 'Sipho has 450 marbles. He gives 120 away. How many are left?'], '330', ['570', '430', '340'], ['450 − 100 = 350, 350 − 20 = 330.', '450 − 100 = 350, 350 − 20 = 330.']),
    n(4, ['250 + ? = 400. Watter getal ontbreek?', '250 + ? = 400. Which number is missing?'], '150', ['650', '250', '160'], ['400 − 250 = 150.', '400 − 250 = 150.']),
    n(4, ['Tom lees 135 bladsye en Zinzi lees 248. Hoeveel meer het Zinzi gelees?', 'Tom reads 135 pages and Zinzi reads 248. How many more did Zinzi read?'], '113', ['383', '123', '103'], ['248 − 135 = 113.', '248 − 135 = 113.'], 'books'),
    n(4, ['Sak A het 365 pomelo’s en sak B het 429. Hoeveel altesaam?', 'Bag A has 365 pomelos and bag B has 429. How many altogether?'], '794', ['684', '784', '894'], ['365 + 429 = 794.', '365 + 429 = 794.']),
    n(5, ['Ek dink aan ’n getal. As ek 175 bytel, kry ek 400. Watter getal is dit?', 'I think of a number. If I add 175, I get 400. Which number is it?'], '225', ['575', '235', '325'], ['400 − 175 = 225.', '400 − 175 = 225.']),
  ],
};

export const UNITS_MATHS23: Unit[] = [U21, U22, U23, U24, U25, U26, U27, U28, U29, U30];
