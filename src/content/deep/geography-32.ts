// Geography course, coverage units 35–36 (CAPS Gr 6 Term 3: how people live in hot deserts; coniferous forests and the
// human activities that link environment and way of life).
import { B } from './kit';
import type { Ask, Unit } from './kit';

type S = [string, string];
const A = (hard: 1 | 2 | 3 | 4 | 5, q: S, a: S, w: [S, S, S], why: S, pic?: string): Ask => ({
  q: B(q[0], q[1]),
  a: B(a[0], a[1]),
  wrong: [B(w[0][0], w[0][1]), B(w[1][0], w[1][1]), B(w[2][0], w[2][1])],
  why: B(why[0], why[1]),
  hard,
  ...(pic ? { pic } : {}),
});

const P = (x: number, y: number, r: number, f: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#333" stroke-width="2"/>`;
const R = (x: number, y: number, w: number, h: number, f: string, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="#333" stroke-width="2"/>`;
const PA = (d: string, f: string) => `<path d="${d}" fill="${f}" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`;
const PO = (pts: string, f: string) => `<polygon points="${pts}" fill="${f}" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`;

// ───────────────────────── unit 35: how people live in the hot deserts ─────────────────────────
const camel = (x: number) => `<ellipse cx="${x}" cy="262" rx="15" ry="8" fill="#b98a5a" stroke="#333" stroke-width="2"/><circle cx="${x - 3}" cy="251" r="5" fill="#b98a5a" stroke="#333" stroke-width="2"/><path d="M${x + 12} 258 L${x + 20} 246 L${x + 24} 249" fill="none" stroke="#333" stroke-width="2"/><path d="M${x - 8} 268 V280 M${x + 8} 268 V280" stroke="#333" stroke-width="2"/>`;
const u35: Unit = {
  id: 'geo-desert-people',
  title: B('Hoe mense in warm woestyne leef', 'How people live in the hot deserts'),
  blurb: B('Min reën, brandende dae en yskoue nagte: hoe oorleef mense in die Sahara en die Namib?', 'Little rain, burning days and freezing nights: how do people survive in the Sahara and the Namib?'),
  pic: 'desert',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 3, subject: 'Social Sciences', topic: 'Geography: Climate and vegetation around the world (hot deserts: how people live)' }],
  pages: [
    {
      title: B('Min reën, groot temperatuurverskille', 'Little rain, big temperature swings'),
      pic: 'sun',
      text: B(
        'Warm woestyne kry minder as 250 mm reën per jaar. Hulle lê meestal omtrent 30° noord en suid van die Ewenaar, waar droë lug daal en wolke min vorm. Voorbeelde is die Sahara in Noord-Afrika, die Arabiese Woestyn en die Namib in Namibië.\n\nDie lug is baie droog en wolkloos. Bedags brand die son en dit kan bo 40 °C wees. Snags verdwyn die hitte vinnig, en dit kan tot onder 10 °C afkoel. Baie van die Sahara is nie sand nie, maar rots en gruis.',
        'Hot deserts get less than 250 mm of rain a year. They lie mostly around 30° north and south of the Equator, where dry air sinks and few clouds form. Examples are the Sahara in North Africa, the Arabian Desert and the Namib in Namibia.\n\nThe air is very dry and cloudless. By day the sun burns and it can be above 40 °C. At night the heat disappears quickly, and it can cool to below 10 °C. Much of the Sahara is not sand, but rock and gravel.',
      ),
    },
    {
      title: B('Grondvorme en water in die woestyn', 'Landforms and water in the desert'),
      pic: 'cactus',
      diagram: {
        svg:
          `<rect width="400" height="300" fill="#fde9b8"/>` +
          P(340, 50, 24, '#ffd54f') +
          PO('0,150 40,110 80,140 120,100 170,145 215,150 0,150', '#c9a383') +
          R(0, 150, 400, 150, '#f0d7a1', 0) +
          PA('M140 300 Q175 220 235 208 Q290 150 345 205 Q375 185 400 205 V300 Z', '#ecc271') +
          `<path d="M150 300 Q170 250 200 232 Q232 218 240 195" fill="none" stroke="#a0784a" stroke-width="10" stroke-linecap="round"/>` +
          `<ellipse cx="72" cy="226" rx="36" ry="12" fill="#5aa9d6" stroke="#333" stroke-width="2"/>` +
          `<path d="M52 224 V190 M92 224 V186" stroke="#333" stroke-width="3"/>` + P(52, 184, 13, '#4caf50') + P(92, 180, 13, '#4caf50') +
          camel(285) + camel(318) + camel(351),
        parts: [
          { id: 'dune', x: 300, y: 185, name: B('Sandduin', 'Sand dune'), info: B('Wind blaas sand in heuwels. Die Namib se duine by Sossusvlei is van die hoogste ter wêreld, tot ongeveer 300 m.', 'Wind blows sand into hills. The Namib’s dunes at Sossusvlei are among the highest in the world, up to about 300 m.') },
          { id: 'oasis', x: 72, y: 226, name: B('Oase', 'Oasis'), info: B('’n Plek waar grondwater na die oppervlak kom. Dadelpalms en groente groei hier, en mense bly hier.', 'A place where groundwater reaches the surface. Date palms and vegetables grow here, and people live here.') },
          { id: 'wadi', x: 200, y: 232, name: B('Droë rivierbedding (wadi)', 'Dry riverbed (wadi)'), info: B('’n Rivierbedding wat meestal droog is, maar na ’n seldsame storm skielik vol water kan loop. Gevaarlik!', 'A riverbed that is mostly dry, but after a rare storm can suddenly run full of water. Dangerous!') },
          { id: 'rock', x: 120, y: 125, name: B('Rotsagtige heuwels', 'Rocky hills'), info: B('Baie van die woestyn is rots en gruis, nie sand nie. Dag en nag se verskil laat rotse skeur.', 'Much of the desert is rock and gravel, not sand. The difference between day and night makes rocks crack.') },
          { id: 'caravan', x: 318, y: 258, name: B('Kameelkaravaan', 'Camel caravan'), info: B('Kamele dra mense en vrag oor die woestyn: hulle kan lank sonder water.', 'Camels carry people and goods across the desert: they can go long without water.') },
        ],
      },
      text: B(
        'Nie alle woestyn is sandduine nie. Daar is ook gruisvlaktes, rotsagtige berge en soutpanne. ’n Wadi is ’n droë rivierbedding wat na ’n seldsame storm skielik kan vol loop.\n\nWater is die grootste kwessie. ’n Oase ontstaan waar grondwater na die oppervlak kom. Daar groei dadelpalms, en onder hulle skadu groente en graan. Mense het eeue lank langs oases en putte gewoon en hul diere gehou.',
        'Not all desert is sand dunes. There are also gravel plains, rocky mountains and salt pans. A wadi is a dry riverbed that can suddenly run full after a rare storm.\n\nWater is the greatest issue. An oasis forms where groundwater reaches the surface. Date palms grow there, and in their shade vegetables and grain. For centuries people have lived beside oases and wells and kept their animals there.',
      ),
    },
    {
      title: B('Nomades en handelaars', 'Nomads and traders'),
      pic: 'camel',
      text: B(
        'Nomades trek van plek tot plek. Die Toearegs van die Sahara het skape, bokke en kamele aangehou en na weiding en water gesoek. Hulle het ook karavane met kamele gelei, wat eeue lank sout en goud oor die Sahara vervoer het.\n\nDie Himba woon in die dorre noordweste van Namibië en hou beeste en bokke. Mense in die woestyn dra los klere en kopdoeke teen son en stof. Huise het dik mure en klein vensters om die hitte buite te hou.',
        'Nomads move from place to place. The Tuareg of the Sahara kept sheep, goats and camels and looked for grazing and water. They also led camel caravans, which for centuries carried salt and gold across the Sahara.\n\nThe Himba live in the dry north-west of Namibia and keep cattle and goats. People in the desert wear loose clothes and head cloths against sun and dust. Houses have thick walls and small windows to keep the heat out.',
      ),
    },
    {
      title: B('Moderne lewe en gevare in die woestyn', 'Modern life and dangers in the desert'),
      pic: 'sun-behind-cloud',
      text: B(
        'Vandag werk mense in die woestyn in mynbou: diamante by die Namibiese kus, olie en gas in die Sahara en Arabië. Toerisme bring besoekers na plekke soos Sossusvlei. Die sterk son en wolklose lug maak sonkragaanlegte moontlik, onder meer by Upington in die Noord-Kaap.\n\nWater kom uit diep boorgate, maar as mense dit vinniger gebruik as wat dit aanvul, kan oases opdroog. Oorbeweiding en droogte kan ook goeie grond in woestyn verander: woestynwording.',
        'Today people in the desert work in mining: diamonds on the Namibian coast, oil and gas in the Sahara and Arabia. Tourism brings visitors to places such as Sossusvlei. The strong sun and cloudless sky make solar power plants possible, including near Upington in the Northern Cape.\n\nWater comes from deep boreholes, but if people use it faster than it refills, oases can dry up. Overgrazing and drought can also turn good land into desert: desertification.',
      ),
    },
  ],
  asks: [
    A(1, ['Hoeveel reën kry ’n warm woestyn per jaar?', 'How much rain does a hot desert get per year?'], ['Minder as 250 mm', 'Less than 250 mm'], [['Meer as 2 000 mm', 'More than 2 000 mm'], ['Presies 1 000 mm', 'Exactly 1 000 mm'], ['Net in die winter, ongeveer 800 mm', 'Only in winter, about 800 mm']], ['Woestyne is baie droog.', 'Deserts are very dry.']),
    A(1, ['Wat is ’n oase?', 'What is an oasis?'], ['’n Plek waar grondwater na die oppervlak kom', 'A place where groundwater reaches the surface'], [['’n Plek in die woestyn waar dit elke dag reën', 'A place in the desert where it rains every day'], ['’n Hoë sandduin in die Namib', 'A high sand dune in the Namib'], ['’n Plek waar niks kan groei nie', 'A place where nothing can grow']], ['Dadelpalms en groente groei by ’n oase.', 'Date palms and vegetables grow at an oasis.']),
    A(1, ['Watter dier dra mense en vrag oor die woestyn?', 'Which animal carries people and goods across the desert?'], ['Die kameel', 'The camel'], [['Die olifant', 'The elephant'], ['Die perd', 'The horse'], ['Die seekoei', 'The hippo']], ['Kamele kan lank sonder water.', 'Camels can go long without water.'], 'camel'),
    A(1, ['Watter woestyn is die grootste warm woestyn?', 'Which desert is the biggest hot desert?'], ['Die Sahara', 'The Sahara'], [['Die Namib', 'The Namib'], ['Die Gobi', 'The Gobi'], ['Die Kalahari', 'The Kalahari']], ['Die Sahara is ongeveer 9 miljoen km².', 'The Sahara is about 9 million km².']),
    A(2, ['Hoekom koel ’n woestyn snags vinnig af?', 'Why does a desert cool down quickly at night?'], ['Droë, wolklose lug laat die hitte ontsnap', 'Dry, cloudless air lets the heat escape'], [['Die sand is die hele dag en nag altyd baie koud', 'The sand is always very cold, all day long'], ['Die son skyn deur die nag', 'The sun shines through the night'], ['Die wind bring sneeu uit die berge', 'The wind brings snow from the mountains']], ['Wolke werk soos ’n kombers; woestyne het min wolke.', 'Clouds work like a blanket; deserts have few clouds.']),
    A(2, ['Wat is ’n wadi?', 'What is a wadi?'], ['’n Droë rivierbedding wat soms skielik vol loop', 'A dry riverbed that sometimes suddenly fills'], [['’n Dam vol skoon drinkwater', 'A dam full of clean drinking water'], ['’n Berg van sout in die middel van die woestyn', 'A mountain of salt in the middle of the desert'], ['’n Reuseduin wat nooit uit sy plek beweeg nie', 'A giant dune that never moves from its place']], ['Na ’n seldsame storm kan dit gevaarlik wees.', 'After a rare storm it can be dangerous.']),
    A(2, ['Wie is die Toearegs?', 'Who are the Tuareg?'], ['Nomades van die Sahara', 'Nomads of the Sahara'], [['Boere van die Namibiese kus', 'Farmers of the Namibian coast'], ['Visserlui van die Nyl', 'Fishermen of the Nile'], ['Mynwerkers in Upington', 'Miners in Upington']], ['Hulle het karavane oor die Sahara gelei.', 'They led caravans across the Sahara.']),
    A(2, ['Waarom het woestynhuise dik mure en klein vensters?', 'Why do desert houses have thick walls and small windows?'], ['Om die hitte buite te hou', 'To keep the heat out'], [['Om meer son in te laat', 'To let more sun in'], ['Omdat bakstene goedkoop is', 'Because bricks are cheap'], ['Om reën vinniger te vang', 'To catch rain more quickly']], ['Dik mure hou die huis koel.', 'Thick walls keep the house cool.']),
    A(2, ['Watter plant word by ’n oase gekweek?', 'Which plant is grown at an oasis?'], ['Dadelpalms', 'Date palms'], [['Pyn- en dennebome', 'Pine and fir trees'], ['Rys in nat landerye', 'Rice in wet fields'], ['Appelbome vir die winter', 'Apple trees for the winter']], ['Dadelpalms groei in warm, droë lande met grondwater.', 'Date palms grow in warm, dry lands with groundwater.']),
    A(2, ['Wat het kamelkaravane oor die Sahara vervoer?', 'What did camel caravans carry across the Sahara?'], ['Sout en goud', 'Salt and gold'], [['Mielies en melk', 'Maize and milk'], ['Hout en papier', 'Wood and paper'], ['Appels en pere', 'Apples and pears']], ['Dit het eeue lank gebeur.', 'This went on for centuries.']),
    A(3, ['Hoekom kom die meeste woestyne rondom 30° noord en suid voor?', 'Why do most deserts occur around 30° north and south?'], ['Daar daal droë lug en wolke vorm min', 'Dry air sinks there and few clouds form'], [['Daar is veel te veel oop see in daardie streke', 'There is far too much open sea in those places'], ['Dit is altyd daar winter', 'It is always winter there'], ['Berge hou al die reën uit', 'Mountains keep out all the rain']], ['Dit hang saam met hoe lug op die aarde beweeg.', 'It is linked with how air moves on the Earth.']),
    A(3, ['Waarom het nomades nie vaste huise gebou nie?', 'Why did nomads not build fixed houses?'], ['Hulle het saam met hul diere na weiding getrek', 'They moved with their animals to find food'], [['Hulle het glad nie hout of klip geken om mee te bou nie', 'They did not know about wood or stone at all'], ['Hulle het nie daarvan gehou om naby ander mense te woon nie', 'They did not like to live near other people'], ['Die woestyn het geen son vir boumateriaal gehad nie', 'The desert had no sun for building materials']], ['Weiding en water is dun versprei.', 'Grazing and water are spread thin.']),
    A(3, ['Wat gebeur as mense te veel grondwater uit boorgate pomp?', 'What happens if people pump too much groundwater from boreholes?'], ['Oases en putte kan opdroog', 'Oases and wells can dry up'], [['Die woestyn kry meer reën', 'The desert gets more rain'], ['Die water word soet en blink', 'The water becomes sweet and shiny'], ['Meer palms groei vanself', 'More palms grow by themselves']], ['Water wat vinniger gebruik word as wat dit aanvul, raak op.', 'Water used faster than it refills runs out.']),
    A(3, ['Wat is woestynwording?', 'What is desertification?'], ['Goeie grond verander in woestyn', 'Good land turns into desert'], [['’n Woestyn verander in ’n bos', 'A desert turns into a forest'], ['’n Duin verskuif een meter', 'A dune moves one metre'], ['Die see word in ’n woestyn gelei', 'The sea is led into a desert']], ['Oorbeweiding en droogte kan dit veroorsaak.', 'Overgrazing and drought can cause it.']),
    A(3, ['Watter bedryf gebruik die woestyn se son en wolkellose lug?', 'Which industry uses the desert’s sun and cloudless sky?'], ['Sonkrag', 'Solar power'], [['Steenkoolmynbou', 'Coal mining'], ['Skeepsbou', 'Shipbuilding'], ['Houtsaagmeulens', 'Sawmills']], ['By Upington is daar sonkragaanlegte.', 'There are solar power plants near Upington.']),
    A(3, ['Hoekom dra woestynmense los klere en kopdoeke?', 'Why do desert people wear loose clothes and head cloths?'], ['Teen son, hitte en stof', 'Against sun, heat and dust'], [['Om kos in te dra', 'To carry food in them'], ['Omdat dit in die woestyn mode is', 'Because it is fashionable in the desert'], ['Teen die sneeu snags', 'Against the snow at night']], ['Lose klere laat lug deurgaan en beskerm die vel.', 'Loose clothes let air through and protect the skin.']),
    A(4, ['Die dag is 42 °C en die nag 8 °C. Wat is die verskil?', 'The day is 42 °C and the night 8 °C. What is the difference?'], ['34 °C', '34 °C'], [['50 °C', '50 °C'], ['336 °C', '336 °C'], ['4 °C', '4 °C']], ['42 − 8 = 34.', '42 − 8 = 34.']),
    A(4, ['’n Karavaan van 60 kamele dra elk 150 kg sout. Hoeveel kg is dit altesaam?', 'A caravan of 60 camels carries 150 kg of salt each. How many kg is that altogether?'], ['9 000 kg', '9 000 kg'], [['900 kg', '900 kg'], ['210 kg', '210 kg'], ['90 000 kg', '90 000 kg']], ['60 × 150 = 9 000.', '60 × 150 = 9 000.']),
    A(4, ['Hoekom is ’n kameel goed aangepas vir die woestyn?', 'Why is a camel well adapted to the desert?'], ['Dit kan lank sonder water', 'It can go long without water'], [['Dit het dik vel teen koue sneeu', 'It has thick skin against cold snow'], ['Dit hou van nat grond', 'It likes wet ground'], ['Dit kan in die water woon', 'It can live in water']], ['Dit is ’n aanpassing vir droë gebiede.', 'It is an adaptation for dry areas.']),
    A(4, ['Wat sou gebeur as ’n wadi na ’n storm vol loop terwyl jy daarin kamp?', 'What could happen if a wadi fills after a storm while you are camping in it?'], ['’n Vloed kan jou wegspoel', 'A flood could sweep you away'], [['Dit sou net ’n bietjie nat wees', 'It would just be a little wet'], ['Die water sou nooit kom nie', 'The water would never come'], ['Jy kan veilig daarin swem', 'You can swim in it safely']], ['Droë rivierbeddings kan baie vinnig vol raak.', 'Dry riverbeds can fill very quickly.']),
    A(4, ['Waarom kan die Namib, al het dit min reën, nogtans lewe hê?', 'Why can the Namib, even with little rain, still have life?'], ['Mis van die see gee hulle vog', 'Fog from the sea gives them moisture'], [['Dit reën daar elke enkele dag van die jaar', 'It rains there every single day of the year'], ['Dit het verskeie groot riviere wat nooit opdroog nie', 'It has several big rivers that never dry up'], ['Dit lê aan die Ewenaar en is altyd nat', 'It lies on the Equator and is always wet']], ['Die welwitschia en kewers gebruik mis.', 'The welwitschia and beetles use fog.']),
    A(5, ['’n Mynbou-dorp in die Namib se water kom uit ’n boorgat wat jaarliks 50 000 m³ gee. Die dorp gebruik 60 000 m³. Wat is die probleem?', 'A mining town in the Namib gets its water from a borehole giving 50 000 m³ a year. The town uses 60 000 m³. What is the problem?'], ['Dit gebruik 10 000 m³ te veel, so die water kan opraak', 'It uses 10 000 m³ too much, so the water can run out'], [['Daar is veel te veel water vir die dorp om te gebruik', 'There is far too much water for the town to use'], ['Daar is geen probleem nie, want die boorgat gee genoeg', 'There is no problem, because the borehole gives enough'], ['Die water moet dadelik uit die boorgat verwyder word', 'The water must be removed from the borehole at once']], ['60 000 − 50 000 = 10 000.', '60 000 − 50 000 = 10 000.']),
    A(5, ['Hoekom is die lewe in ’n woestyn ’n goeie voorbeeld van hoe klimaat die manier van lewe bepaal?', 'Why is life in a desert a good example of how climate shapes a way of life?'], ['Water en hitte bepaal waar mense woon en wat hulle dra', 'Water and heat decide where people live and what they wear'], [['Woestyne het geen mense nie omdat niemand daar kan woon nie', 'Deserts have no people because nobody can live there'], ['Alle mense leef presies dieselfde, oral in die wêreld', 'All people live exactly the same way everywhere in the world'], ['Klimaat het geen invloed op mense nie', 'Climate has no influence on people']], ['Dit wys omgewing en lewenswyse is verbind.', 'It shows environment and way of life are linked.']),
    A(5, ['Waarom hoef ’n sonkragaanleg in die Noord-Kaap minder wolke te vrees as een in Londen?', 'Why does a solar power plant in the Northern Cape need to worry less about clouds than one in London?'], ['Woestynlug is droog en wolkloos, dus sonniger', 'Desert air is dry and cloudless, so it is sunnier'], [['Londen het in die hele jaar geen son nie', 'London has no sun at all during the whole year'], ['Die Noord-Kaap het elke dag baie reën en wolke', 'The Northern Cape has lots of rain and clouds every day'], ['Sonkrag werk net in die nag wanneer dit koel is', 'Solar power works only at night']], ['Meer sonlig beteken meer elektrisiteit.', 'More sunlight means more electricity.']),
  ],
};

// ───────────────────────── unit 36: the conifer forests and the people in them ─────────────────────────
const u36: Unit = {
  id: 'geo-conifer-people',
  title: B('Naaldwoude: bome, mense en hout', 'Conifer forests: trees, people and timber'),
  blurb: B('Daar is meer bome in die noordelike naaldwoud as in enige ander woud. Wie woon daar, en wat doen hulle?', 'There are more trees in the northern conifer forest than in any other forest. Who lives there, and what do they do?'),
  pic: 'evergreen-tree',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 3, subject: 'Social Sciences', topic: 'Geography: Climate and vegetation around the world (coniferous forests: human activities linking environment and way of life)' }],
  pages: [
    {
      title: B('Die taiga: ’n gordel om die noorde', 'The taiga: a belt around the north'),
      pic: 'snow-capped-mountain',
      text: B(
        'Die taiga is ’n breë woudgordel in die noorde van Kanada, Alaska, Skandinawië en Rusland. Dit is die grootste woudgebied op aarde.\n\nDie winters is lank en bitter koud: in die Siberiese deel kan dit tot onder −40 °C daal. Die somers is kort en koel, ongeveer 10 tot 20 °C. Die meeste neerslag val as sneeu. Die grond is arm en vries dikwels diep, daarom is daar min landbou.',
        'The taiga is a wide belt of forest in the north of Canada, Alaska, Scandinavia and Russia. It is the largest forest area on Earth.\n\nWinters are long and bitterly cold: in the Siberian part it can fall to below −40 °C. Summers are short and cool, about 10 to 20 °C. Most precipitation falls as snow. The soil is poor and often freezes deep, so there is little farming.',
      ),
    },
    {
      title: B('Hoe naaldbome by die koue pas', 'How conifer trees suit the cold'),
      pic: 'evergreen-tree',
      diagram: {
        svg:
          `<rect width="400" height="300" fill="#e3f2fb"/>` +
          R(0, 258, 400, 42, '#f5f5f5') +
          R(192, 230, 16, 34, '#8d6e63') +
          PO('200,40 150,110 176,110 138,170 168,170 120,235 280,235 232,170 262,170 224,110 250,110', '#2e7d32') +
          `<path d="M200 40 L186 80 M200 40 L214 80" stroke="#1b5e20" stroke-width="2"/>` +
          PO('150,110 176,110 160,130', '#ffffff') + PO('250,110 224,110 240,130', '#ffffff') + PO('168,170 138,170 152,188', '#ffffff') + PO('232,170 262,170 248,188', '#ffffff') +
          P(214, 150, 6, '#8d6e63') + P(182, 196, 6, '#8d6e63') + P(222, 205, 6, '#8d6e63') +
          `<path d="M200 264 Q170 285 130 284 M200 264 Q230 285 270 284" fill="none" stroke="#6d4c41" stroke-width="3"/>`,
        parts: [
          { id: 'shape', x: 200, y: 75, name: B('Kegelvorm', 'Cone shape'), info: B('Die skerp, kegelvormige kroon laat sneeu afgly sodat dit nie die takke breek nie.', 'The sharp, cone-shaped crown lets snow slide off so it does not break the branches.') },
          { id: 'branches', x: 245, y: 118, name: B('Afhangende takke', 'Drooping branches'), info: B('Die takke hang af en buig onder sneeu, sodat dit afgly.', 'The branches droop and bend under snow, so it slides off.') },
          { id: 'needles', x: 160, y: 150, name: B('Naalde', 'Needles'), info: B('Dun naalde met ’n wasagtige laag verloor min water en weerstaan koue. Die boom bly die hele jaar groen.', 'Thin needles with a waxy coat lose little water and resist cold. The tree stays green all year.') },
          { id: 'cones', x: 214, y: 150, name: B('Kegels', 'Cones'), info: B('Die kegels bevat die sade. Hulle beskerm die sade teen die koue tot die lente.', 'The cones hold the seeds. They protect the seeds from the cold until spring.') },
          { id: 'roots', x: 150, y: 282, name: B('Vlak wortels', 'Shallow roots'), info: B('Die grond is diep bevrore, so die wortels versprei vlak en wyd.', 'The ground is frozen deep, so the roots spread shallow and wide.') },
        ],
      },
      text: B(
        'Naaldbome is bome met naalde en kegels, soos denne, sparre en dennebome. Hulle pas by die koue aan. Die kegelvorm en afhangende takke laat sneeu afgly. Die naalde het ’n wasagtige laag en min oppervlak, so die boom verloor min water in koue wind.\n\nDie meeste naaldbome is immergroen. Hulle kan dadelik in die kort somer groei sonder om eers nuwe blare te maak. Die wortels is vlak, want die grond onder is bevrore.',
        'Conifers are trees with needles and cones, such as pines, spruces and firs. They are adapted to the cold. The cone shape and drooping branches let snow slide off. The needles have a waxy coat and little surface, so the tree loses little water in a cold wind.\n\nMost conifers are evergreen. They can start growing at once in the short summer without first making new leaves. The roots are shallow, because the ground beneath is frozen.',
      ),
    },
    {
      title: B('Mense in die taiga', 'People in the taiga'),
      pic: 'tent',
      text: B(
        'Mense het lank in die taiga gewoon. Inheemse volke in Kanada het gejag, gevis en pelsdiere gevang. Die Sami in die noorde van Skandinawië hou van oudsher rendiere aan en trek saam met hulle.\n\nDie winters is yskoud, so huise het dik mure van logs, goeie isolasie en vuurmaakplek. Mense gebruik sneeumotors en ysroetes oor bevrore mere en riviere. Omdat die somer kort is, is daar min landbou. Baie mense werk vandag in houtkap, mynbou of toerisme.',
        'People have lived in the taiga for a long time. Indigenous peoples in Canada hunted, fished and trapped fur animals. The Sámi in northern Scandinavia have traditionally herded reindeer and moved with them.\n\nWinters are freezing, so houses have thick log walls, good insulation and a fireplace. People use snowmobiles and ice roads over frozen lakes and rivers. Because summer is short, there is little farming. Many people today work in logging, mining or tourism.',
      ),
    },
    {
      title: B('Hout en papier uit die woud', 'Timber and paper from the forest'),
      pic: 'wood',
      text: B(
        'Naaldbome groei reguit en het sagte hout. Hulle word tot planke vir huise en meubels gesaag en tot pulp vir papier en karton gemaal. Dit is een van die wêreld se grootste bronne van sagte hout.\n\nVolhoubare bosbou beteken nie meer bome kap as wat nuut groei nie. Beplande kap met aanplant van nuwe bome hou die woud lewend. Kaalkap, wat ’n hele area kaalmaak, kan habitat vernietig en grond laat wegspoel. Bosbrande is ook ’n gevaar.',
        'Conifers grow straight and have soft wood. They are sawn into planks for houses and furniture and ground into pulp for paper and cardboard. This is one of the world’s biggest sources of softwood.\n\nSustainable forestry means not cutting more trees than grow back. Planned cutting with replanting of new trees keeps the forest alive. Clear-cutting, which strips a whole area, can destroy habitat and let soil wash away. Forest fires are also a danger.',
      ),
    },
    {
      title: B('Dennebome in Suid-Afrika', 'Pine trees in South Africa'),
      pic: 'national-park',
      text: B(
        'Suid-Afrika het nie ’n natuurlike naaldwoud nie, maar daar is groot dennebosplantasies. Omdat ons min natuurlike woud het, het mense denne en bloekoms aangeplant, veral in Mpumalanga (rondom Sabie), KwaZulu-Natal en die Oos-Kaap. Dit lewer hout en papier.\n\nPlantasies verbruik baie water. Sommige denne versprei vanself in die fynbos en berge, en vervang inheemse plante: dit is indringerplante. Die regering se Werk vir Water-program het in 1995 begin om dit uit te roei en water te spaar.',
        'South Africa does not have a natural conifer forest, but there are big pine plantations. Because we have little natural forest, people planted pines and gum trees, especially in Mpumalanga (around Sabie), KwaZulu-Natal and the Eastern Cape. They provide timber and paper.\n\nPlantations use a lot of water. Some pines spread by themselves into fynbos and mountains and replace indigenous plants: these are invasive plants. The government’s Working for Water programme began in 1995 to clear them and to save water.',
      ),
    },
  ],
  asks: [
    A(1, ['Wat is die taiga?', 'What is the taiga?'], ['’n Gordel van naaldbome in die noorde', 'A belt of conifer trees in the north'], [['’n Warm woestyn in die noorde van Afrika', 'A hot desert in the north of Africa'], ['’n Reënwoud by die Ewenaar', 'A rainforest at the Equator'], ['’n Hoë bergreeks in die suide van Asië', 'A high mountain range in southern Asia']], ['Dit strek oor Kanada, Skandinawië en Rusland.', 'It stretches across Canada, Scandinavia and Russia.']),
    A(1, ['Watter bome het naalde en kegels?', 'Which trees have needles and cones?'], ['Naaldbome, soos denne', 'Conifers, such as pines'], [['Palmbome, soos dadelpalms', 'Palm trees, such as date palms'], ['Gombome, soos bloekoms', 'Gum trees, such as eucalyptus'], ['Vrugtebome, soos appelbome', 'Fruit trees, such as apple trees']], ['Naaldbome dra hul sade in kegels.', 'Conifers carry their seeds in cones.']),
    A(1, ['Hoe is die winters in die taiga?', 'What are the winters like in the taiga?'], ['Lank en bitter koud', 'Long and bitterly cold'], [['Kort en aangenaam warm', 'Short and pleasantly warm'], ['Baie nat en warm', 'Very wet and warm'], ['Droog en baie warm', 'Dry and very hot']], ['Dit kan tot onder −40 °C daal.', 'It can fall below −40 °C.']),
    A(1, ['Waarvan word papier gemaak?', 'What is paper made from?'], ['Pulp van hout', 'Pulp of wood'], [['Sand van die woestyn', 'Sand from the desert'], ['Skape se wol', 'Sheep’s wool'], ['Gesmelte yster', 'Melted iron']], ['Naaldbome word tot pulp gemaal.', 'Conifers are ground into pulp.']),
    A(2, ['Hoekom is ’n naaldboom se vorm ’n voordeel in sneeu?', 'Why is a conifer’s shape an advantage in snow?'], ['Sneeu gly maklik af en breek nie die takke nie', 'Snow slides off without breaking the branches'], [['Dit maak die boom swaarder en baie stewiger in wind', 'It makes the tree heavier and much sturdier in the wind'], ['Dit laat die boom meer sneeu vang', 'It makes the tree catch more snow'], ['Dit hou die boom warm van binne', 'It keeps the tree warm inside']], ['Kegelvorm en afhangende takke is die aanpassing.', 'The cone shape and drooping branches are the adaptation.']),
    A(2, ['Wie is die Sami?', 'Who are the Sámi?'], ['Mense van Noord-Skandinawië wat rendiere aanhou', 'People of northern Scandinavia who herd reindeer'], [['Skaapboere van die droë Karoo in Suid-Afrika', 'Sheep farmers from the dry Karoo of South Africa'], ['Visserlui van die kus naby die Kaap die Goeie Hoop', 'Fishermen from the coast near the Cape of Good Hope'], ['Mynwerkers in Johannesburg', 'Miners in Johannesburg']], ['Hulle trek van oudsher saam met hul rendiere.', 'They have traditionally moved with their reindeer.']),
    A(2, ['Hoekom is daar min landbou in die taiga?', 'Why is there little farming in the taiga?'], ['Die somers is kort en die grond koud', 'Summers are short and the soil is cold'], [['Daar is veel te veel reën vir gewasse om te groei', 'There is far too much rain for crops to grow'], ['Mense hou nie van boerdery nie', 'People do not like farming'], ['Die grond is te warm', 'The ground is too warm']], ['Gewasse het ’n lang warm seisoen nodig.', 'Crops need a long warm season.']),
    A(2, ['Wat beteken “immergroen”?', 'What does “evergreen” mean?'], ['Die boom bly die hele jaar groen', 'The tree stays green all year'], [['Die boom verloor al sy blare in die herfs', 'The tree loses all its leaves in autumn'], ['Die boom groei net in die somer', 'The tree grows only in summer'], ['Die boom is groen aan die binnekant', 'The tree is green on the inside']], ['Naaldbome verloor nie al hul naalde op een slag nie.', 'Conifers do not lose all their needles at once.']),
    A(2, ['Hoe reis mense in die taiga in die winter oor mere?', 'How do people travel over lakes in the taiga in winter?'], ['Oor ysroetes met sneeumotors', 'Over ice roads with snowmobiles'], [['Met groot skepe op oop water', 'With big ships on open water'], ['Met kamele oor die bevrore mere', 'With camels across the frozen lakes'], ['Met treine op die water', 'With trains on the water']], ['Die mere vries dik genoeg.', 'The lakes freeze thick enough.']),
    A(2, ['Watter uitvoerproduk kom uit naaldwoude?', 'Which export product comes from conifer forests?'], ['Sagte hout en papier', 'Softwood and paper'], [['Dadels en sout', 'Dates and salt'], ['Diamante en goud', 'Diamonds and gold'], ['Koffie en kakao van boere', 'Coffee and cocoa beans']], ['Hout is een van die belangrikste produkte.', 'Timber is one of the most important products.']),
    A(3, ['Hoekom het naaldbome vlak wortels?', 'Why do conifers have shallow roots?'], ['Die grond is diep bevrore', 'The ground is frozen deep'], [['Hulle wil nie water drink nie', 'They do not want to drink water'], ['Die grond is te warm', 'The ground is too warm'], ['Hulle groei in die water', 'They grow in the water']], ['Wortels kan nie deur ys groei nie.', 'Roots cannot grow through ice.']),
    A(3, ['Wat is kaalkap?', 'What is clear-cutting?'], ['Om al die bome in ’n area te kap', 'Cutting all the trees in an area'], [['Om net die dooie takke te sny', 'Cutting only the dead branches'], ['Om nuwe bome in die leë area te plant', 'Planting new trees in the empty area'], ['Om bome te skilder', 'Painting trees']], ['Dit kan habitat vernietig en grond laat wegspoel.', 'It can destroy habitat and let soil wash away.']),
    A(3, ['Wat is volhoubare bosbou?', 'What is sustainable forestry?'], ['Om nie meer bome te kap as wat nuut groei nie', 'Not cutting more trees than grow back'], [['Om alle bome so gou moontlik te kap', 'Cutting all trees as quickly as possible'], ['Om nooit enige boom in die woud aan te raak nie', 'Never touching a tree'], ['Om net eksotiese bome in te voer', 'Only importing exotic trees']], ['Die woud kan so vir altyd bly.', 'The forest can then last forever.']),
    A(3, ['Waar in Suid-Afrika is groot dennebosplantasies?', 'Where in South Africa are there big pine plantations?'], ['Rondom Sabie in Mpumalanga', 'Around Sabie in Mpumalanga'], [['In die Namib', 'In the Namib'], ['In die middel van die Karoo', 'In the middle of the Karoo'], ['In die Kalahari', 'In the Kalahari']], ['Mpumalanga, KwaZulu-Natal en die Oos-Kaap het plantasies.', 'Mpumalanga, KwaZulu-Natal and the Eastern Cape have plantations.']),
    A(3, ['Waarom word die dennebosse in Suid-Afrika nie “natuurlike plantegroei” genoem nie?', 'Why are the pine plantations in South Africa not called “natural vegetation”?'], ['Mense het hulle aangeplant', 'People planted them'], [['Hulle groei in die woestyn', 'They grow in the desert'], ['Hulle het geen blare nie', 'They have no leaves'], ['Hulle is net uit sneeu gemaak', 'They are made only of snow']], ['Natuurlike plante groei vanself.', 'Natural plants grow by themselves.']),
    A(3, ['Wat doen die Werk vir Water-program?', 'What does the Working for Water programme do?'], ['Dit roei indringerplante uit en spaar water', 'It clears invasive plants and saves water'], [['Dit plant meer dennebome in die fynbos en teen berge', 'It plants more pine trees in the fynbos and on mountains'], ['Dit bou groot damme', 'It builds big dams'], ['Dit boor vir olie', 'It drills for oil']], ['Indringerplante gebruik baie water.', 'Invasive plants use a lot of water.']),
    A(4, ['Die taiga se somer is 15 °C en die winter −30 °C. Wat is die verskil?', 'The taiga’s summer is 15 °C and its winter −30 °C. What is the difference?'], ['45 °C', '45 °C'], [['15 °C', '15 °C'], ['30 °C', '30 °C'], ['−15 °C', '−15 °C']], ['15 − (−30) = 15 + 30 = 45.', '15 − (−30) = 15 + 30 = 45.']),
    A(4, ['’n Plantasie word in 20 blokke verdeel en elke jaar word een blok gekap en weer geplant. Hoe lank duur een siklus?', 'A plantation is divided into 20 blocks, and each year one block is cut and replanted. How long does one cycle last?'], ['20 jaar', '20 years'], [['1 jaar', '1 year'], ['10 jaar', '10 years'], ['200 jaar', '200 years']], ['20 blokke, een per jaar: 20 jaar.', '20 blocks, one per year: 20 years.']),
    A(4, ['Hoekom kan ’n plantasie van denne water ’n probleem wees?', 'Why can a plantation of pines be a water problem?'], ['Bome gebruik baie water en kan riviere laat afneem', 'Trees use much water and can reduce river flow'], [['Bome gee altyd baie meer water aan riviere in die omgewing', 'Trees always give much more water to the rivers nearby'], ['Plantasies maak dit altyd reën', 'Plantations always make it rain'], ['Bome gebruik geen water nie', 'Trees use no water at all']], ['Plantasies in opvanggebiede verminder afloop.', 'Plantations in catchment areas reduce run-off.']),
    A(4, ['Waarom bly die Sami nie net op een plek nie?', 'Why do the Sámi not stay in just one place?'], ['Hul rendiere trek om weiding te soek', 'Their reindeer move to look for grazing'], [['Hulle hou glad nie daarvan om in huise te woon nie', 'They do not like to live in houses at all'], ['Hulle kan nie sneeu verdra nie', 'They cannot stand snow'], ['Rendiere kan nie loop nie', 'Reindeer cannot walk']], ['Die lewenswyse volg die diere.', 'The way of life follows the animals.']),
    A(4, ['Wat is die verskil tussen ’n natuurlike taiga en ’n plantasie?', 'What is the difference between a natural taiga and a plantation?'], ['Taiga groei vanself; plantasies word deur mense geplant', 'Taiga grows alone; plantations are planted by people'], [['Die taiga is ’n plantasie wat mense lank gelede geplant het', 'The taiga is a plantation that people planted long ago'], ['Plantasies het geen bome nie', 'Plantations have no trees'], ['Albei is presies dieselfde', 'Both are exactly the same']], ['Plantasies is deur mense bestuur.', 'Plantations are managed by people.']),
    A(5, ['Hoe pas mense se lewe by die klimaat van die taiga aan, volgens die les?', 'How does people’s life adapt to the taiga climate, according to the lesson?'], ['Dik mure, ysroetes en werk in die woude', 'Thick walls, ice roads and work in forests'], [['Dun tente en baie groot koringlande', 'Thin tents and many wide fields of wheat'], ['Hulle het geen regte huise en glad geen werk nie', 'They have no proper houses and no work at all'], ['Almal woon in woestyne', 'Everybody lives in deserts']], ['Omgewing en lewenswyse is verbind.', 'Environment and way of life are linked.']),
    A(5, ['Waarom sou ’n land belê in aanplant van nuwe bome ná kaalkap?', 'Why would a country invest in planting new trees after clear-cutting?'], ['Om die woud, hout, grond en habitat te beskerm', 'To protect the forest, timber, soil and habitat'], [['Om al die diere uit die hele woud weg te jaag', 'To chase all the animals out of the forest'], ['Om die klimaat in ’n woestyn te verander', 'To change the climate into a desert'], ['Omdat bome self nie in koue plekke kan groei nie', 'Because trees cannot grow by themselves in cold places']], ['Volhoubaarheid beteken vir die toekoms te sorg.', 'Sustainability means caring for the future.']),
    A(5, ['“Plantasies is net so goed as natuurlike woude.” Wat is die beste kritiek?', '“Plantations are just as good as natural forests.” What is the best criticism?'], ['Natuurlike woude het meer soorte plante en diere', 'Natural forests hold more kinds of plants and animals'], [['Plantasies het nooit enige bome wat daarin groei nie', 'Plantations never have any trees growing in them at all'], ['Natuurlike woude kan nie in koue of nat plekke bestaan nie', 'Natural forests cannot exist in cold or wet places'], ['Plantasies is altyd natuurlik', 'Plantations are always natural']], ['Een boomsoort ondersteun minder spesies.', 'One kind of tree supports fewer species.']),
  ],
};

export const UNITS_GEOGRAPHY32: Unit[] = [u35, u36];
