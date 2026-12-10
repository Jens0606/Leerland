// Deep course "geography": units 1–9 (writer 45). Lessons in Afrikaans and English, then questions.
import { B } from './kit';
import type { Ask, Diagram, Page, Unit } from './kit';

type P2 = [string, string];
const k = (hard: 1 | 2 | 3 | 4 | 5, q: P2, a: P2, w: [P2, P2, P2], why: P2, pic?: string): Ask => ({
  q: B(...q),
  a: B(...a),
  wrong: [B(...w[0]), B(...w[1]), B(...w[2])],
  why: B(...why),
  hard,
  ...(pic ? { pic } : {}),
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

// ---------- unit 1 ----------
const settleSvg = `<rect width="400" height="300" fill="#e3f2fd"/>
<circle cx="352" cy="38" r="20" fill="#ffe082" stroke="#333" stroke-width="2"/>
<rect x="0" y="240" width="400" height="60" fill="#c5e1a5"/>
<rect x="0" y="262" width="400" height="22" fill="#b0bec5" stroke="#333" stroke-width="2"/>
<line x1="0" y1="273" x2="400" y2="273" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>
<rect x="72" y="222" width="34" height="18" fill="#ffe082" stroke="#333" stroke-width="2"/>
<line x1="72" y1="228" x2="106" y2="228" stroke="#c49000" stroke-width="2"/>
<line x1="72" y1="234" x2="106" y2="234" stroke="#c49000" stroke-width="2"/>
<rect x="18" y="196" width="46" height="44" fill="#ef9a9a" stroke="#333" stroke-width="2"/>
<polygon points="12,196 41,170 70,196" fill="#8d6e63" stroke="#333" stroke-width="2"/>
<rect x="33" y="216" width="16" height="24" fill="#fff3e0" stroke="#333" stroke-width="2"/>
<rect x="116" y="214" width="26" height="26" fill="#ffcc80" stroke="#333" stroke-width="2"/>
<polygon points="112,214 129,196 146,214" fill="#a1887f" stroke="#333" stroke-width="2"/>
<rect x="152" y="218" width="24" height="22" fill="#ffe0b2" stroke="#333" stroke-width="2"/>
<polygon points="148,218 164,202 180,218" fill="#a1887f" stroke="#333" stroke-width="2"/>
<rect x="187" y="222" width="5" height="18" fill="#8d6e63" stroke="#333" stroke-width="2"/>
<circle cx="190" cy="214" r="12" fill="#81c784" stroke="#333" stroke-width="2"/>
<rect x="204" y="198" width="30" height="42" fill="#b3e5fc" stroke="#333" stroke-width="2"/>
<rect x="210" y="206" width="7" height="8" fill="#fff"/><rect x="222" y="206" width="7" height="8" fill="#fff"/>
<rect x="210" y="222" width="7" height="8" fill="#fff"/><rect x="222" y="222" width="7" height="8" fill="#fff"/>
<rect x="242" y="200" width="24" height="40" fill="#fff3e0" stroke="#333" stroke-width="2"/>
<polygon points="242,200 254,174 266,200" fill="#ce93d8" stroke="#333" stroke-width="2"/>
<line x1="254" y1="160" x2="254" y2="174" stroke="#333" stroke-width="2"/>
<line x1="249" y1="165" x2="259" y2="165" stroke="#333" stroke-width="2"/>
<rect x="250" y="224" width="8" height="16" fill="#8d6e63"/>
<rect x="272" y="208" width="26" height="32" fill="#ffccbc" stroke="#333" stroke-width="2"/>
<rect x="270" y="208" width="30" height="8" fill="#ef5350" stroke="#333" stroke-width="2"/>
<rect x="280" y="222" width="10" height="18" fill="#fff"/>
<rect x="306" y="128" width="28" height="112" fill="#c5cae9" stroke="#333" stroke-width="2"/>
<rect x="338" y="92" width="26" height="148" fill="#d1c4e9" stroke="#333" stroke-width="2"/>
<rect x="368" y="146" width="26" height="94" fill="#bbdefb" stroke="#333" stroke-width="2"/>
<line x1="351" y1="92" x2="351" y2="76" stroke="#333" stroke-width="2"/>
<rect x="312" y="138" width="6" height="8" fill="#fff"/><rect x="322" y="138" width="6" height="8" fill="#fff"/>
<rect x="312" y="158" width="6" height="8" fill="#fff"/><rect x="322" y="158" width="6" height="8" fill="#fff"/>
<rect x="312" y="178" width="6" height="8" fill="#fff"/><rect x="322" y="178" width="6" height="8" fill="#fff"/>
<rect x="344" y="104" width="6" height="8" fill="#fff"/><rect x="353" y="104" width="6" height="8" fill="#fff"/>
<rect x="344" y="128" width="6" height="8" fill="#fff"/><rect x="353" y="128" width="6" height="8" fill="#fff"/>
<rect x="344" y="152" width="6" height="8" fill="#fff"/><rect x="353" y="152" width="6" height="8" fill="#fff"/>
<rect x="374" y="158" width="6" height="8" fill="#fff"/><rect x="383" y="158" width="6" height="8" fill="#fff"/>
<rect x="374" y="182" width="6" height="8" fill="#fff"/><rect x="383" y="182" width="6" height="8" fill="#fff"/>`;

const settlementsUnit: Unit = {
  id: 'geo-nedersettings',
  title: B('Plekke waar mense woon', 'Places where people live'),
  blurb: B('Plaas, dorpie, dorp of stad: waar woon jy?', 'Farm, village, town or city: where do you live?'),
  pic: 'houses',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Waar mense woon', 'Where people live'],
      [
        "'n Nedersetting is 'n plek waar mense woon en werk. Nedersettings het verskillende groottes: 'n plaas, 'n dorpie, 'n dorp en 'n stad. Hoe groter die nedersetting, hoe meer mense en geboue is daar. Tik op die punte in die prent om elke soort nedersetting te leer ken.",
        'A settlement is a place where people live and work. Settlements come in different sizes: a farm, a village, a town and a city. The bigger the settlement, the more people and buildings there are. Tap the dots in the picture to get to know each kind of settlement.',
      ],
      undefined,
      [
        "Johannesburg het meer as 4 miljoen inwoners, maar sommige plase in die Karoo het net 'n paar mense op duisende hektaar grond.",
        'Johannesburg has more than 4 million people, but some farms in the Karoo have only a few people living on thousands of hectares of land.',
      ],
      dg(settleSvg, [
        ['barn', 41, 220, ['Plaas', 'Farm'], ["'n Plaas het net 'n paar huise, 'n skuur en baie oop grond vir gewasse en diere.", 'A farm has only a few houses, a barn and lots of open land for crops and animals.']],
        ['field', 89, 231, ['Landerye', 'Fields'], ['Op die plaas groei die boer sy gewasse, soos mielies of koring.', 'On the farm the farmer grows crops such as maize or wheat.']],
        ['village', 129, 228, ['Dorpie', 'Village'], ["'n Dorpie is klein: 'n paar huise, 'n klein winkel en gewoonlik grondpaaie of voetpaaie.", 'A village is small: a few houses, a little shop and usually gravel roads or footpaths.']],
        ['town', 254, 212, ['Dorp', 'Town'], ["'n Dorp is groter: daar is 'n kerk, winkels, 'n skool en geteerde strate.", 'A town is bigger: it has a church, shops, a school and tarred streets.']],
        ['city', 351, 165, ['Stad', 'City'], ['In die stad is daar baie mense, hoë geboue, kantore, hospitale, taxi\'s en treine.', 'A city has very many people, tall buildings, offices, hospitals, taxis and trains.']],
        ['road', 200, 273, ['Pad', 'Road'], ["Paaie verbind nedersettings. In 'n stad is hulle breed en geteer; op die platteland dikwels grond.", 'Roads join settlements. In a city they are wide and tarred; in the countryside they are often gravel.']],
      ]),
    ),
    pg(
      ['Platteland en stad', 'Rural and urban'],
      [
        "Plase en dorpies lê op die platteland. Ons sê hulle is landelik (rural). Daar is min mense, huise lê ver van mekaar en baie mense werk met gewasse en diere. Dorpe en stede is stedelik (urban): baie mense woon naby mekaar en hulle werk in kantore, winkels en fabrieke.",
        'Farms and villages lie in the countryside. We say they are rural. There are few people, houses lie far apart and many people work with crops and animals. Towns and cities are urban: many people live close together and work in offices, shops and factories.',
      ],
      'cityscape',
    ),
    pg(
      ['Geboue en werk', 'Buildings and work'],
      [
        "Elke gebou het 'n doel. 'n Skool is vir leer, 'n hospitaal en kliniek is vir siek mense, 'n polisiestasie is vir veiligheid, 'n bakkery maak brood en 'n skuur berg die plaas se oes. Wat in 'n nedersetting is, wys watter werk mense daar doen: 'n boer, onderwyser, verpleegster, taxibestuurder of bakker.",
        'Every building has a purpose. A school is for learning, a hospital and clinic are for sick people, a police station is for safety, a bakery makes bread and a barn stores the farm\'s harvest. What is in a settlement shows what work people do there: a farmer, teacher, nurse, taxi driver or baker.',
      ],
      'school',
    ),
    pg(
      ['Waarom nedersettings ontstaan', 'Why settlements start'],
      [
        "Mense bou nie lukraak waar hulle wil nie. Hulle soek water om te drink en gewasse nat te maak, goeie grond om kos te kweek, of 'n plek om te handel, soos by 'n hawe of 'n kruispad. Kimberley het ontstaan omdat mense daar diamante gevind het.",
        'People do not just build anywhere. They look for water to drink and to water crops, good soil to grow food, or a place to trade, such as a harbour or a crossroads. Kimberley began because people found diamonds there.',
      ],
      'gem-stone',
      [
        "Kaapstad het begin by 'n hawe met varswater uit strome teen Tafelberg.",
        'Cape Town began at a harbour with fresh water from streams on Table Mountain.',
      ],
    ),
  ],
  asks: [
    k(1, ["'n Plek waar mense woon en werk, heet 'n …", 'A place where people live and work is called a …'], ['nedersetting', 'settlement'], [['kontinent', 'continent'], ['hulpbron', 'resource'], ['kaartsleutel', 'map key']], ["'n Nedersetting is enige plek waar mense woon en werk.", 'A settlement is any place where people live and work.']),
    k(1, ['Watter nedersetting is die grootste?', 'Which settlement is the biggest?'], ["'n stad", 'a city'], [["'n dorpie", 'a village'], ["'n plaas", 'a farm'], ["'n dorp", 'a town']], ["'n Stad het die meeste mense en geboue.", 'A city has the most people and buildings.'], 'cityscape'),
    k(1, ['Watter nedersetting het gewoonlik die minste mense en baie oop grond?', 'Which settlement usually has the fewest people and lots of open land?'], ["'n plaas", 'a farm'], [["'n stad", 'a city'], ["'n dorp", 'a town'], ["'n groot voorstad", 'a big suburb']], ["Plase het groot lande vir gewasse en diere, dus bly daar min mense.", 'Farms need big fields for crops and animals, so few people live there.'], 'tractor'),
    k(1, ['Wat beteken landelik (rural)?', 'What does rural mean?'], ['op die platteland, met plase en min mense', 'in the countryside, with farms and few people'], [['met baie hoë geboue en kantore', 'with many tall buildings and offices'], ['langs die see', 'next to the sea'], ['met baie taxi\'s en treine', 'with many taxis and trains']], ['Landelik is die platteland: oop grond, plase en min mense.', 'Rural means the countryside: open land, farms and few people.']),
    k(2, ['Watter een is stedelik (urban)?', 'Which one is urban?'], ['Johannesburg', 'Johannesburg'], [["'n skaapplaas in die Karoo", 'a sheep farm in the Karoo'], ["'n klein dorpie met 'n paar hutte", 'a small village with a few huts'], ["'n mielieplaas in die Vrystaat", 'a maize farm in the Free State']], ["Stede en dorpe is stedelik. Johannesburg is 'n groot stad.", 'Towns and cities are urban. Johannesburg is a big city.']),
    k(2, ['In watter gebou word siek mense versorg?', 'In which building are sick people cared for?'], ["in 'n hospitaal", 'in a hospital'], [["in 'n bakkery", 'in a bakery'], ["in 'n polisiestasie", 'in a police station'], ["in 'n skuur", 'in a barn']], ["Dokters en verpleegsters werk in 'n hospitaal of kliniek.", 'Doctors and nurses work in a hospital or clinic.'], 'hospital'),
    k(2, ["Wat is 'n boer se werk?", "What is a farmer's work?"], ['om gewasse te kweek of diere aan te hou', 'to grow crops or keep animals'], [['om passasiers in taxi\'s te ry', 'to drive passengers in taxis'], ['om siek mense te versorg', 'to care for sick people'], ['om kinders in die skool te leer', 'to teach children at school']], ['Boere werk op plase met gewasse en diere.', 'Farmers work on farms with crops and animals.'], 'tractor'),
    k(2, ["Watter een sal jy eerder in 'n stad as op 'n plaas kry?", 'Which one are you more likely to find in a city than on a farm?'], ["'n treinstasie met baie platforms", 'a railway station with many platforms'], [["'n mielieland", 'a maize field'], ["'n windpomp wat water pomp", 'a windmill pumping water'], ["'n skuur vir skape", 'a barn for sheep']], ['In stede woon baie mense en hulle moet ver reis om te werk. Dit is waarom daar treine en groot stasies is.', 'Many people live in cities and travel far to work. That is why there are trains and big stations.']),
    k(2, ["Wat is 'n dorp in grootte?", 'How big is a town?'], ["groter as 'n dorpie, maar kleiner as 'n stad", 'bigger than a village, but smaller than a city'], [["kleiner as 'n plaas", 'smaller than a farm'], ["groter as 'n stad", 'bigger than a city'], ["net so groot as 'n dorpie", 'exactly as big as a village']], ["Die volgorde van klein na groot is plaas, dorpie, dorp, stad.", 'From small to big the order is farm, village, town, city.']),
    k(2, ["Watter pad kom meer op die platteland as in 'n stad voor?", 'Which road is more likely in the countryside than in a city?'], ["'n grondpad tussen plase", 'a gravel road between farms'], [["'n breë geteerde pad met baie robotte", 'a wide tarred road with many traffic lights'], ["'n snelweg met agt bane", 'a motorway with eight lanes'], ["'n pad met 'n taxistaanplek elke honderd meter", 'a road with a taxi rank every hundred metres']], ['Op die platteland is daar min verkeer, dus is paaie dikwels grond.', 'In the countryside there is little traffic, so roads are often gravel.']),
    k(3, ["Waarom het mense dikwels langs 'n rivier gaan woon?", 'Why did people often settle next to a river?'], ['om varswater te kry om te drink en gewasse nat te maak', 'to get fresh water to drink and to water crops'], [['omdat rivierwater sout is en gewasse dit liefhet', 'because river water is salty and crops love it'], ['omdat dit nooit naby riviere reën nie', 'because it never rains near rivers'], ['omdat die grond langs riviere altyd leeg is', 'because the land next to a river is always empty']], ['Water is nodig om te lewe en om kos te kweek. Daarom het baie nedersettings by riviere begin.', 'Water is needed for life and to grow food. That is why many settlements began by rivers.']),
    k(3, ['Hoekom het Kimberley ontstaan?', 'Why did Kimberley begin?'], ['omdat mense daar diamante gevind het', 'because people found diamonds there'], [['omdat dit by die see lê', 'because it lies by the sea'], ['omdat daar \'n groot rivier met \'n hawe is', 'because there is a big river with a harbour'], ['omdat dit \'n kruispad van twee spoorlyne was en niks anders', 'because it was a crossing of two railway lines and nothing else']], ['Mense het kom werk waar diamante gemyn is, en so het die dorp gegroei.', 'People came to work where diamonds were mined, and so the town grew.'], 'gem-stone'),
    k(3, ["Watter rede pas by 'n hawe?", 'Which reason fits a harbour?'], ['skepe kan goedere inbring en uitvoer', 'ships can bring goods in and take goods out'], [['skepe kan op land ry', 'ships can drive on land'], ['seewater kan reguit gedrink word', 'sea water can be drunk straight away'], ['boere kan hul gewasse met seewater natmaak', 'farmers can water their crops with sea water']], ["By 'n hawe laai skepe goedere af en op. Mense het daar gehandel en gewoon.", 'At a harbour ships load and unload goods. People traded and lived there.'], 'ship'),
    k(3, ["Watter paar is reg?", 'Which pair is correct?'], ['landelik: plaas; stedelik: stad', 'rural: farm; urban: city'], [['landelik: stad; stedelik: plaas', 'rural: city; urban: farm'], ['landelik: kantoor; stedelik: veld', 'rural: office; urban: veld'], ['landelik: mynhoop; stedelik: dam', 'rural: mine dump; urban: dam']], ['Landelik is die platteland en stedelik is dorpe en stede.', 'Rural is the countryside and urban is towns and cities.']),
    k(3, ['Watter werk vind jy meer op die platteland as in die middel van \'n stad?', 'Which work do you find more in the countryside than in the middle of a city?'], ['om koeie te melk', 'milking cows'], [['om in \'n hoë kantoorgebou te werk', 'working in a tall office building'], ["om 'n robot te herstel", 'fixing a traffic light'], ['om in \'n winkelsentrum klere te verkoop', 'selling clothes in a shopping mall']], ['Melkboere werk op plase waar daar ruimte vir koeie is.', 'Dairy farmers work on farms where there is room for cows.'], 'cow'),
    k(3, ["Mense het by 'n kruispad gaan woon en handel. Wat het reisigers daar gedoen?", 'People settled at a crossroads and traded. What did travellers do there?'], ['gestop om te rus en te koop en verkoop', 'stopped to rest and to buy and sell'], [['gewag totdat die pad verdwyn', 'waited until the road disappeared'], ['hul kos net uit die lug gevang', 'caught their food out of the air'], ['net verby gejaag want niemand mag daar stop nie', 'only rushed past because nobody may stop there']], ['Waar paaie kruis, kom baie mense verby, so winkels en huise ontstaan daar.', 'Where roads cross, many people pass by, so shops and houses start there.']),
    k(4, ["Plek A: 40 mense, hutte, 'n voetpad en een klein winkel. Plek B: 3 miljoen mense, kantore, treine en hospitale. Watter beskrywing is reg?", 'Place A: 40 people, huts, a footpath and one little shop. Place B: 3 million people, offices, trains and hospitals. Which description is right?'], ["A is 'n dorpie en B is 'n stad", 'A is a village and B is a city'], [["A is 'n stad en B is 'n dorpie", 'A is a city and B is a village'], ["A is 'n plaas en B is 'n dorpie", 'A is a farm and B is a village'], ['A en B is albei dorpe', 'A and B are both towns']], ["Min mense en min geboue wys 'n dorpie. Miljoene mense met kantore en treine wys 'n stad.", 'Few people and few buildings mean a village. Millions of people with offices and trains mean a city.']),
    k(4, ["Hoekom is daar in 'n stad meer taxi's, busse en treine as in 'n dorpie?", 'Why are there more taxis, buses and trains in a city than in a village?'], ['baie meer mense moet oor groter afstande werk en skool toe reis', 'many more people have to travel over greater distances to work and school'], [['omdat dorpies nie paaie mag hê nie', 'because villages are not allowed to have roads'], ['omdat stedelinge nie kan loop nie', 'because city people cannot walk'], ['omdat treine net in die platteland ry', 'because trains only run in the countryside']], ["In 'n stad is baie mense en die afstande is groot, dus is vervoer belangrik.", 'In a city there are many people and long distances, so transport is important.'], 'bus'),
    k(4, ["'n Myn sluit en die werk is klaar. Wat gebeur waarskynlik met die dorp wat om die myn gegroei het?", 'A mine closes and the work is finished. What probably happens to the town that grew around the mine?'], ['baie mense trek weg om elders werk te soek', 'many people move away to look for work elsewhere'], [['die dorp word oornag \'n stad', 'the town becomes a city overnight'], ['almal bly en niks verander nie', 'everyone stays and nothing changes'], ['nog groot myne maak vanself oop', 'more big mines open by themselves']], ['Die dorp het ontstaan omdat daar werk was. Sonder werk gaan mense soek elders.', 'The town started because there was work. Without work, people look elsewhere.']),
    k(4, ["Jy beplan 'n nuwe dorp. Watter plek is die beste?", 'You are planning a new town. Which place is best?'], ['langs \'n rivier, met vrugbare grond en \'n pad wat daar kruis', 'beside a river, with fertile soil and a road that crosses there'], [['op \'n droë rotskop ver van enige water', 'on a dry rocky hill far from any water'], ["in die middel van 'n soutpan", 'in the middle of a salt pan'], ['op los sandduine sonder plante', 'on loose sand dunes without plants']], ['Water, goeie grond en paaie help mense om te leef, kos te kweek en te handel.', 'Water, good soil and roads help people to live, grow food and trade.']),
    k(4, ["'n Nedersetting het 'n hawe, 'n treinstasie, 'n taxistaanplek en baie kantore. Wat is dit waarskynlik?", 'A settlement has a harbour, a railway station, a taxi rank and many offices. What is it most likely to be?'], ["'n groot stad", 'a big city'], [["'n plaas", 'a farm'], ["'n dorpie met tien hutte", 'a village with ten huts'], ["'n skool", 'a school']], ['Hawe, stasie, taxis en kantore kom saam voor waar baie mense woon en werk: in \'n stad.', 'A harbour, station, taxis and offices occur together where many people live and work: in a city.'], 'taxi'),
    k(5, ['Watter stelling is reg?', 'Which statement is correct?'], ['Elke dorp is stedelik, maar nie elke stedelike plek is \'n stad nie.', 'Every town is urban, but not every urban place is a city.'], [["Elke stedelike plek is 'n stad.", 'Every urban place is a city.'], ['Landelike plekke het meer mense as stedelike plekke.', 'Rural places have more people than urban places.'], ["'n Plaas word stedelik as dit 'n geteerde pad het.", 'A farm becomes urban if it has a tarred road.']], ["Stedelik sluit dorpe en stede in. 'n Dorp is dus stedelik, maar nie 'n stad nie.", 'Urban includes towns and cities. A town is therefore urban but not a city.']),
    k(5, ["Watter verandering sal 'n dorpie die meeste soos 'n dorp laat lyk?", 'Which change would make a village look most like a town?'], ['meer mense, meer winkels en geteerde strate', 'more people, more shops and tarred streets'], [['minder mense en meer lande', 'fewer people and more fields'], ["net een groot skuur", 'just one big barn'], ['alle winkels sluit', 'all the shops close']], ["'n Dorp is groter as 'n dorpie met meer mense, geboue en dienste.", 'A town is bigger than a village, with more people, buildings and services.']),
    k(5, ['Waarom bly daar min mense op groot Karoo-plase, al het hulle baie grond?', 'Why do few people live on big Karoo farms, even though they have a lot of land?'], ['die grond is droog, dus het skape baie grond nodig en min mense kan daar werk', 'the land is dry, so sheep need a lot of land and few people can work there'], [['omdat mense nie van skape hou nie', 'because people do not like sheep'], ['omdat daar nie lug is nie', 'because there is no air'], ['omdat die Karoo \'n stad is', 'because the Karoo is a city']], ['In droë gebiede is daar min gras, dus het elke skaap baie grond nodig en kan min mense daar bly.', 'In dry areas there is little grass, so each sheep needs lots of land and few people can live there.']),
  ],
};

// ---------- unit 2 ----------
const routeSvg = `<rect width="400" height="300" fill="#f1f8e9"/>
<polygon points="6,72 48,18 94,72" fill="#bcaaa4" stroke="#333" stroke-width="2"/>
<polygon points="34,36 48,18 62,36 54,40 48,34 42,40" fill="#fff" stroke="#333" stroke-width="1"/>
<rect x="300" y="92" width="24" height="208" fill="#81d4fa" stroke="#333" stroke-width="2"/>
<g fill="#cfd8dc" stroke="#333" stroke-width="2"><rect x="0" y="218" width="400" height="24"/><rect x="172" y="64" width="24" height="178"/><rect x="172" y="64" width="228" height="24"/></g>
<g fill="#cfd8dc"><rect x="1" y="219" width="398" height="22"/><rect x="173" y="65" width="22" height="176"/><rect x="173" y="65" width="226" height="22"/></g>
<rect x="294" y="214" width="36" height="32" fill="#bcaaa4" stroke="#333" stroke-width="2"/>
<rect x="294" y="219" width="36" height="22" fill="#cfd8dc"/>
<rect x="40" y="178" width="36" height="38" fill="#ffe0b2" stroke="#333" stroke-width="2"/>
<polygon points="34,178 58,156 82,178" fill="#ef9a9a" stroke="#333" stroke-width="2"/>
<rect x="52" y="198" width="12" height="18" fill="#8d6e63" stroke="#333" stroke-width="2"/>
<rect x="108" y="244" width="44" height="34" fill="#ffccbc" stroke="#333" stroke-width="2"/>
<rect x="106" y="244" width="48" height="9" fill="#ef5350" stroke="#333" stroke-width="2"/>
<rect x="124" y="260" width="12" height="18" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="84" y="100" width="76" height="76" fill="#c8e6c9" stroke="#333" stroke-width="2"/>
<circle cx="104" cy="122" r="10" fill="#43a047" stroke="#333" stroke-width="2"/>
<circle cx="138" cy="124" r="10" fill="#43a047" stroke="#333" stroke-width="2"/>
<circle cx="120" cy="154" r="10" fill="#43a047" stroke="#333" stroke-width="2"/>
<rect x="208" y="138" width="32" height="44" fill="#fff3e0" stroke="#333" stroke-width="2"/>
<polygon points="208,138 224,112 240,138" fill="#ce93d8" stroke="#333" stroke-width="2"/>
<line x1="224" y1="100" x2="224" y2="112" stroke="#333" stroke-width="2"/>
<line x1="219" y1="105" x2="229" y2="105" stroke="#333" stroke-width="2"/>
<rect x="220" y="164" width="8" height="18" fill="#8d6e63"/>
<polygon points="282,28 330,10 378,28" fill="#ffb74d" stroke="#333" stroke-width="2"/>
<rect x="288" y="28" width="84" height="36" fill="#ffe082" stroke="#333" stroke-width="2"/>
<rect x="296" y="36" width="12" height="10" fill="#fff" stroke="#333" stroke-width="1"/>
<rect x="352" y="36" width="12" height="10" fill="#fff" stroke="#333" stroke-width="1"/>
<rect x="322" y="44" width="16" height="20" fill="#8d6e63" stroke="#333" stroke-width="2"/>
<path d="M58 230 H184 V76 H330" fill="none" stroke="#e53935" stroke-width="4" stroke-dasharray="9 6"/>
<circle cx="58" cy="230" r="6" fill="#43a047" stroke="#333" stroke-width="2"/>
<circle cx="330" cy="76" r="6" fill="#e53935" stroke="#333" stroke-width="2"/>`;

const routesUnit: Unit = {
  id: 'geo-bakens-roetes',
  title: B('Bakens en roetes', 'Landmarks and routes'),
  blurb: B('Kry die pad van jou huis na die skool met woorde en \'n skets.', 'Find the way from home to school in words and in a sketch.'),
  pic: 'person-walking',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Bakens help ons die pad vind', 'Landmarks help us find the way'],
      [
        "'n Baken (landmark) is 'n plek of ding wat jy maklik kan sien en onthou. Natuurlike bakens is deur die natuur gemaak, soos 'n berg, 'n rivier of 'n groot boom. Mensgemaakte bakens is deur mense gebou, soos 'n kerk, 'n brug, 'n toring of 'n winkel. 'n Goeie baken bly op dieselfde plek.",
        'A landmark is a place or thing that you can easily see and remember. Natural landmarks are made by nature, such as a mountain, a river or a big tree. Human-made landmarks are built by people, such as a church, a bridge, a tower or a shop. A good landmark stays in the same place.',
      ],
      'mountain',
      [
        'Tafelberg is een van die bekendste bakens in Suid-Afrika. Jy kan dit van baie plekke in Kaapstad sien.',
        'Table Mountain is one of the best-known landmarks in South Africa. You can see it from many places in Cape Town.',
      ],
    ),
    pg(
      ['Links, regs en reguit', 'Left, right and straight'],
      [
        "Om jou roete te beskryf, gebruik ons die woorde links, regs en reguit. Links is die kant van jou linkerhand en regs die kant van jou regterhand. Dit hang af van die rigting waarin jy kyk! As jy omdraai, ruil links en regs om. Wat links van jou was, is nou regs.",
        'To describe your route we use the words left, right and straight. Left is the side of your left hand and right is the side of your right hand. It depends on the way you are facing! If you turn around, left and right swap places. What was on your left is now on your right.',
      ],
      'left-arrow',
    ),
    pg(
      ['Die roete van die huis na die skool', 'The route from home to school'],
      [
        "Kyk na die kaart. Die roete begin by die huis (groen kolletjie). Jy loop met die pad langs, verby die winkel aan jou regterkant. By die kruising draai jy links, verby die park (links) en die kerk (regs). Aan die einde draai jy regs en kom by die skool (rooi kolletjie).",
        'Look at the map. The route starts at the house (green dot). You walk along the road, past the shop on your right. At the crossing you turn left, past the park (on your left) and the church (on your right). At the top you turn right and reach the school (red dot).',
      ],
      undefined,
      undefined,
      dg(routeSvg, [
        ['home', 58, 196, ['Huis', 'Home'], ['Hier begin die roete. Die groen kolletjie is die beginpunt.', 'The route starts here. The green dot is the starting point.']],
        ['shop', 130, 268, ['Winkel', 'Shop'], ['Die winkel is \'n mensgemaakte baken, aan jou regterkant as jy langs die onderste pad loop.', 'The shop is a human-made landmark, on your right as you walk along the bottom road.']],
        ['park', 122, 140, ['Park', 'Park'], ['Jy stap links verby die park as jy opkant loop.', 'You pass the park on your left as you walk up the road.']],
        ['church', 224, 168, ['Kerk', 'Church'], ['Die kerk is aan jou regterkant, \'n maklike baken.', 'The church is on your right, an easy landmark.']],
        ['school', 330, 52, ['Skool', 'School'], ['Die roete eindig by die skool, die rooi kolletjie.', 'The route ends at the school, the red dot.']],
        ['river', 312, 160, ['Rivier', 'River'], ['\'n Rivier is \'n natuurlike baken. Die brug laat die pad oor die water loop.', 'A river is a natural landmark. The bridge lets the road cross the water.']],
        ['hill', 50, 52, ['Koppie', 'Hill'], ['Die koppie is \'n natuurlike baken wat jy van ver kan sien.', 'The hill is a natural landmark that you can see from far away.']],
      ]),
    ),
    pg(
      ['Beskryf die roete met woorde', 'Describe the route in words'],
      [
        "Om iemand die pad te wys, sê die stappe in die regte volgorde: eers, dan, daarna, laastens. Noem bakens en straatname: “Loop reguit verby die winkel, draai links by die kerk in Mandelastraat en loop tot by die skool.” Sê nie net “daar anderkant” nie. Niemand weet waar dit is nie!",
        'To show someone the way, say the steps in the right order: first, then, next, finally. Mention landmarks and street names: “Walk straight past the shop, turn left at the church into Mandela Street and walk to the school.” Do not just say “over there”. Nobody knows where that is!',
      ],
      'speech-balloon',
    ),
    pg(
      ['Teken jou roete', 'Draw your route'],
      [
        "Om 'n roete te teken, begin by die beginpunt en eindig by die eindpunt. Teken paaie as lyne, bakens as klein prentjies en wys die draaie met pyle. Dit hoef nie presies in skaal te wees nie, maar die volgorde van die bakens en die draaie moet reg wees. Dan kan iemand anders jou skets volg.",
        'To draw a route, start at the starting point and finish at the end point. Draw roads as lines, landmarks as small pictures and show the turns with arrows. It does not have to be exactly to scale, but the order of the landmarks and the turns must be right. Then someone else can follow your sketch.',
      ],
      'pencil',
    ),
  ],
  asks: [
    k(1, ["Wat is 'n baken (landmark)?", 'What is a landmark?'], ["'n plek of ding wat jy maklik kan sien en onthou", 'a place or thing you can easily see and remember'], [["'n soort pad", 'a kind of road'], ["'n draai na links", 'a turn to the left'], ["die naam van 'n straat", 'the name of a street']], ['Bakens help ons die pad vind omdat hulle maklik raakgesien word.', 'Landmarks help us find the way because they are easy to spot.']),
    k(1, ["Watter een is 'n natuurlike baken?", 'Which one is a natural landmark?'], ["'n rivier", 'a river'], [["'n brug", 'a bridge'], ["'n taxistaanplek", 'a taxi rank'], ["'n kerk", 'a church']], ["'n Rivier is deur die natuur gemaak. Die ander drie is deur mense gebou.", 'A river is made by nature. The other three were built by people.']),
    k(1, ["Watter een is 'n mensgemaakte baken?", 'Which one is a human-made landmark?'], ["'n brug oor 'n rivier", 'a bridge over a river'], [["'n berg", 'a mountain'], ["'n rivier", 'a river'], ["'n ou baobabboom", 'an old baobab tree']], ["Mense bou brûe. 'n Berg, rivier en boom is natuurlik.", 'People build bridges. A mountain, river and tree are natural.']),
    k(1, ['Watter woord beteken om nie te draai nie?', 'Which word means not turning at all?'], ['reguit', 'straight'], [['links', 'left'], ['regs', 'right'], ['omdraai', 'turn around']], ['Reguit beteken jy loop in dieselfde rigting aan.', 'Straight means you keep walking in the same direction.']),
    k(2, ['Waarom help bakens as jy die pad moet verduidelik?', 'Why do landmarks help when you have to explain the way?'], ['hulle is maklik om te sien en te onthou, so mense weet waar om te draai', 'they are easy to see and remember, so people know where to turn'], [['hulle maak die roete korter', 'they make the route shorter'], ['hulle sê presies hoeveel kilometer dit is', 'they tell exactly how many kilometres it is'], ['hulle laat mense vinniger loop', 'they make people walk faster']], ['Bakens is merkers langs die pad wat ons herken.', 'Landmarks are markers along the way that we recognise.']),
    k(2, ['Jy staan voor die skoolhek. \'n Kerk staan aan jou linkerhand. Aan watter kant van jou is die kerk?', 'You stand in front of the school gate. A church stands at your left hand. On which side of you is the church?'], ['links', 'left'], [['regs', 'right'], ['agter jou', 'behind you'], ['reg voor jou', 'right in front of you']], ['Links is die kant van jou linkerhand.', 'Left is the side of your left hand.']),
    k(2, ['Watter aanwysing gebruik \'n baken?', 'Which instruction uses a landmark?'], ['Loop verby die winkel en draai by die kerk.', 'Walk past the shop and turn at the church.'], [['Draai links, dan regs, dan links.', 'Turn left, then right, then left.'], ['Loop 200 treë.', 'Walk 200 steps.'], ['Gaan net eers daar anderkant.', 'Just go over there first.']], ['Die winkel en die kerk is bakens waarna jy kan kyk.', 'The shop and the church are landmarks you can look for.'], 'church'),
    k(2, ["Watter aanwysing sal 'n vreemdeling die beste help?", 'Which direction would help a stranger best?'], ['Loop reguit verby die bakkery, draai links by die kerk, en die kliniek is aan jou regterkant.', 'Walk straight past the bakery, turn left at the church, and the clinic is on your right.'], [['Dit is naby die plek daar.', 'It is near the place over there.'], ['Jy kan dit nie mis nie.', 'You can’t miss it.'], ['Volg net die mense.', 'Just follow the people.']], ['Goeie aanwysings het bakens, draaie en volgorde.', 'Good directions have landmarks, turns and order.']),
    k(2, ['Watter woorde help om die stappe van \'n roete in volgorde te sê?', 'Which words help to give the steps of a route in order?'], ['eers, dan, daarna, laastens', 'first, then, next, finally'], [['groot, klein, lank, kort', 'big, small, long, short'], ['rooi, blou, groen, geel', 'red, blue, green, yellow'], ['vinnig, stadig, hard, sag', 'fast, slow, loud, soft']], ['Hierdie woorde wys die volgorde van die stappe.', 'These words show the order of the steps.']),
    k(2, ["Watter een is NIE 'n goeie baken nie?", 'Which one is NOT a good landmark?'], ["'n taxi wat net stilgehou het om 'n passasier af te laai", 'a taxi that has just stopped to drop off a passenger'], [["'n hoë kerktoring", 'a tall church tower'], ["'n groot koppie", 'a big hill'], ["'n ou brug", 'an old bridge']], ["'n Baken moet op dieselfde plek bly. 'n Taxi ry weer weg.", 'A landmark must stay in the same place. A taxi drives away again.'], 'taxi'),
    k(3, ['Jy loop met die pad langs met die opkomende son voor jou (jy loop oos). By die kruising moet jy noord gaan. Watter kant draai jy?', 'You walk along a road with the rising sun in front of you (you are walking east). At the crossing you must go north. Which way do you turn?'], ['links', 'left'], [['regs', 'right'], ['jy draai om en loop terug', 'you turn around and walk back'], ['jy loop reguit aan', 'you keep walking straight']], ['As jy oos kyk, is noord aan jou linkerkant.', 'If you face east, north is on your left.']),
    k(3, ['Op pad skool toe loop jy met die winkel aan jou regterkant verby. Op pad terug huis toe met dieselfde pad is die winkel aan jou …', 'On your way to school you walk past a shop on your right. On your way home along the same road the shop is on your …'], ['linkerkant', 'left'], [['regterkant', 'right'], ['agter jou', 'behind you'], ['voor jou', 'in front of you']], ['As jy omdraai, ruil links en regs om.', 'When you turn around, left and right swap.']),
    k(3, ['Zinhle loop van die huis af verby die bakkery, steek die stroom by die brug oor, loop verby die kerk en kom by die skool. Verby watter baken loop sy eerste?', 'Zinhle walks from home past the bakery, crosses the stream at the bridge, walks past the church and reaches the school. Which landmark does she pass first?'], ['die bakkery', 'the bakery'], [['die brug', 'the bridge'], ['die kerk', 'the church'], ['die skool', 'the school']], ['Sy gaan in die volgorde: bakkery, brug, kerk, skool.', 'She goes in the order: bakery, bridge, church, school.']),
    k(3, ['Watter twee bakens is albei natuurlik?', 'Which two landmarks are both natural?'], ["'n rivier en 'n koppie", 'a river and a hill'], [["'n kerk en 'n brug", 'a church and a bridge'], ["'n toring en 'n koppie", 'a tower and a hill'], ["'n winkel en 'n rivier", 'a shop and a river']], ['Rivier en koppie het in die natuur ontstaan. Mense het kerke, brûe, torings en winkels gebou.', 'A river and a hill formed in nature. People built churches, bridges, towers and shops.']),
    k(3, ["Jy teken 'n roete na die skool. Wat moet reg wees in jou skets?", 'You draw a route to school. What must be right in your sketch?'], ['die volgorde van die bakens en die draaie', 'the order of the landmarks and the turns'], [['die presiese kleur van elke huis', 'the exact colour of every house'], ['elke gebou presies in skaal', 'every building exactly to scale'], ['hoe oud elke gebou is', 'how old each building is']], ['Iemand moet jou skets kan volg, daarom moet die volgorde en draaie reg wees.', 'Someone must be able to follow your sketch, so the order and the turns must be right.']),
    k(3, ['Waarom is straatname nuttig in aanwysings?', 'Why are street names useful in directions?'], ['hulle sê watter pad jy moet volg', 'they say which road you must follow'], [['hulle wys hoe lank die pad is', 'they show how long the road is'], ['hulle maak die pad breër', 'they make the road wider'], ['hulle vertel hoe die weer sal wees', 'they tell what the weather will be']], ['Met \'n naam weet mens watter pad bedoel word.', 'With a name you know which road is meant.']),
    k(4, ['Thabo loop van sy huis af, draai regs, loop reguit tot by die hoek, draai links en stop by die skool. Wat moet hy doen om van die skool af huis toe te loop?', 'Thabo walks from his house, turns right, walks straight to the corner, turns left and stops at the school. What must he do to walk home from the school?'], ['terug na die hoek loop, regs draai en reguit huis toe loop', 'walk back to the corner, turn right and walk straight home'], [['terug na die hoek loop, links draai en reguit huis toe loop', 'walk back to the corner, turn left and walk straight home'], ['by die hoek reguit aanloop sonder om te draai', 'keep walking straight past the corner without turning'], ['by die skoolhek regs draai en reguit huis toe loop', 'turn right at the school gate and walk straight home']], ['Om terug te gaan, volg jy die roete agtertoe. Die draaie ruil ook om: wat links was, word regs.', 'To go back you follow the route in reverse. The turns swap too: what was left becomes right.']),
    k(4, ['Die winkel kom vóór die kerk langs die pad. Sipho sê: “Loop verby die winkel en draai dan links by die kerk.” Ayanda sê: “Draai links by die kerk en loop dan verby die winkel.” Wie het die bakens in die regte volgorde gegee?', 'The shop comes before the church along the road. Sipho says: “Walk past the shop, then turn left at the church.” Ayanda says: “Turn left at the church, then walk past the shop.” Who gave the landmarks in the right order?'], ['Sipho', 'Sipho'], [['Ayanda', 'Ayanda'], ['albei, want dit is dieselfde roete', 'both, because it is the same route'], ['nie een nie, want links is verkeerd', 'neither, because left is wrong']], ['Die winkel kom eerste, dan die kerk. Die volgorde van bakens is deel van die roete.', 'The shop comes first, then the church. The order of landmarks is part of the route.']),
    k(4, ['Jy loop om \'n blok en draai by elke hoek na links. Na vier draaie na links, waar is jy?', 'You walk around a block and turn left at every corner. After four left turns, where are you?'], ['terug waar jy begin het', 'back where you started'], [['vier blokke van waar jy begin het', 'four blocks from where you started'], ['aan die ander kant van die dorp', 'on the other side of the town'], ['op die dak', 'on the roof']], ['Vier draaie van 90° maak \'n volle kring en bring jou terug by die begin as die blok vierkantig is.', 'Four turns of 90° make a full circle and bring you back to the start if the block is square.']),
    k(4, ["Watter een is die swakste baken as iemand die roete volgende jaar wil gebruik?", 'Which one would be the poorest landmark if someone wants to use the route next year?'], ["'n tent vir 'n troue hierdie naweek", 'a tent for a wedding this weekend'], [["'n ou kerk", 'an old church'], ['die berg agter die dorp', 'the mountain behind the town'], ['die groot rivierbrug', 'the big river bridge']], ["Die tent is net tydelik. Goeie bakens bly jare lank op dieselfde plek.", 'The tent is only temporary. Good landmarks stay in the same place for years.']),
    k(4, ["Sy loop oos met die boonste pad. Die skool staan aan die noordekant van die pad. Aan watter kant van haar is die skool?", 'She walks east along the top road. The school stands on the north side of the road. On which side of her is the school?'], ['links', 'left'], [['regs', 'right'], ['agter haar', 'behind her'], ['reg voor haar', 'straight ahead of her']], ['As jy oos loop, is noord aan jou linkerkant.', 'When you walk east, north is on your left.']),
    k(5, ['\'n Vriend skryf jou roete: “Links by die winkel, regs by die kerk, links by die brug.” Jy moet dit van die skool af agtertoe loop. Wat is reg?', 'A friend writes your route: “Left at the shop, right at the church, left at the bridge.” You must walk it backwards from the school. What is right?'], ['regs by die brug, links by die kerk, regs by die winkel', 'right at the bridge, left at the church, right at the shop'], [['links by die brug, regs by die kerk, links by die winkel', 'left at the bridge, right at the church, left at the shop'], ['regs by die winkel, links by die kerk, regs by die brug', 'right at the shop, left at the church, right at the bridge'], ['links by die winkel, regs by die kerk, links by die brug', 'left at the shop, right at the church, left at the bridge']], ['Agtertoe moet die bakens in omgekeerde volgorde kom (brug, kerk, winkel) en elke draai ruil om.', 'Backwards the landmarks come in reverse order (bridge, church, shop) and every turn swaps.']),
    k(5, ['Jy staan by die skoolhek en kyk na die skool. Jy draai twee keer na regs. Waarheen kyk jy nou?', 'You stand at the school gate facing the school. You turn right twice. What are you facing now?'], ['weg van die skool af', 'away from the school'], [['na die skool', 'towards the school'], ['na jou linkerkant soos aan die begin', 'towards what was your left side at the start'], ['na die dak', 'towards the roof']], ['Twee draaie van 90° is 180°, dus kyk jy die teenoorgestelde kant toe.', 'Two turns of 90° make 180°, so you face the opposite way.']),
    k(5, ["Jy staan met die kerk aan jou regterkant. Die winkel is reg oorkant die kerk, oorkant die pad. Aan watter kant van jou is die winkel?", 'You stand with the church on your right. The shop is directly opposite the church, across the road. On which side of you is the shop?'], ['links', 'left'], [['regs', 'right'], ['agter jou', 'behind you'], ['dit hang van die kleur van die kerk af', 'it depends on the colour of the church']], ['Die winkel is aan die teenoorgestelde kant van die pad as die kerk: jou linkerkant.', 'The shop is on the opposite side of the road from the church: your left.']),
  ],
};

// ---------- unit 3 ----------
const needsSvg = `<rect width="400" height="300" fill="#fffde7"/>
<g stroke="#333" stroke-width="2" fill="none"><line x1="200" y1="150" x2="200" y2="75"/><line x1="200" y1="150" x2="293" y2="123"/><line x1="200" y1="150" x2="258" y2="223"/><line x1="200" y1="150" x2="142" y2="223"/><line x1="200" y1="150" x2="107" y2="123"/></g>
<circle cx="200" cy="150" r="38" fill="#ffe0b2" stroke="#333" stroke-width="2"/>
<circle cx="188" cy="144" r="4" fill="#333"/><circle cx="212" cy="144" r="4" fill="#333"/>
<path d="M186 160 Q200 174 214 160" fill="none" stroke="#333" stroke-width="3"/>
<circle cx="200" cy="48" r="28" fill="#bbdefb" stroke="#333" stroke-width="2"/>
<path d="M200 32 C190 46 186 52 186 58 A14 14 0 0 0 214 58 C214 52 210 46 200 32 Z" fill="#29b6f6" stroke="#333" stroke-width="2"/>
<circle cx="300" cy="120" r="28" fill="#c8e6c9" stroke="#333" stroke-width="2"/>
<circle cx="300" cy="124" r="14" fill="#ef5350" stroke="#333" stroke-width="2"/>
<path d="M300 110 Q302 100 310 98" fill="none" stroke="#333" stroke-width="2"/>
<ellipse cx="311" cy="102" rx="7" ry="4" fill="#66bb6a" stroke="#333" stroke-width="2"/>
<circle cx="262" cy="232" r="28" fill="#ffe0b2" stroke="#333" stroke-width="2"/>
<rect x="249" y="232" width="26" height="18" fill="#fff" stroke="#333" stroke-width="2"/>
<polygon points="244,232 262,214 280,232" fill="#ef9a9a" stroke="#333" stroke-width="2"/>
<circle cx="138" cy="232" r="28" fill="#f8bbd0" stroke="#333" stroke-width="2"/>
<rect x="128" y="218" width="20" height="28" rx="3" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="135" y="223" width="6" height="18" fill="#e53935"/><rect x="130" y="229" width="16" height="6" fill="#e53935"/>
<circle cx="100" cy="120" r="28" fill="#fff9c4" stroke="#333" stroke-width="2"/>
<polygon points="104,104 90,124 100,124 94,140 110,118 100,118" fill="#ffd600" stroke="#333" stroke-width="2"/>`;

const needsUnit: Unit = {
  id: 'geo-behoeftes',
  title: B('Wat alle mense nodig het', 'What all people need'),
  blurb: B('Water, kos, skuiling, gesondheid en energie: hoe kry mense dit?', 'Water, food, shelter, health and energy: how do people get them?'),
  pic: 'droplet',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Behoeftes en wense', 'Needs and wants'],
      [
        "Behoeftes is dinge wat alle mense nodig het om te lewe en gesond te bly: water, kos, skuiling (huis), gesondheidsorg en energie. Wense is dinge wat lekker is om te hê, soos speelgoed, 'n speletjiekonsole of lekkers. Jy kan sonder wense lewe, maar nie sonder behoeftes nie.",
        'Needs are things all people must have to live and stay healthy: water, food, shelter (a home), health care and energy. Wants are things that are nice to have, such as toys, a game console or sweets. You can live without wants, but not without needs.',
      ],
      undefined,
      undefined,
      dg(needsSvg, [
        ['water', 200, 48, ['Water', 'Water'], ['Ons drink water, kook daarmee en was daarmee. Ons kan net \'n paar dae sonder water leef.', 'We drink water, cook with it and wash with it. We can live only a few days without water.']],
        ['food', 300, 120, ['Kos', 'Food'], ['Kos gee ons krag om te groei, te speel en te leer.', 'Food gives us strength to grow, play and learn.']],
        ['shelter', 262, 232, ['Skuiling', 'Shelter'], ["'n Huis beskerm ons teen reën, koue, hitte en gevaar.", 'A home protects us from rain, cold, heat and danger.']],
        ['health', 138, 232, ['Gesondheidsorg', 'Health care'], ['Klinieke, dokters en verpleegsters maak ons beter as ons siek is en help ons gesond bly.', 'Clinics, doctors and nurses make us better when we are sick and help us stay healthy.']],
        ['energy', 100, 120, ['Energie', 'Energy'], ['Energie gee ons lig, warmte en krag, byvoorbeeld elektrisiteit, gas, hout of sonkrag.', 'Energy gives us light, warmth and power, for example electricity, gas, wood or sunlight.']],
      ]),
    ),
    pg(
      ['Water en kos', 'Water and food'],
      [
        "Water is die belangrikste behoefte. 'n Mens kan weke sonder kos leef, maar net 'n paar dae sonder water. Ons het skoon water nodig om te drink en om siektes te voorkom. Kos kom van plante en diere: groente, vrugte, graan, vleis, melk en eiers. Ons het 'n verskeidenheid kos nodig om gesond te bly.",
        'Water is the most important need. A person can live for weeks without food, but only a few days without water. We need clean water to drink and to prevent disease. Food comes from plants and animals: vegetables, fruit, grain, meat, milk and eggs. We need a variety of food to stay healthy.',
      ],
      'potable-water',
    ),
    pg(
      ['Skuiling, gesondheid en energie', 'Shelter, health and energy'],
      [
        "'n Huis is skuiling: dit hou ons veilig, droog en warm of koel. Gesondheidsorg beteken klinieke, hospitale en skoon omgewings sodat ons gesond bly. Energie het ons nodig vir lig, om kos te kook en om warm te bly. Dit kom van elektrisiteit, gas, paraffien, hout of die son.",
        'A home is shelter: it keeps us safe, dry and warm or cool. Health care means clinics, hospitals and clean surroundings so that we stay healthy. We need energy for light, to cook food and to keep warm. It comes from electricity, gas, paraffin, wood or the Sun.',
      ],
      'house',
    ),
    pg(
      ['Verskillende plekke, verskillende maniere', 'Different places, different ways'],
      [
        "Alle mense het dieselfde behoeftes, maar hulle vervul dit op verskillende maniere. Water kom uit 'n kraan, 'n boorgat, 'n watertenk of 'n bron. Mense woon in baksteenhuise, woonstelle, hutte of informele huise. Hulle kook op elektrisiteit, gas of 'n vuur. Dit hang af van waar hulle bly, hul klimaat en wat hulle kan kry.",
        'All people have the same needs, but they meet them in different ways. Water comes from a tap, a borehole, a water tank or a spring. People live in brick houses, flats, huts or informal houses. They cook with electricity, gas or a fire. It depends on where they live, their climate and what they can get.',
      ],
      'hut',
    ),
    pg(
      ['Genoeg en te min', 'Enough and not enough'],
      [
        "'n Hulpbron is iets wat mense gebruik om hul behoeftes te vervul. As daar nie genoeg van 'n hulpbron is nie, moet mense dit deel en versigtig gebruik. In 2018 het Kaapstad byna sonder water gebly nadat damme na jare van min reën amper leeg was. Mense het hul water ernstig beperk en so 'Dag Nul' keer.",
        'A resource is something people use to meet their needs. When there is not enough of a resource, people must share it and use it carefully. In 2018 Cape Town nearly ran out of water after the dams became almost empty after years of little rain. People cut their water use sharply and so avoided “Day Zero”.',
      ],
      'bucket',
      [
        'Tydens die droogte is Kapenaars gevra om net omtrent 50 liter water per persoon per dag te gebruik.',
        'During the drought Capetonians were asked to use only about 50 litres of water per person per day.',
      ],
    ),
  ],
  asks: [
    k(1, ['Watter een is \'n behoefte?', 'Which one is a need?'], ['water', 'water'], [["'n speelgoedmotor", 'a toy car'], ["'n rekenaarspeletjie", 'a computer game'], ["'n sonbril", 'fancy sunglasses']], ['Mense kan nie sonder water leef nie.', 'People cannot live without water.'], 'droplet'),
    k(1, ['Watter een is \'n wens?', 'Which one is a want?'], ["'n nuwe speletjiekonsole", 'a new game console'], [['skoon water', 'clean water'], ["'n huis", 'a home'], ['kos', 'food']], ['Jy kan sonder \'n speletjiekonsole leef. Water, skuiling en kos is behoeftes.', 'You can live without a game console. Water, shelter and food are needs.']),
    k(1, ['Hoe heet \'n plek wat ons teen reën en koue beskerm?', 'What do we call a place that protects us from rain and cold?'], ['skuiling', 'shelter'], [['energie', 'energy'], ['hulpbron', 'resource'], ['oes', 'harvest']], ["'n Huis is skuiling.", 'A home is shelter.'], 'house'),
    k(1, ['Klinieke en dokters help ons behoefte aan …', 'Clinics and doctors help meet our need for …'], ['gesondheidsorg', 'health care'], [['skuiling', 'shelter'], ['kos', 'food'], ['energie', 'energy']], ['Gesondheidsorg beteken om siek mense te help en gesond te bly.', 'Health care means helping sick people and staying healthy.'], 'hospital'),
    k(2, ['Watter twee dinge is albei behoeftes?', 'Which two things are both needs?'], ['kos en water', 'food and water'], [["'n fiets en 'n speletjie", 'a bicycle and a game'], ["'n televisie en 'n foon", 'a television and a phone'], ["'n swembad en lekkers", 'a swimming pool and sweets']], ['Kos en water het alle mense nodig om te lewe.', 'All people need food and water to live.']),
    k(2, ['Watter een is \'n bron van energie?', 'Which one is a source of energy?'], ['sonlig op sonpanele', 'sunlight on solar panels'], [["'n baksteenmuur", 'a brick wall'], ["'n watertenk", 'a water tank'], ["'n pad", 'a road']], ['Sonpanele maak elektrisiteit uit sonlig.', 'Solar panels make electricity from sunlight.']),
    k(2, ['Hoe lank kan \'n mens sonder water leef?', 'How long can a person live without water?'], ["net 'n paar dae", 'only a few days'], [["'n paar maande", 'a few months'], ['baie weke', 'many weeks'], ['amper \'n jaar', 'almost a year']], ["Ons liggaam het gou water nodig. 'n Mens oorleef nie lank sonder nie.", 'Our body needs water soon. A person does not survive long without it.']),
    k(2, ['Waarom het mense skuiling nodig?', 'Why do people need shelter?'], ['om hulle teen weer en gevaar te beskerm', 'to protect them from weather and danger'], [['om speelgoed te bêre', 'to store toys'], ['om kos te kweek', 'to grow food'], ['om water te maak', 'to make water']], ["'n Huis hou ons droog, warm of koel en veilig.", 'A home keeps us dry, warm or cool and safe.']),
    k(2, ['Watter een wys iemand wat die behoefte aan kos vervul?', 'Which one shows someone meeting the need for food?'], ['groente in \'n tuin kweek', 'growing vegetables in a garden'], [['sokker speel', 'playing soccer'], ["'n speelgoed koop", 'buying a toy'], ["'n prent skilder", 'painting a picture']], ['Groente is kos. Wie dit kweek, vervul die behoefte aan kos.', 'Vegetables are food. Someone who grows them is meeting the need for food.'], 'seedling'),
    k(2, ['Watter een is \'n manier om water te kry waar daar geen krane is nie?', 'Which one is a way to get water where there are no taps?'], ["'n boorgat wat water uit die grond pomp", 'a borehole pumping water from underground'], [["'n yskas", 'a fridge'], ["'n vulstasie", 'a petrol station'], ["'n geteerde pad", 'a tarred road']], ["'n Boorgat bring grondwater op.", 'A borehole brings groundwater up.']),
    k(3, ['Een gesin kook op elektrisiteit en \'n ander op \'n houtvuur. Watter behoefte vervul albei?', 'One family cooks on electricity and another on a wood fire. Which need are both meeting?'], ['energie', 'energy'], [['skuiling', 'shelter'], ['gesondheidsorg', 'health care'], ['vervoer', 'transport']], ['Elektrisiteit en hout is albei bronne van energie vir kook.', 'Electricity and wood are both sources of energy for cooking.']),
    k(3, ['Waarom bly mense in verskillende soorte huise?', 'Why do people live in different kinds of homes?'], ['hulle gebruik wat hulle kan kry en wat by die klimaat pas', 'they use what they can get and what suits the climate'], [['omdat net een soort huis reën keer', 'because only one kind of house keeps out rain'], ['omdat mense nie skuiling nodig het nie', 'because people do not need shelter'], ['omdat wette sê almal moet in hutte bly', 'because laws say everyone must live in huts']], ['Skuiling vervul dieselfde behoefte, maar dit lyk anders volgens materiaal, klimaat en geld.', 'Shelter meets the same need but looks different according to materials, climate and money.']),
    k(3, ['\'n Kind raak siek en daar is nie naby \'n kliniek nie. Watter behoefte word swak vervul?', 'A child becomes sick and there is no clinic nearby. Which need is being met poorly?'], ['gesondheidsorg', 'health care'], [['kos', 'food'], ['skuiling', 'shelter'], ['energie', 'energy']], ['Sonder kliniek of dokter is gesondheidsorg moeilik.', 'Without a clinic or doctor, health care is difficult.']),
    k(3, ['Watter lys het net behoeftes?', 'Which list has only needs?'], ['water, kos, skuiling', 'water, food, shelter'], [['water, speelgoed, skuiling', 'water, toys, shelter'], ['kos, speelgoedrobot, kliniek', 'food, toy robot, clinic'], ['energie, speelgoedmotor, kos', 'energy, toy car, food']], ['Speelgoed is wense. Water, kos, skuiling, gesondheidsorg en energie is behoeftes.', 'Toys are wants. Water, food, shelter, health care and energy are needs.']),
    k(3, ['In 2018 was Kaapstad se damme byna leeg. Wat het mense gedoen?', 'In 2018 Cape Town’s dams were almost empty. What did people do?'], ['hulle het baie minder water gebruik en dit gedeel', 'they used much less water and shared it'], [['hulle het seewater reguit na die huise gepyp', 'they piped sea water straight to the houses'], ['hulle het oornag hoër damme gebou', 'they built higher dams overnight'], ['hulle het opgehou water nodig hê', 'they stopped needing water']], ['Toe water skaars was, het mense minder gebruik, sodat dit langer sou hou.', 'When water was scarce people used less so that it would last longer.']),
    k(3, ['As daar nie genoeg van \'n hulpbron vir almal is nie, wat is die regverdigste oplossing?', 'When there is not enough of a resource for everyone, what is the fairest solution?'], ['om dit te deel en versigtig te gebruik', 'to share it and use it carefully'], [['om dit alles vir die sterkstes te gee', 'to give it all to the strongest'], ['om dit so vinnig moontlik te gebruik', 'to use it as fast as possible'], ['om dit te ignoreer', 'to ignore it']], ['Deel en spaar sodat almal wat nodig het, iets kry.', 'Sharing and saving means everyone gets something of what they need.']),
    k(4, ["'n Skool kry water uit 'n boorgat en elektrisiteit van sonpanele. Watter twee behoeftes word vervul?", 'A school gets water from a borehole and electricity from solar panels. Which two needs are being met?'], ['water en energie', 'water and energy'], [['kos en gesondheidsorg', 'food and health care'], ['skuiling en kos', 'shelter and food'], ['gesondheidsorg en skuiling', 'health care and shelter']], ['Die boorgat gee water en die sonpanele gee energie.', 'The borehole gives water and the solar panels give energy.']),
    k(4, ['Mense in koue bergstreke bou dikwels huise met dik mure en klein vensters. Mense in baie warm streke gebruik dikwels grasdakke. Wat wys dit?', 'People in cold mountain areas often build houses with thick walls and small windows. People in very hot areas often use thatched roofs. What does this show?'], ['mense bou skuiling wat by die klimaat en materiaal pas', 'people build shelter that suits the climate and the materials'], [['almal moet dieselfde tipe huis hê', 'everyone must have the same type of house'], ['koue plekke het nie skuiling nodig nie', 'cold places do not need shelter'], ['huise is wense, nie behoeftes nie', 'houses are wants, not needs']], ['Die behoefte aan skuiling is dieselfde, maar die oplossing verskil volgens klimaat.', 'The need for shelter is the same, but the solution differs with the climate.']),
    k(4, ['Waar word die behoefte aan gesondheidsorg die beste vervul?', 'Where is the need for health care best met?'], ["in 'n gebied met 'n kliniek binne stapafstand", 'in an area with a clinic within walking distance'], [["in 'n gebied waar die naaste kliniek 80 km weg is en daar geen vervoer is nie", 'in an area where the nearest clinic is 80 km away and there is no transport'], ["in 'n gebied waar die kliniek gesluit is", 'in an area where the clinic is closed'], ["in 'n gebied sonder enige dokter of verpleegster", 'in an area without any doctor or nurse']], ["As gesondheidsorg naby is, kan mense gou hulp kry.", 'When health care is near, people can get help quickly.']),
    k(4, ['Watter stelling oor behoeftes is waar?', 'Which statement about needs is true?'], ['Alle mense het dieselfde behoeftes, maar vervul dit op verskillende maniere.', 'All people have the same needs, but meet them in different ways.'], [['Wense is belangriker as behoeftes.', 'Wants are more important than needs.'], ['Almal vervul hul behoeftes op presies dieselfde manier.', 'Everyone meets their needs in exactly the same way.'], ['Behoeftes verander elke dag heeltemal.', 'Needs change completely every day.']], ['Elkeen het water, kos, skuiling, gesondheid en energie nodig, maar hoe hulle dit kry, verskil.', 'Everyone needs water, food, shelter, health and energy, but how they get them differs.']),
    k(4, ['Elektrisiteit is beperk. Wat help die meeste dat daar genoeg vir almal is?', 'Electricity is limited. What helps most to make sure there is enough for everyone?'], ['minder gebruik, byvoorbeeld ligte afskakel as jy \'n kamer verlaat', 'using less, for example switching off lights when you leave a room'], [['alle ligte dag en nag aanlaat', 'leaving all the lights on day and night'], ['meer toestelle aanskakel', 'switching on more appliances'], ['die krag ignoreer en hoop dit duur lank', 'ignoring the power and hoping it lasts']], ['As elkeen minder gebruik, hou dieselfde hulpbron langer.', 'If everyone uses less, the same resource lasts longer.'], 'high-voltage'),
    k(5, ['\'n Droogte vernietig die mieliesoes. Watter behoefte van mense in die stad word die meeste direk geraak?', 'A drought ruins the maize harvest. Which need of people in the city is most directly affected?'], ['kos', 'food'], [['skuiling', 'shelter'], ['gesondheidsorg', 'health care'], ['energie vir ligte', 'energy for lights']], ['Mielies is kos. As daar min is, word kos skaarser en duurder, ook vir stadsmense.', 'Maize is food. If there is less, food becomes scarcer and more expensive, also for city people.'], 'ear-of-corn'),
    k(5, ["Dorp A het een boorgat vir 500 mense. Dorp B het 'n kraan in elke erf. Watter stelling is reg?", 'Town A has one borehole for 500 people. Town B has a tap in every yard. Which statement is correct?'], ['Albei het water nodig, maar dorp A moet dit meer deel en beplan.', 'Both need water, but town A must share and plan more.'], [['Dorp A het nie water nodig nie.', 'Town A does not need water.'], ['Dorp B het minder water nodig as dorp A.', 'Town B needs less water than town A.'], ['Dorp A kan sonder water leef.', 'Town A can live without water.']], ['Die behoefte is dieselfde, maar waar water moeiliker verkry word, moet mense dit versigtiger deel.', 'The need is the same, but where water is harder to get people must share it more carefully.']),
    k(5, ['Kaapstad het gedurende die droogte \'n grens van 50 liter per persoon per dag gestel. \'n Dorp met 10 000 mense moet by daardie grens bly. Hoeveel liter per dag is dit altesaam?', 'During the drought Cape Town set a limit of 50 litres per person per day. A town of 10 000 people must stay within that limit. How many litres per day is that altogether?'], ['500 000 liter', '500 000 litres'], [['50 000 liter', '50 000 litres'], ['5 000 000 liter', '5 000 000 litres'], ['5 000 liter', '5 000 litres']], ['10 000 × 50 = 500 000. Eers 10 000 × 5 = 50 000, dan × 10.', '10 000 × 50 = 500 000. First 10 000 × 5 = 50 000, then × 10.']),
  ],
};

// ---------- unit 4 ----------
const cupSvg = `<rect x="8" y="8" width="184" height="284" rx="10" fill="#e3f2fd" stroke="#333" stroke-width="2"/>
<rect x="208" y="8" width="184" height="284" rx="10" fill="#fff8e1" stroke="#333" stroke-width="2"/>
<rect x="56" y="200" width="130" height="10" fill="#bcaaa4" stroke="#333" stroke-width="2"/>
<path d="M138 126 C174 122 176 176 131 180" fill="none" stroke="#333" stroke-width="12"/>
<path d="M138 126 C174 122 176 176 131 180" fill="none" stroke="#f48fb1" stroke-width="7"/>
<polygon points="68,110 138,110 128,200 78,200" fill="#f48fb1" stroke="#333" stroke-width="2"/>
<ellipse cx="24" cy="155" rx="13" ry="9" fill="#fff" stroke="#333" stroke-width="2"/>
<circle cx="27" cy="155" r="4" fill="#333"/>
<line x1="42" y1="155" x2="60" y2="155" stroke="#333" stroke-width="3"/>
<polygon points="64,155 54,150 54,160" fill="#333"/>
<ellipse cx="296" cy="36" rx="13" ry="9" fill="#fff" stroke="#333" stroke-width="2"/>
<circle cx="296" cy="38" r="4" fill="#333"/>
<line x1="296" y1="52" x2="296" y2="100" stroke="#333" stroke-width="3"/>
<polygon points="296,108 290,96 302,96" fill="#333"/>
<rect x="338" y="158" width="44" height="24" rx="11" fill="#f48fb1" stroke="#333" stroke-width="2"/>
<circle cx="296" cy="170" r="46" fill="#f48fb1" stroke="#333" stroke-width="2"/>
<circle cx="296" cy="170" r="37" fill="#8d6e63" stroke="#333" stroke-width="2"/>`;

const keyMapSvg = `<rect x="15" y="15" width="255" height="270" fill="#f1f8e9" stroke="#333" stroke-width="2"/>
<path d="M45 15 C70 80 125 95 112 165 S62 235 92 285" fill="none" stroke="#4fc3f7" stroke-width="12"/>
<path d="M15 170 H270" fill="none" stroke="#bdbdbd" stroke-width="10"/>
<g fill="#e57373" stroke="#333" stroke-width="2"><rect x="142" y="107" width="16" height="16"/><rect x="168" y="107" width="16" height="16"/><rect x="194" y="107" width="16" height="16"/><rect x="142" y="197" width="16" height="16"/><rect x="170" y="197" width="16" height="16"/></g>
<rect x="228" y="76" width="18" height="18" fill="#ce93d8" stroke="#333" stroke-width="2"/>
<line x1="237" y1="79" x2="237" y2="91" stroke="#333" stroke-width="2"/><line x1="232" y1="84" x2="242" y2="84" stroke="#333" stroke-width="2"/>
<polygon points="222,196 235,220 209,220" fill="#ffd54f" stroke="#333" stroke-width="2"/>
<g fill="#66bb6a" stroke="#333" stroke-width="2"><circle cx="170" cy="62" r="8"/><circle cx="188" cy="50" r="8"/><circle cx="205" cy="68" r="8"/><circle cx="50" cy="236" r="8"/><circle cx="38" cy="205" r="8"/></g>
<rect x="282" y="15" width="106" height="270" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="292" y="25" width="86" height="12" fill="#cfd8dc"/>
<g fill="#cfd8dc"><rect x="322" y="62" width="54" height="8"/><rect x="322" y="100" width="54" height="8"/><rect x="322" y="138" width="54" height="8"/><rect x="322" y="176" width="54" height="8"/><rect x="322" y="214" width="54" height="8"/><rect x="322" y="252" width="54" height="8"/></g>
<rect x="293" y="59" width="14" height="14" fill="#e57373" stroke="#333" stroke-width="2"/>
<rect x="293" y="97" width="14" height="14" fill="#ce93d8" stroke="#333" stroke-width="2"/>
<line x1="300" y1="100" x2="300" y2="108" stroke="#333" stroke-width="2"/><line x1="296" y1="103" x2="304" y2="103" stroke="#333" stroke-width="2"/>
<polygon points="300,134 309,150 291,150" fill="#ffd54f" stroke="#333" stroke-width="2"/>
<line x1="290" y1="180" x2="312" y2="180" stroke="#bdbdbd" stroke-width="10"/>
<line x1="290" y1="218" x2="312" y2="218" stroke="#4fc3f7" stroke-width="10"/>
<circle cx="300" cy="256" r="8" fill="#66bb6a" stroke="#333" stroke-width="2"/>`;

const planUnit: Unit = {
  id: 'geo-planaansig-simbole',
  title: B('Planaansig, simbole en kaartsleutels', 'Plan view, symbols and keys'),
  blurb: B('Kyk soos \'n voël: hoe kaarte van bo af gemaak word.', 'Look like a bird: how maps are drawn from above.'),
  pic: 'compass',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Van die sy en van bo', 'From the side and from above'],
      [
        "Ons kan dieselfde ding op verskillende maniere sien. Van die sy af (syaansig) sien jy hoe hoog dit is. Van bo af sien jy dit soos 'n voël, en dit heet die planaansig (plan view). Kaarte word altyd in planaansig geteken: asof jy reguit afkyk op die grond.",
        'We can see the same thing in different ways. From the side (side view) you see how tall it is. From above you see it like a bird does, and this is called the plan view. Maps are always drawn in plan view: as if you are looking straight down at the ground.',
      ],
      'bird',
    ),
    pg(
      ['\'n Koppie van die sy en van bo', 'A cup from the side and from above'],
      [
        "Van die sy af het 'n koppie 'n handvatsel en 'n voet. Van bo af sien jy 'n sirkel met 'n klein uitsteeksel vir die handvatsel. Elke voorwerp lyk anders in planaansig: 'n boks word 'n reghoek, 'n bord word 'n sirkel en 'n appel word ook amper 'n sirkel.",
        'From the side a cup has a handle and a base. From above you see a circle with a small bump for the handle. Every object looks different in plan view: a box becomes a rectangle, a plate becomes a circle and an apple also becomes almost a circle.',
      ],
      undefined,
      undefined,
      dg(cupSvg, [
        ['side', 103, 160, ['Syaansig', 'Side view'], ['Van die sy af sien jy die hoogte, die handvatsel en die vorm van die koppie.', 'From the side you see the height, the handle and the shape of the cup.']],
        ['eyeside', 24, 155, ['Kyk van die sy af', 'Looking from the side'], ['Hier staan die kyker langs die koppie en kyk reguit daarna.', 'The viewer stands next to the cup and looks straight at it.']],
        ['handle', 160, 152, ['Handvatsel', 'Handle'], ['In die syaansig is die handvatsel \'n lus aan die kant.', 'In the side view the handle is a loop at the side.']],
        ['eyetop', 296, 36, ['Kyk van bo af', 'Looking from above'], ['Die kyker kyk reguit af op die koppie. Dit gee die planaansig.', 'The viewer looks straight down on the cup. This gives the plan view.']],
        ['plan', 296, 170, ['Planaansig', 'Plan view'], ['Van bo sien jy die ronde rand van die koppie as \'n sirkel.', 'From above you see the round rim of the cup as a circle.']],
        ['planhandle', 364, 170, ['Handvatsel van bo', 'Handle from above'], ['Van bo af is die handvatsel net \'n klein uitsteeksel.', 'From above the handle is only a small bump.']],
      ]),
    ),
    pg(
      ['Simbole en sleutels', 'Symbols and keys'],
      [
        "Op 'n kaart is daar nie plek om elke ding in detail te teken nie. Daarom gebruik ons simbole: klein, eenvoudige prentjies, kolle, lyne en kleure wat vir regte dinge staan. Die kaartsleutel (key of legend) verduidelik wat elke simbool beteken. Lees altyd eers die sleutel! Dieselfde simbool kan op 'n ander kaart iets anders beteken.",
        'On a map there is no room to draw everything in detail. That is why we use symbols: small, simple pictures, dots, lines and colours that stand for real things. The map key (also called the legend) explains what each symbol means. Always read the key first! The same symbol can mean something different on another map.',
      ],
      'compass',
    ),
    pg(
      ['\'n Kaart met \'n sleutel lees', 'Reading a map with a key'],
      [
        "Hier is 'n kaart van 'n klein dorp in planaansig. Die sleutel is aan die regterkant: rooi blokkies is huise, 'n pers blok met 'n kruis is die kerk, 'n geel driehoek is die skool, 'n grys lyn is 'n pad, 'n blou lyn is 'n rivier en groen sirkels is bome. Soek elke simbool op die kaart.",
        'Here is a map of a small town in plan view. The key is on the right: red squares are houses, a purple block with a cross is the church, a yellow triangle is the school, a grey line is a road, a blue line is a river and green circles are trees. Find each symbol on the map.',
      ],
      undefined,
      undefined,
      dg(keyMapSvg, [
        ['house', 176, 115, ['Huis', 'House'], ['Rooi blokkies is huise. Hier is drie langs mekaar noord van die pad.', 'Red squares are houses. Here are three in a row north of the road.']],
        ['church', 237, 85, ['Kerk', 'Church'], ['Die pers blok met die kruis is die kerk.', 'The purple block with the cross is the church.']],
        ['school', 222, 212, ['Skool', 'School'], ['Die geel driehoek is die skool.', 'The yellow triangle is the school.']],
        ['road', 235, 170, ['Pad', 'Road'], ['Die grys lyn is \'n pad.', 'The grey line is a road.']],
        ['river', 93, 88, ['Rivier', 'River'], ['Die blou lyn is \'n rivier.', 'The blue line is a river.']],
        ['key', 335, 31, ['Sleutel', 'Key'], ['Die sleutel wys wat elke simbool beteken.', 'The key shows what each symbol means.']],
      ]),
    ),
    pg(
      ['Groot en klein skaal', 'Large and small scale'],
      [
        "Alles op 'n kaart word kleiner geteken, maar altyd in dieselfde verhouding. Dit is die skaal. As 1 cm op die plan vir 1 m in die klas staan, is 'n klas wat 6 m lank is, 6 cm op die plan. 'n Grootskaalkaart wys 'n klein gebied met baie besonderhede, soos jou skool. 'n Kleinskaalkaart wys 'n groot gebied met min besonderhede, soos Suid-Afrika.",
        'Everything on a map is drawn smaller, but always in the same proportion. This is the scale. If 1 cm on the plan stands for 1 m in the classroom, a classroom that is 6 m long is 6 cm on the plan. A large-scale map shows a small area with a lot of detail, such as your school. A small-scale map shows a large area with little detail, such as South Africa.',
      ],
      'straight-ruler',
    ),
  ],
  asks: [
    k(1, ['Plan view (planaansig) beteken om te kyk van …', 'Plan view means looking from …'], ['bo af', 'above'], [['die sy', 'the side'], ['onder af', 'below'], ['agter', 'behind']], ['Planaansig is soos \'n voël se oog: reguit af.', 'Plan view is like a bird’s eye: straight down.']),
    k(1, ['Wat verduidelik wat die simbole op \'n kaart beteken?', 'What explains what the symbols on a map mean?'], ['die kaartsleutel', 'the map key'], [['die titel', 'the title'], ['die rand', 'the border'], ['die noordpyl', 'the north arrow']], ['Die sleutel (legend) is die lys van simbole en wat hulle beteken.', 'The key (legend) is the list of symbols and what they mean.']),
    k(1, ["'n Ronde bord van bo af gesien, lyk soos 'n …", 'A round plate seen from above looks like a …'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['ster', 'star']], ["Die bord is rond, dus sien jy van bo 'n sirkel.", 'The plate is round, so from above you see a circle.']),
    k(1, ["Hoe heet 'n klein prentjie op 'n kaart wat vir iets regs staan?", 'What do we call a small picture on a map that stands for something real?'], ["'n simbool", 'a symbol'], [["'n skaal", 'a scale'], ["'n rigting", 'a direction'], ["'n kompas", 'a compass']], ['Simbole staan vir regte dinge soos huise, paaie en riviere.', 'Symbols stand for real things such as houses, roads and rivers.']),
    k(2, ["Watter aansig van 'n koppie wys die ronde opening as 'n sirkel?", 'Which view of a cup shows the round opening as a circle?'], ['reg van bo af', 'straight from above'], [['van die sy af', 'from the side'], ['van voor af', 'from the front'], ['van agter af', 'from behind']], ['Van bo af kyk jy in die koppie en sien die ronde rand.', 'From above you look into the cup and see the round rim.']),
    k(2, ['Waarom gebruik kaarte simbole?', 'Why do maps use symbols?'], ['om baie dinge duidelik in min spasie te wys', 'to show many things clearly in little space'], [['omdat mense nie kan lees nie', 'because people cannot read'], ['omdat regte dinge te swaar is', 'because real things are too heavy'], ['om die kaart ouerwets te laat lyk', 'to make the map look old-fashioned']], ['Simbole is klein en eenvoudig, so die kaart bly netjies.', 'Symbols are small and simple, so the map stays neat.']),
    k(2, ["In 'n kaartsleutel staan 'n blou lyn vir 'n rivier. Wat wys 'n blou lyn op die kaart?", 'In a map key a blue line stands for a river. What does a blue line on the map show?'], ["'n rivier", 'a river'], [["'n pad", 'a road'], ["'n spoorlyn", 'a railway line'], ["'n heining", 'a fence']], ['Die sleutel sê blou lyn is rivier.', 'The key says a blue line is a river.']),
    k(2, ["'n Skoenboks van bo af gesien, lyk soos 'n …", 'A shoebox seen from above looks like a …'], ['reghoek', 'rectangle'], [['sirkel', 'circle'], ['driehoek', 'triangle'], ['kruis', 'cross']], ["Die bokant van 'n boks is 'n reghoek.", 'The top of a box is a rectangle.']),
    k(2, ["Jy kry 'n nuwe kaart. Wat doen jy eerste?", 'You get a new map. What do you do first?'], ['kyk wat die simbole in die sleutel beteken', 'look at what the symbols in the key mean'], [['kleur dit in', 'colour it in'], ['skeur die sleutel af', 'tear off the key'], ['tel al die paaie', 'count all the roads']], ['Sonder die sleutel kan jy nie die simbole verstaan nie.', 'Without the key you cannot understand the symbols.']),
    k(2, ["Hoe teken ons gewoonlik 'n tafel op 'n plan van 'n klaskamer?", 'How do we usually draw a table on a plan of a classroom?'], ["as 'n reghoek, van bo af gesien", 'as a rectangle seen from above'], [["as 'n driehoek van die sy af", 'as a triangle from the side'], ['met vier lang bene wat opstaan', 'with four long legs sticking up'], ["as 'n sirkel met 'n handvatsel", 'as a circle with a handle']], ["'n Plan wys die vorm van bo, dus is 'n tafelblad 'n reghoek.", 'A plan shows the shape from above, so a tabletop is a rectangle.']),
    k(3, ["'n Boom van bo af gesien, lyk soos …", 'A tree seen from above looks like …'], ["'n ronde groen vorm (die blare)", 'a round green shape (the leaves)'], [["'n lang bruin lyn", 'a long brown line'], ["'n driehoek met 'n stam", 'a triangle with a trunk'], ["'n reghoek wat regop staan", 'a rectangle standing upright']], ['Van bo sien jy die blaredak en nie die stam nie.', 'From above you see the crown of leaves and not the trunk.']),
    k(3, ['Watter stelling oor kaartsimbole is waar?', 'Which statement about map symbols is true?'], ['dieselfde simbool kan op verskillende kaarte iets anders beteken, dus lees jy die sleutel', 'the same symbol can mean something different on different maps, so you read the key'], [['elke simbool beteken op alle kaarte dieselfde', 'every symbol means the same on all maps'], ['simbole moet altyd rooi wees', 'symbols must always be red'], ['simbole is altyd regte foto\'s', 'symbols are always real photographs']], ["Elke kaart het sy eie sleutel, so jy moet dit altyd lees.", 'Every map has its own key, so you must always read it.']),
    k(3, ["'n Skoen van bo af gesien, lyk soos …", 'A shoe seen from above looks like …'], ["'n lang vorm soos 'n voetspoor", 'a long shape like a footprint'], [["'n volmaakte sirkel", 'a perfect circle'], ["'n klein vierkant", 'a small square'], ["'n hoë reghoek wat regop staan", 'a tall rectangle standing upright']], ['Van bo sien jy die omtrek: lank en effens smaller by die hak.', 'From above you see the outline: long and slightly narrower at the heel.']),
    k(3, ["'n Kaart van jou skool wys elke klaskamer en elke boom. Is dit 'n groot- of kleinskaalkaart?", 'A map of your school shows every classroom and every tree. Is it a large-scale or small-scale map?'], ['grootskaal', 'large-scale'], [['kleinskaal', 'small-scale'], ['geen skaal nie', 'no scale'], ['dit is nie \'n kaart nie', 'it is not a map']], ["'n Klein gebied met baie besonderhede is grootskaal.", 'A small area with lots of detail is large-scale.']),
    k(3, ["'n Kaart van die hele Afrika wat net lande en groot stede wys, is …", 'A map of the whole of Africa showing only countries and big cities is …'], ['kleinskaal', 'small-scale'], [['grootskaal', 'large-scale'], ['\'n plan van \'n klaskamer', 'a plan of a classroom'], ['\'n syaansig', 'a side view']], ["'n Groot gebied met min besonderhede is kleinskaal.", 'A large area with little detail is small-scale.']),
    k(3, ["Sleutel: rooi blokkie = huis, groen sirkel = boom, rooi kruis = hospitaal. Die kaart wys 12 rooi blokkies, 3 groen sirkels en 1 rooi kruis. Hoeveel huise en hospitale is daar altesaam?", 'Key: red square = house, green circle = tree, red cross = hospital. The map shows 12 red squares, 3 green circles and 1 red cross. How many houses and hospitals are there altogether?'], ['13', '13'], [['12', '12'], ['16', '16'], ['4', '4']], ['12 huise + 1 hospitaal = 13. Die sirkels is bome.', '12 houses + 1 hospital = 13. The circles are trees.']),
    k(4, ["'n Keël (soos 'n ysroomkeël met die punt na bo) van bo af gesien, lyk soos …", 'A cone (like an ice-cream cone with the point up) seen from above looks like …'], ["'n sirkel met die punt in die middel", 'a circle with the point in the middle'], [["'n driehoek", 'a triangle'], ["'n vierkant", 'a square'], ["'n reghoek", 'a rectangle']], ['Die onderkant van die keël is rond en die punt is bo-op die middel.', 'The bottom of the cone is round and the point is on top of the centre.']),
    k(4, ["Op 'n plan van 'n saal is die vierkant se een sy onderbreek met 'n gaping. Wat is dit waarskynlik?", 'On a plan of a hall one side of the rectangle has a gap. What is it most likely to be?'], ["'n deur", 'a door'], [["'n dak", 'a roof'], ["'n tafel", 'a table'], ["'n boom", 'a tree']], ["Op plans wys 'n gaping in 'n muur gewoonlik 'n deur of opening.", 'On plans a gap in a wall usually shows a door or opening.']),
    k(4, ['Kaart A wys elke huis in een straat. Kaart B wys die hele provinsie. Watter een is die grootskaalkaart?', 'Map A shows every house in one street. Map B shows the whole province. Which one is the large-scale map?'], ['A', 'A'], [['B', 'B'], ['albei is grootskaal', 'both are large-scale'], ['nie een nie', 'neither']], ["Hoe kleiner die gebied en hoe meer besonderhede, hoe groter die skaal.", 'The smaller the area and the more detail, the larger the scale.']),
    k(4, ["Waarom kan 'n planaansig van 'n klaskamer nie wys hoe hoog die kas is nie?", 'Why can a plan view of a classroom not show how tall the cupboard is?'], ['van bo af sien jy net lengte en breedte, nie hoogte nie', 'from above you only see length and width, not height'], [['omdat kaste nie bestaan nie', 'because cupboards do not exist'], ['omdat die plan te groot is', 'because the plan is too big'], ['omdat die sleutel te klein is', 'because the key is too small']], ['Kyk jy reguit af, sien jy die buitelyn en nie hoe hoog iets is nie.', 'Looking straight down, you see the outline and not how tall something is.']),
    k(4, ["Op 'n plaaskaart is 'n blou lyn 'n rivier en 'n bruin lyn 'n grondpad. Die bruin lyn gaan oor die blou lyn. Wat wys dit?", 'On a farm map a blue line is a river and a brown line is a gravel road. The brown line crosses the blue line. What does this show?'], ["die pad steek die rivier oor, dalk by 'n brug of drif", 'the road crosses the river, perhaps at a bridge or ford'], [['die rivier is opgedroog', 'the river has dried up'], ['die pad is eintlik \'n rivier', 'the road is really a river'], ['die plaas het twee riviere nodig', 'the farm needs two rivers']], ['Kruisende lyne wys dat een oor die ander gaan.', 'Crossing lines show that one goes over the other.']),
    k(5, ["Op 'n plan staan 1 cm vir 2 m. 'n Saal is 7 cm lank op die plan. Hoe lank is die saal in werklikheid?", 'On a plan 1 cm stands for 2 m. A hall is 7 cm long on the plan. How long is the hall in reality?'], ['14 m', '14 m'], [['9 m', '9 m'], ['3,5 m', '3,5 m'], ['7 m', '7 m']], ['Elke 1 cm is 2 m, so 7 × 2 m = 14 m.', 'Each 1 cm is 2 m, so 7 × 2 m = 14 m.']),
    k(5, ["Van bo af lyk 'n koppie en 'n bak albei soos sirkels. Watter ekstra aansig help jou om hulle uitmekaar te ken?", 'From above a cup and a bowl both look like circles. Which extra view helps you tell them apart?'], ['die syaansig', 'the side view'], [['nog \'n planaansig van bo af', 'another plan view from above'], ['die kaartsleutel', 'the map key'], ['die titel', 'the title']], ['Van die sy af sien jy hoe hoog en diep die voorwerp is.', 'From the side you see how tall and deep the object is.']),
    k(5, ['Kaart A: 1 cm = 10 m. Kaart B: 1 cm = 10 km. Watter een kan jou straat se huise wys?', 'Map A: 1 cm = 10 m. Map B: 1 cm = 10 km. Which can show the houses in your street?'], ['A', 'A'], [['B', 'B'], ['albei ewe goed', 'both equally well'], ['nie een nie', 'neither']], ['Kaart A is grootskaal: elke huis is groot genoeg om te sien. Op B sou \'n huis \'n baie klein stippeltjie wees.', 'Map A is large-scale: each house is big enough to see. On B a house would be a tiny speck.']),
  ],
};

// ---------- unit 5 ----------
const gridSvg = `<rect width="400" height="300" fill="#fafafa"/>
<rect x="76" y="38" width="248" height="248" fill="#fffde7"/>
<g fill="#b3e5fc" stroke="#333" stroke-width="2"><rect x="76" y="10" width="62" height="28"/><rect x="138" y="10" width="62" height="28"/><rect x="200" y="10" width="62" height="28"/><rect x="262" y="10" width="62" height="28"/></g>
<g fill="#ffccbc" stroke="#333" stroke-width="2"><rect x="48" y="38" width="28" height="62"/><rect x="48" y="100" width="28" height="62"/><rect x="48" y="162" width="28" height="62"/><rect x="48" y="224" width="28" height="62"/></g>
<g fill="#333"><circle cx="62" cy="69" r="3"/><circle cx="56" cy="124" r="3"/><circle cx="68" cy="138" r="3"/><circle cx="54" cy="180" r="3"/><circle cx="62" cy="192" r="3"/><circle cx="70" cy="204" r="3"/><circle cx="56" cy="238" r="3"/><circle cx="68" cy="238" r="3"/><circle cx="56" cy="262" r="3"/><circle cx="68" cy="262" r="3"/></g>
<g stroke="#333" stroke-width="2" fill="none"><rect x="76" y="38" width="248" height="248"/><line x1="138" y1="38" x2="138" y2="286"/><line x1="200" y1="38" x2="200" y2="286"/><line x1="262" y1="38" x2="262" y2="286"/><line x1="76" y1="100" x2="324" y2="100"/><line x1="76" y1="162" x2="324" y2="162"/><line x1="76" y1="224" x2="324" y2="224"/></g>
<rect x="153" y="58" width="32" height="24" fill="#ffd54f" stroke="#333" stroke-width="2"/>
<polygon points="149,58 169,44 189,58" fill="#ef6c00" stroke="#333" stroke-width="2"/>
<rect x="219" y="126" width="24" height="22" fill="#e1bee7" stroke="#333" stroke-width="2"/>
<polygon points="219,126 231,111 243,126" fill="#ce93d8" stroke="#333" stroke-width="2"/>
<line x1="231" y1="103" x2="231" y2="111" stroke="#333" stroke-width="2"/><line x1="227" y1="106" x2="235" y2="106" stroke="#333" stroke-width="2"/>
<rect x="273" y="113" width="40" height="36" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="289" y="119" width="8" height="24" fill="#e53935"/><rect x="281" y="127" width="24" height="8" fill="#e53935"/>
<rect x="92" y="183" width="30" height="26" fill="#ffccbc" stroke="#333" stroke-width="2"/>
<rect x="90" y="183" width="34" height="8" fill="#ef5350" stroke="#333" stroke-width="2"/>
<rect x="102" y="196" width="10" height="13" fill="#fff" stroke="#333" stroke-width="1"/>
<g fill="#66bb6a" stroke="#333" stroke-width="2"><circle cx="219" cy="252" r="10"/><circle cx="243" cy="248" r="10"/><circle cx="231" cy="268" r="9"/></g>
<ellipse cx="293" cy="255" rx="24" ry="16" fill="#4fc3f7" stroke="#333" stroke-width="2"/>`;

const compassSvg = `<rect width="400" height="300" fill="#e3f2fd"/>
<circle cx="200" cy="150" r="128" fill="#fff" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="116" fill="none" stroke="#333" stroke-width="1" stroke-dasharray="4 4"/>
<g stroke="#333" stroke-width="2" fill="#a5d6a7">
<polygon points="200,70 211,150 189,150" transform="rotate(45 200 150)"/>
<polygon points="200,70 211,150 189,150" transform="rotate(135 200 150)"/>
<polygon points="200,70 211,150 189,150" transform="rotate(225 200 150)"/>
<polygon points="200,70 211,150 189,150" transform="rotate(315 200 150)"/>
</g>
<g stroke="#333" stroke-width="2">
<polygon points="200,28 207,150 193,150" fill="#e53935"/>
<polygon points="200,28 207,150 193,150" fill="#1e88e5" transform="rotate(90 200 150)"/>
<polygon points="200,28 207,150 193,150" fill="#1e88e5" transform="rotate(180 200 150)"/>
<polygon points="200,28 207,150 193,150" fill="#1e88e5" transform="rotate(270 200 150)"/>
</g>
<circle cx="200" cy="150" r="9" fill="#fff" stroke="#333" stroke-width="2"/>`;

const gridUnit: Unit = {
  id: 'geo-ruitverwysing-kompas',
  title: B('Ruitverwysings en die kompas', 'Grid references and the compass'),
  blurb: B('Vind enige plek op \'n kaart met \'n letter en \'n syfer.', 'Find any place on a map with a letter and a number.'),
  pic: 'compass',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Die ruitnet', 'The grid'],
      [
        "'n Ruitnet (grid) verdeel 'n kaart in blokkies. Die kolomme loop op en af en het letters bo-aan: A, B, C, D. Die rye loop oor die kaart en het syfers aan die kant: 1, 2, 3, 4. Elke blokkie het 'n eie naam, soos C2. Dit is sy ruitverwysing (grid reference).",
        'A grid divides a map into blocks. The columns run up and down and have letters at the top: A, B, C, D. The rows run across the map and have numbers at the side: 1, 2, 3, 4. Every block has its own name, such as C2. This is its grid reference.',
      ],
      'chequered-flag',
    ),
    pg(
      ['Hoe om \'n ruitverwysing te lees', 'How to read a grid reference'],
      [
        "Skryf eers die letter en dan die syfer: C2. Die letter wys die kolom en die syfer die ry. Om C2 te vind, gaan jy na die kolom C bo-aan en volg dit af tot by ry 2. Die blokkie waar hulle kruis, is C2. Dit werk soos om 'n sitplek in 'n saal te vind.",
        'Write the letter first and then the number: C2. The letter shows the column and the number shows the row. To find C2 you go to column C at the top and follow it down to row 2. The block where they meet is C2. It works like finding a seat in a hall.',
      ],
    ),
    pg(
      ['Soek op die kaart', 'Search the map'],
      [
        "Hierdie kaart het 'n ruitnet. Die skool is in B1, die kerk in C2, die hospitaal in D2, die winkel in A3, die park in C4 en die meer in D4. Die letters is bo-aan die blou blokkies en die syfers is aan die kant in die oranje blokkies: een kol vir ry 1, twee vir ry 2 en so aan.",
        'This map has a grid. The school is in B1, the church in C2, the hospital in D2, the shop in A3, the park in C4 and the lake in D4. The letters go at the top of the blue blocks and the numbers at the side in the orange blocks: one dot for row 1, two for row 2 and so on.',
      ],
      undefined,
      undefined,
      dg(gridSvg, [
        ['columns', 200, 24, ['Kolomme (letters)', 'Columns (letters)'], ['Die kolomme het letters: A, B, C en D van links na regs.', 'The columns have letters: A, B, C and D from left to right.']],
        ['rows', 62, 162, ['Rye (syfers)', 'Rows (numbers)'], ['Die rye het syfers: 1, 2, 3 en 4 van bo na onder.', 'The rows have numbers: 1, 2, 3 and 4 from top to bottom.']],
        ['school', 169, 70, ['Skool (B1)', 'School (B1)'], ['Kolom B, ry 1.', 'Column B, row 1.']],
        ['church', 231, 134, ['Kerk (C2)', 'Church (C2)'], ['Kolom C, ry 2.', 'Column C, row 2.']],
        ['hospital', 293, 131, ['Hospitaal (D2)', 'Hospital (D2)'], ['Kolom D, ry 2.', 'Column D, row 2.']],
        ['shop', 107, 196, ['Winkel (A3)', 'Shop (A3)'], ['Kolom A, ry 3.', 'Column A, row 3.']],
        ['park', 231, 258, ['Park (C4)', 'Park (C4)'], ['Kolom C, ry 4.', 'Column C, row 4.']],
        ['lake', 293, 255, ['Meer (D4)', 'Lake (D4)'], ['Kolom D, ry 4.', 'Column D, row 4.']],
      ]),
    ),
    pg(
      ['Noord, suid, oos, wes', 'North, south, east, west'],
      [
        "Die vier hoofrigtings is noord (N), oos (O), suid (S) en wes (W). Die meeste kaarte het noord bo-aan, suid onder, oos regs en wes links. Die son kom in die ooste op en gaan in die weste onder. Onthou die volgorde met die kloksrigting: Noord, Oos, Suid, Wes.",
        'The four main directions are north (N), east (E), south (S) and west (W). Most maps have north at the top, south at the bottom, east on the right and west on the left. The Sun rises in the east and sets in the west. Remember the order going clockwise: North, East, South, West.',
      ],
      'sunrise',
      [
        "'n Kompasnaald is 'n klein magneet wat na die noorde wys.",
        'A compass needle is a small magnet that points towards the north.',
      ],
    ),
    pg(
      ['Die kompasroos met agt punte', 'The compass rose with eight points'],
      [
        "Tussen die hoofrigtings is daar nog vier: noordoos (NO), suidoos (SO), suidwes (SW) en noordwes (NW). Saam is dit agt punte. Die kompasroos op 'n kaart wys al die rigtings. Gebruik dit om te sê waar een plek van 'n ander af is: in die prent is die kerk suidoos van die skool.",
        'Between the main directions there are four more: north-east (NE), south-east (SE), south-west (SW) and north-west (NW). Together these are eight points. The compass rose on a map shows all the directions. Use it to say where one place is from another: in the picture the church is south-east of the school.',
      ],
      undefined,
      undefined,
      dg(compassSvg, [
        ['n', 200, 54, ['Noord (N)', 'North (N)'], ['Wys na die bokant van die kaart. Dit is gewoonlik rooi gekleur.', 'Points to the top of the map. It is usually coloured red.']],
        ['e', 346, 150, ['Oos (O)', 'East (E)'], ['Regs op die kaart. Die son kom hier op.', 'To the right on the map. The Sun rises in this direction.']],
        ['s', 200, 246, ['Suid (S)', 'South (S)'], ['Onder op die kaart, teenoor noord.', 'At the bottom of the map, opposite north.']],
        ['w', 54, 150, ['Wes (W)', 'West (W)'], ['Links op die kaart. Die son gaan hier onder.', 'To the left on the map. The Sun sets in this direction.']],
        ['ne', 250, 100, ['Noordoos (NO)', 'North-east (NE)'], ['Tussen noord en oos.', 'Between north and east.']],
        ['sw', 150, 200, ['Suidwes (SW)', 'South-west (SW)'], ['Tussen suid en wes, teenoor noordoos.', 'Between south and west, opposite north-east.']],
      ]),
    ),
  ],
  asks: [
    k(1, ['In die ruitverwysing C4, wat wys die letter?', 'In the grid reference C4, what does the letter show?'], ['die kolom', 'the column'], [['die ry', 'the row'], ['die skaal', 'the scale'], ['die rigting', 'the direction']], ['Die letter wys die kolom en die syfer wys die ry.', 'The letter shows the column and the number shows the row.']),
    k(1, ['Watter rigting is gewoonlik bo-aan \'n kaart?', 'Which direction is usually at the top of a map?'], ['noord', 'north'], [['oos', 'east'], ['suid', 'south'], ['wes', 'west']], ['Die meeste kaarte het noord bo-aan.', 'Most maps have north at the top.']),
    k(1, ['Wat is teenoor noord?', 'What is opposite north?'], ['suid', 'south'], [['oos', 'east'], ['wes', 'west'], ['noordoos', 'north-east']], ['Noord en suid is teenoor mekaar.', 'North and south are opposite each other.']),
    k(1, ['In watter rigting kom die son op?', 'In which direction does the Sun rise?'], ['oos', 'east'], [['wes', 'west'], ['noord', 'north'], ['suid', 'south']], ['Die son kom in die ooste op en gaan in die weste onder.', 'The Sun rises in the east and sets in the west.'], 'sunrise'),
    k(2, ['In C4, waarvoor staan die 4?', 'In C4, what does the 4 stand for?'], ['die ry', 'the row'], [['die kolom', 'the column'], ['die skaal', 'the scale'], ['noord', 'north']], ['Die syfer wys die ry.', 'The number shows the row.']),
    k(2, ['Watter rigting is tussen noord en oos?', 'Which direction is between north and east?'], ['noordoos', 'north-east'], [['suidoos', 'south-east'], ['noordwes', 'north-west'], ['suidwes', 'south-west']], ['Noordoos lê tussen noord en oos.', 'North-east lies between north and east.']),
    k(2, ['Watter volgorde van die vier hoofrigtings is in die kloksrigting vanaf noord?', 'Which order of the four main directions goes clockwise from north?'], ['noord, oos, suid, wes', 'north, east, south, west'], [['noord, suid, oos, wes', 'north, south, east, west'], ['noord, wes, suid, oos', 'north, west, south, east'], ['oos, noord, suid, wes', 'east, north, south, west']], ['In die kloksrigting gaan ons van bo na regs, onder en links.', 'Clockwise we go from the top to the right, bottom and left.']),
    k(2, ['Op \'n kaart is die skool in B1, die kerk in C2, die hospitaal in D2 en die winkel in A3. Wat is in D2?', 'On a map the school is in B1, the church in C2, the hospital in D2 and the shop in A3. What is in D2?'], ['die hospitaal', 'the hospital'], [['die skool', 'the school'], ['die kerk', 'the church'], ['die winkel', 'the shop']], ['D2 is die hospitaal.', 'D2 is the hospital.']),
    k(2, ['Waarheen wys \'n kompasnaald?', 'What does a compass needle point to?'], ['noord', 'north'], [['die naaste dorp', 'the nearest town'], ['die son', 'the Sun'], ['die naaste berg', 'the nearest mountain']], ['Die naald is \'n magneet en wys na die noorde.', 'The needle is a magnet and points to the north.']),
    k(2, ['Kerk C2, hospitaal D2, park C4, winkel A3. Watter twee is in dieselfde ry?', 'Church C2, hospital D2, park C4, shop A3. Which two are in the same row?'], ['kerk en hospitaal', 'church and hospital'], [['kerk en park', 'church and park'], ['hospitaal en park', 'hospital and park'], ['park en winkel', 'park and shop']], ['Die ry is die syfer: C2 en D2 is albei in ry 2.', 'The row is the number: C2 and D2 are both in row 2.']),
    k(3, ['Skool B1 en kerk C2. In watter rigting van die skool af is die kerk (noord is bo)?', 'School B1 and church C2. In which direction from the school is the church (north is up)?'], ['suidoos', 'south-east'], [['noordwes', 'north-west'], ['noordoos', 'north-east'], ['suidwes', 'south-west']], ['Van B na C is een kolom na regs (oos) en van ry 1 na ry 2 is een af (suid).', 'From B to C is one column right (east) and from row 1 to row 2 is one down (south).']),
    k(3, ['Hospitaal D2 en \'n bushalte in C3. In watter rigting van die hospitaal af is die bushalte (noord is bo)?', 'Hospital D2 and a bus stop in C3. In which direction from the hospital is the bus stop (north is up)?'], ['suidwes', 'south-west'], [['noordoos', 'north-east'], ['suidoos', 'south-east'], ['noordwes', 'north-west']], ['Van D na C is een kolom na links (wes) en van ry 2 na ry 3 is een af (suid).', 'From D to C is one column left (west) and from row 2 to row 3 is one down (south).']),
    k(3, ['Kolomme A tot D (links na regs) en rye 1 tot 4 (bo na onder). \'n Taxistaanplek is reg onder B2. Wat is sy ruitverwysing?', 'Columns A to D (left to right) and rows 1 to 4 (top to bottom). A taxi rank is directly below B2. What is its grid reference?'], ['B3', 'B3'], [['B1', 'B1'], ['C2', 'C2'], ['A2', 'A2']], ['Reg onder beteken dieselfde kolom (B) en een ry laer (3).', 'Directly below means the same column (B) and one row lower (3).']),
    k(3, ['Die park is in C4. Die meer is reg oos van die park. Wat is die meer se ruitverwysing?', 'The park is in C4. The lake is directly east of the park. What is the lake\'s grid reference?'], ['D4', 'D4'], [['B4', 'B4'], ['D3', 'D3'], ['C3', 'C3']], ['Oos is na regs: van kolom C na D, dieselfde ry (4).', 'East is to the right: from column C to D, the same row (4).']),
    k(3, ['Jy kyk suid. Die son kom op in die ooste. Aan watter kant van jou is die opkomende son?', 'You are facing south. The Sun rises in the east. On which side of you is the rising Sun?'], ['links', 'left'], [['regs', 'right'], ['voor jou', 'in front of you'], ['agter jou', 'behind you']], ['As jy suid kyk, is oos aan jou linkerkant en wes aan jou regterkant.', 'If you face south, east is on your left and west on your right.']),
    k(3, ['Watter rigting is teenoor noordoos?', 'Which direction is opposite north-east?'], ['suidwes', 'south-west'], [['noordwes', 'north-west'], ['suidoos', 'south-east'], ['suid', 'south']], ['Teenoor noord is suid en teenoor oos is wes, dus is teenoor noordoos suidwes.', 'Opposite north is south and opposite east is west, so opposite north-east is south-west.']),
    k(4, ['Jy begin by die skool in B1. Jy loop twee blokke suid en een blok oos. By watter blokkie kom jy uit?', 'You start at the school in B1. You walk two blocks south and one block east. Which block do you reach?'], ['C3', 'C3'], [['B3', 'B3'], ['C2', 'C2'], ['A3', 'A3']], ['Twee suid: B1 word B3. Een oos: B word C. Dus C3.', 'Two south: B1 becomes B3. One east: B becomes C. So C3.']),
    k(4, ['Waarom het die meeste kaarte noord bo-aan?', 'Why do most maps have north at the top?'], ['dit is \'n ooreenkoms sodat almal kaarte op dieselfde manier lees', 'it is an agreement so that everyone reads maps the same way'], [['omdat noord die langste kant van die Aarde is', 'because north is the longest side of the Earth'], ['omdat die son in die noorde ondergaan', 'because the Sun sets in the north'], ['omdat die Aarde bo plat is', 'because the Earth is flat at the top']], ['Noord bo is \'n ooreenkoms. Dit maak kaarte maklik om te lees.', 'North at the top is a convention. It makes maps easy to read.']),
    k(4, ['Thandi kyk wes en draai na regs. Waarheen kyk sy nou?', 'Thandi faces west and turns to her right. Which way is she facing now?'], ['noord', 'north'], [['suid', 'south'], ['oos', 'east'], ['wes', 'west']], ['Regs draai is kloksgewys: wes word noord.', 'Turning right is clockwise: west becomes north.']),
    k(4, ['Thabo loop noordwes. In watter rigting loop hy as hy terugloop?', 'Thabo walks north-west. In which direction does he walk to come back?'], ['suidoos', 'south-east'], [['noordoos', 'north-east'], ['suidwes', 'south-west'], ['noordwes', 'north-west']], ['Teruggaan is die teenoorgestelde rigting: teenoor noordwes is suidoos.', 'Going back is the opposite direction: opposite north-west is south-east.']),
    k(4, ['\'n Kaart is gedruk met die noordpyl wat na onder die bladsy wys. Waar is noord op die bladsy?', 'A map is printed with the north arrow pointing down the page. Where is north on the page?'], ['onder', 'at the bottom'], [['bo', 'at the top'], ['links', 'on the left'], ['regs', 'on the right']], ['Die noordpyl wys altyd noord. Kyk dus altyd na die pyl.', 'The north arrow always points north. So always check the arrow.']),
    k(5, ['\'n Plaaskaart het kolomme A–F en rye 1–6 (noord is bo). \'n Boer loop van B2 na E5. Hoeveel blokke loop hy oos en hoeveel suid?', 'A farm map has columns A–F and rows 1–6 (north is up). A farmer walks from B2 to E5. How many blocks does he walk east and how many south?'], ['3 oos en 3 suid', '3 east and 3 south'], [['5 oos en 2 suid', '5 east and 2 south'], ['3 oos en 3 noord', '3 east and 3 north'], ['4 oos en 3 suid', '4 east and 3 south']], ['B na E is 3 kolomme (C, D, E), en 2 na 5 is 3 rye. Dit is suidoos.', 'B to E is 3 columns (C, D, E), and 2 to 5 is 3 rows. This is south-east.']),
    k(5, ['Lerato kyk suidoos en draai 90° na links. Waarheen kyk sy nou?', 'Lerato faces south-east and turns 90° to her left. Which way is she facing now?'], ['noordoos', 'north-east'], [['suidwes', 'south-west'], ['noordwes', 'north-west'], ['suid', 'south']], ['Links draai is teen die kloksrigting: suidoos → oos → noordoos.', 'Turning left is anticlockwise: south-east → east → north-east.']),
    k(5, ['\'n Taxistaanplek is reg noord van C4 en reg wes van D3. Wat is sy ruitverwysing?', 'A taxi rank is directly north of C4 and directly west of D3. What is its grid reference?'], ['C3', 'C3'], [['D4', 'D4'], ['B3', 'B3'], ['C4', 'C4']], ['Reg noord van C4 is C3. Reg wes van D3 is ook C3.', 'Directly north of C4 is C3. Directly west of D3 is also C3.']),
  ],
};

// ---------- unit 6 ----------
const worldSvg = `<rect width="400" height="300" fill="#bbdefb"/>
<polygon points="13,30 22,20 44,22 67,22 94,19 109,26 131,41 138,56 126,68 116,81 110,94 111,105 107,96 100,98 92,104 92,117 102,122 108,133 113,137 104,128 94,122 83,115 78,107 76,96 70,93 64,81 62,63 50,44 33,41 17,41" fill="#ffcc80" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="139,41 151,41 176,22 178,4 150,0 131,4 122,11" fill="#e0e0e0" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="111,137 120,130 131,133 144,152 161,163 157,179 147,200 136,216 128,229 124,248 120,250 118,235 120,207 122,185 111,161 110,152" fill="#a5d6a7" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="189,85 190,72 199,65 194,63 204,56 209,50 211,44 206,37 217,26 231,20 244,28 244,48 244,67 231,76 227,83 217,81 213,70 209,70 203,74 198,83" fill="#ce93d8" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="244,28 267,22 289,17 317,9 356,19 389,24 400,31 378,44 358,56 356,68 344,87 336,96 334,111 320,115 317,133 311,148 316,150 309,137 309,122 302,111 289,124 286,137 281,118 276,107 263,105 258,100 253,96 262,102 264,111 258,122 248,128 243,113 239,98 240,83 231,76 244,67" fill="#fff59d" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="181,113 189,96 194,85 211,83 212,91 228,93 236,94 239,100 248,130 257,131 244,161 244,179 239,196 236,205 230,215 222,216 220,211 213,183 214,167 210,154 210,144 191,144 183,131 181,124" fill="#ef9a9a" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="327,192 336,185 344,174 352,174 358,172 362,187 370,200 367,220 356,222 346,209 329,216 327,202" fill="#ffab91" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="0,278 67,287 133,272 200,279 267,276 333,274 400,281 400,300 0,300" fill="#f5f5f5" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<line x1="0" y1="152" x2="400" y2="152" stroke="#d32f2f" stroke-width="2" stroke-dasharray="8 5"/>`;

const worldUnit: Unit = {
  id: 'geo-wereld-aardbol',
  title: B('Die aardbol, vastelande en oseane', 'The globe, continents and oceans'),
  blurb: B('Sewe vastelande, vyf oseane en een rond planeet.', 'Seven continents, five oceans and one round planet.'),
  pic: 'globe-showing-europe-africa',
  ages: ['6-8', '9-11'],
  pages: [
    pg(
      ['Die Aarde is rond', 'The Earth is round'],
      [
        "Die Aarde is amper 'n bol. 'n Aardbol (globe) is 'n klein model van die Aarde en wys alles in die regte vorm. 'n Wêreldkaart is plat en kan die hele Aarde op een bladsy wys. Maar jy kan nie 'n bol plat maak sonder om iets uit te rek of te skeur nie, net soos 'n lemoenskil. Daarom is plat kaarte nooit heeltemal presies nie.",
        'The Earth is almost a ball. A globe is a small model of the Earth and shows everything in the right shape. A world map is flat and can show the whole Earth on one page. But you cannot flatten a ball without stretching or tearing something, just like an orange peel. That is why flat maps are never completely exact.',
      ],
      'globe-showing-europe-africa',
      [
        'Meer as 2 000 jaar gelede het Griekse denkers al bewys dat die Aarde rond is.',
        'More than 2 000 years ago Greek thinkers already showed that the Earth is round.',
      ],
    ),
    pg(
      ['Die sewe vastelande', 'The seven continents'],
      [
        "'n Vasteland (continent) is 'n groot stuk land. Daar is sewe: Afrika, Antarktika, Asië, Australië, Europa, Noord-Amerika en Suid-Amerika. Asië is die grootste en Australië die kleinste. Afrika is die tweede grootste. Antarktika is bedek met ys en het geen permanente inwoners nie, net navorsers. Suid-Afrika lê in Afrika.",
        'A continent is a very large piece of land. There are seven: Africa, Antarctica, Asia, Australia, Europe, North America and South America. Asia is the largest and Australia the smallest. Africa is the second largest. Antarctica is covered in ice and has no permanent residents, only researchers. South Africa lies in Africa.',
      ],
      undefined,
      undefined,
      dg(worldSvg, [
        ['na', 89, 68, ['Noord-Amerika', 'North America'], ['Die vasteland van Kanada, die VSA en Mexiko.', 'The continent of Canada, the USA and Mexico.']],
        ['sa', 133, 170, ['Suid-Amerika', 'South America'], ['Hier is Brasilië en die Amasone-reënwoud.', 'Here are Brazil and the Amazon rainforest.']],
        ['eu', 217, 59, ['Europa', 'Europe'], ['Klein vasteland met baie lande, soos Frankryk en Duitsland.', 'A small continent with many countries, such as France and Germany.']],
        ['as', 300, 59, ['Asië', 'Asia'], ['Die grootste vasteland, met China en Indië.', 'The largest continent, with China and India.']],
        ['af', 222, 142, ['Afrika', 'Africa'], ['Die tweede grootste vasteland. Suid-Afrika lê heel in die suide.', 'The second-largest continent. South Africa lies right in the south.']],
        ['au', 350, 198, ['Australië', 'Australia'], ['Die kleinste vasteland.', 'The smallest continent.']],
        ['an', 200, 286, ['Antarktika', 'Antarctica'], ['Die koue vasteland van ys by die Suidpool.', 'The cold continent of ice around the South Pole.']],
      ]),
    ),
    pg(
      ['Die oseane', 'The oceans'],
      [
        "Meer as twee derdes van die Aarde is bedek met sout water, die oseane. Die drie bekendste is die Stille Oseaan (die grootste en diepste), die Atlantiese Oseaan en die Indiese Oseaan. Daar is ook die Suidelike Oseaan om Antarktika en die Noordelike Yssee (Arktiese Oseaan). Al die oseane hang aanmekaar en vorm een wêreldwye see.",
        'More than two thirds of the Earth is covered with salt water, the oceans. The three best known are the Pacific Ocean (the biggest and deepest), the Atlantic Ocean and the Indian Ocean. There are also the Southern Ocean around Antarctica and the Arctic Ocean. All the oceans are connected and form one worldwide sea.',
      ],
      undefined,
      [
        'Die Stille Oseaan is groter as al die land op Aarde saam.',
        'The Pacific Ocean is bigger than all the land on Earth put together.',
      ],
      dg(worldSvg, [
        ['pac', 20, 205, ['Stille Oseaan', 'Pacific Ocean'], ['Die grootste en diepste oseaan.', 'The biggest and deepest ocean.']],
        ['atl', 161, 124, ['Atlantiese Oseaan', 'Atlantic Ocean'], ['Tussen Afrika en Suid-Amerika. Dit is aan Suid-Afrika se weskus.', 'Between Africa and South America. It is on South Africa’s west coast.']],
        ['ind', 289, 189, ['Indiese Oseaan', 'Indian Ocean'], ['Aan Suid-Afrika se ooskus, by Durban.', 'On South Africa’s east coast, at Durban.']],
        ['sou', 230, 264, ['Suidelike Oseaan', 'Southern Ocean'], ['Die koue see rondom Antarktika.', 'The cold sea around Antarctica.']],
        ['arc', 240, 14, ['Arktiese Oseaan', 'Arctic Ocean'], ['Die yskoue see by die Noordpool.', 'The icy sea around the North Pole.']],
        ['eq', 60, 152, ['Ewenaar', 'Equator'], ['Die gestippelde rooi lyn is die Ewenaar, in die middel van die Aarde.', 'The dashed red line is the Equator, around the middle of the Earth.']],
      ]),
    ),
    pg(
      ['Pole, Ewenaar en halfronde', 'Poles, Equator and hemispheres'],
      [
        "Die Aarde draai om 'n denkbeeldige as. Die twee punte waar die as die oppervlak raak, is die Noordpool en die Suidpool. Die Ewenaar (Equator) is 'n denkbeeldige lyn om die middel van die Aarde, presies halfpad tussen die pole. Dit verdeel die Aarde in die Noordelike en Suidelike Halfrond. Suid-Afrika lê in die Suidelike Halfrond. Naby die Ewenaar is dit warm, naby die pole koud.",
        'The Earth spins around an imaginary axis. The two points where the axis meets the surface are the North Pole and the South Pole. The Equator is an imaginary line around the middle of the Earth, exactly halfway between the poles. It divides the Earth into the Northern and Southern Hemispheres. South Africa lies in the Southern Hemisphere. Near the Equator it is hot and near the poles it is cold.',
      ],
      'compass',
      [
        'Die Ewenaar loop deur Afrika (o.a. Gaboen, Kongo, Uganda en Kenia), Suid-Amerika en Indonesië.',
        'The Equator crosses Africa (including Gabon, Congo, Uganda and Kenya), South America and Indonesia.',
      ],
    ),
    pg(
      ['Jou adres in die wêreld', 'Your address in the world'],
      [
        "Jy kan jou plek in die wêreld soos 'n adres beskryf, van klein na groot: jou huis, jou straat, jou dorp of stad, jou provinsie, jou land (Suid-Afrika), jou vasteland (Afrika), die Suidelike Halfrond en die planeet Aarde. Aan die westekant van ons land is die Atlantiese Oseaan en aan die ooste die Indiese Oseaan.",
        'You can describe your place in the world like an address, from small to big: your house, your street, your town or city, your province, your country (South Africa), your continent (Africa), the Southern Hemisphere and the planet Earth. On the western side of our country is the Atlantic Ocean and on the east the Indian Ocean.',
      ],
      'house',
    ),
  ],
  asks: [
    k(1, ['Hoeveel vastelande is daar?', 'How many continents are there?'], ['7', '7'], [['5', '5'], ['6', '6'], ['9', '9']], ['Die sewe vastelande is Afrika, Antarktika, Asië, Australië, Europa, Noord-Amerika en Suid-Amerika.', 'The seven continents are Africa, Antarctica, Asia, Australia, Europe, North America and South America.']),
    k(1, ['Watter vasteland is die grootste?', 'Which continent is the largest?'], ['Asië', 'Asia'], [['Afrika', 'Africa'], ['Europa', 'Europe'], ['Noord-Amerika', 'North America']], ['Asië is die grootste vasteland.', 'Asia is the largest continent.']),
    k(1, ['In watter vasteland lê Suid-Afrika?', 'On which continent does South Africa lie?'], ['Afrika', 'Africa'], [['Asië', 'Asia'], ['Europa', 'Europe'], ['Australië', 'Australia']], ['Suid-Afrika is die land heel suid in Afrika.', 'South Africa is the country at the far south of Africa.']),
    k(1, ['Watter oseaan is die grootste?', 'Which ocean is the biggest?'], ['die Stille Oseaan', 'the Pacific Ocean'], [['die Atlantiese Oseaan', 'the Atlantic Ocean'], ['die Indiese Oseaan', 'the Indian Ocean'], ['die Arktiese Oseaan', 'the Arctic Ocean']], ['Die Stille Oseaan is groter as al die ander.', 'The Pacific is bigger than all the others.']),
    k(2, ['Watter een is \'n oseaan?', 'Which one is an ocean?'], ['die Atlantiese Oseaan', 'the Atlantic Ocean'], [['Europa', 'Europe'], ['Asië', 'Asia'], ['Australië', 'Australia']], ['Europa, Asië en Australië is vastelande.', 'Europe, Asia and Australia are continents.']),
    k(2, ['Hoe heet die denkbeeldige lyn om die middel van die Aarde?', 'What is the imaginary line around the middle of the Earth called?'], ['die Ewenaar', 'the Equator'], [['die Noordpool', 'the North Pole'], ['die Suidpool', 'the South Pole'], ['\'n vasteland', 'a continent']], ['Die Ewenaar is halfpad tussen die pole.', 'The Equator is halfway between the poles.']),
    k(2, ['Watter oseaan lê aan Suid-Afrika se ooskus (Durban)?', 'Which ocean lies on South Africa\'s east coast (Durban)?'], ['die Indiese Oseaan', 'the Indian Ocean'], [['die Atlantiese Oseaan', 'the Atlantic Ocean'], ['die Stille Oseaan', 'the Pacific Ocean'], ['die Arktiese Oseaan', 'the Arctic Ocean']], ['Durban lê aan die Indiese Oseaan.', 'Durban lies on the Indian Ocean.']),
    k(2, ['Watter oseaan lê aan Suid-Afrika se weskus (Atlantiese kus, Kaapstad)?', 'Which ocean lies on South Africa\'s west coast (Cape Town)?'], ['die Atlantiese Oseaan', 'the Atlantic Ocean'], [['die Indiese Oseaan', 'the Indian Ocean'], ['die Stille Oseaan', 'the Pacific Ocean'], ['die Suidelike Oseaan', 'the Southern Ocean']], ['Die Atlantiese Oseaan lê aan die westekant.', 'The Atlantic Ocean lies on the western side.']),
    k(2, ['Watter vasteland is met ys bedek en het geen permanente inwoners nie?', 'Which continent is covered in ice and has no permanent residents?'], ['Antarktika', 'Antarctica'], [['Australië', 'Australia'], ['Europa', 'Europe'], ['Afrika', 'Africa']], ['Net navorsers bly tydelik in Antarktika.', 'Only researchers stay in Antarctica for a time.'], 'snowflake'),
    k(2, ['Watter vorm het die Aarde ongeveer?', 'What shape does the Earth have, roughly?'], ["'n bol", 'a ball'], [["'n plat bord", 'a flat plate'], ["'n kubus", 'a cube'], ["'n piramide", 'a pyramid']], ['Die Aarde is amper heeltemal rond.', 'The Earth is almost perfectly round.']),
    k(3, ['Waar is die Noordpool en Suidpool?', 'Where are the North Pole and the South Pole?'], ['aan die bo- en onderkant van die Aarde, waar die as uitkom', 'at the top and bottom of the Earth, where the axis comes out'], [['aan die linker- en regterkant van die kaart', 'at the left and right of the map'], ['in die middel van die Aarde', 'in the middle of the Earth'], ['saam by die Ewenaar', 'together at the Equator']], ['Die as loop deur die Aarde en kom by die twee pole uit.', 'The axis runs through the Earth and comes out at the two poles.']),
    k(3, ['Deur watter van hierdie vastelande loop die Ewenaar?', 'Through which of these continents does the Equator run?'], ['Afrika', 'Africa'], [['Europa', 'Europe'], ['Antarktika', 'Antarctica'], ['Noord-Amerika', 'North America']], ['Die Ewenaar loop onder meer deur Gaboen, Kongo, Uganda en Kenia in Afrika.', 'The Equator runs through Gabon, Congo, Uganda and Kenya in Africa, among others.']),
    k(3, ['Watter stelling oor die oseane is waar?', 'Which statement about the oceans is true?'], ['al die oseane hang aanmekaar', 'all the oceans are connected'], [['elke oseaan is heeltemal afgesper', 'each ocean is completely sealed off'], ['die Atlantiese Oseaan is die grootste', 'the Atlantic Ocean is the biggest'], ['oseane het varswater', 'oceans have fresh water']], ['Oseaanwater kan van een oseaan na \'n ander vloei. Dit is een groot wêreldsee.', 'Ocean water can flow from one ocean to another. It is one big world sea.']),
    k(3, ['Suid-Afrika lê suid van die Ewenaar. In watter halfrond is dit?', 'South Africa lies south of the Equator. In which hemisphere is it?'], ['die Suidelike Halfrond', 'the Southern Hemisphere'], [['die Noordelike Halfrond', 'the Northern Hemisphere'], ['die Arktiese Halfrond', 'the Arctic Hemisphere'], ['op die Ewenaar self', 'on the Equator itself']], ['Suid van die Ewenaar is die Suidelike Halfrond.', 'South of the Equator is the Southern Hemisphere.']),
    k(3, ['Watter vasteland is die kleinste?', 'Which continent is the smallest?'], ['Australië', 'Australia'], [['Europa', 'Europe'], ['Antarktika', 'Antarctica'], ['Suid-Amerika', 'South America']], ['Australië is die kleinste van die sewe.', 'Australia is the smallest of the seven.']),
    k(3, ['\'n Skip vaar van Kaapstad weswaarts oor die see na Brasilië. Oor watter oseaan vaar dit?', 'A ship sails from Cape Town westwards across the sea to Brazil. Which ocean does it cross?'], ['die Atlantiese Oseaan', 'the Atlantic Ocean'], [['die Stille Oseaan', 'the Pacific Ocean'], ['die Indiese Oseaan', 'the Indian Ocean'], ['die Arktiese Oseaan', 'the Arctic Ocean']], ['Tussen Afrika en Suid-Amerika lê die Atlantiese Oseaan.', 'The Atlantic Ocean lies between Africa and South America.'], 'ship'),
    k(4, ['Waarom is \'n plat wêreldkaart nie \'n volmaakte beeld van die ronde Aarde nie?', 'Why is a flat world map not a perfect picture of the round Earth?'], ['jy kan nie \'n bol plat maak sonder om iets uit te rek of te skeur nie', 'you cannot flatten a ball without stretching or tearing something'], [['omdat die Aarde op sommige plekke plat is', 'because the Earth is flat in some places'], ['omdat kaarte te klein is om die Aarde te wys', 'because maps are too small to show the Earth'], ['omdat die oseane beweeg', 'because the oceans move']], ['Net soos \'n lemoenskil wat jy plat druk: vorms en groottes verander op \'n plat kaart.', 'Just like an orange peel pressed flat: shapes and sizes change on a flat map.']),
    k(4, ['\'n Skip vaar van Durban na Perth in Australië. Oor watter oseaan vaar dit?', 'A ship sails from Durban to Perth in Australia. Which ocean does it cross?'], ['die Indiese Oseaan', 'the Indian Ocean'], [['die Atlantiese Oseaan', 'the Atlantic Ocean'], ['die Stille Oseaan', 'the Pacific Ocean'], ['die Arktiese Oseaan', 'the Arctic Ocean']], ['Tussen Afrika se ooskus en Australië se wes lê die Indiese Oseaan.', 'Between Africa\'s east coast and Australia\'s west lies the Indian Ocean.']),
    k(4, ['Watter volgorde van groot na klein is reg vir Afrika, Asië en Australië?', 'Which order from large to small is right for Africa, Asia and Australia?'], ['Asië, Afrika, Australië', 'Asia, Africa, Australia'], [['Afrika, Asië, Australië', 'Africa, Asia, Australia'], ['Australië, Afrika, Asië', 'Australia, Africa, Asia'], ['Asië, Australië, Afrika', 'Asia, Australia, Africa']], ['Asië is die grootste, Afrika die tweede en Australië die kleinste.', 'Asia is the largest, Africa second and Australia the smallest.']),
    k(4, ['Watter twee vastelande word grotendeels deur die Atlantiese Oseaan geskei?', 'Which two continents are largely separated by the Atlantic Ocean?'], ['Afrika en Suid-Amerika', 'Africa and South America'], [['Europa en Asië', 'Europe and Asia'], ['Noord-Amerika en Suid-Amerika', 'North America and South America'], ['Antarktika en Australië', 'Antarctica and Australia']], ['Europa en Asië is een groot landmassa en Noord- en Suid-Amerika is verbind. Afrika en Suid-Amerika het die Atlantiese Oseaan tussen hulle.', 'Europe and Asia form one big landmass and North and South America are joined. Africa and South America have the Atlantic Ocean between them.']),
    k(4, ['Watter een is NIE \'n vasteland nie?', 'Which one is NOT a continent?'], ['die Arktiese Oseaan', 'the Arctic Ocean'], [['Antarktika', 'Antarctica'], ['Asië', 'Asia'], ['Afrika', 'Africa']], ['Die Arktiese is \'n oseaan. Antarktika is die vasteland by die Suidpool.', 'The Arctic is an ocean. Antarctica is the continent at the South Pole.']),
    k(5, ['Wat is waar oor die Stille Oseaan?', 'What is true about the Pacific Ocean?'], ['dit is groter as al die land op Aarde saam', 'it is bigger than all the land on Earth put together'], [['dit is kleiner as Afrika', 'it is smaller than Africa'], ['dit is net so groot as Asië', 'it is exactly as big as Asia'], ['dit is kleiner as die Atlantiese Oseaan', 'it is smaller than the Atlantic Ocean']], ['Die Stille Oseaan bedek ongeveer \'n derde van die Aarde, meer as al die vasteland saam.', 'The Pacific covers about a third of the Earth, more than all the land together.']),
    k(5, ['Jy staan presies op die Suidpool. In watter rigting loop jy as jy in enige rigting loop?', 'You stand exactly on the South Pole. In which direction do you walk if you walk in any direction?'], ['noord', 'north'], [['suid', 'south'], ['oos', 'east'], ['wes', 'west']], ['Die Suidpool is die mees suidelike punt. Elke pad daarvandaan lei noordwaarts.', 'The South Pole is the most southern point. Every way from it leads northwards.']),
    k(5, ['Egipte lê in die noorde van Afrika en Suid-Afrika in die suide. Watter stelling is reg?', 'Egypt lies in the north of Africa and South Africa in the south. Which statement is correct?'], ['Egipte is in die Noordelike Halfrond en Suid-Afrika in die Suidelike Halfrond', 'Egypt is in the Northern Hemisphere and South Africa in the Southern Hemisphere'], [['albei is in die Suidelike Halfrond', 'both are in the Southern Hemisphere'], ['albei is in die Noordelike Halfrond', 'both are in the Northern Hemisphere'], ['Egipte is in die Suidelike Halfrond en Suid-Afrika in die Noordelike', 'Egypt is in the Southern Hemisphere and South Africa in the Northern']], ['Die Ewenaar loop deur die middel van Afrika. Egipte is noord daarvan en Suid-Afrika suid.', 'The Equator runs through the middle of Africa. Egypt is north of it and South Africa south.']),
  ],
};

export const UNITS_GEOGRAPHY1: Unit[] = [settlementsUnit, routesUnit, needsUnit, planUnit, gridUnit, worldUnit];
