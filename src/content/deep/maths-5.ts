// Deep course "maths", units 41–50: decimals in calculations, percentages, ratio, primes, negative numbers,
// algebra, squares and roots, the coordinate plane, probability as a fraction, triangles and circles.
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
/** a question whose answers are the same in both languages (numbers, expressions) */
const m = (hard: Ask['hard'], q: P, a: string, w: [string, string, string], why: P, pic?: string): Ask =>
  k(hard, q, [a, a], [[w[0], w[0]], [w[1], w[1]], [w[2], w[2]]], why, pic);

// ---- small SVG helpers (400 × 300 space, flat pastel colours, stroke #333 width 2) ----
const S = 'stroke="#333" stroke-width="2"';
const BLUE = '#cfe8ff';
const YEL = '#ffe7a8';
const GRN = '#d3f0d3';
const PNK = '#ffd3d3';
const PUR = '#e5d6ff';
const ORG = '#ffd2a1';
const rect = (x: number, y: number, w: number, h: number, fill: string, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${S} ${extra}/>`;
const circ = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${S}/>`;
const line = (x1: number, y1: number, x2: number, y2: number, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${S} ${extra}/>`;
const poly = (pts: string, fill: string, extra = '') => `<polygon points="${pts}" fill="${fill}" ${S} stroke-linejoin="round" ${extra}/>`;
const thin = 'stroke="#999" stroke-width="1"';
/** a right-pointing arrow made of a polygon (x, y = tail middle) */
const arrowR = (x: number, y: number, len: number, fill = '#ffb066') =>
  poly(`${x},${y - 6} ${x + len - 12},${y - 6} ${x + len - 12},${y - 14} ${x + len},${y} ${x + len - 12},${y + 14} ${x + len - 12},${y + 6} ${x},${y + 6}`, fill);

// 41: place-value grid with the decimal comma
const PV_GRID = (() => {
  let s = '';
  const names = [40, 90, 140];
  names.forEach((x, i) => (s += rect(x, 90, 50, 70, i === 2 ? '#b9dcff' : BLUE)));
  [210, 260, 310].forEach((x, i) => (s += rect(x, 90, 50, 70, i === 0 ? '#ffd98a' : YEL)));
  s += circ(200, 156, 6, '#e0453a');
  return s;
})();
const LADDER = (() => {
  let s = '';
  [10, 110, 210, 310].forEach((x, i) => (s += rect(x, 90, 60, 70, [BLUE, GRN, YEL, PNK][i])));
  [72, 172, 272].forEach((x) => (s += arrowR(x, 112, 36)));
  [72, 172, 272].forEach((x) => (s += poly(`${x + 36},148 ${x + 24},148 ${x + 24},141 ${x},155 ${x + 24},169 ${x + 24},162 ${x + 36},162`, '#a9c8f0')));
  return s;
})();
// 42: percent grid, 35 of 100 shaded
const PCT_GRID = (() => {
  let s = '';
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10), c = i % 10;
    s += `<rect x="${80 + c * 24}" y="${30 + r * 24}" width="24" height="24" fill="${i < 35 ? '#8fc7f5' : '#ffffff'}" stroke="#7a7a7a" stroke-width="1"/>`;
  }
  s += `<rect x="80" y="30" width="240" height="240" fill="none" ${S}/>`;
  return s;
})();
const PCT_BAR = (() => {
  let s = '';
  [BLUE, GRN, YEL, PNK].forEach((f, i) => (s += rect(30 + i * 85, 120, 85, 50, f)));
  s += rect(30, 60, 34, 36, ORG);
  s += line(30, 100, 30, 118, 'stroke-dasharray="4 3"') + line(64, 100, 64, 118, 'stroke-dasharray="4 3"');
  [30, 115, 200, 285, 370].forEach((x) => (s += line(x, 170, x, 186)));
  return s;
})();
// 43: ratio bar model 3 : 5 and double number line
const RATIO_BAR = (() => {
  let s = '';
  for (let i = 0; i < 8; i++) s += rect(40 + i * 40, 110, 40, 50, i < 3 ? BLUE : PNK);
  s += rect(40, 40, 40, 40, '#f5f5f5');
  s += `<path d="M40 175 Q40 195 60 195 L180 195 Q200 195 200 205 Q200 195 220 195 L340 195 Q360 195 360 175" fill="none" ${S}/>`;
  return s;
})();
const DOUBLE_LINE = (() => {
  let s = line(30, 100, 370, 100) + line(30, 200, 370, 200);
  [60, 140, 220, 300].forEach((x, i) => {
    s += line(x, 90, x, 110) + line(x, 190, x, 210) + line(x, 110, x, 190, 'stroke-dasharray="5 4"');
    s += circ(x, 100, 7, [BLUE, GRN, YEL, PNK][i]) + circ(x, 200, 7, [BLUE, GRN, YEL, PNK][i]);
  });
  return s;
})();

// ================= 41 =================
const u41: Unit = {
  id: 'maths-decimal-calculations',
  title: B('Sakrekene met desimale breuke en omskakelings', 'Calculating with decimals and converting units'),
  blurb: B('Tel by, trek af en skakel om sonder om die komma te verloor.', 'Add, subtract and convert without losing the comma.'),
  pic: 'abacus',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 1, subject: 'Mathematics', topic: 'Decimal fractions' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Length' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Mass' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Capacity/volume' }],
  pages: [
    {
      title: B('Komma onder komma', 'Comma under comma'),
      text: B(
        'Om desimale breuke by te tel of af te trek, skryf jy die getalle so onder mekaar dat die kommas presies onder mekaar staan. Dan tel jy tiendes by tiendes, honderdstes by honderdstes.\n\n2,75 + 1,6: skryf 1,6 as 1,60 (ŉ nul by sit niks aan die waarde); 2,75 + 1,60 = 4,35.\n\nOok by aftrek: 5 − 1,35 word 5,00 − 1,35 = 3,65.',
        'To add or subtract decimals, write the numbers under each other so that the commas are exactly in line. Then you add tenths to tenths and hundredths to hundredths.\n\n2,75 + 1,6: write 1,6 as 1,60 (an extra zero does not change the value); 2,75 + 1,60 = 4,35.\n\nIt works for subtraction too: 5 − 1,35 becomes 5,00 − 1,35 = 3,65.',
      ),
      diagram: {
        svg: PV_GRID,
        parts: [
          { id: 'tens', x: 115, y: 125, name: B('Tientalle', 'Tens'), info: B('Die eerste plek links van die eenhede. Elke plek links is 10 keer groter.', 'The place just left of the units. Each place to the left is 10 times bigger.') },
          { id: 'units', x: 165, y: 125, name: B('Eenhede', 'Units'), info: B('Die plek reg voor die komma. Hier staan die heelgetal.', 'The place just before the comma. The whole number stands here.') },
          { id: 'comma', x: 200, y: 175, name: B('Desimale komma', 'Decimal comma'), info: B('Dit skei die heel getalle van die dele. In Suid-Afrika skryf ons 3,5 en nie 3.5 nie.', 'It separates the wholes from the parts. In South Africa we write 3,5, not 3.5.') },
          { id: 'tenths', x: 235, y: 125, name: B('Tiendes', 'Tenths'), info: B('Eerste plek ná die komma: 0,1 = 1/10.', 'First place after the comma: 0,1 = 1/10.') },
          { id: 'hundredths', x: 285, y: 125, name: B('Honderdstes', 'Hundredths'), info: B('Tweede plek: 0,01 = 1/100. Tien honderdstes is een tiende.', 'Second place: 0,01 = 1/100. Ten hundredths make one tenth.') },
          { id: 'thousandths', x: 335, y: 125, name: B('Duisendstes', 'Thousandths'), info: B('Derde plek: 0,001 = 1/1 000. Dit kom voor by massa in gram en kilogram.', 'Third place: 0,001 = 1/1 000. You meet it in mass: grams and kilograms.') },
        ],
      },
    },
    {
      title: B('× 10 en × 100: die syfers skuif', '× 10 and × 100: the digits shift'),
      text: B(
        'Wanneer jy met 10 vermenigvuldig, word elke syfer 10 keer meer werd en skuif een plek na links. Met 100 skuif dit twee plekke; met 1 000 drie plekke.\n\n0,45 × 100 = 45 (twee plekke links).\n3,2 ÷ 10 = 0,32 (een plek regs).\n\nDie komma bly waar dit is: dit is die syfers wat skuif. Maak nulle by waar plekke leeg raak: 7 × 100 = 700.',
        'When you multiply by 10, every digit becomes 10 times more valuable and moves one place to the left. With 100 it moves two places; with 1 000 three places.\n\n0,45 × 100 = 45 (two places left).\n3,2 ÷ 10 = 0,32 (one place right).\n\nThe comma stays where it is: it is the digits that move. Write zeros where places become empty: 7 × 100 = 700.',
      ),
      pic: 'keycap-10',
      fun: B('R1 000 in R10-note is 100 note; in R100-note net 10 note. Groter eenheid, minder stukke: dis presies hoe deel deur 10 werk!', 'R1 000 in R10 notes is 100 notes; in R100 notes only 10 notes. Bigger unit, fewer pieces: that is exactly how dividing by 10 works!'),
    },
    {
      title: B('Omskakel: m, cm, mm, kg, g, l, ml', 'Converting: m, cm, mm, kg, g, l, ml'),
      text: B(
        'Omskakeling is net maal of deel met 10, 100 of 1 000.\n• 1 m = 100 cm; 1 cm = 10 mm; 1 km = 1 000 m\n• 1 kg = 1 000 g\n• 1 l = 1 000 ml; 1 kl = 1 000 l\n\nVan groot na klein eenheid: MAAL. 3,5 m = 3,5 × 100 = 350 cm.\nVan klein na groot eenheid: DEEL. 1 250 g = 1 250 ÷ 1 000 = 1,25 kg.\n\nVra jou: gaan ek na ŉ kleiner eenheid? Dan moet die getal groter word.',
        'Converting is just multiplying or dividing by 10, 100 or 1 000.\n• 1 m = 100 cm; 1 cm = 10 mm; 1 km = 1 000 m\n• 1 kg = 1 000 g\n• 1 l = 1 000 ml; 1 kl = 1 000 l\n\nBig unit to small unit: MULTIPLY. 3,5 m = 3,5 × 100 = 350 cm.\nSmall unit to big unit: DIVIDE. 1 250 g = 1 250 ÷ 1 000 = 1,25 kg.\n\nAsk yourself: am I going to a smaller unit? Then the number must get bigger.',
      ),
      diagram: {
        svg: LADDER,
        parts: [
          { id: 'km', x: 40, y: 125, name: B('Kilometer', 'Kilometre'), info: B('Die grootste eenheid hier. 1 km = 1 000 m.', 'The biggest unit here. 1 km = 1 000 m.') },
          { id: 'm', x: 140, y: 125, name: B('Meter', 'Metre'), info: B('1 m = 100 cm = 1 000 mm.', '1 m = 100 cm = 1 000 mm.') },
          { id: 'cm', x: 240, y: 125, name: B('Sentimeter', 'Centimetre'), info: B('1 cm = 10 mm. Honderd van hulle is een meter.', '1 cm = 10 mm. A hundred of them make one metre.') },
          { id: 'mm', x: 340, y: 125, name: B('Millimeter', 'Millimetre'), info: B('Die kleinste eenheid: duisend maak een meter.', 'The smallest unit: a thousand make one metre.') },
          { id: 'down', x: 90, y: 100, name: B('Maal (oranje pyle)', 'Multiply (orange arrows)'), info: B('Na ŉ kleiner eenheid gaan: maal met 1 000, 100 of 10.', 'Going to a smaller unit: multiply by 1 000, 100 or 10.') },
          { id: 'up', x: 190, y: 160, name: B('Deel (blou pyle)', 'Divide (blue arrows)'), info: B('Na ŉ groter eenheid gaan: deel met 10, 100 of 1 000.', 'Going to a bigger unit: divide by 10, 100 or 1 000.') },
        ],
      },
    },
    {
      title: B('Rand en sent', 'Rands and cents'),
      text: B(
        'Geld is desimale breuke met twee plekke: R12,50 is 12 rand en 50 sent (honderdstes van ŉ rand).\n\nOm te vermenigvuldig met ŉ heelgetal, tel herhaaldelik by: 3 × R12,50 = R12,50 + R12,50 + R12,50 = R37,50. Of: 3 × R12 = R36 en 3 × 50c = R1,50; saam R37,50.\n\nVeranderjie: R50 − R32,45 = R17,55. Tel op vanaf R32,45 tot R50.',
        'Money is decimals with two places: R12,50 is 12 rand and 50 cents (hundredths of a rand).\n\nTo multiply by a whole number, add repeatedly: 3 × R12,50 = R12,50 + R12,50 + R12,50 = R37,50. Or: 3 × R12 = R36 and 3 × 50c = R1,50; together R37,50.\n\nChange: R50 − R32,45 = R17,55. Count up from R32,45 to R50.',
      ),
      pic: 'money-bag',
    },
    {
      title: B('Skat eers, reken dan', 'Estimate first, then calculate'),
      text: B(
        'Rond die getalle af en skat die antwoord voor jy reken. 4,95 + 3,05 + 2,1 is naby 5 + 3 + 2 = 10. As jou antwoord 1,01 of 100,1 is, weet jy dat iets verkeerd is: die komma is verkeerd geplaas.\n\nMeerstapprobleme: skryf neer wat jy eers moet uitwerk. ŉ Heining van 2,45 m, 1,8 m en 3,05 m draad: 7,3 m. Wat bly oor van ŉ 10 m rol? 10 − 7,3 = 2,7 m.',
        'Round the numbers and estimate the answer before you calculate. 4,95 + 3,05 + 2,1 is close to 5 + 3 + 2 = 10. If your answer is 1,01 or 100,1, you know something is wrong: the comma is in the wrong place.\n\nMulti-step problems: write down what you must work out first. A fence needs 2,45 m, 1,8 m and 3,05 m of wire: 7,3 m. How much is left of a 10 m roll? 10 − 7,3 = 2,7 m.',
      ),
      pic: 'thinking-face',
    },
  ],
  asks: [
    m(1, ['0,45 × 100 = ?', '0,45 × 100 = ?'], '45', ['4,5', '450', '0,045'], ['Twee plekke na links: 0,45 word 45.', 'Two places to the left: 0,45 becomes 45.']),
    k(1, ['Hoeveel cm is 3,5 m?', 'How many cm is 3,5 m?'], ['350 cm', '350 cm'], [['35 cm', '35 cm'], ['3 500 cm', '3 500 cm'], ['3,5 cm', '3,5 cm']], ['1 m = 100 cm, dus 3,5 × 100 = 350.', '1 m = 100 cm, so 3,5 × 100 = 350.']),
    m(1, ['2,75 + 1,6 = ?', '2,75 + 1,6 = ?'], '4,35', ['2,91', '3,35', '4,45'], ['Skryf 1,6 as 1,60 en tel tiendes by tiendes: 2,75 + 1,60 = 4,35.', 'Write 1,6 as 1,60 and add tenths to tenths: 2,75 + 1,60 = 4,35.']),
    k(1, ['1 250 g is hoeveel kg?', 'How many kg is 1 250 g?'], ['1,25 kg', '1,25 kg'], [['12,5 kg', '12,5 kg'], ['125 kg', '125 kg'], ['1,025 kg', '1,025 kg']], ['Gram na kilogram: deel met 1 000. 1 250 ÷ 1 000 = 1,25.', 'Grams to kilograms: divide by 1 000. 1 250 ÷ 1 000 = 1,25.']),
    m(2, ['5 − 1,35 = ?', '5 − 1,35 = ?'], '3,65', ['4,35', '3,75', '4,65'], ['5 = 5,00. Dan 5,00 − 1,35 = 3,65. Kontroleer: 3,65 + 1,35 = 5.', '5 = 5,00. Then 5,00 − 1,35 = 3,65. Check: 3,65 + 1,35 = 5.']),
    m(2, ['Skakel 2,4 l om na ml.', 'Convert 2,4 l to ml.'], '2 400 ml', ['240 ml', '24 000 ml', '2 004 ml'], ['1 l = 1 000 ml; 2,4 × 1 000 = 2 400.', '1 l = 1 000 ml; 2,4 × 1 000 = 2 400.']),
    m(2, ['Skakel 0,75 kl om na liter.', 'Convert 0,75 kl to litres.'], '750 l', ['75 l', '7 500 l', '7,5 l'], ['1 kl = 1 000 l; 0,75 × 1 000 = 750.', '1 kl = 1 000 l; 0,75 × 1 000 = 750.']),
    m(2, ['Appels kos R12,50 per kg. Wat kos 3 kg?', 'Apples cost R12,50 per kg. What do 3 kg cost?'], 'R37,50', ['R36,50', 'R15,50', 'R375,00'], ['3 × R12,50 = R12,50 + R12,50 + R12,50 = R37,50.', '3 × R12,50 = R12,50 + R12,50 + R12,50 = R37,50.'], 'red-apple'),
    m(2, ['3,2 ÷ 10 = ?', '3,2 ÷ 10 = ?'], '0,32', ['32', '0,032', '3,02'], ['Deel deur 10: die syfers skuif een plek regs. 3,2 word 0,32.', 'Divide by 10: the digits move one place to the right. 3,2 becomes 0,32.']),
    k(2, ['Watter lengte is dieselfde as 4,6 m?', 'Which length is the same as 4,6 m?'], ['460 cm', '460 cm'], [['46 cm', '46 cm'], ['4 600 cm', '4 600 cm'], ['406 cm', '406 cm']], ['4,6 × 100 = 460 cm.', '4,6 × 100 = 460 cm.']),
    m(3, ['12,4 + 3,6 = ?', '12,4 + 3,6 = ?'], '16', ['15,0', '12,76', '16,1'], ['Tiendes: 4 + 6 = 10 tiendes = 1 heel. Dan 12 + 3 + 1 = 16. Die antwoord is 16,0 oftewel 16.', 'Tenths: 4 + 6 = 10 tenths = 1 whole. Then 12 + 3 + 1 = 16. The answer is 16,0, or 16.']),
    m(3, ['ŉ Heining het 2,45 m, 1,8 m en 3,05 m draad nodig. Hoeveel meter altesaam?', 'A fence needs 2,45 m, 1,8 m and 3,05 m of wire. How many metres altogether?'], '7,3 m', ['6,3 m', '7,03 m', '8,3 m'], ['2,45 + 1,80 = 4,25; 4,25 + 3,05 = 7,30 = 7,3 m.', '2,45 + 1,80 = 4,25; 4,25 + 3,05 = 7,30 = 7,3 m.']),
    m(3, ['Hoeveel bly oor van ŉ 10 m rol draad nadat 7,3 m gebruik is?', 'How much is left of a 10 m roll of wire after 7,3 m is used?'], '2,7 m', ['3,7 m', '2,3 m', '2,07 m'], ['10,0 − 7,3 = 2,7. Kontroleer: 7,3 + 2,7 = 10.', '10,0 − 7,3 = 2,7. Check: 7,3 + 2,7 = 10.']),
    m(3, ['Brood kos R17,95 en melk R14,50. Jy betaal met R50. Hoeveel verander kry jy?', 'Bread costs R17,95 and milk R14,50. You pay with R50. How much change do you get?'], 'R17,55', ['R18,55', 'R17,45', 'R18,45'], ['R17,95 + R14,50 = R32,45; R50 − R32,45 = R17,55.', 'R17,95 + R14,50 = R32,45; R50 − R32,45 = R17,55.'], 'bread'),
    m(3, ['ŉ Bottel hou 0,75 l. Hoeveel ml in 4 bottels?', 'A bottle holds 0,75 l. How many ml in 4 bottles?'], '3 000 ml', ['300 ml', '3 750 ml', '30 000 ml'], ['0,75 l = 750 ml; 4 × 750 = 3 000 ml.', '0,75 l = 750 ml; 4 × 750 = 3 000 ml.']),
    m(3, ['ŉ Voetpad is 1,2 km lank. Thandi stap dit 3 keer. Hoeveel meter altesaam?', 'A path is 1,2 km long. Thandi walks it 3 times. How many metres altogether?'], '3 600 m', ['360 m', '36 000 m', '3 200 m'], ['1,2 km = 1 200 m; 3 × 1 200 = 3 600 m.', '1,2 km = 1 200 m; 3 × 1 200 = 3 600 m.']),
    k(4, ['Watter massa is die grootste?', 'Which mass is the greatest?'], ['0,9 kg', '0,9 kg'], [['850 g', '850 g'], ['0,095 kg', '0,095 kg'], ['89 g', '89 g']], ['Skakel alles om na gram: 0,9 kg = 900 g, 0,095 kg = 95 g. 900 is die grootste.', 'Convert everything to grams: 0,9 kg = 900 g, 0,095 kg = 95 g. 900 is the biggest.']),
    m(4, ['Watter skatting is die naaste aan 4,95 + 3,05 + 2,1?', 'Which estimate is closest to 4,95 + 3,05 + 2,1?'], '10', ['8', '12', '100'], ['Rond af: 5 + 3 + 2 = 10. (Die presiese antwoord is 10,1.)', 'Round: 5 + 3 + 2 = 10. (The exact answer is 10,1.)']),
    k(4, ['Sipho skryf 3,4 + 0,25 = 0,59. Wat het hy verkeerd gedoen?', 'Sipho writes 3,4 + 0,25 = 0,59. What did he do wrong?'], ['Hy het nie die kommas onder mekaar gestel nie en 34 + 25 bymekaar getel.', 'He did not line up the commas and just added 34 + 25.'], [['Hy moes afgetrek het.', 'He should have subtracted.'], ['Hy het vergeet om ŉ nul agter die antwoord te sit.', 'He forgot to put a zero after the answer.'], ['Sy antwoord is reg.', 'His answer is correct.']], ['3,4 = 3,40, so 3,40 + 0,25 = 3,65. Die antwoord kan nie kleiner as 3,4 wees nie.', '3,4 = 3,40, so 3,40 + 0,25 = 3,65. The answer cannot be smaller than 3,4.']),
    m(4, ['ŉ Skool koop 100 boeke teen R24,95 elk. Wat is die totaal?', 'A school buys 100 books at R24,95 each. What is the total?'], 'R2 495', ['R249,50', 'R24 950', 'R2 450'], ['× 100: die syfers skuif twee plekke. 24,95 × 100 = 2 495.', '× 100: the digits move two places. 24,95 × 100 = 2 495.'], 'shopping-bags'),
    m(4, ['Drie passasiers betaal elk R14,50 taxigeld en gee die drywer R50. Hoeveel verander kry hulle?', 'Three passengers each pay R14,50 taxi fare and give the driver R50. How much change do they get?'], 'R6,50', ['R7,50', 'R93,50', 'R5,50'], ['3 × R14,50 = R43,50; R50 − R43,50 = R6,50.', '3 × R14,50 = R43,50; R50 − R43,50 = R6,50.'], 'taxi'),
    m(4, ['Wat is 0,6 × 100 − 0,6 × 10?', 'What is 0,6 × 100 − 0,6 × 10?'], '54', ['5,4', '60', '0,54'], ['0,6 × 100 = 60 en 0,6 × 10 = 6; 60 − 6 = 54.', '0,6 × 100 = 60 and 0,6 × 10 = 6; 60 − 6 = 54.']),
    m(5, ['ŉ Tenk hou 1,5 kl. Elke dag word 125 l gebruik. Hoeveel liter is daar ná 4 dae oor?', 'A tank holds 1,5 kl. Each day 125 l is used. How many litres are left after 4 days?'], '1 000 l', ['1 375 l', '500 l', '1,0 l'], ['1,5 kl = 1 500 l. 4 × 125 = 500 l gebruik. 1 500 − 500 = 1 000 l.', '1,5 kl = 1 500 l. 4 × 125 = 500 l used. 1 500 − 500 = 1 000 l.']),
    m(5, ['ŉ Tou van 5 m word in stukke van 0,25 m gesny. Hoeveel stukke?', 'A rope of 5 m is cut into pieces of 0,25 m. How many pieces?'], '20', ['125', '12,5', '1,25'], ['0,25 m is ŉ kwart meter: 4 stukke per meter. 5 × 4 = 20.', '0,25 m is a quarter metre: 4 pieces per metre. 5 × 4 = 20.']),
    k(5, ['Watter een is NIE gelyk aan 2,5 kg nie?', 'Which one is NOT equal to 2,5 kg?'], ['250 g', '250 g'], [['2 500 g', '2 500 g'], ['2 kg 500 g', '2 kg 500 g'], ['2½ kg', '2½ kg']], ['2,5 kg = 2 500 g. Net 250 g is tien keer te min.', '2,5 kg = 2 500 g. Only 250 g is ten times too little.']),
  ],
};

// ================= 42 =================
const u42: Unit = {
  id: 'maths-percentages',
  title: B('Persentasies', 'Percentages'),
  blurb: B('Korting, toetspunte en pizza-stukke: alles in honderdstes.', 'Discounts, test marks and pizza slices: everything in hundredths.'),
  pic: 'hundred-points',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 3, subject: 'Mathematics', topic: 'Percentages' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Interpret, analyse and report data' }],
  pages: [
    {
      title: B('Per honderd', 'Per hundred'),
      text: B(
        'Persent beteken "per honderd". Dit is ŉ breuk met noemer 100 en ons skryf dit met die teken %.\n\n1% = 1/100 = 0,01.\nAs ŉ vierkant in 100 gelyke blokkies verdeel is en 35 is ingekleur, is 35% ingekleur: 35/100 = 0,35.\n\nDie hele ding is 100%. ŉ Persentasie laat ons dinge van verskillende groottes maklik vergelyk, want ons vergelyk altyd teen 100.',
        'Percent means "per hundred". It is a fraction with denominator 100 and we write it with the sign %.\n\n1% = 1/100 = 0,01.\nIf a square is split into 100 equal blocks and 35 are coloured, then 35% is coloured: 35/100 = 0,35.\n\nThe whole thing is 100%. A percentage lets us compare things of different sizes easily, because we always compare against 100.',
      ),
      diagram: {
        svg: PCT_GRID,
        parts: [
          { id: 'one', x: 308, y: 258, name: B('1 blokkie = 1%', '1 block = 1%'), info: B('Een van honderd gelyke blokkies is 1/100 = 0,01 = 1%.', 'One of a hundred equal blocks is 1/100 = 0,01 = 1%.') },
          { id: 'row', x: 200, y: 42, name: B('ŉ Ry = 10%', 'A row = 10%'), info: B('Tien blokkies is 10/100 = 1/10 = 0,1 = 10%.', 'Ten blocks is 10/100 = 1/10 = 0,1 = 10%.') },
          { id: 'shaded', x: 140, y: 114, name: B('Ingekleur = 35%', 'Coloured = 35%'), info: B('Drie volle rye en 5 blokkies: 35/100 = 0,35 = 35%.', 'Three full rows and 5 blocks: 35/100 = 0,35 = 35%.') },
          { id: 'rest', x: 220, y: 215, name: B('Nie ingekleur = 65%', 'Not coloured = 65%'), info: B('100% − 35% = 65%. Altesaam moet dit altyd 100% wees.', '100% − 35% = 65%. Together it must always make 100%.') },
          { id: 'whole', x: 80, y: 150, name: B('Die geheel = 100%', 'The whole = 100%'), info: B('Die hele vierkant is 100/100 = 1 = 100%.', 'The whole square is 100/100 = 1 = 100%.') },
        ],
      },
    },
    {
      title: B('Breuke, desimale en persentasies', 'Fractions, decimals and percentages'),
      text: B(
        'Dieselfde hoeveelheid kan op drie maniere geskryf word:\n• 1/2 = 0,5 = 50%\n• 1/4 = 0,25 = 25%\n• 3/4 = 0,75 = 75%\n• 1/10 = 0,1 = 10%\n\nOm ŉ breuk in ŉ persentasie te verander, maak die noemer 100: 3/5 = 60/100 = 60%. Van desimale breuk na persentasie: maal met 100; 0,35 = 35%. Dit is ook 1/8 = 0,125 = 12,5%.',
        'The same amount can be written in three ways:\n• 1/2 = 0,5 = 50%\n• 1/4 = 0,25 = 25%\n• 3/4 = 0,75 = 75%\n• 1/10 = 0,1 = 10%\n\nTo change a fraction to a percentage, make the denominator 100: 3/5 = 60/100 = 60%. From decimal to percentage: multiply by 100; 0,35 = 35%. Also 1/8 = 0,125 = 12,5%.',
      ),
      diagram: {
        svg: PCT_BAR,
        parts: [
          { id: 'ten', x: 47, y: 78, name: B('10%', '10%'), info: B('Een tiende van die staaf: 10/100 = 1/10.', 'One tenth of the bar: 10/100 = 1/10.') },
          { id: 'q1', x: 115, y: 145, name: B('25% = 1/4', '25% = 1/4'), info: B('Een kwart van die staaf, 0,25.', 'One quarter of the bar, 0,25.') },
          { id: 'half', x: 200, y: 145, name: B('50% = 1/2', '50% = 1/2'), info: B('Die helfte, 0,5.', 'The half, 0,5.') },
          { id: 'q3', x: 285, y: 145, name: B('75% = 3/4', '75% = 3/4'), info: B('Drie kwart, 0,75.', 'Three quarters, 0,75.') },
          { id: 'all', x: 370, y: 145, name: B('100% = 1 heel', '100% = 1 whole'), info: B('Die hele staaf, 1 oftewel 100/100.', 'The whole bar, 1 or 100/100.') },
        ],
      },
    },
    {
      title: B('Persentasie van ŉ getal', 'A percentage of an amount'),
      text: B(
        'Om ŉ persentasie van ŉ hoeveelheid te vind, gebruik die maklike maatstawwe:\n• 50% = ½: deel met 2.\n• 25% = ¼: deel met 4.\n• 10% = 1/10: deel met 10.\n\n25% van R300 = R300 ÷ 4 = R75.\n10% van 240 kg = 24 kg.\n\nAndere persentasies bou jy uit 10%: 5% is die helfte van 10%; 15% = 10% + 5%. 15% van 80: 10% = 8, 5% = 4, saam 12.',
        'To find a percentage of an amount, use the easy benchmarks:\n• 50% = ½: divide by 2.\n• 25% = ¼: divide by 4.\n• 10% = 1/10: divide by 10.\n\n25% of R300 = R300 ÷ 4 = R75.\n10% of 240 kg = 24 kg.\n\nOther percentages you build from 10%: 5% is half of 10%; 15% = 10% + 5%. 15% of 80: 10% = 8, 5% = 4, together 12.',
      ),
      pic: 'level-slider',
    },
    {
      title: B('Afslag en toetspunte', 'Discount and test marks'),
      text: B(
        'Afslag: ŉ hemp kos R240 met 15% afslag. 10% = R24, 5% = R12, dus 15% = R36 af. Verkoopprys: R240 − R36 = R204.\n\nToetspunt: 36 uit 40 leerders het geslaag. 36/40 = 9/10 = 90%.\nOf: 40 → 100 beteken × 2,5; 36 × 2,5 = 90.\n\nPasop: die afslag is altyd ŉ persentasie van die prys WAT JY VERLAAT. ŉ Tweede afslag word van die nuwe, laer prys bereken.',
        'Discount: a shirt costs R240 with 15% off. 10% = R24, 5% = R12, so 15% = R36 off. Sale price: R240 − R36 = R204.\n\nTest mark: 36 out of 40 learners passed. 36/40 = 9/10 = 90%.\nOr: 40 → 100 means × 2,5; 36 × 2,5 = 90.\n\nCareful: a discount is always a percentage of the price YOU START WITH. A second discount is worked out on the new, lower price.',
      ),
      pic: 'shopping-bags',
      fun: B('Die woord "persent" kom van Latyn "per centum": per honderd. ŉ Eeu het ook honderd jaar, en ŉ sent is een honderdste van ŉ rand!', 'The word "percent" comes from the Latin "per centum": per hundred. A century also has a hundred years, and a cent is one hundredth of a rand!'),
    },
  ],
  asks: [
    k(1, ['Wat beteken 1%?', 'What does 1% mean?'], ['Een uit elke honderd', 'One out of every hundred'], [['Een uit elke tien', 'One out of every ten'], ['Een uit elke duisend', 'One out of every thousand'], ['Een helfte', 'One half']], ['Persent is "per honderd": 1% = 1/100.', 'Percent is "per hundred": 1% = 1/100.']),
    m(1, ['50% van ŉ pizza is dieselfde as watter breuk?', '50% of a pizza is the same as which fraction?'], '1/2', ['1/5', '1/50', '2/5'], ['50/100 = 1/2.', '50/100 = 1/2.'], 'pizza'),
    m(1, ['Skryf 0,35 as ŉ persentasie.', 'Write 0,35 as a percentage.'], '35%', ['3,5%', '0,35%', '350%'], ['Maal met 100: 0,35 × 100 = 35%.', 'Multiply by 100: 0,35 × 100 = 35%.']),
    m(1, ['25% is dieselfde as watter breuk?', '25% is the same as which fraction?'], '1/4', ['1/25', '2/5', '1/2'], ['25/100 = 1/4.', '25/100 = 1/4.']),
    m(2, ['Skryf 3/5 as ŉ persentasie.', 'Write 3/5 as a percentage.'], '60%', ['35%', '30%', '53%'], ['Maak die noemer 100: 3/5 = 60/100 = 60%.', 'Make the denominator 100: 3/5 = 60/100 = 60%.']),
    m(2, ['Wat is 10% van 240 kg?', 'What is 10% of 240 kg?'], '24 kg', ['2,4 kg', '240 kg', '120 kg'], ['10% = 1/10; 240 ÷ 10 = 24.', '10% = 1/10; 240 ÷ 10 = 24.']),
    m(2, ['Wat is 25% van R300?', 'What is 25% of R300?'], 'R75', ['R25', 'R150', 'R100'], ['25% = ¼: R300 ÷ 4 = R75.', '25% = ¼: R300 ÷ 4 = R75.']),
    m(2, ['Skryf 75% as ŉ breuk in sy eenvoudigste vorm.', 'Write 75% as a fraction in simplest form.'], '3/4', ['7/5', '3/5', '1/75'], ['75/100 = 3/4 (deel albei met 25).', '75/100 = 3/4 (divide both by 25).']),
    m(2, ['Skryf 0,07 as ŉ persentasie.', 'Write 0,07 as a percentage.'], '7%', ['70%', '0,7%', '0,07%'], ['0,07 = 7/100 = 7%.', '0,07 = 7/100 = 7%.']),
    m(2, ['Skryf 1/10 as ŉ persentasie.', 'Write 1/10 as a percentage.'], '10%', ['1%', '110%', '0,1%'], ['1/10 = 10/100 = 10%.', '1/10 = 10/100 = 10%.']),
    m(3, ['Wat is 15% van 80?', 'What is 15% of 80?'], '12', ['15', '1,5', '65'], ['10% = 8; 5% = 4; 8 + 4 = 12.', '10% = 8; 5% = 4; 8 + 4 = 12.']),
    m(3, ['Skryf 1/8 as ŉ persentasie.', 'Write 1/8 as a percentage.'], '12,5%', ['18%', '8%', '1,25%'], ['1/8 = 0,125 = 12,5%. (Die helfte van 25%.)', '1/8 = 0,125 = 12,5%. (Half of 25%.)']),
    m(3, ['36 uit 40 leerders het geslaag. Watter persentasie het geslaag?', '36 out of 40 learners passed. What percentage passed?'], '90%', ['36%', '40%', '9%'], ['36/40 = 9/10 = 90%.', '36/40 = 9/10 = 90%.']),
    m(3, ['Wat is 50% van 86?', 'What is 50% of 86?'], '43', ['50', '86', '8,6'], ['50% is die helfte: 86 ÷ 2 = 43.', '50% is the half: 86 ÷ 2 = 43.']),
    m(3, ['Wat is 20% van R150?', 'What is 20% of R150?'], 'R30', ['R20', 'R15', 'R130'], ['10% = R15; 20% = 2 × R15 = R30.', '10% = R15; 20% = 2 × R15 = R30.']),
    m(3, ['Wat is 5% van 200?', 'What is 5% of 200?'], '10', ['5', '40', '100'], ['10% = 20; 5% is die helfte daarvan: 10.', '10% = 20; 5% is half of that: 10.']),
    m(4, ['ŉ Hemp kos R240 met 15% afslag. Wat is die verkoopprys?', 'A shirt costs R240 with a 15% discount. What is the sale price?'], 'R204', ['R225', 'R36', 'R276'], ['15% van R240 = R36. R240 − R36 = R204.', '15% of R240 = R36. R240 − R36 = R204.']),
    k(4, ['Watter een is groter: 3/8 of 40%?', 'Which is greater: 3/8 or 40%?'], ['40%', '40%'], [['3/8', '3/8'], ['Hulle is gelyk.', 'They are equal.'], ['Dit kan nie bepaal word nie.', 'It cannot be worked out.']], ['3/8 = 0,375 = 37,5%, en 37,5% < 40%.', '3/8 = 0,375 = 37,5%, and 37,5% < 40%.']),
    k(4, ['Winkel A verkoop ŉ jas vir R400 met 25% afslag; winkel B vir R350 met 10% afslag. Watter een is goedkoper?', 'Shop A sells a jacket for R400 with 25% off; shop B for R350 with 10% off. Which is cheaper?'], ['Winkel A (R300 teenoor R315)', 'Shop A (R300 against R315)'], [['Winkel B (R315 teenoor R300)', 'Shop B (R315 against R300)'], ['Albei kos dieselfde.', 'Both cost the same.'], ['Winkel B, want sy afslag is kleiner.', 'Shop B, because its discount is smaller.']], ['A: R400 − R100 = R300. B: R350 − R35 = R315.', 'A: R400 − R100 = R300. B: R350 − R35 = R315.']),
    m(4, ['In ŉ skool van 200 leerders is 45% seuns. Hoeveel meisies is daar?', 'In a school of 200 learners 45% are boys. How many girls are there?'], '110', ['90', '55', '45'], ['45% van 200 = 90 seuns; 200 − 90 = 110 meisies (55%).', '45% of 200 = 90 boys; 200 − 90 = 110 girls (55%).']),
    k(4, ['Lerato kry 18/25 vir wiskunde en 33/50 vir natuurwetenskap. In watter vak het sy beter gevaar?', 'Lerato scores 18/25 for maths and 33/50 for science. In which subject did she do better?'], ['Wiskunde (72% teenoor 66%)', 'Maths (72% against 66%)'], [['Natuurwetenskap (66% teenoor 72%)', 'Science (66% against 72%)'], ['Dieselfde persentasie', 'The same percentage'], ['Natuurwetenskap, want 33 is meer as 18', 'Science, because 33 is more than 18']], ['18/25 = 72/100; 33/50 = 66/100.', '18/25 = 72/100; 33/50 = 66/100.']),
    m(4, ['ŉ Toets het 20 vrae. Thabo kry 85%. Hoeveel het hy reg?', 'A test has 20 questions. Thabo gets 85%. How many did he get right?'], '17', ['15', '18', '85'], ['5% van 20 = 1; 85% = 17 (of 20 − 15% = 20 − 3).', '5% of 20 = 1; 85% = 17 (or 20 − 15% = 20 − 3).']),
    m(5, ['ŉ Jersie van R800 kry eers 25% afslag en dan nog 10% af van die verkoopprys. Wat is die finale prys?', 'A jersey of R800 first gets 25% off and then a further 10% off the sale price. What is the final price?'], 'R540', ['R520', 'R560', 'R600'], ['25% af: R800 − R200 = R600. Nog 10% van R600 = R60: R540. (Dit is nie 35% af nie, wat R520 sou wees.)', '25% off: R800 − R200 = R600. A further 10% of R600 = R60: R540. (This is not 35% off, which would be R520.)']),
    k(5, ['Is 50% van 80 groter as 80% van 50?', 'Is 50% of 80 greater than 80% of 50?'], ['Nee, albei is 40.', 'No, both are 40.'], [['Ja, 50% van 80 is 40 en 80% van 50 is 30.', 'Yes, 50% of 80 is 40 and 80% of 50 is 30.'], ['Nee, 80% van 50 is 45.', 'No, 80% of 50 is 45.'], ['Ja, want 80 > 50.', 'Yes, because 80 > 50.']], ['50% van 80 = 40; 80% van 50 = 40 (50 ÷ 10 × 8). Persentasies van getalle is verwisselbaar.', '50% of 80 = 40; 80% of 50 = 40 (50 ÷ 10 × 8). Percentages of numbers can be swapped.']),
    k(5, ['ŉ Prys styg met 10% en daal dan met 10%. Waar eindig dit as dit by R100 begin het?', 'A price rises by 10% and then falls by 10%. Where does it end if it started at R100?'], ['R99', 'R99'], [['R100', 'R100'], ['R101', 'R101'], ['R90', 'R90']], ['R100 + R10 = R110. 10% van R110 = R11. R110 − R11 = R99. Die tweede persentasie word van ŉ ander getal bereken.', 'R100 + R10 = R110. 10% of R110 = R11. R110 − R11 = R99. The second percentage is worked out on a different number.']),
  ],
};

// ================= 43 =================
const u43: Unit = {
  id: 'maths-ratio-rate',
  title: B('Verhouding, koers en proporsie', 'Ratio, rate and proportion'),
  blurb: B('Hoeveel botter vir 50 koppies suiker? Vergelyk, deel en skaal op.', 'How much butter for 50 cups of sugar? Compare, share and scale up.'),
  pic: 'balance-scale',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Mathematics', topic: 'Problem solving: sharing, grouping, comparing, ratio and rate' }, { grade: 5, term: 3, subject: 'Mathematics', topic: 'Problem solving: sharing, grouping, comparing, ratio and rate' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Problem solving: sharing, grouping, comparing, ratio and rate' }],
  pages: [
    {
      title: B('Wat is ŉ verhouding?', 'What is a ratio?'),
      text: B(
        'ŉ Verhouding vergelyk twee hoeveelhede van dieselfde soort. In ŉ groep is daar 3 seuns en 5 meisies: die verhouding seuns tot meisies is 3 : 5 (lees: "drie tot vyf").\n\nDie volgorde is belangrik: meisies tot seuns is 5 : 3.\n\nEen deel is ŉ gelyke blok. Die verhouding 3 : 5 beteken dat daar altesaam 3 + 5 = 8 dele is.',
        'A ratio compares two amounts of the same kind. In a group there are 3 boys and 5 girls: the ratio of boys to girls is 3 : 5 (read: "three to five").\n\nThe order matters: girls to boys is 5 : 3.\n\nOne part is an equal block. The ratio 3 : 5 means that there are 3 + 5 = 8 parts altogether.',
      ),
      diagram: {
        svg: RATIO_BAR,
        parts: [
          { id: 'boys', x: 100, y: 135, name: B('3 dele seuns', '3 parts boys'), info: B('Drie blou blokke is die seuns.', 'Three blue blocks are the boys.') },
          { id: 'girls', x: 260, y: 135, name: B('5 dele meisies', '5 parts girls'), info: B('Vyf pienk blokke is die meisies.', 'Five pink blocks are the girls.') },
          { id: 'one', x: 60, y: 60, name: B('Een deel', 'One part'), info: B('Een gelyke blok. As die groep 24 is, is een deel 24 ÷ 8 = 3 mense.', 'One equal block. If the group is 24, one part is 24 ÷ 8 = 3 people.') },
          { id: 'whole', x: 200, y: 205, name: B('Altesaam 8 dele', '8 parts altogether'), info: B('3 + 5 = 8. Die geheel is 24 mense, dus 8 dele van 3.', '3 + 5 = 8. The whole is 24 people, so 8 parts of 3.') },
        ],
      },
    },
    {
      title: B('Gelyke verhoudings en eenvoudigste vorm', 'Equal ratios and simplest form'),
      text: B(
        'Gelyke verhoudings kry jy deur albei getalle met dieselfde getal te vermenigvuldig of te deel. 2 : 3 = 4 : 6 = 6 : 9 = 20 : 30.\n\nDie eenvoudigste vorm kry jy as jy deel deur die grootste getal wat albei laat deel. 12 : 18: deel albei deur 6, dan kry jy 2 : 3.\n\nVerhoudings werk soos breuke: die verband tussen die twee hoeveelhede bly dieselfde.',
        'You get equal ratios by multiplying or dividing both numbers by the same number. 2 : 3 = 4 : 6 = 6 : 9 = 20 : 30.\n\nYou find the simplest form by dividing both by the biggest number that goes into both. 12 : 18: divide both by 6 and you get 2 : 3.\n\nRatios behave like fractions: the relationship between the two amounts stays the same.',
      ),
      pic: 'puzzle-piece',
    },
    {
      title: B('Deel in ŉ verhouding', 'Sharing in a ratio'),
      text: B(
        'Om ŉ hoeveelheid in ŉ verhouding te deel:\n1. Tel die dele bymekaar.\n2. Deel die hoeveelheid deur die aantal dele: dit is een deel.\n3. Maal met elke persoon se aantal dele.\n\nVoorbeeld: R90 in die verhouding 2 : 1. Dele: 3. Een deel: R90 ÷ 3 = R30. Eerste persoon: 2 × R30 = R60; die ander R30.\n\nKontroleer: R60 + R30 = R90.',
        'To share an amount in a ratio:\n1. Add up the parts.\n2. Divide the amount by the number of parts: this is one part.\n3. Multiply by each person\'s number of parts.\n\nExample: R90 in the ratio 2 : 1. Parts: 3. One part: R90 ÷ 3 = R30. First person: 2 × R30 = R60; the other R30.\n\nCheck: R60 + R30 = R90.',
      ),
      pic: 'money-bag',
    },
    {
      title: B('Koers: prys vir een', 'Rate: the price for one'),
      text: B(
        'ŉ Koers vergelyk twee verskillende soorte hoeveelhede, soos rand en kilogram. Die eenheidskoers is die waarde vir EEN.\n\n16 tafels kos R720. Een tafel: R720 ÷ 16 = R45. Dan kos 124 tafels 124 × R45 = R5 580.\n\nBeste koop? 5 kg vir R70 is R14 per kg; 2 kg vir R30 is R15 per kg. Die eerste is goedkoper per kg.\n\nSpoed is ook ŉ koers: 60 km per uur beteken 60 km in elke uur.',
        'A rate compares two different kinds of amounts, such as rand and kilograms. The unit rate is the value for ONE.\n\n16 tables cost R720. One table: R720 ÷ 16 = R45. Then 124 tables cost 124 × R45 = R5 580.\n\nBest buy? 5 kg for R70 is R14 per kg; 2 kg for R30 is R15 per kg. The first is cheaper per kg.\n\nSpeed is also a rate: 60 km per hour means 60 km in every hour.',
      ),
      diagram: {
        svg: DOUBLE_LINE,
        parts: [
          { id: 'a', x: 60, y: 100, name: B('2 koppies suiker', '2 cups of sugar'), info: B('Die begin: ¼ koppie botter vir 2 koppies suiker.', 'The start: ¼ cup of butter for 2 cups of sugar.') },
          { id: 'b', x: 140, y: 100, name: B('4 koppies suiker', '4 cups of sugar'), info: B('Dubbel: ½ koppie botter.', 'Double: ½ cup of butter.') },
          { id: 'c', x: 220, y: 100, name: B('6 koppies suiker', '6 cups of sugar'), info: B('Drie keer: ¾ koppie botter.', 'Three times: ¾ cup of butter.') },
          { id: 'd', x: 300, y: 200, name: B('Botter, onderste lyn', 'Butter, bottom line'), info: B('Elke lyn is ŉ aparte maat. Die pare is altyd verbind deur dieselfde faktor.', 'Each line is a separate measure. The pairs are always linked by the same factor.') },
        ],
      },
    },
    {
      title: B('Hoeveel keer soveel?', 'How many times as much?'),
      text: B(
        'Vergelyk met "keer soveel": Jurie koop 240 m draad. Dit is 15 keer soveel as Pieter. Pieter koop 240 ÷ 15 = 16 m.\n\nResepte skaal op: ¼ koppie botter vir elke 2 koppies suiker. Vir 50 koppies suiker is dit 50 ÷ 2 = 25 groepe: 25 × ¼ = 6¼ koppies botter.\n\nKaartskaal is ook ŉ verhouding: 1 cm op die kaart is 5 km in die werklikheid.',
        'Compare with "times as much": Jurie buys 240 m of wire. That is 15 times as much as Pieter. Pieter buys 240 ÷ 15 = 16 m.\n\nRecipes scale up: ¼ cup of butter for every 2 cups of sugar. For 50 cups of sugar that is 50 ÷ 2 = 25 groups: 25 × ¼ = 6¼ cups of butter.\n\nA map scale is also a ratio: 1 cm on the map is 5 km in real life.',
      ),
      pic: 'world-map',
    },
  ],
  asks: [
    m(1, ['In ŉ sak is daar 2 rooi en 3 blou albasters. Wat is die verhouding rooi tot blou?', 'A bag has 2 red and 3 blue marbles. What is the ratio of red to blue?'], '2 : 3', ['3 : 2', '2 : 5', '5 : 2'], ['Rooi eerste, blou tweede: 2 : 3.', 'Red first, blue second: 2 : 3.']),
    m(1, ['Skryf 4 : 6 in eenvoudigste vorm.', 'Write 4 : 6 in simplest form.'], '2 : 3', ['4 : 3', '1 : 2', '2 : 6'], ['Deel albei deur 2: 4 : 6 = 2 : 3.', 'Divide both by 2: 4 : 6 = 2 : 3.']),
    m(1, ['Watter verhouding is gelyk aan 2 : 3?', 'Which ratio is equal to 2 : 3?'], '6 : 9', ['6 : 8', '5 : 6', '3 : 4'], ['2 × 3 = 6 en 3 × 3 = 9.', '2 × 3 = 6 and 3 × 3 = 9.']),
    k(1, ['Wat is ŉ eenheidskoers?', 'What is a unit rate?'], ['Die prys of waarde vir een van iets', 'The price or value for one of something'], [['Die totale prys van alles', 'The total price of everything'], ['Die verskil tussen twee pryse', 'The difference between two prices'], ['Die grootste getal in die verhouding', 'The biggest number in the ratio']], ['Bv. R15 per kg is die prys vir 1 kg.', 'E.g. R15 per kg is the price for 1 kg.']),
    m(2, ['Skryf 12 : 18 in eenvoudigste vorm.', 'Write 12 : 18 in simplest form.'], '2 : 3', ['6 : 9', '3 : 2', '4 : 5'], ['Deel albei deur 6: 2 : 3. (6 : 9 is gelyk, maar nie eenvoudigste vorm nie.)', 'Divide both by 6: 2 : 3. (6 : 9 is equal, but not simplest form.)']),
    m(2, ['Seuns tot meisies is 3 : 5 in ŉ groep van 24. Hoeveel meisies?', 'Boys to girls is 3 : 5 in a group of 24. How many girls?'], '15', ['9', '5', '12'], ['8 dele; een deel is 24 ÷ 8 = 3. Meisies: 5 × 3 = 15.', '8 parts; one part is 24 ÷ 8 = 3. Girls: 5 × 3 = 15.']),
    m(2, ['Een boks lekkers kos R48. Wat kos 135 bokse?', 'One box of sweets costs R48. What do 135 boxes cost?'], 'R6 480', ['R648', 'R64 800', 'R6 380'], ['135 × 48 = 6 480 (100 × 48 = 4 800; 35 × 48 = 1 680).', '135 × 48 = 6 480 (100 × 48 = 4 800; 35 × 48 = 1 680).']),
    m(2, ['3 penne kos R12. Wat kos 1 pen?', '3 pens cost R12. What does 1 pen cost?'], 'R4', ['R9', 'R36', 'R15'], ['R12 ÷ 3 = R4.', 'R12 ÷ 3 = R4.']),
    m(2, ['ŉ Resep gebruik 2 koppies meel vir 12 muffins. Hoeveel koppies vir 30 muffins?', 'A recipe uses 2 cups of flour for 12 muffins. How many cups for 30 muffins?'], '5', ['4', '6', '10'], ['6 muffins per koppie. 30 ÷ 6 = 5 koppies.', '6 muffins per cup. 30 ÷ 6 = 5 cups.']),
    k(2, ['8 seuns en 12 meisies: wat is die verhouding seuns tot meisies in eenvoudigste vorm?', '8 boys and 12 girls: what is the ratio of boys to girls in simplest form?'], ['2 : 3', '2 : 3'], [['3 : 2', '3 : 2'], ['8 : 12', '8 : 12'], ['2 : 5', '2 : 5']], ['Deel albei deur 4.', 'Divide both by 4.']),
    m(3, ['16 tafels kos R720. Wat kos een tafel?', '16 tables cost R720. What does one table cost?'], 'R45', ['R4,50', 'R54', 'R11 520'], ['R720 ÷ 16 = R45.', 'R720 ÷ 16 = R45.']),
    m(3, ['Dieselfde tafels: wat kos 124 tafels?', 'The same tables: what do 124 tables cost?'], 'R5 580', ['R5 440', 'R6 480', 'R558'], ['124 × R45 = 100 × 45 + 24 × 45 = 4 500 + 1 080 = R5 580.', '124 × R45 = 100 × 45 + 24 × 45 = 4 500 + 1 080 = R5 580.']),
    m(3, ['Jurie koop 240 m draad, 15 keer soveel as Pieter. Hoeveel koop Pieter?', 'Jurie buys 240 m of wire, 15 times as much as Pieter. How much does Pieter buy?'], '16 m', ['225 m', '3 600 m', '255 m'], ['240 ÷ 15 = 16.', '240 ÷ 15 = 16.']),
    k(3, ['R90 word in die verhouding 2 : 1 gedeel. Hoeveel kry elkeen?', 'R90 is shared in the ratio 2 : 1. How much does each get?'], ['R60 en R30', 'R60 and R30'], [['R45 en R45', 'R45 and R45'], ['R88 en R2', 'R88 and R2'], ['R30 en R60 maar die eerste kry die kleinste', 'R30 and R60 but the first gets the smallest']], ['3 dele: R90 ÷ 3 = R30. 2 dele = R60.', '3 parts: R90 ÷ 3 = R30. 2 parts = R60.']),
    k(3, ['Watter is die beste koop?', 'Which is the best buy?'], ['5 kg vir R70', '5 kg for R70'], [['2 kg vir R30', '2 kg for R30'], ['Albei is dieselfde', 'Both are the same'], ['Dit hang van die winkel af', 'It depends on the shop']], ['R70 ÷ 5 = R14 per kg; R30 ÷ 2 = R15 per kg.', 'R70 ÷ 5 = R14 per kg; R30 ÷ 2 = R15 per kg.']),
    m(3, ['3 koppies rys is genoeg vir 5 mense. Hoeveel koppies vir 15 mense?', '3 cups of rice are enough for 5 people. How many cups for 15 people?'], '9', ['8', '10', '15'], ['15 is 3 keer 5, so 3 × 3 = 9 koppies.', '15 is 3 times 5, so 3 × 3 = 9 cups.']),
    m(4, ['¼ koppie botter vir elke 2 koppies suiker. Hoeveel botter vir 50 koppies suiker?', '¼ cup of butter for every 2 cups of sugar. How much butter for 50 cups of sugar?'], '6¼ koppies', ['12½ koppies', '25 koppies', '5 koppies'], ['25 groepe van 2 koppies; 25 × ¼ = 25/4 = 6¼.', '25 groups of 2 cups; 25 × ¼ = 25/4 = 6¼.']),
    m(4, ['Rooi en wit verf word gemeng 2 : 3. Hoeveel rooi verf in 20 l mengsel?', 'Red and white paint are mixed 2 : 3. How much red paint is in 20 l of mixture?'], '8 l', ['12 l', '4 l', '10 l'], ['5 dele; een deel is 4 l; rooi is 2 × 4 = 8 l.', '5 parts; one part is 4 l; red is 2 × 4 = 8 l.']),
    m(4, ['45 lekkers word in die verhouding 4 : 5 gedeel. Hoeveel kry die groter deel?', '45 sweets are shared in the ratio 4 : 5. How many does the bigger share get?'], '25', ['20', '36', '9'], ['9 dele; een deel is 5; 5 dele = 25 (en 4 dele = 20).', '9 parts; one part is 5; 5 parts = 25 (and 4 parts = 20).']),
    m(4, ['Op ŉ kaart is 1 cm gelyk aan 5 km. Twee dorpe is 3,5 cm op die kaart uitmekaar. Hoe ver is hulle werklik?', 'On a map 1 cm equals 5 km. Two towns are 3,5 cm apart on the map. How far apart are they really?'], '17,5 km', ['8,5 km', '15 km', '175 km'], ['3,5 × 5 = 15 + 2,5 = 17,5 km.', '3,5 × 5 = 15 + 2,5 = 17,5 km.']),
    m(4, ['ŉ Taxi: 4 passasiers betaal saam R60. Wat betaal 7 passasiers teen dieselfde koers?', 'A taxi: 4 passengers pay R60 together. What do 7 passengers pay at the same rate?'], 'R105', ['R90', 'R120', 'R420'], ['R60 ÷ 4 = R15 per persoon; 7 × R15 = R105.', 'R60 ÷ 4 = R15 per person; 7 × R15 = R105.'], 'taxi'),
    k(5, ['Sap A is 1 deel konsentraat tot 4 dele water. Sap B is 2 dele konsentraat tot 7 dele water. Watter een is sterker?', 'Juice A is 1 part concentrate to 4 parts water. Juice B is 2 parts concentrate to 7 parts water. Which is stronger?'], ['B (2 uit 9 is meer as 1 uit 5)', 'B (2 out of 9 is more than 1 out of 5)'], [['A (1 uit 5 is meer as 2 uit 9)', 'A (1 out of 5 is more than 2 out of 9)'], ['Albei is ewe sterk', 'Both are equally strong'], ['A, want 4 water is minder as 7 water', 'A, because 4 water is less than 7 water']], ['Konsentraat van die geheel: A = 1/5 = 0,2; B = 2/9 ≈ 0,22. B is sterker.', 'Concentrate out of the whole: A = 1/5 = 0,2; B = 2/9 ≈ 0,22. B is stronger.']),
    k(5, ['Daar is 6 meisies en 9 seuns. Sam sê die verhouding meisies tot almal is 2 : 3. Is hy reg?', 'There are 6 girls and 9 boys. Sam says the ratio of girls to everyone is 2 : 3. Is he right?'], ['Nee, dit is 6 : 15 = 2 : 5.', 'No, it is 6 : 15 = 2 : 5.'], [['Ja, 6 : 9 = 2 : 3.', 'Yes, 6 : 9 = 2 : 3.'], ['Nee, dit is 3 : 2.', 'No, it is 3 : 2.'], ['Nee, dit is 6 : 9.', 'No, it is 6 : 9.']], ['2 : 3 is meisies tot SEUNS. Almal is 15, dus 6 : 15 = 2 : 5.', '2 : 3 is girls to BOYS. Everyone is 15, so 6 : 15 = 2 : 5.']),
    m(5, ['A : B = 2 : 3 en B : C = 3 : 4. As A = 8, wat is C?', 'A : B = 2 : 3 and B : C = 3 : 4. If A = 8, what is C?'], '16', ['12', '20', '32'], ['A : B : C = 2 : 3 : 4. A is 4 keer een deel (2 × 4 = 8), so C = 4 × 4 = 16.', 'A : B : C = 2 : 3 : 4. A is 4 times one part (2 × 4 = 8), so C = 4 × 4 = 16.']),
  ],
};

// 44: sieve of Eratosthenes and a factor tree
const PRIMES_100 = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
const SIEVE = (() => {
  let s = '';
  for (let n = 1; n <= 100; n++) {
    const r = Math.floor((n - 1) / 10), c = (n - 1) % 10;
    const fill = n === 1 ? '#d9d9d9' : PRIMES_100.has(n) ? '#a9e5a9' : n === 49 || n === 91 ? '#ffc9a0' : '#ffffff';
    s += `<rect x="${60 + c * 28}" y="${10 + r * 28}" width="28" height="28" fill="${fill}" stroke="#777" stroke-width="1"/>`;
  }
  return s + `<rect x="60" y="10" width="280" height="280" fill="none" ${S}/>`;
})();
const TREE = (() => {
  const nodes: Array<[number, number, string]> = [[200, 40, BLUE], [140, 100, GRN], [260, 100, BLUE], [210, 170, GRN], [310, 170, BLUE], [270, 240, GRN], [350, 240, GRN]];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [4, 6]];
  let s = '';
  edges.forEach(([a, b]) => (s += line(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1])));
  nodes.forEach(([x, y, f]) => (s += circ(x, y, 20, f)));
  return s;
})();
// 45: thermometer and number line
const THERMO = (() => {
  let s = rect(180, 20, 40, 210, '#ffffff', 'rx="20"');
  s += rect(188, 170, 24, 60, '#ff8f8f', 'stroke-width="0"');
  s += circ(200, 252, 28, '#ff8f8f');
  s += rect(188, 170, 24, 8, '#ff8f8f', 'stroke-width="0"');
  for (let t = -10; t <= 11; t++) {
    const y = 130 - t * 10;
    s += line(220, y, t % 5 === 0 ? 245 : 232, y, 'stroke-width="1.5"');
  }
  s += line(150, 130, 250, 130, 'stroke="#d33" stroke-width="3"');
  return s;
})();
const NUMLINE = (() => {
  let s = line(20, 150, 380, 150, 'stroke-width="3"');
  for (let n = -10; n <= 10; n++) s += line(200 + n * 18, n === 0 ? 138 : 143, 200 + n * 18, n === 0 ? 162 : 157, n === 0 ? 'stroke-width="4"' : '');
  s += `<path d="M92 135 Q142 80 291 135" fill="none" stroke="#e0453a" stroke-width="3"/>`;
  s += circ(92, 150, 8, '#ff9b9b') + circ(290, 150, 8, '#9bd0ff');
  s += rect(25, 170, 150, 14, BLUE, 'rx="4"') + rect(225, 170, 150, 14, YEL, 'rx="4"');
  return s;
})();
// 46: balance scale for x + 5 = 12
const BALANCE = (() => {
  let s = poly('200,72 175,200 225,200', '#d9c7a5') + rect(140, 200, 120, 14, '#d9c7a5');
  s += poly('30,60 370,60 370,72 30,72', '#c9a56a');
  s += line(45, 72, 45, 175) + line(135, 72, 135, 175) + line(290, 72, 290, 175) + line(360, 72, 360, 175);
  s += rect(30, 175, 120, 10, '#c9a56a') + rect(275, 175, 115, 10, '#c9a56a');
  s += rect(55, 125, 45, 50, PUR);
  for (let i = 0; i < 5; i++) s += circ(112 + (i % 2) * 14, 168 - Math.floor(i / 2) * 14, 6, ORG);
  for (let i = 0; i < 12; i++) s += circ(305 + (i % 4) * 22, 167 - Math.floor(i / 4) * 17, 8, ORG);
  return s;
})();

// ================= 44 =================
const u44: Unit = {
  id: 'maths-primes-factors',
  title: B('Priemgetalle en priemfaktore', 'Prime numbers and prime factors'),
  blurb: B('Die boustene van alle getalle: breek enige getal in priemgetalle op.', 'The building blocks of all numbers: break any number into primes.'),
  pic: 'dna',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 1, subject: 'Mathematics', topic: 'Multiples and factors' }, { grade: 6, term: 3, subject: 'Mathematics', topic: 'Properties of whole numbers' }],
  pages: [
    {
      title: B('Priemgetalle en saamgestelde getalle', 'Prime and composite numbers'),
      text: B(
        'ŉ Priemgetal het presies twee faktore: 1 en homself. 7 is ŉ priemgetal (1 × 7). 9 is nie: 1, 3 en 9 deel in 9.\n\nŉ Getal met meer as twee faktore is ŉ saamgestelde getal: 9, 15, 21.\n\nDie getal 1 het net een faktor en is nie priem nie en nie saamgesteld nie. Die getal 2 is die enigste ewe priemgetal; elke ander ewe getal word ook deur 2 gedeel en kan dus nie priem wees nie.',
        'A prime number has exactly two factors: 1 and itself. 7 is a prime (1 × 7). 9 is not: 1, 3 and 9 divide into 9.\n\nA number with more than two factors is a composite number: 9, 15, 21.\n\nThe number 1 has only one factor and is neither prime nor composite. The number 2 is the only even prime; every other even number is also divisible by 2 and so cannot be prime.',
      ),
      pic: 'input-numbers',
    },
    {
      title: B('Die sif van Eratosthenes', 'The sieve of Eratosthenes'),
      text: B(
        'Om alle priemgetalle tot 100 te vind, skryf al die getalle neer. Skrap 1. Hou 2, skrap alle veelvoude van 2. Hou 3, skrap veelvoude van 3. Dan 5, dan 7. Wat oorbly, is priem.\n\nJy hoef net tot 7 te gaan, want 11 × 11 = 121 is al meer as 100.\n\nDaar is 25 priemgetalle onder 100. Pasop vir 49 (7 × 7) en 91 (7 × 13): dit lyk priem, maar is dit nie.',
        'To find all primes up to 100, write down all the numbers. Cross out 1. Keep 2, cross out all multiples of 2. Keep 3, cross out multiples of 3. Then 5, then 7. What is left is prime.\n\nYou only need to go up to 7, because 11 × 11 = 121 is already more than 100.\n\nThere are 25 primes below 100. Beware of 49 (7 × 7) and 91 (7 × 13): they look prime, but they are not.',
      ),
      diagram: {
        svg: SIEVE,
        parts: [
          { id: 'one', x: 74, y: 24, name: B('1', '1'), info: B('Nie priem en nie saamgestel nie: net een faktor.', 'Neither prime nor composite: only one factor.') },
          { id: 'two', x: 102, y: 24, name: B('2', '2'), info: B('Die kleinste en enigste ewe priemgetal.', 'The smallest and only even prime.') },
          { id: 'f49', x: 298, y: 136, name: B('49', '49'), info: B('7 × 7: nie priem nie, al is dit nie deur 2, 3 of 5 deelbaar nie.', '7 × 7: not prime, even though 2, 3 and 5 do not divide it.') },
          { id: 'f91', x: 74, y: 276, name: B('91', '91'), info: B('7 × 13: baie mense dink dis priem.', '7 × 13: many people think it is prime.') },
          { id: 'f97', x: 242, y: 276, name: B('97', '97'), info: B('Die grootste priemgetal onder 100.', 'The biggest prime below 100.') },
        ],
      },
    },
    {
      title: B('Faktorbome en priemfaktore', 'Factor trees and prime factors'),
      text: B(
        'Elke saamgestelde getal kan as ŉ produk van priemgetalle geskryf word, en net op een manier. Dit is sy priemfaktore.\n\nFaktorboom vir 84: 84 = 2 × 42; 42 = 2 × 21; 21 = 3 × 7. Hou aan tot elke tak priem is.\n\n84 = 2 × 2 × 3 × 7 = 2² × 3 × 7. Die klein 2 (eksponent) sê hoeveel keer die faktor voorkom. 360 = 2³ × 3² × 5.',
        'Every composite number can be written as a product of primes, and in only one way. These are its prime factors.\n\nFactor tree for 84: 84 = 2 × 42; 42 = 2 × 21; 21 = 3 × 7. Carry on until every branch is a prime.\n\n84 = 2 × 2 × 3 × 7 = 2² × 3 × 7. The small 2 (the exponent) tells how many times the factor appears. 360 = 2³ × 3² × 5.',
      ),
      diagram: {
        svg: TREE,
        parts: [
          { id: 'n84', x: 200, y: 40, name: B('84', '84'), info: B('Saamgestel: 84 = 2 × 42.', 'Composite: 84 = 2 × 42.') },
          { id: 'p2', x: 140, y: 100, name: B('2 (priem)', '2 (prime)'), info: B('Groen takke is priemgetalle: hier hou jy op.', 'Green branches are primes: you stop here.') },
          { id: 'n42', x: 260, y: 100, name: B('42', '42'), info: B('Saamgestel: 42 = 2 × 21.', 'Composite: 42 = 2 × 21.') },
          { id: 'n21', x: 310, y: 170, name: B('21', '21'), info: B('Saamgestel: 21 = 3 × 7.', 'Composite: 21 = 3 × 7.') },
          { id: 'p3', x: 270, y: 240, name: B('3 (priem)', '3 (prime)'), info: B('Priemgetal.', 'A prime.') },
          { id: 'p7', x: 350, y: 240, name: B('7 (priem)', '7 (prime)'), info: B('Priemgetal. Die priemfaktore van 84 is 2, 2, 3 en 7.', 'A prime. The prime factors of 84 are 2, 2, 3 and 7.') },
        ],
      },
    },
    {
      title: B('GGF en KGV met priemfaktore', 'HCF and LCM with prime factors'),
      text: B(
        'Priemfaktore wys vinnig die grootste gemene faktor (GGF) en kleinste gemene veelvoud (KGV).\n\n24 = 2 × 2 × 2 × 3 en 36 = 2 × 2 × 3 × 3.\n• GGF: neem die priemfaktore wat albei het: 2 × 2 × 3 = 12.\n• KGV: neem van elke priemgetal die grootste aantal: 2 × 2 × 2 × 3 × 3 = 72.\n\nToets: 12 × 6 = 72 en 36 × 2 = 72.',
        'Prime factors quickly show the highest common factor (HCF) and lowest common multiple (LCM).\n\n24 = 2 × 2 × 2 × 3 and 36 = 2 × 2 × 3 × 3.\n• HCF: take the prime factors they both have: 2 × 2 × 3 = 12.\n• LCM: take the most of each prime that appears: 2 × 2 × 2 × 3 × 3 = 72.\n\nCheck: 12 × 6 = 72 and 36 × 2 = 72.',
      ),
      pic: 'link',
      fun: B('Die grootste bekende priemgetal het meer as 40 miljoen syfers. Rekenaars soek nog steeds nuwe een, en dit is moeilik om sulke groot getalle in priemfaktore te breek. Dit beskerm jou bankdata aanlyn!', 'The biggest known prime has over 40 million digits. Computers still hunt for new ones, and it is very hard to break huge numbers into prime factors. That helps keep your banking safe online!'),
    },
  ],
  asks: [
    m(1, ['Watter een is die kleinste priemgetal?', 'Which is the smallest prime number?'], '2', ['1', '3', '0'], ['2 het presies twee faktore: 1 en 2. Die getal 1 het net een.', '2 has exactly two factors: 1 and 2. The number 1 has only one.']),
    m(1, ['Watter een is ŉ priemgetal?', 'Which one is a prime number?'], '17', ['9', '15', '21'], ['17 = 1 × 17 is die enigste manier. 9 = 3 × 3, 15 = 3 × 5, 21 = 3 × 7.', '17 = 1 × 17 is the only way. 9 = 3 × 3, 15 = 3 × 5, 21 = 3 × 7.']),
    k(1, ['Hoeveel faktore het ŉ priemgetal?', 'How many factors does a prime number have?'], ['Presies twee', 'Exactly two'], [['Net een', 'Only one'], ['Presies drie', 'Exactly three'], ['Enige aantal', 'Any number']], ['1 en homself.', '1 and itself.']),
    m(1, ['Watter een is die enigste ewe priemgetal?', 'Which is the only even prime number?'], '2', ['4', '6', '8'], ['Elke ander ewe getal word deur 2 gedeel, so het meer as twee faktore.', 'Every other even number is divisible by 2, so has more than two factors.']),
    k(2, ['Watter lys bevat presies al die priemgetalle tussen 20 en 40?', 'Which list has exactly all the primes between 20 and 40?'], ['23, 29, 31, 37', '23, 29, 31, 37'], [['21, 23, 29, 31, 37', '21, 23, 29, 31, 37'], ['23, 27, 29, 31', '23, 27, 29, 31'], ['23, 29, 31, 33, 37', '23, 29, 31, 33, 37']], ['21 = 3 × 7, 27 = 3 × 9 en 33 = 3 × 11 is saamgestel.', '21 = 3 × 7, 27 = 3 × 9 and 33 = 3 × 11 are composite.']),
    k(2, ['Is 91 ŉ priemgetal?', 'Is 91 a prime number?'], ['Nee, 91 = 7 × 13', 'No, 91 = 7 × 13'], [['Ja, want dit is nie deur 2, 3 of 5 deelbaar nie', 'Yes, because 2, 3 and 5 do not divide it'], ['Ja, want dit is onewe', 'Yes, because it is odd'], ['Nee, want dit is deur 9 deelbaar', 'No, because it is divisible by 9']], ['7 × 13 = 91, so 91 het meer as twee faktore.', '7 × 13 = 91, so 91 has more than two factors.']),
    k(2, ['Watter een is ŉ saamgestelde getal?', 'Which is a composite number?'], ['51', '51'], [['47', '47'], ['53', '53'], ['59', '59']], ['51 = 3 × 17. (Syfersom 5 + 1 = 6 is deur 3 deelbaar.)', '51 = 3 × 17. (Digit sum 5 + 1 = 6 is divisible by 3.)']),
    m(2, ['Watter getal het priemfaktore 2 × 2 × 3 × 7?', 'Which number has prime factors 2 × 2 × 3 × 7?'], '84', ['42', '168', '28'], ['2 × 2 = 4; 4 × 3 = 12; 12 × 7 = 84.', '2 × 2 = 4; 4 × 3 = 12; 12 × 7 = 84.']),
    m(2, ['Hoeveel priemgetalle is daar onder 30?', 'How many prime numbers are there below 30?'], '10', ['9', '11', '15'], ['2, 3, 5, 7, 11, 13, 17, 19, 23, 29: tien.', '2, 3, 5, 7, 11, 13, 17, 19, 23, 29: ten.']),
    k(2, ['Waarom is 1 nie ŉ priemgetal nie?', 'Why is 1 not a prime number?'], ['Dit het net een faktor, nie twee nie', 'It has only one factor, not two'], [['Dit is te klein', 'It is too small'], ['Dit is ŉ ewe getal', 'It is an even number'], ['Dit kan nie gedeel word nie', 'It cannot be divided']], ['ŉ Priemgetal moet presies twee verskillende faktore hê.', 'A prime must have exactly two different factors.']),
    m(3, ['Wat is die priemfaktorisering van 84?', 'What is the prime factorisation of 84?'], '2² × 3 × 7', ['2 × 6 × 7', '4 × 21', '2 × 3 × 14'], ['84 = 2 × 2 × 3 × 7 = 2² × 3 × 7. Die ander lyste het saamgestelde faktore (6, 4, 21, 14).', '84 = 2 × 2 × 3 × 7 = 2² × 3 × 7. The other lists have composite factors (6, 4, 21, 14).']),
    m(3, ['Wat is die priemfaktorisering van 360?', 'What is the prime factorisation of 360?'], '2³ × 3² × 5', ['2² × 3 × 5 × 6', '2³ × 3 × 5²', '2 × 3 × 5 × 12'], ['360 = 8 × 45 = 2 × 2 × 2 × 3 × 3 × 5.', '360 = 8 × 45 = 2 × 2 × 2 × 3 × 3 × 5.']),
    m(3, ['Die GGF van 24 en 36 is?', 'The HCF of 24 and 36 is?'], '12', ['6', '72', '4'], ['24 = 2³ × 3; 36 = 2² × 3²; gemeen: 2² × 3 = 12.', '24 = 2³ × 3; 36 = 2² × 3²; in common: 2² × 3 = 12.']),
    m(3, ['Wat is die priemfaktorisering van 60?', 'What is the prime factorisation of 60?'], '2² × 3 × 5', ['2 × 30', '6 × 10', '2 × 3 × 10'], ['60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. Die ander het saamgestelde faktore.', '60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5. The others have composite factors.']),
    m(3, ['Watter getal is 2 × 2 × 3 × 3 × 5?', 'Which number is 2 × 2 × 3 × 3 × 5?'], '180', ['90', '60', '360'], ['4 × 9 = 36; 36 × 5 = 180.', '4 × 9 = 36; 36 × 5 = 180.']),
    m(3, ['Watter getal het slegs 2, 3 en 5 as priemfaktore, elk een keer?', 'Which number has only 2, 3 and 5 as prime factors, each once?'], '30', ['10', '60', '15'], ['2 × 3 × 5 = 30.', '2 × 3 × 5 = 30.']),
    k(4, ['ŉ Leerder sê alle onewe getalle is priem. Watter getal wys dat hy verkeerd is?', 'A learner says all odd numbers are prime. Which number shows he is wrong?'], ['9', '9'], [['7', '7'], ['11', '11'], ['2', '2']], ['9 = 3 × 3 is onewe maar saamgestel. 7 en 11 is priem; 2 is ewe.', '9 = 3 × 3 is odd but composite. 7 and 11 are prime; 2 is even.']),
    m(4, ['Die KGV van 6 en 8 is?', 'The LCM of 6 and 8 is?'], '24', ['48', '12', '2'], ['6 = 2 × 3; 8 = 2³. KGV = 2³ × 3 = 24.', '6 = 2 × 3; 8 = 2³. LCM = 2³ × 3 = 24.']),
    m(4, ['Die GGF van 18 en 30 is?', 'The HCF of 18 and 30 is?'], '6', ['3', '9', '90'], ['18 = 2 × 3²; 30 = 2 × 3 × 5; gemeen: 2 × 3 = 6.', '18 = 2 × 3²; 30 = 2 × 3 × 5; in common: 2 × 3 = 6.']),
    k(4, ['Watter twee opeenvolgende getalle is albei priem?', 'Which two consecutive numbers are both prime?'], ['2 en 3', '2 and 3'], [['3 en 4', '3 and 4'], ['7 en 8', '7 and 8'], ['13 en 14', '13 and 14']], ['Van twee opeenvolgende getalle is een altyd ewe; die enigste ewe priem is 2.', 'Of two consecutive numbers one is always even; the only even prime is 2.']),
    m(4, ['Hoeveel priemgetalle is daar tussen 50 en 60?', 'How many primes are there between 50 and 60?'], '2', ['1', '3', '4'], ['53 en 59. (51 = 3 × 17, 57 = 3 × 19, ander is ewe of eindig op 5.)', '53 and 59. (51 = 3 × 17, 57 = 3 × 19, the rest are even or end in 5.)']),
    m(5, ['Die KGV van 12 en 18 is?', 'The LCM of 12 and 18 is?'], '36', ['216', '6', '72'], ['12 = 2² × 3; 18 = 2 × 3²; KGV = 2² × 3² = 36.', '12 = 2² × 3; 18 = 2 × 3²; LCM = 2² × 3² = 36.']),
    m(5, ['36 = 2² × 3². Hoeveel faktore het 36?', '36 = 2² × 3². How many factors does 36 have?'], '9', ['4', '6', '36'], ['1, 2, 3, 4, 6, 9, 12, 18, 36. (Eksponente + 1 vermenigvuldig: 3 × 3 = 9.)', '1, 2, 3, 4, 6, 9, 12, 18, 36. (Add 1 to each exponent and multiply: 3 × 3 = 9.)']),
    k(5, ['Waar of vals: Die produk van twee verskillende priemgetalle is altyd onewe.', 'True or false: The product of two different primes is always odd.'], ['Vals: 2 × 7 = 14 is ewe', 'False: 2 × 7 = 14 is even'], [['Waar: priemgetalle is onewe', 'True: primes are odd'], ['Waar: want 3 × 5 = 15', 'True: because 3 × 5 = 15'], ['Vals: 3 × 5 = 16', 'False: 3 × 5 = 16']], ['2 is ŉ priemgetal en dit is ewe; enige produk met 2 is ewe.', '2 is a prime and it is even; any product with 2 is even.']),
  ],
};

// ================= 45 =================
const u45: Unit = {
  id: 'maths-negative-numbers',
  title: B('Negatiewe getalle', 'Negative numbers'),
  blurb: B('Kouer as nul: koue Karoo-oggende, diepe myne en kelderverdiepings.', 'Colder than zero: icy Karoo mornings, deep mines and basement floors.'),
  pic: 'thermometer',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 3, subject: 'Mathematics', topic: 'Temperature' }],
  pages: [
    {
      title: B('Onder nul', 'Below zero'),
      text: B(
        'Sommige dinge gaan onder nul: koue oggende, diep water, ŉ kelder, skuld.\n\nIn Sutherland in die Karoo kan dit in die winter -4 °C wees. Dit lees ons "negatief vier grade" of "vier grade onder nul". Op ŉ termometer is nul die vriespunt van water.\n\nGetalle onder nul het ŉ minusteken (−) en heet negatiewe getalle. Getalle bo nul is positief.',
        'Some things go below zero: cold mornings, deep water, a basement, debt.\n\nIn Sutherland in the Karoo it can be -4 °C in winter. We read this "negative four degrees" or "four degrees below zero". On a thermometer, zero is the freezing point of water.\n\nNumbers below zero have a minus sign (−) and are called negative numbers. Numbers above zero are positive.',
      ),
      diagram: {
        svg: THERMO,
        parts: [
          { id: 'above', x: 200, y: 70, name: B('Bo nul', 'Above zero'), info: B('Positiewe temperature: hoe hoër, hoe warmer.', 'Positive temperatures: the higher, the warmer.') },
          { id: 'zero', x: 252, y: 130, name: B('Nul (0 °C)', 'Zero (0 °C)'), info: B('Die vriespunt van water. Die draaipunt tussen positief en negatief.', 'The freezing point of water. The turning point between positive and negative.') },
          { id: 'level', x: 200, y: 172, name: B('-4 °C', '-4 °C'), info: B('Die vloeistof staan vier grade onder nul: ŉ koue winteroggend in Sutherland.', 'The liquid is four degrees below zero: a cold winter morning in Sutherland.') },
          { id: 'below', x: 200, y: 215, name: B('Onder nul', 'Below zero'), info: B('Negatiewe temperature: hoe laer, hoe kouer.', 'Negative temperatures: the lower, the colder.') },
        ],
      },
      fun: B('Die laagste temperatuur wat ooit in Suid-Afrika aangeteken is, is omtrent −19 °C, by Buffelsfontein in die Oos-Kaap in 1961. Amper so koud soos ŉ huisvrieskas!', 'The lowest temperature ever recorded in South Africa is about −19 °C, at Buffelsfontein in the Eastern Cape in 1961. Almost as cold as a home freezer!'),
    },
    {
      title: B('Die getallelyn', 'The number line'),
      text: B(
        'Op die getallelyn staan nul in die middel. Positiewe getalle is regs, negatiewe links.\n\nHoe verder links, hoe kleiner die getal. Dus −7 < −2, want −7 lê links van −2. Dit is soos kouer en warmer: −7 °C is kouer as −2 °C.\n\nOrden: −15, −8, −1, 0, 3 (van klein na groot).\n\nPasop: −9 lyk groot, maar is KLEINER as −2.',
        'On the number line zero is in the middle. Positive numbers are to the right, negative numbers to the left.\n\nThe further left, the smaller the number. So −7 < −2, because −7 lies to the left of −2. It is like colder and warmer: −7 °C is colder than −2 °C.\n\nOrder: −15, −8, −1, 0, 3 (from small to large).\n\nBeware: −9 looks big, but is SMALLER than −2.',
      ),
      diagram: {
        svg: NUMLINE,
        parts: [
          { id: 'neg', x: 100, y: 177, name: B('Negatiewe kant', 'Negative side'), info: B('Links van nul: kleiner as nul.', 'Left of zero: smaller than zero.') },
          { id: 'zero', x: 200, y: 150, name: B('Nul', 'Zero'), info: B('Nie positief en nie negatief nie.', 'Neither positive nor negative.') },
          { id: 'pos', x: 300, y: 177, name: B('Positiewe kant', 'Positive side'), info: B('Regs van nul: groter as nul.', 'Right of zero: greater than zero.') },
          { id: 'm6', x: 92, y: 150, name: B('−6', '−6'), info: B('Ses plekke links van nul.', 'Six places left of zero.') },
          { id: 'p5', x: 290, y: 150, name: B('5', '5'), info: B('Vyf plekke regs van nul.', 'Five places right of zero.') },
          { id: 'dist', x: 191, y: 100, name: B('Afstand = 11', 'Distance = 11'), info: B('Van −6 tot 0 is 6 stappe, van 0 tot 5 nog 5: 6 + 5 = 11.', 'From −6 to 0 is 6 steps, from 0 to 5 another 5: 6 + 5 = 11.') },
        ],
      },
    },
    {
      title: B('Bereken oor nul', 'Calculating across zero'),
      text: B(
        'Optel is beweeg na regs; aftrek na links op die getallelyn.\n• −4 + 9: begin by −4, 9 stappe regs → 5.\n• 5 − 8: begin by 5, 8 stappe links → −3.\n\nAfstand tussen twee getalle: tel die stappe van die een tot die ander. Van −6 tot 5 is dit 6 + 5 = 11.\n\nŉ Hysbak gaan van kelder −2 op na verdieping 6: 2 + 6 = 8 verdiepings.',
        'Adding is moving right; subtracting is moving left on the number line.\n• −4 + 9: start at −4, 9 steps right → 5.\n• 5 − 8: start at 5, 8 steps left → −3.\n\nDistance between two numbers: count the steps from one to the other. From −6 to 5 it is 6 + 5 = 11.\n\nA lift goes from basement −2 up to floor 6: 2 + 6 = 8 floors.',
      ),
      pic: 'elevator',
    },
    {
      title: B('Verandering en verskil', 'Change and difference'),
      text: B(
        'ŉ Temperatuur kan styg of daal. 3 °C daal tot −6 °C: dit is 9 grade se verandering (3 grade tot nul, 6 daarna).\n\nŉ Duiker op −12 m swem 5 m op: −12 + 5 = −7 m.\n\nGeld: ŉ Bankrekening met −R150 (oortrokke) en ŉ deposito van R400: −150 + 400 = R250.\n\nVerskil tussen die hoogste en laagste temperatuur: 14 − (−5) = 19 grade.',
        'A temperature can rise or fall. 3 °C falls to −6 °C: that is 9 degrees of change (3 degrees to zero, 6 beyond).\n\nA diver at −12 m swims up 5 m: −12 + 5 = −7 m.\n\nMoney: a bank account with −R150 (overdrawn) and a deposit of R400: −150 + 400 = R250.\n\nDifference between the highest and lowest temperature: 14 − (−5) = 19 degrees.',
      ),
      pic: 'snowflake',
    },
  ],
  asks: [
    m(1, ['Watter getal is kleiner: −7 of −2?', 'Which number is smaller: −7 or −2?'], '−7', ['−2', '0', '2'], ['−7 lê verder links op die getallelyn.', '−7 lies further left on the number line.']),
    k(1, ['Watter temperatuur is die koudste?', 'Which temperature is the coldest?'], ['−5 °C', '−5 °C'], [['0 °C', '0 °C'], ['3 °C', '3 °C'], ['−2 °C', '−2 °C']], ['Hoe verder onder nul, hoe kouer.', 'The further below zero, the colder.']),
    m(1, ['Watter getal kom net links van 0 op die getallelyn?', 'Which number comes just left of 0 on the number line?'], '−1', ['1', '−10', '0,1'], ['Een stap links van nul is −1.', 'One step left of zero is −1.']),
    k(1, ['Wat beteken −4 °C?', 'What does −4 °C mean?'], ['Vier grade onder nul', 'Four degrees below zero'], [['Vier grade bo nul', 'Four degrees above zero'], ['Nul grade', 'Zero degrees'], ['Veertig grade', 'Forty degrees']], ['Die minusteken sê dis onder nul.', 'The minus sign says it is below zero.']),
    k(2, ['Orden van klein na groot: −8, 3, −1, 0, −15.', 'Order from small to large: −8, 3, −1, 0, −15.'], ['−15, −8, −1, 0, 3', '−15, −8, −1, 0, 3'], [['−1, −8, −15, 0, 3', '−1, −8, −15, 0, 3'], ['0, −1, 3, −8, −15', '0, −1, 3, −8, −15'], ['3, 0, −1, −8, −15', '3, 0, −1, −8, −15']], ['Links is kleiner: −15 is heel links, 3 heel regs.', 'Left is smaller: −15 is far left, 3 is far right.']),
    m(2, ['By dagbreek is dit −4 °C. Dit word 9 grade warmer. Hoeveel is dit nou?', 'At dawn it is −4 °C. It warms by 9 degrees. What is it now?'], '5 °C', ['−13 °C', '−5 °C', '13 °C'], ['−4 + 9: 4 stappe tot nul, 5 stappe verder: 5.', '−4 + 9: 4 steps to zero, 5 steps more: 5.']),
    m(2, ['Hoe ver is dit van −6 tot 5 op die getallelyn?', 'How far is it from −6 to 5 on the number line?'], '11', ['1', '9', '30'], ['6 stappe tot nul en 5 stappe verder: 11.', '6 steps to zero and 5 steps more: 11.']),
    m(2, ['ŉ Hysbak gaan van kelder −2 op na verdieping 6. Hoeveel verdiepings?', 'A lift goes from basement −2 up to floor 6. How many floors?'], '8', ['4', '6', '3'], ['2 verdiepings tot grondvlak (0) en 6 verder: 8.', '2 floors to ground level (0) and 6 more: 8.'], 'elevator'),
    m(2, ['Wat is 2 minder as 0?', 'What is 2 less than 0?'], '−2', ['2', '0', '−20'], ['Twee stappe links van nul: −2.', 'Two steps left of zero: −2.']),
    k(2, ['Watter van hierdie is groter as −3?', 'Which of these is greater than −3?'], ['−1', '−1'], [['−5', '−5'], ['−3', '−3'], ['−10', '−10']], ['−1 lê regs van −3.', '−1 lies right of −3.']),
    m(3, ['5 − 8 = ?', '5 − 8 = ?'], '−3', ['3', '−13', '13'], ['5 stappe tot nul, nog 3 links: −3.', '5 steps to zero, 3 more to the left: −3.']),
    m(3, ['−2 + 7 = ?', '−2 + 7 = ?'], '5', ['−5', '9', '−9'], ['2 stappe tot nul en 5 verder regs: 5.', '2 steps to zero and 5 more to the right: 5.']),
    m(3, ['Die temperatuur daal van 3 °C na −6 °C. Met hoeveel grade het dit gedaal?', 'The temperature falls from 3 °C to −6 °C. By how many degrees did it fall?'], '9', ['3', '6', '−3'], ['3 grade tot 0 en 6 daarna: 9 grade.', '3 degrees to 0 and 6 beyond: 9 degrees.']),
    m(3, ['ŉ Duiker is by −12 m en swem 5 m op. Waar is hy nou?', 'A diver is at −12 m and swims up 5 m. Where is he now?'], '−7 m', ['−17 m', '7 m', '−5 m'], ['Op beteken regs: −12 + 5 = −7.', 'Up means right: −12 + 5 = −7.']),
    k(3, ['Watter een is warmer: −20 °C of −2 °C?', 'Which is warmer: −20 °C or −2 °C?'], ['−2 °C', '−2 °C'], [['−20 °C', '−20 °C'], ['Hulle is ewe warm', 'They are equally warm'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['−2 is nader aan nul en dus warmer.', '−2 is closer to zero and so warmer.']),
    m(3, ['Wat is 4 minder as −1?', 'What is 4 less than −1?'], '−5', ['3', '−3', '5'], ['4 stappe links van −1 is −5.', '4 steps left of −1 is −5.']),
    m(4, ['ŉ Bankrekening staan op −R150. Daar word R400 gestort. Hoeveel is daar nou?', 'A bank account stands at −R150. R400 is deposited. How much is there now?'], 'R250', ['R550', '−R250', 'R150'], ['−150 + 400: 150 betaal die skuld af, 250 bly oor.', '−150 + 400: 150 pays the debt, 250 is left.']),
    m(4, ['Hoogste temperatuur 14 °C, laagste −5 °C. Wat is die verskil?', 'Highest temperature 14 °C, lowest −5 °C. What is the difference?'], '19 °C', ['9 °C', '−19 °C', '14 °C'], ['5 grade tot nul en 14 daarna: 19.', '5 degrees to zero and 14 beyond: 19.']),
    k(4, ['Watter paar getalle is die verste van mekaar af?', 'Which pair of numbers is furthest apart?'], ['−9 en 2', '−9 and 2'], [['−4 en 6', '−4 and 6'], ['−1 en 8', '−1 and 8'], ['0 en −10', '0 and −10']], ['Afstande: 11, 10, 9, 10. Die grootste is 11.', 'Distances: 11, 10, 9, 10. The biggest is 11.']),
    m(4, ['Die temperatuur is 7 °C en daal 4 grade elke uur vir 3 uur. Wat is dit toe?', 'The temperature is 7 °C and falls 4 degrees every hour for 3 hours. What is it then?'], '−5 °C', ['−12 °C', '5 °C', '−3 °C'], ['3 × 4 = 12 grade daal; 7 − 12 = −5.', '3 × 4 = 12 degrees fall; 7 − 12 = −5.']),
    m(4, ['Ek is 4 meer as −7. Wat is 2 meer as ek?', 'I am 4 more than −7. What is 2 more than me?'], '−1', ['−5', '1', '−3'], ['−7 + 4 = −3; −3 + 2 = −1.', '−7 + 4 = −3; −3 + 2 = −1.']),
    k(5, ['Lerato sê −9 is groter as −2 omdat 9 groter is as 2. Wat is die fout?', 'Lerato says −9 is greater than −2 because 9 is greater than 2. What is the mistake?'], ['Onder nul is die getal met die grootste syfer die kleinste, want dit lê verder links.', 'Below zero the number with the bigger digit is the smaller, because it lies further left.'], [['Sy het reg: −9 is groter.', 'She is right: −9 is greater.'], ['Negatiewe getalle kan nie vergelyk word nie.', 'Negative numbers cannot be compared.'], ['−9 en −2 is gelyk.', '−9 and −2 are equal.']], ['−9 is 9 grade onder nul, −2 net 2 onder nul. −9 < −2.', '−9 is 9 degrees below zero, −2 just 2 below. −9 < −2.']),
    k(5, ['ŉ Hysbak begin op verdieping 3, gaan 7 verdiepings af en dan 4 op. Waar is dit nou?', 'A lift starts on floor 3, goes down 7 floors and then up 4. Where is it now?'], ['Grondvlak (0)', 'Ground floor (0)'], [['Verdieping 8', 'Floor 8'], ['Kelder −4', 'Basement −4'], ['Verdieping 14', 'Floor 14']], ['3 − 7 = −4; −4 + 4 = 0: grondvlak.', '3 − 7 = −4; −4 + 4 = 0: ground floor.']),
    m(5, ['Wat is die verskil tussen −8 °C en 12 °C?', 'What is the difference between −8 °C and 12 °C?'], '20 °C', ['4 °C', '−4 °C', '10 °C'], ['8 grade tot nul en 12 daarna: 20.', '8 degrees to zero and 12 beyond: 20.']),
  ],
};

// 47: dot squares and a 3 × 3 × 3 cube
const DOT_SQUARES = (() => {
  let s = '';
  [20, 70, 150, 270].forEach((x0, idx) => {
    const n = idx + 1;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += circ(x0 + i * 24, 270 - j * 24, 8, i === n - 1 || j === n - 1 ? ORG : BLUE);
  });
  return s;
})();
const CUBE3 = (() => {
  let s = poly('60,130 100,100 220,100 180,130', '#e8f3ff') + poly('180,130 220,100 220,220 180,250', '#c5defa') + rect(60, 130, 120, 120, BLUE);
  [100, 140].forEach((x) => (s += line(x, 130, x, 250, thin)));
  [170, 210].forEach((y) => (s += line(60, y, 180, y, thin)));
  [1, 2].forEach((j) => {
    s += line(60 + (40 / 3) * j, 130 - 10 * j, 180 + (40 / 3) * j, 130 - 10 * j, thin);
    s += line(180 + (40 / 3) * j, 130 - 10 * j, 180 + (40 / 3) * j, 250 - 10 * j, thin);
  });
  [1, 2].forEach((i) => (s += line(180, 130 + 40 * i, 220, 100 + 40 * i, thin)));
  s += rect(270, 190, 40, 40, ORG) + poly('270,190 290,175 330,175 310,190', '#ffe7cf') + poly('310,190 330,175 330,215 310,230', '#ffc48c');
  return s;
})();
// 48: first-quadrant grid with a rectangle, and the four quadrants
const GRID1 = (() => {
  let s = '';
  for (let i = 0; i <= 8; i++) s += line(40 + i * 40, 20, 40 + i * 40, 260, thin);
  for (let j = 0; j <= 6; j++) s += line(40, 260 - j * 40, 360, 260 - j * 40, thin);
  s += poly('80,220 240,220 240,100 80,100', 'rgba(255,231,168,0.7)');
  s += line(40, 260, 365, 260, 'stroke-width="3"') + line(40, 260, 40, 15, 'stroke-width="3"');
  [[80, 220], [240, 220], [240, 100], [80, 100]].forEach(([x, y]) => (s += circ(x, y, 6, '#e0453a')));
  return s;
})();
const GRID4 = (() => {
  let s = rect(200, 25, 175, 125, YEL, 'stroke-width="0"') + rect(25, 25, 175, 125, BLUE, 'stroke-width="0"') + rect(25, 150, 175, 125, GRN, 'stroke-width="0"') + rect(200, 150, 175, 125, PNK, 'stroke-width="0"');
  for (let i = -7; i <= 7; i++) s += line(200 + i * 25, 25, 200 + i * 25, 275, thin);
  for (let j = -5; j <= 5; j++) s += line(25, 150 + j * 25, 375, 150 + j * 25, thin);
  s += line(20, 150, 380, 150, 'stroke-width="3"') + line(200, 20, 200, 280, 'stroke-width="3"');
  s += line(275, 100, 125, 100, 'stroke="#e0453a" stroke-width="2" stroke-dasharray="6 4"');
  s += circ(275, 100, 7, '#e0453a') + circ(125, 100, 7, '#9b6cf0');
  return s;
})();
// 49: probability line and the 36 outcomes of two dice
const PROB_LINE = (() => {
  let s = rect(40, 140, 320, 20, '#f0f0f0');
  s += `<rect x="40" y="140" width="160" height="20" fill="#ffd3d3" ${S}/><rect x="200" y="140" width="160" height="20" fill="#d3f0d3" ${S}/>`;
  [40, 120, 200, 280, 360].forEach((x) => (s += line(x, 132, x, 168)));
  [[40, '#ff8f8f'], [93, '#ffb066'], [200, '#ffe27a'], [280, '#b9e0a5'], [360, '#7fcf7f']].forEach(([x, c]) => (s += circ(x as number, 100, 10, c as string) + line(x as number, 110, x as number, 140, 'stroke-dasharray="4 3"')));
  return s;
})();
const DICE_GRID = (() => {
  let s = '';
  for (let r = 1; r <= 6; r++)
    for (let c = 1; c <= 6; c++) {
      const sum = r + c;
      const fill = sum === 7 ? ORG : sum === 2 ? GRN : sum === 12 ? PNK : '#ffffff';
      s += `<rect x="${80 + (c - 1) * 40}" y="${40 + (r - 1) * 40}" width="40" height="40" fill="${fill}" stroke="#888" stroke-width="1"/>`;
    }
  return s + `<rect x="80" y="40" width="240" height="240" fill="none" ${S}/>`;
})();
// 50: angle sum, triangle area, circle
const ang = (cx: number, cy: number, r: number, a1: number, a2: number, fill: string) => {
  const p1 = [cx + r * Math.cos(a1), cy - r * Math.sin(a1)], p2 = [cx + r * Math.cos(a2), cy - r * Math.sin(a2)];
  const sweep = a2 > a1 ? 0 : 1;
  return `<path d="M${cx} ${cy} L${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${r} ${r} 0 0 ${sweep} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} Z" fill="${fill}" ${S} stroke-linejoin="round"/>`;
};
const TRI_ANGLES = (() => {
  const A = [70, 240], Bp = [330, 240], C = [250, 60];
  let s = poly(`${A},${Bp},${C}`, '#f6f6f6');
  s += ang(A[0], A[1], 60, 0, Math.atan2(180, 180), BLUE);
  s += ang(Bp[0], Bp[1], 60, Math.atan2(180, -80), Math.PI, GRN);
  s += ang(C[0], C[1], 60, Math.atan2(-180, -180), Math.atan2(-180, 80), PNK);
  return s;
})();
const TRI_LINE = (() => {
  const a = 0.78, b = 1.15; // angles in radians: 45° and about 66°
  let s = line(40, 250, 360, 250, 'stroke-width="3"');
  s += ang(200, 250, 110, 0, a, BLUE) + ang(200, 250, 110, a, a + b, GRN) + ang(200, 250, 110, a + b, Math.PI, PNK);
  return s;
})();
const TRI_AREA = (() => {
  let s = poly('60,220 60,60 150,60', YEL) + poly('150,60 300,60 300,220', YEL) + poly('60,220 300,220 150,60', BLUE);
  s += line(150, 60, 150, 220, 'stroke-dasharray="6 4"') + rect(150, 205, 15, 15, 'none', 'stroke-width="1.5"');
  s += rect(60, 60, 240, 160, 'none');
  return s;
})();
const CIRCLE = (() => {
  let s = circ(200, 150, 90, BLUE) + line(110, 150, 290, 150) + line(200, 150, 255, 80, 'stroke="#e0453a" stroke-width="3"') + circ(200, 150, 5, '#333');
  return s;
})();

// ================= 46 =================
const u46: Unit = {
  id: 'maths-algebra-equations',
  title: B('Algebra en vergelykings', 'Algebra and equations'),
  blurb: B('ŉ Letter vir ŉ onbekende getal: los raaisels op soos ŉ speurder.', 'A letter for a hidden number: solve puzzles like a detective.'),
  pic: 'input-latin-letters',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 1, subject: 'Mathematics', topic: 'Number sentences' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Numeric patterns' }],
  pages: [
    {
      title: B('ŉ Letter vir ŉ getal', 'A letter for a number'),
      text: B(
        'In algebra staan ŉ letter vir ŉ getal wat ons nog nie ken nie (ŉ onbekende), of wat kan verander (ŉ veranderlike).\n\nn + 7 beteken "ŉ getal plus 7". 3x beteken 3 × x: die maalteken word weggelaat.\n\nŉ Vergelyking sê dat twee dinge gelyk is: n + 7 = 19. Om dit "op te los" beteken: vind die getal wat dit waar maak. Hier is n = 12, want 12 + 7 = 19.',
        'In algebra a letter stands for a number we do not know yet (an unknown), or one that can change (a variable).\n\nn + 7 means "a number plus 7". 3x means 3 × x: the times sign is left out.\n\nAn equation says that two things are equal: n + 7 = 19. To "solve" it means: find the number that makes it true. Here n = 12, because 12 + 7 = 19.',
      ),
      pic: 'puzzle-piece',
    },
    {
      title: B('Vervang die letter', 'Substitute the letter'),
      text: B(
        'Om te vervang (substitueer) beteken: skryf ŉ getal in die plek van die letter.\n\nAs a = 4, dan is 2a + 5 = 2 × 4 + 5 = 8 + 5 = 13.\nAs x = 3, dan is 5x − 2 = 15 − 2 = 13.\n\nVolg die volgorde: eers maal, dan tel of trek af. Skryf elke stap neer.',
        'To substitute means: write a number in place of the letter.\n\nIf a = 4, then 2a + 5 = 2 × 4 + 5 = 8 + 5 = 13.\nIf x = 3, then 5x − 2 = 15 − 2 = 13.\n\nFollow the order: first multiply, then add or subtract. Write down every step.',
      ),
      pic: 'wrench',
    },
    {
      title: B('Balanseer die vergelyking', 'Balance the equation'),
      text: B(
        'ŉ Vergelyking is soos ŉ balans. Wat jy aan die een kant doen, moet jy ook aan die ander kant doen.\n\nx + 5 = 12: haal 5 aan albei kante weg: x = 7.\n\nTwee stappe: 2x + 5 = 21. Werk agteruit: eers − 5 gee 2x = 16; dan ÷ 2 gee x = 8.\n\nToets altyd: 2 × 8 + 5 = 21. ✓',
        'An equation is like a balance. Whatever you do to one side, you must do to the other side too.\n\nx + 5 = 12: take 5 away from both sides: x = 7.\n\nTwo steps: 2x + 5 = 21. Work backwards: first − 5 gives 2x = 16; then ÷ 2 gives x = 8.\n\nAlways check: 2 × 8 + 5 = 21. ✓',
      ),
      diagram: {
        svg: BALANCE,
        parts: [
          { id: 'block', x: 77, y: 150, name: B('Onbekende x', 'Unknown x'), info: B('Die blok is die onbekende getal. Ons weet nie hoeveel gewigte dit is nie.', 'The block is the unknown number. We do not know how many weights it is.') },
          { id: 'five', x: 119, y: 150, name: B('5 gewigte', '5 weights'), info: B('Die klein oranje gewigte aan die linkerkant: dit is die + 5.', 'The small orange weights on the left: this is the + 5.') },
          { id: 'twelve', x: 340, y: 150, name: B('12 gewigte', '12 weights'), info: B('Die regterkant het 12 gewigte: x + 5 = 12.', 'The right side has 12 weights: x + 5 = 12.') },
          { id: 'beam', x: 200, y: 66, name: B('Die balk is gebalanseer', 'The beam is balanced'), info: B('Albei kante is gelyk. Haal jy 5 van links weg, moet jy 5 van regs ook wegneem: x = 7.', 'Both sides are equal. If you take 5 from the left you must take 5 from the right: x = 7.') },
        ],
      },
    },
    {
      title: B('Patrone en reëls', 'Patterns and rules'),
      text: B(
        'ŉ Letter help ons om ŉ reël vir ŉ patroon te skryf. Tafel: n = 1, 2, 3, 4 gee 4, 7, 10, 13.\n\nDie uitsette styg met 3 elke keer, so die reël begin met 3n. Vir n = 1 gee 3n = 3, maar ons wil 4 hê, dus + 1: die reël is 3n + 1.\n\nNou kan jy enige term bereken: vir n = 10 is dit 3 × 10 + 1 = 31.',
        'A letter helps us write a rule for a pattern. Table: n = 1, 2, 3, 4 gives 4, 7, 10, 13.\n\nThe outputs rise by 3 each time, so the rule starts with 3n. For n = 1, 3n = 3, but we want 4, so + 1: the rule is 3n + 1.\n\nNow you can work out any term: for n = 10 it is 3 × 10 + 1 = 31.',
      ),
      pic: 'chart-increasing',
    },
  ],
  asks: [
    k(1, ['Wat beteken 3x?', 'What does 3x mean?'], ['3 × x', '3 × x'], [['3 + x', '3 + x'], ['x ÷ 3', 'x ÷ 3'], ['Die getal drie-en-x as syfers langs mekaar', 'The digits three and x written next to each other']], ['Die maalteken word in algebra weggelaat.', 'The times sign is left out in algebra.']),
    k(1, ['Watter uitdrukking beteken "ŉ getal plus 5"?', 'Which expression means "a number plus 5"?'], ['n + 5', 'n + 5'], [['5n', '5n'], ['n − 5', 'n − 5'], ['n ÷ 5', 'n ÷ 5']], ['n is die getal; plus 5 skryf ons n + 5.', 'n is the number; plus 5 we write n + 5.']),
    k(1, ['In x + 4 = 9 staan x vir …', 'In x + 4 = 9 the x stands for …'], ['ŉ getal wat ons moet vind', 'a number we must find'], [['altyd die getal 4', 'always the number 4'], ['ŉ maalteken', 'a times sign'], ['die antwoord, 9', 'the answer, 9']], ['x is die onbekende; x = 5.', 'x is the unknown; x = 5.']),
    m(1, ['As a = 4, wat is 2a?', 'If a = 4, what is 2a?'], '8', ['6', '24', '42'], ['2a = 2 × 4 = 8.', '2a = 2 × 4 = 8.']),
    m(2, ['Los op: n + 7 = 19.', 'Solve: n + 7 = 19.'], 'n = 12', ['n = 26', 'n = 7', 'n = 19'], ['19 − 7 = 12.', '19 − 7 = 12.']),
    m(2, ['Los op: 3x = 45.', 'Solve: 3x = 45.'], 'x = 15', ['x = 42', 'x = 135', 'x = 48'], ['45 ÷ 3 = 15.', '45 ÷ 3 = 15.']),
    m(2, ['As a = 4, wat is 2a + 5?', 'If a = 4, what is 2a + 5?'], '13', ['21', '10', '18'], ['2 × 4 = 8; 8 + 5 = 13.', '2 × 4 = 8; 8 + 5 = 13.']),
    m(2, ['Los op: k − 9 = 11.', 'Solve: k − 9 = 11.'], 'k = 20', ['k = 2', 'k = 9', 'k = 11'], ['11 + 9 = 20. Kontroleer: 20 − 9 = 11.', '11 + 9 = 20. Check: 20 − 9 = 11.']),
    m(2, ['Los op: 24 ÷ y = 6.', 'Solve: 24 ÷ y = 6.'], 'y = 4', ['y = 30', 'y = 18', 'y = 144'], ['24 ÷ 4 = 6.', '24 ÷ 4 = 6.']),
    k(2, ['Watter uitdrukking is "vyf meer as ŉ getal n"?', 'Which expression is "five more than a number n"?'], ['n + 5', 'n + 5'], [['5n', '5n'], ['5 − n', '5 − n'], ['n − 5', 'n − 5']], ['Meer as beteken optel.', 'More than means add.']),
    m(3, ['Los op: 2x + 5 = 21.', 'Solve: 2x + 5 = 21.'], 'x = 8', ['x = 13', 'x = 5', 'x = 10,5'], ['21 − 5 = 16; 16 ÷ 2 = 8.', '21 − 5 = 16; 16 ÷ 2 = 8.']),
    m(3, ['Ek dink aan ŉ getal, maal dit met 3, trek 4 af en kry 20. Wat was my getal?', 'I think of a number, multiply by 3, subtract 4 and get 20. What was my number?'], '8', ['6', '12', '5'], ['Agteruit: 20 + 4 = 24; 24 ÷ 3 = 8. Toets: 8 × 3 − 4 = 20.', 'Backwards: 20 + 4 = 24; 24 ÷ 3 = 8. Check: 8 × 3 − 4 = 20.']),
    k(3, ['ŉ Patroon het uitsette 5, 8, 11 vir n = 1, 2, 3. Watter reël pas?', 'A pattern has outputs 5, 8, 11 for n = 1, 2, 3. Which rule fits?'], ['3n + 2', '3n + 2'], [['n + 4', 'n + 4'], ['2n + 3', '2n + 3'], ['3n + 5', '3n + 5']], ['Vir n = 1: 3 + 2 = 5; n = 2: 6 + 2 = 8; n = 3: 9 + 2 = 11.', 'For n = 1: 3 + 2 = 5; n = 2: 6 + 2 = 8; n = 3: 9 + 2 = 11.']),
    m(3, ['As x = 3, wat is 5x − 2?', 'If x = 3, what is 5x − 2?'], '13', ['1', '28', '16'], ['5 × 3 = 15; 15 − 2 = 13.', '5 × 3 = 15; 15 − 2 = 13.']),
    m(3, ['Los op: 4n − 6 = 30.', 'Solve: 4n − 6 = 30.'], 'n = 9', ['n = 6', 'n = 24', 'n = 7'], ['30 + 6 = 36; 36 ÷ 4 = 9.', '30 + 6 = 36; 36 ÷ 4 = 9.']),
    m(3, ['3 appels kos R12 altesaam. As een appel a rand kos, wat is a?', '3 apples cost R12 altogether. If one apple costs a rand, what is a?'], 'a = 4', ['a = 9', 'a = 36', 'a = 15'], ['3a = 12, dus a = 12 ÷ 3 = 4.', '3a = 12, so a = 12 ÷ 3 = 4.'], 'red-apple'),
    m(4, ['Sipho het x lekkers. Thandi het 3 meer as hy. Saam het hulle 17. Hoeveel het Sipho?', 'Sipho has x sweets. Thandi has 3 more than he does. Together they have 17. How many does Sipho have?'], '7', ['14', '10', '5'], ['x + (x + 3) = 17, dus 2x = 14 en x = 7. Thandi het 10.', 'x + (x + 3) = 17, so 2x = 14 and x = 7. Thandi has 10.']),
    m(4, ['Die reël is 3n + 1. Wat is die uitset vir n = 10?', 'The rule is 3n + 1. What is the output for n = 10?'], '31', ['40', '13', '30'], ['3 × 10 + 1 = 31.', '3 × 10 + 1 = 31.']),
    k(4, ['Lebo sê 2n + 3 is 14 wanneer n = 4. Wat is verkeerd?', 'Lebo says 2n + 3 is 14 when n = 4. What is wrong?'], ['Sy het 2 × (4 + 3) bereken; dit moet 2 × 4 + 3 = 11 wees.', 'She worked out 2 × (4 + 3); it should be 2 × 4 + 3 = 11.'], [['Niks, 14 is reg.', 'Nothing, 14 is right.'], ['Sy moes 4 − 3 doen.', 'She should have done 4 − 3.'], ['n moet 7 wees.', 'n must be 7.']], ['Maal kom voor optel: 2 × 4 = 8, dan + 3 = 11.', 'Multiplication comes before addition: 2 × 4 = 8, then + 3 = 11.']),
    m(4, ['ŉ Taxi vra R10 plus R4 per km: koste = 4k + 10. Wat kos 12 km?', 'A taxi charges R10 plus R4 per km: cost = 4k + 10. What does 12 km cost?'], 'R58', ['R64', 'R48', 'R168'], ['4 × 12 = 48; 48 + 10 = 58.', '4 × 12 = 48; 48 + 10 = 58.'], 'taxi'),
    m(4, ['Los op: 5y − 8 = 27.', 'Solve: 5y − 8 = 27.'], 'y = 7', ['y = 4', 'y = 35', 'y = 19'], ['27 + 8 = 35; 35 ÷ 5 = 7.', '27 + 8 = 35; 35 ÷ 5 = 7.']),
    m(5, ['Ek dink aan ŉ getal, verdubbel dit, tel 6 by en halveer dan: ek kry 11. Wat was my getal?', 'I think of a number, double it, add 6 and then halve: I get 11. What was my number?'], '8', ['5', '11', '16'], ['Agteruit: 11 × 2 = 22; 22 − 6 = 16; 16 ÷ 2 = 8.', 'Backwards: 11 × 2 = 22; 22 − 6 = 16; 16 ÷ 2 = 8.']),
    m(5, ['Vir watter waarde van n is 3n + 2 gelyk aan 5n − 4?', 'For which value of n is 3n + 2 equal to 5n − 4?'], 'n = 3', ['n = 2', 'n = 4', 'n = 6'], ['n = 3: 3 × 3 + 2 = 11 en 5 × 3 − 4 = 11. Toets die ander: n = 2 gee 8 en 6; n = 4 gee 14 en 16.', 'n = 3: 3 × 3 + 2 = 11 and 5 × 3 − 4 = 11. Test the others: n = 2 gives 8 and 6; n = 4 gives 14 and 16.']),
    m(5, ['Twee getalle verskil met 3 en hulle som is 25. Wat is die kleiner getal?', 'Two numbers differ by 3 and their sum is 25. What is the smaller number?'], '11', ['14', '12', '8'], ['x + (x + 3) = 25; 2x = 22; x = 11 en die ander is 14.', 'x + (x + 3) = 25; 2x = 22; x = 11 and the other is 14.']),
  ],
};

// ================= 47 =================
const u47: Unit = {
  id: 'maths-squares-roots',
  title: B('Kwadrate, kubusse en wortels', 'Squares, cubes and roots'),
  blurb: B('Getalle wat vierkante en blokke vorm, en hoe jy dit ongedaan maak.', 'Numbers that make squares and blocks, and how to undo them.'),
  pic: 'brick',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 2, subject: 'Mathematics', topic: 'Numeric patterns' }, { grade: 6, term: 4, subject: 'Mathematics', topic: 'Properties of whole numbers' }],
  pages: [
    {
      title: B('Kwadraatgetalle', 'Square numbers'),
      text: B(
        'ŉ Kwadraatgetal is ŉ getal maal homself: n × n. Jy kan dit as ŉ vierkant van kolletjies sien: 1, 4, 9, 16 …\n\n3 × 3 = 9; 4 × 4 = 16.\n\nOm van een vierkant na die volgende te gaan, sit jy ŉ L-vorm kolletjies by: 1 + 3 = 4, 4 + 5 = 9, 9 + 7 = 16. Die L-vorms is 3, 5, 7 …: die onewe getalle. Dus 1 + 3 + 5 + 7 = 16.',
        'A square number is a number times itself: n × n. You can see it as a square of dots: 1, 4, 9, 16 …\n\n3 × 3 = 9; 4 × 4 = 16.\n\nTo go from one square to the next, you add an L-shape of dots: 1 + 3 = 4, 4 + 5 = 9, 9 + 7 = 16. The L-shapes are 3, 5, 7 …: the odd numbers. So 1 + 3 + 5 + 7 = 16.',
      ),
      diagram: {
        svg: DOT_SQUARES,
        parts: [
          { id: 's1', x: 20, y: 270, name: B('1 × 1 = 1', '1 × 1 = 1'), info: B('Die eerste kwadraatgetal.', 'The first square number.') },
          { id: 's2', x: 82, y: 258, name: B('2 × 2 = 4', '2 × 2 = 4'), info: B('4 kolletjies: 1 + 3 (die L-vorm is 3 kolletjies).', '4 dots: 1 + 3 (the L-shape is 3 dots).') },
          { id: 's3', x: 174, y: 246, name: B('3 × 3 = 9', '3 × 3 = 9'), info: B('9 kolletjies: 4 + 5.', '9 dots: 4 + 5.') },
          { id: 's4', x: 306, y: 234, name: B('4 × 4 = 16', '4 × 4 = 16'), info: B('16 kolletjies: 9 + 7.', '16 dots: 9 + 7.') },
          { id: 'l', x: 342, y: 198, name: B('Die nuwe L-vorm', 'The new L-shape'), info: B('Die oranje kolletjies is die 7 wat by 9 gevoeg is om 16 te maak.', 'The orange dots are the 7 added to 9 to make 16.') },
        ],
      },
    },
    {
      title: B('Kubusgetalle', 'Cube numbers'),
      text: B(
        'ŉ Kubusgetal is n × n × n: die volume van ŉ kubus met sy van n eenhede.\n\n2 × 2 × 2 = 8; 3 × 3 × 3 = 27; 10 × 10 × 10 = 1 000.\n\nŉ Kubus van 3 × 3 × 3 is gebou uit 27 klein kubusse. 64 is beide ŉ kwadraatgetal (8 × 8) en ŉ kubusgetal (4 × 4 × 4).',
        'A cube number is n × n × n: the volume of a cube with sides of n units.\n\n2 × 2 × 2 = 8; 3 × 3 × 3 = 27; 10 × 10 × 10 = 1 000.\n\nA cube of 3 × 3 × 3 is built from 27 small cubes. 64 is both a square number (8 × 8) and a cube number (4 × 4 × 4).',
      ),
      diagram: {
        svg: CUBE3,
        parts: [
          { id: 'front', x: 120, y: 190, name: B('Voorkant', 'Front face'), info: B('3 × 3 = 9 klein kubusse in die voorste laag.', '3 × 3 = 9 small cubes in the front layer.') },
          { id: 'top', x: 150, y: 115, name: B('Bokant', 'Top face'), info: B('Nog ŉ laag van 9. Drie lae van 9 is 27.', 'Another layer of 9. Three layers of 9 make 27.') },
          { id: 'side', x: 200, y: 170, name: B('Sykant', 'Side face'), info: B('Die diepte is ook 3 kubusse.', 'The depth is also 3 cubes.') },
          { id: 'one', x: 295, y: 205, name: B('Een eenheidkubus', 'One unit cube'), info: B('Een klein kubus is 1 × 1 × 1 = 1.', 'One small cube is 1 × 1 × 1 = 1.') },
        ],
      },
    },
    {
      title: B('Eksponente: 7² en 5³', 'Exponents: 7² and 5³'),
      text: B(
        'Ons skryf herhaalde maal met ŉ klein getal bo-aan, die eksponent.\n• 7² = 7 × 7 = 49 ("sewe kwadraat")\n• 5³ = 5 × 5 × 5 = 125 ("vyf kubus")\n• 2⁴ = 2 × 2 × 2 × 2 = 16\n\nPasop: 7² is NIE 7 × 2 = 14 nie. Die eksponent sê hoeveel keer die basis as faktor geskryf word.\n\nKwadrate: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.\nKubusse: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1 000.',
        'We write repeated multiplication with a small number at the top, the exponent.\n• 7² = 7 × 7 = 49 ("seven squared")\n• 5³ = 5 × 5 × 5 = 125 ("five cubed")\n• 2⁴ = 2 × 2 × 2 × 2 = 16\n\nBeware: 7² is NOT 7 × 2 = 14. The exponent says how many times the base is written as a factor.\n\nSquares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.\nCubes: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1 000.',
      ),
      pic: 'hundred-points',
    },
    {
      title: B('Wortels: ongedaan maak', 'Roots: undoing it'),
      text: B(
        'ŉ Vierkantswortel maak ŉ kwadraat ongedaan. √81 = 9, want 9 × 9 = 81. ŉ Kubuswortel maak ŉ kubus ongedaan: ∛27 = 3, want 3 × 3 × 3 = 27.\n\nMeetkunde: ŉ vierkant met oppervlakte 49 cm² het sy van √49 = 7 cm. Sy omtrek is 4 × 7 = 28 cm.\n\nSkat: √50 lê tussen √49 = 7 en √64 = 8, so dit is tussen 7 en 8, baie naby 7.',
        'A square root undoes a square. √81 = 9, because 9 × 9 = 81. A cube root undoes a cube: ∛27 = 3, because 3 × 3 × 3 = 27.\n\nGeometry: a square with area 49 cm² has a side of √49 = 7 cm. Its perimeter is 4 × 7 = 28 cm.\n\nEstimate: √50 lies between √49 = 7 and √64 = 8, so it is between 7 and 8, very close to 7.',
      ),
      pic: 'compass',
      fun: B('ŉ Rubik-kubus lyk soos 3 × 3 × 3 = 27 klein kubusse, maar die middelste een is net ŉ meganisme: slegs 26 stukkies wys.', 'A Rubik\'s Cube looks like 3 × 3 × 3 = 27 small cubes, but the very middle one is just a mechanism: only 26 pieces show.'),
    },
  ],
  asks: [
    k(1, ['Watter een is ŉ kwadraatgetal?', 'Which is a square number?'], ['25', '25'], [['26', '26'], ['27', '27'], ['28', '28']], ['5 × 5 = 25.', '5 × 5 = 25.']),
    k(1, ['Wat beteken 3³?', 'What does 3³ mean?'], ['3 × 3 × 3', '3 × 3 × 3'], [['3 × 3', '3 × 3'], ['3 + 3 + 3', '3 + 3 + 3'], ['3 × 3 × 3 × 3', '3 × 3 × 3 × 3']], ['Die eksponent 3 beteken drie faktore van 3.', 'The exponent 3 means three factors of 3.']),
    m(1, ['Hoeveel kolletjies is daar in ŉ 4 × 4 vierkant?', 'How many dots are in a 4 × 4 square?'], '16', ['8', '12', '20'], ['4 × 4 = 16.', '4 × 4 = 16.']),
    m(1, ['6² = ?', '6² = ?'], '36', ['12', '66', '26'], ['6 × 6 = 36.', '6 × 6 = 36.']),
    m(2, ['7² = ?', '7² = ?'], '49', ['14', '72', '9'], ['7 × 7 = 49. (Nie 7 × 2 nie.)', '7 × 7 = 49. (Not 7 × 2.)']),
    m(2, ['5³ = ?', '5³ = ?'], '125', ['15', '25', '555'], ['5 × 5 × 5 = 25 × 5 = 125.', '5 × 5 × 5 = 25 × 5 = 125.']),
    m(2, ['√81 = ?', '√81 = ?'], '9', ['8', '40,5', '27'], ['9 × 9 = 81.', '9 × 9 = 81.']),
    m(2, ['Die kubuswortel van 27 is?', 'The cube root of 27 is?'], '3', ['9', '6', '13,5'], ['3 × 3 × 3 = 27.', '3 × 3 × 3 = 27.']),
    k(2, ['Watter kwadraatgetal is tussen 50 en 70?', 'Which square number is between 50 and 70?'], ['64', '64'], [['56', '56'], ['60', '60'], ['68', '68']], ['8 × 8 = 64. (7² = 49 en 9² = 81 is buite die grense.)', '8 × 8 = 64. (7² = 49 and 9² = 81 are outside the limits.)']),
    m(2, ['10³ = ?', '10³ = ?'], '1 000', ['30', '100', '10 000'], ['10 × 10 × 10 = 1 000.', '10 × 10 × 10 = 1 000.']),
    m(3, ['Die kubus van 3 minus die kwadraat van 4 = ?', 'The cube of 3 minus the square of 4 = ?'], '11', ['5', '−7', '17'], ['27 − 16 = 11.', '27 − 16 = 11.']),
    m(3, ['ŉ Vierkant het oppervlakte 49 cm². Wat is sy omtrek?', 'A square has area 49 cm². What is its perimeter?'], '28 cm', ['14 cm', '49 cm', '196 cm'], ['Sy = √49 = 7 cm; omtrek = 4 × 7 = 28 cm.', 'Side = √49 = 7 cm; perimeter = 4 × 7 = 28 cm.']),
    k(3, ['Watter een is groter: 2³ of 3²?', 'Which is greater: 2³ or 3²?'], ['3² (9 teenoor 8)', '3² (9 against 8)'], [['2³ (8 teenoor 6)', '2³ (8 against 6)'], ['Hulle is gelyk', 'They are equal'], ['2³ (6 teenoor 9)', '2³ (6 against 9)']], ['2³ = 8; 3² = 9.', '2³ = 8; 3² = 9.']),
    m(3, ['12² = ?', '12² = ?'], '144', ['24', '122', '124'], ['12 × 12 = 144.', '12 × 12 = 144.']),
    m(3, ['Die kubuswortel van 1 000 is?', 'The cube root of 1 000 is?'], '10', ['100', '333', '1'], ['10 × 10 × 10 = 1 000.', '10 × 10 × 10 = 1 000.']),
    k(3, ['Tussen watter twee heelgetalle lê √50?', 'Between which two whole numbers does √50 lie?'], ['7 en 8', '7 and 8'], [['5 en 6', '5 and 6'], ['24 en 26', '24 and 26'], ['49 en 64', '49 and 64']], ['7² = 49 en 8² = 64; 50 is net bo 49.', '7² = 49 and 8² = 64; 50 is just above 49.']),
    k(4, ['Thabo sê 2³ = 6. Wat is die fout?', 'Thabo says 2³ = 6. What is the mistake?'], ['Hy het 2 × 3 gedoen; dit is 2 × 2 × 2 = 8.', 'He did 2 × 3; it is 2 × 2 × 2 = 8.'], [['Dit is reg.', 'It is right.'], ['Dit is 2 + 2 + 2 = 8.', 'It is 2 + 2 + 2 = 8.'], ['Dit is 3 × 3 = 9.', 'It is 3 × 3 = 9.']], ['Die eksponent tel die aantal faktore: drie tweës maal mekaar.', 'The exponent counts the factors: three twos multiplied together.']),
    m(4, ['ŉ Boer span 36 m heining om ŉ vierkantige kamp. Wat is die oppervlakte?', 'A farmer puts 36 m of fence around a square camp. What is its area?'], '81 m²', ['36 m²', '9 m²', '324 m²'], ['Sy = 36 ÷ 4 = 9 m; oppervlakte = 9 × 9 = 81 m².', 'Side = 36 ÷ 4 = 9 m; area = 9 × 9 = 81 m².']),
    m(4, ['1 + 3 + 5 + 7 = ?', '1 + 3 + 5 + 7 = ?'], '16', ['15', '20', '12'], ['Die som van die eerste 4 onewe getalle is 4² = 16.', 'The sum of the first 4 odd numbers is 4² = 16.']),
    m(4, ['ŉ Kubus met sye van 4 cm het watter volume?', 'A cube with sides of 4 cm has what volume?'], '64 cm³', ['16 cm³', '12 cm³', '96 cm³'], ['4 × 4 × 4 = 64.', '4 × 4 × 4 = 64.']),
    k(4, ['Watter een is groter: 6² of 2⁵?', 'Which is greater: 6² or 2⁵?'], ['6² (36 teenoor 32)', '6² (36 against 32)'], [['2⁵ (32 teenoor 12)', '2⁵ (32 against 12)'], ['Hulle is gelyk', 'They are equal'], ['2⁵ (10 teenoor 12)', '2⁵ (10 against 12)']], ['6² = 36; 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.', '6² = 36; 2⁵ = 2 × 2 × 2 × 2 × 2 = 32.']),
    m(5, ['Watter getal is beide ŉ kwadraat- en ŉ kubusgetal en lê tussen 50 en 100?', 'Which number is both a square and a cube number and lies between 50 and 100?'], '64', ['81', '27', '100'], ['64 = 8² = 4³. 81 is net ŉ kwadraat; 100 net ŉ kwadraat.', '64 = 8² = 4³. 81 is only a square; 100 only a square.']),
    m(5, ['ŉ 10 cm-kubus word uit 1 cm-kubusse gebou. Hoeveel kubusse is daar?', 'A 10 cm cube is built from 1 cm cubes. How many cubes are there?'], '1 000', ['100', '30', '10 000'], ['10 × 10 × 10 = 1 000.', '10 × 10 × 10 = 1 000.']),
    m(5, ['Wat is die kleinste getal waarmee jy 12 moet vermenigvuldig om ŉ kwadraatgetal te kry?', 'What is the smallest number you must multiply 12 by to get a square number?'], '3', ['2', '6', '4'], ['12 × 3 = 36 = 6². 12 × 2 = 24, 12 × 4 = 48 en 12 × 6 = 72 is nie kwadrate nie.', '12 × 3 = 36 = 6². 12 × 2 = 24, 12 × 4 = 48 and 12 × 6 = 72 are not squares.']),
  ],
};

// ================= 48 =================
const u48: Unit = {
  id: 'maths-coordinate-plane',
  title: B('Koördinaatstelsel', 'The coordinate plane'),
  blurb: B('Elke kol op ŉ kaart het ŉ adres van twee getalle.', 'Every spot on a map has an address of two numbers.'),
  pic: 'world-map',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 4, subject: 'Mathematics', topic: 'Position and movement' }],
  pages: [
    {
      title: B('Geordende pare', 'Ordered pairs'),
      text: B(
        'Twee getallelyne wat reghoekig kruis, vorm ŉ koördinaatstelsel. Die horisontale lyn is die x-as; die vertikale lyn is die y-as. Hulle kruis by die oorsprong (0; 0).\n\nŉ Punt se adres is ŉ geordende paar (x; y). Eers x: hoeveel na regs. Dan y: hoeveel op. Die volgorde maak saak: (3; 5) en (5; 3) is verskillende punte.\n\nOns skryf ŉ kommapunt (;) tussen die getalle omdat die komma al vir desimale gebruik word.',
        'Two number lines crossing at a right angle make a coordinate plane. The horizontal line is the x-axis; the vertical line is the y-axis. They cross at the origin (0; 0).\n\nA point\'s address is an ordered pair (x; y). First x: how far right. Then y: how far up. The order matters: (3; 5) and (5; 3) are different points.\n\nWe write a semicolon (;) between the numbers because the comma is already used for decimals.',
      ),
      diagram: {
        svg: GRID1,
        parts: [
          { id: 'origin', x: 40, y: 260, name: B('Oorsprong (0; 0)', 'Origin (0; 0)'), info: B('Hier kruis die twee asse. Alle afstande begin hier.', 'Here the two axes cross. All distances start here.') },
          { id: 'xaxis', x: 340, y: 247, name: B('x-as', 'x-axis'), info: B('Horisontaal. Die eerste getal in die paar word hier gelees: "loop eers".', 'Horizontal. The first number of the pair is read here: "walk first".') },
          { id: 'yaxis', x: 53, y: 40, name: B('y-as', 'y-axis'), info: B('Vertikaal. Die tweede getal: "klim dan".', 'Vertical. The second number: "then climb".') },
          { id: 'A', x: 80, y: 220, name: B('A (1; 1)', 'A (1; 1)'), info: B('Een na regs, een op.', 'One right, one up.') },
          { id: 'B', x: 240, y: 220, name: B('B (5; 1)', 'B (5; 1)'), info: B('Vyf na regs, een op.', 'Five right, one up.') },
          { id: 'C', x: 240, y: 100, name: B('C (5; 4)', 'C (5; 4)'), info: B('Vyf na regs, vier op.', 'Five right, four up.') },
          { id: 'D', x: 80, y: 100, name: B('D (1; 4)', 'D (1; 4)'), info: B('Die vierde hoek van die reghoek: x van A, y van C.', 'The fourth corner of the rectangle: x of A, y of C.') },
        ],
      },
    },
    {
      title: B('Verskuiwings en vorms', 'Moving points and shapes'),
      text: B(
        'Om ŉ punt te verskuif: na regs tel by x, na links trek af van x; op tel by y, af trek af van y.\n\n(3; 5) twee regs en vier af: x = 3 + 2 = 5, y = 5 − 4 = 1: (5; 1).\n\nVorms: A(1; 1), B(5; 1), C(5; 4) is drie hoeke van ŉ reghoek. Die vierde het die x van A en die y van C: D(1; 4). Die reghoek is 4 breed en 3 hoog, omtrek 2 × (4 + 3) = 14.',
        'To move a point: right adds to x, left subtracts from x; up adds to y, down subtracts from y.\n\n(3; 5) two right and four down: x = 3 + 2 = 5, y = 5 − 4 = 1: (5; 1).\n\nShapes: A(1; 1), B(5; 1), C(5; 4) are three corners of a rectangle. The fourth has the x of A and the y of C: D(1; 4). The rectangle is 4 wide and 3 high, perimeter 2 × (4 + 3) = 14.',
      ),
      pic: 'bullseye',
    },
    {
      title: B('Vier kwadrante', 'Four quadrants'),
      text: B(
        'As die asse verleng word na negatiewe getalle, kry ons vier kwadrante: regs bo (1), links bo (2), links onder (3) en regs onder (4).\n\nIn (−3; 2) is x negatief (links) en y positief (op): tweede kwadrant.\n\nWeerkaatsing: in die y-as verander x van teken: (3; 2) → (−3; 2). In die x-as verander y van teken: (−4; 1) → (−4; −1).',
        'If the axes are extended to negative numbers, we get four quadrants: top right (1), top left (2), bottom left (3) and bottom right (4).\n\nIn (−3; 2) x is negative (left) and y is positive (up): second quadrant.\n\nReflection: in the y-axis x changes sign: (3; 2) → (−3; 2). In the x-axis y changes sign: (−4; 1) → (−4; −1).',
      ),
      diagram: {
        svg: GRID4,
        parts: [
          { id: 'q1', x: 340, y: 50, name: B('Kwadrant 1', 'Quadrant 1'), info: B('x positief, y positief.', 'x positive, y positive.') },
          { id: 'q2', x: 60, y: 50, name: B('Kwadrant 2', 'Quadrant 2'), info: B('x negatief, y positief.', 'x negative, y positive.') },
          { id: 'q3', x: 60, y: 255, name: B('Kwadrant 3', 'Quadrant 3'), info: B('x negatief, y negatief.', 'x negative, y negative.') },
          { id: 'q4', x: 340, y: 255, name: B('Kwadrant 4', 'Quadrant 4'), info: B('x positief, y negatief.', 'x positive, y negative.') },
          { id: 'p', x: 275, y: 100, name: B('P (3; 2)', 'P (3; 2)'), info: B('Drie na regs, twee op.', 'Three right, two up.') },
          { id: 'pp', x: 125, y: 100, name: B('P′ (−3; 2)', 'P′ (−3; 2)'), info: B('Weerkaatsing van P in die y-as: dieselfde hoogte, ander kant.', 'Reflection of P in the y-axis: same height, other side.') },
        ],
      },
    },
    {
      title: B('Patrone op ŉ lyn', 'Patterns on a line'),
      text: B(
        'Punte (1; 3), (2; 5), (3; 7) lê op ŉ reguit lyn. Elke keer as x met 1 styg, styg y met 2.\n\nDie reël is y = 2x + 1: toets by x = 1: 2 + 1 = 3 ✓. By x = 10 is y = 2 × 10 + 1 = 21. By x = −2 is y = −4 + 1 = −3.\n\nMet die reël kan jy enige punt op die lyn kry sonder om te teken.',
        'The points (1; 3), (2; 5), (3; 7) lie on a straight line. Each time x goes up by 1, y goes up by 2.\n\nThe rule is y = 2x + 1: check at x = 1: 2 + 1 = 3 ✓. At x = 10, y = 2 × 10 + 1 = 21. At x = −2, y = −4 + 1 = −3.\n\nWith the rule you can find any point on the line without drawing.',
      ),
      pic: 'chart-increasing',
    },
  ],
  asks: [
    k(1, ['In die paar (3; 5): watter getal sê hoeveel na regs?', 'In the pair (3; 5): which number says how far right?'], ['3', '3'], [['5', '5'], ['8', '8'], ['15', '15']], ['Die eerste getal is x: na regs.', 'The first number is x: to the right.']),
    k(1, ['Hoe heet die punt (0; 0)?', 'What is the point (0; 0) called?'], ['Die oorsprong', 'The origin'], [['Die x-as', 'The x-axis'], ['Die middelpunt', 'The midpoint'], ['Die kwadrant', 'The quadrant']], ['Hier kruis die asse.', 'This is where the axes cross.']),
    k(1, ['Watter as loop horisontaal (links en regs)?', 'Which axis runs horizontally (left and right)?'], ['Die x-as', 'The x-axis'], [['Die y-as', 'The y-axis'], ['Die z-as', 'The z-axis'], ['Die oorsprong', 'The origin']], ['x is horisontaal, y vertikaal.', 'x is horizontal, y vertical.']),
    k(1, ['Punt (4; 2) beteken …', 'The point (4; 2) means …'], ['4 na regs en 2 op', '4 right and 2 up'], [['2 na regs en 4 op', '2 right and 4 up'], ['4 op en 4 na regs', '4 up and 4 right'], ['6 na regs', '6 right']], ['Eers x, dan y.', 'First x, then y.']),
    m(2, ['Punt (3; 5): beweeg 2 na regs en 4 af. Waar is dit nou?', 'Point (3; 5): move 2 to the right and 4 down. Where is it now?'], '(5; 1)', ['(1; 9)', '(5; 9)', '(1; 1)'], ['x: 3 + 2 = 5; y: 5 − 4 = 1.', 'x: 3 + 2 = 5; y: 5 − 4 = 1.']),
    m(2, ['A(1; 1), B(5; 1) en C(5; 4) is drie hoeke van ŉ reghoek. Wat is die vierde hoek?', 'A(1; 1), B(5; 1) and C(5; 4) are three corners of a rectangle. What is the fourth corner?'], '(1; 4)', ['(4; 1)', '(5; 5)', '(4; 4)'], ['Dit het die x van A (1) en die y van C (4).', 'It has the x of A (1) and the y of C (4).']),
    k(2, ['Watter punt lê op die x-as?', 'Which point lies on the x-axis?'], ['(4; 0)', '(4; 0)'], [['(0; 4)', '(0; 4)'], ['(4; 4)', '(4; 4)'], ['(1; 1)', '(1; 1)']], ['Op die x-as is y = 0.', 'On the x-axis y = 0.']),
    k(2, ['In watter kwadrant is (−3; 2)?', 'In which quadrant is (−3; 2)?'], ['Kwadrant 2 (links bo)', 'Quadrant 2 (top left)'], [['Kwadrant 1', 'Quadrant 1'], ['Kwadrant 3', 'Quadrant 3'], ['Kwadrant 4', 'Quadrant 4']], ['x negatief = links; y positief = op.', 'x negative = left; y positive = up.']),
    m(2, ['Beweeg (6; 1) drie plekke na links.', 'Move (6; 1) three places to the left.'], '(3; 1)', ['(9; 1)', '(6; 4)', '(6; −2)'], ['Links trek af van x: 6 − 3 = 3.', 'Left subtracts from x: 6 − 3 = 3.']),
    m(2, ['Die punte (2; 5) en (2; 1) word verbind. Hoe lank is die lyn?', 'The points (2; 5) and (2; 1) are joined. How long is the line?'], '4', ['3', '6', '10'], ['Dieselfde x: net die y verskil. 5 − 1 = 4.', 'Same x: only y differs. 5 − 1 = 4.']),
    m(3, ['Weerkaats (2; 3) in die y-as.', 'Reflect (2; 3) in the y-axis.'], '(−2; 3)', ['(2; −3)', '(−2; −3)', '(3; 2)'], ['In die y-as verander x van teken.', 'In the y-axis x changes sign.']),
    m(3, ['Die punte (1; 3), (2; 5), (3; 7) lê op ŉ lyn. Wat is y wanneer x = 10?', 'The points (1; 3), (2; 5), (3; 7) lie on a line. What is y when x = 10?'], '21', ['23', '20', '30'], ['Reël y = 2x + 1: 2 × 10 + 1 = 21.', 'Rule y = 2x + 1: 2 × 10 + 1 = 21.']),
    m(3, ['A(1; 1), B(5; 1), C(5; 4), D(1; 4): wat is die omtrek van die reghoek?', 'A(1; 1), B(5; 1), C(5; 4), D(1; 4): what is the perimeter of the rectangle?'], '14', ['12', '7', '20'], ['4 breed en 3 hoog: 2 × (4 + 3) = 14.', '4 wide and 3 high: 2 × (4 + 3) = 14.']),
    m(3, ['Weerkaats (−4; 1) in die x-as.', 'Reflect (−4; 1) in the x-axis.'], '(−4; −1)', ['(4; 1)', '(4; −1)', '(−1; −4)'], ['In die x-as verander y van teken.', 'In the x-axis y changes sign.']),
    m(3, ['Hoe ver is (1; 2) van (6; 2) af?', 'How far is (1; 2) from (6; 2)?'], '5', ['4', '7', '8'], ['Dieselfde y; 6 − 1 = 5.', 'Same y; 6 − 1 = 5.']),
    m(3, ['Beweeg (−2; −3) vyf na regs en twee op.', 'Move (−2; −3) five to the right and two up.'], '(3; −1)', ['(−7; −5)', '(3; −5)', '(−7; −1)'], ['x: −2 + 5 = 3; y: −3 + 2 = −1.', 'x: −2 + 5 = 3; y: −3 + 2 = −1.']),
    m(4, ['(3; 2) word in die y-as weerkaats en dan in die x-as. Waar eindig dit?', '(3; 2) is reflected in the y-axis and then in the x-axis. Where does it end up?'], '(−3; −2)', ['(3; −2)', '(−3; 2)', '(2; 3)'], ['Eers: (−3; 2). Dan y se teken: (−3; −2).', 'First: (−3; 2). Then y changes sign: (−3; −2).']),
    m(4, ['Die tabel x = 1, 2, 3, 4 gee y = 4, 7, 10, 13. Wat is y vir x = 20?', 'The table x = 1, 2, 3, 4 gives y = 4, 7, 10, 13. What is y for x = 20?'], '61', ['64', '40', '60'], ['Reël y = 3x + 1: 60 + 1 = 61.', 'Rule y = 3x + 1: 60 + 1 = 61.']),
    k(4, ['Naledi wil (2; 5) teken en gaan 5 na regs en dan 2 op. Wat is verkeerd?', 'Naledi wants to plot (2; 5) and goes 5 right and then 2 up. What is wrong?'], ['Sy het x en y omgeruil; dit moet 2 na regs en 5 op wees.', 'She swapped x and y; it should be 2 right and 5 up.'], [['Niks nie.', 'Nothing.'], ['Sy moes af gegaan het.', 'She should have gone down.'], ['Sy het by die verkeerde as begin.', 'She started at the wrong axis.']], ['Eers x (regs), dan y (op).', 'First x (right), then y (up).']),
    k(4, ['Watter twee punte lê op dieselfde horisontale lyn?', 'Which two points lie on the same horizontal line?'], ['(2; 5) en (7; 5)', '(2; 5) and (7; 5)'], [['(2; 5) en (2; 7)', '(2; 5) and (2; 7)'], ['(5; 2) en (7; 5)', '(5; 2) and (7; 5)'], ['(2; 5) en (5; 2)', '(2; 5) and (5; 2)']], ['Dieselfde y beteken dieselfde hoogte.', 'The same y means the same height.']),
    k(4, ['Watter punt is NIE in dieselfde kwadrant as die ander drie nie?', 'Which point is NOT in the same quadrant as the other three?'], ['(−2; 3)', '(−2; 3)'], [['(4; 1)', '(4; 1)'], ['(1; 9)', '(1; 9)'], ['(6; 6)', '(6; 6)']], ['Die ander het positiewe x en y; (−2; 3) het negatiewe x.', 'The others have positive x and y; (−2; 3) has a negative x.']),
    m(5, ['Die lyn y = 2x + 1: wat is y wanneer x = −2?', 'On the line y = 2x + 1: what is y when x = −2?'], '−3', ['5', '−5', '−1'], ['2 × (−2) = −4; −4 + 1 = −3.', '2 × (−2) = −4; −4 + 1 = −3.']),
    m(5, ['Drie hoeke van ŉ vierkant is (2; 2), (6; 2) en (6; 6). Wat is die oppervlakte van die vierkant?', 'Three corners of a square are (2; 2), (6; 2) and (6; 6). What is the area of the square?'], '16', ['12', '8', '24'], ['Sy is 6 − 2 = 4; oppervlakte 4 × 4 = 16 (vierde hoek is (2; 6)).', 'Side is 6 − 2 = 4; area 4 × 4 = 16 (fourth corner is (2; 6)).']),
    k(5, ['Watter punt lê ook op die lyn deur (1; 3), (2; 5), (3; 7)?', 'Which point also lies on the line through (1; 3), (2; 5), (3; 7)?'], ['(6; 13)', '(6; 13)'], [['(6; 12)', '(6; 12)'], ['(6; 15)', '(6; 15)'], ['(6; 9)', '(6; 9)']], ['y = 2x + 1: 2 × 6 + 1 = 13.', 'y = 2x + 1: 2 × 6 + 1 = 13.']),
  ],
};

// ================= 49 =================
const u49: Unit = {
  id: 'maths-probability-fractions',
  title: B('Waarskynlikheid as breuk', 'Probability as a fraction'),
  blurb: B('Hoe waarskynlik is dit? Sit ŉ getal tussen 0 en 1 daaraan.', 'How likely is it? Put a number between 0 and 1 on it.'),
  pic: 'game-die',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 4, subject: 'Mathematics', topic: 'Probability' }],
  pages: [
    {
      title: B('Die skaal van 0 tot 1', 'The scale from 0 to 1'),
      text: B(
        'Waarskynlikheid meet hoe moontlik ŉ gebeurtenis is, met ŉ getal van 0 tot 1.\n• 0: onmoontlik (ŉ sewe op ŉ gewone dobbelsteen).\n• 1: seker (die son kom môre op).\n• ½: ewe waarskynlik soos nie (kop met ŉ muntstuk).\n\nHoe nader aan 1, hoe waarskynliker. Ons skryf dit as breuk, desimale breuk of persentasie: ½ = 0,5 = 50%.',
        'Probability measures how likely an event is, with a number from 0 to 1.\n• 0: impossible (a seven on an ordinary die).\n• 1: certain (the sun rises tomorrow).\n• ½: as likely as not (heads with a coin).\n\nThe closer to 1, the more likely. We write it as a fraction, decimal or percentage: ½ = 0,5 = 50%.',
      ),
      diagram: {
        svg: PROB_LINE,
        parts: [
          { id: 'zero', x: 40, y: 100, name: B('0 = onmoontlik', '0 = impossible'), info: B('Dit kan nooit gebeur nie.', 'It can never happen.') },
          { id: 'sixth', x: 93, y: 100, name: B('1/6', '1/6'), info: B('ŉ Ses gooi met ŉ dobbelsteen: 1 van 6 uitkomste.', 'Rolling a six with a die: 1 of 6 outcomes.') },
          { id: 'half', x: 200, y: 100, name: B('1/2 = ewe waarskynlik', '1/2 = even chance'), info: B('Kop of stert met ŉ muntstuk.', 'Heads or tails with a coin.') },
          { id: 'threeq', x: 280, y: 100, name: B('3/4', '3/4'), info: B('Waarskynliker as nie: 3 uit elke 4.', 'More likely than not: 3 in every 4.') },
          { id: 'one', x: 360, y: 100, name: B('1 = seker', '1 = certain'), info: B('Dit gebeur altyd.', 'It always happens.') },
        ],
      },
    },
    {
      title: B('Gunstige tot moontlike uitkomste', 'Favourable over possible outcomes'),
      text: B(
        'As alle uitkomstes ewe waarskynlik is:\n\nwaarskynlikheid = (gunstige uitkomstes) ÷ (alle moontlike uitkomstes)\n\nŉ Sak het 3 rooi en 5 blou albasters. Blindelings een trek: moontlike uitkomstes = 8. Rooi gunstig = 3. P(rooi) = 3/8.\n\nOp ŉ dobbelsteen (1–6) is ewe getalle 2, 4, 6: P(ewe) = 3/6 = 1/2.',
        'If all outcomes are equally likely:\n\nprobability = (favourable outcomes) ÷ (all possible outcomes)\n\nA bag has 3 red and 5 blue marbles. Draw one without looking: possible outcomes = 8. Red favourable = 3. P(red) = 3/8.\n\nOn a die (1–6) the even numbers are 2, 4, 6: P(even) = 3/6 = 1/2.',
      ),
      pic: 'game-die',
    },
    {
      title: B('Twee dobbelstene', 'Two dice'),
      text: B(
        'Gooi twee dobbelstene. Elke eerste uitslag kan met enige van 6 tweedes saam: 6 × 6 = 36 uitkomstes, almal ewe waarskynlik.\n\nSom 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 uitkomstes. P(som 7) = 6/36 = 1/6, die waarskynlikste som.\n\nSom 2: net (1,1): 1/36. Som 12: net (6,6): 1/36.',
        'Roll two dice. Each first result can pair with any of 6 second results: 6 × 6 = 36 outcomes, all equally likely.\n\nSum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 outcomes. P(sum 7) = 6/36 = 1/6, the most likely sum.\n\nSum 2: only (1,1): 1/36. Sum 12: only (6,6): 1/36.',
      ),
      diagram: {
        svg: DICE_GRID,
        parts: [
          { id: 'two', x: 100, y: 60, name: B('Som 2', 'Sum 2'), info: B('(1; 1): net een uitkoms uit 36.', '(1; 1): only one outcome out of 36.') },
          { id: 'seven1', x: 300, y: 60, name: B('Som 7 (1; 6)', 'Sum 7 (1; 6)'), info: B('Die oranje diagonaal het 6 uitkomstes met som 7.', 'The orange diagonal has 6 outcomes with sum 7.') },
          { id: 'seven2', x: 220, y: 140, name: B('Som 7 (3; 4)', 'Sum 7 (3; 4)'), info: B('3 op die eerste en 4 op die tweede dobbelsteen.', '3 on the first die and 4 on the second.') },
          { id: 'seven3', x: 100, y: 260, name: B('Som 7 (6; 1)', 'Sum 7 (6; 1)'), info: B('Dit is ŉ ander uitkoms as (1; 6)!', 'This is a different outcome from (1; 6)!') },
          { id: 'twelve', x: 300, y: 260, name: B('Som 12', 'Sum 12'), info: B('(6; 6): net een uitkoms.', '(6; 6): only one outcome.') },
        ],
      },
    },
    {
      title: B('Verwagte tellings en teenoorgestelde', 'Expected counts and the opposite'),
      text: B(
        'As jy ŉ eksperiment n keer doen, verwag jy ongeveer n × P gevalle. ŉ Muntstuk 100 keer gegooi: ongeveer 100 × ½ = 50 koppe. Dit is net "ongeveer"; dit sal nie altyd presies 50 wees nie.\n\nDie teenoorgestelde: P(nie A nie) = 1 − P(A). As die kans op reën 0,3 is, is die kans op geen reën 1 − 0,3 = 0,7.\n\nŉ Muntstuk onthou niks: ná drie koppe is die kans op stert steeds ½.',
        'If you do an experiment n times, you expect about n × P cases. A coin tossed 100 times: about 100 × ½ = 50 heads. This is only "about"; it will not always be exactly 50.\n\nThe opposite: P(not A) = 1 − P(A). If the chance of rain is 0,3, the chance of no rain is 1 − 0,3 = 0,7.\n\nA coin remembers nothing: after three heads the chance of tails is still ½.',
      ),
      pic: 'umbrella-with-rain-drops',
    },
  ],
  asks: [
    m(1, ['Wat is die waarskynlikheid van kop met ŉ regverdige muntstuk?', 'What is the probability of heads with a fair coin?'], '1/2', ['1/4', '1', '2'], ['Twee ewe waarskynlike uitkomstes; een is kop.', 'Two equally likely outcomes; one is heads.']),
    k(1, ['Watter getal beteken "onmoontlik"?', 'Which number means "impossible"?'], ['0', '0'], [['1', '1'], ['1/2', '1/2'], ['100', '100']], ['Waarskynlikheid 0 beteken dit kan nie gebeur nie.', 'Probability 0 means it cannot happen.']),
    k(1, ['Watter getal beteken "seker"?', 'Which number means "certain"?'], ['1', '1'], [['0', '0'], ['1/2', '1/2'], ['10', '10']], ['Waarskynlikheid 1 beteken dit gebeur altyd.', 'Probability 1 means it always happens.']),
    k(1, ['Watter een is waarskynliker: 1/4 of 3/4?', 'Which is more likely: 1/4 or 3/4?'], ['3/4', '3/4'], [['1/4', '1/4'], ['Hulle is ewe waarskynlik', 'They are equally likely'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['3/4 is nader aan 1.', '3/4 is closer to 1.']),
    m(2, ['ŉ Sak het 3 rooi en 5 blou albasters. Wat is P(rooi)?', 'A bag has 3 red and 5 blue marbles. What is P(red)?'], '3/8', ['3/5', '5/8', '1/3'], ['3 gunstig uit 8 moontlik.', '3 favourable out of 8 possible.']),
    m(2, ['Wat is P(ewe getal) met een dobbelsteen?', 'What is P(even number) with one die?'], '1/2', ['1/6', '2/3', '1/3'], ['2, 4, 6: 3 uit 6.', '2, 4, 6: 3 out of 6.']),
    m(2, ['Wat is P(ses) met een dobbelsteen?', 'What is P(six) with one die?'], '1/6', ['1/3', '6', '1/12'], ['1 gunstig uit 6.', '1 favourable out of 6.']),
    m(2, ['ŉ Sak het 4 rooi en 6 blou blokkies. Wat is P(blou)?', 'A bag has 4 red and 6 blue blocks. What is P(blue)?'], '3/5', ['6/4', '2/5', '6/100'], ['6 uit 10 = 3/5.', '6 out of 10 = 3/5.']),
    m(2, ['Wat is P(getal groter as 4) met een dobbelsteen?', 'What is P(number greater than 4) with one die?'], '1/3', ['1/6', '1/2', '2/3'], ['5 en 6: 2 uit 6 = 1/3.', '5 and 6: 2 out of 6 = 1/3.']),
    m(2, ['Een letter word blindelings uit "MATHS" getrek. Wat is P(klinker)?', 'One letter is drawn blindly from "MATHS". What is P(vowel)?'], '1/5', ['2/5', '1/4', '4/5'], ['Net A is ŉ klinker: 1 uit 5.', 'Only A is a vowel: 1 out of 5.']),
    m(3, ['Twee dobbelstene word gegooi. Wat is P(som 7)?', 'Two dice are rolled. What is P(sum 7)?'], '1/6', ['1/12', '7/36', '1/7'], ['6 uitkomstes uit 36 = 1/6.', '6 outcomes out of 36 = 1/6.']),
    m(3, ['Hoeveel moontlike uitkomstes het twee dobbelstene saam?', 'How many possible outcomes do two dice have together?'], '36', ['12', '6', '21'], ['6 × 6 = 36.', '6 × 6 = 36.']),
    m(3, ['ŉ Muntstuk word 100 keer gegooi. Ongeveer hoeveel koppe?', 'A coin is tossed 100 times. About how many heads?'], '50', ['100', '25', '10'], ['100 × ½ = 50.', '100 × ½ = 50.']),
    m(3, ['Die kans op reën is 0,3. Wat is die kans op geen reën?', 'The chance of rain is 0,3. What is the chance of no rain?'], '0,7', ['0,3', '0,03', '1,3'], ['1 − 0,3 = 0,7.', '1 − 0,3 = 0,7.'], 'cloud-with-rain'),
    m(3, ['Wat is P(priemgetal) met een dobbelsteen?', 'What is P(prime number) with one die?'], '1/2', ['1/3', '2/3', '1/6'], ['2, 3, 5 is priem: 3 uit 6.', '2, 3, 5 are prime: 3 out of 6.']),
    m(3, ['ŉ Draaiskyf het 8 gelyke dele; 3 is blou. Wat is P(blou)?', 'A spinner has 8 equal parts; 3 are blue. What is P(blue)?'], '3/8', ['3/5', '1/3', '5/8'], ['3 uit 8.', '3 out of 8.']),
    m(4, ['ŉ Dobbelsteen word 60 keer gegooi. Ongeveer hoeveel sesse?', 'A die is rolled 60 times. About how many sixes?'], '10', ['6', '30', '60'], ['60 × 1/6 = 10.', '60 × 1/6 = 10.']),
    m(4, ['P(rooi) = 1/4. Daar word 80 keer getrek (en elke keer teruggesit). Ongeveer hoeveel rooi?', 'P(red) = 1/4. A marble is drawn 80 times (put back each time). About how many reds?'], '20', ['4', '40', '25'], ['80 ÷ 4 = 20.', '80 ÷ 4 = 20.']),
    m(4, ['Twee dobbelstene: wat is P(som 10 of meer)?', 'Two dice: what is P(sum 10 or more)?'], '1/6', ['1/12', '1/3', '1/36'], ['(4,6), (5,5), (6,4), (5,6), (6,5), (6,6): 6 uit 36 = 1/6.', '(4,6), (5,5), (6,4), (5,6), (6,5), (6,6): 6 out of 36 = 1/6.']),
    k(4, ['Sak A het 2 rooi uit 5 albasters. Sak B het 3 rooi uit 8. By watter sak is rooi waarskynliker?', 'Bag A has 2 red out of 5 marbles. Bag B has 3 red out of 8. In which bag is red more likely?'], ['Sak A (0,4 teenoor 0,375)', 'Bag A (0,4 against 0,375)'], [['Sak B (0,375 teenoor 0,4)', 'Bag B (0,375 against 0,4)'], ['Ewe waarskynlik', 'Equally likely'], ['Sak B, want 3 is meer as 2', 'Bag B, because 3 is more than 2']], ['2/5 = 0,4; 3/8 = 0,375.', '2/5 = 0,4; 3/8 = 0,375.']),
    m(4, ['Wat is P(som kleiner as 13) met twee dobbelstene?', 'What is P(sum less than 13) with two dice?'], '1', ['35/36', '1/2', '12/13'], ['Die grootste som is 12: dit is altyd kleiner as 13, dus seker.', 'The biggest sum is 12: it is always less than 13, so certain.']),
    k(5, ['ŉ Muntstuk wys 3 koppe agtereenvolgens. Sam sê stert is nou meer waarskynlik. Is hy reg?', 'A coin shows 3 heads in a row. Sam says tails is now more likely. Is he right?'], ['Nee, die kans op stert is steeds 1/2.', 'No, the chance of tails is still 1/2.'], [['Ja, die muntstuk is "skuld" ŉ stert.', 'Yes, the coin "owes" a tail.'], ['Ja, 3/4.', 'Yes, 3/4.'], ['Nee, dis nou 0.', 'No, it is now 0.']], ['Elke gooi is onafhanklik; die muntstuk onthou niks.', 'Each toss is independent; the coin remembers nothing.']),
    m(5, ['Twee muntstukke word gegooi. Wat is P(albei koppe)?', 'Two coins are tossed. What is P(both heads)?'], '1/4', ['1/2', '1/3', '2/3'], ['Uitkomstes: KK, KS, SK, SS: 4, een gunstig.', 'Outcomes: HH, HT, TH, TT: 4, one favourable.']),
    m(5, ['ŉ Sak het 3 rooi en 5 blou albasters. Twee meer rooi albasters word bygesit. Wat is nou P(rooi)?', 'A bag has 3 red and 5 blue marbles. Two more red marbles are added. What is P(red) now?'], '1/2', ['3/8', '5/8', '2/5'], ['5 rooi uit 10 = 1/2.', '5 red out of 10 = 1/2.']),
  ],
};

// ================= 50 =================
const u50: Unit = {
  id: 'maths-triangles-circles',
  title: B('Driehoeke, hoeke en die sirkel', 'Triangles, angles and the circle'),
  blurb: B('Die geheim van 180°, oppervlakte van ŉ driehoek en hoe ver ŉ wiel rol.', 'The secret of 180°, the area of a triangle and how far a wheel rolls.'),
  pic: 'triangular-ruler',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 3, subject: 'Mathematics', topic: 'Properties of 2-D shapes' }, { grade: 6, term: 4, subject: 'Mathematics', topic: 'Perimeter, area and volume' }],
  pages: [
    {
      title: B('Die hoeksom van ŉ driehoek', 'The angle sum of a triangle'),
      text: B(
        'Die drie hoeke van enige driehoek is saam altyd 180°.\n\nSnoei die drie hoeke van ŉ papierdriehoek af en sit hul punte teen mekaar: hulle vorm ŉ reguit lyn, en ŉ reguit lyn is 180°.\n\nHoeke 50° en 60°? Die derde is 180° − 50° − 60° = 70°.\n\nŉ Driehoek kan dus nie twee regte hoeke (90° + 90° = 180°) of ŉ regte hoek en ŉ stomphoek hê nie: daar sou geen ruimte vir die derde hoek wees nie.',
        'The three angles of any triangle always add up to 180°.\n\nCut the three corners off a paper triangle and place their points together: they form a straight line, and a straight line is 180°.\n\nAngles of 50° and 60°? The third is 180° − 50° − 60° = 70°.\n\nSo a triangle cannot have two right angles (90° + 90° = 180°) or a right angle and an obtuse angle: there would be no room left for the third angle.',
      ),
      diagram: {
        svg: TRI_ANGLES,
        parts: [
          { id: 'a', x: 115, y: 226, name: B('Hoek A', 'Angle A'), info: B('Hierdie hoek is ongeveer 45°.', 'This angle is about 45°.') },
          { id: 'b', x: 285, y: 212, name: B('Hoek B', 'Angle B'), info: B('Ongeveer 66°.', 'About 66°.') },
          { id: 'c', x: 244, y: 98, name: B('Hoek C', 'Angle C'), info: B('Ongeveer 69°. 45° + 66° + 69° = 180°.', 'About 69°. 45° + 66° + 69° = 180°.') },
          { id: 'sum', x: 200, y: 170, name: B('Saam 180°', 'Together 180°'), info: B('Dit geld vir elke driehoek, groot of klein, skerp of stomp.', 'This holds for every triangle, big or small, sharp or blunt.') },
        ],
      },
    },
    {
      title: B('Knip die hoeke af', 'Cut the corners off'),
      text: B(
        'Probeer self: teken ŉ driehoek op papier, kleur die drie hoeke in en skeur hulle af. Sit die drie punte op dieselfde plek langs mekaar neer.\n\nDie drie hoeke vul presies die helfte van ŉ sirkel: ŉ reguit lyn. Dit is hoekom hul som altyd 180° is.',
        'Try it yourself: draw a triangle on paper, colour in the three corners and tear them off. Put the three points together in the same spot, side by side.\n\nThe three angles fill exactly half of a circle: a straight line. That is why their sum is always 180°.',
      ),
      diagram: {
        svg: TRI_LINE,
        parts: [
          { id: 'ha', x: 250, y: 215, name: B('Hoek A', 'Angle A'), info: B('Die blou hoek, ongeveer 45°.', 'The blue angle, about 45°.') },
          { id: 'hb', x: 200, y: 160, name: B('Hoek B', 'Angle B'), info: B('Die groen hoek, ongeveer 66°.', 'The green angle, about 66°.') },
          { id: 'hc', x: 130, y: 200, name: B('Hoek C', 'Angle C'), info: B('Die pienk hoek, ongeveer 69°.', 'The pink angle, about 69°.') },
          { id: 'line', x: 60, y: 250, name: B('Reguit lyn = 180°', 'Straight line = 180°'), info: B('Saam vorm die drie hoeke ŉ halwe draai.', 'Together the three angles make a half turn.') },
        ],
      },
    },
    {
      title: B('Spesiale driehoeke en vierhoeke', 'Special triangles and quadrilaterals'),
      text: B(
        '• Gelyksydige driehoek: drie gelyke sye en drie hoeke van 60°.\n• Gelykbenige driehoek: twee gelyke sye en twee gelyke basishoeke.\n• Reghoekige driehoek: een hoek van 90°.\n\nGelykbenig met 40° bo: die ander twee deel 180° − 40° = 140°, so 70° elk.\n\nŉ Vierhoek se hoeke is saam 360°, want dit bestaan uit twee driehoeke (2 × 180°). 90° + 100° + 80° + x = 360° → x = 90°.',
        '• Equilateral triangle: three equal sides and three angles of 60°.\n• Isosceles triangle: two equal sides and two equal base angles.\n• Right-angled triangle: one angle of 90°.\n\nIsosceles with 40° at the top: the other two share 180° − 40° = 140°, so 70° each.\n\nThe angles of a quadrilateral add up to 360°, because it is made of two triangles (2 × 180°). 90° + 100° + 80° + x = 360° → x = 90°.',
      ),
      pic: 'triangular-ruler',
    },
    {
      title: B('Die oppervlakte van ŉ driehoek', 'The area of a triangle'),
      text: B(
        'ŉ Driehoek is die helfte van ŉ reghoek met dieselfde basis en hoogte.\n\noppervlakte = ½ × basis × hoogte\n\nBasis 10 cm en hoogte 6 cm: ½ × 10 × 6 = 30 cm².\n\nDie hoogte word reghoekig op die basis gemeet, nie langs die skuins kant nie. Die twee geel stukke in die prent is saam presies gelyk aan die blou driehoek.',
        'A triangle is half of a rectangle with the same base and height.\n\narea = ½ × base × height\n\nBase 10 cm and height 6 cm: ½ × 10 × 6 = 30 cm².\n\nThe height is measured at a right angle to the base, not along the slanted side. The two yellow pieces in the picture together equal exactly the blue triangle.',
      ),
      diagram: {
        svg: TRI_AREA,
        parts: [
          { id: 'base', x: 105, y: 220, name: B('Basis', 'Base'), info: B('Die sy waarop die driehoek rus.', 'The side the triangle rests on.') },
          { id: 'height', x: 150, y: 140, name: B('Hoogte', 'Height'), info: B('Reghoekig op die basis, tot by die top.', 'At a right angle to the base, up to the top.') },
          { id: 'tri', x: 230, y: 185, name: B('Die driehoek', 'The triangle'), info: B('Sy oppervlakte is die helfte van die reghoek: ½ × basis × hoogte.', 'Its area is half of the rectangle: ½ × base × height.') },
          { id: 'left', x: 85, y: 100, name: B('Linker stuk', 'Left piece'), info: B('Saam met die regter stuk vorm dit die ander helfte van die reghoek.', 'Together with the right piece it makes the other half of the rectangle.') },
          { id: 'right', x: 270, y: 100, name: B('Regter stuk', 'Right piece'), info: B('Die twee geel driehoeke is saam ook ½ van die reghoek.', 'The two yellow triangles together are also ½ of the rectangle.') },
        ],
      },
    },
    {
      title: B('Die sirkel en pi', 'The circle and pi'),
      text: B(
        'Die deursnee is die lyn deur die middelpunt van kant tot kant. Die radius is die helfte daarvan. Die omtrek van ŉ sirkel is sy afstand rondom.\n\nOmtrek ÷ deursnee is vir elke sirkel dieselfde getal: ongeveer 3,14. Dit heet pi (π).\n\nOmtrek ≈ 3,14 × deursnee.\nDeursnee 10 cm: omtrek ≈ 3,14 × 10 = 31,4 cm.\nŉ Wiel met deursnee 0,5 m rol 3,14 × 0,5 = 1,57 m in een draai.',
        'The diameter is the line through the centre from side to side. The radius is half of it. The circumference of a circle is its distance around.\n\nCircumference ÷ diameter is the same number for every circle: about 3,14. It is called pi (π).\n\nCircumference ≈ 3,14 × diameter.\nDiameter 10 cm: circumference ≈ 3,14 × 10 = 31,4 cm.\nA wheel with diameter 0,5 m rolls 3,14 × 0,5 = 1,57 m in one turn.',
      ),
      diagram: {
        svg: CIRCLE,
        parts: [
          { id: 'centre', x: 200, y: 150, name: B('Middelpunt', 'Centre'), info: B('Elke punt op die sirkel is ewe ver hiervandaan.', 'Every point on the circle is the same distance from here.') },
          { id: 'diameter', x: 130, y: 150, name: B('Deursnee', 'Diameter'), info: B('Deur die middelpunt van kant tot kant: twee keer die radius.', 'Through the centre from side to side: twice the radius.') },
          { id: 'radius', x: 228, y: 115, name: B('Radius', 'Radius'), info: B('Van die middelpunt tot die rand: die helfte van die deursnee.', 'From the centre to the edge: half of the diameter.') },
          { id: 'circ', x: 200, y: 60, name: B('Omtrek', 'Circumference'), info: B('Die rand van die sirkel: ongeveer 3,14 keer die deursnee.', 'The edge of the circle: about 3,14 times the diameter.') },
        ],
      },
      fun: B('Pi is ŉ getal wat nooit eindig nie: 3,14159 … Mense het al meer as ŉ biljoen desimale plekke bereken.', 'Pi is a number that never ends: 3,14159 … People have calculated it to over a trillion decimal places.'),
    },
  ],
  asks: [
    m(1, ['Wat is die som van die hoeke van ŉ driehoek?', 'What is the sum of the angles of a triangle?'], '180°', ['90°', '360°', '100°'], ['Altyd 180°.', 'Always 180°.']),
    m(1, ['Wat is die som van die hoeke van ŉ vierhoek?', 'What is the sum of the angles of a quadrilateral?'], '360°', ['180°', '270°', '90°'], ['Twee driehoeke: 2 × 180° = 360°.', 'Two triangles: 2 × 180° = 360°.']),
    m(1, ['Hoe groot is elke hoek van ŉ gelyksydige driehoek?', 'How big is each angle of an equilateral triangle?'], '60°', ['30°', '90°', '45°'], ['180° ÷ 3 = 60°.', '180° ÷ 3 = 60°.']),
    k(1, ['Watter driehoek het twee gelyke sye?', 'Which triangle has two equal sides?'], ['Gelykbenig', 'Isosceles'], [['Gelyksydig', 'Equilateral'], ['Reghoekig', 'Right-angled'], ['Skaleen', 'Scalene']], ['Gelykbenig = twee gelyke sye; gelyksydig = drie.', 'Isosceles = two equal sides; equilateral = three.']),
    m(2, ['ŉ Driehoek het hoeke van 50° en 60°. Wat is die derde hoek?', 'A triangle has angles of 50° and 60°. What is the third angle?'], '70°', ['110°', '130°', '60°'], ['180° − 50° − 60° = 70°.', '180° − 50° − 60° = 70°.']),
    m(2, ['ŉ Gelykbenige driehoek het ŉ tophoek van 40°. Hoe groot is elke basishoek?', 'An isosceles triangle has a top angle of 40°. How big is each base angle?'], '70°', ['140°', '40°', '35°'], ['180° − 40° = 140°; 140° ÷ 2 = 70°.', '180° − 40° = 140°; 140° ÷ 2 = 70°.']),
    m(2, ['ŉ Vierhoek het hoeke 90°, 100°, 80° en x. Wat is x?', 'A quadrilateral has angles 90°, 100°, 80° and x. What is x?'], '90°', ['70°', '100°', '270°'], ['90 + 100 + 80 = 270; 360 − 270 = 90.', '90 + 100 + 80 = 270; 360 − 270 = 90.']),
    m(2, ['ŉ Driehoek met basis 10 cm en hoogte 6 cm: wat is die oppervlakte?', 'A triangle with base 10 cm and height 6 cm: what is the area?'], '30 cm²', ['60 cm²', '16 cm²', '15 cm²'], ['½ × 10 × 6 = 30.', '½ × 10 × 6 = 30.']),
    m(2, ['Wat is die omtrek van ŉ sirkel met deursnee 10 cm? (Gebruik π ≈ 3,14.)', 'What is the circumference of a circle with diameter 10 cm? (Use π ≈ 3,14.)'], '31,4 cm', ['314 cm', '15,7 cm', '3,14 cm'], ['3,14 × 10 = 31,4 cm.', '3,14 × 10 = 31,4 cm.']),
    m(2, ['ŉ Reghoekige driehoek het ŉ hoek van 35°. Wat is die derde hoek?', 'A right-angled triangle has an angle of 35°. What is the third angle?'], '55°', ['65°', '145°', '35°'], ['90 + 35 = 125; 180 − 125 = 55.', '90 + 35 = 125; 180 − 125 = 55.']),
    m(3, ['Driehoek met basis 8 cm en hoogte 5 cm: oppervlakte?', 'Triangle with base 8 cm and height 5 cm: area?'], '20 cm²', ['40 cm²', '13 cm²', '26 cm²'], ['½ × 8 × 5 = 20.', '½ × 8 × 5 = 20.']),
    m(3, ['Sirkel met deursnee 20 cm: omtrek (π ≈ 3,14)?', 'Circle with diameter 20 cm: circumference (π ≈ 3,14)?'], '62,8 cm', ['6,28 cm', '31,4 cm', '628 cm'], ['3,14 × 20 = 62,8.', '3,14 × 20 = 62,8.']),
    m(3, ['ŉ Gelykbenige driehoek het basishoeke van 55°. Wat is die tophoek?', 'An isosceles triangle has base angles of 55°. What is the top angle?'], '70°', ['55°', '110°', '125°'], ['55 + 55 = 110; 180 − 110 = 70.', '55 + 55 = 110; 180 − 110 = 70.']),
    m(3, ['ŉ Gelyksydige driehoek se omtrek is 18 cm. Hoe lank is een sy?', 'An equilateral triangle has a perimeter of 18 cm. How long is one side?'], '6 cm', ['9 cm', '3 cm', '18 cm'], ['18 ÷ 3 = 6.', '18 ÷ 3 = 6.']),
    m(3, ['ŉ Trapesium het hoeke 70°, 110°, 90° en x. Wat is x?', 'A trapezium has angles 70°, 110°, 90° and x. What is x?'], '90°', ['70°', '180°', '110°'], ['70 + 110 + 90 = 270; 360 − 270 = 90.', '70 + 110 + 90 = 270; 360 − 270 = 90.']),
    m(3, ['Die radius van ŉ sirkel is 5 cm. Wat is die deursnee?', 'The radius of a circle is 5 cm. What is the diameter?'], '10 cm', ['2,5 cm', '5 cm', '25 cm'], ['Deursnee = 2 × radius.', 'Diameter = 2 × radius.']),
    k(4, ['Kan ŉ driehoek twee regte hoeke hê?', 'Can a triangle have two right angles?'], ['Nee, 90° + 90° = 180° laat niks vir die derde hoek.', 'No, 90° + 90° = 180° leaves nothing for the third angle.'], [['Ja, as die derde hoek 0° is.', 'Yes, if the third angle is 0°.'], ['Ja, as dit gelykbenig is.', 'Yes, if it is isosceles.'], ['Ja, as dit groot genoeg is.', 'Yes, if it is big enough.']], ['Die hoeksom is 180°; elke hoek is groter as 0°.', 'The angle sum is 180°; every angle is greater than 0°.']),
    m(4, ['Die hoeke van ŉ driehoek is in die verhouding 1 : 2 : 3. Hoe groot is die grootste?', 'The angles of a triangle are in the ratio 1 : 2 : 3. How big is the largest?'], '90°', ['60°', '30°', '120°'], ['6 dele = 180°; een deel = 30°; 3 dele = 90°.', '6 parts = 180°; one part = 30°; 3 parts = 90°.']),
    m(4, ['ŉ Reghoekige driehoek het sye van 6 cm en 8 cm wat die regte hoek vorm. Oppervlakte?', 'A right-angled triangle has sides of 6 cm and 8 cm forming the right angle. Area?'], '24 cm²', ['48 cm²', '14 cm²', '28 cm²'], ['Een sy is die basis, die ander die hoogte: ½ × 6 × 8 = 24.', 'One side is the base, the other the height: ½ × 6 × 8 = 24.']),
    m(4, ['ŉ Driehoek het oppervlakte 24 cm² en basis 8 cm. Wat is die hoogte?', 'A triangle has area 24 cm² and base 8 cm. What is the height?'], '6 cm', ['3 cm', '12 cm', '4 cm'], ['½ × 8 × h = 24, so 4 × h = 24 en h = 6.', '½ × 8 × h = 24, so 4 × h = 24 and h = 6.']),
    m(4, ['ŉ Fietswiel het deursnee 0,5 m. Hoe ver rol dit in een draai? (π ≈ 3,14)', 'A bicycle wheel has diameter 0,5 m. How far does it roll in one turn? (π ≈ 3,14)'], '1,57 m', ['0,157 m', '3,14 m', '15,7 m'], ['3,14 × 0,5 = 1,57 m.', '3,14 × 0,5 = 1,57 m.'], 'wheel'),
    m(5, ['ŉ Gelykbenige reghoekige driehoek: hoe groot is elke skerp hoek?', 'An isosceles right-angled triangle: how big is each acute angle?'], '45°', ['90°', '30°', '60°'], ['180 − 90 = 90; 90 ÷ 2 = 45°.', '180 − 90 = 90; 90 ÷ 2 = 45°.']),
    k(5, ['Twee driehoeke het albei basis 10 cm en hoogte 6 cm, maar verskillende vorms. Hul oppervlaktes is …', 'Two triangles both have base 10 cm and height 6 cm, but different shapes. Their areas are …'], ['Dieselfde: 30 cm² elk', 'The same: 30 cm² each'], [['Verskillend, want die vorms verskil', 'Different, because the shapes differ'], ['Een is 30 cm² en die ander 60 cm²', 'One is 30 cm² and the other 60 cm²'], ['Dit kan nie bepaal word nie', 'It cannot be worked out']], ['Die formule gebruik net basis en hoogte.', 'The formula uses only base and height.']),
    m(5, ['ŉ Sirkel het omtrek 62,8 cm. Wat is sy deursnee? (π ≈ 3,14)', 'A circle has circumference 62,8 cm. What is its diameter? (π ≈ 3,14)'], '20 cm', ['10 cm', '197 cm', '2 cm'], ['62,8 ÷ 3,14 = 20.', '62,8 ÷ 3,14 = 20.']),
  ],
};

export const UNITS_MATHS5: Unit[] = [u41, u42, u43, u44, u45, u46, u47, u48, u49, u50];
