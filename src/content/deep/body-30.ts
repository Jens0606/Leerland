// Deep course "body" (Life and living), coverage units 29–31: the seven life processes in detail, the skeletons of
// vertebrates compared, and the groups of invertebrates (CAPS Gr 4 T1 and Gr 5 T1, Life and Living).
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

// ───────────────── Unit 29: the seven life processes in detail ─────────────────

const GARDEN = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<circle cx="352" cy="38" r="20" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<g stroke="#f5c542" stroke-width="3" stroke-linecap="round"><path d="M352 6v8M352 62v8M320 38h8M376 38h8M329 15l6 6M369 55l6 6M375 15l-6 6M335 55l-6 6"/></g>
<rect x="0" y="198" width="400" height="102" fill="#dcb98c" stroke="#333" stroke-width="2"/>
<rect x="0" y="190" width="400" height="14" fill="#8fcf72" stroke="#333" stroke-width="2"/>
<g fill="none" stroke="#7a5230" stroke-width="3.5" stroke-linecap="round"><path d="M70 204 C66 232 58 252 46 282"/><path d="M70 214 C84 232 92 252 98 276"/><path d="M68 226 C54 236 42 244 32 250"/><path d="M69 232 C78 244 80 256 78 272"/></g>
<path d="M70 192 V96" stroke="#333" stroke-width="9" stroke-linecap="round"/><path d="M70 192 V96" stroke="#5fbf63" stroke-width="5" stroke-linecap="round"/>
<path d="M70 160 C46 164 30 152 24 134 C46 134 64 142 70 160Z" fill="#5fbf63" stroke="#333" stroke-width="2"/>
<path d="M70 140 C92 142 108 130 112 114 C92 114 76 122 70 140Z" fill="#5fbf63" stroke="#333" stroke-width="2"/>
<g fill="#ffd54a" stroke="#333" stroke-width="2"><circle cx="70" cy="56" r="11"/><circle cx="70" cy="86" r="11"/><circle cx="52" cy="62" r="11"/><circle cx="88" cy="62" r="11"/><circle cx="52" cy="80" r="11"/><circle cx="88" cy="80" r="11"/><circle cx="55" cy="70" r="11"/><circle cx="85" cy="70" r="11"/></g>
<circle cx="70" cy="71" r="14" fill="#8b5a2b" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2"><ellipse cx="170" cy="182" rx="20" ry="11" fill="#e3b27a"/><circle cx="196" cy="174" r="10" fill="#e3b27a"/><path d="M200 164 C208 160 210 172 204 176Z" fill="#b97d3f"/><rect x="156" y="188" width="6" height="14" fill="#e3b27a"/><rect x="176" y="188" width="6" height="14" fill="#e3b27a"/></g>
<circle cx="200" cy="172" r="1.8" fill="#333"/><circle cx="205" cy="178" r="2" fill="#333"/>
<g stroke="#333" stroke-width="2"><ellipse cx="262" cy="164" rx="44" ry="22" fill="#d9a066"/><rect x="226" y="176" width="9" height="30" rx="3" fill="#d9a066"/><rect x="242" y="178" width="9" height="28" rx="3" fill="#c48a52"/><rect x="278" y="178" width="9" height="28" rx="3" fill="#c48a52"/><rect x="292" y="176" width="9" height="30" rx="3" fill="#d9a066"/><circle cx="302" cy="140" r="20" fill="#d9a066"/><ellipse cx="320" cy="148" rx="12" ry="9" fill="#e8bd8a"/><path d="M292 126 C282 118 276 138 286 150Z" fill="#8d5a2b"/><path d="M220 156 C206 144 204 130 208 122" fill="none" stroke-width="5"/></g>
<circle cx="307" cy="136" r="2.6" fill="#333"/><circle cx="330" cy="145" r="3.4" fill="#333"/>
<path d="M340 187 h34 l-5 14 h-24z" fill="#7aa6d9" stroke="#333" stroke-width="2"/>
<ellipse cx="357" cy="186" rx="17" ry="5" fill="#b5651d" stroke="#333" stroke-width="2"/>`;

const U29: Unit = {
  id: 'body-seven-life-processes',
  title: B('Die sewe lewensprosesse van naderby', 'The seven life processes up close'),
  blurb: B('Plante en diere doen dieselfde sewe werke, maar op verskillende maniere.', 'Plants and animals do the same seven jobs, but in different ways.'),
  pic: 'sunflower',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: NST, topic: 'Life and Living: Living and non-living things (the seven life processes)' },
    { grade: 4, term: 1, subject: NST, topic: 'Life and Living: Living and non-living things (non-living things cannot do all seven)' },
  ],
  pages: [
    {
      title: B('Sewe werke van elke lewende ding', 'Seven jobs of every living thing'),
      text: B(
        'Elke plant en elke dier doen sewe werke. Ons noem dit die lewensprosesse: voeding, groei, voortplanting, asemhaling, uitskeiding, sintuie en beweging.\n\nŉ Ding is net lewend as dit al sewe kan doen. ŉ Klip kan nie een daarvan doen nie. ŉ Motor beweeg en gebruik petrol, maar dit kan nie groei, sintuie gebruik of kleintjies kry nie. Daarom is ŉ motor nie lewend nie.',
        'Every plant and every animal does seven jobs. We call them the life processes: nutrition, growth, reproduction, breathing, excretion, senses and movement.\n\nA thing is only alive if it can do all seven. A stone cannot do even one. A car moves and uses petrol, but it cannot grow, use senses or have young. That is why a car is not alive.',
      ),
      pic: 'seedling',
      fun: B('Selfs ŉ boom wat jou nie sien nie, “weet” wanneer dit lente is en begin nuwe blare maak!', 'Even a tree that cannot see you “knows” when spring has come and starts making new leaves!'),
    },
    {
      title: B('Voeding, groei en voortplanting', 'Nutrition, growth and reproduction'),
      text: B(
        'Voeding is om kos te kry. Diere eet plante of ander diere. Plante eet nie: hulle maak hul eie kos in hul blare met sonlig, water en lug.\n\nGroei beteken groter en swaarder word: ŉ saailing word ŉ boom, ŉ kalfie word ŉ koei.\n\nVoortplanting is om kleintjies van dieselfde soort te kry. ŉ Bokmoeder kry ŉ lammetjie. ŉ Boontjieplant maak peule met nuwe sade.',
        'Nutrition means getting food. Animals eat plants or other animals. Plants do not eat: they make their own food in their leaves using sunlight, water and air.\n\nGrowth means getting bigger and heavier: a seedling becomes a tree, a calf becomes a cow.\n\nReproduction means making young of the same kind. A buck has a lamb. A bean plant makes pods with new seeds.',
      ),
      pic: 'cut-of-meat',
    },
    {
      title: B('Asemhaling en uitskeiding', 'Breathing and excretion'),
      text: B(
        'Asemhaling is om gas met die lug of water uit te ruil. Mense, bokke en voëls haal met longe asem. ŉ Vis gebruik kiewe om suurstof uit water te haal. ŉ Erdwurm haal deur sy vel asem. Plante neem lug in deur piepkleine gaatjies in die blare.\n\nUitskeiding is om afval van die liggaam te verwyder: deur te sweet, urine te maak en koolstofdioksied uit te asem. Plante gee oortollige suurstof en waterdamp af.',
        'Breathing means exchanging gases with the air or water. People, buck and birds breathe with lungs. A fish uses gills to take oxygen from the water. An earthworm breathes through its skin. Plants take in air through tiny holes in their leaves.\n\nExcretion means getting rid of waste made by the body: by sweating, passing urine and breathing out carbon dioxide. Plants give off extra oxygen and water vapour.',
      ),
      pic: 'fish',
      fun: B('Insekte het geen longe nie. Hulle haal asem deur klein gaatjies langs die sy van hul lyf.', 'Insects have no lungs. They breathe through tiny holes along the sides of their bodies.'),
    },
    {
      title: B('Sintuie en beweging, ook by plante', 'Senses and movement, in plants too'),
      text: B(
        'Sintuie laat ŉ lewende ding sy omgewing opmerk en daarop reageer. ŉ Hond ruik ŉ been. ŉ Plant op ŉ vensterbank buig na die lig. Die “raak-my-nie”-plant (Mimosa) vou sy blaartjies toe as jy dit aanraak.\n\nBeweging: diere beweeg hul hele liggaam. Plante beweeg gewoonlik net dele, en stadig. Namakwalandse madeliefies maak oop in die sonskyn en toe wanneer dit bewolk is. Wortels groei na onder en stingels na bo.',
        'Senses let a living thing notice its surroundings and react. A dog smells a bone. A plant on a windowsill bends towards the light. The “touch-me-not” plant (Mimosa) folds its leaflets when you touch it.\n\nMovement: animals move their whole bodies. Plants usually move only parts, and slowly. Namaqualand daisies open in the sunshine and close when it is cloudy. Roots grow down and stems grow up.',
      ),
      pic: 'dog-face',
    },
    {
      title: B('Wie doen wat in die tuin?', 'Who does what in the garden?'),
      text: B(
        'Kyk na die tuin. Tik op die kolletjies en vra jouself: watter lewensproses sien ek hier? Soms is dit meer as een.',
        'Look at the garden. Tap the dots and ask yourself: which life process do I see here? Sometimes it is more than one.',
      ),
      diagram: {
        svg: GARDEN,
        parts: [
          { id: 'flower', x: 70, y: 71, name: B('Blom wat na die son draai', 'Flower facing the Sun'), info: B('Beweging en sintuie: die blom merk die lig op en beweeg daarna toe.', 'Movement and senses: the flower notices the light and moves towards it.') },
          { id: 'leaf', x: 92, y: 128, name: B('Blaar', 'Leaf'), info: B('Voeding, asemhaling en uitskeiding: die blaar maak kos en ruil gasse deur klein gaatjies uit.', 'Nutrition, breathing and excretion: the leaf makes food and exchanges gases through tiny holes.') },
          { id: 'roots', x: 52, y: 262, name: B('Wortels', 'Roots'), info: B('Voeding: wortels suig water en minerale uit die grond op.', 'Nutrition: roots take up water and minerals from the soil.') },
          { id: 'sun', x: 352, y: 38, name: B('Die son', 'The Sun'), info: B('Die energiebron: plante gebruik sonlig om kos te maak.', 'The energy source: plants use sunlight to make food.') },
          { id: 'puppy', x: 170, y: 182, name: B('Hondjie', 'Puppy'), info: B('Voortplanting en groei: die hond het ŉ kleintjie gekry, en dit sal groot word.', 'Reproduction and growth: the dog had a puppy, and it will grow big.') },
          { id: 'nose', x: 330, y: 145, name: B('Hond se neus', 'Dog’s nose'), info: B('Sintuie: die neus ruik die kos.', 'Senses: the nose smells the food.') },
          { id: 'bowl', x: 357, y: 190, name: B('Kossie', 'Food bowl'), info: B('Voeding: diere moet kos eet om energie te kry.', 'Nutrition: animals must eat food to get energy.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Hoeveel lewensprosesse doen alle lewende dinge?', 'How many life processes do all living things carry out?'], ['Sewe', 'Seven'], [['Vyf', 'Five'], ['Nege', 'Nine'], ['Dertien', 'Thirteen']], ['Voeding, groei, voortplanting, asemhaling, uitskeiding, sintuie en beweging.', 'Nutrition, growth, reproduction, breathing, excretion, senses and movement.']),
    k(1, ['ŉ Hond ruik ŉ been. Watter lewensproses is dit?', 'A dog smells a bone. Which life process is this?'], ['Sintuie', 'Senses'], [['Voeding', 'Nutrition'], ['Groei', 'Growth'], ['Uitskeiding', 'Excretion']], ['Ruik is ŉ sintuig: die hond merk iets in sy omgewing op.', 'Smelling is a sense: the dog notices something in its surroundings.'], 'dog-face'),
    k(1, ['ŉ Saailing word elke week langer. Watter lewensproses is dit?', 'A seedling becomes taller every week. Which life process is this?'], ['Groei', 'Growth'], [['Voortplanting', 'Reproduction'], ['Uitskeiding', 'Excretion'], ['Asemhaling', 'Breathing']], ['Groei is om groter en swaarder te word.', 'Growth means getting bigger and heavier.'], 'seedling'),
    k(1, ['Watter lewensproses beteken om kleintjies van dieselfde soort te kry?', 'Which life process means making young of the same kind?'], ['Voortplanting', 'Reproduction'], [['Groei', 'Growth'], ['Beweging', 'Movement'], ['Sintuie', 'Senses']], ['Ouers maak nuwe lewende dinge soos hulleself.', 'Parents make new living things like themselves.']),
    k(2, ['Hoe heet dit as ŉ lewende ding afval uit sy liggaam verwyder?', 'What is it called when a living thing gets rid of waste from its body?'], ['Uitskeiding', 'Excretion'], [['Voortplanting', 'Reproduction'], ['Groei', 'Growth'], ['Beweging', 'Movement']], ['Sweet en urine maak is voorbeelde van uitskeiding.', 'Sweating and passing urine are examples of excretion.']),
    k(2, ['Waarmee haal ŉ vis suurstof uit die water?', 'What does a fish use to take oxygen from the water?'], ['Kiewe', 'Gills'], [['Longe', 'Lungs'], ['Skubbe', 'Scales'], ['Vinne', 'Fins']], ['Kiewe haal opgeloste suurstof uit die water.', 'Gills take dissolved oxygen out of the water.'], 'fish'),
    k(2, ['Hoe haal ŉ erdwurm asem?', 'How does an earthworm breathe?'], ['Deur sy vel', 'Through its skin'], [['Met longe in sy kop', 'With lungs in its head'], ['Met kiewe soos ŉ vis', 'With gills like a fish'], ['Net deur sy mond', 'Only through its mouth']], ['ŉ Erdwurm se vel is vogtig, en gasse gaan daardeur.', 'An earthworm’s skin is moist and gases pass through it.'], 'worm'),
    k(2, ['Watter een is NIE een van die sewe lewensprosesse nie?', 'Which one is NOT one of the seven life processes?'], ['Brand', 'Burning'], [['Uitskeiding', 'Excretion'], ['Sintuie', 'Senses'], ['Voortplanting', 'Reproduction']], ['Brand is ŉ verandering van materiaal, nie ŉ lewensproses nie.', 'Burning is a change of material, not a life process.']),
    k(2, ['Hoe kry ŉ groen plant kos?', 'How does a green plant get its food?'], ['Dit maak kos in sy blare met sonlig, water en lug', 'It makes food in its leaves using sunlight, water and air'], [['Sy wortels eet die grond en die dooie blare rondom dit', 'Its roots eat the soil and the dead leaves around it'], ['Dit trek klaargemaakte kos met sy wortels uit die grond en stoor dit', 'It pulls ready-made food from the soil with its roots and stores it'], ['Plante het nie kos nodig nie, want hulle is nie diere nie', 'Plants do not need food because they are not animals']], ['Die son gee energie, nie kos nie. Die blare maak die kos.', 'The Sun gives energy, not food. The leaves make the food.']),
    k(2, ['Watter plant vou sy blaartjies toe as jy dit aanraak?', 'Which plant folds its leaflets when you touch it?'], ['Die raak-my-nie (Mimosa)', 'The touch-me-not (Mimosa)'], [['Die sonblom met sy groot geel kop', 'The sunflower with its big yellow head'], ['Die kaktus met sy skerp dorings', 'The cactus with its sharp spines'], ['Die gras op die grasperk', 'The grass on the lawn']], ['Die Mimosa voel die aanraking en reageer daarop.', 'The Mimosa feels the touch and reacts to it.'], 'herb'),
    k(3, ['Waarom is ŉ motor nie lewend nie, al beweeg dit en gebruik dit petrol?', 'Why is a car not alive, even though it moves and uses petrol?'], ['Dit kan nie al sewe lewensprosesse doen nie', 'It cannot do all seven life processes'], [['Dit is van metaal, plastiek en rubber gemaak', 'It is made of metal, plastic and rubber'], ['Dit kan glad nie ŉ geluid maak nie', 'It cannot make any noise at all'], ['Dit is groter as die meeste diere', 'It is bigger than most of the animals']], ['ŉ Motor groei nie, kry nie kleintjies nie en het geen sintuie nie.', 'A car does not grow, have young or have senses.']),
    k(3, ['ŉ Plant op ŉ vensterbank buig na die lig. Watter proses het dit laat opmerk waar die lig is?', 'A plant on a windowsill bends towards the light. Which process let it notice where the light is?'], ['Sintuie', 'Senses'], [['Voeding', 'Nutrition'], ['Uitskeiding', 'Excretion'], ['Voortplanting', 'Reproduction']], ['Die plant voel die lig en reageer daarop deur te buig.', 'The plant detects the light and reacts by bending.']),
    k(3, ['Sweet, urine maak en koolstofdioksied uitasem is voorbeelde van watter proses?', 'Sweating, passing urine and breathing out carbon dioxide are examples of which process?'], ['Uitskeiding', 'Excretion'], [['Voeding', 'Nutrition'], ['Voortplanting', 'Reproduction'], ['Sintuie', 'Senses']], ['Al drie verwyder afval uit die liggaam.', 'All three remove waste from the body.']),
    k(3, ['ŉ Springbokmoeder kry ŉ lammetjie en ŉ boontjieplant maak peule met sade. Albei is voorbeelde van …', 'A springbok mother has a lamb and a bean plant makes pods with seeds. Both are examples of …'], ['voortplanting', 'reproduction'], [['groei', 'growth'], ['uitskeiding', 'excretion'], ['voeding', 'nutrition']], ['Nuwe lewende dinge van dieselfde soort ontstaan.', 'New living things of the same kind come into being.']),
    k(3, ['Sonder watter proses kan ŉ lewende ding nie die energie en boumateriaal vir groei kry nie?', 'Without which process can a living thing not get the energy and building material it needs to grow?'], ['Voeding', 'Nutrition'], [['Voortplanting', 'Reproduction'], ['Uitskeiding', 'Excretion'], ['Sintuie', 'Senses']], ['Kos gee energie en materiaal om te groei.', 'Food gives energy and material for growing.']),
    k(3, ['Watter stelling oor beweging is korrek?', 'Which statement about movement is correct?'], ['Plante beweeg ook, maar stadig en net in dele', 'Plants move too, but slowly and only in parts'], [['Net diere kan beweeg, want hulle het spiere', 'Only animals can move, because they have muscles'], ['Plante beweeg nooit, want hulle is in die grond vas', 'Plants never move because they are fixed in the soil'], ['Alles wat beweeg, is lewend, ook riviere en motors', 'Everything that moves is alive, including rivers and cars']], ['Blomme maak oop en toe en wortels groei na onder. ŉ Rivier beweeg ook, maar leef nie.', 'Flowers open and close and roots grow down. A river moves too, but is not alive.']),
    k(3, ['Drie van hierdie diere haal met longe asem. Watter een NIE?', 'Three of these animals breathe with lungs. Which one does NOT?'], ['ŉ Kob (vis)', 'A kob (fish)'], [['ŉ Springbok', 'A springbok'], ['ŉ Swartarend', 'A black eagle'], ['ŉ Bergskilpad', 'A leopard tortoise']], ['ŉ Vis het kiewe, nie longe nie.', 'A fish has gills, not lungs.'], 'fish'),
    k(4, ['Droë boontjies in ŉ pakkie doen amper niks. Waarom word hulle tog lewend genoem?', 'Dry beans in a packet do almost nothing. Why are they still called alive?'], ['Hulle rus en kan ontkiem met water en warmte', 'They are resting and can germinate with water and warmth'], [['Hulle was eens lewend, soos dooie hout of droë blare', 'They were once alive, just like dead wood or dry leaves'], ['Hulle is van plantmateriaal gemaak, wat altyd lewend is', 'They are made of plant material, which is always alive'], ['Hulle word eers lewend die dag as iemand hulle koop en plant', 'They only become alive on the day somebody buys and plants them']], ['ŉ Saad leef, maar rus tot die regte toestande kom.', 'A seed is alive but rests until the right conditions arrive.'], 'seedling'),
    k(4, ['Soutkristalle in ŉ soutpan word oor weke groter. Waarom is hulle nie lewend nie?', 'Salt crystals in a salt pan grow bigger over weeks. Why are they not alive?'], ['Hulle kan nie die ander ses lewensprosesse doen nie', 'They cannot do the other six life processes'], [['Groei is glad nie een van die sewe lewensprosesse nie', 'Growth is not one of the seven life processes at all'], ['Hulle is veels te klein om lewend te wees', 'They are much too small to be alive'], ['Hulle kan net binne-in water groei', 'They can only grow inside water']], ['Kristalle eet nie, asem nie, kry nie kleintjies nie en voel niks.', 'Crystals do not eat, breathe, have young or sense anything.']),
    k(4, ['In helder dagliglig neem ŉ groen blaar hoofsaaklik … in en gee … af.', 'In bright daylight a green leaf mainly takes in … and gives off …'], ['koolstofdioksied; suurstof', 'carbon dioxide; oxygen'], [['suurstof; koolstofdioksied', 'oxygen; carbon dioxide'], ['stikstof; suurstof', 'nitrogen; oxygen'], ['water; stikstof', 'water; nitrogen']], ['Fotosintese gebruik koolstofdioksied en maak suurstof.', 'Photosynthesis uses carbon dioxide and makes oxygen.']),
    k(4, ['ŉ Leerder sê: “Vuur is lewend, want dit beweeg, word groter en gee rook af.” Watter antwoord wys die fout?', 'A learner says: “Fire is alive because it moves, grows and gives off smoke.” Which reply shows the mistake?'], ['Vuur doen nie al sewe nie; dit kry byvoorbeeld nie kleintjies nie', 'Fire cannot do all seven; it cannot have young, for example'], [['Vuur is nie lewend nie, want dit is warm en het geen eie kleur of vorm nie', 'Fire is not alive because it is hot and has no colour or shape of its own'], ['Vuur is lewend, want dit het hout nodig, net soos diere kos', 'Fire is alive because it needs wood, just like animals need food'], ['Vuur is nie lewend nie, want dit het geen kleur nie', 'Fire is not alive because it has no colour']], ['Beweeg en groei is nie genoeg nie: ŉ lewende ding doen al sewe.', 'Moving and growing are not enough: a living thing does all seven.'], 'fire'),
    k(4, ['Op ŉ ou snytjie brood versprei skimmel en maak swart kolletjies met spore. Watter twee prosesse sien jy?', 'On an old slice of bread, mould spreads and makes black dots with spores. Which two processes can you see?'], ['Groei en voortplanting', 'Growth and reproduction'], [['Sintuie en beweging', 'Senses and movement'], ['Asemhaling en uitskeiding', 'Breathing and excretion'], ['Voeding en sintuie', 'Nutrition and senses']], ['Die skimmel word groter en die spore maak nuwe skimmel.', 'The mould gets bigger and the spores make new mould.']),
    k(4, ['Droë gis maak borrels in warm water met suiker, maar sand doen dit nie. Wat leer dit jou van gis?', 'Dry yeast makes bubbles in warm sugar water but sand does not. What does this tell you about yeast?'], ['Dit is lewend: dit voed op die suiker en gee ŉ gas af', 'It is alive: it feeds on the sugar and gives off a gas'], [['Dit is nie lewend nie, want dit was droog voordat dit in die water gesit is', 'It is not alive, because it was dry before it was put in the water'], ['Dit is net lewend as die water warm is', 'It is only alive when the water is warm'], ['Die borrels is net lug wat uit die water kom', 'The bubbles are just air coming out of the water']], ['Gis is ŉ klein lewende ding wat suiker as kos gebruik.', 'Yeast is a tiny living thing that uses sugar as food.']),
    k(5, ['ŉ Rivier vloei, word breër in vloed en dra dinge weg. Watter stelling wys die beste dat dit nie lewend is nie?', 'A river flows, widens in flood and carries things away. Which statement shows best that it is not alive?'], ['Dit kan nie eet, kleintjies kry of sy omgewing voel nie', 'It cannot eat, have young or feel its surroundings'], [['Dit bestaan meestal uit water en vloei bergaf see toe', 'It is mostly made of water and it flows downhill to the sea'], ['Dit vloei altyd in een rigting, van die berg na die see', 'It always flows in one direction, from the mountain to the sea'], ['Dit het ŉ naam en ŉ plek op die kaart', 'It has a name and a place on the map']], ['Beweging en groter word alleen maak nie iets lewend nie.', 'Moving and getting bigger alone do not make something alive.']),
    k(5, ['Wat gebeur as ŉ plant ŉ week lank in die donker staan, volgens wat jy van sintuie en voeding weet?', 'What happens when a plant stands in the dark for a week, from what you know about senses and nutrition?'], ['Dit kan nie kos maak nie, maar sy lote buig na enige lig', 'It cannot make food, but its shoots bend towards any light'], [['Dit hou dadelik op lewe, want plante het nie lig nodig nie', 'It stops being alive at once, because plants do not need light'], ['Dit maak meer kos as gewoonlik omdat dit rus', 'It makes more food than usual because it rests'], ['Dit begin deur die kamer loop om lig te soek', 'It starts to walk across the room to look for light']], ['Sonder lig kan die blare nie voeding doen nie, maar die plant voel steeds lig.', 'Without light the leaves cannot make food, but the plant still senses light.']),
    k(5, ['ŉ Wetenskaplike sien dat ŉ onbekende bol in ŉ dam elke dag groter word en klein bolletjies afgee. Wat moet sy nog toets om te weet of dit lewend is?', 'A scientist sees that an unknown ball in a pond gets bigger every day and gives off small balls. What else must she test to find out whether it is alive?'], ['Of dit voed, afval maak en op prikkels reageer', 'Whether it feeds, makes waste and reacts to stimuli'], [['Of dit groen is, want net groen dinge kan lewend wees', 'Whether it is green, because only green things can be alive'], ['Of dit rond is', 'Whether it is round'], ['Of dit in water is', 'Whether it is in water']], ['Groei en kleintjies kry is twee van sewe; sy moet die ander ook sien.', 'Growing and having young are two of seven; she must see the others too.']),
  ],
};

// ───────────────── Unit 30: the skeletons of vertebrates ─────────────────

const SKEL = `
<rect x="0" y="0" width="400" height="300" fill="#eef6e4"/>
<rect x="0" y="270" width="400" height="30" fill="#cfe6a8" stroke="#333" stroke-width="2"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M122 112 C172 98 236 98 296 108 C306 106 314 104 322 100" stroke="#333" stroke-width="15"/>
<path d="M122 112 C172 98 236 98 296 108 C306 106 314 104 322 100" stroke="#f2ead7" stroke-width="11"/>
<path d="M122 112 C172 98 236 98 296 108 C306 106 314 104 322 100" stroke="#333" stroke-width="11" stroke-dasharray="1.5 9"/>
<path d="M122 112 C106 120 94 126 80 142" stroke="#333" stroke-width="9"/><path d="M122 112 C106 120 94 126 80 142" stroke="#f2ead7" stroke-width="5"/>
<g stroke="#333" stroke-width="9"><path d="M170 106 C162 130 168 152 190 164"/><path d="M186 104 C178 130 184 154 206 166"/><path d="M202 104 C195 130 201 156 222 167"/><path d="M218 104 C212 130 218 154 238 164"/><path d="M234 104 C230 128 236 148 252 158"/></g>
<g stroke="#f2ead7" stroke-width="5"><path d="M170 106 C162 130 168 152 190 164"/><path d="M186 104 C178 130 184 154 206 166"/><path d="M202 104 C195 130 201 156 222 167"/><path d="M218 104 C212 130 218 154 238 164"/><path d="M234 104 C230 128 236 148 252 158"/></g>
<g stroke="#333" stroke-width="13"><path d="M262 130 L268 196 L274 236 L282 266"/><path d="M148 138 L180 184 L152 226 L164 266"/></g>
<g stroke="#f2ead7" stroke-width="9"><path d="M262 130 L268 196 L274 236 L282 266"/><path d="M148 138 L180 184 L152 226 L164 266"/></g>
</g>
<path d="M244 98 C256 90 272 94 276 104 L268 150 C260 156 250 152 248 142Z" fill="#f2ead7" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M126 104 C140 94 160 98 168 110 L162 140 C152 150 136 148 130 136Z" fill="#f2ead7" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<g fill="#f2ead7" stroke="#333" stroke-width="2.5"><circle cx="262" cy="134" r="8"/><circle cx="268" cy="196" r="8"/><circle cx="274" cy="236" r="7"/><circle cx="150" cy="138" r="8"/><circle cx="180" cy="184" r="8"/><circle cx="152" cy="226" r="7"/></g>
<path d="M318 92 C322 80 346 78 356 88 L384 100 C392 104 392 114 384 117 L352 120 C336 124 318 116 318 106Z" fill="#f2ead7" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="340" cy="95" r="5.5" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M360 116 v-6 M368 116 v-6 M376 116 v-6" stroke="#333" stroke-width="2"/>`;

const U30: Unit = {
  id: 'body-vertebrate-skeletons',
  title: B('Geraamtes van gewerwelde diere vergelyk', 'The skeletons of vertebrates compared'),
  blurb: B('Skedel, ruggraat, ribbes en ledemate: dieselfde plan in ŉ vis, ŉ voël en ŉ bok.', 'Skull, backbone, ribs and limbs: the same plan in a fish, a bird and a buck.'),
  pic: 'skull',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Animal skeletons (skeletons of vertebrates)' },
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Animal skeletons (support, protection and movement)' },
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Animal skeletons (not all animals have girdles or limbs)' },
  ],
  pages: [
    {
      title: B('ŉ Raam binne in die liggaam', 'A frame inside the body'),
      text: B(
        'Gewerwelde diere het ŉ geraamte binne in hul liggaam. Dit bestaan uit bene en gewrigte. Bene is hard en vorm ŉ sterk raam.\n\nDie geraamte doen drie werke: dit ondersteun die liggaam, dit beskerm sagte organe en dit help die dier beweeg. Vis, paddas, reptiele, voëls en soogdiere is almal gewerwelde diere, daarom het hulle almal hierdie soort geraamte.',
        'Vertebrates have a skeleton inside their bodies. It is made of bones and joints. Bones are hard and form a strong frame.\n\nThe skeleton does three jobs: it supports the body, it protects soft organs and it helps the animal move. Fish, frogs, reptiles, birds and mammals are all vertebrates, so they all have this kind of skeleton.',
      ),
      pic: 'skull',
    },
    {
      title: B('Die dele wat byna elke geraamte het', 'The parts almost every skeleton has'),
      text: B(
        'Die skedel beskerm die brein. Die ruggraat is ŉ ry klein beentjies, die werwels, en beskerm die rugmurg wat daardeur loop. Die ribbes vorm ŉ hok om die hart en longe. Omdat dit ŉ hok met gapings is, kan die bors uitsit as jy asemhaal.\n\nDiere met bene het ook ledemate. Die skouergordel en heupgordel is stewige bene waaraan die ledemate vas is.',
        'The skull protects the brain. The backbone is a row of small bones, the vertebrae, and protects the spinal cord that runs through it. The ribs form a cage around the heart and lungs. Because it is a cage with gaps, the chest can expand when you breathe.\n\nAnimals with legs also have limbs. The shoulder girdle and hip girdle are sturdy bones that the limbs are joined to.',
      ),
      pic: 'bone',
      fun: B('ŉ Kameelperd het net sewe nekwerwels, net soos ŉ mens! Syne is net baie lank.', 'A giraffe has only seven neck vertebrae, just like a human! Its are just very long.'),
    },
    {
      title: B('Dieselfde plan, verskillende diere', 'Same plan, different animals'),
      text: B(
        'ŉ Vis het ŉ skedel, ruggraat en ribbes, maar vinne in plaas van bene. ŉ Slang het geen ledemate nie: sy lang ruggraat en baie ribbes, met spiere, laat dit seil. ŉ Voël se vlerke is ledemate met ligte, holle bene. ŉ Pad se lang agterbene laat dit spring. ŉ Springbok se bene is lank en dun vir hardloop.\n\nŉ Krap se skelet is aan die buitekant en moet afgewerp word om te groei. ŉ Skelet binne-in groei saam met die dier.',
        'A fish has a skull, backbone and ribs, but fins instead of legs. A snake has no limbs: its long backbone and many ribs, with muscles, let it glide. A bird’s wings are limbs with light, hollow bones. A frog’s long back legs let it jump. A springbok’s bones are long and slim for running.\n\nA crab’s skeleton is on the outside and must be shed for the crab to grow. A skeleton inside grows with the animal.',
      ),
      pic: 'eagle',
      fun: B('Sommige slange, soos die luislang, het nog klein oorblyfsels van heupbeentjies.', 'Some snakes, such as the python, still have tiny leftover hip bones.'),
    },
    {
      title: B('Hoe die geraamte beweeg', 'How the skeleton moves'),
      text: B(
        'Bene kan nie self beweeg nie. Spiere is aan die bene vas. ŉ Spier kan net trek, nie stoot nie. As ŉ spier korter word, trek dit aan ŉ been en die been beweeg.\n\nDie been draai by ŉ gewrig, waar twee bene ontmoet. Die spier het ŉ stewige been nodig om aan te trek. In hierdie graad hoef jy nie te weet presies hoe spiere vasgeheg is of hoe ŉ gewrig gebou is nie.',
        'Bones cannot move by themselves. Muscles are attached to the bones. A muscle can only pull, not push. When a muscle gets shorter, it pulls on a bone and the bone moves.\n\nThe bone turns at a joint, where two bones meet. The muscle needs a firm bone to pull on. At this level you do not need to know exactly how muscles are attached or how a joint is built.',
      ),
      pic: 'kangaroo',
    },
    {
      title: B('Die geraamte van ŉ bok', 'The skeleton of a buck'),
      text: B(
        'Dit is die geraamte van ŉ vierpotige soogdier, soos ŉ bok. Tik op die kolletjies. Probeer sê watter werk elke deel doen voordat jy lees.',
        'This is the skeleton of a four-legged mammal, such as a buck. Tap the dots. Try to say what job each part does before you read.',
      ),
      diagram: {
        svg: SKEL,
        parts: [
          { id: 'skull', x: 334, y: 96, name: B('Skedel', 'Skull'), info: B('Beskerm die brein en het plek vir die oë en die neus.', 'Protects the brain and holds the eyes, nose and ears.') },
          { id: 'backbone', x: 210, y: 100, name: B('Ruggraat', 'Backbone'), info: B('ŉ Ry werwels wat die rugmurg beskerm en die liggaam ondersteun.', 'A row of vertebrae that protects the spinal cord and supports the body.') },
          { id: 'ribs', x: 200, y: 140, name: B('Ribbes', 'Ribs'), info: B('ŉ Hok om die hart en longe.', 'A cage around the heart and lungs.') },
          { id: 'shoulder', x: 258, y: 124, name: B('Skouergordel', 'Shoulder girdle'), info: B('Die bene waaraan die voorbene vas is.', 'The bones that the front legs are joined to.') },
          { id: 'foreleg', x: 273, y: 232, name: B('Voorbeen', 'Front limb'), info: B('Dra die gewig van die voorkant en beweeg die dier vorentoe.', 'Carries the weight of the front and moves the animal forwards.') },
          { id: 'hip', x: 144, y: 122, name: B('Heupgordel', 'Hip girdle'), info: B('Die stewige bene waaraan die agterbene vas is. Dit dra baie gewig.', 'The sturdy bones the back legs are joined to. It carries a lot of weight.') },
          { id: 'hindleg', x: 152, y: 214, name: B('Agterbeen', 'Hind limb'), info: B('Die sterk agterbene stoot die dier vorentoe as dit hardloop.', 'The strong back legs push the animal forwards when it runs.') },
          { id: 'knee', x: 174, y: 180, name: B('Gewrig (knie)', 'Joint (knee)'), info: B('Hier ontmoet twee bene en die been kan buig.', 'Here two bones meet and the leg can bend.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Hoe heet diere met ŉ ruggraat?', 'What do we call animals with a backbone?'], ['Gewerwelde diere', 'Vertebrates'], [['Ongewerwelde diere', 'Invertebrates'], ['Plantvreters', 'Herbivores'], ['Vleisvreters', 'Carnivores']], ['Werwels vorm die ruggraat.', 'Vertebrae make up the backbone.']),
    k(1, ['Watter been beskerm die brein?', 'Which bone protects the brain?'], ['Die skedel', 'The skull'], [['Die ribbes', 'The ribs'], ['Die ruggraat', 'The backbone'], ['Die heupgordel', 'The hip girdle']], ['Die skedel is ŉ harde kas om die brein.', 'The skull is a hard case around the brain.'], 'skull'),
    k(1, ['Wat beskerm die ribbes?', 'What do the ribs protect?'], ['Die hart en die longe', 'The heart and the lungs'], [['Die brein en die rugmurg', 'The brain and the spinal cord'], ['Die knieë en die elmboë', 'The knees and the elbows'], ['Die ore en die oë', 'The ears and the eyes']], ['Die ribbes vorm ŉ hok om die hart en longe.', 'The ribs form a cage around the heart and lungs.']),
    k(1, ['Die ruggraat bestaan uit klein beentjies. Hoe heet hulle?', 'The backbone is made of small bones. What are they called?'], ['Werwels', 'Vertebrae'], [['Gordels', 'Girdles'], ['Gewrigte', 'Joints'], ['Ledemate', 'Limbs']], ['Werwel beteken ŉ been van die ruggraat.', 'A vertebra is a bone of the backbone.']),
    k(2, ['Wat loop deur die ruggraat en word daardeur beskerm?', 'What runs through the backbone and is protected by it?'], ['Die rugmurg', 'The spinal cord'], [['Die lugpyp na die longe', 'The windpipe to the lungs'], ['Die slukderm wat na die maag lei', 'The gullet that leads to the stomach'], ['Die groot aar na die hart', 'The main vein to the heart']], ['Die rugmurg dra boodskappe tussen die brein en die liggaam.', 'The spinal cord carries messages between the brain and the body.']),
    k(2, ['Wat is ŉ gewrig?', 'What is a joint?'], ['ŉ Plek waar twee bene ontmoet', 'A place where two bones meet'], [['ŉ Soort spier', 'A kind of muscle'], ['Die hardste deel van ŉ been', 'The hardest part of a bone'], ['ŉ Been wat ŉ sagte orgaan beskerm', 'A bone that protects a soft organ']], ['By ŉ gewrig kan die bene buig of draai.', 'At a joint the bones can bend or turn.']),
    k(2, ['Wat is aan die bene vas sodat ŉ dier kan beweeg?', 'What is attached to the bones so that an animal can move?'], ['Spiere', 'Muscles'], [['Gordels', 'Girdles'], ['Skubbe', 'Scales'], ['Ribbes', 'Ribs']], ['Spiere trek aan die bene.', 'Muscles pull on the bones.']),
    k(2, ['Watter twee dele verbind die ledemate met die res van die liggaam?', 'Which two parts join the limbs to the rest of the body?'], ['Skouergordel en heupgordel', 'Shoulder girdle and hip girdle'], [['Die skedel en die ruggraat saam', 'The skull and the backbone together'], ['Die ribbes en die nekwerwels', 'The ribs and the neck vertebrae'], ['Die knie- en die elmboogwrigte', 'The knee and the elbow joints']], ['Die gordels dra die voor- en agterbene.', 'The girdles carry the front and back legs.']),
    k(2, ['Watter dier het GEEN skelet van bene binne-in nie?', 'Which animal has NO skeleton of bones inside?'], ['ŉ Krap', 'A crab'], [['ŉ Padda', 'A frog'], ['ŉ Akkedis', 'A lizard'], ['ŉ Sebra', 'A zebra']], ['ŉ Krap is ongewerwel; sy skelet is aan die buitekant.', 'A crab is an invertebrate; its skeleton is on the outside.'], 'crab'),
    k(2, ['Watter dier het glad geen bene (ledemate) nie?', 'Which animal has no legs (limbs) at all?'], ['ŉ Slang', 'A snake'], [['ŉ Akkedis', 'A lizard'], ['ŉ Padda', 'A frog'], ['ŉ Skilpad', 'A tortoise']], ['ŉ Slang gebruik sy ruggraat en ribbes om te beweeg.', 'A snake uses its backbone and ribs to move.'], 'snake'),
    k(3, ['Watter paar is korrek (deel – werk)?', 'Which pair is correct (part – job)?'], ['Skedel – beskerm die brein', 'Skull – protects the brain'], [['Ribbes – beskerm die rugmurg', 'Ribs – protect the spinal cord'], ['Ruggraat – beskerm die longe', 'Backbone – protects the lungs'], ['Heupgordel – beskerm die brein', 'Hip girdle – protects the brain']], ['Elke deel het sy eie werk.', 'Every part has its own job.']),
    k(3, ['Waarom het ŉ voël ligte, holle bene?', 'Why does a bird have light, hollow bones?'], ['ŉ Ligte liggaam maak vlieg makliker', 'A light body makes flying easier'], [['Dit moet swaar wees om te swem', 'It must be heavy to swim'], ['Dit moet die brein beter beskerm', 'It has to protect the brain better'], ['Dit hardloop dan vinniger as soogdiere', 'It then runs faster than mammals']], ['Ligte bene beteken minder gewig om in die lug te dra.', 'Light bones mean less weight to carry through the air.'], 'eagle'),
    k(3, ['Watter dele het ŉ vis se geraamte met joune gemeen?', 'Which parts does a fish’s skeleton have in common with yours?'], ['ŉ Skedel, ruggraat en ribbes', 'A skull, a backbone and ribs'], [['Vier bene met knieë en hoewe', 'Four legs with knees and hooves'], ['Arms, hande en vingers soos ons s’n', 'Arms, hands and fingers like ours'], ['ŉ Stert maar geen ruggraat nie', 'A tail but no backbone']], ['Al die gewerwelde diere deel dieselfde basiese plan.', 'All vertebrates share the same basic plan.'], 'fish'),
    k(3, ['ŉ Skilpad, ŉ krokodil en ŉ akkedis is almal reptiele. Wat het hulle almal binne-in?', 'A tortoise, a crocodile and a lizard are all reptiles. What do they all have inside?'], ['ŉ Ruggraat', 'A backbone'], [['Kiewe', 'Gills'], ['ŉ Skelet net uit kraakbeen', 'A skeleton of only cartilage'], ['Geen ribbes nie', 'No ribs at all']], ['Reptiele is gewerwelde diere.', 'Reptiles are vertebrates.'], 'crocodile'),
    k(3, ['Wat sou gebeur as spiere nie aan die geraamte vas was nie?', 'What would happen if muscles were not attached to the skeleton?'], ['Die liggaam kon nie beweeg nie, want bene beweeg nie alleen nie', 'The body could not move, because bones cannot move alone'], [['Die bene sou sag word en die dier sou stadig inmekaar sak', 'The bones would soften and the animal would slowly sink to the ground'], ['Die skedel sou nie meer die brein beskerm nie', 'The skull would no longer protect the brain'], ['Die ribbes sou nie meer ŉ hok om die longe vorm nie', 'The ribs would no longer form a cage around the lungs']], ['Spiere trek aan bene om hulle te laat beweeg.', 'Muscles pull on bones to make them move.']),
    k(3, ['ŉ Mens se arm en ŉ springbok se voorbeen doen dieselfde werk. Wat is albei?', 'A human arm and a springbok’s front leg do the same job. What are both?'], ['Ledemate wat aan ŉ skouergordel vas is', 'Limbs joined by a shoulder girdle'], [['Ribbes wat die longe en hart beskerm', 'Ribs that protect the lungs and heart'], ['Dele van die skedel wat die oë hou', 'Parts of the skull that hold the eyes'], ['Dele van die ruggraat by die stert', 'Sections of the backbone near the tail']], ['Albei is voorledemate.', 'Both are front limbs.']),
    k(4, ['Ons vind ŉ skedel, ruggraat, ribbes en vier bene. Watter dier kan dit NIE wees nie?', 'We find a skull, backbone, ribs and four legs. Which animal can this NOT be?'], ['ŉ Slang', 'A snake'], [['ŉ Akkedis', 'A lizard'], ['ŉ Krokodil', 'A crocodile'], ['ŉ Springbok', 'A springbok']], ['ŉ Slang het geen bene nie.', 'A snake has no legs.']),
    k(4, ['Waarom is die ribbes ŉ hok met gapings in plaas van ŉ soliede plaat?', 'Why are the ribs a cage with gaps instead of a solid sheet?'], ['Die bors kan uitsit as ons asemhaal, en bly ligter', 'The chest can expand for breathing, and stays light'], [['Die gapings laat vars lug reguit na die hart gaan', 'The gaps let fresh air flow straight to the heart'], ['Die ribbes is te kort en te dun om die hele bors toe te maak', 'The ribs are too short and thin to close up the whole chest'], ['In die gapings maak die longe hul kos', 'The gaps are where the lungs make their food']], ['ŉ Hok met gapings beskerm en laat tog beweeg.', 'A cage with gaps protects and still allows movement.']),
    k(4, ['Wat is waar van ŉ kameelperd se nek?', 'What is true about a giraffe’s neck?'], ['Dit het sewe werwels, soos ons', 'It has seven vertebrae, as we do'], [['Dit het baie meer werwels as ons, meer as dertig', 'It has many more vertebrae than we do, over thirty'], ['Dit het geen bene nie, net sterk spiere', 'It has no bones in it, only strong muscle'], ['Dit het net twee baie groot bene', 'It has only two very big bones']], ['Die aantal is dieselfde; die lengte verskil.', 'The number is the same; the length differs.'], 'giraffe'),
    k(4, ['Waarom is ŉ gebreekte ruggraat gevaarliker as ŉ gebreekte armbeen?', 'Why is a broken backbone more dangerous than a broken arm bone?'], ['Die rugmurg binne-in kan beseer word', 'The spinal cord inside may be hurt'], [['ŉ Ruggraat het geen spiere nie', 'A backbone has no muscles at all'], ['Die ribbes sal dan vir altyd ophou groei', 'The ribs would then stop growing for good'], ['Die skedel val dan af', 'The skull then falls off']], ['Die rugmurg dra boodskappe en is baie belangrik.', 'The spinal cord carries messages and is very important.']),
    k(4, ['ŉ Padda spring en ŉ vis swem. Waarin verskil hul geraamtes die meeste?', 'A frog jumps and a fish swims. How do their skeletons differ most?'], ['Paddas het agterbene, visse het vinne', 'Frogs have back legs, fish have fins'], [['Net die vis het ŉ skedel om sy brein te beskerm', 'Only the fish has a skull to protect its brain'], ['Net die padda het ŉ ruggraat met werwels', 'Only the frog has a backbone with vertebrae'], ['Net die vis het bene in sy hele liggaam', 'Only the fish has bones in its whole body']], ['Albei het skedel en ruggraat; die ledemate verskil.', 'Both have a skull and backbone; the limbs differ.'], 'frog'),
    k(5, ['Waarom kan spiere nie sonder ŉ geraamte ŉ ledemaat laat beweeg nie?', 'Why can muscles not move a limb without a skeleton?'], ['Spiere kan net trek, so hulle het stewige bene nodig', 'Muscles only pull, so they need firm bones'], [['Spiere kan net stoot, so hulle het ŉ geraamte agter hulle nodig', 'Muscles only push, so they need a skeleton behind them'], ['Spiere is te sag om iets op hul eie te beweeg', 'Muscles are too soft to move anything on their own'], ['Bene maak die spiere warm genoeg om te werk', 'Bones make the muscles warm enough to work']], ['Spier en been werk saam: die been is die stewige deel waaraan getrek word.', 'Muscle and bone work together: the bone is the firm part that is pulled.']),
    k(5, ['Kies die korrekte stelling oor groei en ŉ skelet.', 'Choose the correct statement about growing and a skeleton.'], ['ŉ Skelet binne-in groei saam; ŉ buiteskelet word afgewerp', 'A skeleton inside grows with the animal; an outside one is shed'], [['ŉ Skelet binne-in moet afgewerp word sodat die dier groter kan word', 'A skeleton inside must be shed so that the animal can grow bigger'], ['Geen skelet groei nie, so diere hou op groei as volwassenes', 'No skeleton ever grows, so animals stop growing as adults'], ['Elke soort skelet moet afgewerp word om te groei', 'Every kind of skeleton has to be shed to grow']], ['Bene binne-in groei saam met die liggaam.', 'Bones inside grow along with the body.']),
    k(5, ['Ons vind ŉ skelet met ŉ lang ruggraat en ribbes oor byna die hele lengte, maar geen ledemate nie. Wat is dit en hoe het dit beweeg?', 'We find a skeleton with a long backbone and ribs along almost its whole length, but no limbs. What is it and how did it move?'], ['ŉ Slang: spiere het aan sy ruggraat en ribbes getrek', 'A snake: muscles pulled on its backbone and ribs'], [['ŉ Padda: dit het met sy sterk agterbene gespring', 'A frog: it hopped using its strong back legs'], ['ŉ Voël: dit het met sy ligte, holle vlerkbene gevlieg', 'A bird: it flew using its light, hollow wing bones'], ['ŉ Krap: dit het op die bene van sy harde buiteskelet geloop', 'A crab: it walked on legs of its hard outside skeleton']], ['Geen ledemate beteken die ruggraat en ribbes doen die werk.', 'No limbs means the backbone and ribs do the work.']),
  ],
};

// ───────────────── Unit 31: groups of invertebrates ─────────────────

const BUGS = `
<rect x="0" y="0" width="400" height="300" fill="#eef6e4"/>
<rect x="0" y="262" width="400" height="38" fill="#cfe6a8" stroke="#333" stroke-width="2"/>
<line x1="200" y1="10" x2="200" y2="290" stroke="#bbb" stroke-width="2" stroke-dasharray="6 6"/>
<g stroke="#333" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M40 152 C30 132 22 122 14 114"/><path d="M52 150 C52 130 50 118 46 106"/><path d="M80 174 L58 204 L44 258"/><path d="M90 176 L76 214 L70 258"/><path d="M100 176 L102 216 L100 258"/><path d="M108 174 L128 206 L136 258"/><path d="M114 172 L146 196 L166 258"/><path d="M86 172 L38 190 L24 240"/></g>
<ellipse cx="150" cy="162" rx="32" ry="15" fill="#f5a047" stroke="#333" stroke-width="2.5"/>
<ellipse cx="96" cy="160" rx="21" ry="16" fill="#f5b86a" stroke="#333" stroke-width="2.5"/>
<ellipse cx="46" cy="158" rx="18" ry="14" fill="#f5a047" stroke="#333" stroke-width="2.5"/>
<ellipse cx="128" cy="140" rx="40" ry="9" fill="#cfe9f7" stroke="#333" stroke-width="2" transform="rotate(-10 128 140)"/>
<circle cx="40" cy="154" r="3" fill="#333"/>
<g stroke="#333" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M300 164 L262 130 L240 160"/><path d="M302 170 L254 164 L232 208"/><path d="M304 176 L262 204 L246 250"/><path d="M308 182 L286 220 L280 256"/><path d="M340 164 L378 130 L392 166"/><path d="M338 170 L388 168 L394 210"/><path d="M336 176 L376 204 L388 248"/><path d="M332 182 L346 222 L352 258"/></g>
<ellipse cx="318" cy="164" rx="24" ry="20" fill="#b9a38a" stroke="#333" stroke-width="2.5"/>
<ellipse cx="318" cy="208" rx="30" ry="26" fill="#a68f76" stroke="#333" stroke-width="2.5"/>
<g fill="#333"><circle cx="310" cy="156" r="2.5"/><circle cx="318" cy="154" r="2.5"/><circle cx="326" cy="156" r="2.5"/></g>`;

const U31: Unit = {
  id: 'body-invertebrate-groups',
  title: B('Diere sonder bene: die groepe', 'Animals without bones: the groups'),
  blurb: B('Wurms, slakke, insekte, spinnekoppe, krappe en duisendpote: hoe ken jy hulle uitmekaar?', 'Worms, snails, insects, spiders, crabs and millipedes: how do you tell them apart?'),
  pic: 'bug',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Plants and animals on Earth (animals without bones: worms, centipedes, insects, spiders, scorpions, crabs)' },
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Skeletons as structures (some invertebrate skeletons are shell structures, such as a crab)' },
  ],
  pages: [
    {
      title: B('Meeste diere het geen ruggraat nie', 'Most animals have no backbone'),
      text: B(
        'Byna al die diere op aarde is ongewerwel: hulle het geen ruggraat of bene nie. Sommige is sag, soos ŉ erdwurm. Ander het ŉ harde skulp of ŉ harde buiteskelet, soos slakke, krappe en insekte.\n\nOngewerwelde diere woon op land, in varswater en in die see. Baie van hulle is baie klein, en tog is hulle noodsaaklik vir die natuur.',
        'Almost all the animals on Earth are invertebrates: they have no backbone or bones. Some are soft, like an earthworm. Others have a hard shell or a hard outside skeleton, like snails, crabs and insects.\n\nInvertebrates live on land, in fresh water and in the sea. Many are very small, yet they are essential to nature.',
      ),
      pic: 'snail',
    },
    {
      title: B('Wurms en slakke: sagte liggame', 'Worms and snails: soft bodies'),
      text: B(
        'Die erdwurm het ŉ lang liggaam met ringe, geen bene en geen pote nie. Hy haal deur sy vogtige vel asem en maak die grond los en ryk deur dit te eet en deur gange te grawe.\n\nŉ Slak het ŉ sagte liggaam en gewoonlik ŉ skulp op sy rug waarin hy kan wegkruip. Naakslakke het geen skulp nie. Albei beweeg stadig, op ŉ spoor slym.',
        'The earthworm has a long body with rings, no bones and no legs. It breathes through its moist skin and loosens and enriches the soil by eating it and digging tunnels.\n\nA snail has a soft body and usually a shell on its back that it can hide in. Slugs have no shell. Both move slowly, on a trail of slime.',
      ),
      pic: 'worm',
    },
    {
      title: B('Diere met geleedpote en ŉ harde buiteskelet', 'Animals with jointed legs and a hard outside skeleton'),
      text: B(
        'Insekte, spinnekoppe, skerpioene, krappe, honderdpote en duisendpote het almal pote met gewrigte en ŉ harde buiteskelet.\n\nInsekte het ses pote, drie liggaamsdele (kop, borskas en agterlyf) en gewoonlik voelers en vlerke. Spinnekoppe en skerpioene het agt pote, twee liggaamsdele en geen voelers of vlerke nie. Krappe het tien pote en leef meestal in water.',
        'Insects, spiders, scorpions, crabs, centipedes and millipedes all have legs with joints and a hard outside skeleton.\n\nInsects have six legs, three body parts (head, thorax and abdomen) and usually antennae and wings. Spiders and scorpions have eight legs, two body parts and no antennae or wings. Crabs have ten legs and mostly live in water.',
      ),
      pic: 'spider',
      fun: B('ŉ Spinnekop is nie ŉ insek nie! Dit het agt pote, nie ses nie.', 'A spider is not an insect! It has eight legs, not six.'),
    },
    {
      title: B('Honderdpote, duisendpote en die buiteskelet', 'Centipedes, millipedes and the outside skeleton'),
      text: B(
        'Honderdpote en duisendpote het baie liggaamsegmente. ŉ Honderdpoot het een paar pote aan elke segment en jag ander diertjies. ŉ Duisendpoot het twee pare pote aan elke segment, beweeg stadig en eet dooie plantmateriaal.\n\nŉ Krap se harde buiteskelet is ŉ skulpstruktuur: dit beskerm die sagte liggaam binne-in. Dit groei nie saam nie, so die krap werp dit af en maak ŉ groter een.',
        'Centipedes and millipedes have many body segments. A centipede has one pair of legs on each segment and hunts other small animals. A millipede has two pairs of legs on each segment, moves slowly and eats dead plant material.\n\nA crab’s hard outside skeleton is a shell structure: it protects the soft body inside. It does not grow with the crab, so the crab sheds it and makes a bigger one.',
      ),
      pic: 'crab',
    },
    {
      title: B('Insek en spinnekop langs mekaar', 'Insect and spider side by side'),
      text: B(
        'Links is ŉ insek, regs ŉ spinnekop. Tik op die kolletjies en tel pote en liggaamsdele.',
        'On the left is an insect, on the right a spider. Tap the dots and count the legs and body parts.',
      ),
      diagram: {
        svg: BUGS,
        parts: [
          { id: 'head', x: 46, y: 160, name: B('Insek: kop', 'Insect: head'), info: B('Het die oë, mond en voelers.', 'Has the eyes, mouth and antennae.') },
          { id: 'thorax', x: 94, y: 162, name: B('Insek: borskas', 'Insect: thorax'), info: B('Die middelste deel waaraan al ses pote en die vlerke vas is.', 'The middle part that all six legs and the wings are attached to.') },
          { id: 'abdomen', x: 148, y: 164, name: B('Insek: agterlyf', 'Insect: abdomen'), info: B('Die derde liggaamsdeel. Dit bevat onder meer die spysverteringstelsel.', 'The third body part. It holds the digestive system, among other things.') },
          { id: 'wing', x: 132, y: 137, name: B('Vlerk', 'Wing'), info: B('Die meeste insekte het vlerke. Spinnekoppe het geen vlerke nie.', 'Most insects have wings. Spiders have no wings.') },
          { id: 'cephalo', x: 318, y: 164, name: B('Spinnekop: kop-borskas', 'Spider: head-thorax'), info: B('Kop en borskas is saamgesmelt in een deel. Agt pote is hieraan vas.', 'Head and thorax are joined in one part. Eight legs are attached to it.') },
          { id: 'abd2', x: 318, y: 208, name: B('Spinnekop: agterlyf', 'Spider: abdomen'), info: B('Die tweede deel van die liggaam. Hier word die spinsel gemaak.', 'The second body part. The silk is made here.') },
          { id: 'legs', x: 382, y: 226, name: B('Agt pote', 'Eight legs'), info: B('Spinnekoppe het agt pote, insekte ses.', 'Spiders have eight legs, insects six.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Hoe heet diere sonder ŉ ruggraat?', 'What do we call animals without a backbone?'], ['Ongewerwelde diere', 'Invertebrates'], [['Gewerwelde diere', 'Vertebrates'], ['Warmbloedige soogdiere', 'Warm-blooded mammals'], ['Koudbloedige reptiele', 'Cold-blooded reptiles']], ['In-vertebraat beteken sonder werwels.', 'In-vertebrate means without vertebrae.']),
    k(1, ['Hoeveel pote het ŉ insek?', 'How many legs does an insect have?'], ['Ses', 'Six'], [['Vier', 'Four'], ['Agt', 'Eight'], ['Tien', 'Ten']], ['Insekte het ses pote.', 'Insects have six legs.'], 'ant'),
    k(1, ['Hoeveel pote het ŉ spinnekop?', 'How many legs does a spider have?'], ['Agt', 'Eight'], [['Ses', 'Six'], ['Tien', 'Ten'], ['Twaalf', 'Twelve']], ['Spinnekoppe het agt pote.', 'Spiders have eight legs.'], 'spider'),
    k(1, ['Watter dier het ŉ sagte liggaam met ringe en geen pote?', 'Which animal has a soft body with rings and no legs?'], ['ŉ Erdwurm', 'An earthworm'], [['ŉ Tuinhonderdpoot', 'A garden centipede'], ['ŉ Swart skerpioen', 'A black scorpion'], ['ŉ Klein krap', 'A small crab']], ['ŉ Erdwurm is sag en het geen pote nie.', 'An earthworm is soft and has no legs.'], 'worm'),
    k(2, ['Hoeveel liggaamsdele het ŉ insek?', 'How many body parts does an insect have?'], ['Drie', 'Three'], [['Een', 'One'], ['Twee', 'Two'], ['Twaalf', 'Twelve']], ['Kop, borskas en agterlyf.', 'Head, thorax and abdomen.']),
    k(2, ['Wat beskerm ŉ slak se sagte liggaam?', 'What protects a snail’s soft body?'], ['ŉ Skulp op sy rug', 'A shell on its back'], [['ŉ Ruggraat langs sy rug', 'A backbone along its back'], ['ŉ Jas van sagte vere', 'A coat of soft feathers'], ['ŉ Laag harde skubbe', 'A layer of hard scales']], ['Die slak kruip in sy skulp weg.', 'The snail hides inside its shell.'], 'snail'),
    k(2, ['Watter een van hierdie is NIE ŉ insek nie?', 'Which one of these is NOT an insect?'], ['ŉ Spinnekop', 'A spider'], [['ŉ Mier', 'An ant'], ['ŉ Byt', 'A beetle'], ['ŉ Skoenlapper', 'A butterfly']], ['ŉ Spinnekop het agt pote en twee liggaamsdele.', 'A spider has eight legs and two body parts.']),
    k(2, ['Watter dier het tien pote en leef meestal in water?', 'Which animal has ten legs and mostly lives in water?'], ['ŉ Krap', 'A crab'], [['ŉ Spinnekop', 'A spider'], ['ŉ Mier', 'An ant'], ['ŉ Slak', 'A snail']], ['Krappe het tien pote.', 'Crabs have ten legs.'], 'crab'),
    k(2, ['Wat doen ŉ erdwurm vir die grond?', 'What does an earthworm do for the soil?'], ['Hy maak dit los en ryk met sy gange', 'It loosens and enriches it with its tunnels'], [['Hy pak die grond hard vas sodat wortels nie kan groei nie', 'It packs the soil down hard so that roots cannot grow'], ['Hy maak die grond nat met water uit sy asem', 'It wets the soil with water from its breath'], ['Hy verander die grond in fyn sand', 'It turns the soil into fine sand']], ['Wurms is boere se hulpmakers.', 'Worms are the farmer’s helpers.']),
    k(2, ['Watter een het ŉ harde buiteskelet?', 'Which one has a hard outside skeleton?'], ['ŉ Insek', 'An insect'], [['ŉ Boompadda', 'A tree frog'], ['ŉ Bruinslang', 'A brown snake'], ['ŉ Varswatervis', 'A freshwater fish']], ['Insekte het ŉ buiteskelet, nie bene binne-in nie.', 'Insects have an outside skeleton, not bones inside.']),
    k(3, ['ŉ Dier het agt pote en twee liggaamsdele. Wat is dit waarskynlik?', 'An animal has eight legs and two body parts. What is it most likely?'], ['ŉ Skerpioen of spinnekop', 'A scorpion or spider'], [['ŉ Kewer of ŉ skoenlapper', 'A beetle or a butterfly'], ['ŉ Krap of ŉ kreef', 'A crab or a lobster'], ['ŉ Padda of ŉ akkedis', 'A frog or a lizard']], ['Agt pote en twee dele wys op ŉ spinnekopagtige.', 'Eight legs and two parts point to an arachnid.'], 'scorpion'),
    k(3, ['Waarin verskil ŉ honderdpoot van ŉ duisendpoot?', 'How does a centipede differ from a millipede?'], ['ŉ Honderdpoot het een paar pote per segment, ŉ duisendpoot twee', 'A centipede has one pair of legs per segment, a millipede two'], [['ŉ Honderdpoot het vlerke en ŉ duisendpoot nie', 'A centipede has wings and a millipede does not'], ['ŉ Duisendpoot het ŉ ruggraat en ŉ honderdpoot nie', 'A millipede has a backbone and a centipede does not'], ['ŉ Honderdpoot leef net in water, ŉ duisendpoot in die grond', 'A centipede only lives in water while a millipede lives in the soil']], ['Tel die pote by elke segment.', 'Count the legs on each segment.']),
    k(3, ['Waarom is ŉ krap se skulp ŉ “skulpstruktuur”?', 'Why is a crab’s shell called a “shell structure”?'], ['Dit omhul die hele sagte liggaam om dit te beskerm', 'It surrounds the whole soft body to protect it'], [['Dit is gemaak van stutte wat in driehoeke verbind is', 'It is made of struts that are joined together in triangles'], ['Dit lê binne-in die liggaam langs die hart', 'It lies inside the body next to the heart'], ['Dit bestaan uit een lang been', 'It is made of one long single bone']], ['ŉ Skulpstruktuur beskerm vanaf die buitekant.', 'A shell structure protects from the outside.']),
    k(3, ['Wat het ŉ insek en ŉ spinnekop gemeen?', 'What do an insect and a spider have in common?'], ['Albei het pote met gewrigte en ŉ buiteskelet', 'Both have jointed legs and an outside skeleton'], [['Albei het ses pote en drie liggaamsdele', 'Both have six legs and three body parts'], ['Albei het vlerke en ses pote om te loop en vlieg', 'Both have wings and six legs for walking and flying'], ['Albei het ŉ ruggraat en ribbes binne-in', 'Both have a backbone and ribs inside']], ['Albei is geleedpotiges.', 'Both are arthropods.']),
    k(3, ['Watter dier is ŉ ongewerwelde dier?', 'Which animal is an invertebrate?'], ['ŉ Skerpioen', 'A scorpion'], [['ŉ Rotsakkedis', 'A rock lizard'], ['ŉ Klein paddavissie', 'A baby tadpole'], ['ŉ Rivierseekoei', 'A river hippo']], ['Skerpioene het geen ruggraat nie.', 'Scorpions have no backbone.'], 'scorpion'),
    k(3, ['Waaraan kan jy ŉ naakslak van ŉ slak onderskei?', 'How can you tell a slug from a snail?'], ['Dit het geen skulp nie', 'It has no shell'], [['Dit het ses klein pote', 'It has six small legs'], ['Dit het twee klein vlerke', 'It has two small wings'], ['Dit het ŉ ruggraat binne-in', 'It has a backbone inside']], ['Albei is sag; net die slak het ŉ skulp.', 'Both are soft; only the snail has a shell.']),
    k(4, ['Die tel van ŉ insek se pote en liggaamsdele is 6 en 3. Wat is die tel by ŉ spinnekop?', 'An insect’s legs and body parts count 6 and 3. What is the count for a spider?'], ['8 en 2', '8 and 2'], [['6 en 2', '6 and 2'], ['8 en 3', '8 and 3'], ['10 en 3', '10 and 3']], ['Spinnekoppe het agt pote en twee dele.', 'Spiders have eight legs and two parts.']),
    k(4, ['Waarom moet ŉ krap sy skulp afwerp om te groei?', 'Why must a crab shed its shell to grow?'], ['Die harde buiteskelet kan nie groei nie', 'The hard outside skeleton cannot grow'], [['Die skulp word vuil en moet skoongemaak word', 'The shell gets dirty and must be cleaned'], ['Die krap kan nie behoorlik loop met ŉ skulp aan nie', 'The crab cannot walk properly while wearing a shell'], ['Die skulp word deur die sagte liggaam opgebruik', 'The shell is used up by the soft body inside']], ['ŉ Harde buitelaag kan nie uitrek nie.', 'A hard outer layer cannot stretch.'], 'crab'),
    k(4, ['Ons vind ŉ dier met ses pote, drie liggaamsdele en twee voelers. Wat kan jy nog met sekerheid sê?', 'We find an animal with six legs, three body parts and two antennae. What else can you say for sure?'], ['Dit is ŉ insek en het geen ruggraat binne-in nie', 'It is an insect, so it has no backbone inside'], [['Dit is ŉ spinnekopagtige met ŉ harde buiteskelet', 'It is an arachnid with a hard outside skeleton'], ['Dit het ŉ skelet van bene in sy liggaam', 'It has a skeleton of bones inside its body'], ['Dit leef net in water, soos ŉ krap', 'It lives only in water, like a crab']], ['Ses pote en drie dele is kenmerke van ŉ insek.', 'Six legs and three parts are features of an insect.']),
    k(4, ['Watter dier woon in dooie blare, het baie segmente en twee pare pote per segment?', 'Which animal lives in leaf litter, has many segments and two pairs of legs on each?'], ['ŉ Duisendpoot', 'A millipede'], [['ŉ Honderdpoot', 'A centipede'], ['ŉ Spinnekop', 'A spider'], ['ŉ Slak', 'A snail']], ['Twee pare per segment is ŉ duisendpoot, wat dooie plantmateriaal eet.', 'Two pairs per segment is a millipede, which eats dead plant material.']),
    k(4, ['Watter stelling oor ongewerwelde diere is waar?', 'Which statement about invertebrates is true?'], ['Nie almal het skulpe nie; sommige is heeltemal sag', 'Not all have shells; some are completely soft'], [['Almal het ŉ harde skulp soos ŉ slak of ŉ krap', 'They all have a hard shell like a snail or a crab does'], ['Hulle leef net in die see, nooit op land nie', 'They only live in the sea, never on land'], ['Hulle is almal insekte met ses pote', 'They are all insects with six legs']], ['ŉ Erdwurm is sag sonder skulp.', 'An earthworm is soft with no shell.']),
    k(5, ['ŉ Leerder sê: “ŉ Skerpioen is ŉ insek, want dit het pote en ŉ harde buitekant.” Wat is die fout?', 'A learner says: “A scorpion is an insect because it has legs and a hard outside.” What is the mistake?'], ['Insekte het ses pote en drie dele, skerpioene agt en twee', 'Insects have six legs and three parts, scorpions eight and two'], [['ŉ Skerpioen het geen pote nie, dus is dit nie ŉ insek nie', 'A scorpion has no legs, so it is not an insect'], ['ŉ Skerpioen het ŉ ruggraat, dus kan dit nie ŉ insek wees nie', 'A scorpion has a backbone, so it cannot be an insect'], ['Insekte het nie ŉ harde buiteskelet nie, maar skerpioene wel', 'Insects have no hard outside skeleton, but scorpions do have one']], ['Pote en liggaamsdele wys die groep uit.', 'Legs and body parts show the group.']),
    k(5, ['Wat is die beste rede waarom ŉ harde buiteskelet beperk hoe groot ŉ dier kan word?', 'What is the best reason a hard outside skeleton limits how big an animal can grow?'], ['Dit moet afgewerp word om te groei, en dan is ŉ groot liggaam onbeskerm', 'It must be shed to grow, which leaves a large body unprotected'], [['Dit is te swaar vir klein diere om rond te dra', 'It is too heavy for small animals to carry around'], ['Dit kan net deur diere gemaak word wat in water leef', 'It can only be made by animals that live in water'], ['Dit kan nie herstel word nie, so groot diere met een oorleef nie lank nie', 'It cannot be repaired, so large animals with one never survive long']], ['Sonder harde dop is ŉ groot liggaam kwesbaar.', 'Without a hard cover a large body is vulnerable.']),
    k(5, ['Jy sorteer vyf diere: ŉ erdwurm, ŉ skerpioen, ŉ krap, ŉ mier en ŉ padda. Watter een gaan alleen in ŉ ander groep as die res?', 'You sort five animals: an earthworm, a scorpion, a crab, an ant and a frog. Which one belongs in a different group from all the rest?'], ['Die padda: dit het ŉ ruggraat', 'The frog: it has a backbone'], [['Die erdwurm: dit het ringe', 'The earthworm: it has rings'], ['Die mier: dit het ses pote', 'The ant: it has six legs'], ['Die krap: dit het tien sterk pote en skêre', 'The crab: it has ten strong legs and claws']], ['Net die padda is gewerwel; die ander vier nie.', 'Only the frog is a vertebrate; the other four are not.']),
  ],
};

export const UNITS_BODY30: Unit[] = [U29, U30, U31];
