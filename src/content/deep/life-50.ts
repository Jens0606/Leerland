// Deep course "life", coverage gap units (Grades 1–3, ages 6–8), part 1: weather chart, seasons and farming, the senses,
// the moon, planets and space travel, growing a seed, plants around us, insects up close.
import { G, Q, U, circ, dp, ell, life, line, path, poly, rect, D } from './fp50kit';
import type { Unit } from './kit';

const MOONS = (() => {
  let s = rect(0, 0, 400, 300, '#2b3a67', 'stroke-width="0"');
  const r = 42;
  [60, 150, 250, 340].forEach((x, i) => {
    s += circ(x, 150, r, '#4a5282', 'stroke="#aab4e8"');
    const y = 150;
    if (i === 1) s += path(`M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r} A${r * 0.55} ${r} 0 0 0 ${x} ${y - r} Z`, '#fff2a8', 'stroke="#fff2a8" stroke-width="1"');
    if (i === 2) s += path(`M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r} Z`, '#fff2a8', 'stroke="#fff2a8" stroke-width="1"');
    if (i === 3) s += circ(x, y, r, '#fff2a8', 'stroke="#fff2a8"');
  });
  return s;
})();
const PLANETS = (() => {
  let s = rect(0, 0, 400, 300, '#e9edf9', 'stroke-width="0"') + circ(0, 150, 62, '#ffd24d');
  const pl: Array<[number, number, string]> = [[100, 5, '#b0a8a0'], [126, 9, '#e8c27a'], [154, 9, '#6ab0ff'], [183, 7, '#e0664a'], [226, 22, '#e8b98a'], [280, 16, '#f0d28a'], [326, 12, '#a8e0e8'], [367, 12, '#6a8be8']];
  pl.forEach(([x, r, c]) => (s += circ(x, 150, r, c)));
  s += ell(280, 150, 30, 7, 'none', 'stroke="#c0903a" stroke-width="3"');
  return s;
})();
const INSECT = (() => {
  let s = '';
  [[170, 140, 145, 95], [190, 138, 190, 85], [210, 140, 235, 95], [170, 160, 145, 205], [190, 162, 190, 215], [210, 160, 235, 205]].forEach(([a, b, c, d]) => (s += line(a, b, c, d, 'stroke-width="4" stroke-linecap="round"')));
  s += line(112, 142, 78, 100, 'stroke-width="3"') + line(112, 158, 78, 200, 'stroke-width="3"');
  s += ell(275, 150, 50, 28, '#a8d89a') + ell(190, 150, 30, 24, '#8fcf80') + circ(130, 150, 22, '#a8d89a');
  s += ell(215, 126, 46, 14, '#cfe8ff', 'transform="rotate(-12 215 126)" opacity="0.85"') + ell(215, 174, 46, 14, '#cfe8ff', 'transform="rotate(12 215 174)" opacity="0.85"');
  s += circ(122, 143, 3, '#333') + circ(122, 157, 3, '#333');
  return s;
})();
const SEASONS = (() => {
  let s = rect(0, 0, 200, 150, '#fff0a8') + rect(200, 0, 200, 150, '#ffd2a1') + rect(200, 150, 200, 150, '#cfe8ff') + rect(0, 150, 200, 150, '#d3f0d3');
  s += circ(100, 75, 26, '#ffc83d');
  for (let i = 0; i < 8; i++) s += line(100 + 34 * Math.cos((i * Math.PI) / 4), 75 + 34 * Math.sin((i * Math.PI) / 4), 100 + 46 * Math.cos((i * Math.PI) / 4), 75 + 46 * Math.sin((i * Math.PI) / 4), 'stroke="#e0a010" stroke-width="3"');
  s += path('M300 40 C340 60 345 100 300 115 C255 100 260 60 300 40 Z', '#e07a2f') + line(300, 45, 300, 125, 'stroke-width="3"');
  s += circ(290, 215, 20, '#ffffff') + circ(315, 210, 24, '#ffffff') + circ(340, 218, 18, '#ffffff');
  [300, 320, 340].forEach((x) => (s += line(x, 250, x - 6, 270, 'stroke="#3a7be0" stroke-width="3"')));
  [[60, 225], [100, 205], [140, 225], [100, 245]].forEach(([x, y]) => (s += circ(x, y, 14, '#f7b6cf')));
  s += circ(100, 225, 11, '#ffd95a') + line(100, 255, 100, 290, 'stroke="#4aa24a" stroke-width="4"');
  return s;
})();

// ================================================================= the weather chart
const U1: Unit = U(
  'life-g-weather-chart',
  'Die weerkaart | The weather chart',
  'Sonnig, reënerig of windstil? | Sunny, rainy or still?',
  'sun-behind-small-cloud',
  [life(1, 1, 'Beginning Knowledge: the weather (daily weather chart, weather and us)')],
  [
    G('Weerwoorde | Weather words', 'Dit kan warm, koud, winderig, sonnig, bewolk, mistig of reënerig wees. | It can be hot, cold, windy, sunny, cloudy, foggy or rainy.', 'sun-behind-cloud'),
    G('Ons weerkaart | Our weather chart', 'Elke dag kyk ons buite en teken ’n simbool: ’n son, ’n wolk of reëndruppels. | Each day we look outside and draw a symbol: a sun, a cloud or raindrops.', 'umbrella-with-rain-drops'),
    G('Wat trek ons aan? | What do we wear?', 'Warm dag: ’n hoed en ligte klere. Koue dag: ’n trui. Reën: ’n reënjas. Kyk nooit reguit na die son nie. | Hot day: a hat and light clothes. Cold day: a jersey. Rain: a raincoat. Never look straight at the sun.', 'sun'),
    G('Weer en ons | Weather and us', 'Op ’n warm dag drink ons baie water en soek skaduwee. In die koue eet ons warm sop. In ’n storm bly ons binne. | On a hot day we drink lots of water and look for shade. In the cold we eat hot soup. In a storm we stay inside.', 'hot-beverage'),
  ],
  [
    Q(1, 'Watter weer het ’n son? | Which weather has a sun?', 'sonnig | sunny', ['reënerig | rainy', 'mistig | foggy', 'koud | cold'], 'Die son skyn. | The sun shines.', 'sun'),
    Q(1, 'Wat teken ons by reën? | What do we draw for rain?', 'reëndruppels | raindrops', ['’n son | a sun', 'sneeuvlokkies | snowflakes', 'wind | wind'], 'Reën val as druppels. | Rain falls as drops.', 'umbrella-with-rain-drops'),
    Q(1, 'Waarna kyk ons nooit reguit nie? | What must we never look at straight?', 'die son | the sun', ['die maan | the moon', 'die reën | the rain', 'die wolke | the clouds'], 'Die son beskadig jou oë. | The sun hurts your eyes.', 'sun'),
    Q(1, 'Waar maak ons die weerkaart? | Where do we make our weather chart?', 'in die klas | in the class', ['in die swembad | in the swimming pool', 'in die bed | in bed', 'op die pad | on the road'], 'Die klas se kaart wys elke dag. | The class chart shows each day.'),
    Q(2, 'Dit reën. Ek trek ’n … aan. | It is raining. I wear a …', 'reënjas | raincoat', ['sonhoed | sun hat', 'swembroek | swimming costume', 'sandale | sandals'], 'Die reënjas hou ons droog. | The raincoat keeps us dry.', 'coat'),
    Q(2, 'Dit is koud. Ek trek ’n … aan. | It is cold. I wear a …', 'trui | jersey', ['sonbril | sunglasses', 'kortbroek | shorts', 'sonhoed | sun hat'], 'Die trui hou warm. | The jersey keeps us warm.', 'scarf'),
    Q(2, 'Wanneer is dit mistig? | When is it foggy?', 'as wolke laag hang | when clouds hang low', ['as dit baie warm en droog is | when it is very hot and dry', 'as dit hard reën | when it rains hard', 'as die son sterk skyn | when the sun is strong'], 'Mis is ’n wolk by die grond. | Fog is a cloud at the ground.'),
    Q(2, 'Wat doen ons op ’n warm dag? | What do we do on a hot day?', 'drink water | drink water', ['dra ’n jas | wear a coat', 'sit by die vuur | sit by the fire', 'eet warm sop | eat hot soup'], 'Water help ons koel bly. | Water helps us stay cool.', 'droplet'),
    Q(2, 'Wat wys die wolk-simbool? | What does the cloud symbol show?', 'bewolk | cloudy', ['baie sonnig | very sunny', 'koud | cold', 'warm | hot'], 'Wolke bedek die lug. | Clouds cover the sky.', 'cloud'),
    Q(3, 'Dit is warm en sonnig. Wat is ’n goeie idee? | It is hot and sunny. What is a good idea?', 'dra ’n hoed | wear a hat', ['dra ’n trui | wear a jersey', 'dra stewels | wear boots', 'bly in die son | stay in the sun'], 'Ons beskerm ons koppe. | We protect our heads.', 'womans-hat'),
    Q(3, 'Wat doen ons in ’n donderstorm? | What do we do in a thunderstorm?', 'bly binne | stay inside', ['speel buite | play outside', 'staan onder ’n boom | stand under a tree', 'swem | swim'], 'Weerlig kan seermaak. | Lightning can hurt.', 'cloud-with-lightning-and-rain'),
    Q(3, 'Wat wys ’n weerkaart? | What does a weather chart show?', 'die weer elke dag | the weather each day', ['die tyd | the time', 'die datum alleen | only the date', 'wie vandag afwesig is | who is absent today'], 'Een simbool vir elke dag. | One symbol for each day.'),
    Q(3, 'Waar dra ons ’n sonhoed? | When do we wear a sun hat?', 'op ’n sonnige dag | on a sunny day', ['op ’n reënerige dag | on a rainy day', '’s nags | at night', 'in die bad | in the bath'], 'Die hoed gee skaduwee. | The hat gives shade.'),
    Q(3, 'Watter dag is die koudste? | Which day is the coldest?', 'sneeu en wind | snow and wind', ['sonnig en baie warm | sunny and very hot', 'warm | hot', 'bewolk | cloudy'], 'Wind en sneeu is koud. | Wind and snow are cold.'),
    Q(4, 'Ons het 5 dae gekyk: 3 sonnig, 1 reën, 1 wolk. Hoeveel dae sonnig? | We looked for 5 days: 3 sunny, 1 rain, 1 cloud. How many sunny days?', '3 | 3', ['1 | 1', '5 | 5', '4 | 4'], 'Tel die son-simbole. | Count the sun symbols.'),
    Q(4, 'Dit reën al drie dae. Wat is die weerkaart se simbool? | It has rained for three days. What symbol is on the chart?', '3 reën-simbole | 3 rain symbols', ['3 son-simbole | 3 sun symbols', '3 wolk-simbole | 3 cloud symbols', 'geen simbole | no symbols'], 'Een simbool vir elke dag. | One symbol for each day.'),
    Q(4, 'Hoekom eet ons koue roomys op ’n warm dag? | Why do we eat cold ice cream on a hot day?', 'dit maak ons koel | it cools us', ['dit is warm | it is hot', 'dit is blou | it is blue', 'dit maak ons moeg | it makes us tired'], 'Koud kos koel ons af. | Cold food cools us down.', 'soft-ice-cream'),
    Q(5, 'Dit is koud, nat en winderig. Wat trek ons aan? | It is cold, wet and windy. What do we wear?', 'jas en reënjas | coat and raincoat', ['hoed en kortbroek | hat and shorts', 'swembroek en sonhoed | swimming costume and hat', 'sandale en hoed | sandals and hat'], 'Ons het warm en droog nodig. | We need warm and dry.'),
  ],
);

// ================================================================= seasons and farming
const U2: Unit = U(
  'life-g-seasons-farming',
  'Vier seisoene | Four seasons',
  'Wat doen boere en diere in elke seisoen? | What do farmers and animals do in each season?',
  'leaf-fluttering-in-wind',
  [life(2, 2, 'Beginning Knowledge: seasons (effect on clothes, food, activities, growth, animals)')],
  [
    G('Die vier seisoene | The four seasons', 'Somer, herfs, winter en lente. In Suid-Afrika is Desember somer. Junie is winter. | Summer, autumn, winter and spring. In South Africa December is summer. June is winter.', undefined, 'Die seisoene wissel elke jaar. | The seasons repeat every year.', D(SEASONS, [dp('su', 100, 75, 'Somer | Summer', 'Warm en lank dag. | Warm with long days.'), dp('au', 300, 75, 'Herfs | Autumn', 'Blare word bruin. Oes. | Leaves turn brown. Harvest.'), dp('wi', 300, 225, 'Winter | Winter', 'Koud. Reën of ryp. | Cold. Rain or frost.'), dp('sp', 100, 225, 'Lente | Spring', 'Blomme en saad. | Flowers and seeds.')])),
    G('Plante en die boer | Plants and the farmer', 'In die lente saai die boer saad. In die somer groei die plante. In die herfs is die oes. In die winter rus die land. | In spring the farmer sows seeds. In summer the plants grow. In autumn is the harvest. In winter the field rests.', 'sheaf-of-rice'),
    G('Diere en die seisoene | Animals and the seasons', 'In die lente skeer die boer die skape en bou voëls nes. Skape word gedip teen bosluise. Swaeltjies vlieg in die somer na ons toe en in die winter weg. | In spring the farmer shears the sheep and birds build nests. Sheep are dipped against ticks. Swallows fly to us in summer and away in winter.', 'ewe'),
    G('Klere, kos en speel | Clothes, food and play', 'In die somer swem ons en eet vrugte. In die winter dra ons truie en drink warm sop. | In summer we swim and eat fruit. In winter we wear jerseys and drink hot soup.', 'sunflower'),
  ],
  [
    Q(1, 'Hoeveel seisoene is daar? | How many seasons are there?', '4 | 4', ['2 | 2', '3 | 3', '12 | 12'], 'Somer, herfs, winter, lente. | Summer, autumn, winter, spring.'),
    Q(1, 'Watter seisoen is Desember in Suid-Afrika? | Which season is December in South Africa?', 'somer | summer', ['winter | winter', 'herfs | autumn', 'lente | spring'], 'Dit is warm in Desember. | It is hot in December.'),
    Q(1, 'Wanneer saai die boer saad? | When does the farmer sow seeds?', 'in die lente | in spring', ['in die winter | in winter', 'in die herfs | in autumn', 'nooit | never'], 'Die lente is saaityd. | Spring is sowing time.', 'seedling'),
    Q(1, 'Watter seisoen is koud? | Which season is cold?', 'winter | winter', ['somer | summer', 'lente | spring', 'Desember | December'], 'Winter is koud. | Winter is cold.'),
    Q(2, 'In watter seisoen is die oes? | In which season is the harvest?', 'herfs | autumn', ['lente | spring', 'somer | summer', 'winter | winter'], 'Herfs: die oes. | Autumn: the harvest.', 'sheaf-of-rice'),
    Q(2, 'Wat gebeur in die somer met plante? | What happens to plants in summer?', 'hulle groei | they grow', ['hulle slaap | they sleep', 'hulle word gesaai | they are sown', 'hulle vries | they freeze'], 'Warm en nat laat plante groei. | Warmth and water make plants grow.'),
    Q(2, 'Wat doen ons in die winter aan? | What do we wear in winter?', 'truie | jerseys', ['swembroeke | swimming costumes', 'kortbroeke | shorts', 'sonbrille | sunglasses'], 'Dit is koud. | It is cold.'),
    Q(2, 'Wat doen die boer met die skape? | What does the farmer do to the sheep?', 'skeer | shear', ['bak | bake', 'verf | paint', 'hardloop | run'], 'Die wol word afgesny. | The wool is cut off.', 'ewe'),
    Q(2, 'Wat maak voëls in die lente? | What do birds make in spring?', 'neste | nests', ['sop | soup', 'winters | winters', 'wolke | clouds'], 'Hulle bou neste vir eiers. | They build nests for eggs.', 'bird'),
    Q(3, 'Hoekom word skape gedip? | Why are sheep dipped?', 'teen bosluise | against ticks', ['om hulle warm te maak | to warm them', 'om hulle te verf | to paint them', 'om hulle te laat swem | to make them swim'], 'Die dip dood bosluise. | The dip kills ticks.'),
    Q(3, 'Swaeltjies vlieg in die winter … | Swallows fly … in winter.', 'weg | away', ['nader | closer', 'nooit | never', 'in die grond | into the ground'], 'Hulle gaan na ’n warm plek. | They go to a warm place.', 'bird'),
    Q(3, 'Watter seisoen kom ná somer? | Which season comes after summer?', 'herfs | autumn', ['lente | spring', 'winter | winter', 'somer | summer'], 'Somer, herfs. | Summer, autumn.'),
    Q(3, 'Watter seisoen kom ná winter? | Which season comes after winter?', 'lente | spring', ['somer | summer', 'herfs | autumn', 'winter | winter'], 'Winter, lente. | Winter, spring.'),
    Q(3, 'In watter seisoen word blare bruin? | In which season do leaves turn brown?', 'herfs | autumn', ['lente | spring', 'somer | summer', 'altyd | always'], 'In die herfs val blare. | In autumn leaves fall.', 'fallen-leaf'),
    Q(4, 'Ons eet baie vrugte en swem. Watter seisoen? | We eat lots of fruit and swim. Which season?', 'somer | summer', ['winter | winter', 'herfs | autumn', 'lente | spring'], 'Dit is warm. | It is hot.'),
    Q(4, 'Die boer saai in die lente. Wanneer is die oes? | The farmer sows in spring. When is the harvest?', 'later in die herfs | later, in autumn', ['in die volgende week | in the next week', 'in die lente | in spring', 'nooit | never'], 'Plante het tyd nodig. | Plants need time.'),
    Q(4, 'Wat gebeur ná winter se rus? | What happens after the field rests in winter?', 'daar word weer gesaai | it is sown again', ['dit word vir altyd ’n woestyn | it becomes a desert for ever', 'dit word ys | it turns to ice', 'dit gaan oes | it harvests'], 'Elke jaar begin weer. | Each year begins again.'),
    Q(5, 'Die swaeltjies kom na ons toe. Watter seisoen begin? | The swallows come to us. Which season is starting?', 'somer | summer', ['winter | winter', 'herfs | autumn', 'lente | spring'], 'Hulle kom vir die warm somer. | They come for the warm summer.'),
  ],
);

// ================================================================= using my senses
const U3: Unit = U(
  'life-g-using-senses',
  'My vyf sintuie | My five senses',
  'Oë, ore, neus, tong en vel | Eyes, ears, nose, tongue and skin',
  'eye',
  [life(1, 2, 'Beginning Knowledge: my body, the five senses and their uses'), life(0, 2, 'Beginning Knowledge: sound, sight, touch, taste and smell')],
  [
    G('Sien en hoor | See and hear', 'Ons sien met ons oë. Ons hoor met ons ore. Die ore beskerm ons: ons hoor ’n kar kom. | We see with our eyes. We hear with our ears. Our ears keep us safe: we hear a car coming.', 'ear', 'Moet nooit iets in jou oor steek nie. | Never poke anything into your ear.'),
    G('Ruik en proe | Smell and taste', 'Ons ruik met ons neus. Ons proe met ons tong. Soet, suur, sout en bitter. Rook ruik gevaarlik. | We smell with our nose. We taste with our tongue. Sweet, sour, salty and bitter. Smoke smells dangerous.', 'nose'),
    G('Voel met jou vel | Feel with your skin', 'Ons voel met ons vel. Dinge is hard of sag, growwe of glad, warm of koud. | We feel with our skin. Things are hard or soft, rough or smooth, hot or cold.', 'hand-with-fingers-splayed'),
    G('Sorg vir jou sintuie | Care for your senses', 'Dra ’n sonbril in fel lig. Hou musiek sag. Proe nooit onbekende goed nie. | Wear sunglasses in bright light. Keep music soft. Never taste things you do not know.', 'sunglasses'),
  ],
  [
    Q(1, 'Waarmee sien ons? | What do we see with?', 'oë | eyes', ['ore | ears', 'neus | nose', 'tong | tongue'], 'Oë sien. | Eyes see.', 'eye'),
    Q(1, 'Waarmee hoor ons? | What do we hear with?', 'ore | ears', ['oë | eyes', 'hande | hands', 'voete | feet'], 'Ore hoor. | Ears hear.', 'ear'),
    Q(1, 'Waarmee ruik ons? | What do we smell with?', 'neus | nose', ['oë | eyes', 'ore | ears', 'tong | tongue'], 'Die neus ruik. | The nose smells.', 'nose'),
    Q(1, 'Waarmee proe ons? | What do we taste with?', 'tong | tongue', ['neus | nose', 'oë | eyes', 'beide ore | both ears'], 'Die tong proe. | The tongue tastes.', 'tongue'),
    Q(2, 'Waarmee voel ons warm en koud? | What do we feel hot and cold with?', 'vel | skin', ['oë | eyes', 'ore | ears', 'tande | teeth'], 'Ons vel voel. | Our skin feels.'),
    Q(2, 'Suiker is … | Sugar is …', 'soet | sweet', ['suur | sour', 'bitter | bitter', 'sout | salty'], 'Suiker proe soet. | Sugar tastes sweet.', 'cookie'),
    Q(2, '’n Suurlemoen is … | A lemon is …', 'suur | sour', ['soet | sweet', 'sag | soft', 'warm | hot'], 'Dit proe suur. | It tastes sour.', 'lemon'),
    Q(2, 'Sandpapier voel … | Sandpaper feels …', 'grof | rough', ['glad | smooth', 'sag | soft', 'nat | wet'], 'Dit is skurf. | It is scratchy.'),
    Q(2, 'Wat voel sag? | What feels soft?', '’n kussing | a pillow', ['’n klip | a stone', '’n baksteen | a brick', '’n yskoue blok | an ice block'], 'Kussings is sag. | Pillows are soft.', 'bed'),
    Q(3, 'Watter ding ruik gevaarlik? | Which thing smells dangerous?', 'rook | smoke', ['blomme | flowers', 'koek | cake', 'seep | soap'], 'Rook ruik gevaarlik. | Smoke smells dangerous.', 'fire'),
    Q(3, 'Hoe hou ons ons ore veilig? | How do we keep our ears safe?', 'musiek sag hou | keep music soft', ['hard skree | shout loudly', 'goed in steek | poke things in', 'dit toemaak met sand | cover them with sand'], 'Harde geluid maak ore seer. | Loud noise hurts ears.'),
    Q(3, 'Wanneer dra ons ’n sonbril? | When do we wear sunglasses?', 'in fel lig | in bright light', ['in die donker kas | in the dark cupboard', 'in die bed | in bed', 'in die bad | in the bath'], 'Dit beskerm die oë. | It protects the eyes.', 'sunglasses'),
    Q(3, 'Mag ons onbekende goed proe? | May we taste things we do not know?', 'nee | no', ['ja | yes', 'altyd | always', 'net vir pret | just for fun'], 'Dit kan giftig wees. | It could be poison.'),
    Q(3, 'Watter sintuig ruik ’n roos? | Which sense smells a rose?', 'ruik | smell', ['sien | sight', 'proe | taste', 'hoor | hearing'], 'Die neus ruik. | The nose smells.', 'rose'),
    Q(4, 'Jy hoor ’n kar nader kom. Wat doen jy? | You hear a car coming. What do you do?', 'stop en kyk | stop and look', ['hardloop vorentoe | run forward', 'maak jou oë toe | close your eyes', 'sing hard | sing loudly'], 'Jou ore waarsku jou. | Your ears warn you.', 'automobile'),
    Q(4, 'Jou neus is toe. Watter sintuig werk swak? | Your nose is blocked. Which sense works badly?', 'ruik | smell', ['sien | sight', 'hoor | hearing', 'voel | touch'], 'Die neus is toe. | The nose is blocked.'),
    Q(4, 'Wat voel warm en koud? | Which sense tells hot from cold?', 'voel | touch', ['sien | sight', 'hoor | hearing', 'proe | taste'], 'Vel voel temperatuur. | Skin feels temperature.'),
    Q(5, 'Ons sien blou en hoor ’n hond. Hoeveel sintuie het ons gebruik? | We see blue and hear a dog. How many senses did we use?', '2 | 2', ['1 | 1', '3 | 3', '5 | 5'], 'Sien en hoor. | Seeing and hearing.', 'dog'),
  ],
);

// ================================================================= the moon
const U4: Unit = U(
  'life-g-moon-phases',
  'Die maan verander | The changing moon',
  'Dik, dun en vol | New, thin and full',
  'full-moon',
  [life(1, 4, 'Beginning Knowledge: the sky at night (the moon, stars, the sun as a star)')],
  [
    G('Die maan is geen ster nie | The moon is not a star', 'Die maan maak nie self lig nie. Dit weerkaats die lig van die son. Die son is wel ’n ster. | The moon does not make its own light. It reflects the sun’s light. The sun is a star.', 'full-moon'),
    G('Die maan verander van vorm | The moon changes shape', 'Elke aand lyk die maan effens anders. Nuwemaan: ons sien niks. Dan ’n dun maantjie, ’n halfmaan, en vollemaan. | Each night the moon looks a little different. New moon: we see nothing. Then a thin crescent, a half moon, and a full moon.', undefined, 'Die hele reeks neem sowat vier weke. | The whole set takes about four weeks.', D(MOONS, [dp('n', 60, 150, 'Nuwemaan | New moon', 'Ons sien dit nie. | We cannot see it.'), dp('c', 150, 150, 'Dun maan | Crescent', 'Net ’n dun streep lig. | Only a thin curve of light.'), dp('h', 250, 150, 'Halfmaan | Half moon', 'Die helfte is lig. | Half is lit.'), dp('f', 340, 150, 'Vollemaan | Full moon', 'Die hele maan is lig. | The whole moon is lit.')])),
    G('Die maan bedags | The moon in the day', 'Soms sien ons die maan in die dag. Dit is net bleek. Dit is nie net ’n nagding nie. | Sometimes we see the moon in the day. It is just pale. It is not only a night thing.', 'crescent-moon'),
    G('Sterre | Stars', 'Sterre is warm balle van vuur ver weg. Die son is die naaste ster. | Stars are hot balls of fire far away. The sun is the nearest star.', 'glowing-star'),
  ],
  [
    Q(1, 'Wat is die maan? | What is the moon?', 'nie ’n ster nie | not a star', ['’n ster | a star', 'nog ’n klein son | another small sun', '’n vuur | a fire'], 'Die maan weerkaats lig. | The moon reflects light.', 'full-moon'),
    Q(1, 'Wat is die son? | What is the sun?', '’n ster | a star', ['’n planeet | a planet', '’n maan | a moon', '’n wolk | a cloud'], 'Die son is ’n ster. | The sun is a star.', 'sun'),
    Q(1, 'Hoe lyk ’n vollemaan? | What does a full moon look like?', 'heeltemal ligte sirkel | a whole bright circle', ['net ’n dun streep lig | only a thin curve of light', 'heeltemal donker | all dark', 'vierkantig | square'], 'Die hele maan is lig. | The whole moon is lit.'),
    Q(1, 'Wanneer sien ons gewoonlik die sterre? | When do we usually see the stars?', 'saans | at night', ['soggens | in the morning', 'middag | at midday', 'nooit | never'], 'Die lug is donker. | The sky is dark.', 'milky-way'),
    Q(2, 'Maak die maan self lig? | Does the moon make its own light?', 'nee | no', ['ja | yes', 'altyd | always', 'soms | sometimes'], 'Dit weerkaats die son se lig. | It reflects the sun’s light.'),
    Q(2, 'Wat sien ons by nuwemaan? | What do we see at new moon?', 'amper niks | almost nothing', ['’n helder dun streep | a bright thin curve', '’n halfmaan | a half moon', '’n ster | a star'], 'Die ligte kant is weg. | The lit side faces away.'),
    Q(2, 'Wat is ’n halfmaan? | What is a half moon?', 'die helfte is lig | half is lit', ['die hele maan is lig | the whole moon is lit', 'niks lig | none lit', 'dubbel lig | double lit'], 'Half is lig. | Half is bright.', 'last-quarter-moon'),
    Q(2, 'Hoe lank is een maansiklus? | How long is one moon cycle?', 'ongeveer 4 weke | about 4 weeks', ['1 dag | 1 day', 'ongeveer 1 minuut | about 1 minute', '1 jaar | 1 year'], 'Dit is ’n maand. | It is about a month.'),
    Q(2, 'Kan ons die maan bedags sien? | Can we see the moon in the day?', 'ja, soms | yes, sometimes', ['nooit | never', 'net in die winter | only in winter', 'net by reën | only when it rains'], 'Die maan is soms in die dag. | The moon is sometimes up by day.', 'crescent-moon'),
    Q(3, 'Wat kom ná nuwemaan? | What comes after new moon?', 'dun maan | thin crescent', ['vollemaan | full moon', 'halfmaan | half moon', 'sonsverduistering | solar eclipse'], 'Eers dun, dan groter. | First thin, then bigger.'),
    Q(3, 'Wat is die naaste ster? | Which star is nearest to us?', 'die son | the sun', ['die maan | the moon', 'Mars | Mars', 'die Suiderkruis | the Southern Cross'], 'Die son is naby. | The sun is close.', 'sun'),
    Q(3, 'Hoekom lyk sterre klein? | Why do stars look small?', 'hulle is ver weg | they are far away', ['hulle is baie koud | they are very cold', 'hulle is nat | they are wet', 'hulle slaap | they sleep'], 'Ver dinge lyk klein. | Far things look small.', 'glowing-star'),
    Q(3, 'Wat is ’n maantjie met ’n dun streep? | What is a thin curve of moon called?', 'dun maan | crescent', ['volmaan | full moon', 'nuwemaan | new moon', 'halfmaan | half moon'], 'Dun is ’n sekel. | A thin curve is a crescent.'),
    Q(4, 'Die maan het ’n dun streep. Is dit vol of nie? | The moon is a thin curve. Is it full?', 'nee | no', ['ja | yes', 'altyd | always', 'halfpad | half-full'], 'Dun beteken nie vol nie. | Thin means not full.'),
    Q(4, 'Wat is warm en lig as ’n ster? | Which is hot and bright like a star?', 'die son | the sun', ['die maan | the moon', 'die aarde | the Earth', '’n wolk | a cloud'], 'Die son is ’n ster. | The sun is a star.'),
    Q(4, 'Ná vollemaan raak die maan … | After full moon the moon becomes …', 'weer kleiner | smaller again', ['weer baie groter | much bigger again', 'groen | green', 'vierkantig | square'], 'Die siklus gaan voort. | The cycle goes on.'),
    Q(5, 'Twee weke ná nuwemaan lyk die maan ongeveer … | Two weeks after new moon the moon looks about …', 'vol | full', ['nuut | new', 'dun | thin', 'vierkantig | square'], 'Die helfte van vier weke. | Half of four weeks.'),
    Q(1, 'Die maan gaan om die … | The moon goes around the …', 'aarde | Earth', ['son | sun', 'sterre | stars', 'wolke | clouds'], 'Die maan loop om die aarde. | The moon orbits the Earth.', 'globe-showing-europe-africa'),
  ],
);

// ================================================================= planets and space travel
const U5: Unit = U(
  'life-g-planets-space-travel',
  'Planete en ruimtereise | Planets and space travel',
  'Agt planete om die son | Eight planets around the sun',
  'ringed-planet',
  [life(3, 3, 'Beginning Knowledge: space (the Earth from space, planets, telescopes, space travel, satellites)')],
  [
    G('Agt planete | Eight planets', 'Agt planete gaan om die son: Mercurius, Venus, Aarde, Mars, Jupiter, Saturnus, Uranus en Neptunus. | Eight planets go around the sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.', undefined, 'Jupiter is die grootste. | Jupiter is the biggest.', D(PLANETS, [dp('s', 18, 150, 'Die son | The sun', '’n Ster in die middel. | A star in the middle.'), dp('e', 154, 150, 'Aarde | Earth', 'Ons huis. Die derde planeet. | Our home. The third planet.'), dp('j', 226, 150, 'Jupiter | Jupiter', 'Die grootste planeet. | The biggest planet.'), dp('sa', 280, 150, 'Saturnus | Saturn', 'Dit het mooi ringe. | It has beautiful rings.'), dp('n', 367, 150, 'Neptunus | Neptune', 'Die verste planeet. | The farthest planet.')])),
    G('Ons sien ver | Seeing far', 'Met ’n teleskoop sien ons ver dinge naby. SALT in Sutherland is ’n groot teleskoop. | With a telescope we see far things close. SALT in Sutherland is a big telescope.', 'telescope'),
    G('Ruimtereise | Space travel', 'Mense reis met ’n vuurpyl in die ruimte. Ruimtevaarders het al op die maan geloop. | People travel in a rocket into space. Astronauts have walked on the moon.', 'rocket'),
    G('Satelliete | Satellites', '’n Satelliet gaan om die aarde. Dit stuur foto’s, weerinligting en TV-seine. | A satellite goes around the Earth. It sends photos, weather news and TV signals.', 'satellite'),
  ],
  [
    Q(1, 'Hoeveel planete is daar? | How many planets are there?', '8 | 8', ['5 | 5', '9 | 9', '12 | 12'], 'Agt planete. | Eight planets.'),
    Q(1, 'Op watter planeet bly ons? | Which planet do we live on?', 'Aarde | Earth', ['Mars | Mars', 'Venus | Venus', 'Jupiter | Jupiter'], 'Ons bly op die Aarde. | We live on Earth.', 'globe-showing-europe-africa'),
    Q(1, 'Wat is in die middel? | What is in the middle?', 'die son | the sun', ['die maan | the moon', 'Mars | Mars', 'die Aarde | the Earth'], 'Planete loop om die son. | Planets circle the sun.', 'sun'),
    Q(1, 'Wat gebruik ons om ver te sien? | What do we use to see far?', '’n teleskoop | a telescope', ['’n skaal | a scale', '’n horlosie | a clock', '’n mikrofoon | a microphone'], 'Teleskope bring ver dinge nader. | Telescopes bring far things closer.', 'telescope'),
    Q(2, 'Watter planeet is die grootste? | Which planet is the biggest?', 'Jupiter | Jupiter', ['Aarde | Earth', 'Mars | Mars', 'Mercurius | Mercury'], 'Jupiter is reusagtig. | Jupiter is giant.'),
    Q(2, 'Watter planeet het ringe? | Which planet has famous rings?', 'Saturnus | Saturn', ['Mercurius | Mercury', 'Venus | Venus', 'die Aarde | Earth'], 'Saturnus se ringe. | Saturn’s rings.', 'ringed-planet'),
    Q(2, 'Watter planeet is die naaste aan die son? | Which planet is nearest to the sun?', 'Mercurius | Mercury', ['Neptunus | Neptune', 'Jupiter | Jupiter', 'die Aarde | Earth'], 'Mercurius is eerste. | Mercury is first.'),
    Q(2, 'Waarin reis ruimtevaarders? | What do astronauts travel in?', '’n vuurpyl | a rocket', ['’n lugballon | a hot-air balloon', '’n trein | a train', '’n boot | a boat'], 'Vuurpyle gaan die ruimte in. | Rockets go into space.', 'rocket'),
    Q(2, 'Waar is SALT? | Where is SALT?', 'Sutherland | Sutherland', ['Johannesburg | Johannesburg', 'Durban | Durban', 'Kimberley | Kimberley'], 'SALT is in die Karoo. | SALT is in the Karoo.'),
    Q(3, 'Watter nommer is die Aarde van die son af? | Which number is Earth from the sun?', 'die derde | the third', ['die eerste | the first', 'die vyfde | the fifth', 'die agtste | the eighth'], 'Mercurius, Venus, Aarde. | Mercury, Venus, Earth.'),
    Q(3, 'Wat doen ’n satelliet? | What does a satellite do?', 'stuur foto’s en seine | sends photos and signals', ['bak brood vir die ruimtevaarders | bakes bread for the astronauts', 'maak reën | makes rain', 'teken kaarte met ’n pen | draws maps with a pen'], 'Dit gaan om die aarde. | It goes around the Earth.', 'satellite'),
    Q(3, 'Wat is die verste planeet? | Which planet is the farthest?', 'Neptunus | Neptune', ['Mercurius | Mercury', 'Aarde | Earth', 'Mars | Mars'], 'Neptunus is agtste. | Neptune is eighth.'),
    Q(3, 'Wie het al op die maan geloop? | Who has walked on the moon?', 'ruimtevaarders | astronauts', ['sterrekundiges | astronomers', 'boere | farmers', 'onderwysers | teachers'], 'Mense het daar geloop. | People have walked there.', 'astronaut'),
    Q(3, 'Watter planeet is rooi? | Which planet is red?', 'Mars | Mars', ['Aarde | Earth', 'Jupiter | Jupiter', 'Venus | Venus'], 'Mars is rooi. | Mars is the red planet.'),
    Q(4, 'Watter een is nie ’n planeet nie? | Which one is not a planet?', 'die son | the sun', ['Mercurius | Mercury', 'Venus | Venus', 'Saturnus | Saturn'], 'Die son is ’n ster. | The sun is a star.'),
    Q(4, 'Wat bring TV-seine van ver? | What brings TV signals from far away?', '’n satelliet | a satellite', ['’n vliegtuig | an aeroplane', '’n boom | a tree', '’n teleskoop | a telescope'], 'Satelliete stuur seine. | Satellites send signals.'),
    Q(4, 'Hoeveel planete is verder as die Aarde? | How many planets are farther from the sun than Earth?', '5 | 5', ['2 | 2', '3 | 3', '8 | 8'], 'Mars tot Neptunus. | Mars to Neptune.'),
    Q(5, 'Jupiter is groot. Is dit nader aan die son as die Aarde? | Is Jupiter closer to the sun than Earth?', 'nee | no', ['ja | yes', 'ewe naby | equally close', 'net so ver as Mars | as far as Mars'], 'Jupiter is vyfde. | Jupiter is fifth.'),
  ],
);

// ================================================================= grow a seed
const U6: Unit = U(
  'life-g-grow-a-seed',
  'Laat ’n boontjie groei | Grow a bean',
  'Wat het saad nodig? | What does a seed need?',
  'seedling',
  [life(1, 3, 'Beginning Knowledge: plants and seeds (grow a plant from a seed)')],
  [
    G('Wat het saad nodig? | What does a seed need?', '’n Saad het water en warmte nodig. Dan begin dit groei. Later het die plant ook lig nodig. | A seed needs water and warmth. Then it starts to grow. Later the plant also needs light.', 'seedling'),
    G('Plant ’n boontjie | Plant a bean', 'Week ’n boontjie. Sit dit in nat watte of grond. Hou dit klam. Sit dit op ’n warm plek. | Soak a bean. Put it in wet cotton wool or soil. Keep it damp. Put it in a warm place.', 'beans'),
    G('Eers die wortel | First the root', 'Die saad bars oop. Eers kom die wortel. Dan kom die lootjie en die eerste blare. | The seed splits open. First the root comes out. Then the shoot and the first leaves.', 'herb'),
    G('Kyk en teken | Look and draw', 'Kyk elke dag. Teken wat jy sien. Meet die plant met ’n liniaal. Wag geduldig. | Look every day. Draw what you see. Measure the plant with a ruler. Wait patiently.', 'straight-ruler'),
  ],
  [
    Q(1, 'Wat het ’n saad nodig? | What does a seed need?', 'water | water', ['sjokolade | chocolate', 'musiek | music', 'speelgoed | toys'], 'Water laat saad groei. | Water makes seeds grow.', 'droplet'),
    Q(1, 'Waar groei ’n boontjie? | Where can a bean grow?', 'in nat grond | in damp soil', ['in ’n laai | in a drawer', 'in die son sonder water | in sun with no water', 'in ’n kas | in a cupboard'], 'Grond en water. | Soil and water.'),
    Q(1, 'Wat kom eerste uit die saad? | What comes out of the seed first?', 'die wortel | the root', ['die blomknop | the flower bud', 'die vrug | the fruit', 'die blare | the leaves'], 'Die wortel kom eerste. | The root comes first.'),
    Q(1, 'Wat doen ons elke dag met ons boontjie? | What do we do each day with our bean?', 'kyk en teken | look and draw', ['eet dit | eat it', 'gooi dit weg | throw it away', 'verf dit | paint it'], 'Ons let op. | We watch it.'),
    Q(2, 'Ons week die boontjie eers. Hoekom? | We soak the bean first. Why?', 'dit raak sag | it gets soft', ['dit word lig | it gets light', 'dit raak blou | it turns blue', 'dit raak koud | it gets cold'], 'Water maak die saad wakker. | Water wakes the seed.'),
    Q(2, 'Waar sit ons die saad? | Where do we put the seed?', 'op ’n warm plek | in a warm place', ['in die vrieskas | in the freezer', 'in die water | under water', 'in ’n koue kelder | in a cold cellar'], 'Warmte help. | Warmth helps.'),
    Q(2, 'Wat kom ná die wortel? | What comes after the root?', 'die lootjie | the shoot', ['die eerste blom | the first flower', 'die saad | the seed', 'die blom | the flower'], 'Die lootjie groei bo-op. | The shoot grows up.'),
    Q(2, 'Wat het ’n klein plantjie later nodig? | What does the small plant also need later?', 'lig | light', ['sjokolade | chocolate', 'kussings | pillows', 'musiek | music'], 'Blare gebruik lig. | Leaves use light.', 'light-bulb'),
    Q(2, 'Waarmee meet ons die plant? | What do we measure the plant with?', '’n liniaal | a ruler', ['’n skaal | a scale', '’n horlosie | a clock', '’n koppie | a cup'], 'Lengte in cm. | Length in cm.'),
    Q(3, 'Dag 1 sit ons die saad. Dag 3 sien ons die … | Day 1 we plant the seed. On day 3 we may see the …', 'wortel | root', ['vrug | fruit', 'blomme | flowers', 'boom | tree'], 'Die wortel kom eerste. | The root comes first.'),
    Q(3, 'Die grond is droog. Wat doen ons? | The soil is dry. What do we do?', 'gee water | give water', ['gee kos | give food', 'sit dit in die donker | put it in the dark', 'gooi dit uit | throw it out'], 'Saad hou van klam grond. | Seeds like damp soil.'),
    Q(3, 'Watter volgorde is reg? | Which order is right?', 'saad, wortel, lootjie | seed, root, shoot', ['lootjie, saad, wortel | shoot, seed, root', 'wortel, blom, saad | root, flower, seed', 'blom, saad, wortel | flower, seed, root'], 'Eers die saad. | The seed comes first.'),
    Q(3, 'Wat is ’n saad? | What is a seed?', 'die begin van ’n plant | the start of a plant', ['net ’n klein klip in die grond | just a little stone in the soil', '’n soort sand | a kind of sand', '’n stuk papier | a piece of paper'], 'Daaruit groei ’n plant. | A plant grows from it.'),
    Q(4, 'Ons plant 3 bone. Net 2 groei. Hoeveel groei nie? | We plant 3 beans. Only 2 grow. How many do not grow?', '1 | 1', ['2 | 2', '3 | 3', '0 | 0'], '3 − 2 = 1.'),
    Q(4, 'Die plant is 4 cm. Ná ’n week is dit 9 cm. Hoeveel het dit gegroei? | The plant is 4 cm. After a week it is 9 cm. How much did it grow?', '5 cm | 5 cm', ['13 cm | 13 cm', '4 cm | 4 cm', '9 cm | 9 cm'], '9 − 4 = 5.'),
    Q(4, 'Ons sit een boontjie in ’n donker kas. Wat gebeur dalk? | We put a bean plant in a dark cupboard. What may happen?', 'dit raak bleek | it turns pale', ['dit word rooi | it turns red', 'dit groei vinniger | it grows faster', 'dit sing | it sings'], 'Plante het lig nodig. | Plants need light.'),
    Q(5, 'Ons gee een plant water en een nie. Wat leer ons? | We water one plant and not the other. What do we learn?', 'plante het water nodig | plants need water', ['plante het net sonlig nodig | plants need only sunlight', 'water maak niks saak | water does not matter', 'plante drink melk | plants drink milk'], 'Die een sonder water sterf. | The one without water dies.'),
    Q(1, 'Watter deel groei afwaarts? | Which part grows downwards?', 'wortel | root', ['blomme | flowers', 'blaar | leaf', 'vrug | fruit'], 'Wortels groei af. | Roots grow down.'),
  ],
);

// ================================================================= plants around us
const U7: Unit = U(
  'life-g-plants-around-us',
  'Plante rondom ons | Plants around us',
  'Bome, gras, blomme en groente | Trees, grass, flowers and vegetables',
  'deciduous-tree',
  [life(1, 3, 'Beginning Knowledge: plants and seeds (why we need plants, plants the same and different)'), life(2, 3, 'Beginning Knowledge: soil (growing own vegetables)')],
  [
    G('Plante help ons | Plants help us', 'Plante gee kos, skaduwee en skuiling. Voëls bou neste in bome. Mense eet wortels, blare, sade en vrugte. | Plants give food, shade and shelter. Birds build nests in trees. People eat roots, leaves, seeds and fruit.', 'deciduous-tree'),
    G('Soorte plante | Kinds of plants', 'Bome is hoog. Bosse is laer. Gras en blomme is klein. Groente groei in tuine. | Trees are tall. Bushes are lower. Grass and flowers are small. Vegetables grow in gardens.', 'herb'),
    G('Dieselfde en anders | Same and different', 'Blare kan groot of klein wees. Dit kan groen, rooi of geel wees. Alle plante het wortels. | Leaves can be big or small. They can be green, red or yellow. All plants have roots.', 'maple-leaf'),
    G('Ons eie groente | Our own vegetables', 'In ’n groentetuin kweek ons kos. Dit is vars en goedkoop. Ons gee water en trek onkruid. | In a vegetable garden we grow food. It is fresh and cheap. We give water and pull weeds.', 'carrot'),
  ],
  [
    Q(1, 'Waarvoor gebruik ons plante? | What do we use plants for?', 'kos en skaduwee | food and shade', ['net speelgoed | only toys', 'net ’n bietjie musiek | only a little music', 'niks | nothing'], 'Plante is nuttig. | Plants are useful.'),
    Q(1, 'Wat eet ons van ’n wortel-plant? | What do we eat from a carrot plant?', 'die wortel | the root', ['die blom | the flower', 'die stam | the stem', 'die blomblare | the petals'], 'Wortels is kos. | Carrots are roots.', 'carrot'),
    Q(1, 'Wie bou neste in bome? | Who builds nests in trees?', 'voëls | birds', ['visse | fish', 'slange | snakes', 'wurms | worms'], 'Bome gee skuiling. | Trees give shelter.', 'bird'),
    Q(1, 'Watter een is ’n hoë plant? | Which is a tall plant?', '’n boom | a tree', ['gras | grass', '’n blommetjie | a little flower', '’n mos | moss'], 'Bome is hoog. | Trees are tall.', 'deciduous-tree'),
    Q(2, 'Spinasie is die … van die plant. | Spinach is the … of the plant.', 'blaar | leaf', ['wortel | root', 'saad | seed', 'blom | flower'], 'Ons eet die blare. | We eat the leaves.', 'leafy-green'),
    Q(2, 'Mielies is … | Maize kernels are …', 'sade | seeds', ['wortels | roots', 'blare | leaves', 'stamme | stems'], 'Mielies is saad. | Maize is seed.', 'ear-of-corn'),
    Q(2, 'Appels is … | Apples are …', 'vrugte | fruit', ['wortels | roots', 'blare | leaves', 'gras | grass'], 'Vrugte met sade. | Fruit with seeds.', 'red-apple'),
    Q(2, 'Waar kweek ons groente? | Where do we grow vegetables?', 'in ’n tuin | in a garden', ['op die dak | on the roof', 'in ’n rivier | in a river', 'in die lug | in the air'], 'Grond en water. | Soil and water.'),
    Q(2, 'Wat het alle plante? | What do all plants have?', 'wortels | roots', ['voete | feet', 'oë | eyes', 'blomknoppe | flower buds'], 'Wortels drink water. | Roots drink water.'),
    Q(3, 'Waarom is eie groente goed? | Why are your own vegetables good?', 'vars en goedkoop | fresh and cheap', ['altyd soet | always sweet', 'baie duur | very expensive', 'altyd baie duur om te koop | always very expensive to buy'], 'Jy kweek dit self. | You grow it yourself.'),
    Q(3, 'Wat doen ons in ’n groentetuin? | What do we do in a vegetable garden?', 'water gee | give water', ['nag sing | sing at night', 'klippe eet | eat stones', 'weggaan | go away'], 'Plante het water nodig. | Plants need water.', 'droplet'),
    Q(3, 'Onkruid is … | Weeds are …', 'plante wat ons nie wil hê nie | plants we do not want', ['ons kos | our food', 'plante wat ons graag in ons tuin wil hê | plants we love to have in our garden', 'sade | seeds only'], 'Onkruid steel water. | Weeds steal water.'),
    Q(3, 'Waar vind ons skaduwee? | Where do we find shade?', 'onder ’n boom | under a tree', ['in die son | in the sun', 'op ’n teerpad | on a tar road', 'op ’n dak | on a roof'], 'Blare gee skaduwee. | Leaves make shade.'),
    Q(3, 'Wat is anders by blare? | What can be different about leaves?', 'grootte en kleur | size and colour', ['dat hulle sing | that they sing', 'dat hulle loop | that they walk', 'hoeveel bene hulle het | how many legs they have'], 'Blare verskil. | Leaves differ.'),
    Q(4, 'Wortel, spinasie en boontjie: watter een eet ons die blare van? | Carrot, spinach, bean: whose leaves do we eat?', 'spinasie | spinach', ['wortel | carrot', 'boontjie | bean', 'blomkool | cauliflower'], 'Spinasie se blare. | Spinach leaves.'),
    Q(4, 'Wat gebeur sonder plante? | What would happen without plants?', 'daar sou min kos wees | there would be little food', ['alles bly dieselfde | everything stays the same', 'ons eet net sand | we eat only sand', 'ons sou net kos uit die see kry | we would get food only from the sea'], 'Ons het plante nodig. | We need plants.'),
    Q(4, 'Gras is klein. ’n Boom is …? | Grass is small. A tree is …', 'hoog | tall', ['kleiner | smaller', 'nat | wet', 'kort | short'], 'Bome is hoog. | Trees are tall.'),
    Q(5, 'Ons tuin het 4 rye van 5 groente. Hoeveel groente? | Our garden has 4 rows of 5 vegetables. How many vegetables?', '20 | 20', ['9 | 9', '10 | 10', '25 | 25'], '4 × 5 = 20.', 'seedling'),
    Q(1, 'Wat gee ’n boom vir ’n mens in die son? | What does a tree give a person in the sun?', 'skaduwee | shade', ['harde sonlig | hard sunlight', 'reën | rain', 'wind | wind'], 'Blare gee skaduwee. | Leaves give shade.'),
  ],
);

// ================================================================= insects up close
const U8: Unit = U(
  'life-g-insects-up-close',
  'Insekte van naby | Insects up close',
  'Ses bene en drie dele | Six legs and three parts',
  'lady-beetle',
  [life(3, 2, 'Beginning Knowledge: insects (characteristics, observing and drawing, how they help and harm)')],
  [
    G('Wat is ’n insek? | What is an insect?', '’n Insek het ses bene en twee voelers. Sy liggaam het drie dele: kop, middelstuk en agterlyf. | An insect has six legs and two antennae. Its body has three parts: head, thorax and abdomen.', undefined, 'Spinnekoppe het agt bene. Hulle is nie insekte nie. | Spiders have eight legs. They are not insects.', D(INSECT, [dp('h', 130, 150, 'Kop | Head', 'Oë en mond. | Eyes and mouth.'), dp('a', 85, 105, 'Voelers | Antennae', 'Hulle voel en ruik. | They feel and smell.'), dp('t', 190, 150, 'Middelstuk | Thorax', 'Bene en vlerke sit hier. | Legs and wings attach here.'), dp('l', 190, 215, 'Bene | Legs', 'Ses bene. | Six legs.'), dp('b', 275, 150, 'Agterlyf | Abdomen', 'Die agterste deel. | The back part.')])),
    G('Wie is insekte? | Who are insects?', 'Vlieë, miere, kewers, bye en skoenlappers is insekte. ’n Slak, ’n wurm en ’n spinnekop is nie. | Flies, ants, beetles, bees and butterflies are insects. A snail, a worm and a spider are not.', 'honeybee'),
    G('Insekte help ons | Insects help us', 'Bye maak heuning en dra stuifmeel. Lieweheersbeestjies eet plae. Mere stuur malaria en vlieë dra kieme. | Bees make honey and carry pollen. Ladybirds eat pests. Mosquitoes can spread malaria and flies carry germs.', 'lady-beetle'),
    G('Kyk saggies | Look gently', 'Gebruik ’n vergrootglas. Kyk sonder om seer te maak. Teken wat jy sien en tel die bene. | Use a magnifying glass. Look without hurting it. Draw what you see and count the legs.', 'magnifying-glass-tilted-left'),
  ],
  [
    Q(1, 'Hoeveel bene het ’n insek? | How many legs has an insect?', '6 | 6', ['4 | 4', '8 | 8', '10 | 10'], 'Ses bene. | Six legs.'),
    Q(1, 'Hoeveel liggaamsdele het ’n insek? | How many body parts has an insect?', '3 | 3', ['2 | 2', '4 | 4', '8 | 8'], 'Kop, middelstuk, agterlyf. | Head, thorax, abdomen.'),
    Q(1, 'Watter een is ’n insek? | Which is an insect?', '’n mier | an ant', ['’n slak | a snail', '’n wurm | a worm', '’n spinnekop | a spider'], 'Miere het ses bene. | Ants have six legs.', 'ant'),
    Q(1, 'Wat maak bye? | What do bees make?', 'heuning | honey', ['melk | milk', 'brood | bread', 'lemoensap | orange juice'], 'Bye maak heuning. | Bees make honey.', 'honeybee'),
    Q(2, 'Hoeveel bene het ’n spinnekop? | How many legs has a spider?', '8 | 8', ['6 | 6', '4 | 4', '10 | 10'], 'Agt bene. | Eight legs.', 'spider'),
    Q(2, 'Is ’n spinnekop ’n insek? | Is a spider an insect?', 'nee | no', ['ja | yes', 'soms | sometimes', 'net in die somer | only in summer'], 'Dit het agt bene. | It has eight legs.'),
    Q(2, 'Wat is die voelers vir? | What are antennae for?', 'voel en ruik | feeling and smelling', ['swem en dryf | swimming and floating', 'eet | eating', 'swem | swimming'], 'Voelers voel. | Antennae feel.'),
    Q(2, 'Watter insek stuur malaria? | Which insect can spread malaria?', 'mug | mosquito', ['by | bee', 'mier | ant', 'lieweheersbeestjie | ladybird'], 'Muskiete steek. | Mosquitoes bite.', 'mosquito'),
    Q(2, 'Wat eet ’n lieweheersbeestjie? | What does a ladybird eat?', 'plae | pests', ['heuning | honey', 'steen | stones', 'brood | bread'], 'Dit help tuine. | It helps gardens.', 'lady-beetle'),
    Q(3, 'Waar sit die bene van ’n insek? | Where are an insect’s legs attached?', 'middelstuk | thorax', ['twee vlerke | two wings', 'agterlyf | abdomen', 'voeler | antenna'], 'Die middelstuk dra bene. | The thorax carries the legs.'),
    Q(3, 'Wat doen ons met ’n vergrootglas? | What do we use a magnifying glass for?', 'groot sien | to see bigger', ['om te eet | to eat', 'om beter te hoor | to hear better', 'om te sny | to cut'], 'Dit vergroot. | It makes things bigger.', 'magnifying-glass-tilted-left'),
    Q(3, 'Watter een is nie ’n insek nie? | Which one is not an insect?', 'slak | snail', ['vlieg | fly', 'kewer | beetle', 'by | bee'], 'Slakke het geen ses bene nie. | Snails do not have six legs.', 'snail'),
    Q(3, 'Wat dra bye van blom na blom? | What do bees carry from flower to flower?', 'stuifmeel | pollen', ['sandkorrels | grains of sand', 'water | water', 'sout | salt'], 'Hulle help blomme saad maak. | They help flowers make seed.'),
    Q(3, 'Vlieë kan … dra. | Flies can carry …', 'kieme | germs', ['heuning | honey', 'musiek | music', 'wol | wool'], 'Dek kos toe. | Cover your food.', 'fly'),
    Q(4, '3 miere het saam hoeveel bene? | 3 ants have how many legs together?', '18 | 18', ['9 | 9', '12 | 12', '24 | 24'], '3 × 6 = 18.', 'ant'),
    Q(4, 'Wat het ses bene en twee vlerke en maak heuning? | What has six legs, wings and makes honey?', 'by | bee', ['spinnekop | spider', 'slak | snail', 'wurm | worm'], 'Bye is insekte. | Bees are insects.'),
    Q(4, 'Jy sien ’n diertjie met agt bene. Wat is dit? | You see a small animal with eight legs. What is it?', 'spinnekop | spider', ['mier | ant', 'skoenlapper | butterfly', 'kewer | beetle'], 'Agt bene is spinnekop. | Eight legs is a spider.'),
    Q(5, 'Hoeveel bene en voelers het ’n vlieg saam? | How many legs and antennae does a fly have together?', '8 | 8', ['6 | 6', '10 | 10', '4 | 4'], '6 + 2 = 8.'),
    Q(1, 'Watter deel het die oë en mond? | Which part has the eyes and mouth?', 'kop | head', ['bene | legs', 'agterlyf | abdomen', 'vlerke | wings'], 'Oë en mond is op die kop. | Eyes and mouth are on the head.'),
  ],
);
void rect;
void poly;

export const UNITS_LIFE50: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8];
