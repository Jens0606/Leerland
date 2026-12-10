// Deep course "earth": units 1–13 (E1 = content agent 13). Lessons in Afrikaans and English, then questions.
import { B } from './kit';
import type { Ask, Diagram, Page, Unit } from './kit';

type P2 = [string, string];
const k = (hard: 1 | 2 | 3 | 4 | 5, q: P2, a: P2, w: [P2, P2, P2], why: P2): Ask => ({
  q: B(...q),
  a: B(...a),
  wrong: [B(...w[0]), B(...w[1]), B(...w[2])],
  why: B(...why),
  hard,
});
const pg = (title: P2, text: P2, pic?: string, fun?: P2, diagram?: Diagram): Page => ({
  title: B(...title),
  text: B(...text),
  ...(pic ? { pic } : {}),
  ...(fun ? { fun: B(...fun) } : {}),
  ...(diagram ? { diagram } : {}),
});
const dg = (svg: string, parts: Array<[string, number, number, P2, P2]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, n, i]) => ({ id, x, y, name: B(...n), info: B(...i) })),
});

export const UNITS_EARTH1: Unit[] = [
  {
    id: 'earth-inside',
    title: B('Binne-in die Aarde', 'Inside the Earth'),
    blurb: B('Duik af deur kors, mantel en kern!', 'Dive down through crust, mantle and core!'),
    pic: 'globe-showing-europe-africa',
    ages: ['6-8', '9-11'],
    pages: [
      pg(
        ['Die Aarde het lae', 'The Earth has layers'],
        [
          'Die Aarde is nie net een groot klip nie. Dit het lae, amper soos \'n perske: \'n dun skil buite, dik sagte vleis in die middel en \'n harde pit binne-in. Die lae heet die kors, die mantel en die kern. Ons woon op die kors.',
          'The Earth is not just one big stone. It has layers, a bit like a peach: a thin skin outside, thick soft flesh in the middle and a hard stone inside. The layers are called the crust, the mantle and the core. We live on the crust.',
        ],
        undefined,
        [
          'Dit is 6 371 km van die oppervlak tot by die middelpunt van die Aarde. Niemand kan so ver grawe nie!',
          'It is 6 371 km from the surface to the centre of the Earth. Nobody could ever dig that far!',
        ],
        dg(
          `<circle cx="200" cy="150" r="130" fill="#c8a27c" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="122" fill="#f4a261" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="71" fill="#ffd166" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="25" fill="#ef8f8f" stroke="#333" stroke-width="2"/>`,
          [
            ['crust', 200, 22, ['Kors', 'Crust'], ['Die dun, harde buitenste skil van die Aarde. Dit is net 5–70 km dik.', 'The thin, hard outer skin of the Earth. It is only 5–70 km thick.']],
            ['mantle', 268, 82, ['Mantel', 'Mantle'], ['Dik laag warm rots wat baie stadig vloei. Dit is ongeveer 2 900 km dik.', 'A thick layer of hot rock that flows very slowly. It is about 2 900 km thick.']],
            ['outer', 166, 184, ['Buitekern', 'Outer core'], ['Vloeibare yster en nikkel, omtrent 2 200 km dik.', 'Liquid iron and nickel, about 2 200 km thick.']],
            ['inner', 200, 150, ['Binnekern', 'Inner core'], ['\'n Vaste bal yster en nikkel, so warm soos die oppervlak van die son.', 'A solid ball of iron and nickel, about as hot as the surface of the Sun.']],
          ],
        ),
      ),
      pg(
        ['Die kors: ons dun skil', 'The crust: our thin skin'],
        [
          'Die kors is die dun, harde rotslaag waarop ons woon. Onder die kontinente is dit ongeveer 30–50 km dik, maar onder die oseane net 5–10 km. Vergeleke met die hele Aarde is dit baie dun, soos die skil van \'n appel.',
          'The crust is the thin, hard layer of rock we live on. Under the continents it is about 30–50 km thick, but under the oceans only 5–10 km. Compared with the whole Earth it is very thin, like the skin of an apple.',
        ],
        'mountain',
        [
          'Die diepste gat wat ooit geboor is (in Rusland) is ongeveer 12 km diep. Dit het nog nie eers deur die kors gekom nie.',
          'The deepest hole ever drilled (in Russia) is about 12 km deep. It did not even get through the crust.',
        ],
      ),
      pg(
        ['Die mantel: warm rots wat vloei', 'The mantle: hot rock that flows'],
        [
          'Onder die kors lê die mantel, ongeveer 2 900 km dik. Dit is vaste rots, maar so warm en onder so \'n groot druk dat dit baie stadig vloei, net \'n paar sentimeter per jaar. Dit is omtrent so vinnig as wat jou naels groei.',
          'Under the crust lies the mantle, about 2 900 km thick. It is solid rock, but so hot and under such great pressure that it flows very slowly, only a few centimetres a year. That is about as fast as your fingernails grow.',
        ],
        'fire',
      ),
      pg(
        ['Die kern: yster in die middel', 'The core: iron at the centre'],
        [
          'Die kern bestaan uit yster en nikkel. Toe die jong Aarde nog gesmelt was, het die swaar yster na die middel gesink en die ligter rots het bo gedrywe. Die buitekern (ongeveer 2 200 km dik) is vloeibaar. Die binnekern (ongeveer 1 200 km van die middel af) is vas, omdat die enorme druk die yster saampers al is dit ongeveer 5 500 °C warm.',
          'The core is made of iron and nickel. When the young Earth was still molten, the heavy iron sank to the middle and the lighter rock floated up. The outer core (about 2 200 km thick) is liquid. The inner core (about 1 200 km from the centre outwards) is solid, because the huge pressure squeezes the iron together even though it is about 5 500 °C.',
        ],
        'thermometer',
      ),
      pg(
        ['Magnetiese Aarde', 'A magnetic Earth'],
        [
          'Die vloeibare yster in die buitekern draai en vloei die heeltyd. Dit maak die Aarde \'n reuse-magneet. Daarom wys \'n kompas noord. Die magneetveld hou ook gevaarlike strale van die son weg van ons en help trekvoëls om hul pad te vind.',
          'The liquid iron in the outer core keeps swirling and flowing. This turns the Earth into a giant magnet. That is why a compass points north. The magnetic field also shields us from harmful rays from the Sun and helps migrating birds find their way.',
        ],
        'compass',
      ),
      pg(
        ['Hoe weet ons dit?', 'How do we know?'],
        [
          'Niemand het binne-in die Aarde gegaan nie. Wetenskaplikes meet die golwe van aardbewings, seismiese golwe genoem, wat deur die Aarde beweeg. P-golwe gaan deur vaste stowwe én vloeistowwe, maar S-golwe gaan net deur vaste stowwe. S-golwe kom nie aan die ander kant van die Aarde uit nie. Dit wys dat daar \'n vloeibare laag in die middel is.',
          'Nobody has been inside the Earth. Scientists measure the waves of earthquakes, called seismic waves, as they travel through the Earth. P waves pass through solids and liquids, but S waves pass only through solids. S waves do not come out on the far side of the Earth. This shows there is a liquid layer in the middle.',
        ],
        'satellite-antenna',
      ),
    ],
    asks: [
      k(1, [`Watter laag van die Aarde is die dun buitenste skil waarop ons woon?`, `Which layer of the Earth is the thin outer skin we live on?`], [`Die kors`, `The crust`], [[`Die mantel`, `The mantle`], [`Die buitekern`, `The outer core`], [`Die binnekern`, `The inner core`]], [`Ons woon op die kors, die dun, harde buitenste laag.`, `We live on the crust, the thin, hard outer layer.`]),
      k(1, [`Watter laag lê direk onder die kors?`, `Which layer lies directly below the crust?`], [`Die mantel`, `The mantle`], [[`Die buitekern`, `The outer core`], [`Die binnekern`, `The inner core`], [`\'n Tweede kors`, `A second crust`]], [`Die volgorde van buite na binne is kors, mantel, buitekern, binnekern.`, `The order from outside to inside is crust, mantle, outer core, inner core.`]),
      k(1, [`In watter toestand is die buitekern?`, `What state is the outer core in?`], [`Vloeibaar`, `Liquid`], [[`Vas soos klip`, `Solid, like stone`], [`Gas`, `Gas`], [`Dit is leeg`, `It is empty`]], [`Die buitekern is gesmelte yster en nikkel.`, `The outer core is molten iron and nickel.`]),
      k(1, [`Uit watter metale bestaan die Aarde se kern hoofsaaklik?`, `Which metals is the Earth's core mainly made of?`], [`Yster en nikkel`, `Iron and nickel`], [[`Goud en silwer`, `Gold and silver`], [`Koper en tin`, `Copper and tin`], [`Aluminium en lood`, `Aluminium and lead`]], [`Die swaar metale yster en nikkel het na die middel gesink.`, `The heavy metals iron and nickel sank to the centre.`]),
      k(2, [`Hoe leer wetenskaplikes oor die binnekant van die Aarde?`, `How do scientists learn about the inside of the Earth?`], [`Hulle meet seismiese golwe van aardbewings.`, `They measure seismic waves from earthquakes.`], [[`Hulle klim in vulkane af tot by die kern.`, `They climb down volcanoes to the core.`], [`Hulle boor tot in die middel.`, `They drill to the centre.`], [`Hulle kyk met sterk teleskope in die grond.`, `They look into the ground with strong telescopes.`]], [`Golwe verander as hulle deur verskillende lae gaan, en dit wys ons hoe die lae lyk.`, `Waves change as they pass through different layers, and that shows us what the layers are like.`]),
      k(2, [`Waarom kan niemand tot by die middelpunt van die Aarde grawe nie?`, `Why can nobody dig to the centre of the Earth?`], [`Dit is ongeveer 6 400 km diep en uiters warm.`, `It is about 6 400 km deep and extremely hot.`], [[`Die mantel bestaan uit gas wat sal ontsnap.`, `The mantle is made of gas that would escape.`], [`Die kors is oral te dik om deur te boor.`, `The crust is too thick everywhere to drill through.`], [`Die binnekern is hol.`, `The inner core is hollow.`]], [`Die afstand is enorm en dit word al warmer en die druk al groter, dieper af.`, `The distance is enormous, and it gets hotter and the pressure greater the deeper you go.`]),
      k(2, [`Waar is die kors die dikste?`, `Where is the crust thickest?`], [`Onder die kontinente`, `Under the continents`], [[`Onder die oseane`, `Under the oceans`], [`Dit is oral ewe dik`, `It is equally thick everywhere`], [`Net by die Noord- en Suidpool`, `Only at the North and South Poles`]], [`Kontinentale kors is 30–50 km dik, seekors net 5–10 km.`, `Continental crust is 30–50 km thick, ocean crust only 5–10 km.`]),
      k(2, [`Die diepste gat wat ooit geboor is, is ongeveer 12 km diep. Waar eindig dit?`, `The deepest hole ever drilled is about 12 km deep. Where does it end?`], [`Steeds binne-in die kors`, `Still inside the crust`], [[`In die mantel`, `In the mantle`], [`In die buitekern`, `In the outer core`], [`By die middelpunt`, `At the centre`]], [`Die kors onder die kontinente is 30–50 km dik, so 12 km is nog binne-in die kors.`, `Continental crust is 30–50 km thick, so 12 km is still inside the crust.`]),
      k(2, [`Watter deel van die Aarde is die warmste?`, `Which part of the Earth is the hottest?`], [`Die binnekern`, `The inner core`], [[`Die kors`, `The crust`], [`Die mantel se boonste deel`, `The top of the mantle`], [`Die buitekern se rand`, `The edge of the outer core`]], [`Hoe dieper jy gaan, hoe warmer word dit. Die binnekern is omtrent 5 500 °C.`, `The deeper you go, the hotter it gets. The inner core is about 5 500 °C.`]),
      k(2, [`Hoe beweeg die rots van die mantel?`, `How does the rock of the mantle move?`], [`Baie stadig, 'n paar sentimeter per jaar`, `Very slowly, a few centimetres a year`], [[`So vinnig soos 'n rivier`, `As fast as a river`], [`Glad nie, dit staan stil`, `Not at all, it stands still`], [`So vinnig soos 'n motor`, `As fast as a car`]], [`Mantelrots is warm en onder druk en vloei so stadig soos wat jou naels groei.`, `Mantle rock is hot and under pressure and flows about as slowly as your fingernails grow.`]),
      k(3, [`Hoekom werk 'n kompas?`, `Why does a compass work?`], [`Bewegende vloeibare yster in die buitekern maak die Aarde 'n magneet.`, `Moving liquid iron in the outer core makes the Earth a magnet.`], [[`Die son trek die naald na die noorde.`, `The Sun pulls the needle to the north.`], [`Die kors is van magnetiese goud gemaak.`, `The crust is made of magnetic gold.`], [`Die wind in die atmosfeer wys die rigting.`, `The wind in the atmosphere shows the direction.`]], [`Die vloeiende yster in die buitekern skep 'n magneetveld om die hele Aarde.`, `The flowing iron in the outer core creates a magnetic field around the whole Earth.`]),
      k(3, [`Die binnekern is warmer as die buitekern, maar tog vas. Hoekom?`, `The inner core is hotter than the outer core, yet solid. Why?`], [`Die enorme druk pers die yster saam.`, `The huge pressure squeezes the iron together.`], [[`Dit bevat geen yster nie.`, `It contains no iron.`], [`Dit is eintlik koud binne.`, `It is actually cold inside.`], [`Die mantel hou dit koud.`, `The mantle keeps it cold.`]], [`Druk maak dit moeilik vir die yster om te smelt, al is dit baie warm.`, `Pressure makes it hard for the iron to melt, even though it is very hot.`]),
      k(3, [`Wat het wetenskaplikes laat besef die buitekern is vloeibaar?`, `What told scientists that the outer core is liquid?`], [`S-golwe van aardbewings kom nie aan die ander kant uit nie.`, `S waves from earthquakes do not come out on the far side.`], [[`Vulkane spuit vloeibare yster uit.`, `Volcanoes spit out liquid iron.`], [`Daar is gate in die kors waar mens dit kan sien.`, `There are holes in the crust where you can see it.`], [`P-golwe kom nooit by die ander kant uit nie.`, `P waves never reach the other side.`]], [`S-golwe gaan nie deur vloeistowwe nie, so 'n vloeibare laag keer hulle.`, `S waves cannot pass through liquids, so a liquid layer stops them.`]),
      k(3, [`Watter vergelyking pas die kors by die hele Aarde die beste?`, `Which comparison fits the crust compared with the whole Earth best?`], [`Die skil van 'n appel`, `The skin of an apple`], [[`Die vleis van 'n perske`, `The flesh of a peach`], [`Die pit van 'n perske`, `The stone of a peach`], [`Die helfte van die appel`, `Half of the apple`]], [`Die kors is baie dun in vergelyking met die res van die Aarde.`, `The crust is very thin compared with the rest of the Earth.`]),
      k(3, [`Watter volgorde van buite na binne is reg?`, `Which order from outside to inside is right?`], [`Kors, mantel, buitekern, binnekern`, `Crust, mantle, outer core, inner core`], [[`Mantel, kors, buitekern, binnekern`, `Mantle, crust, outer core, inner core`], [`Kors, buitekern, mantel, binnekern`, `Crust, outer core, mantle, inner core`], [`Kors, mantel, binnekern, buitekern`, `Crust, mantle, inner core, outer core`]], [`Die buitekern lê om die binnekern, en die mantel lê tussen die kors en die kern.`, `The outer core surrounds the inner core, and the mantle lies between the crust and the core.`]),
      k(3, [`Mynwerkers in Mponeng naby Johannesburg werk ongeveer 4 km onder die grond en vind die rots baie warm. Hoekom?`, `Miners at Mponeng near Johannesburg work about 4 km underground and find the rock very hot. Why?`], [`Dit word warmer hoe dieper jy in die Aarde gaan.`, `It gets hotter the deeper you go into the Earth.`], [[`Goud gee hitte af.`, `Gold gives off heat.`], [`Die son se hitte dring 4 km diep in.`, `The Sun's heat soaks 4 km down.`], [`Die see is naby.`, `The sea is nearby.`]], [`Die Aarde se binnekant is baie warm, en daarom word die rots warmer na onder.`, `The inside of the Earth is very hot, so the rock gets warmer going down.`]),
      k(4, [`Die Aarde se straal is 6 371 km en die diepste gat 12 km. Hoeveel van die pad na die middelpunt is dit?`, `The Earth's radius is 6 371 km and the deepest hole 12 km. How far is that along the way to the centre?`], [`Minder as 1 %`, `Less than 1 %`], [[`Omtrent 10 %`, `About 10 %`], [`Omtrent 'n kwart`, `About a quarter`], [`Omtrent die helfte`, `About half`]], [`12 ÷ 6 371 is ongeveer 0,002, dit is ongeveer 0,2 %.`, `12 ÷ 6 371 is about 0.002, which is about 0.2 %.`]),
      k(4, [`S-golwe beweeg deur die mantel. Wat sê dit vir ons?`, `S waves travel through the mantle. What does that tell us?`], [`Die mantel is vaste rots, al vloei dit stadig.`, `The mantle is solid rock, even though it flows slowly.`], [[`Die mantel is 'n vloeistof.`, `The mantle is a liquid.`], [`Die mantel is hol.`, `The mantle is hollow.`], [`Die mantel is gas.`, `The mantle is a gas.`]], [`S-golwe beweeg net deur vaste stowwe.`, `S waves travel only through solids.`]),
      k(4, [`Hoekom is die swaar yster in die middel en ligter rots buite?`, `Why is the heavy iron in the middle and the lighter rock outside?`], [`Toe die jong Aarde gesmelt was, het die swaar yster gesink en ligter rots het gedryf.`, `When the young Earth was molten, the heavy iron sank and lighter rock floated up.`], [[`Die kern is later met yster gevul.`, `The core was filled with iron later.`], [`Die son het die yster na die middel getrek.`, `The Sun pulled the iron to the centre.`], [`Vulkane het die yster ondertoe geskop.`, `Volcanoes pushed the iron down.`]], [`Net soos olie op water dryf, het ligter materiaal opgestyg en swaarder materiaal gesink.`, `Just as oil floats on water, lighter material rose and heavier material sank.`]),
      k(4, [`Die binnekern het 'n straal van omtrent 1 200 km en die buitekern is omtrent 2 200 km dik. Hoe ver is dit van die middelpunt tot by die bokant van die buitekern?`, `The inner core has a radius of about 1 200 km and the outer core is about 2 200 km thick. How far is it from the centre to the top of the outer core?`], [`Omtrent 3 400 km`, `About 3 400 km`], [[`Omtrent 1 000 km`, `About 1 000 km`], [`Omtrent 2 200 km`, `About 2 200 km`], [`Omtrent 5 100 km`, `About 5 100 km`]], [`1 200 + 2 200 = 3 400 km.`, `1 200 + 2 200 = 3 400 km.`]),
      k(4, [`'n Tabel beskryf vier lae: A is vas en 30 km dik; B is vas maar vloei stadig en is 2 900 km dik; C is vloeibaar en 2 200 km dik; D is vas met 'n straal van 1 200 km. Watter een is die mantel?`, `A table describes four layers: A is solid and 30 km thick; B is solid but flows slowly and is 2 900 km thick; C is liquid and 2 200 km thick; D is solid with a radius of 1 200 km. Which one is the mantle?`], [`B`, `B`], [[`A`, `A`], [`C`, `C`], [`D`, `D`]], [`A is die kors, B die mantel, C die buitekern en D die binnekern.`, `A is the crust, B the mantle, C the outer core and D the inner core.`]),
      k(5, [`Astronoute vind 'n klein, koue maan waarvan die ysterkern heeltemal vas gevries het en nie meer beweeg nie. Wat voorspel jy van 'n kompas daar?`, `Astronauts find a small, cold moon whose iron core has frozen completely solid and no longer moves. What do you predict about a compass there?`], [`Dit sal nie bestendig na 'n noordpool wys nie, want geen bewegende vloeibare metaal maak 'n magneetveld nie.`, `It will not point steadily to a north pole, because no moving liquid metal is making a magnetic field.`], [[`Dit sal baie sterker wys as op Aarde.`, `It will work much more strongly than on Earth.`], [`Dit sal presies soos op Aarde werk.`, `It will work exactly as on Earth.`], [`Dit sal na die son wys.`, `It will point to the Sun.`]], [`Op Aarde kom die magneetveld van vloeibare yster wat beweeg; sonder dit is daar geen sulke veld nie.`, `On Earth the magnetic field comes from moving liquid iron; without it there is no such field.`]),
      k(5, [`Hoekom vertrou wetenskaplikes die prentjie van die Aarde se binnekant, al het niemand daar gegaan nie?`, `Why do scientists trust the picture of the Earth's inside although nobody has been there?`], [`Metings van baie aardbewings op baie plekke gee dieselfde lae.`, `Measurements of many earthquakes in many places show the same layers.`], [[`Ou boeke sê so.`, `Old books say so.`], [`Hulle het die lae met 'n kamera gesien.`, `They saw the layers with a camera.`], [`Vulkane wys alles tot by die kern.`, `Volcanoes show everything down to the core.`]], [`Goeie bewyse kom van baie metings wat met mekaar saamstem.`, `Good evidence comes from many measurements that agree with each other.`]),
      k(5, [`As die Aarde 'n globe met 'n straal van 15 cm was en die kors 30 km dik is (die Aarde se straal is 6 371 km), hoe dik sou die kors op die globe wees?`, `If the Earth were a globe with a radius of 15 cm and the crust is 30 km thick (the Earth's radius is 6 371 km), how thick would the crust be on the globe?`], [`Minder as 1 mm`, `Less than 1 mm`], [[`Omtrent 1 cm`, `About 1 cm`], [`Omtrent 3 cm`, `About 3 cm`], [`Omtrent 5 cm`, `About 5 cm`]], [`30 ÷ 6 371 × 15 cm is omtrent 0,07 cm, dus ongeveer 0,7 mm.`, `30 ÷ 6 371 × 15 cm is about 0.07 cm, so about 0.7 mm.`]),
    ],
  },
  {
    id: 'earth-plates',
    title: B(`Plaattektoniek`, `Plate tectonics`),
    blurb: B(`Die grond onder jou voete beweeg!`, `The ground under your feet is moving!`),
    pic: 'world-map',
    ages: ['9-11'],
    pages: [
      pg(
        [`Die Aarde se kors is gebreek`, `The Earth's crust is broken`],
        [
          `Die kors is nie een stuk nie. Dit is gebreek in groot stukke wat tektoniese plate genoem word: sewe groot ones en baie klein ene. Die plate dryf op die warm, stadig vloeiende mantel en beweeg ongeveer 2–10 cm per jaar. Dit is omtrent so vinnig as wat jou naels groei.`,
          `The crust is not one piece. It is broken into huge pieces called tectonic plates: seven big ones and many small ones. The plates ride on the hot, slowly flowing mantle and move about 2–10 cm a year. That is about as fast as your fingernails grow.`,
        ],
        `globe-showing-europe-africa`,
        [`Die Atlantiese Oseaan word elke jaar ongeveer 2,5 cm breër, so vinnig as wat jou naels groei.`, `The Atlantic Ocean gets about 2.5 cm wider every year, about as fast as your fingernails grow.`],
      ),
      pg(
        [`Waar plate ontmoet`, `Where plates meet`],
        [
          `Aan die rande van plate gebeur die opwindende dinge. Waar plate uitmekaar beweeg, kom gesmelte rots op en maak nuwe kors (middel-oseaanrug). Waar plate bots, word berge gevorm; as 'n swaarder seebodemplaat teen 'n kontinentale plaat bots, sink dit daaronder in (subduksie). Waar plate langs mekaar gly, breek die rots met aardbewings, soos by die San Andreas-verskuiwing.`,
          `The exciting things happen at the edges of plates. Where plates move apart, molten rock rises and makes new crust (a mid-ocean ridge). Where plates collide, mountains are built; if a heavier ocean plate hits a continental plate, it sinks beneath it (subduction). Where plates slide past each other, the rock jerks and quakes, as along the San Andreas Fault.`,
        ],
        undefined,
        undefined,
        dg(
          `<rect x="14" y="30" width="170" height="36" rx="4" fill="#bde0b0" stroke="#333" stroke-width="2"/>
<rect x="216" y="30" width="170" height="36" rx="4" fill="#bde0b0" stroke="#333" stroke-width="2"/>
<path d="M184 66 L184 30 L216 30 L216 66 Z" fill="#f4a261" stroke="#333" stroke-width="2"/>
<path d="M150 18 H100" stroke="#333" stroke-width="4"/><polygon points="90,18 104,10 104,26" fill="#333"/>
<path d="M250 18 H300" stroke="#333" stroke-width="4"/><polygon points="310,18 296,10 296,26" fill="#333"/>
<rect x="14" y="130" width="170" height="36" rx="4" fill="#cfd8f5" stroke="#333" stroke-width="2"/>
<rect x="216" y="130" width="170" height="36" rx="4" fill="#cfd8f5" stroke="#333" stroke-width="2"/>
<path d="M184 130 L200 100 L216 130 Z" fill="#c8a27c" stroke="#333" stroke-width="2"/>
<path d="M60 118 H110" stroke="#333" stroke-width="4"/><polygon points="120,118 106,110 106,126" fill="#333"/>
<path d="M340 118 H290" stroke="#333" stroke-width="4"/><polygon points="280,118 294,110 294,126" fill="#333"/>
<rect x="14" y="215" width="170" height="70" rx="4" fill="#fbe3a6" stroke="#333" stroke-width="2"/>
<rect x="216" y="215" width="170" height="70" rx="4" fill="#fbe3a6" stroke="#333" stroke-width="2"/>
<path d="M100 270 V230" stroke="#333" stroke-width="4"/><polygon points="100,220 92,234 108,234" fill="#333"/>
<path d="M300 230 V270" stroke="#333" stroke-width="4"/><polygon points="300,280 292,266 308,266" fill="#333"/>`,
          [
            [`apart`, 200, 50, [`Uitmekaar beweeg`, `Moving apart`], [`Gesmelte rots kom op en maak nuwe kors, soos by die Middel-Atlantiese Rug.`, `Molten rock rises and makes new crust, as at the Mid-Atlantic Ridge.`]],
            [`collide`, 200, 125, [`Bots`, `Colliding`], [`Die plate druk teen mekaar en vorm berge, soos die Himalaja. Dikwels sink een plaat onder die ander in.`, `The plates push together and build mountains, like the Himalayas. Often one plate sinks under the other.`]],
            [`slide`, 200, 250, [`Gly verby`, `Sliding past`], [`Plate gly in teenoorgestelde rigtings, gesien van bo af. Die rots hak vas en breek skielik: 'n aardbewing.`, `Plates slide in opposite directions, seen from above. The rock sticks and then snaps: an earthquake.`]],
          ],
        ),
      ),
      pg(
        [`Kontinentale drywing en Pangea`, `Continental drift and Pangaea`],
        [
          `In 1912 het die Duitse wetenskaplike Alfred Wegener gesê dat die kontinente eens saam een reuse-vasteland gevorm het, Pangea ("alle land"). Dit het ongeveer 200 miljoen jaar gelede begin skeur. Suid-Afrika, Suid-Amerika, Antarktika, Australië en Indië het die suidelike deel gevorm, Gondwana. Ander wetenskaplikes het hom nie geglo nie, want hy kon nie verduidelik wat die kontinente beweeg nie.`,
          `In 1912 the German scientist Alfred Wegener said that the continents were once joined in one giant landmass, Pangaea ("all land"). It began to split apart about 200 million years ago. South Africa, South America, Antarctica, Australia and India formed the southern part, Gondwana. Other scientists did not believe him, because he could not explain what moved the continents.`,
        ],
        `compass`,
      ),
      pg(
        [`Die bewyse`, `The evidence`],
        [
          `Wegener het bewyse gehad. Die kuslyne van Afrika en Suid-Amerika pas soos legkaartstukke. Dieselfde fossiele kom aan albei kante van die oseaan voor, soos die klein reptiel Mesosaurus en die plant Glossopteris. Ou ysskrape uit dieselfde tyd is op kontinente wat nou warm is. Later, in die 1960's, het die plaattektoniek verduidelik wat die kontinente beweeg: die stadige vloei van die mantel.`,
          `Wegener had evidence. The coastlines of Africa and South America fit like jigsaw pieces. The same fossils occur on both sides of the ocean, such as the small reptile Mesosaurus and the plant Glossopteris. Old scratches made by ice sheets of the same age are found on continents that are now warm. Later, in the 1960s, plate tectonics explained what moves the continents: the slow flow of the mantle.`,
        ],
        `leaf-fluttering-in-wind`,
        [`Mesosaurus was 'n varswaterreptiel van 'n metertjie lank. Dit kon nie deur die Atlantiese Oseaan swem nie, maar sy fossiele kom in Suid-Afrika én Brasilië voor.`, `Mesosaurus was a freshwater reptile about a metre long. It could not swim across the Atlantic, yet its fossils occur in both South Africa and Brazil.`],
      ),
      pg(
        [`Afrika op die beweeg`, `Africa on the move`],
        [
          `Suid-Afrika lê in die middel van die Afrikaplaat, ver van die plaatrande. Daarom het ons min aardbewings en geen aktiewe vulkane nie. In Oos-Afrika skeur die plaat egter stadig oop in die Oos-Afrikaanse Slenk. Oor miljoene jare kan 'n nuwe see daar ontstaan. Intussen maak plate wat nuwe kors maak by ruë, en ou kors wat in die mantel sink, dat die Aarde se oppervlak nie groter word nie.`,
          `South Africa lies in the middle of the African Plate, far from the plate edges. That is why we have few earthquakes and no active volcanoes. In East Africa, however, the plate is slowly tearing open in the East African Rift. Over millions of years a new sea may form there. Meanwhile, new crust made at ridges is balanced by old crust that sinks into the mantle, so the Earth's surface does not grow bigger.`,
        ],
        `mountain`,
        [`Die Himalaja groei nog elke jaar ongeveer 1 cm, omdat Indië teen Asië druk. Op Everest is seefossiele gevind!`, `The Himalayas are still growing about 1 cm a year, because India is pushing into Asia. Sea fossils have been found on Everest!`],
      ),
    ],
    asks: [
      k(1, [`Hoe heet die groot stukke van die Aarde se kors?`, `What are the huge pieces of the Earth's crust called?`], [`Tektoniese plate`, `Tectonic plates`], [[`Kontinentale lae`, `Continental layers`], [`Kernstukke`, `Core pieces`], [`Mantelblokke`, `Mantle blocks`]], [`Die kors is in plate gebreek wat stadig beweeg.`, `The crust is broken into plates that move slowly.`]),
      k(1, [`Waarop dryf die plate?`, `What do the plates ride on?`], [`Die warm, stadig vloeiende mantel`, `The hot, slowly flowing mantle`], [[`Die vloeibare buitekern`, `The liquid outer core`], [`Die oseaanwater`, `The ocean water`], [`Die atmosfeer`, `The atmosphere`]], [`Die kors lê bo-op die mantel, wat stadig vloei.`, `The crust lies on top of the mantle, which flows slowly.`]),
      k(1, [`Hoe heet die reuse-vasteland wat lank gelede bestaan het?`, `What was the giant landmass that existed long ago called?`], [`Pangea`, `Pangaea`], [[`Gondwana-See`, `Gondwana Sea`], [`Atlantis`, `Atlantis`], [`Panthalassa`, `Panthalassa`]], [`Pangea beteken "alle land".`, `Pangaea means "all land".`]),
      k(1, [`Wie het die idee van kontinentale drywing in 1912 voorgestel?`, `Who proposed the idea of continental drift in 1912?`], [`Alfred Wegener`, `Alfred Wegener`], [[`Charles Darwin`, `Charles Darwin`], [`Isaac Newton`, `Isaac Newton`], [`Galileo Galilei`, `Galileo Galilei`]], [`Wegener het gesien dat die kontinente eens aanmekaar gepas het.`, `Wegener saw that the continents once fitted together.`]),
      k(2, [`Hoe vinnig beweeg plate gewoonlik?`, `How fast do plates usually move?`], [`'n Paar sentimeter per jaar`, `A few centimetres a year`], [[`'n Paar meter per dag`, `A few metres a day`], [`'n Paar kilometer per uur`, `A few kilometres an hour`], [`Hulle beweeg glad nie`, `They do not move at all`]], [`Plate beweeg ongeveer 2–10 cm per jaar, omtrent so vinnig as wat jou naels groei.`, `Plates move about 2–10 cm a year, about as fast as your fingernails grow.`]),
      k(2, [`Wat gebeur waar twee plate uitmekaar beweeg?`, `What happens where two plates move apart?`], [`Gesmelte rots kom op en maak nuwe kors.`, `Molten rock rises and makes new crust.`], [[`Hulle vorm hoë berge.`, `They build high mountains.`], [`Die kors verdwyn heeltemal.`, `The crust disappears completely.`], [`Die plate smelt saam tot een.`, `The plates melt together into one.`]], [`Die gaping vul met magma wat afkoel en nuwe kors word.`, `The gap fills with magma that cools and becomes new crust.`]),
      k(2, [`Watter bewys wys Afrika en Suid-Amerika was eens aanmekaar?`, `Which evidence shows that Africa and South America were once joined?`], [`Hulle kuslyne pas soos legkaartstukke.`, `Their coastlines fit together like jigsaw pieces.`], [[`Albei het dieselfde weer.`, `Both have the same weather.`], [`Albei het woestyne.`, `Both have deserts.`], [`Albei is omring deur dieselfde oseaan.`, `Both are surrounded by the same ocean.`]], [`Die kontinentale rande van die twee kontinente pas byna perfek.`, `The edges of the two continents fit almost perfectly.`]),
      k(2, [`Fossiele van die reptiel Mesosaurus kom in Suid-Afrika en Brasilië voor, maar die dier kon nie oor die oseaan swem nie. Wat sê dit?`, `Fossils of the reptile Mesosaurus occur in South Africa and Brazil, but the animal could not swim across the ocean. What does this tell us?`], [`Die twee kontinente was eens aanmekaar.`, `The two continents were once joined.`], [[`Die diere is deur mense oorgebring.`, `The animals were carried across by people.`], [`Die fossiele is dieselfde omdat dit toevallig is.`, `The fossils are the same by pure chance.`], [`Die Atlantiese Oseaan het nog nie bestaan nie en sal nooit nie.`, `The Atlantic Ocean never existed.`]], [`Die dier het op een stuk land gewoon wat later geskeur het.`, `The animal lived on one piece of land that later split apart.`]),
      k(2, [`Wat gebeur waar twee kontinentale plate bots?`, `What happens where two continental plates collide?`], [`Hoë berge soos die Himalaja word gevorm.`, `High mountains such as the Himalayas are built.`], [[`'n Diep oseaan ontstaan.`, `A deep ocean forms.`], [`Alle aardbewings hou op.`, `All earthquakes stop.`], [`Die plate beweeg weer uitmekaar.`, `The plates move apart again.`]], [`Die kors word saamgepers en opgestoot.`, `The crust is squeezed and pushed up.`]),
      k(2, [`By watter soort plaatrand gly plate langs mekaar verby?`, `At which kind of plate edge do plates slide past each other?`], [`'n Skuifgrens soos by die San Andreas-verskuiwing`, `A sliding boundary such as the San Andreas Fault`], [[`'n Middel-oseaanrug`, `A mid-ocean ridge`], [`'n Subduksiesone`, `A subduction zone`], [`'n Berggordel`, `A mountain belt`]], [`Aan 'n skuifgrens hak die rots vas en breek, dit gee aardbewings.`, `At a sliding boundary the rock sticks and then breaks, causing earthquakes.`]),
      k(3, [`Hoekom het baie wetenskaplikes Wegener eers nie geglo nie?`, `Why did many scientists at first not believe Wegener?`], [`Hy kon nie verduidelik watter krag die kontinente laat beweeg nie.`, `He could not explain what force makes the continents move.`], [[`Hy het geen bewyse gehad nie.`, `He had no evidence at all.`], [`Hy was nie 'n wetenskaplike nie.`, `He was not a scientist.`], [`Kontinente beweeg wel nie.`, `Continents really do not move.`]], [`Hy het wel bewyse gehad, maar die mantelvloei is eers in die 1960's ontdek.`, `He did have evidence, but the flow of the mantle was only worked out in the 1960s.`]),
      k(3, [`In die Oos-Afrikaanse Slenk skeur die Afrikaplaat stadig oop. Wat kan oor miljoene jare gebeur?`, `In the East African Rift the African Plate is slowly tearing open. What may happen over millions of years?`], [`'n Nuwe see kan tussen twee dele ontstaan.`, `A new sea may form between two parts.`], [[`Afrika sal heeltemal verdwyn.`, `Africa will disappear completely.`], [`Die Atlantiese Oseaan sal opdroog.`, `The Atlantic Ocean will dry up.`], [`Die slenk sal weer sluit en 'n berg vorm.`, `The rift will close and form a mountain.`]], [`Waar plate uitmekaar trek, kan die land dun word en met seewater vol loop.`, `Where plates pull apart, the land thins and can fill with seawater.`]),
      k(3, [`Hoekom het Suid-Afrika min aardbewings en geen aktiewe vulkane?`, `Why does South Africa have few earthquakes and no active volcanoes?`], [`Dit lê in die middel van 'n plaat, ver van die plaatrande.`, `It lies in the middle of a plate, far from the plate edges.`], [[`Die grond hier is te hard.`, `The ground here is too hard.`], [`Dit lê regs bo-op die kern.`, `It lies right on top of the core.`], [`Die mantel is onder Suid-Afrika koud.`, `The mantle is cold under South Africa.`]], [`Aardbewings en vulkane is meestal by plaatrande.`, `Earthquakes and volcanoes happen mostly at plate edges.`]),
      k(3, [`'n Swaar seebodemplaat bots teen 'n ligter kontinentale plaat. Wat gebeur?`, `A heavy ocean-floor plate collides with a lighter continental plate. What happens?`], [`Die seebodemplaat sink onder die kontinentale plaat in.`, `The ocean-floor plate sinks beneath the continental plate.`], [[`Die kontinentale plaat sink onder.`, `The continental plate sinks under.`], [`Albei styg reguit op.`, `Both rise straight up.`], [`Hulle gly skoon deur mekaar.`, `They slide right through each other.`]], [`Die digter, swaarder plaat sink; dit heet subduksie.`, `The denser, heavier plate sinks; this is called subduction.`]),
      k(3, [`Nuwe kors vorm by die Middel-Atlantiese Rug. Wat gebeur met die Atlantiese Oseaan?`, `New crust forms at the Mid-Atlantic Ridge. What happens to the Atlantic Ocean?`], [`Dit word stadig breër.`, `It slowly gets wider.`], [[`Dit word stadig smaller.`, `It slowly gets narrower.`], [`Dit bly presies dieselfde.`, `It stays exactly the same.`], [`Dit verdwyn in 'n paar jaar.`, `It disappears in a few years.`]], [`Die plate aan weerskante beweeg weg van die rug af.`, `The plates on either side move away from the ridge.`]),
      k(3, [`Fossielblare van die plant Glossopteris kom in Suid-Afrika, Indië, Australië, Antarktika en Suid-Amerika voor. Wat is die beste verduideliking?`, `Fossil leaves of the plant Glossopteris occur in South Africa, India, Australia, Antarctica and South America. What is the best explanation?`], [`Die kontinente was eens deel van Gondwana.`, `The continents were once part of Gondwana.`], [[`Die saad is oor die oseane gewaai.`, `The seeds were blown across the oceans.`], [`Die plant het in al die oseane gegroei.`, `The plant grew in all the oceans.`], [`Mense het dit saamgedra.`, `People carried it along.`]], [`Saad kon nie so ver oor oseane reis nie; die lande was aanmekaar.`, `Seeds could not travel that far across oceans; the lands were joined.`]),
      k(4, [`Die Atlantiese Oseaan brei 2,5 cm per jaar uit. Hoeveel groter is die gaping na 100 miljoen jaar?`, `The Atlantic Ocean widens by 2.5 cm a year. How much wider is the gap after 100 million years?`], [`Omtrent 2 500 km`, `About 2 500 km`], [[`Omtrent 25 km`, `About 25 km`], [`Omtrent 250 km`, `About 250 km`], [`Omtrent 25 000 km`, `About 25 000 km`]], [`2,5 cm × 100 000 000 = 250 000 000 cm = 2 500 km.`, `2.5 cm × 100 000 000 = 250 000 000 cm = 2 500 km.`]),
      k(4, [`Daar is seefossiele op die top van Mount Everest. Wat wys dit?`, `There are sea fossils near the top of Mount Everest. What does this show?`], [`Die rots was eens seebodem en is opgestoot toe Indië teen Asië gebots het.`, `The rock was once sea floor and was pushed up when India collided with Asia.`], [[`Die see was eens bokant die berg.`, `The sea once reached above the mountain.`], [`Seediere het teen die berg uitgeklim.`, `Sea animals climbed up the mountain.`], [`Voëls het die fossiele daar gelos.`, `Birds left the fossils there.`]], [`Botsende plate druk rots, ook seebodem, hoog op.`, `Colliding plates push rock, including sea floor, up high.`]),
      k(4, [`Twee plate beweeg elk 4 cm per jaar in teenoorgestelde rigtings. Hoe vinnig word die gaping tussen hulle groter?`, `Two plates each move 4 cm a year in opposite directions. How fast does the gap between them widen?`], [`8 cm per jaar`, `8 cm a year`], [[`4 cm per jaar`, `4 cm a year`], [`2 cm per jaar`, `2 cm a year`], [`16 cm per jaar`, `16 cm a year`]], [`Die twee bewegings word bymekaar getel: 4 + 4 = 8.`, `The two movements add together: 4 + 4 = 8.`]),
      k(4, [`Aardbewings en vulkane kom hoofsaaklik in smal gordels op die kaart voor. Wat voorspel dit?`, `Earthquakes and volcanoes occur mostly in narrow belts on the map. What does this suggest?`], [`Hulle gebeur by die rande van plate.`, `They happen at the edges of plates.`], [[`Hulle gebeur waar dit die warmste is.`, `They happen where it is hottest.`], [`Hulle gebeur net naby die see.`, `They happen only near the sea.`], [`Hulle gebeur lukraak oor die hele wêreld.`, `They happen randomly all over the world.`]], [`Die rande is waar plate bots, uitmekaar beweeg of verbyskuur.`, `The edges are where plates collide, pull apart or scrape past.`]),
      k(4, [`Waar die kors in die mantel sink, word dit vernietig. Wat verhoed dat die Aarde se oppervlak steeds groter word?`, `Crust is destroyed where it sinks into the mantle. What stops the Earth's surface from getting bigger and bigger?`], [`Dieselfde hoeveelheid kors wat gemaak word, word elders vernietig.`, `About as much crust is destroyed elsewhere as is made.`], [[`Die Aarde krimp altyd by die ruë.`, `The Earth always shrinks at the ridges.`], [`Daar word nooit nuwe kors gemaak nie.`, `New crust is never made.`], [`Die kors word weer in die kern gesmelt.`, `The crust is melted back into the core.`]], [`Plate wat by ruë groei, word by subduksiesones verbruik, dus bly die grootte min of meer dieselfde.`, `Plates that grow at ridges are consumed at subduction zones, so the size stays about the same.`]),
      k(5, [`Ysskrape van 300 miljoen jaar gelede is in Suid-Afrika, Indië en Australië gevind, plekke wat nou warm is. Wat is die beste verduideliking?`, `Scratches from ice sheets 300 million years ago were found in South Africa, India and Australia, places that are warm today. What is the best explanation?`], [`Hulle was saam naby die Suidpool en het later noordwaarts weggedryf.`, `They were together near the South Pole and later drifted north.`], [[`Die son was destyds koud.`, `The Sun was cold then.`], [`Die Aarde het stilgestaan en die ys het geskuif.`, `The Earth stood still and the ice moved.`], [`Ys het uit die ruimte geval.`, `Ice fell from space.`]], [`Dieselfde ysplaat het alles bedek toe dit saam naby die pool gelê het.`, `One ice sheet covered them all when they lay together near the pole.`]),
      k(5, [`'n Plaat beweeg 5 cm per jaar. Hoe lank sal dit neem om 1 km te beweeg?`, `A plate moves 5 cm a year. How long will it take to move 1 km?`], [`20 000 jaar`, `20 000 years`], [[`200 jaar`, `200 years`], [`2 000 jaar`, `2 000 years`], [`2 miljoen jaar`, `2 million years`]], [`1 km = 100 000 cm; 100 000 ÷ 5 = 20 000.`, `1 km = 100 000 cm; 100 000 ÷ 5 = 20 000.`]),
      k(5, [`Die kuslyne van Afrika en Suid-Amerika pas beter as jy die kontinentale rande (onder die water) gebruik. Hoekom is dit beter as die kuslyn?`, `The coastlines of Africa and South America fit better if you use the continental edges under the water. Why is that better than the coastline?`], [`Die kuslyn is waar die see en land tans ontmoet, wat deur seevlak verander, maar die kontinent loop verder onder water.`, `The coastline is just where sea and land meet today, which changes with sea level, but the continent extends further under water.`], [[`Die kuslyn is te kort om te meet.`, `The coastline is too short to measure.`], [`Die see het die kuslyn gebreek.`, `The sea has broken the coastline.`], [`Die kontinentale rande is deur mense aangepas.`, `The continental edges were adjusted by people.`]], [`Die werklike rand van 'n kontinent is die kontinentale rak, nie waar die water vandag kom nie.`, `The real edge of a continent is the continental shelf, not where the water reaches today.`]),
    ],
  },
  {
    id: 'earth-volcanoes',
    title: B(`Vulkane`, `Volcanoes`),
    blurb: B(`Waar die Aarde vuur en rots uitspoeg.`, `Where the Earth spits out fire and rock.`),
    pic: 'volcano',
    ages: ['6-8', '9-11'],
    pages: [
      pg(
        [`Wat is 'n vulkaan?`, `What is a volcano?`],
        [
          `'n Vulkaan is 'n opening in die kors waardeur gesmelte rots, gas en as uit die Aarde spuit. Diep onder die grond is dit so warm dat rots smelt. Hierdie gesmelte rots is baie warm, ligter as die rots rondom en styg daarom op.`,
          `A volcano is an opening in the crust through which molten rock, gas and ash shoot out of the Earth. Deep underground it is so hot that rock melts. This molten rock is very hot and lighter than the rock around it, so it rises.`,
        ],
        `volcano`,
      ),
      pg(
        [`Die dele van 'n vulkaan`, `The parts of a volcano`],
        [
          `Die gesmelte rots versamel in 'n magmakamer onder die grond. Dit styg deur 'n kanaal (die skoorsteen) na bo en spuit by die krater uit. Die kegel is die berg wat oor baie uitbarstings van lawa en as gebou is. Wanneer dit uitbars, vloei lawa teen die helling af en 'n askolom styg in die lug.`,
          `The molten rock collects in a magma chamber underground. It rises through a channel (the vent) and shoots out of the crater. The cone is the mountain built up over many eruptions of lava and ash. When it erupts, lava flows down the slope and an ash cloud rises into the sky.`,
        ],
        undefined,
        undefined,
        dg(
          `<rect x="0" y="185" width="400" height="115" fill="#e3cfae" stroke="#333" stroke-width="2"/>
<polygon points="60,185 170,70 230,70 340,185" fill="#b9936b" stroke="#333" stroke-width="2"/>
<polygon points="229,70 241,76 318,170 304,176" fill="#f4a261" stroke="#333" stroke-width="2"/>
<rect x="190" y="70" width="20" height="170" fill="#f4a261" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="255" rx="75" ry="30" fill="#f4a261" stroke="#333" stroke-width="2"/>
<ellipse cx="185" cy="38" rx="34" ry="20" fill="#d0d4d9" stroke="#333" stroke-width="2"/>
<ellipse cx="220" cy="30" rx="36" ry="22" fill="#c4c9d0" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="50" rx="30" ry="14" fill="#d0d4d9" stroke="#333" stroke-width="2"/>`,
          [
            [`ash`, 200, 32, [`Askolom`, `Ash cloud`], [`As en gas wat hoog in die lug opstyg. Dit kan vliegtuie gevaarlik maak.`, `Ash and gas that rise high into the air. It can be dangerous for aeroplanes.`]],
            [`crater`, 200, 72, [`Krater`, `Crater`], [`Die bakvormige opening bo-op die vulkaan waar lawa en gas uitkom.`, `The bowl-shaped opening at the top where lava and gas come out.`]],
            [`cone`, 112, 150, [`Kegel`, `Cone`], [`Die berg wat uit lagwe lawa en as gebou is.`, `The mountain built from layers of lava and ash.`]],
            [`lava`, 272, 122, [`Lawastroom`, `Lava flow`], [`Gesmelte rots wat op die oppervlak vloei. Dit koel af en word harde rots.`, `Molten rock flowing on the surface. It cools and becomes hard rock.`]],
            [`vent`, 200, 150, [`Skoorsteen`, `Vent`], [`Die kanaal waardeur die magma opstyg.`, `The channel through which magma rises.`]],
            [`chamber`, 200, 258, [`Magmakamer`, `Magma chamber`], [`Die groot poel gesmelte rots onder die grond.`, `The big pool of molten rock underground.`]],
          ],
        ),
      ),
      pg(
        [`Magma of lawa?`, `Magma or lava?`],
        [
          `Gesmelte rots onder die grond heet magma. Sodra dit by die oppervlak uitkom, heet dit lawa. Lawa is tussen ongeveer 700 en 1 200 °C warm! Wanneer lawa afkoel, word dit harde stollingsgesteente, soos basalt.`,
          `Molten rock underground is called magma. Once it reaches the surface, it is called lava. Lava is between about 700 and 1 200 °C! When lava cools, it becomes hard igneous rock, such as basalt.`,
        ],
        `fire`,
        [`Vulkane spuit ook baie gas uit, hoofsaaklik waterdamp en koolstofdioksied. Dit het die Aarde se vroeë lug en oseane help vorm.`, `Volcanoes also give off lots of gas, mostly water vapour and carbon dioxide. They helped to form the Earth's early air and oceans.`],
      ),
      pg(
        [`Soorte vulkane`, `Types of volcanoes`],
        [
          `Skildvulkane (soos in Hawaii) het dun, vloeibare lawa wat ver vloei en 'n breë, sagte helling maak. Saamgestelde vulkane (soos Fuji en Vesuvius) het dik, taai magma wat gas vasvang. Die druk bou op en veroorsaak ontploffings. Hulle is steil, met lae lawa en as. Vulkane kan aktief (bars uit), slapend (rus, maar kan weer uitbars) of uitgedoof wees. Vesuvius het in 79 nC die stad Pompeii begrawe, ná honderde jare se rus.`,
          `Shield volcanoes (like those in Hawaii) have thin, runny lava that flows far and makes a broad, gentle slope. Composite volcanoes (like Fuji and Vesuvius) have thick, sticky magma that traps gas. The pressure builds up and causes explosions. They are steep, with layers of lava and ash. Volcanoes can be active (erupting), dormant (resting but able to erupt again) or extinct. Vesuvius buried the city of Pompeii in AD 79, after hundreds of years of rest.`,
        ],
        `mountain`,
      ),
      pg(
        [`Die Vuurgordel`, `The Ring of Fire`],
        [
          `Rondom die Stille Oseaan lê die Vuurgordel, 'n hoefyster van ongeveer 40 000 km met ongeveer 450 vulkane. Drie uit elke vier aktiewe vulkane ter wêreld is hier, en ook die meeste aardbewings, want dit is waar seebodemplate onder ander plate insink. Suid-Afrika lê ver weg, in die middel van 'n plaat. Pilanesberg in Noordwes is die oorblyfsel van 'n uitgedoofde vulkaan. Marion-eiland, deel van Suid-Afrika, is die top van 'n aktiewe vulkaan.`,
          `Around the Pacific Ocean lies the Ring of Fire, a horseshoe of about 40 000 km with about 450 volcanoes. Three out of every four active volcanoes in the world are here, and also most earthquakes, because this is where ocean-floor plates sink under other plates. South Africa lies far away, in the middle of a plate. The Pilanesberg in North West is the remains of an extinct volcano. Marion Island, part of South Africa, is the top of an active volcano.`,
        ],
        `world-map`,
        [`Wetenskaplikes hou vulkane dop met seismometers (klein aardbewings wys magma beweeg) en gasmeters, om mense betyds te waarsku.`, `Scientists watch volcanoes with seismometers (small earthquakes show magma moving) and gas sensors, to warn people in time.`],
      ),
    ],
    asks: [
      k(1, [`Hoe heet gesmelte rots wat op die oppervlak uitvloei?`, `What is molten rock called when it flows onto the surface?`], [`Lawa`, `Lava`], [[`Magma`, `Magma`], [`As`, `Ash`], [`Kors`, `Crust`]], [`Op die oppervlak heet dit lawa; onder die grond magma.`, `On the surface it is lava; underground it is magma.`]),
      k(1, [`Hoe heet die bakvormige opening bo-op 'n vulkaan?`, `What is the bowl-shaped opening at the top of a volcano called?`], [`Die krater`, `The crater`], [[`Die kegel`, `The cone`], [`Die magmakamer`, `The magma chamber`], [`Die lawastroom`, `The lava flow`]], [`Lawa en gas kom by die krater uit.`, `Lava and gas come out of the crater.`]),
      k(1, [`Rondom watter oseaan lê die Vuurgordel?`, `Around which ocean does the Ring of Fire lie?`], [`Die Stille Oseaan`, `The Pacific Ocean`], [[`Die Atlantiese Oseaan`, `The Atlantic Ocean`], [`Die Indiese Oseaan`, `The Indian Ocean`], [`Die Noordpoolsee`, `The Arctic Ocean`]], [`Die meeste vulkane en aardbewings is rondom die Stille Oseaan.`, `Most volcanoes and earthquakes are around the Pacific Ocean.`]),
      k(1, [`Waar versamel die gesmelte rots onder 'n vulkaan?`, `Where does the molten rock collect under a volcano?`], [`In die magmakamer`, `In the magma chamber`], [[`In die krater`, `In the crater`], [`In die kegel`, `In the cone`], [`In die askolom`, `In the ash cloud`]], [`Die magmakamer is 'n groot poel gesmelte rots onder die grond.`, `The magma chamber is a big pool of molten rock underground.`]),
      k(2, [`Wat is die verskil tussen magma en lawa?`, `What is the difference between magma and lava?`], [`Magma is onder die grond, lawa is by die oppervlak.`, `Magma is underground, lava is at the surface.`], [[`Magma is koud, lawa is warm.`, `Magma is cold, lava is hot.`], [`Magma is vas, lawa is vloeibaar.`, `Magma is solid, lava is liquid.`], [`Magma kom van die son, lawa van die Aarde.`, `Magma comes from the Sun, lava from the Earth.`]], [`Dis dieselfde gesmelte rots; die naam hang af van waar dit is.`, `It is the same molten rock; the name depends on where it is.`]),
      k(2, [`Hoe lyk 'n skildvulkaan?`, `What does a shield volcano look like?`], [`Breed met 'n sagte, lae helling`, `Broad with a gentle, low slope`], [[`Baie steil en puntig`, `Very steep and pointed`], [`Plat soos 'n tafel met 'n gat`, `Flat like a table with a hole`], [`Soos 'n skoorsteen`, `Like a chimney`]], [`Dun lawa vloei ver voor dit hard word en maak 'n breë vorm.`, `Thin lava flows far before it hardens and makes a broad shape.`]),
      k(2, [`Wat gebeur as lawa afkoel?`, `What happens when lava cools?`], [`Dit word stollingsgesteente soos basalt.`, `It becomes igneous rock such as basalt.`], [[`Dit word weer magma.`, `It becomes magma again.`], [`Dit word grond sonder rots.`, `It turns into soil without rock.`], [`Dit verdamp tot gas.`, `It evaporates into gas.`]], [`Afgekoelde lawa is hard rots, stollingsgesteente.`, `Cooled lava is hard rock, igneous rock.`]),
      k(2, [`Wat is 'n slapende (dormante) vulkaan?`, `What is a dormant volcano?`], [`Een wat nou rus maar weer kan uitbars`, `One that is resting now but may erupt again`], [[`Een wat nooit weer sal uitbars nie`, `One that will never erupt again`], [`Een wat nou uitbars`, `One that is erupting now`], [`Een wat onder die see is`, `One that lies under the sea`]], [`'n Uitgedoofde vulkaan sal nie weer uitbars nie; 'n slapende een kan.`, `An extinct volcano will not erupt again; a dormant one can.`]),
      k(2, [`Wat spuit 'n vulkaan behalwe lawa uit?`, `What does a volcano shoot out besides lava?`], [`As en gas`, `Ash and gas`], [[`Net water`, `Only water`], [`Sand en sout`, `Sand and salt`], [`Yster en nikkel`, `Iron and nickel`]], [`Baie vulkane gooi 'n askolom met gas en klein rotsstukkies uit.`, `Many volcanoes throw out an ash cloud with gas and tiny rock pieces.`]),
      k(2, [`Hoekom styg magma op?`, `Why does magma rise?`], [`Dit is warm en ligter as die rots rondom.`, `It is hot and lighter than the rock around it.`], [[`Dit is swaarder as die rots.`, `It is heavier than the rock.`], [`Die son trek dit op.`, `The Sun pulls it up.`], [`Die kern pomp dit uit.`, `The core pumps it out.`]], [`Ligter materiaal styg op, soos 'n kurk in water.`, `Lighter material rises, like a cork in water.`]),
      k(3, [`Hoekom is skildvulkane nie plofbaar nie?`, `Why are shield volcanoes not very explosive?`], [`Hul dun, vloeibare lawa laat die gas maklik ontsnap.`, `Their thin, runny lava lets the gas escape easily.`], [[`Hulle het geen gas nie.`, `They have no gas.`], [`Hul lawa is koud.`, `Their lava is cold.`], [`Hulle is te klein.`, `They are too small.`]], [`As gas kan ontsnap, bou daar geen groot druk op nie.`, `If gas can escape, no great pressure builds up.`]),
      k(3, [`Hoekom is saamgestelde vulkane dikwels plofbaar?`, `Why are composite volcanoes often explosive?`], [`Dik, taai magma vang gas vas en die druk bou op.`, `Thick, sticky magma traps gas and the pressure builds up.`], [[`Die lawa is baie dun.`, `The lava is very thin.`], [`Hulle is minder warm.`, `They are less hot.`], [`Hulle lê onder water.`, `They lie under water.`]], [`Soos 'n geskudde koeldrank se proppie, spring dit hard af.`, `Like the cap of a shaken fizzy drink, it blows off hard.`]),
      k(3, [`Hoekom lê die Vuurgordel rondom die Stille Oseaan?`, `Why does the Ring of Fire lie around the Pacific Ocean?`], [`Daar is plaatrande waar seebodemplate in die mantel sink.`, `There are plate edges where ocean-floor plates sink into the mantle.`], [[`Die Stille Oseaan is die warmste oseaan.`, `The Pacific is the warmest ocean.`], [`Dit is naby die son.`, `It is close to the Sun.`], [`Die kern is daar nader aan die oppervlak.`, `The core is closer to the surface there.`]], [`Subduksie gee aanleiding tot magma en vulkane.`, `Subduction creates magma and volcanoes.`]),
      k(3, [`Hoekom het Suid-Afrika nie aktiewe vulkane op die vasteland nie?`, `Why does South Africa not have active volcanoes on the mainland?`], [`Dit lê in die middel van 'n plaat, ver van plaatrande.`, `It lies in the middle of a plate, far from plate edges.`], [[`Die grond is te dik.`, `The ground is too thick.`], [`Die kern is koud.`, `The core is cold.`], [`Dit reën te min.`, `It rains too little.`]], [`Vulkane kom meestal by plaatrande voor.`, `Volcanoes occur mostly at plate edges.`]),
      k(3, [`Pilanesberg is 'n uitgedoofde vulkaan. Wat beteken uitgedoof?`, `The Pilanesberg is an extinct volcano. What does extinct mean?`], [`Dit sal nie weer uitbars nie.`, `It will not erupt again.`], [[`Dit rus net.`, `It is only resting.`], [`Dit is onder die see.`, `It is under the sea.`], [`Dit bars nou uit.`, `It is erupting now.`]], [`Uitgedoof beteken dat die magmatoevoer lank gelede gestop het.`, `Extinct means the supply of magma stopped long ago.`]),
      k(3, [`Watter magma sal die meeste waarskynlik 'n gewelddadige ontploffing gee?`, `Which magma is most likely to cause a violent explosion?`], [`Dik, taai magma met baie gas`, `Thick, sticky magma with a lot of gas`], [[`Dun, vloeibare magma met min gas`, `Thin, runny magma with little gas`], [`Dun, vloeibare magma met baie gas`, `Thin, runny magma with a lot of gas`], [`Koue magma sonder gas`, `Cold magma without gas`]], [`Taaimagma hou gas vas tot die druk te groot raak.`, `Sticky magma holds gas until the pressure is too great.`]),
      k(4, [`'n Vulkaan het steil hange met lae van as en lawa. Watter soort is dit waarskynlik?`, `A volcano has steep slopes made of layers of ash and lava. What type is it most likely?`], [`'n Saamgestelde vulkaan`, `A composite volcano`], [[`'n Skildvulkaan`, `A shield volcano`], [`'n Uitgedoofde vulkaan`, `An extinct volcano`], [`'n Seebodemrug`, `A sea-floor ridge`]], [`Steil hange en lae wys op afwisselende ontploffings en lawastrome.`, `Steep slopes and layers show alternating explosions and lava flows.`]),
      k(4, [`Drie vulkane: A het 'n helling van 5°, B van 35° en C van 8°. Watter twee is waarskynlik skildvulkane?`, `Three volcanoes: A has a slope of 5°, B of 35° and C of 8°. Which two are most likely shield volcanoes?`], [`A en C`, `A and C`], [[`A en B`, `A and B`], [`B en C`, `B and C`], [`Net B`, `Only B`]], [`Skildvulkane het lae, sagte hellings; B is steil soos 'n saamgestelde vulkaan.`, `Shield volcanoes have low, gentle slopes; B is steep like a composite volcano.`]),
      k(4, [`Drie uit elke vier van ongeveer 1 200 aktiewe vulkane is in die Vuurgordel. Hoeveel is dit omtrent?`, `Three out of every four of about 1 200 active volcanoes are in the Ring of Fire. About how many is that?`], [`900`, `900`], [[`300`, `300`], [`600`, `600`], [`1 000`, `1 000`]], [`1 200 ÷ 4 = 300; 300 × 3 = 900.`, `1 200 ÷ 4 = 300; 300 × 3 = 900.`]),
      k(4, [`Wetenskaplikes meet baie klein aardbewings onder 'n vulkaan en 'n toename in gas. Wat sê dit?`, `Scientists measure many tiny earthquakes under a volcano and more gas. What does this tell them?`], [`Magma beweeg moontlik na bo, 'n uitbarsting kan kom.`, `Magma may be moving upwards; an eruption may be coming.`], [[`Die vulkaan is vir altyd uitgedoof.`, `The volcano is extinct for ever.`], [`Die vulkaan is aan die afkoel.`, `The volcano is cooling.`], [`Die kors is besig om te groei.`, `The crust is growing.`]], [`Bewegende magma breek rots, dit gee klein skuddinge en gas.`, `Moving magma breaks rock, which gives tiny tremors and gas.`]),
      k(4, [`Vulkaan X het 500 jaar nie uitgebars nie. Hoekom is dit steeds gevaarlik om 'n dorp teen sy voet te bou?`, `Volcano X has not erupted for 500 years. Why is it still risky to build a town at its foot?`], [`'n Slapende vulkaan kan weer uitbars, soos Vesuvius.`, `A dormant volcano can erupt again, like Vesuvius.`], [[`Slapende vulkane bars elke jaar uit.`, `Dormant volcanoes erupt every year.`], [`Die grond rondom is altyd te warm.`, `The ground around is always too hot.`], [`Dit kan nie uitbars nie.`, `It cannot erupt.`]], [`Vesuvius het lank gerus voor dit Pompeii begrawe het.`, `Vesuvius had rested for a long time before it buried Pompeii.`]),
      k(5, [`Die Vuurgordel het ook die meeste aardbewings. Hoekom?`, `The Ring of Fire also has most earthquakes. Why?`], [`Albei kom van dieselfde plaatbewegings by die rande.`, `Both come from the same plate movements at the edges.`], [[`Vulkane veroorsaak alle aardbewings.`, `Volcanoes cause all earthquakes.`], [`Aardbewings veroorsaak alle vulkane.`, `Earthquakes cause all volcanoes.`], [`Die Stille Oseaan is dieper as ander.`, `The Pacific is deeper than the others.`]], [`Botsende en glydende plate breek rots (aardbewings) en maak magma (vulkane).`, `Colliding and sliding plates break rock (earthquakes) and make magma (volcanoes).`]),
      k(5, [`Twee uitbarstings: Een gooi 'n dik askolom en 'n eksplosie, die ander laat dun lawa kalm stroom. Watter is gevaarliker vir mense ver weg, en hoekom?`, `Two eruptions: one throws a thick ash cloud and explodes, the other lets thin lava flow calmly. Which is more dangerous to people far away, and why?`], [`Die plofbare een, want as en gas kan ver versprei.`, `The explosive one, because ash and gas can spread far.`], [[`Die kalm een, want lawa versprei die verste.`, `The calm one, because lava spreads furthest.`], [`Albei is ewe gevaarlik.`, `They are equally dangerous.`], [`Nie een nie, vulkane is nooit gevaarlik nie.`, `Neither, volcanoes are never dangerous.`]], [`Lawa beweeg stadig, maar as en gas styg hoog en versprei oor groot gebiede.`, `Lava moves slowly, but ash and gas rise high and spread over large areas.`]),
      k(5, [`Hawaii se eilande is skildvulkane wat uit die seebodem gebou is. Hoekom kan lawa wat in die see afkoel die eiland groter maak?`, `The Hawaiian islands are shield volcanoes built from the sea floor. Why can lava cooling in the sea make the island bigger?`], [`Die afgekoelde lawa word harde rots en voeg nuwe land by.`, `The cooled lava becomes hard rock and adds new land.`], [[`Die lawa verander see in land deur te verdamp.`, `The lava turns sea into land by evaporating.`], [`Die see word kleiner as dit verhit word.`, `The sea gets smaller when heated.`], [`Lawa word sand wat wegspoel.`, `Lava turns to sand that washes away.`]], [`Stollingsgesteente bou 'n nuwe laag op die kus.`, `Igneous rock builds a new layer on the coast.`]),
    ],
  },
  {
    id: 'earth-quakes',
    title: B(`Aardbewings`, `Earthquakes`),
    blurb: B(`Wanneer die grond skud, en hoe ons dit meet.`, `When the ground shakes, and how we measure it.`),
    pic: 'tornado',
    ages: ['9-11'],
    pages: [
      pg(
        [`Wat is 'n aardbewing?`, `What is an earthquake?`],
        [
          `'n Aardbewing is 'n skielike skudding van die grond. Plate beweeg die heeltyd stadig, maar waar twee rande vasklou, bou spanning op. Wanneer die rots uiteindelik breek en skielik gly, word die energie as skuddende golwe vrygestel. Die breuk in die rots heet 'n verskuiwing.`,
          `An earthquake is a sudden shaking of the ground. Plates move slowly all the time, but where two edges catch on each other, stress builds up. When the rock finally breaks and slips suddenly, the energy is released as shaking waves. The break in the rock is called a fault.`,
        ],
        `tornado`,
        [`Die grootste aardbewing wat nog gemeet is, was in Chili in 1960, met 'n sterkte van 9,5.`, `The biggest earthquake ever measured was in Chile in 1960, with a magnitude of 9.5.`],
      ),
      pg(
        [`Fokus en episentrum`, `Focus and epicentre`],
        [
          `Die plek diep onder die grond waar die rots eerste breek, heet die fokus. Die punt op die oppervlak reg bo die fokus is die episentrum. Naby die episentrum is die skudding die sterkste. Vanaf die fokus versprei golwe in alle rigtings.`,
          `The place deep underground where the rock first breaks is called the focus. The point on the surface straight above the focus is the epicentre. Shaking is strongest near the epicentre. Waves spread out from the focus in all directions.`,
        ],
        undefined,
        undefined,
        dg(
          `<polygon points="40,110 170,110 240,260 40,260" fill="#e8d3b0" stroke="#333" stroke-width="2"/>
<polygon points="170,110 360,110 360,260 240,260" fill="#d6bd96" stroke="#333" stroke-width="2"/>
<path d="M170 110 L240 260" stroke="#c0392b" stroke-width="4" fill="none"/>
<circle cx="205" cy="185" r="35" fill="none" stroke="#e76f51" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="205" cy="185" r="65" fill="none" stroke="#e76f51" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M205 110 V185" stroke="#333" stroke-width="2" stroke-dasharray="3 3"/>
<circle cx="205" cy="185" r="8" fill="#ef476f" stroke="#333" stroke-width="2"/>
<circle cx="205" cy="110" r="7" fill="#ffd166" stroke="#333" stroke-width="2"/>
<path d="M240 100 q12 -12 24 0 t24 0 t24 0 t24 0" fill="none" stroke="#2a7fc1" stroke-width="3"/>`,
          [
            [`fault`, 224, 225, [`Verskuiwing`, `Fault`], [`Die breuk in die kors waar die rots gly.`, `The crack in the crust where the rock slips.`]],
            [`focus`, 205, 185, [`Fokus`, `Focus`], [`Die plek diep onder die grond waar die aardbewing begin.`, `The place deep underground where the earthquake starts.`]],
            [`epi`, 205, 108, [`Episentrum`, `Epicentre`], [`Die punt op die oppervlak reg bo die fokus, waar die skudding die sterkste is.`, `The point on the surface straight above the focus, where the shaking is strongest.`]],
            [`waves`, 270, 185, [`Seismiese golwe`, `Seismic waves`], [`Golwe versprei uit die fokus in alle rigtings.`, `Waves spread out from the focus in all directions.`]],
            [`surface`, 276, 106, [`Oppervlakgolwe`, `Surface waves`], [`Golwe wat langs die grond beweeg, stadig maar die skadelikste.`, `Waves that travel along the ground, slow but the most damaging.`]],
          ],
        ),
      ),
      pg(
        [`Seismiese golwe`, `Seismic waves`],
        [
          `Daar is drie soorte golwe. P-golwe is die vinnigste en kom eerste aan; hulle stoot en trek die rots in die rigting waarin hulle beweeg. S-golwe is stadiger en skud die rots opdraand-afdraand of heen en weer. Oppervlakgolwe kom laaste en is stadig, maar hulle veroorsaak die meeste skade. 'n Seismograaf teken die golwe op as 'n seismogram: eers klein krabbels, dan 'n groot.`,
          `There are three kinds of waves. P waves are the fastest and arrive first; they push and pull the rock in the direction they travel. S waves are slower and shake the rock up and down or side to side. Surface waves arrive last and are slow, but they cause the most damage. A seismograph records the waves as a seismogram: first small wiggles, then a big one.`,
        ],
        `satellite-antenna`,
        [`Hoe verder 'n stasie van die aardbewing, hoe groter die gaping tussen die aankoms van die P- en S-golwe. Met drie stasies kan jy die episentrum vind: die sirkels om elke stasie kruis by die episentrum.`, `The farther a station is from the quake, the bigger the gap between the arrival of the P and S waves. With three stations you can find the epicentre: the circles drawn around each station cross at the epicentre.`],
      ),
      pg(
        [`Hoe sterk is dit? Magnitude`, `How strong? Magnitude`],
        [
          `Die sterkte (magnitude) van 'n aardbewing word met 'n getal gemeet. Charles Richter het in 1935 die eerste skaal gemaak. Elke heel getal hoër beteken die grond skud 10 keer harder en ongeveer 30 keer meer energie. Onder 3 voel ons dit skaars; 5 kan skade doen; 6 is sterk; 7 en meer is groot. Die Tulbagh-aardbewing van 1969 in die Wes-Kaap was 6,3.`,
          `The strength (magnitude) of an earthquake is measured with a number. Charles Richter made the first scale in 1935. Every whole number higher means the ground shakes 10 times more and about 30 times more energy is released. Below 3 we hardly feel it; 5 can do damage; 6 is strong; 7 and above is major. The Tulbagh earthquake of 1969 in the Western Cape was 6.3.`,
        ],
        `hourglass-not-done`,
      ),
      pg(
        [`Veiligheid en bou`, `Safety and building`],
        [
          `Binnenshuis: gaan af op jou knieë, kruip onder 'n stewige tafel en hou vas (Val, Skuil, Hou vas). Bly weg van vensters. Buitekant: gaan na 'n oop plek, weg van geboue en kraglyne. Bly weg van swaar kaste wat kan omval. Ingenieurs bou geboue sodat dit buigsaam is. Stewige rots skud minder as los, nat sand. Gauteng het ook klein skuddings van mynbou; as die fokus vlak is, voel jy dit sterker.`,
          `Indoors: drop to your knees, take cover under a sturdy table and hold on (Drop, Cover, Hold on). Stay away from windows. Outdoors: go to an open place, away from buildings and power lines. Engineers build structures to be flexible. Solid rock shakes less than loose, wet sand. Gauteng also has small tremors from mining; when the focus is shallow, you feel it more strongly.`,
        ],
        `house`,
      ),
    ],
    asks: [
      k(1, [`Hoe heet die breuk in die kors waar 'n aardbewing gebeur?`, `What is the crack in the crust where an earthquake happens called?`], [`'n Verskuiwing`, `A fault`], [[`'n Krater`, `A crater`], [`'n Kegel`, `A cone`], [`'n Rug`, `A ridge`]], [`Rots breek en gly langs 'n verskuiwing.`, `Rock breaks and slips along a fault.`]),
      k(1, [`Hoe heet die punt op die oppervlak reg bo waar die aardbewing begin het?`, `What is the point on the surface straight above where the earthquake began called?`], [`Die episentrum`, `The epicentre`], [[`Die fokus`, `The focus`], [`Die seismograaf`, `The seismograph`], [`Die magnitude`, `The magnitude`]], [`Die fokus is onder die grond, die episentrum daarbo.`, `The focus is underground, the epicentre above it.`]),
      k(1, [`Watter instrument teken aardbewings op?`, `Which instrument records earthquakes?`], [`'n Seismograaf`, `A seismograph`], [[`'n Termometer`, `A thermometer`], [`'n Barometer`, `A barometer`], [`'n Kompas`, `A compass`]], [`Dit teken die golwe op as 'n seismogram.`, `It records the waves as a seismogram.`]),
      k(1, [`Wat moet jy binnenshuis tydens 'n aardbewing doen?`, `What should you do indoors during an earthquake?`], [`Val op jou knieë, skuil onder 'n stewige tafel en hou vas.`, `Drop to your knees, take cover under a sturdy table and hold on.`], [[`Hardloop na buite deur die trappe.`, `Run outside down the stairs.`], [`Staan by 'n venster om te kyk.`, `Stand at a window to watch.`], [`Klim op 'n kas.`, `Climb on a cupboard.`]], [`Dit beskerm jou teen vallende dinge.`, `It protects you from falling objects.`]),
      k(2, [`Wat is die fokus van 'n aardbewing?`, `What is the focus of an earthquake?`], [`Die plek onder die grond waar die rots eerste breek`, `The place underground where the rock first breaks`], [[`Die punt op die oppervlak met die meeste skade`, `The point on the surface with the most damage`], [`Die instrument wat die golwe meet`, `The instrument that measures the waves`], [`Die getal wat die sterkte gee`, `The number that gives the strength`]], [`Die episentrum is die punt bo die fokus.`, `The epicentre is the point above the focus.`]),
      k(2, [`Watter golwe kom eerste by 'n seismograaf aan?`, `Which waves arrive first at a seismograph?`], [`P-golwe`, `P waves`], [[`S-golwe`, `S waves`], [`Oppervlakgolwe`, `Surface waves`], [`Almal gelyk`, `All at the same time`]], [`P staan vir primêr: die vinnigste golwe.`, `P stands for primary: the fastest waves.`]),
      k(2, [`Watter golwe veroorsaak gewoonlik die meeste skade?`, `Which waves usually cause the most damage?`], [`Oppervlakgolwe`, `Surface waves`], [[`P-golwe`, `P waves`], [`Klankgolwe`, `Sound waves`], [`Seegolwe`, `Sea waves`]], [`Hulle beweeg langs die grond waar geboue staan.`, `They travel along the ground where buildings stand.`]),
      k(2, [`Wat meet die magnitude van 'n aardbewing?`, `What does the magnitude of an earthquake measure?`], [`Hoe sterk die aardbewing is`, `How strong the earthquake is`], [[`Hoe diep die fokus is`, `How deep the focus is`], [`Hoe lank die skudding duur`, `How long the shaking lasts`], [`Hoeveel mense dit voel`, `How many people feel it`]], [`Die skaal gee die grootte van die aardbewing.`, `The scale gives the size of the earthquake.`]),
      k(2, [`Waarom gebeur aardbewings by verskuiwings?`, `Why do earthquakes happen along faults?`], [`Spanning bou op totdat die rots breek en gly.`, `Stress builds up until the rock breaks and slips.`], [[`Die grond word te warm en smelt.`, `The ground gets too hot and melts.`], [`Water in die grond gooi dit om.`, `Water in the ground pushes it over.`], [`Die maan trek aan die rots.`, `The Moon pulls on the rock.`]], [`Die rots rek soos 'n elastiekband en spring dan skielik terug.`, `The rock stretches like a rubber band and then snaps back.`]),
      k(2, [`Wat is veilig buite tydens 'n aardbewing?`, `What is safe outdoors during an earthquake?`], [`'n Oop plek weg van geboue en kraglyne`, `An open place away from buildings and power lines`], [[`Reg langs 'n hoë gebou`, `Right next to a tall building`], [`Onder 'n kraglyn`, `Under a power line`], [`Teen 'n muur`, `Against a wall`]], [`Vallende stukke en drade is die grootste gevaar.`, `Falling pieces and wires are the biggest danger.`]),
      k(3, [`Aardbewing A is 6 en aardbewing B is 5. Hoeveel harder skud die grond by A?`, `Earthquake A is magnitude 6 and earthquake B is 5. How much more does the ground shake at A?`], [`10 keer`, `10 times`], [[`2 keer`, `2 times`], [`6 keer`, `6 times`], [`Net effens`, `Only slightly`]], [`Elke heel getal beteken 10 keer groter skudding.`, `Every whole number means 10 times more shaking.`]),
      k(3, [`Stasie A meet 10 sekondes tussen die P- en S-golwe, stasie B 30 sekondes. Watter stasie is verder van die aardbewing?`, `Station A records 10 seconds between the P and S waves, station B 30 seconds. Which station is farther from the earthquake?`], [`B`, `B`], [[`A`, `A`], [`Albei ewe ver`, `Both equally far`], [`Dit kan nie bepaal word nie`, `It cannot be worked out`]], [`Hoe verder weg, hoe groter die gaping.`, `The farther away, the bigger the gap.`]),
      k(3, [`Hoekom kom die meeste groot aardbewings by plaatrande voor?`, `Why do most big earthquakes happen at plate edges?`], [`Daar skuur en vassit plate teen mekaar.`, `That is where plates grind and catch against each other.`], [[`Daar is meer mense.`, `There are more people there.`], [`Die kors is daar dunner as papier.`, `The crust is thinner than paper there.`], [`Die maan trek harder daar.`, `The Moon pulls harder there.`]], [`Die spanning bou op by die rande waar plate beweeg.`, `Stress builds up at the edges where plates move.`]),
      k(3, [`Hoekom is die skade gewoonlik die grootste naby die episentrum?`, `Why is damage usually greatest near the epicentre?`], [`Dit is die naaste aan die fokus, dus is die skudding die sterkste.`, `It is closest to the focus, so the shaking is strongest.`], [[`Daar is meer geboue.`, `There are more buildings there.`], [`Die golwe word sterker hoe verder hulle gaan.`, `The waves get stronger the farther they travel.`], [`Die episentrum is waar die plate smelt.`, `The epicentre is where plates melt.`]], [`Golwe verloor energie met afstand.`, `Waves lose energy with distance.`]),
      k(3, [`Die Tulbagh-aardbewing van 1969 was 6,3. Hoe sterk is dit volgens die skaal?`, `The 1969 Tulbagh earthquake was 6.3. How strong is that on the scale?`], [`Sterk`, `Strong`], [[`Skaars voelbaar`, `Hardly noticeable`], [`Klein`, `Small`], [`Die grootste moontlik`, `The biggest possible`]], [`Rondom 6 is sterk; 7 en meer is groot.`, `Around 6 is strong; 7 and above is major.`]),
      k(3, [`Wat sê 'n boodskap soos "Magnitude 4,2 naby Gauteng-myn"?`, `What does a message such as "Magnitude 4.2 near a Gauteng mine" tell you?`], [`Dit was 'n baie klein skudding wat net naby die plek voelbaar is.`, `It was a small tremor felt mostly near the spot.`], [[`'n Katastrofiese aardbewing`, `A catastrophic earthquake`], [`'n Vulkaan het uitgebars`, `A volcano has erupted`], [`'n Tsoenami kom`, `A tsunami is coming`]], [`4,2 is lig tot matig, veral as dit vlak is.`, `4.2 is light to moderate, especially when shallow.`]),
      k(4, [`Hoeveel keer harder skud die grond by magnitude 7 as by magnitude 5?`, `How many times more does the ground shake at magnitude 7 than at magnitude 5?`], [`100 keer`, `100 times`], [[`2 keer`, `2 times`], [`10 keer`, `10 times`], [`1 000 keer`, `1 000 times`]], [`Twee stappe: 10 × 10 = 100.`, `Two steps: 10 × 10 = 100.`]),
      k(4, [`Die Tulbagh-aardbewing was 6,3. 'n Latere skudding is 4,3. Hoeveel keer swakker skud die grond by die 4,3?`, `The Tulbagh earthquake was 6.3. A later tremor is 4.3. How many times weaker is the ground shaking at the 4.3?`], [`100 keer`, `100 times`], [[`2 keer`, `2 times`], [`10 keer`, `10 times`], [`30 keer`, `30 times`]], [`Twee stappe af is 10 × 10 = 100 keer minder skudding.`, `Two steps down is 10 × 10 = 100 times less shaking.`]),
      k(4, [`Drie stasies bepaal die afstande 100 km, 150 km en 200 km tot die aardbewing. Hoe vind jy die episentrum?`, `Three stations work out distances of 100 km, 150 km and 200 km to the earthquake. How do you find the epicentre?`], [`Teken 'n sirkel om elke stasie; die episentrum is waar hulle kruis.`, `Draw a circle around each station; the epicentre is where they cross.`], [[`Neem die gemiddelde van die drie afstande.`, `Take the average of the three distances.`], [`Dit is die stasie met die kleinste afstand.`, `It is the station with the smallest distance.`], [`Dit is altyd presies in die middel tussen stasies.`, `It is always exactly midway between the stations.`]], [`Een stasie gee 'n sirkel, twee gee twee punte, die derde kies die regte punt.`, `One station gives a circle, two give two points, the third picks the right point.`]),
      k(4, [`Twee aardbewings van magnitude 5: een se fokus is 5 km diep, die ander 300 km. Watter doen waarskynlik meer skade reg bo die fokus?`, `Two magnitude 5 earthquakes: one has a focus 5 km deep, the other 300 km. Which probably does more damage right above the focus?`], [`Die vlak een`, `The shallow one`], [[`Die diep een`, `The deep one`], [`Albei ewe veel`, `Both the same`], [`Nie een nie, aardbewings van 5 doen nooit skade nie`, `Neither, magnitude 5 never causes damage`]], [`Die golwe het minder afstand om te verswak.`, `The waves have less distance in which to fade.`]),
      k(4, [`'n Seismogram wys 30 sekondes van klein krabbels, dan 'n minuut van groot swaaie. Wat is die groot swaaie waarskynlik?`, `A seismogram shows 30 seconds of small wiggles, then a minute of big swings. What are the big swings most likely?`], [`Oppervlakgolwe`, `Surface waves`], [[`P-golwe`, `P waves`], [`Die fokus`, `The focus`], [`Klankgolwe van die weer`, `Sound waves from the weather`]], [`Oppervlakgolwe kom laaste en is die grootste.`, `Surface waves arrive last and are the biggest.`]),
      k(5, [`Waarom kan 'n magnitude 9-aardbewing nie in die middel van die Afrikaplaat gebeur nie?`, `Why is a magnitude 9 earthquake unlikely in the middle of the African Plate?`], [`Die grootste aardbewings het groot verskuiwings by plaatrande nodig.`, `The biggest earthquakes need huge faults at plate edges.`], [[`Die rots daar is te nat.`, `The rock there is too wet.`], [`Daar is te min mense om dit te meet.`, `There are too few people to measure it.`], [`Die kors is te dik vir aardbewings.`, `The crust is too thick for earthquakes.`]], [`Groot spanning bou op waar plate teen mekaar druk.`, `Great stress builds up where plates press against each other.`]),
      k(5, [`Elke heel getal beteken ongeveer 30 keer meer energie. Hoeveel meer energie het 'n magnitude 6 as 'n magnitude 4?`, `Every whole number means about 30 times more energy. How much more energy has a magnitude 6 than a magnitude 4?`], [`Ongeveer 1 000 keer`, `About 1 000 times`], [[`Ongeveer 60 keer`, `About 60 times`], [`Ongeveer 100 keer`, `About 100 times`], [`Ongeveer 30 keer`, `About 30 times`]], [`Twee stappe: 30 × 30 = 900, omtrent 1 000.`, `Two steps: 30 × 30 = 900, about 1 000.`]),
      k(5, [`Twee dorpe word deur dieselfde aardbewing getref. Die een staan op solide rots, die ander op los, nat sand. Watter een skud waarskynlik meer?`, `Two towns are hit by the same earthquake. One stands on solid rock, the other on loose, wet sand. Which probably shakes more?`], [`Die een op los, nat sand`, `The one on loose, wet sand`], [[`Die een op solide rots`, `The one on solid rock`], [`Albei ewe veel`, `Both the same`], [`Nie een skud nie`, `Neither shakes`]], [`Los grond skud soos jellie, terwyl solide rots stewig bly.`, `Loose ground shakes like jelly, while solid rock stays firm.`]),
    ],
  },
  {
    id: 'earth-rocks',
    title: B(`Gesteentes en die gesteentekringloop`, `Rocks and the rock cycle`),
    blurb: B(`Elke klip het 'n storie, en dit verander altyd.`, `Every stone has a story, and it is always changing.`),
    pic: 'rock',
    ages: ['6-8', '9-11'],
    pages: [
      pg(
        [`Drie soorte gesteente`, `Three kinds of rock`],
        [
          `Rotse is van minerale gemaak. Daar is drie hoofsoorte, volgens hoe hulle gevorm is: stollingsgesteente (uit afgekoelde magma of lawa), afsettingsgesteente (uit lae sand en modder wat vasgepers is) en metamorfe gesteente (rots wat deur hitte en druk verander het).`,
          `Rocks are made of minerals. There are three main kinds, according to how they formed: igneous rock (from cooled magma or lava), sedimentary rock (from layers of sand and mud pressed together) and metamorphic rock (rock changed by heat and pressure).`,
        ],
        `rock`,
      ),
      pg(
        [`Stollingsgesteente`, `Igneous rock`],
        [
          `"Igneous" kom van die woord vir vuur. As magma stadig onder die grond afkoel, het die kristalle tyd om groot te groei: graniet, soos op Paarl-rots, het groot kristalle. As lawa vinnig by die oppervlak afkoel, is die kristalle klein: basalt, soos in die seebodem en Hawaii. Stollingsgesteente het gewoonlik geen lae en geen fossiele nie.`,
          `"Igneous" comes from the word for fire. When magma cools slowly underground, the crystals have time to grow large: granite, as on Paarl Rock, has big crystals. When lava cools fast at the surface, the crystals are tiny: basalt, as on the sea floor and in Hawaii. Igneous rock usually has no layers and no fossils.`,
        ],
        `mountain`,
        [`Paarl-rots in die Wes-Kaap is een van die grootste granietkoepels ter wêreld, omtrent 500 miljoen jaar oud.`, `Paarl Rock in the Western Cape is one of the largest granite domes in the world, about 500 million years old.`],
      ),
      pg(
        [`Afsettingsgesteente`, `Sedimentary rock`],
        [
          `Wind, water en ys breek rots in stukkies (verwering). Riviere dra die stukkies weg (erosie) en laat dit neerval op rivierbeddings en seebodems (afsetting). Lae bou op; die onderste lae word saamgepers en aanmekaar gesement tot rots. Die onderste lae is gewoonlik die oudste. Voorbeelde: sandsteen (Tafelberg), kalksteen en skalie. Dit is die enigste soort waarin ons fossiele vind.`,
          `Wind, water and ice break rock into pieces (weathering). Rivers carry the pieces away (erosion) and drop them on river beds and sea floors (deposition). Layers build up; the lower layers are squeezed together and cemented into rock. The lower layers are usually the oldest. Examples: sandstone (Table Mountain), limestone and shale. This is the only kind of rock in which we normally find fossils.`,
        ],
        `brick`,
      ),
      pg(
        [`Metamorfe gesteente`, `Metamorphic rock`],
        [
          `"Metamorf" beteken verander. Hitte en druk, diep in die kors of waar plate bots, verander bestaande rots sonder om dit te smelt. Kalksteen word marmer, skalie word leiklip en graniet word gneis. Metamorfe gesteente het dikwels bande of 'n glinsterende voorkoms.`,
          `"Metamorphic" means changed. Heat and pressure, deep in the crust or where plates collide, change existing rock without melting it. Limestone becomes marble, shale becomes slate and granite becomes gneiss. Metamorphic rock often has bands or a sparkly look.`,
        ],
        `gem-stone`,
      ),
      pg(
        [`Die gesteentekringloop`, `The rock cycle`],
        [
          `Gesteentes verander stadig oor miljoene jare in 'n kringloop. Stollingsgesteente verweer tot sediment, wat afsettingsgesteente word. Diep begrawe verander dit tot metamorfe gesteente. As dit smelt, word dit magma, wat afkoel en weer stollingsgesteente word. Enige gesteente kan 'n ander soort word.`,
          `Rocks slowly change over millions of years in a cycle. Igneous rock weathers into sediment, which becomes sedimentary rock. Buried deep, it changes into metamorphic rock. If it melts, it becomes magma, which cools and becomes igneous rock again. Any rock can become another kind.`,
        ],
        undefined,
        undefined,
        dg(
          `<circle cx="200" cy="60" r="35" fill="#f4a8a8" stroke="#333" stroke-width="2"/>
<circle cx="320" cy="220" r="35" fill="#f9e2a0" stroke="#333" stroke-width="2"/>
<circle cx="80" cy="220" r="35" fill="#cdb8ea" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="175" rx="42" ry="25" fill="#f4a261" stroke="#333" stroke-width="2"/>
<path d="M222 88 L292 183" stroke="#333" stroke-width="4" fill="none"/><polygon points="302,193 290,187 299,180" fill="#333"/>
<path d="M285 232 L122 232" stroke="#333" stroke-width="4" fill="none"/><polygon points="114,232 126,226 126,238" fill="#333"/>
<path d="M105 193 L160 178" stroke="#333" stroke-width="4" fill="none"/><polygon points="170,175 160,183 157,173" fill="#333"/>
<path d="M200 148 L200 108" stroke="#333" stroke-width="4" fill="none"/><polygon points="200,98 194,110 206,110" fill="#333"/>`,
          [
            [`igneous`, 200, 60, [`Stollingsgesteente`, `Igneous rock`], [`Gevorm as magma of lawa afkoel en hard word.`, `Formed when magma or lava cools and hardens.`]],
            [`sed`, 320, 220, [`Afsettingsgesteente`, `Sedimentary rock`], [`Gevorm uit lae sediment wat saamgepers en gesement is.`, `Formed from layers of sediment pressed and cemented together.`]],
            [`meta`, 80, 220, [`Metamorfe gesteente`, `Metamorphic rock`], [`Rots wat deur hitte en druk verander het.`, `Rock changed by heat and pressure.`]],
            [`magma`, 200, 175, [`Magma`, `Magma`], [`Gesmelte rots diep onder die grond.`, `Molten rock deep underground.`]],
            [`weather`, 262, 138, [`Verwering en erosie`, `Weathering and erosion`], [`Rots word stukkend gebreek, weggedra en neergelê as sediment.`, `Rock is broken up, carried away and laid down as sediment.`]],
            [`heat`, 200, 232, [`Hitte en druk`, `Heat and pressure`], [`Diep begrawe verander die sediment in metamorfe gesteente.`, `Buried deep, the sediment changes into metamorphic rock.`]],
            [`melt`, 135, 186, [`Smelting`, `Melting`], [`Baie hitte smelt die rots tot magma.`, `Great heat melts the rock into magma.`]],
            [`cool`, 200, 124, [`Afkoeling`, `Cooling`], [`Magma koel af en word weer stollingsgesteente.`, `Magma cools and becomes igneous rock again.`]],
          ],
        ),
      ),
    ],
    asks: [
      k(1, [`Wat is die drie hoofsoorte gesteente?`, `What are the three main kinds of rock?`], [`Stollings-, afsettings- en metamorfe gesteente`, `Igneous, sedimentary and metamorphic`], [[`Sand, klip en klei`, `Sand, stone and clay`], [`Warm, koud en nat`, `Hot, cold and wet`], [`Kors-, mantel- en kerngesteente`, `Crust, mantle and core rock`]], [`Elke soort het 'n ander manier van vorming.`, `Each kind forms in a different way.`]),
      k(1, [`Hoe word stollingsgesteente gevorm?`, `How is igneous rock formed?`], [`Magma of lawa koel af en word hard.`, `Magma or lava cools and hardens.`], [[`Sand word saamgepers.`, `Sand is pressed together.`], [`Rots verander deur druk sonder smelt.`, `Rock changes under pressure without melting.`], [`Water los klip op.`, `Water dissolves stone.`]], [`Stollingsgesteente kom van gesmelte rots.`, `Igneous rock comes from molten rock.`]),
      k(1, [`Watter een is 'n afsettingsgesteente?`, `Which one is a sedimentary rock?`], [`Sandsteen`, `Sandstone`], [[`Graniet`, `Granite`], [`Marmer`, `Marble`], [`Basalt`, `Basalt`]], [`Tafelberg is hoofsaaklik sandsteen, wat uit sandlae gevorm is.`, `Table Mountain is mainly sandstone, made from layers of sand.`]),
      k(1, [`In watter soort gesteente vind ons gewoonlik fossiele?`, `In which kind of rock do we usually find fossils?`], [`Afsettingsgesteente`, `Sedimentary rock`], [[`Stollingsgesteente`, `Igneous rock`], [`Metamorfe gesteente`, `Metamorphic rock`], [`In alle soorte ewe veel`, `In all kinds equally`]], [`Diere en plante word saam met sediment begrawe.`, `Animals and plants get buried with the sediment.`]),
      k(2, [`Waaruit word marmer gemaak?`, `What is marble made from?`], [`Kalksteen wat deur hitte en druk verander het`, `Limestone changed by heat and pressure`], [[`Graniet wat afgekoel het`, `Granite that has cooled`], [`Sandsteen wat uitgewas is`, `Sandstone that was washed out`], [`Lawa wat vinnig gestol het`, `Lava that set quickly`]], [`Dit is metamorfe gesteente, 'n veranderde kalksteen.`, `It is a metamorphic rock, a changed limestone.`]),
      k(2, [`Graniet het groot kristalle. Wat wys dit?`, `Granite has large crystals. What does this show?`], [`Dit het stadig onder die grond afgekoel.`, `It cooled slowly underground.`], [[`Dit het vinnig by die oppervlak afgekoel.`, `It cooled quickly at the surface.`], [`Dit is uit sand gemaak.`, `It was made of sand.`], [`Dit het gesmelt en weer vas geword.`, `It melted and set again.`]], [`Stadige afkoeling gee kristalle tyd om te groei.`, `Slow cooling gives the crystals time to grow.`]),
      k(2, [`Hoe word afsettingsgesteente gevorm?`, `How is sedimentary rock formed?`], [`Lae sediment word saamgepers en gesement.`, `Layers of sediment are pressed and cemented together.`], [[`Magma stol onder die grond.`, `Magma sets underground.`], [`Rots smelt en vloei uit 'n vulkaan.`, `Rock melts and flows from a volcano.`], [`Hitte verander graniet.`, `Heat changes granite.`]], [`Dit gebeur stadig, miljoene jare.`, `This happens slowly, over millions of years.`]),
      k(2, [`Wat verander rots in metamorfe gesteente?`, `What changes rock into metamorphic rock?`], [`Hitte en druk sonder smelting`, `Heat and pressure without melting`], [[`Water wat dit uitwas`, `Water washing it out`], [`Wind wat dit afslyt`, `Wind wearing it away`], [`Die son se lig`, `Sunlight`]], [`As die rots smelt, word dit magma.`, `If the rock melts, it becomes magma.`]),
      k(2, [`Basalt het baie klein kristalle. Hoekom?`, `Basalt has very tiny crystals. Why?`], [`Dit het vinnig afgekoel.`, `It cooled quickly.`], [[`Dit het baie stadig afgekoel.`, `It cooled very slowly.`], [`Dit is uit sandkorrels gemaak.`, `It is made of grains of sand.`], [`Dit het onder druk verander.`, `It changed under pressure.`]], [`Vinnige afkoeling gee nie tyd vir groot kristalle nie.`, `Fast cooling does not give time for large crystals.`]),
      k(2, [`Hoe heet die proses waar wind, water en ys rots in stukke breek?`, `What is the process called where wind, water and ice break rock into pieces?`], [`Verwering`, `Weathering`], [[`Afsetting`, `Deposition`], [`Smelting`, `Melting`], [`Kristallisasie`, `Crystallisation`]], [`Verwering breek rots af; erosie dra die stukke weg.`, `Weathering breaks rock down; erosion carries the pieces away.`]),
      k(3, [`Hoekom vind ons fossiele nie in stollingsgesteente nie?`, `Why do we not find fossils in igneous rock?`], [`Die gesmelte rots is te warm en vernietig organismes.`, `The molten rock is too hot and destroys organisms.`], [[`Stollingsgesteente is te sag.`, `Igneous rock is too soft.`], [`Daar het nooit lewe bestaan nie.`, `Life never existed.`], [`Fossiele vorm slegs in marmer.`, `Fossils form only in marble.`]], [`In sediment word dooie diere saggies begrawe en bewaar.`, `In sediment, dead animals are gently buried and preserved.`]),
      k(3, [`Leiklip is van skalie gemaak. Watter soort gesteente is leiklip?`, `Slate is made from shale. What kind of rock is slate?`], [`Metamorf`, `Metamorphic`], [[`Stollings`, `Igneous`], [`Afsettings`, `Sedimentary`], [`Geen van hierdie nie`, `None of these`]], [`Skalie het deur hitte en druk in leiklip verander.`, `Shale was changed into slate by heat and pressure.`]),
      k(3, [`'n Rotswand het lae. Watter laag is gewoonlik die oudste?`, `A rock wall has layers. Which layer is usually the oldest?`], [`Die onderste laag`, `The bottom layer`], [[`Die boonste laag`, `The top layer`], [`Die middelste laag`, `The middle layer`], [`Almal is ewe oud`, `All are equally old`]], [`Nuwe lae word bo-op ou lae neergelê.`, `New layers are laid on top of old ones.`]),
      k(3, [`Metamorfe gesteente sink diep af en smelt heeltemal. Wat gebeur as die gesmelte rots afkoel?`, `Metamorphic rock sinks deep and melts completely. What happens when the molten rock cools?`], [`Dit word stollingsgesteente.`, `It becomes igneous rock.`], [[`Dit word afsettingsgesteente.`, `It becomes sedimentary rock.`], [`Dit bly metamorf.`, `It stays metamorphic.`], [`Dit verdwyn.`, `It disappears.`]], [`Gesmelte rots wat afkoel is altyd stollingsgesteente.`, `Molten rock that cools is always igneous rock.`]),
      k(3, [`'n Rots het gladde lae met seeskulpe. Watter soort is dit?`, `A rock has smooth layers with seashells. What kind is it?`], [`Afsettingsgesteente`, `Sedimentary rock`], [[`Stollingsgesteente`, `Igneous rock`], [`Metamorf, vol kristalle`, `Metamorphic, full of crystals`], [`Dit kan nie bepaal word nie`, `It cannot be told`]], [`Lae en fossiele wys op sediment.`, `Layers and fossils point to sediment.`]),
      k(3, [`Wat wys die gesteentekringloop?`, `What does the rock cycle show?`], [`Enige soort gesteente kan oor lang tyd in 'n ander verander.`, `Any kind of rock can change into another over a long time.`], [[`Gesteentes verander nooit nie.`, `Rocks never change.`], [`Net graniet word marmer.`, `Only granite becomes marble.`], [`Nuwe gesteentes ontstaan elke dag in 'n paar minute.`, `New rocks form every day in a few minutes.`]], [`Die verandering neem miljoene jare.`, `The changes take millions of years.`]),
      k(4, [`'n Rots het groot, sigbare kristalle en geen lae nie. Wat is dit waarskynlik?`, `A rock has large visible crystals and no layers. What is it most likely?`], [`Stollingsgesteente wat stadig afgekoel het`, `Igneous rock that cooled slowly`], [[`Sandsteen`, `Sandstone`], [`Skalie`, `Shale`], [`Gestolde lawa wat vinnig afgekoel het`, `Lava that cooled quickly`]], [`Groot kristalle beteken stadige afkoeling.`, `Large crystals mean slow cooling.`]),
      k(4, [`Wat is die regte volgorde om afsettingsgesteente te maak?`, `What is the right order for making sedimentary rock?`], [`Verwering, erosie, afsetting, saampersing en sementering`, `Weathering, erosion, deposition, compaction and cementing`], [[`Afsetting, verwering, erosie, smelting`, `Deposition, weathering, erosion, melting`], [`Smelting, afkoeling, kristalle, lae`, `Melting, cooling, crystals, layers`], [`Saampersing, verwering, smelting, erosie`, `Compaction, weathering, melting, erosion`]], [`Rots word eers stukkend gemaak, dan weggedra, neergelê en vasgepers.`, `Rock is first broken up, then carried away, laid down and pressed.`]),
      k(4, [`Kalksteen met seeskulpe word diep begrawe naby warm magma. Wat gebeur waarskynlik?`, `Limestone with seashells is buried deep near hot magma. What probably happens?`], [`Dit verander in marmer en die skulpe verdwyn.`, `It changes into marble and the shells disappear.`], [[`Dit word graniet met meer skulpe.`, `It becomes granite with more shells.`], [`Dit word sand en stort in.`, `It turns to sand and collapses.`], [`Dit verander nie.`, `It does not change.`]], [`Hitte en druk herkristalliseer die rots en vernietig fossiele.`, `Heat and pressure recrystallise the rock and destroy fossils.`]),
      k(4, [`Rots Z het bande en was eens skalie. Watter soort is dit waarskynlik?`, `Rock Z has bands and was once shale. What kind is it most likely?`], [`Metamorf, soos leiklip of gneis`, `Metamorphic, such as slate or gneiss`], [[`Stollings, soos basalt`, `Igneous, such as basalt`], [`Afsettings, soos kalksteen`, `Sedimentary, such as limestone`], [`Magma`, `Magma`]], [`Bande en 'n verandering uit skalie dui op hitte en druk.`, `Bands and a change from shale point to heat and pressure.`]),
      k(4, [`Hawaii-lawa koel in 'n paar dae af. Hoe lyk die kristalle?`, `Hawaiian lava cools in a few days. What are the crystals like?`], [`Baie klein`, `Very tiny`], [[`Reuse-groot`, `Giant`], [`Dieselfde as in graniet`, `The same as in granite`], [`Daar is geen kristalle nie`, `There are no crystals at all`]], [`Net soos in basalt: vinnige afkoeling gee klein kristalle.`, `Just as in basalt: fast cooling gives tiny crystals.`]),
      k(5, [`'n Geoloog vind rondgeslypte kiesels in sementrots. Wat sê dit?`, `A geologist finds rounded pebbles cemented in rock. What does this tell us?`], [`Dit is afsettingsgesteente; die kiesels het in water rondgerol.`, `It is sedimentary rock; the pebbles rolled around in water.`], [[`Dit is stollingsgesteente van lawa.`, `It is igneous rock from lava.`], [`Dit is gevorm in 'n vulkaan.`, `It formed inside a volcano.`], [`Dit het eers gesmelt en toe afgekoel.`, `It first melted and then cooled.`]], [`Rondgeslypte kiesels is die werk van riviere of branders.`, `Rounded pebbles are the work of rivers or breakers.`]),
      k(5, [`Kan metamorfe gesteente in afsettingsgesteente verander? Hoe?`, `Can metamorphic rock turn into sedimentary rock? How?`], [`Ja: dit word verweer en die stukke word later sedimentgesteente.`, `Yes: it is weathered and the pieces later become sedimentary rock.`], [[`Nee, nooit.`, `No, never.`], [`Ja, deur direk af te koel.`, `Yes, by cooling directly.`], [`Ja, maar net as dit eers smelt.`, `Yes, but only if it first melts.`]], [`Enige gesteente kan verweer en sediment word.`, `Any rock can be weathered and become sediment.`]),
      k(5, [`'n Rots op 'n berg bevat klein fossiele skulpe en is in plooie gebuig. Watter storie vertel dit?`, `A rock on a mountain contains tiny fossil shells and is bent into folds. What story does it tell?`], [`Dit het as sediment op 'n seebodem gevorm en is later deur botsende plate opgestoot en gebuig.`, `It formed as sediment on a sea floor and was later pushed up and folded by colliding plates.`], [[`Seediere het teen die berg uitgeklim.`, `Sea creatures climbed up the mountain.`], [`Dit het as lawa afgekoel op die berg.`, `It cooled as lava on the mountain.`], [`Wind het die skulpe daarheen gewaai.`, `Wind blew the shells up there.`]], [`Skulpe en lae wys seebodem; die plooie wys dat plate dit saamgepers het.`, `Shells and layers show a sea floor; the folds show plates squeezed it.`]),
    ],
  },
  {
    id: 'earth-minerals',
    title: B(`Minerale en Suid-Afrika se rykdom`, `Minerals and South Africa's riches`),
    blurb: B(`Goud, diamante en platinum: skatte onder ons voete.`, `Gold, diamonds and platinum: treasures under our feet.`),
    pic: 'gem-stone',
    ages: ['9-11'],
    pages: [
      pg(
        [`Wat is 'n mineraal?`, `What is a mineral?`],
        [
          `'n Mineraal is 'n vaste stof wat natuurlik voorkom, nie van lewende dinge kom nie en 'n vaste chemiese samestelling en kristalstruktuur het. Gesteentes is van minerale gemaak. Graniet bestaan byvoorbeeld uit kwarts, veldspaat en mika. 'n Erts is gesteente met genoeg van 'n nuttige mineraal of metaal om dit uit te myn.`,
          `A mineral is a solid that occurs naturally, does not come from living things and has a fixed chemical makeup and crystal structure. Rocks are made of minerals. Granite, for example, is made of quartz, feldspar and mica. An ore is rock containing enough of a useful mineral or metal to be worth mining.`,
        ],
        `gem-stone`,
      ),
      pg(
        [`Hardheid: die Mohs-skaal`, `Hardness: the Mohs scale`],
        [
          `Hardheid beteken hoe moeilik dit is om 'n mineraal te krap. Die Mohs-skaal gaan van 1 (talk, die sagste) tot 10 (diamant, die hardste). Die res is gips 2, kalsiet 3, fluoriet 4, apatiet 5, veldspaat 6, kwarts 7, topaas 8, korund 9. Hoe toets jy dit? 'n Hardere mineraal krap 'n sagter een. 'n Vingernael is ongeveer 2,5, 'n kopermuntstuk ongeveer 3 en 'n staalspyker ongeveer 5,5. Hardheid is nie dieselfde as taaiheid nie: 'n diamant kan met 'n hamer breek.`,
          `Hardness means how hard it is to scratch a mineral. The Mohs scale runs from 1 (talc, the softest) to 10 (diamond, the hardest). The rest are gypsum 2, calcite 3, fluorite 4, apatite 5, feldspar 6, quartz 7, topaz 8, corundum 9. How do you test it? A harder mineral scratches a softer one. A fingernail is about 2.5, a copper coin about 3 and a steel nail about 5.5. Hardness is not the same as toughness: a diamond can break with a hammer.`,
        ],
        undefined,
        undefined,
        dg(
          `<rect x="20" y="238" width="30" height="32" fill="#f7d6e0" stroke="#333" stroke-width="2"/>
<rect x="56" y="226" width="30" height="44" fill="#fbe3c0" stroke="#333" stroke-width="2"/>
<rect x="92" y="214" width="30" height="56" fill="#fdf1b6" stroke="#333" stroke-width="2"/>
<rect x="128" y="202" width="30" height="68" fill="#d4f0c2" stroke="#333" stroke-width="2"/>
<rect x="164" y="190" width="30" height="80" fill="#c2ece4" stroke="#333" stroke-width="2"/>
<rect x="200" y="170" width="30" height="100" fill="#c6dcf7" stroke="#333" stroke-width="2"/>
<rect x="236" y="150" width="30" height="120" fill="#d5cdf5" stroke="#333" stroke-width="2"/>
<rect x="272" y="120" width="30" height="150" fill="#e8c9f0" stroke="#333" stroke-width="2"/>
<rect x="308" y="85" width="30" height="185" fill="#f5c0d8" stroke="#333" stroke-width="2"/>
<rect x="344" y="40" width="30" height="230" fill="#e6f4ff" stroke="#333" stroke-width="2"/>
<polygon points="359,48 369,62 359,78 349,62" fill="#bfe3ff" stroke="#333" stroke-width="2"/>`,
          [
            [`talc`, 35, 254, [`Talk (1)`, `Talc (1)`], [`Die sagste mineraal: jy kan dit met jou vingernael krap. Dit is in babapoeier.`, `The softest mineral: you can scratch it with a fingernail. It is in baby powder.`]],
            [`gypsum`, 71, 248, [`Gips (2)`, `Gypsum (2)`], [`Word met 'n vingernael gekrap. Gebruik vir muurbord.`, `Scratched by a fingernail. Used for plasterboard.`]],
            [`calcite`, 107, 242, [`Kalsiet (3)`, `Calcite (3)`], [`Die mineraal in kalksteen en marmer. 'n Muntstuk krap dit.`, `The mineral in limestone and marble. A coin scratches it.`]],
            [`quartz`, 251, 210, [`Kwarts (7)`, `Quartz (7)`], [`Baie algemeen, in sand en graniet. Dit krap staal en glas.`, `Very common, in sand and granite. It scratches steel and glass.`]],
            [`topaz`, 287, 195, [`Topaas (8)`, `Topaz (8)`], [`Harder as kwarts; 'n edelsteen.`, `Harder than quartz; a gemstone.`]],
            [`diamond`, 359, 150, [`Diamant (10)`, `Diamond (10)`], [`Die hardste natuurlike stof. Net 'n ander diamant kan dit krap.`, `The hardest natural substance. Only another diamond can scratch it.`]],
          ],
        ),
      ),
      pg(
        [`Goud op die Witwatersrand`, `Gold on the Witwatersrand`],
        [
          `In 1886 is goud op die Witwatersrand ontdek en Johannesburg het binne jare ontstaan. Die goud is in 'n antieke rotslaag (die "rif") wat ongeveer 2,9 miljard jaar gelede in riviere neergelê is. Party skat dat omtrent 40 % van alle goud wat ooit gemyn is, hier gevind is. Goud roes nie, is sag (2,5–3 op Mohs) en gelei elektrisiteit goed, daarom is dit in juwele en elektronika.`,
          `In 1886 gold was discovered on the Witwatersrand, and Johannesburg sprang up within years. The gold lies in an ancient layer of rock (the "reef") laid down by rivers about 2.9 billion years ago. Some estimate that about 40 % of all the gold ever mined came from here. Gold does not rust, is soft (2.5–3 on Mohs) and conducts electricity well, so it is used in jewellery and electronics.`,
        ],
        `hammer-and-pick`,
        [`Die Mponeng-goudmyn naby Carletonville gaan ongeveer 4 km diep, een van die diepste myne ter wêreld. Die rots is so warm dat die myn 'n yskoelsisteem nodig het.`, `The Mponeng gold mine near Carletonville goes about 4 km down, one of the deepest mines in the world. The rock is so hot that the mine needs a huge cooling system.`],
      ),
      pg(
        [`Diamante by Kimberley`, `Diamonds at Kimberley`],
        [
          `Diamante is suiwer koolstof wat 150–200 km diep in die mantel onder reuse hitte en druk gevorm het. Vinnige vulkaanuitbarstings het hulle in "kimberliet-pyplyne" na bo gebring; as dit stadig opgestyg het, sou die diamante in grafiet (potloodlood) verander het. In 1871 is diamante by Kimberley gevind en duisende mense het met hande die "Groot Gat" gegrawe. In 1905 is die Cullinan-diamant (3 106 karaat, die grootste edelsteendiamant ooit) naby Pretoria gevind.`,
          `Diamonds are pure carbon that formed 150–200 km deep in the mantle under great heat and pressure. Fast volcanic eruptions brought them up in "kimberlite pipes"; had they risen slowly, the diamonds would have turned to graphite (pencil lead). In 1871 diamonds were found at Kimberley and thousands of people dug the "Big Hole" by hand. In 1905 the Cullinan diamond (3 106 carats, the largest gem-quality diamond ever found) was discovered near Pretoria.`,
        ],
        `gem-stone`,
      ),
      pg(
        [`Platinum, steenkool en meer`, `Platinum, coal and more`],
        [
          `Die Bushveld-kompleks (Noordwes en Limpopo) het die grootste platinumvoorraad ter wêreld; Suid-Afrika lewer ongeveer 70 % van die wêreld se platinum, wat in motors se uitlaatreiniger gebruik word. Steenkool in Mpumalanga het ontstaan uit plante van ou moerasse wat meer as 250 miljoen jaar gelede begrawe is. Dit is 'n fossielbrandstof en nie hernieubaar nie. Ons het ook mangaan, chroom en yster.`,
          `The Bushveld Complex (North West and Limpopo) holds the largest platinum reserves in the world; South Africa produces about 70 % of the world's platinum, which is used in the exhaust cleaners of cars. Coal in Mpumalanga came from the plants of ancient swamps that were buried more than 250 million years ago. It is a fossil fuel and is not renewable. We also have manganese, chrome and iron.`,
        ],
        `fire`,
      ),
      pg(
        [`Mynbou: voordele en koste`, `Mining: benefits and costs`],
        [
          `Mynbou gee werk, uitvoer en elektrisiteit, maar dit het ook koste: grond en water kan besoedel word, en myne wat toemaak laat swaar metale en suur water agter. Metale kan weer en weer hergebruik word. Wanneer ons ou foons, motoruitlaat en juwele herwin, spaar ons energie en hoef ons minder nuwe erts te myn.`,
          `Mining gives jobs, exports and electricity, but it also has costs: land and water can be polluted, and closed mines can leave behind heavy metals and acid water. Metals can be used again and again. When we recycle old phones, car exhausts and jewellery, we save energy and need to mine less new ore.`,
        ],
        `herb`,
      ),
    ],
    asks: [
      k(1, [`Waar is goud in 1886 ontdek?`, `Where was gold discovered in 1886?`], [`Op die Witwatersrand`, `On the Witwatersrand`], [[`By Kimberley`, `At Kimberley`], [`In die Karoo`, `In the Karoo`], [`By Durban`, `At Durban`]], [`Johannesburg het uit die goudstormloop ontstaan.`, `Johannesburg grew out of the gold rush.`]),
      k(1, [`Watter mineraal is die hardste?`, `Which mineral is the hardest?`], [`Diamant`, `Diamond`], [[`Goud`, `Gold`], [`Kwarts`, `Quartz`], [`Talk`, `Talc`]], [`Diamant is 10 op die Mohs-skaal.`, `Diamond is 10 on the Mohs scale.`]),
      k(1, [`By watter stad is die Groot Gat?`, `Which city has the Big Hole?`], [`Kimberley`, `Kimberley`], [[`Johannesburg`, `Johannesburg`], [`Rustenburg`, `Rustenburg`], [`Pretoria`, `Pretoria`]], [`Die Groot Gat is met die hand gegrawe vir diamante.`, `The Big Hole was dug by hand for diamonds.`]),
      k(1, [`Waaruit het steenkool ontstaan?`, `What did coal form from?`], [`Plante van ou moerasse`, `Plants of ancient swamps`], [[`Vulkaanas`, `Volcanic ash`], [`Diere se tande`, `Animal teeth`], [`Gesmelte yster`, `Molten iron`]], [`Plante is begrawe en oor miljoene jare deur druk en hitte tot steenkool verander.`, `Plants were buried and over millions of years turned into coal by pressure and heat.`]),
      k(2, [`Watter mineraal kan kwarts (7) krap?`, `Which mineral can scratch quartz (7)?`], [`Topaas (8)`, `Topaz (8)`], [[`Kalsiet (3)`, `Calcite (3)`], [`Fluoriet (4)`, `Fluorite (4)`], [`Veldspaat (6)`, `Feldspar (6)`]], [`Net hardere minerale krap kwarts.`, `Only harder minerals scratch quartz.`]),
      k(2, [`'n Vingernael (2,5) kan watter mineraal krap?`, `A fingernail (2.5) can scratch which mineral?`], [`Gips (2)`, `Gypsum (2)`], [[`Kalsiet (3)`, `Calcite (3)`], [`Kwarts (7)`, `Quartz (7)`], [`Apatiet (5)`, `Apatite (5)`]], [`'n Vingernael krap net dinge sagter as 2,5.`, `A fingernail scratches only things softer than 2.5.`]),
      k(2, [`Watter een is 'n mineraal?`, `Which one is a mineral?`], [`Kwarts`, `Quartz`], [[`Hout`, `Wood`], [`Plastiek`, `Plastic`], [`Staal`, `Steel`]], [`'n Mineraal kom natuurlik voor en is nie van lewende dinge nie.`, `A mineral occurs naturally and is not made from living things.`]),
      k(2, [`Wat is 'n erts?`, `What is an ore?`], [`Gesteente met genoeg metaal om dit uit te myn`, `Rock with enough metal to be worth mining`], [[`Enige klip in die grond`, `Any stone in the ground`], [`Gesmelte metaal`, `Molten metal`], [`Metaal wat reeds gesuiwer is`, `Metal that has already been refined`]], [`Die erts moet die moeite werd wees om te myn.`, `The ore must be worth the effort of mining.`]),
      k(2, [`Waar is die meeste van die wêreld se platinum?`, `Where is most of the world's platinum found?`], [`In die Bushveld-kompleks`, `In the Bushveld Complex`], [[`In die Kaapse Vleie`, `In the Cape Flats`], [`In die Drakensberg`, `In the Drakensberg`], [`In die Kalahari-sand`, `In the Kalahari sand`]], [`Suid-Afrika lewer ongeveer 70 % van die wêreld se platinum.`, `South Africa produces about 70 % of the world's platinum.`]),
      k(2, [`In watter soort rotspyp bring vulkane diamante na bo?`, `In what kind of rock pipe do volcanoes bring diamonds up?`], [`Kimberliet`, `Kimberlite`], [[`Basalt`, `Basalt`], [`Marmer`, `Marble`], [`Sandsteen`, `Sandstone`]], [`Kimberliet is vernoem na Kimberley waar dit gevind is.`, `Kimberlite is named after Kimberley where it was found.`]),
      k(3, [`Hoekom word goud al duisende jare vir juwele gebruik?`, `Why has gold been used for jewellery for thousands of years?`], [`Dit roes nie en bly blink.`, `It does not rust and stays shiny.`], [[`Dit is die hardste metaal.`, `It is the hardest metal.`], [`Dit is baie goedkoop.`, `It is very cheap.`], [`Dit is magneties.`, `It is magnetic.`]], [`Goud reageer nie maklik met lug of water nie.`, `Gold does not react easily with air or water.`]),
      k(3, [`Hoe het diamante gevorm?`, `How did diamonds form?`], [`Koolstof onder reuse hitte en druk diep in die mantel`, `Carbon under great heat and pressure deep in the mantle`], [[`Gesmelte goud wat afgekoel het`, `Molten gold that cooled`], [`Sand wat in die kors saamgepers is`, `Sand squeezed together in the crust`], [`Steenkool wat in vuur verander het`, `Coal that was changed by fire`]], [`Slegs 150–200 km diep is die druk groot genoeg.`, `Only 150–200 km down is the pressure great enough.`]),
      k(3, [`Hoe het diamante van 150 km diep by die oppervlak gekom?`, `How did diamonds get from 150 km deep to the surface?`], [`Vinnige vulkaanuitbarstings in kimberliet-pyplyne het hulle opgebring.`, `Fast volcanic eruptions in kimberlite pipes brought them up.`], [[`Mense het dit uit die kern gegrawe.`, `People dug them from the core.`], [`Hulle het stadig opgedryf soos kurke.`, `They slowly floated up like corks.`], [`Riviere het hulle uit die mantel gespoel.`, `Rivers washed them out of the mantle.`]], [`Stadig opstyg sou die diamant in grafiet verander het.`, `A slow rise would have turned the diamond to graphite.`]),
      k(3, [`Waarom het diep goudmyne reuse-verkoelingstelsels nodig?`, `Why do deep gold mines need huge cooling systems?`], [`Die rots word warmer hoe dieper jy gaan.`, `The rock gets hotter the deeper you go.`], [[`Goud gee baie hitte af.`, `Gold gives off a lot of heat.`], [`Die son verhit die tonnels.`, `The Sun heats the tunnels.`], [`Die lug in tonnels is giftig warm.`, `The air in tunnels is poisonously hot.`]], [`Binne die Aarde is dit warm, en die temperatuur styg met diepte.`, `Inside the Earth it is hot, and the temperature rises with depth.`]),
      k(3, [`Hoekom word steenkool 'n fossielbrandstof genoem?`, `Why is coal called a fossil fuel?`], [`Dit is van plante wat lank gelede geleef het.`, `It is made from plants that lived long ago.`], [[`Dit bevat baie dinosourusbene.`, `It contains lots of dinosaur bones.`], [`Dit word diep in rotse gevind.`, `It is found deep in rocks.`], [`Dit is so hard soos 'n fossiel.`, `It is as hard as a fossil.`]], [`Dit is oorblyfsels van ou lewe, so 'n soort fossiel.`, `It is the remains of ancient life, a kind of fossil.`]),
      k(3, [`Waarvoor word platinum in motors gebruik?`, `What is platinum used for in cars?`], [`Om die uitlaatgasse skoon te maak`, `To clean the exhaust gases`], [[`Om die enjin harder te maak`, `To make the engine harder`], [`Om die olie te verhit`, `To heat the oil`], [`Vir die ligte`, `For the lights`]], [`Die katalitiese omsetter gebruik platinum om skadelike gasse te verander.`, `The catalytic converter uses platinum to change harmful gases.`]),
      k(4, [`'n Mineraal krap fluoriet (4) maar word deur apatiet (5) gekrap. Tussen watter twee minerale lê sy hardheid?`, `A mineral scratches fluorite (4) but is scratched by apatite (5). Between which two minerals does its hardness lie?`], [`Fluoriet en apatiet`, `Fluorite and apatite`], [[`Gips en kalsiet`, `Gypsum and calcite`], [`Apatiet en veldspaat`, `Apatite and feldspar`], [`Kwarts en topaas`, `Quartz and topaz`]], [`Dit is harder as 4 en sagter as 5.`, `It is harder than 4 and softer than 5.`]),
      k(4, [`'n Diamant is die hardste mineraal, maar breek met 'n hamer. Hoekom?`, `A diamond is the hardest mineral, yet it breaks with a hammer. Why?`], [`Hardheid is hoe moeilik dit is om te krap, nie hoe moeilik om te breek nie.`, `Hardness is how hard it is to scratch, not how hard it is to break.`], [[`Die skaal is verkeerd.`, `The scale is wrong.`], [`Diamant is eintlik sag.`, `Diamond is really soft.`], [`'n Hamer is harder as 'n diamant.`, `A hammer is harder than a diamond.`]], [`Kristalle kan langs vlakke breek al is hulle moeilik om te krap.`, `Crystals can split along planes even though they are hard to scratch.`]),
      k(4, [`Diamante vorm 150 km diep; Mponeng is 4 km diep. Hoeveel keer dieper is die diamante ongeveer?`, `Diamonds form 150 km deep; Mponeng is 4 km deep. About how many times deeper are the diamonds?`], [`Omtrent 40 keer`, `About 40 times`], [[`Omtrent 4 keer`, `About 4 times`], [`Omtrent 400 keer`, `About 400 times`], [`Omtrent 2 keer`, `About 2 times`]], [`150 ÷ 4 is ongeveer 37, dus ongeveer 40.`, `150 ÷ 4 is about 37, so about 40.`]),
      k(4, [`Suid-Afrika lewer 70 % van die wêreld se platinum. As die wêreld 200 ton lewer, hoeveel is dit omtrent van Suid-Afrika?`, `South Africa produces 70 % of the world's platinum. If the world produces 200 tonnes, about how much is that from South Africa?`], [`140 ton`, `140 tonnes`], [[`70 ton`, `70 tonnes`], [`100 ton`, `100 tonnes`], [`170 ton`, `170 tonnes`]], [`70 % van 200 = 0,7 × 200 = 140.`, `70 % of 200 = 0.7 × 200 = 140.`]),
      k(4, [`Hoekom is steenkool nie hernieubaar nie?`, `Why is coal not renewable?`], [`Dit het miljoene jare gevorm, maar word veel vinniger verbrand.`, `It took millions of years to form but is burned much faster.`], [[`Dit kan nie verbrand word nie.`, `It cannot be burned.`], [`Dit groei elke jaar terug.`, `It grows back every year.`], [`Dit is nie uit plante gemaak nie.`, `It is not made from plants.`]], [`Ons gebruik dit op voor nuwe steenkool kan vorm.`, `We use it up before new coal can form.`]),
      k(5, [`Hoekom help dit om goud en platinum van ou toestelle te herwin?`, `Why does it help to recycle gold and platinum from old devices?`], [`Metale slyt nie uit nie, so ons myn minder nuwe erts en spaar energie.`, `Metals do not wear out, so we mine less new ore and save energy.`], [[`Herwonne metaal is harder.`, `Recycled metal is harder.`], [`Daar is geen goud meer in die grond nie.`, `There is no more gold in the ground.`], [`Dit maak die myne diep genoeg.`, `It makes the mines deep enough.`]], [`Dieselfde metaal kan weer en weer gebruik word.`, `The same metal can be used again and again.`]),
      k(5, [`'n Marmeroppervlak (kalsiet, 3) kry mettertyd krappe van stof. Wat is die waarskynlikste rede?`, `A marble worktop (calcite, 3) gets scratched over time by dust. What is the most likely reason?`], [`Stof bevat kwartskorrels (7), wat harder as marmer is.`, `Dust contains quartz grains (7), which are harder than marble.`], [[`Stof is sagter as marmer maar baie.`, `Dust is softer than marble but there is a lot of it.`], [`Marmer word sag in die son.`, `Marble goes soft in the sun.`], [`Marmer krap homself.`, `Marble scratches itself.`]], [`Net hardere minerale kan 'n sagter een krap.`, `Only harder minerals can scratch a softer one.`]),
      k(5, [`Diamante is vandag nog diamante. Hoekom wys dit dat hulle vinnig na bo gebring is?`, `Diamonds are still diamonds today. Why does this suggest they were brought up fast?`], [`By 'n stadige opstyging sou die laer druk hulle in grafiet verander het.`, `In a slow rise the lower pressure would have turned them into graphite.`], [[`Grafiet kan nie in die mantel bestaan nie.`, `Graphite cannot exist in the mantle.`], [`Diamante is nie van koolstof nie.`, `Diamonds are not made of carbon.`], [`Grafiet is harder as diamant.`, `Graphite is harder than diamond.`]], [`Diamant is net stabiel onder hoë druk; vinnige opstyging het dit bewaar.`, `Diamond is stable only under high pressure; a fast rise preserved it.`]),
    ],
  },
];
