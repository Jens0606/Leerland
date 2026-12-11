// Deep course "maths", coverage gap units, part 7 (Grade 3): millilitres and cups, flat shapes and drawing them,
// unusual views, tables and picture graphs, shopping sums in rand and cents.
import { A, D, BLUE, GRN, ORG, PINK, YEL, circ, ell, jug, line, maths, part, pg, poly, rect, unit } from './fp50kit';
import type { P } from './fp50kit';
import type { Unit } from './kit';

const SAME: P = ['ewe veel', 'the same'];
const NOKNOW: P = ['weet nie', 'cannot tell'];

const J3 = jug(3, 4);
const SHAPES3 = rect(30, 120, 100, 100, GRN) + rect(160, 130, 120, 70, BLUE) + poly('310,215 380,215 345,120', YEL);
const TIN = rect(70, 100, 100, 120, '#d8d8d8') + ell(120, 100, 50, 18, '#eeeeee') + ell(120, 220, 50, 18, '#d8d8d8', 'stroke-width="0"') + circ(300, 150, 55, '#eeeeee') + circ(300, 150, 4, '#333');
const PICTO4 = (() => {
  let s = '';
  const rows: Array<[number, string]> = [[6, ORG], [4, BLUE], [2, GRN], [5, PINK]];
  rows.forEach(([n, c], r) => {
    s += rect(20, 30 + r * 62, 360, 50, '#fffdf2', 'rx="8"');
    for (let i = 0; i < n; i++) s += circ(50 + i * 52, 55 + r * 62, 18, c);
  });
  return s;
})();

// ================================================================= millilitres and cups
const U1: Unit = unit(
  'maths-g3-capacity-ml-cups',
  ['Milliliter en koppies', 'Millilitres and cups'],
  ['Lees die maatbeker en die bottel', 'Read the measuring cup and the bottle'],
  'teacup-without-handle',
  [maths(3, 2, 'Measurement: capacity (litres, half litres, quarter litres)'), maths(3, 3, 'Measurement: capacity in millilitres, cup and teaspoon'), maths(3, 4, 'Measurement: read measuring cups to the nearest numbered line')],
  [
    pg(['Liter en milliliter', 'Litres and millilitres'], ['Groot hoeveelhede meet ons in liter (l). Klein hoeveelhede in milliliter (ml). ’n Bottel melk is 500 ml. ’n Blikkie koeldrank is 340 ml.', 'We measure big amounts in litres (l). Small amounts in millilitres (ml). A bottle of milk is 500 ml. A can of cool drink is 340 ml.'], 'glass-of-milk'),
    pg(['Koppie en teelepel', 'Cup and teaspoon'], ['’n Standaardkoppie is 250 ml. ’n Teelepel is 5 ml. Twee koppies is 250 + 250 = 500 ml.', 'A standard cup is 250 ml. A teaspoon is 5 ml. Two cups is 250 + 250 = 500 ml.'], 'teacup-without-handle'),
    pg(['Lees die maatbeker', 'Read the measuring cup'], ['Die water staan by die derde streep: 750 ml. As dit tussen twee strepe is, lees die naaste streep.', 'The water is at the third line: 750 ml. If it is between two lines, read the nearest line.'], undefined, undefined, D(J3.svg, [part('a', 145, J3.y(1), ['250 ml', '250 ml'], ['Eerste streep.', 'First line.']), part('b', 145, J3.y(2), ['500 ml', '500 ml'], ['Tweede streep.', 'Second line.']), part('w', 200, J3.y(3) + 25, ['Water: 750 ml', 'Water: 750 ml'], ['Die derde streep.', 'The third line.'])])),
    pg(['Half en kwart liter', 'Half and quarter litre'], ['’n Halwe liter is die helfte van ’n liter. ’n Kwart liter is een van vier dele: 250 ml. Dit is een koppie.', 'A half litre is half of a litre. A quarter litre is one of four parts: 250 ml. That is one cup.'], 'pie'),
  ],
  [
    A(1, ['Wat is die kort naam vir milliliter?', 'What is the short name for millilitre?'], 'ml', ['kg', 'cm', 'km'], ['ml.', 'ml.']),
    A(1, ['Hoeveel ml is een standaardkoppie?', 'How many ml is a standard cup?'], '250 ml', ['5 ml', '1 ml', '1 000 ml'], ['Een koppie is 250 ml.', 'One cup is 250 ml.'], 'teacup-without-handle'),
    A(1, ['Hoeveel ml is ’n teelepel?', 'How many ml is a teaspoon?'], '5 ml', ['250 ml', '50 ml', '500 ml'], ['Een teelepel is 5 ml.', 'One teaspoon is 5 ml.']),
    A(1, ['Wat meet ons in ml?', 'What do we measure in ml?'], ['’n lepel medisyne', 'a spoon of medicine'], [['’n swembad by die skool', 'a swimming pool at school'], ['’n dam', 'a dam'], ['’n bad', 'a bath']], ['Klein hoeveelhede in ml.', 'Small amounts in ml.']),
    A(2, ['Twee koppies is 250 + 250 = …', 'Two cups is 250 + 250 = …'], '500 ml', ['25 ml', '450 ml', '2 500 ml'], ['250 + 250 = 500.', '250 + 250 = 500.']),
    A(2, ['Die water is by die derde streep. Hoeveel?', 'The water is at the third line. How much?'], '750 ml', ['300 ml', '250 ml', '1 000 ml'], ['250, 500, 750.', '250, 500, 750.']),
    A(2, ['Watter hou meer: 500 ml of 250 ml?', 'Which holds more: 500 ml or 250 ml?'], '500 ml', ['250 ml', SAME, NOKNOW], ['500 is meer as 250.', '500 is more than 250.']),
    A(2, ['’n Bottel van 500 ml is hoeveel van ’n liter?', 'A bottle of 500 ml is how much of a litre?'], ['’n helfte', 'a half'], [['’n kwart', 'a quarter'], ['’n heel', 'a whole'], ['twee liter', 'two litres']], ['500 is die helfte van 1 000.', '500 is half of 1 000.']),
    A(2, ['’n Kwart liter is … ml.', 'A quarter litre is … ml.'], '250', ['25', '500', '750'], ['Een kwart van ’n liter.', 'One quarter of a litre.']),
    A(3, ['3 koppies van 250 ml. Altesaam?', '3 cups of 250 ml. Altogether?'], '750 ml', ['253 ml', '500 ml', '1 000 ml'], ['250 + 250 + 250 = 750.', '250 + 250 + 250 = 750.']),
    A(3, ['Blikkie: 340 ml. Bottel melk: 500 ml. Wat hou minder?', 'Can: 340 ml. Milk bottle: 500 ml. Which holds less?'], ['die blikkie', 'the can'], [['die bottel melk', 'the bottle of milk'], SAME, NOKNOW], ['340 is minder as 500.', '340 is less than 500.']),
    A(3, ['2 teelepels medisyne van 5 ml. Altesaam?', '2 teaspoons of medicine of 5 ml. Altogether?'], '10 ml', ['7 ml', '25 ml', '52 ml'], ['5 + 5 = 10.', '5 + 5 = 10.']),
    A(3, ['Die water is net oor die tweede streep. Naaste?', 'The water is just above the second line. Nearest?'], '500 ml', ['250 ml', '750 ml', '5 ml'], ['Naaste streep.', 'Nearest line.']),
    A(3, ['Watter hou die meeste: 340 ml, 500 ml of 750 ml?', 'Which holds the most: 340 ml, 500 ml or 750 ml?'], '750 ml', ['340 ml', '500 ml', SAME], ['750 is die grootste.', '750 is the biggest.']),
    A(4, ['Ek het 750 ml. Ek gebruik 250 ml. Hoeveel bly?', 'I have 750 ml. I use 250 ml. How much is left?'], '500 ml', ['1 000 ml', '400 ml', '600 ml'], ['750 − 250 = 500.', '750 − 250 = 500.']),
    A(4, ['Resep vra 500 ml. Ek het ’n koppie van 250 ml. Hoeveel koppies?', 'A recipe needs 500 ml. I have a 250 ml cup. How many cups?'], '2', ['1', '3', '5'], ['250 + 250 = 500.', '250 + 250 = 500.']),
    A(4, ['4 kinders kry elk 250 ml. Altesaam?', '4 children get 250 ml each. Altogether?'], '1 000 ml', ['254 ml', '750 ml', '1 250 ml'], ['250 + 250 + 250 + 250 = 1 000.', '250 + 250 + 250 + 250 = 1 000.']),
    A(5, ['Een koppie plus twee teelepels. 250 ml en 2 × 5 ml. Altesaam?', 'One cup plus two teaspoons. 250 ml and 2 × 5 ml. Altogether?'], '260 ml', ['257 ml', '270 ml', '300 ml'], ['2 × 5 = 10, 250 + 10 = 260.', '2 × 5 = 10, 250 + 10 = 260.']),
    A(1, ['Wat is groter: 1 l of 100 ml?', 'Which is bigger: 1 l or 100 ml?'], '1 l', ['100 ml', SAME, NOKNOW], ['’n Liter is baie meer.', 'A litre is much more.']),
  ],
);

// ================================================================= flat shapes and drawing them
const U2: Unit = unit(
  'maths-g3-flat-shapes-draw',
  ['Vorms teken en beskryf', 'Describing and drawing shapes'],
  ['Kante, hoeke en ’n liniaal', 'Sides, corners and a ruler'],
  'triangular-ruler',
  [maths(3, 1, 'Space and shape: 2-D shapes (circles, triangles, squares, rectangles)'), maths(3, 2, 'Space and shape: describe, draw and build 2-D shapes'), maths(3, 4, 'Space and shape: straight and round sides')],
  [
    pg(['Kante en hoeke', 'Sides and corners'], ['’n Driehoek het 3 kante en 3 hoeke. ’n Vierkant en ’n reghoek het 4 kante en 4 hoeke. ’n Sirkel het ’n ronde kant.', 'A triangle has 3 sides and 3 corners. A square and a rectangle have 4 sides and 4 corners. A circle has one round side.'], undefined, undefined, D(SHAPES3, [part('s', 80, 170, ['Vierkant', 'Square'], ['4 ewe lang kante.', '4 equal sides.']), part('r', 220, 165, ['Reghoek', 'Rectangle'], ['2 lang en 2 kort kante.', '2 long and 2 short sides.']), part('t', 345, 190, ['Driehoek', 'Triangle'], ['3 kante, 3 hoeke.', '3 sides, 3 corners.'])])),
    pg(['Die reghoek', 'The rectangle'], ['’n Reghoek het 2 lang kante en 2 kort kante. Kante teenoor mekaar is ewe lank. ’n Vierkant is ’n spesiale reghoek.', 'A rectangle has 2 long sides and 2 short sides. Sides opposite each other are equally long. A square is a special rectangle.'], 'blue-square'),
    pg(['Teken met ’n liniaal', 'Draw with a ruler'], ['Maak twee kolletjies. Trek ’n reguit lyn met ’n liniaal. Vir ’n vierkant van 3 cm: 4 lyne van 3 cm.', 'Make two dots. Draw a straight line with a ruler. For a square of 3 cm: 4 lines of 3 cm.'], 'pencil'),
    pg(['Bou met strooitjies', 'Build with straws'], ['Met 3 strooitjies maak jy ’n driehoek. Met 4 strooitjies ’n vierkant of ’n reghoek. ’n Sirkel het geen reguit kante nie.', 'With 3 straws you make a triangle. With 4 straws a square or a rectangle. A circle has no straight sides.'], 'spoon'),
  ],
  [
    A(1, ['Hoeveel kante het ’n driehoek?', 'How many sides has a triangle?'], '3', ['2', '4', '5'], ['3 kante.', '3 sides.']),
    A(1, ['Hoeveel hoeke het ’n vierkant?', 'How many corners has a square?'], '4', ['3', '5', '0'], ['4 hoeke.', '4 corners.']),
    A(1, ['Watter vorm het ’n ronde kant?', 'Which shape has a round side?'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['reghoek', 'rectangle']], ['Rond is ’n sirkel.', 'Round is a circle.']),
    A(1, ['Waarmee trek ons ’n reguit lyn?', 'What do we use to draw a straight line?'], ['’n liniaal', 'a ruler'], [['’n koppie', 'a cup'], ['’n skaal', 'a scale'], ['’n horlosie', 'a clock']], ['’n Liniaal is reguit.', 'A ruler is straight.']),
    A(2, ['Watter vorm het 2 lang en 2 kort kante?', 'Which shape has 2 long and 2 short sides?'], ['reghoek', 'rectangle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['halfsirkel', 'half circle']], ['Reghoeke is langer.', 'Rectangles are longer.']),
    A(2, ['Alle 4 kante ewe lank. Watter vorm?', 'All 4 sides equal. Which shape?'], ['vierkant', 'square'], [['driehoek', 'triangle'], ['sirkel', 'circle'], ['reghoek', 'rectangle']], ['Vierkant.', 'Square.']),
    A(2, ['Hoeveel strooitjies maak ’n driehoek?', 'How many straws make a triangle?'], '3', ['2', '4', '6'], ['3 kante.', '3 sides.']),
    A(2, ['Hoeveel reguit kante het ’n sirkel?', 'How many straight sides has a circle?'], '0', ['1', '2', '4'], ['’n Sirkel is rond.', 'A circle is round.']),
    A(2, ['’n Venster is ’n reghoek. Hoeveel hoeke?', 'A window is a rectangle. How many corners?'], '4', ['2', '3', '6'], ['4 hoeke.', '4 corners.']),
    A(3, ['Vierkant van 3 cm. Hoeveel lyne van 3 cm teken ons?', 'A square of 3 cm. How many lines of 3 cm do we draw?'], '4', ['3', '2', '12'], ['4 kante.', '4 sides.']),
    A(3, ['Reghoek: 5 cm lank en 2 cm breed. Hoe lank is die kort kante?', 'A rectangle is 5 cm long and 2 cm wide. How long are the short sides?'], '2 cm', ['5 cm', '7 cm', '3 cm'], ['Die breedte is 2 cm.', 'The width is 2 cm.']),
    A(3, ['Hoeveel hoeke het ’n driehoek en ’n reghoek saam?', 'How many corners do a triangle and a rectangle have together?'], '7', ['6', '8', '12'], ['3 + 4 = 7.', '3 + 4 = 7.']),
    A(3, ['Watter vorm kan jy met 3 strooitjies maak?', 'Which shape can you make with 3 straws?'], ['driehoek', 'triangle'], [['vierkant', 'square'], ['sirkel', 'circle'], ['reghoek', 'rectangle']], ['3 strooitjies, 3 kante.', '3 straws, 3 sides.']),
    A(3, ['Watter een is altyd ’n reghoek?', 'Which is always a rectangle?'], ['’n vierkant', 'a square'], [['’n driehoek', 'a triangle'], ['’n sirkel', 'a circle'], ['’n ster', 'a star']], ['4 kante, 4 regte hoeke.', '4 sides, 4 square corners.']),
    A(4, ['Reghoek: 4 cm en 2 cm kante. Alle kante saam?', 'A rectangle with sides 4 cm and 2 cm. All the sides together?'], '12 cm', ['6 cm', '8 cm', '10 cm'], ['4 + 2 + 4 + 2 = 12.', '4 + 2 + 4 + 2 = 12.']),
    A(4, ['Ek het 12 strooitjies. Hoeveel driehoeke kan ek maak?', 'I have 12 straws. How many triangles can I make?'], '4', ['3', '6', '9'], ['12 ÷ 3 = 4.', '12 ÷ 3 = 4.']),
    A(4, ['’n Vierkant is ook ’n spesiale …', 'A square is also a special …'], ['reghoek', 'rectangle'], [['driehoek', 'triangle'], ['sirkel', 'circle'], ['halfsirkel', 'half circle']], ['Dit het 4 kante en 4 hoeke.', 'It has 4 sides and 4 corners.']),
    A(5, ['Twee vierkante langs mekaar maak ’n …', 'Two squares side by side make a …'], ['reghoek', 'rectangle'], [['driehoek', 'triangle'], ['halfsirkel', 'half circle'], ['vierkant', 'square']], ['Dit is lank en smal.', 'It is long and narrow.']),
    A(1, ['Watter vorm het geen hoeke nie?', 'Which shape has no corners?'], ['sirkel', 'circle'], [['driehoek', 'triangle'], ['vierkant', 'square'], ['reghoek', 'rectangle']], ['Rond het geen hoeke.', 'Round has no corners.']),
  ],
);

// ================================================================= unusual views
const U3: Unit = unit(
  'maths-g3-unusual-views',
  ['Vreemde gesigshoeke', 'Unusual views'],
  ['Raai die ding van bo, onder of agter', 'Guess the thing from above, below or behind'],
  'eyes',
  [maths(3, 1, 'Space and shape: different and unusual views of everyday objects'), maths(3, 2, 'Space and shape: name an object from an unusual angle'), maths(3, 3, 'Space and shape: top views')],
  [
    pg(['Van bo af', 'From above'], ['’n Bord van bo is ’n sirkel. ’n Boek van bo is ’n reghoek. ’n Dobbelsteen van bo is ’n vierkant.', 'A plate from above is a circle. A book from above is a rectangle. A dice from above is a square.'], 'eyes'),
    pg(['Van die punt af', 'From the end'], ['’n Ronde potlood van die punt af is ’n sirkel. ’n Blik van bo is ook ’n sirkel. Van die kant is dit ’n reghoek.', 'A round pencil from the end is a circle. A tin from above is also a circle. From the side it is a rectangle.'], undefined, undefined, D(TIN, [part('s', 120, 160, ['Blik van die kant', 'Tin from the side'], ['’n Reghoek.', 'A rectangle.']), part('t', 300, 150, ['Blik van bo', 'Tin from above'], ['’n Sirkel.', 'A circle.']), part('a', 120, 100, ['Bokant', 'The top'], ['Ook ’n sirkel.', 'Also a circle.'])])),
    pg(['Raai die ding', 'Guess the thing'], ['Een kyk wys ’n sirkel met ’n stippel in die middel. Dit kan ’n ysroomkeël van bo wees. Dink aan al die kante.', 'One view shows a circle with a dot in the middle. It could be an ice-cream cone from above. Think about all the sides.'], 'soft-ice-cream'),
    pg(['Dieselfde ding, ander vorm', 'Same thing, other shape'], ['Een ding kan baie vorms wys. ’n Dobbelsteen wys altyd vierkante. ’n Bal wys altyd sirkels. ’n Blik wys ’n sirkel of ’n reghoek.', 'One thing can show many shapes. A dice always shows squares. A ball always shows circles. A tin shows a circle or a rectangle.'], 'thinking-face'),
  ],
  [
    A(1, ['’n Bord van bo is ’n …', 'A plate from above is a …'], ['sirkel', 'circle'], [['driehoek', 'triangle'], ['vierkant', 'square'], ['ster', 'star']], ['Bord is rond.', 'A plate is round.'], 'fork-and-knife-with-plate'),
    A(1, ['’n Boek van bo is ’n …', 'A book from above is a …'], ['reghoek', 'rectangle'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['halfsirkel', 'half circle']], ['Lank en plat.', 'Long and flat.'], 'books'),
    A(1, ['’n Dobbelsteen van bo is ’n …', 'A dice from above is a …'], ['vierkant', 'square'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['ovaal', 'oval']], ['Al ses kante is vierkante.', 'All six faces are squares.'], 'game-die'),
    A(1, ['’n Bal van enige kant is ’n …', 'A ball from any side is a …'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['ster', 'star']], ['Rond van elke kant.', 'Round from every side.'], 'soccer-ball'),
    A(2, ['’n Blik van die kant is ’n …', 'A tin from the side is a …'], ['reghoek', 'rectangle'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['halfsirkel', 'half circle']], ['Die kant is plat.', 'The side is flat.'], 'canned-food'),
    A(2, ['’n Blik van bo is ’n …', 'A tin from above is a …'], ['sirkel', 'circle'], [['reghoek', 'rectangle'], ['ster', 'star'], ['vierkant', 'square']], ['Die bokant is rond.', 'The top is round.'], 'canned-food'),
    A(2, ['’n Ronde potlood van die punt af is ’n …', 'A round pencil from the end is a …'], ['sirkel', 'circle'], [['reghoek', 'rectangle'], ['driehoek', 'triangle'], ['vierkant', 'square']], ['’n Ronde staaf het ’n ronde end.', 'A round rod has a round end.'], 'pencil'),
    A(2, ['Watter ding wys altyd sirkels?', 'Which thing always shows circles?'], ['’n bal', 'a ball'], [['’n blik', 'a tin'], ['’n boek', 'a book'], ['’n dobbelsteen', 'a dice']], ['Net ’n bal is rond van elke kant.', 'Only a ball is round from every side.']),
    A(2, ['’n Dobbelsteen van die kant is ’n …', 'A dice from the side is a …'], ['vierkant', 'square'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['reghoek', 'rectangle']], ['Alle kante is dieselfde.', 'All faces are the same.']),
    A(3, ['’n Sirkel van bo en ’n reghoek van die kant. Watter ding?', 'A circle from above and a rectangle from the side. Which thing?'], ['’n blik', 'a tin'], [['’n bal', 'a ball'], ['’n dobbelsteen', 'a dice'], ['’n boek', 'a book']], ['’n Blik.', 'A tin.']),
    A(3, ['’n Reghoek van bo en ’n reghoek van die kant. Watter ding?', 'A rectangle from above and a rectangle from the side. Which thing?'], ['’n boks', 'a box'], [['’n bal', 'a ball'], ['’n blik', 'a tin'], ['’n ysroomkeël', 'an ice-cream cone']], ['Plat kante.', 'Flat faces.']),
    A(3, ['’n Ysroomkeël van bo is ’n …', 'An ice-cream cone from above is a …'], ['sirkel', 'circle'], [['driehoek', 'triangle'], ['vierkant', 'square'], ['ster', 'star']], ['Die bokant is rond.', 'The top is round.'], 'soft-ice-cream'),
    A(3, ['’n Ysroomkeël van die kant is ’n …', 'An ice-cream cone from the side is a …'], ['driehoek', 'triangle'], [['sirkel', 'circle'], ['vierkant', 'square'], ['reghoek', 'rectangle']], ['Dit word spits.', 'It comes to a point.'], 'soft-ice-cream'),
    A(3, ['Watter ding is van bo en van die kant dieselfde?', 'Which thing looks the same from above and from the side?'], ['’n bal', 'a ball'], [['’n blik', 'a tin'], ['’n boek', 'a book'], ['’n piramide', 'a pyramid']], ['Rond van elke kant.', 'Round from every side.']),
    A(4, ['’n Piramide van bo: ’n vierkant met driehoeke. Van die kant:', 'A pyramid from above: a square with triangles. From the side:'], ['’n driehoek', 'a triangle'], [['’n sirkel', 'a circle'], ['’n vierkant', 'a square'], ['’n halfsirkel', 'a half circle']], ['Die kant loop spits.', 'The side comes to a point.']),
    A(4, ['Kind A sien ’n sirkel. Kind B sien ’n reghoek. Dit kan ’n … wees.', 'Child A sees a circle. Child B sees a rectangle. It could be a …'], ['blik', 'tin'], [['bal', 'ball'], ['dobbelsteen', 'dice'], ['ster', 'star']], ['Een kant sirkel, ander reghoek.', 'One side a circle, the other a rectangle.']),
    A(4, ['Ek sien ’n groot vierkant van onder. Watter ding kan dit wees?', 'I see a big square from underneath. Which thing could it be?'], ['’n dobbelsteen', 'a dice'], [['’n bal', 'a ball'], ['’n blik', 'a tin'], ['’n gewone ronde tennisbal', 'a plain round tennis ball']], ['Dobbelsteen: alle vlakke is vierkante.', 'A dice: all faces are squares.']),
    A(5, ['Ek sien ’n sirkel van onder en ’n driehoek van die kant. Watter ding?', 'I see a circle from underneath and a triangle from the side. Which thing?'], ['’n keël', 'a cone'], [['’n blik', 'a tin'], ['’n bal', 'a ball'], ['’n dobbelsteen', 'a dice']], ['Rond onder, spits bo.', 'Round below, pointed above.'], 'soft-ice-cream'),
    A(1, ['Wat sien jy as jy van bo na ’n koppie kyk?', 'What do you see when you look down at a cup?'], ['’n sirkel', 'a circle'], [['’n driehoek', 'a triangle'], ['’n vierkant', 'a square'], ['niks', 'nothing']], ['Die rand is rond.', 'The rim is round.']),
  ],
);

// ================================================================= tables and picture graphs
const U4: Unit = unit(
  'maths-g3-tables-pictograms',
  ['Tabelle en prentegrafieke lees', 'Reading tables and picture graphs'],
  ['Wat vertel die tabel?', 'What does the table tell us?'],
  'bar-chart',
  [maths(3, 1, 'Data handling: tally marks and tables'), maths(3, 2, 'Data handling: read and interpret pictograms'), maths(3, 4, 'Data handling: answer questions about data in tables, pictograms and bar graphs')],
  [
    pg(['Tabelle', 'Tables'], ['’n Tabel het rye en kolomme. Dae: Maandag 5, Dinsdag 3, Woensdag 7. Lees die getal langs die naam.', 'A table has rows and columns. Days: Monday 5, Tuesday 3, Wednesday 7. Read the number next to the name.'], 'memo'),
    pg(['Prentegrafiek', 'Picture graph'], ['Elke prentjie is een kind. Honde: 6. Katte: 4. Visse: 2. Voëls: 5. Tel die prentjies in elke ry.', 'Each picture is one child. Dogs: 6. Cats: 4. Fish: 2. Birds: 5. Count the pictures in each row.'], undefined, undefined, D(PICTO4, [part('d', 100, 55, ['Honde: 6', 'Dogs: 6'], ['6 prentjies.', '6 pictures.']), part('c', 100, 117, ['Katte: 4', 'Cats: 4'], ['4 prentjies.', '4 pictures.']), part('f', 100, 179, ['Visse: 2', 'Fish: 2'], ['2 prentjies.', '2 pictures.']), part('b', 100, 241, ['Voëls: 5', 'Birds: 5'], ['5 prentjies.', '5 pictures.'])])),
    pg(['Antwoord die vrae', 'Answer the questions'], ['Die meeste: die grootste getal. Die minste: die kleinste. Altesaam: tel alles. Hoeveel meer: trek af.', 'The most: the biggest number. The fewest: the smallest. Altogether: add everything. How many more: take away.'], 'thinking-face'),
    pg(['Van telstrepies na tabel', 'From tally to table'], ['Tel die telstrepies. Skryf die getal in die tabel. Dan kan jy ’n staafgrafiek maak.', 'Count the tally marks. Write the number in the table. Then you can make a bar graph.'], 'clipboard'),
  ],
  [
    A(1, ['Maandag 5, Dinsdag 3, Woensdag 7. Watter dag het die meeste?', 'Monday 5, Tuesday 3, Wednesday 7. Which day has the most?'], ['Woensdag', 'Wednesday'], [['Maandag', 'Monday'], ['Dinsdag', 'Tuesday'], ['ewe veel', 'all the same']], ['7 is die grootste.', '7 is the biggest.']),
    A(1, ['Maandag 5, Dinsdag 3, Woensdag 7. Watter dag het die minste?', 'Monday 5, Tuesday 3, Wednesday 7. Which day has the fewest?'], ['Dinsdag', 'Tuesday'], [['Maandag', 'Monday'], ['Woensdag', 'Wednesday'], ['ewe min', 'all the same']], ['3 is die kleinste.', '3 is the smallest.']),
    A(1, ['Honde 6, katte 4, visse 2, voëls 5. Hoeveel honde?', 'Dogs 6, cats 4, fish 2, birds 5. How many dogs?'], '6', ['4', '5', '2'], ['Lees die tabel.', 'Read the table.'], 'dog'),
    A(1, ['Wat is een prentjie in die prentegrafiek?', 'What is one picture in the picture graph?'], ['een kind', 'one child'], [['twee kinders', 'two children'], ['die klas', 'the class'], ['tien kinders', 'ten children']], ['Een prentjie is een.', 'One picture is one.']),
    A(2, ['Honde 6, katte 4. Hoeveel meer honde?', 'Dogs 6, cats 4. How many more dogs?'], '2', ['10', '1', '3'], ['6 − 4 = 2.', '6 − 4 = 2.']),
    A(2, ['Honde 6, katte 4, visse 2, voëls 5. Wat is die minste?', 'Dogs 6, cats 4, fish 2, birds 5. Which is the fewest?'], ['visse', 'fish'], [['honde', 'dogs'], ['katte', 'cats'], ['voëls', 'birds']], ['2 is die kleinste.', '2 is the smallest.'], 'fish'),
    A(2, ['Honde 6, katte 4, visse 2, voëls 5. Wat is die meeste?', 'Dogs 6, cats 4, fish 2, birds 5. Which is the most?'], ['honde', 'dogs'], [['katte', 'cats'], ['visse', 'fish'], ['voëls', 'birds']], ['6 is die grootste.', '6 is the biggest.'], 'dog'),
    A(2, ['Ek tel telstrepies: 5 en 5 en 2. Hoeveel?', 'I count tally marks: 5 and 5 and 2. How many?'], '12', ['10', '11', '52'], ['5 + 5 + 2 = 12.', '5 + 5 + 2 = 12.']),
    A(2, ['Maandag 5 en Dinsdag 3. Saam?', 'Monday 5 and Tuesday 3. Together?'], '8', ['2', '7', '15'], ['5 + 3 = 8.', '5 + 3 = 8.']),
    A(3, ['Honde 6, katte 4, visse 2, voëls 5. Altesaam?', 'Dogs 6, cats 4, fish 2, birds 5. Altogether?'], '17', ['15', '16', '18'], ['6 + 4 + 2 + 5 = 17.', '6 + 4 + 2 + 5 = 17.']),
    A(3, ['Voëls 5 en visse 2. Hoeveel meer voëls?', 'Birds 5 and fish 2. How many more birds?'], '3', ['7', '2', '4'], ['5 − 2 = 3.', '5 − 2 = 3.']),
    A(3, ['Maandag 5, Dinsdag 3, Woensdag 7. Altesaam?', 'Monday 5, Tuesday 3, Wednesday 7. Altogether?'], '15', ['12', '14', '16'], ['5 + 3 + 7 = 15.', '5 + 3 + 7 = 15.']),
    A(3, ['Woensdag 7 en Dinsdag 3. Hoeveel meer op Woensdag?', 'Wednesday 7 and Tuesday 3. How many more on Wednesday?'], '4', ['10', '3', '5'], ['7 − 3 = 4.', '7 − 3 = 4.']),
    A(3, ['Ons maak ’n staafgrafiek. Hoe hoog is die staaf vir 6 honde?', 'We make a bar graph. How tall is the bar for 6 dogs?'], ['tot 6', 'up to 6'], [['tot 4', 'up to 4'], ['tot 2', 'up to 2'], ['tot 12', 'up to 12']], ['Die staaf is so hoog soos die getal.', 'The bar is as tall as the number.']),
    A(4, ['Honde 6, katte 4. Hoeveel diere in die twee rye saam?', 'Dogs 6, cats 4. How many animals in the two rows together?'], '10', ['2', '9', '11'], ['6 + 4 = 10.', '6 + 4 = 10.']),
    A(4, ['Ons vra 20 kinders. 6 kies honde, 4 katte, 2 visse. Die res kies voëls. Hoeveel?', 'We ask 20 children. 6 choose dogs, 4 cats, 2 fish. The rest choose birds. How many?'], '8', ['5', '12', '7'], ['6 + 4 + 2 = 12, 20 − 12 = 8.', '6 + 4 + 2 = 12, 20 − 12 = 8.']),
    A(4, ['Honde en voëls saam: hoeveel meer as katte en visse saam?', 'Dogs and birds together: how many more than cats and fish together?'], '5', ['11', '6', '1'], ['11 − 6 = 5.', '11 − 6 = 5.']),
    A(5, ['Honde 6. Ons kry 3 meer. Hoeveel meer honde as voëls (5)?', 'Dogs 6. We get 3 more. How many more dogs than birds (5)?'], '4', ['3', '1', '9'], ['6 + 3 = 9, 9 − 5 = 4.', '6 + 3 = 9, 9 − 5 = 4.']),
    A(1, ['Waarmee begin ons ’n staafgrafiek?', 'What do we start a bar graph with?'], ['die getalle in die tabel', 'the numbers in the table'], [['’n lekker', 'a sweet'], ['’n liedjie', 'a song'], ['’n skaal', 'a scale']], ['Gebruik die tabel.', 'Use the table.']),
  ],
);

// ================================================================= shopping sums, rand and cents
const U5: Unit = unit(
  'maths-g3-shopping-sums',
  ['Rekenaars by die winkel', 'Shopping sums'],
  ['Rand, sent en kleingeld', 'Rand, cents and change'],
  'shopping-cart',
  [maths(3, 1, 'Numbers, operations and relationships: money in rand and cents'), maths(3, 3, 'Numbers, operations and relationships: totals and change, convert rand to cents'), maths(3, 4, 'Numbers, operations and relationships: money problems')],
  [
    pg(['Rand en sent', 'Rand and cents'], ['R1 is 100c. R2 is 200c. 50c en 50c is R1. R3,50 is 3 rand en 50 sent.', 'R1 is 100c. R2 is 200c. 50c and 50c is R1. R3,50 is 3 rand and 50 cents.'], 'coin'),
    pg(['Pryslys', 'Price list'], ['Brood R14. Melk R17. Eiers R30. Tel by: 14 + 17 = 31. Brood en melk kos R31.', 'Bread R14. Milk R17. Eggs R30. Add: 14 + 17 = 31. Bread and milk cost R31.'], 'bread'),
    pg(['Kleingeld', 'Change'], ['Jy betaal R50 vir R31. Tel aan: R31 tot R40 is R9. R40 tot R50 is R10. Kleingeld: R19. Of: 50 − 31 = 19.', 'You pay R50 for R31. Count on: R31 to R40 is R9. R40 to R50 is R10. Change: R19. Or: 50 − 31 = 19.'], 'money-bag'),
    pg(['Genoeg geld?', 'Enough money?'], ['Jy het R20. ’n Bal kos R25. Het jy genoeg? Nee. Jy kort R5. 25 − 20 = 5.', 'You have R20. A ball costs R25. Do you have enough? No. You are R5 short. 25 − 20 = 5.'], 'soccer-ball'),
  ],
  [
    A(1, ['R1 is hoeveel sent?', 'R1 is how many cents?'], '100c', ['10c', '1c', '1 000c'], ['R1 = 100c.', 'R1 = 100c.']),
    A(1, ['R2 is hoeveel sent?', 'R2 is how many cents?'], '200c', ['20c', '2c', '102c'], ['2 × 100 = 200.', '2 × 100 = 200.']),
    A(1, ['50c en 50c is …', '50c and 50c is …'], 'R1', ['R5', '50c', 'R2'], ['50 + 50 = 100c = R1.', '50 + 50 = 100c = R1.']),
    A(1, ['Wat beteken R3,50?', 'What does R3,50 mean?'], ['3 rand en 50 sent', '3 rand and 50 cents'], [['35 rand', '35 rand'], ['3 sent en 50 rand', '3 cents and 50 rand'], ['350 rand', '350 rand']], ['Die komma skei rand en sent.', 'The comma separates rand and cents.']),
    A(2, ['Brood R14 en melk R17. Saam?', 'Bread R14 and milk R17. Together?'], 'R31', ['R3', 'R21', 'R41'], ['14 + 17 = 31.', '14 + 17 = 31.'], 'bread'),
    A(2, ['Jy betaal R20. Dit kos R13. Kleingeld?', 'You pay R20. It costs R13. Change?'], 'R7', ['R33', 'R6', 'R17'], ['20 − 13 = 7.', '20 − 13 = 7.']),
    A(2, ['300c is hoeveel rand?', '300c is how many rand?'], 'R3', ['R30', 'R300', 'R1'], ['300 ÷ 100 = 3.', '300 ÷ 100 = 3.']),
    A(2, ['R5 + R5 + R5 = …', 'R5 + R5 + R5 = …'], 'R15', ['R10', 'R55', 'R20'], ['5 + 5 + 5 = 15.', '5 + 5 + 5 = 15.']),
    A(2, ['Wat is meer: R1 of 80c?', 'Which is more: R1 or 80c?'], 'R1', ['80c', SAME, NOKNOW], ['R1 is 100c.', 'R1 is 100c.']),
    A(3, ['Jy betaal R50. Dit kos R31. Kleingeld?', 'You pay R50. It costs R31. Change?'], 'R19', ['R81', 'R29', 'R21'], ['50 − 31 = 19.', '50 − 31 = 19.']),
    A(3, ['Eiers R30 en brood R14. Saam?', 'Eggs R30 and bread R14. Together?'], 'R44', ['R16', 'R34', 'R54'], ['30 + 14 = 44.', '30 + 14 = 44.'], 'egg'),
    A(3, ['Hoeveel 50c-munte maak R5?', 'How many 50c coins make R5?'], '10', ['5', '2', '50'], ['2 vir elke rand: 5 × 2 = 10.', '2 for every rand: 5 × 2 = 10.']),
    A(3, ['Jy het R20. ’n Bal kos R25. Hoeveel kort jy?', 'You have R20. A ball costs R25. How much are you short?'], 'R5', ['R45', 'R4', 'R6'], ['25 − 20 = 5.', '25 − 20 = 5.'], 'soccer-ball'),
    A(3, ['Een skryfboek kos R8. 3 boeke kos …', 'One exercise book costs R8. 3 books cost …'], 'R24', ['R11', 'R16', 'R38'], ['3 × 8 = 24.', '3 × 8 = 24.'], 'notebook'),
    A(3, ['150c is hoeveel rand?', '150c is how many rand?'], 'R1,50', ['R15', 'R150', 'R15,00'], ['100c = R1 en 50c bly.', '100c = R1 and 50c is left.']),
    A(4, ['Melk R17 en eiers R30. Jy betaal R50. Kleingeld?', 'Milk R17 and eggs R30. You pay R50. Change?'], 'R3', ['R47', 'R13', 'R33'], ['17 + 30 = 47, 50 − 47 = 3.', '17 + 30 = 47, 50 − 47 = 3.']),
    A(4, ['R2,50 + R2,50 = …', 'R2,50 + R2,50 = …'], 'R5', ['R4', 'R2,50', 'R25'], ['250c + 250c = 500c = R5.', '250c + 250c = 500c = R5.']),
    A(4, ['Ek koop 2 broodjies teen R9 en betaal R20. Kleingeld?', 'I buy 2 rolls at R9 each and pay R20. Change?'], 'R2', ['R11', 'R18', 'R9'], ['2 × 9 = 18, 20 − 18 = 2.', '2 × 9 = 18, 20 − 18 = 2.']),
    A(5, ['Ek het R100. Ek spandeer R45 en dan R38. Hoeveel bly?', 'I have R100. I spend R45 and then R38. How much is left?'], 'R17', ['R83', 'R16', 'R27'], ['45 + 38 = 83, 100 − 83 = 17.', '45 + 38 = 83, 100 − 83 = 17.']),
    A(1, ['Wat is groter: R5 of 400c?', 'Which is bigger: R5 or 400c?'], 'R5', ['400c', SAME, NOKNOW], ['R5 = 500c is meer as 400c.', 'R5 = 500c is more than 400c.']),
  ],
);
void PINK;
void line;

export const UNITS_MATHS56: Unit[] = [U1, U2, U3, U4, U5];
