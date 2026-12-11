// Deep course "science": units 8-13 (forces, motion, simple machines, energy, heat, light).
import { B, type Ask, type Page, type Unit } from './kit';

type P = [string, string];
type H = 1 | 2 | 3 | 4 | 5;
const q = (hard: H, qq: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: B(qq[0], qq[1]),
  a: B(a[0], a[1]),
  wrong: [B(w[0][0], w[0][1]), B(w[1][0], w[1][1]), B(w[2][0], w[2][1])],
  why: B(why[0], why[1]),
  hard,
  ...(pic ? { pic } : {}),
});
const pg = (title: P, text: P, o: { pic?: string; diagram?: Page['diagram']; fun?: P } = {}): Page => ({
  title: B(title[0], title[1]),
  text: B(text[0], text[1]),
  ...(o.pic ? { pic: o.pic } : {}),
  ...(o.diagram ? { diagram: o.diagram } : {}),
  ...(o.fun ? { fun: B(o.fun[0], o.fun[1]) } : {}),
});
const part = (id: string, x: number, y: number, n: P, i: P) => ({ id, x, y, name: B(n[0], n[1]), info: B(i[0], i[1]) });
const S = 'stroke="#333" stroke-width="2"';
const arrow = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
  const bx = x2 - ux * 18, by = y2 - uy * 18;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="8"/><polygon points="${x2},${y2} ${bx - uy * 12},${by + ux * 12} ${bx + uy * 12},${by - ux * 12}" fill="${c}" ${S} stroke-linejoin="round"/>`;
};

// ---------- Unit 8: forces ----------
const forceSvg =
  `<rect x="0" y="240" width="400" height="60" fill="#d7c4a3" ${S}/>` +
  `<rect x="150" y="160" width="100" height="80" fill="#c8a063" ${S}/><line x1="150" y1="160" x2="250" y2="240" stroke="#8d6e3c" stroke-width="3"/><line x1="250" y1="160" x2="150" y2="240" stroke="#8d6e3c" stroke-width="3"/>` +
  arrow(250, 200, 350, 200, '#42a5f5') + arrow(150, 252, 70, 252, '#ef6c00') + arrow(200, 160, 200, 75, '#66bb6a') + arrow(200, 245, 200, 292, '#e53935');

const U8: Unit = {
  id: 'sci-forces',
  title: B('Kragte', 'Forces'),
  blurb: B('Wat laat dinge begin, stop en val?', 'What makes things start, stop and fall?'),
  pic: 'rocket',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Stoot en trek', 'Pushes and pulls'],
      [
        '’n Krag is ’n stoot of ’n trek. Jy gebruik ’n krag om ’n deur oop te maak, ’n bal te skop of ’n koevoet te trek.\n\n’n Krag kan ’n voorwerp laat begin beweeg, laat stop, vinniger of stadiger laat gaan, van rigting laat verander of van vorm laat verander, soos wanneer jy klei plat druk.\n\nKrag word in newton (N) gemeet, met ’n veerskaal.',
        'A force is a push or a pull. You use a force to open a door, kick a ball or pull a rope.\n\nA force can make an object start moving, stop, go faster or slower, change direction or change shape, like when you squash clay.\n\nForce is measured in newtons (N), with a spring balance.',
      ],
      { pic: 'flexed-biceps' },
    ),
    pg(
      ['Swaartekrag', 'Gravity'],
      [
        'Swaartekrag is die krag waarmee die Aarde alles na sy middel toe trek. Dis hoekom ’n bal terugval en jy nie die ruimte in dryf nie.\n\nMassa is hoeveel stof ’n voorwerp het (in kg). Gewig is die krag van swaartekrag op die voorwerp, in newton. Op Aarde trek swaartekrag omtrent 10 N op elke kilogram, dus weeg ’n 2 kg sak suiker omtrent 20 N.\n\nDie Maan se swaartekrag is net ’n sesde van die Aarde s’n.',
        'Gravity is the force with which the Earth pulls everything towards its centre. That is why a ball falls back and you do not float into space.\n\nMass is how much matter an object has (in kg). Weight is the force of gravity on the object, in newtons. On Earth gravity pulls about 10 N on every kilogram, so a 2 kg bag of sugar weighs about 20 N.\n\nThe Moon’s gravity is only a sixth of the Earth’s.',
      ],
      { pic: 'red-apple', fun: ['Jou massa bly dieselfde op die Maan, maar jou gewig is net ’n sesde.', 'Your mass stays the same on the Moon, but your weight is only a sixth.'] },
    ),
    pg(
      ['Wrywing', 'Friction'],
      [
        'Wrywing is die krag wat beweging teenwerk waar twee oppervlakke teen mekaar vryf. Ruwe oppervlakke, soos ’n teerpad, het baie wrywing; gladde oppervlakke, soos ys, het min. Swaarder voorwerpe druk harder en het dus meer wrywing.\n\nWrywing is nuttig: dit gee jou skoene en bande grip en laat remme werk. Dit is ook ’n probleem: dit maak dele warm en slyt hulle. Olie verminder wrywing in masjiene.',
        'Friction is the force that works against movement where two surfaces rub together. Rough surfaces, such as a tarred road, have a lot of friction; smooth surfaces, such as ice, have little. Heavier objects press harder and so have more friction.\n\nFriction is useful: it gives your shoes and tyres grip and makes brakes work. It is also a problem: it makes parts hot and wears them out. Oil reduces friction in machines.',
      ],
      { pic: 'running-shoe' },
    ),
    pg(
      ['Lugweerstand', 'Air resistance'],
      [
        'Lug en water druk teen voorwerpe wat daardeur beweeg. Dit heet lugweerstand en waterweerstand. Hoe vinniger jy beweeg en hoe groter jou oppervlak, hoe groter die weerstand.\n\n’n Valskerm het ’n groot oppervlak en vertraag die val. Fietsryers buig vooroor en dra gladde helms om weerstand te verminder. Die jagluiperd se lang, slanke lyf is gestroomlyn.\n\n’n Valskermspringer val teen ’n vaste spoed wanneer lugweerstand en gewig ewe groot is.',
        'Air and water push against objects moving through them. This is called air resistance and water resistance. The faster you move and the bigger your surface, the bigger the resistance.\n\nA parachute has a big surface and slows the fall. Cyclists lean forward and wear smooth helmets to cut resistance. The cheetah’s long, slim body is streamlined.\n\nA skydiver falls at a steady speed when air resistance and weight are equal.',
      ],
      { pic: 'parachute' },
    ),
    pg(
      ['Gebalanseerde en ongebalanseerde kragte', 'Balanced and unbalanced forces'],
      [
        'Wanneer kragte teen mekaar werk, tel jy hulle op, met rigting in ag geneem. Die uitkoms is die netto krag.\n\nBalanseer die kragte (netto krag nul), verander die beweging nie: ’n ding in rus bly in rus, en een wat beweeg, hou dieselfde spoed. By ’n toutrekkery met 300 N teen 300 N beweeg niemand nie.\n\nIs die kragte ongebalanseer, versnel die voorwerp in die rigting van die netto krag. Druk jy ’n kas met 500 N en wrywing is 200 N, is die netto krag 300 N vorentoe.',
        'When forces work against each other, you add them up, taking direction into account. The result is the net force.\n\nIf the forces balance (net force zero), the movement does not change: something at rest stays at rest, and something moving keeps the same speed. In a tug of war with 300 N against 300 N nobody moves.\n\nIf the forces are unbalanced, the object accelerates in the direction of the net force. Push a cupboard with 500 N and friction is 200 N, and the net force is 300 N forwards.',
      ],
      {
        diagram: {
          svg: forceSvg,
          parts: [
            part('push', 310, 200, ['Stootkrag', 'Pushing force'], ['Die krag wat die kis vorentoe stoot.', 'The force pushing the crate forwards.']),
            part('friction', 100, 252, ['Wrywing', 'Friction'], ['Werk die beweging teen, in die teenoorgestelde rigting.', 'Works against the movement, in the opposite direction.']),
            part('weight', 200, 285, ['Gewig (swaartekrag)', 'Weight (gravity)'], ['Trek die kis na die Aarde toe af.', 'Pulls the crate down towards the Earth.']),
            part('support', 200, 105, ['Opwaartse krag', 'Upward force'], ['Die vloer druk teen die kis op en balanseer die gewig.', 'The floor pushes up on the crate and balances its weight.']),
          ],
        },
      },
    ),
  ],
  asks: [
    q(1, ['Wat is ’n krag?', 'What is a force?'], ['’n Stoot of ’n trek', 'A push or a pull'], [['’n Soort energie wat jy kan sien', 'A kind of energy you can see'], ['’n Snelheid', 'A speed'], ['’n Gewig in kilogram', 'A weight in kilograms']], ['Kragte is stoot- of trekaksies.', 'Forces are pushing or pulling actions.']),
    q(1, ['In watter eenheid meet ons krag?', 'In what unit do we measure force?'], ['Newton', 'Newton'], [['Kilogram', 'Kilogram'], ['Meter', 'Metre'], ['Sekonde', 'Second']], ['Die simbool is N.', 'The symbol is N.']),
    q(1, ['Watter krag trek alles na die Aarde toe?', 'Which force pulls everything towards the Earth?'], ['Swaartekrag', 'Gravity'], [['Wrywing', 'Friction'], ['Lugweerstand', 'Air resistance'], ['Magnetisme', 'Magnetism']], ['Swaartekrag laat dinge val.', 'Gravity makes things fall.']),
    q(1, ['Wat doen wrywing?', 'What does friction do?'], ['Dit werk beweging teen', 'It works against movement'], [['Dit trek dinge na die Maan', 'It pulls things towards the Moon'], ['Dit maak dinge vinniger', 'It makes things faster'], ['Dit maak voorwerpe lig', 'It makes objects light']], ['Wrywing vertraag beweging.', 'Friction slows movement.']),
    q(2, ['Wat meet ons in newton?', 'What do we measure in newtons?'], ['Gewig, die krag van swaartekrag', 'Weight, the force of gravity'], [['Massa, die hoeveelheid materie in dit', 'Mass, the amount of matter in it'], ['Volume, die ruimte wat dit inneem', 'Volume, the space it takes up'], ['Spoed, hoe vinnig dit beweeg', 'Speed, how fast it moves']], ['Massa is in kg; gewig is ’n krag in N.', 'Mass is in kg; weight is a force in N.']),
    q(2, ['Watter oppervlak het die meeste wrywing?', 'Which surface has the most friction?'], ['’n Growwe teerpad', 'A rough tarred road'], [['’n Bevrore dam in die winter', 'A frozen dam in winter'], ['’n Nat badkamerteël', 'A wet bathroom tile'], ['’n Plaat gepoleerde glas', 'A sheet of polished glass']], ['Ruwe oppervlakke gryp beter.', 'Rough surfaces grip better.']),
    q(2, ['Die kragte op ’n boek op ’n tafel is gebalanseer. Wat doen die boek?', 'The forces on a book on a table are balanced. What does the book do?'], ['Dit bly stil', 'It stays still'], [['Dit versnel opwaarts', 'It accelerates upwards'], ['Dit val deur die tafel', 'It falls through the table'], ['Dit begin vorentoe gly', 'It begins to slide forwards']], ['Netto krag nul beteken geen verandering in beweging.', 'A net force of zero means no change in movement.']),
    q(2, ['Omtrent hoeveel weeg ’n voorwerp van 5 kg op Aarde?', 'About how much does a 5 kg object weigh on Earth?'], ['50 N', '50 N'], [['5 N', '5 N'], ['0,5 N', '0.5 N'], ['500 N', '500 N']], ['Omtrent 10 N per kg.', 'About 10 N per kg.']),
    q(2, ['Wat vergroot ’n valskerm?', 'What does a parachute increase?'], ['Lugweerstand', 'Air resistance'], [['Swaartekrag', 'Gravity'], ['Die massa van die springer', 'The mass of the jumper'], ['Die Aarde se krag', 'The Earth’s pull']], ['Die groot oppervlak vang lug.', 'The large surface catches air.']),
    q(2, ['Wat verminder wrywing tussen bewegende masjiendele?', 'What reduces friction between moving machine parts?'], ['Olie', 'Oil'], [['Sand', 'Sand'], ['Roes', 'Rust'], ['Plakband', 'Sticky tape']], ['Olie laat oppervlakke gladder gly.', 'Oil lets surfaces slide more smoothly.']),
    q(3, ['By ’n toutrekkery trek een span 300 N na links en die ander 300 N na regs. Wat gebeur?', 'In a tug of war one team pulls 300 N to the left and the other 300 N to the right. What happens?'], ['Niemand beweeg nie: die kragte balanseer', 'Nobody moves: the forces balance'], [['Die linkerspan wen die toutrekkery stadig', 'The left team slowly wins the tug of war'], ['Die regterspan wen die toutrekkery stadig', 'The right team slowly wins the tug of war'], ['Die tou breek altyd in die middel', 'The rope always breaks in the middle']], ['Gelyke kragte in teenoorgestelde rigtings kanselleer.', 'Equal forces in opposite directions cancel.']),
    q(3, ['’n Kas word met 500 N vorentoe gestoot; wrywing is 200 N. Wat is die netto krag?', 'A cupboard is pushed forwards with 500 N; friction is 200 N. What is the net force?'], ['300 N vorentoe', '300 N forwards'], [['700 N vorentoe', '700 N forwards'], ['200 N agtertoe', '200 N backwards'], ['0 N, die kragte kanselleer', '0 N, the forces cancel']], ['500 − 200 = 300 N.', '500 − 200 = 300 N.']),
    q(3, ['Hoekom het motorbande groewe (loopvlak)?', 'Why do car tyres have treads (grooves)?'], ['Vir meer grip, veral wanneer dit nat is', 'For more grip, especially when wet'], [['Om die kar ligter en vinniger te maak', 'To make the car lighter and faster'], ['Om alle wrywing op droë paaie te verwyder', 'To remove all friction on dry roads'], ['Net vir ’n mooier patroon op die band', 'Just for a nicer pattern on the tyre']], ['Die groewe lei water weg sodat die rubber die pad gryp.', 'The grooves lead water away so the rubber grips the road.']),
    q(3, ['Hoekom buig fietsryers vooroor?', 'Why do cyclists lean forward?'], ['Om lugweerstand te verminder', 'To reduce air resistance'], [['Om swaartekrag te vergroot', 'To increase gravity'], ['Om wrywing in die bande te verhoog', 'To increase friction in the tyres'], ['Om ligter te word', 'To become lighter']], ['’n Kleiner oppervlak vang minder lug.', 'A smaller surface catches less air.']),
    q(3, ['Wat gebeur met ’n ruimtevaarder se massa en gewig op die Maan?', 'What happens to an astronaut’s mass and weight on the Moon?'], ['Massa bly dieselfde; gewig is minder', 'Mass stays the same; weight is less'], [['Albei bly presies dieselfde as op Aarde', 'Both stay exactly the same as on Earth'], ['Massa is minder; gewig is dieselfde', 'Mass is less; weight is the same'], ['Albei word groter as op Aarde', 'Both become greater than on Earth']], ['Die Maan se swaartekrag is swakker.', 'The Moon’s gravity is weaker.']),
    q(3, ['’n Valskermspringer val teen ’n vaste spoed. Wat vertel dit jou?', 'A skydiver falls at a steady speed. What does that tell you?'], ['Die kragte is gebalanseer', 'The forces are balanced'], [['Swaartekrag het opgehou', 'Gravity has stopped'], ['Net swaartekrag werk', 'Only gravity is acting'], ['Daar is geen lugweerstand nie', 'There is no air resistance']], ['Lugweerstand is gelyk aan gewig.', 'Air resistance equals weight.']),
    q(4, ['’n Sak suiker het ’n massa van 2 kg. Omtrent watter krag van swaartekrag werk daarop?', 'A bag of sugar has a mass of 2 kg. About what force of gravity acts on it?'], ['20 N', '20 N'], [['2 N', '2 N'], ['0,2 N', '0.2 N'], ['200 N', '200 N']], ['2 kg × 10 N/kg.', '2 kg × 10 N/kg.']),
    q(4, ['’n Leerder weeg 300 N op Aarde. Die Maan se swaartekrag is ’n sesde. Omtrent hoeveel weeg sy daar?', 'A learner weighs 300 N on Earth. The Moon’s gravity is a sixth. About how much does she weigh there?'], ['50 N', '50 N'], [['1800 N', '1800 N'], ['300 N', '300 N'], ['30 N', '30 N']], ['300 ÷ 6 = 50.', '300 ÷ 6 = 50.']),
    q(4, ['Jy stoot ’n kis met 50 N, maar dit beweeg nie. Hoe groot is die wrywing?', 'You push a crate with 50 N, but it does not move. How large is the friction?'], ['50 N, want die kragte is gebalanseer', '50 N, because the forces are balanced'], [['0 N, want die kis beweeg nie', '0 N, because the crate does not move'], ['Meer as 50 N, want die kis beweeg nie', 'More than 50 N, because the crate does not move'], ['25 N, want wrywing is die helfte van die stoot', '25 N, because friction is half the push']], ['Geen beweging beteken netto krag nul.', 'No movement means a net force of zero.']),
    q(4, ['’n Motor se enjinkrag bly dieselfde. Soos hy vinniger ry, groei lugweerstand. Wat gebeur uiteindelik met sy spoed?', 'A car’s engine force stays the same. As it goes faster, air resistance grows. What eventually happens to its speed?'], ['Dit hou op toeneem en bly vas', 'It stops increasing and stays steady'], [['Dit neem sonder enige perk toe', 'It keeps increasing without any limit'], ['Dit daal tot nul sodra die enjin warm word', 'It drops to zero once the engine warms up'], ['Dit spring op en af soos die pad verander', 'It jumps up and down as the road changes']], ['Wanneer die kragte balanseer, is die netto krag nul.', 'When the forces balance, the net force is zero.']),
    q(4, ['Watter kis is moeiliker om oor dieselfde vloer te skuif: leeg of vol?', 'Which crate is harder to slide over the same floor: empty or full?'], ['Die volle kis, want dit het meer wrywing', 'The full crate, because it has more friction'], [['Die leë kis, want dit is ligter', 'The empty crate, because it is lighter'], ['Albei ewe moeilik, want die vloer is dieselfde', 'Both equally hard, because the floor is the same'], ['Dit hang net van die kis se kleur af', 'It depends only on the colour of the crate']], ['Wrywing neem toe met die gewig.', 'Friction increases with weight.']),
    q(5, ['’n Kar word met 1200 N vorentoe gedryf en weerstand plus wrywing is ook 1200 N. Die kar ry teen 20 m/s. Wat gebeur?', 'A car is driven forwards with 1200 N and resistance plus friction is also 1200 N. The car travels at 20 m/s. What happens?'], ['Dit hou aan teen 20 m/s', 'It continues at 20 m/s'], [['Dit versnel tot 30 m/s', 'It accelerates to 30 m/s'], ['Dit vertraag tot stilstand', 'It slows to a stop'], ['Dit begin sywaarts dryf', 'It starts to drift sideways']], ['Netto krag nul: spoed verander nie.', 'Net force zero: speed does not change.']),
    q(5, ['’n Lugballon sweef op ’n vaste hoogte. Sy gewig is 8000 N. Hoe groot is die opwaartse krag?', 'A balloon hovers at a constant height. Its weight is 8000 N. How big is the upward force?'], ['8000 N', '8000 N'], [['0 N', '0 N'], ['Meer as 8000 N', 'More than 8000 N'], ['Minder as 8000 N', 'Less than 8000 N']], ['Sweef beteken gebalanseerde kragte.', 'Hovering means balanced forces.']),
    q(5, ['By toutrekkery trek links 800 N en regs 750 N. ’n Leerder voeg 100 N by regs by. Wat gebeur?', 'In tug of war the left pulls 800 N and the right 750 N. A learner adds 100 N to the right. What happens?'], ['Die regterspan wen met 50 N', 'The right team wins by 50 N'], [['Die linkerspan wen steeds met 50 N', 'The left team still wins by 50 N'], ['Niemand beweeg nie, die kragte balanseer', 'Nobody moves, the forces balance'], ['Die regterspan wen met 150 N', 'The right team wins by 150 N']], ['850 − 800 = 50 N na regs.', '850 − 800 = 50 N to the right.']),
  ],
};

// ---------- Unit 9: motion and speed ----------
const graphSvg =
  `<line x1="50" y1="250" x2="370" y2="250" stroke="#333" stroke-width="3"/><polygon points="380,250 364,243 364,257" fill="#333"/>` +
  `<line x1="50" y1="250" x2="50" y2="30" stroke="#333" stroke-width="3"/><polygon points="50,20 43,36 57,36" fill="#333"/>` +
  [90, 130, 170, 210].map((y) => `<line x1="50" y1="${y}" x2="370" y2="${y}" stroke="#dde3ea" stroke-width="1.5"/>`).join('') +
  [130, 210, 290, 360].map((x) => `<line x1="${x}" y1="250" x2="${x}" y2="30" stroke="#dde3ea" stroke-width="1.5"/>`).join('') +
  `<polyline points="50,250 370,150" fill="none" stroke="#42a5f5" stroke-width="5"/>` +
  `<polyline points="50,250 200,70" fill="none" stroke="#e53935" stroke-width="5"/>` +
  `<polyline points="50,250 150,215 250,215 350,175" fill="none" stroke="#66bb6a" stroke-width="5"/>`;

const U9: Unit = {
  id: 'sci-motion',
  title: B('Beweging en spoed', 'Motion and speed'),
  blurb: B('Hoe vinnig is ’n jagluiperd, en hoe meet jy dit?', 'How fast is a cheetah, and how do you measure it?'),
  pic: 'racing-car',
  ages: ['9-11'],
  pages: [
    pg(
      ['Wat is spoed?', 'What is speed?'],
      [
        'Spoed sê hoe ver iets in ’n sekere tyd beweeg. Spoed = afstand ÷ tyd.\n\nAs ’n taxi 120 km in 2 uur ry, is sy gemiddelde spoed 120 ÷ 2 = 60 km/h. Eenhede is kilometer per uur (km/h) of meter per sekonde (m/s).\n\n’n Jagluiperd kan tot omtrent 30 m/s hardloop, dis meer as 100 km/h, die vinnigste landdier. Dit hou net sy spoed vir ’n paar sekondes.',
        'Speed tells how far something moves in a certain time. Speed = distance ÷ time.\n\nIf a taxi drives 120 km in 2 hours, its average speed is 120 ÷ 2 = 60 km/h. The units are kilometres per hour (km/h) or metres per second (m/s).\n\nA cheetah can run up to about 30 m/s, which is over 100 km/h, the fastest land animal. It keeps that speed for only a few seconds.',
      ],
      { pic: 'stopwatch', fun: ['Om van m/s na km/h om te skakel, vermenigvuldig jy met 3,6. Dus is 10 m/s gelyk aan 36 km/h.', 'To change m/s to km/h you multiply by 3.6. So 10 m/s equals 36 km/h.'] },
    ),
    pg(
      ['Reken met spoed', 'Calculating with speed'],
      [
        'Die formule het drie vorme:\n\nspoed = afstand ÷ tyd\nafstand = spoed × tyd\ntyd = afstand ÷ spoed\n\nVoorbeeld: ’n bus ry teen 80 km/h. Op 3 uur ry hy 80 × 3 = 240 km. Om 160 km af te lê, neem dit 160 ÷ 80 = 2 uur.\n\nPas op vir eenhede: as die spoed in km/h is en die tyd in minute, skakel eers die minute na ure om.',
        'The formula has three forms:\n\nspeed = distance ÷ time\ndistance = speed × time\ntime = distance ÷ speed\n\nExample: a bus drives at 80 km/h. In 3 hours it covers 80 × 3 = 240 km. To cover 160 km it takes 160 ÷ 80 = 2 hours.\n\nWatch the units: if the speed is in km/h and the time in minutes, first change the minutes to hours.',
      ],
      { pic: 'bus' },
    ),
    pg(
      ['Afstand-tyd-grafieke', 'Distance-time graphs'],
      [
        '’n Afstand-tyd-grafiek wys hoe ver iets met verloop van tyd gekom het. Tyd is op die horisontale as, afstand op die vertikale as.\n\n’n Reguit skuins lyn beteken ’n vaste spoed. Hoe steiler die lyn, hoe vinniger beweeg die voorwerp. ’n Plat lyn beteken die voorwerp staan stil, want die afstand verander nie.\n\nDie rooi lyn is die vinnigste. Die groen lyn beweeg, staan stil en beweeg weer.',
        'A distance-time graph shows how far something has gone as time passes. Time is on the horizontal axis, distance on the vertical axis.\n\nA straight sloping line means a steady speed. The steeper the line, the faster the object moves. A flat line means the object is standing still, because the distance does not change.\n\nThe red line is the fastest. The green line moves, stops and moves again.',
      ],
      {
        diagram: {
          svg: graphSvg,
          parts: [
            part('fast', 125, 160, ['Steil lyn: vinnig', 'Steep line: fast'], ['Baie afstand in min tyd: ’n hoë spoed.', 'A lot of distance in little time: a high speed.']),
            part('slow', 300, 170, ['Minder steil lyn: stadiger', 'Gentler line: slower'], ['Dieselfde afstand neem langer: laer spoed.', 'The same distance takes longer: a lower speed.']),
            part('stop', 200, 215, ['Plat deel: stilstaan', 'Flat part: stopped'], ['Tyd gaan aan, maar afstand verander nie.', 'Time goes on, but the distance does not change.']),
            part('time', 330, 250, ['Tyd-as', 'Time axis'], ['Die horisontale as wys hoeveel tyd verloop het.', 'The horizontal axis shows how much time has passed.']),
          ],
        },
      },
    ),
    pg(
      ['Versnelling', 'Acceleration'],
      [
        'Spoed verander dikwels. Versnelling is hoe vinnig die spoed verander: versnelling = verandering in spoed ÷ tyd.\n\n’n Kar wat in 10 sekondes van 0 tot 20 m/s gaan, het ’n versnelling van 20 ÷ 10 = 2 m/s². Dit beteken die spoed styg elke sekonde met 2 m/s.\n\nAs ’n voorwerp stadiger word, het dit negatiewe versnelling (vertraging). ’n Taxi wat van 20 m/s tot 10 m/s in 5 sekondes remtoe, vertraag teen 2 m/s².',
        'Speed often changes. Acceleration is how quickly speed changes: acceleration = change in speed ÷ time.\n\nA car that goes from 0 to 20 m/s in 10 seconds has an acceleration of 20 ÷ 10 = 2 m/s². That means its speed rises by 2 m/s every second.\n\nWhen an object slows down it has negative acceleration (deceleration). A taxi that brakes from 20 m/s to 10 m/s in 5 seconds decelerates at 2 m/s².',
      ],
      { pic: 'taxi' },
    ),
    pg(
      ['Gemiddelde spoed', 'Average speed'],
      [
        'Op ’n lang rit verander jou spoed gedurig: stadig deur dorpe, vinnig op die N1. Gemiddelde spoed = totale afstand ÷ totale tyd.\n\nVoorbeeld: Kaapstad na Beaufort-Wes is omtrent 460 km. As die rit 5 uur neem, is die gemiddelde spoed 460 ÷ 5 = 92 km/h.\n\nWanneer jy gemiddelde spoed bereken, tel jy altyd die totale afstand en die totale tyd saam. Moet nie net die spoede se gemiddelde neem nie.',
        'On a long trip your speed keeps changing: slow through towns, fast on the N1. Average speed = total distance ÷ total time.\n\nExample: Cape Town to Beaufort West is about 460 km. If the trip takes 5 hours, the average speed is 460 ÷ 5 = 92 km/h.\n\nWhen you work out average speed, always add up the total distance and the total time. Do not just average the speeds.',
      ],
      { pic: 'motorway', fun: ['Lig beweeg teen 300 000 km/s: dit kan 7 keer om die Aarde gaan in een sekonde.', 'Light travels at 300 000 km/s: it could go around the Earth 7 times in one second.'] },
    ),
  ],
  asks: [
    q(1, ['Hoe bereken jy spoed?', 'How do you calculate speed?'], ['Afstand ÷ tyd', 'Distance ÷ time'], [['Afstand × tyd', 'Distance × time'], ['Tyd ÷ afstand', 'Time ÷ distance'], ['Afstand + tyd', 'Distance + time']], ['Spoed = afstand ÷ tyd.', 'Speed = distance ÷ time.']),
    q(1, ['Watter eenheid kan spoed hê?', 'Which unit can speed have?'], ['Meter per sekonde', 'Metres per second'], [['Kilogram per meter', 'Kilograms per metre'], ['Newton per sekonde', 'Newtons per second'], ['Liter per uur', 'Litres per hour']], ['Spoed is afstand per tyd.', 'Speed is distance per time.']),
    q(1, ['’n Kar ry 100 km in 1 uur. Wat is die spoed?', 'A car drives 100 km in 1 hour. What is its speed?'], ['100 km/h', '100 km/h'], [['1000 km/h', '1000 km/h'], ['10 km/h', '10 km/h'], ['100 m/s', '100 m/s']], ['100 ÷ 1 = 100.', '100 ÷ 1 = 100.']),
    q(1, ['Wat noem ons dit wanneer ’n voorwerp se spoed toeneem?', 'What do we call it when an object’s speed increases?'], ['Versnelling', 'Acceleration'], [['Wrywingskrag', 'Frictional force'], ['Gravitasiekrag', 'Gravitational force'], ['Stilstand', 'Standstill']], ['Versnelling is spoedverandering per tyd.', 'Acceleration is change of speed per time.']),
    q(2, ['’n Bus ry 60 km in 2 uur. Wat is sy gemiddelde spoed?', 'A bus drives 60 km in 2 hours. What is its average speed?'], ['30 km/h', '30 km/h'], [['120 km/h', '120 km/h'], ['60 km/h', '60 km/h'], ['62 km/h', '62 km/h']], ['60 ÷ 2 = 30.', '60 ÷ 2 = 30.']),
    q(2, ['Wat beteken ’n plat lyn op ’n afstand-tyd-grafiek?', 'What does a flat line on a distance-time graph mean?'], ['Die voorwerp staan stil', 'The object stands still'], [['Die voorwerp versnel', 'The object is accelerating'], ['Die voorwerp beweeg vinnig', 'The object is moving fast'], ['Die voorwerp keer terug', 'The object is turning back']], ['Die afstand verander nie.', 'The distance does not change.']),
    q(2, ['Op ’n afstand-tyd-grafiek is lyn A steiler as lyn B. Watter een is vinniger?', 'On a distance-time graph line A is steeper than line B. Which is faster?'], ['A', 'A'], [['B', 'B'], ['Albei ewe vinnig', 'Both equally fast'], ['Dit hang van die kleur af', 'It depends on the colour']], ['Steiler lyn = groter spoed.', 'Steeper line = higher speed.']),
    q(2, ['’n Kar gaan in 5 s van 0 tot 10 m/s. Wat is sy versnelling?', 'A car goes from 0 to 10 m/s in 5 s. What is its acceleration?'], ['2 m/s²', '2 m/s²'], [['50 m/s²', '50 m/s²'], ['5 m/s²', '5 m/s²'], ['10 m/s²', '10 m/s²']], ['10 ÷ 5 = 2.', '10 ÷ 5 = 2.']),
    q(2, ['’n Jagluiperd hardloop 30 m/s. Hoe ver kom hy in 2 s?', 'A cheetah runs at 30 m/s. How far does it go in 2 s?'], ['60 m', '60 m'], [['15 m', '15 m'], ['32 m', '32 m'], ['90 m', '90 m']], ['Afstand = 30 × 2.', 'Distance = 30 × 2.']),
    q(2, ['’n Taxi ry 80 km/h. Hoe lank neem 160 km?', 'A taxi drives at 80 km/h. How long does 160 km take?'], ['2 uur', '2 hours'], [['½ uur', '½ hour'], ['80 uur', '80 hours'], ['240 uur', '240 hours']], ['Tyd = 160 ÷ 80.', 'Time = 160 ÷ 80.']),
    q(3, ['’n Atleet hardloop 400 m in 50 s. Wat is sy spoed?', 'An athlete runs 400 m in 50 s. What is her speed?'], ['8 m/s', '8 m/s'], [['350 m/s', '350 m/s'], ['20 000 m/s', '20 000 m/s'], ['0,125 m/s', '0.125 m/s']], ['400 ÷ 50 = 8.', '400 ÷ 50 = 8.']),
    q(3, ['Skakel 10 m/s om na km/h.', 'Convert 10 m/s into km/h.'], ['36 km/h', '36 km/h'], [['10 km/h', '10 km/h'], ['3,6 km/h', '3.6 km/h'], ['100 km/h', '100 km/h']], ['Vermenigvuldig met 3,6.', 'Multiply by 3.6.']),
    q(3, ['Die afstand-tyd-grafiek van ’n fietsryer is ’n reguit skuins lyn. Wat beteken dit?', 'A cyclist’s distance-time graph is a straight sloping line. What does it mean?'], ['Sy spoed is konstant', 'His speed is constant'], [['Hy het gestop om te rus', 'He has stopped for a rest'], ['Hy versnel gedurig', 'He is accelerating constantly'], ['Hy ry terug na die begin', 'He is riding back to the start']], ['Reguit lyn = vaste spoed.', 'Straight line = steady speed.']),
    q(3, ['’n Grafiek styg, word plat en styg weer. Wat is die storie?', 'A graph rises, goes flat and rises again. What is the story?'], ['Beweeg, stop, beweeg weer', 'Moves, stops, moves again'], [['Vinnig, dan stadig, dan vinniger', 'Fast, then slow, then faster'], ['Terug, stil, vorentoe', 'Back, still, forward'], ['Altyd teen dieselfde spoed', 'Always at the same speed']], ['Plat = stilstand.', 'Flat = stopped.']),
    q(3, ['Kaapstad na Beaufort-Wes is omtrent 460 km en neem 5 uur. Wat is die gemiddelde spoed?', 'Cape Town to Beaufort West is about 460 km and takes 5 hours. What is the average speed?'], ['92 km/h', '92 km/h'], [['460 km/h', '460 km/h'], ['2300 km/h', '2300 km/h'], ['9,2 km/h', '9.2 km/h']], ['460 ÷ 5 = 92.', '460 ÷ 5 = 92.']),
    q(3, ['’n Fietsryer ry 18 km in 1,5 uur. Wat is sy gemiddelde spoed?', 'A cyclist rides 18 km in 1.5 hours. What is his average speed?'], ['12 km/h', '12 km/h'], [['27 km/h', '27 km/h'], ['16,5 km/h', '16.5 km/h'], ['0,08 km/h', '0.08 km/h']], ['18 ÷ 1,5 = 12.', '18 ÷ 1.5 = 12.']),
    q(4, ['Watter een is die vinnigste: 30 m/s, 100 km/h of 1 km/min?', 'Which is the fastest: 30 m/s, 100 km/h or 1 km/min?'], ['30 m/s', '30 m/s'], [['100 km/h', '100 km/h'], ['1 km/min', '1 km/min'], ['Hulle is ewe vinnig', 'They are equally fast']], ['30 m/s = 108 km/h; 1 km/min = 60 km/h.', '30 m/s = 108 km/h; 1 km/min = 60 km/h.']),
    q(4, ['Lyn A bereik 100 m na 10 s en lyn B bereik 100 m na 20 s. Wat is waar?', 'Line A reaches 100 m after 10 s and line B reaches 100 m after 20 s. What is true?'], ['A is twee keer so vinnig as B', 'A is twice as fast as B'], [['B is twee keer so vinnig as A', 'B is twice as fast as A'], ['Albei is ewe vinnig', 'Both are equally fast'], ['A is tien keer vinniger', 'A is ten times faster']], ['A: 10 m/s; B: 5 m/s.', 'A: 10 m/s; B: 5 m/s.']),
    q(4, ['’n Trein ry 2 uur teen 90 km/h en dan 1 uur teen 60 km/h. Wat is die gemiddelde spoed?', 'A train travels 2 hours at 90 km/h and then 1 hour at 60 km/h. What is the average speed?'], ['80 km/h', '80 km/h'], [['75 km/h', '75 km/h'], ['70 km/h', '70 km/h'], ['150 km/h', '150 km/h']], ['240 km ÷ 3 h = 80 km/h.', '240 km ÷ 3 h = 80 km/h.']),
    q(4, ['’n Kar begin stil en versnel teen 3 m/s². Wat is sy spoed na 4 s?', 'A car starts from rest and accelerates at 3 m/s². What is its speed after 4 s?'], ['12 m/s', '12 m/s'], [['7 m/s', '7 m/s'], ['0,75 m/s', '0.75 m/s'], ['3 m/s', '3 m/s']], ['3 × 4 = 12.', '3 × 4 = 12.']),
    q(4, ['’n Seun stap 3 km/h vir 30 minute. Hoe ver stap hy?', 'A boy walks at 3 km/h for 30 minutes. How far does he walk?'], ['1,5 km', '1.5 km'], [['90 km', '90 km'], ['3 km', '3 km'], ['0,1 km', '0.1 km']], ['30 min = 0,5 uur; 3 × 0,5 = 1,5.', '30 min = 0.5 h; 3 × 0.5 = 1.5.']),
    q(5, ['’n Kar ry 60 km teen 120 km/h en dan 60 km teen 60 km/h. Wat is die gemiddelde spoed?', 'A car drives 60 km at 120 km/h and then 60 km at 60 km/h. What is the average speed?'], ['80 km/h', '80 km/h'], [['90 km/h', '90 km/h'], ['60 km/h', '60 km/h'], ['100 km/h', '100 km/h']], ['Tyd: 0,5 + 1 = 1,5 uur; 120 ÷ 1,5 = 80.', 'Time: 0.5 + 1 = 1.5 h; 120 ÷ 1.5 = 80.']),
    q(5, ['Lig beweeg teen 300 000 km/s en neem omtrent 500 s van die Son na die Aarde. Hoe ver is die Son ongeveer?', 'Light travels at 300 000 km/s and takes about 500 s from the Sun to the Earth. About how far is the Sun?'], ['150 miljoen km', '150 million km'], [['150 000 km', '150 000 km'], ['1,5 miljoen km', '1.5 million km'], ['150 duisend miljoen km', '150 billion km']], ['300 000 × 500 = 150 000 000.', '300 000 × 500 = 150 000 000.']),
    q(5, ['’n Grafiek gaan van (0 s; 0 m) na (10 s; 50 m), is plat tot 20 s en gaan dan na (30 s; 200 m). Wat is die spoed in die laaste deel?', 'A graph goes from (0 s, 0 m) to (10 s, 50 m), is flat until 20 s and then goes to (30 s, 200 m). What is the speed in the last part?'], ['15 m/s', '15 m/s'], [['5 m/s', '5 m/s'], ['6,7 m/s', '6.7 m/s'], ['150 m/s', '150 m/s']], ['150 m in 10 s = 15 m/s.', '150 m in 10 s = 15 m/s.']),
  ],
};

// ---------- Unit 10: simple machines ----------
const leverSvg =
  `<polygon points="110,240 150,240 130,196" fill="#b0bec5" ${S}/>` +
  `<rect x="0" y="240" width="400" height="60" fill="#d7c4a3" ${S}/>` +
  `<polygon points="30,170 30,184 370,262 370,248" transform="translate(0,-8)" fill="#c8a063" ${S}/>` +
  `<rect x="45" y="128" width="50" height="44" fill="#9e9e9e" ${S}/>` +
  arrow(340, 150, 340, 236, '#e53935');
const pulleySvg =
  `<rect x="100" y="20" width="200" height="20" fill="#b0bec5" ${S}/><line x1="200" y1="40" x2="200" y2="75" stroke="#333" stroke-width="5"/>` +
  `<line x1="170" y1="95" x2="170" y2="205" stroke="#8d6e3c" stroke-width="5"/><line x1="230" y1="95" x2="230" y2="215" stroke="#8d6e3c" stroke-width="5"/>` +
  `<circle cx="200" cy="95" r="32" fill="#cfd8dc" ${S}/><circle cx="200" cy="95" r="6" fill="#333"/>` +
  `<rect x="135" y="205" width="70" height="55" fill="#9e9e9e" ${S}/>` + arrow(230, 215, 230, 285, '#e53935');

const U10: Unit = {
  id: 'sci-machines',
  title: B('Eenvoudige masjiene', 'Simple machines'),
  blurb: B('Hoe lig ’n klein krag ’n groot klip?', 'How can a small force lift a big rock?'),
  pic: 'gear',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 3, subject: 'Natural Sciences and Technology', topic: 'Systems and Control: Systems for moving things (wheels and axles)' }],
  pages: [
    pg(
      ['Masjiene maak werk makliker', 'Machines make work easier'],
      [
        '’n Eenvoudige masjien is ’n toestel met min of geen bewegende dele wat jou help om werk makliker te doen. Dit verander die grootte of rigting van ’n krag.\n\nDie ses eenvoudige masjiene is: hefboom, katrol, wiel en as, skuinsvlak (opdraande), wig en skroef.\n\n’n Masjien spaar nie energie nie. Jy gebruik ’n kleiner krag, maar dikwels oor ’n langer afstand.',
        'A simple machine is a device with few or no moving parts that helps you do work more easily. It changes the size or the direction of a force.\n\nThe six simple machines are: lever, pulley, wheel and axle, inclined plane (ramp), wedge and screw.\n\nA machine does not save energy. You use a smaller force, but often over a longer distance.',
      ],
      { pic: 'hammer-and-wrench' },
    ),
    pg(
      ['Hefbome', 'Levers'],
      [
        '’n Hefboom is ’n stywe stang wat om ’n draaipunt (die steunpunt) draai. Jy druk met die inspanning en die las word gelig.\n\nHoe verder die inspanning van die steunpunt af is, hoe kleiner die krag wat jy nodig het. ’n Koevoet, ’n wipplank, ’n skêr en ’n kruiwa is hefbome.\n\nIn ewewig geld: inspanning × inspanningsarm = las × lasarm. Die meganiese voordeel is las ÷ inspanning.',
        'A lever is a stiff bar that turns around a pivot (the fulcrum). You push with the effort and the load is lifted.\n\nThe further the effort is from the fulcrum, the smaller the force you need. A crowbar, a see-saw, scissors and a wheelbarrow are levers.\n\nAt balance: effort × effort arm = load × load arm. Mechanical advantage is load ÷ effort.',
      ],
      {
        diagram: {
          svg: leverSvg,
          parts: [
            part('fulcrum', 130, 225, ['Steunpunt', 'Fulcrum'], ['Die draaipunt waarom die hefboom draai.', 'The pivot around which the lever turns.']),
            part('load', 70, 150, ['Las', 'Load'], ['Die gewig wat gelig word; dit is naby die steunpunt.', 'The weight being lifted; it is close to the fulcrum.']),
            part('effort', 340, 190, ['Inspanning', 'Effort'], ['Die krag wat jy toepas; ver van die steunpunt, so ’n klein krag is genoeg.', 'The force you apply; far from the fulcrum, so a small force is enough.']),
            part('bar', 230, 214, ['Stang', 'Bar'], ['Die lang inspanningsarm gee ’n groot meganiese voordeel.', 'The long effort arm gives a large mechanical advantage.']),
          ],
        },
      },
    ),
    pg(
      ['Katrolle en wiel en as', 'Pulleys and wheel and axle'],
      [
        '’n Katrol is ’n wiel met ’n tou oor. ’n Vaste katrol verander net die rigting van die krag: jy trek af en die las gaan op. ’n Katrolstelsel waar die las deur twee toudele gedra word, deel die gewig: die inspanning is half so groot, maar jy moet twee keer soveel tou trek.\n\n’n Wiel en as is ’n groot wiel op ’n klein as. Draai jy die groot wiel, het die as ’n groot krag. Voorbeelde: ’n stuurwiel, ’n deurknop en ’n skroewedraaier se handvat.',
        'A pulley is a wheel with a rope over it. A fixed pulley only changes the direction of the force: you pull down and the load goes up. A pulley system where the load is held by two rope sections shares the weight: the effort is half as big, but you must pull twice as much rope.\n\nA wheel and axle is a big wheel on a small axle. Turn the big wheel and the axle gets a big force. Examples: a steering wheel, a doorknob and a screwdriver handle.',
      ],
      {
        diagram: {
          svg: pulleySvg,
          parts: [
            part('wheel', 200, 95, ['Katrolwiel', 'Pulley wheel'], ['Die wiel draai sodat die tou maklik oor gly.', 'The wheel turns so that the rope slides over it easily.']),
            part('rope', 170, 150, ['Tou', 'Rope'], ['Dra die las. By ’n vaste katrol is die spanning aan albei kante dieselfde.', 'Carries the load. In a fixed pulley the tension is the same on both sides.']),
            part('load', 170, 235, ['Las', 'Load'], ['Die gewig wat opgelig word.', 'The weight that is lifted.']),
            part('effort', 230, 250, ['Inspanning', 'Effort'], ['Jy trek na onder, die las gaan op.', 'You pull down, the load goes up.']),
          ],
        },
      },
    ),
    pg(
      ['Skuinsvlak, wig en skroef', 'Ramp, wedge and screw'],
      [
        '’n Skuinsvlak (opdraande) laat jou ’n swaar voorwerp met ’n kleiner krag opwaarts beweeg, maar oor ’n langer afstand. Hoe langer en laer die opdraande, hoe kleiner die krag. Dis hoekom bergpasse kronkel.\n\n’n Wig is twee skuinsvlakke teen mekaar. ’n Byl of mes vervorm ’n klein krag in ’n sterk sydelingse krag wat hout of kos splyt.\n\n’n Skroef is ’n skuinsvlak wat om ’n staaf gedraai is. Dit trek hom met groot krag in hout.',
        'An inclined plane (ramp) lets you move a heavy object upwards with a smaller force, but over a longer distance. The longer and lower the ramp, the smaller the force. That is why mountain passes wind around.\n\nA wedge is two inclined planes back to back. An axe or knife turns a small force into a strong sideways force that splits wood or food.\n\nA screw is an inclined plane wrapped around a rod. It pulls itself into wood with a large force.',
      ],
      { pic: 'mountain', fun: ['Die Swartberg-pas by Oudtshoorn kronkel in baie draaie sodat die helling sagter is.', 'The Swartberg Pass near Oudtshoorn winds in many bends so that the slope is gentler.'] },
    ),
    pg(
      ['Rat en meganiese voordeel', 'Gears and mechanical advantage'],
      [
        'Ratte is wiele met tande wat in mekaar gryp. Twee ratte draai in teenoorgestelde rigtings. Het die aangedrewe rat meer tande, draai dit stadiger maar met meer krag.\n\n’n Rat van 12 tande wat ’n rat van 36 tande dryf, laat dit drie keer stadiger draai. Op ’n fiets gebruik jy ’n lae rat (groot agterrat) teen ’n bult: meer krag, minder spoed.\n\nMeganiese voordeel (MV) = las ÷ inspanning. As ’n inspanning van 200 N ’n las van 600 N lig, is die MV 3.',
        'Gears are wheels with teeth that mesh. Two meshing gears turn in opposite directions. If the driven gear has more teeth it turns slower but with more force.\n\nA gear of 12 teeth driving a gear of 36 teeth makes it turn three times slower. On a bicycle you use a low gear (big rear gear) on a hill: more force, less speed.\n\nMechanical advantage (MA) = load ÷ effort. If an effort of 200 N lifts a load of 600 N, the MA is 3.',
      ],
      { pic: 'bicycle' },
    ),
  ],
  asks: [
    q(1, ['Wat doen ’n eenvoudige masjien?', 'What does a simple machine do?'], ['Dit verander ’n krag vir makliker werk', 'It changes a force to ease work'], [['Dit skep ekstra energie uit niks', 'It creates extra energy from nowhere'], ['Dit het altyd ’n enjin nodig om te werk', 'It always needs an engine to work'], ['Dit maak die voorwerpe wat dit lig ligter', 'It makes the objects it lifts lighter']], ['Dit verander die grootte of rigting van ’n krag.', 'It changes the size or direction of a force.']),
    q(1, ['Watter een is ’n hefboom?', 'Which one is a lever?'], ['’n Wipplank', 'A see-saw'], [['’n Betontrap', 'A concrete staircase'], ['’n Vlag op ’n paal', 'A flag on a pole'], ['’n Rubberbal', 'A rubber ball']], ['Dit draai om ’n steunpunt.', 'It turns about a pivot.']),
    q(1, ['Hoe heet die draaipunt van ’n hefboom?', 'What is the pivot of a lever called?'], ['Steunpunt', 'Fulcrum'], [['Die las', 'The load'], ['Die inspanning', 'The effort'], ['Die wig', 'The wedge']], ['Die steunpunt is waarom die hefboom draai.', 'The fulcrum is what the lever turns around.']),
    q(1, ['Wat is ’n skuinsvlak?', 'What is an inclined plane?'], ['’n Opdraande of helling', 'A ramp or slope'], [['’n Gerolde draad', 'A coiled wire'], ['’n Wiel met tande', 'A wheel with teeth'], ['’n Stang op ’n draaipunt', 'A bar on a pivot']], ['Dit laat jou met minder krag oor ’n langer afstand lig.', 'It lets you lift with less force over a longer distance.']),
    q(2, ['Wat doen ’n vaste katrol?', 'What does a fixed pulley do?'], ['Dit verander die rigting van die krag', 'It changes the direction of the force'], [['Dit maak die las baie ligter om te lig', 'It makes the load much lighter to lift'], ['Dit verdubbel die krag waarmee jy trek', 'It doubles the force you pull with'], ['Dit stop wrywing in die tou en wiel', 'It stops friction in the rope and wheel']], ['Jy trek af en die las gaan op.', 'You pull down and the load goes up.']),
    q(2, ['Watter masjien is ’n kruiwa?', 'What kind of machine is a wheelbarrow?'], ['’n Hefboom', 'A lever'], [['’n Dun wig', 'A thin wedge'], ['’n Groot skroef', 'A large screw'], ['’n Vaste katrol', 'A fixed pulley']], ['Die wiel is die steunpunt.', 'The wheel is the fulcrum.']),
    q(2, ['Watter een is ’n wiel en as?', 'Which one is a wheel and axle?'], ['’n Stuurwiel', 'A steering wheel'], [['’n Skêr vir papier', 'A pair of scissors'], ['’n Houtopdraande', 'A wooden ramp'], ['’n Byl om hout te kap', 'A wood-cutting axe']], ['Die groot wiel draai ’n klein as met krag.', 'The big wheel turns a small axle with force.']),
    q(2, ['Hoekom is ’n langer opdraande makliker om te stoot?', 'Why is a longer ramp easier to push up?'], ['Dit verg kleiner krag oor ’n langer afstand', 'It needs less force over a longer distance'], [['Dit het minder swaartekrag wat aan die las trek', 'It has less gravity pulling on the load'], ['Die las word ligter terwyl dit op die opdraande is', 'The load becomes lighter while on the ramp'], ['Die opdraande stoot die las self op', 'The ramp pushes the load up by itself']], ['Krag × afstand bly omtrent dieselfde.', 'Force × distance stays about the same.']),
    q(2, ['Twee ratte gryp in mekaar. Hoe draai hulle?', 'Two gears mesh. How do they turn?'], ['In teenoorgestelde rigtings', 'In opposite directions'], [['In dieselfde rigting', 'In the same direction'], ['Slegs een draai, die ander bly staan', 'Only one turns, the other stays put'], ['Heen en weer soos ’n swaai', 'Back and forth like a swing']], ['Die tande druk die ander rat die teenoorgestelde kant toe.', 'The teeth push the other gear the opposite way.']),
    q(2, ['Wat is ’n byl se snyvlak?', 'What kind of machine is an axe blade?'], ['’n Wig', 'A wedge'], [['’n Katrol', 'A pulley'], ['’n Rat', 'A gear'], ['’n Hefboom met twee steunpunte', 'A lever with two fulcrums']], ['Dit is twee skuinsvlakke teen mekaar.', 'It is two inclined planes back to back.']),
    q(3, ['’n Inspanning van 200 N lig ’n las van 600 N. Wat is die meganiese voordeel?', 'An effort of 200 N lifts a load of 600 N. What is the mechanical advantage?'], ['3', '3'], [['400', '400'], ['0,33', '0.33'], ['800', '800']], ['600 ÷ 200 = 3.', '600 ÷ 200 = 3.']),
    q(3, ['Jy wil ’n swaar klip met ’n koevoet lig. Waar moet jy druk?', 'You want to lift a heavy rock with a crowbar. Where should you push?'], ['Ver van die steunpunt af', 'Far from the fulcrum'], [['Reg langs die steunpunt', 'Right next to the fulcrum'], ['Op die klip self', 'On the rock itself'], ['Dit maak geen verskil nie', 'It makes no difference']], ['’n Langer inspanningsarm gee meer krag.', 'A longer effort arm gives more force.']),
    q(3, ['Hoekom doen jy nie minder werk met ’n opdraande nie?', 'Why do you not do less work using a ramp?'], ['Minder krag, maar ’n langer afstand', 'Less force, but a longer distance'], [['Die opdraande doen al die werk vir jou', 'The ramp does all the work for you'], ['Swaartekrag word op die opdraande weggeneem', 'Gravity is taken away on the ramp'], ['Die las verdwyn halfpad teen die opdraande', 'The load disappears halfway up the ramp']], ['Masjiene spaar nie energie nie.', 'Machines do not save energy.']),
    q(3, ['’n Rat met 10 tande dryf ’n rat met 20 tande. Hoe draai die groot rat?', 'A gear with 10 teeth drives a gear with 20 teeth. How does the big gear turn?'], ['Half so vinnig', 'Half as fast'], [['Twee keer so vinnig', 'Twice as fast'], ['Net so vinnig', 'Just as fast'], ['Dit draai nie', 'It does not turn']], ['Meer tande, stadiger draai.', 'More teeth, slower turning.']),
    q(3, ['Twee kinders sit op ’n wipplank. Die swaarder een moet …', 'Two children sit on a see-saw. The heavier one must sit …'], ['nader aan die steunpunt sit om te balanseer', 'closer to the fulcrum to balance'], [['verder van die steunpunt, heel aan die einde', 'further from the fulcrum, at the very end'], ['op dieselfde afstand as die ligter kind', 'at the same distance as the lighter child'], ['op die steunpunt, onder die plank', 'on the fulcrum, under the plank']], ['Gewig × afstand moet aan albei kante gelyk wees.', 'Weight × distance must be equal on both sides.']),
    q(3, ['Waar is die steunpunt van ’n skêr?', 'Where is the fulcrum of a pair of scissors?'], ['By die skroef wat die lemme vashou', 'At the screw joining the two blades'], [['By die skerp punte van die twee lemme', 'At the sharp tips of the two blades'], ['By die plastiekhandvatsels waar jy dit vashou', 'At the plastic handles where you hold it'], ['Op die stuk papier wat middeldeur gesny word', 'On the piece of paper being cut in half']], ['Beide helftes draai om daardie punt.', 'Both halves turn about that point.']),
    q(4, ['’n Inspanning van 50 N beweeg 4 m om ’n las van 200 N te lig. Hoe hoog gaan die las op?', 'An effort of 50 N moves 4 m to lift a load of 200 N. How high does the load go?'], ['1 m', '1 m'], [['4 m', '4 m'], ['16 m', '16 m'], ['0,25 m', '0.25 m']], ['50 × 4 = 200 × 1.', '50 × 4 = 200 × 1.']),
    q(4, ['’n Las van 100 N word deur twee toudele gedra. Omtrent hoeveel inspanning is nodig?', 'A load of 100 N is held by two rope sections. About how much effort is needed?'], ['50 N', '50 N'], [['100 N', '100 N'], ['200 N', '200 N'], ['25 N', '25 N']], ['Twee dele deel die gewig.', 'Two sections share the weight.']),
    q(4, ['Watter rat help die beste om ’n steil bult met ’n fiets uit te ry?', 'Which gear helps best to cycle up a steep hill on a bicycle?'], ['’n Lae rat: meer krag, minder spoed', 'A low gear: more force, less speed'], [['’n Hoë rat: meer krag, meer spoed', 'A high gear: more force, more speed'], ['’n Hoë rat: minder krag, minder spoed', 'A high gear: less force, less speed'], ['Dit maak nie saak watter rat jy gebruik nie', 'It does not matter which gear you use']], ['Lae rat = groot agterrat.', 'Low gear = big rear gear.']),
    q(4, ['’n Hefboom het ’n inspanningsarm van 90 cm en ’n lasarm van 30 cm. Wat is die meganiese voordeel?', 'A lever has an effort arm of 90 cm and a load arm of 30 cm. What is the mechanical advantage?'], ['3', '3'], [['60', '60'], ['120', '120'], ['0,33', '0.33']], ['90 ÷ 30 = 3.', '90 ÷ 30 = 3.']),
    q(4, ['Jy rol ’n vat met ’n skuinsplank op ’n bakkie. Vergeleke met reguit optel, doen jy …', 'You roll a drum up a plank onto a bakkie. Compared with lifting straight up, you …'], ['gebruik ’n kleiner krag oor ’n langer afstand', 'use a smaller force over a longer distance'], [['gebruik ’n groter krag oor ’n korter afstand', 'use a bigger force over a shorter distance'], ['doen geen werk nie, die plank doen alles', 'do no work at all, the plank does everything'], ['gebruik dieselfde krag oor dieselfde afstand', 'use the same force over the same distance']], ['Dit maak die las makliker, nie die werk minder nie.', 'It eases the load, it does not lessen the work.']),
    q(5, ['’n Kruiwa het ’n las van 300 N, 0,5 m van die wiel. Jou hande is 1,5 m van die wiel af. Hoeveel inspanning is nodig om te balanseer?', 'A wheelbarrow has a load of 300 N, 0.5 m from the wheel. Your hands are 1.5 m from the wheel. How much effort is needed to balance?'], ['100 N', '100 N'], [['300 N', '300 N'], ['900 N', '900 N'], ['450 N', '450 N']], ['F × 1,5 = 300 × 0,5, dus F = 100.', 'F × 1.5 = 300 × 0.5, so F = 100.']),
    q(5, ['Met ’n stelsel van twee toudele lig jy ’n las 3 m. Hoeveel tou moet jy trek?', 'With a system of two rope sections you lift a load 3 m. How much rope must you pull?'], ['6 m', '6 m'], [['3 m', '3 m'], ['1,5 m', '1.5 m'], ['9 m', '9 m']], ['Half die krag, maar dubbel die afstand.', 'Half the force, but twice the distance.']),
    q(5, ['’n Rat van 12 tande draai teen 60 omwentelinge per minuut en dryf ’n rat van 36 tande. Hoe vinnig draai die tweede?', 'A gear of 12 teeth turns at 60 revolutions per minute and drives a gear of 36 teeth. How fast does the second one turn?'], ['20 omwentelinge per minuut', '20 revolutions per minute'], [['180 omwentelinge per minuut', '180 revolutions per minute'], ['60 omwentelinge per minuut', '60 revolutions per minute'], ['5 omwentelinge per minuut', '5 revolutions per minute']], ['Drie keer soveel tande, drie keer stadiger.', 'Three times as many teeth, three times slower.']),
  ],
};

// ---------- Unit 11: energy forms and transfers ----------
const cart = (x: number, y: number, c: string) => `<rect x="${x - 16}" y="${y - 16}" width="32" height="14" rx="4" fill="${c}" ${S}/><circle cx="${x - 9}" cy="${y - 1}" r="5" fill="#555" ${S}/><circle cx="${x + 9}" cy="${y - 1}" r="5" fill="#555" ${S}/>`;
const coasterSvg =
  `<path d="M20 80 C90 80 110 245 200 245 C265 245 285 150 340 150 L385 150 L385 290 L20 290 Z" fill="#e8dcc3"/>` +
  `<path d="M20 80 C90 80 110 245 200 245 C265 245 285 150 340 150 L385 150" fill="none" stroke="#333" stroke-width="4"/>` +
  cart(42, 79, '#e53935') + cart(200, 244, '#fb8c00') + cart(340, 149, '#43a047');

const U11: Unit = {
  id: 'sci-energy',
  title: B('Energievorme en -oordragte', 'Energy forms and transfers'),
  blurb: B('Energie kan nie verlore gaan nie, net verander.', 'Energy cannot be lost, only changed.'),
  pic: 'high-voltage',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Natural Sciences and Technology', topic: 'Energy and Change: Energy and energy transfer' }, { grade: 4, term: 3, subject: 'Natural Sciences and Technology', topic: 'Energy and Change: Energy around us' }],
  pages: [
    pg(
      ['Wat is energie?', 'What is energy?'],
      [
        'Energie is die vermoë om werk te doen of iets te verander. Ons het energie nodig om te beweeg, te verhit, te verlig en te groei.\n\nEnergie meet ons in joule (J). Dit kom in vorme voor: bewegingsenergie (kineties), gestoorde energie (potensiaal), hitte, lig, klank, chemiese en elektriese energie.\n\nJy kan energie nie sien nie, maar jy sien wat dit doen.',
        'Energy is the ability to do work or to change something. We need energy to move, to heat, to light and to grow.\n\nWe measure energy in joules (J). It comes in forms: movement energy (kinetic), stored energy (potential), heat, light, sound, chemical and electrical energy.\n\nYou cannot see energy, but you can see what it does.',
      ],
      { pic: 'high-voltage' },
    ),
    pg(
      ['Kinetiese en potensiële energie', 'Kinetic and potential energy'],
      [
        'Kinetiese energie is die energie van beweging. Hoe vinniger en swaarder iets beweeg, hoe meer het dit.\n\nPotensiële energie is gestoorde energie. ’n Klip bo-op ’n rots het gravitasie-potensiaal; ’n opgerekte rekker het elastiese potensiaal. Hoe hoër iets is, hoe meer potensiële energie.\n\nOp ’n ratelbaan verander potensiële energie in kinetiese energie wanneer die kar afgaan, en weer terug as dit opgaan.',
        'Kinetic energy is the energy of movement. The faster and heavier something moves, the more it has.\n\nPotential energy is stored energy. A stone on top of a rock has gravitational potential; a stretched elastic band has elastic potential. The higher something is, the more potential energy it has.\n\nOn a roller coaster potential energy changes into kinetic energy as the cart goes down, and back again as it goes up.',
      ],
      {
        diagram: {
          svg: coasterSvg,
          parts: [
            part('top', 42, 62, ['Bo: potensiële energie', 'Top: potential energy'], ['Hoogste punt: meeste potensiële energie, laagste spoed.', 'Highest point: the most potential energy, the lowest speed.']),
            part('bottom', 200, 226, ['Onder: kinetiese energie', 'Bottom: kinetic energy'], ['Laagste punt: die meeste kinetiese energie en hoogste spoed.', 'Lowest point: the most kinetic energy and the highest speed.']),
            part('second', 340, 132, ['Tweede heuwel', 'Second hill'], ['Laer as die eerste: die kar het nie genoeg energie vir ’n hoër heuwel nie, want sommige is deur wrywing as hitte verlore.', 'Lower than the first: the cart cannot climb a higher hill, because some energy was lost as heat through friction.']),
            part('track', 120, 170, ['Spoor', 'Track'], ['Swaartekrag trek die kar af en verander potensiële in kinetiese energie.', 'Gravity pulls the cart down, changing potential into kinetic energy.']),
          ],
        },
      },
    ),
    pg(
      ['Nog vorme van energie', 'More forms of energy'],
      [
        'Hitte (termiese energie) is die energie van deeltjies wat beweeg. Lig en klank dra ook energie: lig kan ’n sonpaneel energie gee en harde klank kan ’n glas laat breek.\n\nChemiese energie is gestoor in kos, brandstof en batterye. Elektriese energie is energie van bewegende ladings in drade.\n\n’n Gloeilamp gebruik elektriese energie en gee lig en hitte.',
        'Heat (thermal energy) is the energy of moving particles. Light and sound also carry energy: light can give a solar panel energy and loud sound can break a glass.\n\nChemical energy is stored in food, fuel and batteries. Electrical energy is the energy of moving charges in wires.\n\nA light bulb uses electrical energy and gives off light and heat.',
      ],
      { pic: 'battery' },
    ),
    pg(
      ['Energie verander van vorm', 'Energy changes form'],
      [
        'Energie kan van een vorm na ’n ander verander. Dit heet energie-omskakeling. Soms gaan dit ook van een voorwerp na ’n ander (oordrag).\n\n’n Flitslig: chemiese energie in die battery → elektriese energie → lig en hitte.\n\n’n Kragstasie wat steenkool verbrand: chemiese energie → hitte → bewegingsenergie van die turbine → elektriese energie.\n\n’n Sonpaneel, soos op die Noord-Kaap se groot sonplase: lig → elektriese energie.',
        'Energy can change from one form to another. This is called an energy transformation. Sometimes it also moves from one object to another (transfer).\n\nA torch: chemical energy in the battery → electrical energy → light and heat.\n\nA power station that burns coal: chemical energy → heat → movement energy of the turbine → electrical energy.\n\nA solar panel, such as on the big solar farms of the Northern Cape: light → electrical energy.',
      ],
      { pic: 'sun' },
    ),
    pg(
      ['Energie gaan nie verlore nie', 'Energy is never lost'],
      [
        'Volgens die wet van behoud van energie word energie nooit geskep of vernietig nie. Dit verander net van vorm.\n\nTog is nie al die energie nuttig nie. ’n Gloeilamp verander 100 J elektriese energie in omtrent 10 J lig en 90 J hitte. Die hitte is vermors. Die doeltreffendheid is dan 10 %.\n\n’n LED-lamp verander baie meer in lig en is dus doeltreffender. Doeltreffendheid = nuttige energie ÷ totale energie.',
        'According to the law of conservation of energy, energy is never created or destroyed. It only changes form.\n\nHowever, not all the energy is useful. An old light bulb changes 100 J of electrical energy into about 10 J of light and 90 J of heat. The heat is wasted. The efficiency is then 10%.\n\nAn LED lamp changes much more into light and is therefore more efficient. Efficiency = useful energy ÷ total energy.',
      ],
      { pic: 'light-bulb', fun: ['Wanneer ’n bal ophou bons, het sy energie nie verdwyn nie: dit het in hitte en klank verander.', 'When a ball stops bouncing, its energy has not disappeared: it has changed into heat and sound.'] },
    ),
  ],
  asks: [
    q(1, ['Hoe heet die energie van beweging?', 'What is the energy of movement called?'], ['Kinetiese energie', 'Kinetic energy'], [['Potensiële energie', 'Potential energy'], ['Chemiese energie', 'Chemical energy'], ['Klankenergie', 'Sound energy']], ['Kineties kom van die Griekse woord vir beweeg.', 'Kinetic comes from the Greek word for moving.']),
    q(1, ['In watter eenheid meet ons energie?', 'In what unit do we measure energy?'], ['Joule', 'Joule'], [['Newton', 'Newton'], ['Watt per uur', 'Watts per hour'], ['Kilogram', 'Kilogram']], ['Die simbool is J.', 'The symbol is J.']),
    q(1, ['Watter een is ’n vorm van energie?', 'Which one is a form of energy?'], ['Lig', 'Light'], [['Skaduwee', 'Shadow'], ['Massa', 'Mass'], ['Spoed', 'Speed']], ['Lig, hitte, klank en ander is energievorme.', 'Light, heat, sound and others are forms of energy.']),
    q(1, ['Watter energie is in kos gestoor?', 'What energy is stored in food?'], ['Chemiese energie', 'Chemical energy'], [['Klankenergie', 'Sound energy'], ['Kinetiese energie', 'Kinetic energy'], ['Magnetiese energie', 'Magnetic energy']], ['Ons liggaam gebruik die chemiese energie in kos.', 'Our bodies use the chemical energy in food.']),
    q(2, ['’n Opgerekte rekker het watter soort energie?', 'What kind of energy does a stretched elastic band have?'], ['Potensiële (elastiese) energie', 'Potential (elastic) energy'], [['Kinetiese energie van beweging', 'Kinetic energy from movement'], ['Klankenergie wat in die rubber gestoor is', 'Sound energy stored in the rubber'], ['Geen energie nie, want dit beweeg nie', 'No energy, because it is not moving']], ['Dit het gestoorde energie.', 'It has stored energy.']),
    q(2, ['Wat gebeur in ’n flitslig?', 'What happens in a torch?'], ['Chemiese energie word lig en hitte', 'Chemical energy becomes light and heat'], [['Lig word chemiese energie en dan klank', 'Light becomes chemical energy, then sound'], ['Hitte word klank en dan elektriese energie', 'Heat becomes sound, then electrical energy'], ['Klank word lig en dan chemiese energie', 'Sound becomes light, then chemical energy']], ['Die battery gee elektriese energie.', 'The battery gives electrical energy.']),
    q(2, ['Wat is die wet van behoud van energie?', 'What is the law of conservation of energy?'], ['Energie word nie geskep of vernietig nie', 'Energy is not created or destroyed'], [['Energie verdwyn sodra dit opgebruik is', 'Energy disappears once it has been used up'], ['Energie word altyd meer soos die tyd verbygaan', 'Energy always increases as time goes by'], ['Net lewende dinge het energie om te gebruik', 'Only living things have energy to use']], ['Totale energie bly dieselfde.', 'Total energy stays the same.']),
    q(2, ['’n Klip lê bo-op ’n berg. Watter energie het dit?', 'A stone lies on top of a mountain. What energy does it have?'], ['Gravitasie-potensiële energie', 'Gravitational potential energy'], [['Kinetiese energie, want dit is swaar', 'Kinetic energy, because it is heavy'], ['Ligenergie, omdat dit in die son lê', 'Light energy, as it sits in the sun'], ['Elektriese energie, uit die grond', 'Electrical energy, from the ground']], ['Hoogte gee potensiële energie.', 'Height gives potential energy.']),
    q(2, ['Hoe bereik die Son se energie ons?', 'How does the Sun’s energy reach us?'], ['As lig en hitte', 'As light and heat'], [['As klank', 'As sound'], ['As elektrisiteit in drade', 'As electricity in wires'], ['As chemiese energie', 'As chemical energy']], ['Dit reis deur die ruimte as bestraling.', 'It travels through space as radiation.']),
    q(2, ['Wat gebruik ’n kragstasie vir elektriese energie?', 'What does a power station use to produce electrical energy?'], ['’n Bron wat ’n turbine laat draai', 'A source that turns a turbine'], [['Die stilte van ’n leë kamer', 'The silence of an empty room'], ['Klank van laagvlieënde vliegtuie', 'Sound from low-flying aircraft'], ['Skaduwees van die kragmaste en -lyne', 'Shadows cast by the power lines']], ['Die draaiende turbine dryf ’n kragopwekker.', 'The turning turbine drives a generator.']),
    q(3, ['’n Ratelbaan-karretjie is heel onder. Watter energie is die grootste?', 'A roller coaster is at the very bottom. Which energy is greatest?'], ['Kinetiese', 'Kinetic'], [['Potensiële', 'Potential'], ['Chemiese', 'Chemical'], ['Geen een nie', 'None']], ['Dit het die hoogste spoed.', 'It has its highest speed.']),
    q(3, ['’n Bal rol en stop uiteindelik. Waarheen het sy kinetiese energie gegaan?', 'A ball rolls and finally stops. Where has its kinetic energy gone?'], ['Dit het hitte (en klank) geword', 'It became heat (and some sound)'], [['Dit het in die lug verdwyn', 'It has vanished into thin air'], ['Dit het in ekstra massa verander', 'It has turned into extra mass'], ['Dit het ’n nuwe, kleiner bal geword', 'It has become a new, smaller ball']], ['Energie word omgeskakel, nie vernietig nie.', 'Energy is transformed, not destroyed.']),
    q(3, ['Wat is die omskakeling in ’n ketel?', 'What is the transformation in a kettle?'], ['Elektriese energie → hitte', 'Electrical energy → heat'], [['Hitte → elektriese energie', 'Heat → electrical energy'], ['Ligenergie → klankenergie', 'Light energy → sound energy'], ['Kinetiese energie → chemiese energie', 'Kinetic energy → chemical energy']], ['Die element word warm.', 'The element gets hot.']),
    q(3, ['Wat doen ’n sonpaneel?', 'What does a solar panel do?'], ['Dit skakel lig in elektrisiteit om', 'It turns light into electricity'], [['Dit maak lig van elektrisiteit', 'It makes light from electricity'], ['Dit stoor klank vir gebruik in die nag', 'It stores sound for use at night'], ['Dit maak steenkool uit sonlig', 'It makes coal from the sunlight']], ['Dit werk die teenoorgestelde as ’n gloeilamp.', 'It works the opposite way to a light bulb.']),
    q(3, ['’n Vragmotor ry eers 40 km/h en dan 80 km/h. Wat is waar van sy kinetiese energie?', 'A truck drives at 40 km/h and then at 80 km/h. What is true about its kinetic energy?'], ['Dit is groter by 80 km/h', 'It is greater at 80 km/h'], [['Dit is kleiner by 80 km/h', 'It is smaller at 80 km/h'], ['Dit bly dieselfde by albei snelhede', 'It stays the same at both speeds'], ['Dit is nul by 80 km/h', 'It is zero at 80 km/h']], ['Vinniger beweging = meer kinetiese energie.', 'Faster movement = more kinetic energy.']),
    q(3, ['Jy lig ’n boek na ’n hoër rak. Wat gebeur met sy potensiële energie?', 'You lift a book to a higher shelf. What happens to its potential energy?'], ['Dit neem toe', 'It increases'], [['Dit neem af', 'It decreases'], ['Dit bly dieselfde', 'It stays the same'], ['Dit word nul', 'It becomes zero']], ['Jou werk gee dit gestoorde energie.', 'Your work gives it stored energy.']),
    q(4, ['’n Lamp gebruik 100 J elektriese energie en gee 10 J lig. Hoeveel energie word as hitte vermors?', 'A bulb uses 100 J of electrical energy and gives 10 J of light. How much energy is wasted as heat?'], ['90 J', '90 J'], [['10 J', '10 J'], ['100 J', '100 J'], ['110 J', '110 J']], ['100 − 10 = 90.', '100 − 10 = 90.']),
    q(4, ['Wat is die regte volgorde by ’n steenkoolkragstasie?', 'What is the right order in a coal power station?'], ['Chemies → hitte → beweging → elektries', 'Chemical → heat → movement → electrical'], [['Elektries → hitte → chemies → beweging', 'Electrical → heat → chemical → movement'], ['Beweging → lig → chemies → klank', 'Movement → light → chemical → sound'], ['Hitte → klank → chemies → lig', 'Heat → sound → chemical → light']], ['Steenkool brand, stoom draai die turbine, en die kragopwekker maak elektrisiteit.', 'Coal burns, steam turns the turbine and the generator makes electricity.']),
    q(4, ['’n Bal word van 1 m gelos en bons net 0,7 m hoog. Hoekom nie 1 m nie?', 'A ball is dropped from 1 m and bounces only 0.7 m high. Why not 1 m?'], ['Party energie het hitte en klank geword', 'Some energy became heat and sound'], [['Energie is in die bons vernietig', 'Energy was destroyed in the bounce'], ['Swaartekrag het by die bons swakker geword', 'Gravity became weaker at the bounce'], ['Die bal het tydens die val gewig verloor', 'The ball lost weight during the fall']], ['Die totale energie bly dieselfde, maar nie almal bly kinetiese of potensiële nie.', 'Total energy stays the same, but not all of it stays kinetic or potential.']),
    q(4, ['Hoekom word ’n foon warm tydens laai?', 'Why does a phone get warm while charging?'], ['Party energie word as hitte vermors', 'Some energy is wasted as heat'], [['Die foon maak hitte uit niks', 'The phone makes heat out of nothing'], ['Hitte is die enigste energie wat ’n foon gebruik', 'Heat is the only energy a phone uses'], ['Elektrisiteit is van nature warm', 'Electricity is warm by nature']], ['Geen omskakeling is 100 % doeltreffend nie.', 'No transformation is 100% efficient.']),
    q(4, ['By die top van die eerste heuwel het ’n kar 1000 J potensiële energie. Hoeveel kinetiese energie het dit onder (sonder wrywing)?', 'At the top of the first hill a cart has 1000 J of potential energy. How much kinetic energy does it have at the bottom (no friction)?'], ['1000 J', '1000 J'], [['500 J', '500 J'], ['2000 J', '2000 J'], ['0 J', '0 J']], ['Energie bly behoue.', 'Energy is conserved.']),
    q(5, ['’n LED gee van 10 J elektries 8 J lig; ’n ou gloeilamp gee 1 J lig uit 10 J. Hoeveel hitte maak elk?', 'An LED turns 10 J of electrical energy into 8 J of light; an old bulb gives 1 J of light from 10 J. How much heat does each make?'], ['LED 2 J, ou lamp 9 J', 'LED 2 J, old bulb 9 J'], [['LED 8 J, ou lamp 1 J', 'LED 8 J, old bulb 1 J'], ['Albei 10 J', 'Both 10 J'], ['LED 0 J, ou lamp 9 J', 'LED 0 J, old bulb 9 J']], ['Hitte = totaal − lig.', 'Heat = total − light.']),
    q(5, ['’n Slinger swaai heen en weer. Wat is waar by sy hoogste punt?', 'A pendulum swings back and forth. What is true at its highest point?'], ['Kinetiese energie nul, potensiële die meeste', 'Kinetic energy zero, potential the most'], [['Hy het die meeste kinetiese energie en geen potensiële', 'It has the most kinetic energy and no potential'], ['Hy het vir ’n oomblik geen energie oor nie', 'It has no energy left for a moment'], ['Hy het net hitte-energie uit die lug', 'It has only heat energy from the air']], ['Onder is dit andersom.', 'At the bottom it is the other way round.']),
    q(5, ['’n Steenkoolkragstasie is 40 % doeltreffend. Die steenkool gee 1000 MJ chemiese energie. Hoeveel elektriese energie kom daaruit?', 'A coal power station is 40% efficient. The coal gives 1000 MJ of chemical energy. How much electrical energy comes out?'], ['400 MJ', '400 MJ'], [['600 MJ', '600 MJ'], ['40 MJ', '40 MJ'], ['1000 MJ', '1000 MJ']], ['40 % van 1000 = 400.', '40% of 1000 = 400.']),
  ],
};

// ---------- Unit 12: heat and temperature ----------
const heatSvg =
  `<path d="M115 110 L285 110 L275 215 Q274 225 262 225 L138 225 Q126 225 125 215 Z" fill="#f5f7fa" ${S}/>` +
  `<path d="M120 140 L280 140 L275 215 Q274 224 262 224 L138 224 Q126 224 125 215 Z" fill="#a9d6f5"/>` +
  `<rect x="60" y="120" width="56" height="16" rx="4" fill="#8d6e3c" ${S}/>` +
  `<line x1="300" y1="50" x2="240" y2="190" stroke="#b0bec5" stroke-width="9" stroke-linecap="round"/><line x1="300" y1="50" x2="240" y2="190" stroke="#333" stroke-width="2"/>` +
  `<path d="M150 150 C150 168 170 172 170 195 M250 150 C250 168 230 172 230 195" fill="none" stroke="#e53935" stroke-width="5"/><polygon points="170,208 163,192 177,192" fill="#e53935"/><polygon points="230,208 223,192 237,192" fill="#e53935"/><path d="M200 130 L200 195" stroke="#e53935" stroke-width="5"/><polygon points="200,122 193,138 207,138" fill="#e53935"/>` +
  `<path d="M200 238 Q178 262 200 282 Q222 262 200 238 Z" fill="#ff8a65" ${S}/>` +
  `<line x1="150" y1="250" x2="120" y2="240" stroke="#ef6c00" stroke-width="4"/><line x1="150" y1="266" x2="115" y2="270" stroke="#ef6c00" stroke-width="4"/><line x1="250" y1="250" x2="280" y2="240" stroke="#ef6c00" stroke-width="4"/><line x1="250" y1="266" x2="285" y2="270" stroke="#ef6c00" stroke-width="4"/>`;

const U12: Unit = {
  id: 'sci-heat',
  title: B('Hitte en temperatuur', 'Heat and temperature'),
  blurb: B('Hoekom word ’n metaallepel warm in die sop, maar ’n houtlepel nie?', 'Why does a metal spoon get hot in soup, but a wooden one not?'),
  pic: 'thermometer',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Natural Sciences and Technology', topic: 'Energy and Change: Energy around us (heat)' }, { grade: 5, term: 2, subject: 'Natural Sciences and Technology', topic: 'Matter and Materials: Uses of metals (conduct heat)' }],
  pages: [
    pg(
      ['Hitte en temperatuur', 'Heat and temperature'],
      [
        'Temperatuur sê hoe warm of koud iets is. Ons meet dit met ’n termometer in grade Celsius (°C). Water vries by 0 °C en kook by 100 °C.\n\nHitte is energie wat van iets warm na iets koud vloei. Hitte vloei altyd van warm na koud, nooit andersom nie, tot albei dieselfde temperatuur het.\n\nTemperatuur wys hoe vinnig die deeltjies beweeg; hitte hang ook af van hoeveel deeltjies daar is.',
        'Temperature tells how hot or cold something is. We measure it with a thermometer in degrees Celsius (°C). Water freezes at 0 °C and boils at 100 °C.\n\nHeat is energy that flows from something hot to something cold. Heat always flows from hot to cold, never the other way, until both have the same temperature.\n\nTemperature shows how fast the particles move; heat also depends on how many particles there are.',
      ],
      { pic: 'thermometer' },
    ),
    pg(
      ['Geleiding', 'Conduction'],
      [
        'Geleiding is hoe hitte deur ’n vastestof beweeg. Die warm deeltjies bewe vinnig en stamp teen hul bure, wat dan ook vinniger bewe, en so gaan die hitte aan.\n\nMetale is goeie geleiers van hitte. Daarom word ’n metaallepel in warm sop gou warm en gebruik ons metaalpotte. Hout en plastiek is swak geleiers.\n\nGeleiding gebeur ook, maar stadiger, in vloeistowwe en gasse. Dit het deeltjies nodig en kan nie deur leë ruimte gaan nie.',
        'Conduction is how heat moves through a solid. The hot particles vibrate fast and bump into their neighbours, which then vibrate faster too, and so the heat is passed on.\n\nMetals are good conductors of heat. That is why a metal spoon in hot soup soon gets hot and why we use metal pots. Wood and plastic are poor conductors.\n\nConduction also happens, but more slowly, in liquids and gases. It needs particles and cannot go through empty space.',
      ],
      { pic: 'spoon' },
    ),
    pg(
      ['Konveksie', 'Convection'],
      [
        'Konveksie is hoe hitte in vloeistowwe en gasse beweeg. Wanneer ’n deel verhit word, versprei die deeltjies, en die warm vloeistof of gas word ligter en styg. Koeler vloeistof sak om die plek te vul.\n\nSo vorm ’n konveksiestroom. Dit meng die water in ’n pot, dit laat warm lug bo ’n vuur opstyg, en dit veroorsaak seebriese: bo warm land styg die lug en koeler lug van die see waai in.',
        'Convection is how heat moves in liquids and gases. When a part is heated, the particles spread out and the hot liquid or gas becomes lighter and rises. Cooler liquid sinks to take its place.\n\nThis forms a convection current. It mixes the water in a pot, makes warm air rise above a fire, and causes sea breezes: the air rises over warm land and cooler air from the sea flows in.',
      ],
      {
        diagram: {
          svg: heatSvg,
          parts: [
            part('conduction', 270, 120, ['Geleiding', 'Conduction'], ['Hitte beweeg deur die metaallepel van deeltjie tot deeltjie.', 'Heat moves through the metal spoon from particle to particle.']),
            part('convection', 200, 160, ['Konveksiestroom', 'Convection current'], ['Warm water styg in die middel; koeler water sak aan die kante.', 'Warm water rises in the middle; cooler water sinks at the sides.']),
            part('radiation', 125, 246, ['Straling', 'Radiation'], ['Hitte straal in alle rigtings vanaf die vlam, ook deur leë ruimte.', 'Heat spreads out in all directions from the flame, even through empty space.']),
            part('flame', 200, 262, ['Vlam', 'Flame'], ['Die hittebron.', 'The heat source.']),
            part('handle', 88, 128, ['Houthandvatsel', 'Wooden handle'], ['Hout is ’n swak geleier (isolator), dus bly dit koel.', 'Wood is a poor conductor (an insulator), so it stays cool.']),
          ],
        },
      },
    ),
    pg(
      ['Straling', 'Radiation'],
      [
        'Straling is hitte wat as onsigbare strale (infrarooi) beweeg. Dit het geen deeltjies nodig nie en gaan dus deur leë ruimte. Dis hoe die Son se hitte die 150 miljoen km na ons toe kom.\n\nJy voel dit wanneer jy langs ’n vuur staan. Donker, growwe oppervlakke absorbeer meer straling en word warmer as ligte, blink oppervlakke wat dit weerkaats.\n\nDaarom dra ons wit klere in die Karoo-son, en ’n swart motor word warmer as ’n wit een.',
        'Radiation is heat that travels as invisible rays (infrared). It needs no particles and so passes through empty space. This is how the Sun’s heat reaches us across 150 million km.\n\nYou feel it when you stand beside a fire. Dark, rough surfaces absorb more radiation and get hotter than light, shiny surfaces that reflect it.\n\nThat is why we wear white clothes in the Karoo sun, and a black car gets hotter than a white one.',
      ],
      { pic: 'sun' },
    ),
    pg(
      ['Isolators', 'Insulators'],
      [
        '’n Isolator is ’n stof wat hitte swak gelei. Hout, plastiek, wol, polistireen en veral vasgekeerde lug is goeie isolators.\n\n’n Wolbaadjie hou jou warm, nie omdat wol hitte maak nie, maar omdat die vasgekeerde lug jou liggaamshitte nie laat ontsnap nie. ’n Geyserkombers hou water warm, en ’n warmhouflessie het ’n vakuum tussen twee wande wat geleiding en konveksie keer, met ’n blink laag wat straling weerkaats.\n\n’n Kookkis met hooi hou kos soos in ’n stadige oond warm.',
        'An insulator is a substance that conducts heat poorly. Wood, plastic, wool, polystyrene and especially trapped air are good insulators.\n\nA woollen jersey keeps you warm, not because wool makes heat, but because the trapped air stops your body heat from escaping. A geyser blanket keeps water hot, and a thermos flask has a vacuum between two walls that stops conduction and convection, with a shiny layer that reflects radiation.\n\nA hay box (kookkis) keeps food hot, like a slow oven.',
      ],
      { pic: 'coat', fun: ['’n Teëlvloer voel kouer as ’n mat al is albei dieselfde temperatuur: die teël gelei hitte vinniger uit jou voet.', 'A tiled floor feels colder than a mat even if both are at the same temperature: the tile conducts heat out of your foot faster.'] },
    ),
  ],
  asks: [
    q(1, ['Waarmee meet ons temperatuur?', 'What do we use to measure temperature?'], ['’n Termometer', 'A thermometer'], [['’n Veerskaal', 'A spring balance'], ['’n Houtliniaal', 'A wooden ruler'], ['’n Muurhorlosie', 'A wall clock']], ['Die eenheid is °C.', 'The unit is °C.']),
    q(1, ['Hitte vloei van …', 'Heat flows from …'], ['warm na koud', 'hot to cold'], [['koud na warm', 'cold to hot'], ['bo na onder', 'top to bottom'], ['links na regs', 'left to right']], ['Totdat albei dieselfde temperatuur het.', 'Until both have the same temperature.']),
    q(1, ['By watter temperatuur kook water?', 'At what temperature does water boil?'], ['100 °C', '100 °C'], [['0 °C', '0 °C'], ['50 °C', '50 °C'], ['200 °C', '200 °C']], ['Water kook by 100 °C op seevlak.', 'Water boils at 100 °C at sea level.']),
    q(1, ['Watter een is ’n goeie isolator?', 'Which one is a good insulator?'], ['Wol', 'Wool'], [['Koper', 'Copper'], ['Yster', 'Iron'], ['Aluminium', 'Aluminium']], ['Wol hou lug vas.', 'Wool traps air.']),
    q(2, ['Watter stof gelei hitte die beste?', 'Which substance conducts heat best?'], ['’n Metaal', 'A metal'], [['Droë hout', 'Dry wood'], ['Harde plastiek', 'Hard plastic'], ['Dik wol', 'Thick wool']], ['Metale is goeie geleiers.', 'Metals are good conductors.']),
    q(2, ['In watter stowwe vind konveksie plaas?', 'In which substances does convection take place?'], ['Vloeistowwe en gasse', 'Liquids and gases'], [['Slegs in vaste voorwerpe', 'Only in solid objects'], ['Slegs in warm metale', 'Only in hot metals'], ['Slegs in leë ruimte', 'Only in empty space']], ['Dit het deeltjies nodig wat kan vloei.', 'It needs particles that can flow.']),
    q(2, ['Hoe bereik die Son se hitte die Aarde?', 'How does the Sun’s heat reach the Earth?'], ['Deur straling', 'By radiation'], [['Deur geleiding', 'By conduction'], ['Deur konveksie', 'By convection'], ['Deur wind', 'By wind']], ['Daar is vakuum tussen, sonder deeltjies.', 'In between there is a vacuum, without particles.']),
    q(2, ['Hoekom het potte plastiek- of houthandvatsels?', 'Why do pots have plastic or wooden handles?'], ['Dit is isolators en bly koel', 'They are insulators and stay cool'], [['Hulle is goedkoper as metaalhandvatsels', 'They are cheaper than metal handles'], ['Hulle maak hitte om die kos warm te hou', 'They make heat to keep the food warm'], ['Hulle is swaarder en bly dus vas', 'They are heavier and so stay put']], ['Swak geleiers laat nie veel hitte deur nie.', 'Poor conductors do not let much heat through.']),
    q(2, ['Wat is die eenheid van temperatuur wat ons gebruik?', 'What unit of temperature do we use?'], ['Grade Celsius (°C)', 'Degrees Celsius (°C)'], [['Joule per sekonde (J/s)', 'Joules per second (J/s)'], ['Newton per meter (N/m)', 'Newtons per metre (N/m)'], ['Meter per sekonde (m/s)', 'Metres per second (m/s)']], ['°C is die simbool.', '°C is the symbol.']),
    q(2, ['Hoekom styg warm lug?', 'Why does warm air rise?'], ['Dit brei uit en word ligter', 'It spreads out and becomes lighter'], [['Warm lug is swaarder as koue lug', 'Warm air is heavier than cold air'], ['Hitte trek na bo soos ’n magneet', 'Heat pulls upwards like a magnet'], ['Die Son trek dit met sy swaartekrag op', 'The Sun pulls it up with its gravity']], ['Ligter warm lug styg bo-oor koeler lug.', 'Lighter warm air rises above cooler air.']),
    q(3, ['Wat gebeur wanneer ’n metaallepel in warm sop gelos word?', 'What happens when a metal spoon is left in hot soup?'], ['Hitte gelei langs dit na die handvatsel', 'Heat conducts along it to the handle'], [['Die lepel maak self hitte terwyl dit lê', 'The spoon makes its own heat as it sits'], ['Koue vloei van die handvatsel af na die sop', 'Cold flows from the handle to the soup'], ['Die lepel bly koud omdat dit metaal is', 'The spoon stays cold because it is metal']], ['Deeltjies gee die vibrasie aan mekaar oor.', 'Particles pass the vibration on to each other.']),
    q(3, ['Waar behoort ’n kamerverwarmer te staan?', 'Where should a room heater stand?'], ['Laag, sodat warm lug kan sirkuleer', 'Low, so warm air can circulate'], [['Teen die plafon, uit die pad', 'Against the ceiling, out of the way'], ['In ’n kas, om die hitte in te hou', 'In a cupboard, to keep the heat in'], ['Dit maak nie saak waar dit staan nie', 'It does not matter where it stands']], ['Konveksie verwarm die vertrek van onder af.', 'Convection warms the room from the bottom.']),
    q(3, ['Hoekom dra mense wit klere in die warm son?', 'Why do people wear white clothes in the hot sun?'], ['Wit weerkaats meer straling', 'White reflects more radiation'], [['Wit maak koue lug om jou', 'White makes cold air around you'], ['Wit is ligter in gewig', 'White is lighter in weight'], ['Wit absorbeer die meeste hitte', 'White absorbs the most heat']], ['Donker absorbeer meer.', 'Dark absorbs more.']),
    q(3, ['Hoekom hou ’n wolbaadjie jou warm?', 'Why does a woollen jersey keep you warm?'], ['Vasgekeerde lug vertraag hitteverlies', 'Trapped air slows heat loss'], [['Wol maak hitte vir jou liggaam', 'Wool makes heat for your body'], ['Wol suig koue uit die lug op', 'Wool soaks up cold from the air'], ['Wol is van nature warm om aan te raak', 'Wool is naturally hot to the touch']], ['Lug is ’n swak geleier.', 'Air is a poor conductor.']),
    q(3, ['Watter oordrag kan nie deur leë ruimte gaan nie?', 'Which transfer cannot go through empty space?'], ['Geleiding en konveksie', 'Conduction and convection'], [['Straling van die Son', 'Radiation from the Sun'], ['Al drie die oordragte', 'All three of the transfers'], ['Net straling en konveksie', 'Only radiation and convection']], ['Hulle het deeltjies nodig.', 'They need particles.']),
    q(3, ['Hoekom kry ’n geyser ’n kombers?', 'Why does a geyser get a blanket?'], ['Dit isoleer teen hitteverlies', 'It insulates against heat loss'], [['Dit verhit die water met sy eie warmte', 'It heats the water with its own warmth'], ['Dit maak die geyser ligter vir die dak', 'It makes the geyser lighter for the roof'], ['Dit keer dat water oorkook', 'It stops the water boiling over']], ['Minder hitte ontsnap.', 'Less heat escapes.']),
    q(4, ['’n Ysblokkie in ’n wolbaadjie gevou en ’n ander kaal. Watter smelt stadiger?', 'One ice cube is wrapped in a woollen jersey and another is bare. Which melts more slowly?'], ['Die toegedekte een, want wol vertraag hitte', 'The wrapped one, as wool slows the heat'], [['Die kaal een, want wol is ’n warm bedekking', 'The bare one, because wool is a warm cover'], ['Albei ewe vinnig, want wol verander niks', 'Both equally fast, because wool does nothing'], ['Die toegedekte een smelt vinniger omdat dit bedek is', 'The wrapped one melts faster, as it is covered']], ['Isolators werk ook teen hitte wat inkom.', 'Insulators work against incoming heat too.']),
    q(4, ['Hoekom voel jy ’n vuur se hitte wanneer jy langs dit staan?', 'Why do you feel a fire’s heat when standing beside it?'], ['Straling vanaf die vuur', 'Radiation from the fire'], [['Net konveksie', 'Only convection'], ['Net geleiding deur die lug', 'Only conduction through the air'], ['Koue wat wegvloei', 'Cold flowing away']], ['Warm lug styg, dus die sy-hitte is straling.', 'Warm air rises, so the sideways heat is radiation.']),
    q(4, ['Op Durban se strand waai ’n briesie van die see na die land op ’n warm dag. Hoekom?', 'On a Durban beach a breeze blows from the sea to the land on a hot day. Why?'], ['Warm landlug styg en koeler seelug vloei in', 'Warm land air rises and cooler sea air flows in'], [['Die see maak self wind op warm dae', 'The sea makes wind by itself on hot days'], ['Koue lug bo die land styg en seelug sak', 'Cold air over the land rises and sea air sinks'], ['Die land trek die see soos ’n magneet na hom toe', 'The land pulls the sea towards it like a magnet']], ['Dit is ’n konveksiestroom.', 'It is a convection current.']),
    q(4, ['Hoekom bly kos warm in ’n kookkis met hooi?', 'Why does food stay hot in a hay box?'], ['Hooi isoleer en keer hitteverlies', 'Hay insulates and stops heat loss'], [['Hooi maak hitte terwyl die kos kook', 'Hay makes heat as the food cooks'], ['Hooi suig die koue uit die lug op', 'Hay absorbs the cold out of the air'], ['Die kis is soos ’n klein son binne-in', 'The box is like a small sun inside']], ['Vasgekeerde lug tussen hooi isoleer.', 'Trapped air in the hay insulates.']),
    q(4, ['Op ’n warm Hoëveld-dag staan ’n swart en ’n wit kar in die son. Wat gebeur?', 'On a hot Highveld day a black and a white car stand in the sun. What happens?'], ['Die swart kar word warmer: dit absorbeer meer', 'The black car gets hotter, as it absorbs more'], [['Die wit kar word warmer, want dit weerkaats meer', 'The white car gets hotter, because it reflects more'], ['Albei word ewe warm, want die son is dieselfde', 'Both get equally hot, because the sun is the same'], ['Die swart kar weerkaats meer en bly koeler', 'The black car reflects more and stays cooler']], ['Donker kleure absorbeer meer straling.', 'Dark colours absorb more radiation.']),
    q(5, ['Tee van 60 °C in ’n koppie en bad-water van 40 °C. Watter het die hoogste temperatuur en watter bevat meer hitte?', 'Tea at 60 °C in a cup and bath water at 40 °C. Which has the higher temperature and which holds more heat?'], ['Tee: hoër temperatuur; bad: meer hitte', 'Tea: higher temperature; bath: more heat'], [['Tee vir beide temperatuur en hitte', 'Tea for both temperature and heat'], ['Bad vir beide temperatuur en hitte', 'Bath for both temperature and heat'], ['Tee: meer hitte; bad: hoër temperatuur', 'Tea: more heat; bath: higher temperature']], ['Hitte hang van hoeveelheid af, temperatuur nie.', 'Heat depends on quantity, temperature does not.']),
    q(5, ['’n Warmhouflessie het ’n vakuum tussen twee wande. Wat keer die vakuum?', 'A thermos flask has a vacuum between two walls. What does the vacuum stop?'], ['Geleiding en konveksie', 'Conduction and convection'], [['Straling, die hittestrale', 'Radiation, the heat rays'], ['Net konveksie in die vloeistof', 'Only convection in the liquid'], ['Niks, hitte gaan reguit deur', 'Nothing, heat passes straight through']], ['Die blink laag weerkaats straling.', 'The shiny layer reflects radiation.']),
    q(5, ['’n Teëlvloer en ’n mat is albei 18 °C, maar die teël voel kouer. Hoekom?', 'A tile floor and a mat are both at 18 °C, but the tile feels colder. Why?'], ['Teël gelei hitte vinniger uit jou voet', 'Tile draws heat from your foot faster'], [['Die teël is werklik kouer as die mat', 'The tile really is colder than the mat'], ['Die mat maak hitte om jou voet te warm', 'The mat makes heat to warm your foot'], ['Jou voet voel nie hitte goed op teël nie', 'Your foot does not sense heat well on tile']], ['Jy voel die tempo van hitteverlies, nie die werklike temperatuur nie.', 'You feel the rate of heat loss, not the actual temperature.']),
  ],
};

// ---------- Unit 13: light ----------
const reflSvg =
  `<rect x="50" y="220" width="300" height="22" fill="#cfd8dc" ${S}/><line x1="50" y1="222" x2="350" y2="222" stroke="#90caf9" stroke-width="4"/>` +
  [70, 100, 130, 160, 190, 220, 250, 280, 310, 340].map((x) => `<line x1="${x}" y1="242" x2="${x - 12}" y2="258" stroke="#333" stroke-width="2"/>`).join('') +
  `<line x1="200" y1="220" x2="200" y2="50" stroke="#333" stroke-width="2.5" stroke-dasharray="8 6"/>` +
  arrow(90, 70, 198, 218, '#fbc02d') + arrow(200, 220, 308, 72, '#fbc02d') +
  `<path d="M200 170 A50 50 0 0 0 165 185" fill="none" stroke="#e53935" stroke-width="3"/><path d="M200 170 A50 50 0 0 1 235 185" fill="none" stroke="#e53935" stroke-width="3"/>`;
const prismSvg = (() => {
  const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];
  let s = `<polygon points="150,225 250,225 200,95" fill="#e3f2fd" fill-opacity="0.9" ${S} stroke-linejoin="round"/>`;
  cols.forEach((c, i) => { s += `<line x1="225" y1="160" x2="385" y2="${110 + i * 21}" stroke="${c}" stroke-width="7"/>`; });
  s += `<line x1="20" y1="185" x2="175" y2="150" stroke="#f5c518" stroke-width="9"/><line x1="20" y1="185" x2="175" y2="150" stroke="#fff9c4" stroke-width="5"/>`;
  s += `<polygon points="150,225 250,225 200,95" fill="none" ${S} stroke-linejoin="round"/>`;
  return s;
})();

const U13: Unit = {
  id: 'sci-light',
  title: B('Lig', 'Light'),
  blurb: B('Hoekom het ’n reënboog kleure?', 'Why does a rainbow have colours?'),
  pic: 'rainbow',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Natural Sciences and Technology', topic: 'Energy and Change: Energy around us (light)' }],
  pages: [
    pg(
      ['Bronne van lig', 'Sources of light'],
      [
        'Dinge wat self lig maak, is ligbronne: die Son, ’n vlam, ’n flitslig, sterre. Die Maan maak nie self lig nie: ons sien dit omdat dit sonlig weerkaats.\n\nLig beweeg in reguit lyne, en baie vinnig: 300 000 km/s. Sonlig neem omtrent 8 minute om ons te bereik. Lig is baie vinniger as klank; daarom sien ons weerlig voor ons die donderslag hoor.\n\nOns sien dinge wanneer lig daarvan af in ons oë kom.',
        'Things that make their own light are light sources: the Sun, a flame, a torch, stars. The Moon does not make its own light: we see it because it reflects sunlight.\n\nLight travels in straight lines, and very fast: 300 000 km/s. Sunlight takes about 8 minutes to reach us. Light is much faster than sound; that is why we see lightning before we hear thunder.\n\nWe see things when light from them enters our eyes.',
      ],
      { pic: 'sun' },
    ),
    pg(
      ['Skaduwees', 'Shadows'],
      [
        'Omdat lig in reguit lyne beweeg, vorm ’n voorwerp wat die lig keer ’n skaduwee. Ondeursigtige voorwerpe (’n muur) laat geen lig deur nie; deurskynende (wasglas) laat ’n bietjie deur; deursigtige (helder glas) laat byna alles deur.\n\n’n Skaduwee is groter as die voorwerp nader aan die ligbron is. In die oggend en laatmiddag is die Son laag en die skaduwees lank; om twaalfuur is dit hoog en die skaduwees kort.',
        'Because light travels in straight lines, an object that blocks the light makes a shadow. Opaque objects (a wall) let no light through; translucent ones (frosted glass) let some through; transparent ones (clear glass) let almost all through.\n\nA shadow is bigger when the object is closer to the light source. In the morning and late afternoon the Sun is low and shadows are long; at midday it is high and shadows are short.',
      ],
      { pic: 'sun-behind-cloud' },
    ),
    pg(
      ['Weerkaatsing', 'Reflection'],
      [
        'Wanneer lig ’n oppervlak tref, kan dit teruggekaats word: weerkaatsing. By ’n gladde spieël volg dit ’n reël: die hoek van inval is gelyk aan die hoek van weerkaatsing. Hoeke word gemeet vanaf die normaal, ’n denkbeeldige lyn reghoekig op die oppervlak.\n\n’n Ruwe oppervlak, soos ’n muur, kaats lig in alle rigtings. Dis hoekom jy dit van enige hoek af sien, maar ’n beeld in ’n spieël net uit sekere hoeke.',
        'When light hits a surface it can bounce back: reflection. At a smooth mirror it follows a rule: the angle of incidence equals the angle of reflection. Angles are measured from the normal, an imaginary line at right angles to the surface.\n\nA rough surface, such as a wall, reflects light in all directions. That is why you can see it from any angle, but see an image in a mirror only from certain angles.',
      ],
      {
        diagram: {
          svg: reflSvg,
          parts: [
            part('incident', 145, 145, ['Invallende straal', 'Incident ray'], ['Die lig wat na die spieël toe beweeg.', 'The light travelling towards the mirror.']),
            part('reflected', 255, 145, ['Weerkaatste straal', 'Reflected ray'], ['Die lig wat van die spieël af wegkaats, onder dieselfde hoek.', 'The light bouncing away from the mirror at the same angle.']),
            part('normal', 200, 85, ['Normaal', 'Normal'], ['Stippellyn reghoekig op die spieël; hoeke word hiervandaan gemeet.', 'A dotted line at right angles to the mirror; angles are measured from it.']),
            part('mirror', 290, 232, ['Spieël', 'Mirror'], ['’n Gladde, blink oppervlak wat lig reëlmatig weerkaats.', 'A smooth, shiny surface that reflects light regularly.']),
          ],
        },
      },
    ),
    pg(
      ['Breking', 'Refraction'],
      [
        'Wanneer lig van een deursigtige stof na ’n ander gaan, byvoorbeeld van lug na water, verander dit van spoed en buig. Dit is breking (refraksie).\n\nDaarom lyk ’n strooitjie in ’n glas water gebuig, en ’n voorwerp onder water lyk nader aan die oppervlak as wat dit is. Lense in brille, kameras en teleskope gebruik breking om lig te fokus; die SALT-teleskoop by Sutherland gebruik egter spieëls.\n\nLig buig na die normaal toe wanneer dit van lug in water gaan.',
        'When light passes from one transparent substance to another, for example from air into water, it changes speed and bends. This is refraction.\n\nThat is why a straw in a glass of water looks bent, and an object under water looks closer to the surface than it is. Lenses in spectacles, cameras and telescopes use refraction to focus light; the SALT telescope at Sutherland, however, uses mirrors.\n\nLight bends towards the normal when it goes from air into water.',
      ],
      { pic: 'cup-with-straw' },
    ),
    pg(
      ['Spektrum en kleur', 'Spectrum and colour'],
      [
        'Wit lig is ’n mengsel van kleure. ’n Glasprisma buig elke kleur ’n bietjie anders en skei dit in ’n spektrum: rooi, oranje, geel, groen, blou, indigo en violet. Rooi buig die minste, violet die meeste.\n\n’n Reënboog ontstaan wanneer reëndruppels sonlig so breek en weerkaats.\n\n’n Voorwerp het kleur omdat dit sekere kleure weerkaats en die res absorbeer. ’n Rooi appel weerkaats rooi lig; ’n wit voorwerp weerkaats al die kleure; ’n swart een absorbeer byna alles.',
        'White light is a mixture of colours. A glass prism bends each colour a little differently and splits it into a spectrum: red, orange, yellow, green, blue, indigo and violet. Red bends the least, violet the most.\n\nA rainbow forms when raindrops refract and reflect sunlight in this way.\n\nAn object has colour because it reflects certain colours and absorbs the rest. A red apple reflects red light; a white object reflects all the colours; a black one absorbs almost everything.',
      ],
      {
        diagram: {
          svg: prismSvg,
          parts: [
            part('white', 100, 168, ['Wit lig', 'White light'], ['Wit lig is ’n mengsel van al die kleure.', 'White light is a mixture of all the colours.']),
            part('prism', 200, 190, ['Prisma', 'Prism'], ['Die glas buig elke kleur onder ’n effens ander hoek.', 'The glass bends each colour at a slightly different angle.']),
            part('red', 330, 126, ['Rooi', 'Red'], ['Rooi buig die minste.', 'Red bends the least.']),
            part('violet', 330, 195, ['Violet', 'Violet'], ['Violet buig die meeste.', 'Violet bends the most.']),
          ],
        },
      },
    ),
  ],
  asks: [
    q(1, ['Watter een maak sy eie lig?', 'Which one makes its own light?'], ['Die Son', 'The Sun'], [['Die Maan', 'The Moon'], ['’n Spieël', 'A mirror'], ['’n Boek', 'A book']], ['Die Maan weerkaats sonlig.', 'The Moon reflects sunlight.']),
    q(1, ['Hoe beweeg lig?', 'How does light travel?'], ['In reguit lyne', 'In straight lines'], [['In sagte krommes', 'In gentle curves'], ['In klein sirkels', 'In small circles'], ['Net om hoeke', 'Only around corners']], ['Daarom is skaduwees skerp.', 'That is why shadows are sharp.']),
    q(1, ['Wat vorm ’n skaduwee?', 'What forms a shadow?'], ['’n Voorwerp wat lig keer', 'An object that blocks light'], [['’n Voorwerp wat lig maak', 'An object that makes light'], ['’n Spieël voor die lamp', 'A mirror held up to the lamp'], ['Klankgolwe van die voorwerp', 'Sound waves from the object']], ['Die lig kan nie deur ’n ondeursigtige voorwerp nie.', 'Light cannot pass through an opaque object.']),
    q(1, ['Wat doen ’n spieël met lig?', 'What does a mirror do to light?'], ['Dit weerkaats dit', 'It reflects it'], [['Dit absorbeer dit alles', 'It absorbs it all'], ['Dit maak dit stadiger as klank', 'It makes it slower than sound'], ['Dit maak dit swart', 'It makes it black']], ['Gladde, blink oppervlakke weerkaats goed.', 'Smooth, shiny surfaces reflect well.']),
    q(2, ['Watter een is NIE ’n ligbron NIE?', 'Which one is NOT a light source?'], ['Die Maan', 'The Moon'], [['Die Son', 'The Sun'], ['’n Brandende kers', 'A burning candle'], ['’n Aangeskakelde flitslig', 'A torch that is switched on']], ['Die Maan weerkaats net sonlig.', 'The Moon only reflects sunlight.']),
    q(2, ['Watter materiaal is deursigtig?', 'Which material is transparent?'], ['Helder glas', 'Clear glass'], [['Dik hout', 'Thick wood'], ['Dik karton', 'Thick cardboard'], ['Rooi baksteen', 'Red brick']], ['Dit laat byna alle lig deur.', 'It lets almost all light through.']),
    q(2, ['Lig tref ’n spieël teen 30° tot die normaal. Teen watter hoek kaats dit weg?', 'Light hits a mirror at 30° to the normal. At what angle does it reflect?'], ['30°', '30°'], [['60°', '60°'], ['15°', '15°'], ['90°', '90°']], ['Hoek van inval = hoek van weerkaatsing.', 'Angle of incidence = angle of reflection.']),
    q(2, ['Hoe heet die band kleure wat ’n prisma uit wit lig maak?', 'What is the band of colours a prism makes from white light called?'], ['Spektrum', 'Spectrum'], [['Skaduwee', 'Shadow'], ['Weerkaatsing', 'Reflection'], ['Breking', 'Refraction']], ['Rooi tot violet.', 'Red to violet.']),
    q(2, ['Hoekom lyk ’n rooi appel rooi?', 'Why does a red apple look red?'], ['Dit weerkaats rooi lig en absorbeer die res', 'It reflects red light and absorbs the rest'], [['Dit maak rooi lig in sy skil', 'It makes red light inside the skin'], ['Dit absorbeer rooi lig en weerkaats die res', 'It absorbs red light and reflects the rest'], ['Dit weerkaats alle kleure ewe veel', 'It reflects all the colours equally']], ['Die kleur wat ons sien, is die kleur wat teruggekaats word.', 'The colour we see is the colour that is reflected.']),
    q(2, ['Wat is breking (refraksie)?', 'What is refraction?'], ['Die buig van lig tussen twee stowwe', 'The bending of light between two substances'], [['Die weerkaatsing van lig van ’n gladde oppervlak af', 'The reflection of light off a smooth surface'], ['Die absorbering van lig deur ’n donker oppervlak', 'The absorbing of light by a dark surface'], ['Die maak van ’n skaduwee agter ’n voorwerp', 'The making of a shadow behind an object']], ['Lig verander van spoed en buig.', 'Light changes speed and bends.']),
    q(3, ['Hoekom is skaduwees in die oggend lank?', 'Why are shadows long in the morning?'], ['Die Son is laag in die lug', 'The Sun is low in the sky'], [['Die Son is verder weg', 'The Sun is further away'], ['Lig is stadiger in die oggend', 'Light is slower in the morning'], ['Die Aarde is groter', 'The Earth is bigger']], ['Lae lig gee lang skaduwees.', 'Low light gives long shadows.']),
    q(3, ['Hoekom skyn die Maan?', 'Why does the Moon shine?'], ['Dit weerkaats sonlig', 'It reflects sunlight'], [['Dit maak sy eie lig', 'It makes its own light'], ['Dit absorbeer die Aarde se lig', 'It absorbs the Earth’s light'], ['Dit brand', 'It is burning']], ['Die Maan is nie ’n ligbron nie.', 'The Moon is not a light source.']),
    q(3, ['Hoekom lyk ’n strooitjie in water gebuig?', 'Why does a straw in water look bent?'], ['Lig buig tussen water en lug', 'Light bends between water and air'], [['Water maak die strooitjie sag en buigsaam', 'Water makes the straw soft and bendy'], ['Die strooitjie breek werklik onder die water', 'The straw really breaks under the water'], ['Weerkaatsing laat dit dubbel lyk', 'Reflection makes it look double']], ['Dis breking.', 'It is refraction.']),
    q(3, ['Hoe vorm ’n reënboog?', 'How does a rainbow form?'], ['Reëndruppels skei sonlig in kleure', 'Raindrops split sunlight into colours'], [['Wolke kry kleur van die grond onder hulle', 'Clouds are coloured by the ground below'], ['Die lug maak kleur uit niks', 'The sky makes colour out of nothing'], ['Die Son verf regte kleure in die lug', 'The Sun paints real colours in the sky']], ['Elke kleur buig ’n bietjie anders.', 'Each colour bends a little differently.']),
    q(3, ['Watter kleur buig die meeste deur ’n prisma?', 'Which colour bends the most in a prism?'], ['Violet', 'Violet'], [['Diep rooi', 'Deep red'], ['Helder geel', 'Bright yellow'], ['Grasgroen', 'Grass green']], ['Rooi buig die minste, violet die meeste.', 'Red bends the least, violet the most.']),
    q(3, ['Hoekom sien ons weerlig voor ons die donderslag hoor?', 'Why do we see lightning before we hear thunder?'], ['Lig beweeg baie vinniger as klank', 'Light travels much faster than sound'], [['Klank is stadiger want dit is swaarder', 'Sound is slower because it is heavier'], ['Weerlig gebeur eers', 'Lightning happens first'], ['Donderslae gebeur later in die lug', 'Thunder happens later in the sky']], ['Beide gebeur gelyktydig, maar lig kom eerste aan.', 'Both happen together, but light arrives first.']),
    q(4, ['’n Straal tref ’n spieël teen 20° tot die normaal. Wat is die hoek tussen die invallende en weerkaatste straal?', 'A ray hits a mirror at 20° to the normal. What is the angle between the incident and the reflected ray?'], ['40°', '40°'], [['20°', '20°'], ['70°', '70°'], ['160°', '160°']], ['20° + 20° = 40°.', '20° + 20° = 40°.']),
    q(4, ['Hoe maak jy jou handskaduwee op ’n muur groter?', 'How do you make your hand’s shadow on a wall bigger?'], ['Hou jou hand nader aan die lamp', 'Hold your hand closer to the lamp'], [['Hou jou hand nader aan die muur', 'Hold your hand closer to the wall'], ['Maak die lamp dowwer in die kamer', 'Make the lamp dimmer in the room'], ['Maak jou hand koud deur dit nat te maak', 'Make your hand cold by wetting it']], ['Nader aan die bron vang die hand meer strale.', 'Closer to the source the hand catches more rays.']),
    q(4, ['’n Groen blaar word met suiwer rooi lig verlig. Hoe lyk dit?', 'A green leaf is lit with pure red light. How does it look?'], ['Byna swart: dit absorbeer rooi', 'Almost black: it absorbs red'], [['Groen, want die blaar is groen', 'Green, because the leaf is green'], ['Rooi, want die lig self is rooi', 'Red, because the light is red'], ['Wit, want die lig is helder', 'White, because the light is bright']], ['Dit weerkaats net groen; daar is geen groen lig nie.', 'It reflects only green; there is no green light.']),
    q(4, ['’n Wit hemp word met suiwer blou lig verlig. Hoe lyk dit?', 'A white shirt is lit with pure blue light. How does it look?'], ['Blou', 'Blue'], [['Wit', 'White'], ['Swart', 'Black'], ['Geel', 'Yellow']], ['Wit weerkaats alle lig wat daar is, en dit is net blou.', 'White reflects all the light that arrives, and that is only blue.']),
    q(4, ['Hoekom sien jy ’n ruwe muur van enige hoek, maar ’n beeld in ’n spieël net van sekere hoeke?', 'Why can you see a rough wall from any angle, but see an image in a mirror only from certain angles?'], ['Ruwe mure strooi lig; spieëls nie', 'Rough walls scatter light; mirrors do not'], [['’n Muur maak sy eie lig, ’n spieël nie', 'A wall makes its own light, a mirror does not'], ['Spieëls absorbeer lig en weerkaats dit nie', 'Mirrors absorb light and do not reflect it'], ['Lig kan net ooit van ’n spieël af kom', 'Light can only ever come from a mirror']], ['Gladde oppervlakke gee gereelde weerkaatsing.', 'Smooth surfaces give regular reflection.']),
    q(5, ['’n Visser kyk na ’n vis in helder water. Waar is die vis werklik?', 'A fisher looks at a fish in clear water. Where is the fish really?'], ['Dieper as wat dit lyk', 'Deeper than it looks'], [['Vlakker as wat dit lyk', 'Shallower than it looks'], ['Presies waar dit lyk', 'Exactly where it looks'], ['Aan die kant', 'To the side']], ['Breking laat voorwerpe onder water nader aan die oppervlak lyk.', 'Refraction makes objects under water look closer to the surface.']),
    q(5, ['’n Spieël word 10° gedraai terwyl die invallende straal dieselfde bly. Met hoeveel draai die weerkaatste straal?', 'A mirror is turned by 10° while the incident ray stays the same. By how much does the reflected ray turn?'], ['20°', '20°'], [['10°', '10°'], ['5°', '5°'], ['0°', '0°']], ['Die normaal draai 10°, en dus verander beide hoeke met 10°: totaal 20°.', 'The normal turns 10°, so both angles change by 10°: a total of 20°.']),
    q(5, ['Maanlig neem omtrent 1,3 s om die Aarde te bereik. Lig beweeg 300 000 km/s. Hoe ver is die Maan ongeveer?', 'Moonlight takes about 1.3 s to reach the Earth. Light travels at 300 000 km/s. About how far is the Moon?'], ['390 000 km', '390 000 km'], [['39 000 km', '39 000 km'], ['3,9 miljoen km', '3.9 million km'], ['230 000 km', '230 000 km']], ['300 000 × 1,3 = 390 000.', '300 000 × 1.3 = 390 000.']),
  ],
};

export const UNITS_SCIENCE2: Unit[] = [U8, U9, U10, U11, U12, U13];
