// Deep course "maths", coverage gap units, part 3 (Grade 2): skip counting, story sums, sharing and fractions,
// the metre, kilograms and the scale.
import { A, D, BLUE, GRN, ORG, PINK, YEL, circ, dial, fractionBar, line, maths, part, pg, rect, ruler, unit } from './fp50kit';
import type { Unit } from './kit';

const HALVES = fractionBar(2, 1, 40, 90, 320, 100) + fractionBar(4, 1, 40, 200, 320, 60, BLUE);
const COLLECT = (() => {
  let s = '';
  for (let i = 0; i < 12; i++) s += circ(55 + (i % 6) * 58, 95 + Math.floor(i / 6) * 70, 22, i < 3 ? ORG : '#fffdf2');
  return s;
})();
const D25 = dial(25, 50, 1);
const SCALE_PARTS = [part('n', D25.at(25, 112)[0], D25.at(25, 112)[1], ['Naald', 'Needle'], ['Dit wys op 25.', 'It points at 25.']), part('z', D25.at(0, 100)[0], D25.at(0, 100)[1], ['Nul', 'Zero'], ['Die skaal begin by 0.', 'The scale starts at 0.']), part('m', D25.at(50, 100)[0], D25.at(50, 100)[1], ['Vyftig', 'Fifty'], ['Die hoogste merk.', 'The highest mark.'])];
const RULER_M = ruler(10, 10);

// ================================================================= skip counting
const U1: Unit = unit(
  'maths-g2-skip-counting',
  ['Tel in sprong-stappe', 'Count in jumps'],
  ['Tel in 2’s, 3’s, 4’s, 5’s en 10’s', 'Count in 2s, 3s, 4s, 5s and 10s'],
  'footprints',
  [maths(2, 1, 'Numbers, operations and relationships: count on and back in 1s, 10s, 5s, 2s'), maths(2, 2, 'Numbers, operations and relationships: count on and back in 3s and 4s'), maths(2, 3, 'Patterns, functions and algebra: number patterns to 150')],
  [
    pg(['Tel in 2’s, 5’s en 10’s', 'Count in 2s, 5s and 10s'], ['2, 4, 6, 8, 10: skoene kom in pare. 5, 10, 15, 20: vingers. 10, 20, 30: tiene.', '2, 4, 6, 8, 10: shoes come in pairs. 5, 10, 15, 20: fingers. 10, 20, 30: tens.'], 'mans-shoe'),
    pg(['Tel in 3’s en 4’s', 'Count in 3s and 4s'], ['3, 6, 9, 12, 15: ’n driewiel het 3 wiele. 4, 8, 12, 16, 20: ’n kar het 4 wiele.', '3, 6, 9, 12, 15: a tricycle has 3 wheels. 4, 8, 12, 16, 20: a car has 4 wheels.'], 'automobile'),
    pg(['Tel terug', 'Count back'], ['20, 18, 16, 14: elke keer 2 minder. 50, 45, 40: elke keer 5 minder.', '20, 18, 16, 14: each time 2 less. 50, 45, 40: each time 5 less.'], 'right-arrow-curving-left'),
    pg(['Vind die reël', 'Find the rule'], ['6, 9, 12, 15: die reël is plus 3. 100, 90, 80: die reël is minus 10. Gaan voort tot 200.', '6, 9, 12, 15: the rule is add 3. 100, 90, 80: the rule is take away 10. Go on up to 200.'], 'bar-chart', ['Elke reël maak ’n patroon.', 'Every rule makes a pattern.']),
  ],
  [
    A(1, '2, 4, 6, __', '8', ['7', '9', '10'], ['Plus 2.', 'Add 2.']),
    A(1, '5, 10, 15, __', '20', ['16', '25', '18'], ['Plus 5.', 'Add 5.']),
    A(1, '10, 20, 30, __', '40', ['31', '50', '35'], ['Plus 10.', 'Add 10.']),
    A(1, '3, 6, 9, __', '12', ['10', '15', '11'], ['Plus 3.', 'Add 3.']),
    A(2, '4, 8, 12, __', '16', ['14', '13', '20'], ['Plus 4.', 'Add 4.']),
    A(2, '12, 14, 16, __', '18', ['17', '20', '19'], ['Plus 2.', 'Add 2.']),
    A(2, '35, 40, 45, __', '50', ['46', '55', '48'], ['Plus 5.', 'Add 5.']),
    A(2, ['Hoeveel wiele het 4 karre? Tel in 4’s.', 'How many wheels have 4 cars? Count in 4s.'], '16', ['8', '12', '20'], ['4, 8, 12, 16.', '4, 8, 12, 16.'], 'automobile'),
    A(2, ['20, 18, 16, __', '20, 18, 16, __'], '14', ['12', '15', '13'], ['Min 2.', 'Take away 2.']),
    A(3, '6, 9, 12, __, 18', '15', ['13', '14', '16'], ['Plus 3.', 'Add 3.']),
    A(3, '50, 60, 70, __, 90', '80', ['75', '85', '100'], ['Plus 10.', 'Add 10.']),
    A(3, ['Hoeveel skoene is 7 pare? Tel in 2’s.', 'How many shoes are 7 pairs? Count in 2s.'], '14', ['9', '12', '16'], ['2, 4, 6, 8, 10, 12, 14.', '2, 4, 6, 8, 10, 12, 14.'], 'mans-shoe'),
    A(3, ['Hoeveel vingers het 6 hande? Tel in 5’s.', 'How many fingers have 6 hands? Count in 5s.'], '30', ['25', '35', '60'], ['5, 10, 15, 20, 25, 30.', '5, 10, 15, 20, 25, 30.'], 'raised-hand'),
    A(3, ['40, 35, 30, __', '40, 35, 30, __'], '25', ['20', '26', '29'], ['Min 5.', 'Take away 5.']),
    A(4, ['Wat is die reël: 7, 10, 13, 16?', 'What is the rule: 7, 10, 13, 16?'], ['plus 3', 'add 3'], [['plus 2', 'add 2'], ['plus 4', 'add 4'], ['plus 7', 'add 7']], ['10 − 7 = 3.', '10 − 7 = 3.']),
    A(4, ['Tel in 3’s: 15, 18, 21, __', 'Count in 3s: 15, 18, 21, __'], '24', ['22', '25', '27'], ['21 + 3 = 24.', '21 + 3 = 24.']),
    A(4, ['Wat ontbreek: 100, 110, __, 130?', 'What is missing: 100, 110, __, 130?'], '120', ['115', '125', '200'], ['Plus 10.', 'Add 10.']),
    A(5, ['Begin by 2. Tel in 4’s: 2, 6, 10, __', 'Start at 2. Count in 4s: 2, 6, 10, __'], '14', ['12', '15', '16'], ['10 + 4 = 14.', '10 + 4 = 14.']),
    A(2, ['Tel in 10’s: 10, 20, 30, 40, __', 'Count in 10s: 10, 20, 30, 40, __'], '50', ['45', '60', '41'], ['Plus 10.', 'Add 10.']),
  ],
);

// ================================================================= story sums grade 2
const U2: Unit = unit(
  'maths-g2-story-sums',
  ['Storiesomme', 'Story sums'],
  ['Groepe, rye, tabelle en meer', 'Groups, rows, tables and more'],
  'thinking-face',
  [maths(2, 1, 'Numbers, operations and relationships: solve word problems (grouping, sharing)'), maths(2, 3, 'Numbers, operations and relationships: repeated addition and arrays'), maths(2, 4, 'Numbers, operations and relationships: rate and table problems')],
  [
    pg(['Gelyke groepe', 'Equal groups'], ['5 sakke met 4 lemoene elk. 4 + 4 + 4 + 4 + 4 = 20. Herhaalde optel.', '5 bags with 4 lemons each. 4 + 4 + 4 + 4 + 4 = 20. Repeated adding.'], 'lemon'),
    pg(['Rye', 'Rows'], ['7 rye plante. 8 in elke ry. Dit is 8 + 8 + 8 + 8 + 8 + 8 + 8 = 56. Of tel in 8’s.', '7 rows of plants. 8 in each row. That is 8 + 8 + 8 + 8 + 8 + 8 + 8 = 56. Or count in 8s.'], 'seedling'),
    pg(['Deel en groepeer', 'Share and group'], ['12 lekkers vir 4 kinders: elkeen kry 3. 12 lekkers in sakkies van 3: 4 sakkies.', '12 sweets for 4 children: each gets 3. 12 sweets in bags of 3: 4 bags.'], 'candy'),
    pg(['Pryse en tabelle', 'Prices and tables'], ['Een worsrol kos R4. 3 worsrolle kos R12. 1 uur kos R5. 4 uur kos R20.', 'One sausage roll costs R4. 3 sausage rolls cost R12. 1 hour costs R5. 4 hours cost R20.'], 'hot-dog'),
  ],
  [
    A(1, ['3 sakke met 2 appels elk. Hoeveel appels?', '3 bags with 2 apples each. How many apples?'], '6', ['5', '8', '9'], ['2 + 2 + 2 = 6.', '2 + 2 + 2 = 6.'], 'red-apple'),
    A(1, ['12 lekkers vir 4 kinders. Hoeveel elk?', '12 sweets for 4 children. How many each?'], '3', ['8', '4', '16'], ['12 ÷ 4 = 3.', '12 ÷ 4 = 3.'], 'candy'),
    A(1, ['Een worsrol kos R4. Hoeveel kos 2?', 'One sausage roll costs R4. How much do 2 cost?'], 'R8', ['R6', 'R2', 'R10'], ['R4 + R4 = R8.', 'R4 + R4 = R8.'], 'hot-dog'),
    A(1, ['2 rye van 5 saailinge. Hoeveel altesaam?', '2 rows of 5 seedlings. How many altogether?'], '10', ['7', '8', '12'], ['5 + 5 = 10.', '5 + 5 = 10.'], 'seedling'),
    A(2, ['4 borde met 5 koekies elk. Hoeveel koekies?', '4 plates with 5 biscuits each. How many biscuits?'], '20', ['9', '15', '25'], ['5 + 5 + 5 + 5 = 20.', '5 + 5 + 5 + 5 = 20.'], 'cookie'),
    A(2, ['10 kinders. 2 per tent. Hoeveel tente?', '10 children. 2 to a tent. How many tents?'], '5', ['8', '12', '20'], ['10 ÷ 2 = 5.', '10 ÷ 2 = 5.'], 'tent'),
    A(2, ['15 eiers in houers van 5. Hoeveel houers?', '15 eggs in boxes of 5. How many boxes?'], '3', ['10', '5', '20'], ['15 ÷ 5 = 3.', '15 ÷ 5 = 3.'], 'egg'),
    A(2, ['3 worsrolle teen R4 elk. Hoeveel altesaam?', '3 sausage rolls at R4 each. How much altogether?'], 'R12', ['R7', 'R9', 'R16'], ['4 + 4 + 4 = 12.', '4 + 4 + 4 = 12.'], 'hot-dog'),
    A(2, ['6 blokke per dag. Hoeveel blokke in 3 dae?', '6 blocks a day. How many blocks in 3 days?'], '18', ['9', '12', '24'], ['6 + 6 + 6 = 18.', '6 + 6 + 6 = 18.']),
    A(3, ['7 rye van 8 plante. Hoeveel plante?', '7 rows of 8 plants. How many plants?'], '56', ['15', '48', '64'], ['8 + 8 + 8 + 8 + 8 + 8 + 8 = 56.', '8 + 8 + 8 + 8 + 8 + 8 + 8 = 56.'], 'seedling'),
    A(3, ['Parkering: R5 per uur. 4 uur?', 'Parking: R5 an hour. How much for 4 hours?'], 'R20', ['R9', 'R15', 'R25'], ['5 + 5 + 5 + 5 = 20.', '5 + 5 + 5 + 5 = 20.']),
    A(3, ['20 fietse. Elke fiets het 2 wiele. Hoeveel wiele?', '20 bicycles. Each has 2 wheels. How many wheels?'], '40', ['22', '30', '10'], ['20 + 20 = 40.', '20 + 20 = 40.'], 'bicycle'),
    A(3, ['14 kinders. ’n Kar vat 4. Hoeveel karre vol?', '14 children. A car takes 4. How many full cars?'], '3', ['4', '10', '2'], ['4 + 4 + 4 = 12, 2 bly oor.', '4 + 4 + 4 = 12, 2 are left.'], 'automobile'),
    A(3, ['Ek het 45. Ek gee 18 weg. Hoeveel bly?', 'I have 45. I give away 18. How many are left?'], '27', ['63', '37', '17'], ['45 − 18 = 27.', '45 − 18 = 27.']),
    A(4, ['11 kinders en karre van 4. Hoeveel karre moet ons hê?', '11 children and cars of 4. How many cars do we need?'], '3', ['2', '4', '7'], ['2 karre vat 8. 3 karre vat 12.', '2 cars take 8. 3 cars take 12.']),
    A(4, ['Parkering: R20 + R5 per uur. 2 uur?', 'Parking: R20 + R5 for each hour. How much for 2 hours?'], 'R30', ['R25', 'R10', 'R35'], ['R20 + R5 + R5 = R30.', 'R20 + R5 + R5 = R30.']),
    A(4, ['Ek deel 12 sjokolades eerlik. Elk kry 4. Hoeveel kinders?', 'I share 12 chocolates fairly. Each gets 4. How many children?'], '3', ['4', '8', '16'], ['12 ÷ 4 = 3.', '12 ÷ 4 = 3.'], 'chocolate-bar'),
    A(5, ['Jy koop 2 worsrolle van R4 en ’n koeldrank van R5. Hoeveel altesaam?', 'You buy 2 sausage rolls at R4 and a cool drink at R5. How much altogether?'], 'R13', ['R9', 'R12', 'R14'], ['4 + 4 + 5 = 13.', '4 + 4 + 5 = 13.'], 'cup-with-straw'),
    A(1, ['5 sakke met 1 pruim elk. Hoeveel pruime?', '5 bags with 1 plum each. How many plums?'], '5', ['4', '6', '1'], ['1 + 1 + 1 + 1 + 1 = 5.', '1 + 1 + 1 + 1 + 1 = 5.']),
  ],
);

// ================================================================= sharing leads to fractions
const U3: Unit = unit(
  'maths-g2-fractions-sharing',
  ['Deel en breuke', 'Sharing and fractions'],
  ['Hoe deel ons ’n pizza?', 'How do we share a pizza?'],
  'pizza',
  [maths(2, 2, 'Numbers, operations and relationships: fractions (halves, quarters) from sharing'), maths(2, 3, 'Numbers, operations and relationships: fractions (thirds, fifths), writing fractions'), maths(2, 4, 'Numbers, operations and relationships: fraction of a collection')],
  [
    pg(['Deel gee breuke', 'Sharing gives fractions'], ['1 pizza vir 2 kinders: elkeen kry ’n helfte. 1 pizza vir 4: elkeen kry ’n kwart.', '1 pizza for 2 children: each gets a half. 1 pizza for 4: each gets a quarter.'], undefined, ['’n Kwart is kleiner as ’n helfte.', 'A quarter is smaller than a half.'], D(HALVES, [part('h', 200, 140, ['’n Helfte', 'A half'], ['2 gelyke dele: elkeen is 1/2.', '2 equal parts: each is 1/2.']), part('q', 120, 230, ['’n Kwart', 'A quarter'], ['4 gelyke dele: elkeen is 1/4.', '4 equal parts: each is 1/4.'])])),
    pg(['Skryf breuke', 'Writing fractions'], ['Een helfte is 1/2. Een kwart is 1/4. Een derde is 1/3. Twee derdes is 2/3. Een vyfde is 1/5.', 'One half is 1/2. One quarter is 1/4. One third is 1/3. Two thirds is 2/3. One fifth is 1/5.'], 'pie'),
    pg(['Deel van ’n groep', 'Part of a group'], ['12 lemoene. Verdeel in 4 gelyke groepe: elkeen het 3. Een kwart van 12 is 3.', '12 lemons. Make 4 equal groups: each has 3. A quarter of 12 is 3.'], undefined, undefined, D(COLLECT, [part('q', 120, 130, ['Een kwart', 'One quarter'], ['3 van die 12.', '3 of the 12.']), part('w', 330, 130, ['Die res', 'The rest'], ['9 van die 12.', '9 of the 12.']), part('a', 200, 225, ['Altesaam 12', 'Twelve altogether'], ['12 ÷ 4 = 3.', '12 ÷ 4 = 3.'])])),
    pg(['Wie kry meer?', 'Who gets more?'], ['Dieselfde pizza. ’n Helfte is meer as ’n kwart. Hoe meer dele, hoe kleiner elke deel.', 'The same pizza. A half is more than a quarter. The more parts, the smaller each part.'], 'pizza'),
  ],
  [
    A(1, ['1 pizza vir 2 kinders. Elkeen kry …', '1 pizza for 2 children. Each gets …'], ['’n helfte', 'a half'], [['’n kwart', 'a quarter'], ['twee kwarte', 'two quarters'], ['’n hele', 'a whole']], ['2 gelyke dele.', '2 equal parts.'], 'pizza'),
    A(1, ['1 pizza vir 4 kinders. Elkeen kry …', '1 pizza for 4 children. Each gets …'], ['’n kwart', 'a quarter'], [['’n helfte', 'a half'], ['’n derde', 'a third'], ['’n agste', 'an eighth']], ['4 gelyke dele.', '4 equal parts.'], 'pizza'),
    A(1, ['Hoe skryf ons “een helfte”?', 'How do we write “one half”?'], '1/2', ['1/4', '2/1', '1/3'], ['Een van twee.', 'One of two.']),
    A(1, ['Hoe skryf ons “een kwart”?', 'How do we write “one quarter”?'], '1/4', ['1/2', '4/1', '1/3'], ['Een van vier.', 'One of four.']),
    A(2, ['3 gelyke dele. Een deel is …', '3 equal parts. One part is …'], ['’n derde', 'a third'], [['’n helfte', 'a half'], ['’n kwart', 'a quarter'], ['’n vyfde', 'a fifth']], ['3 dele: derdes.', '3 parts: thirds.']),
    A(2, ['5 gelyke dele. Een deel is …', '5 equal parts. One part is …'], ['’n vyfde', 'a fifth'], [['’n derde', 'a third'], ['’n kwart', 'a quarter'], ['’n helfte', 'a half']], ['5 dele: vyfdes.', '5 parts: fifths.']),
    A(2, ['Hoe skryf ons “twee derdes”?', 'How do we write “two thirds”?'], '2/3', ['3/2', '1/3', '2/2'], ['Twee van drie.', 'Two of three.']),
    A(2, ['Wat is die helfte van 10 appels?', 'What is half of 10 apples?'], '5', ['2', '8', '20'], ['10 ÷ 2 = 5.', '10 ÷ 2 = 5.'], 'red-apple'),
    A(2, ['Wat is groter: ’n helfte of ’n kwart van dieselfde pizza?', 'What is bigger: a half or a quarter of the same pizza?'], ['’n helfte', 'a half'], [['’n kwart', 'a quarter'], ['ewe groot', 'the same'], ['weet nie', 'cannot tell']], ['Min dele, groot dele.', 'Few parts, big parts.']),
    A(3, ['’n Kwart van 12 lemoene is …', 'A quarter of 12 lemons is …'], '3', ['4', '6', '8'], ['12 ÷ 4 = 3.', '12 ÷ 4 = 3.'], 'lemon'),
    A(3, ['Die helfte van 14 spelers kry elk ’n lemoen. Hoeveel is dit?', 'Half of 14 players get an orange each. How many players?'], '7', ['14', '28', '12'], ['14 ÷ 2 = 7.', '14 ÷ 2 = 7.']),
    A(3, ['Pizza in 4 gelyke dele. Jy eet 1. Hoeveel dele bly?', 'A pizza in 4 equal parts. You eat 1. How many parts are left?'], '3', ['1', '4', '5'], ['4 − 1 = 3.', '4 − 1 = 3.'], 'pizza'),
    A(3, ['Watter is die kleinste deel: 1/2, 1/4 of 1/3?', 'Which is the smallest part: 1/2, 1/4 or 1/3?'], '1/4', ['1/2', '1/3', ['ewe klein', 'all equal']], ['4 dele is die kleinste.', '4 parts is the smallest.']),
    A(3, ['Twee kinders deel 1 appel eerlik. Elkeen kry …', 'Two children share 1 apple fairly. Each gets …'], ['’n helfte', 'a half'], [['’n kwart', 'a quarter'], ['twee hele', 'two wholes'], ['niks', 'nothing']], ['1 ÷ 2 is ’n helfte.', '1 shared by 2 is a half.'], 'red-apple'),
    A(4, ['’n Derde van 9 koekies is …', 'A third of 9 biscuits is …'], '3', ['6', '9', '2'], ['9 ÷ 3 = 3.', '9 ÷ 3 = 3.'], 'cookie'),
    A(4, ['’n Vyfde van 10 lekkers is …', 'A fifth of 10 sweets is …'], '2', ['5', '4', '1'], ['10 ÷ 5 = 2.', '10 ÷ 5 = 2.'], 'candy'),
    A(4, ['3 pizzas vir 2 kinders. Elkeen kry 1 en nog …', '3 pizzas for 2 children. Each gets 1 and …'], ['’n helfte', 'a half'], [['’n kwart', 'a quarter'], ['niks', 'nothing'], ['twee kwarte', 'two quarters']], ['Een pizza bly oor en dit word gehalveer.', 'One pizza is left and it is cut in half.'], 'pizza'),
    A(5, ['’n Kwart van 20 is …', 'A quarter of 20 is …'], '5', ['4', '10', '2'], ['20 ÷ 4 = 5.', '20 ÷ 4 = 5.']),
  ],
);

// ================================================================= the metre
const U4: Unit = unit(
  'maths-g2-length-metre',
  ['Die meter', 'The metre'],
  ['Meet groter dinge met ’n meterstok', 'Measure bigger things with a metre stick'],
  'straight-ruler',
  [maths(2, 3, 'Measurement: length (informal units, introduction to the metre)'), maths(2, 4, 'Measurement: measure length in metres')],
  [
    pg(['Waarom ’n meter?', 'Why a metre?'], ['Handspanne verskil. ’n Meter is vir almal dieselfde lank. Ons meet groot dinge in meter.', 'Hand spans are different. A metre is the same length for everyone. We measure big things in metres.'], 'straight-ruler', ['Meter se kort naam is m.', 'The short name of metre is m.']),
    pg(['Hoe lank is ’n meter?', 'How long is a metre?'], ['’n Meterstok is so lank soos ’n groot tree. ’n Deur is ongeveer 2 meter hoog.', 'A metre stick is about as long as one big step. A door is about 2 metres high.'], undefined, undefined, D(RULER_M.svg, [part('s', 30, 190, ['Begin', 'Start'], ['Begin by nul.', 'Start at zero.']), part('e', 370, 190, ['1 meter', '1 metre'], ['Die einde van die stok.', 'The end of the stick.']), part('m', 200, 152, ['Ding wat ons meet', 'The thing we measure'], ['Dit is presies so lank soos die stok.', 'It is exactly as long as the stick.'])])),
    pg(['Meet met die stok', 'Measure with the stick'], ['Plaas die stok op die vloer. Merk waar dit eindig. Skuif en tel. Die tafel is 2 meter lank.', 'Put the stick on the floor. Mark where it ends. Move it and count. The table is 2 metres long.'], 'triangular-ruler'),
    pg(['Meer of minder as ’n meter?', 'More or less than a metre?'], ['’n Potlood is minder as ’n meter. ’n Bus is meer as ’n meter. Kies die regte maat.', 'A pencil is less than a metre. A bus is more than a metre. Choose the right unit.'], 'bus'),
  ],
  [
    A(1, ['Wat is die kort naam vir meter?', 'What is the short name for metre?'], 'm', ['kg', 'l', 'c'], ['m is meter.', 'm is metre.']),
    A(1, ['Wat is langer: ’n potlood of ’n meter?', 'What is longer: a pencil or a metre?'], ['’n meter', 'a metre'], [['’n potlood', 'a pencil'], ['ewe lank', 'the same'], ['weet nie', 'cannot tell']], ['’n Potlood is kort.', 'A pencil is short.']),
    A(1, ['Waarmee meet ons ’n klaskamer?', 'What do we measure a classroom with?'], ['meter', 'metres'], [['liter', 'litres'], ['kilogram', 'kilograms'], ['sent', 'cents']], ['Groot dinge in meter.', 'Big things in metres.']),
    A(1, ['Waar begin ons met die meterstok?', 'Where do we start with the metre stick?'], ['by nul', 'at zero'], [['by die middel', 'in the middle'], ['by die einde', 'at the end'], ['enige plek', 'anywhere']], ['Begin by 0.', 'Start at 0.']),
    A(2, ['Die deur is ongeveer … meter hoog.', 'A door is about … metres high.'], '2', ['10', '20', '1 000'], ['’n Deur is hoog.', 'A door is tall.'], 'door'),
    A(2, ['Wat is meer as ’n meter?', 'What is more than a metre?'], ['’n bus', 'a bus'], [['’n pen', 'a pen'], ['’n sleutel', 'a key'], ['’n sakrekenaar', 'a calculator']], ['’n Bus is lank.', 'A bus is long.'], 'bus'),
    A(2, ['Tafel: 2 meterstokke lank. Hoe lank?', 'Table: 2 metre sticks long. How long?'], '2 m', ['1 m', '3 m', '20 m'], ['2 meter.', '2 metres.']),
    A(2, ['Wat is minder as ’n meter?', 'What is less than a metre?'], ['’n potlood', 'a pencil'], [['’n bus', 'a bus'], ['’n klaskamer', 'a classroom'], ['’n boom', 'a tree']], ['’n Potlood is kort.', 'A pencil is short.'], 'pencil'),
    A(2, ['Hoekom gebruik ons ’n meter en nie handspanne nie?', 'Why do we use a metre and not hand spans?'], ['almal kry dieselfde', 'everyone gets the same'], [['dit is blou', 'it is blue'], ['dit is lig', 'it is light'], ['dit kos baie', 'it costs a lot']], ['’n Meter is vir almal ewe lank.', 'A metre is the same for everyone.']),
    A(3, ['Mat is 3 m lank. Hoeveel stokke?', 'A mat is 3 m long. How many metre sticks?'], '3', ['1', '2', '4'], ['1 + 1 + 1 = 3.', '1 + 1 + 1 = 3.']),
    A(3, ['Koord A: 4 m. Koord B: 7 m. Hoeveel langer is B?', 'Rope A: 4 m. Rope B: 7 m. How much longer is B?'], '3 m', ['11 m', '2 m', '4 m'], ['7 − 4 = 3.', '7 − 4 = 3.']),
    A(3, ['’n Muur is 5 meter lank. Ek meet 2 meter. Hoeveel meer?', 'A wall is 5 metres long. I measured 2 metres. How many more?'], '3 m', ['7 m', '2 m', '4 m'], ['5 − 2 = 3.', '5 − 2 = 3.']),
    A(3, ['’n Kameel is groter as ’n meter. ’n Mier is …', 'A camel is more than a metre tall. An ant is …'], ['minder as ’n meter', 'less than a metre'], [['meer as ’n meter', 'more than a metre'], ['presies 2 m', 'exactly 2 m'], ['10 m lank', '10 m long']], ['’n Mier is baie klein.', 'An ant is very small.'], 'ant'),
    A(3, ['Pad: 2 m + 3 m. Hoe lank?', 'A path: 2 m + 3 m. How long?'], '5 m', ['6 m', '1 m', '23 m'], ['2 + 3 = 5.', '2 + 3 = 5.']),
    A(4, ['Ek loop 4 groot treë. Elke tree is ongeveer 1 m. Hoe ver?', 'I take 4 big steps. Each is about 1 m. How far?'], '4 m', ['1 m', '8 m', '14 m'], ['1 + 1 + 1 + 1 = 4.', '1 + 1 + 1 + 1 = 4.'], 'footprints'),
    A(4, ['Skool is 12 m breed. Ek het 7 m. Hoeveel nog?', 'The hall is 12 m wide. I have 7 m. How many more?'], '5 m', ['19 m', '4 m', '6 m'], ['12 − 7 = 5.', '12 − 7 = 5.']),
    A(4, ['Wat is die beste maat vir ’n voetbalveld?', 'What is the best unit for a soccer field?'], ['meter', 'metres'], [['handspanne', 'hand spans'], ['potlode', 'pencils'], ['koppies', 'cups']], ['Groot dinge in meter.', 'Big things in metres.'], 'soccer-ball'),
    A(5, ['Lint A is 3 m. Lint B is 2 m meer as A. Hoe lank is B?', 'Ribbon A is 3 m. Ribbon B is 2 m longer than A. How long is B?'], '5 m', ['1 m', '6 m', '32 m'], ['3 + 2 = 5.', '3 + 2 = 5.']),
  ],
);

// ================================================================= kilograms and the scale
const U5: Unit = unit(
  'maths-g2-mass-scales',
  ['Kilogram en die skaal', 'Kilograms and the scale'],
  ['Weeg sakke en lees die skaal', 'Weigh bags and read the scale'],
  'balance-scale',
  [maths(2, 3, 'Measurement: mass (kilogram)'), maths(2, 4, 'Measurement: read a bathroom scale to the nearest numbered mark')],
  [
    pg(['Die kilogram', 'The kilogram'], ['Ons meet massa in kilogram. Die kort naam is kg. ’n Sak suiker is 1 kg. ’n Sak rys is 2 kg.', 'We measure mass in kilograms. The short name is kg. A bag of sugar is 1 kg. A bag of rice is 2 kg.'], 'shopping-bags'),
    pg(['Die skaal', 'The scale'], ['’n Badkamerskaal wys hoe swaar jy is. Die naald wys op ’n merk.', 'A bathroom scale shows how heavy you are. The needle points at a mark.'], undefined, undefined, D(D25.svg, SCALE_PARTS)),
    pg(['Lees die naald', 'Read the needle'], ['Die naald is by 25: presies 25 kg. Net ná 24: “’n bietjie meer as 24”. Tussen 24 en 25: “ongeveer 25”.', 'The needle is at 25: exactly 25 kg. A little past 24: “a bit more than 24”. Between 24 and 25: “about 25”.'], 'eyes'),
    pg(['Swaar of lig?', 'Heavy or light?'], ['’n Kind van 8 jaar is ongeveer 25 kg. ’n Appel is minder as 1 kg. ’n Bakkie is baie meer.', 'An 8-year-old child is about 25 kg. An apple is less than 1 kg. A bakkie is much more.'], 'person'),
  ],
  [
    A(1, ['Wat is die kort naam vir kilogram?', 'What is the short name for kilogram?'], 'kg', ['m', 'l', 'cm'], ['kg is kilogram.', 'kg is kilogram.']),
    A(1, ['Waarmee meet ons massa?', 'What do we measure mass in?'], ['kilogram', 'kilograms'], [['kilometer', 'kilometres'], ['liter', 'litres'], ['uur', 'hours']], ['Massa in kg.', 'Mass in kg.']),
    A(1, ['Wat is die swaarste?', 'Which is the heaviest?'], ['’n sak rys', 'a bag of rice'], [['’n appel', 'an apple'], ['’n handvol blare', 'a handful of leaves'], ['’n veer', 'a feather']], ['2 kg is baie.', '2 kg is a lot.']),
    A(1, ['Waar staan die naald by ’n leë skaal?', 'Where is the needle on an empty scale?'], '0', ['10', '25', '50'], ['Leeg is nul.', 'Empty is zero.']),
    A(2, ['1 sak suiker is 1 kg. Hoeveel kg is 3 sakke?', '1 bag of sugar is 1 kg. How many kg are 3 bags?'], '3 kg', ['1 kg', '4 kg', '13 kg'], ['1 + 1 + 1 = 3.', '1 + 1 + 1 = 3.']),
    A(2, ['Die naald is op 25. Hoe swaar?', 'The needle is at 25. How heavy?'], '25 kg', ['2 kg', '24 kg', '52 kg'], ['Lees die merk.', 'Read the mark.']),
    A(2, ['’n Sak rys is 2 kg. 2 sakke is …', 'A bag of rice is 2 kg. 2 bags are …'], '4 kg', ['2 kg', '3 kg', '22 kg'], ['2 + 2 = 4.', '2 + 2 = 4.']),
    A(2, ['Watter een is ongeveer 1 kg?', 'Which is about 1 kg?'], ['’n sak suiker', 'a bag of sugar'], [['’n hele olifant', 'a whole elephant'], ['’n enkele veer', 'a single feather'], ['’n groot kar', 'a big car']], ['Suiker kom in 1 kg-sakke.', 'Sugar comes in 1 kg bags.']),
    A(2, ['Die naald is tussen 24 en 25. Ons sê …', 'The needle is between 24 and 25. We say …'], ['omtrent 25', 'about 25'], [['presies 24', 'exactly 24'], ['presies 0', 'exactly 0'], ['presies 50', 'exactly 50']], ['Naaste merk.', 'The nearest mark.']),
    A(3, ['Mandla is 26 kg. Zinzi is 23 kg. Wie is swaarder?', 'Mandla is 26 kg. Zinzi is 23 kg. Who is heavier?'], ['Mandla', 'Mandla'], [['Zinzi', 'Zinzi'], ['ewe swaar', 'the same'], ['weet nie', 'cannot tell']], ['26 is meer as 23.', '26 is more than 23.']),
    A(3, ['Hoeveel meer is 26 kg as 23 kg?', 'How much more is 26 kg than 23 kg?'], '3 kg', ['49 kg', '2 kg', '4 kg'], ['26 − 23 = 3.', '26 − 23 = 3.']),
    A(3, ['Sak mielies: 5 kg. Sak ertjies: 2 kg. Saam?', 'Bag of maize: 5 kg. Bag of peas: 2 kg. Together?'], '7 kg', ['3 kg', '6 kg', '10 kg'], ['5 + 2 = 7.', '5 + 2 = 7.']),
    A(3, ['Net ná 24 is die naald. Ons sê …', 'The needle is just past 24. We say …'], ['’n bietjie meer as 24', 'a bit more than 24'], [['presies 25', 'exactly 25'], ['’n bietjie minder as 24', 'a bit less than 24'], ['presies 50', 'exactly 50']], ['Net verby 24.', 'Just past 24.']),
    A(3, ['Wat is die ligste: 2 kg, 5 kg of 1 kg?', 'What is the lightest: 2 kg, 5 kg or 1 kg?'], '1 kg', ['2 kg', '5 kg', 'ewe lig'], ['1 is die kleinste.', '1 is the smallest.']),
    A(4, ['Ek weeg 27 kg. My boetie weeg 21 kg. Hoeveel meer weeg ek?', 'I weigh 27 kg. My brother weighs 21 kg. How much more do I weigh?'], '6 kg', ['48 kg', '5 kg', '7 kg'], ['27 − 21 = 6.', '27 − 21 = 6.']),
    A(4, ['3 sakke van 2 kg. Hoeveel kg?', '3 bags of 2 kg. How many kg?'], '6 kg', ['5 kg', '8 kg', '23 kg'], ['2 + 2 + 2 = 6.', '2 + 2 + 2 = 6.']),
    A(4, ['Die kind met ’n 5 kg-tas weeg 30 kg. Hoeveel weeg die kind alleen?', 'The child with a 5 kg bag weighs 30 kg. How heavy is the child alone?'], '25 kg', ['35 kg', '24 kg', '26 kg'], ['30 − 5 = 25.', '30 − 5 = 25.']),
    A(5, ['Ek koop 2 kg rys en 3 kg meel en 1 kg suiker. Hoeveel kg?', 'I buy 2 kg rice, 3 kg flour and 1 kg sugar. How many kg?'], '6 kg', ['5 kg', '7 kg', '123 kg'], ['2 + 3 + 1 = 6.', '2 + 3 + 1 = 6.']),
  ],
);
void GRN;
void PINK;
void YEL;
void line;
void rect;

export const UNITS_MATHS52: Unit[] = [U1, U2, U3, U4, U5];
