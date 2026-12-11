// Deep course "life" (Life skills / Lewensvaardighede), ages 6–8, units 31–40: community and helpers, transport,
// our country, ways to communicate, the past, recycling, products and processes, art, music and drama, games.
import { B, type Ask, type Unit } from './kit';

type P = [string, string];
/** one question: hardness, question, right answer, three wrong answers, why (each as [Afrikaans, English]) */
const k = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  hard,
  q: B(...q),
  a: B(...a),
  wrong: [B(...w[0]), B(...w[1]), B(...w[2])],
  why: B(...why),
  ...(pic ? { pic } : {}),
});
const part = (id: string, x: number, y: number, name: P, info: P) => ({ id, x, y, name: B(...name), info: B(...info) });

// ───────────────────────── Unit 31: community and helpers ─────────────────────────

const STREET = `
<rect x="0" y="0" width="400" height="300" fill="#e6f3fb"/>
<circle cx="350" cy="40" r="22" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<rect x="0" y="215" width="400" height="85" fill="#9aa3ab"/>
<rect x="0" y="215" width="400" height="12" fill="#cfd4d8" stroke="#333" stroke-width="2"/>
<g fill="#fff"><rect x="20" y="262" width="40" height="8"/><rect x="110" y="262" width="40" height="8"/><rect x="200" y="262" width="40" height="8"/><rect x="290" y="262" width="40" height="8"/></g>
<rect x="15" y="110" width="100" height="105" fill="#fde2e2" stroke="#333" stroke-width="2"/>
<path d="M10 110 L65 78 L120 110Z" fill="#e9a3a3" stroke="#333" stroke-width="2"/>
<rect x="55" y="170" width="20" height="45" fill="#fff" stroke="#333" stroke-width="2"/>
<g fill="#d33"><rect x="59" y="132" width="12" height="36"/><rect x="47" y="144" width="36" height="12"/></g>
<rect x="125" y="115" width="95" height="100" fill="#dbe9ff" stroke="#333" stroke-width="2"/>
<rect x="120" y="105" width="105" height="14" fill="#8fb4ee" stroke="#333" stroke-width="2"/>
<rect x="160" y="175" width="20" height="40" fill="#fff" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="1.5"><rect x="138" y="132" width="10" height="30" fill="#e8574a"/><rect x="149" y="132" width="10" height="30" fill="#f2c14e"/><rect x="160" y="132" width="10" height="30" fill="#4aa66a"/><rect x="171" y="132" width="10" height="30" fill="#5a86d6"/><rect x="182" y="132" width="10" height="30" fill="#b57bd6"/></g>
<rect x="230" y="130" width="85" height="85" fill="#fff0c2" stroke="#333" stroke-width="2"/>
<path d="M225 130 H320 L312 152 H233Z" fill="#f08a4b" stroke="#333" stroke-width="2"/>
<rect x="245" y="165" width="30" height="50" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="283" y="168" width="24" height="24" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="325" y="120" width="70" height="95" fill="#cfd8e8" stroke="#333" stroke-width="2"/>
<rect x="325" y="112" width="70" height="12" fill="#7a8bb0" stroke="#333" stroke-width="2"/>
<circle cx="360" cy="100" r="9" fill="#4a7de0" stroke="#333" stroke-width="2"/>
<rect x="347" y="170" width="26" height="45" fill="#fff" stroke="#333" stroke-width="2"/>
<circle cx="360" cy="145" r="10" fill="#fff" stroke="#333" stroke-width="2"/>
`;

const U31: Unit = {
  id: 'life-g-community',
  title: B('My gemeenskap en mense wat help', 'My community and helpers'),
  blurb: B('Wie help ons, en wie bel jy as jy hulp nodig het?', 'Who helps us, and who do you call when you need help?'),
  pic: 'police-officer',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: My community' }, { grade: 2, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: People who help us' }],
  pages: [
    {
      title: B('Plekke waar ons bymekaarkom', 'Places where we meet'),
      text: B(
        'Ons gemeenskap is die mense en plekke naby ons. Ons gaan na die kliniek, die biblioteek, die winkel en die polisiestasie. Hierdie plekke is vir almal. Hou hulle skoon.',
        'Our community is the people and places near us. We go to the clinic, the library, the shop and the police station. These places are for everyone. Keep them clean.',
      ),
      diagram: {
        svg: STREET,
        parts: [
          part('clinic', 65, 144, ['Kliniek', 'Clinic'], ['Die verpleegster help siek mense hier.', 'The nurse helps sick people here.']),
          part('library', 172, 148, ['Biblioteek', 'Library'], ['Hier leen ons boeke.', 'Here we borrow books.']),
          part('shop', 272, 190, ['Winkel', 'Shop'], ['Die winkelier verkoop kos en ander goed.', 'The shopkeeper sells food and other things.']),
          part('police', 360, 145, ['Polisiestasie', 'Police station'], ['Die polisie hou ons veilig.', 'The police keep us safe.']),
        ],
      },
    },
    {
      title: B('Mense wat ons help', 'People who help us'),
      text: B(
        'Die verpleegster help ons by die kliniek. Die bibliotekaris help ons om boeke te vind. Die brandweerman blus vure. Die winkelier verkoop vir ons brood.',
        'The nurse helps us at the clinic. The librarian helps us find books. The firefighter puts out fires. The shopkeeper sells us bread.',
      ),
      pic: 'firefighter',
      fun: B('Elke mens in die gemeenskap kan iemand se helper wees.', 'Everyone in the community can be somebody\'s helper.'),
    },
    {
      title: B('Vra om hulp', 'Asking for help'),
      text: B(
        'In \'n noodgeval bel jy vir hulp. Polisie: 10111. Ambulans: 10177. Op \'n selfoon kan jy ook 112 bel. Sê jou naam en waar jy is.',
        'In an emergency you phone for help. Police: 10111. Ambulance: 10177. On a cellphone you can also phone 112. Say your name and where you are.',
      ),
      pic: 'mobile-phone',
      fun: B('Praat stadig, dan kan die helper jou hoor.', 'Speak slowly so the helper can hear you.'),
    },
  ],
  asks: [
    k(1, ['Wie help jou om \'n boek te vind?', 'Who helps you find a book?'], ['Die bibliotekaris', 'The librarian'], [['Die brandweerman', 'The firefighter'], ['Die bakker', 'The baker'], ['Die busbestuurder', 'The bus driver']], ['Die bibliotekaris werk by die biblioteek.', 'The librarian works at the library.'], 'books'),
    k(1, ['Waarheen gaan jy as jy siek is?', 'Where do you go when you are sick?'], ['Die kliniek', 'The clinic'], [['Die biblioteek', 'The library'], ['Die groot winkel', 'The big shop'], ['Die speelgrond', 'The playground']], ['Die verpleegster by die kliniek help siek mense.', 'The nurse at the clinic helps sick people.'], 'hospital'),
    k(1, ['Wie blus \'n vuur?', 'Who puts out a fire?'], ['Die brandweerman', 'The firefighter'], [['Die onderwyser', 'The teacher'], ['Die bibliotekaris', 'The librarian'], ['Die winkelier', 'The shopkeeper']], ['Die brandweer blus vure.', 'Firefighters put out fires.'], 'fire-engine'),
    k(1, ['Wie verkoop vir ons brood?', 'Who sells us bread?'], ['Die winkelier', 'The shopkeeper'], [['Die polisieman', 'The police officer'], ['Die verpleegster', 'The nurse'], ['Die bibliotekaris', 'The librarian']], ['Die winkelier verkoop kos.', 'The shopkeeper sells food.'], 'bread'),
    k(2, ['Wat is die polisie se noodnommer?', 'What is the police emergency number?'], ['10111', '10111'], [['10177', '10177'], ['10000', '10000'], ['12345', '12345']], ['Vir die polisie bel ons 10111.', 'For the police we phone 10111.'], 'police-car'),
    k(2, ['Wat is die ambulans se nommer?', 'What is the ambulance number?'], ['10177', '10177'], [['10111', '10111'], ['10000', '10000'], ['12345', '12345']], ['Vir die ambulans bel ons 10177.', 'For the ambulance we phone 10177.'], 'ambulance'),
    k(2, ['Watter nommer werk op \'n selfoon?', 'Which number works on a cellphone?'], ['112', '112'], [['100', '100'], ['111', '111'], ['121', '121']], ['Op \'n selfoon kan jy 112 bel.', 'On a cellphone you can phone 112.'], 'mobile-phone'),
    k(2, ['Wie help siek mense by die kliniek?', 'Who helps sick people at the clinic?'], ['Die verpleegster', 'The nurse'], [['Die bakker', 'The baker'], ['Die busbestuurder', 'The bus driver'], ['Die bibliotekaris', 'The librarian']], ['Die verpleegster werk by die kliniek.', 'The nurse works at the clinic.'], 'health-worker'),
    k(2, ['Waar gooi ons rommel in die park?', 'Where do we put rubbish in the park?'], ['In die asblik', 'In the bin'], [['Op die gras', 'On the grass'], ['In die rivier', 'In the river'], ['Agter die bank', 'Behind the bench']], ['Ons hou die park skoon.', 'We keep the park clean.'], 'wastebasket'),
    k(3, ['Wat sê jy eerste as jy hulp bel?', 'What do you say first when you phone for help?'], ['My naam', 'My name'], [['My gunstelingkos', 'My favourite food'], ['My skoenmaat', 'My shoe size'], ['My speelgoed', 'My toys']], ['Die helper moet weet wie jy is.', 'The helper must know who you are.']),
    k(3, ['Wat moet die helper nog weet?', 'What else must the helper know?'], ['Waar jy is', 'Where you are'], [['Jou lievelingkleur', 'Your favourite colour'], ['Wat jy geëet het', 'What you ate'], ['Jou skoolsak', 'Your school bag']], ['Die helper moet by jou kan uitkom.', 'The helper must be able to reach you.']),
    k(3, ['Waar kry jy \'n boek?', 'Where do you borrow a book?'], ['By die biblioteek', 'At the library'], [['By die kliniek om die draai', 'At the clinic nearby'], ['By die brandweer', 'At the fire station'], ['By die polisiestasie', 'At the police station']], ['Die biblioteek leen boeke uit.', 'The library lends books.'], 'books'),
    k(3, ['Jou maat val en kan nie opstaan nie. Wat doen jy?', 'Your friend falls and cannot get up. What do you do?'], ['Haal \'n grootmens', 'Get a grown-up'], [['Hardloop weg', 'Run away'], ['Lag', 'Laugh'], ['Wag alleen', 'Wait alone']], ['\'n Grootmens kan help of hulp bel.', 'A grown-up can help or call for help.']),
    k(3, ['Wie hou ons veilig by die polisiestasie?', 'Who keeps us safe at the police station?'], ['Die polisie', 'The police'], [['Die plaaslike bakker', 'The local baker'], ['Die bibliotekaris', 'The librarian'], ['Die tuinier', 'The gardener']], ['Polisiebeamptes hou ons veilig.', 'Police officers keep us safe.'], 'police-officer'),
    k(4, ['Jy ruik rook by die huis. Wat doen jy?', 'You smell smoke at home. What do you do?'], ['Sê dit vir \'n grootmens', 'Tell a grown-up'], [['Verskuil onder die bed', 'Hide under the bed'], ['Gaan slaap', 'Go to sleep'], ['Speel verder', 'Keep playing']], ['Sê dadelik vir \'n grootmens: dit kan \'n vuur wees.', 'Tell a grown-up at once: it could be a fire.']),
    k(4, ['Die helper vra: "Waar is jy?" Wat sê jy?', 'The helper asks: "Where are you?" What do you say?'], ['My straat en dorp', 'My street and town'], [['My onderwyser se naam', 'My teacher\'s name'], ['My ouderdom', 'My age'], ['My klas en my graad', 'My class and my grade']], ['Straat en dorp wys waar die helper moet kom.', 'Street and town show where the helper must come.']),
    k(4, ['Wat help ons om rustig te praat?', 'What helps the helper hear you?'], ['Praat stadig', 'Speak slowly'], [['Skree vinnig', 'Shout fast'], ['Fluister saggies', 'Whisper softly'], ['Lag hard', 'Laugh loudly']], ['Stadige praat is duidelik.', 'Slow speaking is clear.']),
    k(5, ['Hoekom hou ons openbare plekke skoon?', 'Why do we keep public places clean?'], ['Almal gebruik hulle', 'Everyone uses them'], [['Hulle word kleiner', 'They get smaller'], ['Die asblik is leeg', 'The bin is empty'], ['Net die polisie gebruik hulle', 'Only the police use them']], ['Plekke is vir almal, so almal sorg daarvoor.', 'Places are for everyone, so everyone looks after them.']),
  ],
};

// ───────────────────────── Unit 32: transport ─────────────────────────

const TRANSPORT = `
<rect x="0" y="0" width="200" height="150" fill="#e6f3fb"/>
<rect x="200" y="0" width="200" height="150" fill="#dff1ff"/>
<rect x="0" y="150" width="200" height="150" fill="#eef6e2"/>
<rect x="200" y="150" width="200" height="150" fill="#bfe3f5"/>
<path d="M0 100 H200 V140 H0Z" fill="#9aa3ab" stroke="#333" stroke-width="2"/>
<g fill="#fff"><rect x="12" y="118" width="30" height="5"/><rect x="62" y="118" width="30" height="5"/><rect x="112" y="118" width="30" height="5"/><rect x="162" y="118" width="30" height="5"/></g>
<rect x="45" y="68" width="90" height="34" rx="6" fill="#f2c14e" stroke="#333" stroke-width="2"/>
<g fill="#cfe8f7" stroke="#333" stroke-width="1.5"><rect x="55" y="75" width="18" height="14"/><rect x="80" y="75" width="18" height="14"/><rect x="105" y="75" width="18" height="14"/></g>
<g fill="#333"><circle cx="65" cy="104" r="9"/><circle cx="115" cy="104" r="9"/></g>
<g stroke="#333" stroke-width="3"><path d="M0 255 H200M0 280 H200"/></g>
<g stroke="#8a6a3a" stroke-width="5"><path d="M12 248 V287M42 248 V287M72 248 V287M102 248 V287M132 248 V287M162 248 V287M192 248 V287"/></g>
<rect x="30" y="205" width="140" height="40" rx="8" fill="#e8574a" stroke="#333" stroke-width="2"/>
<rect x="130" y="190" width="40" height="55" rx="6" fill="#c63e32" stroke="#333" stroke-width="2"/>
<g fill="#cfe8f7" stroke="#333" stroke-width="1.5"><rect x="42" y="214" width="20" height="16"/><rect x="72" y="214" width="20" height="16"/><rect x="102" y="214" width="20" height="16"/><rect x="138" y="198" width="24" height="18"/></g>
<g fill="#333"><circle cx="55" cy="250" r="9"/><circle cx="100" cy="250" r="9"/><circle cx="150" cy="250" r="9"/></g>
<path d="M240 70 H330 L355 50 L380 50 L380 40 L350 38 L330 58 H240Z" fill="#fff" stroke="#333" stroke-width="2"/>
<ellipse cx="300" cy="75" rx="80" ry="18" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M290 70 L270 20 L295 20 L325 70Z" fill="#e0e6ee" stroke="#333" stroke-width="2"/>
<path d="M290 80 L270 130 L295 130 L325 80Z" fill="#e0e6ee" stroke="#333" stroke-width="2"/>
<path d="M375 75 L385 45 L398 45 L392 75Z" fill="#5a86d6" stroke="#333" stroke-width="2"/>
<g fill="#5a86d6"><circle cx="250" cy="74" r="3"/><circle cx="265" cy="74" r="3"/><circle cx="280" cy="74" r="3"/></g>
<path d="M215 245 H385 L360 280 H240Z" fill="#8a5a3a" stroke="#333" stroke-width="2"/>
<rect x="250" y="215" width="100" height="30" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="290" y="195" width="26" height="20" fill="#e8574a" stroke="#333" stroke-width="2"/>
<g fill="#cfe8f7" stroke="#333" stroke-width="1.5"><rect x="260" y="224" width="16" height="12"/><rect x="326" y="224" width="16" height="12"/></g>
<path d="M200 285 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#4a8fc8" stroke-width="3"/>
<path d="M200 150 H400M200 150 V300" stroke="#333" stroke-width="2" fill="none"/>
<path d="M0 150 H400M200 0 V300" stroke="#333" stroke-width="2" fill="none"/>
`;

const U32: Unit = {
  id: 'life-g-transport',
  title: B('Vervoer', 'Transport'),
  blurb: B('Op die pad, op spore, in die lug en op die water.', 'On roads, on rails, in the air and on the water.'),
  pic: 'locomotive',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Transport' }],
  pages: [
    {
      title: B('Wat is vervoer?', 'What is transport?'),
      text: B(
        'Vervoer bring mense en goed van een plek na \'n ander. Mense ry in \'n bus of \'n taxi. Vragmotors bring kos na die winkels.',
        'Transport carries people and goods from one place to another. People ride in a bus or a taxi. Trucks bring food to the shops.',
      ),
      pic: 'bus',
      fun: B('Goed beteken dinge soos kos, klere en kole.', 'Goods means things like food, clothes and coal.'),
    },
    {
      title: B('Vier maniere om te reis', 'Four ways to travel'),
      text: B(
        'Padvervoer ry op paaie. Spoorvervoer ry op spore. Lugvervoer vlieg in die lug. Watervervoer dryf op die water.',
        'Road transport goes on roads. Rail transport goes on rails. Air transport flies in the air. Water transport floats on water.',
      ),
      diagram: {
        svg: TRANSPORT,
        parts: [
          part('road', 90, 88, ['Pad', 'Road'], ['\'n Taxi ry op die pad.', 'A taxi drives on the road.']),
          part('air', 300, 70, ['Lug', 'Air'], ['\'n Vliegtuig vlieg in die lug.', 'An aeroplane flies in the air.']),
          part('rail', 100, 225, ['Spoor', 'Rail'], ['\'n Trein ry op spore.', 'A train runs on rails.']),
          part('water', 300, 230, ['Water', 'Water'], ['\'n Skip dryf op die see.', 'A ship floats on the sea.']),
        ],
      },
    },
    {
      title: B('Vervoer van lank gelede', 'Transport long ago'),
      text: B(
        'Lank gelede het mense gestap of perde en donkies gery. Ossewaens het swaar vragte gedra. Vandag is vervoer vinniger.',
        'Long ago people walked or rode horses and donkeys. Ox-wagons carried heavy loads. Today transport is faster.',
      ),
      pic: 'donkey',
    },
  ],
  asks: [
    k(1, ['Watter een ry op spore?', 'Which one runs on rails?'], ['Trein', 'Train'], [['Taxi', 'Taxi'], ['Skip', 'Ship'], ['Fiets', 'Bicycle']], ['\'n Trein ry op spore.', 'A train runs on rails.'], 'locomotive'),
    k(1, ['Watter een vlieg in die lug?', 'Which one flies in the air?'], ['Vliegtuig', 'Aeroplane'], [['Bus', 'Bus'], ['Skip', 'Ship'], ['Trein', 'Train']], ['\'n Vliegtuig vlieg.', 'An aeroplane flies.'], 'airplane'),
    k(1, ['Watter een dryf op water?', 'Which one floats on water?'], ['Skip', 'Ship'], [['Trein', 'Train'], ['Skoolbus', 'School bus'], ['Vliegtuig', 'Aeroplane']], ['\'n Skip is watervervoer.', 'A ship is water transport.'], 'ship'),
    k(1, ['Watter een ry op die pad?', 'Which one drives on the road?'], ['Taxi', 'Taxi'], [['Skip', 'Ship'], ['Trein', 'Train'], ['Vliegtuig', 'Aeroplane']], ['\'n Taxi is padvervoer.', 'A taxi is road transport.'], 'taxi'),
    k(2, ['Wat doen vervoer?', 'What does transport do?'], ['Bring mense en goed', 'Carries people and goods'], [['Maak kos', 'Makes food'], ['Maak reën', 'Makes rain'], ['Hou ons warm', 'Keeps us warm']], ['Vervoer bring mense en goed oor.', 'Transport carries people and goods.']),
    k(2, ['Waarop ry \'n trein?', 'What does a train run on?'], ['Spore', 'Rails'], [['Water', 'Water'], ['Wolke', 'Clouds'], ['Sand', 'Sand']], ['Treine ry op spore.', 'Trains run on rails.'], 'locomotive'),
    k(2, ['Watter een is die vinnigste?', 'Which one is the fastest?'], ['Vliegtuig', 'Aeroplane'], [['Fiets', 'Bicycle'], ['Ossewa', 'Ox-wagon'], ['Skip', 'Ship']], ['\'n Vliegtuig is baie vinnig.', 'An aeroplane is very fast.'], 'airplane'),
    k(2, ['Watter een is padvervoer?', 'Which one is road transport?'], ['Bus', 'Bus'], [['Trein', 'Train'], ['Skip', 'Ship'], ['Vliegtuig', 'Aeroplane']], ['\'n Bus ry op die pad.', 'A bus drives on the road.'], 'bus'),
    k(2, ['Wat bring kos na die winkels?', 'What brings food to the shops?'], ['\'n Vragmotor', 'A truck'], [['\'n Wolk', 'A cloud'], ['\'n Skoen', 'A shoe'], ['\'n Stoel', 'A chair']], ['Vragmotors dra goed.', 'Trucks carry goods.'], 'articulated-lorry'),
    k(3, ['Wat het lank gelede swaar vragte gedra?', 'What carried heavy loads long ago?'], ['Ossewa', 'Ox-wagon'], [['Helikopter', 'Helicopter'], ['Straler', 'Jet'], ['Taxi', 'Taxi']], ['Ossewaens het swaar vragte gedra.', 'Ox-wagons carried heavy loads.']),
    k(3, ['Wat het vlerke?', 'What has wings?'], ['Vliegtuig', 'Aeroplane'], [['Minibus-taxi', 'Minibus taxi'], ['Stoomtrein', 'Steam train'], ['Bus', 'Bus']], ['\'n Vliegtuig het vlerke.', 'An aeroplane has wings.'], 'airplane'),
    k(3, ['Wat ry op die pad en dra baie mense?', 'What drives on the road and carries many people?'], ['Bus', 'Bus'], [['Fiets', 'Bicycle'], ['Skaatsplank', 'Skateboard'], ['Kruiwa', 'Wheelbarrow']], ['\'n Bus dra baie mense.', 'A bus carries many people.'], 'bus'),
    k(3, ['Watter een is NIE padvervoer nie?', 'Which one is NOT road transport?'], ['Trein', 'Train'], [['Taxi', 'Taxi'], ['Bus', 'Bus'], ['Fiets', 'Bicycle']], ['\'n Trein ry op spore, nie op die pad nie.', 'A train runs on rails, not on the road.']),
    k(3, ['Waar stop skepe?', 'Where do ships stop?'], ['By die hawe', 'At the harbour'], [['By die stasie', 'At the station'], ['By die lughawe', 'At the airport'], ['By die taxistaanplek', 'At the taxi rank']], ['Skepe stop by die hawe.', 'Ships stop at the harbour.']),
    k(4, ['Watter een pas nie by die ander: kar, bus, skip, taxi?', 'Which is the odd one out: car, bus, ship, taxi?'], ['Skip', 'Ship'], [['Kar', 'Car'], ['Bus', 'Bus'], ['Taxi', 'Taxi']], ['Die ander drie ry op die pad.', 'The other three drive on the road.']),
    k(4, ['Jy moet ver na \'n ander land vlieg. Watter vervoer is die vinnigste?', 'You must travel far to another country. Which is quickest?'], ['Vliegtuig', 'Aeroplane'], [['Fiets', 'Bicycle'], ['Perdekar', 'Horse and cart'], ['Trein', 'Train']], ['Vliegtuie is die vinnigste oor lang afstande.', 'Aeroplanes are quickest over long distances.']),
    k(4, ['Waar wag ons vir \'n trein?', 'Where do we wait for a train?'], ['By die stasie', 'At the station'], [['By die hawe', 'At the harbour'], ['By die lughawe', 'At the airport'], ['By die biblioteek', 'At the library']], ['Treine stop by die stasie.', 'Trains stop at the station.']),
    k(5, ['Hoekom dra vragmotors en treine goed?', 'Why do trucks and trains carry goods?'], ['Dat winkels goed kry', 'So shops get things'], [['Om geraas te maak', 'To make noise'], ['Omdat hulle rooi is', 'Because they are red'], ['Om paaie leeg te maak', 'To empty the roads']], ['Die goed word by winkels afgelewer.', 'The goods are delivered to the shops.']),
  ],
};

// ───────────────────────── Unit 33: our country ─────────────────────────

const FLAG = `
<rect x="0" y="0" width="400" height="300" fill="#e6f3fb"/>
<rect x="30" y="40" width="12" height="230" fill="#8a6a3a" stroke="#333" stroke-width="2"/>
<clipPath id="fl"><rect x="42" y="50" width="320" height="213"/></clipPath>
<g clip-path="url(#fl)">
<rect x="42" y="50" width="320" height="107" fill="#de3831"/>
<rect x="42" y="156" width="320" height="107" fill="#002395"/>
<path d="M42 50 L165 156 L42 263 M165 156 H362" fill="none" stroke="#fff" stroke-width="62"/>
<path d="M42 50 L165 156 L42 263 M165 156 H362" fill="none" stroke="#007a4d" stroke-width="40"/>
<path d="M42 82 L42 230 L118 156Z" fill="#000" stroke="#ffb612" stroke-width="12" stroke-linejoin="round"/>
</g>
<rect x="42" y="50" width="320" height="213" fill="none" stroke="#333" stroke-width="2"/>
`;

const U33: Unit = {
  id: 'life-g-country',
  title: B('Ons land', 'Our country'),
  blurb: B('Suid-Afrika se provinsies, vlag en volkslied.', 'The provinces, flag and anthem of South Africa.'),
  pic: 'globe-showing-europe-africa',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Our country (map, flag, national anthem)' }],
  pages: [
    {
      title: B('Ons land is Suid-Afrika', 'Our country is South Africa'),
      text: B(
        'Ons woon in Suid-Afrika. Ons land het nege provinsies. Elke provinsie het \'n naam en \'n plek op die kaart.',
        'We live in South Africa. Our country has nine provinces. Each province has a name and a place on the map.',
      ),
      pic: 'globe-showing-europe-africa',
      fun: B('Kaapstad, Pretoria en Bloemfontein is ons drie hoofstede.', 'Cape Town, Pretoria and Bloemfontein are our three capital cities.'),
    },
    {
      title: B('Die nege provinsies', 'The nine provinces'),
      text: B(
        'Wes-Kaap, Oos-Kaap, Noord-Kaap, Vrystaat, KwaZulu-Natal, Noordwes, Gauteng, Limpopo en Mpumalanga. Johannesburg is in Gauteng. Durban is in KwaZulu-Natal.',
        'Western Cape, Eastern Cape, Northern Cape, Free State, KwaZulu-Natal, North West, Gauteng, Limpopo and Mpumalanga. Johannesburg is in Gauteng. Durban is in KwaZulu-Natal.',
      ),
      pic: 'world-map',
      fun: B('Die Noord-Kaap is die grootste. Gauteng is die kleinste.', 'The Northern Cape is the biggest. Gauteng is the smallest.'),
    },
    {
      title: B('Ons vlag', 'Our flag'),
      text: B(
        'Ons vlag het ses kleure: rooi, wit, blou, groen, swart en geel. Die rooi balk is bo. Die blou balk is onder.',
        'Our flag has six colours: red, white, blue, green, black and yellow. The red band is at the top. The blue band is at the bottom.',
      ),
      diagram: {
        svg: FLAG,
        parts: [
          part('red', 250, 90, ['Rooi balk', 'Red band'], ['Die rooi balk is bo.', 'The red band is at the top.']),
          part('blue', 250, 225, ['Blou balk', 'Blue band'], ['Die blou balk is onder.', 'The blue band is at the bottom.']),
          part('green', 245, 156, ['Groen Y', 'Green Y'], ['Die groen Y loop na die middel.', 'The green Y runs to the middle.']),
          part('black', 62, 156, ['Swart driehoek', 'Black triangle'], ['Die swart driehoek is langs die vlagpaal.', 'The black triangle is next to the pole.']),
        ],
      },
      fun: B('Die vlag is die eerste keer op 27 April 1994 gehys.', 'The flag was first flown on 27 April 1994.'),
    },
    {
      title: B('Ons volkslied', 'Our national anthem'),
      text: B(
        'Ons volkslied is \'n lied vir ons land. Ons staan stil en luister as dit gesing word. Dit het woorde in vyf tale.',
        'Our national anthem is a song for our country. We stand still and listen when it is sung. It has words in five languages.',
      ),
      pic: 'musical-note',
    },
  ],
  asks: [
    k(1, ['Hoeveel provinsies het Suid-Afrika?', 'How many provinces does South Africa have?'], ['9', '9'], [['5', '5'], ['7', '7'], ['12', '12']], ['Suid-Afrika het nege provinsies.', 'South Africa has nine provinces.'], 'world-map'),
    k(1, ['Watter kleur is in ons vlag?', 'Which colour is in our flag?'], ['Groen', 'Green'], [['Ligpienk', 'Light pink'], ['Pers', 'Purple'], ['Oranje', 'Orange']], ['Ons vlag het groen.', 'Our flag has green.']),
    k(1, ['Wat is die naam van ons land?', 'What is the name of our country?'], ['Suid-Afrika', 'South Africa'], [['Noord-Afrika', 'North Africa'], ['Suid-Amerika', 'South America'], ['Brasilië', 'Brazil']], ['Ons woon in Suid-Afrika.', 'We live in South Africa.']),
    k(1, ['Hoe noem ons ons nasionale lied?', 'What do we call our national song?'], ['Volkslied', 'Anthem'], [['Slaaplied', 'Lullaby'], ['Verjaarsdaglied', 'Birthday song'], ['Skoolklokkie', 'School bell']], ['Die volkslied is vir ons land.', 'The anthem is for our country.'], 'musical-note'),
    k(2, ['Wat doen ons as die volkslied gesing word?', 'What do we do when the anthem is sung?'], ['Staan stil en luister', 'Stand still and listen'], [['Hardloop rond en speel speletjies', 'Run around and play games'], ['Eet ons kos', 'Eat our food'], ['Skree', 'Shout']], ['Ons wys respek vir ons land.', 'We show respect for our country.']),
    k(2, ['In watter provinsie is Johannesburg?', 'In which province is Johannesburg?'], ['Gauteng', 'Gauteng'], [['Limpopo', 'Limpopo'], ['Vrystaat', 'Free State'], ['Noord-Kaap', 'Northern Cape']], ['Johannesburg is in Gauteng.', 'Johannesburg is in Gauteng.']),
    k(2, ['In watter provinsie is Durban?', 'In which province is Durban?'], ['KwaZulu-Natal', 'KwaZulu-Natal'], [['Gauteng', 'Gauteng'], ['Noordwes', 'North West'], ['Mpumalanga', 'Mpumalanga']], ['Durban is in KwaZulu-Natal.', 'Durban is in KwaZulu-Natal.']),
    k(2, ['Watter kleur is die boonste balk?', 'Which colour is the top band?'], ['Rooi', 'Red'], [['Blou', 'Blue'], ['Groen', 'Green'], ['Swart', 'Black']], ['Rooi is bo, blou is onder.', 'Red is at the top, blue at the bottom.']),
    k(2, ['Watter kleur is die onderste balk?', 'Which colour is the bottom band?'], ['Blou', 'Blue'], [['Helderrooi', 'Bright red'], ['Geel', 'Yellow'], ['Wit', 'White']], ['Blou is onder.', 'Blue is at the bottom.']),
    k(3, ['Hoeveel kleure het ons vlag?', 'How many colours does our flag have?'], ['6', '6'], [['3', '3'], ['4', '4'], ['9', '9']], ['Rooi, wit, blou, groen, swart en geel is ses.', 'Red, white, blue, green, black and yellow make six.']),
    k(3, ['Watter kleur is die driehoek langs die paal?', 'What colour is the triangle next to the pole?'], ['Swart', 'Black'], [['Wit', 'White'], ['Rooi', 'Red'], ['Groen', 'Green']], ['Die driehoek is swart.', 'The triangle is black.']),
    k(3, ['In watter provinsie is Kimberley?', 'In which province is Kimberley?'], ['Noord-Kaap', 'Northern Cape'], [['Wes-Kaap', 'Western Cape'], ['Limpopo', 'Limpopo'], ['Gauteng', 'Gauteng']], ['Kimberley is in die Noord-Kaap.', 'Kimberley is in the Northern Cape.']),
    k(3, ['In watter provinsie is Kaapstad?', 'In which province is Cape Town?'], ['Wes-Kaap', 'Western Cape'], [['Oos-Kaap', 'Eastern Cape'], ['Vrystaat', 'Free State'], ['Limpopo', 'Limpopo']], ['Kaapstad is in die Wes-Kaap.', 'Cape Town is in the Western Cape.']),
    k(3, ['In hoeveel tale is die volkslied?', 'How many languages are in the anthem?'], ['5', '5'], [['1', '1'], ['2', '2'], ['9', '9']], ['Die lied het woorde in vyf tale.', 'The song has words in five languages.']),
    k(4, ['Watter een is \'n stad, nie \'n provinsie nie?', 'Which one is a city, not a province?'], ['Kaapstad', 'Cape Town'], [['Gauteng', 'Gauteng'], ['Limpopo', 'Limpopo'], ['Vrystaat', 'Free State']], ['Kaapstad is \'n stad.', 'Cape Town is a city.']),
    k(4, ['Watter provinsie is die kleinste?', 'Which province is the smallest?'], ['Gauteng', 'Gauteng'], [['Noord-Kaap', 'Northern Cape'], ['Vrystaat', 'Free State'], ['Limpopo', 'Limpopo']], ['Gauteng is die kleinste.', 'Gauteng is the smallest.']),
    k(4, ['Watter provinsie is die grootste?', 'Which province is the biggest?'], ['Noord-Kaap', 'Northern Cape'], [['Gauteng', 'Gauteng'], ['Vrystaat', 'Free State'], ['Mpumalanga', 'Mpumalanga']], ['Die Noord-Kaap is die grootste.', 'The Northern Cape is the biggest.']),
    k(5, ['Hoekom staan ons stil by die volkslied?', 'Why do we stand still for the anthem?'], ['Om respek te wys', 'To show respect'], [['Om \'n bietjie te rus', 'To rest a little bit'], ['Om \'n rukkie te slaap', 'To sleep a little'], ['Om te wen', 'To win']], ['Ons eer ons land.', 'We honour our country.']),
  ],
};

// ───────────────────────── Unit 34: ways to communicate ─────────────────────────

const ENVELOPE = `
<rect x="0" y="0" width="400" height="300" fill="#f1f7fc"/>
<rect x="40" y="55" width="320" height="190" rx="6" fill="#fff7e0" stroke="#333" stroke-width="2"/>
<rect x="298" y="72" width="44" height="52" fill="#cfe8f7" stroke="#333" stroke-width="2" stroke-dasharray="4 2"/>
<circle cx="320" cy="94" r="10" fill="#f2c14e" stroke="#333" stroke-width="1.5"/>
<path d="M305 116 h30" stroke="#333" stroke-width="2"/>
<g stroke="#999" stroke-width="3"><path d="M58 85 H140M58 102 H120"/></g>
<g stroke="#333" stroke-width="3"><path d="M130 150 H280M130 172 H260M130 194 H270"/></g>
<g fill="#fff" stroke="#333" stroke-width="2"><rect x="250" y="215" width="14" height="18"/><rect x="268" y="215" width="14" height="18"/><rect x="286" y="215" width="14" height="18"/><rect x="304" y="215" width="14" height="18"/></g>
`;

const U34: Unit = {
  id: 'life-g-communicate',
  title: B('Maniere om te kommunikeer', 'Ways of communicating'),
  blurb: B('Praat, skryf, lees, luister en wys.', 'Speak, write, read, listen and show.'),
  pic: 'envelope',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Ways we communicate' }],
  pages: [
    {
      title: B('Praat en luister', 'Speak and listen'),
      text: B(
        'Ons kommunikeer as ons boodskappe deel. Ons praat, sing en vertel stories. Ons luister met ons ore na \'n vriend, die radio of \'n storie.',
        'We communicate when we share messages. We speak, sing and tell stories. We listen with our ears to a friend, the radio or a story.',
      ),
      pic: 'speaking-head',
    },
    {
      title: B('Skryf en lees', 'Write and read'),
      text: B(
        'Ons skryf briewe en kaartjies. Op die koevert is \'n posseël en die adres. Ons gooi die brief in die posbus.',
        'We write letters and cards. The envelope has a stamp and the address. We put the letter in the postbox.',
      ),
      diagram: {
        svg: ENVELOPE,
        parts: [
          part('stamp', 320, 98, ['Posseël', 'Stamp'], ['Die posseël betaal vir die pos.', 'The stamp pays for the post.']),
          part('address', 205, 172, ['Adres', 'Address'], ['Die adres wys waarheen die brief gaan.', 'The address shows where the letter goes.']),
          part('sender', 100, 94, ['Afsender', 'Sender'], ['Hier skryf ons wie die brief stuur.', 'Here we write who sends the letter.']),
          part('postcode', 285, 224, ['Poskode', 'Postcode'], ['Die poskode is vier syfers.', 'The postcode is four numbers.']),
        ],
      },
    },
    {
      title: B('Kyk en wys', 'Watch and show'),
      text: B(
        'Party mense kan nie hoor nie. Hulle gebruik gebaretaal met hulle hande. Ons wys ook gevoelens met ons gesig. \'n Glimlag sê hallo.',
        'Some people cannot hear. They use sign language with their hands. We also show feelings with our faces. A smile says hello.',
      ),
      pic: 'waving-hand',
      fun: B('Jy kan met jou liggaam praat sonder woorde.', 'You can talk with your body without words.'),
    },
  ],
  asks: [
    k(1, ['Wat gebruik iemand wat nie kan hoor nie?', 'What does a person who cannot hear use?'], ['Gebaretaal', 'Sign language'], [['\'n Harde radio', 'A loud radio'], ['\'n Harde fluitjie', 'A loud whistle'], ['\'n Trom', 'A drum']], ['Gebaretaal gebruik hande en gesig.', 'Sign language uses hands and face.'], 'waving-hand'),
    k(1, ['Waarmee luister ons?', 'What do we listen with?'], ['Ore', 'Ears'], [['Oë', 'Eyes'], ['Neus', 'Nose'], ['Hande', 'Hands']], ['Ons hoor met ons ore.', 'We hear with our ears.'], 'ear'),
    k(1, ['Wat plak ons op \'n koevert?', 'What do we stick on an envelope?'], ['\'n Posseël', 'A stamp'], [['\'n Blaar', 'A leaf'], ['\'n Sokkie', 'A sock'], ['\'n Liniaal', 'A ruler']], ['Die posseël betaal vir die pos.', 'The stamp pays for the post.'], 'envelope'),
    k(1, ['Waar gooi ons \'n brief?', 'Where do we post a letter?'], ['In die posbus', 'In the postbox'], [['In die asblik', 'In the bin'], ['In die rivier', 'In the river'], ['In die kas', 'In the cupboard']], ['Die posbus stuur die brief aan.', 'The postbox sends the letter on.'], 'postbox'),
    k(2, ['Waarmee lees ons?', 'What do we read with?'], ['Oë', 'Eyes'], [['Ore', 'Ears'], ['Voete', 'Feet'], ['Tande', 'Teeth']], ['Ons sien die woorde met ons oë.', 'We see the words with our eyes.']),
    k(2, ['Waarna luister ons by die huis?', 'What can we listen to at home?'], ['Die radio', 'The radio'], [['\'n Boek se prente', 'A book\'s pictures'], ['\'n Brief se posseël', 'A letter\'s stamp'], ['\'n Stilte-teken', 'A quiet sign']], ['Die radio praat en speel musiek.', 'The radio talks and plays music.'], 'radio'),
    k(2, ['Wat wys waarheen \'n brief gaan?', 'What shows where a letter goes?'], ['Die adres', 'The address'], [['Die posseël', 'The stamp'], ['Die koevert se kleur', 'The envelope\'s colour'], ['Die pen', 'The pen']], ['Die adres sê waarheen.', 'The address says where.']),
    k(2, ['Wat sê \'n glimlag?', 'What does a smile say?'], ['Hallo', 'Hello'], [['Ek is kwaad', 'I am angry'], ['Gaan weg', 'Go away'], ['Ek slaap', 'I am sleeping']], ['\'n Glimlag is vriendelik.', 'A smile is friendly.']),
    k(2, ['Wat is \'n boodskap?', 'What is a message?'], ['Iets wat ons deel', 'Something we share'], [['\'n Soort kos', 'A kind of food'], ['\'n Soort skoen', 'A kind of shoe'], ['\'n Plek', 'A place']], ['Ons deel idees met ander.', 'We share ideas with others.']),
    k(3, ['Watter een is lees?', 'Which one is reading?'], ['Die opskrif op \'n teken', 'The words on a sign'], [['\'n Liedjie sing', 'Singing a song'], ['\'n Vriend groet', 'Greeting a friend'], ['\'n Brief poskantoor', 'A post office']], ['Ons lees die woorde.', 'We read the words.']),
    k(3, ['Watter een is skryf?', 'Which one is writing?'], ['\'n Kaartjie maak', 'Making a card'], [['Radio luister', 'Listening to the radio'], ['\'n Storie hoor', 'Hearing a story'], ['Handgebare maak', 'Making hand signs']], ['Ons skryf op die kaartjie.', 'We write on the card.'], 'memo'),
    k(3, ['Waar skryf ons wie die brief stuur?', 'Where do we write who sends the letter?'], ['Afsender', 'Sender'], [['Posseël', 'Stamp'], ['Poskode', 'Postcode'], ['Posbus', 'Postbox']], ['Die afsender se naam is op die koevert.', 'The sender\'s name is on the envelope.']),
    k(3, ['Hoeveel syfers het \'n poskode?', 'How many numbers are in a postcode?'], ['4', '4'], [['2', '2'], ['7', '7'], ['10', '10']], ['\'n Poskode het vier syfers.', 'A postcode has four numbers.']),
    k(3, ['Wie gebruik gebaretaal?', 'Who uses sign language?'], ['Mense wat nie hoor nie', 'People who cannot hear'], [['Net baie klein kinders', 'Only very small children'], ['Mense wat slaap', 'People who sleep'], ['Net onderwysers', 'Only teachers']], ['Dit help doof mense om te praat.', 'It helps deaf people to talk.']),
    k(4, ['Jou maat kan nie hoor nie. Hoe sê jy hallo?', 'Your friend cannot hear. How do you say hello?'], ['Met jou hand en gesig', 'With your hand and face'], [['Met \'n sagte fluister in sy oor', 'With a quiet whisper in his ear'], ['Met die radio', 'With the radio'], ['Met \'n lied', 'With a song']], ['Handgebare en \'n glimlag werk.', 'A wave and a smile work.']),
    k(4, ['Jy wil ver weg vir Ouma \'n brief stuur. Wat het jy nodig?', 'You want to send Gran a letter far away. What do you need?'], ['Posseël en adres', 'Stamp and address'], [['Net \'n pen en \'n potlood', 'Just a pen and a pencil'], ['\'n Radio en \'n luidspreker', 'A radio and a speaker'], ['\'n Bal', 'A ball']], ['Sonder adres en posseël kom dit nie aan nie.', 'Without an address and stamp it will not arrive.']),
    k(4, ['Watter een gebruik NIE klank nie?', 'Which one uses NO sound?'], ['Gebaretaal', 'Sign language'], [['Praat met \'n harde stem', 'Speaking in a loud voice'], ['Sing', 'Singing'], ['Die radio', 'The radio']], ['Gebare gebruik net hande en gesig.', 'Signs use only hands and face.']),
    k(5, ['Hoekom skryf ons die adres duidelik?', 'Why do we write the address clearly?'], ['Dat die pos by die regte plek uitkom', 'So the post goes to the right place'], [['Dat die posseël groot lyk', 'So the stamp looks big'], ['Dat die koevert mooi is', 'So the envelope is pretty'], ['Dat die brief swaar word', 'So the letter gets heavy']], ['Die posman moet die adres kan lees.', 'The post worker must be able to read the address.']),
  ],
};

// ───────────────────────── Unit 35: timeline and the past ─────────────────────────

const TIMELINE = `
<rect x="0" y="0" width="400" height="300" fill="#fbf5e8"/>
<path d="M25 170 H375" stroke="#333" stroke-width="5"/>
<path d="M360 155 L378 170 L360 185Z" fill="#333"/>
<g fill="#fff" stroke="#333" stroke-width="3"><circle cx="65" cy="170" r="9"/><circle cx="160" cy="170" r="9"/><circle cx="255" cy="170" r="9"/><circle cx="340" cy="170" r="9"/></g>
<circle cx="65" cy="105" r="26" fill="#ffd9b8" stroke="#333" stroke-width="2"/>
<circle cx="56" cy="100" r="3" fill="#333"/><circle cx="74" cy="100" r="3" fill="#333"/><path d="M57 113 q8 7 16 0" fill="none" stroke="#333" stroke-width="2"/>
<ellipse cx="148" cy="110" rx="8" ry="15" fill="#ffd9b8" stroke="#333" stroke-width="2"/>
<ellipse cx="172" cy="100" rx="8" ry="15" fill="#ffd9b8" stroke="#333" stroke-width="2"/>
<rect x="225" y="80" width="60" height="50" fill="#f6c6a0" stroke="#333" stroke-width="2"/>
<path d="M218 80 L255 55 L292 80Z" fill="#e9a3a3" stroke="#333" stroke-width="2"/>
<rect x="247" y="100" width="16" height="30" fill="#fff" stroke="#333" stroke-width="2"/>
<circle cx="340" cy="92" r="20" fill="#ffd9b8" stroke="#333" stroke-width="2"/>
<rect x="322" y="115" width="36" height="22" rx="6" fill="#5a86d6" stroke="#333" stroke-width="2"/>
<circle cx="333" cy="88" r="3" fill="#333"/><circle cx="347" cy="88" r="3" fill="#333"/><path d="M333 98 q7 6 14 0" fill="none" stroke="#333" stroke-width="2"/>
`;

const U35: Unit = {
  id: 'life-g-past',
  title: B('Tydlyn en die verlede', 'Timeline and the past'),
  blurb: B('Wat het eerste gebeur, en hoe het mense lank gelede gelewe?', 'What happened first, and how did people live long ago?'),
  pic: 'spiral-calendar',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: About me (timeline)' }, { grade: 3, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Ways of life in the past' }],
  pages: [
    {
      title: B('My tydlyn', 'My timeline'),
      text: B(
        '\'n Tydlyn wys wat eerste, daarna en laaste gebeur het. Op my tydlyn is ek gebore. Toe het ek leer loop. Toe het ek skool toe gegaan.',
        'A timeline shows what happened first, next and last. On my timeline I was born. Then I learned to walk. Then I started school.',
      ),
      diagram: {
        svg: TIMELINE,
        parts: [
          part('born', 65, 170, ['Gebore', 'Born'], ['Dit is die begin van my tydlyn.', 'This is the start of my timeline.']),
          part('steps', 160, 170, ['Eerste treë', 'First steps'], ['Toe het ek leer loop.', 'Then I learned to walk.']),
          part('school', 255, 170, ['Skool toe', 'Starting school'], ['Toe het ek skool toe gegaan.', 'Then I started school.']),
          part('today', 340, 170, ['Vandag', 'Today'], ['Vandag is die laaste punt op die tydlyn.', 'Today is the last point on the timeline.']),
        ],
      },
    },
    {
      title: B('Toe en nou', 'Then and now'),
      text: B(
        'Lank gelede het mense kerse vir lig gebruik. Nou gebruik ons gloeilampe. Ou en nuwe goed doen dieselfde werk op ander maniere.',
        'Long ago people used candles for light. Now we use light bulbs. Old and new things do the same job in different ways.',
      ),
      pic: 'candle',
    },
    {
      title: B('Ou foto\'s en stories', 'Old photos and stories'),
      text: B(
        'Ouma en Oupa vertel van die verlede. Ou foto\'s wys hoe mense gelyk en geklee het. Sommige dinge het verander. Ander dinge bly dieselfde.',
        'Grandma and Grandpa tell about the past. Old photos show how people looked and dressed. Some things have changed. Other things stay the same.',
      ),
      pic: 'framed-picture',
      fun: B('Baie ou foto\'s is swart en wit.', 'Many old photos are black and white.'),
    },
  ],
  asks: [
    k(1, ['Wat wys \'n tydlyn?', 'What does a timeline show?'], ['Wat eerste gebeur het', 'What happened first'], [['Hoe warm dit is', 'How hot it is'], ['Wat jy eet', 'What you eat'], ['Waar die huis is', 'Where the house is']], ['\'n Tydlyn sit dinge in volgorde.', 'A timeline puts things in order.'], 'spiral-calendar'),
    k(1, ['Wat gebeur eerste op jou tydlyn?', 'What happens first on your timeline?'], ['Jy word gebore', 'You are born'], [['Jy gaan skool toe', 'You start school'], ['Jy leer fietsry', 'You learn to ride'], ['Jy word groot', 'You grow up']], ['Jy begin as baba.', 'You begin as a baby.'], 'baby'),
    k(1, ['Wie vertel van die verlede?', 'Who can tell about the past?'], ['Ouma en Oupa', 'Grandma and Grandpa'], [['Die maan en die sterre', 'The moon and the stars'], ['\'n Klip in die rivier', 'A stone in the river'], ['Die wind', 'The wind']], ['Ouer mense onthou die verlede.', 'Older people remember the past.'], 'old-woman'),
    k(1, ['Wat het mense lank gelede vir lig gebruik?', 'What did people use for light long ago?'], ['\'n Kers', 'A candle'], [['\'n Selfoon', 'A cellphone'], ['\'n Rekenaar', 'A computer'], ['\'n Televisie', 'A television']], ['Kerse is baie oud.', 'Candles are very old.'], 'candle'),
    k(2, ['Wat kom eerste: gebore of skool toe?', 'What comes first: born or starting school?'], ['Gebore', 'Born'], [['Skool toe', 'Starting school'], ['Albei saam', 'Both together'], ['Nie een nie', 'Neither']], ['Jy word gebore voor skool.', 'You are born before school.']),
    k(2, ['Wat kom laaste op my tydlyn?', 'What comes last on my timeline?'], ['Vandag', 'Today'], [['Pas gebore', 'Just born'], ['Eerste treë', 'First steps'], ['Die eerste tand', 'The first tooth']], ['Vandag is die nuutste punt.', 'Today is the newest point.']),
    k(2, ['Watter een is ouer?', 'Which one is older?'], ['Kers', 'Candle'], [['Gloeilamp', 'Light bulb'], ['Selfoon', 'Cellphone'], ['Rekenaar', 'Computer']], ['Mense het eers kerse gebruik.', 'People used candles first.'], 'candle'),
    k(2, ['Watter een is nuut?', 'Which one is new?'], ['Selfoon', 'Cellphone'], [['Kers', 'Candle'], ['Klipmeul', 'Grinding stone'], ['Ossewa', 'Ox-wagon']], ['Selfone is baie nuut.', 'Cellphones are very new.'], 'mobile-phone'),
    k(2, ['Hoe lyk baie ou foto\'s?', 'How do many old photos look?'], ['Swart en wit', 'Black and white'], [['Pers en pienk', 'Purple and pink'], ['Baie helder', 'Very bright'], ['Soos prente', 'Like drawings']], ['Ou foto\'s het min kleur.', 'Old photos have little colour.'], 'framed-picture'),
    k(3, ['Wat gebeur nadat jy leer loop het?', 'What comes after you learned to walk?'], ['Skool toe gaan', 'Starting school'], [['Gebore word', 'Being born'], ['\'n Baba wees', 'Being a baby'], ['Eerste kruip', 'First crawl']], ['Eers loop, dan skool.', 'First walking, then school.']),
    k(3, ['Wat gebruik ons nou vir lig?', 'What do we use for light now?'], ['\'n Gloeilamp', 'A light bulb'], [['\'n Kers', 'A candle'], ['\'n Vuurhoutjie', 'A match'], ['\'n Flambeel', 'A torch of wood']], ['Gloeilampe gebruik elektrisiteit.', 'Light bulbs use electricity.'], 'light-bulb'),
    k(3, ['Wat is gebruik om klere te was voor wasmasjiene?', 'What was used to wash clothes before washing machines?'], ['Hande en \'n wasbord', 'Hands and a washboard'], [['\'n Selfoon en \'n laaier', 'A cellphone and a charger'], ['\'n Vliegtuig en \'n vlieënier', 'An aeroplane and a pilot'], ['\'n Mikrogolf', 'A microwave']], ['Mense het met die hand gewas.', 'People washed by hand.']),
    k(3, ['Wat help ons om oor die verlede te leer?', 'What helps us learn about the past?'], ['Ou foto\'s', 'Old photos'], [['\'n Paar nuwe skoene', 'A pair of new shoes'], ['Die weerkaart', 'The weather chart'], ['\'n Leë glas', 'An empty glass']], ['Foto\'s wys hoe dit was.', 'Photos show how it was.'], 'framed-picture'),
    k(3, ['Wat het verander?', 'What has changed?'], ['Hoe ons lig maak', 'How we make light'], [['Dat ons slaap', 'That we sleep'], ['Dat ons eet', 'That we eat'], ['Dat ons lag', 'That we laugh']], ['Slaap en eet is dieselfde, lig het verander.', 'Sleeping and eating are the same; light has changed.']),
    k(4, ['Watter een is die oudste?', 'Which one is the oldest?'], ['Klipmeul', 'Grinding stone'], [['\'n Moderne rekenaar', 'A modern computer'], ['Selfoon', 'Cellphone'], ['Mikrogolf', 'Microwave']], ['Klipmeule is baie oud.', 'Grinding stones are very old.']),
    k(4, ['Sit in volgorde: skool toe, gebore, loop.', 'Put in order: school, born, walking.'], ['Gebore, loop, skool', 'Born, walking, school'], [['Skool, gebore, loop', 'School, born, walking'], ['Loop, skool, gebore', 'Walking, school, born'], ['Skool, loop, gebore', 'School, walking, born']], ['Dit is die volgorde van jou lewe.', 'This is the order of your life.']),
    k(4, ['Wat bly dieselfde oor al die jare?', 'What stays the same over the years?'], ['Ons het kos nodig', 'We need food'], [['Ons gebruik kerse', 'We use candles'], ['Ons ry ossewaens', 'We ride ox-wagons'], ['Ons het geen foto\'s nie', 'We have no photos']], ['Mense het altyd kos nodig gehad.', 'People have always needed food.']),
    k(5, ['\'n Foto is swart en wit. Wat weet ons waarskynlik?', 'A photo is black and white. What do we probably know?'], ['Dit is baie oud', 'It is very old'], [['Dit is van gister', 'It is from yesterday'], ['Dit is van \'n selfoon', 'It is from a new phone'], ['Dit is \'n prent', 'It is a drawing']], ['Ou foto\'s was meestal swart en wit.', 'Old photos were mostly black and white.']),
  ],
};

// ───────────────────────── Unit 36: recycling and pollution ─────────────────────────

const bin = (cx: number, fill: string, item: string) => `
<path d="M${cx - 34} 160 h68 l-7 100 h-54Z" fill="${fill}" stroke="#333" stroke-width="2"/>
<rect x="${cx - 38}" y="150" width="76" height="12" rx="3" fill="${fill}" stroke="#333" stroke-width="2"/>
<path d="M${cx - 14} 180 v60M${cx} 180 v60M${cx + 14} 180 v60" stroke="#333" stroke-opacity=".25" stroke-width="3"/>
${item}`;

const BINS = `
<rect x="0" y="0" width="400" height="300" fill="#eef6e2"/>
<rect x="0" y="260" width="400" height="40" fill="#cfd8c0"/>
${bin(60, '#8fb4ee', '<rect x="42" y="82" width="36" height="50" fill="#fff" stroke="#333" stroke-width="2"/><path d="M48 94h24M48 104h24M48 114h16" stroke="#333" stroke-width="2"/>')}
${bin(150, '#8fd19e', '<rect x="142" y="78" width="16" height="22" fill="#6bbf80" stroke="#333" stroke-width="2"/><rect x="132" y="98" width="36" height="42" rx="6" fill="#6bbf80" stroke="#333" stroke-width="2"/>')}
${bin(250, '#f6b36b', '<rect x="241" y="76" width="18" height="10" fill="#e8574a" stroke="#333" stroke-width="2"/><rect x="237" y="86" width="26" height="52" rx="8" fill="#cfe8f7" stroke="#333" stroke-width="2"/>')}
${bin(340, '#b8c0c8', '<rect x="324" y="92" width="32" height="44" fill="#e0e4e8" stroke="#333" stroke-width="2"/><ellipse cx="340" cy="92" rx="16" ry="5" fill="#f4f6f8" stroke="#333" stroke-width="2"/><path d="M324 104 h32M324 124 h32" stroke="#333" stroke-width="1.5"/>')}
`;

const U36: Unit = {
  id: 'life-g-recycle',
  title: B('Herwinning en besoedeling', 'Recycling and pollution'),
  blurb: B('Wat doen ons met rommel, en hoe help ons die aarde?', 'What do we do with rubbish, and how do we help the Earth?'),
  pic: 'recycling-symbol',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Recycling' }, { grade: 3, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Pollution' }],
  pages: [
    {
      title: B('Rommel', 'Rubbish'),
      text: B(
        'Ons maak elke dag rommel. Die rommel gaan na \'n stortingsterrein. Te veel rommel maak die grond, water en diere siek.',
        'We make rubbish every day. The rubbish goes to a dump. Too much rubbish harms the land, the water and animals.',
      ),
      pic: 'wastebasket',
    },
    {
      title: B('Verminder, hergebruik, herwin', 'Reduce, reuse, recycle'),
      text: B(
        'Verminder is om minder te gebruik. Hergebruik is om weer te gebruik. Herwin is om uit ou papier, glas, plastiek en blikkies iets nuuts te maak.',
        'Reduce means to use less. Reuse means to use again. Recycle means to make something new from old paper, glass, plastic and tins.',
      ),
      diagram: {
        svg: BINS,
        parts: [
          part('paper', 60, 210, ['Papier', 'Paper'], ['Ou papier word nuwe papier.', 'Old paper becomes new paper.']),
          part('glass', 150, 210, ['Glas', 'Glass'], ['Glasbottels kan herwin word.', 'Glass bottles can be recycled.']),
          part('plastic', 250, 210, ['Plastiek', 'Plastic'], ['Plastiekbottels kan herwin word.', 'Plastic bottles can be recycled.']),
          part('tins', 340, 210, ['Blikkies', 'Tins'], ['Blikkies kan herwin word.', 'Tins can be recycled.']),
        ],
      },
    },
    {
      title: B('Kompos', 'Compost'),
      text: B(
        'Piesangskille en blare vrot en word kompos. Kompos voed die grond. Plante groei mooi daarin.',
        'Banana peels and leaves rot and become compost. Compost feeds the soil. Plants grow well in it.',
      ),
      pic: 'banana',
      fun: B('Erdwurms help kos vrot maak.', 'Earthworms help rot food scraps.'),
    },
    {
      title: B('Besoedeling', 'Pollution'),
      text: B(
        'Besoedeling is vuilgoed wat skade doen. Rommel in \'n rivier is watersoedeling. Rook is lugbesoedeling. Harde geraas is geraasbesoedeling.',
        'Pollution is dirt that does harm. Rubbish in a river is water pollution. Smoke is air pollution. Loud noise is noise pollution.',
      ),
      pic: 'factory',
    },
  ],
  asks: [
    k(1, ['Watter een kan herwin word?', 'Which one can be recycled?'], ['\'n Glasbottel', 'A glass bottle'], [['\'n Piesangskil', 'A banana peel'], ['\'n Gebruikte snesie', 'A used tissue'], ['Oorskietkos', 'Leftover food']], ['Glas kan herwin word.', 'Glass can be recycled.'], 'recycling-symbol'),
    k(1, ['Wat beteken hergebruik?', 'What does reuse mean?'], ['Weer gebruik', 'Use again'], [['Weggooi', 'Throw away'], ['Verbrand', 'Burn'], ['Breek', 'Break']], ['Hergebruik beteken weer gebruik.', 'Reuse means to use again.']),
    k(1, ['Wat beteken verminder?', 'What does reduce mean?'], ['Minder gebruik', 'Use less'], [['Meer koop', 'Buy more'], ['Alles weggooi', 'Throw everything away'], ['Alles breek', 'Break everything']], ['Verminder beteken minder gebruik.', 'Reduce means to use less.']),
    k(1, ['Waar gaan piesangskille heen?', 'Where do banana peels go?'], ['Kompos', 'Compost'], [['\'n Rivier', 'A river'], ['\'n Straat', 'A street'], ['\'n Skoenboks', 'A shoe box']], ['Skille vrot en word kompos.', 'Peels rot and become compost.'], 'banana'),
    k(2, ['Wat is rook uit \'n fabriek?', 'What is smoke from a factory?'], ['Lugbesoedeling', 'Air pollution'], [['Kompos', 'Compost'], ['Herwinning', 'Recycling'], ['Water', 'Water']], ['Rook maak die lug vuil.', 'Smoke makes the air dirty.'], 'factory'),
    k(2, ['Rommel in \'n rivier is …', 'Rubbish in a river is …'], ['Watersoedeling', 'Water pollution'], [['Lugbesoedeling', 'Air pollution'], ['Kompos', 'Compost'], ['Herwinning', 'Recycling']], ['Dit maak die water vuil.', 'It makes the water dirty.']),
    k(2, ['Wat doen kompos?', 'What does compost do?'], ['Voed die grond', 'Feeds the soil'], [['Maak die lug vuil', 'Makes the air dirty'], ['Maak water warm', 'Makes water hot'], ['Maak harde geraas', 'Makes loud noise']], ['Plante groei goed in kompos.', 'Plants grow well in compost.']),
    k(2, ['Wat van hierdie kan herwin word?', 'Which of these can be recycled?'], ['\'n Blikkie', 'A tin'], [['\'n Appelkoerns', 'An apple core'], ['\'n Vuil tissue', 'A dirty tissue'], ['Oorskiet pap', 'Leftover porridge']], ['Blikkies kan herwin word.', 'Tins can be recycled.']),
    k(2, ['Hard musiek in die nag is …', 'Very loud music at night is …'], ['Geraasbesoedeling', 'Noise pollution'], [['Watersoedeling', 'Water pollution'], ['Herwinning', 'Recycling'], ['Kompos', 'Compost']], ['Te hard geraas is ook besoedeling.', 'Too much noise is pollution too.']),
    k(3, ['Jy gebruik \'n konfytfles weer vir potlode. Dit is …', 'You use a jam jar again to hold pencils. This is …'], ['Hergebruik', 'Reuse'], [['Verminder', 'Reduce'], ['Besoedeling', 'Pollution'], ['Kompos', 'Compost']], ['Jy gebruik dit weer.', 'You use it again.']),
    k(3, ['Ou papier word nuwe papier. Dit is …', 'Old paper becomes new paper. This is …'], ['Herwinning', 'Recycling'], [['Besoedeling', 'Pollution'], ['Kompos', 'Compost'], ['Weggooi', 'Throwing away']], ['Herwin maak iets nuuts uit iets ou.', 'Recycling makes something new from something old.'], 'recycling-symbol'),
    k(3, ['Hoe verminder jy rommel by die winkel?', 'How do you reduce rubbish at the shop?'], ['Bring jou eie sak', 'Bring your own bag'], [['Neem baie sakkies', 'Take many bags'], ['Gooi sakkies weg', 'Throw bags away'], ['Koop meer verpakking', 'Buy more packaging']], ['Een sak dra baie, en jy gebruik dit weer.', 'One bag carries a lot, and you use it again.']),
    k(3, ['Hoekom is rommel in die see sleg?', 'Why is rubbish in the sea bad?'], ['Dit maak diere siek', 'It harms animals'], [['Dit maak vis groter', 'It makes fish bigger'], ['Dit maak die see warm', 'It makes the sea warm'], ['Dit help visse swem', 'It helps fish swim']], ['Diere eet of raak vas in rommel.', 'Animals eat it or get stuck in it.']),
    k(3, ['Wat gebeur met blare wat vrot?', 'What happens to leaves that rot?'], ['Hulle word kompos', 'They become compost'], [['Hulle word glas', 'They become glass'], ['Hulle word blikkies', 'They become tins'], ['Hulle word plastiek', 'They become plastic']], ['Vrot blare word kompos.', 'Rotting leaves become compost.']),
    k(4, ['\'n Maat gooi \'n blikkie in die asblik. Wat sê jy?', 'A friend throws a tin in the bin. What do you say?'], ['Blikkies kan herwin word', 'Tins can be recycled'], [['Blikkies kan kompos word', 'Tins can become compost'], ['Blikkies is lug', 'Tins are air'], ['Blikkies kan nie gebruik word nie', 'Tins can never be used']], ['Blik kan nuut gemaak word.', 'Tin can be made into something new.']),
    k(4, ['Watter een is NIE herwinning nie?', 'Which one is NOT recycling?'], ['\'n Skil in die kompos gooi', 'Putting a peel in the compost'], [['Papier in die papierblik gooi', 'Putting paper in the paper bin'], ['\'n Bottel in die glasblik gooi', 'Putting a bottle in the glass bin'], ['\'n Blikkie in die blikbak gooi', 'Putting a tin in the tin bin']], ['Kompos is iets anders as herwinning.', 'Compost is different from recycling.']),
    k(4, ['Watter een maak die lug vuil?', 'Which one makes the air dirty?'], ['Rook', 'Smoke'], [['Kompos', 'Compost'], ['Papier', 'Paper'], ['Glas', 'Glass']], ['Rook is lugbesoedeling.', 'Smoke is air pollution.']),
    k(5, ['Watter een help die aarde die meeste?', 'Which one helps the Earth most?'], ['Minder rommel maak', 'Making less rubbish'], [['Meer rommel maak', 'Making more rubbish'], ['Rommel in die vleiland gooi', 'Throwing rubbish on the veld'], ['Plastiek verbrand', 'Burning plastic']], ['As ons minder gebruik, is daar minder rommel.', 'If we use less, there is less rubbish.']),
  ],
};

// ───────────────────────── Unit 37: products and processes ─────────────────────────

const SUGAR = `
<rect x="0" y="0" width="400" height="300" fill="#fffbea"/>
<g fill="#fff" stroke="#333" stroke-width="3"><circle cx="50" cy="150" r="32"/><circle cx="125" cy="150" r="32"/><circle cx="200" cy="150" r="32"/><circle cx="275" cy="150" r="32"/><circle cx="350" cy="150" r="32"/></g>
<g stroke="#333" stroke-width="3" fill="#333"><path d="M84 150 h6M159 150 h6M234 150 h6M309 150 h6"/><path d="M92 150 l-8 -6v12Z M167 150 l-8 -6v12Z M242 150 l-8 -6v12Z M317 150 l-8 -6v12Z" transform="translate(0 0)"/></g>
<g stroke="#333" stroke-width="2"><path d="M40 170 L44 125" stroke="#6bbf80" stroke-width="6"/><path d="M52 170 L54 120" stroke="#6bbf80" stroke-width="6"/><path d="M62 170 L58 128" stroke="#6bbf80" stroke-width="6"/></g>
<path d="M36 128 l8 -12 l8 10 l8 -12" fill="none" stroke="#3e8e41" stroke-width="3"/>
<circle cx="113" cy="150" r="13" fill="#c9ced4" stroke="#333" stroke-width="2"/><circle cx="137" cy="150" r="13" fill="#c9ced4" stroke="#333" stroke-width="2"/>
<path d="M186 150 h28 l-4 22 h-20Z" fill="#8a6a3a" stroke="#333" stroke-width="2"/>
<path d="M194 140 q-4 -8 0 -14M206 140 q-4 -8 0 -14" fill="none" stroke="#aaa" stroke-width="2"/>
<g fill="#fff" stroke="#333" stroke-width="1.5"><rect x="262" y="148" width="8" height="8"/><rect x="274" y="141" width="8" height="8"/><rect x="278" y="155" width="8" height="8"/><rect x="266" y="160" width="8" height="8"/></g>
<path d="M336 170 q-6 -30 6 -40 h16 q12 10 6 40Z" fill="#f4e7c8" stroke="#333" stroke-width="2"/>
`;

const U37: Unit = {
  id: 'life-g-products',
  title: B('Produkte en prosesse', 'Products and processes'),
  blurb: B('Hoe word suikerriet suiker en klei \'n baksteen?', 'How does sugarcane become sugar and clay become a brick?'),
  pic: 'brick',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Products and processes' }],
  pages: [
    {
      title: B('Dinge van plante', 'Things from plants'),
      text: B(
        'Plante gee ons baie produkte. Katoen word klere. Hout word papier. Mielies word mieliemeel. Suikerriet word suiker.',
        'Plants give us many products. Cotton becomes clothes. Wood becomes paper. Maize becomes mealie meal. Sugarcane becomes sugar.',
      ),
      pic: 'ear-of-corn',
      fun: B('\'n Produk is iets wat gemaak of gekweek word.', 'A product is something that is made or grown.'),
    },
    {
      title: B('Van suikerriet tot suiker', 'From sugarcane to sugar'),
      text: B(
        'Dit is \'n proses, stap vir stap. Eers sny ons die riet. Dan word dit gepars. Die sap word gekook. Dit word suikerkristalle. Laaste word dit verpak.',
        'It is a process, step by step. First we cut the cane. Then it is crushed. The juice is boiled. It becomes sugar crystals. Last it is packed.',
      ),
      diagram: {
        svg: SUGAR,
        parts: [
          part('cut', 50, 150, ['1. Sny', '1. Cut'], ['Die riet word in die veld gesny.', 'The cane is cut in the field.']),
          part('crush', 125, 150, ['2. Pars', '2. Crush'], ['Rollers pars die sap uit.', 'Rollers squeeze out the juice.']),
          part('boil', 200, 150, ['3. Kook', '3. Boil'], ['Die sap word gekook.', 'The juice is boiled.']),
          part('crystals', 275, 150, ['4. Kristalle', '4. Crystals'], ['Suikerkristalle vorm.', 'Sugar crystals form.']),
          part('pack', 350, 150, ['5. Verpak', '5. Pack'], ['Die suiker gaan in sakke.', 'The sugar goes into bags.']),
        ],
      },
    },
    {
      title: B('Dinge uit die aarde', 'Things from the earth'),
      text: B(
        'Die aarde gee ons klei, steenkool, sout, goud en diamante. Suid-Afrika het baie goud en diamante.',
        'The earth gives us clay, coal, salt, gold and diamonds. South Africa has a lot of gold and diamonds.',
      ),
      pic: 'gem-stone',
    },
    {
      title: B('Van klei tot baksteen', 'From clay to brick'),
      text: B(
        'Eers grawe ons klei. Dan meng ons dit met water. Ons vorm dit. Ons droog dit. Laaste bak ons dit in \'n baie warm oond. Nou is dit \'n harde baksteen.',
        'First we dig clay. Then we mix it with water. We shape it. We dry it. Last we bake it in a very hot oven. Now it is a hard brick.',
      ),
      pic: 'brick',
      fun: B('Die warm oond vir bakstene heet \'n steenoond.', 'The hot oven for bricks is called a kiln.'),
    },
  ],
  asks: [
    k(1, ['Waaruit kom suiker?', 'What does sugar come from?'], ['Suikerriet', 'Sugarcane'], [['Klei', 'Clay'], ['Katoen', 'Cotton'], ['Sout', 'Salt']], ['Suiker word van suikerriet gemaak.', 'Sugar is made from sugarcane.']),
    k(1, ['Waaruit maak ons \'n baksteen?', 'What do we make a brick from?'], ['Klei', 'Clay'], [['Suikerriet', 'Sugarcane'], ['Katoen', 'Cotton'], ['Melk', 'Milk']], ['Klei word bakstene.', 'Clay becomes bricks.'], 'brick'),
    k(1, ['Waaruit maak ons papier?', 'What do we make paper from?'], ['Hout', 'Wood'], [['Klei', 'Clay'], ['Sout', 'Salt'], ['Goud', 'Gold']], ['Hout word papier.', 'Wood becomes paper.'], 'memo'),
    k(1, ['Wat is die eerste stap vir suiker?', 'What is the first step for sugar?'], ['Sny die riet', 'Cut the cane'], [['Pak die sak', 'Pack the bag'], ['Kook die sap', 'Boil the juice'], ['Eet die suiker', 'Eat the sugar']], ['Eers sny ons die riet.', 'First we cut the cane.']),
    k(2, ['Wat kom van katoen?', 'What comes from cotton?'], ['Klere', 'Clothes'], [['Bakstene', 'Bricks'], ['Goud', 'Gold'], ['Sout', 'Salt']], ['Katoen word tot klere gemaak.', 'Cotton is made into clothes.'], 't-shirt'),
    k(2, ['Wat gebeur nadat die riet gepars is?', 'What happens after the cane is crushed?'], ['Die sap word gekook', 'The juice is boiled'], [['Die riet word weer gesny', 'The cane is cut again'], ['Die suiker word geëet', 'The sugar is eaten'], ['Die sap word weggegooi', 'The juice is thrown away']], ['Na die pars kook ons die sap.', 'After crushing we boil the juice.']),
    k(2, ['Waar bak ons bakstene?', 'Where do we bake bricks?'], ['In \'n steenoond', 'In a kiln'], [['In die yskas', 'In the fridge'], ['In \'n rivier', 'In a river'], ['In \'n boek', 'In a book']], ['\'n Steenoond is baie warm.', 'A kiln is very hot.']),
    k(2, ['Wat is \'n proses?', 'What is a process?'], ['Stappe in volgorde', 'Steps in order'], [['\'n Soort kos', 'A kind of food'], ['\'n Soort klei', 'A kind of clay'], ['\'n Plek', 'A place']], ['\'n Proses is stap vir stap.', 'A process is step by step.']),
    k(2, ['Watter een kom uit die aarde?', 'Which one comes from the earth?'], ['Steenkool', 'Coal'], [['Katoen', 'Cotton'], ['Mieliemeel', 'Mealie meal'], ['Papier', 'Paper']], ['Steenkool word uit die grond gegrawe.', 'Coal is dug out of the ground.']),
    k(3, ['Watter een kom van \'n plant?', 'Which one comes from a plant?'], ['Mielies', 'Mealies'], [['Goud', 'Gold'], ['Diamant', 'Diamond'], ['Steenkool', 'Coal']], ['Mielies is plante.', 'Maize is a plant.'], 'ear-of-corn'),
    k(3, ['Wat gebeur eerste met klei?', 'What happens first to clay?'], ['Ons grawe dit', 'We dig it'], [['Ons bak dit', 'We bake it'], ['Ons bou \'n huis', 'We build a house'], ['Ons verpak dit', 'We pack it']], ['Eers grawe ons die klei.', 'First we dig the clay.']),
    k(3, ['Wat meng ons met klei?', 'What do we mix with clay?'], ['Water', 'Water'], [['Sout', 'Salt'], ['Suiker', 'Sugar'], ['Melk', 'Milk']], ['Klei en water maak sagte klei.', 'Clay and water make soft clay.']),
    k(3, ['Wat kry ons as ons sap kook?', 'What do we get when we boil the juice?'], ['Suikerkristalle', 'Sugar crystals'], [['Goudmunte', 'Gold coins'], ['Papierpulp', 'Paper pulp'], ['Nat klei en sand', 'Wet clay and sand']], ['Die water verdamp en kristalle bly.', 'The water goes away and crystals remain.']),
    k(3, ['Watter een is \'n kosbare klip uit die grond?', 'Which one is a precious stone from the ground?'], ['Diamant', 'Diamond'], [['Katoen', 'Cotton'], ['Hout', 'Wood'], ['Suiker', 'Sugar']], ['Kimberley is bekend vir diamante.', 'Kimberley is known for diamonds.'], 'gem-stone'),
    k(4, ['Sit in volgorde: bak, vorm, grawe.', 'Put in order: bake, shape, dig.'], ['Grawe, vorm, bak', 'Dig, shape, bake'], [['Bak, vorm, grawe', 'Bake, shape, dig'], ['Vorm, grawe, bak', 'Shape, dig, bake'], ['Bak, grawe, vorm', 'Bake, dig, shape']], ['Eers grawe, dan vorm, laaste bak.', 'First dig, then shape, last bake.']),
    k(4, ['Sit in volgorde: pars, sny, kook.', 'Put in order: crush, cut, boil.'], ['Sny, pars, kook', 'Cut, crush, boil'], [['Pars, sny, kook', 'Crush, cut, boil'], ['Kook, pars, sny', 'Boil, crush, cut'], ['Kook, sny, pars', 'Boil, cut, crush']], ['Dit is die volgorde van die proses.', 'This is the order of the process.']),
    k(4, ['Wat is die laaste stap vir suiker?', 'What is the last step for sugar?'], ['Verpak', 'Pack it'], [['Sny', 'Cut it'], ['Pars', 'Crush it'], ['Kook', 'Boil it']], ['Die suiker gaan laaste in sakke.', 'The sugar goes into bags last.']),
    k(5, ['Hoekom word \'n baksteen gebak?', 'Why is a brick baked?'], ['Om hard te word', 'To get hard'], [['Om sag te word', 'To get soft'], ['Om nat te word', 'To get wet'], ['Om te smelt', 'To melt away']], ['Die hitte maak die klei hard soos klip.', 'The heat makes the clay hard like stone.']),
  ],
};

// ───────────────────────── Unit 38: colour, shape and art ─────────────────────────

const slice = (a0: number, a1: number, fill: string) => {
  const pt = (a: number) => `${(200 + 125 * Math.sin((a * Math.PI) / 180)).toFixed(1)} ${(150 - 125 * Math.cos((a * Math.PI) / 180)).toFixed(1)}`;
  return `<path d="M200 150 L${pt(a0)} A125 125 0 0 1 ${pt(a1)}Z" fill="${fill}" stroke="#333" stroke-width="2"/>`;
};
const WHEEL = `
<rect x="0" y="0" width="400" height="300" fill="#fbfbfb"/>
${slice(-30, 30, '#e8403a')}${slice(30, 90, '#f59a2f')}${slice(90, 150, '#f7d83a')}${slice(150, 210, '#4aae5a')}${slice(210, 270, '#3f6fd6')}${slice(270, 330, '#8a4fc0')}
<circle cx="200" cy="150" r="22" fill="#fbfbfb" stroke="#333" stroke-width="2"/>
`;

const U38: Unit = {
  id: 'life-g-colour-art',
  title: B('Kleur, vorm en kuns', 'Colour, shape and art'),
  blurb: B('Meng kleure en maak patrone soos \'n kunstenaar.', 'Mix colours and make patterns like an artist.'),
  pic: 'artist-palette',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Life Skills', topic: 'Creative Arts: Visual Art: mixing primary and secondary colours' }, { grade: 2, term: 1, subject: 'Life Skills', topic: 'Creative Arts: Visual Art: warm and cool colours, shape and line' }],
  pages: [
    {
      title: B('Primêre en sekondêre kleure', 'Primary and secondary colours'),
      text: B(
        'Rooi, geel en blou is primêre kleure. Rooi en geel maak oranje. Geel en blou maak groen. Blou en rooi maak pers. Oranje, groen en pers is sekondêre kleure.',
        'Red, yellow and blue are primary colours. Red and yellow make orange. Yellow and blue make green. Blue and red make purple. Orange, green and purple are secondary colours.',
      ),
      diagram: {
        svg: WHEEL,
        parts: [
          part('red', 200, 78, ['Rooi', 'Red'], ['Rooi is \'n primêre kleur.', 'Red is a primary colour.']),
          part('orange', 262, 112, ['Oranje', 'Orange'], ['Rooi en geel maak oranje.', 'Red and yellow make orange.']),
          part('yellow', 262, 190, ['Geel', 'Yellow'], ['Geel is \'n primêre kleur.', 'Yellow is a primary colour.']),
          part('green', 200, 225, ['Groen', 'Green'], ['Geel en blou maak groen.', 'Yellow and blue make green.']),
          part('blue', 138, 190, ['Blou', 'Blue'], ['Blou is \'n primêre kleur.', 'Blue is a primary colour.']),
          part('purple', 138, 112, ['Pers', 'Purple'], ['Blou en rooi maak pers.', 'Blue and red make purple.']),
        ],
      },
    },
    {
      title: B('Warm en koel kleure', 'Warm and cool colours'),
      text: B(
        'Rooi, oranje en geel is warm kleure. Hulle lyk soos vuur en son. Blou, groen en pers is koel kleure. Hulle lyk soos water en gras.',
        'Red, orange and yellow are warm colours. They look like fire and the sun. Blue, green and purple are cool colours. They look like water and grass.',
      ),
      pic: 'artist-palette',
    },
    {
      title: B('Lyne, vorms en patrone', 'Lines, shapes and patterns'),
      text: B(
        '\'n Kunstenaar gebruik lyne en vorms. \'n Patroon herhaal dieselfde vorm. Ndebele-vroue verf dapper patrone op muurs. Kralewerk maak ook patrone.',
        'An artist uses lines and shapes. A pattern repeats the same shape. Ndebele women paint bold patterns on walls. Beadwork makes patterns too.',
      ),
      pic: 'paintbrush',
    },
    {
      title: B('Voor en agter', 'In front and behind'),
      text: B(
        'Dinge kan oorvleuel. Wat voor is, wys heeltemal. Wat agter is, word half toegemaak. Dit wys wat naby en ver is.',
        'Shapes can overlap. The shape in front shows fully. The shape behind is partly hidden. This shows what is near and far.',
      ),
      pic: 'framed-picture',
    },
  ],
  asks: [
    k(1, ['Watter kleur maak blou en geel?', 'What colour do blue and yellow make?'], ['Groen', 'Green'], [['Pers', 'Purple'], ['Oranje', 'Orange'], ['Rooi', 'Red']], ['Blou en geel maak groen.', 'Blue and yellow make green.']),
    k(1, ['Watter kleur maak rooi en geel?', 'What colour do red and yellow make?'], ['Oranje', 'Orange'], [['Groen', 'Green'], ['Pers', 'Purple'], ['Blou', 'Blue']], ['Rooi en geel maak oranje.', 'Red and yellow make orange.']),
    k(1, ['Watter kleur maak blou en rooi?', 'What colour do blue and red make?'], ['Pers', 'Purple'], [['Groen', 'Green'], ['Oranje', 'Orange'], ['Geel', 'Yellow']], ['Blou en rooi maak pers.', 'Blue and red make purple.']),
    k(1, ['Watter een is \'n primêre kleur?', 'Which one is a primary colour?'], ['Rooi', 'Red'], [['Groen', 'Green'], ['Oranje', 'Orange'], ['Pers', 'Purple']], ['Rooi, geel en blou is primêr.', 'Red, yellow and blue are primary.']),
    k(2, ['Watter een is \'n warm kleur?', 'Which one is a warm colour?'], ['Oranje', 'Orange'], [['Blou', 'Blue'], ['Groen', 'Green'], ['Pers', 'Purple']], ['Oranje lyk soos vuur.', 'Orange looks like fire.']),
    k(2, ['Watter een is \'n koel kleur?', 'Which one is a cool colour?'], ['Blou', 'Blue'], [['Rooi', 'Red'], ['Oranje', 'Orange'], ['Geel', 'Yellow']], ['Blou lyk soos water.', 'Blue looks like water.']),
    k(2, ['Wat is \'n patroon?', 'What is a pattern?'], ['Iets wat herhaal', 'Something that repeats'], [['Een enkele groot swart kol', 'One single big black spot'], ['\'n Skoen in \'n boks', 'A shoe in a box'], ['\'n Skaduwee', 'A shadow']], ['\'n Patroon herhaal dieselfde vorm.', 'A pattern repeats the same shape.']),
    k(2, ['Wat maak kralewerk?', 'What does beadwork make?'], ['Patrone', 'Patterns'], [['Reën', 'Rain'], ['Kos', 'Food'], ['Geraas', 'Noise']], ['Klein krale vorm patrone.', 'Small beads form patterns.']),
    k(2, ['Waarmee verf ons?', 'What do we paint with?'], ['\'n Kwas', 'A brush'], [['\'n Skêr', 'Scissors'], ['\'n Lepel', 'A spoon'], ['\'n Sleutel', 'A key']], ['Ons verf met \'n kwas.', 'We paint with a brush.'], 'paintbrush'),
    k(3, ['Watter een is NIE \'n primêre kleur nie?', 'Which one is NOT a primary colour?'], ['Groen', 'Green'], [['Rooi', 'Red'], ['Geel', 'Yellow'], ['Blou', 'Blue']], ['Groen word gemeng.', 'Green is mixed.']),
    k(3, ['Waar verf Ndebele-vroue patrone?', 'Where do Ndebele women paint patterns?'], ['Op huismure', 'On house walls'], [['Op wolke', 'On clouds'], ['Op water', 'On water'], ['Op bome se wortels', 'On tree roots']], ['Hulle verf dapper patrone op muurs.', 'They paint bold patterns on walls.']),
    k(3, ['Watter kleur is koel?', 'Which colour is cool?'], ['Groen', 'Green'], [['Rooi', 'Red'], ['Geel', 'Yellow'], ['Oranje', 'Orange']], ['Groen lyk soos gras.', 'Green looks like grass.']),
    k(3, ['Wat is oorvleuel?', 'What is overlapping?'], ['Een vorm oor \'n ander', 'One shape over another'], [['Twee baie verskillende kleure', 'Two very different colours'], ['\'n Pen en \'n potlood', 'A pen and a pencil'], ['\'n Skuif', 'A drawer']], ['Die vorm agter is half toe.', 'The shape behind is half hidden.']),
    k(4, ['Watter twee kleure maak oranje?', 'Which two colours make orange?'], ['Rooi en geel', 'Red and yellow'], [['Blou en geel', 'Blue and yellow'], ['Blou en rooi', 'Blue and red'], ['Groen en rooi', 'Green and red']], ['Twee primêre kleure maak oranje.', 'Two primary colours make orange.']),
    k(4, ['Jy het net rooi, geel en blou. Hoe kry jy groen?', 'You only have red, yellow and blue. How do you get green?'], ['Meng geel en blou', 'Mix yellow and blue'], [['Meng rooi en geel', 'Mix red and yellow'], ['Meng rooi en blou', 'Mix red and blue'], ['Gebruik net rooi', 'Use only red']], ['Geel en blou maak groen.', 'Yellow and blue make green.']),
    k(4, ['Watter groep is almal warm?', 'Which group is all warm?'], ['Rooi, oranje, geel', 'Red, orange, yellow'], [['Blou, groen, pers', 'Blue, green, purple'], ['Rooi, blou, groen', 'Red, blue, green'], ['Geel, groen, pers', 'Yellow, green, purple']], ['Rooi, oranje en geel is warm.', 'Red, orange and yellow are warm.']),
    k(5, ['Jy wil \'n koel see verf. Watter kleure kies jy?', 'You want to paint a cool sea. Which colours do you choose?'], ['Blou en groen', 'Blue and green'], [['Rooi en oranje', 'Red and orange'], ['Geel en oranje', 'Yellow and orange'], ['Rooi en geel', 'Red and yellow']], ['Koel kleure lyk soos water.', 'Cool colours look like water.']),
    k(1, ['Watter een is \'n sekondêre kleur?', 'Which one is a secondary colour?'], ['Pers', 'Purple'], [['Rooi', 'Red'], ['Geel', 'Yellow'], ['Blou', 'Blue']], ['Pers word gemeng.', 'Purple is mixed.']),
  ],
};

// ───────────────────────── Unit 39: music, drama and dance ─────────────────────────

const NOTES = `
<rect x="0" y="0" width="400" height="300" fill="#fffaf0"/>
<g stroke="#333" stroke-width="2"><path d="M20 100H380M20 120H380M20 140H380M20 160H380M20 180H380"/></g>
<g stroke="#333" stroke-width="3"><path d="M247 150V85M347 150V85"/></g>
<ellipse cx="90" cy="150" rx="19" ry="13" fill="#fff" stroke="#333" stroke-width="4" transform="rotate(-20 90 150)"/>
<ellipse cx="235" cy="150" rx="15" ry="11" fill="#fff" stroke="#333" stroke-width="3" transform="rotate(-20 235 150)"/>
<ellipse cx="335" cy="150" rx="15" ry="11" fill="#333" stroke="#333" stroke-width="3" transform="rotate(-20 335 150)"/>
<g fill="#cfe8f7" stroke="#333" stroke-width="2"><rect x="60" y="215" width="120" height="22"/><rect x="190" y="215" width="55" height="22"/><rect x="255" y="215" width="25" height="22"/></g>
<g stroke="#333" stroke-width="2"><path d="M90 215v22M120 215v22M150 215v22"/></g>
`;

const U39: Unit = {
  id: 'life-g-music',
  title: B('Musiek, drama en dans', 'Music, drama and dance'),
  blurb: B('Klap die maat, speel \'n trom en speel \'n storie.', 'Clap the beat, play a drum and act a story.'),
  pic: 'musical-note',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Life Skills', topic: 'Creative Arts: Performing Arts: steady beat, rhythm, tempo' }, { grade: 3, term: 3, subject: 'Life Skills', topic: 'Creative Arts: Performing Arts: instruments, dance and drama' }],
  pages: [
    {
      title: B('Maat en ritme', 'Beat and rhythm'),
      text: B(
        'Die maat is die bestendige klop van \'n liedjie, soos \'n hartklop. Ritme is die patroon van lang en kort klanke. Noot-vorms wys hoe lank \'n klank duur.',
        'The beat is the steady pulse of a song, like a heartbeat. Rhythm is the pattern of long and short sounds. Note shapes show how long a sound lasts.',
      ),
      diagram: {
        svg: NOTES,
        parts: [
          part('whole', 90, 150, ['Heelnoot', 'Whole note'], ['Vier maats lank.', 'Four beats long.']),
          part('half', 235, 150, ['Halfnoot', 'Half note'], ['Twee maats lank.', 'Two beats long.']),
          part('quarter', 335, 150, ['Kwartnoot', 'Quarter note'], ['Een maat lank.', 'One beat long.']),
        ],
      },
    },
    {
      title: B('Hard, sag, vinnig, stadig', 'Loud, soft, fast, slow'),
      text: B(
        'Musiek kan hard of sag wees. Dit kan vinnig of stadig wees. Klanke kan hoog of laag wees. Die tempo is hoe vinnig die musiek gaan.',
        'Music can be loud or soft. It can be fast or slow. Sounds can be high or low. The tempo is how fast the music goes.',
      ),
      pic: 'musical-note',
    },
    {
      title: B('Instrumente', 'Instruments'),
      text: B(
        'Trom en skud-rammelaar is slaginstrumente: ons slaan of skud hulle. \'n Marimba het houtlatte. \'n Kitaar het snare. \'n Fluit blaas ons.',
        'A drum and a shaker are percussion: we hit or shake them. A marimba has wooden bars. A guitar has strings. We blow a flute.',
      ),
      pic: 'drum',
      fun: B('\'n Orkes het baie instrumente wat saamspeel.', 'An orchestra has many instruments playing together.'),
    },
    {
      title: B('Drama en dans', 'Drama and dance'),
      text: B(
        'In drama speel ons \'n karakter in \'n storie. Mimiek is om sonder woorde te speel. \'n Hanpop word met die hand beweeg. Die gumboot-dans en pantsula is Suid-Afrikaanse danse.',
        'In drama we play a character in a story. Mime is acting without words. A puppet is moved by hand. The gumboot dance and pantsula are South African dances.',
      ),
      pic: 'woman-dancing',
      fun: B('Die gumboot-dans gebruik rubberstewels as trom.', 'The gumboot dance uses rubber boots as drums.'),
    },
  ],
  asks: [
    k(1, ['Hoeveel maats kry \'n kwartnoot?', 'How many beats does a quarter note get?'], ['1', '1'], [['2', '2'], ['4', '4'], ['8', '8']], ['\'n Kwartnoot is een maat.', 'A quarter note is one beat.'], 'musical-note'),
    k(1, ['Hoeveel maats kry \'n halfnoot?', 'How many beats does a half note get?'], ['2', '2'], [['1', '1'], ['3', '3'], ['6', '6']], ['\'n Halfnoot is twee maats.', 'A half note is two beats.']),
    k(1, ['Hoeveel maats kry \'n heelnoot?', 'How many beats does a whole note get?'], ['4', '4'], [['1', '1'], ['2', '2'], ['8', '8']], ['\'n Heelnoot is vier maats.', 'A whole note is four beats.']),
    k(1, ['Watter instrument slaan ons?', 'Which instrument do we hit?'], ['Trom', 'Drum'], [['Fluit', 'Flute'], ['Kitaar', 'Guitar'], ['Viool', 'Violin']], ['\'n Trom is \'n slaginstrument.', 'A drum is a percussion instrument.'], 'drum'),
    k(2, ['Watter instrument blaas ons?', 'Which instrument do we blow?'], ['Fluit', 'Flute'], [['Groot trom', 'Big drum'], ['Kitaar', 'Guitar'], ['Marimba', 'Marimba']], ['Lug gaan deur die fluit.', 'Air goes through the flute.'], 'flute'),
    k(2, ['Watter instrument het snare?', 'Which instrument has strings?'], ['Kitaar', 'Guitar'], [['Trom', 'Drum'], ['Fluit', 'Flute'], ['Skud-rammelaar', 'Shaker']], ['\'n Kitaar het snare.', 'A guitar has strings.'], 'guitar'),
    k(2, ['Wat is die maat?', 'What is the beat?'], ['Die bestendige klop', 'The steady pulse'], [['Die woorde', 'The words'], ['Die prent', 'The picture'], ['Die stilte', 'The silence']], ['Die maat is soos \'n hartklop.', 'The beat is like a heartbeat.']),
    k(2, ['Watter woord beteken sag?', 'Which word means soft?'], ['Stil', 'Quiet'], [['Hard', 'Loud'], ['Vinnig', 'Fast'], ['Hoog', 'High']], ['Sag is stil.', 'Soft is quiet.']),
    k(2, ['Wat is mimiek?', 'What is mime?'], ['Speel sonder woorde', 'Acting without words'], [['Sing hard', 'Singing loudly'], ['\'n Soort trom', 'A kind of drum'], ['\'n Soort kos', 'A kind of food']], ['Met mimiek wys jy dinge met jou liggaam.', 'In mime you show things with your body.']),
    k(3, ['Watter noot is die langste?', 'Which note is the longest?'], ['Heelnoot', 'Whole note'], [['Halfnoot', 'Half note'], ['Kwartnoot', 'Quarter note'], ['Almal ewe lank', 'All the same']], ['\'n Heelnoot duur vier maats.', 'A whole note lasts four beats.']),
    k(3, ['Wat gebruik die gumboot-dans as trom?', 'What does the gumboot dance use as a drum?'], ['Rubberstewels', 'Rubber boots'], [['Potte en panne', 'Pots and pans'], ['Hoë bome', 'Tall trees'], ['Fietse', 'Bicycles']], ['Die dansers slaan op hulle stewels.', 'The dancers slap their boots.']),
    k(3, ['Wat is tempo?', 'What is tempo?'], ['Hoe vinnig musiek gaan', 'How fast music goes'], [['Hoe hard musiek is', 'How loud music is'], ['Hoe hoog musiek is', 'How high music is'], ['Hoe mooi musiek is', 'How pretty music is']], ['Tempo is vinnig of stadig.', 'Tempo is fast or slow.']),
    k(3, ['Hoe word \'n hanpop beweeg?', 'How is a hand puppet moved?'], ['Met jou hand', 'With your hand'], [['Met jou voet', 'With your foot'], ['Met wind', 'With wind'], ['Met \'n trom', 'With a drum']], ['Jou hand sit binne die pop.', 'Your hand goes inside the puppet.']),
    k(4, ['\'n Halfnoot en twee kwartnote. Hoeveel maats?', 'One half note and two quarter notes. How many beats?'], ['4', '4'], [['3', '3'], ['5', '5'], ['2', '2']], ['2 + 1 + 1 = 4.', '2 + 1 + 1 = 4.']),
    k(4, ['Twee halfnote is soveel soos …', 'Two half notes equal …'], ['\'n Heelnoot', 'A whole note'], [['\'n Kwartnoot', 'A quarter note'], ['Twee heelnote', 'Two whole notes'], ['Drie kwartnote', 'Three quarter notes']], ['2 + 2 = 4, soos \'n heelnoot.', '2 + 2 = 4, like a whole note.']),
    k(4, ['Watter klank is hoog?', 'Which sound is high?'], ['\'n Fluitjie', 'A whistle'], [['\'n Groot trom', 'A big drum'], ['\'n Leeu se brul', 'A lion\'s roar'], ['\'n Donderslag', 'A thunderclap']], ['\'n Fluitjie klink hoog.', 'A whistle sounds high.']),
    k(4, ['Jy speel \'n storie sonder om te praat. Dit is …', 'You act a story without talking. This is …'], ['Mimiek', 'Mime'], [['Sing', 'Singing'], ['Gumboot', 'Gumboot'], ['Pantsula', 'Pantsula']], ['Mimiek gebruik net liggaamstaal.', 'Mime uses only body language.']),
    k(5, ['Hoeveel kwartnote is een heelnoot?', 'How many quarter notes make one whole note?'], ['4', '4'], [['2', '2'], ['3', '3'], ['8', '8']], ['Een heelnoot is vier maats; \'n kwartnoot is een.', 'A whole note is four beats; a quarter note is one.']),
  ],
};

// ───────────────────────── Unit 40: games and safe movement ─────────────────────────

const clock = (cx: number, hands: string) => `
<circle cx="${cx}" cy="165" r="55" fill="#fff" stroke="#333" stroke-width="3"/>
<g stroke="#333" stroke-width="3"><path d="M${cx} 115v10M${cx} 205v10M${cx - 50} 165h10M${cx + 40} 165h10"/></g>
${hands}
<circle cx="${cx}" cy="165" r="4" fill="#333"/>`;

const CLOCKS = `
<rect x="0" y="0" width="400" height="300" fill="#eef6e2"/>
${clock(100, '<path d="M100 165V128" stroke="#333" stroke-width="4"/><path d="M100 165L125 175" stroke="#333" stroke-width="3"/>')}
${clock(300, '<path d="M300 165V128" stroke="#333" stroke-width="4"/><path d="M300 165L325 175" stroke="#333" stroke-width="3"/>')}
<path d="M39 119 A82 82 0 0 1 161 119" fill="none" stroke="#e8403a" stroke-width="5"/>
<path d="M170 128 L152 130 L158 112Z" fill="#e8403a" stroke="#e8403a" stroke-width="2" stroke-linejoin="round"/>
<path d="M239 119 A82 82 0 0 1 361 119" fill="none" stroke="#3f6fd6" stroke-width="5"/>
<path d="M230 128 L248 130 L242 112Z" fill="#3f6fd6" stroke="#3f6fd6" stroke-width="2" stroke-linejoin="round"/>
`;

const U40: Unit = {
  id: 'life-g-games',
  title: B('Speletjies en veilige beweging', 'Games and safe movement'),
  blurb: B('Reëls, spanne en hoe om veilig te speel.', 'Rules, teams and how to play safely.'),
  pic: 'soccer-ball',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Life Skills', topic: 'Physical Education: games, left and right' }, { grade: 2, term: 4, subject: 'Life Skills', topic: 'Physical Education: games, rules, safe movement' }],
  pages: [
    {
      title: B('Links, regs en kloksgewys', 'Left, right and clockwise'),
      text: B(
        'Jy het \'n linkerhand en \'n regterhand. Kloksgewys draai soos die wysers van \'n horlosie. Antikloksgewys draai die ander kant toe.',
        'You have a left hand and a right hand. Clockwise turns the way the hands of a clock move. Anticlockwise turns the other way.',
      ),
      diagram: {
        svg: CLOCKS,
        parts: [
          part('cw', 100, 83, ['Kloksgewys', 'Clockwise'], ['Soos die wysers van die horlosie.', 'The way the clock hands go.']),
          part('acw', 300, 83, ['Antikloksgewys', 'Anticlockwise'], ['Die teenoorgestelde rigting.', 'The opposite direction.']),
          part('start', 100, 125, ['Begin by 12', 'Start at 12'], ['Kloksgewys gaan van 12 na 3.', 'Clockwise goes from 12 to 3.']),
        ],
      },
    },
    {
      title: B('Reëls en eerlike spel', 'Rules and fair play'),
      text: B(
        'Speletjies het reëls sodat almal veilig en eerlik speel. Wag jou beurt. Wees gaaf as jy verloor. Warm op voor jy hardloop.',
        'Games have rules so everyone plays safely and fairly. Wait your turn. Be kind when you lose. Warm up before you run.',
      ),
      pic: 'soccer-ball',
    },
    {
      title: B('Speletjies en sport', 'Games and sports'),
      text: B(
        'Ou speletjies is toutjie-spring, hinkelbaan, Kat en Muis, en Wolf, Wolf, hoe laat is dit? Sportsoorte is sokker, netbal, rugby, krieket en hokkie.',
        'Old games are skipping, hopscotch, Cat and Mouse, and What\'s the time, Mr Wolf? Sports are soccer, netball, rugby, cricket and hockey.',
      ),
      pic: 'rugby-football',
      fun: B('Krieket gebruik \'n kolf en \'n bal.', 'Cricket uses a bat and a ball.'),
    },
    {
      title: B('Beweeg veilig', 'Move safely'),
      text: B(
        'Buig jou knieë as jy land. Los spasie om jou. Swem net as \'n grootmens kyk. Swem nooit alleen nie.',
        'Bend your knees when you land. Leave space around you. Swim only when a grown-up is watching. Never swim alone.',
      ),
      pic: 'person-swimming',
    },
  ],
  asks: [
    k(1, ['Wat sê reëls?', 'What do rules do?'], ['Hou ons veilig en eerlik', 'Keep us safe and fair'], [['Maak speletjies stadig', 'Make games slow'], ['Maak mense kwaad', 'Make people cross'], ['Hou ons stil', 'Keep us still']], ['Reëls maak speletjies eerlik.', 'Rules make games fair.']),
    k(1, ['Waarmee speel jy krieket?', 'What do you play cricket with?'], ['\'n Kolf en bal', 'A bat and ball'], [['\'n Net en baadjie', 'A net and a coat'], ['\'n Fiets', 'A bicycle'], ['\'n Mat', 'A mat']], ['Krieket gebruik \'n kolf.', 'Cricket uses a bat.'], 'cricket-game'),
    k(1, ['Wat skop jy in sokker?', 'What do you kick in soccer?'], ['\'n Bal', 'A ball'], [['\'n Kolf', 'A bat'], ['\'n Tou', 'A rope'], ['\'n Net', 'A net']], ['Sokker word met die voete gespeel.', 'Soccer is played with the feet.'], 'soccer-ball'),
    k(1, ['Waar swem ons veilig?', 'When is it safe to swim?'], ['Met \'n grootmens', 'With a grown-up'], [['Alleen met jou maat', 'Alone with a friend'], ['In die donker', 'In the dark'], ['Sonder iemand', 'With nobody']], ['\'n Grootmens moet kyk.', 'A grown-up must watch.'], 'person-swimming'),
    k(2, ['Watter kant draai kloksgewys?', 'Which way is clockwise?'], ['Soos \'n horlosie', 'Like a clock'], [['Teen \'n horlosie', 'Against a clock'], ['Op en af', 'Up and down'], ['Reguit', 'Straight']], ['Kloksgewys volg die wysers.', 'Clockwise follows the hands.']),
    k(2, ['Wat doen jy met jou knieë as jy land?', 'What do you do with your knees when you land?'], ['Buig hulle', 'Bend them'], [['Maak hulle styf', 'Lock them'], ['Draai hulle', 'Twist them'], ['Sit hulle neer', 'Sit down']], ['Gebuigde knieë maak die landing sag.', 'Bent knees soften the landing.']),
    k(2, ['Wat doen jy voor jy hardloop?', 'What do you do before you run?'], ['Opwarm', 'Warm up'], [['Gaan slaap', 'Go to sleep'], ['Eet baie', 'Eat a lot'], ['Sit stil', 'Sit still']], ['Opwarm maak ons spiere reg.', 'Warming up gets muscles ready.']),
    k(2, ['Watter een gebruik \'n bal en \'n doel?', 'Which one uses a ball and a goal?'], ['Sokker', 'Soccer'], [['Toutjie-spring', 'Skipping'], ['Swem', 'Swimming'], ['Hinkelbaan', 'Hopscotch']], ['Sokker het doele.', 'Soccer has goals.'], 'soccer-ball'),
    k(2, ['Waarmee speel jy toutjie-spring?', 'What do you use for skipping?'], ['\'n Tou', 'A rope'], [['\'n Bal', 'A ball'], ['\'n Kolf', 'A bat'], ['\'n Net', 'A net']], ['Jy spring oor \'n tou.', 'You jump over a rope.']),
    k(3, ['Watter een is NIE \'n sportsoort nie?', 'Which one is NOT a sport?'], ['Slaap', 'Sleeping'], [['Netbal', 'Netball'], ['Rugby', 'Rugby'], ['Hokkie', 'Hockey']], ['Slaap is rus, nie sport nie.', 'Sleeping is rest, not sport.']),
    k(3, ['Wat beteken om te hinkel?', 'What does hop mean?'], ['Spring op een voet', 'Jump on one foot'], [['Rol op die grond', 'Roll on the ground'], ['Staan stil', 'Stand still'], ['Sit neer', 'Sit down']], ['Hinkel is op een voet spring.', 'Hopping is jumping on one foot.']),
    k(3, ['Watter een speel jy in \'n span?', 'Which one do you play in a team?'], ['Netbal', 'Netball'], [['Slaap', 'Sleeping'], ['Alleen lees', 'Reading alone'], ['Alleen teken', 'Drawing alone']], ['Netbal het twee spanne.', 'Netball has two teams.']),
    k(3, ['Waarvoor het ons spasie om ons nodig?', 'Why do we need space around us?'], ['Dat ons nie bots nie', 'So we do not bump'], [['Dat ons stadig loop', 'So we walk slowly'], ['Dat ons kan slaap', 'So we can sleep'], ['Dat ons koud kry', 'So we get cold']], ['Spasie keer ongelukke.', 'Space prevents accidents.']),
    k(3, ['Wat doen jy as jy verloor?', 'What do you do when you lose?'], ['Wees gaaf', 'Be kind'], [['Skree op hulle', 'Shout at them'], ['Weghardloop', 'Run away'], ['Skop die bal weg', 'Kick the ball away']], ['Eerlike spelers is gaaf.', 'Fair players are kind.']),
    k(4, ['Jy draai van 12 na 3 op die horlosie. Watter kant?', 'You turn from 12 to 3 on a clock. Which way?'], ['Kloksgewys', 'Clockwise'], [['Antikloksgewys', 'Anticlockwise'], ['Op', 'Up'], ['Terug', 'Back']], ['12 na 3 volg die wysers.', '12 to 3 follows the hands.']),
    k(4, ['Jy draai antikloksgewys. Jy draai …', 'You turn anticlockwise. You turn …'], ['Teen die wysers', 'Against the hands'], [['Saam met die wysers van die horlosie', 'With the hands of the clock'], ['Nie', 'Not at all'], ['Reguit', 'Straight']], ['Antikloksgewys is die ander kant.', 'Anticlockwise is the other way.']),
    k(4, ['Op \'n horlosie is 12 bo. Waar is 3?', 'On a clock 12 is at the top. Where is 3?'], ['Regs', 'On the right'], [['Links', 'On the left'], ['Bo', 'At the top'], ['Onder', 'At the bottom']], ['Die 3 is aan die regterkant.', 'The 3 is on the right-hand side.']),
    k(5, ['Niemand is naby die swembad nie. Wat doen jy?', 'Nobody is near the pool. What do you do?'], ['Swem nie', 'Do not swim'], [['Spring in', 'Jump in'], ['Swem vinnig', 'Swim fast'], ['Swem diep', 'Swim deep']], ['Swem nooit alleen nie.', 'Never swim alone.']),
  ],
};

export const UNITS_LIFE4: Unit[] = [U31, U32, U33, U34, U35, U36, U37, U38, U39, U40];
