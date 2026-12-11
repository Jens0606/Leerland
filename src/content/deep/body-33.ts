// Deep course "body" (Life and living), coverage units 38–39: more African animals and their habitats, and
// indigenous plants and what people use them for (CAPS Gr 4 T1 habitats; CAPS aim 3: indigenous knowledge).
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

// ───────────────── Unit 38: more African animals and their habitats ─────────────────

const MAP = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<circle cx="360" cy="34" r="20" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<path d="M0 150 L50 70 L100 140 L130 100 L160 150Z" fill="#a9a9b4" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M36 94 L50 70 L64 98 L54 92 L46 100Z" fill="#fff" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="0" y="146" width="400" height="154" fill="#c9df8f" stroke="#333" stroke-width="2.5"/>
<path d="M250 146 H400 V300 H290 C260 250 290 200 250 146Z" fill="#f2d492" stroke="#333" stroke-width="2.5"/>
<path d="M290 214 q20 -26 40 0 M330 252 q22 -28 44 0 M300 176 q16 -18 32 0" fill="none" stroke="#d9b261" stroke-width="3"/>
<g stroke="#333" stroke-width="2"><rect x="146" y="170" width="8" height="22" fill="#8d6238"/><rect x="170" y="166" width="8" height="26" fill="#8d6238"/><rect x="194" y="172" width="8" height="20" fill="#8d6238"/></g>
<g fill="#3e8e41" stroke="#333" stroke-width="2"><circle cx="150" cy="160" r="19"/><circle cx="174" cy="153" r="22"/><circle cx="198" cy="161" r="18"/></g>
<path d="M0 232 C60 220 110 240 160 256 C200 270 214 284 230 300 H0Z" fill="#8fd0ee" stroke="#333" stroke-width="2.5"/>
<path d="M236 160 C220 200 190 214 170 228 C150 240 150 256 168 270" fill="none" stroke="#333" stroke-width="20" stroke-linecap="round"/><path d="M236 160 C220 200 190 214 170 228 C150 240 150 256 168 270" fill="none" stroke="#8fd0ee" stroke-width="15" stroke-linecap="round"/>
<g stroke="#8a7a2a" stroke-width="2" fill="none" stroke-linecap="round"><path d="M40 190v-12M52 192v-12M64 190v-12M78 194v-12M96 192v-12M112 190v-12"/></g>
<g fill="#fff" stroke="#fff" stroke-width="1"><path d="M20 250 q10 -6 20 0 t20 0 t20 0"/></g>`;

const U38: Unit = {
  id: 'body-african-animals',
  title: B('Meer Afrika-diere en hul habitatte', 'More African animals and their habitats'),
  blurb: B('Seekoei, pikkewyn, gemsbok en flamink: watter huis pas by watter dier?', 'Hippo, penguin, gemsbok and flamingo: which home suits which animal?'),
  pic: 'giraffe',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: NST, topic: 'Life and Living: Habitats of animals (types of habitat: grassland, forest, river, sea)' },
    { grade: 4, term: 1, subject: NST, topic: 'Life and Living: Habitats of animals (three African wild animals and why they suit their habitats)' },
    { grade: 4, term: 1, subject: NST, topic: 'Life and Living: Habitats of animals (what animals need from a habitat)' },
  ],
  pages: [
    {
      title: B('Habitatte in Afrika', 'Habitats in Africa'),
      text: B(
        'Afrika het baie soorte habitatte. In die grasveld en savanne (soos in Kruger) groei gras en verspreide bome. In die woud is dit koel en skaduryk. Riviere en mere het vars water; die see is sout. In woestyne soos die Namib en Kalahari reën dit selde, en op berge is dit koud en klipperig.\n\nElke habitat het sy eie weer, grond en water, en dus sy eie diere. ŉ Dier woon waar sy liggaam goed daarby pas.',
        'Africa has many kinds of habitat. In the grassland and savanna (as in Kruger) grass and scattered trees grow. In the forest it is cool and shady. Rivers and lakes have fresh water; the sea is salty. In deserts like the Namib and Kalahari it seldom rains, and on mountains it is cold and rocky.\n\nEach habitat has its own weather, soil and water, and so its own animals. An animal lives where its body suits the place well.',
      ),
      pic: 'mountain',
    },
    {
      title: B('Savanne-reuse: olifant en kameelperd', 'Savanna giants: elephant and giraffe'),
      text: B(
        'Die olifant bly in die savanne en woude. ŉ Groot olifant eet ongeveer 150 kg plante per dag en drink baie water, daarom het hy ŉ habitat met riviere en genoeg plante nodig. Sy slurp pak kos, drink en groet.\n\nDie kameelperd bly in die savanne waar daar doringbome is. Sy lang nek laat hom blare hoog in die bome eet waar ander diere nie kan bykom nie. Hy kry baie van sy water uit die blare.',
        'The elephant lives in savanna and forests. A big elephant eats about 150 kg of plants a day and drinks a lot of water, so it needs a habitat with rivers and plenty of plants. Its trunk grabs food, drinks and greets.\n\nThe giraffe lives in the savanna where there are thorn trees. Its long neck lets it eat leaves high in the trees where other animals cannot reach. It gets much of its water from the leaves.',
      ),
      pic: 'elephant',
    },
    {
      title: B('Water en kus: seekoei, flamink en pikkewyn', 'Water and coast: hippo, flamingo and penguin'),
      text: B(
        'Die seekoei bly bedags in riviere en mere om koel te bly en sy vel teen die son te beskerm. Snags loop hy op land om gras te eet.\n\nDie kleiner flamink woon in vlak mere en soutpanne. Met sy gekromde bek filter hy alge uit die water, en hy bou sy nes op modderbanke.\n\nDie Afrika-pikkewyn woon aan ons kus en op rotseilande. Hy vang vis in die see en bou sy nes op land of in gate in die grond, waar sy kleintjies veilig is.',
        'The hippo lives in rivers and lakes by day to stay cool and to protect its skin from the sun. At night it walks on land to eat grass.\n\nThe lesser flamingo lives in shallow lakes and salt pans. With its curved bill it filters algae out of the water, and it builds its nest on mudflats.\n\nThe African penguin lives on our coast and on rocky islands. It catches fish in the sea and nests on land or in holes in the ground, where its chicks are safe.',
      ),
      pic: 'penguin',
    },
    {
      title: B('Woestyn en berg: gemsbok en klipspringer', 'Desert and mountain: gemsbok and klipspringer'),
      text: B(
        'Die gemsbok (oryx) leef in die Kalahari en Namib. Hy kan lank sonder om te drink klaarkom, want hy kry water uit droë gras en graaf na wortels en tsammas (wilde meloene). Sy liggaam kan hitte verdra.\n\nDie klipspringer bly op klipperige koppies. Sy hoewe is klein en loop op die punte, so hy klim vinnig en veilig tussen klippe, waar roofdiere hom moeilik kan volg.',
        'The gemsbok (oryx) lives in the Kalahari and Namib. It can go a long time without drinking, because it gets water from dry grass and digs for roots and wild melons (such as tsamma melons). Its body can stand heat.\n\nThe klipspringer lives on rocky hills. Its hooves are small and it walks on the tips, so it climbs quickly and safely among rocks, where predators find it hard to follow.',
      ),
      pic: 'desert',
    },
    {
      title: B('ŉ Kaart van habitatte', 'A map of habitats'),
      text: B(
        'Hier is ses habitatte langs mekaar. Tik op die kolletjies. Watter van die diere wat jy geleer het, sou hier bly? Wat sou dit nodig hê?',
        'Here are six habitats side by side. Tap the dots. Which of the animals you have learned about would live here? What would it need?',
      ),
      diagram: {
        svg: MAP,
        parts: [
          { id: 'mountain', x: 62, y: 100, name: B('Berg', 'Mountain'), info: B('Koud, klipperig en baie wind. Klipspringers en klipdassies leef hier.', 'Cold, rocky and windy. Klipspringers and rock hyraxes live here.') },
          { id: 'grassland', x: 80, y: 186, name: B('Grasveld en savanne', 'Grassland and savanna'), info: B('Gras en bome met plek om te sien. Sebras, kameelperde en olifante leef hier.', 'Grass and trees with room to see far. Zebras, giraffes and elephants live here.') },
          { id: 'forest', x: 174, y: 158, name: B('Woud', 'Forest'), info: B('Koel en vogtig met baie skaduwee. Baie voëls en bosbokke leef hier.', 'Cool and moist with lots of shade. Many birds and bushbuck live here.') },
          { id: 'desert', x: 340, y: 210, name: B('Woestyn', 'Desert'), info: B('Warm en droog. Gemsbokke en meerkatte is hier aangepas.', 'Hot and dry. Gemsbok and meerkats are suited to it.') },
          { id: 'river', x: 196, y: 214, name: B('Rivier', 'River'), info: B('Vars water. Seekoeie, krokodille en visse leef hier.', 'Fresh water. Hippos, crocodiles and fish live here.') },
          { id: 'sea', x: 70, y: 262, name: B('See en kus', 'Sea and coast'), info: B('Sout water. Pikkewyne en robbe leef aan die kus.', 'Salt water. Penguins and seals live on the coast.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Wat is ŉ habitat?', 'What is a habitat?'], ['Die plek waar ŉ plant of dier leef', 'The place where a plant or animal lives'], [['ŉ Dier se lys van al sy gunstelingkos', 'An animal’s list of all its favourite foods'], ['Die kleur van ŉ dier se pels', 'The colour of an animal’s fur'], ['ŉ Plek waar diere vir mense gewys word', 'A place where animals are shown to people']], ['Elke dier het ŉ habitat.', 'Every animal has a habitat.']),
    k(1, ['In watter habitat leef ŉ seekoei bedags?', 'In which habitat does a hippo live by day?'], ['In riviere en mere', 'In rivers and lakes'], [['In die droë woestyn', 'In the dry desert'], ['Op sneeubedekte bergtoppe', 'On snow-covered mountain tops'], ['In ŉ koel bosgrond', 'In a cool forest floor']], ['Die water hou hom koel.', 'The water keeps him cool.'], 'hippopotamus'),
    k(1, ['Waar bou die Afrika-pikkewyn sy nes?', 'Where does the African penguin build its nest?'], ['Op land aan die kus', 'On land along the coast'], [['In die kruin van ŉ doringboom', 'In the top of a thorn tree'], ['In ŉ rivier in die berge', 'In a river in the mountains'], ['In die middel van ŉ woestyn', 'In the middle of a desert']], ['Hy vang vis in die see maar nes op land.', 'He catches fish in the sea but nests on land.'], 'penguin'),
    k(1, ['Watter dier eet blare hoog in doringbome?', 'Which animal eats leaves high in thorn trees?'], ['Die kameelperd', 'The giraffe'], [['Die seekoei van die rivier', 'The hippo of the river'], ['Die pikkewyn', 'The penguin'], ['Die gemsbok', 'The gemsbok']], ['Sy lang nek help hom bykom.', 'His long neck helps him reach.'], 'giraffe'),
    k(2, ['Wat het ŉ dier van sy habitat nodig?', 'What does an animal need from its habitat?'], ['Kos, water, skuiling, ŉ plek vir kleintjies en veiligheid', 'Food, water, shelter, a place for young and safety'], [['Net kos en water, solank daar ŉ mooi uitsig is', 'Only food and water, as long as there is a nice view'], ['Net water en ŉ warm plek om in die son te lê', 'Only water and a warm place for lying in the sun'], ['Net ŉ plek om te speel en te slaap, sonder kos', 'Only a place to play and to sleep, with no need for food']], ['As een ontbreek, moet die dier trek of dit sterf.', 'If one is missing, the animal must move or it dies.']),
    k(2, ['Hoekom bly ŉ seekoei bedags in die water?', 'Why does a hippo stay in the water by day?'], ['Om koel te bly en sy vel te beskerm', 'To stay cool and protect his skin'], [['Om die gras te eet wat op die rivierbodem groei', 'To eat the grass that grows on the river bottom'], ['Om ver oor die oop veld te kan sien', 'To be able to see far across the open veld'], ['Om met die pikkewyne te speel', 'To play with the penguins']], ['Hy het ŉ sagte vel wat maklik brand.', 'He has soft skin that burns easily.']),
    k(2, ['Waarmee filter ŉ flamink alge uit die water?', 'What does a flamingo use to filter algae from the water?'], ['Sy gekromde bek', 'His curved bill'], [['Sy lang, dun nek', 'His long thin neck'], ['Sy pienk vere en pote', 'His pink feathers and legs'], ['Sy dun pote', 'His thin legs']], ['Die bek het fyn plaatjies wat alge uit die water sif.', 'The bill has fine plates that sift algae from the water.'], 'flamingo'),
    k(2, ['Hoeveel plante eet ŉ groot olifant ongeveer per dag?', 'About how much plant food does a big elephant eat per day?'], ['Ongeveer 150 kg', 'About 150 kg'], [['Ongeveer 1 kg', 'About 1 kg'], ['Ongeveer 5 kg', 'About 5 kg'], ['Ongeveer 1 000 kg', 'About 1 000 kg']], ['ŉ Olifant is baie groot en het baie kos nodig.', 'An elephant is huge and needs a lot of food.'], 'elephant'),
    k(2, ['Waar leef die gemsbok?', 'Where does the gemsbok live?'], ['In die Kalahari en Namib', 'In the Kalahari and Namib'], [['Aan die kus naby Kaapstad en Saldanha', 'On the coast near Cape Town and Saldanha'], ['In die koel woude rondom Knysna', 'In the cool forests around Knysna'], ['Op ŉ eiland in ŉ rivier', 'On an island in a river']], ['Dit is ŉ woestyndier.', 'It is a desert animal.']),
    k(2, ['Waarom het die klipspringer klein hoewe wat op die punte loop?', 'Why does the klipspringer have small hooves that walk on the tips?'], ['Om vinnig en veilig op klippe te klim', 'To climb quickly and safely on rocks'], [['Om diep gate in die sand te grawe en daarin weg te kruip', 'To dig deep holes in the sand and hide in them'], ['Om vinnig deur diep riviere te swem', 'To swim fast across the deep rivers'], ['Om blare in bome te pluk', 'To pick leaves in trees']], ['Klein hoewe gryp die klip.', 'Small hooves grip the stone.']),
    k(3, ['Waarom het ŉ olifant ŉ habitat met riviere nodig?', 'Why does an elephant need a habitat with rivers?'], ['Hy drink baie en moet gereeld kan drink', 'He drinks a lot and must drink regularly'], [['Hy leef net in die water, soos ŉ groot vis', 'He lives only in the water, like a big fish'], ['Die rivierwater laat sy slurp langer groei', 'The river water makes his trunk grow longer'], ['Hy kan glad nie goed op droë grond loop nie', 'He cannot walk well on dry land at all']], ['Olifante drink baie water per dag.', 'Elephants drink a lot of water a day.']),
    k(3, ['Waarom pas ŉ gemsbok by die woestyn?', 'Why is a gemsbok suited to the desert?'], ['Hy het min water nodig en vind dit in plante', 'He needs little water and finds it in plants'], [['Hy eet net visse wat hy in riviere vang', 'He eats only fish that he catches in the rivers'], ['Hy het ŉ dik jas wat die koue buite hou', 'He has a thick coat that keeps out the cold'], ['Hy slaap die meeste van die jaar onder die grond', 'He sleeps underground for most of the year']], ['Woestyndiere spaar water.', 'Desert animals save water.']),
    k(3, ['Watter habitat het koel skaduwee en baie vogtigheid?', 'Which habitat is cool, shady and moist?'], ['Die woud', 'The forest'], [['Die woestyn', 'The desert'], ['Die rotsberg', 'The rock mountain'], ['Die oop grasveld', 'The open grassland']], ['Die bome gee skaduwee en hou water vas.', 'The trees give shade and hold water.']),
    k(3, ['Waarom bou die Afrika-pikkewyn sy nes in gate in die grond?', 'Why does the African penguin nest in holes in the ground?'], ['Dit hou kuikens koel en veilig teen voëls', 'It keeps chicks cool and safe from birds'], [['Dit is naby al die kos in die see', 'It is close to all of the food in the sea'], ['Dit gee uitsig oor die hele kus', 'It gives a view over the whole coast'], ['Dit hou die eiers in die water', 'It keeps the eggs in the water']], ['ŉ Gat is skuiling en veiligheid.', 'A hole is shelter and safety.']),
    k(3, ['Watter dier hoort by die rivier en die see: ŉ seekoei of ŉ pikkewyn?', 'Which animal belongs to the river and which to the sea: hippo or penguin?'], ['Seekoei by die rivier, pikkewyn by die see', 'Hippo to the river, penguin to the sea'], [['Seekoei by die see, pikkewyn by die rivier', 'Hippo to the sea, penguin to the river'], ['Albei by die rivier', 'Both to the river'], ['Albei by die berg', 'Both to the mountain']], ['Seekoeie leef in vars water, pikkewyne in see.', 'Hippos live in fresh water, penguins in the sea.']),
    k(3, ['Hoekom is ŉ flamink se bek gekrom?', 'Why is a flamingo’s bill curved?'], ['Dit sif alge uit die water', 'It sifts algae out of the water'], [['Dit krap in die grond vir wortels', 'It scratches in the ground for roots'], ['Dit kraak harde neute oop', 'It cracks open hard nuts'], ['Dit bou neste uit takkies', 'It builds nests from twigs']], ['Die vorm help hom om te eet.', 'The shape helps him to eat.']),
    k(4, ['ŉ Droogte laat ŉ rivier opdroog. Wat gebeur eerste met die seekoeie wat daar leef?', 'A drought dries up a river. What happens first to the hippos that live there?'], ['Hulle moet trek om water te soek of hulle sterf', 'They must move to find water or they die'], [['Hulle begin in die woestyn bly', 'They start living in the desert'], ['Hulle word pikkewyne', 'They turn into penguins'], ['Hulle bly net so omdat hulle nie water nodig het nie', 'They stay as they are, because they do not need water']], ['Sonder water kan ŉ seekoei nie leef nie.', 'Without water a hippo cannot live.']),
    k(4, ['Watter dier sal in ŉ habitat sonder bome sukkel?', 'Which animal would struggle in a habitat with no trees?'], ['Die kameelperd, wat blare in bome eet', 'The giraffe, which eats leaves in trees'], [['Die gemsbok, wat gras eet en na wortels graaf', 'The gemsbok, which eats grass and digs for roots'], ['Die pikkewyn, wat vis eet', 'The penguin, which eats fish'], ['Die seekoei, wat in water leef', 'The hippo, which lives in water']], ['Die kameelperd hang van bome af vir kos.', 'The giraffe depends on trees for food.']),
    k(4, ['ŉ Habitat het kos, water en veiligheid, maar geen plek vir kleintjies nie. Wat sal waarskynlik gebeur?', 'A habitat has food, water and safety, but no place to raise young. What will probably happen?'], ['Hulle kan nie daar broei nie en sal trek of uitsterf', 'They cannot breed there and will move or die out'], [['Die diere sal vinniger groei in die ekstra ruimte', 'The animals will grow faster in the extra space'], ['Die diere sal niks nodig hê nie en vir ewig daar woon', 'The animals will need nothing and live there for ever'], ['Meer diere sal daar kom woon en broei', 'More animals will come to live there and breed']], ['Al vyf behoeftes moet daar wees.', 'All five needs must be present.']),
    k(4, ['Waarom sal ŉ pikkewyn nie in die Kalahari kan leef nie?', 'Why could a penguin not live in the Kalahari?'], ['Daar is geen see nie, en dis warm en droog', 'There is no sea, and it is hot and dry'], [['Dit is daar in winter en somer baie te koud', 'It is far too cold there in winter and summer'], ['Daar is te veel water daar', 'There is too much water there'], ['Pikkewyne eet net gras', 'Penguins eat only grass']], ['Die habitat gee nie wat hy nodig het nie.', 'The habitat does not give what he needs.']),
    k(4, ['Watter dier hang van water én van gras af, en leef naby ŉ rivier?', 'Which animal depends on both water and grass, and lives near a river?'], ['Die seekoei', 'The hippo'], [['Die pikkewyn', 'The penguin'], ['Die klipspringer', 'The klipspringer'], ['Die flamink', 'The flamingo']], ['Die seekoei bly in die water en eet gras op land.', 'The hippo stays in the water and eats grass on land.']),
    k(5, ['Drie diere: A eet blare hoog in bome, B eet gras en drink gereeld, C vang vis in die see. Watter habitatte pas by hulle?', 'Three animals: A eats leaves high in trees, B eats grass and drinks often, C catches fish in the sea. Which habitats suit them?'], ['A savanne, B grasveld, C kus', 'A savanna, B grassland, C coast'], [['A kus, B woestyn sonder water, C woud', 'A coast, B desert with no water, C forest'], ['A woestyn, B bergtop, C rivier', 'A desert, B mountain top, C river'], ['Hulle sou almal presies by dieselfde habitat pas', 'They would all suit just the same habitat']], ['Pas elke dier se kos en water by die habitat.', 'Match each animal’s food and water to the habitat.']),
    k(5, ['Waarom is dit slim vir mense om ŉ wetland of rivier te beskerm as ons seekoeie en flaminke wil hou?', 'Why is it wise for people to protect a wetland or river if we want to keep hippos and flamingos?'], ['Hul habitat gee hulle kos, water en veiligheid', 'Their habitat gives them food, water and safety'], [['Diere kan enige plek bly, so dit maak nie saak nie', 'Animals can live anywhere, so it does not matter'], ['Rivierwater is nie regtig vir diere nodig nie', 'River water is not really needed by animals'], ['Mense kan die diere self voed met water uit kraantjies', 'People can feed the animals themselves with water from taps']], ['Om habitatte te beskerm is om diere te beskerm.', 'To protect habitats is to protect animals.']),
    k(5, ['ŉ Leerder sê: “ŉ Olifant kan in die woestyn leef, want dit is groot en sterk.” Wat is reg?', 'A learner says: “An elephant can live in the desert because it is big and strong.” What is right?'], ['Hy het baie kos en water nodig en die woestyn het min', 'He needs lots of food and water and the desert has little'], [['Reg: groot en sterk diere het nie veel water nodig nie', 'Right: big and strong animals do not need much water'], ['Reg: die woestyn het baie riviere en mere vir hom', 'Right: the desert has many rivers and lakes for him'], ['Reg: groot en sterk diere het nie veel water of kos nodig nie', 'Right: big and strong animals do not need much water or food']], ['Grootte maak nie ŉ dier geskik vir ŉ habitat nie; wat die habitat gee, doen.', 'Size does not make an animal suited to a habitat; what the habitat gives does.'], 'elephant'),
  ],
};

// ───────────────── Unit 39: indigenous plants and what people use them for ─────────────────

const BAOBAB = `
<rect x="0" y="0" width="400" height="300" fill="#fbeed3"/>
<rect x="0" y="262" width="400" height="38" fill="#d9b98c" stroke="#333" stroke-width="2"/>
<circle cx="344" cy="46" r="22" fill="#ffd36a" stroke="#333" stroke-width="2"/>
<path d="M150 266 C140 240 150 180 156 150 C158 130 150 112 150 102 C176 90 222 90 246 102 C246 112 240 130 244 150 C250 180 262 240 250 266Z" fill="#a89580" stroke="#333" stroke-width="3" stroke-linejoin="round"/>
<g fill="none" stroke="#7b6a58" stroke-width="2"><path d="M170 140 C176 180 172 220 168 258M198 120 C204 170 200 220 200 262M226 140 C220 180 226 220 232 258"/></g>
<g fill="none" stroke="#333" stroke-linecap="round"><path d="M164 106 C140 90 112 80 96 56" stroke-width="12"/><path d="M164 106 C140 90 112 80 96 56" stroke="#a89580" stroke-width="8"/><path d="M200 100 C198 80 196 60 200 36" stroke-width="12"/><path d="M200 100 C198 80 196 60 200 36" stroke="#a89580" stroke-width="8"/><path d="M236 106 C262 92 290 82 306 58" stroke-width="12"/><path d="M236 106 C262 92 290 82 306 58" stroke="#a89580" stroke-width="8"/></g>
<g fill="#6fbf5a" stroke="#333" stroke-width="2"><circle cx="92" cy="50" r="14"/><circle cx="108" cy="66" r="10"/><circle cx="200" cy="28" r="15"/><circle cx="184" cy="44" r="10"/><circle cx="310" cy="52" r="14"/><circle cx="292" cy="70" r="10"/></g>
<g stroke="#333" stroke-width="2"><path d="M120 76 v26" fill="none"/><ellipse cx="120" cy="116" rx="11" ry="17" fill="#b59a6c"/><path d="M276 80 v22" fill="none"/><ellipse cx="276" cy="114" rx="11" ry="17" fill="#b59a6c"/></g>
<g fill="#fff" stroke="#333" stroke-width="2"><circle cx="256" cy="104" r="10"/><circle cx="256" cy="104" r="4.5" fill="#ffe27a"/></g>
<ellipse cx="76" cy="276" rx="22" ry="8" fill="#c7a77a"/>`;

const U39: Unit = {
  id: 'body-indigenous-plants',
  title: B('Inheemse plante en wat mense daarmee doen', 'Indigenous plants and what people do with them'),
  blurb: B('Rooibos, maroela, kremetart en spekboom: plante wat ons voed en dra, en die kennis daaragter.', 'Rooibos, marula, baobab and spekboom: plants that feed and clothe us, and the knowledge behind them.'),
  pic: 'herb',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 1, subject: NST, topic: 'Life and Living: Plants and animals on Earth (indigenous plants of South Africa)' },
    { grade: 5, term: 2, subject: NST, topic: 'Matter and Materials: Processed materials (traditional African processing of plant materials: baskets, mats, grass roofs)' },
    { grade: 4, term: 1, subject: NST, topic: 'Specific Aim 3: Science, technology and society (indigenous knowledge and care for the environment)' },
  ],
  pages: [
    {
      title: B('Inheems en uitheems', 'Indigenous and alien'),
      text: B(
        'ŉ Inheemse plant kom van nature in ŉ gebied voor. Die koningsprotea, aalwyne, spekboom en maroela is inheems aan Suid-Afrika. ŉ Uitheemse plant kom van ŉ ander land af. As dit begin versprei en inheemse plante verdring, is dit ŉ indringer, soos die waterhiasint.\n\nMense in Suid-Afrika gebruik al duisende jare inheemse plante vir kos, materiaal en medisyne. Hierdie kennis is van ouers en oumas oorgedra. Dit is inheemse kennis, en dit verdien respek.',
        'An indigenous plant occurs naturally in an area. The king protea, aloes, spekboom and marula are indigenous to South Africa. An alien plant comes from another country. If it starts to spread and crowd out indigenous plants, it is an invader, like the water hyacinth.\n\nPeople in South Africa have used indigenous plants for thousands of years for food, materials and medicine. This knowledge was passed down from parents and grandparents. It is indigenous knowledge, and it deserves respect.',
      ),
      pic: 'herb',
    },
    {
      title: B('Plante wat ons eet en drink', 'Plants we eat and drink'),
      text: B(
        'Die maroela is ŉ inheemse boom. Sy geel vrugte word geëet en tot drank gemaak, en die pit gee olie. Olifante is baie lief vir maroelas.\n\nDie kremetartboom (baobab) se vrug heet “apieraap-brood”. Sy droë, meelagtige pulp is ryk aan vitamien C en word in drankies gebruik.\n\nRooibos is ŉ struik van die Cederberg. Die blare word gesny, nat gemaak en in die son laat “fermenteer” om rooi te word, dan gedroog tot tee. Rooibos bevat van nature geen kafeïen nie.',
        'The marula is an indigenous tree. Its yellow fruits are eaten and made into drinks, and the kernel gives oil. Elephants love marulas.\n\nThe baobab tree’s fruit is called “monkey bread”. Its dry, powdery pulp is rich in vitamin C and is used in drinks.\n\nRooibos is a shrub from the Cederberg. The leaves are cut, wetted and left in the sun to “ferment” until they turn red, then dried to make tea. Rooibos naturally contains no caffeine.',
      ),
      pic: 'hot-beverage',
      fun: B('ŉ Kremetartboom kan meer as 1 000 jaar oud word en baie duisend liter water in sy dik stam stoor.', 'A baobab can live for more than 1 000 years and store thousands of litres of water in its thick trunk.'),
    },
    {
      title: B('Plante vir gesondheid, huise en handwerk', 'Plants for health, homes and crafts'),
      text: B(
        'Aloe ferox, die bitteraalwyn, het ŉ bitter sap wat al lank in tradisionele medisyne gebruik word. Boegoe, ŉ fynbosplant, het ŉ sterk geur en is deur die Khoi-San vir baie dinge gebruik. Moenie ooit self plante as medisyne gebruik sonder om ŉ dokter of kenner te vra nie, want sommige is giftig.\n\nGras word vir dekgrasdakke gebruik, riete en palmblare vir matte en mandjies. Die Nama maak matjieshuise van gevlegte matte oor ŉ raam van takke. Die raam van takke is ŉ raamwerk van stutte.',
        'Aloe ferox, the bitter aloe, has a bitter sap that has long been used in traditional medicine. Buchu, a fynbos plant, has a strong smell and was used by the Khoi-San for many things. Never use plants as medicine yourself without asking a doctor or an expert, because some are poisonous.\n\nGrass is used for thatched roofs, reeds and palm leaves for mats and baskets. The Nama build matjieshuise from woven mats over a frame of branches. That is also a frame of struts.',
      ),
      pic: 'basket',
    },
    {
      title: B('Versigtig en met respek gebruik', 'Use with care and respect'),
      text: B(
        'Wie plante oes, moet dit so doen dat die plant kan bly leef. As jy die bas heeltemal rondom ŉ boom afstrip, sterf die boom. Neem eerder ŉ strook aan een kant. Pluk net so veel blare as wat jy nodig het en trek nie die hele plant uit nie.\n\nProe of gebruik nooit ŉ plant wat jy nie ken nie. Vra toestemming as die plant op ander mense se grond groei. Deel kennis met eerbied vir die mense wat dit ontdek het. Plant inheemse plante in jou tuin: hulle gebruik minder water en voed plaaslike insekte en voëls.',
        'Whoever harvests plants must do it so that the plant can stay alive. If you strip the bark all the way round a tree, the tree dies. Rather take a strip from one side. Pick only as many leaves as you need and do not pull up the whole plant.\n\nNever taste or use a plant you do not know. Ask permission if the plant grows on other people’s land. Share knowledge with respect for the people who discovered it. Plant indigenous plants in your garden: they use less water and feed local insects and birds.',
      ),
      pic: 'seedling',
    },
    {
      title: B('Die kremetartboom', 'The baobab tree'),
      text: B(
        'Die kremetartboom lyk of dit onderstebo geplant is: sy takke sonder blare lyk soos wortels. Tik op die kolletjies om te leer waarom hierdie boom so besonders is.',
        'The baobab looks as if it were planted upside down: its bare branches look like roots. Tap the dots to learn why this tree is so special.',
      ),
      diagram: {
        svg: BAOBAB,
        parts: [
          { id: 'trunk', x: 198, y: 190, name: B('Dik stam', 'Thick trunk'), info: B('Die stam stoor duisende liters water vir die droë seisoen.', 'The trunk stores thousands of litres of water for the dry season.') },
          { id: 'branches', x: 128, y: 80, name: B('Takke', 'Branches'), info: B('In die winter sonder blare, soos wortels in die lug. Dit is die “onderstebo boom”.', 'Bare in winter, like roots in the air. This is the “upside-down tree”.') },
          { id: 'fruit', x: 120, y: 116, name: B('Vrug', 'Fruit'), info: B('Die vrug het ŉ harde dop en ŉ droë, suur-soet pulp met baie vitamien C.', 'The fruit has a hard shell and a dry, sweet-sour pulp with lots of vitamin C.') },
          { id: 'flower', x: 256, y: 104, name: B('Blom', 'Flower'), info: B('Groot wit blomme maak snags oop en word deur vrugtevlermuise bestuif.', 'Large white flowers open at night and are pollinated by fruit bats.') },
          { id: 'bark', x: 228, y: 230, name: B('Bas', 'Bark'), info: B('Dit het vesel wat mense gebruik om tou en matte te maak.', 'It has fibres that people use to make rope and mats.') },
          { id: 'leaves', x: 200, y: 28, name: B('Blare', 'Leaves'), info: B('Die boom het net blare in die reënseisoen.', 'The tree only has leaves in the rainy season.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Wat beteken “inheems”?', 'What does “indigenous” mean?'], ['Dit kom van nature in die gebied voor', 'It occurs naturally in the area'], [['Dit is uit ŉ ander land ingevoer', 'It was brought in from another country'], ['Dit groei net in ŉ tuin waar mense dit plant', 'It grows only in a garden where people plant it'], ['Dit is deur mense uitgevind', 'It was invented by people']], ['Inheemse plante het hier ontstaan.', 'Indigenous plants originated here.']),
    k(1, ['Watter plant is inheems aan Suid-Afrika?', 'Which plant is indigenous to South Africa?'], ['Die koningsprotea', 'The king protea'], [['Die waterhiasint', 'The water hyacinth'], ['Die Port Jackson-wilger', 'The Port Jackson willow'], ['Die blougom wat van Australië kom', 'The blue gum from Australia']], ['Die protea is ons nasionale blom.', 'The protea is our national flower.']),
    k(1, ['Waarvan word rooibostee gemaak?', 'What is rooibos tea made from?'], ['Die blare van ŉ struik', 'The leaves of a shrub'], [['Die wortels van ŉ boom', 'The roots of a tree'], ['Die blomme van ŉ gras', 'The flowers of a grass'], ['Die bas van ŉ aalwyn', 'The bark of an aloe']], ['Die blare word gesny en gedroog.', 'The leaves are cut and dried.']),
    k(1, ['Watter dier is lief vir maroelas?', 'Which animal loves marulas?'], ['Die olifant', 'The elephant'], [['Die pikkewyn', 'The penguin'], ['Die krokodil', 'The crocodile'], ['Die flamink', 'The flamingo']], ['Olifante eet die vrugte en versprei die sade.', 'Elephants eat the fruit and spread the seeds.'], 'elephant'),
    k(2, ['Wat is ŉ uitheemse plant?', 'What is an alien plant?'], ['ŉ Plant wat van ŉ ander land af kom', 'A plant that comes from another country'], [['ŉ Plant wat net in baie koue plekke groei', 'A plant that grows only in very cold places'], ['ŉ Plant wat geen sonlig nodig het nie', 'A plant that needs no sunlight'], ['ŉ Plant wat nooit blomme maak nie', 'A plant that never grows flowers']], ['Uitheems beteken van elders.', 'Alien means from elsewhere.']),
    k(2, ['Waarvoor stoor ŉ kremetartboom water in sy dik stam?', 'Why does a baobab store water in its thick trunk?'], ['Vir die lang droë seisoen', 'For the long dry season'], [['Om die wortels nat te hou', 'To keep its roots wet'], ['Om diere te voed met water', 'To feed animals with water'], ['Om swaarder te raak teen wind', 'To get heavier against the wind']], ['Die boom oorleef droogte van sy waterbron.', 'The tree survives drought on its store.']),
    k(2, ['Watter vitamien is kremetartpulp ryk aan?', 'Which vitamin is baobab pulp rich in?'], ['Vitamien C', 'Vitamin C'], [['Vitamien D', 'Vitamin D'], ['Vitamien K', 'Vitamin K'], ['Vitamien B12', 'Vitamin B12']], ['Kremetartpulp is ŉ goeie bron van vitamien C.', 'Baobab pulp is a good source of vitamin C.']),
    k(2, ['Waarvoor word grasdakke gebruik?', 'What are grass roofs used for?'], ['Vir die dak van huise (dekgras)', 'For the roofs of houses (thatch)'], [['Om kos in te pak', 'To pack food in'], ['Om die sterk vloer van ŉ huis te maak', 'To make the strong floor of a house'], ['Om klere van te maak', 'To make clothes from']], ['Dekgras is ŉ natuurlike dakmateriaal.', 'Thatch is a natural roofing material.']),
    k(2, ['Waarmee maak mense matte en mandjies?', 'What do people use to make mats and baskets?'], ['Riete, palmblare en gras', 'Reeds, palm leaves and grass'], [['Klip, sement en sand', 'Stone, cement and sand'], ['Staal, yster en koperdraad', 'Steel, iron and copper wire'], ['Glas, plastiek en rubberbande', 'Glass, plastic and rubber tyres']], ['Hierdie plantvesels buig en hou saam.', 'These plant fibres bend and hold together.'], 'basket'),
    k(2, ['Wat is inheemse kennis?', 'What is indigenous knowledge?'], ['Kennis wat van geslag tot geslag oorgedra word', 'Knowledge handed down through the generations'], [['Net wat in skoolhandboeke neergeskryf is', 'Only what is written down in school textbooks'], ['Wat net een bekende wetenskaplike weet', 'What only one famous scientist knows'], ['Geheime wat niemand mag weet nie', 'Secrets that nobody may know']], ['Dit is deur ouers en oumas geleer.', 'It was taught by parents and grandparents.']),
    k(3, ['Waarom moet ŉ mens nie die bas heeltemal rondom ŉ boom afstrip nie?', 'Why must you not strip the bark all the way round a tree?'], ['Die boom sal sterf', 'The tree will die'], [['Die boom word dan groter', 'The tree will then grow bigger'], ['Die boom kry dan meer blare', 'The tree will then get more leaves'], ['Die bas groei in een dag terug', 'The bark grows back in one day']], ['Kos beweeg deur die bas, so die boom verhonger.', 'Food moves through the bark, so the tree starves.']),
    k(3, ['Wat is waar van rooibostee?', 'What is true of rooibos tea?'], ['Dit bevat van nature geen kafeïen nie', 'It naturally contains no caffeine'], [['Dit bevat baie kafeïen en hou jou wakker', 'It contains a lot of caffeine and keeps you awake'], ['Dit groei net in Noord-Amerika', 'It grows only in North America'], ['Dit word van aalwynsap gemaak', 'It is made from aloe sap']], ['Rooibos kom van die Cederberg.', 'Rooibos comes from the Cederberg.'], 'teapot'),
    k(3, ['Hoekom word die kremetartboom “onderstebo boom” genoem?', 'Why is the baobab called the “upside-down tree”?'], ['Sy takke sonder blare lyk soos wortels', 'Its bare branches look like roots'], [['Sy wortels groei bo die grond uit', 'Its roots grow up out of the ground'], ['Hy groei met sy kop in die grond', 'It grows with its head in the ground'], ['Hy dra al sy vrugte onderaan die stam, naby die grond', 'It carries all its fruit at the bottom of the trunk, near the ground']], ['In die winter is daar geen blare nie.', 'In winter there are no leaves.']),
    k(3, ['Waarom is dit onveilig om ŉ plant te proe of as medisyne te gebruik sonder om te vra?', 'Why is it unsafe to taste a plant or use it as medicine without asking?'], ['Sommige plante is giftig', 'Some plants are poisonous'], [['Alle plante is giftig en kan nie geëet word nie', 'All plants are poisonous and cannot be eaten'], ['Plante het nooit iets wat die liggaam nodig het nie', 'Plants never contain anything the body needs'], ['Dit is net onbeleef, nie gevaarlik nie', 'It is just rude, not dangerous']], ['Sommige giftige plante lyk soos veilige plante.', 'Some plants look like safe ones but are not.'], 'warning'),
    k(3, ['Wat het die Nama se matjieshuis gemeen met ŉ stutraam?', 'What does the Nama matjieshuis have in common with a frame structure?'], ['ŉ Raam van takke met matte daaroor', 'A frame of branches with mats over it'], [['Dit het ŉ dik harde dop soos ŉ slak', 'It has a thick hard shell like a snail has'], ['Dit is van swaar klipblokke gebou', 'It is built from heavy blocks of stone'], ['Dit het geen vorm en geen raam nie', 'It has no shape and no frame at all']], ['Takke is stutte; die matte is die deksel.', 'Branches are struts; the mats are the covering.']),
    k(3, ['Watter dier bestuif die blomme van die kremetartboom snags?', 'Which animal pollinates the flowers of the baobab at night?'], ['Vrugtevlermuise', 'Fruit bats'], [['Heuningbye', 'Honeybees'], ['Suikerbekkies en ander voëls', 'Sunbirds and other birds'], ['Skoenlappers', 'Butterflies']], ['Die blomme maak snags oop.', 'The flowers open at night.'], 'bat'),
    k(4, ['Waarom is inheemse plante goed vir jou tuin?', 'Why are indigenous plants good for your garden?'], ['Hulle pas by die klimaat en gebruik minder water', 'They suit the climate and use less water'], [['Hulle het nooit water nodig as hulle geplant is nie', 'They never need any water once planted'], ['Hulle hou elke dier uit die tuin', 'They keep every animal out of the garden'], ['Hulle groei net waar dit baie sneeu', 'They grow only in places where it snows a lot']], ['Hulle het hier ontwikkel saam met die plaaslike diere.', 'They developed here together with the local animals.']),
    k(4, ['Watter manier om ŉ boom se bas te oes, laat die boom oorleef?', 'Which way of harvesting a tree’s bark lets the tree survive?'], ['ŉ Strook aan een kant te neem', 'Taking a strip from one side only'], [['Die bas heeltemal rondom af te trek', 'Stripping the bark right round'], ['Al die hoof-takke gelyk af te kap', 'Chopping off all the main branches at once'], ['Die boom uit te trek', 'Pulling the tree out']], ['Die boom kan met die bas aan die ander kant voortleef.', 'The tree can keep living with bark on the other side.']),
    k(4, ['Watter plant sou ŉ goeie dak maak?', 'Which plant would make a good roof?'], ['Lang droë dekgras', 'Long dry thatching grass'], [['Vars sap uit die aalwynblare', 'Fresh sap from the aloe leaves'], ['Rooibos in blikkies', 'Rooibos in tins'], ['Maroela-vrugte', 'Marula fruits']], ['Dekgras hou reën uit en is koel.', 'Thatch keeps rain out and stays cool.']),
    k(4, ['Waarom het die kremetartboom net in die reënseisoen blare?', 'Why does the baobab have leaves only in the rainy season?'], ['Dit spaar water deur sy blare te laat val', 'It saves water by dropping its leaves'], [['Blare hou dit warm gedurende die koue winter', 'Leaves keep it warm during the cold winter'], ['Die blare val af as dit reën', 'The leaves fall off when it rains'], ['Die boom het blare nodig om te slaap', 'The tree needs leaves to sleep']], ['Blare verloor water; sonder blare bly meer water oor.', 'Leaves lose water; without leaves more water stays.']),
    k(4, ['Watter stelling oor spekboom is reg?', 'Which statement about spekboom is correct?'], ['ŉ Inheemse vetplant met eetbare, suur blare', 'An indigenous succulent with edible, sour leaves'], [['Dit is ŉ uitheemse indringer wat uit Asië gekom het', 'It is an alien invader that came from Asia'], ['Dit is ŉ lang gras wat mense vir dekgras gebruik', 'It is a tall grass that people use for thatching'], ['Dit is ŉ boom wat net in die see groei', 'It is a tree that grows only in the sea']], ['Spekboom is ŉ Karoo-vetplant wat diere eet.', 'Spekboom is a Karoo succulent that animals eat.']),
    k(5, ['Waarom kan dit ŉ plant erg benadeel as baie mense sy wortels oes?', 'Why could harvesting a plant’s roots seriously harm it if many people do it?'], ['Die plant word uitgetrek en kan nie hergroei nie', 'The plant is pulled up and cannot regrow'], [['Die wortels groei dadelik weer terug', 'The roots grow back again at once'], ['Wortels is nie belangrik vir ŉ plant nie', 'Roots are not important to a plant'], ['Die plant kry dan baie meer sonlig en water', 'The plant then gets much more sunlight and water']], ['Sonder wortels kan ŉ plant nie water opneem nie.', 'Without roots a plant cannot take up water.']),
    k(5, ['ŉ Gemeenskap wil ŉ plant se kennis gebruik om ŉ produk te verkoop. Wat is die regverdigste manier?', 'A company wants to use a community’s plant knowledge to sell a product. Which is the fairest way?'], ['Met hul toestemming en ŉ deel van die wins', 'With their permission and a share of the profits'], [['Die kennis stilweg neem sonder om iemand te vra', 'Take the knowledge quietly without asking anybody'], ['Almal moet vir die produk betaal behalwe die gemeenskap', 'Everybody pays for the product except the community'], ['Die gemeenskap se naam geheim hou', 'Keep the community’s name secret']], ['Mense wat kennis deel, verdien respek en ŉ deel.', 'People who share knowledge deserve respect and a share.'], 'handshake'),
    k(5, ['Twee plekke het dieselfde plante. In een plek oes mense baie plante en laat net ŉ paar groot een staan. Wat sal waarskynlik oor tien jaar gebeur?', 'Two places have the same plants. In one place people harvest many plants and leave just a few big ones. What will probably happen in ten years?'], ['Daar sal minder plante wees, want min kan saad maak', 'There will be fewer plants, because few can make seed'], [['Daar sal meer plante wees, want oes help hulle om te groei', 'There will be more plants, because harvesting helps them grow'], ['Daar sal presies dieselfde getal plante wees', 'There will be exactly the same number of plants'], ['Die plante verander in ander soorte', 'The plants turn into other kinds']], ['Sonder genoeg sade kom daar nie nuwe plante nie.', 'Without enough seeds there are no new plants.']),
  ],
};

export const UNITS_BODY33: Unit[] = [U38, U39];
