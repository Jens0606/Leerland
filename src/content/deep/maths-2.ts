// Deep course "maths" (Wiskunde), units 11–20: fractions, patterns and flow diagrams, shapes, symmetry, length.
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

// ───────────── small drawing helpers (the diagrams are inner SVG markup, 400 × 300) ─────────────
const ST = 'stroke="#333" stroke-width="2"';
const r1 = (n: number) => Math.round(n * 10) / 10;
/** point on a circle, angle in degrees clockwise from 12 o'clock */
const pt = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))];
};
/** a pizza / pie cut into n equal slices with the first m shaded */
const pie = (cx: number, cy: number, r: number, n: number, m: number, on = '#f7b267', off = '#fff3d6'): string => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const [x1, y1] = pt(cx, cy, r, (360 * i) / n);
    const [x2, y2] = pt(cx, cy, r, (360 * (i + 1)) / n);
    s += `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}Z" fill="${i < m ? on : off}" ${ST} stroke-linejoin="round"/>`;
  }
  return s;
};
/** a bar of n equal parts, the first m shaded */
const bar = (x: number, y: number, w: number, h: number, n: number, m: number, on = '#9ad0f5', off = '#ffffff'): string => {
  let s = '';
  for (let i = 0; i < n; i++) s += `<rect x="${r1(x + (w * i) / n)}" y="${y}" width="${r1(w / n)}" height="${h}" fill="${i < m ? on : off}" ${ST}/>`;
  return s;
};
/** a line with tick marks: from x0 to x1 at height y, ticks at every step */
const line = (x0: number, x1: number, y: number, ticks: number, tall = 10): string => {
  let s = `<path d="M${x0 - 10} ${y} H${x1 + 14}" ${ST} fill="none"/><path d="M${x1 + 6} ${y - 6} L${x1 + 15} ${y} L${x1 + 6} ${y + 6}" fill="none" ${ST}/>`;
  for (let i = 0; i <= ticks; i++) {
    const x = r1(x0 + ((x1 - x0) * i) / ticks);
    s += `<path d="M${x} ${y - tall} V${y + tall}" ${ST}/>`;
  }
  return s;
};

// ───────────────────────── Unit 11: what a fraction means ─────────────────────────

const PIZZA3: [number, number] = pt(200, 150, 70, 22.5);
const U11: Unit = {
  id: 'maths-fractions-meaning',
  title: B('Breuke: wat beteken dit?', 'Fractions: what do they mean?'),
  blurb: B('Hoe sny jy drie pizza’s regverdig vir vier kinders?', 'How do you share three pizzas fairly among four children?'),
  pic: 'pizza',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Mathematics', topic: 'Common fractions' }, { grade: 4, term: 3, subject: 'Mathematics', topic: 'Common fractions' }],
  pages: [
    {
      title: B('Gelyke dele', 'Equal parts'),
      text: B(
        'ŉ Breuk is ŉ deel van ŉ geheel. Die geheel kan ŉ pizza wees, ŉ stukkie tou of ŉ groep mense.\n\nDie belangrikste reël: die dele moet ewe groot wees. As jy ŉ sjokoladeplak in 4 gelyke dele breek, is elke deel ŉ kwart. As die stukke ongelyk is, is dit nie kwarte nie, al is daar vier van hulle.',
        'A fraction is a part of a whole. The whole can be a pizza, a piece of string or a group of people.\n\nThe most important rule: the parts must be equal in size. If you break a chocolate slab into 4 equal parts, each part is a quarter. If the pieces are unequal they are not quarters, even though there are four of them.',
      ),
      pic: 'chocolate-bar',
      fun: B('Die woord “breuk” kom van “breek”: ŉ breuk is ŉ gebreekte stuk van ŉ geheel.', 'The Afrikaans word “breuk” comes from “breek” (to break): a fraction is a broken piece of a whole.'),
    },
    {
      title: B('Teller en noemer', 'Numerator and denominator'),
      text: B(
        'ŉ Pizza is in 8 gelyke skywe gesny. Mia eet 3 daarvan. Sy het 3/8 van die pizza geëet.\n\nDie onderste getal is die noemer: dit noem hoeveel gelyke dele die geheel het (8). Die boonste getal is die teller: dit tel hoeveel dele ons neem (3).\n\nDie res van die pizza is 5/8. Alle agt skywe saam is 8/8, en dit is een hele pizza.',
        'A pizza is cut into 8 equal slices. Mia eats 3 of them. She has eaten 3/8 of the pizza.\n\nThe bottom number is the denominator: it names how many equal parts the whole has (8). The top number is the numerator: it counts how many parts we take (3).\n\nWhat is left of the pizza is 5/8. All eight slices together make 8/8, and that is one whole pizza.',
      ),
      diagram: {
        svg: `${pie(200, 150, 112, 8, 3)}`,
        parts: [
          { id: 'whole', x: 200, y: 150, name: B('Die hele pizza', 'The whole pizza'), info: B('Al 8 skywe saam is 8/8 = 1 geheel.', 'All 8 slices together make 8/8 = 1 whole.') },
          { id: 'slice', x: PIZZA3[0] + 0, y: PIZZA3[1] + 0, name: B('Een skyf', 'One slice'), info: B('Een skyf is 1/8: een van agt gelyke dele.', 'One slice is 1/8: one of eight equal parts.') },
          { id: 'eaten', x: pt(200, 150, 75, 202.5)[0], y: pt(200, 150, 75, 202.5)[1], name: B('Nie geëet nie', 'Not eaten'), info: B('Hierdie skywe is nog daar: 5/8.', 'These slices are still there: 5/8.') },
          { id: 'cut', x: pt(200, 150, 80, 135)[0], y: pt(200, 150, 80, 135)[1], name: B('Snylyn', 'Cut line'), info: B('Die snylyne is ewe ver van mekaar, so die skywe is gelyk.', 'The cuts are the same distance apart, so the slices are equal.') },
        ],
      },
    },
    {
      title: B('ŉ Breuk van ŉ groep', 'A fraction of a group'),
      text: B(
        'Breuke werk ook vir groepe. Om 1/4 van 36 leerders te kry, verdeel jy die groep in 4 gelyke groepe. Elke groep het 36 ÷ 4 = 9 leerders, so 1/4 van 36 is 9.\n\nVir 3/4 van 36 neem jy 3 sulke groepe: 3 × 9 = 27.\n\nDie noemer sê in hoeveel gelyke groepe jy deel; die teller sê hoeveel van die groepe jy neem.',
        'Fractions work for groups too. To find 1/4 of 36 learners, split the group into 4 equal groups. Each group has 36 ÷ 4 = 9 learners, so 1/4 of 36 is 9.\n\nFor 3/4 of 36 you take 3 such groups: 3 × 9 = 27.\n\nThe denominator says how many equal groups you split into; the numerator says how many of those groups you take.',
      ),
      pic: 'busts-in-silhouette',
    },
    {
      title: B('Breuk as verdeling', 'A fraction as sharing'),
      text: B(
        'Drie pizza’s word gelykop onder 4 kinders gedeel. Hoeveel kry elkeen?\n\nSny elke pizza in 4 kwarte. Dan is daar 12 kwarte, en elke kind kry 3 daarvan: 3/4 van ŉ pizza.\n\nDus is 3 ÷ 4 = 3/4. Die breukstreep beteken ook “gedeel deur”.',
        'Three pizzas are shared equally among 4 children. How much does each child get?\n\nCut each pizza into 4 quarters. Then there are 12 quarters, and each child gets 3 of them: 3/4 of a pizza.\n\nSo 3 ÷ 4 = 3/4. The fraction bar also means “divided by”.',
      ),
      pic: 'pizza',
      fun: B('In ŉ taxi met 4 passasiers kan twee pizza’s ook so gedeel word: elkeen kry 2/4, en dit is dieselfde as 1/2.', 'Two pizzas shared by 4 passengers also work this way: each gets 2/4, which is the same as 1/2.'),
    },
    {
      title: B('Breuke op ŉ getallelyn', 'Fractions on a number line'),
      text: B(
        'Op ŉ getallelyn staan breuke tussen die heelgetalle. Verdeel die afstand van 0 tot 1 in 5 gelyke spronge. Elke sprong is 1/5. Na 3 spronge is jy by 3/5.\n\nŉ Breuk met teller 1, soos 1/5, is ŉ eenheidsbreuk. Hoe groter die noemer, hoe kleiner is elke deel: 1/8 is kleiner as 1/4. As die teller en noemer dieselfde is, soos 5/5, is dit presies 1.',
        'On a number line, fractions sit between the whole numbers. Split the distance from 0 to 1 into 5 equal jumps. Each jump is 1/5. After 3 jumps you are at 3/5.\n\nA fraction with numerator 1, like 1/5, is a unit fraction. The bigger the denominator, the smaller each part: 1/8 is smaller than 1/4. When the numerator and denominator are the same, like 5/5, the fraction is exactly 1.',
      ),
      diagram: {
        svg: `${bar(40, 90, 320, 50, 5, 3)}${line(40, 360, 200, 5)}<path d="M40 182 Q72 148 104 180M104 182 Q136 148 168 180M168 182 Q200 148 232 180" fill="none" stroke="#d9822b" stroke-width="2.5"/>`,
        parts: [
          { id: 'zero', x: 40, y: 224, name: B('Nul', 'Zero'), info: B('Die begin van die getallelyn: 0.', 'The start of the number line: 0.') },
          { id: 'jump', x: 72, y: 165, name: B('Een sprong = 1/5', 'One jump = 1/5'), info: B('Die lyn van 0 tot 1 is in 5 gelyke spronge verdeel.', 'The line from 0 to 1 is split into 5 equal jumps.') },
          { id: 'three', x: 232, y: 224, name: B('3/5', '3/5'), info: B('Drie spronge van 0 af: 3/5. Dit is die geskakeerde deel van die staaf.', 'Three jumps from 0: 3/5. It matches the shaded part of the bar above.') },
          { id: 'bar', x: 120, y: 115, name: B('Breukstaaf', 'Fraction bar'), info: B('Die staaf het 5 gelyke dele; 3 is blou.', 'The bar has 5 equal parts; 3 are blue.') },
          { id: 'one', x: 360, y: 224, name: B('Een (5/5)', 'One (5/5)'), info: B('Vyf spronge bring jou by een hele: 5/5 = 1.', 'Five jumps bring you to one whole: 5/5 = 1.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['ŉ Pizza is in 8 gelyke skywe gesny en Mia eet 3. Watter breuk het sy geëet?', 'A pizza is cut into 8 equal slices and Mia eats 3. What fraction did she eat?'], ['3/8', '3/8'], [['3/5', '3/5'], ['8/3', '8/3'], ['5/8', '5/8']], ['Die noemer is 8 (gelyke dele) en die teller is 3 (dele geneem).', 'The denominator is 8 (equal parts) and the numerator is 3 (parts taken).']),
    k(1, ['Hoe heet die onderste getal van ŉ breuk?', 'What is the bottom number of a fraction called?'], ['Die noemer', 'The denominator'], [['Die teller', 'The numerator'], ['Die kwosiënt', 'The quotient'], ['Die res', 'The remainder']], ['Die noemer noem hoeveel gelyke dele daar is.', 'The denominator names how many equal parts there are.']),
    k(1, ['ŉ Sjokoladeplak word in 4 gelyke dele gebreek. Elke deel is …', 'A chocolate slab is broken into 4 equal parts. Each part is …'], ['ŉ kwart', 'a quarter'], [['ŉ helfte', 'a half'], ['ŉ derde', 'a third'], ['ŉ vyfde', 'a fifth']], ['4 gelyke dele gee kwarte.', '4 equal parts give quarters.'], 'chocolate-bar'),
    k(1, ['3 van 7 gelyke dele is geskakeer. Watter breuk is geskakeer?', '3 of 7 equal parts are shaded. What fraction is shaded?'], ['3/7', '3/7'], [['7/3', '7/3'], ['4/7', '4/7'], ['3/4', '3/4']], ['Teller = geskakeerde dele (3), noemer = alle dele (7).', 'Numerator = shaded parts (3), denominator = all parts (7).']),
    k(2, ['1/4 van die 36 leerders in ŉ klas dra brille. Hoeveel is dit?', '1/4 of the 36 learners in a class wear glasses. How many is that?'], ['9', '9'], [['4', '4'], ['18', '18'], ['27', '27']], ['36 ÷ 4 = 9.', '36 ÷ 4 = 9.']),
    k(2, ['Wat is 1/5 van 20 lekkers?', 'What is 1/5 of 20 sweets?'], ['4', '4'], [['5', '5'], ['15', '15'], ['100', '100']], ['20 ÷ 5 = 4.', '20 ÷ 5 = 4.']),
    k(2, ['Wat is 1/2 van 10 appels?', 'What is 1/2 of 10 apples?'], ['5', '5'], [['2', '2'], ['8', '8'], ['20', '20']], ['Die helfte beteken deel deur 2: 10 ÷ 2 = 5.', 'A half means divide by 2: 10 ÷ 2 = 5.'], 'red-apple'),
    k(2, ['ŉ Pizza is in 8 gelyke skywe gesny. Mia eet 3. Watter breuk is oor?', 'A pizza is cut into 8 equal slices. Mia eats 3. What fraction is left?'], ['5/8', '5/8'], [['3/8', '3/8'], ['5/3', '5/3'], ['8/5', '8/5']], ['8 − 3 = 5 skywe is oor uit 8.', '8 − 3 = 5 slices are left out of 8.'], 'pizza'),
    k(2, ['Watter breuk is gelyk aan een hele?', 'Which fraction equals one whole?'], ['8/8', '8/8'], [['1/8', '1/8'], ['7/8', '7/8'], ['0/8', '0/8']], ['Alle dele saam: teller en noemer is dieselfde.', 'All the parts together: numerator and denominator are the same.']),
    k(2, ['Dieselfde sjokoladeplak: watter stuk is die grootste: 1/2, 1/4, 1/8 of 1/3?', 'The same chocolate slab: which piece is biggest: 1/2, 1/4, 1/8 or 1/3?'], ['1/2', '1/2'], [['1/4', '1/4'], ['1/8', '1/8'], ['1/3', '1/3']], ['Hoe kleiner die noemer, hoe groter die stuk, want daar is minder dele om te deel.', 'The smaller the denominator, the bigger the piece, because there are fewer parts to share.']),
    k(3, ['Wat is 2/3 van 15 lekkers?', 'What is 2/3 of 15 sweets?'], ['10', '10'], [['5', '5'], ['13', '13'], ['30', '30']], ['15 ÷ 3 = 5 vir een derde; 2 × 5 = 10.', '15 ÷ 3 = 5 for one third; 2 × 5 = 10.']),
    k(3, ['Drie pizza’s word gelykop onder 4 kinders gedeel. Hoeveel pizza kry elkeen?', 'Three pizzas are shared equally among 4 children. How much pizza does each child get?'], ['3/4', '3/4'], [['4/3', '4/3'], ['1/4', '1/4'], ['1/3', '1/3']], ['3 ÷ 4 = 3/4: elke pizza gee 4 kwarte en elke kind kry 3 kwarte.', '3 ÷ 4 = 3/4: each pizza gives 4 quarters and each child gets 3 quarters.']),
    k(3, ['Thandi sny ŉ reghoek in 4 dele van verskillende groottes en sê elke deel is ŉ kwart. Wat is verkeerd?', 'Thandi cuts a rectangle into 4 parts of different sizes and says each part is a quarter. What is wrong?'], ['Kwarte moet gelyke dele wees.', 'Quarters must be equal parts.'], [['ŉ Reghoek kan nie in kwarte gesny word nie.', 'A rectangle cannot be cut into quarters.'], ['Sy moes in 3 dele gesny het.', 'She should have cut it into 3 parts.'], ['Kwarte moet driehoeke wees.', 'Quarters must be triangles.']], ['ŉ Breuk beteken gelyke dele.', 'A fraction means equal parts.']),
    k(3, ['Wat is 3/4 van 24?', 'What is 3/4 of 24?'], ['18', '18'], [['6', '6'], ['21', '21'], ['72', '72']], ['24 ÷ 4 = 6, en 3 × 6 = 18. Wie by 6 stop, het net 1/4.', '24 ÷ 4 = 6, and 3 × 6 = 18. Stopping at 6 gives only 1/4.']),
    k(3, ['ŉ Getallelyn van 0 tot 1 is in 5 gelyke spronge verdeel. ŉ Pyltjie wys na 3 spronge. By watter breuk is dit?', 'A number line from 0 to 1 is split into 5 equal jumps. An arrow points after 3 jumps. Which fraction is that?'], ['3/5', '3/5'], [['3/6', '3/6'], ['2/5', '2/5'], ['5/3', '5/3']], ['5 spronge is een geheel, so elke sprong is 1/5; drie spronge is 3/5.', '5 jumps make one whole, so each jump is 1/5; three jumps is 3/5.']),
    k(3, ['Hoeveel is 7/7?', 'How much is 7/7?'], ['Een geheel', 'One whole'], [['Sewe', 'Seven'], ['Niks', 'Nothing'], ['Een sewende', 'One seventh']], ['Al 7 van die 7 dele is een geheel.', 'All 7 of the 7 parts make one whole.']),
    k(4, ['In ŉ klas van 28 leerders is 1/4 in die koor en 1/7 speel sokker (niemand doen albei nie). Hoeveel leerders doen nie een van die twee nie?', 'In a class of 28 learners, 1/4 are in the choir and 1/7 play football (nobody does both). How many learners do neither?'], ['17', '17'], [['21', '21'], ['24', '24'], ['11', '11']], ['28 ÷ 4 = 7 en 28 ÷ 7 = 4. 7 + 4 = 11 doen een; 28 − 11 = 17.', '28 ÷ 4 = 7 and 28 ÷ 7 = 4. 7 + 4 = 11 do one; 28 − 11 = 17.']),
    k(4, ['Dieselfde koek: 1/3 of 1/5. Sipho sê hulle is ewe groot omdat albei ŉ 1 bo het. Wat is reg?', 'The same cake: 1/3 or 1/5. Sipho says they are equal because both have a 1 on top. What is correct?'], ['1/3 is groter, want derdes is groter dele as vyfdes.', '1/3 is bigger, because thirds are bigger pieces than fifths.'], [['1/5 is groter, want 5 is groter as 3.', '1/5 is bigger, because 5 is bigger than 3.'], ['Hulle is ewe groot, want albei se teller is 1.', 'They are equal, because both numerators are 1.'], ['Mens kan nie sê nie.', 'You cannot tell.']], ['Die geheel is dieselfde. In 3 gelyke dele is elke deel groter as in 5 gelyke dele.', 'The whole is the same. When it is shared in 3 equal parts, each part is bigger than when it is shared in 5.']),
    k(4, ['3/5 van ŉ getal is 12. Wat is die getal?', '3/5 of a number is 12. What is the number?'], ['20', '20'], [['36', '36'], ['15', '15'], ['4', '4']], ['3 dele is 12, so 1 deel is 4. Die geheel is 5 × 4 = 20.', '3 parts are 12, so 1 part is 4. The whole is 5 × 4 = 20.']),
    k(4, ['Sipho het R60. Hy spandeer 1/3 daarvan op ŉ boek en 1/4 daarvan op ete. Hoeveel het hy oor?', 'Sipho has R60. He spends 1/3 of it on a book and 1/4 of it on lunch. How much is left?'], ['R25', 'R25'], [['R35', 'R35'], ['R40', 'R40'], ['R45', 'R45']], ['Boek: R60 ÷ 3 = R20. Ete: R60 ÷ 4 = R15. R20 + R15 = R35 spandeer; R60 − R35 = R25.', 'Book: R60 ÷ 3 = R20. Lunch: R60 ÷ 4 = R15. R20 + R15 = R35 spent; R60 − R35 = R25.']),
    k(4, ['Vyf kinders deel 2 sjokoladeplatte gelykop. Hoeveel van ŉ plaat kry elkeen?', 'Five children share 2 chocolate slabs equally. How much of a slab does each child get?'], ['2/5', '2/5'], [['5/2', '5/2'], ['1/5', '1/5'], ['1/2', '1/2']], ['2 ÷ 5 = 2/5: elke plaat in 5 deel en elkeen kry 2 stukke.', '2 ÷ 5 = 2/5: cut each slab into 5 pieces and each child gets 2 pieces.']),
    k(5, ['ŉ Pot het 24 lekkers. 1/3 is rooi. Die helfte van die lekkers wat oorbly is groen. Hoeveel groen lekkers is daar?', 'A jar has 24 sweets. 1/3 are red. Half of the sweets that remain are green. How many green sweets are there?'], ['8', '8'], [['12', '12'], ['4', '4'], ['16', '16']], ['Rooi: 24 ÷ 3 = 8. Oor: 16. Die helfte van 16 is 8.', 'Red: 24 ÷ 3 = 8. Left: 16. Half of 16 is 8.']),
    k(5, ['Vergelyk 1/2 van 20 met 1/4 van 40. Wat is waar?', 'Compare 1/2 of 20 with 1/4 of 40. What is true?'], ['Hulle is ewe groot: albei is 10.', 'They are equal: both are 10.'], [['1/2 van 20 is groter, want 1/2 is groter as 1/4.', '1/2 of 20 is bigger, because 1/2 is bigger than 1/4.'], ['1/4 van 40 is groter, want 40 is groter as 20.', '1/4 of 40 is bigger, because 40 is bigger than 20.'], ['Mens kan nie vergelyk nie.', 'You cannot compare them.']], ['20 ÷ 2 = 10 en 40 ÷ 4 = 10. ŉ Breuk van ŉ groter geheel kan dieselfde wees as ŉ groter breuk van ŉ kleiner geheel.', '20 ÷ 2 = 10 and 40 ÷ 4 = 10. A smaller fraction of a bigger whole can equal a bigger fraction of a smaller whole.']),
    k(5, ['Drie pizza’s word elkeen in derdes gesny. Hoeveel derdes is daar altesaam?', 'Three pizzas are each cut into thirds. How many thirds are there altogether?'], ['9', '9'], [['3', '3'], ['6', '6'], ['12', '12']], ['Elke pizza gee 3 derdes; 3 × 3 = 9 derdes, wat 3 hele is.', 'Each pizza gives 3 thirds; 3 × 3 = 9 thirds, which makes 3 wholes.']),
  ],
};

// ───────────────────────── Unit 12: equivalent fractions and comparing ─────────────────────────

const wallRow = (y: number, n: number, col: string) => bar(40, y, 320, 32, n, n, col);
const WALL = `${wallRow(24, 1, '#ffd6a5')}${wallRow(62, 2, '#fdffb6')}${wallRow(100, 3, '#caffbf')}${wallRow(138, 4, '#9bf6ff')}${wallRow(176, 6, '#bdb2ff')}${wallRow(214, 8, '#ffc6ff')}<path d="M200 14 V256" stroke="#d9534f" stroke-width="2.5" stroke-dasharray="6 4"/>`;
const QLINE = `${line(40, 360, 150, 8, 12)}<g fill="#f7b267" ${ST}><circle cx="120" cy="150" r="7"/><circle cx="240" cy="150" r="7"/></g><path d="M40 100 H200" stroke="#5aa9e6" stroke-width="8" stroke-linecap="round"/><path d="M200 100 H240" stroke="#f08a5d" stroke-width="8" stroke-linecap="round"/>`;

const U12: Unit = {
  id: 'maths-fractions-equivalent',
  title: B('Ekwivalente breuke en vergelyking', 'Equivalent fractions and comparing'),
  blurb: B('Verskillende name, dieselfde grootte: hoe weet jy watter breuk wen?', 'Different names, same size: how do you know which fraction wins?'),
  pic: 'balance-scale',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Mathematics', topic: 'Common fractions' }, { grade: 5, term: 2, subject: 'Mathematics', topic: 'Common fractions' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Common fractions' }],
  pages: [
    {
      title: B('Dieselfde hoeveelheid, ander naam', 'Same amount, different name'),
      text: B(
        'Kyk na die breukmuur. Die helfte van die muur is dieselfde lengte as 2 kwarte, of 3 sesdes, of 4 agstes. Ons skryf 1/2 = 2/4 = 3/6 = 4/8.\n\nBreuke wat dieselfde hoeveelheid wys, is ekwivalente breuke. Die name verskil, maar die grootte bly dieselfde.',
        'Look at the fraction wall. Half of the wall is the same length as 2 quarters, or 3 sixths, or 4 eighths. We write 1/2 = 2/4 = 3/6 = 4/8.\n\nFractions that show the same amount are called equivalent fractions. The names differ, but the size stays the same.',
      ),
      diagram: {
        svg: WALL,
        parts: [
          { id: 'whole', x: 200, y: 40, name: B('Een geheel', 'One whole'), info: B('Een lang blok: 1 = 2/2 = 3/3 = 4/4.', 'One long block: 1 = 2/2 = 3/3 = 4/4.') },
          { id: 'half', x: 120, y: 78, name: B('Helftes', 'Halves'), info: B('Twee gelyke blokke. Een daarvan is 1/2.', 'Two equal blocks. One of them is 1/2.') },
          { id: 'third', x: 93, y: 116, name: B('Derdes', 'Thirds'), info: B('Drie gelyke blokke; elkeen is 1/3.', 'Three equal blocks; each is 1/3.') },
          { id: 'quarter', x: 120, y: 154, name: B('Kwarte', 'Quarters'), info: B('Twee kwarte pas presies onder die helfte: 2/4 = 1/2.', 'Two quarters fit exactly under the half: 2/4 = 1/2.') },
          { id: 'sixth', x: 227, y: 192, name: B('Sesdes', 'Sixths'), info: B('Drie sesdes bereik die rooi lyn: 3/6 = 1/2.', 'Three sixths reach the red line: 3/6 = 1/2.') },
          { id: 'eighth', x: 280, y: 230, name: B('Agstes', 'Eighths'), info: B('Vier agstes = 1/2. Klein blokkies, baie van hulle.', 'Four eighths = 1/2. Small blocks, lots of them.') },
        ],
      },
    },
    {
      title: B('Hoe maak jy ekwivalente breuke?', 'How do you make equivalent fractions?'),
      text: B(
        'Vermenigvuldig die teller en die noemer met dieselfde getal, dan bly die breuk ewe groot.\n\n2/3 = (2 × 2)/(3 × 2) = 4/6, en 2/3 = (2 × 3)/(3 × 3) = 6/9.\n\nJy kan ook deur dieselfde getal deel: 6/8 = (6 ÷ 2)/(8 ÷ 2) = 3/4. Pasop: as jy dieselfde getal optel, verander die breuk! 3/4 en 5/6 is nie dieselfde nie.',
        'Multiply the numerator and the denominator by the same number, and the fraction stays the same size.\n\n2/3 = (2 × 2)/(3 × 2) = 4/6, and 2/3 = (2 × 3)/(3 × 3) = 6/9.\n\nYou can also divide both by the same number: 6/8 = (6 ÷ 2)/(8 ÷ 2) = 3/4. Careful: if you add the same number, the fraction changes! 3/4 and 5/6 are not the same.',
      ),
      pic: 'multiply',
      fun: B('Elke breuk het oneindig baie ekwivalente breuke: 1/2 = 2/4 = 3/6 = 4/8 = 50/100 …', 'Every fraction has endlessly many equivalent fractions: 1/2 = 2/4 = 3/6 = 4/8 = 50/100 …'),
    },
    {
      title: B('Vergelyk breuke', 'Comparing fractions'),
      text: B(
        'Dieselfde noemer: die een met die groter teller is groter. 5/9 is meer as 3/9.\n\nDieselfde teller: die een met die kleiner noemer is groter, want sy dele is groter. 3/5 is meer as 3/8.\n\nAnders? Maak die noemers dieselfde. Om 5/6 en 7/12 te vergelyk, skryf 5/6 as 10/12. Nou is 10/12 meer as 7/12.',
        'Same denominator: the one with the bigger numerator is bigger. 5/9 is more than 3/9.\n\nSame numerator: the one with the smaller denominator is bigger, because its parts are bigger. 3/5 is more than 3/8.\n\nOtherwise? Make the denominators the same. To compare 5/6 and 7/12, write 5/6 as 10/12. Now 10/12 is more than 7/12.',
      ),
      pic: 'balance-scale',
    },
    {
      title: B('Vergelyk met ŉ helfte', 'Comparing with a half'),
      text: B(
        'ŉ Slim truuk: vergelyk met 1/2. ŉ Breuk is meer as 1/2 as die teller meer as die helfte van die noemer is. 5/8 is meer as 1/2 want 4/8 is ŉ helfte. 3/8 is minder as 1/2.\n\nOm te sien watter van twee breuke naby 1 groter is, kyk hoeveel elkeen kort. 7/8 kort 1/8; 9/10 kort 1/10. Omdat 1/10 kleiner is as 1/8, so 9/10 is groter.',
        'A clever trick: compare with 1/2. A fraction is more than 1/2 if its numerator is more than half the denominator. 5/8 is more than 1/2 because 4/8 is a half. 3/8 is less than 1/2.\n\nTo see which of two fractions near 1 is bigger, check how much each one is short of 1. 7/8 is short by 1/8; 9/10 is short by 1/10. Since 1/10 is smaller than 1/8, 9/10 is bigger.',
      ),
      pic: 'light-bulb',
    },
    {
      title: B('Meer as een en in breuke tel', 'More than one, and counting in fractions'),
      text: B(
        'Op die getallelyn gaan breuke verby 1. 1/4, 2/4, 3/4, 4/4 (= 1), 5/4, 6/4 …\n\n5/4 is meer as een: dit is 1 en 1/4, ŉ gemengde getal. Ons tel in breuke soos in heelgetalle: 1/4; 1/2; 3/4; 1; 1 1/4; 1 1/2 …\n\nOm breuke te orden, gee hulle almal dieselfde noemer of vergelyk met 1/2 en 1.',
        'On a number line, fractions go past 1. 1/4, 2/4, 3/4, 4/4 (= 1), 5/4, 6/4 …\n\n5/4 is more than one: it is 1 and 1/4, a mixed number. We count in fractions like whole numbers: 1/4; 1/2; 3/4; 1; 1 1/4; 1 1/2 …\n\nTo order fractions, give them all the same denominator, or compare them with 1/2 and 1.',
      ),
      diagram: {
        svg: QLINE,
        parts: [
          { id: 'zero', x: 40, y: 178, name: B('Nul', 'Zero'), info: B('Die begin van die lyn.', 'The start of the line.') },
          { id: 'half', x: 120, y: 125, name: B('1/2 (= 2/4)', '1/2 (= 2/4)'), info: B('Twee kwart-spronge is ŉ helfte.', 'Two quarter-jumps make a half.') },
          { id: 'one', x: 200, y: 178, name: B('Een (4/4)', 'One (4/4)'), info: B('Vier kwart-spronge is een geheel.', 'Four quarter-jumps make one whole.') },
          { id: 'five', x: 240, y: 125, name: B('1 1/4 (= 5/4)', '1 1/4 (= 5/4)'), info: B('Een geheel en nog ŉ kwart.', 'One whole and another quarter.') },
          { id: 'two', x: 360, y: 178, name: B('Twee (8/4)', 'Two (8/4)'), info: B('Agt kwarte is twee hele.', 'Eight quarters make two wholes.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['1/2 = ?/8', '1/2 = ?/8'], ['4', '4'], [['2', '2'], ['6', '6'], ['16', '16']], ['4/8 is ŉ helfte: teller en noemer is albei met 4 vermenigvuldig.', '4/8 is a half: numerator and denominator were both multiplied by 4.']),
    k(1, ['Watter breuk is gelyk aan 3/4?', 'Which fraction is equal to 3/4?'], ['6/8', '6/8'], [['6/10', '6/10'], ['4/6', '4/6'], ['3/8', '3/8']], ['3/4 = (3 × 2)/(4 × 2) = 6/8.', '3/4 = (3 × 2)/(4 × 2) = 6/8.']),
    k(1, ['Watter breuk is gelyk aan 1/2?', 'Which fraction is equal to 1/2?'], ['2/4', '2/4'], [['1/4', '1/4'], ['2/3', '2/3'], ['3/5', '3/5']], ['2 is die helfte van 4.', '2 is half of 4.']),
    k(1, ['1/4; 1/2; 3/4; 1; … Wat kom volgende?', '1/4; 1/2; 3/4; 1; … What comes next?'], ['1 1/4', '1 1/4'], [['1 1/2', '1 1/2'], ['1 1/8', '1 1/8'], ['2', '2']], ['Hulle styg met 1/4 elke keer.', 'They go up by 1/4 each time.']),
    k(2, ['2/3 = ?/9', '2/3 = ?/9'], ['6', '6'], [['5', '5'], ['3', '3'], ['12', '12']], ['3 × 3 = 9, so 2 × 3 = 6.', '3 × 3 = 9, so 2 × 3 = 6.']),
    k(2, ['Rangskik van kleinste tot grootste: 1/2, 1/3, 1/6, 3/4.', 'Order from smallest to biggest: 1/2, 1/3, 1/6, 3/4.'], ['1/6, 1/3, 1/2, 3/4', '1/6, 1/3, 1/2, 3/4'], [['3/4, 1/2, 1/3, 1/6', '3/4, 1/2, 1/3, 1/6'], ['1/3, 1/6, 1/2, 3/4', '1/3, 1/6, 1/2, 3/4'], ['1/2, 1/3, 1/6, 3/4', '1/2, 1/3, 1/6, 3/4']], ['In sesdes: 1/6, 2/6, 3/6, en 3/4 is meer as ŉ helfte.', 'In sixths: 1/6, 2/6, 3/6, and 3/4 is more than a half.']),
    k(2, ['Deel die teller en noemer van 6/8 deur 2. Wat kry jy?', 'Divide the numerator and denominator of 6/8 by 2. What do you get?'], ['3/4', '3/4'], [['3/8', '3/8'], ['6/4', '6/4'], ['4/8', '4/8']], ['6 ÷ 2 = 3 en 8 ÷ 2 = 4.', '6 ÷ 2 = 3 and 8 ÷ 2 = 4.']),
    k(2, ['3/5 = 12/?', '3/5 = 12/?'], ['20', '20'], [['15', '15'], ['17', '17'], ['60', '60']], ['3 × 4 = 12, so 5 × 4 = 20.', '3 × 4 = 12, so 5 × 4 = 20.']),
    k(2, ['Watter breuk is meer as 1 hele?', 'Which fraction is more than 1 whole?'], ['7/4', '7/4'], [['4/7', '4/7'], ['4/4', '4/4'], ['3/4', '3/4']], ['Die teller (7) is groter as die noemer (4).', 'The numerator (7) is bigger than the denominator (4).']),
    k(2, ['Is 3/8 minder as, gelyk aan of meer as 1/2?', 'Is 3/8 less than, equal to or more than 1/2?'], ['Minder as 1/2', 'Less than 1/2'], [['Meer as 1/2', 'More than 1/2'], ['Gelyk aan 1/2', 'Equal to 1/2'], ['Mens kan nie sê nie', 'You cannot tell']], ['ŉ Helfte van 8 agstes is 4/8, en 3/8 is minder.', 'Half of eight eighths is 4/8, and 3/8 is less.']),
    k(3, ['Watter teken pas: 5/6 ○ 7/12?', 'Which sign fits: 5/6 ○ 7/12?'], ['5/6 > 7/12', '5/6 > 7/12'], [['5/6 < 7/12', '5/6 < 7/12'], ['5/6 = 7/12', '5/6 = 7/12'], ['Hulle kan nie vergelyk word nie', 'They cannot be compared']], ['5/6 = 10/12, en 10/12 is meer as 7/12.', '5/6 = 10/12, and 10/12 is more than 7/12.']),
    k(3, ['Watter een is groter: 4/5 of 5/6?', 'Which is bigger: 4/5 or 5/6?'], ['5/6, want dit kort net 1/6 om ŉ geheel te wees', '5/6, because it is short of a whole by only 1/6'], [['4/5, want 4/5 het ŉ kleiner noemer', '4/5, because 4/5 has a smaller denominator'], ['Hulle is ewe groot, albei kort een stuk', 'They are equal, both are one piece short'], ['Mens kan nie sê sonder ŉ prentjie nie', 'You cannot tell without a picture']], ['1/6 is kleiner as 1/5, so 5/6 kort minder en is groter. (In dertigstes: 25/30 teenoor 24/30.)', '1/6 is smaller than 1/5, so 5/6 is short by less and is bigger. (In thirtieths: 25/30 against 24/30.)']),
    k(3, ['In derdes tel: 1/3, 2/3, 1, 1 1/3, … Wat kom volgende?', 'Counting in thirds: 1/3, 2/3, 1, 1 1/3, … What comes next?'], ['1 2/3', '1 2/3'], [['1 1/2', '1 1/2'], ['2 1/3', '2 1/3'], ['1 3/3', '1 3/3']], ['Nog ŉ derde by 1 1/3 gee 1 2/3.', 'Another third added to 1 1/3 gives 1 2/3.']),
    k(3, ['Rangskik van kleinste tot grootste: 3/4, 2/3, 5/6, 7/12.', 'Order from smallest to biggest: 3/4, 2/3, 5/6, 7/12.'], ['7/12, 2/3, 3/4, 5/6', '7/12, 2/3, 3/4, 5/6'], [['2/3, 7/12, 3/4, 5/6', '2/3, 7/12, 3/4, 5/6'], ['5/6, 3/4, 2/3, 7/12', '5/6, 3/4, 2/3, 7/12'], ['7/12, 3/4, 2/3, 5/6', '7/12, 3/4, 2/3, 5/6']], ['In twaalfdes: 9/12, 8/12, 10/12, 7/12.', 'In twelfths: 9/12, 8/12, 10/12, 7/12.']),
    k(3, ['Ben sê 3/4 = 5/6 omdat hy 2 by die teller en noemer getel het. Wie is reg?', 'Ben says 3/4 = 5/6 because he added 2 to the numerator and the denominator. Who is right?'], ['Ben is verkeerd: jy moet vermenigvuldig (of deel), nie optel nie.', 'Ben is wrong: you must multiply (or divide), not add.'], [['Ben is reg: dieselfde getal is by albei getel.', 'Ben is right: the same number was added to both.'], ['Ben is verkeerd: jy moes net die teller met 2 vermenigvuldig het.', 'Ben is wrong: he should have multiplied only the numerator by 2.'], ['Ben is reg: optel hou die breuk altyd ewe groot.', 'Ben is right: adding always keeps the fraction the same size.']], ['3/4 = 9/12 en 5/6 = 10/12; hulle verskil.', '3/4 = 9/12 and 5/6 = 10/12; they differ.']),
    k(3, ['Hoeveel agstes maak 3/4?', 'How many eighths make 3/4?'], ['6', '6'], [['3', '3'], ['4', '4'], ['8', '8']], ['3/4 = 6/8.', '3/4 = 6/8.']),
    k(4, ['Sipho eet 3/8 van ŉ pizza en Zanele eet 1/2 van ŉ ewe groot pizza. Wie eet meer, en hoeveel meer?', 'Sipho eats 3/8 of a pizza and Zanele eats 1/2 of an equally big pizza. Who eats more, and how much more?'], ['Zanele, 1/8 meer', 'Zanele, 1/8 more'], [['Sipho, 1/8 meer', 'Sipho, 1/8 more'], ['Zanele, 1/6 meer', 'Zanele, 1/6 more'], ['Hulle eet ewe veel', 'They eat the same amount']], ['1/2 = 4/8, en 4/8 − 3/8 = 1/8.', '1/2 = 4/8, and 4/8 − 3/8 = 1/8.']),
    k(4, ['Watter breuk lê tussen 1/2 en 3/4?', 'Which fraction lies between 1/2 and 3/4?'], ['5/8', '5/8'], [['1/4', '1/4'], ['7/8', '7/8'], ['3/8', '3/8']], ['1/2 = 4/8 en 3/4 = 6/8, en 5/8 lê tussenin.', '1/2 = 4/8 and 3/4 = 6/8, and 5/8 lies in between.']),
    k(4, ['ŉ Breuk gelyk aan 2/3 het ŉ noemer van 15. Wat is die teller?', 'A fraction equal to 2/3 has a denominator of 15. What is its numerator?'], ['10', '10'], [['5', '5'], ['12', '12'], ['13', '13']], ['3 × 5 = 15, so 2 × 5 = 10.', '3 × 5 = 15, so 2 × 5 = 10.']),
    k(4, ['Watter paar is NIE ekwivalent nie?', 'Which pair is NOT equivalent?'], ['2/7 en 6/14', '2/7 and 6/14'], [['3/5 en 6/10', '3/5 and 6/10'], ['4/6 en 2/3', '4/6 and 2/3'], ['5/8 en 10/16', '5/8 and 10/16']], ['2/7 = 6/21, nie 6/14 nie (6/14 = 3/7).', '2/7 = 6/21, not 6/14 (6/14 = 3/7).']),
    k(4, ['Watter breuk is die naaste aan een hele: 7/8, 9/10, 11/12 of 3/4?', 'Which fraction is closest to one whole: 7/8, 9/10, 11/12 or 3/4?'], ['11/12', '11/12'], [['7/8', '7/8'], ['9/10', '9/10'], ['3/4', '3/4']], ['Hulle kort 1/8, 1/10, 1/12 en 1/4. 1/12 is die kleinste tekort.', 'They are short by 1/8, 1/10, 1/12 and 1/4. 1/12 is the smallest gap.']),
    k(5, ['Watter een is die grootste: 7/12, 3/5, 5/8 of 4/9?', 'Which is the biggest: 7/12, 3/5, 5/8 or 4/9?'], ['5/8', '5/8'], [['7/12', '7/12'], ['3/5', '3/5'], ['4/9', '4/9']], ['4/9 is minder as 1/2. Die ander is meer as 1/2 deur 1/12, 1/10 en 1/8; 1/8 is die grootste.', '4/9 is less than 1/2. The others are more than 1/2 by 1/12, 1/10 and 1/8; 1/8 is the biggest.']),
    k(5, ['Mia sê 3/7 is groter as 3/5 omdat 7 groter is as 5. Waarom is sy verkeerd?', 'Mia says 3/7 is bigger than 3/5 because 7 is bigger than 5. Why is she wrong?'], ['Hoe groter die noemer, hoe kleiner elke deel, so sewendes is kleiner as vyfdes.', 'The bigger the denominator, the smaller each part, so sevenths are smaller than fifths.'], [['Die teller (3) moes groter as 5 gewees het.', 'The numerator (3) should have been bigger than 5.'], ['Sy kan nie breuke met verskillende noemers vergelyk nie.', 'She cannot compare fractions with different denominators.'], ['3/7 is eintlik gelyk aan 3/5.', '3/7 is actually equal to 3/5.']], ['Dieselfde teller: die kleiner noemer gee die groter breuk. 3/5 > 3/7.', 'Same numerator: the smaller denominator gives the bigger fraction. 3/5 > 3/7.']),
    k(5, ['Watter vergelyking is waar?', 'Which comparison is true?'], ['2/5 > 3/8', '2/5 > 3/8'], [['3/4 < 5/8', '3/4 < 5/8'], ['1/3 > 3/8', '1/3 > 3/8'], ['4/7 < 1/2', '4/7 < 1/2']], ['2/5 = 16/40 en 3/8 = 15/40. Die ander drie is vals: 3/4 > 5/8, 1/3 < 3/8, 4/7 > 1/2.', '2/5 = 16/40 and 3/8 = 15/40. The other three are false: 3/4 > 5/8, 1/3 < 3/8, 4/7 > 1/2.']),
  ],
};

// ───────────────────────── Unit 13: adding and subtracting fractions ─────────────────────────

const ADD_SAME = `${bar(40, 40, 320, 40, 8, 3, '#9ad0f5')}${bar(40, 110, 320, 40, 8, 2, '#f7b267')}${bar(40, 200, 320, 40, 8, 5, '#b5e48c')}<path d="M40 190 H360" stroke="#333" stroke-width="2" stroke-dasharray="3 5"/>`;
const SUB_RELATED = `${bar(40, 30, 320, 40, 6, 5, '#9ad0f5')}${bar(40, 100, 320, 40, 3, 1, '#f7b267')}${bar(40, 190, 320, 40, 6, 3, '#b5e48c')}`;

const U13: Unit = {
  id: 'maths-fractions-add-subtract',
  title: B('Breuke optel en aftrek', 'Adding and subtracting fractions'),
  blurb: B('Kan jy halwes en derdes saamtel? Eers moet hulle dieselfde “naam” kry.', 'Can you add halves and thirds? First they need the same “name”.'),
  pic: 'plus',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Mathematics', topic: 'Common fractions' }, { grade: 5, term: 3, subject: 'Mathematics', topic: 'Common fractions' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Common fractions' }],
  pages: [
    {
      title: B('Dieselfde noemer: tel die tellers', 'Same denominator: add the numerators'),
      text: B(
        'As die noemers dieselfde is, is die dele ewe groot, en jy tel net hoeveel dele daar is. 3 agstes + 2 agstes = 5 agstes.\n\nSkryf: 3/8 + 2/8 = 5/8. Die noemer bly 8, want ons tel steeds agstes. Moenie die noemers optel nie: 5/16 sou verkeerd wees!\n\nDit is soos 3 appels + 2 appels = 5 appels.',
        'When the denominators are the same, the parts are equally big, and you just count how many parts there are. 3 eighths + 2 eighths = 5 eighths.\n\nWrite: 3/8 + 2/8 = 5/8. The denominator stays 8, because we are still counting eighths. Do not add the denominators: 5/16 would be wrong!\n\nIt is like 3 apples + 2 apples = 5 apples.',
      ),
      diagram: {
        svg: ADD_SAME,
        parts: [
          { id: 'a', x: 100, y: 60, name: B('3/8', '3/8'), info: B('Drie agstes is blou.', 'Three eighths are blue.') },
          { id: 'b', x: 120, y: 130, name: B('2/8', '2/8'), info: B('Twee agstes is oranje.', 'Two eighths are orange.') },
          { id: 'c', x: 200, y: 220, name: B('3/8 + 2/8 = 5/8', '3/8 + 2/8 = 5/8'), info: B('Skuif die stukke saam: vyf van die agt dele is gevul.', 'Slide the pieces together: five of the eight parts are filled.') },
          { id: 'part', x: 340, y: 130, name: B('Een agste', 'One eighth'), info: B('Al die blokkies is ewe groot, daarom mag ons hulle tel.', 'All the little blocks are the same size, which is why we may count them.') },
        ],
      },
    },
    {
      title: B('Aftrek van breuke', 'Subtracting fractions'),
      text: B(
        'Aftrek werk net so. 7/10 − 4/10 = 3/10: sewe tiendes min vier tiendes is drie tiendes.\n\nŉ Handige truuk: ŉ geheel kan as breuk met enige noemer geskryf word. 1 = 8/8, so 1 − 3/8 = 8/8 − 3/8 = 5/8.\n\nAs die antwoord ŉ ekwivalente breuk het wat eenvoudiger is, vereenvoudig dit: 4/8 = 1/2.',
        'Subtracting works the same way. 7/10 − 4/10 = 3/10: seven tenths take away four tenths is three tenths.\n\nA handy trick: a whole can be written as a fraction with any denominator. 1 = 8/8, so 1 − 3/8 = 8/8 − 3/8 = 5/8.\n\nIf the answer has an equivalent fraction that is simpler, simplify it: 4/8 = 1/2.',
      ),
      pic: 'minus',
    },
    {
      title: B('Verskillende noemers', 'Different denominators'),
      text: B(
        'Jy kan net breuke optel of aftrek as hulle dieselfde grootte dele het. As die een noemer ŉ veelvoud van die ander is, verander die kleinste noemer.\n\n5/6 − 1/3: 1/3 = 2/6, so 5/6 − 2/6 = 3/6 = 1/2.\n\nStaaf 1 wys 5/6, staaf 2 wys 1/3 (dit is 2/6), en die antwoordstaaf wys 3/6. Dieselfde geld vir optel: 1/2 + 1/4 = 2/4 + 1/4 = 3/4.',
        'You can only add or subtract fractions that have equal-sized parts. If one denominator is a multiple of the other, change the smaller denominator.\n\n5/6 − 1/3: 1/3 = 2/6, so 5/6 − 2/6 = 3/6 = 1/2.\n\nBar 1 shows 5/6, bar 2 shows 1/3 (which is 2/6), and the answer bar shows 3/6. The same goes for adding: 1/2 + 1/4 = 2/4 + 1/4 = 3/4.',
      ),
      diagram: {
        svg: SUB_RELATED,
        parts: [
          { id: 'five', x: 120, y: 50, name: B('5/6', '5/6'), info: B('Vyf van ses dele is gevul.', 'Five of six parts are filled.') },
          { id: 'third', x: 100, y: 120, name: B('1/3 = 2/6', '1/3 = 2/6'), info: B('Een derde is net so groot as twee sesdes.', 'One third is as big as two sixths.') },
          { id: 'ans', x: 200, y: 210, name: B('5/6 − 1/3 = 3/6', '5/6 − 1/3 = 3/6'), info: B('Wat oorbly is 3/6, en dit is 1/2.', 'What is left is 3/6, which is 1/2.') },
          { id: 'cut', x: 147, y: 85, name: B('Dieselfde grens', 'Same boundary'), info: B('Twee sesdes eindig presies waar een derde eindig.', 'Two sixths end exactly where one third ends.') },
        ],
      },
    },
    {
      title: B('Gemengde getalle', 'Mixed numbers'),
      text: B(
        'ŉ Gemengde getal het ŉ heelgetal en ŉ breuk, soos 2 1/2. Om te optel, tel eers die heelgetalle en dan die breuke: 2 1/2 + 1 3/4 = 3 + (2/4 + 3/4) = 3 + 5/4 = 3 + 1 1/4 = 4 1/4.\n\nVir aftrek is dit soms nodig om ŉ heel te “leen”. 3 1/4 − 1 1/2: skryf as kwarte, 13/4 − 6/4 = 7/4 = 1 3/4.',
        'A mixed number has a whole number and a fraction, like 2 1/2. To add, first add the whole numbers and then the fractions: 2 1/2 + 1 3/4 = 3 + (2/4 + 3/4) = 3 + 5/4 = 3 + 1 1/4 = 4 1/4.\n\nFor subtraction you sometimes need to “borrow” a whole. 3 1/4 − 1 1/2: write it as quarters, 13/4 − 6/4 = 7/4 = 1 3/4.',
      ),
      pic: 'input-numbers',
      fun: B('Timmermanne in Suid-Afrika meet nog gereeld in breuke, soos 2 3/8 duim, op hulle maatbande.', 'Carpenters still measure in fractions all the time, like 2 3/8 inches, on their tape measures.'),
    },
    {
      title: B('Breuke van hele getalle en storieprobleme', 'Fractions of whole numbers and word problems'),
      text: B(
        'Om ŉ breuk van ŉ getal te vind: deel deur die noemer, vermenigvuldig met die teller. 3/4 van 36 = (36 ÷ 4) × 3 = 27.\n\nŉ Resep gebruik 3/4 koppie melk vir een koek. Vir 6 koeke: 6 × 3/4 = 18/4 = 4 1/2 koppies.\n\nBy storieprobleme: lees die vraag, besluit of jy optel of aftrek, skryf die noemers dieselfde en kontroleer of die antwoord sinvol is.',
        'To find a fraction of a number: divide by the denominator, multiply by the numerator. 3/4 of 36 = (36 ÷ 4) × 3 = 27.\n\nA recipe uses 3/4 cup of milk for one cake. For 6 cakes: 6 × 3/4 = 18/4 = 4 1/2 cups.\n\nIn word problems: read the question, decide whether to add or subtract, give the denominators the same value and check that the answer makes sense.',
      ),
      pic: 'shortcake',
    },
  ],
  asks: [
    k(1, ['3/8 + 2/8 = ?', '3/8 + 2/8 = ?'], ['5/8', '5/8'], [['5/16', '5/16'], ['1/8', '1/8'], ['6/8', '6/8']], ['Dieselfde noemer: tel die tellers (3 + 2 = 5), die noemer bly 8.', 'Same denominator: add the numerators (3 + 2 = 5), the denominator stays 8.']),
    k(1, ['7/10 − 4/10 = ?', '7/10 − 4/10 = ?'], ['3/10', '3/10'], [['11/10', '11/10'], ['3/20', '3/20'], ['4/10', '4/10']], ['7 − 4 = 3 tiendes.', '7 − 4 = 3 tenths.']),
    k(1, ['1/5 + 3/5 = ?', '1/5 + 3/5 = ?'], ['4/5', '4/5'], [['4/10', '4/10'], ['3/5', '3/5'], ['5/5', '5/5']], ['1 vyfde + 3 vyfdes = 4 vyfdes.', '1 fifth + 3 fifths = 4 fifths.']),
    k(1, ['Wat gebeur met die noemer as jy 2/9 + 4/9 bereken?', 'What happens to the denominator when you work out 2/9 + 4/9?'], ['Dit bly 9.', 'It stays 9.'], [['Dit word 18.', 'It becomes 18.'], ['Dit word 36.', 'It becomes 36.'], ['Dit word 2.', 'It becomes 2.']], ['Ons tel steeds negendes; net die aantal verander (6/9).', 'We are still counting ninths; only the number changes (6/9).']),
    k(2, ['1 − 3/8 = ?', '1 − 3/8 = ?'], ['5/8', '5/8'], [['3/8', '3/8'], ['7/8', '7/8'], ['2/8', '2/8']], ['1 = 8/8, en 8/8 − 3/8 = 5/8.', '1 = 8/8, and 8/8 − 3/8 = 5/8.']),
    k(2, ['1/2 + 1/4 = ?', '1/2 + 1/4 = ?'], ['3/4', '3/4'], [['2/6', '2/6'], ['2/4', '2/4'], ['1/6', '1/6']], ['1/2 = 2/4, en 2/4 + 1/4 = 3/4.', '1/2 = 2/4, and 2/4 + 1/4 = 3/4.']),
    k(2, ['3/4 + 1/4 = ?', '3/4 + 1/4 = ?'], ['1', '1'], [['4/8', '4/8'], ['3/16', '3/16'], ['1/2', '1/2']], ['4/4 is ŉ hele geheel.', '4/4 is one whole.']),
    k(2, ['Skryf 1/2 met ŉ noemer van 6.', 'Write 1/2 with a denominator of 6.'], ['3/6', '3/6'], [['2/6', '2/6'], ['1/6', '1/6'], ['6/12', '6/12']], ['2 × 3 = 6, so 1 × 3 = 3.', '2 × 3 = 6, so 1 × 3 = 3.']),
    k(2, ['2/7 + 3/7 + 1/7 = ?', '2/7 + 3/7 + 1/7 = ?'], ['6/7', '6/7'], [['6/21', '6/21'], ['5/7', '5/7'], ['7/7', '7/7']], ['2 + 3 + 1 = 6 sewendes.', '2 + 3 + 1 = 6 sevenths.']),
    k(2, ['Skryf 6/4 as ŉ gemengde getal.', 'Write 6/4 as a mixed number.'], ['1 1/2', '1 1/2'], [['1 1/4', '1 1/4'], ['2 1/2', '2 1/2'], ['4 1/6', '4 1/6']], ['6/4 = 4/4 + 2/4 = 1 + 1/2.', '6/4 = 4/4 + 2/4 = 1 + 1/2.']),
    k(3, ['5/6 − 1/3 = ?', '5/6 − 1/3 = ?'], ['1/2', '1/2'], [['4/3', '4/3'], ['4/6', '4/6'], ['1/3', '1/3']], ['1/3 = 2/6. 5/6 − 2/6 = 3/6 = 1/2.', '1/3 = 2/6. 5/6 − 2/6 = 3/6 = 1/2.']),
    k(3, ['7/8 − 3/4 = ?', '7/8 − 3/4 = ?'], ['1/8', '1/8'], [['4/4', '4/4'], ['4/8', '4/8'], ['1/4', '1/4']], ['3/4 = 6/8, en 7/8 − 6/8 = 1/8.', '3/4 = 6/8, and 7/8 − 6/8 = 1/8.']),
    k(3, ['2 1/2 + 1 3/4 = ?', '2 1/2 + 1 3/4 = ?'], ['4 1/4', '4 1/4'], [['3 1/4', '3 1/4'], ['3 4/6', '3 4/6'], ['4 1/2', '4 1/2']], ['3 hele + (2/4 + 3/4 = 5/4 = 1 1/4) = 4 1/4. Moenie die 1 hele vergeet nie!', '3 wholes + (2/4 + 3/4 = 5/4 = 1 1/4) = 4 1/4. Do not forget the extra whole!']),
    k(3, ['3 1/4 − 1 1/2 = ?', '3 1/4 − 1 1/2 = ?'], ['1 3/4', '1 3/4'], [['2 1/4', '2 1/4'], ['2 3/4', '2 3/4'], ['1 1/4', '1 1/4']], ['13/4 − 6/4 = 7/4 = 1 3/4. Wie 1/4 − 1/2 omdraai, kry 1/4 verkeerd.', '13/4 − 6/4 = 7/4 = 1 3/4. Turning 1/4 − 1/2 around into 1/2 − 1/4 gives a wrong answer.']),
    k(3, ['Susan eet 1/3 van ŉ koek en gee 1/4 daarvan weg. Hoeveel van die koek is oor?', 'Susan eats 1/3 of a cake and gives 1/4 of the cake away. How much of the cake is left?'], ['5/12', '5/12'], [['7/12', '7/12'], ['2/7', '2/7'], ['1/12', '1/12']], ['Weg: 1/3 + 1/4 = 4/12 + 3/12 = 7/12. Oor: 12/12 − 7/12 = 5/12.', 'Used: 1/3 + 1/4 = 4/12 + 3/12 = 7/12. Left: 12/12 − 7/12 = 5/12.']),
    k(3, ['ŉ Resep gebruik 3/4 koppie melk per koek. Hoeveel koppies vir 6 koeke?', 'A recipe uses 3/4 cup of milk per cake. How many cups for 6 cakes?'], ['4 1/2 koppies', '4 1/2 cups'], [['4 1/4 koppies', '4 1/4 cups'], ['6 3/4 koppies', '6 3/4 cups'], ['18 koppies', '18 cups']], ['6 × 3/4 = 18/4 = 4 2/4 = 4 1/2.', '6 × 3/4 = 18/4 = 4 2/4 = 4 1/2.']),
    k(4, ['Thandi lees 2/5 van ŉ boek Maandag en 1/10 Dinsdag. Hoeveel van die boek moet sy nog lees?', 'Thandi reads 2/5 of a book on Monday and 1/10 on Tuesday. How much of the book is left to read?'], ['1/2', '1/2'], [['7/10', '7/10'], ['3/5', '3/5'], ['9/10', '9/10']], ['2/5 = 4/10, so 4/10 + 1/10 = 5/10 gelees. 10/10 − 5/10 = 5/10 = 1/2.', '2/5 = 4/10, so 4/10 + 1/10 = 5/10 read. 10/10 − 5/10 = 5/10 = 1/2.']),
    k(4, ['Watter som is groter as 1?', 'Which sum is greater than 1?'], ['3/4 + 1/2', '3/4 + 1/2'], [['1/2 + 1/4', '1/2 + 1/4'], ['2/5 + 1/5', '2/5 + 1/5'], ['1/3 + 1/3', '1/3 + 1/3']], ['3/4 + 1/2 = 3/4 + 2/4 = 5/4. Die ander is 3/4, 3/5 en 2/3.', '3/4 + 1/2 = 3/4 + 2/4 = 5/4. The others are 3/4, 3/5 and 2/3.']),
    k(4, ['ŉ Tenk bevat 2 1/4 ℓ water en 1 3/4 ℓ word bygevoeg. Hoeveel is dit nou?', 'A tank holds 2 1/4 ℓ of water and 1 3/4 ℓ is added. How much is in it now?'], ['4 ℓ', '4 ℓ'], [['3 4/8 ℓ', '3 4/8 ℓ'], ['3 1/4 ℓ', '3 1/4 ℓ'], ['4 1/4 ℓ', '4 1/4 ℓ']], ['2 + 1 = 3 en 1/4 + 3/4 = 1; 3 + 1 = 4.', '2 + 1 = 3 and 1/4 + 3/4 = 1; 3 + 1 = 4.']),
    k(4, ['Zodwa sê 1/2 + 1/3 = 2/5. Wat is verkeerd?', 'Zodwa says 1/2 + 1/3 = 2/5. What is wrong?'], ['Helftes en derdes het verskillende groottes: verander na sesdes, 3/6 + 2/6 = 5/6.', 'Halves and thirds are different sizes: change to sixths, 3/6 + 2/6 = 5/6.'], [['Sy moes die noemers vermenigvuldig en die tellers ook: 1/6.', 'She should have multiplied the denominators and also the numerators: 1/6.'], ['Die antwoord moes 2/6 wees.', 'The answer should be 2/6.'], ['Niks, 2/5 is reg.', 'Nothing, 2/5 is right.']], ['Jy kan net dele van dieselfde grootte saamtel. Let op: 2/5 is minder as 1/2 alleen, wat onmoontlik is.', 'You can only add parts of the same size. Notice that 2/5 is less than 1/2 alone, which is impossible.']),
    k(4, ['ŉ Kan hou 1 ℓ. 3/8 ℓ word uitgegiet, en toe nog 1/2 ℓ. Hoeveel is oor?', 'A jug holds 1 ℓ. 3/8 ℓ is poured out, and then another 1/2 ℓ. How much is left?'], ['1/8 ℓ', '1/8 ℓ'], [['7/8 ℓ', '7/8 ℓ'], ['1/4 ℓ', '1/4 ℓ'], ['3/8 ℓ', '3/8 ℓ']], ['3/8 + 4/8 = 7/8 uitgegiet; 8/8 − 7/8 = 1/8.', '3/8 + 4/8 = 7/8 poured out; 8/8 − 7/8 = 1/8.']),
    k(5, ['Watter som is die naaste aan 1: 3/8 + 1/2, 2/3 + 1/4, 3/5 + 1/4 of 1/3 + 1/2?', 'Which sum is closest to 1: 3/8 + 1/2, 2/3 + 1/4, 3/5 + 1/4 or 1/3 + 1/2?'], ['2/3 + 1/4', '2/3 + 1/4'], [['3/8 + 1/2', '3/8 + 1/2'], ['3/5 + 1/4', '3/5 + 1/4'], ['1/3 + 1/2', '1/3 + 1/2']], ['Die somme is 7/8, 11/12, 17/20 en 5/6. 11/12 kort net 1/12.', 'The sums are 7/8, 11/12, 17/20 and 5/6. 11/12 is short by only 1/12.']),
    k(5, ['Tumi hardloop 3/4 van ŉ baan oggend en 5/8 middag. Hoeveel meer moet sy hardloop om 2 rondtes te voltooi?', 'Tumi runs 3/4 of a track in the morning and 5/8 in the afternoon. How much more must she run to complete 2 laps?'], ['5/8 van ŉ rondte', '5/8 of a lap'], [['1 3/8 rondtes', '1 3/8 laps'], ['3/8 van ŉ rondte', '3/8 of a lap'], ['1 1/2 rondtes', '1 1/2 laps']], ['6/8 + 5/8 = 11/8 = 1 3/8 gedoen. 2 − 1 3/8 = 5/8.', '6/8 + 5/8 = 11/8 = 1 3/8 done. 2 − 1 3/8 = 5/8.']),
    k(5, ['Gogo gebruik 2 1/4 koppies meel per koek. Sy bak 3 koeke met 7 koppies meel. Hoeveel meel is oor?', 'Gogo uses 2 1/4 cups of flour per cake. She bakes 3 cakes with 7 cups of flour. How much flour is left?'], ['1/4 koppie', '1/4 cup'], [['3/4 koppie', '3/4 cup'], ['1/2 koppie', '1/2 cup'], ['6 3/4 koppies', '6 3/4 cups']], ['3 × 2 1/4 = 6 + 3/4 = 6 3/4. 7 − 6 3/4 = 1/4.', '3 × 2 1/4 = 6 + 3/4 = 6 3/4. 7 − 6 3/4 = 1/4.']),
  ],
};

// ───────────────────────── Unit 14: number patterns and their rules ─────────────────────────

const STRIP = `<g fill="#fff3d6" ${ST}><circle cx="60" cy="170" r="30"/><circle cx="160" cy="170" r="30"/><circle cx="260" cy="170" r="30"/><circle cx="360" cy="170" r="30" fill="#ffffff" stroke-dasharray="5 4"/></g>
<g fill="none" stroke="#d9822b" stroke-width="3"><path d="M70 136 Q110 78 150 136M170 136 Q210 78 250 136M270 136 Q310 78 350 136"/></g>
<g fill="#d9822b"><path d="M150 136 l-10 -3 l4 -9 z M250 136 l-10 -3 l4 -9 z M350 136 l-10 -3 l4 -9 z"/></g>`;
const dots = (ox: number, n: number, sp: number, col: string): string => {
  let s = '';
  const oy = 250 - (n - 1) * sp;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += `<circle cx="${ox + j * sp}" cy="${oy + i * sp}" r="9" fill="${col}" ${ST}/>`;
  return s;
};
const SQUARES = `${dots(50, 1, 30, '#f7b267')}${dots(110, 2, 30, '#9ad0f5')}${dots(190, 3, 30, '#b5e48c')}${dots(290, 4, 30, '#ffadad')}<path d="M20 275 H380" stroke="#333" stroke-width="2"/>`;

const U14: Unit = {
  id: 'maths-number-patterns',
  title: B('Getalpatrone en reëls', 'Number patterns and their rules'),
  blurb: B('Elke patroon het ŉ geheime reël. Kan jy die 100ste getal sonder om almal te tel?', 'Every pattern hides a rule. Can you find the 100th number without counting them all?'),
  pic: 'input-numbers',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Numeric patterns' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Numeric patterns' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Numeric patterns' }],
  pages: [
    {
      title: B('Die reël van ŉ patroon', 'The rule of a pattern'),
      text: B(
        'ŉ Getalpatroon is ŉ ry getalle wat ŉ reël volg. In 5, 11, 17, 23 gaan ons elke keer 6 op: die reël is “tel 6 by”. Die verskil tussen twee getalle langs mekaar is dus altyd 6.\n\nOm die reël te vind, trek die eerste getal van die tweede af (11 − 5 = 6) en kyk of dit by die volgende ook werk (17 − 11 = 6). Die volgende getal is 23 + 6 = 29.',
        'A number pattern is a row of numbers that follows a rule. In 5, 11, 17, 23 we go up by 6 each time: the rule is “add 6”. So the difference between two neighbouring numbers is always 6.\n\nTo find the rule, subtract the first number from the second (11 − 5 = 6) and check that it works for the next one too (17 − 11 = 6). The next number is 23 + 6 = 29.',
      ),
      diagram: {
        svg: STRIP,
        parts: [
          { id: 'start', x: 60, y: 170, name: B('Eerste getal: 5', 'First term: 5'), info: B('Die patroon begin by 5. Elke getal in ŉ patroon word ŉ term genoem.', 'The pattern starts at 5. Each number in a pattern is called a term.') },
          { id: 'jump', x: 110, y: 100, name: B('Sprong van +6', 'A jump of +6'), info: B('Van 5 na 11 is die verskil 6. Dit is dieselfde van 11 na 17.', 'From 5 to 11 the difference is 6. It is the same from 11 to 17.') },
          { id: 'third', x: 260, y: 170, name: B('Derde term: 17', 'Third term: 17'), info: B('5 + 6 + 6 = 17.', '5 + 6 + 6 = 17.') },
          { id: 'gap', x: 360, y: 170, name: B('Die leë plek', 'The empty spot'), info: B('Die volgende term: gebruik die reël om dit te voorspel.', 'The next term: use the rule to predict it.') },
        ],
      },
    },
    {
      title: B('Vermenigvuldig, aftrek en afwisselend', 'Multiplying, subtracting and alternating'),
      text: B(
        'Nie alle patrone tel by nie. In 3, 6, 12, 24 vermenigvuldig ons met 2: elke term is die dubbel van die vorige een (die reël is “× 2”). Die volgende is 48.\n\nPatrone kan ook afwaarts gaan: 50, 43, 36, 29 (reël: trek 7 af).\n\nEn sommige wissel af: 1, 10, 2, 20, 3, 30 gaan twee patrone saam: 1, 2, 3 … en 10, 20, 30 …',
        'Not all patterns add. In 3, 6, 12, 24 we multiply by 2: each term is double the one before (the rule is “× 2”). The next is 48.\n\nPatterns can go downwards too: 50, 43, 36, 29 (rule: subtract 7).\n\nAnd some alternate: 1, 10, 2, 20, 3, 30 is two patterns woven together: 1, 2, 3 … and 10, 20, 30 …',
      ),
      pic: 'chart-increasing',
    },
    {
      title: B('Ontbrekende getalle', 'Missing numbers'),
      text: B(
        'Kan jy ŉ getal wat ontbreek, uitwerk? In 7, 12, __, 22, 27 is die verskil 5 (12 − 7 = 5). Die ontbrekende getal is 12 + 5 = 17. Kontroleer: 17 + 5 = 22 ✓.\n\nJy kan ook agtertoe gaan. As ŉ patroon “tel 4 by” is en die tweede term 7 is, was die eerste term 7 − 4 = 3.\n\nHoe weet jy of ŉ getal in die patroon is? In 4, 7, 10, 13 … is 21 nie in nie, want almal is 1 meer as ŉ veelvoud van 3 en 21 is ŉ veelvoud van 3.',
        'Can you work out a missing number? In 7, 12, __, 22, 27 the difference is 5 (12 − 7 = 5). The missing number is 12 + 5 = 17. Check: 17 + 5 = 22 ✓.\n\nYou can also go backwards. If a pattern is “add 4” and the second term is 7, then the first term was 7 − 4 = 3.\n\nHow can you tell if a number is in the pattern? In 4, 7, 10, 13 … 21 is not in it, because every term is 1 more than a multiple of 3, and 21 is a multiple of 3.',
      ),
      pic: 'puzzle-piece',
    },
    {
      title: B('Die 10de, 50ste of 100ste term', 'The 10th, 50th or 100th term'),
      text: B(
        'Om nie al die terme op te skryf nie, gebruik die reël. In 4, 7, 10, … begin ons by 4 en gaan 3 op per stap. Vir die 10de term het ons 9 stappe: 4 + 9 × 3 = 31.\n\nAlgemeen: term nommer n = eerste term + (n − 1) × verskil.\n\nSommige reëls gebruik die posisie direk. “Vermenigvuldig die posisie met 3 en tel 1 by” gee 3 × 1 + 1 = 4, 3 × 2 + 1 = 7, 3 × 3 + 1 = 10: dieselfde patroon.',
        'To avoid writing out all the terms, use the rule. In 4, 7, 10, … we start at 4 and go up 3 per step. For the 10th term we take 9 steps: 4 + 9 × 3 = 31.\n\nIn general: term number n = first term + (n − 1) × difference.\n\nSome rules use the position directly. “Multiply the position by 3 and add 1” gives 3 × 1 + 1 = 4, 3 × 2 + 1 = 7, 3 × 3 + 1 = 10: the same pattern.',
      ),
      pic: 'abacus',
      fun: B('Die Fibonacci-patroon 1, 1, 2, 3, 5, 8, 13 … (elke term is die som van die vorige twee) kom voor in die spirale van dennebolle en sonneblomme.', 'The Fibonacci pattern 1, 1, 2, 3, 5, 8, 13 … (each term is the sum of the previous two) shows up in the spirals of pine cones and sunflowers.'),
    },
    {
      title: B('Patrone waar die sprong verander', 'Patterns where the jump changes'),
      text: B(
        'Soms is die verskil nie konstant nie. In 1, 4, 9, 16 is die spronge 3, 5, 7: die onewe getalle. Hierdie is die vierkantgetalle: 1 × 1, 2 × 2, 3 × 3, 4 × 4. Die volgende is 5 × 5 = 25.\n\nDriehoekgetalle 1, 3, 6, 10, 15 het spronge 2, 3, 4, 5. En 2, 5, 10, 17, 26 het spronge 3, 5, 7, 9: so die volgende sprong is 11 en die volgende term 37.\n\nSkryf eers die spronge neer; hulle het self ŉ patroon.',
        'Sometimes the difference is not constant. In 1, 4, 9, 16 the jumps are 3, 5, 7: the odd numbers. These are the square numbers: 1 × 1, 2 × 2, 3 × 3, 4 × 4. The next is 5 × 5 = 25.\n\nTriangular numbers 1, 3, 6, 10, 15 have jumps 2, 3, 4, 5. And 2, 5, 10, 17, 26 has jumps 3, 5, 7, 9: so the next jump is 11 and the next term is 37.\n\nWrite down the jumps first; they have a pattern of their own.',
      ),
      diagram: {
        svg: SQUARES,
        parts: [
          { id: 'one', x: 50, y: 250, name: B('1 × 1 = 1', '1 × 1 = 1'), info: B('Een kolletjie.', 'One dot.') },
          { id: 'four', x: 125, y: 235, name: B('2 × 2 = 4', '2 × 2 = 4'), info: B('4 kolletjies, 3 meer as die vorige.', '4 dots, 3 more than the previous one.') },
          { id: 'nine', x: 220, y: 220, name: B('3 × 3 = 9', '3 × 3 = 9'), info: B('9 kolletjies, 5 meer as die vorige.', '9 dots, 5 more than the previous one.') },
          { id: 'sixteen', x: 335, y: 205, name: B('4 × 4 = 16', '4 × 4 = 16'), info: B('16 kolletjies, 7 meer as die vorige: die spronge is 3, 5, 7.', '16 dots, 7 more than the previous one: the jumps are 3, 5, 7.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['5, 11, 17, 23, … Wat kom volgende?', '5, 11, 17, 23, … What comes next?'], ['29', '29'], [['28', '28'], ['30', '30'], ['35', '35']], ['Die reël is + 6: 23 + 6 = 29.', 'The rule is + 6: 23 + 6 = 29.']),
    k(1, ['3, 6, 12, 24, … Wat kom volgende?', '3, 6, 12, 24, … What comes next?'], ['48', '48'], [['30', '30'], ['36', '36'], ['27', '27']], ['Die reël is × 2 (dubbel): 24 × 2 = 48.', 'The rule is × 2 (double): 24 × 2 = 48.']),
    k(1, ['Wat is die reël van 2, 4, 6, 8, …?', 'What is the rule of 2, 4, 6, 8, …?'], ['Tel 2 by', 'Add 2'], [['Vermenigvuldig met 2', 'Multiply by 2'], ['Tel 4 by', 'Add 4'], ['Trek 2 af', 'Subtract 2']], ['Elke term is 2 meer as die vorige een.', 'Each term is 2 more than the one before.']),
    k(1, ['1, 4, 9, 16, … Wat kom volgende?', '1, 4, 9, 16, … What comes next?'], ['25', '25'], [['20', '20'], ['24', '24'], ['36', '36']], ['Vierkantgetalle: 5 × 5 = 25.', 'Square numbers: 5 × 5 = 25.']),
    k(2, ['7, 12, __, 22, 27. Watter getal ontbreek?', '7, 12, __, 22, 27. Which number is missing?'], ['17', '17'], [['15', '15'], ['16', '16'], ['20', '20']], ['Die verskil is 5: 12 + 5 = 17.', 'The difference is 5: 12 + 5 = 17.']),
    k(2, ['50, 43, 36, 29, … Wat is die reël?', '50, 43, 36, 29, … What is the rule?'], ['Trek 7 af', 'Subtract 7'], [['Tel 7 by', 'Add 7'], ['Trek 6 af', 'Subtract 6'], ['Trek 8 af', 'Subtract 8']], ['50 − 43 = 7.', '50 − 43 = 7.']),
    k(2, ['Watter patroon het die reël “vermenigvuldig met 3”?', 'Which pattern has the rule “multiply by 3”?'], ['2, 6, 18, 54', '2, 6, 18, 54'], [['2, 5, 8, 11', '2, 5, 8, 11'], ['2, 4, 8, 16', '2, 4, 8, 16'], ['3, 6, 9, 12', '3, 6, 9, 12']], ['2 × 3 = 6, 6 × 3 = 18, 18 × 3 = 54.', '2 × 3 = 6, 6 × 3 = 18, 18 × 3 = 54.']),
    k(2, ['1, 2, 4, 8, 16, … Wat kom volgende?', '1, 2, 4, 8, 16, … What comes next?'], ['32', '32'], [['24', '24'], ['31', '31'], ['20', '20']], ['Elke term is die dubbel van die vorige: 16 × 2 = 32.', 'Each term is double the previous one: 16 × 2 = 32.']),
    k(2, ['In die patroon 4, 7, 10, 13, … watter getal kom NIE voor nie?', 'In the pattern 4, 7, 10, 13, … which number does NOT appear?'], ['21', '21'], [['22', '22'], ['25', '25'], ['28', '28']], ['Die terme is 4 + 3 × (0, 1, 2 …): 22, 25 en 28 kom voor. 21 sou nodig hê dat 3 × k = 17.', 'The terms are 4 + 3 × (0, 1, 2 …): 22, 25 and 28 appear. 21 would need 3 × k = 17.']),
    k(2, ['3, __, 11, 15. Watter getal ontbreek?', '3, __, 11, 15. Which number is missing?'], ['7', '7'], [['5', '5'], ['6', '6'], ['8', '8']], ['Die verskil is 4: 3 + 4 = 7.', 'The difference is 4: 3 + 4 = 7.']),
    k(3, ['Die patroon begin 4, 7, 10. Wat is die 10de getal?', 'The pattern starts 4, 7, 10. What is the 10th number?'], ['31', '31'], [['30', '30'], ['34', '34'], ['37', '37']], ['4 + 9 × 3 = 31: daar is 9 spronge van die 1ste na die 10de term.', '4 + 9 × 3 = 31: there are 9 jumps from the 1st to the 10th term.']),
    k(3, ['Wat is die 20ste term van 5, 8, 11, 14, …?', 'What is the 20th term of 5, 8, 11, 14, …?'], ['62', '62'], [['65', '65'], ['60', '60'], ['59', '59']], ['5 + 19 × 3 = 5 + 57 = 62.', '5 + 19 × 3 = 5 + 57 = 62.']),
    k(3, ['2, 5, 10, 17, 26, … Wat kom volgende?', '2, 5, 10, 17, 26, … What comes next?'], ['37', '37'], [['35', '35'], ['36', '36'], ['38', '38']], ['Die spronge is 3, 5, 7, 9, so die volgende sprong is 11: 26 + 11 = 37.', 'The jumps are 3, 5, 7, 9, so the next jump is 11: 26 + 11 = 37.']),
    k(3, ['1, 3, 6, 10, 15, … Wat kom volgende?', '1, 3, 6, 10, 15, … What comes next?'], ['21', '21'], [['20', '20'], ['19', '19'], ['25', '25']], ['Die spronge is 2, 3, 4, 5 en dan 6: 15 + 6 = 21.', 'The jumps are 2, 3, 4, 5 and then 6: 15 + 6 = 21.']),
    k(3, ['Lerato sê die reël van 2, 4, 8, 14 is “vermenigvuldig met 2”. Waarom is sy verkeerd?', 'Lerato says the rule of 2, 4, 8, 14 is “multiply by 2”. Why is she wrong?'], ['8 × 2 = 16, nie 14 nie: die reël moet vir elke stap werk.', '8 × 2 = 16, not 14: the rule must work for every step.'], [['Die reël moes “tel 2 by” wees.', 'The rule should have been “add 2”.'], ['2 × 2 is 4, dus is sy tog reg.', '2 × 2 is 4, so she is right after all.'], ['Patrone kan nie met 2 vermenigvuldig nie.', 'Patterns cannot multiply by 2.']], ['Die spronge is 2, 4, 6, so die reël is “tel 2, dan 4, dan 6 by”.', 'The jumps are 2, 4, 6, so the rule is “add 2, then 4, then 6”.']),
    k(3, ['100, 93, 86, 79, … Wat is die 10de term?', '100, 93, 86, 79, … What is the 10th term?'], ['37', '37'], [['30', '30'], ['44', '44'], ['23', '23']], ['100 − 9 × 7 = 100 − 63 = 37.', '100 − 9 × 7 = 100 − 63 = 37.']),
    k(4, ['Sipho spaar R20 in week 1, R35 in week 2 en R50 in week 3. Hoeveel spaar hy in week 10 as die patroon aanhou?', 'Sipho saves R20 in week 1, R35 in week 2 and R50 in week 3. How much does he save in week 10 if the pattern continues?'], ['R155', 'R155'], [['R170', 'R170'], ['R150', 'R150'], ['R135', 'R135']], ['R20 + 9 × R15 = R20 + R135 = R155.', 'R20 + 9 × R15 = R20 + R135 = R155.']),
    k(4, ['Die reël is “vermenigvuldig die posisie met 4 en tel 3 by”. Wat is die 8ste term?', 'The rule is “multiply the position by 4 and add 3”. What is the 8th term?'], ['35', '35'], [['32', '32'], ['36', '36'], ['12', '12']], ['4 × 8 = 32 en 32 + 3 = 35.', '4 × 8 = 32 and 32 + 3 = 35.']),
    k(4, ['Die patroon 5, 12, 19, 26, … tel 7 by. Is 110 in die patroon?', 'The pattern 5, 12, 19, 26, … adds 7. Is 110 in the pattern?'], ['Ja, want 110 − 5 = 105 = 15 × 7', 'Yes, because 110 − 5 = 105 = 15 × 7'], [['Nee, want 110 is nie ŉ veelvoud van 7 nie', 'No, because 110 is not a multiple of 7'], ['Nee, want al die terme is onewe', 'No, because all the terms are odd'], ['Ja, want 110 eindig op 0', 'Yes, because 110 ends in 0']], ['Jy moet 15 spronge van 5 af neem: 5 + 15 × 7 = 110 (die 16de term).', 'You take 15 jumps from 5: 5 + 15 × 7 = 110 (the 16th term).']),
    k(4, ['Die vierkantgetalle is 1, 4, 9, 16, … Hoeveel kolletjies het die 12de een?', 'The square numbers are 1, 4, 9, 16, … How many dots does the 12th one have?'], ['144', '144'], [['24', '24'], ['132', '132'], ['121', '121']], ['12 × 12 = 144.', '12 × 12 = 144.']),
    k(4, ['Patroon A: 5, 10, 15, … en patroon B: 3, 6, 9, … Wat is die kleinste getal wat in albei voorkom?', 'Pattern A: 5, 10, 15, … and pattern B: 3, 6, 9, … What is the smallest number that appears in both?'], ['15', '15'], [['5', '5'], ['9', '9'], ['30', '30']], ['A bevat veelvoude van 5 en B veelvoude van 3. Die kleinste in albei is 15.', 'A has multiples of 5 and B has multiples of 3. The smallest in both is 15.']),
    k(5, ['3, 4, 6, 9, 13, … Wat kom volgende?', '3, 4, 6, 9, 13, … What comes next?'], ['18', '18'], [['17', '17'], ['19', '19'], ['16', '16']], ['Die spronge is 1, 2, 3, 4 en dan 5: 13 + 5 = 18.', 'The jumps are 1, 2, 3, 4 and then 5: 13 + 5 = 18.']),
    k(5, ['Wat is die 6de term van 2, 6, 18, 54, …?', 'What is the 6th term of 2, 6, 18, 54, …?'], ['486', '486'], [['162', '162'], ['324', '324'], ['432', '432']], ['5de = 54 × 3 = 162; 6de = 162 × 3 = 486.', '5th = 54 × 3 = 162; 6th = 162 × 3 = 486.']),
    k(5, ['Die reël is “verdubbel en trek 1 af”. Die patroon begin 3, 5, 9, 17. Wat kom volgende?', 'The rule is “double and subtract 1”. The pattern starts 3, 5, 9, 17. What comes next?'], ['33', '33'], [['25', '25'], ['34', '34'], ['31', '31']], ['17 × 2 = 34 en 34 − 1 = 33. (Die spronge 2, 4, 8, 16 verdubbel ook.)', '17 × 2 = 34 and 34 − 1 = 33. (The jumps 2, 4, 8, 16 also double.)']),
  ],
};

// ───────────────────────── Unit 15: flow diagrams and tables ─────────────────────────

const MACHINE = `<path d="M20 135 H110 V120 L150 150 L110 180 V165 H20Z" fill="#ffe3b5" ${ST} stroke-linejoin="round"/>
<rect x="150" y="70" width="110" height="160" rx="14" fill="#cfe8f7" ${ST}/>
<g fill="#ffffff" ${ST}><circle cx="188" cy="118" r="20"/><circle cx="226" cy="168" r="26"/></g>
<g fill="#9ad0f5" ${ST}><circle cx="188" cy="118" r="7"/><circle cx="226" cy="168" r="9"/></g>
<path d="M260 135 H350 V120 L390 150 L350 180 V165 H260Z" fill="#c8f0c0" ${ST} stroke-linejoin="round"/>
<g fill="#fff3d6" ${ST}><circle cx="60" cy="92" r="22"/><circle cx="340" cy="92" r="22" fill="#ffffff" stroke-dasharray="5 4"/></g>
<path d="M60 116 V128M340 116 V128" stroke="#333" stroke-width="2"/>`;
const TABLE = (() => {
  let s = `<rect x="60" y="30" width="280" height="40" fill="#cfe8f7" ${ST}/><path d="M200 30 V270" ${ST}/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="60" y="${70 + i * 40}" width="280" height="40" fill="${i === 3 ? '#ffe3b5' : '#ffffff'}" ${ST}/>`;
  s += `<path d="M200 30 V270" ${ST}/>`;
  return s;
})();

const U15: Unit = {
  id: 'maths-flow-diagrams',
  title: B('Vloeidiagramme en tabelle', 'Flow diagrams and tables'),
  blurb: B('ŉ Getalmasjien wat jou getalle in iets anders verander, kan jy sy geheim raai?', 'A number machine turns your numbers into something else. Can you guess its secret?'),
  pic: 'gear',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Input and output values' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Input and output values' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Input and output values' }],
  pages: [
    {
      title: B('Die reëlmasjien', 'The rule machine'),
      text: B(
        'Dink aan ŉ masjien. Jy stop ŉ getal in (die inset), die masjien volg ŉ reël, en ŉ ander getal kom uit (die uitset).\n\nGestel die reël is “× 3, dan + 2”. Inset 4: 4 × 3 = 12, en 12 + 2 = 14. Die uitset is 14.\n\nDie volgorde is belangrik: eers × 3, dan + 2. As jy eers 2 optel, kry jy ŉ ander antwoord.',
        'Think of a machine. You put a number in (the input), the machine follows a rule, and another number comes out (the output).\n\nSuppose the rule is “× 3, then + 2”. Input 4: 4 × 3 = 12, and 12 + 2 = 14. The output is 14.\n\nThe order matters: first × 3, then + 2. If you add 2 first, you get a different answer.',
      ),
      diagram: {
        svg: MACHINE,
        parts: [
          { id: 'in', x: 60, y: 92, name: B('Inset', 'Input'), info: B('Die getal wat in die masjien gaan, bv. 4.', 'The number that goes into the machine, e.g. 4.') },
          { id: 'chute', x: 90, y: 150, name: B('Invoerpyp', 'Input chute'), info: B('Die inset gaan hier in.', 'The input goes in here.') },
          { id: 'rule', x: 205, y: 143, name: B('Die reël', 'The rule'), info: B('Hier gebeur die rekenwerk: × 3, dan + 2.', 'The sum is done here: × 3, then + 2.') },
          { id: 'outchute', x: 320, y: 150, name: B('Uitvoerpyp', 'Output chute'), info: B('Die antwoord kom hier uit.', 'The answer comes out here.') },
          { id: 'out', x: 340, y: 92, name: B('Uitset', 'Output'), info: B('Die antwoord van die masjien: 14 vir inset 4.', 'The machine’s answer: 14 for input 4.') },
        ],
      },
    },
    {
      title: B('Tabelle', 'Tables'),
      text: B(
        'Wanneer ons baie insette probeer, skryf ons dit in ŉ tabel. Elke ry wys een inset en sy uitset.\n\nBy die reël “× 3, dan + 2”: inset 1 gee 5, inset 2 gee 8, inset 3 gee 11, inset 4 gee 14. Kyk: die uitsette gaan elke keer 3 op, want ons vermenigvuldig met 3.\n\nŉ Tabel help jou om patrone te sien en die reël te raai.',
        'When we try many inputs, we write them in a table. Each row shows one input and its output.\n\nFor the rule “× 3, then + 2”: input 1 gives 5, input 2 gives 8, input 3 gives 11, input 4 gives 14. Look: the outputs go up by 3 each time, because we multiply by 3.\n\nA table helps you to see patterns and to guess the rule.',
      ),
      diagram: {
        svg: TABLE,
        parts: [
          { id: 'inh', x: 130, y: 50, name: B('Inset-kolom', 'Input column'), info: B('Die getalle wat ons in die masjien stop: 1, 2, 3, 4 …', 'The numbers we put into the machine: 1, 2, 3, 4 …') },
          { id: 'outh', x: 270, y: 50, name: B('Uitset-kolom', 'Output column'), info: B('Wat uitkom: 5, 8, 11, 14 …', 'What comes out: 5, 8, 11, 14 …') },
          { id: 'row', x: 130, y: 170, name: B('Een ry', 'One row'), info: B('Die oranje ry is een paar: inset 4 gee uitset 14.', 'The orange row is one pair: input 4 gives output 14.') },
          { id: 'step', x: 270, y: 130, name: B('Sprong', 'Step'), info: B('Die uitsette styg met 3 elke keer: dit sê vir ons dat die reël × 3 bevat.', 'The outputs rise by 3 each time: that tells us the rule contains × 3.') },
        ],
      },
    },
    {
      title: B('Werk agtertoe', 'Working backwards'),
      text: B(
        'Wat as jy die uitset ken en die inset soek? Draai die masjien om en gebruik die teenoorgestelde bewerkings, in die omgekeerde volgorde.\n\nReël: “× 4, dan + 2”, uitset 62. Draai om: eers − 2 (62 − 2 = 60), dan ÷ 4 (60 ÷ 4 = 15). Die inset was 15.\n\nKontroleer deur vorentoe te werk: 15 × 4 = 60, 60 + 2 = 62 ✓.',
        'What if you know the output and want the input? Run the machine backwards and use the opposite operations, in the reverse order.\n\nRule: “× 4, then + 2”, output 62. Reverse: first − 2 (62 − 2 = 60), then ÷ 4 (60 ÷ 4 = 15). The input was 15.\n\nCheck by going forwards: 15 × 4 = 60, 60 + 2 = 62 ✓.',
      ),
      pic: 'counterclockwise-arrows-button',
    },
    {
      title: B('Raai die reël', 'Finding the rule'),
      text: B(
        'Kry jy net die tabel en nie die reël nie? Kyk eers hoeveel die uitsette per stap verander.\n\nInset 1, 2, 3, 4 gee 5, 9, 13, 17. Die uitsette gaan 4 op, so die reël begin met “× 4”. Vir inset 1: 1 × 4 = 4, maar die uitset is 5, so “+ 1” is nodig. Reël: × 4, dan + 1.\n\nToets die reël op elke ry. Vir inset 10: 10 × 4 + 1 = 41.',
        'Do you have only the table and not the rule? First look at how much the outputs change per step.\n\nInputs 1, 2, 3, 4 give 5, 9, 13, 17. The outputs go up by 4, so the rule starts with “× 4”. For input 1: 1 × 4 = 4, but the output is 5, so “+ 1” is needed. Rule: × 4, then + 1.\n\nTest the rule on every row. For input 10: 10 × 4 + 1 = 41.',
      ),
      pic: 'magnifying-glass-tilted-left',
    },
    {
      title: B('Dieselfde reël, ander skryfwyse', 'The same rule, written in different ways'),
      text: B(
        'ŉ Reël kan op baie maniere geskryf word: in woorde, as vloeidiagram, in ŉ tabel of as getallesin.\n\n“Vermenigvuldig met 4 en tel 1 by” is dieselfde as die getallesin 4 × n + 1. Hier is n ŉ letter wat vir enige inset staan. As n = 10, is 4 × 10 + 1 = 41.\n\nŉ Reël soos 3 × n + 1 pas by die tabel: 2 → 7, 3 → 10, 4 → 13. n + 5 sou 2 → 7 gee, maar 3 → 8, so dit pas nie.',
        'A rule can be written in many ways: in words, as a flow diagram, in a table, or as a number sentence.\n\n“Multiply by 4 and add 1” is the same as the number sentence 4 × n + 1. Here n is a letter that stands for any input. If n = 10, then 4 × 10 + 1 = 41.\n\nA rule like 3 × n + 1 fits the table: 2 → 7, 3 → 10, 4 → 13. n + 5 would give 2 → 7, but 3 → 8, so it does not fit.',
      ),
      pic: 'input-latin-letters',
      fun: B('Ada Lovelace het in 1843 die eerste rekenaarprogram geskryf. Dit is ook net ŉ lys reëls vir ŉ masjien!', 'In 1843 Ada Lovelace wrote the first computer program. It is also just a list of rules for a machine!'),
    },
  ],
  asks: [
    k(1, ['Die reël is “× 3, dan + 2”. Wat is die uitset vir inset 4?', 'The rule is “× 3, then + 2”. What is the output for input 4?'], ['14', '14'], [['12', '12'], ['18', '18'], ['10', '10']], ['4 × 3 = 12 en 12 + 2 = 14.', '4 × 3 = 12 and 12 + 2 = 14.']),
    k(1, ['ŉ Masjien tel 5 by. Inset 8. Wat is die uitset?', 'A machine adds 5. Input 8. What is the output?'], ['13', '13'], [['3', '3'], ['40', '40'], ['14', '14']], ['8 + 5 = 13.', '8 + 5 = 13.']),
    k(1, ['Hoe noem ons die getal wat in ŉ reëlmasjien ingaan?', 'What do we call the number that goes into a rule machine?'], ['Die inset', 'The input'], [['Die uitset', 'The output'], ['Die reël', 'The rule'], ['Die tabel', 'The table']], ['Inset = in; uitset = uit.', 'Input goes in; output comes out.']),
    k(1, ['ŉ Masjien verdubbel. Inset 9. Uitset?', 'A machine doubles. Input 9. Output?'], ['18', '18'], [['11', '11'], ['99', '99'], ['81', '81']], ['9 × 2 = 18.', '9 × 2 = 18.']),
    k(2, ['Die reël is “× 3, dan + 2”. Wat is die uitset vir inset 7?', 'The rule is “× 3, then + 2”. What is the output for input 7?'], ['23', '23'], [['21', '21'], ['27', '27'], ['30', '30']], ['7 × 3 = 21 en 21 + 2 = 23. Wie eers 2 optel, kry (7 + 2) × 3 = 27.', '7 × 3 = 21 and 21 + 2 = 23. Adding 2 first gives (7 + 2) × 3 = 27.']),
    k(2, ['Tabel: inset 1, 2, 3 gee uitset 4, 5, 6. Wat is die uitset vir inset 10?', 'Table: inputs 1, 2, 3 give outputs 4, 5, 6. What is the output for input 10?'], ['13', '13'], [['14', '14'], ['30', '30'], ['12', '12']], ['Die reël is + 3: 10 + 3 = 13.', 'The rule is + 3: 10 + 3 = 13.']),
    k(2, ['Reël: “× 4, dan − 1”. Inset 5. Uitset?', 'Rule: “× 4, then − 1”. Input 5. Output?'], ['19', '19'], [['20', '20'], ['16', '16'], ['24', '24']], ['5 × 4 = 20 en 20 − 1 = 19.', '5 × 4 = 20 and 20 − 1 = 19.']),
    k(2, ['ŉ Masjien tel 8 by en die uitset is 35. Wat was die inset?', 'A machine adds 8 and the output is 35. What was the input?'], ['27', '27'], [['43', '43'], ['26', '26'], ['35', '35']], ['Agtertoe: 35 − 8 = 27.', 'Backwards: 35 − 8 = 27.']),
    k(2, ['Watter bewerking maak “× 5” ongedaan?', 'Which operation undoes “× 5”?'], ['÷ 5', '÷ 5'], [['− 5', '− 5'], ['+ 5', '+ 5'], ['× 5', '× 5']], ['Deling is die teenoorgestelde van vermenigvuldiging.', 'Division is the opposite of multiplication.']),
    k(2, ['Inset 6, 7, 8 gee uitset 12, 14, 16. Wat is die reël?', 'Inputs 6, 7, 8 give outputs 12, 14, 16. What is the rule?'], ['× 2', '× 2'], [['+ 6', '+ 6'], ['× 3', '× 3'], ['+ 2', '+ 2']], ['6 × 2 = 12, 7 × 2 = 14, 8 × 2 = 16.', '6 × 2 = 12, 7 × 2 = 14, 8 × 2 = 16.']),
    k(3, ['Reël: “× 4, dan + 2”. Die uitset is 62. Wat was die inset?', 'Rule: “× 4, then + 2”. The output is 62. What was the input?'], ['15', '15'], [['14', '14'], ['16', '16'], ['248', '248']], ['Agtertoe: 62 − 2 = 60, dan 60 ÷ 4 = 15.', 'Backwards: 62 − 2 = 60, then 60 ÷ 4 = 15.']),
    k(3, ['Inset 1, 2, 3, 4 gee uitset 5, 9, 13, 17. Watter reël pas?', 'Inputs 1, 2, 3, 4 give outputs 5, 9, 13, 17. Which rule fits?', ], ['× 4, dan + 1', '× 4, then + 1'], [['× 5', '× 5'], ['× 4, dan + 4', '× 4, then + 4'], ['+ 4', '+ 4']], ['1 × 4 + 1 = 5, 2 × 4 + 1 = 9, 3 × 4 + 1 = 13 …', '1 × 4 + 1 = 5, 2 × 4 + 1 = 9, 3 × 4 + 1 = 13 …']),
    k(3, ['Gebruik die reël “× 4, dan + 1”. Wat is die uitset vir inset 10?', 'Use the rule “× 4, then + 1”. What is the output for input 10?'], ['41', '41'], [['40', '40'], ['44', '44'], ['14', '14']], ['10 × 4 = 40 en 40 + 1 = 41.', '10 × 4 = 40 and 40 + 1 = 41.']),
    k(3, ['Watter getallesin pas by die tabel: 2 → 7, 3 → 10, 4 → 13?', 'Which number sentence matches the table: 2 → 7, 3 → 10, 4 → 13?'], ['3 × n + 1', '3 × n + 1'], [['n + 5', 'n + 5'], ['2 × n + 3', '2 × n + 3'], ['4 × n − 1', '4 × n − 1']], ['Toets elke ry: 3 × 2 + 1 = 7, 3 × 3 + 1 = 10, 3 × 4 + 1 = 13. Die ander werk net vir die eerste ry.', 'Test each row: 3 × 2 + 1 = 7, 3 × 3 + 1 = 10, 3 × 4 + 1 = 13. The others work only for the first row.']),
    k(3, ['Reël: “÷ 2, dan + 3”. Die uitset is 18. Wat was die inset?', 'Rule: “÷ 2, then + 3”. The output is 18. What was the input?'], ['30', '30'], [['42', '42'], ['12', '12'], ['21', '21']], ['Agtertoe: 18 − 3 = 15, dan 15 × 2 = 30.', 'Backwards: 18 − 3 = 15, then 15 × 2 = 30.']),
    k(3, ['Reël “× 3, dan + 2”. Nomsa kry 21 vir inset 5. Wat het sy verkeerd gedoen?', 'Rule “× 3, then + 2”. Nomsa gets 21 for input 5. What did she do wrong?'], ['Sy het eers 2 bygetel en toe met 3 vermenigvuldig.', 'She added 2 first and then multiplied by 3.'], [['Sy het afgetrek in plaas van opgetel.', 'She subtracted instead of adding.'], ['Sy het met 4 vermenigvuldig.', 'She multiplied by 4.'], ['Sy het niks verkeerd gedoen nie.', 'She did nothing wrong.']], ['Reg: 5 × 3 = 15, 15 + 2 = 17. Sy het (5 + 2) × 3 = 21 gedoen.', 'Correct: 5 × 3 = 15, 15 + 2 = 17. She did (5 + 2) × 3 = 21.']),
    k(4, ['ŉ Taxi-tarief is R10 plus R4 per kilometer. Reël: “× 4, dan + 10”. Wat kos 7 km?', 'A taxi fare is R10 plus R4 per kilometre. Rule: “× 4, then + 10”. What does 7 km cost?'], ['R38', 'R38'], [['R28', 'R28'], ['R68', 'R68'], ['R21', 'R21']], ['7 × 4 = 28 en 28 + 10 = 38.', '7 × 4 = 28 and 28 + 10 = 38.']),
    k(4, ['Masjien A: “× 2, dan + 3”. Masjien B: “+ 3, dan × 2”. Inset 5 in albei. Watter uitset is groter en met hoeveel?', 'Machine A: “× 2, then + 3”. Machine B: “+ 3, then × 2”. Input 5 in both. Which output is bigger and by how much?'], ['B, met 3', 'B, by 3'], [['A, met 3', 'A, by 3'], ['Hulle is gelyk', 'They are equal'], ['B, met 6', 'B, by 6']], ['A: 5 × 2 + 3 = 13. B: (5 + 3) × 2 = 16. 16 − 13 = 3.', 'A: 5 × 2 + 3 = 13. B: (5 + 3) × 2 = 16. 16 − 13 = 3.']),
    k(4, ['Inset 2, 5, 8 gee uitset 10, 22, 34. Wat is die reël?', 'Inputs 2, 5, 8 give outputs 10, 22, 34. What is the rule?'], ['× 4, dan + 2', '× 4, then + 2'], [['× 5', '× 5'], ['× 4, dan + 4', '× 4, then + 4'], ['× 3, dan + 4', '× 3, then + 4']], ['Insette gaan 3 op en uitsette 12 op, so “× 4”. 2 × 4 = 8, en 10 − 8 = 2.', 'Inputs go up by 3 and outputs by 12, so “× 4”. 2 × 4 = 8, and 10 − 8 = 2.']),
    k(4, ['Reël: “× 6, dan − 2”. Die uitset is 100. Wat was die inset?', 'Rule: “× 6, then − 2”. The output is 100. What was the input?'], ['17', '17'], [['16', '16'], ['18', '18'], ['102', '102']], ['Agtertoe: 100 + 2 = 102, dan 102 ÷ 6 = 17.', 'Backwards: 100 + 2 = 102, then 102 ÷ 6 = 17.']),
    k(4, ['Watter inset gee dieselfde uitset vir die reëls “+ 6” en “× 2”?', 'Which input gives the same output for the rules “+ 6” and “× 2”?'], ['6', '6'], [['3', '3'], ['12', '12'], ['2', '2']], ['6 + 6 = 12 en 6 × 2 = 12.', '6 + 6 = 12 and 6 × 2 = 12.']),
    k(5, ['Masjien: “verdubbel, tel 10 by, halveer”. Watter enkele reël doen dieselfde?', 'Machine: “double, add 10, halve”. Which single rule does the same job?'], ['Tel 5 by', 'Add 5'], [['Tel 10 by', 'Add 10'], ['× 2', '× 2'], ['Tel 7 by', 'Add 7']], ['Probeer 3: 3 × 2 = 6, 6 + 10 = 16, 16 ÷ 2 = 8 = 3 + 5. Halveer sny die 10 in 5.', 'Try 3: 3 × 2 = 6, 6 + 10 = 16, 16 ÷ 2 = 8 = 3 + 5. Halving turns the 10 into 5.']),
    k(5, ['Tabel: 1 → 2, 2 → 5, 3 → 8. Wat is die uitset vir inset 20?', 'Table: 1 → 2, 2 → 5, 3 → 8. What is the output for input 20?'], ['59', '59'], [['60', '60'], ['62', '62'], ['57', '57']], ['Die reël is “× 3, dan − 1”: 20 × 3 = 60, 60 − 1 = 59.', 'The rule is “× 3, then − 1”: 20 × 3 = 60, 60 − 1 = 59.']),
    k(5, ['Masjien “× 3, dan + 2” en masjien “× 2, dan + k” gee dieselfde uitset vir inset 4. Wat is k?', 'Machine “× 3, then + 2” and machine “× 2, then + k” give the same output for input 4. What is k?'], ['6', '6'], [['4', '4'], ['8', '8'], ['2', '2']], ['Eerste: 4 × 3 + 2 = 14. Tweede: 4 × 2 + k = 8 + k = 14, so k = 6.', 'First: 4 × 3 + 2 = 14. Second: 4 × 2 + k = 8 + k = 14, so k = 6.']),
  ],
};

// ───────────────────────── Unit 16: geometric patterns ─────────────────────────

const STICK = 'stroke="#c98a4b" stroke-width="7" stroke-linecap="round"';
const trianglesRow = (x0: number, yBottom: number, k: number, dx = 38, h = 56): string => {
  const P = (j: number): [number, number] => [x0 + dx * j, j % 2 === 0 ? yBottom : yBottom - h];
  let s = '';
  for (let j = 0; j <= k; j++) {
    const [a, b] = P(j);
    const [c, d] = P(j + 1);
    s += `<path d="M${a} ${b} L${c} ${d}" ${STICK} fill="none"/>`;
  }
  for (let j = 0; j + 2 <= k + 1; j++) {
    const [a, b] = P(j);
    const [c, d] = P(j + 2);
    s += `<path d="M${a} ${b} L${c} ${d}" ${STICK} fill="none"/>`;
  }
  return s;
};
const TRI_PATTERN = `${trianglesRow(40, 90, 1)}${trianglesRow(40, 170, 2)}${trianglesRow(40, 250, 3)}`;
const squaresRow = (x0: number, yTop: number, n: number, s = 46): string => {
  let out = '';
  for (let i = 0; i < n; i++) out += `<path d="M${x0 + i * s} ${yTop} H${x0 + (i + 1) * s}M${x0 + i * s} ${yTop + s} H${x0 + (i + 1) * s}" ${STICK} fill="none"/>`;
  for (let i = 0; i <= n; i++) out += `<path d="M${x0 + i * s} ${yTop} V${yTop + s}" ${STICK} fill="none"/>`;
  return out;
};
const SQ_PATTERN = `${squaresRow(40, 30, 1)}${squaresRow(40, 110, 2)}${squaresRow(40, 190, 3)}`;
const triDots = (ox: number, n: number, sp: number, col: string): string => {
  let s = '';
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) s += `<circle cx="${r1(ox + (j - i / 2) * sp)}" cy="${240 - (n - 1 - i) * sp * 0.87}" r="9" fill="${col}" ${ST}/>`;
  return s;
};
const DOT_TRI = `${triDots(50, 1, 34, '#f7b267')}${triDots(120, 2, 34, '#9ad0f5')}${triDots(200, 3, 34, '#b5e48c')}${triDots(330, 4, 34, '#ffadad')}`;

const U16: Unit = {
  id: 'maths-geometric-patterns',
  title: B('Meetkundige patrone', 'Geometric patterns'),
  blurb: B('Vuurhoutjies, teëls en kolletjies: sê vooruit hoeveel jy by stap 50 nodig het.', 'Matchsticks, tiles and dots: predict how many you need at step 50.'),
  pic: 'triangular-ruler',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Mathematics', topic: 'Geometric patterns' }, { grade: 5, term: 4, subject: 'Mathematics', topic: 'Geometric patterns' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Geometric patterns' }],
  pages: [
    {
      title: B('ŉ Patroon van vorms wat groei', 'A pattern of shapes that grows'),
      text: B(
        'Ons kan met vuurhoutjies driehoeke in ŉ ry bou. Een driehoek het 3 vuurhoutjies. Twee driehoeke wat ŉ sy deel, het 5. Drie het 7.\n\nTel elke keer hoeveel vuurhoutjies nodig is. Elke nuwe driehoek voeg net 2 vuurhoutjies by, want dit deel een sy met die vorige driehoek. Die telling is dus 3, 5, 7, 9, 11 …',
        'We can build triangles in a row with matchsticks. One triangle has 3 matchsticks. Two triangles that share a side have 5. Three have 7.\n\nEach time, count how many matchsticks are needed. Every new triangle adds only 2 matchsticks, because it shares one side with the previous triangle. So the counts are 3, 5, 7, 9, 11 …',
      ),
      diagram: {
        svg: TRI_PATTERN,
        parts: [
          { id: 's1', x: 59, y: 62, name: B('Stap 1: 3 vuurhoutjies', 'Step 1: 3 matchsticks'), info: B('Een driehoek het 3 sye.', 'One triangle has 3 sides.') },
          { id: 's2', x: 59, y: 142, name: B('Stap 2: 5 vuurhoutjies', 'Step 2: 5 matchsticks'), info: B('Twee driehoeke: 2 nuwe vuurhoutjies by die eerste 3.', 'Two triangles: 2 new matchsticks added to the first 3.') },
      { id: 's3', x: 59, y: 222, name: B('Stap 3: 7 vuurhoutjies', 'Step 3: 7 matchsticks'), info: B('Drie driehoeke: weer 2 by.', 'Three triangles: 2 more.') },
          { id: 'shared', x: 97, y: 222, name: B('Gedeelde sy', 'Shared side'), info: B('Hierdie vuurhoutjie behoort aan twee driehoeke, maar ons tel dit net een keer.', 'This matchstick belongs to two triangles, but we count it only once.') },
        ],
      },
    },
    {
      title: B('Tel en skryf in ŉ tabel', 'Count and record in a table'),
      text: B(
        'Skryf die tellings in ŉ tabel:\n\nDriehoeke: 1, 2, 3, 4, 5\nVuurhoutjies: 3, 5, 7, 9, 11\n\nDie verskil is altyd 2. Dit beteken die reël het “2 × aantal driehoeke” in. Vir 1 driehoek is 2 × 1 = 2, maar ons het 3, so ons tel 1 by: vuurhoutjies = 2 × n + 1, waar n die aantal driehoeke is.',
        'Write the counts in a table:\n\nTriangles: 1, 2, 3, 4, 5\nMatchsticks: 3, 5, 7, 9, 11\n\nThe difference is always 2. That means the rule has “2 × number of triangles” in it. For 1 triangle 2 × 1 = 2, but we have 3, so we add 1: matchsticks = 2 × n + 1, where n is the number of triangles.',
      ),
      pic: 'memo',
    },
    {
      title: B('Voorspel verder', 'Predicting further'),
      text: B(
        'Met die reël 2 × n + 1 hoef jy nie meer vuurhoutjies te tel nie.\n\n10 driehoeke: 2 × 10 + 1 = 21 vuurhoutjies.\n50 driehoeke: 2 × 50 + 1 = 101.\n\nOm agtertoe te werk: hoeveel driehoeke maak 41 vuurhoutjies? 41 − 1 = 40, en 40 ÷ 2 = 20 driehoeke.\n\nPasop vir ŉ slim fout: 10 driehoeke is nie 3 × 10 = 30 vuurhoutjies nie, want hulle deel sye.',
        'With the rule 2 × n + 1 you no longer need to count matchsticks.\n\n10 triangles: 2 × 10 + 1 = 21 matchsticks.\n50 triangles: 2 × 50 + 1 = 101.\n\nTo work backwards: how many triangles use 41 matchsticks? 41 − 1 = 40, and 40 ÷ 2 = 20 triangles.\n\nWatch out for a sneaky mistake: 10 triangles is not 3 × 10 = 30 matchsticks, because they share sides.',
      ),
      pic: 'crystal-ball',
    },
    {
      title: B('Vierkante in ŉ ry', 'Squares in a row'),
      text: B(
        'Nou vierkante in ŉ ry. 1 vierkant het 4 vuurhoutjies, 2 vierkante het 7, 3 het 10.\n\nElke nuwe vierkant voeg 3 vuurhoutjies by (bo, onder en een sy). Die reël is 3 × n + 1. Vir 10 vierkante: 3 × 10 + 1 = 31.\n\nAs die vierkante nie sye gedeel het nie, sou 10 vierkante 40 vuurhoutjies nodig gehad het. Deel spaar 9.',
        'Now squares in a row. 1 square has 4 matchsticks, 2 squares have 7, 3 have 10.\n\nEach new square adds 3 matchsticks (top, bottom and one side). The rule is 3 × n + 1. For 10 squares: 3 × 10 + 1 = 31.\n\nIf the squares did not share sides, 10 squares would need 40 matchsticks. Sharing saves 9.',
      ),
      diagram: {
        svg: SQ_PATTERN,
        parts: [
          { id: 'q1', x: 63, y: 53, name: B('Stap 1: 4', 'Step 1: 4'), info: B('Een vierkant: 4 vuurhoutjies.', 'One square: 4 matchsticks.') },
          { id: 'q2', x: 86, y: 133, name: B('Stap 2: 7', 'Step 2: 7'), info: B('Twee vierkante: 4 + 3 = 7.', 'Two squares: 4 + 3 = 7.') },
          { id: 'q3', x: 109, y: 213, name: B('Stap 3: 10', 'Step 3: 10'), info: B('Drie vierkante: 7 + 3 = 10.', 'Three squares: 7 + 3 = 10.') },
          { id: 'mid', x: 86, y: 213, name: B('Gedeelde sy', 'Shared side'), info: B('Die middelste vuurhoutjies word deur twee vierkante gedeel.', 'The middle matchsticks are shared by two squares.') },
        ],
      },
    },
    {
      title: B('Patrone waar die verskil groei', 'Patterns where the difference grows'),
      text: B(
        'Nie alle patrone styg ewe vinnig nie. Kolletjies in driehoeke: 1, 3, 6, 10. Die spronge is 2, 3, 4: elke keer een meer.\n\nDie 5de driehoek het 10 + 5 = 15 kolletjies, die 6de het 21. Die 10de het 1 + 2 + 3 + … + 10 = 55.\n\nHier help ŉ reël soos “2 × n + 1” nie. Skryf eerder die spronge neer en kyk hoe hulle groei.',
        'Not all patterns rise at the same speed. Dots in triangles: 1, 3, 6, 10. The jumps are 2, 3, 4: one more each time.\n\nThe 5th triangle has 10 + 5 = 15 dots, the 6th has 21. The 10th has 1 + 2 + 3 + … + 10 = 55.\n\nHere a rule like “2 × n + 1” does not help. Rather write down the jumps and see how they grow.',
      ),
      diagram: {
        svg: DOT_TRI,
        parts: [
          { id: 't1', x: 50, y: 240, name: B('1 kolletjie', '1 dot'), info: B('Die eerste driehoek.', 'The first triangle.') },
          { id: 't2', x: 120, y: 240, name: B('3 kolletjies', '3 dots'), info: B('1 + 2 = 3.', '1 + 2 = 3.') },
          { id: 't3', x: 200, y: 240, name: B('6 kolletjies', '6 dots'), info: B('1 + 2 + 3 = 6.', '1 + 2 + 3 = 6.') },
          { id: 't4', x: 330, y: 240, name: B('10 kolletjies', '10 dots'), info: B('1 + 2 + 3 + 4 = 10. Die verskil groei: 2, 3, 4.', '1 + 2 + 3 + 4 = 10. The difference grows: 2, 3, 4.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['1 driehoek het 3 vuurhoutjies, 2 saamgevoegde driehoeke het 5 en 3 het 7. Hoeveel vir 4?', '1 triangle needs 3 matchsticks, 2 joined triangles need 5 and 3 need 7. How many for 4?'], ['9', '9'], [['8', '8'], ['10', '10'], ['12', '12']], ['Elke driehoek voeg 2 by: 7 + 2 = 9.', 'Each triangle adds 2: 7 + 2 = 9.']),
    k(1, ['Hoeveel vuurhoutjies vir 5 driehoeke in ŉ ry?', 'How many matchsticks for 5 triangles in a row?'], ['11', '11'], [['10', '10'], ['13', '13'], ['15', '15']], ['3, 5, 7, 9, 11.', '3, 5, 7, 9, 11.']),
    k(1, ['Hoeveel vuurhoutjies voeg elke nuwe driehoek in die ry by?', 'How many matchsticks does each new triangle in the row add?'], ['2', '2'], [['1', '1'], ['3', '3'], ['5', '5']], ['Dit deel een sy met die vorige driehoek.', 'It shares one side with the previous triangle.']),
    k(1, ['Vierkante in ŉ ry: 1 vierkant = 4 vuurhoutjies, 2 = 7, 3 = 10. Hoeveel vir 4 vierkante?', 'Squares in a row: 1 square = 4 matchsticks, 2 = 7, 3 = 10. How many for 4 squares?'], ['13', '13'], [['12', '12'], ['14', '14'], ['16', '16']], ['Elke vierkant voeg 3 by: 10 + 3 = 13.', 'Each square adds 3: 10 + 3 = 13.']),
    k(2, ['Hoeveel vuurhoutjies vir 10 driehoeke in ŉ ry?', 'How many matchsticks for 10 triangles in a row?'], ['21', '21'], [['20', '20'], ['23', '23'], ['30', '30']], ['2 × 10 + 1 = 21.', '2 × 10 + 1 = 21.']),
    k(2, ['Watter reël gee die aantal vuurhoutjies vir n driehoeke in ŉ ry?', 'Which rule gives the number of matchsticks for n triangles in a row?'], ['2 × n + 1', '2 × n + 1'], [['3 × n', '3 × n'], ['n + 2', 'n + 2'], ['2 × n', '2 × n']], ['Dit werk: n = 1 gee 3, n = 2 gee 5, n = 3 gee 7.', 'It works: n = 1 gives 3, n = 2 gives 5, n = 3 gives 7.']),
    k(2, ['Stap 1 het 5 teëls, stap 2 het 8 en stap 3 het 11. Hoeveel teëls in stap 4?', 'Step 1 has 5 tiles, step 2 has 8 and step 3 has 11. How many tiles in step 4?'], ['14', '14'], [['13', '13'], ['15', '15'], ['17', '17']], ['Elke stap voeg 3 by: 11 + 3 = 14.', 'Each step adds 3: 11 + 3 = 14.']),
    k(2, ['Hoeveel vuurhoutjies vir 6 vierkante in ŉ ry?', 'How many matchsticks for 6 squares in a row?'], ['19', '19'], [['24', '24'], ['18', '18'], ['21', '21']], ['3 × 6 + 1 = 19.', '3 × 6 + 1 = 19.']),
    k(2, ['Kolletjies in driehoeke: 1, 3, 6, 10, … Hoeveel in die volgende een?', 'Dots in triangles: 1, 3, 6, 10, … How many in the next one?'], ['15', '15'], [['14', '14'], ['16', '16'], ['13', '13']], ['Die spronge is 2, 3, 4, dan 5: 10 + 5 = 15.', 'The jumps are 2, 3, 4, then 5: 10 + 5 = 15.']),
    k(2, ['Stap 1, 2, 3 het 4, 6, 8 teëls. Watter reël pas?', 'Steps 1, 2, 3 have 4, 6, 8 tiles. Which rule fits?'], ['2 × n + 2', '2 × n + 2'], [['2 × n', '2 × n'], ['n + 3', 'n + 3'], ['4 × n', '4 × n']], ['2 × 1 + 2 = 4, 2 × 2 + 2 = 6, 2 × 3 + 2 = 8.', '2 × 1 + 2 = 4, 2 × 2 + 2 = 6, 2 × 3 + 2 = 8.']),
    k(3, ['ŉ Ry driehoeke gebruik 41 vuurhoutjies. Hoeveel driehoeke is dit?', 'A row of triangles uses 41 matchsticks. How many triangles is that?'], ['20', '20'], [['21', '21'], ['19', '19'], ['40', '40']], ['41 − 1 = 40 en 40 ÷ 2 = 20.', '41 − 1 = 40 and 40 ÷ 2 = 20.']),
    k(3, ['Die reël is 3 × n + 1 vir vierkante in ŉ ry. Hoeveel vuurhoutjies vir 10 vierkante?', 'The rule is 3 × n + 1 for squares in a row. How many matchsticks for 10 squares?'], ['31', '31'], [['30', '30'], ['40', '40'], ['34', '34']], ['3 × 10 = 30, en 30 + 1 = 31.', '3 × 10 = 30, and 30 + 1 = 31.']),
    k(3, ['Watter patroon het ŉ konstante verskil?', 'Which pattern has a constant difference?'], ['Vuurhoutjies vir driehoeke: 3, 5, 7, 9', 'Matchsticks for triangles: 3, 5, 7, 9'], [['Kolletjies in driehoeke: 1, 3, 6, 10', 'Dots in triangles: 1, 3, 6, 10'], ['Vierkantgetalle: 1, 4, 9, 16', 'Square numbers: 1, 4, 9, 16'], ['Verdubbeling: 2, 4, 8, 16', 'Doubling: 2, 4, 8, 16']], ['3, 5, 7, 9 gaan elke keer 2 op. By die ander verander die sprong.', '3, 5, 7, 9 goes up by 2 each time. In the others the jump changes.']),
    k(3, ['Sam sê 10 driehoeke in ŉ ry het 30 vuurhoutjies, want 3 × 10. Wat is verkeerd?', 'Sam says 10 triangles in a row need 30 matchsticks, because 3 × 10. What is wrong?'], ['Die driehoeke deel sye, so die antwoord is 2 × 10 + 1 = 21.', 'The triangles share sides, so the answer is 2 × 10 + 1 = 21.'], [['Dit moes 3 × 10 + 1 = 31 wees.', 'It should have been 3 × 10 + 1 = 31.'], ['Dit moes 10 + 3 = 13 wees.', 'It should have been 10 + 3 = 13.'], ['Sam is reg.', 'Sam is right.']], ['3 × 10 sou net geld as die driehoeke los van mekaar lê.', '3 × 10 would only be right if the triangles were separate.']),
    k(3, ['Hoeveel kolletjies is daar in die 6de driehoek van die patroon 1, 3, 6, 10, …?', 'How many dots are in the 6th triangle of the pattern 1, 3, 6, 10, …?'], ['21', '21'], [['20', '20'], ['12', '12'], ['36', '36']], ['1 + 2 + 3 + 4 + 5 + 6 = 21.', '1 + 2 + 3 + 4 + 5 + 6 = 21.']),
    k(3, ['Die reël is 5 × n − 2 vir teëls in stap n. Hoeveel teëls in stap 8?', 'The rule is 5 × n − 2 for tiles in step n. How many tiles in step 8?'], ['38', '38'], [['40', '40'], ['30', '30'], ['46', '46']], ['5 × 8 = 40, en 40 − 2 = 38.', '5 × 8 = 40, and 40 − 2 = 38.']),
    k(4, ['ŉ Restaurant stoot vierkantige tafels in ŉ ry bymekaar. 1 tafel sit 4 mense, 2 tafels sit 6, 3 tafels sit 8. Hoeveel mense sit by 10 tafels?', 'A restaurant pushes square tables together in a row. 1 table seats 4 people, 2 tables seat 6, 3 tables seat 8. How many people sit at 10 tables?'], ['22', '22'], [['20', '20'], ['24', '24'], ['40', '40']], ['Die reël is 2 × n + 2: 2 × 10 + 2 = 22.', 'The rule is 2 × n + 2: 2 × 10 + 2 = 22.']),
    k(4, ['Dieselfde tafels: hoeveel tafels het jy nodig vir 30 mense?', 'The same tables: how many tables do you need for 30 people?'], ['14', '14'], [['15', '15'], ['13', '13'], ['28', '28']], ['2 × n + 2 = 30, so 2 × n = 28 en n = 14.', '2 × n + 2 = 30, so 2 × n = 28 and n = 14.']),
    k(4, ['Met 100 vuurhoutjies, hoeveel vierkante kan jy in ŉ ry bou (reël 3 × n + 1)?', 'With 100 matchsticks, how many squares can you build in a row (rule 3 × n + 1)?'], ['33', '33'], [['25', '25'], ['32', '32'], ['34', '34']], ['3 × 33 + 1 = 100 presies. (Vir 34 sou jy 103 nodig hê.)', '3 × 33 + 1 = 100 exactly. (For 34 you would need 103.)']),
    k(4, ['Hoeveel kolletjies het die 10de driehoek in die patroon 1, 3, 6, 10, …?', 'How many dots does the 10th triangle in the pattern 1, 3, 6, 10, … have?'], ['55', '55'], [['45', '45'], ['50', '50'], ['100', '100']], ['1 + 2 + 3 + … + 10 = 55.', '1 + 2 + 3 + … + 10 = 55.']),
    k(4, ['Stap 1 het 2 teëls, stap 2 het 6, stap 3 het 12, stap 4 het 20. Hoeveel in stap 5?', 'Step 1 has 2 tiles, step 2 has 6, step 3 has 12, step 4 has 20. How many in step 5?'], ['30', '30'], [['28', '28'], ['32', '32'], ['25', '25']], ['Die spronge is 4, 6, 8, 10: 20 + 10 = 30.', 'The jumps are 4, 6, 8, 10: 20 + 10 = 30.']),
    k(5, ['Patroon A het 3 × n teëls en patroon B het n + 8 teëls. By watter stap het hulle ewe veel?', 'Pattern A has 3 × n tiles and pattern B has n + 8 tiles. At which step do they have the same number?'], ['Stap 4', 'Step 4'], [['Stap 8', 'Step 8'], ['Stap 3', 'Step 3'], ['Stap 2', 'Step 2']], ['Stap 4: 3 × 4 = 12 en 4 + 8 = 12.', 'Step 4: 3 × 4 = 12 and 4 + 8 = 12.']),
    k(5, ['Die reël vir ŉ ry driehoeke is 2 × n + 1. Watter getal vuurhoutjies is onmoontlik?', 'The rule for a row of triangles is 2 × n + 1. Which number of matchsticks is impossible?'], ['50', '50'], [['41', '41'], ['99', '99'], ['7', '7']], ['2 × n + 1 is altyd onewe. 50 is ewe.', '2 × n + 1 is always odd. 50 is even.']),
    k(5, ['Tien vierkante in ŉ ry, deel sye. Hoeveel vuurhoutjies word gespaar teenoor 10 afsonderlike vierkante?', 'Ten squares in a row share sides. How many matchsticks are saved compared with 10 separate squares?'], ['9', '9'], [['10', '10'], ['8', '8'], ['30', '30']], ['Afsonderlik: 10 × 4 = 40. In ŉ ry: 31. 40 − 31 = 9.', 'Separate: 10 × 4 = 40. In a row: 31. 40 − 31 = 9.']),
  ],
};

// ───────────────────────── Unit 17: 2-D shapes ─────────────────────────

const poly = (cx: number, cy: number, r: number, n: number, col: string, rot = 0): string => {
  const pts = Array.from({ length: n }, (_, i) => pt(cx, cy, r, rot + (360 * i) / n).join(',')).join(' ');
  return `<polygon points="${pts}" fill="${col}" ${ST} stroke-linejoin="round"/>`;
};
const POLY_GALLERY = `${poly(80, 85, 52, 3, '#ffd6a5')}${poly(200, 85, 52, 4, '#fdffb6', 45)}${poly(320, 85, 52, 5, '#caffbf')}${poly(80, 215, 52, 6, '#9bf6ff', 30)}${poly(200, 215, 52, 7, '#bdb2ff')}${poly(320, 215, 52, 8, '#ffc6ff', 22.5)}`;
const CIRCLE_DIAGRAM = `<circle cx="200" cy="150" r="105" fill="#d6ecfa" ${ST}/><path d="M95 150 H305" stroke="#2e86c1" stroke-width="4"/><path d="M200 150 L${pt(200, 150, 105, 50)[0]} ${pt(200, 150, 105, 50)[1]}" stroke="#d9822b" stroke-width="4"/><circle cx="200" cy="150" r="6" fill="#333"/>`;

const U17: Unit = {
  id: 'maths-shapes-2d',
  title: B('2-D vorms en hul eienskappe', '2-D shapes and their properties'),
  blurb: B('Waarom het ŉ stopteken agt sye? En is elke vierkant ŉ reghoek?', 'Why does a stop sign have eight sides? And is every square a rectangle?'),
  pic: 'red-triangle-pointed-up',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Properties of 2-D shapes' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Properties of 2-D shapes' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Properties of 2-D shapes' }],
  pages: [
    {
      title: B('Veelhoeke en hul name', 'Polygons and their names'),
      text: B(
        'ŉ Veelhoek is ŉ plat vorm met net reguit sye wat heeltemal toe is. Die naam vertel hoeveel sye (en hoekpunte) dit het.\n\nDriehoek: 3. Vierhoek: 4. Vyfhoek: 5. Seshoek: 6. Sewehoek: 7. Agthoek: 8.\n\nŉ Veelhoek het altyd ewe veel sye as hoekpunte. ŉ Hoekpunt (hoek) is waar twee sye ontmoet.',
        'A polygon is a flat shape with only straight sides that is completely closed. The name tells how many sides (and corners) it has.\n\nTriangle: 3. Quadrilateral: 4. Pentagon: 5. Hexagon: 6. Heptagon: 7. Octagon: 8.\n\nA polygon always has as many sides as corners. A corner (vertex) is where two sides meet.',
      ),
      diagram: {
        svg: POLY_GALLERY,
        parts: [
          { id: 'tri', x: 80, y: 85, name: B('Driehoek (3)', 'Triangle (3)'), info: B('3 sye en 3 hoekpunte.', '3 sides and 3 corners.') },
          { id: 'quad', x: 200, y: 85, name: B('Vierhoek (4)', 'Quadrilateral (4)'), info: B('4 sye. Hierdie een is ŉ vierkant.', '4 sides. This one is a square.') },
          { id: 'pent', x: 320, y: 85, name: B('Vyfhoek (5)', 'Pentagon (5)'), info: B('5 ewe lang sye: ŉ gewone vyfhoek.', '5 equal sides: a regular pentagon.') },
          { id: 'hex', x: 80, y: 215, name: B('Seshoek (6)', 'Hexagon (6)'), info: B('Heuningkoek-selle is seshoeke!', 'Honeycomb cells are hexagons!') },
          { id: 'hept', x: 200, y: 215, name: B('Sewehoek (7)', 'Heptagon (7)'), info: B('7 sye en 7 hoekpunte.', '7 sides and 7 corners.') },
          { id: 'oct', x: 320, y: 215, name: B('Agthoek (8)', 'Octagon (8)'), info: B('8 sye. ŉ Stopteken is ŉ agthoek.', '8 sides. A stop sign is an octagon.') },
        ],
      },
    },
    {
      title: B('Gewone en ongewone veelhoeke', 'Regular and irregular polygons'),
      text: B(
        'In ŉ gewone (reëlmatige) veelhoek is alle sye ewe lank en alle hoeke ewe groot. Die vierkant en die gelyksydige driehoek is gewone veelhoeke. ŉ Gewone seshoek met sy van 5 cm het ŉ omtrek van 6 × 5 = 30 cm.\n\nAs die sye of hoeke nie almal gelyk is nie, is die veelhoek ongewoon (onreëlmatig). ŉ Huis-vormige vyfhoek met ŉ puntdak is ŉ voorbeeld.',
        'In a regular polygon all sides are equally long and all angles are equally big. The square and the equilateral triangle are regular polygons. A regular hexagon with sides of 5 cm has a perimeter of 6 × 5 = 30 cm.\n\nIf the sides or angles are not all equal, the polygon is irregular. A house-shaped pentagon with a pointed roof is an example.',
      ),
      pic: 'stop-sign',
    },
    {
      title: B('Vierhoeke: vierkant, reghoek, parallelogram', 'Quadrilaterals: square, rectangle, parallelogram'),
      text: B(
        'Reghoek: 4 reghoeke hoeke (90°), oorstaande sye ewe lank en ewewydig. Vierkant: ŉ reghoek met alle 4 sye ewe lank, dus is elke vierkant ŉ reghoek.\n\nParallelogram: oorstaande sye ewewydig en ewe lank, maar die hoeke is nie reghoeke nie. Ruit: 4 ewe lange sye, oorstaande sye ewewydig, nie reghoeke hoeke nie.\n\nEwewydig beteken die sye bly altyd ewe ver van mekaar en sal nooit ontmoet nie.',
        'Rectangle: 4 right angles (90°), opposite sides equal and parallel. Square: a rectangle with all 4 sides equal, so every square is a rectangle.\n\nParallelogram: opposite sides parallel and equal, but the angles are not right angles. Rhombus: 4 equal sides, opposite sides parallel, no right angles.\n\nParallel means the sides stay the same distance apart and never meet.',
      ),
      pic: 'black-large-square',
    },
    {
      title: B('Die sirkel', 'The circle'),
      text: B(
        'ŉ Sirkel het geen reguit sye of hoekpunte nie: dit het ŉ geboë lyn, die omtrek. Elke punt op die omtrek is ewe ver van die middelpunt.\n\nDie radius is die afstand van die middelpunt na die omtrek. Die middellyn (deursnee) gaan van een kant deur die middelpunt na die ander kant. Dit is twee radiusse lank: middellyn = 2 × radius.\n\nAs die middellyn 14 cm is, is die radius 7 cm.',
        'A circle has no straight sides or corners: it has one curved line, the circumference. Every point on the circumference is the same distance from the centre.\n\nThe radius is the distance from the centre to the circumference. The diameter goes from one side through the centre to the other side. It is two radii long: diameter = 2 × radius.\n\nIf the diameter is 14 cm, the radius is 7 cm.',
      ),
      diagram: {
        svg: CIRCLE_DIAGRAM,
        parts: [
          { id: 'centre', x: 200, y: 150, name: B('Middelpunt', 'Centre'), info: B('Die punt in die middel, ewe ver van die hele omtrek.', 'The point in the middle, the same distance from the whole circumference.') },
          { id: 'radius', x: pt(200, 150, 55, 50)[0], y: pt(200, 150, 55, 50)[1], name: B('Radius', 'Radius'), info: B('Van die middelpunt na die omtrek: die helfte van die middellyn.', 'From the centre to the circumference: half of the diameter.') },
          { id: 'diameter', x: 140, y: 150, name: B('Middellyn', 'Diameter'), info: B('Dwarsoor die middelpunt: 2 × radius. Dit is die langste reguit lyn in die sirkel.', 'Straight across through the centre: 2 × radius. It is the longest straight line in the circle.') },
          { id: 'circ', x: pt(200, 150, 105, 225)[0], y: pt(200, 150, 105, 225)[1], name: B('Omtrek', 'Circumference'), info: B('Die geboë lyn om die sirkel.', 'The curved line around the circle.') },
        ],
      },
    },
    {
      title: B('Klassifiseer vorms', 'Classifying shapes'),
      text: B(
        'Vorms word gegroepeer volgens hul sye en hoeke: reguit of geboë, hoeveel, ewe lank of nie, reghoeke hoeke of nie.\n\nDriehoeke: gelyksydig (3 gelyke sye), gelykbenig (2 gelyke sye), ongelyksydig (geen gelyke sye) en reghoekig (een reghoek).\n\nOm ŉ vorm te herken, vra: Hoeveel sye? Reguit of geboë? Almal gelyk? Is daar reghoeke? Ewewydige sye? Elke antwoord sluit sommige vorms uit.',
        'Shapes are grouped by their sides and angles: straight or curved, how many, equal in length or not, right angles or not.\n\nTriangles: equilateral (3 equal sides), isosceles (2 equal sides), scalene (no equal sides) and right-angled (one right angle).\n\nTo identify a shape, ask: How many sides? Straight or curved? All equal? Any right angles? Parallel sides? Each answer rules out some shapes.',
      ),
      pic: 'magnifying-glass-tilted-left',
      fun: B('Bye bou seshoekige selle omdat seshoeke sonder gapings aanmekaar pas en die minste was gebruik.', 'Bees build hexagonal cells because hexagons fit together with no gaps and use the least wax.'),
    },
  ],
  asks: [
    k(1, ['Hoeveel sye het ŉ sewehoek?', 'How many sides does a heptagon have?'], ['7', '7'], [['6', '6'], ['8', '8'], ['5', '5']], ['“Hepta” beteken sewe.', '“Hepta” means seven.']),
    k(1, ['ŉ Gewone agthoek het hoeveel ewe lang sye?', 'A regular octagon has how many equal sides?'], ['8', '8'], [['6', '6'], ['10', '10'], ['4', '4']], ['Agthoek = 8 sye; “gewoon” beteken almal ewe lank.', 'Octagon = 8 sides; “regular” means all are equal.']),
    k(1, ['Watter vorm het 5 sye?', 'Which shape has 5 sides?'], ['Vyfhoek', 'Pentagon'], [['Seshoek', 'Hexagon'], ['Vierhoek', 'Quadrilateral'], ['Driehoek', 'Triangle']], ['Penta = vyf.', 'Penta = five.']),
    k(1, ['Watter vorm het geen reguit sye nie: driehoek, seshoek, sirkel of vyfhoek?', 'Which shape has no straight sides: triangle, hexagon, circle or pentagon?'], ['Sirkel', 'Circle'], [['Driehoek', 'Triangle'], ['Seshoek', 'Hexagon'], ['Vyfhoek', 'Pentagon']], ['ŉ Sirkel het ŉ geboë omtrek.', 'A circle has a curved circumference.']),
    k(2, ['Hoeveel hoekpunte het ŉ seshoek?', 'How many corners does a hexagon have?'], ['6', '6'], [['5', '5'], ['7', '7'], ['8', '8']], ['ŉ Veelhoek het ewe veel hoekpunte as sye.', 'A polygon has as many corners as sides.']),
    k(2, ['Die middellyn van ŉ sirkel is 14 cm. Wat is die radius?', 'The diameter of a circle is 14 cm. What is the radius?'], ['7 cm', '7 cm'], [['28 cm', '28 cm'], ['14 cm', '14 cm'], ['21 cm', '21 cm']], ['Radius = middellyn ÷ 2.', 'Radius = diameter ÷ 2.']),
    k(2, ['Enige vorm met 4 reguit sye heet ŉ …', 'Any shape with 4 straight sides is called a …'], ['vierhoek', 'quadrilateral'], [['reghoek', 'rectangle'], ['vierkant', 'square'], ['viervlak', 'tetrahedron']], ['Reghoeke en vierkante is net spesiale vierhoeke.', 'Rectangles and squares are just special quadrilaterals.']),
    k(2, ['Die radius van ŉ sirkel is 9 cm. Wat is die middellyn?', 'The radius of a circle is 9 cm. What is the diameter?'], ['18 cm', '18 cm'], [['4,5 cm', '4,5 cm'], ['9 cm', '9 cm'], ['27 cm', '27 cm']], ['Middellyn = 2 × radius = 18 cm.', 'Diameter = 2 × radius = 18 cm.']),
    k(2, ['Watter vierhoek het altyd 4 reghoeke hoeke EN 4 ewe lang sye?', 'Which quadrilateral always has 4 right angles AND 4 equal sides?'], ['Vierkant', 'Square'], [['Reghoek', 'Rectangle'], ['Parallelogram', 'Parallelogram'], ['Ruit', 'Rhombus']], ['ŉ Reghoek het net oorstaande sye gelyk; ŉ ruit hoef nie reghoeke hoeke te hê nie.', 'A rectangle has only opposite sides equal; a rhombus need not have right angles.']),
    k(2, ['Wat beteken “gewone” (reëlmatige) veelhoek?', 'What does a “regular” polygon mean?'], ['Alle sye ewe lank en alle hoeke ewe groot', 'All sides equally long and all angles equally big'], [['Dit het 4 sye', 'It has 4 sides'], ['Dit het geen reghoeke hoeke nie', 'It has no right angles'], ['Alle sye het verskillende lengtes', 'All sides have different lengths']], ['Regulier beteken alles ewe.', '“Regular” means everything is equal.']),
    k(3, ['Watter vierhoek het oorstaande sye ewe lank en ewewydig, maar geen reghoeke hoeke nie?', 'Which quadrilateral has opposite sides equal and parallel but no right angles?'], ['Parallelogram', 'Parallelogram'], [['Reghoek', 'Rectangle'], ['Vierkant', 'Square'], ['Sirkel', 'Circle']], ['Reghoek en vierkant het reghoeke hoeke.', 'A rectangle and a square have right angles.']),
    k(3, ['Is elke vierkant ŉ reghoek?', 'Is every square a rectangle?'], ['Ja, want ŉ vierkant het 4 reghoeke hoeke en oorstaande sye gelyk.', 'Yes, because a square has 4 right angles and opposite sides equal.'], [['Nee, ŉ reghoek moet langer as wyd wees.', 'No, a rectangle must be longer than it is wide.'], ['Ja, maar net as die sy 5 cm is.', 'Yes, but only if the side is 5 cm.'], ['Nee, vierkante het 5 sye.', 'No, squares have 5 sides.']], ['ŉ Vierkant het al die reghoek-eienskappe plus gelyke sye.', 'A square has all the properties of a rectangle plus equal sides.']),
    k(3, ['ŉ Gewone seshoek het sye van 5 cm. Wat is sy omtrek?', 'A regular hexagon has sides of 5 cm. What is its perimeter?'], ['30 cm', '30 cm'], [['25 cm', '25 cm'], ['36 cm', '36 cm'], ['60 cm', '60 cm']], ['6 sye × 5 cm = 30 cm.', '6 sides × 5 cm = 30 cm.']),
    k(3, ['ŉ Driehoek met al drie sye ewe lank heet …', 'A triangle with all three sides equal is called …'], ['gelyksydig', 'equilateral'], [['gelykbenig', 'isosceles'], ['ongelyksydig', 'scalene'], ['reghoekig', 'right-angled']], ['Gelyksydig: drie gelyke sye.', 'Equilateral: three equal sides.']),
    k(3, ['Lindi sê ŉ reghoek en ŉ parallelogram is dieselfde, want albei het ewewydige sye. Wat mis sy?', 'Lindi says a rectangle and a parallelogram are the same because both have parallel sides. What is she missing?'], ['ŉ Reghoek het 4 reghoeke hoeke; ŉ parallelogram se hoeke is nie reghoeke nie.', 'A rectangle has 4 right angles; a parallelogram’s angles are not right angles.'], [['ŉ Reghoek het geen ewewydige sye nie.', 'A rectangle has no parallel sides.'], ['ŉ Parallelogram het 5 sye.', 'A parallelogram has 5 sides.'], ['Hulle is dieselfde, Lindi is reg.', 'They are the same, Lindi is right.']], ['Elke reghoek is ŉ parallelogram, maar die meeste parallelogramme is nie reghoeke nie.', 'Every rectangle is a parallelogram, but most parallelograms are not rectangles.']),
    k(3, ['ŉ Stopteken het agt ewe lang sye. Watter vorm is dit?', 'A stop sign has eight equal sides. Which shape is it?'], ['ŉ Gewone agthoek', 'A regular octagon'], [['ŉ Gewone seshoek', 'A regular hexagon'], ['ŉ Gewone sewehoek', 'A regular heptagon'], ['ŉ Gewone vyfhoek', 'A regular pentagon']], ['Agt sye gee ŉ agthoek.', 'Eight sides make an octagon.'], 'stop-sign'),
    k(4, ['Vier sirkels met radius 5 cm raak aan mekaar in ŉ reguit ry. Hoe lank is die ry?', 'Four circles with radius 5 cm touch each other in a straight row. How long is the row?'], ['40 cm', '40 cm'], [['20 cm', '20 cm'], ['30 cm', '30 cm'], ['50 cm', '50 cm']], ['Elke sirkel is 2 × 5 = 10 cm breed; 4 × 10 = 40 cm.', 'Each circle is 2 × 5 = 10 cm wide; 4 × 10 = 40 cm.']),
    k(4, ['ŉ Veelhoek het twee keer soveel sye as ŉ driehoek. Watter vorm is dit?', 'A polygon has twice as many sides as a triangle. Which shape is it?'], ['Seshoek', 'Hexagon'], [['Vyfhoek', 'Pentagon'], ['Agthoek', 'Octagon'], ['Vierhoek', 'Quadrilateral']], ['2 × 3 = 6 sye.', '2 × 3 = 6 sides.']),
    k(4, ['ŉ Gewone vyfhoek het ŉ omtrek van 35 cm. Hoe lank is elke sy?', 'A regular pentagon has a perimeter of 35 cm. How long is each side?'], ['7 cm', '7 cm'], [['5 cm', '5 cm'], ['6 cm', '6 cm'], ['30 cm', '30 cm']], ['35 ÷ 5 = 7.', '35 ÷ 5 = 7.']),
    k(4, ['Watter stelling is waar?', 'Which statement is true?'], ['Elke vierkant is ŉ reghoek.', 'Every square is a rectangle.'], [['Elke reghoek is ŉ vierkant.', 'Every rectangle is a square.'], ['Elke parallelogram het vier reghoeke hoeke.', 'Every parallelogram has four right angles.'], ['ŉ Sirkel is ŉ veelhoek met baie sye.', 'A circle is a polygon with many sides.']], ['Vierkante het alle reghoek-eienskappe. ŉ Sirkel het geen reguit sye nie, dus is dit nie ŉ veelhoek nie.', 'Squares have all the rectangle properties. A circle has no straight sides, so it is not a polygon.']),
    k(4, ['ŉ Vorm het 4 ewe lang sye en oorstaande sye ewewydig, maar sy hoeke is nie reghoeke nie. Wat is dit?', 'A shape has 4 equal sides and opposite sides parallel, but its angles are not right angles. What is it?'], ['Ruit', 'Rhombus'], [['Reghoek', 'Rectangle'], ['Vierkant', 'Square'], ['Sewehoek', 'Heptagon']], ['ŉ Vierkant het reghoeke hoeke en ŉ reghoek het nie 4 gelyke sye nie.', 'A square has right angles and a rectangle does not have 4 equal sides.']),
    k(5, ['ŉ Gewone agthoek word in driehoeke verdeel deur lyne van een hoekpunt na al die ander hoekpunte (nie die naburige nie) te trek. Hoeveel driehoeke?', 'A regular octagon is divided into triangles by drawing lines from one corner to all the other corners (not the neighbouring ones). How many triangles?'], ['6', '6'], [['8', '8'], ['7', '7'], ['4', '4']], ['Van een hoekpunt is daar 5 lyne na die ander hoekpunte; dit verdeel die agthoek in 6 driehoeke (agt min 2).', 'From one corner there are 5 lines to the other corners; this splits the octagon into 6 triangles (eight minus two).']),
    k(5, ['Sirkel A het ŉ middellyn van 20 cm. Sirkel B se radius is twee keer so lank as A se radius. Wat is B se middellyn?', 'Circle A has a diameter of 20 cm. Circle B’s radius is twice as long as A’s radius. What is B’s diameter?'], ['40 cm', '40 cm'], [['20 cm', '20 cm'], ['30 cm', '30 cm'], ['80 cm', '80 cm']], ['A se radius = 10 cm, B se radius = 20 cm, B se middellyn = 40 cm.', 'A’s radius = 10 cm, B’s radius = 20 cm, B’s diameter = 40 cm.']),
    k(5, ['Thandi sê: “ŉ Vierhoek met 4 gelyke sye moet ŉ vierkant wees.” Watter teenvoorbeeld bewys sy is verkeerd?', 'Thandi says: “A quadrilateral with 4 equal sides must be a square.” Which counter-example shows she is wrong?'], ['ŉ Ruit: 4 gelyke sye, maar nie reghoeke hoeke nie', 'A rhombus: 4 equal sides but no right angles'], [['ŉ Reghoek: oorstaande sye gelyk', 'A rectangle: opposite sides equal'], ['ŉ Sirkel: ŉ geboë lyn', 'A circle: one curved line'], ['ŉ Driehoek: 3 sye', 'A triangle: 3 sides']], ['ŉ Ruit het 4 gelyke sye maar kan skuins wees; dit is nie ŉ vierkant nie.', 'A rhombus has 4 equal sides but can lean over; it is not a square.']),
  ],
};

// ───────────────────────── Unit 18: 3-D objects, views and nets ─────────────────────────

const CUBE = `<path d="M110 140 L160 90 H260 L210 140Z" fill="#fdffb6" ${ST} stroke-linejoin="round"/>
<path d="M210 140 L260 90 V190 L210 240Z" fill="#9bf6ff" ${ST} stroke-linejoin="round"/>
<rect x="110" y="140" width="100" height="100" fill="#ffd6a5" ${ST}/>
<path d="M160 90 V190 H260M160 190 L110 240" stroke="#333" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
<g fill="#d9534f"><circle cx="110" cy="140" r="4"/><circle cx="210" cy="140" r="4"/><circle cx="110" cy="240" r="4"/><circle cx="210" cy="240" r="4"/><circle cx="160" cy="90" r="4"/><circle cx="260" cy="90" r="4"/><circle cx="260" cy="190" r="4"/><circle cx="160" cy="190" r="4"/></g>`;
const PRISM_PYRAMID = `<path d="M140 240 L90 170 L155 135 L205 205Z" fill="#bdb2ff" ${ST} stroke-linejoin="round"/>
<path d="M40 240 H140 L90 170Z" fill="#caffbf" ${ST} stroke-linejoin="round"/>
<path d="M40 240 L105 205 H205 M105 205 L155 135" stroke="#333" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
<path d="M260 240 H350 L320 110Z" fill="#ffc6ff" ${ST} stroke-linejoin="round"/>
<path d="M350 240 L380 200 L320 110Z" fill="#9bf6ff" ${ST} stroke-linejoin="round"/>
<path d="M260 240 L290 200 L380 200 M290 200 L320 110" stroke="#333" stroke-width="2" stroke-dasharray="6 5" fill="none"/>`;
const NET = (() => {
  const sq = (x: number, y: number, c: string) => `<rect x="${x}" y="${y}" width="60" height="60" fill="${c}" ${ST}/>`;
  return `${sq(80, 120, '#ffd6a5')}${sq(140, 120, '#fdffb6')}${sq(200, 120, '#caffbf')}${sq(260, 120, '#9bf6ff')}${sq(140, 60, '#bdb2ff')}${sq(140, 180, '#ffc6ff')}`;
})();

const U18: Unit = {
  id: 'maths-objects-3d',
  title: B('3-D voorwerpe, aansigte en nette', '3-D objects, views and nets'),
  blurb: B('Kan jy ŉ kubus uit ŉ plat kruis van vierkante vou, in jou kop?', 'Can you fold a cube from a flat cross of squares, in your head?'),
  pic: 'package',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Mathematics', topic: 'Properties of 3-D objects' }, { grade: 5, term: 3, subject: 'Mathematics', topic: 'Properties of 3-D objects' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Properties of 3-D objects' }],
  pages: [
    {
      title: B('Vlakke, rande en hoekpunte', 'Faces, edges and vertices'),
      text: B(
        'ŉ 3-D voorwerp het lengte, breedte en hoogte. Sy buitekant bestaan uit vlakke.\n\nVlak: ŉ plat of geboë oppervlak. Rand: waar twee vlakke ontmoet. Hoekpunt: waar rande ontmoet (ŉ “hoek”).\n\nŉ Kubus het 6 vlakke (almal vierkante), 12 rande en 8 hoekpunte. Tel stap vir stap: 4 bo, 4 onder, 4 regop = 12 rande.',
        'A 3-D object has length, width and height. Its outside is made of faces.\n\nFace: a flat or curved surface. Edge: where two faces meet. Vertex: where edges meet (a “corner”).\n\nA cube has 6 faces (all squares), 12 edges and 8 vertices. Count step by step: 4 on top, 4 on the bottom, 4 standing up = 12 edges.',
      ),
      diagram: {
        svg: CUBE,
        parts: [
          { id: 'front', x: 160, y: 190, name: B('Vlak', 'Face'), info: B('Een van die 6 vierkante vlakke. Die voorkant is een vlak.', 'One of the 6 square faces. The front is one face.') },
          { id: 'top', x: 185, y: 115, name: B('Boonste vlak', 'Top face'), info: B('Die kubus het ŉ vlak bo, onder, voor, agter, links en regs.', 'The cube has a face at the top, bottom, front, back, left and right.') },
          { id: 'edge', x: 160, y: 140, name: B('Rand', 'Edge'), info: B('Waar twee vlakke ontmoet. ŉ Kubus het 12 rande.', 'Where two faces meet. A cube has 12 edges.') },
          { id: 'vertex', x: 210, y: 240, name: B('Hoekpunt', 'Vertex'), info: B('ŉ Hoek van die kubus (rooi kolletjies): 8 altesaam.', 'A corner of the cube (red dots): 8 in total.') },
          { id: 'hidden', x: 235, y: 190, name: B('Verborge rand', 'Hidden edge'), info: B('Stippellyne wys rande wat jy nie van hier kan sien nie.', 'Dashed lines show edges that you cannot see from here.') },
        ],
      },
    },
    {
      title: B('Prismas en piramides', 'Prisms and pyramids'),
      text: B(
        'ŉ Prisma het twee ewe groot, ewewydige eindvlakke (basisse) wat deur reghoeke verbind word. ŉ Driehoekprisma het driehoekige eindvlakke: 5 vlakke, 9 rande en 6 hoekpunte.\n\nŉ Piramide het ŉ basis en driehoekige vlakke wat in een punt (die apeks) ontmoet. ŉ Vierkantige piramide: 5 vlakke, 8 rande, 5 hoekpunte. ŉ Viervlak (tetraëder) is ŉ piramide met ŉ driehoekige basis: 4 driehoekige vlakke, 6 rande, 4 hoekpunte.',
        'A prism has two equal, parallel end faces (bases) joined by rectangles. A triangular prism has triangular ends: 5 faces, 9 edges and 6 vertices.\n\nA pyramid has a base and triangular faces that meet in one point (the apex). A square-based pyramid: 5 faces, 8 edges, 5 vertices. A tetrahedron is a pyramid with a triangular base: 4 triangular faces, 6 edges, 4 vertices.',
      ),
      diagram: {
        svg: PRISM_PYRAMID,
        parts: [
          { id: 'tri', x: 90, y: 222, name: B('Driehoekige eindvlak', 'Triangular end face'), info: B('Die twee driehoeke aan die punte maak dit ŉ driehoekprisma.', 'The two triangles at the ends make it a triangular prism.') },
          { id: 'rect', x: 148, y: 188, name: B('Reghoekige vlak', 'Rectangular face'), info: B('Die drie reghoeke verbind die twee driehoeke.', 'The three rectangles connect the two triangles.') },
          { id: 'apex', x: 320, y: 110, name: B('Apeks', 'Apex'), info: B('Die punt waar al die driehoekige vlakke van die piramide ontmoet.', 'The point where all the triangular faces of the pyramid meet.') },
          { id: 'pface', x: 322, y: 200, name: B('Driehoekige vlak', 'Triangular face'), info: B('Elke sy van ŉ piramide is ŉ driehoek.', 'Each side of a pyramid is a triangle.') },
        ],
      },
    },
    {
      title: B('Geboë oppervlaktes', 'Curved surfaces'),
      text: B(
        'Nie alle voorwerpe het plat vlakke nie.\n\nSilinder (soos ŉ blikkie): 2 plat sirkelvlakke en 1 geboë vlak. Geen hoekpunte.\nKegel (soos ŉ ysvormpie): 1 plat sirkelvlak, 1 geboë vlak en 1 punt (apeks).\nBol (soos ŉ sokkerbal): net 1 geboë vlak, geen plat vlakke, rande of hoekpunte.\n\nŉ Blikkie sop vanaf reg bo gesien lyk soos ŉ sirkel; van die sy af lyk dit soos ŉ reghoek.',
        'Not all objects have flat faces.\n\nCylinder (like a tin can): 2 flat circular faces and 1 curved face. No vertices.\nCone (like an ice-cream cone): 1 flat circular face, 1 curved face and 1 point (apex).\nSphere (like a football): just 1 curved face, no flat faces, edges or vertices.\n\nA tin of soup seen from straight above looks like a circle; from the side it looks like a rectangle.',
      ),
      pic: 'soccer-ball',
    },
    {
      title: B('Nette', 'Nets'),
      text: B(
        'ŉ Net is wat jy kry as jy ŉ 3-D voorwerp oopvou en plat uitlê. Dit wys al die vlakke in een stuk.\n\nDie net van ŉ kubus is ses gelyke vierkante. Die bekendste een is ŉ kruis: ŉ ry van 4 vierkante met een vierkant bo en een onder.\n\nNie elke rangskikking van 6 vierkante vou tot ŉ kubus nie. ŉ Ry van 6 vierkante sal nie, want die eerste en laaste sou bo-op mekaar land.',
        'A net is what you get when you unfold a 3-D object and lay it flat. It shows all the faces in one piece.\n\nThe net of a cube is six equal squares. The best known is a cross: a row of 4 squares with one square above and one below.\n\nNot every arrangement of 6 squares folds into a cube. A row of 6 squares will not, because the first and last would land on top of each other.',
      ),
      diagram: {
        svg: NET,
        parts: [
          { id: 'row', x: 110, y: 150, name: B('Die ry van vier', 'The row of four'), info: B('Hierdie 4 vierkante vou om die kubus as ŉ band.', 'These 4 squares fold round the cube as a belt.') },
          { id: 'top', x: 170, y: 90, name: B('Deksel', 'Lid'), info: B('Die vierkant bo vou vorentoe as die boonste vlak.', 'The square on top folds forward to become the top face.') },
          { id: 'bottom', x: 170, y: 210, name: B('Bodem', 'Base'), info: B('Die onderste vierkant vou as die onderste vlak.', 'The bottom square folds to become the bottom face.') },
          { id: 'last', x: 290, y: 150, name: B('Vierde vierkant', 'Fourth square'), info: B('Dit vou rond en sluit die band by die eerste vierkant.', 'It folds round and closes the belt next to the first square.') },
        ],
      },
      fun: B('Pakkies soos ŉ melkkarton en ŉ sjokoladedoos word uit ŉ plat net gesny en gevou.', 'Boxes like a milk carton or a chocolate box are cut from a flat net and folded.'),
    },
  ],
  asks: [
    k(1, ['Hoeveel vlakke het ŉ kubus?', 'How many faces does a cube have?'], ['6', '6'], [['4', '4'], ['8', '8'], ['12', '12']], ['Voor, agter, bo, onder, links en regs.', 'Front, back, top, bottom, left and right.']),
    k(1, ['Watter voorwerp het 2 plat vlakke en 1 geboë vlak?', 'Which object has 2 flat faces and 1 curved face?'], ['Silinder', 'Cylinder'], [['Kegel', 'Cone'], ['Bol', 'Sphere'], ['Prisma', 'Prism']], ['Die twee sirkels is plat; die sy is geboë.', 'The two circles are flat; the side is curved.']),
    k(1, ['ŉ Blikkie sop van reg bo gesien lyk soos …', 'A tin of soup seen from straight above looks like …'], ['ŉ sirkel', 'a circle'], [['ŉ vierkant', 'a square'], ['ŉ driehoek', 'a triangle'], ['ŉ reghoek', 'a rectangle']], ['Die bokant is ŉ plat sirkel.', 'The top is a flat circle.']),
    k(1, ['ŉ Net van ses ewe groot vierkante in ŉ kruisvorm vou tot …', 'A net of six equal squares in a cross shape folds into …'], ['ŉ kubus', 'a cube'], [['ŉ vierkantige piramide', 'a square-based pyramid'], ['ŉ driehoekprisma', 'a triangular prism'], ['ŉ silinder', 'a cylinder']], ['Ses vierkante vlakke maak ŉ kubus.', 'Six square faces make a cube.']),
    k(2, ['Hoeveel rande het ŉ kubus?', 'How many edges does a cube have?'], ['12', '12'], [['6', '6'], ['8', '8'], ['24', '24']], ['4 bo + 4 onder + 4 regop = 12.', '4 top + 4 bottom + 4 upright = 12.']),
    k(2, ['Hoeveel hoekpunte het ŉ kubus?', 'How many vertices does a cube have?'], ['8', '8'], [['6', '6'], ['12', '12'], ['4', '4']], ['4 bo en 4 onder.', '4 on top and 4 on the bottom.']),
    k(2, ['Hoeveel plat vlakke het ŉ bol?', 'How many flat faces does a sphere have?'], ['0', '0'], [['1', '1'], ['2', '2'], ['6', '6']], ['ŉ Bol het net een geboë oppervlak.', 'A sphere has only one curved surface.']),
    k(2, ['Hoeveel vlakke het ŉ vierkantige piramide?', 'How many faces does a square-based pyramid have?'], ['5', '5'], [['4', '4'], ['6', '6'], ['8', '8']], ['1 vierkant (basis) + 4 driehoeke = 5.', '1 square (base) + 4 triangles = 5.']),
    k(2, ['Watter voorwerp het ŉ plat sirkelvlak, ŉ geboë vlak en een punt?', 'Which object has one flat circular face, one curved face and one point?'], ['Kegel', 'Cone'], [['Silinder', 'Cylinder'], ['Bol', 'Sphere'], ['Kubus', 'Cube']], ['Die punt is die apeks van die kegel.', 'The point is the cone’s apex.']),
    k(2, ['ŉ Vuurhoutjiedoos is ŉ reghoekige prisma. Hoeveel van sy vlakke is reghoeke?', 'A matchbox is a rectangular prism. How many of its faces are rectangles?'], ['6', '6'], [['4', '4'], ['2', '2'], ['8', '8']], ['Al 6 vlakke is reghoeke (ŉ paar kan vierkante wees).', 'All 6 faces are rectangles (some may be squares).']),
    k(3, ['Hoeveel vlakke, rande en hoekpunte het ŉ vierkantige piramide?', 'How many faces, edges and vertices does a square-based pyramid have?'], ['5, 8, 5', '5, 8, 5'], [['4, 6, 4', '4, 6, 4'], ['5, 10, 6', '5, 10, 6'], ['6, 12, 8', '6, 12, 8']], ['4 rande om die basis + 4 skuins rande = 8; 4 hoeke van die basis + 1 apeks = 5.', '4 edges round the base + 4 sloping edges = 8; 4 base corners + 1 apex = 5.']),
    k(3, ['Hoeveel vlakke, rande en hoekpunte het ŉ driehoekprisma?', 'How many faces, edges and vertices does a triangular prism have?'], ['5, 9, 6', '5, 9, 6'], [['6, 12, 8', '6, 12, 8'], ['4, 6, 4', '4, 6, 4'], ['5, 8, 5', '5, 8, 5']], ['2 driehoeke + 3 reghoeke = 5 vlakke; 3 + 3 + 3 = 9 rande; 3 + 3 = 6 hoekpunte.', '2 triangles + 3 rectangles = 5 faces; 3 + 3 + 3 = 9 edges; 3 + 3 = 6 vertices.']),
    k(3, ['Hoeveel vlakke het ŉ viervlak (tetraëder)?', 'How many faces does a tetrahedron have?'], ['4, almal driehoeke', '4, all triangles'], [['3, almal driehoeke', '3, all triangles'], ['5, een vierkant en vier driehoeke', '5, one square and four triangles'], ['6, almal vierkante', '6, all squares']], ['“Tetra” beteken vier.', '“Tetra” means four.']),
    k(3, ['Watter net vou tot ŉ kubus?', 'Which net folds into a cube?'], ['ŉ Ry van 4 vierkante met een vierkant bo en een onder', 'A row of 4 squares with one square above and one below'], [['ŉ Ry van 6 vierkante', 'A row of 6 squares'], ['Twee rye van 3 vierkante langs mekaar', 'Two rows of 3 squares side by side'], ['ŉ Ry van 4 vierkante met twee vierkante bo, bo die 2de en 3de een', 'A row of 4 squares with two squares above, over the 2nd and 3rd']], ['In die ander rangskikkings land twee vierkante bo-op mekaar.', 'In the other arrangements two squares would land on top of each other.']),
    k(3, ['Watter beskrywing van ŉ silinder is reg?', 'Which description of a cylinder is correct?'], ['2 plat vlakke, 1 geboë vlak en geen hoekpunte nie', '2 flat faces, 1 curved face and no vertices'], [['6 plat vlakke en 8 hoekpunte', '6 flat faces and 8 vertices'], ['1 plat vlak, 1 geboë vlak en 1 hoekpunt', '1 flat face, 1 curved face and 1 vertex'], ['Geen plat vlakke nie', 'No flat faces']], ['Die ander is ŉ kubus, ŉ kegel en ŉ bol.', 'The others describe a cube, a cone and a sphere.']),
    k(3, ['ŉ Ysvormpie (kegel) staan op sy basis. Van voor af gesien lyk dit soos ŉ …', 'An ice-cream cone stands on its base. Seen from the front it looks like a …'], ['driehoek', 'triangle'], [['sirkel', 'circle'], ['reghoek', 'rectangle'], ['vierkant', 'square']], ['Die twee skuins kante en die basis vorm ŉ driehoek.', 'The two sloping sides and the base form a triangle.']),
    k(4, ['ŉ Prisma het seshoekige eindvlakke. Hoeveel vlakke het dit altesaam?', 'A prism has hexagonal ends. How many faces does it have altogether?'], ['8', '8'], [['6', '6'], ['7', '7'], ['12', '12']], ['2 seshoeke + 6 reghoeke = 8.', '2 hexagons + 6 rectangles = 8.']),
    k(4, ['ŉ Toiletrolletjie lê op sy sy. Van die sy af gesien lyk dit soos ŉ …', 'A toilet-roll tube lies on its side. Seen from the side it looks like a …'], ['reghoek', 'rectangle'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['seshoek', 'hexagon']], ['Dit is ŉ silinder: van die sy af ŉ reghoek, van die punt af ŉ sirkel.', 'It is a cylinder: a rectangle from the side, a circle from the end.']),
    k(4, ['ŉ Vierkantige piramide het ŉ basis van 3 cm sye en vier skuins rande van 5 cm. Wat is die totale lengte van al sy rande?', 'A square-based pyramid has a base with sides of 3 cm and four sloping edges of 5 cm. What is the total length of all its edges?'], ['32 cm', '32 cm'], [['20 cm', '20 cm'], ['15 cm', '15 cm'], ['36 cm', '36 cm']], ['4 × 3 = 12 en 4 × 5 = 20; 12 + 20 = 32.', '4 × 3 = 12 and 4 × 5 = 20; 12 + 20 = 32.']),
    k(4, ['Watter voorwerp het 5 vlakke en 5 hoekpunte?', 'Which object has 5 faces and 5 vertices?'], ['Vierkantige piramide', 'Square-based pyramid'], [['Driehoekprisma', 'Triangular prism'], ['Kubus', 'Cube'], ['Viervlak', 'Tetrahedron']], ['Driehoekprisma: 5 vlakke, 6 hoekpunte. Kubus: 6, 8. Viervlak: 4, 4.', 'Triangular prism: 5 faces, 6 vertices. Cube: 6, 8. Tetrahedron: 4, 4.']),
    k(4, ['ŉ Kubus se net bestaan uit vierkante met sye van 4 cm. Wat is die totale oppervlakte van die net?', 'The net of a cube is made of squares with sides of 4 cm. What is the total area of the net?'], ['96 cm²', '96 cm²'], [['16 cm²', '16 cm²'], ['64 cm²', '64 cm²'], ['24 cm²', '24 cm²']], ['Een vierkant: 4 × 4 = 16 cm². Ses vierkante: 6 × 16 = 96 cm².', 'One square: 4 × 4 = 16 cm². Six squares: 6 × 16 = 96 cm².']),
    k(5, ['ŉ Vierkantige piramide word bo-op ŉ kubus geplak, sy basis op ŉ kubusvlak (ewe groot). Hoeveel vlakke het die nuwe voorwerp?', 'A square-based pyramid is glued on top of a cube, its base on a cube face (same size). How many faces does the new object have?'], ['9', '9'], [['11', '11'], ['10', '10'], ['6', '6']], ['Die kubus verloor die bedekte vlak (5 oor) en die piramide verloor sy basis (4 driehoeke oor): 5 + 4 = 9.', 'The cube loses the covered face (5 left) and the pyramid loses its base (4 triangles left): 5 + 4 = 9.']),
    k(5, ['Twee kubusse word vlak-teen-vlak aanmekaar geplak. Hoeveel vierkante is op die buitekant sigbaar?', 'Two cubes are glued together face to face. How many square faces are visible on the outside?'], ['10', '10'], [['12', '12'], ['8', '8'], ['6', '6']], ['2 × 6 = 12 vlakke, minus die 2 wat aanmekaar geplak is = 10.', '2 × 6 = 12 faces, minus the 2 that are glued together = 10.']),
    k(5, ['Watter voorwerp het die meeste rande: ŉ kubus, ŉ driehoekprisma, ŉ vierkantige piramide of ŉ prisma met seshoekige eindvlakke?', 'Which object has the most edges: a cube, a triangular prism, a square-based pyramid or a prism with hexagonal ends?'], ['Die seshoekige prisma (18)', 'The hexagonal prism (18)'], [['Die kubus (12)', 'The cube (12)'], ['Die driehoekprisma (9)', 'The triangular prism (9)'], ['Die vierkantige piramide (8)', 'The square-based pyramid (8)']], ['Seshoek: 6 + 6 rande op die eindvlakke + 6 regop = 18.', 'Hexagon: 6 + 6 edges on the ends + 6 upright = 18.']),
  ],
};

// ───────────────────────── Unit 19: lines of symmetry ─────────────────────────

const BUTTERFLY = `<g ${ST}>
<ellipse cx="140" cy="108" rx="64" ry="46" fill="#ffd6a5" transform="rotate(-20 140 108)"/>
<ellipse cx="260" cy="108" rx="64" ry="46" fill="#ffd6a5" transform="rotate(20 260 108)"/>
<ellipse cx="150" cy="200" rx="48" ry="34" fill="#bdb2ff" transform="rotate(20 150 200)"/>
<ellipse cx="250" cy="200" rx="48" ry="34" fill="#bdb2ff" transform="rotate(-20 250 200)"/>
<ellipse cx="200" cy="150" rx="10" ry="62" fill="#8d6e63"/>
</g>
<g fill="#fff" ${ST}><circle cx="120" cy="95" r="12"/><circle cx="280" cy="95" r="12"/></g>
<path d="M195 92 Q180 55 160 45M205 92 Q220 55 240 45" fill="none" ${ST}/>
<path d="M200 20 V285" stroke="#d9534f" stroke-width="3" stroke-dasharray="9 6"/>`;
const SQUARE_LINES = `<rect x="100" y="50" width="200" height="200" fill="#fdffb6" ${ST}/>
<path d="M200 35 V265" stroke="#d9534f" stroke-width="3" stroke-dasharray="8 5"/>
<path d="M85 150 H315" stroke="#2e86c1" stroke-width="3" stroke-dasharray="8 5"/>
<path d="M88 38 L312 262" stroke="#3e8e41" stroke-width="3" stroke-dasharray="8 5"/>
<path d="M312 38 L88 262" stroke="#d9822b" stroke-width="3" stroke-dasharray="8 5"/>`;

const U19: Unit = {
  id: 'maths-symmetry',
  title: B('Simmetrie', 'Lines of symmetry'),
  blurb: B('Hoe tel jy die spieëllyne van ŉ vlinder, ŉ vierkant en ŉ letter?', 'How many mirror lines does a butterfly, a square or a letter have?'),
  pic: 'butterfly',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Mathematics', topic: 'Symmetry' }, { grade: 5, term: 2, subject: 'Mathematics', topic: 'Symmetry' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Symmetry' }],
  pages: [
    {
      title: B('Die spieëllyn', 'The mirror line'),
      text: B(
        'ŉ Simmetrielyn verdeel ŉ vorm in twee helftes wat spieëlbeelde van mekaar is. As jy langs die lyn vou, pas die een helfte presies op die ander.\n\nŉ Vlinder se vlerke is ŉ goeie voorbeeld. Die linkervlerk is die spieëlbeeld van die regtervlerk: elke kol aan die een kant het ŉ ewe groot kol aan die ander kant, ewe ver van die lyn af.',
        'A line of symmetry divides a shape into two halves that are mirror images of each other. If you fold along the line, one half fits exactly on top of the other.\n\nA butterfly’s wings are a good example. The left wing is the mirror image of the right wing: each spot on one side has an equal spot on the other side, the same distance from the line.',
      ),
      diagram: {
        svg: BUTTERFLY,
        parts: [
          { id: 'line', x: 200, y: 26, name: B('Simmetrielyn', 'Line of symmetry'), info: B('Die stippellyn is die spieëllyn: vou hier en die twee helftes val op mekaar.', 'The dashed line is the mirror line: fold here and the two halves land on each other.') },
          { id: 'lw', x: 100, y: 118, name: B('Linkervlerk', 'Left wing'), info: B('Die linker helfte van die vlinder.', 'The left half of the butterfly.') },
          { id: 'rw', x: 300, y: 118, name: B('Regtervlerk', 'Right wing'), info: B('Die spieëlbeeld van die linkervlerk.', 'The mirror image of the left wing.') },
          { id: 'spot', x: 120, y: 95, name: B('Kol', 'Spot'), info: B('Hierdie kol is links van die lyn.', 'This spot is to the left of the line.') },
          { id: 'spot2', x: 280, y: 95, name: B('Spieëlkol', 'Mirror spot'), info: B('Dieselfde afstand aan die ander kant van die lyn.', 'The same distance on the other side of the line.') },
          { id: 'body', x: 200, y: 150, name: B('Liggaam', 'Body'), info: B('Die liggaam lê op die simmetrielyn.', 'The body lies on the line of symmetry.') },
        ],
      },
    },
    {
      title: B('Tel die lyne', 'Counting the lines'),
      text: B(
        'ŉ Vorm kan meer as een simmetrielyn hê. ŉ Vierkant het 4: een regop, een plat en twee oor die hoeke (die diagonale).\n\nŉ Reghoek (wat nie ŉ vierkant is nie) het net 2: regop en plat deur die middel. Sy diagonale is nie simmetrielyne nie, want as jy daarlangs vou, val die helftes nie op mekaar nie.\n\nSommige vorms het geen simmetrielyn nie, soos ŉ ongelyksydige driehoek of ŉ parallelogram sonder reghoeke hoeke.',
        'A shape can have more than one line of symmetry. A square has 4: one upright, one flat and two across the corners (the diagonals).\n\nA rectangle (that is not a square) has only 2: upright and flat through the middle. Its diagonals are not lines of symmetry, because if you fold along them the halves do not land on each other.\n\nSome shapes have no line of symmetry, like a scalene triangle or a parallelogram without right angles.',
      ),
      diagram: {
        svg: SQUARE_LINES,
        parts: [
          { id: 'v', x: 200, y: 72, name: B('Regop lyn', 'Upright line'), info: B('Deur die middel van die bo- en onderkant.', 'Through the middle of the top and bottom.') },
          { id: 'h', x: 278, y: 150, name: B('Plat lyn', 'Flat line'), info: B('Deur die middel van die twee sye.', 'Through the middle of the two sides.') },
          { id: 'd1', x: 125, y: 75, name: B('Diagonaal 1', 'Diagonal 1'), info: B('Van een hoek na die oorstaande hoek.', 'From one corner to the opposite corner.') },
          { id: 'd2', x: 275, y: 75, name: B('Diagonaal 2', 'Diagonal 2'), info: B('Die ander diagonaal. Saam is dit 4 lyne.', 'The other diagonal. Together that makes 4 lines.') },
        ],
      },
    },
    {
      title: B('Gewone veelhoeke', 'Regular polygons'),
      text: B(
        'ŉ Gewone veelhoek het soveel simmetrielyne as sye. Gelyksydige driehoek: 3. Vierkant: 4. Gewone vyfhoek: 5. Gewone seshoek: 6.\n\nDie lyne gaan deur ŉ hoekpunt en die middel van die oorstaande sy, of deur die middels van twee oorstaande sye.\n\nŉ Gelykbenige driehoek het 1 lyn. ŉ Ruit (nie ŉ vierkant nie) het 2: die diagonale. ŉ Sirkel het oneindig baie: elke lyn deur die middelpunt is ŉ simmetrielyn.',
        'A regular polygon has as many lines of symmetry as it has sides. Equilateral triangle: 3. Square: 4. Regular pentagon: 5. Regular hexagon: 6.\n\nThe lines go through a corner and the middle of the opposite side, or through the middles of two opposite sides.\n\nAn isosceles triangle has 1 line. A rhombus (that is not a square) has 2: the diagonals. A circle has endlessly many: every line through the centre is a line of symmetry.',
      ),
      pic: 'large-blue-diamond',
    },
    {
      title: B('Letters, natuur en kultuur', 'Letters, nature and culture'),
      text: B(
        'Letters het ook simmetrie. H het 2 lyne (regop en plat). A, T en M het een regop lyn. B het ŉ plat lyn. F het geen nie.\n\nIn die natuur: blare, vlinders, seesterre en sneeuvlokkies. In kultuur: Ndebele-muurpatrone en Zoeloe-krale wys dikwels simmetrie. Let wel: net omdat iets mooi lyk, het dit nie noodwendig ŉ simmetrielyn nie. Toets altyd met die vou-toets.',
        'Letters have symmetry too. H has 2 lines (upright and flat). A, T and M have one upright line. B has a flat line. F has none.\n\nIn nature: leaves, butterflies, starfish and snowflakes. In culture: Ndebele wall patterns and Zulu beadwork often show symmetry. Note: just because something looks beautiful does not mean it has a line of symmetry. Always use the fold test.',
      ),
      pic: 'snowflake',
      fun: B('ŉ Seester het 5 simmetrielyne, net soos ŉ gewone vyfhoek.', 'A starfish has 5 lines of symmetry, just like a regular pentagon.'),
    },
    {
      title: B('Voltooi ŉ simmetriese vorm', 'Completing a symmetrical shape'),
      text: B(
        'As jy die een helfte van ŉ vorm en die simmetrielyn ken, kan jy die ander helfte teken. Elke punt moet ewe ver van die lyn aan die ander kant wees, op dieselfde hoogte.\n\nAs ŉ klein vorm 3 blokkies van die lyn af is, kom sy spieëlbeeld ook 3 blokkies aan die ander kant. As ŉ halwe vorm 7 blokkies bevat, het die volle vorm 14.\n\nDie truuk: tel die blokkies van die lyn af, nie van die rand van die papier af nie.',
        'If you know one half of a shape and the line of symmetry, you can draw the other half. Each point must be the same distance from the line on the other side, at the same height.\n\nIf a small shape is 3 blocks away from the line, its mirror image will also be 3 blocks away on the other side. If half a shape has 7 blocks, the whole shape has 14.\n\nThe trick: count the blocks from the line, not from the edge of the paper.',
      ),
      pic: 'framed-picture',
    },
  ],
  asks: [
    k(1, ['Hoeveel simmetrielyne het ŉ vierkant?', 'How many lines of symmetry does a square have?'], ['4', '4'], [['1', '1'], ['2', '2'], ['8', '8']], ['Een regop, een plat en twee diagonale.', 'One upright, one flat and two diagonals.']),
    k(1, ['Hoeveel simmetrielyne het ŉ reghoek wat nie ŉ vierkant is nie?', 'How many lines of symmetry does a rectangle that is not a square have?'], ['2', '2'], [['4', '4'], ['1', '1'], ['0', '0']], ['Net regop en plat deur die middel.', 'Only upright and flat through the middle.']),
    k(1, ['ŉ Simmetrielyn verdeel ŉ vorm in …', 'A line of symmetry divides a shape into …'], ['twee spieëlbeelde van mekaar', 'two mirror images of each other'], [['twee vorms van verskillende groottes', 'two shapes of different sizes'], ['drie gelyke dele', 'three equal parts'], ['twee verskillende vorms', 'two different shapes']], ['Die helftes val op mekaar as jy vou.', 'The halves land on each other when you fold.']),
    k(1, ['Watter letter het presies 2 simmetrielyne: A, H, F of T?', 'Which letter has exactly 2 lines of symmetry: A, H, F or T?'], ['H', 'H'], [['A', 'A'], ['F', 'F'], ['T', 'T']], ['H het ŉ regop en ŉ plat lyn. A en T het een, F het geen.', 'H has an upright and a flat line. A and T have one, F has none.']),
    k(2, ['Hoeveel simmetrielyne het ŉ gewone seshoek?', 'How many lines of symmetry does a regular hexagon have?'], ['6', '6'], [['3', '3'], ['4', '4'], ['12', '12']], ['ŉ Gewone veelhoek het soveel lyne as sye.', 'A regular polygon has as many lines as sides.']),
    k(2, ['Hoeveel simmetrielyne het ŉ gelyksydige driehoek?', 'How many lines of symmetry does an equilateral triangle have?'], ['3', '3'], [['1', '1'], ['2', '2'], ['6', '6']], ['Een deur elke hoek na die middel van die oorstaande sy.', 'One through each corner to the middle of the opposite side.']),
    k(2, ['Hoeveel simmetrielyne het ŉ ongelyksydige driehoek?', 'How many lines of symmetry does a scalene triangle have?'], ['0', '0'], [['1', '1'], ['2', '2'], ['3', '3']], ['Geen twee sye is gelyk nie, so geen spieël pas nie.', 'No two sides are equal, so no mirror fits.']),
    k(2, ['Hoeveel simmetrielyne het die letter T?', 'How many lines of symmetry does the letter T have?'], ['1', '1'], [['0', '0'], ['2', '2'], ['4', '4']], ['Net die regop lyn.', 'Only the upright line.']),
    k(2, ['Watter vorm het GEEN simmetrielyn nie?', 'Which shape has NO line of symmetry?'], ['ŉ Parallelogram sonder reghoeke hoeke', 'A parallelogram without right angles'], [['ŉ Reghoek', 'A rectangle'], ['ŉ Ruit', 'A rhombus'], ['ŉ Vierkant', 'A square']], ['ŉ Skewe parallelogram kan nie gevou word sodat die helftes pas nie.', 'A slanted parallelogram cannot be folded so that the halves fit.']),
    k(2, ['Hoeveel simmetrielyne het ŉ gelykbenige driehoek?', 'How many lines of symmetry does an isosceles triangle have?'], ['1', '1'], [['0', '0'], ['2', '2'], ['3', '3']], ['Net een: deur die hoek tussen die twee gelyke sye.', 'Only one: through the angle between the two equal sides.']),
    k(3, ['Watter stelling oor ŉ sirkel is waar?', 'Which statement about a circle is true?'], ['Elke lyn deur die middelpunt is ŉ simmetrielyn.', 'Every line through the centre is a line of symmetry.'], [['Dit het net 4 simmetrielyne.', 'It has only 4 lines of symmetry.'], ['Dit het net 1 simmetrielyn.', 'It has only 1 line of symmetry.'], ['Dit het geen simmetrielyn nie.', 'It has no line of symmetry.']], ['Draai die lyn en dit bly ŉ simmetrielyn: daar is oneindig baie.', 'Rotate the line and it remains a line of symmetry: there are endlessly many.']),
    k(3, ['Hoeveel simmetrielyne het ŉ ruit wat nie ŉ vierkant is nie?', 'How many lines of symmetry does a rhombus that is not a square have?'], ['2', '2'], [['4', '4'], ['1', '1'], ['0', '0']], ['Net sy twee diagonale.', 'Only its two diagonals.']),
    k(3, ['Hoeveel simmetrielyne het ŉ gewone vyfhoek?', 'How many lines of symmetry does a regular pentagon have?'], ['5', '5'], [['1', '1'], ['10', '10'], ['0', '0']], ['Een deur elke hoekpunt na die middel van die oorstaande sy.', 'One through each corner to the middle of the opposite side.']),
    k(3, ['Die linkervlerk van ŉ vlinder het ŉ kol 2 cm van die simmetrielyn af, naby die boonste rand. Waar is die kol op die regtervlerk?', 'The left wing of a butterfly has a spot 2 cm from the line of symmetry, near the top edge. Where is the spot on the right wing?'], ['2 cm aan die ander kant van die lyn, ewe naby die boonste rand', '2 cm on the other side of the line, just as near the top edge'], [['2 cm van die lyn af, maar naby die onderste rand', '2 cm from the line, but near the bottom edge'], ['4 cm van die lyn af, naby die boonste rand', '4 cm from the line, near the top edge'], ['Op die lyn self', 'On the line itself']], ['ŉ Spieëlbeeld is ewe ver van die lyn en op dieselfde hoogte.', 'A mirror image is the same distance from the line and at the same height.']),
    k(3, ['Piet sê ŉ reghoek (nie vierkant) het 4 simmetrielyne, want hy trek albei diagonale. Wat is verkeerd?', 'Piet says a rectangle (not a square) has 4 lines of symmetry because he draws both diagonals. What is wrong?'], ['Vou langs ŉ diagonaal en die helftes val nie op mekaar nie.', 'Fold along a diagonal and the halves do not land on each other.'], [['Diagonale is altyd simmetrielyne, maar daar is net 3.', 'Diagonals are always lines of symmetry, but there are only 3.'], ['ŉ Reghoek het geen simmetrielyne nie.', 'A rectangle has no lines of symmetry.'], ['Piet is reg.', 'Piet is right.']], ['Net die regop en plat lyne deur die middel werk. Net by ŉ vierkant is die diagonale ook simmetrielyne.', 'Only the upright and flat lines through the middle work. Only in a square are the diagonals also lines of symmetry.']),
    k(3, ['ŉ Gewone veelhoek het 7 simmetrielyne. Hoeveel sye het dit?', 'A regular polygon has 7 lines of symmetry. How many sides does it have?'], ['7', '7'], [['14', '14'], ['6', '6'], ['3', '3']], ['Gewone veelhoeke het ewe veel lyne as sye.', 'Regular polygons have as many lines as sides.']),
    k(4, ['Hoeveel van die letters A, H, I, O, X en F het ten minste een simmetrielyn?', 'How many of the letters A, H, I, O, X and F have at least one line of symmetry?'], ['5', '5'], [['6', '6'], ['4', '4'], ['3', '3']], ['Net F het geen nie.', 'Only F has none.']),
    k(4, ['Watter vorm het die meeste simmetrielyne: vierkant, gewone vyfhoek, reghoek of gelyksydige driehoek?', 'Which shape has the most lines of symmetry: a square, a regular pentagon, a rectangle or an equilateral triangle?'], ['Gewone vyfhoek (5)', 'Regular pentagon (5)'], [['Vierkant (4)', 'Square (4)'], ['Reghoek (2)', 'Rectangle (2)'], ['Gelyksydige driehoek (3)', 'Equilateral triangle (3)']], ['5 is meer as 4, 3 en 2.', '5 is more than 4, 3 and 2.']),
    k(4, ['ŉ Vorm het presies 3 simmetrielyne. Watter een kan dit wees?', 'A shape has exactly 3 lines of symmetry. Which one could it be?'], ['ŉ Gelyksydige driehoek', 'An equilateral triangle'], [['ŉ Gelykbenige driehoek wat nie gelyksydig is nie', 'An isosceles triangle that is not equilateral'], ['ŉ Reghoek', 'A rectangle'], ['ŉ Parallelogram', 'A parallelogram']], ['Slegs ŉ driehoek met 3 gelyke sye het 3 lyne.', 'Only a triangle with 3 equal sides has 3 lines.']),
    k(4, ['Die linker helfte van ŉ vorm op ŉ rooster het 7 geskakeerde blokkies. Die regop lyn is die simmetrielyn. Hoeveel blokkies het die volle vorm?', 'The left half of a shape on a grid has 7 shaded blocks. The upright line is the line of symmetry. How many blocks does the whole shape have?'], ['14', '14'], [['7', '7'], ['21', '21'], ['8', '8']], ['Die regter helfte is ŉ spieëlbeeld met 7 blokkies: 7 + 7 = 14.', 'The right half is a mirror image with 7 blocks: 7 + 7 = 14.']),
    k(4, ['Watter groep letters het ALMAL ŉ regop simmetrielyn?', 'Which group of letters ALL have an upright line of symmetry?'], ['A, M, T, U', 'A, M, T, U'], [['B, C, D, E', 'B, C, D, E'], ['F, G, J, R', 'F, G, J, R'], ['P, Q, S, Z', 'P, Q, S, Z']], ['B, C, D, E het net plat lyne; F, G, J, R en P, Q, S, Z het nie regop lyne nie.', 'B, C, D, E have only flat lines; F, G, J, R and P, Q, S, Z have no upright lines.']),
    k(5, ['ŉ Vorm is 4 blokkies breed en begin 3 blokkies links van die simmetrielyn. Sy spieëlbeeld is aan die regterkant. Hoe breed is die hele prent van die linkerrand tot die regterrand?', 'A shape is 4 blocks wide and starts 3 blocks to the left of the line of symmetry. Its mirror image is on the right. How wide is the whole picture from the left edge to the right edge?'], ['14 blokkies', '14 blocks'], [['8 blokkies', '8 blocks'], ['11 blokkies', '11 blocks'], ['7 blokkies', '7 blocks']], ['Die vorm strek van 3 tot 7 blokkies links van die lyn. Spieël: 3 tot 7 regs. Totaal 7 + 7 = 14.', 'The shape reaches from 3 to 7 blocks left of the line. Mirror: 3 to 7 on the right. Total 7 + 7 = 14.']),
    k(5, ['ŉ Vierhoek het presies 2 simmetrielyne en albei is diagonale. Watter vierhoek is dit?', 'A quadrilateral has exactly 2 lines of symmetry and both are diagonals. Which quadrilateral is it?'], ['Ruit', 'Rhombus'], [['Reghoek', 'Rectangle'], ['Vierkant', 'Square'], ['Parallelogram', 'Parallelogram']], ['ŉ Reghoek se lyne loop deur die middels van sye. ŉ Vierkant het 4 lyne. ŉ Parallelogram het geen.', 'A rectangle’s lines run through the middles of sides. A square has 4 lines. A parallelogram has none.']),
    k(5, ['ŉ Plusteken is uit 5 ewe groot vierkante gebou (een in die middel en een aan elke sy). Hoeveel simmetrielyne het dit?', 'A plus sign is built from 5 equal squares (one in the middle and one on each side). How many lines of symmetry does it have?'], ['4', '4'], [['2', '2'], ['1', '1'], ['8', '8']], ['Regop, plat en twee diagonale: net soos ŉ vierkant.', 'Upright, flat and two diagonals: just like a square.']),
  ],
};

// ───────────────────────── Unit 20: length ─────────────────────────

const RULER = (() => {
  const x0 = 30;
  const cm = 34;
  let s = `<rect x="${x0 - 12}" y="140" width="${10 * cm + 24}" height="60" rx="4" fill="#ffe9a8" ${ST}/>`;
  for (let i = 0; i <= 100; i++) {
    const x = r1(x0 + (cm * i) / 10);
    const len = i % 10 === 0 ? 24 : i % 5 === 0 ? 17 : 10;
    s += `<path d="M${x} 140 V${140 + len}" stroke="#333" stroke-width="${i % 10 === 0 ? 2 : 1}"/>`;
  }
  const tip = r1(x0 + cm * 7.6);
  s += `<path d="M${x0} 70 H${tip - 14} L${tip} 85 L${tip - 14} 100 H${x0}Z" fill="#ffd166" ${ST} stroke-linejoin="round"/><path d="M${tip - 14} 70 L${tip} 85 L${tip - 14} 100Z" fill="#f4c7a1" ${ST} stroke-linejoin="round"/><rect x="${x0}" y="70" width="22" height="30" fill="#ff9aa2" ${ST}/><path d="M${tip} 100 V140" stroke="#d9534f" stroke-width="2" stroke-dasharray="4 3"/>`;
  return s;
})();
const METRE = `${bar(40, 110, 320, 56, 10, 0, '#ffffff')}${bar(40, 110, 272, 56, 10, 0, '#ffffff')}<rect x="40" y="110" width="272" height="56" fill="#9ad0f5" ${ST}/><path d="M40 110 H360 M40 166 H360" ${ST}/>${Array.from({ length: 11 }, (_, i) => `<path d="M${40 + i * 32} 166 V186" ${ST}/>`).join('')}`;

const U20: Unit = {
  id: 'maths-length',
  title: B('Lengte: mm, cm, m en km', 'Length: mm, cm, m and km'),
  blurb: B('Hoeveel millimeters is ŉ kilometer? En watter eenheid pas by ŉ potlood of ŉ pad?', 'How many millimetres are in a kilometre? And which unit fits a pencil or a road?'),
  pic: 'straight-ruler',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Mathematics', topic: 'Length' }, { grade: 5, term: 2, subject: 'Mathematics', topic: 'Length' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Length' }],
  pages: [
    {
      title: B('Vier eenhede van lengte', 'Four units of length'),
      text: B(
        'Ons meet lengte in millimeter (mm), sentimeter (cm), meter (m) en kilometer (km).\n\nKies die eenheid wat by die ding pas: die dikte van ŉ muntstuk in mm, die lengte van ŉ potlood in cm, die lengte van ŉ sokkerveld in m en die afstand tussen Kaapstad en Stellenbosch in km.\n\nŉ Goeie skatting help: jou duimnael is omtrent 1 cm breed, ŉ groot tree is omtrent 1 m en ŉ kilometer stap jy in omtrent 12 minute.',
        'We measure length in millimetres (mm), centimetres (cm), metres (m) and kilometres (km).\n\nChoose the unit that fits the thing: the thickness of a coin in mm, the length of a pencil in cm, the length of a football field in m and the distance between Cape Town and Stellenbosch in km.\n\nA good estimate helps: your thumbnail is about 1 cm wide, a big step is about 1 m and you walk a kilometre in about 12 minutes.',
      ),
      pic: 'straight-ruler',
    },
    {
      title: B('Omskakel tussen eenhede', 'Converting between units'),
      text: B(
        '10 mm = 1 cm, 100 cm = 1 m, 1 000 m = 1 km. (“Kilo” beteken duisend; “senti” beteken honderdste, “milli” duisendste.)\n\nVan ŉ groot eenheid na ŉ kleiner: vermenigvuldig. 3 km 250 m = 3 × 1 000 + 250 = 3 250 m. 2 1/2 m = 2 1/2 × 100 = 250 cm.\n\nVan klein na groot: deel. 145 mm ÷ 10 = 14,5 cm. 7 000 mm = 700 cm = 7 m.\n\nMet desimale komma’s: 1 m 25 cm = 1,25 m.',
        '10 mm = 1 cm, 100 cm = 1 m, 1 000 m = 1 km. (“Kilo” means thousand; “centi” means hundredth, “milli” thousandth.)\n\nFrom a big unit to a smaller one: multiply. 3 km 250 m = 3 × 1 000 + 250 = 3 250 m. 2 1/2 m = 2 1/2 × 100 = 250 cm.\n\nFrom small to big: divide. 145 mm ÷ 10 = 14,5 cm. 7 000 mm = 700 cm = 7 m.\n\nWith decimal commas: 1 m 25 cm = 1,25 m.',
      ),
      pic: 'counterclockwise-arrows-button',
      fun: B('Die wêreld se eerste meter is in Frankryk in 1799 bepaal as ŉ tienmiljoenste deel van die afstand van die Noordpool tot die Ewenaar.', 'The metre was defined in France in 1799 as one ten-millionth of the distance from the North Pole to the Equator.'),
    },
    {
      title: B('ŉ Liniaal lees', 'Reading a ruler'),
      text: B(
        'Op ŉ liniaal is die groot merkies sentimeters. Tussen twee sentimeters is daar 10 klein merkies: elkeen is 1 mm.\n\nBegin altyd by die nul, nie by die rand van die liniaal nie. Hierdie potlood eindig 6 klein merkies verby die 7: dit is 7 cm en 6 mm, dit is 7,6 cm = 76 mm.\n\nDie langer merkie in die middel tussen twee sentimeters is 5 mm.',
        'On a ruler the big marks are centimetres. Between two centimetres there are 10 small marks: each is 1 mm.\n\nAlways start at the zero, not at the edge of the ruler. This pencil ends 6 small marks past the 7: that is 7 cm and 6 mm, which is 7,6 cm = 76 mm.\n\nThe longer mark in the middle between two centimetres is 5 mm.',
      ),
      diagram: {
        svg: RULER,
        parts: [
          { id: 'zero', x: 30, y: 176, name: B('Nul-merk', 'Zero mark'), info: B('Plaas die einde van die potlood hier. Begin altyd by 0.', 'Put the end of the pencil here. Always start at 0.') },
          { id: 'cm', x: 98, y: 176, name: B('2 cm', '2 cm'), info: B('Elke groot merkie is een sentimeter: 10 mm.', 'Each big mark is one centimetre: 10 mm.') },
          { id: 'half', x: 115, y: 163, name: B('5 mm-merk', '5 mm mark'), info: B('Die mediumlange merkie tussen twee sentimeters is ŉ halwe sentimeter.', 'The medium mark between two centimetres is half a centimetre.') },
          { id: 'mm', x: 30 + 34 * 3.3, y: 160, name: B('Een millimeter', 'One millimetre'), info: B('Die kortste merkies: 10 per sentimeter.', 'The shortest marks: 10 per centimetre.') },
          { id: 'tip', x: 30 + 34 * 7.6, y: 85, name: B('Potlood: 7,6 cm', 'Pencil: 7,6 cm'), info: B('Die punt is 6 klein merkies na die 7 cm-merk: 76 mm.', 'The tip is 6 small marks past the 7 cm mark: 76 mm.') },
        ],
      },
    },
    {
      title: B('Vergelyk en orden in gemengde eenhede', 'Comparing and ordering in mixed units'),
      text: B(
        'Om lengtes te vergelyk, skakel hulle eers na dieselfde eenheid om. Moenie net na die groot getalle kyk nie!\n\nWat is die langste: 1 km, 950 m of 90 000 cm? Skakel na meter: 1 km = 1 000 m; 950 m; 90 000 cm ÷ 100 = 900 m. Die langste is 1 km, al is 90 000 die grootste getal.\n\nOmskakel is nie nodig om te weet 3 m (300 cm) is meer as 250 cm nie, as jy beide in cm sit.',
        'To compare lengths, convert them to the same unit first. Do not just look at the big numbers!\n\nWhich is the longest: 1 km, 950 m or 90 000 cm? Convert to metres: 1 km = 1 000 m; 950 m; 90 000 cm ÷ 100 = 900 m. The longest is 1 km, even though 90 000 is the biggest number.\n\nPut both in cm to see that 3 m (300 cm) is more than 250 cm.',
      ),
      pic: 'balance-scale',
    },
    {
      title: B('Sny, voeg saam en los probleme op', 'Cutting, joining and solving problems'),
      text: B(
        'By probleme met lengte: skakel alles na een eenheid, bereken, en gee die antwoord in ŉ sinvolle eenheid.\n\nŉ Lint is 4 m lank. Drie stukke van 85 cm word afgesny. 4 m = 400 cm. 3 × 85 = 255 cm. 400 − 255 = 145 cm oor.\n\nDie meterstok hier is 100 cm lank. Een stuk van 85 cm is 8,5 van die 10 dele, en 15 cm bly oor.\n\nKontroleer: is die antwoord sinvol? ŉ Lint van 145 cm is korter as 4 m.',
        'For length problems: convert everything to one unit, calculate, and give the answer in a sensible unit.\n\nA ribbon is 4 m long. Three pieces of 85 cm are cut off. 4 m = 400 cm. 3 × 85 = 255 cm. 400 − 255 = 145 cm left.\n\nThe metre stick here is 100 cm long. One piece of 85 cm is 8,5 of the 10 parts, and 15 cm is left over.\n\nCheck: does the answer make sense? A ribbon of 145 cm is shorter than 4 m.',
      ),
      diagram: {
        svg: METRE,
        parts: [
          { id: 'start', x: 40, y: 190, name: B('0 cm', '0 cm'), info: B('Die begin van die meterstok.', 'The start of the metre stick.') },
          { id: 'piece', x: 176, y: 138, name: B('85 cm stuk', '85 cm piece'), info: B('Die blou deel is 85 cm van die 100 cm.', 'The blue part is 85 cm of the 100 cm.') },
          { id: 'left', x: 336, y: 138, name: B('15 cm oor', '15 cm left'), info: B('100 − 85 = 15 cm.', '100 − 85 = 15 cm.') },
          { id: 'end', x: 360, y: 190, name: B('100 cm = 1 m', '100 cm = 1 m'), info: B('Die einde: 100 cm is een meter.', 'The end: 100 cm is one metre.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Skryf 3 km 250 m in meter.', 'Write 3 km 250 m in metres.'], ['3 250 m', '3 250 m'], [['325 m', '325 m'], ['3 025 m', '3 025 m'], ['32 500 m', '32 500 m']], ['3 × 1 000 = 3 000, en 3 000 + 250 = 3 250.', '3 × 1 000 = 3 000, and 3 000 + 250 = 3 250.']),
    k(1, ['Skryf 2 1/2 m in sentimeter.', 'Write 2 1/2 m in centimetres.'], ['250 cm', '250 cm'], [['25 cm', '25 cm'], ['205 cm', '205 cm'], ['2 500 cm', '2 500 cm']], ['2 m = 200 cm en 1/2 m = 50 cm.', '2 m = 200 cm and 1/2 m = 50 cm.']),
    k(1, ['Watter eenheid pas die beste by die lengte van ŉ sokkerveld: mm, cm, m of km?', 'Which unit fits the length of a football field best: mm, cm, m or km?'], ['m', 'm'], [['mm', 'mm'], ['cm', 'cm'], ['km', 'km']], ['ŉ Veld is omtrent 100 m lank.', 'A field is about 100 m long.']),
    k(1, ['Hoeveel millimeter is 1 cm?', 'How many millimetres are in 1 cm?'], ['10', '10'], [['100', '100'], ['1 000', '1 000'], ['1', '1']], ['“Milli” beteken duisendste, en 10 mm vorm 1 cm.', '10 mm make 1 cm.']),
    k(2, ['Skryf 145 mm in sentimeter.', 'Write 145 mm in centimetres.'], ['14,5 cm', '14,5 cm'], [['145 cm', '145 cm'], ['1,45 cm', '1,45 cm'], ['1 450 cm', '1 450 cm']], ['145 ÷ 10 = 14,5.', '145 ÷ 10 = 14,5.']),
    k(2, ['Skryf 1,5 km in meter.', 'Write 1,5 km in metres.'], ['1 500 m', '1 500 m'], [['150 m', '150 m'], ['1 050 m', '1 050 m'], ['15 000 m', '15 000 m']], ['1,5 × 1 000 = 1 500.', '1,5 × 1 000 = 1 500.']),
    k(2, ['Watter eenheid pas die beste by die dikte van ŉ R5-muntstuk?', 'Which unit fits the thickness of a R5 coin best?'], ['mm', 'mm'], [['cm', 'cm'], ['m', 'm'], ['km', 'km']], ['ŉ Muntstuk is net ŉ paar millimeter dik.', 'A coin is only a few millimetres thick.']),
    k(2, ['Skryf 700 cm in meter.', 'Write 700 cm in metres.'], ['7 m', '7 m'], [['70 m', '70 m'], ['0,7 m', '0,7 m'], ['7 000 m', '7 000 m']], ['700 ÷ 100 = 7.', '700 ÷ 100 = 7.']),
    k(2, ['Wat is langer: 3 m of 250 cm?', 'Which is longer: 3 m or 250 cm?'], ['3 m', '3 m'], [['250 cm', '250 cm'], ['Hulle is ewe lank', 'They are equally long'], ['Jy kan nie verskillende eenhede vergelyk nie', 'You cannot compare different units']], ['3 m = 300 cm en 300 > 250.', '3 m = 300 cm and 300 > 250.']),
    k(2, ['Hoeveel meter is 5 km?', 'How many metres are in 5 km?'], ['5 000', '5 000'], [['500', '500'], ['50', '50'], ['50 000', '50 000']], ['5 × 1 000 = 5 000.', '5 × 1 000 = 5 000.']),
    k(3, ['Watter een is die langste: 1 km, 950 m of 90 000 cm?', 'Which is the longest: 1 km, 950 m or 90 000 cm?'], ['1 km', '1 km'], [['950 m', '950 m'], ['90 000 cm', '90 000 cm'], ['Al drie is ewe lank', 'All three are equally long']], ['In meter: 1 000 m, 950 m en 90 000 cm = 900 m.', 'In metres: 1 000 m, 950 m and 90 000 cm = 900 m.']),
    k(3, ['ŉ Lint is 4 m lank. Drie stukke van 85 cm word afgesny. Hoeveel is oor?', 'A ribbon is 4 m long. Three pieces of 85 cm are cut off. How much is left?'], ['145 cm', '145 cm'], [['315 cm', '315 cm'], ['255 cm', '255 cm'], ['175 cm', '175 cm']], ['400 − 3 × 85 = 400 − 255 = 145.', '400 − 3 × 85 = 400 − 255 = 145.']),
    k(3, ['Sipho spring 4,25 m ver en Lebo spring 412 cm. Wie spring verder en met hoeveel?', 'Sipho jumps 4,25 m and Lebo jumps 412 cm. Who jumps further and by how much?'], ['Sipho, 13 cm verder', 'Sipho, by 13 cm'], [['Lebo, 13 cm verder', 'Lebo, by 13 cm'], ['Sipho, 3 cm verder', 'Sipho, by 3 cm'], ['Sipho, 130 cm verder', 'Sipho, by 130 cm']], ['4,25 m = 425 cm. 425 − 412 = 13 cm.', '4,25 m = 425 cm. 425 − 412 = 13 cm.']),
    k(3, ['Skryf 3 400 mm in meter.', 'Write 3 400 mm in metres.'], ['3,4 m', '3,4 m'], [['34 m', '34 m'], ['0,34 m', '0,34 m'], ['340 m', '340 m']], ['3 400 mm ÷ 10 = 340 cm; 340 ÷ 100 = 3,4 m.', '3 400 mm ÷ 10 = 340 cm; 340 ÷ 100 = 3,4 m.']),
    k(3, ['Thabo sê 5 km = 500 m omdat “kilo” 100 beteken. Wat is sy fout?', 'Thabo says 5 km = 500 m because “kilo” means 100. What is his mistake?'], ['“Kilo” beteken 1 000, so 5 km = 5 000 m.', '“Kilo” means 1 000, so 5 km = 5 000 m.'], [['“Kilo” beteken 10, so 5 km = 50 m.', '“Kilo” means 10, so 5 km = 50 m.'], ['5 km is minder as 500 m.', '5 km is less than 500 m.'], ['Hy het nie ŉ fout gemaak nie.', 'He made no mistake.']], ['1 km = 1 000 m, so 5 km = 5 × 1 000.', '1 km = 1 000 m, so 5 km = 5 × 1 000.']),
    k(3, ['ŉ Potlood se punt is op die 3de klein merkie na die 7 cm-merk. Hoe lank is dit?', 'A pencil’s tip is on the 3rd small mark after the 7 cm mark. How long is it?'], ['7,3 cm (= 73 mm)', '7,3 cm (= 73 mm)'], [['73 cm', '73 cm'], ['7,03 cm', '7,03 cm'], ['37 mm', '37 mm']], ['7 cm + 3 mm = 73 mm = 7,3 cm.', '7 cm + 3 mm = 73 mm = 7,3 cm.']),
    k(4, ['Sipho stap elke dag 1 km 200 m soontoe en terug skool toe. Hoe ver stap hy in 5 dae?', 'Sipho walks 1 km 200 m to school and back every day. How far does he walk in 5 days?'], ['12 km', '12 km'], [['6 km', '6 km'], ['2,4 km', '2,4 km'], ['24 km', '24 km']], ['Een dag: 2 × 1 200 = 2 400 m. 5 dae: 12 000 m = 12 km.', 'One day: 2 × 1 200 = 2 400 m. 5 days: 12 000 m = 12 km.']),
    k(4, ['ŉ Tou van 6 m word in stukke van 75 cm gesny. Hoeveel stukke?', 'A rope of 6 m is cut into pieces of 75 cm. How many pieces?'], ['8', '8'], [['7', '7'], ['9', '9'], ['80', '80']], ['600 ÷ 75 = 8.', '600 ÷ 75 = 8.']),
    k(4, ['Watter een is die langste: 1,2 km, 1 250 m, 120 000 cm of 1 205 m?', 'Which is the longest: 1,2 km, 1 250 m, 120 000 cm or 1 205 m?'], ['1 250 m', '1 250 m'], [['1,2 km', '1,2 km'], ['120 000 cm', '120 000 cm'], ['1 205 m', '1 205 m']], ['In meter: 1 200, 1 250, 1 200 en 1 205.', 'In metres: 1 200, 1 250, 1 200 and 1 205.']),
    k(4, ['ŉ Rok het 2 1/2 m materiaal nodig. Hoeveel sentimeter materiaal vir 3 rokke?', 'A dress needs 2 1/2 m of material. How many centimetres of material for 3 dresses?'], ['750 cm', '750 cm'], [['7 500 cm', '7 500 cm'], ['75 cm', '75 cm'], ['650 cm', '650 cm']], ['3 × 250 = 750 cm (= 7,5 m).', '3 × 250 = 750 cm (= 7,5 m).']),
    k(4, ['ŉ Atletiekbaan is 400 m rondom. Hoeveel rondtes is 2 km?', 'An athletics track is 400 m round. How many laps is 2 km?'], ['5', '5'], [['4', '4'], ['8', '8'], ['50', '50']], ['2 km = 2 000 m en 2 000 ÷ 400 = 5.', '2 km = 2 000 m and 2 000 ÷ 400 = 5.']),
    k(5, ['ŉ Slak beweeg 3 mm elke sekonde. Hoeveel sentimeter kruip dit in 2 minute?', 'A snail moves 3 mm every second. How many centimetres does it crawl in 2 minutes?'], ['36 cm', '36 cm'], [['6 cm', '6 cm'], ['360 cm', '360 cm'], ['3,6 cm', '3,6 cm']], ['2 minute = 120 s. 120 × 3 = 360 mm = 36 cm.', '2 minutes = 120 s. 120 × 3 = 360 mm = 36 cm.']),
    k(5, ['ŉ Maatband is 3 m lank. Eers word 1 m 15 cm afgesny, dan twee keer 62 cm. Hoeveel bly oor?', 'A tape is 3 m long. First 1 m 15 cm is cut off, then 62 cm twice. How much is left?'], ['61 cm', '61 cm'], [['71 cm', '71 cm'], ['59 cm', '59 cm'], ['121 cm', '121 cm']], ['300 − 115 = 185; 185 − 62 − 62 = 61.', '300 − 115 = 185; 185 − 62 − 62 = 61.']),
    k(5, ['ŉ Leerder se tree is omtrent 60 cm lank. Omtrent hoeveel treë is dit vir 1 km?', 'A learner’s step is about 60 cm long. About how many steps are in 1 km?'], ['Omtrent 1 700', 'About 1 700'], [['Omtrent 170', 'About 170'], ['Omtrent 17 000', 'About 17 000'], ['Omtrent 600', 'About 600']], ['1 km = 100 000 cm; 100 000 ÷ 60 ≈ 1 667, omtrent 1 700.', '1 km = 100 000 cm; 100 000 ÷ 60 ≈ 1 667, about 1 700.']),
  ],
};

export const UNITS_MATHS2: Unit[] = [U11, U12, U13, U14, U15, U16, U17, U18, U19, U20];
