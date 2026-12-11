// Deep course "maths", coverage gap units for Grade 1 (ages 6–8), part 1: story sums, number sentences,
// sorting and picture graphs, informal length, informal mass and capacity.
import { A, D, GRN, BLUE, ORG, PINK, YEL, circ, ell, line, maths, numberLine, part, pg, poly, rect, unit } from './fp50kit';
import type { Unit } from './kit';

// ---------------------------------------------------------------- story sums
const NL_HOP = numberLine(0, 10, [3, 8]);
const PICTO = (() => {
  let s = '';
  const rows: Array<[number, string]> = [[3, ORG], [5, BLUE], [2, GRN]];
  rows.forEach(([n, c], r) => {
    s += rect(30, 50 + r * 75, 340, 56, '#fffdf2', 'rx="8"');
    for (let i = 0; i < n; i++) s += circ(65 + i * 56, 78 + r * 75, 20, c);
  });
  return s;
})();
const SORT_SVG = (() => {
  let s = rect(20, 60, 170, 180, '#ffe3e3', 'rx="12"') + rect(210, 60, 170, 180, BLUE, 'rx="12"');
  [[60, 110], [120, 110], [90, 170], [150, 190], [60, 210]].forEach(([x, y]) => (s += circ(x, y, 18, '#e8574a')));
  [[250, 110], [320, 110], [280, 170], [345, 190]].forEach(([x, y]) => (s += circ(x, y, 18, '#4a86e8')));
  return s;
})();
const BLOCKS = (() => {
  let s = rect(40, 70, 6 * 50, 34, '#ffd24d') + poly('340,70 366,87 340,104', '#f3d9b1') + rect(18, 70, 22, 34, PINK);
  for (let i = 0; i < 6; i++) s += rect(40 + i * 50, 150, 50, 50, i % 2 ? GRN : BLUE);
  s += line(40, 50, 40, 230, 'stroke="#e0453a" stroke-width="3" stroke-dasharray="6 5"');
  return s;
})();
const BALANCE = (() => {
  let s = poly('200,250 170,250 200,130 230,250', '#d9c4a0');
  s += line(70, 110, 330, 150, 'stroke-width="6" stroke-linecap="round"');
  s += circ(200, 130, 9, '#ffd24d');
  s += line(70, 110, 55, 170) + line(70, 110, 105, 170) + line(330, 150, 295, 210) + line(330, 150, 365, 210);
  s += path0(40, 170, 90) + path0(280, 210, 90);
  s += circ(80, 150, 14, '#ffd24d') + circ(330, 180, 30, '#e8574a');
  return s;
})();
function path0(x: number, y: number, w: number) {
  return `<path d="M${x} ${y} h${w} l-12 22 h-${w - 24} z" fill="#cfe8ff" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`;
}

const U1: Unit = unit(
  'maths-g1-story-sums',
  ['Storiesomme', 'Story sums'],
  ['Wat gebeur in die storie?', 'What happens in the story?'],
  'open-book',
  [maths(1, 1, 'Numbers, operations and relationships: problem solving with addition and subtraction'), maths(1, 4, 'Numbers, operations and relationships: add and subtract to 20 in contexts')],
  [
    pg(['Bymekaar sit', 'Putting together'], ['3 voëls sit op ’n tak. 2 kom nog. Nou is daar 5 voëls. 3 + 2 = 5.', '3 birds sit on a branch. 2 more come. Now there are 5 birds. 3 + 2 = 5.'], 'bird', ['Optel is bymekaar sit.', 'Adding is putting together.']),
    pg(['Wegvat', 'Taking away'], ['7 appels. ’n Kind eet 3. Daar bly 4 oor. 7 − 3 = 4.', '7 apples. A child eats 3. There are 4 left. 7 − 3 = 4.'], 'red-apple'),
    pg(['Hoeveel meer?', 'How many more?'], ['Sipho het 9 albasters. Thandi het 6. Sipho het 3 meer. 9 − 6 = 3.', 'Sipho has 9 marbles. Thandi has 6. Sipho has 3 more. 9 − 6 = 3.'], 'crystal-ball'),
    pg(['Teken die storie', 'Draw the story'], ['Teken eers die storie. Maak kolletjies. Tel hulle. Skryf dan die som.', 'First draw the story. Make dots. Count them. Then write the sum.'], 'pencil', ['Jy kan ook op ’n getallelyn spring.', 'You can also hop on a number line.']),
  ],
  [
    A(1, ['3 eende swem. 2 kom nog. Hoeveel eende?', '3 ducks swim. 2 more come. How many ducks?'], '5', ['1', '4', '6'], ['3 + 2 = 5.', '3 + 2 = 5.'], 'duck'),
    A(1, ['7 appels. 3 word geëet. Hoeveel bly oor?', '7 apples. 3 are eaten. How many are left?'], '4', ['10', '3', '5'], ['7 − 3 = 4.', '7 − 3 = 4.'], 'red-apple'),
    A(1, ['Mia het 4 lekkers. Ben het 6. Wie het meer?', 'Mia has 4 sweets. Ben has 6. Who has more?'], ['Ben', 'Ben'], [['Mia', 'Mia'], ['Ewe veel', 'The same'], ['Niemand', 'Nobody']], ['6 is meer as 4.', '6 is more than 4.'], 'candy'),
    A(1, ['5 voëls. 2 vlieg weg. Watter som pas?', '5 birds. 2 fly away. Which sum fits?'], '5 − 2', ['5 + 2', '2 + 3', '5 + 3'], ['Weggaan is aftrek.', 'Flying away is taking away.'], 'bird'),
    A(2, ['6 rooi en 5 blou ballonne. Hoeveel altesaam?', '6 red and 5 blue balloons. How many altogether?'], '11', ['10', '12', '9'], ['6 + 5 = 11.', '6 + 5 = 11.'], 'balloon'),
    A(2, ['12 kinders. 4 gaan huis toe. Hoeveel bly?', '12 children. 4 go home. How many stay?'], '8', ['16', '7', '9'], ['12 − 4 = 8.', '12 − 4 = 8.']),
    A(2, ['Zola het 8 stickers. Ouma gee 5. Hoeveel nou?', 'Zola has 8 stickers. Gran gives 5. How many now?'], '13', ['3', '12', '14'], ['8 + 5 = 13.', '8 + 5 = 13.'], 'star'),
    A(2, ['9 karre. 6 is rooi. Hoeveel is nie rooi nie?', '9 cars. 6 are red. How many are not red?'], '3', ['15', '4', '2'], ['9 − 6 = 3.', '9 − 6 = 3.'], 'automobile'),
    A(2, ['Sam het 10 albasters. Lee het 7. Hoeveel meer het Sam?', 'Sam has 10 marbles. Lee has 7. How many more has Sam?'], '3', ['17', '4', '2'], ['10 − 7 = 3.', '10 − 7 = 3.']),
    A(3, ['14 pruime. 6 word geëet. Hoeveel bly oor?', '14 plums. 6 are eaten. How many are left?'], '8', ['20', '7', '9'], ['14 − 6 = 8.', '14 − 6 = 8.']),
    A(3, ['Nandi het 7 krale. Nou het sy 12. Hoeveel het sy gekry?', 'Nandi has 7 beads. Now she has 12. How many did she get?'], '5', ['19', '4', '6'], ['7 + 5 = 12.', '7 + 5 = 12.']),
    A(3, ['Jo gee 4 weg. Hy het 9 oor. Hoeveel het hy gehad?', 'Jo gives away 4. He has 9 left. How many did he have?'], '13', ['5', '12', '14'], ['9 + 4 = 13.', '9 + 4 = 13.']),
    A(3, ['’n Bus het 8 kinders. 7 klim in. Hoeveel nou?', 'A bus has 8 children. 7 get on. How many now?'], '15', ['1', '14', '16'], ['8 + 7 = 15.', '8 + 7 = 15.'], 'bus'),
    A(3, ['9 voëls sit daar. Watter einde pas by 9 + 4?', '9 birds sit there. Which ending fits 9 + 4?'], ['4 kom nog', '4 more come'], [['4 vlieg weg', '4 fly away'], ['9 vlieg weg', '9 fly away'], ['4 slaap', '4 sleep']], ['Kom nog is optel.', 'More come means add.'], 'bird'),
    A(3, ['Sue het 15 lekkers. Tom het 9. Hoeveel minder het Tom?', 'Sue has 15 sweets. Tom has 9. How many fewer has Tom?'], '6', ['24', '5', '7'], ['15 − 9 = 6.', '15 − 9 = 6.']),
    A(4, ['6 boeke op een rak, 8 op ’n ander. 5 word gevat. Hoeveel bly?', '6 books on one shelf, 8 on another. 5 are taken. How many are left?'], '9', ['14', '19', '8'], ['6 + 8 = 14, 14 − 5 = 9.', '6 + 8 = 14, 14 − 5 = 9.'], 'books'),
    A(4, ['Lebo het 7. Ma gee 6. Sy verloor 4. Hoeveel nou?', 'Lebo has 7. Mum gives 6. She loses 4. How many now?'], '9', ['13', '17', '3'], ['7 + 6 = 13, 13 − 4 = 9.', '7 + 6 = 13, 13 − 4 = 9.']),
    A(4, ['Dan het 5 kaarte meer as Eve. Eve het 9. Hoeveel het Dan?', 'Dan has 5 more cards than Eve. Eve has 9. How many has Dan?'], '14', ['4', '13', '15'], ['9 + 5 = 14.', '9 + 5 = 14.']),
    A(5, ['16 kinders is in die saal. 7 is seuns. Hoeveel is meisies?', '16 children are in the hall. 7 are boys. How many are girls?'], '9', ['23', '8', '10'], ['16 − 7 = 9.', '16 − 7 = 9.']),
  ],
);

// ---------------------------------------------------------------- number sentences
const U2: Unit = unit(
  'maths-g1-number-sentences',
  ['Getalsinne', 'Number sentences'],
  ['Skryf die som en vind die ontbrekende getal', 'Write the sum and find the missing number'],
  'writing-hand',
  [maths(1, 3, 'Numbers, operations and relationships: number sentences'), maths(1, 4, 'Numbers, operations and relationships: relationship between addition and subtraction')],
  [
    pg(['Die is-gelyk-aan-teken', 'The equals sign'], ['Die = beteken: dieselfde as. 3 + 2 = 5. Albei kante is dieselfde.', 'The = means: the same as. 3 + 2 = 5. Both sides are the same.'], 'balance-scale', ['5 = 5 is ook ’n getalsin.', '5 = 5 is also a number sentence.']),
    pg(['Skryf die storie', 'Write the story'], ['5 voëls. 2 vlieg weg. Ons skryf 5 − 2 = 3.', '5 birds. 2 fly away. We write 5 − 2 = 3.'], 'memo'),
    pg(['Die ontbrekende getal', 'The missing number'], ['3 + __ = 8. Spring van 3 tot 8: dit is 5 treë. Die ontbrekende getal is 5.', '3 + __ = 8. Hop from 3 to 8: that is 5 hops. The missing number is 5.'], undefined, undefined, D(NL_HOP.svg, [part('s', 62, 170, ['Begin: 3', 'Start: 3'], ['Ons begin by 3.', 'We start at 3.']), part('e', 258, 170, ['Einde: 8', 'End: 8'], ['Ons wil by 8 uitkom.', 'We want to land on 8.']), part('h', 160, 105, ['5 spronge', '5 hops'], ['3 + 5 = 8.', '3 + 5 = 8.'])])),
    pg(['Vriende: optel en aftrek', 'Friends: add and take away'], ['5 + 3 = 8. Dan is 8 − 3 = 5. Optel en aftrek is vriende.', '5 + 3 = 8. So 8 − 3 = 5. Adding and taking away are friends.'], 'handshake'),
  ],
  [
    A(1, ['4 + __ = 9', '4 + __ = 9'], '5', ['4', '6', '13'], ['4 + 5 = 9.', '4 + 5 = 9.']),
    A(1, ['8 − 3 = __', '8 − 3 = __'], '5', ['11', '4', '6'], ['8 − 3 = 5.', '8 − 3 = 5.']),
    A(1, ['Wat beteken =?', 'What does = mean?'], ['dieselfde as', 'the same as'], [['meer as', 'more than'], ['trek af', 'take away'], ['minder as', 'less than']], ['Albei kante is gelyk.', 'Both sides are equal.']),
    A(1, ['__ + 2 = 7', '__ + 2 = 7'], '5', ['9', '4', '6'], ['5 + 2 = 7.', '5 + 2 = 7.']),
    A(2, ['10 − __ = 6', '10 − __ = 6'], '4', ['16', '3', '5'], ['10 − 4 = 6.', '10 − 4 = 6.']),
    A(2, ['6 __ 2 = 8. Watter teken?', '6 __ 2 = 8. Which sign?'], '+', ['−', '=', '<'], ['6 + 2 = 8.', '6 + 2 = 8.']),
    A(2, ['Watter een is waar?', 'Which one is true?'], '3 + 4 = 7', ['3 + 4 = 6', '3 + 4 = 8', '3 + 4 = 1'], ['3 + 4 is 7.', '3 + 4 is 7.']),
    A(2, ['7 + __ = 12', '7 + __ = 12'], '5', ['19', '4', '6'], ['7 + 5 = 12.', '7 + 5 = 12.']),
    A(2, ['__ − 4 = 5', '__ − 4 = 5'], '9', ['1', '8', '10'], ['9 − 4 = 5.', '9 − 4 = 5.']),
    A(3, ['5 + 4 = 3 + __', '5 + 4 = 3 + __'], '6', ['9', '5', '7'], ['Albei kante is 9.', 'Both sides are 9.']),
    A(3, ['9 + 3 = 12. Dan is 12 − 3 = __', '9 + 3 = 12. So 12 − 3 = __'], '9', ['3', '15', '8'], ['Aftrek maak dit ongedaan.', 'Taking away undoes adding.']),
    A(3, ['14 − __ = 9', '14 − __ = 9'], '5', ['23', '4', '6'], ['14 − 5 = 9.', '14 − 5 = 9.']),
    A(3, ['Watter som het die antwoord 10?', 'Which sum has the answer 10?'], '6 + 4', ['6 + 3', '7 + 4', '5 + 4'], ['6 + 4 = 10.', '6 + 4 = 10.']),
    A(3, ['8 + 5 = __ + 8', '8 + 5 = __ + 8'], '5', ['8', '13', '3'], ['Die volgorde maak nie saak nie.', 'The order does not matter.']),
    A(3, ['Jy het 6 + __ = 15. Wat ontbreek?', 'You have 6 + __ = 15. What is missing?'], '9', ['21', '8', '10'], ['6 + 9 = 15.', '6 + 9 = 15.']),
    A(4, ['16 − 7 = __', '16 − 7 = __'], '9', ['23', '8', '10'], ['16 − 7 = 9.', '16 − 7 = 9.']),
    A(4, ['Wat is waar as 8 + 7 = 15?', 'What is true if 8 + 7 = 15?'], '15 − 7 = 8', ['15 − 7 = 7', '15 + 7 = 8', '15 − 8 = 8'], ['Aftrek keer terug na 8.', 'Taking away brings us back to 8.']),
    A(4, ['__ + __ = 10. Watter paar pas?', '__ + __ = 10. Which pair fits?'], ['7 en 3', '7 and 3'], [['7 en 4', '7 and 4'], ['6 en 3', '6 and 3'], ['8 en 3', '8 and 3']], ['7 + 3 = 10.', '7 + 3 = 10.']),
    A(5, ['9 + __ = 20 − 4', '9 + __ = 20 − 4'], '7', ['11', '6', '8'], ['20 − 4 = 16 en 9 + 7 = 16.', '20 − 4 = 16 and 9 + 7 = 16.']),
  ],
);

// ---------------------------------------------------------------- sort and picture graphs
const U3: Unit = unit(
  'maths-g1-sort-and-pictograms',
  ['Sorteer en prentegrafiek', 'Sort and picture graph'],
  ['Sorteer, tel en vergelyk', 'Sort, count and compare'],
  'bar-chart',
  [maths(1, 1, 'Data handling: collect and sort objects'), maths(1, 2, 'Data handling: pictograms'), maths(1, 4, 'Data handling: analyse data from displays')],
  [
    pg(['Sorteer volgens ’n reël', 'Sort by a rule'], ['Ons sorteer dinge. Alle rooi dinge saam. Alle blou dinge saam. Die reël sê hoe.', 'We sort things. All red things together. All blue things together. The rule says how.'], undefined, undefined, D(SORT_SVG, [part('r', 100, 150, ['Rooi groep', 'Red group'], ['5 rooi kolle.', '5 red dots.']), part('b', 295, 150, ['Blou groep', 'Blue group'], ['4 blou kolle.', '4 blue dots.']), part('m', 195, 40, ['Die reël', 'The rule'], ['Sorteer volgens kleur.', 'Sort by colour.'])])),
    pg(['Prentegrafiek', 'Picture graph'], ['’n Prentegrafiek wys hoeveel. Een prentjie is een ding. Tel die prentjies in elke ry.', 'A picture graph shows how many. One picture is one thing. Count the pictures in each row.'], undefined, undefined, D(PICTO, [part('a', 120, 78, ['Ry 1: 3', 'Row 1: 3'], ['3 oranje kolle.', '3 orange dots.']), part('b', 120, 153, ['Ry 2: 5', 'Row 2: 5'], ['Die langste ry: die meeste.', 'The longest row: the most.']), part('c', 120, 228, ['Ry 3: 2', 'Row 3: 2'], ['Die kortste ry: die minste.', 'The shortest row: the fewest.'])])),
    pg(['Lees die grafiek', 'Read the graph'], ['Langste ry: die meeste. Kortste ry: die minste. Trek af om te wys hoeveel meer.', 'Longest row: the most. Shortest row: the fewest. Take away to find how many more.'], 'eyes'),
  ],
  [
    A(1, ['Rooi bal, rooi pet, blou skoen. Watter pas nie?', 'Red ball, red cap, blue shoe. Which does not fit?'], ['blou skoen', 'blue shoe'], [['rooi bal', 'red ball'], ['rooi pet', 'red cap'], ['almal pas', 'all fit']], ['Die reël is rooi.', 'The rule is red.']),
    A(1, ['Wat wys een prentjie in die grafiek?', 'What does one picture in the graph show?'], ['een ding', 'one thing'], [['twee dinge', 'two things'], ['tien dinge', 'ten things'], ['niks', 'nothing']], ['Een prentjie is een ding.', 'One picture is one thing.']),
    A(1, ['Appel, piesang, skoen. Watter is nie vrugte nie?', 'Apple, banana, shoe. Which is not fruit?'], ['skoen', 'shoe'], [['appel', 'apple'], ['piesang', 'banana'], ['almal is vrugte', 'all are fruit']], ['’n Skoen is nie vrugte nie.', 'A shoe is not fruit.'], 'mans-shoe'),
    A(1, ['Die langste ry in ’n grafiek wys die …', 'The longest row in a graph shows the …'], ['meeste', 'most'], [['minste', 'fewest'], ['niks', 'none'], ['helfte', 'half']], ['Lang ry is baie.', 'A long row is many.']),
    A(2, ['Katte 3, honde 6, visse 2. Wat is die meeste?', 'Cats 3, dogs 6, fish 2. Which is the most?'], ['honde', 'dogs'], [['katte', 'cats'], ['visse', 'fish'], ['ewe veel', 'all the same']], ['6 is die grootste.', '6 is the biggest.'], 'dog'),
    A(2, ['Katte 3, honde 6, visse 2. Wat is die minste?', 'Cats 3, dogs 6, fish 2. Which is the fewest?'], ['visse', 'fish'], [['honde', 'dogs'], ['katte', 'cats'], ['ewe veel', 'all the same']], ['2 is die kleinste.', '2 is the smallest.'], 'fish'),
    A(2, ['5 rooi en 4 blou knope. Hoeveel altesaam?', '5 red and 4 blue buttons. How many altogether?'], '9', ['1', '8', '10'], ['5 + 4 = 9.', '5 + 4 = 9.']),
    A(2, ['Hoe kan ons ballonne sorteer?', 'How can we sort balloons?'], ['volgens kleur', 'by colour'], [['volgens smaak', 'by taste'], ['volgens naam', 'by name'], ['volgens geluid', 'by sound']], ['Kleur kan ons sien.', 'We can see colour.'], 'balloon'),
    A(2, ['’n Ry het 4 prentjies. ’n Ander het 7. Watter ry is langer?', 'One row has 4 pictures. Another has 7. Which row is longer?'], ['die ry met 7', 'the row with 7'], [['die ry met 4', 'the row with 4'], ['hulle is ewe lank', 'they are equally long'], ['niemand weet', 'nobody knows']], ['7 is meer as 4.', '7 is more than 4.']),
    A(3, ['Katte 3, honde 6. Hoeveel meer honde as katte?', 'Cats 3, dogs 6. How many more dogs than cats?'], '3', ['9', '2', '4'], ['6 − 3 = 3.', '6 − 3 = 3.']),
    A(3, ['Katte 3, honde 6, visse 2. Hoeveel diere altesaam?', 'Cats 3, dogs 6, fish 2. How many animals altogether?'], '11', ['10', '12', '9'], ['3 + 6 + 2 = 11.', '3 + 6 + 2 = 11.']),
    A(3, ['Ses kinders hou van pizza, vyf van pap. Hoeveel meer hou van pizza?', 'Six children like pizza, five like pap. How many more like pizza?'], '1', ['11', '2', '0'], ['6 − 5 = 1.', '6 − 5 = 1.']),
    A(3, ['Hoeveel soorte is daar: appel, appel, peer, piesang?', 'How many kinds are there: apple, apple, pear, banana?'], '3', ['4', '2', '1'], ['Appel, peer, piesang.', 'Apple, pear, banana.'], 'pear'),
    A(3, ['Ons sorteer vorms. 4 sirkels, 3 vierkante. Hoeveel vorms?', 'We sort shapes. 4 circles, 3 squares. How many shapes?'], '7', ['1', '6', '8'], ['4 + 3 = 7.', '4 + 3 = 7.']),
    A(4, ['Rye: 2, 5, 4. Hoeveel kinders altesaam?', 'Rows: 2, 5, 4. How many children altogether?'], '11', ['9', '12', '10'], ['2 + 5 + 4 = 11.', '2 + 5 + 4 = 11.']),
    A(4, ['Een ry het 8 prentjies, die ander 3. Hoeveel meer in die eerste?', 'One row has 8 pictures, the other 3. How many more in the first?'], '5', ['11', '4', '6'], ['8 − 3 = 5.', '8 − 3 = 5.']),
    A(4, ['Ons vra 10 kinders. 6 kies rooi. Hoeveel kies ’n ander kleur?', 'We ask 10 children. 6 choose red. How many choose another colour?'], '4', ['16', '3', '5'], ['10 − 6 = 4.', '10 − 6 = 4.']),
    A(5, ['Rye van 6, 3 en 5. Die eerste ry kry 2 meer. Wat is nou die langste ry?', 'Rows of 6, 3 and 5. The first row gets 2 more. What is the longest row now?'], '8', ['6', '5', '10'], ['6 + 2 = 8.', '6 + 2 = 8.']),
  ],
);

// ---------------------------------------------------------------- length, informal
const U4: Unit = unit(
  'maths-g1-length-informal',
  ['Lengte met handspanne en treë', 'Length with hand spans and steps'],
  ['Meet met jou hande en voete', 'Measure with your hands and feet'],
  'straight-ruler',
  [maths(1, 2, 'Measurement: length (informal units)'), maths(1, 1, 'Measurement: compare length')],
  [
    pg(['Langer en korter', 'Longer and shorter'], ['Sit twee dinge langs mekaar. Begin by dieselfde lyn. Die een is langer. Die ander is korter.', 'Put two things side by side. Start at the same line. One is longer. The other is shorter.'], 'snake'),
    pg(['Meet met blokkies', 'Measure with blocks'], ['Die potlood is 6 blokkies lank. Begin by die streep. Los geen spasie nie.', 'The pencil is 6 blocks long. Start at the line. Leave no gaps.'], undefined, undefined, D(BLOCKS, [part('s', 40, 50, ['Begin', 'Start'], ['Begin by die rooi streep.', 'Start at the red line.']), part('p', 190, 87, ['Potlood', 'Pencil'], ['6 blokkies lank.', '6 blocks long.']), part('b', 190, 175, ['6 blokkies', '6 blocks'], ['Alle blokkies is ewe groot.', 'All blocks are the same size.'])])),
    pg(['Handspanne en treë', 'Hand spans and steps'], ['Jy kan met jou hand meet. Of met treë. Tel hoeveel. My tafel is 5 handspanne lank.', 'You can measure with your hand. Or with steps. Count how many. My table is 5 hand spans long.'], 'raised-hand'),
    pg(['Elkeen is anders', 'Everyone is different'], ['Groot en klein hande kry nie dieselfde getal nie. ’n Klein hand gee meer handspanne.', 'Big and small hands do not give the same number. A small hand gives more spans.'], 'footprints', ['Gebruik dieselfde maat vir alles.', 'Use the same unit for everything.']),
  ],
  [
    A(1, ['Wat is langer: ’n bus of ’n potlood?', 'What is longer: a bus or a pencil?'], ['’n bus', 'a bus'], [['’n potlood', 'a pencil'], ['ewe lank', 'the same'], ['’n kryt', 'a crayon']], ['’n Bus is baie lank.', 'A bus is very long.'], 'bus'),
    A(1, ['Waar begin ons meet?', 'Where do we start to measure?'], ['by die begin', 'at the start'], [['in die middel', 'in the middle'], ['by die einde', 'at the end'], ['enige plek', 'anywhere']], ['Begin by dieselfde lyn.', 'Start at the same line.']),
    A(1, ['’n Kort tou en ’n lang slang. Wat is korter?', 'A short rope and a long snake. Which is shorter?'], ['die tou', 'the rope'], [['die slang', 'the snake'], ['ewe lank', 'the same'], ['geen een', 'neither']], ['Die kort een is korter.', 'The short one is shorter.'], 'snake'),
    A(1, ['Waarmee kan jy meet?', 'What can you measure with?'], ['handspanne', 'hand spans'], [['kleure en klanke', 'colours and sounds'], ['geluide', 'noises'], ['geure', 'smells']], ['’n Hand kan lengte meet.', 'A hand can measure length.'], 'raised-hand'),
    A(2, ['Potlood: 6 blokkies. Skoen: 4 blokkies. Wat is langer?', 'Pencil: 6 blocks. Shoe: 4 blocks. Which is longer?'], ['die potlood', 'the pencil'], [['die skoen', 'the shoe'], ['ewe lank', 'the same'], ['weet nie', 'no one knows']], ['6 is meer as 4.', '6 is more than 4.'], 'pencil'),
    A(2, ['Tafel: 5 handspanne. Hoeveel is dit as ek nog 2 span byvoeg?', 'Table: 5 hand spans. How many is 5 spans and 2 more?'], '7', ['3', '6', '8'], ['5 + 2 = 7.', '5 + 2 = 7.']),
    A(2, ['Meet ons met blokkies, moet hulle …', 'When we measure with blocks, the blocks must be …'], ['ewe groot', 'the same size'], [['almal anders', 'all different'], ['rooi', 'red'], ['nat', 'wet']], ['Gelyke maat gee ’n regte antwoord.', 'Equal units give a fair answer.']),
    A(2, ['Wat is die langste: 3, 7 of 5 treë?', 'Which is the longest: 3, 7 or 5 steps?'], ['7 treë', '7 steps'], [['3 treë', '3 steps'], ['5 treë', '5 steps'], ['ewe lank', 'all the same']], ['7 is die grootste.', '7 is the biggest.']),
    A(2, ['Wat doen ons as daar spasie tussen blokkies is?', 'What happens if there are gaps between blocks?'], ['dis verkeerd', 'it is wrong'], [['dit is reg', 'it is right'], ['dit is blou', 'it is blue'], ['dit maak nie saak nie', 'it does not matter']], ['Geen spasies nie.', 'No gaps.']),
    A(3, ['Ek meet ’n boek: 4 handspanne. Jy het ’n groter hand. Kry jy meer of minder?', 'I measure a book: 4 hand spans. You have a bigger hand. Do you get more or fewer?'], ['minder', 'fewer'], [['meer', 'more'], ['ewe veel', 'the same'], ['baie meer', 'a lot more']], ['’n Groter span dek meer.', 'A bigger span covers more.']),
    A(3, ['Vier kinders se treë: 3, 4, 5, 6. Wie het die langste pad?', 'Four children’s steps: 3, 4, 5, 6. Who has the longest path?'], ['die een met 6', 'the one with 6'], [['die een met 3', 'the one with 3'], ['die een met 4', 'the one with 4'], ['ewe lank', 'all the same']], ['6 is die grootste.', '6 is the biggest.']),
    A(3, ['Slang A is 8 blokkies. Slang B is 5. Hoeveel langer is A?', 'Snake A is 8 blocks. Snake B is 5. How much longer is A?'], '3', ['13', '2', '4'], ['8 − 5 = 3.', '8 − 5 = 3.']),
    A(3, ['Orden van kortste na langste: 9, 4, 6', 'Order from shortest to longest: 9, 4, 6'], '4, 6, 9', ['9, 6, 4', '6, 4, 9', '4, 9, 6'], ['Begin by die kleinste.', 'Start with the smallest.']),
    A(3, ['Potlood A: 7 blokkies. Potlood B: 7 blokkies. Hulle is …', 'Pencil A: 7 blocks. Pencil B: 7 blocks. They are …'], ['ewe lank', 'the same'], [['A is langer', 'A is longer'], ['B is langer', 'B is longer'], ['A is korter', 'A is shorter']], ['7 en 7 is dieselfde.', '7 and 7 are the same.']),
    A(4, ['’n Rooi lint is 6 span. ’n Blou lint is 3 span langer. Hoe lank is die blou?', 'A red ribbon is 6 spans. A blue ribbon is 3 spans longer. How long is the blue one?'], '9', ['3', '8', '10'], ['6 + 3 = 9.', '6 + 3 = 9.']),
    A(4, ['Die klas is 12 treë breed. Jy het 5 gestap. Hoeveel treë nog?', 'The class is 12 steps wide. You walked 5. How many steps more?'], '7', ['17', '6', '8'], ['12 − 5 = 7.', '12 − 5 = 7.'], 'footprints'),
    A(4, ['Ek gebruik my voet. Jy gebruik ’n potlood. Hoekom kry ons ander antwoorde?', 'I use my foot. You use a pencil. Why do we get different answers?'], ['ons mate verskil', 'our units differ'], [['ons is nie mooi nie', 'we are not nice'], ['die tafel verander', 'the table changes'], ['dit is ’n towerspreuk', 'it is magic']], ['’n Voet en ’n potlood is nie ewe lank nie.', 'A foot and a pencil are not equally long.']),
    A(5, ['Pad A: 4 + 5 treë. Pad B: 12 treë. Watter pad is korter?', 'Path A: 4 + 5 steps. Path B: 12 steps. Which path is shorter?'], ['pad A', 'path A'], [['pad B', 'path B'], ['ewe lank', 'same length'], ['weet nie', 'cannot tell']], ['4 + 5 = 9, en 9 is minder as 12.', '4 + 5 = 9, and 9 is less than 12.']),
  ],
);

// ---------------------------------------------------------------- mass and capacity, informal
const U5: Unit = unit(
  'maths-g1-mass-capacity-informal',
  ['Swaar, lig, vol, leeg', 'Heavy, light, full, empty'],
  ['Weeg en vul met blokkies en koppies', 'Weigh and fill with blocks and cups'],
  'balance-scale',
  [maths(1, 3, 'Measurement: mass (informal units)'), maths(1, 3, 'Measurement: capacity (informal units)'), maths(1, 4, 'Measurement: compare mass and capacity')],
  [
    pg(['Die skaal', 'The balance'], ['Op ’n skaal sak die swaar kant. Die ligte kant gaan op. Gelyk? Dan is albei ewe swaar.', 'On a balance the heavy side goes down. The light side goes up. Level? Then both weigh the same.'], undefined, ['’n Olifant is baie swaar.', 'An elephant is very heavy.'], D(BALANCE, [part('h', 330, 180, ['Swaar kant', 'Heavy side'], ['Hierdie kant sak.', 'This side goes down.']), part('l', 80, 150, ['Ligte kant', 'Light side'], ['Hierdie kant gaan op.', 'This side goes up.']), part('f', 200, 130, ['Draaipunt', 'Pivot'], ['Die balk draai hier.', 'The beam turns here.'])])),
    pg(['Weeg met blokkies', 'Weigh with blocks'], ['Hoeveel blokkies weeg soveel soos ’n appel? Sit blokkies op die skaal tot dit gelyk is. Tel hulle.', 'How many blocks weigh as much as an apple? Add blocks to the balance until level. Count them.'], 'red-apple'),
    pg(['Vol en leeg', 'Full and empty'], ['’n Koppie kan vol wees of leeg. ’n Emmer hou meer as ’n koppie.', 'A cup can be full or empty. A bucket holds more than a cup.'], 'teacup-without-handle'),
    pg(['Tel koppies', 'Count cups'], ['Hoeveel koppies water vul die bottel? Gooi een koppie op ’n slag en tel. Die groter houer vat meer koppies.', 'How many cups of water fill the bottle? Pour one cup at a time and count. The bigger container takes more cups.'], 'droplet'),
  ],
  [
    A(1, ['Op ’n skaal sak die … kant.', 'On a balance the … side goes down.'], ['swaar', 'heavy'], [['ligte', 'light'], ['leë', 'empty'], ['kort', 'short']], ['Swaar sak.', 'Heavy goes down.']),
    A(1, ['Wat is swaarder: ’n olifant of ’n muis?', 'What is heavier: an elephant or a mouse?'], ['’n olifant', 'an elephant'], [['’n muis', 'a mouse'], ['ewe swaar', 'the same'], ['’n veer', 'a feather']], ['’n Olifant is baie swaar.', 'An elephant is very heavy.'], 'elephant'),
    A(1, ['’n Koppie is leeg. Wat beteken dit?', 'A cup is empty. What does that mean?'], ['niks binne', 'nothing inside'], [['dit is vol water', 'it is full of water'], ['dit is nat binne', 'it is wet inside'], ['dit is baie warm', 'it is very warm']], ['Leeg is niks binne nie.', 'Empty is nothing inside.']),
    A(1, ['Wat hou meer: ’n emmer of ’n koppie?', 'What holds more: a bucket or a cup?'], ['’n emmer', 'a bucket'], [['’n koppie', 'a cup'], ['ewe veel', 'the same'], ['’n lepel', 'a spoon']], ['’n Emmer is groot.', 'A bucket is big.'], 'bucket'),
    A(2, ['Die skaal is gelyk. Die twee kante is …', 'The balance is level. The two sides are …'], ['ewe swaar', 'equally heavy'], [['net een is swaar', 'only one is heavy'], ['albei is leeg', 'both are empty'], ['albei is lig', 'both are light']], ['Gelyk is dieselfde.', 'Level is the same.']),
    A(2, ['Een appel weeg 5 blokkies. Hoeveel blokkies weeg 5 en nog 3?', 'One apple weighs 5 blocks. How many blocks are 5 and 3 more?'], '8', ['2', '7', '9'], ['5 + 3 = 8.', '5 + 3 = 8.']),
    A(2, ['Bottel A vat 4 koppies. Bottel B vat 7. Watter vat meer?', 'Bottle A takes 4 cups. Bottle B takes 7. Which takes more?'], ['B', 'B'], [['A', 'A'], ['ewe veel', 'the same'], ['geen een', 'neither']], ['7 is meer as 4.', '7 is more than 4.']),
    A(2, ['Watter een is lig?', 'Which one is light?'], ['’n veer', 'a feather'], [['’n baksteen', 'a brick'], ['’n klip', 'a stone'], ['’n emmer sand', 'a bucket of sand']], ['’n Veer weeg amper niks.', 'A feather weighs almost nothing.'], 'feather'),
    A(2, ['Ons tel koppies om te weet hoeveel ’n bottel …', 'We count cups to find how much a bottle …'], ['hou', 'holds'], [['weeg', 'weighs'], ['kos', 'costs'], ['sing', 'sings']], ['Koppies meet hoeveel dit hou.', 'Cups measure how much it holds.']),
    A(3, ['Boek: 9 blokkies. Skoen: 6 blokkies. Hoeveel swaarder is die boek?', 'Book: 9 blocks. Shoe: 6 blocks. How much heavier is the book?'], '3', ['15', '2', '4'], ['9 − 6 = 3.', '9 − 6 = 3.']),
    A(3, ['Een kan vat 8 koppies. Een vat 5. Watter hou minder?', 'One jug takes 8 cups. One takes 5. Which holds less?'], ['die een met 5', 'the one with 5'], [['die een met 8', 'the one with 8'], ['ewe veel', 'the same'], ['weet nie', 'cannot tell']], ['5 is minder as 8.', '5 is less than 8.']),
    A(3, ['Sak A weeg 4 blokkies, sak B 6, sak C 5. Wat is die ligste?', 'Bag A weighs 4 blocks, bag B 6, bag C 5. Which is the lightest?'], ['sak A', 'bag A'], [['sak B', 'bag B'], ['sak C', 'bag C'], ['almal ewe', 'all the same']], ['4 is die kleinste.', '4 is the smallest.']),
    A(3, ['Orden van ligste na swaarste: 7, 2, 5', 'Order from lightest to heaviest: 7, 2, 5'], '2, 5, 7', ['7, 5, 2', '5, 2, 7', '2, 7, 5'], ['Begin by die kleinste.', 'Start with the smallest.']),
    A(3, ['Die bottel is 3 koppies vol. Ons voeg 4 koppies by. Hoeveel nou?', 'The bottle has 3 cups in it. We add 4 cups. How many now?'], '7', ['1', '6', '8'], ['3 + 4 = 7.', '3 + 4 = 7.']),
    A(4, ['’n Emmer vat 12 koppies. 5 is daarin. Hoeveel kan nog in?', 'A bucket holds 12 cups. 5 are in it. How many more fit?'], '7', ['17', '6', '8'], ['12 − 5 = 7.', '12 − 5 = 7.']),
    A(4, ['Die skaal sak links. Links is ’n sak sand. Regs is ’n sak blare. Wat is swaarder?', 'The balance goes down on the left. Left is a bag of sand. Right is a bag of leaves. Which is heavier?'], ['die sand', 'the sand'], [['die blare', 'the leaves'], ['ewe swaar', 'the same'], ['weet nie', 'cannot tell']], ['Die kant wat sak, is swaarder.', 'The side that goes down is heavier.']),
    A(4, ['Een bottel is half vol. Wat is waar?', 'A bottle is half full. What is true?'], ['daar is plek', 'it has room'], [['dit is leeg', 'it is empty'], ['dit is vol', 'it is full'], ['dit is lig', 'it is light']], ['Half vol het nog plek.', 'Half full still has room.']),
    A(5, ['Appel = 4 blokkies. Piesang = 3 blokkies. Hoeveel blokkies weeg 2 appels en ’n piesang?', 'Apple = 4 blocks. Banana = 3 blocks. How many blocks do 2 apples and a banana weigh?'], '11', ['7', '10', '12'], ['4 + 4 + 3 = 11.', '4 + 4 + 3 = 11.']),
  ],
);

export const UNITS_MATHS50: Unit[] = [U1, U2, U3, U4, U5];
void ell;
void YEL;
