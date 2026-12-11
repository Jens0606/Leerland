// Geography course, coverage units 30–32 (CAPS Gr 5 Term 1: Africa's regions, capitals and neighbours; CAPS Gr 6 Term 1:
// world records in the atlas; CAPS Gr 5 Term 3: reading weather graphs and the weather diary).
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

const PO = (pts: string, f: string) => `<polygon points="${pts}" fill="${f}" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`;

// Africa (the same outline as in the unit on Africa's countries): longitude x = 62 + (lon + 17) × 3,94; latitude y = 9 + (37 − lat) × 3,9
const AFR = '107.6,14.7 169.2,9.2 173.1,10 170,21.7 173.1,25.6 188.7,28.3 204.3,36.1 208.2,28.7 219.9,26.8 247.2,32.6 256.2,32.2 257,37.3 262.8,49 270.6,68.5 275.7,84.1 282.3,93.9 297.9,105.6 298.7,109.5 330.3,108.3 321.3,130.9 309.6,146.5 294,158.2 285,169.9 283.5,180.8 288.2,195.3 288.5,212.8 266.7,234.3 265.9,231.5 268.7,247.9 257.3,255.7 251.1,270.9 239,283 230,286.9 208.2,290 202,286.9 200,275.2 194.5,265.8 186.8,244 176.2,220.6 181.7,188.6 178.2,177.7 167.3,152.4 167.3,138.7 153.6,137.5 130.2,132.9 114.6,134 100.9,137.1 88.1,129.7 78.7,121.2 75.6,115.3 64.7,105.6 62,97 65.9,78.3 63.9,72.4 79.5,47.1 91.2,39.3 92.8,35.7 100.6,23.3';
const MADA = '322.5,201.1 326.8,214.8 323.3,222.6 315.5,249.9 305.7,253.8 300.6,244 303.4,232.3 303,218.7 313.5,212.8';
const SEA = `<rect width="400" height="300" fill="#e3f2fb"/>`;

// ───────────────────────── unit 30: Africa's regions, capitals and neighbours ─────────────────────────
const u30: Unit = {
  id: 'geo-africa-regions',
  title: B('Afrika se streke, hoofstede en buurlande', 'Africa’s regions, capitals and neighbours'),
  blurb: B('Vyf streke, ’n handvol hoofstede wat jy dalk verkeerd dink, en lande sonder see: ken jy Afrika?', 'Five regions, a handful of capitals you might get wrong, and countries without a sea: do you know Africa?'),
  pic: 'globe-showing-europe-africa',
  ages: ['9-11'],
  caps: [{ grade: 5, term: 1, subject: 'Social Sciences', topic: 'Geography: Map skills, focus Africa (regions, capital cities, neighbours, coastal and landlocked countries)' }],
  pages: [
    {
      title: B('Vyf streke van Afrika', 'Five regions of Africa'),
      pic: 'globe-showing-europe-africa',
      diagram: {
        svg:
          SEA +
          `<clipPath id="afr30a"><polygon points="${AFR}"/></clipPath>` +
          `<g clip-path="url(#afr30a)">` +
          `<rect x="40" y="0" width="320" height="300" fill="#ce93d8"/>` +
          `<rect x="40" y="0" width="320" height="92" fill="#ffcc80"/>` +
          `<rect x="40" y="92" width="130" height="75" fill="#ef9a9a"/>` +
          `<rect x="245" y="92" width="115" height="105" fill="#fff59d"/>` +
          `<rect x="170" y="92" width="75" height="105" fill="#a5d6a7"/>` +
          `<rect x="40" y="92" width="130" height="75" fill="#ef9a9a"/>` +
          `</g>` +
          `<polygon points="${AFR}" fill="none" stroke="#333" stroke-width="2" stroke-linejoin="round"/>` +
          `<path d="M60 92 H300 M170 92 V197 M245 92 V197 M170 197 H300" stroke="#333" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/>` +
          PO(MADA, '#ce93d8'),
        parts: [
          { id: 'north', x: 185, y: 55, name: B('Noord-Afrika', 'North Africa'), info: B('Egipte, Libië, Algerië, Tunisië en Marokko lê hier, met die Sahara-woestyn en die Middellandse See.', 'Egypt, Libya, Algeria, Tunisia and Morocco lie here, with the Sahara desert and the Mediterranean Sea.') },
          { id: 'west', x: 112, y: 120, name: B('Wes-Afrika', 'West Africa'), info: B('Lande soos Nigerië, Ghana en Senegal, aan die Atlantiese kus. Nigerië het die meeste mense in Afrika.', 'Countries such as Nigeria, Ghana and Senegal, on the Atlantic coast. Nigeria has the most people in Africa.') },
          { id: 'central', x: 207, y: 145, name: B('Sentraal-Afrika', 'Central Africa'), info: B('Die Demokratiese Republiek van die Kongo, Gaboen en Kameroen, met groot reënwoude rondom die Kongorivier.', 'The Democratic Republic of the Congo, Gabon and Cameroon, with large rainforests around the Congo River.') },
          { id: 'east', x: 275, y: 145, name: B('Oos-Afrika', 'East Africa'), info: B('Kenia, Ethiopië en Tanzanië, met die Groot Skeurvallei, Kilimanjaro en die Indiese Oseaan.', 'Kenya, Ethiopia and Tanzania, with the Great Rift Valley, Kilimanjaro and the Indian Ocean.') },
          { id: 'south', x: 235, y: 245, name: B('Suider-Afrika', 'Southern Africa'), info: B('Suid-Afrika en sy bure, plus Zambië, Angola en Madagaskar. Ons woon hier.', 'South Africa and its neighbours, plus Zambia, Angola and Madagascar. We live here.') },
        ],
      },
      text: B(
        'Afrika het 54 lande. Om dit makliker te onthou, verdeel mense dit in vyf streke: Noord-Afrika, Wes-Afrika, Sentraal-Afrika, Oos-Afrika en Suider-Afrika. Die grense tussen die streke is nie streng nie, en boeke verskil effens.\n\nNoord-Afrika is meestal Sahara-woestyn. Wes-Afrika lê aan die Atlantiese kus. Sentraal-Afrika het reënwoude. Oos-Afrika het hoë berge en die Skeurvallei. Suid-Afrika lê in Suider-Afrika, heel onder.',
        'Africa has 54 countries. To remember them more easily, people divide the continent into five regions: North Africa, West Africa, Central Africa, East Africa and Southern Africa. The borders between regions are not strict, and books differ slightly.\n\nNorth Africa is mostly the Sahara desert. West Africa lies on the Atlantic coast. Central Africa has rainforests. East Africa has high mountains and the Rift Valley. South Africa lies in Southern Africa, at the very bottom.',
      ),
    },
    {
      title: B('Hoofstede wat jy dalk verkeerd dink', 'Capital cities you might get wrong'),
      pic: 'classical-building',
      diagram: {
        svg:
          SEA + `<polygon points="${AFR}" fill="#f6ecc9" stroke="#333" stroke-width="2" stroke-linejoin="round"/>` + PO(MADA, '#f6ecc9') +
          P(252, 36, 5, '#e53935') + P(158, 118, 5, '#e53935') + P(281, 118, 5, '#e53935') + P(274, 158, 5, '#e53935') + P(270, 178, 5, '#e53935') + P(189, 170, 5, '#e53935') + P(240, 253, 5, '#e53935') + P(201, 285, 5, '#e53935'),
        parts: [
          { id: 'cairo', x: 252, y: 36, name: B('Kaïro, Egipte', 'Cairo, Egypt'), info: B('Die hoofstad van Egipte, aan die Nyl. Een van Afrika se grootste stede.', 'The capital of Egypt, on the Nile. One of Africa’s biggest cities.') },
          { id: 'abuja', x: 158, y: 118, name: B('Abuja, Nigerië', 'Abuja, Nigeria'), info: B('Nigerië se hoofstad is Abuja, nie Lagos nie. Lagos is wel die grootste stad.', 'Nigeria’s capital is Abuja, not Lagos. Lagos is the biggest city, though.') },
          { id: 'addis', x: 281, y: 118, name: B('Addis Abeba, Ethiopië', 'Addis Ababa, Ethiopia'), info: B('Ethiopië se hoofstad, hoog bo seespieël. Die Afrika-unie het sy hoofkantoor hier.', 'Ethiopia’s capital, high above sea level. The African Union has its headquarters here.') },
          { id: 'nairobi', x: 274, y: 158, name: B('Nairobi, Kenia', 'Nairobi, Kenya'), info: B('Kenia se hoofstad, net suid van die Ewenaar.', 'Kenya’s capital, just south of the Equator.') },
          { id: 'dodoma', x: 270, y: 178, name: B('Dodoma, Tanzanië', 'Dodoma, Tanzania'), info: B('Tanzanië se amptelike hoofstad is Dodoma. Dar es Salaam aan die kus is die grootste stad.', 'Tanzania’s official capital is Dodoma. Dar es Salaam on the coast is the biggest city.') },
          { id: 'kinshasa', x: 189, y: 170, name: B('Kinshasa, DRK', 'Kinshasa, DRC'), info: B('Die hoofstad van die Demokratiese Republiek van die Kongo, aan die Kongorivier.', 'The capital of the Democratic Republic of the Congo, on the Congo River.') },
          { id: 'pretoria', x: 240, y: 253, name: B('Pretoria, Suid-Afrika', 'Pretoria, South Africa'), info: B('Die uitvoerende hoofstad van Suid-Afrika, waar die regering sy werk doen.', 'South Africa’s executive capital, where the government does its work.') },
          { id: 'capetown', x: 201, y: 285, name: B('Kaapstad, Suid-Afrika', 'Cape Town, South Africa'), info: B('Die wetgewende hoofstad, waar die Parlement sit. Bloemfontein is die regterlike hoofstad.', 'The legislative capital, where Parliament sits. Bloemfontein is the judicial capital.') },
        ],
      },
      text: B(
        'Die hoofstad is die stad waar die regering van ’n land sit. Dit is nie altyd die grootste stad nie. Nigerië se hoofstad is Abuja, maar Lagos is groter. Tanzanië se amptelike hoofstad is Dodoma, maar Dar es Salaam is die grootste stad.\n\nSuid-Afrika het drie hoofstede: Pretoria (die regering), Kaapstad (die Parlement) en Bloemfontein (die howe). Ander hoofstede: Kaïro in Egipte, Nairobi in Kenia, Addis Abeba in Ethiopië en Kinshasa in die DR Kongo.',
        'The capital is the city where the government of a country sits. It is not always the biggest city. Nigeria’s capital is Abuja, but Lagos is bigger. Tanzania’s official capital is Dodoma, but Dar es Salaam is the biggest city.\n\nSouth Africa has three capitals: Pretoria (the government), Cape Town (Parliament) and Bloemfontein (the courts). Other capitals: Cairo in Egypt, Nairobi in Kenya, Addis Ababa in Ethiopia and Kinshasa in the DR Congo.',
      ),
    },
    {
      title: B('Suid-Afrika se buurlande', 'South Africa’s neighbours'),
      pic: 'compass',
      text: B(
        'Suid-Afrika het ses buurlande: Namibië (hoofstad Windhoek), Botswana (Gaborone), Zimbabwe (Harare), Mosambiek (Maputo), Eswatini (Mbabane en Lobamba) en Lesotho (Maseru). Eswatini het tot 2018 Swaziland geheet.\n\nLesotho is heeltemal deur Suid-Afrika omring. Die Oranjerivier vorm deel van die grens met Namibië, en die Limpoporivier deel van die grens met Botswana en Zimbabwe. Rivier en berge maak dikwels grense, want hulle is maklik om te herken.',
        'South Africa has six neighbours: Namibia (capital Windhoek), Botswana (Gaborone), Zimbabwe (Harare), Mozambique (Maputo), Eswatini (Mbabane and Lobamba) and Lesotho (Maseru). Eswatini was called Swaziland until 2018.\n\nLesotho is completely surrounded by South Africa. The Orange River forms part of the border with Namibia, and the Limpopo River part of the border with Botswana and Zimbabwe. Rivers and mountains often form borders, because they are easy to recognise.',
      ),
    },
    {
      title: B('Kus of binneland?', 'Coastal or landlocked?'),
      pic: 'ship',
      text: B(
        'Ons noem ’n land landomsluit as dit nie ’n kus aan die see het nie. Afrika het 16 landomsluite lande, onder meer Botswana, Zimbabwe, Zambië, Malawi, Lesotho, Eswatini, Oeganda en Ethiopië.\n\nLandomsluite lande het geen eie hawens nie en sukkel om goedere in en uit te kry. Hulle gebruik hul bure se hawens: Botswana en Zimbabwe voer goedere deur Durban en Maputo in en uit, en Zambië gebruik onder meer Dar es Salaam. Kuslande kan hul eie hawens bou en direk met die wêreld handel dryf.',
        'We call a country landlocked if it has no coast on the sea. Africa has 16 landlocked countries, among them Botswana, Zimbabwe, Zambia, Malawi, Lesotho, Eswatini, Uganda and Ethiopia.\n\nLandlocked countries have no ports of their own and find it hard to get goods in and out. They use their neighbours’ ports: Botswana and Zimbabwe send goods through Durban and Maputo, and Zambia uses Dar es Salaam, among others. Coastal countries can build their own ports and trade directly with the world.',
      ),
    },
    {
      title: B('Eilande, die Ewenaar en groot stede', 'Islands, the Equator and big cities'),
      pic: 'palm-tree',
      text: B(
        'Madagaskar is ’n land en ’n eiland, die vierde grootste eiland ter wêreld. Zanzibar is ’n eiland voor die kus van Tanzanië en deel van Tanzanië.\n\nDie Ewenaar sny deur Afrika by onder andere Gaboen, die Republiek van die Kongo, die DR Kongo, Oeganda en Kenia. Daar is dit warm en nat.\n\nGroot stede is onder meer Kaïro, Lagos, Kinshasa, Nairobi en Johannesburg. Hoeveel mense in ’n stad woon, hang af van waar mense die grense trek, daarom verskil die lyste.',
        'Madagascar is both a country and an island, the fourth biggest island in the world. Zanzibar is an island off the coast of Tanzania and part of Tanzania.\n\nThe Equator cuts through Africa at, among others, Gabon, the Republic of the Congo, the DR Congo, Uganda and Kenya. There it is hot and wet.\n\nBig cities include Cairo, Lagos, Kinshasa, Nairobi and Johannesburg. How many people live in a city depends on where people draw the borders, so lists differ.',
      ),
      fun: B('Die Afrika-unie, ’n groep van al die Afrikalande, het sy hoofkantoor in Addis Abeba, Ethiopië.', 'The African Union, a group of all the African countries, has its headquarters in Addis Ababa, Ethiopia.'),
    },
  ],
  asks: [
    A(1, ['Hoeveel streke verdeel mense Afrika gewoonlik in?', 'Into how many regions do people usually divide Africa?'], ['Vyf', 'Five'], [['Drie', 'Three'], ['Sewe', 'Seven'], ['Nege', 'Nine']], ['Noord, Wes, Sentraal, Oos en Suider.', 'North, West, Central, East and Southern.']),
    A(1, ['In watter streek lê Suid-Afrika?', 'In which region does South Africa lie?'], ['Suider-Afrika', 'Southern Africa'], [['Noord-Afrika', 'North Africa'], ['Oos-Afrika', 'East Africa'], ['Wes-Afrika', 'West Africa']], ['Dit lê aan die suidpunt van die vasteland.', 'It lies at the southern tip of the continent.']),
    A(1, ['Wat is die hoofstad van Egipte?', 'What is the capital of Egypt?'], ['Kaïro', 'Cairo'], [['Nairobi', 'Nairobi'], ['Abuja', 'Abuja'], ['Pretoria', 'Pretoria']], ['Kaïro lê aan die Nyl.', 'Cairo lies on the Nile.']),
    A(1, ['Watter land word “landomsluit” genoem?', 'Which kind of country is called “landlocked”?'], ['’n Land sonder kus aan die see', 'A country with no coast on the sea'], [['’n Land wat net uit eilande bestaan', 'A country that consists only of islands'], ['’n Land wat naby die Ewenaar lê', 'A country that lies near the Equator'], ['’n Land met net een groot rivier', 'A country that has only one big river']], ['Landomsluite lande het geen eie hawens nie.', 'Landlocked countries have no ports of their own.']),
    A(2, ['Wat is die hoofstad van Nigerië?', 'What is the capital of Nigeria?'], ['Abuja', 'Abuja'], [['Lagos, die grootste stad', 'Lagos, the biggest city'], ['Accra, aan die kus', 'Accra, on the coast'], ['Dakar, in die weste', 'Dakar, in the west']], ['Lagos is groter, maar Abuja is die hoofstad.', 'Lagos is bigger, but Abuja is the capital.']),
    A(2, ['Watter land is heeltemal deur Suid-Afrika omring?', 'Which country is completely surrounded by South Africa?'], ['Lesotho', 'Lesotho'], [['Botswana', 'Botswana'], ['Namibië', 'Namibia'], ['Mosambiek', 'Mozambique']], ['Lesotho is ’n enklave binne Suid-Afrika.', 'Lesotho is an enclave inside South Africa.']),
    A(2, ['Wat is Eswatini se vorige naam?', 'What was Eswatini’s earlier name?'], ['Swaziland', 'Swaziland'], [['Basoetoland', 'Basutoland'], ['Rhodesië', 'Rhodesia'], ['Betsjoeanaland', 'Bechuanaland']], ['Die naam het in 2018 verander.', 'The name changed in 2018.']),
    A(2, ['Wat is Madagaskar?', 'What is Madagascar?'], ['’n Land wat ook ’n eiland is', 'A country that is also an island'], [['’n Groot stad aan die oostekus van Kenia', 'A large city on the east coast of Kenya'], ['’n Meer in Oos-Afrika', 'A lake in East Africa'], ['’n Provinsie van Mosambiek', 'A province of Mozambique']], ['Dit lê voor die kus van Oos-Afrika.', 'It lies off the coast of East Africa.']),
    A(2, ['Watter stad is Tanzanië se amptelike hoofstad?', 'Which city is Tanzania’s official capital?'], ['Dodoma', 'Dodoma'], [['Dar es Salaam, die grootste stad', 'Dar es Salaam, the biggest city'], ['Zanzibar, die eiland', 'Zanzibar, the island'], ['Nairobi, in die noorde', 'Nairobi, in the north']], ['Dar es Salaam is groter, maar Dodoma is die hoofstad.', 'Dar es Salaam is bigger, but Dodoma is the capital.']),
    A(2, ['Watter van hierdie lande is landomsluit?', 'Which of these countries is landlocked?'], ['Botswana', 'Botswana'], [['Mosambiek, met ’n lang kuslyn', 'Mozambique, with a long coastline'], ['Namibië, aan die Atlantiese Oseaan', 'Namibia, on the Atlantic Ocean'], ['Kenia, aan die Indiese Oseaan', 'Kenya, on the Indian Ocean']], ['Botswana het geen kus nie.', 'Botswana has no coast.']),
    A(3, ['Hoekom is die hoofstad nie altyd die grootste stad nie?', 'Why is the capital not always the biggest city?'], ['Dit is waar die regering sit', 'It is where the government sits'], [['Die grootste stad is altyd die ou hoofstad', 'The biggest city is always the old capital'], ['’n Land kan net een stad hê', 'A country can have only one city'], ['Hoofstede moet altyd klein wees', 'Capitals must always be small']], ['Voorbeelde: Abuja en Lagos, Dodoma en Dar es Salaam.', 'Examples: Abuja and Lagos, Dodoma and Dar es Salaam.']),
    A(3, ['Hoeveel hoofstede het Suid-Afrika, en wat doen Pretoria?', 'How many capitals does South Africa have, and what does Pretoria do?'], ['Drie; Pretoria is die setel van die regering', 'Three; Pretoria is the seat of the government'], [['Een; Pretoria is die setel van die howe', 'One; Pretoria is the seat of the courts'], ['Twee; Pretoria is waar die Parlement sit', 'Two; Pretoria is where Parliament sits'], ['Vier; Pretoria is die groot hawestad van die land', 'Four; Pretoria is the big port city of the country']], ['Pretoria (regering), Kaapstad (Parlement), Bloemfontein (howe).', 'Pretoria (government), Cape Town (Parliament), Bloemfontein (courts).']),
    A(3, ['Hoekom gebruik Botswana ander lande se hawens?', 'Why does Botswana use other countries’ ports?'], ['Dit het geen kus en dus geen hawe van sy eie nie', 'It has no coast and therefore no port of its own'], [['Dit hou nie van skepe nie en kies om elke hawe te vermy', 'It does not like ships and chooses to avoid every port'], ['Dit het te veel hawens en gebruik hulle nie almal nie', 'It has too many ports and cannot use them all'], ['Dit het ’n kus, maar die water is te vlak', 'It has a coast, but the water is too shallow']], ['Goedere gaan deur buurlande se hawens soos Durban.', 'Goods travel through neighbouring countries’ ports such as Durban.']),
    A(3, ['Watter rivier vorm deel van die grens tussen Suid-Afrika en Namibië?', 'Which river forms part of the border between South Africa and Namibia?'], ['Die Oranjerivier', 'The Orange River'], [['Die Nyl', 'The Nile'], ['Die Limpoporivier', 'The Limpopo River'], ['Die Zambezi', 'The Zambezi']], ['Die Oranjerivier (Gariep) loop naby die grens.', 'The Orange (Gariep) River runs along the border.']),
    A(3, ['Watter groep van lande lê almal in Oos-Afrika?', 'Which group of countries all lie in East Africa?'], ['Kenia, Ethiopië en Tanzanië', 'Kenya, Ethiopia and Tanzania'], [['Egipte, Libië en Algerië', 'Egypt, Libya and Algeria'], ['Nigerië, Ghana en Senegal', 'Nigeria, Ghana and Senegal'], ['Namibië, Botswana en Lesotho', 'Namibia, Botswana and Lesotho']], ['Dit is die Oos-Afrikaanse lande op die kaart.', 'These are the East African countries on the map.']),
    A(3, ['Watter land lê aan die Ewenaar?', 'Which country lies on the Equator?'], ['Kenia', 'Kenya'], [['Egipte', 'Egypt'], ['Botswana', 'Botswana'], ['Marokko', 'Morocco']], ['Die Ewenaar sny deur Kenia en Oeganda.', 'The Equator cuts through Kenya and Uganda.']),
    A(4, ['Hoekom kan Zambië se goedere deur Dar es Salaam gaan?', 'Why can Zambia’s goods travel through Dar es Salaam?'], ['Dit is ’n hawe aan die kus wat Zambië kan gebruik', 'It is a coastal port that Zambia can use'], [['Dar es Salaam is in Zambië self', 'Dar es Salaam is in Zambia itself'], ['Dar es Salaam is ’n rivier in Zambië', 'Dar es Salaam is a river in Zambia'], ['Dar es Salaam lê aan die Ewenaar in die middel van Zambië', 'Dar es Salaam lies on the Equator in the middle of Zambia']], ['Landomsluite lande werk met hul bure saam.', 'Landlocked countries work together with their neighbours.']),
    A(4, ['Watter stelling oor Lesotho is reg?', 'Which statement about Lesotho is correct?'], ['Dit is landomsluit en heeltemal binne Suid-Afrika', 'It is landlocked and entirely inside South Africa'], [['Dit het ’n lang sandkuslyn aan die Indiese Oseaan', 'It has a long, sandy coastline on the Indian Ocean'], ['Dit is ’n eiland voor die kus van Kaapstad', 'It is an island off the coast of Cape Town'], ['Dit grens aan Namibië en Angola', 'It borders Namibia and Angola']], ['Lesotho is ’n enklave en het geen seekus nie.', 'Lesotho is an enclave and has no sea coast.']),
    A(4, ['Wat is die rede dat boeke verskil oor hoeveel mense in ’n stad woon?', 'Why do books differ about how many people live in a city?'], ['Mense trek die stadsgrense op verskillende maniere', 'People draw the city borders in different ways'], [['Mense tel nie die rekenaars in die stad nie', 'People do not count the computers in the city'], ['Stede word elke dag van die jaar ’n bietjie kleiner', 'Cities get a little smaller every day of the year'], ['Niemand weet hoeveel mense bestaan nie', 'Nobody knows how many people exist']], ['Net die stad self of die hele omgewing kan getel word.', 'Only the city itself or the whole surrounding area may be counted.']),
    A(4, ['“Madagaskar is deel van Tanzanië.” Hoekom is dit verkeerd?', '“Madagascar is part of Tanzania.” Why is this wrong?'], ['Madagaskar is ’n selfstandige land; Zanzibar is deel van Tanzanië', 'Madagascar is its own country; Zanzibar is part of Tanzania'], [['Madagaskar is ’n hoë berg in die noorde van Tanzanië', 'Madagascar is a high mountain in the north of Tanzania'], ['Madagaskar is deel van Kenia en het niks met Tanzanië te doen nie', 'Madagascar is part of Kenya and has nothing to do with Tanzania'], ['Dit is korrek; hulle is dieselfde land', 'It is correct; they are the same country']], ['Madagaskar het sy eie regering en hoofstad, Antananarivo.', 'Madagascar has its own government and capital, Antananarivo.']),
    A(4, ['Hoekom kan ’n rivier ’n goeie grens tussen lande wees?', 'Why can a river make a good border between countries?'], ['Dit is maklik om te sien en te herken', 'It is easy to see and recognise'], [['Dit verander nooit van plek nie', 'It never changes its place'], ['Dit is altyd so droog dat mense daaroor kan loop', 'It is always so dry that people can walk across it'], ['Dit het altyd hoë mure om hom', 'It always has high walls around it']], ['Riviere en berge word dikwels as grense gebruik.', 'Rivers and mountains are often used as borders.']),
    A(5, ['’n Handelaar in Gaborone wil goedere uit Asië kry. Watter roete is waarskynlik?', 'A trader in Gaborone wants to get goods from Asia. Which route is likely?'], ['Per skip na Durban, dan per pad of spoor', 'By ship to Durban, then by road or rail'], [['Per skip direk tot in die hawe van Gaborone self', 'By ship straight into the harbour of Gaborone itself'], ['Per skip met die Nyl af', 'By ship down the Nile'], ['Met ’n trein oor die Atlantiese Oseaan', 'By train across the Atlantic Ocean']], ['Botswana het geen hawe nie, so goedere gaan deur ’n buurland.', 'Botswana has no port, so goods go through a neighbouring country.']),
    A(5, ['Hoekom sou ’n landomsluite land dit dalk moeiliker vind om ryk te word as ’n kusland?', 'Why might a landlocked country find it harder to grow rich than a coastal country?'], ['Dit hang van bure se hawens af en betaal vir vervoer', 'It depends on neighbours’ ports and pays for transport'], [['Dit kry nooit reën nie, so niks kan daar groei nie', 'It never gets any rain, so nothing can grow there'], ['Dit het geen mense wat goedere kan koop of verkoop nie', 'It has no people to buy or sell goods at all'], ['Dit kan nie ’n eie regering hê nie, net ’n raad', 'It cannot have a government of its own, only a council']], ['Hoër vervoerkoste maak goedere duurder.', 'Higher transport costs make goods more expensive.']),
    A(5, ['Watter paar bestaan uit twee landomsluite lande?', 'Which pair consists of two landlocked countries?'], ['Zambië en Malawi', 'Zambia and Malawi'], [['Kenia en Zambië, albei met kuslyne', 'Kenya and Zambia, both with coastlines'], ['Botswana en Namibië, albei aan die Atlantiese kus', 'Botswana and Namibia, both on the Atlantic coast'], ['Lesotho en Mosambiek, albei aan die see', 'Lesotho and Mozambique, both on the sea']], ['Zambië en Malawi het albei geen kus nie.', 'Zambia and Malawi both have no coast.']),
  ],
};

// ───────────────────────── unit 31: world records in the atlas ─────────────────────────
const u31: Unit = {
  id: 'geo-world-records',
  title: B('Wêreldrekords in die atlas: berge, riviere, oseane en lande', 'World records in the atlas: mountains, rivers, oceans and countries'),
  blurb: B('Die hoogste berg, die langste rivier en die grootste woestyn: weet jy waar hulle lê?', 'The highest mountain, the longest river and the biggest desert: do you know where they are?'),
  pic: 'world-map',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 1, subject: 'Social Sciences', topic: 'Geography: Map skills, focus World (atlas: world records, locating places in the news)' }],
  pages: [
    {
      title: B('Hoë berge en lang riviere', 'High mountains and long rivers'),
      pic: 'snow-capped-mountain',
      diagram: {
        svg:
          `<rect width="400" height="300" fill="#d6ecf8"/>` +
          PO('13,30 22,20 44,22 67,22 94,19 109,26 131,41 138,56 126,68 116,81 110,94 111,105 107,96 100,98 92,104 92,117 102,122 108,133 113,137 104,128 94,122 83,115 78,107 76,96 70,93 64,81 62,63 50,44 33,41 17,41', '#f6e7c1') +
          PO('139,41 151,41 176,22 178,4 150,0 131,4 122,11', '#f0f0f0') +
          PO('111,137 120,130 131,133 144,152 161,163 157,179 147,200 136,216 128,229 124,248 120,250 118,235 120,207 122,185 111,161 110,152', '#f6e7c1') +
          PO('189,85 190,72 199,65 194,63 204,56 209,50 211,44 206,37 217,26 231,20 244,28 244,48 244,67 231,76 227,83 217,81 213,70 209,70 203,74 198,83', '#f6e7c1') +
          PO('244,28 267,22 289,17 317,9 356,19 389,24 400,31 378,44 358,56 356,68 344,87 336,96 334,111 320,115 317,133 311,148 316,150 309,137 309,122 302,111 289,124 286,137 281,118 276,107 263,105 258,100 253,96 262,102 264,111 258,122 248,128 243,113 239,98 240,83 231,76 244,67', '#f6e7c1') +
          PO('181,113 189,96 194,85 211,83 212,91 228,93 236,94 239,100 248,130 257,131 244,161 244,179 239,196 236,205 230,215 222,216 220,211 213,183 214,167 210,154 210,144 191,144 183,131 181,124', '#f6e7c1') +
          PO('327,192 336,185 344,174 352,174 358,172 362,187 370,200 367,220 356,222 346,209 329,216 327,202', '#f6e7c1') +
          `<path d="M232 110 Q238 95 240 80" stroke="#1976d2" stroke-width="3" fill="none"/>` +
          `<path d="M148 154 Q135 158 120 158" stroke="#1976d2" stroke-width="3" fill="none"/>` +
          `<path d="M295 112 Q312 102 325 100" stroke="#1976d2" stroke-width="3" fill="none"/>` +
          PO('292,104 297,92 302,104', '#9e9e9e') +
          `<rect x="206" y="104" width="30" height="14" rx="6" fill="#ffe082" opacity="0.8"/>` +
          `<rect x="270" y="30" width="50" height="22" rx="8" fill="#2e7d32" opacity="0.55"/>`,
        parts: [
          { id: 'everest', x: 297, y: 98, name: B('Mount Everest', 'Mount Everest'), info: B('Die hoogste berg op aarde: ongeveer 8 849 m bo seespieël, in die Himalaja (Nepal en China).', 'The highest mountain on Earth: about 8 849 m above sea level, in the Himalayas (Nepal and China).') },
          { id: 'nile', x: 238, y: 88, name: B('Nylrivier', 'Nile River'), info: B('Een van die langste riviere: ongeveer 6 650 km, noordwaarts deur Afrika na die Middellandse See.', 'One of the longest rivers: about 6 650 km, flowing north through Africa to the Mediterranean Sea.') },
          { id: 'amazon', x: 135, y: 158, name: B('Amasonerivier', 'Amazon River'), info: B('Ongeveer 6 400 km lank en die rivier met die meeste water. Dit vloei deur die Amasone-reënwoud.', 'About 6 400 km long and the river with the most water. It flows through the Amazon rainforest.') },
          { id: 'yangtze', x: 322, y: 100, name: B('Yangtze', 'Yangtze'), info: B('Die derde langste rivier, ongeveer 6 300 km lank, in China.', 'The third longest river, about 6 300 km long, in China.') },
          { id: 'sahara', x: 221, y: 111, name: B('Sahara', 'Sahara'), info: B('Die grootste warm woestyn: ongeveer 9 miljoen km² groot, in Noord-Afrika.', 'The biggest hot desert: about 9 million km² in size, in North Africa.') },
          { id: 'taiga', x: 295, y: 41, name: B('Taiga (naaldwoud)', 'Taiga (conifer forest)'), info: B('Die grootste woudgebied op aarde, veral in Rusland en Kanada.', 'The biggest forest area on Earth, mainly in Russia and Canada.') },
          { id: 'pacific', x: 40, y: 210, name: B('Stille Oseaan', 'Pacific Ocean'), info: B('Die grootste en diepste oseaan, ongeveer 165 miljoen km².', 'The biggest and deepest ocean, about 165 million km².') },
        ],
      },
      text: B(
        'Ons gebruik ’n atlas om rekords te vind. Die hoogste berg ter wêreld is Mount Everest (ongeveer 8 849 m). Die tweede is K2 (8 611 m), en die derde Kangchenjunga (8 586 m). Almal lê in Asië. Afrika se hoogste berg is Kilimanjaro (5 895 m).\n\nDie drie langste riviere is die Nyl (ongeveer 6 650 km) in Afrika, die Amasone (ongeveer 6 400 km) in Suid-Amerika en die Yangtze (ongeveer 6 300 km) in China. Hulle lengtes word verskillend gemeet, daarom verskil boeke effens.',
        'We use an atlas to find records. The highest mountain in the world is Mount Everest (about 8 849 m). The second is K2 (8 611 m), and the third Kangchenjunga (8 586 m). All lie in Asia. Africa’s highest mountain is Kilimanjaro (5 895 m).\n\nThe three longest rivers are the Nile (about 6 650 km) in Africa, the Amazon (about 6 400 km) in South America and the Yangtze (about 6 300 km) in China. Their lengths are measured in different ways, so books differ a little.',
      ),
    },
    {
      title: B('Oseane en woestyne', 'Oceans and deserts'),
      pic: 'desert',
      text: B(
        'Die wêreld het een groot see, wat in vyf oseane verdeel word. Die grootste is die Stille Oseaan (ongeveer 165 miljoen km²), dan die Atlantiese Oseaan (ongeveer 106 miljoen km²) en die Indiese Oseaan (ongeveer 70 miljoen km²). Die Stille Oseaan is ook die diepste: die Marianetrog is byna 11 000 m diep.\n\nDie grootste woestyne is die ysige Antarktika en die Arktiese gebied. Die grootste warm woestyn is die Sahara (ongeveer 9 miljoen km²), gevolg deur die Arabiese Woestyn. Die Gobi in Asië is ’n koue woestyn.',
        'The world has one great sea, divided into five oceans. The biggest is the Pacific Ocean (about 165 million km²), then the Atlantic Ocean (about 106 million km²) and the Indian Ocean (about 70 million km²). The Pacific is also the deepest: the Mariana Trench is almost 11 000 m deep.\n\nThe biggest deserts are icy Antarctica and the Arctic region. The biggest hot desert is the Sahara (about 9 million km²), followed by the Arabian Desert. The Gobi in Asia is a cold desert.',
      ),
    },
    {
      title: B('Woude, lande en stede', 'Forests, countries and cities'),
      pic: 'evergreen-tree',
      text: B(
        'Die grootste woudgebied is die taiga, ’n gordel van naaldbome oor Rusland, Kanada en Skandinawië. Die grootste reënwoud is die Amasone-reënwoud in Brasilië en bure. Die Kongo-reënwoud in Afrika is die tweede grootste.\n\nDie grootste land volgens oppervlakte is Rusland (ongeveer 17 miljoen km²), dan Kanada. China en die VSA is amper ewe groot, gevolg deur Brasilië en Australië. Die kleinste land is Vatikaanstad.\n\nDie meeste van die wêreld se grootste stede, soos Tokio, Delhi en Sjanghai, lê in Asië. Hul presiese bevolking hang af van hoe die grense getrek word.',
        'The biggest forest area is the taiga, a belt of conifer trees across Russia, Canada and Scandinavia. The biggest rainforest is the Amazon rainforest in Brazil and its neighbours. The Congo rainforest in Africa is the second biggest.\n\nThe biggest country by area is Russia (about 17 million km²), then Canada. China and the USA are nearly equal, followed by Brazil and Australia. The smallest country is Vatican City.\n\nMost of the world’s biggest cities, such as Tokyo, Delhi and Shanghai, lie in Asia. Their exact populations depend on how the borders are drawn.',
      ),
    },
    {
      title: B('Rekords opsoek en plekke in die nuus vind', 'Looking up records and finding places in the news'),
      pic: 'magnifying-glass-tilted-left',
      text: B(
        'Om ’n plek in die nuus op ’n kaart te vind: 1) soek die naam in die indeks agter in die atlas; 2) lees die bladsynommer en die ruitverwysing, soos D3; 3) gaan na die kaart en vind die blok; 4) sê in watter land, vasteland en halfrond die plek lê, en wat naby is.\n\nRekords verander met nuwe metings, so kyk altyd na die jaar van die atlas. Lees ook die eenhede: m, km, km², miljoen. ’n Skaal en ’n sleutel op die kaart help jou om getalle reg te lees.',
        'To find a place from the news on a map: 1) look up the name in the index at the back of the atlas; 2) read the page number and the grid reference, such as D3; 3) go to the map and find the block; 4) say in which country, continent and hemisphere the place lies, and what is near it.\n\nRecords change with new measurements, so always look at the year of the atlas. Also read the units: m, km, km², million. A scale and a key on the map help you to read the numbers correctly.',
      ),
    },
  ],
  asks: [
    A(1, ['Watter berg is die hoogste ter wêreld?', 'Which mountain is the highest in the world?'], ['Mount Everest', 'Mount Everest'], [['Kilimanjaro', 'Kilimanjaro'], ['Mont Blanc', 'Mont Blanc'], ['Tafelberg', 'Table Mountain']], ['Everest is ongeveer 8 849 m hoog.', 'Everest is about 8 849 m high.']),
    A(1, ['Watter oseaan is die grootste?', 'Which ocean is the biggest?'], ['Die Stille Oseaan', 'The Pacific Ocean'], [['Die Atlantiese Oseaan', 'The Atlantic Ocean'], ['Die Indiese Oseaan', 'The Indian Ocean'], ['Die Arktiese Oseaan', 'The Arctic Ocean']], ['Dit is groter as al die land saam.', 'It is bigger than all the land together.']),
    A(1, ['Watter land is die grootste volgens oppervlakte?', 'Which country is the biggest by area?'], ['Rusland', 'Russia'], [['Suid-Afrika', 'South Africa'], ['Australië', 'Australia'], ['Brasilië', 'Brazil']], ['Rusland is ongeveer 17 miljoen km².', 'Russia is about 17 million km².']),
    A(1, ['Wat is die grootste warm woestyn?', 'What is the biggest hot desert?'], ['Die Sahara', 'The Sahara'], [['Die Namib', 'The Namib'], ['Die Kalahari', 'The Kalahari'], ['Die Gobi', 'The Gobi']], ['Die Sahara is ongeveer 9 miljoen km².', 'The Sahara is about 9 million km².']),
    A(2, ['Watter drie berge is die hoogste in die wêreld?', 'Which three mountains are the highest in the world?'], ['Everest, K2 en Kangchenjunga', 'Everest, K2 and Kangchenjunga'], [['Kilimanjaro, Everest en Aconcagua', 'Kilimanjaro, Everest and Aconcagua'], ['Mont Blanc, K2 en Elbrus', 'Mont Blanc, K2 and Elbrus'], ['Aconcagua, Kilimanjaro en Denali', 'Aconcagua, Kilimanjaro and Denali']], ['Al drie lê in Asië.', 'All three lie in Asia.']),
    A(2, ['Watter drie riviere is die langste?', 'Which three rivers are the longest?'], ['Nyl, Amasone en Yangtze', 'Nile, Amazon and Yangtze'], [['Nyl, Kongo en Zambezi', 'Nile, Congo and Zambezi'], ['Amasone, Donau en Ganges', 'Amazon, Danube and Ganges'], ['Yangtze, Rhône en Limpopo', 'Yangtze, Rhône and Limpopo']], ['Hulle is onderskeidelik in Afrika, Suid-Amerika en China.', 'They are in Africa, South America and China respectively.']),
    A(2, ['Wat is Afrika se hoogste berg?', 'What is Africa’s highest mountain?'], ['Kilimanjaro', 'Kilimanjaro'], [['Mount Kenya', 'Mount Kenya'], ['Thabana Ntlenyana', 'Thabana Ntlenyana'], ['Mount Everest', 'Mount Everest']], ['Kilimanjaro is 5 895 m en lê in Tanzanië.', 'Kilimanjaro is 5 895 m and lies in Tanzania.']),
    A(2, ['Watter oseaan is die tweede grootste?', 'Which ocean is the second biggest?'], ['Die Atlantiese Oseaan', 'The Atlantic Ocean'], [['Die Stille Oseaan', 'The Pacific Ocean'], ['Die Indiese Oseaan', 'The Indian Ocean'], ['Die Suidelike Oseaan', 'The Southern Ocean']], ['Stille Oseaan, Atlantiese en dan Indiese Oseaan.', 'Pacific, then Atlantic, then Indian.']),
    A(2, ['Wat is die kleinste land ter wêreld?', 'What is the smallest country in the world?'], ['Vatikaanstad', 'Vatican City'], [['Liechtenstein', 'Liechtenstein'], ['Monaco', 'Monaco'], ['Eswatini', 'Eswatini']], ['Vatikaanstad is minder as een vierkante kilometer.', 'Vatican City is less than one square kilometre.']),
    A(2, ['Hoekom is die Gobi nie die grootste warm woestyn nie?', 'Why is the Gobi not the biggest hot desert?'], ['Die Gobi is ’n koue woestyn', 'The Gobi is a cold desert'], [['Die Gobi is ’n bos', 'The Gobi is a forest'], ['Die Gobi is kleiner as ’n dorp', 'The Gobi is smaller than a town'], ['Die Gobi lê in Suid-Afrika', 'The Gobi lies in South Africa']], ['Dit het koue winters, anders as die Sahara.', 'It has cold winters, unlike the Sahara.']),
    A(3, ['Hoekom verskil boeke effens oor die lengte van die Nyl en Amasone?', 'Why do books differ slightly about the length of the Nile and the Amazon?'], ['Rivierlengtes word op verskillende maniere gemeet', 'River lengths are measured in different ways'], [['Die riviere verander elke dag van naam', 'The rivers change their name every day'], ['Niemand het hulle ooit gesien nie', 'Nobody has ever seen them'], ['Boeke wil mense met opset verwar sodat meer verkoop word', 'Books want to confuse people on purpose to sell more copies']], ['Waar die bron en mond is, kan met metings verskil.', 'Where the source and mouth are can differ with measurements.']),
    A(3, ['Wat is die verskil tussen die taiga en die Amasone-reënwoud?', 'What is the difference between the taiga and the Amazon rainforest?'], ['Taiga: koue naaldwoud; Amasone: warm, nat reënwoud', 'Taiga: cold conifer forest; Amazon: hot, wet rainforest'], [['Taiga is ’n woestyn; die Amasone is ’n berg', 'The taiga is a desert; the Amazon is a mountain'], ['Albei is koue naaldwoude wat net in Kanada en Rusland voorkom', 'Both are cold conifer forests found only in Canada'], ['Die taiga is ’n woud in die noorde van Suid-Afrika', 'The taiga is a forest in the north of South Africa']], ['Klimaat bepaal watter bome groei.', 'Climate decides which trees grow.']),
    A(3, ['Wat is die diepste deel van die oseane?', 'What is the deepest part of the oceans?'], ['Die Marianetrog in die Stille Oseaan', 'The Mariana Trench in the Pacific Ocean'], [['Die Indiese Oseaan se oppervlak', 'The surface of the Indian Ocean'], ['Die Kaap se kus by Kaappunt', 'The coast of the Cape, near Cape Point'], ['Die groot dam van die Atlantiese Oseaan by Kaapstad', 'The great dam of the Atlantic Ocean at Cape Town']], ['Dit is byna 11 000 m diep.', 'It is almost 11 000 m deep.']),
    A(3, ['In watter vasteland lê die meeste van die wêreld se grootste stede?', 'On which continent do most of the world’s biggest cities lie?'], ['Asië', 'Asia'], [['Antarktika', 'Antarctica'], ['Australië', 'Australia'], ['Europa', 'Europe']], ['Tokio, Delhi en Sjanghai is almal in Asië.', 'Tokyo, Delhi and Shanghai are all in Asia.']),
    A(3, ['In ’n atlas se indeks staan “Pretoria, 45, C4”. Wat beteken C4?', 'In an atlas index it says “Pretoria, 45, C4”. What does C4 mean?'], ['Die ruitverwysing op bladsy 45', 'The grid reference on page 45'], [['Die getal inwoners van Pretoria', 'The number of inhabitants of Pretoria'], ['Die hoogte bo seespieël', 'The height above sea level'], ['Die jaar waarin die stad gestig is', 'The year in which the city was founded']], ['Die indeks gee bladsy en blok.', 'The index gives page and block.']),
    A(3, ['Watter twee rekords lê albei in Asië?', 'Which two records both lie in Asia?'], ['Mount Everest en die Yangtze', 'Mount Everest and the Yangtze'], [['Mount Everest en die Amasone', 'Mount Everest and the Amazon'], ['Kilimanjaro en die Yangtze', 'Kilimanjaro and the Yangtze'], ['Die Sahara en die Amasone', 'The Sahara and the Amazon']], ['Everest en die Yangtze is albei in Asië.', 'Everest and the Yangtze are both in Asia.']),
    A(4, ['Watter berg is die hoogste, Everest (8 849 m) of Kilimanjaro (5 895 m), en hoeveel meter verskil hulle?', 'Which mountain is higher, Everest (8 849 m) or Kilimanjaro (5 895 m), and by how many metres do they differ?'], ['Everest; 2 954 m', 'Everest; 2 954 m'], [['Kilimanjaro; 2 954 m', 'Kilimanjaro; 2 954 m'], ['Everest; 3 954 m', 'Everest; 3 954 m'], ['Everest; 14 744 m', 'Everest; 14 744 m']], ['8 849 − 5 895 = 2 954.', '8 849 − 5 895 = 2 954.']),
    A(4, ['Die Stille Oseaan is ongeveer 165 miljoen km² en die Indiese ongeveer 70 miljoen km². Hoeveel groter is die Stille Oseaan ongeveer?', 'The Pacific is about 165 million km² and the Indian about 70 million km². About how much bigger is the Pacific?'], ['Ongeveer 95 miljoen km²', 'About 95 million km²'], [['Ongeveer 35 miljoen km²', 'About 35 million km²'], ['Ongeveer 235 miljoen km²', 'About 235 million km²'], ['Ongeveer 9,5 miljoen km²', 'About 9,5 million km²']], ['165 − 70 = 95.', '165 − 70 = 95.']),
    A(4, ['Die Nyl is ongeveer 6 650 km en die Yangtze ongeveer 6 300 km. Hoeveel langer is die Nyl?', 'The Nile is about 6 650 km and the Yangtze about 6 300 km. How much longer is the Nile?'], ['Ongeveer 350 km', 'About 350 km'], [['Ongeveer 35 km', 'About 35 km'], ['Ongeveer 3 500 km', 'About 3 500 km'], ['Ongeveer 12 950 km', 'About 12 950 km']], ['6 650 − 6 300 = 350.', '6 650 − 6 300 = 350.']),
    A(4, ['Hoekom is dit goed om die jaar van die atlas te kyk?', 'Why is it a good idea to check the year of the atlas?'], ['Rekords en bevolkings verander met nuwe metings', 'Records and populations change with new measurements'], [['Die berge verskuif elke jaar baie kilometer ver', 'The mountains move many kilometres every single year'], ['Die oseane verdwyn stadig elke enkele jaar', 'The oceans slowly disappear every single year'], ['Ou atlasse is nooit oor enigiets korrek nie', 'Old atlases are never correct about anything at all']], ['Nuwe data kan ouer syfers vervang.', 'New data can replace older figures.']),
    A(4, ['“Rusland is die grootste land, dus het dit die meeste mense.” Hoekom is dit nie noodwendig waar nie?', '“Russia is the biggest country, so it has the most people.” Why is this not necessarily true?'], ['Groot lande kan min mense hê', 'Big countries can have few people'], [['Rusland is eintlik een van die kleinste lande', 'Russia is actually one of the smallest countries'], ['Lande het geen mense nie, net land en riviere', 'Countries do not have people, only land and rivers'], ['Grootte hang van die aantal skole af', 'Size depends on the number of schools']], ['Baie van Rusland is yskoue taiga met min mense.', 'Much of Russia is icy taiga with few people.']),
    A(5, ['Op ’n kaart is Kilimanjaro, Mount Kenya en Thabana Ntlenyana aangedui. Watter is die hoogste, volgens die les en bekende feite?', 'On a map Kilimanjaro, Mount Kenya and Thabana Ntlenyana are shown. Which is highest, according to the lesson and known facts?'], ['Kilimanjaro, 5 895 m', 'Kilimanjaro, 5 895 m'], [['Mount Kenya, 5 895 m', 'Mount Kenya, 5 895 m'], ['Thabana Ntlenyana, 5 895 m', 'Thabana Ntlenyana, 5 895 m'], ['Almal is ewe hoog', 'All are equally high']], ['Kilimanjaro is Afrika se hoogste berg.', 'Kilimanjaro is Africa’s highest mountain.']),
    A(5, ['’n Berig sê ’n skip het in die Stille Oseaan gesink. Watter inligting kan jy in die atlas gebruik om die area te beskryf?', 'A news report says a ship sank in the Pacific Ocean. Which information from the atlas can you use to describe the area?'], ['Die ligging, die oseaan se diepte en nabygeleë lande', 'The position, the ocean’s depth and nearby countries'], [['Net die skip se naam en die naam van sy kaptein', 'Only the name of the ship and the name of its captain'], ['Slegs die weer in Pretoria op die dag toe dit gesink het', 'Only the weather in Pretoria on the day it sank'], ['Niks, ’n atlas help nie met sulke plekke nie', 'Nothing, an atlas cannot help with places like that']], ['’n Atlas wys ligging, dieptes en nabygeleë plekke.', 'An atlas shows position, depths and nearby places.']),
    A(5, ['Waarom is dit nie redelik om te sê “die Amasone is die langste rivier” sonder om meer te sê nie?', 'Why is it not fair to say “the Amazon is the longest river” without saying more?'], ['Dit hang af van hoe die lengte gemeet word', 'It depends on how the length is measured'], [['Die Amasone is eintlik nie ’n rivier nie, maar ’n lang meer', 'The Amazon is not really a river but a long lake'], ['Die Nyl bestaan nie meer nie, dit het lank gelede opgedroog', 'The Nile no longer exists, it dried up long ago'], ['Lengte maak nie saak vir riviere nie', 'Length does not matter for rivers']], ['Daarom sê atlasse “ongeveer” en gee die bron.', 'That is why atlases say “about” and give the source.']),
  ],
};

// ───────────────────────── unit 32: reading weather graphs and the weather diary ─────────────────────────
// monthly rainfall (mm, rounded long-term averages) for the bar graphs
const CT = [15, 17, 20, 41, 69, 93, 82, 77, 40, 30, 25, 17];
const JHB = [125, 90, 80, 50, 12, 8, 7, 6, 25, 70, 100, 105];
const bars = (data: number[], base: number, color: string) => data.map((v, i) => `<rect x="${52 + i * 26}" y="${base - Math.round(v * 0.6)}" width="16" height="${Math.round(v * 0.6)}" fill="${color}" stroke="#333" stroke-width="1.5"/>`).join('');
const JT = [20, 20, 19, 16, 13, 10, 10, 13, 16, 18, 19, 20];
const jline = JT.map((t, i) => `${52 + i * 26},${250 - t * 8}`).join(' ');
const DIARY = [24, 26, 27, 25, 22, 21, 23, 25, 28, 29, 27, 24, 22, 23];
const dline = DIARY.map((t, i) => `${40 + i * 25},${250 - (t - 15) * 14}`).join(' ');

const u32: Unit = {
  id: 'geo-weather-graphs',
  title: B('Weergrafieke lees: reën, temperatuur en jou weerdagboek', 'Reading weather graphs: rain, temperature and your weather diary'),
  blurb: B('Wanneer reën dit in Kaapstad en wanneer in Johannesburg? ’n Grafiek vertel dit in een oogopslag.', 'When does it rain in Cape Town and when in Johannesburg? A graph tells you at a glance.'),
  pic: 'bar-chart',
  ages: ['9-11'],
  caps: [{ grade: 5, term: 3, subject: 'Social Sciences', topic: 'Geography: Weather, climate and vegetation of South Africa (rainfall patterns, graphs, recording the weather)' }],
  pages: [
    {
      title: B('Reënval in ’n staafgrafiek', 'Rainfall in a bar graph'),
      pic: 'umbrella-with-rain-drops',
      diagram: {
        svg:
          `<rect width="400" height="300" fill="#fffdf5"/>` +
          `<path d="M44 20 V130 H368 M44 160 V270 H368" stroke="#333" stroke-width="2" fill="none"/>` +
          `<path d="M44 94 H368 M44 58 H368 M44 244 H368 M44 208 H368" stroke="#ddd" stroke-width="1"/>` +
          bars(CT, 130, '#64b5f6') + bars(JHB, 270, '#ffb74d'),
        parts: [
          { id: 'ct-peak', x: 185, y: 78, name: B('Kaapstad: Junie', 'Cape Town: June'), info: B('Die nattigste maand in Kaapstad, ongeveer 93 mm. Kaapstad kry winterreën.', 'The wettest month in Cape Town, about 93 mm. Cape Town gets winter rain.') },
          { id: 'ct-dry', x: 60, y: 118, name: B('Kaapstad: Januarie', 'Cape Town: January'), info: B('Net ongeveer 15 mm. Somer is droog in Kaapstad.', 'Only about 15 mm. Summer is dry in Cape Town.') },
          { id: 'jb-peak', x: 60, y: 202, name: B('Johannesburg: Januarie', 'Johannesburg: January'), info: B('Ongeveer 125 mm. Johannesburg kry somerreën, dikwels as middagonweer.', 'About 125 mm. Johannesburg gets summer rain, often as afternoon thunderstorms.') },
          { id: 'jb-dry', x: 215, y: 262, name: B('Johannesburg: Julie', 'Johannesburg: July'), info: B('Net ongeveer 7 mm. Winter is baie droog in Johannesburg.', 'Only about 7 mm. Winter is very dry in Johannesburg.') },
          { id: 'axis', x: 346, y: 140, name: B('Die maande', 'The months'), info: B('Onder is die maande Januarie tot Desember van links na regs. Die hoogte van elke staaf wys die reën in millimeter.', 'Along the bottom are the months January to December from left to right. The height of each bar shows the rain in millimetres.') },
        ],
      },
      text: B(
        'In ’n staafgrafiek wys die hoogte van elke staaf ’n getal. Hier is die gemiddelde reën per maand, in millimeter (mm). Bo is Kaapstad, onder Johannesburg. Die maande loop van Januarie links tot Desember regs.\n\nSoek eers die titel, die eenhede en die asse. Kyk dan na die hoogste en laagste staaf. Kaapstad se grootste staafies is in Mei tot Augustus: winterreën. Johannesburg se grootste staafies is van November tot Maart: somerreën. Johannesburg kry gemiddeld ongeveer 680 mm per jaar, Kaapstad ongeveer 525 mm.',
        'In a bar graph the height of each bar shows a number. Here is the average rain per month, in millimetres (mm). Cape Town is at the top, Johannesburg below. The months run from January on the left to December on the right.\n\nFirst find the title, the units and the axes. Then look at the highest and lowest bar. Cape Town’s tallest bars are from May to August: winter rain. Johannesburg’s tallest bars are from November to March: summer rain. Johannesburg gets about 680 mm a year on average, Cape Town about 525 mm.',
      ),
      fun: B('Die syfers op die grafiek is afgerond. Hulle is gemiddeldes oor baie jare, so ’n spesifieke jaar kan baie meer of minder wees.', 'The numbers on the graph are rounded. They are averages over many years, so a particular year can be much wetter or drier.'),
    },
    {
      title: B('Somer-, winter- en heeljaarreën', 'Summer, winter and all-year rain'),
      pic: 'cloud-with-rain',
      text: B(
        'Reënvalpatrone is op staafgrafieke maklik te sien. Die meeste van Suid-Afrika kry somerreën (Oktober tot Maart), soos Johannesburg. Die suidwestelike Wes-Kaap kry winterreën (Mei tot Augustus), soos Kaapstad. Die suidkus, soos die Tuinroete, kry reën die hele jaar.\n\nDurban, aan die oostekus, kry die meeste reën in die somer, maar ook in die winter bietjie reën: ongeveer 940 mm per jaar. Dit is warm en vogtig. Binne ’n pad kan die patroon dus verskil, selfs al is dit dieselfde land.',
        'Rainfall patterns are easy to see on bar graphs. Most of South Africa gets summer rain (October to March), like Johannesburg. The south-western Western Cape gets winter rain (May to August), like Cape Town. The south coast, such as the Garden Route, gets rain all year.\n\nDurban, on the east coast, gets most of its rain in summer, but some rain in winter too: about 940 mm a year. It is warm and humid. So the pattern can differ within one country.',
      ),
    },
    {
      title: B('Temperatuur in ’n lyngrafiek', 'Temperature in a line graph'),
      pic: 'thermometer',
      diagram: {
        svg:
          `<rect width="400" height="300" fill="#fffdf5"/>` +
          `<path d="M44 40 V250 H368" stroke="#333" stroke-width="2" fill="none"/>` +
          `<path d="M44 210 H368 M44 170 H368 M44 130 H368 M44 90 H368" stroke="#ddd" stroke-width="1"/>` +
          `<polyline points="${jline}" fill="none" stroke="#e53935" stroke-width="3" stroke-linejoin="round"/>` +
          JT.map((t, i) => P(52 + i * 26, 250 - t * 8, 4, '#e53935')).join(''),
        parts: [
          { id: 'hot', x: 52, y: 90, name: B('Januarie: 20 °C', 'January: 20 °C'), info: B('Die warmste maand van die jaar: die gemiddelde temperatuur in Johannesburg is ongeveer 20 °C.', 'The warmest month of the year: the average temperature in Johannesburg is about 20 °C.') },
          { id: 'cold', x: 182, y: 170, name: B('Junie en Julie: 10 °C', 'June and July: 10 °C'), info: B('Die koudste maande: ongeveer 10 °C. In die winter kan dit snags vries.', 'The coldest months: about 10 °C. In winter it can freeze at night.') },
          { id: 'fall', x: 130, y: 122, name: B('April: afkoel', 'April: cooling'), info: B('Die lyn daal van 20 °C in Februarie na ongeveer 16 °C in April: dit word koeler.', 'The line drops from 20 °C in February to about 16 °C in April: it is getting cooler.') },
          { id: 'rise', x: 260, y: 122, name: B('September: opwarm', 'September: warming up'), info: B('Die lyn styg weer, van ongeveer 13 °C in Augustus na 16 °C in September.', 'The line rises again, from about 13 °C in August to 16 °C in September.') },
          { id: 'axis', x: 344, y: 238, name: B('Die asse', 'The axes'), info: B('Onder is die maande, aan die kant die temperatuur in graad Celsius (°C).', 'The months run along the bottom, the temperature in degrees Celsius (°C) up the side.') },
        ],
      },
      text: B(
        'Vir temperatuur gebruik ons gewoonlik ’n lyngrafiek. Elke punt wys ’n maand se gemiddelde temperatuur, en die lyn wat die punte verbind wys die verandering oor die jaar. As die lyn styg, word dit warmer; as dit daal, koeler.\n\nHierdie lyngrafiek wys Johannesburg se gemiddelde temperatuur. Die warmste maande is Desember tot Februarie (ongeveer 20 °C) en die koudste Junie en Julie (ongeveer 10 °C). Die verskil tussen die warmste en koudste, die temperatuurreeks, is dus ongeveer 10 °C.',
        'For temperature we usually use a line graph. Each point shows a month’s average temperature, and the line joining the points shows the change over the year. If the line rises, it gets warmer; if it falls, cooler.\n\nThis line graph shows Johannesburg’s average temperature. The warmest months are December to February (about 20 °C) and the coldest June and July (about 10 °C). The difference between the warmest and coldest, the temperature range, is therefore about 10 °C.',
      ),
    },
    {
      title: B('Jou twee weke weerdagboek', 'Your two-week weather diary'),
      pic: 'memo',
      diagram: {
        svg:
          `<rect width="400" height="300" fill="#fffdf5"/>` +
          `<path d="M30 40 V250 H380" stroke="#333" stroke-width="2" fill="none"/>` +
          `<path d="M30 208 H380 M30 166 H380 M30 124 H380 M30 82 H380" stroke="#ddd" stroke-width="1"/>` +
          `<polyline points="${dline}" fill="none" stroke="#e53935" stroke-width="3" stroke-linejoin="round"/>` +
          DIARY.map((t, i) => P(40 + i * 25, 250 - (t - 15) * 14, 4, [4, 5, 6, 11].includes(i) ? '#1976d2' : '#e53935')).join(''),
        parts: [
          { id: 'hottest', x: 265, y: 54, name: B('Dag 10: 29 °C', 'Day 10: 29 °C'), info: B('Die warmste dag van die twee weke: 29 °C.', 'The warmest day of the two weeks: 29 °C.') },
          { id: 'coldest', x: 165, y: 166, name: B('Dag 6: 21 °C', 'Day 6: 21 °C'), info: B('Die koudste dag: 21 °C. Op die blou punte het dit gereën.', 'The coldest day: 21 °C. It rained on the blue points.') },
          { id: 'rain', x: 140, y: 152, name: B('Dae 5 tot 7: reën', 'Days 5 to 7: rain'), info: B('Dit het drie dae agtereen gereën (12 mm, 8 mm en 2 mm) en die temperatuur het gedaal.', 'It rained on three days in a row (12 mm, 8 mm and 2 mm) and the temperature dropped.') },
          { id: 'rain12', x: 315, y: 124, name: B('Dag 12: reën', 'Day 12: rain'), info: B('Nog ’n reëndag: 5 mm. Altesaam het dit 4 dae gereën.', 'Another rainy day: 5 mm. Altogether it rained on 4 days.') },
          { id: 'x', x: 365, y: 240, name: B('Dae 1 tot 14', 'Days 1 to 14'), info: B('Die twee weke van waarneming. Skryf elke dag op dieselfde tyd die temperatuur neer.', 'The two weeks of observation. Write down the temperature each day at the same time.') },
        ],
      },
      text: B(
        'Vir die weerprojek meet jy twee weke lank elke dag op dieselfde tyd die temperatuur en reën. Voorbeeld van die middagtemperatuur in °C: 24, 26, 27, 25, 22, 21, 23, 25, 28, 29, 27, 24, 22, 23. Dit het op dae 5, 6, 7 en 12 gereën: 12, 8, 2 en 5 mm.\n\nDie warmste dag was 29 °C en die koudste 21 °C: ’n verskil van 8 °C. Die gemiddelde is 346 ÷ 14 ≈ 24,7 °C. Die totale reën was 12 + 8 + 2 + 5 = 27 mm.',
        'For the weather project you measure temperature and rain at the same time every day for two weeks. Example afternoon temperatures in °C: 24, 26, 27, 25, 22, 21, 23, 25, 28, 29, 27, 24, 22, 23. It rained on days 5, 6, 7 and 12: 12, 8, 2 and 5 mm.\n\nThe warmest day was 29 °C and the coldest 21 °C: a difference of 8 °C. The average is 346 ÷ 14 ≈ 24,7 °C. The total rain was 12 + 8 + 2 + 5 = 27 mm.',
      ),
    },
    {
      title: B('Watter grafiek pas die beste?', 'Which graph fits best?'),
      pic: 'chart-increasing',
      text: B(
        'Kies die grafiek volgens wat jy wil wys. Vir reën per maand of dag gebruik ons ’n staafgrafiek: staafies wys hoeveel. Vir temperatuur oor tyd gebruik ons ’n lyngrafiek: die lyn wys die verloop. Vir hoeveel dae daar son, wolke of reën was, kan jy ’n prentgrafiek of ’n tabel gebruik.\n\nEen goeie grafiek het altyd ’n titel, byskrifte vir die asse, eenhede (mm, °C) en ’n eenvormige skaal. Dit help jou ook om die weer van twee plekke te vergelyk: kyk watter een warmer, nater of verander meer.',
        'Choose the graph according to what you want to show. For rain per month or day we use a bar graph: bars show how much. For temperature over time we use a line graph: the line shows the progress. For how many days were sunny, cloudy or rainy, you can use a pictogram or a table.\n\nA good graph always has a title, labels for the axes, units (mm, °C) and an even scale. It also helps you compare the weather of two places: see which is warmer, wetter or changes more.',
      ),
    },
  ],
  asks: [
    A(1, ['Watter eenheid word vir reën gebruik?', 'Which unit is used for rain?'], ['Millimeter (mm)', 'Millimetres (mm)'], [['Graad Celsius (°C)', 'Degrees Celsius (°C)'], ['Kilogram (kg)', 'Kilograms (kg)'], ['Liter per uur (ℓ/h)', 'Litres per hour (ℓ/h)']], ['Reën word in mm gemeet.', 'Rain is measured in mm.']),
    A(1, ['Watter grafiek wys die beste hoe temperatuur oor die jaar verander?', 'Which graph best shows how temperature changes over the year?'], ['’n Lyngrafiek', 'A line graph'], [['’n Sirkelgrafiek van maande', 'A pie chart of months'], ['’n Tabel met net een getal', 'A table with only one number'], ['’n Kaart sonder skaal', 'A map without a scale']], ['Die lyn wys styging en daling.', 'The line shows rising and falling.']),
    A(1, ['In watter maand reën dit die meeste in Johannesburg volgens die staafgrafiek?', 'In which month does it rain most in Johannesburg, according to the bar graph?'], ['Januarie', 'January'], [['Julie', 'July'], ['Junie', 'June'], ['September', 'September']], ['Januarie het die hoogste staaf, 125 mm.', 'January has the tallest bar, 125 mm.']),
    A(1, ['Watter seisoen is dit gewoonlik die nattigste in Kaapstad?', 'Which season is usually the wettest in Cape Town?'], ['In die winter', 'In winter'], [['In die somer', 'In summer'], ['In die lente', 'In spring'], ['In die herfstyd', 'In the autumn']], ['Kaapstad kry winterreën.', 'Cape Town gets winter rain.']),
    A(2, ['Hoeveel reën het Kaapstad in Junie volgens die grafiek?', 'How much rain does Cape Town get in June according to the graph?'], ['Ongeveer 93 mm', 'About 93 mm'], [['Ongeveer 9 mm', 'About 9 mm'], ['Ongeveer 125 mm', 'About 125 mm'], ['Ongeveer 17 mm', 'About 17 mm']], ['Die Junie-staaf in Kaapstad is die hoogste, ongeveer 93 mm.', 'The June bar in Cape Town is the tallest, about 93 mm.']),
    A(2, ['Watter plek kry reën in die somer: Johannesburg of Kaapstad?', 'Which place gets rain in summer: Johannesburg or Cape Town?'], ['Johannesburg', 'Johannesburg'], [['Kaapstad', 'Cape Town'], ['Albei, in dieselfde maande', 'Both, in the same months'], ['Nie een nie', 'Neither']], ['Johannesburg het somerreën; Kaapstad winterreën.', 'Johannesburg has summer rain; Cape Town winter rain.']),
    A(2, ['Wat is ’n gemiddelde?', 'What is an average?'], ['Alle waardes bymekaar, gedeel deur hoeveel daar is', 'All values added, divided by how many there are'], [['Die grootste waarde van almal, op sy eie geneem', 'The biggest value of all, taken on its own'], ['Die kleinste waarde van almal, op sy eie geneem', 'The smallest value of all, taken on its own'], ['Die verskil tussen die eerste en laaste waarde', 'The difference between the first and last value']], ['So is die gemiddelde temperatuur bereken.', 'This is how the average temperature is calculated.']),
    A(2, ['Wat is die temperatuurreeks as die warmste maand 20 °C en die koudste 10 °C is?', 'What is the temperature range if the warmest month is 20 °C and the coldest 10 °C?'], ['10 °C', '10 °C'], [['30 °C', '30 °C'], ['15 °C', '15 °C'], ['200 °C', '200 °C']], ['20 − 10 = 10.', '20 − 10 = 10.']),
    A(2, ['Watter maande is Johannesburg se koudste, volgens die lyngrafiek?', 'Which months are Johannesburg’s coldest, according to the line graph?'], ['Junie en Julie', 'June and July'], [['Desember en Januarie', 'December and January'], ['Maart en April', 'March and April'], ['September en Oktober', 'September and October']], ['Die laagste punte is Junie en Julie, ongeveer 10 °C.', 'The lowest points are June and July, about 10 °C.']),
    A(3, ['Wat sê die lys temperature 24, 26, 27, 25, 22, 21, 23, 25, 28, 29, 27, 24, 22, 23 oor die warmste dag?', 'What does the list of temperatures 24, 26, 27, 25, 22, 21, 23, 25, 28, 29, 27, 24, 22, 23 tell you about the warmest day?'], ['Dit was 29 °C, op dag 10', 'It was 29 °C, on day 10'], [['Dit was 29 °C, op dag 1 van die dagboek', 'It was 29 °C, on day 1 of the diary'], ['Dit was 21 °C, op dag 6', 'It was 21 °C, on day 6'], ['Dit was 27 °C, op dag 3', 'It was 27 °C, on day 3']], ['29 is die grootste waarde en dit is die tiende getal.', '29 is the biggest value and it is the tenth number.']),
    A(3, ['Hoeveel reëndae was daar in die dagboek (reën op dae 5, 6, 7 en 12)?', 'How many rainy days were there in the diary (rain on days 5, 6, 7 and 12)?'], ['4 dae', '4 days'], [['3 dae', '3 days'], ['12 dae', '12 days'], ['27 dae', '27 days']], ['Tel die dae waarop dit gereën het.', 'Count the days on which it rained.']),
    A(3, ['Wat is die totale reën as dit 12, 8, 2 en 5 mm gereën het?', 'What is the total rain if it rained 12, 8, 2 and 5 mm?'], ['27 mm', '27 mm'], [['7 mm', '7 mm'], ['17 mm', '17 mm'], ['37 mm', '37 mm']], ['12 + 8 + 2 + 5 = 27.', '12 + 8 + 2 + 5 = 27.']),
    A(3, ['Watter eienskap het ’n goeie grafiek altyd?', 'What does a good graph always have?'], ['’n Titel, byskrifte vir die asse en eenhede', 'A title, labels for the axes and units'], [['’n Gekleurde rand en ’n prentjie van die weer', 'A coloured border and a picture of the weather'], ['Net getalle sonder woorde', 'Only numbers without words'], ['’n Verskillende skaal vir elke staaf', 'A different scale for each bar']], ['Sonder dit kan jy nie die getalle verstaan nie.', 'Without these you cannot understand the numbers.']),
    A(3, ['Waarom reën dit in Durban ook in die winter?', 'Why does Durban also get some rain in winter?'], ['Die oostekus kry reën die hele jaar, meer in die somer', 'The east coast gets rain all year, more in summer'], [['Durban lê in die middel van die Sahara-woestyn', 'Durban lies in the middle of the Sahara desert'], ['Winter bestaan glad nie in die stad Durban nie', 'Winter does not exist at all in the city of Durban'], ['Die reën bly elke jaar op presies dieselfde dag van die jaar', 'The rain stays on exactly the same day of the year every year']], ['Dit is warm en vogtig met ’n kus se reën.', 'It is warm and humid, with coastal rain.']),
    A(2, ['Wat wys die hoogte van ’n staaf in ’n reënvalgrafiek?', 'What does the height of a bar in a rainfall graph show?'], ['Hoeveel reën, in mm, in daardie maand geval het', 'How much rain, in mm, fell in that month'], [['Die naam van die maand wat dit verteenwoordig', 'The name of the month that it represents'], ['Hoeveel dae daar in daardie maand was', 'How many days there were in that month'], ['Die temperatuur op die nattigste dag', 'The temperature on the wettest day']], ['Hoe hoër die staaf, hoe meer reën.', 'The taller the bar, the more rain.']),
    A(3, ['Kaapstad kry in Januarie ongeveer 15 mm en in Julie ongeveer 82 mm. Hoeveel meer kry Julie?', 'Cape Town gets about 15 mm in January and about 82 mm in July. How much more does July get?'], ['Ongeveer 67 mm meer', 'About 67 mm more'], [['Ongeveer 97 mm meer', 'About 97 mm more'], ['Ongeveer 82 mm meer', 'About 82 mm more'], ['Ongeveer 6,7 mm meer', 'About 6,7 mm more']], ['82 − 15 = 67.', '82 − 15 = 67.']),
    A(4, ['Die dagboek se temperature is 24, 26, 27, 25, 22, 21, 23, 25, 28, 29, 27, 24, 22, 23, met ’n som van 346. Wat is die gemiddelde, afgerond tot een desimaal?', 'The diary temperatures are 24, 26, 27, 25, 22, 21, 23, 25, 28, 29, 27, 24, 22, 23, with a sum of 346. What is the average, rounded to one decimal?'], ['24,7 °C', '24,7 °C'], [['23,7 °C', '23,7 °C'], ['25,6 °C', '25,6 °C'], ['346 °C', '346 °C']], ['346 ÷ 14 ≈ 24,7.', '346 ÷ 14 ≈ 24,7.']),
    A(4, ['Johannesburg se reën is 125, 90, 80, 50, 12, 8, 7, 6, 25, 70, 100, 105 mm. Wat is die totaal?', 'Johannesburg’s rain is 125, 90, 80, 50, 12, 8, 7, 6, 25, 70, 100, 105 mm. What is the total?'], ['678 mm', '678 mm'], [['578 mm', '578 mm'], ['687 mm', '687 mm'], ['768 mm', '768 mm']], ['Die maande tel op tot 678 mm.', 'The months add up to 678 mm.']),
    A(4, ['Johannesburg kry ongeveer 680 mm en Kaapstad ongeveer 525 mm per jaar. Hoeveel meer kry Johannesburg?', 'Johannesburg gets about 680 mm and Cape Town about 525 mm a year. How much more does Johannesburg get?'], ['Ongeveer 155 mm', 'About 155 mm'], [['Ongeveer 55 mm', 'About 55 mm'], ['Ongeveer 1 205 mm', 'About 1 205 mm'], ['Ongeveer 255 mm', 'About 255 mm']], ['680 − 525 = 155.', '680 − 525 = 155.']),
    A(4, ['Op ’n weerprojek styg die temperatuur van dag 5 tot dag 10 van 22 na 29 °C. Watter stelling is reg?', 'In a weather project the temperature rises from 22 to 29 °C between day 5 and day 10. Which statement is correct?'], ['Dit het warmer geword, met 7 °C', 'It got warmer, by 7 °C'], [['Dit het koeler geword, met 7 °C', 'It got cooler, by 7 °C'], ['Dit het warmer geword, met 51 °C', 'It got warmer, by 51 °C'], ['Niks het verander nie', 'Nothing changed']], ['29 − 22 = 7.', '29 − 22 = 7.']),
    A(4, ['Hoekom is ’n lyn beter as staafies om temperatuur oor ’n jaar te wys?', 'Why is a line better than bars for showing temperature over a year?'], ['Die lyn wys die temperatuur styg en daal', 'The line shows temperature rising and falling'], [['Staafies kan glad nie temperatuur wys nie', 'Bars are unable to show temperature at all'], ['’n Lyn gebruik altyd baie minder papier as staafies', 'A line always uses a lot less paper than bars'], ['Lyne is altyd reg en staafies altyd verkeerd', 'Lines are always right and bars always wrong']], ['Lyne wys verloop oor tyd.', 'Lines show change over time.']),
    A(5, ['Staafgrafiek A: Kaapstad pieke in Junie. Staafgrafiek B: ’n ander plek pieke in Januarie. Wat kan jy sê?', 'Bar graph A: Cape Town peaks in June. Bar graph B: another place peaks in January. What can you say?'], ['Verskillende patrone: winterreën en somerreën', 'Different patterns: winter rain and summer rain'], [['Hulle het presies dieselfde klimaat en dieselfde reën', 'They have exactly the same climate and the same rain'], ['Een van die twee het in geen maand reën nie', 'One of the two places has no rain at all in any month'], ['Die grafieke is verkeerd, want albei kan nie reg wees nie', 'The graphs are wrong because they cannot both be right']], ['Pieke in verskillende maande wys verskillende seisoene.', 'Peaks in different months show different seasons.']),
    A(5, ['’n Boer wil mielies saai, wat somerreën nodig het. Watter van die twee plekke is beter, op grond van die grafiek?', 'A farmer wants to sow maize, which needs summer rain. Which of the two places is better, based on the graph?'], ['Johannesburg, want meeste reën val in die somer', 'Johannesburg, as most rain falls in summer'], [['Kaapstad, want die meeste reën val in die winter', 'Cape Town, because most of the rain falls in winter'], ['Albei ewe goed', 'Both equally good'], ['Nie een nie, want daar is geen reën nie', 'Neither, because there is no rain']], ['Mielies groei in die somer, wanneer die reën val.', 'Maize grows in summer, when the rain falls.']),
    A(5, ['Twee weerdagboeke het dieselfde gemiddelde temperatuur: 25 °C. In een wissel die temperatuur van 24 tot 26 °C, in die ander van 15 tot 35 °C. Wat sê dit?', 'Two weather diaries have the same average temperature: 25 °C. In one the temperature varies from 24 to 26 °C, in the other from 15 to 35 °C. What does this tell you?'], ['Gemiddeldes wys nie alles nie; die reeks wys die wisseling', 'Averages hide how much it varies; the range shows it'], [['Die gemiddeldes moes deur iemand verkeerd bereken wees, so niks bewys nie', 'The averages must have been calculated wrongly by someone'], ['Albei plekke het presies dieselfde weer', 'Both places have exactly the same weather'], ['Reeks beteken niks in weer nie', 'Range means nothing in weather']], ['Gebruik beide die gemiddelde en die reeks.', 'Use both the average and the range.']),
  ],
};

export const UNITS_GEOGRAPHY30: Unit[] = [u30, u31, u32];
