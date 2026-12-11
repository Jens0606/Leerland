// Space, part 3: the extra units of the CAPS outline (year and day, Moon surface, planet data, telescopes,
// space exploration, Moon calendars and stories, why Earth supports life).
// Source note: CAPS Gr 6 says moons "give off their own heat and light": that is wrong, a moon only reflects
// sunlight (taught in space-moon-surface). The Moon's phases repeat every 29.5 days; one orbit takes 27.3 days.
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

/** A Moon disc as SVG: `lit` = fraction of the disc that is lit (0..1); waxing = lit on the left (southern sky). */
const moonSvg = (cx: number, cy: number, r: number, lit: number, waxing: boolean): string => {
  const dark = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#5b5f70" stroke="#333" stroke-width="2"/>`;
  let shape = '';
  if (lit >= 0.99) shape = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f6f0d0"/>`;
  else if (lit > 0.01) {
    const rx = (r * Math.abs(1 - 2 * lit)).toFixed(1);
    const sweep = lit < 0.5 ? 1 : 0;
    const d = `M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} A${rx} ${r} 0 0 ${sweep} ${cx} ${cy - r}z`;
    shape = `<path d="${d}" fill="#f6f0d0"${waxing ? '' : ` transform="rotate(180 ${cx} ${cy})"`}/>`;
  }
  return `${dark}${shape}<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#333" stroke-width="2"/>`;
};

// ───────────────────────────── 1. Earth's year and day ─────────────────────────────
const U1: Unit = {
  id: 'space-earth-year-day',
  title: B('Die Aarde se dag en jaar', 'The Earth’s day and year'),
  blurb: B('Waarom het ons dag en nag, en hoekom het ons ’n skrikkeldag?', 'Why do we have day and night, and why is there a leap day?'),
  pic: 'globe-showing-europe-africa',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The planet Earth (year and day)' }, { grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: Movements of Earth and planets' }],
  pages: [
    P(
      ['Die Aarde draai', 'The Earth spins'],
      [
        'Die Aarde draai die hele tyd om ’n denkbeeldige lyn deur sy middel, van die Noordpool na die Suidpool. Hierdie lyn is die as. Een volle draai (rotasie) neem ongeveer 24 uur, en dit is een dag. Die Aarde draai van wes na oos, daarom lyk dit asof die Son in die ooste opkom en in die weste sak.',
        'The Earth spins all the time around an imaginary line through its middle, from the North Pole to the South Pole. This line is the axis. One full turn (rotation) takes about 24 hours, and that is one day. The Earth spins from west to east, so the Sun seems to rise in the east and set in the west.',
      ],
      { pic: 'globe-showing-europe-africa', fun: ['By die ewenaar beweeg jy deur die draai van die Aarde met ongeveer 1 670 km/h, vinniger as ’n verkeersvliegtuig, en jy voel niks.', 'At the equator you are carried along by the Earth’s spin at about 1 670 km/h, faster than a passenger jet, and you feel nothing.'] },
    ),
    P(
      ['Dag en nag', 'Day and night'],
      [
        'Die Son verlig altyd net die helfte van die Aarde. Die helfte wat na die Son kyk, het dag; die helfte wat wegkyk, het nag. Omdat die Aarde draai, beweeg ons plek elke dag in die sonlig in (sonop), deur die dag, en weer in die skaduwee uit (sonsondergang). Die Son beweeg dus nie om die Aarde nie: ons draai self.',
        'The Sun always lights only half of the Earth. The half facing the Sun has day; the half facing away has night. Because the Earth spins, our place moves into the sunlight every day (sunrise), through the day, and out into the shadow again (sunset). So the Sun does not move around the Earth: we are the ones turning.',
      ],
      {
        diagram: D(
          `<circle cx="-5" cy="150" r="62" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<g stroke="#f2b134" stroke-width="4" stroke-linecap="round"><line x1="70" y1="95" x2="125" y2="105"/><line x1="72" y1="150" x2="130" y2="150"/><line x1="70" y1="205" x2="125" y2="195"/></g>
<circle cx="260" cy="150" r="100" fill="#8cc4ee" stroke="#333" stroke-width="2"/>
<path d="M188 170 q14-26 34-22 q12 24-2 54 q-16 14-32-4z" fill="#9fd48a" stroke="#333" stroke-width="1.5"/>
<path d="M260 50 a100 100 0 0 1 0 200 z" fill="#2b3a67" opacity="0.8"/>
<circle cx="260" cy="150" r="100" fill="none" stroke="#333" stroke-width="2"/>
<line x1="278" y1="22" x2="242" y2="278" stroke="#333" stroke-width="2" stroke-dasharray="6 5"/>
<circle cx="278" cy="22" r="4" fill="#e04a4a" stroke="#333" stroke-width="1.5"/>
<line x1="260" y1="50" x2="260" y2="250" stroke="#fff" stroke-width="2" stroke-dasharray="3 5"/>`,
          [
            ['sun', 20, 150, ['Die Son', 'The Sun'], ['Die Son skyn die hele tyd; sy lig verlig die helfte van die Aarde.', 'The Sun shines all the time; its light lights up half of the Earth.']],
            ['day', 195, 120, ['Dagkant', 'Day side'], ['Hierdie kant kyk na die Son, dit is dag.', 'This side faces the Sun, so it is day.']],
            ['africa', 205, 180, ['Afrika in die lig', 'Africa in the light'], ['Op die dagkant is dit lig; hier is dit dag in Afrika.', 'On the day side it is light; here it is daytime in Africa.']],
            ['night', 325, 150, ['Nagkant', 'Night side'], ['Hierdie kant kyk weg van die Son, dit is nag.', 'This side faces away from the Sun, so it is night.']],
            ['edge', 260, 215, ['Sonop-sonsondergang-lyn', 'Sunrise and sunset line'], ['Plekke wat oor hierdie lyn draai, beleef sonop of sonsondergang.', 'Places that turn across this line have sunrise or sunset.']],
            ['axis', 278, 26, ['Die as (Noordpool)', 'The axis (North Pole)'], ['Die Aarde draai om hierdie skewe lyn.', 'The Earth spins around this tilted line.']],
          ],
        ),
      },
    ),
    P(
      ['Rondom die Son: ’n jaar', 'Around the Sun: a year'],
      [
        'Terselfdertyd wentel die Aarde ook om die Son. Hierdie beweging heet revolusie, en die pad is die wentelbaan. Een volle rondte neem 365¼ dae, en dit is een jaar. Die wentelbaan is amper ’n sirkel. Alle planete draai om hul asse en wentel om die Son.',
        'At the same time the Earth also moves around the Sun. This movement is called revolution, and the path is the orbit. One full trip takes 365¼ days, and that is one year. The orbit is almost a circle. All planets spin on their axes and revolve around the Sun.',
      ],
      {
        diagram: D(
          `<ellipse cx="200" cy="150" rx="150" ry="100" fill="none" stroke="#999" stroke-width="3" stroke-dasharray="8 6"/>
<circle cx="200" cy="150" r="30" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<g stroke="#f2b134" stroke-width="3" stroke-linecap="round"><line x1="200" y1="108" x2="200" y2="98"/><line x1="200" y1="192" x2="200" y2="202"/><line x1="158" y1="150" x2="148" y2="150"/><line x1="242" y1="150" x2="252" y2="150"/></g>
<g fill="#8cc4ee" stroke="#333" stroke-width="2"><circle cx="350" cy="150" r="13"/><circle cx="200" cy="50" r="13"/><circle cx="50" cy="150" r="13"/><circle cx="200" cy="250" r="13"/></g>
<polygon points="318.7,88.9 334.3,95.6 326.1,104.2" fill="#999" stroke="#999" stroke-width="2"/>`,
          [
            ['sun', 200, 150, ['Die Son', 'The Sun'], ['Die Aarde wentel om die Son in die middel.', 'The Earth orbits the Sun in the middle.']],
            ['orbit', 323, 207, ['Wentelbaan', 'Orbit'], ['Die pad van die Aarde om die Son. Die rigting is soos die pyl wys. (Die baan is amper sirkelvormig; hier skuins gesien.)', 'The Earth’s path around the Sun, in the direction of the arrow. (The orbit is almost circular; seen at a slant here.)']],
            ['start', 350, 150, ['Begin (dag 0)', 'Start (day 0)'], ['Die Aarde begin hier ’n jaar.', 'The Earth starts a year here.']],
            ['q1', 200, 50, ['Na ongeveer 91 dae', 'After about 91 days'], ['’n Kwart van die rondte is verby.', 'A quarter of the trip is done.']],
            ['q2', 50, 150, ['Na ongeveer 183 dae', 'After about 183 days'], ['Die helfte van die jaar is verby.', 'Half of the year has gone.']],
            ['q3', 200, 250, ['Na ongeveer 274 dae', 'After about 274 days'], ['Drie kwart van die rondte is gedoen; nog ’n kwart tot by die begin.', 'Three quarters of the trip is done; one more quarter to the start.']],
          ],
        ),
      },
    ),
    P(
      ['Skrikkeljaar', 'The leap year'],
      [
        'Ons kalender het gewoonlik 365 dae, maar ’n rondte duur 365¼ dae. Daardie ekstra kwart dag lyk klein, maar vier jaar saam maak ’n ekstra dag (4 × ¼ = 1). Daarom het elke vierde jaar 366 dae: ’n skrikkeljaar. Die ekstra dag is 29 Februarie. Sonder skrikkeljare sou ons kalender stadig van die seisoene af wegdryf.',
        'Our calendar usually has 365 days, but one trip takes 365¼ days. That extra quarter of a day seems small, but four years together make an extra day (4 × ¼ = 1). So every fourth year has 366 days: a leap year. The extra day is 29 February. Without leap years our calendar would slowly drift away from the seasons.',
      ],
      { pic: 'calendar', fun: ['As jy op 29 Februarie gebore is, het jy net elke vier jaar ’n “regte” verjaarsdag.', 'If you were born on 29 February you have a “real” birthday only every four years.'] },
    ),
    P(
      ['Ander planete, ander jare', 'Other planets, other years'],
      [
        'Hoe nader ’n planeet aan die Son is, hoe korter is sy jaar. Mercurius se jaar is net 88 Aarde-dae. Mars se jaar is 687 dae. Jupiter neem omtrent 12 jaar en Neptunus ongeveer 165 Aarde-jare. Dae verskil ook: Jupiter draai in omtrent 10 uur om sy as, maar Venus draai so stadig dat een draai (243 dae) langer duur as sy jaar (225 dae).',
        'The closer a planet is to the Sun, the shorter its year. Mercury’s year is only 88 Earth days. Mars’s year is 687 days. Jupiter takes about 12 years and Neptune about 165 Earth years. Days differ too: Jupiter spins in about 10 hours, but Venus spins so slowly that one spin (243 days) takes longer than its year (225 days).',
      ],
      { pic: 'ringed-planet' },
    ),
  ],
  asks: [
    A(1, ['Hoe noem ons die Aarde se draai om sy eie as?', 'What do we call the Earth’s turning around its own axis?'], ['Rotasie', 'Rotation'], [['Revolusie', 'Revolution'], ['Verduistering', 'Eclipse'], ['Fase', 'Phase']], ['Rotasie is die draai om die as; revolusie is die rondte om die Son.', 'Rotation is the spin on the axis; revolution is the trip around the Sun.']),
    A(1, ['Hoe lank neem een draai van die Aarde om sy as?', 'How long does one turn of the Earth on its axis take?'], ['Ongeveer 24 uur', 'About 24 hours'], [['Ongeveer 12 uur', 'About 12 hours'], ['Ongeveer 30 dae', 'About 30 days'], ['Ongeveer 365 dae', 'About 365 days']], ['Een draai is een dag.', 'One turn is one day.']),
    A(1, ['Hoe lank neem een rondte om die Son?', 'How long does one trip around the Sun take?'], ['Ongeveer 365¼ dae (een jaar)', 'About 365¼ days (one year)'], [['24 uur, of een volle dag', '24 hours, or one full day'], ['7 dae, of een volle week', '7 days, or one full week'], ['30 dae, of ongeveer een maand', '30 days, or about one month']], ['Dit is een jaar.', 'This is one year.']),
    A(1, ['Watter kant van die Aarde het nag?', 'Which side of the Earth has night?'], ['Die kant wat weg van die Son kyk', 'The side facing away from the Sun'], [['Die kant wat reguit na die Son toe wys', 'The side that is pointing towards the Sun'], ['Net die pole, wat altyd donker is', 'Only the poles, which are always dark'], ['Die kant wat na die Maan toe kyk', 'The side that faces towards the Moon']], ['Dit is in die Aarde se eie skaduwee.', 'It lies in the Earth’s own shadow.']),
    A(2, ['Hoekom het ons dag en nag?', 'Why do we have day and night?'], ['Die Aarde draai, so plekke draai na die Son toe en weg daarvan', 'The Earth spins, so places turn towards and away from the Sun'], [['Die Son beweeg elke dag in ’n groot kring om die Aarde', 'The Sun moves in a big circle around the Earth every day'], ['Die Aarde beweeg elke dag nader aan die Son en weer verder daarvan weg', 'The Earth moves closer to the Sun and then farther away every day'], ['Die Maan bedek die Son elke aand en blokkeer sy lig', 'The Moon covers the Sun every evening and blocks its light']], ['Dag en nag kom van die Aarde se rotasie.', 'Day and night come from the Earth’s rotation.']),
    A(2, ['Hoeveel dae het ’n gewone jaar?', 'How many days does an ordinary year have?'], ['365', '365'], [['360', '360'], ['366', '366'], ['355', '355']], ['Elke vierde jaar kry ’n ekstra dag.', 'Every fourth year gets an extra day.']),
    A(2, ['Watter maand kry ’n ekstra dag in ’n skrikkeljaar?', 'Which month gets an extra day in a leap year?'], ['Februarie, wat dan 29 dae het', 'February, which then has 29 days'], [['Januarie, wat reeds 31 dae het', 'January, which already has 31 days'], ['Junie, wat reeds 30 dae het', 'June, which already has 30 days'], ['Desember, wat reeds 31 dae het', 'December, which already has 31 days']], ['Die ekstra dag is 29 Februarie.', 'The extra day is 29 February.']),
    A(2, ['Om watter voorwerp wentel die Aarde?', 'Which object does the Earth orbit?'], ['Die Son', 'The Sun'], [['Die Maan', 'The Moon'], ['Jupiter', 'Jupiter'], ['Die Noordpool', 'The North Pole']], ['Die Aarde is een van die planete wat om die Son wentel.', 'The Earth is one of the planets that orbit the Sun.']),
    A(2, ['Wat is die denkbeeldige lyn waaromheen die Aarde draai?', 'What is the imaginary line around which the Earth spins?'], ['Die as', 'The axis'], [['Die ewenaar', 'The equator'], ['Die wentelbaan', 'The orbit'], ['Die horison', 'The horizon']], ['Die as loop van die Noordpool na die Suidpool.', 'The axis runs from the North Pole to the South Pole.']),
    A(2, ['Watter planeet het die kortste jaar?', 'Which planet has the shortest year?'], ['Mercurius, met ’n jaar van 88 dae', 'Mercury, with a year of 88 days'], [['Aarde, met ’n jaar van 365 dae', 'Earth, with a year of 365 days'], ['Jupiter, met ’n jaar van ongeveer 12 Aardejare', 'Jupiter, with a year of about 12 Earth years'], ['Neptunus, met ’n jaar van ongeveer 165 Aardejare', 'Neptune, with a year of about 165 Earth years']], ['Dit is die naaste aan die Son: net 88 dae.', 'It is the closest to the Sun: only 88 days.']),
    A(3, ['Hoekom het Mars ’n langer jaar as die Aarde?', 'Why does Mars have a longer year than the Earth?'], ['Dit is verder van die Son, so sy pad is langer', 'It is farther from the Sun, so its path is longer'], [['Dit draai baie stadiger om sy as as wat die Aarde doen', 'It spins much more slowly on its axis than Earth does'], ['Dit is kleiner as die Aarde, so dit beweeg stadiger', 'It is smaller than the Earth, so it moves more slowly'], ['Dit het twee mane wat dit terughou terwyl dit beweeg', 'It has two moons, which pull it back as it moves']], ['’n Jaar is een rondte om die Son; ’n groter baan neem langer.', 'A year is one trip around the Sun; a bigger orbit takes longer.']),
    A(3, ['Hoeveel dae is daar in 3 gewone jare (nie skrikkeljare nie)?', 'How many days are there in 3 ordinary years (no leap years)?'], ['1 095', '1 095'], [['1 085', '1 085'], ['1 195', '1 195'], ['1 065', '1 065']], ['3 × 365 = 1 095.', '3 × 365 = 1 095.']),
    A(3, ['Hoekom voeg ons elke vier jaar ’n skrikkeldag by?', 'Why do we add a leap day every four years?'], ['’n Jaar is ongeveer 365¼ dae, en vier kwart dae maak een dag', 'A year is about 365¼ days, and four quarter days make one day'], [['Omdat Februarie te kort is en ’n paar ekstra dae nodig het om by te kom', 'Because February is too short and needs a few extra days to catch up'], ['Omdat die Maan elke vier jaar heeltemal ’n dag agter raak', 'Because the Moon falls a whole day behind every four years'], ['Omdat die Aarde elke vier jaar ’n dag stadiger draai', 'Because the Earth spins a day slower every four years']], ['4 × ¼ dag = 1 dag.', '4 × ¼ day = 1 day.']),
    A(3, ['Watter een van hierdie jare is ’n skrikkeljaar?', 'Which one of these years is a leap year?'], ['2032', '2032'], [['2030', '2030'], ['2031', '2031'], ['2033', '2033']], ['2032 kan in 4 gedeel word; dit is 2024 + 8.', '2032 can be divided by 4; it is 2024 + 8.']),
    A(3, ['Waarom lyk dit asof die Son in die ooste opkom?', 'Why does the Sun seem to rise in the east?'], ['Die Aarde draai van wes na oos en dra ons na die Son toe', 'The Earth spins from west to east, turning us towards the Sun'], [['Die Son beweeg elke dag van ooste na weste om die Aarde', 'The Sun travels from east to west around the Earth every day'], ['Die Son begin elke dag in die ooste omdat dit daar gemaak word', 'The Sun starts each day in the east because that is where it is made'], ['Die Maan stoot die Son elke oggend oor die oostelike horison op', 'The Moon pushes the Sun up over the eastern horizon each morning']], ['Dit is ons draai wat die Son laat “opkom”.', 'It is our spin that makes the Sun “rise”.']),
    A(3, ['’n Leerder draai ’n bal een keer om sy as terwyl ’n flitslig daarop skyn. Wat verteenwoordig dit?', 'A learner turns a ball once on its axis while a torch shines on it. What does this model?'], ['Een dag van die Aarde', 'One day of the Earth'], [['Een jaar van die Aarde', 'One year of the Earth'], ['Een maand van die Maan', 'One month of the Moon'], ['’n Verduistering', 'An eclipse']], ['Een draai om die as is een dag.', 'One turn on the axis is one day.']),
    A(4, ['Jupiter draai in omtrent 10 uur om sy as. Hoeveel Jupiter-dae pas in een Aarde-dag van 24 uur?', 'Jupiter spins in about 10 hours. How many Jupiter days fit into one Earth day of 24 hours?'], ['Meer as twee (24 ÷ 10 = 2,4)', 'A little more than two (24 ÷ 10 = 2.4)'], [['Net een, omdat ’n dag altyd een dag is', 'Just one, because a day is always one day'], ['Ongeveer 10, een vir elke uur van draai', 'About 10, one for each hour of spin'], ['Minder as een, omdat Jupiter stadiger draai', 'Less than one, because Jupiter spins more slowly']], ['24 ÷ 10 = 2,4.', '24 ÷ 10 = 2.4.']),
    A(4, ['Mercurius se jaar is 88 dae. Ongeveer hoeveel Mercurius-jare is daar in een Aarde-jaar?', 'Mercury’s year is 88 days. About how many Mercury years are there in one Earth year?'], ['Ongeveer 4', 'About 4'], [['Ongeveer 1', 'About 1'], ['Ongeveer 2', 'About 2'], ['Ongeveer 88', 'About 88']], ['365 ÷ 88 is ongeveer 4.', '365 ÷ 88 is about 4.']),
    A(4, ['Een draai van Venus duur 243 Aarde-dae, sy jaar 225 Aarde-dae. Wat is waar?', 'One spin of Venus takes 243 Earth days, its year 225 Earth days. Which is true?'], ['Sy dag is langer as sy jaar', 'Its day is longer than its year'], [['Sy jaar is langer as sy dag, soos op die Aarde', 'Its year is longer than its day, like on Earth'], ['Sy dag en jaar is ewe lank', 'Its day and year are equally long'], ['Sy dag is 24 uur', 'Its day is 24 hours']], ['243 is groter as 225.', '243 is bigger than 225.']),
    A(4, ['’n Kind is 33 Aarde-jare oud. Neptunus se jaar is 165 Aarde-jare. Hoeveel van ’n Neptunus-jaar is dit?', 'A person is 33 Earth years old. Neptune’s year is 165 Earth years. How much of a Neptune year is that?'], ['Een vyfde', 'One fifth'], [['Die helfte', 'Half'], ['Een tiende', 'One tenth'], ['Een volle jaar', 'One full year']], ['33 × 5 = 165, dus is 33 ’n vyfde van 165.', '33 × 5 = 165, so 33 is a fifth of 165.']),
    A(4, ['’n Meisie is op 29 Februarie 2024 gebore. In watter jaar kry sy haar derde “regte” 29 Februarie-verjaarsdag?', 'A girl is born on 29 February 2024. In which year does she have her third “real” 29 February birthday?'], ['2036', '2036'], [['2030', '2030'], ['2027', '2027'], ['2034', '2034']], ['Skrikkeljare: 2028, 2032, 2036.', 'Leap years: 2028, 2032, 2036.']),
    A(5, ['Die ewenaar is ongeveer 40 000 km lank en die Aarde draai in 24 uur. Ongeveer hoe vinnig word iemand by die ewenaar saamgedra?', 'The equator is about 40 000 km long and the Earth turns in 24 hours. About how fast is someone at the equator carried along?'], ['Ongeveer 1 700 km/h', 'About 1 700 km/h'], [['Ongeveer 170 km/h', 'About 170 km/h'], ['Ongeveer 17 000 km/h', 'About 17 000 km/h'], ['Ongeveer 40 000 km/h', 'About 40 000 km/h']], ['40 000 ÷ 24 is ongeveer 1 667.', '40 000 ÷ 24 is about 1 667.']),
    A(5, ['As ons nooit skrikkeldae bygevoeg het nie, met hoeveel dae sou ons kalender ná 100 jaar van die Son se rondtes af wees?', 'If we never added leap days, by how many days would our calendar be out after 100 years of real trips around the Sun?'], ['Ongeveer 25 dae', 'About 25 days'], [['Ongeveer 4 dae', 'About 4 days'], ['Ongeveer 100 dae', 'About 100 days'], ['Ongeveer 365 dae', 'About 365 days']], ['100 × ¼ dag = 25 dae.', '100 × ¼ day = 25 days.']),
    A(5, ['Stel die Aarde draai twee keer so vinnig, maar wentel nog in dieselfde tyd om die Son. Hoeveel dae sou ’n jaar dan ongeveer hê?', 'Suppose the Earth spun twice as fast but still took the same time to go round the Sun. About how many days would a year have then?'], ['Ongeveer 730', 'About 730'], [['Ongeveer 183', 'About 183'], ['Ongeveer 365', 'About 365'], ['Ongeveer 24', 'About 24']], ['Elke dag is dan 12 uur lank, dus pas twee keer soveel dae in dieselfde jaar.', 'Each day would then be 12 hours long, so twice as many days fit in the same year.']),
  ],
};

// ───────────────────────────── 2. The Moon up close ─────────────────────────────
const U2: Unit = {
  id: 'space-moon-surface',
  title: B('Die Maan van naby', 'The Moon up close'),
  blurb: B('Hoogland, “see” sonder water en ’n gesig wat altyd na ons kyk.', 'Highlands, “seas” without water and a face that always looks at us.'),
  pic: 'new-moon',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Moon' }, { grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: Movement of the Moon' }, { grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Solar System (features of the Moon)' }],
  pages: [
    P(
      ['Son, Aarde en Maan', 'Sun, Earth and Moon'],
      [
        'Die Son, die Aarde en die Maan is drie verskillende soorte voorwerpe. Die Son is ’n ster: ’n reuse bal warm gas wat sy eie lig maak. Die Aarde is ’n planeet: ’n klipbal wat om die Son wentel. Die Maan is ’n satelliet (’n maan): ’n klipbal wat om ’n planeet wentel. Die Aarde is ongeveer vier keer so wyd soos die Maan.',
        'The Sun, the Earth and the Moon are three different kinds of object. The Sun is a star: a huge ball of hot gas that makes its own light. The Earth is a planet: a ball of rock that orbits the Sun. The Moon is a satellite (a moon): a ball of rock that orbits a planet. The Earth is about four times as wide as the Moon.',
      ],
      { pic: 'sun-with-face' },
    ),
    P(
      ['Hooglande en “see”', 'Highlands and “seas”'],
      [
        'Met die blote oog sien jy ligte en donker kolle op die Maan. Die ligte dele is hooglande: ou, bergagtige rots vol krake. Die donker dele is groot, gladde vlaktes wat maria genoem word (“see” in Latyn). Vroeë sterrekundiges het gedink dis water, maar dis stolrots: lawa wat lank gelede oor lae gebiede gevloei en gestol het. Omdat die vlaktes jonger is, het hulle minder krake.',
        'With the naked eye you can see light and dark patches on the Moon. The light parts are highlands: old, mountainous rock full of craters. The dark parts are huge, smooth plains called maria (Latin for “seas”). Early astronomers thought they were water, but they are solid rock: lava that flowed over low areas long ago and set. Because the plains are younger, they have fewer craters.',
      ],
      {
        diagram: D(
          `<circle cx="200" cy="150" r="125" fill="#d9d4c3" stroke="#333" stroke-width="2"/>
<path d="M130 80 q40-30 80-10 q25 25 5 55 q-20 25 -55 20 q-45-10-30-65z" fill="#8d8f9e" stroke="#333" stroke-width="1.5"/>
<path d="M232 100 q40-10 60 25 q8 35 -20 45 q-30 5 -40-25 q-8-25 0-45z" fill="#8d8f9e" stroke="#333" stroke-width="1.5"/>
<path d="M205 175 q30-5 45 20 q0 25-30 25 q-28-5-15-45z" fill="#8d8f9e" stroke="#333" stroke-width="1.5"/>
<path d="M95 150 q25-5 30 20 q-5 25-30 18 q-12-20 0-38z" fill="#8d8f9e" stroke="#333" stroke-width="1.5"/>
<g fill="#bdb8a6" stroke="#333" stroke-width="1.5"><circle cx="170" cy="230" r="14"/><circle cx="130" cy="215" r="8"/><circle cx="300" cy="200" r="9"/><circle cx="110" cy="110" r="7"/></g>
<g stroke="#f4f0e2" stroke-width="2"><line x1="252" y1="232" x2="232" y2="262"/><line x1="252" y1="232" x2="262" y2="252"/><line x1="252" y1="232" x2="282" y2="235"/><line x1="252" y1="232" x2="272" y2="212"/></g>
<circle cx="252" cy="232" r="6" fill="#e9e4d2" stroke="#333" stroke-width="1.5"/>
<circle cx="200" cy="150" r="125" fill="none" stroke="#333" stroke-width="2"/>`,
          [
            ['maria', 175, 100, ['Maria (donker vlaktes)', 'Maria (dark plains)'], ['Gladde vlaktes van gestolde lawa; min krake.', 'Smooth plains of set lava; few craters.']],
            ['tranq', 205, 190, ['See van Rustigheid', 'Sea of Tranquility'], ['Hier het Apollo 11 in 1969 geland. Dis droë rots, nie water nie.', 'Apollo 11 landed here in 1969. It is dry rock, not water.']],
            ['high', 155, 248, ['Hoogland', 'Highlands'], ['Ligte, ou, bergagtige rots dik met krake.', 'Light, old, mountainous rock thick with craters.']],
            ['crater', 168, 230, ['Krater', 'Crater'], ['’n Ronde kom gemaak toe ’n rots uit die ruimte getref het.', 'A round bowl made when a rock from space struck.']],
            ['tycho', 252, 232, ['Krater met strale', 'Crater with rays'], ['Helder strale is gruis wat by die botsing uitgegooi is.', 'Bright rays are debris thrown out in the impact.']],
            ['crescent', 322, 150, ['Rand van die Maan', 'Edge of the Moon'], ['Ons sien net die nabykant; die agterkant het amper geen maria nie.', 'We see only the near side; the far side has hardly any maria.']],
          ],
        ),
        fun: ['Die agterkant van die Maan het byna geen donker vlaktes nie: dit is amper alles hoogland.', 'The far side of the Moon has almost no dark plains: it is nearly all highlands.'],
      },
    ),
    P(
      ['’n Spieël, nie ’n lamp nie', 'A mirror, not a lamp'],
      [
        'Die Maan maak nie sy eie lig of hitte nie. Hy skyn omdat sy rots sonlig terugkaats. Dit geld vir alle mane. (Party boeke sê verkeerdelik mane gee self lig; dis nie waar nie.) Die Maan kaats net ongeveer ’n agtste van die lig terug en is eintlik donker, soos ou teer. Wanneer jy ’n dun sekel sien, kan jy ook ’n flou gloed op die donker deel sien: aardskyn, sonlig wat van die Aarde teruggekaats is.',
        'The Moon does not make its own light or heat. It shines because its rock reflects sunlight. This is true of all moons. (Some books wrongly say moons give off their own light; that is not true.) The Moon reflects only about an eighth of the light and is really dark, like old tar. When you see a thin crescent you can also see a faint glow on the dark part: earthshine, sunlight reflected from the Earth.',
      ],
      { pic: 'crescent-moon' },
    ),
    P(
      ['Altyd dieselfde gesig', 'Always the same face'],
      [
        'Die Maan wentel in 27,3 dae (omtrent ’n maand) om die Aarde. Hy draai ook in 27,3 dae een keer om sy eie as. Omdat die twee tye ewe lank is, wys hy altyd dieselfde kant na ons: die nabykant. Die agterkant sien ons nooit van die Aarde af nie. Die Aarde en Maan reis saam om die Son. Die fases herhaal elke 29,5 dae, omdat die Aarde intussen verder om die Son beweeg het.',
        'The Moon orbits the Earth in 27.3 days (about a month). It also turns once on its own axis in 27.3 days. Because the two times are equal, it always shows the same side to us: the near side. We never see the far side from Earth. The Earth and Moon travel together around the Sun. The phases repeat every 29.5 days, because the Earth has moved farther around the Sun meanwhile.',
      ],
      {
        diagram: D(
          `<ellipse cx="200" cy="150" rx="140" ry="110" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="200" cy="150" r="38" fill="#8cc4ee" stroke="#333" stroke-width="2"/><path d="M185 140 q14-12 26 2 q2 18-14 20 q-16-6-12-22z" fill="#9fd48a"/>
<circle cx="340" cy="150" r="16" fill="#cfcab8" stroke="#333" stroke-width="2"/><circle cx="326" cy="150" r="4" fill="#2e7d32" stroke="#fff" stroke-width="1"/>
<circle cx="200" cy="40" r="16" fill="#cfcab8" stroke="#333" stroke-width="2"/><circle cx="200" cy="54" r="4" fill="#2e7d32" stroke="#fff" stroke-width="1"/>
<circle cx="60" cy="150" r="16" fill="#cfcab8" stroke="#333" stroke-width="2"/><circle cx="74" cy="150" r="4" fill="#2e7d32" stroke="#fff" stroke-width="1"/>
<circle cx="200" cy="260" r="16" fill="#cfcab8" stroke="#333" stroke-width="2"/><circle cx="200" cy="246" r="4" fill="#2e7d32" stroke="#fff" stroke-width="1"/>
<polygon points="310.7,82.5 323.2,87.5 314.2,95.5" fill="#999" stroke="#999" stroke-width="2"/>`,
          [
            ['earth', 200, 150, ['Aarde', 'Earth'], ['Die Maan wentel om die Aarde.', 'The Moon orbits the Earth.']],
            ['m1', 340, 150, ['Maan: begin', 'Moon: start'], ['Die groen kol is die nabykant en wys na die Aarde.', 'The green dot is the near side and points to the Earth.']],
            ['m2', 200, 40, ['Maan: ’n kwart van die baan', 'Moon: a quarter of the orbit'], ['Die Maan het ’n kwart gedraai, en die kol wys nog steeds na die Aarde.', 'The Moon has turned a quarter and the dot still points to the Earth.']],
            ['m3', 60, 150, ['Maan: die helfte', 'Moon: half way'], ['Halfpad: die Maan het die helfte van ’n draai gedoen.', 'Half way: the Moon has made half a turn.']],
            ['m4', 200, 260, ['Maan: driekwart', 'Moon: three quarters'], ['Die nabykant kyk steeds na die Aarde.', 'The near side still faces the Earth.']],
            ['orbit', 315, 213, ['Maan se wentelbaan', 'The Moon’s orbit'], ['Een rondte neem 27,3 dae. Nie op skaal geteken nie.', 'One trip takes 27.3 days. Not drawn to scale.']],
          ],
        ),
      },
    ),
  ],
  asks: [
    A(1, ['Watter een van hierdie is ’n ster?', 'Which one of these is a star?'], ['Die Son', 'The Sun'], [['Die Aarde', 'The Earth'], ['Die Maan', 'The Moon'], ['Mars', 'Mars']], ['Net die Son maak sy eie lig.', 'Only the Sun makes its own light.']),
    A(1, ['Wat is die donker, gladde vlaktes op die Maan se oppervlak?', 'What are the dark, smooth plains on the Moon’s surface called?'], ['Maria', 'Maria'], [['Hooglande', 'Highlands'], ['Krake', 'Craters'], ['Fases', 'Phases']], ['Maria is Latyn vir “see”.', 'Maria is Latin for “seas”.']),
    A(1, ['Maak die Maan sy eie lig?', 'Does the Moon make its own light?'], ['Nee, hy kaats net sonlig terug', 'No, it only reflects sunlight'], [['Ja, hy brand net soos die Son doen', 'Yes, it burns like the Sun does'], ['Ja, maar net wanneer dit volmaan is', 'Yes, but only when it is a full Moon'], ['Ja, uit die warm lawa onder sy oppervlak', 'Yes, from the hot lava under its surface']], ['Mane werk soos spieëls vir sonlig.', 'Moons work like mirrors for sunlight.']),
    A(1, ['Om wat wentel die Maan?', 'What does the Moon orbit?'], ['Die Aarde', 'The Earth'], [['Die Son', 'The Sun'], ['Mars', 'Mars'], ['Hy bly stil', 'It stays still']], ['’n Maan wentel om ’n planeet.', 'A moon orbits a planet.']),
    A(2, ['Hoe sien die hooglande van die Maan daar uit?', 'What do the Moon’s highlands look like?'], ['Lig, bergagtig en vol groot krake', 'Light, mountainous and full of big craters'], [['Donker en glad, met amper geen krake nie', 'Dark and smooth, with almost no craters at all'], ['Vol water, met diep mere en riviere', 'Full of water, with deep lakes and rivers'], ['Bedek met digte plante en groen woude', 'Covered in thick plants and green forests']], ['Hooglande is ou rots wat baie botsings gehad het.', 'Highlands are old rock that had many impacts.']),
    A(2, ['Waarvan is die donker maria gemaak?', 'What are the dark maria made of?'], ['Gestolde lawa', 'Set lava'], [['Water', 'Water'], ['Ys', 'Ice'], ['Sand soos in die Kalahari', 'Sand like in the Kalahari']], ['Lawa het oor lae gebiede gevloei en later gestol.', 'Lava flowed over low areas and later set.']),
    A(2, ['Ongeveer hoeveel keer so wyd soos die Maan is die Aarde?', 'About how many times as wide as the Moon is the Earth?'], ['Ongeveer 4 keer', 'About 4 times'], [['Ongeveer 40 keer', 'About 40 times'], ['Dieselfde grootte', 'The same size'], ['Ongeveer 400 keer', 'About 400 times']], ['Die Maan is omtrent ’n kwart so wyd.', 'The Moon is about a quarter as wide.']),
    A(2, ['Hoe lank neem die Maan om een keer om die Aarde te wentel?', 'How long does the Moon take to orbit the Earth once?'], ['Omtrent ’n maand, ongeveer 27 dae', 'About a month, roughly 27 days'], [['Omtrent ’n dag, een draai van die Aarde', 'About a day, one spin of the Earth'], ['Omtrent ’n week, een fase van die Maan', 'About a week, one phase of the Moon'], ['Omtrent ’n jaar, soos die Aarde om die Son', 'About a year, like the Earth around the Sun']], ['Dit is 27,3 dae.', 'It is 27.3 days.']),
    A(2, ['Watter kant van die Maan sien ons altyd van die Aarde af?', 'Which side of the Moon do we always see from Earth?'], ['Die nabykant', 'The near side'], [['Die agterkant', 'The far side'], ['Die Noordkant', 'The north side'], ['Daar is nie so ’n kant nie; ons sien alle kante', 'There is no such side; we see all sides']], ['Die ander kant bly weggedraai.', 'The other side stays turned away.']),
    A(2, ['Wat is ’n satelliet (maan)?', 'What is a satellite (moon)?'], ['’n Groot klipbal wat om ’n planeet wentel', 'A large ball of rock that orbits a planet'], [['’n Warm gasbal wat sy eie lig maak', 'A hot ball of gas that makes its own light'], ['’n Groot planeet wat om ’n verre ster wentel', 'A large planet that orbits a distant star'], ['’n Wolk van stof wat om die Son dryf', 'A cloud of dust floating around the Sun']], ['Die Maan is die Aarde se natuurlike satelliet.', 'The Moon is the Earth’s natural satellite.']),
    A(3, ['Hoekom sien ons altyd dieselfde kant van die Maan?', 'Why do we always see the same side of the Moon?'], ['Hy draai een keer om sy as in die tyd van een wentelbaan', 'It spins once on its axis in the time of one orbit'], [['Hy draai glad nie om sy as nie, so een kant kyk altyd na ons', 'It does not turn on its axis at all, so one side always faces us'], ['Hy draai elke dag een keer, gelyk met die Aarde se eie draai', 'It turns once every day, in step with the Earth’s own spin'], ['Die Aarde se swaartekrag hou ’n skild voor die agterkant', 'The Earth’s gravity holds a shield in front of the far side']], ['27,3 dae vir die draai en 27,3 dae vir die baan.', '27.3 days to turn and 27.3 days to orbit.']),
    A(3, ['Hoekom het die maria minder krake as die hooglande?', 'Why do the maria have fewer craters than the highlands?'], ['Hulle het later gevorm toe lawa die ou krake bedek het', 'They formed later when lava covered the old craters'], [['Daar tref minder rotse hulle omdat hulle so donker en glad is', 'Fewer rocks hit them because they are so dark and smooth'], ['Riviere van water het die ou krake lank gelede uitgewas', 'Rivers of water washed the old craters away long ago'], ['Sterk winde het die ou krake oor miljoene jaar gelyk geblaas', 'Strong winds blew the old craters flat over millions of years']], ['’n Jonger oppervlak het minder tyd gehad om getref te word.', 'A younger surface has had less time to be hit.']),
    A(3, ['Waar kom die flou gloed op die donker deel van ’n dun sekelmaan vandaan?', 'Where does the faint glow on the dark part of a thin crescent Moon come from?'], ['Sonlig wat van die Aarde af teruggekaats is', 'Sunlight that is reflected from the Earth'], [['Die Maan se eie hitte wat van binne gloei', 'The Moon’s own heat glowing from inside'], ['Sterlig wat van agter die Maan deur sy rand skyn', 'Starlight shining through from behind the Moon'], ['Lawa wat onder die Maan se oppervlak gloei', 'Lava glowing under the Moon’s surface']], ['Dit heet aardskyn.', 'It is called earthshine.']),
    A(3, ['Waarom is die Maan so helder al kaats hy net ’n agtste van die sonlig terug?', 'Why does the Moon look so bright although it reflects only an eighth of the sunlight?'], ['Dit is die naaste groot voorwerp en die naghemel is donker', 'It is the nearest large object and the night sky is dark'], [['Dit maak sy eie helder lig, maar net terwyl dit donker is in die nag', 'It makes its own bright light, but only while it is dark at night'], ['Dit is bedek met spieëlagtige glas wat alles weerkaats', 'It is covered with mirror-like glass that reflects everything'], ['Dit is groter as die Son, so dit gee meer lig af', 'It is bigger than the Sun, so it gives off more light']], ['Naby en ’n donker agtergrond maak dit helder.', 'Being near and against a dark background makes it look bright.']),
    A(3, ['Watter stelling oor die Maan is korrek?', 'Which statement about the Moon is correct?'], ['Hy kaats sonlig terug en maak nie self lig of hitte nie', 'It reflects sunlight and makes no light or heat of its own'], [['Hy gee sy eie lig, net baie minder as die Son doen', 'It gives its own light, just far less than the Sun does'], ['Hy maak sy eie lig, maar net op die donkerste helder nagte', 'It makes its own light, but only on the darkest clear nights'], ['Hy kaats die lig van die sterre en van die planete terug', 'It reflects the light of the stars and of the planets']], ['Alle mane word deur die Son verlig.', 'All moons are lit by the Sun.']),
    A(4, ['Apollo 11 het in die See van Rustigheid geland. Wat het die ruimtevaarders daar gevind?', 'Apollo 11 landed in the Sea of Tranquility. What did the astronauts find there?'], ['’n Droë, gladde vlakte van stolrots', 'A dry, smooth plain of solid rock'], [['’n Kalm see van water met ’n paar klein bootjies', 'A calm sea of water with a few small boats'], ['’n Diep meer vol ys, sneeu en water', 'A deep lake full of ice and snow'], ['’n Woud van dik, groen plante', 'A forest of thick, green plants']], ['Die “see” is net ’n ou naam; daar is geen water nie.', 'The “sea” is only an old name; there is no water.']),
    A(4, ['Watter kant van die Maan het waarskynlik meer krake en hooglande?', 'Which side of the Moon probably has more craters and highlands?'], ['Die agterkant, want hy het byna geen maria nie', 'The far side, because it has almost no maria on it'], [['Die nabykant, want hy het die meeste maria daarop', 'The near side, because it has the most maria on it'], ['Albei presies ewe veel, omdat hulle eenders lyk', 'Both exactly the same amount, since they look alike'], ['Nie een van hulle het enige krake of hoogland nie', 'Neither of them has any craters or highlands at all']], ['Maria bedek ou krake; sonder hulle bly die hooglande.', 'Maria cover old craters; without them the highlands remain.']),
    A(4, ['Die Maan wentel 27,3 dae om die Aarde. Ongeveer hoeveel keer wentel hy in een jaar (365 dae)?', 'The Moon orbits the Earth in 27.3 days. About how many times does it orbit in one year (365 days)?'], ['Ongeveer 13 keer', 'About 13 times'], [['Ongeveer 4 keer', 'About 4 times'], ['Ongeveer 30 keer', 'About 30 times'], ['Ongeveer 52 keer', 'About 52 times']], ['365 ÷ 27,3 is ongeveer 13,4.', '365 ÷ 27.3 is about 13.4.']),
    A(4, ['As die Aarde ’n bal van 10 cm wyd was, hoe groot sou die Maan ongeveer wees?', 'If the Earth were a ball 10 cm wide, about how big would the Moon be?'], ['’n Bal van ongeveer 3 cm', 'A ball of about 3 cm'], [['’n Bal van ongeveer 1 cm', 'A ball of about 1 cm'], ['’n Bal van ongeveer 6 cm', 'A ball of about 6 cm'], ['’n Bal van 10 cm', 'A ball of 10 cm']], ['Die Maan is ongeveer 0,27 keer die Aarde se wydte.', 'The Moon is about 0.27 times the Earth’s width.']),
    A(4, ['’n Handboek sê: “’n Maan gee sy eie lig en hitte af.” Wat is die fout?', 'A textbook says: “A moon gives off its own light and heat.” What is the mistake?'], ['’n Maan kaats net sonlig terug', 'A moon only reflects sunlight'], [['’n Maan gee net hitte af, nie lig nie', 'A moon gives off only heat, not light'], ['Net die Aarde se Maan gee lig af', 'Only the Earth’s Moon gives off light'], ['Daar is geen fout nie', 'There is no mistake']], ['Slegs sterre soos die Son maak self lig.', 'Only stars like the Sun make light themselves.']),
    A(3, ['Op watter manier verskil die Maan van die Aarde?', 'In which way does the Moon differ from the Earth?'], ['Dit het amper geen lug of water nie', 'It has almost no air or water'], [['Dit maak sy eie lig', 'It makes its own light'], ['Dit is groter as die Aarde', 'It is bigger than the Earth'], ['Dit wentel om die Son sonder die Aarde', 'It orbits the Sun without the Earth']], ['Daarom is daar geen weer op die Maan nie.', 'That is why there is no weather on the Moon.']),
    A(5, ['’n Ruimtevaarder op die nabykant van die Maan kyk na die Aarde. Wat sien hy oor ’n paar dae?', 'An astronaut on the Moon’s near side looks at the Earth. What does he see over a few days?'], ['Die Aarde bly amper op dieselfde plek in die lug', 'The Earth stays in almost the same place in the sky'], [['Die Aarde “sak” onder die horison soos die Son elke dag', 'The Earth “sets” below the horizon like the Sun every day'], ['Die Aarde spring van kant tot kant oor die lug', 'The Earth jumps from side to side across the sky'], ['Hy sien nooit die Aarde nie omdat dit te ver weg is', 'He never sees the Earth because it is too far away']], ['Die nabykant kyk altyd na die Aarde.', 'The near side always faces the Earth.']),
    A(5, ['Aardskyn is die helderste wanneer ons ’n dun sekelmaan sien. Hoekom?', 'Earthshine is brightest when we see a thin crescent Moon. Why?'], ['’n Ruimtevaarder op die Maan sou dan amper ’n volle, helder Aarde sien', 'An astronaut on the Moon would then see an almost full, bright Earth'], [['Dan is die Maan die naaste aan die Son, so sy eie oppervlak gloei die helderste', 'Then the Moon is closest to the Sun, so its own surface glows brightest'], ['Dan maak die Maan baie meer eie lig as gewoonlik', 'Then the Moon makes much more of its own light than usual'], ['Dan val die Aarde se skaduwee op die donker kant van die Maan', 'Then the Earth’s shadow falls on the dark side of the Moon']], ['Dun sekel by ons beteken amper “nuwe Maan”, en dan is die Aarde van die Maan af amper vol.', 'A thin crescent here means almost “new Moon”, and then the Earth seen from the Moon is almost full.']),
    A(5, ['Stel die Maan draai twee keer per baan om sy as. Wat sou ons dan sien?', 'Suppose the Moon turned twice on its axis per orbit. What would we see?'], ['Ons sou uiteindelik alle kante van die Maan sien', 'We would end up seeing all sides of the Moon in time'], [['Steeds net die nabykant, presies soos ons nou doen', 'Still only the near side, exactly as we do at the moment'], ['Net die agterkant, omdat die nabykant sou wegdraai', 'Only the far side, because the near side would turn away'], ['Die Maan sou nie meer enige sonlig terugkaats nie', 'The Moon would no longer reflect any sunlight at all']], ['Slegs wanneer draai en baan ewe lank neem, bly een kant na ons gekeer.', 'Only when the spin and the orbit take equally long does one side stay turned to us.']),
  ],
};

// ───────────────────────────── 3. Reading planet data ─────────────────────────────
// Sizes drawn at 1 px = 3 000 km across (radius px = diameter / 6 000): Jupiter 139 800 km, Saturn 116 500,
// Uranus 50 700, Neptune 49 200, Earth 12 740, Venus 12 100, Mars 6 780, Mercury 4 880 (Mercury drawn a bit large).
const U3: Unit = {
  id: 'space-planet-data',
  title: B('Planeetdata lees en vergelyk', 'Reading and comparing planet data'),
  blurb: B('Lees tabelle soos ’n sterrekundige en ontdek patrone in die sonnestelsel.', 'Read tables like an astronomer and spot patterns in the solar system.'),
  pic: 'ringed-planet',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Solar System' }],
  pages: [
    P(
      ['Agt planete in ’n ry', 'Eight planets in a row'],
      [
        'Die agt planete in volgorde vanaf die Son is Mercurius, Venus, Aarde, Mars, Jupiter, Saturnus, Uranus en Neptunus. Die vier binneste (Mercurius, Venus, Aarde, Mars) is klein klipplanete met ’n harde oppervlak. Die vier buitenste is reuse met geen harde oppervlak nie: Jupiter en Saturnus is gasreuse, Uranus en Neptunus word ysreuse genoem. Pluto is ’n dwergplaneet, soos Ceres in die asteroïdegordel.',
        'The eight planets in order from the Sun are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. The four inner ones (Mercury, Venus, Earth, Mars) are small rocky planets with a hard surface. The four outer ones are giants with no hard surface: Jupiter and Saturn are gas giants, Uranus and Neptune are called ice giants. Pluto is a dwarf planet, like Ceres in the asteroid belt.',
      ],
      { pic: 'ringed-planet' },
    ),
    P(
      ['Afstand en jaarlengte', 'Distance and year length'],
      [
        'Afstande van die Son (miljoen km): Mercurius 58, Venus 108, Aarde 150, Mars 228, Jupiter 778, Saturnus 1 430, Uranus 2 870, Neptunus 4 500. Jaarlengtes: Mercurius 88 dae, Venus 225 dae, Aarde 365 dae, Mars 687 dae, Jupiter 12 jaar, Saturnus 29 jaar, Uranus 84 jaar, Neptunus 165 jaar. Patroon: hoe verder van die Son, hoe langer die jaar, want die baan is langer en die planeet beweeg stadiger.',
        'Distances from the Sun (million km): Mercury 58, Venus 108, Earth 150, Mars 228, Jupiter 778, Saturn 1 430, Uranus 2 870, Neptune 4 500. Year lengths: Mercury 88 days, Venus 225 days, Earth 365 days, Mars 687 days, Jupiter 12 years, Saturn 29 years, Uranus 84 years, Neptune 165 years. Pattern: the farther from the Sun, the longer the year, because the orbit is longer and the planet moves more slowly.',
      ],
      { pic: 'hourglass-not-done' },
    ),
    P(
      ['Grootte', 'Size'],
      [
        'Die planete verskil baie in grootte. Wydte (km): Mercurius 4 880, Mars 6 780, Venus 12 100, Aarde 12 740, Neptunus 49 200, Uranus 50 700, Saturnus 116 500, Jupiter 139 800. Jupiter is ongeveer 11 keer so wyd soos die Aarde, en meer as 1 300 Aardes sou binne-in hom pas. Let op: die reuse is nie net groter nie, hulle is baie groter. Die prent wys die planete teen dieselfde skaal (die afstande is nie op skaal nie).',
        'The planets differ a lot in size. Widths (km): Mercury 4 880, Mars 6 780, Venus 12 100, Earth 12 740, Neptune 49 200, Uranus 50 700, Saturn 116 500, Jupiter 139 800. Jupiter is about 11 times as wide as Earth, and more than 1 300 Earths would fit inside it. Note that the giants are not just bigger, they are far bigger. The picture shows the planets at the same scale (the distances are not to scale).',
      ],
      {
        diagram: D(
          `<circle cx="57" cy="150" r="46.6" fill="#e8c9a0" stroke="#333" stroke-width="2"/>
<path d="M12 135 q45-10 90 0 M11 155 q46 8 92 0 M16 175 q40 8 82 0" fill="none" stroke="#c99a68" stroke-width="3"/>
<ellipse cx="154" cy="150" rx="62" ry="12" fill="none" stroke="#c9a96e" stroke-width="3" transform="rotate(-18 154 150)"/>
<circle cx="154" cy="150" r="38.8" fill="#f1dfa8" stroke="#333" stroke-width="2"/>
<path d="M116 150 q38 -12 76 0" fill="none" stroke="#c9a96e" stroke-width="2"/>
<circle cx="222" cy="150" r="16.9" fill="#a9e0e6" stroke="#333" stroke-width="2"/>
<circle cx="267" cy="150" r="16.4" fill="#6f8fe0" stroke="#333" stroke-width="2"/>
<circle cx="296" cy="150" r="4.2" fill="#8cc4ee" stroke="#333" stroke-width="1.5"/>
<circle cx="318" cy="150" r="4" fill="#f0c978" stroke="#333" stroke-width="1.5"/>
<circle cx="340" cy="150" r="3" fill="#e08a6a" stroke="#333" stroke-width="1.5"/>
<circle cx="362" cy="150" r="2.6" fill="#b9b3ab" stroke="#333" stroke-width="1.5"/>`,
          [
            ['jup', 57, 150, ['Jupiter', 'Jupiter'], ['Die grootste: 139 800 km wyd, ’n gasreus.', 'The biggest: 139 800 km wide, a gas giant.']],
            ['sat', 154, 150, ['Saturnus', 'Saturn'], ['116 500 km wyd, met pragtige ringe; ’n gasreus.', '116 500 km wide, with beautiful rings; a gas giant.']],
            ['ura', 222, 150, ['Uranus', 'Uranus'], ['50 700 km wyd, ’n ysreus.', '50 700 km wide, an ice giant.']],
            ['nep', 267, 150, ['Neptunus', 'Neptune'], ['49 200 km wyd, ’n ysreus; amper so groot soos Uranus.', '49 200 km wide, an ice giant; almost as big as Uranus.']],
            ['ear', 296, 150, ['Aarde', 'Earth'], ['12 740 km wyd, die grootste klipplaneet.', '12 740 km wide, the biggest rocky planet.']],
            ['ven', 318, 150, ['Venus', 'Venus'], ['12 100 km wyd, amper so groot soos die Aarde.', '12 100 km wide, almost as big as the Earth.']],
            ['mar', 340, 150, ['Mars', 'Mars'], ['6 780 km wyd, omtrent die helfte van die Aarde se wydte.', '6 780 km wide, about half the width of the Earth.']],
            ['mer', 362, 150, ['Mercurius', 'Mercury'], ['4 880 km wyd, die kleinste planeet. (Hier effens te groot geteken.)', '4 880 km wide, the smallest planet. (Drawn a little too large here.)']],
          ],
        ),
      },
    ),
    P(
      ['Temperatuur en mane', 'Temperature and moons'],
      [
        'Gemiddelde temperature: Mercurius 167 °C, Venus 464 °C, Aarde 15 °C, Mars −65 °C, Jupiter −110 °C, Saturnus −140 °C, Uranus −195 °C, Neptunus −200 °C. Dit raak koeler verder van die Son, maar Venus is die warmste planeet, nie Mercurius nie: sy dik wolke van koolstofdioksied hou hitte vas. Mercurius en Venus het geen mane nie, die Aarde het een, Mars twee. Die reuse het tientalle. (Die getal ontdekte mane verander soos ons beter teleskope kry.)',
        'Average temperatures: Mercury 167 °C, Venus 464 °C, Earth 15 °C, Mars −65 °C, Jupiter −110 °C, Saturn −140 °C, Uranus −195 °C, Neptune −200 °C. It gets cooler farther from the Sun, but Venus is the hottest planet, not Mercury: its thick carbon dioxide air traps heat. Mercury and Venus have no moons, Earth has one, Mars two. The giants have dozens. (The number of known moons changes as we build better telescopes.)',
      ],
      { pic: 'thermometer', fun: ['Op Venus is dit warm genoeg om lood te smelt, al is dit amper twee keer so ver van die Son as Mercurius.', 'On Venus it is hot enough to melt lead, although it is almost twice as far from the Sun as Mercury.'] },
    ),
    P(
      ['Dwergplanete en data lees', 'Dwarf planets and reading data'],
      [
        'Die asteroïdegordel tussen Mars en Jupiter bevat klein rotse en die dwergplaneet Ceres. Voorbij Neptunus is Pluto, Eris, Haumea en Makemake. ’n Dwergplaneet wentel om die Son, is rond, maar het nie sy baan skoongemaak van ander voorwerpe nie. Wanneer jy ’n tabel lees: kyk eers na die opskrifte en eenhede (km, dae, °C), soek dan die ry van die planeet en vergelyk getalle. Jy hoef nie die getalle te memoriseer nie.',
        'The asteroid belt between Mars and Jupiter contains small rocks and the dwarf planet Ceres. Beyond Neptune are Pluto, Eris, Haumea and Makemake. A dwarf planet orbits the Sun and is round, but has not cleared its path of other objects. When you read a table: look at the headings and units first (km, days, °C), then find the planet’s row and compare numbers. You do not have to memorise the numbers.',
      ],
      { pic: 'comet' },
    ),
  ],
  asks: [
    A(1, ['Watter planeet is die naaste aan die Son?', 'Which planet is closest to the Sun?'], ['Mercurius, ongeveer 58 miljoen km', 'Mercury, at about 58 million km'], [['Venus, op ongeveer 108 miljoen km', 'Venus, at about 108 million km'], ['Mars, op ongeveer 228 miljoen km', 'Mars, at about 228 million km'], ['Aarde, op ongeveer 150 miljoen km', 'Earth, at about 150 million km']], ['Mercurius is die eerste in die ry.', 'Mercury is first in the row.']),
    A(1, ['Hoeveel planete is daar in ons sonnestelsel?', 'How many planets are there in our solar system?'], ['8', '8'], [['9', '9'], ['7', '7'], ['10', '10']], ['Pluto is ’n dwergplaneet.', 'Pluto is a dwarf planet.']),
    A(1, ['Watter planeet is die grootste?', 'Which planet is the biggest?'], ['Jupiter', 'Jupiter'], [['Saturnus', 'Saturn'], ['Aarde', 'Earth'], ['Neptunus', 'Neptune']], ['Jupiter is 139 800 km wyd.', 'Jupiter is 139 800 km wide.']),
    A(1, ['Watter een is ’n dwergplaneet?', 'Which one is a dwarf planet?'], ['Pluto', 'Pluto'], [['Mars', 'Mars'], ['Uranus', 'Uranus'], ['Venus', 'Venus']], ['Pluto, Ceres, Eris, Haumea en Makemake is dwergplanete.', 'Pluto, Ceres, Eris, Haumea and Makemake are dwarf planets.']),
    A(2, ['Watter vier planete is klipplanete?', 'Which four planets are rocky planets?'], ['Mercurius, Venus, Aarde en Mars', 'Mercury, Venus, Earth and Mars'], [['Jupiter, Saturnus, Uranus en Neptunus', 'Jupiter, Saturn, Uranus and Neptune'], ['Aarde, Mars, Jupiter en Saturnus', 'Earth, Mars, Jupiter and Saturn'], ['Venus, Aarde, Uranus en Neptunus', 'Venus, Earth, Uranus and Neptune']], ['Die binneste vier het harde oppervlaktes.', 'The inner four have hard surfaces.']),
    A(2, ['Watter planeet het die langste jaar?', 'Which planet has the longest year?'], ['Neptunus', 'Neptune'], [['Mercurius', 'Mercury'], ['Jupiter', 'Jupiter'], ['Aarde', 'Earth']], ['Neptunus is die verste: 165 Aarde-jare.', 'Neptune is the farthest: 165 Earth years.']),
    A(2, ['Watter planeet is die warmste?', 'Which planet is the hottest?'], ['Venus', 'Venus'], [['Mercurius', 'Mercury'], ['Aarde', 'Earth'], ['Jupiter', 'Jupiter']], ['Venus se lug hou hitte vas: 464 °C.', 'Venus’s air traps heat: 464 °C.']),
    A(2, ['’n Tabel gee “Wydte (km)”. In watter eenheid word die grootte gemeet?', 'A table gives “Width (km)”. In what unit is the size measured?'], ['Kilometer', 'Kilometres'], [['Grade Celsius', 'Degrees Celsius'], ['Dae', 'Days'], ['Kilogram', 'Kilograms']], ['km beteken kilometer.', 'km stands for kilometres.']),
    A(2, ['Watter twee planete het geen mane nie?', 'Which two planets have no moons?'], ['Mercurius en Venus, die twee naaste aan die Son', 'Mercury and Venus, the two closest to the Sun'], [['Aarde en Mars, die twee rotsagtige planete ná Venus', 'Earth and Mars, the two rocky planets after Venus'], ['Mars en Jupiter, wat ver van mekaar af is', 'Mars and Jupiter, which are far from each other'], ['Venus en Aarde, die twee met amper dieselfde grootte', 'Venus and Earth, the two most similar in size']], ['Die Aarde het een maan, Mars twee.', 'Earth has one moon, Mars two.']),
    A(2, ['Watter twee planete word ysreuse genoem?', 'Which two planets are called ice giants?'], ['Uranus en Neptunus', 'Uranus and Neptune'], [['Jupiter en Saturnus', 'Jupiter and Saturn'], ['Mars en Venus', 'Mars and Venus'], ['Saturnus en Uranus', 'Saturn and Uranus']], ['Jupiter en Saturnus is gasreuse.', 'Jupiter and Saturn are gas giants.']),
    A(3, ['Wat is die patroon tussen afstand van die Son en jaarlengte?', 'What is the pattern between distance from the Sun and year length?'], ['Hoe verder van die Son, hoe langer die jaar', 'The farther from the Sun, the longer the year'], [['Hoe verder van die Son, hoe korter die jaar', 'The farther from the Sun, the shorter the year'], ['Afstand en jaarlengte het geen verband nie', 'Distance and year length are not related'], ['Net klipplanete se jaar verander met afstand', 'Only rocky planets’ years change with distance']], ['Verder beteken ’n langer baan en stadiger beweging.', 'Farther means a longer orbit and slower movement.']),
    A(3, ['Hoekom is Venus warmer as Mercurius, al is Mercurius nader aan die Son?', 'Why is Venus hotter than Mercury although Mercury is closer to the Sun?'], ['Venus se dik lug hou die hitte vas', 'Venus’s thick air traps the Sun’s heat'], [['Venus draai vinniger as Mercurius, so hy word warmer', 'Venus spins faster than Mercury does, so it heats up'], ['Venus het baie mane wat hitte afgee', 'Venus has many moons that give off heat'], ['Venus is groter as Jupiter, so hy hou meer hitte vas', 'Venus is bigger than Jupiter, so it holds more heat']], ['Dik koolstofdioksied-lug werk soos ’n kombers.', 'Thick carbon dioxide air works like a blanket.']),
    A(3, ['Watter planeet is nader aan die Aarde se grootte: Venus of Mars?', 'Which planet is closer to Earth’s size: Venus or Mars?'], ['Venus (12 100 km teenoor 12 740 km)', 'Venus (12 100 km compared with 12 740 km)'], [['Mars (6 780 km teenoor 12 740 km)', 'Mars (6 780 km compared with 12 740 km)'], ['Albei presies dieselfde, ongeveer 12 740 km elk', 'Both exactly the same, about 12 740 km each'], ['Nie een nie; albei is groter as die Aarde', 'Neither; both are bigger than the Earth']], ['12 740 − 12 100 = 640 km verskil; 12 740 − 6 780 is byna 6 000.', '12 740 − 12 100 = 640 km difference; 12 740 − 6 780 is nearly 6 000.']),
    A(3, ['’n Tabel wys planeet X: afstand 3 000 miljoen km, jaar 90 jaar, −190 °C. Waar pas dit die beste?', 'A table shows planet X: distance 3 000 million km, year 90 years, −190 °C. Which planet fits best?'], ['Uranus', 'Uranus'], [['Mars', 'Mars'], ['Aarde', 'Earth'], ['Jupiter', 'Jupiter']], ['Uranus is 2 870 miljoen km weg met ’n jaar van 84 jaar.', 'Uranus is 2 870 million km away with a year of 84 years.']),
    A(3, ['Wat maak ’n dwergplaneet anders as ’n planeet?', 'What makes a dwarf planet different from a planet?'], ['Dit het nie sy baan van ander voorwerpe skoongemaak nie', 'It has not cleared its path of other objects'], [['Dit wentel nie om die Son nie, maar eerder om ’n ander planeet', 'It does not orbit the Sun, but another planet instead'], ['Dit bestaan geheel en al uit gas sonder ’n vaste oppervlak', 'It is made entirely of gas with no solid surface'], ['Dit het geen swaartekrag nie, so dit kan niks aantrek nie', 'It has no gravity, so it cannot pull in anything']], ['Ceres deel sy baan met baie asteroïdes.', 'Ceres shares its orbit with many asteroids.']),
    A(3, ['Watter reeks is korrek vanaf die Son af?', 'Which order is correct, starting at the Sun?'], ['Mars, Jupiter, Saturnus', 'Mars, Jupiter, Saturn'], [['Jupiter, Mars, Saturnus', 'Jupiter, Mars, Saturn'], ['Saturnus, Jupiter, Mars', 'Saturn, Jupiter, Mars'], ['Mars, Saturnus, Jupiter', 'Mars, Saturn, Jupiter']], ['Die asteroïdegordel lê tussen Mars en Jupiter.', 'The asteroid belt lies between Mars and Jupiter.']),
    A(4, ['Neptunus is 4 500 miljoen km en Aarde 150 miljoen km van die Son. Hoeveel keer verder is Neptunus?', 'Neptune is 4 500 million km and Earth 150 million km from the Sun. How many times farther is Neptune?'], ['30 keer', '30 times'], [['3 keer', '3 times'], ['300 keer', '300 times'], ['45 keer', '45 times']], ['4 500 ÷ 150 = 30.', '4 500 ÷ 150 = 30.']),
    A(4, ['Jupiter se jaar is 12 Aarde-jare. Jy is 9 Aarde-jare oud. Hoeveel Jupiter-jare is jy ongeveer?', 'Jupiter’s year is 12 Earth years. You are 9 Earth years old. About how many Jupiter years old are you?'], ['Driekwart van ’n Jupiter-jaar (9 ÷ 12)', 'Three quarters of a Jupiter year (9 ÷ 12)'], [['Meer as 100 Jupiter-jare, omdat Jupiter reusagtig is', 'More than 100 Jupiter years, because Jupiter is huge'], ['Presies 9 Jupiter-jare, soos op Aarde', 'Exactly 9 Jupiter years, the same as on Earth'], ['Een en ’n half Jupiter-jaar (18 ÷ 12)', 'One and a half Jupiter years (18 ÷ 12)']], ['9 ÷ 12 = ¾.', '9 ÷ 12 = ¾.']),
    A(4, ['Die temperatuur by Jupiter is −110 °C en by Saturnus −140 °C. Hoeveel kouer is Saturnus?', 'The temperature at Jupiter is −110 °C and at Saturn −140 °C. How much colder is Saturn?'], ['30 grade', '30 degrees'], [['250 grade', '250 degrees'], ['3 grade', '3 degrees'], ['140 grade', '140 degrees']], ['140 − 110 = 30.', '140 − 110 = 30.']),
    A(4, ['Watter stelling volg uit die tabel: Mars is 228 en Aarde 150 miljoen km van die Son?', 'Which statement follows from the table: Mars is 228 and Earth 150 million km from the Sun?'], ['Mars is 78 miljoen km verder as die Aarde', 'Mars is 78 million km farther than the Earth'], [['Mars is 378 miljoen km verder as die Aarde', 'Mars is 378 million km farther than the Earth'], ['Mars is naby aan die Aarde, minder as 10 miljoen km', 'Mars is close to the Earth, less than 10 million km'], ['Mars is nader aan die Son as die Aarde', 'Mars is closer to the Sun than the Earth']], ['228 − 150 = 78.', '228 − 150 = 78.']),
    A(4, ['Op die prent is die Aarde 12,7 mm wyd. Ongeveer hoe wyd is Jupiter op dieselfde skaal?', 'On the picture the Earth is 12.7 mm wide. About how wide is Jupiter on the same scale?'], ['Ongeveer 14 cm', 'About 14 cm'], [['Ongeveer 1,4 cm', 'About 1.4 cm'], ['Ongeveer 1,4 m', 'About 1.4 m'], ['Ongeveer 14 mm', 'About 14 mm']], ['11 × 12,7 mm is ongeveer 140 mm = 14 cm.', '11 × 12.7 mm is about 140 mm = 14 cm.']),
    A(5, ['Hoekom is dit nie waar nie om te sê: “Hoe nader aan die Son, hoe warmer die planeet” van Mercurius tot Neptunus?', 'Why is it not fully true to say: “The closer to the Sun, the hotter the planet” from Mercury to Neptune?'], ['Venus is warmer as Mercurius, al is hy verder, weens sy dik lug', 'Venus is hotter than Mercury though farther away, thanks to thick air'], [['Neptunus is warmer as Aarde, al is hy omtrent dertig keer verder weg', 'Neptune is warmer than Earth, even though it is about thirty times farther away'], ['Mars is warmer as Venus, al is hy kleiner en verder uit', 'Mars is warmer than Venus, although it is smaller and farther out'], ['Die Son maak nie hitte nie, net lig wat die planete verwarm', 'The Sun makes no heat, only light, which warms the planets']], ['’n Reël het soms uitsonderings; Venus is die voorbeeld.', 'A rule sometimes has exceptions; Venus is the example.']),
    A(5, ['Ongeveer 11 Aardes langs mekaar span Jupiter se wydte, maar meer as 1 300 Aardes pas binne-in hom. Hoekom soveel meer?', 'About 11 Earths side by side span Jupiter’s width, yet more than 1 300 Earths fit inside it. Why so many more?'], ['’n Bol groei in drie rigtings: 11 × 11 × 11 is ongeveer 1 331', 'A ball grows in three directions: 11 × 11 × 11 is about 1 331'], [['Die Aardes word deur die druk van Jupiter se gas styf saamgepers', 'The Earths get squashed together by the pressure of Jupiter’s gas'], ['Jupiter is van binne hol, so hy kan veel meer bevat as sy grootte', 'Jupiter is hollow inside, so it can hold far more than its size'], ['11 × 11 = 121, en die res binne Jupiter is leë ruimte', '11 × 11 = 121, and the remaining space inside Jupiter is empty']], ['Volume hang van wydte × wydte × wydte af.', 'Volume depends on width × width × width.']),
    A(5, ['’n Sterrekundige ontdek ’n voorwerp met ’n jaar van 250 Aarde-jare, ver agter Neptunus, rond en 2 000 km wyd, in ’n gebied vol ander ysrotse. Wat is dit waarskynlik?', 'An astronomer finds an object with a year of 250 Earth years, far beyond Neptune, round and 2 000 km wide, in a region full of other icy rocks. What is it probably?'], ['’n Dwergplaneet', 'A dwarf planet'], [['’n Gasreus', 'A gas giant'], ['’n Klipplaneet soos Mars', 'A rocky planet like Mars'], ['’n Ster', 'A star']], ['Dit is klein, rond en deel sy gebied met ander voorwerpe.', 'It is small, round and shares its region with other objects.']),
  ],
};

// ───────────────────────────── 4. Telescopes and observatories ─────────────────────────────
const U4: Unit = {
  id: 'space-telescopes',
  title: B('Teleskope en sterrewagte', 'Telescopes and observatories'),
  blurb: B('Hoe ons ver sterre sien, van Galileo se buis tot SALT en MeerKAT in die Karoo.', 'How we see far-away stars, from Galileo’s tube to SALT and MeerKAT in the Karoo.'),
  pic: 'telescope',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: Systems for looking into space' }],
  pages: [
    P(
      ['Wat doen ’n teleskoop?', 'What does a telescope do?'],
      [
        'Sterre en planete is te ver en te dof vir ons oë. ’n Teleskoop versamel meer lig (of ander straling) as ons oë en maak ver voorwerpe helder en groter. Hoe wyer die lens of spieël, hoe meer lig word versamel: ’n spieël twee keer so wyd versamel vier keer soveel lig. Daarom kan groot teleskope baie dowwe sterre sien. ’n Teleskoop help sterrekundiges om inligting oor die heelal in te samel.',
        'Stars and planets are too far and too faint for our eyes. A telescope collects more light (or other radiation) than our eyes and makes far objects bright and bigger. The wider the lens or mirror, the more light is collected: a mirror twice as wide collects four times as much light. That is why big telescopes can see very faint stars. A telescope helps astronomers gather information about the universe.',
      ],
      { pic: 'telescope' },
    ),
    P(
      ['Galileo se teleskoop', 'Galileo’s telescope'],
      [
        'In 1609 het die Italiaanse wetenskaplike Galileo Galilei ’n teleskoop na die naghemel gewys, een van die eerstes wat dit gedoen het. ’n Eenvoudige breek-teleskoop het twee lense in ’n buis: ’n groot voorwerplens vooraan wat lig versamel en ’n klein oogstuk wat die beeld vergroot. Galileo het krake op die Maan en vier mane om Jupiter gesien.',
        'In 1609 the Italian scientist Galileo Galilei pointed a telescope at the night sky, one of the first to do so. A simple refracting telescope has two lenses in a tube: a big objective lens at the front that collects light, and a small eyepiece that magnifies the image. Galileo saw craters on the Moon and four moons around Jupiter.',
      ],
      {
        diagram: D(
          `<rect x="70" y="110" width="262" height="80" rx="6" fill="#d8dde6" stroke="#333" stroke-width="2"/>
<g stroke="#f2b134" stroke-width="3" fill="none" stroke-linejoin="round"><polyline points="10,125 95,125 230,150 290,170 365,170"/><polyline points="10,150 95,150 230,150 290,150 365,150"/><polyline points="10,175 95,175 230,150 290,130 365,130"/></g>
<ellipse cx="95" cy="150" rx="9" ry="42" fill="#bfe6f5" stroke="#333" stroke-width="2"/>
<ellipse cx="290" cy="150" rx="6" ry="24" fill="#bfe6f5" stroke="#333" stroke-width="2"/>
<ellipse cx="372" cy="150" rx="12" ry="18" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="374" cy="150" r="6" fill="#333"/>
<path d="M200 190 L170 275 M200 190 L230 275 M200 190 L200 270" stroke="#333" stroke-width="3"/>
<circle cx="10" cy="150" r="5" fill="#ffd54a" stroke="#333" stroke-width="1.5"/>`,
          [
            ['light', 25, 150, ['Lig van ’n ster', 'Light from a star'], ['Die lig van ’n baie ver ster kom amper in ewewydige strale aan.', 'Light from a very far star arrives in almost parallel rays.']],
            ['obj', 95, 108, ['Voorwerplens', 'Objective lens'], ['Die groot lens versamel baie lig en buig dit saam.', 'The big lens collects a lot of light and bends it together.']],
            ['tube', 170, 125, ['Buis', 'Tube'], ['Hou die lense op die regte afstand en hou strooilig uit.', 'Holds the lenses at the right distance and keeps stray light out.']],
            ['focus', 230, 150, ['Fokuspunt', 'Focus'], ['Hier kruis die strale en vorm ’n klein, helder beeld.', 'Here the rays cross and form a small, bright image.']],
            ['eye', 290, 108, ['Oogstuk', 'Eyepiece'], ['Die klein lens vergroot die beeld vir jou oog.', 'The small lens magnifies the image for your eye.']],
            ['viewer', 372, 150, ['Jou oog', 'Your eye'], ['Die oog sien nou ’n helder, groter beeld.', 'The eye now sees a bright, bigger image.']],
          ],
        ),
        fun: ['Galileo se teleskoop was kleiner as ’n kleinkind se speelgoedteleskoop van vandag, maar hy het die hemel vir die mensdom oopgemaak.', 'Galileo’s telescope was weaker than a modern toy telescope, but it opened the sky for humankind.'],
      },
    ),
    P(
      ['SALT in die Karoo', 'SALT in the Karoo'],
      [
        'Groot teleskope gebruik spieëls in plaas van lense. SALT (Southern African Large Telescope) by Sutherland in die Noord-Kaap is een van die grootste optiese teleskope op aarde. Sy spieël is ongeveer 11 m wyd en bestaan uit 91 seshoekige stukke, elk ongeveer 1 m wyd. Dit is die grootste enkele optiese teleskoop in die suidelike halfrond en is in 2005 geopen.',
        'Big telescopes use mirrors instead of lenses. SALT (the Southern African Large Telescope) at Sutherland in the Northern Cape is one of the largest optical telescopes on Earth. Its mirror is about 11 m wide and is made of 91 hexagonal pieces, each about 1 m across. It is the largest single optical telescope in the southern hemisphere and opened in 2005.',
      ],
      { pic: 'night-with-stars' },
    ),
    P(
      ['Radioteleskope: MeerKAT en die SKA', 'Radio telescopes: MeerKAT and the SKA'],
      [
        'Sterre en sterrestelsels stuur nie net sigbare lig uit nie, maar ook radiogolwe. ’n Radioteleskoop is ’n groot skottel wat hierdie onsigbare golwe versamel. MeerKAT, naby Carnarvon in die Karoo, het 64 skottels van 13,5 m elk. Dit is deel van die SKA (Square Kilometre Array), een van die grootste wetenskapprojekte ter wêreld, met skottels in Suid-Afrika en antennas in Australië. Rekenaars maak die data in beelde om.',
        'Stars and galaxies send out not only visible light but also radio waves. A radio telescope is a big dish that collects these invisible waves. MeerKAT, near Carnarvon in the Karoo, has 64 dishes of 13.5 m each. It is part of the SKA (Square Kilometre Array), one of the biggest science projects in the world, with dishes in South Africa and antennas in Australia. Computers turn the data into pictures.',
      ],
      {
        diagram: D(
          `<path d="M40 162 L52 192 L75 222 L72 240 L79 262 L108 268 L149 255 L190 258 L217 251 L240 245 L262 234 L292 208 L322 181 L345 150 L359 130 L350 112 L340 98 L328 57 L300 54 L270 70 L244 77 L224 97 L205 113 L157 116 L108 97 L108 161 Z" fill="#e8dfae" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<circle cx="253" cy="173" r="17" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M112 168 q40 -22 70 10 q30 -26 60 -8" fill="none" stroke="#8cc4ee" stroke-width="3"/>
<g fill="#e04a4a" stroke="#333" stroke-width="1.5"><path d="M122 218 l8 14 h-16z"/><path d="M149 193 l8 14 h-16z"/></g>
<g fill="#333"><circle cx="77" cy="252" r="5"/><circle cx="263" cy="121" r="5"/></g>`,
          [
            ['sutherland', 122, 225, ['Sutherland: SALT', 'Sutherland: SALT'], ['Die Southern African Large Telescope staan hier op ’n koue, droë, hoë plek.', 'The Southern African Large Telescope stands here on a cold, dry, high site.']],
            ['carnarvon', 149, 200, ['Carnarvon: MeerKAT', 'Carnarvon: MeerKAT'], ['64 radioskottels in die uitgestrekte, stil Karoo; die SKA se Suid-Afrikaanse deel.', '64 radio dishes in the wide, quiet Karoo; the SKA’s South African part.']],
            ['capetown', 77, 252, ['Kaapstad', 'Cape Town'], ['’n Groot stad met baie ligbesoedeling, ver van die teleskope.', 'A big city with a lot of light pollution, far from the telescopes.']],
            ['jhb', 263, 121, ['Johannesburg', 'Johannesburg'], ['Nog ’n groot stad; sterrekundiges bou nie teleskope in stede nie.', 'Another big city; astronomers do not build telescopes in cities.']],
            ['lesotho', 253, 173, ['Lesotho', 'Lesotho'], ['’n Land binne-in Suid-Afrika, net ter orientering.', 'A country inside South Africa, only for orientation.']],
            ['orange', 182, 178, ['Oranjerivier', 'Orange River'], ['Die Karoo lê suid van hierdie rivier; dit is droog met min wolke.', 'The Karoo lies south of this river area; it is dry with few clouds.']],
          ],
        ),
      },
    ),
    P(
      ['Waarom die donker Karoo?', 'Why the dark Karoo?'],
      [
        'Teleskope word ver van stede gebou. Stadsligte maak die naghemel helder, en dan is dowwe sterre onsigbaar (ligbesoedeling). Die Karoo het groot vlaktes, hoë droë lug met min wolke, en baie min mense. Vir radioteleskope is dit ook “radiostil”: geen selfoontorings of ander kragtige seine mag naby wees nie. Ruimteteleskope soos Hubble (1990) en James Webb (2021) wentel bokant die lug en vermy sulke probleme heeltemal.',
        'Telescopes are built far from cities. City lights make the night sky bright, and then faint stars cannot be seen (light pollution). The Karoo has wide plains, high dry air with few clouds, and very few people. For radio telescopes it is also “radio quiet”: no cell-phone towers or other strong signals may be near. Space telescopes like Hubble (1990) and James Webb (2021) orbit above the air and avoid such problems altogether.',
      ],
      { pic: 'satellite-antenna', fun: ['Die wet beskerm die Karoo se “radiostilte”: dit is verbode om kragtige radioseine naby die teleskope uit te stuur.', 'The law protects the Karoo’s “radio quiet”: it is forbidden to broadcast strong radio signals near the telescopes.'] },
    ),
  ],
  asks: [
    A(1, ['Waarvoor gebruik sterrekundiges ’n teleskoop?', 'What do astronomers use a telescope for?'], ['Om ver voorwerpe helderder en groter te sien', 'To see far objects brighter and bigger'], [['Om die weer hoog in die lug te verander', 'To change the weather high in the sky'], ['Om die sterre fisies nader aan die Aarde te trek', 'To pull the stars physically closer to Earth'], ['Om die Son tydens ’n verduistering uit te skakel', 'To switch off the Sun during an eclipse']], ['Dit versamel lig en vergroot die beeld.', 'It collects light and magnifies the image.']),
    A(1, ['Wie het in 1609 ’n teleskoop na die hemel gewys?', 'Who pointed a telescope at the sky in 1609?'], ['Galileo Galilei, ’n Italiaanse wetenskaplike', 'Galileo Galilei, an Italian scientist'], [['Neil Armstrong, ’n Amerikaanse ruimtevaarder', 'Neil Armstrong, an American astronaut'], ['Yuri Gagarin, ’n Russiese kosmonout', 'Yuri Gagarin, a Russian cosmonaut'], ['Isaac Newton, ’n Engelse wetenskaplike', 'Isaac Newton, an English scientist']], ['Galileo het die Maan se krake en Jupiter se mane gesien.', 'Galileo saw the Moon’s craters and Jupiter’s moons.']),
    A(1, ['In watter provinsie is die SALT-teleskoop?', 'In which province is the SALT telescope?'], ['Noord-Kaap, naby Sutherland', 'Northern Cape, near Sutherland'], [['Gauteng, naby Johannesburg en Pretoria', 'Gauteng, near Johannesburg and Pretoria'], ['KwaZulu-Natal, naby die Drakensberg', 'KwaZulu-Natal, near the Drakensberg'], ['Limpopo, naby die Waterberg', 'Limpopo, near the Waterberg']], ['Dit staan by Sutherland in die Karoo.', 'It stands at Sutherland in the Karoo.']),
    A(1, ['Wat versamel ’n radioteleskoop?', 'What does a radio telescope collect?'], ['Radiogolwe wat uit die ruimte kom', 'Radio waves coming from space'], [['Klankgolwe uit die ruimte wat ons kan hoor', 'Sound waves from space that we can hear'], ['Reën wat op die groot skottel neerval', 'Rain falling on the big dish'], ['Sonlig, om krag vir die skottel te maak', 'Sunlight, to make power for the dish']], ['Radiogolwe is onsigbaar vir ons oë.', 'Radio waves are invisible to our eyes.']),
    A(2, ['Wat doen die voorwerplens van ’n breek-teleskoop?', 'What does the objective lens of a refracting telescope do?'], ['Dit versamel lig en buig dit saam', 'It collects light and bends it together'], [['Dit maak self helder lig vir die oog', 'It makes bright light itself for the eye'], ['Dit kyk reguit in die sterrekundige se oog', 'It looks directly into the astronomer’s eye'], ['Dit hou die buis regop op sy staander', 'It holds the tube upright on its stand']], ['Die oogstuk vergroot dan die beeld.', 'The eyepiece then magnifies the image.']),
    A(2, ['Hoeveel lense het ’n eenvoudige breek-teleskoop?', 'How many lenses does a simple refracting telescope have?'], ['Twee', 'Two'], [['Een', 'One'], ['Vyf', 'Five'], ['Geen, dit gebruik spieëls', 'None, it uses mirrors']], ['’n Voorwerplens en ’n oogstuk.', 'An objective lens and an eyepiece.']),
    A(2, ['Wat gebruik groot moderne teleskope soos SALT om lig te versamel?', 'What do big modern telescopes like SALT use to collect light?'], ['’n Groot spieël', 'A big mirror'], [['’n Groot lens van glas soos ’n bril', 'A huge glass lens like a spectacle'], ['’n Skottel vir radiogolwe', 'A dish for radio waves'], ['’n Groot sonpaneel', 'A big solar panel']], ['SALT se spieël is ongeveer 11 m wyd.', 'SALT’s mirror is about 11 m wide.']),
    A(2, ['Watter teleskoop in die Karoo het 64 skottels?', 'Which telescope in the Karoo has 64 dishes?'], ['MeerKAT', 'MeerKAT'], [['Hubble', 'Hubble'], ['Galileo', 'Galileo'], ['SALT', 'SALT']], ['MeerKAT is deel van die SKA.', 'MeerKAT is part of the SKA.']),
    A(2, ['Wat is ligbesoedeling?', 'What is light pollution?'], ['Stadsligte wat die naghemel verhelder sodat dowwe sterre onsigbaar word', 'City lights brightening the night sky so faint stars cannot be seen'], [['Rook van fabrieke en veldbrande wat bedags die sonlig soos ’n kombers blokkeer', 'Smoke from factories and fires that blocks sunlight during the day'], ['Sterre wat so helder skyn dat hulle die sterrekundiges se oë beseer', 'Stars that shine so brightly that they damage the astronomers’ eyes'], ['Vuil en stof op die teleskoop se lens wat die beelde vertroebel', 'Dirt and dust on the telescope’s lens that blurs the pictures']], ['Daarom staan teleskope ver van stede.', 'That is why telescopes stand far from cities.']),
    A(2, ['Watter een is ’n ruimteteleskoop?', 'Which one is a space telescope?'], ['Hubble', 'Hubble'], [['SALT', 'SALT'], ['MeerKAT', 'MeerKAT'], ['Galileo se teleskoop', 'Galileo’s telescope']], ['Hubble wentel om die Aarde bokant die lug.', 'Hubble orbits the Earth above the air.']),
    A(3, ['Hoekom is die Karoo ’n goeie plek vir teleskope?', 'Why is the Karoo a good place for telescopes?'], ['Die lug is droog en helder, met min wolke en min ligte', 'The air is dry and clear, with few clouds and few lights'], [['Dit is naby die see, waar die koel, klam lug die teleskope help', 'It is close to the sea, where the cool, moist air helps the telescopes'], ['Dit het baie reën wat die spieëls skoon hou', 'It has a lot of rain that keeps the mirrors clean'], ['Dit is baie warm en vogtig, wat die lug bestendig hou', 'It is very hot and humid, which keeps the air steady']], ['Donker, droë lug gee die beste kyk.', 'Dark, dry air gives the best view.']),
    A(3, ['Hoekom maak ’n groter spieël dowwer sterre sigbaar?', 'Why does a bigger mirror make fainter stars visible?'], ['Hy versamel meer lig', 'It collects more light'], [['Hy maak die sterre warmer', 'It makes the stars hotter'], ['Hy bring die sterre nader', 'It brings the stars closer'], ['Hy skuif die ster se plek', 'It moves the star’s place']], ['Meer lig beteken ’n helderder beeld.', 'More light means a brighter image.']),
    A(3, ['Hoekom word radioteleskope ver van selfoontorings gebou?', 'Why are radio telescopes built far from cell-phone towers?'], ['Sterk menslike radioseine oorstem die swak seine uit die ruimte', 'Strong human radio signals drown out weak signals from space'], [['Torings blokkeer die sonlig wat die groot skottels nodig het om krag te maak', 'Towers block the sunlight that the big dishes need to make power'], ['Torings gee hitte af wat die skottels te warm maak om te werk', 'Towers give off heat that makes the dishes too hot to work'], ['Radiogolwe kan nie deur die lug naby ’n toring reis nie', 'Radio waves cannot travel through the air near a tower']], ['Daarom is die Karoo ’n “radiostil” gebied.', 'That is why the Karoo is a “radio quiet” area.']),
    A(3, ['Wat het Galileo met sy teleskoop gesien?', 'What did Galileo see with his telescope?'], ['Krake op die Maan en vier mane om Jupiter', 'Craters on the Moon and four moons of Jupiter'], [['Mense en kanale op die oppervlak van Mars', 'People and canals on the surface of Mars'], ['Reuse-vulkane op die oppervlak van die Son', 'Giant volcanoes on the surface of the Sun'], ['Dik groen woude wat op die wolke van Venus groei', 'Thick green forests growing on the clouds of Venus']], ['Dit was nuwe bewyse oor die sonnestelsel.', 'It was new evidence about the solar system.']),
    A(3, ['SALT se spieël bestaan uit 91 seshoekige stukke. Wat is hierdie metode se voordeel?', 'SALT’s mirror is made of 91 hexagonal pieces. What is an advantage of this method?'], ['’n Baie groot spieël kan uit kleiner stukke gebou word', 'A very large mirror can be built from smaller pieces'], [['Seshoekspieëls kan vinniger draai as ronde spieëls om te rig', 'Hexagon mirrors are faster at turning than round mirrors'], ['Dit laat die sterre kleiner en makliker om te tel lyk', 'It makes the stars look smaller and easier to count'], ['Dit gee genoeg lig om te sien sonder enige sterre', 'It gives enough light to see without any stars at all']], ['’n Een-stuk-spieël van 11 m sou moeilik wees om te maak.', 'A one-piece mirror of 11 m would be hard to make.']),
    A(3, ['Wat sê die SKA se naam “Square Kilometre Array” vir ons?', 'What does the SKA’s name “Square Kilometre Array” tell us?'], ['Baie antennas saam is beplan om ongeveer een vierkante kilometer te dek', 'Many antennas together were planned to cover about one square kilometre'], [['Dit staan op ’n vierkante stuk grond wat presies een kilometer aan elke kant is', 'It stands on a square piece of land that is exactly one kilometre on each side'], ['Dit kan net ’n kol van die lug sien wat een vierkante kilometer wyd is', 'It can see only a patch of the sky that is one square kilometre wide'], ['Dit is een enkele reuseskottel wat een kilometer wyd is', 'It is one single giant dish that is one kilometre wide']], ['Baie skottels saam gedra soos een reuse-teleskoop.', 'Many dishes together work like one giant telescope.']),
    A(4, ['’n Spieël A is 2 m wyd en spieël B is 4 m wyd. Hoeveel keer meer lig versamel B?', 'Mirror A is 2 m wide and mirror B is 4 m wide. How many times more light does B collect?'], ['4 keer', '4 times'], [['2 keer', '2 times'], ['8 keer', '8 times'], ['16 keer', '16 times']], ['Dubbel so wyd is 4 keer die oppervlak.', 'Twice as wide is 4 times the area.']),
    A(4, ['Ons oog se pupil is ongeveer 7 mm wyd en SALT se spieël ongeveer 11 m (11 000 mm). Ongeveer hoeveel keer wyer is SALT?', 'Our eye’s pupil is about 7 mm wide and SALT’s mirror about 11 m (11 000 mm). About how many times wider is SALT?'], ['Ongeveer 1 600 keer', 'About 1 600 times'], [['Ongeveer 16 keer', 'About 16 times'], ['Ongeveer 160 keer', 'About 160 times'], ['Ongeveer 16 000 keer', 'About 16 000 times']], ['11 000 ÷ 7 is ongeveer 1 570.', '11 000 ÷ 7 is about 1 570.']),
    A(4, ['Hoekom kan ’n kleiner teleskoop in die Karoo soms beter beelde gee as ’n groter een in die middel van ’n stad?', 'Why can a smaller telescope in the Karoo sometimes give better pictures than a bigger one in the middle of a city?'], ['Die Karoo-lug is donkerder en skoner, met baie minder ligte', 'The Karoo sky is darker and cleaner, with far fewer lights'], [['Kleiner spieëls versamel altyd meer lig as wat groter spieëls doen', 'Smaller mirrors always collect more light than bigger mirrors do'], ['Daar is geen swaartekrag in die Karoo nie, so spieëls bly plat', 'There is no gravity in the Karoo, so mirrors stay flat'], ['Die Karoo lê hoog genoeg om baie nader aan die sterre te wees', 'The Karoo is high enough to be much closer to the stars']], ['Ligbesoedeling en wolke is die vyande van sterrekykers.', 'Light pollution and clouds are the enemies of stargazers.']),
    A(4, ['MeerKAT het 64 skottels van 13,5 m. Ongeveer hoeveel meter is dit as 8 skottels langs mekaar staan?', 'MeerKAT has 64 dishes of 13.5 m. How many metres across would 8 dishes side by side be?'], ['108 m', '108 m'], [['27 m', '27 m'], ['864 m', '864 m'], ['10,8 m', '10.8 m']], ['8 × 13,5 = 108.', '8 × 13.5 = 108.']),
    A(4, ['Wat is die verskil tussen ’n optiese en ’n radioteleskoop?', 'What is the difference between an optical and a radio telescope?'], ['Optiese versamel sigbare lig; radio-teleskope versamel radiogolwe', 'Optical ones collect visible light; radio ones collect radio waves'], [['Optiese teleskope werk net bedags, terwyl radioteleskope net in die nag werk', 'Optical telescopes work only by day, while radio telescopes work only by night'], ['Radioteleskope vang die klank van die sterre se gesing op', 'Radio telescopes pick up the sound of the stars singing'], ['Optiese teleskope gebruik nie spieëls of lense nie, net skottels', 'Optical telescopes use neither mirrors nor lenses, only dishes']], ['Elke soort sien ’n ander soort straling uit die ruimte.', 'Each kind sees a different kind of radiation from space.']),
    A(5, ['Hubble wentel bokant die lug en sien tog nie altyd verder as SALT nie. Watter voordeel het ’n ruimteteleskoop in elk geval?', 'Hubble orbits above the air, yet it does not always see farther than SALT. What advantage does a space telescope have anyway?'], ['Die lug vertroebel nie sy beelde nie en daar is geen wolke nie', 'The air does not blur its pictures and there are no clouds'], [['Dit is soveel nader aan die sterre dat dit hulle amper kan aanraak', 'It is so much closer to the stars that it can almost touch them'], ['Dit kan jare lank sonder krag of sonlig werk', 'It can work for years without any power or sunlight'], ['Dit maak self helder lig sodat sterre nog helderder lyk', 'It makes bright light itself so that stars look even brighter']], ['Lug laat sterre flikker en vervaag; in die ruimte is die beeld skerp.', 'Air makes stars twinkle and blur; in space the picture is sharp.']),
    A(5, ['Spieël P versamel 9 keer soveel lig as spieël Q. Hoeveel keer wyer is P as Q?', 'Mirror P collects 9 times as much light as mirror Q. How many times wider is P than Q?'], ['3 keer', '3 times'], [['9 keer', '9 times'], ['81 keer', '81 times'], ['4,5 keer', '4.5 times']], ['Lig volg die oppervlak, wat die wydte × wydte is: 3 × 3 = 9.', 'Light follows the area, which is width × width: 3 × 3 = 9.']),
    A(5, ['’n Sterrekundige wil dowwe sterrestelsels fotografeer wat nie sigbare lig uitstuur nie, maar sterk radiogolwe. Wat moet sy gebruik?', 'An astronomer wants to study faint galaxies that send out almost no visible light but strong radio waves. What should she use?'], ['’n Radioteleskoop soos MeerKAT', 'A radio telescope like MeerKAT'], [['’n Eenvoudige breek-teleskoop met twee lense', 'A simple two-lens refracting telescope'], ['Die blote oog in die Karoo', 'The naked eye in the Karoo'], ['’n Verkyker', 'A pair of binoculars']], ['Net ’n radioteleskoop kan radiogolwe versamel.', 'Only a radio telescope can collect radio waves.']),
  ],
};

// ───────────────────────────── 5. Space exploration ─────────────────────────────
const U5: Unit = {
  id: 'space-exploration',
  title: B('Ruimteverkenning: vuurpyle, voertuie en satelliete', 'Space exploration: rockets, rovers and satellites'),
  blurb: B('Van Spoetnik tot die Mars-robot: hoe mense die ruimte binnegaan.', 'From Sputnik to the Mars robot: how people enter space.'),
  pic: 'rocket',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Natural Sciences and Technology', topic: 'Systems and Control: Rocket systems' }, { grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Systems and Control: Systems to explore the Moon and Mars' }],
  pages: [
    P(
      ['Hoe ’n vuurpyl werk', 'How a rocket works'],
      [
        'In ’n vuurpyl brand brandstof en maak baie warm gas. Die gas word met groot krag uit die agterkant gestoot, en die vuurpyl word vorentoe gestoot: soos ’n ballon wat wegvlieg wanneer die lug uitskiet. In die ruimte is daar geen lug nie, daarom dra die vuurpyl sy eie suurstof saam. Om in ’n wentelbaan te bly, moet ’n vuurpyl ongeveer 28 000 km/h bereik. Leë brandstoftenks word afgegooi (trappe), sodat die res ligter is.',
        'In a rocket, fuel burns and makes a lot of hot gas. The gas is pushed out of the back with great force, and the rocket is pushed forward: like a balloon that flies away when the air shoots out. In space there is no air, so the rocket carries its own oxygen. To stay in orbit, a rocket must reach about 28 000 km/h. Empty fuel tanks are dropped (stages), so that the rest is lighter.',
      ],
      {
        diagram: D(
          `<path d="M172 235 L140 250 L140 205 L172 190z" fill="#e57373" stroke="#333" stroke-width="2"/>
<path d="M228 235 L260 250 L260 205 L228 190z" fill="#e57373" stroke="#333" stroke-width="2"/>
<path d="M170 80 Q200 5 230 80z" fill="#e57373" stroke="#333" stroke-width="2"/>
<rect x="170" y="80" width="60" height="150" fill="#f4f4f4" stroke="#333" stroke-width="2"/>
<rect x="170" y="100" width="60" height="55" fill="#bfe6f5" stroke="#333" stroke-width="2"/>
<rect x="170" y="155" width="60" height="45" fill="#c8e6c9" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="62" r="9" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M182 230 L218 230 L228 262 L172 262z" fill="#b0b5bd" stroke="#333" stroke-width="2"/>
<path d="M178 264 Q200 312 222 264z" fill="#ffb74d" stroke="#333" stroke-width="2"/>
<path d="M188 266 Q200 296 212 266z" fill="#ffe082"/>`,
          [
            ['capsule', 200, 62, ['Kapsule (vrag)', 'Capsule (payload)'], ['Hier sit die ruimtevaarders, die satelliet of die ruimtetuig.', 'This holds the astronauts, the satellite or the spacecraft.']],
            ['fuel', 200, 128, ['Brandstoftenk', 'Fuel tank'], ['Die brandstof wat brand om warm gas te maak.', 'The fuel that burns to make hot gas.']],
            ['ox', 200, 178, ['Suurstoftenk', 'Oxygen tank'], ['Brandstof het suurstof nodig om te brand, en in die ruimte is daar geen lug nie.', 'Fuel needs oxygen to burn, and in space there is no air.']],
            ['engine', 200, 246, ['Enjin en spuitstuk', 'Engine and nozzle'], ['Die gas word hier uitgestoot.', 'The gas is pushed out here.']],
            ['flame', 200, 285, ['Uitlaatgas', 'Exhaust gas'], ['Warm gas wat agtertoe skiet; dit stoot die vuurpyl vorentoe.', 'Hot gas shooting backwards; it pushes the rocket forwards.']],
            ['fin', 150, 228, ['Vin', 'Fin'], ['Help om die vuurpyl reguit te hou.', 'Helps to keep the rocket straight.']],
          ],
        ),
        fun: ['’n Vuurpyl is meestal brandstof: ongeveer 90% van ’n vuurpyl se gewig by die lansering is brandstof.', 'A rocket is mostly fuel: about 90% of its weight at launch is fuel.'],
      },
    ),
    P(
      ['Mylpale', 'Milestones'],
      [
        'Op 4 Oktober 1957 het die Sowjetunie Spoetnik 1 gelanseer, die eerste kunsmatige satelliet: ’n bal wat om die Aarde gewentel en radio-“piepe” uitgestuur het. Op 12 April 1961 het Yuri Gagarin die eerste mens in die ruimte geword; hy het een keer om die Aarde gewentel. In 1963 was Valentina Tereshkova die eerste vrou. Op 20 Julie 1969 het Neil Armstrong en Buzz Aldrin (Apollo 11) op die Maan geloop.',
        'On 4 October 1957 the Soviet Union launched Sputnik 1, the first artificial satellite: a ball that orbited the Earth and sent out radio “beeps”. On 12 April 1961 Yuri Gagarin became the first human in space; he orbited the Earth once. In 1963 Valentina Tereshkova was the first woman. On 20 July 1969 Neil Armstrong and Buzz Aldrin (Apollo 11) walked on the Moon.',
      ],
      { pic: 'astronaut', fun: ['Spoetnik 1 was net so groot soos ’n strandbal (58 cm). Sy piepe kon deur radio-amateurs regoor die wêreld gehoor word.', 'Sputnik 1 was only as big as a beach ball (58 cm). Its beeps could be heard by radio amateurs around the world.'] },
    ),
    P(
      ['Satelliete en die Internasionale Ruimtestasie', 'Satellites and the International Space Station'],
      [
        'Ons het nou duisende satelliete. Hulle wys wolke vir weerberigte, stuur televisie- en selfoonseine, en help jou kar se GPS om jou posisie te vind. Suid-Afrikaners het ook klein satelliete gebou, soos SUNSAT van Stellenbosch (1999). Die Internasionale Ruimtestasie (ISS) wentel ongeveer 400 km bokant die Aarde teen ongeveer 28 000 km/h en doen een rondte in omtrent 90 minute. Ruimtevaarders dryf daar omdat hulle en die stasie saam om die Aarde val, nie omdat daar geen swaartekrag is nie.',
        'We now have thousands of satellites. They show clouds for weather reports, relay TV and cellphone signals, and help your car’s GPS to find your position. South Africans have also built small satellites, like SUNSAT from Stellenbosch (1999). The International Space Station (ISS) orbits about 400 km above the Earth at about 28 000 km/h and makes one trip in about 90 minutes. Astronauts float there because they and the station fall around the Earth together, not because there is no gravity.',
      ],
      { pic: 'satellite', fun: ['Mark Shuttleworth was in 2002 die eerste Suid-Afrikaner (en eerste Afrikaan) in die ruimte; hy het die ISS besoek.', 'In 2002 Mark Shuttleworth became the first South African (and first African) in space; he visited the ISS.'] },
    ),
    P(
      ['Voertuie op die Maan en Mars', 'Rovers on the Moon and Mars'],
      [
        'Ruimtevaarders het op die Maan ’n maanvoertuig (rover) bestuur, ’n ligte motor met wiele wat tot omtrent 10 km/h gery het. Op Mars bestuur geen mens nie: Mars-rovers is robotte wat van die Aarde af beheer word. Voorbeelde is Curiosity (2012) en Perseverance (2021). ’n Rover het wiele met asse, kameras, ’n robotarm om monsters te neem, ’n antenna vir radio en kragbronne: sonpanele of ’n klein kernbattery. Mense het nog nooit op Mars geloop nie.',
        'On the Moon astronauts drove a lunar rover, a light car with wheels that went up to about 10 km/h. On Mars nobody drives: Mars rovers are robots controlled from Earth. Examples are Curiosity (2012) and Perseverance (2021). A rover has wheels with axles, cameras, a robotic arm to take samples, an antenna for radio, and power sources: solar panels or a small nuclear battery. People have never walked on Mars.',
      ],
      {
        diagram: D(
          `<line x1="30" y1="248" x2="380" y2="248" stroke="#c9a77a" stroke-width="4"/>
<path d="M95 215 L150 215 M150 215 L205 215 M205 215 L260 215 M95 215 L125 180 M260 215 L240 180" stroke="#333" stroke-width="4" fill="none"/>
<rect x="115" y="140" width="165" height="45" rx="8" fill="#cfd6df" stroke="#333" stroke-width="2"/>
<polygon points="130,138 270,138 292,112 152,112" fill="#4a7fd1" stroke="#333" stroke-width="2"/>
<g stroke="#9fc1f0" stroke-width="1.5"><line x1="176" y1="138" x2="198" y2="112"/><line x1="222" y1="138" x2="244" y2="112"/></g>
<line x1="125" y1="140" x2="125" y2="95" stroke="#333" stroke-width="3"/><ellipse cx="125" cy="90" rx="16" ry="7" fill="#e0e0e0" stroke="#333" stroke-width="2" transform="rotate(-25 125 90)"/>
<line x1="262" y1="140" x2="262" y2="78" stroke="#333" stroke-width="4"/><rect x="248" y="62" width="34" height="18" rx="4" fill="#e0e0e0" stroke="#333" stroke-width="2"/><circle cx="278" cy="71" r="5" fill="#333"/>
<polyline points="280,170 322,185 346,155" fill="none" stroke="#333" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M346 155 l8 -10 M346 155 l12 2" stroke="#333" stroke-width="3" stroke-linecap="round"/>
<g fill="#6b6f78" stroke="#333" stroke-width="2"><circle cx="95" cy="222" r="24"/><circle cx="205" cy="222" r="24"/><circle cx="270" cy="222" r="24"/></g>
<g fill="#bfc3cb" stroke="#333" stroke-width="1.5"><circle cx="95" cy="222" r="8"/><circle cx="205" cy="222" r="8"/><circle cx="270" cy="222" r="8"/></g>`,
          [
            ['camera', 265, 71, ['Kameramas', 'Camera mast'], ['Kameras “sien” die terrein en neem foto’s vir wetenskaplikes op Aarde.', 'Cameras “see” the terrain and take pictures for scientists on Earth.']],
            ['antenna', 125, 90, ['Antenna', 'Antenna'], ['Stuur foto’s en data na die Aarde en ontvang bevele deur radio.', 'Sends pictures and data to Earth and receives commands by radio.']],
            ['solar', 210, 125, ['Sonpaneel', 'Solar panel'], ['Verander sonlig in elektrisiteit. (Curiosity en Perseverance gebruik ’n klein kernbattery.)', 'Turns sunlight into electricity. (Curiosity and Perseverance use a small nuclear battery.)']],
            ['body', 198, 162, ['Romp met rekenaar', 'Body with computer'], ['Binne is die rekenaar, battery en instrumente.', 'Inside are the computer, battery and instruments.']],
            ['arm', 335, 168, ['Robotarm', 'Robotic arm'], ['Neem klip- en grondmonsters en hou instrumente teen rotse.', 'Takes rock and soil samples and holds instruments against rocks.']],
            ['wheel', 205, 222, ['Wiel en as', 'Wheel and axle'], ['Elke wiel draai op ’n as met sy eie motor en het kloue vir ’n greep op los grond.', 'Each wheel turns on an axle with its own motor and has grips for loose ground.']],
          ],
        ),
      },
    ),
    P(
      ['Waarom robotte na Mars?', 'Why robots to Mars?'],
      [
        'Mars is ver: die reis duur omtrent sewe maande. Daar is geen asembare lug nie, dis baie koud en die ruimtestraling is gevaarlik. Robotte het nie kos, lug of ’n terugreis nodig nie en kos baie minder. Radioseine reis teen ligspoed, maar het tussen 3 en 22 minute nodig om een kant toe te kom. Daarom kan ’n ingenieur nie ’n rover regstreeks “bestuur” nie: hy stuur ’n plan, en die rover ry self ’n kort entjie.',
        'Mars is far: the journey takes about seven months. There is no breathable air, it is very cold and space radiation is dangerous. Robots need no food, air or return trip and cost much less. Radio signals travel at the speed of light, but need between 3 and 22 minutes to travel one way. So an engineer cannot “drive” a rover live: she sends a plan, and the rover drives a short stretch by itself.',
      ],
      { pic: 'robot' },
    ),
  ],
  asks: [
    A(1, ['Wat stoot ’n vuurpyl vorentoe?', 'What pushes a rocket forward?'], ['Warm gas wat uit die agterkant geskiet word', 'Hot gas shot out of its back end'], [['Die wind wat teen sy groot vinne druk soos teen ’n seil', 'The wind pushing against its big fins like a sail'], ['Die Maan se swaartekrag wat dit opwaarts trek', 'The Moon’s gravity pulling it upwards'], ['Sonlig wat teen sy puntige neus druk', 'Sunlight pushing on its pointed nose']], ['Soos ’n ballon wat leegloop.', 'Like a balloon that empties.']),
    A(1, ['Wat was Spoetnik 1?', 'What was Sputnik 1?'], ['Die eerste kunsmatige satelliet (1957)', 'The first artificial satellite (1957)'], [['Die eerste mens in die ruimte, in 1961', 'The first human in space, in 1961'], ['Die eerste Maan-voertuig, in 1970 geland', 'The first Moon rover, which landed in 1970'], ['Die eerste Mars-robot, in 1976 geland', 'The first Mars robot, which landed in 1976']], ['Dit is in 1957 gelanseer.', 'It was launched in 1957.']),
    A(1, ['Wie was die eerste mens in die ruimte?', 'Who was the first human in space?'], ['Yuri Gagarin', 'Yuri Gagarin'], [['Neil Armstrong', 'Neil Armstrong'], ['Buzz Aldrin', 'Buzz Aldrin'], ['Mark Shuttleworth', 'Mark Shuttleworth']], ['Gagarin het in 1961 om die Aarde gewentel.', 'Gagarin orbited the Earth in 1961.']),
    A(1, ['In watter jaar het mense die eerste keer op die Maan geloop?', 'In which year did people first walk on the Moon?'], ['1969', '1969'], [['1957', '1957'], ['1961', '1961'], ['1985', '1985']], ['Apollo 11 het op 20 Julie 1969 geland.', 'Apollo 11 landed on 20 July 1969.']),
    A(2, ['Hoekom dra ’n vuurpyl sy eie suurstof?', 'Why does a rocket carry its own oxygen?'], ['In die ruimte is daar geen lug nie', 'In space there is no air'], [['Die ruimtevaarders is bang vir die donker', 'The astronauts are afraid of the dark'], ['Suurstof maak die vuurpyl ligter as lug', 'Oxygen makes the rocket lighter than air'], ['Suurstof is die brandstof self', 'Oxygen is the fuel itself']], ['Brandstof brand slegs met suurstof.', 'Fuel only burns with oxygen.']),
    A(2, ['Watter een is ’n gebruik van satelliete?', 'Which one is a use of satellites?'], ['Foto’s van wolke vir die weerberig', 'Pictures of clouds for the weather report'], [['Reën laat val oor droë plase wanneer nodig', 'Making rain fall over dry farmland on demand'], ['Die Maan helderder maak op donker nagte', 'Making the Moon brighter on dark nights'], ['Nuwe sterre skep vir die naghemel', 'Creating new stars for the night sky']], ['Weer-, TV- en GPS-satelliete werk elke dag.', 'Weather, TV and GPS satellites work every day.']),
    A(2, ['Watter een is ’n Mars-rover?', 'Which one is a Mars rover?'], ['Curiosity', 'Curiosity'], [['Spoetnik 1', 'Sputnik 1'], ['Apollo 11', 'Apollo 11'], ['Gagarin', 'Gagarin']], ['Curiosity het in 2012 op Mars geland.', 'Curiosity landed on Mars in 2012.']),
    A(2, ['Wie het al op Mars geloop?', 'Who has walked on Mars?'], ['Niemand nie; net robotte het daar gery', 'Nobody; only robots have driven there'], [['Neil Armstrong, tydens die Apollo-program', 'Neil Armstrong, during the Apollo programme'], ['Twaalf ruimtevaarders, tydens die Apollo-sendings', 'Twelve astronauts, during the Apollo missions'], ['Yuri Gagarin, op sy beroemde 1961-reis', 'Yuri Gagarin, on his famous 1961 journey']], ['Mense het net tot op die Maan gegaan.', 'People have only gone as far as the Moon.']),
    A(2, ['Watter deel van ’n rover neem foto’s?', 'Which part of a rover takes pictures?'], ['Die kameras', 'The cameras'], [['Die wiele', 'The wheels'], ['Die sonpaneel', 'The solar panel'], ['Die robotarm', 'The robotic arm']], ['Kameras op ’n mas “sien” vir die rover.', 'Cameras on a mast “see” for the rover.']),
    A(2, ['Om wat wentel die ISS?', 'What does the ISS orbit?'], ['Die Aarde', 'The Earth'], [['Die Maan', 'The Moon'], ['Mars', 'Mars'], ['Die Son sonder die Aarde', 'The Sun without the Earth']], ['Dit is ongeveer 400 km bokant die Aarde.', 'It is about 400 km above the Earth.']),
    A(3, ['Wanneer ’n ballon se lug agtertoe uitskiet, vlieg die ballon vorentoe. Hoekom?', 'When a balloon’s air shoots out backwards the balloon flies forwards. Why?'], ['Die lug wat agtertoe gestoot word, stoot die ballon vorentoe', 'The air pushed backwards pushes the balloon forwards'], [['Die lug trek die ballon in die rigting van die plafon van die kamer', 'The air pulls the balloon towards the ceiling of the room'], ['Die ballon word ligter as lug terwyl dit leegloop', 'The balloon becomes lighter than air as it empties'], ['Die ballon wil van sy eie rubberhuid af wegvlug', 'The balloon wants to escape from its own rubber skin']], ['Dieselfde beginsel werk in ’n vuurpyl.', 'The same principle works in a rocket.']),
    A(3, ['Hoekom het ’n rover wiele met asse?', 'Why does a rover have wheels with axles?'], ['Die wiele draai op asse sodat die rover oor die grond kan rol', 'The wheels turn on axles so the rover can roll over the ground'], [['Die asse draai soos klein kragopwekkers en maak elektrisiteit vir die rover', 'The axles spin like small generators to make electricity for the rover'], ['Die wiele het kameras binne-in om die foto’s te neem', 'The wheels have cameras inside them to take the pictures'], ['Die wiele is eintlik antennas vir die radioskakel na die Aarde', 'The wheels are really aerials for the radio link to Earth']], ['’n Wiel en as is ’n eenvoudige masjien vir beweging.', 'A wheel and axle is a simple machine for movement.']),
    A(3, ['Hoekom word robotte eerste na Mars gestuur?', 'Why are robots sent to Mars first?'], ['Dit is gevaarlik en ver, en robotte het geen lug of kos nodig nie', 'It is dangerous and far, and robots need no air or food'], [['Robotte kan baie vinniger as mense deur die ruimte reis en kom eerste aan', 'Robots travel much faster than people and arrive first'], ['Mars het reeds mense daar wat die robotte kan help', 'Mars already has people there who can help the robots'], ['Mense mag volgens internasionale wet nie in die ruimte gaan nie', 'People are not allowed to travel into space by international law']], ['Die reis is sewe maande en daar is geen asembare lug nie.', 'The journey is seven months and there is no breathable air.']),
    A(3, ['Hoekom dryf ruimtevaarders in die ISS?', 'Why do astronauts float in the ISS?'], ['Hulle en die stasie val saam om die Aarde', 'They and the station fall around the Earth together'], [['Daar is glad geen swaartekrag op ’n hoogte van 400 km nie', 'There is no gravity at all at a height of 400 km above Earth'], ['Die Maan trek hulle opwaarts harder as wat die Aarde afwaarts trek', 'The Moon pulls them upwards harder than the Earth pulls down'], ['Die stasie is met helium gevul, wat alles daarbinne laat sweef', 'The station is filled with helium, which lifts everything inside it']], ['Die swaartekrag daar is nog byna soos op die grond.', 'Gravity there is still almost like on the ground.']),
    A(3, ['Hoe kry rovers soos Spirit en Opportunity hul krag?', 'How did rovers like Spirit and Opportunity get their power?'], ['Van sonpanele', 'From solar panels'], [['Van ’n lang kabel na die Aarde', 'From a long cable to Earth'], ['Van windmeule', 'From wind turbines'], ['Van brandstof soos ’n motor', 'From fuel like a car']], ['Sonpanele verander sonlig in elektrisiteit.', 'Solar panels turn sunlight into electricity.']),
    A(3, ['Watter lys is in die regte volgorde (vroegste eerste)?', 'Which list is in the right order (earliest first)?'], ['Spoetnik 1, Gagarin, Apollo 11', 'Sputnik 1, Gagarin, Apollo 11'], [['Gagarin, Spoetnik 1, Apollo 11', 'Gagarin, Sputnik 1, Apollo 11'], ['Apollo 11, Spoetnik 1, Gagarin', 'Apollo 11, Sputnik 1, Gagarin'], ['Spoetnik 1, Apollo 11, Gagarin', 'Sputnik 1, Apollo 11, Gagarin']], ['1957, 1961, 1969.', '1957, 1961, 1969.']),
    A(4, ['’n Radiosein neem 12 minute om van Mars na die Aarde te kom. Hoe lank neem dit minstens om ’n antwoord op ’n rover se foto te kry (foto op pad, bevel terug)?', 'A radio signal takes 12 minutes to travel from Mars to Earth. At least how long before a rover gets a reply to its picture (picture on its way, command back)?'], ['24 minute', '24 minutes'], [['12 minute', '12 minutes'], ['6 minute', '6 minutes'], ['2 uur', '2 hours']], ['12 + 12 = 24 minute, plus tyd om te dink.', '12 + 12 = 24 minutes, plus time to think.']),
    A(4, ['Die ISS doen een rondte in 90 minute. Hoeveel rondtes doen dit in een dag (24 uur)?', 'The ISS makes one trip in 90 minutes. How many trips does it make in one day (24 hours)?'], ['16', '16'], [['8', '8'], ['24', '24'], ['90', '90']], ['24 × 60 = 1 440 minute; 1 440 ÷ 90 = 16.', '24 × 60 = 1 440 minutes; 1 440 ÷ 90 = 16.']),
    A(4, ['Die ISS reis teen ongeveer 28 000 km/h. Ongeveer hoe ver reis dit in een 90-minuutrondte?', 'The ISS travels at about 28 000 km/h. About how far does it go in one 90-minute trip?'], ['Ongeveer 42 000 km', 'About 42 000 km'], [['Ongeveer 4 200 km', 'About 4 200 km'], ['Ongeveer 28 000 km', 'About 28 000 km'], ['Ongeveer 420 000 km', 'About 420 000 km']], ['90 minute is 1,5 uur; 28 000 × 1,5 = 42 000.', '90 minutes is 1.5 hours; 28 000 × 1.5 = 42 000.']),
    A(4, ['Stof bedek ’n Mars-rover se sonpanele. Wat gebeur waarskynlik?', 'Dust covers a Mars rover’s solar panels. What probably happens?'], ['Dit kry minder krag en kan stadiger werk', 'It gets less power and may have to work more slowly'], [['Dit kry meer krag, omdat die stof ekstra sonlig daarop weerkaats', 'It gets more power, because the dust reflects extra sunlight onto it'], ['Die kameras raak warm, omdat stof die hitte vasvang', 'The cameras get hot, because dust traps the heat inside'], ['Niks verander nie, omdat stof te lig is om saak te maak', 'Nothing changes, because dust is too light to matter']], ['Minder sonlig op die panele beteken minder elektrisiteit.', 'Less sunlight on the panels means less electricity.']),
    A(4, ['Apollo-ruimtevaarders het teen omtrent 10 km/h gery. Hoe ver kom hulle in drie ure?', 'Apollo astronauts drove at about 10 km/h. How far do they get in three hours?'], ['30 km', '30 km'], [['3 km', '3 km'], ['13 km', '13 km'], ['300 km', '300 km']], ['10 × 3 = 30.', '10 × 3 = 30.']),
    A(5, ['’n Vuurpyl bereik net 10 000 km/h en sy enjins stop. Wat gebeur?', 'A rocket reaches only 10 000 km/h and its engines stop. What happens?'], ['Dit is te stadig om in ’n wentelbaan te bly en val terug', 'It is too slow to stay in orbit and falls back to Earth'], [['Dit bly vir ewig stil in die lug hoog bo die lanseerterrein', 'It stays still in the air high above the launch site for ever'], ['Dit wentel om die Aarde net soos die ISS, net ’n bietjie stadiger', 'It orbits the Earth just like the ISS, only a bit slower'], ['Dit vlieg met sy laaste bietjie spoed aan na die Maan', 'It flies on to the Moon with its last bit of speed']], ['’n Wentelbaan hou net by ongeveer 28 000 km/h.', 'An orbit holds only at about 28 000 km/h.']),
    A(5, ['Hoekom word ’n Mars-rover so geprogrammeer dat hy kort stukkies self ry?', 'Why is a Mars rover programmed to drive short stretches by itself?'], ['Radioseine neem te lank om elke stap van die Aarde af te rig', 'Radio signals take too long to steer every step from Earth'], [['Die rover is te swaar om van so ver af gestuur te word, so hy moet alleen ry', 'The rover is too heavy to be steered from so far away, so it must go alone'], ['Mars het geen radiogolwe nie, so seine kan nie by die rover uitkom nie', 'Mars has no radio waves, so signals cannot reach the rover'], ['Rovers ry net wanneer dit reën, sodat die stof eers gaan lê', 'Rovers drive only when it rains, so the dust settles first']], ['Die vertraging is 3 tot 22 minute.', 'The delay is 3 to 22 minutes.']),
    A(5, ['Waarom gooi ’n vuurpyl leë brandstoftenks weg terwyl dit klim?', 'Why does a rocket drop empty fuel tanks while climbing?'], ['Dit word ligter, so die oorblywende brandstof maak dit vinniger', 'It becomes lighter, so the remaining fuel speeds it up more'], [['Die leë tenks word te warm van die enjins af en sou kon ontplof', 'The empty tanks get too hot from the engines and would explode'], ['Dit maak die vuurpyl se neus skerper sodat dit deur die lug sny', 'It makes the rocket’s nose sharper so it cuts through the air'], ['Leë tenks trek die Aarde se swaartekrag sterker aan as vol tenks', 'Empty tanks attract the Earth’s gravity more than full ones']], ['Minder massa is makliker om te versnel.', 'Less mass is easier to speed up.']),
  ],
};

// ───────────────────────────── 6. Moon calendars, stories and tides ─────────────────────────────
const U6: Unit = {
  id: 'space-moon-calendars',
  title: B('Maankalenders, stories en gety', 'Moon calendars, stories and tides'),
  blurb: B('Die Maan as horlosie, kalender en storieverteller, en die see wat hom volg.', 'The Moon as clock, calendar and storyteller, and the sea that follows it.'),
  pic: 'waxing-crescent-moon',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Moon (phases and cultural stories)' }],
  pages: [
    P(
      ['Die Maan as horlosie', 'The Moon as a clock'],
      [
        'Lank voor daar kalenders was, het mense die Maan gebruik om tyd te tel. Van een nuwemaan tot die volgende is 29,5 dae: ’n maanmaand. Die woord “maand” kom van “maan”, en in Engels kom “month” van “moon”. Omtrent 7 dae ná nuwemaan is dit eerste kwartier, ná 15 dae is dit volmaan, en ná 22 dae laaste kwartier. As jy die fase kan lees, weet jy ongeveer watter dag van die maand dit is.',
        'Long before there were calendars, people used the Moon to count time. From one new Moon to the next is 29.5 days: a lunar month. The word “month” comes from “moon”, and in Afrikaans “maand” comes from “maan”. About 7 days after new Moon it is first quarter, after 15 days it is full Moon, and after 22 days it is last quarter. If you can read the phase, you roughly know which day of the month it is.',
      ],
      {
        diagram: D(
          moonSvg(28, 130, 18, 0, true) + moonSvg(77, 130, 18, 0.17, true) + moonSvg(126, 130, 18, 0.5, true) + moonSvg(175, 130, 18, 0.85, true) +
            moonSvg(224, 130, 18, 1, true) + moonSvg(273, 130, 18, 0.85, false) + moonSvg(322, 130, 18, 0.5, false) + moonSvg(371, 130, 18, 0.17, false) +
            `<line x1="14" y1="190" x2="386" y2="190" stroke="#333" stroke-width="3"/><polygon points="386,184 398,190 386,196" fill="#333"/>
<g stroke="#333" stroke-width="2"><line x1="28" y1="184" x2="28" y2="196"/><line x1="126" y1="184" x2="126" y2="196"/><line x1="224" y1="184" x2="224" y2="196"/><line x1="322" y1="184" x2="322" y2="196"/></g>`,
          [
            ['d0', 28, 130, ['Nuwemaan (dag 0)', 'New Moon (day 0)'], ['Die maand begin: die Maan is onsigbaar.', 'The month begins: the Moon is invisible.']],
            ['d4', 77, 130, ['Wassende sekelmaan (± dag 4)', 'Waxing crescent (about day 4)'], ['’n Dun sekel links in die suide, laag in die weste ná sonsondergang.', 'A thin crescent, lit on the left in the south, low in the west after sunset.']],
            ['d7', 126, 130, ['Eerste kwartier (± dag 7)', 'First quarter (about day 7)'], ['Die helfte van die skyf is verlig; hoog in die lug met sonsondergang.', 'Half of the disc is lit; high in the sky at sunset.']],
            ['d11', 175, 130, ['Wassende bolmaan (± dag 11)', 'Waxing gibbous (about day 11)'], ['Byna vol en nog groeiend.', 'Almost full and still growing.']],
            ['d15', 224, 130, ['Volmaan (± dag 15)', 'Full Moon (about day 15)'], ['Die middel van die maand; hy kom met sonsondergang op.', 'The middle of the month; it rises at sunset.']],
            ['d18', 273, 130, ['Afnemende bolmaan (± dag 18)', 'Waning gibbous (about day 18)'], ['Die verligte deel krimp en is nou regs.', 'The lit part is shrinking and is now on the right.']],
            ['d22', 322, 130, ['Laaste kwartier (± dag 22)', 'Last quarter (about day 22)'], ['Weer ’n halwe skyf; kom omtrent middernag op.', 'Half a disc again; rises about midnight.']],
            ['d26', 371, 130, ['Afnemende sekelmaan (± dag 26)', 'Waning crescent (about day 26)'], ['’n Dun sekel regs, net voor sonop in die ooste.', 'A thin crescent on the right, just before sunrise in the east.']],
          ],
        ),
      },
    ),
    P(
      ['Die Maan se tyd lees', 'Reading the Moon’s time'],
      [
        'Die Maan kom elke dag omtrent 50 minute later op, want hy beweeg intussen verder om die Aarde. Volmaan kom met sonsondergang op, is om middernag die hoogste en sak met sonop. Eerste kwartier is hoog met sonsondergang en sak omtrent middernag. Laaste kwartier kom omtrent middernag op en is hoog met sonop. Skryf dus ’n maand lank elke dag die Maan se vorm en opkomstyd neer, en jy het jou eie “maanhorlosie”.',
        'The Moon rises about 50 minutes later every day, because it has moved farther around the Earth meanwhile. A full Moon rises at sunset, is highest at midnight and sets at sunrise. A first quarter Moon is high at sunset and sets around midnight. A last quarter Moon rises around midnight and is high at sunrise. So if you write down the Moon’s shape and rising time every day for a month, you have your own “Moon clock”.',
      ],
      { pic: 'alarm-clock' },
    ),
    P(
      ['Kalenders en die Maan', 'Calendars and the Moon'],
      [
        'Die Islamitiese kalender is ’n suiwer maankalender: 12 maanmaande is 354 of 355 dae, ongeveer 11 dae korter as ’n sonjaar. Elke maand begin wanneer die eerste dun sekel gesien word. Daarom skuif Ramadan elke jaar omtrent 11 dae vroeër op ons kalender. Die Joodse en Chinese kalenders is maan-son-kalenders: hulle gebruik maanmaande, maar voeg soms ’n ekstra maand by om by die seisoene te bly. Chinese Nuwejaar is by ’n nuwemaan en wissel tussen ongeveer 21 Januarie en 20 Februarie. Ons eie kalender volg die Son, nie die Maan nie.',
        'The Islamic calendar is a pure Moon calendar: 12 lunar months are 354 or 355 days, about 11 days shorter than a solar year. Each month begins when the first thin crescent is seen. That is why Ramadan moves about 11 days earlier each year on our calendar. The Hebrew and Chinese calendars are Moon-Sun calendars: they use lunar months, but sometimes add an extra month to stay in step with the seasons. Chinese New Year is at a new Moon and falls between about 21 January and 20 February. Our own calendar follows the Sun, not the Moon.',
      ],
      { pic: 'spiral-calendar', fun: ['Die datum van Paasfees hang van die Maan af: dit is die eerste Sondag ná die eerste volmaan op of ná 21 Maart.', 'The date of Easter depends on the Moon: it is the first Sunday after the first full Moon on or after 21 March.'] },
    ),
    P(
      ['Stories oor die Maan', 'Stories about the Moon'],
      [
        'Mense het die Maan met stories verklaar. ’n Khoikhoi-storie vertel dat die Maan die Haas gestuur het met ’n boodskap: “Soos ek sterf en weer opkom, so sal julle ook.” Die Haas het dit verkeerd onthou en gesê: “Julle sal sterf en nie weer opkom nie.” Die kwaai Maan het hom op die lip geslaan, en daarom het die haas ’n gesplete lip. In isiZulu beteken inyanga maan én maand, en in Sesotho beteken khoeli albei. ’n Storie gee betekenis en kultuur; wetenskap verduidelik met bewyse wat getoets kan word.',
        'People explained the Moon with stories. A Khoikhoi story tells that the Moon sent the Hare with a message: “As I die and rise again, so will you.” The Hare remembered it wrongly and said: “You will die and not rise again.” The angry Moon struck him on the lip, which is why a hare has a split lip. In isiZulu inyanga means both moon and month, and in Sesotho khoeli means both. A story gives meaning and culture; science explains with evidence that can be tested.',
      ],
      { pic: 'rabbit-face' },
    ),
    P(
      ['Die Maan en die see', 'The Moon and the sea'],
      [
        'Die Maan se swaartekrag trek die see en laat dit aan die Maan-kant en aan die teenoorgestelde kant opswel: hoogwater. Tussenin is dit laagwater. Omdat die Maan elke dag omtrent 50 minute later opkom, is die getye ook elke dag omtrent 50 minute later (24 uur 50 min vir twee hoogwaters en twee laagwaters). Visserlui, surfers en rotspoel-verkenners gebruik getytabelle. By nuwemaan en volmaan is die getye die grootste (springgety), by die kwartiere die kleinste (dooigety).',
        'The Moon’s gravity pulls the sea and makes it bulge on the Moon’s side and on the opposite side: high tide. In between it is low tide. Because the Moon rises about 50 minutes later each day, the tides are also about 50 minutes later each day (24 hours 50 minutes for two high tides and two low tides). Fishermen, surfers and rock-pool explorers use tide tables. At new Moon and full Moon the tides are biggest (spring tides), at the quarters they are smallest (neap tides).',
      ],
      {
        diagram: D(
          `<ellipse cx="190" cy="150" rx="82" ry="58" fill="#8cc4ee" stroke="#333" stroke-width="2"/>
<circle cx="190" cy="150" r="50" fill="#c8b48a" stroke="#333" stroke-width="2"/>
<path d="M170 125 q18 -12 34 4 q4 22 -14 28 q-22 -4 -20 -32z" fill="#9fd48a"/>
<circle cx="350" cy="150" r="22" fill="#cfcab8" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2" fill="#333"><line x1="318" y1="150" x2="285" y2="150" stroke-dasharray="5 4"/><polygon points="282,150 292,145 292,155"/></g>`,
          [
            ['earth', 190, 150, ['Aarde (land)', 'Earth (land)'], ['Die vaste Aarde, met die see rondom.', 'The solid Earth, with the sea around it.']],
            ['moon', 350, 150, ['Maan', 'Moon'], ['Sy swaartekrag trek aan die see. (Nie op skaal nie.)', 'Its gravity pulls the sea. (Not to scale.)']],
            ['high1', 262, 150, ['Hoogwater (Maan-kant)', 'High tide (Moon side)'], ['Die see swel op die kant naaste aan die Maan.', 'The sea bulges on the side closest to the Moon.']],
            ['high2', 118, 150, ['Hoogwater (teenoorgestelde kant)', 'High tide (opposite side)'], ['Ook op die teenoorgestelde kant is daar ’n hoogwater.', 'There is also a high tide on the opposite side.']],
            ['low', 190, 96, ['Laagwater', 'Low tide'], ['Tussenin is die water laer.', 'In between the water is lower.']],
            ['pull', 300, 150, ['Trek van die Maan', 'Pull of the Moon'], ['Die pyl wys die rigting van die Maan se trek.', 'The arrow shows the direction of the Moon’s pull.']],
          ],
        ),
        fun: ['Die diagram oordryf die opswelling baie: werklike getye in oop see is net omtrent ’n meter hoog.', 'The diagram exaggerates the bulge a lot: real tides in the open sea are only about a metre high.'],
      },
    ),
  ],
  asks: [
    A(1, ['Hoe lank is dit van een nuwemaan tot die volgende?', 'How long is it from one new Moon to the next?'], ['Ongeveer 29,5 dae, een volle siklus van fases', 'About 29.5 days, a full cycle of phases'], [['Ongeveer 7 dae, net een kwart van die hele siklus', 'About 7 days, one quarter of the cycle'], ['Ongeveer 365 dae, so lank soos ’n hele jaar', 'About 365 days, the same as a whole year'], ['Ongeveer 24 uur, so lank soos een Aarde-dag', 'About 24 hours, as long as one Earth day']], ['Dit is die maanmaand.', 'This is the lunar month.']),
    A(1, ['Waarvan kom die woord “maand” (month)?', 'Which word does “month” come from?'], ['Maan, want dit volg die Maan se fases', 'Moon, since it follows the Moon’s phases'], [['Son, want dit volg die Son se reis', 'Sun, since it follows the Sun’s journey'], ['Jaar, want twaalf van hulle maak saam ’n hele jaar', 'Year, since twelve of them make up a whole year'], ['Ster, want dit volg die sterre se baan', 'Star, since it follows the stars’ path']], ['Die Maan se siklus het die maand gegee.', 'The Moon’s cycle gave us the month.']),
    A(1, ['Watter fase is in die middel van die maanmaand?', 'Which phase is in the middle of the lunar month?'], ['Volmaan', 'Full Moon'], [['Nuwemaan', 'New Moon'], ['Sekelmaan', 'Crescent'], ['Laaste kwartier', 'Last quarter']], ['Volmaan is ná ongeveer 15 dae.', 'Full Moon comes after about 15 days.']),
    A(1, ['Wat veroorsaak getye?', 'What causes tides?'], ['Die Maan se trek op die seewater', 'The Moon’s pull on the sea water'], [['Die wind wat hard oor die see waai', 'The wind blowing hard over the sea'], ['Die Son se hitte wat die seewater verwarm', 'The Sun’s heat warming the sea water'], ['Riviere wat heeldag in die see invloei', 'Rivers flowing into the sea all day']], ['Swaartekrag laat die see opswel.', 'Gravity makes the sea bulge.']),
    A(2, ['Watter kalender volg net die Maan se fases?', 'Which calendar follows only the Moon’s phases?'], ['Die Islamitiese kalender', 'The Islamic calendar'], [['Die gewone (Gregoriaanse) kalender', 'The ordinary (Gregorian) calendar'], ['Die Joodse kalender', 'The Hebrew calendar'], ['Die Chinese kalender', 'The Chinese calendar']], ['Joodse en Chinese kalenders is maan-son-kalenders.', 'The Hebrew and Chinese calendars are Moon-Sun calendars.']),
    A(2, ['Wanneer begin ’n maand in die Islamitiese kalender?', 'When does a month begin in the Islamic calendar?'], ['Wanneer die eerste dun sekel gesien word', 'When the first thin crescent is seen'], [['Met volmaan, wanneer die Maan heeltemal rond is', 'At full Moon, when the Moon is round'], ['Op 1 Januarie, soos die nuwe sonjaar', 'On 1 January, like the new solar year'], ['Met sonop elke dag, saam met die oggendgebed', 'At sunrise every day, with the morning prayer']], ['Die nuwe sekel merk die begin.', 'The new crescent marks the beginning.']),
    A(2, ['Ongeveer hoeveel dae ná nuwemaan is dit volmaan?', 'About how many days after new Moon is it full Moon?'], ['Ongeveer 15', 'About 15'], [['Ongeveer 7', 'About 7'], ['Ongeveer 30', 'About 30'], ['Ongeveer 1', 'About 1']], ['Die helfte van 29,5 dae.', 'Half of 29.5 days.']),
    A(2, ['Ongeveer hoeveel dae ná nuwemaan is dit eerste kwartier?', 'About how many days after new Moon is it first quarter?'], ['Ongeveer 7', 'About 7'], [['Ongeveer 15', 'About 15'], ['Ongeveer 22', 'About 22'], ['Ongeveer 29', 'About 29']], ['’n Kwart van 29,5 dae is omtrent 7.', 'A quarter of 29.5 days is about 7.']),
    A(2, ['Watter een is ’n storie en nie wetenskap nie?', 'Which one is a story and not science?'], ['Die Maan het die Haas met ’n boodskap gestuur', 'The Moon sent the Hare with a message'], [['Die Maan kaats die sonlig terug na die Aarde toe', 'The Moon reflects sunlight back down to the Earth'], ['Die Maan wentel een keer per maand om die Aarde', 'The Moon orbits the Earth once a month'], ['Die Maan se swaartekrag veroorsaak getye in die see', 'The Moon’s gravity causes the tides in the sea']], ['Die ander drie is getoetste feite.', 'The other three are tested facts.']),
    A(2, ['Wat het die Maan in die Khoikhoi-storie met die Haas gedoen toe hy die boodskap verkeerd gesê het?', 'In the Khoikhoi story, what did the Moon do to the Hare when he gave the message wrongly?'], ['Hy het hom op die lip geslaan', 'He struck him on the lip'], [['Hy het hom na die Maan toe gevat', 'He took him to the Moon'], ['Hy het hom vinnig gemaak', 'He made him fast'], ['Hy het hom ’n boodskap vir ewig gegee', 'He gave him a message for ever']], ['Dit verduidelik die haas se gesplete lip.', 'It explains the hare’s split lip.']),
    A(3, ['Hoekom maak 12 maanmaande nie ’n sonjaar nie?', 'Why do 12 lunar months not make a solar year?'], ['12 × 29,5 = 354 dae, omtrent 11 dae korter as 365', '12 × 29.5 = 354 days, about 11 days shorter than 365'], [['Omdat die Maan oor die jare stadig stadiger word en laat raak', 'Because the Moon slowly slows down over the years and runs late'], ['Omdat Februarie te kort is en die telling bederf', 'Because February is too short and spoils the count'], ['Omdat die Maan nie in die somermaande sigbaar is nie', 'Because the Moon is not visible at all in the summer months']], ['Die verskil is omtrent 11 dae.', 'The difference is about 11 days.']),
    A(3, ['Hoekom beweeg Ramadan deur die seisoene op ons kalender?', 'Why does Ramadan move through the seasons on our calendar?'], ['Die Islamitiese jaar is 11 dae korter as ’n sonjaar', 'The Islamic year is 11 days shorter than a solar year'], [['Mense kies elke jaar ’n ander tyd om by hulleself te pas', 'People choose a different time each year to suit themselves'], ['Die Son verander elke jaar stadig sy pad oor die lug', 'The Sun slowly changes its path across the sky each year'], ['Die Maan raak elke jaar groter en so groei sy maand', 'The Moon gets bigger each year and so its month grows']], ['Elke jaar skuif dit 11 dae vroeër.', 'Each year it moves 11 days earlier.']),
    A(3, ['Hoekom voeg die Joodse en Chinese kalenders soms ’n ekstra maand by?', 'Why do the Hebrew and Chinese calendars sometimes add an extra month?'], ['Om met die seisoene (die Son) in pas te bly', 'To stay in step with the seasons (the Sun)'], [['Omdat die Maan elke paar jaar ’n hele maand verloor', 'Because the Moon loses a whole month every few years'], ['Omdat daar te min dae in die jaar is om te tel', 'Because there are too few days in the year to count'], ['Om te verhoed dat dit met Paasfees bots', 'To avoid clashing with the date of Easter']], ['Dit is wat “maan-son” beteken.', 'This is what “Moon-Sun” means.']),
    A(3, ['Wanneer kom die volmaan op?', 'When does the full Moon rise?'], ['Omtrent met sonsondergang, as die Son ondergaan', 'About sunset, when the Sun goes down'], [['Omtrent met sonop, wanneer die Son bo die horison opkom', 'About sunrise, when the Sun comes up'], ['Omtrent middernag, in die middel van die nag', 'About midnight, in the middle of the night'], ['Omtrent middag, wanneer die Son die hoogste is', 'About midday, when the Sun is highest']], ['Volmaan is teenoor die Son in die lug.', 'The full Moon is opposite the Sun in the sky.']),
    A(3, ['Die Maan kom Maandag om 18:00 op. Wanneer ongeveer Dinsdag?', 'The Moon rises at 18:00 on Monday. About when on Tuesday?'], ['Omtrent 18:50', 'About 18:50'], [['Omtrent 18:00', 'About 18:00'], ['Omtrent 17:10', 'About 17:10'], ['Omtrent 06:00', 'About 06:00']], ['Hy kom elke dag ongeveer 50 minute later op.', 'It rises about 50 minutes later each day.']),
    A(3, ['Waarom kan ’n storie en wetenskap albei waardevol wees?', 'Why can both a story and science be valuable?'], ['Stories gee betekenis; wetenskap verduidelik met toetsbare bewyse', 'Stories give meaning; science explains with testable evidence'], [['Stories is altyd leuens en moet deur elke wetenskaplike geïgnoreer word', 'Stories are always lies and should be ignored by every scientist'], ['Wetenskap kan nie die Maan verduidelik nie, so net stories kan', 'Science cannot explain the Moon, so only stories can'], ['Net ou mense mag stories vertel, en kinders mag nie', 'Only old people may tell stories, and children must not']], ['Albei help ons om die wêreld te verstaan, op verskillende maniere.', 'Both help us understand the world, in different ways.']),
    A(4, ['Volmaan was op 2 Junie. Watter fase is dit omtrent 7 dae later?', 'Full Moon was on 2 June. Which phase is it about 7 days later?'], ['Laaste kwartier', 'Last quarter'], [['Eerste kwartier', 'First quarter'], ['Nuwemaan', 'New Moon'], ['Wassende sekelmaan', 'Waxing crescent']], ['Volmaan + ’n kwart maand = laaste kwartier.', 'Full Moon + a quarter month = last quarter.']),
    A(4, ['Nuwemaan is op 10 Januarie. Wanneer is volmaan ongeveer?', 'New Moon is on 10 January. When is full Moon about?'], ['Omtrent 25 Januarie', 'About 25 January'], [['Omtrent 17 Januarie', 'About 17 January'], ['Omtrent 10 Februarie', 'About 10 February'], ['Omtrent 2 Januarie', 'About 2 January']], ['10 + 15 = 25.', '10 + 15 = 25.']),
    A(4, ['Die eerste hoogwater is Maandag om 08:00. Wanneer ongeveer is die eerste hoogwater op Dinsdag?', 'The first high tide is at 08:00 on Monday. About when is the first high tide on Tuesday?'], ['Omtrent 08:50', 'About 08:50'], [['Omtrent 08:00', 'About 08:00'], ['Omtrent 07:10', 'About 07:10'], ['Omtrent 20:00', 'About 20:00']], ['Getye is elke dag omtrent 50 minute later.', 'Tides are about 50 minutes later each day.']),
    A(4, ['Ná 3 jaar, met hoeveel dae vroeër begin ’n Islamitiese maand teenoor die sonkalender?', 'After 3 years, how many days earlier does an Islamic month begin compared with the solar calendar?'], ['Omtrent 33 dae', 'About 33 days'], [['Omtrent 3 dae', 'About 3 days'], ['Omtrent 11 dae', 'About 11 days'], ['Omtrent 365 dae', 'About 365 days']], ['3 × 11 = 33.', '3 × 11 = 33.']),
    A(4, ['Dit is middernag en jy sien ’n halwe Maan opkom. Watter fase is dit?', 'It is midnight and you see a half Moon rising. Which phase is it?'], ['Laaste kwartier, wat middernag opkom', 'Last quarter, rising at midnight'], [['Eerste kwartier, wat omtrent middag opkom', 'First quarter, rising around noon'], ['Volmaan, wat omtrent sonsondergang opkom', 'Full Moon, rising around sunset'], ['Nuwemaan, wat omtrent sonop opkom', 'New Moon, rising around sunrise']], ['Laaste kwartier kom omtrent middernag op.', 'Last quarter rises about midnight.']),
    A(5, ['Volmaan kom om 18:00 op. Omtrent hoe laat kom die Maan 7 dae later op (laaste kwartier)?', 'A full Moon rises at 18:00. About when does the Moon rise 7 days later (last quarter)?'], ['Omtrent 23:50 (naby middernag)', 'About 23:50 (near midnight)'], [['Omtrent 18:50 (vroeg aand)', 'About 18:50 (early evening)'], ['Omtrent 12:00 (reg op middagtyd)', 'About 12:00 (at midday)'], ['Omtrent 06:00 (met dagbreek)', 'About 06:00 (at dawn)']], ['7 × 50 min = 350 min, omtrent 5 uur 50 min; 18:00 + 5:50 = 23:50.', '7 × 50 min = 350 min, about 5 h 50 min; 18:00 + 5:50 = 23:50.']),
    A(5, ['Volmaan is op 1 Junie. ’n Visser wil die volgende springgety hê. Wanneer ongeveer?', 'Full Moon is on 1 June. A fisherman wants the next spring tide. About when?'], ['Omtrent 16 Junie (nuwemaan)', 'About 16 June (new Moon)'], [['Omtrent 8 Junie (kwartier)', 'About 8 June (quarter)'], ['Omtrent 23 Junie (kwartier)', 'About 23 June (quarter)'], ['Omtrent 10 Junie (byna vol Maan)', 'About 10 June (gibbous Moon)']], ['Springgetye is by nuwemaan en volmaan, dus ongeveer elke 15 dae.', 'Spring tides come at new and full Moon, so about every 15 days.']),
    A(5, ['Ramadan het in 2025 omtrent 1 Maart begin. Gebruik die “11 dae vroeër”-reël: wanneer ongeveer in 2026?', 'Ramadan began about 1 March in 2025. Use the “11 days earlier” rule: about when in 2026?'], ['Omtrent 18 Februarie (11 dae vroeër)', 'About 18 February (11 days earlier)'], [['Omtrent 12 Maart (11 dae later)', 'About 12 March (11 days later)'], ['Omtrent 1 Maart (dieselfde datum)', 'About 1 March (the same date)'], ['Omtrent 1 Februarie (’n hele maand vroeër)', 'About 1 February (a whole month earlier)']], ['1 Maart − 11 dae = 18 Februarie.', '1 March − 11 days = 18 February.']),
  ],
};

// ───────────────────────────── 7. Why Earth supports life ─────────────────────────────
const U7: Unit = {
  id: 'space-earth-life',
  title: B('Hoekom ondersteun die Aarde lewe?', 'Why does Earth support life?'),
  blurb: B('Nie te warm, nie te koud: waarom lewe net op een planeet gevind is.', 'Not too hot, not too cold: why life has been found on only one planet.'),
  pic: 'seedling',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: Earth and the Sun (right light and heat for life)' }],
  pages: [
    P(
      ['Net die regte afstand', 'Just the right distance'],
      [
        'Die Aarde is 150 miljoen km van die Son af. Dit is ver genoeg dat dit nie brand nie en naby genoeg dat dit nie bevries nie. Die Son gee ons lig en hitte. Op Venus (108 miljoen km) is dit gemiddeld 464 °C, te warm vir lewe soos ons dit ken. Op Mars (228 miljoen km) is dit gemiddeld ongeveer −65 °C, te koud. Die Aarde se gemiddelde is ongeveer 15 °C.',
        'The Earth is 150 million km from the Sun. That is far enough not to burn and close enough not to freeze. The Sun gives us light and heat. On Venus (108 million km) it is 464 °C on average, too hot for life as we know it. On Mars (228 million km) it is about −65 °C on average, too cold. The Earth’s average is about 15 °C.',
      ],
      { pic: 'sun-with-face' },
    ),
    P(
      ['Vloeibare water', 'Liquid water'],
      [
        'Alle lewende dinge het water nodig: dit is die grootste deel van jou liggaam. Op die Aarde is dit nie te warm nie en nie te koud nie, sodat water vloeibaar bly in oseane, riviere en reën. Omtrent 71% van die Aarde se oppervlak is water. Op Mars is die water meestal ys en daar is geen oseane meer nie; op Venus is dit so warm dat water net as gas kan bestaan.',
        'All living things need water: it is the biggest part of your body. On Earth it is not too hot and not too cold, so water stays liquid in oceans, rivers and rain. About 71% of the Earth’s surface is water. On Mars the water is mostly ice and there are no oceans now; on Venus it is so hot that water can only exist as a gas.',
      ],
      { pic: 'droplet', fun: ['Vir ’n ruimte-ondersoeker is “volg die water” die eerste reël in die soektog na lewe.', 'For space explorers “follow the water” is the first rule in the search for life.'] },
    ),
    P(
      ['Lug om te asem', 'Air to breathe'],
      [
        'Die Aarde het ’n dun laag lug (atmosfeer) rondom hom. Dit bestaan uit ongeveer 78% stikstof en 21% suurstof, wat diere en mense benodig. Plante gebruik koolstofdioksied. Die lug werk soos ’n kombers wat hitte vasvang, sodat die nag nie te koud is nie, en keer gevaarlike strale van die Son af. Mars het baie dun lug (minder as 1% so dik as die Aarde s’n), en Venus s’n is giftig en 90 keer so swaar.',
        'The Earth has a thin layer of air (atmosphere) around it. It is about 78% nitrogen and 21% oxygen, which animals and people need. Plants use carbon dioxide. The air works like a blanket that holds heat, so the night is not too cold, and blocks harmful rays from the Sun. Mars has very thin air (less than 1% as thick as Earth’s), and Venus’s is poisonous and about 90 times as heavy.',
      ],
      { pic: 'globe-showing-europe-africa' },
    ),
    P(
      ['Die lewensone', 'The life zone'],
      [
        'Die gebied rondom ’n ster waar ’n planeet se temperatuur water vloeibaar kan hou, word die bewoonbare sone (lewensone) genoem. In ons sonnestelsel is dit ongeveer tussen 142 en 210 miljoen km van die Son af. Die Aarde is binne die sone; Venus is te na en Mars is net buite die sone. Planete in die sone het ook ’n atmosfeer nodig om bewoonbaar te wees: Mars het te min lug om water as vloeistof te hou.',
        'The region around a star where a planet’s temperature can keep water liquid is called the habitable zone (life zone). In our solar system it is roughly between 142 and 210 million km from the Sun. The Earth is inside the zone; Venus is too close and Mars is just outside. Planets in the zone also need an atmosphere to be habitable: Mars has too little air to keep water as a liquid.',
      ],
      {
        diagram: D(
          `<rect x="40" y="130" width="320" height="40" rx="4" fill="#eef0f4" stroke="#333" stroke-width="2"/>
<rect x="192" y="130" width="72" height="40" fill="#a5d6a7" stroke="#333" stroke-width="2"/>
<rect x="40" y="130" width="152" height="40" fill="#ffccbc" opacity="0.7"/>
<rect x="264" y="130" width="96" height="40" fill="#bbdefb" opacity="0.7"/>
<rect x="40" y="130" width="320" height="40" rx="4" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="40" cy="150" r="24" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<circle cx="102" cy="150" r="7" fill="#b9b3ab" stroke="#333" stroke-width="2"/>
<circle cx="155" cy="150" r="10" fill="#f0c978" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="10" fill="#8cc4ee" stroke="#333" stroke-width="2"/>
<circle cx="284" cy="150" r="8" fill="#e08a6a" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2"><line x1="192" y1="215" x2="264" y2="215"/><line x1="192" y1="208" x2="192" y2="222"/><line x1="264" y1="208" x2="264" y2="222"/></g>`,
          [
            ['sun', 40, 150, ['Die Son', 'The Sun'], ['Die ster wat die lig en hitte gee.', 'The star that gives light and heat.']],
            ['mercury', 102, 150, ['Mercurius (58 miljoen km)', 'Mercury (58 million km)'], ['Te warm op die dagkant en geen lug nie.', 'Too hot on the day side and no air.']],
            ['venus', 155, 150, ['Venus (108 miljoen km)', 'Venus (108 million km)'], ['Te warm: 464 °C. Buite die sone, aan die warm kant.', 'Too hot: 464 °C. Outside the zone, on the hot side.']],
            ['earth', 200, 150, ['Aarde (150 miljoen km)', 'Earth (150 million km)'], ['In die lewensone: water is vloeibaar en daar is suurstof.', 'In the life zone: water is liquid and there is oxygen.']],
            ['zone', 228, 215, ['Lewensone', 'Life zone'], ['Ongeveer 142 tot 210 miljoen km van die Son.', 'Roughly 142 to 210 million km from the Sun.']],
            ['mars', 284, 150, ['Mars (228 miljoen km)', 'Mars (228 million km)'], ['Net buite die sone: koud, dun lug, water meestal ys.', 'Just outside the zone: cold, thin air, water mostly ice.']],
          ],
        ),
      },
    ),
    P(
      ['Energie vir elke kos-ketting', 'Energy for every food chain'],
      [
        'Op die Aarde begin elke kos-ketting by die Son. Plante gebruik sonlig, water en koolstofdioksied om kos te maak (fotosintese). Diere eet die plante, en ander diere eet hulle: dink aan gras, ’n wildebees en ’n leeu in die Kruger. Sonder sonlig sou plante en dus byna alle diere nie kon leef nie. Sterrekundiges soek nou ander planete (eksoplanete) in die lewensone van ander sterre; daar is al duisende gevind, maar nog geen lewe nie.',
        'On Earth every food chain begins with the Sun. Plants use sunlight, water and carbon dioxide to make food (photosynthesis). Animals eat the plants, and other animals eat them: think of grass, a wildebeest and a lion in the Kruger. Without sunlight plants, and so almost all animals, could not live. Astronomers now search for other planets (exoplanets) in the life zones of other stars; thousands have been found, but no life yet.',
      ],
      { pic: 'seedling' },
    ),
  ],
  asks: [
    A(1, ['Watter ster gee die Aarde sy lig en hitte?', 'Which star gives the Earth its light and heat?'], ['Die Son', 'The Sun'], [['Die Maan', 'The Moon'], ['Venus', 'Venus'], ['Sirius', 'Sirius']], ['Die Son is ons eie ster.', 'The Sun is our own star.']),
    A(1, ['Watter gas in die lug het mense en diere nodig om te asem?', 'Which gas in the air do people and animals need to breathe?'], ['Suurstof', 'Oxygen'], [['Stikstof', 'Nitrogen'], ['Koolstofdioksied', 'Carbon dioxide'], ['Helium', 'Helium']], ['Ongeveer 21% van die lug is suurstof.', 'About 21% of the air is oxygen.']),
    A(1, ['Wat het alle lewende dinge nodig?', 'What do all living things need?'], ['Water', 'Water'], [['Goud', 'Gold'], ['Maanlig', 'Moonlight'], ['Klippe', 'Rocks']], ['Water is die grootste deel van jou liggaam.', 'Water is the biggest part of your body.']),
    A(1, ['Waar begin elke kos-ketting?', 'Where does every food chain begin?'], ['By die Son se energie wat plante vasvang', 'With the Sun’s energy caught by plants'], [['By ’n leeu wat op die oop vlakte jag', 'With a lion that hunts on the open plain'], ['By die Maan wat snags op die plante skyn', 'With the Moon shining on the plants at night'], ['By hitte wat uit diep in die grond opkom', 'With heat that rises from deep in the ground']], ['Plante vang die sonlig.', 'Plants capture the sunlight.']),
    A(2, ['Hoekom is Venus te warm vir lewe?', 'Why is Venus too hot for life?'], ['Dit is nader aan die Son en het dik lug wat hitte vasvang', 'It is closer to the Sun and has thick air that traps heat'], [['Dit is te ver van die Son, so dit kry amper geen lig of hitte nie', 'It is too far from the Sun, so it gets almost no light or heat'], ['Dit het glad geen lug nie, so die hitte ontsnap reguit die ruimte in', 'It has no air at all, so the heat escapes straight into space'], ['Dit draai so vinnig dat sy oppervlak die ruimte in geslinger word', 'It spins so fast that its surface is flung off into space']], ['464 °C is baie meer as wat lewe kan verduur.', '464 °C is far more than life can bear.']),
    A(2, ['Hoekom is Mars te koud vir ons?', 'Why is Mars too cold for us?'], ['Dit is verder van die Son af en het dun lug', 'It is much farther from the Sun and has thin air'], [['Dit is nader aan die Son en het baie dik wolke', 'It is closer to the Sun and has very thick clouds'], ['Dit het te veel oseane wat elke winter vries', 'It has too many oceans that freeze over each winter'], ['Dit het glad geen swaartekrag nie, so sy hitte dryf weg', 'It has no gravity at all, so its heat floats away']], ['Gemiddeld −65 °C.', 'On average −65 °C.']),
    A(2, ['Watter deel van die Aarde se oppervlak is ongeveer water?', 'About how much of the Earth’s surface is water?'], ['Ongeveer 71%', 'About 71%'], [['Ongeveer 10%', 'About 10%'], ['Ongeveer 30%', 'About 30%'], ['Ongeveer 100%', 'About 100%']], ['Bykans drie kwart is oseane.', 'Almost three quarters is ocean.']),
    A(2, ['Wat is die lewensone (bewoonbare sone)?', 'What is the life zone (habitable zone)?'], ['Die gebied rondom ’n ster waar water vloeibaar kan bly', 'The region around a star where water stays liquid'], [['Die gebied diep binne-in ’n ster waar kernenergie gemaak word', 'The region deep inside a star where nuclear energy is made'], ['’n Plek op die Aarde waar plante en diere kan leef', 'A place on Earth where plants and animals can live'], ['Die laag lug om die Aarde wat lewe moontlik maak', 'The layer of air around the Earth that supports life']], ['Dis nie te warm en nie te koud nie.', 'It is not too hot and not too cold.']),
    A(2, ['Watter planeet is binne die Son se lewensone?', 'Which planet is inside the Sun’s life zone?'], ['Aarde', 'Earth'], [['Mercurius', 'Mercury'], ['Jupiter', 'Jupiter'], ['Neptunus', 'Neptune']], ['Die Aarde is 150 miljoen km weg, tussen 142 en 210.', 'The Earth is 150 million km away, between 142 and 210.']),
    A(2, ['Wat doen die lug wat soos ’n kombers werk?', 'What does the air that works like a blanket do?'], ['Dit hou hitte vas sodat die nag nie te koud word nie', 'It holds heat so the night does not get too cold'], [['Dit maak die dag donkerder sodat die nagte helder bly', 'It makes the day darker so that nights stay bright'], ['Dit stoot die Aarde snags nader aan die Son, sodat dit warm bly', 'It pushes the Earth closer to the Sun at night'], ['Dit hou die Maan vas sodat dit nie kan wegdryf nie', 'It holds the Moon in place so it cannot drift off']], ['Daarom bly die Aarde gemiddeld 15 °C.', 'That is why the Earth averages 15 °C.']),
    A(3, ['Mars is net buite die lewensone. Watter ander rede maak dit moeilik vir water om daar vloeibaar te bly?', 'Mars is just outside the life zone. What other reason makes it hard for water to stay liquid there?'], ['Die lug is te dun', 'The air is too thin'], [['Dit het te veel suurstof', 'It has too much oxygen'], ['Dit is te nader aan die Son', 'It is too close to the Sun'], ['Dit is te groot', 'It is too big']], ['Dun lug hou nie hitte of druk om water vloeibaar te hou nie.', 'Thin air holds neither heat nor pressure to keep water liquid.']),
    A(3, ['Hoekom kan ’n planeet nie lewe hê net omdat dit in die lewensone is nie?', 'Why can a planet not have life just because it is in the life zone?'], ['Dit het ook water en lug nodig', 'It also needs water and air'], [['Die lewensone is gevaarlik', 'The life zone is dangerous'], ['Die lewensone is nie warm genoeg nie', 'The life zone is not warm enough'], ['Net die Aarde kan in die sone wees', 'Only the Earth can be in the zone']], ['Afstand is slegs een voorwaarde.', 'Distance is only one condition.']),
    A(3, ['Wat gebruik plante om kos te maak?', 'What do plants use to make food?'], ['Sonlig, water en koolstofdioksied', 'Sunlight, water and carbon dioxide'], [['Maanlig, sand en ’n bietjie sout', 'Moonlight, sand and a little salt'], ['Suurstof, stikstof en ’n bietjie sand', 'Oxygen, nitrogen and a little sand'], ['Net water, deur die wortels opgeneem', 'Water only, taken up through the roots']], ['Dit heet fotosintese.', 'It is called photosynthesis.']),
    A(3, ['Hoekom sê ons “volg die water” in die soektog na lewe?', 'Why do we say “follow the water” in the search for life?'], ['Alle lewe wat ons van weet het water nodig', 'All the life that we know of needs water'], [['Water laat die sterre baie helderder skyn', 'Water makes the stars shine much brighter'], ['Water is die goedkoopste brandstof vir vuurpyle', 'Water is the cheapest fuel for rockets'], ['Ruimtetuie moet op water dryf om te land', 'Spacecraft must float on water to land']], ['Waar daar vloeibare water is, kan lewe moontlik wees.', 'Where there is liquid water, life may be possible.']),
    A(3, ['Wat is ’n eksoplaneet?', 'What is an exoplanet?'], ['’n Planeet wat om ’n ander ster as die Son wentel', 'A planet that orbits a star other than the Sun'], [['’n Klein planeet wat diep binne die Aarde se kern gevind word', 'A small planet found deep inside the Earth’s core'], ['’n Groot maan van Jupiter wat sy eie oseane het', 'A large moon of Jupiter that has its own oceans'], ['’n Komeet met ’n lang gloeiende stert naby die Son', 'A comet with a long glowing tail near the Sun']], ['Duisende is al gevind.', 'Thousands have been found.']),
    A(3, ['In die kos-ketting gras → wildebees → leeu, waar kom die leeu se energie oorspronklik vandaan?', 'In the food chain grass → wildebeest → lion, where does the lion’s energy originally come from?'], ['Van die Son', 'From the Sun'], [['Van die grond', 'From the soil'], ['Van die wildebees alleen', 'From the wildebeest alone'], ['Van die Maan', 'From the Moon']], ['Die gras het die sonlig vasgevang.', 'The grass captured the sunlight.']),
    A(4, ['Die lewensone is van 142 tot 210 miljoen km. Hoe wyd is die sone?', 'The life zone is from 142 to 210 million km. How wide is the zone?'], ['68 miljoen km', '68 million km'], [['352 miljoen km', '352 million km'], ['142 miljoen km', '142 million km'], ['58 miljoen km', '58 million km']], ['210 − 142 = 68.', '210 − 142 = 68.']),
    A(4, ['Mercurius is 58 en Venus 108 miljoen km van die Son. Waarom is albei buite die lewensone?', 'Mercury is 58 and Venus 108 million km from the Sun. Why are both outside the life zone?'], ['Albei is minder as 142 miljoen km, dus te na aan die Son', 'Both are less than 142 million km, so they are too close'], [['Albei is meer as 210 miljoen km, dus te ver weg', 'Both are more than 210 million km, so too far away'], ['Hulle het elk ’n groot maan wat die Son se lig blokkeer', 'They each have a large moon that blocks the Sun’s light'], ['Hulle is albei groter as die Aarde en hou te veel hitte', 'They are both bigger than the Earth and hold too much heat']], ['Te na beteken te warm vir vloeibare water.', 'Too close means too hot for liquid water.']),
    A(4, ['’n Ster is twee keer so helder en warm as die Son. Waar is sy lewensone waarskynlik?', 'A star is twice as bright and hot as the Sun. Where is its life zone probably?'], ['Verder weg as ons lewensone', 'Farther out than our life zone'], [['Nader aan die ster as ons lewensone', 'Closer to the star than our life zone'], ['Op dieselfde afstand', 'At the same distance'], ['Daar is geen lewensone nie', 'There is no life zone']], ['’n Warmer ster verhit planete verder uit.', 'A hotter star heats planets farther out.']),
    A(4, ['Die lug is 78% stikstof en 21% suurstof. Hoeveel persent is dit saam?', 'The air is 78% nitrogen and 21% oxygen. How much is that together?'], ['99%', '99%'], [['100%', '100%'], ['57%', '57%'], ['78%', '78%']], ['78 + 21 = 99; die res (1%) is argon, koolstofdioksied en ander gasse.', '78 + 21 = 99; the other 1% is argon, carbon dioxide and other gases.']),
    A(4, ['Hoekom sou ’n planeet wat net so groot soos Mars is maar in die lewensone, steeds probleme kry?', 'Why would a planet only as big as Mars, but in the life zone, still have problems?'], ['Dit kan dalk nie genoeg lug kan hou nie', 'It might not be able to hold on to enough air'], [['Die Son sal dit verbrand omdat dit so klein is', 'The Sun would burn it up because it is so small'], ['Klein planete kan nooit enige water op hulle hê nie', 'Small planets can never have any water on them'], ['Mars is te groot, so sy swaartekrag sal hom vermorsel', 'Mars is too big, so its gravity would crush it']], ['Klein planete het swakker swaartekrag en verloor lug makliker.', 'Small planets have weaker gravity and lose air more easily.']),
    A(5, ['Venus is 108 en die Aarde 150 miljoen km van die Son. Hoekom is die verskil in temperatuur (464 °C teenoor 15 °C) groter as wat afstand alleen sou verklaar?', 'Venus is 108 and the Earth 150 million km from the Sun. Why is the difference in temperature (464 °C against 15 °C) bigger than distance alone would explain?'], ['Venus se dik lug vang die Son se hitte vas', 'Venus’s thick air traps the Sun’s heat'], [['Venus is groter as Jupiter, so hy hou meer hitte vas', 'Venus is bigger than Jupiter, so it holds more heat'], ['Die Son skyn net op Venus en nooit op die Aarde nie', 'The Sun shines only on Venus and never on the Earth'], ['Venus het baie mane wat ekstra hitte afgee', 'Venus has many moons that give off extra heat']], ['Die lug versterk die hitte baie.', 'The air magnifies the heat a lot.']),
    A(5, ['Sou ’n planeet met oseane maar sonder enige atmosfeer in die lewensone vloeibare water kan hou? Kies die beste antwoord.', 'Could a planet with oceans but no atmosphere in the life zone keep liquid water? Choose the best answer.'], ['Waarskynlik nie: sonder lug is daar te min druk en hitte', 'Probably not: without air, too little pressure and heat is held'], [['Ja, altyd, want die afstand van die ster is al wat saakmaak', 'Yes, always, because the distance from the star is all that matters'], ['Ja, want water bly selfs in die leegte van die ruimte vloeibaar', 'Yes, because water stays liquid even in the emptiness of space'], ['Nee, want sonder lug kan daar ook geen ys op die planeet wees nie', 'No, because without air there can be no ice on the planet either']], ['Die Maan is ook op ons afstand, maar sonder lug het hy geen vloeibare water nie.', 'The Moon is also at our distance, but without air it has no liquid water.']),
    A(5, ['Hoekom sou ’n planeet wat te na aan sy ster is maar wat altyd dieselfde kant na die ster draai, dalk ’n smal “lewensgordel” op die rand tussen dag en nag hê?', 'Why might a planet too close to its star, always turning the same side to it, have a narrow “life belt” on the edge between day and night?'], ['Daar is dit nie te warm en ook nie te koud nie', 'There it is neither too hot nor too cold to live'], [['Die dagkant is te koud en die nagkant is te warm', 'The day side is too cold, the night side too hot'], ['Daar is glad geen lug op die rand tussen hulle nie', 'There is no air at all on the edge between them'], ['Die ster se lig kom net uit daardie smal rand', 'The star’s light comes only from that narrow edge']], ['Die dagkant brand en die nagkant bevries; die rand is tussenin.', 'The day side burns and the night side freezes; the edge is in between.']),
  ],
};

export const UNITS_SPACE3: Unit[] = [U1, U2, U3, U4, U5, U6, U7];
