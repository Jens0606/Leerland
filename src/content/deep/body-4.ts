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
<ellipse cx="330" cy="188" rx="38" ry="20" fill="#e6b266" stroke="#333" stroke-width="2"/>
<g fill="#e6b266" stroke="#333" stroke-width="2"><rect x="298" y="198" width="11" height="26" rx="4"/><rect x="312" y="200" width="11" height="24" rx="4"/><rect x="342" y="200" width="11" height="24" rx="4"/><rect x="354" y="198" width="11" height="26" rx="4"/></g>
<path d="M294 182 Q278 176 276 160" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/><circle cx="276" cy="158" r="5" fill="#a56a2a" stroke="#333" stroke-width="2"/>
<circle cx="366" cy="170" r="25" fill="#a56a2a" stroke="#333" stroke-width="2"/>
<circle cx="368" cy="172" r="15" fill="#f1c984" stroke="#333" stroke-width="2"/>
<circle cx="373" cy="169" r="2" fill="#333"/><path d="M370 177 q4 3 8 0" stroke="#333" stroke-width="2" fill="none"/><circle cx="378" cy="173" r="2.5" fill="#333"/>
<g>${arrow(90, 206, 128, 206)}${arrow(250, 206, 292, 206)}</g>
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
          { id: 'arrow1', x: 109, y: 206, name: B('Pyl 1', 'Arrow 1'), info: B('Wys dat die gras deur die sebra geëet word: energie gaan van gras na sebra.', 'Shows that the grass is eaten by the zebra: energy goes from grass to zebra.') },
          { id: 'arrow2', x: 271, y: 206, name: B('Pyl 2', 'Arrow 2'), info: B('Energie gaan van die sebra na die leeu.', 'Energy goes from the zebra to the lion.') },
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
    k(1, [`Wat noem ons die proses waarmee plante kos maak?`, `What do we call the process by which plants make food?`], [`Fotosintese`, `Photosynthesis`], [[`Respirasie, waar energie uit kos vrygestel word`, `Respiration, where energy is released from food`], [`Vertering, waar kos in die maag afgebreek word`, `Digestion, where food is broken down in the stomach`], [`Ontkieming, waar ŉ saad begin groei`, `Germination, where a seed starts to grow`]], [`Fotosintese beteken kos maak met lig.`, `Photosynthesis means making food with light.`]),
    k(1, [`Watter gas neem plante uit die lug vir fotosintese?`, `Which gas do plants take from the air for photosynthesis?`], [`Koolstofdioksied`, `Carbon dioxide`], [[`Suurstof`, `Oxygen`], [`Stikstof, die gas wat die meeste van die lug uitmaak`, `Nitrogen, the gas that makes up most of the air`], [`Waterdamp`, `Water vapour`]], [`Koolstofdioksied is een van die drie dinge wat die plant nodig het.`, `Carbon dioxide is one of the three things the plant needs.`]),
    k(1, [`Watter gas gee plante tydens fotosintese af?`, `Which gas do plants give off during photosynthesis?`], [`Suurstof`, `Oxygen`], [[`Koolstofdioksied`, `Carbon dioxide`], [`Koolstofmonoksied`, `Carbon monoxide`], [`Stoom`, `Steam`]], [`Diere asem hierdie gas in.`, `Animals breathe this gas in.`]),
    k(1, [`Watter energiebron gebruik ŉ plant vir fotosintese?`, `Which energy source does a plant use for photosynthesis?`], [`Sonlig`, `Sunlight`], [[`Wind`, `Wind`], [`Warm grond`, `Warm soil`], [`Reënwater`, `Rainwater`]], [`Die groen chlorofil vang die lig.`, `The green chlorophyll catches the light.`]),
    k(2, [`Watter groen stof in blare vang die lig?`, `Which green substance in leaves catches the light?`], [`Chlorofil`, `Chlorophyll`], [[`Stysel, die kos wat die plant bêre`, `Starch, the food the plant stores`], [`Glukose, die suiker wat gemaak word`, `Glucose, the sugar that is made`], [`Suurstof`, `Oxygen`]], [`Chlorofil gee blare hul groen kleur.`, `Chlorophyll gives leaves their green colour.`]),
    k(2, [`Waardeur neem ŉ plant water op?`, `What does a plant take in water through?`], [`Die wortels`, `The roots`], [[`Die blomme`, `The flowers`], [`Die huidmondjies`, `The stomata`], [`Die vrugte`, `The fruit`]], [`Wortels neem water uit die grond op.`, `Roots take water from the soil.`]),
    k(2, [`Voltooi die vergelyking: koolstofdioksied + water → ? + suurstof`, `Complete the equation: carbon dioxide + water → ? + oxygen`], [`Glukose`, `Glucose`], [[`Proteïen`, `Protein`], [`Sonlig`, `Sunlight`], [`Stikstof`, `Nitrogen`]], [`Die plant maak die suiker glukose.`, `The plant makes the sugar glucose.`]),
    k(2, [`Watter kleur word jodium as daar stysel is?`, `What colour does iodine turn when starch is present?`], [`Blou-swart`, `Blue-black`], [[`Helder rooi`, `Bright red`], [`Dit word deursigtig`, `It goes clear`], [`Dit bly bruin`, `It stays brown`]], [`Blou-swart wys dat daar stysel is.`, `Blue-black shows that starch is there.`]),
    k(2, [`Watter deel van die plant is die belangrikste kosfabriek?`, `Which part of the plant is the main food factory?`], [`Die blare`, `The leaves`], [[`Die wortels, wat water opneem`, `The roots, which take in water`], [`Die saad`, `The seed`], [`Die skors`, `The bark`]], [`Blare het chlorofil en kry baie lig en lug.`, `Leaves have chlorophyll and get plenty of light and air.`]),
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
      pic: 'tangerine',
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
    k(1, [`Watter voedselgroep gee ons die meeste energie?`, `Which food group gives us most of our energy?`], [`Koolhidrate`, `Carbohydrates`], [[`Vitamiene, wat die liggaam beskerm`, `Vitamins, which protect the body`], [`Minerale, soos kalsium en yster`, `Minerals, such as calcium and iron`], [`Vesel`, `Fibre`]], [`Pap, brood en rys is koolhidrate.`, `Pap, bread and rice are carbohydrates.`]),
    k(1, [`Watter voedselgroep help ons liggaam groei en herstel?`, `Which food group helps the body grow and repair itself?`], [`Proteïene`, `Proteins`], [[`Koolhidrate`, `Carbohydrates`], [`Vette en olies`, `Fats and oils`], [`Vesel`, `Fibre`]], [`Bone, eiers, vleis en vis bevat proteïen.`, `Beans, eggs, meat and fish contain protein.`]),
    k(1, [`Watter kos bevat baie vitamien C?`, `Which food has a lot of vitamin C?`], [`ŉ Lemoen`, `An orange`], [[`Wit brood`, `White bread`], [`Botter`, `Butter`], [`Rys`, `Rice`]], [`Sitrusvrugte is ryk aan vitamien C.`, `Citrus fruit is rich in vitamin C.`], 'tangerine'),
    k(1, [`Wat beteken ŉ gebalanseerde dieet?`, `What does a balanced diet mean?`], [`Kos uit al die voedselgroepe in die regte hoeveelhede eet`, `Eating food from all the food groups in the right amounts`], [[`Net een soort kos eet`, `Eating only one kind of food`], [`So min as moontlik eet`, `Eating as little as possible`], [`Net soet kos eet`, `Eating only sweet food`]], [`Die liggaam het ŉ mengsel van voedingstowwe nodig.`, `The body needs a mixture of nutrients.`]),
    k(2, [`In pap met bone is die bone hoofsaaklik...`, `In pap with beans, the beans are mainly...`], [`proteïen`, `protein`], [[`koolhidraat`, `carbohydrate`], [`vet`, `fat`], [`water`, `water`]], [`Bone is ŉ goeie bron van proteïen; die pap gee koolhidrate.`, `Beans are a good source of protein; the pap gives carbohydrates.`]),
    k(2, [`Watter siekte kom van te min vitamien C?`, `Which disease comes from too little vitamin C?`], [`Skeurbuik`, `Scurvy`], [[`Ragitis`, `Rickets`], [`Bloedarmoede`, `Anaemia`], [`Tandbederf`, `Tooth decay`]], [`Skeurbuik laat tandvleis bloei.`, `Scurvy makes the gums bleed.`]),
    k(2, [`Watter siekte laat kinders se bene sag en krom word?`, `Which disease makes children's bones soft and bent?`], [`Ragitis`, `Rickets`], [[`Skeurbuik`, `Scurvy`], [`Bloedarmoede`, `Anaemia`], [`Vetsug`, `Obesity`]], [`Ragitis kom van te min vitamien D en kalsium.`, `Rickets comes from too little vitamin D and calcium.`]),
    k(2, [`Wat is die eerste bestanddeel op ŉ etiket?`, `What is the first ingredient on a label?`], [`Die een waarvan daar die meeste in die kos is`, `The one of which there is most in the food`], [[`Die goedkoopste een`, `The cheapest one`], [`Die een met die meeste vitamiene`, `The one with the most vitamins`], [`Die een wat laaste bygevoeg is`, `The one added last`]], [`Bestanddele word van die meeste na die minste gelys.`, `Ingredients are listed from most to least.`]),
    k(2, [`Waarvoor is vesel goed?`, `What is fibre good for?`], [`Dit help kos deur die derms beweeg`, `It helps food move through the gut`], [[`Dit gee die meeste energie`, `It gives the most energy`], [`Dit bou spiere`, `It builds muscles`], [`Dit maak bene sag`, `It makes bones soft`]], [`Vesel kom van plante, soos volgraan en groente.`, `Fibre comes from plants, such as whole grains and vegetables.`]),
    k(2, [`Watter een is verwerkte kos?`, `Which one is processed food?`], [`Skyfies in ŉ pakkie`, `Chips from a packet`], [[`ŉ Vars wortel`, `A fresh carrot`], [`ŉ Lemoen`, `An orange`], [`Rou grondboontjies in die dop`, `Raw peanuts in the shell`]], [`Skyfies het sout, olie en ander bygevoegde stowwe.`, `Chips have salt, oil and other added substances.`]),
    k(3, [`Graanbredie A het 28 g suiker per 100 g, bredie B het 6 g. Watter een is beter vir jou tande?`, `Cereal A has 28 g of sugar per 100 g, cereal B has 6 g. Which is better for your teeth?`], [`B, want dit het minder suiker`, `B, because it has less sugar`], [[`A, want dit het meer energie en dus meer vitamiene`, `A, because it has more energy and so more vitamins`], [`Albei is dieselfde`, `Both are the same`], [`A, want suiker maak tande sterk`, `A, because sugar makes teeth strong`]], [`Bakterieë maak suur uit suiker; minder suiker beteken minder tandbederf.`, `Bacteria make acid from sugar; less sugar means less tooth decay.`]),
    k(3, [`ŉ Kind eet net skyfies, lekkers en koeldrank. Wat sal waarskynlik ontbreek?`, `A child eats only chips, sweets and cool drink. What is likely to be missing?`], [`Vitamiene, minerale en vesel`, `Vitamins, minerals and fibre`], [[`Energie uit koolhidrate en vet`, `Energy from carbohydrates and fat`], [`Suiker`, `Sugar`], [`Sout`, `Salt`]], [`Dis wel energie-ryk, maar min vrugte en groente beteken min vitamiene, minerale en vesel.`, `It is rich in energy, but little fruit and vegetables means few vitamins, minerals and little fibre.`]),
    k(3, [`Hoekom het matrose lank gelede skeurbuik gekry?`, `Why did sailors long ago get scurvy?`], [`Hulle het op lang reise geen vars vrugte of groente geëet nie`, `On long voyages they ate no fresh fruit or vegetables`], [[`Hulle het te veel water gedrink`, `They drank too much water`], [`Hulle het te veel vitamien C gehad`, `They had too much vitamin C`], [`Die see is gevaarlik`, `The sea is dangerous`]], [`Sonder vitamien C raak jy siek.`, `Without vitamin C you become ill.`]),
    k(3, [`Watter siekte kan deur te veel suiker veroorsaak word?`, `Which disease can be caused by too much sugar?`], [`Tandbederf`, `Tooth decay`], [[`Skeurbuik, van te min vitamien C`, `Scurvy, from too little vitamin C`], [`Ragitis`, `Rickets`], [`Bloedarmoede`, `Anaemia`]], [`Die ander drie kom van te min van ŉ voedingstof.`, `The other three come from too little of a nutrient.`]),
    k(3, [`Watter kos help teen bloedarmoede?`, `Which food helps against anaemia?`], [`Vleis, spinasie en bone`, `Meat, spinach and beans`], [[`Koeldrank en lekkers, wat baie suiker bevat`, `Cool drink and sweets, which contain lots of sugar`], [`Wit suiker`, `White sugar`], [`Botter en margarien`, `Butter and margarine`]], [`Hulle is ryk aan yster, wat die bloed nodig het.`, `They are rich in iron, which the blood needs.`]),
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

// ───────────────────────── Unit 25: ecosystems and food webs ─────────────────────────

/** an arrow from node a to node b, shortened to start and end at the edge of the node circles */
const link = (a: [number, number], b: [number, number], r = 30): string => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ux = (b[0] - a[0]) / d;
  const uy = (b[1] - a[1]) / d;
  const f = (n: number) => Math.round(n * 10) / 10;
  return arrow(f(a[0] + ux * r), f(a[1] + uy * r), f(b[0] - ux * (r + 3)), f(b[1] - uy * (r + 3)), '#555', 3);
};
const AL: [number, number] = [200, 258];
const TA: [number, number] = [90, 180];
const MA: [number, number] = [310, 180];
const FI: [number, number] = [100, 100];
const FR: [number, number] = [300, 100];
const HE: [number, number] = [200, 38];

const WEB = `
<rect width="400" height="300" fill="#e3f4fb"/>
${link(AL, TA)}${link(AL, MA)}${link(TA, FI)}${link(MA, FI)}${link(MA, FR)}${link(FI, HE)}${link(FR, HE)}
<g stroke="#333" stroke-width="2">
<circle cx="200" cy="258" r="28" fill="#d9f0c4"/><circle cx="90" cy="180" r="28" fill="#fff"/><circle cx="310" cy="180" r="28" fill="#fff"/><circle cx="100" cy="100" r="28" fill="#fff"/><circle cx="300" cy="100" r="28" fill="#fff"/><circle cx="200" cy="38" r="28" fill="#fff"/>
</g>
<g fill="none" stroke="#3e9a42" stroke-width="4" stroke-linecap="round"><path d="M182 262 q6 -22 12 0 q6 22 12 0 q6 -22 12 0"/><path d="M184 250 q8 -10 16 0 q8 10 16 0"/></g>
<g transform="translate(90 180)"><ellipse cx="-4" cy="0" rx="11" ry="8" fill="#4a4a4a"/><path d="M7 0 Q16 -8 20 4" fill="none" stroke="#4a4a4a" stroke-width="3" stroke-linecap="round"/><circle cx="-9" cy="-2" r="1.6" fill="#fff"/></g>
<g transform="translate(310 180)"><ellipse cx="0" cy="0" rx="14" ry="7" fill="#a56a2a" stroke="#333" stroke-width="1.5"/><g stroke="#333" stroke-width="1.5" stroke-linecap="round"><path d="M-6 5l-4 7M0 6l0 8M6 5l4 7M-6 -5l-4 -7M0 -6l0 -8M6 -5l4 -7"/></g><path d="M14 0 q9 -4 12 3" fill="none" stroke="#a56a2a" stroke-width="2"/></g>
<g transform="translate(100 100)"><ellipse cx="-3" cy="0" rx="15" ry="9" fill="#f29b3a" stroke="#333" stroke-width="1.5"/><path d="M12 0 L22 -9 L22 9Z" fill="#f29b3a" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/><circle cx="-12" cy="-2" r="2" fill="#333"/></g>
<g transform="translate(300 100)"><ellipse cx="0" cy="3" rx="15" ry="11" fill="#6cc26a" stroke="#333" stroke-width="1.5"/><circle cx="-8" cy="-8" r="5" fill="#6cc26a" stroke="#333" stroke-width="1.5"/><circle cx="8" cy="-8" r="5" fill="#6cc26a" stroke="#333" stroke-width="1.5"/><circle cx="-8" cy="-9" r="1.8" fill="#333"/><circle cx="8" cy="-9" r="1.8" fill="#333"/></g>
<g transform="translate(200 38)"><ellipse cx="-2" cy="6" rx="13" ry="9" fill="#b9c3cf" stroke="#333" stroke-width="1.5"/><path d="M6 2 Q14 -8 8 -16" fill="none" stroke="#b9c3cf" stroke-width="5" stroke-linecap="round"/><circle cx="8" cy="-17" r="4" fill="#b9c3cf" stroke="#333" stroke-width="1.5"/><path d="M12 -17 L25 -14" stroke="#e8a020" stroke-width="3" stroke-linecap="round"/><path d="M-4 15 L-6 25M2 15 L3 25" stroke="#333" stroke-width="2"/></g>
`;

const U25: Unit = {
  id: 'body-ecosystems',
  title: B('Ekostelsels en voedselwebbe', 'Ecosystems and food webs'),
  blurb: B('Hoe hang alles in ŉ dam, ŉ veld of ŉ rotspoel aan mekaar vas?', 'How does everything in a dam, a veld or a rock pool hang together?'),
  pic: 'frog',
  ages: ['9-11'],
  pages: [
    {
      title: B('Wat is ŉ ekostelsel?', 'What is an ecosystem?'),
      text: B(
        `ŉ Ekostelsel is al die lewende en nie-lewende dinge in ŉ gebied wat van mekaar afhanklik is. Voorbeelde: ŉ dam, die Karoo, ŉ rotspoel by Kaapstad, ŉ vleiland, ŉ woud of die Krugerwildtuin.\n\nLewende dinge is plante, diere en swamme. Nie-lewende dinge is sonlig, lug, water, grond en klippe.\n\nOnthou: ŉ habitat is die plek waar een soort organisme woon (die paddas se riete). Die ekostelsel is die hele gemeenskap plus sy omgewing.`,
        `An ecosystem is all the living and non-living things in an area that depend on each other. Examples: a dam, the Karoo, a rock pool near Cape Town, a wetland, a forest or the Kruger National Park.\n\nLiving things are plants, animals and fungi. Non-living things are sunlight, air, water, soil and rocks.\n\nRemember: a habitat is the place where one kind of organism lives (the frogs' reeds). The ecosystem is the whole community plus its surroundings.`,
      ),
      pic: 'water-wave',
    },
    {
      title: B('Produsente, verbruikers en ontbinders', 'Producers, consumers and decomposers'),
      text: B(
        `Elke ekostelsel het drie groepe lewende dinge:\n\n- Produsente (plante en alge) maak kos met sonlig.\n- Verbruikers eet ander organismes: plantvreters (herbivore), vleisvreters (karnivore) en alleseters (omnivore).\n- Ontbinders (swamme en bakterieë) breek dooie plante en diere af en gee die voedingstowwe terug aan die grond of water.\n\nNie-lewende dinge, soos sonlig en water, hou die hele stelsel aan die gang.`,
        `Every ecosystem has three groups of living things:\n\n- Producers (plants and algae) make food using sunlight.\n- Consumers eat other organisms: plant-eaters (herbivores), meat-eaters (carnivores) and all-eaters (omnivores).\n- Decomposers (fungi and bacteria) break down dead plants and animals and return the nutrients to the soil or water.\n\nNon-living things, such as sunlight and water, keep the whole system going.`,
      ),
      pic: 'mushroom',
    },
    {
      title: B('Die voedselweb', 'The food web'),
      text: B(
        `Die meeste diere eet meer as een ding, so een voedselketting is nie genoeg nie. ŉ Voedselweb is baie voedselkettings wat aan mekaar gekoppel is.\n\nIn hierdie dam eet paddavisse alge, ŉ waterinsek (larwe) eet ook alge, visse eet paddavisse en insekte, paddas eet insekte, en die reier eet visse en paddas. Elke pyl wys die rigting van die energie.`,
        `Most animals eat more than one thing, so one food chain is not enough. A food web is many food chains linked together.\n\nIn this dam, tadpoles eat algae, a water-insect larva also eats algae, fish eat tadpoles and insects, frogs eat insects, and the heron eats fish and frogs. Each arrow shows the direction of the energy.`,
      ),
      diagram: {
        svg: WEB,
        parts: [
          { id: 'algae', x: 214, y: 270, name: B('Alge (produsent)', 'Algae (producer)'), info: B('Maak kos met sonlig. Beide die paddavis en die insek-larwe eet dit.', 'Make food using sunlight. Both the tadpole and the insect larva eat them.') },
          { id: 'tadpole', x: 104, y: 194, name: B('Paddavis', 'Tadpole'), info: B('Plantvreter wat alge eet. Word deur visse geëet.', 'A herbivore that eats algae. Eaten by fish.') },
          { id: 'larva', x: 324, y: 194, name: B('Insek-larwe', 'Insect larva'), info: B('Eet alge. Word deur visse en paddas geëet.', 'Eats algae. Eaten by fish and frogs.') },
          { id: 'fish', x: 114, y: 114, name: B('Vis', 'Fish'), info: B('Eet paddavisse en insek-larwes. Word deur die reier geëet.', 'Eats tadpoles and insect larvae. Eaten by the heron.') },
          { id: 'frog', x: 314, y: 114, name: B('Padda', 'Frog'), info: B('Eet insekte. Die reier eet ook paddas.', 'Eats insects. The heron eats frogs too.') },
          { id: 'heron', x: 214, y: 52, name: B('Reier', 'Heron'), info: B('Roofdier bo-aan. Eet visse en paddas, dus twee soorte kos.', 'Top predator. Eats fish and frogs, so it has two kinds of food.') },
        ],
      },
    },
    {
      title: B('Wanneer die balans verander', 'When the balance changes'),
      text: B(
        `ŉ Gesonde ekostelsel is in balans: die getalle van elke soort bly min of meer dieselfde. As een skakel verdwyn, voel die ander dit.\n\nAs die visse sterf, kan die paddavisse toeneem, meer alge eet, en die reier moet meer paddas jag. Hoe meer soorte daar is (hoe groter die biodiversiteit), hoe makliker kan die web dit hanteer, want ŉ dier kan oorskakel na ŉ ander kos.`,
        `A healthy ecosystem is in balance: the numbers of each kind stay more or less the same. If one link disappears, the others feel it.\n\nIf the fish die, the tadpoles can increase, eat more algae, and the heron has to hunt more frogs. The more kinds there are (the greater the biodiversity), the better the web can cope, because an animal can switch to another food.`,
      ),
      pic: 'bird',
    },
    {
      title: B('Bedreigings en beskerming', 'Threats and protection'),
      text: B(
        `Mense kan ekostelsels skade: besoedeling in riviere, uitheemse plante soos waterhiasint wat ŉ dam toemaak, of te veel visvang.\n\nWaterhiasint hou lig van die alge af, so die produsente sterf en die hele web ly.\n\nBeskerming help: besoedeling stop, uitheemse plante verwyder en parke en vleilande bewaar. Gesonde ekostelsels gee ons skoon water, kos en lug.`,
        `People can harm ecosystems: pollution in rivers, alien plants such as water hyacinth that cover a dam, or too much fishing.\n\nWater hyacinth keeps light from the algae, so the producers die and the whole web suffers.\n\nProtection helps: stopping pollution, removing alien plants and protecting parks and wetlands. Healthy ecosystems give us clean water, food and air.`,
      ),
      pic: 'national-park',
      fun: B('Vleilande werk soos sponse: hulle hou water vas en suiwer dit.', 'Wetlands work like sponges: they hold water and clean it.'),
    },
  ],
  asks: [
    k(1, [`Wat is ŉ ekostelsel?`, `What is an ecosystem?`], [`Al die lewende en nie-lewende dinge in ŉ gebied wat van mekaar afhanklik is`, `All the living and non-living things in an area that depend on each other`], [[`Net die diere in ŉ gebied`, `Only the animals in an area`], [`Net die plante in ŉ gebied`, `Only the plants in an area`], [`ŉ Een-skakel voedselketting`, `A one-link food chain`]], [`ŉ Ekostelsel sluit lewende én nie-lewende dele in.`, `An ecosystem includes living and non-living parts.`]),
    k(1, [`Watter een is ŉ nie-lewende deel van ŉ ekostelsel?`, `Which one is a non-living part of an ecosystem?`], [`Water`, `Water`], [[`Gras`, `Grass`], [`ŉ Vis`, `A fish`], [`ŉ Swam`, `A fungus`]], [`Water, sonlig, lug en klip is nie lewend nie.`, `Water, sunlight, air and rock are not alive.`]),
    k(1, [`Wat doen ontbinders?`, `What do decomposers do?`], [`Hulle breek dooie plante en diere af en gee voedingstowwe terug`, `They break down dead plants and animals and return nutrients`], [[`Hulle maak kos met sonlig`, `They make food using sunlight`], [`Hulle jag ander diere`, `They hunt other animals`], [`Hulle maak water skoon`, `They clean water`]], [`Swamme en bakterieë is ontbinders.`, `Fungi and bacteria are decomposers.`]),
    k(1, [`Wat is ŉ voedselweb?`, `What is a food web?`], [`Baie voedselkettings wat aan mekaar gekoppel is`, `Many food chains linked together`], [[`ŉ Web wat ŉ spinnekop oor ŉ dam span`, `A web that a spider spins over a dam`], [`ŉ Lys van al die plante in ŉ gebied`, `A list of all the plants in an area`], [`ŉ Ketting met net twee skakels`, `A chain with only two links`]], [`Diere eet gewoonlik meer as een ding, so kettings kruis.`, `Animals usually eat more than one thing, so chains cross.`]),
    k(2, [`Watter organisme in ŉ dam is ŉ produsent?`, `Which organism in a dam is a producer?`], [`Alge`, `Algae`], [[`Paddavis`, `Tadpole`], [`Reier`, `Heron`], [`Libellelarwe`, `Dragonfly larva`]], [`Alge maak hul eie kos met sonlig.`, `Algae make their own food using sunlight.`]),
    k(2, [`Watter een is ŉ ontbinder?`, `Which one is a decomposer?`], [`ŉ Sampioen (swam)`, `A mushroom (fungus)`], [[`ŉ Sprinkaan wat blare eet`, `A grasshopper that eats leaves`], [`ŉ Arend wat ander diere vang`, `An eagle that catches other animals`], [`Gras`, `Grass`]], [`Swamme breek dooie materiaal af.`, `Fungi break down dead material.`]),
    k(2, [`Wat beskryf ŉ habitat die beste?`, `Which best describes a habitat?`], [`Die plek waar een soort organisme woon`, `The place where one kind of organism lives`], [[`Al die organismes plus alles nie-lewend in ŉ gebied`, `All the organisms plus everything non-living in an area`], [`ŉ Ketting van wie wie eet`, `A chain of who eats whom`], [`ŉ Groep ontbinders`, `A group of decomposers`]], [`Die habitat is die tuiste van een soort; die ekostelsel is die geheel.`, `The habitat is the home of one kind; the ecosystem is the whole.`]),
    k(2, [`ŉ Rooibok eet gras. Wat is die rooibok?`, `A springbok eats grass. What is the springbok?`], [`ŉ Herbivoor (plantvreter)`, `A herbivore (plant-eater)`], [[`ŉ Produsent wat sy eie kos maak`, `A producer that makes its own food`], [`ŉ Ontbinder`, `A decomposer`], [`ŉ Karnivoor`, `A carnivore`]], [`Dit eet net plante en is ŉ verbruiker.`, `It eats only plants and is a consumer.`]),
    k(2, [`Hoekom kan ŉ ekostelsel nie sonder produsente werk nie?`, `Why can an ecosystem not work without producers?`], [`Hulle maak die kos waarvan al die ander afhanklik is`, `They make the food on which all the others depend`], [[`Hulle jag die roofdiere en beskerm die plantvreters`, `They hunt the predators and protect the herbivores`], [`Hulle maak die water`, `They make the water`], [`Hulle breek dooie diere af`, `They break down dead animals`]], [`Die energie van die Son kom deur produsente in die stelsel in.`, `The Sun's energy enters the system through producers.`]),
    k(2, [`Watter een is ŉ ekostelsel?`, `Which one is an ecosystem?`], [`ŉ Rotspoel met sy seewier, mossels, voëls, seewater en klippe`, `A rock pool with its seaweed, mussels, birds, seawater and rocks`], [[`ŉ Enkele mossel`, `A single mussel`], [`ŉ Leeu`, `A lion`], [`Net die sonlig`, `Just the sunlight`]], [`Dit sluit lewende en nie-lewende dinge wat saamwerk in.`, `It includes living and non-living things that work together.`]),
    k(2, [`Wat is ŉ alleseter (omnivoor)?`, `What is an omnivore?`], [`ŉ Dier wat plante én diere eet`, `An animal that eats both plants and animals`], [[`ŉ Dier wat net plante eet, soos ŉ sebra`, `An animal that eats only plants, such as a zebra`], [`ŉ Plant wat diere eet`, `A plant that eats animals`], [`ŉ Dier wat net dooie goed eet`, `An animal that eats only dead things`]], [`Bobbejane en mense is alleseters.`, `Baboons and people are omnivores.`]),
    k(3, [`In die dam-voedselweb eet die reier visse én paddas. Hoekom is dit goed vir die reier?`, `In the dam food web the heron eats both fish and frogs. Why is this good for the heron?`], [`As een kos min raak, kan hy oorskakel na die ander`, `If one food becomes scarce, it can switch to the other`], [[`Dit maak die reier groter as die vis`, `It makes the heron bigger than the fish`], [`Dit beteken hy hoef nie te eet nie`, `It means he does not need to eat`], [`Dit maak hom ŉ produsent`, `It makes him a producer`]], [`Meer as een kos maak ŉ dier minder kwesbaar.`, `More than one food makes an animal less vulnerable.`]),
    k(3, [`In ŉ dam eet paddavisse alge, visse eet paddavisse en reiers eet visse. Watter ketting is korrek?`, `In a dam tadpoles eat algae, fish eat tadpoles and herons eat fish. Which chain is correct?`], [`alge → paddavis → vis → reier`, `algae → tadpole → fish → heron`], [[`reier → vis → paddavis → alge`, `heron → fish → tadpole → algae`], [`paddavis → alge → vis → reier`, `tadpole → algae → fish → heron`], [`alge → vis → paddavis → reier`, `algae → fish → tadpole → heron`]], [`Die pyle wys van die geëete na die eter.`, `The arrows point from the eaten to the eater.`]),
    k(3, [`Watter nie-lewende ding is die energiebron vir byna alle ekostelsels?`, `Which non-living thing is the energy source for almost all ecosystems?`], [`Sonlig`, `Sunlight`], [[`Grond, waar plante hul wortels het`, `Soil, where plants have their roots`], [`Wind, wat die lug beweeg`, `Wind, which moves the air`], [`Klippe`, `Rocks`]], [`Produsente gebruik sonlig om kos te maak.`, `Producers use sunlight to make food.`]),
    k(3, [`ŉ Sebra sterf in die veld en swamme en bakterieë breek dit af. Wat is die hoofvoordeel vir die ekostelsel?`, `A zebra dies in the veld and fungi and bacteria break it down. What is the main benefit to the ecosystem?`], [`Voedingstowwe kom terug in die grond vir plante`, `Nutrients return to the soil for plants`], [[`Die grond word kaal en plante kry minder water`, `The soil becomes bare and plants get less water`], [`Die son word warmer`, `The Sun becomes warmer`], [`Daar is minder gras`, `There is less grass`]], [`Plante gebruik die voedingstowwe weer.`, `Plants use the nutrients again.`]),
    k(3, [`Watter stelling oor ŉ voedselweb is korrek?`, `Which statement about a food web is correct?`], [`Die kettings oorvleuel omdat baie diere meer as een ding eet`, `The chains overlap because many animals eat more than one thing`], [[`Dit het net een produsent en een verbruiker`, `It has just one producer and one consumer`], [`Pyle wys na die dier wat geëet word`, `Arrows point to the animal that is eaten`], [`Dit bevat net roofdiere`, `It contains only predators`]], [`Dit is net wat ŉ web is: gekoppelde kettings.`, `That is just what a web is: linked chains.`]),
    k(3, [`ŉ Bosvark eet wortels, vrugte en klein diere. Hy is ŉ...`, `A bushpig eats roots, fruit and small animals. It is an...`], [`alleseter (omnivoor)`, `omnivore`], [[`herbivoor`, `herbivore`], [`karnivoor`, `carnivore`], [`ontbinder`, `decomposer`]], [`Hy eet beide plante en diere.`, `It eats both plants and animals.`]),
    k(4, [`In die dam eet die reier visse en paddas; paddas eet insekte. Al die paddas sterf. Wat is die waarskynlikste gevolg?`, `In the dam the heron eats fish and frogs; frogs eat insects. All the frogs die. What is the most likely result?`], [`Die reier eet meer visse, so die vissetal kan daal`, `The heron eats more fish, so the fish numbers could fall`], [[`Die reier sterf dadelik`, `The heron dies at once`], [`Die visse word meer, want hulle word nie meer geëet nie`, `The fish increase, because they are no longer eaten`], [`Niks verander nie`, `Nothing changes`]], [`Die reier val terug op sy ander kos, die visse.`, `The heron falls back on its other food, the fish.`]),
    k(4, [`ŉ Sprinkaanplaag eet byna al die gras in ŉ gebied. Wat is die beste voorspelling?`, `A locust plague eats almost all the grass in an area. What is the best prediction?`], [`Ander gras-eters, soos rooibokke, kry min kos en die roofdiere later ook`, `Other grass-eaters, such as springbok, get little food and the predators do later too`], [[`Die rooibokke sal meer kos hê`, `The springbok will have more food`], [`Net die sprinkane word beïnvloed`, `Only the locusts are affected`], [`Die grond word vrugbaarder dadelik`, `The soil becomes more fertile at once`]], [`Minder produsente beteken minder kos op elke volgende vlak.`, `Fewer producers mean less food at every next level.`]),
    k(4, [`Ekostelsel A het drie soorte plante en baie gekoppelde kettings. Ekostelsel B het net een plantsoort. ŉ Siekte maak daardie een plantsoort dood. Watter ekostelsel sal waarskynlik meer ly?`, `Ecosystem A has three kinds of plants and many linked chains. Ecosystem B has only one kind of plant. A disease kills that one kind of plant. Which ecosystem is likely to suffer more?`], [`B, want al die kos kom van een plantsoort`, `B, because all the food comes from one kind of plant`], [[`A, want dit het meer plante`, `A, because it has more plants`], [`Albei ewe veel`, `Both the same`], [`Nie een nie, want diere maak hul eie kos`, `Neither, because animals make their own food`]], [`Meer soorte beteken dat diere kan oorskakel; B het geen keuse nie.`, `More kinds mean animals can switch; B has no choice.`]),
    k(4, [`Waterhiasint bedek ŉ hele dam. Hoekom is dit sleg vir die voedselweb onder die water?`, `Water hyacinth covers a whole dam. Why is this bad for the food web under the water?`], [`Dit hou lig van die alge af, so die produsente sterf`, `It keeps light from the algae, so the producers die`], [[`Dit eet al die visse`, `It eats all the fish`], [`Dit maak die water warmer as ŉ woestyn`, `It makes the water hotter than a desert`], [`Dit voeg te veel suurstof by`, `It adds too much oxygen`]], [`Sonder alge verloor die hele web sy kosbron.`, `Without algae the whole web loses its food source.`]),
    k(4, [`Al die visarende word van ŉ dam verwyder. Wat gebeur eers waarskynlik met die vissetal?`, `All the fish eagles are removed from a dam. What most likely happens to the number of fish at first?`], [`Dit neem toe`, `It increases`], [[`Dit neem dadelik af`, `It decreases at once`], [`Dit bly presies dieselfde`, `It stays exactly the same`], [`Al die visse verdwyn`, `All the fish disappear`]], [`Minder roofdiere beteken minder visse wat geëet word.`, `Fewer predators mean fewer fish eaten.`]),
    k(5, [`Wetenskaplikes verwyder alle swamme en bakterieë uit ŉ bosvloer. Wat is die waarskynlikste gevolg oor jare?`, `Scientists remove all fungi and bacteria from a forest floor. What is the most likely result over the years?`], [`Dooie blare en diere hoop op, en die plante kry min voedingstowwe`, `Dead leaves and animals pile up, and the plants get few nutrients`], [[`Die plante groei vinniger`, `The plants grow faster`], [`Die bos word skoner`, `The forest becomes cleaner`], [`Die diere kry meer kos`, `The animals get more food`]], [`Sonder ontbinders bly voedingstowwe in dooie materiaal vasgevang.`, `Without decomposers nutrients stay locked in dead material.`]),
    k(5, [`ŉ Opname in ŉ vleiland tel 500 insekte, 40 paddas en 4 slange. Hoekom is dit waarskynlik dat die getalle so afneem?`, `A survey in a wetland counts 500 insects, 40 frogs and 4 snakes. Why do the numbers probably fall like this?`], [`By elke stap gaan energie verlore, so elke vlak kan minder diere onderhou`, `Energy is lost at every step, so each level can support fewer animals`], [[`Slange is klein`, `Snakes are small`], [`Insekte eet paddas`, `Insects eat frogs`], [`Die getalle is aldag toevallig`, `The numbers are always a coincidence`]], [`Minder energie bereik elke volgende vlak.`, `Less energy reaches each next level.`]),
    k(5, [`Op ŉ rotskus is mossels oral toe ŉ soort seester, wat mossels eet, verwyder is. Wat dui dit aan?`, `On a rocky shore mussels covered everything after a kind of starfish that eats mussels was removed. What does this suggest?`], [`Die seester het die mossels se getalle in toom gehou; een roofdier verwyder kan die balans verander`, `The starfish kept the mussel numbers in check; removing one predator can change the balance`], [[`Seesters maak mossels groot`, `Starfish make mussels grow`], [`Mossels groei net sonder diere`, `Mussels only grow without animals`], [`Seesters is produsente`, `Starfish are producers`]], [`Ook roofdiere speel ŉ rol in die balans van ŉ ekostelsel.`, `Predators too play a part in the balance of an ecosystem.`]),
  ],
};

// ───────────────────────── Unit 26: microbes and decomposers ─────────────────────────

const COMPOST = `
<rect width="400" height="300" fill="#e3f4fb"/>
<rect y="100" width="400" height="200" fill="#c8a47a"/>
<rect y="100" width="400" height="52" fill="#b98f55"/>
<rect y="152" width="400" height="50" fill="#8d6a46"/>
<rect y="202" width="400" height="48" fill="#5b3f2a"/>
<rect y="250" width="400" height="50" fill="#d6b98f"/>
<path d="M0 100 H400" stroke="#333" stroke-width="2"/>
<g fill="#8fbf55" stroke="#333" stroke-width="1.5"><path d="M30 108 q12 -14 24 0 q-12 8 -24 0Z"/><path d="M120 112 q14 -12 26 2 q-14 8 -26 -2Z"/><path d="M200 106 q12 -14 26 -2 q-10 10 -26 2Z"/><path d="M270 112 q10 -14 24 -4 q-10 10 -24 4Z"/></g>
<g fill="#c9822f" stroke="#333" stroke-width="1.5"><path d="M70 126 q14 -10 26 2 q-14 8 -26 -2Z"/><path d="M160 130 q12 -12 24 0 q-12 10 -24 0Z"/><path d="M240 134 q14 -10 26 2 q-12 10 -26 -2Z"/><path d="M330 128 q12 -12 24 0 q-10 10 -24 0Z"/></g>
<g stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M100 160 q20 12 40 4 q20 -10 40 6"/><path d="M120 168 q10 14 24 10M160 166 q8 -14 24 -10M60 176 q22 -8 40 6 q14 8 30 0"/><path d="M290 160 q18 10 34 2M300 170 q14 12 30 6"/></g>
<g fill="#b8a2e8" stroke="#333" stroke-width="1"><circle cx="90" cy="215" r="3"/><circle cx="104" cy="225" r="3"/><circle cx="125" cy="212" r="3"/><circle cx="145" cy="228" r="3"/><circle cx="170" cy="216" r="3"/><circle cx="196" cy="232" r="3"/><circle cx="115" cy="238" r="3"/><circle cx="160" cy="241" r="3"/></g>
<path d="M230 180 q14 -18 28 0 q14 18 28 0 q10 -14 22 -2" fill="none" stroke="#f0a0b0" stroke-width="9" stroke-linecap="round"/>
<path d="M230 180 q14 -18 28 0 q14 18 28 0 q10 -14 22 -2" fill="none" stroke="#d97a90" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 5"/>
<g stroke="#333" stroke-width="2" stroke-linejoin="round"><path d="M322 100 V70 q0 -6 8 -6 q8 0 8 6 V100Z" fill="#fff"/><path d="M308 72 Q330 36 354 72Z" fill="#d9534f"/></g>
<g fill="#fff"><circle cx="322" cy="62" r="3"/><circle cx="336" cy="56" r="3"/></g>
<g stroke="#2f7d32" stroke-width="4" fill="none" stroke-linecap="round"><path d="M40 100 V70"/></g>
<g fill="#5fbf63" stroke="#333" stroke-width="1.5"><ellipse cx="30" cy="68" rx="12" ry="6"/><ellipse cx="50" cy="66" rx="12" ry="6"/></g>
<g stroke="#e8d3a8" stroke-width="2" fill="none" stroke-linecap="round"><path d="M40 100 Q38 140 22 170M40 100 Q44 150 62 190M40 100 V160"/></g>
<g stroke="#333" stroke-width="2" fill="#a66a3a"><rect x="206" y="88" width="62" height="14" rx="7"/></g>
`;

const U26: Unit = {
  id: 'body-microbes',
  title: B('Kieme, mikrobes en ontbinders', 'Germs, microbes and decomposers'),
  blurb: B('Piepklein lewendes: sommige maak ons siek, ander maak ons brood en brei die aarde skoon.', 'Tiny living things: some make us ill, others make our bread and clean up the earth.'),
  pic: 'microbe',
  ages: ['6-8', '9-11'],
  pages: [
    {
      title: B('Klein, maar lewend', 'Tiny, but alive'),
      text: B(
        `Mikro-organismes, of mikrobes, is lewende dinge wat so klein is dat jy ŉ mikroskoop nodig het om hulle te sien. Bakterieë, gis en skimmel (swamme) is voorbeelde.\n\nHulle is lewendig: hulle eet, groei en plant voort. Skimmel is nie ŉ plant nie, want dit kan nie self kos maak nie; dit kry kos van dit waarop dit groei.\n\nGerm is die woord vir ŉ mikrobe wat siekte kan veroorsaak.`,
        `Micro-organisms, or microbes, are living things so small that you need a microscope to see them. Bacteria, yeast and mould (fungi) are examples.\n\nThey are alive: they feed, grow and reproduce. Mould is not a plant, because it cannot make its own food; it gets food from what it grows on.\n\n"Germ" is the word for a microbe that can cause disease.`,
      ),
      pic: 'microscope',
      fun: B('In goeie toestande kan sommige bakterieë elke 20 minute in twee verdeel.', 'In good conditions some bacteria can divide into two every 20 minutes.'),
    },
    {
      title: B('Behulpsame mikrobes', 'Helpful microbes'),
      text: B(
        `Baie mikrobes help ons:\n\n- Gis eet suiker in warm, soet water en maak koolstofdioksied-borrels. Die borrels laat brooddeeg rys.\n- Sekere bakterieë verander die suiker in melk in suur. Dit maak maas en jogurt dik en suur.\n- Penisillien, ŉ geneesmiddel teen bakteriële siektes, kom van ŉ skimmel.\n- Bakterieë in ons derms help ons kos verteer.\n\nOntbinders is ook mikrobes wat help.`,
        `Many microbes help us:\n\n- Yeast eats sugar in warm, sweet water and makes bubbles of carbon dioxide. The bubbles make bread dough rise.\n- Certain bacteria turn the sugar in milk into acid. This makes maas and yoghurt thick and sour.\n- Penicillin, a medicine against bacterial diseases, comes from a mould.\n- Bacteria in our gut help us digest food.\n\nDecomposers are also microbes that help.`,
      ),
      pic: 'bread',
    },
    {
      title: B('Ontbinders aan die werk', 'Decomposers at work'),
      text: B(
        `Wanneer ŉ blaar of dier doodgaan, begin ontbinders dit afbreek. Swamme (hul dun draadjies) en bakterieë verteer dooie materiaal. Erdwurms en kewers breek dit eers in kleiner stukkies.\n\nDie voedingstowwe gaan terug in die grond, waar nuwe plante dit opneem. Dit is hoe ŉ kompoeshoop werk: dit word warm in die middel omdat die mikrobes druk besig is.`,
        `When a leaf or an animal dies, decomposers begin to break it down. Fungi (with their fine threads) and bacteria digest dead material. Earthworms and beetles first break it into smaller pieces.\n\nThe nutrients go back into the soil, where new plants take them up. This is how a compost heap works: it gets warm in the middle because the microbes are busy.`,
      ),
      diagram: {
        svg: COMPOST,
        parts: [
          { id: 'litter', x: 150, y: 120, name: B('Blaarstrooisel', 'Leaf litter'), info: B('Vars gevalle blare. Hier begin die afbreek.', 'Freshly fallen leaves. The breaking down starts here.') },
          { id: 'mushroom', x: 330, y: 68, name: B('Sampioen', 'Mushroom'), info: B('Die vrugliggaam van ŉ swam. Die res van die swam is draadjies onder die grond.', 'The fruiting body of a fungus. The rest of the fungus is threads under the ground.') },
          { id: 'hyphae', x: 150, y: 170, name: B('Swamdraadjies', 'Fungal threads'), info: B('Verteer dooie blare en groei daardeur.', 'Digest dead leaves and grow through them.') },
          { id: 'worm', x: 258, y: 188, name: B('Erdwurm', 'Earthworm'), info: B('Eet dooie blare en grond en maak kleiner stukkies en ryk kompos.', 'Eats dead leaves and soil and makes smaller pieces and rich compost.') },
          { id: 'bacteria', x: 125, y: 222, name: B('Bakterieë', 'Bacteria'), info: B('Piepklein ontbinders. Daar is miljoene in ŉ gram kompos.', 'Tiny decomposers. There are millions in a gram of compost.') },
          { id: 'humus', x: 250, y: 228, name: B('Kompos (humus)', 'Compost (humus)'), info: B('Donker, ryk grond vol voedingstowwe vir plante.', 'Dark, rich soil full of nutrients for plants.') },
          { id: 'seedling', x: 40, y: 82, name: B('Saailing', 'Seedling'), info: B('Neem die voedingstowwe wat ontbinders vrygestel het, met sy wortels op.', 'Takes up with its roots the nutrients the decomposers released.') },
        ],
      },
    },
    {
      title: B('Skadelike kieme en skoon water', 'Harmful germs and clean water'),
      text: B(
        `Party mikrobes veroorsaak siektes. Vuil water kan kieme bevat wat diarree en cholera veroorsaak. Skimmel bederf kos.\n\nOns keer dit so:\n\n- Was jou hande met seep ná die toilet en voor eet.\n- Kook water, of laat ŉ helder plastiekbottel ses uur in die son staan.\n- Hou kos koud (kiem groei stadiger), gedroog (biltong) of gaar.\n\nMikrobes het water en warmte nodig; sonder water hou kos lank.`,
        `Some microbes cause diseases. Dirty water can contain germs that cause diarrhoea and cholera. Mould spoils food.\n\nWe stop this like this:\n\n- Wash your hands with soap after the toilet and before eating.\n- Boil water, or leave a clear plastic bottle in the sun for six hours.\n- Keep food cold (germs grow more slowly), dried (biltong) or cooked.\n\nMicrobes need water and warmth; without water food keeps for a long time.`,
      ),
      pic: 'soap',
    },
  ],
  asks: [
    k(1, [`Is bakterieë lewend?`, `Are bacteria alive?`], [`Ja, hulle eet, groei en plant voort`, `Yes, they feed, grow and reproduce`], [[`Nee, hulle is te klein om lewend te wees`, `No, they are too small to be alive`], [`Net sommige is lewend op Sondae`, `Only some are alive on Sundays`], [`Nee, net plante en diere is lewend`, `No, only plants and animals are alive`]], [`Grootte maak nie saak nie; hulle doen die lewensprosesse.`, `Size does not matter; they carry out the life processes.`]),
    k(1, [`Wat het jy nodig om bakterieë te sien?`, `What do you need to see bacteria?`], [`ŉ Mikroskoop`, `A microscope`], [[`ŉ Verkyker`, `Binoculars`], [`ŉ Maatglas`, `A measuring cylinder`], [`ŉ Termometer`, `A thermometer`]], [`Hulle is te klein vir die blote oog.`, `They are too small for the naked eye.`]),
    k(1, [`Wat doen gis in brooddeeg?`, `What does yeast do in bread dough?`], [`Dit maak gasborrels wat die deeg laat rys`, `It makes gas bubbles that make the dough rise`], [[`Dit maak die brood soet`, `It makes the bread sweet`], [`Dit verf die deeg wit`, `It turns the dough white`], [`Dit maak die deeg koud`, `It makes the dough cold`]], [`Gis maak koolstofdioksied.`, `Yeast makes carbon dioxide.`]),
    k(1, [`Wat is skimmel?`, `What is mould?`], [`ŉ Swam wat op kos groei`, `A fungus that grows on food`], [[`ŉ Klein plantjie wat in die grond groei`, `A tiny plant that grows in the soil`], [`ŉ Soort stof`, `A kind of dust`], [`ŉ Klein insek`, `A tiny insect`]], [`Skimmel is ŉ swam en lewend.`, `Mould is a fungus and is alive.`]),
    k(2, [`Watter een is ŉ nuttige gebruik van mikrobes?`, `Which one is a useful way microbes are used?`], [`Jogurt maak`, `Making yoghurt`], [[`Diarree veroorsaak`, `Causing diarrhoea`], [`Brood laat skimmel`, `Making bread go mouldy`], [`Tandbederf veroorsaak`, `Causing tooth decay`]], [`Bakterieë verander melk in jogurt.`, `Bacteria turn milk into yoghurt.`]),
    k(2, [`In watter toestande groei gis vinnig?`, `In which conditions does yeast grow fast?`], [`Warm, soet water`, `Warm, sweet water`], [[`Koue, soutwater`, `Cold, salty water`], [`Droë sand`, `Dry sand`], [`Kokende water`, `Boiling water`]], [`Gis het warmte en suiker nodig.`, `Yeast needs warmth and sugar.`]),
    k(2, [`Watter organismes is die belangrikste ontbinders?`, `Which organisms are the main decomposers?`], [`Swamme en bakterieë`, `Fungi and bacteria`], [[`Sprinkane en bye`, `Grasshoppers and bees`], [`Leeus en arende`, `Lions and eagles`], [`Gras en bome`, `Grass and trees`]], [`Hulle verteer dooie materiaal.`, `They digest dead material.`]),
    k(2, [`Hoekom was ons ons hande met seep ná die toilet?`, `Why do we wash our hands with soap after the toilet?`], [`Om kieme te verwyder wat ons siek kan maak`, `To remove germs that could make us ill`], [[`Om die water te spaar`, `To save the water`], [`Om hande groter te maak`, `To make hands bigger`], [`Om bakterieë te kweek`, `To grow bacteria`]], [`Kieme is te klein om te sien, selfs op skoon-lyk hande.`, `Germs are too small to see, even on clean-looking hands.`]),
    k(2, [`Penisillien kom van...`, `Penicillin comes from...`], [`ŉ skimmel`, `a mould`], [[`ŉ plant se wortel`, `a plant's root`], [`ŉ erdwurm`, `an earthworm`], [`seewater`, `seawater`]], [`ŉ Skimmel maak penisillien, wat bakterieë doodmaak.`, `A mould makes penicillin, which kills bacteria.`]),
    k(2, [`Wat kan kieme in vuil water veroorsaak?`, `What can germs in dirty water cause?`], [`Diarree en cholera`, `Diarrhoea and cholera`], [[`Sterker bene en gesonder tande`, `Stronger bones and healthier teeth`], [`Beter sig`, `Better eyesight`], [`Vinniger groei`, `Faster growth`]], [`Dit is waterdraende siektes.`, `These are waterborne diseases.`]),
    k(3, [`Hoekom skimmel brood vinniger in ŉ warm, klam plek as in die yskas?`, `Why does bread go mouldy faster in a warm, damp place than in the fridge?`], [`Mikrobes groei die beste warm en nat; koue maak hulle stadiger`, `Microbes grow best when warm and wet; cold slows them down`], [[`Brood hou van warmte`, `Bread likes warmth`], [`Die yskas maak die brood droog en hard`, `The fridge makes the bread dry and hard`], [`Skimmel kan net in die donker bestaan`, `Mould can only exist in the dark`]], [`Warmte en vog help mikrobes groei.`, `Warmth and moisture help microbes grow.`]),
    k(3, [`Dooie blare op die bosvloer is binne maande weg. Wat het gebeur?`, `Dead leaves on the forest floor are gone within months. What happened?`], [`Ontbinders het hulle afgebreek en voedingstowwe in die grond gegee`, `Decomposers broke them down and gave nutrients to the soil`], [[`Die wind het almal weggewaai`, `The wind blew them all away`], [`Hulle het in gras verander`, `They turned into grass`], [`Hulle het verdamp`, `They evaporated`]], [`Swamme en bakterieë verteer die blare.`, `Fungi and bacteria digest the leaves.`]),
    k(3, [`Wat sal water NIE veilig maak om te drink nie?`, `What will NOT make water safe to drink?`], [`Dit oornag in ŉ koppie laat staan`, `Leaving it in a cup overnight`], [[`Dit kook`, `Boiling it`], [`ŉ Helder bottel ses uur in die son laat staan`, `Leaving a clear bottle in the sun for six hours`], [`Dit met ŉ regte filter skoon maak`, `Cleaning it with a proper filter`]], [`Staan laat nie kieme doodgaan nie.`, `Standing does not kill germs.`]),
    k(3, [`Hoekom hou ŉ yskas kos langer vars?`, `Why does a fridge keep food fresh for longer?`], [`Koue maak die groei van mikrobes stadiger`, `Cold slows the growth of microbes`], [[`Dit maak al die mikrobes dadelik dood`, `It kills all microbes at once`], [`Dit laat die kos beweeg`, `It makes the food move`], [`Dit voeg lig by`, `It adds light`]], [`Mikrobes het warmte nodig vir vinnige groei.`, `Microbes need warmth to grow fast.`]),
    k(3, [`Hoekom is ontbinders belangrik vir plante?`, `Why are decomposers important for plants?`], [`Hulle gee voedingstowwe terug aan die grond`, `They return nutrients to the soil`], [[`Hulle maak sonlig`, `They make sunlight`], [`Hulle eet die plante se wortels`, `They eat the plants' roots`], [`Hulle hou die water uit die grond`, `They keep water out of the soil`]], [`Plante neem hierdie voedingstowwe weer op.`, `Plants take up these nutrients again.`]),
    k(3, [`Hoekom word vars melk jogurt wanneer sekere bakterieë daarby gevoeg word?`, `Why does fresh milk become yoghurt when certain bacteria are added?`], [`Die bakterieë verander die suiker in die melk in suur, wat dit dik en suur maak`, `The bacteria turn the sugar in the milk into acid, which makes it thick and sour`], [[`Die bakterieë voeg water by`, `The bacteria add water`], [`Die bakterieë maak die melk warm`, `The bacteria warm the milk`], [`Die bakterieë verwyder die kleur`, `The bacteria remove the colour`]], [`Die suur verdik die melk.`, `The acid thickens the milk.`]),
    k(4, [`Drie snye brood: A nat in ŉ warm kas, B nat in die yskas, C droog in ŉ warm kas. Watter een sal eerste skimmel?`, `Three slices of bread: A damp in a warm cupboard, B damp in the fridge, C dry in a warm cupboard. Which will go mouldy first?`], [`A: warm en nat`, `A: warm and damp`], [[`B: koud en nat`, `B: cold and damp`], [`C: warm en droog`, `C: warm and dry`], [`Almal ewe vinnig`, `All equally fast`]], [`Mikrobes het warmte en water nodig; A het albei.`, `Microbes need warmth and water; A has both.`]),
    k(4, [`Hoekom word die middel van ŉ kompoeshoop warm?`, `Why does the middle of a compost heap get warm?`], [`Die mikrobes gee hitte af terwyl hulle die dooie materiaal verteer`, `The microbes give off heat as they digest the dead material`], [[`Die son skyn deur die hoop`, `The Sun shines through the heap`], [`Die grond onder is warm`, `The soil underneath is warm`], [`Erdwurms maak vuur`, `Earthworms make fire`]], [`Mikrobes wat kos verteer, stel energie as hitte vry.`, `Microbes digesting food release energy as heat.`]),
    k(4, [`Watter is die beste manier om water uit ŉ vuil rivier in die veld veilig te maak?`, `Which is the best way to make water from a dirty river safe in the veld?`], [`Dit ten minste ŉ paar minute kook`, `Boil it for at least a few minutes`], [[`Dit deur ŉ skoon lap gooi om die vuil uit te sif`, `Pour it through a clean cloth to strain out the dirt`], [`Dit ŉ ruk laat staan`, `Let it stand for a while`], [`ŉ Lepel suiker byvoeg`, `Add a spoon of sugar`]], [`ŉ Lap haal modder uit, nie kieme nie; kook maak hulle dood.`, `A cloth removes mud, not germs; boiling kills them.`]),
    k(4, [`Hoekom hou biltong weke lank sonder ŉ yskas?`, `Why does biltong keep for weeks without a fridge?`], [`Dit is gedroog, en mikrobes het water nodig om te groei`, `It is dried, and microbes need water to grow`], [[`Dit is koud`, `It is cold`], [`Dit het geen suiker nie, so niks groei`, `It has no sugar, so nothing grows`], [`Vleis bederf nooit`, `Meat never goes off`]], [`Sonder water kan mikrobes nie groei nie.`, `Without water microbes cannot grow.`]),
    k(4, [`ŉ Bottel het gis, suiker en water met ŉ ballon oor die opening. Watter bottel se ballon is ná 30 minute die grootste?`, `A bottle has yeast, sugar and water with a balloon over the opening. Which bottle's balloon is biggest after 30 minutes?`], [`Warm water met suiker`, `Warm water with sugar`], [[`Warm water sonder suiker`, `Warm water without sugar`], [`Koue water met suiker`, `Cold water with sugar`], [`Kokende water met suiker`, `Boiling water with sugar`]], [`Gis het suiker en warmte nodig; kokende water maak dit dood.`, `Yeast needs sugar and warmth; boiling water kills it.`]),
    k(5, [`Na ŉ vloed kry baie kinders in ŉ dorp diarree. Watter twee dinge sal dit die meeste verminder?`, `After a flood many children in a town get diarrhoea. Which two things would reduce it most?`], [`Drinkwater kook of behandel, en hande met seep was`, `Boiling or treating drinking water, and washing hands with soap`], [[`Meer sout eet en minder slaap`, `Eating more salt and sleeping less`], [`Net warm klere dra`, `Only wearing warm clothes`], [`Meer koeldrank drink`, `Drinking more cool drink`]], [`Dit keer kieme dat hulle in die mond kom.`, `It stops germs getting into the mouth.`]),
    k(5, [`ŉ Bakterie verdeel elke 20 minute in twee. Hoeveel bakterieë het jy ná 2 uur uit een, as geeneen doodgaan nie?`, `A bacterium divides into two every 20 minutes. How many bacteria do you have after 2 hours, starting from one, if none die?`], [`64`, `64`], [[`6`, `6`], [`12`, `12`], [`36`, `36`]], [`2 uur = 6 verdelings: 2, 4, 8, 16, 32, 64.`, `2 hours = 6 divisions: 2, 4, 8, 16, 32, 64.`]),
    k(5, [`ŉ Wetenskaplike sê skimmel is nie ŉ plant nie. Wat is die beste rede?`, `A scientist says mould is not a plant. What is the best reason?`], [`Dit kan nie self kos maak nie en kry kos van dit waarop dit groei`, `It cannot make its own food and gets food from what it grows on`], [[`Dit is te klein`, `It is too small`], [`Dit het geen kleur nie`, `It has no colour`], [`Dit groei net in die donker`, `It grows only in the dark`]], [`Plante maak kos met fotosintese; skimmel nie.`, `Plants make food by photosynthesis; mould does not.`]),
  ],
};

// ───────────────────────── Unit 27: threats and conservation ─────────────────────────

const LANDSCAPE = `
<rect width="200" height="300" fill="#dff1fb"/>
<rect x="200" width="200" height="300" fill="#d3d6d8"/>
<rect y="140" width="200" height="160" fill="#a4d675"/>
<rect x="200" y="140" width="200" height="160" fill="#c9ab7c"/>
<rect y="248" width="200" height="38" fill="#7cc4ee"/>
<rect x="200" y="248" width="200" height="38" fill="#8a6a45"/>
<g stroke="#333" stroke-width="2"><rect x="32" y="118" width="12" height="40" fill="#8a5a2b"/><circle cx="38" cy="104" r="30" fill="#4cae4f"/><rect x="94" y="126" width="12" height="36" fill="#8a5a2b"/><circle cx="100" cy="112" r="26" fill="#5fbf63"/><rect x="152" y="120" width="12" height="40" fill="#8a5a2b"/><circle cx="158" cy="106" r="28" fill="#4cae4f"/></g>
<g stroke="#333" stroke-width="2" fill="#d99a52"><ellipse cx="70" cy="214" rx="22" ry="11"/><rect x="52" y="220" width="5" height="18"/><rect x="62" y="222" width="5" height="16"/><rect x="82" y="222" width="5" height="16"/><rect x="90" y="220" width="5" height="18"/><path d="M88 206 L100 188 L106 192 L96 210Z"/></g>
<g stroke="#333" stroke-width="2"><rect x="238" y="170" width="16" height="12" fill="#a97b4a"/><rect x="238" y="170" width="16" height="4" fill="#e0c08a"/><rect x="278" y="186" width="16" height="12" fill="#a97b4a"/><rect x="278" y="186" width="16" height="4" fill="#e0c08a"/><rect x="226" y="212" width="16" height="12" fill="#a97b4a"/><rect x="226" y="212" width="16" height="4" fill="#e0c08a"/></g>
<path d="M300 150 q10 30 -4 60 q14 14 4 36" fill="none" stroke="#a07b4d" stroke-width="5" stroke-linecap="round"/>
<g stroke="#333" stroke-width="2"><rect x="318" y="96" width="62" height="54" fill="#9aa3ad"/><rect x="326" y="62" width="12" height="36" fill="#7a838d"/><rect x="352" y="72" width="12" height="26" fill="#7a838d"/></g>
<g fill="#8c8f93" opacity="0.9"><circle cx="334" cy="52" r="9"/><circle cx="346" cy="40" r="11"/><circle cx="362" cy="30" r="12"/><circle cx="358" cy="62" r="8"/></g>
<g stroke="#333" stroke-width="1.5"><rect x="232" y="258" width="18" height="12" rx="3" fill="#e8e8e8"/><rect x="278" y="266" width="12" height="16" rx="3" fill="#4aa3df"/><rect x="330" y="260" width="20" height="10" rx="3" fill="#f4c542"/><rect x="368" y="268" width="16" height="12" rx="3" fill="#e8e8e8"/></g>
<path d="M200 0 V300" stroke="#333" stroke-width="3" stroke-dasharray="8 6"/>
`;

const U27: Unit = {
  id: 'body-conservation',
  title: B('Bedreigings en bewaring', 'Threats and conservation'),
  blurb: B('Hoekom verdwyn diere en plante, en hoe kan ons hulle red?', 'Why are animals and plants disappearing, and how can we save them?'),
  pic: 'rhinoceros',
  ages: ['6-8', '9-11'],
  pages: [
    {
      title: B('Wat bedreig die natuur?', 'What threatens nature?'),
      text: B(
        `Suid-Afrika het ŉ ryk verskeidenheid plante en diere, maar baie word bedreig:\n\n- Verlies van habitat: bos, grasveld of vleiland word skoongemaak vir plase, huise of myne. Dit neem die diere se kos, water en skuiling. ŉ Vleiland werk soos ŉ spons en suiwer water, so as dit verdwyn, vloei reën vinnig weg en verskaf dit minder skoon water.\n- Besoedeling van lug, water en grond.\n- Oorjag en stropery: dis onwettig om diere te doodmaak.\n- Uitheemse indringerplante.`,
        `South Africa has a rich variety of plants and animals, but many are threatened:\n\n- Loss of habitat: forest, grassland or wetland is cleared for farms, houses or mines. This takes away animals' food, water and shelter. A wetland works like a sponge and cleans water, so when it disappears, rain runs off fast and there is less clean water.\n- Pollution of air, water and soil.\n- Over-hunting and poaching: killing animals illegally.\n- Alien invasive plants.`,
      ),
      diagram: {
        svg: LANDSCAPE,
        parts: [
          { id: 'forest', x: 100, y: 112, name: B('Gesonde bos', 'Healthy forest'), info: B('Bome gee skuiling, kos en skoon lug, en hou die grond vas.', 'Trees give shelter, food and clean air, and hold the soil in place.') },
          { id: 'animal', x: 70, y: 214, name: B('Wilde diere', 'Wild animals'), info: B('Diere vind kos, water en skuiling in ŉ gesonde habitat.', 'Animals find food, water and shelter in a healthy habitat.') },
          { id: 'clean', x: 100, y: 268, name: B('Skoon rivier', 'Clean river'), info: B('Skoon water vir diere, plante en mense.', 'Clean water for animals, plants and people.') },
          { id: 'stumps', x: 246, y: 176, name: B('Stompe', 'Stumps'), info: B('Die bos is afgekap. Sonder wortels word die grond weggespoel.', 'The forest has been cut down. Without roots the soil is washed away.') },
          { id: 'gully', x: 300, y: 180, name: B('Erosiegeut', 'Erosion gully'), info: B('Reën grawe ŉ diep geut in kaal grond.', 'Rain digs a deep gully in bare soil.') },
          { id: 'factory', x: 345, y: 125, name: B('Fabriek met rook', 'Factory with smoke'), info: B('Rook en afval besoedel lug en water.', 'Smoke and waste pollute air and water.') },
          { id: 'dirty', x: 305, y: 268, name: B('Besoedelde rivier', 'Polluted river'), info: B('Modder en rommel in die water: diere en plante kan nie oorleef nie.', 'Mud and litter in the water: animals and plants cannot survive.') },
        ],
      },
    },
    {
      title: B('Uitheemse indringers', 'Alien invaders'),
      text: B(
        `ŉ Uitheemse plant kom van ŉ ander land af. As dit in ons land versprei en inheemse plante verdring, is dit ŉ indringer. Inheemse plante kom van nature hier voor, soos die koningsprotea.\n\nWaterhiasint bedek damme en keer dat lig by die water uitkom. Port Jackson-wattel (van Australië) verdring fynbos. In hul tuisland het hulle natuurlike vyande wat hulle in toom hou; hier het hulle dit nie, so hulle versprei vinnig.\n\nDie program Werk vir Water verwyder hierdie plante.`,
        `An alien plant comes from another country. If it spreads in our country and crowds out indigenous plants, it is an invader. Indigenous plants occur here naturally, like the king protea.\n\nWater hyacinth covers dams and stops light from reaching the water. Port Jackson willow (from Australia) crowds out fynbos. In their home country they have natural enemies that keep them in check; here they do not, so they spread fast.\n\nThe Working for Water programme removes these plants.`,
      ),
      pic: 'leafy-green',
    },
    {
      title: B('Bedreigde spesies', 'Endangered species'),
      text: B(
        `ŉ Spesie is bedreig as dit gevaar loop om uit te sterf. Uitgesterf beteken dat die laaste een dood is en die spesie vir altyd weg is. Die laaste kwagga het in 1883 in ŉ dieretuin gesterf.\n\nVoorbeelde van bedreigde diere in Suid-Afrika: renosters (gestroop vir hul horings), tsjenkke of ietermagôs (vir hul skubbe) en Kaapse aasvoëls (vergiftig of teen kraglyne vasgevlieg). Die Rooi Lys van die IUCN hou rekord van hoe groot die gevaar is.`,
        `A species is endangered if it is in danger of dying out. Extinct means that the last one has died and the species is gone for ever. The last quagga died in a zoo in 1883.\n\nExamples of endangered animals in South Africa: rhinos (poached for their horns), pangolins (for their scales) and Cape vultures (poisoned or flying into power lines). The IUCN Red List keeps a record of how great the danger is.`,
      ),
      pic: 'rhinoceros',
      fun: B('Die witrenoster het omstreeks 1900 tot minder as 100 gekrimp, en het daarna weer in duisende toegeneem danksy beskerming.', 'The white rhino shrank to fewer than 100 around 1900, and then grew back to thousands thanks to protection.'),
    },
    {
      title: B('Bewaring werk', 'Conservation works'),
      text: B(
        `Bewaring beteken om die natuur te beskerm. Dit kan gedoen word deur:\n\n- Nasionale parke en reservate (Kruger, Tafelberg) waar habitat beskerm word.\n- Veldwagters wat stropers keer, en wette teen handel in diereprodukte.\n- Teelprogramme en Werk vir Water.\n- Toerisme: toeriste wat betaal om diere te sien, gee mense werk en maak lewende diere meer werd as dooie.\n\nDit is makliker om ŉ habitat te beskerm as om ŉ spesie te red wat al amper weg is.`,
        `Conservation means protecting nature. It can be done by:\n\n- National parks and reserves (Kruger, Table Mountain) where habitat is protected.\n- Rangers who stop poachers, and laws against trading in animal products.\n- Breeding programmes and Working for Water.\n- Tourism: tourists who pay to see animals give people jobs and make living animals worth more than dead ones.\n\nIt is easier to protect a habitat than to save a species that is almost gone.`,
      ),
      pic: 'national-park',
    },
    {
      title: B('Wat kan jy doen?', 'What can you do?'),
      text: B(
        `Almal kan help:\n\n- Verminder, hergebruik en herwin (recycle): minder afval beteken minder besoedeling.\n- Gooi nooit rommel in riviere of op die grond nie.\n- Spaar water en elektrisiteit.\n- Plant inheemse plante in jou tuin; dit voed voëls en insekte.\n- Koop nie produkte van bedreigde diere nie, en meld stropery.\n- Leer ander.\n\nKlein dade, deur baie mense gedoen, maak ŉ groot verskil.`,
        `Everyone can help:\n\n- Reduce, reuse and recycle: less waste means less pollution.\n- Never throw litter into rivers or on the ground.\n- Save water and electricity.\n- Plant indigenous plants in your garden; they feed birds and insects.\n- Do not buy products from endangered animals, and report poaching.\n- Teach others.\n\nSmall deeds done by many people make a big difference.`,
      ),
      pic: 'recycling-symbol',
    },
  ],
  asks: [
    k(1, [`Watter een is ŉ bedreiging vir ekostelsels?`, `Which one is a threat to ecosystems?`], [`Afval in ŉ rivier gooi`, `Dumping waste in a river`], [[`Inheemse bome plant`, `Planting indigenous trees`], [`ŉ Nasionale park`, `A national park`], [`Herwinning`, `Recycling`]], [`Besoedeling maak habitats vuil en skadelik.`, `Pollution makes habitats dirty and harmful.`]),
    k(1, [`Wat beteken bedreig?`, `What does endangered mean?`], [`In gevaar om uit te sterf`, `In danger of dying out`], [[`Baie sterk en volop`, `Very strong and plentiful`], [`Net in dieretuine te vind`, `Found only in zoos`], [`Reeds heeltemal uitgesterf`, `Already completely extinct`]], [`ŉ Bedreigde spesie is steeds lewend, maar in gevaar.`, `An endangered species is still alive, but in danger.`]),
    k(1, [`Wat beteken uitgesterf?`, `What does extinct mean?`], [`Die laaste een is dood en die spesie is vir altyd weg`, `The last one has died and the species is gone for ever`], [[`Daar is nog min oor`, `Only a few are left`], [`Dit woon in ŉ ander land`, `It lives in another country`], [`Dit slaap vir die winter`, `It sleeps through the winter`]], [`Die kwagga is ŉ voorbeeld.`, `The quagga is an example.`]),
    k(1, [`Watter plant is ŉ uitheemse indringer in Suid-Afrika?`, `Which plant is an alien invader in South Africa?`], [`Waterhiasint`, `Water hyacinth`], [[`Koningsprotea van die fynbos`, `King protea of the fynbos`], [`Kremetartboom`, `Baobab`], [`Maroela`, `Marula`]], [`Waterhiasint kom van Suid-Amerika af; die ander is inheems.`, `Water hyacinth comes from South America; the others are indigenous.`]),
    k(2, [`Wat is stropery?`, `What is poaching?`], [`Onwettige jag of doodmaak van wilde diere`, `Illegally hunting or killing wild animals`], [[`Die voer van wilde diere deur toeriste in ŉ park`, `The feeding of wild animals by tourists in a park`], [`Teel van diere in ŉ dieretuin`, `Breeding animals in a zoo`], [`Foto's van diere neem`, `Taking photographs of animals`]], [`Stropers maak diere dood vir byvoorbeeld hul horings.`, `Poachers kill animals for example for their horns.`]),
    k(2, [`Hoekom is dit sleg vir diere as bosveld vir ŉ nuwe dorp skoongemaak word?`, `Why is it bad for animals when bushveld is cleared for a new town?`], [`Hulle verloor kos, water en skuiling`, `They lose food, water and shelter`], [[`Hulle kry te veel kos en word te vet`, `They get too much food and grow too fat`], [`Hulle leer huise bou`, `They learn to build houses`], [`Die lug word skoner`, `The air becomes cleaner`]], [`Dit heet verlies van habitat.`, `This is called loss of habitat.`]),
    k(2, [`Wat help om renosters te beskerm?`, `What helps to protect rhinos?`], [`Veldwagters wat stropers keer`, `Rangers who stop poachers`], [[`Die horings te verkoop`, `Selling the horns`], [`Meer paaie deur hul habitat`, `More roads through their habitat`], [`Hulle in tuine te hou`, `Keeping them in gardens`]], [`Stropery is die grootste bedreiging vir renosters.`, `Poaching is the biggest threat to rhinos.`]),
    k(2, [`Wat beteken inheems?`, `What does indigenous mean?`], [`Kom van nature in die gebied of land voor`, `Occurs naturally in the area or country`], [[`Kom van oorsee af en versprei vinnig in tuine`, `Comes from overseas and spreads quickly in gardens`], [`Is gevaarlik`, `Is dangerous`], [`Groei net in tuine`, `Grows only in gardens`]], [`Inheemse plante hoort hier.`, `Indigenous plants belong here.`]),
    k(2, [`Watter aksie help die omgewing?`, `Which action helps the environment?`], [`Herwin van glas en papier`, `Recycling glass and paper`], [[`Rommel op die grond gooi`, `Throwing litter on the ground`], [`Water laat loop`, `Leaving water running`], [`Plastiekassies in die rivier gooi`, `Throwing plastic bags into the river`]], [`Herwinning verminder afval en besoedeling.`, `Recycling reduces waste and pollution.`]),
    k(2, [`Hoekom is waterhiasint skadelik?`, `Why is water hyacinth harmful?`], [`Dit bedek die water en keer dat lig die plante en alge onder bereik`, `It covers the water and stops light from reaching the plants and algae below`], [[`Dit eet visse`, `It eats fish`], [`Dit maak die water warm soos tee`, `It makes the water hot like tea`], [`Dit voeg te veel suurstof by`, `It adds too much oxygen`]], [`Sonder lig sterf die produsente en die web ly.`, `Without light the producers die and the web suffers.`]),
    k(3, [`Hoekom versprei uitheemse plante dikwels vinnig in ŉ nuwe land?`, `Why do alien plants often spread fast in a new country?`], [`Hulle het geen natuurlike vyande wat hulle in toom hou nie`, `They have no natural enemies keeping them in check`], [[`Hulle is altyd sterker en groei vinniger as enige inheemse plant`, `They are always stronger and grow faster than any indigenous plant`], [`Mense plant hulle nie`, `People do not plant them`], [`Hulle groei sonder water`, `They grow without water`]], [`Hul vyande (insekte en siektes) bly in hul tuisland.`, `Their enemies (insects and diseases) stay in their home country.`]),
    k(3, [`Plastiekassies versper ŉ stroompie. Wat is die beste oplossing?`, `Plastic bags are blocking a stream. What is the best solution?`], [`Opruim, rommelbakke voorsien en mense leer om te herwin`, `Clean up, provide bins and teach people to recycle`], [[`Die sakke met ŉ laag modder bedek sodat niemand dit sien nie`, `Cover the bags with a layer of mud so that nobody can see them`], [`Meer sakke bykry`, `Add more bags`], [`Die stroompie toemaak`, `Fill in the stream`]], [`Skoonmaak en voorkoming saam los die probleem op.`, `Cleaning up and prevention together solve the problem.`]),
    k(3, [`Die witrenoster het van minder as 100 tot duisende toegeneem. Wat wys dit?`, `The white rhino grew from fewer than 100 to thousands. What does this show?`], [`Beskerming en teelprogramme kan ŉ spesie red`, `Protection and breeding programmes can save a species`], [[`Bewaring is sinloos`, `Conservation is pointless`], [`Renosters kan self nie uitsterf nie`, `Rhinos cannot become extinct`], [`Net kleiner diere kan gered word`, `Only smaller animals can be saved`]], [`Dit is ŉ hoopvolle voorbeeld van bewaring.`, `It is a hopeful example of conservation.`]),
    k(3, [`Olie versmeer ŉ pikkewyn se vere. Hoekom is dit gevaarlik?`, `Oil smears a penguin's feathers. Why is this dangerous?`], [`Die vere kan nie meer waterdig wees of warm hou nie`, `The feathers can no longer stay waterproof or keep it warm`], [[`Die olie maak die pikkewyn te mooi`, `The oil makes the penguin too pretty`], [`Die olie gee die pikkewyn energie`, `The oil gives the penguin energy`], [`Die pikkewyn kan nie meer sien nie`, `The penguin can no longer see`]], [`Olie klou aan vere, sodat die pikkewyn koud word en nie kan swem nie.`, `Oil sticks to feathers, so the penguin gets cold and cannot swim.`]),
    k(3, [`Mense haal elke jaar meer perlemoen uit die see as wat daar by groei. Wat sal gebeur?`, `People take more abalone out of the sea each year than grows back. What will happen?`], [`Die getal sal krimp en die spesie kan verdwyn`, `The number will shrink and the species may disappear`], [[`Die getal sal groei`, `The number will grow`], [`Niks sal gebeur nie`, `Nothing will happen`], [`Die perlemoen word groter`, `The abalone will grow bigger`]], [`Oorgebruik voer tot uitsterwing.`, `Over-harvesting leads to extinction.`]),
    k(3, [`Wat is ŉ gevolg as ŉ vleiland drooggemaak word?`, `What is a result of draining a wetland?`], [`Voëls en ander diere verloor hul tuiste en minder water word gesuiwer`, `Birds and other animals lose their home and less water is cleaned`], [[`Die rivier word skoner`, `The river becomes cleaner`], [`Daar is meer diere`, `There are more animals`], [`Die grond word nat`, `The soil gets wetter`]], [`ŉ Vleiland is ŉ habitat en ŉ waterfilter.`, `A wetland is a habitat and a water filter.`]),
    k(4, [`Hoekom verwyder Werk vir Water indringerbome soos wattels langs riviere?`, `Why does Working for Water remove invader trees such as wattles along rivers?`], [`Hulle gebruik baie water, verdring inheemse plante en verminder die rivier se vloei`, `They use a lot of water, crowd out indigenous plants and reduce the river's flow`], [[`Hulle is te mooi`, `They are too pretty`], [`Hulle gee geen skaduwee nie`, `They give no shade`], [`Hulle maak die rivier te vol`, `They make the river too full`]], [`Meer water en meer plek vir inheemse plante is die doel.`, `More water and more room for indigenous plants is the aim.`]),
    k(4, [`ŉ Boer maak alle bos tot by die rivieroewer skoon. Wat gebeur waarskynlik by swaar reën?`, `A farmer clears all the bush right up to the river bank. What probably happens in heavy rain?`], [`Die grond word in die rivier gespoel, wat dit modderig maak`, `Soil is washed into the river, making it muddy`], [[`Die rivier word helderder`, `The river becomes clearer`], [`Die bome groei weer onmiddellik`, `The trees grow back at once`], [`Die grond word sterker`, `The soil becomes stronger`]], [`Wortels hou grond vas; sonder hulle vind erosie plaas.`, `Roots hold soil; without them erosion happens.`]),
    k(4, [`Kaapse aasvoëls sterf nadat hulle karkasse eet wat vergiftig is om jakkalse dood te maak. Watter aksie help die meeste?`, `Cape vultures die after eating carcasses that were poisoned to kill jackals. Which action helps most?`], [`Die gebruik van gif stop en boere leer`, `Stop the use of poison and educate farmers`], [[`Die aasvoëls in dieretuine hou waar hulle veilig is`, `Keep the vultures in zoos where they are safe`], [`Meer karkasse met gif neerlê`, `Put out more poisoned carcasses`], [`Die aasvoëls se vlerke sny`, `Clip the vultures' wings`]], [`Die oorsaak van die probleem moet verwyder word.`, `The cause of the problem must be removed.`]),
    k(4, [`ŉ Reservaat tel ŉ spesie: 120 diere, 80, 45 en 20 oor 30 jaar. Wat is die beste gevolgtrekking?`, `A reserve counts a species: 120 animals, 80, 45 and 20 over 30 years. What is the best conclusion?`], [`Die getal daal vinnig; daar is dringend aksie nodig`, `The number is falling fast; action is urgently needed`], [[`Die spesie is veilig`, `The species is safe`], [`Die spesie neem toe`, `The species is increasing`], [`Die tellings is nutteloos`, `The counts are useless`]], [`120 → 80 → 45 → 20 is ŉ duidelike daling.`, `120 → 80 → 45 → 20 is a clear fall.`]),
    k(4, [`ŉ Fabriek stort afval in ŉ rivier. Vis sterf en reiers het minder kos. Wat wys dit?`, `A factory dumps waste in a river. Fish die and herons have less food. What does this show?`], [`Besoedeling kan deur die voedselketting versprei`, `Pollution can spread through the food chain`], [[`Reiers eet nie vis nie`, `Herons do not eat fish`], [`Besoedeling raak net die water en nie die diere nie`, `Pollution affects only the water and not the animals`], [`Fabrieke maak voedsel`, `Factories make food`]], [`Dit raak almal wat van die rivier afhanklik is.`, `It affects everything that depends on the river.`]),
    k(5, [`Hoekom kan toerisme help om wildlewe te beskerm?`, `Why can tourism help to protect wildlife?`], [`Dit gee mense inkomste uit lewende diere, so diere is meer werd lewend as dood`, `It gives people income from living animals, so animals are worth more alive than dead`], [[`Toeriste voer die diere`, `Tourists feed the animals`], [`Toeriste het diere nodig om kos te hê`, `Tourists need animals for food`], [`Toerisme maak nooit skade nie`, `Tourism never does harm`]], [`Toegangsgelde betaal ook vir veldwagters en gee gemeenskappe werk.`, `Entrance fees also pay for rangers and give communities jobs.`]),
    k(5, [`Wat is op die lang termyn beter vir ŉ spesie: sy habitat beskerm of net ŉ paar diere in ŉ dieretuin hou?`, `What is better for a species in the long term: protecting its habitat or only keeping a few animals in a zoo?`], [`Sy habitat beskerm, want dit red ook die ander plante en diere waarvan dit afhang`, `Protecting its habitat, because that also saves the other plants and animals it depends on`], [[`ŉ Dieretuin, want daar is geen siektes`, `A zoo, because there are no diseases`], [`Albei is ewe goed`, `Both are equally good`], [`Niks, want diere pas aan`, `Nothing, because animals adapt`]], [`ŉ Spesie leef in ŉ ekostelsel.`, `A species lives in an ecosystem.`]),
    k(5, [`ŉ Vleiland word vir huise opgevul. Wat gebeur waarskynlik stroomaf by swaar reën?`, `A wetland is filled in for houses. What probably happens downstream in heavy rain?`], [`Meer vloede, want die spons wat water vasgehou het, is weg`, `More floods, because the sponge that held water is gone`], [[`Minder vloede`, `Fewer floods`], [`Die water word skoner`, `The water gets cleaner`], [`Die reën word minder`, `The rain gets less`]], [`Vleilande vertraag water en suiwer dit.`, `Wetlands slow water down and clean it.`]),
  ],
};

// ───────────────────────── Unit 28: adaptations ─────────────────────────

const DESERT = `
<rect width="400" height="300" fill="#fde9c4"/>
<circle cx="340" cy="48" r="26" fill="#ffb02e" stroke="#333" stroke-width="2"/>
<g stroke="#f08a00" stroke-width="3" stroke-linecap="round"><path d="M340 8v12M340 76v12M300 48h12M368 48h12M312 20l8 8M360 68l8 8M368 20l-8 8M320 68l-8 8"/></g>
<path d="M0 190 Q100 170 200 160 Q300 170 400 192 V300 H0Z" fill="#f2d49b" stroke="#333" stroke-width="2"/>
<rect y="218" width="400" height="82" fill="#e4be7f"/>
<path d="M0 218 H400" stroke="#333" stroke-width="2" stroke-dasharray="6 5"/>
<g stroke="#333" stroke-width="2.5"><rect x="62" y="96" width="38" height="112" rx="19" fill="#7fc97a"/><rect x="38" y="124" width="26" height="14" rx="7" fill="#7fc97a"/><rect x="38" y="124" width="14" height="40" rx="7" fill="#7fc97a"/><rect x="98" y="136" width="30" height="14" rx="7" fill="#7fc97a"/><rect x="114" y="110" width="14" height="40" rx="7" fill="#7fc97a"/></g>
<g stroke="#2f7d32" stroke-width="2" fill="none"><path d="M81 100 V206M72 104 V204M90 104 V204"/></g>
<g stroke="#333" stroke-width="1.5" stroke-linecap="round"><path d="M64 120l-6 -3M64 150l-6 -3M64 180l-6 -3M98 120l6 -3M98 160l6 -3M98 190l6 -3M120 118l5 -4M44 130l-5 -3"/></g>
<g fill="#ff7aa8" stroke="#333" stroke-width="1.5"><circle cx="81" cy="96" r="7"/></g>
<g stroke="#8a5a2b" stroke-width="3" fill="none" stroke-linecap="round"><path d="M81 208 Q60 224 10 232"/><path d="M81 208 Q110 224 160 234"/><path d="M81 208 Q70 236 60 262"/></g>
<g stroke="#8a5a2b" stroke-width="2" fill="none" stroke-linecap="round"><path d="M45 227 L30 250M120 223 L132 246"/></g>
<path d="M268 178 Q280 200 296 228" fill="none" stroke="#7a5a35" stroke-width="12" stroke-linecap="round"/>
<ellipse cx="318" cy="250" rx="52" ry="28" fill="#8a6a45" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2"><ellipse cx="318" cy="254" rx="16" ry="14" fill="#d9b27a"/><circle cx="318" cy="236" r="9" fill="#d9b27a"/></g>
<g fill="#333"><circle cx="314" cy="234" r="1.8"/><circle cx="322" cy="234" r="1.8"/></g>
<g transform="rotate(-18 200 168)"><ellipse cx="200" cy="166" rx="13" ry="8" fill="#4a4a4a" stroke="#333" stroke-width="1.5"/><path d="M188 166l-9 -6M188 168l-9 3M212 166l8 -6M212 168l8 3" stroke="#333" stroke-width="2" stroke-linecap="round"/><g fill="#7cc4ee" stroke="#333" stroke-width="1"><circle cx="196" cy="162" r="2.5"/><circle cx="203" cy="160" r="2.5"/><circle cx="209" cy="163" r="2.5"/></g></g>
<g fill="#cfe9f7" opacity="0.8"><circle cx="160" cy="112" r="5"/><circle cx="196" cy="100" r="7"/><circle cx="232" cy="120" r="5"/><circle cx="212" cy="134" r="4"/></g>
`;

const U28: Unit = {
  id: 'body-adaptations',
  title: B('Aanpassings', 'Adaptations'),
  blurb: B('Hoe oorleef ŉ plant of dier in ŉ woestyn, in die ys of in die nag?', 'How does a plant or animal survive in a desert, in the ice or in the night?'),
  pic: 'camel',
  ages: ['6-8', '9-11'],
  pages: [
    {
      title: B('Gebou pas by werk', 'Structure fits function'),
      text: B(
        `ŉ Aanpassing is ŉ kenmerk van ŉ plant of dier se liggaam of gedrag wat help om in sy habitat te leef. Elke deel het ŉ werk, en die vorm pas by die werk.\n\nŉ Voël met ŉ lang, dun, geboë snawel drink nektar uit lang blomme (die suikerbekkie). ŉ Voël met ŉ sterk haaksnawel en skerp kloue skeur vleis (die visarend). ŉ Reier se lang bene laat hom in vlak water staan. Ons kyk na die kenmerk en vra: wat is die werk daarvan?`,
        `An adaptation is a feature of a plant's or animal's body or behaviour that helps it live in its habitat. Every part has a job, and its shape fits the job.\n\nA bird with a long, thin, curved beak sips nectar from long flowers (the sunbird). A bird with a strong hooked beak and sharp claws tears meat (the fish eagle). A heron's long legs let it stand in shallow water. We look at the feature and ask: what is its job?`,
      ),
      pic: 'eagle',
    },
    {
      title: B('Oorleef in die woestyn', 'Surviving in the desert'),
      text: B(
        `In die woestyn is dit warm en droog, en reën is skaars. Plante soos vetplante en kaktusse bêre water in dik stamme of blare, het ŉ dik, wasagtige vel wat water inhou, en het wye, vlak wortels wat reën vinnig opvang. Doring beskerm hulle teen diere.\n\nDiere gebruik ander truuks: hulle grawe gate (meerkatte) of kom snags uit (nagdiere), en hulle het groot ore om hitte af te gee (die bakoorjakkals). ŉ Kameel se bult is vet, nie water nie.`,
        `In the desert it is hot and dry, and rain is rare. Plants such as succulents and cacti store water in thick stems or leaves, have a thick waxy skin that holds in water, and have wide, shallow roots that catch rain quickly. Spines protect them from animals.\n\nAnimals use other tricks: they dig burrows (meerkats) or come out at night (nocturnal animals), and they have large ears to give off heat (the bat-eared fox). A camel's hump is fat, not water.`,
      ),
      diagram: {
        svg: DESERT,
        parts: [
          { id: 'sun', x: 340, y: 48, name: B('Brandende son', 'Scorching sun'), info: B('Dit is warm en droog. Alles hier moet hitte en watertekort hanteer.', 'It is hot and dry. Everything here has to cope with heat and lack of water.') },
          { id: 'stem', x: 81, y: 150, name: B('Dik stam', 'Thick stem'), info: B('Bêre water in sy sponsagtige weefsel vir droë tye.', 'Stores water in its spongy tissue for dry times.') },
          { id: 'spines', x: 64, y: 120, name: B('Dorings', 'Spines'), info: B('Beskerm teen diere wat die plant se water wil drink of eet.', 'Protect against animals that want to drink or eat the plant\'s water.') },
          { id: 'roots', x: 40, y: 230, name: B('Vlak, wye wortels', 'Shallow, wide roots'), info: B('Versprei naby die oppervlak sodat selfs ŉ kort bui vinnig opgesuig word.', 'Spread close to the surface so even a short shower is soaked up fast.') },
          { id: 'burrow', x: 280, y: 200, name: B('Gat', 'Burrow'), info: B('Dit is koeler onder die grond, so diere ontsnap uit die hitte en roofdiere.', 'It is cooler underground, so animals escape the heat and predators.') },
          { id: 'meerkat', x: 318, y: 252, name: B('Meerkat', 'Meerkat'), info: B('Skuil in sy gat teen die hitte van die dag.', 'Shelters in its burrow from the heat of the day.') },
          { id: 'beetle', x: 200, y: 168, name: B('Namibkewer', 'Namib beetle'), info: B('Staan met sy kop na onder op ŉ duin as mis inwaai. Druppels vorm op sy rug en rol na sy mond.', 'Stands head-down on a dune when fog blows in. Droplets form on its back and roll to its mouth.') },
        ],
      },
    },
    {
      title: B('Koue en kamoeflering', 'Cold and camouflage'),
      text: B(
        `Poolbere het dik pels en ŉ dik vetlaag om warm te bly, klein ore om min hitte te verloor, en wit pels wat hulle teen die sneeu wegsteek. Hierdie wegsteek-kleure heet kamoeflering.\n\nKamoeflering werk ook in warm plekke: ŉ luiperd se kolle lyk soos ligkolle onder bome, ŉ leeu se goudbruin kleur pas by droë gras, en ŉ kameleon se kleur pas by sy omgewing. ŉ Staafinsek lyk soos ŉ takkie.`,
        `Polar bears have thick fur and a thick layer of fat to keep warm, small ears so that they lose little heat, and white fur that hides them against the snow. Colours that hide an animal like this are called camouflage.\n\nCamouflage works in hot places too: a leopard's spots look like patches of light under trees, a lion's golden-brown colour matches dry grass, and a chameleon's colour matches its surroundings. A stick insect looks like a twig.`,
      ),
      pic: 'polar-bear',
    },
    {
      title: B('Gedrag as aanpassing', 'Behaviour as an adaptation'),
      text: B(
        `Aanpassings is nie net liggaamsdele nie; dit kan ook gedrag wees:\n\n- Trek (migrasie): wildebeeste volg die reën om vars gras te vind.\n- Nagdiere soos die erdvark en nagapie slaap snags nie. Hulle het groot oë om in swak lig te sien.\n- Saad kan jare lank in droë grond lê en eers ontkiem ná goeie reën, soos die Namakwaland-madeliefies.\n\nSulke gedrag help die dier of plant om te oorleef wanneer toestande moeilik is.`,
        `Adaptations are not only body parts; they can also be behaviour:\n\n- Migration: wildebeest follow the rain to find fresh grass.\n- Nocturnal animals such as the aardvark and the bushbaby are active at night. They have large eyes to see in dim light.\n- Seeds can lie for years in dry soil and only germinate after good rain, like the Namaqualand daisies.\n\nSuch behaviour helps the animal or plant survive when conditions are hard.`,
      ),
      pic: 'owl',
    },
    {
      title: B('Hoe kom aanpassings tot stand?', 'How do adaptations arise?'),
      text: B(
        `ŉ Dier kies nie om ŉ aanpassing te kry nie. Individue verskil effens van mekaar. Diegene met ŉ kenmerk wat in hul omgewing help, oorleef eerder en kry meer kleintjies, en die kleintjies erf die kenmerk. Oor baie geslagte word dit algemeen.\n\nDaarom het ŉ poolbeer wit pels en ŉ gemsbok nie: elk pas by sy eie habitat. Dieselfde kenmerk wat een dier help, kan ŉ ander skade doen. ŉ Poolbeer in die Namib sou oorverhit.`,
        `An animal does not choose to get an adaptation. Individuals differ slightly from one another. Those with a feature that helps in their surroundings are more likely to survive and have young, and the young inherit the feature. Over many generations it becomes common.\n\nThis is why a polar bear has white fur and a gemsbok does not: each fits its own habitat. The same feature that helps one animal can harm another. A polar bear in the Namib would overheat.`,
      ),
      pic: 'dna',
      fun: B('Hierdie idee, natuurlike seleksie, is deur Charles Darwin en Alfred Russel Wallace voorgestel.', 'This idea, natural selection, was proposed by Charles Darwin and Alfred Russel Wallace.'),
    },
  ],
  asks: [
    k(1, [`Wat is ŉ aanpassing?`, `What is an adaptation?`], [`ŉ Kenmerk wat help om in ŉ habitat te oorleef`, `A feature that helps survival in a habitat`], [[`ŉ Siekte`, `A disease`], [`ŉ Soort kos`, `A kind of food`], [`ŉ Verandering wat net een dier kies`, `A change that only one animal chooses`]], [`Aanpassings help plante en diere om te oorleef.`, `Adaptations help plants and animals to survive.`]),
    k(1, [`Hoekom bêre ŉ kaktus water in sy dik stam?`, `Why does a cactus store water in its thick stem?`], [`Reën is skaars in sy woestynhabitat`, `Rain is rare in its desert habitat`], [[`Om soos ŉ boom hoog te kan groei`, `So that it can grow tall like a tree`], [`Om vere te hê`, `To have feathers`], [`Om nat te bly in die reën`, `To stay wet in the rain`]], [`Die water hou hom lewend tot die volgende reën.`, `The water keeps it alive until the next rain.`]),
    k(1, [`Waarvoor dien ŉ poolbeer se dik pels en vetlaag?`, `What is a polar bear's thick fur and fat layer for?`], [`Om warm te bly`, `To keep warm`], [[`Om vinnig te hardloop`, `To run fast`], [`Om kos te vind`, `To find food`], [`Om groot te lyk`, `To look big`]], [`Hulle isoleer die liggaam teen koue.`, `They insulate the body against cold.`]),
    k(1, [`Wat is kamoeflering?`, `What is camouflage?`], [`Kleure of patrone wat ŉ dier teen sy omgewing wegsteek`, `Colours or patterns that hide an animal against its surroundings`], [[`ŉ Harde skild`, `A hard shell`], [`ŉ Harde geluid`, `A loud sound`], [`ŉ Giftige angel`, `A poisonous sting`]], [`Kamoeflering help ŉ dier om nie raakgesien te word nie.`, `Camouflage helps an animal not to be noticed.`]),
    k(2, [`ŉ Staafinsek lyk soos ŉ takkie. Hoekom help dit?`, `A stick insect looks like a twig. Why does this help?`], [`Roofdiere sien dit nie`, `Predators do not notice it`], [[`Dit kan daardeur vinniger vlieg`, `It can fly faster because of it`], [`Dit hou warm`, `It keeps warm`], [`Dit eet takkies`, `It eats twigs`]], [`Dit is kamoeflering.`, `It is camouflage.`]),
    k(2, [`ŉ Suikerbekkie se lang, dun, geboë snawel is die beste om...`, `A sunbird's long, thin, curved beak is best for...`], [`nektar uit lang blomme te drink`, `drinking nectar from long flowers`], [[`harde sade oop te kraak`, `cracking open hard seeds`], [`vis uit diep water te vang`, `catching fish from deep water`], [`vleis van die bene van ŉ dooie dier af te skeur`, `tearing meat off the bones of a dead animal`]], [`Die vorm pas by die werk.`, `The shape fits the job.`]),
    k(2, [`ŉ Voël het ŉ sterk haaksnawel en skerp kloue. Waarskynlik eet dit...`, `A bird has a strong hooked beak and sharp claws. It probably eats...`], [`vleis`, `meat`], [[`nektar`, `nectar`], [`klein sade`, `tiny seeds`], [`blare`, `leaves`]], [`Die haak en kloue vang en skeur prooi.`, `The hook and claws catch and tear prey.`]),
    k(2, [`Wat beteken nagdier?`, `What does nocturnal mean?`], [`Aktief snags`, `Active at night`], [[`Aktief in die winter`, `Active in winter`], [`Net in die water`, `Only in the water`], [`Slaap die hele jaar`, `Sleeps the whole year`]], [`Nagdiere soos die erdvark kom snags uit.`, `Nocturnal animals like the aardvark come out at night.`]),
    k(2, [`Wat help diere om in baie koue te oorleef?`, `What helps animals survive in great cold?`], [`Dik pels en ŉ vetlaag`, `Thick fur and a layer of fat`], [[`Dun vel sodat hitte kan ontsnap`, `Thin skin so that heat can escape`], [`Groot ore`, `Large ears`], [`Wit sand`, `White sand`]], [`Dit hou die liggaamshitte binne.`, `It keeps the body heat in.`]),
    k(2, [`Hoekom grawe baie woestyndiere gate?`, `Why do many desert animals dig burrows?`], [`Dit is koeler onder die grond en veilig teen roofdiere`, `It is cooler underground and safe from predators`], [[`Om water te maak`, `To make water`], [`Om te leer swem`, `To learn to swim`], [`Om die son te vang`, `To catch the Sun`]], [`Die gat bied skuiling.`, `The burrow gives shelter.`]),
    k(3, [`Wat bêre ŉ kameel se bult?`, `What does a camel's hump store?`], [`Vet as energievoorraad`, `Fat as an energy store`], [[`Water, wat hy in droë tye drink`, `Water, which he drinks in dry times`], [`Lug`, `Air`], [`Sand`, `Sand`]], [`Dit is ŉ populêre mite dat dit water bevat.`, `It is a popular myth that it holds water.`]),
    k(3, [`Hoekom het baie woestynplante wye, vlak wortels?`, `Why do many desert plants have wide, shallow roots?`], [`Hulle vang ŉ kort reënbui oor ŉ groot gebied vinnig op`, `They catch a short shower over a large area quickly`], [[`Om diep water te kry`, `To reach deep water`], [`Om ligter te wees`, `To be lighter`], [`Om koeler te bly`, `To stay cooler`]], [`Reën sak vinnig weg of verdamp.`, `Rain soaks away or evaporates quickly.`]),
    k(3, [`Hoekom het vetplante ŉ dik, wasagtige vel?`, `Why do succulents have a thick, waxy skin?`], [`Dit keer dat water verdamp`, `It stops water evaporating`], [[`Dit gee die plant sy mooi groen kleur`, `It gives the plant its pretty green colour`], [`Dit laat hulle vinniger groei`, `It makes them grow faster`], [`Dit hou reën uit`, `It keeps rain out`]], [`In droë gebiede is waterverlies gevaarlik.`, `In dry places water loss is dangerous.`]),
    k(3, [`Waarom is die wit pels van ŉ poolbeer nuttig?`, `Why is a polar bear's white fur useful?`], [`Dit kamoefleer hom teen sneeu sodat hy prooi kan besluip`, `It camouflages him against snow so he can sneak up on prey`], [[`Dit maak hom warmer as swart pels`, `It makes him warmer than black fur`], [`Dit maak hom vinniger`, `It makes him faster`], [`Dit hou sneeu uit`, `It keeps snow out`]], [`Wit pels is kamoeflering in die sneeu.`, `White fur is camouflage in the snow.`]),
    k(3, [`Watter een is ŉ gedragsaanpassing?`, `Which one is a behavioural adaptation?`], [`Wildebeeste wat die reën volg`, `Wildebeest following the rain`], [[`ŉ Dik pels wat die liggaam warm hou`, `A thick coat that keeps the body warm`], [`ŉ Lang snawel`, `A long beak`], [`Dorings`, `Spines`]], [`Gedrag is wat ŉ dier doen, nie wat sy liggaam het nie.`, `Behaviour is what an animal does, not what its body has.`]),
    k(3, [`Waarom het die bakoorjakkals groot ore?`, `Why does the bat-eared fox have large ears?`], [`Om hitte af te gee en insekte te hoor`, `To give off heat and to hear insects`], [[`Om te vlieg`, `To fly`], [`Om water te bêre`, `To store water`], [`Om warm te bly`, `To keep warm`]], [`Groot ore het ŉ groot oppervlak om hitte te verloor.`, `Large ears have a large surface for losing heat.`]),
    k(4, [`Hoekom het ŉ luiperd kolle, maar ŉ leeu is effe goudbruin?`, `Why does a leopard have spots, but a lion is plain golden-brown?`], [`Kolle pas by die ligkolle onder bome waar die luiperd jag, en die leeu se kleur pas by droë gras`, `Spots match the patches of light under trees where the leopard hunts, and the lion's colour matches dry grass`], [[`Luiperds is jonger`, `Leopards are younger`], [`Leeus is te groot vir kolle`, `Lions are too big for spots`], [`Kolle maak luiperds vinniger`, `Spots make leopards faster`]], [`Kamoeflering pas by elke habitat.`, `Camouflage fits each habitat.`]),
    k(4, [`ŉ Eiland het net lae, taai struike met klein blare en sterk wind. Watter plant oorleef waarskynlik die beste?`, `An island has only low, tough shrubs with small leaves and strong wind. Which plant would probably survive best?`], [`ŉ Lae, taai struik met klein blare`, `A low, tough shrub with small leaves`], [[`ŉ Hoë, dun boom met groot sagte blare`, `A tall, thin tree with large soft leaves`], [`ŉ Plant sonder wortels`, `A plant without roots`], [`ŉ Plant wat net in skaduwee groei`, `A plant that grows only in shade`]], [`Lae groei en klein blare weerstaan wind.`, `Low growth and small leaves stand up to wind.`]),
    k(4, [`In die Namib staan ŉ kewer kop-onder op ŉ duin as mis inwaai. Druppels rol na sy mond. Hoe help dit?`, `In the Namib a beetle stands head-down on a dune when fog blows in. Droplets roll to its mouth. How does this help?`], [`Dit kry drinkwater waar byna geen reën val nie`, `It gets drinking water where almost no rain falls`], [[`Dit maak hom koud`, `It makes it cold`], [`Dit verberg hom vir roofdiere`, `It hides it from predators`], [`Dit voed hom met vis`, `It feeds it with fish`]], [`Mis is ŉ waterbron in die woestyn.`, `Fog is a source of water in the desert.`]),
    k(4, [`Dier A het dik pels, vet, klein ore. Dier B het dun pels, groot ore, lang bene, sandkleur. Waar leef hulle waarskynlik?`, `Animal A has thick fur, fat, small ears. Animal B has thin fur, large ears, long legs, sandy colour. Where do they probably live?`], [`A in die koue, B in ŉ warm woestyn`, `A in the cold, B in a hot desert`], [[`A in ŉ warm woestyn, B in die koue`, `A in a hot desert, B in the cold`], [`Albei in die see`, `Both in the sea`], [`Albei in die koue`, `Both in the cold`]], [`Dik pels en klein ore hou hitte vas; groot ore gee hitte af.`, `Thick fur and small ears keep heat in; large ears give heat off.`]),
    k(4, [`Watter stel kenmerke pas die beste by ŉ klein dier wat snags insekte in ŉ warm woestyn jag?`, `Which set of features suits best a small animal that hunts insects at night in a hot desert?`], [`Groot ore en oë, ŉ gat om in te skuil, en ligte kleur`, `Large ears and eyes, a burrow to shelter in, and a pale colour`], [[`Dik wit pels en ŉ vetlaag`, `Thick white fur and a layer of fat`], [`Swemvoete en waterdigte vere`, `Webbed feet and waterproof feathers`], [`ŉ Harde dop en kort bene vir sneeu`, `A hard shell and short legs for snow`]], [`Dit gee hitte-skuiling, sig by nag en kamoeflering.`, `It gives shelter from heat, sight at night and camouflage.`]),
    k(5, [`ŉ Poolbeer word na die Namib verskuif. Wat gebeur waarskynlik?`, `A polar bear is moved to the Namib. What probably happens?`], [`Hy oorverhit, want sy dik pels en vet werk teen hitte`, `He overheats, because his thick fur and fat work against heat`], [[`Hy raak wit-sandkleur en voel tuis`, `He turns sandy and feels at home`], [`Hy groei dadelik dun pels`, `He immediately grows thin fur`], [`Niks, want aanpassings werk oral`, `Nothing, because adaptations work everywhere`]], [`ŉ Aanpassing hang van die habitat af.`, `An adaptation depends on the habitat.`]),
    k(5, [`Namakwaland-madeliefiesaad lê jare in droë grond en ontkiem eers ná goeie winterreën. Hoekom is dit nuttig?`, `Namaqualand daisy seeds lie for years in dry soil and germinate only after good winter rain. Why is this useful?`], [`Saailinge ontkiem net wanneer daar genoeg water is om te oorleef`, `Seedlings germinate only when there is enough water to survive`], [[`Die saad hou van droë grond`, `The seed likes dry soil`], [`Die plant hoef nooit water te hê nie`, `The plant never needs water`], [`Dit hou diere weg`, `It keeps animals away`]], [`Ontkiem in ŉ droë jaar sou die saailinge doodmaak.`, `Germinating in a dry year would kill the seedlings.`]),
    k(5, [`Watter stelling oor hoe aanpassings ontstaan, is korrek?`, `Which statement about how adaptations arise is correct?`], [`Individue met ŉ nuttige kenmerk oorleef eerder en kry meer kleintjies, sodat die kenmerk oor baie geslagte algemeen word`, `Individuals with a useful feature are more likely to survive and have young, so the feature becomes common over many generations`], [[`ŉ Dier kry die kenmerk wat hy nodig het gedurende sy lewe en gee dit aan sy kleintjies`, `An animal gets the feature it needs during its life and passes it on to its young`], [`Alle diere in ŉ habitat kry dieselfde kenmerk op dieselfde dag`, `All animals in a habitat get the same feature on the same day`], [`Diere kies self hul aanpassings`, `Animals choose their own adaptations`]], [`Dit is natuurlike seleksie: oor geslagte word nuttige kenmerke algemeen.`, `This is natural selection: over generations helpful features become common.`]),
  ],
};

export const UNITS_BODY4: Unit[] = [U22, U23, U24, U25, U26, U27, U28];
