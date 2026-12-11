// Deep course "maths", units 31–40 of the ages 6–8 list (Grade 3): multiplication and division, fractions,
// money in rand and cents, solids, maps and views, symmetry, time, measuring, perimeter and area, tally tables and bar graphs.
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
/** the default outline, unless `extra` sets its own stroke / stroke-width (so no attribute is written twice) */
const st = (extra: string) => `stroke="${/ stroke="([^"]+)"/.exec(' ' + extra)?.[1] ?? '#333'}" stroke-width="${/stroke-width="([^"]+)"/.exec(extra)?.[1] ?? '2'}"`;
const rest = (extra: string) => extra.replace(/\s?stroke(-width)?="[^"]*"/g, '');
const BLUE = '#cfe8ff';
const YEL = '#ffe7a8';
const GRN = '#d3f0d3';
const ORG = '#ffd2a1';
const RED = '#e0453a';
const rect = (x: number, y: number, w: number, h: number, fill: string, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${st(extra)} ${rest(extra)}/>`;
const circ = (x: number, y: number, r: number, fill: string, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${st(extra)} ${rest(extra)}/>`;
const ell = (x: number, y: number, rx: number, ry: number, fill: string, extra = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${st(extra)} ${rest(extra)}/>`;
const line = (x1: number, y1: number, x2: number, y2: number, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${st(extra)} ${rest(extra)}/>`;
const poly = (pts: string, fill: string, extra = '') => `<polygon points="${pts}" fill="${fill}" ${st(extra)} stroke-linejoin="round" ${rest(extra)}/>`;
const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}" ${st(extra)} stroke-linejoin="round" ${rest(extra)}/>`;
const dash = `stroke="${RED}" stroke-width="3" stroke-dasharray="8 6"`;
const r1 = (n: number) => Math.round(n * 10) / 10;

// ===================================================================================== 31
const TRAY = (() => {
  let s = rect(40, 40, 320, 220, '#f3e3c3', 'rx="14"');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += ell(95 + c * 70, 90 + r * 70, 24, 28, '#fff8e6');
  return s;
})();
const PLATES = (() => {
  let s = '';
  [80, 200, 320].forEach((cx) => {
    s += circ(cx, 150, 56, '#ffffff');
    [[-20, -20], [20, -20], [-20, 20], [20, 20]].forEach(([dx, dy]) => (s += circ(cx + dx, 150 + dy, 11, '#ffd24d')));
  });
  return s;
})();

const U31: Unit = {
  id: 'maths-g3-times-and-division',
  title: B('Maal en deel', 'Times and sharing'),
  blurb: B('Groepe, rye en gelyke dele', 'Groups, rows and equal shares'),
  pic: 'egg',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: multiplication tables 2, 5, 3, 4' }, { grade: 3, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: multiplication and division, relationship' }],
  pages: [
    {
      title: B('Gelyke groepe', 'Equal groups'),
      text: B(
        '3 rye met 4 eiers in elke ry. Dit is 4 + 4 + 4 = 12. Ons skryf 3 × 4 = 12. Lees: drie keer vier.',
        '3 rows with 4 eggs in each row. That is 4 + 4 + 4 = 12. We write 3 × 4 = 12. Read: three times four.',
      ),
      diagram: {
        svg: TRAY,
        parts: [
          { id: 'row', x: 95, y: 90, name: B('Een ry', 'One row'), info: B('Een groep van 4 eiers.', 'One group of 4 eggs.') },
          { id: 'egg', x: 235, y: 160, name: B('Een eier', 'One egg'), info: B('Een van die 12 eiers.', 'One of the 12 eggs.') },
          { id: 'all', x: 330, y: 230, name: B('Al die rye', 'All the rows'), info: B('3 rye van 4 is 12 eiers.', '3 rows of 4 is 12 eggs.') },
        ],
      },
      fun: B('Maal is vinnige optel.', 'Times is quick adding.'),
    },
    {
      title: B('Tafels', 'Tables'),
      text: B(
        'Ons leer die 2-, 3-, 4-, 5- en 10-tafels. Tel in sprong-stappe: 5, 10, 15, 20. Dit is 4 × 5 = 20. 10 × 7 = 70.',
        'We learn the 2, 3, 4, 5 and 10 tables. Count in jumps: 5, 10, 15, 20. That is 4 × 5 = 20. 10 × 7 = 70.',
      ),
      pic: 'bicycle',
      fun: B('Elke fiets het 2 wiele: 2 × 4 = 8.', 'Every bicycle has 2 wheels: 2 × 4 = 8.'),
    },
    {
      title: B('Deel', 'Sharing'),
      text: B(
        '12 sterretjies word gelyk onder 3 borde gedeel. Elke bord kry 4. Ons skryf 12 ÷ 3 = 4. Lees: twaalf gedeel deur drie.',
        '12 stars are shared equally on 3 plates. Each plate gets 4. We write 12 ÷ 3 = 4. Read: twelve divided by three.',
      ),
      diagram: {
        svg: PLATES,
        parts: [
          { id: 'plate', x: 80, y: 150, name: B('Een bord', 'One plate'), info: B('Een gelyke deel: 4 sterretjies.', 'One equal share: 4 stars.') },
          { id: 'star', x: 220, y: 130, name: B('Een sterretjie', 'One star'), info: B('Een van die 12.', 'One of the 12.') },
          { id: 'three', x: 320, y: 215, name: B('Drie borde', 'Three plates'), info: B('12 ÷ 3 = 4 en 3 × 4 = 12.', '12 ÷ 3 = 4 and 3 × 4 = 12.') },
        ],
      },
    },
    {
      title: B('Oor en maal-deel-paar', 'Left over and a pair'),
      text: B(
        '17 lekkers in sakkies van 5: 3 vol sakkies en 2 oor. Maal en deel is ’n paar: 3 × 4 = 12, dus 12 ÷ 3 = 4.',
        '17 sweets in bags of 5: 3 full bags and 2 left over. Times and divide are a pair: 3 × 4 = 12, so 12 ÷ 3 = 4.',
      ),
      pic: 'candy',
      fun: B('Wat oorbly, noem ons die res.', 'What is left over is called the remainder.'),
    },
  ],
  asks: [
    m(1, ['4 × 5 = ?', '4 × 5 = ?'], '20', ['9', '25', '15'], ['4 groepe van 5 is 20.', '4 groups of 5 is 20.']),
    m(1, ['2 × 8 = ?', '2 × 8 = ?'], '16', ['10', '28', '6'], ['2 groepe van 8: 8 + 8 = 16.', '2 groups of 8: 8 + 8 = 16.']),
    m(1, ['10 × 7 = ?', '10 × 7 = ?'], '70', ['17', '7', '700'], ['10 groepe van 7 is 70.', '10 groups of 7 is 70.']),
    m(1, ['3 × 3 = ?', '3 × 3 = ?'], '9', ['6', '12', '33'], ['3 + 3 + 3 = 9.', '3 + 3 + 3 = 9.']),
    m(2, ['20 ÷ 5 = ?', '20 ÷ 5 = ?'], '4', ['15', '25', '100'], ['4 × 5 = 20.', '4 × 5 = 20.']),
    m(2, ['18 ÷ 2 = ?', '18 ÷ 2 = ?'], '9', ['16', '20', '36'], ['9 + 9 = 18.', '9 + 9 = 18.']),
    m(2, ['6 borde met 3 sterretjies. Hoeveel sterretjies?', '6 plates with 3 stars. How many stars?'], '18', ['9', '24', '63'], ['6 × 3 = 18.', '6 × 3 = 18.'], 'star'),
    m(2, ['12 ÷ 3 = 4. Wat is 3 × 4?', '12 ÷ 3 = 4. What is 3 × 4?'], '12', ['7', '15', '4'], ['Maal en deel is ’n paar.', 'Times and divide are a pair.']),
    m(2, ['30 ÷ 10 = ?', '30 ÷ 10 = ?'], '3', ['20', '40', '300'], ['10 × 3 = 30.', '10 × 3 = 30.']),
    m(3, ['20 lekkers word gelyk onder 4 vriende gedeel. Hoeveel kry elkeen?', '20 sweets are shared equally among 4 friends. How many does each get?'], '5', ['16', '24', '80'], ['20 ÷ 4 = 5.', '20 ÷ 4 = 5.'], 'candy'),
    m(3, ['4 × 6 = 24. Wat is 24 ÷ 6?', '4 × 6 = 24. What is 24 ÷ 6?'], '4', ['18', '30', '144'], ['Die gedeelde som is die maalsom omgekeer.', 'Division undoes the times sum.']),
    m(3, ['35 appels in sakkies van 5. Hoeveel sakkies?', '35 apples in bags of 5. How many bags?'], '7', ['30', '40', '175'], ['35 ÷ 5 = 7, want 7 × 5 = 35.', '35 ÷ 5 = 7, because 7 × 5 = 35.'], 'red-apple'),
    m(3, ['17 lekkers in sakkies van 5. Hoeveel sakkies is vol?', '17 sweets in bags of 5. How many bags are full?'], '3', ['4', '2', '12'], ['3 × 5 = 15 en 4 × 5 = 20 is te veel.', '3 × 5 = 15 and 4 × 5 = 20 is too many.'], 'candy'),
    m(3, ['17 lekkers in sakkies van 5. Hoeveel is oor?', '17 sweets in bags of 5. How many are left over?'], '2', ['3', '12', '0'], ['17 − 15 = 2.', '17 − 15 = 2.'], 'candy'),
    m(4, ['27 eiers moet in bakkies van 6 pas. Hoeveel bakkies is nodig vir al die eiers?', '27 eggs must fit in trays of 6. How many trays are needed for all the eggs?'], '5', ['4', '6', '3'], ['4 bakkies hou 24. Die 3 oor het nog ’n bakkie nodig.', '4 trays hold 24. The 3 left over need one more tray.'], 'egg'),
    m(4, ['Thabo het 4 sakke met 5 albasters. Hy kry nog 3 sakke met 5 elk. Hoeveel albasters?', 'Thabo has 4 bags with 5 marbles. He gets 3 more bags with 5 each. How many marbles?'], '35', ['12', '23', '15'], ['7 sakke × 5 = 35.', '7 bags × 5 = 35.']),
    m(4, ['10 kinders kry elk 4 beskuitjies. Daar is nog 5 in die blik. Hoeveel was daar eers?', '10 children each get 4 biscuits. There are 5 left in the tin. How many were there at first?'], '45', ['40', '14', '9'], ['10 × 4 = 40 en 40 + 5 = 45.', '10 × 4 = 40 and 40 + 5 = 45.'], 'cookie'),
    m(5, ['Ek dink aan ’n getal. 2 keer die getal is 18. Wat is die getal gedeel deur 3?', 'I think of a number. 2 times the number is 18. What is the number divided by 3?'], '3', ['6', '9', '27'], ['Die getal is 9 en 9 ÷ 3 = 3.', 'The number is 9 and 9 ÷ 3 = 3.']),
  ],
};

// ===================================================================================== 32
const BARS = (() => {
  let s = rect(40, 30, 320, 45, '#ffffff');
  s += rect(40, 95, 160, 45, BLUE) + rect(200, 95, 160, 45, '#ffffff');
  for (let i = 0; i < 4; i++) s += rect(40 + i * 80, 160, 80, 45, i < 2 ? BLUE : '#ffffff');
  for (let i = 0; i < 8; i++) s += rect(40 + i * 40, 225, 40, 45, i < 4 ? BLUE : '#ffffff');
  return s;
})();
const slice = (a0: number, a1: number, fill: string) => {
  const cx = 200, cy = 150, r = 110, rad = (a: number) => (a * Math.PI) / 180;
  const x0 = cx + r * Math.cos(rad(a0)), y0 = cy + r * Math.sin(rad(a0));
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy + r * Math.sin(rad(a1));
  return path(`M${cx},${cy} L${r1(x0)},${r1(y0)} A${r},${r} 0 0 1 ${r1(x1)},${r1(y1)} Z`, fill);
};
const PIZZA = slice(-90, 0, '#ffffff') + slice(0, 90, YEL) + slice(90, 180, YEL) + slice(180, 270, YEL);

const U32: Unit = {
  id: 'maths-g3-fractions',
  title: B('Breuke', 'Fractions'),
  blurb: B('Helftes, kwarte, derdes en agstes', 'Halves, quarters, thirds and eighths'),
  pic: 'pizza',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: fractions (eighths, sixths, non-unit fractions)' }, { grade: 3, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: fraction of a collection' }],
  pages: [
    {
      title: B('Gelyke dele', 'Equal parts'),
      text: B(
        'Die hele is in gelyke dele gesny. 2 dele: helftes. 4 dele: kwarte. 8 dele: agstes. Een van 4 dele is een kwart: 1/4.',
        'The whole is cut into equal parts. 2 parts: halves. 4 parts: quarters. 8 parts: eighths. One of 4 parts is one quarter: 1/4.',
      ),
      diagram: {
        svg: BARS,
        parts: [
          { id: 'whole', x: 200, y: 52, name: B('Die hele', 'The whole'), info: B('Een heel stuk.', 'One whole piece.') },
          { id: 'half', x: 120, y: 117, name: B('’n Helfte', 'A half'), info: B('1/2: een van 2 gelyke dele.', '1/2: one of 2 equal parts.') },
          { id: 'quarter', x: 80, y: 182, name: B('’n Kwart', 'A quarter'), info: B('1/4: twee kwarte maak ’n helfte.', '1/4: two quarters make a half.') },
          { id: 'eighth', x: 60, y: 247, name: B('’n Agste', 'An eighth'), info: B('1/8: vier agstes maak ’n helfte.', '1/8: four eighths make a half.') },
        ],
      },
      fun: B('Hoe meer dele, hoe kleiner elke deel.', 'The more parts, the smaller each part.'),
    },
    {
      title: B('Meer as een deel', 'More than one part'),
      text: B(
        'Die pizza het 4 gelyke dele. Sipho eet 3 dele. Hy eet 3/4 van die pizza. Een deel bly oor: 1/4.',
        'The pizza has 4 equal parts. Sipho eats 3 parts. He eats 3/4 of the pizza. One part is left: 1/4.',
      ),
      diagram: {
        svg: PIZZA,
        parts: [
          { id: 'eaten', x: 150, y: 200, name: B('3 dele geëet', '3 parts eaten'), info: B('3/4 van die pizza.', '3/4 of the pizza.') },
          { id: 'left', x: 250, y: 100, name: B('1 deel oor', '1 part left'), info: B('1/4 van die pizza.', '1/4 of the pizza.') },
          { id: 'mid', x: 200, y: 150, name: B('Die hele pizza', 'The whole pizza'), info: B('4/4 is een hele pizza.', '4/4 is one whole pizza.') },
        ],
      },
    },
    {
      title: B('Breuk van ’n groep', 'A fraction of a group'),
      text: B(
        'Deel 12 lekkers in 3 gelyke groepe. Een derde van 12 is 4. Die helfte van 10 is 5. ’n Kwart van 20 is 5.',
        'Share 12 sweets into 3 equal groups. A third of 12 is 4. Half of 10 is 5. A quarter of 20 is 5.',
      ),
      pic: 'candy',
      fun: B('15 sjokolades onder 6 kinders: elkeen kry 2 en ’n half.', '15 chocolate bars among 6 children: each gets 2 and a half.'),
    },
  ],
  asks: [
    k(1, ['Hoeveel gelyke dele het ’n pizza wat in kwarte gesny is?', 'How many equal parts does a pizza cut into quarters have?'], ['4', '4'], [['2', '2'], ['3', '3'], ['8', '8']], ['Kwarte beteken 4 dele.', 'Quarters means 4 parts.'], 'pizza'),
    k(1, ['Een van 2 gelyke dele is …', 'One of 2 equal parts is …'], ['’n helfte', 'a half'], [['’n kwart', 'a quarter'], ['’n derde', 'a third'], ['’n hele', 'a whole']], ['2 gelyke dele is helftes.', '2 equal parts are halves.']),
    k(1, ['’n Koek is in 8 gelyke skywe gesny. Een skyf is …', 'A cake is cut into 8 equal slices. One slice is …'], ['een agste', 'one eighth'], [['een helfte', 'one half'], ['een kwart', 'one quarter'], ['een sesde', 'one sixth']], ['8 dele: elke deel is 1/8.', '8 parts: each part is 1/8.'], 'shortcake'),
    m(1, ['’n Reep is in 3 gelyke dele gesny. Een deel is watter breuk?', 'A bar is cut into 3 equal parts. Which fraction is one part?'], '1/3', ['1/2', '1/4', '3/1'], ['Een van 3 gelyke dele is 1/3.', 'One of 3 equal parts is 1/3.'], 'chocolate-bar'),
    m(2, ['Hoeveel kwarte maak een hele?', 'How many quarters make one whole?'], '4', ['2', '3', '8'], ['4 kwarte vorm een hele.', '4 quarters make one whole.']),
    m(2, ['Hoeveel agstes maak een hele?', 'How many eighths make one whole?'], '8', ['4', '2', '16'], ['8 agstes vorm een hele.', '8 eighths make one whole.']),
    k(2, ['Watter stuk van dieselfde pizza is groter?', 'Which piece of the same pizza is bigger?'], ['1/2', '1/2'], [['1/4', '1/4'], ['1/8', '1/8'], ['Hulle is ewe groot', 'They are the same size']], ['Minder dele beteken groter dele.', 'Fewer parts mean bigger parts.'], 'pizza'),
    m(2, ['Hoeveel kwarte maak ’n helfte?', 'How many quarters make a half?'], '2', ['1', '3', '4'], ['2 kwarte is dieselfde as 1/2.', '2 quarters are the same as 1/2.']),
    m(2, ['Wat is die helfte van 10 lekkers?', 'What is half of 10 sweets?'], '5', ['2', '8', '20'], ['10 ÷ 2 = 5.', '10 ÷ 2 = 5.'], 'candy'),
    m(3, ['Wat is een derde van 12 lekkers?', 'What is a third of 12 sweets?'], '4', ['3', '9', '6'], ['12 ÷ 3 = 4.', '12 ÷ 3 = 4.'], 'candy'),
    m(3, ['’n Pizza het 4 gelyke dele. Sipho eet 3. Watter breuk eet hy?', 'A pizza has 4 equal parts. Sipho eats 3. Which fraction does he eat?'], '3/4', ['1/4', '1/3', '4/3'], ['3 van 4 dele is 3/4.', '3 of 4 parts is 3/4.'], 'pizza'),
    m(3, ['Wat is ’n kwart van 20 leerders?', 'What is a quarter of 20 learners?'], '5', ['4', '10', '16'], ['20 ÷ 4 = 5.', '20 ÷ 4 = 5.']),
    m(3, ['Hoeveel agstes maak ’n helfte?', 'How many eighths make a half?'], '4', ['2', '8', '16'], ['4 agstes is 1/2, want 8 ÷ 2 = 4.', '4 eighths make 1/2, because 8 ÷ 2 = 4.']),
    k(3, ['Watter stuk is kleiner: een derde of een sesde van ’n sjokoladereep?', 'Which piece is smaller: one third or one sixth of a chocolate bar?'], ['een sesde', 'one sixth'], [['een derde', 'one third'], ['hulle is ewe groot', 'they are the same size'], ['een helfte', 'one half']], ['6 dele beteken kleiner dele as 3 dele.', '6 parts mean smaller parts than 3 parts.'], 'chocolate-bar'),
    k(4, ['15 sjokoladerepe word gelyk onder 6 vriende gedeel. Hoeveel kry elkeen?', '15 chocolate bars are shared equally among 6 friends. How many does each get?'], ['2 repe en ’n half', '2 bars and a half'], [['2 repe', '2 bars'], ['3 repe', '3 bars'], ['2 repe en ’n kwart', '2 bars and a quarter']], ['6 × 2 = 12, 3 repe bly oor en 3 gedeel onder 6 is ’n half elk.', '6 × 2 = 12, 3 bars are left and 3 shared among 6 is half each.'], 'chocolate-bar'),
    k(4, ['Thandi eet 1/2 van ’n pizza. Sam eet 3/8 van dieselfde pizza. Wie eet meer?', 'Thandi eats 1/2 of a pizza. Sam eats 3/8 of the same pizza. Who eats more?'], ['Thandi', 'Thandi'], [['Sam', 'Sam'], ['Hulle eet ewe veel', 'They eat the same'], ['Dit kan nie gesê word nie', 'It cannot be told']], ['1/2 is 4/8 en 4/8 is meer as 3/8.', '1/2 is 4/8 and 4/8 is more than 3/8.'], 'pizza'),
    m(4, ['Ben kry ’n derde van R12. Ayesha kry die res. Hoeveel kry Ayesha?', 'Ben gets a third of R12. Ayesha gets the rest. How much does Ayesha get?'], 'R8', ['R4', 'R6', 'R3'], ['R12 ÷ 3 = R4 vir Ben en R12 − R4 = R8.', 'R12 ÷ 3 = R4 for Ben and R12 − R4 = R8.']),
    m(5, ['Die helfte van ’n getal is 6. Wat is ’n kwart van die getal?', 'Half of a number is 6. What is a quarter of the number?'], '3', ['2', '6', '12'], ['Die getal is 12 en 12 ÷ 4 = 3.', 'The number is 12 and 12 ÷ 4 = 3.']),
    k(2, ['2 kwarte van ’n koek is dieselfde as …', '2 quarters of a cake is the same as …'], ['’n helfte', 'a half'], [['’n kwart', 'a quarter'], ['’n hele', 'a whole'], ['3 kwarte', '3 quarters']], ['2/4 is 1/2.', '2/4 is 1/2.'], 'shortcake'),
  ],
};

// ===================================================================================== 33
const COINS = (() => {
  let s = circ(90, 110, 42, '#e6e6e6') + circ(90, 110, 28, '#d6dce6');
  s += circ(200, 110, 36, '#e8c96a') + circ(200, 110, 23, '#e6e6e6');
  s += circ(305, 110, 30, '#e6e6e6') + circ(305, 110, 20, '#f1f1f1');
  s += circ(200, 230, 28, '#e0a56a') + circ(200, 230, 18, '#e8b883');
  return s;
})();
const note = (x: number, y: number, w: number, h: number, fill: string) =>
  rect(x, y, w, h, fill, 'rx="6"') + circ(x + w * 0.3, y + h / 2, h * 0.28, '#ffffff') + rect(x + w * 0.62, y + 10, w * 0.28, h - 20, '#ffffff', 'rx="4"');
const NOTES = note(40, 40, 140, 80, '#bfe3b4') + note(220, 40, 140, 80, '#e6c9a3') + note(130, 170, 140, 80, '#f5b5b5');

const U33: Unit = {
  id: 'maths-g3-money-rand-cents',
  title: B('Geld: rand en sent', 'Money: rand and cents'),
  blurb: B('Munte, note en kleingeld', 'Coins, notes and change'),
  pic: 'coin',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: money in rand and cents' }, { grade: 3, term: 4, subject: 'Mathematics', topic: 'Numbers, Operations and Relationships: money problems, change' }],
  pages: [
    {
      title: B('Munte', 'Coins'),
      text: B(
        'Ons het munte van R5, R2, R1 en 50c. Ons het ook 20c, 10c en 5c. Die R5-munt is die meeste werd van hierdie vier.',
        'We have coins of R5, R2, R1 and 50c. We also have 20c, 10c and 5c. The R5 coin is worth the most of these four.',
      ),
      diagram: {
        svg: COINS,
        parts: [
          { id: 'r5', x: 90, y: 110, name: B('R5-munt', 'R5 coin'), info: B('R5 is 5 rand.', 'R5 is 5 rand.') },
          { id: 'r2', x: 200, y: 110, name: B('R2-munt', 'R2 coin'), info: B('2 rand.', '2 rand.') },
          { id: 'r1', x: 305, y: 110, name: B('R1-munt', 'R1 coin'), info: B('1 rand is 100 sent.', '1 rand is 100 cents.') },
          { id: 'c50', x: 200, y: 230, name: B('50c-munt', '50c coin'), info: B('2 van hierdie is R1.', '2 of these make R1.') },
        ],
      },
      fun: B('R1 is 100 sent.', 'R1 is 100 cents.'),
    },
    {
      title: B('Note', 'Notes'),
      text: B(
        'Papiergeld noem ons note. Ons het R10-, R20- en R50-note. ’n R10-noot is soveel soos 10 R1-munte.',
        'Paper money is called notes. We have R10, R20 and R50 notes. A R10 note is worth as much as 10 R1 coins.',
      ),
      diagram: {
        svg: NOTES,
        parts: [
          { id: 'n10', x: 110, y: 80, name: B('R10-noot', 'R10 note'), info: B('Tien rand.', 'Ten rand.') },
          { id: 'n20', x: 290, y: 80, name: B('R20-noot', 'R20 note'), info: B('Twintig rand.', 'Twenty rand.') },
          { id: 'n50', x: 200, y: 210, name: B('R50-noot', 'R50 note'), info: B('Vyftig rand.', 'Fifty rand.') },
        ],
      },
    },
    {
      title: B('Rand en sent', 'Rand and cents'),
      text: B(
        'R1 = 100c. Dus R3 = 300c. R2,50 is 2 rand en 50 sent: dit is 250c. Die komma skei rand en sent.',
        'R1 = 100c. So R3 = 300c. R2,50 is 2 rand and 50 cents: that is 250c. The comma separates rand and cents.',
      ),
      pic: 'money-bag',
    },
    {
      title: B('Kleingeld', 'Change'),
      text: B(
        'Jy koop ’n boek vir R13 en betaal R20. Kleingeld is wat jy terugkry: R20 − R13 = R7. Tel aan van R13 tot R20.',
        'You buy a book for R13 and pay R20. Change is what you get back: R20 − R13 = R7. Count on from R13 to R20.',
      ),
      pic: 'dollar-banknote',
      fun: B('Die tuiswinkel gee kleingeld terug.', 'The tuck shop gives change back.'),
    },
  ],
  asks: [
    k(1, ['Hoeveel sent is R1?', 'How many cents is R1?'], ['100c', '100c'], [['10c', '10c'], ['1c', '1c'], ['1 000c', '1 000c']], ['R1 is 100c.', 'R1 is 100c.'], 'coin'),
    k(1, ['Watter is meer werd: ’n R5-munt of ’n R2-munt?', 'Which is worth more: a R5 coin or a R2 coin?'], ['R5', 'R5'], [['R2', 'R2'], ['Ewe veel', 'The same'], ['R1', 'R1']], ['5 is meer as 2.', '5 is more than 2.'], 'coin'),
    m(1, ['R2 + R2 = ?', 'R2 + R2 = ?'], 'R4', ['R22', 'R2', 'R5'], ['2 + 2 = 4.', '2 + 2 = 4.'], 'coin'),
    m(1, ['Hoeveel R1-munte maak ’n R10-noot?', 'How many R1 coins make a R10 note?'], '10', ['5', '100', '20'], ['10 × R1 = R10.', '10 × R1 = R10.'], 'dollar-banknote'),
    m(2, ['R3 is hoeveel sent?', 'R3 is how many cents?'], '300c', ['30c', '3c', '3 000c'], ['3 × 100c = 300c.', '3 × 100c = 300c.']),
    m(2, ['250c is hoeveel rand?', '250c is how many rand?'], 'R2,50', ['R25', 'R250', 'R0,25'], ['200c is R2 en 50c is nog 50 sent.', '200c is R2 and 50c is 50 cents more.']),
    k(2, ['50c + 50c = ?', '50c + 50c = ?'], ['R1', 'R1'], [['50c', '50c'], ['R10', 'R10'], ['R5', 'R5']], ['50 + 50 = 100 sent = R1.', '50 + 50 = 100 cents = R1.']),
    m(2, ['20c + 20c + 10c = ?', '20c + 20c + 10c = ?'], '50c', ['40c', '60c', '30c'], ['20 + 20 + 10 = 50.', '20 + 20 + 10 = 50.']),
    m(2, ['Hoeveel 20c-munte maak R1?', 'How many 20c coins make R1?'], '5', ['2', '10', '4'], ['5 × 20c = 100c.', '5 × 20c = 100c.']),
    m(3, ['’n Boek kos R13. Jy betaal R20. Hoeveel kleingeld kry jy?', 'A book costs R13. You pay R20. How much change do you get?'], 'R7', ['R8', 'R17', 'R33'], ['R20 − R13 = R7.', 'R20 − R13 = R7.'], 'dollar-banknote'),
    k(3, ['Watter munte maak R4,50?', 'Which coins make R4,50?'], ['R2 + R2 + 50c', 'R2 + R2 + 50c'], [['R2 + R1 + 50c', 'R2 + R1 + 50c'], ['R2 + R2 + 20c', 'R2 + R2 + 20c'], ['R2 + R2 + R1', 'R2 + R2 + R1']], ['2 + 2 = 4 en nog 50c is R4,50.', '2 + 2 = 4 and 50c more is R4,50.'], 'coin'),
    m(3, ['’n Speelding kos R12 en ’n lekker R5. Hoeveel altesaam?', 'A toy costs R12 and a sweet R5. How much altogether?'], 'R17', ['R7', 'R60', 'R16'], ['12 + 5 = 17.', '12 + 5 = 17.'], 'shopping-cart'),
    k(3, ['Watter is meer: 275c of R2?', 'Which is more: 275c or R2?'], ['275c', '275c'], [['R2', 'R2'], ['Ewe veel', 'The same'], ['Kan nie vergelyk nie', 'Cannot compare']], ['R2 is 200c en 275 is meer as 200.', 'R2 is 200c and 275 is more than 200.']),
    m(3, ['’n Lekker kos 80c. Jy betaal R1. Hoeveel kleingeld?', 'A sweet costs 80c. You pay R1. How much change?'], '20c', ['80c', '10c', '180c'], ['100c − 80c = 20c.', '100c − 80c = 20c.'], 'candy'),
    m(4, ['Chips kos R5 en ’n speelding R12. Jy betaal R20. Hoeveel kleingeld?', 'Chips cost R5 and a toy R12. You pay R20. How much change?'], 'R3', ['R7', 'R8', 'R17'], ['5 + 12 = 17 en 20 − 17 = 3.', '5 + 12 = 17 and 20 − 17 = 3.']),
    m(4, ['Jy het twee R5-munte en ’n R2-munt. ’n Speelding kos R15. Hoeveel kort jy?', 'You have two R5 coins and a R2 coin. A toy costs R15. How much are you short?'], 'R3', ['R12', 'R5', 'R1'], ['R12 gehad: 15 − 12 = 3.', 'You have R12: 15 − 12 = 3.'], 'coin'),
    k(4, ['Watter is die meeste geld?', 'Which is the most money?'], ['3 R1-munte', '3 R1 coins'], [['250c', '250c'], ['R2 en 20c', 'R2 and 20c'], ['R2,05', 'R2,05']], ['R3 is meer as R2,50, R2,20 en R2,05.', 'R3 is more than R2,50, R2,20 and R2,05.']),
    m(5, ['Sam koop ’n drankie vir R8 en ’n pastei vir R15. Hy betaal R50. Hoeveel kleingeld?', 'Sam buys a drink for R8 and a pie for R15. He pays R50. How much change?'], 'R27', ['R23', 'R37', 'R17'], ['8 + 15 = 23 en 50 − 23 = 27.', '8 + 15 = 23 and 50 − 23 = 27.'], 'pie'),
  ],
};

// ===================================================================================== 34
const CUBE = (x: number, y: number, w: number, d: number) =>
  poly(`${x},${y} ${x + d},${y - d} ${x + w + d},${y - d} ${x + w},${y}`, '#e6f2ff') +
  poly(`${x + w},${y} ${x + w + d},${y - d} ${x + w + d},${y + w - d} ${x + w},${y + w}`, '#b9d8f5') +
  rect(x, y, w, w, BLUE);
const SOLIDS_A = (() => {
  let s = circ(80, 170, 55, '#ffd3d3') + ell(65, 150, 14, 9, '#ffffff', 'opacity="0.7" stroke="none"');
  s += CUBE(170, 140, 80, 28);
  s += path('M300,110 L300,220 A35,12 0 0 0 370,220 L370,110 Z', GRN) + ell(335, 110, 35, 12, '#e8f7e8');
  return s;
})();
const SOLIDS_B = (() => {
  let s = path('M110,50 L40,220 A70,20 0 0 0 180,220 Z', YEL);
  s += poly('300,50 240,230 340,230', '#ffe7a8') + poly('300,50 340,230 372,190', '#f5cf79');
  s += line(240, 230, 270, 190, 'stroke-dasharray="5 4"') + line(270, 190, 372, 190, 'stroke-dasharray="5 4"') + line(270, 190, 300, 50, 'stroke-dasharray="5 4"');
  return s;
})();

const U34: Unit = {
  id: 'maths-g3-solids-and-shapes',
  title: B('3-D voorwerpe en vlakke', '3-D solids and faces'),
  blurb: B('Bal, blik, kubus, keël en piramide', 'Ball, tin, cube, cone and pyramid'),
  pic: 'game-die',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Mathematics', topic: 'Space and Shape (Geometry): 2-D shapes' }, { grade: 3, term: 3, subject: 'Mathematics', topic: 'Space and Shape (Geometry): 3-D objects (pyramids, cones), faces' }],
  pages: [
    {
      title: B('Bal, kubus en silinder', 'Ball, cube and cylinder'),
      text: B(
        'Die bal is ’n sfeer: dit rol. Die dobbelsteen is ’n kubus met 6 vlak vlakke en 8 hoeke. ’n Blik is ’n silinder met 2 sirkels en ’n geronde kant.',
        'The ball is a sphere: it rolls. The dice is a cube with 6 flat faces and 8 corners. A tin is a cylinder with 2 circles and a curved side.',
      ),
      diagram: {
        svg: SOLIDS_A,
        parts: [
          { id: 'sphere', x: 80, y: 170, name: B('Sfeer', 'Sphere'), info: B('Geronde kant, geen vlak vlak. Dit rol.', 'Curved all over, no flat face. It rolls.') },
          { id: 'cube', x: 210, y: 180, name: B('Kubus-vlak', 'Cube face'), info: B('Elke vlak is ’n vierkant. ’n Kubus het 6.', 'Every face is a square. A cube has 6.') },
          { id: 'ctop', x: 335, y: 110, name: B('Sirkel bo', 'Circle on top'), info: B('’n Silinder het 2 vlak sirkels.', 'A cylinder has 2 flat circles.') },
          { id: 'cside', x: 335, y: 175, name: B('Geronde kant', 'Curved side'), info: B('Hierdie kant rol.', 'This side rolls.') },
        ],
      },
    },
    {
      title: B('Keël en piramide', 'Cone and pyramid'),
      text: B(
        'Die roomysbakkie is ’n keël: 1 vlak sirkel, ’n geronde kant en 1 punt. Die piramide het ’n vierkant onder en 4 driehoeke: 5 vlakke.',
        'The ice-cream cone is a cone: 1 flat circle, a curved side and 1 point. The pyramid has a square at the bottom and 4 triangles: 5 faces.',
      ),
      diagram: {
        svg: SOLIDS_B,
        parts: [
          { id: 'ctip', x: 110, y: 55, name: B('Keël-punt', 'Cone point'), info: B('’n Keël het een punt.', 'A cone has one point.') },
          { id: 'cside', x: 95, y: 160, name: B('Geronde kant', 'Curved side'), info: B('Die keël het een geronde kant.', 'The cone has one curved side.') },
          { id: 'ptip', x: 300, y: 55, name: B('Piramide-punt', 'Pyramid point'), info: B('Al die driehoeke kom hier bymekaar. Dit is een hoek.', 'All the triangles meet here. It is one corner.') },
          { id: 'tri', x: 298, y: 170, name: B('Driehoek-vlak', 'Triangle face'), info: B('’n Piramide met ’n vierkant onder het 4 driehoeke.', 'A pyramid with a square base has 4 triangles.') },
          { id: 'corner', x: 340, y: 230, name: B('Hoek', 'Corner'), info: B('Die vierkant onder het 4 hoeke en daar is een punt bo: 5 hoeke.', 'The square at the bottom has 4 corners and there is one point on top: 5 corners.') },
        ],
      },
      fun: B('Die groot piramides in Egipte het driehoek-vlakke.', 'The big pyramids in Egypt have triangle faces.'),
    },
    {
      title: B('Rol en stapel', 'Roll and stack'),
      text: B(
        'Die bal rol. ’n Kubus skuif en stapel. ’n Silinder rol op sy kant en stapel op sy sirkel. ’n Keël het 1 vlak vlak.',
        'A ball rolls. A cube slides and stacks. A cylinder rolls on its side and stacks on its circle. A cone has 1 flat face.',
      ),
      pic: 'canned-food',
    },
  ],
  asks: [
    k(1, ['Watter voorwerp lyk soos ’n bal?', 'Which solid is shaped like a ball?'], ['sfeer', 'sphere'], [['kubus', 'cube'], ['keël', 'cone'], ['silinder', 'cylinder']], ['’n Bal is ’n sfeer.', 'A ball is a sphere.'], 'soccer-ball'),
    k(1, ['’n Blik boontjies is ’n …', 'A tin of beans is a …'], ['silinder', 'cylinder'], [['sfeer', 'sphere'], ['keël', 'cone'], ['piramide', 'pyramid']], ['’n Blik het 2 sirkels en ’n geronde kant.', 'A tin has 2 circles and a curved side.'], 'canned-food'),
    k(1, ['’n Dobbelsteen is ’n …', 'A dice is a …'], ['kubus', 'cube'], [['silinder', 'cylinder'], ['keël', 'cone'], ['sfeer', 'sphere']], ['Al 6 vlakke is vierkante.', 'All 6 faces are squares.'], 'game-die'),
    k(1, ['’n Roomysbakkie het die vorm van ’n …', 'An ice-cream cone has the shape of a …'], ['keël', 'cone'], [['sfeer', 'sphere'], ['kubus', 'cube'], ['silinder', 'cylinder']], ['’n Keël het ’n punt en ’n sirkel.', 'A cone has a point and a circle.'], 'ice-cream'),
    m(2, ['Hoeveel vlak vlakke het ’n silinder?', 'How many flat faces does a cylinder have?'], '2', ['1', '3', '0'], ['Die sirkel bo en onder.', 'The circle on top and at the bottom.'], 'canned-food'),
    k(2, ['Watter voorwerp rol net en het geen vlak vlak nie?', 'Which solid only rolls and has no flat face?'], ['sfeer', 'sphere'], [['silinder', 'cylinder'], ['kubus', 'cube'], ['keël', 'cone']], ['’n Sfeer is oral rond.', 'A sphere is round all over.']),
    k(2, ['Watter vorm is die vlak bokant ’n silinder?', 'What shape is the flat top of a cylinder?'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['reghoek', 'rectangle']], ['Die bo en onder is sirkels.', 'The top and the bottom are circles.']),
    m(2, ['Hoeveel vlakke het ’n kubus?', 'How many faces does a cube have?'], '6', ['4', '8', '12'], ['Bo, onder en 4 kante.', 'Top, bottom and 4 sides.'], 'game-die'),
    k(2, ['’n Piramide het ’n vierkant onder. Watter vorm is die ander vlakke?', 'A pyramid has a square at the bottom. What shape are the other faces?'], ['driehoeke', 'triangles'], [['vierkante', 'squares'], ['sirkels', 'circles'], ['reghoeke', 'rectangles']], ['Die kante loop op in ’n punt.', 'The sides rise to a point.']),
    k(3, ['Watter voorwerp het ’n geronde kant en een punt?', 'Which solid has a curved side and one point?'], ['keël', 'cone'], [['silinder', 'cylinder'], ['piramide', 'pyramid'], ['sfeer', 'sphere']], ['Net die keël het ’n geronde kant en een punt.', 'Only the cone has a curved side and one point.'], 'ice-cream'),
    m(3, ['Hoeveel vlak vlakke het ’n keël?', 'How many flat faces does a cone have?'], '1', ['0', '2', '3'], ['Net die sirkel onder.', 'Only the circle at the bottom.']),
    m(3, ['Hoeveel vlakke het ’n piramide met ’n vierkant onder?', 'How many faces does a pyramid with a square base have?'], '5', ['4', '6', '8'], ['1 vierkant en 4 driehoeke.', '1 square and 4 triangles.']),
    k(3, ['Watter twee voorwerpe het ’n sirkel as vlak?', 'Which two solids have a circle as a face?'], ['silinder en keël', 'cylinder and cone'], [['kubus en keël', 'cube and cone'], ['sfeer en kubus', 'sphere and cube'], ['piramide en silinder', 'pyramid and cylinder']], ['Die silinder het 2 sirkels en die keël 1.', 'The cylinder has 2 circles and the cone has 1.']),
    m(3, ['Hoeveel hoeke het ’n kubus?', 'How many corners does a cube have?'], '8', ['6', '12', '4'], ['4 hoeke bo en 4 onder.', '4 corners on top and 4 at the bottom.'], 'game-die'),
    k(4, ['Ek het 1 vlak vlak, 1 geronde kant en 1 punt. Wat is ek?', 'I have 1 flat face, 1 curved side and 1 point. What am I?'], ['keël', 'cone'], [['silinder', 'cylinder'], ['sfeer', 'sphere'], ['piramide', 'pyramid']], ['Net ’n keël het al drie.', 'Only a cone has all three.']),
    k(4, ['Watter het meer vlak vlakke: ’n kubus of ’n piramide met ’n vierkant onder?', 'Which has more flat faces: a cube or a pyramid with a square base?'], ['die kubus', 'the cube'], [['die piramide', 'the pyramid'], ['ewe veel', 'the same'], ['nie een het vlak vlakke nie', 'neither has flat faces']], ['Kubus: 6. Piramide: 5.', 'Cube: 6. Pyramid: 5.']),
    k(4, ['Watter het meer vlak vlakke: ’n silinder of ’n keël?', 'Which has more flat faces: a cylinder or a cone?'], ['die silinder', 'the cylinder'], [['die keël', 'the cone'], ['ewe veel', 'the same'], ['die sfeer', 'the sphere']], ['Silinder: 2. Keël: 1.', 'Cylinder: 2. Cone: 1.']),
    m(5, ['Hoeveel hoeke het ’n piramide met ’n vierkant onder?', 'How many corners does a pyramid with a square base have?'], '5', ['4', '8', '6'], ['4 onder en 1 punt bo.', '4 at the bottom and 1 point on top.']),
    k(2, ['Watter voorwerp skuif en stapel maklik, maar rol nie?', 'Which solid slides and stacks easily but does not roll?'], ['kubus', 'cube'], [['sfeer', 'sphere'], ['silinder', 'cylinder'], ['keël', 'cone']], ['Al sy vlakke is plat.', 'All its faces are flat.']),
  ],
};

// ===================================================================================== 35
const MAP = (() => {
  let s = rect(20, 15, 360, 270, '#e8f6e0', 'rx="10"');
  s += rect(180, 15, 40, 270, '#d9d9d9', 'stroke-width="1"');
  s += rect(40, 35, 120, 80, '#bcd9f5') + rect(240, 35, 120, 80, '#ffe19a');
  s += rect(40, 160, 120, 100, '#a8dba0') + circ(300, 215, 30, '#7fc77a') + rect(296, 232, 8, 24, '#8a5a30');
  s += rect(170, 262, 60, 22, '#c9c9c9');
  return s;
})();

const U35: Unit = {
  id: 'maths-g3-maps-and-views',
  title: B('Kaarte en aansigte', 'Maps and views'),
  blurb: B('Lees ’n skoolkaart en volg die pad', 'Read a school map and follow the way'),
  pic: 'world-map',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 2, subject: 'Mathematics', topic: 'Space and Shape (Geometry): maps, views and directions' }],
  pages: [
    {
      title: B('Kyk van bo af', 'Looking from above'),
      text: B(
        '’n Kaart wys ’n plek van bo af. Van bo af lyk ’n glas soos ’n sirkel. Van die kant af lyk dit soos ’n reghoek.',
        'A map shows a place from above. From the top a glass looks like a circle. From the side it looks like a rectangle.',
      ),
      pic: 'teacup-without-handle',
      fun: B('Van bo af en van die kant af kan dieselfde ding anders lyk.', 'The same thing can look different from above and from the side.'),
    },
    {
      title: B('Die skoolkaart', 'The school map'),
      text: B(
        'Die hek is onder. ’n Pad loop reguit op. Die biblioteek is links van die pad, die snoepwinkel regs. Die veld is onder die biblioteek, die boom onder die snoepwinkel.',
        'The gate is at the bottom. A path goes straight up. The library is on the left of the path, the tuck shop on the right. The field is below the library, the tree below the tuck shop.',
      ),
      diagram: {
        svg: MAP,
        parts: [
          { id: 'gate', x: 200, y: 273, name: B('Hek', 'Gate'), info: B('Hier begin ons. Die pad loop reguit op.', 'We start here. The path goes straight up.') },
          { id: 'library', x: 100, y: 75, name: B('Biblioteek', 'Library'), info: B('Links van die pad, bo.', 'On the left of the path, at the top.') },
          { id: 'tuck', x: 300, y: 75, name: B('Snoepwinkel', 'Tuck shop'), info: B('Regs van die pad, bo.', 'On the right of the path, at the top.') },
          { id: 'field', x: 100, y: 210, name: B('Veld', 'Field'), info: B('Links van die pad, onder die biblioteek.', 'On the left of the path, below the library.') },
          { id: 'tree', x: 300, y: 215, name: B('Boom', 'Tree'), info: B('Regs van die pad, onder die snoepwinkel.', 'On the right of the path, below the tuck shop.') },
        ],
      },
    },
    {
      title: B('Links, regs en rigtings', 'Left, right and directions'),
      text: B(
        'Stap van die hek op die pad. Links is die biblioteek en veld. Regs is die snoepwinkel en boom. Ons sê: op, af, links, regs.',
        'Walk from the gate up the path. On your left are the library and field. On your right are the tuck shop and tree. We say: up, down, left, right.',
      ),
      pic: 'compass',
    },
    {
      title: B('Sy-aansig en bo-aansig', 'Side view and top view'),
      text: B(
        '’n Keël van die kant: ’n driehoek. ’n Keël van bo af: ’n sirkel. ’n Blik van die kant: ’n reghoek. Dieselfde ding kan twee vorms wys.',
        'A cone from the side: a triangle. A cone from above: a circle. A tin from the side: a rectangle. One thing can show two shapes.',
      ),
      pic: 'ice-cream',
    },
  ],
  asks: [
    k(1, ['Van bo af lyk ’n glas soos ’n …', 'From the top a glass looks like a …'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['ster', 'star']], ['Die rand van ’n glas is rond.', 'The rim of a glass is round.'], 'teacup-without-handle'),
    k(1, ['’n Kaart wys ’n plek van …', 'A map shows a place from …'], ['bo af', 'above'], [['die kant', 'the side'], ['onder', 'below'], ['binne-in', 'inside']], ['Ons kyk af op die plek.', 'We look down on the place.'], 'world-map'),
    k(1, ['’n Kaart help jou om …', 'A map helps you to …'], ['die pad te vind', 'find your way'], [['te sing', 'sing'], ['te kook', 'cook'], ['te slaap', 'sleep']], ['Ons gebruik kaarte om ons pad te vind.', 'We use maps to find our way.'], 'compass'),
    k(1, ['Die hek is onder. Die biblioteek is links van die pad. Aan watter kant is die snoepwinkel?', 'The gate is at the bottom. The library is on the left of the path. Which side is the tuck shop?'], ['regs', 'right'], [['links', 'left'], ['onder', 'down'], ['op die pad', 'on the path']], ['Links en regs is teenoorgesteldes.', 'Left and right are opposites.']),
    k(2, ['Kaart: hek onder; pad op; biblioteek en veld links; snoepwinkel en boom regs. Jy stap op. Wat is links, bo?', 'Map: gate at the bottom; path up; library and field on the left; tuck shop and tree on the right. You walk up. What is on your left near the top?'], ['biblioteek', 'library'], [['snoepwinkel', 'tuck shop'], ['boom', 'tree'], ['hek', 'gate']], ['Die biblioteek is links bo.', 'The library is top left.']),
    k(2, ['Kaart: biblioteek links bo, snoepwinkel regs bo, veld links onder, boom regs onder. Wat is onder die snoepwinkel?', 'Map: library top left, tuck shop top right, field bottom left, tree bottom right. What is below the tuck shop?'], ['boom', 'tree'], [['veld', 'field'], ['biblioteek', 'library'], ['hek', 'gate']], ['Die boom is regs onder.', 'The tree is bottom right.']),
    k(2, ['Wat is onder die biblioteek op die skoolkaart?', 'What is below the library on the school map?'], ['veld', 'field'], [['snoepwinkel', 'tuck shop'], ['boom', 'tree'], ['hek', 'gate']], ['Die veld is links onder.', 'The field is bottom left.']),
    k(2, ['Van bo af lyk ’n bal soos ’n …', 'From above a ball looks like a …'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['reghoek', 'rectangle']], ['’n Bal is oral rond.', 'A ball is round all over.'], 'soccer-ball'),
    k(2, ['’n Potlood lê plat. Van bo af lyk dit soos ’n lang dun …', 'A pencil lies flat. From above it looks like a long thin …'], ['reghoek', 'rectangle'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['kolletjie', 'dot']], ['Die potlood is lank en smal.', 'The pencil is long and narrow.']),
    k(3, ['Van direk bo af lyk ’n keël wat op sy plat sirkel staan soos ’n …', 'From directly above, a cone standing on its flat circle looks like a …'], ['sirkel', 'circle'], [['driehoek', 'triangle'], ['vierkant', 'square'], ['reghoek', 'rectangle']], ['Van die kant is dit ’n driehoek, maar van bo ’n sirkel.', 'From the side it is a triangle, but from above a circle.'], 'ice-cream'),
    k(3, ['Van die kant af lyk ’n blik wat regop staan soos ’n …', 'From the side a tin standing upright looks like a …'], ['reghoek', 'rectangle'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['ovaal', 'oval']], ['Die kante is reguit en die bo en onder is plat.', 'The sides are straight and the top and bottom are flat.'], 'canned-food'),
    k(3, ['Op die skoolkaart loop die pad op en jy draai regs aan die einde. Waar kom jy uit?', 'On the school map you walk up the path and turn right at the end. Where do you arrive?'], ['by die snoepwinkel', 'at the tuck shop'], [['by die biblioteek', 'at the library'], ['by die veld', 'at the field'], ['by die hek', 'at the gate']], ['Die snoepwinkel is regs van die pad.', 'The tuck shop is to the right of the path.']),
    k(3, ['Die biblioteek is links van die pad en die snoepwinkel regs, albei bo. Wat is oor die pad reg oorkant die biblioteek?', 'The library is on the left of the path and the tuck shop on the right, both at the top. What is straight across the path from the library?'], ['die snoepwinkel', 'the tuck shop'], [['die veld', 'the field'], ['die boom', 'the tree'], ['die hek', 'the gate']], ['Oor die pad, op dieselfde vlak, is die snoepwinkel.', 'Across the path, on the same level, is the tuck shop.']),
    k(3, ['Wat is bokant die veld op die skoolkaart?', 'What is above the field on the school map?'], ['die biblioteek', 'the library'], [['die snoepwinkel', 'the tuck shop'], ['die boom', 'the tree'], ['die hek', 'the gate']], ['Die biblioteek is links bo, die veld links onder.', 'The library is top left, the field bottom left.']),
    k(4, ['Biblioteek links bo, veld links onder, boom regs onder, pad in die middel. Jy stap van die biblioteek na die boom. Hoe loop jy?', 'Library top left, field bottom left, tree bottom right, path in the middle. You walk from the library to the tree. Which way do you go?'], ['af, dan regs', 'down, then right'], [['op, dan regs', 'up, then right'], ['af, dan links', 'down, then left'], ['links, dan op', 'left, then up']], ['Die boom is laer en aan die ander kant van die pad.', 'The tree is lower and on the other side of the path.']),
    k(4, ['Jy stap op die pad op. Watter twee plekke is aan jou regterkant?', 'You walk up the path. Which two places are on your right side?'], ['die snoepwinkel en die boom', 'the tuck shop and the tree'], [['die biblioteek en die veld', 'the library and the field'], ['die snoepwinkel en die veld', 'the tuck shop and the field'], ['die boom en die biblioteek', 'the tree and the library']], ['Regs is die snoepwinkel en die boom.', 'On the right are the tuck shop and the tree.']),
    m(4, ['Hoeveel plekke is aan die linkerkant van die pad (biblioteek, snoepwinkel, veld, boom)?', 'How many places are on the left side of the path (library, tuck shop, field, tree)?'], '2', ['1', '3', '4'], ['Die biblioteek en die veld.', 'The library and the field.']),
    k(5, ['’n Bankie staan regs van die pad, tussen die snoepwinkel (bo) en die boom (onder). Wat is bokant die bankie?', 'A bench stands to the right of the path, between the tuck shop (top) and the tree (bottom). What is above the bench?'], ['die snoepwinkel', 'the tuck shop'], [['die boom', 'the tree'], ['die biblioteek', 'the library'], ['die veld', 'the field']], ['Die snoepwinkel is bo en die bankie is onder dit.', 'The tuck shop is at the top and the bench is below it.']),
  ],
};

// ===================================================================================== 36
const BUTTERFLY = (() => {
  let s = '';
  s += ell(140, 115, 66, 48, '#ffd3a1', 'transform="rotate(-20 140 115)"') + ell(260, 115, 66, 48, '#ffd3a1', 'transform="rotate(20 260 115)"');
  s += ell(157, 195, 46, 36, '#ffe0b8', 'transform="rotate(20 157 195)"') + ell(243, 195, 46, 36, '#ffe0b8', 'transform="rotate(-20 243 195)"');
  s += circ(125, 105, 13, '#c9a8f5') + circ(275, 105, 13, '#c9a8f5');
  s += ell(200, 150, 9, 72, '#7a5a3a');
  s += line(196, 80, 175, 45) + line(204, 80, 225, 45);
  s += line(200, 28, 200, 275, `stroke-dasharray="8 6" stroke="${RED}" stroke-width="3"`);
  return s;
})();
const SQUARE_LINES = (() => {
  let s = rect(100, 50, 200, 200, BLUE);
  s += `<line x1="200" y1="50" x2="200" y2="250" ${dash}/><line x1="100" y1="150" x2="300" y2="150" ${dash}/>`;
  s += `<line x1="100" y1="50" x2="300" y2="250" ${dash}/><line x1="300" y1="50" x2="100" y2="250" ${dash}/>`;
  return s;
})();

const U36: Unit = {
  id: 'maths-g3-symmetry',
  title: B('Simmetrie', 'Symmetry'),
  blurb: B('Vou en kyk of die helftes pas', 'Fold and see if the halves match'),
  pic: 'butterfly',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 2, subject: 'Mathematics', topic: 'Space and Shape (Geometry): symmetry (lines of symmetry)' }],
  pages: [
    {
      title: B('Spieëlbeeld-helftes', 'Mirror halves'),
      text: B(
        'Die skoenlapper se vlerke is aan albei kante dieselfde. Die stippellyn is die lyn van simmetrie. As ons vou, pas die twee helftes presies.',
        'The butterfly’s wings are the same on both sides. The dotted line is the line of symmetry. If we fold, the two halves fit exactly.',
      ),
      diagram: {
        svg: BUTTERFLY,
        parts: [
          { id: 'line', x: 200, y: 40, name: B('Lyn van simmetrie', 'Line of symmetry'), info: B('Dit sny die vorm in twee dele wat pas.', 'It cuts the shape into two parts that match.') },
          { id: 'left', x: 120, y: 130, name: B('Linkervlerk', 'Left wing'), info: B('Dit is die spieëlbeeld van die regtervlerk.', 'It is the mirror image of the right wing.') },
          { id: 'right', x: 280, y: 130, name: B('Regtervlerk', 'Right wing'), info: B('Dieselfde as die linkerkant.', 'The same as the left side.') },
          { id: 'spot', x: 125, y: 105, name: B('Kol', 'Spot'), info: B('Daar is ’n kol op die ander kant op dieselfde plek.', 'There is a spot on the other side in the same place.') },
        ],
      },
      fun: B('Jou gesig is amper simmetries.', 'Your face is almost symmetrical.'),
    },
    {
      title: B('Meer as een lyn', 'More than one line'),
      text: B(
        '’n Vierkant het 4 lyne van simmetrie: 2 deur die middel en 2 van hoek tot hoek. ’n Reghoek wat nie ’n vierkant is nie, het net 2.',
        'A square has 4 lines of symmetry: 2 through the middle and 2 from corner to corner. A rectangle that is not a square has only 2.',
      ),
      diagram: {
        svg: SQUARE_LINES,
        parts: [
          { id: 'v', x: 200, y: 70, name: B('Regop lyn', 'Up-and-down line'), info: B('Die helftes links en regs pas.', 'The left and right halves match.') },
          { id: 'h', x: 120, y: 150, name: B('Plat lyn', 'Across line'), info: B('Die helftes bo en onder pas.', 'The top and bottom halves match.') },
          { id: 'd1', x: 140, y: 90, name: B('Hoek-lyn', 'Corner line'), info: B('Van hoek tot hoek.', 'From corner to corner.') },
          { id: 'd2', x: 260, y: 90, name: B('Ander hoek-lyn', 'Other corner line'), info: B('Die vierde lyn.', 'The fourth line.') },
        ],
      },
    },
    {
      title: B('Nie altyd regop nie', 'Not always up and down'),
      text: B(
        'Die lyn kan regop, plat of skuins wees. ’n Hartjie het 1 lyn. ’n Gelyksydige driehoek met 3 gelyke sye het 3. Die letter F het geen lyn nie.',
        'The line can be up and down, across or slanted. A heart has 1 line. A triangle with 3 equal sides has 3. The letter F has no line.',
      ),
      pic: 'red-heart',
    },
  ],
  asks: [
    k(1, ['’n Lyn van simmetrie sny ’n vorm in twee …', 'A line of symmetry cuts a shape into two …'], ['dele wat pas', 'parts that match'], [['verskillende dele', 'different parts'], ['drie dele', 'three parts'], ['punte', 'points']], ['Die helftes is spieëlbeelde.', 'The halves are mirror images.']),
    k(1, ['Die skoenlapper se vlerke is aan albei kante dieselfde. Dit is …', 'A butterfly’s wings are the same on both sides. This is …'], ['simmetrie', 'symmetry'], [['tel', 'counting'], ['weeg', 'weighing'], ['optel', 'adding']], ['Dieselfde aan albei kante is simmetrie.', 'The same on both sides is symmetry.'], 'butterfly'),
    k(1, ['Watter letter het ’n lyn van simmetrie?', 'Which letter has a line of symmetry?'], ['A', 'A'], [['F', 'F'], ['R', 'R'], ['G', 'G']], ['Die helftes van A pas.', 'The halves of A match.']),
    k(1, ['As ons langs die lyn van simmetrie vou, dan …', 'When we fold along the line of symmetry, the halves …'], ['pas die helftes presies', 'fit exactly on each other'], [['raak die helftes nie aanmekaar nie', 'do not touch'], ['word die helftes groter', 'get bigger'], ['word dit ’n sirkel', 'turn into a circle']], ['Spieëlbeelde pas op mekaar.', 'Mirror images fit on each other.']),
    m(2, ['Hoeveel lyne van simmetrie het ’n vierkant?', 'How many lines of symmetry does a square have?'], '4', ['1', '2', '8'], ['2 deur die middel en 2 van hoek tot hoek.', '2 through the middle and 2 corner to corner.']),
    m(2, ['Hoeveel lyne het ’n reghoek wat nie ’n vierkant is nie?', 'How many lines does a rectangle that is not a square have?'], '2', ['1', '4', '0'], ['Net die 2 deur die middel.', 'Only the 2 through the middle.']),
    k(2, ['Watter vorm het net een lyn van simmetrie?', 'Which shape has only one line of symmetry?'], ['hartjie', 'heart'], [['reghoek', 'rectangle'], ['vierkant', 'square'], ['sirkel', 'circle']], ['Net die regop lyn.', 'Only the up-and-down line.'], 'red-heart'),
    m(2, ['Die linkervlerk het 3 kolle bo. Hoeveel kolle bo op die regtervlerk?', 'The left wing has 3 spots at the top. How many spots at the top on the right wing?'], '3', ['6', '0', '1'], ['Die kant is dieselfde.', 'The other side is the same.'], 'butterfly'),
    m(2, ['Hoeveel lyne van simmetrie het die letter H?', 'How many lines of symmetry does the letter H have?'], '2', ['1', '4', '0'], ['Regop en plat.', 'Up-and-down and across.']),
    m(3, ['Hoeveel lyne van simmetrie het ’n driehoek met 3 gelyke sye?', 'How many lines of symmetry does a triangle with 3 equal sides have?'], '3', ['1', '2', '0'], ['Een van elke hoek na die middel van die teenoorstaande kant.', 'One from each corner to the middle of the opposite side.']),
    k(3, ['Watter letter het geen lyn van simmetrie nie?', 'Which letter has no line of symmetry?'], ['F', 'F'], [['A', 'A'], ['H', 'H'], ['O', 'O']], ['F se helftes pas nie.', 'The halves of F do not match.']),
    k(3, ['’n Rooi kolletjie is 2 blokkies links van die middel-lyn. Waar is sy spieëlbeeld?', 'A red dot is 2 squares to the left of the middle line. Where is its mirror image?'], ['2 blokkies regs van die lyn', '2 squares to the right of the line'], [['2 blokkies links van die lyn', '2 squares to the left of the line'], ['4 blokkies regs van die lyn', '4 squares to the right of the line'], ['op die lyn', 'on the line']], ['Dieselfde afstand aan die ander kant.', 'The same distance on the other side.']),
    k(3, ['Jy vou papier, sny die helfte van ’n hartjie en maak oop. Wat kry jy?', 'You fold paper, cut half a heart on the fold and open it. What do you get?'], ['’n heel hartjie', 'a whole heart'], [['twee klein hartjies', 'two small hearts'], ['’n sirkel', 'a circle'], ['’n vierkant', 'a square']], ['Die vou word die lyn van simmetrie.', 'The fold becomes the line of symmetry.'], 'red-heart'),
    k(3, ['Twee van die vierkant se 4 lyne loop deur die middel. Hoe loop die ander twee?', 'Two of the square’s 4 lines go through the middle. How do the other two go?'], ['van hoek tot hoek', 'from corner to corner'], [['langs die kante', 'along the sides'], ['om die vierkant', 'around the square'], ['hulle bestaan nie', 'they do not exist']], ['Dit is die hoek-lyne.', 'These are the corner lines.']),
    k(4, ['Ayanda sê die lyn van een hoek na die teenoorstaande hoek van ’n lang reghoek is ’n lyn van simmetrie. Is sy reg?', 'Ayanda says the line from one corner to the opposite corner of a long rectangle is a line of symmetry. Is she right?'], ['Nee: die helftes pas nie op mekaar as jy vou nie', 'No: the halves do not fit on each other when you fold'], [['Ja, want albei helftes het 3 sye', 'Yes, because both halves have 3 sides'], ['Ja, want die lyn is reguit', 'Yes, because the line is straight'], ['Ja, as die lyn rooi is', 'Yes, if the line is red']], ['Net die 2 lyne deur die middel werk by ’n lang reghoek.', 'Only the 2 lines through the middle work for a long rectangle.']),
    k(4, ['’n Spieëllyn loop regop. ’n Kolletjie is 3 blokkies links van die lyn en 1 blokkie op. Waar is sy twin?', 'A mirror line goes up and down. A dot is 3 squares left of the line and 1 square up. Where is its twin?'], ['3 blokkies regs, 1 blokkie op', '3 squares right, 1 square up'], [['3 blokkies regs, 1 blokkie af', '3 squares right, 1 square down'], ['1 blokkie regs, 3 op', '1 square right, 3 up'], ['3 blokkies links, 1 op', '3 squares left, 1 up']], ['Die spieël ruil net links en regs om.', 'The mirror only swaps left and right.']),
    m(4, ['’n Vierkant en ’n reghoek (nie ’n vierkant nie) het saam hoeveel lyne van simmetrie?', 'A square and a rectangle (not a square) have how many lines of symmetry together?'], '6', ['4', '8', '2'], ['4 + 2 = 6.', '4 + 2 = 6.']),
    m(5, ['Hoeveel lyne van simmetrie het ’n plus-teken (+) van 5 ewe groot blokkies?', 'How many lines of symmetry does a plus sign (+) made of 5 equal squares have?'], '4', ['2', '1', '8'], ['Dieselfde as ’n vierkant: 2 reguit en 2 skuins.', 'The same as a square: 2 straight and 2 slanted.']),
  ],
};

// ===================================================================================== 37
const hand = (cx: number, cy: number, len: number, deg: number, w: number, fill: string) => {
  const rad = (deg * Math.PI) / 180;
  return line(cx, cy, r1(cx + len * Math.sin(rad)), r1(cy - len * Math.cos(rad)), `stroke-width="${w}" stroke-linecap="round" stroke="${fill}"`);
};
const tip = (len: number, deg: number): [number, number] => {
  const rad = (deg * Math.PI) / 180;
  return [r1(200 + len * Math.sin(rad)), r1(150 - len * Math.cos(rad))];
};
const CLOCK = (() => {
  let s = circ(200, 150, 110, '#ffffff');
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const big = i % 3 === 0;
    s += line(r1(200 + (big ? 84 : 92) * Math.sin(a)), r1(150 - (big ? 84 : 92) * Math.cos(a)), r1(200 + 102 * Math.sin(a)), r1(150 - 102 * Math.cos(a)), `stroke-width="${big ? 4 : 2}"`);
  }
  s += hand(200, 150, 55, 67.5, 8, '#333') + hand(200, 150, 85, 90, 4, '#c0392b') + circ(200, 150, 6, '#333');
  return s;
})();
const [HX, HY] = tip(55, 67.5);
const CAL = (() => {
  let s = rect(60, 25, 280, 40, '#ffb3b3');
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) s += rect(60 + c * 40, 75 + r * 44, 40, 44, r === 1 ? YEL : c >= 5 ? '#e6dcf7' : '#ffffff', 'stroke-width="1.5"');
  s += rect(60, 119, 280, 44, 'none', `stroke="${RED}" stroke-width="4"`);
  return s;
})();

const U37: Unit = {
  id: 'maths-g3-time-and-calendar',
  title: B('Tyd en kalender', 'Time and the calendar'),
  blurb: B('Lees die horlosie en tel die dae', 'Read the clock and count the days'),
  pic: 'alarm-clock',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Mathematics', topic: 'Measurement: time (calendar)' }, { grade: 3, term: 3, subject: 'Mathematics', topic: 'Measurement: time (minutes, duration)' }],
  pages: [
    {
      title: B('Die horlosie', 'The clock'),
      text: B(
        'Die kort wyser wys die ure. Die lang wyser wys die minute. 1 uur is 60 minute. ’n Halfuur is 30 minute. ’n Kwartier is 15 minute.',
        'The short hand shows the hours. The long hand shows the minutes. 1 hour is 60 minutes. Half an hour is 30 minutes. A quarter of an hour is 15 minutes.',
      ),
      diagram: {
        svg: CLOCK,
        parts: [
          { id: 'hour', x: HX, y: HY, name: B('Uurwyser', 'Hour hand'), info: B('Kort. Dit wys net ná 2.', 'Short. It points just past 2.') },
          { id: 'min', x: 235, y: 150, name: B('Minuutwyser', 'Minute hand'), info: B('Lank. Dit wys na die 3: 15 minute oor.', 'Long. It points to the 3: 15 minutes past.') },
          { id: 'three', x: 298, y: 150, name: B('Die 3', 'The 3'), info: B('Van 12 tot 3 is 15 minute: ’n kwartier.', 'From 12 to 3 is 15 minutes: a quarter of an hour.') },
          { id: 'twelve', x: 200, y: 52, name: B('Die 12', 'The 12'), info: B('Minuutwyser op 12 beteken presies die uur.', 'Minute hand on 12 means exactly the hour.') },
        ],
      },
      fun: B('Die horlosie wys 2:15: kwart oor twee.', 'The clock shows 2:15: quarter past two.'),
    },
    {
      title: B('Kwart oor, kwart voor', 'Quarter past, quarter to'),
      text: B(
        '2:15 is kwart oor twee. 4:45 is kwart voor vyf. 3:30 is halfvier. Digitale horlosie: eers die ure, dan die minute.',
        '2:15 is quarter past two. 4:45 is quarter to five. 3:30 is half past three. A digital clock shows the hours first, then the minutes.',
      ),
      pic: 'watch',
    },
    {
      title: B('Die kalender', 'The calendar'),
      text: B(
        'Een week het 7 dae. Een ry op die kalender is een week. 3 weke is 21 dae. ’n Jaar het 12 maande.',
        'One week has 7 days. One row on the calendar is one week. 3 weeks is 21 days. A year has 12 months.',
      ),
      diagram: {
        svg: CAL,
        parts: [
          { id: 'month', x: 200, y: 45, name: B('Maand', 'Month'), info: B('Die naam van die maand staan bo.', 'The name of the month is at the top.') },
          { id: 'week', x: 100, y: 141, name: B('Een week', 'One week'), info: B('Een ry: 7 dae.', 'One row: 7 days.') },
          { id: 'weekend', x: 300, y: 250, name: B('Naweek', 'Weekend'), info: B('Saterdag en Sondag.', 'Saturday and Sunday.') },
          { id: 'day', x: 80, y: 97, name: B('Een dag', 'One day'), info: B('Elke blokkie is een dag.', 'Each box is one day.') },
        ],
      },
    },
    {
      title: B('Hoe lank?', 'How long?'),
      text: B(
        'Hoe lank dit duur: tel aan. ’n Fliek begin 2:15 en eindig 3:45. Van 2:15 tot 3:15 is 1 uur. Nog 30 minute tot 3:45. Altesaam 1 uur 30 minute.',
        'How long it lasts: count on. A film starts at 2:15 and ends at 3:45. From 2:15 to 3:15 is 1 hour. 30 more minutes to 3:45. In all 1 hour 30 minutes.',
      ),
      pic: 'timer-clock',
    },
  ],
  asks: [
    m(1, ['Hoeveel minute is in een uur?', 'How many minutes are in one hour?'], '60', ['30', '100', '12'], ['1 uur is 60 minute.', '1 hour is 60 minutes.'], 'alarm-clock'),
    m(1, ['Hoeveel dae is in een week?', 'How many days are in one week?'], '7', ['5', '6', '10'], ['’n Week het 7 dae.', 'A week has 7 days.'], 'calendar'),
    m(1, ['’n Halfuur is hoeveel minute?', 'Half an hour is how many minutes?'], '30', ['50', '15', '12'], ['60 ÷ 2 = 30.', '60 ÷ 2 = 30.']),
    k(1, ['Die kort wyser op ’n horlosie wys die …', 'The short hand on a clock shows the …'], ['ure', 'hours'], [['minute', 'minutes'], ['dae', 'days'], ['maande', 'months']], ['Die kort wyser is die uurwyser.', 'The short hand is the hour hand.']),
    m(2, ['Hoeveel minute is ’n kwartier?', 'How many minutes are in a quarter of an hour?'], '15', ['25', '10', '45'], ['60 ÷ 4 = 15.', '60 ÷ 4 = 15.']),
    m(2, ['Hoeveel dae is 2 weke?', 'How many days are 2 weeks?'], '14', ['12', '9', '27'], ['7 + 7 = 14.', '7 + 7 = 14.'], 'calendar'),
    m(2, ['Die minuutwyser wys na die 6. Hoeveel minute oor die uur?', 'The minute hand points to the 6. How many minutes past the hour?'], '30', ['6', '60', '15'], ['6 × 5 = 30.', '6 × 5 = 30.']),
    m(2, ['Die uurwyser wys na 5 en die minuutwyser na 12. Hoe laat is dit?', 'The hour hand points to 5 and the minute hand to 12. What time is it?'], '5:00', ['12:05', '5:12', '12:25'], ['Die lang wyser op 12 is presies die uur.', 'The long hand on 12 is exactly the hour.']),
    k(2, ['Watter dag kom ná Woensdag?', 'Which day comes after Wednesday?'], ['Donderdag', 'Thursday'], [['Dinsdag', 'Tuesday'], ['Vrydag', 'Friday'], ['Saterdag', 'Saturday']], ['Maandag, Dinsdag, Woensdag, Donderdag.', 'Monday, Tuesday, Wednesday, Thursday.']),
    k(3, ['Die horlosie wys 2:15. Ons sê …', 'The clock shows 2:15. We say …'], ['kwart oor twee', 'quarter past two'], [['kwart voor twee', 'quarter to two'], ['kwart oor drie', 'quarter past three'], ['twee uur', 'two o’clock']], ['Die minuutwyser is 15 minute verby die uur.', 'The minute hand is 15 minutes past the hour.']),
    m(3, ['Hoeveel dae is 3 weke?', 'How many days are 3 weeks?'], '21', ['24', '14', '30'], ['7 + 7 + 7 = 21.', '7 + 7 + 7 = 21.']),
    k(3, ['4:45 sê ons ook …', 'We also say 4:45 as …'], ['kwart voor vyf', 'quarter to five'], [['kwart oor vier', 'quarter past four'], ['kwart voor vier', 'quarter to four'], ['kwart oor vyf', 'quarter past five']], ['Nog 15 minute tot 5 uur.', '15 more minutes to 5 o’clock.']),
    m(3, ['Die minuutwyser beweeg van 12 na 3. Hoeveel minute het verbygegaan?', 'The minute hand moves from 12 to 3. How many minutes have passed?'], '15', ['3', '30', '45'], ['Elke getal is 5 minute: 3 × 5 = 15.', 'Each number is 5 minutes: 3 × 5 = 15.']),
    k(3, ['Vandag is Maandag die 5de. Watter datum is volgende Maandag?', 'Today is Monday the 5th. What date is next Monday?'], ['die 12de', 'the 12th'], [['die 6de', 'the 6th'], ['die 10de', 'the 10th'], ['die 15de', 'the 15th']], ['5 + 7 = 12.', '5 + 7 = 12.']),
    k(4, ['’n Fliek begin 2:15 en eindig 3:45. Hoe lank is dit?', 'A film starts at 2:15 and ends at 3:45. How long is it?'], ['1 uur 30 minute', '1 hour 30 minutes'], [['1 uur', '1 hour'], ['2 uur', '2 hours'], ['1 uur 45 minute', '1 hour 45 minutes']], ['2:15 tot 3:15 is 1 uur en 30 minute tot 3:45.', '2:15 to 3:15 is 1 hour and 30 minutes to 3:45.'], 'timer-clock'),
    k(4, ['Skool begin 7:45 en die eerste pouse is 10:15. Hoe lank is dit?', 'School starts at 7:45 and the first break is at 10:15. How long is that?'], ['2 uur 30 minute', '2 hours 30 minutes'], [['3 uur 30 minute', '3 hours 30 minutes'], ['2 uur 15 minute', '2 hours 15 minutes'], ['2 uur', '2 hours']], ['7:45 tot 10:15: 2 uur en 30 minute.', '7:45 to 10:15: 2 hours and 30 minutes.']),
    k(4, ['Dis kwart voor ses. Hoe laat is dit oor ’n halfuur?', 'It is quarter to six. What time is it in half an hour?'], ['6:15', '6:15'], [['6:30', '6:30'], ['5:15', '5:15'], ['6:00', '6:00']], ['5:45 + 30 minute = 6:15.', '5:45 + 30 minutes = 6:15.']),
    k(5, ['’n Fliek begin kwart oor vier en duur 2 uur 30 minute. Wanneer eindig dit?', 'A film starts at quarter past four and lasts 2 hours 30 minutes. When does it end?'], ['6:45', '6:45'], [['6:15', '6:15'], ['7:45', '7:45'], ['6:30', '6:30']], ['4:15 + 2 uur = 6:15, + 30 minute = 6:45.', '4:15 + 2 hours = 6:15, + 30 minutes = 6:45.'], 'timer-clock'),
  ],
};

// ===================================================================================== 38
const RULER = (() => {
  let s = rect(20, 200, 360, 50, YEL);
  for (let i = 0; i <= 12; i++) s += line(30 + i * 28, 200, 30 + i * 28, 222, 'stroke-width="2"');
  for (let i = 0; i < 12; i++) s += line(44 + i * 28, 200, 44 + i * 28, 212, 'stroke-width="1.5"');
  s += rect(30, 140, 196, 30, '#ffd24d') + poly('226,140 254,155 226,170', '#f2d2a9') + poly('243,150 254,155 243,160', '#555');
  s += line(30, 140, 30, 200, 'stroke-dasharray="4 3" stroke-width="1.5"') + line(254, 155, 254, 200, 'stroke-dasharray="4 3" stroke-width="1.5"');
  return s;
})();
const JUG = (() => {
  let s = poly('120,40 280,40 260,260 140,260', '#eef6ff');
  s += poly('131,160 269,160 260,260 140,260', '#8fc7f5');
  [60, 110, 160, 210].forEach((y) => {
    const lx = r1(140 - (20 * (260 - y)) / 220);
    s += line(lx, y, lx + 28, y, 'stroke-width="2.5"');
  });
  s += poly('310,180 370,180 360,250 320,250', BLUE) + ell(340, 180, 30, 6, '#e6f2ff');
  return s;
})();

const U38: Unit = {
  id: 'maths-g3-measure-cm-g-ml',
  title: B('Meet: cm, g en ml', 'Measuring: cm, g and ml'),
  blurb: B('Liniaal, skaal en maatbeker', 'Ruler, scale and measuring jug'),
  pic: 'straight-ruler',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 2, subject: 'Mathematics', topic: 'Measurement: length (cm), mass (g), capacity (ml)' }],
  pages: [
    {
      title: B('Lengte in sentimeter', 'Length in centimetres'),
      text: B(
        'Ons meet lengte met ’n liniaal in sentimeter (cm). Begin by 0. Hierdie potlood begin by 0 en eindig by 8: dit is 8 cm lank.',
        'We measure length with a ruler in centimetres (cm). Start at 0. This pencil starts at 0 and ends at 8: it is 8 cm long.',
      ),
      diagram: {
        svg: RULER,
        parts: [
          { id: 'zero', x: 30, y: 211, name: B('Nul', 'Zero'), info: B('Begin hier. Die voorwerp se einde moet by 0 wees.', 'Start here. The end of the object must be at 0.') },
          { id: 'eight', x: 254, y: 211, name: B('8 cm', '8 cm'), info: B('Die punt van die potlood is by 8: die potlood is 8 cm.', 'The tip of the pencil is at 8: the pencil is 8 cm.') },
          { id: 'cm', x: 72, y: 211, name: B('Een sentimeter', 'One centimetre'), info: B('Die spasie tussen twee strepe is 1 cm.', 'The space between two marks is 1 cm.') },
          { id: 'pencil', x: 130, y: 155, name: B('Potlood', 'Pencil'), info: B('Dit is 8 cm lank.', 'It is 8 cm long.') },
        ],
      },
      fun: B('Begin altyd by die nul.', 'Always start at the zero.'),
    },
    {
      title: B('Massa in gram en kilogram', 'Mass in grams and kilograms'),
      text: B(
        'Ons weeg met ’n skaal. 1 kilogram (kg) is 1 000 gram (g). ’n Pak sout van 500 g is ligter as ’n pak meel van 1 kg.',
        'We weigh with a scale. 1 kilogram (kg) is 1 000 grams (g). A packet of salt of 500 g is lighter than a packet of flour of 1 kg.',
      ),
      pic: 'balance-scale',
    },
    {
      title: B('Inhoud in milliliter', 'Capacity in millilitres'),
      text: B(
        'Vloeistof meet ons in liter en milliliter (ml). 1 liter is 1 000 ml. ’n Koppie hou 250 ml en ’n teelepel 5 ml. 4 koppies vul 1 liter.',
        'We measure liquids in litres and millilitres (ml). 1 litre is 1 000 ml. A cup holds 250 ml and a teaspoon 5 ml. 4 cups fill 1 litre.',
      ),
      diagram: {
        svg: JUG,
        parts: [
          { id: 'top', x: 150, y: 60, name: B('1 000 ml', '1 000 ml'), info: B('Die jug hou 1 liter: 1 000 ml.', 'The jug holds 1 litre: 1 000 ml.') },
          { id: 'half', x: 200, y: 160, name: B('500 ml', '500 ml'), info: B('Die water staan by 500 ml: halfpad.', 'The water stands at 500 ml: halfway.') },
          { id: 'quarter', x: 150, y: 210, name: B('250 ml', '250 ml'), info: B('250 ml is een kwart van ’n liter.', '250 ml is one quarter of a litre.') },
          { id: 'cup', x: 340, y: 215, name: B('Koppie', 'Cup'), info: B('Een koppie is 250 ml.', 'One cup is 250 ml.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['’n Liniaal meet …', 'A ruler measures …'], ['lengte', 'length'], [['massa', 'mass'], ['tyd', 'time'], ['inhoud', 'capacity']], ['Ons meet lengte in cm.', 'We measure length in cm.'], 'straight-ruler'),
    k(1, ['Waarmee meet ons massa?', 'What do we use to measure mass?'], ['’n skaal', 'a scale'], [['’n liniaal', 'a ruler'], ['’n maatbeker', 'a measuring jug'], ['’n horlosie', 'a clock']], ['’n Skaal weeg.', 'A scale weighs.'], 'balance-scale'),
    k(1, ['Watter eenheid meet hoe lank iets is?', 'Which unit measures how long something is?'], ['sentimeter', 'centimetre'], [['gram', 'gram'], ['milliliter', 'millilitre'], ['kilogram', 'kilogram']], ['cm is vir lengte.', 'cm is for length.']),
    k(1, ['Ons meet vrugtesap in …', 'We measure juice in …'], ['milliliter', 'millilitres'], [['sentimeter', 'centimetres'], ['gram', 'grams'], ['ure', 'hours']], ['Vloeistof se inhoud is in ml of liter.', 'The capacity of liquids is in ml or litres.'], 'glass-of-milk'),
    m(2, ['Hoeveel ml hou ’n koppie?', 'How many ml does a cup hold?'], '250', ['100', '500', '1 000'], ['’n Koppie is 250 ml.', 'A cup is 250 ml.'], 'teacup-without-handle'),
    k(2, ['Hoeveel gram is 1 kilogram?', 'How many grams is 1 kilogram?'], ['1 000 g', '1 000 g'], [['100 g', '100 g'], ['10 g', '10 g'], ['500 g', '500 g']], ['1 kg = 1 000 g.', '1 kg = 1 000 g.']),
    k(2, ['Watter is swaarder: ’n pak sout van 500 g of ’n pak meel van 1 kg?', 'Which is heavier: a packet of salt of 500 g or a packet of flour of 1 kg?'], ['die meel', 'the flour'], [['die sout', 'the salt'], ['hulle weeg ewe veel', 'they weigh the same'], ['dit hang van die pak af', 'it depends on the packet']], ['1 kg is 1 000 g en dit is meer as 500 g.', '1 kg is 1 000 g and that is more than 500 g.'], 'balance-scale'),
    m(2, ['’n Teelepel hou ongeveer hoeveel ml?', 'A teaspoon holds about how many ml?'], '5 ml', ['50 ml', '250 ml', '1 ml'], ['’n Teelepel is 5 ml.', 'A teaspoon is 5 ml.']),
    m(2, ['’n Potlood begin by 0 en eindig by 12 op die liniaal. Hoe lank is dit?', 'A pencil starts at 0 and ends at 12 on the ruler. How long is it?'], '12 cm', ['0 cm', '120 cm', '1 cm'], ['Die punt wys die lengte as dit by 0 begin.', 'The tip shows the length when it starts at 0.'], 'straight-ruler'),
    m(3, ['Hoeveel koppies van 250 ml vul 1 liter?', 'How many cups of 250 ml fill 1 litre?'], '4', ['2', '10', '5'], ['4 × 250 ml = 1 000 ml.', '4 × 250 ml = 1 000 ml.']),
    m(3, ['’n Potlood se punt is by 9 cm en sy begin is by 3 cm. Hoe lank is dit?', 'A pencil’s tip is at 9 cm and its start at 3 cm. How long is it?'], '6 cm', ['12 cm', '9 cm', '3 cm'], ['9 − 3 = 6.', '9 − 3 = 6.'], 'straight-ruler'),
    m(3, ['Die water in ’n 1 000 ml-jug staan halfpad. Hoeveel ml?', 'The water in a 1 000 ml jug is halfway. How many ml?'], '500 ml', ['50 ml', '100 ml', '250 ml'], ['Die helfte van 1 000 is 500.', 'Half of 1 000 is 500.']),
    m(3, ['Watter is die meeste: 340 ml, 500 ml, 750 ml of 250 ml?', 'Which is the most: 340 ml, 500 ml, 750 ml or 250 ml?'], '750 ml', ['340 ml', '500 ml', '250 ml'], ['750 is die grootste getal.', '750 is the biggest number.']),
    m(3, ['Ma het 500 g maalvleis nodig. Elke pak is 250 g. Hoeveel pakke?', 'Mom needs 500 g of mince. Each pack is 250 g. How many packs?'], '2', ['1', '4', '5'], ['250 g + 250 g = 500 g.', '250 g + 250 g = 500 g.']),
    m(4, ['’n 1 liter-bottel word in glase van 200 ml uitgegiet. Hoeveel glase is vol?', 'A 1 litre bottle is poured into glasses of 200 ml. How many glasses are filled?'], '5', ['4', '2', '10'], ['5 × 200 ml = 1 000 ml.', '5 × 200 ml = 1 000 ml.']),
    k(4, ['Watter is swaarder: 3 pakke suiker van 250 g of ’n sak van 1 kg?', 'Which is heavier: 3 packets of sugar of 250 g or a 1 kg bag?'], ['die sak van 1 kg', 'the 1 kg bag'], [['die 3 pakke', 'the 3 packets'], ['hulle is ewe swaar', 'they are equally heavy'], ['die pakke is 1 000 g', 'the packets are 1 000 g']], ['3 × 250 g = 750 g en 1 kg = 1 000 g.', '3 × 250 g = 750 g and 1 kg = 1 000 g.']),
    m(4, ['’n Slang lê van 4 cm tot 15 cm op die liniaal. Hoe lank is hy?', 'A snake lies from 4 cm to 15 cm on the ruler. How long is it?'], '11 cm', ['19 cm', '15 cm', '10 cm'], ['15 − 4 = 11.', '15 − 4 = 11.']),
    m(5, ['’n 1 liter-bottel: Thabo drink 2 koppies van 250 ml en Ayesha drink 200 ml. Hoeveel is oor?', 'A 1 litre bottle: Thabo drinks 2 cups of 250 ml and Ayesha drinks 200 ml. How much is left?'], '300 ml', ['700 ml', '500 ml', '100 ml'], ['2 × 250 + 200 = 700 ml gedrink; 1 000 − 700 = 300.', '2 × 250 + 200 = 700 ml drunk; 1 000 − 700 = 300.']),
  ],
};

// ===================================================================================== 39
const GRID = (x: number, y: number, cols: number, rows: number, cell: number, fill: string) => {
  let s = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += rect(x + c * cell, y + r * cell, cell, cell, fill, 'stroke-width="1.5"');
  return s;
};
const TILES = GRID(100, 60, 4, 3, 50, BLUE) + `<rect x="100" y="60" width="200" height="150" fill="none" stroke="${RED}" stroke-width="6"/>`;
const TWO = GRID(100, 40, 6, 1, 30, GRN) + GRID(155, 120, 3, 2, 30, ORG);

const U39: Unit = {
  id: 'maths-g3-perimeter-and-area',
  title: B('Omtrek en area', 'Perimeter and area'),
  blurb: B('Die rand rondom en die tegels binne-in', 'The edge around and the tiles inside'),
  pic: 'brick',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 4, subject: 'Mathematics', topic: 'Measurement: perimeter and area (informal)' }],
  pages: [
    {
      title: B('Omtrek', 'Perimeter'),
      text: B(
        'Die omtrek is die afstand rondom ’n vorm. Loop rondom die tuin. Tel die sye: 4 + 3 + 4 + 3 = 14.',
        'The perimeter is the distance around a shape. Walk around the garden. Count the sides: 4 + 3 + 4 + 3 = 14.',
      ),
      diagram: {
        svg: TILES,
        parts: [
          { id: 'top', x: 200, y: 60, name: B('Bokant: 4 eenhede', 'Top: 4 units'), info: B('Die rand bo is 4 eenhede lank.', 'The top edge is 4 units long.') },
          { id: 'side', x: 300, y: 135, name: B('Sy: 3 eenhede', 'Side: 3 units'), info: B('Die rand aan die kant is 3 eenhede lank.', 'The side edge is 3 units long.') },
          { id: 'tile', x: 125, y: 85, name: B('Een tegel', 'One tile'), info: B('Een vierkant van die vloer.', 'One square of the floor.') },
          { id: 'inside', x: 200, y: 135, name: B('Binne-in', 'Inside'), info: B('Die tegels binne-in is die area.', 'The tiles inside are the area.') },
        ],
      },
      fun: B('’n Heining loop om die omtrek.', 'A fence goes around the perimeter.'),
    },
    {
      title: B('Area', 'Area'),
      text: B(
        'Die area is hoeveel vierkante tegels die vorm bedek. 4 tegels lank en 3 breed: 3 rye van 4. Dit is 12 tegels.',
        'The area is how many square tiles cover the shape. 4 tiles long and 3 wide: 3 rows of 4. That is 12 tiles.',
      ),
      pic: 'brick',
    },
    {
      title: B('Dieselfde area, ander rand', 'Same area, different edge'),
      text: B(
        'Albei vorms bedek 6 tegels. Die lang streep het ’n omtrek van 14. Die blok van 2 by 3 het ’n omtrek van 10. Dieselfde area, ander omtrek.',
        'Both shapes cover 6 tiles. The long strip has a perimeter of 14. The 2 by 3 block has a perimeter of 10. Same area, different perimeter.',
      ),
      diagram: {
        svg: TWO,
        parts: [
          { id: 'strip', x: 190, y: 55, name: B('Streep', 'Strip'), info: B('6 tegels in ’n ry. Omtrek 14.', '6 tiles in a row. Perimeter 14.') },
          { id: 'block', x: 200, y: 150, name: B('Blok', 'Block'), info: B('2 by 3 = 6 tegels. Omtrek 10.', '2 by 3 = 6 tiles. Perimeter 10.') },
          { id: 'edge', x: 155, y: 150, name: B('Rand van die blok', 'Edge of the block'), info: B('Die rand is korter as dié van die streep.', 'The edge is shorter than the strip’s.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Die afstand rondom ’n vorm is die …', 'The distance around a shape is the …'], ['omtrek', 'perimeter'], [['area', 'area'], ['hoek', 'corner'], ['massa', 'mass']], ['Omtrek is die rand rondom.', 'Perimeter is the edge around.']),
    k(1, ['Die tegels wat ’n vorm bedek, wys die …', 'The tiles that cover a shape show the …'], ['area', 'area'], [['omtrek', 'perimeter'], ['hoek', 'corner'], ['gewig', 'weight']], ['Area is die oppervlak.', 'Area is the surface covered.'], 'brick'),
    k(1, ['’n Heining loop rondom ’n tuin. Wat wys die heining?', 'A fence goes around a garden. What does the fence show?'], ['die omtrek', 'the perimeter'], [['die area', 'the area'], ['die massa', 'the mass'], ['die tyd', 'the time']], ['Die heining is die rand rondom.', 'The fence is the edge around.'], 'house-with-garden'),
    k(1, ['Jy wil ’n vloer met tegels bedek. Waarvan moet jy weet?', 'You want to cover a floor with tiles. What do you need to know?'], ['die area', 'the area'], [['die omtrek', 'the perimeter'], ['die kleur', 'the colour'], ['die tyd', 'the time']], ['Die tegels bedek die vloer.', 'The tiles cover the floor.']),
    m(2, ['’n Reghoek is 4 tegels lank en 2 breed. Hoeveel tegels bedek dit?', 'A rectangle is 4 tiles long and 2 wide. How many tiles cover it?'], '8', ['6', '16', '2'], ['2 rye van 4 is 8.', '2 rows of 4 is 8.'], 'brick'),
    m(2, ['Hoeveel tegels bedek ’n vierkant van 3 by 3?', 'How many tiles cover a square of 3 by 3?'], '9', ['6', '12', '33'], ['3 rye van 3 is 9.', '3 rows of 3 is 9.']),
    m(2, ['Wat is die omtrek van ’n vierkant met sye van 3 eenhede?', 'What is the perimeter of a square with sides of 3 units?'], '12', ['9', '6', '3'], ['3 + 3 + 3 + 3 = 12.', '3 + 3 + 3 + 3 = 12.']),
    m(2, ['’n Streep van 5 tegels in ’n ry. Wat is die area?', 'A strip of 5 tiles in a row. What is the area?'], '5', ['10', '12', '6'], ['Een tegel per vierkant: 5.', 'One tile per square: 5.']),
    m(2, ['’n Reghoek is 4 lank en 2 breed. Wat is die omtrek?', 'A rectangle is 4 long and 2 wide. What is the perimeter?'], '12', ['8', '6', '10'], ['4 + 2 + 4 + 2 = 12.', '4 + 2 + 4 + 2 = 12.']),
    m(3, ['Die tuin se sye is 5, 3, 5 en 3 treë. Hoeveel treë rondom?', 'The garden’s sides are 5, 3, 5 and 3 steps. How many steps around?'], '16', ['8', '15', '11'], ['5 + 3 + 5 + 3 = 16.', '5 + 3 + 5 + 3 = 16.'], 'house-with-garden'),
    m(3, ['3 rye met 6 tegels in elke ry. Hoeveel tegels?', '3 rows with 6 tiles in each row. How many tiles?'], '18', ['9', '15', '24'], ['3 × 6 = 18.', '3 × 6 = 18.'], 'brick'),
    k(3, ['Jy wil lint rondom ’n foto sit. Watter meet jy?', 'You want to put ribbon around the edge of a photo. Which do you measure?'], ['die omtrek', 'the perimeter'], [['die area', 'the area'], ['die massa', 'the mass'], ['die inhoud', 'the capacity']], ['Lint loop rondom die rand.', 'Ribbon goes around the edge.']),
    m(3, ['’n Driehoek het sye van 3, 4 en 5. Wat is die omtrek?', 'A triangle has sides of 3, 4 and 5. What is the perimeter?'], '12', ['60', '17', '7'], ['3 + 4 + 5 = 12.', '3 + 4 + 5 = 12.']),
    k(3, ['Twee vorms bedek ewe veel tegels. Hulle het dieselfde …', 'Two shapes cover the same number of tiles. They have the same …'], ['area', 'area'], [['omtrek', 'perimeter'], ['aantal sye', 'number of sides'], ['aantal hoeke', 'number of corners']], ['Ewe veel tegels is ewe groot area.', 'The same number of tiles is the same area.']),
    k(4, ['’n Streep van 1 by 6 en ’n blok van 2 by 3 bedek albei 6 tegels. Watter een het die langer omtrek?', 'A strip of 1 by 6 and a block of 2 by 3 both cover 6 tiles. Which has the longer perimeter?'], ['die streep', 'the strip'], [['die blok', 'the block'], ['hulle is dieselfde', 'they are the same'], ['dit kan nie gesê word nie', 'it cannot be told']], ['Streep: 14. Blok: 10.', 'Strip: 14. Block: 10.']),
    m(4, ['’n Tuin is 6 m by 4 m. Hoeveel meter heining rondom?', 'A garden is 6 m by 4 m. How many metres of fence go around it?'], '20 m', ['24 m', '10 m', '14 m'], ['6 + 4 + 6 + 4 = 20.', '6 + 4 + 6 + 4 = 20.'], 'house-with-garden'),
    m(4, ['Thandi bedek ’n reghoek van 5 by 4 met tegels. Sy het 15 tegels. Hoeveel meer het sy nodig?', 'Thandi covers a rectangle of 5 by 4 with tiles. She has 15 tiles. How many more does she need?'], '5', ['4', '20', '15'], ['5 × 4 = 20 en 20 − 15 = 5.', '5 × 4 = 20 and 20 − 15 = 5.'], 'brick'),
    m(5, ['’n Vierkant het ’n omtrek van 20 eenhede. Hoe lank is elke sy?', 'A square has a perimeter of 20 units. How long is each side?'], '5', ['4', '10', '20'], ['4 gelyke sye: 20 ÷ 4 = 5.', '4 equal sides: 20 ÷ 4 = 5.']),
  ],
};

// ===================================================================================== 40
const tally = (x: number, y: number, n: number) => {
  let s = '';
  const groups = Math.floor(n / 5);
  const rest = n % 5;
  let cx = x;
  for (let g = 0; g < groups; g++) {
    for (let i = 0; i < 4; i++) s += line(cx + i * 15, y, cx + i * 15, y + 50, 'stroke-width="3"');
    s += line(cx - 8, y + 42, cx + 53, y + 8, 'stroke-width="3"');
    cx += 90;
  }
  for (let i = 0; i < rest; i++) s += line(cx + i * 15, y, cx + i * 15, y + 50, 'stroke-width="3"');
  return s;
};
const TALLY = tally(60, 50, 13) + tally(60, 160, 7);
const GRAPH = (() => {
  let s = '';
  for (let i = 0; i <= 8; i++) s += line(50, 260 - i * 25, 360, 260 - i * 25, 'stroke="#bbb" stroke-width="1"');
  const bars: Array<[number, number, string]> = [[70, 7, '#8fc7f5'], [140, 5, '#f5c36b'], [210, 3, '#a8dba0'], [280, 2, '#f5a3a3']];
  bars.forEach(([x, h, f]) => (s += rect(x, 260 - h * 25, 50, h * 25, f)));
  s += line(50, 55, 50, 260) + line(50, 260, 360, 260);
  return s;
})();

const U40: Unit = {
  id: 'maths-g3-tables-and-bar-graphs',
  title: B('Tellings, tabelle en staafgrafieke', 'Tally, tables and bar graphs'),
  blurb: B('Tel, teken en lees ’n grafiek', 'Count, draw and read a graph'),
  pic: 'bar-chart',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'Mathematics', topic: 'Data Handling: tally tables and bar graphs' }],
  pages: [
    {
      title: B('Telstreepies', 'Tally marks'),
      text: B(
        'Ons tel met streepies. 4 streepies en een dwarsstreep is ’n groep van 5. Twee groepe en 3 streepies is 10 + 3 = 13.',
        'We count with tally marks. 4 lines and one line across make a group of 5. Two groups and 3 lines is 10 + 3 = 13.',
      ),
      diagram: {
        svg: TALLY,
        parts: [
          { id: 'five', x: 85, y: 75, name: B('Groep van 5', 'Group of 5'), info: B('4 streepies met een dwars: 5.', '4 lines with one across: 5.') },
          { id: 'loose', x: 250, y: 75, name: B('Los streepies', 'Loose lines'), info: B('3 los streepies: 3 meer.', '3 loose lines: 3 more.') },
          { id: 'row2', x: 85, y: 185, name: B('Tweede ry', 'Second row'), info: B('1 groep en 2 streepies is 7.', '1 group and 2 lines is 7.') },
        ],
      },
      fun: B('Tel in vyf: 5, 10, 15.', 'Count in fives: 5, 10, 15.'),
    },
    {
      title: B('Staafgrafiek', 'Bar graph'),
      text: B(
        'In ’n staafgrafiek wys hoë staafies ’n groot getal. Hier: 7 honde, 5 katte, 3 visse, 2 voëls. Die hoogste staaf is die gewildste.',
        'In a bar graph tall bars show a big number. Here: 7 dogs, 5 cats, 3 fish, 2 birds. The tallest bar is the most popular.',
      ),
      diagram: {
        svg: GRAPH,
        parts: [
          { id: 'dogs', x: 95, y: 100, name: B('Honde: 7', 'Dogs: 7'), info: B('Die hoogste staaf: die meeste.', 'The tallest bar: the most.') },
          { id: 'cats', x: 165, y: 150, name: B('Katte: 5', 'Cats: 5'), info: B('5 kinders het katte.', '5 children have cats.') },
          { id: 'birds', x: 305, y: 225, name: B('Voëls: 2', 'Birds: 2'), info: B('Die kortste staaf: die minste.', 'The shortest bar: the fewest.') },
          { id: 'axis', x: 50, y: 150, name: B('Getalle-lyn', 'Number line'), info: B('Die lyn aan die kant wys hoeveel.', 'The line at the side shows how many.') },
        ],
      },
    },
    {
      title: B('Vrae oor ’n grafiek', 'Questions about a graph'),
      text: B(
        'Meeste, minste, hoeveel meer? Honde 7, katte 5: 7 − 5 = 2 meer. Altesaam: 7 + 5 + 3 + 2 = 17 troeteldiere.',
        'Most, least, how many more? Dogs 7, cats 5: 7 − 5 = 2 more. Altogether: 7 + 5 + 3 + 2 = 17 pets.',
      ),
      pic: 'dog-face',
      fun: B('Elke prentjie wys een kind.', 'Each picture shows one child.'),
    },
  ],
  asks: [
    k(1, ['Hoe wys ons 5 met telstreepies?', 'How do we show 5 with tally marks?'], ['4 streepies met een dwars', '4 lines with one across'], [['5 kolletjies', '5 dots'], ['3 streepies', '3 lines'], ['’n sirkel', 'a circle']], ['Die dwarsstreep maak ’n groep van 5.', 'The line across makes a group of 5.']),
    k(1, ['’n Staafgrafiek gebruik … om getalle te wys.', 'A bar graph uses … to show numbers.'], ['staafies', 'bars'], [['sirkels', 'circles'], ['letters', 'letters'], ['driehoeke', 'triangles']], ['Elke staaf wys ’n getal.', 'Each bar shows a number.'], 'bar-chart'),
    m(1, ['’n Groep van 5 en 2 streepies. Hoeveel is dit?', 'A group of 5 and 2 more lines. How many is that?'], '7', ['5', '2', '52'], ['5 + 2 = 7.', '5 + 2 = 7.']),
    m(1, ['In ’n prentgrafiek is elke prentjie 1 kind. 4 prentjies is hoeveel kinders?', 'In a pictogram each picture is 1 child. 4 pictures is how many children?'], '4', ['1', '5', '44'], ['Een prentjie per kind.', 'One picture per child.'], 'cat-face'),
    m(2, ['2 groepe van 5 en 3 streepies. Hoeveel is dit?', '2 groups of 5 and 3 lines. How many is that?'], '13', ['23', '8', '15'], ['10 + 3 = 13.', '10 + 3 = 13.']),
    k(2, ['Honde 7, katte 5, visse 3, voëls 2. Watter troeteldier is die gewildste?', 'Dogs 7, cats 5, fish 3, birds 2. Which pet is the most popular?'], ['honde', 'dogs'], [['katte', 'cats'], ['visse', 'fish'], ['voëls', 'birds']], ['7 is die grootste getal.', '7 is the biggest number.'], 'dog-face'),
    k(2, ['Honde 7, katte 5, visse 3, voëls 2. Watter het die minste?', 'Dogs 7, cats 5, fish 3, birds 2. Which has the fewest?'], ['voëls', 'birds'], [['honde', 'dogs'], ['katte', 'cats'], ['visse', 'fish']], ['2 is die kleinste getal.', '2 is the smallest number.'], 'bird'),
    m(2, ['Honde 7, katte 5, visse 3, voëls 2. Hoeveel kinders het katte?', 'Dogs 7, cats 5, fish 3, birds 2. How many children have cats?'], '5', ['7', '3', '2'], ['Die kat se staaf is 5 hoog.', 'The cat bar is 5 high.'], 'cat-face'),
    k(2, ['Blou kry 5 stemme en groen 3. Watter staaf is hoër?', 'Blue gets 5 votes and green 3. Which bar is taller?'], ['blou', 'blue'], [['groen', 'green'], ['ewe hoog', 'the same height'], ['nie een nie', 'neither']], ['5 is meer as 3.', '5 is more than 3.']),
    m(3, ['Honde 7, katte 5. Hoeveel meer honde as katte?', 'Dogs 7, cats 5. How many more dogs than cats?'], '2', ['12', '3', '5'], ['7 − 5 = 2.', '7 − 5 = 2.']),
    m(3, ['Honde 7, katte 5, visse 3, voëls 2. Hoeveel troeteldiere altesaam?', 'Dogs 7, cats 5, fish 3, birds 2. How many pets altogether?'], '17', ['16', '7', '12'], ['7 + 5 + 3 + 2 = 17.', '7 + 5 + 3 + 2 = 17.']),
    m(3, ['Honde 7, voëls 2. Hoeveel meer honde as voëls?', 'Dogs 7, birds 2. How many more dogs than birds?'], '5', ['9', '2', '7'], ['7 − 2 = 5.', '7 − 2 = 5.']),
    k(3, ['Rooi 8, blou 6, groen 4, geel 6. Watter twee kleure het ewe veel?', 'Red 8, blue 6, green 4, yellow 6. Which two colours have the same number?'], ['blou en geel', 'blue and yellow'], [['rooi en blou', 'red and blue'], ['groen en geel', 'green and yellow'], ['rooi en groen', 'red and green']], ['Albei het 6.', 'Both have 6.']),
    k(3, ['Rooi 8, blou 6, groen 4, geel 6. Watter staaf is die kortste?', 'Red 8, blue 6, green 4, yellow 6. Which bar is the shortest?'], ['groen', 'green'], [['rooi', 'red'], ['blou', 'blue'], ['geel', 'yellow']], ['4 is die kleinste.', '4 is the smallest.']),
    m(4, ['Rooi 8, blou 6, groen 4, geel 6. Hoeveel kinders het gestem?', 'Red 8, blue 6, green 4, yellow 6. How many children voted?'], '24', ['18', '28', '14'], ['8 + 6 + 4 + 6 = 24.', '8 + 6 + 4 + 6 = 24.']),
    k(4, ['Rooi 8, groen 4, geel 6. Wie het meer: rooi of groen en geel saam?', 'Red 8, green 4, yellow 6. Which has more: red, or green and yellow together?'], ['groen en geel saam het 2 meer', 'green and yellow together have 2 more'], [['rooi het 2 meer', 'red has 2 more'], ['hulle is gelyk', 'they are equal'], ['rooi het 4 meer', 'red has 4 more']], ['4 + 6 = 10 en 10 − 8 = 2.', '4 + 6 = 10 and 10 − 8 = 2.']),
    m(4, ['25 kinders het elk een vrug gekies: appels 9, lemoene 7, pere 4, die res piesangs. Hoeveel piesangs?', '25 children each chose one fruit: apples 9, oranges 7, pears 4, the rest bananas. How many bananas?'], '5', ['20', '4', '6'], ['9 + 7 + 4 = 20 en 25 − 20 = 5.', '9 + 7 + 4 = 20 and 25 − 20 = 5.'], 'banana'),
    m(5, ['In ’n staafgrafiek is die appelstaaf twee keer so hoog soos die lemoenstaaf. 5 kinders kies lemoene. Hoeveel kies appels?', 'In a bar graph the apple bar is twice as tall as the orange bar. 5 children choose oranges. How many choose apples?'], '10', ['7', '5', '25'], ['Twee keer 5 is 10.', 'Twice 5 is 10.'], 'red-apple'),
  ],
};

export const UNITS_MATHS24: Unit[] = [U31, U32, U33, U34, U35, U36, U37, U38, U39, U40];
