// Deep course "maths", units 61–64 (coverage gap-fill, round 1): circles and compass patterns, shape patterns in
// culture (compound shapes and transformations), collecting data in tables and intervals, reading data critically.
// Decimal comma in both languages (3,5), numbers with a gap (1 250). The numeric answers are computed from their
// expressions (see mathkit.ts) and checked by tests/deep-maths30.test.ts.
import { B, type Unit } from './kit';
import { at, c, circ, COL, k, line, pg, part, poly, rect } from './mathkit';

const cap = (grade: number, term: 1 | 2 | 3 | 4 | undefined, topic: string) => ({ grade, ...(term ? { term } : {}), subject: 'Mathematics', topic });

// ───────────────────────── 61: circles and compass patterns ─────────────────────────
const CIRCLE_PARTS = (() => {
  let s = circ(200, 150, 105, COL.blue);
  s += line(200, 150, 200, 45, 4, '#e0453a');
  const [x1, y1] = at(200, 150, 105, 315), [x2, y2] = at(200, 150, 105, 135);
  s += line(x1, y1, x2, y2, 4, '#2e9b4b');
  s += circ(200, 150, 6, '#333');
  return s;
})();
const FLOWER = (() => {
  const centres = [0, 60, 120, 180, 240, 300].map((a) => at(200, 150, 55, a));
  let s = '';
  const cols = ['#ffd3d3', '#ffe7a8', '#d3f0d3', '#cfe8ff', '#e5d6ff', '#ffd2a1'];
  centres.forEach((p, i) => (s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="55" fill="${cols[i]}" fill-opacity="0.55" stroke="#333" stroke-width="2"/>`));
  s += `<circle cx="200" cy="150" r="55" fill="#fff" fill-opacity="0.4" stroke="#333" stroke-width="2"/>`;
  s += poly(centres, 'none', 'stroke-dasharray="6 4"');
  centres.forEach((p) => (s += circ(p[0], p[1], 4, '#e0453a')));
  s += circ(200, 150, 4, '#333');
  return s;
})();
const FP = [0, 60, 120, 180, 240, 300].map((a) => at(200, 150, 55, a).map(Math.round));

const u61: Unit = {
  id: 'maths-circles-compass',
  title: B('Sirkels en passerpatrone', 'Circles and compass patterns'),
  blurb: B('Radius, middellyn en ŉ blom van ses blare met net ŉ passer.', 'Radius, diameter and a six-petal flower with just a compass.'),
  pic: 'compass',
  ages: ['9-11'],
  caps: [cap(4, 1, 'Properties of 2-D shapes'), cap(6, 3, 'Properties of 2-D shapes')],
  pages: [
    pg(
      ['Die dele van ŉ sirkel', 'The parts of a circle'],
      [
        'Elke punt op ŉ sirkel is ewe ver van die middelpunt. Die rondte self heet die omtrek.\n\nDie radius is die lyn van die middelpunt na die omtrek. Die middellyn (deursnee) gaan van een kant deur die middelpunt na die ander kant.\n\nDie middellyn is altyd twee keer so lank as die radius: middellyn = 2 × radius. As die radius 5 cm is, is die middellyn 10 cm.',
        'Every point on a circle is the same distance from the centre. The round edge itself is called the circumference.\n\nThe radius is the line from the centre to the circumference. The diameter goes from one side through the centre to the other side.\n\nThe diameter is always twice as long as the radius: diameter = 2 × radius. If the radius is 5 cm, the diameter is 10 cm.',
      ],
      {
        diagram: {
          svg: CIRCLE_PARTS,
          parts: [
            part('centre', 200, 150, ['Middelpunt', 'Centre'], ['Die punt in die middel. Al die punte op die sirkel is ewe ver hiervandaan.', 'The point in the middle. All the points on the circle are the same distance from here.']),
            part('radius', 200, 100, ['Radius', 'Radius'], ['Die rooi lyn: van die middelpunt na die omtrek.', 'The red line: from the centre to the circumference.']),
            part('diameter', 165, 185, ['Middellyn', 'Diameter'], ['Die groen lyn: deur die middelpunt van kant tot kant. Dit is 2 × die radius.', 'The green line: through the centre from side to side. It is 2 × the radius.']),
            part('circ', 286, 202, ['Omtrek', 'Circumference'], ['Die rand van die sirkel: die afstand heeltemal rondom.', 'The edge of the circle: the distance all the way around.']),
            part('inside', 240, 175, ['Binne die sirkel', 'Inside the circle'], ['Die oppervlak binne die omtrek.', 'The surface inside the circumference.']),
          ],
        },
      },
    ),
    pg(
      ['Teken met ŉ passer', 'Drawing with a compass'],
      [
        'ŉ Passer het een punt wat vasstaan en ŉ potlood wat ronddraai. Die afstand tussen die punt en die potlood is die opening.\n\nDie opening is die radius van die sirkel. Maak die opening 3 cm, dan teken jy ŉ sirkel met radius 3 cm en middellyn 6 cm.\n\nOm ŉ sirkel met middellyn 10 cm te teken: radius = 10 ÷ 2 = 5 cm, dus maak jy die opening 5 cm.\n\nPlaas die punt stewig op die middelpunt en draai die passer in een vloeiende beweging.',
        'A compass has one point that stays still and a pencil that turns around. The distance between the point and the pencil is the opening.\n\nThe opening is the radius of the circle. Make the opening 3 cm and you draw a circle with radius 3 cm and diameter 6 cm.\n\nTo draw a circle with a diameter of 10 cm: radius = 10 ÷ 2 = 5 cm, so you set the opening to 5 cm.\n\nPlace the point firmly on the centre and turn the compass in one smooth movement.',
      ],
      { pic: 'compass' },
    ),
    pg(
      ['Die ses-blaar-blom', 'The six-petal flower'],
      [
        'Teken ŉ sirkel met enige opening. Sit die passerpunt op die sirkel en teken ŉ boog deur die middelpunt. Dit sny die sirkel in ŉ nuwe punt. Verskuif die punt na dié nuwe punt en herhaal. Jy kom presies ses keer rond en land terug waar jy begin het!\n\nDie rede: die radius pas presies 6 keer om die omtrek. Verbind die ses punte en jy kry ŉ seshoek met sye so lank as die radius. Die ses oorvleuelende boë vorm ŉ blom met ses blare.',
        'Draw a circle with any opening. Put the compass point on the circle and draw an arc through the centre. It cuts the circle at a new point. Move the point to that new point and repeat. You go round exactly six times and land back where you began!\n\nThe reason: the radius fits exactly 6 times around the circumference. Join the six points and you get a hexagon with sides as long as the radius. The six overlapping arcs form a flower with six petals.',
      ],
      {
        diagram: {
          svg: FLOWER,
          parts: [
            part('centre', 200, 150, ['Middelpunt', 'Centre'], ['Hier begin die eerste sirkel.', 'The first circle starts here.']),
            part('p1', FP[0][0], FP[0][1], ['Eerste punt', 'First point'], ['Een van die ses punte op die sirkel, elk een radius van die middelpunt.', 'One of the six points on the circle, each one radius from the centre.']),
            part('p2', FP[2][0], FP[2][1], ['Derde punt', 'Third point'], ['Elke punt is een passer-opening van die vorige.', 'Each point is one compass opening from the previous one.']),
            part('hex', Math.round((FP[0][0] + FP[1][0]) / 2), Math.round((FP[0][1] + FP[1][1]) / 2), ['Seshoek-sy', 'Hexagon side'], ['Die stippellyn tussen twee punte is so lank as die radius.', 'The dashed line between two points is as long as the radius.']),
            part('petal', 200, 108, ['ŉ Blaar', 'A petal'], ['Waar twee sirkels oorvleuel, vorm ŉ blaar.', 'Where two circles overlap, a petal forms.']),
          ],
        },
      },
    ),
    pg(
      ['Sirkels om ons', 'Circles around us'],
      [
        'Sirkels is oral: wiele, muntstukke, horlosiewysers se pad, pizza’s, die Son en die Maan.\n\nWanneer sirkels mekaar raak, is die afstand tussen die middelpunte die som van die radiusse: twee sirkels met radius 7 cm en 5 cm wat raak, het middelpunte 12 cm van mekaar af.\n\nDie omtrek van ŉ sirkel is ŉ bietjie meer as 3 keer sy middellyn. ŉ Wiel met middellyn 70 cm rol ongeveer 3 × 70 = 210 cm in een draai.',
        'Circles are everywhere: wheels, coins, the path of a clock’s hand, pizzas, the Sun and the Moon.\n\nWhen circles touch, the distance between the centres is the sum of the radii: two circles with radii 7 cm and 5 cm that touch have centres 12 cm apart.\n\nThe circumference of a circle is a little more than 3 times its diameter. A wheel with a diameter of 70 cm rolls about 3 × 70 = 210 cm in one turn.',
      ],
      { pic: 'bicycle', fun: ['Ndebele-vroue verf dikwels geometriese patrone op huismure: sirkels, driehoeke en reghoeke.', 'Ndebele women often paint geometric patterns on house walls: circles, triangles and rectangles.'] },
    ),
  ],
  asks: [
    c(1, ['ŉ Sirkel het ŉ radius van 5 cm. Wat is die middellyn?', 'A circle has a radius of 5 cm. What is the diameter?'], '2 × 5', '# cm', ['=A÷2', '=A+5', '=A×2'], ['Middellyn = 2 × radius = 10 cm.', 'Diameter = 2 × radius = 10 cm.']),
    c(1, ['ŉ Sirkel het ŉ middellyn van 12 cm. Wat is die radius?', 'A circle has a diameter of 12 cm. What is the radius?'], '12 ÷ 2', '# cm', ['=A×2', '=12 − 2', '=A+2'], ['Radius = middellyn ÷ 2 = 6 cm.', 'Radius = diameter ÷ 2 = 6 cm.']),
    k(1, ['Wat noem ons die punt in die middel van ŉ sirkel?', 'What do we call the point in the middle of a circle?'], ['Die middelpunt', 'The centre'], [['Die radius van die sirkel', 'The radius of the circle'], ['Die middellyn van die sirkel', 'The diameter of the circle'], ['Die omtrek van die sirkel', 'The circumference of the circle']], ['Al die punte op die sirkel is ewe ver van die middelpunt.', 'All the points on the circle are the same distance from the centre.']),
    k(1, ['Wat noem ons die afstand rondom ŉ sirkel?', 'What do we call the distance all the way around a circle?'], ['Die omtrek', 'The circumference'], [['Die radius van die sirkel', 'The radius of the circle'], ['Die middellyn van die sirkel', 'The diameter of the circle'], ['Die middelpunt van die sirkel', 'The centre of the circle']], ['Die omtrek is die rand van die sirkel.', 'The circumference is the edge of the circle.']),
    c(2, ['ŉ Passer met ŉ opening van 4 cm teken ŉ sirkel. Wat is die middellyn?', 'A compass with an opening of 4 cm draws a circle. What is the diameter?'], '2 × 4', '# cm', ['=A÷2', '=A+4', '=A×2'], ['Die opening is die radius: 4 cm; die middellyn is 2 × 4 = 8 cm.', 'The opening is the radius: 4 cm; the diameter is 2 × 4 = 8 cm.']),
    c(2, ['Jy wil ŉ sirkel met ŉ middellyn van 10 cm teken. Wat moet die passeropening wees?', 'You want to draw a circle with a diameter of 10 cm. What must the compass opening be?'], '10 ÷ 2', '# cm', ['=A×2', '=10 − 2', '=A+1'], ['Die opening is die radius: 10 ÷ 2 = 5 cm.', 'The opening is the radius: 10 ÷ 2 = 5 cm.']),
    k(2, ['Watter lyn loop van die middelpunt na die omtrek?', 'Which line goes from the centre to the circumference?'], ['Die radius', 'The radius'], [['Die middellyn', 'The diameter'], ['Die omtrek', 'The circumference'], ['Die boog', 'The arc']], ['Die radius is die lyn van die middel na die rand.', 'The radius is the line from the middle to the edge.']),
    k(2, ['Watter lyn gaan deur die middelpunt van een kant van die sirkel na die ander?', 'Which line goes through the centre from one side of the circle to the other?'], ['Die middellyn', 'The diameter'], [['Die radius van die sirkel', 'The radius of the circle'], ['Die omtrek van die sirkel', 'The circumference of the circle'], ['Die boog van die sirkel', 'The arc of the circle']], ['Die middellyn is die langste reguit lyn in ŉ sirkel.', 'The diameter is the longest straight line in a circle.']),
    c(2, ['ŉ Wiel het ŉ radius van 35 cm. Wat is sy middellyn?', 'A wheel has a radius of 35 cm. What is its diameter?'], '2 × 35', '# cm', ['=A÷2', '=A+35', '=A÷10'], ['2 × 35 = 70 cm.', '2 × 35 = 70 cm.'], 'bicycle'),
    c(2, ['Vyf sirkels met ŉ middellyn van 18 cm lê langs mekaar in ŉ ry. Hoe lank is die ry?', 'Five circles with a diameter of 18 cm lie next to each other in a row. How long is the row?'], '5 × 18', '# cm', ['=5 × 9', '=A+18', '=5 + 18'], ['5 × 18 = 90 cm.', '5 × 18 = 90 cm.']),
    c(3, ['Skat die omtrek van ŉ sirkel met ŉ middellyn van 10 cm (gebruik 3 × middellyn).', 'Estimate the circumference of a circle with a diameter of 10 cm (use 3 × diameter).'], '3 × 10', '# cm', ['=10 + 3', '=A÷10', '=A×2'], ['Omtrek ≈ 3 × 10 = 30 cm. (Die regte waarde is ongeveer 31,4 cm.)', 'Circumference ≈ 3 × 10 = 30 cm. (The real value is about 31,4 cm.)']),
    c(3, ['ŉ Seshoek in ŉ sirkel met radius 8 cm het sye so lank as die radius. Wat is die omtrek van die seshoek?', 'A hexagon in a circle with a radius of 8 cm has sides as long as the radius. What is the perimeter of the hexagon?'], '6 × 8', '# cm', ['=6 × 16', '=8 × 8', '=A÷6'], ['6 sye van 8 cm: 6 × 8 = 48 cm.', '6 sides of 8 cm: 6 × 8 = 48 cm.']),
    k(3, ['Hoeveel keer pas die radius om die omtrek in die blom-patroon met ŉ passer?', 'How many times does the radius fit around the circumference in the compass flower pattern?'], ['6', '6'], [['4', '4'], ['5', '5'], ['8', '8']], ['Die ses sprongetjies kom presies by die beginpunt uit.', 'The six jumps land exactly on the starting point.']),
    c(3, ['Twee sirkels raak mekaar. Die radiusse is 7 cm en 5 cm. Hoe ver is die middelpunte van mekaar af?', 'Two circles touch each other. The radii are 7 cm and 5 cm. How far apart are the centres?'], '7 + 5', '# cm', ['=7 − 5', '=7 × 5', '=A+2'], ['Die afstand is die twee radiusse saam: 7 + 5 = 12 cm.', 'The distance is the two radii together: 7 + 5 = 12 cm.']),
    k(3, ['Watter lengte is die langste?', 'Which length is the longest?'], ['0,05 m', '0,05 m'], [['Die radius van ŉ sirkel met middellyn 9 cm', 'The radius of a circle with diameter 9 cm'], ['Die middellyn van ŉ sirkel met radius 2 cm', 'The diameter of a circle with radius 2 cm'], ['48 mm', '48 mm']], ['In cm: 0,05 m = 5 cm; radius 4,5 cm; middellyn 4 cm; 48 mm = 4,8 cm. Die langste is 5 cm.', 'In cm: 0,05 m = 5 cm; radius 4,5 cm; diameter 4 cm; 48 mm = 4,8 cm. The longest is 5 cm.']),
    c(3, ['ŉ Klein sirkel het ŉ middellyn van 4 cm. ŉ Groot sirkel het ŉ radius 3 keer so lank as die klein een se radius. Wat is die groot sirkel se middellyn?', 'A small circle has a diameter of 4 cm. A big circle has a radius 3 times as long as the radius of the small one. What is the diameter of the big circle?'], '3 × 4', '# cm', ['=3 × 4 ÷ 2', '=3 + 4', '=A+4'], ['Klein radius 2 cm; groot radius 6 cm; groot middellyn 12 cm (3 × 4).', 'Small radius 2 cm; big radius 6 cm; big diameter 12 cm (3 × 4).']),
    k(4, ['Kim sê die middellyn van ŉ sirkel is die helfte van die radius. Wat is verkeerd?', 'Kim says the diameter of a circle is half the radius. What is wrong?'], ['Die middellyn is twee keer die radius.', 'The diameter is twice the radius.'], [['Niks is verkeerd: sy is heeltemal reg.', 'Nothing is wrong: she is completely right.'], ['Die middellyn is net so lank as die radius.', 'The diameter is just as long as the radius.'], ['Die middellyn is drie keer so lank as die radius.', 'The diameter is three times as long as the radius.']], ['Die middellyn gaan van kant tot kant: twee radiusse.', 'The diameter goes from side to side: two radii.']),
    c(4, ['Drie sirkels met ŉ middellyn van 6 cm raak mekaar in ŉ ry. Hoe ver is die middelpunt van die eerste van die middelpunt van die derde?', 'Three circles with a diameter of 6 cm touch each other in a row. How far is the centre of the first from the centre of the third?'], '2 × 6', '# cm', ['=6', '=3 × 6', '=A+3'], ['Elke aangrensende paar se middelpunte is een middellyn (6 cm) uitmekaar: 2 × 6 = 12 cm.', 'The centres of each neighbouring pair are one diameter (6 cm) apart: 2 × 6 = 12 cm.']),
    c(4, ['ŉ Muntstuk het ŉ middellyn van 2,4 cm. Hoe lank is ŉ ry van 10 muntstukke langs mekaar?', 'A coin has a diameter of 2,4 cm. How long is a row of 10 coins next to each other?'], '10 × 2,4', '# cm', ['=A÷10', '=10 + 2,4', '=A×10'], ['10 × 2,4 = 24 cm (maal met 10: die komma skuif een plek).', '10 × 2,4 = 24 cm (times 10: the comma moves one place).'], 'coin'),
    c(4, ['ŉ Fietswiel het ŉ middellyn van 70 cm. Ongeveer hoeveel meter rol dit in 10 volle draaie? (gebruik omtrek ≈ 3 × middellyn)', 'A bicycle wheel has a diameter of 70 cm. About how many metres does it roll in 10 full turns? (use circumference ≈ 3 × diameter)'], '3 × 70 × 10 ÷ 100', '# m', ['=3 × 70 × 10', '=A÷10', '=A+10'], ['Een draai: 3 × 70 = 210 cm; tien draaie: 2 100 cm = 21 m.', 'One turn: 3 × 70 = 210 cm; ten turns: 2 100 cm = 21 m.'], 'bicycle'),
    k(4, ['ŉ Sirkel word getrek met ŉ passeropening van 3 cm. Watter stelling is waar?', 'A circle is drawn with a compass opening of 3 cm. Which statement is true?'], ['Elke punt op die sirkel is 3 cm van die middelpunt.', 'Every point on the circle is 3 cm from the centre.'], [['Die sirkel is 3 cm breed van een kant na die ander.', 'The circle is 3 cm wide from one side to the other.'], ['Die sirkel is 3 cm lank al die pad rondom.', 'The circle is 3 cm long all the way around.'], ['Net die hoogste punt is 3 cm van die middelpunt af.', 'Only the highest point is 3 cm from the centre.']], ['Die opening is die radius; die breedte (middellyn) is 6 cm.', 'The opening is the radius; the width (diameter) is 6 cm.']),
    c(5, ['Ses sirkels met radius 5 cm word om ŉ sewende in die middel geplaas en raak dit. Hoe wyd is die hele groep, deur die middel gemeet?', 'Six circles of radius 5 cm are placed around a seventh in the middle and touch it. How wide is the whole group, measured through the centre?'], '3 × 2 × 5', '# cm', ['=2 × 2 × 5', '=5 × 5', '=A+10'], ['Drie sirkels in ŉ ry: 3 middellyne van 10 cm = 30 cm.', 'Three circles in a row: 3 diameters of 10 cm = 30 cm.']),
    c(5, ['ŉ Seshoek in ŉ sirkel het ŉ omtrek van 54 cm. Wat is die radius van die sirkel?', 'A hexagon in a circle has a perimeter of 54 cm. What is the radius of the circle?'], '54 ÷ 6', '# cm', ['=54 ÷ 3', '=54 ÷ 2', '=A+2'], ['Die seshoek het 6 gelyke sye, elk so lank as die radius: 54 ÷ 6 = 9 cm.', 'The hexagon has 6 equal sides, each as long as the radius: 54 ÷ 6 = 9 cm.']),
    k(5, ['Ronde koekblikke het ŉ middellyn van 24 cm. Hoeveel pas langs mekaar op ŉ rak van 1,5 m lank?', 'Round cake tins have a diameter of 24 cm. How many fit next to each other on a shelf 1,5 m long?'], ['6', '6'], [['7', '7'], ['5', '5'], ['8', '8']], ['1,5 m = 150 cm. 6 tinne neem 144 cm en 7 tinne sou 168 cm neem: 6 pas.', '1,5 m = 150 cm. 6 tins take 144 cm and 7 tins would take 168 cm: 6 fit.']),
  ],
};

export const UNITS_MATHS32: Unit[] = [u61];
