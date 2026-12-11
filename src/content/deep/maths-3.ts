// Deep course "maths": units 21-30 (mass, capacity, clocks, calendars and time zones, perimeter and area,
// position and grids, pictograms and bar graphs, pie charts, probability, big-number place value).
// Decimal comma in both languages (3,5), numbers with a thin gap (1 250), rand as R12,50.
import { B, type Ask, type Page, type Unit } from './kit';

type L = string | [string, string];
type H = 1 | 2 | 3 | 4 | 5;
type P = [string, string];

/** keeps "1 250" together on one line (no-break space between the groups of three digits) */
const nb = (s: string): string => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ');
const both = (x: L) => B(nb(typeof x === 'string' ? x : x[0]), nb(typeof x === 'string' ? x : x[1]));

/** one question: hardness, [question af, en], right answer, three wrong answers, [why af, en]; a plain string is used for both languages */
const k = (hard: H, qq: P, a: L, w: [L, L, L], why: P, pic?: string): Ask => ({
  q: both(qq),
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

// small SVG helpers (the stroke is always #333, width 2)
const S = 'stroke="#333" stroke-width="2"';
const rect = (x: number, y: number, w: number, h: number, f: string, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${S}/>`;
const circ = (x: number, y: number, r: number, f: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${S}/>`;
const line = (x1: number, y1: number, x2: number, y2: number, w = 2) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#333" stroke-width="${w}" stroke-linecap="round"/>`;
const poly = (pts: Array<[number, number]>, f: string) => `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="${f}" ${S} stroke-linejoin="round"/>`;
/** point at angle deg (clockwise from 12 o'clock) and radius r around (cx, cy) */
const at = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];

// ---------- Unit 21: mass ----------
const scaleSvg = (() => {
  let s = rect(70, 125, 260, 150, '#cfe3f5', 18) + rect(185, 108, 30, 18, '#e8e8e8', 3) + rect(105, 88, 190, 22, '#f6dfa8', 8) + circ(200, 200, 66, '#ffffff');
  for (let i = 0; i < 50; i++) {
    const a = i * 7.2;
    const r1 = i % 10 === 0 ? 46 : i % 5 === 0 ? 52 : 56;
    const [x1, y1] = at(200, 200, r1, a);
    const [x2, y2] = at(200, 200, 62, a);
    s += line(x1, y1, x2, y2, i % 10 === 0 ? 3 : 1.5);
  }
  const [px, py] = at(200, 200, 46, 108);
  s += line(200, 200, px, py, 4).replace('#333', '#d9342b') + circ(200, 200, 6, '#d9342b');
  return s;
})();

const U21: Unit = {
  id: 'maths-mass-units',
  title: B('Massa: gram en kilogram', 'Mass: grams and kilograms'),
  blurb: B('Hoeveel weeg ’n sak meel in gram?', 'How many grams does a bag of flour weigh?'),
  pic: 'balance-scale',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Mathematics', topic: 'Mass' }, { grade: 5, term: 3, subject: 'Mathematics', topic: 'Mass' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Mass' }],
  pages: [
    pg(
      ['Gram en kilogram', 'Grams and kilograms'],
      [
        'Massa vertel ons hoe swaar iets is. Ons meet massa in gram (g) en kilogram (kg).\n\n’n Paperclip het ’n massa van ongeveer 1 g. ’n Pak suiker is 1 kg. ’n Brood is ongeveer 700 g.\n\nDie belangrikste feit: 1 kg = 1 000 g.',
        'Mass tells us how heavy something is. We measure mass in grams (g) and kilograms (kg).\n\nA paperclip has a mass of about 1 g. A bag of sugar is 1 kg. A loaf of bread is about 700 g.\n\nThe most important fact: 1 kg = 1 000 g.',
      ],
      { pic: 'balance-scale', fun: ['’n Kilogram vere en ’n kilogram klippe het presies dieselfde massa. Die vere neem net baie meer plek in.', 'A kilogram of feathers and a kilogram of stones have exactly the same mass. The feathers just take up much more space.'] },
    ),
    pg(
      ['Lees ’n skaal', 'Reading a scale'],
      [
        'Op ’n kombuisskaal wys ’n wyser die massa. Kyk eers waar die skaal begin (0) en hoeveel elke klein streepie werd is.\n\nOp hierdie skaal is elke lang streep 1 kg en tussen twee lang strepe is 10 klein strepe: elke klein streep is 100 g.\n\nDie wyser is presies halfpad tussen 1 kg en 2 kg. Die massa is 1 500 g, of 1,5 kg.',
        'On a kitchen scale a pointer shows the mass. First see where the scale starts (0) and what each small mark is worth.\n\nOn this scale each long mark is 1 kg and between two long marks there are 10 small marks: each small mark is 100 g.\n\nThe pointer is exactly half-way between 1 kg and 2 kg. The mass is 1 500 g, or 1,5 kg.',
      ],
      {
        diagram: {
          svg: scaleSvg,
          parts: [
            part('pan', 200, 99, ['Skaalbord', 'Weighing pan'], ['Hier sit jy die ding wat jy wil weeg.', 'You put the thing you want to weigh here.']),
            part('zero', 200, 146, ['Nul', 'Zero'], ['Die skaal begin by 0 g. Die wyser moet hier wys voor jy iets weeg.', 'The scale starts at 0 g. The pointer must show this before you weigh anything.']),
            part('long', 252, 184, ['1 kg-merk', '1 kg mark'], ['Elke lang streep is 1 kg (1 000 g).', 'Each long mark is 1 kg (1 000 g).']),
            part('small', 222, 147, ['Klein streep', 'Small mark'], ['Elke klein streep is 100 g, want 1 000 g ÷ 10 = 100 g.', 'Each small mark is 100 g, because 1 000 g ÷ 10 = 100 g.']),
            part('pointer', 224, 207, ['Wyser', 'Pointer'], ['Die wyser wys 1,5 kg (1 500 g): halfpad tussen 1 kg en 2 kg.', 'The pointer shows 1,5 kg (1 500 g): half-way between 1 kg and 2 kg.']),
          ],
        },
      },
    ),
    pg(
      ['Skakel om', 'Converting'],
      [
        'Van kg na g: vermenigvuldig met 1 000. 3 kg = 3 × 1 000 = 3 000 g.\n\nVan g na kg: deel deur 1 000. 4 500 g = 4 500 ÷ 1 000 = 4,5 kg.\n\nBreuke help: ½ kg = 500 g, ¼ kg = 250 g, ¾ kg = 750 g. En 1,25 kg = 1 kg + 250 g = 1 250 g.',
        'From kg to g: multiply by 1 000. 3 kg = 3 × 1 000 = 3 000 g.\n\nFrom g to kg: divide by 1 000. 4 500 g = 4 500 ÷ 1 000 = 4,5 kg.\n\nFractions help: ½ kg = 500 g, ¼ kg = 250 g, ¾ kg = 750 g. And 1,25 kg = 1 kg + 250 g = 1 250 g.',
      ],
      { pic: 'counterclockwise-arrows-button' },
    ),
    pg(
      ['Reken met massa', 'Calculating with mass'],
      [
        'Maak eers alles dieselfde eenheid, dan reken jy.\n\nVoorbeeld: ’n 2 kg-sak meel, en 750 g word gebruik. 2 kg = 2 000 g. Oor: 2 000 − 750 = 1 250 g.\n\nPryse: rys kos R18 per kg. 2,5 kg kos 2,5 × R18 = R45.\n\nGelyke dele: 5 gelyke appels weeg saam 1 kg. Een appel: 1 000 g ÷ 5 = 200 g.',
        'First make everything the same unit, then calculate.\n\nExample: a 2 kg bag of flour, and 750 g is used. 2 kg = 2 000 g. Left: 2 000 − 750 = 1 250 g.\n\nPrices: rice costs R18 per kg. 2,5 kg costs 2,5 × R18 = R45.\n\nEqual parts: 5 equal apples weigh 1 kg together. One apple: 1 000 g ÷ 5 = 200 g.',
      ],
      { pic: 'shopping-cart' },
    ),
    pg(
      ['Skat sinvol', 'Sensible estimates'],
      [
        'Kies die eenheid wat pas. ’n Teelepel sout: gram. ’n Sak sement: kilogram.\n\nOnthou: ’n groter getal beteken nie altyd swaarder nie, as die eenhede verskil. 900 g is minder as 1 kg, al is 900 groter as 1.\n\nVergelyk altyd in dieselfde eenheid.',
        'Choose the unit that fits. A teaspoon of salt: grams. A bag of cement: kilograms.\n\nRemember: a bigger number does not always mean heavier when the units differ. 900 g is less than 1 kg, even though 900 is bigger than 1.\n\nAlways compare in the same unit.',
      ],
      { pic: 'package' },
    ),
  ],
  asks: [
    k(1, ['Hoeveel gram is 1 kilogram?', 'How many grams are in 1 kilogram?'], '1 000 g', ['100 g', '10 g', '10 000 g'], ['1 kilogram is 1 000 gram.', '1 kilogram is 1 000 grams.']),
    k(1, ['Watter een meet ons die beste in gram?', 'Which is best measured in grams?'], ['’n Teelepel sout', 'A teaspoon of salt'], [['’n Minibus-taxi', 'A minibus taxi'], ['’n Sak sement', 'A bag of cement'], ['’n Kruiwa vol sand', 'A wheelbarrow of sand']], ['’n Teelepel sout is baie lig, dus gram.', 'A teaspoon of salt is very light, so grams.']),
    k(1, ['Een kilogram vere en een kilogram klippe: wat is waar?', 'One kilogram of feathers and one kilogram of stones: which is true?'], ['Hulle het dieselfde massa.', 'They have the same mass.'], [['Die klippe is swaarder.', 'The stones are heavier.'], ['Die vere is swaarder.', 'The feathers are heavier.'], ['Die vere is swaarder, want hulle neem meer plek in.', 'The feathers are heavier, because they take up more space.']], ['Albei is 1 kg, so die massa is dieselfde.', 'Both are 1 kg, so the mass is the same.']),
    k(1, ['Op ’n skaal is elke lang streep 1 kg. Die wyser is op die derde lang streep ná die nul. Hoeveel kg?', 'On a scale each long mark is 1 kg. The pointer is on the third long mark after zero. How many kg?'], '3 kg', ['2 kg', '4 kg', '30 kg'], ['Tel die lang strepe: 1, 2, 3. Dit is 3 kg.', 'Count the long marks: 1, 2, 3. That is 3 kg.']),
    k(2, ['Hoeveel gram is 3 kg?', 'How many grams are 3 kg?'], '3 000 g', ['300 g', '30 g', '30 000 g'], ['3 × 1 000 = 3 000.', '3 × 1 000 = 3 000.']),
    k(2, ['Skakel 4 000 g om na kg.', 'Convert 4 000 g to kg.'], '4 kg', ['40 kg', '400 kg', '0,4 kg'], ['4 000 ÷ 1 000 = 4.', '4 000 ÷ 1 000 = 4.']),
    k(2, ['Hoeveel gram is ¼ kg?', 'How many grams are ¼ kg?'], '250 g', ['25 g', '400 g', '2 500 g'], ['¼ van 1 000 g is 1 000 ÷ 4 = 250 g.', '¼ of 1 000 g is 1 000 ÷ 4 = 250 g.']),
    k(2, ['Die wyser staan presies halfpad tussen 1 kg en 2 kg. Wat is die lesing?', 'The pointer is exactly half-way between 1 kg and 2 kg. What is the reading?'], '1 500 g', ['150 g', '1 050 g', '2 500 g'], ['Halfpad tussen 1 000 g en 2 000 g is 1 500 g.', 'Half-way between 1 000 g and 2 000 g is 1 500 g.']),
    k(2, ['Watter massa is die ligste?', 'Which mass is the lightest?'], '1 500 g', ['2 kg', '1 900 g', '2 100 g'], ['Skakel almal om na gram: 2 000, 1 500, 1 900, 2 100. Die kleinste is 1 500 g.', 'Convert all to grams: 2 000, 1 500, 1 900, 2 100. The smallest is 1 500 g.']),
    k(2, ['Twee sakke suiker van 500 g elk word saam geweeg. Hoeveel is dit?', 'Two bags of sugar of 500 g each are weighed together. How much is that?'], '1 kg', ['1 g', '100 g', '1 000 kg'], ['500 g + 500 g = 1 000 g = 1 kg.', '500 g + 500 g = 1 000 g = 1 kg.']),
    k(3, ['Skakel 2½ kg om na gram.', 'Convert 2½ kg to grams.'], '2 500 g', ['2 050 g', '250 g', '2 100 g'], ['2 kg = 2 000 g en ½ kg = 500 g. Saam 2 500 g.', '2 kg = 2 000 g and ½ kg = 500 g. Together 2 500 g.']),
    k(3, ['Skakel 3 750 g om na kg.', 'Convert 3 750 g to kg.'], '3,75 kg', ['37,5 kg', '0,375 kg', '375 kg'], ['3 750 ÷ 1 000 = 3,75.', '3 750 ÷ 1 000 = 3,75.']),
    k(3, ['’n 2 kg-sak meel. 750 g word gebruik. Hoeveel bly oor?', 'A 2 kg bag of flour. 750 g is used. How much is left?'], '1 250 g', ['1 750 g', '2 750 g', '1 350 g'], ['2 kg = 2 000 g. 2 000 − 750 = 1 250 g.', '2 kg = 2 000 g. 2 000 − 750 = 1 250 g.']),
    k(3, ['Rys kos R18 per kg. Wat kos 2,5 kg?', 'Rice costs R18 per kg. What do 2,5 kg cost?'], 'R45', ['R36', 'R41', 'R54'], ['2 kg kos R36 en ½ kg kos R9. R36 + R9 = R45.', '2 kg cost R36 and ½ kg costs R9. R36 + R9 = R45.']),
    k(3, ['Vyf gelyke appels weeg saam 1 kg. Hoeveel weeg een appel?', 'Five equal apples weigh 1 kg together. How much does one apple weigh?'], '200 g', ['500 g', '20 g', '250 g'], ['1 000 g ÷ 5 = 200 g.', '1 000 g ÷ 5 = 200 g.']),
    k(3, ['’n Baba het 3 kg 200 g geweeg. ’n Maand later weeg sy 4 kg 100 g. Met hoeveel gram het sy bygekom?', 'A baby weighed 3 kg 200 g. A month later she weighs 4 kg 100 g. By how many grams did she gain?'], '900 g', ['1 100 g', '90 g', '7 300 g'], ['4 100 g − 3 200 g = 900 g.', '4 100 g − 3 200 g = 900 g.']),
    k(4, ['Watter massa is die swaarste?', 'Which mass is the heaviest?'], '2 500 g', ['2,05 kg', '2 kg 50 g', '205 g'], ['Skakel om: 2 050 g, 2 500 g, 2 050 g, 205 g. Die grootste is 2 500 g.', 'Convert: 2 050 g, 2 500 g, 2 050 g, 205 g. The biggest is 2 500 g.']),
    k(4, ['’n 10 kg-sak aartappels kos R65. Los aartappels kos R7 per kg. Hoeveel per kg spaar jy met die sak?', 'A 10 kg bag of potatoes costs R65. Loose potatoes cost R7 per kg. How much per kg do you save with the bag?'], 'R0,50', ['R6,50', 'R5', 'R0,05'], ['Die sak kos R65 ÷ 10 = R6,50 per kg. R7 − R6,50 = R0,50.', 'The bag costs R65 ÷ 10 = R6,50 per kg. R7 − R6,50 = R0,50.']),
    k(4, ['Thabo sê 3 500 g is 35 kg. Wie is reg?', 'Thabo says 3 500 g is 35 kg. Who is right?'], ['Hy is verkeerd: 3 500 ÷ 1 000 = 3,5 kg.', 'He is wrong: 3 500 ÷ 1 000 = 3,5 kg.'], [['Hy is reg: 100 g maak 1 kg.', 'He is right: 100 g make 1 kg.'], ['Hy is verkeerd: dit is 350 kg.', 'He is wrong: it is 350 kg.'], ['Hy is reg: 3 500 het twee nulle.', 'He is right: 3 500 has two zeros.']], ['1 kg is 1 000 g, so ons deel deur 1 000.', '1 kg is 1 000 g, so we divide by 1 000.']),
    k(4, ['’n Winkelier pak 20 kg neute in pakkies van 250 g. Hoeveel pakkies kry hy?', 'A shopkeeper packs 20 kg of nuts into packets of 250 g. How many packets does he get?'], '80', ['8', '800', '40'], ['20 kg = 20 000 g. 20 000 ÷ 250 = 80.', '20 kg = 20 000 g. 20 000 ÷ 250 = 80.']),
    k(4, ['Twee pakkies weeg saam 3 kg. Een weeg 1 250 g. Hoeveel weeg die ander?', 'Two parcels weigh 3 kg together. One weighs 1 250 g. How much does the other weigh?'], '1 750 g', ['1 250 g', '2 250 g', '4 250 g'], ['3 000 g − 1 250 g = 1 750 g.', '3 000 g − 1 250 g = 1 750 g.']),
    k(5, ['’n Resep gebruik ¾ kg maalvleis vir 4 mense. Hoeveel gram is nodig vir 12 mense?', 'A recipe uses ¾ kg of mince for 4 people. How many grams are needed for 12 people?'], '2 250 g', ['2 750 g', '3 000 g', '1 500 g'], ['¾ kg = 750 g. 12 is 3 keer 4, so 3 × 750 g = 2 250 g.', '¾ kg = 750 g. 12 is 3 times 4, so 3 × 750 g = 2 250 g.']),
    k(5, ['’n Boks met 24 blikkies weeg 6 kg 200 g. Die leë boks weeg 800 g. Hoeveel weeg een blikkie?', 'A box of 24 tins weighs 6 kg 200 g. The empty box weighs 800 g. How much does one tin weigh?'], '225 g', ['258 g', '250 g', '275 g'], ['6 200 − 800 = 5 400 g vir die blikkies. 5 400 ÷ 24 = 225 g.', '6 200 − 800 = 5 400 g for the tins. 5 400 ÷ 24 = 225 g.']),
    k(5, ['’n 2 kg-sak rys kos R36 en ’n 5 kg-sak kos R100. Watter stelling is reg?', 'A 2 kg bag of rice costs R36 and a 5 kg bag costs R100. Which statement is correct?'], ['Die 2 kg-sak is goedkoper per kg (R18 teenoor R20).', 'The 2 kg bag is cheaper per kg (R18 versus R20).'], [['Die 5 kg-sak is goedkoper per kg omdat dit groter is.', 'The 5 kg bag is cheaper per kg because it is bigger.'], ['Albei kos dieselfde per kg.', 'Both cost the same per kg.'], ['Die 5 kg-sak kos R18 per kg.', 'The 5 kg bag costs R18 per kg.']], ['R36 ÷ 2 = R18 per kg, en R100 ÷ 5 = R20 per kg.', 'R36 ÷ 2 = R18 per kg, and R100 ÷ 5 = R20 per kg.']),
  ],
};

// ---------- Unit 22: capacity ----------
const jugSvg = (() => {
  const xl = (y: number) => 145 - (15 * (250 - y)) / 180;
  const xr = (y: number) => 255 + (15 * (250 - y)) / 180;
  const wy = 115; // 750 ml
  let s = `<path d="M${xr(150)},150 C${xr(150) + 55},150 ${xr(150) + 55},215 ${xr(215)},215" fill="none" stroke="#333" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="M${xr(150)},150 C${xr(150) + 55},150 ${xr(150) + 55},215 ${xr(215)},215" fill="none" stroke="#e9eef2" stroke-width="5" stroke-linecap="round"/>`;
  s += poly([[xl(70) + 2, 66], [104, 56], [xl(70) + 12, 96]], '#f1f6fa');
  s += poly([[xl(70), 70], [xr(70), 70], [xr(250), 250], [xl(250), 250]], '#f1f6fa');
  s += poly([[xl(wy), wy], [xr(wy), wy], [xr(250), 250], [xl(250), 250]], '#9fd0f2');
  for (let i = 1; i <= 4; i++) {
    const y = 250 - 45 * i;
    s += line(xl(y), y, xl(y) + (i % 2 === 0 ? 34 : 22), y, 2.5);
  }
  s += line(xl(250), 252, xr(250), 252, 4);
  return s;
})();

const U22: Unit = {
  id: 'maths-capacity-units',
  title: B('Kapasiteit: ml, l en kl', 'Capacity: ml, l and kl'),
  blurb: B('Hoeveel koppies pas in ’n 2-liter-bottel?', 'How many cups fit into a 2 litre bottle?'),
  pic: 'droplet',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Mathematics', topic: 'Capacity/volume' }, { grade: 5, term: 3, subject: 'Mathematics', topic: 'Capacity/volume' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Capacity/volume' }],
  pages: [
    pg(
      ['Kapasiteit', 'Capacity'],
      [
        'Kapasiteit is hoeveel vloeistof ’n houer kan hou. ’n Koppie, ’n emmer en ’n swembad het elk ’n ander kapasiteit.\n\nOns meet in milliliter (ml) en liter (l). ’n Teelepel is ongeveer 5 ml. ’n Melkbottel is 1 l. ’n Koeldrankblikkie is ongeveer 340 ml.',
        'Capacity is how much liquid a container can hold. A cup, a bucket and a swimming pool each have a different capacity.\n\nWe measure in millilitres (ml) and litres (l). A teaspoon is about 5 ml. A milk bottle is 1 l. A can of cooldrink is about 340 ml.',
      ],
      { pic: 'glass-of-milk', fun: ['’n Gemiddelde Olimpiese swembad hou ongeveer 2 500 kl water: genoeg vir 2,5 miljoen melkbottels.', 'An Olympic swimming pool holds about 2 500 kl of water: enough to fill 2,5 million milk bottles.'] },
    ),
    pg(
      ['Die maatbeker', 'The measuring jug'],
      [
        'Op ’n maatbeker lees jy die vlak van die water af. Kyk hoeveel ml elke streep werd is.\n\nHierdie beker hou 1 l (1 000 ml). Die strepe is 250 ml uitmekaar: 250, 500, 750, 1 000.\n\nDie water staan by die derde streep: 750 ml. Lees altyd op ooghoogte, met die oppervlak reg voor jou.',
        'On a measuring jug you read the level of the water. Check how many ml each mark is worth.\n\nThis jug holds 1 l (1 000 ml). The marks are 250 ml apart: 250, 500, 750, 1 000.\n\nThe water stands at the third mark: 750 ml. Always read at eye level, with the surface straight in front of you.',
      ],
      {
        diagram: {
          svg: jugSvg,
          parts: [
            part('spout', 118, 64, ['Tuit', 'Spout'], ['Daardeur gooi jy die water sonder om te mors.', 'You pour the water through it without spilling.']),
            part('handle', 316, 182, ['Handvatsel', 'Handle'], ['Hou die beker daaraan vas.', 'Hold the jug by it.']),
            part('full', 160, 70, ['1 l-streep', '1 l mark'], ['Die boonste streep is 1 l = 1 000 ml.', 'The top mark is 1 l = 1 000 ml.']),
            part('level', 200, 115, ['Watervlak', 'Water level'], ['Die water staan by 750 ml: drie van die vier gelyke dele.', 'The water stands at 750 ml: three of the four equal parts.']),
            part('half', 168, 160, ['500 ml-streep', '500 ml mark'], ['Halfpad is 500 ml, die helfte van 1 l.', 'Half-way is 500 ml, half of 1 l.']),
            part('base', 200, 242, ['Nul', 'Zero'], ['Onder is 0 ml: die beker is leeg.', 'The bottom is 0 ml: the jug is empty.']),
          ],
        },
      },
    ),
    pg(
      ['Milliliter, liter, kiloliter', 'Millilitres, litres, kilolitres'],
      [
        '1 l = 1 000 ml. 1 kl (kiloliter) = 1 000 l.\n\nVan l na ml: × 1 000. 2,4 l = 2 400 ml. Van ml na l: ÷ 1 000. 3 500 ml = 3,5 l.\n\nVan kl na l: × 1 000. 4 kl = 4 000 l.\n\nVir ’n swembad of ’n watertenk gebruik ons kl; vir ’n teelepel ml.',
        '1 l = 1 000 ml. 1 kl (kilolitre) = 1 000 l.\n\nFrom l to ml: × 1 000. 2,4 l = 2 400 ml. From ml to l: ÷ 1 000. 3 500 ml = 3,5 l.\n\nFrom kl to l: × 1 000. 4 kl = 4 000 l.\n\nFor a swimming pool or a water tank we use kl; for a teaspoon, ml.',
      ],
      { pic: 'water-wave' },
    ),
    pg(
      ['Reken met vloeistof', 'Calculating with liquids'],
      [
        'Skakel eers om na dieselfde eenheid.\n\nVerdeel: ’n 2 l-kan vul koppies van 250 ml. 2 l = 2 000 ml. 2 000 ÷ 250 = 8 koppies.\n\nMeer stappe: ’n tenk hou 1,5 kl = 1 500 l. Daar word elke dag 400 l gebruik. Na 3 dae: 1 500 − 3 × 400 = 1 500 − 1 200 = 300 l oor.',
        'First convert to the same unit.\n\nSharing: a 2 l jug fills cups of 250 ml. 2 l = 2 000 ml. 2 000 ÷ 250 = 8 cups.\n\nMore steps: a tank holds 1,5 kl = 1 500 l. 400 l is used each day. After 3 days: 1 500 − 3 × 400 = 1 500 − 1 200 = 300 l left.',
      ],
      { pic: 'potable-water' },
    ),
    pg(
      ['Water is kosbaar', 'Water is precious'],
      [
        'In droë dele van Suid-Afrika, soos die Karoo, is water skaars. ’n Kraan wat drup, mors water.\n\nAs ’n kraan 20 ml per minuut verloor, is dit 20 × 60 = 1 200 ml in ’n uur. In ’n hele dag (24 uur) is dit 28 800 ml, byna 29 l.\n\nKlein hoeveelhede word groot as jy hulle oor tyd optel.',
        'In dry parts of South Africa, such as the Karoo, water is scarce. A dripping tap wastes water.\n\nIf a tap loses 20 ml per minute, that is 20 × 60 = 1 200 ml in an hour. In a whole day (24 hours) it is 28 800 ml, almost 29 l.\n\nSmall amounts become big when you add them up over time.',
      ],
      { pic: 'droplet' },
    ),
  ],
  asks: [
    k(1, ['Hoeveel ml is 1 liter?', 'How many ml are in 1 litre?'], '1 000 ml', ['100 ml', '10 ml', '10 000 ml'], ['1 l = 1 000 ml.', '1 l = 1 000 ml.']),
    k(1, ['Hoeveel liter is 1 kiloliter?', 'How many litres are in 1 kilolitre?'], '1 000 l', ['100 l', '10 l', '10 000 l'], ['1 kl = 1 000 l.', '1 kl = 1 000 l.']),
    k(1, ['Watter een hou ongeveer 5 ml?', 'Which holds about 5 ml?'], ['’n Teelepel', 'A teaspoon'], [['’n Emmer', 'A bucket'], ['’n Bad', 'A bath'], ['’n Melkbottel', 'A milk bottle']], ['’n Teelepel is ongeveer 5 ml.', 'A teaspoon is about 5 ml.']),
    k(1, ['Watter eenheid pas die beste by die water in ’n swembad?', 'Which unit fits the water in a swimming pool best?'], ['Kiloliter (kl)', 'Kilolitre (kl)'], [['Milliliter (ml)', 'Millilitre (ml)'], ['Gram (g)', 'Gram (g)'], ['Millimeter (mm)', 'Millimetre (mm)']], ['’n Swembad hou baie duisende liter, dus kl.', 'A pool holds many thousands of litres, so kl.']),
    k(2, ['Skakel 3 l om na ml.', 'Convert 3 l to ml.'], '3 000 ml', ['300 ml', '30 ml', '30 000 ml'], ['3 × 1 000 = 3 000.', '3 × 1 000 = 3 000.']),
    k(2, ['Skakel 5 000 ml om na l.', 'Convert 5 000 ml to l.'], '5 l', ['50 l', '500 l', '0,5 l'], ['5 000 ÷ 1 000 = 5.', '5 000 ÷ 1 000 = 5.']),
    k(2, ['Hoeveel ml is ½ liter?', 'How many ml are in ½ litre?'], '500 ml', ['50 ml', '200 ml', '5 000 ml'], ['Die helfte van 1 000 ml is 500 ml.', 'Half of 1 000 ml is 500 ml.']),
    k(2, ['Die water in ’n maatbeker staan halfpad tussen die 500 ml- en 1 000 ml-streep. Hoeveel ml?', 'The water in a measuring jug is half-way between the 500 ml and 1 000 ml marks. How many ml?'], '750 ml', ['550 ml', '800 ml', '1 500 ml'], ['Halfpad tussen 500 en 1 000 is 750.', 'Half-way between 500 and 1 000 is 750.']),
    k(2, ['Hoeveel koppies van 250 ml kan jy uit 1 l vul?', 'How many cups of 250 ml can you fill from 1 l?'], '4', ['2', '5', '40'], ['1 000 ÷ 250 = 4.', '1 000 ÷ 250 = 4.']),
    k(2, ['Skakel 2 kl om na liter.', 'Convert 2 kl to litres.'], '2 000 l', ['200 l', '20 l', '2 000 ml'], ['2 × 1 000 = 2 000 l.', '2 × 1 000 = 2 000 l.']),
    k(3, ['Skakel 3½ l om na ml.', 'Convert 3½ l to ml.'], '3 500 ml', ['3 050 ml', '350 ml', '3 005 ml'], ['3 l = 3 000 ml en ½ l = 500 ml. Saam 3 500 ml.', '3 l = 3 000 ml and ½ l = 500 ml. Together 3 500 ml.']),
    k(3, ['Skakel 2,4 l om na ml.', 'Convert 2,4 l to ml.'], '2 400 ml', ['240 ml', '2 040 ml', '24 000 ml'], ['2,4 × 1 000 = 2 400.', '2,4 × 1 000 = 2 400.']),
    k(3, ['’n 2 l-kan vul koppies van 250 ml. Hoeveel koppies?', 'A 2 l jug fills cups of 250 ml. How many cups?'], '8', ['4', '80', '12'], ['2 000 ÷ 250 = 8.', '2 000 ÷ 250 = 8.']),
    k(3, ['Daar is 1,5 l sap. Dan word 400 ml gedrink. Hoeveel ml bly oor?', 'There is 1,5 l of juice. Then 400 ml is drunk. How many ml are left?'], '1 100 ml', ['1 400 ml', '1 460 ml', '1 900 ml'], ['1,5 l = 1 500 ml. 1 500 − 400 = 1 100 ml.', '1,5 l = 1 500 ml. 1 500 − 400 = 1 100 ml.']),
    k(3, ['Ses blikkies koeldrank van 340 ml elk. Hoeveel ml is dit altesaam?', 'Six cans of cooldrink of 340 ml each. How many ml is that altogether?'], '2 040 ml', ['2 400 ml', '1 940 ml', '346 ml'], ['6 × 340 = 6 × 300 + 6 × 40 = 1 800 + 240 = 2 040 ml.', '6 × 340 = 6 × 300 + 6 × 40 = 1 800 + 240 = 2 040 ml.']),
    k(3, ['Watter is die meeste?', 'Which is the most?'], '2,5 l', ['2 050 ml', '2 l 50 ml', '250 ml'], ['2,5 l = 2 500 ml. Die ander is 2 050, 2 050 en 250 ml.', '2,5 l = 2 500 ml. The others are 2 050, 2 050 and 250 ml.']),
    k(4, ['’n Tenk hou 1,5 kl. Daar word elke dag 400 l gebruik. Hoeveel liter bly oor ná 3 dae?', 'A tank holds 1,5 kl. 400 l is used each day. How many litres are left after 3 days?'], '300 l', ['1 100 l', '1 200 l', '100 l'], ['1,5 kl = 1 500 l. In 3 dae: 3 × 400 = 1 200 l. 1 500 − 1 200 = 300 l.', '1,5 kl = 1 500 l. In 3 days: 3 × 400 = 1 200 l. 1 500 − 1 200 = 300 l.']),
    k(4, ['’n Emmer hou 10 l. Hoeveel koppies van 250 ml kan jy daaruit vul?', 'A bucket holds 10 l. How many cups of 250 ml can you fill from it?'], '40', ['4', '400', '25'], ['10 l = 10 000 ml. 10 000 ÷ 250 = 40.', '10 l = 10 000 ml. 10 000 ÷ 250 = 40.']),
    k(4, ['Sibu koop 3 bottels van 1,5 l en drink 2 l. Hoeveel ml bly oor?', 'Sibu buys 3 bottles of 1,5 l and drinks 2 l. How many ml are left?'], '2 500 ml', ['1 500 ml', '2 000 ml', '4 500 ml'], ['3 × 1,5 l = 4,5 l. 4,5 − 2 = 2,5 l = 2 500 ml.', '3 × 1,5 l = 4,5 l. 4,5 − 2 = 2,5 l = 2 500 ml.']),
    k(4, ['’n Kraan drup 5 ml elke minuut. Hoeveel ml is dit in ’n uur?', 'A tap drips 5 ml every minute. How many ml is that in an hour?'], '300 ml', ['60 ml', '30 ml', '3 000 ml'], ['’n Uur het 60 minute. 5 × 60 = 300 ml.', 'An hour has 60 minutes. 5 × 60 = 300 ml.']),
    k(4, ['Ayanda sê 1 kl is 100 l. Waar het sy verkeerd gegaan?', 'Ayanda says 1 kl is 100 l. Where did she go wrong?'], ['Kilo beteken 1 000, so 1 kl is 1 000 l.', 'Kilo means 1 000, so 1 kl is 1 000 l.'], [['Kilo beteken 10, so 1 kl is 10 l.', 'Kilo means 10, so 1 kl is 10 l.'], ['Sy is reg: kilo beteken 100.', 'She is right: kilo means 100.'], ['1 kl is 1 000 ml.', '1 kl is 1 000 ml.']], ['Kilo beteken 1 000: 1 km = 1 000 m, 1 kg = 1 000 g, 1 kl = 1 000 l.', 'Kilo means 1 000: 1 km = 1 000 m, 1 kg = 1 000 g, 1 kl = 1 000 l.']),
    k(5, ['’n Kraan verloor 20 ml per minuut. Hoeveel liter is dit in ’n dag van 24 uur?', 'A tap loses 20 ml per minute. How many litres is that in a day of 24 hours?'], '28,8 l', ['2,88 l', '288 l', '1,2 l'], ['In ’n dag is 24 × 60 = 1 440 minute. 1 440 × 20 = 28 800 ml = 28,8 l.', 'A day has 24 × 60 = 1 440 minutes. 1 440 × 20 = 28 800 ml = 28,8 l.']),
    k(5, ['’n Swembad hou 40 kl. ’n Pomp haal 500 l per minuut uit. Hoe lank om dit leeg te maak?', 'A pool holds 40 kl. A pump removes 500 l per minute. How long to empty it?'], ['80 minute', '80 minutes'], [['8 minute', '8 minutes'], ['800 minute', '800 minutes'], ['20 minute', '20 minutes']], ['40 kl = 40 000 l. 40 000 ÷ 500 = 80 minute.', '40 kl = 40 000 l. 40 000 ÷ 500 = 80 minutes.']),
    k(5, ['’n 1,5 l-bottel water kos R18 en ’n 500 ml-bottel kos R7. Watter is goedkoper per liter?', 'A 1,5 l bottle of water costs R18 and a 500 ml bottle costs R7. Which is cheaper per litre?'], ['Die 1,5 l-bottel: R12 per liter teenoor R14', 'The 1,5 l bottle: R12 per litre versus R14'], [['Die 500 ml-bottel: R7 per liter', 'The 500 ml bottle: R7 per litre'], ['Albei kos dieselfde per liter', 'Both cost the same per litre'], ['Die 500 ml-bottel: R12 per liter teenoor R14', 'The 500 ml bottle: R12 per litre versus R14']], ['R18 ÷ 1,5 = R12 per liter. Twee 500 ml-bottels is 1 l en kos R14.', 'R18 ÷ 1,5 = R12 per litre. Two 500 ml bottles make 1 l and cost R14.']),
  ],
};

// ---------- Unit 23: clocks ----------
const clockSvg = (() => {
  let s = circ(200, 150, 114, '#fffdf2');
  for (let i = 0; i < 60; i++) {
    const [x1, y1] = at(200, 150, i % 5 === 0 ? 92 : 102, i * 6);
    const [x2, y2] = at(200, 150, 110, i * 6);
    s += line(x1, y1, x2, y2, i % 5 === 0 ? 4 : 1.5);
  }
  const [hx, hy] = at(200, 150, 58, 107.5);
  const [mx, my] = at(200, 150, 92, 210);
  s += line(200, 150, hx, hy, 8).replace('#333', '#2d6fb7') + line(200, 150, mx, my, 5).replace('#333', '#d9342b') + circ(200, 150, 7, '#333');
  return s;
})();

const U23: Unit = {
  id: 'maths-time-clocks',
  title: B('Tyd: horlosies lees', 'Time: reading clocks'),
  blurb: B('Hoe laat is 21:20? En wat is 15:00 in die middag?', 'What time is 21:20? And what is 15:00 in the afternoon?'),
  pic: 'alarm-clock',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Time' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Time' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Time' }],
  pages: [
    pg(
      ['Die wysers', 'The hands'],
      [
        'Op ’n horlosie wys die kort wyser die uur en die lang wyser die minute.\n\nDie lang wyser gaan in 60 minute een keer rond. Elke getal op die rand is 5 minute verder: by 1 is dit 5 minute, by 2 is dit 10 minute, by 7 is dit 35 minute.\n\n1 uur = 60 minute. 1 minuut = 60 sekondes.',
        'On a clock the short hand shows the hour and the long hand shows the minutes.\n\nThe long hand goes round once in 60 minutes. Each number on the edge is 5 minutes further: at 1 it is 5 minutes, at 2 it is 10 minutes, at 7 it is 35 minutes.\n\n1 hour = 60 minutes. 1 minute = 60 seconds.',
      ],
      { pic: 'alarm-clock' },
    ),
    pg(
      ['Wat is die tyd?', 'What is the time?'],
      [
        'Hier wys die lang wyser na die 7: dit is 35 minute oor die uur. Die kort wyser is net verby die 3.\n\nDie tyd is 3:35. Ons kan ook sê: 25 minute voor 4.\n\nTot 30 minute sê ons “oor”: kwart oor 3 is 3:15. Ná 30 minute sê ons “voor”: kwart voor 4 is 3:45.',
        'Here the long hand points at the 7: that is 35 minutes past the hour. The short hand is just past the 3.\n\nThe time is 3:35. We can also say: 25 minutes to 4.\n\nUp to 30 minutes we say “past”: quarter past 3 is 3:15. After 30 minutes we say “to”: quarter to 4 is 3:45.',
      ],
      {
        diagram: {
          svg: clockSvg,
          parts: [
            part('hour', 224, 106, ['Uurwyser', 'Hour hand'], ['Die kort wyser is net verby die 3 en wys dat dit na 3 uur is.', 'The short hand is just past the 3 and shows that it is after 3 o’clock.']),
            part('minute', 154, 228, ['Minuutwyser', 'Minute hand'], ['Die lang wyser wys na die 7: 7 × 5 = 35 minute.', 'The long hand points at the 7: 7 × 5 = 35 minutes.']),
            part('centre', 200, 150, ['Middelpunt', 'Centre'], ['Albei wysers draai om hierdie punt.', 'Both hands turn about this point.']),
            part('twelve', 200, 56, ['Die 12', 'The 12'], ['Bo is die 12. Wanneer die lang wyser hier wys, is dit presies ’n hele uur.', 'The 12 is at the top. When the long hand is here it is a whole hour: o’clock.']),
            part('marks', 90, 150, ['Minuut-streepies', 'Minute marks'], ['Daar is 60 klein streepies rondom: een vir elke minuut.', 'There are 60 small marks around: one for each minute.']),
          ],
        },
      },
    ),
    pg(
      ['12-uur- en 24-uurtyd', '12-hour and 24-hour time'],
      [
        'Daar is 24 uur in ’n dag, maar ’n horlosie wys net 12. Daarom sê ons v.m. (voormiddag) of n.m. (namiddag).\n\nIn 24-uurtyd tel ons deur: ná 12:00 kom 13:00. Vir n.m.-tye tel ons 12 by: 7:15 n.m. = 19:15. Kwart voor 8 saans is 19:45.\n\nMiddernag is 00:00 en middag is 12:00.',
        'There are 24 hours in a day, but a clock shows only 12. That is why we say a.m. (before noon) or p.m. (after noon).\n\nIn 24-hour time we keep counting: after 12:00 comes 13:00. For p.m. times we add 12: 7:15 p.m. = 19:15. A quarter to 8 in the evening is 19:45.\n\nMidnight is 00:00 and midday is 12:00.',
      ],
      { pic: 'sun', fun: ['Treine, vlugte en busse gebruik 24-uurtyd sodat niemand 8 v.m. met 8 n.m. verwar nie.', 'Trains, flights and buses use 24-hour time so that nobody mixes up 8 a.m. and 8 p.m.'] },
    ),
    pg(
      ['Sekondes en die stophorlosie', 'Seconds and the stopwatch'],
      [
        'Vir kort tye gebruik ons sekondes. ’n Stophorlosie meet minute en sekondes.\n\nOm minute en sekondes om te skakel: 2 min 45 s = 2 × 60 + 45 = 165 s.\n\nEn andersom: 200 s = 3 min 20 s, want 3 × 60 = 180 en 20 bly oor.',
        'For short times we use seconds. A stopwatch measures minutes and seconds.\n\nTo convert minutes and seconds: 2 min 45 s = 2 × 60 + 45 = 165 s.\n\nAnd the other way: 200 s = 3 min 20 s, because 3 × 60 = 180 and 20 is left over.',
      ],
      { pic: 'stopwatch' },
    ),
    pg(
      ['Hoe lank?', 'How long?'],
      [
        'Om te weet hoe lank iets duur, tel jy van die begintyd na die eindtyd.\n\nSkoolles: 08:50 tot 10:15. Van 08:50 tot 09:00 is 10 minute, van 09:00 tot 10:00 is 1 uur, en tot 10:15 nog 15 minute. Altesaam 1 uur 25 minute.\n\nOor middernag: tel tot 24:00 en dan verder.',
        'To find how long something lasts, count from the start time to the end time.\n\nA school lesson: 08:50 to 10:15. From 08:50 to 09:00 is 10 minutes, from 09:00 to 10:00 is 1 hour, and to 10:15 another 15 minutes. In total 1 hour 25 minutes.\n\nPast midnight: count up to 24:00 and then on.',
      ],
      { pic: 'hourglass-not-done' },
    ),
  ],
  asks: [
    k(1, ['Hoeveel minute is daar in een uur?', 'How many minutes are in one hour?'], '60', ['100', '30', '12'], ['1 uur = 60 minute.', '1 hour = 60 minutes.']),
    k(1, ['Hoeveel sekondes is daar in een minuut?', 'How many seconds are in one minute?'], '60', ['100', '24', '10'], ['1 minuut = 60 sekondes.', '1 minute = 60 seconds.']),
    k(1, ['Hoeveel uur is daar in een dag?', 'How many hours are in one day?'], '24', ['12', '60', '48'], ['’n Dag het 24 uur, 12 voor middag en 12 ná middag.', 'A day has 24 hours, 12 before noon and 12 after noon.']),
    k(1, ['Die lang wyser wys na die 6 en die kort wyser net verby die 3. Hoe laat is dit?', 'The long hand points at the 6 and the short hand is just past the 3. What time is it?'], '3:30', ['6:15', '3:06', '6:03'], ['Die 6 is 6 × 5 = 30 minute: halfpad oor 3.', 'The 6 is 6 × 5 = 30 minutes: half past 3.']),
    k(2, ['Wat is kwart voor 8 saans in 24-uurtyd?', 'What is a quarter to 8 in the evening in 24-hour time?'], '19:45', ['17:45', '20:15', '07:45'], ['Kwart voor 8 is 7:45. Saans tel ons 12 by: 19:45.', 'A quarter to 8 is 7:45. In the evening we add 12: 19:45.']),
    k(2, ['Hoeveel sekondes is 2 minute?', 'How many seconds are 2 minutes?'], '120', ['200', '100', '60'], ['2 × 60 = 120 sekondes.', '2 × 60 = 120 seconds.']),
    k(2, ['Wat is 15:00 in 12-uurtyd?', 'What is 15:00 in 12-hour time?'], ['3 n.m.', '3 p.m.'], [['3 v.m.', '3 a.m.'], ['5 n.m.', '5 p.m.'], ['1 n.m.', '1 p.m.']], ['15 − 12 = 3, en dit is middag, dus 3 n.m.', '15 − 12 = 3, and it is after noon, so 3 p.m.']),
    k(2, ['Hoe laat is 6:40 as ons “voor” gebruik?', 'How do we say 6:40 using “to”?'], ['20 minute voor 7', '20 minutes to 7'], [['20 minute oor 6', '20 minutes past 6'], ['40 minute voor 7', '40 minutes to 7'], ['20 minute voor 6', '20 minutes to 6']], ['60 − 40 = 20 minute tot 7.', '60 − 40 = 20 minutes until 7.']),
    k(2, ['Wat is 7:15 n.m. in 24-uurtyd?', 'What is 7:15 p.m. in 24-hour time?'], '19:15', ['17:15', '07:15', '21:15'], ['7 + 12 = 19.', '7 + 12 = 19.']),
    k(2, ['Hoeveel minute is 3 uur?', 'How many minutes are 3 hours?'], '180', ['300', '120', '90'], ['3 × 60 = 180.', '3 × 60 = 180.']),
    k(3, ['Hoeveel minute is dit van 21:20 tot 22:00 (10 n.m.)?', 'How many minutes are there from 21:20 to 22:00 (10 p.m.)?'], '40', ['20', '60', '80'], ['Van 21:20 tot 22:00 is 60 − 20 = 40 minute.', 'From 21:20 to 22:00 is 60 − 20 = 40 minutes.']),
    k(3, ['Die kort wyser is net verby die 3 en die lang wyser wys na die 7. Hoe laat is dit?', 'The short hand is just past the 3 and the long hand points at the 7. What time is it?'], '3:35', ['7:15', '3:07', '4:35'], ['7 × 5 = 35 minute oor 3.', '7 × 5 = 35 minutes past 3.']),
    k(3, ['’n Wedloop duur 2 minute 45 sekondes. Hoeveel sekondes is dit?', 'A race takes 2 minutes 45 seconds. How many seconds is that?'], '165 s', ['245 s', '145 s', '75 s'], ['2 × 60 = 120 en 120 + 45 = 165.', '2 × 60 = 120 and 120 + 45 = 165.']),
    k(3, ['’n Les begin 08:50 en eindig 10:15. Hoe lank is dit?', 'A lesson starts at 08:50 and ends at 10:15. How long is it?'], ['1 uur 25 minute', '1 hour 25 minutes'], [['1 uur 65 minute', '1 hour 65 minutes'], ['2 uur 35 minute', '2 hours 35 minutes'], ['1 uur 35 minute', '1 hour 35 minutes']], ['08:50 → 09:00 is 10 min, → 10:00 is 1 uur, → 10:15 is 15 min: 1 uur 25 min.', '08:50 → 09:00 is 10 min, → 10:00 is 1 hour, → 10:15 is 15 min: 1 hour 25 min.']),
    k(3, ['Hoe laat is 00:30 in 12-uurtyd?', 'What is 00:30 in 12-hour time?'], ['12:30 v.m.', '12:30 a.m.'], [['12:30 n.m.', '12:30 p.m.'], ['0:30 n.m.', '0:30 p.m.'], ['11:30 v.m.', '11:30 a.m.']], ['00:00 is middernag. Dertig minute later is dit 12:30 v.m.', '00:00 is midnight. Thirty minutes later it is 12:30 a.m.']),
    k(3, ['Hoeveel sekondes is 3 minute 20 sekondes?', 'How many seconds are 3 minutes 20 seconds?'], '200 s', ['320 s', '80 s', '260 s'], ['3 × 60 = 180 en 180 + 20 = 200.', '3 × 60 = 180 and 180 + 20 = 200.']),
    k(4, ['’n Bus vertrek 13:50 en ry 2 uur 35 minute. Hoe laat kom dit aan?', 'A bus leaves at 13:50 and travels for 2 hours 35 minutes. When does it arrive?'], '16:25', ['16:15', '15:25', '17:25'], ['13:50 + 2 uur = 15:50. Nog 35 minute: 15:50 + 10 = 16:00, + 25 = 16:25.', '13:50 + 2 hours = 15:50. Another 35 minutes: 15:50 + 10 = 16:00, + 25 = 16:25.']),
    k(4, ['’n Hardloper doen 3 rondtes van 1 minuut 20 sekondes elk. Hoe lank altesaam?', 'A runner does 3 laps of 1 minute 20 seconds each. How long in total?'], ['4 minute', '4 minutes'], [['3 minute 20 sekondes', '3 minutes 20 seconds'], ['4 minute 20 sekondes', '4 minutes 20 seconds'], ['3 minute 40 sekondes', '3 minutes 40 seconds']], ['3 × 80 s = 240 s = 4 minute.', '3 × 80 s = 240 s = 4 minutes.']),
    k(4, ['Watter tyd is later: 17:05 of 5:50 n.m.?', 'Which time is later: 17:05 or 5:50 p.m.?'], ['5:50 n.m. (17:50)', '5:50 p.m. (17:50)'], [['17:05', '17:05'], ['Hulle is dieselfde tyd.', 'They are the same time.'], ['Dit kan nie vergelyk word nie.', 'They cannot be compared.']], ['5:50 n.m. is 17:50, en dit is 45 minute later as 17:05.', '5:50 p.m. is 17:50, and that is 45 minutes later than 17:05.']),
    k(4, ['’n Fliek duur 135 minute en begin 18:30. Hoe laat eindig dit?', 'A film lasts 135 minutes and starts at 18:30. When does it end?'], '20:45', ['20:15', '20:05', '19:45'], ['135 min = 2 uur 15 min. 18:30 + 2 uur = 20:30, + 15 min = 20:45.', '135 min = 2 hours 15 min. 18:30 + 2 hours = 20:30, + 15 min = 20:45.']),
    k(4, ['Die klok wys 7:20, maar dit is 15 minute stadig. Wat is die ware tyd?', 'The clock shows 7:20 but it is 15 minutes slow. What is the real time?'], '7:35', ['7:05', '7:15', '8:35'], ['’n Stadige klok wys te vroeg. Die ware tyd is 7:20 + 15 = 7:35.', 'A slow clock shows too early a time. The real time is 7:20 + 15 = 7:35.']),
    k(5, ['Sipho begin sy huiswerk 15:50 en is klaar 17:05. Hy het 20 minute rus geneem. Hoe lank het hy gewerk?', 'Sipho starts his homework at 15:50 and finishes at 17:05. He took a 20 minute break. How long did he work?'], ['55 minute', '55 minutes'], [['1 uur 15 minute', '1 hour 15 minutes'], ['1 uur 35 minute', '1 hour 35 minutes'], ['35 minute', '35 minutes']], ['15:50 tot 17:05 is 1 uur 15 min = 75 min. 75 − 20 = 55 minute.', '15:50 to 17:05 is 1 hour 15 min = 75 min. 75 − 20 = 55 minutes.']),
    k(5, ['’n Trein vertrek 22:45 en kom 03:10 die volgende dag aan. Hoe lank is die rit?', 'A train leaves at 22:45 and arrives at 03:10 the next day. How long is the journey?'], ['4 uur 25 minute', '4 hours 25 minutes'], [['19 uur 35 minute', '19 hours 35 minutes'], ['5 uur 25 minute', '5 hours 25 minutes'], ['4 uur 35 minute', '4 hours 35 minutes']], ['22:45 → 24:00 is 1 uur 15 min; 00:00 → 03:10 is 3 uur 10 min. Saam 4 uur 25 min.', '22:45 → 24:00 is 1 hour 15 min; 00:00 → 03:10 is 3 hours 10 min. Together 4 hours 25 min.']),
    k(5, ['Ayanda sê 14:30 is 4:30 n.m. Is sy reg?', 'Ayanda says 14:30 is 4:30 p.m. Is she right?'], ['Nee, 14:30 is 2:30 n.m., want 14 − 12 = 2.', 'No, 14:30 is 2:30 p.m., because 14 − 12 = 2.'], [['Ja, 14 + 2 = 16 en 16 − 12 = 4.', 'Yes, 14 + 2 = 16 and 16 − 12 = 4.'], ['Nee, 14:30 is 2:30 v.m.', 'No, 14:30 is 2:30 a.m.'], ['Ja, want 14:30 is ná 12:00.', 'Yes, because 14:30 is after 12:00.']], ['Trek 12 af van die ure: 14 − 12 = 2, dus 2:30 n.m.', 'Subtract 12 from the hours: 14 − 12 = 2, so 2:30 p.m.']),
  ],
};

// ---------- Unit 24: calendars, intervals, time zones ----------
const calSvg = (() => {
  let s = '';
  const names = ['#f7c6c6', '#f7c6c6', '#f7c6c6', '#f7c6c6', '#f7c6c6', '#f7c6c6', '#f7c6c6'];
  for (let c = 0; c < 7; c++) s += rect(40 + c * 45, 28, 45, 30, names[c]);
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      const pos = r * 7 + c;
      const d = pos - 3 + 1; // day 1 is a Thursday (column 3)
      const out = d < 1 || d > 30;
      const f = out ? '#d9d9d9' : d === 12 || d === 26 ? '#ffe27a' : c >= 5 ? '#d6ecfa' : '#ffffff';
      s += rect(40 + c * 45, 58 + r * 42, 45, 42, f);
    }
  }
  return s;
})();
const cell = (d: number): [number, number] => {
  const pos = d - 1 + 3;
  return [40 + (pos % 7) * 45 + 22, 58 + Math.floor(pos / 7) * 42 + 21];
};
const zoneSvg = (() => {
  const cols = ['#d6ecfa', '#d9f0d0', '#ffe9a8', '#f7d4c4', '#e6d6f3'];
  let s = '';
  for (let i = 0; i < 5; i++) {
    const cx = 60 + i * 70;
    s += rect(25 + i * 70, 100, 70, 100, cols[i]) + circ(cx, 150, 28, '#ffffff');
    const h = at(cx, 150, 15, i * 30);
    const m = at(cx, 150, 22, 0);
    s += line(cx, 150, h[0], h[1], 4) + line(cx, 150, m[0], m[1], 2) + circ(cx, 150, 3, '#333');
  }
  return s;
})();
const [c1x, c1y] = cell(1);
const [c12x, c12y] = cell(12);
const [c26x, c26y] = cell(26);
const [c30x, c30y] = cell(30);

const U24: Unit = {
  id: 'maths-calendars-time-zones',
  title: B('Kalenders, tydperke en tydsones', 'Calendars, time intervals and time zones'),
  blurb: B('Hoe laat is dit in Londen as dit 14:00 in Johannesburg is?', 'What time is it in London when it is 14:00 in Johannesburg?'),
  pic: 'calendar',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Time' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Time' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Time' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'History of measurement' }],
  pages: [
    pg(
      ['Maande, weke en skrikkeljare', 'Months, weeks and leap years'],
      [
        'Ons jaar het 12 maande. Januarie, Maart, Mei, Julie, Augustus, Oktober en Desember het 31 dae. April, Junie, September en November het 30 dae. Februarie het 28 dae.\n\nElke 4 jaar is ’n skrikkeljaar (soos 2024, 2028 en 2032): dan het Februarie 29 dae en die jaar 366 dae.\n\n1 week = 7 dae. 2 weke = 14 dae.',
        'Our year has 12 months. January, March, May, July, August, October and December have 31 days. April, June, September and November have 30 days. February has 28 days.\n\nEvery 4 years is a leap year (like 2024, 2028 and 2032): then February has 29 days and the year has 366 days.\n\n1 week = 7 days. 2 weeks = 14 days (a fortnight).',
      ],
      { pic: 'calendar', fun: ['Die aarde neem ongeveer 365¼ dae om om die son te gaan. Die ekstra kwart dag maak elke 4 jaar een ekstra dag: 29 Februarie.', 'The Earth takes about 365¼ days to go round the Sun. The extra quarter day adds up to one extra day every 4 years: 29 February.'] },
    ),
    pg(
      ['Dae tussen datums', 'Days between dates'],
      [
        'Op ’n kalender kan jy dae tel. Hier begin die maand op ’n Donderdag en het 30 dae.\n\nVan Maandag die 12de tot Maandag die 26ste is 26 − 12 = 14 dae: twee volle weke.\n\nOm van 12 Maart tot 2 April te tel: tot 31 Maart is 31 − 12 = 19 dae, en dan nog 2 dae. Altesaam 21 dae.',
        'On a calendar you can count days. Here the month starts on a Thursday and has 30 days.\n\nFrom Monday the 12th to Monday the 26th is 26 − 12 = 14 days: two whole weeks.\n\nTo count from 12 March to 2 April: to 31 March is 31 − 12 = 19 days, and then 2 more days. In total 21 days.',
      ],
      {
        diagram: {
          svg: calSvg,
          parts: [
            part('head', 200, 43, ['Dae van die week', 'Days of the week'], ['Elke kolom is een dag van die week: sewe kolomme, 7 dae.', 'Each column is one day of the week: seven columns, 7 days.']),
            part('first', c1x, c1y, ['Dag 1', 'Day 1'], ['Hierdie maand begin op ’n Donderdag. Die grys blokkies is nie deel van die maand nie.', 'This month starts on a Thursday. The grey blocks are not part of the month.']),
            part('d12', c12x, c12y, ['12de', '12th'], ['’n Maandag. Een week later is die 19de, twee weke later die 26ste.', 'A Monday. A week later is the 19th, two weeks later the 26th.']),
            part('d26', c26x, c26y, ['26ste', '26th'], ['Presies 14 dae ná die 12de: dieselfde dag van die week.', 'Exactly 14 days after the 12th: the same day of the week.']),
            part('weekend', 40 + 5 * 45 + 45, 100 + 42, ['Naweek', 'Weekend'], ['Die blou kolomme is Saterdag en Sondag.', 'The blue columns are Saturday and Sunday.']),
            part('last', c30x, c30y, ['Dag 30', 'Day 30'], ['Die laaste dag, ’n Vrydag. Hierdie maand het 30 dae.', 'The last day, a Friday. This month has 30 days.']),
          ],
        },
      },
    ),
    pg(
      ['Dekades en eeue', 'Decades and centuries'],
      [
        '’n Dekade is 10 jaar. ’n Eeu is 100 jaar. 3 dekades en 2 jaar is 3 × 10 + 2 = 32 jaar.\n\nDie eeue word getel: die 1ste eeu is die jare 1 tot 100, die 20ste eeu is 1901 tot 2000. Die jaar 1994 is dus in die 20ste eeu, en 2005 is in die 21ste eeu.\n\nOm die eeu te kry: tel een by die eerste twee syfers (1994: 19 + 1 = 20). Maar 2000 is die laaste jaar van ’n eeu en dus nog die 20ste eeu.',
        'A decade is 10 years. A century is 100 years. 3 decades and 2 years is 3 × 10 + 2 = 32 years.\n\nCenturies are counted: the 1st century is the years 1 to 100, the 20th century is 1901 to 2000. So the year 1994 is in the 20th century, and 2005 is in the 21st century.\n\nTo find the century: add one to the first two digits (1994: 19 + 1 = 20). But 2000 is the last year of a century, so it is still the 20th century.',
      ],
      { pic: 'hourglass-done' },
    ),
    pg(
      ['Tydsones', 'Time zones'],
      [
        'Die aarde draai, en daarom is dit nie oral op dieselfde tyd dag nie. Die wêreld is in tydsones verdeel, ongeveer een uur elk. Ons meet van UTC, die tyd by Greenwich in Londen.\n\nSuid-Afrika is UTC+2: ons is 2 uur voor UTC. Londen in die winter is UTC+0, Lagos UTC+1, Nairobi UTC+3, New York in die winter UTC−5.\n\nAs dit 14:00 in Johannesburg is, is dit 12:00 in Londen (in die winter): 2 uur vroeër.',
        'The Earth turns, so it is not day at the same time everywhere. The world is divided into time zones, about one hour each. We measure from UTC, the time at Greenwich in London.\n\nSouth Africa is UTC+2: we are 2 hours ahead of UTC. London in winter is UTC+0, Lagos UTC+1, Nairobi UTC+3, New York in winter UTC−5.\n\nWhen it is 14:00 in Johannesburg, it is 12:00 in London (in winter): 2 hours earlier.',
      ],
      {
        diagram: {
          svg: zoneSvg,
          parts: [
            part('z0', 60, 184, ['UTC+0: Londen (winter)', 'UTC+0: London (winter)'], ['Hier begin ons tel. Dis 2 uur vroeër as in Suid-Afrika.', 'This is where we start counting. It is 2 hours earlier than in South Africa.']),
            part('z1', 130, 184, ['UTC+1: Lagos', 'UTC+1: Lagos'], ['Een uur voor Londen, een uur ná Suid-Afrika.', 'One hour ahead of London, one hour behind South Africa.']),
            part('z2', 200, 184, ['UTC+2: Suid-Afrika', 'UTC+2: South Africa'], ['Hier woon ons. Ons gebruik die hele jaar dieselfde tyd.', 'This is where we live. We use the same time all year round.']),
            part('z3', 270, 184, ['UTC+3: Nairobi', 'UTC+3: Nairobi'], ['Een uur voor Suid-Afrika.', 'One hour ahead of South Africa.']),
            part('z4', 340, 184, ['UTC+4: Doebai', 'UTC+4: Dubai'], ['Twee uur voor Suid-Afrika.', 'Two hours ahead of South Africa.']),
          ],
        },
      },
    ),
    pg(
      ['Hoe mense tyd gemeet het', 'How people measured time'],
      [
        'Lank gelede het mense die son gebruik. ’n Sonwyser gebruik die skaduwee van ’n stokkie om die tyd te wys, maar net in die dag en as die son skyn.\n\nWaterklokke het water deur ’n klein gaatjie laat drup. Die vlak het gewys hoeveel tyd verby was. Kersklokke het teen ’n vaste tempo afgebrand.\n\nVandag meet atoomhorlosies tyd baie presies.',
        'Long ago people used the Sun. A sundial uses the shadow of a stick to show the time, but only in the daytime and when the Sun shines.\n\nWater clocks let water drip through a tiny hole. The level showed how much time had passed. Candle clocks burned down at a steady rate.\n\nToday atomic clocks measure time very precisely.',
      ],
      { pic: 'hourglass-not-done' },
    ),
  ],
  asks: [
    k(1, ['Hoeveel dae het ’n skrikkeljaar?', 'How many days does a leap year have?'], '366', ['365', '364', '367'], ['’n Skrikkeljaar het een ekstra dag, 29 Februarie: 366.', 'A leap year has one extra day, 29 February: 366.']),
    k(1, ['Hoeveel dae is twee weke?', 'How many days are two weeks?'], '14', ['12', '10', '21'], ['2 × 7 = 14.', '2 × 7 = 14.']),
    k(1, ['Hoeveel jaar is ’n dekade?', 'How many years are in a decade?'], '10', ['100', '1 000', '12'], ['’n Dekade is 10 jaar.', 'A decade is 10 years.']),
    k(1, ['Watter maand is die kortste?', 'Which month is the shortest?'], ['Februarie', 'February'], [['April', 'April'], ['Junie', 'June'], ['September', 'September']], ['Februarie het 28 dae (29 in ’n skrikkeljaar).', 'February has 28 days (29 in a leap year).']),
    k(2, ['Watter maand het 30 dae?', 'Which month has 30 days?'], ['Junie', 'June'], [['Julie', 'July'], ['Augustus', 'August'], ['Januarie', 'January']], ['Junie het 30 dae; die ander drie het 31.', 'June has 30 days; the other three have 31.']),
    k(2, ['Hoeveel dae is 4 weke?', 'How many days are 4 weeks?'], '28', ['30', '24', '40'], ['4 × 7 = 28.', '4 × 7 = 28.']),
    k(2, ['Hoeveel jaar is 3 dekades en 2 jaar?', 'How many years are 3 decades and 2 years?'], '32', ['302', '23', '5'], ['3 × 10 = 30 en 30 + 2 = 32.', '3 × 10 = 30 and 30 + 2 = 32.']),
    k(2, ['In watter eeu is die jaar 1994?', 'In which century is the year 1994?'], ['Die 20ste eeu', 'The 20th century'], [['Die 19de eeu', 'The 19th century'], ['Die 21ste eeu', 'The 21st century'], ['Die 1994ste eeu', 'The 1994th century']], ['Die 20ste eeu is 1901 tot 2000.', 'The 20th century is 1901 to 2000.']),
    k(2, ['Hoeveel dae is dit van Maandag die 12de tot Maandag die 26ste?', 'How many days are there from Monday the 12th to Monday the 26th?'], '14', ['12', '13', '26'], ['26 − 12 = 14: twee volle weke.', '26 − 12 = 14: two whole weeks.']),
    k(2, ['Watter jaar is ’n skrikkeljaar?', 'Which year is a leap year?'], '2032', ['2030', '2031', '2033'], ['2032 ÷ 4 = 508, dus dit is ’n skrikkeljaar.', '2032 ÷ 4 = 508, so it is a leap year.']),
    k(3, ['Hoeveel dae is dit van 12 Maart tot 2 April in dieselfde jaar?', 'How many days are there from 12 March to 2 April in the same year?'], '21', ['20', '22', '31'], ['Tot 31 Maart: 19 dae. Dan nog 2 dae: 21.', 'To 31 March: 19 days. Then 2 more days: 21.']),
    k(3, ['’n Fliek begin 18:45 en eindig 21:10. Hoe lank is dit?', 'A film starts at 18:45 and ends at 21:10. How long is it?'], ['2 uur 25 minute', '2 hours 25 minutes'], [['3 uur 25 minute', '3 hours 25 minutes'], ['2 uur 65 minute', '2 hours 65 minutes'], ['2 uur 35 minute', '2 hours 35 minutes']], ['18:45 → 19:00 is 15 min; → 21:00 is 2 uur; → 21:10 is 10 min. Altesaam 2 uur 25 min.', '18:45 → 19:00 is 15 min; → 21:00 is 2 hours; → 21:10 is 10 min. Total 2 hours 25 min.']),
    k(3, ['Dit is 14:00 in Johannesburg (UTC+2). Hoe laat is dit in Londen in die winter (UTC+0)?', 'It is 14:00 in Johannesburg (UTC+2). What time is it in London in winter (UTC+0)?'], '12:00', ['16:00', '14:00', '10:00'], ['Londen is 2 uur agter Suid-Afrika: 14:00 − 2 = 12:00.', 'London is 2 hours behind South Africa: 14:00 − 2 = 12:00.']),
    k(3, ['In watter eeu is die jaar 2005?', 'In which century is the year 2005?'], ['Die 21ste eeu', 'The 21st century'], [['Die 20ste eeu', 'The 20th century'], ['Die 22ste eeu', 'The 22nd century'], ['Die 2005de eeu', 'The 2005th century']], ['Die 21ste eeu is 2001 tot 2100.', 'The 21st century is 2001 to 2100.']),
    k(3, ['Hoeveel dae het Januarie, Februarie en Maart saam in ’n skrikkeljaar?', 'How many days do January, February and March have together in a leap year?'], '91', ['90', '92', '89'], ['31 + 29 + 31 = 91.', '31 + 29 + 31 = 91.']),
    k(3, ['Hoeveel dae is dit van 20 Februarie tot 5 Maart in ’n gewone jaar (nie skrikkeljaar)?', 'How many days are there from 20 February to 5 March in an ordinary year (not a leap year)?'], '13', ['14', '12', '15'], ['Tot 28 Feb: 8 dae. Dan 5 dae tot 5 Maart: 13.', 'To 28 Feb: 8 days. Then 5 days to 5 March: 13.']),
    k(4, ['’n Vlug vertrek Kaapstad 22:30 en duur 10 uur 20 minute. Wanneer land dit (dieselfde tydsone)?', 'A flight leaves Cape Town at 22:30 and lasts 10 hours 20 minutes. When does it land (same time zone)?'], ['08:50 die volgende dag', '08:50 the next day'], [['08:10 die volgende dag', '08:10 the next day'], ['09:50 die volgende dag', '09:50 the next day'], ['12:50 die volgende dag', '12:50 the next day']], ['22:30 + 10 uur = 08:30 (volgende dag). Plus 20 minute = 08:50.', '22:30 + 10 hours = 08:30 (next day). Plus 20 minutes = 08:50.']),
    k(4, ['Vandag is Dinsdag. Watter dag is dit oor 30 dae?', 'Today is Tuesday. What day will it be in 30 days?'], ['Donderdag', 'Thursday'], [['Dinsdag', 'Tuesday'], ['Woensdag', 'Wednesday'], ['Vrydag', 'Friday']], ['30 = 4 weke en 2 dae. Twee dae ná Dinsdag is Donderdag.', '30 = 4 weeks and 2 days. Two days after Tuesday is Thursday.']),
    k(4, ['Hoeveel dae is dit van 24 Desember tot 3 Januarie?', 'How many days are there from 24 December to 3 January?'], '10', ['9', '11', '21'], ['Tot 31 Desember: 7 dae. Dan 3 dae: 10.', 'To 31 December: 7 days. Then 3 days: 10.']),
    k(4, ['Dit is 15:00 in Kaapstad (UTC+2). Hoe laat is dit in New York in die winter (UTC−5)?', 'It is 15:00 in Cape Town (UTC+2). What time is it in New York in winter (UTC−5)?'], '08:00', ['10:00', '22:00', '20:00'], ['New York is 7 uur agter ons (2 uur + 5 uur). 15:00 − 7 uur = 08:00.', 'New York is 7 hours behind us (2 hours + 5 hours). 15:00 − 7 hours = 08:00.']),
    k(4, ['Die son sak 18:20 en kom die volgende oggend 05:45 op. Hoe lank is die nag?', 'The Sun sets at 18:20 and rises the next morning at 05:45. How long is the night?'], ['11 uur 25 minute', '11 hours 25 minutes'], [['12 uur 25 minute', '12 hours 25 minutes'], ['11 uur 35 minute', '11 hours 35 minutes'], ['12 uur 35 minute', '12 hours 35 minutes']], ['18:20 → 24:00 is 5 uur 40 min; 00:00 → 05:45 is 5 uur 45 min. Saam 11 uur 25 min.', '18:20 → 24:00 is 5 hours 40 min; 00:00 → 05:45 is 5 hours 45 min. Together 11 hours 25 min.']),
    k(5, ['’n Sokkerwedstryd skop 15:30 af in Nairobi (UTC+3). Hoe laat is dit dan in Johannesburg (UTC+2)?', 'A football match kicks off at 15:30 in Nairobi (UTC+3). What time is it then in Johannesburg (UTC+2)?'], '14:30', ['16:30', '15:30', '12:30'], ['Nairobi is 1 uur voor ons. Dus is dit in Johannesburg 14:30.', 'Nairobi is 1 hour ahead of us. So in Johannesburg it is 14:30.']),
    k(5, ['Lerato is op 29 Februarie 2024 gebore. Wanneer is die eerste keer weer 29 Februarie?', 'Lerato was born on 29 February 2024. When is the next time that 29 February comes round?'], '2028', ['2025', '2026', '2029'], ['Skrikkeljare kom elke 4 jaar: 2024 + 4 = 2028.', 'Leap years come every 4 years: 2024 + 4 = 2028.']),
    k(5, ['’n Vlug vertrek Kaapstad 21:00 (UTC+2) en duur 11 uur 30 minute. Hoe laat is dit in Londen (UTC+0, winter) wanneer dit land?', 'A flight leaves Cape Town at 21:00 (UTC+2) and lasts 11 hours 30 minutes. What time is it in London (UTC+0, winter) when it lands?'], ['06:30 die volgende dag', '06:30 the next day'], [['08:30 die volgende dag', '08:30 the next day'], ['04:30 die volgende dag', '04:30 the next day'], ['09:30 die volgende dag', '09:30 the next day']], ['21:00 in Kaapstad is 19:00 in Londen. 19:00 + 11 uur 30 min = 06:30 die volgende dag.', '21:00 in Cape Town is 19:00 in London. 19:00 + 11 hours 30 min = 06:30 the next day.']),
  ],
};

// ---------- Unit 25: perimeter and area ----------
const areaSvg = (() => {
  const x0 = 80, y0 = 90, c = 30;
  let s = '';
  for (let i = 0; i <= 10; i++) s += `<line x1="${50 + i * c}" y1="60" x2="${50 + i * c}" y2="240" stroke="#c9d3dc" stroke-width="1"/>`;
  for (let j = 0; j <= 6; j++) s += `<line x1="50" y1="${60 + j * c}" x2="350" y2="${60 + j * c}" stroke="#c9d3dc" stroke-width="1"/>`;
  for (let r = 0; r < 4; r++) {
    for (let q = 0; q < 6; q++) {
      if (r < 2 && q >= 4) continue;
      s += `<rect x="${x0 + q * c}" y="${y0 + r * c}" width="${c}" height="${c}" fill="#b9dcf5" stroke="#8fb7d4" stroke-width="1"/>`;
    }
  }
  s += `<polygon points="${x0},${y0} ${x0 + 4 * c},${y0} ${x0 + 4 * c},${y0 + 2 * c} ${x0 + 6 * c},${y0 + 2 * c} ${x0 + 6 * c},${y0 + 4 * c} ${x0},${y0 + 4 * c}" fill="none" stroke="#d9342b" stroke-width="4" stroke-linejoin="round"/>`;
  return s;
})();

const U25: Unit = {
  id: 'maths-perimeter-area',
  title: B('Omtrek en oppervlakte', 'Perimeter and area'),
  blurb: B('Dieselfde omheining, ’n ander tuin: hoe kan dit wees?', 'The same fence, a different garden: how can that be?'),
  pic: 'straight-ruler',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Mathematics', topic: 'Perimeter, area and volume' }, { grade: 5, term: 4, subject: 'Mathematics', topic: 'Perimeter, area and volume' }, { grade: 6, term: 4, subject: 'Mathematics', topic: 'Perimeter, area and volume' }],
  pages: [
    pg(
      ['Omtrek: die afstand rondom', 'Perimeter: the distance around'],
      [
        'Die omtrek van ’n vorm is die totale afstand om sy rand. Dink aan ’n draad om ’n tuin: dit is die omtrek.\n\nTel al die sye bymekaar. ’n Reghoek van 12 cm by 7 cm het sye 12, 7, 12 en 7. Omtrek = 12 + 7 + 12 + 7 = 38 cm.\n\nOmtrek meet ons in cm, m of km, in gewone lengte-eenhede.',
        'The perimeter of a shape is the total distance around its edge. Think of a wire around a garden: that is the perimeter.\n\nAdd up all the sides. A rectangle of 12 cm by 7 cm has sides 12, 7, 12 and 7. Perimeter = 12 + 7 + 12 + 7 = 38 cm.\n\nWe measure perimeter in cm, m or km, the ordinary length units.',
      ],
      { pic: 'straight-ruler' },
    ),
    pg(
      ['Oppervlakte: die vierkante binne-in', 'Area: the squares inside'],
      [
        'Oppervlakte is hoeveel plek ’n vorm binne-in beslaan. Ons tel vierkante: 1 cm by 1 cm is een vierkante sentimeter (1 cm²).\n\nDie blou vorm het 20 vierkante: 4 rye van 6 minus ’n hoek van 4. Oppervlakte = 20 cm² as elke vierkant 1 cm by 1 cm is.\n\nDie rooi lyn om die vorm is die omtrek: 20 eenhede.',
        'Area is how much space a shape covers inside. We count squares: 1 cm by 1 cm is one square centimetre (1 cm²).\n\nThe blue shape has 20 squares: 4 rows of 6 minus a corner of 4. Area = 20 cm² if each square is 1 cm by 1 cm.\n\nThe red line around the shape is the perimeter: 20 units.',
      ],
      {
        diagram: {
          svg: areaSvg,
          parts: [
            part('edge', 140, 90, ['Rand: omtrek', 'Edge: perimeter'], ['Die rooi lyn is die omtrek: 20 eenhede lank.', 'The red line is the perimeter: 20 units long.']),
            part('square', 215, 165, ['Een vierkant', 'One square'], ['Elke vierkant is 1 eenheid by 1 eenheid: 1 vierkante eenheid.', 'Each square is 1 unit by 1 unit: 1 square unit.']),
            part('notch', 232, 120, ['Die ontbrekende hoek', 'The missing corner'], ['Hier is ’n blok van 2 by 2 uitgesny. Dit was 4 vierkante.', 'A block of 2 by 2 is cut out here. That was 4 squares.']),
            part('rows', 110, 150, ['Rye', 'Rows'], ['Die vorm is 6 breed en 4 hoog; 6 × 4 = 24, minus 4 = 20.', 'The shape is 6 wide and 4 high; 6 × 4 = 24, minus 4 = 20.']),
            part('bottom', 170, 210, ['Onderste sy', 'Bottom side'], ['Die onderste sy is 6 eenhede lank.', 'The bottom side is 6 units long.']),
          ],
        },
      },
    ),
    pg(
      ['Reëls vir reghoeke', 'Rules for rectangles'],
      [
        'Oppervlakte van ’n reghoek = lengte × breedte. Vir 12 cm by 7 cm: 12 × 7 = 84 cm².\n\nOmtrek = 2 × (lengte + breedte): 2 × (12 + 7) = 2 × 19 = 38 cm.\n\nVir ’n vierkant met sy s: omtrek = 4 × s en oppervlakte = s × s.\n\n1 m = 100 cm, dus 1 m² = 100 × 100 = 10 000 cm².',
        'Area of a rectangle = length × breadth. For 12 cm by 7 cm: 12 × 7 = 84 cm².\n\nPerimeter = 2 × (length + breadth): 2 × (12 + 7) = 2 × 19 = 38 cm.\n\nFor a square with side s: perimeter = 4 × s and area = s × s.\n\n1 m = 100 cm, so 1 m² = 100 × 100 = 10 000 cm².',
      ],
      { pic: 'input-numbers', fun: ['’n Rugbyveld is ongeveer 100 m lank en 70 m breed: ’n oppervlakte van ongeveer 7 000 m².', 'A rugby field is about 100 m long and 70 m wide: an area of about 7 000 m².'] },
    ),
    pg(
      ['Dieselfde omtrek, ander oppervlakte', 'Same perimeter, different area'],
      [
        'Twee vorms kan dieselfde omtrek hê maar ’n verskillende oppervlakte. Reghoeke met omtrek 20 cm: 9 × 1 het oppervlakte 9 cm², 7 × 3 het 21 cm², en 5 × 5 het 25 cm².\n\nDie vierkant omsluit die meeste. Dieselfde omheining gee dus ’n groter tuin as dit naby ’n vierkant is.\n\nAnders om kan dieselfde oppervlakte ’n verskillende omtrek hê: 24 cm² as 4 × 6 (omtrek 20 cm) of 1 × 24 (omtrek 50 cm).',
        'Two shapes can have the same perimeter but different areas. Rectangles with perimeter 20 cm: 9 × 1 has area 9 cm², 7 × 3 has 21 cm², and 5 × 5 has 25 cm².\n\nThe square encloses the most. The same fence therefore gives a bigger garden if it is close to a square.\n\nThe other way round, the same area can have a different perimeter: 24 cm² as 4 × 6 (perimeter 20 cm) or 1 × 24 (perimeter 50 cm).',
      ],
      { pic: 'seedling' },
    ),
    pg(
      ['Saamgestelde vorms', 'Composite shapes'],
      [
        'Vir ’n L-vorm kan jy die oppervlakte op twee maniere kry. Splits dit in twee reghoeke en tel hulle oppervlaktes bymekaar, of vat ’n groot reghoek en trek die stuk af wat ontbreek.\n\nVoorbeeld: ’n 6 by 4-reghoek met ’n 2 by 2-hoek uit: 24 − 4 = 20.\n\nOpmerking: as jy ’n hoek uitsny, bly die omtrek dieselfde. Die rooi lyn is 20, soos die omtrek van die volle 6 × 4-reghoek: 2 × (6 + 4) = 20.',
        'For an L-shape you can find the area in two ways. Split it into two rectangles and add their areas, or take a big rectangle and subtract the piece that is missing.\n\nExample: a 6 by 4 rectangle with a 2 by 2 corner removed: 24 − 4 = 20.\n\nNotice: when you cut out a corner, the perimeter stays the same. The red line is 20, just like the perimeter of the whole 6 × 4 rectangle: 2 × (6 + 4) = 20.',
      ],
      { pic: 'building-construction' },
    ),
  ],
  asks: [
    k(1, ['Wat meet die omtrek van ’n vorm?', 'What does the perimeter of a shape measure?'], ['Die afstand rondom die rand', 'The distance around the edge'], [['Die vierkante binne-in', 'The squares inside'], ['Hoe swaar dit is', 'How heavy it is'], ['Die hoogste punt', 'The highest point']], ['Omtrek is die lengte van die rand; oppervlakte is die ruimte binne-in.', 'Perimeter is the length of the edge; area is the space inside.']),
    k(1, ['In watter eenheid meet ons oppervlakte?', 'In which unit do we measure area?'], ['cm² (vierkante sentimeter)', 'cm² (square centimetres)'], [['cm (sentimeter)', 'cm (centimetres)'], ['ml (milliliter)', 'ml (millilitres)'], ['kg (kilogram)', 'kg (kilograms)']], ['Oppervlakte word in vierkante eenhede gemeet.', 'Area is measured in square units.']),
    k(1, ['’n Reghoek op ’n rooster dek 5 rye van 4 vierkante. Wat is die oppervlakte?', 'A rectangle on a grid covers 5 rows of 4 squares. What is its area?'], ['20 vierkante', '20 squares'], [['9 vierkante', '9 squares'], ['18 vierkante', '18 squares'], ['54 vierkante', '54 squares']], ['5 × 4 = 20.', '5 × 4 = 20.']),
    k(1, ['’n Vierkant het sye van 5 cm. Wat is sy omtrek?', 'A square has sides of 5 cm. What is its perimeter?'], '20 cm', ['25 cm', '10 cm', '5 cm'], ['4 sye van 5 cm: 4 × 5 = 20 cm.', '4 sides of 5 cm: 4 × 5 = 20 cm.']),
    k(2, ['’n Reghoek is 12 cm by 7 cm. Wat is sy omtrek?', 'A rectangle is 12 cm by 7 cm. What is its perimeter?'], '38 cm', ['84 cm', '19 cm', '31 cm'], ['12 + 7 + 12 + 7 = 38 cm.', '12 + 7 + 12 + 7 = 38 cm.']),
    k(2, ['’n Reghoek is 12 cm by 7 cm. Wat is sy oppervlakte?', 'A rectangle is 12 cm by 7 cm. What is its area?'], '84 cm²', ['38 cm²', '19 cm²', '74 cm²'], ['12 × 7 = 84.', '12 × 7 = 84.']),
    k(2, ['’n Tuin van 15 m by 8 m word aan alle kante omhein. Hoeveel meter heining?', 'A garden of 15 m by 8 m is fenced on all sides. How many metres of fencing?'], '46 m', ['120 m', '23 m', '23 m²'], ['Omtrek = 2 × (15 + 8) = 2 × 23 = 46 m.', 'Perimeter = 2 × (15 + 8) = 2 × 23 = 46 m.']),
    k(2, ['’n Vloer is 6 m by 5 m. Wat is die oppervlakte?', 'A floor is 6 m by 5 m. What is the area?'], '30 m²', ['22 m²', '11 m²', '30 m'], ['6 × 5 = 30 m².', '6 × 5 = 30 m².']),
    k(2, ['’n Vierkant het ’n omtrek van 36 cm. Hoe lank is een sy?', 'A square has a perimeter of 36 cm. How long is one side?'], '9 cm', ['4 cm', '12 cm', '18 cm'], ['36 ÷ 4 = 9 cm.', '36 ÷ 4 = 9 cm.']),
    k(2, ['Hoeveel vierkante in ’n 3 by 7-reghoek?', 'How many squares are in a 3 by 7 rectangle?'], '21', ['10', '20', '24'], ['3 × 7 = 21.', '3 × 7 = 21.']),
    k(3, ['’n Vierkant het ’n omtrek van 36 cm. Wat is sy oppervlakte?', 'A square has a perimeter of 36 cm. What is its area?'], '81 cm²', ['36 cm²', '144 cm²', '18 cm²'], ['Sy = 36 ÷ 4 = 9 cm. Oppervlakte = 9 × 9 = 81 cm².', 'Side = 36 ÷ 4 = 9 cm. Area = 9 × 9 = 81 cm².']),
    k(3, ['’n L-vorm is ’n 6 by 4-reghoek met ’n 2 by 2-hoek uitgesny. Wat is die oppervlakte?', 'An L-shape is a 6 by 4 rectangle with a 2 by 2 corner removed. What is its area?'], ['20 eenhede²', '20 square units'], [['24 eenhede²', '24 square units'], ['28 eenhede²', '28 square units'], ['16 eenhede²', '16 square units']], ['6 × 4 = 24 en 2 × 2 = 4. 24 − 4 = 20.', '6 × 4 = 24 and 2 × 2 = 4. 24 − 4 = 20.']),
    k(3, ['’n Reghoek het ’n oppervlakte van 48 cm² en is 8 cm lank. Hoe breed is dit?', 'A rectangle has an area of 48 cm² and is 8 cm long. How wide is it?'], '6 cm', ['40 cm', '56 cm', '12 cm'], ['48 ÷ 8 = 6.', '48 ÷ 8 = 6.']),
    k(3, ['’n Groentetuin is 12 m by 5 m. Een lang kant is teen ’n muur, sodat net drie kante heining nodig het. Hoeveel meter?', 'A vegetable patch is 12 m by 5 m. One long side is against a wall, so only three sides need fencing. How many metres?'], '22 m', ['34 m', '29 m', '17 m'], ['12 + 5 + 5 = 22 m (die kant teen die muur tel nie).', '12 + 5 + 5 = 22 m (the side against the wall does not count).']),
    k(3, ['’n Reghoek het ’n omtrek van 14 cm en is 4 cm lank. Hoe breed is dit?', 'A rectangle has a perimeter of 14 cm and is 4 cm long. How wide is it?'], '3 cm', ['10 cm', '6 cm', '5 cm'], ['2 × (4 + b) = 14, dus 4 + b = 7 en b = 3.', '2 × (4 + w) = 14, so 4 + w = 7 and w = 3.']),
    k(3, ['’n Speelgrond is 20 m by 15 m en word heeltemal met gras bedek. Hoeveel m² gras is dit?', 'A playground is 20 m by 15 m and is completely covered with grass. How many m² of grass is that?'], '300 m²', ['70 m²', '35 m²', '3 000 m²'], ['20 × 15 = 300 m².', '20 × 15 = 300 m².']),
    k(4, ['Watter reghoek met heelgetal-sye en oppervlakte 24 cm² het die kleinste omtrek?', 'Which rectangle with whole-number sides and area 24 cm² has the smallest perimeter?'], ['4 cm by 6 cm', '4 cm by 6 cm'], [['1 cm by 24 cm', '1 cm by 24 cm'], ['2 cm by 12 cm', '2 cm by 12 cm'], ['3 cm by 8 cm', '3 cm by 8 cm']], ['Omtrekke: 50, 28, 22 en 20 cm. Die vorm wat naaste aan ’n vierkant is, het die kleinste omtrek.', 'Perimeters: 50, 28, 22 and 20 cm. The shape closest to a square has the smallest perimeter.']),
    k(4, ['Twee reghoeke het albei omtrek 20 cm: 7 cm by 3 cm en 5 cm by 5 cm. Watter een het die groter oppervlakte?', 'Two rectangles both have perimeter 20 cm: 7 cm by 3 cm and 5 cm by 5 cm. Which has the bigger area?'], ['5 cm by 5 cm (25 cm²)', '5 cm by 5 cm (25 cm²)'], [['7 cm by 3 cm (21 cm²)', '7 cm by 3 cm (21 cm²)'], ['Hulle het dieselfde oppervlakte.', 'They have the same area.'], ['7 cm by 3 cm (35 cm²)', '7 cm by 3 cm (35 cm²)']], ['5 × 5 = 25 en 7 × 3 = 21. Dieselfde omtrek gee nie dieselfde oppervlakte nie.', '5 × 5 = 25 and 7 × 3 = 21. The same perimeter does not mean the same area.']),
    k(4, ['’n Muur is 6 m lank en 4 m hoog. ’n Venster van 2 m by 1 m word nie geverf nie. Hoeveel m² word geverf?', 'A wall is 6 m long and 4 m high. A window of 2 m by 1 m is not painted. How many m² are painted?'], '22 m²', ['24 m²', '21 m²', '26 m²'], ['6 × 4 = 24 en 2 × 1 = 2. 24 − 2 = 22 m².', '6 × 4 = 24 and 2 × 1 = 2. 24 − 2 = 22 m².']),
    k(4, ['’n Vloer is 5 m by 4 m. Teëls van 1 m by 1 m kos R85 elk. Wat kos die teëls vir die hele vloer?', 'A floor is 5 m by 4 m. Tiles of 1 m by 1 m cost R85 each. What do the tiles for the whole floor cost?'], 'R1 700', ['R1 530', 'R765', 'R340'], ['5 × 4 = 20 teëls. 20 × R85 = R1 700.', '5 × 4 = 20 tiles. 20 × R85 = R1 700.']),
    k(4, ['Hoeveel vierkante sentimeter is een vierkante meter?', 'How many square centimetres are in one square metre?'], '10 000', ['100', '1 000', '1 000 000'], ['1 m = 100 cm, dus 1 m² = 100 × 100 = 10 000 cm².', '1 m = 100 cm, so 1 m² = 100 × 100 = 10 000 cm².']),
    k(5, ['’n Reghoek is 4 cm by 3 cm. Sy lengte word verdubbel (8 cm by 3 cm). Wat gebeur?', 'A rectangle is 4 cm by 3 cm. Its length is doubled (8 cm by 3 cm). What happens?'], ['Die oppervlakte verdubbel, maar die omtrek nie.', 'The area doubles, but the perimeter does not.'], [['Albei verdubbel.', 'Both double.'], ['Die omtrek verdubbel, maar die oppervlakte nie.', 'The perimeter doubles, but the area does not.'], ['Nie een verander nie.', 'Neither changes.']], ['Oppervlakte: 12 → 24 (verdubbel). Omtrek: 14 → 22 (nie verdubbel nie).', 'Area: 12 → 24 (doubles). Perimeter: 14 → 22 (does not double).']),
    k(5, ['’n Boer het 24 m heining vir ’n reghoekige kraal met heelgetal-sye. Wat is die grootste oppervlakte wat hy kan omhein?', 'A farmer has 24 m of fencing for a rectangular pen with whole-number sides. What is the largest area he can fence in?'], '36 m²', ['35 m²', '32 m²', '27 m²'], ['Sye saam 12: 6 × 6 = 36 is die grootste (5 × 7 = 35, 4 × 8 = 32, 3 × 9 = 27).', 'Sides add to 12: 6 × 6 = 36 is the biggest (5 × 7 = 35, 4 × 8 = 32, 3 × 9 = 27).']),
    k(5, ['’n Vorm is ’n 10 m by 6 m-reghoek met ’n 4 m by 3 m-hoek uitgesny. Wat is sy omtrek?', 'A shape is a 10 m by 6 m rectangle with a 4 m by 3 m corner cut out. What is its perimeter?'], '32 m', ['48 m', '44 m', '26 m'], ['Die omtrek bly dieselfde as dié van die volle reghoek: 2 × (10 + 6) = 32 m.', 'The perimeter stays the same as that of the full rectangle: 2 × (10 + 6) = 32 m.']),
  ],
};

// ---------- Unit 26: position, grids and maps ----------
const gx = (c: number) => 30 + c * 46 + 23; // column index 0 = A
const gy = (r: number) => 245 - r * 45 + 22.5; // row 1 is at the bottom
const mapSvg = (() => {
  let s = '';
  for (let c = 0; c < 6; c++) for (let r = 1; r <= 5; r++) s += rect(30 + c * 46, 245 - r * 45, 46, 45, (c + r) % 2 === 0 ? '#f4f7ee' : '#eaf0e0').replace('stroke-width="2"', 'stroke-width="1"');
  s += rect(30, 245, 276, 20, '#d6ecfa').replace('stroke-width="2"', 'stroke-width="1"') + rect(10, 20, 20, 225, '#ffe9a8').replace('stroke-width="2"', 'stroke-width="1"');
  s += rect(30 + 3 * 46 + 4, 245 - 3 * 45 + 4, 38, 37, '#9fd88a', 6); // park
  // school C4
  s += rect(gx(2) - 14, gy(4) - 6, 28, 18, '#f0a3a3') + poly([[gx(2) - 18, gy(4) - 6], [gx(2), gy(4) - 20], [gx(2) + 18, gy(4) - 6]], '#c0504d');
  // library E5
  s += rect(gx(4) - 14, gy(5) - 8, 28, 20, '#a9c8f0') + rect(gx(4) - 4, gy(5) + 2, 8, 10, '#6f93c8');
  // taxi rank B2
  s += rect(gx(1) - 15, gy(2) - 7, 30, 16, '#ffd45e', 4) + circ(gx(1) - 8, gy(2) + 10, 4, '#555') + circ(gx(1) + 8, gy(2) + 10, 4, '#555');
  // route B2 -> E2 -> E5
  s += `<polyline points="${gx(1) + 15},${gy(2)} ${gx(4)},${gy(2)} ${gx(4)},${gy(5) + 14}" fill="none" stroke="#d9342b" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round"/>`;
  // compass
  s += circ(355, 70, 28, '#ffffff') + poly([[355, 44], [347, 70], [363, 70]], '#d9342b') + poly([[355, 96], [347, 70], [363, 70]], '#bbbbbb') + poly([[329, 70], [355, 62], [355, 78]], '#dddddd') + poly([[381, 70], [355, 62], [355, 78]], '#dddddd');
  return s;
})();

const U26: Unit = {
  id: 'maths-position-grids',
  title: B('Roosterkaarte en rigtings', 'Grids, maps and directions'),
  blurb: B('Vind die skat: C4, drie blokke oos!', 'Find the treasure: C4, three blocks east!'),
  pic: 'world-map',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Mathematics', topic: 'Position and movement' }, { grade: 5, term: 4, subject: 'Mathematics', topic: 'Position and movement' }, { grade: 6, term: 4, subject: 'Mathematics', topic: 'Position and movement' }],
  pages: [
    pg(
      ['Rooster-verwysings', 'Grid references'],
      [
        'Baie kaarte het ’n rooster. Die kolomme het letters (A, B, C ...) en die rye het getalle (1, 2, 3 ...). Elke blokkie het ’n adres: eers die letter, dan die getal.\n\nOp hierdie kaart is die skool by C4: kolom C, ry 4. Die biblioteek is by E5. Die taxi-staanplek is by B2.\n\nTel die rye van onder af.',
        'Many maps have a grid. The columns have letters (A, B, C ...) and the rows have numbers (1, 2, 3 ...). Every block has an address: first the letter, then the number.\n\nOn this map the school is at C4: column C, row 4. The library is at E5. The taxi rank is at B2.\n\nCount the rows from the bottom.',
      ],
      {
        diagram: {
          svg: mapSvg,
          parts: [
            part('school', gx(2), gy(4), ['Skool: C4', 'School: C4'], ['Kolom C (derde kolom van links), ry 4 (vierde ry van onder).', 'Column C (third from the left), row 4 (fourth from the bottom).']),
            part('library', gx(4), gy(5), ['Biblioteek: E5', 'Library: E5'], ['Twee blokke oos en een blok noord van die skool.', 'Two blocks east and one block north of the school.']),
            part('taxi', gx(1), gy(2), ['Taxi-staanplek: B2', 'Taxi rank: B2'], ['Kolom B, ry 2.', 'Column B, row 2.']),
            part('park', gx(3), gy(3), ['Park: D3', 'Park: D3'], ['Kolom D, ry 3.', 'Column D, row 3.']),
            part('route', gx(4), gy(2), ['Roete: E2', 'Route: E2'], ['Die rooi roete gaan van B2 drie blokke regs na E2 en dan drie blokke op na E5.', 'The red route goes from B2 three blocks right to E2 and then three blocks up to E5.']),
            part('compass', 355, 70, ['Kompas', 'Compass'], ['Die rooi punt wys noord. Bo op die kaart is noord.', 'The red point shows north. The top of the map is north.']),
          ],
        },
      },
    ),
    pg(
      ['Kompaspunte en draaie', 'Compass points and turns'],
      [
        'Die vier hoofrigtings is noord (N), oos (O), suid (S) en wes (W). Bo op die kaart is noord, regs is oos.\n\nTussen noord en oos is noordoos.\n\nEen kwartdraai na regs vanaf noord bring jou na oos. Weer regs: suid, dan wes. Links is die teenoorgestelde: vanaf noord na links is wes.\n\nLinks en regs is altyd van die reisiger se kant af.',
        'The four main directions are north (N), east (E), south (S) and west (W). The top of the map is north and the right is east.\n\nBetween north and east is north-east.\n\nA quarter turn to the right from north brings you to east. Right again: south, then west. Left is the opposite: from north turning left gives west.\n\nLeft and right are always from the traveller’s point of view.',
      ],
      { pic: 'compass' },
    ),
    pg(
      ['Volg ’n roete', 'Following a route'],
      [
        'Om ’n roete te volg, beweeg jy blok vir blok. Regs is een kolom verder (die letter gaan op), links is een terug. Op is een ry hoër (die getal gaan op).\n\nVan B2 drie na regs en twee op: B → C → D → E, en 2 → 3 → 4. Jy is by E4.\n\nVan die skool (C4) twee oos en een noord: E5, die biblioteek.\n\nOm die kortste roete tussen B2 en E5 te tel: 3 blokke oos en 3 blokke noord, dus 6 blokke.',
        'To follow a route you move block by block. Right is one column further on (the letter goes up), left is one back. Up is one row higher (the number goes up).\n\nFrom B2 three to the right and two up: B → C → D → E, and 2 → 3 → 4. You are at E4.\n\nFrom the school (C4) two east and one north: E5, the library.\n\nTo count the shortest route between B2 and E5: 3 blocks east and 3 blocks north, so 6 blocks.',
      ],
      { pic: 'bullseye' },
    ),
    pg(
      ['Skaal op ’n kaart', 'The scale of a map'],
      [
        'Kaarte is kleiner as die regte wêreld. Die skaal sê hoeveel groter dit werklik is. “1 cm = 200 m” beteken dat 1 cm op die kaart 200 m in die regte lewe is.\n\nTwee winkels is 6 cm uitmekaar: 6 × 200 = 1 200 m.\n\nAndersom: ’n regte afstand van 15 km met skaal 1 cm = 2 km is 15 ÷ 2 = 7,5 cm op die kaart.',
        'Maps are smaller than the real world. The scale says how much bigger things really are. “1 cm = 200 m” means that 1 cm on the map is 200 m in real life.\n\nTwo shops are 6 cm apart: 6 × 200 = 1 200 m.\n\nThe other way round: a real distance of 15 km with scale 1 cm = 2 km is 15 ÷ 2 = 7,5 cm on the map.',
      ],
      { pic: 'straight-ruler', fun: ['’n Vlieënier gebruik kaarte met rasters. Elke lugvaartkaart het ’n skaal en ’n noord-pyl.', 'A pilot uses maps with grids. Every aviation chart has a scale and a north arrow.'] },
    ),
  ],
  asks: [
    k(1, ['’n Grid-verwysing gee eers die kolom-letter en dan die ry-nommer. Watter een is kolom D, ry 2?', 'A grid reference gives the column letter first and then the row number. Which is column D, row 2?'], 'D2', ['2D', 'B4', 'D4'], ['Letter eerste (D), dan die getal (2): D2.', 'Letter first (D), then the number (2): D2.']),
    k(1, ['Wat is teenoor noord?', 'What is opposite north?'], ['Suid', 'South'], [['Oos', 'East'], ['Wes', 'West'], ['Noordoos', 'North-east']], ['Noord en suid is teenoor mekaar.', 'North and south are opposite each other.']),
    k(1, ['Jy kyk noord en draai ’n kwartdraai na regs. Na watter kant kyk jy nou?', 'You face north and turn a quarter turn to the right. Which way do you face now?'], ['Oos', 'East'], [['Wes', 'West'], ['Suid', 'South'], ['Noord', 'North']], ['Regs van noord is oos.', 'To the right of north is east.']),
    k(1, ['Wat is teenoor oos?', 'What is opposite east?'], ['Wes', 'West'], [['Noord', 'North'], ['Suid', 'South'], ['Suidoos', 'South-east']], ['Oos en wes is teenoor mekaar.', 'East and west are opposite each other.']),
    k(2, ['Jy begin by A1 en beweeg 2 blokke na regs. Waar is jy?', 'You start at A1 and move 2 blocks to the right. Where are you?'], 'C1', ['A3', 'B1', 'C3'], ['Regs verander die letter: A → B → C. Die ry bly 1.', 'Right changes the letter: A → B → C. The row stays 1.']),
    k(2, ['Jy begin by C2 en beweeg 3 blokke op. Waar is jy?', 'You start at C2 and move 3 blocks up. Where are you?'], 'C5', ['F2', 'C3', 'C1'], ['Op verander die getal: 2 + 3 = 5. Die letter bly C.', 'Up changes the number: 2 + 3 = 5. The letter stays C.']),
    k(2, ['Jy kyk suid en draai ’n kwartdraai na links. Na watter kant kyk jy?', 'You face south and turn a quarter turn to the left. Which way do you face?'], ['Oos', 'East'], [['Wes', 'West'], ['Noord', 'North'], ['Suid', 'South']], ['Links van suid is oos (suid → oos → noord → wes).', 'To the left of south is east (south → east → north → west).']),
    k(2, ['Op ’n kaart is 1 cm = 100 m. Twee plekke is 3 cm uitmekaar. Hoe ver is dit in die werklikheid?', 'On a map 1 cm = 100 m. Two places are 3 cm apart. How far apart are they in real life?'], '300 m', ['30 m', '3 000 m', '103 m'], ['3 × 100 m = 300 m.', '3 × 100 m = 300 m.']),
    k(2, ['Jy is by E4 en beweeg een blok na links. Waar is jy?', 'You are at E4 and move one block to the left. Where are you?'], 'D4', ['F4', 'E3', 'E5'], ['Links is een letter terug: E → D.', 'Left is one letter back: E → D.']),
    k(2, ['Watter kompaspunt is tussen suid en wes?', 'Which compass point is between south and west?'], ['Suidwes', 'South-west'], [['Noordoos', 'North-east'], ['Suidoos', 'South-east'], ['Noordwes', 'North-west']], ['Tussen suid en wes is suidwes.', 'Between south and west is south-west.']),
    k(3, ['Die skool is by C4. Die biblioteek is 2 blokke oos en 1 blok noord van die skool. Wat is sy verwysing?', 'The school is at C4. The library is 2 blocks east and 1 block north of the school. What is its grid reference?'], 'E5', ['C6', 'E3', 'A3'], ['Oos: C → D → E. Noord: 4 → 5. Dus E5.', 'East: C → D → E. North: 4 → 5. So E5.']),
    k(3, ['Van B2 beweeg jy 3 na regs en 2 op. Waar is jy?', 'From B2 you move 3 to the right and 2 up. Where are you?'], 'E4', ['E5', 'D4', 'B5'], ['Regs: B → C → D → E. Op: 2 → 3 → 4.', 'Right: B → C → D → E. Up: 2 → 3 → 4.']),
    k(3, ['Op ’n kaart is 1 cm = 200 m. Twee winkels is 6 cm uitmekaar. Wat is die werklike afstand?', 'On a map 1 cm = 200 m. Two shops are 6 cm apart. What is the real distance?'], '1 200 m', ['206 m', '120 m', '12 000 m'], ['6 × 200 = 1 200 m.', '6 × 200 = 1 200 m.']),
    k(3, ['Jy kyk noord, draai na regs en stap 3 blokke. In watter rigting stap jy?', 'You face north, turn right and walk 3 blocks. In which direction are you walking?'], ['Oos', 'East'], [['Wes', 'West'], ['Noord', 'North'], ['Suid', 'South']], ['Regs van noord is oos.', 'To the right of north is east.']),
    k(3, ['Jy kyk wes en draai na links. Na watter kant kyk jy?', 'You face west and turn left. Which way do you face?'], ['Suid', 'South'], [['Noord', 'North'], ['Oos', 'East'], ['Wes', 'West']], ['Links van wes is suid (wes → suid → oos → noord).', 'To the left of west is south (west → south → east → north).']),
    k(3, ['Jy is by D5 en beweeg 2 blokke af en 1 blok na links. Waar is jy?', 'You are at D5 and move 2 blocks down and 1 block to the left. Where are you?'], 'C3', ['E3', 'C7', 'B3'], ['Af: 5 → 4 → 3. Links: D → C. Dus C3.', 'Down: 5 → 4 → 3. Left: D → C. So C3.']),
    k(4, ['Wat is die kortste afstand in blokke van B2 na E5 (net noord en oos)?', 'What is the shortest distance in blocks from B2 to E5 (north and east only)?'], ['6 blokke', '6 blocks'], [['3 blokke', '3 blocks'], ['9 blokke', '9 blocks'], ['4 blokke', '4 blocks']], ['3 blokke oos plus 3 blokke noord = 6 blokke.', '3 blocks east plus 3 blocks north = 6 blocks.']),
    k(4, ['Jy is by E4. Jy stap 2 blokke wes en dan 3 blokke suid. Waar is jy?', 'You are at E4. You walk 2 blocks west and then 3 blocks south. Where are you?'], 'C1', ['C7', 'H1', 'B2'], ['Wes: E → D → C. Suid: 4 → 3 → 2 → 1. Dus C1.', 'West: E → D → C. South: 4 → 3 → 2 → 1. So C1.']),
    k(4, ['Op ’n kaart is 1 cm = 500 m. ’n Roete is 3,5 cm lank. Hoe lank is dit werklik?', 'On a map 1 cm = 500 m. A route is 3,5 cm long. How long is it in real life?'], '1 750 m', ['1 500 m', '1 850 m', '17 500 m'], ['3 × 500 = 1 500 en ½ × 500 = 250. Saam 1 750 m.', '3 × 500 = 1 500 and ½ × 500 = 250. Together 1 750 m.']),
    k(4, ['Thandi kyk wes. Sy draai regs, dan links, dan weer links. Na watter kant kyk sy nou?', 'Thandi faces west. She turns right, then left, then left again. Which way does she face now?'], ['Suid', 'South'], [['Noord', 'North'], ['Wes', 'West'], ['Oos', 'East']], ['Wes → regs: noord → links: wes → links: suid.', 'West → right: north → left: west → left: south.']),
    k(4, ['Skaal: 1 cm = 2 km. Twee dorpe is werklik 15 km uitmekaar. Hoeveel cm op die kaart?', 'Scale: 1 cm = 2 km. Two towns are really 15 km apart. How many cm on the map?'], '7,5 cm', ['30 cm', '13 cm', '17 cm'], ['15 ÷ 2 = 7,5.', '15 ÷ 2 = 7,5.']),
    k(5, ['Jy begin by B2 en kyk noord. Jy stap 2 blokke vorentoe, draai regs, stap 3 blokke, draai regs en stap 2 blokke. Waar is jy en na watter kant kyk jy?', 'You start at B2 facing north. You walk 2 blocks forward, turn right, walk 3 blocks, turn right and walk 2 blocks. Where are you and which way are you facing?'], ['E2, kyk suid', 'E2, facing south'], [['E4, kyk suid', 'E4, facing south'], ['E2, kyk noord', 'E2, facing north'], ['B2, kyk wes', 'B2, facing west']], ['B2 → B4 (noord), draai regs (oos) → E4, draai regs (suid) → E2.', 'B2 → B4 (north), turn right (east) → E4, turn right (south) → E2.']),
    k(5, ['Skaal: 1 cm = 250 m. Die roete tussen twee plekke is 4 cm. Jy stap 5 km per uur (5 000 m in 60 minute). Hoe lank neem dit?', 'Scale: 1 cm = 250 m. The route between two places is 4 cm. You walk at 5 km per hour (5 000 m in 60 minutes). How long does it take?'], ['12 minute', '12 minutes'], [['5 minute', '5 minutes'], ['20 minute', '20 minutes'], ['60 minute', '60 minutes']], ['4 × 250 = 1 000 m. 1 000 m is ’n vyfde van 5 000 m, dus ’n vyfde van 60 minute = 12 minute.', '4 × 250 = 1 000 m. 1 000 m is a fifth of 5 000 m, so a fifth of 60 minutes = 12 minutes.']),
    k(5, ['Watter twee verwysings is presies 3 blokke uitmekaar in ’n reguit lyn?', 'Which two references are exactly 3 blocks apart in a straight line?'], ['B2 en B5', 'B2 and B5'], [['B2 en E4', 'B2 and E4'], ['A1 en C3', 'A1 and C3'], ['D1 en D3', 'D1 and D3']], ['B2 en B5 is in dieselfde kolom: 5 − 2 = 3 blokke. Die ander is nie 3 in ’n reguit lyn nie.', 'B2 and B5 are in the same column: 5 − 2 = 3 blocks. The others are not 3 apart in a straight line.']),
  ],
};

// ---------- Unit 27: pictograms and bar graphs ----------
const barSvg = (() => {
  let s = '';
  for (let v = 0; v <= 20; v += 5) s += `<line x1="60" y1="${250 - v * 10}" x2="370" y2="${250 - v * 10}" stroke="#c9d3dc" stroke-width="1"/>`;
  const vals = [12, 18, 9, 15];
  const cols = ['#b9dcf5', '#f7c6c6', '#c9e8b5', '#ffe27a'];
  vals.forEach((v, i) => (s += rect(80 + i * 72, 250 - v * 10, 50, v * 10, cols[i])));
  s += line(60, 40, 60, 250, 3) + line(60, 250, 370, 250, 3);
  for (let v = 0; v <= 20; v += 5) s += line(54, 250 - v * 10, 60, 250 - v * 10, 3);
  return s;
})();

const U27: Unit = {
  id: 'maths-pictograms-bar-graphs',
  title: B('Piktogramme en staafgrafieke', 'Pictograms and bar graphs'),
  blurb: B('Wat sê die syfers regtig? Leer om grafieke te lees.', 'What do the numbers really say? Learn to read graphs.'),
  pic: 'bar-chart',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Represent data' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Represent data' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Collect and organise data' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Represent data' }],
  pages: [
    pg(
      ['Versamel en tel', 'Collecting and counting'],
      [
        'Data is inligting wat ons insamel, soos die gunsteling-sport van 54 leerders. Ons tel met telstreepies: vier strepies en een deur-streep maak 5.\n\nDie tabel wys elke keuse en hoeveel keer dit gekies is. Die getal vir elke keuse is die frekwensie.\n\n13 leerders = twee groepe van 5 en nog 3 strepies.',
        'Data is information we collect, such as the favourite sport of 54 learners. We count with tally marks: four strokes and one stroke across make 5.\n\nThe table shows each choice and how many times it was chosen. The number for each choice is its frequency.\n\n13 learners = two groups of 5 and 3 more strokes.',
      ],
      { pic: 'clipboard' },
    ),
    pg(
      ['Piktogramme', 'Pictograms'],
      [
        'In ’n piktogram staan ’n prentjie vir ’n aantal. Lees altyd eers die sleutel.\n\nAs een prentjie 5 leerders is, wys 7 prentjies vir sokker 7 × 5 = 35 leerders. ’n Halwe prentjie is die helfte van 5, dus 2,5, tensy die sleutel anders sê.\n\nAs die sleutel 10 is, is ’n halwe prentjie 5 leerders.',
        'In a pictogram a little picture stands for a number. Always read the key first.\n\nIf one picture is 5 learners, 7 pictures for football show 7 × 5 = 35 learners. A half picture is half of 5, so 2,5, unless the key says otherwise.\n\nIf the key is 10, a half picture is 5 learners.',
      ],
      { pic: 'soccer-ball', fun: ['Soms gebruik ’n piktogram een prentjie vir ’n groot getal, soos 1 000 mense, sodat dit op die bladsy pas.', 'Sometimes a pictogram uses one picture for a big number, such as 1 000 people, so that it fits on the page.'] },
    ),
    pg(
      ['Staafgrafieke', 'Bar graphs'],
      [
        'In ’n staafgrafiek wys die hoogte van elke staaf die getal. Kyk na die skaal langs die kant: hier gaan dit in stappe van 5.\n\nDie vier balke wys 12, 18, 9 en 15 leerders. Die langste staaf is netbal (18). Die kortste is swem (9).\n\nTotaal: 12 + 18 + 9 + 15 = 54 leerders. Verskil tussen hoogste en laagste: 18 − 9 = 9.',
        'In a bar graph the height of each bar shows the number. Look at the scale along the side: here it goes up in steps of 5.\n\nThe four bars show 12, 18, 9 and 15 learners. The tallest bar is netball (18). The shortest is swimming (9).\n\nTotal: 12 + 18 + 9 + 15 = 54 learners. Difference between highest and lowest: 18 − 9 = 9.',
      ],
      {
        diagram: {
          svg: barSvg,
          parts: [
            part('b1', 105, 130, ['Sokker: 12', 'Football: 12'], ['Die staaf eindig by 12 op die skaal: tussen 10 en 15.', 'The bar ends at 12 on the scale: between 10 and 15.']),
            part('b2', 177, 70, ['Netbal: 18', 'Netball: 18'], ['Die hoogste staaf: 18 leerders.', 'The tallest bar: 18 learners.']),
            part('b3', 249, 160, ['Swem: 9', 'Swimming: 9'], ['Die kortste staaf: 9 leerders.', 'The shortest bar: 9 learners.']),
            part('b4', 321, 100, ['Hardloop: 15', 'Running: 15'], ['Die staaf raak die 15-lyn.', 'The bar touches the 15 line.']),
            part('axis', 60, 150, ['Skaal', 'Scale'], ['Die skaal begin by 0 en gaan op in stappe van 5.', 'The scale starts at 0 and goes up in steps of 5.']),
          ],
        },
      },
    ),
    pg(
      ['Lees die skaal reg', 'Reading the scale correctly'],
      [
        'Kyk altyd hoe groot elke stap is. As die skaal in stappe van 20 gaan en ’n staaf eindig halfpad tussen 40 en 60, is die waarde 50.\n\nAs die skaal 0, 10, 20, 30 het met ’n klein streep tussen elke twee, is elke stap 5. ’n Staaf by die klein streep tussen 20 en 30 is 25.\n\nPasop: as ’n skaal nie by 0 begin nie, lyk klein verskille baie groot.',
        'Always check how big each step is. If the scale goes up in steps of 20 and a bar ends half-way between 40 and 60, the value is 50.\n\nIf the scale has 0, 10, 20, 30 with a small mark between each two, every step is 5. A bar at the small mark between 20 and 30 is 25.\n\nBe careful: if a scale does not start at 0, small differences look very big.',
      ],
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      ['Is die opname regverdig?', 'Is the survey fair?'],
      [
        'Wat ’n grafiek sê, hang af van wie gevra is. As jy net leerders by die gimnasium vra of hulle van sport hou, sal byna almal ja sê. Dan is dit onregverdig om te sê “die meeste kinders hou van sport”.\n\nVra ’n mengsel van mense, en vra almal dieselfde vraag.\n\nSkryf ’n kort opsomming: “Netbal is die gewildste sport by die 54 leerders wat ons gevra het.”',
        'What a graph says depends on who was asked. If you only ask learners at the gym whether they like sport, almost all will say yes. Then it is unfair to say “most children love sport”.\n\nAsk a mix of people, and ask everyone the same question.\n\nWrite a short summary: “Netball is the most popular sport among the 54 learners we asked.”',
      ],
      { pic: 'speech-balloon' },
    ),
  ],
  asks: [
    k(1, ['Vier telstreepies met ’n streep daardeur maak hoeveel?', 'Four tally strokes with one stroke across them make how many?'], '5', ['4', '6', '10'], ['Die vyfde streep gaan oor die vier: een groepie is 5.', 'The fifth stroke goes across the four: one group is 5.']),
    k(1, ['Wat vertel die sleutel van ’n piktogram jou?', 'What does the key of a pictogram tell you?'], ['Hoeveel een prentjie beteken', 'How many one picture stands for'], [['Wie die grafiek geteken het', 'Who drew the graph'], ['Watter kleur die prentjies is', 'What colour the pictures are'], ['Wanneer die opname gedoen is', 'When the survey was done']], ['Sonder die sleutel weet jy nie wat elke prentjie werd is nie.', 'Without the key you do not know what each picture is worth.']),
    k(1, ['In ’n staafgrafiek is een staaf hoër as ’n ander. Wat beteken dit?', 'In a bar graph one bar is taller than another. What does that mean?'], ['Sy waarde is groter.', 'Its value is greater.'], [['Sy waarde is kleiner.', 'Its value is smaller.'], ['Dit is die eerste staaf.', 'It is the first bar.'], ['Dit is meer akkuraat.', 'It is more accurate.']], ['Hoogte wys die waarde.', 'The height shows the value.']),
    k(1, ['Een prentjie is 5 leerders. Daar is 3 prentjies. Hoeveel leerders?', 'One picture is 5 learners. There are 3 pictures. How many learners?'], '15', ['8', '3', '35'], ['3 × 5 = 15.', '3 × 5 = 15.']),
    k(2, ['Een prentjie is 5 leerders. Sokker het 7 prentjies. Hoeveel leerders is dit?', 'One picture is 5 learners. Football has 7 pictures. How many learners is that?'], '35', ['12', '57', '75'], ['7 × 5 = 35.', '7 × 5 = 35.']),
    k(2, ['Die sleutel is 1 prentjie = 10. ’n Halwe prentjie beteken?', 'The key is 1 picture = 10. A half picture means?'], '5', ['10', '2', '20'], ['Die helfte van 10 is 5.', 'Half of 10 is 5.']),
    k(2, ['Die balke wys 12, 18, 9 en 15 leerders. Wat is die totaal?', 'The bars show 12, 18, 9 and 15 learners. What is the total?'], '54', ['44', '52', '64'], ['12 + 18 = 30; 30 + 9 = 39; 39 + 15 = 54.', '12 + 18 = 30; 30 + 9 = 39; 39 + 15 = 54.']),
    k(2, ['Die balke wys 12, 18, 9 en 15 leerders. Wat is die verskil tussen die hoogste en die laagste?', 'The bars show 12, 18, 9 and 15 learners. What is the difference between the highest and the lowest?'], '9', ['6', '3', '27'], ['18 − 9 = 9.', '18 − 9 = 9.']),
    k(2, ['Die skaal gaan in stappe van 20. ’n Staaf eindig halfpad tussen 40 en 60. Wat is die waarde?', 'The scale goes up in steps of 20. A bar ends half-way between 40 and 60. What is the value?'], '50', ['45', '55', '30'], ['Halfpad tussen 40 en 60 is 50.', 'Half-way between 40 and 60 is 50.']),
    k(2, ['Hoe skryf jy 13 met telstreepies?', 'How do you write 13 with tally marks?'], ['Twee groepe van 5 en 3 strepies', 'Two groups of 5 and 3 strokes'], [['Drie groepe van 5', 'Three groups of 5'], ['Een groep van 5 en 3 strepies', 'One group of 5 and 3 strokes'], ['Twee groepe van 5 en 13 strepies', 'Two groups of 5 and 13 strokes']], ['2 × 5 = 10 en 10 + 3 = 13.', '2 × 5 = 10 and 10 + 3 = 13.']),
    k(3, ['Sleutel: 1 prentjie = 10 leerders. Piesangs het 4 prentjies en lemoene 2. Hoeveel meer leerders hou van piesangs?', 'Key: 1 picture = 10 learners. Bananas have 4 pictures and oranges 2. How many more learners like bananas?'], '20', ['2', '10', '30'], ['Verskil in prentjies: 2. 2 × 10 = 20.', 'Difference in pictures: 2. 2 × 10 = 20.']),
    k(3, ['Sleutel: 1 prentjie = 10. Piesangs 4 prentjies, appels 3½ en lemoene 2. Hoeveel leerders altesaam?', 'Key: 1 picture = 10. Bananas 4 pictures, apples 3½ and oranges 2. How many learners altogether?'], '95', ['9,5', '85', '105'], ['4 + 3,5 + 2 = 9,5 prentjies. 9,5 × 10 = 95.', '4 + 3,5 + 2 = 9,5 pictures. 9,5 × 10 = 95.']),
    k(3, ['Sleutel: 1 prentjie = 4 leerders. Daar is 6 prentjies. Hoeveel leerders?', 'Key: 1 picture = 4 learners. There are 6 pictures. How many learners?'], '24', ['10', '46', '64'], ['6 × 4 = 24.', '6 × 4 = 24.']),
    k(3, ['Die skaal is 0, 10, 20, 30 met een klein streep tussen elke twee. ’n Staaf eindig by die klein streep tussen 20 en 30. Wat is die waarde?', 'The scale is 0, 10, 20, 30 with one small mark between each two. A bar ends at the small mark between 20 and 30. What is the value?'], '25', ['22', '15', '35'], ['Die klein streep is halfpad: 25.', 'The small mark is half-way: 25.']),
    k(3, ['’n Telling het 3 groepe van 5 en 2 strepies. Hoeveel is dit?', 'A tally has 3 groups of 5 and 2 strokes. How many is that?'], '17', ['32', '15', '20'], ['3 × 5 = 15 en 15 + 2 = 17.', '3 × 5 = 15 and 15 + 2 = 17.']),
    k(3, ['Een staafgrafiek: ma. 14, di. 22, wo. 8, do. 20, vr. 16 leerders afwesig. Watter dag het presies twee keer soveel as Woensdag?', 'A bar graph: Mon 14, Tue 22, Wed 8, Thu 20, Fri 16 learners absent. Which day had exactly twice as many as Wednesday?'], ['Vrydag', 'Friday'], [['Maandag', 'Monday'], ['Dinsdag', 'Tuesday'], ['Donderdag', 'Thursday']], ['2 × 8 = 16, en Vrydag is 16.', '2 × 8 = 16, and Friday is 16.']),
    k(4, ['In ’n piktogram is ’n halwe prentjie 3 leerders. Wat is ’n hele prentjie?', 'In a pictogram a half picture is 3 learners. What is a whole picture?'], ['6 leerders', '6 learners'], [['3 leerders', '3 learners'], ['1,5 leerders', '1,5 learners'], ['9 leerders', '9 learners']], ['’n Hele prentjie is dubbel: 2 × 3 = 6.', 'A whole picture is double: 2 × 3 = 6.']),
    k(4, ['Sleutel: 1 prentjie = 6 leerders. Stap het 4½ prentjies. Hoeveel leerders?', 'Key: 1 picture = 6 learners. Hiking has 4½ pictures. How many learners?'], '27', ['24', '30', '46'], ['4 × 6 = 24 en ½ × 6 = 3. Saam 27.', '4 × 6 = 24 and ½ × 6 = 3. Together 27.']),
    k(4, ['Nomsa vra net die netbalspan: “Hou jy van netbal?” Byna almal sê ja. Hoekom is dit onregverdig om te sê “die meeste leerders hou van netbal”?', 'Nomsa asks only the netball team: “Do you like netball?” Almost all say yes. Why is it unfair to say “most learners like netball”?'], ['Sy het net leerders gevra wat reeds netbal speel.', 'She only asked learners who already play netball.'], [['Die span is te groot.', 'The team is too big.'], ['Netbal is nie ’n sport nie.', 'Netball is not a sport.'], ['Sy moes “ja” of “nee” vir elkeen opskryf.', 'She should have written “yes” or “no” for each.']], ['Die steekproef is bevooroordeel: net mense wat reeds van netbal hou, is gevra.', 'The sample is biased: only people who already like netball were asked.']),
    k(4, ['Twee grafiek-staafies is 52 en 56, maar die skaal begin by 50. Hoekom kan dit mislei?', 'Two bars are 52 and 56, but the scale starts at 50. Why can this mislead?'], ['Die tweede staaf lyk meer as twee keer so lank, al is dit net 4 meer.', 'The second bar looks more than twice as tall, even though it is only 4 more.'], [['Die skaal moet by 100 begin.', 'The scale must start at 100.'], ['Die eerste staaf is verkeerd.', 'The first bar is wrong.'], ['Staafgrafieke mag nie twee waardes hê nie.', 'Bar graphs may not have two values.']], ['Bo 50 is die eerste staaf 2 hoog en die tweede 6: drie keer so hoog, terwyl 56 net effens meer as 52 is.', 'Above 50 the first bar is 2 high and the second 6: three times as tall, while 56 is only slightly more than 52.']),
    k(4, ['Die opname: sokker 12, netbal 18, swem 9, hardloop 15 leerders. Watter opsomming word deur die data gesteun?', 'The survey: football 12, netball 18, swimming 9, running 15 learners. Which summary is supported by the data?'], ['Netbal is die gewildste sport by die leerders wat gevra is.', 'Netball is the most popular sport among the learners who were asked.'], [['Almal in die skool hou van netbal.', 'Everybody in the school likes netball.'], ['Swem is die swakste sport in die wêreld.', 'Swimming is the worst sport in the world.'], ['Presies een uit elke drie leerders hardloop.', 'Exactly one in every three learners runs.']], ['Net die leerders wat gevra is, se keuses word gewys; 18 is die hoogste. 15 van 54 is nie ’n derde nie.', 'Only the choices of the learners who were asked are shown; 18 is the highest. 15 out of 54 is not a third.']),
    k(5, ['Altesaam is 60 leerders gevra. Sokker 24, netbal 15, swem 9, die res kies skaak. Hoeveel kies skaak?', 'In total 60 learners were asked. Football 24, netball 15, swimming 9, the rest choose chess. How many choose chess?'], '12', ['8', '15', '48'], ['24 + 15 + 9 = 48. 60 − 48 = 12.', '24 + 15 + 9 = 48. 60 − 48 = 12.']),
    k(5, ['In ’n piktogram stel 5½ prentjies 33 leerders voor. Hoeveel is een prentjie?', 'In a pictogram 5½ pictures stand for 33 learners. How many is one picture?'], '6', ['5', '7', '8'], ['11 halwes is 33, dus een halwe is 3 en een hele is 6. (5,5 × 6 = 33)', '11 halves make 33, so one half is 3 and one whole is 6. (5,5 × 6 = 33)']),
    k(5, ['Klas A se piktogram het sleutel 5 en 8 prentjies. Klas B s’n het sleutel 10 en 5 prentjies. Watter klas het meer leerders?', 'Class A’s pictogram has key 5 and 8 pictures. Class B’s has key 10 and 5 pictures. Which class has more learners?'], ['Klas B: 50 teenoor 40', 'Class B: 50 versus 40'], [['Klas A, want dit het meer prentjies', 'Class A, because it has more pictures'], ['Hulle is ewe groot', 'They are equally big'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['A: 8 × 5 = 40. B: 5 × 10 = 50. Die sleutel is belangrik, nie net die aantal prentjies nie.', 'A: 8 × 5 = 40. B: 5 × 10 = 50. The key matters, not only the number of pictures.']),
  ],
};

// ---------- Unit 28: pie charts ----------
const pieSvg = (() => {
  const c = (deg: number) => at(200, 150, 110, deg).map((n) => n.toFixed(1));
  const sec = (a0: number, a1: number, f: string, large: 0 | 1) => {
    const [x0, y0] = c(a0);
    const [x1, y1] = c(a1);
    return `<path d="M200,150 L${x0},${y0} A110,110 0 ${large} 1 ${x1},${y1} Z" fill="${f}" ${S} stroke-linejoin="round"/>`;
  };
  return sec(0, 180, '#b9dcf5', 0) + sec(180, 270, '#ffe27a', 0) + sec(270, 315, '#f7c6c6', 0) + sec(315, 360, '#c9e8b5', 0);
})();

const U28: Unit = {
  id: 'maths-pie-charts',
  title: B('Sirkeldiagramme', 'Pie charts'),
  blurb: B('Die hele koek is al die data: hoe groot is jou skyfie?', 'The whole pie is all the data: how big is your slice?'),
  pic: 'pie',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Mathematics', topic: 'Interpret, analyse and report data' }, { grade: 5, term: 3, subject: 'Mathematics', topic: 'Interpret, analyse and report data' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Interpret, analyse and report data' }],
  pages: [
    pg(
      ['Die hele koek', 'The whole pie'],
      [
        'In ’n sirkeldiagram is die hele sirkel al die data. Die sirkel word in skyfies verdeel, wat sektore genoem word. Hoe groter die sektor, hoe meer is daar van daardie keuse.\n\nDie sektore pas altyd saam presies in die sirkel: hulle tel op tot 1 geheel (of 100%).\n\nVoorbeeld: ½ + ¼ + ⅛ + ⅛ = 4/8 + 2/8 + 1/8 + 1/8 = 8/8 = 1.',
        'In a pie chart the whole circle is all the data. The circle is divided into slices, called sectors. The bigger the sector, the more there is of that choice.\n\nThe sectors always fit exactly into the circle: they add up to 1 whole (or 100%).\n\nExample: ½ + ¼ + ⅛ + ⅛ = 4/8 + 2/8 + 1/8 + 1/8 = 8/8 = 1.',
      ],
      { pic: 'pie' },
    ),
    pg(
      ['Hoe kom leerders skool toe?', 'How do learners get to school?'],
      [
        'Hierdie sirkeldiagram wys hoe 120 leerders skool toe kom.\n\nDie helfte stap: ½ van 120 = 60. ’n Kwart kom met die bus: ¼ van 120 = 30. Elke agste is 120 ÷ 8 = 15 leerders: een agste kom met ’n motor en een agste met ’n fiets.\n\nTotaal: 60 + 30 + 15 + 15 = 120.',
        'This pie chart shows how 120 learners get to school.\n\nHalf walk: ½ of 120 = 60. A quarter come by bus: ¼ of 120 = 30. Each eighth is 120 ÷ 8 = 15 learners: one eighth come by car and one eighth by bicycle.\n\nTotal: 60 + 30 + 15 + 15 = 120.',
      ],
      {
        diagram: {
          svg: pieSvg,
          parts: [
            part('walk', 270, 150, ['Stap: ½', 'Walk: ½'], ['Die helfte van die sirkel. ½ van 120 = 60 leerders.', 'Half of the circle. ½ of 120 = 60 learners.']),
            part('bus', 150, 200, ['Bus: ¼', 'Bus: ¼'], ['’n Kwart van die sirkel. ¼ van 120 = 30 leerders.', 'A quarter of the circle. ¼ of 120 = 30 learners.']),
            part('car', 131, 121, ['Motor: ⅛', 'Car: ⅛'], ['Een agste. 120 ÷ 8 = 15 leerders.', 'One eighth. 120 ÷ 8 = 15 learners.']),
            part('bike', 172, 81, ['Fiets: ⅛', 'Bicycle: ⅛'], ['Ook een agste: 15 leerders.', 'Also one eighth: 15 learners.']),
            part('centre', 200, 150, ['Middelpunt', 'Centre'], ['Al die sektore ontmoet hier. Saam is hulle die hele 120 leerders.', 'All the sectors meet here. Together they make all 120 learners.']),
          ],
        },
      },
    ),
    pg(
      ['Persentasies', 'Percentages'],
      [
        'Ons kan sektore ook as persentasies skryf. 100% is die hele sirkel.\n\n½ = 50%, ¼ = 25%, ⅛ = 12,5% en 1/10 = 10%.\n\nOm ’n persentasie van ’n getal te vind: 25% van 80 = ¼ van 80 = 20. 10% van 200 = 200 ÷ 10 = 20.\n\nAs ’n sektor 30% van 60 leerders is: 10% is 6, dus 30% is 18.',
        'We can also write sectors as percentages. 100% is the whole circle.\n\n½ = 50%, ¼ = 25%, ⅛ = 12,5% and 1/10 = 10%.\n\nTo find a percentage of a number: 25% of 80 = ¼ of 80 = 20. 10% of 200 = 200 ÷ 10 = 20.\n\nIf a sector is 30% of 60 learners: 10% is 6, so 30% is 18.',
      ],
      { pic: 'input-numbers' },
    ),
    pg(
      ['Vergelyk sektore', 'Comparing sectors'],
      [
        'Om twee breuke te vergelyk, skryf hulle met dieselfde noemer. ⅓ en ⅜: maak albei na 24stes. ⅓ = 8/24 en ⅜ = 9/24. Dus is ⅜ groter.\n\nPasop met twee diagramme! ’n Groter sektor beteken net ’n groter deel van sy eie sirkel. Skool A het 200 leerders, waarvan ½ stap (100). Skool B het 600 leerders, waarvan ¼ stap (150). Die kleiner sektor het meer leerders.',
        'To compare two fractions, write them with the same denominator. ⅓ and ⅜: make both into 24ths. ⅓ = 8/24 and ⅜ = 9/24. So ⅜ is bigger.\n\nBe careful with two charts! A bigger sector only means a bigger part of its own circle. School A has 200 learners, of whom ½ walk (100). School B has 600 learners, of whom ¼ walk (150). The smaller sector has more learners.',
      ],
      { pic: 'balance-scale' },
    ),
  ],
  asks: [
    k(1, ['Waarvoor staan die hele sirkel in ’n sirkeldiagram?', 'What does the whole circle in a pie chart stand for?'], ['Al die data saam', 'All the data together'], [['Net die grootste keuse', 'Only the biggest choice'], ['Net die kleinste keuse', 'Only the smallest choice'], ['Die gemiddelde', 'The average']], ['Die sektore maak saam die hele sirkel: al die data.', 'The sectors together make the whole circle: all the data.']),
    k(1, ['Watter sektor wys die meeste?', 'Which sector shows the most?'], ['Die grootste sektor', 'The biggest sector'], [['Die kleinste sektor', 'The smallest sector'], ['Die boonste sektor', 'The top sector'], ['Die eerste sektor', 'The first sector']], ['Hoe groter die sektor, hoe meer data.', 'The bigger the sector, the more data.']),
    k(1, ['Watter breuk is ’n sektor wat presies die helfte van die sirkel is?', 'Which fraction is a sector that is exactly half of the circle?'], '½', ['¼', '⅛', '2'], ['Die helfte is ½.', 'Half is ½.']),
    k(1, ['Alle sektore van ’n sirkeldiagram tel op tot?', 'All the sectors of a pie chart add up to?'], ['1 geheel (100%)', '1 whole (100%)'], [['½', '½'], ['10%', '10%'], ['0', '0']], ['Die sektore vul die hele sirkel.', 'The sectors fill the whole circle.']),
    k(2, ['Die helfte van 120 leerders stap skool toe. Hoeveel is dit?', 'Half of 120 learners walk to school. How many is that?'], '60', ['40', '30', '240'], ['120 ÷ 2 = 60.', '120 ÷ 2 = 60.']),
    k(2, ['’n Sektor is ¼ van 80 leerders. Hoeveel leerders?', 'A sector is ¼ of 80 learners. How many learners?'], '20', ['4', '40', '320'], ['80 ÷ 4 = 20.', '80 ÷ 4 = 20.']),
    k(2, ['Twee sektore is ½ en ¼ van die sirkel. Hoeveel van die sirkel is die res?', 'Two sectors are ½ and ¼ of the circle. How much of the circle is left?'], '¼', ['½', '⅛', '¾'], ['½ + ¼ = ¾, en 1 − ¾ = ¼.', '½ + ¼ = ¾, and 1 − ¾ = ¼.']),
    k(2, ['’n Sektor is ⅛ van 64 leerders. Hoeveel leerders?', 'A sector is ⅛ of 64 learners. How many learners?'], '8', ['6', '56', '16'], ['64 ÷ 8 = 8.', '64 ÷ 8 = 8.']),
    k(2, ['Watter breuk is dieselfde as 50%?', 'Which fraction is the same as 50%?'], '½', ['¼', '⅕', '5'], ['50% is die helfte.', '50% is half.']),
    k(2, ['Hoeveel is 10% van 200?', 'How much is 10% of 200?'], '20', ['10', '2', '100'], ['10% is ’n tiende: 200 ÷ 10 = 20.', '10% is a tenth: 200 ÷ 10 = 20.']),
    k(3, ['Die helfte van 120 leerders stap en ’n kwart kom met die bus. Die res kom met ’n motor. Hoeveel is dit?', 'Half of 120 learners walk and a quarter come by bus. The rest come by car. How many is that?'], '30', ['60', '90', '15'], ['Stap 60, bus 30: saam 90. 120 − 90 = 30.', 'Walk 60, bus 30: together 90. 120 − 90 = 30.']),
    k(3, ['’n Sektor is 25% van 80 leerders. Hoeveel leerders?', 'A sector is 25% of 80 learners. How many learners?'], '20', ['25', '55', '4'], ['25% is ¼ en ¼ van 80 is 20.', '25% is ¼ and ¼ of 80 is 20.']),
    k(3, ['’n Sektor is 1/10 van 150 leerders. Hoeveel leerders?', 'A sector is 1/10 of 150 learners. How many learners?'], '15', ['10', '1 500', '50'], ['150 ÷ 10 = 15.', '150 ÷ 10 = 15.']),
    k(3, ['Sektore van 60 leerders is 50%, 30% en 20%. Hoeveel leerders is in die 20%-sektor?', 'Sectors of 60 learners are 50%, 30% and 20%. How many learners are in the 20% sector?'], '12', ['20', '6', '18'], ['10% van 60 is 6, dus 20% is 12.', '10% of 60 is 6, so 20% is 12.']),
    k(3, ['Watter sektor is groter: ½ of ⅓?', 'Which sector is larger: ½ or ⅓?'], '½', [['⅓', '⅓'], ['Albei is ewe groot', 'Both are the same size'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['½ = 3/6 en ⅓ = 2/6.', '½ = 3/6 and ⅓ = 2/6.']),
    k(3, ['In ’n sirkeldiagram van 90 leerders is ⅓ vir sokker. Hoeveel leerders?', 'In a pie chart of 90 learners, ⅓ chose football. How many learners?'], '30', ['3', '60', '45'], ['90 ÷ 3 = 30.', '90 ÷ 3 = 30.']),
    k(4, ['Watter sektor is groter: ⅓ of ⅜?', 'Which sector is larger: ⅓ or ⅜?'], '⅜', [['⅓', '⅓'], ['Albei is ewe groot', 'Both are the same size'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['Maak albei 24stes: ⅓ = 8/24 en ⅜ = 9/24.', 'Make both 24ths: ⅓ = 8/24 and ⅜ = 9/24.']),
    k(4, ['Kan ’n sirkeldiagram sektore van ½, ¼, ¼ én ⅛ hê?', 'Can a pie chart have sectors of ½, ¼, ¼ and ⅛?'], ['Nee, ½ + ¼ + ¼ is reeds 1 geheel.', 'No, ½ + ¼ + ¼ is already 1 whole.'], [['Ja, die sirkel kan net groter word.', 'Yes, the circle can just grow bigger.'], ['Ja, as die ⅛ baie klein geteken word.', 'Yes, if the ⅛ is drawn very small.'], ['Nee, want ⅛ is nie ’n breuk nie.', 'No, because ⅛ is not a fraction.']], ['Dit tel op tot 1⅛, meer as ’n geheel.', 'It adds up to 1⅛, more than a whole.']),
    k(4, ['In ’n sirkeldiagram van 360 leerders is ⅙ met die bus. Hoeveel?', 'In a pie chart of 360 learners, ⅙ come by bus. How many?'], '60', ['6', '36', '120'], ['360 ÷ 6 = 60.', '360 ÷ 6 = 60.']),
    k(4, ['Skool A: 200 leerders, ½ stap. Skool B: 600 leerders, ¼ stap. By watter skool stap meer leerders?', 'School A: 200 learners, ½ walk. School B: 600 learners, ¼ walk. At which school do more learners walk?'], ['Skool B: 150 teenoor 100', 'School B: 150 versus 100'], [['Skool A, want ½ is meer as ¼', 'School A, because ½ is more than ¼'], ['Albei dieselfde', 'Both the same'], ['Skool A: 150 teenoor 100', 'School A: 150 versus 100']], ['A: ½ van 200 = 100. B: ¼ van 600 = 150.', 'A: ½ of 200 = 100. B: ¼ of 600 = 150.']),
    k(4, ['40% van 250 leerders kies swem. Hoeveel leerders?', '40% of 250 learners choose swimming. How many learners?'], '100', ['40', '10', '210'], ['10% is 25, dus 40% is 4 × 25 = 100.', '10% is 25, so 40% is 4 × 25 = 100.']),
    k(4, ['Die fiets-sektor is 20% en dit is 30 leerders. Hoeveel leerders is daar altesaam?', 'The bicycle sector is 20% and it is 30 learners. How many learners are there altogether?'], '150', ['50', '600', '100'], ['20% is ⅕. As ⅕ 30 is, is die geheel 5 × 30 = 150.', '20% is ⅕. If ⅕ is 30, the whole is 5 × 30 = 150.']),
    k(5, ['’n Sirkeldiagram van 80 leerders: krieket ¼, rugby ⅜, die res sokker. Hoeveel speel sokker?', 'A pie chart of 80 learners: cricket ¼, rugby ⅜, the rest football. How many play football?'], '30', ['20', '10', '40'], ['¼ + ⅜ = 2/8 + 3/8 = 5/8; die res is 3/8. 3/8 × 80 = 30.', '¼ + ⅜ = 2/8 + 3/8 = 5/8; the rest is 3/8. 3/8 × 80 = 30.']),
    k(5, ['60 leerders: sokker 40%, netbal 35%, die res swem. Hoeveel swem?', '60 learners: football 40%, netball 35%, the rest swim. How many swim?'], '15', ['25', '5', '9'], ['100 − 40 − 35 = 25%. 25% van 60 = 15.', '100 − 40 − 35 = 25%. 25% of 60 = 15.']),
    k(5, ['240 leerders: ¼ kom met die bus, ⅙ met ’n motor, die res stap. Hoeveel stap?', '240 learners: ¼ come by bus, ⅙ by car, the rest walk. How many walk?'], '140', ['100', '60', '40'], ['Bus 60, motor 40: saam 100. 240 − 100 = 140.', 'Bus 60, car 40: together 100. 240 − 100 = 140.']),
  ],
};

// ---------- Unit 29: probability ----------
const spinSvg = (() => {
  const sec = (a0: number, a1: number, f: string) => {
    const [x0, y0] = at(200, 150, 105, a0);
    const [x1, y1] = at(200, 150, 105, a1);
    return `<path d="M200,150 L${x0.toFixed(1)},${y0.toFixed(1)} A105,105 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${f}" ${S} stroke-linejoin="round"/>`;
  };
  const [ax, ay] = at(200, 150, 85, 150);
  return sec(0, 90, '#f4a6a6') + sec(90, 180, '#9fd0f2') + sec(180, 270, '#a8dc94') + sec(270, 360, '#a8dc94') + line(200, 150, ax, ay, 5) + circ(200, 150, 9, '#ffffff');
})();

const U29: Unit = {
  id: 'maths-probability',
  title: B('Waarskynlikheid: uitkomste en gereeldheid', 'Probability: outcomes and frequency'),
  blurb: B('Kan jy ’n 7 gooi met ’n gewone dobbelsteen?', 'Can you roll a 7 with an ordinary die?'),
  pic: 'game-die',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Mathematics', topic: 'Probability' }, { grade: 5, term: 4, subject: 'Mathematics', topic: 'Probability' }, { grade: 6, term: 4, subject: 'Mathematics', topic: 'Probability' }],
  pages: [
    pg(
      ['Moontlike uitkomste', 'Possible outcomes'],
      [
        'Wanneer jy ’n muntstuk gooi, is die uitkomste kop of stert. ’n Dobbelsteen het ses uitkomste: 1, 2, 3, 4, 5 of 6.\n\nGooi jy twee muntstukke, is daar vier uitkomste: KK (twee koppe), KS, SK en SS. Skryf hulle altyd in ’n lys, sodat jy niks vergeet nie.\n\nKS en SK is verskillend: die eerste muntstuk was in een geval kop en in die ander stert.',
        'When you toss a coin, the outcomes are heads or tails. A die has six outcomes: 1, 2, 3, 4, 5 or 6.\n\nIf you toss two coins, there are four outcomes: HH (two heads), HT, TH and TT. Always write them in a list so that you forget none.\n\nHT and TH are different: the first coin was heads in one case and tails in the other.',
      ],
      { pic: 'game-die' },
    ),
    pg(
      ['Onmoontlik tot seker', 'Impossible to certain'],
      [
        'Ons beskryf ’n gebeurtenis met woorde: onmoontlik, onwaarskynlik, waarskynlik, seker.\n\nOnmoontlik: ’n 7 gooi met ’n gewone dobbelsteen. Seker: ’n getal kleiner as 7 gooi. Waarskynlik: ’n sak met 7 rooi en 1 blou albaster, en jy trek ’n rooi een. Onwaarskynlik: jy trek die blou een.\n\nOnwaarskynlik is nie dieselfde as onmoontlik nie: dit kan nog gebeur.',
        'We describe an event with words: impossible, unlikely, likely, certain.\n\nImpossible: rolling a 7 with an ordinary die. Certain: rolling a number smaller than 7. Likely: a bag with 7 red and 1 blue marble, and you pick a red one. Unlikely: you pick the blue one.\n\nUnlikely is not the same as impossible: it can still happen.',
      ],
      { pic: 'thinking-face' },
    ),
    pg(
      ['Regverdige draaiwyser', 'A fair spinner'],
      [
        'Hierdie draaiwyser het vier gelyke dele: rooi, blou en twee groen. Omdat die dele ewe groot is, is elke deel ewe waarskynlik.\n\nGroen kan wen op twee van die vier dele, dus is groen die waarskynlikste kleur. Rooi en blou het elk net een deel: hulle is ewe waarskynlik.\n\nOm regverdig te wees moet die dele ewe groot wees.',
        'This spinner has four equal parts: red, blue and two green. Because the parts are equally big, each part is equally likely.\n\nGreen can win on two of the four parts, so green is the most likely colour. Red and blue have only one part each: they are equally likely.\n\nTo be fair, the parts must be equal in size.',
      ],
      {
        diagram: {
          svg: spinSvg,
          parts: [
            part('red', 255, 95, ['Rooi: 1 van 4 dele', 'Red: 1 of 4 parts'], ['Een van die vier gelyke dele.', 'One of the four equal parts.']),
            part('blue', 255, 205, ['Blou: 1 van 4 dele', 'Blue: 1 of 4 parts'], ['Ook een van die vier dele: ewe waarskynlik as rooi.', 'Also one of the four parts: as likely as red.']),
            part('green1', 145, 205, ['Groen: 2 van 4 dele', 'Green: 2 of 4 parts'], ['Twee dele is groen: dit is die waarskynlikste kleur.', 'Two parts are green: it is the most likely colour.']),
            part('green2', 145, 95, ['Groen (tweede deel)', 'Green (second part)'], ['Die ander groen deel, langs die eerste.', 'The other green part, next to the first.']),
            part('arrow', 200, 150, ['Wyser', 'Arrow'], ['Die wyser draai en stop op een van die dele.', 'The arrow spins and stops on one of the parts.']),
          ],
        },
      },
    ),
    pg(
      ['Frekwensie en telstreepies', 'Frequency and tally marks'],
      [
        'Die frekwensie is hoeveel keer iets gebeur het. Ons teken die resultate met telstreepies en maak ’n tabel.\n\nJy gooi ’n dobbelsteen 20 keer: 1 het 3 keer gekom, 2 het 4 keer, 3 het 2 keer, 4 het 5 keer, 5 het 2 keer en 6 het 4 keer. Die hoogste frekwensie is 4 (5 keer).\n\nKontroleer die totaal: 3 + 4 + 2 + 5 + 2 + 4 = 20 gooie.',
        'The frequency is how many times something happened. We record the results with tally marks and make a table.\n\nYou roll a die 20 times: 1 came 3 times, 2 came 4 times, 3 came 2 times, 4 came 5 times, 5 came 2 times and 6 came 4 times. The highest frequency is for 4 (5 times).\n\nCheck the total: 3 + 4 + 2 + 5 + 2 + 4 = 20 rolls.',
      ],
      { pic: 'clipboard' },
    ),
    pg(
      ['Resultate wissel', 'Results vary'],
      [
        'As jy 20 keer ’n muntstuk gooi, kry jy nie altyd presies 10 koppe nie. Elke keer is anders. Dis normaal.\n\nElke gooi is onafhanklik: die muntstuk onthou niks. Het jy 5 koppe agtereenvolgens, is kop of stert weer ewe waarskynlik.\n\nAs jy baie meer gooie doen (soos 500), kom die resultate gewoonlik nader aan wat ons verwag: ongeveer die helfte koppe.',
        'If you toss a coin 20 times, you do not always get exactly 10 heads. It is different every time. That is normal.\n\nEach toss is independent: the coin remembers nothing. If you had 5 heads in a row, heads or tails is again equally likely.\n\nIf you do many more tosses (like 500), the results usually come closer to what we expect: about half heads.',
      ],
      { pic: 'coin', fun: ['Mense het al duisende kere ’n muntstuk gegooi om dit te toets. Die verhouding koppe nader aan die helfte, maar ’n reeks van 5 of 6 koppe kom nog steeds soms voor.', 'People have tossed coins thousands of times to test this. The share of heads moves closer to half, but a run of 5 or 6 heads still sometimes happens.'] },
    ),
  ],
  asks: [
    k(1, ['Wat is die moontlike uitkomste as jy een muntstuk gooi?', 'What are the possible outcomes when you toss one coin?'], ['Kop of stert', 'Heads or tails'], [['Net kop', 'Only heads'], ['Kop, stert of kant', 'Heads, tails or edge'], ['1, 2, 3, 4, 5 of 6', '1, 2, 3, 4, 5 or 6']], ['’n Muntstuk het twee kante.', 'A coin has two sides.']),
    k(1, ['Hoeveel moontlike uitkomste het ’n gewone dobbelsteen?', 'How many possible outcomes does an ordinary die have?'], '6', ['1', '12', '36'], ['Die getalle 1 tot 6.', 'The numbers 1 to 6.']),
    k(1, ['’n Sak het net rooi albasters. Jy trek een. Dat dit rooi is, is …', 'A bag has only red marbles. You pick one. That it is red is …'], ['seker', 'certain'], [['onmoontlik', 'impossible'], ['onwaarskynlik', 'unlikely'], ['5 uit 10', '5 out of 10']], ['Daar is geen ander kleur nie: dit gebeur altyd.', 'There is no other colour: it always happens.']),
    k(1, ['Wat is onmoontlik met ’n gewone dobbelsteen?', 'What is impossible with an ordinary die?'], ['’n 7 gooi', 'Rolling a 7'], [['’n 6 gooi', 'Rolling a 6'], ['’n ewe getal gooi', 'Rolling an even number'], ['’n 1 gooi', 'Rolling a 1']], ['Daar is nie ’n 7 op ’n gewone dobbelsteen nie.', 'There is no 7 on an ordinary die.']),
    k(2, ['Hoeveel moontlike uitkomste is daar as twee muntstukke gegooi word?', 'How many possible outcomes are there when two coins are tossed?'], '4', ['2', '3', '6'], ['KK, KS, SK, SS.', 'HH, HT, TH, TT.']),
    k(2, ['Watter een is onmoontlik: ’n 7 gooi, ’n ewe getal gooi, of ’n getal kleiner as 7 gooi?', 'Which is impossible: rolling a 7, rolling an even number, or rolling a number less than 7?'], ['’n 7 gooi', 'Rolling a 7'], [['’n Ewe getal gooi', 'Rolling an even number'], ['’n Getal kleiner as 7 gooi', 'Rolling a number less than 7'], ['Al drie is moontlik', 'All three are possible']], ['Die dobbelsteen gaan net tot 6.', 'The die only goes up to 6.']),
    k(2, ['’n Draaiwyser het 4 gelyke dele: rooi, blou, groen, groen. Watter kleur is die waarskynlikste?', 'A spinner has 4 equal parts: red, blue, green, green. Which colour is the most likely?'], ['Groen', 'Green'], [['Rooi', 'Red'], ['Blou', 'Blue'], ['Almal ewe waarskynlik', 'All equally likely']], ['Groen het 2 van die 4 dele.', 'Green has 2 of the 4 parts.']),
    k(2, ['Wat beteken frekwensie?', 'What does frequency mean?'], ['Hoeveel keer iets gebeur het', 'How many times something happened'], [['Hoe vinnig iets gebeur', 'How fast something happens'], ['Die grootste getal in die tabel', 'The biggest number in the table'], ['Of iets regverdig is', 'Whether something is fair']], ['Frekwensie is die telling van ’n uitkoms.', 'Frequency is the count of an outcome.']),
    k(2, ['Wat is meer waarskynlik met ’n dobbelsteen: ’n 6 gooi of ’n getal kleiner as 6 gooi?', 'What is more likely with a die: rolling a 6 or rolling a number smaller than 6?'], ['’n Getal kleiner as 6', 'A number smaller than 6'], [['’n 6', 'A 6'], ['Ewe waarskynlik', 'Equally likely'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['Vyf uitkomste (1–5) teenoor een (6).', 'Five outcomes (1–5) against one (6).']),
    k(2, ['’n Sak het 7 rooi en 1 blou albaster. Hoe waarskynlik is dit om die blou een te trek?', 'A bag has 7 red and 1 blue marble. How likely is it to pick the blue one?'], ['Onwaarskynlik', 'Unlikely'], [['Onmoontlik', 'Impossible'], ['Seker', 'Certain'], ['Net so waarskynlik as rooi', 'Just as likely as red']], ['Dit kan gebeur (1 van 8) maar is onwaarskynlik.', 'It can happen (1 of 8) but is unlikely.']),
    k(3, ['In 20 gooie: 1 – 3 keer, 2 – 4 keer, 3 – 2 keer, 4 – 5 keer, 5 – 2 keer, 6 – 4 keer. Watter getal het die hoogste frekwensie?', 'In 20 rolls: 1 – 3 times, 2 – 4 times, 3 – 2 times, 4 – 5 times, 5 – 2 times, 6 – 4 times. Which number had the highest frequency?'], '4', ['2', '6', '5'], ['Die 4 het 5 keer gekom, meer as enige ander.', 'The 4 came 5 times, more than any other.']),
    k(3, ['In 20 gooie: 1 – 3 keer, 2 – 4 keer, 3 – 2 keer, 4 – 5 keer, 5 – 2 keer, 6 – 4 keer. Hoeveel keer was die gooi ’n ewe getal?', 'In 20 rolls: 1 – 3 times, 2 – 4 times, 3 – 2 times, 4 – 5 times, 5 – 2 times, 6 – 4 times. How many times was the roll an even number?'], '13', ['7', '11', '10'], ['Ewe getalle: 2, 4, 6. 4 + 5 + 4 = 13.', 'Even numbers: 2, 4, 6. 4 + 5 + 4 = 13.']),
    k(3, ['In 20 gooie: 1 – 3 keer, 2 – 4 keer, 3 – 2 keer, 4 – 5 keer, 5 – 2 keer, 6 – 4 keer. Hoeveel keer het 5 of 6 gekom?', 'In 20 rolls: 1 – 3 times, 2 – 4 times, 3 – 2 times, 4 – 5 times, 5 – 2 times, 6 – 4 times. How many times did 5 or 6 come up?'], '6', ['4', '2', '9'], ['2 + 4 = 6.', '2 + 4 = 6.']),
    k(3, ['’n Muntstuk is 50 keer gegooi en het 27 keer kop gewys. Hoeveel keer het dit stert gewys?', 'A coin was tossed 50 times and showed heads 27 times. How many times did it show tails?'], '23', ['27', '25', '77'], ['50 − 27 = 23.', '50 − 27 = 23.']),
    k(3, ['Watter gebeurtenis is seker as jy ’n gewone dobbelsteen gooi?', 'Which event is certain when you roll an ordinary die?'], ['’n Getal kleiner as 7', 'A number smaller than 7'], [['’n Ewe getal', 'An even number'], ['’n Getal groter as 3', 'A number bigger than 3'], ['’n 6', 'A 6']], ['Elke uitkoms (1 tot 6) is kleiner as 7.', 'Every outcome (1 to 6) is smaller than 7.']),
    k(3, ['By twee muntstukke: hoeveel uitkomste het presies een kop?', 'With two coins: how many outcomes have exactly one head?'], '2', ['1', '3', '4'], ['KS en SK.', 'HT and TH.']),
    k(4, ['’n Muntstuk het 5 keer agtereenvolgens kop gewys. Wat is die volgende gooi?', 'A coin has shown heads 5 times in a row. What is the next toss?'], ['Net so waarskynlik kop as stert', 'Just as likely heads as tails'], [['Stert is nou meer waarskynlik', 'Tails is now more likely'], ['Kop is weer seker', 'Heads is certain again'], ['Dit kan nie weer kop wees nie', 'It cannot be heads again']], ['Elke gooi is onafhanklik: die muntstuk onthou niks.', 'Each toss is independent: the coin remembers nothing.']),
    k(4, ['Thandi gooi ’n muntstuk 10 keer en kry 7 koppe. Wat is die beste gevolgtrekking?', 'Thandi tosses a coin 10 times and gets 7 heads. What is the best conclusion?'], ['Dit kan toevallig gebeur; sy moet meer gooie doen.', 'It can happen by chance; she should do more tosses.'], [['Die muntstuk is bewys onregverdig.', 'The coin is proven to be unfair.'], ['Dit is onmoontlik met ’n regverdige muntstuk.', 'That is impossible with a fair coin.'], ['Stert sal volgende keer 7 keer kom.', 'Tails will come 7 times next.']], ['Klein getalle gooie wissel; baie gooie wys die patroon beter.', 'Small numbers of tosses vary; many tosses show the pattern better.']),
    k(4, ['Sipho het ’n dobbelsteen 10 keer gegooi en nog geen 6 gekry nie. Hy sê: “Die 6 is nou aan die beurt.” Wat is verkeerd?', 'Sipho rolled a die 10 times and got no 6. He says: “The 6 is due now.” What is wrong?'], ['Die dobbelsteen onthou niks; ’n 6 is steeds 1 uit 6.', 'The die remembers nothing; a 6 is still 1 in 6.'], [['Niks, ’n 6 is nou seker.', 'Nothing, a 6 is now certain.'], ['Hy moes 20 keer gegooi het.', 'He should have rolled 20 times.'], ['Die dobbelsteen is gebreek.', 'The die is broken.']], ['Elke gooi is onafhanklik van die vorige.', 'Each roll is independent of the previous ones.']),
    k(4, ['’n Draaiwyser het 8 gelyke dele: 2 rooi, 3 blou en 3 geel. Watter twee kleure is ewe waarskynlik?', 'A spinner has 8 equal parts: 2 red, 3 blue and 3 yellow. Which two colours are equally likely?'], ['Blou en geel', 'Blue and yellow'], [['Rooi en blou', 'Red and blue'], ['Rooi en geel', 'Red and yellow'], ['Alle drie kleure', 'All three colours']], ['Blou en geel het elk 3 van die 8 dele.', 'Blue and yellow each have 3 of the 8 parts.']),
    k(4, ['’n Regverdige muntstuk word 100 keer gegooi. Watter getal koppe is die mees waarskynlike?', 'A fair coin is tossed 100 times. Which number of heads is most likely?'], ['Ongeveer 50', 'About 50'], [['Presies 10', 'Exactly 10'], ['Ongeveer 90', 'About 90'], ['Altyd presies 50', 'Always exactly 50']], ['Ons verwag ongeveer die helfte, maar dit wissel ’n bietjie.', 'We expect about half, but it varies a little.']),
    k(5, ['Jy gooi ’n muntstuk én ’n dobbelsteen. Hoeveel moontlike uitkomste is daar?', 'You toss a coin and roll a die. How many possible outcomes are there?'], '12', ['8', '6', '2'], ['Vir elk van die 2 muntuitkomste is daar 6 dobbelsteenuitkomste: 2 × 6 = 12.', 'For each of the 2 coin outcomes there are 6 die outcomes: 2 × 6 = 12.']),
    k(5, ['Twee muntstukke word 40 keer gegooi. Ongeveer hoeveel keer verwag jy een kop en een stert?', 'Two coins are tossed 40 times. About how many times do you expect one head and one tail?'], '20', ['10', '13', '40'], ['KS en SK is 2 van die 4 uitkomste: die helfte van 40 is 20.', 'HT and TH are 2 of the 4 outcomes: half of 40 is 20.']),
    k(5, ['’n Regverdige dobbelsteen word 600 keer gegooi. Ongeveer hoeveel sesse verwag jy?', 'A fair die is rolled 600 times. About how many sixes do you expect?'], '100', ['6', '60', '300'], ['’n 6 is een van ses uitkomste: 600 ÷ 6 = 100.', 'A 6 is one of six outcomes: 600 ÷ 6 = 100.']),
  ],
};

// ---------- Unit 30: place value to 9 digits ----------
const pvSvg = (() => {
  const g = ['#f7c6c6', '#ffe27a', '#b9dcf5'];
  const gh = ['#e89a9a', '#f0c94d', '#8fc3ea'];
  let s = '';
  for (let p = 0; p < 3; p++) {
    s += rect(17 + p * 126, 80, 114, 30, gh[p], 6);
    for (let j = 0; j < 3; j++) s += rect(17 + p * 126 + j * 38, 120, 38, 80, g[p]);
  }
  // a number in dots under the boxes: 24 713 056 (nine columns: 0 2 4 7 1 3 0 5 6)
  const digits = [0, 2, 4, 7, 1, 3, 0, 5, 6];
  digits.forEach((d, i) => {
    const x = 17 + Math.floor(i / 3) * 126 + (i % 3) * 38 + 19;
    for (let n = 0; n < d; n++) s += `<circle cx="${x}" cy="${192 - n * 9}" r="3.5" fill="#333"/>`;
  });
  return s;
})();
const colX = (i: number) => 17 + Math.floor(i / 3) * 126 + (i % 3) * 38 + 19;

const U30: Unit = {
  id: 'maths-place-value-9-digit',
  title: B('Groot getalle: plekwaarde tot 9 syfers', 'Big numbers: place value to 9 digits'),
  blurb: B('Van duisende tot honderde miljoene: hoe groot kan ’n getal word?', 'From thousands to hundreds of millions: how big can a number get?'),
  pic: 'input-numbers',
  ages: ['9-11'],
  caps: [{ grade: 5, term: 2, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }, { grade: 6, term: 4, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }],
  pages: [
    pg(
      ['Groepe van drie', 'Groups of three'],
      [
        'Groot getalle word in groepe van drie syfers van regs na links gelees. Elke groep is ’n periode: eenhede, duisende en miljoene.\n\nHet jy 24 713 056? Die miljoene-groep is 24, die duisende-groep is 713 en die eenhede-groep is 056.\n\nDie getal lees: vier-en-twintig miljoen, sewehonderd en dertien duisend en ses-en-vyftig.\n\n1 000 000 is een miljoen: ’n 1 met ses nulle.',
        'Big numbers are read in groups of three digits from right to left. Each group is a period: units, thousands and millions.\n\nTake 24 713 056. The millions group is 24, the thousands group is 713 and the units group is 056.\n\nThe number reads: twenty-four million, seven hundred and thirteen thousand and fifty-six.\n\n1 000 000 is one million: a 1 with six zeros.',
      ],
      { pic: 'input-numbers', fun: ['Suid-Afrika het ongeveer 60 miljoen mense. As elkeen een sekonde van jou tyd kry, sou dit meer as ’n jaar neem om almal te groet.', 'South Africa has about 60 million people. If each got one second of your time, it would take more than a year to greet them all.'] },
    ),
    pg(
      ['Die plekwaarde-tabel', 'The place-value table'],
      [
        'Elke kolom het ’n plekwaarde, en elke kolom is 10 keer groter as die een regs van hom.\n\nVan regs na links: eenhede, tiene, honderde; duisende, tien-duisende, honderd-duisende; miljoene, tien-miljoene, honderd-miljoene.\n\nIn 24 713 056 is die 7 in die honderd-duisende-kolom, dus is die waarde 700 000. Die 4 is in die miljoene-kolom: 4 000 000.',
        'Each column has a place value, and each column is 10 times bigger than the one to its right.\n\nFrom right to left: units, tens, hundreds; thousands, ten thousands, hundred thousands; millions, ten millions, hundred millions.\n\nIn 24 713 056 the 7 is in the hundred thousands column, so its value is 700 000. The 4 is in the millions column: 4 000 000.',
      ],
      {
        diagram: {
          svg: pvSvg,
          parts: [
            part('millions', 74, 95, ['Miljoene-groep', 'Millions group'], ['Die eerste drie kolomme: honderd-miljoene, tien-miljoene, miljoene.', 'The first three columns: hundred millions, ten millions, millions.']),
            part('thousands', 200, 95, ['Duisende-groep', 'Thousands group'], ['Die middelste drie kolomme: honderd-duisende, tien-duisende, duisende.', 'The middle three columns: hundred thousands, ten thousands, thousands.']),
            part('units', 326, 95, ['Eenhede-groep', 'Units group'], ['Die laaste drie kolomme: honderde, tiene, eenhede.', 'The last three columns: hundreds, tens, units.']),
            part('hm', colX(0), 150, ['Honderd-miljoene', 'Hundred millions'], ['Die grootste kolom: hier is die syfer 0, want 24 713 056 is “net” tien-miljoene.', 'The biggest column: the digit here is 0, because 24 713 056 is only in the ten millions.']),
            part('hth', colX(3), 150, ['Honderd-duisende: 7', 'Hundred thousands: 7'], ['Sewe stippels: 7 × 100 000 = 700 000.', 'Seven dots: 7 × 100 000 = 700 000.']),
            part('ones', colX(8), 150, ['Eenhede: 6', 'Units: 6'], ['Die laaste kolom het ses: 6 × 1 = 6.', 'The last column has six: 6 × 1 = 6.']),
          ],
        },
      },
    ),
    pg(
      ['Uitgebreide skryfwyse', 'Expanded notation'],
      [
        'Jy kan ’n getal in die waardes van sy syfers uitbreek. 24 713 056 = 20 000 000 + 4 000 000 + 700 000 + 10 000 + 3 000 + 50 + 6. (Die 0 in die honderde-kolom voeg niks by nie.)\n\nAndersom: 5 000 000 + 40 000 + 300 + 7 = 5 040 307. Die leë plekke kry nulle.\n\nDieselfde syfer kan verskillende waardes hê: in 6 000 060 is die eerste 6 ses miljoen en die tweede 6 is sestig.',
        'You can break a number into the values of its digits. 24 713 056 = 20 000 000 + 4 000 000 + 700 000 + 10 000 + 3 000 + 50 + 6. (The 0 in the hundreds column adds nothing.)\n\nThe other way: 5 000 000 + 40 000 + 300 + 7 = 5 040 307. The empty places get zeros.\n\nThe same digit can have different values: in 6 000 060 the first 6 is six million and the second 6 is sixty.',
      ],
      { pic: 'puzzle-piece' },
    ),
    pg(
      ['Vergelyk en orden', 'Comparing and ordering'],
      [
        'Om groot getalle te vergelyk, tel eers die syfers. ’n Getal met meer syfers is groter (as dit nie met 0 begin nie). 1 000 000 het 7 syfers en 999 999 het 6, dus is 1 000 000 groter.\n\nHet hulle ewe veel syfers? Vergelyk van links af, die eerste syfer wat verskil, besluit. 5 430 080 en 5 403 800: die eerste twee syfers (5 en 4) is dieselfde, dan is 3 groter as 0. Dus is 5 430 080 groter.\n\nDie kleinste 7-syfer-getal is 1 000 000.',
        'To compare big numbers, first count the digits. A number with more digits is bigger (if it does not start with 0). 1 000 000 has 7 digits and 999 999 has 6, so 1 000 000 is bigger.\n\nIf they have the same number of digits, compare from the left; the first digit that differs decides. 5 430 080 and 5 403 800: the first two digits (5 and 4) are the same, then 3 is bigger than 0. So 5 430 080 is bigger.\n\nThe smallest 7-digit number is 1 000 000.',
      ],
      { pic: 'balance-scale' },
    ),
    pg(
      ['Afrond en bou getalle', 'Rounding and building numbers'],
      [
        'Afronding maak ’n getal eenvoudiger. Kyk na die syfer regs van die plek waarna jy afrond. 5 of meer: rond op. Minder as 5: rond af.\n\n4 678 912 na die naaste 100 000: die 100 000-syfer is 6, die volgende syfer is 7, dus rond op na 4 700 000. 3 456 789 na die naaste miljoen: 3 000 000.\n\nBou: die grootste getal met 3, 0, 8, 5, 1, 9 is 985 310 en die kleinste 6-syfer-getal is 103 589 (nie met 0 begin nie).',
        'Rounding makes a number simpler. Look at the digit to the right of the place you are rounding to. 5 or more: round up. Less than 5: round down.\n\n4 678 912 to the nearest 100 000: the 100 000 digit is 6, the next digit is 7, so round up to 4 700 000. 3 456 789 to the nearest million: 3 000 000.\n\nBuilding: the largest number with 3, 0, 8, 5, 1, 9 is 985 310 and the smallest 6-digit number is 103 589 (it must not start with 0).',
      ],
      { pic: 'abacus' },
    ),
  ],
  asks: [
    k(1, ['Uit hoeveel syfers bestaan elke periode (groep) in ’n groot getal?', 'How many digits are in each period (group) of a big number?'], '3', ['2', '4', '6'], ['Ons groepeer in drie’s: eenhede, duisende, miljoene.', 'We group in threes: units, thousands, millions.']),
    k(1, ['Hoeveel nulle het een miljoen?', 'How many zeros does one million have?'], '6', ['3', '5', '9'], ['1 000 000 het ses nulle.', '1 000 000 has six zeros.']),
    k(1, ['Hoe groot is elke kolom in vergelyking met die een regs van hom?', 'How big is each column compared with the one to its right?'], ['10 keer groter', '10 times bigger'], [['2 keer groter', '2 times bigger'], ['100 keer groter', '100 times bigger'], ['Dieselfde grootte', 'The same size']], ['Plekwaarde gaan van regs na links in tiene.', 'Place value goes up in tens from right to left.']),
    k(1, ['Watter getal is 1 miljoen?', 'Which number is one million?'], '1 000 000', ['100 000', '10 000 000', '1 000'], ['Een miljoen = 1 000 × 1 000.', 'One million = 1 000 × 1 000.']),
    k(2, ['Wat is die waarde van die 7 in 24 713 056?', 'What is the value of the 7 in 24 713 056?'], '700 000', ['7 000', '70 000', '7 000 000'], ['Die 7 is in die honderd-duisende-kolom.', 'The 7 is in the hundred thousands column.']),
    k(2, ['Wat is die waarde van die 4 in 24 713 056?', 'What is the value of the 4 in 24 713 056?'], '4 000 000', ['400 000', '40 000 000', '4 000'], ['Die 4 is in die miljoene-kolom.', 'The 4 is in the millions column.']),
    k(2, ['Watter een is groter: 1 000 000 of 999 999?', 'Which is bigger: 1 000 000 or 999 999?'], '1 000 000', [['999 999', '999 999'], ['Hulle is ewe groot', 'They are the same size'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['1 000 000 is net 1 meer as 999 999.', '1 000 000 is just 1 more than 999 999.']),
    k(2, ['Wat is 10 keer 35 000?', 'What is 10 times 35 000?'], '350 000', ['35 010', '3 500 000', '45 000'], ['Elke syfer skuif een plek na links: 350 000.', 'Each digit moves one place to the left: 350 000.']),
    k(2, ['Skryf 5 000 000 + 40 000 + 300 + 7 as een getal.', 'Write 5 000 000 + 40 000 + 300 + 7 as one number.'], '5 040 307', ['5 400 307', '5 040 037', '540 307'], ['Elke deel kry sy eie plek; die leë plekke is nulle.', 'Each part gets its own place; the empty places are zeros.']),
    k(2, ['Skryf 3 205 in uitgebreide vorm.', 'Write 3 205 in expanded form.'], '3 000 + 200 + 5', ['3 000 + 20 + 5', '300 + 20 + 5', '3 000 + 200 + 50'], ['Die 2 is in die honderde-kolom (200) en die 5 in die eenhede.', 'The 2 is in the hundreds column (200) and the 5 in the units.']),
    k(3, ['Rond 4 678 912 af na die naaste 100 000.', 'Round 4 678 912 to the nearest 100 000.'], '4 700 000', ['4 600 000', '4 680 000', '5 000 000'], ['Die syfer regs van die 6 is 7, dus rond op na 4 700 000.', 'The digit to the right of the 6 is 7, so round up to 4 700 000.']),
    k(3, ['Rond 2 349 af na die naaste 100.', 'Round 2 349 to the nearest 100.'], '2 300', ['2 400', '2 350', '2 000'], ['Die syfer regs van die 3 is 4: rond af.', 'The digit to the right of the 3 is 4: round down.']),
    k(3, ['Rond 3 456 789 af na die naaste miljoen.', 'Round 3 456 789 to the nearest million.'], '3 000 000', ['4 000 000', '3 500 000', '3 400 000'], ['Die syfer regs van die 3 is 4: rond af.', 'The digit to the right of the 3 is 4: round down.']),
    k(3, ['Wat is die grootste 6-syfer-getal met 3, 0, 8, 5, 1 en 9 (elk een keer)?', 'What is the largest 6-digit number using 3, 0, 8, 5, 1 and 9 (each once)?'], '985 310', ['013 589', '985 301', '983 510'], ['Plaas die syfers van groot na klein: 9, 8, 5, 3, 1, 0.', 'Place the digits from big to small: 9, 8, 5, 3, 1, 0.']),
    k(3, ['Wat is die kleinste 6-syfer-getal met 3, 0, 8, 5, 1 en 9 (elk een keer)?', 'What is the smallest 6-digit number using 3, 0, 8, 5, 1 and 9 (each once)?'], '103 589', ['013 589', '103 598', '130 589'], ['Klein na groot, maar nie met 0 begin nie: 1, 0, 3, 5, 8, 9.', 'Small to big, but not starting with 0: 1, 0, 3, 5, 8, 9.']),
    k(3, ['Watter getal is groter: 5 403 800 of 5 430 080?', 'Which number is bigger: 5 403 800 or 5 430 080?'], '5 430 080', [['5 403 800', '5 403 800'], ['Hulle is ewe groot', 'They are the same size'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['Eerste verskil: 3 teenoor 0, reg ná die 4. Die 3 is groter.', 'First difference: 3 against 0 right after the 4. The 3 is bigger.']),
    k(4, ['’n Dorp het 1 250 000 inwoners. Rond af na die naaste 100 000.', 'A town has 1 250 000 residents. Round to the nearest 100 000.'], '1 300 000', ['1 200 000', '1 250 000', '1 000 000'], ['Die syfer regs van die 2 is 5: rond op.', 'The digit to the right of the 2 is 5: round up.']),
    k(4, ['Watter getal is 10 keer so groot as 450 000?', 'Which number is 10 times as big as 450 000?'], '4 500 000', ['45 000', '45 000 000', '4 050 000'], ['Skuif elke syfer een plek na links: 4 500 000.', 'Move each digit one place left: 4 500 000.']),
    k(4, ['Wat is die kleinste 7-syfer-getal?', 'What is the smallest 7-digit number?'], '1 000 000', ['999 999', '0 000 000', '1 000 001'], ['Dit is een miljoen: ’n 1 met ses nulle.', 'It is one million: a 1 with six zeros.']),
    k(4, ['Hoeveel keer groter is die 5 in 5 000 as die 5 in 50?', 'How many times bigger is the 5 in 5 000 than the 5 in 50?'], '100', ['10', '1 000', '50'], ['5 000 ÷ 50 = 100.', '5 000 ÷ 50 = 100.']),
    k(4, ['In 6 000 060 het die twee sesse nie dieselfde waarde nie. Wat is hulle waardes?', 'In 6 000 060 the two sixes do not have the same value. What are their values?'], ['6 000 000 en 60', '6 000 000 and 60'], [['600 000 en 6', '600 000 and 6'], ['6 000 000 en 6', '6 000 000 and 6'], ['60 000 en 60', '60 000 and 60']], ['Die eerste 6 is in die miljoene-kolom, die tweede in die tiene-kolom.', 'The first 6 is in the millions column, the second in the tens column.']),
    k(5, ['Ek is ’n 7-syfer-getal. My miljoene-syfer is 3, my tien-duisende-syfer is 8 en al my ander syfers is 0. Watter getal is ek?', 'I am a 7-digit number. My millions digit is 3, my ten-thousands digit is 8 and all my other digits are 0. Which number am I?'], '3 080 000', ['3 800 000', '3 008 000', '30 800 000'], ['Plekke: 3 (miljoen), 0 (100 000), 8 (10 000), dan nulle: 3 080 000.', 'Places: 3 (million), 0 (100 000), 8 (10 000), then zeros: 3 080 000.']),
    k(5, ['Hoeveel honderd-duisende is daar in 4 700 000?', 'How many hundred thousands are there in 4 700 000?'], '47', ['4,7', '470', '4 700'], ['4 700 000 ÷ 100 000 = 47.', '4 700 000 ÷ 100 000 = 47.']),
    k(5, ['Watter getal is 10 000 meer as 1 999 999?', 'Which number is 10 000 more than 1 999 999?'], '2 009 999', ['2 099 999', '2 000 009', '2 010 000'], ['1 999 999 + 1 = 2 000 000; nog 9 999 meer: 2 009 999.', '1 999 999 + 1 = 2 000 000; another 9 999: 2 009 999.']),
  ],
};

export const UNITS_MATHS3: Unit[] = [U21, U22, U23, U24, U25, U26, U27, U28, U29, U30];
