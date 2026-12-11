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


// ───────────────────────── 58: history of measurement ─────────────────────────
const OLD_UNITS = (() => {
  let s = rect(50, 50, 300, 30, COL.blue) + rect(50, 100, 156, 30, COL.yel) + rect(50, 150, 91.5, 30, COL.grn) + rect(50, 200, 60, 30, COL.pnk) + rect(50, 250, 8, 30, COL.pur);
  [0, 1, 2, 3, 4].forEach((i) => (s += line(50, 40 + i * 50, 50, 85 + i * 50, 3)));
  return s;
})();

const u58: Unit = {
  id: 'maths-history-of-measurement',
  title: B('Die geskiedenis van meting', 'The history of measurement'),
  blurb: B('Van handspanne en elmboë tot die meter en die karaat.', 'From hand spans and elbows to the metre and the carat.'),
  pic: 'straight-ruler',
  ages: ['9-11'],
  caps: [cap(4, 2, 'Length'), cap(5, 2, 'Length'), cap(6, 2, 'History of measurement'), cap(6, 3, 'Mass')],
  pages: [
    pg(
      ['Meet met jou liggaam', 'Measuring with your body'],
      [
        'Lank gelede het mense gemeet met wat hulle byderhand gehad het: hul liggaam. ŉ Handspan is van die duim tot die pinkie wanneer jou hand wyd oop is. ŉ Voet is die lengte van jou voet. ŉ Elmboog-lengte (ŉ “kubit”) is van die elmboog tot die punt van die middelvinger. ŉ Tree is een stap.\n\nDie probleem: elke persoon se hande en voete is anders. Twee mense wat dieselfde tafel met hulle handspanne meet, kry verskillende getalle. Daarom het mense gestandaardiseerde eenhede nodig gehad.',
        'Long ago people measured with what they had at hand: their body. A hand span is from the thumb to the little finger when your hand is wide open. A foot is the length of your foot. A forearm length (a “cubit”) is from the elbow to the tip of the middle finger. A pace is one step.\n\nThe problem: everybody’s hands and feet are different. Two people who measure the same table with their hand spans get different numbers. That is why people needed standard units.',
      ],
      { pic: 'raised-hand', fun: ['Die Lebombo-been uit die Lebombo-berge (naby Eswatini) is meer as 40 000 jaar oud en het 29 keepe. Party wetenskaplikes dink dit is ŉ vroeë telstok.', 'The Lebombo bone from the Lebombo Mountains (near Eswatini) is more than 40 000 years old and has 29 notches. Some scientists think it was an early tally stick.'] },
    ),
    pg(
      ['Standaard eenhede', 'Standard units'],
      [
        'Die antieke Egiptenare het meer as 4 000 jaar gelede ŉ koninklike kubit van ongeveer 52 cm gebruik. Die kant van die Groot Piramide is ongeveer 440 van hierdie kubitte lank. Hulle het stokke gemaak sodat almal dieselfde lengte gebruik.\n\nDie Romeine het “mille passus” (duisend treë) gebruik, en dit is waar ons woord myl vandaan kom: ongeveer 1,5 km.\n\nIn die Engelssprekende wêreld het die duim (2,54 cm), voet (12 duim = 30,48 cm) en jaart (3 voet) gekom.',
        'About 4 000 years ago the ancient Egyptians used a royal cubit of about 52 cm. The side of the Great Pyramid is about 440 of these cubits long. They made rods so that everybody used the same length.\n\nThe Romans used the “mille passus” (a thousand paces), and that is where our word mile comes from: about 1,5 km.\n\nIn the English-speaking world the inch (2,54 cm), the foot (12 inches = 30,48 cm) and the yard (3 feet) developed.',
      ],
      {
        diagram: {
          svg: OLD_UNITS,
          parts: [
            part('m', 200, 65, ['1 meter = 100 cm', '1 metre = 100 cm'], ['Die moderne eenheid van lengte.', 'The modern unit of length.']),
            part('cubit', 128, 115, ['Koninklike kubit ≈ 52 cm', 'Royal cubit ≈ 52 cm'], ['Egipte: van die elmboog tot die vingerpunt.', 'Egypt: from the elbow to the fingertip.']),
            part('foot', 95, 165, ['Voet = 30,48 cm', 'Foot = 30,48 cm'], ['12 duim lank.', '12 inches long.']),
            part('span', 80, 215, ['Handspan ≈ 20 cm', 'Hand span ≈ 20 cm'], ['Verskil van mens tot mens.', 'Different from person to person.']),
            part('inch', 54, 265, ['Duim = 2,54 cm', 'Inch = 2,54 cm'], ['Die kleinste: ŉ duimbreedte.', 'The smallest: the width of a thumb.']),
          ],
        },
      },
    ),
    pg(
      ['Die meter en die metriese stelsel', 'The metre and the metric system'],
      [
        'In die 1790’s in Frankryk het wetenskaplikes ŉ nuwe stelsel gemaak. Die meter was oorspronklik een tienmiljoenste van die afstand van die Noordpool tot by die ewenaar (oor Parys). Alles gaan in 10’s, 100’s en 1 000’s.\n\nVoorvoegsels: kilo = 1 000 keer groter, sent(i) = ŉ honderdste, milli = ŉ duisendste. ŉ Kilogram was oorspronklik ongeveer die massa van 1 liter water.\n\nSuid-Afrika het in die 1960’s en 1970’s van die Engelse eenhede (myl, pond) na die metriese stelsel oorgeskakel.',
        'In the 1790s in France scientists made a new system. The metre was originally one ten-millionth of the distance from the North Pole to the equator (through Paris). Everything goes in 10s, 100s and 1 000s.\n\nPrefixes: kilo = 1 000 times bigger, centi = a hundredth, milli = a thousandth. A kilogram was originally about the mass of 1 litre of water.\n\nSouth Africa changed from the English units (miles, pounds) to the metric system in the 1960s and 1970s.',
      ],
      { pic: 'globe-showing-europe-africa', fun: ['Vandag word die meter bepaal deur hoe ver lig in ŉ baie klein deeltjie van ŉ sekonde beweeg.', 'Today the metre is defined by how far light travels in a very small fraction of a second.'] },
    ),
    pg(
      ['Van duim na sentimeter', 'From inches to centimetres'],
      [
        'Om ou eenhede om te skakel, onthou: 1 duim = 2,54 cm; 1 voet = 30,48 cm; 1 jaart = 91,44 cm (3 voet); 1 myl is ongeveer 1,6 km.\n\n10 duim = 10 × 2,54 = 25,4 cm.\n5 voet 6 duim = 66 duim = 66 × 2,54 = 167,64 cm.\n10 myl is ongeveer 10 × 1,6 = 16 km.\n\nGebruik ŉ sakrekenaar vir die desimale getalle, maar skat eers: 10 duim is ongeveer 25 cm.',
        'To convert old units, remember: 1 inch = 2,54 cm; 1 foot = 30,48 cm; 1 yard = 91,44 cm (3 feet); 1 mile is about 1,6 km.\n\n10 inches = 10 × 2,54 = 25,4 cm.\n5 feet 6 inches = 66 inches = 66 × 2,54 = 167,64 cm.\n10 miles is about 10 × 1,6 = 16 km.\n\nUse a calculator for the decimals, but estimate first: 10 inches is about 25 cm.',
      ],
      { pic: 'straight-ruler' },
    ),
    pg(
      ['Die karaat en Kimberley se diamante', 'The carat and the diamonds of Kimberley'],
      [
        'Diamante word in karaat geweeg. Een metriese karaat is 0,2 g oftewel 200 mg. ŉ Diamant van 5 karaat het ŉ massa van 5 × 0,2 = 1 g. Die woord “karaat” kom van die saad van die johannesbroodboom, wat mense lank gelede as gewigte gebruik het omdat die sade amper ewe swaar is.\n\nDie Groot Gat by Kimberley was een van die grootste mensgemaakte uitgrawings ter wêreld. Diamante word nou nog volgens karaat verkoop.',
        'Diamonds are weighed in carats. One metric carat is 0,2 g or 200 mg. A diamond of 5 carats has a mass of 5 × 0,2 = 1 g. The word “carat” comes from the seed of the carob tree, which people long ago used as weights because the seeds are almost equally heavy.\n\nThe Big Hole at Kimberley was one of the biggest hand-dug holes in the world. Diamonds are still sold by the carat today.',
      ],
      { pic: 'gem-stone' },
    ),
  ],
  asks: [
    k(1, ['Waarom het mense standaard eenhede nodig gehad?', 'Why did people need standard units?'], ['Hande en voete verskil van mens tot mens.', 'Hands and feet differ from person to person.'], [['Omdat liggaamsdele nie meer bestaan nie.', 'Because body parts no longer exist.'], ['Omdat niemand ooit kon leer tel nie.', 'Because nobody could ever learn to count.'], ['Omdat alle voete presies dieselfde lengte het.', 'Because all feet have exactly the same length.']], ['Net as almal dieselfde eenheid gebruik, beteken ŉ getal vir almal dieselfde.', 'Only if everybody uses the same unit does a number mean the same to everyone.']),
    c(1, ['ŉ Kubit is ongeveer 52 cm. Hoeveel cm is 2 kubitte?', 'A cubit is about 52 cm. How many cm are 2 cubits?'], '2 × 52', '# cm', ['=A÷2', '=A+10', '=A÷10'], ['2 × 52 = 104 cm.', '2 × 52 = 104 cm.']),
    k(1, ['Die woord “myl” kom van Latynse woorde vir…', 'The word “mile” comes from Latin words for…'], ['duisend treë', 'a thousand paces'], [['honderd voete', 'a hundred feet'], ['een lang rivier', 'one long river'], ['die lengte van ŉ koning se arm', 'the length of a king’s arm']], ['“Mille passus” beteken duisend treë: so ver as ŉ Romeinse soldaat in 1 000 treë stap.', '“Mille passus” means a thousand paces: as far as a Roman soldier walks in 1 000 steps.']),
    c(1, ['1 duim is 2,54 cm. Hoeveel cm is 10 duim?', '1 inch is 2,54 cm. How many cm is 10 inches?'], '10 × 2,54', '# cm', ['=A÷10', '=A×10', '=10 + 2,54'], ['Maal met 10: die komma skuif een plek: 25,4 cm.', 'Multiply by 10: the comma moves one place: 25,4 cm.']),
    c(2, ['1 voet = 12 duim. Hoeveel duim is 3 voet?', '1 foot = 12 inches. How many inches is 3 feet?'], '3 × 12', '#', ['=3 + 12', '=A÷3', '=A+12'], ['3 × 12 = 36 duim.', '3 × 12 = 36 inches.']),
    c(2, ['ŉ Voet is ongeveer 30,5 cm. Hoeveel cm is ŉ kamer van 12 voet lank, ongeveer?', 'A foot is about 30,5 cm. About how many cm is a room that is 12 feet long?'], '12 × 30,5', '# cm', ['=A÷10', '=12 + 30,5', '=A+30,5'], ['12 × 30,5 = 366 cm, oftewel ongeveer 3,7 m.', '12 × 30,5 = 366 cm, or about 3,7 m.']),
    k(2, ['Die meter is oorspronklik gedefinieer as…', 'The metre was first defined as…'], ['een tienmiljoenste van die afstand van die Noordpool tot by die ewenaar', 'one ten-millionth of the distance from the North Pole to the equator'], [['die lengte van ŉ koning se arm, vanaf sy skouer gemeet', 'the length of a king’s arm, measured from his shoulder'], ['die hoogte van die langste man in Parys in daardie jaar', 'the height of the tallest man in Paris in that year'], ['die afstand wat ŉ perd in een minuut kan galop', 'the distance that a horse can gallop in one minute']], ['Wetenskaplikes het in die 1790’s ŉ eenheid gekies wat aan die Aarde self gekoppel was.', 'In the 1790s scientists chose a unit linked to the Earth itself.']),
    c(2, ['ŉ Ou padteken sê 10 myl. 1 myl is ongeveer 1,6 km. Hoeveel km is dit ongeveer?', 'An old road sign says 10 miles. 1 mile is about 1,6 km. About how many km is that?'], '10 × 1,6', '# km', ['=A÷10', '=10 ÷ 1,6', '=A+10'], ['10 × 1,6 = 16 km.', '10 × 1,6 = 16 km.'], 'motorway'),
    c(2, ['ŉ Diamant het ŉ massa van 5 karaat (1 karaat = 0,2 g). Hoeveel gram?', 'A diamond has a mass of 5 carats (1 carat = 0,2 g). How many grams?'], '5 × 0,2', '# g', ['=A×10', '=5 + 0,2', '=A÷10'], ['5 × 0,2 = 1 g.', '5 × 0,2 = 1 g.'], 'gem-stone'),
    c(2, ['1 liter water het ŉ massa van ongeveer 1 kg. ŉ 5 l-bottel water: hoeveel gram?', '1 litre of water has a mass of about 1 kg. A 5 l bottle of water: how many grams?'], '5 × 1 000', '# g', ['=A÷10', '=A+1 000', '=A÷1 000'], ['5 l ≈ 5 kg = 5 × 1 000 g = 5 000 g.', '5 l ≈ 5 kg = 5 × 1 000 g = 5 000 g.']),
    c(3, ['Die kant van die Groot Piramide is ongeveer 440 koninklike kubitte (elk 52 cm). Hoeveel meter is dit?', 'The side of the Great Pyramid is about 440 royal cubits (each 52 cm). How many metres is that?'], '440 × 52 ÷ 100', '# m', ['=A×10', '=A÷10', '=440 × 52'], ['440 × 52 = 22 880 cm; ÷ 100 = 228,8 m. (Die ware lengte is ongeveer 230 m.)', '440 × 52 = 22 880 cm; ÷ 100 = 228,8 m. (The real length is about 230 m.)']),
    k(3, ['Watter lengte is die langste?', 'Which length is the longest?'], ['2 kubitte (104 cm)', '2 cubits (104 cm)'], [['1 meter (presies 100 cm)', '1 metre (exactly 100 cm)'], ['1 jaart (ongeveer 91 cm)', '1 yard (about 91 cm)'], ['3 voet (ongeveer 91 cm)', '3 feet (about 91 cm)']], ['2 × 52 = 104 cm is meer as 100 cm, en 3 × 30,48 = 91,44 cm.', '2 × 52 = 104 cm is more than 100 cm, and 3 × 30,48 = 91,44 cm.']),
    c(3, ['ŉ Man is 5 voet 6 duim lank (1 duim = 2,54 cm). Hoeveel cm is dit?', 'A man is 5 feet 6 inches tall (1 inch = 2,54 cm). How many cm is that?'], '(5 × 12 + 6) × 2,54', '# cm', ['=5 × 12 × 2,54', '=(5 + 6) × 2,54', '=A+10'], ['5 voet 6 duim = 66 duim; 66 × 2,54 = 167,64 cm.', '5 feet 6 inches = 66 inches; 66 × 2,54 = 167,64 cm.']),
    k(3, ['Zane meet ŉ lessenaar met 8 handspanne. Sipho (groter hande) kry 7 handspanne. Hoekom verskil hulle?', 'Zane measures a desk with 8 hand spans. Sipho (bigger hands) gets 7 hand spans. Why do they differ?'], ['Hulle handspanne is nie ewe lank nie.', 'Their hand spans are not equally long.'], [['Die lessenaar het klein geword.', 'The desk became smaller.'], ['Handspanne is altyd ewe lank.', 'Hand spans are always the same length.'], ['Een van hulle het seker verkeerd getel.', 'One of them must have counted wrongly.']], ['Groter hande beteken ŉ langer eenheid, so jy het minder nodig.', 'Bigger hands mean a longer unit, so you need fewer of them.']),
    c(3, ['4 Romeinse myle na die dorp. 1 Romeinse myl is ongeveer 1,5 km. Hoeveel km?', '4 Roman miles to the town. 1 Roman mile is about 1,5 km. How many km?'], '4 × 1,5', '# km', ['=A+1,5', '=A÷10', '=4 + 1,5'], ['4 × 1,5 = 6 km. (4 × 1 = 4 en 4 × 0,5 = 2.)', '4 × 1,5 = 6 km. (4 × 1 = 4 and 4 × 0,5 = 2.)']),
    c(3, ['1 voet is 30,48 cm. Hoeveel cm is 1 jaart (3 voet)?', '1 foot is 30,48 cm. How many cm is 1 yard (3 feet)?'], '3 × 30,48', '# cm', ['=3 + 30,48', '=A÷10', '=A+10'], ['3 × 30,48 = 91,44 cm.', '3 × 30,48 = 91,44 cm.']),
    k(4, ['ŉ Leerder sê 1 duim is 25,4 cm. Wat is die fout?', 'A learner says 1 inch is 25,4 cm. What is the mistake?'], ['1 duim is 2,54 cm; die komma is een plek te ver regs.', '1 inch is 2,54 cm; the comma is one place too far right.'], [['Niks is verkeerd: 25,4 cm is die regte lengte van een duim.', 'Nothing is wrong: 25,4 cm is the right length of one inch.'], ['1 duim is 0,254 cm; die komma is een plek te ver links.', '1 inch is 0,254 cm; the comma is one place too far left.'], ['1 duim is 254 cm; die komma moet twee plekke regs.', '1 inch is 254 cm; the comma must move two places right.']], ['25,4 cm is 10 duim. Skat: ŉ duim is net ŉ bietjie langer as 2 cm.', '25,4 cm is 10 inches. Estimate: an inch is only a bit longer than 2 cm.']),
    c(4, ['ŉ Marathon is 42 km. 1 myl is ongeveer 1,6 km. Ongeveer hoeveel myl?', 'A marathon is 42 km. 1 mile is about 1,6 km. About how many miles?'], '42 ÷ 1,6', '# miles', ['=42 × 1,6', '=A+10', '=A÷10'], ['42 ÷ 1,6 = 26,25. (Die regte afstand is 26,2 myl.)', '42 ÷ 1,6 = 26,25. (The real distance is 26,2 miles.)']),
    c(4, ['ŉ Liniaal is 30 cm en ŉ voet is 30,48 cm. Hoeveel mm korter is tien liniale as tien voete?', 'A ruler is 30 cm and a foot is 30,48 cm. How many mm shorter are ten rulers than ten feet?'], '(30,48 − 30) × 10 × 10', '# mm', ['=A÷10', '=A×10', '=30,48 − 30'], ['Een voet is 0,48 cm = 4,8 mm langer; × 10 = 48 mm.', 'One foot is 0,48 cm = 4,8 mm longer; × 10 = 48 mm.']),
    k(4, ['Waarom maak die metriese voorvoegsels omskakeling maklik?', 'Why do metric prefixes make converting easy?'], ['Elke stap is ŉ maal of deel met 10, 100 of 1 000.', 'Each step is multiplying or dividing by 10, 100 or 1 000.'], [['Omdat metriese eenhede baie ouer is as al die ander eenhede.', 'Because metric units are much older than all the other units.'], ['Omdat al die eenhede van liggaamsdele soos voete kom.', 'Because all of the units come from body parts such as feet.'], ['Omdat elke eenheid presies 12 keer so groot soos die vorige een is.', 'Because every unit is exactly 12 times as big as the one before.']], ['Die komma hoef net plekke te skuif; 12 en 3 (voet en jaart) is moeiliker.', 'The comma only has to move places; 12 and 3 (feet and yard) are harder.']),
    c(4, ['ŉ Diamant van 0,75 karaat (1 karaat = 200 mg). Hoeveel mg?', 'A diamond of 0,75 carat (1 carat = 200 mg). How many mg?'], '0,75 × 200', '# mg', ['=A÷10', '=A×10', '=0,75 + 200'], ['3/4 van 200 = 150 mg.', '3/4 of 200 = 150 mg.']),
    c(5, ['ŉ Ou plan sê ŉ muur is 20 voet lank (1 voet = 30,48 cm). Hoeveel meter is dit?', 'An old plan says a wall is 20 feet long (1 foot = 30,48 cm). How many metres is that?'], '20 × 30,48 ÷ 100', '# m', ['=A×10', '=A÷10', '=20 × 30,48'], ['20 × 30,48 = 609,6 cm = 6,096 m, ongeveer 6,1 m.', '20 × 30,48 = 609,6 cm = 6,096 m, about 6.1 m.']),
    c(5, ['Die Lebombo-been het 29 keepe. As elke keep een dag tel, hoeveel dae bly oor ná 4 volle weke (4 × 7 dae)?', 'The Lebombo bone has 29 notches. If each notch counts one day, how many days are left after 4 full weeks (4 × 7 days)?'], '29 − 4 × 7', '#', ['=A+1', '=A+2', '=A−1'], ['4 × 7 = 28 en 29 − 28 = 1 dag.', '4 × 7 = 28 and 29 − 28 = 1 day.']),
    c(5, ['ŉ 100-jaart-nael is hoeveel meter korter as ŉ 100 m-nael (1 jaart = 0,9144 m)?', 'A 100-yard dash is how many metres shorter than a 100 m dash (1 yard = 0,9144 m)?'], '100 − 100 × 0,9144', '# m', ['=100 × 0,9144', '=A÷10', '=A+10'], ['100 jaart = 91,44 m; 100 − 91,44 = 8,56 m.', '100 yards = 91,44 m; 100 − 91,44 = 8,56 m.']),
  ],
};


// ───────────────────────── 59: views of objects ─────────────────────────
/** an isometric stair of cubes: columns of 1, 2 and 3 in a row going back to the right */
const STAIR_ISO = (() => {
  const s = 42, dx = s * Math.cos(Math.PI / 6), dy = s / 2;
  let out = '';
  for (let i = 2; i >= 0; i--) {
    const X = 120 + i * dx, Y = 250 - i * dy;
    for (let z = 0; z <= i; z++) {
      const yb = Y - z * s;
      out += poly([[X, yb], [X + dx, yb - dy], [X + dx, yb - dy - s], [X, yb - s]], '#a9d3f5'); // front-facing (right) face
      out += poly([[X, yb], [X - dx, yb - dy], [X - dx, yb - dy - s], [X, yb - s]], '#7fb2e5'); // end (left) face
      out += poly([[X, yb - s], [X + dx, yb - s - dy], [X, yb - s - 2 * dy], [X - dx, yb - s - dy]], '#ffe7a8'); // top
    }
  }
  return out;
})();
const THREE_VIEWS = (() => {
  const q = 36;
  let o = '';
  for (let i = 0; i < 3; i++) o += rect(40 + i * q, 40, q, q, COL.yel);
  for (let i = 0; i < 3; i++) for (let j = 0; j <= i; j++) o += rect(40 + i * q, 200 - (j + 1) * q, q, q, COL.blue);
  for (let j = 0; j < 3; j++) o += rect(250, 200 - (j + 1) * q, q, q, COL.grn);
  return o;
})();

const u59: Unit = {
  id: 'maths-views-of-objects',
  title: B('Aansigte van voorwerpe', 'Views of objects'),
  blurb: B('Hoe lyk ŉ blikkie van bo? En van die kant?', 'What does a tin look like from above? And from the side?'),
  pic: 'eyes',
  ages: ['9-11'],
  caps: [cap(4, 3, 'Views of objects'), cap(5, 3, 'Views of objects'), cap(6, 1, 'Views of objects')],
  pages: [
    pg(
      ['Een voorwerp, baie aansigte', 'One object, many views'],
      [
        'ŉ Voorwerp lyk anders as jy van ŉ ander plek daarna kyk. Ons praat van die voor-aansig, sy-aansig en die bo-aansig (van direk bo af, soos ŉ voël sou sien).\n\nŉ Bal lyk van elke kant soos ŉ sirkel. ŉ Blikkie wat regop staan: van bo ŉ sirkel, van die kant ŉ reghoek. ŉ Keël (soos ŉ ysroomhoringetjie) wat op sy basis staan: van bo ŉ sirkel met ŉ kolletjie in die middel, van die kant ŉ driehoek. ŉ Kubus lyk van enige kant soos ŉ vierkant.',
        'An object looks different when you look at it from another place. We talk about the front view, the side view and the top view (from straight above, as a bird would see it).\n\nA ball looks like a circle from every side. A tin standing upright: from above a circle, from the side a rectangle. A cone (like an ice-cream cone) standing on its base: from above a circle with a dot in the middle, from the side a triangle. A cube looks like a square from any side.',
      ],
      { pic: 'eyes', fun: ['ŉ Vliegtuig se foto van bo af word ŉ lugfoto genoem: dit is ŉ bo-aansig van ŉ hele dorp.', 'A photograph taken from an aeroplane is called an aerial photograph: it is a top view of a whole town.'] },
    ),
    pg(
      ['Blokkies stapel', 'Stacking cubes'],
      [
        'Bou ŉ rytjie van drie kolomme blokkies: 1, 2 en 3 blokkies hoog.\n\nVan die voorkant sien jy ŉ trap: kolomme van 1, 2 en 3 vierkante. Van bo sien jy 3 vierkante in ŉ ry, want jy kyk reg af. Van die regterkant sien jy net die langste kolom van 3 vierkante, want dit versteek die ander.\n\nOm die blokkies te tel: 1 + 2 + 3 = 6 blokkies.',
        'Build a row of three columns of cubes: 1, 2 and 3 cubes high.\n\nFrom the front you see a staircase: columns of 1, 2 and 3 squares. From above you see 3 squares in a row, because you look straight down. From the right-hand side you see only the tallest column of 3 squares, because it hides the others.\n\nTo count the cubes: 1 + 2 + 3 = 6 cubes.',
      ],
      {
        diagram: {
          svg: STAIR_ISO,
          parts: [
            part('c1', 122, 195, ['Kolom van 1', 'Column of 1'], ['Die voorste, laagste kolom: een blokkie.', 'The front, lowest column: one cube.']),
            part('c2', 164, 152, ['Kolom van 2', 'Column of 2'], ['Die middelste kolom: twee blokkies op mekaar.', 'The middle column: two cubes on top of each other.']),
            part('c3', 206, 110, ['Kolom van 3', 'Column of 3'], ['Die agterste kolom: drie blokkies hoog.', 'The back column: three cubes high.']),
            part('top', 206, 38, ['Bo-vlakke', 'Top faces'], ['Wat jy van direk bo sien: drie vierkante in ŉ ry.', 'What you see from directly above: three squares in a row.']),
            part('front', 140, 232, ['Voor-vlakke', 'Front faces'], ['Wat jy van voor sien: ŉ trap van 1, 2 en 3 vierkante.', 'What you see from the front: a staircase of 1, 2 and 3 squares.']),
          ],
        },
      },
    ),
    pg(
      ['Bo, voor en kant', 'Top, front and side'],
      [
        'Ons teken die drie aansigte plat langs mekaar.\n\nBo-aansig (geel): drie vierkante in ŉ ry.\nVoor-aansig (blou): ŉ trap van 1, 2 en 3 vierkante.\nSy-aansig (groen): ŉ kolom van 3 vierkante.\n\nElke aansig wys net twee afmetings. Die voor-aansig wys lengte en hoogte; die bo-aansig lengte en diepte; die sy-aansig diepte en hoogte. Saam vertel hulle die hele storie van die vorm.',
        'We draw the three views flat next to each other.\n\nTop view (yellow): three squares in a row.\nFront view (blue): a staircase of 1, 2 and 3 squares.\nSide view (green): a column of 3 squares.\n\nEach view shows only two dimensions. The front view shows length and height; the top view length and depth; the side view depth and height. Together they tell the whole story of the shape.',
      ],
      {
        diagram: {
          svg: THREE_VIEWS,
          parts: [
            part('top', 94, 58, ['Bo-aansig', 'Top view'], ['Drie vierkante in ŉ ry: so lank is die rytjie en een blokkie diep.', 'Three squares in a row: the row is that long and one cube deep.']),
            part('front', 76, 182, ['Voor-aansig', 'Front view'], ['ŉ Trap: kolomme van 1, 2 en 3 blokkies.', 'A staircase: columns of 1, 2 and 3 cubes.']),
            part('side', 268, 146, ['Sy-aansig', 'Side view'], ['Een kolom van 3 vierkante: die hoogste kolom versteek die ander.', 'One column of 3 squares: the tallest column hides the others.']),
            part('tall', 130, 128, ['Die hoogste kolom', 'The tallest column'], ['Dit bepaal die hoogte van die sy-aansig.', 'It decides the height of the side view.']),
            part('row', 58, 58, ['Die ry', 'The row'], ['Die bo-aansig wys die voetspoor van die stapel.', 'The top view shows the footprint of the stack.']),
          ],
        },
      },
    ),
    pg(
      ['Plekke, versamelings en planne', 'Places, collections and plans'],
      [
        'Die aansig hang af van waar jy staan. As jy agter ŉ bus staan, sien jy sy agterkant; langs hom sien jy die sykant.\n\nŉ Versameling voorwerpe kan mekaar versteek: ŉ hoë blikkie voor ŉ lae boks versteek dit van voor, maar van bo sien jy albei.\n\nŉ Plan is ŉ bo-aansig van ŉ kamer of gebou: banke is reghoeke, ŉ ronde tafel is ŉ sirkel. Landkaarte en lugfoto’s is ook bo-aansigte.\n\nŉ Gekombineerde voorwerp: ŉ bal bo-op ŉ kubus lyk van voor soos ŉ sirkel op ŉ vierkant; van bo ŉ sirkel binne ŉ vierkant.',
        'The view depends on where you stand. If you stand behind a bus, you see its back; beside it you see the side.\n\nA collection of objects can hide each other: a tall tin in front of a low box hides it from the front, but from above you see both.\n\nA plan is a top view of a room or a building: desks are rectangles, a round table is a circle. Maps and aerial photographs are also top views.\n\nA combined object: a ball on top of a cube looks from the front like a circle on a square; from above a circle inside a square.',
      ],
      { pic: 'house-with-garden' },
    ),
  ],
  asks: [
    k(1, ['Jy kyk reg af op ŉ blikkie boontjies wat regop staan. Watter vorm sien jy?', 'You look straight down at a tin of beans standing upright. Which shape do you see?'], ['ŉ Sirkel', 'A circle'], [['ŉ Vierkant', 'A square'], ['ŉ Driehoek', 'A triangle'], ['ŉ Reghoek', 'A rectangle']], ['Die bokant van ŉ blikkie is ŉ sirkel.', 'The top of a tin is a circle.'], 'canned-food'),
    k(1, ['ŉ Bal lyk van voor, van die kant en van bo soos ŉ…', 'A ball looks from the front, the side and the top like a…'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['reghoek', 'rectangle']], ['ŉ Bal is rond van alle kante.', 'A ball is round from all sides.'], 'soccer-ball'),
    k(1, ['Wat noem ons die aansig van direk bo af?', 'What do we call the view from directly above?'], ['Die bo-aansig', 'The top view'], [['Die voor-aansig', 'The front view'], ['Die sy-aansig', 'The side view'], ['Die agter-aansig', 'The back view']], ['Dit is wat ŉ voël sou sien terwyl dit bo die voorwerp vlieg.', 'It is what a bird would see flying above the object.']),
    k(1, ['Jy kyk van die kant af na ŉ keël wat op sy basis staan. Wat sien jy?', 'You look from the side at a cone standing on its base. What do you see?'], ['ŉ Driehoek', 'A triangle'], [['ŉ Sirkel', 'A circle'], ['ŉ Vierkant', 'A square'], ['ŉ Reghoek', 'A rectangle']], ['Die kant van ŉ keël loop na ŉ punt, soos ŉ driehoek.', 'The side of a cone runs up to a point, like a triangle.']),
    k(2, ['Jy kyk van bo af na ŉ keël wat op sy basis staan. Wat sien jy?', 'You look from above at a cone standing on its base. What do you see?'], ['ŉ Sirkel met ŉ kolletjie in die middel', 'A circle with a dot in the middle'], [['ŉ Driehoek met ŉ kolletjie in die middel', 'A triangle with a dot in the middle'], ['ŉ Vierkant met ŉ kolletjie in die middel', 'A square with a dot in the middle'], ['ŉ Reghoek met ŉ kolletjie in die middel', 'A rectangle with a dot in the middle']], ['Die basis is ŉ sirkel en die punt is reg bo die middel.', 'The base is a circle and the point is right above the middle.']),
    k(2, ['Watter voorwerp lyk van voor, van die kant én van bo soos ŉ vierkant?', 'Which object looks like a square from the front, the side AND the top?'], ['ŉ Kubus', 'A cube'], [['ŉ Silinder', 'A cylinder'], ['ŉ Keël', 'A cone'], ['ŉ Bol', 'A sphere']], ['Al ses vlakke van ŉ kubus is vierkante.', 'All six faces of a cube are squares.']),
    k(2, ['ŉ Baksteen lê plat. Wat sien jy van bo?', 'A brick lies flat. What do you see from above?'], ['ŉ Lang reghoek', 'A long rectangle'], [['ŉ Groot vierkant', 'A big square'], ['ŉ Klein sirkel', 'A small circle'], ['ŉ Skerp driehoek', 'A sharp triangle']], ['Die grootste vlak van ŉ baksteen is ŉ lang reghoek.', 'The biggest face of a brick is a long rectangle.'], 'brick'),
    k(2, ['ŉ Tent het die vorm van ŉ driehoekige prisma. As jy na die driehoekige punt kyk, wat sien jy?', 'A tent is shaped like a triangular prism. If you look at its triangular end, what do you see?'], ['ŉ Driehoek', 'A triangle'], [['ŉ Lang reghoek', 'A long rectangle'], ['ŉ Ronde sirkel', 'A round circle'], ['ŉ Vyfhoek', 'A pentagon']], ['Die punte van ŉ driehoekige prisma is driehoeke.', 'The ends of a triangular prism are triangles.'], 'tent'),
    c(2, ['ŉ Ry blokkies het kolomme van 1, 2 en 3 blokkies. Hoeveel blokkies altesaam?', 'A row of cubes has columns of 1, 2 and 3 cubes. How many cubes altogether?'], '1 + 2 + 3', '#', ['=3', '=A+1', '=A−1'], ['1 + 2 + 3 = 6.', '1 + 2 + 3 = 6.']),
    k(2, ['Hoe lyk die voor-aansig van kolomme van 1, 2 en 3 blokkies (links na regs)?', 'What does the front view of columns of 1, 2 and 3 cubes (left to right) look like?'], ['ŉ Trap wat van links na regs opgaan', 'A staircase going up from left to right'], [['Drie vierkante in ŉ ry', 'Three squares in a row'], ['ŉ Enkele vierkant', 'A single square'], ['ŉ Trap wat van links na regs afgaan', 'A staircase going down from left to right']], ['Die kolomme word hoër na regs: 1, 2, 3.', 'The columns get taller towards the right: 1, 2, 3.']),
    k(3, ['Jy kyk na dieselfde stapel (1, 2, 3) van die regterkant. Wat sien jy?', 'You look at the same stack (1, 2, 3) from the right-hand side. What do you see?'], ['ŉ Kolom van 3 vierkante', 'A column of 3 squares'], [['ŉ Kolom van 1 enkele vierkant', 'A column of 1 single square'], ['ŉ Ry van 3 vierkante', 'A row of 3 squares'], ['ŉ Trap van 1, 2 en 3', 'A staircase of 1, 2 and 3']], ['Die hoogste kolom is die naaste en versteek die ander twee.', 'The tallest column is the nearest and hides the other two.']),
    k(3, ['Hoe lyk dieselfde stapel van direk bo?', 'What does the same stack look like from directly above?'], ['ŉ Ry van drie vierkante', 'A row of three squares'], [['ŉ Trap van vierkante', 'A staircase of squares'], ['Net een enkele vierkant', 'Just one single square'], ['ŉ Kolom van 3 vierkante', 'A column of 3 squares']], ['Van bo sien jy net die voetspoor: 3 kolomme in ŉ ry.', 'From above you see only the footprint: 3 columns in a row.']),
    c(3, ['ŉ Bo-aansig wys hoeveel blokkies op elke vierkant gestapel is: boonste ry 2 en 3, onderste ry 1 en 2. Hoeveel blokkies altesaam?', 'A top view shows how many cubes are stacked on each square: top row 2 and 3, bottom row 1 and 2. How many cubes altogether?'], '2 + 3 + 1 + 2', '#', ['=2 × 2', '=3', '=A+1'], ['2 + 3 = 5 in die boonste ry en 1 + 2 = 3 in die onderste ry: 8.', '2 + 3 = 5 in the top row and 1 + 2 = 3 in the bottom row: 8.']),
    k(3, ['ŉ Blikkie sop staan op ŉ vierkantige boks (die blikkie is smaller as die boks). Wat sien jy van bo?', 'A tin of soup stands on a square box (the tin is narrower than the box). What do you see from above?'], ['ŉ Sirkel binne ŉ vierkant', 'A circle inside a square'], [['ŉ Vierkant binne ŉ sirkel', 'A square inside a circle'], ['Net ŉ sirkel', 'Only a circle'], ['Twee vierkante', 'Two squares']], ['Die sirkel van die blikkie sit binne die vierkant van die boks.', 'The circle of the tin sits inside the square of the box.']),
    c(3, ['Die voor-aansig van ŉ enkele ry stapels wys kolomhoogtes van 2, 4 en 1. Hoeveel blokkies is dit?', 'The front view of a single row of stacks shows column heights of 2, 4 and 1. How many cubes is that?'], '2 + 4 + 1', '#', ['=4', '=2 × 4 × 1', '=A−1'], ['2 + 4 + 1 = 7.', '2 + 4 + 1 = 7.']),
    k(3, ['ŉ Tent (driehoekige prisma) lê op sy reghoekige kant. Jy kyk na die lang sy van die tent. Wat sien jy?', 'A tent (triangular prism) lies on its rectangular side. You look at the long side of the tent. What do you see?'], ['ŉ Reghoek', 'A rectangle'], [['ŉ Groot driehoek', 'A big triangle'], ['ŉ Klein sirkel', 'A small circle'], ['ŉ Vyfhoek', 'A pentagon']], ['Die lang vlakke van ŉ prisma is reghoeke.', 'The long faces of a prism are rectangles.'], 'tent'),
    k(4, ['ŉ Voorwerp lyk van bo soos ŉ sirkel en van voor soos ŉ reghoek. Watter een is dit moontlik?', 'An object looks like a circle from above and a rectangle from the front. Which could it be?'], ['ŉ Regop silinder', 'An upright cylinder'], [['ŉ Keël met sy punt na bo', 'A cone with its point up'], ['ŉ Bol, soos ŉ bal', 'A sphere, like a ball'], ['ŉ Kubus, soos ŉ dobbelsteen', 'A cube, like a dice']], ['Net ŉ silinder het ŉ sirkel bo-aansig en ŉ reghoek voor-aansig.', 'Only a cylinder has a circle top view and a rectangle front view.']),
    k(4, ['ŉ Voorwerp lyk van voor soos ŉ driehoek en van bo soos ŉ vierkant (met lyne van die hoeke na die middel). Watter een is dit?', 'An object looks like a triangle from the front and like a square from above (with lines from the corners to the middle). Which one is it?'], ['ŉ Piramide met ŉ vierkantige basis', 'A pyramid with a square base'], [['ŉ Keël met ŉ ronde basis', 'A cone with a round base'], ['ŉ Driehoekige prisma (ŉ tent)', 'A triangular prism (a tent)'], ['ŉ Kubus met ses vierkantige vlakke', 'A cube with six square faces']], ['Die vier driehoekige sye kom by die punt bymekaar, so jy sien lyne van die hoeke na die middel.', 'The four triangular sides meet at the point, so you see lines from the corners to the middle.']),
    c(4, ['Die voor-aansig van vier kolomme (1, 3, 2 en 3 blokkies) in ŉ ry. Uit hoeveel vierkante bestaan die voor-aansig?', 'The front view of four columns (1, 3, 2 and 3 cubes) in a row. How many squares does the front view show?'], '1 + 3 + 2 + 3', '#', ['=4', '=3', '=A−1'], ['Elke kolom wys sy hoogte: 1 + 3 + 2 + 3 = 9 vierkante.', 'Each column shows its height: 1 + 3 + 2 + 3 = 9 squares.']),
    k(4, ['ŉ Blikkie lê op sy kant. Wat sien jy van bo?', 'A tin lies on its side. What do you see from above?'], ['ŉ Reghoek', 'A rectangle'], [['ŉ Ronde sirkel', 'A round circle'], ['ŉ Skerp driehoek', 'A sharp triangle'], ['ŉ Ovaal vorm', 'An oval shape']], ['ŉ Silinder wat lê, lyk van bo soos sy kant: ŉ reghoek.', 'A cylinder lying down looks from above like its side: a rectangle.'], 'canned-food'),
    c(4, ['ŉ Soliede blok is 3 blokkies lank, 3 wyd en 2 hoog. Een hoekkolom van 2 blokkies word verwyder. Hoeveel blokkies bly oor?', 'A solid block is 3 cubes long, 3 wide and 2 high. One corner column of 2 cubes is removed. How many cubes are left?'], '3 × 3 × 2 − 2', '#', ['=3 × 3 × 2', '=A−1', '=3 × 3 × 2 − 1'], ['3 × 3 × 2 = 18 blokkies; 18 − 2 = 16.', '3 × 3 × 2 = 18 cubes; 18 − 2 = 16.']),
    c(5, ['Die voor-aansig toon kolomhoogtes van 3, 2 en 1. Wat is die kleinste aantal blokkies waaruit die stapel kan bestaan?', 'The front view shows column heights of 3, 2 and 1. What is the smallest number of cubes the stack can be made of?'], '3 + 2 + 1', '#', ['=3', '=3 × 3', '=A+1'], ['Elke kolom het ten minste die hoogte wat jy sien: 3 + 2 + 1 = 6.', 'Each column has at least the height you see: 3 + 2 + 1 = 6.']),
    c(5, ['Die voor-aansig toon kolomhoogtes van 3, 2 en 1 en die stapel is presies 2 blokkies diep. Wat is die grootste aantal blokkies?', 'The front view shows column heights of 3, 2 and 1 and the stack is exactly 2 cubes deep. What is the largest number of cubes?'], '2 × (3 + 2 + 1)', '#', ['=3 + 2 + 1', '=2 × 3 + 2 + 1', '=A+2'], ['As beide rye vol is: 2 × 6 = 12 blokkies.', 'If both rows are full: 2 × 6 = 12 cubes.']),
    c(5, ['ŉ Kubus van 4 × 4 × 4 klein blokkies word van buite geverf. Hoeveel klein blokkies het geen verf nie?', 'A cube of 4 × 4 × 4 small cubes is painted on the outside. How many small cubes have no paint?'], '(4 − 2) × (4 − 2) × (4 − 2)', '#', ['=4 × 4 × 4', '=A×2', '=A−2'], ['Net die binneste 2 × 2 × 2 blokkies is nêrens van buite sigbaar nie: 8.', 'Only the inner 2 × 2 × 2 cubes are not visible from outside anywhere: 8.']),
  ],
};


// ───────────────────────── 60: solids, nets and models ─────────────────────────
const CUBE_ISO = (() => {
  const dx = 86.6, dy = 50, X = 200, Y = 250, s = 100;
  let o = poly([[X, Y], [X + dx, Y - dy], [X + dx, Y - dy - s], [X, Y - s]], '#a9d3f5');
  o += poly([[X, Y], [X - dx, Y - dy], [X - dx, Y - dy - s], [X, Y - s]], '#7fb2e5');
  o += poly([[X, Y - s], [X + dx, Y - s - dy], [X, Y - s - 2 * dy], [X - dx, Y - s - dy]], '#ffe7a8');
  return o;
})();
const CUBE_NET = (() => {
  const q = 62;
  let o = rect(80, 120, q, q, COL.blue) + rect(80 + q, 120, q, q, COL.blue) + rect(80 + 2 * q, 120, q, q, COL.blue) + rect(80 + 3 * q, 120, q, q, COL.blue);
  o += rect(80 + q, 120 - q, q, q, COL.grn) + rect(80 + q, 120 + q, q, q, COL.pnk);
  return o;
})();

const u60: Unit = {
  id: 'maths-solids-nets-models',
  title: B('Soliede vorms: vlakke, rande, hoekpunte en nette', 'Solids: faces, edges, vertices and nets'),
  blurb: B('Tel, bou en vou: kubusse, prismas en piramides.', 'Count, build and fold: cubes, prisms and pyramids.'),
  pic: 'package',
  ages: ['9-11'],
  caps: [cap(4, 2, 'Properties of 3-D objects'), cap(5, 2, 'Properties of 3-D objects'), cap(6, 2, 'Properties of 3-D objects')],
  pages: [
    pg(
      ['Vlakke, rande en hoekpunte', 'Faces, edges and vertices'],
      [
        'ŉ Vlak is ŉ plat kant van ŉ voorwerp. ŉ Rand is waar twee vlakke ontmoet. ŉ Hoekpunt (vertex) is waar rande bymekaarkom.\n\nKubus: 6 vlakke, 12 rande, 8 hoekpunte.\nReghoekige prisma: 6 vlakke, 12 rande, 8 hoekpunte.\nDriehoekige prisma: 5 vlakke, 9 rande, 6 hoekpunte.\nPiramide met vierkantige basis: 5 vlakke, 8 rande, 5 hoekpunte.\nViervlak (tetraëder): 4 vlakke, 6 rande, 4 hoekpunte.',
        'A face is a flat side of an object. An edge is where two faces meet. A vertex (corner) is where edges come together.\n\nCube: 6 faces, 12 edges, 8 vertices.\nRectangular prism: 6 faces, 12 edges, 8 vertices.\nTriangular prism: 5 faces, 9 edges, 6 vertices.\nSquare-based pyramid: 5 faces, 8 edges, 5 vertices.\nTetrahedron: 4 faces, 6 edges, 4 vertices.',
      ],
      {
        diagram: {
          svg: CUBE_ISO,
          parts: [
            part('face', 243, 175, ['Vlak', 'Face'], ['ŉ Plat vierkant: ŉ kubus het 6 daarvan.', 'A flat square: a cube has 6 of them.']),
            part('edge', 200, 200, ['Rand', 'Edge'], ['Waar twee vlakke ontmoet: ŉ kubus het 12 rande.', 'Where two faces meet: a cube has 12 edges.']),
            part('vertex', 200, 150, ['Hoekpunt', 'Vertex'], ['Waar drie rande bymekaarkom: ŉ kubus het 8 hoekpunte.', 'Where three edges meet: a cube has 8 vertices.']),
            part('top', 200, 100, ['Boonste vlak', 'Top face'], ['Hierdie vlak is ewe groot as die onderste vlak wat jy nie sien nie.', 'This face is as big as the bottom face that you cannot see.']),
            part('left', 157, 175, ['Linker vlak', 'Left face'], ['Nog ŉ vierkant: al die vlakke van ŉ kubus is ewe groot.', 'Another square: all the faces of a cube are equal.']),
          ],
        },
      },
    ),
    pg(
      ['Patrone in prismas en piramides', 'Patterns in prisms and pyramids'],
      [
        'ŉ Prisma met ŉ n-sydige basis (n sye): vlakke n + 2, rande 3 × n, hoekpunte 2 × n. Die heksagonale prisma (n = 6): 8 vlakke, 18 rande, 12 hoekpunte.\n\nŉ Piramide met ŉ n-sydige basis: vlakke n + 1, rande 2 × n, hoekpunte n + 1. Die vyfhoekige piramide (n = 5): 6 vlakke, 10 rande, 6 hoekpunte.\n\nEuler se reël vir hierdie vorms: hoekpunte − rande + vlakke = 2. Kubus: 8 − 12 + 6 = 2.',
        'A prism with an n-sided base (n sides): faces n + 2, edges 3 × n, vertices 2 × n. The hexagonal prism (n = 6): 8 faces, 18 edges, 12 vertices.\n\nA pyramid with an n-sided base: faces n + 1, edges 2 × n, vertices n + 1. The pentagonal pyramid (n = 5): 6 faces, 10 edges, 6 vertices.\n\nEuler’s rule for these solids: vertices − edges + faces = 2. Cube: 8 − 12 + 6 = 2.',
      ],
      { pic: 'abacus', fun: ['Leonhard Euler het hierdie verband in die 1750’s opgemerk, en dit werk vir amper alle vaste vorms sonder gate.', 'Leonhard Euler noticed this link in the 1750s, and it works for almost all solids without holes.'] },
    ),
    pg(
      ['Kubus teenoor reghoekige prisma; viervlak teenoor piramide', 'Cube versus rectangular prism; tetrahedron versus pyramid'],
      [
        'ŉ Kubus en ŉ reghoekige prisma het albei 6 vlakke, 12 rande en 8 hoekpunte. Die verskil: al die vlakke van ŉ kubus is ewe groot vierkante, en al die rande ewe lank. By ŉ reghoekige prisma is teenoorstaande vlakke ewe groot reghoeke.\n\nŉ Piramide het een basis en driehoekige sy-vlakke wat by die punt (apeks) ontmoet. ŉ Viervlak is ŉ piramide met ŉ driehoekige basis: al 4 vlakke is driehoeke. By ŉ piramide met ŉ vierkantige basis is die basis ŉ vierkant en die ander 4 vlakke driehoeke.',
        'A cube and a rectangular prism both have 6 faces, 12 edges and 8 vertices. The difference: all the faces of a cube are equal squares and all the edges equally long. In a rectangular prism opposite faces are equal rectangles.\n\nA pyramid has one base and triangular side faces that meet at the point (apex). A tetrahedron is a pyramid with a triangular base: all 4 faces are triangles. In a pyramid with a square base the base is a square and the other 4 faces are triangles.',
      ],
      { pic: 'package' },
    ),
    pg(
      ['Nette en modelle', 'Nets and models'],
      [
        'ŉ Net is ŉ vorm se vlakke plat uitgevou. Die kruis-net vir ŉ kubus het 4 vierkante in ŉ ry met een vierkant bo en een onder. Vou die ry in ŉ ring: dit is die vier mure; die boonste en onderste vierkant is die dak en die vloer.\n\nNie elke 6 vierkante vou in ŉ kubus nie: ses in ŉ ry, of ŉ blok van 2 × 3, werk nie.\n\nOm ŉ model te bou: strooitjies is die rande en klei die hoekpunte. Vir ŉ kubus met sye van 8 cm het jy 12 strooitjies van 8 cm nodig: 12 × 8 = 96 cm.',
        'A net is the faces of a shape folded out flat. The cross net for a cube has 4 squares in a row with one square above and one below. Fold the row into a ring: these are the four walls; the top and bottom squares are the roof and the floor.\n\nNot every 6 squares fold into a cube: six in a row, or a block of 2 × 3, does not work.\n\nTo build a model: straws are the edges and clay balls are the vertices. For a cube with sides of 8 cm you need 12 straws of 8 cm: 12 × 8 = 96 cm.',
      ],
      {
        diagram: {
          svg: CUBE_NET,
          parts: [
            part('roof', 173, 151, ['Boonste vierkant', 'Top square'], ['Vou dit na onder: dit is die dak.', 'Fold it down: it becomes the roof.']),
            part('wall1', 111, 182, ['Muur 1', 'Wall 1'], ['Die eerste vierkant in die ry.', 'The first square in the row.']),
            part('wall2', 173, 182, ['Muur 2', 'Wall 2'], ['Die tweede vierkant: die dak en vloer is hieraan vas.', 'The second square: the roof and floor are attached to it.']),
            part('wall4', 297, 182, ['Muur 4', 'Wall 4'], ['Die vierde vierkant is teenoor muur 2.', 'The fourth square is opposite wall 2.']),
            part('floor', 173, 244, ['Onderste vierkant', 'Bottom square'], ['Dit is die vloer, teenoor die dak.', 'This is the floor, opposite the roof.']),
            part('fold', 142, 182, ['Vou-rand', 'Fold edge'], ['Waar twee vierkante vas is, vou jy.', 'Where two squares are joined, you fold.']),
          ],
        },
      },
    ),
  ],
  asks: [
    k(1, ['Hoeveel vlakke het ŉ kubus?', 'How many faces does a cube have?'], ['6', '6'], [['4', '4'], ['8', '8'], ['12', '12']], ['Bo, onder en vier kante: 6 vierkante.', 'Top, bottom and four sides: 6 squares.']),
    k(1, ['Hoeveel rande het ŉ kubus?', 'How many edges does a cube have?'], ['12', '12'], [['6', '6'], ['8', '8'], ['16', '16']], ['4 bo, 4 onder en 4 regop: 12.', '4 on top, 4 on the bottom and 4 upright: 12.']),
    k(1, ['Hoeveel hoekpunte het ŉ kubus?', 'How many vertices does a cube have?'], ['8', '8'], [['6', '6'], ['12', '12'], ['4', '4']], ['4 bo en 4 onder: 8.', '4 on top and 4 on the bottom: 8.']),
    k(1, ['Waaruit bestaan die vlakke van ŉ viervlak (tetraëder)?', 'What are the faces of a tetrahedron?'], ['Vier driehoeke', 'Four triangles'], [['Vier vierkante', 'Four squares'], ['Een vierkant en vier driehoeke', 'One square and four triangles'], ['Ses driehoeke', 'Six triangles']], ['ŉ Viervlak is ŉ piramide met ŉ driehoekige basis: 4 driehoeke.', 'A tetrahedron is a pyramid with a triangular base: 4 triangles.']),
    k(2, ['ŉ Kubus en ŉ reghoekige prisma het dieselfde aantal vlakke, rande en hoekpunte. Wat is anders?', 'A cube and a rectangular prism have the same number of faces, edges and vertices. What is different?'], ['By ŉ kubus is al die vlakke vierkante.', 'In a cube all the faces are squares.'], [['ŉ Kubus het meer rande as ŉ prisma.', 'A cube has more edges than a prism.'], ['ŉ Prisma het meer hoekpunte as ŉ kubus.', 'A prism has more vertices than a cube.'], ['ŉ Kubus het geen hoekpunte, net rande.', 'A cube has no vertices, only edges.']], ['Die aantalle is dieselfde; net die vorm en grootte van die vlakke verskil.', 'The numbers are the same; only the shape and size of the faces differ.']),
    c(2, ['ŉ Driehoekige prisma het 5 vlakke en 6 hoekpunte. Hoeveel rande? (hoekpunte − rande + vlakke = 2)', 'A triangular prism has 5 faces and 6 vertices. How many edges? (vertices − edges + faces = 2)'], '6 + 5 − 2', '#', ['=6 + 5', '=A−1', '=A+3'], ['6 − R + 5 = 2 gee R = 9 rande.', '6 − E + 5 = 2 gives E = 9 edges.']),
    k(2, ['Hoeveel vlakke het ŉ piramide met ŉ vierkantige basis?', 'How many faces does a pyramid with a square base have?'], ['5', '5'], [['4', '4'], ['6', '6'], ['8', '8']], ['Een vierkantige basis en 4 driehoekige sye.', 'One square base and 4 triangular sides.']),
    c(2, ['ŉ Vyfhoekige prisma het 2 vyfhoekige eindvlakke en 5 reghoekige sye. Hoeveel vlakke?', 'A pentagonal prism has 2 pentagon ends and 5 rectangular sides. How many faces?'], '2 + 5', '#', ['=5', '=2 × 5', '=A+1'], ['2 + 5 = 7 vlakke (n + 2 met n = 5).', '2 + 5 = 7 faces (n + 2 with n = 5).']),
    k(2, ['Watter net vou in ŉ kubus?', 'Which net folds into a cube?'], ['Vier vierkante in ŉ ry, een bo en een onder', 'Four squares in a row, one above and one below'], [['Ses vierkante in ŉ ry langs mekaar', 'Six squares in a row next to each other'], ['ŉ Blok van 2 by 3 vierkante, soos ŉ vloer', 'A block of 2 by 3 squares, like a floor'], ['Vyf vierkante in ŉ ry met een bo die eerste een', 'Five squares in a row with one above the first one']], ['Die ry vorm vier mure; die ander twee is dak en vloer.', 'The row forms four walls; the other two are the roof and floor.']),
    c(2, ['ŉ Kubusmodel het 8 hoekpunte en by elkeen kom 3 rande bymekaar. Elke rand het twee hoekpunte. Hoeveel strooitjies?', 'A cube model has 8 vertices and 3 edges meet at each. Every edge has two vertices. How many straws?'], '8 × 3 ÷ 2', '#', ['=8 × 3', '=8 + 3', '=A−4'], ['8 × 3 = 24 eindpunte; elke strooitjie het 2: 24 ÷ 2 = 12.', '8 × 3 = 24 ends; each straw has 2: 24 ÷ 2 = 12.']),
    c(3, ['ŉ Heksagonale prisma het twee seshoekige eindvlakke. Elke seshoek het 6 rande en 6 regop rande verbind hulle. Hoeveel rande altesaam?', 'A hexagonal prism has two hexagon ends. Each hexagon has 6 edges and 6 upright edges join them. How many edges altogether?'], '6 + 6 + 6', '#', ['=6 × 2', '=6 × 6', '=A+2'], ['6 + 6 + 6 = 18, dit is 3 × 6.', '6 + 6 + 6 = 18, which is 3 × 6.']),
    c(3, ['ŉ Vyfhoekige piramide het ŉ vyfhoekige basis en ŉ punt bo. Hoeveel hoekpunte?', 'A pentagonal pyramid has a pentagon base and a point on top. How many vertices?'], '5 + 1', '#', ['=5', '=5 + 5', '=A+2'], ['5 by die basis + 1 punt = 6.', '5 at the base + 1 point = 6.']),
    k(3, ['Watter vorm het 6 vlakke, 12 rande en 8 hoekpunte, maar nie al die vlakke is vierkante nie?', 'Which solid has 6 faces, 12 edges and 8 vertices, but not all its faces are squares?'], ['Reghoekige prisma', 'Rectangular prism'], [['Kubus', 'Cube'], ['Driehoekige prisma', 'Triangular prism'], ['Piramide met vierkantige basis', 'Pyramid with a square base']], ['ŉ Baksteen-vorm het reghoekige vlakke wat nie vierkante is nie.', 'A brick shape has rectangular faces that are not squares.']),
    c(3, ['ŉ Vorm het 12 hoekpunte en 8 vlakke. Hoeveel rande? (hoekpunte − rande + vlakke = 2)', 'A solid has 12 vertices and 8 faces. How many edges? (vertices − edges + faces = 2)'], '12 + 8 − 2', '#', ['=12 + 8', '=A−2', '=A+4'], ['12 − R + 8 = 2, so R = 18. (Dit is ŉ heksagonale prisma.)', '12 − E + 8 = 2, so E = 18. (It is a hexagonal prism.)']),
    k(3, ['In die kruis-net vir ŉ kubus: watter vierkant is teenoor die vierkant bo die ry?', 'In the cross net for a cube: which square is opposite the square above the row?'], ['Die vierkant onder die ry', 'The square below the row'], [['Die eerste vierkant van die ry', 'The first square of the row'], ['Die tweede vierkant van die ry', 'The second square of the row'], ['Die vierde vierkant van die ry', 'The fourth square of the row']], ['Die boonste en onderste vierkant word die dak en die vloer.', 'The top and bottom squares become the roof and the floor.']),
    c(3, ['ŉ Kubus se sye is 8 cm. Hoeveel cm strooitjies vir al 12 rande?', 'A cube has sides of 8 cm. How many cm of straws for all 12 edges?'], '12 × 8', '# cm', ['=6 × 8', '=8 × 8', '=A+8'], ['12 × 8 = 96 cm.', '12 × 8 = 96 cm.']),
    k(4, ['Mia sê ŉ kubus en ŉ reghoekige prisma het verskillende aantalle vlakke. Is sy reg?', 'Mia says a cube and a rectangular prism have different numbers of faces. Is she right?'], ['Nee: albei het 6 vlakke; net die vorm van die vlakke verskil.', 'No: both have 6 faces; only the shape of the faces differs.'], [['Ja: ŉ prisma het 8 vlakke, maar ŉ kubus het net 6 vlakke.', 'Yes: a prism has 8 faces, but a cube has only 6 faces.'], ['Ja: ŉ kubus het 12 vlakke, maar ŉ prisma het net 6 vlakke.', 'Yes: a cube has 12 faces, but a prism has only 6 faces.'], ['Ja: ŉ kubus het geen vlakke, net 12 rande en 8 hoekpunte.', 'Yes: a cube has no faces, only 12 edges and 8 vertices.']], ['Tel: bo, onder en vier kante by albei.', 'Count: top, bottom and four sides on both.']),
    c(4, ['ŉ Prisma het eindvlakke met 10 sye. Hoeveel rande het dit? (3 × die aantal sye)', 'A prism has ends with 10 sides. How many edges does it have? (3 × the number of sides)'], '3 × 10', '#', ['=2 × 10', '=10 + 2', '=A+10'], ['10 rande bo, 10 onder en 10 regop: 30.', '10 edges on top, 10 on the bottom and 10 upright: 30.']),
    c(4, ['ŉ Piramide het ŉ basis met 7 sye. Hoeveel rande? (2 × die aantal sye)', 'A pyramid has a base with 7 sides. How many edges? (2 × the number of sides)'], '2 × 7', '#', ['=7', '=7 + 1', '=3 × 7'], ['7 rande in die basis en 7 wat na die punt loop: 14.', '7 edges in the base and 7 running up to the point: 14.']),
    c(4, ['ŉ Prisma het 20 hoekpunte. Hoeveel vlakke het dit?', 'A prism has 20 vertices. How many faces does it have?'], '20 ÷ 2 + 2', '#', ['=20 ÷ 2', '=20', '=20 ÷ 2 + 1'], ['Elke eindvlak het 20 ÷ 2 = 10 hoekpunte, so 10 sye en 10 + 2 = 12 vlakke.', 'Each end has 20 ÷ 2 = 10 vertices, so 10 sides and 10 + 2 = 12 faces.']),
    k(4, ['ŉ Vorm het 5 vlakke: 4 driehoeke en 1 vierkant. Wat is dit?', 'A solid has 5 faces: 4 triangles and 1 square. What is it?'], ['Piramide met vierkantige basis', 'Pyramid with a square base'], [['Driehoekige prisma met 2 driehoeke', 'Triangular prism with 2 triangles'], ['Viervlak met vier driehoeke', 'Tetrahedron with four triangles'], ['Kubus met ses vierkante', 'Cube with six squares']], ['Die vierkant is die basis en die vier driehoeke is die sye.', 'The square is the base and the four triangles are the sides.']),
    c(5, ['ŉ Vorm het 14 rande en 8 vlakke. Hoeveel hoekpunte? (hoekpunte − rande + vlakke = 2)', 'A solid has 14 edges and 8 faces. How many vertices? (vertices − edges + faces = 2)'], '2 + 14 − 8', '#', ['=14 + 8', '=14 − 8', '=A+2'], ['H − 14 + 8 = 2 gee H = 8. (Dit is ŉ piramide met ŉ 7-sydige basis.)', 'V − 14 + 8 = 2 gives V = 8. (It is a pyramid with a 7-sided base.)']),
    c(5, ['Jy het 40 strooitjies. Jy bou ŉ kubus (12 rande) en ŉ piramide met vierkantige basis (8 rande). Hoeveel strooitjies bly oor?', 'You have 40 straws. You build a cube (12 edges) and a pyramid with a square base (8 edges). How many straws are left?'], '40 − 12 − 8', '#', ['=12 + 8 + 5', '=40 − 12', '=A+4'], ['12 + 8 = 20 gebruik; 40 − 20 = 20 oor.', '12 + 8 = 20 used; 40 − 20 = 20 left.'], 'straight-ruler'),
    c(5, ['ŉ Draadraam vir ŉ boks van 5 cm by 4 cm by 3 cm het 4 rande van elke lengte. Hoeveel cm draad?', 'A wire frame for a box of 5 cm by 4 cm by 3 cm has 4 edges of each length. How many cm of wire?'], '4 × (5 + 4 + 3)', '# cm', ['=5 + 4 + 3', '=2 × (5 + 4 + 3)', '=5 × 4 × 3'], ['Een van elke: 5 + 4 + 3 = 12 cm; × 4 = 48 cm.', 'One of each: 5 + 4 + 3 = 12 cm; × 4 = 48 cm.']),
  ],
};

export const UNITS_MATHS31: Unit[] = [u56, u57, u58, u59, u60];
