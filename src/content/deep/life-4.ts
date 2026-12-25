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
        'Ons gemeenskap is die mense en plekke naby ons. By die biblioteek leen ons boeke en bring dit terug. By die kliniek kry ons inentings. Die polisiestasie is dag en nag oop. Almal deel hierdie plekke. Hou hulle skoon.',
        'Our community is the people and places near us. At the library we borrow books and bring them back. At the clinic we get vaccinations. The police station is open day and night. Everyone shares these places. Keep them clean.',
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
        'Die verpleegster help ons by die kliniek. Die bibliotekaris help ons om boeke te vind. Die brandweer blus vure en red mense. Die winkelier verkoop kos. Vra mooi: sê asseblief en dankie.',
        'The nurse helps us at the clinic. The librarian helps us find books. Firefighters put out fires and rescue people. The shopkeeper sells food. Ask nicely: say please and thank you.',
      ),
      pic: 'firefighter',
      fun: B('Elke mens in die gemeenskap kan iemand se helper wees.', 'Everyone in the community can be somebody’s helper.'),
    },
    {
      title: B('Vra om hulp', 'Asking for help'),
      text: B(
        'Polisie: 10111. Ambulans en brandweer: 10177. Selfoon: 112. Sê wie jy is, waar jy is en wat gebeur het. Moenie te gou aflui nie. As iets brand, gaan eers uit. Moet nooit vir die grap bel nie.',
        'Police: 10111. Ambulance and fire brigade: 10177. Cellphone: 112. Say who you are, where you are and what happened. Do not hang up too soon. If something is burning, get out first. Never phone as a joke.',
      ),
      pic: 'mobile-phone',
      fun: B('Praat stadig, dan kan die helper jou hoor.', 'Speak slowly so the helper can hear you.'),
    },
  ],
  asks: [
    k(1, ['Watter nommer is die polisie s’n?', 'Which number is for the police?'], ['10111', '10111'], [['10177', '10177'], ['11011', '11011'], ['10011', '10011']], ['Vir die polisie bel ons 10111.', 'For the police we phone 10111.'], 'police-car'),
    k(1, ['Watter nommer is die ambulans s’n?', 'Which number is for the ambulance?'], ['10177', '10177'], [['10111', '10111'], ['11077', '11077'], ['10771', '10771']], ['Vir die ambulans en die brandweer bel ons 10177.', 'For the ambulance and the fire brigade we phone 10177.'], 'ambulance'),
    k(1, ['Wat doen jy met ’n biblioteekboek as jy klaar is?', 'What do you do with a library book when you finish?'], ['Ek bring dit terug', 'I bring it back'], [['Ek hou dit', 'I keep it'], ['Ek verkoop dit', 'I sell it'], ['Ek gee dit vir ’n maat', 'I give it to a friend']], ['Ons leen die boeke. Dan kan ander dit ook lees.', 'We borrow the books. Then others can read them too.'], 'books'),
    k(1, ['Watter plek is dag en nag oop?', 'Which place is open day and night?'], ['Die polisiestasie', 'The police station'], [['Die biblioteek', 'The library'], ['Die skool', 'The school'], ['Die poskantoor', 'The post office']], ['Mense kan enige tyd die polisie se hulp nodig kry.', 'People may need help from the police at any time.']),
    k(2, ['Hoekom gaan jy na die kliniek al is jy gesond?', 'Why do you go to the clinic even when you are well?'], ['Vir ’n inenting', 'For a vaccination'], [['Om ’n boek te leen', 'To borrow a book'], ['Om brood te koop', 'To buy bread'], ['Om ’n brief te pos', 'To post a letter']], ['’n Inenting keer dat jy later siek word.', 'A vaccination stops you from getting sick later.']),
    k(2, ['Wie red mense uit ’n huis vol vlamme?', 'Who rescues people from a house in flames?'], ['Die brandweer', 'The firefighters'], [['Die polisie', 'The police'], ['Die verpleegster', 'The nurse'], ['Die winkelier', 'The shopkeeper']], ['Hulle het slange, lere en dik pakke.', 'They have hoses, ladders and thick suits.']),
    k(2, ['Watter kort nommer kan jy op ’n selfoon bel?', 'Which short number can you dial on a cellphone?'], ['112', '112'], [['121', '121'], ['211', '211'], ['102', '102']], ['112 bring jou by enige noodhulp uit.', '112 gets you through to any emergency help.'], 'mobile-phone'),
    k(2, ['Watter drie dinge sê jy vir die noodhulp?', 'Which three things do you tell the emergency helper?'], ['Wie, waar en wat', 'Who, where and what'], [['Hoekom, hoeveel en hoe', 'Why, how many and how'], ['Naam, graad en juffrou', 'Name, grade and teacher'], ['Skool, klas en maats', 'School, class and friends']], ['Wie jy is, waar jy is en wat gebeur het.', 'Who you are, where you are and what happened.']),
    k(2, ['Jy soek ’n boek. Hoe praat jy met die bibliotekaris?', 'You are looking for a book. How do you speak to the librarian?'], ['“Help my asseblief”', '“Please help me”'], [['“Gee dit gou”', '“Give it quickly”'], ['“Ek wil dit nou hê”', '“I want it now”'], ['“Jy moet soek”', '“You must look”']], ['Mense help graag as ons mooi vra.', 'People like to help when we ask nicely.']),
    k(3, ['’n Man val om en word nie wakker nie. Wie bel jy?', 'A man falls down and does not wake up. Who do you phone?'], ['Die ambulans', 'The ambulance'], [['Die polisie', 'The police'], ['Die apteek', 'The pharmacy'], ['Die skool', 'The school']], ['Hy het dadelik mediese hulp nodig: 10177.', 'He needs medical help at once: 10177.']),
    k(3, ['Iemand breek by die bure in. Watter nommer bel jy?', 'Someone breaks in next door. Which number do you phone?'], ['10111', '10111'], [['10177', '10177'], ['11077', '11077'], ['10011', '10011']], ['Dit is werk vir die polisie.', 'That is a job for the police.']),
    k(3, ['Die parkdrom is vol. Wat doen jy met jou leë bottel?', 'The park bin is full. What do you do with your empty bottle?'], ['Vat dit huis toe', 'Take it home'], [['Los dit langs die drom', 'Leave it next to the bin'], ['Druk dit in ’n bos', 'Push it into a bush'], ['Gee dit vir ’n maat', 'Give it to a friend']], ['Langs die drom waai dit weg en word dit rommel.', 'Next to the bin it blows away and becomes litter.']),
    k(3, ['Jy ken nie die straat se naam nie. Wat sê jy?', 'You do not know the street name. What do you say?'], ['Watter gebou naby is', 'Which building is near'], [['Wat jou ouma se naam is', 'What your gran’s name is'], ['Hoe oud jy is', 'How old you are'], ['Wat jy vandag dra', 'What you are wearing']], ['“Naby die skool” help die helper om jou te vind.', '“Near the school” helps the helper to find you.']),
    k(3, ['Iemand skeur bladsye uit ’n biblioteekboek. Wie kry die skade?', 'Someone tears pages out of a library book. Who loses out?'], ['Almal wat dit wil lees', 'Everyone who wants to read it'], [['Net die bibliotekaris', 'Only the librarian'], ['Net die winkelier', 'Only the shopkeeper'], ['Niemand nie', 'Nobody']], ['Ons deel die boeke, so ons kyk mooi daarna.', 'We share the books, so we look after them.']),
    k(4, ['Jy bel om hulp en lui dadelik af. Wat gaan verkeerd?', 'You phone for help and hang up at once. What goes wrong?'], ['Hulle weet nie waar nie', 'They do not know where'], [['Hulle kom te vroeg', 'They come too early'], ['Hulle bel jou skool', 'They phone your school'], ['Hulle stuur twee ambulanse', 'They send two ambulances']], ['Die helper moet eers hoor waarheen om te kom.', 'The helper must first hear where to come.']),
    k(4, ['Jou huis brand. Wat is die regte volgorde?', 'Your house is on fire. What is the right order?'], ['Gaan uit, bel dan', 'Get out, then phone'], [['Bel eers, gaan dan uit', 'Phone first, then get out'], ['Pak eers, bel dan', 'Pack first, then phone'], ['Kruip weg, bel dan', 'Hide, then phone']], ['Vuur en rook is gevaarlik. Bel van buite af.', 'Fire and smoke are dangerous. Phone from outside.']),
    k(4, ['Hoekom is dit verkeerd om 10111 vir die grap te bel?', 'Why is it wrong to phone 10111 as a joke?'], ['Iemand in nood moet wag', 'Someone in danger must wait'], [['Die foon kan breek', 'The phone can break'], ['Dit kos baie geld', 'It costs a lot of money'], ['Die nommer hou op werk', 'The number stops working']], ['Die polisie ry verniet en kan nie elders help nie.', 'The police drive for nothing and cannot help elsewhere.']),
    k(5, ['Jy het nie die rommel gegooi nie. Hoekom tel jy dit op?', 'You did not drop the litter. Why do you pick it up?'], ['Die park is almal s’n', 'The park belongs to everyone'], [['Dan is die rommel myne', 'Then the litter is mine'], ['Die drom is anders leeg', 'The bin is empty otherwise'], ['Rommel is geld werd', 'Litter is worth money']], ['As elkeen help, bly die plek lekker vir almal.', 'If each one helps, the place stays nice for everyone.']),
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
        'Vervoer bring mense en goedere van een plek na ’n ander. ’n Bus, trein of taxi wat baie mense deel, is openbare vervoer. Vragmotors bring kos tot by die winkel se deur.',
        'Transport carries people and goods from one place to another. A bus, train or taxi that many people share is public transport. Trucks bring food right to the door of the shop.',
      ),
      pic: 'bus',
      fun: B('Goedere is dinge soos kos, klere en steenkool.', 'Goods are things like food, clothes and coal.'),
    },
    {
      title: B('Vier maniere om te reis', 'Four ways to travel'),
      text: B(
        'Padvervoer ry op paaie. Spoorvervoer ry op spore en trek lang, swaar vragte. Lugvervoer is die vinnigste. Watervervoer is stadig, maar ’n skip dra duisende swaar houers oor die see.',
        'Road transport goes on roads. Rail transport runs on rails and pulls long, heavy loads. Air transport is the fastest. Water transport is slow, but a ship carries thousands of heavy containers over the sea.',
      ),
      diagram: {
        svg: TRANSPORT,
        parts: [
          part('road', 90, 88, ['Pad', 'Road'], ['’n Taxi ry op die pad.', 'A taxi drives on the road.']),
          part('air', 300, 70, ['Lug', 'Air'], ['’n Vliegtuig vlieg in die lug.', 'An aeroplane flies in the air.']),
          part('rail', 100, 225, ['Spoor', 'Rail'], ['’n Trein ry op spore.', 'A train runs on rails.']),
          part('water', 300, 230, ['Water', 'Water'], ['’n Skip dryf op die see.', 'A ship floats on the sea.']),
        ],
      },
    },
    {
      title: B('Vervoer van lank gelede', 'Transport long ago'),
      text: B(
        'Lank gelede het mense gestap of perde en donkies gery. Osse het waens met swaar vragte getrek. ’n Reis kon weke duur. Mense het meestal kos geëet wat naby gegroei het. Later het stoomtreine gekom.',
        'Long ago people walked or rode horses and donkeys. Oxen pulled wagons with heavy loads. A journey could take weeks. People mostly ate food that grew nearby. Later steam trains came.',
      ),
      pic: 'donkey',
    },
  ],
  asks: [
    k(1, ['Waar word ’n skip gelaai?', 'Where is a ship loaded?'], ['By die hawe', 'At the harbour'], [['By die stasie', 'At the station'], ['By die lughawe', 'At the airport'], ['By die taxistaanplek', 'At the taxi rank']], ['By die hawe laai groot hyskrane die houers.', 'At the harbour big cranes load the containers.'], 'ship'),
    k(1, ['Watter soort vervoer is die vinnigste?', 'Which kind of transport is the fastest?'], ['Lugvervoer', 'Air transport'], [['Padvervoer', 'Road transport'], ['Spoorvervoer', 'Rail transport'], ['Watervervoer', 'Water transport']], ['’n Vliegtuig is binne ure in ’n ander land.', 'An aeroplane reaches another country within hours.']),
    k(1, ['Wat noem ons vervoer wat baie mense deel?', 'What do we call transport that many people share?'], ['Openbare vervoer', 'Public transport'], [['Watervervoer', 'Water transport'], ['Lugvervoer', 'Air transport'], ['Vragvervoer', 'Goods transport']], ['Busse, treine en taxi’s is vir almal.', 'Buses, trains and taxis are for everyone.']),
    k(1, ['Waarop het mense gery voor daar motors was?', 'What did people ride on before there were cars?'], ['Perde en donkies', 'Horses and donkeys'], [['Busse en taxi’s', 'Buses and taxis'], ['Motorfietse', 'Motorbikes'], ['Vragmotors', 'Trucks']], ['Mense het ook ver gestap.', 'People also walked far.']),
    k(2, ['Watter een is spoorvervoer?', 'Which one is rail transport?'], ['’n Trein', 'A train'], [['’n Taxi', 'A taxi'], ['’n Skip', 'A ship'], ['’n Vragmotor', 'A truck']], ['Net ’n trein ry op spore.', 'Only a train runs on rails.']),
    k(2, ['Waar wag mense vir ’n trein?', 'Where do people wait for a train?'], ['By die stasie', 'At the station'], [['By die hawe', 'At the harbour'], ['By die lughawe', 'At the airport'], ['By die taxistaanplek', 'At the taxi rank']], ['Die trein stop langs die platform.', 'The train stops next to the platform.'], 'locomotive'),
    k(2, ['Watter een is gemaak om goedere te dra, nie passasiers nie?', 'Which one is made to carry goods, not passengers?'], ['’n Vragmotor', 'A truck'], [['’n Bus', 'A bus'], ['’n Taxi', 'A taxi'], ['’n Motorfiets', 'A motorbike']], ['Agterop is plek vir baie bokse.', 'At the back there is space for many boxes.']),
    k(2, ['Waarvoor is ’n skip die beste?', 'What is a ship best for?'], ['Swaar vragte oor die see', 'Heavy loads over the sea'], [['Vinnige reise', 'Fast journeys'], ['Kort ritte dorp toe', 'Short trips to town'], ['Kinders skool toe neem', 'Taking children to school']], ['’n Skip is stadig, maar baie sterk.', 'A ship is slow, but very strong.']),
    k(2, ['Watter een is watervervoer?', 'Which one is water transport?'], ['’n Seilboot', 'A sailing boat'], [['’n Helikopter', 'A helicopter'], ['’n Ossewa', 'An ox-wagon'], ['’n Stoomtrein', 'A steam train']], ['Die wind stoot die boot oor die water.', 'The wind pushes the boat over the water.']),
    k(3, ['Pa moet vandag nog van Kaapstad na Durban. Waarmee is hy eerste daar?', 'Dad must get from Cape Town to Durban today. What gets him there first?'], ['’n Vliegtuig', 'An aeroplane'], [['’n Trein', 'A train'], ['’n Bus', 'A bus'], ['’n Skip', 'A ship']], ['Dit is baie ver. Net lugvervoer is so vinnig.', 'It is very far. Only air transport is that fast.']),
    k(3, ['Wat bring vars brood tot by die winkel se deur?', 'What brings fresh bread right to the shop door?'], ['’n Vragmotor', 'A truck'], [['’n Trein', 'A train'], ['’n Skip', 'A ship'], ['’n Vliegtuig', 'An aeroplane']], ['Paaie loop tot by die winkel. Spore en hawens nie.', 'Roads go right up to the shop. Rails and harbours do not.']),
    k(3, ['Watter een is NIE padvervoer nie?', 'Which one is NOT road transport?'], ['’n Trein', 'A train'], [['’n Taxi', 'A taxi'], ['’n Motorfiets', 'A motorbike'], ['’n Vragmotor', 'A truck']], ['’n Trein ry op spore.', 'A train runs on rails.']),
    k(3, ['Sestig kinders gaan met een voertuig na die museum. Watter een kies julle?', 'Sixty children go to the museum in one vehicle. Which one do you choose?'], ['’n Bus', 'A bus'], [['’n Taxi', 'A taxi'], ['’n Motor', 'A car'], ['’n Motorfiets', 'A motorbike']], ['In ’n groot bus pas omtrent sestig mense.', 'A big bus holds about sixty people.']),
    k(3, ['Duisende nuwe motors kom van Japan af. Hoe kom hulle hier?', 'Thousands of new cars come from Japan. How do they get here?'], ['Met skepe', 'By ship'], [['Met treine', 'By train'], ['Met busse', 'By bus'], ['Met vragmotors', 'By truck']], ['Tussen Japan en Suid-Afrika lê die see.', 'The sea lies between Japan and South Africa.']),
    k(4, ['Watter ry gaan van stadig na vinnig?', 'Which row goes from slow to fast?'], ['Ossewa, motor, vliegtuig', 'Ox-wagon, car, aeroplane'], [['Motor, ossewa, vliegtuig', 'Car, ox-wagon, aeroplane'], ['Vliegtuig, motor, ossewa', 'Aeroplane, car, ox-wagon'], ['Ossewa, vliegtuig, motor', 'Ox-wagon, aeroplane, car']], ['’n Ossewa is so stadig soos ’n mens wat stap.', 'An ox-wagon is as slow as a person walking.']),
    k(4, ['Hoekom kan ’n trein nie melk tot by jou voordeur bring nie?', 'Why can a train not bring milk to your front door?'], ['Dit bly op die spore', 'It stays on the rails'], [['Dit dra net mense', 'It carries only people'], ['Dit is te stadig', 'It is too slow'], ['Dit ry net bedags', 'It runs only by day']], ['’n Vragmotor haal die goedere by die stasie.', 'A truck fetches the goods from the station.']),
    k(4, ['Veertig mense ry saam in een bus en los hul motors tuis. Wat gebeur?', 'Forty people share one bus and leave their cars at home. What happens?'], ['Daar is minder verkeer', 'There is less traffic'], [['Daar is meer rook', 'There is more smoke'], ['Die pad word langer', 'The road gets longer'], ['Die bus ry leeg', 'The bus drives empty']], ['Een bus neem minder plek as veertig motors.', 'One bus takes less space than forty cars.']),
    k(5, ['Hoekom het mense lank gelede min kos van ver plekke geëet?', 'Why did people long ago eat little food from faraway places?'], ['Vervoer was te stadig', 'Transport was too slow'], [['Winkels was te vol', 'Shops were too full'], ['Paaie was te vinnig', 'Roads were too fast'], ['Kos het nooit bederf nie', 'Food never went bad']], ['Vars kos sou sleg word voor die wa daar aankom.', 'Fresh food would go bad before the wagon got there.']),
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
        'Ons woon in Suid-Afrika, heel onder in Afrika. Ons land het nege provinsies. Elke provinsie het ’n naam en ’n plek op die kaart.',
        'We live in South Africa, at the very bottom of Africa. Our country has nine provinces. Each province has a name and a place on the map.',
      ),
      pic: 'globe-showing-europe-africa',
      fun: B('Kaapstad, Pretoria en Bloemfontein is ons drie hoofstede.', 'Cape Town, Pretoria and Bloemfontein are our three capital cities.'),
    },
    {
      title: B('Die nege provinsies', 'The nine provinces'),
      text: B(
        'Wes-Kaap, Oos-Kaap, Noord-Kaap, Vrystaat, KwaZulu-Natal, Noordwes, Gauteng, Limpopo en Mpumalanga. Johannesburg is in Gauteng. Durban is in KwaZulu-Natal. Kaapstad is in die Wes-Kaap. Kimberley is in die Noord-Kaap.',
        'Western Cape, Eastern Cape, Northern Cape, Free State, KwaZulu-Natal, North West, Gauteng, Limpopo and Mpumalanga. Johannesburg is in Gauteng. Durban is in KwaZulu-Natal. Cape Town is in the Western Cape. Kimberley is in the Northern Cape.',
      ),
      pic: 'world-map',
      fun: B('Die Noord-Kaap is die grootste. Gauteng is die kleinste.', 'The Northern Cape is the biggest. Gauteng is the smallest.'),
    },
    {
      title: B('Ons vlag', 'Our flag'),
      text: B(
        'Ons vlag het ses kleure: rooi, wit, blou, groen, swart en geel. Die rooi balk is bo en die blou balk onder. In die middel lê ’n groen Y. Die vlag wapper by skole, howe en die Parlement.',
        'Our flag has six colours: red, white, blue, green, black and yellow. The red band is at the top and the blue band at the bottom. In the middle lies a green Y. The flag flies at schools, courts and Parliament.',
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
        'Ons volkslied begin met “Nkosi Sikelel’ iAfrika”. Dit beteken “Here, seën Afrika”. Die lied het woorde in vyf tale, want Suid-Afrika het baie tale. Ons staan stil om respek te wys.',
        'Our national anthem begins with “Nkosi Sikelel’ iAfrika”. It means “Lord, bless Africa”. The song has words in five languages, because South Africa has many languages. We stand still to show respect.',
      ),
      pic: 'musical-note',
    },
  ],
  asks: [
    k(1, ['Hoeveel provinsies het Suid-Afrika?', 'How many provinces does South Africa have?'], ['Nege', 'Nine'], [['Sewe', 'Seven'], ['Agt', 'Eight'], ['Elf', 'Eleven']], ['Suid-Afrika het nege provinsies.', 'South Africa has nine provinces.'], 'world-map'),
    k(1, ['Hoeveel kleure het ons vlag?', 'How many colours does our flag have?'], ['Ses', 'Six'], [['Vier', 'Four'], ['Vyf', 'Five'], ['Sewe', 'Seven']], ['Rooi, wit, blou, groen, swart en geel.', 'Red, white, blue, green, black and yellow.']),
    k(1, ['Watter kleur is die groot Y op ons vlag?', 'What colour is the big Y on our flag?'], ['Groen', 'Green'], [['Wit', 'White'], ['Swart', 'Black'], ['Geel', 'Yellow']], ['Die groen Y lê in die middel van die vlag.', 'The green Y lies in the middle of the flag.']),
    k(1, ['Met watter woorde begin ons volkslied?', 'With which words does our national anthem begin?'], ['Nkosi Sikelel’ iAfrika', 'Nkosi Sikelel’ iAfrika'], [['Shosholoza', 'Shosholoza'], ['Siyahamba', 'Siyahamba'], ['Thula Baba', 'Thula Baba']], ['Dit beteken “Here, seën Afrika”.', 'It means “Lord, bless Africa”.'], 'musical-note'),
    k(2, ['In watter provinsie is Johannesburg?', 'In which province is Johannesburg?'], ['Gauteng', 'Gauteng'], [['Limpopo', 'Limpopo'], ['Vrystaat', 'Free State'], ['Noordwes', 'North West']], ['Gauteng is klein, maar baie mense woon daar.', 'Gauteng is small, but many people live there.']),
    k(2, ['In watter provinsie is Durban?', 'In which province is Durban?'], ['KwaZulu-Natal', 'KwaZulu-Natal'], [['Oos-Kaap', 'Eastern Cape'], ['Mpumalanga', 'Mpumalanga'], ['Wes-Kaap', 'Western Cape']], ['Durban lê aan die see in KwaZulu-Natal.', 'Durban lies by the sea in KwaZulu-Natal.']),
    k(2, ['Watter kleur is die onderste balk van ons vlag?', 'What colour is the bottom band of our flag?'], ['Blou', 'Blue'], [['Rooi', 'Red'], ['Groen', 'Green'], ['Geel', 'Yellow']], ['Rooi is bo en blou is onder.', 'Red is at the top and blue at the bottom.']),
    k(2, ['In hoeveel tale is die woorde van ons volkslied?', 'In how many languages are the words of our anthem?'], ['Vyf', 'Five'], [['Twee', 'Two'], ['Drie', 'Three'], ['Nege', 'Nine']], ['isiXhosa, isiZulu, Sesotho, Afrikaans en Engels.', 'isiXhosa, isiZulu, Sesotho, Afrikaans and English.']),
    k(2, ['Watter provinsie is die kleinste?', 'Which province is the smallest?'], ['Gauteng', 'Gauteng'], [['Limpopo', 'Limpopo'], ['Mpumalanga', 'Mpumalanga'], ['Noord-Kaap', 'Northern Cape']], ['Die Noord-Kaap is die grootste.', 'The Northern Cape is the biggest.']),
    k(3, ['Jy staan op Tafelberg in Kaapstad. In watter provinsie is jy?', 'You stand on Table Mountain in Cape Town. In which province are you?'], ['Wes-Kaap', 'Western Cape'], [['Oos-Kaap', 'Eastern Cape'], ['Noord-Kaap', 'Northern Cape'], ['KwaZulu-Natal', 'KwaZulu-Natal']], ['Kaapstad is in die Wes-Kaap.', 'Cape Town is in the Western Cape.']),
    k(3, ['Jy besoek die Groot Gat in Kimberley. In watter provinsie is jy?', 'You visit the Big Hole in Kimberley. In which province are you?'], ['Noord-Kaap', 'Northern Cape'], [['Vrystaat', 'Free State'], ['Noordwes', 'North West'], ['Limpopo', 'Limpopo']], ['Kimberley is in die Noord-Kaap.', 'Kimberley is in the Northern Cape.']),
    k(3, ['Die vlag hang onderstebo. Watter kleur is nou bo?', 'The flag hangs upside down. Which colour is now at the top?'], ['Blou', 'Blue'], [['Rooi', 'Red'], ['Groen', 'Green'], ['Swart', 'Black']], ['Die blou balk hoort onder.', 'The blue band belongs at the bottom.']),
    k(3, ['Watter een is ’n stad en nie ’n provinsie nie?', 'Which one is a city and not a province?'], ['Durban', 'Durban'], [['Limpopo', 'Limpopo'], ['Mpumalanga', 'Mpumalanga'], ['Vrystaat', 'Free State']], ['Durban is ’n stad in KwaZulu-Natal.', 'Durban is a city in KwaZulu-Natal.']),
    k(3, ['Waar sal jy die landsvlag sien wapper?', 'Where will you see the country’s flag flying?'], ['By die Parlement', 'At Parliament'], [['By elke bushalte', 'At every bus stop'], ['Op elke winkel', 'On every shop'], ['By elke huis', 'At every house']], ['Die vlag wapper by belangrike plekke van die land.', 'The flag flies at important places of the country.']),
    k(4, ['In watter ry is net provinsies?', 'Which row has only provinces?'], ['Gauteng, Limpopo, Vrystaat', 'Gauteng, Limpopo, Free State'], [['Durban, Gauteng, Limpopo', 'Durban, Gauteng, Limpopo'], ['Vrystaat, Kimberley, Noordwes', 'Free State, Kimberley, North West'], ['Kaapstad, Limpopo, Gauteng', 'Cape Town, Limpopo, Gauteng']], ['Durban, Kimberley en Kaapstad is stede.', 'Durban, Kimberley and Cape Town are cities.']),
    k(4, ['Thabo ry van Durban na Johannesburg. Van waar na waar gaan hy?', 'Thabo drives from Durban to Johannesburg. From where to where does he go?'], ['KwaZulu-Natal na Gauteng', 'KwaZulu-Natal to Gauteng'], [['Gauteng na KwaZulu-Natal', 'Gauteng to KwaZulu-Natal'], ['Limpopo na Gauteng', 'Limpopo to Gauteng'], ['KwaZulu-Natal na Limpopo', 'KwaZulu-Natal to Limpopo']], ['Durban is in KwaZulu-Natal en Johannesburg in Gauteng.', 'Durban is in KwaZulu-Natal and Johannesburg in Gauteng.']),
    k(4, ['Die Noord-Kaap is die grootste provinsie. Watter sin is dan waar?', 'The Northern Cape is the biggest province. Which sentence is then true?'], ['Limpopo is kleiner as die Noord-Kaap', 'Limpopo is smaller than the Northern Cape'], [['Limpopo is groter as die Noord-Kaap', 'Limpopo is bigger than the Northern Cape'], ['Hulle is presies ewe groot', 'They are exactly the same size'], ['Gauteng is groter as albei', 'Gauteng is bigger than both']], ['Al die ander provinsies is kleiner as die grootste een.', 'All the other provinces are smaller than the biggest one.']),
    k(5, ['Hoekom is ons volkslied nie net in Engels nie?', 'Why is our anthem not only in English?'], ['Hier praat mense baie tale', 'People here speak many languages'], [['Engels is te moeilik om te sing', 'English is too hard to sing'], ['Dit moet lank aanhou', 'It must last a long time'], ['Toeriste moet dit leer', 'Tourists must learn it']], ['So kan baie mense hul eie taal in die lied hoor.', 'So many people can hear their own language in the song.']),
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
        'Ons kommunikeer as een mens ’n boodskap stuur en ’n ander een dit kry. Ons praat, sing en vertel stories. Om goed te luister, kyk ons na die spreker en wag ons beurt af.',
        'We communicate when one person sends a message and another gets it. We speak, sing and tell stories. To listen well, we look at the speaker and wait our turn.',
      ),
      pic: 'speaking-head',
    },
    {
      title: B('Skryf en lees', 'Write and read'),
      text: B(
        'Die adres kom in die middel van die koevert en die posseël regs bo. Jou eie adres is die afsender s’n. ’n Brief vat dae; ’n SMS vat sekondes. ’n Advertensie wil hê jy moet iets koop. ’n Instruksie sê wat om te doen.',
        'The address goes in the middle of the envelope and the stamp top right. Your own address is the sender’s. A letter takes days; an SMS takes seconds. An advertisement wants you to buy something. An instruction says what to do.',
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
        'Dowe mense praat met gebaretaal: met hande, gesig en lyf. Party mense lees ook lippe. Padtekens gebruik prente, sodat almal hulle gou verstaan. Jou gesig wys ook hoe jy voel.',
        'Deaf people speak in sign language: with hands, face and body. Some people read lips too. Road signs use pictures, so that everyone understands them quickly. Your face also shows how you feel.',
      ),
      pic: 'waving-hand',
      fun: B('Suid-Afrikaanse Gebaretaal is een van ons twaalf amptelike tale.', 'South African Sign Language is one of our twelve official languages.'),
    },
  ],
  asks: [
    k(1, ['Waar op die koevert kom die posseël?', 'Where on the envelope does the stamp go?'], ['Regs bo', 'Top right'], [['Links bo', 'Top left'], ['Regs onder', 'Bottom right'], ['In die middel', 'In the middle']], ['In die middel moet plek wees vir die adres.', 'The middle must have space for the address.'], 'envelope'),
    k(1, ['Wat wil ’n advertensie hê?', 'What does an advertisement want?'], ['Dat jy iets koop', 'You to buy something'], [['Dat jy stilbly', 'You to be quiet'], ['Dat jy ’n brief pos', 'You to post a letter'], ['Dat jy lippe lees', 'You to read lips']], ['Winkels wys dinge mooi, sodat ons dit wil hê.', 'Shops make things look nice, so that we want them.']),
    k(1, ['Hoeveel syfers het ’n Suid-Afrikaanse poskode?', 'How many digits does a South African postcode have?'], ['Vier', 'Four'], [['Drie', 'Three'], ['Ses', 'Six'], ['Tien', 'Ten']], ['Die poskode wys in watter gebied die adres is.', 'The postcode shows which area the address is in.']),
    k(1, ['Wie is die afsender van ’n brief?', 'Who is the sender of a letter?'], ['Die een wat dit stuur', 'The one who posts it'], [['Die een wat dit kry', 'The one who gets it'], ['Die een wat dit aflewer', 'The one who delivers it'], ['Die een wat posseëls verkoop', 'The one who sells stamps']], ['Die afsender se adres staan ook op die koevert.', 'The sender’s address is on the envelope too.']),
    k(2, ['Waarmee praat mense in gebaretaal?', 'What do people use to speak in sign language?'], ['Hande en gesig', 'Hands and face'], [['Stem en ore', 'Voice and ears'], ['Pen en papier', 'Pen and paper'], ['Trom en fluitjie', 'Drum and whistle']], ['Die hande maak woorde en die gesig wys gevoel.', 'The hands make words and the face shows feeling.']),
    k(2, ['Watter boodskap kom die gouste by Ouma aan?', 'Which message gets to Gran the soonest?'], ['’n SMS', 'An SMS'], [['’n Brief', 'A letter'], ['’n Poskaart', 'A postcard'], ['’n Pakkie', 'A parcel']], ['’n SMS vat net sekondes.', 'An SMS takes only seconds.']),
    k(2, ['“Was jou hande voor jy eet.” Wat is dit?', '“Wash your hands before you eat.” What is this?'], ['’n Instruksie', 'An instruction'], [['’n Advertensie', 'An advertisement'], ['’n Adres', 'An address'], ['’n Storie', 'A story']], ['Dit sê vir jou wat om te doen.', 'It tells you what to do.']),
    k(2, ['“Vars appels, net R10 vandag!” Wat is dit?', '“Fresh apples, only R10 today!” What is this?'], ['’n Advertensie', 'An advertisement'], [['’n Instruksie', 'An instruction'], ['’n Adres', 'An address'], ['’n Gedig', 'A poem']], ['Die winkel wil hê jy moet appels koop.', 'The shop wants you to buy apples.']),
    k(2, ['Zodwa hoor nie. Sy kyk hoe Ma se mond beweeg. Wat doen sy?', 'Zodwa cannot hear. She watches how Mom’s mouth moves. What is she doing?'], ['Sy lees lippe', 'She reads lips'], [['Sy skryf ’n brief', 'She writes a letter'], ['Sy lees ’n adres', 'She reads an address'], ['Sy stuur ’n SMS', 'She sends an SMS']], ['Die lippe se vorm wys watter woord dit is.', 'The shape of the lips shows which word it is.']),
    k(3, ['Jy skryf aan jou niggie in Durban. Wie se adres kom in die middel?', 'You write to your cousin in Durban. Whose address goes in the middle?'], ['Jou niggie s’n', 'Your cousin’s'], [['Jou eie', 'Your own'], ['Die skool s’n', 'The school’s'], ['Die poskantoor s’n', 'The post office’s']], ['In die middel staan waarheen die brief gaan.', 'The middle shows where the letter goes.']),
    k(3, ['Die brief het geen posseël nie. Wat is die probleem?', 'The letter has no stamp. What is the problem?'], ['Die pos is nie betaal nie', 'The post is not paid for'], [['Niemand weet wie dit skryf nie', 'Nobody knows who wrote it'], ['Niemand weet waarheen dit gaan nie', 'Nobody knows where it goes'], ['Die koevert sal nie toebly nie', 'The envelope will not stay closed']], ['’n Posseël wys dat jy vir die pos betaal het.', 'A stamp shows that you paid for the post.']),
    k(3, ['Die mense by die adres het getrek. Waarheen gaan die brief terug?', 'The people at the address have moved. Where does the letter go back to?'], ['Na die afsender', 'To the sender'], [['Na die skool', 'To the school'], ['Na die winkel', 'To the shop'], ['Na die bure', 'To the neighbours']], ['Daarom skryf ons ook ons eie adres op.', 'That is why we write our own address too.']),
    k(3, ['Watter een gee ’n boodskap sonder woorde?', 'Which one gives a message without words?'], ['’n Glimlag', 'A smile'], [['’n Brief', 'A letter'], ['’n SMS', 'An SMS'], ['’n Radiostorie', 'A radio story']], ['Jou gesig wys hoe jy voel.', 'Your face shows how you feel.']),
    k(3, ['Jou dowe maat staan ver weg. Hoe kry jy haar aandag?', 'Your deaf friend stands far away. How do you get her attention?'], ['Wuif waar sy kan sien', 'Wave where she can see'], [['Roep baie harder', 'Call much louder'], ['Klap jou hande agter haar', 'Clap your hands behind her'], ['Fluister haar naam', 'Whisper her name']], ['Sy hoor nie, maar sy sien goed.', 'She cannot hear, but she sees well.']),
    k(4, ['Wat is die regte volgorde vir ’n brief?', 'What is the right order for a letter?'], ['Skryf, seël opplak, pos', 'Write, stick stamp, post'], [['Pos, skryf, seël opplak', 'Post, write, stick stamp'], ['Seël opplak, pos, skryf', 'Stick stamp, post, write'], ['Skryf, pos, seël opplak', 'Write, post, stick stamp']], ['Sonder ’n posseël moet jy dit nie pos nie.', 'Do not post it without a stamp.']),
    k(4, ['Die skool moet vandag nog vir alle ouers iets sê. Wat werk die beste?', 'The school must tell all parents something today. What works best?'], ['’n SMS', 'An SMS'], [['Briewe met die pos', 'Letters by post'], ['’n Plakkaat in die klas', 'A poster in the classroom'], ['’n Poskaart', 'A postcard']], ['’n SMS kom dadelik by almal aan, waar hulle ook al is.', 'An SMS reaches everyone at once, wherever they are.']),
    k(4, ['Jy praat, maar jou maat speel op sy foon. Wat gaan verkeerd?', 'You talk, but your friend plays on his phone. What goes wrong?'], ['Jou boodskap kom nie aan nie', 'Your message does not get through'], [['Jy het geen boodskap gestuur nie', 'You sent no message'], ['Hy luister te goed', 'He listens too well'], ['Jou stem word te hard', 'Your voice gets too loud']], ['Iemand moet stuur én iemand moet ontvang.', 'Someone must send and someone must receive.']),
    k(5, ['Hoekom is daar prente op padtekens en nie lang sinne nie?', 'Why do road signs have pictures and not long sentences?'], ['Almal verstaan dit vinnig', 'Everyone understands them quickly'], [['Prente is goedkoper as woorde', 'Pictures are cheaper than words'], ['Bestuurders mag nie lees nie', 'Drivers may not read'], ['Woorde is net vir briewe', 'Words are only for letters']], ['’n Prent werk in elke taal, ook as jy vinnig verbyry.', 'A picture works in every language, even when you drive past fast.']),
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
        '’n Tydlyn wys gebeure in volgorde: wat eerste, daarna en laaste gebeur het. My tydlyn begin by my geboortedatum. Dan kom my eerste treë en my eerste skooldag. Vandag is heel laaste.',
        'A timeline shows events in order: what happened first, next and last. My timeline begins with my date of birth. Then come my first steps and my first day at school. Today comes last of all.',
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
        'Lank gelede was daar min elektrisiteit. Mense het kerse en paraffienlampe gebruik, water gaan haal en mielies met ’n maalklip gemaal. Kinders het met draadkarre en lappoppe gespeel. Party mense doen dit vandag nog.',
        'Long ago there was little electricity. People used candles and paraffin lamps, fetched water and ground maize with a grinding stone. Children played with wire cars and rag dolls. Some people still do this today.',
      ),
      pic: 'candle',
    },
    {
      title: B('Ou foto’s en stories', 'Old photos and stories'),
      text: B(
        'Ouma en Oupa vertel van die verlede. Ou foto’s wys watter klere mense gedra het. Party dinge verander, soos hoe ons reis. Ander dinge bly dieselfde: mense eet, speel en sorg vir mekaar.',
        'Grandma and Grandpa tell about the past. Old photos show what clothes people wore. Some things change, like how we travel. Other things stay the same: people eat, play and care for each other.',
      ),
      pic: 'framed-picture',
      fun: B('Baie ou foto’s is swart en wit, maar ’n nuwe foto kan ook so wees.', 'Many old photos are black and white, but a new photo can be like that too.'),
    },
  ],
  asks: [
    k(1, ['Waarmee begin jou eie tydlyn?', 'What does your own timeline begin with?'], ['Jou geboortedatum', 'Your date of birth'], [['Jou eerste skooldag', 'Your first day at school'], ['Jou eerste treë', 'Your first steps'], ['Vandag se datum', 'Today’s date']], ['’n Tydlyn begin by wat eerste gebeur het.', 'A timeline begins with what happened first.'], 'spiral-calendar'),
    k(1, ['Wat het mense voor elektrisiteit vir lig gebruik?', 'What did people use for light before electricity?'], ['Paraffienlampe', 'Paraffin lamps'], [['Gloeilampe', 'Light bulbs'], ['Straatligte', 'Street lights'], ['Selfoonligte', 'Cellphone lights']], ['Paraffien brand met ’n vlam en gee lig.', 'Paraffin burns with a flame and gives light.']),
    k(1, ['Waarmee het mense lank gelede mieliemeel gemaak?', 'What did people use long ago to make mealie meal?'], ['’n Maalklip', 'A grinding stone'], [['’n Hamer', 'A hammer'], ['’n Houtlepel', 'A wooden spoon'], ['’n Kapmes', 'A chopping knife']], ['Hulle het die pitte tussen twee klippe fyngemaak.', 'They crushed the kernels between two stones.'], 'ear-of-corn'),
    k(1, ['Waarmee het baie kinders lank gelede gespeel?', 'What did many children play with long ago?'], ['Draadkarre en lappoppe', 'Wire cars and rag dolls'], [['Karre met batterye', 'Cars with batteries'], ['Rekenaarspeletjies', 'Computer games'], ['Praatpoppe', 'Talking dolls']], ['Hulle het hul speelgoed self gemaak.', 'They made their own toys.']),
    k(2, ['Watter een was eerste in mense se huise?', 'Which one was in people’s homes first?'], ['Kerse', 'Candles'], [['Gloeilampe', 'Light bulbs'], ['Televisies', 'Televisions'], ['Selfone', 'Cellphones']], ['Kerse is baie ouer as elektriese goed.', 'Candles are much older than electrical things.']),
    k(2, ['Wat kan ’n ou familiefoto vir jou wys?', 'What can an old family photo show you?'], ['Watter klere mense gedra het', 'What clothes people wore'], [['Wat mense gedink het', 'What people were thinking'], ['Hoe die kos geproe het', 'How the food tasted'], ['Hoe mense gepraat het', 'How people talked']], ['’n Foto wys net wat jy kan sien.', 'A photo shows only what you can see.'], 'framed-picture'),
    k(2, ['Waar kom vandag op jou tydlyn?', 'Where does today go on your timeline?'], ['Heel laaste', 'Right at the end'], [['Heel eerste', 'Right at the start'], ['In die middel', 'In the middle'], ['Voor jou eerste treë', 'Before your first steps']], ['Alles anders op die tydlyn het al gebeur.', 'Everything else on the timeline has already happened.']),
    k(2, ['Hoe het mense water gekry voor daar krane in huise was?', 'How did people get water before houses had taps?'], ['Hulle het dit gaan haal', 'They went to fetch it'], [['’n Pyp het dit gebring', 'A pipe brought it'], ['Hulle het bottels gekoop', 'They bought bottles'], ['Dit het uit die muur gekom', 'It came out of the wall']], ['Hulle het emmers by die rivier of put volgemaak.', 'They filled buckets at the river or the well.']),
    k(2, ['Wie kan jou die meeste van vyftig jaar gelede vertel?', 'Who can tell you the most about fifty years ago?'], ['Jou oupa', 'Your grandpa'], [['Jou maat', 'Your friend'], ['Jou ouer suster', 'Your older sister'], ['Jou nefie in graad sewe', 'Your cousin in grade seven']], ['Hy het toe al geleef en kan dit onthou.', 'He was alive then and can remember it.']),
    k(3, ['Lea is in 2018 gebore en het in 2024 skool begin. Hoe oud was sy?', 'Lea was born in 2018 and started school in 2024. How old was she?'], ['Ses', 'Six'], [['Vyf', 'Five'], ['Sewe', 'Seven'], ['Agt', 'Eight']], ['Van 2018 tot 2024 is ses jaar.', 'From 2018 to 2024 is six years.']),
    k(3, ['Wat doen vandag die werk van ’n paraffienlamp?', 'What does the job of a paraffin lamp today?'], ['’n Gloeilamp', 'A light bulb'], [['’n Yskas', 'A fridge'], ['’n Radio', 'A radio'], ['’n Strykyster', 'An iron']], ['Albei gee lig, maar op ander maniere.', 'Both give light, but in different ways.']),
    k(3, ['Wat het oor die jare dieselfde gebly?', 'What has stayed the same over the years?'], ['Kinders hou van speel', 'Children like to play'], [['Hoe ons skoolwerk stuur', 'How we send schoolwork'], ['Hoe ons ver reis', 'How we travel far'], ['Hoe ons huise lig kry', 'How homes get light']], ['Die speelgoed verander, maar kinders speel nog altyd.', 'The toys change, but children have always played.']),
    k(3, ['Ouma se ou strykyster het geen koord nie. Hoe het dit warm geword?', 'Gran’s old iron has no cord. How did it get hot?'], ['Op die stoof se vuur', 'On the stove’s fire'], [['In die yskas', 'In the fridge'], ['Met ’n battery', 'With a battery'], ['Met warm water', 'With hot water']], ['Sonder elektrisiteit het mense yster op vuur warm gemaak.', 'Without electricity people heated iron on a fire.']),
    k(3, ['Jy wil weet hoe jou dorp honderd jaar gelede gelyk het. Waar kyk jy?', 'You want to know how your town looked a hundred years ago. Where do you look?'], ['In ’n ou fotoboek', 'In an old photo book'], [['In ’n nuwe koerant', 'In a new newspaper'], ['Op die weerkaart', 'On the weather chart'], ['In jou skooltas', 'In your school bag']], ['Ou foto’s wys die strate en huise van toe.', 'Old photos show the streets and houses of that time.']),
    k(4, ['Watter ry gaan van oud na nuut?', 'Which row goes from old to new?'], ['Kers, gloeilamp, selfoon', 'Candle, light bulb, cellphone'], [['Gloeilamp, kers, selfoon', 'Light bulb, candle, cellphone'], ['Selfoon, gloeilamp, kers', 'Cellphone, light bulb, candle'], ['Kers, selfoon, gloeilamp', 'Candle, cellphone, light bulb']], ['Kerse is die oudste en selfone die nuutste.', 'Candles are the oldest and cellphones the newest.']),
    k(4, ['Hoekom het mense lank gelede min water gemors?', 'Why did people long ago waste little water?'], ['Hulle moes dit self dra', 'They had to carry it'], [['Hulle was nooit dors nie', 'They were never thirsty'], ['Hulle krane het gelek', 'Their taps leaked'], ['Dit het elke dag gereën', 'It rained every day']], ['Water is swaar. Elke emmer was harde werk.', 'Water is heavy. Every bucket was hard work.']),
    k(4, ['Die krag is af. Watter een werk nog net soos lank gelede?', 'The power is off. Which one still works just like long ago?'], ['’n Kers', 'A candle'], [['’n Televisie', 'A television'], ['’n Yskas', 'A fridge'], ['’n Mikrogolfoond', 'A microwave']], ['’n Kers het net ’n vlam nodig, nie elektrisiteit nie.', 'A candle needs only a flame, not electricity.']),
    k(5, ['’n Foto is swart en wit. Is dit seker baie oud?', 'A photo is black and white. Is it surely very old?'], ['Nee, nuwes kan ook so wees', 'No, new ones can be too'], [['Ja, al sulke foto’s is oud', 'Yes, all such photos are old'], ['Nee, ou foto’s het altyd kleur', 'No, old photos always have colour'], ['Ja, nuwe kameras kan dit nie', 'Yes, new cameras cannot do it']], ['Kyk ook na die klere en motors om te sien hoe oud dit is.', 'Look at the clothes and cars too, to see how old it is.']),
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
        'Ons rommel gaan na ’n stortingsterrein. Plastiek lê baie jare daar, want dit vrot nie. Rommel wat ons op straat gooi, spoel met die reën na riviere en die see. Dit verstop ook dreine, en dan loop strate oor.',
        'Our rubbish goes to a dump. Plastic lies there for many years, because it does not rot. Rubbish that we drop in the street washes to rivers and the sea when it rains. It also blocks drains, and then streets flood.',
      ),
      pic: 'wastebasket',
    },
    {
      title: B('Verminder, hergebruik, herwin', 'Reduce, reuse, recycle'),
      text: B(
        'Verminder is om minder te gebruik. Hergebruik is om dieselfde ding weer te gebruik. Herwin is om uit ou papier, glas, plastiek en blikkies iets nuuts te maak. Vuil snesies en kos kan nie herwin word nie.',
        'Reduce means to use less. Reuse means to use the same thing again. Recycle means to make something new from old paper, glass, plastic and tins. Dirty tissues and food cannot be recycled.',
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
        'Groenteskille, blare en gras vrot en word kompos. Kompos maak die grond ryk. Plastiek en glas hoort nie daarin nie. Ons kan water ook weer gebruik: gooi skottelgoedwater op die tuin.',
        'Vegetable peels, leaves and grass rot and become compost. Compost makes the soil rich. Plastic and glass do not belong in it. We can use water again too: pour dishwater on the garden.',
      ),
      pic: 'banana',
      fun: B('Erdwurms help kos vrot maak.', 'Earthworms help rot food scraps.'),
    },
    {
      title: B('Besoedeling', 'Pollution'),
      text: B(
        'Besoedeling maak die lug, die water of die grond vuil. Te veel geraas is ook besoedeling. Rook maak ons longe seer. Olie en rommel in water maak visse siek. Diere raak vas in rommel op die grond.',
        'Pollution makes the air, the water or the land dirty. Too much noise is pollution too. Smoke hurts our lungs. Oil and rubbish in water make fish sick. Animals get stuck in rubbish on the land.',
      ),
      pic: 'factory',
    },
  ],
  asks: [
    k(1, ['Wat beteken herwin?', 'What does recycle mean?'], ['Maak iets nuuts uit iets ouds', 'Make something new from something old'], [['Gebruik dieselfde ding weer', 'Use the same thing again'], ['Koop en gebruik minder goed', 'Buy and use fewer things'], ['Gooi alles in een drom', 'Throw everything in one bin']], ['Ou papier word byvoorbeeld nuwe papier.', 'Old paper becomes new paper, for example.'], 'recycling-symbol'),
    k(1, ['Wat beteken verminder?', 'What does reduce mean?'], ['Gebruik minder', 'Use less'], [['Gebruik weer', 'Use again'], ['Maak iets nuuts', 'Make something new'], ['Gooi weg', 'Throw away']], ['As ons minder gebruik, is daar minder rommel.', 'If we use less, there is less rubbish.']),
    k(1, ['Watter een kan NIE herwin word nie?', 'Which one can NOT be recycled?'], ['’n Vuil snesie', 'A dirty tissue'], [['’n Glasbottel', 'A glass bottle'], ['’n Koerant', 'A newspaper'], ['’n Blikkie', 'A tin']], ['Vuil snesies en kos kan nie herwin word nie.', 'Dirty tissues and food cannot be recycled.']),
    k(1, ['Waarheen gaan rommel wat ons nie herwin nie?', 'Where does rubbish go that we do not recycle?'], ['Na die stortingsterrein', 'To the dump'], [['Na die komposhoop', 'To the compost heap'], ['Na die glasfabriek', 'To the glass factory'], ['Na die waterwerke', 'To the water works']], ['Daar lê plastiek baie jare lank.', 'Plastic lies there for many years.'], 'wastebasket'),
    k(2, ['Watter een word kompos?', 'Which one becomes compost?'], ['Aartappelskille', 'Potato peels'], [['’n Plastieksak', 'A plastic bag'], ['’n Glasbottel', 'A glass bottle'], ['’n Koeldrankblikkie', 'A cold drink tin']], ['Skille vrot. Plastiek, glas en blik nie.', 'Peels rot. Plastic, glass and tin do not.']),
    k(2, ['Swart rook kom uit ’n fabriek. Watter besoedeling is dit?', 'Black smoke comes from a factory. Which pollution is it?'], ['Lugbesoedeling', 'Air pollution'], [['Waterbesoedeling', 'Water pollution'], ['Grondbesoedeling', 'Land pollution'], ['Geraasbesoedeling', 'Noise pollution']], ['Ons asem die vuil lug in.', 'We breathe in the dirty air.'], 'factory'),
    k(2, ['Hoekom is plastiek op ’n stortingsterrein ’n probleem?', 'Why is plastic at a dump a problem?'], ['Dit vrot nie', 'It does not rot'], [['Dit vrot te vinnig', 'It rots too fast'], ['Dit word kompos', 'It becomes compost'], ['Dit maak die grond ryk', 'It makes the soil rich']], ['Dit lê daar lank nadat ons groot is.', 'It lies there long after we are grown up.']),
    k(2, ['’n Leë konfytfles hou nou jou potlode. Wat het jy gedoen?', 'An empty jam jar now holds your pencils. What did you do?'], ['Hergebruik', 'Reused it'], [['Herwin', 'Recycled it'], ['Besoedel', 'Polluted'], ['Kompos gemaak', 'Made compost']], ['Dit is nog dieselfde fles, met ’n nuwe werk.', 'It is still the same jar, with a new job.']),
    k(2, ['Olie loop uit ’n skip in die see. Wie kry eerste seer?', 'Oil leaks from a ship into the sea. Who gets hurt first?'], ['Visse en seevoëls', 'Fish and seabirds'], [['Koeie en skape', 'Cows and sheep'], ['Honde en katte', 'Dogs and cats'], ['Bye en miere', 'Bees and ants']], ['Olie is waterbesoedeling.', 'Oil is water pollution.']),
    k(3, ['Ou koerante word eierhouers. Wat is dit?', 'Old newspapers are made into egg boxes. What is this?'], ['Herwinning', 'Recycling'], [['Hergebruik', 'Reusing'], ['Vermindering', 'Reducing'], ['Besoedeling', 'Pollution']], ['Die koerante word pap gemaak en word iets nuuts.', 'The newspapers are pulped and become something new.']),
    k(3, ['Watter een hoort NIE op die komposhoop nie?', 'Which one does NOT belong on the compost heap?'], ['’n Skyfiepakkie', 'A chip packet'], [['’n Piesangskil', 'A banana peel'], ['Droë blare', 'Dry leaves'], ['Gesnyde gras', 'Cut grass']], ['’n Skyfiepakkie is plastiek en vrot nie.', 'A chip packet is plastic and does not rot.']),
    k(3, ['’n Fabriek se masjiene dreun heelnag en jy slaap nie. Watter besoedeling is dit?', 'A factory’s machines roar all night and you cannot sleep. Which pollution is it?'], ['Geraasbesoedeling', 'Noise pollution'], [['Lugbesoedeling', 'Air pollution'], ['Waterbesoedeling', 'Water pollution'], ['Grondbesoedeling', 'Land pollution']], ['Te veel geraas is ook sleg vir mense.', 'Too much noise is bad for people too.']),
    k(3, ['Jy skryf aan altwee kante van die papier. Wat doen jy?', 'You write on both sides of the paper. What are you doing?'], ['Ek verminder rommel', 'I reduce rubbish'], [['Ek maak kompos', 'I make compost'], ['Ek besoedel die grond', 'I pollute the land'], ['Ek herwin glas', 'I recycle glass']], ['Jy gebruik die helfte minder papier.', 'You use half as much paper.'], 'memo'),
    k(3, ['Waar kan jy skottelgoedwater weer gebruik?', 'Where can you use dishwater again?'], ['Op die tuin', 'On the garden'], [['In die ketel', 'In the kettle'], ['In jou waterbottel', 'In your water bottle'], ['In die visbak', 'In the fish tank']], ['Dit is nie skoon genoeg om te drink nie.', 'It is not clean enough to drink.']),
    k(4, ['Die straatdreine is vol rommel. Wat gebeur as dit hard reën?', 'The street drains are full of rubbish. What happens when it rains hard?'], ['Water dam op die pad op', 'Water builds up on the road'], [['Die rommel word kompos', 'The rubbish becomes compost'], ['Die dreine spoel oop', 'The drains wash open'], ['Die lug word vuil', 'The air gets dirty']], ['Die water kan nie in die drein af nie.', 'The water cannot go down the drain.']),
    k(4, ['Hoekom is dit sleg om plastiek te verbrand?', 'Why is it bad to burn plastic?'], ['Die rook maak longe seer', 'The smoke hurts lungs'], [['Die as word plastiek', 'The ash becomes plastic'], ['Dit maak te veel kompos', 'It makes too much compost'], ['Dit gebruik te veel water', 'It uses too much water']], ['Dit ruil grondbesoedeling vir lugbesoedeling.', 'It swaps land pollution for air pollution.']),
    k(4, ['Hoe kan ’n lekkerpapier van die skool af in die see beland?', 'How can a sweet wrapper from school end up in the sea?'], ['Reën spoel dit na ’n rivier', 'Rain washes it to a river'], [['Dit vrot en word sout', 'It rots and becomes salt'], ['Vissers kom haal dit', 'Fishermen fetch it'], ['Dit word eers kompos', 'It first becomes compost']], ['Van die straat na die drein, die rivier en die see.', 'From the street to the drain, the river and the sea.']),
    k(5, ['Jy drink elke dag water op skool. Hoe kry jy die minste rommel?', 'You drink water at school every day. How do you get the least rubbish?'], ['Maak een bottel weer vol', 'Refill one bottle'], [['Herwin elke dag ’n bottel', 'Recycle a bottle every day'], ['Gooi elke dag ’n bottel weg', 'Throw away a bottle every day'], ['Verbrand die leë bottels', 'Burn the empty bottles']], ['Herwinning is goed, maar om minder te gebruik, is nog beter.', 'Recycling is good, but using less is even better.']),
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
  blurb: B('Hoe word suikerriet suiker en klei ’n baksteen?', 'How does sugarcane become sugar and clay become a brick?'),
  pic: 'brick',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Products and processes' }],
  pages: [
    {
      title: B('Dinge van plante', 'Things from plants'),
      text: B(
        'Plante gee ons baie produkte. Katoen word klere. Hout word papier en meubels. Koring word meel. Mielies word mieliemeel. Suikerriet word suiker.',
        'Plants give us many products. Cotton becomes clothes. Wood becomes paper and furniture. Wheat becomes flour. Maize becomes mealie meal. Sugarcane becomes sugar.',
      ),
      pic: 'ear-of-corn',
      fun: B('’n Produk is iets wat gemaak of gekweek word.', 'A product is something that is made or grown.'),
    },
    {
      title: B('Van suikerriet tot suiker', 'From sugarcane to sugar'),
      text: B(
        '’n Proses gaan stap vir stap. Suikerriet groei in warm KwaZulu-Natal. Eers word dit gesny en dan gepars. Die sap word gekook tot suikerkristalle vorm. Laaste word die suiker verpak.',
        'A process goes step by step. Sugarcane grows in warm KwaZulu-Natal. First it is cut and then crushed. The juice is boiled until sugar crystals form. Last the sugar is packed.',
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
        'Uit die aarde kry ons klei, sout, steenkool, goud en diamante. Mynwerkers haal steenkool uit die grond. Kragstasies brand dit om elektrisiteit te maak. Bome kan weer groei, maar steenkool raak op.',
        'From the earth we get clay, salt, coal, gold and diamonds. Miners take coal out of the ground. Power stations burn it to make electricity. Trees can grow again, but coal runs out.',
      ),
      pic: 'gem-stone',
    },
    {
      title: B('Van klei tot baksteen', 'From clay to brick'),
      text: B(
        'Ons grawe klei, meng dit met water en vorm dit. Dan moet dit droog word, anders kraak dit in die oond. Laaste bak ons dit in ’n baie warm oond. Die hitte maak die sagte klei hard.',
        'We dig clay, mix it with water and shape it. Then it must dry, or it cracks in the oven. Last we bake it in a very hot oven. The heat makes the soft clay hard.',
      ),
      pic: 'brick',
      fun: B('Die warm oond vir bakstene heet ’n steenoond.', 'The hot oven for bricks is called a kiln.'),
    },
  ],
  asks: [
    k(1, ['Waar in Suid-Afrika groei baie suikerriet?', 'Where in South Africa does a lot of sugarcane grow?'], ['KwaZulu-Natal', 'KwaZulu-Natal'], [['Noord-Kaap', 'Northern Cape'], ['Vrystaat', 'Free State'], ['Gauteng', 'Gauteng']], ['Daar is dit warm en dit reën baie.', 'It is warm there and it rains a lot.']),
    k(1, ['Watter produk word van koring gemaak?', 'Which product is made from wheat?'], ['Meel', 'Flour'], [['Mieliemeel', 'Mealie meal'], ['Suiker', 'Sugar'], ['Papier', 'Paper']], ['Van die meel bak ons brood.', 'We bake bread from the flour.']),
    k(1, ['Wat word uit suikerriet gepars?', 'What is crushed out of sugarcane?'], ['Sap', 'Juice'], [['Kristalle', 'Crystals'], ['Meel', 'Flour'], ['Melk', 'Milk']], ['Die soet sap word later gekook.', 'The sweet juice is boiled later.']),
    k(1, ['Wat brand kragstasies om elektrisiteit te maak?', 'What do power stations burn to make electricity?'], ['Steenkool', 'Coal'], [['Klei', 'Clay'], ['Sout', 'Salt'], ['Goud', 'Gold']], ['Suid-Afrika het baie steenkoolmyne.', 'South Africa has many coal mines.']),
    k(2, ['Watter een word van hout gemaak?', 'Which one is made from wood?'], ['Papier', 'Paper'], [['Meel', 'Flour'], ['Glas', 'Glass'], ['’n Baksteen', 'A brick']], ['Hout word fyngemaak en tot plat velle gepers.', 'Wood is made fine and pressed into flat sheets.']),
    k(2, ['Wat gebeur met die sap nadat die riet gepars is?', 'What happens to the juice after the cane is crushed?'], ['Dit word gekook', 'It is boiled'], [['Dit word gesny', 'It is cut'], ['Dit word verpak', 'It is packed'], ['Dit word gebak', 'It is baked']], ['Die water kook weg en kristalle vorm.', 'The water boils away and crystals form.']),
    k(2, ['Watter een kom uit ’n myn?', 'Which one comes from a mine?'], ['Goud', 'Gold'], [['Katoen', 'Cotton'], ['Suiker', 'Sugar'], ['Papier', 'Paper']], ['Die ander drie kom van plante.', 'The other three come from plants.']),
    k(2, ['Wat moet met ’n nat baksteen gebeur voor dit gebak word?', 'What must happen to a wet brick before it is baked?'], ['Dit moet droog word', 'It must dry'], [['Dit moet verpak word', 'It must be packed'], ['Dit moet gekook word', 'It must be boiled'], ['Dit moet gepars word', 'It must be crushed']], ['Nat klei kraak in die warm oond.', 'Wet clay cracks in the hot oven.'], 'brick'),
    k(2, ['Watter kledingstuk kom van ’n plant?', 'Which piece of clothing comes from a plant?'], ['’n Katoenhemp', 'A cotton shirt'], [['’n Woltrui', 'A woollen jersey'], ['’n Leerbelt', 'A leather belt'], ['’n Goue ring', 'A gold ring']], ['Wol en leer kom van diere, en goud uit die aarde.', 'Wool and leather come from animals, and gold from the earth.']),
    k(3, ['Watter een in die kombuis kom uit die aarde en nie van ’n plant nie?', 'Which one in the kitchen comes from the earth and not from a plant?'], ['Sout', 'Salt'], [['Suiker', 'Sugar'], ['Meel', 'Flour'], ['Mieliemeel', 'Mealie meal']], ['Suiker, meel en mieliemeel kom van plante.', 'Sugar, flour and mealie meal come from plants.']),
    k(3, ['Jy maak ’n kleipotjie, maar dit bly sag. Watter stap het jy uitgelaat?', 'You make a clay pot, but it stays soft. Which step did you leave out?'], ['Bak', 'Baking'], [['Vorm', 'Shaping'], ['Meng', 'Mixing'], ['Grawe', 'Digging']], ['Eers die hitte maak klei hard.', 'Only the heat makes clay hard.']),
    k(3, ['Dit reën op bakstene wat nog nie gebak is nie. Wat gebeur?', 'It rains on bricks that are not baked yet. What happens?'], ['Hulle word weer sag', 'They get soft again'], [['Hulle word harder', 'They get harder'], ['Hulle word gou droog', 'They dry quickly'], ['Hulle bak vanself', 'They bake by themselves']], ['Net gebakte klei hou teen water.', 'Only baked clay stands up to water.']),
    k(3, ['Watter twee kom albei uit die aarde?', 'Which two both come from the earth?'], ['Sout en steenkool', 'Salt and coal'], [['Suiker en sout', 'Sugar and salt'], ['Katoen en klei', 'Cotton and clay'], ['Papier en goud', 'Paper and gold']], ['Suiker, katoen en papier kom van plante.', 'Sugar, cotton and paper come from plants.']),
    k(3, ['Die masjien wat riet pars, breek. Wat kan die fabriek nie kry nie?', 'The machine that crushes cane breaks. What can the factory not get?'], ['Die sap', 'The juice'], [['Die riet', 'The cane'], ['Die sakke', 'The bags'], ['Die vuur', 'The fire']], ['Sonder sap is daar niks om te kook nie.', 'Without juice there is nothing to boil.']),
    k(4, ['Watter volgorde is reg vir ’n baksteen?', 'Which order is right for a brick?'], ['Grawe, vorm, droog, bak', 'Dig, shape, dry, bake'], [['Grawe, bak, vorm, droog', 'Dig, bake, shape, dry'], ['Vorm, grawe, droog, bak', 'Shape, dig, dry, bake'], ['Grawe, droog, bak, vorm', 'Dig, dry, bake, shape']], ['Harde, gebakte klei kan jy nie meer vorm nie.', 'You can no longer shape hard, baked clay.']),
    k(4, ['Watter volgorde is reg vir suiker?', 'Which order is right for sugar?'], ['Sny, pars, kook, verpak', 'Cut, crush, boil, pack'], [['Pars, sny, kook, verpak', 'Crush, cut, boil, pack'], ['Sny, kook, pars, verpak', 'Cut, boil, crush, pack'], ['Sny, pars, verpak, kook', 'Cut, crush, pack, boil']], ['Eers die riet, dan die sap, dan die kristalle.', 'First the cane, then the juice, then the crystals.']),
    k(4, ['Wat is dieselfde as ons suiker en bakstene maak?', 'What is the same when we make sugar and bricks?'], ['Albei het hitte nodig', 'Both need heat'], [['Albei kom van plante', 'Both come from plants'], ['Albei word gepars', 'Both are crushed'], ['Albei word gevorm', 'Both are shaped']], ['Ons kook die sap en ons bak die klei.', 'We boil the juice and we bake the clay.']),
    k(5, ['Hoekom moet ons steenkool spaar, al kan ons nuwe bome plant?', 'Why must we save coal, even though we can plant new trees?'], ['Steenkool groei nie weer nie', 'Coal does not grow again'], [['Steenkool brand nie goed nie', 'Coal does not burn well'], ['Bome groei te vinnig', 'Trees grow too fast'], ['Steenkool vrot in die grond', 'Coal rots in the ground']], ['Wat ons uit die myn haal, is dan op.', 'What we take out of the mine is then used up.']),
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
  blurb: B('Meng kleure en maak patrone soos ’n kunstenaar.', 'Mix colours and make patterns like an artist.'),
  pic: 'artist-palette',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Life Skills', topic: 'Creative Arts: Visual Art: mixing primary and secondary colours' }, { grade: 2, term: 1, subject: 'Life Skills', topic: 'Creative Arts: Visual Art: warm and cool colours, shape and line' }],
  pages: [
    {
      title: B('Primêre en sekondêre kleure', 'Primary and secondary colours'),
      text: B(
        'Rooi, geel en blou is primêre kleure. Rooi en geel maak oranje. Geel en blou maak groen. Blou en rooi maak pers. Oranje, groen en pers is sekondêre kleure. Wit maak ’n kleur ligter en swart maak dit donkerder.',
        'Red, yellow and blue are primary colours. Red and yellow make orange. Yellow and blue make green. Blue and red make purple. Orange, green and purple are secondary colours. White makes a colour lighter and black makes it darker.',
      ),
      diagram: {
        svg: WHEEL,
        parts: [
          part('red', 200, 78, ['Rooi', 'Red'], ['Rooi is ’n primêre kleur.', 'Red is a primary colour.']),
          part('orange', 262, 112, ['Oranje', 'Orange'], ['Rooi en geel maak oranje.', 'Red and yellow make orange.']),
          part('yellow', 262, 190, ['Geel', 'Yellow'], ['Geel is ’n primêre kleur.', 'Yellow is a primary colour.']),
          part('green', 200, 225, ['Groen', 'Green'], ['Geel en blou maak groen.', 'Yellow and blue make green.']),
          part('blue', 138, 190, ['Blou', 'Blue'], ['Blou is ’n primêre kleur.', 'Blue is a primary colour.']),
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
        '’n Kunstenaar gebruik lyne en vorms. In ’n patroon herhaal vorms of kleure. Ndebele-vroue verf dapper patrone met reguit lyne op hul huise. Kralewerk maak ook patrone.',
        'An artist uses lines and shapes. In a pattern, shapes or colours repeat. Ndebele women paint bold patterns with straight lines on their houses. Beadwork makes patterns too.',
      ),
      pic: 'paintbrush',
    },
    {
      title: B('Voor en agter', 'In front and behind'),
      text: B(
        'Dinge kan oorvleuel. Wat voor is, sien ons heel. Wat agter is, is half weggesteek. Wat naby is, teken ons groot. Wat ver is, teken ons klein.',
        'Shapes can overlap. We see all of the shape in front. The shape behind is half hidden. We draw things that are near big. We draw things that are far small.',
      ),
      pic: 'framed-picture',
    },
  ],
  asks: [
    k(1, ['Watter kleur maak blou en geel?', 'What colour do blue and yellow make?'], ['Groen', 'Green'], [['Pers', 'Purple'], ['Oranje', 'Orange'], ['Bruin', 'Brown']], ['Blou en geel maak groen.', 'Blue and yellow make green.']),
    k(1, ['Watter kleur maak rooi en geel?', 'What colour do red and yellow make?'], ['Oranje', 'Orange'], [['Groen', 'Green'], ['Pers', 'Purple'], ['Pienk', 'Pink']], ['Rooi en geel maak oranje.', 'Red and yellow make orange.']),
    k(1, ['Watter kleur maak blou en rooi?', 'What colour do blue and red make?'], ['Pers', 'Purple'], [['Groen', 'Green'], ['Oranje', 'Orange'], ['Grys', 'Grey']], ['Blou en rooi maak pers.', 'Blue and red make purple.']),
    k(1, ['Watter een is ’n primêre kleur?', 'Which one is a primary colour?'], ['Blou', 'Blue'], [['Groen', 'Green'], ['Oranje', 'Orange'], ['Pers', 'Purple']], ['Rooi, geel en blou is primêr.', 'Red, yellow and blue are primary.']),
    k(2, ['Watter een is ’n warm kleur?', 'Which one is a warm colour?'], ['Oranje', 'Orange'], [['Blou', 'Blue'], ['Groen', 'Green'], ['Pers', 'Purple']], ['Oranje lyk soos vuur.', 'Orange looks like fire.']),
    k(2, ['Watter een is ’n koel kleur?', 'Which one is a cool colour?'], ['Groen', 'Green'], [['Rooi', 'Red'], ['Oranje', 'Orange'], ['Geel', 'Yellow']], ['Groen lyk soos koel gras.', 'Green looks like cool grass.']),
    k(2, ['Jy wil rooi verf ligter maak. Wat meng jy by?', 'You want to make red paint lighter. What do you add?'], ['Wit', 'White'], [['Swart', 'Black'], ['Blou', 'Blue'], ['Groen', 'Green']], ['Rooi en wit maak pienk.', 'Red and white make pink.'], 'artist-palette'),
    k(2, ['Wat doen vorms in ’n patroon?', 'What do shapes do in a pattern?'], ['Hulle herhaal', 'They repeat'], [['Hulle verdwyn', 'They disappear'], ['Hulle smelt saam', 'They melt together'], ['Hulle word donkerder', 'They get darker']], ['Dieselfde vorms kom oor en oor.', 'The same shapes come over and over.']),
    k(2, ['Watter lyne is in Ndebele-huisverf?', 'Which lines are in Ndebele house painting?'], ['Reguit lyne', 'Straight lines'], [['Golwende lyne', 'Wavy lines'], ['Dowwe lyne', 'Faint lines'], ['Gekrulde lyne', 'Curly lines']], ['Die reguit lyne maak skerp, dapper vorms.', 'The straight lines make sharp, bold shapes.']),
    k(3, ['Rooi sirkel, blou vierkant, rooi sirkel. Wat kom nou in die patroon?', 'Red circle, blue square, red circle. What comes next in the pattern?'], ['’n Blou vierkant', 'A blue square'], [['’n Rooi vierkant', 'A red square'], ['’n Blou sirkel', 'A blue circle'], ['’n Rooi sirkel', 'A red circle']], ['Die patroon herhaal: sirkel, vierkant.', 'The pattern repeats: circle, square.']),
    k(3, ['Jy verf ’n vuur. Watter kleure pas die beste?', 'You paint a fire. Which colours fit best?'], ['Rooi, oranje, geel', 'Red, orange, yellow'], [['Blou, groen, pers', 'Blue, green, purple'], ['Groen, blou, wit', 'Green, blue, white'], ['Pers, blou, swart', 'Purple, blue, black']], ['Warm kleure lyk soos vuur.', 'Warm colours look like fire.']),
    k(3, ['’n Kat is naby en ’n berg is ver. Hoe teken jy die kat?', 'The cat is near. The mountain is far. How do you draw the cat?'], ['Groot en heel', 'Big and whole'], [['Klein en ver', 'Small and far'], ['Half agter die berg', 'Half behind the mountain'], ['Kleiner as die berg', 'Smaller than the mountain']], ['Wat naby is, lyk groot, selfs groter as ’n ver berg.', 'What is near looks big, even bigger than a faraway mountain.']),
    k(3, ['Jou pers verf is op. Hoe maak jy nog?', 'Your purple paint is finished. How do you make more?'], ['Meng rooi en blou', 'Mix red and blue'], [['Meng geel en blou', 'Mix yellow and blue'], ['Meng rooi en geel', 'Mix red and yellow'], ['Meng wit en rooi', 'Mix white and red']], ['Pers is ’n sekondêre kleur.', 'Purple is a secondary colour.']),
    k(4, ['Watter primêre kleur is NIE in groen nie?', 'Which primary colour is NOT in green?'], ['Rooi', 'Red'], [['Geel', 'Yellow'], ['Blou', 'Blue'], ['Al drie is daarin', 'All three are in it']], ['Groen is net geel en blou.', 'Green is only yellow and blue.']),
    k(4, ['In watter groep is al die kleure koel?', 'In which group are all the colours cool?'], ['Blou, groen, pers', 'Blue, green, purple'], [['Blou, groen, geel', 'Blue, green, yellow'], ['Rooi, blou, pers', 'Red, blue, purple'], ['Groen, oranje, blou', 'Green, orange, blue']], ['Geel, rooi en oranje is warm.', 'Yellow, red and orange are warm.']),
    k(4, ['’n Boompie is klein en half weggesteek agter ’n huis. Wat wys dit?', 'A tree is small and half hidden behind a house. What does this show?'], ['Die boom is verder weg', 'The tree is farther away'], [['Die boom is die naaste', 'The tree is the nearest'], ['Die boom is voor', 'The tree is in front'], ['Die huis is agter', 'The house is behind']], ['Klein en half weggesteek beteken ver en agter.', 'Small and half hidden means far and behind.']),
    k(5, ['Lwazi verf ’n koue reëndag in rooi en oranje. Wat moet hy verander?', 'Lwazi paints a cold, rainy day in red and orange. What should he change?'], ['Gebruik blou en groen', 'Use blue and green'], [['Gebruik meer geel', 'Use more yellow'], ['Maak die rooi ligter', 'Make the red lighter'], ['Maak die vorms kleiner', 'Make the shapes smaller']], ['Koel kleure laat ’n prent koud voel.', 'Cool colours make a picture feel cold.']),
    k(1, ['Watter een is ’n sekondêre kleur?', 'Which one is a secondary colour?'], ['Pers', 'Purple'], [['Rooi', 'Red'], ['Geel', 'Yellow'], ['Blou', 'Blue']], ['Pers word uit twee primêre kleure gemeng.', 'Purple is mixed from two primary colours.']),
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
  blurb: B('Klap die maat, speel ’n trom en speel ’n storie.', 'Clap the beat, play a drum and act a story.'),
  pic: 'musical-note',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Life Skills', topic: 'Creative Arts: Performing Arts: steady beat, rhythm, tempo' }, { grade: 3, term: 3, subject: 'Life Skills', topic: 'Creative Arts: Performing Arts: instruments, dance and drama' }],
  pages: [
    {
      title: B('Maat en ritme', 'Beat and rhythm'),
      text: B(
        'Die maatslag is die gelyke klop van ’n liedjie, soos ’n hart. Ritme is die patroon van lang en kort klanke. ’n Heelnoot duur vier tellings, ’n halfnoot twee en ’n kwartnoot een.',
        'The beat is the steady pulse of a song, like a heart. Rhythm is the pattern of long and short sounds. A whole note lasts four counts, a half note two and a quarter note one.',
      ),
      diagram: {
        svg: NOTES,
        parts: [
          part('whole', 90, 150, ['Heelnoot', 'Whole note'], ['Vier tellings lank.', 'Four counts long.']),
          part('half', 235, 150, ['Halfnoot', 'Half note'], ['Twee tellings lank.', 'Two counts long.']),
          part('quarter', 335, 150, ['Kwartnoot', 'Quarter note'], ['Een telling lank.', 'One count long.']),
        ],
      },
    },
    {
      title: B('Hard, sag, vinnig, stadig', 'Loud, soft, fast, slow'),
      text: B(
        'Tempo is hoe vinnig of stadig musiek gaan. Dinamika is hoe hard of sag dit is. Klanke kan ook hoog of laag wees. ’n Voëltjie fluit hoog. ’n Groot trom klink laag, en ’n klein trom hoër.',
        'Tempo is how fast or slow music goes. Dynamics is how loud or soft it is. Sounds can also be high or low. A small bird whistles high. A big drum sounds low, and a small drum higher.',
      ),
      pic: 'musical-note',
    },
    {
      title: B('Instrumente', 'Instruments'),
      text: B(
        'Slaginstrumente slaan of skud ons, soos ’n trom, ’n rammelaar en ’n marimba. ’n Marimba het houtstawe. ’n Kitaar het snare. ’n Fluit blaas ons.',
        'We hit or shake percussion instruments, like a drum, a shaker and a marimba. A marimba has wooden bars. A guitar has strings. We blow a flute.',
      ),
      pic: 'drum',
      fun: B('’n Orkes het baie instrumente wat saamspeel.', 'An orchestra has many instruments playing together.'),
    },
    {
      title: B('Drama en dans', 'Drama and dance'),
      text: B(
        'In drama speel ons ’n karakter in ’n storie. Mimiek is toneelspel sonder woorde. ’n Handpop beweeg met jou hand. Mynwerkers het die gumboot-dans begin: hulle slaan op hul stewels. Pantsula is ook ’n Suid-Afrikaanse dans.',
        'In drama we play a character in a story. Mime is acting without words. A hand puppet moves with your hand. Miners started the gumboot dance: they slap their boots. Pantsula is a South African dance too.',
      ),
      pic: 'woman-dancing',
      fun: B('Die gumboot-dans gebruik rubberstewels as trom.', 'The gumboot dance uses rubber boots as drums.'),
    },
  ],
  asks: [
    k(1, ['Watter noot duur vier tellings?', 'Which note lasts four counts?'], ['’n Heelnoot', 'A whole note'], [['’n Halfnoot', 'A half note'], ['’n Kwartnoot', 'A quarter note'], ['’n Agtstenoot', 'An eighth note']], ['’n Heelnoot is die langste van hierdie note.', 'A whole note is the longest of these notes.']),
    k(1, ['Wat is tempo?', 'What is tempo?'], ['Hoe vinnig musiek gaan', 'How fast music goes'], [['Hoe hard musiek is', 'How loud music is'], ['Hoe hoog ’n klank is', 'How high a sound is'], ['Hoe lank ’n lied is', 'How long a song is']], ['Tempo is vinnig of stadig.', 'Tempo is fast or slow.'], 'musical-note'),
    k(1, ['Wat noem ons toneelspel sonder woorde?', 'What do we call acting without words?'], ['Mimiek', 'Mime'], [['Ritme', 'Rhythm'], ['Pantsula', 'Pantsula'], ['Dinamika', 'Dynamics']], ['In mimiek praat jou lyf en gesig.', 'In mime your body and face do the talking.']),
    k(1, ['Wie het die gumboot-dans begin?', 'Who started the gumboot dance?'], ['Mynwerkers', 'Miners'], [['Vissers', 'Fishermen'], ['Boere', 'Farmers'], ['Soldate', 'Soldiers']], ['Hulle het in die myne rubberstewels gedra.', 'They wore rubber boots in the mines.']),
    k(2, ['Watter instrument blaas ons?', 'Which instrument do we blow?'], ['’n Fluit', 'A flute'], [['’n Marimba', 'A marimba'], ['’n Kitaar', 'A guitar'], ['’n Rammelaar', 'A shaker']], ['Jou asem maak die klank.', 'Your breath makes the sound.']),
    k(2, ['Wat slaan ons op ’n marimba?', 'What do we hit on a marimba?'], ['Houtstawe', 'Wooden bars'], [['Snare', 'Strings'], ['Klokkies', 'Little bells'], ['Rubberstewels', 'Rubber boots']], ['Lang stawe klink laag en kort stawe hoog.', 'Long bars sound low and short bars high.']),
    k(2, ['Watter een is ’n slaginstrument?', 'Which one is a percussion instrument?'], ['’n Rammelaar', 'A shaker'], [['’n Fluit', 'A flute'], ['’n Kitaar', 'A guitar'], ['’n Viool', 'A violin']], ['Slaginstrumente slaan of skud ons.', 'We hit or shake percussion instruments.']),
    k(2, ['Watter een maak ’n lae klank?', 'Which one makes a low sound?'], ['’n Groot trom', 'A big drum'], [['’n Fluitjie', 'A whistle'], ['’n Voëltjie', 'A small bird'], ['’n Klein klokkie', 'A small bell']], ['Groot dinge klink dikwels laag.', 'Big things often sound low.']),
    k(2, ['Die musiek word al hoe sagter. Wat het verander?', 'The music gets softer and softer. What has changed?'], ['Die dinamika', 'The dynamics'], [['Die tempo', 'The tempo'], ['Die ritme', 'The rhythm'], ['Die maatslag', 'The beat']], ['Dinamika is hoe hard of sag musiek is.', 'Dynamics is how loud or soft music is.']),
    k(3, ['Hoe sing jy ’n slaapliedjie vir ’n baba?', 'How do you sing a lullaby to a baby?'], ['Stadig en sag', 'Slow and soft'], [['Vinnig en sag', 'Fast and soft'], ['Stadig en hard', 'Slow and loud'], ['Vinnig en hard', 'Fast and loud']], ['Stadige, sagte musiek maak rustig.', 'Slow, soft music is calming.']),
    k(3, ['Jy klap een keer en hou die klank twee tellings. Watter noot is dit?', 'You clap once and hold the sound for two counts. Which note is it?'], ['’n Halfnoot', 'A half note'], [['’n Kwartnoot', 'A quarter note'], ['’n Heelnoot', 'A whole note'], ['’n Agtstenoot', 'An eighth note']], ['’n Halfnoot is die helfte van vier tellings.', 'A half note is half of four counts.']),
    k(3, ['Hoe wys jy in mimiek dat die sop warm is?', 'How do you show in mime that the soup is hot?'], ['Blaas oor die lepel', 'Blow on the spoon'], [['Sê dat dit brand', 'Say that it burns'], ['Skryf dit op papier', 'Write it on paper'], ['Skree hard', 'Shout loudly']], ['In mimiek gebruik jy nie woorde of geluid nie.', 'In mime you use no words or sounds.']),
    k(3, ['Hoe klink ’n klein trom langs ’n groot trom?', 'How does a small drum sound next to a big drum?'], ['Hoër', 'Higher'], [['Laer', 'Lower'], ['Stadiger', 'Slower'], ['Presies dieselfde', 'Exactly the same']], ['Kleiner instrumente klink gewoonlik hoër.', 'Smaller instruments usually sound higher.']),
    k(4, ['Een halfnoot en twee kwartnote. Hoeveel tellings is dit?', 'One half note and two quarter notes. How many counts is it?'], ['Vier', 'Four'], [['Drie', 'Three'], ['Vyf', 'Five'], ['Ses', 'Six']], ['2 + 1 + 1 = 4.', '2 + 1 + 1 = 4.']),
    k(4, ['Watter een duur net so lank soos twee halfnote?', 'Which one lasts as long as two half notes?'], ['’n Heelnoot', 'A whole note'], [['’n Kwartnoot', 'A quarter note'], ['Twee kwartnote', 'Two quarter notes'], ['Twee heelnote', 'Two whole notes']], ['2 + 2 = 4, en ’n heelnoot is vier tellings.', '2 + 2 = 4, and a whole note is four counts.']),
    k(4, ['Die musiek word vinniger en harder. Wat gebeur seker in die storie?', 'The music gets faster and louder. What probably happens in the story?'], ['Iemand word gejaag', 'Someone is being chased'], [['Iemand raak aan die slaap', 'Someone falls asleep'], ['Iemand sit en rus', 'Someone sits and rests'], ['Iemand fluister saggies', 'Someone whispers softly']], ['Tempo en dinamika wys hoe opgewonde die storie is.', 'Tempo and dynamics show how exciting the story is.']),
    k(4, ['Gumboot-dansers het geen trom nie. Hoe hou hulle die maatslag?', 'Gumboot dancers have no drum. How do they keep the beat?'], ['Hulle slaan hul stewels', 'They slap their boots'], [['Hulle blaas fluite', 'They blow flutes'], ['Hulle tokkel snare', 'They pluck strings'], ['Hulle beweeg handpoppe', 'They move hand puppets']], ['Hul stewels en voete is die slaginstrument.', 'Their boots and feet are the percussion.']),
    k(5, ['Jy het vier tellings nodig. Jy het een halfnoot. Wat kort nog?', 'You need four counts. You have one half note. What is missing?'], ['Twee kwartnote', 'Two quarter notes'], [['Een kwartnoot', 'One quarter note'], ['Twee halfnote', 'Two half notes'], ['’n Heelnoot', 'A whole note']], ['2 + 1 + 1 = 4.', '2 + 1 + 1 = 4.']),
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
        'Jy het ’n linkerhand en ’n regterhand. Kloksgewys draai soos die wysers van ’n horlosie. Antikloksgewys draai die ander kant toe.',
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
        'Reëls hou almal veilig en die spel eerlik. Wag jou beurt. Sê eerlik as jy uit is. Wens die wenners geluk. Warm eers op, dan is jou spiere reg om te hardloop.',
        'Rules keep everyone safe and the game fair. Wait your turn. Be honest when you are out. Congratulate the winners. Warm up first, then your muscles are ready to run.',
      ),
      pic: 'soccer-ball',
    },
    {
      title: B('Speletjies en sport', 'Games and sports'),
      text: B(
        'In netbal gooi jy die bal in ’n hoë ring. In krieket slaan jy dit met ’n kolf en in hokkie met ’n stok. In rugby gooi jy die bal agtertoe vir jou span. Hinkelbaan speel jy in blokke op die grond.',
        'In netball you throw the ball into a high ring. In cricket you hit it with a bat and in hockey with a stick. In rugby you pass the ball backwards to your team. You play hopscotch in blocks on the ground.',
      ),
      pic: 'rugby-football',
      fun: B('Terwyl sokker aan die gang is, mag net die doelwagter die bal vashou.', 'While soccer is in play, only the goalkeeper may hold the ball.'),
    },
    {
      title: B('Beweeg veilig', 'Move safely'),
      text: B(
        'Buig jou knieë as jy land. Los spasie om jou en kyk waar jy hardloop. Swem net as ’n grootmens kyk. As iemand in die water sukkel, roep hulp. Moenie self inspring nie.',
        'Bend your knees when you land. Leave space around you and look where you run. Swim only when a grown-up is watching. If someone struggles in the water, call for help. Do not jump in yourself.',
      ),
      pic: 'person-swimming',
    },
  ],
  asks: [
    k(1, ['Waarmee slaan jy die bal in hokkie?', 'What do you hit the ball with in hockey?'], ['’n Stok', 'A stick'], [['’n Kolf', 'A bat'], ['’n Raket', 'A racket'], ['Jou hand', 'Your hand']], ['In krieket gebruik jy ’n kolf en in hokkie ’n stok.', 'In cricket you use a bat and in hockey a stick.']),
    k(1, ['Waarin gooi jy die bal in netbal?', 'What do you throw the ball into in netball?'], ['’n Hoë ring', 'A high ring'], [['’n Groot net op die grond', 'A big net on the ground'], ['’n Gat in die gras', 'A hole in the grass'], ['’n Wit blok', 'A white block']], ['Die ring sit bo aan ’n paal.', 'The ring is at the top of a pole.']),
    k(1, ['Wat doen jy met jou knieë as jy land?', 'What do you do with your knees when you land?'], ['Ek buig hulle', 'I bend them'], [['Ek hou hulle reguit', 'I keep them straight'], ['Ek druk hulle teen mekaar', 'I press them together'], ['Ek draai hulle uit', 'I turn them out']], ['Gebuigde knieë maak die landing sag.', 'Bent knees make the landing soft.']),
    k(1, ['Jy hardloop van 12 na 3 op ’n horlosie. Watter kant is dit?', 'You run from 12 to 3 on a clock. Which way is it?'], ['Kloksgewys', 'Clockwise'], [['Antikloksgewys', 'Anticlockwise'], ['Agteruit', 'Backwards'], ['Reguit op', 'Straight up']], ['Die wysers beweeg ook van 12 na 3.', 'The hands also move from 12 to 3.']),
    k(2, ['Hoekom warm ons op voor ’n wedloop?', 'Why do we warm up before a race?'], ['Om ons spiere reg te kry', 'To get our muscles ready'], [['Om vinniger moeg te word', 'To get tired faster'], ['Om die reëls te leer', 'To learn the rules'], ['Om dors te word', 'To get thirsty']], ['Koue spiere kry maklik seer.', 'Cold muscles get hurt easily.']),
    k(2, ['In watter sport gooi jy die bal agtertoe vir jou span?', 'In which sport do you pass the ball backwards to your team?'], ['Rugby', 'Rugby'], [['Netbal', 'Netball'], ['Sokker', 'Soccer'], ['Hokkie', 'Hockey']], ['’n Vorentoe-gooi is teen rugby se reëls.', 'A forward pass is against the rules of rugby.']),
    k(2, ['In watter sport mag net die doelwagter die bal vashou?', 'In which sport may only the goalkeeper hold the ball?'], ['Sokker', 'Soccer'], [['Rugby', 'Rugby'], ['Netbal', 'Netball'], ['Krieket', 'Cricket']], ['Die ander spelers gebruik hul voete.', 'The other players use their feet.']),
    k(2, ['Jou span verloor. Wat doen jy ná die spel?', 'Your team loses. What do you do after the game?'], ['Ek wens hulle geluk', 'I congratulate them'], [['Ek sê hulle het gekul', 'I say they cheated'], ['Ek loop dadelik weg', 'I walk away at once'], ['Ek vat die bal huis toe', 'I take the ball home']], ['Goeie spelers is gaaf, of hulle wen of verloor.', 'Good players are kind, whether they win or lose.']),
    k(2, ['Watter speletjie speel jy in blokke op die grond?', 'Which game do you play in blocks on the ground?'], ['Hinkelbaan', 'Hopscotch'], [['Toutjiespring', 'Skipping'], ['Kat en Muis', 'Cat and Mouse'], ['Netbal', 'Netball']], ['Jy spring van blok tot blok.', 'You jump from block to block.']),
    k(3, ['Die bal raak jou, maar niemand sien dit nie. Wat doen jy?', 'The ball touches you, but nobody sees it. What do you do?'], ['Ek sê ek is uit', 'I say I am out'], [['Ek speel stil verder', 'I quietly play on'], ['Ek wag tot iemand vra', 'I wait until someone asks'], ['Ek sê dit was my maat', 'I say it was my friend']], ['Eerlike spel is lekker vir almal.', 'Honest play is fun for everyone.']),
    k(3, ['Jou maat sukkel in diep water. Wat doen jy eerste?', 'Your friend struggles in deep water. What do you do first?'], ['Ek roep hard om hulp', 'I shout for help'], [['Ek spring in', 'I jump in'], ['Ek swem na hom toe', 'I swim to him'], ['Ek wag eers ’n bietjie', 'I first wait a bit']], ['As jy inspring, is julle dalk albei in gevaar.', 'If you jump in, you may both be in danger.']),
    k(3, ['Twee kinders hardloop en kyk albei op na die bal. Wat kan gebeur?', 'Two children run and both look up at the ball. What can happen?'], ['Hulle stamp koppe', 'They bump heads'], [['Hulle wen albei', 'They both win'], ['Hulle word kouer', 'They get colder'], ['Hulle hardloop stadiger', 'They run slower']], ['Los spasie en kyk waar jy hardloop.', 'Leave space and look where you run.']),
    k(3, ['Sam nael dadelik in die koue. Sy been trek seer. Wat vergeet hy?', 'Sam sprints at once in the cold. His leg hurts. What did he forget?'], ['Om op te warm', 'To warm up'], [['Om sy beurt te wag', 'To wait his turn'], ['Om sy knieë te buig', 'To bend his knees'], ['Om spasie te los', 'To leave space']], ['Begin stadig, dan word jou spiere warm.', 'Start slowly, then your muscles get warm.']),
    k(3, ['Lebo en Ané wil albei eerste kolf. Wat is regverdig?', 'Lebo and Ané both want to bat first. What is fair?'], ['Trek strooitjies', 'Draw straws'], [['Die grootste kind eerste', 'The biggest child first'], ['Wie die hardste skree', 'Whoever shouts loudest'], ['Wie die kolf vashou', 'Whoever holds the bat']], ['Dan het albei dieselfde kans.', 'Then both have the same chance.']),
    k(4, ['Jy draai van 12 terug na 9 op ’n horlosie. Watter kant?', 'You turn from 12 back to 9 on a clock. Which way?'], ['Antikloksgewys', 'Anticlockwise'], [['Kloksgewys', 'Clockwise'], ['Reguit af', 'Straight down'], ['Reguit op', 'Straight up']], ['Die wysers beweeg nooit van 12 terug na 9 nie.', 'The hands never move from 12 back to 9.']),
    k(4, ['Jy kyk vir jou maat. Hy lig sy regterhand. Waar sien jy dit?', 'You face a friend. He lifts his right hand. Where do you see it?'], ['Aan my linkerkant', 'On my left side'], [['Aan my regterkant', 'On my right side'], ['Agter my', 'Behind me'], ['In die middel', 'In the middle']], ['Hy staan andersom. Sy regs is by jou links.', 'He is the other way round. His right is on your left.']),
    k(4, ['Wat is dieselfde by krieket en hokkie?', 'What is the same in cricket and hockey?'], ['Jy slaan die bal', 'You hit the ball'], [['Jy skop die bal', 'You kick the ball'], ['Jy gooi in ’n ring', 'You throw into a ring'], ['Jy speel in blokke', 'You play in blocks']], ['Die een gebruik ’n kolf en die ander ’n stok.', 'One uses a bat and the other a stick.']),
    k(5, ['’n Speletjie het geen reëls nie. Wat sal seker gebeur?', 'A game has no rules. What will probably happen?'], ['Kinders sal stry', 'Children will argue'], [['Almal sal wen', 'Everyone will win'], ['Dit sal veiliger wees', 'It will be safer'], ['Niemand sal seerkry nie', 'Nobody will get hurt']], ['Sonder reëls weet niemand wat eerlik is nie.', 'Without rules nobody knows what is fair.']),
  ],
};

export const UNITS_LIFE4: Unit[] = [U31, U32, U33, U34, U35, U36, U37, U38, U39, U40];
