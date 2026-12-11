// Deep course "maths", coverage gap units, part 5 (Grade 3): big skip counting and patterns, rounding to the
// nearest 10, mental maths, story sums, fractions of a whole.
import { A, D, BLUE, GRN, ORG, PINK, YEL, circ, fractionBar, line, maths, numberLine, part, pg, rect, unit } from './fp50kit';
import type { Unit } from './kit';

const NL40 = numberLine(40, 50);
const ROUND_SVG = NL40.svg + circ(NL40.x(47), NL40.y, 9, '#e0453a');
const STICKS = (() => {
  let s = '';
  // figure 1: 4 sticks (one square), figure 2: 7 (two squares), figure 3: 10 (three squares)
  [1, 2, 3].forEach((n, f) => {
    const x0 = 30 + f * 125;
    for (let i = 0; i < n; i++) s += rect(x0 + i * 30, 200 - f * 5, 30, 30, YEL, 'stroke-width="3"');
  });
  return s;
})();
const WHOLE = fractionBar(1, 1, 40, 40, 320, 50, '#fffdf2') + fractionBar(2, 1, 40, 110, 320, 50) + fractionBar(4, 2, 40, 180, 320, 50, BLUE);

// ================================================================= skip counting to 1 000 and patterns
const U1: Unit = unit(
  'maths-g3-skip-count-patterns',
  ['Tel in groot spronge', 'Count in big jumps'],
  ['20’s, 25’s, 50’s en 100’s tot 1 000', '20s, 25s, 50s and 100s up to 1 000'],
  'footprints',
  [maths(3, 1, 'Numbers, operations and relationships: count in 1s, 10s, 5s, 2s, 3s, 4s and 100s'), maths(3, 3, 'Numbers, operations and relationships: count in 20s, 25s, 50s and 100s to 1 000'), maths(3, 3, 'Patterns, functions and algebra: number patterns to 1 000 and growing patterns')],
  [
    pg(['Tel in 100’s en 50’s', 'Count in 100s and 50s'], ['100, 200, 300, 400. 50, 100, 150, 200. R100-note: twee R50-note is R100.', '100, 200, 300, 400. 50, 100, 150, 200. Two R50 notes make R100.'], 'money-bag'),
    pg(['Tel in 20’s en 25’s', 'Count in 20s and 25s'], ['20, 40, 60, 80, 100. 25, 50, 75, 100. Vier 25’s maak 100.', '20, 40, 60, 80, 100. 25, 50, 75, 100. Four 25s make 100.'], 'coin'),
    pg(['Die reël en die patroon', 'The rule and the pattern'], ['Elke patroon het ’n reël. 120, 140, 160: plus 20. 900, 800, 700: minus 100. Vind die reël, dan die volgende getal.', 'Every pattern has a rule. 120, 140, 160: add 20. 900, 800, 700: take away 100. Find the rule, then the next number.'], 'right-arrow'),
    pg(['Groeipatrone', 'Growing patterns'], ['1 vierkant: 4 stokkies. 2 vierkante: 7. 3 vierkante: 10. Telkens 3 meer.', '1 square: 4 sticks. 2 squares: 7. 3 squares: 10. Each time 3 more.'], undefined, undefined, D(STICKS, [part('a', 45, 215, ['Figuur 1: 4', 'Figure 1: 4'], ['4 stokkies.', '4 sticks.']), part('b', 185, 210, ['Figuur 2: 7', 'Figure 2: 7'], ['7 stokkies.', '7 sticks.']), part('c', 330, 205, ['Figuur 3: 10', 'Figure 3: 10'], ['10 stokkies.', '10 sticks.'])])),
  ],
  [
    A(1, '100, 200, 300, __', '400', ['350', '500', '310'], ['Plus 100.', 'Add 100.']),
    A(1, '50, 100, 150, __', '200', ['160', '250', '175'], ['Plus 50.', 'Add 50.']),
    A(1, '20, 40, 60, __', '80', ['70', '100', '65'], ['Plus 20.', 'Add 20.']),
    A(1, '25, 50, 75, __', '100', ['80', '125', '90'], ['Plus 25.', 'Add 25.']),
    A(2, '300, 400, __, 600', '500', ['450', '550', '510'], ['Plus 100.', 'Add 100.']),
    A(2, '250, 300, 350, __', '400', ['360', '450', '375'], ['Plus 50.', 'Add 50.']),
    A(2, '500, 400, 300, __', '200', ['250', '100', '290'], ['Minus 100.', 'Take away 100.']),
    A(2, ['Wat is die reël: 120, 140, 160?', 'What is the rule: 120, 140, 160?'], ['plus 20', 'add 20'], [['plus 10', 'add 10'], ['plus 40', 'add 40'], ['plus 100', 'add 100']], ['140 − 120 = 20.', '140 − 120 = 20.']),
    A(2, ['Hoeveel R50-note maak R200?', 'How many R50 notes make R200?'], '4', ['2', '3', '5'], ['50 + 50 + 50 + 50 = 200.', '50 + 50 + 50 + 50 = 200.'], 'money-bag'),
    A(3, '725, 750, 775, __', '800', ['780', '825', '785'], ['Plus 25.', 'Add 25.']),
    A(3, '900, 800, __, 600', '700', ['750', '650', '710'], ['Minus 100.', 'Take away 100.']),
    A(3, ['Tel in 10’s: 340, 350, 360, __', 'Count in 10s: 340, 350, 360, __'], '370', ['361', '380', '365'], ['Plus 10.', 'Add 10.']),
    A(3, ['Hoeveel R20-note maak R100?', 'How many R20 notes make R100?'], '5', ['4', '10', '6'], ['20 + 20 + 20 + 20 + 20 = 100.', '20 + 20 + 20 + 20 + 20 = 100.']),
    A(3, ['Watter getal is in die patroon 100, 200, 300, …?', 'Which number is in the pattern 100, 200, 300, …?'], '700', ['650', '725', '710'], ['Net honderde.', 'Only whole hundreds.']),
    A(4, ['Begin by 80. Tel in 20’s: 80, 100, 120, __', 'Start at 80. Count in 20s: 80, 100, 120, __'], '140', ['130', '150', '160'], ['120 + 20 = 140.', '120 + 20 = 140.']),
    A(4, ['Tel terug in 50’s: 400, 350, 300, __', 'Count back in 50s: 400, 350, 300, __'], '250', ['200', '260', '275'], ['300 − 50 = 250.', '300 − 50 = 250.']),
    A(4, ['Figuur 3 het 10 stokkies. Figuur 4 het …', 'Figure 3 has 10 sticks. Figure 4 has …'], '13', ['11', '12', '14'], ['10 + 3 = 13.', '10 + 3 = 13.']),
    A(5, ['Figuur 1 het 4 stokkies en groei met 3. Figuur 6 het …', 'Figure 1 has 4 sticks and grows by 3. Figure 6 has …'], '19', ['16', '18', '22'], ['4, 7, 10, 13, 16, 19.', '4, 7, 10, 13, 16, 19.']),
    A(3, ['Hoeveel 25c-munte maak R1?', 'How many 25c coins make R1?'], '4', ['2', '5', '10'], ['25 + 25 + 25 + 25 = 100.', '25 + 25 + 25 + 25 = 100.']),
  ],
);

// ================================================================= rounding to the nearest 10
const U2: Unit = unit(
  'maths-g3-round-to-ten',
  ['Rond af tot die naaste 10', 'Round to the nearest 10'],
  ['Naby watter tiental?', 'Near which ten?'],
  'bullseye',
  [maths(3, 2, 'Numbers, operations and relationships: round off to the nearest 10'), maths(3, 3, 'Numbers, operations and relationships: estimate answers by rounding')],
  [
    pg(['Tussen twee tiene', 'Between two tens'], ['47 is tussen 40 en 50. Op die getallelyn is 47 nader aan 50. Ons rond af tot 50.', '47 is between 40 and 50. On the number line 47 is nearer to 50. We round to 50.'], undefined, undefined, D(ROUND_SVG, [part('a', NL40.x(40), 190, ['40', '40'], ['Die tiental onder 47.', 'The ten below 47.']), part('b', NL40.x(47), 130, ['47', '47'], ['Nader aan 50.', 'Nearer to 50.']), part('c', NL40.x(50), 190, ['50', '50'], ['Die tiental bo 47.', 'The ten above 47.'])])),
    pg(['Die reël', 'The rule'], ['Ene 5, 6, 7, 8, 9: rond op. Ene 0, 1, 2, 3, 4: rond af. 5 gaan op. 34 word 30. 36 word 40.', 'Ones 5, 6, 7, 8, 9: round up. Ones 0, 1, 2, 3, 4: round down. 5 goes up. 34 becomes 30. 36 becomes 40.'], 'up-arrow'),
    pg(['Groter getalle', 'Bigger numbers'], ['Dieselfde reël. 251 word 250. 538 word 540. 995 word 1 000.', 'The same rule. 251 becomes 250. 538 becomes 540. 995 becomes 1 000.'], 'input-numbers'),
    pg(['Skat die antwoord', 'Estimate the answer'], ['38 + 21: rond af tot 40 + 20 = 60. Die antwoord is amper 60. Skat eers, kyk dan of jou antwoord naby is.', '38 + 21: round to 40 + 20 = 60. The answer is close to 60. Estimate first, then check that your answer is near.'], 'magnifying-glass-tilted-left'),
  ],
  [
    A(1, ['Rond 34 af tot die naaste 10.', 'Round 34 to the nearest 10.'], '30', ['35', '40', '33'], ['4 gaan af.', '4 goes down.']),
    A(1, ['Rond 36 af tot die naaste 10.', 'Round 36 to the nearest 10.'], '40', ['30', '35', '37'], ['6 gaan op.', '6 goes up.']),
    A(1, ['Rond 72 af tot die naaste 10.', 'Round 72 to the nearest 10.'], '70', ['80', '72', '75'], ['2 gaan af.', '2 goes down.']),
    A(1, ['Rond 89 af tot die naaste 10.', 'Round 89 to the nearest 10.'], '90', ['80', '88', '100'], ['9 gaan op.', '9 goes up.']),
    A(2, ['Rond 45 af tot die naaste 10.', 'Round 45 to the nearest 10.'], '50', ['40', '45', '55'], ['5 gaan op.', '5 goes up.']),
    A(2, ['Rond 63 af tot die naaste 10.', 'Round 63 to the nearest 10.'], '60', ['70', '65', '64'], ['3 gaan af.', '3 goes down.']),
    A(2, ['Rond 17 af tot die naaste 10.', 'Round 17 to the nearest 10.'], '20', ['10', '15', '17'], ['7 gaan op.', '7 goes up.']),
    A(2, ['47 is nader aan …', '47 is nearer to …'], ['50', '50'], [['40', '40'], ['45', '45'], ['100', '100']], ['3 weg van 50, 7 weg van 40.', '3 away from 50, 7 away from 40.']),
    A(2, ['Watter reël geld by ene 5?', 'Which rule is for ones that are 5?'], ['rond op', 'round up'], [['rond af', 'round down'], ['bly dieselfde', 'stay the same'], ['maal met 5', 'times 5']], ['5 gaan op.', '5 goes up.']),
    A(3, ['Rond 251 af tot die naaste 10.', 'Round 251 to the nearest 10.'], '250', ['260', '200', '255'], ['1 gaan af.', '1 goes down.']),
    A(3, ['Rond 538 af tot die naaste 10.', 'Round 538 to the nearest 10.'], '540', ['530', '500', '539'], ['8 gaan op.', '8 goes up.']),
    A(3, ['Rond 95 af tot die naaste 10.', 'Round 95 to the nearest 10.'], '100', ['90', '95', '99'], ['5 gaan op en 9 tiene word 10 tiene.', '5 goes up and 9 tens become 10 tens.']),
    A(3, ['Skat 38 + 21. Rond af: __ + __', 'Estimate 38 + 21. Round: __ + __'], '40 + 20', ['30 + 20', '40 + 30', '30 + 30'], ['38 → 40 en 21 → 20.', '38 → 40 and 21 → 20.']),
    A(3, ['Skat: 38 + 21 is ongeveer …', 'Estimate: 38 + 21 is about …'], '60', ['50', '70', '40'], ['40 + 20 = 60.', '40 + 20 = 60.']),
    A(4, ['Skat 52 + 49 deur af te rond.', 'Estimate 52 + 49 by rounding.'], '100', ['90', '110', '101'], ['50 + 50 = 100.', '50 + 50 = 100.']),
    A(4, ['Skat 83 − 38 deur af te rond.', 'Estimate 83 − 38 by rounding.'], '40', ['50', '30', '45'], ['80 − 40 = 40.', '80 − 40 = 40.']),
    A(4, ['Rond 117 af tot die naaste 10.', 'Round 117 to the nearest 10.'], '120', ['110', '100', '117'], ['7 gaan op.', '7 goes up.']),
    A(5, ['Ek skat 49 + 31 as 50 + 30. Is die skatting naby?', 'I estimate 49 + 31 as 50 + 30. Is it close?'], ['ja, 80 en 80', 'yes, 80 and 80'], [['nee, dit is 100', 'no, it is 100'], ['nee, dit is 40', 'no, it is 40'], ['nee, dit is 20', 'no, it is 20']], ['49 + 31 = 80 en 50 + 30 = 80.', '49 + 31 = 80 and 50 + 30 = 80.']),
    A(1, ['Rond 91 af tot die naaste 10.', 'Round 91 to the nearest 10.'], '90', ['100', '91', '95'], ['1 gaan af.', '1 goes down.']),
  ],
);

// ================================================================= mental maths, bigger
const U3: Unit = unit(
  'maths-g3-mental-maths-big',
  ['Kop-rekene', 'Mental maths'],
  ['Vinnig in jou kop, tot 999', 'Quick in your head, up to 999'],
  'brain',
  [maths(3, 1, 'Numbers, operations and relationships: mental calculations (10 and 100 more or less)'), maths(3, 2, 'Numbers, operations and relationships: add and subtract multiples of 10 and 100'), maths(3, 3, 'Numbers, operations and relationships: number combinations to 20 and 30, doubling and halving')],
  [
    pg(['10 en 100 meer of minder', '10 and 100 more or less'], ['10 meer as 345 is 355. 100 minder as 345 is 245. Net een syfer verander.', '10 more than 345 is 355. 100 less than 345 is 245. Only one digit changes.'], 'brain'),
    pg(['Tiene en honderde', 'Tens and hundreds'], ['40 + 30 = 70, want 4 tiene en 3 tiene is 7 tiene. 300 + 400 = 700, want 3 honderde en 4 honderde is 7 honderde.', '40 + 30 = 70, because 4 tens and 3 tens is 7 tens. 300 + 400 = 700, because 3 hundreds and 4 hundreds is 7 hundreds.'], 'brain'),
    pg(['Maak 20 en 30', 'Make 20 and 30'], ['13 en 7 maak 20. 18 en 12 maak 30. Vriende van 20: 5 en 15, 9 en 11.', '13 and 7 make 20. 18 and 12 make 30. Friends of 20: 5 and 15, 9 and 11.'], 'brain'),
    pg(['Verdubbel en halveer', 'Double and halve'], ['Verdubbel 35: 30 + 30 = 60 en 5 + 5 = 10. Dit is 70. Die helfte van 90 is 45.', 'Double 35: 30 + 30 = 60 and 5 + 5 = 10. That is 70. Half of 90 is 45.'], 'brain'),
  ],
  [
    A(1, ['10 meer as 345 is …', '10 more than 345 is …'], '355', ['346', '445', '335'], ['Die tiene verander.', 'The tens digit changes.']),
    A(1, ['100 minder as 345 is …', '100 less than 345 is …'], '245', ['335', '344', '445'], ['Die honderde verander.', 'The hundreds digit changes.']),
    A(1, '40 + 30 = __', '70', ['10', '71', '700'], ['4 tiene + 3 tiene.', '4 tens + 3 tens.']),
    A(1, '13 + 7 = __', '20', ['10', '19', '21'], ['13 en 7 maak 20.', '13 and 7 make 20.']),
    A(2, '300 + 400 = __', '700', ['70', '600', '7 000'], ['3 honderde + 4 honderde.', '3 hundreds + 4 hundreds.']),
    A(2, '90 − 30 = __', '60', ['120', '50', '70'], ['9 tiene − 3 tiene.', '9 tens − 3 tens.']),
    A(2, '800 − 500 = __', '300', ['13', '400', '1 300'], ['8 honderde − 5 honderde.', '8 hundreds − 5 hundreds.']),
    A(2, ['10 minder as 508 is …', '10 less than 508 is …'], '498', ['500', '408', '507'], ['508 − 10 = 498.', '508 − 10 = 498.']),
    A(2, ['Verdubbel 25 is …', 'Double 25 is …'], '50', ['45', '52', '30'], ['25 + 25 = 50.', '25 + 25 = 50.']),
    A(3, '18 + 12 = __', '30', ['20', '29', '31'], ['18 en 12 maak 30.', '18 and 12 make 30.']),
    A(3, ['Verdubbel 35 is …', 'Double 35 is …'], '70', ['60', '65', '75'], ['30 + 30 + 5 + 5 = 70.', '30 + 30 + 5 + 5 = 70.']),
    A(3, ['Die helfte van 90 is …', 'Half of 90 is …'], '45', ['40', '50', '180'], ['90 ÷ 2 = 45.', '90 ÷ 2 = 45.']),
    A(3, '650 + 200 = __', '850', ['670', '750', '950'], ['6 honderd 5 tiene + 2 honderde.', '6 hundreds 5 tens + 2 hundreds.']),
    A(3, ['100 meer as 899 is …', '100 more than 899 is …'], '999', ['909', '900', '1 099'], ['899 + 100 = 999.', '899 + 100 = 999.']),
    A(4, '470 − 200 = __', '270', ['670', '370', '260'], ['4 honderde 7 tiene − 2 honderde.', '4 hundreds 7 tens − 2 hundreds.']),
    A(4, ['Die helfte van 140 is …', 'Half of 140 is …'], '70', ['700', '60', '120'], ['140 ÷ 2 = 70.', '140 ÷ 2 = 70.']),
    A(4, '25 + __ = 50', '25', ['20', '75', '30'], ['25 + 25 = 50.', '25 + 25 = 50.']),
    A(5, ['Ek het 250. Ek kry 200 en gee 50 weg. Hoeveel?', 'I have 250. I get 200 and give away 50. How many now?'], '400', ['500', '300', '450'], ['250 + 200 = 450, 450 − 50 = 400.', '250 + 200 = 450, 450 − 50 = 400.']),
    A(2, '7 + 13 = __', '20', ['6', '19', '21'], ['7 en 13 maak 20.', '7 and 13 make 20.']),
  ],
);

// ================================================================= story sums, grade 3
const U4: Unit = unit(
  'maths-g3-story-sums',
  ['Storiesomme', 'Story sums'],
  ['Groepe, tariewe en eerlik deel', 'Groups, rates and fair shares'],
  'thinking-face',
  [maths(3, 1, 'Numbers, operations and relationships: solve word problems (grouping and sharing)'), maths(3, 3, 'Numbers, operations and relationships: fraction of a collection, proportional sharing'), maths(3, 4, 'Numbers, operations and relationships: rate and table problems')],
  [
    pg(['Groepe en res', 'Groups and what is left'], ['118 broodrolletjies in sakke van 12. 12 × 9 = 108. Dit is 9 volle sakke. 10 bly oor. Vir almal het ons 10 sakke nodig.', '118 rolls in bags of 12. 12 × 9 = 108. That is 9 full bags. 10 are left. For all of them we need 10 bags.'], 'bread'),
    pg(['Deel in dele', 'Share in parts'], ['Sue werk 3 uur. Greg werk 1 uur. Hulle deel R60. Daar is 4 dele. Een deel is R15. Sue kry R45 en Greg R15.', 'Sue works 3 hours. Greg works 1 hour. They share R60. There are 4 parts. One part is R15. Sue gets R45 and Greg gets R15.'], 'handshake'),
    pg(['’n Deel van ’n groep', 'A fraction of a group'], ['’n Derde van R12 is R4, want 12 ÷ 3 = 4. ’n Kwart van 20 is 5.', 'A third of R12 is R4, because 12 ÷ 3 = 4. A quarter of 20 is 5.'], 'coin'),
    pg(['Pryse', 'Prices'], ['1 kg appels kos R15. 4 kg kos 4 × 15 = 60. Ons kan ook ’n tabel gebruik: 1 kg R15, 2 kg R30, 3 kg R45.', '1 kg of apples costs R15. 4 kg cost 4 × 15 = 60. We can also use a table: 1 kg R15, 2 kg R30, 3 kg R45.'], 'red-apple'),
  ],
  [
    A(1, ['4 sakke met 5 lemoene elk. Hoeveel lemoene?', '4 bags with 5 lemons each. How many lemons?'], '20', ['9', '15', '25'], ['4 × 5 = 20.', '4 × 5 = 20.'], 'lemon'),
    A(1, ['20 lekkers vir 5 kinders. Hoeveel elk?', '20 sweets for 5 children. How many each?'], '4', ['5', '15', '25'], ['20 ÷ 5 = 4.', '20 ÷ 5 = 4.'], 'candy'),
    A(1, ['’n Derde van R12 is …', 'A third of R12 is …'], 'R4', ['R3', 'R6', 'R9'], ['12 ÷ 3 = 4.', '12 ÷ 3 = 4.']),
    A(1, ['1 kg appels kos R15. 2 kg kos …', '1 kg of apples costs R15. 2 kg cost …'], 'R30', ['R17', 'R20', 'R45'], ['15 + 15 = 30.', '15 + 15 = 30.']),
    A(2, ['36 eiers in houers van 6. Hoeveel houers?', '36 eggs in boxes of 6. How many boxes?'], '6', ['5', '7', '30'], ['36 ÷ 6 = 6.', '36 ÷ 6 = 6.'], 'egg'),
    A(2, ['Een kaartjie kos R8. 3 kaartjies kos …', 'One ticket costs R8. 3 tickets cost …'], 'R24', ['R11', 'R16', 'R32'], ['3 × 8 = 24.', '3 × 8 = 24.']),
    A(2, ['’n Kwart van 20 is …', 'A quarter of 20 is …'], '5', ['4', '10', '16'], ['20 ÷ 4 = 5.', '20 ÷ 4 = 5.']),
    A(2, ['48 leerders in groepe van 4. Hoeveel groepe?', '48 learners in groups of 4. How many groups?'], '12', ['11', '14', '44'], ['48 ÷ 4 = 12.', '48 ÷ 4 = 12.']),
    A(2, ['Ek het R50. Boek kos R35. Kleingeld?', 'I have R50. A book costs R35. Change?'], 'R15', ['R85', 'R25', 'R5'], ['50 − 35 = 15.', '50 − 35 = 15.']),
    A(3, ['118 rolletjies in sakke van 12. Hoeveel VOLLE sakke?', '118 rolls in bags of 12. How many FULL bags?'], '9', ['10', '8', '12'], ['12 × 9 = 108. 10 bly oor.', '12 × 9 = 108. 10 are left.'], 'bread'),
    A(3, ['118 rolletjies in sakke van 12. Hoeveel sakke vir ALMAL?', '118 rolls in bags of 12. How many bags for ALL of them?'], '10', ['9', '11', '12'], ['9 vol en 10 bly oor: een sak meer.', '9 full and 10 left over: one more bag.']),
    A(3, ['Sue: 3 uur, Greg: 1 uur. Hoeveel dele?', 'Sue: 3 hours, Greg: 1 hour. How many parts?'], '4', ['2', '3', '31'], ['3 + 1 = 4.', '3 + 1 = 4.']),
    A(3, ['Sue en Greg deel R60 in 4 dele. Een deel is …', 'Sue and Greg share R60 in 4 parts. One part is …'], 'R15', ['R10', 'R20', 'R30'], ['60 ÷ 4 = 15.', '60 ÷ 4 = 15.']),
    A(3, ['4 kg appels teen R15 per kg. Hoeveel?', '4 kg of apples at R15 a kg. How much?'], 'R60', ['R19', 'R45', 'R75'], ['4 × 15 = 60.', '4 × 15 = 60.'], 'red-apple'),
    A(4, ['Sue kry 3 dele van R60 in 4 dele. Hoeveel kry sy?', 'Sue gets 3 of 4 parts of R60. How much does she get?'], 'R45', ['R15', 'R30', 'R60'], ['3 × 15 = 45.', '3 × 15 = 45.']),
    A(4, ['227 eiers in houers van 6. 37 × 6 = 222. Hoeveel eiers bly oor?', '227 eggs in boxes of 6. 37 × 6 = 222. How many eggs are left?'], '5', ['6', '4', '37'], ['227 − 222 = 5.', '227 − 222 = 5.'], 'egg'),
    A(4, ['Ek koop 3 boeke teen R12 en betaal R50. Kleingeld?', 'I buy 3 books at R12 each and pay R50. Change?'], 'R14', ['R36', 'R12', 'R16'], ['3 × 12 = 36, 50 − 36 = 14.', '3 × 12 = 36, 50 − 36 = 14.'], 'books'),
    A(5, ['Pa het R90. Hy gee ’n derde aan Ma. Hoeveel het hy oor?', 'Dad has R90. He gives a third to Mum. How much has he left?'], 'R60', ['R30', 'R45', 'R120'], ['90 ÷ 3 = 30, 90 − 30 = 60.', '90 ÷ 3 = 30, 90 − 30 = 60.']),
    A(1, ['2 rye van 4 plante. Hoeveel plante?', '2 rows of 4 plants. How many plants?'], '8', ['6', '4', '2'], ['4 + 4 = 8.', '4 + 4 = 8.'], 'seedling'),
  ],
);

// ================================================================= fractions of a whole
const U5: Unit = unit(
  'maths-g3-fractions-whole-equal',
  ['Breuke: heel, helfte, kwart', 'Fractions: whole, half, quarter'],
  ['Twee helftes maak ’n heel', 'Two halves make a whole'],
  'pie',
  [maths(3, 2, 'Numbers, operations and relationships: fractions (halves, quarters, thirds) of a whole'), maths(3, 3, 'Numbers, operations and relationships: non-unit fractions, equivalent halves and quarters'), maths(3, 4, 'Numbers, operations and relationships: sharing that leads to fractions')],
  [
    pg(['Die heel en sy dele', 'The whole and its parts'], ['2 helftes maak 1 heel. 3 derdes maak 1 heel. 4 kwarte maak 1 heel. Alle dele saam is die heel.', '2 halves make 1 whole. 3 thirds make 1 whole. 4 quarters make 1 whole. All the parts together are the whole.'], undefined, undefined, D(WHOLE, [part('w', 200, 65, ['Een heel', 'One whole'], ['Die hele reep.', 'The whole bar.']), part('h', 120, 135, ['’n Helfte', 'A half'], ['1/2 is gelyk aan 2/4.', '1/2 is equal to 2/4.']), part('q', 120, 205, ['Twee kwarte', 'Two quarters'], ['2/4 is dieselfde as 1/2.', '2/4 is the same as 1/2.'])])),
    pg(['Helfte is twee kwarte', 'A half is two quarters'], ['’n Helfte en twee kwarte is dieselfde deel. 1/2 = 2/4. Vier kwarte is 4/4 en dit is 1 heel.', 'A half and two quarters are the same amount. 1/2 = 2/4. Four quarters are 4/4 and that is 1 whole.'], 'pie'),
    pg(['Meer as een deel', 'More than one part'], ['3/4 is drie kwarte. Die teller sê hoeveel dele. Die noemer sê in hoeveel gelyke dele die heel verdeel is.', '3/4 is three quarters. The top number says how many parts. The bottom number says into how many equal parts the whole is cut.'], 'pizza'),
    pg(['Deel gee breuke', 'Sharing gives fractions'], ['3 pizzas word onder 4 kinders gedeel. Elke kind kry 3/4 van ’n pizza.', '3 pizzas are shared among 4 children. Each child gets 3/4 of a pizza.'], 'pizza'),
  ],
  [
    A(1, ['Hoeveel helftes maak ’n heel?', 'How many halves make a whole?'], '2', ['1', '3', '4'], ['1/2 + 1/2 = 1.', '1/2 + 1/2 = 1.']),
    A(1, ['Hoeveel kwarte maak ’n heel?', 'How many quarters make a whole?'], '4', ['2', '3', '8'], ['4/4 = 1.', '4/4 = 1.']),
    A(1, ['Hoeveel derdes maak ’n heel?', 'How many thirds make a whole?'], '3', ['2', '4', '6'], ['3/3 = 1.', '3/3 = 1.']),
    A(1, ['Hoe skryf ons “drie kwarte”?', 'How do we write “three quarters”?'], '3/4', ['4/3', '1/4', '3/3'], ['3 van 4 dele.', '3 of 4 parts.']),
    A(2, ['1/2 is dieselfde as …', '1/2 is the same as …'], '2/4', ['1/4', '3/4', '4/2'], ['’n Helfte is 2 kwarte.', 'A half is 2 quarters.']),
    A(2, ['2/4 is dieselfde as …', '2/4 is the same as …'], ['’n helfte', 'a half'], [['’n kwart', 'a quarter'], ['’n heel', 'a whole'], ['’n derde', 'a third']], ['2/4 = 1/2.', '2/4 = 1/2.']),
    A(2, ['In 3/4, wat is die noemer?', 'In 3/4, what is the denominator (bottom number)?'], '4', ['3', '7', '1'], ['Die onderste getal.', 'The bottom number.']),
    A(2, ['4/4 is dieselfde as …', '4/4 is the same as …'], ['1 heel', '1 whole'], [['’n helfte', 'a half'], ['’n kwart', 'a quarter'], ['0', '0']], ['Alle 4 dele.', 'All 4 parts.']),
    A(2, ['Pizza in 4 dele. Jy eet 3. Jy het geëet …', 'A pizza in 4 parts. You eat 3. You have eaten …'], '3/4', ['1/4', '3/3', '4/3'], ['3 van 4.', '3 of 4.'], 'pizza'),
    A(3, ['Pizza in 4 dele. Jy eet 3. Wat bly oor?', 'A pizza in 4 parts. You eat 3. What is left?'], '1/4', ['3/4', '1/3', '1/2'], ['4/4 − 3/4 = 1/4.', '4/4 − 3/4 = 1/4.']),
    A(3, ['Watter is groter: 1/2 of 1/4?', 'Which is bigger: 1/2 or 1/4?'], '1/2', ['1/4', ['ewe groot', 'the same'], '1/8'], ['Min dele, groot dele.', 'Few parts, big parts.']),
    A(3, ['1/8 is kleiner as 1/4. Hoekom?', '1/8 is smaller than 1/4. Why?'], ['meer dele, kleiner dele', 'more parts, smaller parts'], [['8 is kleiner as 4', '8 is smaller than 4'], ['dit is dieselfde', 'it is the same'], ['4 is kleiner', '4 is smaller']], ['Meer dele, kleiner dele.', 'More parts, smaller parts.']),
    A(3, ['Hoeveel agstes maak ’n heel?', 'How many eighths make a whole?'], '8', ['2', '4', '6'], ['8/8 = 1.', '8/8 = 1.']),
    A(3, ['3 pizzas onder 4 kinders. Elkeen kry …', '3 pizzas among 4 children. Each gets …'], '3/4', ['1/4', '4/3', '1/2'], ['Elke pizza in 4 gesny. Elkeen kry 3 kwarte.', 'Each pizza cut in 4. Each child gets 3 quarters.'], 'pizza'),
    A(4, ['1/2 + 1/4 = ?', '1/2 + 1/4 = ?'], '3/4', ['2/6', '1/6', '1/2'], ['2/4 + 1/4 = 3/4.', '2/4 + 1/4 = 3/4.']),
    A(4, ['Watter breuk is dieselfde as ’n helfte: 2/4 of 3/4?', 'Which fraction is the same as a half: 2/4 or 3/4?'], '2/4', ['3/4', '1/4', '4/4'], ['2 van 4 is die helfte.', '2 of 4 is half.']),
    A(4, ['6 gelyke dele. 3 is geverf. Hoe is dit?', '6 equal parts. 3 are painted. What is the fraction?'], '3/6', ['6/3', '1/6', '3/3'], ['3 van 6, ook ’n helfte.', '3 of 6, also a half.']),
    A(5, ['Watter is die meeste: 1/2, 3/8 of 1/4 van dieselfde koek?', 'Which is the most: 1/2, 3/8 or 1/4 of the same cake?'], '1/2', ['3/8', '1/4', ['ewe veel', 'the same']], ['1/2 = 4/8 is groter as 3/8.', '1/2 = 4/8 is bigger than 3/8.']),
    A(1, ['Een van twee gelyke dele is …', 'One of two equal parts is …'], '1/2', ['2/1', '1/4', '1/3'], ['Een helfte.', 'One half.']),
  ],
);
void GRN;
void ORG;
void PINK;
void line;

export const UNITS_MATHS54: Unit[] = [U1, U2, U3, U4, U5];
