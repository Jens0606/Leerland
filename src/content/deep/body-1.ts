// Deep course "body" (Human body and life sciences), units 1–5: cells, skeleton, muscles, skin, eyes.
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

// ───────────────────────── Unit 1: living things and cells ─────────────────────────

const ANIMAL_CELL = `
<path d="M200 38 C285 30 350 80 352 150 C354 225 290 272 205 268 C120 272 52 232 50 152 C48 80 115 44 200 38Z" fill="#ffe3ea" stroke="#333" stroke-width="3"/>
<g fill="#f6b8c6"><circle cx="110" cy="105" r="3"/><circle cx="125" cy="118" r="3"/><circle cx="250" cy="215" r="3"/><circle cx="270" cy="170" r="3"/><circle cx="140" cy="235" r="3"/><circle cx="300" cy="150" r="3"/><circle cx="85" cy="150" r="3"/></g>
<circle cx="190" cy="140" r="42" fill="#cdbcf2" stroke="#333" stroke-width="2"/>
<circle cx="182" cy="134" r="12" fill="#8e6fd1" stroke="#333" stroke-width="1.5"/>
<g stroke="#333" stroke-width="2"><ellipse cx="290" cy="100" rx="30" ry="16" fill="#ffc48a" transform="rotate(-25 290 100)"/><ellipse cx="105" cy="205" rx="30" ry="16" fill="#ffc48a" transform="rotate(20 105 205)"/><ellipse cx="275" cy="215" rx="26" ry="14" fill="#ffc48a" transform="rotate(-10 275 215)"/></g>
<g fill="none" stroke="#d9822b" stroke-width="2"><path d="M268 108 q10 -14 18 0 q8 14 16 -2 q8 -14 14 -6" transform="rotate(-25 290 100)"/><path d="M85 212 q10 -14 18 0 q8 14 16 -2 q8 -14 14 -6" transform="rotate(20 105 205)"/></g>
`;

const PLANT_CELL = `
<rect x="40" y="30" width="320" height="240" rx="22" fill="#d5ecc2" stroke="#5a7d2a" stroke-width="9"/>
<rect x="53" y="43" width="294" height="214" rx="14" fill="#f1f8e6" stroke="#333" stroke-width="2"/>
<ellipse cx="215" cy="158" rx="95" ry="70" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<circle cx="100" cy="85" r="30" fill="#cdbcf2" stroke="#333" stroke-width="2"/>
<circle cx="95" cy="82" r="9" fill="#8e6fd1" stroke="#333" stroke-width="1.5"/>
<g stroke="#333" stroke-width="2" fill="#5fbf63"><ellipse cx="305" cy="68" rx="24" ry="12" transform="rotate(15 305 68)"/><ellipse cx="320" cy="238" rx="24" ry="12" transform="rotate(-20 320 238)"/><ellipse cx="105" cy="225" rx="24" ry="12" transform="rotate(10 105 225)"/><ellipse cx="80" cy="150" rx="22" ry="11" transform="rotate(80 80 150)"/></g>
<g stroke="#3e8e41" stroke-width="2"><path d="M290 68 l30 6M303 58 l6 20"/><path d="M305 238 l30 -8M318 228 l-5 20"/><path d="M90 225 l30 4M103 215 l4 20"/></g>`;

const U1: Unit = {
  id: 'body-cells',
  title: B('Lewende dinge en selle', 'Living things and cells'),
  blurb: B('Wat is "lewendig" regtig, en waarmee is jou liggaam gebou?', 'What does "alive" really mean, and what is your body built from?'),
  pic: 'microscope',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Living and non-living things (germs are alive but too small to see)' }],
  pages: [
    {
      title: B('Wat maak iets lewendig?', 'What makes something alive?'),
      text: B(
        'Alle lewende dinge doen sewe take: hulle beweeg, kry energie uit kos (respirasie), voel hul omgewing aan (sensitiwiteit), groei, plant voort, skei afval uit en neem kos in (voeding).\n\nŉ Klip doen niks hiervan nie. ŉ Saadjie lyk of dit niks doen nie, maar dit is lewendig: dit wag net vir water.',
        'All living things do seven jobs: they move, get energy from food (respiration), sense their surroundings (sensitivity), grow, reproduce, get rid of waste (excretion) and take in food (nutrition).\n\nA stone does none of these. A seed looks as if it does nothing, but it is alive: it is just waiting for water.',
      ),
      pic: 'seedling',
      fun: B('Plante beweeg ook! ŉ Sonneblom draai sy kop stadig na die son toe.', 'Plants move too! A sunflower slowly turns its head towards the sun.'),
    },
    {
      title: B('Die bousteen van die lewe', 'The building block of life'),
      text: B(
        'Alle lewende dinge is uit selle gebou. ŉ Sel is die kleinste deel wat self lewendig is. Die meeste selle is só klein dat jy ŉ mikroskoop nodig het om hulle te sien – ŉ mens se sel is dalk maar 0,02 mm breed.\n\nWaarom bly selle klein? ŉ Sel kry alles deur sy buitekant. ŉ Groter sel het relatief minder buitekant vir sy binnekant, so dit sou honger bly.',
        'All living things are built from cells. A cell is the smallest part that is itself alive. Most cells are so small that you need a microscope to see them – a human cell may be only 0.02 mm wide.\n\nWhy do cells stay small? A cell gets everything through its outside surface. A bigger cell has relatively less surface for its inside, so it would go hungry.',
      ),
      pic: 'microscope',
      fun: B('Robert Hooke het in 1665 kurk onder ŉ mikroskoop bekyk en die klein kamertjies "selle" genoem.', 'In 1665 Robert Hooke looked at cork under a microscope and called its tiny little rooms "cells".'),
    },
    {
      title: B('Binne ŉ dieresel', 'Inside an animal cell'),
      text: B(
        'ŉ Dieresel het hierdie dele:\n• Selmembraan: ŉ dun vel wat bepaal wat in en uit mag gaan.\n• Sitoplasma: die jellie-agtige binnekant waar baie werk gedoen word.\n• Selkern: die "bestuurder" met die instruksies van die sel.\n• Mitochondria: hier word energie uit kos en suurstof vrygestel.\n\nTik die genommerde kolle om meer te leer.',
        'An animal cell has these parts:\n• Cell membrane: a thin skin that decides what may go in and out.\n• Cytoplasm: the jelly-like inside where a lot of work is done.\n• Nucleus: the "manager" holding the cell\'s instructions.\n• Mitochondria: where energy is released from food and oxygen.\n\nTap the numbered dots to learn more.',
      ),
      diagram: {
        svg: ANIMAL_CELL,
        parts: [
          { id: 'nucleus', x: 190, y: 145, name: B('Selkern', 'Nucleus'), info: B('Bevat die instruksies (DNS) wat die sel se werk beheer.', 'Holds the instructions (DNA) that control the cell\'s work.') },
          { id: 'membrane', x: 350, y: 150, name: B('Selmembraan', 'Cell membrane'), info: B('Die dun buitevel van die sel. Dit laat net sekere stowwe deur.', 'The thin outer skin of the cell. It lets only certain substances through.') },
          { id: 'cytoplasm', x: 235, y: 168, name: B('Sitoplasma', 'Cytoplasm'), info: B('Jellie-agtige vloeistof waarin die ander dele dryf en baie chemiese reaksies plaasvind.', 'Jelly-like liquid in which the other parts float and many chemical reactions happen.') },
          { id: 'mito', x: 290, y: 100, name: B('Mitochondrion', 'Mitochondrion'), info: B('Stel energie uit kos en suurstof vry. Aktiewe selle het baie daarvan.', 'Releases energy from food and oxygen. Active cells have many of them.') },
          { id: 'mito2', x: 105, y: 205, name: B('Nog ŉ mitochondrion', 'Another mitochondrion'), info: B('Een sel het dikwels honderde mitochondria – plural: mitochondria.', 'One cell often has hundreds of mitochondria (plural of mitochondrion).') },
        ],
      },
    },
    {
      title: B('Plantsel teenoor dierestel', 'Plant cell versus animal cell'),
      text: B(
        'ŉ Plantsel het alles wat ŉ dierestel het, plus drie ekstra dinge:\n• Selwand: ŉ stywe wand van sellulose buite die membraan. Dit gee plante hul vorm.\n• Chloroplaste: groen dele wat sonlig gebruik om kos te maak (fotosintese).\n• Groot vakuool: ŉ sak vol water wat die sel styf hou.\n\nDaarom het ŉ blaar chloroplaste, maar ŉ wortel gewoonlik nie: onder die grond is daar geen lig nie.',
        'A plant cell has everything an animal cell has, plus three extras:\n• Cell wall: a stiff wall of cellulose outside the membrane. It gives plants their shape.\n• Chloroplasts: green parts that use sunlight to make food (photosynthesis).\n• Large vacuole: a bag full of water that keeps the cell firm.\n\nThat is why a leaf has chloroplasts but a root usually does not: there is no light underground.',
      ),
      diagram: {
        svg: PLANT_CELL,
        parts: [
          { id: 'wall', x: 40, y: 125, name: B('Selwand', 'Cell wall'), info: B('Stywe wand van sellulose. Dierselle het dit nie.', 'Stiff wall of cellulose. Animal cells do not have one.') },
          { id: 'membrane', x: 53, y: 215, name: B('Selmembraan', 'Cell membrane'), info: B('Sit net binne die selwand en beheer wat in en uit gaan.', 'Lies just inside the cell wall and controls what goes in and out.') },
          { id: 'vacuole', x: 215, y: 158, name: B('Groot vakuool', 'Large vacuole'), info: B('Vol water. Dit druk teen die wand en hou die sel (en die plant) styf.', 'Full of water. It pushes against the wall and keeps the cell (and the plant) firm.') },
          { id: 'nucleus', x: 118, y: 100, name: B('Selkern', 'Nucleus'), info: B('Beheer die sel, net soos in ŉ dierestel.', 'Controls the cell, just as in an animal cell.') },
          { id: 'chloro', x: 305, y: 68, name: B('Chloroplas', 'Chloroplast'), info: B('Groen deeltjie wat sonlig, water en koolstofdioksied in kos omskakel.', 'A green part that turns sunlight, water and carbon dioxide into food.') },
        ],
      },
    },
    {
      title: B('Van sel tot liggaam', 'From cell to body'),
      text: B(
        'ŉ Mens het meer as 30 triljoen selle, maar hulle doen nie almal dieselfde werk nie. Elke soort sel is ŉ spesialis: spierselle trek saam, senuweeselle dra boodskappe en wortelhaarselle het ŉ lang dun haartjie om baie water op te neem.\n\nEen soort selle wat saam werk, is ŉ weefsel (spierweefsel). Verskillende weefsels saam vorm ŉ orgaan (die maag). Organe wat saamwerk, vorm ŉ orgaanstelsel (die spysverteringstelsel). Alle stelsels saam maak een organisme.',
        'A human has more than 30 trillion cells, but they do not all do the same job. Each kind of cell is a specialist: muscle cells shorten, nerve cells carry messages and root hair cells have a long thin hair to take in lots of water.\n\nA group of the same kind of cell working together is a tissue (muscle tissue). Different tissues together make an organ (the stomach). Organs that work together form an organ system (the digestive system). All the systems together make one organism.',
      ),
      pic: 'person-running',
      fun: B('Jou liggaam vervang elke sekond miljoene selle – jou vel verander byna heeltemal elke paar weke.', 'Your body replaces millions of cells every second – your outer skin is replaced almost completely every few weeks.'),
    },
  ],
  asks: [
    k(1, ['Wat is die kleinste deel van ŉ lewende ding wat self lewendig is?', 'What is the smallest part of a living thing that is itself alive?'], ['ŉ Sel', 'A cell'], [['ŉ Weefsel', 'A tissue'], ['ŉ Orgaan', 'An organ'], ['ŉ Orgaanstelsel', 'An organ system']], ['Selle is die boustene van alle lewende dinge.', 'Cells are the building blocks of all living things.'], 'microscope'),
    k(1, ['Watter selonderdeel beheer wat in die sel gebeur?', 'Which cell part controls what happens in the cell?'], ['Die selkern', 'The nucleus'], [['Die selwand', 'The cell wall'], ['Die vakuool', 'The vacuole'], ['Die chloroplas', 'The chloroplast']], ['Die selkern bevat die instruksies van die sel.', 'The nucleus holds the instructions of the cell.']),
    k(1, ['Watter deel het plantselle, maar dierselle nie?', 'Which part do plant cells have that animal cells do not?'], ['ŉ Selwand', 'A cell wall'], [['ŉ Selkern', 'A nucleus'], ['ŉ Selmembraan', 'A cell membrane'], ['Sitoplasma', 'Cytoplasm']], ['Net plante (en sampioene) het ŉ stywe selwand; al die ander dele kom in albei voor.', 'Plant cells have a stiff cell wall; the other parts are found in both kinds of cell.']),
    k(1, ['ŉ Groep selle van dieselfde soort wat dieselfde werk doen, heet ŉ ...', 'A group of cells of the same kind doing the same job is called a ...'], ['weefsel', 'tissue'], [['orgaan', 'organ'], ['organisme', 'organism'], ['orgaanstelsel', 'organ system']], ['Voorbeelde: spierweefsel en senuweeweefsel.', 'Examples: muscle tissue and nerve tissue.']),
    k(2, ['Die hart is ŉ voorbeeld van ŉ ...', 'The heart is an example of an ...'], ['orgaan', 'organ'], [['weefsel', 'tissue'], ['sel', 'cell'], ['orgaanstelsel', 'organ system']], ['Die hart bestaan uit verskillende weefsels wat saam een werk doen: bloed pomp.', 'The heart is made of different tissues working together to do one job: pump blood.'], 'anatomical-heart'),
    k(2, ['Waarmee kyk ons na die meeste selle?', 'What do we use to look at most cells?'], ['ŉ Mikroskoop', 'A microscope'], [['ŉ Gewone vergrootglas', 'An ordinary magnifying glass'], ['ŉ Verkyker', 'Binoculars'], ['ŉ Teleskoop', 'A telescope']], ['Selle is gewoonlik te klein om met die blote oog te sien.', 'Cells are usually too small to see with the bare eye.']),
    k(2, ['Watter deel van die plantsel maak kos met behulp van sonlig?', 'Which part of the plant cell makes food using sunlight?'], ['Die chloroplas', 'The chloroplast'], [['Die mitochondrion', 'The mitochondrion'], ['Die selkern', 'The nucleus'], ['Die selmembraan', 'The cell membrane']], ['Chloroplaste bevat die groen stof wat sonlig vasvang.', 'Chloroplasts contain the green substance that captures sunlight.'], 'leaf-fluttering-in-wind'),
    k(2, ['Wat doen die mitochondria in ŉ sel?', 'What do the mitochondria do in a cell?'], ['Hulle stel energie uit kos en suurstof vry', 'They release energy from food and oxygen'], [['Hulle bewaar die sel se instruksies en beheer sy werk', 'They store the cell\'s instructions and control its work'], ['Hulle hou die sel styf deur dit met water te vul', 'They keep the cell firm by filling it with water'], ['Hulle maak kos vir die sel uit sonlig', 'They make food for the cell from sunlight']], ['Mitochondria is die sel se "kragstasies".', 'Mitochondria are the cell\'s "power stations".']),
    k(2, ['Watter lewensproses beteken om afval uit te skei?', 'Which life process means getting rid of waste?'], ['Uitskeiding', 'Excretion'], [['Voortplanting', 'Reproduction'], ['Sensitiwiteit', 'Sensitivity'], ['Groei', 'Growth']], ['Die ander drie is groei, voortplanting en om die omgewing aan te voel.', 'The others are growth, reproduction and sensing the surroundings.']),
    k(2, ['Wat doen die selmembraan?', 'What does the cell membrane do?'], ['Dit bepaal wat in en uit die sel gaan', 'It controls what goes in and out of the cell'], [['Dit maak kos vir die sel met behulp van sonlig', 'It makes food for the cell using sunlight'], ['Dit hou die sel se instruksies binne die sel', 'It holds the cell\'s instructions inside the cell'], ['Dit gee ŉ plantsel sy stywe, vaste vorm', 'It gives a plant cell its stiff, fixed shape']], ['Die membraan is soos ŉ hekwagter vir die sel.', 'The membrane is like a gatekeeper for the cell.']),
    k(3, ['Watter volgorde gaan van die kleinste na die grootste?', 'Which order goes from smallest to biggest?'], ['Sel, weefsel, orgaan, orgaanstelsel', 'Cell, tissue, organ, organ system'], [['Weefsel, sel, orgaan, orgaanstelsel', 'Tissue, cell, organ, organ system'], ['Sel, orgaan, weefsel, orgaanstelsel', 'Cell, organ, tissue, organ system'], ['Orgaan, sel, weefsel, orgaanstelsel', 'Organ, cell, tissue, organ system']], ['Selle vorm weefsels, weefsels vorm organe, organe vorm stelsels.', 'Cells make tissues, tissues make organs, organs make systems.']),
    k(3, ['Waarom bly ŉ plant se stam regop, al het dit geen bene nie?', 'Why does a plant stem stand upright although it has no bones?'], ['Die selle het stywe wande en is vol water', 'Its cells have stiff walls and are full of water'], [['Die selle het ekstra mitochondria wat soos bene werk', 'Its cells have extra mitochondria that work like bones'], ['Die selle het geen membrane nie en bly daarom hard', 'Its cells have no membranes, so they stay hard'], ['Chloroplaste in die selle hou die stam regop', 'Chloroplasts inside its cells hold the stem up']], ['Die waterdruk van die vakuool teen die selwand maak die sel styf.', 'The water pressure of the vacuole against the cell wall makes the cell firm.']),
    k(3, ['ŉ Spiersel gebruik baie energie. Watter deel verwag jy om in groot getalle te vind?', 'A muscle cell uses a lot of energy. Which part would you expect to find in large numbers?'], ['Mitochondria', 'Mitochondria'], [['Chloroplaste', 'Chloroplasts'], ['Selwande', 'Cell walls'], ['Groot vakuole', 'Large vacuoles']], ['Mitochondria stel die energie vry. Spiere is dierselle, so hulle het nie chloroplaste of selwande nie.', 'Mitochondria release the energy. Muscles are animal cells, so they have no chloroplasts or cell walls.']),
    k(3, ['Watter een bestaan uit verskillende weefsels wat saamwerk?', 'Which one is made of different tissues working together?'], ['Die maag, wat uit verskeie weefsels bestaan', 'The stomach, with several tissues'], [['ŉ Enkele senuweesel met sy lang vesels', 'A single nerve cell with its long fibre'], ['ŉ Laag spierselle op sigself alleen', 'A layer of muscle cells on its own'], ['ŉ Enkele rooibloedsel wat suurstof dra', 'A single red blood cell carrying oxygen']], ['ŉ Orgaan het verskillende weefsels – die maag het spier-, klier- en senuweeweefsel.', 'An organ has different tissues – the stomach has muscle, gland and nerve tissue.']),
    k(3, ['Waarom het wortelselle gewoonlik nie chloroplaste nie?', 'Why do root cells usually have no chloroplasts?'], ['Onder die grond is daar geen lig om kos mee te maak nie', 'There is no light underground to make food with'], [['Wortelselle het geen selkerne om hulle te beheer nie', 'Root cells have no nuclei to control them'], ['Chloroplaste kom net in dierselle voor, nie in plante nie', 'Chloroplasts are found only in animal cells, not in plants'], ['Wortels kry hul kos van chloroplaste in die grond rondom hulle', 'Roots get their food from chloroplasts in the soil around them']], ['Chloroplaste het sonlig nodig; die wortel kry sy kos van die blare.', 'Chloroplasts need sunlight; the root is fed with food made in the leaves.']),
    k(3, ['Wortelhaarselle het ŉ lang dun haartjie. Wat is die voordeel?', 'Root hair cells have a long thin hair. What is the advantage?'], ['Meer oppervlak om water op te neem', 'More surface to take in water'], [['Dit hou meer chloroplaste vas', 'It holds more chloroplasts'], ['Dit maak die wortel swaarder', 'It makes the root heavier'], ['Dit help die sel om te groei sonder kern', 'It helps the cell grow without a nucleus']], ['Hoe meer oppervlak, hoe meer water kan indring.', 'The larger the surface, the more water can enter.']),
    k(4, ['ŉ Vlam gebruik suurstof, groei en beweeg. Waarom is dit nie lewend nie?', 'A flame uses oxygen, grows and moves. Why is it not alive?'], ['Dit is nie uit selle gebou nie en plant nie voort of voel nie aan nie', 'It is not made of cells and does not reproduce or sense']  , [['Dit is te warm, want lewende dinge is altyd koel, soos ŉ sel', 'It is too hot, because living things are always cool, like a cell'], ['Dit beweeg te vinnig, en lewende dinge beweeg net stadig en rustig', 'It moves too fast, and living things only move slowly and calmly'], ['Dit het geen eie kleur nie, so dit kan nie lewend wees nie, anders as plante', 'It has no colour of its own, so it cannot be alive, unlike a plant']], ['Lewende dinge het selle en doen al sewe lewensprosesse.', 'Living things have cells and carry out all seven life processes.'], 'fire'),
    k(4, ['ŉ Sel is 0,02 mm breed. Hoeveel sulke selle pas langs mekaar oor 1 mm?', 'A cell is 0.02 mm wide. How many such cells fit side by side across 1 mm?'], ['50', '50'], [['5', '5'], ['20', '20'], ['500', '500']], ['1 ÷ 0,02 = 50.', '1 ÷ 0.02 = 50.']),
    k(4, ['ŉ Plantsel het ŉ selwand en ŉ kern, maar geen chloroplaste. Uit watter deel van die plant kom dit waarskynlik?', 'A plant cell has a cell wall and a nucleus but no chloroplasts. Which part of the plant does it probably come from?'], ['Uit ŉ wortel onder die grond', 'From a root underground'], [['Uit ŉ blaar wat in die son groei', 'From a leaf growing in the sun'], ['Uit ŉ groen jong takkie', 'From a green young twig'], ['Uit ŉ groen grasspriet', 'From a green blade of grass']], ['Geen chloroplaste beteken geen lig om kos mee te maak nie, soos onder die grond.', 'No chloroplasts means no light to make food with, as underground.']),
    k(4, ['Wat sal eerste gebeur as ŉ sel se mitochondria ophou werk?', 'What would happen first if a cell\'s mitochondria stopped working?'], ['Die sel sou nie genoeg energie hê nie', 'The cell would not have enough energy'], [['Die sel sou sy kern verloor', 'The cell would lose its nucleus'], ['Die sel sou dadelik groen word', 'The cell would turn green at once'], ['Die sel sou meer water opneem en groter word', 'The cell would take in more water and grow bigger']], ['Sonder energie kan die sel nie sy werk doen nie.', 'Without energy the cell cannot do its work.']),
    k(4, ['Die vel is ŉ orgaan. Hoekom?', 'The skin is an organ. Why?'], ['Dit bestaan uit verskillende weefsels wat saam een werk doen', 'It is made of different tissues that do one job together'], [['Dit is een enkele reuse-sel wat sy werk alleen doen', 'It is one single huge cell that does its job alone'], ['Dit bestaan uit net een soort sel wat dieselfde werk doen', 'It is made of only one kind of cell doing the same job'], ['Dit is deel van die orgaanstelsel van die hart en werk saam met die hart', 'It is part of the heart\'s organ system and works with the heart']], ['Die vel bestaan onder meer uit beskermende buiteweefsel, bindweefsel, senuweeweefsel en spierweefsel.', 'Skin has protective outer tissue, connective tissue, nerve tissue and muscle tissue.']),
    k(5, ['ŉ Bakterie is een sel en leef sonder organe. Ons het organe. Wat is die beste rede?', 'A bacterium is one cell and lives without organs. We have organs. What is the best reason?'], ['Ons liggaam het triljoene gespesialiseerde selle; een klein sel kan nie alles doen nie', 'Our body has trillions of specialised cells; one tiny cell cannot do everything'], [['Bakterieë is nie lewend nie, so hulle het nooit organe nodig nie, maar lewende dinge soos ons wel', 'Bacteria are not alive, so they never need organs, but living things like us do'], ['Organe is net vir diere en nie vir lewende dinge waarvan die selle deel om voort te plant nie', 'Organs are only for animals, and not for living things whose cells divide to reproduce'], ['Mense se selle is baie groter as bakterieë se selle, so elkeen het sy eie organe nodig', 'Human cells are much bigger than bacterial cells, so each one needs its own organs']], ['Meer selle laat spesialisasie toe: elke soort sel doen een taak goed.', 'More cells allow specialisation: each kind of cell does one job well.']),
    k(5, ['Onder ŉ mikroskoop wat 400 keer vergroot, lyk ŉ sel van 0,02 mm hoe breed?', 'Under a microscope magnifying 400 times, how wide does a 0.02 mm cell look?'], ['8 mm', '8 mm'], [['0,8 mm', '0.8 mm'], ['80 mm', '80 mm'], ['0,0005 mm', '0.0005 mm']], ['0,02 × 400 = 8 mm.', '0.02 × 400 = 8 mm.'], 'microscope'),
    k(5, ['Waarom het groot, aktiewe diere nie net een reuse-sel nie, maar baie klein selle?', 'Why do large, active animals not have one giant cell but many tiny cells?'], ['ŉ Klein sel het meer oppervlak vir sy grootte om kos en suurstof in te neem', 'A small cell has more surface for its size to take in food and oxygen'], [['Klein selle het geen membraan nodig nie, want kos en suurstof vloei net reguit in', 'Small cells need no membrane, because food and oxygen simply flow straight in'], ['Reuse-selle sou veels te veel kerne hê om onder beheer te hou', 'Giant cells would have far too many nuclei to keep under control'], ['Selle kan glad nie groei nie, so elke sel bly vir altyd klein', 'Cells cannot grow at all, so every cell stays tiny for good']], ['Binnekant groei vinniger as buitekant, dus het groot selle te min oppervlak.', 'The inside grows faster than the outside, so big cells would have too little surface.']),
  ],
};

// ───────────────────────── Unit 2: the skeleton and bones ─────────────────────────

const bone = (d: string, w = 7) => `<path d="${d}" fill="none" stroke="#333" stroke-width="${w + 3}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f6efdc" stroke-width="${w}" stroke-linecap="round"/>`;
const ribs = [0, 1, 2, 3, 4, 5]
  .map((i) => {
    const y = 80 + i * 11;
    const out = 40 - i * 3;
    return [-1, 1].map((s) => bone(`M${200 + s * 6} ${y} C${200 + s * 25} ${y - 7} ${200 + s * (out + 8)} ${y + 2} ${200 + s * out} ${y + 24 - i * 2}`, 3.5)).join('');
  })
  .join('');
const vertebrae = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
  .map((i) => `<rect x="195" y="${62 + i * 6.4}" width="10" height="5.4" rx="2" fill="#f6efdc" stroke="#333" stroke-width="1.5"/>`)
  .join('');

const SKELETON = `
${bone('M196 68 L160 76 M204 68 L240 76', 5)}
${bone('M158 78 L146 148', 9)}${bone('M242 78 L254 148', 9)}
${bone('M146 152 L134 214 M150 152 L144 214', 4)}${bone('M254 152 L266 214 M250 152 L256 214', 4)}
<ellipse cx="139" cy="226" rx="9" ry="13" fill="#f6efdc" stroke="#333" stroke-width="2"/><ellipse cx="261" cy="226" rx="9" ry="13" fill="#f6efdc" stroke="#333" stroke-width="2"/>
${ribs}
<rect x="196" y="78" width="8" height="40" rx="4" fill="#f6efdc" stroke="#333" stroke-width="1.5"/>
${vertebrae}
<path d="M163 150 C146 168 160 194 186 192 L200 182 L214 192 C240 194 254 168 237 150 C222 160 178 160 163 150Z" fill="#f6efdc" stroke="#333" stroke-width="2.5"/>
<ellipse cx="184" cy="170" rx="7" ry="9" fill="#fdfdf5" stroke="#333" stroke-width="1.5"/><ellipse cx="216" cy="170" rx="7" ry="9" fill="#fdfdf5" stroke="#333" stroke-width="1.5"/>
${bone('M180 192 L174 248', 11)}${bone('M220 192 L226 248', 11)}
<circle cx="174" cy="252" r="7" fill="#f6efdc" stroke="#333" stroke-width="2"/><circle cx="226" cy="252" r="7" fill="#f6efdc" stroke="#333" stroke-width="2"/>
${bone('M174 259 L172 288', 7)}${bone('M226 259 L228 288', 7)}
<path d="M160 292 L186 292 L186 298 L160 298Z M214 292 L240 292 L240 298 L214 298Z" fill="#f6efdc" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="34" rx="23" ry="27" fill="#f6efdc" stroke="#333" stroke-width="2.5"/>
<path d="M185 54 C185 66 215 66 215 54 L212 50 L188 50Z" fill="#f6efdc" stroke="#333" stroke-width="2"/>
<ellipse cx="191" cy="33" rx="6" ry="7" fill="#555"/><ellipse cx="209" cy="33" rx="6" ry="7" fill="#555"/>
<path d="M200 40 l-3 8 h6z" fill="#555"/>`;

const LONG_BONE = `
<path d="M150 50 C140 20 185 10 200 24 C215 10 260 20 250 50 C246 66 224 74 222 96 L222 210 C224 232 246 240 250 258 C262 290 215 292 200 278 C185 292 138 290 150 258 C154 240 176 232 178 210 L178 96 C176 74 154 66 150 50Z" fill="#ead9b6" stroke="#333" stroke-width="2.5"/>
<path d="M150 50 C140 20 185 10 200 24 C215 10 260 20 250 50 C246 66 224 74 222 96 L222 210 C224 232 246 240 250 258 C262 290 215 292 200 278 C185 292 138 290 150 258 C154 240 176 232 178 210 L178 96 C176 74 154 66 150 50Z" fill="none" stroke="#b5651d" stroke-width="3" stroke-dasharray="7 4" transform="translate(0 0)"/>
<path d="M160 56 C156 36 186 30 200 38 C214 30 244 36 240 56 C236 70 214 80 212 100 L212 206 C214 226 236 234 240 252 C246 268 214 272 200 264 C186 272 154 268 160 252 C164 234 186 226 188 206 L188 100 C186 80 164 70 160 56Z" fill="#f9d4d4" stroke="#333" stroke-width="1.5"/>
<rect x="188" y="96" width="24" height="112" fill="#f7c95c" stroke="#333" stroke-width="1.5"/>
<g fill="#fff4f4" stroke="#c98a8a" stroke-width="1.2"><circle cx="180" cy="56" r="6"/><circle cx="198" cy="52" r="6"/><circle cx="218" cy="52" r="6"/><circle cx="234" cy="60" r="5"/><circle cx="190" cy="72" r="6"/><circle cx="210" cy="72" r="6"/><circle cx="200" cy="88" r="5"/><circle cx="180" cy="244" r="6"/><circle cx="200" cy="242" r="6"/><circle cx="220" cy="244" r="6"/><circle cx="192" cy="258" r="5"/><circle cx="208" cy="258" r="5"/></g>
<path d="M152 46 C143 22 186 12 200 26 C214 12 257 22 248 46 C230 36 214 40 200 36 C186 40 170 36 152 46Z" fill="#bfe2f5" stroke="#333" stroke-width="2"/>
<path d="M152 262 C140 288 186 290 200 282 C214 290 260 288 248 262 C230 270 214 268 200 270 C186 268 170 270 152 262Z" fill="#bfe2f5" stroke="#333" stroke-width="2"/>`;

const U2: Unit = {
  id: 'body-skeleton',
  title: B('Die geraamte en bene', 'The skeleton and bones'),
  blurb: B('206 bene wat jou regop hou, beskerm en bloed maak.', '206 bones that hold you up, protect you and make blood.'),
  pic: 'bone',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Animal skeletons (skull, backbone, ribs, limbs)' }],
  pages: [
    {
      title: B('Die raam van jou liggaam', 'The frame of your body'),
      text: B(
        'Jou geraamte doen vier take: dit ondersteun jou (sonder dit sou jy ŉ pap hopie wees), dit beskerm sagte organe, dit laat jou beweeg (spiere trek aan bene) en dit maak bloedselle in sommige bene.\n\nŉ Volwassene het 206 bene. ŉ Baba word met omtrent 300 gebore; sommige groei later saam, daarom is daar minder by volwassenes.',
        'Your skeleton does four jobs: it supports you (without it you would be a soft heap), it protects soft organs, it lets you move (muscles pull on bones) and it makes blood cells inside some bones.\n\nAn adult has 206 bones. A baby is born with about 300; some grow together later, which is why adults have fewer.',
      ),
      pic: 'skull',
      fun: B('Die dybeen is die langste been: ongeveer ŉ kwart van jou lengte!', 'The thigh bone is the longest bone: about a quarter of your height!'),
    },
    {
      title: B('Die belangrikste bene', 'The main bones'),
      text: B(
        'Die skedel beskerm jou brein. Die werwelkolom bestaan uit klein bene, werwels, met die rugmurg binne-in. Die ribbes vorm ŉ hok om die hart en longe. Die bekken dra die gewig van jou bolyf. Die boarmbeen is in jou bobeen en die dybeen in jou boud; die kneeskyf beskerm jou knie.\n\nTik die kolle om elke deel te sien.',
        'The skull protects your brain. The backbone is made of small bones called vertebrae, with the spinal cord inside. The ribs form a cage round the heart and lungs. The pelvis carries the weight of your upper body. The humerus is in your upper arm and the femur (thigh bone) in your leg; the kneecap protects the knee.\n\nTap the dots to see each part.',
      ),
      diagram: {
        svg: SKELETON,
        parts: [
          { id: 'skull', x: 200, y: 14, name: B('Skedel', 'Skull'), info: B('Bene wat saamgegroei is en die brein beskerm. Net die onderkaak kan beweeg.', 'Bones joined together to protect the brain. Only the lower jaw can move.') },
          { id: 'ribs', x: 168, y: 100, name: B('Ribbes', 'Rib cage'), info: B('12 pare ribbes beskerm die hart en longe en beweeg effens wanneer jy asem haal.', '12 pairs of ribs protect the heart and lungs and move a little when you breathe.') },
          { id: 'spine', x: 200, y: 134, name: B('Werwelkolom', 'Backbone'), info: B('ŉ Stapel werwels met kraakbeen tussenin. Dit beskerm die rugmurg en kan buig.', 'A stack of vertebrae with cartilage between them. It protects the spinal cord and can bend.') },
          { id: 'humerus', x: 152, y: 112, name: B('Boarmbeen (humerus)', 'Humerus'), info: B('Die lang been in die bo-arm, tussen skouer en elmboog.', 'The long bone in the upper arm, between shoulder and elbow.') },
          { id: 'pelvis', x: 170, y: 172, name: B('Bekken', 'Pelvis'), info: B('Ring van bene wat jou bolyf dra en jou ingewande beskerm. Die dybene sit hier vas.', 'A ring of bones that carries your upper body and protects organs. The thigh bones fit into it.') },
          { id: 'femur', x: 177, y: 222, name: B('Dybeen (femur)', 'Femur'), info: B('Die langste en sterkste been in jou liggaam.', 'The longest and strongest bone in your body.') },
        ],
      },
    },
    {
      title: B('Binne-in ŉ been', 'Inside a bone'),
      text: B(
        'ŉ Been is lewendig: dit groei, het bloedvate en genees as dit breek. Dit bestaan uit kalsium (maak dit hard) en kollageen (maak dit effens buigbaar).\n\nBuite sit ŉ dun beenvlies. Daaronder is kompakte been, dig en sterk. By die punte is sponsbeen met baie gaatjies: dit maak die been liggaam en tog sterk. In die holtes is beenmurg. Rooi murg maak bloedselle; geel murg bêre vet. Kraakbeen bedek die punte sodat die bene glad gly.',
        'A bone is alive: it grows, has blood vessels and heals when it breaks. It is made of calcium (which makes it hard) and collagen (which makes it slightly flexible).\n\nOutside is a thin skin, the periosteum. Under it is compact bone, dense and strong. At the ends is spongy bone full of tiny holes: it makes the bone light yet strong. In the holes is bone marrow. Red marrow makes blood cells; yellow marrow stores fat. Cartilage covers the ends so that bones glide smoothly.',
      ),
      diagram: {
        svg: LONG_BONE,
        parts: [
          { id: 'cartilage', x: 200, y: 22, name: B('Kraakbeen', 'Cartilage'), info: B('Gladde, rubberagtige laag op die punt wat wrywing in die gewrig verminder.', 'A smooth, rubbery layer on the end that reduces friction in the joint.') },
          { id: 'spongy', x: 190, y: 60, name: B('Sponsbeen', 'Spongy bone'), info: B('Vol gaatjies, dus liggaam, maar sterk. Rooi murg in die gaatjies maak bloedselle.', 'Full of small holes, so light but strong. Red marrow in the holes makes blood cells.') },
          { id: 'compact', x: 183, y: 150, name: B('Kompakte been', 'Compact bone'), info: B('Die harde, dig laag wat die skag sterk maak. Dit is ryk aan kalsium.', 'The hard, dense layer that makes the shaft strong. It is rich in calcium.') },
          { id: 'marrow', x: 200, y: 150, name: B('Beenmurg', 'Bone marrow'), info: B('Sagte materiaal in die middel van die skag. By volwassenes is dit meestal geel murg wat vet bêre.', 'Soft material in the middle of the shaft. In adults it is mostly yellow marrow, which stores fat.') },
          { id: 'periosteum', x: 222, y: 150, name: B('Beenvlies', 'Periosteum'), info: B('Dun vel om die been met bloedvate en senuwees. Dit help om te genees.', 'A thin skin round the bone with blood vessels and nerves. It helps the bone to heal.') },
        ],
      },
    },
    {
      title: B('Gewrigte', 'Joints'),
      text: B(
        'ŉ Gewrig is waar twee bene ontmoet. Gewrigsbande (ligamente) hou been aan been vas, en kraakbeen met ŉ bietjie smeervloeistof laat die punte glad gly.\n\nSoorte gewrigte: kogelgewrig (skouer, heup) beweeg in alle rigtings; skarniergewrig (knie, elmboog) buig net een kant toe soos ŉ deur; draaigewrig (nek) draai; vaste gewrigte (skedel) beweeg glad nie. Jou hande en voete het saam 106 bene – meer as die helfte van almal!',
        'A joint is where two bones meet. Ligaments hold bone to bone, and cartilage with a little lubricating fluid lets the ends glide smoothly.\n\nKinds of joint: a ball-and-socket joint (shoulder, hip) moves in all directions; a hinge joint (knee, elbow) bends one way like a door; a pivot joint (neck) turns; fixed joints (skull) do not move at all. Your hands and feet together have 106 bones – more than half of them all!',
      ),
      pic: 'person-running',
    },
    {
      title: B('Sterk bene bou', 'Building strong bones'),
      text: B(
        'Jou liggaam bou bene uit kalsium. Jy kry dit uit melk, kaas, sardyne met die bene en donkergroen blare. Vitamien D, wat jou vel in sonlig maak, help jou liggaam om kalsium op te neem. Sonder genoeg kan kinderbene sag en krom word.\n\nOefening laat bene dikker en sterker word. Gebreekte bene genees: nuwe beenselle groei en verbind die stukke weer. Ouer mense verloor soms kalsium uit hul bene, en dan breek hulle makliker.',
        'Your body builds bones from calcium. You get it from milk, cheese, sardines (with the bones) and dark green leaves. Vitamin D, which your skin makes in sunlight, helps your body absorb calcium. Without enough, a child\'s bones can become soft and bent.\n\nExercise makes bones thicker and stronger. Broken bones heal: new bone cells grow and join the pieces again. Older people sometimes lose calcium from their bones, and then they break more easily.',
      ),
      pic: 'glass-of-milk',
      fun: B('Die kleinste been in jou liggaam is die stiebeuel in jou oor – net ongeveer 3 mm lank.', 'The smallest bone in your body is the stirrup in your ear – only about 3 mm long.'),
    },
  ],
  asks: [
    k(1, ['Hoeveel bene het ŉ volwassene?', 'How many bones does an adult have?'], ['206', '206'], [['106', '106'], ['300', '300'], ['412', '412']], ['ŉ Baba het omtrent 300, maar sommige groei later saam tot 206.', 'A baby has about 300, but some grow together later, leaving 206.'], 'bone'),
    k(1, ['Watter been beskerm die brein?', 'Which bone protects the brain?'], ['Die skedel', 'The skull'], [['Die ribbes', 'The ribs'], ['Die bekken', 'The pelvis'], ['Die dybeen', 'The femur']], ['Die skedel is ŉ harde kappie om die brein.', 'The skull is a hard helmet round the brain.'], 'skull'),
    k(1, ['Wat beskerm die hart en die longe?', 'What protects the heart and the lungs?'], ['Die ribbes', 'The ribs'], [['Die skedel', 'The skull'], ['Die bekken', 'The pelvis'], ['Die kneeskyf', 'The kneecap']], ['Die ribbes vorm ŉ hok om hulle.', 'The ribs form a cage around them.']),
    k(1, ['Wat is die langste been in die liggaam?', 'What is the longest bone in the body?'], ['Die dybeen (femur)', 'The thigh bone (femur)'], [['Die boarmbeen in die bokant van die arm', 'The humerus in the upper arm'], ['Die skeenbeen in die onderbeen', 'The shin bone in the lower leg'], ['ŉ Rib in die borskas', 'A rib in the chest']], ['Die dybeen is ongeveer ŉ kwart van jou lengte.', 'The femur is about a quarter of your height.']),
    k(2, ['Wat doen die rooi beenmurg?', 'What does the red bone marrow do?'], ['Dit maak bloedselle', 'It makes blood cells'], [['Dit hou die been hard', 'It keeps the bone hard'], ['Dit verbind bene aan mekaar', 'It joins bones to each other'], ['Dit gee die been sy kalsium', 'It gives the bone its calcium']], ['Rooi murg in sponsbeen maak rooi- en witbloedselle.', 'Red marrow in spongy bone makes red and white blood cells.']),
    k(2, ['Watter gewrig het ŉ "bal" wat in ŉ "kom" pas, soos die skouer?', 'Which joint has a "ball" that fits into a "socket", like the shoulder?'], ['Kogelgewrig', 'Ball-and-socket joint'], [['Skarniergewrig soos by ŉ deur', 'Hinge joint, like a door'], ['Draaigewrig wat net kan draai', 'Pivot joint that only turns'], ['Vaste gewrig wat nie beweeg nie', 'Fixed joint that does not move']], ['Die ronde kop van die boarmbeen draai in die kom van die skouerblad.', 'The round head of the humerus turns in the socket of the shoulder blade.']),
    k(2, ['Watter mineraal maak bene hard?', 'Which mineral makes bones hard?'], ['Kalsium', 'Calcium'], [['Yster', 'Iron'], ['Natrium', 'Sodium'], ['Swael', 'Sulphur']], ['Kalsium kom in melk en kaas voor.', 'Calcium is found in milk and cheese.'], 'cheese-wedge'),
    k(2, ['Wat hou been aan been vas by ŉ gewrig?', 'What holds bone to bone at a joint?'], ['Gewrigsbande (ligamente), sterk vesels', 'Ligaments, which are tough strands'], [['Beenmurg, die sagte binnekant van ŉ been', 'Bone marrow, the soft inside of a bone'], ['Kraakbeen, die gladde laag op die beenente', 'Cartilage, the smooth layer on bone ends'], ['Beenvlies (periosteum), die vel om ŉ been', 'Periosteum, the skin around a bone']], ['Ligamente is taai bande, soos toue om die gewrig.', 'Ligaments are tough bands, like ropes round the joint.']),
    k(2, ['Wat bedek die punte van bene sodat hulle glad gly?', 'What covers the ends of bones so that they glide smoothly?'], ['Kraakbeen', 'Cartilage'], [['Beenmurg', 'Bone marrow'], ['Gewrigsbande', 'Ligaments'], ['Kompakte been', 'Compact bone']], ['Kraakbeen is gladder en sagter as been.', 'Cartilage is smoother and softer than bone.']),
    k(2, ['Watter vitamien help jou liggaam om kalsium op te neem?', 'Which vitamin helps your body absorb calcium?'], ['Vitamien D', 'Vitamin D'], [['Vitamien C', 'Vitamin C'], ['Vitamien A', 'Vitamin A'], ['Vitamien B12', 'Vitamin B12']], ['Jou vel maak vitamien D in sonlig.', 'Your skin makes vitamin D in sunlight.'], 'sun'),
    k(3, ['Watter volgorde van buite na binne in die skag van ŉ lang been is korrek?', 'Which order from outside to inside in the shaft of a long bone is correct?'], ['Beenvlies, kompakte been, beenmurg', 'Periosteum, compact bone, bone marrow'], [['Kompakte been, beenvlies, beenmurg', 'Compact bone, periosteum, bone marrow'], ['Beenmurg, kompakte been, beenvlies', 'Bone marrow, compact bone, periosteum'], ['Beenvlies, beenmurg, kompakte been', 'Periosteum, bone marrow, compact bone']], ['Die dun vel is heel buite; die murg sit in die holte binne-in.', 'The thin skin is on the very outside; the marrow sits in the cavity inside.']),
    k(3, ['Hoekom kan jy jou arm in ŉ sirkel swaai, maar nie jou knie nie?', 'Why can you swing your arm in a circle but not your knee?'], ['Die skouer is ŉ kogelgewrig; die knie is ŉ skarniergewrig wat net een kant toe buig', 'The shoulder is a ball-and-socket joint; the knee is a hinge joint that bends one way'], [['Die knie het geen ligamente om dit aan die been vas te hou nie, so dit kan nie draai nie, net buig', 'The knee has no ligaments to hold it to the bone, so it cannot turn, only bend'], ['Die skouer het geen kraakbeen nie, so dit kan in alle rigtings beweeg, ook in sirkels', 'The shoulder has no cartilage, so it can move in every direction, even in circles'], ['Die knie is ŉ vaste gewrig wat nie beweeg nie, so dit buig net een kant toe', 'The knee is a fixed joint that does not move, so it only bends one way']], ['Die vorm van die gewrig bepaal die rigtings waarin dit kan beweeg.', 'The shape of the joint decides the directions it can move in.']),
    k(3, ['Watter twee kosse is die ryk aan kalsium?', 'Which two foods are rich in calcium?'], ['Melk en kaas', 'Milk and cheese'], [['Appels en piesangs', 'Apples and bananas'], ['Rys en brood', 'Rice and bread'], ['Skyfies en lekkers', 'Chips and sweets']], ['Suiwelprodukte is ŉ goeie kalsiumbron.', 'Dairy products are a good source of calcium.'], 'glass-of-milk'),
    k(3, ['ŉ Baba het ongeveer 300 bene, ŉ volwassene 206. Hoekom?', 'A baby has about 300 bones, an adult 206. Why?'], ['Sommige bene groei saam terwyl ŉ kind groei', 'Some bones grow together as a child grows'], [['Bene los met ouderdom op', 'Bones dissolve with age'], ['Volwassenes verloor bene as hulle vel dikker word', 'Adults lose bones as their skin gets thicker'], ['Babas se bene is dubbel getel', 'Babies\' bones are counted twice']], ['Byvoorbeeld die skedel en die onderste werwels groei saam.', 'For example the skull bones and the lowest vertebrae fuse.']),
    k(3, ['Watter murg maak bloedselle?', 'Which marrow makes blood cells?'], ['Rooi murg', 'Red marrow'], [['Geel murg', 'Yellow marrow'], ['Kraakbeen', 'Cartilage'], ['Die beenvlies', 'The periosteum']], ['Geel murg bêre vet.', 'Yellow marrow stores fat.']),
    k(3, ['Wat gebeur as ŉ been breek en reg behandel word?', 'What happens when a bone breaks and is treated properly?'], ['Nuwe beenselle groei en verbind die stukke weer aanmekaar', 'New bone cells grow and join the pieces together again'], [['Die stukke bly altyd los en groei nooit weer aanmekaar nie', 'The pieces always stay separate and never grow together again'], ['Kraakbeen vervang die hele been vir altyd en die been is weg', 'Cartilage replaces the whole bone for ever and the bone is gone'], ['Die beenmurg verander in vel wat die stukke bymekaar hou', 'The marrow turns into skin that holds the pieces together']], ['Bene is lewend en kan hulself heel maak.', 'Bones are alive and can repair themselves.']),
    k(4, ['ŉ Kind drink geen melk nie en kom skaars in die son. Watter probleem kan oor jare ontstaan?', 'A child drinks no milk and rarely goes out in the sun. What problem can appear over the years?'], ['Sagte, krom bene', 'Soft, bent bones'], [['Te veel murg', 'Too much marrow'], ['Bene wat te vinnig groei', 'Bones that grow too fast'], ['ŉ Tweede skedel', 'A second skull']], ['Min kalsium en vitamien D beteken bene bly sag.', 'Too little calcium and vitamin D means the bones stay soft.']),
    k(4, ['Hoekom is die skedelbene deur vaste gewrigte verbind?', 'Why are the skull bones joined by fixed joints?'], ['Hulle moet die brein beskerm en hoef nie te beweeg nie', 'They must protect the brain and do not need to move'], [['Die brein druk die bene van binne af styf teen mekaar vas', 'The brain pushes the bones tightly together from the inside'], ['Vaste gewrigte het geen bene nodig nie, so die skedel is sag', 'Fixed joints need no bones, so the skull is soft'], ['Dit laat die skedel makliker na alle kante draai', 'It lets the skull turn more easily in every direction']], ['ŉ Beskermende dop werk beter as dit in een stuk bly.', 'A protective shell works better when it stays in one piece.']),
    k(4, ['Die dybeen is ongeveer ŉ kwart van jou lengte. Hoe lank is dit by ŉ kind van 140 cm?', 'The femur is about a quarter of your height. How long is it in a child of 140 cm?'], ['Omtrent 35 cm', 'About 35 cm'], [['Omtrent 14 cm', 'About 14 cm'], ['Omtrent 28 cm', 'About 28 cm'], ['Omtrent 70 cm', 'About 70 cm']], ['140 ÷ 4 = 35.', '140 ÷ 4 = 35.']),
    k(4, ['ŉ Hoenderbeen word dae lank in asyn gelê en word rubberagtig. Wat wys dit?', 'A chicken bone is left in vinegar for days and becomes rubbery. What does this show?'], ['Kalsium maak bene hard; kollageen maak hulle buigbaar', 'Calcium makes bones hard; collagen makes them flexible'], [['Beenmurg maak bene hard, en asyn los dit op', 'Bone marrow makes bones hard, and vinegar dissolves it'], ['Bene is nooit lewend nie, daarom word hulle sag in asyn', 'Bones are never alive, which is why they go soft in vinegar'], ['Kraakbeen is harder as been, en asyn laat dit swel', 'Cartilage is harder than bone, and vinegar makes it swell']], ['Asyn los die kalsium op; die kollageen bly oor en buig.', 'Vinegar dissolves the calcium; the collagen is left and bends.']),
    k(4, ['Watter paar is korrek?', 'Which pair is correct?'], ['Heup – kogelgewrig wat in alle rigtings draai', 'Hip – ball-and-socket joint'], [['Skouer – skarniergewrig, soos ŉ deur wat oop en toe gaan', 'Shoulder – hinge joint, like a door that opens and closes'], ['Knie – draaigewrig wat in sirkels om ŉ as draai', 'Knee – pivot joint that turns round an axis in circles'], ['Elmboog – vaste gewrig wat glad nie kan beweeg nie', 'Elbow – fixed joint that cannot move at all']], ['Die heup en skouer is kogelgewrigte; knie en elmboog is skarniergewrigte.', 'Hip and shoulder are ball-and-socket joints; knee and elbow are hinge joints.']),
    k(5, ['Lang bene is hol buise met sponsbeen by die punte. Hoekom is dit ŉ slim ontwerp?', 'Long bones are hollow tubes with spongy ends. Why is that a clever design?'], ['ŉ Buis is amper so sterk as ŉ soliede staaf, maar baie ligter', 'A tube is almost as strong as a solid rod, but much lighter'], [['Dit laat die been vinniger groei as ŉ soliede been sou doen', 'It makes the bone grow faster than a solid bone would do'], ['Dit hou die murg warm sodat dit in die koue nie afkoel nie', 'It keeps the marrow warm so that it does not cool in the cold'], ['Dit maak die been swaarder en stabieler as ŉ soliede staaf', 'It makes the bone heavier and steadier than a solid rod would']], ['Soos ŉ fietsraam van buise: sterk met min materiaal, dus ligter om te dra.', 'Like a bicycle frame of tubes: strong with little material, so lighter to carry.']),
    k(5, ['ŉ Ouma van 75 breek haar heup in ŉ val; haar kleinkind van 10 het net ŉ blou kol. Wat is die beste verklaring?', 'A gran of 75 breaks her hip in a fall; her grandchild of 10 gets only a bruise. What is the best explanation?'], ['Ouer bene het dikwels kalsium verloor en breek makliker', 'Older bones have often lost calcium and break more easily'], [['Ouer mense het geen beenmurg meer nie, so hulle bene breek', 'Older people have no bone marrow left, so their bones break'], ['Kinders se bene bevat geen kalsium nie, so hulle is sag', 'Children\'s bones contain no calcium, so they are soft'], ['Ouer mense het minder gewrigte, so hulle bene bars', 'Older people have fewer joints, so their bones crack']], ['Minder kalsium maak bene brosser.', 'Less calcium makes bones more brittle.']),
    k(5, ['Hande en voete het saam 106 van die 206 bene. Hoeveel bene is dan in die res van die liggaam?', 'Hands and feet have 106 of the 206 bones. How many bones are in the rest of the body?'], ['100', '100'], [['80', '80'], ['126', '126'], ['112', '112']], ['206 − 106 = 100.', '206 − 106 = 100.']),
  ],
};

// ───────────────────────── Unit 3: muscles and movement ─────────────────────────

const ARM = `
<path d="M70 98 C100 66 190 70 222 92 L222 106 L70 106Z" fill="#f2a6a6" stroke="#333" stroke-width="2.5"/>
<g fill="none" stroke="#d97a7a" stroke-width="1.5"><path d="M95 98 C130 82 175 82 205 98"/><path d="M100 103 C135 90 175 90 210 102"/></g>
<path d="M70 128 C100 168 190 168 224 130 L224 120 L70 120Z" fill="#a9c9f2" stroke="#333" stroke-width="2.5"/>
<g fill="none" stroke="#7aa3d9" stroke-width="1.5"><path d="M95 130 C130 152 175 152 205 132"/><path d="M100 126 C135 144 175 144 210 128"/></g>
${bone('M60 113 L225 113', 11)}
<circle cx="52" cy="113" r="14" fill="#f6efdc" stroke="#333" stroke-width="2.5"/>
${bone('M232 112 L322 40', 9)}
${bone('M240 118 L330 52', 4)}
<path d="M222 92 C232 90 240 94 246 102 L240 108 C234 100 228 98 222 98Z" fill="#fbf4d0" stroke="#333" stroke-width="2"/>
<path d="M224 124 C230 126 234 128 236 132 L230 138 C228 134 224 132 222 130Z" fill="#fbf4d0" stroke="#333" stroke-width="2"/>
<circle cx="230" cy="116" r="8" fill="#f6efdc" stroke="#333" stroke-width="2"/>
<ellipse cx="342" cy="34" rx="16" ry="20" transform="rotate(40 342 34)" fill="#f6efdc" stroke="#333" stroke-width="2"/>`;

const U3: Unit = {
  id: 'body-muscles',
  title: B('Spiere en beweging', 'Muscles and movement'),
  blurb: B('Spiere kan net trek, nooit stoot. Hoe buig jy dan jou arm weer reguit?', 'Muscles can only pull, never push. So how do you straighten your arm again?'),
  pic: 'flexed-biceps',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Animal skeletons (movement: muscles and joints)' }],
  pages: [
    {
      title: B('Spiere trek', 'Muscles pull'),
      text: B(
        'Jy het meer as 600 spiere. Elke spier bestaan uit bondels lang spiervesels (spierselle). Wanneer ŉ spier saamtrek, word dit korter en dikker en trek dit aan iets. Dit kan net trek, nooit stoot nie.\n\nDaar is drie soorte: skeletspiere werk wanneer jy besluit (jy kan dit beheer); gladde spiere in die maag en bloedvate werk vanself; en hartspier pomp jou hele lewe lank sonder rus.',
        'You have more than 600 muscles. Each muscle is made of bundles of long muscle fibres (muscle cells). When a muscle contracts it gets shorter and thicker and pulls on something. It can only pull, never push.\n\nThere are three kinds: skeletal muscles work when you decide (you control them); smooth muscles in the stomach and blood vessels work by themselves; and heart (cardiac) muscle pumps your whole life without rest.',
      ),
      pic: 'flexed-biceps',
    },
    {
      title: B('Spierpare', 'Muscle pairs'),
      text: B(
        'Omdat ŉ spier net kan trek, werk skeletspiere in pare wat teen mekaar werk. In jou arm buig die bisseps (voor) jou elmboog as dit saamtrek, terwyl die trisseps (agter) ontspan. Om weer reguit te maak, trek die trisseps saam en die bisseps ontspan.\n\nDieselfde in die been: die vierkoppige dyspier voor maak die knie reguit (jy skop), en die hamstringspiere agter buig dit.',
        'Because a muscle can only pull, skeletal muscles work in pairs that act against each other. In your arm the biceps (front) bends your elbow when it contracts while the triceps (back) relaxes. To straighten the arm, the triceps contracts and the biceps relaxes.\n\nIt is the same in the leg: the quadriceps in front straightens the knee (you kick), and the hamstrings behind bend it.',
      ),
      diagram: {
        svg: ARM,
        parts: [
          { id: 'biceps', x: 140, y: 84, name: B('Bisseps', 'Biceps'), info: B('Spier aan die voorkant van die bo-arm. Dit trek saam om die elmboog te buig.', 'The muscle on the front of the upper arm. It contracts to bend the elbow.') },
          { id: 'triceps', x: 140, y: 148, name: B('Trisseps', 'Triceps'), info: B('Spier agter in die bo-arm. Dit trek saam om die arm reguit te maak.', 'The muscle at the back of the upper arm. It contracts to straighten the arm.') },
          { id: 'humerus', x: 110, y: 113, name: B('Boarmbeen (humerus)', 'Humerus'), info: B('Die been van die bo-arm; die spiere is daaraan vasgemaak.', 'The bone of the upper arm; the muscles are attached around it.') },
          { id: 'tendon', x: 236, y: 100, name: B('Sening (tendon)', 'Tendon'), info: B('Taai tou wat die bisseps aan die voorarmbeen vasheg. Dit trek die voorarm op.', 'A tough cord that fixes the biceps to the forearm bone. It lifts the forearm.') },
          { id: 'elbow', x: 230, y: 116, name: B('Elmboog', 'Elbow joint'), info: B('Skarniergewrig waar die bo-arm en voorarm ontmoet.', 'A hinge joint where the upper arm and forearm meet.') },
          { id: 'forearm', x: 290, y: 78, name: B('Voorarmbene', 'Forearm bones'), info: B('Die speekbeen (radius) en ellepyp (ulna). Die voorarm swaai om die elmboog soos ŉ hefboom.', 'The radius and ulna. The forearm swings about the elbow like a lever.') },
        ],
      },
    },
    {
      title: B('Senings en gewrigsbande', 'Tendons and ligaments'),
      text: B(
        'ŉ Sening (tendon) is ŉ taai, amper rekbaarlose tou wat ŉ spier aan ŉ been vasheg. Wanneer die spier saamtrek, trek die sening aan die been en dit beweeg. Die Achillessening agter by jou enkel verbind die kuitspier aan die hakbeen en is die dikste sening in die liggaam.\n\nOnthou: gewrigsbande (ligamente) verbind been aan been, senings verbind spier aan been.',
        'A tendon is a tough cord that hardly stretches and joins a muscle to a bone. When the muscle contracts, the tendon pulls the bone and it moves. The Achilles tendon behind your ankle joins the calf muscle to the heel bone and is the thickest tendon in the body.\n\nRemember: ligaments join bone to bone, tendons join muscle to bone.',
      ),
      pic: 'footprints',
      fun: B('As jy hardloop of spring, hanteer jou Achillessening ŉ trek van etlike kere jou liggaamsgewig.', 'When you run or jump, your Achilles tendon handles a pull of several times your body weight.'),
    },
    {
      title: B('Energie, warmte en oefening', 'Energy, heat and exercise'),
      text: B(
        'Spiere het energie nodig. Die bloed bring glukose en suurstof; in die selle se mitochondria word die energie vrygestel. Daarom klop jou hart vinniger en haal jy dieper asem as jy hardloop.\n\nSpiere maak ook hitte. Wanneer jy koud kry, saamtrek jou spiere vinnig – dit noem ons bewe en dit verwarm jou. Spiere wat gebruik word, groei dikker en sterker; spiere wat lank nie gebruik word nie (soos onder ŉ gips) word kleiner en swakker.',
        'Muscles need energy. The blood brings glucose and oxygen; in the cells\' mitochondria the energy is released. That is why your heart beats faster and you breathe deeper when you run.\n\nMuscles also make heat. When you get cold, your muscles contract rapidly – we call that shivering, and it warms you. Muscles that are used grow thicker and stronger; muscles that are not used for a long time (such as under a plaster cast) become smaller and weaker.',
      ),
      pic: 'person-running',
    },
    {
      title: B('Die arm as hefboom', 'The arm as a lever'),
      text: B(
        'Jou voorarm werk soos ŉ hefboom met die elmboog as draaipunt. Die bisseps se sening heg net sowat 4 cm van die elmboog vas, maar jou hand is sowat 36 cm van die elmboog af.\n\nGevolg: as die bisseps net 1 cm korter word, beweeg die hand ongeveer 9 cm! Jy kry spoed en groot beweging, maar jy betaal met krag: die spier moet baie harder trek as die gewig in jou hand. Dit is hoekom ons spiere so sterk moet wees.',
        'Your forearm works like a lever with the elbow as the pivot. The biceps tendon attaches only about 4 cm from the elbow, but your hand is about 36 cm from the elbow.\n\nResult: if the biceps shortens by only 1 cm, the hand moves about 9 cm! You gain speed and a big movement, but you pay with force: the muscle must pull much harder than the weight in your hand. That is why our muscles must be so strong.',
      ),
      pic: 'person-lifting-weights',
      fun: B('Die kleinste spier in jou liggaam, die stiebeuelspier, is in jou oor en is minder as 2 mm lank.', 'The smallest muscle in your body, the stapedius, is in your ear and is less than 2 mm long.'),
    },
  ],
  asks: [
    k(1, ['Wat kan spiere doen?', 'What can muscles do?'], ['Net trek (saamtrek)', 'Only pull (contract)'], [['Net stoot teen die been', 'Only push against the bone'], ['Trek en stoot ewe sterk', 'Pull and push equally hard'], ['Net draai soos ŉ skroef', 'Only twist like a screw']], ['ŉ Spier word korter en trek; dit kan nie stoot nie.', 'A muscle gets shorter and pulls; it cannot push.']),
    k(1, ['Wat heg ŉ spier aan ŉ been vas?', 'What fixes a muscle to a bone?'], ['ŉ Sening (tendon), ŉ sterk tou', 'A tendon, a strong cord of tissue'], [['ŉ Gewrigsband (ligament) wat been aan been bind', 'A ligament, which ties bone to bone'], ['Kraakbeen, die gladde buigbare weefsel', 'Cartilage, the smooth bendy tissue'], ['Beenmurg, die sagte weefsel in die been', 'Bone marrow, the soft tissue in the bone']], ['Gewrigsbande verbind bene aan bene.', 'Ligaments join bones to bones.']),
    k(1, ['Watter spier buig jou elmboog?', 'Which muscle bends your elbow?'], ['Die bisseps', 'The biceps'], [['Die trisseps', 'The triceps'], ['Die diafragma', 'The diaphragm'], ['Die hartspier', 'The heart muscle']], ['Die bisseps sit voor in die bo-arm.', 'The biceps is on the front of the upper arm.']),
    k(1, ['Hoe heet die spier van die hart?', 'What is the muscle of the heart called?'], ['Hartspier (kardiaal)', 'Cardiac muscle, the muscle of the heart'], [['Skeletspier, die spier aan die bene', 'Skeletal muscle, the muscle on the bones'], ['Gladde spier, die spier in die ingewande', 'Smooth muscle, the muscle in the gut'], ['Trisseps, die spier agter in die arm', 'Triceps, the muscle at the back of the arm']], ['Hartspier werk sonder rus en sonder dat jy dit beheer.', 'Cardiac muscle works without rest and without your control.'], 'anatomical-heart'),
    k(2, ['Watter spier trek saam as jy jou arm reguit maak?', 'Which muscle contracts when you straighten your arm?'], ['Die trisseps', 'The triceps'], [['Die bisseps', 'The biceps'], ['Die Achillessening', 'The Achilles tendon'], ['Die gewrigsband', 'The ligament']], ['Die trisseps is die teenstander van die bisseps.', 'The triceps is the partner that works against the biceps.']),
    k(2, ['Hoekom werk skeletspiere in pare?', 'Why do skeletal muscles work in pairs?'], ['ŉ Spier kan net trek, so een is nodig vir elke rigting', 'A muscle can only pull, so one is needed for each direction'], [['Een spier alleen is te swak om ŉ been te beweeg, so hulle werk in pare', 'One muscle on its own is too weak to move a bone, so they work in pairs'], ['Spiere kan net saam gebruik word, nooit een vir een nie, en nooit alleen nie', 'Muscles can only be used together, never one by one and never alone'], ['Pare spiere maak meer bloed vir die liggaam aan as een spier alleen', 'Pairs of muscles make more blood for the body than one muscle alone']], ['Een spier trek die been een kant toe; sy maat trek dit terug.', 'One muscle pulls the bone one way; its partner pulls it back.']),
    k(2, ['Watter soort spier kan jy self beheer?', 'Which kind of muscle can you control yourself?'], ['Skeletspier', 'Skeletal muscle'], [['Hartspier', 'Heart muscle'], ['Gladde spier', 'Smooth muscle'], ['Spier van die maag', 'Muscle of the stomach']], ['Jy besluit wanneer jou arms en bene beweeg.', 'You decide when your arms and legs move.']),
    k(2, ['Waar sit die Achillessening?', 'Where is the Achilles tendon?'], ['Agter by die enkel', 'Behind the ankle, above the heel bone'], [['In die skouer, bo-aan die arm', 'In the shoulder, at the top of the arm'], ['In die kaak, by die ore', 'In the jaw, near the ears'], ['In die pols, by die hand', 'In the wrist, by the hand']], ['Dit verbind die kuitspier aan die hakbeen.', 'It joins the calf muscle to the heel bone.']),
    k(2, ['Wat gebeur met ŉ spier wanneer dit saamtrek?', 'What happens to a muscle when it contracts?'], ['Dit word korter en dikker', 'It gets shorter and thicker'], [['Dit word langer en dunner soos ŉ rek', 'It gets longer and thinner like elastic'], ['Dit verander in ŉ sening wat vasgemaak is', 'It turns into a fixed tendon'], ['Dit hou op om selle te hê en word hard', 'It stops having cells and goes hard']], ['Die spiervesels verkort en bult uit.', 'The muscle fibres shorten and bulge.']),
    k(2, ['Spiere in die wand van die ingewande werk sonder dat jy daaraan dink. Watter soort spier is dit?', 'Muscles in the wall of the intestines work without you thinking. What kind of muscle is it?'], ['Gladde spier, wat vanself werk', 'Smooth muscle, which works by itself'], [['Skeletspier, die spier wat jy kan beheer', 'Skeletal muscle, the kind you control'], ['Hartspier, die spier van die hart alleen', 'Cardiac muscle, the muscle of the heart only'], ['Sening, die tou wat spier aan been vasmaak', 'Tendon, the cord joining muscle to bone']], ['Gladde spiere stoot kos stadig aan.', 'Smooth muscles push food along slowly.']),
    k(3, ['Jy buig jou elmboog. Wat gebeur met die twee spiere?', 'You bend your elbow. What happens to the two muscles?'], ['Die bisseps trek saam en die trisseps ontspan', 'The biceps contracts and the triceps relaxes'], [['Albei spiere trek terselfdertyd saam', 'Both muscles contract at the same time'], ['Die trisseps trek saam en die bisseps ontspan', 'The triceps contracts and the biceps relaxes'], ['Albei spiere ontspan en die arm buig vanself', 'Both muscles relax and the arm bends by itself']], ['Die een trek, die ander gee mee.', 'One pulls, the other gives way.']),
    k(3, ['Hoekom bewe jy as jy koud kry?', 'Why do you shiver when you are cold?'], ['Spiere trek vinnig saam en maak hitte', 'Muscles contract rapidly and make heat'], [['Die vel maak meer sweet om jou warm te hou', 'The skin makes more sweat to keep you warm'], ['Die bene word korter om die kou uit te hou', 'The bones get shorter to cope with the cold'], ['Die bloed word koud en begin in die are stol', 'The blood goes cold and begins to set in the veins']], ['Bewe is spierwerk wat jou warm maak.', 'Shivering is muscle work that warms you.']),
    k(3, ['Hoekom het jou spiere bloed nodig as jy oefen?', 'Why do your muscles need blood when you exercise?'], ['Die bloed bring glukose en suurstof vir energie', 'The blood brings glucose and oxygen for energy'], [['Die bloed maak die spiere hard soos been tydens oefening', 'The blood hardens the muscles like bone during exercise'], ['Die bloed neem die senings weg sodat die spiere vry is', 'The blood carries the tendons away so the muscles are free'], ['Die bloed bring net kalsium sodat die spiere kan groei', 'The blood brings only calcium so that the muscles can grow']], ['Mitochondria gebruik glukose en suurstof om energie vry te stel.', 'Mitochondria use glucose and oxygen to release energy.']),
    k(3, ['Watter stelling oor senings en gewrigsbande is korrek?', 'Which statement about tendons and ligaments is correct?'], ['Senings verbind spier aan been; gewrigsbande verbind been aan been', 'Tendons join muscle to bone; ligaments join bone to bone'], [['Senings verbind been aan been; gewrigsbande verbind spier aan been', 'Tendons join bone to bone; ligaments join muscle to bone'], ['Albei verbind net spier aan spier in die liggaam', 'Both of them only join muscle to muscle in the body'], ['Senings is bene en gewrigsbande is spiere van die arm', 'Tendons are bones and ligaments are muscles of the arm']], ['Onthou: sening = spier + been.', 'Remember: tendon = muscle + bone.']),
    k(3, ['Waarom klop jou hart vinniger as jy hardloop?', 'Why does your heart beat faster when you run?'], ['Dit pomp meer bloed sodat die spiere meer suurstof en glukose kry', 'It pumps more blood so the muscles get more oxygen and glucose'], [['Die hart het te min spiere en moet daarom vinniger klop om dit te vergoed', 'The heart has too few muscles, so it has to beat faster to make up for it'], ['Die hart moet die bene warm maak sodat hulle nie stukkend breek nie', 'The heart must warm the bones so that they do not break apart'], ['Dit probeer die senings rek sodat die bene vinniger kan beweeg', 'It tries to stretch the tendons so that the bones can move faster']], ['Harder werkende spiere verbruik meer energie.', 'Harder working muscles use more energy.']),
    k(3, ['Watter een gebeur sonder dat jy dit besluit?', 'Which one happens without you deciding?'], ['Kos word deur die ingewande aangestoot', 'Food is pushed along the intestines'], [['Jy skop ŉ sokkerbal oor die veld', 'You kick a football across the field'], ['Jy swaai jou arm om vir iemand te waai', 'You wave your arm to greet someone'], ['Jy skryf jou naam op ŉ stuk papier', 'You write your name on a piece of paper']], ['Gladde spiere werk vanself.', 'Smooth muscles work on their own.']),
    k(4, ['ŉ Seun se arm was ses weke in ŉ gips. Wat verwag jy as dit afgehaal word?', 'A boy\'s arm was in a plaster cast for six weeks. What do you expect when it comes off?'], ['Die spiere is kleiner en swakker omdat hulle nie gebruik is nie', 'The muscles are smaller and weaker because they were not used'], [['Die spiere is groter en sterker omdat hulle ses weke gerus het', 'The muscles are bigger and stronger because they have rested six weeks'], ['Die senings het in spiere verander omdat die arm stil gehou is', 'The tendons have turned into muscles because the arm was kept still'], ['Die arm het ŉ derde been bygekry om die breuk te dra', 'The arm has gained a third bone to support the break']], ['Ongebruikte spiere krimp.', 'Unused muscles shrink.']),
    k(4, ['Jy skop ŉ bal en maak jou knie reguit. Watter spier trek saam?', 'You kick a ball and straighten your knee. Which muscle contracts?'], ['Die vierkoppige dyspier voor', 'The quadriceps in front of the thigh'], [['Die hamstringspiere agter in die dy', 'The hamstrings behind the thigh'], ['Die bisseps voor in die bo-arm', 'The biceps in the front of the upper arm'], ['Die Achillessening agter die enkel', 'The Achilles tendon behind the ankle']], ['Die hamstringspiere buig die knie.', 'The hamstrings bend the knee.']),
    k(4, ['ŉ Foto wys die voorarm styg. Spier A word korter, spier B word langer. Watter is spier A?', 'A photo shows the forearm rising. Muscle A shortens, muscle B lengthens. Which is muscle A?'], ['Die bisseps', 'The biceps'], [['Die trisseps', 'The triceps'], ['Die hartspier', 'The cardiac muscle'], ['Die ligament', 'The ligament']], ['Die bisseps lig die voorarm; die trisseps word dan uitgerek.', 'The biceps lifts the forearm; the triceps is then stretched.']),
    k(4, ['ŉ Spier kan nie homself weer lank maak nie. Hoe word die trisseps weer lank nadat dit saamgetrek het?', 'A muscle cannot lengthen itself. How does the triceps become long again after contracting?'], ['Die bisseps trek saam en rek dit weer uit', 'The biceps contracts and stretches it out again'], [['Dit stoot homself weer reguit soos ŉ veer', 'It pushes itself straight again like a spring'], ['Die sening druk dit uit tot sy lengte terug is', 'The tendon pushes it out until its length is back'], ['Dit vul met bloed en swel tot dit lank is', 'It fills with blood and swells until it is long']], ['Dit is die rede vir pare: die maat trek die ander spier weer lank.', 'That is the reason for pairs: the partner pulls the other muscle long again.']),
    k(4, ['ŉ Spier is 30 cm lank en kan met ongeveer ŉ derde verkort. Hoe lank is dit wanneer dit heeltemal saamtrek?', 'A muscle is 30 cm long and can shorten by about a third. How long is it when fully contracted?'], ['20 cm', '20 cm'], [['10 cm', '10 cm'], ['27 cm', '27 cm'], ['25 cm', '25 cm']], ['ŉ Derde van 30 is 10; 30 − 10 = 20.', 'A third of 30 is 10; 30 − 10 = 20.']),
    k(5, ['Die bisseps se sening sit 4 cm van die elmboog; die hand is 36 cm daarvandaan. Die bisseps word 1 cm korter. Hoe ver beweeg die hand ongeveer?', 'The biceps tendon is 4 cm from the elbow; the hand is 36 cm away. The biceps shortens by 1 cm. About how far does the hand move?'], ['9 cm', '9 cm'], [['1 cm', '1 cm'], ['4 cm', '4 cm'], ['36 cm', '36 cm']], ['36 ÷ 4 = 9: die hand loop 9 keer verder as waar die spier trek.', '36 ÷ 4 = 9: the hand travels 9 times as far as the point where the muscle pulls.']),
    k(5, ['Jy hou ŉ sak van 2 kg met ŉ gebuigde arm. In vergelyking met die gewig van die sak moet die bisseps ...', 'You hold a 2 kg bag with a bent arm. Compared with the weight of the bag, the biceps must pull ...'], ['baie harder trek as die gewig', 'much harder than the weight'], [['met ŉ kleiner krag as die gewig', 'with less force than the weight'], ['presies met dieselfde krag as die gewig', 'with exactly the same force as the weight'], ['glad nie, want die sening dra dit', 'not at all, because the tendon carries it']], ['Die spier werk naby die draaipunt en die sak is ver weg: spoed is ruil teen krag.', 'The muscle acts close to the pivot and the bag is far away: speed is traded for force.']),
    k(5, ['Iemand trek sy bisseps en trisseps gelyk hard saam. Wat gebeur met die arm?', 'Someone contracts the biceps and triceps equally hard at the same time. What happens to the arm?'], ['Dit bly styf en beweeg amper nie', 'It stays stiff and hardly moves'], [['Dit buig dadelik tot teen die skouer', 'It bends at once up to the shoulder'], ['Dit word dadelik langer', 'It lengthens at once'], ['Dit swaai in ŉ sirkel', 'It swings in a circle']], ['Die twee trek in teenoorgestelde rigtings en hou mekaar in balans.', 'The two pull in opposite directions and balance each other.']),
  ],
};

// ───────────────────────── Unit 4: skin, hair and nails ─────────────────────────

const SKIN = `
<rect x="0" y="76" width="400" height="116" fill="#f9c9c0"/>
<rect x="0" y="190" width="400" height="92" fill="#fbe9a8"/>
<g fill="#fff6cf" stroke="#e0c050" stroke-width="1.5"><circle cx="30" cy="215" r="16"/><circle cx="68" cy="238" r="18"/><circle cx="110" cy="215" r="16"/><circle cx="150" cy="242" r="18"/><circle cx="196" cy="218" r="17"/><circle cx="236" cy="244" r="17"/><circle cx="296" cy="226" r="18"/><circle cx="352" cy="246" r="17"/><circle cx="384" cy="216" r="15"/></g>
<path d="M0 46 Q15 38 30 46 T60 46 T90 46 T120 46 T150 46 T180 46 T210 46 T240 46 T270 46 T300 46 T330 46 T360 46 T390 46 L400 46 L400 80 L0 80Z" fill="#f3cba6" stroke="#333" stroke-width="2.5"/>
<path d="M0 62 H400" stroke="#d9a77d" stroke-width="1.5" stroke-dasharray="6 5"/>
<g fill="#7a4a2a"><circle cx="20" cy="73" r="2.5"/><circle cx="55" cy="74" r="2.5"/><circle cx="92" cy="72" r="2.5"/><circle cx="170" cy="73" r="2.5"/><circle cx="205" cy="74" r="2.5"/><circle cx="240" cy="72" r="2.5"/><circle cx="305" cy="73" r="2.5"/><circle cx="345" cy="74" r="2.5"/><circle cx="385" cy="72" r="2.5"/></g>
<path d="M0 78 H400" stroke="#333" stroke-width="2"/><path d="M0 192 H400" stroke="#333" stroke-width="2"/>
<path d="M120 78 V152 M140 78 V152" stroke="#333" stroke-width="2" fill="none"/>
<ellipse cx="130" cy="168" rx="19" ry="17" fill="#f1b9a0" stroke="#333" stroke-width="2"/>
<path d="M130 166 V52 C130 30 124 14 126 -2" fill="none" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/>
<path d="M140 118 C150 120 156 122 160 124" stroke="#333" stroke-width="2" fill="none"/>
<ellipse cx="172" cy="128" rx="15" ry="10" fill="#fff2a8" stroke="#333" stroke-width="2"/>
<path d="M262 152 C248 128 278 118 264 98 C250 84 282 70 272 46" fill="none" stroke="#333" stroke-width="4"/>
<path d="M262 152 C248 128 278 118 264 98 C250 84 282 70 272 46" fill="none" stroke="#e7d2f4" stroke-width="2"/>
<circle cx="262" cy="170" r="19" fill="#e7d2f4" stroke="#333" stroke-width="2"/>
<path d="M252 164 q10 -8 20 0 q-12 3 -16 11 q10 5 18 -2" fill="none" stroke="#8a5fb0" stroke-width="2"/>
<path d="M322 190 V132 C322 110 346 110 346 132 V190" fill="none" stroke="#c0392b" stroke-width="4"/>
<path d="M334 190 V136 C334 124 346 124 346 136" fill="none" stroke="#2f6bb5" stroke-width="3"/>
<path d="M376 190 V70" stroke="#e0a000" stroke-width="3" fill="none"/>
<circle cx="376" cy="66" r="5" fill="#ffd54a" stroke="#333" stroke-width="1.5"/>`;

const U4: Unit = {
  id: 'body-skin',
  title: B('Vel, hare en naels', 'Skin, hair and nails'),
  blurb: B('Jou grootste orgaan beskerm, voel, koel jou af en maak vitamien D.', 'Your biggest organ protects you, feels, cools you down and makes vitamin D.'),
  pic: 'fingerprint',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Living and non-living things (life processes: senses and excretion)' }],
  pages: [
    {
      title: B('Die liggaam se jas', 'The body\'s coat'),
      text: B(
        'Jou vel is jou grootste orgaan: by ŉ volwassene dek dit ongeveer 2 vierkante meter. Dit doen baie werk: dit hou kieme en water uit, keer dat jou liggaam uitdroog, laat jou warm, koud, pyn en aanraking voel, help jou liggaamstemperatuur beheer en maak vitamien D wanneer sonlig daarop skyn.',
        'Your skin is your biggest organ: in an adult it covers about 2 square metres. It does a lot of work: it keeps germs and water out, stops your body from drying out, lets you feel heat, cold, pain and touch, helps control your body temperature and makes vitamin D when sunlight falls on it.',
      ),
      pic: 'hand-with-fingers-splayed',
    },
    {
      title: B('Die lae van die vel', 'The layers of the skin'),
      text: B(
        'Die vel het drie lae.\n• Opperhuid (epidermis): die dun buitelaag. Nuwe selle word onder gemaak en stoot opwaarts; aan die oppervlak is die selle dood en afgeskilfer. Jy kry sowat elke maand ŉ nuwe opperhuid.\n• Lederhuid (dermis): dikker, met bloedvate, senuwees, haarfollikels en klere.\n• Onderhuidse vetlaag: hou jou warm en dien as kussing.',
        'The skin has three layers.\n• Epidermis: the thin outer layer. New cells are made at the bottom and pushed upwards; at the surface the cells are dead and flake off. You get a new epidermis about every month.\n• Dermis: thicker, with blood vessels, nerves, hair follicles and glands.\n• Fatty layer under the skin: keeps you warm and acts as a cushion.',
      ),
      diagram: {
        svg: SKIN,
        parts: [
          { id: 'epidermis', x: 50, y: 60, name: B('Opperhuid', 'Epidermis'), info: B('Die buitelaag: dooie, platgedrukte selle bo, nuwe selle onder. Dit is waterdig.', 'The outer layer: dead, flattened cells on top, new cells below. It is waterproof.') },
          { id: 'dermis', x: 60, y: 135, name: B('Lederhuid', 'Dermis'), info: B('Dik laag met bloedvate, senuwees, haarwortels en klere.', 'A thick layer with blood vessels, nerves, hair roots and glands.') },
          { id: 'fat', x: 68, y: 238, name: B('Vetlaag', 'Fatty layer'), info: B('Bêre vet, hou jou warm en dien as kussing teen stote.', 'Stores fat, keeps you warm and cushions knocks.') },
          { id: 'hair', x: 128, y: 30, name: B('Haar', 'Hair'), info: B('Die deel wat jy sien, is dooie keratien. Net die wortel onder in die follikel leef.', 'The part you see is dead keratin. Only the root at the bottom of the follicle is alive.') },
          { id: 'oil', x: 172, y: 128, name: B('Oliekliere', 'Oil gland'), info: B('Maak ŉ olierige stof (sebum) wat vel en hare sag en waterdig hou.', 'Makes an oily substance (sebum) that keeps skin and hair soft and waterproof.') },
          { id: 'sweat', x: 262, y: 172, name: B('Swetklier', 'Sweat gland'), info: B('Maak sweet, wat deur ŉ buisie na ŉ porie op die vel gaan.', 'Makes sweat, which travels up a tube to a pore on the skin.') },
          { id: 'vessel', x: 334, y: 150, name: B('Bloedvate', 'Blood vessels'), info: B('Bring suurstof en kos en help die temperatuur reël deur wyer of nouer te word.', 'Bring oxygen and food and help control temperature by widening or narrowing.') },
          { id: 'nerve', x: 376, y: 66, name: B('Senuwee-einde', 'Nerve ending'), info: B('Voel aanraking, pyn, warm en koud en stuur boodskappe na die brein.', 'Feels touch, pain, heat and cold and sends messages to the brain.') },
        ],
      },
    },
    {
      title: B('Melanien en die son', 'Melanin and the sun'),
      text: B(
        'Spesiale selle onder in die opperhuid maak melanien, ŉ bruin pigment. Melanien gee vel sy kleur en absorbeer ultraviolet (UV)-strale van die son wat selle kan beskadig. Mense wat lank in sterk son woon, het gewoonlik meer melanien. Jou vel maak ook meer van wanneer jy in die son is: dit is ŉ bruin velkleur (tan).\n\nMaar almal kan brand! UV-strale gaan selfs deur dun wolke. Gebruik sonskerm, ŉ hoed en skadu, veral in ons sterk Suid-Afrikaanse son.',
        'Special cells at the bottom of the epidermis make melanin, a brown pigment. Melanin gives skin its colour and absorbs ultraviolet (UV) rays from the sun that can damage cells. People whose families lived for a long time in strong sun usually have more melanin. Your skin also makes more when you are in the sun: that is a tan.\n\nBut everyone can burn! UV rays pass even through thin cloud. Use sunscreen, a hat and shade, especially in our strong South African sun.',
      ),
      pic: 'sun',
      fun: B('Sproete is klein kolletjies waar die vel in groepies meer melanien maak.', 'Freckles are small spots where the skin makes extra melanin in clusters.'),
    },
    {
      title: B('Sweet en temperatuur', 'Sweat and temperature'),
      text: B(
        'Jou liggaam moet omtrent 37 °C bly. As jy warm kry, maak die swetkliere sweet, meestal water met bietjie sout. Wanneer sweet verdamp, neem dit hitte van jou vel weg en koel jou af. Die bloedvate in jou vel word ook wyer, so jou vel word rooi en verloor hitte.\n\nOp ŉ klam dag, soos in Durban, verdamp sweet stadig omdat die lug reeds vol waterdamp is, so jy voel warmer. As jy koud kry, word die bloedvate nouer en die haartjies staan regop (hoendervleis), wat ŉ laag lug vasvang.',
        'Your body must stay at about 37 °C. When you get hot, the sweat glands make sweat, mostly water with a little salt. When sweat evaporates it takes heat from your skin and cools you. The blood vessels in your skin also widen, so your skin turns red and loses heat.\n\nOn a humid day, such as in Durban, sweat evaporates slowly because the air is already full of water vapour, so you feel hotter. When you are cold, the blood vessels narrow and the hairs stand up (goosebumps), which traps a layer of air.',
      ),
      pic: 'sweat-droplets',
    },
    {
      title: B('Hare en naels', 'Hair and nails'),
      text: B(
        'Hare groei uit follikels in die lederhuid. Die selle by die wortel verdeel, en die oues word uitgestoot en vul met keratien, ŉ taai proteïen, en sterf. Daarom seer dit nie as jy jou hare sny nie. Hare groei ongeveer 1 cm per maand.\n\nNaels is ook keratien. Hulle beskerm vingerpunte en help jou klein dingetjies optel. Vingernaels groei omtrent 3 mm per maand, toonnaels stadiger.',
        'Hairs grow from follicles in the dermis. The cells at the root divide, and the older ones are pushed out, fill with keratin, a tough protein, and die. That is why it does not hurt when you cut your hair. Hair grows about 1 cm a month.\n\nNails are keratin too. They protect your fingertips and help you pick up small things. Fingernails grow about 3 mm a month, toenails more slowly.',
      ),
      pic: 'nail-polish',
      fun: B('ŉ Renosterhoring is ook van keratien gemaak – dieselfde stof as jou naels en hare!', 'A rhino horn is also made of keratin – the same material as your nails and hair!'),
    },
  ],
  asks: [
    k(1, ['Wat is die grootste orgaan van die liggaam?', 'What is the biggest organ of the body?'], ['Die vel', 'The skin'], [['Die hart', 'The heart'], ['Die brein', 'The brain'], ['Die maag', 'The stomach']], ['Die vel dek jou hele liggaam.', 'The skin covers your whole body.']),
    k(1, ['Watter pigment gee vel sy kleur en beskerm teen die son?', 'Which pigment gives skin its colour and protects against the sun?'], ['Melanien', 'Melanin'], [['Chlorofil', 'Chlorophyll'], ['Keratien', 'Keratin'], ['Glukose', 'Glucose']], ['Melanien absorbeer UV-strale.', 'Melanin absorbs UV rays.']),
    k(1, ['Wat maak swetkliere?', 'What do sweat glands make?'], ['Sweet', 'Sweat'], [['Olie', 'Oil'], ['Haar', 'Hair'], ['Melanien', 'Melanin']], ['Sweet is meestal water met bietjie sout.', 'Sweat is mostly water with a little salt.'], 'sweat-droplets'),
    k(1, ['Waaruit is hare en naels gemaak?', 'What are hair and nails made of?'], ['Keratien', 'Keratin'], [['Melanien', 'Melanin'], ['Kalsium', 'Calcium'], ['Vet', 'Fat']], ['Keratien is ŉ taai proteïen.', 'Keratin is a tough protein.']),
    k(2, ['Wat is die buitenste laag van die vel?', 'What is the outermost layer of the skin?'], ['Die opperhuid (epidermis)', 'The epidermis, the outermost layer'], [['Die lederhuid (dermis) onder die opperhuid', 'The dermis, just below the epidermis'], ['Die vetlaag diep onder die vel, soos ŉ kussing', 'The fatty layer deep under the skin, like a cushion'], ['Die haarfollikel waaruit die hare groei', 'The hair follicle that the hairs grow from']], ['Dit is dun en waterdig.', 'It is thin and waterproof.']),
    k(2, ['In watter laag sit bloedvate, senuwees en swetkliere?', 'In which layer are the blood vessels, nerves and sweat glands?'], ['Die lederhuid (dermis)', 'The dermis, below the epidermis'], [['Die opperhuid, die buitelaag van die vel', 'The epidermis, the outer layer of the skin'], ['Net in die hare wat op die vel groei', 'Only in the hairs that grow on the skin'], ['Net in die nael van die vinger', 'Only in the nail of the finger']], ['Die opperhuid het geen bloedvate nie.', 'The epidermis has no blood vessels.']),
    k(2, ['Hoe koel sweet jou af?', 'How does sweat cool you down?'], ['Dit verdamp en neem hitte van die vel weg', 'It evaporates and takes heat from the skin'], [['Dit is vol ys wat die vel direk afkoel wanneer dit uitkom', 'It is full of ice that cools the skin directly when it comes out'], ['Dit maak die vel dikker en daarom koeler teen die hitte', 'It makes the skin thicker and so cooler against the heat'], ['Dit sluit die porieë en hou die koue binne die liggaam vas', 'It closes the pores and keeps the cold trapped inside the body']], ['Verdamping verg hitte.', 'Evaporation needs heat.']),
    k(2, ['Wat doen die oliekliere in die vel?', 'What do the oil glands in the skin do?'], ['Hulle maak olie wat vel en hare sag en waterdig hou', 'They make oil that keeps skin and hair soft and waterproof'], [['Hulle maak sweet wat die vel deur verdamping afkoel wanneer dit warm is', 'They make sweat that cools the skin by evaporating when it is hot'], ['Hulle maak melanien wat die vel teen die skadelike strale van die son beskerm', 'They make melanin that protects the skin against the harmful rays of the sun'], ['Hulle laat naels uit die vingerpunte groei en hulle ook hard word', 'They make nails grow out of the fingertips and harden them as well']], ['Die olie heet sebum.', 'The oil is called sebum.']),
    k(2, ['Waarvoor is die vetlaag onder die vel goed?', 'What is the fatty layer under the skin good for?'], ['Warm hou en as kussing dien', 'Keeping you warm and acting as a cushion'], [['Melanien maak om die vel van kleur te voorsien', 'Making melanin to give the skin its colour'], ['Hare laat groei en dit deur die porieë stuur', 'Making hairs grow and pushing them through the pores'], ['Aanraking, pyn en temperatuur voel', 'Feeling touch, pain and temperature']], ['Vet is ŉ swak geleier van hitte.', 'Fat is a poor conductor of heat.']),
    k(2, ['Uit watter deel van die vel groei ŉ haar?', 'From which part of the skin does a hair grow?'], ['Die follikel diep in die lederhuid', 'The follicle deep in the dermis'], [['Die porie, die klein gaatjie in die vel', 'The pore, the tiny hole in the skin'], ['Die oliekliere langs die haar', 'The oil gland beside the hair'], ['Die buitenste dooie selle van die vel', 'The outermost dead cells of the skin']], ['Die lewende wortel sit onder in die follikel.', 'The living root sits at the bottom of the follicle.']),
    k(3, ['Waarom word jou vel rooi as jy warm kry?', 'Why does your skin turn red when you are hot?'], ['Die bloedvate word wyer en meer bloed vloei naby die vel', 'The blood vessels widen and more blood flows near the skin'], [['Die melanien in die vel word rooi wanneer dit in die hitte warm word', 'The melanin in the skin turns red when it warms up in the heat'], ['Die keratien in die buitelaag smelt en laat die bloed daaronder deurskyn', 'The keratin in the outer layer melts and lets the blood underneath show'], ['Die vetlaag word dunner sodat die bloed daardeur kan skyn', 'The fatty layer gets thinner so that the blood can show through it']], ['Meer bloed naby die oppervlak laat hitte ontsnap.', 'More blood near the surface lets heat escape.']),
    k(3, ['Wat is die nut van hoendervleis (gansvel) in ŉ harige dier?', 'What is the use of goosebumps in a furry animal?'], ['Die hare staan regop en vang ŉ laag warm lug vas', 'The hairs stand up and trap a layer of warm air'], [['Dit maak die dier se vel dikker en sterker teen die kou', 'It makes the animal\'s skin thicker and tougher against the cold'], ['Dit laat die dier meer sweet om af te koel', 'It makes the animal sweat more so that it cools down'], ['Dit verander die kleur van die pels om weg te steek', 'It changes the colour of the fur to hide the animal']], ['Vasgevange lug isoleer teen koue.', 'Trapped air insulates against cold.']),
    k(3, ['Waar word nuwe opperhuidselle gemaak?', 'Where are new epidermis cells made?'], ['Onder in die opperhuid', 'At the bottom of the epidermis'], [['Aan die oppervlak van die vel', 'At the surface of the skin'], ['In die vetlaag onder die lederhuid', 'In the fatty layer below the dermis'], ['In die hare', 'In the hairs']], ['Die nuwe selle word opwaarts gestoot en sterf.', 'The new cells are pushed upwards and die.']),
    k(3, ['ŉ Skaaf bloei. Watter laag is bereik?', 'A graze bleeds. Which layer has been reached?'], ['Die lederhuid (dermis)', 'The dermis, below the epidermis'], [['Net die buitenste dooie selle van die opperhuid', 'Only the outermost dead cells of the epidermis'], ['Net die vetlaag diep onder die vel', 'Only the fatty layer deep under the skin'], ['Net die haarwortel in sy follikel', 'Only the hair root in its follicle']], ['Bloedvate is in die lederhuid.', 'Blood vessels are in the dermis.']),
    k(3, ['Hoekom seer dit nie as jy jou hare sny nie?', 'Why does it not hurt when you cut your hair?'], ['Die hare buite die vel is dooie keratien sonder senuwees', 'The hair outside the skin is dead keratin without nerves'], [['Hare is van been gemaak wat nie kan voel nie', 'Hair is made of bone that cannot feel'], ['Hare groei net terwyl jy slaap, dus is dit veilig om dit snags te sny', 'Hair grows only while you sleep, so cutting it by day is safe'], ['Skêre is so skerp dat die senuwees dit nie merk nie', 'Scissors are so sharp that the nerves do not notice']], ['Net die wortel in die follikel leef.', 'Only the root in the follicle is alive.']),
    k(3, ['Mense wat al lank in sterk son woon, het gewoonlik meer melanien. Waarom help dit?', 'People whose families lived in strong sun for a long time usually have more melanin. Why does that help?'], ['Melanien absorbeer UV-strale wat selle kan beskadig', 'Melanin absorbs UV rays that can damage cells'], [['Melanien maak die vel dikker sodat die son nie deurkom nie', 'Melanin makes the skin thicker so that the sun cannot get in'], ['Melanien laat die liggaam meer sweet in die hitte', 'Melanin makes the body sweat more in the heat'], ['Melanien maak vitamien C wat die vel genees', 'Melanin makes vitamin C that heals the skin']], ['Die pigment werk soos ŉ ingeboude sonskerm.', 'The pigment works like built-in sunscreen.']),
    k(4, ['Waarom voel jy op ŉ klam dag warmer, al is die temperatuur dieselfde?', 'Why do you feel hotter on a humid day even if the temperature is the same?'], ['Sweet verdamp stadiger omdat die lug reeds vol waterdamp is', 'Sweat evaporates more slowly because the air is already full of water vapour'], [['Jy maak op klam dae glad nie sweet nie, so jy kan nooit afkoel nie', 'You make no sweat at all on humid days, so you can never cool down'], ['Die melanien in jou vel raak warmer wanneer die lug nat en klam is', 'The melanin in your skin gets warmer when the air is wet and damp'], ['Klam lug is altyd warmer as droë lug, selfs by dieselfde temperatuur op die termometer', 'Humid air is always hotter than dry air, even at the same temperature on the thermometer']], ['Verdamping koel jou af; as dit stadig gaan, koel jy stadig af.', 'Evaporation cools you; when it is slow, you cool slowly.']),
    k(4, ['Dit is bewolk, maar Thandi bly drie uur buite in Johannesburg. Hoekom moet sy steeds sonskerm gebruik?', 'It is cloudy, but Thandi stays outside for three hours in Johannesburg. Why should she still use sunscreen?'], ['UV-strale gaan deur dun wolke en kan steeds brand', 'UV rays pass through thin cloud and can still burn'], [['Wolke maak die lug warmer en die son brand meer', 'Clouds make the air warmer, so the sun burns more'], ['Sonskerm laat melanien verdwyn as jy lank buite is', 'Sunscreen makes melanin disappear if you stay out long'], ['Net helder lig kan die vel beskadig, nie gedempte lig nie', 'Only bright light can damage skin, not dim light']], ['Hitte en UV is twee verskillende dinge.', 'Heat and UV are two different things.']),
    k(4, ['ŉ Meisie se hare is 10 cm lank en groei 1 cm per maand. Hoe lank sal dit na ŉ jaar wees?', 'A girl\'s hair is 10 cm long and grows 1 cm a month. How long will it be after a year?'], ['22 cm', '22 cm'], [['11 cm', '11 cm'], ['12 cm', '12 cm'], ['120 cm', '120 cm']], ['10 + 12 × 1 = 22.', '10 + 12 × 1 = 22.']),
    k(4, ['ŉ Hardloper in die Krugerwildtuin verloor ongeveer 1 liter sweet per uur. Hoeveel water moet sy na 90 minute ongeveer vervang?', 'A runner in the Kruger National Park loses about 1 litre of sweat an hour. About how much water should she replace after 90 minutes?'], ['Ongeveer 1,5 liter', 'About 1.5 litres'], [['Ongeveer 0,5 liter', 'About 0.5 litres'], ['Ongeveer 9 liter', 'About 9 litres'], ['Ongeveer 15 liter', 'About 15 litres']], ['90 minute = 1,5 uur; 1,5 × 1 = 1,5 liter.', '90 minutes = 1.5 hours; 1.5 × 1 = 1.5 litres.']),
    k(4, ['ŉ Vingernael groei 3 mm per maand. Hoeveel groei dit in ŉ jaar?', 'A fingernail grows 3 mm a month. How much does it grow in a year?'], ['36 mm', '36 mm'], [['15 mm', '15 mm'], ['30 mm', '30 mm'], ['3 mm', '3 mm']], ['12 × 3 = 36.', '12 × 3 = 36.']),
    k(5, ['Twee mense staan in dieselfde sterk son. Persoon A het meer melanien as persoon B. Watter stelling is reg?', 'Two people stand in the same strong sun. Person A has more melanin than person B. Which statement is right?'], ['Albei kan beskadig word; A het meer natuurlike beskerming maar het steeds sonskerm nodig', 'Both can be damaged; A has more natural protection but still needs sunscreen'], [['A kan nooit sonbrand of velskade kry nie, hoe lank hy ook in die son bly nie', 'A can never get sunburn or skin damage, however long he stays out in the sun at all'], ['B maak glad geen melanien nie en moet daarom altyd binne bly, ver van die son af', 'B makes no melanin at all and must therefore always stay indoors, far from the sun'], ['Sonskerm werk net vir mense met minder melanien, en dit help nie vir A nie, want hy het genoeg', 'Sunscreen works only for people with less melanin and does not help A, who already has enough']], ['Melanien beskerm, maar nie 100%.', 'Melanin protects, but not 100%.']),
    k(5, ['Dit is ŉ koue winterdag en jou vingers is bleek met hoendervleis. Watter twee veranderinge help om hitte te behou?', 'It is a cold winter day and your fingers are pale with goosebumps. Which two changes help to keep heat in?'], ['Bloedvate by die vel word nouer en hare staan regop om lug vas te vang', 'Blood vessels near the skin narrow and hairs stand up to trap air'], [['Bloedvate word wyer en swetkliere maak meer sweet om die liggaam warm te hou', 'Blood vessels widen and sweat glands make more sweat to keep the body warm'], ['Die opperhuid word dunner en die melanien verdwyn sodat hitte beter bly', 'The epidermis gets thinner and the melanin vanishes so that heat is kept better'], ['Die oliekliere hou op en die vetlaag smelt om ekstra hitte te skep', 'The oil glands stop and the fatty layer melts to create extra heat']], ['Minder bloed naby die oppervlak en vasgevange lug beteken minder hitteverlies.', 'Less blood near the surface and trapped air mean less heat loss.']),
    k(5, ['ŉ Groot brandwond vernietig die vel op ŉ groot oppervlak. Hoekom is dit gevaarlik?', 'A large burn destroys the skin over a big area. Why is that dangerous?'], ['Die liggaam verloor sy hindernis teen kieme en water en kan sy temperatuur swak beheer', 'The body loses its barrier against germs and water and cannot control its temperature well'], [['Die liggaam maak dan te veel melanien en die hele vel word swart, hard en droog', 'The body then makes too much melanin and the whole skin turns black, hard and dry'], ['Die bene kan dan nie meer groei of genees nie omdat hulle sonder vel uitdroog', 'The bones can then no longer grow or heal because they dry out without any skin'], ['Die hart hou dadelik op klop wanneer ŉ groot deel van die vel beskadig is, selfs sonder pyn', 'The heart stops beating at once when a large part of the skin is damaged, even without pain']], ['Die vel se beskermings- en temperatuurtake val weg.', 'The skin\'s protecting and temperature jobs fail.']),
  ],
};

// ───────────────────────── Unit 5: the eye and seeing ─────────────────────────

const EYE = `
<circle cx="230" cy="150" r="105" fill="#fffdf8" stroke="#333" stroke-width="3"/>
<circle cx="230" cy="150" r="98" fill="#eaf6ff"/>
<path d="M138 100 C96 128 96 172 138 200 L168 200 L168 100Z" fill="#d3ecf8"/>
<path d="M274 55 A105 105 0 0 1 274 245" fill="none" stroke="#333" stroke-width="10"/>
<path d="M273 57 A103 103 0 0 1 273 243" fill="none" stroke="#f2a65a" stroke-width="6"/>
<path d="M138 100 C96 128 96 172 138 200" fill="none" stroke="#333" stroke-width="3.5"/>
<path d="M138 100 C96 128 96 172 138 200" fill="none" stroke="#bfe5f7" stroke-width="1.5"/>
<path d="M144 104 L156 102 L156 138 L146 140Z" fill="#5b9bd5" stroke="#333" stroke-width="2"/>
<path d="M144 196 L156 198 L156 162 L146 160Z" fill="#5b9bd5" stroke="#333" stroke-width="2"/>
<path d="M164 104 C168 96 178 100 182 108 L176 118 L166 116Z" fill="#e79a9a" stroke="#333" stroke-width="1.5"/>
<path d="M164 196 C168 204 178 200 182 192 L176 182 L166 184Z" fill="#e79a9a" stroke="#333" stroke-width="1.5"/>
<ellipse cx="182" cy="150" rx="17" ry="40" fill="#fbf2b8" stroke="#333" stroke-width="2.5"/>
<path d="M170 140 q12 -10 24 0" fill="none" stroke="#fffbe0" stroke-width="3"/>
<path d="M326 160 L388 178" stroke="#333" stroke-width="16" stroke-linecap="round"/>
<path d="M326 160 L388 178" stroke="#f6dd95" stroke-width="11" stroke-linecap="round"/>
`;

const U5: Unit = {
  id: 'body-eye',
  title: B('Die oog en sien', 'The eye and seeing'),
  blurb: B('Hoe vang ŉ klein bolletjie jou hele wêreld in ŉ prentjie vas?', 'How does a small ball capture your whole world as a picture?'),
  pic: 'eye',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Living and non-living things (life processes: senses)' }],
  pages: [
    {
      title: B('Hoe ons sien', 'How we see'),
      text: B(
        'Ons sien omdat lig in ons oë ingaan. Die son en ŉ vlam maak self lig. Die meeste dinge maak nie lig nie: hulle weerkaats lig. Wanneer lig van ŉ boom af in jou oog kaats, stuur jou oog ŉ boodskap na jou brein en jy sien die boom. In ŉ heeltemal donker kamer sien jy niks nie, omdat daar geen lig is om weer te kaats nie.',
        'We see because light goes into our eyes. The sun and a flame make light themselves. Most things do not make light: they reflect it. When light bounces from a tree into your eye, your eye sends a message to your brain and you see the tree. In a completely dark room you see nothing, because there is no light to bounce back.',
      ),
      pic: 'eye',
      fun: B('Sonlig neem ongeveer 8 minute om die Aarde te bereik, maar lig van ŉ boom na jou oog neem minder as ŉ miljoenste van ŉ sekonde.', 'Sunlight takes about 8 minutes to reach the Earth, but light from a tree to your eye takes less than a millionth of a second.'),
    },
    {
      title: B('Die dele van die oog', 'The parts of the eye'),
      text: B(
        'Lig gaan deur die deursigtige horingvlies (kornea) en deur die pupil, die swart gat in die middel van die iris. Die iris is die gekleurde spiering wat die pupil groter of kleiner maak. Agter die pupil is die lens, wat die lig fokus. Die lig gaan dan deur die gelei-agtige glasagtige vog en tref die netvlies (retina) agter in die oog, waar liggevoelige selle sit. Die oogsenuwee stuur die boodskap na die brein. Die wit buitevlies is die sklera.',
        'Light passes through the transparent cornea and through the pupil, the black hole in the middle of the iris. The iris is the coloured ring of muscle that makes the pupil bigger or smaller. Behind the pupil is the lens, which focuses the light. The light then crosses the jelly-like vitreous humour and hits the retina at the back of the eye, where light-sensitive cells sit. The optic nerve sends the message to the brain. The white outer coat is the sclera.',
      ),
      diagram: {
        svg: EYE,
        parts: [
          { id: 'cornea', x: 102, y: 150, name: B('Horingvlies (kornea)', 'Cornea'), info: B('Deursigtige venster voor. Dit buig die meeste van die lig sodat dit begin fokus.', 'The transparent window at the front. It bends most of the light so that focusing begins.') },
          { id: 'iris', x: 150, y: 120, name: B('Iris', 'Iris'), info: B('Gekleurde spiere wat die pupil se grootte verander. Die kleur kom van melanien.', 'Coloured muscles that change the size of the pupil. The colour comes from melanin.') },
          { id: 'pupil', x: 150, y: 150, name: B('Pupil', 'Pupil'), info: B('Die gat wat lig deurlaat. Dit lyk swart omdat die lig binne-in die oog gevang word.', 'The opening that lets light in. It looks black because light is absorbed inside the eye.') },
          { id: 'lens', x: 184, y: 150, name: B('Lens', 'Lens'), info: B('Buigbare, deursigtige skyf. Dit verander van vorm om na naby en ver te fokus.', 'A flexible, transparent disc. It changes shape to focus on near and far objects.') },
          { id: 'vitreous', x: 250, y: 150, name: B('Glasagtige vog', 'Vitreous humour'), info: B('Deursigtige jellie wat die oogbal se vorm hou en lig deurlaat.', 'Transparent jelly that holds the eyeball\'s shape and lets light through.') },
          { id: 'retina', x: 328, y: 100, name: B('Netvlies (retina)', 'Retina'), info: B('Laag liggevoelige selle (staafies en keëltjies) wat die beeld in senuweeboodskappe omskakel.', 'A layer of light-sensitive cells (rods and cones) that turns the image into nerve messages.') },
          { id: 'nerve', x: 362, y: 170, name: B('Oogsenuwee', 'Optic nerve'), info: B('Dra die boodskappe van die oog na die brein. Waar dit begin, is daar geen liggevoelige selle nie: die blinde kol.', 'Carries the messages from the eye to the brain. Where it starts there are no light cells: the blind spot.') },
          { id: 'sclera', x: 230, y: 45, name: B('Sklera', 'Sclera'), info: B('Die taai wit buitelaag wat die oog beskerm en sy vorm hou.', 'The tough white outer coat that protects the eye and keeps its shape.') },
        ],
      },
    },
    {
      title: B('Fokus en kleur', 'Focusing and colour'),
      text: B(
        'Die kornea en lens buig die ligstrale sodat hulle op die netvlies saamkom. Die beeld daar is onderstebo; die brein draai dit regop. Vir ŉ naby voorwerp word die lens dikker, vir ŉ ver een dunner: spiertjies verander sy vorm.\n\nDie netvlies het sowat 120 miljoen staafselle vir dowwe lig (net swart-en-wit) en sowat 6 miljoen keëlselle vir helder lig en kleur. Daarom lyk alles grys by maanlig.',
        'The cornea and lens bend the light rays so that they meet on the retina. The image there is upside down; the brain turns it the right way up. For a near object the lens gets thicker, for a far one thinner: small muscles change its shape.\n\nThe retina has about 120 million rods for dim light (only black-and-white) and about 6 million cones for bright light and colour. That is why everything looks grey by moonlight.',
      ),
      pic: 'glasses',
    },
    {
      title: B('Pupil, ooglede en trane', 'Pupil, eyelids and tears'),
      text: B(
        'Die iris beheer hoeveel lig inkom. In helder lig word die pupil klein (omtrent 2 mm) om die netvlies te beskerm. In dowwe lig word dit groot (omtrent 8 mm) om soveel lig as moontlik in te laat. Wanneer jy van sonlig na ŉ donker kamer gaan, sien jy eers niks; na sowat 20 minute is jou oë aangepas.\n\nOoglede en wimpers hou stof uit. Elke paar sekondes knip jy, sodat trane die kornea klam en skoon hou.',
        'The iris controls how much light gets in. In bright light the pupil becomes small (about 2 mm) to protect the retina. In dim light it becomes large (about 8 mm) to let in as much light as possible. When you go from sunlight into a dark room you first see nothing; after about 20 minutes your eyes have adapted.\n\nEyelids and eyelashes keep dust out. Every few seconds you blink, so that tears keep the cornea moist and clean.',
      ),
      pic: 'sunglasses',
    },
    {
      title: B('Waarom twee oë?', 'Why two eyes?'),
      text: B(
        'Elke oog sien ŉ effens ander prentjie. Die brein vergelyk die twee en bereken hoe ver iets is: dit heet diepte-sig. Dit help jou om ŉ bal te vang of ŉ gieter vol te skink. As jy een oog toemaak, is dit moeiliker.\n\nŉ Leeu se oë wys vorentoe: goeie diepte-sig om ŉ prooi te spring. ŉ Spikkelbok of sebra se oë sit aan die kant: hulle sien amper rondom en kan roofdiere vroeg raaksien, maar skat afstand swakker. As die beeld voor die netvlies fokus, is iemand bysiend en sien verre dinge vaag; ŉ bril regstel dit.',
        'Each eye sees a slightly different picture. The brain compares the two and works out how far away something is: this is depth perception. It helps you catch a ball or pour water into a glass. If you close one eye, it is harder.\n\nA lion\'s eyes face forward: good depth perception for pouncing on prey. A springbok or zebra has eyes at the sides: they see almost all round and spot predators early, but judge distance less well. If the image focuses in front of the retina, a person is short-sighted and sees far things blurred; glasses correct this.',
      ),
      pic: 'lion',
    },
  ],
  asks: [
    k(1, ['Watter deel is die deursigtige venster voor in die oog?', 'Which part is the transparent window at the front of the eye?'], ['Die horingvlies (kornea)', 'The cornea, the transparent layer'], [['Die iris, die gekleurde ring', 'The iris, the coloured ring'], ['Die lens agter die pupil', 'The lens behind the pupil'], ['Die netvlies agter in die oog', 'The retina at the back of the eye']], ['Lig gaan eers deur die kornea.', 'Light goes first through the cornea.']),
    k(1, ['Wat is die swart gat waardeur lig die oog binnegaan?', 'What is the black opening through which light enters the eye?'], ['Die pupil', 'The pupil'], [['Die iris', 'The iris'], ['Die kornea', 'The cornea'], ['Die lens', 'The lens']], ['Die iris is die gekleurde ring rondom die pupil.', 'The iris is the coloured ring round the pupil.']),
    k(1, ['Watter deel bevat die liggevoelige selle?', 'Which part contains the light-sensitive cells?'], ['Die netvlies, agter in die oog', 'The retina, at the back of the eye'], [['Die lens wat die lig buig en fokus', 'The lens that bends and focuses the light'], ['Die kornea, die deursigtige venster', 'The cornea, the transparent window'], ['Die iris, die gekleurde spier', 'The iris, the coloured muscle']], ['Staafies en keëltjies sit in die netvlies.', 'Rods and cones sit in the retina.']),
    k(1, ['Wat stuur boodskappe van die oog na die brein?', 'What carries messages from the eye to the brain?'], ['Die oogsenuwee', 'The optic nerve'], [['Die sklera', 'The sclera'], ['Die glasagtige vog', 'The vitreous humour'], ['Die iris', 'The iris']], ['Die brein maak die prentjie.', 'The brain makes the picture.'], 'brain'),
    k(2, ['Wat doen die iris?', 'What does the iris do?'], ['Dit verander die grootte van die pupil', 'It changes the size of the pupil'], [['Dit fokus lig op die netvlies agter in die oog', 'It focuses light onto the retina at the back of the eye'], ['Dit sien kleur en stuur dit na die brein', 'It detects colour and sends it to the brain'], ['Dit hou stof en vuilgoed uit die oog uit', 'It keeps dust and dirt out of the eye']], ['Die iris is ŉ ring van spiere.', 'The iris is a ring of muscle.']),
    k(2, ['Wat gebeur met jou pupil in helder sonlig?', 'What happens to your pupil in bright sunlight?'], ['Dit word kleiner', 'It gets smaller'], [['Dit word groter', 'It gets bigger'], ['Dit verdwyn', 'It disappears'], ['Dit bly altyd dieselfde', 'It always stays the same']], ['Dit beskerm die netvlies teen te veel lig.', 'It protects the retina from too much light.'], 'sun'),
    k(2, ['Waarvoor is die keëlselle in die netvlies?', 'What are the cone cells in the retina for?'], ['Helder lig en kleur', 'Bright light and colour'], [['Net dowwe lig', 'Only dim light'], ['Om die lens van vorm te laat verander', 'Changing the shape of the lens'], ['Om trane te maak', 'Making tears']], ['Staafselle werk in dowwe lig.', 'Rod cells work in dim light.']),
    k(2, ['Hoekom sien ons ŉ boom?', 'Why do we see a tree?'], ['Lig kaats van die boom af in ons oë', 'Light bounces off the tree into our eyes'], [['Ons oë stuur ligstrale uit na die boom toe', 'Our eyes send light rays out towards the tree'], ['Die boom maak altyd self lig, ook in die donker', 'The tree always makes its own light, even in the dark'], ['Die lens teken die boom op die netvlies met sy eie ink', 'The lens paints the tree onto the retina with its own ink']], ['Die meeste dinge weerkaats net lig.', 'Most things only reflect light.'], 'deciduous-tree'),
    k(2, ['Waarmee help die staafselle?', 'What do the rod cells help with?'], ['Om in dowwe lig te sien', 'Seeing in dim light'], [['Om kleure van mekaar te onderskei', 'Telling colours apart'], ['Om fyn druk skerp te lees', 'Reading small print sharply'], ['Om die lens te fokus vir naby dinge', 'Focusing the lens on near things']], ['Staafselle is baie sensitief, maar sien nie kleur nie.', 'Rod cells are very sensitive, but do not see colour.']),
    k(2, ['Watter deel verander van vorm om te fokus?', 'Which part changes shape to focus?'], ['Die lens, wat die lig buig', 'The lens, which bends light'], [['Die kornea, die deursigtige venster', 'The cornea, the transparent window'], ['Die pupil, die swart opening', 'The pupil, the black opening'], ['Die netvlies, wat die beeld ontvang', 'The retina, which receives the image']], ['Spiertjies maak die lens dikker of dunner.', 'Small muscles make the lens thicker or thinner.']),
    k(3, ['Jy kyk van ŉ ver berg na die woorde in jou boek. Wat gebeur met jou lens?', 'You look from a far mountain to the words in your book. What happens to your lens?'], ['Dit word dikker', 'It gets thicker'], [['Dit word dunner', 'It gets thinner'], ['Dit beweeg uit die oog uit', 'It moves out of the eye'], ['Dit word donker', 'It turns dark']], ['ŉ Dikker lens buig lig sterker vir naby voorwerpe.', 'A thicker lens bends light more strongly for near objects.']),
    k(3, ['Hoe lyk die beeld op die netvlies?', 'What does the image on the retina look like?'], ['Onderstebo; die brein draai dit regop', 'Upside down; the brain turns it the right way up'], [['Regop, presies soos ons dit sien', 'Right way up, exactly as we see it'], ['Net in swart-en-wit, want die kleur kom later', 'Only in black and white, because the colour comes later'], ['Twee keer so groot as die voorwerp self', 'Twice as big as the object itself']], ['Die lens kruis die ligstrale.', 'The lens makes the light rays cross.']),
    k(3, ['Hoekom lyk alles grys by maanlig?', 'Why does everything look grey by moonlight?'], ['Die keëlselle het helder lig nodig; die staafselle sien nie kleur nie', 'The cones need bright light; the rods do not see colour'], [['Die maan maak die lug en alles daarin grys deur sy bleek lig', 'The moon turns the air and everything in it grey with its pale light'], ['Die lens verloor sy kleur wanneer dit donker word en bly kleurloos', 'The lens loses its colour when it gets dark and stays colourless'], ['Die pupil word heeltemal toe sodat daar geen kleur inkom nie', 'The pupil closes completely so that no colour can get in at all']], ['In dowwe lig werk net staafselle.', 'In dim light only the rods work.']),
    k(3, ['Hoekom het ŉ leeu se oë vorentoe gerig?', 'Why do a lion\'s eyes face forward?'], ['Om afstand na sy prooi te skat', 'To judge the distance to its prey'], [['Om agter hom te sien terwyl hy jag', 'To see behind him while he hunts'], ['Om kleur beter te sien as ander diere', 'To see colour better than other animals'], ['Om minder lig in sy oë in te laat', 'To let less light into his eyes']], ['Twee oë wat dieselfde kant kyk, gee diepte-sig.', 'Two eyes looking the same way give depth perception.'], 'lion'),
    k(3, ['Hoekom knip ons ons oë?', 'Why do we blink?'], ['Om trane oor die kornea te versprei en dit skoon te hou', 'To spread tears over the cornea and keep it clean'], [['Om die lens dikker te maak sodat ons beter naby kan sien', 'To make the lens thicker so that we can see better close up'], ['Om die pupil groter te maak sodat meer lig die oog binnekom', 'To make the pupil bigger so that more light enters the eye'], ['Om kleur te sien deur die kleure vinnig te laat meng', 'To see colour by quickly letting the colours mix together']], ['Trane hou die oog klam en spoel stof weg.', 'Tears keep the eye moist and wash dust away.']),
    k(3, ['In watter volgorde gaan lig deur die oog?', 'In which order does light pass through the eye?'], ['Kornea, pupil, lens, glasagtige vog, netvlies', 'Cornea, pupil, lens, vitreous humour, retina'], [['Lens, kornea, pupil, netvlies, glasagtige vog', 'Lens, cornea, pupil, retina, vitreous humour'], ['Pupil, kornea, netvlies, lens, glasagtige vog', 'Pupil, cornea, retina, lens, vitreous humour'], ['Netvlies, lens, pupil, kornea, glasagtige vog', 'Retina, lens, pupil, cornea, vitreous humour']], ['Die netvlies sit heel agter.', 'The retina is at the very back.']),
    k(4, ['Jy stap uit die son in ŉ donker fliekteater en sien eers niks. Wat gebeur ná 20 minute?', 'You walk from the sun into a dark cinema and first see nothing. What happens after 20 minutes?'], ['Jou pupille raak groter en jou oë raak meer sensitief vir dowwe lig', 'Your pupils widen and your eyes get more sensitive to dim light'], [['Jou lens word glad plat en laat daardeur baie meer lig na die netvlies deur', 'Your lens becomes flat and lets a lot more light through to the retina'], ['Jou netvlies verdwyn tydelik totdat dit weer genoeg lig kan sien', 'Your retina disappears for a while until it can see enough light again'], ['Jou oë maak self ŉ bietjie lig sodat jy tog in die donker kan sien', 'Your eyes make a little light of their own so you can still see in the dark']], ['Die oog pas by die dowwe lig aan.', 'The eye adapts to the dim light.']),
    k(4, ['ŉ Bysiende seun sien naby dinge duidelik, maar verre dinge vaag. Waar fokus lig van ŉ verre voorwerp?', 'A short-sighted boy sees near things clearly but far things blurred. Where does light from a far object focus?'], ['Voor die netvlies en nie daarop nie', 'In front of the retina, not on it'], [['Agter die netvlies, soos by ŉ verstesiende persoon', 'Behind the retina, as in a long-sighted person'], ['Op die iris, die gekleurde ring', 'On the iris, the coloured ring'], ['In die oogsenuwee self', 'In the optic nerve itself']], ['Die beeld moet op die netvlies val om skerp te wees.', 'The image must fall on the retina to be sharp.'], 'glasses'),
    k(4, ['Jy maak een oog toe en probeer twee potlode se punte laat raak. Dit is moeiliker. Hoekom?', 'You close one eye and try to make two pencil tips touch. It is harder. Why?'], ['Jy verloor diepte-sig', 'You lose depth perception'], [['Die pupil raak te groot om te fokus', 'The pupil gets too big to focus'], ['Die lens raak dunner en bly so', 'The lens gets thinner and stays so'], ['Alle kleur verdwyn uit die beeld', 'All the colour vanishes from the image']], ['Die brein vergelyk twee beelde om afstand te skat.', 'The brain compares two images to judge distance.']),
    k(4, ['ŉ Skoolkind kyk van haar boek op na die berg buite. Wat gebeur met haar lens?', 'A learner looks up from her book at the mountain outside. What happens to her lens?'], ['Dit word dunner', 'It gets thinner'], [['Dit word dikker', 'It gets thicker'], ['Dit word groter as die oog', 'It becomes bigger than the eye'], ['Dit hou op werk', 'It stops working']], ['Verre voorwerpe het ŉ dunner lens nodig om te fokus.', 'Far objects need a thinner lens to focus.']),
    k(4, ['Iemand se irisspiere werk nie en sy pupille bly wyd oop. Watter probleem sal sy hê?', 'Someone\'s iris muscles do not work and her pupils stay wide open. What problem will she have?'], ['Helder lig sal haar verblind en pyn doen', 'Bright light will dazzle her and hurt'], [['Sy sal nie meer kleure kan onderskei nie', 'She will no longer tell colours apart'], ['Sy sal niks in die donker sien nie', 'She will see nothing in the dark'], ['Haar lens sal te dik word', 'Her lens will become too thick']], ['In helder lig moet die pupil klein word.', 'In bright light the pupil must get small.']),
    k(5, ['Die pupil gaan van 2 mm tot 8 mm wyd in die donker. Ongeveer hoeveel keer meer lig kan inkom (gebied = deursnee × deursnee)?', 'The pupil goes from 2 mm to 8 mm wide in the dark. About how many times more light can enter (area = width × width)?'], ['16 keer', '16 times'], [['64 keer', '64 times'], ['32 keer', '32 times'], ['8 keer', '8 times']], ['Die deursnee is 4 keer groter, die oppervlak 4 × 4 = 16 keer.', 'The width is 4 times bigger, the area 4 × 4 = 16 times.']),
    k(5, ['Waar die oogsenuwee die netvlies verlaat, is daar geen staafies of keëltjies: ŉ blinde kol. Hoekom merk ons dit gewoonlik nie op nie?', 'Where the optic nerve leaves the retina there are no rods or cones: a blind spot. Why do we usually not notice it?'], ['Elke oog sien wat die ander s\'n mis, en die brein vul die gaping in', 'Each eye sees what the other misses, and the brain fills the gap'], [['Die blinde kol is te klein vir enige oog om werklik op te let, ook die brein s\'n', 'The blind spot is much too small for any eye or brain to really notice'], ['Die lens maak die kol weg elke keer wanneer ons ons oë heen en weer beweeg', 'The lens removes the spot every time that we move our eyes to and fro'], ['Dit is net daar wanneer ons slaap en nooit as ons wakker is nie, want dan sien ons alles', 'It is only there when we are asleep and never when we are awake, as we see all']], ['Twee oë se beelde oorvleuel en die brein regstel die res.', 'The images of two eyes overlap and the brain corrects the rest.']),
    k(5, ['ŉ Spikkelbok se oë sit aan die kante van sy kop. Watter gevolgtrekking is die beste?', 'A springbok\'s eyes are at the sides of its head. Which conclusion is best?'], ['Hy sien byna rondom en sien gevaar vroeg, maar skat afstand swakker as ŉ leeu', 'It sees almost all round and spots danger early, but judges distance worse than a lion'], [['Hy sien net reg voor hom, maar dit is baie skerp en duidelik, soos ŉ roofdier', 'It sees only straight ahead, but very sharply and clearly, like a predator'], ['Hy het geen diepte-sig nie, dus kan hy nie hardloop sonder om dikwels te val nie', 'It has no depth perception, so it cannot run without falling over all the time'], ['Hy sien beter in die donker as ŉ leeu omdat sy oë kleiner en dus meer gefokus is', 'It sees better in the dark than a lion because its eyes are smaller and so more focused']], ['Oë aan die kante gee ŉ wye blikveld; oë voor gee diepte-sig.', 'Eyes at the sides give a wide view; eyes at the front give depth perception.'], 'deer'),
  ],
};

export const UNITS_BODY1: Unit[] = [U1, U2, U3, U4, U5];
