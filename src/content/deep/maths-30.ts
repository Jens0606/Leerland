// Deep course "maths", units 51–55 (coverage gap-fill, round 1): mental multiplying and dividing, estimating and the
// calculator, solving number sentences, problem-solving strategies, money matters.
// Decimal comma in both languages (3,5), numbers with a gap (1 250), rand as R12,50. The numeric answers are computed
// from their expressions (see mathkit.ts) and checked by tests/deep-maths30.test.ts.
import { B, type Unit } from './kit';
import { at, c, circ, COL, k, line, path, pg, part, poly, rect } from './mathkit';

const cap = (grade: number, term: 1 | 2 | 3 | 4 | undefined, topic: string) => ({ grade, ...(term ? { term } : {}), subject: 'Mathematics', topic });

// ───────────────────────── 51: mental maths: multiplying and dividing ─────────────────────────
const AREA_SAME = (() => {
  let s = rect(10, 190, 160, 40, COL.blue) + rect(206, 150, 80, 80, COL.grn) + rect(322, 70, 40, 160, COL.yel);
  const arrow = (x: number, y: number) => poly([[x, y - 7], [x + 14, y - 7], [x + 14, y - 14], [x + 30, y], [x + 14, y + 14], [x + 14, y + 7], [x, y + 7]], COL.org);
  s += arrow(173, 210) + arrow(289, 190);
  s += line(10, 246, 170, 246, 1.5) + line(206, 246, 286, 246, 1.5) + line(322, 246, 362, 246, 1.5);
  return s;
})();
const AREA_MODEL = (() => {
  let s = rect(60, 70, 160, 140, COL.blue) + rect(220, 70, 128, 140, COL.yel);
  for (let i = 1; i < 7; i++) s += line(60, 70 + i * 20, 348, 70 + i * 20, 1, '#999');
  s += line(220, 70, 220, 210, 3);
  return s;
})();

const u51: Unit = {
  id: 'maths-mental-multiply-divide',
  title: B('Hoofrekene: maal en deel', 'Mental maths: multiplying and dividing'),
  blurb: B('Maal en deel in jou kop met slim truuks.', 'Multiply and divide in your head with clever tricks.'),
  pic: 'brain',
  ages: ['9-11'],
  caps: [cap(4, 1, 'Mental Mathematics'), cap(5, 1, 'Mental Mathematics'), cap(6, 1, 'Mental Mathematics'), cap(6, 2, 'Whole numbers: multiplication')],
  pages: [
    pg(
      ['Tiene, honderde en duisende', 'Tens, hundreds and thousands'],
      [
        'Om met 40 te vermenigvuldig, vermenigvuldig jy met 4 en sit een nul agter: 6 × 40 = 6 × 4 × 10 = 240.\n\nMet 300? Gebruik 3 en sit twee nulle agter: 60 × 300 = (6 × 3) × 1 000 = 18 000. Tel al die nulle in albei getalle!\n\nDeling werk andersom: 3 600 ÷ 60 = 360 ÷ 6 = 60 (haal ŉ nul van albei weg). En 4 500 ÷ 100 = 45.',
        'To multiply by 40, multiply by 4 and put one zero behind it: 6 × 40 = 6 × 4 × 10 = 240.\n\nBy 300? Use 3 and put two zeros behind it: 60 × 300 = (6 × 3) × 1 000 = 18 000. Count all the zeros in both numbers!\n\nDividing works the other way: 3 600 ÷ 60 = 360 ÷ 6 = 60 (take one zero off both numbers). And 4 500 ÷ 100 = 45.',
      ],
      { pic: 'keycap-10', fun: ['Dieselfde truuk help met geld: 40 note van R50 is 4 × R500 = R2 000.', 'The same trick helps with money: 40 notes of R50 is 4 × R500 = R2 000.'] },
    ),
    pg(
      ['Halveer en verdubbel', 'Halve and double'],
      [
        'Jy kan een getal halveer en die ander verdubbel: die antwoord bly dieselfde! 16 × 25 = 8 × 50 = 4 × 100 = 400.\n\nDie oppervlakte van die reghoek verander nie, net die vorm.\n\nOm deur 4 te deel, halveer twee keer: 148 ÷ 4 = 74 ÷ 2 = 37. Om deur 5 te deel, verdubbel eers en deel dan deur 10: 135 ÷ 5 = 270 ÷ 10 = 27.',
        'You can halve one number and double the other: the answer stays the same! 16 × 25 = 8 × 50 = 4 × 100 = 400.\n\nThe area of the rectangle does not change, only its shape.\n\nTo divide by 4, halve twice: 148 ÷ 4 = 74 ÷ 2 = 37. To divide by 5, double first and then divide by 10: 135 ÷ 5 = 270 ÷ 10 = 27.',
      ],
      {
        diagram: {
          svg: AREA_SAME,
          parts: [
            part('r1', 90, 210, ['Begin: 16 × 25', 'Start: 16 × 25'], ['ŉ Breë, lae reghoek. Oppervlakte 400 eenhede.', 'A wide, low rectangle. Area 400 units.']),
            part('a1', 188, 195, ['Halveer en verdubbel', 'Halve and double'], ['16 word 8 (halveer) en 25 word 50 (verdubbel).', '16 becomes 8 (halve) and 25 becomes 50 (double).']),
            part('r2', 246, 190, ['8 × 50', '8 × 50'], ['Dieselfde oppervlakte, ander vorm: nog steeds 400.', 'The same area in a different shape: still 400.']),
            part('a2', 304, 175, ['Weer eens', 'Again'], ['8 word 4 en 50 word 100.', '8 becomes 4 and 50 becomes 100.']),
            part('r3', 342, 150, ['4 × 100', '4 × 100'], ['Nou is dit maklik: 4 × 100 = 400.', 'Now it is easy: 4 × 100 = 400.']),
          ],
        },
      },
    ),
    pg(
      ['Breek op en vergoed', 'Break up and compensate'],
      [
        'Breek een getal in maklike dele (die verspreidingswet): 7 × 18 = 7 × 10 + 7 × 8 = 70 + 56 = 126.\n\nOf rond af en vergoed: 18 is 2 minder as 20, dus 7 × 18 = 7 × 20 − 7 × 2 = 140 − 14 = 126.\n\n9 × 46 = 10 × 46 − 46 = 414. En 99 × 6 = 100 × 6 − 6 = 594. Onthou: as jy te veel groepe geneem het, trek jy af.',
        'Break one number into easy parts (the distributive property): 7 × 18 = 7 × 10 + 7 × 8 = 70 + 56 = 126.\n\nOr round and compensate: 18 is 2 less than 20, so 7 × 18 = 7 × 20 − 7 × 2 = 140 − 14 = 126.\n\n9 × 46 = 10 × 46 − 46 = 414. And 99 × 6 = 100 × 6 − 6 = 594. Remember: if you took too many groups, you subtract.',
      ],
      {
        diagram: {
          svg: AREA_MODEL,
          parts: [
            part('h', 45, 140, ['Hoogte: 7', 'Height: 7'], ['Sewe rye. Dit is die getal wat ons met 18 vermenigvuldig.', 'Seven rows. This is the number we multiply by 18.']),
            part('w10', 140, 60, ['Breedte: 10', 'Width: 10'], ['18 word in 10 + 8 opgebreek.', '18 is split into 10 + 8.']),
            part('w8', 284, 60, ['Breedte: 8', 'Width: 8'], ['Die ander stuk van die 18.', 'The other piece of the 18.']),
            part('a', 140, 140, ['7 × 10 = 70', '7 × 10 = 70'], ['Die linker reghoek: sewe rye van 10.', 'The left rectangle: seven rows of 10.']),
            part('b', 284, 140, ['7 × 8 = 56', '7 × 8 = 56'], ['Die regter reghoek: sewe rye van 8.', 'The right rectangle: seven rows of 8.']),
            part('t', 204, 232, ['Saam: 126', 'Together: 126'], ['70 + 56 = 126, dus 7 × 18 = 126.', '70 + 56 = 126, so 7 × 18 = 126.']),
          ],
        },
      },
    ),
    pg(
      ['Gebruik maal om te deel', 'Use multiplying to divide'],
      [
        'Deling is die omgekeerde van vermenigvuldiging. Om 84 ÷ 7 te doen, vra: watter getal maal 7 gee 84? Dit is 12, want 12 × 7 = 84.\n\nGroot getalle? Breek dit in dele wat maklik deel: 96 ÷ 4 = 80 ÷ 4 + 16 ÷ 4 = 20 + 4 = 24.\n\nKontroleer altyd: 24 × 4 = 96. As jy by die deeltal uitkom, is jou antwoord reg.',
        'Division is the opposite of multiplication. To do 84 ÷ 7, ask: which number times 7 gives 84? It is 12, because 12 × 7 = 84.\n\nBig numbers? Break them into parts that divide easily: 96 ÷ 4 = 80 ÷ 4 + 16 ÷ 4 = 20 + 4 = 24.\n\nAlways check: 24 × 4 = 96. If you get back to the number you started with, your answer is right.',
      ],
      { pic: 'counterclockwise-arrows-button' },
    ),
  ],
  asks: [
    c(1, ['Bereken 6 × 40.', 'Work out 6 × 40.'], '6 × 40', '#', ['=A÷10', '=A×10', '#46'], ['6 × 4 = 24, en een nul agter: 240.', '6 × 4 = 24, and one zero behind it: 240.']),
    c(1, ['As 3 × 7 = 21, wat is 30 × 70?', 'If 3 × 7 = 21, what is 30 × 70?'], '30 × 70', '#', ['=A÷10', '=A×10', '#21'], ['Daar is twee nulle in 30 en 70: 21 en twee nulle gee 2 100.', 'There are two zeros in 30 and 70: 21 with two zeros is 2 100.']),
    c(1, ['Bereken 4 500 ÷ 100.', 'Work out 4 500 ÷ 100.'], '4 500 ÷ 100', '#', ['=A×10', '#4,5', '#405'], ['Deel deur 100: skuif die syfers twee plekke regs. 4 500 word 45.', 'Divide by 100: move the digits two places to the right. 4 500 becomes 45.']),
    c(1, ['Halveer 148.', 'Halve 148.'], '148 ÷ 2', '#', ['=A+10', '#76', '=A÷2'], ['Half van 140 is 70 en half van 8 is 4: 74.', 'Half of 140 is 70 and half of 8 is 4: 74.']),
    c(2, ['Bereken 60 × 300.', 'Work out 60 × 300.'], '60 × 300', '#', ['=A÷10', '=A×10', '#360'], ['6 × 3 = 18 en drie nulle: 18 000.', '6 × 3 = 18 and three zeros: 18 000.']),
    c(2, ['Halveer 16 en verdubbel 25. Wat is 16 × 25?', 'Halve 16 and double 25. What is 16 × 25?'], '16 × 25', '#', ['=A÷10', '=A×10', '#41'], ['16 × 25 = 8 × 50 = 4 × 100 = 400.', '16 × 25 = 8 × 50 = 4 × 100 = 400.']),
    c(2, ['Bereken 3 600 ÷ 60.', 'Work out 3 600 ÷ 60.'], '3 600 ÷ 60', '#', ['=A×10', '=A÷10', '=3 600 − 60'], ['Haal ŉ nul van albei weg: 360 ÷ 6 = 60.', 'Take one zero off both: 360 ÷ 6 = 60.']),
    c(2, ['Bereken 9 × 46 deur 10 × 46 − 46 te doen.', 'Work out 9 × 46 by doing 10 × 46 − 46.'], '9 × 46', '#', ['=10 × 46 + 46', '=8 × 46', '=A+10'], ['460 − 46 = 414. Jy het een groep te veel geneem, dus trek jy een af.', '460 − 46 = 414. You took one group too many, so you subtract one.']),
    c(2, ['Deel 148 deur 4 deur twee keer te halveer.', 'Divide 148 by 4 by halving twice.'], '148 ÷ 4', '#', ['=A×2', '=A−1', '=A+1'], ['148 ÷ 2 = 74 en 74 ÷ 2 = 37.', '148 ÷ 2 = 74 and 74 ÷ 2 = 37.']),
    c(2, ['Bereken 135 ÷ 5: verdubbel eers 135 en deel dan deur 10.', 'Work out 135 ÷ 5: double 135 first and then divide by 10.'], '135 ÷ 5', '#', ['=A×10', '#2,7', '=A−2'], ['135 × 2 = 270 en 270 ÷ 10 = 27. Kontroleer: 27 × 5 = 135.', '135 × 2 = 270 and 270 ÷ 10 = 27. Check: 27 × 5 = 135.']),
    c(3, ['Bereken 12 × 15 deur 10 × 15 + 2 × 15 te doen.', 'Work out 12 × 15 by doing 10 × 15 + 2 × 15.'], '12 × 15', '#', ['=A−30', '=A+30', '#27'], ['150 + 30 = 180.', '150 + 30 = 180.']),
    c(3, ['Bereken 99 × 6 slim.', 'Work out 99 × 6 cleverly.'], '99 × 6', '#', ['=100 × 6 + 6', '=A+10', '=A−6'], ['99 is een minder as 100: 600 − 6 = 594.', '99 is one less than 100: 600 − 6 = 594.']),
    c(3, ['Bereken 7 200 ÷ 90.', 'Work out 7 200 ÷ 90.'], '7 200 ÷ 90', '#', ['=A×10', '=A÷10', '=7 200 − 90'], ['Haal ŉ nul weg: 720 ÷ 9 = 80.', 'Take a zero off: 720 ÷ 9 = 80.']),
    c(3, ['Bereken 25 × 36 deur te dink: 100 × 36 ÷ 4.', 'Work out 25 × 36 by thinking: 100 × 36 ÷ 4.'], '25 × 36', '#', ['=A×10', '=A÷10', '=25 + 36'], ['100 × 36 = 3 600 en 3 600 ÷ 4 = 900.', '100 × 36 = 3 600 and 3 600 ÷ 4 = 900.']),
    k(3, ['Watter manier is slim om 5 × 48 uit te werk?', 'Which way is clever for working out 5 × 48?'], ['Werk 10 × 48 = 480 uit en halveer dit.', 'Work out 10 × 48 = 480 and halve it.'], [['Werk 5 × 40 uit en tel 8 by.', 'Work out 5 × 40 and add 8.'], ['Werk 10 × 48 uit en verdubbel dit.', 'Work out 10 × 48 and double it.'], ['Werk 50 × 48 uit en halveer dit.', 'Work out 50 × 48 and halve it.']], ['5 is die helfte van 10, dus 5 × 48 is die helfte van 10 × 48: 240.', '5 is half of 10, so 5 × 48 is half of 10 × 48: 240.']),
    c(3, ['ŉ Boks bevat 25 penne. Hoeveel penne is daar in 12 bokse?', 'A box holds 25 pens. How many pens are in 12 boxes?'], '12 × 25', '#', ['=A−50', '#37', '=A×10'], ['12 × 25 = 10 × 25 + 2 × 25 = 250 + 50 = 300.', '12 × 25 = 10 × 25 + 2 × 25 = 250 + 50 = 300.'], 'pen'),
    k(4, ['Lindi werk 7 × 18 so uit: 7 × 20 + 7 × 2 = 154. Wat het sy verkeerd gedoen?', 'Lindi works out 7 × 18 like this: 7 × 20 + 7 × 2 = 154. What did she do wrong?'], ['18 is 2 minder as 20, dus moes sy 7 × 2 aftrek: 140 − 14 = 126.', '18 is 2 less than 20, so she had to subtract 7 × 2: 140 − 14 = 126.'], [['Sy het 7 × 20 verkeerd bereken; dit is 150.', 'She worked out 7 × 20 wrongly; it is 150.'], ['Sy moes 140 deur 2 gedeel het.', 'She should have divided 140 by 2.'], ['Niks is verkeerd nie: 154 is reg.', 'Nothing is wrong: 154 is correct.']], ['As die getal kleiner as die rondgemaakte getal is, trek jy af wat jy te veel geneem het.', 'When the number is smaller than the rounded number, you subtract what you took too much.']),
    c(4, ['ŉ Onderwyser koop 25 pakkies stickers met 48 stickers in elk. Hoeveel stickers altesaam?', 'A teacher buys 25 packets of stickers with 48 stickers in each. How many stickers altogether?'], '25 × 48', '#', ['=A÷10', '=A−100', '=25 + 48'], ['25 × 4 = 100, dus 25 × 48 = 100 × 12 = 1 200.', '25 × 4 = 100, so 25 × 48 = 100 × 12 = 1 200.'], 'star'),
    c(4, ['Lemoene word 45 in ŉ boks gepak. Hoeveel bokse is nodig vir 3 600 lemoene?', 'Oranges are packed 45 to a box. How many boxes are needed for 3 600 oranges?'], '3 600 ÷ 45', '#', ['=A×10', '=A÷10', '=A−10'], ['Verdubbel albei: 7 200 ÷ 90 = 720 ÷ 9 = 80. Kontroleer: 80 × 45 = 3 600.', 'Double both: 7 200 ÷ 90 = 720 ÷ 9 = 80. Check: 80 × 45 = 3 600.'], 'tangerine'),
    k(4, ['Watter berekening gee dieselfde antwoord as 35 × 18?', 'Which calculation gives the same answer as 35 × 18?'], ['70 × 9', '70 × 9'], [['70 × 18', '70 × 18'], ['35 × 9', '35 × 9'], ['17 × 36', '17 × 36']], ['Verdubbel 35 (70) en halveer 18 (9): 70 × 9 = 630 = 35 × 18.', 'Double 35 (70) and halve 18 (9): 70 × 9 = 630 = 35 × 18.']),
    c(4, ['Ek dink aan ŉ getal en vermenigvuldig dit met 25. Die antwoord is 700. Watter getal is dit?', 'I think of a number and multiply it by 25. The answer is 700. Which number is it?'], '700 ÷ 25', '#', ['=A+25', '=A×2', '#675'], ['700 ÷ 25 = 28, want 28 × 25 = 700 (4 × 25 = 100, 7 honderde → 28).', '700 ÷ 25 = 28, because 28 × 25 = 700 (4 × 25 = 100, seven hundreds → 28).']),
    c(5, ['ŉ Bakker bak 48 brode per dag en verkoop elk vir R12. Hoeveel verdien sy in 25 dae?', 'A baker bakes 48 loaves a day and sells each for R12. How much does she earn in 25 days?'], '48 × 12 × 25', 'R#', ['=A÷10', '=48 × 25 + 12', '=A+1 000'], ['12 × 25 = 300 en 48 × 300 = 14 400. Kies die orde wat maklik is.', '12 × 25 = 300 and 48 × 300 = 14 400. Choose the order that is easy.'], 'bread'),
    c(5, ['ŉ Kwart van 2 000 is dieselfde as ŉ vyfde van watter getal? Gee die kwart van 2 000.', 'A quarter of 2 000 is the same as a fifth of which number? Give the quarter of 2 000.'], '2 000 ÷ 4', '#', ['=A−100', '=A÷2', '=A×10'], ['2 000 ÷ 4 = 500; ŉ vyfde van 2 500 is ook 500.', '2 000 ÷ 4 = 500; a fifth of 2 500 is also 500.']),
    c(5, ['ŉ Tou van 8 400 cm word in stukke van 60 cm gesny. Elke stuk word vir R5 verkoop. Hoeveel geld gee dit?', 'A rope of 8 400 cm is cut into pieces of 60 cm. Each piece is sold for R5. How much money does it bring in?'], '8 400 ÷ 60 × 5', 'R#', ['=A÷10', '=A×10', '=8 400 ÷ 60'], ['8 400 ÷ 60 = 840 ÷ 6 = 140 stukke; 140 × R5 = R700.', '8 400 ÷ 60 = 840 ÷ 6 = 140 pieces; 140 × R5 = R700.']),
  ],
};



// ───────────────────────── 52: estimating and the calculator ─────────────────────────
const CALC_SVG = (() => {
  let s = rect(110, 12, 180, 276, COL.grey, 16) + rect(125, 26, 150, 52, '#d8f0d0', 6);
  s += line(135, 48, 175, 48, 4, '#6a9a6a') + line(135, 62, 205, 62, 3, '#6a9a6a');
  const xs = [124, 166, 208, 250];
  const key = (col: number, y: number, f: string) => rect(xs[col], y, 32, 30, f, 5);
  s += key(0, 92, '#ffb3b3') + key(1, 92, '#ffd2a1');
  const ys = [128, 164, 200, 236];
  ys.forEach((y, r) =>
    xs.forEach((_, col) => {
      s += key(col, y, col === 3 ? '#ffd2a1' : r === 3 && col === 2 ? '#b9e8b9' : '#ffffff');
    }),
  );
  return s;
})();

const u52: Unit = {
  id: 'maths-estimate-calculator',
  title: B('Skat en gebruik die sakrekenaar', 'Estimate and use the calculator'),
  blurb: B('Weet jy of die sakrekenaar se antwoord sin maak?', 'Can you tell if the calculator’s answer makes sense?'),
  pic: 'abacus',
  ages: ['9-11'],
  caps: [cap(5, 1, 'Whole numbers: addition and subtraction'), cap(6, 1, 'Whole numbers: addition and subtraction'), cap(6, 2, 'Whole numbers: multiplication'), cap(6, 3, 'Whole numbers: division')],
  pages: [
    pg(
      ['Skat eers', 'Estimate first'],
      [
        'ŉ Skatting is ŉ goeie raaiskoot wat naby die regte antwoord is. Rond die getalle af en reken dan in jou kop.\n\n4 862 + 3 139 is naby 5 000 + 3 000 = 8 000.\n47 × 52 is naby 50 × 50 = 2 500.\n7 812 ÷ 4 is naby 8 000 ÷ 4 = 2 000.\n\nDie skatting vertel jou of die antwoord in tiene, honderde, duisende of tienduisende sal wees.',
        'An estimate is a good guess that is close to the right answer. Round the numbers and then calculate in your head.\n\n4 862 + 3 139 is close to 5 000 + 3 000 = 8 000.\n47 × 52 is close to 50 × 50 = 2 500.\n7 812 ÷ 4 is close to 8 000 ÷ 4 = 2 000.\n\nThe estimate tells you whether the answer will be in the tens, hundreds, thousands or ten thousands.',
      ],
      { pic: 'thinking-face' },
    ),
    pg(
      ['Ken jou sakrekenaar', 'Know your calculator'],
      [
        'Die sakrekenaar het syfersleutels, bewerkingsleutels (+ − × ÷) en ŉ = sleutel.\n\nOp die meeste sakrekenaars vee C alles uit en CE net die laaste getal wat jy ingetik het: handig as jy ŉ fout maak!\n\nDie skerm wys ŉ desimale punt (3.5), maar op papier skryf ons in Suid-Afrika ŉ komma: 3,5.',
        'The calculator has digit keys, operation keys (+ − × ÷) and an = key.\n\nOn most calculators C wipes everything and CE removes only the last number you typed: handy when you make a slip!\n\nThe screen shows a decimal point (3.5), but on paper in South Africa we write a comma: 3,5.',
      ],
      {
        diagram: {
          svg: CALC_SVG,
          parts: [
            part('screen', 200, 52, ['Skerm', 'Display'], ['Hier sien jy die getal wat jy intik en die antwoord.', 'Here you see the number you type and the answer.']),
            part('clear', 140, 107, ['C-sleutel', 'C key'], ['Vee alles uit en begin van voor.', 'Wipes everything and starts again.']),
            part('ce', 182, 107, ['CE-sleutel', 'CE key'], ['Vee net die laaste getal uit wat jy ingetik het.', 'Removes only the last number you typed.']),
            part('digit', 182, 179, ['Syfersleutels', 'Digit keys'], ['Die sleutels 0 tot 9 om getalle in te tik.', 'The keys 0 to 9 for typing numbers.']),
            part('op', 266, 179, ['Bewerkingsleutels', 'Operation keys'], ['+, −, × en ÷ (die oranje sleutels).', '+, −, × and ÷ (the orange keys).']),
            part('dot', 182, 251, ['Desimale punt', 'Decimal point'], ['Dit wys as ŉ punt op die skerm, maar ons skryf ŉ komma.', 'It shows as a point on the screen, but we write a comma.']),
            part('eq', 224, 251, ['Gelykaan-sleutel', 'Equals key'], ['Druk hier om die antwoord te kry.', 'Press here to get the answer.']),
          ],
        },
      },
    ),
    pg(
      ['Maak die antwoord sin?', 'Does the answer make sense?'],
      [
        'ŉ Sakrekenaar maak nie foute nie, maar ons tik soms verkeerd in: ŉ ekstra syfer, ŉ verkeerde sleutel, 31 in plaas van 13.\n\nSkat eers: 12 345 + 87 654 is naby 12 000 + 88 000 = 100 000, so die antwoord moet tussen 90 000 en 100 000 wees. Die sakrekenaar gee 99 999: sin!\n\nTik jy 3 456 + 2 789 en kry 62 435? Jou skatting 3 000 + 3 000 = 6 000 sê: een syfer te veel.',
        'A calculator does not make mistakes, but we sometimes type wrongly: an extra digit, a wrong key, 31 instead of 13.\n\nEstimate first: 12 345 + 87 654 is close to 12 000 + 88 000 = 100 000, so the answer must be between 90 000 and 100 000. The calculator gives 99 999: it makes sense!\n\nIf you type 3 456 + 2 789 and get 62 435, your estimate 3 000 + 3 000 = 6 000 says: one digit too many.',
      ],
      { pic: 'check-mark-button', fun: ['Sakrekenaars het nie oral dieselfde sleutels nie, maar ŉ skatting werk oral!', 'Calculators do not have the same keys everywhere, but an estimate works everywhere!'] },
    ),
    pg(
      ['Reste en volgorde', 'Remainders and order'],
      [
        '17 ÷ 5 wys 3.4 op die skerm. Die 3 is die heel deel; 0,4 van ŉ groep van 5 is 0,4 × 5 = 2. Dus 17 ÷ 5 = 3 res 2.\n\nWetenskaplike sakrekenaars volg die volgorde van bewerkings: 3 + 4 × 5 = 23. Baie eenvoudige sakrekenaars werk van links na regs en wys 35. Weet self watter reël reg is: maal kom voor plus.',
        '17 ÷ 5 shows 3.4 on the screen. The 3 is the whole part; 0,4 of a group of 5 is 0,4 × 5 = 2. So 17 ÷ 5 = 3 remainder 2.\n\nScientific calculators follow the order of operations: 3 + 4 × 5 = 23. Many very simple calculators work from left to right and show 35. You must know which rule is right: multiplying comes before adding.',
      ],
      { pic: 'abacus' },
    ),
    pg(
      ['Speel met patrone', 'Play with patterns'],
      [
        'ŉ Sakrekenaar is ook goed om patrone te ondersoek.\n\n11 × 11 = 121\n111 × 111 = 12 321\n\nKan jy die volgende voorspel? Probeer dit op die sakrekenaar om te kyk of jy reg is.\n\n15 873 × 7 = 111 111. En 142 857 × 2 = 285 714; 142 857 × 3 = 428 571: dieselfde ses syfers, net in ŉ ander volgorde!',
        'A calculator is also good for exploring patterns.\n\n11 × 11 = 121\n111 × 111 = 12 321\n\nCan you predict the next one? Try it on the calculator to see if you are right.\n\n15 873 × 7 = 111 111. And 142 857 × 2 = 285 714; 142 857 × 3 = 428 571: the same six digits, just in a different order!',
      ],
      { pic: 'sparkles' },
    ),
  ],
  asks: [
    k(1, ['Watter sleutel verwyder op die meeste sakrekenaars net die laaste getal wat jy ingetik het?', 'On most calculators, which key removes only the last number you typed?'], ['CE', 'CE'], [['=', '='], ['×', '×'], ['+', '+']], ['CE vee die laaste inskrywing uit; C vee alles uit.', 'CE clears the last entry; C clears everything.']),
    k(1, ['Die sakrekenaarskerm wys 3.5. Hoe skryf ons dit op papier in Suid-Afrika?', 'The calculator screen shows 3.5. How do we write it on paper in South Africa?'], ['3,5', '3,5'], [['3.5', '3.5'], ['35', '35'], ['3 5', '3 5']], ['In Suid-Afrika gebruik ons ŉ desimale komma.', 'In South Africa we use a decimal comma.']),
    k(1, ['Watter een is die beste skatting vir 4 862 + 3 139?', 'Which is the best estimate for 4 862 + 3 139?'], ['8 000', '8 000'], [['7 000', '7 000'], ['9 000', '9 000'], ['80 000', '80 000']], ['5 000 + 3 000 = 8 000.', '5 000 + 3 000 = 8 000.']),
    c(1, ['Rond 47 af na 50 en 52 na 50. Skat 47 × 52.', 'Round 47 to 50 and 52 to 50. Estimate 47 × 52.'], '50 × 50', '#', ['=A÷10', '=A×10', '=2 000'], ['5 × 5 = 25 en twee nulle: 2 500.', '5 × 5 = 25 and two zeros: 2 500.']),
    k(2, ['Jy tik 12 345 + 87 654 in. Tussen watter getalle sal die antwoord lê?', 'You type 12 345 + 87 654. Between which numbers will the answer lie?'], ['Tussen 90 000 en 100 000', 'Between 90 000 and 100 000'], [['Tussen 9 000 en 10 000', 'Between 9 000 and 10 000'], ['Tussen 100 000 en 110 000', 'Between 100 000 and 110 000'], ['Tussen 900 000 en 1 000 000', 'Between 900 000 and 1 000 000']], ['12 000 + 88 000 = 100 000, effens minder: die som is 99 999.', '12 000 + 88 000 = 100 000, slightly less: the sum is 99 999.']),
    c(2, ['Gebruik ŉ sakrekenaar: 4 863 × 27.', 'Use a calculator: 4 863 × 27.'], '4 863 × 27', '#', ['=A÷10', '=A×10', '=4 863 + 27'], ['Skatting: 5 000 × 30 = 150 000. Die antwoord 131 301 is naby.', 'Estimate: 5 000 × 30 = 150 000. The answer 131 301 is close.']),
    k(2, ['Die sakrekenaar wys 3.4 vir 17 ÷ 5. Wat is die antwoord as heelgetal en res?', 'The calculator shows 3.4 for 17 ÷ 5. What is the answer as a whole number and a remainder?'], ['3 res 2', '3 remainder 2'], [['3 res 4', '3 remainder 4'], ['3 res 1', '3 remainder 1'], ['4 res 3', '4 remainder 3']], ['0,4 × 5 = 2, so die res is 2. Kontroleer: 3 × 5 + 2 = 17.', '0,4 × 5 = 2, so the remainder is 2. Check: 3 × 5 + 2 = 17.']),
    k(2, ['Wat is die beste skatting vir 7 812 ÷ 4?', 'What is the best estimate for 7 812 ÷ 4?'], ['2 000', '2 000'], [['200', '200'], ['20 000', '20 000'], ['4 000', '4 000']], ['7 812 is naby 8 000 en 8 000 ÷ 4 = 2 000.', '7 812 is close to 8 000 and 8 000 ÷ 4 = 2 000.']),
    k(2, ['Sam tik 3 + 4 × 5 op ŉ wetenskaplike sakrekenaar in. Wat wys die skerm?', 'Sam types 3 + 4 × 5 on a scientific calculator. What does the screen show?'], ['23', '23'], [['35', '35'], ['12', '12'], ['60', '60']], ['Maal kom eerste: 4 × 5 = 20 en 3 + 20 = 23.', 'Multiplying comes first: 4 × 5 = 20 and 3 + 20 = 23.']),
    c(2, ['Gebruik ŉ sakrekenaar: 15 873 × 7.', 'Use a calculator: 15 873 × 7.'], '15 873 × 7', '#', ['=A+1', '=A×10', '=15 873 + 7'], ['15 873 × 7 = 111 111: ŉ mooi patroon van ses ene.', '15 873 × 7 = 111 111: a pretty pattern of six ones.']),
    k(3, ['Ayanda tik 3 456 + 2 789 in en kry 62 435. Hoe kan sy sonder om weer te reken sien dat dit verkeerd is?', 'Ayanda types 3 456 + 2 789 and gets 62 435. How can she see without calculating again that it is wrong?'], ['Haar skatting 3 000 + 3 000 = 6 000 is baie ver van 62 435; sy het waarskynlik ŉ ekstra syfer getik.', 'Her estimate 3 000 + 3 000 = 6 000 is far from 62 435; she probably typed an extra digit.'], [['Sakrekenaars maak nooit foute nie, so dit is reg.', 'Calculators never make mistakes, so it is correct.'], ['Die antwoord moes ewe gewees het.', 'The answer should have been even.'], ['Sy moes 3 456 × 2 789 bereken het.', 'She should have worked out 3 456 × 2 789.']], ['ŉ Skatting wys die grootte van die antwoord: ongeveer 6 000 (6 245 is die regte som).', 'An estimate shows the size of the answer: about 6 000 (6 245 is the right sum).']),
    c(3, ['Gebruik ŉ sakrekenaar: 95 432 − 48 765.', 'Use a calculator: 95 432 − 48 765.'], '95 432 − 48 765', '#', ['=A+1 000', '=A−100', '=95 432 + 48 765'], ['Skatting: 95 000 − 49 000 = 46 000. Die antwoord 46 667 is naby.', 'Estimate: 95 000 − 49 000 = 46 000. The answer 46 667 is close.']),
    k(3, ['Watter berekening kontroleer dat 1 872 ÷ 36 = 52?', 'Which calculation checks that 1 872 ÷ 36 = 52?'], ['52 × 36', '52 × 36'], [['52 + 36', '52 + 36'], ['1 872 − 36', '1 872 − 36'], ['1 872 × 52', '1 872 × 52']], ['Deling is die omgekeerde van maal: 52 × 36 moet 1 872 gee.', 'Division is the opposite of multiplication: 52 × 36 must give 1 872.']),
    c(3, ['Wat wys die sakrekenaar vir 450 × 4 000?', 'What does the calculator show for 450 × 4 000?'], '450 × 4 000', '#', ['=A÷10', '=A×10', '=450 + 4 000'], ['45 × 4 = 180 en vier nulle: 1 800 000.', '45 × 4 = 180 and four zeros: 1 800 000.']),
    k(3, ['Wat is die beste skatting vir 612 × 48?', 'What is the best estimate for 612 × 48?'], ['30 000', '30 000'], [['3 000', '3 000'], ['300 000', '300 000'], ['24 000', '24 000']], ['600 × 50 = 30 000.', '600 × 50 = 30 000.']),
    c(3, ['ŉ Stadion verkoop 48 756 kaartjies op Saterdag en 52 489 op Sondag. Hoeveel kaartjies altesaam?', 'A stadium sells 48 756 tickets on Saturday and 52 489 on Sunday. How many tickets altogether?'], '48 756 + 52 489', '#', ['=A−10 000', '=A+1 000', '=A÷10'], ['Skatting: 49 000 + 52 000 = 101 000. Die antwoord is 101 245.', 'Estimate: 49 000 + 52 000 = 101 000. The answer is 101 245.'], 'stadium'),
    c(4, ['ŉ Skool het 1 224 leerders. Elke klaskamer neem 36. Hoeveel klaskamers is nodig?', 'A school has 1 224 learners. Each classroom takes 36. How many classrooms are needed?'], '1 224 ÷ 36', '#', ['=A+1', '=A−1', '=A×10'], ['Skatting: 1 200 ÷ 40 = 30. Die antwoord 34 is naby. Kontroleer: 34 × 36 = 1 224.', 'Estimate: 1 200 ÷ 40 = 30. The answer 34 is close. Check: 34 × 36 = 1 224.'], 'school'),
    k(4, ['Sipho druk 6 + 3 × 2 = op ŉ eenvoudige sakrekenaar en sien 18. Zinzi doen dit op ŉ wetenskaplike een en sien 12. Wie volg die reëls van wiskunde?', 'Sipho presses 6 + 3 × 2 = on a simple calculator and sees 18. Zinzi does it on a scientific one and sees 12. Who is following the rules of maths?'], ['Zinzi, want maal kom voor plus.', 'Zinzi, because multiplying comes before adding.'], [['Sipho, want ons werk altyd van links na regs.', 'Sipho, because we always work from left to right.'], ['Albei, want sakrekenaars verskil.', 'Both, because calculators differ.'], ['Nie een nie: die antwoord is 9.', 'Neither: the answer is 9.']], ['3 × 2 = 6 en 6 + 6 = 12. Die volgorde van bewerkings is ŉ wiskunde-reël, nie ŉ sakrekenaar-reël nie.', '3 × 2 = 6 and 6 + 6 = 12. The order of operations is a rule of maths, not of the calculator.']),
    c(4, ['ŉ Winkel verkoop 2 468 pakkies beskuit elke week. Hoeveel pakkies in 52 weke?', 'A shop sells 2 468 packets of rusks every week. How many packets in 52 weeks?'], '2 468 × 52', '#', ['=A÷10', '=2 468 + 52', '=A−1 000'], ['Skatting: 2 500 × 50 = 125 000. Die antwoord is 128 336.', 'Estimate: 2 500 × 50 = 125 000. The answer is 128 336.']),
    k(4, ['Lerato skat 789 × 21 as 800 × 20 en skryf 1 600. Haar sakrekenaar wys 16 569. Wat is die gevolgtrekking?', 'Lerato estimates 789 × 21 as 800 × 20 and writes 1 600. Her calculator shows 16 569. What is the conclusion?'], ['Haar skatting het ŉ nul verloor: 800 × 20 = 16 000, so die sakrekenaar se antwoord is sinvol.', 'Her estimate lost a zero: 800 × 20 = 16 000, so the calculator answer is sensible.'], [['Die sakrekenaar is verkeerd, want 1 600 is die regte antwoord.', 'The calculator is wrong, because 1 600 is the right answer.'], ['Albei is goed: skattings hoef nie naby te wees nie.', 'Both are fine: estimates do not have to be close.'], ['Haar skatting is reg, so sy het 789 verkeerd getik.', 'Her estimate is right, so she typed 789 wrongly.']], ['8 × 2 = 16 en drie nulle gee 16 000. Gebruik jou skatting om te besluit watter getal sin maak.', '8 × 2 = 16 and three zeros give 16 000. Use your estimate to decide which number makes sense.']),
    c(4, ['Patroon: 11 × 11 = 121 en 111 × 111 = 12 321. Voorspel en bereken 1 111 × 1 111.', 'Pattern: 11 × 11 = 121 and 111 × 111 = 12 321. Predict and work out 1 111 × 1 111.'], '1 111 × 1 111', '#', ['#1 234 123', '#123 321', '=A+10'], ['Die syfers klim tot 4 en daal weer: 1 234 321. Die sakrekenaar bevestig dit.', 'The digits climb to 4 and fall again: 1 234 321. The calculator confirms it.']),
    c(5, ['142 857 × 2 = 285 714 en 142 857 × 3 = 428 571. Bereken 142 857 × 4.', '142 857 × 2 = 285 714 and 142 857 × 3 = 428 571. Work out 142 857 × 4.'], '142 857 × 4', '#', ['#571 248', '#714 285', '=A+1'], ['Dieselfde ses syfers in dieselfde kring: 571 428. (× 5 gee 714 285.)', 'The same six digits in the same cycle: 571 428. (× 5 gives 714 285.)']),
    c(5, ['ŉ Bakkery gebruik 25 kg meel per dag teen R14,80 per kg. Wat kos meel vir 28 dae?', 'A bakery uses 25 kg of flour a day at R14,80 per kg. What does flour cost for 28 days?'], '25 × 14,80 × 28', 'R#:2', ['=A÷10', '=A×10', '=25 × 14,80 + 28'], ['25 × R14,80 = R370 per dag; 28 × R370 = R10 360. Skatting: 25 × 15 × 28 is ongeveer 10 500.', '25 × R14,80 = R370 per day; 28 × R370 = R10 360. Estimate: 25 × 15 × 28 is about 10 500.'], 'sheaf-of-rice'),
    c(5, ['Skat eers (ongeveer 4 800) en bereken dan 39 × 21 × 6.', 'Estimate first (about 4 800) and then work out 39 × 21 × 6.'], '39 × 21 × 6', '#', ['=A×10', '=A÷10', '=39 + 21 + 6'], ['39 × 21 = 819 en 819 × 6 = 4 914, naby die skatting 40 × 20 × 6 = 4 800.', '39 × 21 = 819 and 819 × 6 = 4 914, close to the estimate 40 × 20 × 6 = 4 800.']),
  ],
};


// ───────────────────────── 53: solving number sentences ─────────────────────────
const TRIAL = (() => {
  let s = line(250, 40, 250, 250, 3, '#2e9b4b', 'stroke-dasharray="7 5"');
  s += rect(40, 70, 100, 36, COL.blue) + rect(40, 130, 260, 36, COL.pnk) + rect(40, 190, 210, 36, COL.grn);
  s += line(40, 250, 340, 250, 2);
  return s;
})();
const BACKWARDS = (() => {
  let s = rect(15, 90, 60, 50, COL.yel, 8) + rect(110, 90, 70, 50, COL.blue, 8) + rect(215, 90, 70, 50, COL.blue, 8) + rect(320, 90, 60, 50, COL.grn, 8);
  const fwd = (x: number) => poly([[x, 107], [x + 14, 107], [x + 14, 99], [x + 30, 115], [x + 14, 131], [x + 14, 123], [x, 123]], COL.org);
  const back = (x: number) => poly([[x + 30, 177], [x + 16, 177], [x + 16, 169], [x, 185], [x + 16, 201], [x + 16, 193], [x + 30, 193]], '#b9dcff');
  s += fwd(76) + fwd(181) + fwd(286) + back(76) + back(181) + back(286);
  s += line(45, 140, 45, 177, 1.5, '#999') + line(350, 140, 350, 177, 1.5, '#999');
  return s;
})();

const u53: Unit = {
  id: 'maths-solving-number-sentences',
  title: B('Getallesinne oplos: probeer en verbeter', 'Solving number sentences: trial and improvement'),
  blurb: B('Vind die ontbrekende getal: kyk, probeer, kontroleer.', 'Find the missing number: look, try, check.'),
  pic: 'puzzle-piece',
  ages: ['9-11'],
  caps: [cap(4, 1, 'Number sentences'), cap(4, 3, 'Number sentences'), cap(5, 1, 'Number sentences'), cap(6, 1, 'Number sentences')],
  pages: [
    pg(
      ['Skryf die storie as ŉ getallesin', 'Write the story as a number sentence'],
      [
        'ŉ Getallesin het ŉ gelykaanteken en sê dat twee kante dieselfde waarde het. As ons nie ŉ getal ken nie, teken ons ŉ blokkie ■ vir die onbekende.\n\nSipho het R50 en koop ŉ boek vir R18. Nou het hy R32 oor: 50 − 18 = 32. As ons nie weet wat die boek kos nie: 50 − ■ = 32.\n\nŉ Getallesin kan waar of vals wees: 3 × 8 = 4 × 6 is waar (albei kante is 24); “100 ÷ 4 is 50” is vals, want 100 ÷ 4 = 25.',
        'A number sentence has an equals sign and says that two sides have the same value. When we do not know a number, we draw a box ■ for the unknown.\n\nSipho has R50 and buys a book for R18. Now he has R32 left: 50 − 18 = 32. If we do not know what the book costs: 50 − ■ = 32.\n\nA number sentence can be true or false: 3 × 8 = 4 × 6 is true (both sides are 24); “100 ÷ 4 is 50” is false, because 100 ÷ 4 = 25.',
      ],
      { pic: 'balance-scale' },
    ),
    pg(
      ['Kyk en dink (inspeksie)', 'Look and think (inspection)'],
      [
        'Baie getallesinne los jy op deur te kyk en te dink: watter getal pas hier?\n\n24 + ■ = 61. Dink: wat moet ek by 24 tel om 61 te kry? 61 − 24 = 37.\n■ × 6 = 54. Dink: watter tafel van 6 gee 54? 54 ÷ 6 = 9.\n\nGebruik die omgekeerde bewerking: die teenoorgestelde van + is −, en die teenoorgestelde van × is ÷.',
        'Many number sentences you solve by looking and thinking: which number fits here?\n\n24 + ■ = 61. Think: what must I add to 24 to get 61? 61 − 24 = 37.\n■ × 6 = 54. Think: which fact of the 6 times table gives 54? 54 ÷ 6 = 9.\n\nUse the opposite operation: the opposite of + is −, and the opposite of × is ÷.',
      ],
      { pic: 'thinking-face' },
    ),
    pg(
      ['Probeer en verbeter', 'Trial and improvement'],
      [
        'Wanneer jy nie dadelik die antwoord sien nie, raai ŉ getal, toets dit en verbeter jou raaiskoot.\n\nVind twee getalle met produk 96 en verskil 4.\n• Raai 6 en 10: 6 × 10 = 60, te klein.\n• Raai 12 en 16: 12 × 16 = 192, te groot.\n• Raai 8 en 12: 8 × 12 = 96, en 12 − 8 = 4. Reg!\n\nElke raaiskoot vertel jou of jy hoër of laer moet probeer.',
        'When you cannot see the answer straight away, guess a number, test it and improve your guess.\n\nFind two numbers with product 96 and difference 4.\n• Guess 6 and 10: 6 × 10 = 60, too small.\n• Guess 12 and 16: 12 × 16 = 192, too big.\n• Guess 8 and 12: 8 × 12 = 96, and 12 − 8 = 4. Right!\n\nEvery guess tells you whether to try higher or lower.',
      ],
      {
        diagram: {
          svg: TRIAL,
          parts: [
            part('target', 250, 55, ['Die teiken', 'The target'], ['Die waarde wat ons wil bereik. Ons nader dit stap vir stap.', 'The value we want to reach. We come closer step by step.']),
            part('low', 90, 88, ['Te klein', 'Too small'], ['Hierdie raaiskoot haal nie die teiken nie: probeer groter.', 'This guess does not reach the target: try bigger.']),
            part('high', 270, 148, ['Te groot', 'Too big'], ['Hierdie raaiskoot gaan verby die teiken: probeer kleiner.', 'This guess goes past the target: try smaller.']),
            part('right', 230, 208, ['Reg!', 'Just right!'], ['Hierdie raaiskoot tref die teiken presies.', 'This guess hits the target exactly.']),
            part('check', 200, 250, ['Kontroleer', 'Check'], ['Sit die antwoord terug in die getallesin om seker te maak.', 'Put the answer back into the number sentence to be sure.']),
          ],
        },
      },
    ),
    pg(
      ['Werk terug en kontroleer', 'Work backwards and check'],
      [
        'Dink aan 3 × ■ + 4 = 31 as ŉ masjien: ■ gaan in, word met 3 vermenigvuldig, dan kom 4 by, en uit kom 31.\n\nWerk agteruit en keer elke stap om: 31 − 4 = 27 en dan 27 ÷ 3 = 9.\n\nKontroleer deur die antwoord terug te sit (substitusie): 3 × 9 + 4 = 27 + 4 = 31. Dit klop, so ■ = 9.\n\nOm eers deur 3 te deel, is verkeerd: jy moet die laaste stap eerste omkeer.',
        'Think of 3 × ■ + 4 = 31 as a machine: ■ goes in, is multiplied by 3, then 4 is added, and 31 comes out.\n\nWork backwards and reverse each step: 31 − 4 = 27 and then 27 ÷ 3 = 9.\n\nCheck by putting the answer back (substitution): 3 × 9 + 4 = 27 + 4 = 31. It matches, so ■ = 9.\n\nDividing by 3 first is wrong: you must undo the last step first.',
      ],
      {
        diagram: {
          svg: BACKWARDS,
          parts: [
            part('start', 45, 115, ['Die onbekende ■', 'The unknown ■'], ['Die getal wat ons soek.', 'The number we are looking for.']),
            part('times', 145, 115, ['× 3', '× 3'], ['Eerste stap vorentoe: maal met 3.', 'First step forwards: multiply by 3.']),
            part('plus', 250, 115, ['+ 4', '+ 4'], ['Tweede stap vorentoe: tel 4 by.', 'Second step forwards: add 4.']),
            part('end', 350, 115, ['Die resultaat: 31', 'The result: 31'], ['Wat uit die masjien kom.', 'What comes out of the machine.']),
            part('fwd', 91, 115, ['Pyle vorentoe', 'Arrows forwards'], ['Die volgorde waarin die stappe gebeur.', 'The order in which the steps happen.']),
            part('back', 91, 185, ['Pyle agtertoe', 'Arrows backwards'], ['Keer die stappe in die teenoorgestelde volgorde om: − 4, dan ÷ 3.', 'Reverse the steps in the opposite order: − 4, then ÷ 3.']),
          ],
        },
      },
    ),
    pg(
      ['Patrone in somme', 'Patterns in sums'],
      [
        'Somme met veelvoude van 10, 100 en 1 000 volg patrone:\n5 + 5 = 10\n50 + 50 = 100\n500 + 500 = 1 000\n\n6 × 4 = 24\n6 × 40 = 240\n6 × 400 = 2 400\n\nAs jy die patroon sien, kan jy die volgende getallesin voorspel sonder om te reken. Toets dit altyd met een voorbeeld!',
        'Sums with multiples of 10, 100 and 1 000 follow patterns:\n5 + 5 = 10\n50 + 50 = 100\n500 + 500 = 1 000\n\n6 × 4 = 24\n6 × 40 = 240\n6 × 400 = 2 400\n\nIf you see the pattern, you can predict the next number sentence without calculating. Always test it with one example!',
      ],
      { pic: 'sparkles' },
    ),
  ],
  asks: [
    c(1, ['24 + ■ = 61. Watter getal is ■?', '24 + ■ = 61. Which number is ■?'], '61 − 24', '#', ['=61 + 24', '=A+10', '=A−10'], ['Keer om: 61 − 24 = 37. Kontroleer: 24 + 37 = 61.', 'Reverse it: 61 − 24 = 37. Check: 24 + 37 = 61.']),
    c(1, ['■ × 6 = 54. Watter getal is ■?', '■ × 6 = 54. Which number is ■?'], '54 ÷ 6', '#', ['=54 − 6', '=54 × 6', '#8'], ['54 ÷ 6 = 9, want 9 × 6 = 54.', '54 ÷ 6 = 9, because 9 × 6 = 54.']),
    c(1, ['100 − ■ = 58. Watter getal is ■?', '100 − ■ = 58. Which number is ■?'], '100 − 58', '#', ['=100 + 58', '=A+10', '=A−10'], ['Dit wat weggeneem is = 100 − 58 = 42. Kontroleer: 100 − 42 = 58.', 'What was taken away = 100 − 58 = 42. Check: 100 − 42 = 58.']),
    k(1, ['Watter getallesin is waar?', 'Which number sentence is true?'], ['3 × 8 = 4 × 6', '3 × 8 = 4 × 6'], [['45 − 18 = 37', '45 − 18 = 37'], ['100 ÷ 4 = 50', '100 ÷ 4 = 50'], ['9 × 7 = 56', '9 × 7 = 56']], ['Albei kante is 24.', 'Both sides are 24.']),
    c(2, ['■ ÷ 8 = 7. Watter getal is ■?', '■ ÷ 8 = 7. Which number is ■?'], '7 × 8', '#', ['=A÷10', '=8 − 7', '=A+8'], ['Die omgekeerde van ÷ 8 is × 8: 7 × 8 = 56.', 'The opposite of ÷ 8 is × 8: 7 × 8 = 56.']),
    c(2, ['■ − 365 = 428. Watter getal is ■?', '■ − 365 = 428. Which number is ■?'], '428 + 365', '#', ['=428 − 365', '=A+100', '=A−10'], ['Keer om: 428 + 365 = 793. Kontroleer: 793 − 365 = 428.', 'Reverse it: 428 + 365 = 793. Check: 793 − 365 = 428.']),
    c(2, ['3 × ■ + 4 = 31. Watter getal is ■?', '3 × ■ + 4 = 31. Which number is ■?'], '(31 − 4) ÷ 3', '#', ['=31 − 4', '=A+1', '=A−1'], ['Eers − 4: 27; dan ÷ 3: 9. Kontroleer: 3 × 9 + 4 = 31.', 'First − 4: 27; then ÷ 3: 9. Check: 3 × 9 + 4 = 31.']),
    k(2, ['Zola het R50 en spandeer R18 op ŉ boek. Hy het R32 oor. Watter getallesin pas by die storie?', 'Zola has R50 and spends R18 on a book. He has R32 left. Which number sentence fits the story?'], ['50 − 18 = 32', '50 − 18 = 32'], [['50 + 18 = 68', '50 + 18 = 68'], ['18 − 50 = 32', '18 − 50 = 32'], ['50 ÷ 18 = 32', '50 ÷ 18 = 32']], ['Hy het R50 en neem R18 weg: 50 − 18 = 32.', 'He had R50 and takes away R18: 50 − 18 = 32.'], 'books'),
    k(2, ['■ × ■ = 144. Watter getal is ■?', '■ × ■ = 144. Which number is ■?'], ['12', '12'], [['72', '72'], ['14', '14'], ['11', '11']], ['Probeer: 12 × 12 = 144. (72 is die helfte van 144.)', 'Try: 12 × 12 = 144. (72 is half of 144.)']),
    c(2, ['27 + ■ = 3 × 15. Watter getal is ■?', '27 + ■ = 3 × 15. Which number is ■?'], '3 × 15 − 27', '#', ['=3 × 15 + 27', '=A+10', '=27 − 15'], ['3 × 15 = 45 en 45 − 27 = 18. Kontroleer: 27 + 18 = 45.', '3 × 15 = 45 and 45 − 27 = 18. Check: 27 + 18 = 45.']),
    c(3, ['5 × ■ − 12 = 63. Watter getal is ■?', '5 × ■ − 12 = 63. Which number is ■?'], '(63 + 12) ÷ 5', '#', ['=63 + 12', '=63 − 12', '=A−2'], ['Keer om: 63 + 12 = 75 en 75 ÷ 5 = 15. Kontroleer: 5 × 15 − 12 = 63.', 'Reverse it: 63 + 12 = 75 and 75 ÷ 5 = 15. Check: 5 × 15 − 12 = 63.']),
    k(3, ['Watter twee getalle het ŉ produk van 96 en ŉ verskil van 4?', 'Which two numbers have a product of 96 and a difference of 4?'], ['8 en 12', '8 and 12'], [['6 en 16', '6 and 16'], ['4 en 24', '4 and 24'], ['9 en 13', '9 and 13']], ['8 × 12 = 96 en 12 − 8 = 4. Die ander pare het ŉ groter verskil of ŉ ander produk.', '8 × 12 = 96 and 12 − 8 = 4. The other pairs have a bigger difference or a different product.']),
    c(3, ['Ek verdubbel ŉ getal en tel 15 by. Die antwoord is 61. Watter getal was dit?', 'I double a number and add 15. The answer is 61. Which number was it?'], '(61 − 15) ÷ 2', '#', ['=61 − 15', '=(61 + 15) ÷ 2', '=A+1'], ['Keer om: 61 − 15 = 46 en 46 ÷ 2 = 23.', 'Reverse it: 61 − 15 = 46 and 46 ÷ 2 = 23.']),
    k(3, ['Watter waarde maak 4 × ■ + 7 = 39 waar?', 'Which value makes 4 × ■ + 7 = 39 true?'], ['8', '8'], [['9', '9'], ['7', '7'], ['11', '11']], ['Toets 8: 4 × 8 + 7 = 32 + 7 = 39.', 'Test 8: 4 × 8 + 7 = 32 + 7 = 39.']),
    c(3, ['Die som van twee opeenvolgende getalle is 59. Wat is die kleinste?', 'The sum of two consecutive numbers is 59. What is the smaller one?'], '(59 − 1) ÷ 2', '#', ['=59 ÷ 2', '=A+1', '=A−1'], ['29 + 30 = 59. Die getalle verskil met 1: (59 − 1) ÷ 2 = 29.', '29 + 30 = 59. The numbers differ by 1: (59 − 1) ÷ 2 = 29.']),
    c(3, ['Thabo dink aan ŉ getal, maal dit met 8 en trek 20 af. Hy kry 76. Wat was sy getal?', 'Thabo thinks of a number, multiplies it by 8 and subtracts 20. He gets 76. What was his number?'], '(76 + 20) ÷ 8', '#', ['=76 + 20', '=A+1', '=(76 − 20) ÷ 8'], ['Keer om: 76 + 20 = 96 en 96 ÷ 8 = 12. Kontroleer: 8 × 12 − 20 = 76.', 'Reverse it: 76 + 20 = 96 and 96 ÷ 8 = 12. Check: 8 × 12 − 20 = 76.']),
    k(4, ['Pam los 3 × ■ + 4 = 31 op deur eers 31 ÷ 3 te doen. Wat is verkeerd?', 'Pam solves 3 × ■ + 4 = 31 by doing 31 ÷ 3 first. What is wrong?'], ['Sy moet eers die laaste stap omkeer: 31 − 4 = 27, en dan 27 ÷ 3 = 9.', 'She must undo the last step first: 31 − 4 = 27, and then 27 ÷ 3 = 9.'], [['Sy moet 31 met 3 vermenigvuldig.', 'She must multiply 31 by 3.'], ['Niks: om eers te deel is altyd reg.', 'Nothing: dividing first is always right.'], ['Sy moet 4 by 31 tel.', 'She must add 4 to 31.']], ['Die laaste stap in die masjien was + 4, so ons keer dit eerste om.', 'The last step in the machine was + 4, so we undo it first.']),
    c(4, ['Die som van drie opeenvolgende getalle is 27. Wat is die kleinste?', 'The sum of three consecutive numbers is 27. What is the smallest?'], '(27 − 3) ÷ 3', '#', ['=27 ÷ 3', '=A−1', '=27 − 3'], ['8 + 9 + 10 = 27. Die middelste getal is 27 ÷ 3 = 9, die kleinste een minder.', '8 + 9 + 10 = 27. The middle number is 27 ÷ 3 = 9, the smallest is one less.']),
    k(4, ['Die produk van twee getalle is 72 en hulle som is 17. Watter getal is die grootste?', 'The product of two numbers is 72 and their sum is 17. Which is the larger number?'], ['9', '9'], [['8', '8'], ['12', '12'], ['18', '18']], ['9 × 8 = 72 en 9 + 8 = 17, so die getalle is 9 en 8.', '9 × 8 = 72 and 9 + 8 = 17, so the numbers are 9 and 8.']),
    c(4, ['Penne kos R7 elk. Naledi betaal met R100 en kry R37 terug. Hoeveel penne het sy gekoop?', 'Pens cost R7 each. Naledi pays with R100 and gets R37 change. How many pens did she buy?'], '(100 − 37) ÷ 7', '#', ['=100 − 37', '=A+1', '=A−1'], ['Sy het R100 − R37 = R63 bestee; 63 ÷ 7 = 9 penne.', 'She spent R100 − R37 = R63; 63 ÷ 7 = 9 pens.'], 'pen'),
    k(4, ['Watter paar is NIE gelyk nie?', 'Which pair is NOT equal?'], ['18 ÷ 3 en 3 × 3', '18 ÷ 3 and 3 × 3'], [['2 × 9 en 20 − 2', '2 × 9 and 20 − 2'], ['8 + 7 en 5 × 3', '8 + 7 and 5 × 3'], ['36 ÷ 6 en 12 − 6', '36 ÷ 6 and 12 − 6']], ['18 ÷ 3 = 6, maar 3 × 3 = 9. Al die ander pare is 18 of 15 of 6.', '18 ÷ 3 = 6, but 3 × 3 = 9. All the other pairs are 18, 15 or 6.']),
    c(5, ['Ek dink aan ŉ getal, tel 7 by en vermenigvuldig met 3. Die antwoord is 45. Wat is my getal?', 'I think of a number, add 7 and multiply by 3. The answer is 45. What is my number?'], '45 ÷ 3 − 7', '#', ['=45 ÷ 3', '=45 − 7', '=A+1'], ['Keer om: 45 ÷ 3 = 15 en 15 − 7 = 8. Kontroleer: (8 + 7) × 3 = 45.', 'Reverse it: 45 ÷ 3 = 15 and 15 − 7 = 8. Check: (8 + 7) × 3 = 45.']),
    c(5, ['Twee getalle tel op tot 50 en die een is 14 meer as die ander. Wat is die grootste?', 'Two numbers add up to 50 and one is 14 more than the other. What is the bigger one?'], '(50 + 14) ÷ 2', '#', ['=50 ÷ 2', '=50 − 14', '=A+14'], ['32 + 18 = 50 en 32 − 18 = 14. Grootste = (50 + 14) ÷ 2 = 32.', '32 + 18 = 50 and 32 − 18 = 14. Bigger = (50 + 14) ÷ 2 = 32.']),
    k(5, ['Probeer en verbeter: watter getal ■ maak ■ × (■ + 3) = 130 waar?', 'Trial and improvement: which number ■ makes ■ × (■ + 3) = 130 true?'], ['10', '10'], [['9', '9'], ['11', '11'], ['13', '13']], ['Probeer 9: 9 × 12 = 108 (te klein). Probeer 11: 11 × 14 = 154 (te groot). Probeer 10: 10 × 13 = 130.', 'Try 9: 9 × 12 = 108 (too small). Try 11: 11 × 14 = 154 (too big). Try 10: 10 × 13 = 130.']),
  ],
};


// ───────────────────────── 54: problem-solving strategies ─────────────────────────
const BAR_MODEL = (() => {
  let s = rect(40, 70, 160, 40, COL.blue) + rect(40, 130, 160, 40, COL.blue) + rect(200, 130, 50, 40, COL.yel);
  s += line(200, 56, 200, 190, 2, '#e0453a', 'stroke-dasharray="6 4"');
  s += path('M268 70 H280 V170 H268', 'none');
  return s;
})();
const HANDSHAKES = (() => {
  const P = [0, 72, 144, 216, 288].map((a) => at(200, 150, 100, a));
  let s = '';
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) s += line(P[i][0], P[i][1], P[j][0], P[j][1], 2, '#7fb2e5');
  const cols = [COL.pnk, COL.yel, COL.grn, COL.blue, COL.pur];
  P.forEach((p, i) => (s += circ(p[0], p[1], 17, cols[i])));
  return s;
})();
const HP = [0, 72, 144, 216, 288].map((a) => at(200, 150, 100, a).map(Math.round));

const u54: Unit = {
  id: 'maths-problem-solving-strategies',
  title: B('Probleemoplossing: slim strategieë', 'Problem solving: clever strategies'),
  blurb: B('Teken, maak ŉ lys, werk agteruit: kraak die moeilike raaisels.', 'Draw, make a list, work backwards: crack the hard puzzles.'),
  pic: 'light-bulb',
  ages: ['9-11'],
  caps: [cap(4, 1, 'Whole numbers: addition and subtraction'), cap(5, 2, 'Whole numbers: multiplication'), cap(6, 4, 'Whole numbers: division'), cap(6, 3, 'Numeric patterns')],
  pages: [
    pg(
      ['Verstaan die probleem eers', 'Understand the problem first'],
      [
        'Goeie probleemoplossers volg vier stappe:\n1. Lees die probleem twee keer en onderstreep die vraag.\n2. Beplan: watter strategie pas hier (prentjie, lys, tabel, agteruit werk, probeer en verbeter)?\n3. Los dit op.\n4. Kyk terug: maak die antwoord sin? Skryf dit in ŉ sin.\n\nNie elke probleem het ŉ reël nie. Soms moet jy ŉ plan maak.',
        'Good problem solvers follow four steps:\n1. Read the problem twice and underline the question.\n2. Plan: which strategy fits (picture, list, table, working backwards, trial and improvement)?\n3. Solve it.\n4. Look back: does the answer make sense? Write it in a sentence.\n\nNot every problem has a rule. Sometimes you have to make a plan.',
      ],
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      ['Teken ŉ staafmodel', 'Draw a bar model'],
      [
        'ŉ Staafmodel wys hoe getalle by mekaar pas.\n\nAnele en Bongi het saam R84. Anele het R12 meer as Bongi. Teken Bongi se staaf en Anele se staaf wat ewe lank is plus ŉ stukkie van R12.\n\nHaal die ekstra R12 weg: R84 − R12 = R72, dit is twee ewe lang staafies. Een staaf is R72 ÷ 2 = R36. Bongi het R36 en Anele R48. Kontroleer: R36 + R48 = R84.',
        'A bar model shows how numbers fit together.\n\nAnele and Bongi have R84 together. Anele has R12 more than Bongi. Draw Bongi’s bar and Anele’s bar, which is the same length plus a piece of R12.\n\nTake away the extra R12: R84 − R12 = R72, which is two equal bars. One bar is R72 ÷ 2 = R36. Bongi has R36 and Anele R48. Check: R36 + R48 = R84.',
      ],
      {
        diagram: {
          svg: BAR_MODEL,
          parts: [
            part('b', 120, 90, ['Bongi se staaf', 'Bongi’s bar'], ['Die onbekende hoeveelheid: een ewe groot stuk.', 'The unknown amount: one equal piece.']),
            part('a', 120, 150, ['Anele se staaf', 'Anele’s bar'], ['Ewe lank as Bongi s’n...', 'Just as long as Bongi’s...']),
            part('x', 225, 150, ['...plus R12', '...plus R12'], ['Die ekstra stuk wat Anele meer het.', 'The extra piece that Anele has more.']),
            part('same', 200, 70, ['Dieselfde lengte', 'Same length'], ['Die stippellyn wys dat die twee hoofstukke ewe lank is.', 'The dotted line shows that the two main pieces are equally long.']),
            part('tot', 280, 120, ['Totaal: R84', 'Total: R84'], ['Die hakie dek albei staafies: saam R84.', 'The bracket covers both bars: together R84.']),
          ],
        },
      },
    ),
    pg(
      ['Maak ŉ lys of tabel', 'Make a list or table'],
      [
        'Vyf vriende groet mekaar met ŉ handdruk, elkeen presies een keer met elkeen van die ander. Hoeveel handdrukke?\n\nLys dit georden: die eerste persoon druk 4 hande; die tweede nog 3 nuwe (hy het die eerste reeds gedoen); die derde nog 2; die vierde nog 1. 4 + 3 + 2 + 1 = 10.\n\nŉ Georganiseerde lys of tabel voorkom dat jy iets mis of dubbel tel.',
        'Five friends greet each other with a handshake, each exactly once with each of the others. How many handshakes?\n\nList them in order: the first person shakes 4 hands; the second 3 new ones (the first one is done); the third 2; the fourth 1. 4 + 3 + 2 + 1 = 10.\n\nAn organised list or table stops you from missing something or counting twice.',
      ],
      {
        diagram: {
          svg: HANDSHAKES,
          parts: [
            part('p1', HP[0][0], HP[0][1], ['Persoon 1', 'Person 1'], ['Skud hande met al 4 ander: 4 handdrukke.', 'Shakes hands with all 4 others: 4 handshakes.']),
            part('p2', HP[1][0], HP[1][1], ['Persoon 2', 'Person 2'], ['Nog 3 nuwe handdrukke.', '3 more new handshakes.']),
            part('p3', HP[2][0], HP[2][1], ['Persoon 3', 'Person 3'], ['Nog 2 nuwe handdrukke.', '2 more new handshakes.']),
            part('p4', HP[3][0], HP[3][1], ['Persoon 4', 'Person 4'], ['Nog 1 nuwe handdruk.', '1 more new handshake.']),
            part('p5', HP[4][0], HP[4][1], ['Persoon 5', 'Person 5'], ['Al sy handdrukke is reeds getel.', 'All his handshakes are already counted.']),
          ],
        },
      },
    ),
    pg(
      ['Werk agteruit, raai en toets', 'Work backwards, guess and test'],
      [
        'Werk agteruit as jy die einde ken: Kabelo spandeer die helfte van sy geld, dan R15 op middagete en het R20 oor. Keer om: R20 + R15 = R35, en dit is die helfte; hy het met R70 begin.\n\nRaai en toets as daar min moontlikhede is. 10 diere (henne met 2 bene, bokke met 4 bene) het 28 bene. Probeer 6 henne en 4 bokke: 6 × 2 + 4 × 4 = 12 + 16 = 28. Dit werk!',
        'Work backwards when you know the end: Kabelo spends half of his money, then R15 on lunch, and has R20 left. Reverse it: R20 + R15 = R35, and that is the half; he started with R70.\n\nGuess and test when there are few possibilities. 10 animals (hens with 2 legs, goats with 4 legs) have 28 legs. Try 6 hens and 4 goats: 6 × 2 + 4 × 4 = 12 + 16 = 28. It works!',
      ],
      { pic: 'chicken', fun: ['Wiskundiges noem dit “probeer en verbeter”: jy kom stap vir stap nader.', 'Mathematicians call this “trial and improvement”: you come closer step by step.'] },
    ),
    pg(
      ['Kyk terug', 'Look back'],
      [
        'Kyk altyd of jou antwoord sin maak. As ŉ minibustaxi 15 sitplekke het en daar is 126 leerders, wys 126 ÷ 15 = 8,4: jy kan nie 0,4 van ŉ taxi stuur nie. Jy het 9 taxi’s nodig.\n\nSkryf die antwoord in ŉ sin met die eenheid: “Die klas het 9 taxi’s nodig.”\n\nVra ook: is daar ŉ ander manier om dit na te gaan? Werk die probleem met ŉ ander strategie en kyk of die antwoorde dieselfde is.',
        'Always check whether your answer makes sense. If a minibus taxi has 15 seats and there are 126 learners, 126 ÷ 15 = 8,4 shows you cannot send 0,4 of a taxi. You need 9 taxis.\n\nWrite the answer in a sentence with the unit: “The class needs 9 taxis.”\n\nAlso ask: is there another way to check it? Solve the problem with a different strategy and see if the answers are the same.',
      ],
      { pic: 'taxi' },
    ),
  ],
  asks: [
    k(1, ['Wat behoort jy eerste met ŉ woordprobleem te doen?', 'What should you do first with a word problem?'], ['Dit noukeurig lees en uitvind wat gevra word.', 'Read it carefully and find out what is asked.'], [['Al die getalle bymekaar tel.', 'Add all the numbers.'], ['Met die grootste getal begin reken.', 'Start calculating with the biggest number.'], ['Een van die antwoorde raai.', 'Guess an answer.']], ['Jy moet die vraag verstaan voordat jy ŉ plan maak.', 'You must understand the question before you make a plan.']),
    c(1, ['Anele en Bongi het saam R84. Bongi het R36. Hoeveel het Anele?', 'Anele and Bongi have R84 together. Bongi has R36. How much does Anele have?'], '84 − 36', 'R#', ['=84 + 36', '=A+10', '=A−10'], ['Totaal − die een deel = die ander deel: 84 − 36 = 48.', 'Total − one part = the other part: 84 − 36 = 48.']),
    c(1, ['Vier vriende groet mekaar elk met ŉ handdruk, een keer per paar. Hoeveel handdrukke?', 'Four friends each shake hands once with each of the others. How many handshakes?'], '3 + 2 + 1', '#', ['=4 × 3', '=4 + 3 + 2 + 1', '=A−1'], ['3 + 2 + 1 = 6: dit is die georganiseerde lys.', '3 + 2 + 1 = 6: this is the organised list.']),
    c(1, ['Naledi het 3 T-hemde en 2 kortbroeke. Hoeveel verskillende uitrustings kan sy maak?', 'Naledi has 3 T-shirts and 2 pairs of shorts. How many different outfits can she make?'], '3 × 2', '#', ['=3 + 2', '=A+1', '=A×2'], ['Elke T-hemp pas by elk van die 2 kortbroeke: 3 × 2 = 6.', 'Each T-shirt goes with each of the 2 shorts: 3 × 2 = 6.']),
    c(2, ['Anele en Bongi het saam R84. Anele het R12 meer as Bongi. Hoeveel het Bongi?', 'Anele and Bongi have R84 together. Anele has R12 more than Bongi. How much does Bongi have?'], '(84 − 12) ÷ 2', 'R#', ['=84 ÷ 2', '=84 − 12', '=A+12'], ['Haal die ekstra R12 weg: 72 ÷ 2 = 36. Kontroleer: R36 + R48 = R84.', 'Take away the extra R12: 72 ÷ 2 = 36. Check: R36 + R48 = R84.']),
    c(2, ['Twee getalle tel op tot 40 en verskil met 6. Wat is die grootste?', 'Two numbers add up to 40 and differ by 6. What is the larger one?'], '(40 + 6) ÷ 2', '#', ['=40 ÷ 2', '=40 − 6', '=A−6'], ['23 + 17 = 40 en 23 − 17 = 6. Die grootste is (40 + 6) ÷ 2 = 23.', '23 + 17 = 40 and 23 − 17 = 6. The larger is (40 + 6) ÷ 2 = 23.']),
    k(2, ['ŉ Minibustaxi het 15 sitplekke. Hoeveel taxi’s is nodig vir 126 leerders?', 'A minibus taxi has 15 seats. How many taxis are needed for 126 learners?'], ['9', '9'], [['8', '8'], ['8,4', '8,4'], ['10', '10']], ['126 ÷ 15 = 8,4, en jy kan nie ŉ deel van ŉ taxi stuur nie: 9. Kontroleer: 8 × 15 = 120 is te min.', '126 ÷ 15 = 8,4, and you cannot send part of a taxi: 9. Check: 8 × 15 = 120 is too few.'], 'taxi'),
    k(2, ['10 diere (henne met 2 bene en bokke met 4 bene) het saam 28 bene. Hoeveel bokke is daar?', '10 animals (hens with 2 legs and goats with 4 legs) have 28 legs together. How many goats are there?'], ['4', '4'], [['6', '6'], ['5', '5'], ['3', '3']], ['Probeer 4 bokke en 6 henne: 4 × 4 + 6 × 2 = 16 + 12 = 28.', 'Try 4 goats and 6 hens: 4 × 4 + 6 × 2 = 16 + 12 = 28.'], 'chicken'),
    c(2, ['Vyf vriende skud elkeen een keer hande met elkeen van die ander. Hoeveel handdrukke?', 'Five friends each shake hands once with each of the others. How many handshakes?'], '4 + 3 + 2 + 1', '#', ['=5 × 4', '=5 × 5', '=A−1'], ['4 + 3 + 2 + 1 = 10. (5 × 4 = 20 tel elke handdruk twee keer.)', '4 + 3 + 2 + 1 = 10. (5 × 4 = 20 counts every handshake twice.)']),
    c(2, ['Kabelo spandeer die helfte van sy geld, dan R15 op middagete, en het R20 oor. Met hoeveel het hy begin?', 'Kabelo spends half of his money, then R15 on lunch, and has R20 left. How much did he start with?'], '(20 + 15) × 2', 'R#', ['=(20 − 15) × 2', '=20 + 15', '=A+15'], ['Werk agteruit: 20 + 15 = 35 (die helfte) en 35 × 2 = 70.', 'Work backwards: 20 + 15 = 35 (the half) and 35 × 2 = 70.']),
    c(3, ['ŉ Sak van 4 lemoene en ŉ pynappel kos R34. Die pynappel kos R10. Wat kos een lemoen?', 'A bag of 4 oranges and a pineapple cost R34. The pineapple costs R10. What does one orange cost?'], '(34 − 10) ÷ 4', 'R#', ['=34 ÷ 4', '=34 − 10', '=A+1'], ['34 − 10 = 24 vir die lemoene; 24 ÷ 4 = 6.', '34 − 10 = 24 for the oranges; 24 ÷ 4 = 6.']),
    c(3, ['ŉ Reghoek se omtrek is 36 cm en hy is twee keer so lank as wyd. Hoe lank is hy?', 'A rectangle has a perimeter of 36 cm and is twice as long as it is wide. How long is it?'], '36 ÷ 2 ÷ 3 × 2', '# cm', ['=36 ÷ 4', '=36 ÷ 2 ÷ 3', '=36 ÷ 2'], ['Lengte + breedte = 18 = 3 dele; een deel is 6 cm, die lengte (2 dele) is 12 cm. Kontroleer: 2 × (12 + 6) = 36.', 'Length + width = 18 = 3 parts; one part is 6 cm, the length (2 parts) is 12 cm. Check: 2 × (12 + 6) = 36.']),
    c(3, ['Hoeveel vierkante (van alle groottes) is daar in ŉ 3 by 3 rooster: 9 klein, 4 van 2 by 2 en 1 groot?', 'How many squares (of all sizes) are there in a 3 by 3 grid: 9 small, 4 of 2 by 2 and 1 big?'], '9 + 4 + 1', '#', ['=9', '=9 + 4', '=A+2'], ['Tel georden per grootte: 9 + 4 + 1 = 14.', 'Count in order by size: 9 + 4 + 1 = 14.']),
    c(3, ['Patroon: 1, 3, 6, 10, 15, … Die verskil word elke keer 1 meer (+2, +3, +4, +5). Wat is die 8ste getal?', 'Pattern: 1, 3, 6, 10, 15, … The difference grows by 1 each time (+2, +3, +4, +5). What is the 8th number?'], '15 + 6 + 7 + 8', '#', ['=15 + 8', '=A+1', '=A−6'], ['Die volgende getalle is 21, 28 en 36: 15 + 6 + 7 + 8 = 36.', 'The next numbers are 21, 28 and 36: 15 + 6 + 7 + 8 = 36.']),
    k(3, ['Watter strategie pas die beste: “Vind al die maniere om R10 met R5-, R2- en R1-munte te betaal”?', 'Which strategy fits best: “Find all the ways to pay R10 with R5, R2 and R1 coins”?'], ['ŉ Georganiseerde lys maak', 'Make an organised list'], [['Agteruit werk', 'Work backwards'], ['ŉ Staafmodel teken', 'Draw a bar model'], ['Raai en bymekaartel', 'Guess and add up']], ['Met ŉ lys sit jy elke moontlikheid een keer neer sonder om een te mis.', 'With a list you write down every possibility once without missing one.']),
    c(3, ['Drie opeenvolgende ewe getalle tel op tot 66. Wat is die kleinste?', 'Three consecutive even numbers add up to 66. What is the smallest?'], '(66 − 6) ÷ 3', '#', ['=66 ÷ 3', '=A−2', '=66 − 6'], ['20 + 22 + 24 = 66. Die middelste is 66 ÷ 3 = 22.', '20 + 22 + 24 = 66. The middle one is 66 ÷ 3 = 22.']),
    k(4, ['ŉ Slak klim elke dag 3 m teen ŉ muur van 10 m en gly elke nag 2 m terug. Op watter dag bereik hy die bokant?', 'A snail climbs 3 m up a 10 m wall each day and slips back 2 m each night. On which day does it reach the top?'], ['Dag 8', 'Day 8'], [['Dag 10', 'Day 10'], ['Dag 7', 'Day 7'], ['Dag 9', 'Day 9']], ['Na 7 dae is hy by 7 m. Op dag 8 klim hy 3 m en is by 10 m voor hy kan terugglip.', 'After 7 days it is at 7 m. On day 8 it climbs 3 m and is at 10 m before it can slip back.'], 'snail'),
    c(4, ['12 mense skud elkeen een keer hande met elkeen van die ander. Hoeveel handdrukke?', '12 people each shake hands once with each of the others. How many handshakes?'], '12 × (12 − 1) ÷ 2', '#', ['=12 × 12', '=12 × (12 − 1)', '=A+12'], ['Elkeen skud 11 hande, maar elke handdruk is twee keer getel: 12 × 11 ÷ 2 = 66.', 'Each shakes 11 hands, but every handshake was counted twice: 12 × 11 ÷ 2 = 66.']),
    c(4, ['ŉ Pen kos R4 meer as ŉ potlood. Saam kos hulle R10. Wat kos die potlood?', 'A pen costs R4 more than a pencil. Together they cost R10. What does the pencil cost?'], '(10 − 4) ÷ 2', 'R#', ['=10 − 4', '=10 ÷ 2', '=A+4'], ['Haal die ekstra R4 weg: R6 ÷ 2 = R3 vir die potlood; die pen is R7. R3 + R7 = R10.', 'Take away the extra R4: R6 ÷ 2 = R3 for the pencil; the pen is R7. R3 + R7 = R10.'], 'pencil'),
    k(4, ['ŉ Leerder bereken 1 400 km ÷ 100 km per uur en skryf 140 uur. Hoe kan jy sien dis verkeerd?', 'A learner works out 1 400 km ÷ 100 km per hour and writes 140 hours. How can you tell it is wrong?'], ['1 400 ÷ 100 = 14, nie 140 nie (140 uur is amper 6 dae)', '1 400 ÷ 100 = 14, not 140 (140 hours is almost 6 days)'], [['Dit moes 1 400 × 100 wees.', 'It should be 1 400 × 100.'], ['1 400 ÷ 10 = 140 is reg.', '1 400 ÷ 10 = 140 is right.'], ['Afstand is altyd meer as tyd, so dis reg.', 'Distance is always more than time, so it is fine.']], ['Deel deur 100: skuif die syfers twee plekke. Kyk terug of die antwoord sin maak!', 'Divide by 100: move the digits two places. Look back to see if the answer makes sense!']),
    c(4, ['ŉ Tenk vul teen 12 l per minuut en leegloop teen 4 l per minuut. Albei loop terselfdertyd. Hoe lank om 120 l te kry?', 'A tank fills at 12 l per minute and drains at 4 l per minute. Both run at the same time. How long does it take to hold 120 l?'], '120 ÷ (12 − 4)', '# min', ['=120 ÷ 12', '=120 ÷ 4', '=120 ÷ (12 + 4)'], ['Netto 12 − 4 = 8 l per minuut; 120 ÷ 8 = 15 minute.', 'Net 12 − 4 = 8 l per minute; 120 ÷ 8 = 15 minutes.']),
    c(5, ['10 mense skud elkeen een keer hande met almal anders, maar 2 mense weier om hande te skud. Hoeveel handdrukke?', '10 people each shake hands once with everyone else, but 2 people refuse to shake hands. How many handshakes?'], '8 × 7 ÷ 2', '#', ['=10 × 9 ÷ 2', '=A+8', '=8 × 7'], ['Net 8 mense skud hande: 8 × 7 ÷ 2 = 28.', 'Only 8 people shake hands: 8 × 7 ÷ 2 = 28.']),
    c(5, ['ŉ Boer het 30 diere, henne (2 bene) en bokke (4 bene), met 84 bene altesaam. Hoeveel bokke?', 'A farmer has 30 animals, hens (2 legs) and goats (4 legs), with 84 legs altogether. How many goats?'], '(84 − 2 × 30) ÷ 2', '#', ['=84 ÷ 4', '=30 − A', '=84 − 30'], ['As almal henne was: 60 bene. Elke bok voeg 2 bene by: (84 − 60) ÷ 2 = 12. Kontroleer: 12 × 4 + 18 × 2 = 48 + 36 = 84.', 'If all were hens: 60 legs. Each goat adds 2 legs: (84 − 60) ÷ 2 = 12. Check: 12 × 4 + 18 × 2 = 48 + 36 = 84.'], 'goat'),
    k(5, ['ŉ Tweesyfergetal se syfers tel op tot 11. As jy die syfers omruil, is die nuwe getal 27 groter. Watter getal is dit?', 'The digits of a 2-digit number add up to 11. If you swap the digits, the new number is 27 bigger. Which number is it?'], ['47', '47'], [['38', '38'], ['56', '56'], ['29', '29']], ['4 + 7 = 11 en 74 − 47 = 27. Toets die ander: 83 − 38 = 45; 65 − 56 = 9; 92 − 29 = 63.', '4 + 7 = 11 and 74 − 47 = 27. Test the others: 83 − 38 = 45; 65 − 56 = 9; 92 − 29 = 63.']),
  ],
};



// ───────────────────────── 55: money matters ─────────────────────────
const PROFIT_BARS = (() => {
  let s = rect(40, 60, 190, 44, COL.blue) + rect(40, 140, 190, 44, COL.blue) + rect(230, 140, 60, 44, COL.grn);
  s += path('M40 205 V215 H290 V205', 'none');
  s += line(230, 50, 230, 195, 2, '#e0453a', 'stroke-dasharray="6 4"');
  return s;
})();
const BUDGET = (() => {
  let s = rect(50, 100, 75, 70, COL.grn) + rect(125, 100, 90, 70, COL.pnk) + rect(215, 100, 60, 70, COL.blue) + rect(275, 100, 75, 70, COL.yel);
  s += path('M50 90 V80 H350 V90', 'none');
  [50, 125, 215, 275, 350].forEach((x) => (s += line(x, 170, x, 182, 2)));
  return s;
})();

const u55: Unit = {
  id: 'maths-money-matters',
  title: B('Geldsake: wins, verlies en begrotings', 'Money matters: profit, loss and budgets'),
  blurb: B('Kassabonne, afslag, wins en jou eie begroting.', 'Till slips, discounts, profit and your own budget.'),
  pic: 'money-bag',
  ages: ['9-11'],
  caps: [cap(4, 2, 'Whole numbers: multiplication'), cap(5, 3, 'Whole numbers: addition and subtraction'), cap(6, 4, 'Decimal fractions'), cap(6, 3, 'Percentages')],
  pages: [
    pg(
      ['Pryse, kassabonne en kleingeld', 'Prices, till slips and change'],
      [
        'In ŉ winkel is pryse in rand en sent: R12,50 is 12 rand en 50 sent. Op ŉ kassabon tel die kassier al die pryse bymekaar. Meer as een van dieselfde ding? Vermenigvuldig: 3 brode van R14,50 kos 3 × R14,50 = R43,50.\n\nKleingeld is wat jy terugkry: betaal − koste. Betaal jy R100 vir R64,75, dan is die kleingeld R100 − R64,75 = R35,25. Tel op vanaf die prys tot by die bedrag wat jy betaal het.',
        'In a shop prices are in rand and cents: R12,50 is 12 rand and 50 cents. On a till slip the cashier adds up all the prices. More than one of the same item? Multiply: 3 loaves at R14,50 cost 3 × R14,50 = R43,50.\n\nChange is what you get back: paid − cost. If you pay R100 for R64,75, the change is R100 − R64,75 = R35,25. Count up from the price to the amount you paid.',
      ],
      { pic: 'receipt' },
    ),
    pg(
      ['Kosprys, verkoopprys, wins en verlies', 'Cost price, selling price, profit and loss'],
      [
        'Thabo koop 12 koeldrankies teen R9 elk (kosprys: 12 × R9 = R108) en verkoop hulle teen R12,50 elk (verkoopprys: 12 × R12,50 = R150).\n\nWins = verkoopprys − kosprys = R150 − R108 = R42.\n\nAs jy vir minder verkoop as wat dit jou gekos het, het jy ŉ verlies: kosprys − verkoopprys. Koop teen R80 en verkoop teen R60? Verlies van R20.',
        'Thabo buys 12 cold drinks at R9 each (cost price: 12 × R9 = R108) and sells them at R12,50 each (selling price: 12 × R12,50 = R150).\n\nProfit = selling price − cost price = R150 − R108 = R42.\n\nIf you sell for less than it cost you, you make a loss: cost price − selling price. Buy at R80 and sell at R60? A loss of R20.',
      ],
      {
        diagram: {
          svg: PROFIT_BARS,
          parts: [
            part('cost', 135, 82, ['Kosprys', 'Cost price'], ['Wat dit jou gekos het om die goed te koop of te maak.', 'What it cost you to buy or make the goods.']),
            part('same', 135, 162, ['Eers die kosprys', 'The cost price first'], ['Die verkoopprys begin met genoeg om die koste te dek.', 'The selling price starts with enough to cover the cost.']),
            part('profit', 260, 162, ['Wins', 'Profit'], ['Die groen stuk: verkoopprys − kosprys. Dit is jou verdienste.', 'The green piece: selling price − cost price. This is what you earn.']),
            part('sell', 165, 210, ['Verkoopprys', 'Selling price'], ['Die hakie dek koste plus wins: dit is wat die koper betaal.', 'The bracket covers cost plus profit: it is what the buyer pays.']),
            part('line', 230, 55, ['Die breekpunt', 'The break-even line'], ['Op die stippellyn is wins en verlies albei nul.', 'On the dotted line profit and loss are both zero.']),
          ],
        },
      },
    ),
    pg(
      ['Afslag en uitverkopings', 'Discounts and sales'],
      [
        'Afslag is ŉ bedrag wat van die prys afgaan. ŉ Baadjie van R250 met R40 af kos R250 − R40 = R210.\n\nHelfte prys? Deel die prys deur 2: skoene van R180 kos dan R90.\n\n“Koop 3, kry die vierde gratis”: vier sjokoladestafies van R12 elk kos 3 × R12 = R36 en nie R48 nie. ŉ Kwart af? Deel deur 4 en trek af: ŉ yskas van R4 800 minus R1 200 kos R3 600.\n\nBeter pryse is net goed as jy dit regtig nodig het!',
        'A discount is an amount that comes off the price. A jacket of R250 with R40 off costs R250 − R40 = R210.\n\nHalf price? Divide the price by 2: shoes of R180 then cost R90.\n\n“Buy 3, get the fourth free”: four chocolate bars of R12 each cost 3 × R12 = R36 and not R48. A quarter off? Divide by 4 and subtract: a fridge of R4 800 minus R1 200 costs R3 600.\n\nBetter prices are only good if you really need the item!',
      ],
      { pic: 'shopping-bags' },
    ),
    pg(
      ['ŉ Begroting maak', 'Make a budget'],
      [
        'ŉ Begroting is ŉ plan vir jou geld: eers die inkomste (geld wat inkom), dan die uitgawes (geld wat uitgaan) en spaargeld.\n\nSindi kry R200 sakgeld per maand. Sy beplan: spaar R50, versnaperinge R60, lugtyd R40 en geskenke vir die res.\n\nGeskenke = R200 − R50 − R60 − R40 = R50.\n\nDie uitgawes en spaargeld moet nooit meer as die inkomste wees nie, anders kom jy tekort.',
        'A budget is a plan for your money: first the income (money coming in), then the expenses (money going out) and savings.\n\nSindi gets R200 pocket money a month. She plans: save R50, snacks R60, airtime R40 and gifts for the rest.\n\nGifts = R200 − R50 − R60 − R40 = R50.\n\nThe expenses and savings must never be more than the income, or you will run short.',
      ],
      {
        diagram: {
          svg: BUDGET,
          parts: [
            part('save', 87, 135, ['Spaar: R50', 'Savings: R50'], ['Geld wat jy opsy sit vir later.', 'Money you set aside for later.']),
            part('snacks', 170, 135, ['Versnaperinge: R60', 'Snacks: R60'], ['ŉ Uitgawe: geld wat uitgaan.', 'An expense: money going out.']),
            part('airtime', 245, 135, ['Lugtyd: R40', 'Airtime: R40'], ['Nog ŉ uitgawe.', 'Another expense.']),
            part('gifts', 312, 135, ['Geskenke: R50', 'Gifts: R50'], ['Wat oor is: R200 − R50 − R60 − R40.', 'What is left: R200 − R50 − R60 − R40.']),
            part('income', 200, 72, ['Inkomste: R200', 'Income: R200'], ['Die hakie wys die totale sakgeld: al die dele saam.', 'The bracket shows the total pocket money: all the parts together.']),
          ],
        },
      },
    ),
    pg(
      ['Die beste koop', 'The best buy'],
      [
        'Om pryse te vergelyk, vind die prys van een ding. Pak van 20 lekkers vir R15: R15 ÷ 20 = R0,75 elk. Pak van 50 vir R35: R35 ÷ 50 = R0,70 elk. Die groter pak is hier goedkoper per lekker.\n\nMaar nie altyd nie! Reken eers. En kyk of jy die hele pak sal gebruik: iets wat jy weggooi was nie ŉ goeie koop nie.',
        'To compare prices, find the price of one item. A pack of 20 sweets for R15: R15 ÷ 20 = R0,75 each. A pack of 50 for R35: R35 ÷ 50 = R0,70 each. The bigger pack is cheaper per sweet here.\n\nBut not always! Calculate first. And check whether you will use the whole pack: something you throw away was not a good buy.',
      ],
      { pic: 'candy' },
    ),
  ],
  asks: [
    c(1, ['3 brode kos R14,50 elk. Wat is die totaal?', '3 loaves cost R14,50 each. What is the total?'], '3 × 14,50', 'R#:2', ['=3 + 14,50', '=A÷10', '=A−1'], ['3 × R14,50 = R43,50.', '3 × R14,50 = R43,50.'], 'bread'),
    c(1, ['Jy betaal R100 vir ŉ item van R64,75. Hoeveel kleingeld kry jy?', 'You pay R100 for an item of R64,75. How much change do you get?'], '100 − 64,75', 'R#:2', ['#36,25', '=100 + 64,75', '=A−10'], ['Tel op: R64,75 + R0,25 = R65; + R35 = R100; saam R35,25.', 'Count up: R64,75 + R0,25 = R65; + R35 = R100; together R35,25.']),
    c(1, ['Kosprys is R20 en verkoopprys is R26. Wat is die wins?', 'The cost price is R20 and the selling price is R26. What is the profit?'], '26 − 20', 'R#', ['=26 + 20', '=A×2', '=A+10'], ['Wins = verkoopprys − kosprys = R6.', 'Profit = selling price − cost price = R6.']),
    k(1, ['Jy verkoop iets vir minder as die kosprys. Wat het jy gemaak?', 'You sell something for less than the cost price. What have you made?'], ['ŉ Verlies', 'A loss'], [['ŉ Wins', 'A profit'], ['ŉ Afslag', 'A discount'], ['ŉ Begroting', 'A budget']], ['Verkoopprys kleiner as kosprys beteken jy het geld verloor.', 'A selling price smaller than the cost price means you lost money.']),
    c(2, ['Thabo verkoop 12 koeldrankies teen R12,50 elk. Hoeveel geld kry hy?', 'Thabo sells 12 cold drinks at R12,50 each. How much money does he get?'], '12 × 12,50', 'R#:2', ['=12 + 12,50', '=A÷10', '=A+10'], ['12 × R12,50 = 12 × R12 + 12 × R0,50 = R144 + R6 = R150.', '12 × R12,50 = 12 × R12 + 12 × R0,50 = R144 + R6 = R150.'], 'beverage-box'),
    c(2, ['Thabo koop 12 koeldrankies teen R9 elk en verkoop almal teen R12,50 elk. Wat is sy wins?', 'Thabo buys 12 cold drinks at R9 each and sells them all at R12,50 each. What is his profit?'], '12 × 12,50 − 12 × 9', 'R#:2', ['=12 × 12,50', '=12,50 − 9', '=A+12'], ['R150 − R108 = R42. (Per drankie R3,50 wins; 12 × R3,50 = R42.)', 'R150 − R108 = R42. (R3,50 profit per drink; 12 × R3,50 = R42.)']),
    c(2, ['ŉ Baadjie van R250 is R40 af. Wat kos dit nou?', 'A jacket of R250 is R40 off. What does it cost now?'], '250 − 40', 'R#', ['=250 + 40', '=A−10', '=A+10'], ['R250 − R40 = R210.', 'R250 − R40 = R210.']),
    c(2, ['Skoene van R180 is teen halfprys. Hoeveel betaal jy?', 'Shoes of R180 are half price. How much do you pay?'], '180 ÷ 2', 'R#', ['=A×2', '=180 − 2', '=180 ÷ 4'], ['Helfte van R180 is R90.', 'Half of R180 is R90.']),
    c(2, ['“Koop 3, kry die vierde gratis.” ŉ Sjokoladestafie kos R12. Wat betaal jy vir 4?', '“Buy 3, get the fourth free.” A chocolate bar costs R12. What do you pay for 4?'], '3 × 12', 'R#', ['=4 × 12', '=A÷3', '=3 + 12'], ['Jy betaal net vir 3: 3 × R12 = R36.', 'You pay for only 3: 3 × R12 = R36.']),
    c(2, ['Zinhle pas kinders op en verdien R35 per uur. Sy werk 6 uur. Hoeveel verdien sy?', 'Zinhle babysits and earns R35 an hour. She works 6 hours. How much does she earn?'], '35 × 6', 'R#', ['=35 + 6', '=A÷10', '=A+35'], ['6 × R35 = 6 × R30 + 6 × R5 = R180 + R30 = R210.', '6 × R35 = 6 × R30 + 6 × R5 = R180 + R30 = R210.']),
    c(3, ['Sindi kry R200 sakgeld. Sy spaar R50, spandeer R60 op versnaperinge en R40 op lugtyd. Hoeveel is vir geskenke oor?', 'Sindi gets R200 pocket money. She saves R50, spends R60 on snacks and R40 on airtime. How much is left for gifts?'], '200 − 50 − 60 − 40', 'R#', ['=50 + 60 + 40', '=A+10', '=A−10'], ['R50 + R60 + R40 = R150 uitgegee en gespaar; R200 − R150 = R50.', 'R50 + R60 + R40 = R150 spent and saved; R200 − R150 = R50.']),
    k(3, ['250 g kaas kos R42 en 1 kg kaas kos R150. Wat is die beste koop?', '250 g of cheese costs R42 and 1 kg of cheese costs R150. What is the best buy?'], ['Die 1 kg-pak, want 250 g kos R168 per kg.', 'The 1 kg pack, because 250 g costs R168 per kg.'], [['Die 250 g-pak, want R42 is minder geld.', 'The 250 g pack, because R42 is less money.'], ['Hulle is dieselfde.', 'They are the same.'], ['Die 250 g-pak, want dit het ŉ kleiner getal.', 'The 250 g pack, because it has a smaller number.']], ['4 × R42 = R168 vir 1 kg, meer as R150.', '4 × R42 = R168 for 1 kg, more than R150.'], 'cheese-wedge'),
    c(3, ['ŉ Straatverkoper koop 50 piesangs vir R75 en verkoop 40 teen R2 elk. Wat is haar wins tot nou?', 'A street seller buys 50 bananas for R75 and sells 40 at R2 each. What is her profit so far?'], '40 × 2 − 75', 'R#', ['=50 × 2 − 75', '=40 × 2', '=A+10'], ['40 × R2 = R80 en R80 − R75 = R5. Met die laaste 10 piesangs maak sy nog R20.', '40 × R2 = R80 and R80 − R75 = R5. With the last 10 bananas she makes R20 more.'], 'banana'),
    c(3, ['ŉ Foon kos R1 200 kontant of 6 maandelikse paaiemente van R230. Hoeveel meer is die paaiemente altesaam?', 'A phone costs R1 200 cash or 6 monthly payments of R230. How much more is the payment plan in total?'], '6 × 230 − 1 200', 'R#', ['=6 × 230', '=A+100', '=A−100'], ['6 × R230 = R1 380; R1 380 − R1 200 = R180 meer.', '6 × R230 = R1 380; R1 380 − R1 200 = R180 more.'], 'mobile-phone'),
    c(3, ['Mpho verdien R2 400, betaal R1 650 huur, R480 kos en R130 vervoer. Hoeveel is oor?', 'Mpho earns R2 400 and pays R1 650 rent, R480 food and R130 transport. How much is left?'], '2 400 − 1 650 − 480 − 130', 'R#', ['=1 650 + 480 + 130', '=A+100', '=A−100'], ['R1 650 + R480 + R130 = R2 260; R2 400 − R2 260 = R140.', 'R1 650 + R480 + R130 = R2 260; R2 400 − R2 260 = R140.']),
    c(3, ['ŉ Skool maak 80 koekies teen R3,50 elk en verkoop dit teen R6 elk. Wat is die wins?', 'A school bakes 80 cupcakes at R3,50 each and sells them at R6 each. What is the profit?'], '80 × 6 − 80 × 3,50', 'R#:2', ['=80 × 6', '=6 − 3,50', '=A÷10'], ['Wins per koekie R2,50; 80 × R2,50 = R200. Ook: R480 − R280 = R200.', 'Profit per cupcake R2,50; 80 × R2,50 = R200. Also: R480 − R280 = R200.'], 'cupcake'),
    k(4, ['Sam sê ŉ winkel wat teen R80 koop en teen R60 verkoop het R20 wins gemaak. Wat is verkeerd?', 'Sam says a shop that buys at R80 and sells at R60 made R20 profit. What is wrong?'], ['Die verkoopprys is laer as die kosprys: dit is ŉ verlies van R20.', 'The selling price is lower than the cost price: it is a loss of R20.'], [['Niks: R20 is die wins.', 'Nothing: R20 is the profit.'], ['Die wins is R140.', 'The profit is R140.'], ['Die wins is R80.', 'The profit is R80.']], ['R80 − R60 = R20 verlies, want hulle het meer betaal as wat hulle ontvang het.', 'R80 − R60 = R20 loss, because they paid more than they received.']),
    c(4, ['ŉ Taxi vervoer 18 passasiers teen R15 elk. Die petrol kos R120. Wat is die wins?', 'A taxi carries 18 passengers at R15 each. The petrol costs R120. What is the profit?'], '18 × 15 − 120', 'R#', ['=18 × 15', '=18 × 15 + 120', '=A+20'], ['18 × R15 = R270; R270 − R120 = R150.', '18 × R15 = R270; R270 − R120 = R150.'], 'minibus'),
    c(4, ['Drie items kos R19,95, R7,49 en R12,99. Wat is die presiese totaal?', 'Three items cost R19,95, R7,49 and R12,99. What is the exact total?'], '19,95 + 7,49 + 12,99', 'R#:2', ['=A−10', '#40,34', '=A+1'], ['Skatting: 20 + 7 + 13 = 40. Presies: 19,95 + 7,49 = 27,44 en 27,44 + 12,99 = 40,43.', 'Estimate: 20 + 7 + 13 = 40. Exactly: 19,95 + 7,49 = 27,44 and 27,44 + 12,99 = 40,43.']),
    c(4, ['ŉ Winkel gee ŉ kwart af op ŉ yskas van R4 800. Wat is die nuwe prys?', 'A shop gives a quarter off a fridge of R4 800. What is the new price?'], '4 800 − 4 800 ÷ 4', 'R#', ['=4 800 ÷ 4', '=4 800 − 4', '=A+400'], ['ŉ Kwart van R4 800 is R1 200; R4 800 − R1 200 = R3 600.', 'A quarter of R4 800 is R1 200; R4 800 − R1 200 = R3 600.']),
    k(4, ['Watter pak is die goedkoopste per lekker: 20 vir R15, 50 vir R35 of 100 vir R80?', 'Which pack is cheapest per sweet: 20 for R15, 50 for R35 or 100 for R80?'], ['50 vir R35', '50 for R35'], [['20 vir R15', '20 for R15'], ['100 vir R80', '100 for R80'], ['Hulle is almal dieselfde.', 'They are all the same.']], ['15 ÷ 20 = 0,75; 35 ÷ 50 = 0,7; 80 ÷ 100 = 0,8. Die middelste pak het die laagste prys per lekker.', '15 ÷ 20 = 0,75; 35 ÷ 50 = 0,7; 80 ÷ 100 = 0,8. The middle pack has the lowest price per sweet.'], 'candy'),
    c(5, ['ŉ Kraam huur ŉ tafel vir R150 en maak pannekoeke wat R4 elk kos. Hulle word teen R10 verkoop. Hoeveel pannekoeke moet verkoop word om die koste te dek (breekpunt)?', 'A stall hires a table for R150 and makes pancakes that cost R4 each. They are sold at R10 each. How many pancakes must be sold to cover the costs (break even)?'], '150 ÷ (10 − 4)', '#', ['=150 ÷ 10', '=150 ÷ 4', '=A+10'], ['Elke pannekoek gee R6 wins; 150 ÷ 6 = 25. Kontroleer: 25 × R6 = R150.', 'Each pancake gives R6 profit; 150 ÷ 6 = 25. Check: 25 × R6 = R150.'], 'pancakes'),
    c(5, ['Anele het R120 en spaar R35 per week vir ŉ fiets van R680. Hoeveel weke neem dit?', 'Anele has R120 and saves R35 a week for a bicycle of R680. How many weeks does it take?'], '(680 − 120) ÷ 35', '#', ['=A+1', '=A−1', '=A×2'], ['Hy het nog R680 − R120 = R560 nodig; 560 ÷ 35 = 16 weke.', 'He still needs R680 − R120 = R560; 560 ÷ 35 = 16 weeks.'], 'bicycle'),
    c(5, ['ŉ Winkel koop ŉ TV vir R3 200 en verkoop dit teen ŉ wins van ŉ kwart van die kosprys. Wat is die verkoopprys?', 'A shop buys a TV for R3 200 and sells it at a profit of a quarter of the cost price. What is the selling price?'], '3 200 + 3 200 ÷ 4', 'R#', ['=3 200 ÷ 4', '=3 200 + 25', '=A+400'], ['ŉ Kwart van R3 200 is R800; R3 200 + R800 = R4 000.', 'A quarter of R3 200 is R800; R3 200 + R800 = R4 000.'], 'television'),
  ],
};

export const UNITS_MATHS30: Unit[] = [u51, u52, u53, u54, u55];
