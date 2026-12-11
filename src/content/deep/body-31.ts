// Deep course "body" (Life and living), coverage units 32–34: pollination and seed dispersal, food chains of South
// African habitats, and starch (CAPS Gr 5 T1 life cycles and food chains; Gr 6 T1 photosynthesis).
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

const NST = 'Natural Sciences and Technology';

// ───────────────── Unit 32: pollination, fruit and seed dispersal ─────────────────

const FLOWER = `
<rect x="0" y="0" width="400" height="300" fill="#eaf5ff"/>
<path d="M200 300 V222" stroke="#333" stroke-width="12" stroke-linecap="round"/><path d="M200 300 V222" stroke="#6fb85a" stroke-width="8" stroke-linecap="round"/>
<path d="M186 218 C130 222 94 160 104 100 C112 70 140 66 150 96 C158 130 176 170 192 196Z" fill="#ff9ec0" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M214 218 C270 222 306 160 296 100 C288 70 260 66 250 96 C242 130 224 170 208 196Z" fill="#ff9ec0" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M126 110 C132 140 150 170 176 196M274 110 C268 140 250 170 224 196" fill="none" stroke="#e86f9c" stroke-width="2"/>
<ellipse cx="200" cy="222" rx="18" ry="9" fill="#8fd16f" stroke="#333" stroke-width="2.5"/>
<path d="M200 178 V114" stroke="#333" stroke-width="7" stroke-linecap="round"/><path d="M200 178 V114" stroke="#8bbf5a" stroke-width="4" stroke-linecap="round"/>
<path d="M178 196 L160 128M222 196 L240 128" stroke="#333" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M178 196 L160 128M222 196 L240 128" stroke="#a8d27d" stroke-width="3" stroke-linecap="round" fill="none"/>
<ellipse cx="200" cy="202" rx="22" ry="28" fill="#b5e08a" stroke="#333" stroke-width="2.5"/>
<g fill="#f5e27a" stroke="#8b7a2a" stroke-width="1.5"><circle cx="193" cy="196" r="5.5"/><circle cx="207" cy="196" r="5.5"/><circle cx="200" cy="211" r="5.5"/></g>
<ellipse cx="200" cy="106" rx="13" ry="9" fill="#f58fb0" stroke="#333" stroke-width="2.5"/>
<g fill="#f5c542" stroke="#333" stroke-width="2.5"><ellipse cx="158" cy="120" rx="9" ry="13"/><ellipse cx="242" cy="120" rx="9" ry="13"/></g>
<g fill="#ffe27a"><circle cx="142" cy="100" r="3"/><circle cx="152" cy="88" r="3"/><circle cx="168" cy="94" r="3"/><circle cx="262" cy="98" r="3"/><circle cx="250" cy="88" r="3"/></g>
<ellipse cx="338" cy="66" rx="12" ry="16" fill="#dff2ff" stroke="#333" stroke-width="2" transform="rotate(-20 338 66)"/>
<ellipse cx="332" cy="76" rx="22" ry="14" fill="#ffd54a" stroke="#333" stroke-width="2.5"/>
<path d="M325 63v26M336 63v26" stroke="#333" stroke-width="4"/>
<circle cx="308" cy="78" r="9" fill="#333"/>`;

const U32: Unit = {
  id: 'body-pollination-dispersal',
  title: B('Bestuiwing, vrugte en saadverspreiding', 'Pollination, fruit and seed dispersal'),
  blurb: B('Hoe ŉ blom ŉ vrug word, en hoe ŉ saad ver van sy ma af kom.', 'How a flower becomes a fruit, and how a seed travels far from its parent.'),
  pic: 'honeybee',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Life cycles (flowering, pollination, fruit)' },
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Life cycles (seed dispersal)' },
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Plants and animals on Earth (interdependence of plants and animals)' },
  ],
  pages: [
    {
      title: B('Waar sade gemaak word', 'Where seeds are made'),
      text: B(
        'Sade word in die blom gemaak. ŉ Blom het kleurvolle blomblare, meeldrade met stuifmeel (ŉ fyn geel poeier) en onderaan ŉ vrugbeginsel met klein saadknoppe binne-in.\n\nUit ŉ saadknop kan ŉ saad word, maar eers moet stuifmeel op die stempel van ŉ blom van dieselfde soort beland. Dit heet bestuiwing. Sonder bestuiwing maak die meeste blomme nie sade nie.',
        'Seeds are made in the flower. A flower has colourful petals, stamens with pollen (a fine yellow powder) and, at the bottom, an ovary with tiny ovules inside.\n\nAn ovule can become a seed, but first pollen must land on the stigma of a flower of the same kind. This is called pollination. Without pollination most flowers do not make seeds.',
      ),
      pic: 'blossom',
    },
    {
      title: B('Wie dra die stuifmeel?', 'Who carries the pollen?'),
      text: B(
        'Plante kan nie loop nie, so hulle kry hulp. Bye, skoenlappers en ander insekte kom drink nektar, die soet vloeistof in die blom, en dra stuifmeel aan hul lywe na die volgende blom. Suikerbekkies en suikervoëls bestuif aalwyne en proteas. Daarom het hierdie blomme helder blomblare, ŉ soet geur en nektar.\n\nGras en mielies gebruik die wind. Hul blomme is klein en eenvoudig, sonder nektar, maar maak baie stuifmeel.',
        'Plants cannot walk, so they get help. Bees, butterflies and other insects come to drink nectar, the sweet liquid in the flower, and carry pollen on their bodies to the next flower. Sunbirds and sugarbirds pollinate aloes and proteas. That is why these flowers have bright petals, a sweet smell and nectar.\n\nGrass and maize use the wind. Their flowers are small and plain, with no nectar, but make a lot of pollen.',
      ),
      pic: 'honeybee',
      fun: B('ŉ Bye besoek honderde blomme op een dag en help sommer baie van ons vrugte om te groei.', 'A bee visits hundreds of flowers in one day and helps many of our fruits to grow.'),
    },
    {
      title: B('Van blom tot vrug', 'From flower to fruit'),
      text: B(
        'Ná bestuiwing val die blomblare af. Die saadknoppe in die vrugbeginsel word sade, en die vrugbeginsel swel en word ŉ vrug. Die vrug beskerm die sade.\n\nVrugte kom in baie vorms voor: ŉ appel, ŉ tamatie, ŉ boontjiepeul, ŉ maroela, ŉ nartjie. Sommige is sag en soet, ander droog en hard. In elke vrug is ten minste een saad, met ŉ klein nuwe plantjie en kos daarin.',
        'After pollination the petals fall off. The ovules in the ovary become seeds, and the ovary swells and becomes a fruit. The fruit protects the seeds.\n\nFruits come in many forms: an apple, a tomato, a bean pod, a marula, a naartjie. Some are soft and sweet, others dry and hard. Every fruit has at least one seed, with a tiny new plant and some food inside.',
      ),
      pic: 'tomato',
    },
    {
      title: B('Saadverspreiding: ver van ma af', 'Seed dispersal: far from the parent'),
      text: B(
        'ŉ Saad wat reg onder sy ma val, moet met haar kompeteer vir lig, water en ruimte. Daarom word sade versprei, dit beteken ver weggedra.\n\n• Wind: perdeblomsaad het ŉ sambreeltjie en jakarandasade het vlerkies.\n• Water: ŉ klapperdop dryf oor die see.\n• Diere: haakies hou aan pels vas (knapsekerels), en olifante eet maroelas en laat die sade in hul mis val.\n• Bars: ŉ droë boontjiepeul spring skielik oop en gooi die sade weg.',
        'A seed that falls right under its parent must compete with her for light, water and space. That is why seeds are dispersed, which means carried far away.\n\n• Wind: dandelion seeds have a parachute and jacaranda seeds have wings.\n• Water: a coconut floats across the sea.\n• Animals: hooks cling to fur (blackjacks), and elephants eat marulas and drop the seeds in their dung.\n• Bursting: a dry bean pod suddenly pops open and flings the seeds away.',
      ),
      pic: 'coconut',
      fun: B('ŉ Klapper kan duisende kilometers deur die see dryf voor dit aan wal spoel en groei!', 'A coconut can float thousands of kilometres through the sea before it washes ashore and grows!'),
    },
    {
      title: B('ŉ Blom van binne', 'A flower from the inside'),
      text: B(
        'Kyk na hierdie deursnee van ŉ blom en ŉ by. Tik op die kolletjies. Probeer sê waar die stuifmeel gemaak word en waar die saad later gaan groei.',
        'Look at this cut-away of a flower and a bee. Tap the dots. Try to say where the pollen is made and where the seed will grow later.',
      ),
      diagram: {
        svg: FLOWER,
        parts: [
          { id: 'petal', x: 112, y: 112, name: B('Blomblaar', 'Petal'), info: B('Die helder kleur en geur lok die by. Dit beskerm ook die dele binne-in.', 'The bright colour and smell attract the bee. It also protects the parts inside.') },
          { id: 'anther', x: 158, y: 118, name: B('Helmknop met stuifmeel', 'Anther with pollen'), info: B('Hier word stuifmeel gemaak. Dit kleef aan die by se lyf.', 'Pollen is made here. It sticks to the bee’s body.') },
          { id: 'stigma', x: 200, y: 106, name: B('Stempel', 'Stigma'), info: B('Die klewerige punt wat stuifmeel van ŉ ander blom vang.', 'The sticky tip that catches pollen from another flower.') },
          { id: 'ovary', x: 200, y: 202, name: B('Vrugbeginsel met saadknoppe', 'Ovary with ovules'), info: B('Die saadknoppe word sade en die vrugbeginsel word die vrug.', 'The ovules become seeds and the ovary becomes the fruit.') },
          { id: 'bee', x: 332, y: 76, name: B('By', 'Bee'), info: B('Die by drink nektar en dra stuifmeel van blom na blom.', 'The bee drinks nectar and carries pollen from flower to flower.') },
          { id: 'stem', x: 200, y: 268, name: B('Stingel', 'Stem'), info: B('Dra water en kos na die blom.', 'Carries water and food to the flower.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Wat word van een blom na ŉ ander gedra by bestuiwing?', 'What is carried from one flower to another in pollination?'], ['Stuifmeel', 'Pollen'], [['Nektar', 'Nectar'], ['Blomblare', 'Petals'], ['Wortels', 'Roots']], ['Stuifmeel is die poeier wat saadvorming moontlik maak.', 'Pollen is the powder that makes seed-making possible.']),
    k(1, ['Watter deel van ŉ plant maak sade?', 'Which part of a plant makes seeds?'], ['Die blom', 'The flower'], [['Die wortel', 'The root'], ['Die blare', 'The leaves'], ['Die stam', 'The trunk']], ['Sade word in die blom gemaak.', 'Seeds are made in the flower.'], 'blossom'),
    k(1, ['Wat word van die vrugbeginsel ná bestuiwing?', 'What does the ovary become after pollination?'], ['ŉ Vrug', 'A fruit'], [['ŉ Wortel', 'A root'], ['ŉ Doring', 'A thorn'], ['ŉ Knop', 'A bud']], ['Die vrugbeginsel swel en word die vrug.', 'The ovary swells and becomes the fruit.']),
    k(1, ['Watter dier dra gewoonlik stuifmeel van blom na blom?', 'Which animal usually carries pollen from flower to flower?'], ['ŉ Heuningby', 'A honeybee'], [['ŉ Erdwurm', 'An earthworm'], ['ŉ Krap', 'A crab'], ['ŉ Bergskilpad', 'A mountain tortoise']], ['Bye besoek blomme vir nektar en dra stuifmeel.', 'Bees visit flowers for nectar and carry pollen.'], 'honeybee'),
    k(2, ['Waarom het blomme wat deur bye bestuif word, helder blomblare en nektar?', 'Why do flowers pollinated by bees have bright petals and nectar?'], ['Om bye te lok wat stuifmeel dra', 'To attract bees that carry pollen'], [['Om die plant swaarder te maak teen die wind', 'To make the plant heavier against the wind'], ['Om water vir droë tye te bêre', 'To store water for the dry times'], ['Om te waarsku dat die vrug giftig is', 'To warn that the fruit is poisonous']], ['Die insek kry kos en die blom kry bestuiwing.', 'The insect gets food and the flower gets pollinated.']),
    k(2, ['Watter voëls bestuif die rooi, buisvormige blomme van aalwyne?', 'Which birds pollinate the red, tube-shaped flowers of aloes?'], ['Suikerbekkies met lang, geboë bekke', 'Sunbirds with long, curved beaks'], [['Uile wat snags jag', 'Owls that hunt at night'], ['Arende wat hoog bo die oop veld sweef', 'Eagles that soar high above the open veld'], ['Hoenders wat grond krap', 'Hens that scratch the ground']], ['Die lang bek pas by die buisvormige blom.', 'The long beak fits the tube-shaped flower.']),
    k(2, ['Wat dra die stuifmeel van gras en mielies?', 'What carries the pollen of grass and maize?'], ['Die wind wat oor die veld waai', 'The wind blowing across the field'], [['Suikerbekkies met lang bekke', 'Sunbirds with long beaks'], ['Bye wat nektar insamel', 'Bees collecting nectar'], ['Skoenlappers wat in die middag by die blomme kom', 'Butterflies that visit the flowers around noon']], ['Gras en mielies is windbestuif.', 'Grass and maize are wind-pollinated.']),
    k(2, ['Wat gebeur met die blomblare ná bestuiwing?', 'What happens to the petals after pollination?'], ['Hulle val af terwyl die vrug begin groei', 'They fall off while the fruit starts to grow'], [['Hulle word die sade van die plant', 'They become the seeds of the plant'], ['Hulle sak in die grond in en word stadig nuwe wortels', 'They sink into the soil and slowly become new roots'], ['Hulle word groter en bedek die vrug', 'They grow larger and cover the fruit']], ['Die blomblare het hul werk gedoen.', 'The petals have done their job.']),
    k(2, ['Hoe lyk blomme wat deur die wind bestuif word gewoonlik?', 'What do wind-pollinated flowers usually look like?'], ['Klein en eenvoudig, sonder nektar', 'Small and plain, without any nectar'], [['Groot en helder, vol soet nektar', 'Big and bright, full of sweet nectar'], ['Groot met ŉ sterk geur vir nagmotte', 'Large with a strong scent for night moths'], ['Onder die grond verskuil', 'Hidden underground, out of sight']], ['Hulle het geen insekte of voëls nodig nie.', 'They need no insects or birds.']),
    k(2, ['Wat beskerm ŉ vrug?', 'What does a fruit protect?'], ['Die sade binne-in', 'The seeds inside it'], [['Die nektar van die blom', 'The nectar of the flower'], ['Die blomblare van die plant', 'The petals of the plant'], ['Die wortels onder die grond', 'The roots under the ground']], ['Die vrug omhul die sade.', 'The fruit surrounds the seeds.']),
    k(3, ['Waarom moet sade ver van die ouerplant versprei word?', 'Why must seeds be dispersed far from the parent plant?'], ['Sodat saailinge nie met die ouer om lig en water kompeteer nie', 'So seedlings do not compete with the parent for light and water'], [['Sodat die sade meer skaduwee en minder water kry', 'So that the seeds get more shade and less water'], ['Sodat geen dier die sade ooit kan vind nie', 'So that no animal can ever find the seeds'], ['Sodat die ouerplant al sy sade veilig bymekaar op een plek kan hou', 'So that the parent plant can keep all its seeds safely together in one place']], ['Naby die ouer is daar min plek vir ŉ jong plant.', 'Close to the parent there is little room for a young plant.']),
    k(3, ['ŉ Saad het klein haakies. Hoe word dit waarskynlik versprei?', 'A seed has tiny hooks. How is it most likely dispersed?'], ['Dit hou aan ŉ dier se pels vas', 'It clings to animal fur'], [['Dit word deur die wind weggewaai', 'It is blown away by the wind'], ['Dit dryf op ŉ rivier weg', 'It floats away on a river'], ['Dit spring uit ŉ droë peul', 'It springs out of a dry pod']], ['Haakies is vir vashou gemaak.', 'Hooks are made for holding on.']),
    k(3, ['ŉ Klapperdop spoel ver weg aan wal. Hoe is dit versprei?', 'A coconut washes ashore far away. How was it dispersed?'], ['Deur water', 'By water'], [['Deur wind', 'By wind'], ['Deur ŉ dier se pels', 'By an animal’s fur'], ['Deur ŉ bars-peul', 'By a bursting pod']], ['Klappers dryf in seewater.', 'Coconuts float in sea water.'], 'coconut'),
    k(3, ['Olifante eet maroelas en laat die sade in hul mis val. Watter manier van verspreiding is dit?', 'Elephants eat marulas and drop the seeds in their dung. Which kind of dispersal is this?'], ['Deur diere wat die vrug eet', 'By animals that eat the fruit'], [['Deur die wind wat die vrug wegwaai', 'By the wind blowing the fruit away'], ['Deur water wat die vrug wegspoel', 'By water washing the fruit away'], ['Deur bars-peule wat oopspring', 'By pods that burst open']], ['Die olifant dra die saad ver in sy maag.', 'The elephant carries the seed far inside its stomach.'], 'elephant'),
    k(3, ['ŉ Droë boontjiepeul draai skielik en gooi die sade weg. Watter manier is dit?', 'A dry bean pod suddenly twists and flings its seeds out. Which kind of dispersal is this?'], ['Die peul bars oop', 'The pod bursts open'], [['Die wind dra die sade', 'The wind carries the seeds'], ['ŉ Dier dra die sade', 'An animal carries the seeds'], ['Water spoel die sade weg', 'Water washes the seeds away']], ['Die peul droog en bars met krag.', 'The pod dries and bursts with force.']),
    k(3, ['Perdeblomsaad het ŉ sambreeltjie van haartjies. Waarom is dit nuttig?', 'A dandelion seed has a parachute of fine hairs. Why is this useful?'], ['Die wind kan dit ver dra', 'The wind can carry it a long way'], [['Dit hou die saad nat in droë tye', 'It keeps the seed wet in dry times'], ['Dit hou aan ŉ dier se pels vas', 'It clings to the fur of an animal'], ['Dit maak die saad swaarder om te sink', 'It makes the seed heavier so it sinks']], ['ŉ Ligte saad met ŉ sambreeltjie sweef in die lug.', 'A light seed with a parachute floats on the air.']),
    k(4, ['ŉ Boer spuit al die bye op sy appelplaas dood. Wat sal waarskynlik gebeur?', 'A farmer kills all the bees on his apple farm. What will probably happen?'], ['Minder blomme word bestuif, so minder appels groei', 'Fewer flowers are pollinated, so fewer apples grow'], [['Die appels word groter en soeter as ooit tevore', 'The apples grow bigger and sweeter than they ever did before'], ['Die bome maak appels sonder blomme', 'The trees make apples without flowers'], ['Die appels se sade verander in wortels', 'The apples’ seeds turn into roots']], ['Appelblomme het insekte nodig vir bestuiwing.', 'Apple blossoms need insects for pollination.'], 'red-apple'),
    k(4, ['ŉ Week lank is daar geen wind nie. Watter gewas ly die meeste?', 'There is no wind for a whole week. Which crop suffers most?'], ['Mielies, wat deur wind bestuif word', 'Maize, which is pollinated by wind'], [['Appelbome, wat deur bye bestuif word', 'Apple trees, which are pollinated by bees'], ['Aalwyne, wat deur voëls bestuif word', 'Aloes, which are pollinated by birds'], ['Gewasse wat nie blom nie', 'Crops that do not flower']], ['Sonder wind kom die stuifmeel nie by die stempels nie.', 'Without wind the pollen does not reach the stigmas.']),
    k(4, ['ŉ Plant het rooi, buisvormige blomme met baie nektar en feitlik geen geur nie. Watter bestuiwer pas die beste?', 'A plant has red, tube-shaped flowers with lots of nectar and almost no scent. Which pollinator fits best?'], ['ŉ Suikerbekkie', 'A sunbird'], [['ŉ Motte wat snags vlieg', 'A moth that flies at night'], ['Die wind', 'The wind'], ['ŉ Erdwurm', 'An earthworm']], ['Voëls sien rooi goed en ruik min.', 'Birds see red well and smell little.']),
    k(4, ['Waarom het baie vrugboorde sappige, soet vrugte?', 'Why do many fruit trees make juicy, sweet fruits?'], ['Diere eet die vrug en versprei die sade', 'Animals eat the fruit and spread the seeds'], [['Die vrug hou die blare nat gedurende die droë seisoen', 'The fruit keeps the leaves wet during the dry season'], ['Die vrug trek die wind aan', 'The fruit attracts the wind'], ['Die vrug maak die wortels groter', 'The fruit makes the roots bigger']], ['Die soet vleis is ŉ beloning vir die dier.', 'The sweet flesh is a reward for the animal.']),
    k(4, ['Plant A het ligte, vlerkagtige sade. Plant B het swaar sade in soet vrugte. Watter een hang meer van diere af?', 'Plant A has light, winged seeds. Plant B has heavy seeds in sweet fruits. Which depends more on animals?'], ['Plant B', 'Plant B'], [['Plant A', 'Plant A'], ['Albei ewe veel', 'Both equally'], ['Nie een nie, want sade beweeg nooit nie', 'Neither one, because seeds never move']], ['Swaar sade in soet vrugte word deur diere versprei.', 'Heavy seeds in sweet fruits are spread by animals.']),
    k(5, ['Watter een is ŉ vrug in die plantkundige sin?', 'Which of these is a fruit in the botanical sense?'], ['ŉ Tamatie', 'A tomato'], [['ŉ Geelwortel', 'A carrot'], ['Spinasieblare', 'Spinach leaves'], ['ŉ Seldery-stingel', 'A celery stalk']], ['ŉ Tamatie het sade binne-in en groei uit die blom.', 'A tomato has seeds inside and grows from the flower.'], 'tomato'),
    k(5, ['ŉ Tuinier kweek ŉ pampoenplant in ŉ toe kweekhuis sonder insekte. Dit maak baie blomme maar geen pampoene nie. Wat is die beste verduideliking?', 'A gardener grows a pumpkin plant in a closed greenhouse with no insects. It makes many flowers but no pumpkins. What is the best explanation?'], ['Die blomme is nie bestuif nie, want geen insekte het stuifmeel gedra nie', 'The flowers were not pollinated, as no insects carried pollen'], [['Die blomme het te veel water en te min lig in die glas gekry', 'The flowers got too much water and too little light inside the glass'], ['Die sade is te ver versprei', 'The seeds were dispersed too far'], ['Die blomblare was die verkeerde kleur', 'The petals were the wrong colour']], ['Sonder bestuiwing word daar geen vrugte nie; die tuinier kan self met ŉ kwassie bestuif.', 'Without pollination no fruit forms; the gardener can pollinate by hand with a brush.']),
    k(5, ['Waarom is dit ŉ voordeel vir plante as sade op baie verskillende maniere versprei word?', 'Why is it an advantage for plants that seeds are dispersed in many different ways?'], ['Sommige sade kom altyd by nuwe plekke, ongeag die weer of diere', 'Some seeds always reach new places, whatever the weather or animals'], [['Dit maak elke saad swaarder en veiliger, sodat dit naby die ouerplant kan bly', 'It makes every seed heavier and safer, so it can stay close to the parent plant'], ['Dit keer dat diere die sade ooit sal eet', 'It stops animals from ever eating the seeds'], ['Dit laat die sade sonder water groei', 'It lets the seeds grow without water']], ['Verskillende maniere vergroot die kans dat ŉ saad ŉ goeie plek vind.', 'Different ways increase the chance that a seed finds a good place.']),
  ],
};

// ───────────────── Unit 33: food chains of South African habitats ─────────────────

const SEA = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<circle cx="352" cy="38" r="20" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<g stroke="#f5c542" stroke-width="3" stroke-linecap="round"><path d="M352 6v8M352 62v8M320 38h8M376 38h8M329 15l6 6M375 15l-6 6"/></g>
<rect x="0" y="108" width="400" height="192" fill="#9ed3ef" stroke="#333" stroke-width="2"/>
<path d="M0 112 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#6ab0d8" stroke-width="3"/>
<g fill="#7cc576" stroke="#3e8e41" stroke-width="1.5"><circle cx="34" cy="198" r="5"/><circle cx="48" cy="190" r="5"/><circle cx="62" cy="202" r="5"/><circle cx="44" cy="212" r="5"/><circle cx="58" cy="216" r="5"/><circle cx="28" cy="210" r="5"/><circle cx="70" cy="190" r="5"/><circle cx="52" cy="204" r="5"/></g>
<path d="M118 172 l-16 -10 v20z" fill="#cfd8e3" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="140" cy="172" rx="26" ry="11" fill="#cfd8e3" stroke="#333" stroke-width="2.5"/>
<circle cx="154" cy="169" r="2.5" fill="#333"/><path d="M130 166 q8 4 14 0" fill="none" stroke="#9aa7b5" stroke-width="2"/>
<ellipse cx="250" cy="152" rx="36" ry="17" fill="#8b8f98" stroke="#333" stroke-width="2.5"/>
<circle cx="286" cy="140" r="12" fill="#8b8f98" stroke="#333" stroke-width="2.5"/>
<circle cx="290" cy="137" r="2.4" fill="#fff" stroke="#333" stroke-width="1"/><circle cx="296" cy="142" r="2.4" fill="#333"/>
<path d="M232 164 C228 180 240 184 248 172Z" fill="#7a7e87" stroke="#333" stroke-width="2"/>
<path d="M214 150 C200 150 196 160 204 164 C210 156 216 154 220 154Z" fill="#7a7e87" stroke="#333" stroke-width="2"/>
<path d="M292 143 l12 -3M292 146 l12 2" stroke="#333" stroke-width="1.5"/>
<path d="M292 238 l-24 -16 v32z" fill="#7d8da1" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="330" cy="238" rx="42" ry="15" fill="#7d8da1" stroke="#333" stroke-width="2.5"/>
<path d="M322 226 l12 -26 l14 26z" fill="#7d8da1" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="362" cy="234" r="2.6" fill="#333"/><path d="M356 244 q10 4 20 -2" fill="none" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="3" stroke-linecap="round" fill="none"><path d="M78 200 L98 190"/><path d="M168 168 L206 156"/><path d="M262 172 L304 210"/></g>
<g fill="#333"><polygon points="110,183 101,187 104,193"/><polygon points="216,152 205,150 207,160"/><polygon points="314,216 304,214 310,205"/></g>`;

const U33: Unit = {
  id: 'body-food-chains-sa',
  title: B('Voedselkettings van Suid-Afrika se habitatte', 'Food chains of South African habitats'),
  blurb: B('Van gras tot luiperd en van alge tot haai: bou kettings met Suid-Afrikaanse diere.', 'From grass to leopard and from algae to shark: build chains with South African animals.'),
  pic: 'leopard',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Food chains (ordering plants and animals in food chains of up to four organisms)' },
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Food chains (herbivores, carnivores and omnivores)' },
    { grade: 4, term: 3, subject: NST, topic: 'Energy and Change: Energy and energy transfer (energy from the Sun through plants to animals)' },
  ],
  pages: [
    {
      title: B('Hoe jy ŉ kettings lees', 'How to read a chain'),
      text: B(
        'ŉ Voedselketting wys wie wie eet. Dit begin altyd by ŉ plant, die produsent, want net plante kan kos maak met sonlig. Dan volg die plantvreter (herbivoor), en dan ŉ dier wat daardie dier eet (karnivoor). ŉ Dier wat albei eet, is ŉ omnivoor.\n\nDie pyl wys die rigting van die energie: van die kos na die eter. Dus: gras → rooibok → luiperd beteken die rooibok eet die gras en die luiperd eet die rooibok.',
        'A food chain shows who eats whom. It always starts with a plant, the producer, because only plants can make food using sunlight. Next comes the plant-eater (herbivore), then an animal that eats that animal (carnivore). An animal that eats both is an omnivore.\n\nThe arrow shows the direction of the energy: from the food to the eater. So grass → impala → leopard means the impala eats the grass and the leopard eats the impala.',
      ),
      pic: 'leopard',
    },
    {
      title: B('Savanne en berge', 'Savanna and mountains'),
      text: B(
        'In die Kruger: gras → rooibok → luiperd. Die gras vang die son se energie, die rooibok eet die gras en die luiperd eet die rooibok.\n\nBobbejane is omnivore. Hulle eet vrugte en wortels, maar ook insekte en klein diere: maroela-vrugte → bobbejaan → luiperd.\n\nOp berge leef klipdassies van blare en gras. Die swartarend jag hulle byna net: plantblare → klipdassie → swartarend. Die ketting het altyd net drie of vier skakels.',
        'In Kruger: grass → impala → leopard. The grass catches the Sun’s energy, the impala eats the grass and the leopard eats the impala.\n\nBaboons are omnivores. They eat fruit and roots, but also insects and small animals: marula fruit → baboon → leopard.\n\nOn mountains rock hyraxes (dassies) live on leaves and grass. The Verreaux’s (black) eagle hunts them almost only: leaves → rock hyrax → Verreaux’s eagle. A chain usually has only three or four links.',
      ),
      pic: 'zebra',
    },
    {
      title: B('Die see en die vlei', 'The sea and the wetland'),
      text: B(
        'In die see is die produsente baie klein plantagtige alge (fitoplankton). Hulle drywe naby die oppervlak waar daar lig is. Ketting: alge → sardien → Kaapse pelsrob → groot wit haai. Dit het vier skakels.\n\nIn ŉ vlei of dam: alge → paddavissie → vis → reier. Elke skakel kry net ŉ deel van die energie van die een voor dit, daarom is daar baie meer alge as reiers.',
        'In the sea the producers are very small plant-like algae (phytoplankton). They float near the surface where there is light. Chain: algae → sardine → Cape fur seal → great white shark. That has four links.\n\nIn a wetland or dam: algae → tadpole → fish → heron. Each link gets only part of the energy of the one before it, which is why there are many more algae than herons.',
      ),
      pic: 'fish',
      fun: B('Die kleinste produsente in die see maak byna die helfte van al die suurstof wat ons inasem.', 'The tiniest producers in the sea make nearly half of all the oxygen we breathe.'),
    },
    {
      title: B('Wat as ŉ skakel verdwyn?', 'What if a link disappears?'),
      text: B(
        'As een skakel verdwyn, voel die ander dit. As al die sardiens uit die see verdwyn, het die pelsrobbe minder kos. As al die luiperds verdwyn, kan die rooibokke eers meer word en die gras kaal vreet, tot daar nie kos vir hulle is nie.\n\nOm ŉ kettings reg te skryf: begin by die plant, sit pyle van kos na eter en kontroleer dat elke dier werklik die vorige een eet.',
        'If one link disappears, the others feel it. If all the sardines vanish from the sea, the fur seals have less food. If all the leopards disappear, the impala may first increase and eat the grass bare, until there is no food for them.\n\nTo write a chain correctly: start with the plant, put arrows from food to eater, and check that each animal really eats the one before.',
      ),
      pic: 'deer',
    },
    {
      title: B('Die seeketting in ŉ prent', 'The sea chain in a picture'),
      text: B(
        'Volg die pyle van die alge tot by die haai. Tik op die kolletjies en sê by elke een: produsent, plantvreter of karnivoor?',
        'Follow the arrows from the algae to the shark. Tap the dots and say for each one: producer, plant-eater or carnivore?',
      ),
      diagram: {
        svg: SEA,
        parts: [
          { id: 'sun', x: 352, y: 38, name: B('Die son', 'The Sun'), info: B('Die bron van die energie vir die hele ketting.', 'The source of the energy for the whole chain.') },
          { id: 'algae', x: 50, y: 204, name: B('Alge (produsent)', 'Algae (producer)'), info: B('Klein plantagtige organismes wat met sonlig kos maak.', 'Tiny plant-like living things that make food using sunlight.') },
          { id: 'arrow', x: 92, y: 194, name: B('Pyl', 'Arrow'), info: B('Wys die rigting van die energie: van die alge na die sardien wat dit eet.', 'Shows the direction of the energy: from the algae to the sardine that eats them.') },
          { id: 'sardine', x: 140, y: 172, name: B('Sardien (eerste verbruiker)', 'Sardine (first consumer)'), info: B('Eet die alge en die klein diertjies. Dit is ŉ plantvreter by hierdie ketting.', 'Eats the algae. It is the plant-eater in this chain.') },
          { id: 'seal', x: 250, y: 152, name: B('Kaapse pelsrob (karnivoor)', 'Cape fur seal (carnivore)'), info: B('Eet sardiens en ander visse.', 'Eats sardines and other fish.') },
          { id: 'shark', x: 330, y: 238, name: B('Groot wit haai (karnivoor)', 'Great white shark (carnivore)'), info: B('Jag pelsrobbe. Dit is die laaste skakel van die ketting.', 'Hunts fur seals. It is the last link of the chain.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Wat wys die pyle in ŉ voedselketting?', 'What do the arrows in a food chain show?'], ['Watter kant die energie op gaan: van die kos na die eter', 'Which way energy goes: from the food to the eater'], [['Watter dier in die ketting die grootste en sterkste van almal is', 'Which animal in the chain is the biggest and strongest one'], ['Waar elke dier snags slaap', 'Where each animal sleeps at night'], ['Hoe ver elke dier in ŉ dag loop', 'How far each animal walks in a day']], ['Die pyl wys wie die energie kry.', 'The arrow shows who receives the energy.']),
    k(1, ['Watter lewende ding is altyd die eerste skakel in ŉ voedselketting?', 'Which living thing is always the first link in a food chain?'], ['ŉ Groen plant', 'A green plant'], [['ŉ Plantvreter', 'A plant-eater'], ['ŉ Vleisvreter', 'A meat-eater'], ['ŉ Roofdier', 'A predator']], ['Net plante maak self kos met sonlig.', 'Only plants make their own food with sunlight.']),
    k(1, ['In gras → rooibok → luiperd, wat is die produsent?', 'In grass → impala → leopard, which is the producer?'], ['Die gras', 'The grass'], [['Die rooibok', 'The impala'], ['Die luiperd', 'The leopard'], ['Die son', 'The Sun']], ['Die gras maak self kos.', 'The grass makes its own food.']),
    k(1, ['Watter dier eet net plante?', 'Which animal eats only plants?'], ['ŉ Sebra', 'A zebra'], [['ŉ Leeu', 'A lion'], ['ŉ Luiperd', 'A leopard'], ['ŉ Jagluiperd', 'A cheetah']], ['ŉ Sebra is ŉ plantvreter (herbivoor).', 'A zebra is a plant-eater (herbivore).'], 'zebra'),
    k(2, ['In gras → springbok → jagluiperd, wat is die springbok?', 'In grass → springbok → cheetah, what is the springbok?'], ['ŉ Plantvreter', 'A herbivore'], [['ŉ Vleisvreter', 'A carnivore'], ['ŉ Produsent', 'A producer'], ['ŉ Omnivoor', 'An omnivore']], ['Die springbok eet gras en word self geëet.', 'The springbok eats grass and is eaten itself.']),
    k(2, ['Wat is die bron van energie vir elke voedselketting?', 'What is the source of energy for every food chain?'], ['Die son', 'The Sun'], [['Die grond', 'The soil'], ['Die wind', 'The wind'], ['Die maan', 'The Moon']], ['Plante gebruik sonlig om kos te maak.', 'Plants use sunlight to make food.']),
    k(2, ['ŉ Dier wat plante én diere eet, heet ŉ …', 'An animal that eats both plants and animals is called an …'], ['omnivoor', 'omnivore'], [['herbivoor', 'herbivore'], ['karnivoor', 'carnivore'], ['produsent', 'producer']], ['Omni beteken alles. ŉ Bobbejaan is ŉ omnivoor.', 'Omni means all. A baboon is an omnivore.'], 'monkey-face'),
    k(2, ['Watter ketting is reg geskryf?', 'Which chain is written correctly?'], ['gras → sebra → leeu', 'grass → zebra → lion'], [['leeu → sebra → gras', 'lion → zebra → grass'], ['sebra → gras → leeu', 'zebra → grass → lion'], ['gras → leeu → sebra', 'grass → lion → zebra']], ['Begin by die plant en volg die pyle van kos na eter.', 'Start with the plant and follow the arrows from food to eater.']),
    k(2, ['Watter ketting kom in die see voor?', 'Which chain occurs in the sea?'], ['alge → sardien → Kaapse pelsrob', 'algae → sardine → Cape fur seal'], [['Kaapse pelsrob → sardien → alge', 'Cape fur seal → sardine → algae'], ['alge → pelsrob → sardien', 'algae → fur seal → sardine'], ['sardien → alge → pelsrob', 'sardine → algae → fur seal']], ['Die alge is die produsente; die ander eet daarna.', 'The algae are the producers; the others eat after them.']),
    k(2, ['Hoeveel organismes is daar in gras → sprinkaan → padda → slang?', 'How many organisms are there in grass → locust → frog → snake?'], ['Vier', 'Four'], [['Drie', 'Three'], ['Vyf', 'Five'], ['Ses', 'Six']], ['Tel die diere en plante, nie die pyle nie.', 'Count the animals and plants, not the arrows.']),
    k(3, ['Watter ketting beskryf ŉ klipdassie en ŉ swartarend?', 'Which chain describes a rock hyrax and a Verreaux’s eagle?'], ['blare → klipdassie → swartarend', 'leaves → rock hyrax → Verreaux’s eagle'], [['blare → swartarend → klipdassie', 'leaves → Verreaux’s eagle → rock hyrax'], ['klipdassie → blare → swartarend', 'rock hyrax → leaves → Verreaux’s eagle'], ['swartarend → klipdassie → blare', 'Verreaux’s eagle → rock hyrax → leaves']], ['Die arend eet die dassie, en die dassie eet blare.', 'The eagle eats the hyrax, and the hyrax eats leaves.']),
    k(3, ['In alge → paddavissie → vis → reier, watter is verbruikers?', 'In algae → tadpole → fish → heron, which are the consumers?'], ['Die paddavissie, die vis en die reier', 'The tadpole, the fish and the heron'], [['Die alge, die paddavissie en die groot vis', 'The algae, the tadpole and the big fish'], ['Net die alge en die reier', 'Only the algae and the heron'], ['Net die reier', 'Only the heron']], ['Verbruikers eet ander organismes; die alge maak self kos.', 'Consumers eat other organisms; the algae make their own food.']),
    k(3, ['Wat beteken die pyl in paddavissie → vis?', 'What does the arrow in tadpole → fish mean?'], ['Die vis eet die paddavissie', 'The fish eats the tadpole'], [['Die paddavissie eet die vis', 'The tadpole eats the fish'], ['Die paddavissie word ŉ vis', 'The tadpole turns into a fish'], ['Die vis en paddavissie speel saam', 'The fish and tadpole play together']], ['Die pyl wys van die gevreetde na die eter.', 'The arrow points from the eaten to the eater.']),
    k(3, ['Hoekom is ŉ bobbejaan ŉ omnivoor?', 'Why is a baboon an omnivore?'], ['Dit eet plante en vrugte sowel as insekte', 'It eats plants and fruit as well as insects'], [['Dit eet net die blare van bome', 'It eats only the leaves of trees'], ['Dit eet net ander groot diere', 'It eats only other large animals'], ['Dit eet net die kos wat mense by piekniekplekke weggooi', 'It eats only the food that people throw away at picnic sites']], ['Omnivore eet albei soorte kos.', 'Omnivores eat both kinds of food.'], 'monkey-face'),
    k(3, ['In alge → sardien → pelsrob → groot wit haai, watter is die laaste skakel?', 'In algae → sardine → fur seal → great white shark, which is the last link?'], ['Die groot wit haai', 'The great white shark'], [['Die mikroskopiese alge', 'The microscopic algae'], ['Die klein silwer sardien', 'The small silver sardine'], ['Die Kaapse pelsrob', 'The Cape fur seal']], ['Die haai het geen jagter in hierdie ketting nie.', 'The shark has no hunter in this chain.']),
    k(3, ['Waarom is daar baie meer gras as luiperds?', 'Why is there much more grass than leopards?'], ['Elke skakel kry net ŉ klein deel van die vorige een se energie', 'Each link gets only a small part of the energy before it'], [['Gras groei baie vinniger as luiperds omdat luiperds dit elke dag eet', 'Grass grows much faster than leopards because leopards eat it'], ['Luiperds hou nie van gras nie', 'Leopards do not like grass'], ['Die son skyn net op gras', 'The Sun shines only on grass']], ['Die meeste energie word gebruik om te leef en gaan nie aan nie.', 'Most of the energy is used for living and is not passed on.']),
    k(4, ['As al die sardiens uit die see verdwyn, wat sal waarskynlik met die pelsrobbe gebeur?', 'If all the sardines disappeared from the sea, what would probably happen to the fur seals?'], ['Hulle het minder kos en sal verhonger of wegtrek', 'They would have less food and would starve or leave'], [['Hulle sal meer sardiens eet', 'They would eat more sardines'], ['Hulle sal baie meer alge in plaas van vis begin eet', 'They would start eating a lot more algae instead of fish'], ['Niks sal verander nie', 'Nothing would change at all']], ['Die pelsrob hang van sy kos af.', 'The seal depends on its food.']),
    k(4, ['As al die luiperds uit ŉ savanne verwyder word, wat gebeur eers met die rooibokke?', 'If all the leopards were removed from a savanna, what would first happen to the impala?'], ['Hulle word meer en eet dalk die gras kaal', 'They increase and may eat the grass bare'], [['Hulle word minder, want hulle mis die luiperds', 'They decrease because they miss the leopards'], ['Hulle begin vleis eet', 'They start eating meat'], ['Hulle verander in luiperds', 'They turn into leopards']], ['Sonder jagters groei die prooi-getalle.', 'Without hunters the numbers of prey grow.'], 'leopard'),
    k(4, ['Lerato teken rooibok → gras. Wat is die fout?', 'Lerato draws impala → grass. What is the mistake?'], ['Die pyl moet van gras na rooibok wys', 'The arrow should point from grass to impala'], [['Die gras moet ŉ dier wees', 'The grass must be an animal'], ['Die rooibok eet geen gras nie', 'The impala does not eat grass'], ['Daar moet drie pyle wees, een vir elke dier in die ketting', 'There must be three arrows, one for each animal in the chain']], ['Die pyl volg die energie: van die plant na die eter.', 'The arrow follows the energy: from the plant to the eater.']),
    k(4, ['Watter een kan die eerste skakel in ŉ voedselketting wees?', 'Which one could be the first link in a food chain?'], ['ŉ Maroela-boom', 'A marula tree'], [['ŉ Dooie sebra', 'A dead zebra'], ['ŉ Luiperd', 'A leopard'], ['ŉ Klip in die rivier', 'A stone in the river']], ['Net plante begin ŉ ketting.', 'Only plants start a chain.'], 'deciduous-tree'),
    k(4, ['Watter stelling oor energie in ŉ ketting is waar?', 'Which statement about energy in a chain is true?'], ['Dit begin by die son en gaan van plant na eter', 'It starts with the Sun and passes from plant to eater'], [['Dit begin by die luiperd en gaan heeltemal terug na die gras', 'It starts with the leopard and goes all the way back to the grass'], ['Dit word meer by elke skakel', 'It grows larger at every link'], ['Dit begin by die grond en gaan na die son', 'It starts in the soil and goes to the Sun']], ['Energie gaan met kos van een organisme na die volgende.', 'Energy moves with food from one organism to the next.']),
    k(5, ['In gras → sprinkaan → padda → slang, hoeveel vleisvreters is daar?', 'In grass → locust → frog → snake, how many carnivores are there?'], ['Twee', 'Two'], [['Een', 'One'], ['Drie', 'Three'], ['Vier', 'Four']], ['Die padda en die slang eet diere; die sprinkaan eet gras.', 'The frog and the snake eat animals; the locust eats grass.'], 'frog'),
    k(5, ['In ŉ dam vergiftig besoedeling al die alge. Watter groep word eerste geraak?', 'In a dam, pollution kills all the algae. Which group is affected first?'], ['Die paddavissies, want hul kos verdwyn', 'The tadpoles, because their food disappears'], [['Die reiers, want hulle eet geen alge nie', 'The herons, because they eat no algae'], ['Die vis, want die paddavissies word meer', 'The fish, because the tadpoles increase'], ['Geen een nie, want alge is nie belangrik nie', 'None of them, because algae are not important']], ['Elke diere-skakel hang van die een voor dit af.', 'Each animal link depends on the one before it.']),
    k(5, ['ŉ Voedselketting wys net vier skakels, maar baie diere eet meer as een soort kos. Wat wys ŉ voedselweb beter as ŉ ketting?', 'A food chain shows only four links, but many animals eat more than one kind of food. What does a food web show better than a chain?'], ['Hoe baie kettings saam verbind is', 'How many chains are joined together'], [['Hoe groot elke dier teenoor die ander is', 'How big each animal is compared with the others'], ['Waar elke dier slaap', 'Where each animal sleeps'], ['Hoe vinnig elke dier loop', 'How fast each animal runs']], ['ŉ Web is baie kettings wat saam verbind is.', 'A web is many chains joined together.']),
  ],
};

// ───────────────── Unit 34: starch and stored food ─────────────────

const DISHES = `
<rect x="0" y="0" width="400" height="300" fill="#f4efe6"/>
<g stroke="#333" stroke-width="2.5" fill="#fff"><circle cx="76" cy="84" r="52"/><circle cx="200" cy="84" r="52"/><circle cx="324" cy="84" r="52"/><circle cx="76" cy="212" r="52"/><circle cx="200" cy="212" r="52"/><circle cx="324" cy="212" r="52"/></g>
<g fill="#22184f" stroke="#0f0a2e" stroke-width="1.5"><ellipse cx="58" cy="76" rx="9" ry="4" transform="rotate(20 58 76)"/><ellipse cx="78" cy="68" rx="9" ry="4" transform="rotate(-30 78 68)"/><ellipse cx="92" cy="86" rx="9" ry="4" transform="rotate(10 92 86)"/><ellipse cx="66" cy="94" rx="9" ry="4" transform="rotate(-10 66 94)"/><ellipse cx="82" cy="102" rx="9" ry="4" transform="rotate(30 82 102)"/><ellipse cx="54" cy="92" rx="8" ry="4" transform="rotate(40 54 92)"/></g>
<rect x="170" y="58" width="60" height="52" rx="12" fill="#2a2062" stroke="#0f0a2e" stroke-width="2"/>
<path d="M178 70 q10 -6 20 0 M206 68 q10 -6 18 0 M180 96 q10 5 20 0" fill="none" stroke="#4b3c9a" stroke-width="2"/>
<ellipse cx="324" cy="84" rx="34" ry="26" fill="#2b1f66" stroke="#0f0a2e" stroke-width="2"/>
<path d="M300 78 q10 -6 18 0 M322 96 q10 4 18 -2" fill="none" stroke="#4b3c9a" stroke-width="2"/>
<ellipse cx="76" cy="212" rx="32" ry="22" fill="#f2c36b" stroke="#a46a12" stroke-width="2"/>
<ellipse cx="68" cy="206" rx="10" ry="6" fill="#f8dd9a"/>
<path d="M168 236 L232 236 L208 186Z" fill="#e8a233" stroke="#a46a12" stroke-width="2" stroke-linejoin="round"/>
<g fill="#f5c76a"><circle cx="206" cy="218" r="3.5"/><circle cx="216" cy="228" r="3"/></g>
<circle cx="324" cy="212" r="30" fill="#e0902a" stroke="#a46a12" stroke-width="2"/>
<ellipse cx="314" cy="202" rx="9" ry="5" fill="#f6c46f" opacity="0.8"/>`;

const U34: Unit = {
  id: 'body-starch-stored-food',
  title: B('Stysel: kos wat plante bêre', 'Starch: food that plants store'),
  blurb: B('Glukose, stysel en die jodiumtoets: watter kos het stysel?', 'Glucose, starch and the iodine test: which foods contain starch?'),
  pic: 'potato',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Photosynthesis (glucose changed to starch and stored in leaves, stems, roots, fruit and seeds)' },
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Photosynthesis (iodine test for starch in foods)' },
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Photosynthesis (plant foods often contain starch, animal foods do not)' },
  ],
  pages: [
    {
      title: B('Van glukose tot stysel', 'From glucose to starch'),
      text: B(
        'In die blare maak fotosintese glukose, ŉ soet suiker. Die plant gebruik van die glukose dadelik vir energie en groei.\n\nDie res word in stysel verander. Stysel is ŉ wit, nie-soet stof wat nie maklik in water oplos nie, en dit is ŉ goeie plek om kos te bêre. Plante bêre stysel vir ŉ slegte tyd, vir winter, droogte of die volgende seisoen. Glukose is soet en los op in water; stysel is nie soet nie.',
        'In the leaves photosynthesis makes glucose, a sweet sugar. The plant uses some of the glucose at once for energy and growth.\n\nThe rest is changed into starch. Starch is a white, not-sweet substance that does not dissolve easily in water, and it is a good way to store food. Plants store starch for a bad time: for winter, drought or the next season. Glucose is sweet and dissolves in water; starch is not sweet.',
      ),
      pic: 'sunflower',
    },
    {
      title: B('Waar plante stysel bêre', 'Where plants store starch'),
      text: B(
        'Stysel word in verskillende dele van plante bêre:\n• blare (tydelik, oor dag en nag);\n• stingels, soos aartappels, wat ondergrondse stingelknolle is;\n• wortels, soos patats en kassawe;\n• vrugte, soos ŉ groen piesang;\n• sade, soos mielies, rys, bone en koring.\n\nSade bêre stysel sodat die jong plantjie energie het om te groei voordat dit blare het om self kos te maak. Dit is ook waarom ons mielies en ryst eet: dit is ryk aan energie.',
        'Starch is stored in different parts of plants:\n• leaves (temporarily, from day to night);\n• stems, such as potatoes, which are underground stem tubers;\n• roots, such as sweet potatoes and cassava;\n• fruits, such as a green banana;\n• seeds, such as maize, rice, beans and wheat.\n\nSeeds store starch so that the young plant has energy to grow before it has leaves to make its own food. That is also why we eat maize and rice: they are rich in energy.',
      ),
      pic: 'potato',
      fun: B('Pap, brood en rys kry hul energie almal van stysel wat plante in hul sade en wortels gebêre het.', 'Pap, bread and rice all get their energy from starch that plants stored in their seeds and roots.'),
    },
    {
      title: B('Die jodiumtoets', 'The iodine test'),
      text: B(
        'Jy kan toets of kos stysel bevat. Jodiumoplossing is oranje-bruin. As jy ŉ druppel op stysel laat val, word dit blou-swart. As daar geen stysel is nie, bly dit oranje-bruin.\n\nGekookte rys, meel, aartappel en brood word blou-swart. Kookolie, gekookte eier en kaas bly oranje-bruin. Plantkos bevat dikwels stysel; dierekos gewoonlik nie.\n\nVeiligheid: jodium is giftig. Moet nooit kos proe wat jodium daarop gehad het nie, en moet jou hande daarna was.',
        'You can test whether food contains starch. Iodine solution is orange-brown. When you drop it on starch, it turns blue-black. If there is no starch, it stays orange-brown.\n\nCooked rice, flour, potato and bread turn blue-black. Cooking oil, cooked egg and cheese stay orange-brown. Plant foods often contain starch; animal foods usually do not.\n\nSafety: iodine is poisonous. Never taste food that has had iodine on it, and wash your hands afterwards.',
      ),
      pic: 'cooked-rice',
    },
    {
      title: B('Die toetsborde', 'The test plates'),
      text: B(
        'Ses kossoorte is op borde met jodium getoets. Kyk na die kleure. Tik op die kolletjies en besluit: stysel of geen stysel?',
        'Six foods were tested with iodine on plates. Look at the colours. Tap the dots and decide: starch or no starch?',
      ),
      diagram: {
        svg: DISHES,
        parts: [
          { id: 'rice', x: 76, y: 84, name: B('Gekookte rys', 'Cooked rice'), info: B('Blou-swart: dit bevat stysel. Rys is ŉ saad.', 'Blue-black: it contains starch. Rice is a seed.') },
          { id: 'bread', x: 200, y: 84, name: B('Brood', 'Bread'), info: B('Blou-swart: dit bevat stysel van die koringmeel.', 'Blue-black: it contains starch from the wheat flour.') },
          { id: 'potato', x: 324, y: 84, name: B('Aartappel', 'Potato'), info: B('Blou-swart: ŉ aartappel is ŉ stingelknol vol stysel.', 'Blue-black: a potato is a stem tuber full of starch.') },
          { id: 'egg', x: 76, y: 212, name: B('Gekookte eierwit', 'Cooked egg white'), info: B('Oranje-bruin: geen stysel nie. Eier is dierekos.', 'Orange-brown: no starch. Egg is an animal food.') },
          { id: 'cheese', x: 200, y: 212, name: B('Kaas', 'Cheese'), info: B('Oranje-bruin: geen stysel nie. Kaas kom van melk.', 'Orange-brown: no starch. Cheese comes from milk.') },
          { id: 'oil', x: 324, y: 212, name: B('Kookolie', 'Cooking oil'), info: B('Oranje-bruin: geen stysel nie. Olie kan van plante kom (sonneblom), maar dit is nie stysel nie.', 'Orange-brown: no starch. Oil can come from plants (sunflower), but it is not starch.') },
        ],
      },
    },
    {
      title: B('Van sonlig tot jou bord', 'From sunlight to your plate'),
      text: B(
        'Die energie in pap kom uit die son. Sonlig val op die mielieblare, fotosintese maak glukose, die plant verander dit in stysel en bêre dit in die mieliekorrels. Ons maal die korrels tot meel, kook pap en eet dit. Ons spysverteringstelsel breek die stysel weer af in glukose, wat die liggaam vir energie gebruik.\n\nSo is die son die oorsprong van byna al die energie in ons kos.',
        'The energy in pap comes from the Sun. Sunlight falls on the maize leaves, photosynthesis makes glucose, the plant changes it into starch and stores it in the maize kernels. We grind the kernels into meal, cook pap and eat it. Our digestive system breaks the starch down into glucose again, which the body uses for energy.\n\nSo the Sun is the source of nearly all the energy in our food.',
      ),
      pic: 'ear-of-corn',
    },
  ],
  asks: [
    k(1, ['Watter soet suiker word deur fotosintese gemaak?', 'Which sweet sugar is made by photosynthesis?'], ['Glukose', 'Glucose'], [['Stysel', 'Starch'], ['Blaargroen', 'Chlorophyll'], ['Suurstof', 'Oxygen']], ['Glukose is die eerste kos wat die plant maak.', 'Glucose is the first food the plant makes.']),
    k(1, ['Watter kleur word jodium as daar stysel is?', 'What colour does iodine turn when starch is present?'], ['Blou-swart', 'Blue-black'], [['Helder groen', 'Bright green'], ['Helderpienk', 'Bright pink'], ['Kleurloos', 'Colourless']], ['Dit is die toets vir stysel.', 'This is the test for starch.']),
    k(1, ['Wat is die gebêrde kos in plante?', 'What is the stored food in plants called?'], ['Stysel', 'Starch'], [['Glukose', 'Glucose'], ['Chlorofil', 'Chlorophyll'], ['Nektar', 'Nectar']], ['Plante verander ekstra glukose in stysel.', 'Plants change extra glucose into starch.']),
    k(1, ['Watter kos bevat baie stysel?', 'Which food contains a lot of starch?'], ['Pap van mielie-meel', 'Pap made of maize meal'], [['Kookolie uit ŉ bottel', 'Cooking oil from a bottle'], ['Gekookte eierwit', 'Cooked egg white'], ['ŉ Stukkie kaas', 'A piece of cheese']], ['Mielies is ŉ saad vol stysel.', 'Maize is a seed full of starch.']),
    k(2, ['Watter kleur bly jodium as daar geen stysel is nie?', 'What colour does iodine stay when there is no starch?'], ['Oranje-bruin', 'Orange-brown'], [['Diep blou-swart', 'Deep blue-black'], ['Helderpienk', 'Bright pink'], ['Wit', 'White']], ['Jodium verander net by stysel.', 'Iodine only changes colour with starch.']),
    k(2, ['Watter deel van ŉ aartappelplant bêre stysel?', 'Which part of the potato plant stores the starch?'], ['Die ondergrondse stingel', 'The underground stem'], [['Die blom bo die grond in die son', 'The flower above the ground in the sun'], ['Die blaar se rand', 'The edge of the leaf'], ['Die haarfyn wortel', 'The hair-thin root']], ['ŉ Aartappel is ŉ stingelknol.', 'A potato is a stem tuber.'], 'potato'),
    k(2, ['Waarom bêre sade stysel?', 'Why do seeds store starch?'], ['Die plantjie het energie om te groei voor dit blare het', 'The young plant has energy to grow before it has leaves'], [['Die saad kan soet smaak sodat hongerige diere dit sal wil eet', 'The seed can taste sweet so that animals will want to eat it'], ['Die saad word swaarder om te val', 'The seed gets heavier so that it falls'], ['Die saad kan ŉ bietjie lig maak', 'The seed can make a little light']], ['Die saailing leef eers van die bergde kos.', 'The seedling lives on the stored food at first.'], 'seedling'),
    k(2, ['Watter kos word blou-swart met jodium?', 'Which food turns blue-black with iodine?'], ['Gekookte rys', 'Cooked rice'], [['Kookolie', 'Cooking oil'], ['Kaas', 'Cheese'], ['Gekookte eier', 'Cooked egg']], ['Rys is ŉ saad vol stysel.', 'Rice is a seed full of starch.'], 'cooked-rice'),
    k(2, ['Watter een is soet en los in water op: glukose of stysel?', 'Which is sweet and dissolves in water: glucose or starch?'], ['Glukose', 'Glucose'], [['Stysel', 'Starch'], ['Albei ewe veel', 'Both equally'], ['Nie een nie', 'Neither one']], ['Stysel is nie soet nie en los swak op.', 'Starch is not sweet and dissolves poorly.']),
    k(2, ['Waar maak ŉ plant glukose?', 'Where does a plant make glucose?'], ['In die blare', 'In the leaves'], [['In die wortels onder die grond', 'In the roots under the soil'], ['In die saadjies', 'In the seeds'], ['In die grond', 'In the soil']], ['Fotosintese gebeur hoofsaaklik in die blare.', 'Photosynthesis mostly happens in the leaves.']),
    k(3, ['Kaas bly oranje-bruin met jodium. Wat wys dit?', 'Cheese stays orange-brown with iodine. What does this show?'], ['Kaas bevat geen stysel nie', 'Cheese contains no starch'], [['Kaas bevat baie stysel', 'Cheese contains a lot of starch'], ['Jodium werk nie op kos nie', 'Iodine does not work on food'], ['Kaas is nog nie gekook nie', 'Cheese has not been cooked yet']], ['Dierekos het gewoonlik geen stysel nie.', 'Animal foods usually have no starch.']),
    k(3, ['Waarom moet jy nooit kos proe wat jodium daarop gehad het nie?', 'Why must you never taste food that has had iodine on it?'], ['Jodium is giftig', 'Iodine is poisonous'], [['Dit maak die kos te soet', 'It makes the food too sweet'], ['Dit verander die kos in sout', 'It turns the food into salt'], ['Dit gee jou tandpyn', 'It gives you toothache']], ['Veiligheid is deel van elke eksperiment.', 'Safety is part of every experiment.']),
    k(3, ['Patats is “bergwortels”. Wat bêre hulle?', 'Sweet potatoes are “storage roots”. What do they store?'], ['Stysel', 'Starch'], [['Chlorofil', 'Chlorophyll'], ['Suurstof', 'Oxygen'], ['Sade', 'Seeds']], ['Wortels kan stysel as kos bêre.', 'Roots can store starch as food.']),
    k(3, ['Watter kos het waarskynlik GEEN stysel nie?', 'Which food probably has NO starch?'], ['ŉ Stuk gebraaide vis', 'A piece of fried fish'], [['ŉ Snytjie brood', 'A slice of bread'], ['ŉ Gekookte aartappel', 'A boiled potato'], ['ŉ Groot bord mielie-pap met sous', 'A big plate of maize pap with gravy']], ['Dierekos het selde stysel.', 'Animal foods seldom have starch.']),
    k(3, ['Watter stelling oor glukose en stysel is reg?', 'Which statement about glucose and starch is correct?'], ['Die plant maak eers glukose en stoor die ekstra as stysel', 'The plant first makes glucose and stores the extra as starch'], [['Die plant maak eers stysel en verander die ekstra in glukose om te bêre', 'The plant first makes starch, and changes the extra into glucose to store it'], ['Plante maak net stysel en nooit glukose nie', 'Plants make only starch and never glucose'], ['Glukose en stysel is dieselfde stof', 'Glucose and starch are the same substance']], ['Glukose kom eerste, daarna stysel.', 'Glucose comes first, then starch.']),
    k(3, ['Watter twee plantdele bêre dikwels stysel?', 'Which two plant parts often store starch?'], ['Sade en wortels', 'Seeds and roots'], [['Blomblare en doringe', 'Petals and thorns'], ['Nektar en stuifmeel', 'Nectar and pollen'], ['Bas en haartjies', 'Bark and hairs']], ['Sade en wortels is bekende bergplekke.', 'Seeds and roots are well-known stores.']),
    k(4, ['Brood, gekookte eier, rys en kaas word met jodium getoets. Watter twee word blou-swart?', 'Bread, boiled egg, rice and cheese are tested with iodine. Which two turn blue-black?'], ['Brood en rys', 'Bread and rice'], [['Eier en kaas', 'Egg and cheese'], ['Brood en kaas', 'Bread and cheese'], ['Rys en eier', 'Rice and egg']], ['Brood (koring) en rys is plantsade met stysel.', 'Bread (wheat) and rice are plant seeds with starch.']),
    k(4, ['In ŉ mielieland by oestyd, waar is die meeste stysel gebêre?', 'In a maize field at harvest time, where is most of the starch stored?'], ['In die korrels op die kolwe', 'In the kernels on the cobs'], [['In die blomme langs die pad', 'In the flowers beside the road'], ['Net in die wortelhaartjies', 'In the root hairs only'], ['In die water onder die grond', 'In the water under the ground']], ['Die korrels is die sade met die kosvoorraad.', 'The kernels are the seeds with the food supply.'], 'ear-of-corn'),
    k(4, ['ŉ Leerder toets kookolie en dit bly oranje-bruin. Kan sy besluit dat olie nie van plante kom nie?', 'A learner tests cooking oil and it stays orange-brown. Can she decide that oil does not come from plants?'], ['Nee: olie kan van plante kom, maar dit bevat geen stysel nie', 'No: oil can come from plants, but it has no starch'], [['Ja: alles wat van ŉ plant kom, moet altyd baie stysel in hom bevat', 'Yes: everything that comes from a plant must contain a lot of starch'], ['Ja: jodium toets vir plante', 'Yes: iodine tests for plants'], ['Nee: olie bevat baie stysel', 'No: oil contains a lot of starch']], ['Die toets wys net of daar stysel is, nie of kos plantaardig is nie.', 'The test shows only whether starch is present, not whether food is plant-based.']),
    k(4, ['Waarom oes boere aartappels eers wanneer die blare begin afsterf?', 'Why do farmers harvest potatoes only when the leaves start to die back?'], ['Die knolle het die stysel gebêre wat die blare gemaak het', 'The tubers have stored the starch the leaves made'], [['Die blare begin dan nuwe stysel diep onder in die grond maak', 'The leaves then start making new starch deep in the soil'], ['Die knolle moet eers ŉ week lank in die son droog word', 'The tubers must first dry out in the sun'], ['Aartappels groei net as hul blare dood is', 'Potatoes grow only when their leaves are dead']], ['Die blare stuur glukose na die knolle, wat dit as stysel bêre.', 'The leaves send glucose to the tubers, which store it as starch.']),
    k(4, ['Watter volgorde van energie is reg?', 'Which order of energy is correct?'], ['sonlig → glukose in die blaar → stysel in die korrel → kos vir ons', 'sunlight → glucose in the leaf → starch in the kernel → food for us'], [['stysel in die korrel → sonlig → glukose → kos vir ons', 'starch in the kernel → sunlight → glucose → food for us'], ['kos vir ons → stysel in die korrel → glukose in die blaar → sonlig weer', 'food for us → starch in the kernel → glucose in the leaf → sunlight again'], ['glukose → kos vir ons → sonlig → stysel', 'glucose → food for us → sunlight → starch']], ['Die energie begin by die son.', 'The energy starts with the Sun.']),
    k(5, ['ŉ Blaar wat twee dae in die donker was, bevat geen stysel nie. Dieselfde blaar ŉ dag in die lig bevat wel. Wat is die gevolgtrekking?', 'A leaf kept in the dark for two days has no starch. The same leaf after a day in the light does. What is the conclusion?'], ['Die blaar het lig nodig om stysel te maak', 'The leaf needs light to make starch'], [['Blare maak stysel net in die donker van die nag', 'Leaves make starch only in the dark of night'], ['Stysel kom uit die wortels in die donker', 'Starch comes from the roots in the dark'], ['Jodium maak stysel in die lig', 'Iodine makes starch in the light']], ['Sonder lig kan fotosintese nie plaasvind nie.', 'Without light photosynthesis cannot take place.']),
    k(5, ['ŉ Leerder bedek die helfte van ŉ blaar ŉ dag lank met swart papier en toets dit. Die bedekte helfte bly oranje, die ander word blou-swart. Waarom?', 'A learner covers half a leaf with black paper for a day and tests it. The covered half stays orange, the other turns blue-black. Why?'], ['Net die onbedekte helfte het lig gekry om stysel te maak', 'Only the uncovered half got light to make starch'], [['Die bedekte helfte het te veel water van die papier gekry', 'The covered half got too much water from the paper'], ['Die papier het die stysel opgesuig', 'The paper soaked up the starch'], ['Die onbedekte helfte het geen blaargroen gehad nie', 'The uncovered half had no chlorophyll']], ['Dieselfde blaar, ander lig: so ŉ regverdige toets.', 'The same leaf, different light: a fair test.']),
    k(5, ['Waarom word mielies en aartappels in groot hoeveelhede verbou as bron van energie, eerder as blaarslaai?', 'Why are maize and potatoes grown in large amounts as sources of energy, rather than lettuce?'], ['Hulle bêre baie stysel, maar blaarslaai is meestal water', 'They store a lot of starch, but lettuce is mostly water'], [['Slaai bevat meer stysel as mielies, maar is moeilik om te kweek', 'Lettuce contains more starch than maize does, but is hard to grow'], ['Mielies en aartappels maak nooit glukose nie', 'Maize and potatoes never make glucose'], ['Slaai het geen sonlig nodig nie', 'Lettuce needs no sunlight']], ['Stysel-ryke kos gee baie energie.', 'Starch-rich food gives a lot of energy.']),
  ],
};

export const UNITS_BODY31: Unit[] = [U32, U33, U34];
