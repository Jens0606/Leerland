// Deep course "earth": additional units 14–21 (planet Earth and beyond: CAPS Gr 4–6 and enrichment). Writer 39.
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

const PLANET_EARTH: Unit = {
  id: 'earth-planet',
  title: B(`Planeet Aarde`, `Planet Earth`),
  blurb: B(`'n Blou bal vol water, land en lug: ons huis in die ruimte.`, `A blue ball of water, land and air: our home in space.`),
  pic: 'globe-showing-europe-africa',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      [`'n Bal van rots in die ruimte`, `A ball of rock in space`],
      [
        `Die Aarde is 'n planeet: 'n groot bal wat om die son beweeg. Dit is bolvormig (dit het die vorm van 'n sfeer) en bestaan hoofsaaklik uit rots. Van die ruimte af lyk dit blou en wit. Die oppervlak het drie dele: land (rots en grond), water en die lug rondom ons.`,
        `The Earth is a planet: a large ball that moves around the Sun. It is spherical (shaped like a sphere) and is made mainly of rock. From space it looks blue and white. Its surface has three parts: land (rock and soil), water, and the air around us.`,
      ],
      undefined,
      [
        `Hoe weet ons die Aarde is nie plat nie? Skepe verdwyn romp-eerste oor die horison, en die Aarde se skaduwee op die maan is altyd rond.`,
        `How do we know the Earth is not flat? Ships disappear hull first over the horizon, and the Earth's shadow on the Moon is always round.`,
      ],
      dg(
        `<defs><clipPath id="gl"><circle cx="200" cy="150" r="118"/></clipPath></defs>
<circle cx="200" cy="150" r="118" fill="#8ecae6"/>
<g clip-path="url(#gl)">
<path d="M190 70 C215 60 250 70 262 90 C275 108 262 125 270 142 C278 160 262 190 245 210 C232 228 218 240 205 228 C195 212 205 192 192 172 C180 150 150 142 148 118 C146 92 165 78 190 70 Z" fill="#a7d89b" stroke="#333" stroke-width="2"/>
<path d="M290 60 C318 62 330 88 318 108 C306 124 296 112 288 96 C282 82 280 66 290 60 Z" fill="#a7d89b" stroke="#333" stroke-width="2"/>
<path d="M120 80 C138 70 158 82 150 98 C142 112 122 110 112 100 C106 92 110 84 120 80 Z" fill="#a7d89b" stroke="#333" stroke-width="2"/>
<path d="M100 185 C130 178 150 196 142 222 C134 244 112 252 100 240 C90 226 88 196 100 185 Z" fill="#a7d89b" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="38" rx="70" ry="22" fill="#f4f7fa" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="266" rx="75" ry="22" fill="#f4f7fa" stroke="#333" stroke-width="2"/>
</g>
<circle cx="200" cy="150" r="118" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="128" fill="none" stroke="#bfe3f5" stroke-width="7"/>`,
        [
          [`ocean`, 100, 140, [`Oseaan`, `Ocean`], [`Meer as 70 % van die Aarde se oppervlak is sout oseaanwater.`, `More than 70 % of the Earth's surface is salty ocean water.`]],
          [`continent`, 205, 130, [`Kontinent`, `Continent`], [`Groot landmassa. Afrika is ons kontinent.`, `A huge mass of land. Africa is our continent.`]],
          [`island`, 305, 90, [`Eiland`, `Island`], [`Land wat aan alle kante deur water omring is.`, `Land with water all around it.`]],
          [`arctic`, 200, 38, [`Noordpool`, `North Pole`], [`Seeys dryf op die Noordelike Ysoseaan.`, `Sea ice floats on the Arctic Ocean.`]],
          [`antarctica`, 200, 268, [`Suidpool`, `South Pole`], [`Antarktika is 'n kontinent onder dik ys.`, `Antarctica is a continent under thick ice.`]],
          [`air`, 310, 215, [`Lug`, `Air`], [`'n Baie dun laag gasse omring die planeet: die atmosfeer.`, `A very thin layer of gases surrounds the planet: the atmosphere.`]],
        ],
      ),
    ),
    pg(
      [`Meer water as land`, `More water than land`],
      [
        `Ongeveer 70 % (sewe tiendes) van die Aarde se oppervlak is water, en net ongeveer 30 % is land. Byna al die water is sout water in die oseane en seë: die Stille, Atlantiese, Indiese, Suidelike en Noordelike Ysoseaan. Die Stille Oseaan is die grootste: groter as al die land saam!`,
        `About 70 % (seven tenths) of the Earth's surface is water, and only about 30 % is land. Almost all the water is salt water in the oceans and seas: the Pacific, Atlantic, Indian, Southern and Arctic oceans. The Pacific is the biggest: bigger than all the land put together!`,
      ],
      `water-wave`,
      [
        `Net ongeveer 3 % van die Aarde se water is varswater, en meer as twee derdes daarvan is as ys gevries.`,
        `Only about 3 % of the Earth's water is fresh water, and more than two thirds of that is frozen as ice.`,
      ],
    ),
    pg(
      [`Kontinente en eilande`, `Continents and islands`],
      [
        `Die groot landmassas heet kontinente. Ons tel sewe: Afrika, Antarktika, Asië, Australië, Europa, Noord-Amerika en Suid-Amerika. 'n Eiland is land wat aan alle kante deur water omring is, soos Madagaskar of Robbeneiland by Kaapstad. Eilande is kleiner as kontinente.`,
        `The huge masses of land are called continents. We count seven: Africa, Antarctica, Asia, Australia, Europe, North America and South America. An island is land with water all around it, like Madagascar or Robben Island near Cape Town. Islands are smaller than continents.`,
      ],
      `world-map`,
    ),
    pg(
      [`Die pole en ys`, `The poles and ice`],
      [
        `Die Noordpool en Suidpool is ysig koud. Die Noordpool lê op die Noordelike Ysoseaan, waar seeys dryf. Die Suidpool lê op Antarktika, 'n kontinent met 'n dik ysdeken bo-op die land. Soms stuur Suid-Afrika wetenskaplikes na Antarktika.`,
        `The North Pole and South Pole are icy cold. The North Pole lies on the Arctic Ocean, where sea ice floats. The South Pole lies on Antarctica, a continent with a thick sheet of ice on top of the land. South Africa sometimes sends scientists to Antarctica.`,
      ],
      `ice`,
      [
        `As 'n ysblokkie in 'n glas smelt, loop dit nie oor nie, want dryfys is reeds in die water. Maar ys op land wat smelt, vloei in die see en laat die seevlak styg.`,
        `When an ice cube in a glass melts, the glass does not overflow, because floating ice is already in the water. But ice on land that melts flows into the sea and raises the sea level.`,
      ],
    ),
    pg(
      [`'n Planeet vir lewe`, `A planet for life`],
      [
        `Die Aarde is ongeveer 12 700 km breed en 40 000 km rondom die middel. Rondom die Aarde is 'n baie dun laag lug, die atmosfeer. Ons het water, lug en die regte temperatuur. Daarom het die Aarde baie habitatte: woestyne, woude, riviere en oseane, vol lewe.`,
        `The Earth is about 12 700 km across and 40 000 km around the middle. Around the Earth is a very thin layer of air, the atmosphere. We have water, air and the right temperature. That is why the Earth has so many habitats: deserts, forests, rivers and oceans, all full of life.`,
      ],
      `globe-showing-europe-africa`,
    ),
  ],
  asks: [
    k(1, [`Watter vorm het die Aarde?`, `What shape does the Earth have?`], [`'n Bal (sfeer)`, `A ball (sphere)`], [[`'n Plat skyf`, `A flat disc`], [`'n Kubus`, `A cube`], [`'n Piramide`, `A pyramid`]], [`Die Aarde is bolvormig.`, `The Earth is spherical.`]),
    k(1, [`Wat bedek die grootste deel van die Aarde se oppervlak?`, `What covers the biggest part of the Earth's surface?`], [`Water`, `Water`], [[`Land`, `Land`], [`Ys`, `Ice`], [`Sand`, `Sand`]], [`Ongeveer 70 % is water.`, `About 70 % is water.`]),
    k(1, [`Watter een is nie land nie?`, `Which one is not land?`], [`Die Atlantiese Oseaan`, `The Atlantic Ocean`], [[`Madagaskar`, `Madagascar`], [`Tafelberg`, `Table Mountain`], [`Die Karoo`, `The Karoo`]], [`'n Oseaan is water; die ander drie is land.`, `An ocean is water; the other three are land.`]),
    k(1, [`Hoeveel kontinente tel ons in hierdie les?`, `How many continents do we count in this lesson?`], [`Sewe`, `Seven`], [[`Vyf`, `Five`], [`Nege`, `Nine`], [`Drie`, `Three`]], [`Afrika, Antarktika, Asië, Australië, Europa, Noord- en Suid-Amerika.`, `Africa, Antarctica, Asia, Australia, Europe, North and South America.`]),
    k(2, [`Op watter kontinent woon ons?`, `On which continent do we live?`], [`Afrika`, `Africa`], [[`Asië`, `Asia`], [`Europa`, `Europe`], [`Suid-Amerika`, `South America`]], [`Suid-Afrika lê aan die suidpunt van Afrika.`, `South Africa lies at the southern tip of Africa.`]),
    k(2, [`Wat is 'n eiland?`, `What is an island?`], [`Land wat aan alle kante deur water omring is`, `Land with water all around it`], [[`Land met net een strand`, `Land with only one beach`], [`'n Klein kontinent wat dryf`, `A small continent that floats`], [`Enige berg langs die see`, `Any mountain beside the sea`]], [`Robbeneiland het see aan alle kante.`, `Robben Island has sea on every side.`]),
    k(2, [`Watter soort water is die meeste van die Aarde se water?`, `What kind of water is most of the Earth's water?`], [`Sout oseaanwater`, `Salty ocean water`], [[`Varswater in riviere`, `Fresh water in rivers`], [`Gevriesde varswater`, `Frozen fresh water`], [`Water in die lug`, `Water in the air`]], [`Net ongeveer 3 % van die water is varswater.`, `Only about 3 % of the water is fresh.`]),
    k(2, [`Watter een is die grootste oseaan?`, `Which is the largest ocean?`], [`Die Stille Oseaan`, `The Pacific Ocean`], [[`Die Atlantiese Oseaan`, `The Atlantic Ocean`], [`Die Indiese Oseaan`, `The Indian Ocean`], [`Die Noordelike Ysoseaan`, `The Arctic Ocean`]], [`Die Stille Oseaan is groter as al die land saam.`, `The Pacific is bigger than all the land together.`]),
    k(2, [`Hoekom noem ons die Aarde 'n planeet?`, `Why do we call the Earth a planet?`], [`Dit beweeg om die son en maak nie self lig nie.`, `It moves around the Sun and makes no light of its own.`], [[`Dit is die grootste ding in die ruimte.`, `It is the biggest thing in space.`], [`Dit bestaan net uit water.`, `It is made only of water.`], [`Dit is 'n koue ster.`, `It is a cooling star.`]], [`Planete wentel om 'n ster; die Aarde wentel om die son.`, `Planets orbit a star; the Earth orbits the Sun.`]),
    k(2, [`Wat is die dun laag lug rondom die Aarde se naam?`, `What is the thin layer of air around the Earth called?`], [`Die atmosfeer`, `The atmosphere`], [[`Die kors`, `The crust`], [`Die kontinent`, `The continent`], [`Die ysdeken`, `The ice sheet`]], [`Atmosfeer is die woord vir die laag gasse om die planeet.`, `Atmosphere is the word for the layer of gases around the planet.`]),
    k(3, [`Watter stelling oor die pole is reg?`, `Which statement about the poles is correct?`], [`Antarktika is land onder ys; die Noordpool se ys dryf op die see.`, `Antarctica is land under ice; the North Pole's ice floats on the sea.`], [[`Albei pole is vaste land onder ys.`, `Both poles are solid land under ice.`], [`Albei pole is net dryfys op see.`, `Both poles are just floating ice on the sea.`], [`Die Noordpool is land en die Suidpool is see.`, `The North Pole is land and the South Pole is sea.`]], [`Die Noordpool lê op die Noordelike Ysoseaan; die Suidpool op Antarktika.`, `The North Pole lies on the Arctic Ocean; the South Pole on Antarctica.`]),
    k(3, [`Watter een bevat net kontinente?`, `Which list has only continents?`], [`Afrika, Asië, Europa`, `Africa, Asia, Europe`], [[`Afrika, Madagaskar, Europa`, `Africa, Madagascar, Europe`], [`Asië, Atlantiese Oseaan, Europa`, `Asia, Atlantic Ocean, Europe`], [`Antarktika, Noordelike Ysoseaan, Asië`, `Antarctica, Arctic Ocean, Asia`]], [`Madagaskar is 'n eiland en die ander name is oseane.`, `Madagascar is an island and the other names are oceans.`]),
    k(3, [`Hoekom lyk die Aarde van die ruimte af hoofsaaklik blou en wit?`, `Why does the Earth look mainly blue and white from space?`], [`Oseane bedek die meeste van die oppervlak, en wolke is wit.`, `Oceans cover most of the surface, and clouds are white.`], [[`Woestyne bedek die meeste daarvan.`, `Deserts cover most of it.`], [`Woude bedek die meeste daarvan.`, `Forests cover most of it.`], [`Ys bedek die meeste daarvan.`, `Ice covers most of it.`]], [`Water bedek sewe tiendes van die oppervlak.`, `Water covers seven tenths of the surface.`]),
    k(3, [`Hoekom is die meeste van die Aarde se varswater moeilik om te gebruik?`, `Why is most of the Earth's fresh water hard to use?`], [`Dit is as ys gevries.`, `It is frozen as ice.`], [[`Dit is in die lug.`, `It is in the air.`], [`Dit is sout.`, `It is salty.`], [`Dit is almal in een meer.`, `It is all in one lake.`]], [`Meer as twee derdes van varswater is ys.`, `More than two thirds of fresh water is ice.`]),
    k(3, [`Ons verdeel die Aarde se oppervlak in 10 gelyke dele. Ongeveer hoeveel is land?`, `We split the Earth's surface into 10 equal parts. About how many are land?`], [`3`, `3`], [[`7`, `7`], [`5`, `5`], [`1`, `1`]], [`Land is ongeveer 30 % = 3 uit 10.`, `Land is about 30 % = 3 out of 10.`]),
    k(3, [`Hoekom kan mense nie op die meeste van Antarktika boer nie?`, `Why can people not farm on most of Antarctica?`], [`Dit is uiters koud en onder dik ys.`, `It is extremely cold and under thick ice.`], [[`Dit het geen lug nie.`, `It has no air.`], [`Dit is 'n eiland in die tropiese see.`, `It is an island in the tropical sea.`], [`Dit is te naby aan die son.`, `It is too close to the Sun.`]], [`Antarktika het 'n dik ysdeken en is baie koud.`, `Antarctica has a thick ice sheet and is very cold.`]),
    k(4, [`Jy draai 'n bol en wys met jou oë toe na 'n lukrake plek. Wat is die waarskynlikste?`, `You spin a globe and point at a random spot with your eyes closed. What is most likely?`], [`Jy wys op water, ongeveer 7 uit 10 keer.`, `You point at water, about 7 times out of 10.`], [[`Jy wys op land, ongeveer 7 uit 10 keer.`, `You point at land, about 7 times out of 10.`], [`Jy wys altyd op ys.`, `You always point at ice.`], [`Land en water is ewe waarskynlik.`, `Land and water are equally likely.`]], [`Water is 70 % van die oppervlak.`, `Water is 70 % of the surface.`]),
    k(4, [`Stel die Aarde was 'n bal 12 cm breed (1 cm = 1 000 km). Die dik deel van die lug is ongeveer 10 km. Hoe dik sou dit wees?`, `Imagine the Earth as a ball 12 cm wide (1 cm = 1 000 km). The thick part of the air is about 10 km. How thick would it be?`], [`Ongeveer so dik as 'n vel papier (0,1 mm)`, `About as thick as a sheet of paper (0,1 mm)`], [[`Ongeveer 1 cm`, `About 1 cm`], [`Ongeveer 3 cm`, `About 3 cm`], [`Ongeveer 6 cm`, `About 6 cm`]], [`10 km ÷ 1 000 km per cm = 0,01 cm = 0,1 mm.`, `10 km ÷ 1 000 km per cm = 0,01 cm = 0,1 mm.`]),
    k(4, [`Vier planete: W het net ys; X het oseane, giftige gas en is baie warm; Y het oseane, dun suurstofryke lug en 'n matige temperatuur; Z het rots en geen lug. Op watter een kan lewe soos ons s'n bestaan?`, `Four planets: W has only ice; X has oceans, poisonous gas and is very hot; Y has oceans, thin oxygen-rich air and a mild temperature; Z has rock and no air. On which could life like ours exist?`], [`Y`, `Y`], [[`W`, `W`], [`X`, `X`], [`Z`, `Z`]], [`Ons het water, asembare lug en 'n matige temperatuur nodig.`, `We need water, breathable air and a mild temperature.`]),
    k(4, [`'n Skip vaar van Kaapstad (Atlantiese kus) om die suidpunt van Afrika tot by Durban. Van watter oseaan na watter een vaar dit?`, `A ship sails from Cape Town (Atlantic coast) round the southern tip of Africa to Durban. From which ocean to which does it sail?`], [`Van die Atlantiese na die Indiese Oseaan`, `From the Atlantic to the Indian Ocean`], [[`Van die Indiese na die Atlantiese Oseaan`, `From the Indian to the Atlantic Ocean`], [`Van die Stille na die Atlantiese Oseaan`, `From the Pacific to the Atlantic Ocean`], [`Van die Atlantiese na die Noordelike Ysoseaan`, `From the Atlantic to the Arctic Ocean`]], [`Kaapstad lê aan die weskus en Durban aan die ooskus.`, `Cape Town is on the west coast and Durban on the east coast.`]),
    k(4, [`Watter bewering is 'n goeie bewys dat die Aarde 'n bal is?`, `Which statement is good evidence that the Earth is a ball?`], [`Skepe verdwyn romp-eerste oor die horison.`, `Ships disappear hull first over the horizon.`], [[`Kaarte is plat.`, `Maps are flat.`], [`Die lug is blou.`, `The sky is blue.`], [`Die son is warm.`, `The Sun is hot.`]], [`Op 'n geboë oppervlak verdwyn die onderkant eerste.`, `On a curved surface the bottom disappears first.`]),
    k(5, [`Watter ys sal die seevlak die meeste laat styg as dit smelt?`, `Which ice would raise the sea level most if it melted?`], [`Die ysdeken op die land van Antarktika`, `The ice sheet on the land of Antarctica`], [[`Die dryfys op die Noordelike Ysoseaan`, `The floating ice on the Arctic Ocean`], [`Albei ewe veel`, `Both equally`], [`Nie een nie, want ys is water`, `Neither, because ice is water`]], [`Dryfys verplaas reeds water; ys op land is bykomende water.`, `Floating ice already displaces water; ice on land is extra water.`]),
    k(5, [`Die Aarde is ongeveer 40 000 km rondom die middel. 'n Vliegtuig vlieg teen 900 km/h. Ongeveer hoe lank neem dit om om die Aarde te vlieg?`, `The Earth is about 40 000 km around the middle. A plane flies at 900 km/h. About how long would it take to fly round the Earth?`], [`Ongeveer 44 uur`, `About 44 hours`], [[`Ongeveer 4 uur`, `About 4 hours`], [`Ongeveer 14 uur`, `About 14 hours`], [`Ongeveer 440 uur`, `About 440 hours`]], [`40 000 ÷ 900 ≈ 44.`, `40 000 ÷ 900 ≈ 44.`]),
    k(5, [`In 'n bak is daar 100 ml water van die Aarde se water (as skaalmodel). Ongeveer hoeveel ml daarvan is varswater, en hoeveel daarvan is gevries?`, `A tub holds 100 ml to model all the Earth's water. About how much of it is fresh water, and how much of that is frozen?`], [`3 ml varswater; ongeveer 2 ml daarvan is ys`, `3 ml of fresh water; about 2 ml of that is ice`], [[`30 ml varswater; 3 ml is ys`, `30 ml of fresh water; 3 ml is ice`], [`3 ml varswater; 0,1 ml is ys`, `3 ml of fresh water; 0,1 ml is ice`], [`70 ml varswater; 35 ml is ys`, `70 ml of fresh water; 35 ml is ice`]], [`3 % van 100 ml is 3 ml, en meer as twee derdes (≈ 2 ml) is ys.`, `3 % of 100 ml is 3 ml, and more than two thirds (≈ 2 ml) is ice.`]),
  ],
};

const AIR: Unit = {
  id: 'earth-air',
  title: B(`Lug: 'n mengsel van gasse`, `Air: a mixture of gases`),
  blurb: B(`Jy kan dit nie sien nie, maar jy leef daarvan. Wat is in die lug?`, `You cannot see it, but you live on it. What is in the air?`),
  pic: 'dashing-away',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      [`Lug is orals`, `Air is everywhere`],
      [
        `Lug is 'n onsigbare gas wat al die ruimte rondom ons vul. Dit neem plek in en het massa. As jy 'n leë glas onderstebo in 'n bak water druk, bly die lug binne-in en hou die water uit. 'n Opgepompte sokkerbal is ook ietsie swaarder as 'n pap een.`,
        `Air is an invisible gas that fills the space around us. It takes up space and has mass. If you push an empty glass upside down into a bowl of water, the air inside stays there and keeps the water out. A pumped-up soccer ball is also slightly heavier than a flat one.`,
      ],
      `balloon`,
    ),
    pg(
      [`Lug is 'n mengsel`, `Air is a mixture`],
      [
        `Lug is nie een gas nie, maar 'n mengsel van gasse wat nie aan mekaar vasgebind is nie. Ongeveer 78 % is stikstof, 21 % is suurstof en ongeveer 1 % is ander gasse soos argon en 'n bietjie koolstofdioksied. Daar is ook waterdamp, maar die hoeveelheid verskil van dag tot dag.`,
        `Air is not one gas but a mixture of gases that are not joined to each other. About 78 % is nitrogen, 21 % is oxygen and about 1 % is other gases such as argon and a little carbon dioxide. There is also water vapour, but the amount changes from day to day.`,
      ],
      undefined,
      [
        `Koolstofdioksied is net ongeveer 0,04 % van die lug, minder as 1 deeltjie uit elke 2 000.`,
        `Carbon dioxide is only about 0,04 % of the air, less than 1 part in every 2 000.`,
      ],
      dg(
        `<path d="M200 150 L200.0,45.0 A105 105 0 1 1 96.9,130.3 Z" fill="#a9c8ee" stroke="#333" stroke-width="2"/>
<path d="M200 150 L96.9,130.3 A105 105 0 0 1 193.4,45.2 Z" fill="#f4b6b6" stroke="#333" stroke-width="2"/>
<path d="M200 150 L193.4,45.2 A105 105 0 0 1 200.0,45.0 Z" fill="#ffd166" stroke="#333" stroke-width="2"/>`,
        [
          [`nitrogen`, 268, 215, [`Stikstof (78 %)`, `Nitrogen (78 %)`], [`Die grootste deel van die lug. Dit help nie vuur brand nie en ons asem dit net weer uit.`, `The biggest part of the air. It does not help fire burn and we simply breathe it out again.`]],
          [`oxygen`, 132, 90, [`Suurstof (21 %)`, `Oxygen (21 %)`], [`Die gas wat ons inasem en wat vuur laat brand.`, `The gas we breathe in and that makes fire burn.`]],
          [`other`, 197, 58, [`Ander gasse (1 %)`, `Other gases (1 %)`], [`Argon, koolstofdioksied en 'n paar ander gasse.`, `Argon, carbon dioxide and a few other gases.`]],
        ],
      ),
    ),
    pg(
      [`Suurstof: asem en vuur`, `Oxygen: breathing and fire`],
      [
        `Ons het suurstof nodig om asem te haal, en vuur het suurstof nodig om te brand. Sit 'n brandende kers onder 'n glasfles: die vlam doof uit sodra die suurstof daarbinne min raak. 'n Groter fles hou die kers langer aan die brand, want dit bevat meer lug en dus meer suurstof.`,
        `We need oxygen to breathe, and fire needs oxygen to burn. Put a burning candle under a glass jar: the flame goes out as soon as the oxygen inside runs low. A bigger jar keeps the candle burning longer, because it holds more air and so more oxygen.`,
      ],
      `candle`,
      [
        `Na die kers doodgegaan het, bly daar nog lug in die fles, want slegs ongeveer een vyfde van lug is suurstof.`,
        `After the candle has gone out there is still air in the jar, because only about one fifth of air is oxygen.`,
      ],
    ),
    pg(
      [`Koolstofdioksied en plante`, `Carbon dioxide and plants`],
      [
        `Wanneer iets brand en wanneer diere asemhaal, kom koolstofdioksied by die lug. Plante gebruik koolstofdioksied, water en sonlig om hul eie kos te maak (fotosintese) en gee suurstof af. Plante en diere help mekaar dus: dit hou die suurstof en koolstofdioksied in die lug redelik in balans.`,
        `When something burns and when animals breathe, carbon dioxide is added to the air. Plants use carbon dioxide, water and sunlight to make their own food (photosynthesis) and give out oxygen. So plants and animals help each other: they keep the oxygen and carbon dioxide in the air fairly balanced.`,
      ],
      `herb`,
    ),
    pg(
      [`Besoedelde lug`, `Polluted air`],
      [
        `Rook, uitlaatgas van motors en taxi's, en vuil gasse uit fabrieke en kragstasies besoedel die lug. Op die Mpumalanga-Hoëveld werk baie steenkoolkragstasies, en die lug daar is van die vuilste in die land. Skoon lug gee gesonder longe; ons kan dit help deur minder te brand en meer bome te plant.`,
        `Smoke, exhaust from cars and taxis, and dirty gases from factories and power stations pollute the air. On the Mpumalanga Highveld many coal power stations work, and the air there is among the dirtiest in the country. Clean air gives healthier lungs; we can help by burning less and planting more trees.`,
      ],
      `factory`,
    ),
  ],
  asks: [
    k(1, [`Watter gas in die lug asem ons in om te leef?`, `Which gas in the air do we breathe in to live?`], [`Suurstof`, `Oxygen`], [[`Stikstof`, `Nitrogen`], [`Argon`, `Argon`], [`Waterdamp`, `Water vapour`]], [`Suurstof is die gas wat ons liggaam gebruik.`, `Oxygen is the gas our bodies use.`]),
    k(1, [`Watter gas is die meeste in die lug?`, `Which gas is there most of in the air?`], [`Stikstof`, `Nitrogen`], [[`Suurstof`, `Oxygen`], [`Koolstofdioksied`, `Carbon dioxide`], [`Argon`, `Argon`]], [`Ongeveer 78 % van lug is stikstof.`, `About 78 % of air is nitrogen.`]),
    k(1, [`Watter gas het vuur nodig om te brand?`, `Which gas does a fire need to burn?`], [`Suurstof`, `Oxygen`], [[`Stikstof`, `Nitrogen`], [`Argon`, `Argon`], [`Koolstofdioksied`, `Carbon dioxide`]], [`Sonder suurstof gaan vuur dood.`, `Without oxygen a fire goes out.`]),
    k(1, [`Watter gas gebruik plante om kos te maak?`, `Which gas do plants use to make food?`], [`Koolstofdioksied`, `Carbon dioxide`], [[`Stikstof`, `Nitrogen`], [`Argon`, `Argon`], [`Waterstof`, `Hydrogen`]], [`Plante gebruik koolstofdioksied, water en sonlig vir fotosintese.`, `Plants use carbon dioxide, water and sunlight for photosynthesis.`]),
    k(2, [`Ongeveer hoeveel persent van die lug is suurstof?`, `About what percentage of the air is oxygen?`], [`21 %`, `21 %`], [[`78 %`, `78 %`], [`50 %`, `50 %`], [`1 %`, `1 %`]], [`Ongeveer 21 % (omtrent een vyfde).`, `About 21 % (roughly one fifth).`]),
    k(2, [`Wat beteken dit dat lug 'n mengsel is?`, `What does it mean that air is a mixture?`], [`Dit bestaan uit verskillende gasse wat nie aan mekaar vasgebind is nie.`, `It is made of different gases that are not joined together.`], [[`Dit bestaan uit net een gas.`, `It is made of just one gas.`], [`Dit bestaan uit vloeistof en gas.`, `It is made of liquid and gas.`], [`Dit verander in 'n nuwe stof.`, `It changes into a new substance.`]], [`In 'n mengsel bly elke gas sy eie self.`, `In a mixture each gas stays itself.`]),
    k(2, [`Wat gebeur as jy 'n leë glas onderstebo in water druk?`, `What happens if you push an empty glass upside down into water?`], [`Die lug in die glas hou die water uit.`, `The air in the glass keeps the water out.`], [[`Die glas vul onmiddellik met water.`, `The glass fills with water at once.`], [`Die lug in die glas verdwyn.`, `The air in the glass disappears.`], [`Die glas word lig en dryf weg.`, `The glass becomes light and floats away.`]], [`Lug neem plek in.`, `Air takes up space.`]),
    k(2, [`Watter een besoedel die lug?`, `Which one pollutes the air?`], [`Uitlaatgas van 'n taxi`, `Exhaust gas from a taxi`], [[`Bome`, `Trees`], [`Reënwater`, `Rain water`], [`Wind`, `Wind`]], [`Uitlaatgas bevat vuil gasse en rook.`, `Exhaust contains dirty gases and smoke.`]),
    k(2, [`Wat doen plante vir die lug?`, `What do plants do for the air?`], [`Hulle neem koolstofdioksied op en gee suurstof af.`, `They take in carbon dioxide and give out oxygen.`], [[`Hulle neem suurstof op en gee stikstof af.`, `They take in oxygen and give out nitrogen.`], [`Hulle maak dit warm.`, `They make it warm.`], [`Hulle doen niks daarmee nie.`, `They do nothing to it.`]], [`Dit gebeur tydens fotosintese.`, `This happens during photosynthesis.`]),
    k(2, [`Watter gas maak saam met 'n bietjie koolstofdioksied ongeveer 1 % van die lug uit?`, `Which of these is a gas that makes up about 1 % of the air along with a little carbon dioxide?`], [`Argon`, `Argon`], [[`Stikstof`, `Nitrogen`], [`Suurstof`, `Oxygen`], [`Waterstof`, `Hydrogen`]], [`Argon is een van die ander gasse in lug.`, `Argon is one of the other gases in air.`]),
    k(3, [`'n Kers brand onder 'n klein fles en onder 'n groot fles. Wat gebeur?`, `A candle burns under a small jar and under a big jar. What happens?`], [`Die kers onder die groot fles brand langer.`, `The candle under the big jar burns longer.`], [[`Die kers onder die klein fles brand langer.`, `The candle under the small jar burns longer.`], [`Albei brand ewe lank.`, `Both burn for equally long.`], [`Albei dooi onmiddellik uit.`, `Both go out at once.`]], [`Die groot fles het meer lug en dus meer suurstof.`, `The big jar has more air and so more oxygen.`]),
    k(3, [`Waarom bly daar nog lug in die fles nadat die kers doodgegaan het?`, `Why is there still air in the jar after the candle has gone out?`], [`Net ongeveer 'n vyfde van die lug is suurstof.`, `Only about a fifth of the air is oxygen.`], [[`Die kers het nuwe lug gemaak.`, `The candle made new air.`], [`Alle gasse is nodig vir vuur.`, `All gases are needed for fire.`], [`Lug kan nie opgebruik word nie.`, `Air cannot be used up.`]], [`Die ander gasse bly agter.`, `The other gases remain.`]),
    k(3, [`Wat kom by die lug as ons asemhaal en as iets brand?`, `What is added to the air when we breathe and when something burns?`], [`Koolstofdioksied`, `Carbon dioxide`], [[`Suurstof`, `Oxygen`], [`Stikstof`, `Nitrogen`], [`Argon`, `Argon`]], [`Albei maak koolstofdioksied vry.`, `Both release carbon dioxide.`]),
    k(3, [`Hoekom is 'n pomp-vol sokkerbal ietsie swaarder as 'n pap een?`, `Why is a pumped-up soccer ball slightly heavier than a flat one?`], [`Lug het massa en daar is meer lug in die bal.`, `Air has mass and there is more air in the ball.`], [[`Lug het geen massa nie; die rubber word swaarder.`, `Air has no mass; the rubber gets heavier.`], [`Die bal vul met water.`, `The ball fills with water.`], [`Lug druk die bal tot op die grond.`, `Air pushes the ball down to the floor.`]], [`Meer lug = meer massa.`, `More air = more mass.`]),
    k(3, [`Waarom help bome om die lug skoon te hou?`, `Why do trees help to keep the air clean?`], [`Hulle gebruik koolstofdioksied en gee suurstof af.`, `They use carbon dioxide and give out oxygen.`], [[`Hulle maak die wind sterker.`, `They make the wind stronger.`], [`Hulle verander stikstof in water.`, `They change nitrogen into water.`], [`Hulle verbrand rook.`, `They burn up smoke.`]], [`Dit help die balans van gasse.`, `This helps the balance of gases.`]),
    k(3, [`Watter stelling beskryf hoe plante en diere die lug in balans hou?`, `Which statement describes how plants and animals keep the air in balance?`], [`Plante maak suurstof en gebruik koolstofdioksied; diere gebruik suurstof en maak koolstofdioksied.`, `Plants make oxygen and use carbon dioxide; animals use oxygen and make carbon dioxide.`], [[`Plante en diere gebruik albei net suurstof.`, `Plants and animals both use only oxygen.`], [`Plante maak koolstofdioksied en diere maak suurstof.`, `Plants make carbon dioxide and animals make oxygen.`], [`Plante en diere maak albei stikstof.`, `Plants and animals both make nitrogen.`]], [`Wat die een uitgee, gebruik die ander.`, `What one gives out, the other uses.`]),
    k(4, [`In 'n kamer met 1 000 liter lug is ongeveer hoeveel liter suurstof?`, `A room holds 1 000 litres of air. About how many litres of that is oxygen?`], [`Omtrent 210 liter`, `About 210 litres`], [[`Omtrent 780 liter`, `About 780 litres`], [`Omtrent 21 liter`, `About 21 litres`], [`Omtrent 500 liter`, `About 500 litres`]], [`21 % van 1 000 = 210.`, `21 % of 1 000 = 210.`]),
    k(4, [`Stikstof is 78 %, suurstof 21 %. Hoeveel persent is die ander gasse saam?`, `Nitrogen is 78 % and oxygen 21 %. What percentage is all the other gases together?`], [`1 %`, `1 %`], [[`9 %`, `9 %`], [`99 %`, `99 %`], [`21 %`, `21 %`]], [`100 − 78 − 21 = 1.`, `100 − 78 − 21 = 1.`]),
    k(4, [`'n Kers brand 30 sekondes onder fles A en 60 sekondes onder fles B. Wat kan jy daaruit aflei?`, `A candle burns for 30 seconds under jar A and 60 seconds under jar B. What can you conclude?`], [`Fles B het waarskynlik meer suurstof (meer lug) as A.`, `Jar B probably holds more oxygen (more air) than A.`], [[`Fles A het meer suurstof as B.`, `Jar A holds more oxygen than B.`], [`Fles B bevat net stikstof.`, `Jar B contains only nitrogen.`], [`Die kers verander die lug in water.`, `The candle changes the air into water.`]], [`Die kers brand totdat die suurstof min is.`, `The candle burns until the oxygen runs low.`]),
    k(4, [`'n Stad se lug het swart rook. Watter plan sal die lug die meeste skoon maak?`, `A town's air has black smoke. Which plan would clean the air most?`], [`Minder steenkool en hout brand en meer bome plant`, `Burn less coal and wood and plant more trees`], [[`Hoër skoorstene sodat ons dit nie sien nie`, `Taller chimneys so that we do not see it`], [`Al die vensters toemaak`, `Close all the windows`], [`Meer water in die rivier gooi`, `Pour more water in the river`]], [`Die rook moet by die bron verminder word.`, `The smoke must be cut down at the source.`]),
    k(4, [`Hoekom is dit gevaarlik om 'n kers in 'n klein toe kamer te laat brand?`, `Why is it dangerous to leave a candle burning in a small closed room for a long time?`], [`Dit gebruik suurstof op en maak koolstofdioksied.`, `It uses up oxygen and makes carbon dioxide.`], [[`Dit maak meer suurstof, wat plofbaar is.`, `It makes more oxygen, which is explosive.`], [`Dit verander die stikstof in suurstof.`, `It turns the nitrogen into oxygen.`], [`Dit maak die lug nat.`, `It makes the air wet.`]], [`Min suurstof is gevaarlik vir mense; goeie ventilasie is nodig.`, `Low oxygen is dangerous for people; good ventilation is needed.`]),
    k(5, [`'n Plant en 'n brandende kers deel 'n toe fles in die sonlig. Wat help die kers om langer te brand as in 'n leë fles?`, `A plant and a burning candle share a closed jar in sunlight. What helps the candle burn longer than in an empty jar?`], [`Die plant gee suurstof af.`, `The plant gives out oxygen.`], [[`Die plant gee stikstof af.`, `The plant gives out nitrogen.`], [`Die plant suig die vlam aan.`, `The plant sucks the flame in.`], [`Die plant maak die fles groter.`, `The plant makes the jar bigger.`]], [`Fotosintese voeg suurstof by.`, `Photosynthesis adds oxygen.`]),
    k(5, [`'n Mens asem uit ongeveer 4 % koolstofdioksied. Lug het 0,04 %. Hoeveel keer meer is dit?`, `People breathe out about 4 % carbon dioxide. Air has 0,04 %. How many times more is that?`], [`100 keer`, `100 times`], [[`10 keer`, `10 times`], [`4 keer`, `4 times`], [`1 000 keer`, `1 000 times`]], [`4 ÷ 0,04 = 100.`, `4 ÷ 0,04 = 100.`]),
    k(5, [`'n Vuurdeken blus 'n klein vuurtjie. Watter verduideliking is die beste?`, `A fire blanket puts out a small fire. Which explanation is best?`], [`Dit hou lug (suurstof) van die vuur weg.`, `It keeps air (oxygen) away from the fire.`], [[`Dit maak die vuur koud met water.`, `It cools the fire with water.`], [`Dit voeg stikstof by wat vuur brand.`, `It adds nitrogen that burns the fire.`], [`Dit verander die suurstof in rook.`, `It changes oxygen into smoke.`]], [`Sonder suurstof brand vuur nie.`, `Without oxygen a fire does not burn.`]),
  ],
};

const WEATHERING: Unit = {
  id: 'earth-weathering',
  title: B(`Verwering en erosie`, `Weathering and erosion`),
  blurb: B(`Hoe berge stadig in sand verander, en waar die sand heen gaan.`, `How mountains slowly turn to sand, and where the sand goes.`),
  pic: 'rock',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      [`Rots verander stadig`, `Rock changes slowly`],
      [
        `Rots lyk vir ewig, maar dit verander wel. Verwering is wanneer rots in kleiner stukkies breek of verrot, sonder dat die stukkies ver weggedra word. Dit gebeur baie stadig: dikwels is duisende jare nodig vir net 'n paar millimeter. Die gebreekte stukkies word later sand en grond.`,
        `Rock looks as if it lasts for ever, but it does change. Weathering is when rock breaks into smaller pieces or crumbles, without the pieces being carried far away. It happens very slowly: often thousands of years for just a few millimetres. The broken pieces later become sand and soil.`,
      ],
      `rock`,
    ),
    pg(
      [`Hoe rots breek`, `How rock breaks`],
      [
        `In die Karoo is dit warm bedags en koud snags. Rots sit uit as dit warm word en krimp as dit afkoel, en dit kan krake maak. Water in 'n kraak kan vries; ys neem ongeveer 'n tiende meer plek in as water en wig die kraak wyer, soos in die Drakensberg. Wortels van bome en wind-gewaaide sand breek ook rots. Klein stukkies het meer oppervlak en verweer vinniger.`,
        `In the Karoo it is hot by day and cold at night. Rock expands when it warms and shrinks when it cools, and this can make cracks. Water in a crack can freeze; ice takes up about a tenth more space than water and wedges the crack wider, as in the Drakensberg. Tree roots and wind-blown sand also break rock. Small pieces have more surface and weather faster.`,
      ],
      `snowflake`,
      [
        `Reënwater is effens suur en los kalksteen stadig op. Só het die Cango-grotte by Oudtshoorn ontstaan.`,
        `Rain water is slightly acid and slowly dissolves limestone. This is how the Cango Caves near Oudtshoorn were made.`,
      ],
    ),
    pg(
      [`Erosie: die stukkies word weggedra`, `Erosion: the pieces are carried away`],
      [
        `Erosie is wanneer wind, water, ys of swaartekrag die gebreekte stukkies wegdra. 'n Rivier dra sandkorrels, klein klippies en soms groot rotse saam. Hoe vinniger die water vloei, hoe groter stukke dra dit. Op pad stamp die klippe teen mekaar en word hulle gladder en rond, en kleiner.`,
        `Erosion is when wind, water, ice or gravity carry the broken pieces away. A river carries grains of sand, small stones and sometimes big rocks. The faster the water flows, the bigger the pieces it can carry. On the way the stones knock against each other and become smoother, rounder and smaller.`,
      ],
      `water-wave`,
      [
        `By die voet van krans lê dikwels 'n hoop gebreekte rots, genoem growwe puin of skuinspuin. Swaartekrag het dit afgetrek.`,
        `At the foot of a cliff there is often a heap of broken rock called scree. Gravity pulled it down.`,
      ],
      dg(
        `<path d="M0 90 L130 130 L260 190 L400 215 L400 300 L0 300 Z" fill="#e9d9b3" stroke="#333" stroke-width="2"/>
<path d="M10 150 C100 152 220 200 395 232 L395 262 C220 235 100 195 10 185 Z" fill="#9ed0f2" stroke="#333" stroke-width="2"/>
<path d="M20 90 L38 52 L72 40 L100 62 L108 100 L60 114 Z" fill="#a1a1a8" stroke="#333" stroke-width="2"/>
<path d="M118 128 L130 108 L152 106 L166 124 L154 142 L128 144 Z" fill="#b8b8bf" stroke="#333" stroke-width="2"/>
<circle cx="214" cy="205" r="12" fill="#c9c2b6" stroke="#333" stroke-width="2"/>
<circle cx="248" cy="214" r="8" fill="#d3ccc0" stroke="#333" stroke-width="2"/>
<circle cx="276" cy="222" r="6" fill="#d8d2c8" stroke="#333" stroke-width="2"/>
<circle cx="330" cy="237" r="3" fill="#e8d9a8" stroke="#333" stroke-width="1"/>
<circle cx="346" cy="242" r="3" fill="#e8d9a8" stroke="#333" stroke-width="1"/>
<circle cx="362" cy="246" r="3" fill="#e8d9a8" stroke="#333" stroke-width="1"/>
<circle cx="338" cy="250" r="3" fill="#e8d9a8" stroke="#333" stroke-width="1"/>
<circle cx="372" cy="253" r="3" fill="#e8d9a8" stroke="#333" stroke-width="1"/>`,
        [
          [`rock`, 62, 80, [`Rotskrans`, `Rock face`], [`Verwering breek groot stukke af.`, `Weathering breaks big pieces off.`]],
          [`boulder`, 142, 125, [`Rotsblok`, `Boulder`], [`Gebreekte stuk wat afgerol het.`, `A broken piece that has rolled down.`]],
          [`pebble`, 214, 205, [`Klip en klippie`, `Stone and pebble`], [`Die rivier rol dit saam; dit word gladder en rond.`, `The river rolls it along; it becomes smoother and round.`]],
          [`sand`, 350, 245, [`Sand`, `Sand`], [`Fyn korrels wat afgesit word waar die water stadiger vloei.`, `Fine grains dropped where the water flows more slowly.`]],
        ],
      ),
    ),
    pg(
      [`Neerlegging: waar die stukkies bly`, `Deposition: where the pieces stay`],
      [
        `Wanneer wind of water stadiger raak, kan dit nie meer so veel dra nie en laat val dit die stukkies. Dit heet neerlegging (afsetting). Rivier-sand en slik word neergelê in rivierkrommes, mere en waar die rivier die see ontmoet. Strande en sandduine is ook neergelegde sand. Neergelegde stukkies vorm later nuwe grond of selfs nuwe rots.`,
        `When wind or water slows down, it can no longer carry as much and drops the pieces. This is called deposition. River sand and silt are dropped on river bends, in lakes and where the river meets the sea. Beaches and sand dunes are also deposited sand. Deposited pieces may later form new soil or even new rock.`,
      ],
      `beach-with-umbrella`,
    ),
    pg(
      [`Verwering en erosie vorm die land`, `Weathering and erosion shape the land`],
      [
        `Saam het verwering en erosie oor miljoene jare dale, kranse en watervalle gevorm. Die Oranjerivier het die Augrabies-waterval en sy kloof uitgesny. Die see kap kranse weg. Sagte rots (soos sandsteen) verweer vinniger as harde rots (soos graniet), daarom bly harde rots dikwels as heuwels en berge agter.`,
        `Together, weathering and erosion have shaped valleys, cliffs and waterfalls over millions of years. The Orange River has cut the Augrabies Falls and its gorge. The sea cuts cliffs back. Soft rock (such as sandstone) weathers faster than hard rock (such as granite), so hard rock often remains as hills and mountains.`,
      ],
      `national-park`,
    ),
  ],
  asks: [
    k(1, [`Wat is verwering?`, `What is weathering?`], [`Rots breek in kleiner stukkies.`, `Rock breaks into smaller pieces.`], [[`Rots smelt in 'n vulkaan.`, `Rock melts in a volcano.`], [`Rots groei groter.`, `Rock grows bigger.`], [`Rots word diep ondergrond begrawe.`, `Rock is buried deep underground.`]], [`Verwering breek of verrot rots.`, `Weathering breaks or crumbles rock.`]),
    k(1, [`Wat is erosie?`, `What is erosion?`], [`Gebreekte stukkies word deur wind of water weggedra.`, `Broken pieces are carried away by wind or water.`], [[`Rots word warm en smelt.`, `Rock gets hot and melts.`], [`Plante groei in rots.`, `Plants grow in rock.`], [`Nuwe berge word gebou.`, `New mountains are built.`]], [`Erosie is die wegdra van die stukkies.`, `Erosion is the carrying away of the pieces.`]),
    k(1, [`Waaruit word sand gemaak?`, `What is sand made from?`], [`Klein stukkies gebreekte rots`, `Tiny pieces of broken rock`], [[`Gesmelte glas`, `Melted glass`], [`Dooie plante`, `Dead plants`], [`Gevriesde water`, `Frozen water`]], [`Verwering maak rots klein.`, `Weathering makes rock small.`]),
    k(1, [`Wat kan 'n kliprots oor baie jare laat kraak?`, `What can crack a rock over many years?`], [`Groeiende wortels`, `Growing roots`], [[`Maanlig`, `Moonlight`], [`Koel skaduwee`, `Cool shade`], [`Stil lug`, `Still air`]], [`Wortels druk krake wyer.`, `Roots push cracks wider.`]),
    k(2, [`'n Rivier rol klippies stroomaf. Dit is…`, `A river rolls pebbles downstream. This is…`], [`erosie`, `erosion`], [[`verwering`, `weathering`], [`neerlegging`, `deposition`], [`'n vulkaan`, `a volcano`]], [`Die klippies word weggedra: erosie.`, `The pebbles are carried away: erosion.`]),
    k(2, [`Wat gebeur as water in 'n kraak in die rots vries?`, `What happens when water freezes in a crack in a rock?`], [`Die ys sit uit en maak die kraak wyer.`, `The ice expands and makes the crack wider.`], [[`Die ys krimp en die kraak sluit.`, `The ice shrinks and the crack closes.`], [`Die ys smelt die rots.`, `The ice melts the rock.`], [`Niks gebeur nie.`, `Nothing happens.`]], [`Ys neem ongeveer 'n tiende meer plek in as water.`, `Ice takes up about a tenth more space than water.`]),
    k(2, [`Hoekom kraak rotse in die Karoo met die tyd?`, `Why do rocks in the Karoo crack over time?`], [`Hulle sit uit bedags as dit warm is en krimp snags as dit koud is.`, `They expand in the day when hot and shrink at night when cold.`], [[`Die son trek hulle uitmekaar.`, `The Sun pulls them apart.`], [`Reën maak hulle sag soos klei.`, `Rain makes them soft like clay.`], [`Hulle vries die hele jaar.`, `They are frozen all year.`]], [`Gedurige uitsit en krimp veroorsaak krake.`, `Repeated expanding and shrinking causes cracks.`]),
    k(2, [`Wat is neerlegging?`, `What is deposition?`], [`Wind of water laat die stukkies val waar dit stadiger raak.`, `Wind or water drops the pieces where it slows down.`], [[`Rots smelt en vorm weer.`, `Rock melts and forms again.`], [`Wind wat sand optel.`, `Wind picking up sand.`], [`Water wat in rots sypel.`, `Water seeping into rock.`]], [`Stadiger beweging beteken minder dra-krag.`, `Slower movement means less carrying power.`]),
    k(2, [`Watter water kan groter stukke dra?`, `Which water can carry bigger pieces?`], [`Vinnig vloeiende water`, `Fast-flowing water`], [[`Stil water in 'n dam`, `Still water in a dam`], [`Stadig vloeiende water`, `Slow-flowing water`], [`Almal dra ewe groot stukke`, `All carry equally big pieces`]], [`Vinniger water het meer krag.`, `Faster water has more power.`]),
    k(2, [`Wat sny die kranse by die see weg?`, `What cuts cliffs back at the sea?`], [`Golwe`, `Waves`], [[`Die maan se lig`, `Moonlight`], [`Suiwer lug`, `Clean air`], [`Visse`, `Fish`]], [`Golwe is erosie by die kus.`, `Waves are erosion on the coast.`]),
    k(3, [`Waarom is klippies uit 'n rivier gewoonlik rond en glad?`, `Why are pebbles from a river usually round and smooth?`], [`Hulle stamp en skuur teen mekaar terwyl water hulle saamrol.`, `They knock and rub against each other as water rolls them along.`], [[`Hulle is so gevorm toe hulle gesmelt was.`, `They were shaped like that when they were molten.`], [`Die water los hulle op tot rond.`, `The water dissolves them to round shapes.`], [`Hulle groei ronder soos plante.`, `They grow rounder like plants.`]], [`Wrywing slyp die hoeke af.`, `Friction wears the corners off.`]),
    k(3, [`Waar sal 'n rivier waarskynlik sy sand neerlê?`, `Where is a river most likely to drop its sand?`], [`Waar dit stadiger vloei, soos in 'n meer of by die see`, `Where it flows more slowly, as in a lake or at the sea`], [[`Waar dit by 'n steil waterval afval`, `Where it falls over a steep waterfall`], [`Waar dit vinnig deur 'n nou kloof vloei`, `Where it rushes through a narrow gorge`], [`Net op die berge`, `Only high in the mountains`]], [`Stadiger water laat sy vrag val.`, `Slower water drops its load.`]),
    k(3, [`Watter volgorde is reg?`, `Which order is right?`], [`Rots breek, stukkies word weggedra, stukkies word neergelê`, `Rock breaks, pieces are carried away, pieces are dropped`], [[`Stukkies word neergelê, rots breek, stukkies word weggedra`, `Pieces are dropped, rock breaks, pieces are carried away`], [`Stukkies word weggedra, rots breek, stukkies word neergelê`, `Pieces are carried away, rock breaks, pieces are dropped`], [`Rots smelt, stukkies word weggedra, rots breek`, `Rock melts, pieces are carried away, rock breaks`]], [`Weathering, erosion, deposition.`, `Weathering, erosion, deposition.`]),
    k(3, [`Hoe is die Cango-grotte gevorm?`, `How were the Cango Caves formed?`], [`Effens suur reënwater het kalksteen stadig opgelos.`, `Slightly acid rain water slowly dissolved limestone.`], [[`'n Vulkaan het gate in die rots geblaas.`, `A volcano blew holes in the rock.`], [`Mense het dit met masjiene gegrawe.`, `People dug them with machines.`], [`Die wind het dit in een nag uitgeblaas.`, `The wind blew them out in one night.`]], [`Dit is chemiese verwering oor lang tyd.`, `It is chemical weathering over a long time.`]),
    k(3, [`Wat is NIE verwering nie?`, `Which one is NOT weathering?`], [`'n Vloed dra 'n rotsblok kilometers ver.`, `A flood carries a boulder kilometres away.`], [[`Ys wat 'n kraak in 'n krans wyer maak`, `Ice making a crack in a cliff wider`], [`Boomwortels wat 'n rots splyt`, `Tree roots splitting a rock`], [`Suur reën wat kalksteen oplos`, `Acid rain dissolving limestone`]], [`Wegdra is erosie, nie verwering nie.`, `Carrying away is erosion, not weathering.`]),
    k(3, [`Hoekom lê daar dikwels 'n hoop gebreekte rots (growwe puin) aan die voet van 'n krans?`, `Why is there often a heap of broken rock (scree) at the foot of a cliff?`], [`Swaartekrag het die gebreekte stukke afgetrek.`, `Gravity pulled the broken pieces down.`], [[`Die rots groei op die grond.`, `The rock grows on the ground.`], [`Mense stapel dit daar.`, `People stack it there.`], [`Die wind blaas dit altyd na onder.`, `The wind always blows it downwards.`]], [`Swaartekrag is ook 'n erosie-agent.`, `Gravity is also an agent of erosion.`]),
    k(4, [`Twee dieselfde rotse: een in die Drakensberg waar dit snags vries, een op 'n warm plek waar dit nooit vries nie. Watter verweer waarskynlik vinniger?`, `Two identical rocks: one in the Drakensberg where it freezes at night, one in a warm place where it never freezes. Which probably weathers faster?`], [`Die een in die Drakensberg, weens vries en ontdooi`, `The one in the Drakensberg, because of freezing and thawing`], [[`Die een op die warm plek, want ys beskerm rots`, `The one in the warm place, because ice protects rock`], [`Albei ewe vinnig`, `Both equally fast`], [`Nie een nie, want rots verweer nooit`, `Neither, because rock never weathers`]], [`Ys wig krake wyer.`, `Ice wedges cracks wider.`]),
    k(4, [`'n Kraak hou 100 ml water. As al die water vries, is die ys ongeveer 10 % groter. Hoeveel ml ruimte neem die ys ongeveer in?`, `A crack holds 100 ml of water. If all the water freezes, the ice is about 10 % bigger. About how many ml of space does the ice take up?`], [`Omtrent 110 ml`, `About 110 ml`], [[`Omtrent 90 ml`, `About 90 ml`], [`Omtrent 100 ml`, `About 100 ml`], [`Omtrent 200 ml`, `About 200 ml`]], [`100 + 10 % van 100 = 110.`, `100 + 10 % of 100 = 110.`]),
    k(4, [`Monsters uit 'n rivier: naby die bron is klippe 20 cm groot, halfpad 5 cm, en by die see is dit fyn sand. Wat wys dit?`, `River samples: near the source the stones are 20 cm, halfway 5 cm and at the sea fine sand. What does this show?`], [`Die stukke word kleiner namate hulle verder gedra word.`, `The pieces get smaller the further they are carried.`], [[`Die stukke word groter in die rivier.`, `The pieces get bigger in the river.`], [`Die see maak klippe groot.`, `The sea makes stones large.`], [`Die rivier het geen effek op klippe nie.`, `The river has no effect on stones.`]], [`Stamping en skuur maak klippe kleiner.`, `Knocking and rubbing make stones smaller.`]),
    k(4, [`'n Klip verweer 1 mm elke 100 jaar. Hoe lank sal dit neem om 10 cm te verloor?`, `A stone weathers away 1 mm every 100 years. How long would it take to lose 10 cm?`], [`10 000 jaar`, `10 000 years`], [[`1 000 jaar`, `1 000 years`], [`100 000 jaar`, `100 000 years`], [`10 jaar`, `10 years`]], [`10 cm = 100 mm; 100 × 100 = 10 000 jaar.`, `10 cm = 100 mm; 100 × 100 = 10 000 years.`]),
    k(4, [`Na 'n groot reënbui is die water van 'n kaal helling modderig, maar van 'n begroeide helling skoon. Hoekom?`, `After heavy rain, water from a bare slope is muddy but from a grassy slope it is clear. Why?`], [`Wortels hou die grond vas en blare vertraag die reën.`, `Roots hold the soil and leaves slow the rain.`], [[`Gras maak die water skoon met sepie.`, `Grass cleans the water with soap.`], [`Kaal grond is sagter van aard.`, `Bare soil is soft by nature.`], [`Reën val net op kaal grond.`, `Rain only falls on bare soil.`]], [`Plante verminder erosie.`, `Plants reduce erosion.`]),
    k(5, [`'n Dam word in 'n rivier gebou en hou sand terug. Wat gebeur met die strand waar die rivier die see ontmoet?`, `A dam is built on a river and holds back sand. What will happen to the beach where the river meets the sea?`], [`Dit kry minder sand en kan kleiner word.`, `It receives less sand and may shrink.`], [[`Dit kry meer sand en word groter.`, `It receives more sand and grows.`], [`Dit verander in rots.`, `It turns into rock.`], [`Niks verander nie.`, `Nothing changes.`]], [`Die strand se sand kom uit die rivier.`, `The beach's sand comes from the river.`]),
    k(5, [`Waarom bly kraters op die maan miljarde jare lank byna dieselfde, maar nie soortgelyke rotsvorme op Aarde nie?`, `Why do craters on the Moon stay almost the same for billions of years, but similar rock shapes on Earth do not?`], [`Die maan het geen wind, reën of vloeiende water om te verweer en te erodeer nie.`, `The Moon has no wind, rain or flowing water to weather and erode.`], [[`Maanrots is onbreekbaar.`, `Moon rock is unbreakable.`], [`Die maan het geen swaartekrag nie.`, `The Moon has no gravity.`], [`Kraters is nie van rots nie.`, `Craters are not made of rock.`]], [`Weer en water verweer en erodeer die Aarde se rotse.`, `Weather and water weather and erode the Earth's rocks.`]),
    k(5, [`Waarom verweer 'n rots wat in baie klein stukke gebreek is gouer as dieselfde rots in een stuk?`, `Why does a rock that has been broken into many small pieces weather sooner than the same rock in one piece?`], [`Klein stukke het saam meer oppervlak wat aan lug en water blootgestel is.`, `Small pieces together have more surface exposed to air and water.`], [[`Klein stukke is sagter as een groot stuk.`, `Small pieces are softer than one big piece.`], [`Klein stukke het meer swaartekrag.`, `Small pieces have more gravity.`], [`Klein stukke trek meer wind aan.`, `Small pieces attract more wind.`]], [`Verwering werk aan die oppervlak.`, `Weathering works at the surface.`]),
  ],
};

const SEDIMENTARY: Unit = {
  id: 'earth-sediment',
  title: B(`Hoe afsettingsgesteente vorm`, `How sedimentary rock forms`),
  blurb: B(`Ses stappe van los sand tot harde rots, met fossiele in die lae.`, `Six steps from loose sand to hard rock, with fossils in the layers.`),
  pic: 'brick',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      [`Van berg tot sand`, `From mountain to sand`],
      [
        `Afsettingsgesteente (sedimentêre gesteente) bestaan uit sediment: stukkies sand, slik, modder en skulpe wat opmekaar gepak is. Stap 1: verwering breek rots in klein korreltjies. Stap 2: wind en water dra die korreltjies weg (erosie). Stap 3: die korreltjies word neergelê in lae plekke soos mere, riviermondings en die see.`,
        `Sedimentary rock is made of sediment: bits of sand, silt, mud and shells that have piled up. Step 1: weathering breaks rock into small grains. Step 2: wind and water carry the grains away (erosion). Step 3: the grains are dropped (deposited) in low places such as lakes, river mouths and the sea.`,
      ],
      `water-wave`,
    ),
    pg(
      [`Lae wat hard word`, `Layers that turn hard`],
      [
        `Stap 4: nuwe lae sink bo-op die ou lae. Die oudste laag lê onder, die jongste bo. Stap 5: die gewig van die boonste lae druk die onderste lae saam (verdigting) en pers water uit. Modder kan tot die helfte van sy dikte of minder saamgepers word. Stap 6: minerale in die water werk soos gom en kleef die korrels vas. Dit neem miljoene jare.`,
        `Step 4: new layers pile on top of the old ones. The oldest layer is at the bottom and the youngest at the top. Step 5: the weight of the upper layers squeezes the lower layers together (compaction) and presses water out. Mud may be squeezed to half its thickness or less. Step 6: minerals in the water work like glue and cement the grains together. It takes millions of years.`,
      ],
      `brick`,
    ),
    pg(
      [`Soorte afsettingsgesteente`, `Kinds of sedimentary rock`],
      [
        `Sandsteen bestaan uit sandkorrels en voel growwe. Skalie bestaan uit baie fyn modderdeeltjies en breek in dun, gladde plate. Kalksteen bestaan hoofsaaklik uit kalsiumkarbonaat, dikwels van skulpe; dit borrel (skuim) as jy asyn daarop druppel. Konglomeraat het ronde klippies wat in sand en modder vasgesement is; die klippies is rond omdat water hulle gerol het.`,
        `Sandstone is made of grains of sand and feels rough. Shale is made of very fine particles of mud and breaks into thin, smooth plates. Limestone is mostly calcium carbonate, often from shells; it fizzes if you drip vinegar on it. Conglomerate has rounded pebbles cemented in sand and mud; the pebbles are round because water rolled them.`,
      ],
      `rock`,
      [
        `Tafelberg is hoofsaaklik van sandsteen gemaak, ongeveer 400 miljoen jaar oud.`,
        `Table Mountain is made mainly of sandstone, about 400 million years old.`,
      ],
    ),
    pg(
      [`Lae en fossiele`, `Layers and fossils`],
      [
        `Lae vorm gewoonlik plat, een bo-op die ander. Elke laag vertel van 'n ander tyd of plek: sand tydens vloede, modder in kalm tye. Dooie plante en diere wat in sediment begrawe word, kan fossiele word. Stollingsgesteente (soos graniet) het selde fossiele, want gesmelte rots sou die oorblyfsels vernietig. Later kan aardbewegings lae kantel of vou.`,
        `Layers usually form flat, one on top of the other. Each layer tells of a different time or place: sand during floods, mud in calm times. Dead plants and animals buried in sediment can become fossils. Igneous rock (like granite) rarely has fossils, because molten rock would destroy the remains. Later, movements of the Earth can tilt or fold layers.`,
      ],
      `bone`,
      undefined,
      dg(
        `<rect x="30" y="30" width="340" height="50" fill="#f0d9a0" stroke="#333" stroke-width="2"/>
<rect x="30" y="80" width="340" height="45" fill="#a9a9b5" stroke="#333" stroke-width="2"/>
<path d="M30 96 H370 M30 110 H370" stroke="#7d7d8a" stroke-width="1.5" fill="none"/>
<rect x="30" y="125" width="340" height="55" fill="#ecebd8" stroke="#333" stroke-width="2"/>
<rect x="30" y="180" width="340" height="45" fill="#c9a58a" stroke="#333" stroke-width="2"/>
<rect x="30" y="225" width="340" height="50" fill="#bfae9a" stroke="#333" stroke-width="2"/>
<circle cx="70" cy="250" r="9" fill="#d9cdbd" stroke="#333" stroke-width="1.5"/>
<circle cx="120" cy="256" r="7" fill="#d9cdbd" stroke="#333" stroke-width="1.5"/>
<circle cx="190" cy="248" r="10" fill="#d9cdbd" stroke="#333" stroke-width="1.5"/>
<circle cx="260" cy="256" r="8" fill="#d9cdbd" stroke="#333" stroke-width="1.5"/>
<circle cx="330" cy="250" r="9" fill="#d9cdbd" stroke="#333" stroke-width="1.5"/>
<path d="M240 160 C240 140 275 140 275 160 Z" fill="#f6b8a0" stroke="#333" stroke-width="2"/>
<path d="M248 158 L248 146 M257 158 L257 142 M266 158 L266 146" stroke="#333" stroke-width="1.5" fill="none"/>
<ellipse cx="120" cy="203" rx="28" ry="11" fill="#e2e2e2" stroke="#333" stroke-width="2"/>
<path d="M148 203 L168 190 L168 216 Z" fill="#e2e2e2" stroke="#333" stroke-width="2"/>
<circle cx="106" cy="200" r="2.5" fill="#333"/>`,
        [
          [`young`, 330, 55, [`Jongste laag (sandsteen)`, `Youngest layer (sandstone)`], [`Bo-op: laaste neergelê.`, `On top: deposited last.`]],
          [`shale`, 330, 103, [`Skalie`, `Shale`], [`Gemaak van fyn modder, in dun plate.`, `Made of fine mud, in thin plates.`]],
          [`shell`, 258, 152, [`Skulpfossiel in kalksteen`, `Shell fossil in limestone`], [`Seediere se skulpe het in die kalkmodder begrawe geraak.`, `Sea animals' shells were buried in the lime mud.`]],
          [`fish`, 120, 203, [`Visfossiel`, `Fish fossil`], [`Dieper en ouer as die skulp, dus ouer.`, `Deeper than the shell, so older.`]],
          [`oldest`, 330, 250, [`Oudste laag (konglomeraat)`, `Oldest layer (conglomerate)`], [`Onder: eerste neergelê, met ronde klippies.`, `At the bottom: deposited first, with rounded pebbles.`]],
        ],
      ),
    ),
    pg(
      [`Waarvoor gebruik ons dit?`, `What do we use it for?`],
      [
        `Kalksteen is die hoofbestanddeel van sement, en sement is nodig vir beton en geboue. Sandsteen en ander afsettingsgesteente word as bousteen gebruik. Skalie en klei word vir bakstene en teëls gebruik. Ook steenkool in die Karoo en Mpumalanga is 'n afsettingsgesteente: dit is van dooie plante gemaak wat in moerasse begrawe is.`,
        `Limestone is the main ingredient of cement, and cement is needed for concrete and buildings. Sandstone and other sedimentary rocks are used as building stone. Shale and clay are used for bricks and tiles. Coal in the Karoo and Mpumalanga is also a sedimentary rock: it is made of dead plants that were buried in swamps.`,
      ],
      `building-construction`,
    ),
  ],
  asks: [
    k(1, [`Waaruit bestaan afsettingsgesteente?`, `What is sedimentary rock made of?`], [`Opmekaar gepakte sand, slik, modder en skulpe`, `Piled-up bits of sand, silt, mud and shells`], [[`Afgekoelde lawa`, `Cooled lava`], [`Rots wat deur hitte en druk verander is`, `Rock changed by heat and pressure`], [`Gesmelte yster`, `Molten iron`]], [`Dit is vasgepakte sediment.`, `It is hardened sediment.`]),
    k(1, [`Wat is die eerste stap in die vorming van afsettingsgesteente?`, `What is the first step in forming sedimentary rock?`], [`Rots breek in klein korreltjies (verwering).`, `Rock breaks into small grains (weathering).`], [[`Die lae word hard.`, `The layers turn hard.`], [`Die korreltjies word neergelê.`, `The grains are deposited.`], [`'n Vulkaan bars.`, `A volcano erupts.`]], [`Eers moet daar korreltjies wees.`, `First there have to be grains.`]),
    k(1, [`Watter afsettingsgesteente bestaan uit sandkorrels?`, `Which sedimentary rock is made of grains of sand?`], [`Sandsteen`, `Sandstone`], [[`Skalie`, `Shale`], [`Graniet`, `Granite`], [`Basalt`, `Basalt`]], [`Sandsteen is vasgesemente sand.`, `Sandstone is cemented sand.`]),
    k(1, [`In watter soort gesteente kry ons gewoonlik fossiele?`, `In which kind of rock do we usually find fossils?`], [`Afsettingsgesteente`, `Sedimentary rock`], [[`Graniet`, `Granite`], [`Gesmelte magma`, `Molten magma`], [`Vulkaniese as`, `Volcanic ash`]], [`Plante en diere word in sediment begrawe.`, `Plants and animals are buried in sediment.`]),
    k(2, [`In lae wat nie versteur is nie, waar is die oudste laag?`, `In layers that have not been disturbed, where is the oldest layer?`], [`Heel onder`, `At the very bottom`], [[`Heel bo`, `At the very top`], [`In die middel`, `In the middle`], [`Dit hang van die kleur af`, `It depends on the colour`]], [`Nuwe lae word bo-op neergelê.`, `New layers are laid down on top.`]),
    k(2, [`Wat is verdigting?`, `What is compaction?`], [`Die gewig van boonste lae druk die onderste lae saam.`, `The weight of upper layers squeezes the lower layers together.`], [[`Die lae word met water bedek.`, `The layers are covered with water.`], [`Rots smelt in 'n vulkaan.`, `Rock melts in a volcano.`], [`Wind waai die lae weg.`, `Wind blows the layers away.`]], [`Gewig pers die korreltjies saam.`, `Weight presses the grains together.`]),
    k(2, [`Wat kleef die korrels uiteindelik vas?`, `What finally glues the grains together?`], [`Minerale uit die water wat soos sement werk`, `Minerals from the water that work like cement`], [[`Warm lawa`, `Hot lava`], [`Bome se hars`, `Tree resin`], [`Ys`, `Ice`]], [`Dit is stap 6: sementering.`, `This is step 6: cementing.`]),
    k(2, [`Watter rots breek in dun, gladde plate en bestaan uit baie fyn modder?`, `Which rock breaks into thin, smooth plates and is made of very fine mud?`], [`Skalie`, `Shale`], [[`Sandsteen`, `Sandstone`], [`Konglomeraat`, `Conglomerate`], [`Kalksteen`, `Limestone`]], [`Skalie is verhardde modder.`, `Shale is hardened mud.`]),
    k(2, [`Waarvan is Tafelberg hoofsaaklik gemaak?`, `What is Table Mountain mainly made of?`], [`Sandsteen`, `Sandstone`], [[`Lawa`, `Lava`], [`Kalksteen`, `Limestone`], [`Steenkool`, `Coal`]], [`Dit is Tafelberg-sandsteen.`, `It is Table Mountain sandstone.`]),
    k(2, [`Watter afsettingsgesteente gebruik ons om sement te maak?`, `Which sedimentary rock do we use to make cement?`], [`Kalksteen`, `Limestone`], [[`Sandsteen`, `Sandstone`], [`Konglomeraat`, `Conglomerate`], [`Skalie`, `Shale`]], [`Kalksteen is die hoofbestanddeel van sement.`, `Limestone is the main ingredient of cement.`]),
    k(3, [`Wat gebeur ná die korreltjies neergelê is?`, `What happens right after the grains have been deposited?`], [`Nuwe lae versamel bo-op.`, `New layers pile up on top.`], [[`Die korreltjies word weer weggedra.`, `The grains are carried away again.`], [`Die rots smelt.`, `The rock melts.`], [`Die korreltjies word groter klippe.`, `The grains turn into bigger stones.`]], [`Stap 4 volg op stap 3.`, `Step 4 follows step 3.`]),
    k(3, [`Waarom word fossiele selde in graniet gevind?`, `Why are fossils rarely found in granite?`], [`Gesmelte rots sou oorblyfsels vernietig.`, `Molten rock would destroy the remains.`], [[`Graniet is te sag.`, `Granite is too soft.`], [`Daar het nooit diere gewoon nie.`, `Animals never lived there.`], [`Graniet het lae soos sandsteen.`, `Granite has layers like sandstone.`]], [`Fossiele ontstaan wanneer oorblyfsels sag begrawe word.`, `Fossils form when remains are buried gently.`]),
    k(3, [`Hoekom kan jy lae in afsettingsgesteente sien?`, `Why can you see layers in sedimentary rock?`], [`Verskillende materiaal is by verskillende tye neergelê.`, `Different materials were deposited at different times.`], [[`Rots word gesny deur 'n masjien.`, `Rock is cut by a machine.`], [`Die son verf die rots in strepe.`, `The Sun paints stripes on the rock.`], [`Lae is net 'n illusie.`, `Layers are only an illusion.`]], [`Elke laag is 'n ander afsetting.`, `Each layer is a different deposit.`]),
    k(3, [`Waar word sediment gewoonlik neergelê?`, `Where is sediment usually deposited?`], [`In lae plekke soos mere en die see`, `In low places such as lakes and the sea`], [[`Heel bo-op berge`, `Right at the top of mountains`], [`In vulkane`, `Inside volcanoes`], [`Diep in die kern`, `Deep in the core`]], [`Water en wind laat los dinge in lae plekke val.`, `Water and wind drop things in low places.`]),
    k(3, [`Jy druppel asyn op 'n rots en dit skuim. Watter rots is dit waarskynlik?`, `You drip vinegar on a rock and it fizzes. Which rock is it most likely?`], [`Kalksteen`, `Limestone`], [[`Sandsteen`, `Sandstone`], [`Skalie`, `Shale`], [`Konglomeraat`, `Conglomerate`]], [`Kalksteen bevat kalsiumkarbonaat, wat met suur borrel.`, `Limestone contains calcium carbonate, which fizzes with acid.`]),
    k(3, [`Waarom is die klippies in konglomeraat rond?`, `Why are the pebbles in conglomerate rounded?`], [`Water het hulle gerol en afgeskuur voor hulle neergelê is.`, `Water rolled and rubbed them before they were deposited.`], [[`Hulle is in 'n vulkaan gegiet.`, `They were cast in a volcano.`], [`Hulle het soos eiers gegroei.`, `They grew like eggs.`], [`Dit is skulpe.`, `They are shells.`]], [`Rivierklippies word deur erosie gerond.`, `River pebbles are rounded by erosion.`]),
    k(4, [`'n Krans het van bo na onder: A sandsteen; B skalie met 'n blaarfossiel; C kalksteen met 'n skulpfossiel; D konglomeraat. In watter laag is die oudste fossiel?`, `A cliff has, from top to bottom: A sandstone; B shale with a leaf fossil; C limestone with a shell fossil; D conglomerate. In which layer is the oldest fossil?`], [`C`, `C`], [[`A`, `A`], [`B`, `B`], [`D`, `D`]], [`D is ouer, maar het geen fossiel nie; C is die onderste laag met 'n fossiel.`, `D is older but has no fossil; C is the lowest layer with a fossil.`]),
    k(4, [`Modder word teen 1 mm per jaar neergelê. Hoe lank neem dit om 5 m te vorm?`, `Mud settles at 1 mm per year. How long does it take to build 5 m?`], [`5 000 jaar`, `5 000 years`], [[`500 jaar`, `500 years`], [`50 000 jaar`, `50 000 years`], [`5 jaar`, `5 years`]], [`5 m = 5 000 mm.`, `5 m = 5 000 mm.`]),
    k(4, [`Strandsand en sandsteen bestaan uit dieselfde korrels. Wat is die belangrikste verskil?`, `Beach sand and sandstone are made of the same grains. What is the main difference?`], [`In sandsteen is die korrels saamgepers en vasgesement.`, `In sandstone the grains are pressed together and cemented.`], [[`Strandsand het geen minerale nie.`, `Beach sand has no minerals.`], [`Sandsteen is van lawa gemaak.`, `Sandstone is made from lava.`], [`Strandsand is ouer.`, `Beach sand is older.`]], [`Verdigting en sementering maak los sand hard.`, `Compaction and cementing make loose sand hard.`]),
    k(4, [`'n Rivierdelta het afwisselend lae sand en lae modder. Wat verduidelik dit die beste?`, `A river delta has alternating layers of sand and layers of mud. What explains this best?`], [`Vinnige vloede bring sand; kalm tye laat modder sak.`, `Fast floods bring sand; calm times let mud settle.`], [[`Die rivier het twee soorte water.`, `The river has two kinds of water.`], [`Sand en modder is dieselfde ding.`, `Sand and mud are the same thing.`], [`Mense het hulle so gelê.`, `People laid them like that.`]], [`Verskillende vloeisnelhede lê verskillende korrels af.`, `Different flow speeds drop different grain sizes.`]),
    k(4, [`'n Geoloog vind kalksteen met seeskulpe op 'n berg ver van die see. Wat wys dit?`, `A geologist finds limestone with sea shells on a mountain far from the sea. What does this suggest?`], [`Die gebied was eens onder die see.`, `The area was once under the sea.`], [[`Seediere het teen die berg uitgeklim.`, `Sea animals climbed up the mountain.`], [`Voëls het die skulpe gebring en hulle het versteen.`, `Birds brought the shells and they turned to stone.`], [`Die berg is 'n vulkaan.`, `The mountain is a volcano.`]], [`Kalksteen met seeskulpe vorm in die see.`, `Limestone with sea shells forms in the sea.`]),
    k(5, [`In 'n krans is die lae steil gekantel. Wat is die beste verduideliking?`, `In a cliff the layers are tilted steeply. What is the best explanation?`], [`Die lae het plat gevorm en is later deur aardbewegings gekantel.`, `The layers formed flat and were tilted later by movements of the Earth.`], [[`Die sediment het teen 'n skuinste neergelê en sy vorm behou.`, `The sediment fell at a slope and kept its shape.`], [`Wind het die lae skuins geblaas.`, `Wind blew the layers sideways.`], [`Lae kan nie gekantel wees nie.`, `Layers cannot be tilted.`]], [`Lae vorm gewoonlik plat.`, `Layers usually form flat.`]),
    k(5, [`'n Laag met landplantfossiele lê onder 'n dik kalksteenlaag met seeskulpe. Watter storie vertel dit?`, `A layer with land-plant fossils lies under a thick limestone layer with sea shells. What story does this tell?`], [`Eers was dit land, en later het die see die gebied oorstroom.`, `First it was land, and later the sea flooded the area.`], [[`Eers was dit see, en later het dit droog geword.`, `First it was sea, and later it became dry.`], [`Dit was altyd land.`, `It was always land.`], [`Die plante het in die see gegroei.`, `The plants grew in the sea.`]], [`Die onderste laag is ouer.`, `The lower layer is older.`]),
    k(5, [`Modder sak teen 2 mm per jaar neer. Verdigting pers dit tot die helfte van sy dikte. Hoe dik is die skalie ná 1 000 jaar se neersakking?`, `Mud settles 2 mm per year. Compaction squeezes it to half its thickness. How thick is the shale after 1 000 years of settling?`], [`1 m`, `1 m`], [[`2 m`, `2 m`], [`0,5 m`, `0,5 m`], [`4 m`, `4 m`]], [`2 mm × 1 000 = 2 m, en die helfte is 1 m.`, `2 mm × 1 000 = 2 m, and half of that is 1 m.`]),
  ],
};

const SA_FOSSILS: Unit = {
  id: 'earth-sa-fossils',
  title: B(`Suid-Afrikaanse fossiele`, `South African fossils`),
  blurb: B(`Van die oudste lewe tot dinosourusse en ons voorouers: ons land is 'n skatkis.`, `From the oldest life to dinosaurs and our ancestors: our country is a treasure chest.`),
  pic: 'sauropod',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      [`'n Land vol fossiele`, `A country full of fossils`],
      [
        `'n Liggaamsfossiel is 'n deel van 'n organisme (been, tand, skulp, blaar of saad) wat in rots verander het. 'n Spoorfossiel wys wat 'n dier gedoen het: voetspore, neste, eiers en uitwerpsels. Suid-Afrika het groot gebiede met afsettingsgesteente en grotte, daarom is ons een van die rykste lande ter wêreld vir fossiele.`,
        `A body fossil is a part of an organism (bone, tooth, shell, leaf or seed) that has turned to stone. A trace fossil shows what an animal did: footprints, nests, eggs and droppings. South Africa has huge areas of sedimentary rock and caves, so it is one of the richest countries in the world for fossils.`,
      ],
      `bone`,
      [
        `Dieselfde fossiel in lae op verskillende plekke wys dat daardie lae omtrent gelyktydig gevorm het. Wetenskaplikes noem dit 'n indeksfossiel.`,
        `The same fossil in layers at different places shows that those layers formed at about the same time. Scientists call it an index fossil.`,
      ],
      dg(
        `<rect x="0" y="0" width="400" height="300" fill="#dff0fa"/>
<path d="M9.5 145.6 L84 140.8 L84 61.6 L136.5 72.6 L201.6 79.2 L233 22 L279 4.4 L322 8.8 L335 41.8 L336 77 L336 106.7 L355 106.7 L344 136 L315 173.8 L294 198 L252 240 L231 251 L201.6 264 L168 266 L126 268 L84 281.6 L58.8 270.6 L50 262 L42 237.6 L29.4 198 L18 160.6 Z" fill="#f1e2b8" stroke="#333" stroke-width="2"/>
<path d="M231 158 L270 146 L274 176 L250 189 L231 176 Z" fill="#ffffff" stroke="#333" stroke-width="2"/>`,
        [
          [`barberton`, 308, 86, [`Barberton`, `Barberton`], [`Rotse van ongeveer 3,4 miljard jaar met fossiele van mikroskopiese lewe.`, `Rocks about 3,4 billion years old with fossils of microscopic life.`]],
          [`cradle`, 246, 90, [`Bakermat van die Mensdom`, `Cradle of Humankind`], [`Grotte naby Johannesburg met fossiele van vroeë mense, soos Mev. Ples en Little Foot.`, `Caves near Johannesburg with fossils of early humans, such as Mrs Ples and Little Foot.`]],
          [`taung`, 185, 124, [`Taung`, `Taung`], [`Hier is in 1924 die skedel van die Taung-kind gevind.`, `Here the skull of the Taung Child was found in 1924.`]],
          [`goldengate`, 265, 138, [`Golden Gate`, `Golden Gate`], [`Massospondylus-eiers en -bene.`, `Massospondylus eggs and bones.`]],
          [`karoo`, 139, 228, [`Karoo`, `Karoo`], [`Duisende fossiele van soogdierreptiele en plante.`, `Thousands of fossils of mammal-like reptiles and plants.`]],
          [`langebaan`, 54, 244, [`Langebaan`, `Langebaan`], [`Voetspore van ongeveer 117 000 jaar gelede.`, `Footprints from about 117 000 years ago.`]],
          [`eastlondon`, 258, 248, [`Oos-Londen`, `East London`], [`Voor die kus is in 1938 'n lewende selakant gevang.`, `A living coelacanth was caught off the coast in 1938.`]],
        ],
      ),
    ),
    pg(
      [`Die Karoo en die oudste lewe`, `The Karoo and the oldest life`],
      [
        `By Barberton is rotse van ongeveer 3,4 miljard jaar oud met fossiele van mikroskopiese lewe, van die oudstes op Aarde. In die Karoo is daar fossiele van soogdierreptiele van ongeveer 250 miljoen jaar gelede, lank voor die dinosourusse. Lystrosaurus is ook in Indië en Antarktika gevind, wat wys dat die kontinente eens aanmekaar vas was.`,
        `At Barberton there are rocks about 3,4 billion years old with fossils of microscopic life, among the oldest on Earth. In the Karoo there are fossils of mammal-like reptiles from about 250 million years ago, long before the dinosaurs. Lystrosaurus has also been found in India and Antarctica, which shows that the continents were once joined together.`,
      ],
      `bone`,
    ),
    pg(
      [`Dinosourusse van Suid-Afrika`, `Dinosaurs of South Africa`],
      [
        `Massospondylus was 'n dinosourus met 'n lang nek wat ongeveer 200 miljoen jaar gelede geleef het. Fossiele daarvan is in die Vrystaat en Oos-Kaap gevind. By Golden Gate is eiers met embrio's binne-in ontdek. Dit wys dat dinosourusse eiers gelê het en dat die kleintjies daaruit uitgebroei het.`,
        `Massospondylus was a long-necked dinosaur that lived about 200 million years ago. Its fossils have been found in the Free State and Eastern Cape. At Golden Gate, eggs with embryos inside were discovered. This shows that dinosaurs laid eggs and that the young hatched from them.`,
      ],
      `sauropod`,
    ),
    pg(
      [`Die selakant: 'n lewende fossiel`, `The coelacanth: a living fossil`],
      [
        `Die selakant is 'n groot vis wat al meer as 300 miljoen jaar bestaan. Wetenskaplikes het gedink dit is saam met die dinosourusse uitgesterf. In 1938 het Marjorie Courtenay-Latimer, 'n museumkurator in Oos-Londen, 'n vreemde blou vis in 'n visnet gesien. Prof. J.L.B. Smith het bevestig dis 'n selakant.`,
        `The coelacanth is a large fish that has existed for more than 300 million years. Scientists thought it died out with the dinosaurs. In 1938 Marjorie Courtenay-Latimer, a museum curator in East London, noticed a strange blue fish in a fishing net. Prof. J.L.B. Smith confirmed that it was a coelacanth.`,
      ],
      `fish`,
      [
        `Selakante leef in diep water, daarom het ons min selakantfossiele in jonger rots gevind.`,
        `Coelacanths live in deep water, which is why we have found few coelacanth fossils in younger rock.`,
      ],
    ),
    pg(
      [`Ons voorouers`, `Our ancestors`],
      [
        `Die Bakermat van die Mensdom het kalksteengrotte waarin bene ingeval en ingesement is. Hier is Mev. Ples gevind (bo twee miljoen jaar oud) en Little Foot (omtrent 3,6 miljoen jaar). Die Taung-kind (1924) was die eerste vroeë mens-voorouer in Afrika. In die Rising Star-grot is Homo naledi gevind, ongeveer 300 000 jaar oud.`,
        `The Cradle of Humankind has limestone caves into which bones fell and became cemented. Here Mrs Ples was found (more than two million years old) and Little Foot (about 3,6 million years). The Taung Child (1924) was the first early human ancestor found in Africa. In the Rising Star cave, Homo naledi was found, about 300 000 years old.`,
      ],
      `footprints`,
    ),
  ],
  asks: [
    k(1, [`Wat is 'n liggaamsfossiel?`, `What is a body fossil?`], [`'n Deel van 'n liggaam, soos 'n been of tand, wat in rots verander het`, `A part of a body, such as a bone or tooth, that has turned to stone`], [[`'n Voetspoor in modder`, `A footprint in mud`], [`'n Skets van 'n dier`, `A drawing of an animal`], [`'n Rots wat soos 'n dier lyk`, `A rock that looks like an animal`]], [`Liggaamsfossiele is werklike dele van die organisme.`, `Body fossils are real parts of the organism.`]),
    k(1, [`Watter een is 'n spoorfossiel?`, `Which one is a trace fossil?`], [`'n Voetspoor`, `A footprint`], [[`'n Tand`, `A tooth`], [`'n Been`, `A bone`], [`'n Skulp`, `A shell`]], [`Voetspore wys wat 'n dier gedoen het.`, `Footprints show what an animal did.`]),
    k(1, [`Watter dier is in 1938 lewend naby Oos-Londen gevind terwyl mense gedink het dit is uitgesterf?`, `Which animal was found alive near East London in 1938 when people thought it was extinct?`], [`Die selakant`, `The coelacanth`], [[`Massospondylus`, `Massospondylus`], [`Lystrosaurus`, `Lystrosaurus`], [`Die Taung-kind`, `The Taung Child`]], [`Dit is 'n lewende fossiel.`, `It is a living fossil.`]),
    k(1, [`Waar is die Bakermat van die Mensdom?`, `Where is the Cradle of Humankind?`], [`Naby Johannesburg`, `Near Johannesburg`], [[`By Kaapstad`, `At Cape Town`], [`By Durban`, `At Durban`], [`By Kimberley`, `At Kimberley`]], [`Dit lê in Gauteng.`, `It lies in Gauteng.`]),
    k(2, [`Watter dier het ongeveer 200 miljoen jaar gelede geleef en het eiers by Golden Gate gelaat?`, `Which animal lived about 200 million years ago and left eggs at Golden Gate?`], [`Massospondylus`, `Massospondylus`], [[`Die selakant`, `The coelacanth`], [`Lystrosaurus`, `Lystrosaurus`], [`Mev. Ples`, `Mrs Ples`]], [`Massospondylus was 'n dinosourus.`, `Massospondylus was a dinosaur.`]),
    k(2, [`Watter diere is in die Karoo gevind uit die tyd voor dinosourusse?`, `Which animals from the time before the dinosaurs have been found in the Karoo?`], [`Soogdierreptiele`, `Mammal-like reptiles`], [[`Walvisse`, `Whales`], [`Perde`, `Horses`], [`Mense`, `People`]], [`Die Karoo het 'n ryk rekord van soogdierreptiele.`, `The Karoo has a rich record of mammal-like reptiles.`]),
    k(2, [`Little Foot was 'n…`, `Little Foot was an…`], [`vroeë mens-voorouer`, `early human ancestor`], [[`dinosourus`, `dinosaur`], [`vis`, `fish`], [`plant`, `plant`]], [`Little Foot is by Sterkfontein gevind.`, `Little Foot was found at Sterkfontein.`]),
    k(2, [`Waar is die eerste lewende selakant gevang?`, `Where was the first living coelacanth caught?`], [`Voor die kus van Oos-Londen`, `Off the coast of East London`], [[`In die Karoo`, `In the Karoo`], [`In die Vaalrivier`, `In the Vaal River`], [`Voor Kaapstad`, `Off Cape Town`]], [`Dit was in 1938.`, `That was in 1938.`]),
    k(2, [`Wat kan wetenskaplikes uit 'n fossiele tand leer?`, `What can scientists learn from a fossil tooth?`], [`Wat die dier geëet het`, `What the animal ate`], [[`Watter kleur sy oë was`, `What colour its eyes were`], [`Hoe snaaks sy naam was`, `What its name was`], [`Wie dit begrawe het`, `Who buried it`]], [`Tandvorm hou verband met kos.`, `Tooth shape is linked to food.`]),
    k(2, [`Hoekom was die selakant 'n verrassing in 1938?`, `Why was the coelacanth a surprise in 1938?`], [`Mense het gedink dit is al miljoene jare uitgesterf.`, `People thought it had been extinct for millions of years.`], [[`Dit was 'n nuwe dinosourus.`, `It was a new dinosaur.`], [`Dit kon in bome klim.`, `It could climb trees.`], [`Dit was net 'n skildery.`, `It was only a painting.`]], [`Dit is 'n lewende fossiel.`, `It is a living fossil.`]),
    k(3, [`Watter een is die oudste?`, `Which is the oldest?`], [`Mikroskopiese lewe by Barberton (3,4 miljard jaar)`, `Microscopic life at Barberton (3,4 billion years)`], [[`Massospondylus (200 miljoen jaar)`, `Massospondylus (200 million years)`], [`Little Foot (3,6 miljoen jaar)`, `Little Foot (3,6 million years)`], [`Homo naledi (300 000 jaar)`, `Homo naledi (300 000 years)`]], [`3,4 miljard is baie meer as 200 miljoen.`, `3,4 billion is much more than 200 million.`]),
    k(3, [`Watter paar is albei spoorfossiele?`, `Which pair are both trace fossils?`], [`'n Voetspoor en fossiele uitwerpsels`, `A footprint and fossil droppings`], [[`'n Tand en 'n voetspoor`, `A tooth and a footprint`], [`'n Been en fossiele uitwerpsels`, `A bone and fossil droppings`], [`'n Skulp en 'n tand`, `A shell and a tooth`]], [`Spoorfossiele wys gedrag; tande, bene en skulpe is liggaamsfossiele.`, `Trace fossils show behaviour; teeth, bones and shells are body fossils.`]),
    k(3, [`Wat wys die eiers met embrio's by Golden Gate?`, `What do the eggs with embryos at Golden Gate show?`], [`Dinosourusse het eiers gelê en die kleintjies het daaruit uitgebroei.`, `Dinosaurs laid eggs and the young hatched from them.`], [[`Dinosourusse het lewendige kleintjies gebaar.`, `Dinosaurs gave birth to live young.`], [`Eiers is van klip gemaak.`, `Eggs are made of stone.`], [`Dinosourusse het in die see gewoon.`, `Dinosaurs lived in the sea.`]], [`Die embrio's was binne die eiers.`, `The embryos were inside the eggs.`]),
    k(3, [`Hoekom het Suid-Afrika soveel fossiele?`, `Why does South Africa have so many fossils?`], [`Daar is groot gebiede afsettingsgesteente en grotte waarin oorblyfsels begrawe is.`, `There are large areas of sedimentary rock and caves in which remains were buried.`], [[`Ons het die meeste vulkane.`, `We have the most volcanoes.`], [`Diere het net hier gewoon.`, `Animals lived only here.`], [`Mense stoor fossiele hier.`, `People keep fossils here.`]], [`Sediment bewaar oorblyfsels.`, `Sediment preserves remains.`]),
    k(3, [`'n Fossiele tand is skerp en gepunt soos 'n mes. Wat het die dier waarskynlik geëet?`, `A fossil tooth is sharp and pointed like a knife. What did the animal probably eat?`], [`Vleis`, `Meat`], [[`Gras`, `Grass`], [`Blare`, `Leaves`], [`Niks, dit het van die lug gelewe`, `Nothing; it lived on air`]], [`Skerp tande sny vleis.`, `Sharp teeth cut meat.`]),
    k(3, [`Waarom is die selakant se fossiele skaars in jonger rots, al leef dit nog?`, `Why are coelacanth fossils rare in younger rock, although the fish is still alive?`], [`Dit leef in diep water waar fossiele moeilik vorm of gevind word.`, `It lives in deep water where fossils are hard to form or find.`], [[`Dit het in die tussentyd uitgesterf en teruggekom.`, `It died out in between and came back.`], [`Jonger rots bevat nooit fossiele nie.`, `Younger rock never has fossils.`], [`Dit het aan wetenskaplikes weggekruip.`, `It hid from scientists.`]], [`Min fossiele in diep water beteken min vondse.`, `Few fossils in deep water means few finds.`]),
    k(4, [`Lystrosaurus-fossiele is in Suid-Afrika, Indië en Antarktika gevind. Wat wys dit?`, `Lystrosaurus fossils have been found in South Africa, India and Antarctica. What does this suggest?`], [`Die kontinente was eens aanmekaar vas.`, `The continents were once joined together.`], [[`Die diere kon oor die oseaan swem.`, `The animals could swim across the oceans.`], [`Die fossiele is almal vervalsings.`, `The fossils are all fakes.`], [`Die diere het in die lug gevlieg.`, `The animals flew through the air.`]], [`Landdiere kon nie oor die see loop nie.`, `Land animals could not walk across the sea.`]),
    k(4, [`Massospondylus was ongeveer 200 miljoen jaar gelede; Little Foot ongeveer 3,6 miljoen jaar gelede. Ongeveer hoeveel keer ouer is Massospondylus?`, `Massospondylus lived about 200 million years ago; Little Foot about 3,6 million years ago. About how many times older is Massospondylus?`], [`Omtrent 55 keer`, `About 55 times`], [[`Omtrent 5 keer`, `About 5 times`], [`Omtrent 500 keer`, `About 500 times`], [`Omtrent 5 000 keer`, `About 5 000 times`]], [`200 ÷ 3,6 ≈ 55.`, `200 ÷ 3,6 ≈ 55.`]),
    k(4, [`Hoekom is soveel hominiede-bene in die Bakermat se grotte gevind?`, `Why have so many early-human bones been found in the caves of the Cradle?`], [`Bene het in die grotte ingeval of ingespoel en is deur kalkryke sediment vasgesement.`, `Bones fell or washed into the caves and were cemented by lime-rich sediment.`], [[`Die grotte is deur mense as begraafplase gebou.`, `The caves were built by people as cemeteries.`], [`Die bene het uit die lug geval.`, `The bones fell from the sky.`], [`Die grotte is vol lawa.`, `The caves are full of lava.`]], [`Grotte bêre bene goed.`, `Caves preserve bones well.`]),
    k(4, [`Twee spoorlope van dieselfde grootte diere: een se voetspore is 2 m uitmekaar, die ander s'n 0,5 m. Watter dier het waarskynlik gehardloop?`, `Two trackways were made by animals of the same size: one has footprints 2 m apart, the other 0,5 m. Which animal was probably running?`], [`Die een met die 2 m-spore`, `The one with the 2 m steps`], [[`Die een met die 0,5 m-spore`, `The one with the 0,5 m steps`], [`Albei het stilgestaan`, `Both were standing still`], [`Dit kan nie bepaal word nie`, `It cannot be worked out at all`]], [`Groter treë beteken gewoonlik 'n vinniger gang.`, `Longer strides usually mean a faster pace.`]),
    k(4, [`Wat is die beste bewys dat 'n deel van die Karoo eens vol water was?`, `What is the best evidence that part of the Karoo was once full of water?`], [`Fossiele van waterplante en reptiele wat in water geleef het`, `Fossils of water plants and reptiles that lived in water`], [[`Dit is nou droog`, `It is dry now`], [`Daar is baie skape`, `There are many sheep`], [`Die grond is bruin`, `The soil is brown`]], [`Fossiele vertel van die omgewing.`, `Fossils tell about the environment.`]),
    k(5, [`Die Aarde is ongeveer 4,5 miljard jaar oud en die Barberton-lewe 3,4 miljard jaar. Hoeveel jaar ná die Aarde se vorming het dit geleef?`, `The Earth is about 4,5 billion years old and the Barberton life is 3,4 billion years old. How long after the Earth formed did it live?`], [`Ongeveer 1,1 miljard jaar`, `About 1,1 billion years`], [[`Ongeveer 7,9 miljard jaar`, `About 7,9 billion years`], [`Ongeveer 3,4 miljard jaar`, `About 3,4 billion years`], [`Ongeveer 110 miljoen jaar`, `About 110 million years`]], [`4,5 − 3,4 = 1,1 miljard.`, `4,5 − 3,4 = 1,1 billion.`]),
    k(5, [`'n Fossiel kom in 'n 10 m-laag in drie dorpe 100 km uitmekaar voor. Waarvoor is dit nuttig?`, `A fossil occurs in a 10 m layer in three towns 100 km apart. What is it useful for?`], [`Dit wys dat die drie lae omtrent gelyktydig gevorm het.`, `It shows that the three layers formed at about the same time.`], [[`Dit wys dat die dorpe dieselfde burgemeester het.`, `It shows that the towns share a mayor.`], [`Dit wys dat die rots 'n vulkaan was.`, `It shows that the rock was a volcano.`], [`Dit het geen nut nie.`, `It has no use.`]], [`Dit is 'n indeksfossiel.`, `It is an index fossil.`]),
    k(5, [`In 'n krans lê 'n laag met Massospondylus-bene (200 miljoen jaar oud) onder 'n laag met fossiele van 250 miljoen jaar oud. Wat wys dit?`, `In an undisturbed cliff, a layer with Massospondylus bones (200 million years old) lies below a layer with fossils 250 million years old. What does this tell you?`], [`Die lae is waarskynlik later deur aardbewegings omgekeer of oorgeskuif.`, `The layers were probably flipped or thrust over by later Earth movements.`], [[`Niks, dis normaal.`, `Nothing, it is normal.`], [`Massospondylus was ouer as 250 miljoen jaar.`, `Massospondylus was older than 250 million years.`], [`Die onderste laag is altyd die jongste.`, `The bottom layer is always the youngest.`]], [`Onderste lae is normaal ouer; 'n omgekeerde volgorde dui op beweging.`, `Lower layers are normally older; a reversed order points to movement.`]),
  ],
};

const SOIL_TYPES: Unit = {
  id: 'earth-soil-types',
  title: B(`Grondsoorte en grondbewaring`, `Soil types and soil conservation`),
  blurb: B(`Sand, klei of leem? En hoe red ons die grond wat ons kos laat groei?`, `Sand, clay or loam? And how do we save the soil that grows our food?`),
  pic: 'potted-plant',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      [`Grond, humus en bogrond`, `Soil, humus and topsoil`],
      [
        `Grond bestaan uit klein stukkies verweerde rots, humus (dooie, verrotte plante en diere), water en lug, met klein lewende dinge soos erdwurms en bakterieë. Die boonste laag, die bogrond, het die meeste humus en is die beste vir plante. Dit neem baie lank om 'n paar sentimeter bogrond te vorm, so ons moet dit bewaar.`,
        `Soil is made of small pieces of weathered rock, humus (dead, rotted plants and animals), water and air, with tiny living things such as earthworms and bacteria. The top layer, the topsoil, has the most humus and is the best for plants. It takes a very long time to form a few centimetres of topsoil, so we must conserve it.`,
      ],
      `seedling`,
    ),
    pg(
      [`Sand, klei en leem`, `Sand, clay and loam`],
      [
        `Sanderige grond het growwe korrels met groot gapings: water loop vinnig deur en dit hou min kosstowwe vas. Kleigrond het baie fyn deeltjies: dit hou water lank vas, maar bevat min lug, word klewerig as dit nat is en hard as dit droog is. Leem is 'n mengsel van sand, klei en humus. Dit hou genoeg water en het genoeg lug, en is die beste vir die meeste gewasse.`,
        `Sandy soil has coarse grains with big gaps: water drains through quickly and it holds few nutrients. Clay soil has very fine particles: it holds water for a long time but has little air, becomes sticky when wet and hard when dry. Loam is a mixture of sand, clay and humus. It holds enough water and has enough air, and is the best for most crops.`,
      ],
      `farmer`,
    ),
    pg(
      [`'n Regverdige toets van grond`, `A fair test of soil`],
      [
        `Om te sien hoe goed 'n grond water deurlaat, gebruik ons 'n tregter met dieselfde hoeveelheid grond in elk en gooi dieselfde hoeveelheid water (bv. 100 ml) deur. Ons meet in 'n maatsilinder hoeveel water deurloop. Net die grondsoort verander; alles anders bly dieselfde. Sand laat die meeste water deur, klei die minste en leem iets tussenin.`,
        `To see how well a soil lets water through, we use a funnel with the same amount of soil in each and pour through the same amount of water (for example 100 ml). We measure in a measuring cylinder how much water runs through. Only the type of soil changes; everything else stays the same. Sand lets the most water through, clay the least and loam something in between.`,
      ],
      `test-tube`,
      undefined,
      dg(
        `<polygon points="30,30 110,30 80,80 60,80" fill="#e8cf8f" stroke="#333" stroke-width="2"/>
<rect x="66" y="80" width="8" height="32" fill="#ddd" stroke="#333" stroke-width="2"/>
<rect x="50" y="120" width="40" height="150" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="51" y="158" width="38" height="111" fill="#9ed0f2"/>
<polygon points="160,30 240,30 210,80 190,80" fill="#8a6a4a" stroke="#333" stroke-width="2"/>
<rect x="196" y="80" width="8" height="32" fill="#ddd" stroke="#333" stroke-width="2"/>
<rect x="180" y="120" width="40" height="150" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="181" y="200" width="38" height="69" fill="#9ed0f2"/>
<polygon points="290,30 370,30 340,80 320,80" fill="#b5654a" stroke="#333" stroke-width="2"/>
<rect x="326" y="80" width="8" height="32" fill="#ddd" stroke="#333" stroke-width="2"/>
<rect x="310" y="120" width="40" height="150" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="311" y="249" width="38" height="20" fill="#9ed0f2"/>`,
        [
          [`sand`, 70, 48, [`Sand`, `Sand`], [`Groot gapings: water loop vinnig deur.`, `Big gaps: water runs through fast.`]],
          [`loam`, 200, 48, [`Leem`, `Loam`], [`Sand, klei en humus: hou goeie water vas en laat ook lug in.`, `Sand, clay and humus: holds good water and lets air in too.`]],
          [`clay`, 330, 48, [`Klei`, `Clay`], [`Fyn deeltjies hou water vas.`, `Fine particles hold the water.`]],
          [`sandwater`, 70, 215, [`Baie water deurgeloop`, `A lot of water drained`], [`Sand het die meeste water deurgelaat.`, `Sand let the most water through.`]],
          [`loamwater`, 200, 235, [`Middelmatig`, `Medium`], [`Leem het gemiddeld deurgelaat.`, `Loam let a medium amount through.`]],
          [`claywater`, 330, 260, [`Min water deurgeloop`, `Little water drained`], [`Klei het die minste deurgelaat.`, `Clay let the least through.`]],
        ],
      ),
    ),
    pg(
      [`Hoe ons bogrond verloor`, `How we lose topsoil`],
      [
        `Reën en wind spoel en waai bogrond weg: erosie. Dit gebeur die vinnigste waar daar geen plante is nie. Oorbeweiding (te veel diere vreet die gras op), ploeg teen 'n helling af, veldbrande en bome afkap laat grond kaal. Water grawe dan diep geute, genoem dongas, wat dikwels in die Oos-Kaap en KwaZulu-Natal gesien word.`,
        `Rain and wind wash and blow topsoil away: erosion. It happens fastest where there are no plants. Overgrazing (too many animals eat all the grass), ploughing down a slope, veld fires and cutting down trees leave the ground bare. Water then cuts deep gullies called dongas, often seen in the Eastern Cape and KwaZulu-Natal.`,
      ],
      `cow`,
    ),
    pg(
      [`Hoe ons grond bewaar`, `How we conserve soil`],
      [
        `Ons kan grond red deur gras of dekgewasse te laat groei (wortels hou die grond vas), teen die helling dwars te ploeg, terrasse te bou (trappe in die helling wat water vertraag), strooi of blare as deklaag (mulch) te gebruik en kompos by te voeg. Ons kan ook die aantal diere in 'n kamp beperk en bome as windskerms plant.`,
        `We can save soil by letting grass or cover crops grow (roots hold the soil), ploughing across the slope, building terraces (steps in the slope that slow the water), using straw or leaves as a covering (mulch) and adding compost. We can also limit the number of animals in a camp and plant trees as windbreaks.`,
      ],
      `herb`,
      [
        `Kompos is verrotte plantafval en kosreste. Dit voeg humus by, wat sand help om water te hou en klei help om lug in te laat.`,
        `Compost is rotted plant waste and food scraps. It adds humus, which helps sand to hold water and clay to let air in.`,
      ],
    ),
  ],
  asks: [
    k(1, [`Watter grond is die beste vir die meeste plante?`, `Which soil is best for most plants?`], [`Leem`, `Loam`], [[`Sand`, `Sand`], [`Klei`, `Clay`], [`Klip`, `Gravel`]], [`Leem hou water en laat lug in.`, `Loam holds water and lets air in.`]),
    k(1, [`Watter grond laat water die vinnigste deurloop?`, `Which soil lets water run through fastest?`], [`Sanderige grond`, `Sandy soil`], [[`Kleigrond`, `Clay soil`], [`Leem`, `Loam`], [`Nat grond`, `Wet soil`]], [`Sand het groot gapings.`, `Sand has big gaps.`]),
    k(1, [`Wat is humus?`, `What is humus?`], [`Dooie, verrotte plante en diere in die grond`, `Dead, rotted plants and animals in the soil`], [[`Klein klippies`, `Tiny stones`], [`Water in die grond`, `Water in the soil`], [`'n Soort erdwurm`, `A kind of earthworm`]], [`Humus maak grond ryk en donker.`, `Humus makes soil rich and dark.`]),
    k(1, [`Hoe heet die boonste laag grond met die meeste humus?`, `What is the top layer of soil with the most humus called?`], [`Bogrond`, `Topsoil`], [[`Ondergrond`, `Subsoil`], [`Vasterots`, `Bedrock`], [`Kors`, `Crust`]], [`Bogrond is die vrugbaarste laag.`, `Topsoil is the most fertile layer.`]),
    k(2, [`Watter grond hou water die langste vas?`, `Which soil holds water the longest?`], [`Klei`, `Clay`], [[`Sand`, `Sand`], [`Gruis`, `Gravel`], [`Almal ewe lank`, `All equally long`]], [`Fyn deeltjies laat water moeilik deurloop.`, `Fine particles let water through slowly.`]),
    k(2, [`Waaruit bestaan leem?`, `What is loam made of?`], [`'n Mengsel van sand, klei en humus`, `A mixture of sand, clay and humus`], [[`Net klei`, `Only clay`], [`Net humus`, `Only humus`], [`Klip en water`, `Stone and water`]], [`Die mengsel gee die beste eienskappe.`, `The mixture gives the best properties.`]),
    k(2, [`Waarvan kry plantwortels min in nat klei?`, `What do plant roots get too little of in wet clay?`], [`Lug`, `Air`], [[`Water`, `Water`], [`Sonlig`, `Sunlight`], [`Rots`, `Rock`]], [`Klei het min lug as dit nat is.`, `Clay has little air when it is wet.`]),
    k(2, [`Wat meet ons in 'n grond-deurlaattoets?`, `What do we measure in a soil drainage test?`], [`Hoeveel water deurloop`, `How much water runs through`], [[`Hoe warm die grond is`, `How warm the soil is`], [`Hoe swaar die tregter is`, `How heavy the funnel is`], [`Hoe vinnig die plant groei`, `How fast the plant grows`]], [`Ons gebruik 'n maatsilinder.`, `We use a measuring cylinder.`]),
    k(2, [`Watter aksie beskerm grond teen reën?`, `Which action protects soil from rain?`], [`Gras of dekgewasse laat groei`, `Letting grass or cover crops grow`], [[`Alle plante uittrek`, `Pulling out all the plants`], [`Af teen die helling ploeg`, `Ploughing down the slope`], [`Die gras afbrand`, `Burning off the grass`]], [`Wortels hou grond vas.`, `Roots hold the soil.`]),
    k(2, [`Wat is kompos?`, `What is compost?`], [`Verrotte plantafval en kosreste wat humus byvoeg`, `Rotted plant waste and food scraps that add humus`], [[`Gemaalde klip`, `Crushed stone`], [`Kunsmatige sand`, `Artificial sand`], [`Gifstof`, `A poison`]], [`Kompos is selfgemaakte humus.`, `Compost is home-made humus.`]),
    k(3, [`Hoekom is sanderige grond sonder bykomende water of kompos swak vir gewasse?`, `Why is sandy soil without extra water or compost poor for crops?`], [`Water loop vinnig deur en dit hou min kosstowwe vas.`, `Water runs through fast and it holds few nutrients.`], [[`Dit hou te veel water.`, `It holds too much water.`], [`Dit bevat geen minerale nie.`, `It contains no minerals at all.`], [`Dit is te sag vir wortels.`, `It is too soft for roots.`]], [`Plante kry min water en kos.`, `Plants get little water and food.`]),
    k(3, [`Ons vergelyk hoe vinnig drie gronde water deurlaat. Wat moet dieselfde bly?`, `We compare how fast three soils let water through. What must stay the same?`], [`Die hoeveelheid grond en die hoeveelheid water`, `The amount of soil and the amount of water`], [[`Die soort grond`, `The type of soil`], [`Die hoeveelheid water wat deurloop`, `The amount of water that runs through`], [`Die naam van die leerder`, `The name of the learner`]], [`Net een ding mag verander: die grondsoort.`, `Only one thing may change: the soil type.`]),
    k(3, [`Hoekom veroorsaak oorbeweiding grondverlies?`, `Why does overgrazing cause soil loss?`], [`Diere vreet die gras op en die kaal grond word weggespoel of -gewaai.`, `Animals eat the grass and the bare soil is washed or blown away.`], [[`Diere sit die grond vol humus.`, `Animals fill the soil with humus.`], [`Gras maak die grond sanderig.`, `Grass makes soil sandy.`], [`Diere se hoewe maak die grond hard soos klip.`, `Hooves make the soil hard as rock.`]], [`Sonder plante is daar geen wortels om die grond vas te hou nie.`, `Without plants there are no roots to hold the soil.`]),
    k(3, [`Wat is 'n donga?`, `What is a donga?`], [`'n Diep geut wat deur water in die grond gegrawe is`, `A deep gully cut into the ground by water`], [[`'n Soort kompos`, `A kind of compost`], [`'n Berg van sand`, `A mountain of sand`], [`'n Wortel`, `A root`]], [`Dongas ontstaan waar erosie baie erg is.`, `Dongas form where erosion is very bad.`]),
    k(3, [`Hoekom is dit beter om dwars teen 'n helling te ploeg as reg op en af?`, `Why is it better to plough across a slope than straight up and down?`], [`Die vore vertraag die water, sodat dit nie die grond so vinnig afspoel nie.`, `The furrows slow the water so it does not wash the soil down as fast.`], [[`Dit maak die grond sanderig.`, `It makes the soil sandy.`], [`Dit voeg humus by.`, `It adds humus.`], [`Dit hou reën weg.`, `It keeps rain away.`]], [`Vore dwars teen die helling keer die water.`, `Furrows across the slope block the water.`]),
    k(3, [`Wat doen terrasse?`, `What do terraces do?`], [`Hulle maak trappe in 'n helling wat water vertraag.`, `They make steps in a slope that slow water.`], [[`Hulle maak die helling steiler.`, `They make the slope steeper.`], [`Hulle voeg water by.`, `They add water.`], [`Hulle verwyder die bogrond.`, `They remove the topsoil.`]], [`Stadiger water dra minder grond weg.`, `Slower water carries away less soil.`]),
    k(4, [`Soos 100 ml water deur drie gronde gegooi is, het A 80 ml, B 50 ml en C 15 ml deurgelaat. Watter een is waarskynlik klei?`, `After 100 ml of water was poured through three soils, A let 80 ml through, B 50 ml and C 15 ml. Which is most likely clay?`], [`C, want dit het die minste water deurgelaat`, `C, because it let the least water through`], [[`A, want dit het die meeste water deurgelaat`, `A, because it let the most water through`], [`B, want dit is in die middel`, `B, because it is in the middle`], [`Dit kan nie bepaal word nie`, `It cannot be worked out`]], [`Klei het fyn deeltjies en laat min water deur.`, `Clay has fine particles and lets little water through.`]),
    k(4, [`Erosie vee 2 mm bogrond per jaar van 'n kaal land af. Hoe lank neem dit om 10 cm te verloor?`, `Erosion removes 2 mm of topsoil a year from a bare field. How long does it take to lose 10 cm?`], [`50 jaar`, `50 years`], [[`5 jaar`, `5 years`], [`500 jaar`, `500 years`], [`20 jaar`, `20 years`]], [`10 cm = 100 mm; 100 ÷ 2 = 50.`, `10 cm = 100 mm; 100 ÷ 2 = 50.`]),
    k(4, [`Boontjies in sand, leem en klei het na twee weke gegroei tot 8 cm, 15 cm en 10 cm (in daardie volgorde). Watter gevolgtrekking word die beste deur die toets gesteun?`, `Beans in sand, loam and clay grew to 8 cm, 15 cm and 10 cm (in that order) after two weeks. Which conclusion is best supported by the test?`], [`Leem het in hierdie toets die beste groei gegee.`, `Loam gave the best growth in this test.`], [[`Sand is die beste grond.`, `Sand is the best soil.`], [`Grondsoort maak geen verskil nie.`, `Soil type makes no difference.`], [`Klei het die slegste groei gegee.`, `Clay gave the worst growth.`]], [`15 cm is die hoogste.`, `15 cm is the tallest.`]),
    k(4, [`Watter een plan beskerm 'n steil, kaal veld die beste teen reën?`, `Which single plan protects a steep, bare field best against rain?`], [`Gras en terrasse dwarsoor die helling aanplant`, `Plant grass and build terraces across the slope`], [[`Meer vee op die veld laat wei`, `Let more cattle graze on the field`], [`Af teen die helling ploeg`, `Plough down the slope`], [`Alle plante verwyder`, `Remove all the plants`]], [`Wortels en terrasse keer erosie.`, `Roots and terraces stop erosion.`]),
    k(4, [`Hoekom help 'n laag strooi (mulch) op 'n groentebedding?`, `Why does a layer of straw (mulch) help on a vegetable bed?`], [`Dit beskerm die grond teen reën, hou water vas en voeg later humus by.`, `It protects the soil from rain, holds water in and later adds humus.`], [[`Dit maak die grond sanderig.`, `It makes the soil sandy.`], [`Dit hou die plante in die donker.`, `It keeps the plants in the dark.`], [`Dit trek erdwurms weg.`, `It drives earthworms away.`]], [`Mulch het baie voordele.`, `Mulch has several benefits.`]),
    k(5, [`Na 'n veldbrand op 'n steil helling kom daar swaar reën. Hoekom is erosie nou so erg?`, `After a veld fire on a steep slope comes heavy rain. Why is erosion now so serious?`], [`Die plante is weg, dus is daar geen wortels of blare om grond en reën te keer nie.`, `The plants are gone, so no roots or leaves are left to hold the soil and break the rain.`], [[`Brand maak die grond sag soos klei.`, `Fire makes the soil soft like clay.`], [`Brand trek reën aan.`, `Fire attracts rain.`], [`Reën val dieselfde, daarom is daar geen verskil nie.`, `Rain is the same so there is no difference.`]], [`Kaal helling + reën = erosie.`, `Bare slope + rain = erosion.`]),
    k(5, [`Hoekom verbeter kompos sowel sanderige as klei-grond?`, `Why does compost improve both sandy and clay soil?`], [`Humus help sand om water te hou en maak klei los sodat lug kan inkom.`, `Humus helps sand hold water and loosens clay so air can get in.`], [[`Kompos verander sand in klei.`, `Compost turns sand into clay.`], [`Kompos is net water.`, `Compost is just water.`], [`Kompos maak grond kleiner.`, `Compost makes the soil particles smaller.`]], [`Humus werk op albei maniere.`, `Humus works in both ways.`]),
    k(5, [`'n Land van 1 hektaar (10 000 m²) verloor 5 mm bogrond. Hoeveel m³ is dit, en hoeveel vragmotors van 10 m³ is dit?`, `A field of 1 hectare (10 000 m²) loses 5 mm of topsoil. How many m³ is that, and how many 10 m³ truckloads?`], [`50 m³; 5 vragmotors`, `50 m³; 5 truckloads`], [[`5 m³; 1 vragmotor`, `5 m³; 1 truckload`], [`500 m³; 50 vragmotors`, `500 m³; 50 truckloads`], [`50 m³; 50 vragmotors`, `50 m³; 50 truckloads`]], [`10 000 m² × 0,005 m = 50 m³; 50 ÷ 10 = 5.`, `10 000 m² × 0,005 m = 50 m³; 50 ÷ 10 = 5.`]),
  ],
};

const WETLANDS: Unit = {
  id: 'earth-wetlands',
  title: B(`Water, besoedeling en vleilande`, `Water, pollution and wetlands`),
  blurb: B(`Suid-Afrika het min water. Hoe word dit vuil, en hoe maak 'n vlei dit skoon?`, `South Africa has little water. How does it get dirty, and how does a wetland clean it?`),
  pic: 'droplet',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      [`Water in 'n droë land`, `Water in a dry country`],
      [
        `Ons kry water uit riviere, damme en grondwater. Suid-Afrika is 'n waterarm land: die gemiddelde jaarlikse reënval is laer as die wêreldgemiddelde, en dit reën nie oral ewe veel nie. Die Kaap het byvoorbeeld in 2018 byna sy water opgebruik ("Dag Nul"). Ons moet ons water daarom bewaar en skoon hou.`,
        `We get water from rivers, dams and groundwater. South Africa is a water-scarce country: the average yearly rainfall is lower than the world average, and rain does not fall equally everywhere. Cape Town, for example, nearly ran out of water in 2018 ("Day Zero"). We must therefore save our water and keep it clean.`,
      ],
      `droplet`,
    ),
    pg(
      [`Onoplosbare en oplosbare besoedeling`, `Insoluble and soluble pollution`],
      [
        `Onoplosbare besoedelaars los nie in water op nie en kan gesien word: olie, plastiek, ou bande, blikkies, glas en vaste rioolafval. Dit kan met 'n net of sif verwyder word. Oplosbare besoedelaars los op en die water lyk dalk skoon: seep, kunsmis, insekdoders, sure en gifstowwe. Hulle gaan deur 'n filter en is moeilik om te verwyder.`,
        `Insoluble pollutants do not dissolve in water and can be seen: oil, plastic, old tyres, cans, glass and solid sewage waste. They can be removed with a net or sieve. Soluble pollutants dissolve, and the water may look clean: soap, fertiliser, insecticides, acids and poisons. They pass through a filter and are hard to remove.`,
      ],
      `litter-in-bin-sign`,
    ),
    pg(
      [`Kieme en kunsmis`, `Germs and fertiliser`],
      [
        `Riool wat in 'n rivier loop bevat kieme. Mense wat daardie water drink, kan waterdraende siektes kry soos diarree, cholera en tifus. Kook of behandel water as jy nie seker is dit is skoon nie. Kunsmis wat in 'n rivier inspoel, laat alge (groen plantjies) dik groei; as hulle sterf, gebruik hulle suurstof op en visse versmoor.`,
        `Sewage that runs into a river contains germs. People who drink that water can get waterborne diseases such as diarrhoea, cholera and typhoid. Boil or treat water if you are not sure it is clean. Fertiliser washing into a river makes algae (tiny green plants) grow thickly; when they die they use up oxygen and fish suffocate.`,
      ],
      `fish`,
    ),
    pg(
      [`Vleilande: die natuur se filter`, `Wetlands: nature's filter`],
      [
        `'n Vleiland (soos 'n moeras of vlei) is 'n gebied wat die meeste van die jaar nat is. Riete, ander plante en modder vang onoplosbare stowwe op, en plante en mikrobes neem oplosbare stowwe soos kunsmis op. Die water wat uitvloei, is skoner. 'n Vlei werk ook soos 'n spons: dit hou water in die nat seisoen en laat dit stadig in die droë seisoen vry.`,
        `A wetland (such as a marsh or vlei) is an area that is wet for most of the year. Reeds, other plants and mud trap insoluble substances, and plants and microbes take up soluble substances such as fertiliser. The water that flows out is cleaner. A wetland also works like a sponge: it holds water in the wet season and releases it slowly in the dry season.`,
      ],
      `frog`,
      [
        `Die iSimangaliso-vleilandpark in KwaZulu-Natal is 'n Wêrelderfenisgebied, vol seekoeie, voëls en krokodille.`,
        `The iSimangaliso Wetland Park in KwaZulu-Natal is a World Heritage Site, full of hippos, birds and crocodiles.`,
      ],
      dg(
        `<rect x="0" y="0" width="400" height="300" fill="#e7f4fb"/>
<rect x="0" y="150" width="400" height="150" fill="#e9d9b3" stroke="#333" stroke-width="2"/>
<rect x="10" y="160" width="115" height="40" fill="#b8a074" stroke="#333" stroke-width="2"/>
<rect x="125" y="160" width="150" height="40" fill="#8fc2a0" stroke="#333" stroke-width="2"/>
<rect x="275" y="160" width="115" height="40" fill="#9ed0f2" stroke="#333" stroke-width="2"/>
<g stroke="#4a7a3a" stroke-width="3" fill="none">
<path d="M140 160 V125 M155 160 V118 M170 160 V128 M185 160 V120 M200 160 V126 M215 160 V117 M230 160 V127 M245 160 V121 M260 160 V129"/>
</g>
<g fill="#7a5a32" stroke="#333" stroke-width="1.5">
<ellipse cx="140" cy="125" rx="4" ry="8"/><ellipse cx="155" cy="118" rx="4" ry="8"/><ellipse cx="185" cy="120" rx="4" ry="8"/><ellipse cx="215" cy="117" rx="4" ry="8"/><ellipse cx="245" cy="121" rx="4" ry="8"/>
</g>
<rect x="30" y="170" width="14" height="10" fill="#c9c9c9" stroke="#333" stroke-width="1.5"/>
<rect x="60" y="175" width="8" height="16" rx="3" fill="#6db36d" stroke="#333" stroke-width="1.5"/>
<ellipse cx="95" cy="182" rx="12" ry="6" fill="#555" stroke="#333" stroke-width="1.5"/>
<path d="M300 90 C310 80 320 80 326 90 C332 80 342 80 352 90" stroke="#333" stroke-width="2" fill="none"/>
<path d="M170 80 C178 72 186 72 190 80 C194 72 202 72 210 80" stroke="#333" stroke-width="2" fill="none"/>
<rect x="125" y="200" width="150" height="40" fill="#8a6a4a" stroke="#333" stroke-width="2"/>`,
        [
          [`inflow`, 68, 182, [`Vuil water in`, `Dirty water in`], [`Bevat plastiek, blikkies, olie, kunsmis en kieme.`, `Contains plastic, cans, oil, fertiliser and germs.`]],
          [`reeds`, 200, 140, [`Riete en plante`, `Reeds and plants`], [`Vang onoplosbare stukke op en neem kunsmis op.`, `Trap insoluble pieces and take up fertiliser.`]],
          [`mud`, 200, 220, [`Modder en mikrobes`, `Mud and microbes`], [`Hou slik vas en breek vuilgoed af.`, `Hold silt and break down waste.`]],
          [`birds`, 188, 76, [`Habitat`, `Habitat`], [`Voëls, paddas en visse leef hier.`, `Birds, frogs and fish live here.`]],
          [`outflow`, 332, 182, [`Skoner water uit`, `Cleaner water out`], [`Water wat stadig uitvloei, ook in die droë seisoen.`, `Water that flows out slowly, also in the dry season.`]],
        ],
      ),
    ),
    pg(
      [`Wat kan ons doen?`, `What can we do?`],
      [
        `Ons kan water skoon hou deur nie olie, verf of afval in riool of riviere te gooi nie, en deur toe te sien dat rioolpype nie lek nie. Spaar water: draai krane toe, maak lekke reg en gebruik gebruikte badwater vir tuine. Beskerm vleilande: baie is al gedreineer vir boerdery en geboue, en dan verloor ons hul skoonmaak- en spons-werk.`,
        `We can keep water clean by not pouring oil, paint or waste into drains or rivers, and by making sure sewage pipes do not leak. Save water: close taps, fix leaks and use used bath water for gardens. Protect wetlands: many have been drained for farming and buildings, and then we lose their cleaning and sponge work.`,
      ],
      `potable-water`,
    ),
  ],
  asks: [
    k(1, [`Wat is 'n vleiland?`, `What is a wetland?`], [`'n Gebied wat die meeste van die jaar nat is`, `An area that is wet for most of the year`], [[`'n Droë woestyn`, `A dry desert`], [`'n Soort dam met beton`, `A kind of concrete dam`], [`'n Berg met sneeu`, `A mountain with snow`]], [`Moerasse en vleie is vleilande.`, `Marshes and vleis are wetlands.`]),
    k(1, [`Watter een los NIE in water op nie?`, `Which one does NOT dissolve in water?`], [`Plastiek`, `Plastic`], [[`Seep`, `Soap`], [`Kunsmis`, `Fertiliser`], [`Suur`, `Acid`]], [`Plastiek is onoplosbaar.`, `Plastic is insoluble.`]),
    k(1, [`Wat in besmette water kan diarree veroorsaak?`, `What in contaminated water can cause diarrhoea?`], [`Kieme uit riool`, `Germs from sewage`], [[`Sout`, `Salt`], [`Sand`, `Sand`], [`Riete`, `Reeds`]], [`Waterdraende siektes kom van kieme.`, `Waterborne diseases come from germs.`]),
    k(1, [`Watter aksie spaar water?`, `Which action saves water?`], [`'n Lekkende kraan regmaak`, `Fixing a dripping tap`], [[`'n Tuinslang oornag laat loop`, `Leaving a hosepipe running overnight`], [`Elke dag twee keer bad`, `Bathing twice a day`], [`Water in die drein gooi`, `Pouring water down the drain`]], [`Elke druppel tel.`, `Every drop counts.`]),
    k(2, [`'n Besoedelaar wat in water oplos en dalk nie gesien word nie, is…`, `A pollutant that dissolves in water and may not be seen is…`], [`oplosbaar, soos kunsmis`, `soluble, like fertiliser`], [[`onoplosbaar, soos 'n blikkie`, `insoluble, like a can`], [`onoplosbaar, soos plastiek`, `insoluble, like plastic`], [`'n kieme`, `a germ`]], [`Oplosbare stowwe maak water nie troebel nie.`, `Soluble substances do not make water cloudy.`]),
    k(2, [`Watter werk doen 'n vleiland vir water?`, `What job does a wetland do for water?`], [`Dit maak dit skoner.`, `It cleans it.`], [[`Dit maak dit sout.`, `It makes it salty.`], [`Dit maak dit warm.`, `It makes it hot.`], [`Dit verander dit in ys.`, `It turns it to ice.`]], [`Plante en mikrobes filter die water.`, `Plants and microbes filter the water.`]),
    k(2, [`Wat doen 'n vleiland in die nat seisoen?`, `What does a wetland do in the wet season?`], [`Dit hou water soos 'n spons.`, `It holds water like a sponge.`], [[`Dit gooi al die water uit.`, `It pours all the water out.`], [`Dit droog dadelik uit.`, `It dries out at once.`], [`Dit maak water vuil.`, `It makes water dirty.`]], [`Dit laat die water later stadig vry.`, `It releases the water slowly later.`]),
    k(2, [`Watter dier leef gewoonlik in 'n vleiland?`, `Which animal typically lives in a wetland?`], [`'n Padda`, `A frog`], [[`'n Kameel`, `A camel`], [`'n Woestyngekko`, `A desert gecko`], [`'n Kaktus`, `A cactus`]], [`Paddas hou van nat plekke.`, `Frogs like wet places.`]),
    k(2, [`Waarom sê ons Suid-Afrika is waterarm?`, `Why do we say South Africa is water-scarce?`], [`Die gemiddelde reënval is laer as die wêreldgemiddelde.`, `The average rainfall is lower than the world average.`], [[`Ons het geen riviere nie.`, `We have no rivers.`], [`Ons het net seewater.`, `We only have sea water.`], [`Dit reën elke dag.`, `It rains every day.`]], [`Min reën en ongelyk versprei.`, `Little rain, unevenly spread.`]),
    k(2, [`Watter huishoudelike aksie besoedel water?`, `Which household action pollutes water?`], [`Kookolie in die drein gooi`, `Pouring cooking oil down the drain`], [[`'n Emmer water vir die tuin gebruik`, `Using a bucket of water for the garden`], [`Reënwater in 'n tenk opvang`, `Collecting rain water in a tank`], [`Jou hande was`, `Washing your hands`]], [`Olie los nie op nie en rig skade aan.`, `Oil does not dissolve and does harm.`]),
    k(3, [`Hoekom kan 'n filter onoplosbare maar nie oplosbare besoedelaars verwyder nie?`, `Why can a filter remove insoluble but not soluble pollutants?`], [`Onoplosbare stukke is te groot om deur te gaan; oplosbare stowwe is opgelos en gaan deur.`, `Insoluble pieces are too big to pass through; soluble substances are dissolved and pass through.`], [[`Oplosbare stowwe is swaarder.`, `Soluble substances are heavier.`], [`Filters werk net by nag.`, `Filters work only at night.`], [`Onoplosbare stowwe is gasse.`, `Insoluble substances are gases.`]], [`Opgeloste deeltjies is baie klein.`, `Dissolved particles are very small.`]),
    k(3, [`Hoekom kan kunsmis in 'n rivier visse skade doen?`, `Why can fertiliser in a river harm fish?`], [`Alge groei dik en gebruik suurstof op as hulle sterf.`, `Algae grow thickly and use up oxygen when they die.`], [[`Kunsmis maak die water te koud.`, `Fertiliser makes the water too cold.`], [`Visse eet kunsmis en word te swaar.`, `Fish eat fertiliser and become too heavy.`], [`Kunsmis maak die rivier droog.`, `Fertiliser dries up the river.`]], [`Suurstofgebrek laat visse versmoor.`, `A lack of oxygen makes fish suffocate.`]),
    k(3, [`Hoe kan ons veilig drinkwater maak as ons nie seker is dit is skoon nie?`, `How can we make drinking water safe if we are not sure it is clean?`], [`Dit kook of behandel.`, `Boil or treat it.`], [[`Dit afkoel.`, `Cool it down.`], [`Dit in 'n sonnige plek laat staan.`, `Leave it standing in a sunny place.`], [`Sout daarby gooi.`, `Add salt.`]], [`Kook dood kieme.`, `Boiling kills germs.`]),
    k(3, [`Hoe help 'n vlei 'n rivier in die droë seisoen?`, `How does a vlei help a river in the dry season?`], [`Dit laat gestoorde water stadig vry.`, `It slowly releases stored water.`], [[`Dit suig al die water uit die rivier.`, `It sucks all the water out of the river.`], [`Dit maak die rivier sout.`, `It makes the river salty.`], [`Dit doen niks in die droë seisoen nie.`, `It does nothing in the dry season.`]], [`Die vlei werk soos 'n spons.`, `The vlei works like a sponge.`]),
    k(3, [`Watter twee is albei oplosbare besoedelaars?`, `Which two are both soluble pollutants?`], [`Seep en kunsmis`, `Soap and fertiliser`], [[`Plastiek en ou bande`, `Plastic and old tyres`], [`Blikkies en glas`, `Cans and glass`], [`Olie en plastieksakke`, `Oil and plastic bags`]], [`Seep en kunsmis los in water op.`, `Soap and fertiliser dissolve in water.`]),
    k(3, [`Hoekom maak dit vloede erger as 'n vlei gedreineer word?`, `Why does draining a wetland make floods worse?`], [`Daar is geen spons meer om die water te hou nie.`, `There is no sponge left to hold the water.`], [[`Die water word warmer.`, `The water becomes warmer.`], [`Plante vloei saam.`, `Plants float away.`], [`Dit reën dan harder.`, `It then rains harder.`]], [`Die water storm in een slag af.`, `The water rushes off all at once.`]),
    k(4, [`'n Kraan drup een druppel per sekonde; 20 druppels is ongeveer 1 ml. Ongeveer hoeveel liter per dag is dit?`, `A tap drips one drop per second; 20 drops make about 1 ml. About how many litres is that per day?`], [`Omtrent 4 liter`, `About 4 litres`], [[`Omtrent 0,4 liter`, `About 0,4 litres`], [`Omtrent 40 liter`, `About 40 litres`], [`Omtrent 400 liter`, `About 400 litres`]], [`86 400 druppels ÷ 20 = 4 320 ml ≈ 4 liter.`, `86 400 drops ÷ 20 = 4 320 ml ≈ 4 litres.`]),
    k(4, [`Water wat in 'n vlei vloei is troebel met baie kunsmis (10 eenhede). Wat uitvloei is helder met 3 eenhede. Wat toon dit?`, `Water flowing into a wetland is cloudy with a lot of fertiliser (10 units). The water flowing out is clear with 3 units. What does this show?`], [`Die vlei het die deeltjies gevang en 'n groot deel van die kunsmis verwyder.`, `The wetland trapped the particles and removed a large part of the fertiliser.`], [[`Die vlei het kunsmis bygevoeg.`, `The wetland added fertiliser.`], [`Die vlei het niks verander nie.`, `The wetland changed nothing.`], [`Die water het opgedroog.`, `The water dried up.`]], [`Van 10 na 3 beteken 7 eenhede is verwyder.`, `From 10 to 3 means 7 units were removed.`]),
    k(4, [`'n Gesin van 4 gebruik 200 liter elk per dag. Water-beperkings is 50 liter per persoon. Hoeveel liter per dag spaar die gesin?`, `A family of 4 uses 200 litres each per day. Water restrictions allow 50 litres per person. How many litres per day does the family save?`], [`600 liter`, `600 litres`], [[`150 liter`, `150 litres`], [`800 liter`, `800 litres`], [`200 liter`, `200 litres`]], [`(200 − 50) × 4 = 600.`, `(200 − 50) × 4 = 600.`]),
    k(4, [`'n Vlei bokant 'n dorp word gedreineer om te boer. Wat sal waarskynlik met die dorp se rivierwater gebeur?`, `A vlei above a town is drained for farming. What will probably happen to the town's river water?`], [`Dit word vuiler en vloei minder bestendig in die droë seisoen.`, `It becomes dirtier and flows less steadily in the dry season.`], [[`Dit word skoner.`, `It becomes cleaner.`], [`Dit hou op reën.`, `Rain stops.`], [`Niks verander nie.`, `Nothing changes.`]], [`Die vlei het gefiltreer en water gestoor.`, `The vlei used to filter and store water.`]),
    k(4, [`Watter besoedelaar is die moeilikste om in rivierwater te sien, en hoekom?`, `Which pollutant is hardest to see in river water, and why?`], [`Opgeloste insekdoder, want dit los op en die water bly helder.`, `Dissolved insecticide, because it dissolves and the water stays clear.`], [[`'n Plastiekbottel, want dit is baie klein.`, `A plastic bottle, because it is very small.`], [`'n Ou band, want dit sink.`, `An old tyre, because it sinks.`], [`'n Blikkie, want dit is silwer.`, `A can, because it is silver.`]], [`Oplosbare besoedelaars is onsigbaar.`, `Soluble pollutants are invisible.`]),
    k(5, [`Jy gooi modderwater met opgeloste kleurstof deur 'n bak skoon sand sonder plante. Wat sal jy waarskynlik sien?`, `You pour muddy water with dissolved food colouring through a tray of clean sand with no plants. What will you probably see?`], [`Die modder bly vas, maar die water kom steeds gekleur uit.`, `The mud is caught, but the water still comes out coloured.`], [[`Die water kom heeltemal kleurloos uit.`, `The water comes out completely colourless.`], [`Al die modder gaan deur.`, `All the mud goes through.`], [`Die kleurstof bly agter en die modder gaan deur.`, `The colouring stays behind and the mud goes through.`]], [`Sand vang onoplosbare modder; opgeloste kleurstof gaan deur.`, `Sand traps insoluble mud; dissolved colouring passes through.`]),
    k(5, [`'n Vlei hou 1 000 000 liter water in die nat seisoen en laat 10 000 liter per dag vry. Hoeveel dae kan dit die rivier voed?`, `A wetland holds 1 000 000 litres in the wet season and releases 10 000 litres per day. For how many days can it feed the river?`], [`100 dae`, `100 days`], [[`10 dae`, `10 days`], [`1 000 dae`, `1 000 days`], [`10 000 dae`, `10 000 days`]], [`1 000 000 ÷ 10 000 = 100.`, `1 000 000 ÷ 10 000 = 100.`]),
    k(5, [`'n Buurman sê: "'n Bietjie kookolie in die drein is okay, die water lyk mos skoon." Wat is die beste antwoord?`, `A neighbour says: "A little cooking oil down the drain is fine, the water looks clean." What is the best reply?`], [`Olie los nie op nie; dit versamel in rioolpype en rivierwater en benadeel diere.`, `Oil does not dissolve; it builds up in sewers and river water and harms animals.`], [[`Dit is reg, olie los heeltemal op.`, `That is right, oil dissolves completely.`], [`Dit is reg, skoon water het geen probleme nie.`, `That is right, clean-looking water has no problems.`], [`Olie is eintlik goed vir riviere.`, `Oil is actually good for rivers.`]], [`Olie is onoplosbaar en bly in die omgewing.`, `Oil is insoluble and stays in the environment.`]),
  ],
};

const CLIMATE: Unit = {
  id: 'earth-climate',
  title: B(`Klimaat en klimaatsverandering`, `Climate and climate change`),
  blurb: B(`Die dekens van gas rondom die Aarde: waarom die planeet warmer word en wat ons daaraan kan doen.`, `The blanket of gas around the Earth: why the planet is warming and what we can do about it.`),
  pic: 'thermometer',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      [`Weer en klimaat`, `Weather and climate`],
      [
        `Weer is hoe die lug op 'n plek nou is: reën, wind en temperatuur vandag. Klimaat is die gewone patroon van die weer oor baie jare, gewoonlik 30 jaar of langer. Kaapstad het 'n klimaat met nat winters en droë somers. Een koue dag in 'n warm gebied verander nie die klimaat nie.`,
        `Weather is what the air is doing at a place now: today's rain, wind and temperature. Climate is the usual pattern of weather over many years, usually 30 years or more. Cape Town has a climate with wet winters and dry summers. One cold day in a warm area does not change the climate.`,
      ],
      `sun-behind-small-cloud`,
    ),
    pg(
      [`Die kweekhuis-effek`, `The greenhouse effect`],
      [
        `Sonlig verwarm die Aarde se oppervlak, en die oppervlak gee hitte terug na bo. Sekere gasse in die lug, kweekhuisgasse (koolstofdioksied, metaan en waterdamp), vang van daardie hitte vas soos 'n kombers. Dit is natuurlik en nodig: sonder dit sou die Aarde gemiddeld ongeveer −18 °C wees in plaas van ongeveer 15 °C.`,
        `Sunlight warms the Earth's surface, and the surface sends heat back upwards. Certain gases in the air, greenhouse gases (carbon dioxide, methane and water vapour), trap some of that heat like a blanket. This is natural and necessary: without it the Earth would be about −18 °C on average instead of about 15 °C.`,
      ],
      undefined,
      [
        `Venus het 'n dik lug van koolstofdioksied en is die warmste planeet, warmer as Mercurius wat nader aan die son is.`,
        `Venus has a thick air of carbon dioxide and is the hottest planet, hotter than Mercury, which is closer to the Sun.`,
      ],
      dg(
        `<rect x="0" y="0" width="400" height="300" fill="#16335c"/>
<rect x="0" y="95" width="400" height="115" fill="#cfe8f7"/>
<rect x="0" y="125" width="400" height="30" fill="#f7c6c6" opacity="0.85" stroke="#333" stroke-width="2"/>
<rect x="0" y="210" width="400" height="90" fill="#7bbf6a" stroke="#333" stroke-width="2"/>
<circle cx="50" cy="45" r="30" fill="#ffd166" stroke="#333" stroke-width="2"/>
<path d="M85 62 L150 205" stroke="#f4a300" stroke-width="5" fill="none"/>
<polygon points="156,218 140,202 158,196" fill="#f4a300"/>
<path d="M200 205 L200 40" stroke="#d62828" stroke-width="5" fill="none"/>
<polygon points="200,28 190,48 210,48" fill="#d62828"/>
<path d="M290 205 L290 160" stroke="#d62828" stroke-width="5" fill="none"/>
<path d="M290 160 C300 140 330 140 335 158 L335 190" stroke="#d62828" stroke-width="5" fill="none" stroke-dasharray="1 0"/>
<polygon points="335,205 325,185 345,185" fill="#d62828"/>`,
        [
          [`sun`, 50, 45, [`Die son`, `The Sun`], [`Stuur lig en hitte na die Aarde.`, `Sends light and heat to the Earth.`]],
          [`rays`, 118, 130, [`Sonlig`, `Sunlight`], [`Gaan maklik deur die lug en verwarm die grond.`, `Passes easily through the air and warms the ground.`]],
          [`gases`, 240, 140, [`Kweekhuisgasse`, `Greenhouse gases`], [`Vang van die hitte vas soos 'n kombers.`, `Trap some of the heat like a blanket.`]],
          [`escape`, 200, 70, [`Hitte wat ontsnap`, `Heat that escapes`], [`Gaan deur die gaping na die ruimte.`, `Passes out into space.`]],
          [`back`, 335, 170, [`Hitte teruggestuur`, `Heat sent back`], [`Word deur die gasse terug na die grond gestuur.`, `Is sent back to the ground by the gases.`]],
          [`ground`, 200, 255, [`Aarde se oppervlak`, `Earth's surface`], [`Warm op en gee hitte na bo af.`, `Warms up and gives heat upwards.`]],
        ],
      ),
    ),
    pg(
      [`Ons voeg gasse by`, `We add more gases`],
      [
        `As ons steenkool, olie en gas (fossielbrandstowwe) verbrand, kom daar meer koolstofdioksied in die lug. Boomkap verminder die plante wat dit opneem. Beeste en rysvelde gee metaan af. Koolstofdioksied in die lug het gestyg van ongeveer 0,028 % voor die fabrieke tot meer as 0,042 % nou. Die meeste van Suid-Afrika se elektrisiteit kom nog uit steenkool.`,
        `When we burn coal, oil and gas (fossil fuels), more carbon dioxide enters the air. Cutting down trees reduces the plants that take it in. Cattle and rice fields release methane. Carbon dioxide in the air has risen from about 0,028 % before factories to more than 0,042 % now. Most of South Africa's electricity still comes from coal.`,
      ],
      `factory`,
    ),
    pg(
      [`Gevolge van 'n warmer Aarde`, `Effects of a warmer Earth`],
      [
        `Sedert die 1800's het die gemiddelde temperatuur van die Aarde met ongeveer 1,2 °C gestyg. Ys en gletsers smelt, en die see styg omdat ys van die land smelt en warm water uitsit. Daar is meer hittegolwe en sterker droogtes en vloede, en koraalriwwe verbleik. Die ergste droogte in die Wes-Kaap in 2015–2018 is deur sulke veranderinge waarskynliker gemaak.`,
        `Since the 1800s the Earth's average temperature has risen by about 1,2 °C. Ice and glaciers melt, and the sea rises because ice from the land melts and warm water expands. There are more heatwaves and stronger droughts and floods, and coral reefs bleach. The severe Western Cape drought of 2015–2018 was made more likely by such changes.`,
      ],
      `snow-capped-mountain`,
      undefined,
    ),
    pg(
      [`Wat kan ons doen?`, `What can we do?`],
      [
        `Ons kan energie spaar (ligte afskakel, gloeilampe vervang met LED's), meer sonkrag en wind gebruik, bome plant, saam ry of taxi's en busse gebruik, en minder weggooi. Lande het in die Parys-ooreenkoms (2015) ooreengekom om die opwarming ver onder 2 °C te hou. Wetenskaplikes toets hul idees steeds met termometers, satelliete en ysboorkerne.`,
        `We can save energy (switch off lights, replace bulbs with LEDs), use more solar and wind power, plant trees, share rides or use taxis and buses, and throw away less. In the Paris Agreement (2015) countries agreed to keep warming well below 2 °C. Scientists keep testing their ideas with thermometers, satellites and ice cores.`,
      ],
      `leaf-fluttering-in-wind`,
    ),
  ],
  asks: [
    k(1, [`Wat is klimaat?`, `What is climate?`], [`Die gewone weerpatroon van 'n plek oor baie jare`, `The usual weather pattern of a place over many years`], [[`Die weer van vandag`, `Today's weather`], [`Net die temperatuur by nag`, `Only the temperature at night`], [`Net die wind`, `Only the wind`]], [`Klimaat is 'n lang-termyn-patroon.`, `Climate is a long-term pattern.`]),
    k(1, [`Watter gas word deur die verbranding van steenkool en olie bygevoeg?`, `Which gas is added by burning coal and oil?`], [`Koolstofdioksied`, `Carbon dioxide`], [[`Argon`, `Argon`], [`Helium`, `Helium`], [`Stikstof`, `Nitrogen`]], [`Verbranding gee koolstofdioksied af.`, `Burning releases carbon dioxide.`]),
    k(1, [`Watter een is 'n fossielbrandstof?`, `Which one is a fossil fuel?`], [`Steenkool`, `Coal`], [[`Wind`, `Wind`], [`Sonlig`, `Sunlight`], [`Water`, `Water`]], [`Steenkool is van ou plante gemaak.`, `Coal is made from ancient plants.`]),
    k(1, [`Watter een is hernubare energie?`, `Which one is renewable energy?`], [`Wind`, `Wind`], [[`Steenkool`, `Coal`], [`Petrol`, `Petrol`], [`Aardgas`, `Natural gas`]], [`Wind raak nie op nie.`, `Wind does not run out.`]),
    k(2, [`Kaapstad het gewoonlik nat winters en droë somers. Dit beskryf die stad se…`, `Cape Town usually has wet winters and dry summers. This describes the city's…`], [`klimaat`, `climate`], [[`weer vandag`, `weather today`], [`kuslyn`, `coastline`], [`vloedgebied`, `flood area`]], [`Dit is 'n patroon oor baie jare.`, `It is a pattern over many years.`]),
    k(2, [`Wat doen die kweekhuis-effek?`, `What does the greenhouse effect do?`], [`Gasse in die lug vang hitte vas en hou die Aarde warm.`, `Gases in the air trap heat and keep the Earth warm.`], [[`Die Aarde se ys word met glas bedek.`, `The Earth's ice is covered with glass.`], [`Dit verwyder alle hitte uit die lug.`, `It removes all the heat from the air.`], [`Dit maak die son koeler.`, `It makes the Sun cooler.`]], [`Die gasse werk soos 'n kombers.`, `The gases work like a blanket.`]),
    k(2, [`Hoe koud sou die Aarde gemiddeld sonder die natuurlike kweekhuis-effek wees?`, `How cold would the Earth be on average without the natural greenhouse effect?`], [`Omtrent −18 °C`, `About −18 °C`], [[`Omtrent 15 °C`, `About 15 °C`], [`Omtrent 40 °C`, `About 40 °C`], [`Omtrent 0 °C`, `About 0 °C`]], [`Dit sou bevrore wees.`, `It would be frozen.`]),
    k(2, [`Watter aktiwiteit voeg koolstofdioksied by die lug?`, `Which activity adds carbon dioxide to the air?`], [`Steenkool verbrand om elektrisiteit te maak`, `Burning coal to make electricity`], [[`Bome plant`, `Planting trees`], [`Sonpanele gebruik`, `Using solar panels`], [`'n Fiets ry`, `Riding a bicycle`]], [`Verbranding gee koolstofdioksied af.`, `Burning releases carbon dioxide.`]),
    k(2, [`Wat gebeur as ys op land smelt?`, `What happens when ice on land melts?`], [`Die water loop in die see en die seevlak styg.`, `The water flows into the sea and the sea level rises.`], [[`Die seevlak daal.`, `The sea level falls.`], [`Die see word koud.`, `The sea becomes cold.`], [`Niks gebeur nie.`, `Nothing happens.`]], [`Ys op land is by die see se water gevoeg.`, `Land ice is added to the sea's water.`]),
    k(2, [`Wat help om koolstofdioksied uit die lug te haal?`, `What helps to take carbon dioxide out of the air?`], [`Bome en ander plante`, `Trees and other plants`], [[`Fabrieke`, `Factories`], [`Motors`, `Cars`], [`Vure`, `Fires`]], [`Plante gebruik dit vir fotosintese.`, `Plants use it for photosynthesis.`]),
    k(3, [`Watter stelling gaan oor klimaat?`, `Which statement is about climate?`], [`Upington is gewoonlik warm en droog in die somer.`, `Upington is usually hot and dry in summer.`], [[`Upington het verlede Dinsdag 41 °C bereik.`, `Upington reached 41 °C last Tuesday.`], [`Dit het vanoggend in Upington gereën.`, `It rained in Upington this morning.`], [`Die wind is vandag sterk.`, `The wind is strong today.`]], [`Klimaat is die gewone patroon.`, `Climate is the usual pattern.`]),
    k(3, [`Watter stelling is reg?`, `Which statement is correct?`], [`Die natuurlike kweekhuis-effek is nodig vir lewe, maar ekstra kweekhuisgasse maak die Aarde warmer as normaal.`, `The natural greenhouse effect is needed for life, but extra greenhouse gases make the Earth warmer than normal.`], [[`Die kweekhuis-effek bestaan nie.`, `The greenhouse effect does not exist.`], [`Die kweekhuis-effek is altyd skadelik.`, `The greenhouse effect is always harmful.`], [`Meer kweekhuisgasse maak die Aarde kouer.`, `More greenhouse gases make the Earth colder.`]], [`'n Dikker kombers hou meer hitte vas.`, `A thicker blanket keeps in more heat.`]),
    k(3, [`Watter bron gee geen koolstofdioksied af terwyl dit elektrisiteit opwek nie?`, `Which source gives off no carbon dioxide while making electricity?`], [`Windplaas`, `A wind farm`], [[`Steenkoolkragstasie`, `A coal power station`], [`Petrolgenerator`, `A petrol generator`], [`Dieselgenerator`, `A diesel generator`]], [`Wind gebruik geen brandstof nie.`, `Wind uses no fuel.`]),
    k(3, [`Hoekom styg die seevlak as die planeet warmer word?`, `Why does the sea level rise as the planet gets warmer?`], [`Landys smelt in die see en warmer water sit uit.`, `Land ice melts into the sea and warmer water expands.`], [[`Die maan trek harder aan die see.`, `The Moon pulls harder on the sea.`], [`Reën val net op die see.`, `Rain falls only on the sea.`], [`Koue water neem meer plek in.`, `Cold water takes up more space.`]], [`Albei effekte laat die vlak styg.`, `Both effects raise the level.`]),
    k(3, [`Wat is 'n waarskynlike gevolg van klimaatsverandering?`, `What is a likely effect of climate change?`], [`Sterker droogtes en vloede`, `Stronger droughts and floods`], [[`Altyd koeler somers`, `Always cooler summers`], [`Geen reën meer nie`, `No more rain at all`], [`Kleiner oseane`, `Smaller oceans`]], [`Warmer lug verander reënpatrone.`, `Warmer air changes rain patterns.`]),
    k(3, [`Watter gas, benewens koolstofdioksied, word deur beeste en rysvelde afgegee en is 'n kweekhuisgas?`, `Which gas, besides carbon dioxide, is released by cattle and rice fields and is a greenhouse gas?`], [`Metaan`, `Methane`], [[`Argon`, `Argon`], [`Neon`, `Neon`], [`Stikstof`, `Nitrogen`]], [`Metaan vang ook hitte vas.`, `Methane also traps heat.`]),
    k(4, [`Koolstofdioksied het van 0,028 % na 0,042 % gestyg. Met ongeveer hoeveel persent het dit toegeneem?`, `Carbon dioxide rose from 0,028 % to 0,042 %. By about what percentage has it increased?`], [`50 %`, `50 %`], [[`14 %`, `14 %`], [`150 %`, `150 %`], [`0,014 %`, `0,014 %`]], [`0,014 ÷ 0,028 = 0,5 = 50 %.`, `0,014 ÷ 0,028 = 0,5 = 50 %.`]),
    k(4, [`'n Grafiek toon dat die Aarde se temperatuur van 1850 tot 1950 min verander het, en daarna vinniger gestyg het. Wat toon dit?`, `A graph shows that the Earth's temperature changed little from 1850 to 1950 and then rose faster. What does this show?`], [`Die opwarming het in onlangse dekades versnel.`, `The warming has sped up in recent decades.`], [[`Die Aarde het afgekoel.`, `The Earth has cooled.`], [`Daar was nooit enige verandering nie.`, `There was never any change.`], [`Die grafiek is net 'n voorspelling.`, `The graph is only a prediction.`]], [`Steiler lyn beteken vinniger verandering.`, `A steeper line means faster change.`]),
    k(4, [`'n Stad met 1 000 000 mense gee 5 ton koolstofdioksied per persoon per jaar af. Hoeveel ton word gespaar as dit met 20 % verminder?`, `A city of 1 000 000 people gives off 5 tonnes of carbon dioxide per person per year. How many tonnes are saved if it is cut by 20 %?`], [`1 000 000 ton`, `1 000 000 tonnes`], [[`100 000 ton`, `100 000 tonnes`], [`4 000 000 ton`, `4 000 000 tonnes`], [`20 000 000 ton`, `20 000 000 tonnes`]], [`5 000 000 × 0,2 = 1 000 000.`, `5 000 000 × 0,2 = 1 000 000.`]),
    k(4, [`Hoekom meet wetenskaplikes koolstofdioksied jaar ná jaar op dieselfde plek?`, `Why do scientists measure carbon dioxide at the same place year after year?`], [`Om 'n langtermyn-tendens te sien en nie net een ongewone jaar nie`, `To see a long-term trend and not just one unusual year`], [[`Omdat die gas elke jaar verdwyn`, `Because the gas disappears each year`], [`Omdat meet net een keer genoeg is`, `Because measuring only once is enough`], [`Om die plek warmer te maak`, `To make the place warmer`]], [`Klimaat is oor baie jare.`, `Climate is about many years.`]),
    k(4, [`Die seevlak styg 3 mm per jaar. Hoeveel is dit in 50 jaar?`, `The sea level rises 3 mm per year. How much is that in 50 years?`], [`15 cm`, `15 cm`], [[`1,5 cm`, `1,5 cm`], [`150 cm`, `150 cm`], [`5 cm`, `5 cm`]], [`3 × 50 = 150 mm = 15 cm.`, `3 × 50 = 150 mm = 15 cm.`]),
    k(5, [`Venus is verder van die son af as Mercurius, maar warmer. Wat stel dit voor?`, `Venus is farther from the Sun than Mercury but hotter. What does this suggest?`], [`Sy dik lug van koolstofdioksied vang baie hitte vas.`, `Its thick carbon dioxide air traps a lot of heat.`], [[`Venus is nader aan die son.`, `Venus is closer to the Sun.`], [`Venus het geen lug nie.`, `Venus has no air.`], [`Hitte raak nie by Mercurius nie.`, `Heat does not reach Mercury.`]], [`Kweekhuisgasse kan oppervlakte baie warmer maak.`, `Greenhouse gases can make a surface much warmer.`]),
    k(5, [`Iemand sê: "Dit het in Johannesburg gesneeu, dus is globale opwarming nie waar nie." Wat is die beste antwoord?`, `Someone says: "It snowed in Johannesburg, so global warming is not true." What is the best reply?`], [`Een dag se weer op een plek is nie klimaat nie; die gemiddelde oor baie jare en die hele Aarde tel.`, `One day's weather in one place is not climate; the average over many years and the whole Earth counts.`], [[`Dit is reg, een sneeudag bewys dit.`, `That is right, one snow day proves it.`], [`Sneeu kan nie in Suid-Afrika val nie.`, `Snow cannot fall in South Africa.`], [`Globale opwarming beteken dit sneeu nooit.`, `Global warming means it never snows.`]], [`Weer wissel; klimaat is die lang-termyn-gemiddelde.`, `Weather varies; climate is the long-term average.`]),
    k(5, [`Hoekom verhoog dit koolstofdioksied op twee maniere as 'n woud afgekap en verbrand word?`, `Why does clearing and burning a forest raise carbon dioxide in two ways?`], [`Verbranding laat gestoorde koolstofdioksied vry en daar is minder bome om dit op te neem.`, `Burning releases stored carbon dioxide and there are fewer trees to take it in.`], [[`Bome gee koolstofdioksied af en verbranding neem dit op.`, `Trees give out carbon dioxide and burning takes it in.`], [`Vure maak suurstof in koolstofdioksied.`, `Fires turn oxygen into carbon dioxide from nothing.`], [`Dit verhoog dit glad nie.`, `It does not raise it at all.`]], [`Meer in en minder uit.`, `More goes in and less is taken out.`]),
  ],
};

export const UNITS_EARTH3: Unit[] = [PLANET_EARTH, AIR, WEATHERING, SEDIMENTARY, SA_FOSSILS, SOIL_TYPES, WETLANDS, CLIMATE];
