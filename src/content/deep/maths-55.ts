// Deep course "maths", coverage gap units, part 6 (Grade 3): times tables recall, clock minutes and digital time,
// the calendar and duration, the ruler in centimetres, grams and the scale.
import { A, D, BLUE, GRN, ORG, PINK, YEL, circ, clock, dial, line, maths, part, pg, rect, ruler, unit } from './fp50kit';
import type { Unit } from './kit';

const ARRAY = (() => {
  let s = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) s += circ(80 + c * 60, 80 + r * 60, 22, [ORG, BLUE, GRN][r]);
  return s;
})();
const CK25 = clock(3, 25);
const CK45 = clock(4, 45);
const clockParts = (c: ReturnType<typeof clock>, hLabel: [string, string], mMin: number, mLabel: [string, string]) => {
  const [mx, my] = c.tip((mMin * Math.PI) / 30, 88);
  const [hx, hy] = c.tip(c.ha, 55);
  return [part('h', hx, hy, hLabel, ['Die kort wyser wys die uur.', 'The short hand shows the hour.']), part('m', mx, my, mLabel, ['Elke getal is 5 minute verder.', 'Each number is 5 minutes further.']), part('t', 200, 52, ['Bo: 12', 'Top: 12'], ['Nul minute: presies die uur.', 'Zero minutes: exactly the hour.'])];
};
const RULER12 = ruler(12, 8);
const RULER_OFF = (() => {
  const x0 = 30, w = 340, y = 190, uw = w / 12, xo = (v: number) => x0 + v * uw;
  let s = rect(x0 - 10, y, w + 20, 50, YEL, 'rx="6"');
  for (let v = 0; v <= 12; v++) s += line(xo(v), y, xo(v), y + (v % 5 === 0 ? 30 : 20));
  s += rect(xo(2), y - 36, 7 * uw, 28, '#ffd24d');
  return { svg: s, xo };
})();
const D32 = dial(32, 50, 1);

// ================================================================= times tables recall
const U1: Unit = unit(
  'maths-g3-times-tables-recall',
  ['Maaltafels en deelfeite', 'Times tables and division facts'],
  ['Die 2-, 3-, 4-, 5- en 10-tafel', 'The 2, 3, 4, 5 and 10 tables'],
  'multiply',
  [maths(3, 1, 'Numbers, operations and relationships: multiplication tables 2, 5, 3, 4'), maths(3, 2, 'Numbers, operations and relationships: multiplication and division facts, relationship between × and ÷'), maths(3, 3, 'Numbers, operations and relationships: divide by 2, 3, 4, 5 and 10')],
  [
    pg(['Rye en kolomme', 'Rows and columns'], ['3 rye van 5 is 3 × 5 = 15. Ook 5 × 3 = 15. Die volgorde maak nie saak nie.', '3 rows of 5 is 3 × 5 = 15. Also 5 × 3 = 15. The order does not matter.'], undefined, undefined, D(ARRAY, [part('r', 80, 80, ['Een ry', 'One row'], ['5 in ’n ry.', '5 in a row.']), part('c', 320, 200, ['3 rye', '3 rows'], ['3 × 5 = 15.', '3 × 5 = 15.']), part('a', 200, 140, ['Altesaam 15', '15 altogether'], ['5 + 5 + 5 = 15.', '5 + 5 + 5 = 15.'])])),
    pg(['Die tafels', 'The tables'], ['2-tafel: 2, 4, 6, 8. 5-tafel: 5, 10, 15. 10-tafel: 10, 20, 30. 3-tafel: 3, 6, 9. 4-tafel: 4, 8, 12.', '2 table: 2, 4, 6, 8. 5 table: 5, 10, 15. 10 table: 10, 20, 30. 3 table: 3, 6, 9. 4 table: 4, 8, 12.'], 'multiply'),
    pg(['Deel is die omgekeerde', 'Division is the opposite'], ['4 × 5 = 20. Dus 20 ÷ 4 = 5 en 20 ÷ 5 = 4. Maal en deel is ’n gesin.', '4 × 5 = 20. So 20 ÷ 4 = 5 and 20 ÷ 5 = 4. Times and divide are a family.'], 'handshake'),
    pg(['Wanneer gaan dit eweredig?', 'When does it share evenly?'], ['’n Ewe getal deel gelyk deur 2. ’n Getal wat op 0 of 5 eindig, deel deur 5. ’n Getal wat op 0 eindig, deel deur 10.', 'An even number shares evenly by 2. A number ending in 0 or 5 shares by 5. A number ending in 0 shares by 10.'], 'brain'),
  ],
  [
    A(1, '2 × 6 = __', '12', ['8', '14', '26'], ['6 + 6 = 12.', '6 + 6 = 12.']),
    A(1, '5 × 4 = __', '20', ['9', '25', '54'], ['5 + 5 + 5 + 5 = 20.', '5 + 5 + 5 + 5 = 20.']),
    A(1, '10 × 3 = __', '30', ['13', '33', '300'], ['10 + 10 + 10 = 30.', '10 + 10 + 10 = 30.']),
    A(1, '3 × 3 = __', '9', ['6', '12', '33'], ['3 + 3 + 3 = 9.', '3 + 3 + 3 = 9.']),
    A(2, '4 × 5 = __', '20', ['9', '25', '45'], ['4 × 5 = 20.', '4 × 5 = 20.']),
    A(2, '3 × 7 = __', '21', ['10', '24', '37'], ['7 + 7 + 7 = 21.', '7 + 7 + 7 = 21.']),
    A(2, '20 ÷ 4 = __', '5', ['16', '24', '80'], ['4 × 5 = 20.', '4 × 5 = 20.']),
    A(2, '18 ÷ 2 = __', '9', ['16', '20', '36'], ['9 + 9 = 18.', '9 + 9 = 18.']),
    A(2, '35 ÷ 5 = __', '7', ['30', '40', '175'], ['5 × 7 = 35.', '5 × 7 = 35.']),
    A(3, '6 × 4 = __', '24', ['10', '20', '64'], ['6 + 6 + 6 + 6 = 24.', '6 + 6 + 6 + 6 = 24.']),
    A(3, '9 × 3 = __', '27', ['12', '24', '93'], ['9 + 9 + 9 = 27.', '9 + 9 + 9 = 27.']),
    A(3, '40 ÷ 10 = __', '4', ['30', '50', '400'], ['10 × 4 = 40.', '10 × 4 = 40.']),
    A(3, '5 × __ = 35', '7', ['6', '8', '30'], ['5 × 7 = 35.', '5 × 7 = 35.']),
    A(3, ['Watter getal deel gelyk deur 5: 23, 30 of 42?', 'Which number shares evenly by 5: 23, 30 or 42?'], '30', ['23', '42', ['almal', 'all of them']], ['30 eindig op 0.', '30 ends in 0.']),
    A(4, ['Watter een is NIE in die 3-tafel nie: 21, 24, 26, 30?', 'Which one is NOT in the 3 table: 21, 24, 26, 30?'], '26', ['21', '24', '30'], ['3 × 8 = 24, maar 26 is nie in die tafel nie.', '3 × 8 = 24, but 26 is not in the table.']),
    A(4, ['23 ÷ 5. Hoeveel bly oor?', '23 ÷ 5. How many are left over?'], '3', ['4', '5', '2'], ['5 × 4 = 20, 23 − 20 = 3.', '5 × 4 = 20, 23 − 20 = 3.']),
    A(4, ['Watter getal kan ek gelyk in 2 deel: 15, 17, 18, 21?', 'Which number can I share equally into 2: 15, 17, 18, 21?'], '18', ['15', '17', '21'], ['18 is ewe.', '18 is even.']),
    A(5, ['4 × 8 = 32. Dan is 32 ÷ 4 = __', '4 × 8 = 32. So 32 ÷ 4 = __'], '8', ['4', '28', '36'], ['Deel keer maal om.', 'Dividing undoes times.']),
    A(2, '2 × 10 = __', '20', ['12', '30', '210'], ['10 + 10 = 20.', '10 + 10 = 20.']),
  ],
);

// ================================================================= clock: minutes and digital time
const U2: Unit = unit(
  'maths-g3-clock-minutes-digital',
  ['Minute op die horlosie', 'Minutes on the clock'],
  ['Lees die tyd op ’n wysterhorlosie en ’n syferhorlosie', 'Read time on an analogue and a digital clock'],
  'alarm-clock',
  [maths(3, 1, 'Measurement: read time in hours, half hours and quarter hours'), maths(3, 3, 'Measurement: read time in minutes on analogue and digital clocks'), maths(3, 4, 'Measurement: duration in hours and minutes')],
  [
    pg(['Die lang wyser', 'The long hand'], ['Die lang wyser wys minute. Van een getal na die volgende is 5 minute. By 5 is dit 25 minute.', 'The long hand shows minutes. From one number to the next is 5 minutes. At 5 it is 25 minutes.'], undefined, undefined, D(CK25.svg, clockParts(CK25, ['Kort wyser by 3', 'Short hand at 3'], 25, ['Lang wyser: 25 minute', 'Long hand: 25 minutes']))),
    pg(['Tel in 5’s', 'Count in 5s'], ['Getal 1 is 5 minute. Getal 2 is 10. Getal 3 is 15 (’n kwart oor). Getal 6 is 30. Getal 9 is 45 (’n kwart voor).', 'Number 1 is 5 minutes. Number 2 is 10. Number 3 is 15 (quarter past). Number 6 is 30. Number 9 is 45 (quarter to).'], 'alarm-clock'),
    pg(['Syferhorlosie', 'Digital clock'], ['’n Syferhorlosie wys die uur en dan die minute. 3:25 is 25 minute oor 3. 4:05 is 5 minute oor 4. Jou selfoon wys dit ook.', 'A digital clock shows the hour and then the minutes. 3:25 is 25 minutes past 3. 4:05 is 5 minutes past 4. Your cell phone shows it too.'], 'mobile-phone'),
    pg(['Hoe lank?', 'How long?'], ['Van 4:15 tot 5:15 is 1 uur. Van 4:15 tot 4:45 is 30 minute. Tel aan.', 'From 4:15 to 5:15 is 1 hour. From 4:15 to 4:45 is 30 minutes. Count on.'], undefined, undefined, D(CK45.svg, clockParts(CK45, ['Kort wyser by 4', 'Short hand near 5'], 45, ['Lang wyser: 45 minute', 'Long hand: 45 minutes']))),
  ],
  [
    A(1, ['Die lang wyser wys …', 'The long hand shows the …'], ['minute', 'minutes'], [['uur', 'hours'], ['dae', 'days'], ['jare', 'years']], ['Lang is minute.', 'Long is minutes.']),
    A(1, ['Van een getal na die volgende is …', 'From one number to the next is …'], ['5 minute', '5 minutes'], [['1 minuut', '1 minute'], ['10 minute', '10 minutes'], ['60 minute', '60 minutes']], ['Tel in 5’s.', 'Count in 5s.']),
    A(1, ['Lang wyser op 3. Hoeveel minute oor die uur?', 'Long hand on 3. How many minutes past the hour?'], '15', ['3', '30', '45'], ['3 × 5 = 15.', '3 × 5 = 15.']),
    A(1, ['Lang wyser op 6. Hoeveel minute oor die uur?', 'Long hand on 6. How many minutes past the hour?'], '30', ['6', '15', '60'], ['6 × 5 = 30.', '6 × 5 = 30.']),
    A(2, ['Lang wyser op 5. Hoeveel minute?', 'Long hand on 5. How many minutes?'], '25', ['5', '10', '50'], ['5 × 5 = 25.', '5 × 5 = 25.']),
    A(2, ['Lang wyser op 9. Hoeveel minute?', 'Long hand on 9. How many minutes?'], '45', ['9', '35', '54'], ['9 × 5 = 45.', '9 × 5 = 45.']),
    A(2, ['Die syferhorlosie wys 3:25. Dit is … minute oor 3.', 'The digital clock shows 3:25. That is … minutes past 3.'], '25', ['3', '5', '35'], ['Na die dubbelpunt staan die minute.', 'After the colon come the minutes.']),
    A(2, ['Hoeveel minute is ’n halfuur?', 'How many minutes in half an hour?'], '30', ['15', '20', '60'], ['Die helfte van 60.', 'Half of 60.']),
    A(2, ['Hoeveel minute is ’n uur?', 'How many minutes in an hour?'], '60', ['30', '100', '12'], ['1 uur is 60 minute.', '1 hour is 60 minutes.']),
    A(3, ['Die lang wyser is op 4 en die kort een net ná 7. Tyd?', 'The long hand is on 4 and the short hand just past 7. Time?'], '7:20', ['7:04', '4:07', '7:40'], ['4 × 5 = 20 minute.', '4 × 5 = 20 minutes.']),
    A(3, ['4:05 is hoeveel minute oor 4?', '4:05 is how many minutes past 4?'], '5', ['4', '45', '50'], ['Na die dubbelpunt: 05.', 'After the colon: 05.']),
    A(3, ['’n Film begin 4:15 en eindig 5:15. Hoe lank?', 'A film starts at 4:15 and ends at 5:15. How long?'], ['1 uur', '1 hour'], [['30 minute', '30 minutes'], ['2 uur', '2 hours'], ['15 minute', '15 minutes']], ['’n Hele uur.', 'A whole hour.']),
    A(3, ['Van 4:15 tot 4:45 is …', 'From 4:15 to 4:45 is …'], ['30 minute', '30 minutes'], [['15 minute', '15 minutes'], ['1 uur', '1 hour'], ['45 minute', '45 minutes']], ['45 − 15 = 30.', '45 − 15 = 30.']),
    A(3, ['Kwart oor is … minute oor die uur.', 'Quarter past is … minutes past the hour.'], '15', ['5', '25', '45'], ['’n Kwart van 60 is 15.', 'A quarter of 60 is 15.']),
    A(4, ['Kwart voor 5 op ’n syferhorlosie is …', 'Quarter to 5 on a digital clock is …'], '4:45', ['5:45', '4:15', '5:15'], ['15 minute voor 5.', '15 minutes before 5.']),
    A(4, ['Ek begin 2:10 en werk 20 minute. Wanneer eindig dit?', 'I start at 2:10 and work for 20 minutes. When do I finish?'], '2:30', ['2:20', '2:50', '4:10'], ['10 + 20 = 30.', '10 + 20 = 30.']),
    A(4, ['Skool eindig 1:30. Dit is nou 1:05. Hoeveel minute nog?', 'School ends at 1:30. It is 1:05 now. How many minutes more?'], '25', ['35', '15', '5'], ['30 − 5 = 25.', '30 − 5 = 25.']),
    A(5, ['Die bus ry om 7:45 en kom om 8:20 aan. Hoe lank?', 'The bus leaves at 7:45 and arrives at 8:20. How long?'], ['35 minute', '35 minutes'], [['45 minute', '45 minutes'], ['25 minute', '25 minutes'], ['1 uur', '1 hour']], ['15 minute tot 8:00 en 20 meer is 35.', '15 minutes to 8:00 and 20 more is 35.']),
    A(1, ['Wat wys die kort wyser?', 'What does the short hand show?'], ['die uur', 'the hour'], [['die minute', 'the minutes'], ['die dag', 'the day'], ['die jaar', 'the year']], ['Kort is die uur.', 'Short is the hour.']),
  ],
);

// ================================================================= calendar and duration
const U3: Unit = unit(
  'maths-g3-calendar-duration',
  ['Datums en tydsduur', 'Dates and how long'],
  ['Spesiale dae en hoe lank iets duur', 'Special days and how long things take'],
  'spiral-calendar',
  [maths(3, 1, 'Measurement: read dates on a calendar, place events on a calendar'), maths(3, 2, 'Measurement: duration in days, weeks and months'), maths(3, 3, 'Measurement: holy days, public holidays and school events on a calendar')],
  [
    pg(['Wat staan op die kalender?', 'What is on the calendar?'], ['Op ’n kalender sien jy datums. 16 Junie is Jeugdag. 24 September is Erfenisdag. 25 Desember is Kersdag.', 'On a calendar you see dates. 16 June is Youth Day. 24 September is Heritage Day. 25 December is Christmas Day.'], 'tear-off-calendar'),
    pg(['Dae in ’n maand', 'Days in a month'], ['Januarie het 31 dae. Junie het 30. Februarie het 28 (in ’n skrikkeljaar 29). 4 weke is 28 dae.', 'January has 31 days. June has 30. February has 28 (in a leap year 29). 4 weeks is 28 days.'], 'spiral-calendar'),
    pg(['Dae, weke, maande', 'Days, weeks, months'], ['21 dae is 3 weke. 12 maande is 1 jaar. Ongeveer 4 weke is 1 maand.', '21 days is 3 weeks. 12 months is 1 year. About 4 weeks is 1 month.'], 'calendar'),
    pg(['Hoe lank duur dit?', 'How long does it last?'], ['Tel die weke tussen twee datums. 14 dae later is 2 weke later. ’n Halwe jaar is 6 maande.', 'Count the weeks between two dates. 14 days later is 2 weeks later. Half a year is 6 months.'], 'thinking-face'),
  ],
  [
    A(1, ['Hoeveel dae is 1 week?', 'How many days is 1 week?'], '7', ['5', '10', '12'], ['7 dae.', '7 days.']),
    A(1, ['Hoeveel maande is 1 jaar?', 'How many months is 1 year?'], '12', ['10', '7', '30'], ['12 maande.', '12 months.']),
    A(1, ['Watter dag is 25 Desember?', 'What is 25 December?'], ['Kersdag', 'Christmas Day'], [['Jeugdag', 'Youth Day'], ['Erfenisdag', 'Heritage Day'], ['Nuwejaarsdag', 'New Year’s Day']], ['25 Desember.', '25 December.']),
    A(1, ['16 Junie is …', '16 June is …'], ['Jeugdag', 'Youth Day'], [['Kersdag', 'Christmas Day'], ['Vrouedag', 'Women’s Day'], ['Erfenisdag', 'Heritage Day']], ['16 Junie.', '16 June.']),
    A(2, ['Hoeveel dae is 3 weke?', 'How many days is 3 weeks?'], '21', ['10', '14', '37'], ['7 + 7 + 7 = 21.', '7 + 7 + 7 = 21.']),
    A(2, ['Hoeveel weke is 14 dae?', 'How many weeks is 14 days?'], '2', ['1', '3', '7'], ['14 ÷ 7 = 2.', '14 ÷ 7 = 2.']),
    A(2, ['Hoeveel dae het Januarie?', 'How many days has January?'], '31', ['28', '30', '12'], ['Januarie is ’n lang maand.', 'January is a long month.']),
    A(2, ['Hoeveel dae het Junie?', 'How many days has June?'], '30', ['28', '31', '29'], ['Junie het 30.', 'June has 30.']),
    A(2, ['Die 24ste September is …', '24 September is …'], ['Erfenisdag', 'Heritage Day'], [['Kersdag', 'Christmas Day'], ['Jeugdag', 'Youth Day'], ['Vryheidsdag', 'Freedom Day']], ['24 September.', '24 September.']),
    A(3, ['4 weke is hoeveel dae?', '4 weeks is how many days?'], '28', ['24', '30', '44'], ['4 × 7 = 28.', '4 × 7 = 28.']),
    A(3, ['Hoeveel dae is 2 weke en 3 dae?', 'How many days is 2 weeks and 3 days?'], '17', ['5', '16', '23'], ['14 + 3 = 17.', '14 + 3 = 17.']),
    A(3, ['Vryheidsdag is 27 April. In watter maand?', 'Freedom Day is on 27 April. In which month?'], ['April', 'April'], [['Mei', 'May'], ['Maart', 'March'], ['Junie', 'June']], ['27 April.', '27 April.']),
    A(3, ['Hoeveel maande is ’n halwe jaar?', 'How many months is half a year?'], '6', ['3', '4', '12'], ['12 ÷ 2 = 6.', '12 ÷ 2 = 6.']),
    A(3, ['Watter maand het die minste dae?', 'Which month has the fewest days?'], ['Februarie', 'February'], [['Junie', 'June'], ['Januarie', 'January'], ['Augustus', 'August']], ['Februarie het 28.', 'February has 28.']),
    A(4, ['Dit is 5 Maart. Oor 2 weke is die datum …', 'It is 5 March. In 2 weeks the date is …'], ['19 Maart', '19 March'], [['7 Maart', '7 March'], ['12 Maart', '12 March'], ['9 Maart', '9 March']], ['5 + 14 = 19.', '5 + 14 = 19.']),
    A(4, ['Jou verjaarsdag is oor 35 dae. Dit is …', 'Your birthday is in 35 days. That is …'], ['5 weke', '5 weeks'], [['3 weke', '3 weeks'], ['7 weke', '7 weeks'], ['35 weke', '35 weeks']], ['35 ÷ 7 = 5.', '35 ÷ 7 = 5.']),
    A(4, ['Die skool het ’n 3 weke vakansie. Hoeveel dae?', 'The school has a 3 week holiday. How many days?'], '21', ['3', '14', '30'], ['3 × 7 = 21.', '3 × 7 = 21.']),
    A(5, ['Jan het 31 dae. Ons begin op die 10de. Hoeveel dae tot die einde (nie die 10de nie)?', 'January has 31 days. We start on the 10th. How many days are left in the month?'], '21', ['31', '20', '22'], ['31 − 10 = 21.', '31 − 10 = 21.']),
    A(2, ['Wat is 1 Januarie?', 'What is 1 January?'], ['Nuwejaarsdag', 'New Year’s Day'], [['Kersdag', 'Christmas Day'], ['Jeugdag', 'Youth Day'], ['Vryheidsdag', 'Freedom Day']], ['Eerste dag van die jaar.', 'The first day of the year.']),
  ],
);

// ================================================================= the ruler in centimetres
const U4: Unit = unit(
  'maths-g3-ruler-centimetres',
  ['Die liniaal: sentimeter', 'The ruler: centimetres'],
  ['Meet presies met ’n liniaal', 'Measure exactly with a ruler'],
  'straight-ruler',
  [maths(3, 2, 'Measurement: length (centimetres, ruler)'), maths(3, 3, 'Measurement: estimate, measure and record lengths in cm')],
  [
    pg(['Die liniaal', 'The ruler'], ['’n Liniaal meet in sentimeter. Die kort naam is cm. Plaas die 0 by die begin van die ding.', 'A ruler measures in centimetres. The short name is cm. Put the 0 at the start of the thing.'], undefined, undefined, D(RULER12.svg, [part('z', 30, 190, ['Nul', 'Zero'], ['Begin hier.', 'Start here.']), part('e', RULER12.x(8), 190, ['8 cm', '8 cm'], ['Hier eindig die potlood.', 'The pencil ends here.']), part('p', 200, 150, ['Potlood', 'Pencil'], ['Dit is 8 cm lank.', 'It is 8 cm long.'])])),
    pg(['Lees die getal by die einde', 'Read the number at the end'], ['Die potlood begin by 0 en eindig by 8. Dit is 8 cm lank. Skryf: 8 cm.', 'The pencil starts at 0 and ends at 8. It is 8 cm long. Write: 8 cm.'], 'pencil'),
    pg(['Begin nie by 0 nie', 'Not starting at 0'], ['As die potlood by 2 begin en by 9 eindig, trek af: 9 − 2 = 7. Dit is 7 cm lank.', 'If the pencil starts at 2 and ends at 9, subtract: 9 − 2 = 7. It is 7 cm long.'], undefined, undefined, D(RULER_OFF.svg, [part('a', RULER_OFF.xo(2), 150, ['Begin: 2', 'Start: 2'], ['Die potlood begin hier.', 'The pencil starts here.']), part('b', RULER_OFF.xo(9), 150, ['Einde: 9', 'End: 9'], ['9 − 2 = 7.', '9 − 2 = 7.']), part('c', 200, 215, ['7 cm', '7 cm'], ['Die lengte.', 'The length.'])])),
    pg(['Skat eers', 'Estimate first'], ['Skat eers: ek dink my duim is 2 cm. Meet dan om te kyk. ’n Mier is sowat 1 cm.', 'Estimate first: I think my thumb is 2 cm. Then measure to check. An ant is about 1 cm.'], 'thumbs-up'),
  ],
  [
    A(1, ['Wat is die kort naam vir sentimeter?', 'What is the short name for centimetre?'], 'cm', ['kg', 'ml', 'm²'], ['cm.', 'cm.']),
    A(1, ['Waar plaas ons die 0 van die liniaal?', 'Where do we put the 0 of the ruler?'], ['by die begin', 'at the start'], [['by die einde', 'at the end'], ['in die middel', 'in the middle'], ['oral', 'anywhere']], ['0 by die begin.', '0 at the start.']),
    A(1, ['’n Potlood begin by 0 en eindig by 8. Hoe lank?', 'A pencil starts at 0 and ends at 8. How long?'], '8 cm', ['0 cm', '7 cm', '80 cm'], ['Die einde is die lengte.', 'The end is the length.'], 'pencil'),
    A(1, ['Waarmee meet ons ’n klein ding?', 'What do we measure a small thing with?'], ['’n liniaal', 'a ruler'], [['’n skaal', 'a scale'], ['’n horlosie', 'a clock'], ['’n beker', 'a cup']], ['Ruler meet lengte.', 'A ruler measures length.']),
    A(2, ['Begin by 0, einde by 12. Hoe lank?', 'Starts at 0, ends at 12. How long?'], '12 cm', ['2 cm', '10 cm', '120 cm'], ['Lees die einde.', 'Read the end.']),
    A(2, ['Begin by 2, einde by 9. Hoe lank?', 'Starts at 2, ends at 9. How long?'], '7 cm', ['11 cm', '9 cm', '6 cm'], ['9 − 2 = 7.', '9 − 2 = 7.']),
    A(2, ['Begin by 3, einde by 8. Hoe lank?', 'Starts at 3, ends at 8. How long?'], '5 cm', ['11 cm', '8 cm', '4 cm'], ['8 − 3 = 5.', '8 − 3 = 5.']),
    A(2, ['Watter een meet ons in cm?', 'Which do we measure in cm?'], ['’n potlood', 'a pencil'], [['’n pad', 'a road'], ['’n rivier', 'a river'], ['’n berg', 'a mountain']], ['Klein dinge in cm.', 'Small things in cm.'], 'pencil'),
    A(2, ['Potlood A: 9 cm. Potlood B: 6 cm. Watter is langer?', 'Pencil A: 9 cm. Pencil B: 6 cm. Which is longer?'], ['A', 'A'], [['B', 'B'], ['ewe lank', 'the same'], ['weet nie', 'cannot tell']], ['9 is meer as 6.', '9 is more than 6.']),
    A(3, ['Begin by 4, einde by 15. Hoe lank?', 'Starts at 4, ends at 15. How long?'], '11 cm', ['19 cm', '10 cm', '15 cm'], ['15 − 4 = 11.', '15 − 4 = 11.']),
    A(3, ['Potlood A: 9 cm. Potlood B: 6 cm. Hoeveel langer is A?', 'Pencil A: 9 cm. Pencil B: 6 cm. How much longer is A?'], '3 cm', ['15 cm', '2 cm', '4 cm'], ['9 − 6 = 3.', '9 − 6 = 3.']),
    A(3, ['Twee potlode: 8 cm en 7 cm langs mekaar. Saam?', 'Two pencils: 8 cm and 7 cm end to end. Together?'], '15 cm', ['1 cm', '14 cm', '56 cm'], ['8 + 7 = 15.', '8 + 7 = 15.']),
    A(3, ['Wat is die beste skatting vir ’n mier?', 'What is the best estimate for an ant?'], ['1 cm', '1 cm'], [['10 cm', '10 cm'], ['1 m', '1 m'], ['50 cm', '50 cm']], ['’n Mier is klein.', 'An ant is tiny.'], 'ant'),
    A(3, ['Orden van kortste na langste: 12 cm, 5 cm, 9 cm', 'Order from shortest to longest: 12 cm, 5 cm, 9 cm'], '5, 9, 12', ['12, 9, 5', '9, 5, 12', '5, 12, 9'], ['Kleinste eerste.', 'Smallest first.']),
    A(4, ['Lint: 20 cm. Ek sny 8 cm af. Hoeveel bly?', 'A ribbon is 20 cm. I cut off 8 cm. How much is left?'], '12 cm', ['28 cm', '11 cm', '13 cm'], ['20 − 8 = 12.', '20 − 8 = 12.']),
    A(4, ['Drie stukke van 5 cm. Hoe lank altesaam?', 'Three pieces of 5 cm. How long altogether?'], '15 cm', ['8 cm', '10 cm', '53 cm'], ['5 + 5 + 5 = 15.', '5 + 5 + 5 = 15.']),
    A(4, ['Mat is 30 cm. Ek meet met ’n 10 cm-blok. Hoeveel blokke?', 'A mat is 30 cm. I measure with 10 cm blocks. How many blocks?'], '3', ['10', '20', '300'], ['30 ÷ 10 = 3.', '30 ÷ 10 = 3.']),
    A(5, ['Potlood: begin by 1, einde by 11. Gom: 4 cm. Saam?', 'A pencil starts at 1 and ends at 11. A rubber is 4 cm. Together?'], '14 cm', ['10 cm', '15 cm', '16 cm'], ['11 − 1 = 10, 10 + 4 = 14.', '11 − 1 = 10, 10 + 4 = 14.']),
    A(1, ['Wat is langer: 1 cm of 8 cm?', 'Which is longer: 1 cm or 8 cm?'], '8 cm', ['1 cm', ['ewe lank', 'the same'], '0 cm'], ['8 is meer as 1.', '8 is more than 1.']),
  ],
);

// ================================================================= grams and the scale
const U5: Unit = unit(
  'maths-g3-mass-grams-scales',
  ['Gram, kilogram en die skaal', 'Grams, kilograms and the scale'],
  ['Lees die pakkie en die skaal', 'Read the packet and the scale'],
  'balance-scale',
  [maths(3, 1, 'Measurement: mass (kilograms, bathroom scale)'), maths(3, 3, 'Measurement: mass in grams on packaging, balance scales')],
  [
    pg(['Kilogram en gram', 'Kilograms and grams'], ['Swaar dinge meet ons in kilogram (kg). Ligte dinge in gram (g). ’n Pakkie sout is 500 g. ’n Sak meel is 2 kg.', 'We measure heavy things in kilograms (kg). Light things in grams (g). A packet of salt is 500 g. A bag of flour is 2 kg.'], 'salt'),
    pg(['Lees die pakkie', 'Read the packet'], ['Op die pakkie staan hoeveel dit weeg. 250 g botter. 1 kg suiker. Dit staan agter op.', 'The packet says how much it weighs. 250 g butter. 1 kg sugar. It is printed on the back.'], 'shopping-bags'),
    pg(['Die badkamerskaal', 'The bathroom scale'], ['Die naald is tussen 31 en 32. Lees die naaste getal: 32 kg. Ons sê “ongeveer 32 kg”.', 'The needle is between 31 and 32. Read the nearest number: 32 kg. We say “about 32 kg”.'], undefined, undefined, D(D32.svg, [part('n', D32.at(32, 112)[0], D32.at(32, 112)[1], ['Naald', 'Needle'], ['By 32.', 'At 32.']), part('z', D32.at(0, 100)[0], D32.at(0, 100)[1], ['Nul', 'Zero'], ['Begin.', 'Start.']), part('m', D32.at(50, 100)[0], D32.at(50, 100)[1], ['Vyftig', 'Fifty'], ['Die hoogste merk.', 'The highest mark.'])])),
    pg(['Balansskaal', 'Balance scale'], ['By ’n balansskaal sit ons gram-gewigte op die ander kant. Gelyk? Dan is die massas gelyk.', 'On a balance scale we put gram weights on the other side. Level? Then the masses are equal.'], 'balance-scale'),
  ],
  [
    A(1, ['Wat is die kort naam vir gram?', 'What is the short name for gram?'], 'g', ['kg', 'cm', 'ml'], ['g is gram.', 'g is gram.']),
    A(1, ['Wat is die kort naam vir kilogram?', 'What is the short name for kilogram?'], 'kg', ['g', 'km', 'kl'], ['kg is kilogram.', 'kg is kilogram.']),
    A(1, ['Wat is swaarder: 1 kg of 500 g?', 'Which is heavier: 1 kg or 500 g?'], '1 kg', ['500 g', ['ewe swaar', 'the same'], ['weet nie', 'cannot tell']], ['Kilogram is groter.', 'A kilogram is bigger.']),
    A(1, ['Waar staan die massa van ’n pakkie?', 'Where does a packet show its mass?'], ['op die pakkie', 'on the packet'], [['op die skooldak', 'on the school roof'], ['in die maan', 'in the moon'], ['in die water', 'in the water']], ['Dit is gedruk.', 'It is printed.']),
    A(2, ['Die naald is by 32. Hoe swaar?', 'The needle is at 32. How heavy?'], '32 kg', ['3 kg', '23 kg', '50 kg'], ['Lees die merk.', 'Read the mark.']),
    A(2, ['Sout: 500 g. Botter: 250 g. Wat is ligter?', 'Salt: 500 g. Butter: 250 g. Which is lighter?'], ['botter', 'butter'], [['sout', 'salt'], ['ewe lig', 'the same'], ['weet nie', 'cannot tell']], ['250 is minder as 500.', '250 is less than 500.']),
    A(2, ['Wat meet ons in gram?', 'What do we measure in grams?'], ['’n pakkie tee', 'a packet of tea'], [['’n groot skoolbus', 'a big school bus'], ['’n baba-olifant', 'a baby elephant'], ['’n huis', 'a house']], ['Lig dinge in g.', 'Light things in g.']),
    A(2, ['Wat meet ons in kilogram?', 'What do we measure in kilograms?'], ['’n sak mielies', 'a bag of maize'], [['’n veer', 'a feather'], ['’n pen en ’n potlood', 'a pen and a pencil'], ['’n klein knoop', 'a small button']], ['Swaar dinge in kg.', 'Heavy things in kg.']),
    A(2, ['Net ná 31 en voor 32. Naaste getal?', 'Just after 31, before 32. The nearest number is …'], '32', ['31', '30', '3'], ['Naaste merk.', 'Nearest mark.']),
    A(3, ['250 g + 250 g = __', '250 g + 250 g = __'], '500 g', ['25 g', '450 g', '2 500 g'], ['250 + 250 = 500.', '250 + 250 = 500.']),
    A(3, ['Sak A: 2 kg. Sak B: 3 kg. Saam?', 'Bag A: 2 kg. Bag B: 3 kg. Together?'], '5 kg', ['1 kg', '6 kg', '23 kg'], ['2 + 3 = 5.', '2 + 3 = 5.']),
    A(3, ['Mandla is 32 kg. Zinzi is 28 kg. Hoeveel swaarder?', 'Mandla is 32 kg. Zinzi is 28 kg. How much heavier?'], '4 kg', ['60 kg', '3 kg', '5 kg'], ['32 − 28 = 4.', '32 − 28 = 4.']),
    A(3, ['Op ’n balansskaal is dit gelyk. Links 500 g. Regs ook …', 'A balance is level. Left is 500 g. Right is also …'], '500 g', ['250 g', '1 000 g', '5 g'], ['Gelyk is dieselfde.', 'Level is the same.']),
    A(3, ['Hoeveel sakke van 5 kg is 20 kg?', 'How many bags of 5 kg make 20 kg?'], '4', ['3', '5', '15'], ['5 + 5 + 5 + 5 = 20.', '5 + 5 + 5 + 5 = 20.']),
    A(4, ['3 pakkies botter van 250 g. Saam?', '3 packets of butter of 250 g. Together?'], '750 g', ['253 g', '500 g', '1 000 g'], ['250 + 250 + 250 = 750.', '250 + 250 + 250 = 750.']),
    A(4, ['’n Pakkie meel is 2 kg. Ek gebruik 1 kg. Hoeveel bly?', 'A packet of flour is 2 kg. I use 1 kg. How much is left?'], '1 kg', ['3 kg', '2 kg', '0 kg'], ['2 − 1 = 1.', '2 − 1 = 1.']),
    A(4, ['Die skaal wys 36 kg met die kind en ’n sak van 4 kg. Die kind?', 'The scale shows 36 kg with the child and a 4 kg bag. The child alone?'], '32 kg', ['40 kg', '31 kg', '33 kg'], ['36 − 4 = 32.', '36 − 4 = 32.']),
    A(5, ['Pakkie A: 750 g. Pakkie B: 250 g. A en B saam is …', 'Packet A: 750 g. Packet B: 250 g. A and B together are …'], '1 000 g', ['500 g', '100 g', '7 500 g'], ['750 + 250 = 1 000.', '750 + 250 = 1 000.']),
    A(1, ['Wat is ligter: ’n veer of ’n baksteen?', 'Which is lighter: a feather or a brick?'], ['’n veer', 'a feather'], [['’n baksteen', 'a brick'], ['ewe lig', 'the same'], ['weet nie', 'cannot tell']], ['’n Veer weeg amper niks.', 'A feather weighs almost nothing.'], 'feather'),
  ],
);
void PINK;
void YEL;

export const UNITS_MATHS55: Unit[] = [U1, U2, U3, U4, U5];
