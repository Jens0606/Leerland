import { B, type Ask, type Diagram, type Page, type Unit } from './kit';

type P2 = [string, string];
const A = (hard: Ask['hard'], q: P2, a: P2, w: [P2, P2, P2], why: P2, pic?: string): Ask => ({
  q: B(q[0], q[1]),
  a: B(a[0], a[1]),
  wrong: [B(w[0][0], w[0][1]), B(w[1][0], w[1][1]), B(w[2][0], w[2][1])],
  why: B(why[0], why[1]),
  hard,
  ...(pic ? { pic } : {}),
});
const P = (title: P2, text: P2, extra: { pic?: string; diagram?: Diagram; fun?: P2 } = {}): Page => ({
  title: B(title[0], title[1]),
  text: B(text[0], text[1]),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
  ...(extra.fun ? { fun: B(extra.fun[0], extra.fun[1]) } : {}),
});
const D = (svg: string, parts: Array<[string, number, number, P2, P2]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, n, i]) => ({ id, x, y, name: B(n[0], n[1]), info: B(i[0], i[1]) })),
});

const U1: Unit = {
  id: 'space-tour',
  title: B('Ons sonnestelsel', 'Our solar system'),
  blurb: B('Maak ’n reis van die Son tot by Neptunus.', 'Take a trip from the Sun all the way out to Neptune.'),
  pic: 'ringed-planet',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: Earth and the Sun' }, { grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Solar System' }],
  pages: [
    P(
      ['Ons kosmiese woonbuurt', 'Our cosmic neighbourhood'],
      [
        'In die middel van ons sonnestelsel is die Son, ’n ster. Agt planete beweeg in ’n pad om die Son. So ’n pad word ’n wentelbaan genoem. Daar is ook mane, dwergplanete, klipperige asteroïdes en komete. Die sonnestelsel is die Son en alles wat om hom wentel.',
        'At the centre of our solar system is the Sun, a star. Eight planets travel in a path around the Sun. Such a path is called an orbit. There are also moons, dwarf planets, rocky asteroids and comets. The solar system is the Sun and everything that orbits it.',
      ],
      {
        pic: 'sun',
        fun: ['Die Son bevat byna 99,9% van al die stof in die hele sonnestelsel.', 'The Sun holds almost 99.9% of all the material in the whole solar system.'],
      },
    ),
    P(
      ['Die agt planete in volgorde', 'The eight planets in order'],
      [
        'Van die Son af is die volgorde: Mercurius, Venus, Aarde, Mars, Jupiter, Saturnus, Uranus, Neptunus. Die eerste vier is klipperige (rotsagtige) planete. Die laaste vier is reuse van gas en ys. Tussen Mars en Jupiter lê die asteroïdegordel, ’n gordel van duisende rotse. Die prent is nie op skaal nie.',
        'From the Sun outwards the order is: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. The first four are rocky planets. The last four are giants of gas and ice. Between Mars and Jupiter lies the asteroid belt, a belt of thousands of rocks. The picture is not to scale.',
      ],
      {
        diagram: D(
          `<circle cx="30" cy="150" r="48" fill="#ffd966" stroke="#333" stroke-width="2"/>
<line x1="80" y1="150" x2="400" y2="150" stroke="#bbb" stroke-width="2" stroke-dasharray="4 4"/>
<circle cx="100" cy="150" r="4" fill="#b8b0a8" stroke="#333" stroke-width="1.5"/>
<circle cx="125" cy="150" r="7" fill="#f0cf8c" stroke="#333" stroke-width="1.5"/>
<circle cx="155" cy="150" r="7.5" fill="#8cc4ee" stroke="#333" stroke-width="1.5"/>
<path d="M151 148 q3-4 6 0 q1 4-3 5 q-3 0-3-5z" fill="#9fd48a"/>
<circle cx="184" cy="150" r="5.5" fill="#e8876b" stroke="#333" stroke-width="1.5"/>
<g fill="#a99f94" stroke="#333" stroke-width="1"><circle cx="206" cy="138" r="2.5"/><circle cx="214" cy="160" r="3"/><circle cx="221" cy="143" r="2"/><circle cx="228" cy="157" r="2.5"/><circle cx="211" cy="148" r="2"/><circle cx="224" cy="132" r="2"/><circle cx="205" cy="165" r="2"/></g>
<circle cx="265" cy="150" r="24" fill="#ecc79a" stroke="#333" stroke-width="2"/>
<path d="M243 142 q22 4 44 0 M241 152 q24 5 48 0 M244 162 q21 4 42 0" fill="none" stroke="#c9976a" stroke-width="3"/>
<ellipse cx="322" cy="150" rx="31" ry="7" fill="none" stroke="#c9b27a" stroke-width="4"/>
<circle cx="322" cy="150" r="16" fill="#f3e3ab" stroke="#333" stroke-width="2"/>
<path d="M293 152 q29 10 58 0" fill="none" stroke="#c9b27a" stroke-width="4"/>
<circle cx="364" cy="150" r="10" fill="#b4e8ee" stroke="#333" stroke-width="2"/>
<circle cx="389" cy="150" r="9" fill="#7f9fe8" stroke="#333" stroke-width="2"/>`,
          [
            ['sun', 30, 150, ['Die Son', 'The Sun'], ['’n Ster in die middel. Sy lig en warmte hou ons aan die lewe.', 'A star at the centre. Its light and warmth keep us alive.']],
            ['mercury', 100, 150, ['Mercurius', 'Mercury'], ['Die kleinste planeet en die naaste aan die Son.', 'The smallest planet and the closest to the Sun.']],
            ['earth', 155, 150, ['Aarde', 'Earth'], ['Ons tuiste, die derde planeet van die Son af.', 'Our home, the third planet from the Sun.']],
            ['belt', 217, 150, ['Asteroïdegordel', 'Asteroid belt'], ['Duisende rotse tussen Mars en Jupiter.', 'Thousands of rocks between Mars and Jupiter.']],
            ['jupiter', 265, 150, ['Jupiter', 'Jupiter'], ['Die grootste planeet, ’n gasreus.', 'The biggest planet, a gas giant.']],
            ['saturn', 322, 150, ['Saturnus', 'Saturn'], ['Bekend vir sy pragtige ringe.', 'Famous for its beautiful rings.']],
            ['neptune', 389, 150, ['Neptunus', 'Neptune'], ['Die verste planeet, ’n koue ysreus.', 'The farthest planet, a cold ice giant.']],
          ],
        ),
      },
    ),
    P(
      ['Hoe groot is hulle?', 'How big are they?'],
      [
        'Die Son is ongeveer 109 keer so wyd soos die Aarde. Stel jou voor die Aarde is ’n ertjie van 7 mm. Dan is die Son ’n strandbal van ongeveer 75 cm. Jupiter is 11 keer so wyd soos die Aarde, dus ongeveer ’n tennisbal. Mercurius is baie kleiner as die Aarde.',
        'The Sun is about 109 times as wide as the Earth. Imagine the Earth is a pea of 7 mm. Then the Sun is a beach ball of about 75 cm. Jupiter is 11 times as wide as Earth, so about the size of a tennis ball. Mercury is much smaller than Earth.',
      ],
      { pic: 'globe-showing-europe-africa', fun: ['Meer as ’n miljoen Aardes sou binne-in die Son pas.', 'More than a million Earths would fit inside the Sun.'] },
    ),
    P(
      ['Hoe ver is dit?', 'How far is it?'],
      [
        'Die Aarde is ongeveer 150 miljoen km van die Son af. Hierdie afstand word een astronomiese eenheid (AE) genoem. Lig kan dit in ongeveer 8 minute aflê. ’n Straalvliegtuig teen 900 km/h sou byna 19 jaar neem! Neptunus is 30 AE ver: sy sonlig is 4 uur oud.',
        'The Earth is about 150 million km from the Sun. This distance is called one astronomical unit (AU). Light covers it in about 8 minutes. A jet plane at 900 km/h would take nearly 19 years! Neptune is 30 AU away: its sunlight is 4 hours old.',
      ],
      { pic: 'airplane', fun: ['Die ruimtetuig Voyager 2 het 12 jaar gevlieg om Neptunus te bereik.', 'The spacecraft Voyager 2 flew for 12 years to reach Neptune.'] },
    ),
    P(
      ['Lang jare, ver weg', 'Long years, far away'],
      [
        'Een jaar is die tyd wat ’n planeet nodig het om een keer om die Son te gaan. Mercurius doen dit in 88 dae, die Aarde in 365 dae, Jupiter in 12 jaar, Saturnus in 29 jaar en Neptunus in 165 jaar. Hoe verder van die Son, hoe langer is die pad en hoe stadiger beweeg die planeet.',
        'A year is the time a planet needs to go around the Sun once. Mercury does it in 88 days, Earth in 365 days, Jupiter in 12 years, Saturn in 29 years and Neptune in 165 years. The farther from the Sun, the longer the path and the slower the planet moves.',
      ],
      { pic: 'hourglass-not-done' },
    ),
  ],
  asks: [
    A(1, ['Watter planeet is die naaste aan die Son?', 'Which planet is closest to the Sun?'], ['Mercurius', 'Mercury'], [['Venus, die helder een', 'Venus, the bright one'], ['Aarde, ons tuisplaneet', 'Earth, our home planet'], ['Mars, die rooi planeet', 'Mars, the red planet']], ['Mercurius is die eerste planeet van die Son af.', 'Mercury is the first planet out from the Sun.']),
    A(1, ['Wat is die sonnestelsel?', 'What is the solar system?'], ['Die Son en alles wat om hom wentel', 'The Sun and all that orbits it'], [['Net die agt planete wat ons in die lug sien', 'Only the eight planets we see in the sky'], ['Al die sterre wat ons snags kan sien', 'All the stars that we see at night'], ['Die Aarde en die Maan saam', 'The Earth and the Moon together']], ['Dit sluit die planete, mane, asteroïdes en komete in.', 'It includes the planets, moons, asteroids and comets.']),
    A(1, ['Watter planeet is die grootste?', 'Which planet is the biggest?'], ['Jupiter', 'Jupiter'], [['Saturnus', 'Saturn'], ['Neptunus', 'Neptune'], ['Aarde', 'Earth']], ['Jupiter is 11 keer so wyd soos die Aarde.', 'Jupiter is 11 times as wide as Earth.']),
    A(1, ['Waar lê die asteroïdegordel?', 'Where is the asteroid belt?'], ['Tussen Mars en Jupiter', 'Between Mars and Jupiter'], [['Tussen Aarde en Mars', 'Between Earth and Mars'], ['Tussen Saturnus en Uranus', 'Between Saturn and Uranus'], ['Voorbij Neptunus', 'Beyond Neptune']], ['Dit skei die klipperige planete van die reuse.', 'It separates the rocky planets from the giants.']),
    A(2, ['Watter groep bestaan net uit klipperige planete?', 'Which group is made only of rocky planets?'], ['Mercurius, Venus, Aarde, Mars', 'Mercury, Venus, Earth, Mars'], [['Aarde, Mars, Jupiter, Saturnus', 'Earth, Mars, Jupiter, Saturn'], ['Jupiter, Saturnus, Uranus, Neptunus', 'Jupiter, Saturn, Uranus, Neptune'], ['Venus, Aarde, Saturnus, Neptunus', 'Venus, Earth, Saturn, Neptune']], ['Die vier binneste planete is klipperig.', 'The four inner planets are rocky.']),
    A(2, ['Hoe lank neem sonlig om die Aarde te bereik?', 'How long does sunlight take to reach Earth?'], ['Ongeveer 8 minute', 'About 8 minutes'], [['Ongeveer 8 sekondes', 'About 8 seconds'], ['Ongeveer 8 uur', 'About 8 hours'], ['Ongeveer 8 dae', 'About 8 days']], ['Lig is baie vinnig, maar die afstand is groot.', 'Light is very fast, but the distance is big.']),
    A(2, ['Watter reeks is in die regte volgorde van die Aarde af uit?', 'Which list is in the right order going outwards from Earth?'], ['Aarde, Mars, Jupiter, Saturnus', 'Earth, Mars, Jupiter, Saturn'], [['Aarde, Venus, Mars, Jupiter', 'Earth, Venus, Mars, Jupiter'], ['Aarde, Mars, Saturnus, Jupiter', 'Earth, Mars, Saturn, Jupiter'], ['Aarde, Jupiter, Mars, Saturnus', 'Earth, Jupiter, Mars, Saturn']], ['Venus is nader aan die Son as die Aarde.', 'Venus is closer to the Sun than Earth.']),
    A(2, ['Wat is ’n wentelbaan?', 'What is an orbit?'], ['Die pad van een voorwerp om ’n ander', 'The path of one object around another'], [['’n Warm gaswolk wat om ’n ster gloei', 'A hot cloud of glowing gas around a star'], ['Die draaiing van ’n planeet om sy eie as', 'The spinning of a planet on its own axis'], ['’n Gat in die ruimte waar lig verdwyn', 'A hole in space where light disappears']], ['Planete volg wentelbane om die Son.', 'Planets follow orbits around the Sun.']),
    A(2, ['As die Aarde ’n ertjie was, hoe groot sou die Son ongeveer wees?', 'If Earth were a pea, about how big would the Sun be?'], ['’n Groot strandbal', 'A large beach ball'], [['’n Vars groen druif', 'A fresh green grape'], ['’n Geel tennisbal', 'A yellow tennis ball'], ['’n Gewone sokkerbal', 'A normal football']], ['109 × 7 mm is ongeveer 76 cm.', '109 × 7 mm is about 76 cm.']),
    A(2, ['Watter twee planete is verder van die Son as Saturnus?', 'Which two planets are farther from the Sun than Saturn?'], ['Uranus en Neptunus', 'Uranus and Neptune'], [['Jupiter en Mars', 'Jupiter and Mars'], ['Venus en die Aarde, ons bure', 'Venus and Earth, our neighbours'], ['Mercurius en Venus, die warm planete', 'Mercury and Venus, the hot ones']], ['Na Saturnus kom Uranus en dan Neptunus.', 'After Saturn come Uranus and then Neptune.']),
    A(3, ['Watter planeet het die langste jaar?', 'Which planet has the longest year?'], ['Neptunus', 'Neptune'], [['Mercurius', 'Mercury'], ['Jupiter', 'Jupiter'], ['Aarde', 'Earth']], ['Neptunus is die verste en neem 165 jaar om een wentelbaan te voltooi.', 'Neptune is the farthest and takes 165 years for one orbit.']),
    A(3, ['Hoekom het planete wat ver van die Son af is, langer jare?', 'Why do planets far from the Sun have longer years?'], ['Hul pad is langer en hulle beweeg stadiger', 'Their path is longer and they move slower'], [['Hulle is kleiner as die ander planete', 'They are smaller than the other planets'], ['Hul dae is baie korter as ons dae', 'Their days are much shorter than ours'], ['Die Son trek hulle harder en maak hulle vinniger', 'The Sun pulls them harder and speeds them up']], ['Ver planete het ’n groter wentelbaan en beweeg stadiger.', 'Far planets have a bigger orbit and move more slowly.']),
    A(3, ['’n Vliegtuig teen 900 km/h vlieg reguit na die Son (150 miljoen km). Hoe lank neem dit ongeveer?', 'A plane at 900 km/h flies straight to the Sun (150 million km). About how long does it take?'], ['19 jaar', '19 years'], [['19 dae', '19 days'], ['19 weke', '19 weeks'], ['190 jaar', '190 years']], ['150 000 000 ÷ 900 is ongeveer 166 700 uur, en dit is byna 19 jaar.', '150 000 000 ÷ 900 is about 166 700 hours, which is nearly 19 years.']),
    A(3, ['Wat is een astronomiese eenheid (AE)?', 'What is one astronomical unit (AU)?'], ['Die afstand van die Aarde na die Son', 'The distance from Earth to the Sun'], [['Die breedte van die Son oor sy middel', 'The width of the Sun across its middle'], ['Die lengte van een jaar op Aarde', 'The length of one year on Earth'], ['Die afstand van die Aarde na die Maan', 'The distance from Earth to the Moon']], ['Dit is ongeveer 150 miljoen km.', 'It is about 150 million km.']),
    A(3, ['Hoeveel keer so wyd soos die Aarde is Jupiter?', 'About how many times as wide as Earth is Jupiter?'], ['11', '11'], [['2', '2'], ['109', '109'], ['1 000', '1 000']], ['Jupiter is 11 keer so wyd; die Son is 109 keer so wyd.', 'Jupiter is 11 times as wide; the Sun is 109 times as wide.']),
    A(3, ['Watter voorwerp in die sonnestelsel is ’n ster?', 'Which object in the solar system is a star?'], ['Die Son', 'The Sun'], [['Jupiter', 'Jupiter'], ['Die Maan', 'The Moon'], ['Venus', 'Venus']], ['Net die Son maak self lig; planete weerkaats net lig.', 'Only the Sun makes its own light; planets only reflect light.']),
    A(4, ['Neptunus is 30 AE van die Son af. Hoe oud is sy sonlig wanneer dit daar aankom?', 'Neptune is 30 AU from the Sun. How old is sunlight when it arrives there?'], ['Ongeveer 4 uur', 'About 4 hours'], [['Ongeveer 40 minute', 'About 40 minutes'], ['Ongeveer 4 dae', 'About 4 days'], ['Ongeveer 30 minute', 'About 30 minutes']], ['8 minute × 30 = 240 minute, en dit is 4 uur.', '8 minutes × 30 = 240 minutes, which is 4 hours.']),
    A(4, ['Op dieselfde skaal as die ertjie-Aarde (7 mm), hoe groot is Jupiter ongeveer?', 'On the same scale as the pea-Earth (7 mm), about how big is Jupiter?'], ['’n Tennisbal', 'A tennis ball'], [['’n Groot groen druif', 'A large green grape'], ['’n Gewone sokkerbal', 'A full-size football'], ['’n Groot strandbal', 'A big beach ball']], ['11 × 7 mm is ongeveer 7,7 cm.', '11 × 7 mm is about 7.7 cm.']),
    A(4, ['’n Sterrekundige vind ’n nuwe planeet met ’n jaar van 30 Aarde-jare. Waar wentel dit waarskynlik?', 'An astronomer finds a new planet with a year of 30 Earth years. Where does it probably orbit?'], ['Omtrent so ver soos Saturnus', 'About as far out as Saturn'], [['Nader aan die Son as die Aarde', 'Closer to the Sun than Earth'], ['Tussen Aarde en Mars', 'Between Earth and Mars'], ['Baie verder as Neptunus', 'Much farther than Neptune']], ['Saturnus se jaar is ongeveer 29 jaar.', 'Saturn’s year is about 29 years.']),
    A(4, ['Hoekom wys ’n prent van die sonnestelsel die planete nie op die regte skaal nie?', 'Why does a picture of the solar system not show the planets to true scale?'], ['Op skaal is die planete klein en ver uitmekaar', 'To scale, planets are tiny and far apart'], [['Die planete is almal presies dieselfde grootte', 'The planets are all exactly the same size'], ['Die planete beweeg te vinnig om op papier te teken', 'The planets move too fast for anyone to draw them'], ['Die Son is in werklikheid kleiner as die planete', 'The Sun is really much smaller than the planets']], ['Die ruimte is meestal leeg; die afstande is enorm.', 'Space is mostly empty; the distances are huge.']),
    A(4, ['Jupiter is ongeveer 5 AE van die Son. Hoe lank neem sonlig om daar te kom?', 'Jupiter is about 5 AU from the Sun. How long does sunlight take to get there?'], ['Ongeveer 40 minute', 'About 40 minutes'], [['Ongeveer 8 minute, soos by die Aarde', 'About 8 minutes, same as at Earth'], ['Ongeveer 4 uur, want dis so ver', 'About 4 hours, since it is so far'], ['Ongeveer 5 minute, een per AE', 'About 5 minutes, one per AU']], ['5 × 8 minute = 40 minute.', '5 × 8 minutes = 40 minutes.']),
    A(5, ['Die Son is ongeveer 109 Aardes wyd, en die Aarde is 12 700 km wyd. Hoe wyd is die Son ongeveer?', 'The Sun is about 109 Earths wide, and Earth is 12 700 km wide. About how wide is the Sun?'], ['1,4 miljoen km', '1.4 million km'], [['140 000 km', '140 000 km'], ['14 miljoen km', '14 million km'], ['140 miljoen km', '140 million km']], ['109 × 12 700 is ongeveer 1 385 000 km.', '109 × 12 700 is about 1 385 000 km.']),
    A(5, ['Voyager 2 het ongeveer 4,5 miljard km in ongeveer 105 000 uur afgelê. Wat was sy gemiddelde spoed?', 'Voyager 2 covered about 4.5 billion km in about 105 000 hours. What was its average speed?'], ['Ongeveer 43 000 km/h', 'About 43 000 km/h'], [['Ongeveer 4 300 km/h', 'About 4 300 km/h'], ['Ongeveer 430 000 km/h', 'About 430 000 km/h'], ['Ongeveer 43 miljoen km/h', 'About 43 million km/h']], ['4 500 000 000 ÷ 105 000 is ongeveer 43 000.', '4 500 000 000 ÷ 105 000 is about 43 000.']),
    A(5, ['Die Son is 109 keer so wyd soos die Aarde en Jupiter 11 keer. Hoeveel Jupiters langs mekaar span ongeveer oor die Son?', 'The Sun is 109 times as wide as Earth and Jupiter 11 times. About how many Jupiters side by side stretch across the Sun?'], ['Ongeveer 10', 'About 10'], [['Ongeveer 1', 'About 1'], ['Ongeveer 100', 'About 100'], ['Ongeveer 1 000', 'About 1 000']], ['109 ÷ 11 is ongeveer 10.', '109 ÷ 11 is about 10.']),
  ],
};

const U2: Unit = {
  id: 'space-sun',
  title: B('Die Son: ons eie ster', 'The Sun: our own star'),
  blurb: B('Ontdek hoe ’n bal gas die hele sonnestelsel verlig.', 'Find out how a ball of gas lights up the whole solar system.'),
  pic: 'sun-with-face',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Sun' }],
  pages: [
    P(
      ['’n Ster, nie ’n planeet nie', 'A star, not a planet'],
      [
        'Die Son is ’n ster: ’n reuse bal baie warm gas wat sy eie lig en warmte maak. Dit bestaan hoofsaaklik uit waterstof en helium. Die oppervlak is omtrent 5 500 °C warm. Binne-in, in die kern, is dit omtrent 15 miljoen °C. Planete maak nie self lig nie; hulle weerkaats net sonlig.',
        'The Sun is a star: a giant ball of very hot gas that makes its own light and heat. It is made mainly of hydrogen and helium. The surface is about 5 500 °C. Deep inside, in the core, it is about 15 million °C. Planets do not make light themselves; they only reflect sunlight.',
      ],
      { pic: 'sun', fun: ['Die Son is ongeveer 4,6 miljard jaar oud en het genoeg brandstof vir nog omtrent 5 miljard jaar.', 'The Sun is about 4.6 billion years old and has enough fuel for about another 5 billion years.'] },
    ),
    P(
      ['Die lae van die Son', 'The layers of the Sun'],
      [
        'Die Son het lae soos ’n ui. In die middel is die kern waar energie gemaak word. Daaromheen lê die stralingsone en dan die konveksiesone, waar warm gas stadig opstyg en afkoel. Die helder oppervlak wat ons sien, is die fotosfeer. Heel buite is die dun, baie warm atmosfeer, die korona.',
        'The Sun has layers like an onion. In the middle is the core, where energy is made. Around it lie the radiative zone and then the convection zone, where hot gas slowly rises and sinks as it cools. The bright surface we see is the photosphere. Furthest out is the thin, very hot atmosphere, the corona.',
      ],
      {
        diagram: D(
          `<circle cx="200" cy="150" r="140" fill="#fff4c8" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="115" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="95" fill="#ffb347" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="62" fill="#ff9966" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="28" fill="#ff6b57" stroke="#333" stroke-width="2"/>
<ellipse cx="290" cy="95" rx="10" ry="6" transform="rotate(30 290 95)" fill="#6b4a2e" stroke="#333" stroke-width="1.5"/>`,
          [
            ['core', 200, 150, ['Kern', 'Core'], ['Hier word die energie gemaak. Dit is omtrent 15 miljoen °C.', 'Energy is made here. It is about 15 million °C.']],
            ['radiative', 200, 105, ['Stralingsone', 'Radiative zone'], ['Energie sukkel stadig deur hierdie dik, digte gas.', 'Energy struggles slowly through this thick, dense gas.']],
            ['convection', 200, 72, ['Konveksiesone', 'Convection zone'], ['Warm gas styg op, koel af en sak weer.', 'Hot gas rises, cools and sinks again.']],
            ['photosphere', 200, 45, ['Fotosfeer', 'Photosphere'], ['Die sigbare oppervlak, omtrent 5 500 °C.', 'The visible surface, about 5 500 °C.']],
            ['corona', 200, 22, ['Korona', 'Corona'], ['Die dun buitenste atmosfeer van die Son.', 'The thin outer atmosphere of the Sun.']],
            ['sunspot', 290, 95, ['Sonvlek', 'Sunspot'], ['’n Koeler, donkerder kol op die oppervlak.', 'A cooler, darker patch on the surface.']],
          ],
        ),
      },
    ),
    P(
      ['Waar kom die energie vandaan?', 'Where does the energy come from?'],
      [
        'In die kern is dit so warm en saamgepers dat waterstofdeeltjies saamsmelt en helium word. Dit heet kernsametsmelting. Dit stel baie energie vry. Elke sekonde verander die Son ongeveer 4 miljoen ton stof in energie. Die energie sigsag stadig deur die dik lae na buite en bereik die oppervlak eers na baie duisende jare.',
        'In the core it is so hot and squeezed that hydrogen particles join together and become helium. This is called nuclear fusion. It releases a huge amount of energy. Every second the Sun turns about 4 million tonnes of matter into energy. The energy zigzags slowly through the thick layers and reaches the surface only after many thousands of years.',
      ],
      { pic: 'high-voltage', fun: ['Slegs in die kern is dit warm en gepers genoeg vir sametsmelting.', 'Only in the core is it hot and squeezed enough for fusion.'] },
    ),
    P(
      ['Sonvlekke', 'Sunspots'],
      [
        'Soms sien sterrekundiges donker kolle op die Son: sonvlekke. Dit is omtrent 4 000 °C, koeler as die res van die oppervlak, daarom lyk hulle donkerder. Sonvlekke is gebiede met sterk magnetiese kragte. Hulle kom en gaan, en hul getal styg en daal in ’n siklus van ongeveer 11 jaar.',
        'Sometimes astronomers see dark spots on the Sun: sunspots. They are about 4 000 °C, cooler than the rest of the surface, so they look darker. Sunspots are areas of strong magnetic forces. They come and go, and their number rises and falls in a cycle of about 11 years.',
      ],
      { pic: 'magnifying-glass-tilted-left', fun: ['’n Sonvlek kan groter as die Aarde wees.', 'A sunspot can be bigger than the Earth.'] },
    ),
    P(
      ['Wees veilig in die son', 'Staying safe in the sun'],
      [
        'Kyk nooit reguit na die Son nie, ook nie met ’n sonbril, verkyker of teleskoop nie. Gekonsentreerde sonlig kan jou oë vir altyd beskadig. Gebruik spesiale sonsverduisteringsbrille. In Suid-Afrika is die UV-lig sterk: dra ’n hoed, smeer sonskerm aan en soek skaduwee.',
        'Never look straight at the Sun, not even through sunglasses, binoculars or a telescope. Concentrated sunlight can damage your eyes for ever. Use special eclipse glasses. In South Africa the UV light is strong: wear a hat, put on sunscreen and look for shade.',
      ],
      { pic: 'sunglasses' },
    ),
  ],
  asks: [
    A(1, ['Wat is die Son?', 'What is the Sun?'], ['’n Ster', 'A star'], [['’n Planeet', 'A planet'], ['’n Maan', 'A moon'], ['’n Komeet', 'A comet']], ['Die Son maak sy eie lig, soos ’n ster.', 'The Sun makes its own light, like a star.']),
    A(1, ['Waaruit bestaan die Son hoofsaaklik?', 'What is the Sun made of mainly?'], ['Waterstof en helium', 'Hydrogen and helium'], [['Rots en vloeibare yster', 'Rock and liquid iron'], ['Water en ysbrokkies', 'Water and ice crystals'], ['Suurstof en koolstofgas', 'Oxygen and carbon gas']], ['Dit is ’n bal gas, meestal waterstof.', 'It is a ball of gas, mostly hydrogen.']),
    A(1, ['Watter deel van die Son is die warmste?', 'Which part of the Sun is the hottest?'], ['Die kern', 'The core'], [['Die oppervlak', 'The surface'], ['Die sonvlekke', 'The sunspots'], ['Die konveksiesone', 'The convection zone']], ['Die kern is omtrent 15 miljoen °C.', 'The core is about 15 million °C.']),
    A(1, ['Hoe word die donker kolle op die Son genoem?', 'What are the dark spots on the Sun called?'], ['Sonvlekke', 'Sunspots'], [['Kraters', 'Craters'], ['Mane', 'Moons'], ['Asteroïdes', 'Asteroids']], ['Sonvlekke is koeler gebiede op die oppervlak.', 'Sunspots are cooler areas on the surface.']),
    A(2, ['Wat gebeur in die kern van die Son?', 'What happens in the core of the Sun?'], ['Waterstof smelt saam en word helium', 'Hydrogen fuses together into helium'], [['Helium verbrand en word waterstof', 'Helium burns and becomes hydrogen'], ['Rots smelt tot ’n see van vloeibare rots', 'Rock melts into a sea of liquid rock'], ['Water kook tot warm stoom in die kern', 'Water boils into hot steam in the core']], ['Dit is kernsametsmelting, en dit stel energie vry.', 'This is nuclear fusion, and it releases energy.']),
    A(2, ['Hoekom lyk sonvlekke donker?', 'Why do sunspots look dark?'], ['Hulle is koeler as hul omgewing', 'They are cooler than their surroundings'], [['Hulle is gate deur die oppervlak van die Son', 'They are holes through the surface of the Sun'], ['Hulle is skaduwees van planete wat verbybeweeg', 'They are shadows of planets passing the Sun'], ['Hulle is warmer as die res van die oppervlak', 'They are hotter than the rest of the surface']], ['Koeler gas straal minder lig uit.', 'Cooler gas gives out less light.']),
    A(2, ['Wat is die korrekte volgorde van die Son se lae, van die middel na buite?', 'Which is the correct order of the Sun’s layers, from the middle outwards?'], ['Kern, stralingsone, konveksiesone, fotosfeer', 'Core, radiative zone, convection zone, photosphere'], [['Kern, konveksiesone, stralingsone, fotosfeer', 'Core, convection zone, radiative zone, photosphere'], ['Fotosfeer, kern, stralingsone, konveksiesone', 'Photosphere, core, radiative zone, convection zone'], ['Stralingsone, kern, fotosfeer, konveksiesone', 'Radiative zone, core, photosphere, convection zone']], ['Die kern is in die middel; die korona is heel buite.', 'The core is in the middle; the corona is right on the outside.']),
    A(2, ['Hoe word die helder oppervlak van die Son genoem?', 'What is the bright surface of the Sun called?'], ['Die fotosfeer', 'The photosphere'], [['Die korona', 'The corona'], ['Die kern', 'The core'], ['Die stralingsone', 'The radiative zone']], ['Die fotosfeer is die laag waaruit sigbare lig kom.', 'The photosphere is the layer visible light comes from.']),
    A(2, ['Hoe word die buitenste atmosfeer van die Son genoem?', 'What is the outer atmosphere of the Sun called?'], ['Die korona', 'The corona'], [['Die kern', 'The core'], ['Die sonvlek', 'The sunspot'], ['Die konveksiesone', 'The convection zone']], ['Die korona is dun en baie warm.', 'The corona is thin and very hot.']),
    A(2, ['Ongeveer hoe oud is die Son?', 'About how old is the Sun?'], ['4,6 miljard jaar', '4.6 billion years'], [['4,6 miljoen jaar', '4.6 million years'], ['46 duisend jaar', '46 thousand years'], ['46 miljard jaar', '46 billion years']], ['Die sonnestelsel het so lank gelede gevorm.', 'The solar system formed that long ago.']),
    A(3, ['Is ’n sonbril genoeg om reguit na die Son te kyk?', 'Is a pair of sunglasses enough to look straight at the Sun?'], ['Nee, dit kan steeds jou oë beskadig', 'No, it can still damage your eyes'], [['Ja, as die bril donker genoeg daar uitsien', 'Yes, if the glasses look dark enough to you'], ['Ja, as jy net vir een minuut lank kyk', 'Yes, if you look for just one minute'], ['Ja, as dit ’n bewolkte, gryserige dag is', 'Yes, when the day is cloudy and grey']], ['Gewone sonbrille keer nie genoeg van die skadelike lig nie.', 'Ordinary sunglasses do not block enough of the harmful light.']),
    A(3, ['Hoekom sal die Son nie môre uitbrand nie?', 'Why will the Sun not burn out tomorrow?'], ['Hy het waterstof vir miljarde jare', 'It has hydrogen for billions of years'], [['Hy brand nie regtig nie', 'It is not really burning'], ['Planete gee hom nuwe brandstof as hulle verbybeweeg', 'The planets give it new fuel as they pass'], ['Hy is nog net ’n baba van ’n paar duisend jaar oud', 'It is only a baby a few thousand years old']], ['Sy brandstof is geweldig baie.', 'Its supply of fuel is enormous.']),
    A(3, ['Wat is die verskil tussen ’n ster en ’n planeet?', 'What is the difference between a star and a planet?'], ['’n Ster maak lig; ’n planeet weerkaats dit', 'A star makes light; a planet reflects it'], [['’n Ster is altyd kleiner as ’n planeet', 'A star is always smaller than a planet'], ['’n Planeet is altyd warmer as ’n ster', 'A planet is always hotter than a star'], ['’n Ster staan stil; ’n planeet bestaan net uit gas', 'A star stands still; a planet is made only of gas']], ['Sterre het sametsmelting wat lig maak.', 'Stars have fusion that makes light.']),
    A(3, ['Waar in die Son vind sametsmelting plaas?', 'Where in the Sun does fusion happen?'], ['Net in die kern', 'Only in the core'], [['In die korona', 'In the corona'], ['In die sonvlekke', 'In the sunspots'], ['Oral ewe veel', 'Everywhere equally']], ['Net die kern is warm en gepers genoeg.', 'Only the core is hot and squeezed enough.']),
    A(3, ['Hoekom is dit gevaarlik om kortstondig deur ’n verkyker na die Son te kyk?', 'Why is it dangerous to look at the Sun through binoculars even briefly?'], ['Hulle fokus die sonlig op jou oog', 'They focus the sunlight onto your eye'], [['Hulle maak die Son baie warmer in die lug', 'They make the Sun much hotter in the sky'], ['Hulle laat die Son nader aan die Aarde kom', 'They make the Sun come closer to the Earth'], ['Hulle verander die kleur van die lig', 'They change the colour of the light']], ['Gefokusde lig brand die netvlies.', 'Focused light burns the retina.']),
    A(3, ['In watter laag styg warm gas op en sak dit weer terwyl dit afkoel?', 'In which layer does hot gas rise and then sink again as it cools?'], ['Die konveksiesone', 'The convection zone'], [['Die baie warm kern', 'The very hot core'], ['Die stralingsone binne-in', 'The radiative zone inside'], ['Die korona bokant die oppervlak', 'The corona above the surface']], ['Daarom heet dit die konveksiesone: warm gas styg, koue gas sak.', 'That is why it is called the convection zone: hot gas rises, cool gas sinks.']),
    A(4, ['Die kern is omtrent 15 miljoen °C en die oppervlak 5 500 °C. Ongeveer hoeveel keer warmer is die kern?', 'The core is about 15 million °C and the surface 5 500 °C. About how many times hotter is the core?'], ['Ongeveer 3 000 keer', 'About 3 000 times'], [['Ongeveer 3 keer', 'About 3 times'], ['Ongeveer 300 keer', 'About 300 times'], ['Ongeveer 30 000 keer', 'About 30 000 times']], ['15 000 000 ÷ 5 500 is ongeveer 2 700.', '15 000 000 ÷ 5 500 is about 2 700.']),
    A(4, ['Die Son is 4,6 miljard jaar oud en het nog omtrent 5 miljard jaar. Waar is dit in sy lewe?', 'The Sun is 4.6 billion years old and has about 5 billion more. Where is it in its life?'], ['Ongeveer halfpad', 'About halfway'], [['Pas gebore', 'Just born'], ['Amper dood', 'Nearly dead'], ['’n Kwart van die pad', 'A quarter of the way']], ['4,6 is amper gelyk aan 5, dus is die helfte verby.', '4.6 is almost equal to 5, so about half has gone.']),
    A(4, ['Die sonvlekgetal was verlede jaar op sy hoogste. Wanneer is die volgende hoogtepunt ongeveer?', 'The number of sunspots was at its highest last year. About when is the next peak?'], ['Oor ongeveer 10 jaar', 'In about 10 years'], [['Volgende maand', 'Next month'], ['Oor ongeveer 1 jaar', 'In about 1 year'], ['Oor ongeveer 100 jaar', 'In about 100 years']], ['Die siklus is ongeveer 11 jaar lank.', 'The cycle is about 11 years long.']),
    A(4, ['Die Son verander 4 miljoen ton stof per sekonde in energie. Hoeveel is dit in een minuut?', 'The Sun turns 4 million tonnes of matter into energy each second. How much is that in one minute?'], ['240 miljoen ton', '240 million tonnes'], [['24 miljoen ton', '24 million tonnes'], ['4 miljoen ton', '4 million tonnes'], ['2,4 miljard ton', '2.4 billion tonnes']], ['4 miljoen × 60 = 240 miljoen.', '4 million × 60 = 240 million.']),
    A(4, ['’n Sonvlek is omtrent 4 000 °C en die omringende oppervlak 5 500 °C. Hoeveel koeler is die vlek?', 'A sunspot is about 4 000 °C and the surrounding surface 5 500 °C. How much cooler is the spot?'], ['1 500 °C', '1 500 °C'], [['150 °C', '150 °C'], ['9 500 °C', '9 500 °C'], ['4 000 °C', '4 000 °C']], ['5 500 − 4 000 = 1 500.', '5 500 − 4 000 = 1 500.']),
    A(5, ['Lig van die oppervlak bereik ons in 8 minute, maar energie uit die kern neem duisende jare om die oppervlak te bereik. Hoekom?', 'Light from the surface reaches us in 8 minutes, but energy from the core takes thousands of years to reach the surface. Why?'], ['Die energie sigsag deur baie digte lae', 'The energy zigzags through very dense layers'], [['Die kern is baie ver van die oppervlak', 'The core is extremely far from the surface'], ['Energie beweeg altyd baie stadig in die ruimte', 'Energy always moves very slowly in empty space'], ['Die Son draai baie stadig en sleep dit saam', 'The Sun spins very slowly and drags it along']], ['Die gas is so dig dat energie telkens van rigting verander.', 'The gas is so dense that energy keeps changing direction.']),
    A(5, ['As ’n sonvlek alleen in die naghemel gesien kon word, hoe sou dit lyk?', 'If a sunspot could be seen alone in the night sky, how would it look?'], ['Helder, want 4 000 °C gloei nog', 'Bright, as 4 000 °C still glows'], [['Pikswart, soos ’n gat in die lug', 'Pitch black, like a hole in the sky'], ['Dof rooi, soos ’n klip wat stadig afkoel', 'Dim red, like a stone cooling slowly'], ['Onsigbaar, want dis te koud om te sien', 'Invisible, as it is too cool to see']], ['Dit lyk net donker langs die helderder oppervlak.', 'It only looks dark next to the brighter surface.']),
    A(5, ['Sametsmelting verander waterstof in helium. Wat hoop oor miljarde jare in die kern op?', 'Fusion turns hydrogen into helium. Over billions of years, what builds up in the core?', ], ['Helium', 'Helium'], [['Waterstof', 'Hydrogen'], ['Water', 'Water'], ['Rots', 'Rock']], ['Helium is die “as” van die sametsmelting.', 'Helium is the “ash” of the fusion.']),
  ],
};

const U3: Unit = {
  id: 'space-day-night-seasons',
  title: B('Dag, nag en die seisoene', 'Day, night and the seasons'),
  blurb: B('Hoekom is dit somer in Desember en winter in Junie?', 'Why is it summer in December and winter in June?'),
  pic: 'sunrise',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The planet Earth (spin and orbit)' }, { grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: Movements of Earth and planets' }],
  pages: [
    P(
      ['Die Aarde draai', 'The Earth spins'],
      [
        'Die Aarde draai om sy eie as, ’n denkbeeldige lyn deur die Noord- en Suidpool. Een draai neem 24 uur. Dit is een dag. Die kant van die Aarde wat na die Son kyk, het dag; die kant wat wegkyk, het nag. Omdat die Aarde na die ooste draai, lyk dit of die Son in die ooste opkom en in die weste sak.',
        'The Earth spins on its own axis, an imaginary line through the North and South Poles. One spin takes 24 hours. That is one day. The side of the Earth facing the Sun has day; the side facing away has night. Because the Earth spins towards the east, the Sun seems to rise in the east and set in the west.',
      ],
      { pic: 'sunrise', fun: ['By die ewenaar draai die Aarde teen ongeveer 1 670 km/h, maar ons voel dit nie.', 'At the equator the Earth spins at about 1 670 km/h, but we do not feel it.'] },
    ),
    P(
      ['Dag en nag op die Aarde', 'Day and night on Earth'],
      [
        'Die Son verlig altyd net die helfte van die Aarde. Terwyl die Aarde draai, beweeg ons plek van die dagkant na die nagkant en weer terug. Die Aarde se as is nie regop nie, maar skeef met ongeveer 23,5°. Hierdie kanteling is die rede vir die seisoene.',
        'The Sun always lights up only half of the Earth. As the Earth spins, our place moves from the day side to the night side and back again. The Earth’s axis is not upright but tilted by about 23.5°. This tilt is the reason for the seasons.',
      ],
      {
        diagram: D(
          `<circle cx="-10" cy="150" r="45" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<g stroke="#f2b134" stroke-width="3"><line x1="50" y1="90" x2="150" y2="90"/><line x1="50" y1="150" x2="150" y2="150"/><line x1="50" y1="210" x2="150" y2="210"/></g>
<circle cx="250" cy="150" r="95" fill="#8cc4ee" stroke="#333" stroke-width="2"/>
<path d="M250 55 a95 95 0 0 1 0 190 z" fill="#2f3b5c" opacity="0.75"/>
<path d="M205 100 q25-25 50-8 q5 20-20 28 q-20 10-30-20z M215 175 q20-10 35 8 q-5 30-25 25 q-15-10-10-33z" fill="#9fd48a" stroke="#333" stroke-width="1.5"/>
<line x1="198" y1="31" x2="302" y2="269" stroke="#333" stroke-width="3"/>
<ellipse cx="250" cy="150" rx="95" ry="14" transform="rotate(-23.5 250 150)" fill="none" stroke="#c0392b" stroke-width="2" stroke-dasharray="6 4"/>`,
          [
            ['dayside', 185, 120, ['Dagkant', 'Day side'], ['Hierdie kant kyk na die Son en het dag.', 'This side faces the Sun and has day.']],
            ['nightside', 315, 120, ['Nagkant', 'Night side'], ['Hierdie kant kyk weg van die Son en het nag.', 'This side faces away from the Sun and has night.']],
            ['axis', 276, 209, ['Aarde se as', 'Earth’s axis'], ['Die denkbeeldige lyn waarom die Aarde draai. Dit is 23,5° skeef.', 'The imaginary line the Earth spins around. It is tilted by 23.5°.']],
            ['north', 198, 31, ['Noordpool', 'North Pole'], ['Die boonste punt van die as.', 'The top end of the axis.']],
            ['south', 302, 269, ['Suidpool', 'South Pole'], ['Die onderste punt van die as, onder ons.', 'The bottom end of the axis, far to our south.']],
            ['equator', 163, 188, ['Ewenaar', 'Equator'], ['Die denkbeeldige lyn om die middel van die Aarde.', 'The imaginary line around the middle of the Earth.']],
          ],
        ),
      },
    ),
    P(
      ['’n Jaar om die Son', 'A year around the Sun'],
      [
        'Terwyl die Aarde draai, beweeg dit ook in ’n wentelbaan om die Son. Een rondte neem 365¼ dae: dit is een jaar. Die ekstra kwart dag tel op, daarom het ons elke vier jaar ’n skrikkeljaar met 29 Februarie. Die as wys dwarsdeur die jaar steeds in dieselfde rigting in die ruimte.',
        'While it spins, the Earth also travels in an orbit around the Sun. One trip takes 365¼ days: that is one year. The extra quarter day adds up, so every four years we have a leap year with 29 February. Throughout the year the axis keeps pointing in the same direction in space.',
      ],
      { pic: 'world-map' },
    ),
    P(
      ['Hoekom is daar seisoene?', 'Why are there seasons?'],
      [
        'Omdat die as skeef is, leun die suidelike halfrond in Desember na die Son toe. Die Son staan hoër, sy strale val meer direk en die dae is langer: dit is somer. In Junie leun die suidelike halfrond weg: die Son staan laer, die dae is korter en dit is winter. Die seisoene kom van die kanteling, nie van die afstand na die Son nie.',
        'Because the axis is tilted, in December the southern hemisphere leans towards the Sun. The Sun stands higher, its rays fall more directly and the days are longer: it is summer. In June the southern hemisphere leans away: the Sun is lower, the days are shorter and it is winter. Seasons come from the tilt, not from the distance to the Sun.',
      ],
      {
        diagram: D(
          `<ellipse cx="200" cy="150" rx="130" ry="95" fill="none" stroke="#bbb" stroke-width="2" stroke-dasharray="5 5"/>
<circle cx="200" cy="150" r="32" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<g transform="translate(70 150)"><circle r="26" fill="#8cc4ee" stroke="#333" stroke-width="2"/><ellipse rx="26" ry="7" transform="rotate(23.5)" fill="none" stroke="#c0392b" stroke-width="2"/><line x1="-17" y1="40" x2="17" y2="-40" stroke="#333" stroke-width="3"/></g>
<g transform="translate(330 150)"><circle r="26" fill="#8cc4ee" stroke="#333" stroke-width="2"/><ellipse rx="26" ry="7" transform="rotate(23.5)" fill="none" stroke="#c0392b" stroke-width="2"/><line x1="-17" y1="40" x2="17" y2="-40" stroke="#333" stroke-width="3"/></g>`,
          [
            ['sun', 200, 150, ['Die Son', 'The Sun'], ['Die Son is in die middel van die wentelbaan.', 'The Sun is at the centre of the orbit.']],
            ['june', 70, 150, ['Aarde in Junie', 'Earth in June'], ['Die noordelike halfrond leun na die Son: dit is somer in die noorde en winter in Suid-Afrika.', 'The northern hemisphere leans towards the Sun: summer in the north and winter in South Africa.']],
            ['december', 330, 150, ['Aarde in Desember', 'Earth in December'], ['Die suidelike halfrond leun na die Son: somer in Suid-Afrika.', 'The southern hemisphere leans towards the Sun: summer in South Africa.']],
            ['axis', 347, 110, ['Die as', 'The axis'], ['Die as wys altyd in dieselfde rigting, ook as die Aarde om die Son beweeg.', 'The axis always points the same way, even as the Earth moves around the Sun.']],
            ['orbit', 200, 55, ['Wentelbaan', 'Orbit'], ['Die Aarde se pad om die Son, een rondte per jaar.', 'The Earth’s path around the Sun, one lap per year.']],
          ],
        ),
      },
    ),
    P(
      ['Seisoene in Suid-Afrika', 'Seasons in South Africa'],
      [
        'Daarom het ons Kersfees in die somer, terwyl dit in Engeland winter is. Op ongeveer 21 Junie is die kortste dag in Suid-Afrika (die wintersonstilstand) en op ongeveer 21 Desember die langste. Op ongeveer 21 Maart en 23 September is dag en nag ewe lank: dit is die nagewening (ekwinoks). In Kaapstad duur die langste dag omtrent 14 uur.',
        'That is why we have Christmas in summer, while it is winter in England. About 21 June is the shortest day in South Africa (the winter solstice) and about 21 December the longest. About 21 March and 23 September day and night are equally long: these are the equinoxes. In Cape Town the longest day lasts about 14 hours.',
      ],
      { pic: 'beach-with-umbrella', fun: ['Die Aarde is in vroeg Januarie die naaste aan die Son, en tog is dit dan somer by ons én winter in die noorde.', 'The Earth is closest to the Sun in early January, yet it is then summer for us and winter in the north.'] },
    ),
  ],
  asks: [
    A(1, ['Hoe lank neem een draai van die Aarde om sy as?', 'How long does one spin of the Earth on its axis take?'], ['24 uur', '24 hours'], [['12 uur', '12 hours'], ['7 dae', '7 days'], ['365 dae', '365 days']], ['Een draai is een dag.', 'One spin is one day.']),
    A(1, ['Hoekom het ons dag en nag?', 'Why do we have day and night?'], ['Die Aarde draai om sy as', 'The Earth spins on its axis'], [['Die Son gaan om die Aarde', 'The Sun goes around the Earth'], ['Die Maan blokkeer die Son', 'The Moon blocks the Sun'], ['Die Aarde beweeg nader en verder van die Son', 'The Earth moves closer to and farther from the Sun']], ['Ons plek draai afwisselend na en weg van die Son.', 'Our place turns alternately towards and away from the Sun.']),
    A(1, ['In watter rigting kom die Son op?', 'In which direction does the Sun rise?'], ['Oos', 'East'], [['Wes', 'West'], ['Noord', 'North'], ['Suid', 'South']], ['Die Aarde draai na die ooste.', 'The Earth spins towards the east.']),
    A(1, ['Watter seisoen is dit in Suid-Afrika in Desember?', 'Which season is it in South Africa in December?'], ['Somer', 'Summer'], [['Winter', 'Winter'], ['Herfs', 'Autumn'], ['Lente', 'Spring']], ['In Desember leun ons halfrond na die Son.', 'In December our hemisphere leans towards the Sun.']),
    A(2, ['Hoe lank neem een wentelbaan van die Aarde om die Son?', 'How long does one orbit of the Earth around the Sun take?'], ['Ongeveer 365 dae', 'About 365 days'], [['Presies 24 uur', 'Exactly 24 hours'], ['Omtrent 30 dae', 'Roughly 30 days'], ['Ongeveer 10 jaar', 'About 10 years']], ['Dit is een jaar.', 'This is one year.']),
    A(2, ['Met hoeveel grade is die Aarde se as gekantel?', 'By how many degrees is the Earth’s axis tilted?'], ['Ongeveer 23,5°', 'About 23.5°'], [['Presies 0°, geen kanteling', 'Exactly 0°, no tilt'], ['Ongeveer 45°, halfpad', 'About 45°, halfway'], ['Presies 90°, sywaarts', 'Exactly 90°, sideways']], ['Die kanteling veroorsaak die seisoene.', 'The tilt causes the seasons.']),
    A(2, ['Hoekom het ons elke vier jaar ’n skrikkeljaar?', 'Why do we have a leap year every four years?'], ['’n Jaar is 365¼ dae lank', 'A year is 365¼ days long'], [['Die Aarde draai elke vier jaar stadiger', 'The Earth spins slower every four years'], ['Die Maan voeg ’n dag by', 'The Moon adds a day'], ['Februarie het te min dae', 'February has too few days']], ['Vier kwart dae maak een ekstra dag.', 'Four quarter days make one extra day.']),
    A(2, ['Watter seisoen is dit in Suid-Afrika in Junie?', 'Which season is it in South Africa in June?'], ['Winter', 'Winter'], [['Somer', 'Summer'], ['Lente', 'Spring'], ['Dit is in alle seisoene dieselfde', 'It is the same in all seasons']], ['In Junie leun die suidelike halfrond weg van die Son.', 'In June the southern hemisphere leans away from the Sun.']),
    A(2, ['Wat is ’n ekwinoks (nagewening)?', 'What is an equinox?'], ['’n Dag waarop dag en nag ewe lank is', 'A day when day and night are equal'], [['Die langste dag van die jaar, in die somer', 'The longest day of the year, in summer'], ['Die dag wat die Maan die hele Son bedek', 'The day the Moon covers up the whole Sun'], ['Die dag wat die Aarde glad nie draai nie', 'The day the Earth does not spin at all']], ['Dit gebeur op ongeveer 21 Maart en 23 September.', 'It happens about 21 March and 23 September.']),
    A(2, ['Wat is die Aarde se as?', 'What is the Earth’s axis?'], ['’n Denkbeeldige lyn van pool tot pool', 'An imaginary line from pole to pole'], [['’n Lyn om die middel van die Aarde', 'A line around the middle of the Earth'], ['Die pad van die Aarde om die Son', 'The path of the Earth around the Sun'], ['’n Bergreeks by die Suidpool van die Aarde', 'A mountain range at the South Pole of Earth']], ['Die lyn om die middel is die ewenaar.', 'The line around the middle is the equator.']),
    A(3, ['Wat veroorsaak die seisoene?', 'What causes the seasons?'], ['Die kanteling van die Aarde se as', 'The tilt of the Earth’s axis'], [['Die Aarde se afstand van die Son', 'The Earth’s distance from the Sun'], ['Die draai van die Aarde om sy as', 'The spinning of the Earth on its axis'], ['Die verskillende fases van die Maan', 'The different phases of the Moon']], ['Die kanteling verander hoe direk sonlig ’n halfrond tref.', 'The tilt changes how directly sunlight strikes a hemisphere.']),
    A(3, ['In watter maand leun die suidelike halfrond die meeste na die Son?', 'In which month does the southern hemisphere lean most towards the Sun?'], ['Desember', 'December'], [['Junie', 'June'], ['Maart', 'March'], ['September', 'September']], ['Dan is dit somer in die suide.', 'Then it is summer in the south.']),
    A(3, ['Hoekom is dit in die somer warmer?', 'Why is it warmer in summer?'], ['Die Son staan hoër en die dae is langer', 'The Sun is higher and the days longer'], [['Die Aarde is veel nader aan die Son in die somer', 'The Earth is much closer to the Sun in summer'], ['Die Son self word warmer in die somer', 'The Sun itself becomes hotter in summer'], ['Die Aarde draai baie vinniger in die somer', 'The Earth spins much faster in summer']], ['Direkte strale en meer ure van sonlig verhit die grond.', 'Direct rays and more hours of sunlight heat the ground.']),
    A(3, ['Watter dag is die kortste in Suid-Afrika?', 'Which is the shortest day in South Africa?'], ['Ongeveer 21 Junie', 'About 21 June'], [['Ongeveer 21 Desember', 'About 21 December'], ['Ongeveer 21 Maart', 'About 21 March'], ['Ongeveer 1 Januarie', 'About 1 January']], ['Dit is die wintersonstilstand.', 'This is the winter solstice.']),
    A(3, ['Wat sou gebeur as die Aarde se as glad nie gekantel was nie?', 'What would happen if the Earth’s axis were not tilted at all?'], ['Daar sou geen regte seisoene wees nie', 'There would be no real seasons'], [['Dit sou oral altyd koue winter wees', 'It would always be winter everywhere'], ['Daar sou nêrens op Aarde ooit nag wees nie', 'There would be no night anywhere on Earth'], ['Die jaar sou baie korter as nou wees', 'The year would be a lot shorter than now']], ['Dan sou die Son se hoogte deur die jaar amper dieselfde bly.', 'Then the Sun’s height would stay almost the same all year.']),
    A(3, ['By die ewenaar draai die Aarde teen 1 670 km/h. Hoe ver beweeg ’n plek daar in 3 uur?', 'At the equator the Earth spins at 1 670 km/h. How far does a place there move in 3 hours?'], ['Ongeveer 5 000 km', 'About 5 000 km'], [['Ongeveer 500 km', 'About 500 km'], ['Ongeveer 1 670 km', 'About 1 670 km'], ['Ongeveer 50 000 km', 'About 50 000 km']], ['3 × 1 670 = 5 010 km.', '3 × 1 670 = 5 010 km.']),
    A(4, ['Die Aarde is in Januarie die naaste aan die Son. As afstand seisoene veroorsaak het, wat sou gebeur?', 'The Earth is closest to the Sun in January. If distance caused the seasons, what would happen?'], ['Dit sou in albei halfronde somer wees', 'It would be summer in both hemispheres'], [['Dit sou in albei halfronde terselfdertyd winter wees', 'It would be winter in both hemispheres at once'], ['Daar sou geen dag en nag op Aarde wees nie', 'There would be no day and night on Earth'], ['Die seisoene sou presies dieselfde bly as nou', 'The seasons would stay just as they are now']], ['In werklikheid is dit in Januarie winter in die noorde, so afstand is nie die oorsaak nie.', 'In reality it is winter in the north in January, so distance is not the cause.']),
    A(4, ['Hoekom lyk dit of die Son van oos na wes oor die lug beweeg?', 'Why does the Sun seem to move across the sky from east to west?'], ['Die Aarde draai na die ooste', 'The Earth spins towards the east'], [['Die Son wentel om die Aarde', 'The Sun orbits the Earth'], ['Die Aarde draai na die weste', 'The Earth spins towards the west'], ['Die wind stoot die Son', 'The wind pushes the Sun']], ['Ons draai self teen die Son verby, soos in ’n karrousel.', 'We ourselves turn past the Sun, like on a roundabout.']),
    A(4, ['’n Kalender van 365 dae sonder skrikkeljare is ná 8 jaar hoeveel dae agter die ware jaar?', 'A 365-day calendar with no leap years is how many days behind the true year after 8 years?'], ['2 dae', '2 days'], [['1 dag', '1 day'], ['8 dae', '8 days'], ['¼ dag', '¼ day']], ['8 × ¼ = 2 dae.', '8 × ¼ = 2 days.']),
    A(4, ['Die Suidpool leun van die Son af weg. Watter seisoen is dit in Durban?', 'The South Pole is leaning away from the Sun. Which season is it in Durban?'], ['Winter', 'Winter'], [['Somer', 'Summer'], ['Lente', 'Spring'], ['Dit hang van die tyd van die dag af', 'It depends on the time of day']], ['Leun weg beteken laer Son en korter dae.', 'Leaning away means a lower Sun and shorter days.']),
    A(4, ['Op Kersdag stuur ’n vriend in Kanada ’n foto van sneeu. Wat is die beste verklaring?', 'On Christmas Day a friend in Canada sends a photo of snow. What is the best explanation?'], ['Die noordelike halfrond leun in Desember weg', 'The northern hemisphere leans away in December'], [['Kanada is baie verder van die Son af as ons', 'Canada is far farther from the Sun than we are'], ['Kanada het glad nie ’n somer nie, net winters', 'Canada has no summer at all, only winters'], ['Die foto is verkeerd; dit sneeu net ooit in Julie', 'The photo is wrong; it only ever snows in July']], ['Die halfronde het teenoorgestelde seisoene.', 'The hemispheres have opposite seasons.']),
    A(5, ['As die Aarde dubbeld so vinnig om sy as sou draai (die wentelbaan dieselfde), hoe lank sou ’n dag wees?', 'If the Earth spun twice as fast (with the same orbit), how long would a day be?'], ['Ongeveer 12 uur', 'About 12 hours'], [['Ongeveer 48 uur', 'About 48 hours'], ['Ongeveer 24 uur', 'About 24 hours'], ['Ongeveer 6 uur', 'About 6 hours']], ['Twee keer so vinnig beteken die helfte van die tyd per draai.', 'Twice as fast means half the time per spin.']),
    A(5, ['Hoekom beweeg ’n plek by die ewenaar vinniger as ’n plek naby die Suidpool as die Aarde draai?', 'Why does a place at the equator move faster than a place near the South Pole as the Earth spins?'], ['Dit maak ’n groter sirkel in dieselfde 24 uur', 'It makes a bigger circle in the same 24 hours'], [['Die ewenaar is nader aan die Son as die pole', 'The equator is closer to the Sun than the poles'], ['By die pool is daar geen swaartekrag om dinge te hou nie', 'At the pole there is no gravity to hold things'], ['Die ewenaar is warmer, so die lug beweeg vinniger', 'The equator is warmer, so the air moves faster']], ['Almal draai in 24 uur, maar die sirkel by die ewenaar is die grootste.', 'Everyone turns in 24 hours, but the circle at the equator is the biggest.']),
    A(5, ['’n Planeet se as is baie meer gekantel as die Aarde s’n. Hoe sou sy seisoene vergelyk?', 'A planet’s axis is tilted much more than the Earth’s. How would its seasons compare?'], ['Hulle sou veel ekstremer wees', 'They would be much more extreme'], [['Hulle sou sagter wees, met minder verandering', 'They would be milder, with less change'], ['Hulle sou presies dieselfde as ons s’n wees', 'They would be exactly the same as ours'], ['Daar sou glad geen seisoene wees nie', 'There would be no seasons at all']], ['Groter kanteling beteken ’n groter verskil tussen somer- en wintersonhoogte.', 'A bigger tilt means a bigger difference between summer and winter Sun height.']),
  ],
};

const U4: Unit = {
  id: 'space-moon',
  title: B('Die Maan', 'The Moon'),
  blurb: B('Fases, krake en die getye: alles oor ons nabyste buurman.', 'Phases, craters and tides: all about our nearest neighbour.'),
  pic: 'full-moon',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Moon' }],
  pages: [
    P(
      ['Ons nabyste buurman', 'Our nearest neighbour'],
      [
        'Die Maan is die Aarde se natuurlike satelliet: ’n klipbal wat om ons wentel. Dit is omtrent ’n kwart so wyd soos die Aarde en 384 000 km van ons af, ongeveer 30 Aardes ver. Die Maan het geen eie lig nie; ons sien sonlig wat hy weerkaats. Hy wys altyd dieselfde kant na ons, die nabykant. Die ander kant is die agterkant.',
        'The Moon is the Earth’s natural satellite: a ball of rock that orbits us. It is about a quarter as wide as the Earth and 384 000 km away, about 30 Earths away. The Moon has no light of its own; we see sunlight that it reflects. It always shows us the same side, the near side. The other side is the far side.',
      ],
      { pic: 'full-moon', fun: ['Die agterkant kry net soveel sonlig as die nabykant. Dit is nie “donker” nie, ons sien dit net nooit van die Aarde af nie.', 'The far side gets just as much sunlight as the near side. It is not “dark”, we just never see it from Earth.'] },
    ),
    P(
      ['Krake en geen lug', 'Craters and no air'],
      [
        'Die Maan se oppervlak is vol krake: rondes kommetjies wat gemaak is toe rotse uit die ruimte daarteen gebots het. Op die Maan is amper geen lug nie. Daar is dus geen wind, reën of weer wat krake uitvee nie, en klein rotse verbrand nie voordat hulle tref nie. Sommige krake is miljarde jare oud. Sonder lug is dit ook uiters warm op die dagkant en baie koud in die nag.',
        'The Moon’s surface is full of craters: round bowls made when rocks from space crashed into it. The Moon has almost no air. So there is no wind, rain or weather to wipe craters away, and small rocks do not burn up before they hit. Some craters are billions of years old. Without air it is also extremely hot on the day side and very cold at night.',
      ],
      { pic: 'meteor' },
    ),
    P(
      ['Die fases van die Maan', 'The phases of the Moon'],
      [
        'Die Son verlig altyd die helfte van die Maan. Terwyl die Maan om die Aarde wentel, sien ons wisselende dele van die verligte helfte: die fases. Wanneer die Maan groei, is hy wassend; wanneer hy krimp, is hy afnemend. In die suidelike halfrond is die verligte kant van ’n wassende maan links. Die hele siklus neem 29½ dae.',
        'The Sun always lights up half of the Moon. As the Moon orbits the Earth, we see changing amounts of the lit half: the phases. When the Moon is growing it is waxing; when it is shrinking it is waning. In the southern hemisphere the lit side of a waxing Moon is on the left. The whole cycle takes 29½ days.',
      ],
      {
        diagram: D(
          `<circle cx="-15" cy="150" r="45" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<g stroke="#f2b134" stroke-width="3"><line x1="40" y1="100" x2="75" y2="100"/><line x1="40" y1="150" x2="70" y2="150"/><line x1="40" y1="200" x2="75" y2="200"/></g>
<circle cx="200" cy="150" r="105" fill="none" stroke="#bbb" stroke-width="2" stroke-dasharray="5 5"/>
<circle cx="200" cy="150" r="24" fill="#8cc4ee" stroke="#333" stroke-width="2"/><path d="M190 142 q10-8 18 2 q-2 12-12 10 q-8-4-6-12z" fill="#9fd48a"/>
<circle cx="95" cy="150" r="15" fill="#5b5f70" stroke="#333" stroke-width="2"/><path d="M95 135 a15 15 0 0 0 0 30 z" fill="#f6f0d0"/><circle cx="95" cy="150" r="15" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="126" cy="224" r="15" fill="#5b5f70" stroke="#333" stroke-width="2"/><path d="M126 209 a15 15 0 0 0 0 30 z" fill="#f6f0d0"/><circle cx="126" cy="224" r="15" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="255" r="15" fill="#5b5f70" stroke="#333" stroke-width="2"/><path d="M200 240 a15 15 0 0 0 0 30 z" fill="#f6f0d0"/><circle cx="200" cy="255" r="15" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="274" cy="224" r="15" fill="#5b5f70" stroke="#333" stroke-width="2"/><path d="M274 209 a15 15 0 0 0 0 30 z" fill="#f6f0d0"/><circle cx="274" cy="224" r="15" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="305" cy="150" r="15" fill="#5b5f70" stroke="#333" stroke-width="2"/><path d="M305 135 a15 15 0 0 0 0 30 z" fill="#f6f0d0"/><circle cx="305" cy="150" r="15" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="274" cy="76" r="15" fill="#5b5f70" stroke="#333" stroke-width="2"/><path d="M274 61 a15 15 0 0 0 0 30 z" fill="#f6f0d0"/><circle cx="274" cy="76" r="15" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="45" r="15" fill="#5b5f70" stroke="#333" stroke-width="2"/><path d="M200 30 a15 15 0 0 0 0 30 z" fill="#f6f0d0"/><circle cx="200" cy="45" r="15" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="126" cy="76" r="15" fill="#5b5f70" stroke="#333" stroke-width="2"/><path d="M126 61 a15 15 0 0 0 0 30 z" fill="#f6f0d0"/><circle cx="126" cy="76" r="15" fill="none" stroke="#333" stroke-width="2"/>`,
          [
            ['new', 95, 150, ['Nuwemaan', 'New Moon'], ['Die Maan is tussen die Aarde en die Son; die verligte kant wys weg van ons.', 'The Moon is between Earth and Sun; the lit side faces away from us.']],
            ['waxcres', 126, 224, ['Wassende sekelmaan', 'Waxing crescent'], ['’n Dun, groeiende sekel; links verlig in die suide.', 'A thin, growing crescent; lit on the left in the south.']],
            ['firstq', 200, 255, ['Eerste kwartier', 'First quarter'], ['’n Kwart van die siklus is verby; ons sien die helfte van die skyf verlig.', 'A quarter of the cycle has passed; we see half the disc lit.']],
            ['waxgib', 274, 224, ['Wassende bolmaan', 'Waxing gibbous'], ['Meer as die helfte is verlig en dit groei nog.', 'More than half is lit and it is still growing.']],
            ['full', 305, 150, ['Volmaan', 'Full Moon'], ['Die Aarde is tussen die Son en Maan; die hele skyf is verlig.', 'The Earth is between Sun and Moon; the whole disc is lit.']],
            ['wangib', 274, 76, ['Afnemende bolmaan', 'Waning gibbous'], ['Meer as die helfte is verlig, maar dit krimp.', 'More than half is lit, but it is shrinking.']],
            ['lastq', 200, 45, ['Laaste kwartier', 'Last quarter'], ['Weer ’n halwe skyf, nou aan die ander kant verlig.', 'Half a disc again, now lit on the other side.']],
            ['wancres', 126, 76, ['Afnemende sekelmaan', 'Waning crescent'], ['’n Dun sekel wat verdwyn; regs verlig in die suide.', 'A thin crescent that is fading; lit on the right in the south.']],
          ],
        ),
        fun: ['Een siklus van fases neem 29,5 dae, twee dae langer as een wentelbaan (27,3 dae), want die Aarde beweeg intussen om die Son.', 'One cycle of phases takes 29.5 days, two days longer than one orbit (27.3 days), because the Earth moves around the Sun meanwhile.'],
      },
    ),
    P(
      ['Getye', 'Tides'],
      [
        'Die Maan se swaartekrag trek aan die Aarde, veral aan die see. Dit laat die seewater op twee plekke opswel, so ons het gewoonlik twee hoogwaters en twee laagwaters elke dag, ongeveer 12 uur en 25 minute uitmekaar. By nuwemaan en volmaan staan die Son en Maan in ’n lyn en is die getye die grootste (springgety). By die kwartiere is hulle kleiner (dooigety).',
        'The Moon’s gravity pulls on the Earth, especially on the sea. This makes the sea water bulge in two places, so we usually have two high tides and two low tides each day, about 12 hours and 25 minutes apart. At new Moon and full Moon the Sun and Moon line up and the tides are biggest (spring tides). At the quarters they are smaller (neap tides).',
      ],
      { pic: 'water-wave', fun: ['Rotspoele aan die Kaapse kus kan jy die veiligste en beste by laagwater verken.', 'Rock pools on the Cape coast are best and safest to explore at low tide.'] },
    ),
    P(
      ['Besoek aan die Maan', 'Visiting the Moon'],
      [
        'In 1969 het Neil Armstrong en Buzz Aldrin op die Maan geloop. In totaal het 12 mense daar gewandel. Die reis het omtrent drie dae geneem. Op die Maan is die swaartekrag net ongeveer ’n sesde van die Aarde se swaartekrag, daarom kon die ruimtevaarders hoog spring. Een dag daar duur so lank as ’n maand: omtrent twee weke lig en twee weke donker.',
        'In 1969 Neil Armstrong and Buzz Aldrin walked on the Moon. In total 12 people have walked there. The journey took about three days. On the Moon gravity is only about one sixth of the Earth’s gravity, so the astronauts could jump high. One day there lasts about a month: roughly two weeks of light and two weeks of dark.',
      ],
      { pic: 'astronaut', fun: ['Voetspore op die Maan kan miljoene jare bly, omdat daar geen wind is nie.', 'Footprints on the Moon can last millions of years, because there is no wind.'] },
    ),
  ],
  asks: [
    A(1, ['Wat is die Maan?', 'What is the Moon?'], ['Die Aarde se natuurlike satelliet', 'Earth’s natural satellite'], [['’n Klein ster wat naby die Aarde is', 'A small star close to the Earth'], ['’n Klein planeet wat om die Son wentel', 'A small planet that orbits the Sun'], ['’n Komeet wat gereeld by die Aarde verbykom', 'A comet that visits the Earth often']], ['Dit wentel om die Aarde.', 'It orbits the Earth.']),
    A(1, ['Maak die Maan sy eie lig?', 'Does the Moon make its own light?'], ['Nee, hy weerkaats sonlig', 'No, it reflects sunlight'], [['Ja, soos ’n ster', 'Yes, like a star'], ['Ja, maar net met volmaan', 'Yes, but only at full Moon'], ['Nee, hy weerkaats lig van die Aarde se stede', 'No, it reflects light from the Earth’s cities']], ['Ons sien die Son se lig wat van die Maan af terugkaats.', 'We see the Sun’s light bouncing off the Moon.']),
    A(1, ['Wat het die krake op die Maan gemaak?', 'What made the craters on the Moon?'], ['Rotse uit die ruimte wat daarteen bots', 'Rocks from space crashing into it'], [['Vulkane wat water en ys uitspuit', 'Volcanoes spraying water and ice'], ['Die seewater van die getye wat inspoel', 'The sea water of the tides washing in'], ['Reën wat die rots stadig uitgekalf het', 'Rain that slowly carved the rock']], ['Botsings van asteroïdes en ander rotse.', 'Collisions with asteroids and other rocks.']),
    A(1, ['Hoe word die Maan genoem wanneer ons die hele skyf verlig sien?', 'What is the Moon called when we see the whole disc lit?'], ['Volmaan', 'Full Moon'], [['Nuwemaan', 'New Moon'], ['Eerste kwartier', 'First quarter'], ['Sekelmaan', 'Crescent']], ['By volmaan is die Aarde tussen die Son en die Maan.', 'At full Moon the Earth is between the Sun and the Moon.']),
    A(2, ['Watter fase kom net ná nuwemaan?', 'Which phase comes just after new Moon?'], ['Wassende sekelmaan', 'Waxing crescent'], [['Volmaan', 'Full Moon'], ['Afnemende sekelmaan', 'Waning crescent'], ['Laaste kwartier', 'Last quarter']], ['Eers begin die Maan te groei as ’n dun sekel.', 'First the Moon begins to grow as a thin crescent.']),
    A(2, ['Wat beteken “wassend” vir die Maan?', 'What does “waxing” mean for the Moon?'], ['Die verligte deel groei', 'The lit part is growing'], [['Die verligte deel word kleiner', 'The lit part is getting smaller'], ['Die Maan beweeg weg van die Aarde', 'The Moon is moving away from the Earth'], ['Die Maan is agter wolke', 'The Moon is behind clouds']], ['Wassend is groeiend; afnemend is krimpend.', 'Waxing is growing; waning is shrinking.']),
    A(2, ['Hoeveel hoogwaters is daar gewoonlik elke dag?', 'How many high tides are there usually each day?'], ['Twee', 'Two'], [['Een', 'One'], ['Vier', 'Four'], ['Twaalf', 'Twelve']], ['Die see swel op twee plekke op.', 'The sea bulges in two places.']),
    A(2, ['Hoekom sien ons altyd dieselfde kant van die Maan?', 'Why do we always see the same side of the Moon?'], ['Hy draai een keer per baan om sy as', 'It turns once on its axis per orbit'], [['Hy draai glad nie om sy eie as nie', 'It does not turn on its axis at all'], ['Die ander kant is altyd donker en koud', 'The other side is always dark and cold'], ['Die Aarde hou die agterkant van die Maan vas', 'The Earth holds the back side of it still']], ['Sy draai en wentelbaan duur ewe lank.', 'Its spin and its orbit take equally long.']),
    A(2, ['Hoeveel mense het al op die Maan geloop?', 'How many people have walked on the Moon?'], ['12', '12'], [['2', '2'], ['100', '100'], ['1', '1']], ['Twaalf ruimtevaarders het tussen 1969 en 1972 daar geloop.', 'Twelve astronauts walked there between 1969 and 1972.']),
    A(2, ['Hoe sterk is die Maan se swaartekrag vergeleke met die Aarde s’n?', 'How strong is the Moon’s gravity compared with the Earth’s?'], ['Ongeveer ’n sesde', 'About one sixth'], [['Dieselfde', 'The same'], ['Ongeveer ses keer sterker', 'About six times stronger'], ['Daar is geen swaartekrag nie', 'There is no gravity']], ['Daarom spring ruimtevaarders daar so hoog.', 'That is why astronauts jump so high there.']),
    A(3, ['Hoekom bly krake op die Maan so lank?', 'Why do craters last so long on the Moon?'], ['Geen wind of reën kan hulle uitvee nie', 'There is no wind or rain to wipe them away'], [['Die Maan is gemaak van baie harde diamant', 'The Moon is made of very hard diamond'], ['Die Maan hernu sy krake aanhoudend self', 'The Moon is always renewing its craters'], ['Krake vul met water wat hulle diep en vas hou', 'Craters fill with water that keeps them deep']], ['Sonder lug en weer verander die oppervlak amper nie.', 'Without air and weather the surface hardly changes.']),
    A(3, ['Hoekom sien ons fases van die Maan?', 'Why do we see phases of the Moon?'], ['Ons sien verskillende dele van sy verligte helfte', 'We see different parts of its lit half'], [['Die Aarde se skaduwee bedek hom elke maand', 'The Earth’s shadow covers it every month'], ['Hy verander elke maand regtig van vorm', 'It really changes its shape every month'], ['Wolke in die ruimte bedek elke nag ’n deel van hom', 'Clouds in space cover part of it each night']], ['Die helfte is altyd verlig; ons hoek verander.', 'Half is always lit; our viewing angle changes.']),
    A(3, ['Wat veroorsaak getye?', 'What causes the tides?'], ['Die Maan se swaartekrag wat die see trek', 'The Moon’s gravity pulling on the sea'], [['Sterk wind wat heeldag oor die see waai', 'Strong wind blowing across the sea'], ['Die Aarde se wentelbaan om die Son elke jaar', 'The Earth’s orbit around the Sun each year'], ['Rivierwater wat heeldag in die see vloei', 'River water flowing into the sea all day']], ['Die trek laat die see opswel.', 'The pull makes the sea bulge.']),
    A(3, ['Wanneer is die getye die grootste (springgety)?', 'When are the tides biggest (spring tides)?'], ['By nuwemaan en volmaan', 'At new Moon and full Moon'], [['By die kwartiere', 'At the quarters'], ['Net in die winter', 'Only in winter'], ['Net in die middel van die dag', 'Only in the middle of the day']], ['Dan trek die Son en Maan in ’n lyn saam.', 'Then the Sun and Moon pull in a line together.']),
    A(3, ['Hoekom is dit so warm in die dag en so koud in die nag op die Maan?', 'Why is the Moon so hot by day and so cold at night?'], ['Amper geen lug om die hitte vas te hou nie', 'There is almost no air to hold the heat'], [['Hy draai te vinnig om behoorlik warm te word', 'It spins too fast to warm up properly'], ['Die Maan is van ys en koue rots gemaak', 'The Moon is made of ice and cold rock'], ['Die Son skyn elke dag net ’n bietjie op hom', 'The Sun shines on it only a little each day']], ['Lug werk soos ’n kombers wat temperature gelyk hou.', 'Air works like a blanket that evens out temperatures.']),
    A(3, ['Wat is die “agterkant” van die Maan?', 'What is the “far side” of the Moon?'], ['Die kant wat ons nooit kan sien nie', 'The side we never see from Earth'], [['Die kant wat altyd in die donker is', 'The side that is always in darkness'], ['Die kant wat glad geen krake het nie', 'The side that has no craters at all'], ['Die kant wat net met volmaan verlig word', 'The side that is lit only at full Moon']], ['Dit kry net soveel sonlig as die nabykant.', 'It gets just as much sunlight as the near side.']),
    A(4, ['In Kaapstad sien jy ’n dun sekelmaan met die verligte kant links. Wat is dit?', 'In Cape Town you see a thin crescent Moon lit on the left. What is it?'], ['’n Wassende sekelmaan', 'A waxing crescent'], [['’n Afnemende sekelmaan', 'A waning crescent'], ['’n Volle, ronde maan', 'A full, round Moon'], ['’n Nuwe, onsigbare maan', 'A new, invisible Moon']], ['In die suide is die wassende maan links verlig.', 'In the south the waxing Moon is lit on the left.']),
    A(4, ['Die Maan is 384 000 km weg en die Aarde 12 700 km wyd. Ongeveer hoeveel Aardes pas in die gaping?', 'The Moon is 384 000 km away and the Earth is 12 700 km wide. About how many Earths fit in the gap?'], ['Ongeveer 30', 'About 30'], [['Ongeveer 3', 'About 3'], ['Ongeveer 300', 'About 300'], ['Ongeveer 3 000', 'About 3 000']], ['384 000 ÷ 12 700 is ongeveer 30.', '384 000 ÷ 12 700 is about 30.']),
    A(4, ['’n Kar ry teen 100 km/h sonder stop na die Maan (384 000 km). Hoe lank neem dit ongeveer?', 'A car drives non-stop at 100 km/h to the Moon (384 000 km). About how long would it take?'], ['Ongeveer 5 maande', 'About 5 months'], [['Ongeveer 5 dae of so', 'About 5 days or so'], ['Ongeveer 5 weke of so', 'About 5 weeks or so'], ['Ongeveer 5 jaar of so', 'About 5 years or so']], ['384 000 ÷ 100 = 3 840 uur, en dit is ongeveer 160 dae.', '384 000 ÷ 100 = 3 840 hours, which is about 160 days.']),
    A(4, ['Dit is hoogwater om 06:00 in Durban. Wanneer is die volgende hoogwater ongeveer?', 'It is high tide at 06:00 in Durban. About when is the next high tide?'], ['Omtrent 18:25', 'About 18:25'], [['Omtrent 12:25', 'About 12:25'], ['Omtrent 09:00', 'About 09:00'], ['Omtrent 06:25 die volgende dag', 'About 06:25 the next day']], ['Hoogwaters is omtrent 12 uur 25 min uitmekaar: 06:00 + 12:25.', 'High tides are about 12 h 25 min apart: 06:00 + 12:25.']),
    A(4, ['Hoekom word die “eerste kwartier” so genoem, al sien ons die helfte van die skyf verlig?', 'Why is it called “first quarter” although we see half the disc lit?'], ['Die Maan is ’n kwart deur sy siklus', 'The Moon is a quarter through its cycle'], [['Net ’n kwart van die Maan se gesig is verlig', 'Only a quarter of the Moon’s face is lit up'], ['Die Maan is ’n kwart so groot soos gewoonlik', 'The Moon is a quarter of its normal size'], ['Dit gebeur elke dag van die maand om 15:00', 'It happens at 15:00 every day of the month']], ['Die helfte van die skyf is sigbaar verlig, maar die siklus is ’n kwart ver.', 'Half the disc looks lit, but the cycle is a quarter done.']),
    A(5, ['Die Maan wentel in 27,3 dae om die Aarde, maar sy fases herhaal elke 29,5 dae. Hoekom?', 'The Moon orbits Earth in 27.3 days, yet its phases repeat every 29.5 days. Why?'], ['Die Aarde beweeg intussen ook om die Son', 'The Earth also moves round the Sun meanwhile'], [['Die Maan word stadiger elke keer naby volmaan', 'The Moon slows down every time near full Moon'], ['Die Maan draai nie gelyk op sy pad rond nie', 'The Moon does not turn evenly on its way round'], ['Die getye vertraag die fases ’n bietjie', 'The tides slow down the phases a little']], ['Die Maan moet nog ’n bietjie verder gaan om weer dieselfde hoek met die Son te kry.', 'The Moon must go a little farther to line up with the Sun again.']),
    A(5, ['Dit is volmaan op die Aarde. Hoe sou ’n ruimtevaarder op die nabykant van die Maan die Aarde sien?', 'It is full Moon on Earth. How would an astronaut on the Moon’s near side see the Earth?', ], ['As ’n “nuwe Aarde”, donker aan sy kant', 'As a “new Earth”, dark on his side'], [['As ’n volle, helder Aarde, heeltemal verlig', 'As a full, bright Earth lit all over'], ['As ’n dun sekel wat aan een kant verlig is', 'As a thin crescent lit on one side'], ['Hy sou die Aarde van daar glad nie sien nie', 'He would not see the Earth at all from there']], ['Die Aarde is dan tussen die Son en die Maan, dus is die Aarde se verligte kant van die Maan af weg.', 'The Earth is then between the Sun and the Moon, so the Earth’s lit side faces away from the Moon.']),
    A(5, ['’n Leerder spring 40 cm hoog op die Aarde. Ongeveer hoe hoog op die Maan (swaartekrag ’n sesde)?', 'A learner jumps 40 cm high on Earth. About how high on the Moon (gravity one sixth)?'], ['Omtrent 2,4 m', 'About 2.4 m'], [['Omtrent 7 cm', 'About 7 cm'], ['Omtrent 40 cm', 'About 40 cm'], ['Omtrent 24 m', 'About 24 m']], ['Met ’n sesde van die swaartekrag spring jy omtrent 6 × so hoog.', 'With one sixth of the gravity you jump about 6 × as high.']),
  ],
};

const U5: Unit = {
  id: 'space-eclipses',
  title: B('Verduisterings', 'Eclipses'),
  blurb: B('Wanneer die dag donker word en die Maan rooi word.', 'When day turns dark and the Moon turns red.'),
  pic: 'new-moon',
  ages: ['9-11'],
  pages: [
    P(
      ['Skaduwees in die ruimte', 'Shadows in space'],
      [
        'Alles in die ruimte werp ’n skaduwee. ’n Verduistering gebeur wanneer die Son, die Aarde en die Maan in ’n lyn kom en een in die skaduwee van ’n ander beweeg. Die kernskaduwee, waar alle lig geblokkeer word, heet die umbra. Die ligter rand daaromheen is die penumbra, waar net ’n deel van die lig geblokkeer word.',
        'Everything in space casts a shadow. An eclipse happens when the Sun, Earth and Moon line up and one moves into the shadow of another. The dark core of a shadow, where all the light is blocked, is called the umbra. The lighter edge around it is the penumbra, where only some of the light is blocked.',
      ],
      { pic: 'new-moon-face' },
    ),
    P(
      ['Sonsverduistering', 'Solar eclipse'],
      [
        'By ’n sonsverduistering is die Maan tussen die Son en die Aarde: dit is nuwemaan. Die Son is 400 keer so wyd as die Maan, maar ook 400 keer verder, daarom lyk hulle in die lug ewe groot. Waar die umbra val, sien mense ’n totale verduistering: die dag word donker en die korona skyn. Die umbra is smal; elders sien mense ’n gedeeltelike verduistering.',
        'In a solar eclipse the Moon is between the Sun and the Earth: it is new Moon. The Sun is 400 times as wide as the Moon, but also 400 times farther, so they look equally big in the sky. Where the umbra falls, people see a total eclipse: the day turns dark and the corona shines. The umbra is narrow; elsewhere people see a partial eclipse.',
      ],
      {
        diagram: D(
          `<circle cx="45" cy="150" r="40" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<polygon points="85,112 322,120 322,180 85,188" fill="#fff3b0" opacity="0.7"/>
<polygon points="250,140 322,100 322,200 250,160" fill="#9aa0b4" opacity="0.7"/>
<polygon points="250,141 322,150 250,159" fill="#2f3b5c"/>
<circle cx="250" cy="150" r="10" fill="#8d8d99" stroke="#333" stroke-width="2"/>
<circle cx="350" cy="150" r="28" fill="#8cc4ee" stroke="#333" stroke-width="2"/>
<path d="M335 135 q12-8 22 2 q-2 14-14 12 q-10-4-8-14z" fill="#9fd48a"/>`,
          [
            ['sun', 45, 150, ['Die Son', 'The Sun'], ['Die lig kom van die Son.', 'The light comes from the Sun.']],
            ['moon', 250, 150, ['Die Maan', 'The Moon'], ['Dit is nuwemaan: die Maan is tussen die Son en die Aarde.', 'It is new Moon: the Moon is between the Sun and the Earth.']],
            ['umbra', 295, 150, ['Umbra', 'Umbra'], ['Die donker kernskaduwee. Wie hier staan, sien ’n totale verduistering.', 'The dark core of the shadow. Anyone standing here sees a total eclipse.']],
            ['penumbra', 300, 125, ['Penumbra', 'Penumbra'], ['Die ligter skaduwee. Wie hier staan, sien ’n gedeeltelike verduistering.', 'The lighter shadow. Anyone standing here sees a partial eclipse.']],
            ['earth', 350, 150, ['Die Aarde', 'The Earth'], ['Net ’n klein kolletjie van die Aarde lê in die umbra.', 'Only a small spot of the Earth lies in the umbra.']],
          ],
        ),
        fun: ['’n Totale sonsverduistering duur op een plek hoogstens ongeveer 7½ minute.', 'A total solar eclipse lasts at most about 7½ minutes in one place.'],
      },
    ),
    P(
      ['Maansverduistering', 'Lunar eclipse'],
      [
        'By ’n maansverduistering is die Aarde tussen die Son en die Maan: dit is volmaan. Die Maan beweeg in die Aarde se skaduwee. Die skaduwee is baie groter as die Maan, daarom kan ’n totale maansverduistering ’n paar uur duur. Die Maan word nie swart nie, maar koperrooi, omdat die Aarde se atmosfeer rooi lig na die Maan toe buig. Dit is veilig om met die blote oog te kyk.',
        'In a lunar eclipse the Earth is between the Sun and the Moon: it is full Moon. The Moon moves into the Earth’s shadow. The shadow is much bigger than the Moon, so a total lunar eclipse can last a few hours. The Moon does not turn black but coppery red, because the Earth’s atmosphere bends red light towards the Moon. It is safe to watch with the naked eye.',
      ],
      { pic: 'full-moon', fun: ['Enigeen wat die Maan sien, kan die maansverduistering sien: dus die hele nagkant van die Aarde.', 'Anyone who can see the Moon can see the lunar eclipse: that is the whole night side of the Earth.'] },
    ),
    P(
      ['Hoekom nie elke maand nie?', 'Why not every month?'],
      [
        'Die Maan is elke maand een keer nuwemaan en een keer volmaan, maar daar is nie elke keer ’n verduistering nie. Die Maan se wentelbaan is ongeveer 5° gekantel teenoor die Aarde se wentelbaan om die Son. Gewoonlik gaan die Maan dus bo of onder die skaduwee verby. ’n Verduistering gebeur net as nuwemaan of volmaan naby die kruispunte van die twee wentelbane val.',
        'Every month the Moon is once new and once full, but there is not an eclipse every time. The Moon’s orbit is tilted by about 5° compared with the Earth’s orbit around the Sun. So the Moon usually passes above or below the shadow. An eclipse happens only if new Moon or full Moon falls near the crossing points of the two orbits.',
      ],
      {
        diagram: D(
          `<circle cx="10" cy="150" r="45" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<line x1="58" y1="150" x2="400" y2="150" stroke="#bbb" stroke-width="2" stroke-dasharray="5 5"/>
<polygon points="264,138 400,134 400,166 264,162" fill="#9aa0b4" opacity="0.7"/>
<ellipse cx="250" cy="150" rx="110" ry="14" transform="rotate(-14 250 150)" fill="none" stroke="#7b6fd6" stroke-width="2.5"/>
<circle cx="250" cy="150" r="14" fill="#8cc4ee" stroke="#333" stroke-width="2"/>
<circle cx="357" cy="123" r="9" fill="#e8e8ee" stroke="#333" stroke-width="2"/>
<circle cx="143" cy="177" r="9" fill="#8d8d99" stroke="#333" stroke-width="2"/>`,
          [
            ['sun', 10, 150, ['Die Son', 'The Sun'], ['Die Son en die Aarde lê op dieselfde vlak.', 'The Sun and Earth lie on the same level.']],
            ['earth', 250, 150, ['Die Aarde', 'The Earth'], ['Sy skaduwee strek reguit weg van die Son.', 'Its shadow stretches straight away from the Sun.']],
            ['shadow', 330, 150, ['Aarde se skaduwee', 'Earth’s shadow'], ['Die Maan moet hierin ingaan vir ’n maansverduistering.', 'The Moon must enter this for a lunar eclipse.']],
            ['orbit', 305, 135, ['Maan se wentelbaan', 'Moon’s orbit'], ['Dit is gekantel, so die Maan is gewoonlik bo of onder die lyn.', 'It is tilted, so the Moon is usually above or below the line.']],
            ['fullmoon', 357, 123, ['Volmaan bo die skaduwee', 'Full Moon above the shadow'], ['Die Maan gaan bo die skaduwee verby: geen verduistering nie.', 'The Moon passes above the shadow: no eclipse.']],
            ['newmoon', 143, 177, ['Nuwemaan onder die lyn', 'New Moon below the line'], ['Die Maan gaan onder die Son-Aarde-lyn verby: geen sonsverduistering nie.', 'The Moon passes below the Sun–Earth line: no solar eclipse.']],
          ],
        ),
      },
    ),
  ],
  asks: [
    A(1, ['Watter maanfase is dit tydens ’n sonsverduistering?', 'Which Moon phase is it during a solar eclipse?'], ['Nuwemaan', 'New Moon'], [['Volmaan', 'Full Moon'], ['Eerste kwartier', 'First quarter'], ['Laaste kwartier', 'Last quarter']], ['Die Maan is tussen die Son en die Aarde.', 'The Moon is between the Sun and the Earth.']),
    A(1, ['Watter maanfase is dit tydens ’n maansverduistering?', 'Which Moon phase is it during a lunar eclipse?'], ['Volmaan', 'Full Moon'], [['Nuwemaan', 'New Moon'], ['Sekelmaan', 'Crescent'], ['Eerste kwartier', 'First quarter']], ['Die Aarde is tussen die Son en die Maan.', 'The Earth is between the Sun and the Moon.']),
    A(1, ['Wat blokkeer die Son se lig tydens ’n sonsverduistering?', 'What blocks the Sun’s light during a solar eclipse?'], ['Die Maan', 'The Moon'], [['Die Aarde', 'The Earth'], ['Wolke', 'Clouds'], ['Venus', 'Venus']], ['Die Maan beweeg voor die Son in.', 'The Moon moves in front of the Sun.']),
    A(1, ['Hoe kyk jy veilig na ’n sonsverduistering?', 'How do you watch a solar eclipse safely?'], ['Met spesiale verduisteringsbrille', 'With special eclipse-viewing glasses'], [['Met ’n gewone, donker sonbril op', 'With ordinary dark sunglasses on'], ['Deur ’n verkyker, maar net kortliks', 'Through binoculars, but only briefly'], ['Met jou oë byna toe vir ’n paar sekondes', 'With your eyes almost closed for a moment']], ['Gewone sonbrille beskerm nie genoeg nie.', 'Ordinary sunglasses do not protect enough.']),
    A(2, ['By watter verduistering is dit veilig om met die blote oog te kyk?', 'Which eclipse is it safe to watch with the naked eye?'], ['’n Maansverduistering', 'A lunar eclipse'], [['’n Totale sonsverduistering by die begin', 'The beginning of a total solar eclipse'], ['’n Gedeeltelike sonsverduistering', 'A partial solar eclipse'], ['Albei soorte verduisterings', 'Both kinds of eclipse']], ['By ’n maansverduistering kyk jy na die dowwe Maan, nie na die Son nie.', 'In a lunar eclipse you look at the dim Moon, not at the Sun.']),
    A(2, ['Wat is die umbra?', 'What is the umbra?'], ['Die donker kern van ’n skaduwee', 'The dark core of a shadow'], [['Die Son se buitenste atmosfeer', 'The Sun’s outer atmosphere'], ['’n Ring om die Maan', 'A ring around the Moon'], ['Die ligter rand van ’n skaduwee', 'The lighter edge of a shadow']], ['In die umbra word al die lig geblokkeer.', 'In the umbra all the light is blocked.']),
    A(2, ['Wat sien mense wat in die penumbra van die Maan se skaduwee staan?', 'What do people standing in the penumbra of the Moon’s shadow see?'], ['’n Gedeeltelike sonsverduistering', 'A partial solar eclipse'], [['’n Heeltemal totale sonsverduistering', 'A completely total solar eclipse'], ['’n Maansverduistering met ’n donker Maan', 'A lunar eclipse with a dark Moon'], ['Niks ongewoons nie, net gewone lig', 'Nothing unusual, just ordinary light']], ['Net ’n deel van die Son word bedek.', 'Only part of the Sun is covered.']),
    A(2, ['Hoekom lyk die Maan en die Son in die lug ewe groot?', 'Why do the Moon and the Sun look equally big in the sky?'], ['Die Son is 400× wyer, maar 400× verder', 'The Sun is 400× wider but 400× farther'], [['Hulle is in die ruimte werklik ewe groot', 'They are really equally large in space'], ['Die Maan is eintlik groter as die Son', 'The Moon is actually bigger than the Sun'], ['Die Son is baie naby aan die Maan in die ruimte', 'The Sun is very close to the Moon in space']], ['Die verhoudings kanselleer mekaar uit.', 'The two ratios cancel each other out.']),
    A(2, ['Wat sien ons rondom die donker Maan tydens ’n totale sonsverduistering?', 'What do we see around the dark Moon during a total solar eclipse?'], ['Die Son se korona', 'The Sun’s corona'], [['Die Son se kern', 'The Sun’s core'], ['Sonvlekke as groot gate', 'Sunspots as big holes'], ['Die Maan se krake as ligte', 'The Moon’s craters as lights']], ['Die korona is anders te dof om te sien.', 'The corona is otherwise too faint to see.']),
    A(2, ['Met hoeveel grade is die Maan se wentelbaan gekantel?', 'By about how many degrees is the Moon’s orbit tilted?'], ['Ongeveer 5°', 'About 5°'], [['Ongeveer 0°', 'About 0°'], ['Ongeveer 23,5°', 'About 23.5°'], ['Ongeveer 90°', 'About 90°']], ['Dit is ’n klein kanteling, maar genoeg om verduisterings skaars te maak.', 'It is a small tilt, but enough to make eclipses rare.']),
    A(3, ['Hoekom word die Maan koperrooi tydens ’n totale maansverduistering?', 'Why does the Moon turn coppery red during a total lunar eclipse?'], ['Die Aarde se atmosfeer buig rooi lig daarheen', 'Earth’s atmosphere bends red light to it'], [['Die Maan word baie warm en gloei rooi', 'The Moon gets very hot and glows red'], ['Die Son verander tydens die verduistering van kleur', 'The Sun changes colour during the eclipse'], ['Rooi stof uit die ruimte val op die Maan', 'Red dust from space falls onto the Moon']], ['Dieselfde atmosfeer maak die lug by sonsondergang rooi.', 'The same atmosphere makes the sky red at sunset.']),
    A(3, ['Hoekom is daar nie elke maand ’n sonsverduistering nie?', 'Why is there not a solar eclipse every month?'], ['Die gekantelde baan laat die skaduwee ons misloop', 'The tilted orbit makes the shadow miss the Earth'], [['Die Maan is soms te ver weg om die hele Son te bedek', 'The Moon is sometimes too far away to cover the Sun'], ['Die Maan is net een keer elke jaar nuwemaan', 'The Moon is a new Moon only once every year'], ['Wolke keer dat die verduistering gesien word', 'Clouds stop the eclipse from being seen']], ['Die Maan gaan meestal bo of onder die Son-Aarde-lyn verby.', 'The Moon usually passes above or below the Sun–Earth line.']),
    A(3, ['Hoekom sien net mense in ’n smal strook ’n totale sonsverduistering?', 'Why do only people in a narrow strip see a total solar eclipse?'], ['Die Maan se umbra is klein by die Aarde', 'The Moon’s umbra is small on Earth'], [['Wolke dek altyd die res van die Aarde af', 'Clouds always cover the rest of the Earth'], ['Die Son is net van een kant van die Aarde sigbaar', 'The Sun is visible from only one side of Earth'], ['Die Aarde draai te vinnig vir mense om dit te sien', 'The Earth spins too fast for people to see it']], ['Die Maan is klein, dus is sy kernskaduwee ook klein.', 'The Moon is small, so its core shadow is small too.']),
    A(3, ['Wie kan ’n totale maansverduistering sien?', 'Who can see a total lunar eclipse?'], ['Almal op die nagkant van Aarde', 'Everyone on the night side of Earth'], [['Net mense wat op die ewenaar woon', 'Only people who live on the equator'], ['Net mense in ’n smal strook van die Aarde', 'Only people in a narrow strip of the Earth'], ['Net mense wat goeie teleskope besit', 'Only people who own good telescopes']], ['Enigeen wat die Maan kan sien, sien die verduistering.', 'Anyone who can see the Moon sees the eclipse.']),
    A(3, ['Hoekom duur ’n totale maansverduistering uren, maar ’n totale sonsverduistering net minute?', 'Why does a total lunar eclipse last hours, but a total solar eclipse only minutes?'], ['Die Aarde werp ’n baie groter skaduwee', 'The Earth casts a much bigger shadow'], [['Die Maan beweeg stadiger as die Aarde doen', 'The Moon moves more slowly than the Earth does'], ['Die Son skyn snags minder helder as bedags', 'The Sun shines less brightly at night than by day'], ['Die Aarde draai vinniger as die Maan doen', 'The Earth spins much faster than the Moon does']], ['Dit neem lank om oor ’n groot skaduwee te beweeg.', 'It takes long to cross a big shadow.']),
    A(3, ['Wat gebeur by ’n ringvormige verduistering (annular)?', 'What happens in an annular eclipse?'], ['Die Maan is te klein om die hele Son te bedek', 'The Moon is too small to cover the whole Sun'], [['Die Maan is te naby en bedek die hele lug', 'The Moon is too close and covers the whole sky'], ['Die Aarde se skaduwee vorm ’n ring op die Maan', 'The Earth’s shadow forms a ring on the Moon'], ['Die Son krimp tydelik vir ’n paar minute', 'The Sun temporarily shrinks for a few minutes']], ['’n Ring van sonlig bly om die Maan sigbaar.', 'A ring of sunlight stays visible around the Moon.']),
    A(4, ['As die Maan twee keer so ver van die Aarde af was, wat sou met totale sonsverduisterings gebeur?', 'If the Moon were twice as far from Earth, what would happen to total solar eclipses?'], ['Hulle sou ophou; die Maan sou te klein lyk', 'They would end; the Moon would look too small'], [['Hulle sou baie langer duur as wat hulle nou doen', 'They would last much longer than they do now'], ['Hulle sou elke maand gebeur, vir almal', 'They would happen every month, for everybody'], ['Hulle sou presies dieselfde bly as nou', 'They would stay exactly the same as they are now']], ['Dubbeld so ver beteken half so wyd in die lug.', 'Twice as far means half as wide in the sky.']),
    A(4, ['Stel die Maan se wentelbaan is glad nie gekantel nie. Hoe gereeld sou daar sonsverduisterings wees?', 'Suppose the Moon’s orbit were not tilted at all. How often would there be solar eclipses?'], ['By elke nuwemaan, omtrent maandeliks', 'At every new Moon, about once a month'], [['Net een keer per jaar, in dieselfde maand', 'Only once a year, in the same month'], ['Elke enkele dag, altyd teen dieselfde tyd', 'Every single day, at the same time'], ['Nooit nie, want die skaduwee misloop altyd', 'Never, because the shadow always misses']], ['Dan sou die Maan altyd presies in lyn met die Son kom.', 'Then the Moon would always line up exactly with the Sun.']),
    A(4, ['Kan ’n sonsverduistering by volmaan gebeur?', 'Can a solar eclipse happen at full Moon?'], ['Nee, die Maan moet tussen Aarde en Son wees', 'No, the Moon must be between Earth and Sun'], [['Ja, as die Maan groot genoeg in die lug lyk', 'Yes, if the Moon looks big enough in the sky'], ['Ja, as dit winter is en die lug helder is', 'Yes, if it is winter and the sky is clear'], ['Ja, as die Aarde se skaduwee op die Son val', 'Yes, if the Earth’s shadow falls on the Sun']], ['By volmaan is die Aarde tussen die Son en die Maan.', 'At full Moon the Earth is between the Sun and the Moon.']),
    A(4, ['Op ’n gegewe plek, watter verduistering sien mense gewoonlik méér gereeld?', 'At one given place, which eclipse do people usually see more often?'], ['Maansverduisterings; die halwe Aarde sien dit', 'Lunar eclipses, as half the Earth sees each'], [['Sonsverduisterings, want hulle gebeur dikwelser', 'Solar eclipses, because they happen more often'], ['Albei ewe gereeld, want hulle kom in pare', 'Both equally often, as they come in pairs'], ['Nie een nie, want albei is hier baie skaars', 'Neither of them, as both are very rare here']], ['’n Totale sonsverduistering is net in ’n smal strook sigbaar.', 'A total solar eclipse is visible only in a narrow strip.']),
    A(4, ['By volmaan gaan die Maan bo die Aarde se skaduwee verby. Wat sien ons?', 'At full Moon the Moon passes above the Earth’s shadow. What do we see?', ], ['’n Gewone volmaan', 'An ordinary full Moon'], [['’n Maansverduistering met ’n rooi Maan', 'A lunar eclipse with a red Moon'], ['’n Sonsverduistering met ’n donker lug', 'A solar eclipse with a dark sky'], ['’n Nuwemaan, heeltemal donker', 'A new Moon, fully dark']], ['Die Maan kry nog volop sonlig.', 'The Moon still gets full sunlight.']),
    A(5, ['As die Aarde geen atmosfeer gehad het nie, hoe sou ’n totale maansverduistering lyk?', 'If the Earth had no atmosphere, how would a total lunar eclipse look?'], ['Die Maan sou donker en swak sigbaar wees', 'The Moon would be dark and hard to see'], [['Die Maan sou steeds ’n koperrooi kleur hê', 'The Moon would still be a coppery red colour'], ['Die Maan sou helderder as ooit tevore skyn', 'The Moon would shine brighter than ever before'], ['Die Maan sou ’n vreemde groen kleur hê', 'The Moon would turn a strange green colour']], ['Die rooi lig kom van die lig wat deur die atmosfeer buig.', 'The red light is sunlight bent through the atmosphere.']),
    A(5, ['By 384 000 km kan ’n helling van 5° die Maan tot ongeveer 33 000 km bo of onder die lyn bring. Die Aarde is 12 700 km wyd. Wat verduidelik dit?', 'At 384 000 km a 5° tilt can take the Moon up to about 33 000 km above or below the line. The Earth is 12 700 km wide. What does this explain?'], ['Die Maan kan die Aarde se skaduwee misloop', 'The Moon can miss the Earth’s shadow'], [['Die Maan is altyd in die Aarde se skaduwee', 'The Moon is always in the Earth’s shadow'], ['Die Aarde se skaduwee is omtrent 33 000 km wyd', 'The Earth’s shadow is about 33 000 km wide'], ['Die Maan kan nooit by die Aarde se skaduwee uitkom nie', 'The Moon can never get near the Earth’s shadow']], ['33 000 km is meer as twee keer die Aarde se wydte, so die Maan gaan gewoonlik verby.', '33 000 km is more than twice the Earth’s width, so the Moon usually passes by.']),
    A(5, ['’n Maansverduistering vind by volmaan plaas. Wanneer is die vroegste moontlike sonsverduistering daarna?', 'A lunar eclipse happens at full Moon. When is the earliest possible solar eclipse afterwards?'], ['Ongeveer twee weke later, by nuwemaan', 'About two weeks later, at the next new Moon'], [['Reg die volgende dag, ná die verduistering', 'The very next day, right after the eclipse'], ['Ongeveer ’n week later, by die eerste kwartier', 'About a week later, at the first quarter Moon'], ['Ongeveer ’n maand later, by die volgende volmaan', 'About a month later, at the following full Moon']], ['Sonsverduisterings kan net by nuwemaan gebeur, ’n halwe siklus ná volmaan.', 'Solar eclipses can happen only at new Moon, half a cycle after full Moon.']),
  ],
};

const U6: Unit = {
  id: 'space-rocky-planets',
  title: B('Die klipperige planete', 'The rocky planets'),
  blurb: B('Mercurius, Venus, Aarde en Mars: vier wêrelde, vier verhale.', 'Mercury, Venus, Earth and Mars: four worlds, four stories.'),
  pic: 'globe-showing-europe-africa',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Solar System' }],
  pages: [
    P(
      ['Vier harde wêrelde', 'Four solid worlds'],
      [
        'Die vier binneste planete word klipperige planete genoem. Hulle het ’n vaste, rotsagtige oppervlak waarop jy kan staan, en ’n kern van metaal binne-in. Hulle is klein vergeleke met die reuse verder weg. Hulle het min of geen mane, en geen ringe nie. Die vier is Mercurius, Venus, die Aarde en Mars.',
        'The four inner planets are called the rocky planets. They have a solid, rocky surface you could stand on, and a metal core inside. They are small compared with the giants farther out. They have few or no moons, and no rings. The four are Mercury, Venus, Earth and Mars.',
      ],
      {
        diagram: D(
          `<circle cx="50" cy="150" r="17" fill="#b8b0a8" stroke="#333" stroke-width="2"/>
<g fill="#9a928a"><circle cx="45" cy="145" r="3.5"/><circle cx="56" cy="156" r="4"/><circle cx="52" cy="140" r="2"/></g>
<circle cx="140" cy="150" r="43" fill="#f3d48c" stroke="#333" stroke-width="2"/>
<path d="M102 138 q25-10 50 0 t38 6 M100 160 q28 10 56 2 t30-6 M110 178 q20 6 40 0" fill="none" stroke="#e0b060" stroke-width="4"/>
<circle cx="245" cy="150" r="45" fill="#7fb8ea" stroke="#333" stroke-width="2"/>
<path d="M215 125 q15-18 35-8 q8 14-8 24 q-20 8-27-16z M240 165 q18-6 28 12 q-4 22-22 18 q-12-10-6-30z" fill="#9fd48a"/>
<path d="M222 110 q12-6 24 0 M258 135 q10-4 20 2" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
<circle cx="345" cy="150" r="24" fill="#e0805f" stroke="#333" stroke-width="2"/>
<path d="M333 132 q12-6 24 0 q-4 6-12 6 q-8 0-12-6z" fill="#fff"/>
<path d="M330 155 q10 5 22-2" fill="none" stroke="#b5593b" stroke-width="3"/>`,
          [
            ['mercury', 50, 150, ['Mercurius', 'Mercury'], ['Die kleinste planeet, met krake soos die Maan. Gemiddeld omtrent 167 °C.', 'The smallest planet, with craters like the Moon. Average about 167 °C.']],
            ['venus', 140, 150, ['Venus', 'Venus'], ['Amper so groot soos die Aarde, met wolke van suur. Gemiddeld omtrent 465 °C.', 'Almost as big as Earth, with clouds of acid. Average about 465 °C.']],
            ['earth', 245, 150, ['Aarde', 'Earth'], ['Die enigste bekende planeet met lewe en oseane van vloeibare water. Gemiddeld omtrent 15 °C.', 'The only known planet with life and oceans of liquid water. Average about 15 °C.']],
            ['mars', 345, 150, ['Mars', 'Mars'], ['Rooi van roes, met ’n dun lug. Gemiddeld omtrent −60 °C.', 'Red from rust, with thin air. Average about −60 °C.']],
          ],
        ),
      },
    ),
    P(
      ['Mercurius: klein en ekstreem', 'Mercury: small and extreme'],
      [
        'Mercurius is die kleinste planeet en die naaste aan die Son. Sy jaar is net 88 dae lank. Hy het amper geen atmosfeer nie, dus hou niks die hitte vas nie. Op die dagkant is dit omtrent 430 °C, en in die nag daal dit tot omtrent −180 °C. Sy oppervlak is vol krake, soos dié van ons Maan.',
        'Mercury is the smallest planet and the closest to the Sun. Its year is only 88 days long. It has almost no atmosphere, so nothing holds the heat in. On the day side it is about 430 °C, and at night it drops to about −180 °C. Its surface is full of craters, like our Moon.',
      ],
      { pic: 'thermometer', fun: ['Mercurius is net ’n bietjie groter as ons Maan.', 'Mercury is only a little bigger than our Moon.'] },
    ),
    P(
      ['Venus: die warmste planeet', 'Venus: the hottest planet'],
      [
        'Venus is amper so groot soos die Aarde, maar baie anders. Sy dik atmosfeer is meestal koolstofdioksied, met wolke van swaelsuur. Dit vang die Son se hitte vas, soos ’n kombers. Dit heet die kweekhuiseffek. Daarom is Venus omtrent 465 °C: warmer as Mercurius, al is hy verder van die Son af. Venus draai ook baie stadig, en agteruit.',
        'Venus is almost as big as the Earth, but very different. Its thick atmosphere is mostly carbon dioxide, with clouds of sulphuric acid. It traps the Sun’s heat, like a blanket. This is called the greenhouse effect. That is why Venus is about 465 °C: hotter than Mercury, even though it is farther from the Sun. Venus also spins very slowly, and backwards.',
      ],
      { pic: 'fire', fun: ['’n Dag op Venus (243 Aarde-dae) is langer as sy jaar (225 Aarde-dae).', 'A day on Venus (243 Earth days) is longer than its year (225 Earth days).'] },
    ),
    P(
      ['Aarde: net reg', 'Earth: just right'],
      [
        'Die Aarde is die enigste planeet waar ons lewe ken. Dit is nie te naby of te ver van die Son nie, so water kan vloeibaar bly. Oseane bedek omtrent 70% van die oppervlak. Die lug is ongeveer 78% stikstof en 21% suurstof. Die gemiddelde temperatuur is omtrent 15 °C. Die atmosfeer hou die planeet warm en beskerm teen skadelike strale.',
        'The Earth is the only planet where we know there is life. It is not too close to or too far from the Sun, so water can stay liquid. Oceans cover about 70% of the surface. The air is about 78% nitrogen and 21% oxygen. The average temperature is about 15 °C. The atmosphere keeps the planet warm and protects against harmful rays.',
      ],
      { pic: 'globe-showing-europe-africa' },
    ),
    P(
      ['Mars: die rooi planeet', 'Mars: the red planet'],
      [
        'Mars is rooi omdat sy grond vol yster is wat gerus het. Sy lug is baie dun, so dit is koud, gemiddeld omtrent −60 °C, en vloeibare water kan nie op die oppervlak bly nie. Mars het twee klein mane en die hoogste vulkaan in die sonnestelsel, Olympus Mons (ongeveer 22 km hoog). Droë riviervalleie wys dat daar lank gelede water was.',
        'Mars is red because its soil is full of iron that has rusted. Its air is very thin, so it is cold, on average about −60 °C, and liquid water cannot stay on the surface. Mars has two small moons and the tallest volcano in the solar system, Olympus Mons (about 22 km high). Dry river valleys show that there was water long ago.',
      ],
      { pic: 'volcano', fun: ['Olympus Mons is byna drie keer so hoog soos Mount Everest (8,8 km).', 'Olympus Mons is nearly three times as high as Mount Everest (8.8 km).'] },
    ),
  ],
  asks: [
    A(1, ['Watter planeet word die rooi planeet genoem?', 'Which planet is called the red planet?'], ['Mars', 'Mars'], [['Venus', 'Venus'], ['Mercurius', 'Mercury'], ['Aarde', 'Earth']], ['Mars se grond is vol geroeste yster.', 'Mars’s soil is full of rusted iron.']),
    A(1, ['Watter planeet is die warmste?', 'Which planet is the hottest?'], ['Venus', 'Venus'], [['Mercurius', 'Mercury'], ['Mars', 'Mars'], ['Aarde', 'Earth']], ['Venus is omtrent 465 °C.', 'Venus is about 465 °C.']),
    A(1, ['Op watter planeet is daar oseane van vloeibare water en lewe?', 'On which planet are there oceans of liquid water and life?'], ['Aarde', 'Earth'], [['Mars', 'Mars'], ['Venus', 'Venus'], ['Mercurius', 'Mercury']], ['Net die Aarde het so ver bekend lewe.', 'Only the Earth has life as far as we know.']),
    A(1, ['Watter planeet is die kleinste?', 'Which planet is the smallest?'], ['Mercurius', 'Mercury'], [['Mars, die rooi planeet', 'Mars, the red planet'], ['Aarde, ons tuiste', 'Earth, our home'], ['Venus, die helder een', 'Venus, the bright one']], ['Mercurius is net ’n bietjie groter as die Maan.', 'Mercury is only a little bigger than the Moon.']),
    A(2, ['Hoekom is Mars rooi?', 'Why is Mars red?'], ['Sy grond bevat gerusde yster', 'Its soil contains rusted iron'], [['Sy oseane is vol rooi water', 'Its oceans are full of red water'], ['Die Son laat dit oral rooi gloei', 'The Sun makes it glow red all over'], ['Dit is bedek met rooi plante en mos', 'It is covered in red plants and moss']], ['Yster wat met suurstof reageer, vorm rooi roes.', 'Iron that reacts with oxygen forms red rust.']),
    A(2, ['Waaruit bestaan Venus se atmosfeer hoofsaaklik?', 'What is Venus’s atmosphere made of mainly?'], ['Koolstofdioksied', 'Carbon dioxide'], [['Suurstof soos op Aarde', 'Oxygen, as on Earth'], ['Stikstof soos op Aarde', 'Nitrogen, as on Earth'], ['Waterdamp en wolke', 'Water vapour and clouds']], ['Dit vang hitte vas.', 'It traps heat.']),
    A(2, ['Hoeveel mane het Mars?', 'How many moons does Mars have?'], ['Twee', 'Two'], [['Geen', 'None'], ['Een', 'One'], ['Vier', 'Four']], ['Mars het twee klein mane.', 'Mars has two small moons.']),
    A(2, ['Watter planeet is amper so groot soos die Aarde?', 'Which planet is almost as big as the Earth?'], ['Venus', 'Venus'], [['Mercurius', 'Mercury'], ['Mars', 'Mars'], ['Neptunus', 'Neptune']], ['Venus is omtrent 95% so wyd soos die Aarde.', 'Venus is about 95% as wide as the Earth.']),
    A(2, ['Watter gas in die lug het ons nodig om asem te haal?', 'Which gas in the air do we need to breathe?'], ['Suurstof', 'Oxygen'], [['Stikstof', 'Nitrogen'], ['Koolstofdioksied', 'Carbon dioxide'], ['Helium', 'Helium']], ['Suurstof is ongeveer 21% van die lug.', 'Oxygen is about 21% of the air.']),
    A(2, ['Wat is ’n kenmerk van klipperige planete?', 'What is a feature of rocky planets?'], ['Hulle het ’n vaste oppervlak', 'They have a solid surface'], [['Hulle het pragtige ringe', 'They have beautiful rings'], ['Hulle is die grootste planete', 'They are the biggest planets'], ['Hulle bestaan net uit gas', 'They are made only of gas']], ['Die reuse is gas en ys, nie klipperig nie.', 'The giants are gas and ice, not rocky.']),
    A(3, ['Hoekom is Venus warmer as Mercurius, al is hy verder van die Son?', 'Why is Venus hotter than Mercury, although it is farther from the Sun?'], ['Sy dik atmosfeer vang hitte vas', 'Its thick atmosphere traps heat'], [['Venus is groter as Mercurius', 'Venus is bigger than Mercury'], ['Venus is nader aan die Aarde', 'Venus is closer to the Earth'], ['Venus het baie vulkane in die ruimte', 'Venus has many volcanoes in space']], ['Dit is die kweekhuiseffek.', 'This is the greenhouse effect.']),
    A(3, ['Watter planeet het ’n dag wat langer is as sy jaar?', 'Which planet has a day longer than its year?'], ['Venus', 'Venus'], [['Aarde', 'Earth'], ['Mars', 'Mars'], ['Mercurius', 'Mercury']], ['Venus draai in 243 dae, maar wentel in 225 dae.', 'Venus spins in 243 days but orbits in 225 days.']),
    A(3, ['Hoekom is dit so koud op Mars?', 'Why is it so cold on Mars?'], ['Hy is ver van die Son en het dun lug', 'It is far from the Sun, with thin air'], [['Hy het veels te veel oseane op sy oppervlak', 'It has far too many oceans on its surface'], ['Hy draai agteruit en verloor so sy hitte', 'It spins backwards, so it loses its heat'], ['Sy lug is veels te dik om hitte in te laat', 'Its air is far too thick to let heat in']], ['Dun lug hou min hitte vas.', 'Thin air holds little heat.']),
    A(3, ['Wat is Olympus Mons?', 'What is Olympus Mons?'], ['Die hoogste vulkaan bekend, op Mars', 'The tallest volcano known, on Mars'], [['’n Reuse-krater op die planeet Mercurius', 'A giant crater on the planet Mercury'], ['’n Klein maantjie van die planeet Mars', 'A small moon of the planet Mars'], ['’n Berg bo die wolke van Venus', 'A mountain above the clouds of Venus']], ['Dit is ongeveer 22 km hoog.', 'It is about 22 km high.']),
    A(3, ['Hoekom is Mercurius se dag so warm en nag so koud?', 'Why is Mercury so hot by day and so cold at night?'], ['Hy het amper geen lug om hitte te hou nie', 'It has almost no air to hold the heat'], [['Hy is meestal van ys en bevrore sneeu gemaak', 'It is made mostly of ice and frozen snow'], ['Hy draai nooit, so een kant bly altyd warm', 'It never spins, so one side stays always hot'], ['Sy oseane koel hom snags vinnig af', 'Its oceans cool it down quickly at night']], ['Sonder lug ontsnap die hitte vinnig.', 'Without air the heat escapes quickly.']),
    A(3, ['Hoekom kan water op die Aarde vloeibaar bly?', 'Why can water stay liquid on Earth?'], ['Die Aarde is op die regte afstand van die Son', 'Earth is at the right distance from the Sun'], [['Die Aarde het geen atmosfeer om dit warm te hou nie', 'The Earth has no atmosphere to keep it warm'], ['Die Aarde is die grootste planeet in die stelsel', 'The Earth is the biggest planet in the system'], ['Die Maan hou die Aarde nat met sy trekkrag', 'The Moon keeps the Earth wet with its pull']], ['Die temperatuur is reg tussen vries en kook.', 'The temperature is right between freezing and boiling.']),
    A(4, ['Op Mercurius is dit +430 °C by dag en −180 °C in die nag. Wat is die verskil?', 'On Mercury it is +430 °C by day and −180 °C at night. What is the difference?'], ['610 °C', '610 °C'], [['250 °C', '250 °C'], ['430 °C', '430 °C'], ['−250 °C', '−250 °C']], ['430 + 180 = 610.', '430 + 180 = 610.']),
    A(4, ['Olympus Mons is 22 km hoog en Everest 8,8 km. Ongeveer hoeveel keer hoër is Olympus Mons?', 'Olympus Mons is 22 km high and Everest 8.8 km. About how many times higher is Olympus Mons?'], ['2,5 keer', '2.5 times'], [['1,5 keer', '1.5 times'], ['10 keer', '10 times'], ['25 keer', '25 times']], ['22 ÷ 8,8 = 2,5.', '22 ÷ 8.8 = 2.5.']),
    A(4, ['Mars se jaar is 687 dae lank. ’n Kind is 10 Aarde-jaar oud. Ongeveer hoeveel Mars-jaar is dit?', 'A Mars year is 687 days. A child is 10 Earth years old. About how many Mars years is that?'], ['Ongeveer 5', 'About 5'], [['Ongeveer 2', 'About 2'], ['Ongeveer 10', 'About 10'], ['Ongeveer 19', 'About 19']], ['3 650 dae ÷ 687 is omtrent 5,3.', '3 650 days ÷ 687 is about 5.3.']),
    A(4, ['Mercurius se jaar is 88 dae. Ongeveer hoeveel Mercurius-jare pas in een Aarde-jaar?', 'Mercury’s year is 88 days. About how many Mercury years fit in one Earth year?'], ['Ongeveer 4', 'About 4'], [['Ongeveer 1', 'About 1'], ['Ongeveer 12', 'About 12'], ['Ongeveer 88', 'About 88']], ['365 ÷ 88 is ongeveer 4,1.', '365 ÷ 88 is about 4.1.']),
    A(4, ['Watter reeks gaan van warmste na koudste (gemiddelde temperatuur)?', 'Which list goes from hottest to coldest (average temperature)?'], ['Venus, Mercurius, Aarde, Mars', 'Venus, Mercury, Earth, Mars'], [['Mercurius, Venus, Aarde, Mars', 'Mercury, Venus, Earth, Mars'], ['Aarde, Venus, Mars, Mercurius', 'Earth, Venus, Mars, Mercury'], ['Mars, Aarde, Mercurius, Venus', 'Mars, Earth, Mercury, Venus']], ['465 °C, 167 °C, 15 °C, −60 °C.', '465 °C, 167 °C, 15 °C, −60 °C.']),
    A(5, ['Droë riviervalleie op Mars wys wat?', 'What do dry river valleys on Mars suggest?'], ['Mars was lank gelede warmer en natter', 'Mars was warmer and wetter long ago'], [['Mars het nog groot riviere in die valleie', 'Mars still has big rivers in the valleys'], ['Mars was nog nooit koud op enige tyd nie', 'Mars has never been cold at any time'], ['Mense het die valleie met masjiene gegrawe', 'People dug the valleys with machines']], ['Water het dié valleie uitgekalf toe die lug dikker was.', 'Water carved the valleys when the air was thicker.']),
    A(5, ['Planeet P het geen lug nie en is 0,4 AE van sy ster. Planeet Q het ’n dik koolstofdioksied-lug en is 0,7 AE. Watter een is waarskynlik die warmste?', 'Planet P has no air and is 0.4 AU from its star. Planet Q has thick carbon dioxide air and is 0.7 AU away. Which is probably hotter?'], ['Q, want dik lug vang hitte vas', 'Q, because thick air traps heat'], [['P, want hy is nader aan sy ster', 'P, because it is closer to its star'], ['Hulle is ewe warm', 'They are equally hot'], ['Nie een nie; beide is koud', 'Neither; both are cold']], ['Soos by Venus en Mercurius: die atmosfeer maak die groot verskil.', 'As with Venus and Mercury: the atmosphere makes the big difference.']),
    A(5, ['As die Aarde sy hele atmosfeer sou verloor, wat sou met die verskil tussen dag- en nagtemperatuur gebeur?', 'If the Earth lost all of its atmosphere, what would happen to the difference between day and night temperature?'], ['Dit sou baie groter word', 'It would become much bigger'], [['Dit sou ’n bietjie kleiner word', 'It would become a little smaller'], ['Dit sou presies dieselfde bly', 'It would stay exactly the same'], ['Dit sou heeltemal verdwyn', 'It would disappear completely']], ['Soos op Mercurius en die Maan: sonder lug is daar uiterstes.', 'As on Mercury and the Moon: without air there are extremes.']),
  ],
};

const U7: Unit = {
  id: 'space-giant-planets',
  title: B('Die gas- en ysreuse', 'The gas and ice giants'),
  blurb: B('Storms so groot soos planete en ringe van ys.', 'Storms as big as planets and rings made of ice.'),
  pic: 'ringed-planet',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Solar System' }],
  pages: [
    P(
      ['Vier reuse', 'Four giants'],
      [
        'Voorbij die asteroïdegordel lê vier reuseplanete. Jupiter en Saturnus is gasreuse: hulle bestaan meestal uit waterstof en helium. Uranus en Neptunus is ysreuse: hulle het baie “ysse” van water, ammoniak en metaan. Geen van hulle het ’n vaste oppervlak nie. Almal het ringe en baie mane, en dit is baie koud daar.',
        'Beyond the asteroid belt lie four giant planets. Jupiter and Saturn are gas giants: they are made mostly of hydrogen and helium. Uranus and Neptune are ice giants: they hold a lot of “ices” of water, ammonia and methane. None of them has a solid surface. All have rings and many moons, and it is very cold out there.',
      ],
      { pic: 'ringed-planet' },
    ),
    P(
      ['Jupiter: die koning', 'Jupiter: the king'],
      [
        'Jupiter is die grootste planeet, 11 keer so wyd soos die Aarde, en swaarder as al die ander planete saam. Sy Groot Rooi Kol is ’n storm wat groter as die Aarde is en al eeue woed. Jupiter draai die vinnigste: een dag duur net sowat 10 uur. Hy het meer as 90 mane. Ganymedes is die grootste maan in die sonnestelsel, groter as Mercurius.',
        'Jupiter is the biggest planet, 11 times as wide as the Earth, and heavier than all the other planets together. Its Great Red Spot is a storm bigger than the Earth that has raged for centuries. Jupiter spins the fastest: one day lasts only about 10 hours. It has more than 90 moons. Ganymede is the largest moon in the solar system, bigger than Mercury.',
      ],
      { pic: 'tornado', fun: ['Europa, ’n maan van Jupiter, het onder sy ys moontlik ’n see van vloeibare water.', 'Europa, a moon of Jupiter, may have an ocean of liquid water under its ice.'] },
    ),
    P(
      ['Saturnus en sy ringe', 'Saturn and its rings'],
      [
        'Saturnus is omtrent 9 keer so wyd soos die Aarde, maar sy digtheid is laer as dié van water: hy sou dryf! Sy pragtige ringe bestaan uit miljoene stukke ys, van stofkorrels tot huisgrootte. Hulle is wyd, maar baie dun. Titan, Saturnus se grootste maan, het ’n dik atmosfeer. Een dag op Saturnus duur sowat 10½ uur en sy jaar is 29 Aarde-jare.',
        'Saturn is about 9 times as wide as the Earth, but its density is lower than water: it would float! Its beautiful rings are made of millions of chunks of ice, from dust grains to house-size. They are wide, but very thin. Titan, Saturn’s biggest moon, has a thick atmosphere. One day on Saturn lasts about 10½ hours and its year is 29 Earth years.',
      ],
      {
        diagram: D(
          `<g transform="rotate(-15 200 150)" fill="none">
<ellipse cx="200" cy="150" rx="148" ry="36" stroke="#d9c48a" stroke-width="12"/>
<ellipse cx="200" cy="150" rx="120" ry="29" stroke="#c4a86c" stroke-width="20"/>
</g>
<circle cx="200" cy="150" r="58" fill="#f4e2a4" stroke="#333" stroke-width="2"/>
<path d="M150 125 q50 12 100 0 M144 150 q56 12 112 0 M152 178 q48 10 96 0" fill="none" stroke="#dcc27a" stroke-width="5"/>
<g transform="rotate(-15 200 150)" fill="none">
<path d="M52 150 A148 36 0 0 0 348 150" stroke="#d9c48a" stroke-width="12"/>
<path d="M80 150 A120 29 0 0 0 320 150" stroke="#c4a86c" stroke-width="20"/>
</g>
<circle cx="330" cy="50" r="14" fill="#e8a65a" stroke="#333" stroke-width="2"/>
<circle cx="100" cy="232" r="9" fill="#fff" stroke="#333" stroke-width="1.5"/>`,
          [
            ['planet', 185, 115, ['Saturnus', 'Saturn'], ['’n Gasreus, meestal waterstof en helium.', 'A gas giant, mostly hydrogen and helium.']],
            ['ringA', 343, 112, ['Buitenste ring', 'Outer ring'], ['Miljoene ystukke wat om die planeet wentel.', 'Millions of ice chunks orbiting the planet.']],
            ['ringB', 208, 178, ['Helder ring', 'Bright ring'], ['Die breedste, helderste deel van die ringe.', 'The widest, brightest part of the rings.']],
            ['gap', 69, 185, ['Cassini-gaping', 'Cassini Division'], ['’n Donker gaping tussen twee ringe.', 'A dark gap between two rings.']],
            ['titan', 330, 50, ['Titan', 'Titan'], ['Die grootste maan, met ’n dik atmosfeer en mere van vloeibare metaan.', 'The biggest moon, with a thick atmosphere and lakes of liquid methane.']],
            ['enceladus', 100, 232, ['Enceladus', 'Enceladus'], ['’n Klein, ysige maan wat strale water die ruimte in spuit.', 'A small icy moon that shoots jets of water into space.']],
          ],
        ),
      },
    ),
    P(
      ['Uranus: op sy sy', 'Uranus: on its side'],
      [
        'Uranus is ’n ysreus wat amper op sy sy lê: sy as is 98° gekantel. Hy lyk blougroen, omdat metaan in sy lug rooi lig opsuig. Sy lug is die koudste in die sonnestelsel, tot −224 °C. Een jaar daar is 84 Aarde-jare. William Herschel het hom in 1781 met ’n teleskoop ontdek, die eerste planeet wat so gevind is.',
        'Uranus is an ice giant that lies almost on its side: its axis is tilted by 98°. It looks blue-green because methane in its air soaks up red light. Its air is the coldest in the solar system, down to −224 °C. One year there is 84 Earth years. William Herschel discovered it in 1781 with a telescope, the first planet found that way.',
      ],
      { pic: 'snowflake' },
    ),
    P(
      ['Neptunus: stormagtig en ver', 'Neptune: stormy and far'],
      [
        'Neptunus is die verste planeet, 30 AE van die Son af. Hy is diepblou, met die vinnigste winde in die sonnestelsel: tot ongeveer 2 000 km/h. Sy maan Triton wentel agteruit. Sterrekundiges het Neptunus in 1846 gevind deur te bereken waar ’n onsigbare planeet moes wees, omdat Uranus effens van sy pad afgewyk het. Slegs een ruimtetuig, Voyager 2, het hom besoek.',
        'Neptune is the farthest planet, 30 AU from the Sun. It is deep blue, with the fastest winds in the solar system: up to about 2 000 km/h. Its moon Triton orbits backwards. Astronomers found Neptune in 1846 by calculating where an unseen planet must be, because Uranus was drifting slightly off its path. Only one spacecraft, Voyager 2, has visited it.',
      ],
      { pic: 'high-voltage', fun: ['Neptunus het in 2011 sy eerste volle wentelbaan sedert sy ontdekking voltooi.', 'Neptune completed its first full orbit since its discovery in 2011.'] },
    ),
  ],
  asks: [
    A(1, ['Watter planeet is die grootste?', 'Which planet is the biggest?'], ['Jupiter', 'Jupiter'], [['Saturnus', 'Saturn'], ['Neptunus', 'Neptune'], ['Uranus', 'Uranus']], ['Jupiter is 11 keer so wyd soos die Aarde.', 'Jupiter is 11 times as wide as the Earth.']),
    A(1, ['Watter planeet is veral bekend vir sy ringe?', 'Which planet is best known for its rings?'], ['Saturnus', 'Saturn'], [['Mars', 'Mars'], ['Venus', 'Venus'], ['Mercurius', 'Mercury']], ['Saturnus se ringe is die helderste en wydste.', 'Saturn’s rings are the brightest and widest.']),
    A(1, ['Wat is die Groot Rooi Kol?', 'What is the Great Red Spot?'], ['’n Reuse-storm op die planeet Jupiter', 'A giant storm on the planet Jupiter'], [['’n Groot vulkaan op die planeet Mars', 'A huge volcano on the planet Mars'], ['’n Krater op die oppervlak van die Maan', 'A crater on the surface of the Moon'], ['’n Sonvlek op die gesig van die Son', 'A sunspot on the face of the Sun']], ['Dit is groter as die Aarde.', 'It is bigger than the Earth.']),
    A(1, ['Watter twee planete is gasreuse?', 'Which two planets are gas giants?'], ['Jupiter en Saturnus', 'Jupiter and Saturn'], [['Beide Uranus en Neptunus', 'Both Uranus and Neptune'], ['Beide Mars en Jupiter', 'Both Mars and Jupiter'], ['Beide Saturnus en Uranus', 'Both Saturn and Uranus']], ['Hulle is meestal waterstof en helium.', 'They are mostly hydrogen and helium.']),
    A(2, ['Waaruit bestaan die gasreuse hoofsaaklik?', 'What are the gas giants mostly made of?'], ['Waterstof en helium', 'Hydrogen and helium'], [['Rots en yster', 'Rock and iron'], ['Suurstof en stikstof', 'Oxygen and nitrogen'], ['Koolstofdioksied', 'Carbon dioxide']], ['Dit is dieselfde gasse as in die Son.', 'These are the same gases as in the Sun.']),
    A(2, ['Watter planeet lê amper op sy sy?', 'Which planet lies almost on its side?'], ['Uranus', 'Uranus'], [['Jupiter', 'Jupiter'], ['Aarde', 'Earth'], ['Mars', 'Mars']], ['Uranus se as is 98° gekantel.', 'Uranus’s axis is tilted 98°.']),
    A(2, ['Hoekom lyk Uranus en Neptunus blou?', 'Why do Uranus and Neptune look blue?'], ['Metaan in hul lug suig rooi lig op', 'Methane in the air absorbs red light'], [['Hulle het groot blou oseane bo-op', 'They have large blue oceans on top'], ['Hulle weerkaats die blou see van die Aarde', 'They reflect the blue sea of the Earth'], ['Hulle is so warm dat hulle blou gloei', 'They are so hot that they glow blue']], ['Wat oorbly is blou en groen lig.', 'What is left over is blue and green light.']),
    A(2, ['Waaruit bestaan Saturnus se ringe?', 'What are Saturn’s rings made of?'], ['Baie stukke ys en rots', 'Many chunks of ice and rock'], [['Vaste rots in een enkele plaat', 'Solid rock in a single plate'], ['Dun gas in die vorm van ’n wolk', 'Thin gas shaped like a cloud'], ['Vloeibare water in ’n plat vel', 'Liquid water in a flat sheet']], ['Die stukke wissel van stofgrootte tot huisgrootte.', 'The pieces range from dust size to house size.']),
    A(2, ['Titan is ’n maan van watter planeet?', 'Titan is a moon of which planet?'], ['Saturnus', 'Saturn'], [['Jupiter', 'Jupiter'], ['Neptunus', 'Neptune'], ['Mars', 'Mars']], ['Titan het ’n dik atmosfeer.', 'Titan has a thick atmosphere.']),
    A(2, ['Watter twee planete is ysreuse?', 'Which two planets are ice giants?'], ['Uranus en Neptunus', 'Uranus and Neptune'], [['Jupiter en Saturnus', 'Jupiter and Saturn'], ['Mars en Venus', 'Mars and Venus'], ['Saturnus en Neptunus', 'Saturn and Neptune']], ['Hulle het baie water-, ammoniak- en metaan-ys.', 'They hold much water, ammonia and methane ice.']),
    A(3, ['Hoekom sou Saturnus in ’n reuse bad dryf?', 'Why would Saturn float in a giant bath?'], ['Hy is gemiddeld minder dig as water', 'It is less dense than water on average'], [['Hy is van ’n baie ligte soort hout gemaak', 'It is made of a very light kind of wood'], ['Sy ringe werk soos dryfsakke om sy middel', 'Its rings act like floats around its middle'], ['Hy is baie kleiner as die Aarde self', 'It is much smaller than the Earth is']], ['Waterstof en helium is baie lig.', 'Hydrogen and helium are very light.']),
    A(3, ['Watter planeet het die kortste dag?', 'Which planet has the shortest day?'], ['Jupiter (omtrent 10 uur)', 'Jupiter (about 10 hours)'], [['Aarde (24 uur)', 'Earth (24 hours)'], ['Mercurius (omtrent 88 Aarde-dae)', 'Mercury (about 88 Earth days)'], ['Venus (omtrent 243 Aarde-dae)', 'Venus (about 243 Earth days)']], ['Jupiter draai die vinnigste.', 'Jupiter spins the fastest.']),
    A(3, ['Hoekom word Uranus en Neptunus ysreuse genoem?', 'Why are Uranus and Neptune called ice giants?'], ['Hulle bevat baie ysse soos water en metaan', 'They hold lots of ices, like water and methane'], [['Hulle is bedek met ysbergs soos die Suidpool', 'They are covered with icebergs like the South Pole'], ['Hulle is die allerkoudste voorwerpe in die heelal', 'They are the very coldest objects in the universe'], ['Hulle het geen gas nie, net vaste ys en rots', 'They have no gas, only solid ice and rock']], ['“Ys” beteken hier stowwe wat in die koue vries.', '“Ice” here means substances that freeze in the cold.']),
    A(3, ['Watter maan van Jupiter het moontlik ’n see onder sy ys?', 'Which moon of Jupiter may have an ocean under its ice?'], ['Europa', 'Europa'], [['Titan', 'Titan'], ['Triton', 'Triton'], ['Ons Maan', 'Our Moon']], ['Dit maak Europa interessant vir die soek na lewe.', 'This makes Europa interesting in the search for life.']),
    A(3, ['Hoe is Neptunus gevind?', 'How was Neptune found?'], ['Deur te bereken uit Uranus se vreemde pad', 'By calculating from Uranus’s odd path'], [['’n Ruimtetuig het hom toevallig raakgeloop', 'A spacecraft happened to bump into it'], ['Dit is een nag met die blote oog gesien', 'It was seen with the naked eye one night'], ['Hy het lank gelede uit die Son geval en afgekoel', 'It fell out of the Sun long ago and cooled']], ['Wiskunde het die planeet voorspel.', 'Mathematics predicted the planet.']),
    A(3, ['Hoekom kan ’n ruimtetuig nie op Jupiter land nie?', 'Why can a spacecraft not land on Jupiter?'], ['Hy het geen vaste oppervlak nie', 'It has no solid surface'], [['Sy swaartekrag is veels te swak', 'Its gravity is far too weak'], ['Daar is te veel lug om te land', 'There is too much air to land'], ['Hy is veels te naby aan die Son', 'It is far too close to the Sun']], ['’n Tuig sou net al dieper in gas sink.', 'A craft would only sink deeper into gas.']),
    A(4, ['Jupiter draai in 10 uur en die Aarde in 24 uur. Ongeveer hoeveel Jupiter-dae is daar in een Aarde-dag?', 'Jupiter spins in 10 hours and the Earth in 24 hours. About how many Jupiter days are in one Earth day?'], ['Ongeveer 2,4', 'About 2.4'], [['Ongeveer 0,4', 'About 0.4'], ['Ongeveer 10', 'About 10'], ['Ongeveer 24', 'About 24']], ['24 ÷ 10 = 2,4.', '24 ÷ 10 = 2.4.']),
    A(4, ['Neptunus is in 1846 ontdek en sy jaar is 165 jaar. Wanneer het hy sy eerste volle wentelbaan sedertdien voltooi?', 'Neptune was discovered in 1846 and its year is 165 years. When did it complete its first full orbit since?'], ['Omtrent 2011', 'About 2011'], [['Omtrent 1900', 'About 1900'], ['Omtrent 1946', 'About 1946'], ['Omtrent 2111', 'About 2111']], ['1846 + 165 = 2011.', '1846 + 165 = 2011.']),
    A(4, ['Saturnus is ongeveer 9,5 AE van die Son. Hoe lank neem sonlig ongeveer om daar te kom (1 AE ≈ 8 minute)?', 'Saturn is about 9.5 AU from the Sun. About how long does sunlight take to get there (1 AU ≈ 8 minutes)?'], ['Omtrent 80 minute', 'About 80 minutes'], [['Omtrent 8 minute', 'About 8 minutes'], ['Omtrent 9 uur', 'About 9 hours'], ['Omtrent 20 sekondes', 'About 20 seconds']], ['9,5 × 8 is omtrent 76 minute.', '9.5 × 8 is about 76 minutes.']),
    A(4, ['Jupiter se jaar is 12 Aarde-jare. Hoeveel wentelbane het hy in 60 jaar voltooi?', 'Jupiter’s year is 12 Earth years. How many orbits does it complete in 60 years?'], ['5', '5'], [['2', '2'], ['12', '12'], ['60', '60']], ['60 ÷ 12 = 5.', '60 ÷ 12 = 5.']),
    A(4, ['Uranus se as is 98° gekantel. Hoe vergelyk sy seisoene met dié van die Aarde (23,5°)?', 'Uranus’s axis is tilted 98°. How do its seasons compare with the Earth’s (23.5°)?'], ['Hulle is baie ekstremer', 'They are far more extreme'], [['Hulle is ’n bietjie sagter', 'They are a little milder'], ['Hulle is presies dieselfde', 'They are exactly the same'], ['Daar is glad geen seisoene nie', 'There are no seasons at all']], ['Groter kanteling gee groter verskille.', 'A bigger tilt gives bigger differences.']),
    A(5, ['Uranus se jaar is 84 Aarde-jare en sy as lê amper plat. Ongeveer hoe lank skyn die Son aaneen op een pool?', 'Uranus’s year is 84 Earth years and its axis lies almost flat. For about how long does the Sun shine continuously on one pole?'], ['Omtrent 42 jaar aaneen', 'About 42 years in a row'], [['Omtrent 12 uur op ’n slag', 'About 12 hours at a time'], ['Omtrent 84 dae aaneen', 'About 84 days in a row'], ['Omtrent 4 jaar aaneen', 'About 4 years in a row']], ['’n Pool kyk ongeveer die helfte van die wentelbaan na die Son: 84 ÷ 2.', 'A pole faces the Sun for about half the orbit: 84 ÷ 2.']),
    A(5, ['Ganymedes (5 268 km) is groter as Mercurius (4 879 km). Hoekom is hy nie ’n planeet nie?', 'Ganymede (5 268 km) is bigger than Mercury (4 879 km). Why is it not a planet?'], ['Hy wentel om Jupiter, nie die Son nie', 'It orbits Jupiter, not the Sun'], [['Hy is te klein om ’n regte planeet te wees', 'It is too small to be a real planet'], ['Hy is veels te koud om as een te tel', 'It is much too cold to count as one'], ['Hy het geen swaartekrag van sy eie nie', 'It has no gravity of its own at all']], ['’n Planeet wentel direk om die Son.', 'A planet orbits the Sun directly.']),
    A(5, ['Saturnus se gemiddelde digtheid is 0,7 g/cm³; die Aarde s’n is 5,5. Wat sê dit?', 'Saturn’s average density is 0.7 g/cm³; the Earth’s is 5.5. What does this tell us?'], ['Saturnus is meestal ligte gas, nie rots nie', 'Saturn is made mostly of light gas'], [['Saturnus is baie kleiner as die Aarde self', 'Saturn is much smaller than the Earth is'], ['Saturnus is baie warmer as die Aarde self', 'Saturn is much hotter than the Earth is'], ['Saturnus is van binne leeg soos ’n ballon', 'Saturn is empty inside, like a balloon']], ['Rots is digter as water; gas is baie ligter.', 'Rock is denser than water; gas is much lighter.']),
  ],
};

export const UNITS_SPACE1: Unit[] = [U1, U2, U3, U4, U5, U6, U7];
