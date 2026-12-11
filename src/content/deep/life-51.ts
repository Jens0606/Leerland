// Deep course "life", coverage gap units, part 2 (Grades 1–3, ages 6–8): animal shelters, animals in water, life cycles,
// animals that work for us, special days, jobs in the community, asking for help, safe food and water.
import { G, Q, U, circ, dp, ell, life, line, path, poly, rect, D } from './fp50kit';
import type { Unit } from './kit';

const CYCLE = (() => {
  let s = rect(0, 0, 400, 300, '#eef7ee', 'stroke-width="0"');
  // egg (top)
  s += ell(200, 48, 16, 22, '#fffdf2');
  // caterpillar (right)
  for (let i = 0; i < 5; i++) s += circ(305 + i * 17, 150, 12, i === 4 ? '#7fcf6a' : '#a8e08a');
  // chrysalis (bottom)
  s += ell(200, 252, 15, 28, '#c9a27a') + line(200, 218, 200, 200, 'stroke-width="3"');
  // butterfly (left)
  s += ell(48, 138, 26, 20, '#ffb347', 'transform="rotate(-25 48 138)"') + ell(48, 165, 22, 16, '#ff8c69', 'transform="rotate(25 48 165)"') + ell(80, 152, 26, 20, '#ffb347', 'transform="rotate(25 80 152)"') + rect(60, 138, 6, 30, '#444', 'rx="3"');
  // arrows
  s += path('M232 58 Q320 60 335 118', 'none', 'stroke="#e0453a" stroke-width="4"') + poly('335,128 326,114 345,116', '#e0453a', 'stroke="#e0453a"');
  s += path('M335 188 Q330 245 238 252', 'none', 'stroke="#e0453a" stroke-width="4"') + poly('228,252 242,244 242,260', '#e0453a', 'stroke="#e0453a"');
  s += path('M168 252 Q85 245 70 195', 'none', 'stroke="#e0453a" stroke-width="4"') + poly('70,185 62,200 80,200', '#e0453a', 'stroke="#e0453a"');
  s += path('M62 110 Q80 55 165 50', 'none', 'stroke="#e0453a" stroke-width="4"') + poly('175,50 160,43 160,58', '#e0453a', 'stroke="#e0453a"');
  return s;
})();

// ================================================================= animal shelters
const U1: Unit = U(
  'life-g-animal-shelters',
  'Diere se huise | Animal homes',
  'Wie bou? Wie soek? Wie dra? | Who builds? Who finds? Who carries?',
  'honeybee',
  [life(2, 2, 'Beginning Knowledge: animal shelters (builders, finders, carriers)')],
  [
    G('Diere wat bou | Animals that build', '’n Voël bou ’n nes. Bye bou ’n korf. Miere bou ’n nes onder die grond. | A bird builds a nest. Bees build a hive. Ants build a nest under the ground.', 'honeybee'),
    G('Diere wat skuiling soek | Animals that find shelter', '’n Bobbejaan slaap op rotse. ’n Slang kruip in ’n gat. ’n Eekhoring woon in ’n boom. | A baboon sleeps on rocks. A snake slides into a hole. A squirrel lives in a tree.', 'monkey'),
    G('Diere wat hul huis dra | Animals that carry their homes', '’n Slak dra sy dop. ’n Skilpad dra sy dop. Dit is hul huis oral. | A snail carries its shell. A tortoise carries its shell. It is their home everywhere.', 'snail', 'Die dop groei saam met die slak. | The shell grows with the snail.'),
    G('Hoekom is ’n huis nodig? | Why a home?', 'Ons almal het ’n veilige plek nodig teen reën, son en vyande. Kleintjies slaap daar. | We all need a safe place from rain, sun and enemies. Babies sleep there.', 'house'),
  ],
  [
    Q(1, 'Wie bou ’n nes? | Who builds a nest?', '’n voël | a bird', ['’n slak | a snail', '’n skilpad | a tortoise', '’n slang | a snake'], 'Voëls bou neste. | Birds build nests.', 'bird'),
    Q(1, 'Wie dra sy huis? | Who carries its home?', '’n slak | a snail', ['’n voël | a bird', '’n by | a bee', '’n eekhoring | a squirrel'], 'Die slak dra ’n dop. | A snail carries a shell.', 'snail'),
    Q(1, 'Waar bly bye? | Where do bees live?', 'in ’n korf | in a hive', ['in ’n skulp | in a shell', 'in ’n gat | in a hole', 'in die see | in the sea'], 'Bye bou ’n korf. | Bees build a hive.', 'honeybee'),
    Q(1, 'Waar kruip ’n slang in? | Where does a snake hide?', 'in ’n gat | in a hole', ['in ’n nes | in a nest', 'in ’n korf | in a hive', 'in ’n dop | in a shell'], 'Slange kruip in gate. | Snakes hide in holes.', 'snake'),
    Q(2, 'Wie dra ’n dop op sy rug? | Who carries a shell on its back?', '’n skilpad | a tortoise', ['’n bobbejaan | a baboon', '’n voël | a bird', '’n heremietkrap | a hermit crab'], 'Die skilpad het ’n dop. | The tortoise has a shell.', 'turtle'),
    Q(2, 'Waar slaap ’n bobbejaan? | Where does a baboon sleep?', 'op rotse | on rocks', ['in ’n dop | in a shell', 'in ’n korf | in a hive', 'onder water | under water'], 'Dit is veilig bo-op. | It is safe up high.', 'monkey'),
    Q(2, 'Wie bou onder die grond ’n nes? | Who builds a nest under the ground?', 'miere | ants', ['voëls | birds', 'slakke | snails', 'eekhorings | squirrels'], 'Miere graaf. | Ants dig.', 'ant'),
    Q(2, 'Waar woon ’n eekhoring? | Where does a squirrel live?', 'in ’n boom | in a tree', ['in ’n dop | in a shell', 'in die see | in the sea', 'in ’n korf | in a hive'], 'Bome bied skuiling. | Trees give shelter.', 'chipmunk'),
    Q(2, 'Hoekom het diere huise? | Why do animals have homes?', 'vir veiligheid | for safety', ['om te eet | to eat', 'om mooi te lyk | to look pretty', 'om te verf | to paint'], 'Dit beskerm hulle. | It protects them.'),
    Q(3, 'Watter dier bou nie sy eie huis nie? | Which animal does not build its home?', 'slang | snake', ['voël | bird', 'kewer | beetle', 'mier | ant'], 'Slange kruip in gate. | Snakes use holes.'),
    Q(3, 'Wie kan sy huis saamdra? | Who can take its home along?', 'slak en skilpad | snail and tortoise', ['voël en by | bird and bee', 'slang en mier | snake and ant', 'bobbejaan en eekhoring | baboon and squirrel'], 'Albei het ’n dop. | Both have a shell.'),
    Q(3, 'Watter bou ’n korf van was? | Which builds a hive of wax?', 'by | bee', ['voël | bird', 'mier | ant', 'slang | snake'], 'Bye maak was. | Bees make wax.'),
    Q(3, 'Wat is die voël se huis? | What is a bird’s home?', 'nes | nest', ['korf | hive', 'dop | shell', 'gat | hole'], 'Eiers lê in die nes. | Eggs lie in the nest.', 'nest-with-eggs'),
    Q(3, 'Waar sit die slak as dit gevaarlik is? | Where does a snail go when in danger?', 'in sy dop | into its shell', ['in ’n nes | into a nest', 'in ’n korf | into a hive', 'in ’n groot gat | into a big hole'], 'Die dop beskerm. | The shell protects.'),
    Q(4, 'Daar is 4 diere: voël, slak, by, slang. Hoeveel bou iets? | There are 4 animals: bird, snail, bee, snake. How many build something?', '2 | 2', ['1 | 1', '3 | 3', '4 | 4'], 'Voël en by bou. | Bird and bee build.'),
    Q(4, 'Wie het nie ’n eie huis nodig as hy reis nie? | Who does not need to find a new home when it travels?', 'slak | snail', ['voël | bird', 'slang | snake', 'bobbejaan | baboon'], 'Die slak het sy huis by hom. | The snail has its home with it.'),
    Q(4, 'Die skilpad se dop is ook … | The tortoise’s shell is also …', 'sy beskerming | its protection', ['sy kos | its food', 'sy gewone kombuis | its ordinary kitchen', 'sy bed | its bed'], 'Dit is veilig binne. | It is safe inside.'),
    Q(5, 'Miere bou ondergronds. Wat is hulle huis? | Ants build underground. What is their home?', '’n miernes | an ant nest', ['’n voëlnes | a bird’s nest', '’n korf | a hive', '’n dop | a shell'], 'Miere maak ’n nes. | Ants make a nest.'),
  ],
);

// ================================================================= animals in water
const U2: Unit = U(
  'life-g-animals-in-water',
  'Diere in die water | Animals in water',
  'Rivier, dam, see en rotspoel | River, dam, sea and rock pool',
  'fish',
  [life(2, 2, 'Beginning Knowledge: animals and creatures that live in water (fresh water, salt water, rock pool)')],
  [
    G('Soetwater | Fresh water', 'Rivier en dam het soet water. Daar leef visse, paddas, krokodille en naaldekokers. | Rivers and dams have fresh water. Fish, frogs, crocodiles and dragonflies live there.', 'crocodile', 'Perdevarke woon ook in riviere. | Hippos live in rivers too.'),
    G('Seewater | Sea water', 'Die see het sout water. Daar leef haaie, krappe en walvisse. Dolfyne kom op vir lug. | The sea has salt water. Sharks, crabs and whales live there. Dolphins come up for air.', 'shark'),
    G('Rotspoel | Rock pool', 'By die see bly water agter in ’n rotspoel. Seesterre, krappe en klein visse woon daar. | At the sea some water stays in a rock pool. Starfish, crabs and small fish live there.', 'star'),
    G('Water is huis | Water is home', 'Visse haal asem met kieue. Ons moet water skoon hou vir hulle. | Fish breathe with gills. We must keep water clean for them.', 'tropical-fish'),
  ],
  [
    Q(1, 'Waar leef ’n krokodil? | Where does a crocodile live?', 'in ’n rivier | in a river', ['in die lug | in the air', 'in ’n nes | in a nest', 'in die sneeu | in the snow'], 'Krokodille woon in riviere. | Crocodiles live in rivers.', 'crocodile'),
    Q(1, 'Waar leef ’n haai? | Where does a shark live?', 'in die see | in the sea', ['in ’n dam | in a dam', 'in ’n bos | in a forest', 'in ’n tuin | in a garden'], 'Haaie is seediere. | Sharks are sea animals.', 'shark'),
    Q(1, 'Hoe is die water in die see? | What is sea water like?', 'sout | salty', ['soet | sweet', 'warm soos tee | warm as tea', 'swart | black'], 'Seewater is sout. | Sea water is salty.'),
    Q(1, 'Wat is ’n rotspoel? | What is a rock pool?', 'water by die rotse | water among rocks', ['’n rivier | a river', '’n dam | a dam', 'water in ’n emmer | water in a bucket'], 'Seewater bly agter. | Sea water stays behind.'),
    Q(2, 'Watter dier leef in ’n rotspoel? | Which animal lives in a rock pool?', 'seester | starfish', ['leeu | lion', 'olifant | elephant', 'sebra | zebra'], 'Seesterre hou van rotspoele. | Starfish like rock pools.', 'star'),
    Q(2, 'Waar leef paddas? | Where do frogs live?', 'by ’n dam | near a dam', ['in die woestyn | in the desert', 'in die lug | in the sky', 'op ’n berg | on a mountain'], 'Paddas hou van water. | Frogs like water.', 'frog'),
    Q(2, 'Waarmee haal visse asem? | What do fish breathe with?', 'kieue | gills', ['longe | lungs', 'bene | legs', 'vlerke | wings'], 'Kieue haal suurstof uit water. | Gills take oxygen from water.', 'fish'),
    Q(2, 'Watter een leef in soetwater? | Which one lives in fresh water?', 'perdevark | hippo', ['bobbejaan | baboon', 'seester | starfish', 'walvis | whale'], 'Riviere het soet water. | Rivers have fresh water.', 'hippopotamus'),
    Q(2, 'Wat kom op vir lug? | Which sea animal comes up for air?', 'dolfyn | dolphin', ['haai | shark', 'krap | crab', 'seester | starfish'], 'Dolfyne haal asem met longe. | Dolphins breathe with lungs.', 'dolphin'),
    Q(3, 'Watter water is sout? | Which water is salty?', 'die see | the sea', ['’n dam | a dam', '’n rivier | a river', '’n put | a well'], 'Net die see is sout. | Only the sea is salty.'),
    Q(3, 'Watter een leef nie in die see nie? | Which one does not live in the sea?', 'padda | frog', ['haai | shark', 'krap | crab', 'walvis | whale'], 'Paddas leef by soetwater. | Frogs live near fresh water.'),
    Q(3, 'Wat gebeur as die rivier vuil is? | What happens if the river is dirty?', 'diere raak siek | animals get sick', ['visse sing | fish sing', 'dit raak soet | it turns sweet', 'die water word helder | the water turns clear'], 'Skoon water is belangrik. | Clean water matters.'),
    Q(3, 'Watter dier met skêre leef in ’n poel? | Which animal with claws lives in a pool?', 'krap | crab', ['haai | shark', 'dolfyn | dolphin', 'perdevark | hippo'], 'Krappe het skêre. | Crabs have claws.', 'crab'),
    Q(3, 'Naaldekokers vlieg bo … | Dragonflies fly over …', 'dams | dams', ['woestyne | deserts', 'rotspoele | rock pools only', 'die see alleen | the sea only'], 'Hulle leef by soetwater. | They live near fresh water.', 'bug'),
    Q(4, 'Ons vang ’n vis uit ’n dam. Dit is … | We catch a fish in a dam. It is a … fish.', 'soetwatervis | fresh-water fish', ['seewatervis | sea fish', 'rotspoelvis | rock pool fish', 'diepseewatervis | deep sea water fish'], 'Dams het soet water. | Dams have fresh water.'),
    Q(4, 'Watter paar leef albei in die see? | Which pair both live in the sea?', 'haai en walvis | shark and whale', ['padda en krokodil | frog and crocodile', 'haai en padda | shark and frog', 'perdevark en haai | hippo and shark'], 'Albei is seediere. | Both are sea animals.'),
    Q(4, 'Hoekom moet ons rivier skoon hou? | Why must we keep rivers clean?', 'diere leef daarin | animals live in it', ['dit is mooi alleen | it only looks nice', 'dit is warm | it is warm', 'dit is blou | it is blue'], 'Dit is hul huis. | It is their home.'),
    Q(5, 'Die see kom terug by die rotspoel. Wat gebeur? | The tide comes back to the rock pool. What happens?', 'dit vul weer met seewater | it fills with sea water again', ['dit word ’n rivier | it becomes a river', 'dit word vir altyd ’n droë woestyn | it becomes a dry desert for ever', 'dit verdwyn vir altyd | it vanishes for ever'], 'Die gety bring water. | The tide brings water.'),
  ],
);

// ================================================================= life cycles
const U3: Unit = U(
  'life-g-life-cycles-four',
  'Lewensiklusse | Life cycles',
  'Skoenlapper, padda, hoender en hond | Butterfly, frog, chicken and dog',
  'butterfly',
  [life(3, 2, 'Beginning Knowledge: life cycles (mammal, insect, amphibian, bird)')],
  [
    G('Wat is ’n lewensiklus? | What is a life cycle?', '’n Lewensiklus wys hoe ’n lewende ding groei en weer klein een kry. Dit gaan in ’n kring. | A life cycle shows how a living thing grows and then has young. It goes in a circle.', 'recycling-symbol'),
    G('Skoenlapper | Butterfly', 'Eier, ruspe, papie, skoenlapper. Die ruspe eet baie blare. Die papie is stil. | Egg, caterpillar, chrysalis, butterfly. The caterpillar eats many leaves. The chrysalis is still.', undefined, 'Die ruspe word ’n skoenlapper in die papie. | The caterpillar becomes a butterfly inside the chrysalis.', D(CYCLE, [dp('e', 200, 48, 'Eier | Egg', 'Dit begin hier. | It starts here.'), dp('c', 340, 150, 'Ruspe | Caterpillar', 'Eet blare en groei. | Eats leaves and grows.'), dp('p', 200, 252, 'Papie | Chrysalis', 'Dit rus en verander. | It rests and changes.'), dp('b', 62, 152, 'Skoenlapper | Butterfly', 'Dit lê weer eiers. | It lays eggs again.')])),
    G('Padda en hoender | Frog and chicken', 'Padda: eier, paddavis, jong padda, padda. Hoender: eier, kuiken, hen. | Frog: egg, tadpole, young frog, frog. Chicken: egg, chick, hen.', 'frog'),
    G('Hond | Dog', 'Soogdiere soos ’n hond kry kleintjies, nie eiers nie. ’n Hond: werpsel, hondjie, groot hond. | Mammals like a dog have babies, not eggs. A dog: puppy, young dog, grown dog.', 'dog'),
  ],
  [
    Q(1, 'Wat kom eerste by ’n skoenlapper? | What comes first for a butterfly?', 'eier | egg', ['ruspe | caterpillar', 'papie | chrysalis', 'skoenlapper | butterfly'], 'Dit begin met ’n eier. | It starts with an egg.', 'egg'),
    Q(1, 'Wat word ’n ruspe? | What does a caterpillar become?', 'skoenlapper | butterfly', ['seester | starfish', 'krokodil | crocodile', 'eekhoring | squirrel'], 'Ruspe word skoenlapper. | A caterpillar becomes a butterfly.', 'butterfly'),
    Q(1, 'Wat kom uit ’n hoendereier? | What hatches from a chicken egg?', 'kuiken | chick', ['hondjie | puppy', 'ruspe | caterpillar', 'paddavis | tadpole'], 'Kuikens broei uit. | Chicks hatch.', 'hatching-chick'),
    Q(1, 'Wat is ’n paddavis? | What is a tadpole?', 'jong padda | a young frog', ['jong vis | a young fish', 'jong slang | a young snake', 'jong voël | a young bird'], 'Dit word ’n padda. | It becomes a frog.'),
    Q(2, 'Wat kom ná die ruspe? | What comes after the caterpillar?', 'papie | chrysalis', ['eier | egg', 'volwasse padda | adult frog', 'blaar | leaf'], 'Ruspe, papie. | Caterpillar, chrysalis.'),
    Q(2, 'Watter dier begin as ’n paddavis? | Which animal starts as a tadpole?', 'padda | frog', ['hond | dog', 'hoender | chicken', 'skoenlapper | butterfly'], 'Paddavis word padda. | A tadpole becomes a frog.', 'frog'),
    Q(2, 'Wat kry ’n hond? | What does a dog have?', 'hondjies | puppies', ['eiers | eggs', 'ruspes | caterpillars', 'paddavisse | tadpoles'], 'Honde kry kleintjies. | Dogs have puppies.', 'dog'),
    Q(2, 'Hoeveel stappe het die skoenlapper se siklus? | How many stages in the butterfly cycle?', '4 | 4', ['2 | 2', '3 | 3', '8 | 8'], 'Eier, ruspe, papie, skoenlapper. | Egg, caterpillar, chrysalis, butterfly.'),
    Q(2, 'Waar begin die hoender se siklus? | Where does the chicken cycle begin?', 'by die eier | at the egg', ['by die hen | at the hen', 'by die kuiken | at the chick', 'by die nes | at the nest'], 'Eerste die eier. | First the egg.'),
    Q(3, 'Watter volgorde is reg vir ’n padda? | Which order is right for a frog?', 'eier, paddavis, padda | egg, tadpole, frog', ['paddavis, eier, padda | tadpole, egg, frog', 'padda, eier, paddavis | frog, egg, tadpole', 'eier, padda, paddavis | egg, frog, tadpole'], 'Eier, paddavis, jong padda, padda. | Egg, tadpole, young frog, frog.'),
    Q(3, 'Watter dier is ’n soogdier? | Which animal is a mammal?', 'hond | dog', ['padda | frog', 'hoender | chicken', 'by | bee'], 'Honde kry kleintjies. | Dogs have live young.'),
    Q(3, 'Wat doen die ruspe die meeste? | What does a caterpillar do most?', 'eet blare | eats leaves', ['dans | dances', 'slaap heeldag | sleeps all day', 'swem | swims'], 'Dit groei vinnig. | It grows fast.', 'bug'),
    Q(3, 'Wat doen die papie? | What does the chrysalis do?', 'rus en verander | rests and changes', ['vlieg weg | flies away', 'eet baie | eats a lot', 'swem in die dam | swims in the pond'], 'Binne vorm ’n skoenlapper. | A butterfly forms inside.'),
    Q(3, 'Wat lê ’n volwasse skoenlapper? | What does a grown butterfly lay?', 'eiers | eggs', ['paddavisse | tadpoles', 'hondjies | puppies', 'kuikens | chicks'], 'Die siklus begin weer. | The cycle starts again.'),
    Q(4, 'Hoekom noem ons dit ’n siklus? | Why do we call it a cycle?', 'dit begin weer | it starts again', ['dit het ’n fiets | it has a bicycle', 'dit is rond soos ’n bal | it is round like a ball', 'dit eindig vir ewig | it ends for ever'], 'Dit gaan in ’n kring. | It goes in a circle.'),
    Q(4, 'Wie het geen eiers in sy siklus nie? | Whose cycle has no eggs?', 'hond | dog', ['hoender | chicken', 'padda | frog', 'skoenlapper | butterfly'], 'Soogdiere kry kleintjies. | Mammals have babies.'),
    Q(4, 'Watter stadium beweeg of eet byna nie? | Which stage hardly moves or eats?', 'papie | chrysalis', ['ruspe | caterpillar', 'hen | hen', 'hond | dog'], 'Die papie rus. | The chrysalis rests.'),
    Q(5, 'Hoe is die skoenlapper en padda dieselfde? | How are the butterfly and the frog alike?', 'albei het stadia | both have stages', ['albei is soogdiere | both are mammals', 'albei het vere | both have feathers', 'albei het ’n dop | both have a shell'], 'Hulle verander soos hulle groei. | They change as they grow.'),
    Q(1, 'Wat is die laaste stadium van ’n padda? | What is the last stage of the frog cycle?', 'padda | frog', ['eier | egg', 'paddavis | tadpole', 'ruspe | caterpillar'], 'Volwasse padda. | The grown frog.'),
  ],
);

// ================================================================= animals that work for us
const U4: Unit = U(
  'life-g-animals-that-work',
  'Diere wat vir ons werk | Animals that work for us',
  'Heuning, melk, wol en hulp | Honey, milk, wool and help',
  'cow',
  [life(3, 4, 'Beginning Knowledge: animals and creatures that help us (food, clothes, work)')],
  [
    G('Kos en klere | Food and clothes', 'Bye gee heuning. Hoenders gee eiers. Koeie gee melk. Skape gee wol vir klere. | Bees give honey. Hens give eggs. Cows give milk. Sheep give wool for clothes.', 'cow'),
    G('Honde wat help | Dogs that help', '’n Blindegeleidehond help ’n blinde mens loop. ’n Waghond pas ’n huis op. ’n Snuffelhond vind dinge deur te ruik. | A guide dog helps a blind person walk. A guard dog watches a house. A sniffer dog finds things by smell.', 'guide-dog'),
    G('Donkies en perde | Donkeys and horses', 'Donkies dra vragte. Perde trek karre en dra ruiters. Ox-wa’s is deur osse getrek. | Donkeys carry loads. Horses pull carts and carry riders. Ox-wagons were pulled by oxen.', 'horse'),
    G('Dolfyne en ander helpers | Dolphins and other helpers', 'Daar is stories oor dolfyne wat mense in die see gehelp het. Ons moet diere goed versorg. | There are stories of dolphins that helped people in the sea. We must look after animals well.', 'dolphin'),
  ],
  [
    Q(1, 'Wat gee ’n koei? | What does a cow give?', 'melk | milk', ['eiers | eggs', 'wol | wool', 'heuning | honey'], 'Koeie gee melk. | Cows give milk.', 'cow'),
    Q(1, 'Wat gee ’n hoender? | What does a hen give?', 'eiers | eggs', ['melk | milk', 'wol | wool', 'heuning | honey'], 'Hoenders lê eiers. | Hens lay eggs.', 'chicken'),
    Q(1, 'Wat gee ’n skaap? | What does a sheep give?', 'wol | wool', ['melk | milk', 'eiers | eggs', 'suiker | sugar'], 'Wol vir klere. | Wool for clothes.', 'ewe'),
    Q(1, 'Wat gee ’n by? | What does a bee give?', 'heuning | honey', ['sjokolade | chocolate', 'melk | milk', 'eiers | eggs'], 'Bye maak heuning. | Bees make honey.', 'honeybee'),
    Q(2, 'Wie help ’n blinde mens? | Who helps a blind person?', '’n geleidehond | a guide dog', ['’n opgeleide perd | a trained horse', '’n hoender | a hen', '’n by | a bee'], 'Geleidehonde lei mense. | Guide dogs lead people.', 'guide-dog'),
    Q(2, 'Wie pas ’n huis op? | Who guards a house?', '’n waghond | a guard dog', ['’n olifant | an elephant', '’n koei | a cow', '’n perd | a horse'], 'Waghonde blaf. | Guard dogs bark.', 'dog'),
    Q(2, 'Wie dra vragte? | Who carries loads?', '’n donkie | a donkey', ['’n goudvis | a goldfish', '’n hoender | a hen', '’n by | a bee'], 'Donkies is sterk. | Donkeys are strong.', 'donkey'),
    Q(2, 'Wat trek ’n kar? | What can pull a cart?', '’n perd | a horse', ['’n slak | a snail', '’n hoender | a hen', '’n mier | an ant'], 'Perde is sterk. | Horses are strong.', 'horse'),
    Q(2, 'Wat vind ’n snuffelhond? | What does a sniffer dog find?', 'dinge met sy neus | things with its nose', ['dinge met sy oë | things with its eyes', 'dinge met sy stert | things with its tail', 'niks | nothing'], 'Honde ruik goed. | Dogs smell well.'),
    Q(3, 'Wat maak ons van wol? | What do we make from wool?', 'truie | jerseys', ['brood | bread', 'melk | milk', 'pap | porridge'], 'Wol is warm. | Wool is warm.'),
    Q(3, 'Watter diere gee ons kos? | Which animals give us food?', 'koei en hoender | cow and hen', ['donkie en perd | donkey and horse', 'honde en kanaries | dogs and canaries', 'slak en slang | snail and snake'], 'Melk en eiers is kos. | Milk and eggs are food.'),
    Q(3, 'Wat moet ons vir diere doen? | What must we do for animals?', 'goed versorg | look after well', ['hulle pla | tease them', 'hulle skop | kick them', 'hulle in ’n kas toesluit | lock them in a cupboard'], 'Hulle werk vir ons. | They work for us.'),
    Q(3, 'Wie het in die ou dae ’n ox-wa getrek? | Who pulled an ox-wagon long ago?', 'osse | oxen', ['donkies alleen | donkeys only', 'honde | dogs', 'hoenders | chickens'], 'Osse is sterk. | Oxen are strong.'),
    Q(3, 'Wie help mense in die see volgens stories? | Which animal helps people in the sea in stories?', 'dolfyn | dolphin', ['skaap | sheep', 'hoender | chicken', 'bobbejaan | baboon'], 'Dolfyne is vriendelik. | Dolphins are friendly.', 'dolphin'),
    Q(4, 'Hoekom het ’n blinde mens ’n geleidehond nodig? | Why does a blind person need a guide dog?', 'om veilig te loop | to walk safely', ['om te eet | to eat', 'om te sing | to sing', 'om saam te speel in die tuin | to play together in the garden'], 'Die hond lei. | The dog leads.'),
    Q(4, '3 koeie gee elk 2 liter. Hoeveel liter? | 3 cows each give 2 litres. How many litres?', '6 | 6', ['5 | 5', '8 | 8', '9 | 9'], '2 + 2 + 2 = 6.', 'cow'),
    Q(4, 'Watter dier werk vir ’n boer? | Which animal works for a farmer?', 'donkie | donkey', ['goudvis | goldfish', 'papegaai | parrot', 'kanarie | canary'], 'Donkies werk op plase. | Donkeys work on farms.'),
    Q(5, 'Elke dag dra ’n donkie 10 kg. Hoeveel in 2 dae? | A donkey carries 10 kg a day. How many kg in 2 days?', '20 | 20', ['12 | 12', '10 | 10', '30 | 30'], '10 + 10 = 20.'),
    Q(1, 'Waar kom wol vandaan? | Where does wool come from?', 'skape | sheep', ['koeie | cows', 'pluimvee | poultry', 'honde | dogs'], 'Skape dra wol. | Sheep grow wool.', 'ewe'),
  ],
);

// ================================================================= special days
const U5: Unit = U(
  'life-g-special-days',
  'Spesiale dae | Special days',
  'Vakansiedae en feeste in Suid-Afrika | Holidays and festivals in South Africa',
  'party-popper',
  [life(1, 1, 'Festivals and special days celebrated by the community'), life(2, 4, 'Festivals and special days (public holidays)'), life(3, 3, 'Festivals and special days (public holidays and religious days)')],
  [
    G('Openbare vakansiedae | Public holidays', 'Op openbare vakansiedae is daar nie skool nie. Jeugdag is 16 Junie. Erfenisdag is 24 September. Kersdag is 25 Desember. | On public holidays there is no school. Youth Day is 16 June. Heritage Day is 24 September. Christmas Day is 25 December.', 'calendar'),
    G('Vryheid en regte | Freedom and rights', 'Vryheidsdag is 27 April. In 1994 het almal in ons land vir die eerste keer gestem. Menseregtedag is 21 Maart. | Freedom Day is 27 April. In 1994 everyone in our country voted for the first time. Human Rights Day is 21 March.', 'check-mark-button'),
    G('Ons vier fees | We celebrate', 'Mense vier Kersfees, Paasfees, Eid en Diwali. Elke gesin het spesiale dae. Ons respekteer ander se feesdae. | People celebrate Christmas, Easter, Eid and Diwali. Every family has special days. We respect other people’s special days.', 'party-popper'),
    G('Eie dae | Our own days', 'Ons verjaarsdag is ’n spesiale dag. Ons skryf dit op die kalender. | Our birthday is a special day. We write it on the calendar.', 'birthday-cake'),
  ],
  [
    Q(1, 'Wanneer is Kersdag? | When is Christmas Day?', '25 Desember | 25 December', ['16 Junie | 16 June', '24 September | 24 September', '1 Januarie | 1 January'], 'Kersdag is 25 Desember. | Christmas Day is 25 December.'),
    Q(1, 'Wanneer is Jeugdag? | When is Youth Day?', '16 Junie | 16 June', ['25 Desember | 25 December', '27 April | 27 April', '9 Augustus | 9 August'], 'Jeugdag is 16 Junie. | Youth Day is 16 June.'),
    Q(1, 'Wat is Nuwejaarsdag se datum? | What is the date of New Year’s Day?', '1 Januarie | 1 January', ['25 Desember | 25 December', '16 Junie | 16 June', '31 Maart | 31 March'], 'Eerste dag van die jaar. | The first day of the year.'),
    Q(1, 'Waar skryf ons ’n verjaarsdag op? | Where do we write a birthday?', 'op die kalender | on the calendar', ['op die bord se bokant | on the plate', 'in die water | in the water', 'op die skool se dak | on the school roof'], 'Die kalender wys datums. | The calendar shows dates.', 'calendar'),
    Q(2, 'Wat is Erfenisdag? | What is Heritage Day?', 'ons kulture vier | we celebrate our cultures', ['’n skooldag | a school day', '’n sportdag net vir kinders | a sport day for children only', '’n koue dag | a cold day'], 'Ons vier ons kulture. | We celebrate our cultures.'),
    Q(2, 'Wanneer is Erfenisdag? | When is Heritage Day?', '24 September | 24 September', ['30 September | 30 September', '25 Desember | 25 December', '16 Desember | 16 December'], '24 September. | 24 September.'),
    Q(2, 'Wat vier ons op Vryheidsdag? | What do we celebrate on Freedom Day?', 'die eerste vrye stemming | the first free vote', ['’n verjaarsdag | a birthday', '’n skool | a school', 'die eerste sokkerwedstryd | the first football match'], 'In 1994 het almal gestem. | In 1994 everyone voted.'),
    Q(2, 'Wanneer is Vryheidsdag? | When is Freedom Day?', '27 April | 27 April', ['21 Maart | 21 March', '16 Junie | 16 June', '9 Augustus | 9 August'], '27 April. | 27 April.'),
    Q(2, 'Is daar skool op ’n openbare vakansiedag? | Is there school on a public holiday?', 'nee | no', ['ja | yes', 'altyd | always', 'net vir klein kinders | only for little children'], 'Dis ’n vakansiedag. | It is a holiday.'),
    Q(3, 'Wat is Menseregtedag se datum? | What is the date of Human Rights Day?', '21 Maart | 21 March', ['16 Junie | 16 June', '27 April | 27 April', '9 Augustus | 9 August'], '21 Maart. | 21 March.'),
    Q(3, 'Wie vier Diwali? | Who celebrates Diwali?', 'Hindoes | Hindus', ['net boere | only farmers', 'net onderwysers | only teachers', 'net kinders | only children'], 'Diwali is ’n Hindoe-fees. | Diwali is a Hindu festival.'),
    Q(3, 'Wie vier Eid? | Who celebrates Eid?', 'Moslems | Muslims', ['net skoolkinders | only learners', 'net voetballers | only footballers', 'niemand | nobody'], 'Eid is ’n Moslem-fees. | Eid is a Muslim festival.'),
    Q(3, 'Wat doen ons as ander ’n ander fees vier? | What do we do when others celebrate a different festival?', 'respekteer hulle | respect them', ['lag vir hulle | laugh at them', 'ignoreer hulle | ignore them', 'dink hulle is gek | think they are silly'], 'Ons almal is anders. | We are all different.'),
    Q(3, 'Wat is Jeugdag? | What do we remember on Youth Day?', 'skoolkinders van 1976 | schoolchildren of 1976', ['die eerste rugbywedstryd | the first rugby match', 'die eerste groot sokkerwedstryd | the first big football match', 'die eerste skool | the first school'], 'Jeugdag onthou jong mense. | Youth Day remembers young people.'),
    Q(4, 'Watter een is in Desember? | Which one is in December?', 'Kersdag | Christmas Day', ['Nuwejaarsdag | New Year’s Day', 'Erfenisdag | Heritage Day', 'Vryheidsdag | Freedom Day'], 'Kersdag is 25 Desember. | Christmas is 25 December.'),
    Q(4, 'Watter een is in Junie? | Which one is in June?', 'Jeugdag | Youth Day', ['Kersdag | Christmas Day', 'Erfenisdag | Heritage Day', 'Vryheidsdag | Freedom Day'], 'Jeugdag is 16 Junie. | Youth Day is 16 June.'),
    Q(4, 'Jou verjaarsdag is op 9 Maart. In watter maand? | Your birthday is on 9 March. Which month?', 'Maart | March', ['Mei | May', 'Junie | June', 'September | September'], '9 Maart is in Maart. | 9 March is in March.'),
    Q(5, 'Vryheidsdag en Menseregtedag: watter is eerste in die jaar? | Freedom Day and Human Rights Day: which is first in the year?', 'Menseregtedag | Human Rights Day', ['Vryheidsdag | Freedom Day', 'albei ewe | both together', 'albei op dieselfde dag | both on the same day'], '21 Maart voor 27 April. | 21 March before 27 April.'),
  ],
);

// ================================================================= jobs
const U6: Unit = U(
  'life-g-jobs-community-workers',
  'Werk in my gemeenskap | Jobs in my community',
  'Wie help ons en wie verkoop vir ons? | Who helps us and who sells to us?',
  'woman-health-worker',
  [life(1, 3, 'Beginning Knowledge: my community (people who help us and people who sell goods)'), life(2, 3, 'Beginning Knowledge: people who help us'), life(2, 4, 'Beginning Knowledge: people who work at night')],
  [
    G('Mense wat help | People who help', '’n Verpleegster werk by die kliniek. ’n Onderwyser leer ons. ’n Polisieman en ’n brandweerman hou ons veilig. | A nurse works at the clinic. A teacher teaches us. A police officer and a firefighter keep us safe.', 'woman-health-worker'),
    G('Mense wat verkoop | People who sell', '’n Bakker bak brood. ’n Winkelier verkoop vir ons. ’n Boer kweek kos. Ons betaal met geld. | A baker bakes bread. A shopkeeper sells to us. A farmer grows food. We pay with money.', 'bread'),
    G('Mense wat bou en herstel | People who build and fix', '’n Bouer bou huise. ’n Loodgieter herstel krane. ’n Elektrisiën herstel ligte. | A builder builds houses. A plumber fixes taps. An electrician fixes lights.', 'hammer'),
    G('Enigeen kan enige werk kies | Anyone can choose any job', '’n Man of ’n vrou kan enige werk doen. Ook ’n taxibestuurder of ’n dokter. Sommige werk saans, soos wagte. | A man or a woman can do any job. A taxi driver or a doctor too. Some people work at night, like guards.', 'taxi'),
  ],
  [
    Q(1, 'Wie werk by die kliniek? | Who works at the clinic?', 'verpleegster | nurse', ['bakker | baker', 'bouer | builder', 'brandweerman | firefighter'], 'Verpleegsters help siek mense. | Nurses help sick people.', 'woman-health-worker'),
    Q(1, 'Wie bak brood? | Who bakes bread?', 'bakker | baker', ['loodgieter | plumber', 'onderwyser | teacher', 'bestuurder | driver'], 'Bakkers bak brood. | Bakers bake bread.', 'bread'),
    Q(1, 'Wie blus ’n vuur? | Who puts out a fire?', 'brandweerman | firefighter', ['bakker | baker', 'winkelier | shopkeeper', 'taxibestuurder | taxi driver'], 'Brandweermanne blus vure. | Firefighters put out fires.', 'firefighter'),
    Q(1, 'Wie leer ons by die skool? | Who teaches us at school?', 'onderwyser | teacher', ['boer | farmer', 'bouer | builder', 'bestuurder | driver'], 'Onderwysers leer. | Teachers teach.'),
    Q(2, 'Wie verkoop ons brood by die winkel? | Who sells us bread at the shop?', 'winkelier | shopkeeper', ['bouer | builder', 'elektrisiën | electrician', 'bestuurder | driver'], 'Winkeliers verkoop. | Shopkeepers sell.'),
    Q(2, 'Wie herstel ’n kraan? | Who fixes a tap?', 'loodgieter | plumber', ['bakker | baker', 'onderwyser | teacher', 'polisieman | police officer'], 'Loodgieters werk met pype. | Plumbers work with pipes.'),
    Q(2, 'Wie bou ’n huis? | Who builds a house?', 'bouer | builder', ['verwer | painter', 'dokter | doctor', 'boer | farmer'], 'Bouers bou. | Builders build.', 'construction-worker'),
    Q(2, 'Wie kweek mielies? | Who grows maize?', 'boer | farmer', ['bakker | baker', 'dokter | doctor', 'wag | guard'], 'Boere kweek kos. | Farmers grow food.', 'farmer'),
    Q(2, 'Waarmee betaal ons? | What do we pay with?', 'geld | money', ['blare | leaves', 'klippe | stones', 'woorde | words'], 'Ons gebruik geld. | We use money.', 'coin'),
    Q(3, 'Wie werk saans? | Who may work at night?', 'wag | guard', ['onderwyser | teacher', 'bakker by dag | day baker', 'skoolbus | school bus'], 'Wagte pas ’s nags op. | Guards keep watch at night.'),
    Q(3, 'Wie hou ons veilig? | Who keeps us safe?', 'polisie | police', ['bakker | baker', 'skoenmaker | shoemaker', 'kok | cook'], 'Die polisie beskerm. | The police protect.', 'police-officer'),
    Q(3, 'Kan ’n vrou ’n dokter wees? | Can a woman be a doctor?', 'ja | yes', ['nee | no', 'net saans | only at night', 'net as sy bakker is | only if she is a baker'], 'Enige mens kan enige werk kies. | Anyone can choose any job.'),
    Q(3, 'Kan ’n man ’n onderwyser wees? | Can a man be a teacher?', 'ja | yes', ['nee | no', 'net vir seuns | only for boys', 'net in die winter | only in winter'], 'Enige mens kan enige werk kies. | Anyone can choose any job.'),
    Q(3, 'Wie bestuur ’n taxi? | Who drives a taxi?', 'taxibestuurder | taxi driver', ['verpleegster | nurse', 'biblioteekdame | librarian', 'brandweerman | firefighter'], 'Taxibestuurders vervoer mense. | Taxi drivers carry people.', 'taxi'),
    Q(4, 'Wie gee ’n diens, nie goedere nie? | Which one gives a service, not goods?', 'verpleegster | nurse', ['bakker | baker', 'winkelier | shopkeeper', 'brandweerman | firefighter'], 'Sy help, sy verkoop niks. | She helps; she sells nothing.'),
    Q(4, 'Wie herstel ’n lig wat nie brand nie? | Who fixes a light that does not work?', 'elektrisiën | electrician', ['loodgieter | plumber', 'brandweerman | firefighter', 'verpleegster | nurse'], 'Elektrisiëns werk met stroom. | Electricians work with power.', 'light-bulb'),
    Q(4, 'Ma verdien R200 en Pa verdien R300. Saam? | Mum earns R200 and Dad earns R300. Together?', 'R500 | R500', ['R100 | R100', 'R400 | R400', 'R600 | R600'], '200 + 300 = 500.'),
    Q(5, 'Ek wil siek kinders help. Watter werk pas? | I want to help sick children. Which job fits?', 'dokter of verpleegster | doctor or nurse', ['elektrisiën of loodgieter | electrician or plumber', 'boer of bestuurder | farmer or driver', 'loodgieter of verver | plumber or painter'], 'Hulle werk met siek mense. | They work with sick people.'),
  ],
);

// ================================================================= asking for help
const U7: Unit = U(
  'life-g-asking-for-help',
  'Hoe vra ek hulp? | How do I ask for help?',
  'Vra mooi, sê waar jy is | Ask politely and say where you are',
  'telephone-receiver',
  [life(2, 3, 'Beginning Knowledge: people who help us (how to ask for information and help, emergency numbers)')],
  [
    G('Mense wat help | People who help', 'Die kliniekverpleegster help siek mense. Die biblioteekdame help ons boeke vind. Die onderwyser help ons leer. | The clinic nurse helps sick people. The librarian helps us find books. The teacher helps us learn.', 'books'),
    G('Vra mooi | Ask politely', 'Sê: “Verskoon my, kan jy my help asseblief?” Sê dankie. Luister mooi na die antwoord. | Say: “Excuse me, can you help me please?” Say thank you. Listen well to the answer.', 'speech-balloon'),
    G('Noodgeval | Emergency', 'Bel 10111 vir die polisie en 10177 vir ’n ambulans. Op ’n selfoon kan jy 112 bel. Bly kalm. | Phone 10111 for the police and 10177 for an ambulance. On a cell phone you can phone 112. Stay calm.', 'telephone-receiver'),
    G('Wat sê ek? | What do I say?', 'Sê jou naam. Sê waar jy is. Sê wat gebeur het. Hang nie dadelik op nie. | Say your name. Say where you are. Say what happened. Do not hang up right away.', 'speaking-head'),
  ],
  [
    Q(1, 'Wie help ons boeke vind? | Who helps us find books?', 'biblioteekdame | librarian', ['bakker | baker', 'bouer | builder', 'taxibestuurder | taxi driver'], 'Sy werk by die biblioteek. | She works at the library.', 'books'),
    Q(1, 'Wat sê ons nadat iemand help? | What do we say after someone helps?', 'dankie | thank you', ['niks | nothing', 'loop weg | go away', 'bly stil | stay silent'], 'Ons wys respek. | We show respect.'),
    Q(1, 'Watter nommer bel ons vir die polisie? | Which number do we phone for the police?', '10111 | 10111', ['10177 | 10177', '11101 | 11101', '12345 | 12345'], 'Polisie: 10111. | Police: 10111.'),
    Q(1, 'Watter nommer bel ons vir ’n ambulans? | Which number do we phone for an ambulance?', '10177 | 10177', ['10111 | 10111', '17101 | 17101', '77101 | 77101'], 'Ambulans: 10177. | Ambulance: 10177.'),
    Q(2, 'Hoe vra ons om hulp? | How do we ask for help?', 'beleefd | politely', ['hard skree | shout rudely', 'stil bly | stay quiet', 'wegloop | walk away'], 'Ons sê asseblief. | We say please.'),
    Q(2, 'Wat bel ons op ’n selfoon vir nood? | Which number works on a cell phone in an emergency?', '112 | 112', ['111 | 111', '212 | 212', '211 | 211'], '112 werk op selfone. | 112 works on cell phones.'),
    Q(2, 'Wie help siek mense by die kliniek? | Who helps sick people at the clinic?', 'verpleegster | nurse', ['bouer | builder', 'bakker | baker', 'brandweerman | firefighter'], 'Verpleegsters verpleeg. | Nurses nurse.'),
    Q(2, 'Wat sê ons eerste in ’n noodbel? | What do we say first in an emergency call?', 'ons naam | our name', ['ons gunstelingkos | our favourite food', 'ons skool se naam alleen | only our school’s name', 'niks | nothing'], 'Die helper moet weet wie jy is. | The helper must know who you are.'),
    Q(2, 'Wanneer bel ons 10177? | When do we phone 10177?', 'as iemand baie siek is | when someone is very sick', ['vir ’n speletjie | for a game', 'om te sing | to sing', 'as ek honger is en kos soek | when I am hungry for food'], 'Ambulans vir siek mense. | An ambulance for sick people.', 'ambulance'),
    Q(3, 'Waarom sê ons waar ons is? | Why do we say where we are?', 'sodat hulp kan kom | so help can come', ['sodat hulle ons groet | so they greet us', 'omdat dit pret is | because it is fun', 'dit maak nie saak | it does not matter'], 'Hulle moet ons vind. | They must find us.'),
    Q(3, 'Jy is verlore by ’n winkel. Wie vra jy? | You are lost in a shop. Who do you ask?', 'iemand by die kasregister | someone at the till', ['’n vreemdeling in die straat | a stranger in the street', 'niemand nie | nobody', 'iemand wat jou volg | someone following you'], 'Vra ’n winkelwerker. | Ask a shop worker.'),
    Q(3, 'Watter een help ons met ’n storie-boek? | Who helps with a story book?', 'biblioteekdame | librarian', ['loodgieter | plumber', 'bestuurder | driver', 'taxibestuurder | taxi driver'], 'Sy werk met boeke. | She works with books.'),
    Q(3, 'Wat doen ons as ons bang is in ’n noodgeval? | What do we do when afraid in an emergency?', 'bly kalm | stay calm', ['hardloop in die pad | run into the road', 'kruip weg sonder om te praat | hide and say nothing', 'skree sonder om te luister | shout and not listen'], 'Kalm dink help. | Calm thinking helps.'),
    Q(3, 'Wie help ons in ’n brand? | Who helps in a fire?', 'brandweer | fire brigade', ['taxi-bestuurder | taxi driver', 'bakker | baker', 'tuinier | gardener'], 'Brandweer blus. | The fire brigade puts out fires.', 'fire-engine'),
    Q(4, 'Jy sien ’n ongeluk. Wat doen jy? | You see an accident. What do you do?', 'sê vir ’n grootmens | tell a grown-up', ['loop verby | walk past', 'raak aan die bloed | touch the blood', 'neem ’n foto en gaan weg | take a photo and leave'], 'Roep ’n grootmens. | Call a grown-up.'),
    Q(4, 'Ons vra vir hulp: “Kan jy my help …” Wat kom aan die einde? | We ask for help: “Can you help me …” What do we add?', 'asseblief | please', ['of nie | or not', 'nou dadelik | right now', 'vandag | today'], 'Ons is beleefd. | We are polite.'),
    Q(4, 'Hoeveel helpers het ons: verpleegster, onderwyser, biblioteekdame? | How many helpers: nurse, teacher, librarian?', '3 | 3', ['2 | 2', '4 | 4', '1 | 1'], 'Tel hulle. | Count them.'),
    Q(5, 'Ma is baie siek. Jy bel 10177. Wat sê jy? | Mum is very sick. You phone 10177. What do you say?', 'naam, plek en wat gebeur het | name, place and what happened', ['net “Hallo” | only “Hello”', 'net jou naam en jou gunstelingkos | only your name and favourite food', 'niks nie | nothing'], 'Die helper moet alles weet. | The helper needs all the facts.'),
  ],
);

// ================================================================= safe food and water
const U8: Unit = U(
  'life-g-safe-food-water',
  'Veilige kos en water | Safe food and water',
  'Dek toe, hou koud, kook die water | Cover it, keep it cold, boil the water',
  'potable-water',
  [life(2, 1, 'Beginning Knowledge: healthy lifestyle (protect food from flies, keep food cool, purify water)'), life(1, 2, 'Beginning Knowledge: keeping my body safe (wash fruit and vegetables, make water safe to drink)')],
  [
    G('Beskerm jou kos | Protect your food', 'Vlieë dra kieme. Dek kos toe. Was jou hande. Was vrugte en groente. | Flies carry germs. Cover your food. Wash your hands. Wash fruit and vegetables.', 'fly'),
    G('Hou kos koud | Keep food cool', 'Melk en vleis moet in die yskas bly. Warm kos word gou sleg. | Milk and meat must stay in the fridge. Warm food goes bad quickly.', 'glass-of-milk'),
    G('Maak water veilig | Make water safe', 'Kook vuil water. Laat dit afkoel. Of sif dit deur ’n skoon lap. Dit maak kieme dood. | Boil dirty water. Let it cool. Or strain it through a clean cloth. Boiling kills germs.', 'droplet'),
    G('Gesond leef | Live healthily', 'Speel buite. Slaap genoeg. Kyk nie te lank TV nie. Rook, drank en dwelms is skadelik. | Play outside. Sleep enough. Do not watch TV for too long. Smoking, alcohol and drugs are harmful.', 'television'),
  ],
  [
    Q(1, 'Wat dra vlieë? | What do flies carry?', 'kieme | germs', ['sjokolade | chocolate', 'water | water', 'wol | wool'], 'Vlieë maak kos vuil. | Flies make food dirty.', 'fly'),
    Q(1, 'Wat doen ons met kos om vlieë weg te hou? | What do we do with food to keep flies away?', 'dek dit toe | cover it', ['los dit oop | leave it open', 'sit dit in die son | put it in the sun', 'gooi dit weg | throw it away'], 'Toe kos is veilig. | Covered food is safe.'),
    Q(1, 'Hoe maak ons vuil water veilig? | How do we make dirty water safe?', 'kook dit | boil it', ['verf dit | paint it', 'vries dit net | just freeze it', 'laat dit staan in die son alleen | leave it in the sun only'], 'Kook maak kieme dood. | Boiling kills germs.'),
    Q(1, 'Waar bly melk koud? | Where does milk stay cold?', 'in die yskas | in the fridge', ['in die son | in the sun', 'op die dak | on the roof', 'op die tafel in die son | on the table in the sun'], 'Yskas is koud. | A fridge is cold.', 'glass-of-milk'),
    Q(2, 'Wat doen ons voor ons eet? | What do we do before we eat?', 'was ons hande | wash our hands', ['hardloop | run', 'sing | sing', 'speel met die hond | play with the dog'], 'Hande dra kieme. | Hands carry germs.', 'soap'),
    Q(2, 'Wat doen ons met vrugte? | What do we do with fruit before eating?', 'was dit | wash it', ['verf dit | paint it', 'sny dit nie | never cut it', 'gooi dit | throw it'], 'Dit maak dit skoon. | It cleans it.', 'red-apple'),
    Q(2, 'Waarmee kan ons vuil water sif? | What can we use to strain dirty water?', 'sif dit deur ’n skoon lap | strain through a clean cloth', ['drink dit vuil | drink it dirty', 'gooi sout in | add sugar', 'laat die kinders daarin swem | let the children swim in it'], 'Dit haal vuilgoed uit. | It removes dirt.'),
    Q(2, 'Wat moet ons ná kook van water doen? | What do we do after boiling water?', 'laat dit afkoel | let it cool', ['drink dit warm | drink it boiling', 'sit dit weer in die son | put it back in the sun', 'gooi dit uit | pour it out'], 'Warm water brand. | Hot water burns.'),
    Q(2, 'Waarom is die yskas goed? | Why is the fridge good?', 'kos bly vars | food stays fresh', ['kos word warm | food gets warm', 'kos word baie warm en sag | food gets very warm and soft', 'kos verdwyn | food disappears'], 'Koue hou kos vars. | Cold keeps food fresh.'),
    Q(3, 'Watter een is skadelik? | Which one is harmful?', 'rook | smoking', ['hardloop | running', 'slaap | sleeping', 'water drink | drinking water'], 'Rook maak siek. | Smoking makes you ill.'),
    Q(3, 'Hoe lank mag ons TV kyk? | How long may we watch TV?', 'nie te lank nie | not too long', ['die hele dag | all day', 'heel nag | all night', 'so lank as ek wil | as long as I like'], 'Speel ook buite. | Also play outside.'),
    Q(3, 'Watter water is veilig? | Which water is safe to drink?', 'gekookte water | boiled water', ['water uit ’n vuil plas | water from a dirty puddle', 'water uit ’n riool | sewer water', 'seewater | sea water'], 'Dit is skoon. | It is clean.'),
    Q(3, 'Wat gebeur met warm vleis in die son? | What happens to meat left in the sun?', 'dit word sleg | it goes bad', ['dit word vars | it gets fresher', 'dit word ys | it turns to ice', 'dit sing | it sings'], 'Hitte laat kos vrot. | Heat makes food rot.'),
    Q(3, 'Waarom moet ons vlieë uit ons kos hou? | Why keep flies off our food?', 'hulle bring kieme | they bring germs', ['hulle eet alles op | they eat it all', 'hulle is mooi | they are pretty', 'hulle maak kos warm | they make food warmer'], 'Kieme maak siek. | Germs make us ill.'),
    Q(4, 'Wat is die volgorde om water te suiwer? | What is a good order to make water safe?', 'kook, afkoel, drink | boil, cool, drink', ['drink, kook, afkoel | drink, boil, cool', 'afkoel, drink, kook | cool, drink, boil', 'drink, afkoel, kook | drink, cool, boil'], 'Eers kook. | Boil first.'),
    Q(4, 'Ons was ons hande. Wanneer nog? | We wash our hands before eating. When else?', 'ná die toilet | after the toilet', ['net as ons honger is | only when we are hungry', 'in ons slaap | in our sleep', 'net op Sondae | only on Sundays'], 'Dit hou kieme weg. | It keeps germs away.'),
    Q(4, 'Een kind kyk 5 uur TV. Is dit goed? | A child watches 5 hours of TV. Is it good?', 'nee, te lank | no, too long', ['ja, perfek | yes, perfect', 'ja, elke dag | yes, every day', 'maak nie saak nie | it does not matter'], 'Beweeg ook. | Move as well.'),
    Q(5, 'Watter een hou jou gesond? | Which one keeps you healthy?', 'speel en drink water | play and drink water', ['net TV kyk | only watch TV', 'net lekkers eet | only eat sweets', 'net TV kyk en lekkers eet | only watch TV and eat sweets'], 'Beweeg en drink. | Move and drink.'),
  ],
);
void poly;

export const UNITS_LIFE51: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8];
