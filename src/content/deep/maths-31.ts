// Deep course "maths", units 56–60 (coverage gap-fill, round 1): fractions of measures, timetables and time
// intervals, the history of measurement, views of objects, solids, nets and models.
// Decimal comma in both languages (3,5), numbers with a gap (1 250), rand as R12,50. The numeric answers are computed
// from their expressions (see mathkit.ts) and checked by tests/deep-maths30.test.ts.
import { B, type Unit } from './kit';
import { at, c, circ, COL, k, line, path, pg, part, poly, rect } from './mathkit';

const cap = (grade: number, term: 1 | 2 | 3 | 4 | undefined, topic: string) => ({ grade, ...(term ? { term } : {}), subject: 'Mathematics', topic });

// ───────────────────────── 56: fractions of measures ─────────────────────────
const METRE_QUARTERS = (() => {
  let s = '';
  const f = [COL.blue, COL.grn, COL.yel, COL.pnk];
  for (let i = 0; i < 4; i++) s += rect(40 + i * 80, 110, 80, 40, f[i]);
  for (let i = 0; i <= 40; i++) {
    const x = 40 + i * 8;
    s += line(x, 150, x, i % 10 === 0 ? 172 : i % 5 === 0 ? 164 : 158, i % 10 === 0 ? 2 : 1);
  }
  return s;
})();

const u56: Unit = {
  id: 'maths-fractions-measures',
  title: B('Breuke van mate: halwe meters en kwart liters', 'Fractions of measures: half metres and quarter litres'),
  blurb: B('Hoeveel gram is ¾ kg? Wat is ¼ van ŉ uur?', 'How many grams is 3/4 kg? What is a quarter of an hour?'),
  pic: 'straight-ruler',
  ages: ['9-11'],
  caps: [cap(4, 2, 'Length'), cap(4, 4, 'Mass'), cap(4, 3, 'Capacity/volume'), cap(5, 2, 'Length'), cap(5, 3, 'Capacity/volume'), cap(6, 2, 'Length')],
  pages: [
    pg(
      ['ŉ Breuk van ŉ eenheid', 'A fraction of a unit'],
      [
        'Om ŉ breuk van ŉ meeteenheid in ŉ kleiner eenheid te skryf, deel die eenheid en maal.\n\n1 m = 100 cm, so 1/2 m = 50 cm en 3/4 m = 3 × 25 = 75 cm.\n1 km = 1 000 m, so 1/4 km = 250 m.\n1 kg = 1 000 g, so 3/4 kg = 750 g.\n1 l = 1 000 ml, so 1/5 l = 200 ml.\n1 uur = 60 minute, so 1/4 uur = 15 minute.',
        'To write a fraction of a unit in a smaller unit, divide the unit and multiply.\n\n1 m = 100 cm, so 1/2 m = 50 cm and 3/4 m = 3 × 25 = 75 cm.\n1 km = 1 000 m, so 1/4 km = 250 m.\n1 kg = 1 000 g, so 3/4 kg = 750 g.\n1 l = 1 000 ml, so 1/5 l = 200 ml.\n1 hour = 60 minutes, so 1/4 hour = 15 minutes.',
      ],
      {
        diagram: {
          svg: METRE_QUARTERS,
          parts: [
            part('zero', 40, 110, ['Nul', 'Zero'], ['Die begin van die meter: 0 cm.', 'The start of the metre: 0 cm.']),
            part('q1', 120, 110, ['1/4 m', '1/4 m'], ['Een kwart: 100 cm ÷ 4 = 25 cm.', 'One quarter: 100 cm ÷ 4 = 25 cm.']),
            part('q2', 200, 110, ['1/2 m', '1/2 m'], ['ŉ Halwe meter = twee kwarte = 50 cm.', 'A half metre = two quarters = 50 cm.']),
            part('q3', 280, 110, ['3/4 m', '3/4 m'], ['Drie kwarte: 3 × 25 cm = 75 cm.', 'Three quarters: 3 × 25 cm = 75 cm.']),
            part('one', 360, 110, ['1 m', '1 m'], ['Die hele meter = 100 cm = vier kwarte.', 'The whole metre = 100 cm = four quarters.']),
          ],
        },
      },
    ),
    pg(
      ['ŉ Breuk van ŉ hoeveelheid', 'A fraction of an amount'],
      [
        'Vir ŉ breuk met ŉ noemer wat nie 2 of 4 is nie: deel deur die noemer, en maal met die teller.\n\n3/5 van 1 km: 1 000 ÷ 5 = 200 m, en 3 × 200 = 600 m.\n2/5 van 1 kg: 1 000 ÷ 5 = 200 g, en 2 × 200 = 400 g.\n3/8 van 1 l: 1 000 ÷ 8 = 125 ml, en 3 × 125 = 375 ml.\n\nSkakel altyd eers om na die kleiner eenheid, dan is die somme met heelgetalle.',
        'For a fraction with a denominator that is not 2 or 4: divide by the denominator and multiply by the numerator.\n\n3/5 of 1 km: 1 000 ÷ 5 = 200 m, and 3 × 200 = 600 m.\n2/5 of 1 kg: 1 000 ÷ 5 = 200 g, and 2 × 200 = 400 g.\n3/8 of 1 l: 1 000 ÷ 8 = 125 ml, and 3 × 125 = 375 ml.\n\nAlways convert to the smaller unit first, then the sums use whole numbers.',
      ],
      { pic: 'balance-scale' },
    ),
    pg(
      ['Gemengde getalle in mate', 'Mixed numbers in measures'],
      [
        'ŉ Gemengde getal het heelgetalle en ŉ breuk: 2 1/2 m is 2 m en nog ŉ halwe meter.\n\n2 1/2 m = 2 × 100 + 50 = 250 cm.\n1 3/4 l = 1 000 + 750 = 1 750 ml.\n3 1/4 kg = 3 000 + 250 = 3 250 g.\n\nSkakel die heelgetalle en die breuk elk om en tel die dele bymekaar.',
        'A mixed number has whole numbers and a fraction: 2 1/2 m is 2 m and another half metre.\n\n2 1/2 m = 2 × 100 + 50 = 250 cm.\n1 3/4 l = 1 000 + 750 = 1 750 ml.\n3 1/4 kg = 3 000 + 250 = 3 250 g.\n\nConvert the wholes and the fraction separately and add the parts.',
      ],
      { pic: 'abacus', fun: ['ŉ Gewone melkkarton hou 1 l; ŉ halwe liter-karton hou 500 ml en ŉ kwart liter 250 ml.', 'A normal milk carton holds 1 l; a half-litre carton holds 500 ml and a quarter-litre carton 250 ml.'] },
    ),
    pg(
      ['Sny, skink en deel', 'Cut, pour and share'],
      [
        'Hoeveel stukke van 3/4 m kan jy van 5 m tou sny? Skakel om: 5 m = 500 cm en 3/4 m = 75 cm. 500 ÷ 75 gee 6 met 50 cm oor. Jy kry 6 volle stukke.\n\nOf: ŉ 2 l-bottel het 8 glase van 1/4 l? Elke liter gee 4 glase: 2 × 4 = 8.\n\nVir verskille: 2 1/2 km − 3/4 km = 2 500 m − 750 m = 1 750 m.',
        'How many pieces of 3/4 m can you cut from 5 m of rope? Convert: 5 m = 500 cm and 3/4 m = 75 cm. 500 ÷ 75 gives 6 with 50 cm left over. You get 6 full pieces.\n\nOr: how many glasses of 1/4 l does a 2 l bottle fill? Each litre gives 4 glasses: 2 × 4 = 8.\n\nFor differences: 2 1/2 km − 3/4 km = 2 500 m − 750 m = 1 750 m.',
      ],
      { pic: 'glass-of-milk' },
    ),
  ],
  asks: [
    c(1, ['Hoeveel cm is 1/2 m?', 'How many cm is 1/2 m?'], '1 ÷ 2 × 100', '# cm', ['=A÷10', '=A×2', '=A+25'], ['100 cm ÷ 2 = 50 cm.', '100 cm ÷ 2 = 50 cm.']),
    c(1, ['Hoeveel meter is 1/4 km?', 'How many metres is 1/4 km?'], '1 ÷ 4 × 1 000', '# m', ['=A÷10', '=A×4', '=A+50'], ['1 000 m ÷ 4 = 250 m.', '1 000 m ÷ 4 = 250 m.']),
    c(1, ['Hoeveel gram is 3/4 kg?', 'How many grams is 3/4 kg?'], '3 ÷ 4 × 1 000', '# g', ['=A÷10', '=A+250', '=A−250'], ['1 000 g ÷ 4 = 250 g en 3 × 250 = 750 g.', '1 000 g ÷ 4 = 250 g and 3 × 250 = 750 g.']),
    c(1, ['Hoeveel ml is 1/5 l?', 'How many ml is 1/5 l?'], '1 ÷ 5 × 1 000', '# ml', ['=A÷10', '=A×5', '=A+100'], ['1 000 ml ÷ 5 = 200 ml.', '1 000 ml ÷ 5 = 200 ml.']),
    c(2, ['Hoeveel minute is 1/4 uur?', 'How many minutes is 1/4 hour?'], '60 ÷ 4', '# min', ['=60 ÷ 2', '=A+10', '=A÷3'], ['60 minute ÷ 4 = 15 minute.', '60 minutes ÷ 4 = 15 minutes.']),
    c(2, ['Hoeveel meter is 3/5 van 1 km?', 'How many metres is 3/5 of 1 km?'], '1 000 ÷ 5 × 3', '# m', ['=1 000 ÷ 5', '=1 000 ÷ 5 × 2', '=1 000 − 3 × 5'], ['1 000 ÷ 5 = 200 en 3 × 200 = 600 m.', '1 000 ÷ 5 = 200 and 3 × 200 = 600 m.']),
    c(2, ['Hoeveel cm is 2 1/2 m?', 'How many cm is 2 1/2 m?'], '2 × 100 + 100 ÷ 2', '# cm', ['=A÷10', '=A+50', '=2 × 100 + 5'], ['2 m = 200 cm en 1/2 m = 50 cm: 250 cm.', '2 m = 200 cm and 1/2 m = 50 cm: 250 cm.']),
    c(2, ['Hoeveel ml is 1 3/4 l?', 'How many ml is 1 3/4 l?'], '1 000 + 3 ÷ 4 × 1 000', '# ml', ['=1 000 + 34', '=A÷10', '=A+250'], ['1 l = 1 000 ml en 3/4 l = 750 ml: 1 750 ml.', '1 l = 1 000 ml and 3/4 l = 750 ml: 1 750 ml.']),
    c(2, ['Hoeveel gram is 3 1/4 kg?', 'How many grams is 3 1/4 kg?'], '3 × 1 000 + 1 000 ÷ 4', '# g', ['=A÷10', '=3 × 1 000 + 14', '=A+250'], ['3 kg = 3 000 g en 1/4 kg = 250 g: 3 250 g.', '3 kg = 3 000 g and 1/4 kg = 250 g: 3 250 g.']),
    c(2, ['ŉ Lint van 2 m word in stukke van 1/4 m gesny. Hoeveel stukke?', 'A ribbon of 2 m is cut into pieces of 1/4 m. How many pieces?'], '2 × 4', '#', ['=2 ÷ 4', '=A+4', '=2 + 4'], ['Elke meter gee 4 kwarte: 2 × 4 = 8 stukke.', 'Each metre gives 4 quarters: 2 × 4 = 8 pieces.']),
    c(3, ['ŉ Bottel hou 3/4 l. Hoeveel ml in 3 bottels?', 'A bottle holds 3/4 l. How many ml in 3 bottles?'], '3 × 3 ÷ 4 × 1 000', '# ml', ['=A÷10', '=3 × 750 + 750', '=A−750'], ['3/4 l = 750 ml; 3 × 750 = 2 250 ml.', '3/4 l = 750 ml; 3 × 750 = 2 250 ml.'], 'baby-bottle'),
    c(3, ['ŉ Pad is 2 1/2 km lank. Zola het 3/4 km gestap. Hoeveel meter bly oor?', 'A road is 2 1/2 km long. Zola has walked 3/4 km. How many metres are left?'], '2 × 1 000 + 1 000 ÷ 2 − 3 ÷ 4 × 1 000', '# m', ['=A÷10', '=2 500 + 750', '=A+500'], ['2 500 m − 750 m = 1 750 m.', '2 500 m − 750 m = 1 750 m.']),
    c(3, ['ŉ Tenk hou 1 1/2 kl. 3/4 kl is gebruik. Hoeveel liter is oor?', 'A tank holds 1 1/2 kl. 3/4 kl has been used. How many litres are left?'], '1 000 + 1 000 ÷ 2 − 3 ÷ 4 × 1 000', '# l', ['=A÷10', '=A+250', '=A+500'], ['1 500 l − 750 l = 750 l. (1 kl = 1 000 l.)', '1 500 l − 750 l = 750 l. (1 kl = 1 000 l.)']),
    k(3, ['Watter lengte is die langste?', 'Which length is the longest?'], ['0,8 m', '0,8 m'], [['3/4 m', '3/4 m'], ['70 cm', '70 cm'], ['700 mm', '700 mm']], ['Alles in cm: 0,8 m = 80 cm; 3/4 m = 75 cm; 70 cm; 700 mm = 70 cm.', 'Everything in cm: 0,8 m = 80 cm; 3/4 m = 75 cm; 70 cm; 700 mm = 70 cm.']),
    k(3, ['Hoeveel volle stukke van 3/4 m kan jy van 5 m tou sny?', 'How many full pieces of 3/4 m can you cut from 5 m of rope?'], ['6', '6'], [['7', '7'], ['5', '5'], ['8', '8']], ['500 cm ÷ 75 cm gee 6, met 50 cm oor. Die sewende stuk sou net 50 cm wees.', '500 cm ÷ 75 cm gives 6, with 50 cm left. A seventh piece would be only 50 cm.']),
    c(3, ['Drie toustukke is elk 2/5 m lank. Hoeveel cm altesaam?', 'Three pieces of rope are each 2/5 m long. How many cm altogether?'], '3 × 2 ÷ 5 × 100', '# cm', ['=A÷10', '=3 × 2 ÷ 5', '=A+40'], ['2/5 m = 40 cm; 3 × 40 = 120 cm.', '2/5 m = 40 cm; 3 × 40 = 120 cm.']),
    k(4, ['Lerato sê 3/4 km is 34 m. Wat is verkeerd?', 'Lerato says 3/4 km is 34 m. What is wrong?'], ['Sy het die teller en noemer langs mekaar geskryf; 3/4 km = 3 ÷ 4 × 1 000 = 750 m.', 'She wrote the numerator and denominator next to each other; 3/4 km = 3 ÷ 4 × 1 000 = 750 m.'], [['Niks: 34 m is reg.', 'Nothing: 34 m is right.'], ['3/4 km is 304 m.', '3/4 km is 304 m.'], ['3/4 km is 75 m.', '3/4 km is 75 m.']], ['Deel 1 000 m deur 4 en vermenigvuldig met 3.', 'Divide 1 000 m by 4 and multiply by 3.']),
    c(4, ['ŉ Resep gebruik 1/4 l melk per bondel. Hoeveel ml vir 7 bondels?', 'A recipe uses 1/4 l of milk per batch. How many ml for 7 batches?'], '7 × 1 ÷ 4 × 1 000', '# ml', ['=A÷10', '=A+250', '=7 × 1 000'], ['1/4 l = 250 ml; 7 × 250 = 1 750 ml.', '1/4 l = 250 ml; 7 × 250 = 1 750 ml.'], 'glass-of-milk'),
    k(4, ['Wat is meer: 2/5 kg rys of 450 g rys?', 'Which is more: 2/5 kg of rice or 450 g of rice?'], ['450 g', '450 g'], [['2/5 kg', '2/5 kg'], ['Hulle is ewe veel.', 'They are the same amount.'], ['Dit kan nie vergelyk word nie.', 'They cannot be compared.']], ['2/5 kg = 1 000 ÷ 5 × 2 = 400 g, en 450 g is meer.', '2/5 kg = 1 000 ÷ 5 × 2 = 400 g, and 450 g is more.']),
    c(4, ['Sipho fiets 1/4 km elke minuut. Hoeveel meter in 12 minute?', 'Sipho cycles 1/4 km every minute. How many metres in 12 minutes?'], '12 × 1 ÷ 4 × 1 000', '# m', ['=A÷10', '=A÷100', '=A+250'], ['1/4 km = 250 m; 12 × 250 = 3 000 m.', '1/4 km = 250 m; 12 × 250 = 3 000 m.'], 'bicycle'),
    c(4, ['Twee toue is 1 3/4 m en 2 1/2 m lank. Hoeveel cm altesaam?', 'Two ropes are 1 3/4 m and 2 1/2 m long. How many cm altogether?'], '1 × 100 + 3 ÷ 4 × 100 + 2 × 100 + 1 ÷ 2 × 100', '# cm', ['=A÷10', '=A+50', '=1 + 3 ÷ 4 + 2 + 1 ÷ 2'], ['175 cm + 250 cm = 425 cm.', '175 cm + 250 cm = 425 cm.']),
    c(5, ['ŉ Kruik hou 2 l. Hoeveel glase van 1/8 l kan jy skink?', 'A jug holds 2 l. How many glasses of 1/8 l can you pour?'], '2 × 8', '#', ['=2 ÷ 8', '=A+8', '=A÷2'], ['Elke liter gee 8 glase: 2 × 8 = 16.', 'Each litre gives 8 glasses: 2 × 8 = 16.']),
    c(5, ['Sam hardloop 6 dae lank 3/4 km per dag en op die sewende dag 1 1/2 km. Hoeveel meter altesaam?', 'Sam runs 3/4 km a day for 6 days and 1 1/2 km on the seventh day. How many metres altogether?'], '6 × 3 ÷ 4 × 1 000 + 1 000 + 1 000 ÷ 2', '# m', ['=A÷10', '=6 × 750', '=A+750'], ['6 × 750 m = 4 500 m; plus 1 500 m = 6 000 m.', '6 × 750 m = 4 500 m; plus 1 500 m = 6 000 m.']),
    c(5, ['ŉ 2 l-bottel het 3/8 l daaruit gedrink. Hoeveel ml bly oor?', 'From a 2 l bottle 3/8 l has been drunk. How many ml are left?'], '2 × 1 000 − 3 ÷ 8 × 1 000', '# ml', ['=2 × 1 000 − 38', '=A+250', '=3 ÷ 8 × 1 000'], ['3/8 l = 3 × 125 = 375 ml; 2 000 ml − 375 ml = 1 625 ml.', '3/8 l = 3 × 125 = 375 ml; 2 000 ml − 375 ml = 1 625 ml.']),
  ],
};


// ───────────────────────── 57: timetables and time intervals ─────────────────────────
const TIMETABLE = (() => {
  let s = '';
  const x = [40, 150, 260], w = [110, 110, 100];
  for (let r = 0; r < 5; r++)
    for (let ci = 0; ci < 3; ci++) s += rect(x[ci], 50 + r * 42, w[ci], 42, r === 0 ? '#b9dcff' : ci === 0 ? COL.grey : r % 2 ? COL.white : '#f6fbff');
  s += rect(150, 50 + 3 * 42, 210, 42, COL.yel);
  return s;
})();
const ELAPSED = (() => {
  let s = rect(58, 150, 29, 30, COL.yel) + rect(87, 150, 226, 30, COL.blue) + rect(313, 150, 38, 30, COL.pnk);
  [87, 200, 313].forEach((x) => (s += line(x, 150, x, 192, 2)));
  s += line(58, 150, 58, 192, 2) + line(351, 150, 351, 192, 2);
  s += path('M58 140 Q58 128 70 128 H339 Q351 128 351 140', 'none');
  return s;
})();

const u57: Unit = {
  id: 'maths-timetables-intervals',
  title: B('Rooster en tydsduur', 'Timetables and time intervals'),
  blurb: B('Wanneer kom die bus? Hoe lank duur die rit?', 'When does the bus come? How long is the trip?'),
  pic: 'bus',
  ages: ['9-11'],
  caps: [cap(4, 1, 'Time'), cap(5, 1, 'Time'), cap(5, 3, 'Time'), cap(6, 1, 'Time')],
  pages: [
    pg(
      ['ŉ Rooster lees', 'Reading a timetable'],
      [
        'ŉ Tydtabel (rooster) wys wanneer dinge gebeur: busse, treine, taxi’s, TV-programme en skoollesse. Elke ry is een rit; kolomme wys die vertrek- en aankomstye.\n\nTydtabelle gebruik dikwels die 24-uur-horlosie: 14:30 is 2:30 in die middag, en 18:45 is 6:45 saans. Vir tye ná 12:00 tel jy 12 uur by die 12-uur-tyd.\n\nSoek eers die regte ry en dan die regte kolom.',
        'A timetable (schedule) shows when things happen: buses, trains, taxis, TV programmes and school lessons. Each row is one trip; the columns show the departure and arrival times.\n\nTimetables often use the 24-hour clock: 14:30 is 2:30 in the afternoon, and 18:45 is 6:45 in the evening. For times after 12:00 you add 12 hours to the 12-hour time.\n\nFirst find the right row and then the right column.',
      ],
      {
        diagram: {
          svg: TIMETABLE,
          parts: [
            part('head', 100, 71, ['Kopry', 'Header row'], ['Die kolomopskrifte sê wat in elke kolom staan.', 'The column headings tell you what is in each column.']),
            part('place', 95, 113, ['Plekkolom', 'Place column'], ['Die plekke of ritnommers staan hier.', 'The places or trip numbers are listed here.']),
            part('dep', 205, 113, ['Vertrektyd', 'Departure time'], ['Die tyd wat die bus of trein wegtrek.', 'The time the bus or train leaves.']),
            part('arr', 310, 113, ['Aankomstyd', 'Arrival time'], ['Die tyd wat dit by die bestemming kom.', 'The time it reaches the destination.']),
            part('row', 255, 197, ['ŉ Ry = een rit', 'A row = one trip'], ['Lees van links na regs: waar, wanneer weg, wanneer daar.', 'Read from left to right: where, when it leaves, when it arrives.']),
          ],
        },
      },
    ),
    pg(
      ['Verlope tyd', 'Elapsed time'],
      [
        'Verlope tyd is hoe lank iets duur: van die begintyd tot die eindtyd.\n\nBus vertrek 08:45 en kom 11:20 aan. Maak sprongetjies tot by die volle uur:\n08:45 → 09:00 is 15 min; 09:00 → 11:00 is 2 h; 11:00 → 11:20 is 20 min.\nSaam: 15 min + 2 h + 20 min = 2 h 35 min.\n\nOor middernag? 22:30 → 24:00 is 1 h 30 min; 00:00 → 02:10 is 2 h 10 min; saam 3 h 40 min.',
        'Elapsed time is how long something lasts: from the start time to the end time.\n\nA bus leaves at 08:45 and arrives at 11:20. Make jumps to the full hour:\n08:45 → 09:00 is 15 min; 09:00 → 11:00 is 2 h; 11:00 → 11:20 is 20 min.\nTogether: 15 min + 2 h + 20 min = 2 h 35 min.\n\nPast midnight? 22:30 → 24:00 is 1 h 30 min; 00:00 → 02:10 is 2 h 10 min; together 3 h 40 min.',
      ],
      {
        diagram: {
          svg: ELAPSED,
          parts: [
            part('start', 58, 192, ['Begin 08:45', 'Start 08:45'], ['Die bus vertrek.', 'The bus leaves.']),
            part('j1', 72, 164, ['+ 15 min', '+ 15 min'], ['Spring eers tot die volle uur: 09:00.', 'First jump to the full hour: 09:00.']),
            part('j2', 200, 164, ['+ 2 uur', '+ 2 hours'], ['Spring van 09:00 tot 11:00.', 'Jump from 09:00 to 11:00.']),
            part('j3', 332, 164, ['+ 20 min', '+ 20 min'], ['Die laaste klein sprong tot 11:20.', 'The last small jump to 11:20.']),
            part('end', 351, 192, ['Einde 11:20', 'End 11:20'], ['Die bus kom aan.', 'The bus arrives.']),
            part('total', 205, 128, ['Altesaam 2 h 35 min', 'Altogether 2 h 35 min'], ['Tel die drie spronge bymekaar.', 'Add up the three jumps.']),
          ],
        },
      },
    ),
    pg(
      ['Tydeenhede omskakel', 'Converting units of time'],
      [
        'Onthou: 1 minuut = 60 sekondes; 1 uur = 60 minute; 1 dag = 24 uur; 1 week = 7 dae.\n\nVan groot na klein eenheid: maal. 2 h 15 min = 2 × 60 + 15 = 135 min.\n3 min 20 s = 3 × 60 + 20 = 200 s.\n2 dae 6 uur = 2 × 24 + 6 = 54 uur.\n\nVan klein na groot: deel. 135 min ÷ 60 = 2 met 15 oor, dus 2 h 15 min. Tyd gaan in 60’s, nie in 100’s nie: 1 h 75 min bestaan nie, dit is 2 h 15 min.',
        'Remember: 1 minute = 60 seconds; 1 hour = 60 minutes; 1 day = 24 hours; 1 week = 7 days.\n\nFrom a big to a small unit: multiply. 2 h 15 min = 2 × 60 + 15 = 135 min.\n3 min 20 s = 3 × 60 + 20 = 200 s.\n2 days 6 hours = 2 × 24 + 6 = 54 hours.\n\nFrom small to big: divide. 135 min ÷ 60 = 2 with 15 left, so 2 h 15 min. Time goes in 60s, not in 100s: 1 h 75 min does not exist, it is 2 h 15 min.',
      ],
      { pic: 'stopwatch', fun: ['ŉ Dag het 24 × 60 × 60 = 86 400 sekondes!', 'A day has 24 × 60 × 60 = 86 400 seconds!'] },
    ),
    pg(
      ['Beplan met tyd', 'Planning with time'],
      [
        'Eindtyd = begintyd + tydsduur. ŉ Fliek begin 18:45 en duur 2 h 20 min: 18:45 + 2 h = 20:45, en 20:45 + 20 min = 21:05.\n\nBegintyd = eindtyd − tydsduur: die skoolbus moet teen 07:30 by die skool wees, die rit is 50 min en die loop na die stopplek 10 min. 07:30 − 50 min = 06:40; 06:40 − 10 min = 06:30. Vertrek om 06:30.\n\nBusse elke 45 minute vanaf 06:00? 06:00; 06:45; 07:30; 08:15 … die 6de bus is 5 × 45 = 225 min ná 06:00, om 09:45.',
        'End time = start time + duration. A film starts at 18:45 and lasts 2 h 20 min: 18:45 + 2 h = 20:45, and 20:45 + 20 min = 21:05.\n\nStart time = end time − duration: the school bus must reach school by 07:30, the trip is 50 min and the walk to the stop 10 min. 07:30 − 50 min = 06:40; 06:40 − 10 min = 06:30. Leave at 06:30.\n\nBuses every 45 minutes from 06:00? 06:00; 06:45; 07:30; 08:15 … the 6th bus is 5 × 45 = 225 min after 06:00, at 09:45.',
      ],
      { pic: 'alarm-clock' },
    ),
  ],
  asks: [
    c(1, ['Hoeveel minute is daar in 2 uur?', 'How many minutes are there in 2 hours?'], '2 × 60', '# min', ['=A÷2', '=A+60', '=A÷60'], ['1 uur = 60 minute, dus 2 × 60 = 120.', '1 hour = 60 minutes, so 2 × 60 = 120.']),
    c(1, ['Hoeveel sekondes is daar in 3 minute?', 'How many seconds are there in 3 minutes?'], '3 × 60', '# s', ['=A÷60', '=A+60', '=A÷2'], ['1 minuut = 60 sekondes: 3 × 60 = 180.', '1 minute = 60 seconds: 3 × 60 = 180.']),
    c(1, ['ŉ Fliek begin 14:30 en duur 1 uur. Wanneer eindig dit?', 'A film starts at 14:30 and lasts 1 hour. When does it end?'], '14 × 60 + 30 + 60', 'clock', ['=A−60', '=A+30', '=A+60'], ['14:30 + 1 uur = 15:30.', '14:30 + 1 hour = 15:30.'], 'film-projector'),
    k(1, ['Watter tyd is 6 uur saans op die 24-uur-horlosie?', 'Which time is 6 in the evening on the 24-hour clock?'], ['18:00', '18:00'], [['06:00', '06:00'], ['16:00', '16:00'], ['08:00', '08:00']], ['Tel 12 by 6: 6 + 12 = 18.', 'Add 12 to 6: 6 + 12 = 18.']),
    c(2, ['ŉ Bus vertrek 08:45 en kom 11:20 aan. Hoe lank is die rit?', 'A bus leaves at 08:45 and arrives at 11:20. How long is the trip?'], '11 × 60 + 20 − 8 × 60 − 45', 'dur', ['=A+50', '=A−30', '=A+60'], ['15 min tot 09:00, 2 h tot 11:00, nog 20 min: 2 h 35 min.', '15 min to 09:00, 2 h to 11:00, another 20 min: 2 h 35 min.'], 'bus'),
    c(2, ['Skakel 2 h 15 min om na minute.', 'Convert 2 h 15 min to minutes.'], '2 × 60 + 15', '# min', ['#215', '=A−15', '=A+60'], ['2 × 60 = 120 en 120 + 15 = 135.', '2 × 60 = 120 and 120 + 15 = 135.']),
    c(2, ['ŉ Taxi vertrek 06:50 en die rit duur 1 h 45 min. Wanneer kom dit aan?', 'A taxi leaves at 06:50 and the trip takes 1 h 45 min. When does it arrive?'], '6 × 60 + 50 + 60 + 45', 'clock', ['=A+10', '=A−60', '=A+60'], ['06:50 + 1 h = 07:50; + 45 min = 08:35 (07:50 + 10 min = 08:00, dan nog 35 min).', '06:50 + 1 h = 07:50; + 45 min = 08:35 (07:50 + 10 min = 08:00, then 35 min more).'], 'minibus'),
    c(2, ['Thandi se skooldag begin 07:45 en eindig 14:15. Hoe lank is sy by die skool?', 'Thandi’s school day starts at 07:45 and ends at 14:15. How long is she at school?'], '14 × 60 + 15 − 7 × 60 − 45', 'dur', ['=A+30', '=A+15', '=A−60'], ['07:45 → 08:00 is 15 min; 08:00 → 14:00 is 6 h; 14:00 → 14:15 is 15 min: 6 h 30 min.', '07:45 → 08:00 is 15 min; 08:00 → 14:00 is 6 h; 14:00 → 14:15 is 15 min: 6 h 30 min.'], 'school'),
    c(2, ['Skakel 3 min 20 s om na sekondes.', 'Convert 3 min 20 s to seconds.'], '3 × 60 + 20', '# s', ['#320', '=A÷2', '=A+60'], ['3 × 60 = 180 en 180 + 20 = 200.', '3 × 60 = 180 and 180 + 20 = 200.']),
    c(2, ['ŉ Swemmer se rondtes was 1 min 5 s en 58 s. Hoeveel sekondes altesaam?', 'A swimmer’s laps were 1 min 5 s and 58 s. How many seconds altogether?'], '60 + 5 + 58', '# s', ['=A−60', '=A+10', '#163'], ['1 min 5 s = 65 s en 65 + 58 = 123 s.', '1 min 5 s = 65 s and 65 + 58 = 123 s.'], 'stopwatch'),
    c(3, ['ŉ Trein vertrek 22:30 en kom 02:10 die volgende dag aan. Hoe lank is die rit?', 'A train leaves at 22:30 and arrives at 02:10 the next day. How long is the trip?'], '2 × 60 + 10 + 24 × 60 − 22 × 60 − 30', 'dur', ['=A+60', '=A+20', '=A−20'], ['22:30 → 24:00 is 1 h 30 min en 00:00 → 02:10 is 2 h 10 min: saam 3 h 40 min.', '22:30 → 24:00 is 1 h 30 min and 00:00 → 02:10 is 2 h 10 min: together 3 h 40 min.'], 'train'),
    c(3, ['ŉ Fliek begin 18:45 en duur 2 h 20 min. Wanneer eindig dit?', 'A film starts at 18:45 and lasts 2 h 20 min. When does it end?'], '18 × 60 + 45 + 2 × 60 + 20', 'clock', ['=A−60', '=A+60', '=A+10'], ['18:45 + 2 h = 20:45; + 15 min = 21:00; + 5 min = 21:05.', '18:45 + 2 h = 20:45; + 15 min = 21:00; + 5 min = 21:05.']),
    c(3, ['ŉ Sokkerwedstryd begin 15:00: 45 min, 15 min rustyd, 45 min. Wanneer eindig dit?', 'A soccer match starts at 15:00: 45 min, 15 min half-time, 45 min. When does it end?'], '15 × 60 + 45 + 15 + 45', 'clock', ['=A+15', '=A−15', '=A+60'], ['45 + 15 + 45 = 105 min = 1 h 45 min; 15:00 + 1 h 45 min = 16:45.', '45 + 15 + 45 = 105 min = 1 h 45 min; 15:00 + 1 h 45 min = 16:45.'], 'soccer-ball'),
    c(3, ['Die skoolbus moet teen 07:30 by die skool wees. Die rit is 50 min en die loop na die stopplek 10 min. Wat is die laaste tyd om van die huis af te gaan?', 'The school bus must reach school by 07:30. The trip is 50 min and the walk to the stop 10 min. What is the latest time to leave home?'], '7 × 60 + 30 − 50 − 10', 'clock', ['=A+10', '=A−10', '=A+60'], ['50 + 10 = 60 min = 1 h; 07:30 − 1 h = 06:30.', '50 + 10 = 60 min = 1 h; 07:30 − 1 h = 06:30.']),
    c(3, ['Skakel 2 dae 6 uur om na uur.', 'Convert 2 days 6 hours to hours.'], '2 × 24 + 6', '# h', ['#26', '=A+24', '=A÷2'], ['2 × 24 = 48 en 48 + 6 = 54.', '2 × 24 = 48 and 48 + 6 = 54.']),
    c(3, ['Hoeveel minute is 3/4 uur en 1/2 uur saam?', 'How many minutes are 3/4 hour and 1/2 hour together?'], '3 ÷ 4 × 60 + 1 ÷ 2 × 60', '# min', ['=A+15', '=A−15', '=3 ÷ 4 + 1 ÷ 2'], ['3/4 uur = 45 min en 1/2 uur = 30 min: 75 min (1 h 15 min).', '3/4 hour = 45 min and 1/2 hour = 30 min: 75 min (1 h 15 min).']),
    k(4, ['Ben skryf 08:45 + 1 h 30 min = 09:75. Wat is verkeerd?', 'Ben writes 08:45 + 1 h 30 min = 09:75. What is wrong?'], ['ŉ Uur het 60 minute; 75 min = 1 h 15 min, so die antwoord is 10:15.', 'An hour has 60 minutes; 75 min = 1 h 15 min, so the answer is 10:15.'], [['Niks: 09:75 is reg.', 'Nothing: 09:75 is right.'], ['Dit moes 10:45 wees.', 'It should be 10:45.'], ['Dit moes 08:75 wees.', 'It should be 08:75.']], ['Tyd gaan in 60’s: 09:75 bestaan nie. 08:45 + 1 h = 09:45 en + 30 min = 10:15.', 'Time goes in 60s: 09:75 does not exist. 08:45 + 1 h = 09:45 and + 30 min = 10:15.']),
    c(4, ['Busse vertrek elke 45 minute vanaf 06:00. Wanneer vertrek die 6de bus?', 'Buses leave every 45 minutes from 06:00. When does the 6th bus leave?'], '6 × 60 + 5 × 45', 'clock', ['=6 × 60 + 6 × 45', '=A−45', '=A+15'], ['Die 6de bus is 5 sprongetjies van 45 min ná 06:00: 225 min = 3 h 45 min; 09:45.', 'The 6th bus is 5 jumps of 45 min after 06:00: 225 min = 3 h 45 min; 09:45.']),
    c(4, ['Hoeveel minute is daar tussen 13:50 en 16:05?', 'How many minutes are there between 13:50 and 16:05?'], '16 × 60 + 5 − 13 × 60 − 50', '# min', ['=A+60', '=A−10', '=A+30'], ['13:50 → 14:00 is 10 min; 14:00 → 16:00 is 120 min; nog 5 min: 135 min.', '13:50 → 14:00 is 10 min; 14:00 → 16:00 is 120 min; another 5 min: 135 min.']),
    c(4, ['ŉ Satelliet gaan elke 90 minute een keer om die Aarde. Hoeveel rondtes in 24 uur?', 'A satellite goes round the Earth once every 90 minutes. How many orbits in 24 hours?'], '24 × 60 ÷ 90', '#', ['=A+4', '=A−4', '=A×2'], ['24 uur = 1 440 min; 1 440 ÷ 90 = 16.', '24 hours = 1 440 min; 1 440 ÷ 90 = 16.'], 'satellite'),
    c(4, ['Bus A vertrek elke 12 min en bus B elke 20 min. Albei vertrek om 07:00. Wanneer vertrek hulle weer saam?', 'Bus A leaves every 12 min and bus B every 20 min. Both leave at 07:00. When do they next leave together?'], '7 × 60 + 60', 'clock', ['=7 × 60 + 12 + 20', '=A−20', '=7 × 60 + 120'], ['Die KGV van 12 en 20 is 60: na 60 minute, om 08:00.', 'The LCM of 12 and 20 is 60: after 60 minutes, at 08:00.']),
    c(5, ['ŉ Vlug vertrek 06:15 en vlieg 2 h 5 min. Dan is daar ŉ wagtyd van 1 h 20 min en ŉ tweede vlug van 1 h 40 min. Wanneer kom die tweede vlug aan?', 'A flight leaves at 06:15 and flies for 2 h 5 min. Then there is a wait of 1 h 20 min and a second flight of 1 h 40 min. When does the second flight arrive?'], '6 × 60 + 15 + 2 × 60 + 5 + 60 + 20 + 60 + 40', 'clock', ['=A+60', '=A−20', '=A+45'], ['Altesaam 2 h 5 min + 1 h 20 min + 1 h 40 min = 5 h 5 min; 06:15 + 5 h 5 min = 11:20.', 'In total 2 h 5 min + 1 h 20 min + 1 h 40 min = 5 h 5 min; 06:15 + 5 h 5 min = 11:20.'], 'airplane'),
    c(5, ['ŉ Swemmer se rondtes was 1 min 12 s, 1 min 9 s en 1 min 15 s. Hoeveel sekondes altesaam?', 'A swimmer’s laps were 1 min 12 s, 1 min 9 s and 1 min 15 s. How many seconds altogether?'], '1 × 60 + 12 + 1 × 60 + 9 + 1 × 60 + 15', '# s', ['=A÷2', '=A+60', '=A−60'], ['72 + 69 + 75 = 216 s (3 min 36 s).', '72 + 69 + 75 = 216 s (3 min 36 s).']),
    c(5, ['Hoeveel sekondes is daar in een dag?', 'How many seconds are there in one day?'], '24 × 60 × 60', '#', ['=24 × 60', '=A÷10', '=A×7'], ['24 × 60 = 1 440 minute en 1 440 × 60 = 86 400 sekondes.', '24 × 60 = 1 440 minutes and 1 440 × 60 = 86 400 seconds.']),
  ],
};

export const UNITS_MATHS31: Unit[] = [u56, u57];
