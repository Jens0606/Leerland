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


// ───────────────────────── 62: compound shapes and patterns in culture ─────────────────────────
const L_SHAPE = (() => {
  const q = 40;
  let s = '';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) s += `<rect x="${60 + i * q}" y="${150 + j * q}" width="${q}" height="${q}" fill="#cfe8ff" stroke="#7a9cc0" stroke-width="1"/>`;
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) s += `<rect x="${60 + i * q}" y="${70 + j * q}" width="${q}" height="${q}" fill="#ffe7a8" stroke="#c0a460" stroke-width="1"/>`;
  s += `<path d="M60 70 H140 V150 H220 V230 H60 Z" fill="none" stroke="#333" stroke-width="3" stroke-linejoin="round"/>`;
  s += line(60, 150, 140, 150, 3, '#e0453a', 'stroke-dasharray="6 4"');
  return s;
})();
const PINWHEEL = (() => {
  const rot = (x: number, y: number, a: number): [number, number] => {
    const r = (a * Math.PI) / 180, dx = x - 200, dy = y - 150;
    return [200 + dx * Math.cos(r) - dy * Math.sin(r), 150 + dx * Math.sin(r) + dy * Math.cos(r)];
  };
  const cols = [COL.pnk, COL.yel, COL.grn, COL.blue];
  let s = '';
  for (let i = 0; i < 4; i++) s += poly([[200, 150], rot(200, 55, i * 90), rot(270, 55, i * 90)], cols[i]);
  s += circ(200, 150, 5, '#333');
  return s;
})();

const u62: Unit = {
  id: 'maths-shapes-patterns-culture',
  title: B('Saamgestelde vorms en patrone in kultuur', 'Compound shapes and patterns in culture'),
  blurb: B('Bou groot vorms uit klein stukkies en lees die patrone van Ndebele-mure tot heuningkoeke.', 'Build big shapes from small pieces and read the patterns from Ndebele walls to honeycombs.'),
  pic: 'artist-palette',
  ages: ['9-11'],
  caps: [cap(4, 3, 'Transformations'), cap(5, 4, 'Transformations'), cap(6, 3, 'Transformations'), cap(6, 3, 'Symmetry')],
  pages: [
    pg(
      ['Bou saamgestelde vorms', 'Build compound shapes'],
      [
        'ŉ Saamgestelde vorm is gemaak van twee of meer eenvoudige vorms wat aanmekaar geheg is. Twee vierkante langs mekaar maak ŉ reghoek; ŉ reghoek en ŉ vierkant kan ŉ L-vorm maak.\n\nDie oppervlakte is die som van die dele. L-vorm: ŉ reghoek van 4 by 2 (8 blokkies) en ŉ vierkant van 2 by 2 (4 blokkies) gee 8 + 4 = 12 blokkies.\n\nOm ŉ stuk uit te sny, trek jy af: ŉ reghoek van 6 by 3 met ŉ vierkant van 2 by 2 uit ŉ hoek gesny: 18 − 4 = 14.',
        'A compound shape is made of two or more simple shapes joined together. Two squares side by side make a rectangle; a rectangle and a square can make an L-shape.\n\nThe area is the sum of the parts. L-shape: a rectangle of 4 by 2 (8 blocks) and a square of 2 by 2 (4 blocks) gives 8 + 4 = 12 blocks.\n\nTo cut a piece out, you subtract: a rectangle of 6 by 3 with a square of 2 by 2 cut from a corner: 18 − 4 = 14.',
      ],
      {
        diagram: {
          svg: L_SHAPE,
          parts: [
            part('rect', 140, 190, ['Reghoek 4 by 2', 'Rectangle 4 by 2'], ['Die onderste deel: 8 blokkies.', 'The bottom part: 8 blocks.']),
            part('sq', 100, 110, ['Vierkant 2 by 2', 'Square 2 by 2'], ['Die boonste deel: 4 blokkies.', 'The top part: 4 blocks.']),
            part('join', 100, 150, ['Die las', 'The join'], ['Die rooi stippellyn is waar die twee vorms aanmekaar sit.', 'The red dotted line is where the two shapes are joined.']),
            part('whole', 200, 190, ['Die hele L-vorm', 'The whole L-shape'], ['Oppervlakte = 8 + 4 = 12 blokkies.', 'Area = 8 + 4 = 12 blocks.']),
            part('outer', 140, 70, ['Buiterand', 'Outside edge'], ['Die omtrek is net die buiterand, nie die las nie.', 'The perimeter is only the outside edge, not the join.']),
          ],
        },
      },
    ),
    pg(
      ['Skuif-patrone (translasie)', 'Sliding patterns (translation)'],
      [
        'In ŉ randpatroon herhaal ŉ eenheid homself deur te skuif sonder om te draai of te omkeer. ŉ Eenheid van driehoek, vierkant, sirkel herhaal: ▲ ■ ● ▲ ■ ●.\n\nOm die 20ste vorm te kry, deel 20 deur 3: 20 ÷ 3 = 6 res 2. Ses volle eenhede en dan die 2de vorm van die eenheid: ■.\n\nTotale: ŉ eenheid van 4 teëls word 15 keer herhaal: 15 × 4 = 60 teëls.',
        'In a border pattern a unit repeats itself by sliding without turning or flipping. A unit of triangle, square, circle repeats: ▲ ■ ● ▲ ■ ●.\n\nTo find the 20th shape, divide 20 by 3: 20 ÷ 3 = 6 remainder 2. Six full units and then the 2nd shape of the unit: ■.\n\nTotals: a unit of 4 tiles repeated 15 times: 15 × 4 = 60 tiles.',
      ],
      { pic: 'black-large-square' },
    ),
    pg(
      ['Draai-patrone (rotasie)', 'Turning patterns (rotation)'],
      [
        'ŉ Draaipatroon sit ŉ vorm rondom ŉ middelpunt deur dit telkens met dieselfde hoek te draai. ŉ Volle draai is 360°; ŉ kwartdraai is 360° ÷ 4 = 90°; ŉ halfdraai is 180°.\n\nŉ Windmeulentjie met 4 lemme: elke lem is 90° gedraai van die vorige. Met 8 lemme is dit 360° ÷ 8 = 45° tussen lemme.\n\nDraai jy ŉ vorm 40° elke keer, kry jy 360 ÷ 40 = 9 kopieë wat die ring voltooi.',
        'A turning pattern places a shape around a centre by turning it by the same angle each time. A full turn is 360°; a quarter turn is 360° ÷ 4 = 90°; a half turn is 180°.\n\nA pinwheel with 4 blades: each blade is turned 90° from the previous one. With 8 blades it is 360° ÷ 8 = 45° between blades.\n\nIf you turn a shape 40° each time, you get 360 ÷ 40 = 9 copies that complete the ring.',
      ],
      {
        diagram: {
          svg: PINWHEEL,
          parts: [
            part('centre', 200, 150, ['Draaipunt', 'Centre of turning'], ['Die punt waarom alles draai.', 'The point everything turns around.']),
            part('b1', 225, 85, ['Lem 1', 'Blade 1'], ['Die beginvorm.', 'The starting shape.']),
            part('b2', 265, 175, ['Lem 2', 'Blade 2'], ['ŉ Kwartdraai (90°) vanaf lem 1.', 'A quarter turn (90°) from blade 1.']),
            part('b3', 175, 215, ['Lem 3', 'Blade 3'], ['ŉ Halfdraai (180°) vanaf lem 1.', 'A half turn (180°) from blade 1.']),
            part('b4', 135, 125, ['Lem 4', 'Blade 4'], ['Driekwartdraai (270°) vanaf lem 1.', 'A three-quarter turn (270°) from blade 1.']),
          ],
        },
      },
    ),
    pg(
      ['Spieëlpatrone, teëls en kultuur', 'Mirror patterns, tiles and culture'],
      [
        'ŉ Spieëlbeeld (refleksie) draai ŉ vorm om oor ŉ lyn. ŉ Skoenlapper se vlerke is spieëlbeelde. Ndebele-muurskilderye, Basotho-komberse en Zoeloe-krale gebruik driehoeke, ruite en strepe in simmetriese patrone.\n\nSommige vorms pas sonder gapings: gelyksydige driehoeke (6 by ŉ punt, 6 × 60° = 360°), vierkante (4 × 90° = 360°) en gewone seshoeke (3 × 120° = 360°), soos in ŉ heuningkoek. Gewone vyfhoeke pas nie.\n\nŉ Mure van 300 cm by 200 cm met vierkantige teëls van 20 cm: 300 ÷ 20 = 15 teëls lank en 200 ÷ 20 = 10 teëls hoog: 150 teëls.',
        'A mirror image (reflection) flips a shape over a line. A butterfly’s wings are mirror images. Ndebele wall paintings, Basotho blankets and Zulu beadwork use triangles, diamonds and stripes in symmetrical patterns.\n\nSome shapes fit without gaps: equilateral triangles (6 at a point, 6 × 60° = 360°), squares (4 × 90° = 360°) and regular hexagons (3 × 120° = 360°), like in a honeycomb. Regular pentagons do not.\n\nA wall of 300 cm by 200 cm with square tiles of 20 cm: 300 ÷ 20 = 15 tiles long and 200 ÷ 20 = 10 tiles high: 150 tiles.',
      ],
      { pic: 'honeybee', fun: ['Bye bou seshoekige selle omdat seshoeke sonder gapings pas en die minste was gebruik.', 'Bees build hexagonal cells because hexagons fit without gaps and use the least wax.'] },
    ),
  ],
  asks: [
    k(1, ['Twee vierkante wat sy aan sy geplaas word, vorm ŉ…', 'Two squares placed side by side make a…'], ['reghoek', 'a rectangle'], [['groot driehoek', 'big triangle'], ['ronde sirkel', 'round circle'], ['soliede kubus', 'solid cube']], ['Twee ewe groot vierkante langs mekaar gee ŉ reghoek wat twee keer so lank as breed is.', 'Two equal squares side by side give a rectangle twice as long as it is wide.']),
    c(1, ['ŉ Saamgestelde vorm bestaan uit 3 vierkante van 4 cm² elk. Wat is die oppervlakte?', 'A compound shape is made of 3 squares of 4 cm² each. What is its area?'], '3 × 4', '# cm²', ['=3 + 4', '=A×4', '=A÷3'], ['3 × 4 = 12 cm².', '3 × 4 = 12 cm².']),
    k(1, ['Die patroon ▲ ■ ▲ ■ skuif langs ŉ lyn en bly dieselfde. Watter transformasie is dit?', 'The pattern ▲ ■ ▲ ■ slides along a line and stays the same. Which transformation is it?'], ['Translasie (skuif)', 'Translation (slide)'], [['Rotasie (ŉ draai)', 'Rotation (a turn)'], ['Refleksie (ŉ omkeer)', 'Reflection (a flip)'], ['Vergroting (groter gemaak)', 'Enlargement (made bigger)']], ['By ŉ skuif beweeg die vorm sonder om te draai of om te keer.', 'In a slide the shape moves without turning or flipping.']),
    c(1, ['ŉ Volle draai is 360°. Hoeveel graad is ŉ kwartdraai?', 'A full turn is 360°. How many degrees is a quarter turn?'], '360 ÷ 4', '# °', ['=360 ÷ 2', '=360 ÷ 8', '=360 ÷ 3'], ['360° ÷ 4 = 90°.', '360° ÷ 4 = 90°.']),
    c(2, ['ŉ L-vorm bestaan uit ŉ reghoek van 4 by 2 en ŉ vierkant van 2 by 2. Hoeveel blokkies is die oppervlakte?', 'An L-shape is made of a rectangle of 4 by 2 and a square of 2 by 2. How many blocks is the area?'], '4 × 2 + 2 × 2', '#', ['=4 × 2', '=4 + 2 + 2 + 2', '=A+4'], ['8 + 4 = 12 blokkies.', '8 + 4 = 12 blocks.']),
    c(2, ['ŉ Windmeulentjie het 8 ewe groot lemme om ŉ middelpunt. ŉ Volle draai is 360°. Hoeveel graad is daar tussen twee lemme langs mekaar?', 'A pinwheel has 8 equal blades around a centre. A full turn is 360°. How many degrees are between two neighbouring blades?'], '360 ÷ 8', '# °', ['=360 ÷ 4', '=360 ÷ 6', '=A+5'], ['ŉ Volle draai is 360°: 360 ÷ 8 = 45°.', 'A full turn is 360°: 360 ÷ 8 = 45°.']),
    k(2, ['Watter gewone vorm pas op sy eie sonder gapings (tessellasie)?', 'Which regular shape fits by itself without gaps (tessellates)?'], ['Gewone seshoek', 'Regular hexagon'], [['Gewone vyfhoek', 'Regular pentagon'], ['Gewone agthoek', 'Regular octagon'], ['Sirkel', 'Circle']], ['3 seshoeke by ŉ punt: 3 × 120° = 360°, sonder gaping.', '3 hexagons at a point: 3 × 120° = 360°, with no gap.']),
    k(2, ['ŉ Randpatroon herhaal ▲ ■ ● om en om. Watter vorm is die 20ste?', 'A border pattern repeats ▲ ■ ● over and over. Which shape is the 20th?'], ['■', '■'], [['▲', '▲'], ['●', '●'], ['Dit kan nie bepaal word nie.', 'It cannot be worked out.']], ['20 ÷ 3 = 6 res 2: ses eenhede en dan die 2de vorm: ■.', '20 ÷ 3 = 6 remainder 2: six units and then the 2nd shape: ■.']),
    c(2, ['ŉ Randpatroon herhaal ŉ eenheid van 4 teëls 15 keer. Hoeveel teëls?', 'A border pattern repeats a unit of 4 tiles 15 times. How many tiles?'], '15 × 4', '#', ['=15 + 4', '=A÷10', '=A+4'], ['15 × 4 = 60 teëls.', '15 × 4 = 60 tiles.']),
    k(2, ['ŉ Skoenlapper se twee vlerke is…', 'A butterfly’s two wings are…'], ['spieëlbeelde van mekaar', 'mirror images of each other'], [['groter kopieë van mekaar', 'bigger copies of each other'], ['skuiwe langs dieselfde lyn', 'slides along the same line'], ['gedraaide kopieë van mekaar', 'turned copies of each other']], ['Daar is ŉ lyn van simmetrie in die middel van die liggaam.', 'There is a line of symmetry down the middle of the body.'], 'butterfly'),
    c(3, ['Ses gelyksydige driehoeke ontmoet by ŉ punt, elk met ŉ hoek van 60°. Wat is die totaal?', 'Six equilateral triangles meet at a point, each with an angle of 60°. What is the total?'], '6 × 60', '# °', ['=6 + 60', '=A÷2', '=A+60'], ['6 × 60° = 360°: ŉ volle draai, dus geen gaping nie.', '6 × 60° = 360°: a full turn, so no gap.']),
    c(3, ['ŉ Gewone seshoek het hoeke van 120°. ŉ Volle draai is 360°. Hoeveel seshoeke pas om ŉ punt?', 'A regular hexagon has angles of 120°. A full turn is 360°. How many hexagons fit around a point?'], '360 ÷ 120', '#', ['=A+1', '=A×2', '=A+2'], ['360 ÷ 120 = 3 seshoeke, soos in ŉ heuningkoek.', '360 ÷ 120 = 3 hexagons, as in a honeycomb.']),
    c(3, ['ŉ Reghoek van 6 by 3 het ŉ vierkant van 2 by 2 uit ŉ hoek gesny. Wat is die oppervlakte wat oorbly?', 'A rectangle of 6 by 3 has a square of 2 by 2 cut out of a corner. What area is left?'], '6 × 3 − 2 × 2', '#', ['=6 × 3', '=6 × 3 + 2 × 2', '=A−4'], ['18 − 4 = 14 blokkies.', '18 − 4 = 14 blocks.']),
    k(3, ['Watter driehoek het presies een lyn van simmetrie?', 'Which triangle has exactly one line of symmetry?'], ['Gelykbenige driehoek', 'Isosceles triangle'], [['Gelyksydige driehoek', 'Equilateral triangle'], ['Ongelyksydige driehoek', 'Scalene triangle'], ['Reghoekige driehoek met sye van 3, 4, 5', 'Right-angled triangle with sides 3, 4, 5']], ['ŉ Gelykbenige driehoek is simmetries oor die lyn deur die punt; ŉ gelyksydige het drie lyne.', 'An isosceles triangle is symmetrical about the line through its apex; an equilateral one has three lines.']),
    c(3, ['ŉ L-vorm word gemaak van ŉ reghoek van 6 by 2 en ŉ vierkant van 2 by 2 wat bo-op een punt sit. Wat is die omtrek?', 'An L-shape is made of a rectangle of 6 by 2 and a square of 2 by 2 sitting on top of one end. What is the perimeter?'], '2 × (6 + 4)', '#', ['=2 × (6 + 2) + 2 × (2 + 2)', '=2 × (6 + 2)', '=A+2'], ['Die buiterand van die L is soos ŉ reghoek 6 by 4: 2 × (6 + 4) = 20. Die las tel nie.', 'The outside edge of the L is like a 6 by 4 rectangle: 2 × (6 + 4) = 20. The join does not count.']),
    k(3, ['Watter letter lyk dieselfde ná ŉ halfdraai (180°)?', 'Which letter looks the same after a half turn (180°)?'], ['S', 'S'], [['F', 'F'], ['G', 'G'], ['L', 'L']], ['Draai die S onderstebo en dit lyk steeds soos ŉ S.', 'Turn the S upside down and it still looks like an S.']),
    k(4, ['Tumi sê die patroon ▲ ▼ ▲ ▼ is net deur skuif gemaak. Hoekom kan dit nie?', 'Tumi says the pattern ▲ ▼ ▲ ▼ is made only by sliding. Why can it not be?'], ['ŉ Skuif hou driehoeke regop; elke tweede een wys af.', 'A slide keeps triangles pointing up; every second one points down.'], [['Driehoeke kan nie langs ŉ lyn skuif nie, want hulle het ŉ punt.', 'Triangles cannot slide along a line because they have a point.'], ['ŉ Skuif maak die vorm altyd baie groter as voorheen.', 'A slide always makes the shape a lot bigger than before.'], ['Dit is wel net ŉ skuif, so Tumi is heeltemal reg.', 'It is only a slide, so Tumi is completely right about it.']], ['Die afwisselende driehoeke is omgedraai (gedraai of gespieël).', 'The alternating triangles have been turned or flipped.']),
    c(4, ['ŉ Vorm word elke keer 72° om ŉ middelpunt gedraai. ŉ Volle draai is 360°. Hoeveel draaie totdat dit terug is waar dit begin het?', 'A shape is turned 72° around a centre each time. A full turn is 360°. How many turns until it is back where it started?'], '360 ÷ 72', '#', ['=A+1', '=A−1', '=A×2'], ['5 × 72° = 360°. Dit pas ŉ vyfhoekige sterpatroon.', '5 × 72° = 360°. It fits a five-pointed star pattern.']),
    c(4, ['ŉ Muur van 300 cm by 200 cm word met vierkantige teëls met sye van 20 cm bedek. Hoeveel teëls?', 'A wall of 300 cm by 200 cm is covered with square tiles with sides of 20 cm. How many tiles?'], '300 ÷ 20 × (200 ÷ 20)', '#', ['=300 ÷ 20 + 200 ÷ 20', '=300 × 200 ÷ 20', '=A×2'], ['15 teëls lank en 10 teëls hoog: 15 × 10 = 150.', '15 tiles long and 10 tiles high: 15 × 10 = 150.'], 'brick'),
    c(4, ['Die linkerhelfte van ŉ simmetriese patroon het 17 gekleurde vierkante, waarvan 3 op die spieëllyn is. Hoeveel gekleurde vierkante is daar in die hele patroon?', 'The left half of a symmetrical pattern has 17 coloured squares, 3 of which are on the mirror line. How many coloured squares are in the whole pattern?'], '17 × 2 − 3', '#', ['=17 × 2', '=17 + 3', '=A−2'], ['Die 14 vierkante buite die lyn word gespieël: 14 × 2 = 28; plus die 3 op die lyn = 31.', 'The 14 squares off the line are mirrored: 14 × 2 = 28; plus the 3 on the line = 31.']),
    k(4, ['Watter vorm kan NIE op sy eie sonder gapings pas nie?', 'Which shape can NOT fit by itself without gaps?'], ['Gewone vyfhoek', 'Regular pentagon'], [['Gelyksydige driehoek', 'Equilateral triangle'], ['Vierkant', 'Square'], ['Gewone seshoek', 'Regular hexagon']], ['ŉ Vyfhoek se hoek is 108°; 360 ÷ 108 is nie ŉ heelgetal nie.', 'A pentagon’s angle is 108°; 360 ÷ 108 is not a whole number.']),
    c(5, ['ŉ Vorm word telkens 40° gedraai totdat dit terug by die begin is. ŉ Volle draai is 360°. Hoeveel kopieë (met die oorspronklike) vorm die ring?', 'A shape is turned 40° each time until it is back at the start. A full turn is 360°. How many copies (including the original) form the ring?'], '360 ÷ 40', '#', ['=A+1', '=A−1', '=A×2'], ['360 ÷ 40 = 9 kopieë, elk 40° van die vorige.', '360 ÷ 40 = 9 copies, each 40° from the previous one.']),
    c(5, ['Twee reghoeke van 8 cm by 3 cm en 5 cm by 4 cm oorvleuel in ŉ vierkant van 2 cm by 2 cm. Watter oppervlakte dek hulle saam?', 'Two rectangles of 8 cm by 3 cm and 5 cm by 4 cm overlap in a square of 2 cm by 2 cm. What area do they cover together?'], '8 × 3 + 5 × 4 − 2 × 2', '# cm²', ['=8 × 3 + 5 × 4', '=8 × 3 + 5 × 4 + 2 × 2', '=A−4'], ['24 + 20 = 44, maar die oorvleuelende 4 is twee keer getel: 44 − 4 = 40 cm².', '24 + 20 = 44, but the overlapping 4 was counted twice: 44 − 4 = 40 cm².']),
    c(5, ['ŉ Rand het rye met 3, 5, 7, 9, 11 en 13 teëls. Hoeveel teëls in al ses rye?', 'A border has rows of 3, 5, 7, 9, 11 and 13 tiles. How many tiles in all six rows?'], '3 + 5 + 7 + 9 + 11 + 13', '#', ['=13 × 6', '=3 + 13', '=A+6'], ['3 + 13 = 16, 5 + 11 = 16, 7 + 9 = 16: drie pare van 16 is 48.', '3 + 13 = 16, 5 + 11 = 16, 7 + 9 = 16: three pairs of 16 is 48.']),
  ],
};


// ───────────────────────── 63: collecting data in tables and intervals ─────────────────────────
/** the books read by 20 learners in a term (used by the questions below; every count is computed from this list) */
const BOOKS = [3, 7, 12, 5, 9, 14, 2, 11, 8, 6, 10, 15, 4, 13, 1, 9, 7, 12, 5, 10];
const inRange = (lo: number, hi: number): number => BOOKS.filter((x) => x >= lo && x <= hi).length;
const BOOKS_TXT = BOOKS.join(', ');
const TALLY = (() => {
  const rows = [8, 6, 4, 2], cols = [COL.pnk, COL.yel, COL.grn, COL.blue];
  let s = '';
  rows.forEach((n, r) => {
    const y = 50 + r * 60;
    s += rect(30, y, 80, 40, cols[r], 6);
    let x = 140;
    for (let g = 0; g < Math.floor(n / 5); g++) {
      for (let i = 0; i < 4; i++) s += line(x + i * 9, y + 6, x + i * 9, y + 34, 3);
      s += line(x - 4, y + 30, x + 31, y + 10, 3);
      x += 48;
    }
    for (let i = 0; i < n % 5; i++) s += line(x + i * 9, y + 6, x + i * 9, y + 34, 3);
  });
  return s;
})();
const INTERVAL_BARS = (() => {
  let s = '';
  for (let i = 0; i <= 8; i++) s += line(60, 250 - i * 20, 360, 250 - i * 20, 1, '#cfcfcf');
  s += rect(90, 250 - 6 * 20, 70, 6 * 20, COL.blue) + rect(180, 250 - 8 * 20, 70, 8 * 20, COL.grn) + rect(270, 250 - 6 * 20, 70, 6 * 20, COL.yel);
  s += line(60, 40, 60, 250, 3) + line(60, 250, 360, 250, 3);
  return s;
})();

const u63: Unit = {
  id: 'maths-data-tables-intervals',
  title: B('Data versamel: tellings, tabelle en intervalle', 'Collecting data: tallies, tables and intervals'),
  blurb: B('Vra, tel met streepies, orden en groepeer die syfers.', 'Ask, count with tally marks, order and group the numbers.'),
  pic: 'bar-chart',
  ages: ['9-11'],
  caps: [cap(4, 1, 'Collect and organise data'), cap(5, 1, 'Collect and organise data'), cap(6, 3, 'Collect and organise data'), cap(6, 3, 'Interpret, analyse and report data')],
  pages: [
    pg(
      ['Vra en tel met streepies', 'Ask and count with tally marks'],
      [
        'Die data-siklus: vra ŉ vraag, versamel die antwoorde, organiseer dit, stel dit voor (grafiek), ontleed dit en lewer verslag.\n\nOm te tel gebruik ons streepies (telmerke). Elke antwoord is een streep. Vier regop strepe met ŉ skuinsstreep deur maak ŉ groep van vyf.\n\nVraag: “Wat is jou gunstelingdier?” 8 leerders kies honde (ŉ groep van 5 en 3 strepe), 6 katte, 4 vis en 2 voëls. Altesaam 8 + 6 + 4 + 2 = 20 leerders.',
        'The data cycle: ask a question, collect the answers, organise them, represent them (a graph), analyse them and report.\n\nTo count we use tally marks. Each answer is one stroke. Four upright strokes with a diagonal through them make a group of five.\n\nQuestion: “What is your favourite animal?” 8 learners choose dogs (a group of 5 and 3 strokes), 6 cats, 4 fish and 2 birds. Altogether 8 + 6 + 4 + 2 = 20 learners.',
      ],
      {
        diagram: {
          svg: TALLY,
          parts: [
            part('dogs', 70, 70, ['Honde', 'Dogs'], ['8 strepe: een groep van 5 en 3 los strepe.', '8 strokes: one group of 5 and 3 single strokes.']),
            part('five', 164, 70, ['ŉ Groep van vyf', 'A group of five'], ['Vier regop strepe met ŉ skuinsstreep deur: maklik om in vyf te tel.', 'Four upright strokes with a diagonal across: easy to count in fives.']),
            part('cats', 70, 130, ['Katte', 'Cats'], ['6 strepe: ŉ groep van 5 en een los streep.', '6 strokes: one group of 5 and one single stroke.']),
            part('fish', 70, 190, ['Vis', 'Fish'], ['4 strepe: nog nie ŉ volle groep nie.', '4 strokes: not a full group yet.']),
            part('birds', 70, 250, ['Voëls', 'Birds'], ['2 strepe.', '2 strokes.']),
          ],
        },
      },
    ),
    pg(
      ['Frekwensietabelle en orden', 'Frequency tables and ordering'],
      [
        'ŉ Frekwensietabel skryf die getalle neer: kategorie en hoeveel (frekwensie). Tel die frekwensies bymekaar om die totaal te kry en kyk of dit die aantal mense is wat jy gevra het.\n\nOrden die data van die grootste na die kleinste groep: honde 8, katte 6, vis 4, voëls 2. Die modus is die kategorie wat die meeste voorkom: honde.\n\nVerskil: 8 − 4 = 4 meer leerders kies honde as vis. Breuk: 6 uit 20 kies katte, dit is 6 ÷ 20 × 100 = 30%.',
        'A frequency table writes down the numbers: the category and how many (the frequency). Add the frequencies to get the total and check that it equals the number of people you asked.\n\nOrder the data from the biggest to the smallest group: dogs 8, cats 6, fish 4, birds 2. The mode is the category that occurs most: dogs.\n\nDifference: 8 − 4 = 4 more learners choose dogs than fish. Fraction: 6 out of 20 choose cats, that is 6 ÷ 20 × 100 = 30%.',
      ],
      { pic: 'memo' },
    ),
    pg(
      ['Ja/nee-vraelyste', 'Yes/no questionnaires'],
      [
        'ŉ Vraelys stel dieselfde vrae aan baie mense. ŉ Goeie ja/nee-vraag is kort en duidelik: “Stap jy skool toe?” is goed; “Hoe kom jy skool toe?” het baie moontlike antwoorde en is nie ŉ ja/nee-vraag nie.\n\nVra almal presies dieselfde vraag. Tel ja’s en nee’s: as 30 leerders gevra is en 18 sê ja, dan sê 30 − 18 = 12 nee.\n\nWees versigtig wie jy vra: as jy net jou beste vriende vra, is die antwoorde dalk nie eerlik oor almal nie.',
        'A questionnaire asks the same questions to many people. A good yes/no question is short and clear: “Do you walk to school?” is good; “How do you get to school?” has many possible answers and is not a yes/no question.\n\nAsk everyone exactly the same question. Count the yeses and noes: if 30 learners were asked and 18 say yes, then 30 − 18 = 12 say no.\n\nBe careful who you ask: if you only ask your best friends, the answers may not be fair for everyone.',
      ],
      { pic: 'speech-balloon' },
    ),
    pg(
      ['Data in intervalle groepeer', 'Grouping data in intervals'],
      [
        `As daar baie verskillende getalle is, groepeer ons dit in intervalle. 20 leerders het hierdie getalle boeke gelees: ${BOOKS_TXT}.\n\nIntervalle: 1–5, 6–10 en 11–15. Elke getal pas in presies een interval: hulle oorvleuel nie en laat geen gaping nie.\n\nTelling: 1–5 → ${inRange(1, 5)} leerders; 6–10 → ${inRange(6, 10)}; 11–15 → ${inRange(11, 15)}. Totaal ${inRange(1, 5)} + ${inRange(6, 10)} + ${inRange(11, 15)} = 20. Die hoogste staaf is 6–10: die modale interval.`,
        `When there are many different numbers, we group them in intervals. 20 learners read these numbers of books: ${BOOKS_TXT}.\n\nIntervals: 1–5, 6–10 and 11–15. Each number fits in exactly one interval: they do not overlap and leave no gap.\n\nCount: 1–5 → ${inRange(1, 5)} learners; 6–10 → ${inRange(6, 10)}; 11–15 → ${inRange(11, 15)}. Total ${inRange(1, 5)} + ${inRange(6, 10)} + ${inRange(11, 15)} = 20. The tallest bar is 6–10: the modal interval.`,
      ],
      {
        diagram: {
          svg: INTERVAL_BARS,
          parts: [
            part('b1', 125, 190, ['Interval 1–5', 'Interval 1–5'], ['6 leerders het 1 tot 5 boeke gelees.', '6 learners read 1 to 5 books.']),
            part('b2', 215, 170, ['Interval 6–10', 'Interval 6–10'], ['8 leerders: die hoogste staaf.', '8 learners: the tallest bar.']),
            part('b3', 305, 190, ['Interval 11–15', 'Interval 11–15'], ['6 leerders het 11 tot 15 boeke gelees.', '6 learners read 11 to 15 books.']),
            part('axis', 60, 145, ['Die telling-as', 'The count axis'], ['Elke streep is 1 leerder; elke streep hoër is 1 meer.', 'Each line is 1 learner; each line higher is 1 more.']),
            part('base', 215, 250, ['Die interval-as', 'The interval axis'], ['Die bokse is ewe breed en raak mekaar, want die intervalle is ewe groot.', 'The bars are equally wide and touch, because the intervals are equally big.']),
          ],
        },
      },
    ),
  ],
  asks: [
    c(1, ['ŉ Groep van vyf streepies plus 3 meer. Hoeveel is dit altesaam?', 'A group of five tally marks plus 3 more. How many is that altogether?'], '5 + 3', '#', ['=5 × 3', '=A−1', '=A+2'], ['5 + 3 = 8.', '5 + 3 = 8.']),
    c(1, ['Honde: 8, katte: 6, vis: 4, voëls: 2. Hoeveel leerders is gevra?', 'Dogs: 8, cats: 6, fish: 4, birds: 2. How many learners were asked?'], '8 + 6 + 4 + 2', '#', ['=8', '=A−2', '=A+2'], ['8 + 6 + 4 + 2 = 20.', '8 + 6 + 4 + 2 = 20.']),
    k(1, ['Honde: 8, katte: 6, vis: 4, voëls: 2. Wat is die modus (die gewildste)?', 'Dogs: 8, cats: 6, fish: 4, birds: 2. What is the mode (the most popular)?'], ['Honde', 'Dogs'], [['Katte', 'Cats'], ['Vis', 'Fish'], ['Voëls', 'Birds']], ['Die modus is die kategorie met die grootste telling: 8.', 'The mode is the category with the biggest count: 8.']),
    k(1, ['Hoe lyk ŉ groep van vyf streepies?', 'What does a group of five tally marks look like?'], ['Vier regop strepe met ŉ skuinsstreep deur', 'Four upright strokes with a diagonal through them'], [['Vyf regop strepe wat langs mekaar in ŉ ry staan', 'Five upright strokes standing next to each other in a row'], ['ŉ Sirkel met ŉ kolletjie in die middel daarvan', 'A circle with a dot drawn in the middle of it'], ['Drie kort strepe en ŉ vierkant langs hulle', 'Three short strokes and a square drawn beside them']], ['Die skuinsstreep sluit die groep af, so jy kan in vyfs tel.', 'The diagonal closes the group, so you can count in fives.']),
    c(2, ['8 leerders kies honde en 4 kies vis. Hoeveel meer kies honde?', '8 learners choose dogs and 4 choose fish. How many more choose dogs?'], '8 − 4', '#', ['=8 + 4', '=A+1', '=A−1'], ['Verskil: 8 − 4 = 4.', 'Difference: 8 − 4 = 4.']),
    c(2, ['6 uit 20 leerders kies katte. Watter persentasie is dit?', '6 out of 20 learners choose cats. What percentage is that?'], '6 ÷ 20 × 100', '#%', ['=6 ÷ 20', '=A×2', '=A+10'], ['6 ÷ 20 = 0,3 en 0,3 × 100 = 30%.', '6 ÷ 20 = 0,3 and 0,3 × 100 = 30%.']),
    c(2, ['30 leerders is gevra en 18 sê ja. Hoeveel sê nee?', '30 learners were asked and 18 say yes. How many say no?'], '30 − 18', '#', ['=30 + 18', '=A+6', '=A−2'], ['30 − 18 = 12 nee-antwoorde.', '30 − 18 = 12 no answers.']),
    k(2, ['Watter een is ŉ goeie ja/nee-vraag?', 'Which is a good yes/no question?'], ['Stap jy skool toe?', 'Do you walk to school?'], [['Hoe kom jy skool toe?', 'How do you get to school?'], ['Waarom hou jy van skool?', 'Why do you like school?'], ['Vertel my van jou skooldag.', 'Tell me about your school day.']], ['Net ja of nee kan die antwoord wees.', 'The answer can only be yes or no.']),
    k(2, ['Honde: 8, katte: 6, vis: 4, voëls: 2. Watter groep is die tweede grootste?', 'Dogs: 8, cats: 6, fish: 4, birds: 2. Which group is the second biggest?'], ['Katte', 'Cats'], [['Honde', 'Dogs'], ['Vis', 'Fish'], ['Voëls', 'Birds']], ['Orden van groot na klein: honde, katte, vis, voëls.', 'Order from big to small: dogs, cats, fish, birds.']),
    c(2, ['Hoeveel heelgetalle is daar in die interval 6–10 (6 en 10 ingesluit)?', 'How many whole numbers are in the interval 6–10 (including 6 and 10)?'], '10 − 6 + 1', '#', ['=10 − 6', '=A+1', '=10'], ['6, 7, 8, 9, 10: vyf getalle. Onthou om die eerste ook te tel.', '6, 7, 8, 9, 10: five numbers. Remember to count the first one too.']),
    k(3, [`Boeke gelees deur 20 leerders: ${BOOKS_TXT}. Hoeveel het 6 tot 10 boeke gelees?`, `Books read by 20 learners: ${BOOKS_TXT}. How many read 6 to 10 books?`], [String(inRange(6, 10)), String(inRange(6, 10))], [[String(inRange(6, 10) + 2), String(inRange(6, 10) + 2)], [String(inRange(6, 10) - 2), String(inRange(6, 10) - 2)], [String(inRange(6, 10) + 4), String(inRange(6, 10) + 4)]], [`Die getalle 7, 9, 8, 6, 10, 9, 7, 10 is ${inRange(6, 10)}.`, `The numbers 7, 9, 8, 6, 10, 9, 7, 10 are ${inRange(6, 10)}.`]),
    k(3, [`Boeke gelees deur 20 leerders: ${BOOKS_TXT}. Hoeveel het 11 of meer boeke gelees?`, `Books read by 20 learners: ${BOOKS_TXT}. How many read 11 or more books?`], [String(inRange(11, 15)), String(inRange(11, 15))], [[String(inRange(11, 15) + 2), String(inRange(11, 15) + 2)], [String(inRange(11, 15) - 2), String(inRange(11, 15) - 2)], [String(inRange(11, 15) + 4), String(inRange(11, 15) + 4)]], [`12, 14, 11, 15, 13, 12 is ${inRange(11, 15)} getalle.`, `12, 14, 11, 15, 13, 12 is ${inRange(11, 15)} numbers.`]),
    k(3, ['Intervalle 1–5, 6–10 en 11–15 het onderskeidelik 6, 8 en 6 leerders. Watter interval is die modale een?', 'Intervals 1–5, 6–10 and 11–15 have 6, 8 and 6 learners. Which interval is the modal one?'], ['6–10', '6–10'], [['1–5', '1–5'], ['11–15', '11–15'], ['Almal is dieselfde.', 'They are all the same.']], ['Die hoogste telling (8) is in 6–10.', 'The highest count (8) is in 6–10.']),
    k(3, ['Waarom is intervalle nuttig?', 'Why are intervals useful?'], ['Hulle groepeer die getalle sodat grafieke makliker lees.', 'They group the numbers so graphs are easier to read.'], [['Hulle maak al die getalle in die tabel baie groter.', 'They make all the numbers in the table much bigger.'], ['Hulle gooi al die kleinste getalle in die data heeltemal weg.', 'They throw away the smallest numbers in the data completely.'], ['Hulle laat die data uit die grafiek verdwyn.', 'They make the data disappear from the graph.']], ['Elke interval wys hoeveel waardes daarin val, sonder om elke getal te lys.', 'Each interval shows how many values fall in it, without listing every number.']),
    c(3, ['Die drie intervalle het 6, 8 en 6 leerders. Hoeveel leerders is dit saam?', 'The three intervals have 6, 8 and 6 learners. How many learners is that altogether?'], '6 + 8 + 6', '#', ['=A+2', '=A−2', '=6 × 8'], ['6 + 8 + 6 = 20: almal is getel.', '6 + 8 + 6 = 20: everyone is counted.']),
    c(3, ['ŉ Leerder se streeprye het 4 groepe van vyf en nog 3 strepe. Hoeveel is dit?', 'A learner’s tally row has 4 groups of five and 3 more strokes. How many is that?'], '4 × 5 + 3', '#', ['=4 × 5', '=4 + 5 + 3', '=A+5'], ['4 × 5 = 20 en 20 + 3 = 23.', '4 × 5 = 20 and 20 + 3 = 23.']),
    k(4, ['Wat is verkeerd met die intervalle 1–5, 5–10 en 10–15?', 'What is wrong with the intervals 1–5, 5–10 and 10–15?'], ['Die getalle 5 en 10 is in twee intervalle.', 'The numbers 5 and 10 are in two intervals.'], [['Die intervalle is te klein om iets nuttigs te wys.', 'The intervals are too small to show anything useful.'], ['Hulle laat die getal 3 uit en dit is verkeerd.', 'They leave out the number 3, and that is wrong.'], ['Daar is niks verkeerd nie: die intervalle is reg.', 'There is nothing wrong: the intervals are fine.']], ['Elke getal moet in presies een interval val: gebruik 1–5, 6–10, 11–15.', 'Every number must fall in exactly one interval: use 1–5, 6–10, 11–15.']),
    c(4, ['ŉ Opname van 40 leerders: 24 stap, 10 neem ŉ taxi en die res kom per kar. Hoeveel kom per kar?', 'A survey of 40 learners: 24 walk, 10 take a taxi and the rest come by car. How many come by car?'], '40 − 24 − 10', '#', ['=24 + 10', '=A+4', '=40 − 24'], ['24 + 10 = 34 en 40 − 34 = 6.', '24 + 10 = 34 and 40 − 34 = 6.']),
    k(4, ['Boeke wat sewe leerders gelees het: 9, 12, 9, 15, 9, 12, 10. Wat is die modus?', 'Seven learners’ numbers of books: 9, 12, 9, 15, 9, 12, 10. What is the mode?'], ['9', '9'], [['12', '12'], ['10', '10'], ['15', '15']], ['9 kom drie keer voor, meer as enige ander.', '9 occurs three times, more than any other.']),
    c(4, ['24 uit 40 leerders stap skool toe. Watter persentasie is dit?', '24 out of 40 learners walk to school. What percentage is that?'], '24 ÷ 40 × 100', '#%', ['=24 ÷ 40', '=A÷2', '=40 − 24'], ['24 ÷ 40 = 0,6 en 0,6 × 100 = 60%.', '24 ÷ 40 = 0,6 and 0,6 × 100 = 60%.']),
    k(4, ['ŉ Leerder vra net haar beste vriende of hulle van pizza hou. Wat is die probleem?', 'A learner asks only her best friends whether they like pizza. What is the problem?'], ['Die steekproef is nie regverdig vir almal nie.', 'The sample is not fair for everyone.'], [['Pizza is nie regtig kos nie, so die vraag is dwaas.', 'Pizza is not really food, so the question is silly.'], ['Vriende mag nie van pizza praat nie.', 'Friends are not allowed to talk about pizza.'], ['Daar is geen probleem met haar vraag nie.', 'There is no problem with her question at all.']], ['Vriende hou dikwels van dieselfde dinge; vra ŉ gemengde groep.', 'Friends often like the same things; ask a mixed group.']),
    k(5, [`Boeke gelees deur 20 leerders: ${BOOKS_TXT}. Watter persentasie het 6 of meer boeke gelees?`, `Books read by 20 learners: ${BOOKS_TXT}. What percentage read 6 or more books?`], [`${(inRange(6, 15) / 20) * 100}%`, `${(inRange(6, 15) / 20) * 100}%`], [[`${(inRange(6, 10) / 20) * 100}%`, `${(inRange(6, 10) / 20) * 100}%`], [`${(inRange(11, 15) / 20) * 100}%`, `${(inRange(11, 15) / 20) * 100}%`], [`${(inRange(6, 15) / 20) * 100 + 10}%`, `${(inRange(6, 15) / 20) * 100 + 10}%`]], [`${inRange(6, 15)} van die 20 het 6 of meer gelees: ${inRange(6, 15)} ÷ 20 × 100 = ${(inRange(6, 15) / 20) * 100}%.`, `${inRange(6, 15)} of the 20 read 6 or more: ${inRange(6, 15)} ÷ 20 × 100 = ${(inRange(6, 15) / 20) * 100}%.`]),
    c(5, ['In ŉ klas van 32 verkies 3/8 sokker. Hoeveel leerders is dit?', 'In a class of 32, 3/8 prefer football. How many learners is that?'], '32 ÷ 8 × 3', '#', ['=32 ÷ 8', '=A+3', '=32 − 3'], ['1/8 van 32 is 4; 3/8 is 3 × 4 = 12.', '1/8 of 32 is 4; 3/8 is 3 × 4 = 12.'], 'soccer-ball'),
    k(5, ['Klas A: 12 uit 30 sê ja. Klas B: 15 uit 50 sê ja. Watter klas het die groter breuk wat ja sê?', 'Class A: 12 out of 30 say yes. Class B: 15 out of 50 say yes. Which class has the bigger fraction saying yes?'], ['Klas A (0,4 teenoor 0,3)', 'Class A (0,4 versus 0,3)'], [['Klas B, want 15 is meer as 12.', 'Class B, because 15 is more than 12.'], ['Hulle is gelyk.', 'They are equal.'], ['Dit kan nie vergelyk word nie.', 'It cannot be compared.']], ['12 ÷ 30 = 0,4 en 15 ÷ 50 = 0,3: Klas A. Vergelyk breuke, nie net getalle nie.', '12 ÷ 30 = 0,4 and 15 ÷ 50 = 0,3: Class A. Compare fractions, not just numbers.']),
  ],
};


// ───────────────────────── 64: reading data critically ─────────────────────────
const TWO_AXES = (() => {
  let s = line(25, 40, 25, 250, 3) + line(25, 250, 175, 250, 3) + line(215, 40, 215, 250, 3) + line(215, 250, 375, 250, 3);
  s += rect(45, 250 - 138, 45, 138, COL.blue) + rect(105, 250 - 150, 45, 150, COL.grn);
  s += rect(235, 250 - 30, 45, 30, COL.blue) + rect(305, 250 - 150, 45, 150, COL.grn);
  s += `<path d="M205 232 l20 -8 l-20 -8 l20 -8" fill="none" stroke="#e0453a" stroke-width="3"/>`;
  return s;
})();
const TREND = (() => {
  let s = line(30, 40, 30, 250, 3) + line(30, 250, 380, 250, 3);
  [40, 60, 80, 100].forEach((v, i) => (s += rect(55 + i * 70, 250 - v * 1.4, 50, v * 1.4, [COL.blue, COL.grn, COL.yel, COL.pnk][i])));
  s += rect(335, 250 - 120 * 1.4, 45, 120 * 1.4, 'none', 0, 'stroke-dasharray="6 4"').replace('stroke="#333"', 'stroke="#e0453a"');
  s += line(80, 250 - 40 * 1.4 - 8, 358, 250 - 120 * 1.4 - 8, 2, '#e0453a', 'stroke-dasharray="6 4"');
  return s;
})();

const u64: Unit = {
  id: 'maths-data-critical-reading',
  title: B('Data krities lees: bronne, afleidings en voorspellings', 'Reading data critically: sources, conclusions and predictions'),
  blurb: B('Kan jy ŉ misleidende grafiek raaksien?', 'Can you spot a misleading graph?'),
  pic: 'magnifying-glass-tilted-left',
  ages: ['9-11'],
  caps: [cap(4, 1, 'Interpret, analyse and report data'), cap(5, 3, 'Interpret, analyse and report data'), cap(6, 3, 'Interpret, analyse and report data')],
  pages: [
    pg(
      ['Lees die hele grafiek', 'Read the whole graph'],
      [
        'Voor jy ŉ grafiek glo, lees alles daarop. Die titel sê waaroor dit gaan. Die byskrifte by die asse sê wat die staafies en getalle beteken (leerders? rand? kilogram?). Die skaal wys hoe groot elke stap is. Die bron sê wie die data versamel het en wanneer.\n\nDan beantwoord jy vrae oor kategorieë: watter staaf is die hoogste (die modus)? Hoeveel meer is staaf A as staaf B? Dit is net aftrekking: 25 − 9 = 16.\n\nTel op om die totaal te kry: 12 + 15 + 9 = 36.',
        'Before you believe a graph, read everything on it. The title says what it is about. The labels at the axes say what the bars and numbers mean (learners? rand? kilograms?). The scale shows how big each step is. The source says who collected the data and when.\n\nThen you answer questions about categories: which bar is the tallest (the mode)? How many more is bar A than bar B? That is just subtraction: 25 − 9 = 16.\n\nAdd to get the total: 12 + 15 + 9 = 36.',
      ],
      { pic: 'bar-chart' },
    ),
    pg(
      ['Misleidende grafieke', 'Misleading graphs'],
      [
        'Sommige grafieke wys ŉ ander storie as die syfers. Die gewone truuk: die skaal begin nie by nul nie.\n\nKlas A het gemiddeld 92% en klas B 100%. Die verskil is net 8 punte. Maar as die skaal by 90 begin, is A se staaf 2 hoog en B s’n 10: B lyk 5 keer so goed!\n\nKyk altyd waar die as begin. Pasop ook vir ongelyke stappe op die skaal, en vir prentjies wat groter geteken word: die oppervlakte groei vinniger as die hoogte.',
        'Some graphs tell a different story than the numbers. The usual trick: the scale does not start at zero.\n\nClass A averages 92% and class B 100%. The difference is only 8 points. But if the scale starts at 90, A’s bar is 2 high and B’s is 10: B looks 5 times as good!\n\nAlways check where the axis starts. Beware of unequal steps on the scale, and of pictures drawn bigger: the area grows faster than the height.',
      ],
      {
        diagram: {
          svg: TWO_AXES,
          parts: [
            part('a1', 67, 200, ['Eerlike grafiek: A', 'Honest graph: A'], ['Die skaal begin by 0: A is 92.', 'The scale starts at 0: A is 92.']),
            part('b1', 127, 190, ['Eerlike grafiek: B', 'Honest graph: B'], ['B is 100: net effens hoër as A.', 'B is 100: only slightly higher than A.']),
            part('a2', 257, 235, ['Mislei: A', 'Misleading: A'], ['Die skaal begin by 90, so A lyk baie klein.', 'The scale starts at 90, so A looks very small.']),
            part('b2', 327, 190, ['Mislei: B', 'Misleading: B'], ['B lyk 5 keer so hoog, al is die verskil net 8.', 'B looks 5 times as tall, although the difference is only 8.']),
            part('break', 215, 224, ['Gebroke as', 'Broken axis'], ['Die geskeurde lyn wys dat die as nie by 0 begin nie.', 'The zigzag shows that the axis does not start at 0.']),
          ],
        },
      },
    ),
    pg(
      ['Bron, steekproef en konteks', 'Source, sample and context'],
      [
        'Vra altyd: wie het die data versamel, hoeveel mense is gevra en wie? ŉ Opname by ŉ rugbystadion wat vra “Is rugby jou gunstelingsport?” sal baie ja’s kry, maar dit sê niks oor alle Suid-Afrikaners nie. Die steekproef (die mense wat gevra is) moet verskillende mense insluit.\n\nVergelyk ook regverdig: skool A het 400 leerders en 100 stap; skool B het 100 leerders en 50 stap. Meer leerders in A, maar 100 ÷ 400 × 100 = 25% teenoor 50% by B.\n\nGebruik persentasies of breuke om groepe van verskillende groottes te vergelyk.',
        'Always ask: who collected the data, how many people were asked and who? A survey at a rugby stadium asking “Is rugby your favourite sport?” will get many yeses, but it says nothing about all South Africans. The sample (the people who were asked) must include different people.\n\nCompare fairly too: school A has 400 learners and 100 walk; school B has 100 learners and 50 walk. More learners walk at A, but 100 ÷ 400 × 100 = 25% versus 50% at B.\n\nUse percentages or fractions to compare groups of different sizes.',
      ],
      { pic: 'stadium' },
    ),
    pg(
      ['Afleidings en voorspellings', 'Conclusions and predictions'],
      [
        'ŉ Gevolgtrekking moet uit die data kom, nie uit jou wense nie. “Meer leerders het honde gekies as enige ander dier” is ondersteun; “almal ter wêreld hou van honde” is nie.\n\nOm te voorspel, soek die patroon. Verkope (in honderde rand): Okt 40, Nov 60, Des 80, Jan 100. Elke maand 20 meer. As die patroon voortgaan, is Feb 100 + 20 = 120.\n\nŉ Voorspelling is ŉ goeie skatting, nie ŉ sekerheid nie: iets kan die patroon verander, soos die weer of vakansies.',
        'A conclusion must come from the data, not from your wishes. “More learners chose dogs than any other animal” is supported; “everybody in the world likes dogs” is not.\n\nTo predict, look for the pattern. Sales (in hundreds of rand): Oct 40, Nov 60, Dec 80, Jan 100. Each month 20 more. If the pattern continues, Feb is 100 + 20 = 120.\n\nA prediction is a good estimate, not a certainty: something can change the pattern, such as the weather or holidays.',
      ],
      {
        diagram: {
          svg: TREND,
          parts: [
            part('oct', 80, 215, ['Oktober: 40', 'October: 40'], ['Die begin van die patroon.', 'The start of the pattern.']),
            part('dec', 220, 175, ['Desember: 80', 'December: 80'], ['Twee maande later: 40 meer.', 'Two months later: 40 more.']),
            part('jan', 290, 150, ['Januarie: 100', 'January: 100'], ['Die laaste bekende waarde.', 'The last known value.']),
            part('feb', 357, 120, ['Voorspelling: 120', 'Prediction: 120'], ['Die stippelstaaf: as die patroon aanhou, 100 + 20 = 120.', 'The dashed bar: if the pattern continues, 100 + 20 = 120.']),
            part('trend', 220, 110, ['Die tendens', 'The trend'], ['Die rooi stippellyn wys dat elke maand ongeveer ewe veel hoër is.', 'The red dashed line shows that each month is about the same amount higher.']),
          ],
        },
      },
    ),
  ],
  asks: [
    k(1, ['Watter deel van ŉ grafiek sê waaroor dit gaan?', 'Which part of a graph tells you what it is about?'], ['Die titel', 'The title'], [['Die kleur van die staafies', 'The colour of the bars'], ['Die laaste staaf', 'The last bar'], ['Die hoek van die bladsy', 'The corner of the page']], ['Die titel vertel waaroor die data gaan.', 'The title tells you what the data is about.']),
    c(1, ['ŉ Staafgrafiek het staafies van 12, 15 en 9. Hoeveel altesaam?', 'A bar graph has bars of 12, 15 and 9. How many altogether?'], '12 + 15 + 9', '#', ['=12 + 15', '=A−6', '=A+6'], ['12 + 15 = 27 en 27 + 9 = 36.', '12 + 15 = 27 and 27 + 9 = 36.']),
    k(1, ['Hoekom het elke as op ŉ grafiek ŉ byskrif nodig?', 'Why does every axis on a graph need a label?'], ['Sodat lesers weet wat die getalle beteken', 'So readers know what the numbers mean'], [['Net om die leë deel van die bladsy te vul', 'Just to fill the empty part of the page'], ['Om die grafiek vir lesers moeiliker te maak', 'To make the graph harder for readers'], ['Omdat staafies nooit getalle het nie', 'Because bars never have numbers on them']], ['Sonder byskrifte weet jy nie of dit leerders, rand of kilogram is nie.', 'Without labels you do not know whether it is learners, rand or kilograms.']),
    c(1, ['Die hoogste staaf is 25 en die laagste 9. Wat is die verskil?', 'The tallest bar is 25 and the shortest 9. What is the difference?'], '25 − 9', '#', ['=25 + 9', '=A+2', '=A−2'], ['25 − 9 = 16.', '25 − 9 = 16.']),
    k(2, ['ŉ Staafgrafiek se vertikale as begin by 90 en nie by 0 nie. Wat is die gevolg?', 'The vertical axis of a bar graph starts at 90, not 0. What is the effect?'], ['Klein verskille lyk veel groter.', 'Small differences look much bigger.'], [['Alle staafies lyk presies ewe hoog.', 'All the bars look exactly equally tall.'], ['Die grafiek word ewe korrek soos tevore.', 'The graph becomes just as correct as before.'], ['Die data self verander in die tabel.', 'The data itself changes in the table.']], ['Die staafies wys net wat bo 90 is, so hulle oordryf die verskil.', 'The bars show only what is above 90, so they exaggerate the difference.']),
    c(2, ['Klas A het 92 en klas B 100. Op ŉ grafiek wat by 90 begin, is die staafies 2 en 10 hoog. Hoeveel keer so hoog lyk B se staaf as A s’n?', 'Class A has 92 and class B 100. On a graph starting at 90 the bars are 2 and 10 tall. How many times as tall does B’s bar look as A’s?'], '10 ÷ 2', '#', ['=A+1', '=A×2', '=A−1'], ['10 ÷ 2 = 5, maar die ware verskil is net 100 − 92 = 8 punte.', '10 ÷ 2 = 5, but the real difference is only 100 − 92 = 8 points.']),
    k(2, ['ŉ Piktogram gebruik groter prentjies vir groter getalle. Hoekom kan dit mislei?', 'A pictogram uses bigger pictures for bigger numbers. Why can that mislead?', ], ['Oppervlakte groei vinniger as hoogte.', 'Area grows faster than height.'], [['Prentjies kan nie getalle behoorlik wys nie.', 'Pictures cannot show numbers properly.'], ['Groter prentjies is altyd presies korrek.', 'Bigger pictures are always exactly correct.'], ['Dit mislei nooit omdat prentjies mooi is.', 'It never misleads because pictures are nice.']], ['Verdubbel jy hoogte en breedte, is die prentjie vier keer so groot.', 'If you double the height and the width, the picture is four times as big.']),
    c(2, ['In ŉ opname van 50 leerders hou 35 van appels. Watter persentasie is dit?', 'In a survey of 50 learners, 35 like apples. What percentage is that?'], '35 ÷ 50 × 100', '#%', ['=35 ÷ 50', '=A÷2', '=50 − 35'], ['35 ÷ 50 = 0,7 en 0,7 × 100 = 70%.', '35 ÷ 50 = 0,7 and 0,7 × 100 = 70%.']),
    k(2, ['By ŉ rugbystadion sê 90% van die mense gevra ja op “Is rugby jou gunstelingsport?”. Hoekom kan ons nie sê 90% van alle Suid-Afrikaners hou van rugby nie?', 'At a rugby stadium 90% of the people asked say yes to “Is rugby your favourite sport?”. Why can we not say 90% of all South Africans love rugby?'], ['Die steekproef was net rugby-ondersteuners.', 'The sample was only rugby fans.'], [['Rugby is nie ŉ sport nie.', 'Rugby is not a sport.'], ['Persentasies bestaan nie by opnames nie.', 'Percentages do not exist in surveys.'], ['Mense by stadions praat nie die waarheid nie.', 'People at stadiums do not tell the truth.']], ['Die mense wat gevra is, verteenwoordig nie almal nie.', 'The people who were asked do not represent everyone.']),
    c(2, ['Skool A het 400 leerders en 100 stap. Watter persentasie stap?', 'School A has 400 learners and 100 walk. What percentage walk?'], '100 ÷ 400 × 100', '#%', ['=100 ÷ 400', '=A×2', '=A+5'], ['100 ÷ 400 = 0,25 = 25%. Skool B (50 uit 100) is 50%.', '100 ÷ 400 = 0,25 = 25%. School B (50 out of 100) is 50%.']),
    c(3, ['Verkope (honderde rand): Okt 40, Nov 60, Des 80, Jan 100. Elke maand dieselfde stygging. Voorspel Februarie.', 'Sales (hundreds of rand): Oct 40, Nov 60, Dec 80, Jan 100. The same rise each month. Predict February.'], '100 + (100 − 80)', '#', ['=100', '=100 + 40', '=A+10'], ['Die verskil is 20 per maand: 100 + 20 = 120.', 'The difference is 20 per month: 100 + 20 = 120.']),
    k(3, ['Honde 8, katte 6, vis 4, voëls 2 (20 leerders). Watter gevolgtrekking word deur die data ondersteun?', 'Dogs 8, cats 6, fish 4, birds 2 (20 learners). Which conclusion is supported by the data?'], ['Meer leerders het honde as enige ander dier gekies.', 'More learners chose dogs than any other animal.'], [['Almal ter wêreld verkies honde bo alle ander diere.', 'Everybody in the world prefers dogs above all pets.'], ['Vis sal altyd en oral gewilder as katte wees.', 'Fish will always be more popular than cats everywhere.'], ['Voëls is ŉ slegte troeteldier vir elke mens.', 'Birds are a bad pet for every single person.']], ['Net dit wat die syfers wys, mag ons sê.', 'We may only say what the numbers show.']),
    c(3, ['Temperature: Ma 24 °C, Di 26 °C, Wo 28 °C, Do 30 °C. Elke dag 2 grade warmer. Voorspel Saterdag as die patroon aanhou (Vr en Sa).', 'Temperatures: Mon 24 °C, Tue 26 °C, Wed 28 °C, Thu 30 °C. Each day 2 degrees warmer. Predict Saturday if the pattern continues (Fri and Sat).'], '30 + 2 + 2', '# °C', ['=A−4', '=A+2', '=A−2'], ['Vrydag 32 °C en Saterdag 34 °C. ŉ Voorspelling is nie ŉ sekerheid nie.', 'Friday 32 °C and Saturday 34 °C. A prediction is not a certainty.']),
    c(3, ['Verkope in Maart was 50 en in April 100. Met watter faktor het dit gegroei?', 'Sales in March were 50 and in April 100. By what factor did they grow?'], '100 ÷ 50', '#', ['=A+1', '=100 − 50', '=A×10'], ['100 ÷ 50 = 2: dit het verdubbel.', '100 ÷ 50 = 2: it doubled.']),
    k(3, ['Watter inligting hoort in ŉ grafiek se brontekst?', 'What information belongs in a graph’s source note?'], ['Wie die data versamel het en wanneer', 'Who collected the data and when'], [['Die kleur van die potlood', 'The colour of the pencil'], ['Die naam van die grafiek-tekenaar se hond', 'The name of the graph-maker’s dog'], ['Hoe lank die bladsy is', 'How long the page is']], ['Die bron help ons besluit of ons die data kan vertrou.', 'The source helps us decide whether we can trust the data.']),
    c(3, ['ŉ Sirkeldiagram het 360°. ŉ Sektor van 90° verteenwoordig watter persentasie?', 'A pie chart has 360°. A sector of 90° represents what percentage?'], '90 ÷ 360 × 100', '#%', ['=90 ÷ 360', '=A×2', '=90 ÷ 10'], ['90° is ŉ kwart van 360°: 25%.', '90° is a quarter of 360°: 25%.']),
    k(4, ['Mia sê staaf A (90) is twee keer so hoog as staaf B (70), want die as begin by 50. Wat is verkeerd?', 'Mia says bar A (90) is twice as tall as bar B (70) because the axis starts at 50. What is wrong?'], ['Die werklike waardes is 90 en 70: A is net 20 meer.', 'The real values are 90 and 70: A is only 20 more.'], [['Staaf A is regtig twee keer so hoog soos staaf B.', 'Bar A really is twice as tall as bar B.'], ['Staaf B is eintlik hoër, want die as begin by 50.', 'Bar B is actually taller, because the axis starts at 50.'], ['Albei staafies het eintlik presies dieselfde waarde.', 'Both bars actually have exactly the same value.']], ['90 − 50 = 40 en 70 − 50 = 20: dis hoe die staafies lyk (2 keer). Maar die ware getalle is 90 en 70.', '90 − 50 = 40 and 70 − 50 = 20: that is how the bars look (2 times). But the real numbers are 90 and 70.']),
    c(4, ['ŉ Sirkeldiagram wys 80 leerders in 360°. Hoeveel graad verteenwoordig 20 leerders?', 'A pie chart shows 80 learners in 360°. How many degrees represent 20 learners?'], '20 ÷ 80 × 360', '# °', ['=20 ÷ 80', '=A÷2', '=20 × 4'], ['20 is ŉ kwart van 80 en ŉ kwart van 360° is 90°.', '20 is a quarter of 80 and a quarter of 360° is 90°.']),
    c(4, ['ŉ Staaf op ŉ skaal in 5’s eindig halfpad tussen 20 en 25. Watter waarde is dit?', 'A bar on a scale in 5s ends halfway between 20 and 25. What value is that?'], '(20 + 25) ÷ 2', '#', ['=20', '=25', '=A+5'], ['Halfpad tussen 20 en 25: (20 + 25) ÷ 2 = 22,5.', 'Halfway between 20 and 25: (20 + 25) ÷ 2 = 22,5.']),
    k(4, ['Watter grafiek is die beste om seuns en meisies langs mekaar vir verskillende kategorieë te vergelyk?', 'Which graph is best for comparing boys and girls side by side for different categories?'], ['ŉ Dubbel staafgrafiek', 'A double bar graph'], [['ŉ Piktogram met een prentjie', 'A pictogram with one picture'], ['ŉ Tellingstabel sonder getalle', 'A tally table without numbers'], ['ŉ Landkaart', 'A map']], ['Elke kategorie kry twee staafies langs mekaar: een vir elke groep.', 'Each category gets two bars next to each other: one for each group.']),
    c(4, ['Graad 5: 12 seuns en 15 meisies. Graad 6: 18 seuns en 9 meisies. Hoeveel leerders in albei grade saam?', 'Grade 5: 12 boys and 15 girls. Grade 6: 18 boys and 9 girls. How many learners in both grades together?'], '12 + 15 + 18 + 9', '#', ['=27', '=12 + 15 + 18', '=A+9'], ['12 + 15 = 27 en 18 + 9 = 27: 54 altesaam.', '12 + 15 = 27 and 18 + 9 = 27: 54 altogether.']),
    c(5, ['Dorp A het 2 400 van 8 000 mense wat die biblioteek gebruik; dorp B het 1 500 van 3 000. Met hoeveel persentasiepunte is B se aandeel groter?', 'Town A has 2 400 of 8 000 people using the library; town B has 1 500 of 3 000. By how many percentage points is B’s share bigger?'], '1 500 ÷ 3 000 × 100 − 2 400 ÷ 8 000 × 100', '#', ['=A+10', '=A×2', '=A−5'], ['A: 2 400 ÷ 8 000 = 0,3 oftewel 30%; B: 1 500 ÷ 3 000 = 0,5 oftewel 50%; 50 − 30 = 20 punte.', 'A: 2 400 ÷ 8 000 = 0,3 or 30%; B: 1 500 ÷ 3 000 = 0,5 or 50%; 50 − 30 = 20 points.']),
    c(5, ['ŉ Grafiek wat by R120 begin wys R150 as 1,5 cm en R180 as 6 cm hoog. Met watter persentasie is R180 meer as R150?', 'A graph starting at R120 shows R150 as 1,5 cm and R180 as 6 cm tall. By what percentage is R180 more than R150?'], '(180 − 150) ÷ 150 × 100', '#%', ['=6 ÷ 1,5 × 100', '=180 − 150', '=A×2'], ['Die verskil is R30, en 30 ÷ 150 = 0,2: 20%. Die staafies lyk 4 keer so hoog (400%).', 'The difference is R30, and 30 ÷ 150 = 0,2: 20%. The bars look 4 times as tall (400%).']),
    k(5, ['ŉ Opname van 20 leerders in een klas wys sokker as die modus. Watter gevolgtrekking is die beste?', 'A survey of 20 learners in one class shows football as the mode. Which conclusion is best?'], ['In hierdie klas het sokker gewen; ander klasse kan anders wees.', 'In this class football won; other classes may differ.'], [['Sokker is die gewildste sport in al die skole van die hele wêreld.', 'Football is the most popular sport in all the schools of the whole world.'], ['Niemand in enige klas hou van ander sporte as sokker nie.', 'Nobody in any class likes other sports apart from football.'], ['Sokker sal volgende jaar nog baie gewilder as vandag wees.', 'Football will be even more popular next year than it is today.']], ['ŉ Klein steekproef gee net inligting oor daardie groep.', 'A small sample gives information only about that group.']),
  ],
};

export const UNITS_MATHS32: Unit[] = [u61, u62, u63, u64];
