// Deep course "maths", coverage gap units, part 2: Grade 1 flat shapes, views, shopping to R20, patterns around us;
// Grade 2 number words.
import { A, D, BLUE, GRN, ORG, PINK, YEL, circ, line, maths, part, pg, poly, rect, unit } from './fp50kit';
import type { Unit } from './kit';

const SHAPES = circ(80, 150, 55, BLUE) + poly('200,90 265,205 135,205', YEL) + rect(300, 105, 85, 85, GRN);
const HOUSE = rect(120, 150, 160, 110, ORG) + poly('100,150 200,70 300,150', PINK) + rect(180, 200, 40, 60, YEL) + circ(150, 185, 14, BLUE);
const COINS = circ(70, 120, 36, '#e8e0c0') + circ(160, 120, 30, '#d8d8d8') + circ(240, 120, 42, '#e6c46a') + rect(40, 195, 150, 70, GRN, 'rx="6"') + rect(210, 195, 150, 70, BLUE, 'rx="6"');
const HUNDRED = (() => {
  let s = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
    const n = r * 10 + c + 1;
    s += rect(30 + c * 34, 50 + r * 44, 34, 44, n % 5 === 0 ? ORG : '#fffdf2');
  }
  return s;
})();

// ================================================================= flat shapes: sides and corners
const U1: Unit = unit(
  'maths-g1-flat-shape-sides',
  ['Sirkel, driehoek, vierkant', 'Circle, triangle, square'],
  ['Ronde en reguit kante', 'Round sides and straight sides'],
  'red-triangle-pointed-up',
  [maths(1, 2, 'Space and shape: 2-D shapes (circles, triangles, squares)'), maths(1, 4, 'Space and shape: sort 2-D shapes by straight and round sides')],
  [
    pg(['Rond of reguit', 'Round or straight'], ['’n Sirkel het een ronde kant. Dit het geen hoeke nie. ’n Driehoek en ’n vierkant het reguit kante.', 'A circle has one round side. It has no corners. A triangle and a square have straight sides.'], undefined, ['’n Sirkel rol.', 'A circle rolls.'], D(SHAPES, [part('c', 80, 150, ['Sirkel', 'Circle'], ['Een ronde kant, geen hoeke.', 'One round side, no corners.']), part('t', 200, 170, ['Driehoek', 'Triangle'], ['3 reguit kante, 3 hoeke.', '3 straight sides, 3 corners.']), part('s', 342, 148, ['Vierkant', 'Square'], ['4 ewe lang kante, 4 hoeke.', '4 equal sides, 4 corners.'])])),
    pg(['Driehoek', 'Triangle'], ['’n Driehoek het 3 reguit kante en 3 hoeke. ’n Stuk kaas kan ’n driehoek wees.', 'A triangle has 3 straight sides and 3 corners. A piece of cheese can be a triangle.'], 'red-triangle-pointed-up'),
    pg(['Vierkant', 'Square'], ['’n Vierkant het 4 kante. Al die kante is ewe lank. Dit het 4 hoeke. ’n Venster kan ’n vierkant wees.', 'A square has 4 sides. All the sides are equally long. It has 4 corners. A window can be a square.'], 'blue-square'),
    pg(['Vorms in prente', 'Shapes in pictures'], ['Kyk na ’n huis. Die muur is ’n vierkant. Die dak is ’n driehoek. Die sirkel is die venster.', 'Look at a house. The wall is a square. The roof is a triangle. The circle is the window.'], undefined, undefined, D(HOUSE, [part('r', 200, 105, ['Dak', 'Roof'], ['’n Driehoek.', 'A triangle.']), part('w', 200, 205, ['Muur', 'Wall'], ['’n Vierkant.', 'A square.']), part('o', 150, 185, ['Venster', 'Window'], ['’n Sirkel.', 'A circle.'])])),
  ],
  [
    A(1, ['Hoeveel hoeke het ’n driehoek?', 'How many corners has a triangle?'], '3', ['2', '4', '0'], ['Drie hoeke.', 'Three corners.'], 'red-triangle-pointed-up'),
    A(1, ['Watter vorm het ’n ronde kant?', 'Which shape has a round side?'], ['sirkel', 'circle'], [['driehoek', 'triangle'], ['vierkant', 'square'], ['kruis', 'cross']], ['’n Sirkel is rond.', 'A circle is round.'], 'red-circle'),
    A(1, ['Hoeveel kante het ’n vierkant?', 'How many sides has a square?'], '4', ['3', '5', '2'], ['Vier ewe lang kante.', 'Four equal sides.'], 'blue-square'),
    A(1, ['Watter vorm het geen hoeke nie?', 'Which shape has no corners?'], ['sirkel', 'circle'], [['driehoek', 'triangle'], ['vierkant', 'square'], ['almal het hoeke', 'all have corners']], ['Rond het geen hoeke nie.', 'Round has no corners.']),
    A(2, ['’n Bord is rond. Watter vorm is dit?', 'A plate is round. Which shape is it?'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['reguit', 'straight']], ['Rond is ’n sirkel.', 'Round is a circle.'], 'fork-and-knife-with-plate'),
    A(2, ['Die dak van ’n huis is ’n …', 'The roof of a house is a …'], ['driehoek', 'triangle'], [['sirkel', 'circle'], ['vierkant', 'square'], ['reghoek', 'rectangle']], ['Drie reguit kante.', 'Three straight sides.'], 'house'),
    A(2, ['Reguit of rond? ’n Driehoek het … kante.', 'Straight or round? A triangle has … sides.'], ['reguit', 'straight'], [['ronde en glad', 'round and smooth'], ['geen', 'no'], ['krom', 'curved']], ['Reguit kante.', 'Straight sides.']),
    A(2, ['Watter een rol: sirkel of vierkant?', 'Which one rolls: circle or square?'], ['sirkel', 'circle'], [['vierkant', 'square'], ['albei', 'both'], ['geen een', 'neither']], ['Rond rol.', 'Round rolls.']),
    A(2, ['Watter een lyk soos ’n driehoek?', 'Which one looks like a triangle?'], ['’n dak', 'a roof'], [['’n bord', 'a plate'], ['’n venster', 'a window'], ['’n bal', 'a ball']], ['’n Dak het drie kante.', 'A roof has three sides.'], 'house'),
    A(3, ['Hoeveel hoeke het ’n vierkant en ’n driehoek saam?', 'How many corners do a square and a triangle have together?'], '7', ['6', '8', '12'], ['4 + 3 = 7.', '4 + 3 = 7.']),
    A(3, ['Watter vorm het 3 kante?', 'Which shape has 3 sides?'], ['driehoek', 'triangle'], [['vierkant', 'square'], ['sirkel', 'circle'], ['reghoek', 'rectangle']], ['3 kante: ’n driehoek.', '3 sides: a triangle.']),
    A(3, ['Alle kante ewe lank, 4 hoeke. Watter vorm?', 'All sides equal, 4 corners. Which shape?'], ['vierkant', 'square'], [['driehoek', 'triangle'], ['sirkel', 'circle'], ['reguit', 'a line']], ['’n Vierkant.', 'A square.']),
    A(3, ['Hoeveel reguit kante het ’n driehoek en ’n sirkel saam?', 'How many straight sides do a triangle and a circle have together?'], '3', ['4', '1', '7'], ['Die sirkel het geen reguit kante nie.', 'A circle has no straight sides.']),
    A(3, ['Die muur van ’n huis lyk soos ’n …', 'The wall of a house looks like a …'], ['vierkant', 'square'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['sterretjie', 'star']], ['Vier kante.', 'Four sides.']),
    A(4, ['Ek het 2 driehoeke en 1 vierkant. Hoeveel reguit kante?', 'I have 2 triangles and 1 square. How many straight sides?'], '10', ['12', '9', '8'], ['3 + 3 + 4 = 10.', '3 + 3 + 4 = 10.']),
    A(4, ['Wat is waar?', 'What is true?'], ['’n Sirkel het nul hoeke', 'A circle has no corners'], [['’n Driehoek het 4 hoeke', 'A triangle has 4 corners'], ['’n Vierkant is rond', 'A square is round'], ['’n Sirkel het 3 kante', 'A circle has 3 sides']], ['Rond het geen hoeke.', 'Round has no corners.']),
    A(4, ['Waarom rol ’n bal maklik?', 'Why does a ball roll easily?'], ['dit is rond', 'it is round'], [['dit is blou', 'it is blue'], ['dit het hoeke', 'it has corners'], ['dit is klein', 'it is small']], ['Rond rol.', 'Round rolls.'], 'soccer-ball'),
    A(5, ['Ek teken 3 vierkante. Hoeveel hoeke altesaam?', 'I draw 3 squares. How many corners altogether?'], '12', ['9', '7', '16'], ['4 + 4 + 4 = 12.', '4 + 4 + 4 = 12.']),
    A(1, ['Watter een het minder hoeke: driehoek of vierkant?', 'Which has fewer corners: triangle or square?'], ['driehoek', 'triangle'], [['vierkant', 'square'], ['ewe veel', 'the same'], ['sirkel', 'circle']], ['3 is minder as 4.', '3 is less than 4.']),
  ],
);

// ================================================================= different views
const U2: Unit = unit(
  'maths-g1-views-of-things',
  ['Kyk van ’n ander kant', 'Look from another side'],
  ['Een ding lyk anders van bo en van die kant', 'One thing looks different from above and from the side'],
  'eyes',
  [maths(1, 4, 'Space and shape: different views of the same object'), maths(1, 3, 'Space and shape: describe objects')],
  [
    pg(['Kyk van bo, voor en kant', 'Look from top, front and side'], ['Draai om ’n ding. Dit lyk anders van bo, van voor en van die kant. Dit is dieselfde ding.', 'Walk around a thing. It looks different from above, the front and the side. It is the same thing.'], 'eyes'),
    pg(['’n Bal', 'A ball'], ['’n Bal lyk altyd soos ’n sirkel. Van bo. Van voor. Van die kant.', 'A ball always looks like a circle. From above. From the front. From the side.'], 'soccer-ball'),
    pg(['’n Blik', 'A tin'], ['Van bo lyk ’n blik soos ’n sirkel. Van die kant lyk dit soos ’n reghoek. Dit het ’n langer vorm.', 'From above a tin looks like a circle. From the side it looks like a rectangle. It is a longer shape.'], 'canned-food'),
    pg(['’n Dobbelsteen', 'A dice'], ['Van bo lyk ’n dobbelsteen soos ’n vierkant. Van die kant ook. Al die kante is dieselfde.', 'From above a dice looks like a square. From the side too. All the sides are the same.'], 'game-die', ['Soek verskillende kante van jou koppie.', 'Look at your cup from different sides.']),
  ],
  [
    A(1, ['’n Bal van bo lyk soos ’n …', 'A ball from above looks like a …'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['lyn', 'line']], ['’n Bal is rond.', 'A ball is round.'], 'soccer-ball'),
    A(1, ['’n Blik van bo lyk soos ’n …', 'A tin from above looks like a …'], ['sirkel', 'circle'], [['driehoek', 'triangle'], ['vierkant', 'square'], ['ster', 'star']], ['Die bokant is rond.', 'The top is round.'], 'canned-food'),
    A(1, ['’n Dobbelsteen van bo lyk soos ’n …', 'A dice from above looks like a …'], ['vierkant', 'square'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['hart', 'heart']], ['Die bokant is ’n vierkant.', 'The top is a square.'], 'game-die'),
    A(1, ['Kyk ons van ’n ander kant, lyk dit …', 'If we look from another side, it looks …'], ['anders', 'different'], [['presies dieselfde', 'just the same'], ['nat', 'wet'], ['koud', 'cold']], ['Ons sien ’n ander kant.', 'We see another side.']),
    A(2, ['Wat lyk altyd soos ’n sirkel?', 'Which one always looks like a circle?'], ['’n bal', 'a ball'], [['’n boek', 'a book'], ['’n bakstean', 'a brick'], ['’n kis', 'a box']], ['Van elke kant is ’n bal rond.', 'A ball is round from every side.']),
    A(2, ['’n Blik van die kant lyk soos ’n …', 'A tin from the side looks like a …'], ['reghoek', 'rectangle'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['ster', 'star']], ['Die kant is plat en langer.', 'The side is flat and longer.'], 'canned-food'),
    A(2, ['Die voorkant van ’n huis het ’n dak. Watter vorm is die dak?', 'The front of a house has a roof. Which shape is the roof?'], ['driehoek', 'triangle'], [['sirkel', 'circle'], ['vierkant', 'square'], ['reghoek', 'rectangle']], ['Drie kante.', 'Three sides.'], 'house'),
    A(2, ['Wat sien jy as jy op ’n koppie neerkyk?', 'What do you see when you look down on a cup?'], ['’n sirkel', 'a circle'], [['’n driehoek', 'a triangle'], ['’n vierkant', 'a square'], ['niks', 'nothing']], ['Die bokant is rond.', 'The top is round.'], 'hot-beverage'),
    A(2, ['Hoeveel kante van ’n dobbelsteen lyk soos ’n vierkant?', 'How many sides of a dice look like a square?'], '6', ['4', '2', '1'], ['Alle ses kante.', 'All six sides.'], 'game-die'),
    A(3, ['Watter ding lyk soos ’n sirkel van bo EN van die kant?', 'Which thing looks like a circle from above AND from the side?'], ['’n bal', 'a ball'], [['’n blik', 'a tin'], ['’n boek', 'a book'], ['’n dobbelsteen', 'a dice']], ['Net ’n bal is van elke kant rond.', 'Only a ball is round from every side.']),
    A(3, ['Ek sien ’n sirkel van bo en ’n reghoek van die kant. Wat is dit?', 'I see a circle from above and a rectangle from the side. What is it?'], ['’n blik', 'a tin'], [['’n bal', 'a ball'], ['’n dobbelsteen', 'a dice'], ['’n piramide', 'a pyramid']], ['Dis soos ’n blik.', 'That fits a tin.']),
    A(3, ['Ek sien ’n vierkant van bo en van die kant. Wat is dit?', 'I see a square from above and from the side. What is it?'], ['’n dobbelsteen', 'a dice'], [['’n bal', 'a ball'], ['’n blik', 'a tin'], ['’n ys-roomkeël', 'an ice-cream cone']], ['Alle kante is vierkante.', 'All sides are squares.']),
    A(3, ['Dieselfde kas: voor ’n reghoek. Van bo ook ’n reghoek. Dit is ’n …', 'The same cupboard: front a rectangle. Top also a rectangle. It is a …'], ['kis', 'box'], [['bal', 'ball'], ['sirkel', 'circle'], ['blik', 'tin']], ['Reghoeke is plat kante.', 'Rectangles are flat sides.']),
    A(3, ['Wat is dieselfde van elke kant?', 'What is the same from every side?'], ['’n bal', 'a ball'], [['’n skoen', 'a shoe'], ['’n bus', 'a bus'], ['’n boek', 'a book']], ['Rond is gelyk.', 'Round is even.'], 'soccer-ball'),
    A(4, ['’n Ys-roomkeël van bo lyk soos ’n sirkel. Van die kant soos ’n …', 'An ice-cream cone from above looks like a circle. From the side like a …'], ['driehoek', 'triangle'], [['sirkel', 'circle'], ['vierkant', 'square'], ['reghoek', 'rectangle']], ['Dit word na bo smal.', 'It gets narrow at the end.'], 'soft-ice-cream'),
    A(4, ['Twee kinders sien dieselfde bal. Een sê sirkel. Die ander ook. Wie is reg?', 'Two children see the same ball. One says circle. The other too. Who is right?'], ['albei', 'both'], [['net een', 'only one'], ['niemand', 'nobody'], ['die bal lieg', 'the ball lies']], ['’n Bal is altyd rond.', 'A ball is always round.']),
    A(4, ['Kind A sien ’n sirkel. Kind B sien ’n reghoek. Dieselfde ding. Wat kan dit wees?', 'Child A sees a circle. Child B sees a rectangle. Same thing. What can it be?'], ['’n blik', 'a tin'], [['’n bal', 'a ball'], ['’n sterretjie', 'a star'], ['’n kring', 'a ring']], ['Een kant sirkel, die ander reghoek.', 'One side circle, the other rectangle.']),
    A(5, ['Watter ding lyk van bo soos ’n vierkant, maar van die kant soos ’n driehoek?', 'Which thing looks like a square from above, but like a triangle from the side?'], ['’n piramide', 'a pyramid'], [['’n groot bal', 'a big ball'], ['’n lang blik', 'a tall tin'], ['’n rooi dobbelsteen', 'a red dice']], ['’n Piramide het ’n vierkantige onderkant en driehoekige kante.', 'A pyramid has a square base and triangle sides.']),
  ],
);

// ================================================================= shopping to R20
const U3: Unit = unit(
  'maths-g1-shopping-r20',
  ['Koop met geld', 'Shopping with money'],
  ['Betaal en kry kleingeld tot R20', 'Pay and get change up to R20'],
  'shopping-cart',
  [maths(1, 3, 'Numbers, operations and relationships: money to 20c and R10'), maths(1, 4, 'Numbers, operations and relationships: money to R20, change')],
  [
    pg(['Watter munt is meer werd?', 'Which coin is worth more?'], ['R1 is meer werd as 50c. 50c is meer werd as 20c. ’n Groter munt is nie altyd meer werd nie.', 'R1 is worth more than 50c. 50c is worth more than 20c. A bigger coin is not always worth more.'], undefined, undefined, D(COINS, [part('a', 70, 120, ['5c', '5c'], ['Die kleinste waarde.', 'The smallest value.']), part('b', 240, 120, ['R5', 'R5'], ['R5 is meer as R2.', 'R5 is worth more than R2.']), part('c', 115, 230, ['Rand', 'Rand'], ['R1, R2 en R5.', 'R1, R2 and R5.']), part('d', 285, 230, ['Sent', 'Cents'], ['5c, 10c, 20c en 50c.', '5c, 10c, 20c and 50c.'])])),
    pg(['Betaal en kleingeld', 'Pay and change'], ['’n Lekker kos 5c. Jy betaal 10c. Jy kry 5c terug. Dit is kleingeld.', 'A sweet costs 5c. You pay 10c. You get 5c back. That is change.'], 'candy'),
    pg(['Rand en note', 'Rand and notes'], ['R10 en R20 is note. Boek kos R6. Jy betaal R10. Kleingeld: R4. Tel aan van R6 tot R10.', 'R10 and R20 are notes. A book costs R6. You pay R10. Change: R4. Count on from R6 to R10.'], 'books'),
    pg(['Dieselfde bedrag', 'The same amount'], ['R5 kan ook R2 en R2 en R1 wees. Daar is baie maniere om dieselfde bedrag te maak.', 'R5 can also be R2 and R2 and R1. There are many ways to make the same amount.'], 'coin'),
  ],
  [
    A(1, ['Wat is meer werd: R1 of 50c?', 'Which is worth more: R1 or 50c?'], 'R1', ['50c', ['ewe veel', 'the same'], ['weet nie', 'no one knows']], ['R1 is meer as 50c.', 'R1 is worth more than 50c.']),
    A(1, ['Wat is die kleinste muntstuk: 5c, R1 of R5?', 'Which is the smallest value: 5c, R1 or R5?'], '5c', ['R1', 'R5', 'R2'], ['5c is die minste.', '5c is the least.']),
    A(1, ['Wat is ’n R10?', 'What is a R10?'], ['’n noot', 'a note'], [['’n munt', 'a coin'], ['’n knoop', 'a button'], ['’n kaart', 'a card']], ['R10 is papiergeld.', 'R10 is paper money.']),
    A(1, ['Lekker: 5c. Jy betaal 10c. Kleingeld?', 'A sweet costs 5c. You pay 10c. Change?'], '5c', ['10c', '15c', '0c'], ['10c − 5c = 5c.', '10c − 5c = 5c.'], 'candy'),
    A(2, ['Boek kos R6. Jy betaal R10. Kleingeld?', 'A book costs R6. You pay R10. Change?'], 'R4', ['R16', 'R3', 'R5'], ['R10 − R6 = R4.', 'R10 − R6 = R4.'], 'books'),
    A(2, ['R2 en R2. Hoeveel altesaam?', 'R2 and R2. How much altogether?'], 'R4', ['R2', 'R3', 'R5'], ['R2 + R2 = R4.', 'R2 + R2 = R4.'], 'coin'),
    A(2, ['R5 en R1. Hoeveel altesaam?', 'R5 and R1. How much altogether?'], 'R6', ['R4', 'R5', 'R7'], ['R5 + R1 = R6.', 'R5 + R1 = R6.']),
    A(2, ['10c en 10c. Hoeveel altesaam?', '10c and 10c. How much altogether?'], '20c', ['10c', '15c', '30c'], ['10c + 10c = 20c.', '10c + 10c = 20c.']),
    A(2, ['Appel kos R3. Jy het R5. Kleingeld?', 'An apple costs R3. You have R5. Change?'], 'R2', ['R8', 'R1', 'R3'], ['R5 − R3 = R2.', 'R5 − R3 = R2.'], 'red-apple'),
    A(3, ['Pen R7, potlood R3. Hoeveel altesaam?', 'Pen R7, pencil R3. How much altogether?'], 'R10', ['R9', 'R4', 'R11'], ['R7 + R3 = R10.', 'R7 + R3 = R10.'], 'pencil'),
    A(3, ['R20 noot. Brood kos R12. Kleingeld?', 'R20 note. Bread costs R12. Change?'], 'R8', ['R32', 'R7', 'R9'], ['R20 − R12 = R8.', 'R20 − R12 = R8.'], 'bread'),
    A(3, ['Watter maak R5: R2 + R2 + R1 of R2 + R2 + R2?', 'Which makes R5: R2 + R2 + R1 or R2 + R2 + R2?'], ['R2 + R2 + R1', 'R2 + R2 + R1'], [['R2 + R2 + R2', 'R2 + R2 + R2'], ['R2 + R1', 'R2 + R1'], ['R5 + R5', 'R5 + R5']], ['2 + 2 + 1 = 5.', '2 + 2 + 1 = 5.']),
    A(3, ['Hoeveel R2-munte maak R6?', 'How many R2 coins make R6?'], '3', ['2', '4', '6'], ['2 + 2 + 2 = 6.', '2 + 2 + 2 = 6.']),
    A(3, ['Jy het 20c. Lekker kos 15c. Kleingeld?', 'You have 20c. A sweet costs 15c. Change?'], '5c', ['35c', '10c', '15c'], ['20c − 15c = 5c.', '20c − 15c = 5c.'], 'candy'),
    A(4, ['Pen R7 en boek R8. Hoeveel altesaam?', 'A pen costs R7 and a book R8. How much altogether?'], 'R15', ['R14', 'R16', 'R1'], ['R7 + R8 = R15.', 'R7 + R8 = R15.']),
    A(4, ['Jy het R20. Jy koop ’n bal vir R9. Hoeveel het jy oor?', 'You have R20. You buy a ball for R9. How much is left?'], 'R11', ['R29', 'R10', 'R12'], ['R20 − R9 = R11.', 'R20 − R9 = R11.'], 'soccer-ball'),
    A(4, ['Wat is meer: R5 of R2 + R2?', 'Which is more: R5 or R2 + R2?'], 'R5', ['R2 + R2', ['ewe veel', 'the same'], ['weet nie', 'no one knows']], ['R2 + R2 = R4 en R5 is meer.', 'R2 + R2 = R4 and R5 is more.']),
    A(5, ['Ek koop twee sjokolades van R6 elk. Ek betaal R20. Kleingeld?', 'I buy two chocolates of R6 each. I pay R20. Change?'], 'R8', ['R12', 'R14', 'R6'], ['R6 + R6 = R12, R20 − R12 = R8.', 'R6 + R6 = R12, R20 − R12 = R8.'], 'chocolate-bar'),
  ],
);

// ================================================================= patterns around us
const U4: Unit = unit(
  'maths-g1-patterns-around-us',
  ['Patrone om ons', 'Patterns around us'],
  ['In die natuur, op mure en in krale', 'In nature, on walls and in beads'],
  'zebra',
  [maths(1, 4, 'Patterns, functions and algebra: patterns around us (nature, modern life, cultural heritage)'), maths(1, 4, 'Patterns, functions and algebra: number patterns to 100 (1s, 2s, 5s, 10s)')],
  [
    pg(['Patrone in die natuur', 'Patterns in nature'], ['’n Sebra het strepe: swart, wit, swart, wit. ’n Skoenlapper se vlerke het patrone. Die patroon herhaal.', 'A zebra has stripes: black, white, black, white. A butterfly’s wings have patterns. The pattern repeats.'], 'zebra', ['Geen twee sebras het dieselfde strepe nie.', 'No two zebras have the same stripes.']),
    pg(['Patrone wat ons maak', 'Patterns we make'], ['Teëls, heinings en klere het patrone. Rooi, blou, rooi, blou. Die deel wat terugkom, is die patroon.', 'Tiles, fences and clothes have patterns. Red, blue, red, blue. The part that comes back is the pattern.'], 'brick'),
    pg(['Patrone in ons kultuur', 'Patterns in our culture'], ['Ndebele-vroue verf blokke en lyne op mure. Krale maak patrone. Mandjies word met patrone geweef.', 'Ndebele women paint blocks and lines on walls. Beads make patterns. Baskets are woven with patterns.'], 'artist-palette', ['Elke streek het sy eie patrone.', 'Every region has its own patterns.']),
    pg(['Getalpatrone', 'Number patterns'], ['Tel aan: 2, 4, 6, 8. Telkens 2 meer. Tel in vyfs: 5, 10, 15. Tel in tiene: 10, 20, 30.', 'Count on: 2, 4, 6, 8. Each time 2 more. Count in fives: 5, 10, 15. Count in tens: 10, 20, 30.'], undefined, undefined, D(HUNDRED, [part('a', 47, 72, ['Een', 'One'], ['Die reeks begin by 1.', 'The chart starts at 1.']), part('b', 98, 72, ['Vyf', 'Five'], ['Elke vyfde is oranje.', 'Every fifth one is orange.']), part('c', 183, 72, ['Tien', 'Ten'], ['Die ry eindig by 10.', 'The row ends at 10.'])])),
  ],
  [
    A(1, ['Rooi, blou, rooi, blou, __', 'Red, blue, red, blue, __'], ['rooi', 'red'], [['blou', 'blue'], ['groen', 'green'], ['geel', 'yellow']], ['Rooi kom volgende.', 'Red comes next.']),
    A(1, ['2, 4, 6, __', '2, 4, 6, __'], '8', ['7', '9', '10'], ['Tel aan met 2.', 'Count on by 2.']),
    A(1, ['Wat het ’n streeppatroon?', 'Which animal has a stripe pattern?'], ['’n sebra', 'a zebra'], [['’n slak', 'a snail'], ['’n vis', 'a fish'], ['’n hond', 'a dog']], ['Sebras het strepe.', 'Zebras have stripes.'], 'zebra'),
    A(1, ['5, 10, 15, __', '5, 10, 15, __'], '20', ['16', '25', '18'], ['Tel aan met 5.', 'Count on by 5.']),
    A(2, ['Sirkel, vierkant, sirkel, vierkant, __', 'Circle, square, circle, square, __'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['ster', 'star']], ['Sirkel kom volgende.', 'Circle comes next.']),
    A(2, ['10, 20, 30, __', '10, 20, 30, __'], '40', ['31', '35', '50'], ['Tel aan met 10.', 'Count on by 10.']),
    A(2, ['Wie maak mooi patrone op mure?', 'Who paints patterns on walls?'], ['Ndebele-vroue', 'Ndebele women'], [['sebras', 'zebras'], ['voëls', 'birds'], ['wolke', 'clouds']], ['Ndebele-huise het patrone.', 'Ndebele houses have patterns.']),
    A(2, ['Rooi, rooi, blou, rooi, rooi, blou, rooi, __', 'Red, red, blue, red, red, blue, red, __'], ['rooi', 'red'], [['blou', 'blue'], ['groen', 'green'], ['wit', 'white']], ['Twee rooi, dan blou.', 'Two red, then blue.']),
    A(2, ['Krale: groot, klein, groot, klein, __', 'Beads: big, small, big, small, __'], ['groot', 'big'], [['klein', 'small'], ['rooi', 'red'], ['lank', 'long']], ['Groot kom volgende.', 'Big comes next.'], 'prayer-beads'),
    A(2, ['Wat herhaal in ’n patroon?', 'What repeats in a pattern?'], ['’n deel', 'a part'], [['niks', 'nothing'], ['net die einde', 'only the end'], ['’n getal', 'one number']], ['Dieselfde deel kom weer.', 'The same part comes again.']),
    A(3, ['2, 4, 6, 8, __', '2, 4, 6, 8, __'], '10', ['9', '12', '11'], ['Telkens 2 meer.', 'Each time 2 more.']),
    A(3, ['20, 30, __, 50', '20, 30, __, 50'], '40', ['35', '45', '60'], ['Tien meer elke keer.', 'Ten more each time.']),
    A(3, ['Wat kom volgende: 25, 30, 35, __?', 'What comes next: 25, 30, 35, __?'], '40', ['36', '45', '38'], ['Vyf meer.', 'Five more.']),
    A(3, ['Driehoek, driehoek, sirkel, driehoek, driehoek, __', 'Triangle, triangle, circle, triangle, triangle, __'], ['sirkel', 'circle'], [['driehoek', 'triangle'], ['vierkant', 'square'], ['ster', 'star']], ['Twee driehoeke, dan sirkel.', 'Two triangles, then a circle.']),
    A(3, ['Op die honderdtafel: 10, 20, 30. Wat is die reël?', 'On the hundred chart: 10, 20, 30. What is the rule?'], ['plus 10', 'add 10'], [['plus 5', 'add 5'], ['plus 1', 'add 1'], ['minus 10', 'take away 10']], ['Elke keer 10 meer.', 'Each time 10 more.']),
    A(4, ['Tel terug: 50, 45, 40, __', 'Count back: 50, 45, 40, __'], '35', ['30', '36', '41'], ['Telkens 5 minder.', 'Each time 5 less.']),
    A(4, ['Wat kom ná 94, 96, 98?', 'What comes after 94, 96, 98?'], '100', ['99', '102', '97'], ['Tel aan met 2.', 'Count on by 2.']),
    A(4, ['Die patroon: 3, 6, 9. Dit is ’n tel-in-… patroon.', 'The pattern: 3, 6, 9. It counts in …'], ['drieë', 'threes'], [['tweë', 'twos'], ['vyfs', 'fives'], ['tiene', 'tens']], ['Telkens 3 meer.', 'Each time 3 more.']),
    A(5, ['Die patroon: 5, 10, __, 20, 25. Wat ontbreek?', 'The pattern: 5, 10, __, 20, 25. What is missing?'], '15', ['12', '14', '16'], ['5, 10, 15, 20, 25.', '5, 10, 15, 20, 25.']),
  ],
);

// ================================================================= Grade 2: number words
const U5: Unit = unit(
  'maths-g2-number-words',
  ['Getalname tot 100', 'Number words to 100'],
  ['Lees en skryf getalle in woorde', 'Read and write numbers in words'],
  'memo',
  [maths(2, 1, 'Numbers, operations and relationships: number names 0–25'), maths(2, 2, 'Numbers, operations and relationships: number names to 50'), maths(2, 4, 'Numbers, operations and relationships: number names to 100')],
  [
    pg(['Elf tot negentien', 'Eleven to nineteen'], ['11 is elf, 12 is twaalf, 13 is dertien. Dan: veertien, vyftien, sestien, sewentien, agtien, negentien.', '11 is eleven, 12 is twelve, 13 is thirteen. Then: fourteen, fifteen, sixteen, seventeen, eighteen, nineteen.'], 'input-numbers'),
    pg(['Die tiene', 'The tens'], ['10 tien, 20 twintig, 30 dertig, 40 veertig, 50 vyftig, 60 sestig, 70 sewentig, 80 tagtig, 90 negentig, 100 honderd.', '10 ten, 20 twenty, 30 thirty, 40 forty, 50 fifty, 60 sixty, 70 seventy, 80 eighty, 90 ninety, 100 one hundred.'], 'input-numbers'),
    pg(['Sit dit saam', 'Put them together'], ['23 is drie-en-twintig. 65 is vyf-en-sestig. Ons sê eers die ene en dan die tiene.', '23 is twenty-three. 65 is sixty-five. We say the tens first and then the ones.'], 'speech-balloon'),
    pg(['Kyk mooi', 'Look carefully'], ['Sestien is 16. Sestig is 60. Hulle lyk amper dieselfde. Lees die hele woord.', 'Fourteen is 14. Forty is 40. They look almost the same. Read the whole word.'], 'eyes', ['Veertig het geen “u” in Engels nie: forty.', 'Forty has no u: f-o-r-t-y.']),
  ],
  [
    A(1, ['Watter syfer is “elf”?', 'Which number is “eleven”?'], '11', ['1', '10', '12'], ['11 is elf.', '11 is eleven.']),
    A(1, ['Watter woord is 20?', 'Which word is 20?'], ['twintig', 'twenty'], [['tien', 'ten'], ['dertig', 'thirty'], ['veertig', 'forty']], ['20 is twintig.', '20 is twenty.']),
    A(1, ['Watter getal is “honderd”?', 'Which number is “one hundred”?'], '100', ['10', '1', '1 000'], ['100 is honderd.', '100 is one hundred.']),
    A(1, ['Watter syfer is “vyftig”?', 'Which number is “fifty”?'], '50', ['15', '5', '500'], ['50 is vyftig.', '50 is fifty.']),
    A(2, ['Watter woord is 14?', 'Which word is 14?'], ['veertien', 'fourteen'], [['veertig', 'forty'], ['vier', 'four'], ['negentien', 'nineteen']], ['14 is veertien.', '14 is fourteen.']),
    A(2, ['Watter syfer is “sestien”?', 'Which number is “sixteen”?'], '16', ['6', '60', '61'], ['16 is sestien.', '16 is sixteen.']),
    A(2, ['Watter woord is 30?', 'Which word is 30?'], ['dertig', 'thirty'], [['dertien', 'thirteen'], ['drie', 'three'], ['twintig', 'twenty']], ['30 is dertig.', '30 is thirty.']),
    A(2, ['Wat is 60 in woorde?', 'What is 60 in words?'], ['sestig', 'sixty'], [['sestien', 'sixteen'], ['sewentig', 'seventy'], ['ses', 'six']], ['60 is sestig.', '60 is sixty.']),
    A(2, ['Watter syfer is “twaalf”?', 'Which number is “twelve”?'], '12', ['2', '20', '21'], ['12 is twaalf.', '12 is twelve.']),
    A(3, ['Watter getal is “drie-en-twintig”?', 'Which number is “twenty-three”?'], '23', ['32', '13', '203'], ['Twintig en drie.', 'Twenty and three.']),
    A(3, ['Wat is 47 in woorde?', 'What is 47 in words?'], ['sewe-en-veertig', 'forty-seven'], [['vier-en-sewentig', 'seventy-four'], ['een-en-veertig', 'forty-one'], ['sewe-en-sestig', 'sixty-seven']], ['Veertig en sewe.', 'Forty and seven.']),
    A(3, ['Watter getal is “vyf-en-sestig”?', 'Which number is “sixty-five”?'], '65', ['56', '15', '650'], ['Sestig en vyf.', 'Sixty and five.']),
    A(3, ['Wat is 82 in woorde?', 'What is 82 in words?'], ['twee-en-tagtig', 'eighty-two'], [['agt-en-twintig', 'twenty-eight'], ['twee-en-sewentig', 'seventy-two'], ['tagtig', 'eighty']], ['Tagtig en twee.', 'Eighty and two.']),
    A(3, ['Watter getal is “negentien”?', 'Which number is “nineteen”?'], '19', ['90', '91', '9'], ['19 is negentien.', '19 is nineteen.']),
    A(4, ['Wat is 99 in woorde?', 'What is 99 in words?'], ['nege-en-negentig', 'ninety-nine'], [['agt-en-negentig', 'ninety-eight'], ['nege-en-tagtig', 'eighty-nine'], ['drie-en-negentig', 'ninety-three']], ['Negentig en nege.', 'Ninety and nine.']),
    A(4, ['Watter getal kom ná “nege-en-sewentig”?', 'Which number comes after “seventy-nine”?'], ['tagtig', 'eighty'], [['sewentig', 'seventy'], ['agt-en-sewentig', 'seventy-eight'], ['negentig', 'ninety']], ['79 + 1 = 80.', '79 + 1 = 80.']),
    A(4, ['Watter getal is die grootste: “dertig”, “dertien” of “drie”?', 'Which number is biggest: “thirty”, “thirteen” or “three”?'], ['dertig', 'thirty'], [['dertien', 'thirteen'], ['drie', 'three'], ['almal ewe groot', 'all the same']], ['30 is groter as 13 en 3.', '30 is bigger than 13 and 3.']),
    A(5, ['Watter getal is die kleinste: sestig, sestien of ses?', 'Which number is the smallest: sixty, sixteen or six?'], ['ses', 'six'], [['sestien', 'sixteen'], ['sestig', 'sixty'], ['almal ewe groot', 'all the same']], ['6 is kleiner as 16 en 60.', '6 is smaller than 16 and 60.']),
    A(3, ['Wat is 44 in woorde?', 'What is 44 in words?'], ['vier-en-veertig', 'forty-four'], [['veertien', 'fourteen'], ['vier-en-sewentig', 'seventy-four'], ['vier-en-sestig', 'sixty-four']], ['Veertig en vier.', 'Forty and four.']),
  ],
);
void BLUE;
void GRN;
void ORG;
void PINK;
void YEL;
void line;

export const UNITS_MATHS51: Unit[] = [U1, U2, U3, U4, U5];
