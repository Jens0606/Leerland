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
  caps: [{ grade: 4, term: 1, subject: 'Social Sciences', topic: 'Geography: Places where people live (settlements)' }],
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
    k(1, ["'n Plek waar mense woon en werk, heet 'n …", 'A place where people live and work is called a …'], ["nedersetting, 'n plek waar mense woon", 'settlement, a place where people live'], [["kontinent, 'n baie groot stuk land op aarde", 'continent, a very large piece of land on Earth'], ['hulpbron, iets nuttigs soos water of hout', 'resource, something useful such as water or wood'], ["kaartsleutel, die lys tekens langs 'n kaart", 'map key, the list of signs beside a map']], ["'n Nedersetting is enige plek waar mense woon en werk.", 'A settlement is any place where people live and work.']),
    k(1, ['Watter nedersetting is die grootste?', 'Which settlement is the biggest?'], ["'n stad", 'a city'], [["'n dorpie", 'a village'], ["'n plaas", 'a farm'], ["'n dorp", 'a town']], ["'n Stad het die meeste mense en geboue.", 'A city has the most people and buildings.'], 'cityscape'),
    k(1, ['Watter nedersetting het gewoonlik die minste mense en baie oop grond?', 'Which settlement usually has the fewest people and lots of open land?'], ["'n plaas", 'a farm'], [["'n stad", 'a city'], ["'n dorp", 'a town'], ["'n groot voorstad", 'a big suburb']], ["Plase het groot lande vir gewasse en diere, dus bly daar min mense.", 'Farms need big fields for crops and animals, so few people live there.'], 'tractor'),
    k(1, ['Wat beteken landelik (rural)?', 'What does rural mean?'], ['op die platteland, met plase en min mense daar', 'in the countryside, with farms and few people there'], [['met baie hoë geboue, kantore en besige strate', 'with many tall buildings, offices and busy streets'], ['langs die see, met strande en hawens vir skepe', 'next to the sea, with beaches and harbours for ships'], ["met baie taxi's, treine en groot winkelsentrums", 'with many taxis, trains and big shopping centres']], ['Landelik is die platteland: oop grond, plase en min mense.', 'Rural means the countryside: open land, farms and few people.']),
    k(2, ['Watter een is stedelik (urban)?', 'Which one is urban?'], ['Johannesburg', 'Johannesburg'], [["'n skaapplaas in die Karoo", 'a sheep farm in the Karoo'], ["'n klein dorpie met 'n paar hutte", 'a small village with a few huts'], ["'n mielieplaas in die Vrystaat", 'a maize farm in the Free State']], ["Stede en dorpe is stedelik. Johannesburg is 'n groot stad.", 'Towns and cities are urban. Johannesburg is a big city.']),
    k(2, ['In watter gebou word siek mense versorg?', 'In which building are sick people cared for?'], ["in 'n hospitaal", 'in a hospital'], [["in 'n bakkery", 'in a bakery'], ["in 'n polisiestasie", 'in a police station'], ["in 'n skuur", 'in a barn']], ["Dokters en verpleegsters werk in 'n hospitaal of kliniek.", 'Doctors and nurses work in a hospital or clinic.'], 'hospital'),
    k(2, ["Wat is 'n boer se werk?", "What is a farmer's work?"], ['om gewasse te kweek of diere aan te hou', 'to grow crops or keep animals'], [["om passasiers in minibus-taxi's van plek na plek te ry", 'to drive passengers in minibus taxis from place to place'], ["om siek mense in 'n hospitaal of kliniek te versorg", 'to look after sick people in a hospital or clinic'], ["om kinders elke dag in 'n klaskamer te leer lees en skryf", 'to teach children to read and write in a classroom every day']], ['Boere werk op plase met gewasse en diere.', 'Farmers work on farms with crops and animals.'], 'tractor'),
    k(2, ["Watter een sal jy eerder in 'n stad as op 'n plaas kry?", 'Which one are you more likely to find in a city than on a farm?'], ["'n treinstasie met baie platforms", 'a railway station with many platforms'], [["'n mielieland wat tot by die horison strek", 'a maize field that stretches to the horizon'], ["'n windpomp wat water uit die grond pomp vir diere", 'a windmill that pumps water from the ground for animals'], ["'n skuur vol hooi en skape op 'n groot plaas", 'a barn full of hay and sheep on a big farm']], ['In stede woon baie mense en hulle moet ver reis om te werk. Dit is waarom daar treine en groot stasies is.', 'Many people live in cities and travel far to work. That is why there are trains and big stations.']),
    k(2, ["Wat is 'n dorp in grootte?", 'How big is a town?'], ["groter as 'n dorpie, maar kleiner as 'n stad", 'bigger than a village, but smaller than a city'], [["kleiner as 'n plaas en met net 'n paar mense", 'smaller than a farm and with only a few people'], ["groter as 'n stad en met baie meer mense", 'bigger than a city and with many more people'], ["net so groot as 'n dorpie, met dieselfde aantal mense", 'exactly as big as a village, with the same number of people']], ['Die volgorde van klein na groot is plaas, dorpie, dorp, stad.', 'From small to big the order is farm, village, town, city.']),
    k(2, ["Watter pad kom meer op die platteland as in 'n stad voor?", 'Which road is more likely in the countryside than in a city?'], ["'n grondpad tussen plase", 'a gravel road between farms'], [["'n breë geteerde pad met baie robotte", 'a wide tarred road with many traffic lights'], ["'n snelweg met agt bane", 'a motorway with eight lanes'], ["'n pad met 'n taxistaanplek elke honderd meter", 'a road with a taxi rank every hundred metres']], ['Op die platteland is daar min verkeer, dus is paaie dikwels grond.', 'In the countryside there is little traffic, so roads are often gravel.']),
    k(3, ["Waarom het mense dikwels langs 'n rivier gaan woon?", 'Why did people often settle next to a river?'], ['om varswater te kry vir drink en vir gewasse', 'to get fresh water for drinking and for crops'], [['omdat rivierwater sout is en gewasse dit juis liefhet', 'because river water is salty and crops love exactly that'], ['omdat dit nooit naby riviere reën nie en dit dus droog bly', 'because it never rains near rivers, so the land stays dry'], ['omdat die grond langs riviere altyd leeg en onbewoon is', 'because the land next to a river is always empty and uninhabited']], ['Water is nodig om te lewe en om kos te kweek. Daarom het baie nedersettings by riviere begin.', 'Water is needed for life and to grow food. That is why many settlements began by rivers.']),
    k(3, ['Hoekom het Kimberley ontstaan?', 'Why did Kimberley begin?'], ['omdat mense daar diamante gevind het', 'because people found diamonds there'], [['omdat dit by die see lê', 'because it lies by the sea'], ['omdat daar \'n groot rivier met \'n hawe is', 'because there is a big river with a harbour'], ['omdat dit \'n kruispad van twee spoorlyne was en niks anders', 'because it was a crossing of two railway lines and nothing else']], ['Mense het kom werk waar diamante gemyn is, en so het die dorp gegroei.', 'People came to work where diamonds were mined, and so the town grew.'], 'gem-stone'),
    k(3, ["Watter rede pas by 'n hawe?", 'Which reason fits a harbour?'], ['skepe kan goedere inbring en uitvoer', 'ships can bring goods in and take goods out'], [['skepe kan op land ry', 'ships can drive on land'], ['seewater kan reguit gedrink word', 'sea water can be drunk straight away'], ['boere kan hul gewasse met seewater natmaak', 'farmers can water their crops with sea water']], ["By 'n hawe laai skepe goedere af en op. Mense het daar gehandel en gewoon.", 'At a harbour ships load and unload goods. People traded and lived there.'], 'ship'),
    k(3, ["Watter paar is reg?", 'Which pair is correct?'], ['landelik: plaas; stedelik: stad', 'rural: farm; urban: city'], [['landelik: stad; stedelik: plaas', 'rural: city; urban: farm'], ['landelik: kantoor; stedelik: veld', 'rural: office; urban: veld'], ['landelik: mynhoop; stedelik: dam', 'rural: mine dump; urban: dam']], ['Landelik is die platteland en stedelik is dorpe en stede.', 'Rural is the countryside and urban is towns and cities.']),
    k(3, ['Watter werk vind jy meer op die platteland as in die middel van \'n stad?', 'Which work do you find more in the countryside than in the middle of a city?'], ['om koeie te melk', 'milking cows'], [['om in \'n hoë kantoorgebou te werk', 'working in a tall office building'], ["om 'n robot te herstel", 'fixing a traffic light'], ['om in \'n winkelsentrum klere te verkoop', 'selling clothes in a shopping mall']], ['Melkboere werk op plase waar daar ruimte vir koeie is.', 'Dairy farmers work on farms where there is room for cows.'], 'cow'),
    k(3, ["Mense het by 'n kruispad gaan woon en handel. Wat het reisigers daar gedoen?", 'People settled at a crossroads and traded. What did travellers do there?'], ['gestop om te rus en te koop en verkoop', 'stopped to rest and to buy and sell'], [['gewag totdat die pad verdwyn', 'waited until the road disappeared'], ['hul kos net uit die lug gevang', 'caught their food out of the air'], ['net verby gejaag want niemand mag daar stop nie', 'only rushed past because nobody may stop there']], ['Waar paaie kruis, kom baie mense verby, so winkels en huise ontstaan daar.', 'Where roads cross, many people pass by, so shops and houses start there.']),
    k(4, ["Plek A: 40 mense, hutte, 'n voetpad en een klein winkel. Plek B: 3 miljoen mense, kantore, treine en hospitale. Watter beskrywing is reg?", 'Place A: 40 people, huts, a footpath and one little shop. Place B: 3 million people, offices, trains and hospitals. Which description is right?'], ["A is 'n dorpie en B is 'n stad", 'A is a village and B is a city'], [["A is 'n stad en B is 'n dorpie", 'A is a city and B is a village'], ["A is 'n plaas en B is 'n dorpie", 'A is a farm and B is a village'], ['A en B is albei dorpe', 'A and B are both towns']], ["Min mense en min geboue wys 'n dorpie. Miljoene mense met kantore en treine wys 'n stad.", 'Few people and few buildings mean a village. Millions of people with offices and trains mean a city.']),
    k(4, ["Hoekom is daar in 'n stad meer taxi's, busse en treine as in 'n dorpie?", 'Why are there more taxis, buses and trains in a city than in a village?'], ['baie meer mense reis oor groter afstande werk toe', 'many more people travel greater distances to work'], [['omdat dorpies volgens die wet nie paaie mag hê nie, glo hulle', 'because by law villages are not allowed to have roads, they think'], ['omdat stedelinge self nie kan loop of fietsry nie, sê sommige', 'because city people themselves cannot walk or ride bicycles, some say'], ['omdat treine net in die platteland tussen die plase ry, so sê hulle', 'because trains only run in the countryside between the farms, they say']], ["In 'n stad is baie mense en die afstande is groot, dus is vervoer belangrik.", 'In a city there are many people and long distances, so transport is important.'], 'bus'),
    k(4, ["'n Myn sluit en die werk is klaar. Wat gebeur waarskynlik met die dorp wat om die myn gegroei het?", 'A mine closes and the work is finished. What probably happens to the town that grew around the mine?'], ['baie mense trek weg om elders werk te soek', 'many people move away to look for work elsewhere'], [["die dorp word oornag 'n groot stad met wolkekrabbers", 'the town becomes a big city with skyscrapers overnight'], ['almal bly en niks verander in die dorp nie, selfs sonder werk', 'everyone stays and nothing changes in the town, even without work'], ['nog groot myne maak vanself oop op dieselfde plek', 'more big mines open up by themselves on the same spot']], ['Die dorp het ontstaan omdat daar werk was. Sonder werk gaan mense soek elders.', 'The town started because there was work. Without work, people look elsewhere.']),
    k(4, ["Jy beplan 'n nuwe dorp. Watter plek is die beste?", 'You are planning a new town. Which place is best?'], ["langs 'n rivier, met vrugbare grond en 'n pad", 'beside a river, with fertile soil and a road'], [["op 'n droë rotskop, ver van enige water of paaie af, bo-op 'n berg", 'on a dry rocky hill, far away from any water or roads, on top of a mountain'], ["in die middel van 'n groot soutpan waar niks kan groei nie", 'in the middle of a big salt pan where nothing at all can grow'], ['op los sandduine sonder plante, water of skaduwee nie, in die woestyn', 'on loose sand dunes without plants, water or shade, in the desert']], ['Water, goeie grond en paaie help mense om te leef, kos te kweek en te handel.', 'Water, good soil and roads help people to live, grow food and trade.']),
    k(4, ["'n Nedersetting het 'n hawe, 'n treinstasie, 'n taxistaanplek en baie kantore. Wat is dit waarskynlik?", 'A settlement has a harbour, a railway station, a taxi rank and many offices. What is it most likely to be?'], ["'n groot stad", 'a big city'], [["'n plaas", 'a farm'], ["'n dorpie met tien hutte", 'a village with ten huts'], ["'n skool", 'a school']], ['Hawe, stasie, taxis en kantore kom saam voor waar baie mense woon en werk: in \'n stad.', 'A harbour, station, taxis and offices occur together where many people live and work: in a city.'], 'taxi'),
    k(5, ['Watter stelling is reg?', 'Which statement is correct?'], ["Elke dorp is stedelik, maar nie elke stedelike plek is 'n stad nie.", 'Every town is urban, but not every urban place is a city.'], [["Elke stedelike plek is 'n stad, hoe klein dit ook al is.", 'Every urban place is a city, however small it may be.'], ['Landelike plekke het meer mense as stedelike plekke, want hulle is groter.', 'Rural places have more people than urban places, because they are bigger.'], ["'n Plaas word stedelik as dit 'n geteerde pad na die dorp het.", 'A farm becomes urban if it has a tarred road to the town.']], ["Stedelik sluit dorpe en stede in. 'n Dorp is dus stedelik, maar nie 'n stad nie.", 'Urban includes towns and cities. A town is therefore urban but not a city.']),
    k(5, ["Watter verandering sal 'n dorpie die meeste soos 'n dorp laat lyk?", 'Which change would make a village look most like a town?'], ['meer mense, meer winkels en geteerde strate', 'more people, more shops and tarred streets'], [['minder mense en meer lande vir mielies en skape', 'fewer people and more fields for maize and sheep'], ['net een groot skuur in die middel van die dorpie', 'just one big barn in the middle of the village'], ['alle winkels sluit en die mense trek na die plase', 'all the shops close and the people move to the farms']], ["'n Dorp is groter as 'n dorpie met meer mense, geboue en dienste.", 'A town is bigger than a village, with more people, buildings and services.']),
    k(5, ['Waarom bly daar min mense op groot Karoo-plase, al het hulle baie grond?', 'Why do few people live on big Karoo farms, even though they have a lot of land?'], ['die grond is droog; skape het baie grond nodig en min mense kan daar werk', 'the land is dry, so sheep need much land and few people can work there'], [['omdat mense nie van skape of van die platteland hou nie, glo hulle sommer', 'because people do not like sheep or the countryside, they simply believe'], ['omdat daar in die Karoo geen lug is om asem te haal nie, sê hulle ook', 'because there is no air in the Karoo to breathe, they also say, so no one stays'], ["omdat die Karoo self 'n groot stad is wat reeds vol is van mense", 'because the Karoo is itself a big city that is already full of people']], ['In droë gebiede is daar min gras, dus het elke skaap baie grond nodig en kan min mense daar bly.', 'In dry areas there is little grass, so each sheep needs lots of land and few people can live there.']),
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
  caps: [{ grade: 4, term: 1, subject: 'Social Sciences', topic: 'Geography: Places where people live (landmarks, routes and directions)' }],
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
    k(1, ["Wat is 'n baken (landmark)?", 'What is a landmark?'], ["'n plek of ding wat jy maklik kan sien en onthou", 'a place or thing you can easily see and remember'], [["'n soort pad met 'n paar draaie en 'n klipperige oppervlak", 'a kind of road with a few bends and a stony surface'], ["'n draai na links by die einde van 'n lang reguit straat", 'a turn to the left at the end of a long straight street'], ["die naam van 'n straat, soos op 'n bordjie by die hoek", 'the name of a street, as on a sign at the corner']], ['Bakens help ons die pad vind omdat hulle maklik raakgesien word.', 'Landmarks help us find the way because they are easy to spot.']),
    k(1, ["Watter een is 'n natuurlike baken?", 'Which one is a natural landmark?'], ["'n rivier", 'a river'], [["'n brug", 'a bridge'], ["'n taxistaanplek", 'a taxi rank'], ["'n kerk", 'a church']], ["'n Rivier is deur die natuur gemaak. Die ander drie is deur mense gebou.", 'A river is made by nature. The other three were built by people.']),
    k(1, ["Watter een is 'n mensgemaakte baken?", 'Which one is a human-made landmark?'], ["'n brug oor 'n rivier, deur mense gebou en gebruik", 'a bridge over a river, built and used by people'], [["'n berg wat deur die natuur gevorm is, ver bo die dorp", 'a mountain formed by nature, high above the town'], ["'n rivier wat vanself deur die vallei na die see vloei", 'a river that flows by itself through the valley to the sea'], ["'n ou baobabboom wat al honderde jaar op dieselfde plek staan", 'an old baobab tree that has stood in the same place for hundreds of years']], ["Mense bou brûe. 'n Berg, rivier en boom is natuurlik.", 'People build bridges. A mountain, river and tree are natural.']),
    k(1, ['Watter woord beteken om nie te draai nie?', 'Which word means not turning at all?'], ['reguit', 'straight'], [['links', 'left'], ['regs', 'right'], ['omdraai', 'turn around']], ['Reguit beteken jy loop in dieselfde rigting aan.', 'Straight means you keep walking in the same direction.']),
    k(2, ['Waarom help bakens as jy die pad moet verduidelik?', 'Why do landmarks help when you have to explain the way?'], ['hulle is maklik om te sien en te onthou, so mense weet waar om te draai', 'they are easy to see and remember, so people know where to turn'], [['hulle maak die roete korter, want jy kan dan oor bakens heen kortpad loop', 'they make the route shorter, because you can then take a shortcut over landmarks'], ['hulle sê presies hoeveel kilometer dit is van een plek na die volgende een', 'they tell exactly how many kilometres it is from one place to the next'], ['hulle laat mense vinniger loop omdat hulle gou by die volgende bakens wil kom', 'they make people walk faster because they want to reach the next landmark soon']], ['Bakens is merkers langs die pad wat ons herken.', 'Landmarks are markers along the way that we recognise.']),
    k(2, ['Jy staan voor die skoolhek. \'n Kerk staan aan jou linkerhand. Aan watter kant van jou is die kerk?', 'You stand in front of the school gate. A church stands at your left hand. On which side of you is the church?'], ['links', 'left'], [['regs', 'right'], ['agter jou', 'behind you'], ['reg voor jou', 'right in front of you']], ['Links is die kant van jou linkerhand.', 'Left is the side of your left hand.']),
    k(2, ["Watter aanwysing gebruik 'n baken?", 'Which instruction uses a landmark?'], ['Loop verby die winkel en draai by die kerk.', 'Walk past the shop and turn at the church.'], [['Draai links, dan regs, dan weer links, en gaan so aan.', 'Turn left, then right, then left again, and carry on like that.'], ['Loop 200 treë reguit en draai dan 90 grade na regs.', 'Walk 200 steps straight and then turn 90 degrees to the right.'], ['Gaan net eers daar anderkant en kyk dan maar verder.', 'Just go over there first and then take a look further on.']], ['Die winkel en die kerk is bakens waarna jy kan kyk.', 'The shop and the church are landmarks you can look for.'], 'church'),
    k(2, ["Watter aanwysing sal 'n vreemdeling die beste help?", 'Which direction would help a stranger best?'], ['Loop verby die bakkery, draai links by die kerk; die kliniek is regs.', 'Walk past the bakery, turn left at the church; the clinic is on your right.'], [['Dit is naby die plek daar anderkant, jy sal dit sommer sien as jy loop.', 'It is near the place over there, you will simply see it as you walk.'], ['Jy kan dit nie mis nie, dit is baie maklik om te vind, so gaan maar.', "You can't miss it, it is very easy to find, so just go ahead."], ['Volg net die ander mense wat in daardie rigting loop, hulle gaan daarheen.', 'Just follow the other people who are walking in that direction, they are going there.']], ['Goeie aanwysings het bakens, draaie en volgorde.', 'Good directions have landmarks, turns and order.']),
    k(2, ["Watter woorde help om die stappe van 'n roete in volgorde te sê?", 'Which words help to give the steps of a route in order?'], ['eers, dan, daarna, laastens', 'first, then, next, finally'], [['groot, klein, lank, kort, wyd, smal', 'big, small, long, short, wide, narrow'], ['rooi, blou, groen, geel, pers, oranje', 'red, blue, green, yellow, purple, orange'], ['vinnig, stadig, hard, sag, warm, koud', 'fast, slow, loud, soft, warm, cold']], ['Hierdie woorde wys die volgorde van die stappe.', 'These words show the order of the steps.']),
    k(2, ["Watter een is NIE 'n goeie baken nie?", 'Which one is NOT a good landmark?'], ["'n taxi wat net stilgehou het om 'n passasier af te laai", 'a taxi that has just stopped to drop off a passenger'], [["'n hoë kerktoring wat oor die hele dorp uitsteek bo die huise", 'a tall church tower that stands out over the whole town above the houses'], ["'n groot koppie wat jy van ver af kan sien aan die dorp se kant", 'a big hill that you can see from far away on the side of the town'], ["'n ou brug oor die rivier wat al baie jare daar staan en bly", 'an old bridge over the river that has stood there for many years and stays']], ["'n Baken moet op dieselfde plek bly. 'n Taxi ry weer weg.", 'A landmark must stay in the same place. A taxi drives away again.'], 'taxi'),
    k(3, ['Jy loop met die pad langs met die opkomende son voor jou (jy loop oos). By die kruising moet jy noord gaan. Watter kant draai jy?', 'You walk along a road with the rising sun in front of you (you are walking east). At the crossing you must go north. Which way do you turn?'], ['links', 'left'], [['regs', 'right'], ['jy draai om en loop terug', 'you turn around and walk back'], ['jy loop reguit aan', 'you keep walking straight']], ['As jy oos kyk, is noord aan jou linkerkant.', 'If you face east, north is on your left.']),
    k(3, ['Op pad skool toe loop jy met die winkel aan jou regterkant verby. Op pad terug huis toe met dieselfde pad is die winkel aan jou …', 'On your way to school you walk past a shop on your right. On your way home along the same road the shop is on your …'], ['linkerkant', 'left'], [['regterkant', 'right'], ['agter jou', 'behind you'], ['voor jou', 'in front of you']], ['As jy omdraai, ruil links en regs om.', 'When you turn around, left and right swap.']),
    k(3, ['Zinhle loop van die huis af verby die bakkery, steek die stroom by die brug oor, loop verby die kerk en kom by die skool. Verby watter baken loop sy eerste?', 'Zinhle walks from home past the bakery, crosses the stream at the bridge, walks past the church and reaches the school. Which landmark does she pass first?'], ['die bakkery, waar sy eerste verbyloop', 'the bakery, which she walks past first'], [['die brug, waar sy die stroom oorsteek', 'the bridge, where she crosses the stream'], ['die kerk, waar sy na die brug verbyloop', 'the church, which she passes after the bridge'], ['die skool, waar sy uiteindelik aankom', 'the school, where she finally arrives']], ['Sy gaan in die volgorde: bakkery, brug, kerk, skool.', 'She goes in the order: bakery, bridge, church, school.']),
    k(3, ['Watter twee bakens is albei natuurlik?', 'Which two landmarks are both natural?'], ["'n rivier en 'n koppie", 'a river and a hill'], [["'n kerk en 'n brug", 'a church and a bridge'], ["'n toring en 'n koppie", 'a tower and a hill'], ["'n winkel en 'n rivier", 'a shop and a river']], ['Rivier en koppie het in die natuur ontstaan. Mense het kerke, brûe, torings en winkels gebou.', 'A river and a hill formed in nature. People built churches, bridges, towers and shops.']),
    k(3, ["Jy teken 'n roete na die skool. Wat moet reg wees in jou skets?", 'You draw a route to school. What must be right in your sketch?'], ['die volgorde van die bakens en die draaie op die pad', 'the order of the landmarks and the turns on the way'], [['die presiese kleur van elke huis en elke dak wat jy sien', 'the exact colour of every house and every roof you see'], ['elke gebou en elke straat presies in skaal geteken', 'every building and every street drawn exactly to scale'], ['hoe oud elke gebou is en wanneer dit gebou is', 'how old each building is and when it was built']], ['Iemand moet jou skets kan volg, daarom moet die volgorde en draaie reg wees.', 'Someone must be able to follow your sketch, so the order and the turns must be right.']),
    k(3, ['Waarom is straatname nuttig in aanwysings?', 'Why are street names useful in directions?'], ["hulle sê watter pad jy moet volg, soos 'n merker", 'they say which road you must follow, like a marker'], [['hulle wys hoe lank elke pad in kilometers is', 'they show how long each road is in kilometres'], ['hulle maak die pad breër sodat verkeer makliker kan ry', 'they make the road wider so that traffic can drive more easily'], ['hulle vertel vir jou hoe die weer op die pad sal wees', 'they tell you what the weather will be like on the road']], ["Met 'n naam weet mens watter pad bedoel word.", 'With a name you know which road is meant.']),
    k(4, ['Thabo loop van sy huis af, draai regs, loop reguit tot by die hoek, draai links en stop by die skool. Wat moet hy doen om van die skool af huis toe te loop?', 'Thabo walks from his house, turns right, walks straight to the corner, turns left and stops at the school. What must he do to walk home from the school?'], ['terug na die hoek loop, regs draai en reguit huis toe loop', 'walk back to the corner, turn right and walk straight home'], [['terug na die hoek loop, links draai en reguit huis toe loop', 'walk back to the corner, turn left and walk straight home'], ['by die hoek reguit aanloop sonder om te draai, tot by die huis', 'keep walking straight past the corner without turning, as far as the house'], ['by die skoolhek regs draai en dadelik reguit huis toe loop', 'turn right at the school gate and straight away walk straight home']], ['Om terug te gaan, volg jy die roete agtertoe. Die draaie ruil ook om: wat links was, word regs.', 'To go back you follow the route in reverse. The turns swap too: what was left becomes right.']),
    k(4, ['Die winkel kom vóór die kerk langs die pad. Sipho sê: “Loop verby die winkel en draai dan links by die kerk.” Ayanda sê: “Draai links by die kerk en loop dan verby die winkel.” Wie het die bakens in die regte volgorde gegee?', 'The shop comes before the church along the road. Sipho says: “Walk past the shop, then turn left at the church.” Ayanda says: “Turn left at the church, then walk past the shop.” Who gave the landmarks in the right order?'], ['Sipho', 'Sipho'], [['Ayanda', 'Ayanda'], ['albei, want dit is dieselfde roete', 'both, because it is the same route'], ['nie een nie, want links is verkeerd', 'neither, because left is wrong']], ['Die winkel kom eerste, dan die kerk. Die volgorde van bakens is deel van die roete.', 'The shop comes first, then the church. The order of landmarks is part of the route.']),
    k(4, ['Jy loop om \'n blok en draai by elke hoek na links. Na vier draaie na links, waar is jy?', 'You walk around a block and turn left at every corner. After four left turns, where are you?'], ['terug waar jy begin het', 'back where you started'], [['vier blokke van waar jy begin het', 'four blocks from where you started'], ['aan die ander kant van die dorp', 'on the other side of the town'], ['op die dak', 'on the roof']], ['Vier draaie van 90° maak \'n volle kring en bring jou terug by die begin as die blok vierkantig is.', 'Four turns of 90° make a full circle and bring you back to the start if the block is square.']),
    k(4, ['Watter een is die swakste baken as iemand die roete volgende jaar wil gebruik?', 'Which one would be the poorest landmark if someone wants to use the route next year?'], ["'n tent vir 'n troue wat hierdie naweek opgeslaan is", 'a tent for a wedding that is put up this weekend'], [["'n ou kerk wat al meer as honderd jaar op die hoek staan", 'an old church that has stood on the corner for more than a hundred years'], ['die hoë berg agter die dorp wat van oral af te sien is', 'the high mountain behind the town that can be seen from everywhere'], ['die groot rivierbrug wat elke dag deur baie mense gebruik word', 'the big river bridge that is used by many people every day']], ['Die tent is net tydelik. Goeie bakens bly jare lank op dieselfde plek.', 'The tent is only temporary. Good landmarks stay in the same place for years.']),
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
  caps: [{ grade: 4, term: 1, subject: 'Social Sciences', topic: 'Geography: Places where people live (people’s needs)' }],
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
    k(1, ["Watter een is 'n wens?", 'Which one is a want?'], ["'n nuwe speletjiekonsole vir pret", 'a new game console for fun'], [['skoon water om elke dag te drink', 'clean water to drink every day'], ["'n huis met 'n dak om in te slaap", 'a home with a roof to sleep in'], ['kos om elke dag aan te eet en te groei', 'food to eat every day and to grow']], ["Jy kan sonder 'n speletjiekonsole leef. Water, skuiling en kos is behoeftes.", 'You can live without a game console. Water, shelter and food are needs.']),
    k(1, ['Hoe heet \'n plek wat ons teen reën en koue beskerm?', 'What do we call a place that protects us from rain and cold?'], ['skuiling', 'shelter'], [['energie', 'energy'], ['hulpbron', 'resource'], ['oes', 'harvest']], ["'n Huis is skuiling.", 'A home is shelter.'], 'house'),
    k(1, ['Klinieke en dokters help ons behoefte aan …', 'Clinics and doctors help meet our need for …'], ['gesondheidsorg en medisyne', 'health care and medicine'], [["skuiling, soos 'n huis of 'n tent", 'shelter, such as a house or a tent'], ['kos, soos mielies, groente en vleis', 'food, such as maize, vegetables and meat'], ['energie, soos elektrisiteit of hout', 'energy, such as electricity or wood']], ['Gesondheidsorg beteken om siek mense te help en gesond te bly.', 'Health care means helping sick people and staying healthy.'], 'hospital'),
    k(2, ['Watter twee dinge is albei behoeftes?', 'Which two things are both needs?'], ['kos en water', 'food and water'], [["'n fiets en 'n speletjie", 'a bicycle and a game'], ["'n televisie en 'n foon", 'a television and a phone'], ["'n swembad en lekkers", 'a swimming pool and sweets']], ['Kos en water het alle mense nodig om te lewe.', 'All people need food and water to live.']),
    k(2, ["Watter een is 'n bron van energie?", 'Which one is a source of energy?'], ['sonlig wat op sonpanele skyn', 'sunlight shining on solar panels'], [["'n baksteenmuur om 'n huis of skool", 'a brick wall around a house or school'], ["'n watertenk bo-op 'n hoë stander", 'a water tank on top of a high stand'], ["'n pad wat twee dorpe met mekaar verbind", 'a road that joins two towns to each other']], ['Sonpanele maak elektrisiteit uit sonlig.', 'Solar panels make electricity from sunlight.']),
    k(2, ["Hoe lank kan 'n mens sonder water leef?", 'How long can a person live without water?'], ["net 'n paar dae, tot ongeveer drie", 'only a few days, about three at most'], [["'n paar maande, as jy rus en nie beweeg nie", 'a few months, if you rest and do not move around'], ['baie weke, solank jy genoeg kos het om te eet', 'many weeks, as long as you have enough food to eat'], ["amper 'n jaar, as dit nie te warm is nie", 'almost a year, if it is not too hot']], ["Ons liggaam het gou water nodig. 'n Mens oorleef nie lank sonder nie.", 'Our body needs water soon. A person does not survive long without it.']),
    k(2, ['Waarom het mense skuiling nodig?', 'Why do people need shelter?'], ['om hulle teen weer en gevaar te beskerm, soos reën', 'to protect them from weather and danger, such as rain'], [['om hul speelgoed en ander besittings veilig te bêre', 'to store their toys and other belongings safely'], ['om kos vir die hele gesin in te kweek en te oes', 'to grow food for the whole family inside and harvest it'], ['om water vir die gesin te maak uit die lug en klip', 'to make water for the family out of air and stone']], ["'n Huis hou ons droog, warm of koel en veilig.", 'A home keeps us dry, warm or cool and safe.']),
    k(2, ['Watter een wys iemand wat die behoefte aan kos vervul?', 'Which one shows someone meeting the need for food?'], ["groente in 'n tuin kweek vir die gesin", 'growing vegetables in a garden for the family'], [['sokker speel saam met vriende op die veld', 'playing soccer with friends out on the field'], ["'n speelgoed koop by 'n winkel in die dorp", 'buying a toy from a shop in the town'], ["'n mooi prent skilder vir die klaskamer se muur", 'painting a nice picture for the classroom wall']], ['Groente is kos. Wie dit kweek, vervul die behoefte aan kos.', 'Vegetables are food. Someone who grows them is meeting the need for food.'], 'seedling'),
    k(2, ["Watter een is 'n manier om water te kry waar daar geen krane is nie?", 'Which one is a way to get water where there are no taps?'], ["'n boorgat wat water uit die grond pomp en gee", 'a borehole pumping and giving water from underground'], [["'n yskas wat kos en drinkgoed in 'n kombuis koud hou", 'a fridge that keeps food and drinks cold in a kitchen'], ["'n vulstasie waar motors petrol en diesel kry", 'a petrol station where cars get petrol and diesel'], ["'n geteerde pad wat twee dorpe met mekaar verbind", 'a tarred road that joins two towns to each other']], ["'n Boorgat bring grondwater op.", 'A borehole brings groundwater up.']),
    k(3, ['Een gesin kook op elektrisiteit en \'n ander op \'n houtvuur. Watter behoefte vervul albei?', 'One family cooks on electricity and another on a wood fire. Which need are both meeting?'], ['energie', 'energy'], [['skuiling', 'shelter'], ['gesondheidsorg', 'health care'], ['vervoer', 'transport']], ['Elektrisiteit en hout is albei bronne van energie vir kook.', 'Electricity and wood are both sources of energy for cooking.']),
    k(3, ['Waarom bly mense in verskillende soorte huise?', 'Why do people live in different kinds of homes?'], ['hulle gebruik wat hulle kan kry en wat by die klimaat pas', 'they use what they can get and what suits the climate'], [['omdat net een soort huis die reën regtig kan keer, glo hulle', 'because only one kind of house can really keep out rain, they believe'], ['omdat mense eintlik geen skuiling nodig het nie, hoe ook al', 'because people do not really need shelter at all, however it is'], ['omdat wette sê almal moet in hutte bly, in alle lande', 'because laws say that everyone must live in huts, in all countries']], ['Skuiling vervul dieselfde behoefte, maar dit lyk anders volgens materiaal, klimaat en geld.', 'Shelter meets the same need but looks different according to materials, climate and money.']),
    k(3, ["'n Kind raak siek en daar is nie naby 'n kliniek nie. Watter behoefte word swak vervul?", 'A child becomes sick and there is no clinic nearby. Which need is being met poorly?'], ['gesondheidsorg en medisyne', 'health care and medicine'], [['kos, soos mielies, groente en vleis', 'food, such as maize, vegetables and meat'], ["skuiling, soos 'n huis of 'n tent", 'shelter, such as a house or a tent'], ['energie, soos elektrisiteit of hout', 'energy, such as electricity or wood']], ['Sonder kliniek of dokter is gesondheidsorg moeilik.', 'Without a clinic or doctor, health care is difficult.']),
    k(3, ['Watter lys het net behoeftes?', 'Which list has only needs?'], ['water, kos, skuiling', 'water, food, shelter'], [['water, speelgoed, skuiling', 'water, toys, shelter'], ['kos, speelgoedrobot, kliniek', 'food, toy robot, clinic'], ['energie, speelgoedmotor, kos', 'energy, toy car, food']], ['Speelgoed is wense. Water, kos, skuiling, gesondheidsorg en energie is behoeftes.', 'Toys are wants. Water, food, shelter, health care and energy are needs.']),
    k(3, ['In 2018 was Kaapstad se damme byna leeg. Wat het mense gedoen?', 'In 2018 Cape Town’s dams were almost empty. What did people do?'], ['hulle het baie minder water gebruik en gedeel', 'they used much less water and shared it with everyone'], [['hulle het seewater reguit deur pype na al die huise gepyp', 'they piped sea water straight through pipes to all the houses'], ['hulle het oornag baie hoër damme gebou om te vul', 'they built much higher dams overnight to fill up'], ['hulle het skielik opgehou om enige water nodig te hê', 'they suddenly stopped needing any water at all']], ['Toe water skaars was, het mense minder gebruik, sodat dit langer sou hou.', 'When water was scarce people used less so that it would last longer.']),
    k(3, ["As daar nie genoeg van 'n hulpbron vir almal is nie, wat is die regverdigste oplossing?", 'When there is not enough of a resource for everyone, what is the fairest solution?'], ['om dit te deel en versigtig te gebruik, vir almal', 'to share it and use it carefully, for everyone'], [['om dit alles aan die sterkste mense te gee wat dit vat', 'to give it all to the strongest people who take it'], ['om dit so vinnig moontlik te gebruik voor dit opraak', 'to use it as fast as possible before it runs out'], ['om die probleem te ignoreer en niks daaraan te doen nie', 'to ignore the problem and do nothing about it at all']], ['Deel en spaar sodat almal wat nodig het, iets kry.', 'Sharing and saving means everyone gets something of what they need.']),
    k(4, ["'n Skool kry water uit 'n boorgat en elektrisiteit van sonpanele. Watter twee behoeftes word vervul?", 'A school gets water from a borehole and electricity from solar panels. Which two needs are being met?'], ['water en energie', 'water and energy'], [['kos en gesondheidsorg', 'food and health care'], ['skuiling en kos', 'shelter and food'], ['gesondheidsorg en skuiling', 'health care and shelter']], ['Die boorgat gee water en die sonpanele gee energie.', 'The borehole gives water and the solar panels give energy.']),
    k(4, ['Mense in koue bergstreke bou dikwels huise met dik mure en klein vensters. Mense in baie warm streke gebruik dikwels grasdakke. Wat wys dit?', 'People in cold mountain areas often build houses with thick walls and small windows. People in very hot areas often use thatched roofs. What does this show?'], ['mense bou skuiling wat by die klimaat en materiaal pas', 'people build shelter that suits the climate and the materials'], [['almal moet dieselfde tipe huis hê, ongeag waar hulle woon', 'everyone must have the same type of house, wherever they live'], ['koue plekke het geen skuiling nodig nie, want mense hou van koue', 'cold places need no shelter, because people like the cold'], ['huise is net wense en nie behoeftes nie, in warm of koue plekke', 'houses are only wants and not needs, in warm or cold places']], ['Die behoefte aan skuiling is dieselfde, maar die oplossing verskil volgens klimaat.', 'The need for shelter is the same, but the solution differs with the climate.']),
    k(4, ['Waar word die behoefte aan gesondheidsorg die beste vervul?', 'Where is the need for health care best met?'], ["in 'n gebied met 'n kliniek binne stapafstand", 'in an area with a clinic within walking distance'], [["in 'n gebied waar die naaste kliniek 80 km weg is en daar geen vervoer is nie", 'in an area where the nearest clinic is 80 km away and there is no transport'], ["in 'n gebied waar die kliniek gesluit is", 'in an area where the clinic is closed'], ["in 'n gebied sonder enige dokter of verpleegster", 'in an area without any doctor or nurse']], ["As gesondheidsorg naby is, kan mense gou hulp kry.", 'When health care is near, people can get help quickly.']),
    k(4, ['Watter stelling oor behoeftes is waar?', 'Which statement about needs is true?'], ['Alle mense het dieselfde behoeftes, maar vervul dit verskillend.', 'All people have the same needs, but meet them differently.'], [['Wense is belangriker as behoeftes, want hulle is lekkerder om te hê.', 'Wants are more important than needs, because they are nicer to have.'], ['Almal vervul hul behoeftes op presies dieselfde manier in alle lande.', 'Everyone meets their needs in exactly the same way in all countries.'], ['Behoeftes verander elke dag heeltemal en niemand weet wat hulle is nie.', 'Needs change completely every day and nobody knows what they are.']], ['Elkeen het water, kos, skuiling, gesondheid en energie nodig, maar hoe hulle dit kry, verskil.', 'Everyone needs water, food, shelter, health and energy, but how they get them differs.']),
    k(4, ['Elektrisiteit is beperk. Wat help die meeste dat daar genoeg vir almal is?', 'Electricity is limited. What helps most to make sure there is enough for everyone?'], ["minder gebruik, soos ligte afskakel as jy 'n kamer verlaat", 'using less, such as switching off lights when you leave a room'], [['alle ligte in die huis dag en nag laat brand vir veiligheid', 'leaving all the lights in the house on day and night for safety'], ['meer toestelle gelyk aanskakel sodat alles vinniger klaar is', 'switching on more appliances at once so that everything is done sooner'], ['die krag ignoreer en net hoop dat dit nog lank sal duur', 'ignoring the power and just hoping that it will still last a long time']], ['As elkeen minder gebruik, hou dieselfde hulpbron langer.', 'If everyone uses less, the same resource lasts longer.'], 'high-voltage'),
    k(5, ['\'n Droogte vernietig die mieliesoes. Watter behoefte van mense in die stad word die meeste direk geraak?', 'A drought ruins the maize harvest. Which need of people in the city is most directly affected?'], ['kos', 'food'], [['skuiling', 'shelter'], ['gesondheidsorg', 'health care'], ['energie vir ligte', 'energy for lights']], ['Mielies is kos. As daar min is, word kos skaarser en duurder, ook vir stadsmense.', 'Maize is food. If there is less, food becomes scarcer and more expensive, also for city people.'], 'ear-of-corn'),
    k(5, ["Dorp A het een boorgat vir 500 mense. Dorp B het 'n kraan in elke erf. Watter stelling is reg?", 'Town A has one borehole for 500 people. Town B has a tap in every yard. Which statement is correct?'], ['Albei het water nodig, maar dorp A moet meer deel en beplan.', 'Both need water, but town A must share and plan more.'], [["Dorp A het nie water nodig nie, want hulle het 'n boorgat daar.", 'Town A does not need water, because they have a borehole.'], ['Dorp B het minder water nodig as dorp A, want hulle het krane.', 'Town B needs less water than town A, because they have taps.'], ['Dorp A kan sonder water leef, want 500 mense deel dit onder mekaar.', 'Town A can live without water, because 500 people share it.']], ['Die behoefte is dieselfde, maar waar water moeiliker verkry word, moet mense dit versigtiger deel.', 'The need is the same, but where water is harder to get people must share it more carefully.']),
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
  caps: [{ grade: 4, term: 2, subject: 'Social Sciences', topic: 'Geography: Map skills (plan view, symbols and keys)' }],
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
    k(1, ["Wat verduidelik wat die simbole op 'n kaart beteken?", 'What explains what the symbols on a map mean?'], ['die sleutel, langs die kaart', 'the map key, beside the map'], [['die titel, bo-aan die kaart', 'the title, at the top of the map'], ['die rand, om die kaart, die lyn', 'the border, around the map'], ['die noordpyl, op een hoek, die pyl', 'the north arrow, in one corner']], ['Die sleutel (legend) is die lys van simbole en wat hulle beteken.', 'The key (legend) is the list of symbols and what they mean.']),
    k(1, ["'n Ronde bord van bo af gesien, lyk soos 'n …", 'A round plate seen from above looks like a …'], ['sirkel', 'circle'], [['vierkant', 'square'], ['driehoek', 'triangle'], ['ster', 'star']], ["Die bord is rond, dus sien jy van bo 'n sirkel.", 'The plate is round, so from above you see a circle.']),
    k(1, ["Hoe heet 'n klein prentjie op 'n kaart wat vir iets regs staan?", 'What do we call a small picture on a map that stands for something real?'], ["'n simbool", 'a symbol'], [["'n skaal", 'a scale'], ["'n rigting", 'a direction'], ["'n kompas", 'a compass']], ['Simbole staan vir regte dinge soos huise, paaie en riviere.', 'Symbols stand for real things such as houses, roads and rivers.']),
    k(2, ["Watter aansig van 'n koppie wys die ronde opening as 'n sirkel?", 'Which view of a cup shows the round opening as a circle?'], ['reg van bo af, in die opening in', 'straight from above'], [["van die sy af, soos by 'n tafel", 'from the side, as at a table'], ['van voor af, deur die handvatsel', 'from the front, through the handle side'], ['van agter af, teen die kant', 'from behind, against the back']], ['Van bo af kyk jy in die koppie en sien die ronde rand.', 'From above you look into the cup and see the round rim.']),
    k(2, ['Waarom gebruik kaarte simbole?', 'Why do maps use symbols?'], ['om baie dinge duidelik in min spasie te wys', 'to show many things clearly in little space'], [['omdat baie mense nie kan lees nie en prente nodig het', 'because many people cannot read and need pictures'], ["omdat regte dinge te swaar is om op 'n kaart te sit", 'because real things are too heavy to put on a map'], ["om die kaart so ouerwets te laat lyk soos 'n antieke een", 'to make the map look as old-fashioned as an antique one']], ['Simbole is klein en eenvoudig, so die kaart bly netjies.', 'Symbols are small and simple, so the map stays neat.']),
    k(2, ["In 'n kaartsleutel staan 'n blou lyn vir 'n rivier. Wat wys 'n blou lyn op die kaart?", 'In a map key a blue line stands for a river. What does a blue line on the map show?'], ["'n rivier", 'a river'], [["'n pad", 'a road'], ["'n spoorlyn", 'a railway line'], ["'n heining", 'a fence']], ['Die sleutel sê blou lyn is rivier.', 'The key says a blue line is a river.']),
    k(2, ["'n Skoenboks van bo af gesien, lyk soos 'n …", 'A shoebox seen from above looks like a …'], ["'n reghoek, met vier hoeke", 'a rectangle, with four corners'], [["'n sirkel, sonder enige hoeke", 'a circle, without any corners'], ["'n driehoek, met net drie hoeke", 'a triangle, with only three corners'], ["'n kruis, met vier arms uit die middel", 'a cross, with four arms from the middle']], ["Die bokant van 'n boks is 'n reghoek.", 'The top of a box is a rectangle.']),
    k(2, ["Jy kry 'n nuwe kaart. Wat doen jy eerste?", 'You get a new map. What do you do first?'], ['kyk wat die simbole in die sleutel beteken', 'look at what the symbols in the key mean'], [['kleur die kaart netjies in met al die kleure wat jy het', 'colour the map in neatly with all the colours you have'], ['skeur die sleutel af sodat dit nie in die pad is nie', 'tear off the key so that it is not in the way'], ['tel al die paaie wat op die kaart voorkom en skryf dit neer', 'count all the roads that appear on the map and write them down']], ['Sonder die sleutel kan jy nie die simbole verstaan nie.', 'Without the key you cannot understand the symbols.']),
    k(2, ["Hoe teken ons gewoonlik 'n tafel op 'n plan van 'n klaskamer?", 'How do we usually draw a table on a plan of a classroom?'], ["as 'n reghoek, van bo af gesien", 'as a rectangle seen from above'], [["as 'n driehoek wat van die sy af gesien word", 'as a triangle that is seen from the side'], ['met vier lang bene wat reguit omhoog uit die vloer opstaan', 'with four long legs sticking straight up out of the floor'], ["as 'n sirkel met 'n handvatsel soos op 'n koffiebeker", 'as a circle with a handle, like on a coffee mug']], ["'n Plan wys die vorm van bo, dus is 'n tafelblad 'n reghoek.", 'A plan shows the shape from above, so a tabletop is a rectangle.']),
    k(3, ["'n Boom van bo af gesien, lyk soos …", 'A tree seen from above looks like …'], ["'n ronde groen vorm (die blare)", 'a round green shape (the leaves)'], [["'n lang bruin lyn met 'n punt aan die een kant", 'a long brown line with a point on one end'], ["'n driehoek met 'n stam wat onder uitsteek", 'a triangle with a trunk sticking out underneath'], ["'n reghoek wat regop staan soos 'n skoorsteen", 'a rectangle standing upright like a chimney']], ['Van bo sien jy die blaredak en nie die stam nie.', 'From above you see the crown of leaves and not the trunk.']),
    k(3, ['Watter stelling oor kaartsimbole is waar?', 'Which statement about map symbols is true?'], ['dieselfde simbool kan op ander kaarte iets anders beteken, dus lees jy die sleutel', 'the same symbol can mean something else on other maps, so you read the key'], [['elke simbool beteken op alle kaarte presies dieselfde ding, dus is geen sleutel nodig nie', 'every symbol means exactly the same thing on all maps, so no key is needed'], ['simbole moet altyd rooi wees sodat almal hulle op elke kaart kan sien en lees', 'symbols must always be red so that everyone can see and read them on every map'], ["simbole is altyd regte foto's van die plekke en dinge wat hulle voorstel", 'symbols are always real photographs of the places and things they stand for']], ['Elke kaart het sy eie sleutel, so jy moet dit altyd lees.', 'Every map has its own key, so you must always read it.']),
    k(3, ["'n Skoen van bo af gesien, lyk soos …", 'A shoe seen from above looks like …'], ["'n lang vorm soos 'n voetspoor", 'a long shape like a footprint'], [["'n volmaakte sirkel, met presies dieselfde breedte as lengte", 'a perfect circle, with exactly the same width as length'], ["'n klein vierkant, met vier gelyke sye van dieselfde lengte", 'a small square, with four equal sides of the same length'], ["'n hoë reghoek wat regop staan soos 'n lang deur of kas", 'a tall rectangle standing upright like a long door or cupboard']], ['Van bo sien jy die omtrek: lank en effens smaller by die hak.', 'From above you see the outline: long and slightly narrower at the heel.']),
    k(3, ["'n Kaart van jou skool wys elke klaskamer en elke boom. Is dit 'n groot- of kleinskaalkaart?", 'A map of your school shows every classroom and every tree. Is it a large-scale or small-scale map?'], ['grootskaal', 'large-scale'], [['kleinskaal', 'small-scale'], ['geen skaal nie', 'no scale'], ['dit is nie \'n kaart nie', 'it is not a map']], ["'n Klein gebied met baie besonderhede is grootskaal.", 'A small area with lots of detail is large-scale.']),
    k(3, ["'n Kaart van die hele Afrika wat net lande en groot stede wys, is …", 'A map of the whole of Africa showing only countries and big cities is …'], ['kleinskaal', 'small-scale'], [['grootskaal', 'large-scale'], ['\'n plan van \'n klaskamer', 'a plan of a classroom'], ['\'n syaansig', 'a side view']], ["'n Groot gebied met min besonderhede is kleinskaal.", 'A large area with little detail is small-scale.']),
    k(3, ["Sleutel: rooi blokkie = huis, groen sirkel = boom, rooi kruis = hospitaal. Die kaart wys 12 rooi blokkies, 3 groen sirkels en 1 rooi kruis. Hoeveel huise en hospitale is daar altesaam?", 'Key: red square = house, green circle = tree, red cross = hospital. The map shows 12 red squares, 3 green circles and 1 red cross. How many houses and hospitals are there altogether?'], ['13', '13'], [['12', '12'], ['16', '16'], ['4', '4']], ['12 huise + 1 hospitaal = 13. Die sirkels is bome.', '12 houses + 1 hospital = 13. The circles are trees.']),
    k(4, ["'n Keël (soos 'n ysroomkeël met die punt na bo) van bo af gesien, lyk soos …", 'A cone (like an ice-cream cone with the point up) seen from above looks like …'], ["'n sirkel met die punt in die middel", 'a circle with the point in the middle'], [["'n driehoek met die punt bo-aan die vorm", 'a triangle with the point at the top of the shape'], ["'n vierkant met 'n punt in elke hoek van die vorm", 'a square with a point in each corner of the shape'], ["'n reghoek met die punt aan die een lang kant", 'a rectangle with the point on one of its long sides']], ['Die onderkant van die keël is rond en die punt is bo-op die middel.', 'The bottom of the cone is round and the point is on top of the centre.']),
    k(4, ["Op 'n plan van 'n saal is die vierkant se een sy onderbreek met 'n gaping. Wat is dit waarskynlik?", 'On a plan of a hall one side of the rectangle has a gap. What is it most likely to be?'], ["'n deur", 'a door'], [["'n dak", 'a roof'], ["'n tafel", 'a table'], ["'n boom", 'a tree']], ["Op plans wys 'n gaping in 'n muur gewoonlik 'n deur of opening.", 'On plans a gap in a wall usually shows a door or opening.']),
    k(4, ['Kaart A wys elke huis in een straat. Kaart B wys die hele provinsie. Watter een is die grootskaalkaart?', 'Map A shows every house in one street. Map B shows the whole province. Which one is the large-scale map?'], ['A', 'A'], [['B', 'B'], ['albei is grootskaal', 'both are large-scale'], ['nie een nie', 'neither']], ["Hoe kleiner die gebied en hoe meer besonderhede, hoe groter die skaal.", 'The smaller the area and the more detail, the larger the scale.']),
    k(4, ["Waarom kan 'n planaansig van 'n klaskamer nie wys hoe hoog die kas is nie?", 'Why can a plan view of a classroom not show how tall the cupboard is?'], ['van bo af sien jy net lengte en breedte, nie hoogte nie', 'from above you only see length and width, not height'], [['omdat kaste glad nie bestaan nie en dus nie geteken kan word nie', 'because cupboards do not exist at all and so cannot be drawn'], ['omdat die plan te groot is en nie op een blad papier pas nie', 'because the plan is too big and does not fit on one sheet of paper'], ['omdat die kaartsleutel te klein is om hoogtes voor te stel nie', 'because the key is too small to be able to show any heights']], ['Kyk jy reguit af, sien jy die buitelyn en nie hoe hoog iets is nie.', 'Looking straight down, you see the outline and not how tall something is.']),
    k(4, ["Op 'n plaaskaart is 'n blou lyn 'n rivier en 'n bruin lyn 'n grondpad. Die bruin lyn gaan oor die blou lyn. Wat wys dit?", 'On a farm map a blue line is a river and a brown line is a gravel road. The brown line crosses the blue line. What does this show?'], ["die pad steek die rivier oor, dalk by 'n brug of drif", 'the road crosses the river, perhaps at a bridge or ford'], [['die rivier is opgedroog, so die pad loop net daaroor heen', 'the river has dried up, so the road just runs straight across it'], ["die pad is eintlik 'n rivier wat bruin gekleur is deur modder", 'the road is really a river that has turned brown with mud'], ['die plaas het twee riviere nodig, een blou en een bruin', 'the farm needs two rivers, a blue one and a brown one']], ['Kruisende lyne wys dat een oor die ander gaan.', 'Crossing lines show that one goes over the other.']),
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
  caps: [{ grade: 4, term: 2, subject: 'Social Sciences', topic: 'Geography: Map skills (grid references and compass directions)' }, { grade: 5, term: 1, subject: 'Social Sciences', topic: 'Geography: Map skills, focus Africa (eight compass points)' }],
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
    k(1, ["Watter rigting is gewoonlik bo-aan 'n kaart?", 'Which direction is usually at the top of a map?'], ['noord (bo-aan)', 'north (at the top)'], [['oos (aan die regterkant)', 'east (on the right side)'], ['suid (aan die onderkant)', 'south (at the bottom side)'], ['wes (aan die linkerkant)', 'west (on the left side)']], ['Die meeste kaarte het noord bo-aan.', 'Most maps have north at the top.']),
    k(1, ['Wat is teenoor noord?', 'What is opposite north?'], ['suid', 'south'], [['oos', 'east'], ['wes', 'west'], ['noordoos', 'north-east']], ['Noord en suid is teenoor mekaar.', 'North and south are opposite each other.']),
    k(1, ['In watter rigting kom die son op?', 'In which direction does the Sun rise?'], ['oos', 'east'], [['wes', 'west'], ['noord', 'north'], ['suid', 'south']], ['Die son kom in die ooste op en gaan in die weste onder.', 'The Sun rises in the east and sets in the west.'], 'sunrise'),
    k(2, ['In C4, waarvoor staan die 4?', 'In C4, what does the 4 stand for?'], ['die ry', 'the row'], [['die kolom', 'the column'], ['die skaal', 'the scale'], ['noord', 'north']], ['Die syfer wys die ry.', 'The number shows the row.']),
    k(2, ['Watter rigting is tussen noord en oos?', 'Which direction is between north and east?'], ['noordoos', 'north-east'], [['suidoos', 'south-east'], ['noordwes', 'north-west'], ['suidwes', 'south-west']], ['Noordoos lê tussen noord en oos.', 'North-east lies between north and east.']),
    k(2, ['Watter volgorde van die vier hoofrigtings is in die kloksrigting vanaf noord?', 'Which order of the four main directions goes clockwise from north?'], ['noord, oos, suid, wes', 'north, east, south, west'], [['noord, suid, oos, wes', 'north, south, east, west'], ['noord, wes, suid, oos', 'north, west, south, east'], ['oos, noord, suid, wes', 'east, north, south, west']], ['In die kloksrigting gaan ons van bo na regs, onder en links.', 'Clockwise we go from the top to the right, bottom and left.']),
    k(2, ["Op 'n kaart is die skool in B1, die kerk in C2, die hospitaal in D2 en die winkel in A3. Wat is in D2?", 'On a map the school is in B1, the church in C2, the hospital in D2 and the shop in A3. What is in D2?'], ['die hospitaal, in kolom D', 'the hospital, in column D'], [['die skool, in kolom B, ry 1', 'the school, in column B, row 1'], ['die kerk, in kolom C, ry 2', 'the church, in column C, row 2'], ['die winkel, in kolom A, ry 3', 'the shop, in column A, row 3']], ['D2 is die hospitaal.', 'D2 is the hospital.']),
    k(2, ['Waarheen wys \'n kompasnaald?', 'What does a compass needle point to?'], ['noord', 'north'], [['die naaste dorp', 'the nearest town'], ['die son', 'the Sun'], ['die naaste berg', 'the nearest mountain']], ['Die naald is \'n magneet en wys na die noorde.', 'The needle is a magnet and points to the north.']),
    k(2, ['Kerk C2, hospitaal D2, park C4, winkel A3. Watter twee is in dieselfde ry?', 'Church C2, hospital D2, park C4, shop A3. Which two are in the same row?'], ['kerk en hospitaal, albei in ry 2', 'church and hospital, both in row 2'], [['kerk en park, in ry 2 en ry 4', 'church and park, in rows 2 and 4'], ['hospitaal en park, in ry 2 en ry 4', 'hospital and park, in rows 2 and 4'], ['park en winkel, in ry 4 en ry 3', 'park and shop, in rows 4 and 3']], ['Die ry is die syfer: C2 en D2 is albei in ry 2.', 'The row is the number: C2 and D2 are both in row 2.']),
    k(3, ['Skool B1 en kerk C2. In watter rigting van die skool af is die kerk (noord is bo)?', 'School B1 and church C2. In which direction from the school is the church (north is up)?'], ['suidoos', 'south-east'], [['noordwes', 'north-west'], ['noordoos', 'north-east'], ['suidwes', 'south-west']], ['Van B na C is een kolom na regs (oos) en van ry 1 na ry 2 is een af (suid).', 'From B to C is one column right (east) and from row 1 to row 2 is one down (south).']),
    k(3, ['Hospitaal D2 en \'n bushalte in C3. In watter rigting van die hospitaal af is die bushalte (noord is bo)?', 'Hospital D2 and a bus stop in C3. In which direction from the hospital is the bus stop (north is up)?'], ['suidwes', 'south-west'], [['noordoos', 'north-east'], ['suidoos', 'south-east'], ['noordwes', 'north-west']], ['Van D na C is een kolom na links (wes) en van ry 2 na ry 3 is een af (suid).', 'From D to C is one column left (west) and from row 2 to row 3 is one down (south).']),
    k(3, ['Kolomme A tot D (links na regs) en rye 1 tot 4 (bo na onder). \'n Taxistaanplek is reg onder B2. Wat is sy ruitverwysing?', 'Columns A to D (left to right) and rows 1 to 4 (top to bottom). A taxi rank is directly below B2. What is its grid reference?'], ['B3', 'B3'], [['B1', 'B1'], ['C2', 'C2'], ['A2', 'A2']], ['Reg onder beteken dieselfde kolom (B) en een ry laer (3).', 'Directly below means the same column (B) and one row lower (3).']),
    k(3, ['Die park is in C4. Die meer is reg oos van die park. Wat is die meer se ruitverwysing?', 'The park is in C4. The lake is directly east of the park. What is the lake\'s grid reference?'], ['D4', 'D4'], [['B4', 'B4'], ['D3', 'D3'], ['C3', 'C3']], ['Oos is na regs: van kolom C na D, dieselfde ry (4).', 'East is to the right: from column C to D, the same row (4).']),
    k(3, ['Jy kyk suid. Die son kom op in die ooste. Aan watter kant van jou is die opkomende son?', 'You are facing south. The Sun rises in the east. On which side of you is the rising Sun?'], ['links', 'left'], [['regs', 'right'], ['voor jou', 'in front of you'], ['agter jou', 'behind you']], ['As jy suid kyk, is oos aan jou linkerkant en wes aan jou regterkant.', 'If you face south, east is on your left and west on your right.']),
    k(3, ['Watter rigting is teenoor noordoos?', 'Which direction is opposite north-east?'], ['suidwes', 'south-west'], [['noordwes', 'north-west'], ['suidoos', 'south-east'], ['suid', 'south']], ['Teenoor noord is suid en teenoor oos is wes, dus is teenoor noordoos suidwes.', 'Opposite north is south and opposite east is west, so opposite north-east is south-west.']),
    k(4, ['Jy begin by die skool in B1. Jy loop twee blokke suid en een blok oos. By watter blokkie kom jy uit?', 'You start at the school in B1. You walk two blocks south and one block east. Which block do you reach?'], ['C3', 'C3'], [['B3', 'B3'], ['C2', 'C2'], ['A3', 'A3']], ['Twee suid: B1 word B3. Een oos: B word C. Dus C3.', 'Two south: B1 becomes B3. One east: B becomes C. So C3.']),
    k(4, ['Waarom het die meeste kaarte noord bo-aan?', 'Why do most maps have north at the top?'], ["dit is 'n ooreenkoms sodat almal kaarte eenders lees", 'it is an agreement so that everyone reads maps alike'], [['omdat noord die langste kant van die hele Aarde is', 'because north is the longest side of the whole Earth'], ['omdat die son altyd in die noorde ondergaan en opkom', 'because the Sun always sets and rises in the north'], ["omdat die Aarde aan die bokant plat is soos 'n tafel", 'because the Earth is flat at the top like a table']], ["Noord bo is 'n ooreenkoms. Dit maak kaarte maklik om te lees.", 'North at the top is a convention. It makes maps easy to read.']),
    k(4, ['Thandi kyk wes en draai na regs. Waarheen kyk sy nou?', 'Thandi faces west and turns to her right. Which way is she facing now?'], ['noord, bo-aan die kaart', 'north, at the top of the map'], [['suid, onder-aan die kaart', 'south, at the bottom of the map'], ['oos, regs op die kaart', 'east, on the right of the map'], ['wes, links op die kaart', 'west, on the left of the map']], ['Regs draai is kloksgewys: wes word noord.', 'Turning right is clockwise: west becomes north.']),
    k(4, ['Thabo loop noordwes. In watter rigting loop hy as hy terugloop?', 'Thabo walks north-west. In which direction does he walk to come back?'], ['suidoos', 'south-east'], [['noordoos', 'north-east'], ['suidwes', 'south-west'], ['noordwes', 'north-west']], ['Teruggaan is die teenoorgestelde rigting: teenoor noordwes is suidoos.', 'Going back is the opposite direction: opposite north-west is south-east.']),
    k(4, ["'n Kaart is gedruk met die noordpyl wat na onder die bladsy wys. Waar is noord op die bladsy?", 'A map is printed with the north arrow pointing down the page. Where is north on the page?'], ['onder, aan die onderkant van die bladsy', 'at the bottom, at the foot of the page'], [['bo, aan die bokant van die bladsy', 'at the top, at the head of the page'], ['links, aan die linkerkant van die bladsy', 'on the left, at the left edge of the page'], ['regs, aan die regterkant van die bladsy', 'on the right, at the right edge of the page']], ['Die noordpyl wys altyd noord. Kyk dus altyd na die pyl.', 'The north arrow always points north. So always check the arrow.']),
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
  caps: [{ grade: 4, term: 2, subject: 'Social Sciences', topic: 'Geography: Map skills (globe, continents and oceans)' }, { grade: 5, term: 1, subject: 'Social Sciences', topic: 'Geography: Map skills, focus Africa (Equator, poles, continents)' }],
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
    k(2, ["Watter een is 'n oseaan?", 'Which one is an ocean?'], ["die Atlantiese Oseaan, 'n groot see", 'the Atlantic Ocean, a great sea'], [["Europa, 'n kontinent in die noorde", 'Europe, a continent in the north'], ['Asië, die grootste kontinent van almal', 'Asia, the biggest continent of all'], ["Australië, 'n kontinent met 'n eiland", 'Australia, a continent that is an island']], ['Europa, Asië en Australië is vastelande.', 'Europe, Asia and Australia are continents.']),
    k(2, ['Hoe heet die denkbeeldige lyn om die middel van die Aarde?', 'What is the imaginary line around the middle of the Earth called?'], ['die Ewenaar', 'the Equator'], [['die Noordpool', 'the North Pole'], ['die Suidpool', 'the South Pole'], ['\'n vasteland', 'a continent']], ['Die Ewenaar is halfpad tussen die pole.', 'The Equator is halfway between the poles.']),
    k(2, ['Watter oseaan lê aan Suid-Afrika se ooskus (Durban)?', 'Which ocean lies on South Africa\'s east coast (Durban)?'], ['die Indiese Oseaan', 'the Indian Ocean'], [['die Atlantiese Oseaan', 'the Atlantic Ocean'], ['die Stille Oseaan', 'the Pacific Ocean'], ['die Arktiese Oseaan', 'the Arctic Ocean']], ['Durban lê aan die Indiese Oseaan.', 'Durban lies on the Indian Ocean.']),
    k(2, ['Watter oseaan lê aan Suid-Afrika se weskus (Atlantiese kus, Kaapstad)?', "Which ocean lies on South Africa's west coast (Cape Town)?"], ['die Atlantiese Oseaan, by Kaapstad', 'the Atlantic Ocean, at Cape Town'], [['die Indiese Oseaan, by Durban', 'the Indian Ocean, at Durban'], ['die Stille Oseaan, by Hawaii', 'the Pacific Ocean, at Hawaii'], ['die Suidelike Oseaan, by Antarktika', 'the Southern Ocean, at Antarctica']], ['Die Atlantiese Oseaan lê aan die westekant.', 'The Atlantic Ocean lies on the western side.']),
    k(2, ['Watter vasteland is met ys bedek en het geen permanente inwoners nie?', 'Which continent is covered in ice and has no permanent residents?'], ['Antarktika, by die Suidpool', 'Antarctica, at the South Pole'], [['Australië, tussen twee oseane', 'Australia, between two oceans'], ['Europa, met baie lande in die noorde', 'Europe, with many countries in the north'], ['Afrika, met warm woestyne en woude', 'Africa, with hot deserts and forests']], ['Net navorsers bly tydelik in Antarktika.', 'Only researchers stay in Antarctica for a time.'], 'snowflake'),
    k(2, ['Watter vorm het die Aarde ongeveer?', 'What shape does the Earth have, roughly?'], ["'n bol", 'a ball'], [["'n plat bord", 'a flat plate'], ["'n kubus", 'a cube'], ["'n piramide", 'a pyramid']], ['Die Aarde is amper heeltemal rond.', 'The Earth is almost perfectly round.']),
    k(3, ['Waar is die Noordpool en Suidpool?', 'Where are the North Pole and the South Pole?'], ['aan die bo- en onderkant van die Aarde, waar die as uitkom', 'at the top and bottom of the Earth, where the axis comes out'], [['aan die linker- en regterkant van die kaart, by die rande', 'at the left and right of the map, at the edges'], ['in die middel van die Aarde, diep onder die grond, waar dit warm is', 'in the middle of the Earth, deep under the ground, where it is hot'], ['saam by die Ewenaar, in die middel van die wêreldkaart se vlak', "together at the Equator, in the middle of the world map's flat surface"]], ['Die as loop deur die Aarde en kom by die twee pole uit.', 'The axis runs through the Earth and comes out at the two poles.']),
    k(3, ['Deur watter van hierdie vastelande loop die Ewenaar?', 'Through which of these continents does the Equator run?'], ['Afrika', 'Africa'], [['Europa', 'Europe'], ['Antarktika', 'Antarctica'], ['Noord-Amerika', 'North America']], ['Die Ewenaar loop onder meer deur Gaboen, Kongo, Uganda en Kenia in Afrika.', 'The Equator runs through Gabon, Congo, Uganda and Kenya in Africa, among others.']),
    k(3, ['Watter stelling oor die oseane is waar?', 'Which statement about the oceans is true?'], ['al die oseane hang aanmekaar', 'all the oceans are connected'], [['elke oseaan is heeltemal afgesper', 'each ocean is completely sealed off'], ['die Atlantiese Oseaan is die grootste', 'the Atlantic Ocean is the biggest'], ['oseane het varswater', 'oceans have fresh water']], ['Oseaanwater kan van een oseaan na \'n ander vloei. Dit is een groot wêreldsee.', 'Ocean water can flow from one ocean to another. It is one big world sea.']),
    k(3, ['Suid-Afrika lê suid van die Ewenaar. In watter halfrond is dit?', 'South Africa lies south of the Equator. In which hemisphere is it?'], ['die Suidelike Halfrond', 'the Southern Hemisphere'], [['die Noordelike Halfrond', 'the Northern Hemisphere'], ['die Arktiese Halfrond', 'the Arctic Hemisphere'], ['op die Ewenaar self', 'on the Equator itself']], ['Suid van die Ewenaar is die Suidelike Halfrond.', 'South of the Equator is the Southern Hemisphere.']),
    k(3, ['Watter vasteland is die kleinste?', 'Which continent is the smallest?'], ['Australië', 'Australia'], [['Europa', 'Europe'], ['Antarktika', 'Antarctica'], ['Suid-Amerika', 'South America']], ['Australië is die kleinste van die sewe.', 'Australia is the smallest of the seven.']),
    k(3, ["'n Skip vaar van Kaapstad weswaarts oor die see na Brasilië. Oor watter oseaan vaar dit?", 'A ship sails from Cape Town westwards across the sea to Brazil. Which ocean does it cross?'], ['die Atlantiese Oseaan, tussen Afrika en Suid-Amerika', 'the Atlantic Ocean, between Africa and South America'], [['die Stille Oseaan, tussen Asië en Noord-Amerika se kus', "the Pacific Ocean, between Asia and North America's coast"], ['die Indiese Oseaan, tussen Afrika en Australië se kus', "the Indian Ocean, between Africa and Australia's coast"], ['die Arktiese Oseaan, rondom die Noordpool en sy ys', 'the Arctic Ocean, around the North Pole and its ice']], ['Tussen Afrika en Suid-Amerika lê die Atlantiese Oseaan.', 'The Atlantic Ocean lies between Africa and South America.'], 'ship'),
    k(4, ["Waarom is 'n plat wêreldkaart nie 'n volmaakte beeld van die ronde Aarde nie?", 'Why is a flat world map not a perfect picture of the round Earth?'], ["jy kan nie 'n bol plat maak sonder om iets uit te rek of te skeur nie", 'you cannot flatten a ball without stretching or tearing something'], [["omdat die Aarde op sommige plekke werklik plat is soos 'n bord", 'because the Earth is really flat in some places like a plate'], ['omdat kaarte te klein is om die hele Aarde in een prent te wys', 'because maps are too small to show the whole Earth in one picture'], ['omdat die oseane voortdurend beweeg en die kaart dus nie stil bly nie', 'because the oceans keep moving and so the map does not stay still']], ["Net soos 'n lemoenskil wat jy plat druk: vorms en groottes verander op 'n plat kaart.", 'Just like an orange peel pressed flat: shapes and sizes change on a flat map.']),
    k(4, ['\'n Skip vaar van Durban na Perth in Australië. Oor watter oseaan vaar dit?', 'A ship sails from Durban to Perth in Australia. Which ocean does it cross?'], ['die Indiese Oseaan', 'the Indian Ocean'], [['die Atlantiese Oseaan', 'the Atlantic Ocean'], ['die Stille Oseaan', 'the Pacific Ocean'], ['die Arktiese Oseaan', 'the Arctic Ocean']], ['Tussen Afrika se ooskus en Australië se wes lê die Indiese Oseaan.', 'Between Africa\'s east coast and Australia\'s west lies the Indian Ocean.']),
    k(4, ['Watter volgorde van groot na klein is reg vir Afrika, Asië en Australië?', 'Which order from large to small is right for Africa, Asia and Australia?'], ['Asië, Afrika, Australië', 'Asia, Africa, Australia'], [['Afrika, Asië, Australië', 'Africa, Asia, Australia'], ['Australië, Afrika, Asië', 'Australia, Africa, Asia'], ['Asië, Australië, Afrika', 'Asia, Australia, Africa']], ['Asië is die grootste, Afrika die tweede en Australië die kleinste.', 'Asia is the largest, Africa second and Australia the smallest.']),
    k(4, ['Watter twee vastelande word grotendeels deur die Atlantiese Oseaan geskei?', 'Which two continents are largely separated by the Atlantic Ocean?'], ['Afrika en Suid-Amerika', 'Africa and South America'], [['Europa en Asië', 'Europe and Asia'], ['Noord-Amerika en Suid-Amerika', 'North America and South America'], ['Antarktika en Australië', 'Antarctica and Australia']], ['Europa en Asië is een groot landmassa en Noord- en Suid-Amerika is verbind. Afrika en Suid-Amerika het die Atlantiese Oseaan tussen hulle.', 'Europe and Asia form one big landmass and North and South America are joined. Africa and South America have the Atlantic Ocean between them.']),
    k(4, ["Watter een is NIE 'n vasteland nie?", 'Which one is NOT a continent?'], ['die Arktiese Oseaan, wat water is', 'the Arctic Ocean, which is water'], [["Antarktika, 'n kontinent van ys en rots", 'Antarctica, a continent of ice and rock'], ["Asië, 'n kontinent met baie mense", 'Asia, a continent with very many people'], ["Afrika, 'n kontinent met baie lande", 'Africa, a continent with very many countries']], ["Die Arktiese is 'n oseaan. Antarktika is die vasteland by die Suidpool.", 'The Arctic is an ocean. Antarctica is the continent at the South Pole.']),
    k(5, ['Wat is waar oor die Stille Oseaan?', 'What is true about the Pacific Ocean?'], ['dit is groter as al die land op Aarde saam', 'it is bigger than all the land on Earth together'], [['dit is kleiner as Afrika, die tweede grootste kontinent', 'it is smaller than Africa, the second biggest continent'], ['dit is net so groot as Asië, die grootste kontinent van almal', 'it is exactly as big as Asia, the biggest continent of all'], ['dit is kleiner as die Atlantiese Oseaan, die tweede oseaan', 'it is smaller than the Atlantic Ocean, the second ocean']], ["Die Stille Oseaan bedek ongeveer 'n derde van die Aarde, meer as al die vasteland saam.", 'The Pacific covers about a third of the Earth, more than all the land together.']),
    k(5, ['Jy staan presies op die Suidpool. In watter rigting loop jy as jy in enige rigting loop?', 'You stand exactly on the South Pole. In which direction do you walk if you walk in any direction?'], ['noord, in elke rigting', 'north, in every direction'], [['suid, want sy is by die Suidpool', 'south, because she is at the South Pole'], ['oos, want die son kom daar op', 'east, because the Sun rises there'], ['wes, want die son gaan daar onder', 'west, because the Sun sets there']], ['Die Suidpool is die mees suidelike punt. Elke pad daarvandaan lei noordwaarts.', 'The South Pole is the most southern point. Every way from it leads northwards.']),
    k(5, ['Egipte lê in die noorde van Afrika en Suid-Afrika in die suide. Watter stelling is reg?', 'Egypt lies in the north of Africa and South Africa in the south. Which statement is correct?'], ['Egipte is in die Noordelike Halfrond en Suid-Afrika in die Suidelike', 'Egypt is in the Northern Hemisphere and South Africa in the Southern'], [['albei is in die Suidelike Halfrond, onder die Ewenaar', 'both are in the Southern Hemisphere, below the Equator'], ['albei is in die Noordelike Halfrond, bo die Ewenaar', 'both are in the Northern Hemisphere, above the Equator'], ['Egipte is in die Suidelike Halfrond en Suid-Afrika in die Noordelike', 'Egypt is in the Southern Hemisphere and South Africa in the Northern']], ['Die Ewenaar loop deur die middel van Afrika. Egipte is noord daarvan en Suid-Afrika suid.', 'The Equator runs through the middle of Africa. Egypt is north of it and South Africa south.']),
  ],
};

// ---------- unit 7 ----------
const farmMapSvg = `<rect width="400" height="300" fill="#d6ecf8"/>
<polygon points="41,159 53,186 70,215 78,243 72,257 80,278 104,289 125,285 156,272 198,274 234,266 261,259 293,238 324,211 349,186 374,157 385,123 368,121 364,102 351,98 353,62 356,45 324,26 303,24 282,33 261,54 230,89 209,100 177,89 131,83 114,79 114,157 93,157 76,163 62,159" fill="#f6e7c1" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="301,171 276,159 261,171 274,194 299,190 309,178" fill="#fff" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<polygon points="341,121 351,102 366,115 356,125" fill="#fff" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<circle cx="261" cy="142" r="9" fill="#fdd835" stroke="#333" stroke-width="2"/>
<polygon points="127,262 137,272 127,282 117,272" fill="#d7b46a" stroke="#333" stroke-width="2"/>
<rect x="340" y="164" width="10" height="20" rx="3" fill="#2e7d32" stroke="#333" stroke-width="2"/>
<circle cx="324" cy="58" r="9" fill="#fb8c00" stroke="#333" stroke-width="2"/>
<g fill="#8e24aa" stroke="#333" stroke-width="2"><circle cx="85" cy="263" r="6"/><circle cx="97" cy="263" r="6"/><circle cx="91" cy="273" r="6"/></g>
<circle cx="167" cy="209" r="10" fill="#fafafa" stroke="#333" stroke-width="2"/>
<circle cx="163" cy="206" r="2" fill="#333"/><circle cx="171" cy="206" r="2" fill="#333"/>`;

const farmUnit: Unit = {
  id: 'geo-kos-boerdery',
  title: B('Kos en boerdery', 'Food and farming'),
  blurb: B('Waar kom jou ontbyt vandaan? Van die plaas!', 'Where does your breakfast come from? From the farm!'),
  pic: 'tractor',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Social Sciences', topic: 'Geography: Food and farming in South Africa' }],
  pages: [
    pg(
      ['Waar kos vandaan kom', 'Where food comes from'],
      [
        "Al ons kos kom van plante of diere: mielies, groente, vrugte, vleis, melk en eiers. Mense kry kos op verskillende maniere: hulle koop dit, kweek dit, versamel wilde vrugte en plante, visvang of jag. In die dorp en stad koop die meeste mense hul kos. Baie gesinne kweek ook 'n voedseltuin by die huis of skool.",
        'All our food comes from plants or animals: maize, vegetables, fruit, meat, milk and eggs. People get food in different ways: they buy it, grow it, gather wild fruit and plants, fish or hunt. In towns and cities most people buy their food. Many families also grow a food garden at home or at school.',
      ],
      'seedling',
      [
        'Mielies is die belangrikste graan in Suid-Afrika. Mieliepap is vir miljoene mense stapelkos.',
        'Maize is the most important grain in South Africa. Maize porridge (pap) is a staple food for millions of people.',
      ],
    ),
    pg(
      ['Gewasse en vee', 'Crops and livestock'],
      [
        "Boere kweek gewasse (crops), soos mielies, koring en vrugte. Of hulle hou vee (livestock) aan. Grootvee is koeie. Kleinvee is skape en bokke. Pluimvee is hoenders. Op 'n plaas wat vir die gesin se eie kos boer, praat ons van bestaansboerdery (subsistence farming). 'n Kommersiële plaas verkoop sy oes of diere aan winkels en fabrieke.",
        'Farmers grow crops, such as maize, wheat and fruit. Or they keep livestock. Large stock are cattle. Small stock are sheep and goats. Poultry are chickens. On a farm that farms for the family’s own food we speak of subsistence farming. A commercial farm sells its harvest or animals to shops and factories.',
      ],
      'cow',
    ),
    pg(
      ['Boerdery in Suid-Afrika', 'Farming in South Africa'],
      [
        "Suid-Afrika het baie soorte boerdery. Kyk na die kaart: mielies groei in die binneland, suikerriet aan die warm, nat ooskus van KwaZulu-Natal, sitrus in Limpopo, koring en druiwe in die Wes-Kaap, en skape in die droë Karoo. Boere kies wat om te kweek volgens die klimaat en die grond.",
        'South Africa has many kinds of farming. Look at the map: maize grows in the interior, sugar cane on the warm, wet east coast of KwaZulu-Natal, citrus in Limpopo, wheat and grapes in the Western Cape, and sheep in the dry Karoo. Farmers choose what to farm according to the climate and the soil.',
      ],
      undefined,
      undefined,
      dg(farmMapSvg, [
        ['maize', 261, 142, ['Mielies', 'Maize'], ['Mielies groei in die binneland (Vrystaat, Noordwes, Mpumalanga), waar dit in die somer reën.', 'Maize grows in the interior (Free State, North West, Mpumalanga), where it rains in summer.']],
        ['wheat', 127, 272, ['Koring', 'Wheat'], ['Koring groei in die Wes-Kaap, waar dit in die winter reën.', 'Wheat grows in the Western Cape, where it rains in winter.']],
        ['cane', 345, 174, ['Suikerriet', 'Sugar cane'], ['Suikerriet hou van die warm, nat kus van KwaZulu-Natal.', 'Sugar cane likes the warm, wet coast of KwaZulu-Natal.']],
        ['citrus', 324, 58, ['Sitrus', 'Citrus'], ['Lemoene en nartjies groei in warm gebiede soos Limpopo.', 'Oranges and naartjies grow in warm areas such as Limpopo.']],
        ['grapes', 91, 268, ['Druiwe', 'Grapes'], ['Wyn- en tafeldruiwe groei in die Wes-Kaap.', 'Wine and table grapes grow in the Western Cape.']],
        ['sheep', 167, 209, ['Skape', 'Sheep'], ['In die droë Karoo is daar min gras, dus is skaapboerdery gewild.', 'In the dry Karoo there is little grass, so sheep farming is popular.']],
      ]),
    ),
    pg(
      ['Waarom boer verskillende plekke anders?', 'Why do different places farm differently?'],
      [
        "Plante het die regte reën en temperatuur nodig. Mielies het somerreën nodig. Koring groei in die Wes-Kaap, waar dit in die winter reën. Suikerriet het baie warmte en reën nodig. In die droë Karoo groei min gewasse, maar skape kan die min plante in die veld vreet, want hulle het minder water nodig as gewasse. Die droër die plek, hoe meer grond het elke skaap nodig.",
        'Plants need the right rain and temperature. Maize needs summer rain. Wheat grows in the Western Cape, where it rains in winter. Sugar cane needs a lot of warmth and rain. In the dry Karoo few crops grow, but sheep can eat the sparse plants of the veld, because they need less water than crops. The drier the place, the more land each sheep needs.',
      ],
      'sun',
    ),
    pg(
      ['Sorg vir grond en diere', 'Caring for land and animals'],
      [
        "Plaasdiere het skoon water, genoeg kos, skuiling en 'n veearts nodig as hulle siek is. Boere moet ook die grond versorg, sodat dit jaar ná jaar kos kan gee. 'n Voedseltuin by die huis of skool help mense om vars groente goedkoop te kry. Selfs in die stad kan jy tamaties en spinasie kweek.",
        'Farm animals need clean water, enough food, shelter and a vet when they are sick. Farmers must also care for the soil, so that it can give food year after year. A food garden at home or school helps people to get fresh vegetables cheaply. Even in the city you can grow tomatoes and spinach.',
      ],
      'tomato',
    ),
  ],
  asks: [
    k(1, ['Waarvandaan kom al ons kos?', 'Where does all our food come from?'], ['van plante en diere, op plase en in die see', 'from plants and animals, on farms and in the sea'], [['net van supermarkte, want daar word dit gemaak', 'only from supermarkets, because that is where it is made'], ['net van fabrieke, wat alles self uit niks maak', 'only from factories, which make everything out of nothing'], ['van rotse en sand, wat ons kan eet of maal', 'from rocks and sand, which we can eat or grind up']], ['Supermarkte en fabrieke verkoop en maak kos, maar dit kom oorspronklik van plante en diere.', 'Supermarkets and factories sell and make food, but it comes originally from plants and animals.']),
    k(1, ['Watter een is \'n gewas?', 'Which one is a crop?'], ['mielies', 'maize'], [['\'n koei', 'a cow'], ['\'n skaap', 'a sheep'], ['\'n hoender', 'a chicken']], ['Mielies is plante wat gekweek word. Koeie, skape en hoenders is diere.', 'Maize is a plant that is grown. Cows, sheep and chickens are animals.'], 'ear-of-corn'),
    k(1, ['Koeie word gerangskik as …', 'Cattle are classed as …'], ["grootvee, soos beeste en perde op 'n plaas", 'large stock such as cattle and horses on farms'], [["kleinvee, soos skape en bokke op 'n plaas", 'small stock, such as sheep and goats on a farm'], ["pluimvee, soos hoenders en eende in 'n hok", 'poultry, such as chickens and ducks in a coop'], ["gewasse, soos mielies en koring in 'n land", 'crops, such as maize and wheat in a field']], ['Grootvee is koeie. Kleinvee is skape en bokke.', 'Large stock are cattle. Small stock are sheep and goats.'], 'cow'),
    k(1, ["'n Boer kweek kos hoofsaaklik vir sy eie gesin. Watter soort boerdery is dit?", 'A farmer grows food mainly for his own family. What kind of farming is this?'], ['bestaansboerdery, vir die eie gesin', "subsistence farming, for the farmer's own family"], [['kommersiële boerdery, om aan groot winkels te verkoop', 'commercial farming, to sell to big shops in town'], ['fabrieksboerdery, met groot masjiene en skure', 'factory farming, with big machines and barns'], ['stedelike boerdery, in tuine in die middestad', 'urban farming, in gardens in the city centre']], ['Bestaansboerdery gee kos vir die boer se eie gesin.', "Subsistence farming gives food for the farmer's own family."]),
    k(2, ['Watter dier is pluimvee?', 'Which animal is poultry?'], ["'n hoender, wat eiers lê", 'a chicken, which lays eggs for food'], [["'n skaap, wat wol en vleis gee", 'a sheep, which gives wool and meat'], ["'n bok, wat melk en vleis gee", 'a goat, which gives milk and meat'], ["'n koei, wat melk en leer gee", 'a cow, which gives milk and leather']], ['Pluimvee is voëls wat vir kos aangehou word, soos hoenders.', 'Poultry are birds kept for food, such as chickens.'], 'chicken'),
    k(2, ['Hoekom kweek kommersiële boere kos?', 'Why do commercial farmers grow food?'], ['om dit aan winkels en fabrieke te verkoop', 'to sell it to shops and factories'], [['net om self te eet, en niks te verkoop nie', 'only to eat it themselves, and sell none of it'], ['net om hul eie diere mee te voer, nooit mense nie', 'only to feed their own animals with, never people'], ['om dit weg te gooi sodat die land leeg bly', 'to throw it away so that the land stays empty']], ["Kommersiële boere boer om te verkoop en 'n inkomste te maak.", 'Commercial farmers farm to sell and earn an income.']),
    k(2, ['Watter twee diere is albei kleinvee?', 'Which two animals are both small stock?'], ['skape en bokke', 'sheep and goats'], [['koeie en skape', 'cattle and sheep'], ['hoenders en bokke', 'chickens and goats'], ['koeie en hoenders', 'cattle and chickens']], ['Kleinvee is skape en bokke.', 'Small stock are sheep and goats.']),
    k(2, ['Watter gewas hou van die warm, nat kus van KwaZulu-Natal?', 'Which crop likes the warm, wet coast of KwaZulu-Natal?'], ['suikerriet, wat warm, nat weer hou van', 'sugar cane, which likes warm, wet weather'], [['koring, wat in die winterreën-gebied groei', 'wheat, which grows in the winter-rainfall area'], ["appels, wat 'n koue winter nodig het", 'apples, which need a cold winter to grow'], ["druiwe, wat 'n warm, droë somer verkies", 'grapes, which prefer a warm, dry summer']], ['Suikerriet het baie warmte en reën nodig.', 'Sugar cane needs a lot of warmth and rain.']),
    k(2, ['Hoe heet dit as mense wilde vrugte en plante in die veld pluk?', 'What is it called when people pick wild fruit and plants in the veld?'], ['versamel', 'gathering'], [['boer', 'farming'], ['verwerk', 'processing'], ['handel dryf', 'trading']], ['Versamel beteken om kos in die natuur te soek en te pluk.', 'Gathering means looking for food in nature and picking it.']),
    k(2, ["Waar kan mense in 'n dorp 'n deel van hul eie kos kweek?", 'Where can people in a town grow some of their own food?'], ["in 'n voedseltuin by die huis of skool", 'in a food garden at home or at school'], [["op 'n geteerde pad waar die voertuie ry", 'on a tarred road where the vehicles drive'], ["in 'n winkelvenster langs die besige straat", 'in a shop window along the busy street'], ['in die yskas tussen die melk en die eiers', 'inside the fridge between the milk and the eggs']], ['Selfs klein tuine gee tamaties, spinasie of uie.', 'Even small gardens give tomatoes, spinach or onions.'], 'seedling'),
    k(3, ['Hoekom is skaapboerdery gewild in die droë Karoo?', 'Why is sheep farming popular in the dry Karoo?'], ['skape leef van min plante en het minder water as gewasse nodig', 'sheep live on sparse plants and need less water than crops'], [['omdat die Karoo gewoonlik baie reën kry en dus groen is', 'because the Karoo usually gets a lot of rain and so is green'], ['omdat daar baie groot riviere is wat al die lande goed natmaak', 'because there are many big rivers that water all the fields'], ['omdat skape glad nie water nodig het nie en dus oral kan bly en leef', 'because sheep need no water at all and so can live anywhere']], ['Gewasse het meer water nodig as wat die Karoo bied. Skape vreet die veld.', 'Crops need more water than the Karoo offers. Sheep eat the veld.']),
    k(3, ['Watter twee gewasse word hoofsaaklik in die Wes-Kaap gekweek?', 'Which two crops are grown mainly in the Western Cape?'], ['koring en druiwe', 'wheat and grapes'], [['suikerriet en mielies', 'sugar cane and maize'], ['suikerriet en sitrus', 'sugar cane and citrus'], ['skape en suikerriet', 'sheep and sugar cane']], ['Die Wes-Kaap het winterreën en pas by koring en druiwe.', 'The Western Cape has winter rain and suits wheat and grapes.']),
    k(3, ['Waar word die meeste mielies gekweek?', 'Where is most maize grown?'], ['in die binneland, soos die Vrystaat en Mpumalanga', 'in the interior, such as the Free State and Mpumalanga'], [['in die baie droë Karoo, tussen al die skaapplase daar', 'in the very dry Karoo, among the sheep farms'], ['op die Wes-Kaapse wynlande, tussen al die druiwe daar', 'in the Western Cape winelands, among the grapes'], ['aan die Weskus se see, waar al die vissers werk', 'by the sea on the West Coast, where the fishermen work']], ['Mielies het somerreën nodig en groei in die binneland.', 'Maize needs summer rain and grows in the interior.']),
    k(3, ["'n Boer hou koeie en skape aan. Watter soort boerdery is dit?", 'A farmer keeps cattle and sheep. What kind of farming is this?'], ['veeboerdery, met beeste en skape', 'livestock farming, with cattle and sheep'], [['gewasboerdery, met lande vol mielies of koring', 'crop farming, with fields full of maize or wheat'], ['vrugteboerdery, met boorde vol appels of lemoene', 'fruit farming, with orchards full of apples or oranges'], ['visvang, met bote en netwerke in die see', 'fishing, with boats and nets out at sea']], ['Koeie en skape is vee.', 'Cattle and sheep are livestock.']),
    k(3, ["'n Plaas verkoop lemoene aan winkels en aan 'n sapfabriek. Watter soort boerdery is dit?", 'A farm sells oranges to shops and to a juice factory. What kind of farming is this?'], ['kommersiële boerdery, om te verkoop', 'commercial farming, to sell'], [['bestaansboerdery, net vir die eie gesin se kos', "subsistence farming, only for the family's own food"], ["'n voedseltuin, klein en by 'n huis of skool", 'a food garden, small and at a home or school'], ['jag, om wilde diere op te spoor en te skiet', 'hunting, to track down and shoot wild animals']], ['Die plaas verkoop sy oes, dus is dit kommersieel.', 'The farm sells its harvest, so it is commercial.']),
    k(3, ['Wat het plaasdiere nodig om gesond te bly?', 'What do farm animals need to stay healthy?'], ["skoon water, kos, skuiling en 'n veearts as hulle siek is", 'clean water, food, shelter and a vet if they are sick'], [['net kos, maar geen water nie, want hulle drink nooit daarvan nie', 'food only, but no water, because they never drink any of it'], ["net skuiling, soos 'n skuur, sonder kos of water nie, nie eers 'n bietjie", 'shelter only, such as a barn, with no food or water, not even a little'], ["net 'n sterk heining om hulle van wegloop en verdwaal te keer", 'only a strong fence to stop them from running away and getting lost']], ['Diere het soos mense behoeftes: water, kos, skuiling en sorg.', 'Animals, like people, have needs: water, food, shelter and care.']),
    k(4, ["'n Boer wil suikerriet kweek. Watter gebied is die beste?", 'A farmer wants to grow sugar cane. Which area is best?'], ["'n warm kus met baie somerreën en son", 'a warm coast with plenty of summer rain and sun'], [['die baie droë Karoo, met min reën en baie son', 'the very dry Karoo, with little rain and a lot of sun'], ["'n koue, droë berg, met vorsnagte en sneeu", 'a cold, dry mountain, with frosty nights and snow'], ["'n warm woestyn, met sand en amper geen water", 'a hot desert, with sand and almost no water']], ['Suikerriet het warmte en baie reën nodig.', 'Sugar cane needs warmth and plenty of rain.']),
    k(4, ['Plaas P: 400 skape, geen gewasse. Plaas Q: 50 ha mielies en 20 koeie. Plaas R: 30 ha wingerd. Watter plaas het albei gewasse en vee?', 'Farm P: 400 sheep, no crops. Farm Q: 50 ha maize and 20 cattle. Farm R: 30 ha vineyard. Which farm has both crops and livestock?'], ['plaas Q', 'farm Q'], [['plaas P', 'farm P'], ['plaas R', 'farm R'], ['almal', 'all of them']], ['Plaas Q het mielies (gewas) en koeie (vee).', 'Farm Q has maize (a crop) and cattle (livestock).']),
    k(4, ["'n Droogte tref die Karoo en die gras verdroog. Wie sal eerste bekommerd wees?", 'A drought hits the Karoo and the grass dries up. Who will worry first?'], ['skaapboere, want hul skape het nie kos nie', 'sheep farmers, because their sheep have no food'], [['visvangers by die see, wat in water werk', 'fishermen at the sea, who work in the water'], ['suikerrietboere in KwaZulu-Natal, aan die warm kus', 'sugar-cane farmers in KwaZulu-Natal, on the warm coast'], ["niemand nie, want droogte is nie 'n probleem nie", 'nobody, because drought is not a problem']], ['Skape vreet die veld. As die gras verdroog, het hulle te min kos.', 'Sheep eat the veld. If the grass dries up, they have too little food.']),
    k(4, ['Koring in die Wes-Kaap word in die herfs gesaai en groei deur die winter. Hoekom pas dit by die streek?', 'Wheat in the Western Cape is sown in autumn and grows through the winter. Why does this suit the region?'], ['omdat die Wes-Kaap in die winter reën kry', 'because the Western Cape gets rain in winter'], [['omdat dit daar nooit reën nie, selfs nie in die winter nie', 'because it never rains there, not even in winter'], ['omdat koring net in die donker groei en winters donker is', 'because wheat only grows in the dark and winters are dark'], ['omdat suikerriet in die winter daar groei en plek nodig het', 'because sugar cane grows there in winter and needs space']], ["Die Wes-Kaap is 'n winterreënstreek, so die koring kry water wanneer dit groei.", 'The Western Cape is a winter-rainfall region, so the wheat gets water while it grows.']),
    k(4, ['\'n Kommersiële mielieplaas is 800 ha en \'n gesin se bestaansland is 1 ha. Hoeveel keer groter is die plaas?', 'A commercial maize farm is 800 ha and a family\'s subsistence field is 1 ha. How many times bigger is the farm?'], ['800 keer', '800 times'], [['80 keer', '80 times'], ['8 keer', '8 times'], ['8 000 keer', '8 000 times']], ['800 ÷ 1 = 800.', '800 ÷ 1 = 800.']),
    k(5, ["Hoekom het 'n skaap in die Karoo meer grond nodig as in 'n nat gebied?", 'Why does a sheep in the Karoo need more land than in a wet area?'], ['die veld groei dun in die droë Karoo; minder kos per hektaar', 'the veld grows thinly in the dry Karoo; there is less food per hectare'], [['omdat Karoo-skape groter as ander skape is en dus meer kos eet', 'because Karoo sheep are bigger than other sheep and so eat more food than they'], ['omdat skape in die Karoo nie water drink nie en dus ver rondtrek', 'because sheep in the Karoo do not drink water and so roam very far around'], ['omdat die grond in die Karoo goedkoper is as al die water daar', 'because land in the Karoo is cheaper than all of the water that is there']], ["Minder reën beteken minder gras. Elke skaap het dus oor 'n groter stuk grond te wei.", 'Less rain means less grass. Each sheep must therefore graze over a bigger piece of land.']),
    k(5, ["Wat kan verkeerd gaan as almal in 'n land net mielies kweek?", 'What could go wrong if everyone in a country grows only maize?'], ['as droogte of siekte die mielies tref, sal daar min of geen kos wees', 'if drought or disease hits the maize, there would be little or no food'], [['mielies sal te goedkoop word om te verkoop, want daar sal te veel wees', 'maize would become too cheap to sell, because there would be far too much'], ['mense sal nie meer van mielies hou nie, omdat almal dit elke dag eet', 'people would stop liking maize, because everyone eats it every day'], ['niks kan verkeerd gaan nie, want mielies groei in elke streek en seisoen', 'nothing can go wrong, because maize grows in every region and season']], ['Verskillende gewasse en diere maak die kos veiliger as een gewas misluk.', 'Different crops and animals make food safer if one crop fails.']),
    k(5, ['Waarom hang mense in die stad af van kommersiële boere?', 'Why do city people depend on commercial farmers?'], ['hulle koop kos by winkels wat dit van plase kry', 'they buy food at shops that get it from farms'], [['omdat stadsmense nie kos nodig het nie en net water drink', 'because city people do not need food and only drink water'], ['omdat boere self in die stad bly en kos aan hul bure gee', 'because the farmers themselves live in the city and give food to neighbours'], ['omdat winkels kos self maak uit niks, sonder enige plase', 'because shops make food out of nothing, without any farms at all']], ['Die meeste stadsmense kweek nie hul eie kos nie, so hulle het boere nodig.', 'Most city people do not grow their own food, so they need farmers.']),
  ],
};

// ---------- unit 8 ----------
const chainSvg = `<rect width="400" height="300" fill="#fffde7"/>
<g stroke="#333" stroke-width="2"><rect x="12" y="90" width="56" height="120" rx="10" fill="#f0f4c3"/><rect x="92" y="90" width="56" height="120" rx="10" fill="#ffe0b2"/><rect x="172" y="90" width="56" height="120" rx="10" fill="#ffe082"/><rect x="252" y="90" width="56" height="120" rx="10" fill="#ffccbc"/><rect x="332" y="90" width="56" height="120" rx="10" fill="#c5cae9"/></g>
<g stroke="#333" stroke-width="2" fill="none"><line x1="28" y1="190" x2="28" y2="140"/><line x1="40" y1="190" x2="40" y2="128"/><line x1="52" y1="190" x2="52" y2="140"/></g>
<g fill="#e6b422" stroke="#333" stroke-width="2"><ellipse cx="28" cy="134" rx="5" ry="9"/><ellipse cx="40" cy="122" rx="5" ry="9"/><ellipse cx="52" cy="134" rx="5" ry="9"/></g>
<rect x="104" y="148" width="32" height="42" fill="#bcaaa4" stroke="#333" stroke-width="2"/>
<polygon points="100,148 120,128 140,148" fill="#8d6e63" stroke="#333" stroke-width="2"/>
<line x1="106" y1="112" x2="134" y2="142" stroke="#333" stroke-width="4"/><line x1="134" y1="112" x2="106" y2="142" stroke="#333" stroke-width="4"/>
<rect x="114" y="166" width="12" height="24" fill="#fff3e0" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="155" rx="22" ry="15" fill="#e0a458" stroke="#333" stroke-width="2"/>
<path d="M188 148 L194 160 M200 146 L206 158 M212 148 L216 160" fill="none" stroke="#a1662f" stroke-width="3"/>
<rect x="262" y="140" width="36" height="46" fill="#fff3e0" stroke="#333" stroke-width="2"/>
<rect x="260" y="140" width="40" height="12" fill="#ef5350" stroke="#333" stroke-width="2"/>
<rect x="274" y="160" width="12" height="26" fill="#bbdefb" stroke="#333" stroke-width="2"/>
<rect x="345" y="152" width="30" height="34" fill="#ffe0b2" stroke="#333" stroke-width="2"/>
<polygon points="340,152 360,130 380,152" fill="#ef9a9a" stroke="#333" stroke-width="2"/>
<rect x="354" y="166" width="12" height="20" fill="#8d6e63" stroke="#333" stroke-width="2"/>
<g fill="#333" stroke="#333" stroke-width="2"><line x1="70" y1="150" x2="84" y2="150"/><polygon points="90,150 82,144 82,156"/><line x1="150" y1="150" x2="164" y2="150"/><polygon points="170,150 162,144 162,156"/><line x1="230" y1="150" x2="244" y2="150"/><polygon points="250,150 242,144 242,156"/><line x1="310" y1="150" x2="324" y2="150"/><polygon points="330,150 322,144 322,156"/></g>`;

const processedUnit: Unit = {
  id: 'geo-verwerkte-kos',
  title: B('Van plaas tot tafel: verwerkte kos', 'From farm to table: processed food'),
  blurb: B('Hoe word koringkorrels \'n toebroodjie?', 'How do grains of wheat become a sandwich?'),
  pic: 'bread',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: 'Social Sciences', topic: 'Geography: Food and farming in South Africa (unprocessed and processed food)' }],
  pages: [
    pg(
      ['Vars en verwerk', 'Fresh and processed'],
      [
        "Sommige kos eet ons soos dit groei: 'n appel, 'n wortel of 'n lemoen. Dit is onverwerkte kos. Ander kos word eers verander voor ons dit eet. Dit is verwerkte kos (processed food), soos brood, kaas, appelkooskonfyt, sap en biltong. Verwerking beteken dat mense of masjiene die kos verander.",
        'Some food we eat as it grows: an apple, a carrot or an orange. This is unprocessed food. Other food is changed before we eat it. This is processed food, such as bread, cheese, apricot jam, juice and biltong. Processing means that people or machines change the food.',
      ],
      'red-apple',
    ),
    pg(
      ['Maniere om kos te verwerk', 'Ways to process food'],
      [
        "Daar is baie maniere. Ons kook, maal graan tot meel, pers sap uit vrugte, droog vleis (biltong) en vrugte (rosyntjies), meng bestanddele vir konfyt en blik of vries kos. Mense verwerk kos sodat dit langer hou, veiliger is, lekkerder smaak en makliker is om te vervoer en te berei.",
        'There are many ways. We cook, grind grain into flour, press juice out of fruit, dry meat (biltong) and fruit (raisins), mix ingredients for jam, and can or freeze food. People process food so that it keeps longer, is safer, tastes better and is easier to transport and prepare.',
      ],
      'canned-food',
      [
        'Mense het al duisende jare kos gedroog. Die son en wind haal die water uit, en sonder water kan kos nie maklik bederf nie.',
        'People have dried food for thousands of years. The sun and wind take out the water, and without water food does not spoil easily.',
      ],
    ),
    pg(
      ['Van koring tot toebroodjie', 'From wheat to sandwich'],
      [
        "Kyk na die ketting: 1) Die boer kweek en oes die koring. 2) By die meule word die graan tot meel gemaal. 3) Die bakkery meng meel, water en gis en bak brood. 4) Die brood word aan 'n winkel gelewer. 5) Die gesin koop dit en maak toebroodjies by die huis. Elke stap verander of vervoer die kos.",
        'Look at the chain: 1) The farmer grows and harvests the wheat. 2) At the mill the grain is ground into flour. 3) The bakery mixes flour, water and yeast and bakes bread. 4) The bread is delivered to a shop. 5) The family buys it and makes sandwiches at home. Each step changes or transports the food.',
      ],
      undefined,
      undefined,
      dg(chainSvg, [
        ['farm', 40, 150, ['Koringland', 'Wheat field'], ['Die boer kweek en oes die koring.', 'The farmer grows and harvests the wheat.']],
        ['mill', 120, 160, ['Meule', 'Mill'], ['Die meule maal die graan tot meel.', 'The mill grinds the grain into flour.']],
        ['bakery', 200, 155, ['Bakkery', 'Bakery'], ['Die bakker meng meel, water en gis en bak brood.', 'The baker mixes flour, water and yeast and bakes bread.']],
        ['shop', 280, 165, ['Winkel', 'Shop'], ['Die brood word gelewer en in die winkel verkoop.', 'The bread is delivered and sold in the shop.']],
        ['home', 360, 168, ['Tuis', 'Home'], ['Die gesin maak toebroodjies en eet.', 'The family makes sandwiches and eats.']],
      ]),
    ),
    pg(
      ['Werk langs die pad', 'Jobs along the way'],
      [
        "Langs die ketting werk baie mense: die boer en die plaaswerkers, die bestuurder van die oesmasjien, die meulenaar, die bakker, die vragmotorbestuurder en die winkelier. So skep een brood werk vir baie mense. Suikerriet word ook so verwerk: dit gaan na 'n suikermeule waar die sap uitgepers en tot suiker gemaak word.",
        'Along the chain many people work: the farmer and farm workers, the combine-harvester driver, the miller, the baker, the truck driver and the shopkeeper. So one loaf of bread creates work for many people. Sugar cane is processed in the same way: it goes to a sugar mill where the juice is pressed out and turned into sugar.',
      ],
      'tractor',
    ),
    pg(
      ['Slim kies', 'Choosing wisely'],
      [
        "Verwerkte kos is nie almal sleg nie. Mieliemeel, brood en melk is verwerk en gee ons energie. Maar party verwerkte kos, soos koeldrank en pakkies skyfies, het baie suiker, sout en vet. Eet dit net so nou en dan en lees die etiket op die verpakking.",
        'Not all processed food is bad. Maize meal, bread and milk are processed and give us energy. But some processed foods, such as fizzy drinks and packets of chips, contain a lot of sugar, salt and fat. Eat these only now and then and read the label on the packaging.',
      ],
      'shopping-cart',
    ),
  ],
  asks: [
    k(1, ['Watter een is onverwerkte kos?', 'Which one is unprocessed food?'], ["'n vars appel reguit van die boom af", 'a fresh apple, straight off the tree'], [["brood, wat uit meel gebak is, in 'n bakkery", 'bread, which is baked from flour, in a bakery'], ["kaas, wat uit melk gemaak is, in 'n fabriek", 'cheese, which is made from milk, in a factory'], ["ingemaakte perskes in 'n blik, uit 'n fabriek", 'tinned peaches in a tin, from a factory']], ["'n Appel kan jy eet soos dit groei.", 'You can eat an apple as it grows.'], 'red-apple'),
    k(1, ['Watter een is verwerkte kos?', 'Which one is processed food?'], ['brood', 'bread'], [['\'n vars lemoen', 'a fresh orange'], ['\'n rou wortel', 'a raw carrot'], ['\'n mielie aan die plant', 'a maize cob on the plant']], ['Brood is gebak uit meel, dus is dit verwerk.', 'Bread is baked from flour, so it is processed.'], 'bread'),
    k(1, ['Koring word gemaal tot …', 'Wheat is ground into …'], ['meel', 'flour'], [['suiker', 'sugar'], ['olie', 'oil'], ['rys', 'rice']], ['Die meule maal die graan tot meel.', 'The mill grinds the grain into flour.']),
    k(1, ['Waar word brood gebak?', 'Where is bread baked?'], ["in 'n bakkery, in 'n warm oond", 'in a bakery, in a hot oven'], [['op die plaas, tussen die koringlande', 'on the farm, among the wheat fields'], ['by die meule, waar graan gemaal word', 'at the mill, where grain is ground'], ['by die hawe, waar die skepe aankom', 'at the harbour, where the ships arrive']], ["Die bakker bak brood in 'n bakkery.", 'The baker bakes bread in a bakery.']),
    k(2, ['Hoe word biltong gemaak?', 'How is biltong made?'], ['deur vleis te droog', 'by drying meat'], [['deur vleis te vries', 'by freezing meat'], ['deur vleis uit te pers', 'by squeezing meat'], ['deur vleis te maal tot meel', 'by grinding meat into flour']], ['Die water word uit die vleis gehaal, sodat dit langer hou.', 'The water is taken out of the meat so that it keeps longer.']),
    k(2, ['Wat doen ons om vrugtesap te maak?', 'What do we do to make fruit juice?'], ['die vrugte uitpers sodat die sap uitloop', 'press the fruit so that the juice runs out'], [['die vrugte droog sodat dit lank in die son lê', 'dry the fruit so that it lies in the sun for long'], ["die vrugte tot fyn meel maal soos by 'n meule", 'grind the fruit into fine flour as at a mill'], ["die vrugte bak in 'n warm oond tot dit bruin is", 'bake the fruit in a hot oven until it is brown and crisp']], ['Die sap word uit die vrugte gepers.', 'The juice is pressed out of the fruit.']),
    k(2, ['Waarom verwerk mense kos? Een rede is:', 'Why do people process food? One reason is:'], ['sodat dit langer hou en veiliger is', 'so that it keeps longer and is safer'], [['sodat dit weer kan groei en nuwe saad kan gee', 'so that it can grow again and give new seed'], ["sodat dit weer 'n plant word wanneer dit nat word", 'so that it turns back into a plant when it gets wet'], ['sodat dit glad nie meer smaak of ruik soos kos nie', 'so that it no longer tastes or smells like food at all']], ['Verwerking kan kos laat hou, veiliger maak en makliker om te berei.', 'Processing can make food keep, make it safer and easier to prepare.']),
    k(2, ['Wat gebeur voordat brood gebak word?', 'What happens before bread is baked?'], ['die koring word tot meel gemaal', 'the wheat is ground into flour'], [['die brood word in die winkel aan klante verkoop', 'the bread is sold to customers in the shop'], ['die gesin eet toebroodjies by die kombuistafel', 'the family eats sandwiches at the kitchen table'], ["die brood word met 'n vragmotor by die winkel gelewer", 'the bread is delivered to the shop by a truck']], ['Eers is daar meel, dan kan die bakker brood bak.', 'First there is flour, then the baker can bake bread.']),
    k(2, ['Wie werk in \'n bakkery?', 'Who works in a bakery?'], ['\'n bakker', 'a baker'], [['\'n boer', 'a farmer'], ['\'n taxibestuurder', 'a taxi driver'], ['\'n onderwyser', 'a teacher']], ['Die bakker bak brood.', 'The baker bakes bread.']),
    k(2, ['Waarvan word mieliemeel (vir pap) gemaak?', 'What is maize meal (for pap) made from?'], ['gedroogde mielies wat tot poeier gemaal word', 'dried maize that is ground into powder'], [['gebakte aartappels wat tot poeier fyngedruk is', 'baked potatoes that have been mashed into powder'], ['gedroogde vleis wat tot poeier gestamp en gemaal is', 'dried meat that has been pounded and ground into powder'], ['uitgeperste vrugte wat in die son gedroog is', 'pressed fruit that has been dried in the sun']], ['Mielies word gedroog en gemaal tot mieliemeel.', 'Maize is dried and ground into maize meal.'], 'ear-of-corn'),
    k(3, ['Watter volgorde is reg?', 'Which order is right?'], ['koring oes, meel maal, brood bak, brood koop, toebroodjie eet', 'harvest wheat, mill flour, bake bread, buy bread, eat sandwich'], [['meel maal, koring oes, brood bak, brood koop, toebroodjie eet', 'mill flour, harvest wheat, bake bread, buy bread, eat sandwich'], ['brood bak, meel maal, koring oes, toebroodjie eet, brood koop', 'bake bread, mill flour, harvest wheat, eat sandwich, buy bread'], ['toebroodjie eet, brood koop, brood bak, meel maal, koring oes', 'eat sandwich, buy bread, bake bread, mill flour, harvest wheat']], ['Die ketting gaan van die plaas na die meule, bakkery, winkel en huis.', 'The chain goes from the farm to the mill, bakery, shop and home.']),
    k(3, ['Koringgraan, meel en brood: watter een is die meeste verwerk?', 'Wheat grain, flour and bread: which one has been processed the most?'], ['brood', 'bread'], [['koringgraan', 'wheat grain'], ['meel', 'flour'], ['almal ewe veel', 'all equally']], ['Brood is gemaal, gemeng en gebak, dus meer stappe as meel of graan.', 'Bread has been ground, mixed and baked, so more steps than flour or grain.']),
    k(3, ["Waarom hou ingemaakte pilchards (in 'n blik) jare lank?", 'Why do tinned pilchards keep for years?'], ['hulle word verhit en verseël teen kiem en lug', 'they are heated and sealed so that germs and air stay out'], [['omdat die visse in die blik lewend bly en vars bly', 'because the fish stay alive in the tin and so stay fresh'], ['omdat die blik die vis vars laat groei terwyl dit stoor', 'because the tin makes the fish grow fresh while it is stored'], ['omdat blikke altyd baie koud is en kos so laat bevries', 'because tins are always very cold and so freeze the food solid']], ['Hitte maak kiem dood en die verseëlde blik hou nuwe kiem uit.', 'Heat kills germs and the sealed tin keeps new germs out.']),
    k(3, ['Watter een is gedroog?', 'Which one has been dried?'], ['rosyntjies', 'raisins'], [['vars druiwe', 'fresh grapes'], ['druiwesap', 'grape juice'], ['\'n tamatie', 'a tomato']], ['Rosyntjies is druiwe waaruit die water gehaal is.', 'Raisins are grapes from which the water has been taken.'], 'grapes'),
    k(3, ['Waar word suikerrietsap uitgepers en tot suiker gemaak?', 'Where is sugar-cane juice pressed out and turned into sugar?'], ['by \'n suikermeule', 'at a sugar mill'], [['by \'n bakkery', 'at a bakery'], ['by \'n skooltuiswinkel', 'at a school tuck shop'], ['by \'n hawe', 'at a harbour']], ['Die suikermeule pers die sap en maak suiker.', 'The sugar mill presses the juice and makes sugar.']),
    k(3, ['Wat is die meulenaar se werk?', "What is the miller's job?"], ['om graan tot meel te maal by die meule', 'to grind grain into flour at the mill'], [["om brood te bak in 'n bakkery vir die dorp", 'to bake bread in a bakery for the town'], ['om koring in die lande te saai in die lente', 'to sow wheat in the fields in the spring'], ['om brood in die winkel aan die mense te verkoop', 'to sell bread to the people in the shop']], ['Die meulenaar werk by die meule en maak meel.', 'The miller works at the mill and makes flour.']),
    k(4, ['Hoekom kos brood meer as die koring waarvan dit gemaak is?', 'Why does bread cost more than the wheat it was made from?'], ['daar is koste vir malery, bakwerk, vervoer en die winkel', 'there are costs for milling, baking, transport and the shop'], [['omdat koring gratis is en brood gewoonlik net goedkoper moet wees', 'because wheat is free and bread should usually just be cheaper'], ['omdat winkels volgens die wet nooit koring mag verkoop nie', 'because by law shops may never sell wheat to anyone'], ['omdat brood baie swaarder as die koring is waarvan dit gemaak is', 'because bread is much heavier than the wheat it is made from']], ['Elke stap in die ketting vra werk en geld.', 'Each step in the chain takes work and money.']),
    k(4, ['Oorstromings keer die vragmotor van die bakkery om die winkel te bereik. Watter stap in die ketting werk nie?', 'Floods stop the truck from the bakery reaching the shop. Which step in the chain is not working?'], ['die vervoer van die bakkery na die winkel', 'the transport from the bakery to the shop'], [['die koring oes op die plaas, voor dit gemaal word', 'harvesting the wheat on the farm, before it is ground'], ['die meel maal by die meule, voor dit gebak word', 'milling the flour at the mill, before it is baked'], ['die toebroodjie eet by die huis, nadat dit gemaak is', 'eating the sandwich at home, after it has been made']], ['Die brood kan nie by die winkel uitkom nie.', 'The bread cannot get to the shop.']),
    k(4, ['As al die meule ophou werk, wat gebeur met bakkerye?', 'If all the mills stopped working, what would happen to bakeries?'], ['hulle sal nie meel hê om brood te bak nie', 'they would have no flour to bake bread'], [['hulle sal brood uit koringgraan bak sonder enige verandering', 'they would bake bread straight from wheat grain without any change'], ['hulle sal meer brood bak', 'they would bake more bread'], ['niks sal verander nie', 'nothing would change']], ['Bakkerye hang van meel af, en meel kom van die meule.', 'Bakeries depend on flour, and flour comes from the mills.']),
    k(4, ['Vars melk word verhit om kiem dood te maak en dan tot kaas gemaak. Hoeveel keer is dit verwerk?', 'Fresh milk is heated to kill germs and then made into cheese. How many times has it been processed?'], ['meer as een keer', 'more than once'], [['glad nie', 'not at all'], ['net by die huis', 'only at home'], ['dit kan nie verwerk word nie', 'it cannot be processed']], ['Eers verhitting, dan kaasmaak: twee stappe.', 'First heating, then cheese-making: two steps.'], 'cheese-wedge'),
    k(4, ['Sipho sê: “Alle verwerkte kos is sleg.” Wat is die beste antwoord?', 'Sipho says: “All processed food is bad.” What is the best reply?'], ['Baie verwerkte kos is nuttig, maar party het baie suiker en sout; lees die etiket.', 'Much processed food is useful, but some has lots of sugar and salt; read the label.'], [['Jy is reg, jy moet nooit enige verwerkte kos eet nie, onder geen omstandighede nie.', 'You are right, you should never eat any processed food, under any circumstances at all, ever.'], ['Geen kos word ooit verwerk nie, want alles kom reguit van die plaas af.', 'No food is ever processed, because everything comes straight from the farm to the table.'], ["Net vars kos is regte kos, en niks anders mag 'n mens kos noem nie.", 'Only fresh food is real food, and nothing else may be called food by anybody.']], ['Verwerking self is nie sleg nie. Dit hang af van wat bygevoeg word en hoeveel jy eet.', 'Processing itself is not bad. It depends on what is added and how much you eat.']),
    k(5, ['\'n Meule maal 1 000 kg koring. Veronderstel ongeveer drie kwart word meel. Hoeveel meel is dit?', 'A mill grinds 1 000 kg of wheat. Suppose about three quarters becomes flour. How much flour is that?'], ['750 kg', '750 kg'], [['250 kg', '250 kg'], ['1 333 kg', '1 333 kg'], ['7 500 kg', '7 500 kg']], ['Drie kwart van 1 000 = 1 000 ÷ 4 × 3 = 250 × 3 = 750.', 'Three quarters of 1 000 = 1 000 ÷ 4 × 3 = 250 × 3 = 750.']),
    k(5, ['Watter een het deur die meeste stappe van plaas tot tafel gegaan?', 'Which one has gone through the most steps from farm to table?'], ['\'n kaas-toebroodjie', 'a cheese sandwich'], [['\'n vars mielie by \'n plaasstalletjie', 'a fresh maize cob from a farm stall'], ['\'n appel van jou eie boom', 'an apple from your own tree'], ['\'n rou wortel uit die tuin', 'a raw carrot from the garden']], ['Die toebroodjie het brood (koring, meule, bakkery) en kaas (melk, kaasmaak) en kom van baie plekke.', 'The sandwich has bread (wheat, mill, bakery) and cheese (milk, cheese-making) and comes from many places.']),
    k(5, ["Hoekom kan 'n droogte op koringplase maande later die brood in winkels laat opraak?", 'Why can a drought on wheat farms, months later, make bread run short in shops?'], ['die eerste skakel gee min koring, dus word minder meel en brood gemaak', 'the first link gives little wheat, so less flour and bread get made'], [['omdat bakkers nie van reën hou nie en dus nie wil bak nie, glo hulle', 'because bakers do not like rain and so do not want to bake, they say'], ['omdat winkels brood uit water en sand maak, en dit raak dan skielik op', 'because shops make bread from water and sand, and then it suddenly runs out'], ['omdat meule nie droogte kan voel nie en dus nie kan aanpas nie, sê hulle', 'because mills cannot feel a drought and so cannot adapt to it, they say']], ['Elke skakel hang van die vorige een af. As die begin kort raak, voel die einde dit later.', 'Each link depends on the previous one. If the start runs short, the end feels it later.']),
  ],
};

// ---------- unit 9 ----------
const cycleSvg = `<rect width="400" height="240" fill="#e3f2fd"/>
<rect x="0" y="240" width="200" height="60" fill="#4fc3f7" stroke="#333" stroke-width="2"/>
<path d="M10 258 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#e1f5fe" stroke-width="3"/>
<path d="M10 280 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#e1f5fe" stroke-width="3"/>
<polygon points="200,240 270,120 305,160 335,110 400,200 400,240" fill="#a5d6a7" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<rect x="200" y="240" width="200" height="22" fill="#81c784" stroke="#333" stroke-width="2"/>
<rect x="200" y="262" width="200" height="38" fill="#d7b98e" stroke="#333" stroke-width="2"/>
<ellipse cx="330" cy="281" rx="52" ry="11" fill="#4fc3f7" stroke="#333" stroke-width="2"/>
<path d="M262 135 C256 170 236 205 203 243" fill="none" stroke="#333" stroke-width="9"/>
<path d="M262 135 C256 170 236 205 203 243" fill="none" stroke="#4fc3f7" stroke-width="5"/>
<circle cx="350" cy="45" r="20" fill="#ffe082" stroke="#333" stroke-width="2"/>
<g stroke="#ffb300" stroke-width="3"><line x1="350" y1="14" x2="350" y2="8"/><line x1="381" y1="45" x2="387" y2="45"/><line x1="319" y1="45" x2="313" y2="45"/><line x1="372" y1="23" x2="377" y2="18"/><line x1="328" y1="23" x2="323" y2="18"/></g>
<g stroke="#e65100" stroke-width="3" stroke-dasharray="6 5"><line x1="60" y1="232" x2="60" y2="150"/><line x1="110" y1="232" x2="110" y2="150"/></g>
<g fill="#e65100"><polygon points="60,138 52,154 68,154"/><polygon points="110,138 102,154 118,154"/></g>
<g fill="#fff" stroke="#333" stroke-width="2"><circle cx="150" cy="78" r="20"/><circle cx="180" cy="64" r="26"/><circle cx="210" cy="78" r="20"/></g>
<rect x="148" y="70" width="64" height="28" fill="#fff"/>
<path d="M130 98 H230" stroke="#333" stroke-width="2"/>
<g stroke="#29b6f6" stroke-width="3" stroke-linecap="round"><line x1="150" y1="110" x2="144" y2="126"/><line x1="170" y1="110" x2="164" y2="126"/><line x1="190" y1="110" x2="184" y2="126"/><line x1="210" y1="110" x2="204" y2="126"/><line x1="160" y1="134" x2="154" y2="150"/><line x1="200" y1="134" x2="194" y2="150"/></g>`;

const waterUnit: Unit = {
  id: 'geo-water-bron',
  title: B('Water as hulpbron', 'Water as a resource'),
  blurb: B('Waar kom reën vandaan en waar gaan dit heen?', 'Where does rain come from and where does it go?'),
  pic: 'cloud-with-rain',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Social Sciences', topic: 'Geography: Water in South Africa (water as a resource)' }],
  pages: [
    pg(
      ['Waarvoor gebruik ons water?', 'What do we use water for?'],
      [
        "Water is 'n hulpbron wat ons elke dag gebruik. By die huis drink, kook en was ons daarmee. Boere gebruik dit vir gewasse en diere. Fabrieke en myne gebruik dit, kragsentrales gebruik dit vir elektrisiteit, ons natmaak tuine daarmee en ons swem en speel daarin. Daarom is skoon water vir elke nedersetting belangrik.",
        'Water is a resource that we use every day. At home we drink, cook and wash with it. Farmers use it for crops and animals. Factories and mines use it, power stations use it for electricity, we water gardens with it and we swim and play in it. That is why clean water is important to every settlement.',
      ],
      'shower',
    ),
    pg(
      ['Sout en vars water', 'Salt and fresh water'],
      [
        "Omtrent 97 van elke 100 liter water op Aarde is sout water in die oseane. Ons kan dit nie drink nie. Slegs 'n klein deel is vars water, en die meeste daarvan is vasgevries in ys of lê diep onder die grond. Vars water kry ons uit reën, riviere, strome, mere, vleilande en grondwater (water onder die grond wat uit fonteine of boorgate kom).",
        'About 97 of every 100 litres of water on Earth is salt water in the oceans. We cannot drink it. Only a small part is fresh water, and most of that is frozen in ice or lies deep underground. We get fresh water from rain, rivers, streams, lakes, wetlands and groundwater (water under the ground that comes out of springs or boreholes).',
      ],
      'water-wave',
    ),
    pg(
      ['Die waterkringloop', 'The water cycle'],
      [
        "Water beweeg in 'n kringloop. Die son verhit die see en die water verdamp: dit word onsigbare waterdamp. Die damp styg op, koel af en kondenseer tot klein druppeltjies in wolke. Wanneer die druppels swaar word, val hulle as neerslag: reën, hael of sneeu. Die water vloei in riviere terug see toe of sypel in die grond en word grondwater.",
        'Water moves in a cycle. The Sun heats the sea and the water evaporates: it becomes invisible water vapour. The vapour rises, cools and condenses into tiny droplets in clouds. When the droplets get heavy they fall as precipitation: rain, hail or snow. The water flows in rivers back to the sea or soaks into the ground and becomes groundwater.',
      ],
      undefined,
      [
        'Dieselfde water gaan al miljarde jare in die kringloop rond. Die water wat jy drink, kon lank gelede deur dinosourusse gedrink gewees het.',
        'The same water has been going around the cycle for billions of years. The water you drink may have been drunk by dinosaurs long ago.',
      ],
      dg(cycleSvg, [
        ['sun', 350, 45, ['Son', 'Sun'], ['Die son gee die hitte wat die waterkringloop aan die gang hou.', 'The Sun gives the heat that keeps the water cycle going.']],
        ['evap', 60, 190, ['Verdamping', 'Evaporation'], ['Warm water word waterdamp en styg op. Die sout bly agter in die see.', 'Warm water becomes water vapour and rises. The salt stays behind in the sea.']],
        ['cloud', 180, 66, ['Wolk (kondensasie)', 'Cloud (condensation)'], ['Hoog bo is dit koud. Die damp kondenseer tot druppeltjies en vorm wolke.', 'High up it is cold. The vapour condenses into droplets and forms clouds.']],
        ['rain', 177, 122, ['Neerslag', 'Precipitation'], ['Die druppels word swaar en val as reën, hael of sneeu.', 'The droplets become heavy and fall as rain, hail or snow.']],
        ['river', 244, 187, ['Rivier (afloop)', 'River (runoff)'], ['Water wat teen die berg afloop, vloei in riviere terug see toe.', 'Water that runs down the mountain flows in rivers back to the sea.']],
        ['sea', 90, 275, ['See', 'Sea'], ['Die oseane is die grootste bergplek van water. Dit is sout.', 'The oceans are the biggest store of water. It is salty.']],
        ['ground', 330, 281, ['Grondwater', 'Groundwater'], ['Reën sypel in die grond en vul die water onder die grond.', 'Rain soaks into the ground and fills the water underground.']],
      ]),
    ),
    pg(
      ['Water bêre', 'Storing water'],
      [
        "Dit reën nie elke dag nie, so mense bêre water. 'n Dam keer 'n rivier met 'n muur en hou die water vir droë maande. Van die dam gaan die water na 'n opgaardam (reservoir) en deur pype na krane. By die huis bêre ons water in watertenks, emmers en potte. Baie mense bêre reënwater van die dak.",
        'It does not rain every day, so people store water. A dam holds back a river with a wall and keeps the water for dry months. From the dam the water goes to a reservoir and through pipes to taps. At home we store water in water tanks, buckets and pots. Many people collect rainwater from the roof.',
      ],
      'bucket',
    ),
    pg(
      ['Water in Suid-Afrika', 'Water in South Africa'],
      [
        "Suid-Afrika is 'n droë land. Die gemiddelde jaarlikse reënval is minder as die helfte van die wêreldgemiddelde. In die binneland reën dit meestal in die somer, in die Wes-Kaap in die winter. Die Vaaldam voorsien water aan Gauteng en die Gariepdam in die Oranjerivier is die grootste dam in die land. Ons moet water spaar.",
        'South Africa is a dry country. The average yearly rainfall is less than half the world average. In the interior it rains mostly in summer, in the Western Cape in winter. The Vaal Dam supplies water to Gauteng and the Gariep Dam on the Orange River is the largest dam in the country. We must save water.',
      ],
      'national-park',
    ),
  ],
  asks: [
    k(1, ['Watter een is vars water?', 'Which one is fresh water?'], ['reën', 'rain'], [['seewater', 'sea water'], ['water in die oseaan', 'water in the ocean'], ['water in \'n soutpan', 'water in a salt pan']], ['Reën, riviere en mere het vars water.', 'Rain, rivers and lakes have fresh water.']),
    k(1, ['Wat noem ons dit as water in waterdamp verander?', 'What do we call it when water changes into water vapour?'], ['verdamping', 'evaporation'], [['kondensasie', 'condensation'], ['neerslag', 'precipitation'], ['afloop', 'runoff']], ['Verdamping is water wat in damp verander.', 'Evaporation is water changing into vapour.']),
    k(1, ['Waterdamp koel af en word klein druppeltjies in wolke. Dit heet …', 'Water vapour cools and becomes tiny droplets in clouds. This is called …'], ['kondensasie, waar damp tot druppels afkoel', 'condensation, where vapour cools into droplets'], [['verdamping, waar water warm word en damp word', 'evaporation, where water warms up and becomes vapour'], ['neerslag, waar water as reën of sneeu val', 'precipitation, where water falls as rain or snow'], ['grondwater, water wat in die grond ingesypel het', 'groundwater, water that has soaked into the ground']], ['Kondensasie is damp wat tot druppeltjies afkoel.', 'Condensation is vapour cooling into droplets.']),
    k(1, ['Reën, hael en sneeu word saam … genoem.', 'Rain, hail and snow are together called …'], ['neerslag, water wat uit wolke val', 'precipitation, water that falls from clouds'], [['verdamping, waar water warm word en damp word', 'evaporation, where water warms up and becomes vapour'], ['kondensasie, waar damp tot druppels afkoel', 'condensation, where vapour cools into droplets'], ['grondwater, water wat in die grond ingesypel het', 'groundwater, water that has soaked into the ground']], ['Alles wat uit die wolke val, is neerslag.', 'Everything that falls from the clouds is precipitation.'], 'cloud-with-rain'),
    k(2, ['Wat gee die energie om water te laat verdamp?', 'What gives the energy to make water evaporate?'], ['die son', 'the Sun'], [['die maan', 'the Moon'], ['die wind', 'the wind'], ['die wolke', 'the clouds']], ['Die son verhit die water.', 'The Sun heats the water.'], 'sun'),
    k(2, ['Waar is die meeste van die Aarde se water?', "Where is most of the Earth's water?"], ['in die oseane, wat die aarde bedek', 'in the oceans, which cover most of the Earth'], [['in riviere, wat deur die land na die see vloei', 'in rivers, which flow through the land to the sea'], ['in mere, wat tussen berge en vlaktes se kante lê in die land', 'in lakes, which lie between mountains and plains'], ['in wolke, wat bo in die lug rondsweef en beweeg met die wind', 'in clouds, which float around high up in the air']], ['Omtrent 97 uit elke 100 liter is seewater.', 'About 97 of every 100 litres is sea water.']),
    k(2, ["Watter een is 'n gebruik van water op 'n plaas?", 'Which one is a use of water on a farm?'], ['gewasse natmaak en diere laat drink', 'watering crops and giving animals water'], [['paaie bou en met teer en klip bedek', 'building roads and covering them with tar and stone'], ["skoene maak uit leer en rubber in 'n fabriek", 'making shoes from leather and rubber in a factory'], ['sonlig maak vir die gewasse in die nag se donker', 'making sunlight for the crops in the dark of the night']], ['Boere gebruik water vir gewasse en diere.', 'Farmers use water for crops and animals.']),
    k(2, ['Hoe heet \'n muur oor \'n rivier wat water vir droë maande hou?', 'What is a wall across a river that keeps water for the dry months called?'], ['\'n dam', 'a dam'], [['\'n boorgat', 'a borehole'], ['\'n riool', 'a drain'], ['\'n geut', 'a gutter']], ['\'n Dam stoor water.', 'A dam stores water.']),
    k(2, ['Hoe heet water onder die grond?', 'What is water under the ground called?'], ['grondwater, wat in rotse en grond sit', 'groundwater, which sits in rock and soil'], [['afloop, water wat bo-oor die grond na riviere vloei', 'runoff, water that flows over the ground to the rivers'], ['waterdamp, water wat as gas in die lug is', 'water vapour, water that is in the air as a gas'], ['neerslag, water wat as reën of sneeu uit wolke val', 'precipitation, water that falls from clouds as rain or snow']], ['Grondwater kom uit fonteine en boorgate.', 'Groundwater comes out of springs and boreholes.']),
    k(2, ["Hoe kan 'n gesin by die huis reënwater bêre?", 'How can a family store rainwater at home?'], ["met 'n watertenk wat dakreën opvang", 'with a water tank that collects rain from the roofs'], [["in 'n groot sak vol droë sand wat in die son staan", 'in a big bag full of dry sand standing out in the sun'], ["in 'n yskas sonder 'n deur wat in die tuin staan", 'in a fridge without a door standing in the garden'], ['in die wind, deur dit in die lug te laat hang', 'in the wind, by letting it hang up in the air']], ["Reënwater van die dak loop deur 'n geut na 'n tenk.", 'Rainwater from the roof runs through a gutter into a tank.']),
    k(3, ['Begin by seewater. Watter volgorde wys die hoofstappe van die waterkringloop?', 'Starting with sea water, which order shows the main steps of the water cycle?'], ['verdamping, kondensasie, neerslag, afloop', 'evaporation, condensation, precipitation, runoff'], [['neerslag, verdamping, kondensasie, afloop', 'precipitation, evaporation, condensation, runoff'], ['kondensasie, verdamping, neerslag, afloop', 'condensation, evaporation, precipitation, runoff'], ['afloop, kondensasie, verdamping, neerslag', 'runoff, condensation, evaporation, precipitation']], ['Water verdamp, kondenseer in wolke, val as neerslag en vloei terug.', 'Water evaporates, condenses in clouds, falls as precipitation and flows back.']),
    k(3, ['Waarom vorm wolke hoog bo in die lug?', 'Why do clouds form high up in the sky?'], ['die damp styg waar dit koeler is en kondenseer', 'the vapour rises to where it is cooler and condenses'], [['omdat dit warmer bo is en water daar vanself vorm', 'because it is warmer up there and water forms there by itself'], ['omdat water bo in die lug gemaak en nie gebring word nie', 'because water is made up in the air and is not brought there'], ['omdat wolke van fyn sand gemaak word wat opwaai bo-in die lug', 'because clouds are made of fine sand that blows up into the air']], ['Hoër op is die lug koeler. Daar koel die damp af tot druppeltjies.', 'Higher up the air is cooler. There the vapour cools into droplets.']),
    k(3, ['Hoeveel van die water op Aarde is sout?', 'How much of the water on Earth is salty?'], ['omtrent 97 uit elke 100 liter', 'about 97 out of every 100 litres'], [['omtrent die helfte van al die water op die hele aarde', 'about half of all the water on the whole Earth'], ["net 'n klein deel, omtrent 3 uit elke 100 liter", 'only a small part, about 3 out of every 100 litres'], ['niks van die water nie, want alles is vars en soet', 'none of the water, because all of it is fresh and sweet']], ['Byna al die water is seewater en kan nie sonder verwerking gedrink word nie.', 'Almost all of the water is sea water and cannot be drunk without treatment.']),
    k(3, ['Waarom bêre mense water in damme?', 'Why do people store water in dams?'], ['dit reën nie elke dag nie, so die dam hou water vir droë maande', 'it does not rain every day, so the dam keeps water for dry months'], [['omdat rivierwater volgens die wet nie in die see mag vloei nie', 'because by law river water may not flow into the sea'], ['omdat damme self reën maak wat dan in die land neerdaal', 'because dams make rain themselves, which then falls on the land'], ['omdat water sonder damme op die land heeltemal verdwyn en weg is', 'because without dams water on the land disappears completely and is gone']], ['Damme gee ons water in droë tye.', 'Dams give us water in dry times.']),
    k(3, ["Watter een is 'n vryetyd-gebruik van water?", 'Which one is a recreational use of water?'], ['swem en boot vaar, vir pret', 'swimming and boating, for fun'], [['gewasse natlei sodat dit kan groei en kos gee', 'watering crops so that they can grow and give food'], ["'n fabriek afkoel sodat die masjiene nie warm word nie", 'cooling a factory so that the machines do not overheat'], ['klere was sodat dit skoon is vir die gesin', 'washing clothes so that they are clean for the family']], ['Swem en boot vaar is pret in die water.', 'Swimming and boating are fun in the water.']),
    k(3, ["Watter een is 'n bron van vars grondwater?", 'Which one is a source of fresh groundwater?'], ["'n fontein of boorgat, uit die grond", 'a spring or a borehole, from the ground'], [['die see, met sy sout water wat nie vars is nie', 'the sea, with its salty water that is not fresh'], ["'n soutpan, met 'n dik laag sout in die droë grond", 'a salt pan, with a thick layer of salt in the dry ground'], ["'n getypoel by die kus, wat met die see se water vul", "a tide pool on the coast, which fills with the sea's water"]], ['Fonteine en boorgate bring water van onder die grond.', 'Springs and boreholes bring water from underground.']),
    k(4, ['Die see is sout, maar reën is vars. Hoekom?', 'The sea is salty, but rain is fresh. Why?'], ['net die water verdamp; die sout bly in die see', 'only the water evaporates; the salt stays in the sea'], [['wolke maak die sout uit die water uit, voor dit reën', 'clouds filter the salt out of the water before it rains'], ['reën word in riviere gemaak en vloei dan op na die wolke', 'rain is made in rivers and then flows up to the clouds'], ['die son verander sout in water terwyl dit bo die see skyn', 'the Sun turns salt into water as it shines above the sea']], ['Verdamping laat die sout agter. Die waterdamp is vars.', 'Evaporation leaves the salt behind. The water vapour is fresh.']),
    k(4, ['Johannesburg kry meeste van sy reën in die somer en Kaapstad in die winter. Wat beteken dit?', 'Johannesburg gets most of its rain in summer and Cape Town in winter. What does this mean?'], ['die streke het verskillende reënseisoene', 'the regions have different rainy seasons'], [['dit reën net in Johannesburg', 'it only rains in Johannesburg'], ['dit reën nooit in Kaapstad nie', 'it never rains in Cape Town'], ['reën val altyd in dieselfde maande oor die hele land', 'rain always falls in the same months across the whole country']], ['Die binneland het somerreën en die Wes-Kaap het winterreën.', 'The interior has summer rain and the Western Cape has winter rain.']),
    k(4, ["'n Plas verdwyn vinniger op 'n warm, sonnige dag as op 'n koue, bewolkte dag. Hoekom?", 'A puddle disappears faster on a hot, sunny day than on a cold, cloudy day. Why?'], ['warm lug en son laat water vinniger verdamp as koue', 'warmth and sunshine make water evaporate faster than cold'], [["die plas gaan dieper in die grond in op 'n warm dag", 'the puddle goes deeper into the ground on a warm day'], ['die son verf al die water uit die plas uit teen sy ligstrale', 'the Sun paints all the water out of the puddle with its light rays'], ['koue maak water vinniger verdwyn as wat warmte dit doen', 'cold makes water disappear faster than warmth does']], ['Hoe warmer dit is, hoe vinniger verdamp water.', 'The warmer it is, the faster water evaporates.']),
    k(4, ['\'n Toe bottel met bietjie water staan in die son. Binnekant die kurk verskyn druppels. Watter proses het hulle gemaak?', 'A closed bottle with a little water stands in the sun. Droplets appear on the inside of the cap. Which process made them?'], ['kondensasie', 'condensation'], [['verdamping alleen', 'evaporation alone'], ['neerslag', 'precipitation'], ['afloop', 'runoff']], ['Die water verdamp, tref die koeler kurk en kondenseer weer.', 'The water evaporates, meets the cooler cap and condenses again.']),
    k(4, ["Wat gebeur met die waterpeil in 'n boorgat as dit jare lank droog is?", 'What happens to the water level in a borehole if it stays dry for years?'], ['dit daal, want minder reën sypel in om dit aan te vul', 'it drops, because less rain soaks in to refill it'], [['dit styg, want grondwater ontstaan self wanneer dit droog is', 'it rises, because groundwater makes itself when it is dry'], ['dit bly altyd dieselfde, ongeag hoe baie reën daar val', 'it always stays the same, no matter how much rain falls'], ['dit verander in seewater wanneer dit lank droog bly staan', 'it turns into sea water when it stays dry for a long time']], ['Grondwater word deur reën aangevul. Min reën beteken minder grondwater.', 'Groundwater is refilled by rain. Less rain means less groundwater.']),
    k(5, ['Dieselfde water gaan in die kringloop rond. Hoekom kan ons nog steeds water kort kry?', 'The same water goes round and round in the cycle. Why can we still run short of water?'], ['die water is nie altyd waar en wanneer ons dit nodig het nie; vars water is beperk', 'the water is not always where and when we need it; fresh water is limited'], [['omdat water verdwyn as dit reën en nooit weer terugkom nie, dis wat ons sien', 'because water disappears when it rains and never comes back again, as we see'], ['omdat die kringloop eendag ophou werk en dan geen water meer vloei nie, nêrens', 'because the cycle one day stops working and then no water flows any more'], ['omdat seewater nie bestaan nie en daar dus net vars water in die wêreld is, sê hulle', 'because sea water does not exist and so there is only fresh water in the world']], ['Die water gaan nie verlore nie, maar dit kan op die verkeerde plek of tyd wees.', 'The water is not lost, but it can be in the wrong place or at the wrong time.']),
    k(5, ['\'n Dam hou 60 miljoen liter. \'n Dorp gebruik 2 miljoen liter per dag. As dit nie reën nie, hoeveel dae hou die dam?', 'A dam holds 60 million litres. A town uses 2 million litres a day. If no rain falls, how many days will the dam last?'], ['30 dae', '30 days'], [['3 dae', '3 days'], ['300 dae', '300 days'], ['120 dae', '120 days']], ['60 miljoen ÷ 2 miljoen = 30.', '60 million ÷ 2 million = 30.']),
    k(5, ['Dam A lê op \'n warm, oop vlakte en dam B in \'n koel bergkloof. Albei is ewe groot. Watter een verloor die meeste water deur verdamping?', 'Dam A lies on a hot, open plain and dam B in a cool mountain valley. Both are the same size. Which loses more water to evaporation?'], ['dam A', 'dam A'], [['dam B', 'dam B'], ['albei ewe veel', 'both equally'], ['nie een nie', 'neither']], ['Warmte en son laat water vinniger verdamp, en \'n oop vlakte het meer son en wind.', 'Heat and sun make water evaporate faster, and an open plain has more sun and wind.']),
  ],
};

export const UNITS_GEOGRAPHY1: Unit[] = [settlementsUnit, routesUnit, needsUnit, planUnit, gridUnit, worldUnit, farmUnit, processedUnit, waterUnit];
