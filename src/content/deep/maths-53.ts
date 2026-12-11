// Deep course "maths", coverage gap units, part 4: Grade 2 the litre, days and weeks, growing patterns, tally and
// picture graphs; Grade 3 number words and ordinals.
import { A, D, BLUE, GRN, ORG, PINK, YEL, circ, jug, line, maths, part, pg, rect, unit } from './fp50kit';
import type { Unit } from './kit';

const JUG3 = jug(3, 5);
const CAL = (() => {
  let s = rect(30, 30, 340, 30, '#9fd3ff');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) s += rect(30 + c * (340 / 7), 60 + r * 52, 340 / 7, 52, c >= 5 ? ORG : '#fffdf2');
  return s;
})();
const GROW = (() => {
  let s = '';
  [3, 5, 7].forEach((n, f) => {
    for (let i = 0; i < n; i++) s += circ(50 + f * 125, 250 - i * 28, 11, [ORG, BLUE, GRN][f]);
  });
  return s;
})();
const tally = (x: number, y: number, n: number) => {
  let s = '';
  const groups = Math.floor(n / 5), rem = n % 5;
  for (let g = 0; g < groups; g++) {
    for (let i = 0; i < 4; i++) s += line(x + g * 70 + i * 12, y, x + g * 70 + i * 12, y + 60, 'stroke-width="4"');
    s += line(x + g * 70 - 6, y + 50, x + g * 70 + 42, y + 8, 'stroke-width="4" stroke="#e0453a"');
  }
  for (let i = 0; i < rem; i++) s += line(x + groups * 70 + i * 12, y, x + groups * 70 + i * 12, y + 60, 'stroke-width="4"');
  return s;
};
const TALLY = tally(60, 60, 13) + tally(60, 180, 7);

// ================================================================= the litre
const U1: Unit = unit(
  'maths-g2-capacity-litre',
  ['Die liter', 'The litre'],
  ['Meet water en melk', 'Measure water and milk'],
  'droplet',
  [maths(2, 3, 'Measurement: capacity (litre)'), maths(2, 4, 'Measurement: read a measuring jug')],
  [
    pg(['Wat is ’n liter?', 'What is a litre?'], ['Ons meet water en melk in liter. Die kort naam is l. ’n Bottel koeldrank is 1 liter. Melk kan 2 liter wees.', 'We measure water and milk in litres. The short name is l. A bottle of cool drink is 1 litre. Milk can be 2 litres.'], 'glass-of-milk'),
    pg(['Die maatbeker', 'The measuring jug'], ['’n Maatbeker het streepies met getalle. Die water staan by 3. Dit is 3 liter.', 'A measuring jug has marks with numbers. The water is at 3. That is 3 litres.'], undefined, undefined, D(JUG3.svg, [part('w', 200, 190, ['Water', 'Water'], ['Die water staan by 3 liter.', 'The water is at 3 litres.']), part('t', 145, JUG3.y(5), ['Boonste streep', 'Top mark'], ['5 liter.', '5 litres.']), part('b', 145, JUG3.y(1), ['Onderste streep', 'Bottom mark'], ['1 liter.', '1 litre.'])])),
    pg(['Hoeveel bottels?', 'How many bottles?'], ['4 liter is 4 bottels van 1 liter. ’n Emmer verf is 5 liter. Tel hoeveel bottels jy nodig het.', '4 litres is 4 bottles of 1 litre. A tin of paint is 5 litres. Count how many bottles you need.'], 'bucket'),
    pg(['Meer of minder as ’n liter?', 'More or less than a litre?'], ['’n Koppie is minder as ’n liter. ’n Bad is meer as ’n liter. Kies die regte maat.', 'A cup is less than a litre. A bath holds more than a litre. Choose the right unit.'], 'teacup-without-handle'),
  ],
  [
    A(1, ['Wat is die kort naam vir liter?', 'What is the short name for litre?'], 'l', ['kg', 'm', 'c'], ['l is liter.', 'l is litre.']),
    A(1, ['Waarmee meet ons melk?', 'What do we measure milk in?'], ['liter', 'litres'], [['meter', 'metres'], ['kilogram', 'kilograms'], ['uur', 'hours']], ['Vloeistof in liter.', 'Liquid in litres.'], 'glass-of-milk'),
    A(1, ['Wat hou meer: ’n koppie of ’n bottel van 1 l?', 'What holds more: a cup or a 1 l bottle?'], ['die bottel', 'the bottle'], [['die koppie', 'the cup'], ['ewe veel', 'the same'], ['die lepel', 'the spoon']], ['1 liter is baie.', '1 litre is a lot.']),
    A(1, ['Hoeveel liter is ’n bottel koeldrank van 1 l?', 'How many litres is a 1 l bottle of cool drink?'], '1', ['2', '5', '10'], ['Dit sê 1 l.', 'It says 1 l.']),
    A(2, ['Die water staan by 3. Hoeveel liter?', 'The water is at 3. How many litres?'], '3 l', ['2 l', '4 l', '5 l'], ['Lees die streep.', 'Read the mark.']),
    A(2, ['Wat hou meer as 1 liter?', 'What holds more than 1 litre?'], ['’n bad', 'a bath'], [['’n lepel', 'a spoon'], ['’n koppie', 'a cup'], ['’n eierdopbeker', 'an egg cup']], ['’n Bad hou baie water.', 'A bath holds lots of water.'], 'bathtub'),
    A(2, ['2 bottels van 1 l. Hoeveel liter?', '2 bottles of 1 l. How many litres?'], '2 l', ['1 l', '3 l', '12 l'], ['1 + 1 = 2.', '1 + 1 = 2.']),
    A(2, ['Wat hou minder as 1 liter?', 'What holds less than 1 litre?'], ['’n koppie', 'a cup'], [['’n bad', 'a bath'], ['’n emmer', 'a bucket'], ['’n dam', 'a dam']], ['’n Koppie is klein.', 'A cup is small.'], 'teacup-without-handle'),
    A(2, ['Die maatbeker is leeg. Die water is by …', 'The measuring jug is empty. The water is at …'], '0', ['1', '5', '10'], ['Leeg is nul.', 'Empty is zero.']),
    A(3, ['’n Emmer verf is 5 l. Ons gebruik 2 l. Hoeveel bly?', 'A tin of paint is 5 l. We use 2 l. How much is left?'], '3 l', ['7 l', '2 l', '4 l'], ['5 − 2 = 3.', '5 − 2 = 3.']),
    A(3, ['Melk: 2 l en nog 1 l. Altesaam?', 'Milk: 2 l and 1 l more. Altogether?'], '3 l', ['1 l', '2 l', '21 l'], ['2 + 1 = 3.', '2 + 1 = 3.']),
    A(3, ['Hoeveel 1 l-bottels vul ’n 4 l-kan?', 'How many 1 l bottles fill a 4 l can?'], '4', ['1', '3', '5'], ['1 + 1 + 1 + 1 = 4.', '1 + 1 + 1 + 1 = 4.']),
    A(3, ['Die water staan tussen 2 en 3. Ons sê …', 'The water is between 2 and 3. We say …'], ['omtrent 3 l', 'about 3 l'], [['presies 2 l', 'exactly 2 l'], ['presies 5 l', 'exactly 5 l'], ['presies 0 l', 'exactly 0 l']], ['Naaste streep.', 'Nearest mark.']),
    A(3, ['Bottel A: 2 l. Bottel B: 5 l. Watter hou meer?', 'Bottle A: 2 l. Bottle B: 5 l. Which holds more?'], ['B', 'B'], [['A', 'A'], ['ewe veel', 'the same'], ['geen een', 'neither']], ['5 is meer as 2.', '5 is more than 2.']),
    A(4, ['’n Kan hou 5 l. Ek het reeds 3 l. Hoeveel nog?', 'A can holds 5 l. It has 3 l in it. How much more?'], '2 l', ['8 l', '1 l', '3 l'], ['5 − 3 = 2.', '5 − 3 = 2.']),
    A(4, ['Ons drink 2 l per dag. Hoeveel liter in 3 dae?', 'We drink 2 l a day. How many litres in 3 days?'], '6 l', ['5 l', '8 l', '23 l'], ['2 + 2 + 2 = 6.', '2 + 2 + 2 = 6.']),
    A(4, ['Wat is die beste maat vir ’n koppie tee?', 'What is the best unit for a cup of tea?'], ['liter of kleiner', 'a part of a litre'], [['meter', 'metres'], ['kilogram', 'kilograms'], ['uur', 'hours']], ['’n Koppie is minder as ’n liter.', 'A cup is less than a litre.']),
    A(5, ['2 bottels van 2 l en 1 bottel van 1 l. Altesaam?', '2 bottles of 2 l and 1 bottle of 1 l. Altogether?'], '5 l', ['4 l', '6 l', '221 l'], ['2 + 2 + 1 = 5.', '2 + 2 + 1 = 5.']),
    A(1, ['Wat is groter: 3 l of 1 l?', 'Which is bigger: 3 l or 1 l?'], '3 l', ['1 l', ['ewe groot', 'the same'], '0 l'], ['3 is meer as 1.', '3 is more than 1.']),
  ],
);

// ================================================================= days and weeks
const U2: Unit = unit(
  'maths-g2-days-weeks-calendar',
  ['Dae, weke en die kalender', 'Days, weeks and the calendar'],
  ['Hoe lank is ’n week? Wanneer is jou verjaarsdag?', 'How long is a week? When is your birthday?'],
  'calendar',
  [maths(2, 1, 'Measurement: days of the week, months, birthdays and holidays on a calendar'), maths(2, 3, 'Measurement: length of time in days and weeks')],
  [
    pg(['Die kalender', 'The calendar'], ['’n Kalender wys dae, weke en maande. Een ry is een week. ’n Week het 7 dae.', 'A calendar shows days, weeks and months. One row is one week. A week has 7 days.'], undefined, ['Saterdag en Sondag is die naweek.', 'Saturday and Sunday are the weekend.'], D(CAL, [part('h', 200, 45, ['Naam van die maand', 'Name of the month'], ['Bo-aan staan die maand.', 'The month is at the top.']), part('r', 120, 112, ['Een week', 'One week'], ['Een ry: 7 dae.', 'One row: 7 days.']), part('w', 300, 164, ['Naweek', 'Weekend'], ['Saterdag en Sondag.', 'Saturday and Sunday.'])])),
    pg(['Maande', 'Months'], ['Daar is 12 maande: Januarie, Februarie, Maart, April, Mei, Junie, Julie, Augustus, September, Oktober, November, Desember.', 'There are 12 months: January, February, March, April, May, June, July, August, September, October, November, December.'], 'tear-off-calendar'),
    pg(['Hoe lank?', 'How long?'], ['2 weke is 7 + 7 = 14 dae. Tel die rye op die kalender. Tel dae of weke tot ’n gebeurtenis.', '2 weeks is 7 + 7 = 14 days. Count the rows on the calendar. Count days or weeks until an event.'], 'spiral-calendar'),
    pg(['Spesiale dae', 'Special days'], ['Jou verjaarsdag staan op die kalender. Ook Jeugdag op 16 Junie en Kersdag op 25 Desember.', 'Your birthday is on the calendar. So are Youth Day on 16 June and Christmas Day on 25 December.'], 'birthday-cake'),
  ],
  [
    A(1, ['Hoeveel dae het ’n week?', 'How many days has a week?'], '7', ['5', '6', '12'], ['’n Week is 7 dae.', 'A week is 7 days.']),
    A(1, ['Hoeveel maande het ’n jaar?', 'How many months has a year?'], '12', ['7', '10', '30'], ['’n Jaar is 12 maande.', 'A year is 12 months.']),
    A(1, ['Watter dae is die naweek?', 'Which days are the weekend?'], ['Saterdag en Sondag', 'Saturday and Sunday'], [['Maandag en Dinsdag', 'Monday and Tuesday'], ['Woensdag en Donderdag', 'Wednesday and Thursday'], ['Donderdag en Vrydag', 'Thursday and Friday']], ['Die naweek is aan die einde.', 'The weekend is at the end.']),
    A(1, ['Wat is een ry op ’n kalender?', 'What is one row on a calendar?'], ['’n week', 'a week'], [['’n maand', 'a month'], ['’n jaar', 'a year'], ['’n uur', 'an hour']], ['7 dae in ’n ry.', '7 days in a row.']),
    A(2, ['Watter dag kom ná Maandag?', 'Which day comes after Monday?'], ['Dinsdag', 'Tuesday'], [['Sondag', 'Sunday'], ['Woensdag', 'Wednesday'], ['Vrydag', 'Friday']], ['Maandag, Dinsdag.', 'Monday, Tuesday.']),
    A(2, ['Watter maand kom ná Maart?', 'Which month comes after March?'], ['April', 'April'], [['Februarie', 'February'], ['Mei', 'May'], ['Junie', 'June']], ['Maart, April.', 'March, April.']),
    A(2, ['Hoeveel dae is 2 weke?', 'How many days is 2 weeks?'], '14', ['9', '12', '20'], ['7 + 7 = 14.', '7 + 7 = 14.']),
    A(2, ['Watter maand is Jeugdag in (16 Junie)?', 'Which month is Youth Day in (16 June)?'], ['Junie', 'June'], [['Julie', 'July'], ['Mei', 'May'], ['Maart', 'March']], ['16 Junie.', '16 June.']),
    A(2, ['Watter dag kom voor Saterdag?', 'Which day comes before Saturday?'], ['Vrydag', 'Friday'], [['Donderdag', 'Thursday'], ['Sondag', 'Sunday'], ['Maandag', 'Monday']], ['Vrydag, Saterdag.', 'Friday, Saturday.']),
    A(3, ['Vandag is Maandag. Oor 4 dae is dit …', 'Today is Monday. In 4 days it is …'], ['Vrydag', 'Friday'], [['Woensdag', 'Wednesday'], ['Donderdag', 'Thursday'], ['Dinsdag', 'Tuesday']], ['Dinsdag, Woensdag, Donderdag, Vrydag.', 'Tuesday, Wednesday, Thursday, Friday.']),
    A(3, ['3 weke is hoeveel dae?', '3 weeks is how many days?'], '21', ['10', '14', '37'], ['7 + 7 + 7 = 21.', '7 + 7 + 7 = 21.']),
    A(3, ['Jy het jou verjaarsdag oor 2 weke. Dit is oor …', 'Your birthday is in 2 weeks. That is in …'], ['14 dae', '14 days'], [['7 dae', '7 days'], ['12 dae', '12 days'], ['2 dae', '2 days']], ['2 × 7 = 14.', '2 × 7 = 14.']),
    A(3, ['Watter maand is die laaste van die jaar?', 'Which month is the last of the year?'], ['Desember', 'December'], [['November', 'November'], ['Januarie', 'January'], ['Oktober', 'October']], ['Desember is die 12de.', 'December is the 12th.']),
    A(3, ['Hoeveel dae het die naweek?', 'How many days has the weekend?'], '2', ['1', '3', '7'], ['Saterdag en Sondag.', 'Saturday and Sunday.']),
    A(4, ['Skool begin Maandag. Dit is nou Woensdag. Hoeveel dae nog?', 'School starts on Monday. It is Wednesday now. How many days more?'], '5', ['2', '4', '7'], ['Donderdag, Vrydag, Saterdag, Sondag, Maandag.', 'Thursday, Friday, Saturday, Sunday, Monday.']),
    A(4, ['Kersdag is 25 Desember. In watter maand?', 'Christmas Day is on 25 December. In which month?'], ['Desember', 'December'], [['Januarie', 'January'], ['November', 'November'], ['Oktober', 'October']], ['Die maand is Desember.', 'The month is December.']),
    A(4, ['Ek gaan 3 weke weg en nog 4 dae. Hoeveel dae?', 'I go away for 3 weeks and 4 more days. How many days?'], '25', ['7', '24', '34'], ['21 + 4 = 25.', '21 + 4 = 25.']),
    A(5, ['Dit is Vrydag. Ek wag 10 dae. Watter dag?', 'It is Friday. I wait 10 days. Which day is it then?'], ['Maandag', 'Monday'], [['Dinsdag', 'Tuesday'], ['Sondag', 'Sunday'], ['Vrydag', 'Friday']], ['7 dae is weer Vrydag. 3 meer: Maandag.', '7 days is Friday again. 3 more: Monday.']),
    A(2, ['Waar kyk ons om te sien wanneer ’n verjaarsdag is?', 'Where do we look to see when a birthday is?'], ['op die kalender', 'on the calendar'], [['op die horlosie', 'on the clock'], ['op die skaal', 'on the scale'], ['op die badkamermuur', 'on the bathroom wall']], ['Die kalender wys datums.', 'The calendar shows dates.']),
  ],
);

// ================================================================= growing patterns
const U3: Unit = unit(
  'maths-g2-growing-patterns',
  ['Groeipatrone', 'Growing patterns'],
  ['Die volgende een is groter', 'The next one is bigger'],
  'seedling',
  [maths(2, 3, 'Patterns, functions and algebra: growing patterns'), maths(2, 4, 'Patterns, functions and algebra: patterns around us')],
  [
    pg(['’n Patroon wat groei', 'A pattern that grows'], ['Figuur 1 het 3 kolle. Figuur 2 het 5. Figuur 3 het 7. Elke keer 2 meer. Die patroon groei.', 'Figure 1 has 3 dots. Figure 2 has 5. Figure 3 has 7. Each time 2 more. The pattern grows.'], undefined, undefined, D(GROW, [part('a', 50, 250, ['Figuur 1: 3', 'Figure 1: 3'], ['3 kolle.', '3 dots.']), part('b', 175, 250, ['Figuur 2: 5', 'Figure 2: 5'], ['5 kolle.', '5 dots.']), part('c', 300, 250, ['Figuur 3: 7', 'Figure 3: 7'], ['7 kolle.', '7 dots.'])])),
    pg(['Die reël', 'The rule'], ['Wat gebeur elke keer? 3, 5, 7, 9: plus 2. 4, 7, 10: plus 3. Sê die reël in woorde.', 'What happens each time? 3, 5, 7, 9: add 2. 4, 7, 10: add 3. Say the rule in words.'], 'speaking-head'),
    pg(['Die volgende figuur', 'The next figure'], ['Figuur 4 het 9 kolle. Figuur 5 het 11. Gebruik die reël om die volgende een te vind.', 'Figure 4 has 9 dots. Figure 5 has 11. Use the rule to find the next one.'], 'chart-increasing'),
  ],
  [
    A(1, '3, 5, 7, __', '9', ['8', '10', '11'], ['Plus 2.', 'Add 2.']),
    A(1, '2, 4, 6, __', '8', ['7', '9', '10'], ['Plus 2.', 'Add 2.']),
    A(1, ['Wat doen ’n groeipatroon?', 'What does a growing pattern do?'], ['dit word groter', 'it gets bigger'], [['dit bly dieselfde', 'it stays the same'], ['dit verdwyn', 'it vanishes'], ['dit raak nat', 'it gets wet']], ['Elke figuur is groter.', 'Each figure is bigger.']),
    A(1, ['Figuur 1: 3 kolle. Figuur 2: 5 kolle. Wat is die reël?', 'Figure 1: 3 dots. Figure 2: 5 dots. What is the rule?'], ['plus 2', 'add 2'], [['plus 3', 'add 3'], ['plus 1', 'add 1'], ['plus 5', 'add 5']], ['5 − 3 = 2.', '5 − 3 = 2.']),
    A(2, '4, 7, 10, __', '13', ['11', '14', '12'], ['Plus 3.', 'Add 3.']),
    A(2, '1, 3, 5, __', '7', ['6', '8', '9'], ['Plus 2.', 'Add 2.']),
    A(2, ['Figuur 3 het 7 kolle. Figuur 4 het …', 'Figure 3 has 7 dots. Figure 4 has …'], '9', ['8', '10', '14'], ['7 + 2 = 9.', '7 + 2 = 9.']),
    A(2, '10, 20, 30, __', '40', ['35', '50', '31'], ['Plus 10.', 'Add 10.']),
    A(2, ['Wat is die reël: 5, 10, 15, 20?', 'What is the rule: 5, 10, 15, 20?'], ['plus 5', 'add 5'], [['plus 2', 'add 2'], ['plus 10', 'add 10'], ['plus 1', 'add 1']], ['Elke keer 5 meer.', 'Each time 5 more.']),
    A(3, '2, 5, 8, 11, __', '14', ['12', '13', '15'], ['Plus 3.', 'Add 3.']),
    A(3, ['Figuur 5 het 11 kolle. Figuur 6 het …', 'Figure 5 has 11 dots. Figure 6 has …'], '13', ['12', '14', '15'], ['11 + 2 = 13.', '11 + 2 = 13.']),
    A(3, ['Die reël is plus 4. Begin by 1: 1, 5, 9, __', 'The rule is add 4. Start at 1: 1, 5, 9, __'], '13', ['10', '12', '14'], ['9 + 4 = 13.', '9 + 4 = 13.']),
    A(3, ['Wat ontbreek: 6, 8, __, 12?', 'What is missing: 6, 8, __, 12?'], '10', ['9', '11', '14'], ['Plus 2.', 'Add 2.']),
    A(3, ['Mat A: 1 rooi blok, mat B: 2 rooi, mat C: 3 rooi. Mat D het …', 'Mat A: 1 red block, mat B: 2 red, mat C: 3 red. Mat D has …'], '4', ['3', '5', '6'], ['Plus 1.', 'Add 1.']),
    A(4, ['Figuur 1 het 3 kolle en groei met 2. Hoeveel kolle in figuur 5?', 'Figure 1 has 3 dots and grows by 2. How many dots in figure 5?'], '11', ['9', '10', '13'], ['3, 5, 7, 9, 11.', '3, 5, 7, 9, 11.']),
    A(4, ['20, 17, 14, __', '20, 17, 14, __'], '11', ['10', '12', '13'], ['Minus 3.', 'Take away 3.']),
    A(4, ['Hoeveel kolle is figuur 2 en figuur 3 saam? (5 en 7)', 'How many dots are figure 2 and figure 3 together? (5 and 7)'], '12', ['10', '11', '13'], ['5 + 7 = 12.', '5 + 7 = 12.']),
    A(5, ['Reël: plus 3. Begin by 2. Wat is die vyfde getal?', 'Rule: add 3. Start at 2. What is the fifth number?'], '14', ['11', '13', '17'], ['2, 5, 8, 11, 14.', '2, 5, 8, 11, 14.']),
    A(4, ['Figuur 1 het 2 blokkies, 2 het 4, 3 het 6. Figuur 6 het …', 'Figure 1 has 2 blocks, 2 has 4, 3 has 6. Figure 6 has …'], '12', ['10', '14', '8'], ['2, 4, 6, 8, 10, 12.', '2, 4, 6, 8, 10, 12.']),
  ],
);

// ================================================================= tally and picture graphs
const U4: Unit = unit(
  'maths-g2-tally-pictograms',
  ['Tel-streepies en prentegrafiek', 'Tally marks and picture graphs'],
  ['Versamel, tel en wys die antwoord', 'Collect, count and show the answer'],
  'bar-chart',
  [maths(2, 2, 'Data handling: collect and organise data in a tally table'), maths(2, 4, 'Data handling: pictograms with one-to-one correspondence, answer questions')],
  [
    pg(['Versamel en tel', 'Collect and count'], ['Vra die klas: Watter is jou gunsteling-vrug? Maak vir elke antwoord ’n streepie.', 'Ask the class: What is your favourite fruit? Make one stroke for every answer.'], 'clipboard'),
    pg(['Telstrepies', 'Tally marks'], ['4 strepies en ’n dwarsstreep is 5. Twee groepe en 3 strepies is 5 + 5 + 3 = 13.', '4 strokes and one across is 5. Two groups and 3 strokes is 5 + 5 + 3 = 13.'], undefined, undefined, D(TALLY, [part('g', 100, 90, ['Groepe van 5', 'Groups of 5'], ['Een dwarsstreep maak 5.', 'One stroke across makes 5.']), part('r', 190, 90, ['Los strepies', 'Loose strokes'], ['3 los strepies.', '3 loose strokes.']), part('s', 80, 210, ['7 strepies', '7 strokes'], ['5 + 2 = 7.', '5 + 2 = 7.'])])),
    pg(['Prentegrafiek', 'Picture graph'], ['Een prentjie is een kind. Teken die prentjies in rye. Die langste ry is die gewildste.', 'One picture is one child. Draw the pictures in rows. The longest row is the most popular.'], 'bar-chart'),
    pg(['Vrae oor die grafiek', 'Questions about the graph'], ['Hoeveel altesaam? Tel alles. Hoeveel meer? Trek af. Wat is die minste? Die kortste ry.', 'How many altogether? Add all. How many more? Take away. Which is fewest? The shortest row.'], 'thinking-face'),
  ],
  [
    A(1, ['4 strepies en ’n dwarsstreep is …', '4 strokes and one across is …'], '5', ['4', '6', '9'], ['Die groep is 5.', 'The group is 5.']),
    A(1, ['Hoeveel is 3 los telstrepies?', 'How many are 3 loose tally strokes?'], '3', ['2', '4', '8'], ['Een streep is een.', 'One stroke is one.']),
    A(1, ['Wat is een prentjie in ’n prentegrafiek?', 'What is one picture in a picture graph?'], ['een kind', 'one child'], [['twee kinders', 'two children'], ['tien kinders', 'ten children'], ['die klas', 'the whole class']], ['Een prentjie is een.', 'One picture is one.']),
    A(1, ['Die langste ry wys die …', 'The longest row shows the …'], ['meeste', 'most'], [['minste', 'fewest'], ['helfte', 'half'], ['niks', 'nothing']], ['Lank is baie.', 'Long is many.']),
    A(2, ['Een groep van 5 en 2 strepies. Hoeveel?', 'One group of 5 and 2 strokes. How many?'], '7', ['5', '6', '10'], ['5 + 2 = 7.', '5 + 2 = 7.']),
    A(2, ['Twee groepe van 5. Hoeveel?', 'Two groups of 5. How many?'], '10', ['5', '7', '12'], ['5 + 5 = 10.', '5 + 5 = 10.']),
    A(2, ['Appels 6, piesangs 4, pere 2. Wat is die meeste?', 'Apples 6, bananas 4, pears 2. Which is the most?'], ['appels', 'apples'], [['piesangs', 'bananas'], ['pere', 'pears'], ['ewe veel', 'all the same']], ['6 is die grootste.', '6 is the biggest.'], 'red-apple'),
    A(2, ['Appels 6, piesangs 4, pere 2. Wat is die minste?', 'Apples 6, bananas 4, pears 2. Which is the fewest?'], ['pere', 'pears'], [['appels', 'apples'], ['piesangs', 'bananas'], ['ewe veel', 'all the same']], ['2 is die kleinste.', '2 is the smallest.'], 'pear'),
    A(2, ['Wat doen ons met die telstrepies?', 'What do we do with the tally marks?'], ['ons tel hulle', 'we count them'], [['ons eet hulle', 'we eat them'], ['ons sing hulle', 'we sing them'], ['ons gooi hulle weg', 'we throw them away']], ['Telstrepies word getel.', 'Tally marks are counted.']),
    A(3, ['Appels 6, piesangs 4, pere 2. Hoeveel vrugte altesaam?', 'Apples 6, bananas 4, pears 2. How many fruits altogether?'], '12', ['10', '11', '13'], ['6 + 4 + 2 = 12.', '6 + 4 + 2 = 12.']),
    A(3, ['Appels 6, piesangs 4. Hoeveel meer appels?', 'Apples 6, bananas 4. How many more apples?'], '2', ['10', '1', '3'], ['6 − 4 = 2.', '6 − 4 = 2.']),
    A(3, ['Tel: 2 groepe van 5 en 3 los strepies', 'Tally: 2 groups of 5 and 3 loose strokes'], '13', ['10', '12', '15'], ['5 + 5 + 3 = 13.', '5 + 5 + 3 = 13.']),
    A(3, ['Kinders wat hond kies: 8. Kat: 5. Hoeveel meer hond?', 'Children who choose dog: 8. Cat: 5. How many more dog?'], '3', ['13', '2', '4'], ['8 − 5 = 3.', '8 − 5 = 3.'], 'dog'),
    A(3, ['Hoe teken ons 6 kinders in ’n prentegrafiek?', 'How do we draw 6 children in a picture graph?'], ['6 prentjies', '6 pictures'], [['1 prentjie', '1 picture'], ['3 prentjies', '3 pictures'], ['12 prentjies', '12 pictures']], ['Een prentjie vir een.', 'One picture for each.']),
    A(4, ['Ry A: 7 prentjies. Ry B: 3. Ry C: 5. Hoeveel altesaam?', 'Row A: 7 pictures. Row B: 3. Row C: 5. How many altogether?'], '15', ['13', '14', '16'], ['7 + 3 + 5 = 15.', '7 + 3 + 5 = 15.']),
    A(4, ['Ons vra 20 kinders. 12 kies pap. Hoeveel kies iets anders?', 'We ask 20 children. 12 choose pap. How many choose something else?'], '8', ['32', '7', '9'], ['20 − 12 = 8.', '20 − 12 = 8.']),
    A(4, ['Ry A: 9, ry B: 4. Hoeveel meer in ry A?', 'Row A: 9, row B: 4. How many more in row A?'], '5', ['13', '4', '6'], ['9 − 4 = 5.', '9 − 4 = 5.']),
    A(5, ['Ons het 14 kinders gevra. Hond 6, kat 5, vis die res. Hoeveel kies vis?', 'We asked 14 children. Dog 6, cat 5, fish the rest. How many choose fish?'], '3', ['2', '4', '11'], ['6 + 5 = 11, 14 − 11 = 3.', '6 + 5 = 11, 14 − 11 = 3.'], 'fish'),
  ],
);

// ================================================================= Grade 3: number words and ordinals
const U5: Unit = unit(
  'maths-g3-number-words-ordinals',
  ['Getalname en ordinale getalle', 'Number words and ordinal numbers'],
  ['Honderde in woorde en 1ste tot 31ste', 'Hundreds in words and 1st to 31st'],
  'input-numbers',
  [maths(3, 1, 'Numbers, operations and relationships: number names'), maths(3, 3, 'Numbers, operations and relationships: ordinal numbers (1st, 2nd … 31st)'), maths(3, 4, 'Numbers, operations and relationships: read and write numbers to 1 000')],
  [
    pg(['Honderde in woorde', 'Hundreds in words'], ['100 is honderd. 200 is tweehonderd. 300 driehonderd. 500 vyfhonderd. 1 000 is duisend.', '100 is one hundred. 200 is two hundred. 300 three hundred. 500 five hundred. 1 000 is one thousand.'], 'input-numbers'),
    pg(['Honderd en nog iets', 'A hundred and a bit'], ['125 is honderd-vyf-en-twintig. 170 is honderd-en-sewentig. Sê die honderde, dan die res.', '125 is one hundred and twenty-five. 170 is one hundred and seventy. Say the hundreds, then the rest.'], 'speech-balloon'),
    pg(['Eerste, tweede, derde', 'First, second, third'], ['Ons skryf 1ste, 2de, 3de, 4de, 8ste, 20ste, 23ste en 31ste. Dit wys die plek in ’n ry of die dag van die maand.', 'We write 1st, 2nd, 3rd, 4th, 8th, 20th, 23rd and 31st. They show the place in a line or the day of the month.'], 'calendar'),
    pg(['Plek en datum', 'Place and date'], ['Die 5de kind in die ry. Die 25ste Desember is Kersdag. Die 31ste is die laaste dag van ’n lang maand.', 'The 5th child in the line. The 25th of December is Christmas Day. The 31st is the last day of a long month.'], 'birthday-cake'),
  ],
  [
    A(1, ['Watter getal is “honderd”?', 'Which number is “one hundred”?'], '100', ['10', '1', '1 000'], ['100 is honderd.', '100 is one hundred.']),
    A(1, ['Watter getal is “duisend”?', 'Which number is “one thousand”?'], '1 000', ['100', '10 000', '10'], ['1 000 is duisend.', '1 000 is one thousand.']),
    A(1, ['Hoe skryf ons “eerste” in syfers?', 'How do we write “first” with numbers?'], ['1ste', '1st'], [['2de', '2nd'], ['1de', '1th'], ['3de', '3rd']], ['Eerste is 1ste.', 'First is 1st.']),
    A(1, ['Hoe skryf ons “derde” in syfers?', 'How do we write “third” with numbers?'], ['3de', '3rd'], [['3ste', '3th'], ['1ste', '1st'], ['2de', '2nd']], ['Derde is 3de.', 'Third is 3rd.']),
    A(2, ['Watter getal is “tweehonderd”?', 'Which number is “two hundred”?'], '200', ['20', '2 000', '102'], ['2 × 100.', '2 × 100.']),
    A(2, ['Watter getal is “vyfhonderd”?', 'Which number is “five hundred”?'], '500', ['50', '5 000', '105'], ['5 × 100.', '5 × 100.']),
    A(2, ['Watter getal is “honderd-en-sewentig”?', 'Which number is “one hundred and seventy”?'], '170', ['107', '70', '17'], ['100 en 70.', '100 and 70.']),
    A(2, ['Watter een is “vierde”?', 'Which one is “fourth”?'], ['4de', '4th'], [['4ste', '4nd'], ['3de', '3rd'], ['5de', '5th']], ['Vierde is 4de.', 'Fourth is 4th.']),
    A(2, ['Watter een is “eerste”?', 'Which one is “first”?'], ['1ste', '1st'], [['2de', '2nd'], ['11de', '11th'], ['10de', '10th']], ['Eerste is 1ste.', 'First is 1st.']),
    A(3, ['Watter getal is “honderd-vyf-en-twintig”?', 'Which number is “one hundred and twenty-five”?'], '125', ['152', '25', '1 025'], ['100, 20, 5.', '100, 20, 5.']),
    A(3, ['Wat is 340 in woorde?', 'What is 340 in words?'], ['driehonderd-en-veertig', 'three hundred and forty'], [['driehonderd-en-vier', 'three hundred and four'], ['veertig-honderd', 'forty hundred'], ['honderd-en-veertig', 'one hundred and forty']], ['3 honderde en 40.', '3 hundreds and 40.']),
    A(3, ['Wat is 306 in woorde?', 'What is 306 in words?'], ['driehonderd-en-ses', 'three hundred and six'], [['driehonderd-en-sestig', 'three hundred and sixty'], ['sesduisend', 'six thousand'], ['honderd-en-ses', 'one hundred and six']], ['3 honderde en 6.', '3 hundreds and 6.']),
    A(3, ['Die “drie-en-twintigste” van die maand. Watter getal?', 'The “twenty-third” of the month. Which number?'], '23', ['32', '13', '203'], ['Drie-en-twintig.', 'Twenty-three.']),
    A(3, ['Watter een is “tagtigste”?', 'Which one is “eightieth”?'], ['80ste', '80th'], [['8ste', '8th'], ['18de', '18th'], ['88ste', '88th']], ['Tagtig is 80.', 'Eighty is 80.']),
    A(4, ['Die 5de kind in die ry. Hoeveel kinders staan voor hom?', 'The 5th child in the line. How many children stand in front of him?'], '4', ['5', '6', '3'], ['5 − 1 = 4.', '5 − 1 = 4.']),
    A(4, ['Watter dag is die 31ste van Desember in die week as 25 Desember ’n Maandag is?', 'If 25 December is a Monday, what day is 31 December?'], ['Sondag', 'Sunday'], [['Maandag', 'Monday'], ['Saterdag', 'Saturday'], ['Woensdag', 'Wednesday']], ['25 + 6 = 31 en 6 dae ná Maandag is Sondag.', '25 + 6 = 31 and 6 days after Monday is Sunday.']),
    A(4, ['Watter getal is groter: “driehonderd” of “honderd-en-nege-en-negentig”?', 'Which is bigger: “three hundred” or “one hundred and ninety-nine”?'], ['driehonderd', 'three hundred'], [['honderd-en-nege-en-negentig', 'one hundred and ninety-nine'], ['ewe groot', 'the same'], ['weet nie', 'cannot tell']], ['300 is meer as 199.', '300 is more than 199.']),
    A(5, ['Wat kom ná 599 in woorde?', 'What comes after 599, in words?'], ['seshonderd', 'six hundred'], [['vyfhonderd', 'five hundred'], ['honderd-en-ses', 'one hundred and six'], ['duisend', 'one thousand']], ['599 + 1 = 600.', '599 + 1 = 600.']),
    A(2, ['Watter een is “tweede”?', 'Which one is “second”?'], ['2de', '2nd'], [['2ste', '2th'], ['3de', '3rd'], ['12de', '12th']], ['Tweede is 2de.', 'Second is 2nd.']),
  ],
);
void YEL;
void PINK;
void GRN;

export const UNITS_MATHS53: Unit[] = [U1, U2, U3, U4, U5];
