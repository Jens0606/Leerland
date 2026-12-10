// Deep course "body", additional units 22–28: food chains, photosynthesis, balanced diet, ecosystems and food webs,
// microbes and decomposers, threats and conservation, adaptations.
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

/** an arrow from (x1,y1) to (x2,y2) with the head at the second point */
const arrow = (x1: number, y1: number, x2: number, y2: number, c = '#333', w = 3): string => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 12;
  const bx = x2 - Math.cos(a) * h;
  const by = y2 - Math.sin(a) * h;
  const px = -Math.sin(a) * 6;
  const py = Math.cos(a) * 6;
  const f = (n: number) => n.toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${f(bx)}" y2="${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${f(bx + px)},${f(by + py)} ${f(bx - px)},${f(by - py)}" fill="${c}"/>`;
};

// ───────────────────────── Unit 22: food chains ─────────────────────────

const FOODCHAIN = `
<rect width="400" height="300" fill="#dff1fb"/>
<rect y="215" width="400" height="85" fill="#ecdcab"/>
<circle cx="45" cy="45" r="22" fill="#ffd84a" stroke="#333" stroke-width="2"/>
<g stroke="#f0b400" stroke-width="3" stroke-linecap="round"><path d="M45 10v12M45 68v12M10 45h12M68 45h12M20 20l9 9M61 61l9 9M70 20l-9 9M29 61l-9 9"/></g>
<g fill="#6cc26a" stroke="#2f7d32" stroke-width="2" stroke-linejoin="round"><path d="M28 218 Q30 182 40 218Z"/><path d="M40 218 Q48 170 58 218Z"/><path d="M56 218 Q66 176 72 218Z"/><path d="M70 218 Q82 186 88 218Z"/><path d="M20 222 Q22 198 30 222Z"/></g>
<clipPath id="fcz"><ellipse cx="165" cy="180" rx="42" ry="22"/></clipPath>
<ellipse cx="165" cy="180" rx="42" ry="22" fill="#fff" stroke="#333" stroke-width="2"/>
<g clip-path="url(#fcz)" stroke="#333" stroke-width="5"><path d="M138 150v60M150 150v60M162 150v60M174 150v60M186 150v60M198 150v60"/></g>
<g fill="#fff" stroke="#333" stroke-width="2"><rect x="133" y="196" width="9" height="26" rx="3"/><rect x="146" y="198" width="9" height="24" rx="3"/><rect x="178" y="198" width="9" height="24" rx="3"/><rect x="190" y="196" width="9" height="26" rx="3"/></g>
<path d="M195 168 L212 138 L236 140 L244 156 L226 162 L210 190Z" fill="#fff" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<path d="M200 164 L212 142 M206 172 L222 146" stroke="#333" stroke-width="5" fill="none"/>
<path d="M216 136 L220 124 L226 138Z" fill="#fff" stroke="#333" stroke-width="2"/>
<circle cx="230" cy="147" r="2.5" fill="#333"/>
<path d="M124 172 Q112 182 114 200" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="330" cy="188" rx="38" ry="20" fill="#e6b266" stroke="#333" stroke-width="2"/>
<g fill="#e6b266" stroke="#333" stroke-width="2"><rect x="298" y="198" width="11" height="26" rx="4"/><rect x="312" y="200" width="11" height="24" rx="4"/><rect x="342" y="200" width="11" height="24" rx="4"/><rect x="354" y="198" width="11" height="26" rx="4"/></g>
<path d="M294 182 Q278 176 276 160" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/><circle cx="276" cy="158" r="5" fill="#a56a2a" stroke="#333" stroke-width="2"/>
<circle cx="366" cy="170" r="25" fill="#a56a2a" stroke="#333" stroke-width="2"/>
<circle cx="368" cy="172" r="15" fill="#f1c984" stroke="#333" stroke-width="2"/>
<circle cx="373" cy="169" r="2" fill="#333"/><path d="M370 177 q4 3 8 0" stroke="#333" stroke-width="2" fill="none"/><circle cx="378" cy="173" r="2.5" fill="#333"/>
<g>${arrow(94, 196, 118, 196)}${arrow(252, 188, 288, 188)}</g>
`;

const U22: Unit = {
  id: 'body-food-chains',
  title: B('Voedselkettings', 'Food chains'),
  blurb: B('Wie eet wie, en waar kom die energie vandaan?', 'Who eats whom, and where does the energy come from?'),
  pic: 'lion',
  ages: ['6-8', '9-11'],
  pages: [
    {
      title: B('Energie begin by die Son', 'Energy starts with the Sun'),
      text: B(
        `Elke lewende ding het energie nodig. Plante is spesiaal: hulle maak hul eie kos met sonlig, water en lug. Daarom noem ons plante produsente: hulle produseer (maak) kos.\n\nGras op die Afrika-savanne vang sonlig en maak kos wat in die blare en wortels bêre word. So kom die Son se energie in die lewende wêreld in.`,
        `Every living thing needs energy. Plants are special: they make their own food using sunlight, water and air. That is why we call plants producers: they produce (make) food.\n\nGrass on the African savanna catches sunlight and makes food that is stored in its leaves and roots. This is how the Sun's energy enters the living world.`,
      ),
      pic: 'seedling',
      fun: B('Al die energie in jou middagete het oorspronklik van die Son af gekom, deur plante.', 'All the energy in your lunch came from the Sun originally, through plants.'),
    },
    {
      title: B('Verbruikers: wie eet wie?', 'Consumers: who eats whom?'),
      text: B(
        `Diere kan nie hul eie kos maak nie, so hulle moet ander lewende dinge eet. Ons noem hulle verbruikers.\n\n- Plantvreters (herbivore) eet net plante, soos ŉ sebra of ŉ rystbok.\n- Vleisvreters (karnivore) eet ander diere, soos ŉ leeu.\n- Alleseters (omnivore) eet plante én diere, soos ŉ bobbejaan of ŉ mens.\n\nŉ Dier wat gejag en geëet word, is die prooi. Die jagter is die roofdier.`,
        `Animals cannot make their own food, so they must eat other living things. We call them consumers.\n\n- Plant-eaters (herbivores) eat only plants, like a zebra or a springbok.\n- Meat-eaters (carnivores) eat other animals, like a lion.\n- All-eaters (omnivores) eat plants and animals, like a baboon or a person.\n\nAn animal that is hunted and eaten is the prey. The hunter is the predator.`,
      ),
      pic: 'zebra',
    },
    {
      title: B('Lees ŉ voedselketting', 'Reading a food chain'),
      text: B(
        `ŉ Voedselketting wys wie wie eet. Ons teken pyle, en die pyl wys na die eter: die energie beweeg van die kos na die eter.\n\ngras → sebra → leeu\n\nDie gras is die produsent, die sebra eet die gras (herbivoor), en die leeu eet die sebra (karnivoor). Elke skakel in die ketting kry energie van die een voor dit.`,
        `A food chain shows who eats whom. We draw arrows, and the arrow points to the eater: the energy moves from the food to the eater.\n\ngrass → zebra → lion\n\nThe grass is the producer, the zebra eats the grass (herbivore), and the lion eats the zebra (carnivore). Every link in the chain gets energy from the one before it.`,
      ),
      diagram: {
        svg: FOODCHAIN,
        parts: [
          { id: 'sun', x: 45, y: 45, name: B('Die Son', 'The Sun'), info: B('Die bron van al die energie. Plante vang sy lig.', 'The source of all the energy. Plants catch its light.') },
          { id: 'grass', x: 55, y: 195, name: B('Gras (produsent)', 'Grass (producer)'), info: B('Maak kos met sonlig. Die begin van die ketting.', 'Makes food using sunlight. The start of the chain.') },
          { id: 'zebra', x: 165, y: 180, name: B('Sebra (herbivoor)', 'Zebra (herbivore)'), info: B('Eet gras en kry sy energie daarvan. ŉ Verbruiker.', 'Eats grass and gets its energy from it. A consumer.') },
          { id: 'lion', x: 330, y: 188, name: B('Leeu (karnivoor)', 'Lion (carnivore)'), info: B('Eet sebras. Die roofdier aan die einde van hierdie ketting.', 'Eats zebras. The predator at the end of this chain.') },
          { id: 'arrow1', x: 106, y: 196, name: B('Pyl 1', 'Arrow 1'), info: B('Wys dat die gras deur die sebra geëet word: energie gaan van gras na sebra.', 'Shows that the grass is eaten by the zebra: energy goes from grass to zebra.') },
          { id: 'arrow2', x: 270, y: 188, name: B('Pyl 2', 'Arrow 2'), info: B('Energie gaan van die sebra na die leeu.', 'Energy goes from the zebra to the lion.') },
        ],
      },
    },
    {
      title: B('Waarom is kettings kort?', 'Why are chains short?'),
      text: B(
        `ŉ Dier gebruik die meeste van die energie wat dit eet om te beweeg, warm te bly en te leef. Net ongeveer ŉ tiende gaan oor na die volgende skakel.\n\nDaarom is daar baie meer gras as sebras, en baie meer sebras as leeus. Ná vier of vyf skakels is daar te min energie oor vir nog ŉ roofdier. Gras, rooibok en jagluiperd is ŉ tipiese ketting; kettings met meer as vyf skakels is skaars.`,
        `An animal uses most of the energy it eats to move, to keep warm and to live. Only about a tenth passes on to the next link.\n\nThat is why there is much more grass than zebras, and many more zebras than lions. After four or five links there is too little energy left for another predator. Grass, springbok and cheetah make a typical chain; chains with more than five links are rare.`,
      ),
      pic: 'leopard',
      fun: B('ŉ Mens wat mielies eet, gebruik die energie van die veld baie beter as ŉ mens wat vleis eet van beeste wat dieselfde mielies geëet het.', 'A person eating maize gets far more from the field than a person eating meat from cattle that ate the same maize.'),
    },
    {
      title: B('Wanneer ŉ skakel verdwyn', 'When a link disappears'),
      text: B(
        `Die skakels hang aan mekaar. As droogte die gras doodmaak, het die rooibokke minder kos, en dan het die jagluiperds uiteindelik minder prooi.\n\nAs al die jagluiperds sou verdwyn, kan rooibokke in getal toeneem en meer gras eet. Elke organisme in ŉ ketting is belangrik.`,
        `The links depend on each other. If a drought kills the grass, the springbok have less food, and in the end the cheetahs have less prey.\n\nIf all the cheetahs disappeared, springbok numbers could rise and they would eat more grass. Every organism in a chain matters.`,
      ),
      pic: 'paw-prints',
    },
  ],
  asks: [
    k(1, [`Waar begin die energie in ŉ voedselketting?`, `Where does the energy in a food chain begin?`], [`By die Son`, `With the Sun`], [[`By die grond`, `In the soil`], [`By die plantvreter`, `With the herbivore`], [`By die roofdier`, `With the predator`]], [`Plante vang sonlig; alles anders kry sy energie uiteindelik van daar af.`, `Plants catch sunlight; everything else gets its energy from there in the end.`], 'sun'),
    k(1, [`Wat is die eerste organisme in die meeste voedselkettings?`, `What is the first organism in most food chains?`], [`ŉ Plant (produsent)`, `A plant (producer)`], [[`ŉ Plantvreter`, `A plant-eater`], [`ŉ Vleisvreter`, `A meat-eater`], [`ŉ Alleseter`, `An all-eater`]], [`Plante maak hul eie kos, so die ketting begin by hulle.`, `Plants make their own food, so the chain starts with them.`]),
    k(1, [`Wat eet ŉ herbivoor?`, `What does a herbivore eat?`], [`Net plante`, `Only plants`], [[`Net vleis`, `Only meat`], [`Plante en vleis`, `Plants and meat`], [`Niks, dit maak sy eie kos`, `Nothing, it makes its own food`]], [`Herbivoor beteken plantvreter.`, `Herbivore means plant-eater.`]),
    k(1, [`Watter dier is ŉ karnivoor?`, `Which animal is a carnivore?`], [`Leeu`, `Lion`], [[`Sebra`, `Zebra`], [`Olifant`, `Elephant`], [`Rystbok`, `Springbok`]], [`ŉ Leeu eet ander diere. Die ander drie eet net plante.`, `A lion eats other animals. The other three eat only plants.`], 'lion'),
    k(2, [`Wat beteken die pyl in gras → sebra?`, `What does the arrow in grass → zebra mean?`], [`Die sebra eet die gras; energie gaan van gras na sebra`, `The zebra eats the grass; energy goes from grass to zebra`], [[`Die gras eet die sebra`, `The grass eats the zebra`], [`Die sebra gee energie aan die gras`, `The zebra gives energy to the grass`], [`Die gras en sebra is vriende`, `The grass and zebra are friends`]], [`Die pyl wys na die eter.`, `The arrow points to the eater.`]),
    k(2, [`Watter dier is ŉ alleseter (omnivoor)?`, `Which animal is an omnivore?`], [`Bobbejaan`, `Baboon`], [[`Sebra`, `Zebra`], [`Leeu`, `Lion`], [`Rystbok`, `Springbok`]], [`ŉ Bobbejaan eet vrugte, wortels én insekte.`, `A baboon eats fruit, roots and insects.`]),
    k(2, [`In die ketting gras → sprinkaan → padda → reier, watter een is die herbivoor?`, `In the chain grass → grasshopper → frog → heron, which one is the herbivore?`], [`Sprinkaan`, `Grasshopper`], [[`Gras`, `Grass`], [`Padda`, `Frog`], [`Reier`, `Heron`]], [`Die sprinkaan eet die gras, ŉ plant.`, `The grasshopper eats the grass, a plant.`]),
    k(2, [`Hoekom is alle diere, ook leeus, van plante afhanklik?`, `Why do all animals, even lions, depend on plants?`], [`Plante is die begin van elke voedselketting`, `Plants are the start of every food chain`], [[`Leeus eet gras`, `Lions eat grass`], [`Plante gee die leeu skaduwee`, `Plants give the lion shade`], [`Plante jag die roofdiere`, `Plants hunt the predators`]], [`Die leeu eet ŉ sebra wat gras geëet het. Sonder plante is daar geen energie nie.`, `The lion eats a zebra that ate grass. Without plants there is no energy.`]),
    k(2, [`Wat is ŉ verbruiker?`, `What is a consumer?`], [`ŉ Organisme wat ander lewende dinge eet`, `An organism that eats other living things`], [[`ŉ Organisme wat sy eie kos maak`, `An organism that makes its own food`], [`ŉ Plant wat water opneem`, `A plant that takes in water`], [`Enige iets wat in die son lê`, `Anything that lies in the sun`]], [`Verbruikers kan nie self kos maak nie en moet dus eet.`, `Consumers cannot make food themselves and so must eat.`]),
    k(2, [`Watter ketting is reg gerangskik?`, `Which chain is in the right order?`], [`gras → sebra → leeu`, `grass → zebra → lion`], [[`leeu → sebra → gras`, `lion → zebra → grass`], [`sebra → gras → leeu`, `zebra → grass → lion`], [`gras → leeu → sebra`, `grass → lion → zebra`]], [`Die gras word deur die sebra geëet, en die sebra deur die leeu.`, `The grass is eaten by the zebra, and the zebra by the lion.`]),
    k(3, [`Hoekom word plante produsente genoem?`, `Why are plants called producers?`], [`Hulle maak hul eie kos`, `They make their own food`], [[`Hulle maak kos vir mense om te koop`, `They make food for people to buy`], [`Hulle eet ander plante`, `They eat other plants`], [`Hulle produseer babadiere`, `They produce baby animals`]], [`Met sonlig, water en lug maak hulle kos in hul blare.`, `With sunlight, water and air they make food in their leaves.`]),
    k(3, [`In die ketting gras → rooibok → jagluiperd veroorsaak droogte dat baie gras doodgaan. Wat gebeur uiteindelik met die jagluiperd?`, `In the chain grass → springbok → cheetah a drought kills a lot of grass. What eventually happens to the cheetah?`], [`Dit het minder prooi en kan honger ly`, `It has less prey and may go hungry`], [[`Niks, want dit eet nie gras nie`, `Nothing, because it does not eat grass`], [`Dit kry meer kos`, `It gets more food`], [`Dit begin gras eet`, `It starts eating grass`]], [`Minder gras beteken minder rooibokke, en dus minder kos vir die jagluiperd.`, `Less grass means fewer springbok, and so less food for the cheetah.`]),
    k(3, [`Waarheen wys die pyle in ŉ voedselketting?`, `Where do the arrows in a food chain point?`], [`Na die organisme wat eet`, `To the organism that does the eating`], [[`Na die organisme wat geëet word`, `To the organism that is eaten`], [`Altyd na bo`, `Always upwards`], [`Na die Son`, `To the Sun`]], [`Die pyl wys die rigting waarin die energie beweeg: van kos na eter.`, `The arrow shows the direction the energy moves: from food to eater.`]),
    k(3, [`In die ketting blare → ruspe → voël is die ruspe...`, `In the chain leaves → caterpillar → bird, the caterpillar is...`], [`beide ŉ verbruiker en prooi`, `both a consumer and prey`], [[`ŉ produsent`, `a producer`], [`ŉ roofdier wat niks eet nie`, `a predator that eats nothing`], [`nie deel van die ketting nie`, `not part of the chain`]], [`Die ruspe eet blare (verbruiker) en word deur die voël geëet (prooi).`, `The caterpillar eats leaves (consumer) and is eaten by the bird (prey).`]),
    k(3, [`Hoekom begin ons kettings by plante en nie by die Son nie, al kom die energie van die Son?`, `Why do we start chains with plants and not the Sun, although the energy comes from the Sun?`], [`Plante vang die sonlig en verander dit in kos wat diere kan eet`, `Plants catch the sunlight and turn it into food that animals can eat`], [[`Die Son is te warm vir diere om te eet`, `The Sun is too hot for animals to eat`], [`Die Son eet plante`, `The Sun eats plants`], [`Plante gee die Son energie`, `Plants give the Sun energy`]], [`ŉ Voedselketting wys lewende dinge wat mekaar eet; plante is die eerste wat die Son se energie in kos omskakel.`, `A food chain shows living things that eat each other; plants are the first to turn the Sun's energy into food.`]),
    k(3, [`In die ketting alge → paddavis → baber → visarend, watter een is die top-roofdier?`, `In the chain algae → tadpole → barbel → fish eagle, which is the top predator?`], [`Visarend`, `Fish eagle`], [[`Alge`, `Algae`], [`Paddavis`, `Tadpole`], [`Baber`, `Barbel`]], [`Die visarend is die laaste skakel; niks in die ketting eet hom nie.`, `The fish eagle is the last link; nothing in the chain eats it.`]),
    k(4, [`Hoekom het voedselkettings selde meer as vier of vyf skakels?`, `Why do food chains seldom have more than four or five links?`], [`By elke skakel gaan die meeste energie verlore, sodat daar naby die einde te min oor is`, `At each link most of the energy is lost, so near the end there is too little left`], [[`Daar is nie genoeg diere nie`, `There are not enough animals`], [`Roofdiere hou nie van vleis nie`, `Predators do not like meat`], [`Die Son skyn nie ver genoeg nie`, `The Sun does not shine far enough`]], [`Elke dier gebruik die meeste energie self; net ongeveer ŉ tiende gaan aan.`, `Every animal uses most of the energy itself; only about a tenth is passed on.`]),
    k(4, [`Hoekom is daar baie meer sebras as leeus in die Krugerwildtuin?`, `Why are there many more zebras than lions in the Kruger National Park?`], [`Die energie neem af by elke stap, sodat daar kos is vir baie sebras maar net vir min leeus`, `The energy gets smaller at each step, so there is food for many zebras but only a few lions`], [[`Leeus eet nie sebras nie`, `Lions do not eat zebras`], [`Sebras is groter as leeus`, `Zebras are bigger than lions`], [`Leeus kan nie oorleef in die Kruger nie`, `Lions cannot survive in the Kruger`]], [`Die leeu is een stap verder van die gras af en kry dus ŉ kleiner deel van die energie.`, `The lion is one step further from the grass and so gets a smaller share of the energy.`]),
    k(4, [`In ŉ veld is die ketting gras → muis → uil. ŉ Siekte maak byna al die muise dood. Wat is die beste voorspelling?`, `In a field the chain is grass → mouse → owl. A disease kills almost all the mice. What is the best prediction?`], [`Die gras sal dikker groei en die uil sal minder kos hê`, `The grass will grow thicker and the owl will have less food`], [[`Die gras sal dikker groei en die uil sal meer kos hê`, `The grass will grow thicker and the owl will have more food`], [`Die gras sal verdwyn`, `The grass will disappear`], [`Niks sal verander nie`, `Nothing will change`]], [`Minder muise eet minder gras, maar die uil verloor sy kos.`, `Fewer mice eat less grass, but the owl loses its food.`]),
    k(4, [`ŉ Boer het ŉ mielieland. Watter keuse laat meer mense van dieselfde land eet?`, `A farmer has a maize field. Which choice lets more people eat from the same field?`], [`Die mense eet die mielies self`, `The people eat the maize themselves`], [[`Die mielies word aan beeste gevoer en die mense eet die vleis`, `The maize is fed to cattle and the people eat the meat`], [`Albei laat ewe veel mense eet`, `Both feed the same number of people`], [`Dit hang af van die kleur van die mielies`, `It depends on the colour of the maize`]], [`Elke ekstra skakel verloor energie, so die korter ketting voed meer mense.`, `Every extra link loses energy, so the shorter chain feeds more people.`]),
    k(4, [`In saad → muis → slang → arend, watter organisme kry die minste energie?`, `In seed → mouse → snake → eagle, which organism gets the least energy?`], [`Arend`, `Eagle`], [[`Saad`, `Seed`], [`Muis`, `Mouse`], [`Slang`, `Snake`]], [`Die energie word kleiner by elke stap, so die laaste skakel kry die minste.`, `The energy gets smaller at every step, so the last link gets the least.`]),
    k(5, [`ŉ Leerder skryf sebra → gras om "die sebra eet gras" te wys. Wat is die fout?`, `A learner writes zebra → grass to show "the zebra eats grass". What is the mistake?`], [`Die pyl is omgekeer; dit moet na die eter wys: gras → sebra`, `The arrow is the wrong way; it must point to the eater: grass → zebra`], [[`Gras moet nie in ŉ ketting wees nie`, `Grass should not be in a chain`], [`Die sebra moet leeu wees`, `The zebra should be a lion`], [`Daar is geen fout nie`, `There is no mistake`]], [`Die pyl wys die energie se rigting, van die kos na die eter.`, `The arrow shows the direction of the energy, from the food to the eater.`]),
    k(5, [`ŉ Veld bevat 10 000 eenhede energie in gras. As ongeveer ŉ tiende by elke skakel oorgaan, hoeveel eenhede bereik die leeu in gras → sebra → leeu?`, `A field has 10 000 units of energy in grass. If about a tenth passes on at each link, how many units reach the lion in grass → zebra → lion?`], [`100`, `100`], [[`1 000`, `1 000`], [`10`, `10`], [`9 000`, `9 000`]], [`Gras 10 000, ŉ tiende is 1 000 by die sebra, en ŉ tiende daarvan is 100 by die leeu.`, `Grass 10 000, a tenth is 1 000 at the zebra, and a tenth of that is 100 at the lion.`]),
    k(5, [`Ketting A: mielies → mens. Ketting B: mielies → hoender → mens. In watter een eet die mens soos ŉ plantvreter, en waarom?`, `Chain A: maize → person. Chain B: maize → chicken → person. In which does the person act like a herbivore, and why?`], [`A, want hy eet die plant self`, `A, because he eats the plant itself`], [[`B, want die hoender eet mielies`, `B, because the chicken eats maize`], [`Albei, want almal eet mielies`, `Both, because both involve maize`], [`Nie een nie, mense is nie plantvreters nie`, `Neither, people are not herbivores`]], [`ŉ Verbruiker is eerste-vlak (plantvreter) as hy die plant direk eet.`, `A consumer is first-level (herbivore) when it eats the plant directly.`]),
  ],
};

// ───────────────────────── Unit 23: photosynthesis ─────────────────────────

const PHOTO = `
<rect width="400" height="300" fill="#e8f6fd"/>
<rect y="232" width="400" height="68" fill="#d2b08a"/>
<circle cx="50" cy="45" r="24" fill="#ffd84a" stroke="#333" stroke-width="2"/>
<g stroke="#f0b400" stroke-width="3" stroke-linecap="round"><path d="M50 8v12M50 70v12M13 45h12M75 45h12M24 19l9 9M67 62l9 9M76 19l-9 9M33 62l-9 9"/></g>
<g stroke="#8a5a2b" stroke-width="5" fill="none" stroke-linecap="round"><path d="M201 232 Q190 262 140 284"/><path d="M201 232 Q215 262 268 286"/><path d="M201 232 L201 292"/></g>
<g stroke="#8a5a2b" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M178 258 L150 256M168 270 L160 292M236 258 L262 254M246 272 L252 292M201 266 L182 280M201 266 L222 282"/></g>
<rect x="195" y="105" width="12" height="130" fill="#7bc96f" stroke="#333" stroke-width="2"/>
<g fill="#5fbf63" stroke="#333" stroke-width="2"><ellipse cx="143" cy="142" rx="50" ry="22" transform="rotate(-18 143 142)"/><ellipse cx="262" cy="128" rx="52" ry="22" transform="rotate(18 262 128)"/><ellipse cx="201" cy="82" rx="24" ry="40"/></g>
<g stroke="#2f7d32" stroke-width="2" fill="none"><path d="M100 155 L195 128"/><path d="M215 118 L305 140"/><path d="M201 45 L201 115"/></g>
<g fill="#ffb347" stroke="#333" stroke-width="1.5"><circle cx="201" cy="165" r="6"/><circle cx="201" cy="195" r="6"/></g>
${arrow(78, 66, 120, 118, '#f0b400', 4)}
${arrow(30, 178, 100, 154, '#7a82a8', 4)}
${arrow(300, 112, 372, 70, '#e8606a', 4)}
${arrow(222, 282, 222, 232, '#2f7fd0', 4)}
`;

const U23: Unit = {
  id: 'body-photosynthesis',
  title: B('Fotosintese: plante maak kos', 'Photosynthesis: plants make food'),
  blurb: B('Hoe maak ŉ groen blaar kos uit lig, water en lug?', 'How does a green leaf make food from light, water and air?'),
  pic: 'leaf-fluttering-in-wind',
  ages: ['9-11'],
  pages: [
    {
      title: B('Die kosfabriek in die blaar', 'The food factory in the leaf'),
      text: B(
        `Plante eet nie; hulle maak hul eie kos. Hierdie proses heet fotosintese ("foto" beteken lig, "sintese" beteken saamstel). Die kos wat gemaak word, is ŉ suiker wat glukose heet.\n\nDie meeste kos word in die blare gemaak. Blare is gewoonlik plat en dun sodat baie lig daarop val en lug maklik inkom. Aan die onderkant het hulle piepklein gaatjies, huidmondjies genoem, waardeur gasse in en uit gaan.`,
        `Plants do not eat; they make their own food. This process is called photosynthesis ("photo" means light, "synthesis" means putting together). The food that is made is a sugar called glucose.\n\nMost food is made in the leaves. Leaves are usually flat and thin so that a lot of light falls on them and air gets in easily. On the underside they have tiny holes, called stomata, through which gases go in and out.`,
      ),
      pic: 'leaf-fluttering-in-wind',
      fun: B('ŉ Enkele groot blaar het honderde duisende huidmondjies. Hulle maak oop en toe soos klein mondjies.', 'A single large leaf has many thousands of stomata. They open and close like tiny mouths.'),
    },
    {
      title: B('Wat het ŉ plant nodig?', 'What does a plant need?'),
      text: B(
        `Fotosintese het drie dinge nodig:\n\n- Sonlig gee die energie. Chlorofil, die groen stof in die blare, vang die lig.\n- Water word deur die wortels opgeneem en in die stam opgetrek na die blare.\n- Koolstofdioksied is ŉ gas in die lug. Dit gaan deur die huidmondjies in.\n\nSonder een van die drie kan die plant nie kos maak nie.`,
        `Photosynthesis needs three things:\n\n- Sunlight gives the energy. Chlorophyll, the green substance in the leaves, catches the light.\n- Water is taken in by the roots and drawn up the stem to the leaves.\n- Carbon dioxide is a gas in the air. It goes in through the stomata.\n\nWithout any one of the three the plant cannot make food.`,
      ),
      diagram: {
        svg: PHOTO,
        parts: [
          { id: 'sun', x: 50, y: 45, name: B('Die Son', 'The Sun'), info: B('Gee die energie vir fotosintese.', 'Gives the energy for photosynthesis.') },
          { id: 'light', x: 100, y: 92, name: B('Sonlig', 'Sunlight'), info: B('Die chlorofil in die blare vang die lig.', 'The chlorophyll in the leaves catches the light.') },
          { id: 'leaf', x: 143, y: 142, name: B('Blaar', 'Leaf'), info: B('Die kosfabriek. Hier vind fotosintese plaas.', 'The food factory. Photosynthesis happens here.') },
          { id: 'co2', x: 62, y: 166, name: B('Koolstofdioksied', 'Carbon dioxide'), info: B('ŉ Gas uit die lug wat deur die huidmondjies na binne gaan.', 'A gas from the air that goes in through the stomata.') },
          { id: 'o2', x: 336, y: 91, name: B('Suurstof', 'Oxygen'), info: B('Die gas wat die plant afgee. Diere asem dit in.', 'The gas the plant gives off. Animals breathe it in.') },
          { id: 'water', x: 222, y: 258, name: B('Water', 'Water'), info: B('Word deur die wortels opgeneem en opgetrek na die blare.', 'Taken up by the roots and drawn up to the leaves.') },
          { id: 'glucose', x: 201, y: 180, name: B('Glukose', 'Glucose'), info: B('Die suiker wat in die blare gemaak is, beweeg deur die plant om te groei of gebêre te word.', 'The sugar made in the leaves moves through the plant to be used for growth or stored.') },
        ],
      },
    },
    {
      title: B('Wat kom uit?', 'What comes out?'),
      text: B(
        `Die plant maak glukose en gee suurstof af. Ons skryf dit as ŉ woordvergelyking:\n\nkoolstofdioksied + water → glukose + suurstof\n(met sonlig en chlorofil)\n\nVan die glukose gebruik die plant dadelik wat dit nodig het. Die res word as stysel gebêre: in aartappels, wortels, stamme en sade. Die suurstof gaan deur die huidmondjies uit. Waterplante stoot borrels suurstof in die water uit.`,
        `The plant makes glucose and gives off oxygen. We write this as a word equation:\n\ncarbon dioxide + water → glucose + oxygen\n(with sunlight and chlorophyll)\n\nThe plant uses some of the glucose at once. The rest is stored as starch: in potatoes, roots, stems and seeds. The oxygen leaves through the stomata. Water plants push bubbles of oxygen into the water.`,
      ),
      pic: 'potato',
    },
    {
      title: B('Toets vir stysel', 'Testing for starch'),
      text: B(
        `Hoe weet ons dat ŉ blaar kos gemaak het? Ons toets vir stysel met jodium. Jodium is bruin-oranje, maar dit word blou-swart as daar stysel is.\n\nSit ŉ blaar vir twee dae in die donker (of bedek dit met foelie): jodium bly bruin, want sonder lig het dit geen stysel gemaak nie. ŉ Blaar met groen en wit kolle toon blou-swart net waar dit groen is, want net daar is chlorofil.`,
        `How do we know that a leaf has made food? We test for starch with iodine. Iodine is brown-orange, but it turns blue-black when starch is present.\n\nKeep a leaf in the dark for two days (or cover it with foil): the iodine stays brown, because without light it made no starch. A leaf with green and white patches turns blue-black only where it is green, because only there is there chlorophyll.`,
      ),
      pic: 'test-tube',
    },
    {
      title: B('Plante en diere werk saam', 'Plants and animals work together'),
      text: B(
        `Diere asem suurstof in en koolstofdioksied uit. Plante doen die teenoorgestelde tydens fotosintese: hulle neem koolstofdioksied in en gee suurstof af. So hou hulle die lug in balans.\n\nMeeste kos op aarde kom van fotosintese. Ons eet plante, of diere wat plante geëet het. Sonder fotosintese sou daar geen kos en baie minder suurstof wees nie.`,
        `Animals breathe in oxygen and breathe out carbon dioxide. Plants do the opposite during photosynthesis: they take in carbon dioxide and give off oxygen. In this way they keep the air in balance.\n\nMost food on Earth comes from photosynthesis. We eat plants, or animals that ate plants. Without photosynthesis there would be no food and far less oxygen.`,
      ),
      pic: 'deciduous-tree',
      fun: B('Klein plantjies (plankton) in die see maak ŉ groot deel van die wêreld se suurstof.', 'Tiny plant-like plankton in the sea make a large share of the world\'s oxygen.'),
    },
  ],
  asks: [
    k(1, [`Wat noem ons die proses waarmee plante kos maak?`, `What do we call the process by which plants make food?`], [`Fotosintese`, `Photosynthesis`], [[`Vertering`, `Digestion`], [`Voortplanting`, `Reproduction`], [`Ontkieming`, `Germination`]], [`Fotosintese beteken kos maak met lig.`, `Photosynthesis means making food with light.`]),
    k(1, [`Watter gas neem plante uit die lug vir fotosintese?`, `Which gas do plants take from the air for photosynthesis?`], [`Koolstofdioksied`, `Carbon dioxide`], [[`Suurstof`, `Oxygen`], [`Stikstof`, `Nitrogen`], [`Waterstof`, `Hydrogen`]], [`Koolstofdioksied is een van die drie dinge wat die plant nodig het.`, `Carbon dioxide is one of the three things the plant needs.`]),
    k(1, [`Watter gas gee plante tydens fotosintese af?`, `Which gas do plants give off during photosynthesis?`], [`Suurstof`, `Oxygen`], [[`Koolstofdioksied`, `Carbon dioxide`], [`Koolstofmonoksied`, `Carbon monoxide`], [`Stoom`, `Steam`]], [`Diere asem hierdie gas in.`, `Animals breathe this gas in.`]),
    k(1, [`Watter energiebron gebruik ŉ plant vir fotosintese?`, `Which energy source does a plant use for photosynthesis?`], [`Sonlig`, `Sunlight`], [[`Wind`, `Wind`], [`Warm grond`, `Warm soil`], [`Reënwater`, `Rainwater`]], [`Die groen chlorofil vang die lig.`, `The green chlorophyll catches the light.`]),
    k(2, [`Watter groen stof in blare vang die lig?`, `Which green substance in leaves catches the light?`], [`Chlorofil`, `Chlorophyll`], [[`Stysel`, `Starch`], [`Glukose`, `Glucose`], [`Suurstof`, `Oxygen`]], [`Chlorofil gee blare hul groen kleur.`, `Chlorophyll gives leaves their green colour.`]),
    k(2, [`Waardeur neem ŉ plant water op?`, `What does a plant take in water through?`], [`Die wortels`, `The roots`], [[`Die blomme`, `The flowers`], [`Die huidmondjies`, `The stomata`], [`Die vrugte`, `The fruit`]], [`Wortels neem water uit die grond op.`, `Roots take water from the soil.`]),
    k(2, [`Voltooi die vergelyking: koolstofdioksied + water → ? + suurstof`, `Complete the equation: carbon dioxide + water → ? + oxygen`], [`Glukose`, `Glucose`], [[`Proteïen`, `Protein`], [`Sonlig`, `Sunlight`], [`Stikstof`, `Nitrogen`]], [`Die plant maak die suiker glukose.`, `The plant makes the sugar glucose.`]),
    k(2, [`Watter kleur word jodium as daar stysel is?`, `What colour does iodine turn when starch is present?`], [`Blou-swart`, `Blue-black`], [[`Helder rooi`, `Bright red`], [`Dit word deursigtig`, `It goes clear`], [`Dit bly bruin`, `It stays brown`]], [`Blou-swart wys dat daar stysel is.`, `Blue-black shows that starch is there.`]),
    k(2, [`Watter deel van die plant is die belangrikste kosfabriek?`, `Which part of the plant is the main food factory?`], [`Die blare`, `The leaves`], [[`Die wortels`, `The roots`], [`Die saad`, `The seed`], [`Die skors`, `The bark`]], [`Blare het chlorofil en kry baie lig en lug.`, `Leaves have chlorophyll and get plenty of light and air.`]),
    k(2, [`Waarvoor dien huidmondjies?`, `What are stomata for?`], [`Om gasse in en uit die blaar te laat gaan`, `To let gases go in and out of the leaf`], [[`Om wortels vas te hou`, `To hold the roots in place`], [`Om bye te lok`, `To attract bees`], [`Om sonlig te maak`, `To make sunlight`]], [`Koolstofdioksied gaan in en suurstof gaan uit deur die huidmondjies.`, `Carbon dioxide goes in and oxygen goes out through the stomata.`]),
    k(3, [`ŉ Blaar word twee dae met foelie bedek. Daarna toon die jodiumtoets bruin. Hoekom?`, `A leaf is covered with foil for two days. The iodine test then shows brown. Why?`], [`Sonder lig het dit geen fotosintese gehad nie en dus geen stysel gemaak nie`, `Without light it had no photosynthesis and so made no starch`], [[`Die foelie het die blaar se stysel opgeëet`, `The foil ate the leaf's starch`], [`Blare maak net in die donker stysel`, `Leaves make starch only in the dark`], [`Die jodium het te min water gehad`, `The iodine had too little water`]], [`Geen lig → geen fotosintese → geen stysel → jodium bly bruin.`, `No light → no photosynthesis → no starch → iodine stays brown.`]),
    k(3, [`Watter lys wys net dinge wat ŉ plant vir fotosintese NODIG het?`, `Which list shows only things a plant NEEDS for photosynthesis?`], [`Sonlig, water, koolstofdioksied`, `Sunlight, water, carbon dioxide`], [[`Sonlig, glukose, suurstof`, `Sunlight, glucose, oxygen`], [`Suurstof, water, grond`, `Oxygen, water, soil`], [`Glukose, water, koolstofdioksied`, `Glucose, water, carbon dioxide`]], [`Glukose en suurstof kom uit; hulle gaan nie in nie.`, `Glucose and oxygen come out; they do not go in.`]),
    k(3, [`Hoekom is die meeste blare plat en dun?`, `Why are most leaves flat and thin?`], [`Sodat hulle baie lig vang en gasse maklik inkom`, `So that they catch a lot of light and gases get in easily`], [[`Sodat hulle ligter is om te dra`, `So that they are lighter to carry`], [`Sodat dit maklik is om op te eet`, `So that they are easy to eat`], [`Sodat hulle minder water gebruik om te groei`, `So that they use less water to grow`]], [`ŉ Groot oppervlak vang meer lig, en ŉ dun blaar laat gasse vinnig deur.`, `A large surface catches more light, and a thin leaf lets gases through quickly.`]),
    k(3, [`ŉ Aartappel bevat baie stysel. Waar is die suiker wat later stysel geword het, eerste gemaak?`, `A potato contains a lot of starch. Where was the sugar that later became this starch first made?`], [`In die blare`, `In the leaves`], [[`In die grond`, `In the soil`], [`In die wortels uit grondminerale`, `In the roots from soil minerals`], [`In die aartappel self met sonlig`, `In the potato itself using sunlight`]], [`Die blare maak glukose, wat na die aartappel vervoer en as stysel gebêre word.`, `The leaves make glucose, which is carried to the potato and stored as starch.`]),
    k(3, [`Watter stelling oor asemhaling en fotosintese is reg?`, `Which statement about breathing and photosynthesis is correct?`], [`Plante gee die suurstof af wat diere inasem, en diere gee die koolstofdioksied af wat plante gebruik`, `Plants give off the oxygen animals breathe in, and animals give off the carbon dioxide plants use`], [[`Plante en diere gee albei suurstof af`, `Plants and animals both give off oxygen`], [`Diere gee suurstof af en plante gee koolstofdioksied af`, `Animals give off oxygen and plants give off carbon dioxide`], [`Plante en diere gebruik albei net koolstofdioksied`, `Plants and animals both use only carbon dioxide`]], [`Die twee prosesse is mekaar se teenoorgestelde en hou die lug in balans.`, `The two processes are each other's opposites and keep the air in balance.`]),
    k(3, [`Alle huidmondjies van ŉ blaar word met vet toegesmeer. Wat gebeur met fotosintese?`, `All the stomata of a leaf are smeared shut with grease. What happens to photosynthesis?`], [`Dit vertraag of stop, want die blaar kan nie koolstofdioksied opneem nie`, `It slows down or stops, because the leaf cannot take in carbon dioxide`], [[`Dit gaan vinniger, want die blaar kry meer lig`, `It goes faster, because the leaf gets more light`], [`Niks verander nie`, `Nothing changes`], [`Die blaar maak nou net suurstof`, `The leaf now makes only oxygen`]], [`Koolstofdioksied moet deur die huidmondjies in.`, `Carbon dioxide has to enter through the stomata.`]),
    k(4, [`Vier plante word getoets vir stysel: A (lig, water), B (donker, water), C (lig, geen water), D (lig, water, bedek met foelie). Slegs A toon blou-swart. Wat wys plant C?`, `Four plants are tested for starch: A (light, water), B (dark, water), C (light, no water), D (light, water, covered with foil). Only A shows blue-black. What does plant C show?`], [`Water is nodig vir fotosintese`, `Water is needed for photosynthesis`], [[`Lig is nie nodig nie`, `Light is not needed`], [`Plante hoef nie stysel te maak nie`, `Plants do not have to make starch`], [`Foelie maak stysel`, `Foil makes starch`]], [`C het lig maar geen water gehad, en maak tog nie stysel nie.`, `C had light but no water, and still made no starch.`]),
    k(4, [`ŉ Waterplant gee 20 borrels per minuut af naby ŉ lamp en 5 borrels as die lamp ver weg is. Wat wys dit?`, `A water plant gives off 20 bubbles a minute near a lamp and 5 bubbles when the lamp is far away. What does this show?`], [`Meer lig laat fotosintese vinniger gaan`, `More light makes photosynthesis go faster`], [[`Lig maak nie saak vir fotosintese nie`, `Light does not matter for photosynthesis`], [`Die plant asem in die lig minder`, `The plant breathes less in the light`], [`Die borrels is koolstofdioksied wat die plant opneem`, `The bubbles are carbon dioxide the plant takes in`]], [`Die borrels is suurstof; vinniger borrels beteken vinniger fotosintese.`, `The bubbles are oxygen; faster bubbles mean faster photosynthesis.`]),
    k(4, [`Hoekom maak ŉ plant in ŉ lang droogte minder kos?`, `Why does a plant make less food during a long drought?`], [`Water is een van die ingrediënte, en die huidmondjies sluit om water te spaar`, `Water is one of the ingredients, and the stomata close to save water`], [[`Die son hou op skyn`, `The Sun stops shining`], [`Plante hou nie van droë lug nie`, `Plants do not like dry air`], [`Die chlorofil word suurstof`, `The chlorophyll turns into oxygen`]], [`Min water en toe huidmondjies beteken minder fotosintese.`, `Little water and closed stomata mean less photosynthesis.`]),
    k(4, [`ŉ Blaar met groen en wit kolle word getoets. Slegs die groen dele word blou-swart. Wat wys dit?`, `A leaf with green and white patches is tested. Only the green parts turn blue-black. What does this show?`], [`Fotosintese vind net plaas waar daar chlorofil is`, `Photosynthesis happens only where there is chlorophyll`], [[`Wit dele maak meer stysel`, `White parts make more starch`], [`Die jodium kan nie wit sien nie`, `Iodine cannot see white`], [`Alleen die wit dele kry lig`, `Only the white parts get light`]], [`Chlorofil vang die lig; sonder dit geen fotosintese en geen stysel nie.`, `Chlorophyll catches the light; without it there is no photosynthesis and no starch.`]),
    k(4, [`Watter vergelyking van fotosintese is korrek?`, `Which equation of photosynthesis is correct?`], [`koolstofdioksied + water → glukose + suurstof`, `carbon dioxide + water → glucose + oxygen`], [[`glukose + suurstof → koolstofdioksied + water`, `glucose + oxygen → carbon dioxide + water`], [`suurstof + water → glukose + koolstofdioksied`, `oxygen + water → glucose + carbon dioxide`], [`glukose + water → suurstof + koolstofdioksied`, `glucose + water → oxygen + carbon dioxide`]], [`Plante neem koolstofdioksied en water in en maak glukose en suurstof.`, `Plants take in carbon dioxide and water and make glucose and oxygen.`]),
    k(5, [`ŉ Akwarium het vis en waterplante en word deur ŉ lamp verlig. Die lamp is ŉ week lank af. Wat sal waarskynlik met die suurstofvlak gebeur?`, `An aquarium has fish and water plants and is lit by a lamp. The lamp is off for a week. What is likely to happen to the oxygen level?`], [`Dit sal daal: die plante maak min suurstof, maar die vis gebruik dit steeds`, `It will fall: the plants make little oxygen, but the fish still use it`], [[`Dit sal styg, want die plante rus`, `It will rise, because the plants rest`], [`Dit bly dieselfde`, `It stays the same`], [`Die vis maak ook suurstof sonder lig`, `The fish make oxygen too without light`]], [`Sonder lig is daar byna geen fotosintese nie, maar asemhaling gaan voort.`, `Without light there is almost no photosynthesis, but breathing carries on.`]),
    k(5, [`ŉ Saailing groei tot ŉ groot boom. Waar kom die meeste van die hout vandaan?`, `A seedling grows into a big tree. Where does most of the wood come from?`], [`Uit koolstofdioksied in die lug en water`, `From carbon dioxide in the air and water`], [[`Uit die grond wat die wortels opeet`, `From the soil that the roots eat`], [`Uit sonlig wat in hout verander`, `From sunlight turning into wood`], [`Uit grondminerale alleen`, `From soil minerals alone`]], [`Die plant bou sy suikers en hout uit koolstofdioksied en water. Net klein hoeveelhede kom uit die grond.`, `The plant builds its sugars and wood from carbon dioxide and water. Only small amounts come from the soil.`]),
    k(5, [`Hoekom toon ŉ blaar wat laatmiddag gepluk is, waarskynlik meer stysel as een wat voor sonop gepluk is?`, `Why does a leaf picked in the late afternoon probably show more starch than one picked before sunrise?`], [`Dit het ŉ dag lank fotosintese gehad, en gedurende die nacht word stysel opgebruik of weggevoer`, `It had a whole day of photosynthesis, and during the night starch is used up or carried away`], [[`Blare maak net stysel in die donker`, `Leaves make starch only in the dark`], [`Die jodium werk net in die middag`, `Iodine works only in the afternoon`], [`Die son gee stysel direk aan die blaar`, `The Sun gives starch directly to the leaf`]], [`Stysel versamel gedurende sonlig en neem snags af.`, `Starch builds up during the sunlight and drops at night.`]),
  ],
};

// ───────────────────────── Unit 24: balanced diet and diet diseases ─────────────────────────

/** a pie slice of the circle at (cx, cy), from angle a0 to a1 in degrees (0 = top, clockwise) */
const slice = (cx: number, cy: number, r: number, a0: number, a1: number, fill: string): string => {
  const p = (a: number) => `${(cx + r * Math.sin((a * Math.PI) / 180)).toFixed(1)} ${(cy - r * Math.cos((a * Math.PI) / 180)).toFixed(1)}`;
  return `<path d="M${cx} ${cy} L${p(a0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}Z" fill="${fill}" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`;
};

const PLATE = `
<rect width="400" height="300" fill="#fbf3e4"/>
<circle cx="170" cy="150" r="128" fill="#fff" stroke="#333" stroke-width="2"/>
${slice(170, 150, 108, 0, 130, '#bfe6a8')}
${slice(170, 150, 108, 130, 250, '#ffe08a')}
${slice(170, 150, 108, 250, 325, '#f4a9a0')}
${slice(170, 150, 108, 325, 360, '#ffc98a')}
<g fill="#4cae4f" stroke="#333" stroke-width="1.5"><circle cx="205" cy="70" r="11"/><circle cx="222" cy="82" r="9"/><circle cx="250" cy="110" r="10"/><circle cx="226" cy="140" r="8"/></g>
<g fill="#e6504a" stroke="#333" stroke-width="1.5"><circle cx="195" cy="100" r="8"/><circle cx="238" cy="96" r="7"/></g>
<g fill="#e9b94c" stroke="#333" stroke-width="1.5"><ellipse cx="150" cy="215" rx="22" ry="14"/><ellipse cx="190" cy="228" rx="18" ry="12"/><ellipse cx="125" cy="190" rx="14" ry="10"/></g>
<g fill="#a94a3b" stroke="#333" stroke-width="1.5"><ellipse cx="105" cy="130" rx="12" ry="7" transform="rotate(30 105 130)"/><ellipse cx="90" cy="150" rx="12" ry="7" transform="rotate(-20 90 150)"/><ellipse cx="118" cy="112" rx="12" ry="7" transform="rotate(-40 118 112)"/></g>
<path d="M148 82 q8 -14 14 0 q-4 10 -14 0Z" fill="#ffd25a" stroke="#333" stroke-width="1.5"/>
<path d="M325 90 H372 L366 205 Q348 212 331 205Z" fill="#dbeefa" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M328 120 H369 L366 205 Q348 212 331 205Z" fill="#7cc4ee" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
<path d="M265 235 q18 -12 30 0 q-12 14 -30 0Z" fill="#d8b6e8" stroke="#333" stroke-width="1.5"/>
`;

const U24: Unit = {
  id: 'body-diet',
  title: B('Gebalanseerde dieet en dieetsiektes', 'Balanced diet and diet-related diseases'),
  blurb: B('Wat gebeur as jy te min of te veel van iets eet?', 'What happens when you eat too little or too much of something?'),
  pic: 'green-salad',
  ages: ['6-8', '9-11'],
  pages: [
    {
      title: B('Wat is ŉ gebalanseerde dieet?', 'What is a balanced diet?'),
      text: B(
        `Jou dieet is alles wat jy gewoonlik eet en drink. ŉ Gebalanseerde dieet het kos uit al vier voedselgroepe, in die regte hoeveelhede:\n\n- Koolhidrate (pap, brood, rys): energie.\n- Proteïene (bone, eiers, vleis, vis): groei en herstel.\n- Vette en olies: gebêrde energie, warm hou, beskerm organe.\n- Vitamiene en minerale (vrugte en groente, melk): gesonde bene, tande en afweer.\n\nJy het ook water en vesel nodig. Vesel help die kos deur die derms beweeg.`,
        `Your diet is everything you usually eat and drink. A balanced diet has food from all four food groups, in the right amounts:\n\n- Carbohydrates (pap, bread, rice): energy.\n- Proteins (beans, eggs, meat, fish): growth and repair.\n- Fats and oils: stored energy, keeping warm, protecting organs.\n- Vitamins and minerals (fruit and vegetables, milk): healthy bones, teeth and defence against disease.\n\nYou also need water and fibre. Fibre helps food move through the gut.`,
      ),
      diagram: {
        svg: PLATE,
        parts: [
          { id: 'veg', x: 233, y: 121, name: B('Vrugte en groente', 'Fruit and vegetables'), info: B('Vitamiene, minerale en vesel. Eet baie, in verskillende kleure.', 'Vitamins, minerals and fibre. Eat plenty, in different colours.') },
          { id: 'carb', x: 158, y: 218, name: B('Koolhidrate', 'Carbohydrates'), info: B('Pap, brood, rys en aartappels gee die meeste van ons energie.', 'Pap, bread, rice and potatoes give most of our energy.') },
          { id: 'prot', x: 104, y: 129, name: B('Proteïene', 'Proteins'), info: B('Bone, eiers, vleis, vis en kaas bou en herstel die liggaam.', 'Beans, eggs, meat, fish and cheese build and repair the body.') },
          { id: 'fat', x: 149, y: 84, name: B('Vette en olies', 'Fats and oils'), info: B('Net ŉ bietjie nodig: energiebergplek en beskerming.', 'Only a little is needed: energy store and protection.') },
          { id: 'water', x: 348, y: 160, name: B('Water', 'Water'), info: B('Die liggaam het elke dag baie water nodig. Dit is nie ŉ voedselgroep nie, maar ons kan nie sonder nie.', 'The body needs a lot of water every day. It is not a food group, but we cannot do without it.') },
        ],
      },
    },
    {
      title: B('Wanneer iets ontbreek', 'When something is missing'),
      text: B(
        `As ons te min van ŉ voedingstof kry oor ŉ lang tyd, kan ons ŉ tekortsiekte kry:\n\n- Skeurbuik: te min vitamien C (sitrusvrugte). Tandvleis bloei en wonde genees swak. Matrose wat lank sonder vars kos gevaar het, het dit gekry.\n- Ragitis: te min vitamien D en kalsium. Kinders se bene word sag en krom.\n- Bloedarmoede: te min yster (vleis, donkergroen blare, bone). Jy is moeg en bleek.\n- Kwashiorkor: te min proteïen. Kinders se maag swel.`,
        `If we get too little of a nutrient over a long time, we can get a deficiency disease:\n\n- Scurvy: too little vitamin C (citrus fruit). Gums bleed and wounds heal badly. Sailors on long voyages without fresh food got it.\n- Rickets: too little vitamin D and calcium. Children's bones become soft and bent.\n- Anaemia: too little iron (meat, dark green leaves, beans). You are tired and pale.\n- Kwashiorkor: too little protein. Children's tummies swell.`,
      ),
      pic: 'orange',
      fun: B('Lank gelede het skeepsdokters ontdek dat suurlemoene en lemoene skeurbuik voorkom, lank voordat iemand van vitamiene geweet het.', 'Ship doctors discovered that lemons and oranges prevent scurvy long before anyone knew about vitamins.'),
    },
    {
      title: B('Wanneer ons te veel eet', 'When we eat too much'),
      text: B(
        `Te veel van sekere kos, gereeld en oor jare, kan ook siek maak:\n\n- Te veel suiker veroorsaak tandbederf, want bakterieë in die mond maak suur uit suiker.\n- Te veel energie (veral van soet en vet kos) en te min beweging kan vetsug veroorsaak, dit is te veel liggaamsvet.\n- Dit verhoog die risiko vir tipe 2-diabetes, ŉ siekte waar die liggaam sy bloedsuiker nie goed beheer nie.\n- Te veel sout kan hoë bloeddruk veroorsaak, wat die hart oorwerk.`,
        `Too much of certain foods, eaten regularly over years, can also make us ill:\n\n- Too much sugar causes tooth decay, because bacteria in the mouth make acid from sugar.\n- Too much energy (especially from sweet and fatty food) and too little exercise can cause obesity, which is too much body fat.\n- This raises the risk of type 2 diabetes, a disease in which the body does not control its blood sugar well.\n- Too much salt can cause high blood pressure, which overworks the heart.`,
      ),
      pic: 'candy',
    },
    {
      title: B('Lees die etiket', 'Read the label'),
      text: B(
        `Verpakte kos het ŉ etiket. Die bestanddele is gelys van die meeste na die minste, so die eerste bestanddeel is die grootste deel. Die tabel gee gewoonlik voedingstowwe per 100 g.\n\nVerwerkte kos (kitskos, koekies, vrugtesap in blikkies) het dikwels bygevoegde sout, suiker, preserveermiddels (hou kos langer vars), kleurstowwe en geurmiddels. Natuurlike kos, soos ŉ vars appel of mielies, het min of niks bygevoeg.`,
        `Packaged food has a label. The ingredients are listed from most to least, so the first ingredient is the biggest part. The table usually gives nutrients per 100 g.\n\nProcessed food (fast food, biscuits, canned fruit juice) often has added salt, sugar, preservatives (which keep food fresh longer), colourants and flavourings. Natural food, like a fresh apple or maize, has little or nothing added.`,
      ),
      pic: 'memo',
    },
    {
      title: B('ŉ Goeie dag se kos', 'A good day of food'),
      text: B(
        `Hoe lyk ŉ gebalanseerde dag? Ontbyt: pap met melk en ŉ piesang. Middagete: brood met eiers en tamatie, en ŉ appel. Aandete: kos met pap, bone of vleis en ŉ bord groenigheid soos spinasie.\n\nDrink die hele dag water. Eet nie te veel soet goed, sout snacks of gebraaide kos nie. Dit is nie "verbode" nie, maar eet dit min.\n\nGemengde kos gee die liggaam alles wat dit nodig het.`,
        `What does a balanced day look like? Breakfast: pap with milk and a banana. Lunch: bread with eggs and tomato, and an apple. Supper: pap with beans or meat and a plate of greens such as spinach.\n\nDrink water all day. Do not eat too many sweet things, salty snacks or fried foods. They are not "forbidden", but eat them seldom.\n\nMixed food gives the body everything it needs.`,
      ),
      pic: 'pot-of-food',
    },
  ],
  asks: [
    k(1, [`Watter voedselgroep gee ons die meeste energie?`, `Which food group gives us most of our energy?`], [`Koolhidrate`, `Carbohydrates`], [[`Vitamiene`, `Vitamins`], [`Minerale`, `Minerals`], [`Vesel`, `Fibre`]], [`Pap, brood en rys is koolhidrate.`, `Pap, bread and rice are carbohydrates.`]),
    k(1, [`Watter voedselgroep help ons liggaam groei en herstel?`, `Which food group helps the body grow and repair itself?`], [`Proteïene`, `Proteins`], [[`Koolhidrate`, `Carbohydrates`], [`Vette en olies`, `Fats and oils`], [`Vesel`, `Fibre`]], [`Bone, eiers, vleis en vis bevat proteïen.`, `Beans, eggs, meat and fish contain protein.`]),
    k(1, [`Watter kos bevat baie vitamien C?`, `Which food has a lot of vitamin C?`], [`ŉ Lemoen`, `An orange`], [[`Wit brood`, `White bread`], [`Botter`, `Butter`], [`Rys`, `Rice`]], [`Sitrusvrugte is ryk aan vitamien C.`, `Citrus fruit is rich in vitamin C.`], 'orange'),
    k(1, [`Wat beteken ŉ gebalanseerde dieet?`, `What does a balanced diet mean?`], [`Kos uit al die voedselgroepe in die regte hoeveelhede eet`, `Eating food from all the food groups in the right amounts`], [[`Net een soort kos eet`, `Eating only one kind of food`], [`So min as moontlik eet`, `Eating as little as possible`], [`Net soet kos eet`, `Eating only sweet food`]], [`Die liggaam het ŉ mengsel van voedingstowwe nodig.`, `The body needs a mixture of nutrients.`]),
    k(2, [`In pap met bone is die bone hoofsaaklik...`, `In pap with beans, the beans are mainly...`], [`proteïen`, `protein`], [[`koolhidraat`, `carbohydrate`], [`vet`, `fat`], [`water`, `water`]], [`Bone is ŉ goeie bron van proteïen; die pap gee koolhidrate.`, `Beans are a good source of protein; the pap gives carbohydrates.`]),
    k(2, [`Watter siekte kom van te min vitamien C?`, `Which disease comes from too little vitamin C?`], [`Skeurbuik`, `Scurvy`], [[`Ragitis`, `Rickets`], [`Bloedarmoede`, `Anaemia`], [`Tandbederf`, `Tooth decay`]], [`Skeurbuik laat tandvleis bloei.`, `Scurvy makes the gums bleed.`]),
    k(2, [`Watter siekte laat kinders se bene sag en krom word?`, `Which disease makes children's bones soft and bent?`], [`Ragitis`, `Rickets`], [[`Skeurbuik`, `Scurvy`], [`Bloedarmoede`, `Anaemia`], [`Vetsug`, `Obesity`]], [`Ragitis kom van te min vitamien D en kalsium.`, `Rickets comes from too little vitamin D and calcium.`]),
    k(2, [`Wat is die eerste bestanddeel op ŉ etiket?`, `What is the first ingredient on a label?`], [`Die een waarvan daar die meeste in die kos is`, `The one of which there is most in the food`], [[`Die goedkoopste een`, `The cheapest one`], [`Die een met die meeste vitamiene`, `The one with the most vitamins`], [`Die een wat laaste bygevoeg is`, `The one added last`]], [`Bestanddele word van die meeste na die minste gelys.`, `Ingredients are listed from most to least.`]),
    k(2, [`Waarvoor is vesel goed?`, `What is fibre good for?`], [`Dit help kos deur die derms beweeg`, `It helps food move through the gut`], [[`Dit gee die meeste energie`, `It gives the most energy`], [`Dit bou spiere`, `It builds muscles`], [`Dit maak bene sag`, `It makes bones soft`]], [`Vesel kom van plante, soos volgraan en groente.`, `Fibre comes from plants, such as whole grains and vegetables.`]),
    k(2, [`Watter een is verwerkte kos?`, `Which one is processed food?`], [`Skyfies in ŉ pakkie`, `Chips from a packet`], [[`ŉ Vars wortel`, `A fresh carrot`], [`ŉ Lemoen`, `An orange`], [`Rou grondboontjies in die dop`, `Raw peanuts in the shell`]], [`Skyfies het sout, olie en ander bygevoegde stowwe.`, `Chips have salt, oil and other added substances.`]),
    k(3, [`Graanbredie A het 28 g suiker per 100 g, bredie B het 6 g. Watter een is beter vir jou tande?`, `Cereal A has 28 g of sugar per 100 g, cereal B has 6 g. Which is better for your teeth?`], [`B, want dit het minder suiker`, `B, because it has less sugar`], [[`A, want dit het meer energie en dus meer vitamiene`, `A, because it has more energy and so more vitamins`], [`Albei is dieselfde`, `Both are the same`], [`A, want suiker maak tande sterk`, `A, because sugar makes teeth strong`]], [`Bakterieë maak suur uit suiker; minder suiker beteken minder tandbederf.`, `Bacteria make acid from sugar; less sugar means less tooth decay.`]),
    k(3, [`ŉ Kind eet net skyfies, lekkers en koeldrank. Wat sal waarskynlik ontbreek?`, `A child eats only chips, sweets and cool drink. What is likely to be missing?`], [`Vitamiene, minerale en vesel`, `Vitamins, minerals and fibre`], [[`Energie`, `Energy`], [`Suiker`, `Sugar`], [`Sout`, `Salt`]], [`Dis wel energie-ryk, maar min vrugte en groente beteken min vitamiene, minerale en vesel.`, `It is rich in energy, but little fruit and vegetables means few vitamins, minerals and little fibre.`]),
    k(3, [`Hoekom het matrose lank gelede skeurbuik gekry?`, `Why did sailors long ago get scurvy?`], [`Hulle het op lang reise geen vars vrugte of groente geëet nie`, `On long voyages they ate no fresh fruit or vegetables`], [[`Hulle het te veel water gedrink`, `They drank too much water`], [`Hulle het te veel vitamien C gehad`, `They had too much vitamin C`], [`Die see is gevaarlik`, `The sea is dangerous`]], [`Sonder vitamien C raak jy siek.`, `Without vitamin C you become ill.`]),
    k(3, [`Watter siekte kan deur te veel suiker veroorsaak word?`, `Which disease can be caused by too much sugar?`], [`Tandbederf`, `Tooth decay`], [[`Skeurbuik`, `Scurvy`], [`Ragitis`, `Rickets`], [`Bloedarmoede`, `Anaemia`]], [`Die ander drie kom van te min van ŉ voedingstof.`, `The other three come from too little of a nutrient.`]),
    k(3, [`Watter kos help teen bloedarmoede?`, `Which food helps against anaemia?`], [`Vleis, spinasie en bone`, `Meat, spinach and beans`], [[`Koeldrank en lekkers`, `Cool drink and sweets`], [`Wit suiker`, `White sugar`], [`Botter en margarien`, `Butter and margarine`]], [`Hulle is ryk aan yster, wat die bloed nodig het.`, `They are rich in iron, which the blood needs.`]),
    k(3, [`Hoekom raai dokters ons aan om minder souterige kos te eet?`, `Why do doctors advise us to eat less salty food?`], [`Te veel sout kan hoë bloeddruk veroorsaak`, `Too much salt can cause high blood pressure`], [[`Sout maak bene sag`, `Salt makes bones soft`], [`Sout veroorsaak skeurbuik`, `Salt causes scurvy`], [`Sout gee jou te min energie`, `Salt gives you too little energy`]], [`Hoë bloeddruk laat die hart harder werk.`, `High blood pressure makes the heart work harder.`]),
    k(4, [`ŉ Etiket lys: suiker, koekmeel, palmolie, sout, kleurstof. Watter bestanddeel is die grootste deel van die kos?`, `A label lists: sugar, cake flour, palm oil, salt, colourant. Which ingredient is the biggest part of the food?`], [`Suiker`, `Sugar`], [[`Koekmeel`, `Cake flour`], [`Palmolie`, `Palm oil`], [`Kleurstof`, `Colourant`]], [`Die eerste bestanddeel is die meeste.`, `The first ingredient is the most.`]),
    k(4, [`Thandi eet pap met melk en ŉ piesang vir ontbyt. Sipho eet wit brood met konfyt en koeldrank. Wie het die meer gebalanseerde ontbyt, en hoekom?`, `Thandi eats pap with milk and a banana for breakfast. Sipho eats white bread with jam and cool drink. Who has the more balanced breakfast, and why?`], [`Thandi, want sy kry koolhidrate, proteïen, kalsium en vrugte`, `Thandi, because she gets carbohydrates, protein, calcium and fruit`], [[`Sipho, want daar is meer suiker`, `Sipho, because there is more sugar`], [`Albei ewe veel`, `Both equally`], [`Sipho, want brood is gesonder as pap`, `Sipho, because bread is healthier than pap`]], [`Melk gee proteïen en kalsium en die piesang vitamiene; Sipho se ontbyt is hoofsaaklik koolhidrate en suiker.`, `Milk gives protein and calcium and the banana gives vitamins; Sipho's breakfast is mostly carbohydrate and sugar.`]),
    k(4, [`Watter dieet veroorsaak waarskynlik kwashiorkor?`, `Which diet is likely to cause kwashiorkor?`], [`Byna net stysel, met feitlik geen proteïenkos nie`, `Almost only starchy food, with almost no protein foods`], [[`Te veel groente`, `Too many vegetables`], [`Te veel water`, `Too much water`], [`Net vrugte met vitamien C`, `Only fruit with vitamin C`]], [`Die liggaam het proteïen nodig vir groei en herstel.`, `The body needs protein for growth and repair.`]),
    k(4, [`ŉ Pakkie koekies het 25 g suiker per 100 g. Lerato eet 40 g. Hoeveel suiker kry sy?`, `A packet of biscuits has 25 g of sugar per 100 g. Lerato eats 40 g. How much sugar does she get?`], [`10 g`, `10 g`], [[`25 g`, `25 g`], [`15 g`, `15 g`], [`4 g`, `4 g`]], [`40 g is 40/100 van 100 g; 25 × 40 ÷ 100 = 10 g.`, `40 g is 40/100 of 100 g; 25 × 40 ÷ 100 = 10 g.`]),
    k(4, [`Mpho drink elke dag baie soet koeldrank en eet min anders. Watter twee probleme kan volg?`, `Mpho drinks a lot of sweet cool drink every day and eats little else. Which two problems could follow?`], [`Tandbederf en ŉ groter kans op vetsug of diabetes`, `Tooth decay and a greater chance of obesity or diabetes`], [[`Skeurbuik en ragitis`, `Scurvy and rickets`], [`Bloedarmoede en lae bloeddruk`, `Anaemia and low blood pressure`], [`Sterker bene en meer energie vir altyd`, `Stronger bones and more energy for ever`]], [`Suiker gee tandbederf, en te veel energie kan vetsug en tipe 2-diabetes veroorsaak.`, `Sugar gives tooth decay, and too much energy can lead to obesity and type 2 diabetes.`]),
    k(5, [`Zanele eet wit brood met margarien vir ontbyt, skyfies en gebraaide hoender vir middagete en pap met wors vir aandete. Sy eet geen vrugte of groente nie. Watter verandering sal die meeste help?`, `Zanele eats white bread with margarine for breakfast, chips and fried chicken for lunch and pap with wors for supper. She eats no fruit or vegetables. Which change would help most?`], [`Vrugte en groente by ten minste twee maaltye voeg`, `Add fruit and vegetables to at least two meals`], [[`Groter porsies pap`, `Bigger portions of pap`], [`Meer margarien op die brood`, `More margarine on the bread`], [`Koeldrank in plaas van water`, `Cool drink instead of water`]], [`Sy het vitamiene, minerale en vesel nodig; haar dag is ryk aan koolhidrate en vet.`, `She needs vitamins, minerals and fibre; her day is rich in carbohydrates and fat.`]),
    k(5, [`Per 100 g: Snack A het 2 g vet, 8 g vesel, 3 g suiker en 0,3 g sout. Snack B het 28 g vet, 1 g vesel, 20 g suiker en 1,6 g sout. Watter een is die beter gereelde keuse?`, `Per 100 g: Snack A has 2 g fat, 8 g fibre, 3 g sugar and 0.3 g salt. Snack B has 28 g fat, 1 g fibre, 20 g sugar and 1.6 g salt. Which is the better regular choice?`], [`A: minder vet, suiker en sout en meer vesel`, `A: less fat, sugar and salt and more fibre`], [[`B: meer vet beteken meer vitamiene`, `B: more fat means more vitamins`], [`Albei ewe goed`, `Both equally good`], [`B: dit het die minste vesel`, `B: it has the least fibre`]], [`Minder suiker, vet en sout en meer vesel pas by ŉ gebalanseerde dieet.`, `Less sugar, fat and salt and more fibre fit a balanced diet.`]),
    k(5, [`Hoekom kan ŉ kind met ŉ vol maag steeds ŉ tekortsiekte kry?`, `Why can a child with a full stomach still get a deficiency disease?`], [`Die kos kan baie energie gee maar nie die vitamiene, minerale of proteïen wat die liggaam nodig het nie`, `The food may give lots of energy but not the vitamins, minerals or protein the body needs`], [[`ŉ Vol maag stop vitamiene om op te neem`, `A full stomach stops vitamins from being taken in`], [`Tekortsiektes kom net van te min water`, `Deficiency diseases only come from too little water`], [`ŉ Vol maag beteken die kos was gebalanseerd`, `A full stomach means the food was balanced`]], [`Genoeg kos is nie dieselfde as gebalanseerde kos nie.`, `Enough food is not the same as balanced food.`]),
  ],
};
