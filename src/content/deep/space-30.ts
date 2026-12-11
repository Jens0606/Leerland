// Deep course "space": coverage units for the CAPS Natural Sciences and Technology (Gr 4-6), written after the CAPS audit (docs/coverage/natural-sciences.md).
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
const NST = 'Natural Sciences and Technology';
const arrow = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
  const bx = x2 - ux * 16, by = y2 - uy * 16;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="6"/><polygon points="${x2},${y2} ${bx - uy * 11},${by + ux * 11} ${bx + uy * 11},${by - ux * 11}" fill="${c}" ${S} stroke-linejoin="round"/>`;
};

// ---------- 1: Sun, Earth and Moon compared (Gr 6 T4) ----------
const trioSvg =
  `<circle cx="20" cy="150" r="100" fill="#ffd54f" ${S}/><circle cx="20" cy="150" r="82" fill="#ffee58" opacity="0.7"/>` +
  `<path d="M120 60 A150 110 0 0 1 270 150" fill="none" stroke="#78909c" stroke-width="3" stroke-dasharray="8 6"/>` +
  `<circle cx="300" cy="160" r="28" fill="#4fc3f7" ${S}/><path d="M290 144 Q300 136 312 146 Q306 160 296 156Z M300 168 Q312 164 316 176 Q308 186 300 180Z" fill="#81c784" stroke="#2e7d32" stroke-width="1.5"/>` +
  `<circle cx="300" cy="160" r="62" fill="none" stroke="#90a4ae" stroke-width="2" stroke-dasharray="5 5"/>` +
  `<circle cx="352" cy="124" r="9" fill="#cfd8dc" ${S}/><circle cx="349" cy="121" r="2" fill="#90a4ae"/><circle cx="355" cy="128" r="1.6" fill="#90a4ae"/>` ;

const U1: Unit = {
  id: 'space-sun-earth-moon',
  title: B('Son, Aarde en Maan vergelyk', 'The Sun, Earth and Moon compared'),
  blurb: B('’n Ster, ’n planeet en ’n maan: vorm, samestelling, grootte, beweging en lig in ’n tabel.', 'A star, a planet and a moon: shape, make-up, size, movement and light in a table.'),
  pic: 'sun',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 4, subject: NST, topic: 'Planet Earth and Beyond: Movement of the Moon (table comparing Sun, Earth and Moon)' }, { grade: 4, term: 4, subject: NST, topic: 'Planet Earth and Beyond: The Sun' }, { grade: 4, term: 4, subject: NST, topic: 'Planet Earth and Beyond: The Moon' }],
  pages: [
    pg(
      ['Drie soorte voorwerpe', 'Three kinds of object'],
      [
        'Die Son, die Aarde en die Maan is drie verskillende soorte voorwerpe in die ruimte.\n\nDie Son is ’n ster: ’n gloeiende bal gas wat sy eie lig en hitte maak. Die Aarde is ’n planeet: ’n groot bal rots wat om die Son wentel. Die Maan is ’n maan (’n satelliet): ’n bal rots wat om ’n planeet wentel, in hierdie geval om die Aarde.\n\nAlmal het ’n byna ronde, bolvormige vorm. In ’n tabel skryf ons dit as “vorm: bol”.',
        'The Sun, the Earth and the Moon are three different kinds of object in space.\n\nThe Sun is a star: a glowing ball of gas that makes its own light and heat. The Earth is a planet: a large ball of rock that orbits the Sun. The Moon is a moon (a satellite): a ball of rock that orbits a planet, in this case the Earth.\n\nAll three have an almost round, spherical shape. In a table we write this as “shape: sphere”.',
      ],
      { pic: 'globe-showing-europe-africa' },
    ),
    pg(
      ['Waaruit bestaan hulle?', 'What are they made of?'],
      [
        'Die Son bestaan hoofsaaklik uit twee gasse, waterstof en helium, en is baie warm: sowat 5 500 °C aan die oppervlak. Dit het geen vaste oppervlak nie.\n\nDie Aarde is hoofsaaklik rots (met ’n yster-kern), bedek met water en omring deur ’n dun laag lug. Die Maan is net rots, sonder lug of water.\n\nIn die tabel: Son: warm gas; Aarde: rots, water en lug; Maan: rots.',
        'The Sun is made mainly of two gases, hydrogen and helium, and is very hot: about 5 500 °C at the surface. It has no solid surface.\n\nThe Earth is mainly rock (with an iron core), covered with water and surrounded by a thin layer of air. The Moon is only rock, without air or water.\n\nIn the table: Sun: hot gas; Earth: rock, water and air; Moon: rock.',
      ],
      { pic: 'fire' },
    ),
    pg(
      ['Grootte en afstand', 'Size and distance'],
      [
        'Die Son is die grootste: sy middellyn is ongeveer 109 keer die Aarde s’n, 1,4 miljoen km. Die Aarde is ongeveer 12 700 km breed, en die Maan 3 500 km: omtrent een vierde van die Aarde.\n\nDie Maan is naby: 384 000 km van ons af. Die Son is veel verder: 150 miljoen km, omtrent 400 keer so ver as die Maan.\n\nDit lyk of die Son en die Maan ewe groot is aan ons hemel, maar dis net omdat die Son ver, maar groot is, en die Maan naby, maar klein. Die orde van grootte is: Son, Aarde, Maan.',
        'The Sun is the biggest: its width is about 109 times that of the Earth, 1.4 million km. The Earth is about 12 700 km wide, and the Moon 3 500 km: about a quarter of the Earth.\n\nThe Moon is near: 384 000 km from us. The Sun is much further: 150 million km, about 400 times as far as the Moon.\n\nThe Sun and the Moon look the same size in our sky, but that is only because the Sun is far but big, and the Moon is near but small. The order of size is: Sun, Earth, Moon.',
      ],
      { pic: 'straight-ruler', fun: ['Meer as ’n miljoen Aardes sou in die Son inpas.', 'More than a million Earths would fit inside the Sun.'] },
    ),
    pg(
      ['Beweging', 'Movement'],
      [
        'Die Aarde draai (roteer) om sy as in ongeveer 24 uur: dit gee dag en nag. Dit wentel (revolueer) ook om die Son in 365¼ dae: dit is ’n jaar.\n\nDie Maan wentel om die Aarde in ongeveer ’n maand (27,3 dae vir een rondte; die fases herhaal elke 29,5 dae). Die Aarde en die Maan reis saam om die Son.\n\nDie Son is die middelpunt van die sonnestelsel. Dit draai ook stadig om sy eie as, in ongeveer 25 dae by die ewenaar. Dit lyk vir ons of die Son oor die hemel beweeg, maar dis die Aarde wat draai.',
        'The Earth turns (rotates) on its axis in about 24 hours: that gives day and night. It also orbits (revolves around) the Sun in 365¼ days: that is a year.\n\nThe Moon orbits the Earth in about a month (27.3 days for one round; the phases repeat every 29.5 days). The Earth and the Moon travel together around the Sun.\n\nThe Sun is the centre of the solar system. It also turns slowly on its own axis, in about 25 days at the equator. It looks to us as if the Sun moves across the sky, but it is the Earth that turns.',
      ],
      {
        diagram: {
          svg: trioSvg,
          parts: [
            part('sun', 30, 150, ['Son (ster)', 'Sun (star)'], ['Die grootste, maak sy eie lig. Nie op skaal geteken nie.', 'The biggest, makes its own light. Not drawn to scale.']),
            part('earth', 300, 160, ['Aarde (planeet)', 'Earth (planet)'], ['Wentel om die Son in ’n jaar en draai in ’n dag.', 'Orbits the Sun in a year and spins in a day.']),
            part('moon', 352, 124, ['Maan (satelliet)', 'Moon (satellite)'], ['Wentel om die Aarde in ongeveer ’n maand.', 'Orbits the Earth in about a month.']),
            part('orbit', 195, 80, ['Aarde se wentelbaan', 'Earth’s orbit'], ['Die Aarde beweeg in ’n byna sirkelvormige pad om die Son.', 'The Earth moves in an almost circular path around the Sun.']),
            part('morbit', 300, 98, ['Maan se wentelbaan', 'Moon’s orbit'], ['Die stippellyn wys die Maan se pad om die Aarde.', 'The dashed line shows the Moon’s path around the Earth.']),
          ],
        },
      },
    ),
    pg(
      ['Wie maak lig?', 'Who makes light?'],
      [
        'Net die Son maak sy eie lig en hitte: dit is ’n ster. Die Aarde en die Maan maak nie hul eie lig nie. Ons sien die Maan omdat sy rots sonlig weerkaats. Dit is waar van alle mane: hulle gee nie self lig of hitte nie.\n\nDie Aarde weerkaats ook sonlig. Van die Maan af lyk die Aarde soos ’n helder, blou-wit bal.\n\nSamevatting in ’n tabel (vorm, samestelling, grootte, beweging, lig). Die Son: bol, warm gas, die grootste, middelpunt, maak lig. Die Aarde: bol, rots en water, medium, wentel om die Son, maak nie lig nie. Die Maan: bol, rots, die kleinste, wentel om die Aarde, maak nie lig nie.',
        'Only the Sun makes its own light and heat: it is a star. The Earth and the Moon do not make their own light. We see the Moon because its rock reflects sunlight. This is true of all moons: they do not give off light or heat themselves.\n\nThe Earth also reflects sunlight. From the Moon the Earth looks like a bright blue-white ball.\n\nSummary in a table (shape, make-up, size, movement, light). The Sun: sphere, hot gas, the biggest, the centre, makes light. The Earth: sphere, rock and water, medium, orbits the Sun, makes no light. The Moon: sphere, rock, the smallest, orbits the Earth, makes no light.',
      ],
      { pic: 'full-moon' },
    ),
  ],
  asks: [
    q(1, ['Watter soort voorwerp is die Son?', 'What kind of object is the Sun?'], ['’n Ster', 'A star'], [['’n Rots', 'A rock'], ['’n Maan van die Aarde', 'A moon of the Earth'], ['’n Wolk van stof', 'A cloud of dust']], ['Die Son maak sy eie lig.', 'The Sun makes its own light.']),
    q(1, ['Watter soort voorwerp is die Maan?', 'What kind of object is the Moon?'], ['’n Satelliet (maan) van die Aarde', 'A satellite (moon) of the Earth'], [['’n Ster wat baie naby aan die Aarde is', 'A star that is very close to the Earth'], ['’n Planeet van die Son', 'A planet of the Sun'], ['’n Komeet met ’n stert', 'A comet with a tail']], ['Dit wentel om ’n planeet.', 'It orbits a planet.']),
    q(1, ['Wat is die vorm van die Son, Aarde en Maan?', 'What is the shape of the Sun, Earth and Moon?'], ['Byna ’n bol', 'Almost a sphere'], [['Plat en dun', 'Flat as a plate'], ['Vierkantig soos ’n kis', 'Square like a box'], ['Lank soos ’n potlood', 'Long like a pencil']], ['Hulle is almal bolvormig.', 'They are all spherical.']),
    q(1, ['Watter een maak sy eie lig?', 'Which one makes its own light?'], ['Die Son', 'The Sun'], [['Die Maan', 'The Moon'], ['Die Aarde', 'Moon'], ['Al drie', 'All three']], ['Net ’n ster maak lig.', 'Only a star makes light.']),
    q(2, ['Waaruit bestaan die Son hoofsaaklik?', 'What is the Sun mainly made of?'], ['Warm gas (waterstof en helium)', 'Hot gas (hydrogen and helium)'], [['Gesmelte rots en yster, soos ’n vulkaan', 'Molten rock and iron, like a volcano'], ['Vloeibare water en ys', 'Liquid water and ice'], ['Vaste rots soos die Aarde', 'Solid rock like the Earth']], ['Die Son het geen vaste oppervlak nie.', 'The Sun has no solid surface.']),
    q(2, ['Watter een het geen lug of water nie?', 'Which one has no air or water?'], ['Die Maan', 'The Moon'], [['Die Aarde met sy oseane', 'The Earth with its oceans'], ['Aarde', 'Earth'], ['Albei die Aarde en die Maan het dit', 'Both the Earth and the Moon have them']], ['Die Maan is net rots.', 'The Moon is only rock.']),
    q(2, ['Hoe lank neem een draai van die Aarde om sy as?', 'How long does one turn of the Earth on its axis take?'], ['Omtrent 24 uur', 'About 24 hours'], [['Omtrent 365 dae', 'About 365 days'], ['Omtrent een maand', 'About one month'], ['Omtrent 12 uur', 'About 12 hours']], ['Dit gee een dag.', 'It gives one day.']),
    q(2, ['Hoe lank neem dit die Aarde om om die Son te gaan?', 'How long does it take the Earth to go round the Sun?'], ['Omtrent 365¼ dae', 'About 365¼ days'], [['Omtrent 24 uur', 'About 24 hours'], ['Omtrent 29,5 dae', 'About 29.5 days'], ['Omtrent 10 jaar', 'About 10 years']], ['Dit is een jaar.', 'That is one year.']),
    q(2, ['Om watter voorwerp wentel die Maan?', 'Which object does the Moon orbit?'], ['Die Aarde', 'The Earth'], [['Die Son alleen', 'The Sun alone'], ['Mars', 'Mars'], ['Geen een nie, dit staan stil', 'None, it stands still']], ['Die Maan is die Aarde se satelliet.', 'The Moon is the Earth’s satellite.']),
    q(2, ['Hoekom sien ons die Maan?', 'Why can we see the Moon?'], ['Dit weerkaats sonlig', 'It reflects sunlight'], [['Dit maak sy eie lig', 'It makes its own light'], ['Dit is ’n klein ster', 'It is a small star'], ['Dit glo van hitte', 'It glows with heat']], ['Die Maan is soos ’n spieël.', 'The Moon is like a mirror.']),
    q(3, ['Rangskik van die grootste na die kleinste: Maan, Son, Aarde.', 'Order from biggest to smallest: Moon, Sun, Earth.'], ['Son, Aarde, Maan', 'Sun, Earth, Moon'], [['Aarde, Son, Maan', 'Earth, Sun, Moon'], ['Maan, Aarde, Son', 'Moon, Earth, Sun'], ['Son, Maan, Aarde', 'Sun, Moon, Earth']], ['Son 1,4 miljoen km, Aarde 12 700 km, Maan 3 500 km.', 'Sun 1.4 million km, Earth 12 700 km, Moon 3 500 km.']),
    q(3, ['Die Aarde is ongeveer 12 700 km breed en die Maan 3 500 km. Hoeveel keer is die Aarde breër?', 'The Earth is about 12 700 km wide and the Moon 3 500 km. About how many times wider is the Earth?'], ['Omtrent 4 keer', 'About 4 times'], [['Omtrent 100 keer', 'About 100 times'], ['Omtrent 2 keer', 'About 2 times'], ['Omtrent 109 keer', 'About 109 times']], ['12 700 ÷ 3 500 is ongeveer 3,6.', '12 700 ÷ 3 500 is about 3.6.']),
    q(3, ['Watter een wentel om die Son?', 'Which one orbits the Sun?'], ['Die Aarde', 'The Earth'], [['Die Son self', 'The Sun itself'], ['Die Maan', 'The Moon'], ['Niks wentel om die Son nie', 'Nothing orbits the Sun']], ['Die Son is die middelpunt.', 'The Sun is the centre.']),
    q(3, ['Watter tabelrye is reg? (Ster, Planeet, Maan; maak lig: Ja, Nee, Nee)', 'Which table row is right? (Star, Planet, Moon; makes light: Yes, No, No)'], ['Son: ster en maak lig; Aarde en Maan maak nie lig nie', 'Sun: star and makes light; Earth and Moon do not make light'], [['Son: ’n klein planeet wat glad nie sy eie lig kan maak nie', 'Sun: planet that is very small and makes no light of its own'], ['Maan: ster en maak lig', 'Moon: star and makes light'], ['Aarde: ster en maak lig', 'Earth: star and makes light']], ['Net die ster maak lig.', 'Only the star makes light.']),
    q(3, ['Watter een is die naaste aan ons?', 'Which one is the nearest to us?'], ['Die Maan', 'The Moon'], [['Die Son', 'The Sun'], ['Albei ewe naby', 'Both equally near'], ['Dit hang van die tyd af', 'It depends on the time']], ['384 000 km teenoor 150 miljoen km.', '384 000 km versus 150 million km.']),
    q(3, ['Watter twee voorwerpe maak NIE hul eie lig nie?', 'Which two objects do NOT make their own light?'], ['Die Aarde en die Maan', 'The Earth and the Moon'], [['Die Son en die Maan saam met hom', 'The Sun and the Moon together with it'], ['Die Son en die Aarde saam met hom', 'The Sun and the Earth together with it'], ['Net die Son, al die res maak lig', 'Only the Sun, all the rest make light']], ['Net die ster maak lig; die ander weerkaats dit.', 'Only the star makes light; the others reflect it.']),
    q(4, ['Die Son is 400 keer verder as die Maan. Hoekom lyk albei ewe groot aan die hemel?', 'The Sun is 400 times further than the Moon. Why do both look the same size in the sky?'], ['Die Son is ook ongeveer 400 keer breër as die Maan', 'The Sun is also about 400 times wider than the Moon'], [['Die Son is baie kleiner as die Maan, maar baie nader as die Maan', 'The Sun is much smaller than the Moon but much closer'], ['Die Maan is al hoe verder as die Son', 'The Moon is further than the Sun'], ['Ons oë kan nie die verskil sien nie', 'Our eyes cannot see the difference']], ['Ver én groot is soos naby én klein.', 'Far and big is like near and small.']),
    q(4, ['Wat is waar van die Maan se beweging?', 'What is true of the Moon’s movement?'], ['Dit wentel om die Aarde, en saam met die Aarde om die Son', 'It orbits the Earth, and together with the Earth the Sun'], [['Dit staan stil terwyl die Aarde draai', 'It stands still while the Earth turns'], ['Dit wentel net om die Son, nooit om die Aarde nie, en het niks daarmee te doen nie', 'It orbits only the Sun, never the Earth, and has nothing to do with it'], ['Dit draai om Mars heen', 'It turns around Mars']], ['Die Maan reis saam met die Aarde.', 'The Moon travels along with the Earth.']),
    q(4, ['Watter stelling oor ligbronne is reg?', 'Which statement about light sources is right?'], ['Net die Son maak sy eie lig; die Aarde en Maan weerkaats dit', 'Only the Sun makes its own light; the Earth and Moon reflect it'], [['Die Maan is ’n lamp wat sy eie lig maak', 'The Moon is a lamp that makes its own light'], ['Die Aarde en die Son maak albei hul eie lig en hul eie hitte', 'The Earth and the Sun both make their own light and their own heat'], ['Niks in die ruimte kan lig weerkaats nie', 'Nothing in space can reflect light']], ['Weerkaatsing is nie dieselfde as maak nie.', 'Reflecting is not the same as making.']),
    q(4, ['Hoekom lyk dit asof die Son om die Aarde beweeg?', 'Why does it look as if the Sun moves around the Earth?'], ['Omdat die Aarde om sy as draai', 'Because the Earth turns on its axis'], [['Omdat die Son om die Aarde wentel', 'Because the Sun orbits round the Earth'], ['Omdat die Maan die Son trek', 'Because the Moon pulls the Sun'], ['Omdat die wind die Son verskuif', 'Because the wind moves the Sun']], ['Die draai gee die skyn van beweging.', 'The turning gives the look of movement.']),
    q(4, ['Hoe lank neem die Maan se fases om te herhaal?', 'How long do the Moon’s phases take to repeat?'], ['Omtrent 29,5 dae', 'About 29.5 days'], [['Omtrent sewe dae lank', 'About seven days'], ['Omtrent 365 dae', 'About 365 days'], ['Omtrent 24 uur', 'About 24 hours']], ['Dis ’n maanmaand.', 'It is a lunar month.']),
    q(5, ['Wat is die beste opsomming vir die tabel: vorm, samestelling, grootte, beweging, lig, vir die Aarde?', 'What is the best summary for the table: shape, make-up, size, movement, light, for the Earth?'], ['Bol; rots en water; medium; wentel om die Son en draai in 24 h; maak nie lig nie', 'Sphere; rock and water; medium; orbits the Sun and spins in 24 h; makes no light'], [['Bol; warm gas; baie groot; die middelpunt van die sonnestelsel; maak ook sy eie lig', 'Sphere; hot gas; very big; the centre of the solar system; makes its own light too'], ['Plat; rots; klein; wentel om die Maan; maak lig', 'Flat; rock; small; orbits the Moon; makes light'], ['Bol; ys; kleinste; staan stil; maak lig', 'Sphere; ice; smallest; stands still; makes light']], ['Dit pas by al die kolomme.', 'It fits all the columns.']),
    q(5, ['Van die Maan af kyk jy na die Aarde. Wat sien jy?', 'You look at the Earth from the Moon. What do you see?'], ['’n Helder bal wat sonlig weerkaats', 'A bright ball that reflects sunlight'], [['’n Donker bal wat altyd sy eie lig maak', 'A dark ball that makes its own light'], ['Niks, die Aarde is onsigbaar', 'Nothing, the Earth is invisible'], ['’n Tweede, kleiner Son', 'A second, smaller Sun']], ['Die Aarde weerkaats sonlig soos die Maan.', 'The Earth reflects sunlight as the Moon does.']),
    q(5, ['Die Son draai in ongeveer 25 dae om sy as. Is dit ’n beweging soos die Aarde s’n?', 'The Sun turns on its axis in about 25 days. Is this a movement like the Earth’s?'], ['Ja, albei draai (roteer), maar die Son stadiger, in 25 dae teenoor 1 dag', 'Yes, both rotate, but the Sun more slowly, in 25 days versus 1 day'], [['Nee, die Son draai glad nie, omdat dit net ’n baie groot bal van warm gas is', 'No, the Sun does not turn at all because it is only a big ball of gas'], ['Ja, en albei neem presies 24 uur', 'Yes, and both take exactly 24 hours'], ['Nee, die Aarde draai nie', 'No, the Earth does not turn']], ['Alle groot voorwerpe in die ruimte draai.', 'Large objects in space spin.']),
  ],
};

// ---------- 2: keep a Moon diary for a month (Gr 4 T4) ----------
// lit = fraction of the disc that is lit (0..1), side = which side is lit
const moonDisc = (cx: number, cy: number, r: number, lit: number, side: 'L' | 'R') => {
  const base = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#455a64" ${S}/>`;
  if (lit <= 0) return base;
  if (lit >= 1) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff59d" ${S}/>`;
  const rx = Math.abs(1 - 2 * lit) * r;
  const limbSweep = side === 'L' ? 0 : 1;
  const termSweep = side === 'L' ? (lit < 0.5 ? 1 : 0) : lit < 0.5 ? 0 : 1;
  return base + `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 ${limbSweep} ${cx} ${cy + r} A${rx} ${r} 0 0 ${termSweep} ${cx} ${cy - r}Z" fill="#fff59d"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" ${S}/>`;
};
const phaseList: Array<[number, 'L' | 'R']> = [[0, 'L'], [0.25, 'L'], [0.5, 'L'], [0.75, 'L'], [1, 'L'], [0.75, 'R'], [0.5, 'R'], [0.25, 'R']];
const phasesSvg = phaseList.map(([f, s], i) => moonDisc(60 + (i % 4) * 93, 90 + Math.floor(i / 4) * 110, 32, f, s)).join('');

const orbitSvg =
  [20, 55, 90].map((y) => arrow(20, y + 100, 80, y + 100, '#ffb300')).join('') +
  `<circle cx="230" cy="150" r="22" fill="#4fc3f7" ${S}/><circle cx="230" cy="150" r="96" fill="none" stroke="#90a4ae" stroke-width="2" stroke-dasharray="6 5"/>` +
  [[230, 54, 'top'], [326, 150, 'right'], [230, 246, 'bottom'], [134, 150, 'left']].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18" fill="#455a64" ${S}/><path d="M${x} ${(y as number) - 15} A15 15 0 0 0 ${x} ${(y as number) + 15}Z" fill="#fff59d"/><circle cx="${x}" cy="${y}" r="15" fill="none" ${S}/>`).join('');

const U2: Unit = {
  id: 'space-moon-watch',
  title: B('Hou ’n maan-dagboek vir ’n maand', 'Keep a Moon diary for a month'),
  blurb: B('Kyk elke aand, teken, skryf op en voorspel wanneer die volmaan weer kom.', 'Look every evening, draw, record and predict when the full Moon comes again.'),
  pic: 'crescent-moon',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: NST, topic: 'Planet Earth and Beyond: The Moon (observing the phases for a month)' }],
  pages: [
    pg(
      ['Hoe om die Maan waar te neem', 'How to watch the Moon'],
      [
        'Om die Maan se fases te leer ken, kyk jy vir ’n maand lank. Kyk elke aand op dieselfde tyd, van dieselfde plek af, bv. net ná sononder.\n\nTeken die vorm van die Maan, skryf die datum en die tyd neer, en waar jy dit sien (in die ooste, noorde of weste, hoog of laag). Merk ook of dit bewolk was.\n\nHou ’n tabel: Dag, Datum, Vorm, Waar in die lug. Begin met die eerste dun sekel nadat die Maan weer verskyn het.',
        'To learn the Moon’s phases you watch for a month. Look every evening at the same time, from the same place, e.g. just after sunset.\n\nDraw the shape of the Moon, write down the date and the time, and where you see it (in the east, north or west, high or low). Also note whether it was cloudy.\n\nKeep a table: Day, Date, Shape, Where in the sky. Begin with the first thin crescent after the Moon has appeared again.',
      ],
      { pic: 'notebook' },
    ),
    pg(
      ['Die agt fases', 'The eight phases'],
      [
        'Die Maan se vorm verander van aand tot aand. Dis die fases. Hulle volg altyd dieselfde volgorde:\n1. nuwemaan (niks sigbaar nie)\n2. groeiende sekel\n3. eerste kwartier (helfte)\n4. groeiende bolmaan (meer as die helfte)\n5. volmaan (heelrond)\n6. krimpende bolmaan\n7. laaste kwartier (helfte)\n8. krimpende sekel, dan weer nuwemaan.\n\nIn die suidelike halfrond (Suid-Afrika) is die verligte kant van ’n groeiende Maan links, en van ’n krimpende Maan regs.',
        'The Moon’s shape changes from evening to evening. These are the phases. They always follow the same order:\n1. new Moon (nothing visible)\n2. waxing crescent\n3. first quarter (half)\n4. waxing gibbous (more than half)\n5. full Moon (completely round)\n6. waning gibbous\n7. last quarter (half)\n8. waning crescent, then new Moon again.\n\nIn the southern hemisphere (South Africa) the lit side of a waxing Moon is on the left, and of a waning Moon on the right.',
      ],
      {
        diagram: {
          svg: phasesSvg,
          parts: [
            part('new', 60, 90, ['Nuwemaan', 'New Moon'], ['Ons sien die Maan nie, want die verligte kant wys van ons af weg.', 'We cannot see the Moon, because the lit side faces away from us.']),
            part('wc', 153, 90, ['Groeiende sekel', 'Waxing crescent'], ['’n Dun sekel; die lig groei elke aand. Links in Suid-Afrika.', 'A thin crescent; the light grows every evening. On the left in South Africa.']),
            part('fq', 246, 90, ['Eerste kwartier', 'First quarter'], ['Die helfte is verlig; die linkerkant.', 'Half is lit; the left side.']),
            part('wg', 339, 90, ['Groeiende bolmaan', 'Waxing gibbous'], ['Meer as die helfte is verlig, en dit groei.', 'More than half is lit, and it is growing.']),
            part('full', 60, 200, ['Volmaan', 'Full Moon'], ['Die hele skyf is verlig.', 'The whole disc is lit.']),
            part('ng', 153, 200, ['Krimpende bolmaan', 'Waning gibbous'], ['Meer as die helfte is verlig, maar dit krimp; regs.', 'More than half is lit, but it is shrinking; on the right.']),
            part('lq', 246, 200, ['Laaste kwartier', 'Last quarter'], ['Die helfte is verlig; die regterkant.', 'Half is lit; the right side.']),
            part('nc', 339, 200, ['Krimpende sekel', 'Waning crescent'], ['’n Dun sekel op die regterkant, voor die nuwemaan.', 'A thin crescent on the right, just before new Moon.']),
          ],
        },
      },
    ),
    pg(
      ['Lees jou dagboek', 'Reading your diary'],
      [
        'Dag 1–3: ’n dun sekel laag in die weste ná sononder; groeiende Maan, die verligte kant links.\nDag 7–8: ’n halwe Maan hoog in die noorde by sononder: eerste kwartier.\nDag 14–15: ’n heelrond Maan wat opkom soos die son ondergaan: volmaan.\nDag 22: ’n halwe Maan wat eers laat in die nag opkom, met die verligte kant regs: laaste kwartier.\nDag 29–30: geen Maan nie; nuwemaan.\n\nDie groeiende Maan sien jy in die aand; die krimpende Maan sien jy laat in die nag en in die oggend. Die Maan kom elke dag ongeveer 50 minute later op.',
        'Day 1–3: a thin crescent low in the west after sunset; waxing Moon, the lit side on the left.\nDay 7–8: a half Moon high in the north at sunset: first quarter.\nDay 14–15: a completely round Moon that rises as the Sun sets: full Moon.\nDay 22: a half Moon that only rises late at night, with the lit side on the right: last quarter.\nDay 29–30: no Moon; new Moon.\n\nThe waxing Moon is seen in the evening; the waning Moon is seen late at night and in the morning. The Moon rises about 50 minutes later every day.',
      ],
      { pic: 'calendar' },
    ),
    pg(
      ['Voorspel die volgende fase', 'Predict the next phase'],
      [
        'Een volle siklus, van nuwemaan tot nuwemaan, neem ongeveer 29,5 dae. Dis ’n maanmaand.\n\nAs jy weet wanneer een fase was, kan jy die volgende voorspel. Van volmaan tot laaste kwartier is omtrent 7 dae, tot nuwemaan 14 tot 15 dae, en tot die volgende volmaan 29 of 30 dae.\n\nVoorbeeld: volmaan op 3 Mei. Dan is die laaste kwartier omtrent 10 Mei, nuwemaan omtrent 18 Mei en die volgende volmaan omtrent 2 Junie.',
        'One full cycle, from new Moon to new Moon, takes about 29.5 days. This is a lunar month.\n\nIf you know when one phase was, you can predict the next. From full Moon to last quarter is about 7 days, to new Moon 14 to 15 days, and to the next full Moon 29 or 30 days.\n\nExample: full Moon on 3 May. Then the last quarter is about 10 May, new Moon about 18 May and the next full Moon about 2 June.',
      ],
      { pic: 'spiral-calendar' },
    ),
    pg(
      ['Hoekom is daar fases?', 'Why are there phases?'],
      [
        'Die Son verlig altyd die helfte van die Maan, soos dit altyd die helfte van die Aarde verlig. Terwyl die Maan om die Aarde wentel, sien ons elke aand ’n ander deel van die verligte helfte.\n\nBy nuwemaan lê die Maan tussen ons en die Son: ons sien die donker kant. By volmaan is die Aarde tussen die Son en die Maan: ons sien die hele verligte kant.\n\nDit is nie die Aarde se skaduwee wat die fases maak nie. Die Aarde se skaduwee op die Maan gee ’n maansverduistering, wat net by volmaan gebeur en nie elke maand nie.',
        'The Sun always lights half of the Moon, just as it always lights half of the Earth. As the Moon orbits the Earth, we see a different part of the lit half each evening.\n\nAt new Moon the Moon lies between us and the Sun: we see the dark side. At full Moon the Earth is between the Sun and the Moon: we see the whole lit side.\n\nIt is not the Earth’s shadow that makes the phases. The Earth’s shadow on the Moon gives a lunar eclipse, which happens only at full Moon and not every month.',
      ],
      {
        diagram: {
          svg: orbitSvg,
          parts: [
            part('rays', 50, 150, ['Sonlig', 'Sunlight'], ['Die lig kom van links.', 'The light comes from the left.']),
            part('earth', 230, 150, ['Aarde', 'Earth'], ['Die Maan wentel om ons.', 'The Moon orbits us.']),
            part('newm', 134, 150, ['Nuwemaan-posisie', 'New Moon position'], ['Die verligte kant wys van ons af weg.', 'The lit side faces away from us.']),
            part('fullm', 326, 150, ['Volmaan-posisie', 'Full Moon position'], ['Die verligte kant wys na ons toe.', 'The lit side faces us.']),
          ],
        },
      },
    ),
  ],
  asks: [
    q(1, ['Wat is die fases van die Maan?', 'What are the phases of the Moon?'], ['Die verskillende vorms wat ons van die Maan sien', 'The different shapes we see of the Moon'], [['Die verskillende kleure wat ons op die Maan se gesig sien', 'The different colours that we see on the Moon’s face'], ['Die tye wanneer die Maan opkom', 'The times when the Moon rises'], ['Die afstande tot die Maan', 'The distances to the Moon']], ['Dit is die verandering van vorm.', 'It is the change of shape.']),
    q(1, ['Hoe lank neem een maansiklus (nuwemaan tot nuwemaan)?', 'How long does one Moon cycle take (new Moon to new Moon)?'], ['Omtrent 29,5 dae', 'About 29.5 days'], [['Omtrent 7 dae', 'About 7 days'], ['Omtrent sewe dae lank', 'About seven days'], ['Omtrent 365 dae', 'About 365 days']], ['Dis ’n maanmaand.', 'It is a lunar month.']),
    q(1, ['Hoe lyk die Maan by volmaan?', 'What does the Moon look like at full Moon?'], ['Heeltemal rond en helder', 'Completely round and bright'], [['’n Dun sekel laag in die weste', 'A thin crescent low in the west'], ['Onsigbaar', 'Invisible'], ['Net die helfte', 'Just half']], ['Die hele verligte kant wys na ons.', 'The whole lit side faces us.']),
    q(1, ['Hoe lyk die Maan by nuwemaan?', 'What does the Moon look like at new Moon?'], ['Ons sien dit nie', 'We cannot see it'], [['Heeltemal rond', 'Completely round'], ['’n Helder helfte', 'A bright half'], ['’n Rooi bal', 'A red ball']], ['Die donker kant wys na ons.', 'The dark side faces us.']),
    q(2, ['Wanneer jy die Maan waarneem, wat moet dieselfde bly?', 'When you observe the Moon, what should stay the same?'], ['Die tyd en die plek waar jy kyk', 'The time and the place where you look'], [['Die vorm van die Maan', 'The shape of the Moon'], ['Die datum en die dag van die week in jou dagboek', 'The date and the day of the week written in your diary'], ['Die kleur van die lug', 'The colour of the sky']], ['Dan kan jy regverdig vergelyk.', 'Then you can compare fairly.']),
    q(2, ['Wat noem ons ’n Maan wat besig is om groter te word?', 'What do we call a Moon that is getting bigger?'], ['Groeiend', 'Waxing'], [['Krimpend', 'Waning'], ['Gebroke', 'Broken'], ['Stil', 'Still']], ['Groeiend = die verligte deel groei.', 'Waxing = the lit part grows.']),
    q(2, ['Wat is die volgorde van fases ná volmaan?', 'What is the order of phases after full Moon?'], ['Krimpende bolmaan, laaste kwartier, krimpende sekel, nuwemaan', 'Waning gibbous, last quarter, waning crescent, new Moon'], [['Eerste kwartier, groeiende bolmaan, volmaan, dan weer nuwemaan', 'First quarter, waxing gibbous, full Moon, then new Moon again'], ['Nuwemaan, groeiende sekel, volmaan, kwartier', 'New Moon, waxing crescent, full Moon, quarter'], ['Laaste kwartier, nuwemaan, volmaan, sekel', 'Last quarter, new Moon, full Moon, crescent']], ['Dit volg die siklus.', 'It follows the cycle.']),
    q(2, ['In Suid-Afrika, aan watter kant is die verligte deel van ’n groeiende Maan?', 'In South Africa, on which side is the lit part of a waxing Moon?'], ['Links', 'Left'], [['Regs', 'Right'], ['Bo', 'Top'], ['Onder', 'Bottom']], ['In die suide groei die Maan van links.', 'In the south the Moon grows from the left.']),
    q(2, ['Wat is ’n kwartier-Maan?', 'What is a quarter Moon?'], ['Die helfte van die skyf is verlig', 'Half of the disc is lit'], [['’n Kwart van die Maan se skyf is verlig', 'A quarter of the Moon’s disc is lit'], ['Die Maan is vier keer kleiner', 'The Moon is four times smaller'], ['Dit is die Maan op dag vier', 'It is day four']], ['Dit staan een kwart deur die siklus.', 'It stands one quarter through the cycle.']),
    q(2, ['Wanneer kom die Maan elke dag gemiddeld op?', 'On average, when does the Moon rise each day?'], ['Omtrent 50 minute later', 'About 50 minutes later'], [['Omtrent 50 minute vroeër', 'About 50 minutes earlier'], ['Op dieselfde tyd', 'At the same time'], ['Omtrent 5 minute later', 'About 5 minutes later']], ['Die Maan beweeg verder om die Aarde.', 'The Moon moves further round the Earth.']),
    q(3, ['Volmaan is op 3 Mei. Wanneer is die volgende volmaan omtrent?', 'Full Moon is on 3 May. When is the next full Moon about?'], ['Omtrent 2 Junie', 'About 2 June'], [['Omtrent 10 Mei', 'About 10 May'], ['Omtrent 18 Mei', 'About 18 May'], ['Omtrent 3 Julie', 'About 3 July']], ['29 of 30 dae later.', '29 or 30 days later.']),
    q(3, ['Volmaan op 3 Mei. Wanneer is nuwemaan omtrent?', 'Full Moon on 3 May. When is new Moon about?'], ['Omtrent 18 Mei', 'About 18 May'], [['Omtrent 10 Mei', 'About 10 May'], ['Omtrent 3 Mei', 'About 3 May'], ['Omtrent 2 Junie', 'About 2 June']], ['14 tot 15 dae later.', '14 to 15 days later.']),
    q(3, ['Jy sien ’n dun sekel net ná sononder in die weste. Watter fase is dit waarskynlik?', 'You see a thin crescent just after sunset in the west. Which phase is it probably?'], ['Groeiende sekel', 'Waxing crescent'], [['Krimpende sekel', 'Waning crescent'], ['Volmaan', 'Full Moon'], ['Laaste kwartier', 'Last quarter']], ['Die groeiende Maan sien jy in die aand.', 'You see the waxing Moon in the evening.']),
    q(3, ['Wanneer kom ’n volmaan op?', 'When does a full Moon rise?'], ['Omtrent by sononder', 'Around sunset'], [['Omtrent by sonop', 'Around sunrise'], ['Omtrent middernag in die nag', 'Around midnight'], ['Omtrent middag', 'Around noon']], ['Dis teenoor die Son.', 'It is opposite the Sun.']),
    q(3, ['Dag 15 van jou dagboek wys ’n heelrond Maan. Dag 22?', 'Day 15 of your diary shows a round Moon. Day 22?'], ['Omtrent ’n halwe Maan met die verligte kant regs', 'About a half Moon with the lit side on the right'], [['Omtrent ’n halwe Maan met die verligte kant links', 'About a half Moon with the lit side on the left'], ['Nog ’n volmaan', 'Another full Moon, exactly the same as on day 15 again'], ['Nuwemaan', 'New Moon']], ['Dit is die laaste kwartier.', 'It is the last quarter.']),
    q(3, ['Watter fase sien jy in die oggend voor sonop?', 'Which phase do you see in the morning before sunrise?'], ['Gewoonlik ’n krimpende Maan', 'Usually a waning Moon'], [['’n Groeiende sekel in die weste', 'A waxing crescent moon'], ['Nuwemaan', 'New Moon'], ['Altyd volmaan', 'Always full Moon']], ['Die krimpende Maan kom laat op.', 'The waning Moon rises late.']),
    q(4, ['Hoekom lyk die Maan elke aand anders?', 'Why does the Moon look different every evening?'], ['Ons sien ’n ander deel van die verligte helfte soos dit om die Aarde wentel', 'We see a different part of the lit half as it orbits the Earth'], [['Die Aarde se skaduwee val elke aand op ’n ander plek op die Maan en bedek dit', 'The Earth’s shadow falls differently on the Moon every evening'], ['Die Maan verander elke aand self van grootte', 'The Moon itself changes size every evening'], ['Wolke bedek ’n ander deel elke aand', 'Clouds cover a different part every evening']], ['Die Son verlig altyd die helfte.', 'The Sun always lights half.']),
    q(4, ['By nuwemaan is die Maan …', 'At new Moon the Moon is …'], ['Tussen die Aarde en die Son, met sy donker kant na ons', 'Between the Earth and the Sun, with its dark side towards us'], [['Agter die Aarde, in sy skaduwee, met sy verligte kant na ons', 'Behind the Earth, in its shadow, with its lit side towards us'], ['Binne die Aarde se skaduwee', 'Inside the Earth’s shadow'], ['Ver weg van die Aarde en die Son', 'Far from the Earth and the Sun']], ['Die verligte kant wys na die Son.', 'The lit side faces the Sun.']),
    q(4, ['’n Leerder sê die Aarde se skaduwee maak die fases. Wat is verkeerd?', 'A learner says the Earth’s shadow makes the phases. What is wrong?'], ['Fases kom van ons uitsig op die verligte helfte; die Aarde se skaduwee gee ’n verduistering', 'Phases come from our view of the lit half; the Earth’s shadow causes an eclipse'], [['Niks is verkeerd nie, want die Aarde se skaduwee maak al die fases van die Maan elke enkele maand', 'Nothing is wrong, because the Earth’s shadow makes all of the Moon’s phases every month'], ['Die Maan het geen skaduwee nie', 'The Moon has no shadow'], ['Fases kom van wolke', 'Phases come from clouds']], ['Maansverduistering is nie die maandelikse fase nie.', 'A lunar eclipse is not the monthly phase.']),
    q(4, ['Die dagboek wys: Dag 8 eerste kwartier. Wanneer is die volgende eerste kwartier omtrent?', 'The diary shows: Day 8 first quarter. When is the next first quarter about?'], ['Omtrent dag 37 (29 of 30 dae later)', 'About day 37 (29 or 30 days later)'], [['Omtrent dag 15, die heel volgende volmaan', 'About day 15, the very next full Moon'], ['Omtrent dag 16', 'About day 16'], ['Omtrent dag 22', 'About day 22']], ['Die siklus herhaal elke 29,5 dae.', 'The cycle repeats every 29.5 days.']),
    q(4, ['Hoekom sien ons by die Maan se nuwemaan niks?', 'Why do we see nothing at new Moon?'], ['Die verligte kant wys van ons af weg', 'The lit side faces away from us'], [['Die Maan is dan heeltemal weg', 'The Moon is then completely gone'], ['Die Aarde se skaduwee bedek dit', 'The Earth’s shadow covers it'], ['Die Maan is dan te naby aan die Aarde om gesien te word', 'The Moon is too close to the Earth']], ['Die Maan is nog daar, maar donker.', 'The Moon is still there, but dark.']),
    q(5, ['’n Leerder skryf: dag 1 sekel (links), dag 8 helfte (links), dag 15 rond, dag 22 helfte (regs). Wat sê dit van die siklus?', 'A learner writes: day 1 crescent (left), day 8 half (left), day 15 round, day 22 half (right). What does this tell about the cycle?'], ['Die verligte deel groei, dan krimp dit, en skuif van links na regs', 'The lit part grows, then shrinks, moving from left to right'], [['Die Maan word elke enkele dag kleiner en kleiner totdat dit heeltemal weg is', 'The Moon gets smaller and smaller every single day until it is gone'], ['Die Maan verander nooit', 'The Moon never changes'], ['Die verligte kant bly altyd links', 'The lit side always stays on the left']], ['Waxing links, waning regs.', 'Waxing left, waning right.']),
    q(5, ['As die volmaan om 18:00 opkom, wanneer ongeveer die dag daarna?', 'If the full Moon rises at 18:00, about when does it rise the next day?'], ['Omtrent 18:50', 'About 18:50'], [['Omtrent 18:00', 'About 18:00'], ['Omtrent 17:10', 'About 17:10'], ['Omtrent 19:50', 'About 19:50']], ['50 minute later.', '50 minutes later.']),
    q(5, ['Op ’n nag sien jy ’n halwe Maan met die verligte kant links en dit kom nie ná middernag op nie. Watter fase is dit?', 'One night you see a half Moon with the lit side on the left and it does not rise after midnight. Which phase is it?'], ['Eerste kwartier', 'First quarter'], [['Laaste kwartier', 'Last quarter moon'], ['Volmaan', 'Full Moon'], ['Nuwemaan', 'New Moon']], ['Links in die suide = groeiend = eerste kwartier.', 'Left in the south = waxing = first quarter.']),
  ],
};

export const UNITS_SPACE30: Unit[] = [U1, U2];
