// Deep course "body" (Life and living), units 14–21: living or not, plant parts, animal bodies, germination and
// growth, habitats, biodiversity, animals with and without bones, life cycles (CAPS Gr 4–5 Life and Living Things).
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

// ───────────────────────── Unit 14: living or not? ─────────────────────────

const SCENE_LIVING = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<circle cx="360" cy="40" r="22" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<rect x="0" y="180" width="400" height="120" fill="#cfe6a8" stroke="#333" stroke-width="2"/>
<rect x="64" y="150" width="12" height="40" fill="#a9794b" stroke="#333" stroke-width="2"/>
<g fill="#7cc576" stroke="#333" stroke-width="2"><circle cx="70" cy="125" r="30"/><circle cx="45" cy="148" r="22"/><circle cx="96" cy="148" r="22"/></g>
<rect x="150" y="205" width="10" height="20" fill="#f6efdc" stroke="#333" stroke-width="2"/>
<path d="M132 207 C132 180 178 180 178 207Z" fill="#e0805e" stroke="#333" stroke-width="2"/>
<g fill="#fff"><circle cx="146" cy="198" r="3"/><circle cx="162" cy="195" r="3"/></g>
<path d="M205 205 C208 178 250 176 256 202 C262 214 250 216 232 216 C214 216 202 214 205 205Z" fill="#b9b9c2" stroke="#333" stroke-width="2.5"/>
<path d="M222 190 l8 6 l-4 8" fill="none" stroke="#8b8b95" stroke-width="2"/>
<g stroke="#333" stroke-width="2"><rect x="305" y="172" width="64" height="11" rx="5" fill="#a9794b" transform="rotate(18 337 177)"/><rect x="305" y="172" width="64" height="11" rx="5" fill="#8d6238" transform="rotate(-18 337 177)"/></g>
<path d="M337 168 C318 150 332 134 336 120 C342 134 358 140 352 160 C350 168 344 170 337 168Z" fill="#ffb347" stroke="#333" stroke-width="2"/>
<path d="M337 166 C328 156 336 148 338 140 C344 148 348 156 343 164Z" fill="#ffe27a"/>
<rect x="88" y="244" width="76" height="22" rx="11" fill="#9c6b3f" stroke="#333" stroke-width="2.5"/>
<ellipse cx="88" cy="255" rx="8" ry="11" fill="#d9b98a" stroke="#333" stroke-width="2"/>
<path d="M105 251 h40M105 259 h30" stroke="#7a5230" stroke-width="2"/>
<path d="M230 248 C260 232 300 238 330 252 C360 266 392 258 400 262 L400 290 C350 294 300 286 255 284 C225 282 215 262 230 248Z" fill="#bfe2f5" stroke="#333" stroke-width="2.5"/>
<g fill="none" stroke="#7fb8dc" stroke-width="2"><path d="M262 262 q10 -6 20 0 q10 6 20 0"/><path d="M300 276 q10 -6 20 0 q10 6 20 0"/></g>`;

const U14: Unit = {
  id: 'body-living-or-not',
  title: B('Lewend of nie-lewend?', 'Living or not?'),
  blurb: B('Is ŉ droë boontjie lewendig? En is vuur?', 'Is a dry bean alive? And what about fire?'),
  pic: 'seedling',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Living and non-living things' }],
  pages: [
    {
      title: B('Die sewe lewensprosesse', 'The seven life processes'),
      text: B(
        'Plante en diere is lewende dinge. Lewende dinge kan al sewe lewensprosesse uitvoer:\n1. voeding (hulle kry kos)\n2. groei\n3. voortplanting (hulle kry kleintjies)\n4. asemhaling\n5. uitskeiding (hulle raak ongewenste afval kwyt)\n6. sintuie (hulle voel hul omgewing aan)\n7. beweging.\n\nPlante beweeg ook: ŉ blom draai na die lig.',
        'Plants and animals are living things. Living things can do all seven life processes:\n1. nutrition (they get food)\n2. growth\n3. reproduction (they make young ones)\n4. breathing\n5. excretion (they get rid of unwanted waste)\n6. senses (they notice their surroundings)\n7. movement.\n\nPlants move too: a flower turns towards the light.',
      ),
      pic: 'sunflower',
    },
    {
      title: B('Lewend, eens-lewend en nooit-lewend', 'Living, once-living and never alive'),
      text: B(
        'Ons kan alles in drie groepe sorteer. Lewende dinge doen tans al sewe prosesse, soos ŉ boom, ŉ bok of ŉ sampioen.\n\nEens-lewende dinge het gelewe en is nou dood, soos dooie hout of droë blare. Dinge wat van hulle gemaak is, soos ŉ leerskoen of ŉ houttafel, tel ook hier.\n\nNooit-lewende dinge het nooit gelewe nie, soos ŉ klip, sand of water. Hulle kan nie al sewe prosesse doen nie.',
        'We can sort everything into three groups. Living things do all seven processes right now, like a tree, a buck or a mushroom.\n\nOnce-living things lived and are now dead, like dead wood or dry leaves. Things made from them, like a leather shoe or a wooden table, belong here too.\n\nThings that were never alive, like a stone, sand or water, cannot do all seven processes.',
      ),
      pic: 'rock',
      fun: B('Die hout van ŉ houtlepel was eens deel van ŉ lewende boom!', 'The wood in a wooden spoon was once part of a living tree!'),
    },
    {
      title: B('Slapend, maar lewend', 'Resting, but alive'),
      text: B(
        'Sommige dinge lyk nie lewendig nie, maar hulle is. ŉ Droë boontjie, droë gis en ŉ bevrugte voëleier doen byna niks, en tog is hulle lewend. Hulle “slaap” net totdat die regte toestande kom.\n\nŉ Boontjie wil water en warmte hê. Gis word wakker in warm water met suiker en begin borrel. ŉ Bevrugte eier wat warm gehou word, kan ŉ kuiken word.',
        'Some things do not look alive, but they are. A dry bean, dry yeast and a fertilised bird’s egg do almost nothing, yet they are alive. They are just “sleeping” until the right conditions arrive.\n\nA bean wants water and warmth. Yeast wakes up in warm water with sugar and starts to bubble. A fertilised egg that is kept warm can become a chick.',
      ),
      pic: 'egg',
      fun: B('Die borreltjies in gis is die gas koolsuurgas wat die gis uitasem. Daarom rys brood!', 'The bubbles in yeast are carbon dioxide gas that the yeast gives off. That is why bread rises!'),
    },
    {
      title: B('Lastige gevalle: vuur, riviere en kieme', 'Tricky cases: fire, rivers and germs'),
      text: B(
        'Vuur beweeg, “eet” hout en word groter, en tog is dit nie lewend nie. Dit kan nie al sewe prosesse doen nie en is nie uit selle gebou nie. ŉ Rivier beweeg ook, maar doen niks anders nie.\n\nAan die ander kant is broodmuf en kieme (mikrobes) wel lewend. Hulle groei, kry kos en plant voort, maar hulle is dikwels te klein om met die blote oog te sien. Dit is hoekom ons ŉ mikroskoop gebruik.',
        'Fire moves, “eats” wood and grows bigger, yet it is not alive. It cannot do all seven processes and it is not built from cells. A river moves too, but does nothing else.\n\nOn the other hand, bread mould and germs (microbes) are alive. They grow, get food and reproduce, but are often too small to see with the naked eye. That is why we use a microscope.',
      ),
      pic: 'fire',
    },
    {
      title: B('Sorteer die toneel', 'Sort the scene'),
      text: B(
        'Kyk na hierdie toneel by ŉ kampplek. Tik op die kolletjies en besluit self: lewend, eens-lewend of nooit-lewend? Wat sou jy moes sien om seker te wees?',
        'Look at this scene at a campsite. Tap the dots and decide for yourself: living, once-living or never alive? What would you need to see to be sure?',
      ),
      diagram: {
        svg: SCENE_LIVING,
        parts: [
          { id: 'bush', x: 70, y: 125, name: B('Bos', 'Bush'), info: B('Lewend: dit groei, maak kos met sonlig, plant voort en reageer op lig.', 'Living: it grows, makes food using sunlight, reproduces and reacts to light.') },
          { id: 'mushroom', x: 155, y: 195, name: B('Sampioen', 'Mushroom'), info: B('Lewend: ŉ swam wat groei en spore maak om voort te plant.', 'Living: a fungus that grows and makes spores to reproduce.') },
          { id: 'rock', x: 230, y: 195, name: B('Klip', 'Rock'), info: B('Nooit-lewend: dit groei nie, kry geen kos nie en voel niks nie.', 'Never alive: it does not grow, get food or sense anything.') },
          { id: 'fire', x: 337, y: 145, name: B('Kampvuur', 'Campfire'), info: B('Nie lewend nie: dit beweeg en groei, maar kan nie al sewe prosesse doen nie.', 'Not alive: it moves and grows, but cannot do all seven processes.') },
          { id: 'log', x: 126, y: 255, name: B('Dooie stomp', 'Dead log'), info: B('Eens-lewend: dit was deel van ŉ lewende boom, maar doen nie meer die prosesse nie.', 'Once-living: it was part of a living tree, but no longer does the processes.') },
          { id: 'stream', x: 300, y: 262, name: B('Stroompie', 'Stream'), info: B('Nooit-lewend: water beweeg, maar dis al. Wat in die water leef, is wel lewend.', 'Never alive: water moves, but that is all. Things that live in the water are alive.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Watter een van hierdie is ŉ lewensproses?', 'Which one of these is a life process?'], ['Groei', 'Growth'], [['Roes', 'Rusting'], ['Smelt', 'Melting'], ['Verdamp', 'Evaporating']], ['Groei is een van die sewe lewensprosesse; roes, smelt en verdamp kan ook met nie-lewende dinge gebeur.', 'Growth is one of the seven life processes; rusting, melting and evaporating also happen to non-living things.']),
    k(1, ['ŉ Hond snuif die lug en lig sy ore. Watter lewensproses sien jy?', 'A dog sniffs the air and lifts its ears. Which life process do you see?'], ['Sintuie', 'Senses'], [['Uitskeiding', 'Excretion'], ['Voortplanting', 'Reproduction'], ['Voeding', 'Nutrition']], ['Ruik en hoor is sintuie: die hond voel sy omgewing aan.', 'Smelling and hearing are senses: the dog is noticing its surroundings.'], 'dog'),
    k(1, ['Watter een is lewend?', 'Which one is living?'], ['ŉ Sampioen', 'A mushroom'], [['ŉ Klip', 'A stone'], ['ŉ Plastiekspeelgoed', 'A plastic toy'], ['ŉ Rivier', 'A river']], ['ŉ Sampioen is ŉ swam wat groei en voortplant.', 'A mushroom is a fungus that grows and reproduces.'], 'mushroom'),
    k(1, ['Watter een het eens gelewe en is nou dood?', 'Which one once lived and is now dead?'], ['Droë blare', 'Dry leaves'], [['Sand', 'Sand'], ['ŉ Glasbottel', 'A glass bottle'], ['ŉ Rivierwater', 'River water']], ['Blare was deel van ŉ lewende plant; dis dus eens-lewend.', 'Leaves were part of a living plant, so they are once-living.'], 'fallen-leaf'),
    k(2, ['Hoe word dit genoem as ŉ lewende ding afval kwyt raak?', 'What is it called when a living thing gets rid of waste?'], ['Uitskeiding', 'Excretion'], [['Voeding', 'Nutrition'], ['Voortplanting', 'Reproduction'], ['Sintuie', 'Senses']], ['Uitskeiding verwyder afval, soos urine, sweet en koolsuurgas.', 'Excretion removes waste such as urine, sweat and carbon dioxide.']),
    k(2, ['ŉ Hond word van ŉ klein hondjie tot ŉ groot hond. Watter lewensproses is dit?', 'A dog changes from a small puppy into a big dog. Which life process is this?'], ['Groei', 'Growth'], [['Uitskeiding', 'Excretion'], ['Sintuie', 'Senses'], ['Voortplanting', 'Reproduction']], ['Groter en swaarder word is groei.', 'Becoming bigger and heavier is growth.'], 'dog'),
    k(2, ['Dooie hout was eens deel van ŉ boom. Tot watter groep behoort dit?', 'Dead wood was once part of a tree. Which group does it belong to?'], ['Eens-lewend', 'Once-living'], [['Lewend', 'Living'], ['Nooit-lewend', 'Never alive'], ['Dit kan al sewe prosesse doen', 'It can do all seven processes']], ['Dit het gelewe, maar doen nie meer die prosesse nie.', 'It lived, but no longer does the processes.'], 'wood'),
    k(2, ['Hoeveel lewensprosesse moet ŉ lewende ding kan uitvoer?', 'How many life processes must a living thing be able to do?'], ['Al sewe', 'All seven'], [['Net een', 'Only one'], ['Ten minste drie', 'At least three'], ['Net beweging', 'Only movement']], ['Alle lewende dinge kan al sewe prosesse uitvoer, ook al lyk dit soms nie so nie.', 'All living things can do all seven processes, even if it does not always look that way.']),
    k(2, ['Hoekom is broodmuf lewend?', 'Why is bread mould alive?'], ['Dit groei, versprei en plant voort', 'It grows, spreads and reproduces'], [['Dit het ŉ ander kleur as die brood self', 'It has a different colour from the bread itself'], ['Dit bly weke lank presies dieselfde grootte', 'It stays exactly the same size for weeks and weeks'], ['Dit sit stewig vas aan die brood onder dit', 'It is stuck firmly to the bread underneath it']], ['Groei en voortplanting wys dat dit lewend is.', 'Growth and reproduction show that it is alive.'], 'bread'),
    k(2, ['Kieme is te klein om te sien. Hoekom sê ons hulle is tog lewend?', 'Germs are too small to see. Why do we still say they are alive?'], ['Hulle groei, kry kos en plant voort', 'They grow, get food and reproduce'], [['Hulle maak baie mense siek met hul gifstowwe', 'They make many people sick with their poisons'], ['Hulle is oral, in die lug en op die grond', 'They are everywhere, in the air and on the ground'], ['Jy kan hulle met ŉ gewone vergrootglas sien', 'You can see them with an ordinary magnifying glass']], ['Dit is die lewensprosesse wat ons lewend maak, nie hoe groot dit is of wat dit doen nie.', 'It is the life processes that make something alive, not its size or what it does to us.'], 'microbe'),
    k(3, ['Watter een is nie-lewend?', 'Which one is non-living?'], ['ŉ Rivier', 'A river'], [['Broodmuf', 'Bread mould'], ['ŉ Droë boontjie', 'A dry bean'], ['ŉ Paddavissie', 'A tadpole']], ['ŉ Rivier beweeg, maar doen die ander prosesse nie.', 'A river moves, but does not do the other processes.']),
    k(3, ['ŉ Droë boontjie lê in ŉ pakkie en beweeg nie. Is dit lewend?', 'A dry bean lies in a packet and does not move. Is it alive?'], ['Ja, dit rus net totdat dit water en warmte kry', 'Yes, it is only resting until it gets water and warmth'], [['Nee, want dit beweeg glad nie en doen niks nie, so dit is nie lewend nie', 'No, because it does not move at all and does nothing, so it is not alive'], ['Nee, want dit is hard en droog soos ŉ klip', 'No, because it is hard and dry like a stone'], ['Nee, want dit is net kos wat mense eet en kook, en niks anders nie', 'No, because it is only food that people eat and cook, and nothing else']], ['Die saad is lewend en sal ontkiem as die toestande reg is.', 'The seed is alive and will germinate when the conditions are right.'], 'beans'),
    k(3, ['Wat het droë gis nodig om wakker te word?', 'What does dry yeast need to wake up?'], ['Warm water en suiker', 'Warm water and sugar'], [['Lig en gewone grond om in te groei', 'Light and ordinary soil to grow in'], ['Ys en sout om dit koud te hou', 'Ice and salt to keep it cold'], ['Olie en koue om dit te laat rus', 'Oil and cold to make it rest']], ['Gis kry energie uit suiker en word in warm water aktief.', 'Yeast gets energy from sugar and becomes active in warm water.']),
    k(3, ['ŉ Leerskoen is van dier-vel gemaak. Tot watter groep behoort die leer?', 'A leather shoe is made from animal skin. Which group does the leather belong to?'], ['Eens-lewend', 'Once-living'], [['Lewend', 'Living'], ['Nooit-lewend', 'Never alive'], ['Hy kan voortplant', 'It can reproduce']], ['Vel was deel van ŉ lewende dier.', 'Skin was part of a living animal.']),
    k(3, ['Vuur beweeg en groei. Hoekom is dit tog nie lewend nie?', 'Fire moves and grows. Why is it still not alive?'], ['Dit is nie uit selle gebou nie en kan nie al sewe prosesse doen nie', 'It is not built from cells and cannot do all seven processes'], [['Dit is te warm om aan te raak, en niks lewends is so warm nie', 'It is too hot to touch, and nothing living is ever that hot'], ['Dit word nooit groter nie en bly altyd net so klein soos dit begin het', 'It never gets bigger and always stays as small as it began'], ['Dit het suurstof nodig, en lewende dinge het nie suurstof nodig nie', 'It needs oxygen, and living things do not need oxygen at all']], ['Lewende dinge het ook suurstof nodig, dus is dit nie ŉ bewys nie. Vuur sien en voel niks en plant nie self voort nie.', 'Living things need oxygen too, so that is no proof. Fire does not sense, and does not reproduce by itself.']),
    k(3, ['ŉ Bevrugte eier word drie weke warm gehou en ŉ kuiken kom uit. Wat wys dit?', 'A fertilised egg is kept warm for three weeks and a chick hatches. What does this show?'], ['Die eier was die hele tyd lewend en het op warmte gewag', 'The egg was alive all the time and was waiting for warmth'], [['Die eier was nie-lewend en het deur die hitte lewend geword', 'The egg was non-living and became alive through the heat'], ['Die dop het self die kuiken gemaak toe dit warm geword het', 'The shell itself made the chick once it had become warm'], ['Die eier was dood en het weer lewend geword na drie weke', 'The egg was dead and came back to life after three weeks']], ['Dit het ontwikkel toe die toestand reg was.', 'It developed once the condition was right.'], 'hatching-chick'),
    k(4, ['Jy sien ŉ knop op ŉ rots in ŉ rotspoel. Watter waarneming is die beste bewys dat dit lewend is?', 'You see a lump on a rock in a rock pool. Which observation is the best evidence that it is alive?'], ['Dit word stadig groter en trek in as jy dit aanraak', 'It slowly grows bigger and pulls in when you touch it'], [['Dit is nat en glad, soos die ander rotse in die poel', 'It is wet and smooth, like the other rocks in the pool'], ['Dit het presies dieselfde kleur as die rots daaronder', 'It is exactly the same colour as the rock underneath it'], ['Dit is hard en dik soos die rots waarop dit sit', 'It is hard and thick like the rock that it sits on']], ['Groei en reageer op aanraking (sintuie) is lewensprosesse.', 'Growth and reacting to touch (senses) are life processes.']),
    k(4, ['Twee boontjies word in warm, klam watte gesit. Een is vooraf gekook; net die ander ontkiem. Hoekom?', 'Two beans are put in warm, damp cotton wool. One was boiled first; only the other germinates. Why?'], ['Die hitte het die gekookte saad doodgemaak', 'The heat killed the boiled seed'], [['Gekookte sade is altyd groter en kan nie ontkiem nie', 'Boiled seeds are always bigger and cannot germinate'], ['Die ander een het meer lig in die kas gekry', 'The other one got more light in the cupboard'], ['Gekookte sade was nooit lewend nie, nie eens voor die kook nie', 'Boiled seeds were never alive, not even before the boiling']], ['Die gekookte saad is dood; ŉ dooie saad kan nie ontkiem nie.', 'The boiled seed is dead; a dead seed cannot germinate.']),
    k(4, ['Watter lys bevat SLEGS lewende dinge?', 'Which list contains ONLY living things?'], ['Mier, roos, paddavissie', 'Ant, rose, tadpole'], [['Mier, wind, rosestruik', 'Ant, wind, rosebush'], ['Padda, klip, boontjiesaad', 'Frog, stone, bean seed'], ['Vis, kampvuur, mosplante', 'Fish, campfire, mosses']], ['Wind, klip en vuur is nie lewend nie.', 'Wind, a stone and fire are not alive.']),
    k(4, ['ŉ Houttafel is van ŉ boom gemaak. Tot watter groep behoort die hout?', 'A wooden table was made from a tree. Which group does the wood belong to?'], ['Eens-lewend', 'Once-living'], [['Lewend', 'Living'], ['Nooit-lewend', 'Never alive'], ['Dit kan groei as dit nat word', 'It can grow if it gets wet']], ['Die hout het gelewe toe die boom gelewe het.', 'The wood lived when the tree lived.'], 'wood'),
    k(4, ['Jy gooi ŉ klein hoeveelheid poeier in warm suikerwater en na ŉ uur skuim dit en borrel. Wat is dit waarskynlik?', 'You drop a little powder into warm sugar water and after an hour it froths and bubbles. What is it most likely?'], ['Droë gis, wat wakker geword en gasse uitgeasem het', 'Dry yeast, which has woken up and given off gas'], [['ŉ Klipgruis wat in die warm water begin oplos het', 'Crushed stone that has begun to dissolve in the warm water'], ['Plastiekkorreltjies wat in die warm water begin smelt het', 'Plastic beads that have begun to melt in the warm water'], ['Droë sand wat lug uit die suikerwater opgeneem het', 'Dry sand that has soaked up air from the sugar water']], ['Net iets lewend sal in warm suikerwater wakker word en gas maak.', 'Only something living wakes up in warm sugar water and makes gas.']),
    k(5, ['(1) Broodmuf, (2) ŉ vlam, (3) ŉ vloeiende stroom, (4) ŉ droë ertjie. Watter twee is lewend?', '(1) Bread mould, (2) a flame, (3) a flowing stream, (4) a dry pea. Which two are living?'], ['(1) en (4)', '(1) and (4)'], [['(2) en (3)', '(2) and (3)'], ['(1) en (2)', '(1) and (2)'], ['(3) en (4)', '(3) and (4)']], ['Muf en saad is lewend; vlam en stroom beweeg net.', 'Mould and seed are alive; flame and stream only move.']),
    k(5, ['Watter stelling is ŉ goeie wetenskaplike rede om iets nie-lewend te noem?', 'Which statement is a good scientific reason for calling something non-living?'], ['Dit kan nie al sewe lewensprosesse uitvoer nie, al kan dit sommige doen', 'It cannot do all seven life processes, even if it can do some'], [['Dit beweeg nie, want lewende dinge beweeg altyd sigbaar', 'It does not move, because living things always move visibly'], ['Dit is nie groen nie, soos plante en ander lewende dinge', 'It is not green, as plants and other living things are'], ['Dit lyk nie lewendig nie wanneer jy daarna kyk, so dit is nie lewend nie', 'It does not look alive when you look at it, so it is not alive']], ['Plante beweeg selde en saad “slaap”, so lyk en beweging is nie die toets nie.', 'Plants rarely move and seeds “sleep”, so looks and movement are not the test.']),
    k(5, ['Hoekom is “dit beweeg uit homself” nie genoeg om te bewys dat iets lewend is nie?', 'Why is “it moves by itself” not enough to prove that something is alive?'], ['Riviere en vlamme beweeg ook, maar doen nie die ander prosesse nie', 'Rivers and flames also move, but do not do the other processes'], [['Lewende dinge beweeg nooit en bly altyd op een plek vas nie, so dit is geen bewys nie', 'Living things never move and always stay fixed in one place, so it proves nothing'], ['Net diere beweeg, daarom is plante en swamme nie lewend nie, selfs al groei hulle', 'Only animals move, so plants and fungi are not alive, even though they grow'], ['Beweging is nie ŉ lewensproses nie, dit is net ŉ gewoonte van sommige diere', 'Movement is not a life process; it is only a habit of some animals']], ['Beweging is een van sewe; jy het almal nodig.', 'Movement is one of seven; you need all of them.']),
  ],
};

// ───────────────────────── Unit 15: parts of a plant ─────────────────────────

const PLANT_SVG = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<rect x="0" y="168" width="400" height="132" fill="#dcb98c" stroke="#333" stroke-width="2"/>
<rect x="0" y="162" width="400" height="10" fill="#8fcf72" stroke="#333" stroke-width="2"/>
<g fill="none" stroke-linecap="round"><path d="M200 172 C198 200 202 230 200 272" stroke="#333" stroke-width="11"/><path d="M200 190 C176 196 156 212 140 238" stroke="#333" stroke-width="8"/><path d="M200 205 C226 210 248 228 262 252" stroke="#333" stroke-width="8"/><path d="M200 232 C184 238 172 252 164 270" stroke="#333" stroke-width="6"/><path d="M200 240 C216 244 228 258 234 276" stroke="#333" stroke-width="6"/><path d="M200 172 C198 200 202 230 200 272" stroke="#fff7e8" stroke-width="8"/><path d="M200 190 C176 196 156 212 140 238" stroke="#fff7e8" stroke-width="5"/><path d="M200 205 C226 210 248 228 262 252" stroke="#fff7e8" stroke-width="5"/><path d="M200 232 C184 238 172 252 164 270" stroke="#fff7e8" stroke-width="3"/><path d="M200 240 C216 244 228 258 234 276" stroke="#fff7e8" stroke-width="3"/></g>
<path d="M194 168 L196 70 L208 70 L210 168Z" fill="#7cc576" stroke="#333" stroke-width="2"/>
<path d="M200 128 C170 100 138 104 128 122 C150 140 184 140 200 128Z" fill="#5fbf63" stroke="#333" stroke-width="2"/>
<path d="M206 104 C236 76 270 76 284 92 C266 114 232 116 206 104Z" fill="#5fbf63" stroke="#333" stroke-width="2"/>
<path d="M200 128 L150 122M206 104 L268 94" stroke="#3e8e41" stroke-width="1.5" fill="none"/>
<path d="M208 140 C226 138 240 134 248 126" fill="none" stroke="#3e8e41" stroke-width="3"/>
<circle cx="256" cy="136" r="15" fill="#e8584d" stroke="#333" stroke-width="2"/>
<path d="M250 124 l6 6 l6 -6" fill="none" stroke="#3e8e41" stroke-width="2.5"/>
<g fill="#ffd1e0" stroke="#333" stroke-width="2"><circle cx="203" cy="46" r="11"/><circle cx="203" cy="22" r="11"/><circle cx="203" cy="70" r="0"/><circle cx="182" cy="34" r="11"/><circle cx="224" cy="34" r="11"/><circle cx="188" cy="56" r="11"/><circle cx="220" cy="56" r="11"/></g>
<circle cx="203" cy="40" r="9" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<circle cx="340" cy="150" r="19" fill="#e8584d" stroke="#333" stroke-width="2"/>
<circle cx="340" cy="150" r="14" fill="#ffd9a0"/>
<g fill="#fff7c4" stroke="#8b7a2a" stroke-width="1"><ellipse cx="334" cy="148" rx="3" ry="2"/><ellipse cx="344" cy="146" rx="3" ry="2"/><ellipse cx="340" cy="156" rx="3" ry="2"/><ellipse cx="333" cy="157" rx="3" ry="2"/></g>`;

const ROOTS_SVG = `
<rect x="0" y="0" width="400" height="300" fill="#dcb98c"/>
<rect x="0" y="0" width="400" height="60" fill="#e6f4fb" stroke="#333" stroke-width="2"/>
<rect x="0" y="52" width="400" height="12" fill="#8fcf72" stroke="#333" stroke-width="2"/>
<path d="M200 0 V300" stroke="#a9794b" stroke-width="3" stroke-dasharray="8 6"/>
<g fill="none" stroke-linecap="round"><path d="M82 64 C70 44 60 30 52 12" stroke="#333" stroke-width="9"/><path d="M82 64 C82 44 82 28 82 8" stroke="#333" stroke-width="9"/><path d="M82 64 C94 44 104 30 112 12" stroke="#333" stroke-width="9"/><path d="M82 64 C70 44 60 30 52 12" stroke="#5fbf63" stroke-width="6"/><path d="M82 64 C82 44 82 28 82 8" stroke="#5fbf63" stroke-width="6"/><path d="M82 64 C94 44 104 30 112 12" stroke="#5fbf63" stroke-width="6"/></g>
<path d="M62 64 L102 64 C98 130 90 190 82 268 C76 190 66 130 62 64Z" fill="#f5a047" stroke="#333" stroke-width="2.5"/>
<g fill="none" stroke-linecap="round"><g stroke="#333" stroke-width="6"><path d="M72 120 C54 126 40 138 28 152"/><path d="M96 110 C116 116 128 128 138 142"/><path d="M76 168 C62 176 54 190 50 206"/><path d="M90 160 C104 168 112 180 116 196"/></g><g stroke="#f5a047" stroke-width="3"><path d="M72 120 C54 126 40 138 28 152"/><path d="M96 110 C116 116 128 128 138 142"/><path d="M76 168 C62 176 54 190 50 206"/><path d="M90 160 C104 168 112 180 116 196"/></g></g>
<g stroke="#5a7d2a" stroke-width="3" fill="none"><path d="M262 64 C260 40 256 24 250 6"/><path d="M276 64 C276 40 278 22 282 4"/><path d="M290 64 C292 44 300 28 312 14"/><path d="M304 64 C308 48 322 34 338 26"/></g>
<g fill="none" stroke-linecap="round"><g stroke="#333" stroke-width="5.5"><path d="M264 64 C250 100 240 140 236 196"/><path d="M272 64 C268 110 270 150 262 224"/><path d="M280 64 C284 108 290 160 296 232"/><path d="M288 64 C310 100 326 140 340 190"/><path d="M296 64 C320 90 350 112 372 150"/><path d="M270 64 C248 90 226 116 212 150"/><path d="M276 64 C276 120 280 170 284 262"/><path d="M262 100 C250 110 244 122 246 134"/><path d="M286 130 C300 138 308 150 308 164"/></g><g stroke="#fff7e8" stroke-width="2.5"><path d="M264 64 C250 100 240 140 236 196"/><path d="M272 64 C268 110 270 150 262 224"/><path d="M280 64 C284 108 290 160 296 232"/><path d="M288 64 C310 100 326 140 340 190"/><path d="M296 64 C320 90 350 112 372 150"/><path d="M270 64 C248 90 226 116 212 150"/><path d="M276 64 C276 120 280 170 284 262"/><path d="M262 100 C250 110 244 122 246 134"/><path d="M286 130 C300 138 308 150 308 164"/></g></g>`;

const U15: Unit = {
  id: 'body-plant-parts',
  title: B('Dele van ŉ plant', 'Parts of a plant'),
  blurb: B('Wortel, stam, blaar, blom, vrug en saad: wat doen elkeen?', 'Root, stem, leaf, flower, fruit and seed: what does each one do?'),
  pic: 'herb',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Structures of plants and animals (parts of a plant)' }],
  pages: [
    {
      title: B('Wortels en stam', 'Roots and stem'),
      text: B(
        'Die wortels sit onder die grond. Hulle hou die plant vas sodat wind dit nie omwaai nie, en hulle suig water en voedingstowwe uit die grond op.\n\nDie stam dra die blare en blomme omhoog sodat hulle lig kry. Binne-in die stam loop fyn buisies wat water van die wortels na die blare bring, en kos na die res van die plant.',
        'The roots grow under the ground. They hold the plant firmly so that wind cannot blow it over, and they take up water and nutrients from the soil.\n\nThe stem lifts the leaves and flowers up so that they get light. Inside the stem run fine tubes that carry water from the roots to the leaves, and food to the rest of the plant.',
      ),
      pic: 'palm-tree',
    },
    {
      title: B('Twee soorte wortels', 'Two kinds of roots'),
      text: B(
        'Party plante, soos wortels (karotte) en akasiabome, het een dik hoofwortel wat diep afgaan, met kleiner sywortels. Dit is ŉ penwortel.\n\nGras en mielies het baie dun wortels van byna dieselfde grootte wat soos ŉ mat versprei. Dit is veselwortels. Hulle hou die grond bymekaar en keer dat reën dit wegspoel.',
        'Some plants, such as carrots and acacia trees, have one thick main root that goes deep, with smaller side roots. This is a tap root.\n\nGrass and maize have many thin roots of about the same size that spread out like a mat. These are fibrous roots. They hold the soil together and stop rain from washing it away.',
      ),
      diagram: {
        svg: ROOTS_SVG,
        parts: [
          { id: 'tap', x: 82, y: 150, name: B('Penwortel', 'Tap root'), info: B('ŉ Dik hoofwortel wat diep in die grond groei. Die karot is ŉ penwortel wat kos berg.', 'A thick main root growing deep into the soil. The carrot is a tap root that stores food.') },
          { id: 'side', x: 130, y: 136, name: B('Sywortel', 'Side root'), info: B('Kleiner wortels wat uit die hoofwortel groei en meer water kry.', 'Smaller roots that branch from the main root and take up more water.') },
          { id: 'fibre', x: 284, y: 170, name: B('Veselwortels', 'Fibrous roots'), info: B('Baie dun wortels van dieselfde grootte, soos by gras. Hulle hou die grond bymekaar.', 'Many thin roots of similar size, as in grass. They hold the soil together.') },
          { id: 'grass', x: 282, y: 30, name: B('Grasblare', 'Grass blades'), info: B('Bo die grond: gras het smal blare en stingels, onder die grond ŉ dik mat veselwortels.', 'Above ground: grass has narrow leaves and stems, with a thick mat of fibrous roots below.') },
        ],
      },
    },
    {
      title: B('Blare, blom, vrug en saad', 'Leaves, flower, fruit and seed'),
      text: B(
        'Die blare maak kos vir die plant met sonlig, water en lug. Dit is waar die plant sy energie kry.\n\nDie blom maak sade. Nadat die blom bestuif is, val die blomblare af en die deel met die sade swel tot ŉ vrug. Die vrug beskerm die sade. In elke saad is ŉ nuwe plantjie met kos om mee te begin.',
        'The leaves make food for the plant using sunlight, water and air. This is where the plant gets its energy.\n\nThe flower makes seeds. After the flower has been pollinated, the petals fall off and the part holding the seeds swells into a fruit. The fruit protects the seeds. Inside each seed is a tiny new plant with food to start with.',
      ),
      pic: 'blossom',
      fun: B('ŉ Tamatie, ŉ komkommer en ŉ pampoen is almal vrugte, want hulle het sade binne-in!', 'A tomato, a cucumber and a pumpkin are all fruits, because they hold seeds inside!'),
    },
    {
      title: B('Die plant van naby', 'The plant up close'),
      text: B(
        'Tik op die kolletjies om elke deel te sien. Sê eers self wat jy dink die deel doen, en lees dan die antwoord.',
        'Tap the dots to see each part. First say what you think the part does, then read the answer.',
      ),
      diagram: {
        svg: PLANT_SVG,
        parts: [
          { id: 'root', x: 200, y: 240, name: B('Wortels', 'Roots'), info: B('Hou die plant vas en suig water en voedingstowwe uit die grond.', 'Hold the plant in place and take up water and nutrients from the soil.') },
          { id: 'stem', x: 203, y: 150, name: B('Stam', 'Stem'), info: B('Ondersteun die plant en dra water en kos.', 'Supports the plant and carries water and food.') },
          { id: 'leaf', x: 160, y: 118, name: B('Blaar', 'Leaf'), info: B('Maak kos met sonlig, water en lug.', 'Makes food using sunlight, water and air.') },
          { id: 'flower', x: 203, y: 40, name: B('Blom', 'Flower'), info: B('Maak sade; die helder blomblare lok insekte.', 'Makes seeds; the bright petals attract insects.') },
          { id: 'fruit', x: 256, y: 136, name: B('Vrug', 'Fruit'), info: B('Groei uit die blom en beskerm die sade; diere eet dit en versprei die sade.', 'Grows from the flower and protects the seeds; animals eat it and spread the seeds.') },
          { id: 'seed', x: 340, y: 150, name: B('Sade', 'Seeds'), info: B('Elke saad kan ŉ nuwe plant word.', 'Each seed can grow into a new plant.') },
        ],
      },
    },
    {
      title: B('Watter deel eet ons?', 'Which part do we eat?'),
      text: B(
        'Elke dag eet ons plantdele. Karotte en beet is wortels. Suikerriet, waarvan suiker gemaak word, is ŉ stam. Spinasie is blare. Blomkool en broccoli is blomme. Appels en tamaties is vrugte. Boontjies en ertjies is sade.\n\nAl die dele is belangrik, want elkeen doen ŉ ander werk vir die plant.',
        'Every day we eat plant parts. Carrots and beetroot are roots. Sugar cane, from which sugar is made, is a stem. Spinach is leaves. Cauliflower and broccoli are flowers. Apples and tomatoes are fruits. Beans and peas are seeds.\n\nAll the parts matter, because each does a different job for the plant.',
      ),
      pic: 'carrot',
    },
  ],
  asks: [
    k(1, ['Watter deel van ŉ plant hou dit in die grond vas?', 'Which part of a plant holds it in the ground?'], ['Die wortels', 'The roots'], [['Die blare bo die grond', 'The leaves above the ground'], ['Die blom bo-aan die plant', 'The flower at the top'], ['Die vrug met sy sade', 'The fruit with its seeds']], ['Wortels groei in die grond en anker die plant.', 'Roots grow in the soil and anchor the plant.']),
    k(1, ['Watter deel maak kos vir die plant?', 'Which part makes food for the plant?'], ['Die blare', 'The leaves'], [['Die wortels in die grond', 'The roots in the soil'], ['Die stam wat regop staan', 'The stem that stands upright'], ['Die saad in die vrug', 'The seed inside the fruit']], ['Blare vang sonlig om kos te maak.', 'Leaves catch sunlight to make food.'], 'leafy-green'),
    k(1, ['Watter deel van ŉ plant maak die sade?', 'Which part of a plant makes the seeds?'], ['Die blom', 'The flower'], [['Die wortels in die grond', 'The roots in the soil'], ['Die stam van die plant', 'The stem of the plant'], ['Die blaar in die son', 'The leaf in the sun']], ['Uit die blom ontwikkel die vrug met sade.', 'The fruit with seeds develops from the flower.'], 'tulip'),
    k(1, ['Wat is ŉ karot?', 'What is a carrot?'], ['ŉ Wortel', 'A root'], [['ŉ Blaar soos spinasie', 'A leaf like spinach'], ['ŉ Vrug soos ŉ tamatie', 'A fruit like a tomato'], ['ŉ Blom soos blomkool', 'A flower like cauliflower']], ['ŉ Karot is ŉ dik penwortel waar die plant kos berg.', 'A carrot is a thick tap root where the plant stores food.'], 'carrot'),
    k(2, ['Wat doen die stam?', 'What does the stem do?'], ['Dit hou die blare omhoog en dra water en kos', 'It holds the leaves up and carries water and food'], [['Dit maak sade en laat dit dan op die grond val', 'It makes seeds and then drops them on the ground'], ['Dit suig water uit die grond en neem dit self op', 'It sucks water from the soil and takes it up itself'], ['Dit maak kos met sonlig en dra dit af', 'It makes food using sunlight and sends it down']], ['Die stam ondersteun die plant en het buisies binne-in.', 'The stem supports the plant and has tubes inside.']),
    k(2, ['Wat suig water en voedingstowwe uit die grond?', 'What takes up water and nutrients from the soil?'], ['Wortels', 'Roots'], [['Blare', 'Leaves'], ['Blomme', 'Flowers'], ['Die vrug', 'The fruit']], ['Wortels is die opnemers van water en voedingstowwe.', 'Roots are the part that takes in water and nutrients.']),
    k(2, ['Spinasie is ŉ groente. Watter plantdeel eet ons?', 'Spinach is a vegetable. Which plant part do we eat?'], ['Blare', 'Leaves'], [['Wortels', 'Roots'], ['Vrugte', 'Fruits'], ['Sade', 'Seeds']], ['Spinasieblare word geëet.', 'Spinach leaves are what we eat.'], 'leafy-green'),
    k(2, ['Watter plant het veselwortels?', 'Which plant has fibrous roots?'], ['Gras', 'Grass'], [['ŉ Karot', 'A carrot'], ['ŉ Akasiaboom', 'An acacia tree'], ['ŉ Boontjieplant', 'A bean plant']], ['Gras het baie dun wortels van ewe grootte.', 'Grass has many thin roots of similar size.']),
    k(2, ['Wat gebeur met die blom nadat dit bestuif is?', 'What happens to the flower after it is pollinated?'], ['Die deel met die sade swel tot ŉ vrug', 'The part with the seeds swells into a fruit'], [['Dit word ŉ wortel wat die hele plant in die grond vashou', 'It becomes a root that holds the whole plant in the soil'], ['Dit word ŉ blaar wat meer kos kan maak', 'It becomes a leaf that can make more food'], ['Dit word ŉ stam wat die plant regop hou in die wind', 'It becomes a stem that holds the plant up in the wind']], ['Die blom het sy werk gedoen; die vrug beskerm nou die sade.', 'The flower has done its job; the fruit now protects the seeds.']),
    k(2, ['Wat is binne-in ŉ saad?', 'What is inside a seed?'], ['ŉ Piepklein nuwe plantjie met kos', 'A tiny new plant with food'], [['Net water wat die saad laat swel', 'Only water that makes the seed swell'], ['ŉ Klein blom wat gereed is om oop te gaan', 'A small flower ready to open'], ['ŉ Stukkie wortel van die ou plant', 'A piece of root from the old plant']], ['Uit die plantjie in die saad groei ŉ nuwe plant.', 'The tiny plant in the seed grows into a new plant.']),
    k(3, ['Watter een is ŉ stam wat ons eet?', 'Which one is a stem that we eat?'], ['Suikerriet', 'Sugar cane'], [['Beet, die dik wortel', 'Beetroot, the thick root'], ['Spinasie, die groen blare', 'Spinach, the green leaves'], ['Boontjies, die sade in peule', 'Beans, the seeds in pods']], ['Suikerriet is die dik stam van die plant.', 'Sugar cane is the thick stem of the plant.']),
    k(3, ['Waarom is ŉ penwortel soos ŉ karot goed in droë grond?', 'Why is a tap root such as a carrot good in dry soil?'], ['Dit kan diep afgaan en water ver onder die grond kry', 'It can go deep and reach water far below the surface'], [['Dit hou die plant bo die grond en weg van die water af', 'It keeps the plant above the soil and away from the water'], ['Dit maak sonlig skoon voordat die blare dit kan gebruik', 'It cleans the sunlight before the leaves are able to use it'], ['Dit kan self sade maak en versprei tot ver weg', 'It can make seeds itself and spread them far away']], ['Diep wortels bereik water wat nie naby die oppervlak is nie.', 'Deep roots reach water that is not near the surface.']),
    k(3, ['Waarom is ŉ tamatie biologies ŉ vrug?', 'Why is a tomato a fruit in science?'], ['Dit het sade binne-in en het uit die blom gegroei', 'It has seeds inside and grew from the flower'], [['Dit is rooi, en alle rooi plantdele is dus vrugte', 'It is red, and all red plant parts are therefore fruits'], ['Dit is soet, en alle soet plantdele is vrugte', 'It is sweet, and all sweet plant parts are fruits'], ['Dit groei op ŉ stam, en alles aan ŉ stam is vrugte', 'It grows on a stem, and everything on a stem is a fruit']], ['Plantkundiges noem enige saaddraende deel wat uit ŉ blom ontwikkel ŉ vrug.', 'Botanists call any seed-holding part that develops from a flower a fruit.'], 'tomato'),
    k(3, ['Blare is plat en wys na die lig. Hoe help dit die plant?', 'Leaves are flat and face the light. How does this help the plant?'], ['Hulle vang so veel moontlik sonlig om kos te maak', 'They catch as much sunlight as possible to make food'], [['Hulle bêre water vir droë tye in hul plat vorm', 'They store water for dry times in their flat shape'], ['Hulle hou die plant regop soos ŉ stam teen die wind', 'They hold the plant upright like a stem against the wind'], ['Hulle suig minerale uit die grond op vir die plant', 'They take minerals up from the soil for the plant']], ['ŉ Groot plat oppervlak vang meer lig.', 'A large flat surface catches more light.']),
    k(3, ['Broccoli lyk soos klein boompies. Watter deel eet ons?', 'Broccoli looks like tiny trees. Which part do we eat?'], ['Die blomknoppe', 'The flower buds'], [['Die wortels onder die grond', 'The roots under the ground'], ['Die sade binne-in die peul', 'The seeds inside the pod'], ['Die vrugte met hul sade', 'The fruits with their seeds']], ['Broccoli is ŉ groep onoopgemaakte blomme.', 'Broccoli is a cluster of unopened flowers.']),
    k(3, ['ŉ Plant se blare word almal afgepluk. Wat gaan gebeur?', 'All the leaves of a plant are picked off. What will happen?'], ['Dit kan nie meer genoeg kos maak nie en word swak', 'It can no longer make enough food and becomes weak'], [['Dit groei dadelik nuwe wortels in die lug om kos te kry', 'It grows new roots in the air at once to find food'], ['Dit begin dadelik baie sade maak om te kan oorleef', 'It starts making lots of seeds at once so that it can survive'], ['Niks nie, want die wortels maak self al die kos', 'Nothing, because the roots make all the food themselves']], ['Die blare is die kosmakers; sonder hulle kry die plant nie energie nie.', 'The leaves are the food-makers; without them the plant gets no energy.']),
    k(4, ['Wat is die beste rede waarom gras die grond teen reën beskerm?', 'What is the best reason why grass protects soil from rain?'], ['Die veselwortels vorm ŉ mat wat die grond vashou', 'The fibrous roots form a mat that holds the soil'], [['Gras het ŉ penwortel wat baie diep in die grond gaan', 'Grass has a tap root that goes very deep into the soil'], ['Gras het baie groot vrugte wat die reën so keer', 'Grass has many big fruits that block the rain like that'], ['Gras maak die grond warm sodat reën verdamp', 'Grass warms the soil so that the rain evaporates']], ['Veselwortels versprei wyd en vorm ŉ net onder die oppervlak.', 'Fibrous roots spread wide and form a net below the surface.']),
    k(4, ['ŉ Maaltyd bevat ŉ karot, spinasie en ertjies. Watter drie plantdele is dit?', 'A meal contains a carrot, spinach and peas. Which three plant parts are these?'], ['Wortel, blare, sade', 'Root, leaves, seeds'], [['Stam, blare, vrugte', 'Stem, leaves, fruits'], ['Wortel, blom, sade', 'Root, flower, seeds'], ['Stam, blom, vrugte', 'Stem, flower, fruits']], ['Karot = wortel, spinasie = blare, ertjies = sade.', 'Carrot = root, spinach = leaves, peas = seeds.']),
    k(4, ['Hoekom het ŉ blom helder kleure?', 'Why does a flower have bright colours?'], ['Om insekte te lok wat die blom bestuif', 'To attract insects that pollinate the flower'], [['Om die wortels teen die son te beskerm en koel te hou', 'To shield the roots from the sun and keep them cool'], ['Om kos vir die wortels te maak wat onder die grond is', 'To make food for the roots that are under the ground'], ['Om sonlig weg te hou van die blare wat kos maak', 'To keep sunlight away from the leaves that make food']], ['Bye en ander insekte dra stuifmeel van blom na blom.', 'Bees and other insects carry pollen from flower to flower.'], 'honeybee'),
    k(4, ['ŉ Boer sny die stingel van ŉ mielieplant deur. Wat sal eers ophou werk?', 'A farmer cuts through the stem of a maize plant. What will stop working first?'], ['Die vervoer van water van die wortels na die blare', 'The carrying of water from the roots to the leaves'], [['Die opname van water deur die wortels uit die grond rondom hulle', 'The taking in of water by the roots from the soil around them'], ['Die kleur van die blare in die son en in die skadu', 'The colour of the leaves in the sun and also in the shade'], ['Die gewig van die plant op sy eie stam en wortels', 'The weight of the plant on its own stem and roots']], ['Die buisies in die stam word gesny, so water kan nie meer opwaarts nie.', 'The tubes in the stem are cut, so water can no longer go upwards.']),
    k(4, ['Waarom is ŉ boom met ŉ penwortel moeilik om om te waai?', 'Why is a tree with a tap root hard to blow over?'], ['Die wortel gaan diep en anker die boom stewig', 'The root goes deep and anchors the tree firmly'], [['Die wortels lê net bo-op die grond en hou vas', 'The roots lie only on top of the ground'], ['Die blare is swaar en druk die boom teen die grond', 'The leaves are heavy and press the tree to the ground'], ['Die wortels maak kos wat die boom swaarder maak', 'The roots make food that makes the tree heavier']], ['Anker is een van die take van wortels.', 'Anchoring is one of the jobs of roots.']),
    k(5, ['ŉ Plant het swak blare maar gesonde wortels en stam. Watter probleem sal dit hê?', 'A plant has weak leaves but healthy roots and stem. What problem will it have?'], ['Min kos, want die kosmakers werk nie goed nie', 'Little food, because the food-makers work badly'], [['Dit kan nie water opneem nie, want die blare is swak', 'It cannot take up water, because the leaves are weak'], ['Dit kan nie regop staan nie, want die blare is swak', 'It cannot stand up, because the leaves are weak'], ['Dit kan nie nuwe wortels groei nie, want die blare is swak', 'It cannot grow new roots, because the leaves are weak']], ['Blare maak die kos; wortels en stam doen ander werk.', 'Leaves make the food; roots and stem do other jobs.']),
    k(5, ['Watter reeks kos is in die volgorde: wortel, stam, blaar, blom, vrug, saad?', 'Which list of foods is in the order: root, stem, leaf, flower, fruit, seed?'], ['Beet, suikerriet, spinasie, blomkool, appel, ertjie', 'Beetroot, sugar cane, spinach, cauliflower, apple, pea'], [['Karot, spinasie, suikerriet, broccoli, ertjie, appel', 'Carrot, spinach, sugar cane, broccoli, pea, apple'], ['Suikerriet, beet, blomkool, spinasie, appel, ertjie', 'Sugar cane, beetroot, cauliflower, spinach, apple, pea'], ['Beet, spinasie, suikerriet, appel, blomkool, ertjie', 'Beetroot, spinach, sugar cane, apple, cauliflower, pea']], ['Beet = wortel, suikerriet = stam, spinasie = blaar, blomkool = blom, appel = vrug, ertjie = saad.', 'Beetroot = root, sugar cane = stem, spinach = leaf, cauliflower = flower, apple = fruit, pea = seed.']),
    k(5, ['Hoekom help dit die plant dat diere die vrugte eet?', 'Why does it help the plant when animals eat its fruits?'], ['Die diere dra die sade ver weg, waar nuwe plante kan groei', 'The animals carry the seeds far away, where new plants can grow'], [['Die plant kry kos van die diere wat sy vrugte eet en dit gebruik', 'The plant gets food from the animals that eat its fruits and use it'], ['Die vrug word dadelik weer gevorm sodat daar altyd vrugte is', 'The fruit is formed again at once so that there are always fruits'], ['Die wortels word sterker as diere die vrugte opeet en wegdra', 'The roots become stronger when animals eat the fruits and carry them away']], ['Sade wat ver van die ouerplant val, het meer ruimte en lig.', 'Seeds that fall far from the parent plant have more space and light.']),
  ],
};

// ───────────────────────── Unit 16: the bodies of animals ─────────────────────────

const SPRINGBOK = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<rect x="0" y="246" width="400" height="54" fill="#ead9a2" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2"><path d="M262 170 L274 170 L272 244 L263 244Z" fill="#d9a468"/><path d="M118 160 C124 190 132 214 126 244 L137 244 C143 214 150 190 152 160Z" fill="#d9a468"/><path d="M146 160 C150 190 156 214 150 244 L161 244 C166 214 172 190 176 160Z" fill="#e8b77a"/><path d="M280 170 L292 170 L290 244 L281 244Z" fill="#e8b77a"/></g>
<g fill="#4a3a2e" stroke="#333" stroke-width="1.5"><path d="M263 244 h10 l2 8 h-14z"/><path d="M281 244 h10 l2 8 h-14z"/><path d="M126 244 h11 l2 8 h-15z"/><path d="M150 244 h11 l2 8 h-15z"/></g>
<path d="M104 142 C108 108 168 102 228 108 C262 112 288 124 294 152 C296 182 262 196 222 196 C170 200 120 190 108 168Z" fill="#e8b77a" stroke="#333" stroke-width="2.5"/>
<path d="M114 168 C150 192 250 194 290 168 C262 182 142 184 114 168Z" fill="#fffaf0"/>
<path d="M110 158 C142 168 262 170 294 158 C262 176 142 176 110 158Z" fill="#8b5a2b"/>
<path d="M262 120 C274 98 288 80 298 64 L328 80 C318 104 304 130 290 152Z" fill="#e8b77a" stroke="#333" stroke-width="2.5"/>
<path d="M294 66 C304 48 334 52 356 78 C360 88 352 96 342 95 C326 94 308 88 296 80Z" fill="#e8b77a" stroke="#333" stroke-width="2.5"/>
<path d="M304 58 C324 56 344 72 352 86" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/>
<circle cx="353" cy="88" r="4.5" fill="#333"/>
<circle cx="326" cy="68" r="4.5" fill="#333"/><circle cx="327.5" cy="66.5" r="1.4" fill="#fff"/>
<ellipse cx="300" cy="54" rx="6" ry="15" transform="rotate(-38 300 54)" fill="#d9a468" stroke="#333" stroke-width="2"/>
<g fill="none" stroke="#333" stroke-width="5.5" stroke-linecap="round"><path d="M312 54 C302 34 320 22 310 8"/><path d="M322 56 C318 38 336 26 330 10"/></g>
<g fill="none" stroke="#a89a82" stroke-width="2.8" stroke-linecap="round"><path d="M312 54 C302 34 320 22 310 8"/><path d="M322 56 C318 38 336 26 330 10"/></g>
<path d="M105 128 C92 130 84 144 88 160 C100 152 108 142 108 134Z" fill="#8b5a2b" stroke="#333" stroke-width="2"/>`;

const U16: Unit = {
  id: 'body-animal-bodies',
  title: B('Diere se liggaamsbou', 'The bodies of animals'),
  blurb: B('Vere, vagte, vinne, tande: hoe pas ŉ dier se liggaam by sy lewe?', 'Feathers, fur, fins, teeth: how does an animal’s body fit its life?'),
  pic: 'deer',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Structures of plants and animals (parts of an animal)' }],
  pages: [
    {
      title: B('Dele van ŉ dier en hul werk', 'The parts of an animal and their jobs'),
      text: B(
        'Die meeste diere het ŉ kop, ŉ lyf, ledemate (bene, vlerke of vinne) en dikwels ŉ stert. Elke deel het ŉ werk. Die kop het die oë, ore, neus en mond om die wêreld waar te neem en kos te eet. Ledemate laat die dier beweeg.\n\nDie oë staan by gejagde diere, soos ŉ springbok, aan die kante van die kop, sodat hulle gevaar van byna alle kante kan sien. Jagters, soos ŉ leeu, het hul oë vooraan om afstand te kan skat.',
        'Most animals have a head, a body, limbs (legs, wings or fins) and often a tail. Each part has a job. The head holds the eyes, ears, nose and mouth to notice the world and to eat food. Limbs let the animal move.\n\nIn hunted animals, such as a springbok, the eyes are on the sides of the head so that they can see danger from almost all around. Hunters, such as a lion, have their eyes at the front to judge distance.',
      ),
      pic: 'lion',
    },
    {
      title: B('Liggaamsbedekking', 'Body coverings'),
      text: B(
        'Elke dier se liggaam het ŉ bedekking wat dit beskerm. Soogdiere het hare of pels. Voëls het vere. Visse en reptiele, soos slange en akkedisse, het skubbe. ŉ Padda het ŉ gladde, klam vel. ŉ Skilpad en ŉ slakkie het ŉ dop. Insekte en krappe het ŉ harde buitenste skelet.\n\nBedekkings hou die dier warm of droog, beskerm teen vyande, en help soms om weg te steek.',
        'Every animal’s body has a covering that protects it. Mammals have hair or fur. Birds have feathers. Fish and reptiles, such as snakes and lizards, have scales. A frog has smooth, moist skin. A tortoise and a snail have a shell. Insects and crabs have a hard outer skeleton.\n\nCoverings keep the animal warm or dry, protect against enemies and sometimes help it to hide.',
      ),
      pic: 'turtle',
      fun: B('ŉ Springbok se wit rugkuif gaan oop as dit “pronk”: dit spring reguit op met al vier pote.', 'A springbok’s white back crest opens when it “pronks”: it jumps straight up with all four legs.'),
    },
    {
      title: B('Hoe diere beweeg', 'How animals move'),
      text: B(
        'Verskillende diere gebruik verskillende liggaamsdele om te beweeg. ŉ Springbok hardloop op bene met hoewe, ŉ arend vlieg met vlerke, ŉ vis swem met vinne en ŉ slang gly op sy buik.\n\nDie dele lyk anders, maar hulle doen dieselfde werk: hulle laat die dier beweeg. ŉ Pikkewyn se vlerke is soos vlerkvinne (flippers) gevorm, sodat hy onder water kan “vlieg”.',
        'Different animals use different body parts to move. A springbok runs on legs with hooves, an eagle flies with wings, a fish swims with fins and a snake glides on its belly.\n\nThe parts look different, but they do the same job: they let the animal move. A penguin’s wings are shaped like flippers, so it can “fly” under water.',
      ),
      pic: 'penguin',
    },
    {
      title: B('Monde, tande en snawels', 'Mouths, teeth and beaks'),
      text: B(
        'Die vorm van ŉ mond wys wat die dier eet. ŉ Leeu het skerp, spits tande om vleis te skeur. ŉ Sebra het breë, plat tande om gras te maal.\n\nVoëls het snawels in baie vorms. ŉ Arend se haaksnawel skeur vleis. ŉ Visvanger se lang, spits snawel vang visse. ŉ Suikerbekkie se dun, geboë snawel drink neektar uit blomme. ŉ Vink se kort, dik snawel kraak sade.',
        'The shape of a mouth shows what an animal eats. A lion has sharp, pointed teeth to tear meat. A zebra has broad, flat teeth to grind grass.\n\nBirds have beaks in many shapes. An eagle’s hooked beak tears meat. A kingfisher’s long, pointed beak catches fish. A sunbird’s thin, curved beak drinks nectar from flowers. A finch’s short, thick beak cracks seeds.',
      ),
      pic: 'eagle',
    },
    {
      title: B('Die springbok van naby', 'The springbok up close'),
      text: B(
        'Kyk hoe die springbok se liggaam by sy lewe op oop vlaktes pas. Tik op die kolletjies.',
        'See how the springbok’s body fits its life on open plains. Tap the dots.',
      ),
      diagram: {
        svg: SPRINGBOK,
        parts: [
          { id: 'horns', x: 318, y: 26, name: B('Horings', 'Horns'), info: B('Beide mannetjies en wyfies het horings; dit word gebruik om te veg en te verdedig.', 'Both males and females have horns; they are used for fighting and defence.') },
          { id: 'ear', x: 299, y: 52, name: B('Oor', 'Ear'), info: B('Groot ore hoor ŉ leeu al van ver af.', 'Big ears hear a lion from far away.') },
          { id: 'eye', x: 330, y: 68, name: B('Oog', 'Eye'), info: B('Oë aan die kante van die kop gee ŉ wye uitsig om gevaar raak te sien.', 'Eyes on the sides of the head give a wide view to spot danger.') },
          { id: 'mouth', x: 349, y: 90, name: B('Mond', 'Mouth'), info: B('Plat kiestande maal gras en blare; die voortande knip dit af.', 'Flat back teeth grind grass and leaves; the front teeth snip them off.') },
          { id: 'fur', x: 200, y: 136, name: B('Pels', 'Fur'), info: B('Kort hare hou warm en help die bok om in die droë veld weg te steek.', 'Short hair keeps the animal warm and helps it to hide in the dry veld.') },
          { id: 'leg', x: 268, y: 208, name: B('Been', 'Leg'), info: B('Lang, dun bene laat dit vinnig hardloop en hoog spring.', 'Long, thin legs let it run fast and jump high.') },
          { id: 'hoof', x: 286, y: 248, name: B('Hoef', 'Hoof'), info: B('ŉ Harde hoef beskerm die voet en gryp die grond.', 'A hard hoof protects the foot and grips the ground.') },
          { id: 'tail', x: 94, y: 143, name: B('Stert', 'Tail'), info: B('Die stert jaag vlieë weg en wys ander bokke ŉ waarskuwing.', 'The tail swishes flies away and signals a warning to other springbok.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Watter bedekking het voëls?', 'Which covering do birds have?'], ['Vere, soos ŉ arend', 'Feathers, like an eagle'], [['Pels, soos ŉ leeu', 'Fur, like a lion'], ['Skubbe, soos ŉ vis', 'Scales, like a fish'], ['ŉ Harde dop, soos ŉ skilpad', 'A hard shell, like a tortoise']], ['Voëls is die enigste diere met vere.', 'Birds are the only animals with feathers.'], 'bird'),
    k(1, ['Watter dier het ŉ dop?', 'Which animal has a shell?'], ['ŉ Skilpad', 'A tortoise'], [['ŉ Springbok', 'A springbok'], ['ŉ Volstruis', 'An ostrich'], ['ŉ Padda', 'A frog']], ['ŉ Skilpad se dop beskerm sy sagte lyf.', 'A tortoise’s shell protects its soft body.'], 'turtle'),
    k(1, ['Waarmee swem ŉ vis?', 'What does a fish swim with?'], ['Vinne', 'Fins'], [['Vlerke', 'Wings'], ['Hoewe', 'Hooves'], ['Horings', 'Horns']], ['Vinne stoot ŉ vis deur die water.', 'Fins push a fish through the water.'], 'fish'),
    k(1, ['Waarmee vlieg ŉ arend?', 'What does an eagle fly with?'], ['Sy vlerke', 'Its wings'], [['Sy snawel, wat gebuig en skerp is', 'Its beak, which is hooked and sharp'], ['Sy kloue, wat sterk en skerp is', 'Its claws, which are strong and sharp'], ['Sy oë, wat baie skerp sien', 'Its eyes, which see very sharply']], ['Vlerke dra die voël deur die lug.', 'Wings carry the bird through the air.'], 'eagle'),
    k(2, ['Wat doen pels vir ŉ springbok?', 'What does fur do for a springbok?'], ['Dit hou hom warm en beskerm sy vel', 'It keeps him warm and protects his skin'], [['Dit laat hom onder water swem soos ŉ vis', 'It lets him swim under water like a fish'], ['Dit laat hom vlieg soos ŉ voël', 'It lets him fly like a bird'], ['Dit maak ŉ harde geluid as hy bang is', 'It makes a loud sound when he is scared']], ['Hare bedek die liggaam en hou warm.', 'Hair covers the body and keeps it warm.']),
    k(2, ['Watter dier se liggaam is met skubbe bedek?', 'Which animal’s body is covered with scales?'], ['ŉ Slang', 'A snake'], [['ŉ Leeu', 'A lion'], ['ŉ Springbok', 'A springbok'], ['ŉ Sebra', 'A zebra']], ['Slange is reptiele met skubbe; die ander drie het pels.', 'Snakes are reptiles with scales; the other three have fur.'], 'snake'),
    k(2, ['Hoe lyk ŉ sebra se tande en hoekom?', 'What do a zebra’s teeth look like and why?'], ['Breed en plat, om gras te maal', 'Broad and flat, to grind grass'], [['Skerp en spits, om vleis te skeur', 'Sharp and pointed, to tear meat'], ['Lank en dun, om neektar te suig', 'Long and thin, to suck nectar'], ['ŉ Sebra het geen tande nie', 'A zebra has no teeth']], ['Grasvreters het plat kiestande.', 'Grass-eaters have flat back teeth.'], 'zebra'),
    k(2, ['Watter dier gly op sy buik oor die grond?', 'Which animal glides on its belly over the ground?'], ['ŉ Slang', 'A snake'], [['ŉ Arend', 'An eagle'], ['ŉ Springbok', 'A springbok'], ['ŉ Vis', 'A fish']], ['Slange het geen bene nie en gly.', 'Snakes have no legs and glide.']),
    k(2, ['Wat help ŉ springbok om vinnig te hardloop?', 'What helps a springbok to run fast?'], ['Lang, dun bene met hoewe', 'Long, thin legs with hooves'], [['Sy lang horings wat agteroor wys', 'His long horns that point backwards'], ['Sy kort stert wat hy swaai as hy hardloop', 'His short tail that he swings as he runs'], ['Sy groot ore wat hy plat teen sy kop druk', 'His big ears that he presses flat against his head']], ['Lang bene gee groot treë en hoewe gryp die grond.', 'Long legs give big strides and hooves grip the ground.']),
    k(2, ['ŉ Suikerbekkie het ŉ dun, geboë snawel. Waarvoor is dit die beste?', 'A sunbird has a thin, curved beak. What is it best for?'], ['Om neektar uit blomme te drink', 'For drinking nectar from flowers'], [['Om harde sade oop te kraak en te eet', 'For cracking hard seeds open and eating them'], ['Om vleis van ŉ prooi af te skeur', 'For tearing meat off its prey'], ['Om visse onder die water te vang', 'For catching fish under the water']], ['Die dun snawel pas in die blom in.', 'The thin beak fits into the flower.']),
    k(3, ['ŉ Voël vlieg met vlerke, ŉ vis swem met vinne. Wat het vlerke en vinne gemeen?', 'A bird flies with wings, a fish swims with fins. What do wings and fins have in common?'], ['Albei laat die dier beweeg', 'Both let the animal move'], [['Albei het vere', 'Both have feathers'], ['Albei word gebruik om te eet', 'Both are used for eating'], ['Albei is met skubbe bedek', 'Both are covered with scales']], ['Dieselfde werk (beweeg), verskillende liggaamsdele.', 'The same job (moving), different body parts.']),
    k(3, ['Hoekom het ŉ arend ŉ haakvormige snawel?', 'Why does an eagle have a hooked beak?'], ['Om vleis te skeur', 'To tear meat'], [['Om sade te kraak', 'To crack seeds'], ['Om neektar te drink', 'To drink nectar'], ['Om water te filter', 'To filter water']], ['Die haak sny en skeur voedsel soos ŉ mes.', 'The hook cuts and tears food like a knife.'], 'eagle'),
    k(3, ['Watter paar is reg?', 'Which pair is correct?'], ['Skilpad – dop', 'Tortoise – shell'], [['Pikkewyn – skubbe', 'Penguin – scales'], ['Slang – pels', 'Snake – fur'], ['Leeu – vere', 'Lion – feathers']], ['Pikkewyn het vere, slang het skubbe, leeu het pels.', 'A penguin has feathers, a snake has scales, a lion has fur.']),
    k(3, ['ŉ Voël het ŉ kort, dik, sterk snawel. Watter kos pas hierby?', 'A bird has a short, thick, strong beak. Which food fits this?'], ['Harde sade', 'Hard seeds'], [['Neektar uit lang blomme', 'Nectar from long flowers'], ['Groot stukke vleis', 'Large pieces of meat'], ['Visse in diep water', 'Fish in deep water']], ['ŉ Sterk snawel kraak sade oop.', 'A strong beak cracks seeds open.']),
    k(3, ['ŉ Visvanger duik in water. Hoe help sy lang, spits snawel hom?', 'A kingfisher dives into water. How does its long, pointed beak help it?'], ['Hy vang visse daarmee', 'He catches fish with it'], [['Hy kraak sade daarmee', 'He cracks seeds with it'], ['Hy drink neektar daarmee', 'He drinks nectar with it'], ['Hy skeur aas daarmee', 'He tears carcasses with it']], ['Die spits snawel steek soos ŉ spies in die vis.', 'The pointed beak stabs the fish like a spear.']),
    k(3, ['Hoekom is ŉ skilpad se dop nuttig?', 'Why is a tortoise’s shell useful?'], ['Dit beskerm sy sagte lyf', 'It protects his soft body'], [['Dit laat hom hoog in die lug vlieg', 'It lets him fly high in the air'], ['Dit laat hom baie vinnig oor die veld hardloop', 'It lets him run very fast across the veld'], ['Dit help hom om kos van ver af te ruik', 'It helps him to smell food from far away']], ['ŉ Harde dop is soos ŉ vesting.', 'A hard shell is like a fortress.']),
    k(4, ['Waarom het ŉ springbok se oë aan die kante van sy kop?', 'Why are a springbok’s eyes on the sides of its head?'], ['Hy kan byna rondom sien en gevaar sien kom', 'He can see almost all around and spot danger coming'], [['Hy kan in die donker beter sien as ander diere', 'He can see in the dark better than other animals'], ['Hy kan net reguit vorentoe sien en moet sy kop draai', 'He can only see straight ahead and must turn his head'], ['Hy kan veel beter as ander diere ruik en proe', 'He can smell and taste much better than other animals']], ['Gejagte diere het wye sig; jagters het hul oë vooraan.', 'Hunted animals need wide vision; hunters have their eyes in front.']),
    k(4, ['ŉ Dier het skerp, spits tande, oë vooraan en sterk kloue. Wat is dit waarskynlik?', 'An animal has sharp, pointed teeth, eyes at the front and strong claws. What is it probably?'], ['ŉ Jagter wat vleis eet', 'A hunter that eats meat'], [['ŉ Grasvreter wat in ŉ kudde loop', 'A grass-eater that lives in a herd'], ['ŉ Neektardrinker wat blomme besoek', 'A nectar drinker that visits flowers'], ['ŉ Saadvreter wat in bome woon', 'A seed-eater that lives in trees']], ['Spits tande en kloue skeur vleis; vooroë skat afstand.', 'Pointed teeth and claws tear meat; front eyes judge distance.']),
    k(4, ['Watter twee diere is op dieselfde manier bedek?', 'Which two animals are covered in the same way?'], ['ŉ Akkedis en ŉ slang', 'A lizard and a snake'], [['ŉ Padda en ŉ akkedis', 'A frog and a lizard'], ['ŉ Skilpad en ŉ hoender', 'A tortoise and a chicken'], ['ŉ Leeu en ŉ krap', 'A lion and a crab']], ['Albei is reptiele met skubbe; die ander pare het verskillende bedekkings.', 'Both are reptiles with scales; the other pairs have different coverings.']),
    k(4, ['ŉ Pikkewyn is ŉ voël, maar dit swem. Wat sê dit van sy vlerke?', 'A penguin is a bird, yet it swims. What does this say about its wings?'], ['Hulle het die vorm van vlerkvinne, wat pas by swem', 'They are shaped like flippers, which suits swimming'], [['Hulle is eintlik die vinne van ŉ vis wat in voëls verander het', 'They are really the fins of a fish that turned into a bird'], ['Hulle kan net gebruik word om te vlieg, nie om te swem nie', 'They can only be used for flying, never for swimming'], ['Hulle is nie regte vlerke nie, want ŉ pikkewyn is nie ŉ voël nie', 'They are not real wings, because a penguin is not a bird']], ['Dieselfde liggaamsdeel kan by ŉ ander lewenswyse pas.', 'The same body part can be shaped for another way of life.'], 'penguin'),
    k(4, ['Watter stel eienskappe pas by ŉ sebra (ŉ grasvreter)?', 'Which set of features fits a zebra (a grass-eater)?'], ['Oë aan die kante, plat tande, hoewe', 'Eyes on the sides, flat teeth, hooves'], [['Oë vooraan, spits tande, kloue', 'Eyes in front, pointed teeth, claws'], ['Oë aan die kante, spits tande, kloue', 'Eyes on the sides, pointed teeth, claws'], ['Oë vooraan, plat tande, hoewe', 'Eyes in front, flat teeth, hooves']], ['Sebras vreet gras en word gejag.', 'Zebras eat grass and are hunted.']),
    k(5, ['Hoekom sal ŉ arend se haaksnawel sleg wees om neektar te drink?', 'Why would an eagle’s hooked beak be poor for drinking nectar?'], ['Neektar sit diep in klein blomme en vra ŉ dun, lang snawel', 'Nectar is deep in small flowers and needs a thin, long beak'], [['Neektar is te warm en sal die arend se snawel brand tydens drink', 'Nectar is too hot and would burn the eagle\'s beak when drinking'], ['ŉ Arend het geen mond nie en kan dus niks drink of eet nie', 'An eagle has no mouth, so it cannot drink or eat anything'], ['Haaksnawels kan nie oopgaan nie, so niks kom ooit daarin nie', 'Hooked beaks cannot open, so nothing ever gets inside them']], ['Die snawelvorm pas by die kos.', 'The beak shape suits the food.']),
    k(5, ['Watter dier se manier van beweeg sal die slegste werk op ŉ droë grasvlakte?', 'Which animal’s way of moving would work worst on a dry grassy plain?'], ['ŉ Vis wat met vinne swem', 'A fish that swims with fins'], [['ŉ Springbok met sy vinnige hoewe', 'A springbok with his swift hooves'], ['ŉ Volstruis met sy lang, sterk bene', 'An ostrich with its long, strong legs'], ['ŉ Slang wat gly oor die grond', 'A snake that glides over the ground']], ['Vinne werk net in water.', 'Fins only work in water.']),
    k(5, ['Watter dier bewys dat die stelling “Alle diere met vlerke is voëls” verkeerd is?', 'Which animal proves that the claim “All animals with wings are birds” is wrong?'], ['ŉ Heuningby', 'A honeybee'], [['ŉ Arend', 'An eagle'], ['ŉ Volstruis', 'An ostrich'], ['ŉ Visvanger', 'A kingfisher']], ['ŉ By het vlerke maar geen vere nie en is ŉ insek.', 'A bee has wings but no feathers and is an insect.'], 'honeybee'),
  ],
};

// ───────────────────────── Unit 17: germination and growth ─────────────────────────

const POT = (cx: number) => `<path d="M${cx - 32} 196 L${cx + 32} 196 L${cx + 24} 272 L${cx - 24} 272Z" fill="#d97b4a" stroke="#333" stroke-width="2.5"/><rect x="${cx - 36}" y="188" width="72" height="12" rx="3" fill="#c46a3b" stroke="#333" stroke-width="2.5"/><rect x="${cx - 31}" y="182" width="62" height="8" fill="#7a5230" stroke="#333" stroke-width="1.5"/>`;
const POTS = `
<rect x="0" y="0" width="400" height="300" fill="#f6f1e4"/>
<rect x="268" y="10" width="124" height="280" rx="10" fill="#4a4a52" opacity=".38" stroke="#333" stroke-width="2" stroke-dasharray="6 5"/>
<g fill="#ffe27a" stroke="#333" stroke-width="2"><circle cx="70" cy="30" r="12"/><circle cx="200" cy="30" r="12"/></g>
<g fill="#7fc4ec" stroke="#333" stroke-width="1.5"><path d="M30 70 q4 -9 8 0 a4.5 4.5 0 1 1 -8 0z"/><path d="M104 62 q4 -9 8 0 a4.5 4.5 0 1 1 -8 0z"/><path d="M26 110 q4 -9 8 0 a4.5 4.5 0 1 1 -8 0z"/><path d="M108 100 q4 -9 8 0 a4.5 4.5 0 1 1 -8 0z"/></g>
${POT(70)}${POT(200)}${POT(330)}
<path d="M70 184 C70 160 70 130 70 98" fill="none" stroke="#5fbf63" stroke-width="7" stroke-linecap="round"/>
<g fill="#5fbf63" stroke="#333" stroke-width="2"><path d="M70 150 C46 140 34 150 32 164 C52 170 66 162 70 150Z"/><path d="M70 132 C94 120 108 128 110 142 C90 150 74 144 70 132Z"/><path d="M70 112 C52 98 40 104 38 116 C54 124 66 120 70 112Z"/><path d="M70 100 C86 84 100 88 102 100 C88 108 74 106 70 100Z"/></g>
<path d="M200 184 C200 172 206 162 214 156" fill="none" stroke="#b89b5e" stroke-width="5" stroke-linecap="round"/>
<g fill="#c9a96a" stroke="#333" stroke-width="2"><path d="M200 178 C186 180 172 190 170 200 C184 202 196 192 200 178Z" transform="rotate(30 200 178)"/><path d="M212 160 C224 158 236 168 236 180 C224 182 214 174 212 160Z"/></g>
<path d="M330 184 C330 150 332 110 334 70 C336 60 342 56 346 62" fill="none" stroke="#f1e48a" stroke-width="4" stroke-linecap="round"/>
<g fill="#f6efb0" stroke="#333" stroke-width="1.5"><ellipse cx="326" cy="120" rx="8" ry="4" transform="rotate(-30 326 120)"/><ellipse cx="342" cy="96" rx="8" ry="4" transform="rotate(30 342 96)"/><ellipse cx="350" cy="68" rx="8" ry="4" transform="rotate(40 350 68)"/></g>`;

const STAGE_X = [14, 92, 170, 248, 326];
const stagePanel = (i: number, inner: string) => `<rect x="${STAGE_X[i]}" y="40" width="64" height="230" rx="6" fill="#dcb98c" stroke="#333" stroke-width="2"/><rect x="${STAGE_X[i]}" y="40" width="64" height="66" rx="6" fill="#e6f4fb" stroke="#333" stroke-width="2"/><rect x="${STAGE_X[i]}" y="100" width="64" height="8" fill="#8fcf72" stroke="#333" stroke-width="1.5"/>${inner}`;
const GERM = `
<rect x="0" y="0" width="400" height="300" fill="#fffaf0"/>
${stagePanel(0, `<ellipse cx="46" cy="190" rx="13" ry="8" fill="#b9854e" stroke="#333" stroke-width="2"/>`)}
${stagePanel(1, `<ellipse cx="124" cy="190" rx="18" ry="12" fill="#d3a46c" stroke="#333" stroke-width="2"/><g fill="#7fc4ec"><circle cx="104" cy="170" r="2.5"/><circle cx="146" cy="172" r="2.5"/><circle cx="110" cy="214" r="2.5"/><circle cx="142" cy="212" r="2.5"/></g>`)}
${stagePanel(2, `<ellipse cx="202" cy="168" rx="18" ry="12" fill="#d3a46c" stroke="#333" stroke-width="2"/><path d="M210 178 C218 196 212 220 206 240" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M210 178 C218 196 212 220 206 240" fill="none" stroke="#333" stroke-width="1.2"/>`)}
${stagePanel(3, `<ellipse cx="280" cy="150" rx="14" ry="9" fill="#d3a46c" stroke="#333" stroke-width="2"/><path d="M286 156 C294 180 290 214 284 252" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M286 156 C294 180 290 214 284 252" fill="none" stroke="#333" stroke-width="1.2"/><path d="M272 146 C264 128 268 110 280 104" fill="none" stroke="#8fcf72" stroke-width="5" stroke-linecap="round"/>`)}
${stagePanel(4, `<path d="M358 160 C358 140 358 120 358 84" fill="none" stroke="#5fbf63" stroke-width="5" stroke-linecap="round"/><g fill="#5fbf63" stroke="#333" stroke-width="2"><path d="M358 90 C342 78 334 84 334 94 C346 100 356 98 358 90Z"/><path d="M358 90 C374 76 384 84 384 94 C372 100 360 98 358 90Z"/></g><ellipse cx="358" cy="166" rx="9" ry="6" fill="#c9a06a" stroke="#333" stroke-width="2"/><g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"><path d="M358 170 C360 196 358 226 356 258"/><path d="M358 190 C344 196 336 208 334 226"/><path d="M359 205 C374 212 380 224 382 240"/></g>`)}`;

const U17: Unit = {
  id: 'body-germination-and-growth',
  title: B('Ontkieming en plantgroei', 'Germination and plant growth'),
  blurb: B('Hoe word ŉ droë saadjie ŉ plant, en wat het dit nodig?', 'How does a dry little seed become a plant, and what does it need?'),
  pic: 'potted-plant',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: What plants need to grow' }],
  pages: [
    {
      title: B('Wat plante nodig het', 'What plants need'),
      text: B(
        'ŉ Plant wat groei, het lig, water en lug nodig. Die blare vang die lig, die wortels suig water op en die blare neem lug in.\n\nŉ Saad het iets anders nodig om te begin groei, ontkieming genoem: water en warmte. Die meeste sade het nie lig nodig om te ontkiem nie en kan onder die grond in die donker begin. Wanneer die blaartjies bo die grond uitkom, het die plantjie lig nodig.',
        'A growing plant needs light, water and air. The leaves catch the light, the roots take up water and the leaves take in air.\n\nA seed needs something different to start growing, called germination: water and warmth. Most seeds do not need light to germinate and can start underground in the dark. Once the little leaves come above the ground, the seedling needs light.',
      ),
      pic: 'sunflower',
    },
    {
      title: B('Hoe ŉ saad ontkiem', 'How a seed germinates'),
      text: B(
        'Eers suig die droë saad water op en swel. Die saadvel bars oop. Dan groei die wortel eerste uit en gaan na onder. Daarna groei die lootjie boontoe, dikwels gebuig soos ŉ haak om deur die grond te stoot.\n\nIn die begin leef die plantjie van kos wat in die saad opgebêre is. Eers as die blaartjies oopgaan en lig kry, kan dit self kos maak.',
        'First the dry seed takes in water and swells. The seed coat splits open. Then the root grows out first and goes down. Next the shoot grows upwards, often bent like a hook to push through the soil.\n\nAt first the seedling lives on food stored in the seed. Only when the little leaves open and get light can it make its own food.',
      ),
      diagram: {
        svg: GERM,
        parts: [
          { id: 's1', x: 46, y: 190, name: B('1. Droë saad', '1. Dry seed'), info: B('Die saad is lewend, maar rus. Dit wag vir water en warmte.', 'The seed is alive but resting. It waits for water and warmth.') },
          { id: 's2', x: 124, y: 190, name: B('2. Saad swel', '2. Seed swells'), info: B('Dit suig water op en swel.', 'It takes in water and swells.') },
          { id: 's3', x: 202, y: 168, name: B('3. Wortel verskyn', '3. Root appears'), info: B('Die saadvel bars en die wortel groei eerste na onder.', 'The seed coat splits and the root grows first, downwards.') },
          { id: 's4', x: 280, y: 130, name: B('4. Lootjie groei', '4. Shoot grows'), info: B('Die lootjie buig soos ŉ haak en stoot deur die grond.', 'The shoot bends like a hook and pushes through the soil.') },
          { id: 's5', x: 358, y: 100, name: B('5. Saailing', '5. Seedling'), info: B('Die blaartjies gaan oop en vang lig. Sywortels groei.', 'The little leaves open and catch light. Side roots grow.') },
        ],
      },
    },
    {
      title: B('ŉ Regverdige toets', 'A fair test'),
      text: B(
        'Om te toets wat plante nodig het, plant ons dieselfde soort saad in dieselfde grond in drie potte. Ons verander net één ding: pot 1 kry alles, pot 2 kry geen water nie, pot 3 staan in die donker.\n\nAl die ander dinge bly dieselfde. Dit is ŉ regverdige toets. As jy twee dinge verander, weet jy nie watter een die verskil gemaak het nie.',
        'To test what plants need, we plant the same kind of seed in the same soil in three pots. We change only one thing: pot 1 gets everything, pot 2 gets no water, pot 3 stands in the dark.\n\nAll the other things stay the same. This is a fair test. If you change two things, you do not know which one made the difference.',
      ),
      diagram: {
        svg: POTS,
        parts: [
          { id: 'ok', x: 70, y: 110, name: B('Pot 1: alles', 'Pot 1: everything'), info: B('Lig, water en lug: die plant is groen, stewig en groei goed.', 'Light, water and air: the plant is green, sturdy and grows well.') },
          { id: 'dry', x: 214, y: 158, name: B('Pot 2: geen water', 'Pot 2: no water'), info: B('Sonder water verdroog die plant: dit is klein en slap, en die blare word bruin.', 'Without water the plant dries out: it is small and limp and the leaves turn brown.') },
          { id: 'dark', x: 330, y: 100, name: B('Pot 3: geen lig', 'Pot 3: no light'), info: B('In die donker groei die plant lank, dun en bleek geel. Dit gebruik sy bêrekos op en sterf later.', 'In the dark the plant grows long, thin and pale yellow. It uses up its stored food and dies later.') },
          { id: 'soil', x: 200, y: 232, name: B('Dieselfde pot en grond', 'The same pot and soil'), info: B('Pot, grond, saad en temperatuur is dieselfde: net een ding verskil.', 'Pot, soil, seed and temperature are the same: only one thing is different.') },
        ],
      },
    },
    {
      title: B('Nuwe plante sonder saad', 'New plants without seeds'),
      text: B(
        'Plante kan ook uit steggies groei. ŉ Steggie is ŉ stuk stam (of blaar) wat jy van ŉ plant afsny. Steek jy dit in klam grond of water, groei daar wortels aan die sny-end en ŉ nuwe plant ontstaan.\n\nSpekboom, malvas en baie vetplante groei maklik uit steggies. Die nuwe plant is presies soos die ouerplant.',
        'Plants can also grow from cuttings. A cutting is a piece of stem (or leaf) that you cut from a plant. Put it into moist soil or water and roots grow at the cut end, so a new plant appears.\n\nSpekboom, geraniums and many succulents grow easily from cuttings. The new plant is just like the parent plant.',
      ),
      pic: 'potted-plant',
    },
    {
      title: B('Groei meet en aanteken', 'Measuring and recording growth'),
      text: B(
        'Om groei te meet, tel ons die blare en meet die hoogte van die stam met ŉ liniaal, in sentimeter (cm). Ons skryf die getalle in ŉ tabel en teken ŉ staafgrafiek.\n\nVoorbeeld van ŉ boontjie-saailing: dag 4: 2 cm, dag 8: 6 cm, dag 12: 11 cm, dag 16: 15 cm. Vergelyk die verskil tussen die dae om te sien wanneer dit die vinnigste gegroei het.',
        'To measure growth, we count the leaves and measure the height of the stem with a ruler, in centimetres (cm). We write the numbers in a table and draw a bar graph.\n\nExample of a bean seedling: day 4: 2 cm, day 8: 6 cm, day 12: 11 cm, day 16: 15 cm. Compare the difference between the days to see when it grew fastest.',
      ),
      pic: 'straight-ruler',
    },
  ],
  asks: [
    k(1, ['Watter drie dinge het plante nodig om te groei?', 'Which three things do plants need to grow?'], ['Lig, water en lug', 'Light, water and air'], [['Donker, sand en sout', 'Darkness, sand and salt'], ['Suiker, olie en geraas', 'Sugar, oil and noise'], ['Ys, wind en klippe', 'Ice, wind and stones']], ['Die plant vang lig, suig water op en neem lug in.', 'The plant catches light, takes up water and takes in air.']),
    k(1, ['Wat het ŉ saad nodig om te ontkiem?', 'What does a seed need to germinate?'], ['Water en warmte', 'Water and warmth'], [['Net lig, sonder water of warmte', 'Only light, without water or warmth'], ['Kunsmis en direkte son', 'Fertiliser and direct sun'], ['Ys en volslae donkerte', 'Ice and complete darkness']], ['Water en warmte laat die saad wakker word.', 'Water and warmth wake the seed.'], 'seedling'),
    k(1, ['Watter deel kom eerste uit ŉ ontkiemende saad?', 'Which part comes out first from a germinating seed?'], ['Die wortel', 'The root'], [['Die eerste blaar met sy groen kleur', 'The first leaf with its green colour'], ['Die blom met sy kleurvolle blare', 'The flower with its coloured petals'], ['Die vrug met sy nuwe sade', 'The fruit with its new seeds']], ['Die wortel gaan eerste na onder om water te kry.', 'The root goes down first to get water.']),
    k(1, ['Wat beteken ontkieming?', 'What does germination mean?'], ['ŉ Saad begin tot ŉ nuwe plant groei', 'A seed starts to grow into a new plant'], [['ŉ Ou plant maak nuwe sade in sy vrugte', 'An old plant makes new seeds in its fruits'], ['ŉ Plant sterf en verrot in die grond', 'A plant dies and rots away in the soil'], ['ŉ Saad word droog en bly vir jare onaangeraak', 'A seed dries out and stays untouched for years']], ['Ontkieming is die begin van ŉ nuwe plant.', 'Germination is the start of a new plant.']),
    k(2, ['Wat doen die wortel nadat dit uitgekom het?', 'What does the root do after it has come out?'], ['Dit groei na onder en suig water op', 'It grows down and takes up water'], [['Dit groei na bo en maak die eerste blare', 'It grows upwards and makes the first leaves'], ['Dit maak ŉ blom wat bo die grond oopgaan', 'It makes a flower that opens above the ground'], ['Dit vang sonlig bo-op die grond vir kos', 'It catches sunlight on top of the ground for food']], ['Wortels groei na onder en soek water.', 'Roots grow downwards and search for water.']),
    k(2, ['ŉ Boontjie lê in ŉ droë, sonnige vensterbank. Sal dit ontkiem?', 'A bean lies in a dry, sunny window sill. Will it germinate?'], ['Nee, want dit kry geen water nie', 'No, because it gets no water'], [['Ja, want dit kry lig', 'Yes, because it gets light'], ['Ja, want sade het net warmte nodig', 'Yes, because seeds need only warmth'], ['Nee, want sade het donker nodig', 'No, because seeds need darkness']], ['Sonder water kan die saad nie swel nie.', 'Without water the seed cannot swell.']),
    k(2, ['Watter gereedskap meet die hoogte van ŉ saailing?', 'Which tool measures the height of a seedling?'], ['ŉ Liniaal', 'A ruler'], [['ŉ Termometer', 'A thermometer'], ['ŉ Maatbeker', 'A measuring jug'], ['ŉ Stophorlosie', 'A stopwatch']], ['Hoogte word in cm met ŉ liniaal gemeet.', 'Height is measured in cm with a ruler.'], 'straight-ruler'),
    k(2, ['Hoe kan ons plantgroei meet?', 'How can we measure plant growth?'], ['Tel die blare en meet die hoogte van die stam', 'Count the leaves and measure the stem height'], [['Tel net die sade wat in die potjie lê en nog nie ontkiem het nie', 'Count only the seeds that lie in the pot and have not yet germinated'], ['Meet die grootte van die potjie waarin die plant groei, met ŉ liniaal', 'Measure the size of the pot the plant grows in, with a ruler'], ['Vra hoe oud die saad is wat jy gesaai het, en hoe lank dit gelê het', 'Ask how old the seed was that you sowed, and how long it was stored']], ['Meer blare en ŉ hoër stam wys groei.', 'More leaves and a taller stem show growth.']),
    k(2, ['ŉ Plant in ŉ donker kas word …', 'A plant kept in a dark cupboard becomes …'], ['Lank, dun en bleek geel', 'Long, thin and pale yellow'], [['Donkergroen en baie sterk met dik blare', 'Dark green and very strong with thick leaves'], ['Vol blomme wat in die donker oopgaan', 'Full of flowers that open in the dark'], ['Kort met baie groot, breë blare', 'Short with very big, broad leaves']], ['Sonder lig kan die plant nie groen word of goed groei nie.', 'Without light the plant cannot turn green or grow well.']),
    k(2, ['Wat is ŉ steggie?', 'What is a cutting?'], ['ŉ Stuk stam wat ŉ nuwe plant kan word', 'A piece of stem that can grow into a plant'], [['ŉ Saad wat in die grond gesaai moet word', 'A seed that has to be sown in the soil'], ['ŉ Blomblaar wat op die grond val en vergaan', 'A petal that falls to the ground and rots'], ['ŉ Dooie wortel wat uit die grond gehaal is', 'A dead root that has been taken out of the soil']], ['Aan die sny-end groei wortels.', 'Roots grow at the cut end.']),
    k(3, ['Wat is die eerste teken dat ŉ boontjie ontkiem?', 'What is the first sign that a bean is germinating?'], ['Die saadvel bars en ŉ wortel verskyn', 'The seed coat splits and a root appears'], [['ŉ Blom maak oop bo-op die saad', 'A flower opens on top of the seed'], ['Groen blare groei vinnig uit die saad', 'Green leaves grow quickly out of the seed'], ['Daar kom ŉ vrug uit die saad uit', 'A fruit comes out from the seed']], ['Die wortel kom eerste uit.', 'The root comes out first.']),
    k(3, ['Twee bone toets of lig nodig is. Wat moet in albei potte dieselfde wees?', 'Two bean pots test whether light is needed. What must be the same in both pots?'], ['Hoeveelheid water, soort grond en temperatuur', 'Amount of water, type of soil and temperature'], [['Die hoeveelheid lig wat elke pot kry', 'The amount of light that each pot gets'], ['Die hoogte van die plante na twee weke se groei', 'The height of the plants after two weeks of growth'], ['Die aantal blare aan die einde van die toets', 'The number of leaves at the end of the test']], ['Net lig mag verskil; die res moet gelyk wees.', 'Only light may differ; everything else must be equal.']),
    k(3, ['Pot 1 staan in die lig, pot 2 in die donker; ál die ander dinge is dieselfde. Wat is die ene ding wat verander is?', 'Pot 1 stands in the light, pot 2 in the dark; all the other things are the same. What is the one thing that was changed?'], ['Die hoeveelheid lig', 'The amount of light'], [['Die hoeveelheid water', 'The amount of water'], ['Die soort grond', 'The type of soil'], ['Die soort saad', 'The kind of seed']], ['Dit is die enigste verskil.', 'It is the only difference.']),
    k(3, ['ŉ Spekboom-steggie word in klam grond gesteek. Wat groei aan die onderkant?', 'A spekboom cutting is pushed into moist soil. What grows from the lower end?'], ['Wortels', 'Roots'], [['Blomme wat dadelik oopgaan', 'Flowers that open at once'], ['Sade wat in die grond val', 'Seeds that fall into the soil'], ['Vrugte wat aan die stam groei', 'Fruits that grow on the stem']], ['Wortels groei aan die sny-end sodat die steggie water kan opneem.', 'Roots grow at the cut end so that the cutting can take up water.']),
    k(3, ['ŉ Boontjie lê ŉ week lank in klam watte in ŉ yskas. Wat gebeur waarskynlik?', 'A bean lies for a week in damp cotton wool in a fridge. What will probably happen?'], ['Dit ontkiem nie, want dit is te koud', 'It does not germinate because it is too cold'], [['Dit ontkiem vinniger omdat dit baie nat bly en koel is', 'It germinates faster because it stays very wet and cool'], ['Net die wortels groei, maar daar kom geen blare nie', 'Only the roots grow, but no leaves ever come'], ['Dit word binne ŉ week ŉ blom met blare daaraan', 'It becomes a flower with leaves within a week']], ['Sade het warmte nodig.', 'Seeds need warmth.']),
    k(3, ['Watter een het ŉ boontjiesaad NIE nodig om te ontkiem nie?', 'Which one does a bean seed NOT need in order to germinate?'], ['Lig', 'Light'], [['Water', 'Water'], ['Warmte', 'Warmth'], ['Lug', 'Air']], ['Die saad is onder die grond in die donker.', 'The seed is underground in the dark.']),
    k(4, ['ŉ Saailing se hoogte: dag 4: 2 cm, dag 8: 6 cm, dag 12: 11 cm, dag 16: 15 cm. Wanneer het dit die meeste gegroei?', 'A seedling’s height: day 4: 2 cm, day 8: 6 cm, day 12: 11 cm, day 16: 15 cm. When did it grow the most?'], ['Tussen dag 8 en 12', 'Between day 8 and 12'], [['Tussen dag 4 en 8', 'Between day 4 and 8'], ['Tussen dag 12 en 16', 'Between day 12 and 16'], ['Altyd ewe veel', 'The same amount all the time']], ['Dag 4–8: 4 cm; dag 8–12: 5 cm; dag 12–16: 4 cm.', 'Day 4–8: 4 cm; day 8–12: 5 cm; day 12–16: 4 cm.']),
    k(4, ['Tussen dag 12 en 16 het die saailing 4 cm gegroei (van 11 tot 15 cm). Hoe hoog sal dit op dag 20 wees as dit so aangaan?', 'Between day 12 and 16 the seedling grew 4 cm (from 11 to 15 cm). How tall will it be on day 20 if it carries on like this?'], ['19 cm', '19 cm'], [['17 cm', '17 cm'], ['20 cm', '20 cm'], ['23 cm', '23 cm']], ['15 + 4 = 19.', '15 + 4 = 19.']),
    k(4, ['Pot A (water en lig): lank en groen. Pot B (geen water): klein en bruin. Pot C (geen lig): lank en bleek. Wat is ŉ goeie gevolgtrekking?', 'Pot A (water and light): tall and green. Pot B (no water): small and brown. Pot C (no light): tall and pale. What is a good conclusion?'], ['Plante het water en lig nodig om gesond te groei', 'Plants need water and light to grow healthily'], [['Plante het geen lig nodig nie, want C het gegroei', 'Plants do not need light at all, because C grew'], ['Plante het net water nodig om gesond te groei', 'Plants need only water to grow healthily'], ['Plante groei die beste in die donker, soos C', 'Plants grow best in the dark, as C shows']], ['C het hoog gegroei maar is bleek en swak.', 'C grew tall but is pale and weak.']),
    k(4, ['ŉ Leerder plant bone in ŉ pot op die vensterbank en radyse in ŉ kas. Hoekom kan sy nie sê lig is nodig nie?', 'A learner plants beans in a pot on the window sill and radishes in a cupboard. Why can she not say light is needed?'], ['Sy het twee dinge verander: die soort saad én die lig', 'She changed two things: the kind of seed and the light'], [['Sy het twee potte gebruik in plaas van een pot', 'She used two pots instead of using only one pot'], ['Die kas is te groot vir die potte wat sy gebruik het', 'The cupboard is too big for the pots that she used'], ['Sy het nie goed na die sade gekyk voordat sy gesaai het nie', 'She did not look carefully at the seeds before she sowed them']], ['In ŉ regverdige toets verander jy net een ding.', 'In a fair test you change only one thing.']),
    k(4, ['Waarom kan ŉ saad onder die grond in die donker ontkiem?', 'Why can a seed germinate underground in the dark?'], ['Dit gebruik die kos wat in die saad opgebêre is', 'It uses the food stored inside the seed'], [['Die grond gee self lig aan die saad onder die grond', 'The soil itself gives light to the seed underground'], ['Sade maak hul kos uit klippe en minerale in die grond', 'Seeds make their food from stones and minerals in the soil'], ['Sade het geen kos nodig om te ontkiem nie', 'Seeds need no food in order to germinate']], ['Eers as die blare lig kry, maak die plantjie self kos.', 'Only when the leaves get light does the seedling make its own food.']),
    k(5, ['(1) saad, geen water, warm; (2) saad, water, warm, donker; (3) saad, water, vriesend; (4) saad, water, warm, lig. Watter twee sal ontkiem?', '(1) seed, no water, warm; (2) seed, water, warm, dark; (3) seed, water, freezing; (4) seed, water, warm, light. Which two will germinate?'], ['(2) en (4)', '(2) and (4)'], [['(1) en (3)', '(1) and (3)'], ['(1) en (2)', '(1) and (2)'], ['(3) en (4)', '(3) and (4)']], ['Water en warmte is nodig; lig nie.', 'Water and warmth are needed; light is not.']),
    k(5, ['Hoekom groei saailinge in ŉ donker kas eers lank en dun, maar sterf later?', 'Why do seedlings in a dark cupboard first grow long and thin, but die later?'], ['Hulle gebruik hul bêrekos om na lig te groei en kan nie nuwe kos maak nie', 'They use their stored food to grow towards light but cannot make new food'], [['Die donker maak hulle te warm, sodat hulle later heeltemal verbrand en doodgaan', 'The dark makes them too warm, so that they later burn up completely and die'], ['Die donker gee hulle te veel water, sodat hulle later verdrink en doodgaan', 'The dark gives them too much water, so that they later drown completely and die'], ['Donker vergiftig hul wortels sodat hulle later heeltemal vergaan en doodgaan', 'Darkness poisons their roots so that they later rot away completely and die']], ['Die kos in die saad raak op sonder lig.', 'The food in the seed runs out without light.']),
    k(5, ['ŉ Leerder sê: “Die plant in die donker het die hoogste gegroei, so plante groei die beste in die donker.” Wat is verkeerd?', 'A learner says: “The plant in the dark grew the tallest, so plants grow best in the dark.” What is wrong?'], ['Lank is nie dieselfde as gesond nie: dit is dun en bleek en sal sterf', 'Tall is not the same as healthy: it is thin and pale and will die'], [['Plante kan glad nie in die donker groei nie, dus kon dit nie lank wees nie', 'Plants cannot grow at all in the dark, so it could not have been tall'], ['Hy het nie die plant gemeet nie, hy het net daarna gekyk en gedink', 'He did not measure the plant; he only looked at it and guessed'], ['Hoogte maak nie saak nie, want net die kleur van die plant is belangrik', 'Height does not matter, because only the colour of the plant is important']], ['Gesonde groei het ook lig nodig.', 'Healthy growth also needs light.']),
  ],
};

// ───────────────────────── Unit 18: habitats ─────────────────────────

const LANDSCAPE = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<circle cx="352" cy="36" r="20" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<path d="M0 150 C60 118 120 140 180 126 C250 112 320 138 400 116 L400 200 L0 200Z" fill="#cfdcc4" stroke="#333" stroke-width="2"/>
<path d="M112 168 L150 168 C158 210 162 260 170 300 L112 300Z" fill="#f4e2b0" stroke="#333" stroke-width="2"/>
<path d="M150 168 L324 166 L324 300 L170 300 C162 260 158 210 150 168Z" fill="#d7e592" stroke="#333" stroke-width="2"/>
<path d="M0 166 L112 166 L112 300 L0 300Z" fill="#9fd3f0" stroke="#333" stroke-width="2"/>
<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M14 200 q9 -7 18 0 q9 7 18 0"/><path d="M50 238 q9 -7 18 0 q9 7 18 0"/><path d="M12 270 q9 -7 18 0 q9 7 18 0"/></g>
<g stroke="#b79a3a" stroke-width="2.5" fill="none"><path d="M176 196 l-3 -12 M180 196 l2 -13 M184 196 l5 -11"/><path d="M308 214 l-3 -12 M312 214 l2 -13 M316 214 l5 -11"/><path d="M196 276 l-3 -12 M200 276 l2 -13 M204 276 l5 -11"/></g>
<path d="M240 168 C262 196 232 222 252 248 C262 262 258 284 262 300 L304 300 C300 282 304 262 290 244 C274 224 306 198 282 168Z" fill="#7fc4ec" stroke="#333" stroke-width="2.5"/>
<g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M254 214 q6 -4 12 0"/><path d="M262 286 q6 -4 12 0 q6 4 12 0"/></g>
<rect x="324" y="166" width="76" height="134" fill="#6fae6a" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2"><rect x="341" y="196" width="9" height="42" fill="#8a5a35"/><circle cx="345" cy="178" r="26" fill="#3f9b4c"/><rect x="376" y="214" width="9" height="40" fill="#8a5a35"/><circle cx="380" cy="198" r="22" fill="#2f8340"/><rect x="354" y="258" width="9" height="36" fill="#8a5a35"/><circle cx="358" cy="246" r="22" fill="#4aa957"/></g>
<g stroke="#333" stroke-width="2"><path d="M121 244 l-4 8 h12z M141 244 l-4 8 h12z" fill="#f5a047"/><ellipse cx="132" cy="228" rx="15" ry="24" fill="#2f3a4a"/><ellipse cx="133" cy="234" rx="9" ry="17" fill="#fff"/><circle cx="133" cy="199" r="9" fill="#2f3a4a"/><path d="M140 199 l11 4 l-11 3z" fill="#f5a047"/><circle cx="136" cy="197" r="1.8" fill="#fff"/></g>
<g stroke="#333" stroke-width="2"><path d="M192 218 v24 M200 220 v22 M222 220 v22 M230 218 v24" fill="none" stroke-width="3"/><ellipse cx="212" cy="212" rx="28" ry="12" fill="#e8b77a"/><path d="M186 218 C200 230 224 230 238 218 C226 224 198 224 186 218Z" fill="#fffaf0" stroke="none"/><path d="M232 206 L244 184 L254 190 L242 214Z" fill="#e8b77a"/><ellipse cx="253" cy="186" rx="9" ry="5.5" fill="#e8b77a" transform="rotate(20 253 186)"/><path d="M247 181 C245 172 252 168 250 162 M252 181 C252 173 259 170 257 164" fill="none" stroke-width="2.5"/><path d="M185 208 l-8 6 l8 2z" fill="#8b5a2b"/></g>
<g stroke="#333" stroke-width="2"><ellipse cx="278" cy="268" rx="19" ry="11" fill="#9b9ba8"/><ellipse cx="295" cy="261" rx="10" ry="8" fill="#9b9ba8"/><circle cx="293" cy="253" r="3" fill="#9b9ba8"/><circle cx="299" cy="254" r="3" fill="#9b9ba8"/><circle cx="291" cy="259" r="1.5" fill="#333"/></g>
<path d="M262 276 q8 -5 16 0 q8 5 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;

const U18: Unit = {
  id: 'body-habitats',
  title: B('Habitatte', 'Habitats'),
  blurb: B('Waar bly ŉ pikkewyn, ŉ seekoei en ŉ springbok, en hoekom daar?', 'Where do a penguin, a hippo and a springbok live, and why there?'),
  pic: 'national-park',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Habitats of animals' }],
  pages: [
    {
      title: B('Die plek waar ŉ dier bly', 'The place where an animal lives'),
      text: B(
        'ŉ Habitat is die plek waar ŉ plant of dier leef. Daar is baie soorte habitatte: grasveld, woud, rivier, see, woestyn en vlei (moeras).\n\nElke habitat het sy eie weer, grond en water, en sy eie plante en diere. In die Karoo is dit droog en warm, in ŉ woud is dit koel en skadurig, en in die see is alles nat en sout.',
        'A habitat is the place where a plant or animal lives. There are many kinds of habitat: grassland, forest, river, sea, desert and wetland (marsh).\n\nEach habitat has its own weather, soil and water, and its own plants and animals. The Karoo is dry and hot, a forest is cool and shady, and the sea is wet and salty.',
      ),
      pic: 'national-park',
    },
    {
      title: B('Wat ŉ dier uit sy habitat nodig het', 'What an animal needs from its habitat'),
      text: B(
        'ŉ Goeie habitat gee ŉ dier alles wat dit nodig het:\n• kos\n• water\n• skuiling teen son, reën en koue\n• ŉ plek om kleintjies groot te maak\n• veiligheid teen vyande.\n\nAs een van hierdie dinge ontbreek, moet die dier trek of dit gaan dood. Daarom bly nie elke dier in elke habitat nie.',
        'A good habitat gives an animal everything it needs:\n• food\n• water\n• shelter from sun, rain and cold\n• a place to raise young\n• safety from enemies.\n\nIf one of these is missing, the animal has to move away or it will die. That is why not every animal lives in every habitat.',
      ),
      pic: 'house-with-garden',
    },
    {
      title: B('Drie Afrika-diere', 'Three African animals'),
      text: B(
        'Die springbok leef in grasveld en die Karoo. Daar is gras om te vreet, oop ruimte om gevaar te sien en hy kry baie van sy water uit plante.\n\nDie seekoei bly bedags in riviere en mere om koel te bly en sy vel teen die son te beskerm. Saans loop hy op die land om gras te vreet.\n\nDie Afrikapikkewyn broei op rotsagtige strande en eilande aan ons kus en vang visse in die see.',
        'The springbok lives in grassland and the Karoo. There is grass to eat, open space to see danger and it gets much of its water from plants.\n\nThe hippo lives in rivers and lakes during the day to stay cool and to protect its skin from the sun. At night it walks on land to eat grass.\n\nThe African penguin breeds on rocky beaches and islands along our coast and catches fish in the sea.',
      ),
      pic: 'hippopotamus',
      fun: B('ŉ Seekoei kan in een nag ongeveer 40 kg gras vreet!', 'A hippo can eat about 40 kg of grass in a single night!'),
    },
    {
      title: B('Habitatte naby die huis', 'Habitats near home'),
      text: B(
        'Jy hoef nie na Kruger toe te gaan om habitatte te sien nie. ŉ Skoolterrein het klein habitatte: onder ŉ klip woon slakke, miere en erdwurms; in ŉ boom bou voëls neste; by ŉ kraan of poeletjie kom paddas en insekte bymekaar.\n\nInheemse plante en diere kom van nature in die gebied voor. Hulle pas die beste by die plaaslike habitat. Plante van oorsee kan soms te veel versprei.',
        'You do not have to go to Kruger to see habitats. A school ground has small habitats: under a stone live snails, ants and earthworms; in a tree birds build nests; around a tap or puddle frogs and insects gather.\n\nIndigenous plants and animals occur naturally in the area. They suit the local habitat best. Plants from overseas can sometimes spread too much.',
      ),
      pic: 'worm',
    },
    {
      title: B('ŉ Suid-Afrikaanse landskap', 'A South African landscape'),
      text: B(
        'Hierdie prentjie wys vyf habitatte langs mekaar. Tik op die kolletjies en dink: wat kry elke dier hier wat dit nodig het?',
        'This picture shows five habitats side by side. Tap the dots and think: what does each animal get here that it needs?',
      ),
      diagram: {
        svg: LANDSCAPE,
        parts: [
          { id: 'sea', x: 56, y: 236, name: B('See', 'Sea'), info: B('Soutwater vol visse. Die kos van die pikkewyn.', 'Salt water full of fish. The food of the penguin.') },
          { id: 'penguin', x: 132, y: 226, name: B('Pikkewyn aan die kus', 'Penguin on the coast'), info: B('Rotse en strand om te nes maak, en die see vir kos.', 'Rocks and beach for nesting, and the sea for food.') },
          { id: 'springbok', x: 212, y: 210, name: B('Springbok in die grasveld', 'Springbok in the grassland'), info: B('Gras om te eet en oop ruimte om gevaar te sien.', 'Grass to eat and open space to see danger.') },
          { id: 'hippo', x: 279, y: 266, name: B('Seekoei in die rivier', 'Hippo in the river'), info: B('Water om in te skuil teen die son, met gras langs die oewer.', 'Water to shelter from the sun in, with grass along the bank.') },
          { id: 'forest', x: 362, y: 214, name: B('Woud', 'Forest'), info: B('Skaduwee, koel lug en baie plekke vir voëls en insekte om te bly.', 'Shade, cool air and many places for birds and insects to live.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Hoe noem ons die plek waar ŉ plant of dier woon?', 'What do we call the place where a plant or animal lives?'], ['ŉ Habitat', 'A habitat'], [['ŉ Voedselketting', 'A food chain'], ['ŉ Lewensiklus', 'A life cycle'], ['ŉ Bedekking', 'A covering']], ['Dit is die woonplek of habitat.', 'It is the living place, or habitat.']),
    k(1, ['Watter een is ŉ habitat?', 'Which one is a habitat?'], ['ŉ Woud', 'A forest'], [['ŉ Blaar', 'A leaf'], ['ŉ Snawel', 'A beak'], ['ŉ Springbok', 'A springbok']], ['Dis ŉ plek waar plante en diere leef.', 'It is a place where plants and animals live.'], 'evergreen-tree'),
    k(1, ['Waar bly ŉ seekoei bedags?', 'Where does a hippo spend the day?'], ['In die rivier', 'In the river'], [['In die woestyn', 'In the desert'], ['In boomtoppe', 'In treetops'], ['Op droë gras', 'On dry grass']], ['Water hou hom koel.', 'Water keeps him cool.'], 'hippopotamus'),
    k(1, ['Watter dier bly aan die kus en eet visse?', 'Which animal lives on the coast and eats fish?'], ['Die Afrikapikkewyn', 'The African penguin'], [['Die springbok van die Karoo', 'The springbok of the Karoo'], ['Die seekoei van die riviere', 'The hippo of the rivers'], ['Die kameelperd van die bosveld', 'The giraffe of the bushveld']], ['Pikkewyne vang visse in die see.', 'Penguins catch fish in the sea.'], 'penguin'),
    k(2, ['ŉ Habitat gee ŉ dier …', 'A habitat gives an animal …'], ['Kos, water, skuiling en ŉ veilige plek vir kleintjies', 'Food, water, shelter and a safe place for young'], [['Net kos, en niks anders nie, ook nie water of skuiling nie', 'Only food, and nothing else, not even water or shelter'], ['Net water om te drink, maar geen kos of skuiling nie', 'Only water to drink, but no food or shelter at all'], ['Net ruimte om te beweeg, maar geen kos of water nie', 'Only space to move around, but no food or water at all']], ['ŉ Dier het al hierdie dinge nodig.', 'An animal needs all of these things.']),
    k(2, ['Waar leef springbokke hoofsaaklik?', 'Where do springbok mainly live?'], ['In grasveld en die Karoo', 'In grassland and the Karoo'], [['In die see, naby die kus', 'In the sea, close to the coast'], ['In ŉ digte, vogtige woud', 'In a thick, damp forest'], ['In ŉ rivier met diep water', 'In a river with deep water']], ['Daar is gras en oop ruimte.', 'There is grass and open space.'], 'deer'),
    k(2, ['Hoekom bly ŉ seekoei bedags in die water?', 'Why does a hippo stay in the water during the day?'], ['Om koel te bly en sy vel teen die son te beskerm', 'To keep cool and protect his skin from the sun'], [['Om visse vir sy kos te jag, want hy eet net visse', 'To hunt fish for his food, because he eats only fish'], ['Om ŉ nes vir sy kleintjies in die water te bou', 'To build a nest for his young in the water'], ['Omdat hy glad nie op land kan loop of staan nie', 'Because he cannot walk or even stand on land at all']], ['Seekoeie loop saans op land om gras te vreet.', 'Hippos walk on land at night to eat grass.']),
    k(2, ['Waar broei Afrikapikkewyne?', 'Where do African penguins breed?'], ['Op rotsagtige strande en eilande aan die kus', 'On rocky beaches and islands along the coast'], [['In digte woude, hoog in die bome', 'In thick forests, high up in the trees'], ['In riviere, tussen die riete en modder', 'In rivers, among the reeds and mud'], ['In die middel van die woestyn, ver van die see', 'In the middle of the desert, far from the sea']], ['Hulle bly naby die see waar hulle hul kos kry.', 'They stay near the sea where they find their food.']),
    k(2, ['Wat beteken “inheems”?', 'What does “indigenous” mean?'], ['Dit kom van nature in daardie gebied voor', 'It occurs naturally in that area'], [['Dit is deur mense uit ŉ ander land gebring', 'It was brought in by people from another country'], ['Dit leef in ŉ dieretuin en word daar versorg', 'It lives in a zoo and is looked after there'], ['Dit is baie groot en kom net in groot getalle voor', 'It is very big and only occurs in large numbers']], ['Inheemse plante en diere hoort daar.', 'Indigenous plants and animals belong there.']),
    k(2, ['Watter een is ŉ klein habitat op ŉ skoolterrein?', 'Which one is a small habitat on a school ground?'], ['Die grond onder ŉ klip', 'The soil under a stone'], [['Die skoolklok by die hoofgebou', 'The school bell at the main building'], ['Die elektrisiteitspaal by die hek', 'The electricity pole at the gate'], ['Die toonbank van die snoepwinkel', 'The counter of the tuck shop']], ['Miere en wurms woon daar.', 'Ants and worms live there.']),
    k(3, ['Hoekom is grasveld ŉ goeie habitat vir springbokke?', 'Why is grassland a good habitat for springbok?'], ['Daar is baie gras om te eet en wye ruimte om gevaar te sien', 'There is plenty of grass to eat and wide space to spot danger'], [['Daar is diep water om in te swem en om kos in te vind, soos visse', 'There is deep water to swim in and find food in, such as fish'], ['Daar is digte woude om in te skuil en om kos in te vind, soos blare', 'There are thick forests to hide in and find food in, such as leaves'], ['Daar is ys en sneeu om af te koel en om water van te kry', 'There is ice and snow to cool down in and to get water from']], ['Gras is hul kos en oop ruimte laat hulle gevaar vroeg sien.', 'Grass is their food and open space lets them see danger early.']),
    k(3, ['ŉ Padda lê eiers in water. Naby watter habitat sal dit moet bly?', 'A frog lays eggs in water. Near which habitat must it live?'], ['ŉ Poel of vlei', 'A pool or wetland'], [['ŉ Droë woestyn', 'A dry desert'], ['ŉ Rotsagtige bergtop', 'A rocky mountain top'], ['Droë grasveld ver van water', 'Dry grassland far from water']], ['Die eiers en paddavissies het water nodig.', 'The eggs and tadpoles need water.'], 'frog'),
    k(3, ['ŉ Rivierbedding droog uit en die seekoeie verdwyn. Watter behoefte van hul habitat het weggeraak?', 'A riverbed dries up and the hippos disappear. Which need of their habitat has gone?'], ['Water', 'Water'], [['Lug', 'Air'], ['Sonlig', 'Sunlight'], ['Grond', 'Soil']], ['Sonder water kan hulle nie koel bly of beskerm word nie.', 'Without water they cannot stay cool or protected.']),
    k(3, ['Watter reeks is korrek?', 'Which pair is correct?'], ['Seekoei – rivier – koel water bedags en gras saans', 'Hippo – river – cool water by day and grass at night'], [['Pikkewyn – woestyn – baie warm sand om eiers in te lê', 'Penguin – desert – lots of warm sand to lay eggs in'], ['Springbok – see – baie visse om elke dag van te eet', 'Springbok – sea – plenty of fish to eat every day'], ['Seekoei – woud – hoë bome vir skaduwee en skuiling', 'Hippo – forest – tall trees for shade and shelter']], ['Elke dier pas by sy habitat.', 'Each animal suits its habitat.']),
    k(3, ['ŉ Bobbejaan slaap snags op rotsrante teen luiperds. Watter behoefte is dit?', 'A baboon sleeps on cliff ledges at night against leopards. Which need is this?'], ['Veiligheid', 'Safety'], [['Kos', 'Food'], ['Water', 'Water'], ['Warmte van die son', 'Warmth from the sun']], ['Die rots gee beskerming teen vyande.', 'The rock gives protection from enemies.']),
    k(3, ['Hoekom kan ŉ pikkewyn nie in die Karoo bly nie?', 'Why can a penguin not live in the Karoo?'], ['Daar is geen see om in te swem en geen visse om te eet nie', 'There is no sea to swim in and no fish to eat'], [['Die Karoo is te nat en te vol riviere vir hulle', 'The Karoo is too wet and has too many rivers for them'], ['Pikkewyne kan net in woude bly waar daar bome is', 'Penguins can only live in forests where there are trees'], ['Pikkewyne eet net gras en daar is nie genoeg in die Karoo nie', 'Penguins only eat grass, and there is not enough in the Karoo']], ['Die habitat moet kos gee.', 'The habitat has to provide food.']),
    k(4, ['ŉ Nuwe dam word gebou en oorstroom die grasveld. Wat gebeur met die springbokke?', 'A new dam is built and floods the grassland. What happens to the springbok?'], ['Hulle verloor hul gras en moet trek of kry nie genoeg kos nie', 'They lose their grass and must move or do not get enough food'], [['Hulle kry meer kos omdat die water die gras laat groei en groter maak', 'They get more food because the water makes the grass grow bigger'], ['Hulle word met die tyd stadig in seekoeie verander', 'They slowly change into hippos as time goes by'], ['Niks gebeur nie, want hulle kan baie goed in die dam swem', 'Nothing happens, because they are very good at swimming in the dam']], ['As die habitat verdwyn, verdwyn die kos en skuiling.', 'When the habitat disappears, the food and shelter go too.']),
    k(4, ['Watter terrein is die beste vir ŉ trop seekoeie? (1) droë grasveld met ŉ poeletjie wat in die winter opdroog, (2) breë rivier met grasoewers, (3) rotsagtige heuwel, (4) sanderige kus', 'Which site is best for a herd of hippos? (1) dry grassland with a pool that dries up in winter, (2) a wide river with grassy banks, (3) a rocky hill, (4) a sandy coast'], ['(2) breë rivier met grasoewers', '(2) a wide river with grassy banks'], [['(1) droë grasveld met poeletjie wat opdroog', '(1) dry grassland with a pool that dries up'], ['(3) rotsagtige heuwel met min gras of water', '(3) a rocky hill with little grass or water'], ['(4) sanderige kus met sout seewater', '(4) a sandy coast with salty sea water']], ['Hulle het diep water bedags en gras vir saans nodig.', 'They need deep water by day and grass for the night.']),
    k(4, ['Baie pikkewynkolonies is op klein eilande sonder groot landroofdiere. Watter behoefte wys dit?', 'Many penguin colonies are on small islands with no big land predators. Which need does this show?'], ['Veiligheid teen vyande', 'Safety from enemies'], [['Plantkos om te eet', 'Plants to eat on land'], ['Vars water om te drink', 'Fresh water to drink'], ['Warmte van die son', 'Warmth from the sun']], ['Op sulke eilande is die kleintjies veiliger.', 'On such islands the chicks are safer.']),
    k(4, ['Watter stelling oor habitatte is WAAR?', 'Which statement about habitats is TRUE?'], ['ŉ Habitat kan die tuiste van baie soorte plante en diere wees', 'A habitat can be home to many kinds of plants and animals'], [['Elke habitat het net een soort dier wat daarin kan woon, en geen ander nie', 'Each habitat has only one kind of animal that can live in it, and no other'], ['Diere kan ewe goed in enige habitat leef, waar hulle ook al is', 'Animals can live equally well in any habitat at all, wherever they are'], ['ŉ Habitat is altyd baie groot, soos ŉ hele woud of ŉ hele see', 'A habitat is always very big, like a whole forest or a whole sea']], ['Selfs ŉ klip kan ŉ habitat vir baie klein diertjies wees.', 'Even one stone can be a habitat for many small animals.']),
    k(4, ['ŉ Skool wil ŉ voëlhabitat in die tuin maak. Wat moet hulle daar sit?', 'A school wants to make a bird habitat in its garden. What should they put there?'], ['Inheemse plante vir kos, ŉ voëlbad en digte bosse vir neste', 'Indigenous plants for food, a bird bath and thick bushes for nests'], [['Kaal plaveisel met ŉ asblik en ŉ klein houtbank vir die kinders', 'Bare paving with a bin and a small wooden bench for the children'], ['Net ŉ hoë muur om die hele tuin teen die wind te beskerm', 'Just a tall wall to protect the whole garden from the wind'], ['Plastiekblomme met ŉ paar hokke om die voëls binne in te hou', 'Plastic flowers with some cages to keep the birds inside']], ['Voëls het kos, water en skuiling nodig.', 'Birds need food, water and shelter.']),
    k(5, ['Waarom sal ŉ seekoei in droë grasveld probleme hê, selfs as daar baie gras is?', 'Why would a hippo have trouble in dry grassland even if there is lots of grass?'], ['Hy het water nodig om bedags koel te bly en sy vel te beskerm', 'He needs water to stay cool by day and protect his skin'], [['Hy kan nie gras eet nie, want hy eet net waterplante en riete', 'He cannot eat grass, because he only eats water plants and reeds'], ['Die gras is te kort vir sy groot, swaar mond om vas te gryp', 'The grass is too short for his big, heavy mouth to grab hold of'], ['Seekoeie soek net visse en ander kos kan hulle nie eet nie', 'Hippos only look for fish and cannot eat any other food at all']], ['Gras is net een van die behoeftes.', 'Grass is only one of the needs.']),
    k(5, ['(1) Het visse en ŉ veilige nesplek by die see nodig; (2) gras en oop ruimte; (3) diep water bedags en gras snags. Watter diere is dit in volgorde?', '(1) needs fish and a safe nesting place by the sea; (2) grass and open space; (3) deep water by day and grass at night. Which animals are these, in order?'], ['Pikkewyn, springbok, seekoei', 'Penguin, springbok, hippo'], [['Springbok, pikkewyn, seekoei', 'Springbok, penguin, hippo'], ['Seekoei, springbok, pikkewyn', 'Hippo, springbok, penguin'], ['Pikkewyn, seekoei, springbok', 'Penguin, hippo, springbok']], ['Elkeen se behoeftes pas by sy habitat.', 'Each one’s needs match its habitat.']),
    k(5, ['Watter verandering sal ŉ grasveld die ergste habitat vir springbokke maak?', 'Which change would make a grassland the worst habitat for springbok?'], ['Dit word omgeploeg tot landerye en die gras verdwyn', 'It is ploughed into fields and the grass disappears'], [['ŉ Goeie reënseisoen met genoeg water vir al die diere daar', 'A good rainy season with enough water for all the animals there'], ['ŉ Nuwe drinkplek wat die hele jaar deur water het vir hulle', 'A new waterhole that has water all year round for them'], ['Meer groen gras wat na ŉ lekker reën in die lente groei', 'More green grass that grows after a good rain in spring']], ['Sonder gras het hulle geen kos nie.', 'Without grass they have no food.']),
  ],
};

// ───────────────────────── Unit 19: biodiversity and interdependence ─────────────────────────

const MEADOW = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<circle cx="352" cy="34" r="18" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<g fill="#fff" stroke="#333" stroke-width="2"><ellipse cx="190" cy="36" rx="38" ry="16"/><ellipse cx="166" cy="42" rx="20" ry="12"/><ellipse cx="216" cy="42" rx="22" ry="12"/></g>
<g fill="#7fc4ec" stroke="#333" stroke-width="1.2"><path d="M168 62 q3 -8 6 0 a3.4 3.4 0 1 1 -6 0z"/><path d="M190 66 q3 -8 6 0 a3.4 3.4 0 1 1 -6 0z"/><path d="M212 62 q3 -8 6 0 a3.4 3.4 0 1 1 -6 0z"/></g>
<rect x="0" y="186" width="400" height="70" fill="#cfe6a8" stroke="#333" stroke-width="2"/>
<rect x="0" y="256" width="400" height="44" fill="#caa070" stroke="#333" stroke-width="2"/>
<path d="M120 272 C140 262 150 284 170 274 C186 266 196 284 214 276" fill="none" stroke="#e59aa6" stroke-width="7" stroke-linecap="round"/>
<path d="M120 272 C140 262 150 284 170 274 C186 266 196 284 214 276" fill="none" stroke="#333" stroke-width="1" stroke-linecap="round"/>
<rect x="296" y="108" width="12" height="82" fill="#8a5a35" stroke="#333" stroke-width="2"/>
<g fill="#4aa957" stroke="#333" stroke-width="2"><circle cx="302" cy="88" r="38"/><circle cx="272" cy="106" r="22"/><circle cx="334" cy="104" r="22"/></g>
<ellipse cx="288" cy="112" rx="14" ry="6" fill="#d6a665" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2"><circle cx="288" cy="104" r="7" fill="#e8584d"/><path d="M283 102 l-7 2 l7 3z" fill="#f5a047"/></g>
<path d="M92 190 C92 176 90 164 90 148" fill="none" stroke="#3e8e41" stroke-width="4"/>
<g fill="#ffd1e0" stroke="#333" stroke-width="2"><circle cx="90" cy="134" r="8"/><circle cx="102" cy="144" r="8"/><circle cx="78" cy="144" r="8"/><circle cx="82" cy="156" r="8"/><circle cx="98" cy="156" r="8"/></g>
<circle cx="90" cy="146" r="6" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="1.5"><ellipse cx="128" cy="122" rx="9" ry="6" fill="#ffd54a"/><path d="M124 117 v10 M129 116 v12" fill="none"/><ellipse cx="124" cy="116" rx="5" ry="3" fill="#dff1fb"/></g>
<path d="M118 128 C106 132 102 134 98 138" fill="none" stroke="#e8584d" stroke-width="2.2" stroke-dasharray="5 4"/>
<path d="M98 138 l8 -1 l-3 7z" fill="#e8584d"/>
<g stroke="#b79a3a" stroke-width="2" fill="none"><path d="M150 214 l-3 -12 M154 214 l2 -14 M158 214 l5 -12"/><path d="M236 218 l-3 -12 M240 218 l2 -14 M244 218 l5 -12"/></g>
<g stroke="#333" stroke-width="2"><ellipse cx="200" cy="205" rx="22" ry="10" fill="#e8b77a"/><path d="M214 200 L238 212 L233 222 L212 211Z" fill="#e8b77a"/><ellipse cx="242" cy="222" rx="9" ry="5.5" fill="#e8b77a" transform="rotate(55 242 222)"/><path d="M240 214 l-3 -8 M244 215 l1 -8" fill="none"/><path d="M184 212 v14 M192 214 v14 M208 214 v14 M216 212 v14" fill="none"/></g>
<path d="M246 236 l-3 -12 M250 236 l2 -13 M254 236 l5 -11" stroke="#b79a3a" stroke-width="2.5" fill="none"/>`;

const U19: Unit = {
  id: 'body-biodiversity-interdependence',
  title: B('Biodiversiteit en afhanklikheid', 'Biodiversity and interdependence'),
  blurb: B('Hoeveel soorte plante kan jy in een vierkante meter tel?', 'How many kinds of plants can you count in one square metre?'),
  pic: 'blossom',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Plants and animals on Earth (variety and interdependence)' }],
  pages: [
    {
      title: B('Die groot verskeidenheid van lewe', 'The great variety of life'),
      text: B(
        'Biodiversiteit is al die verskillende soorte plante en diere (en hul habitatte) op aarde of in ŉ gebied. Dit beteken “veelsoortigheid van lewe”.\n\nSuid-Afrika is een van die rykste lande ter wêreld: meer as 20 000 soorte plante, van die fynbos van die Kaap tot die vetplante van die Karoo, en die groot diere van die savanna in Kruger. In die Kaapse fynbos kom omtrent 9 000 soorte plante voor, en ongeveer twee uit elke drie groei nêrens anders nie.',
        'Biodiversity is all the different kinds of plants and animals (and their habitats) on Earth or in an area. It means “variety of life”.\n\nSouth Africa is one of the richest countries in the world: more than 20 000 kinds of plants, from the fynbos of the Cape to the succulents of the Karoo, and the big animals of the savanna in Kruger. In the Cape fynbos about 9 000 kinds of plants occur, and roughly two out of every three grow nowhere else.',
      ),
      pic: 'hibiscus',
      fun: B('Die koningsprotea is Suid-Afrika se nasionale blom.', 'The king protea is South Africa’s national flower.'),
    },
    {
      title: B('Plante uitmekaar ken', 'Telling plants apart'),
      text: B(
        'Om te weet hoeveel soorte daar is, moet ons plante van mekaar kan onderskei. Ons kyk na die vorm van die blare (breed, smal, gelob of in blaartjies verdeel), na die kleur en vorm van die blomme, en na die vrugte.\n\nŉ Aalwyn het dik, puntige blare met doringrande en ŉ rooi of oranje blomstingel. ŉ Gras het lang, smal blare. ŉ Madeliefie het baie klein blommetjies saam in een “blom”.',
        'To know how many kinds there are, we must be able to tell plants apart. We look at the shape of the leaves (broad, narrow, lobed or divided into leaflets), the colour and shape of the flowers, and the fruits.\n\nAn aloe has thick, pointed leaves with spiny edges and a red or orange flower stalk. A grass has long, narrow leaves. A daisy has many tiny flowers together in one “flower”.',
      ),
      pic: 'cactus',
    },
    {
      title: B('Plante in ŉ vierkant tel', 'Counting plants in a square'),
      text: B(
        'Ons kan nie elke plant in ŉ veld tel nie. Daarom lê ons ŉ vierkant van 1 m × 1 m neer en tel net daarin. Dit is ŉ monster van die hele area.\n\nVoorbeeld: gras 12, klawer 5, madeliefies 3. Dit is 20 plante in totaal, maar net 3 soorte. Biodiversiteit gaan oor die aantal verskillende soorte, nie net oor hoeveel plante daar is nie. ŉ Plot met 15 plante van 6 soorte is meer divers as een met 40 plante van 2 soorte.',
        'We cannot count every plant in a field. So we lay down a square of 1 m × 1 m and count only inside it. This is a sample of the whole area.\n\nExample: grass 12, clover 5, daisies 3. That is 20 plants altogether, but only 3 kinds. Biodiversity is about the number of different kinds, not just how many plants there are. A plot with 15 plants of 6 kinds is more diverse than one with 40 plants of 2 kinds.',
      ),
      pic: 'straight-ruler',
    },
    {
      title: B('Hulle het mekaar nodig', 'They need each other'),
      text: B(
        'Plante en diere is van mekaar afhanklik. Bye drink neektar en dra stuifmeel van blom na blom (bestuiwing), dus kry die blom sade. ŉ Sebra vreet gras. Wewers hang hul neste in doringbome en voëls broei in hol bome.\n\nHulle is ook afhanklik van hulpbronne in hul habitat: lug, water, grond, kos en plekke om weg te kruip. Sonder een van hierdie dinge kry hulle swaar.',
        'Plants and animals depend on each other. Bees drink nectar and carry pollen from flower to flower (pollination), so the flower gets seeds. A zebra eats grass. Weaver birds hang their nests in thorn trees and birds raise young in hollow trees.\n\nThey also depend on the resources in their habitat: air, water, soil, food and places to hide. Without one of these they struggle.',
      ),
      diagram: {
        svg: MEADOW,
        parts: [
          { id: 'bee', x: 108, y: 140, name: B('By en blom', 'Bee and flower'), info: B('Die by kry neektar; die blom kry bestuiwing en kan sade maak.', 'The bee gets nectar; the flower gets pollinated and can make seeds.') },
          { id: 'tree', x: 300, y: 70, name: B('Boom en voël', 'Tree and bird'), info: B('Die boom gee skuiling en ŉ plek vir die nes. Die voël eet insekte wat die boom skade doen.', 'The tree gives shelter and a place for the nest. The bird eats insects that harm the tree.') },
          { id: 'grazer', x: 205, y: 205, name: B('Gras en grasvreter', 'Grass and grazer'), info: B('Die dier kry kos van die gras. Sy mis gee weer voedingstowwe aan die grond.', 'The animal gets food from the grass. Its dung returns nutrients to the soil.') },
          { id: 'rain', x: 190, y: 36, name: B('Reën', 'Rain'), info: B('Water is ŉ hulpbron wat alle plante en diere nodig het.', 'Water is a resource that all plants and animals need.') },
          { id: 'soil', x: 170, y: 274, name: B('Grond en erdwurm', 'Soil and earthworm'), info: B('Wortels kry water en voedingstowwe in die grond. Erdwurms maak die grond los.', 'Roots get water and nutrients from the soil. Earthworms loosen the soil.') },
          { id: 'sun', x: 352, y: 34, name: B('Son', 'Sun'), info: B('Plante het sonlig nodig om kos te maak. Dit begin elke voedselketting.', 'Plants need sunlight to make food. It starts every food chain.') },
        ],
      },
    },
    {
      title: B('Hoekom verskeidenheid saak maak', 'Why variety matters'),
      text: B(
        'ŉ Gebied met baie soorte plante en diere is sterker. As siekte of droogte een soort doodmaak, het die diere nog ander kos, en ander plante vul die plek.\n\nAs ŉ gebied net een soort het, soos ŉ mielieland, kan een siekte alles uitwis. Om biodiversiteit te beskerm, beskerm ons ook ons eie kos, skoon water en lug.',
        'An area with many kinds of plants and animals is stronger. If disease or drought kills one kind, the animals still have other food, and other plants fill the gap.\n\nIf an area has only one kind, such as a maize field, one disease can wipe everything out. By protecting biodiversity, we also protect our own food, clean water and air.',
      ),
      pic: 'honeybee',
    },
  ],
  asks: [
    k(1, ['Wat beteken biodiversiteit?', 'What does biodiversity mean?'], ['Die verskeidenheid plante, diere en habitatte', 'The variety of plants, animals and habitats'], [['Hoeveel mense daar in ŉ bepaalde gebied woon', 'How many people live in a certain area'], ['Die grootste en sterkste dier wat in ŉ gebied bly', 'The biggest and strongest animal that lives in an area'], ['Hoeveel reën daar elke jaar in ŉ gebied val', 'How much rain falls in an area each year']], ['Bio = lewe; diversiteit = verskeidenheid.', 'Bio = life; diversity = variety.']),
    k(1, ['Watter dier hang van gras af vir kos?', 'Which animal depends on grass for food?'], ['ŉ Sebra', 'A zebra'], [['ŉ Leeu', 'A lion'], ['ŉ Arend', 'An eagle'], ['ŉ Krokodil', 'A crocodile']], ['ŉ Sebra is ŉ grasvreter; die ander eet vleis.', 'A zebra is a grass-eater; the others eat meat.'], 'zebra'),
    k(1, ['Wat versamel bye by blomme?', 'What do bees collect from flowers?'], ['Neektar en stuifmeel', 'Nectar and pollen'], [['Blare en wortels om te eet', 'Leaves and roots to eat'], ['Sade en vrugte vir hul larwes', 'Seeds and fruit for their larvae'], ['Bas en hout om hul korwe mee te bou', 'Bark and wood to build their hives with']], ['Bye voed op neektar en dra stuifmeel.', 'Bees feed on nectar and carry pollen.'], 'honeybee'),
    k(1, ['Watter een is ŉ hulpbron wat diere in hul habitat nodig het?', 'Which one is a resource that animals need in their habitat?'], ['ŉ Plek om weg te kruip', 'A place to hide'], [['ŉ Pad waarop hulle kan loop', 'A road they can walk on'], ['ŉ Heining wat hulle omsluit', 'A fence that closes them in'], ['ŉ Padteken met ŉ diersimbool', 'A signboard with an animal picture']], ['Skuilplekke is ŉ natuurlike hulpbron.', 'Hiding places are a natural resource.']),
    k(2, ['Hoekom word Suid-Afrika ŉ land met hoë biodiversiteit genoem?', 'Why is South Africa called a country with high biodiversity?'], ['Dit het baie soorte plante, diere en habitatte', 'It has many kinds of plants, animals and habitats'], [['Dit is die grootste land ter wêreld in oppervlakte', 'It is the biggest country in the world by area'], ['Dit het die meeste mense van alle lande saam', 'It has the most people of all the countries together'], ['Dit het net groot diere, soos olifante en leeus', 'It has only big animals, such as elephants and lions']], ['Fynbos, Karoo, savanna en kus gee baie verskillende lewensvorme.', 'Fynbos, Karoo, savanna and coast give many different life forms.']),
    k(2, ['ŉ By besoek blomme. Hoe help dit die blom?', 'A bee visits flowers. How does this help the flower?'], ['Die by dra stuifmeel oor (bestuiwing)', 'The bee carries pollen across (pollination)'], [['Die by gee elke blom water om te drink', 'The bee gives every flower water to drink'], ['Die by gee die blom lig om kos mee te maak', 'The bee gives the flower light to make food with'], ['Die by eet die blare sodat die blom groei', 'The bee eats the leaves so that the flower grows']], ['Bestuiwing laat die blom sade maak.', 'Pollination lets the flower make seeds.']),
    k(2, ['Wewers hang hul neste in doringbome. Wat gee die boom aan die voëls?', 'Weaver birds hang their nests in thorn trees. What does the tree give the birds?'], ['ŉ Veilige plek vir neste', 'A safe place for nests'], [['Water om uit te drink in die droë tyd', 'Water to drink in the dry season'], ['Sout om hul eiers hard te maak', 'Salt to make their eggs hard'], ['Sonlig wat hulle direk kan eet', 'Sunlight that they can eat directly']], ['Hoog in die doringboom is die nes veilig.', 'High in a thorn tree the nest is safe.']),
    k(2, ['ŉ Vierkant het 12 gras, 5 klawer en 3 madeliefies. Hoeveel verskillende soorte plante is daar?', 'A square has 12 grass, 5 clover and 3 daisy plants. How many different kinds of plants are there?'], ['3', '3'], [['20', '20'], ['12', '12'], ['5', '5']], ['Gras, klawer en madeliefies is 3 soorte.', 'Grass, clover and daisies are 3 kinds.']),
    k(2, ['In dieselfde vierkant (12 gras, 5 klawer, 3 madeliefies): hoeveel plante is daar in totaal?', 'In the same square (12 grass, 5 clover, 3 daisies): how many plants are there altogether?'], ['20', '20'], [['3', '3'], ['12', '12'], ['17', '17']], ['12 + 5 + 3 = 20.', '12 + 5 + 3 = 20.']),
    k(2, ['Wat help ons om twee plante van mekaar te onderskei?', 'What helps us tell two plants apart?'], ['Die vorm en kleur van die blare, blomme of vrugte', 'The shape and colour of the leaves, flowers or fruit'], [['Watter tyd van die dag ons daarna kyk, soos oggend of aand', 'What time of day we look at them, like morning or evening'], ['Of dit reën of droog is op die dag toe ons kyk', 'Whether it is raining or dry on the day we look'], ['Hoeveel mense by die plante verbystap in ŉ uur', 'How many people walk past the plants in an hour']], ['Elke soort het eie kenmerke.', 'Each kind has its own features.']),
    k(3, ['Hoekom hang baie diere van plante af?', 'Why do many animals depend on plants?'], ['Plante maak kos en gee skuiling', 'Plants make food and give shelter'], [['Plante is altyd groter as diere, dus beskerm hulle hul', 'Plants are always bigger than animals, so they protect them'], ['Plante beweeg na diere toe om hulle te voed', 'Plants move towards animals to feed them'], ['Plante maak reën vir diere om water te drink', 'Plants make rain for animals to drink']], ['Plante is die begin van die voedselketting.', 'Plants are the start of the food chain.']),
    k(3, ['Watter een is ŉ voorbeeld van lewende dinge wat van mekaar afhang?', 'Which one is an example of living things depending on each other?'], ['ŉ Suikerbekkie wat neektar drink en protea’s bestuif', 'A sunbird drinking nectar and pollinating proteas'], [['ŉ Klip wat langs ŉ bos op die droë grond lê en rus', 'A stone that lies beside a bush on the dry ground'], ['Twee wolke wat in die lug ontmoet en saam een groot wolk word', 'Two clouds that meet in the sky and become one big cloud'], ['ŉ Voël wat vinnig by ŉ berg in die wind verbyvlieg sonder om te stop', 'A bird that flies quickly past a mountain in the wind without stopping']], ['Albei kry iets: kos en bestuiwing.', 'Both get something: food and pollination.']),
    k(3, ['Hoekom is ŉ hol boom belangrik vir uile en vlermuise?', 'Why is a hollow tree important to owls and bats?'], ['Dit gee skuiling om te rus en kleintjies groot te maak', 'It gives shelter for resting and raising young'], [['Dit maak heuning vir hulle om in die winter van te eet', 'It makes honey for them to eat during the winter'], ['Dit gee hulle sade om in die grond te plant vir kos', 'It gives them seeds to plant in the ground for food'], ['Dit dra stuifmeel van blom na blom vir hulle toe', 'It carries pollen from flower to flower for them']], ['Skuiling is een van die habitat-behoeftes.', 'Shelter is one of the habitat needs.']),
    k(3, ['Hoekom tel ons plante in ŉ klein vierkant in plaas van die hele veld?', 'Why do we count plants in a small square instead of the whole field?'], ['ŉ Monster is vinniger en gee ŉ idee van die hele area', 'A sample is quicker and gives an idea of the whole area'], [['Plante groei net in vierkante, so ons tel net daar waar hulle groei', 'Plants grow only in squares, so we count only where they grow'], ['Jy hoef glad nie te tel nie, want jy kan net raai hoeveel daar is', 'You do not need to count at all, because you can just guess how many'], ['Dit maak die plante seer as jy die hele veld deurloop om te tel', 'It hurts the plants if you walk through the whole field to count']], ['ŉ Goeie monster verteenwoordig die res.', 'A good sample represents the rest.']),
    k(3, ['Hoekom is dit belangrik om fynbosplante te beskerm wat nêrens anders groei nie?', 'Why is it important to protect fynbos plants that grow nowhere else?'], ['As hulle hier verdwyn, is hulle vir altyd van die aarde weg', 'If they vanish here, they are gone from the Earth for ever'], [['Hulle is die grootste plante op aarde, selfs groter as bome en woude', 'They are the biggest plants on Earth, even bigger than trees and forests'], ['Hulle kan nooit in potte groei nie, en ook nie in tuine of op plase nie', 'They can never grow in pots, and not in gardens or on farms either'], ['Hulle is almal giftig, so niemand mag hulle ooit aanraak of pluk nie', 'They are all poisonous, so no one may ever touch or pick them']], ['Elke soort kan net op ŉ plek wees.', 'Each kind exists only in one place.']),
    k(3, ['Watter twee hulpbronne het ŉ springbok en ŉ plant albei nodig?', 'Which two resources do a springbok and a plant both need?'], ['Lug en water', 'Air and water'], [['Vleis en been', 'Meat and bone'], ['Hoewe en horings', 'Hooves and horns'], ['Vere en neste', 'Feathers and nests']], ['Alle lewende dinge het lug en water nodig.', 'All living things need air and water.']),
    k(4, ['Plot A: 40 plante, 2 soorte. B: 15 plante, 6 soorte. C: 30 plante, 3 soorte. D: 10 plante, 1 soort. Watter een het die hoogste biodiversiteit?', 'Plot A: 40 plants, 2 kinds. B: 15 plants, 6 kinds. C: 30 plants, 3 kinds. D: 10 plants, 1 kind. Which has the highest biodiversity?'], ['B', 'B'], [['A', 'A'], ['C', 'C'], ['D', 'D']], ['Biodiversiteit tel soorte, nie net plante nie.', 'Biodiversity counts kinds, not just plants.']),
    k(4, ['ŉ Veld het 18 madeliefies van een soort. Watter stelling is waar?', 'A field has 18 daisies of one kind. Which statement is true?'], ['Die biodiversiteit is laag, want daar is net een soort', 'Biodiversity is low, because there is only one kind'], [['Dit is hoog, want daar is 18 plante in die hele veld', 'It is high, because there are 18 plants in the whole field'], ['Dit is nul, want madeliefies is klein en sag en sterf maklik', 'It is zero, because daisies are small and soft and die easily'], ['Mens kan dit nie sê sonder om die hele veld te meet nie', 'You cannot tell without measuring the whole field first']], ['Een soort = lae biodiversiteit, hoe baie plante ook.', 'One kind = low biodiversity, however many plants.']),
    k(4, ['Al die bye in ŉ vrugteboord vrek. Wat sal waarskynlik gebeur?', 'All the bees in an orchard die. What will probably happen?'], ['Minder blomme word bestuif, dus minder vrugte', 'Fewer flowers are pollinated, so there is less fruit'], [['Daar sal meer vrugte wees, omdat die bye nie meer eet nie', 'There will be more fruit, because the bees no longer eat any'], ['Niks sal gebeur nie, want vrugte groei vanself sonder bye', 'Nothing will happen, because fruit grows by itself without bees'], ['Die vrugte word groter, want die bye vat nie meer stuifmeel nie', 'The fruit becomes bigger, because bees no longer take the pollen']], ['Sonder bestuiwing vorm min vrugte.', 'Without pollination few fruits form.']),
    k(4, ['ŉ Boer kap al die doringbome in ŉ gebied af. Wie word die eerste geraak?', 'A farmer cuts down all the thorn trees in an area. Who is affected first?'], ['Voëls wat daarin nes maak en diere wat die blare eet', 'Birds that nest in them and animals that eat the leaves'], [['Visse in die see, ver van die doringbome af', 'Fish in the sea, far away from the thorn trees'], ['Diere wat net seegras by die kus eet en daar bly', 'Animals that eat only seagrass at the coast and live there'], ['Niemand nie, want bome is nie belangrik vir diere nie', 'No one, because trees are not important to animals']], ['Wat van die boom afhang, verloor kos of skuiling.', 'Whatever depends on the tree loses food or shelter.']),
    k(4, ['Veld A het 10 soorte plante; veld B het slegs gras. ŉ Siekte maak een soort in elke veld dood. In watter veld bly meer kos oor?', 'Field A has 10 kinds of plants; field B has only grass. A disease kills one kind in each field. Which field keeps more food?'], ['Veld A, want 9 soorte bly nog oor', 'Field A, because 9 kinds are left'], [['Veld B, want gras is sterker as ander plante en oorleef', 'Field B, because grass is stronger than other plants and survives'], ['Albei verloor alles, want die siekte versprei na al die plante', 'Both lose everything, because the disease spreads to all plants'], ['Albei verloor ewe veel, want elkeen verloor net een soort', 'Both lose the same amount, because each lost just one kind']], ['In B is die enigste soort dood; in A bly 9 soorte.', 'In B the only kind is dead; in A 9 kinds remain.']),
    k(5, ['(1) wilde blomme word verwyder; (2) minder bye; (3) minder blomme in die vrugteboord bestuif; (4) minder vrugte. Watter volgorde is reg?', '(1) wild flowers are removed; (2) fewer bees; (3) fewer orchard flowers pollinated; (4) less fruit. Which order is correct?'], ['1 → 2 → 3 → 4', '1 → 2 → 3 → 4'], [['1 → 3 → 2 → 4', '1 → 3 → 2 → 4'], ['2 → 1 → 4 → 3', '2 → 1 → 4 → 3'], ['3 → 1 → 2 → 4', '3 → 1 → 2 → 4']], ['Elke stap veroorsaak die volgende.', 'Each step causes the next one.']),
    k(5, ['Hoekom sê die totale aantal plante in ŉ vierkant niks oor biodiversiteit nie?', 'Why does the total number of plants in a square tell us nothing about biodiversity?'], ['Biodiversiteit tel verskillende soorte, en twee vierkante met dieselfde totaal kan verskillende aantal soorte hê', 'Biodiversity counts different kinds, and two squares with the same total can have different numbers of kinds'], [['Biodiversiteit tel net diere, en plante is glad nie deel daarvan nie, so die totaal van plante maak nie saak nie', 'Biodiversity counts only animals, and plants are not part of it at all, so the total of plants does not matter'], ['Plante tel nie as lewend nie, en daarom kan hulle nie in ŉ telling van biodiversiteit gebruik word nie', 'Plants do not count as alive, and so they cannot be used in a count of biodiversity'], ['Ons mag net gras tel, omdat dit die enigste plant is wat in ŉ vierkant groei en nie beweeg nie', 'We may only count grass, because it is the only plant that grows in a square and does not move']], ['20 gras + 0 ander = 1 soort; 5 + 5 + 5 + 5 = 4 soorte.', '20 grass + 0 others = 1 kind; 5 + 5 + 5 + 5 = 4 kinds.']),
    k(5, ['ŉ Vlei het paddas, visse, riete, voëls en naaldekokers. Watter aksie sal biodiversiteit waarskynlik die meeste verminder?', 'A wetland has frogs, fish, reeds, birds and dragonflies. Which action would most likely reduce biodiversity?'], ['Die vlei droogmaak', 'Draining the wetland'], [['Inheemse riete aanplant', 'Planting indigenous reeds'], ['Die water skoon hou', 'Keeping the water clean'], ['ŉ Voëlskuiling bou', 'Building a bird hide']], ['Sonder water verdwyn die habitat en die diere daarin.', 'Without water the habitat and its animals disappear.']),
  ],
};

// ───────────────────────── Unit 20: animals with and without bones ─────────────────────────

const node = (x: number, y: number, fill: string) => `<circle cx="${x}" cy="${y}" r="25" fill="${fill}" stroke="#333" stroke-width="2.5"/>`;
const ANIMAL_TREE = `
<rect x="0" y="0" width="400" height="300" fill="#fffaf0"/>
<g fill="none" stroke="#333" stroke-width="3"><path d="M200 62 L200 84 M70 84 H240 M70 84 V104 M240 84 V104"/><path d="M70 156 V210"/><path d="M240 156 V176 M140 176 H364 M140 176 V210 M196 176 V210 M252 176 V210 M308 176 V210 M364 176 V210"/></g>
<rect x="150" y="14" width="100" height="48" rx="14" fill="#ffe9a8" stroke="#333" stroke-width="2.5"/>
<circle cx="178" cy="38" r="9" fill="#f6b8c6" stroke="#333" stroke-width="2"/><circle cx="204" cy="38" r="9" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="20" y="104" width="100" height="52" rx="14" fill="#e3d6f5" stroke="#333" stroke-width="2.5"/>
<path d="M44 130 C52 118 60 144 68 130 C76 118 84 144 94 128" fill="none" stroke="#8e6fd1" stroke-width="5" stroke-linecap="round"/>
<rect x="190" y="104" width="100" height="52" rx="14" fill="#cfe8f7" stroke="#333" stroke-width="2.5"/>
<g fill="#fffaf0" stroke="#333" stroke-width="2"><circle cx="206" cy="130" r="4"/><circle cx="220" cy="130" r="4"/><circle cx="234" cy="130" r="4"/><circle cx="248" cy="130" r="4"/><circle cx="262" cy="130" r="4"/><circle cx="276" cy="130" r="4"/></g>
${node(70, 235, '#e3d6f5')}
<g stroke="#333" stroke-width="2" fill="none"><path d="M54 226 L44 218 M54 234 L42 234 M54 242 L44 252 M60 247 L54 258 M86 226 L96 218 M86 234 L98 234 M86 242 L96 252 M80 247 L86 258"/></g>
<ellipse cx="70" cy="236" rx="11" ry="9" fill="#8e6fd1" stroke="#333" stroke-width="2"/><circle cx="70" cy="224" r="6" fill="#8e6fd1" stroke="#333" stroke-width="2"/>
${node(140, 235, '#bfe2f5')}
<ellipse cx="136" cy="235" rx="14" ry="9" fill="#5ba3d6" stroke="#333" stroke-width="2"/><path d="M148 235 L160 226 L160 244Z" fill="#5ba3d6" stroke="#333" stroke-width="2"/><circle cx="128" cy="233" r="2" fill="#333"/>
${node(196, 235, '#d5f0c2')}
<ellipse cx="196" cy="238" rx="14" ry="9" fill="#5fbf63" stroke="#333" stroke-width="2"/><circle cx="187" cy="228" r="5" fill="#5fbf63" stroke="#333" stroke-width="2"/><circle cx="205" cy="228" r="5" fill="#5fbf63" stroke="#333" stroke-width="2"/><circle cx="187" cy="228" r="1.8" fill="#333"/><circle cx="205" cy="228" r="1.8" fill="#333"/>
${node(252, 235, '#fbe3b5')}
<path d="M236 244 C244 222 252 252 260 230 C264 224 270 228 268 236" fill="none" stroke="#333" stroke-width="9" stroke-linecap="round"/><path d="M236 244 C244 222 252 252 260 230 C264 224 270 228 268 236" fill="none" stroke="#c9a14a" stroke-width="6" stroke-linecap="round"/>
${node(308, 235, '#ffd1e0')}
<ellipse cx="306" cy="238" rx="13" ry="9" fill="#e8584d" stroke="#333" stroke-width="2"/><circle cx="316" cy="226" r="6" fill="#e8584d" stroke="#333" stroke-width="2"/><path d="M321 225 l8 2 l-8 3z" fill="#f5a047" stroke="#333" stroke-width="1.5"/><path d="M294 238 l-12 6 l12 2z" fill="#e8584d" stroke="#333" stroke-width="1.5"/>
${node(364, 235, '#e9d4bc')}
<ellipse cx="362" cy="240" rx="14" ry="8" fill="#b9854e" stroke="#333" stroke-width="2"/><circle cx="376" cy="230" r="7" fill="#b9854e" stroke="#333" stroke-width="2"/><path d="M372 224 l-2 -7 l6 4z M380 224 l4 -6 l1 7z" fill="#b9854e" stroke="#333" stroke-width="1.5"/><path d="M350 238 l-8 -6" stroke="#333" stroke-width="3" stroke-linecap="round"/><path d="M356 246 v10 M368 246 v10" stroke="#333" stroke-width="3"/>`;

const U20: Unit = {
  id: 'body-vertebrates-invertebrates',
  title: B('Diere met en sonder bene', 'Animals with and without bones'),
  blurb: B('Is ŉ spinnekop ŉ insek? En waarom is ŉ dolfyn nie ŉ vis nie?', 'Is a spider an insect? And why is a dolphin not a fish?'),
  pic: 'frog',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Plants and animals on Earth (animals with and without bones)' }],
  pages: [
    {
      title: B('Diere sonder rugstring', 'Animals without a backbone'),
      text: B(
        'Die meeste diere het geen rugstring (werwelkolom) en geen bene nie. Hulle is ongewerwelde diere (invertebrate). Party, soos erdwurms, is sag. Ander het ŉ harde dop of ŉ harde buiteskelet, soos slakke, krappe, spinnekoppe en insekte.\n\nŉ Insek het ses pote en drie liggaamsdele (kop, borskas en agterlyf). ŉ Spinnekop het agt pote en twee liggaamsdele, en skerpioene het ook agt pote. ŉ Krap het tien pote.',
        'Most animals have no backbone (spine) and no bones. They are invertebrates. Some, like earthworms, are soft. Others have a hard shell or a hard outer skeleton, such as snails, crabs, spiders and insects.\n\nAn insect has six legs and three body parts (head, thorax and abdomen). A spider has eight legs and two body parts, and scorpions also have eight legs. A crab has ten legs.',
      ),
      pic: 'bug',
      fun: B('Meer as 9 uit elke 10 diersoorte op aarde is ongewerwelde diere.', 'More than 9 out of every 10 kinds of animal on Earth are invertebrates.'),
    },
    {
      title: B('Diere met ŉ rugstring', 'Animals with a backbone'),
      text: B(
        'Gewerwelde diere (vertebrate) het ŉ rugstring van klein beentjies, die werwels, en ŉ geraamte binne-in hul liggaam. Daar is vyf groepe: visse, amfibieë, reptiele, voëls en soogdiere.\n\nAl vyf groepe is gewerwelde diere, ook al lyk hulle baie verskillend. Mense is soogdiere, dus het ons ook ŉ rugstring.',
        'Vertebrates have a backbone of small bones, the vertebrae, and a skeleton inside their body. There are five groups: fish, amphibians, reptiles, birds and mammals.\n\nAll five groups are vertebrates, even though they look very different. Humans are mammals, so we have a backbone too.',
      ),
      pic: 'bone',
    },
    {
      title: B('Die vyf groepe gewerwelde diere', 'The five groups of vertebrates'),
      text: B(
        '• Visse: skubbe, vinne, asem met kiewe, lê eiers in water.\n• Amfibieë (soos paddas): klam, gladde vel; begin in water met kiewe, as grootmense het hulle longe.\n• Reptiele (slange, akkedisse, skilpaaie, krokodille): droë skubbe, longe, eiers met leerdoppe op land.\n• Voëls: vere, vlerke, harde eiers.\n• Soogdiere: hare of pels, voed hul kleintjies met melk, meeste kry lewende kleintjies.\n\nWalvisse, dolfyne en vlermuise is ook soogdiere.',
        '• Fish: scales, fins, breathe with gills, lay eggs in water.\n• Amphibians (like frogs): moist, smooth skin; begin life in water with gills, adults have lungs.\n• Reptiles (snakes, lizards, tortoises, crocodiles): dry scales, lungs, leathery-shelled eggs on land.\n• Birds: feathers, wings, hard-shelled eggs.\n• Mammals: hair or fur, feed their young on milk, most give birth to live young.\n\nWhales, dolphins and bats are mammals too.',
      ),
      pic: 'dolphin',
    },
    {
      title: B('ŉ Sleutel gebruik', 'Using a key'),
      text: B(
        'ŉ Sleutel is ŉ reeks ja/nee-vrae om ŉ dier te identifiseer.\n1. Het dit ŉ rugstring? Nee: ongewerwelde. Ja: gaan na 2.\n2. Het dit vere? Ja: voël. Nee: gaan na 3.\n3. Het dit hare en gee dit melk? Ja: soogdier. Nee: gaan na 4.\n4. Het dit klam, gladde vel? Ja: amfibie. Nee: gaan na 5.\n5. Het dit vinne en kiewe? Ja: vis. Nee: reptiel.',
        'A key is a series of yes/no questions to identify an animal.\n1. Does it have a backbone? No: invertebrate. Yes: go to 2.\n2. Does it have feathers? Yes: bird. No: go to 3.\n3. Does it have hair and give milk? Yes: mammal. No: go to 4.\n4. Does it have moist, smooth skin? Yes: amphibian. No: go to 5.\n5. Does it have fins and gills? Yes: fish. No: reptile.',
      ),
      pic: 'magnifying-glass-tilted-left',
    },
    {
      title: B('Die diereboom', 'The animal tree'),
      text: B(
        'Alle diere pas op hierdie boom. Tik op die kolletjies om elke tak te sien.',
        'All animals fit on this tree. Tap the dots to see each branch.',
      ),
      diagram: {
        svg: ANIMAL_TREE,
        parts: [
          { id: 'animals', x: 232, y: 38, name: B('Diere', 'Animals'), info: B('Almal kry hul kos uit ander lewende dinge en kan beweeg. Hulle split in twee groot groepe.', 'All get their food from other living things and can move. They split into two big groups.') },
          { id: 'invert', x: 104, y: 130, name: B('Ongewerwelde diere', 'Invertebrates'), info: B('Geen rugstring nie: wurms, slakke, insekte, spinnekoppe, skerpioene, krappe en meer.', 'No backbone: worms, snails, insects, spiders, scorpions, crabs and more.') },
          { id: 'vert', x: 276, y: 130, name: B('Gewerwelde diere', 'Vertebrates'), info: B('Het ŉ rugstring en ŉ geraamte binne-in. Vyf groepe.', 'Have a backbone and a skeleton inside. Five groups.') },
          { id: 'fish', x: 160, y: 255, name: B('Visse', 'Fish'), info: B('Skubbe, vinne en kiewe; leef in water.', 'Scales, fins and gills; live in water.') },
          { id: 'amph', x: 216, y: 255, name: B('Amfibieë', 'Amphibians'), info: B('Klam vel; jonk in water, grootmense op land en in water (paddas).', 'Moist skin; young in water, adults on land and in water (frogs).') },
          { id: 'rept', x: 272, y: 255, name: B('Reptiele', 'Reptiles'), info: B('Droë skubbe; slange, akkedisse, skilpaaie en krokodille.', 'Dry scales; snakes, lizards, tortoises and crocodiles.') },
          { id: 'bird', x: 328, y: 255, name: B('Voëls', 'Birds'), info: B('Vere en vlerke; lê eiers met harde dop.', 'Feathers and wings; lay hard-shelled eggs.') },
          { id: 'mammal', x: 384, y: 255, name: B('Soogdiere', 'Mammals'), info: B('Hare of pels en melk vir die kleintjies; ook mense, walvisse en vlermuise.', 'Hair or fur and milk for the young; also humans, whales and bats.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Diere sonder ŉ rugstring heet …', 'Animals without a backbone are called …'], ['Ongewerwelde diere, soos slakke', 'Invertebrates, like snails'], [['Gewerwelde diere, soos visse en paddas', 'Vertebrates, like fish and frogs'], ['Amfibieë, soos paddas en akkedisse', 'Amphibians, like frogs and toads'], ['Soogdiere, soos katte en honde', 'Mammals, like cats and dogs']], ['In = sonder; vertebra = werwel.', 'In = without; vertebra = backbone bone.']),
    k(1, ['Watter dier het ŉ rugstring?', 'Which animal has a backbone?'], ['ŉ Padda', 'A frog'], [['ŉ Spinnekop', 'A spider'], ['ŉ Erdwurm', 'An earthworm'], ['ŉ Krap', 'A crab']], ['ŉ Padda is ŉ amfibie, dus gewerwel.', 'A frog is an amphibian, so a vertebrate.'], 'frog'),
    k(1, ['Watter groep het vere?', 'Which group has feathers?'], ['Voëls', 'Birds'], [['Visse', 'Fish'], ['Reptiele', 'Reptiles'], ['Soogdiere', 'Mammals']], ['Vere is net by voëls.', 'Only birds have feathers.'], 'bird'),
    k(1, ['ŉ Walvis is ŉ soogdier. Tot watter groep behoort ŉ mens?', 'A whale is a mammal. Which group does a human belong to?'], ['Soogdiere, met hare en melk', 'Mammals, with hair and milk'], [['Visse, wat met kiewe in water asem', 'Fish, which breathe with gills in water'], ['Voëls, wat vere het en eiers lê', 'Birds, which have feathers and lay eggs'], ['Reptiele, wat droë skubbe het en eiers lê', 'Reptiles, which have dry scales and lay eggs']], ['Mense het hare en voed babas met melk.', 'Humans have hair and feed babies milk.']),
    k(2, ['Hoeveel pote het ŉ insek?', 'How many legs does an insect have?'], ['Ses', 'Six'], [['Vier', 'Four'], ['Agt', 'Eight'], ['Tien', 'Ten']], ['Insekte het ses pote en drie liggaamsdele.', 'Insects have six legs and three body parts.'], 'honeybee'),
    k(2, ['Hoeveel pote het ŉ spinnekop?', 'How many legs does a spider have?'], ['Agt bene', 'Eight legs'], [['Ses bene', 'Six legs'], ['Twaalf bene', 'Twelve legs'], ['Tien bene', 'Ten legs']], ['ŉ Spinnekop is nie ŉ insek nie: agt pote, twee liggaamsdele.', 'A spider is not an insect: eight legs, two body parts.'], 'spider'),
    k(2, ['Watter een is ŉ ongewerwelde dier?', 'Which one is an invertebrate?'], ['ŉ Slak', 'A snail'], [['ŉ Skilpad', 'A tortoise'], ['ŉ Padda', 'A frog'], ['ŉ Akkedis', 'A lizard']], ['ŉ Slak het ŉ dop maar geen rugstring nie.', 'A snail has a shell but no backbone.'], 'snail'),
    k(2, ['Watter groep voed hul kleintjies met melk?', 'Which group feeds their young with milk?'], ['Soogdiere, soos katte en walvisse', 'Mammals, like cats and whales'], [['Visse, soos haaie en vlagsnoeke', 'Fish, like sharks and trout'], ['Voëls, soos arende en pikkewyne', 'Birds, like eagles and penguins'], ['Reptiele, soos slange en akkedisse', 'Reptiles, like snakes and lizards']], ['“Soog” beteken melk gee.', '“Mammal” comes from the milk-giving glands.']),
    k(2, ['Waarmee asem ŉ vis?', 'What does a fish breathe with?'], ['Kiewe', 'Gills'], [['Longe', 'Lungs'], ['Vlerke', 'Wings'], ['Hare', 'Hair']], ['Kiewe haal suurstof uit die water.', 'Gills take oxygen from the water.']),
    k(2, ['ŉ Krokodil is ŉ …', 'A crocodile is a …'], ['Reptiel', 'Reptile'], [['Vis', 'Fish'], ['Amfibie', 'Amphibian'], ['Soogdier', 'Mammal']], ['Droë skubbe en eiers met leerdoppe op land.', 'Dry scales and leathery-shelled eggs on land.'], 'crocodile'),
    k(3, ['Hoe verskil ŉ paddavissie van ŉ volwasse padda?', 'How is a tadpole different from an adult frog?'], ['Die paddavissie leef in water en asem met kiewe; die padda het longe', 'The tadpole lives in water and breathes with gills; the frog has lungs'], [['Die paddavissie het vere en vlieg bo die water uit, maar die padda nie, want dit het vlerke nie', 'The tadpole has feathers and flies out over the water, but the frog does not, as it has no wings'], ['Die padda het kiewe en die paddavissie het longe en asem lug wanneer dit in die water is', 'The frog has gills and the tadpole has lungs and breathes air when it is in the water'], ['Hulle verskil glad nie, want albei leef net op droë land en asem net met longe', 'They do not differ at all, because both live only on dry land and breathe with lungs only']], ['Amfibieë verander as hulle groot word.', 'Amphibians change as they grow up.']),
    k(3, ['Watter paar is albei ongewerwelde diere?', 'Which pair are both invertebrates?'], ['ŉ Krap en ŉ erdwurm', 'A crab and an earthworm'], [['ŉ Padda en ŉ krap, albei uit die water', 'A frog and a crab, both from the water'], ['ŉ Slang en ŉ slak, albei sonder pote', 'A snake and a snail, both without legs'], ['ŉ Vis en ŉ mier, albei klein diertjies', 'A fish and an ant, both small animals']], ['Krap en erdwurm het geen rugstring nie.', 'A crab and an earthworm have no backbone.']),
    k(3, ['ŉ Vlermuis vlieg, maar het pels en voed sy kleintjies met melk. Tot watter groep behoort dit?', 'A bat flies, but has fur and feeds its young milk. Which group does it belong to?'], ['Soogdiere, want dit het pels en gee melk', 'Mammals, because it has fur and gives milk'], [['Voëls, want dit het vlerke en kan vlieg', 'Birds, because it has wings and can fly'], ['Reptiele, want dit het ŉ vel en lê eiers', 'Reptiles, because it has skin and lays eggs'], ['Amfibieë, want dit leef in sowel die lug as water', 'Amphibians, because it lives in both air and water']], ['Pels en melk is kenmerke van soogdiere; vlieg nie.', 'Fur and milk are mammal features; flying is not.'], 'bat'),
    k(3, ['ŉ Dier het ŉ harde buiteskelet en ses pote. Wat is dit waarskynlik?', 'An animal has a hard outer skeleton and six legs. What is it probably?'], ['ŉ Kewer', 'A beetle'], [['ŉ Spinnekop', 'A spider'], ['ŉ Krap', 'A crab'], ['ŉ Slak', 'A snail']], ['Ses pote = insek.', 'Six legs = insect.'], 'beetle'),
    k(3, ['Hoekom is ŉ dolfyn nie ŉ vis nie?', 'Why is a dolphin not a fish?'], ['Dit asem lug met longe en voed sy kleintjies met melk', 'It breathes air with lungs and feeds its young milk'], [['Dit leef in water, en alle diere wat in water leef, is visse', 'It lives in water, and every animal that lives in water is a fish'], ['Dit het vinne, en alle diere met vinne is dus visse', 'It has fins, and every animal with fins is therefore a fish'], ['Dit swem baie vinnig, en alle vinnige swemmers is visse', 'It swims very fast, and all fast swimmers are fish']], ['Visse leef ook in water en het vinne, dus is dit nie die rede nie.', 'Fish also live in water and have fins, so those are not the reason.'], 'dolphin'),
    k(3, ['Vir watter dier sou die antwoord op “Het dit ŉ rugstring?” nee wees?', 'For which animal would the answer to “Does it have a backbone?” be no?'], ['ŉ Skerpioen', 'A scorpion'], [['ŉ Akkedis', 'A lizard'], ['ŉ Volstruis', 'An ostrich'], ['ŉ Padda', 'A frog']], ['Skerpioene is ongewerwelde diere.', 'Scorpions are invertebrates.'], 'scorpion'),
    k(4, ['Sleutel: 1 Rugstring? Nee → ongewerwel; ja → 2. 2 Vere? Ja → voël; nee → 3. 3 Pels en melk? Ja → soogdier; nee → 4. 4 Klam, gladde vel? Ja → amfibie; nee → 5. 5 Vinne en kiewe? Ja → vis; nee → reptiel. Dier X: rugstring, geen vere, geen pels, droë skubbe, longe, lê eiers op land. Wat is dit?', 'Key: 1 Backbone? No → invertebrate; yes → 2. 2 Feathers? Yes → bird; no → 3. 3 Fur and milk? Yes → mammal; no → 4. 4 Moist, smooth skin? Yes → amphibian; no → 5. 5 Fins and gills? Yes → fish; no → reptile. Animal X: backbone, no feathers, no fur, dry scales, lungs, lays eggs on land. What is it?'], ['ŉ Reptiel', 'A reptile'], [['ŉ Amfibie', 'An amphibian'], ['ŉ Vis', 'A fish'], ['ŉ Soogdier', 'A mammal']], ['By stap 4 en 5 is die antwoord nee en nee, dus reptiel.', 'At steps 4 and 5 the answers are no and no, so reptile.']),
    k(4, ['Dieselfde sleutel (rugstring? vere? pels en melk? klam, gladde vel? vinne en kiewe?). Dier Y: rugstring, geen vere, geen pels, klam gladde vel, lê eiers in water. Wat is dit?', 'The same key (backbone? feathers? fur and milk? moist, smooth skin? fins and gills?). Animal Y: backbone, no feathers, no fur, moist smooth skin, lays eggs in water. What is it?'], ['ŉ Amfibie wat in water begin lewe', 'An amphibian that begins life in water'], [['ŉ Reptiel met droë, growwe skubbe op sy vel', 'A reptile with dry, rough scales on its skin'], ['ŉ Vis met vinne en kiewe vir sy hele lewe', 'A fish with fins and gills for its whole life'], ['ŉ Voël met vere en ŉ harde snawel', 'A bird with feathers and a hard beak']], ['Klam, gladde vel by stap 4 = amfibie.', 'Moist, smooth skin at step 4 = amphibian.']),
    k(4, ['ŉ Dier het ses pote, drie liggaamsdele, vlerke en geen rugstring nie. Watter beskrywing pas?', 'An animal has six legs, three body parts, wings and no backbone. Which description fits?'], ['ŉ Ongewerwelde dier (ŉ insek)', 'An invertebrate (an insect)'], [['ŉ Gewerwelde dier (ŉ voël met vere)', 'A vertebrate (a bird with feathers)'], ['ŉ Gewerwelde dier (ŉ reptiel met skubbe)', 'A vertebrate (a reptile with scales)'], ['ŉ Soogdier (met pels en ŉ rugstring)', 'A mammal (with fur and a backbone)']], ['Geen rugstring = ongewerwel; ses pote = insek.', 'No backbone = invertebrate; six legs = insect.']),
    k(4, ['Wat is waar van ALLE gewerwelde diere?', 'What is true of ALL vertebrates?'], ['Hulle het ŉ rugstring van werwels', 'They have a backbone made of vertebrae'], [['Hulle het almal pels of hare op hul lyf', 'They all have fur or hair on their bodies'], ['Hulle lê almal eiers waaruit hul kleintjies kom', 'They all lay eggs from which their young hatch'], ['Hulle leef almal net op droë land, nie in water nie', 'They all live only on dry land, not in water']], ['Dit is die enigste kenmerk wat al vyf groepe deel.', 'It is the only feature all five groups share.']),
    k(4, ['ŉ Pikkewyn kan nie vlieg nie. Hoekom is dit tog ŉ voël?', 'A penguin cannot fly. Why is it still a bird?'], ['Dit het vere en lê eiers met harde doppe', 'It has feathers and lays hard-shelled eggs'], [['Dit swem baie goed, en alle swemmers is voëls', 'It swims very well, and all swimmers are birds'], ['Dit het vlerke, en alle diere met vlerke is voëls', 'It has wings, and all animals with wings are birds'], ['Dit leef by die kus, en alle kusdiere is voëls', 'It lives on the coast, and all coastal animals are birds']], ['Voëls word deur hul vere herken, nie deur te vlieg nie.', 'Birds are known by their feathers, not by flying.'], 'penguin'),
    k(5, ['ŉ Leerder sorteer: krokodil, padda, arend, slak, springbok, spinnekop. Hoeveel is gewerwel en hoeveel verskillende gewerwelde groepe is daar?', 'A learner sorts: crocodile, frog, eagle, snail, springbok, spider. How many are vertebrates and how many different vertebrate groups are there?'], ['4 gewerwelde diere in 4 groepe', '4 vertebrates in 4 groups'], [['6 gewerwelde diere in 4 groepe', '6 vertebrates in 4 groups'], ['4 gewerwelde diere in 3 groepe', '4 vertebrates in 3 groups'], ['5 gewerwelde diere in 4 groepe', '5 vertebrates in 4 groups']], ['Krokodil (reptiel), padda (amfibie), arend (voël), springbok (soogdier); slak en spinnekop is ongewerwel.', 'Crocodile (reptile), frog (amphibian), eagle (bird), springbok (mammal); snail and spider are invertebrates.']),
    k(5, ['Insekte het ŉ harde buiteskelet, nie ŉ rugstring nie. Watter taak deel albei soorte skelette?', 'Insects have a hard outer skeleton, not a backbone. Which job do both kinds of skeleton share?'], ['Hulle ondersteun en beskerm die liggaam', 'They support and protect the body'], [['Hulle help die dier om vinniger te asem as ander diere', 'They help the animal to breathe faster than other animals'], ['Hulle maak kos vir die dier wanneer dit honger is', 'They make food for the animal whenever it is hungry'], ['Hulle gee die dier sy kleur en patroon op sy vel', 'They give the animal its colour and pattern on its skin']], ['Skelette gee vorm en beskerming, binne of buite.', 'Skeletons give shape and protection, inside or outside.']),
    k(5, ['ŉ Dier lê sagte eiers in water, sy jong asem met kiewe, maar die volwassene het vier pote en longe. Watter groep?', 'An animal lays soft eggs in water, its young breathe with gills, but the adult has four legs and lungs. Which group?'], ['Amfibie, soos ŉ padda', 'Amphibian, like a frog'], [['Vis, soos ŉ forel', 'Fish, like a trout'], ['Reptiel, soos ŉ akkedis', 'Reptile, like a lizard'], ['Soogdier, soos ŉ rot', 'Mammal, like a rat']], ['Die verandering van kiewe na longe is tipies van amfibieë.', 'The change from gills to lungs is typical of amphibians.']),
  ],
};

// ───────────────────────── Unit 21: life cycles ─────────────────────────

/** a ring of stages joined by arrows; `icons` are drawn around (0,0) of every circle of radius 28 */
const CYCLE = (icons: string[], fills: string[]): { svg: string; pts: Array<[number, number]> } => {
  const n = icons.length;
  const R = 100;
  const cx = 200;
  const cy = 150;
  const rad = (d: number) => (d * Math.PI) / 180;
  const at = (d: number): [number, number] => [Math.round(cx + R * Math.cos(rad(d))), Math.round(cy + R * Math.sin(rad(d)))];
  const f = (v: number) => Math.round(v * 10) / 10;
  let s = '<rect x="0" y="0" width="400" height="300" fill="#fffaf0"/>';
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) {
    const a = -90 + (360 / n) * i;
    const b = a + 360 / n;
    const [x1, y1] = at(a + 19);
    const [x2, y2] = at(b - 19);
    const t = rad(b - 19);
    const tx = -Math.sin(t);
    const ty = Math.cos(t);
    const nx = Math.cos(t);
    const ny = Math.sin(t);
    s += `<path d="M${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2}" fill="none" stroke="#333" stroke-width="3"/>`;
    s += `<path d="M${f(x2 + 6 * tx)} ${f(y2 + 6 * ty)} L${f(x2 - 5 * tx + 6 * nx)} ${f(y2 - 5 * ty + 6 * ny)} L${f(x2 - 5 * tx - 6 * nx)} ${f(y2 - 5 * ty - 6 * ny)}Z" fill="#333"/>`;
  }
  for (let i = 0; i < n; i++) {
    const [x, y] = at(-90 + (360 / n) * i);
    pts.push([x + 21, y + 21]);
    s += `<g transform="translate(${x} ${y})"><circle r="29" fill="${fills[i]}" stroke="#333" stroke-width="2.5"/><g transform="scale(1.45)">${icons[i]}</g></g>`;
  }
  return { svg: s, pts };
};

const LEAF = (x: number, y: number, r: number, c = '#5fbf63') => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="${c}" stroke="#333" stroke-width="1.5" transform="rotate(${r} ${x} ${y})"/>`;
const BEAN = CYCLE(
  [
    `<ellipse rx="12" ry="7" fill="#b9854e" stroke="#333" stroke-width="2" transform="rotate(-25)"/><path d="M-4 -2 q4 4 8 0" fill="none" stroke="#7a5230" stroke-width="1.5"/>`,
    `<path d="M-13 13 h26" stroke="#7a5230" stroke-width="3"/><path d="M0 13 V-1" stroke="#5fbf63" stroke-width="3"/>${LEAF(-7, -3, -30)}${LEAF(7, -5, 30)}`,
    `<path d="M-14 15 h28" stroke="#7a5230" stroke-width="3"/><path d="M0 15 V-14" stroke="#5fbf63" stroke-width="3.5"/>${LEAF(-8, 3, -30)}${LEAF(8, -2, 30)}${LEAF(-7, -9, -30)}${LEAF(7, -13, 30)}`,
    `<path d="M0 16 V0" stroke="#5fbf63" stroke-width="3"/><g fill="#ffd1e0" stroke="#333" stroke-width="1.5"><circle cx="0" cy="-12" r="5"/><circle cx="-8" cy="-6" r="5"/><circle cx="8" cy="-6" r="5"/><circle cx="-5" cy="2" r="5"/><circle cx="5" cy="2" r="5"/></g><circle cx="0" cy="-5" r="4" fill="#ffd54a" stroke="#333" stroke-width="1.5"/>`,
    `<ellipse rx="17" ry="6" fill="#8fcf72" stroke="#333" stroke-width="2" transform="rotate(-30)"/><g fill="#5a7d2a"><circle cx="-8" cy="4" r="2.2"/><circle cx="0" cy="-1" r="2.2"/><circle cx="8" cy="-7" r="2.2"/></g>`,
    `<g fill="#b9854e" stroke="#333" stroke-width="1.5"><ellipse cx="-9" cy="2" rx="5" ry="3.2"/><ellipse cx="8" cy="-8" rx="5" ry="3.2"/><ellipse cx="9" cy="9" rx="5" ry="3.2"/></g><path d="M-3 -2 l5 -3 M2 6 l4 2 M-14 -8 l-5 -2" stroke="#333" stroke-width="1.5" fill="none"/>`,
  ],
  ['#fbe3b5', '#d5f0c2', '#d5f0c2', '#ffd1e0', '#e3f2c0', '#fbe3b5'],
);

const TAD = `<circle cx="-5" cy="0" r="7" fill="#4a4a3a" stroke="#333" stroke-width="1.5"/><path d="M2 0 C8 -6 12 5 18 0" fill="none" stroke="#4a4a3a" stroke-width="4" stroke-linecap="round"/>`;
const FROG = CYCLE(
  [
    `<g fill="#e6f6ff" stroke="#333" stroke-width="1.5"><circle cx="-7" cy="-5" r="6"/><circle cx="6" cy="-6" r="6"/><circle cx="-1" cy="5" r="6"/><circle cx="-12" cy="6" r="5"/><circle cx="10" cy="6" r="5"/></g><g fill="#333"><circle cx="-7" cy="-5" r="2"/><circle cx="6" cy="-6" r="2"/><circle cx="-1" cy="5" r="2"/><circle cx="-12" cy="6" r="1.8"/><circle cx="10" cy="6" r="1.8"/></g>`,
    `<g transform="translate(-3 0)">${TAD}</g>`,
    `<g transform="translate(-3 0)">${TAD}<path d="M-6 6 l-3 7 M0 6 l-1 8" stroke="#4a4a3a" stroke-width="3" stroke-linecap="round"/></g>`,
    `<ellipse cx="0" cy="3" rx="11" ry="7" fill="#7cc576" stroke="#333" stroke-width="2"/><circle cx="-5" cy="-5" r="3.5" fill="#7cc576" stroke="#333" stroke-width="1.5"/><circle cx="5" cy="-5" r="3.5" fill="#7cc576" stroke="#333" stroke-width="1.5"/><path d="M-9 7 l-4 4 M9 7 l4 4" stroke="#333" stroke-width="2.5" stroke-linecap="round"/><path d="M-9 7 l-4 4 M9 7 l4 4" stroke="#7cc576" stroke-width="1.5" stroke-linecap="round"/>`,
    `<ellipse cx="0" cy="3" rx="15" ry="10" fill="#5fbf63" stroke="#333" stroke-width="2"/><circle cx="-7" cy="-8" r="5" fill="#5fbf63" stroke="#333" stroke-width="1.5"/><circle cx="7" cy="-8" r="5" fill="#5fbf63" stroke="#333" stroke-width="1.5"/><circle cx="-7" cy="-8" r="1.8" fill="#333"/><circle cx="7" cy="-8" r="1.8" fill="#333"/><path d="M-12 8 l-5 5 M12 8 l5 5" stroke="#333" stroke-width="3.5" stroke-linecap="round"/><path d="M-12 8 l-5 5 M12 8 l5 5" stroke="#5fbf63" stroke-width="2" stroke-linecap="round"/>`,
  ],
  ['#e6f6ff', '#d5eaf7', '#d5eaf7', '#e3f2c0', '#d5f0c2'],
);

const U21: Unit = {
  id: 'body-life-cycles',
  title: B('Lewensiklusse', 'Life cycles'),
  blurb: B('Van saad tot saad en van eier tot eier: die kringloop van die lewe.', 'From seed to seed and from egg to egg: the circle of life.'),
  pic: 'hatching-chick',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 1, subject: 'Natural Sciences and Technology', topic: 'Life and Living: Life cycles' }],
  pages: [
    {
      title: B('Wat is ŉ lewensiklus?', 'What is a life cycle?'),
      text: B(
        'Elke plant en dier groei en ontwikkel in fases. ŉ Lewensiklus beskryf hierdie fases en hoe een geslag aanleiding gee tot die volgende deur voortplanting. Dit begin by ŉ saad of eier en eindig by volwassenes wat weer saad of eiers maak.\n\nDood kan op enige stadium plaasvind, en baie plante en diere sterf voordat hulle volwasse word.',
        'Every plant and animal grows and develops in stages. A life cycle describes these stages and how one generation leads to the next through reproduction. It begins with a seed or egg and ends with adults that make seeds or eggs again.\n\nDeath can happen at any stage, and many plants and animals die before they become adults.',
      ),
      pic: 'seedling',
    },
    {
      title: B('Die lewensiklus van ŉ blomplant', 'The life cycle of a flowering plant'),
      text: B(
        'ŉ Boontjieplant begin as ŉ saad. Die saad ontkiem en word ŉ saailing, en dan ŉ volwasse plant. Die plant maak blomme. Wanneer stuifmeel van een blom na ŉ ander oorgedra word (bestuiwing), vorm ŉ vrug met sade (die boontjiepeul).\n\nDie sade moet versprei (saadverspreiding): die wind waai dit weg, water dra dit, diere eet of dra dit, of die peul bars oop. Dan begin die siklus weer.',
        'A bean plant starts as a seed. The seed germinates and becomes a seedling, then an adult plant. The plant makes flowers. When pollen is carried from one flower to another (pollination), a fruit with seeds forms (the bean pod).\n\nThe seeds must be spread (seed dispersal): the wind blows them away, water carries them, animals eat or carry them, or the pod bursts open. Then the cycle starts again.',
      ),
      diagram: {
        svg: BEAN.svg,
        parts: [
          { id: 'seed', x: BEAN.pts[0][0], y: BEAN.pts[0][1], name: B('1. Saad', '1. Seed'), info: B('ŉ Lewende saadjie wat wag vir water en warmte.', 'A living seed waiting for water and warmth.') },
          { id: 'seedling', x: BEAN.pts[1][0], y: BEAN.pts[1][1], name: B('2. Saailing', '2. Seedling'), info: B('Die saad het ontkiem; wortel en eerste blare groei.', 'The seed has germinated; root and first leaves grow.') },
          { id: 'adult', x: BEAN.pts[2][0], y: BEAN.pts[2][1], name: B('3. Volwasse plant', '3. Adult plant'), info: B('Groot genoeg om blomme te maak.', 'Big enough to make flowers.') },
          { id: 'flower', x: BEAN.pts[3][0], y: BEAN.pts[3][1], name: B('4. Blom en bestuiwing', '4. Flower and pollination'), info: B('Insekte dra stuifmeel oor. Die blom is bestuif.', 'Insects carry pollen across. The flower is pollinated.') },
          { id: 'pod', x: BEAN.pts[4][0], y: BEAN.pts[4][1], name: B('5. Vrug (peul) met sade', '5. Fruit (pod) with seeds'), info: B('Die vrug beskerm die sade totdat hulle ryp is.', 'The fruit protects the seeds until they are ripe.') },
          { id: 'disp', x: BEAN.pts[5][0], y: BEAN.pts[5][1], name: B('6. Saadverspreiding', '6. Seed dispersal'), info: B('Die sade word weggedra, sodat nuwe plante ruimte het om te groei.', 'The seeds are carried away, so new plants have room to grow.') },
        ],
      },
    },
    {
      title: B('Die lewensiklus van ŉ gewerwelde dier', 'The life cycle of a vertebrate'),
      text: B(
        'ŉ Hoender begin as ŉ eier. Na ongeveer 21 dae van warm sit kom ŉ kuiken uit. Die kuiken groei tot ŉ jong voël en dan ŉ volwasse haan of hen. Hulle paar, en die hen lê weer eiers.\n\nŉ Soogdier, soos ŉ springbok of ŉ mens, kry lewende jong. Die baba drink melk, groei tot ŉ jong dier, word volwasse en paar. By ŉ padda verander die jong dier skerp: eiers, paddavissie, paddavissie met bene en dan ŉ padda.',
        'A chicken starts as an egg. After about 21 days of being kept warm, a chick hatches. The chick grows into a young bird and then an adult rooster or hen. They mate, and the hen lays eggs again.\n\nA mammal, like a springbok or a human, gives birth to live young. The baby drinks milk, grows into a young animal, becomes an adult and mates. In a frog the young changes sharply: eggs, tadpole, tadpole with legs and then a frog.',
      ),
      diagram: {
        svg: FROG.svg,
        parts: [
          { id: 'eggs', x: FROG.pts[0][0], y: FROG.pts[0][1], name: B('1. Eiers', '1. Eggs'), info: B('Die padda lê honderde jelly-eiers in water.', 'The frog lays hundreds of jelly eggs in water.') },
          { id: 'tadpole', x: FROG.pts[1][0], y: FROG.pts[1][1], name: B('2. Paddavissie', '2. Tadpole'), info: B('Swem met ŉ stert en asem met kiewe.', 'Swims with a tail and breathes with gills.') },
          { id: 'legs', x: FROG.pts[2][0], y: FROG.pts[2][1], name: B('3. Paddavissie met bene', '3. Tadpole with legs'), info: B('Agterpote groei, dan voorpote. Longe begin vorm.', 'Back legs grow, then front legs. Lungs start to form.') },
          { id: 'froglet', x: FROG.pts[3][0], y: FROG.pts[3][1], name: B('4. Jong paddatjie', '4. Young froglet'), info: B('Dit het nog ŉ stompie stert, maar kan reeds op land klim.', 'It still has a stump of a tail but can already climb on land.') },
          { id: 'adult', x: FROG.pts[4][0], y: FROG.pts[4][1], name: B('5. Volwasse padda', '5. Adult frog'), info: B('Die volwassenes paar en lê weer eiers.', 'The adults mate and lay eggs again.') },
        ],
      },
    },
    {
      title: B('Volledige gedaanteverwisseling', 'Complete metamorphosis'),
      text: B(
        'ŉ Skoenlapper se lewensiklus het vier stadiums: eier, ruspe (larwe), papie (pupa) en volwasse skoenlapper. Die ruspe eet net en groei; in die papie verander sy liggaam heeltemal; dan kom die vlieënde skoenlapper uit.\n\nDie ruspe en die skoenlapper lyk glad nie dieselfde nie. Dit word volledige gedaanteverwisseling genoem. By ŉ sprinkaan lyk die jongkies (nimfe) reeds soos klein volwassenes sonder vlerke.',
        'A butterfly’s life cycle has four stages: egg, caterpillar (larva), pupa and adult butterfly. The caterpillar only eats and grows; inside the pupa its body changes completely; then the flying butterfly comes out.\n\nThe caterpillar and the butterfly look nothing alike. This is called complete metamorphosis. In a locust, the young (nymphs) already look like small adults without wings.',
      ),
      pic: 'butterfly',
    },
    {
      title: B('Ouerlike sorg', 'Parental care'),
      text: B(
        'Baie diere sorg vir hul kleintjies sodat hulle kan groei en ontwikkel. ŉ Hen sit op haar eiers; ŉ springbokmoeder gee melk. Die olifant dra haar kalf byna twee jaar, en versorg dit vir jare.\n\nPadda’s en see-skilpaaie lê baie eiers maar sorg nie vir die kleintjies nie. Meeste eiers word geëet of vrek. Diere met baie sorg het min kleintjies; diere sonder sorg het baie.',
        'Many animals look after their young so that they can grow and develop. A hen sits on her eggs; a springbok mother gives milk. An elephant carries her calf for almost two years and looks after it for years.\n\nFrogs and sea turtles lay many eggs but do not care for the young. Most eggs are eaten or die. Animals with a lot of care have few young; animals without care have many.',
      ),
      pic: 'elephant',
      fun: B('ŉ Olifantkoei is ongeveer 22 maande swanger, langer as enige ander soogdier op land.', 'An elephant cow is pregnant for about 22 months, longer than any other land mammal.'),
    },
  ],
  asks: [
    k(1, ['Wat beskryf ŉ lewensiklus?', 'What does a life cycle describe?'], ['Die fases van ŉ lewende ding van een geslag na die volgende', 'The stages of a living thing from one generation to the next'], [['Hoe swaar diere in elke fase van hul hele lewe word, van geboorte tot dood', 'How heavy animals get at each stage of their whole lives, from birth to death'], ['Waar diere in die verskillende seisoene van die jaar gaan woon en rondtrek', 'Where animals go to live and roam in the different seasons of the year'], ['Wat verskillende diere elke dag van hul lewe eet en hoeveel hulle drink', 'What different animals eat each day of their lives and how much they drink']], ['Dit wys hoe die lewe van saad tot saad of eier tot eier gaan.', 'It shows how life goes from seed to seed or egg to egg.']),
    k(1, ['Hoe noem ons die klein plantjie wat uit ŉ ontkiemde saad groei?', 'What do we call the small plant that grows from a germinated seed?'], ['ŉ Saailing', 'A seedling'], [['ŉ Vrug met sade daarin', 'A fruit with seeds in it'], ['ŉ Peul wat oopgaan as dit droog is', 'A pod that opens when it is dry'], ['ŉ Blom met kleurvolle blare', 'A flower with coloured petals']], ['Die jong plantjie is ŉ saailing.', 'The young plantlet is a seedling.'], 'seedling'),
    k(1, ['Wat kom uit ŉ hoender se eier?', 'What comes out of a hen’s egg?'], ['ŉ Kuiken', 'A chick'], [['ŉ Paddavissie', 'A tadpole'], ['ŉ Ruspe', 'A caterpillar'], ['ŉ Hondjie', 'A puppy']], ['ŉ Kuiken is die jong hoender.', 'A chick is the young chicken.'], 'hatching-chick'),
    k(1, ['Wat word ŉ paddavissie?', 'What does a tadpole grow into?'], ['ŉ Padda', 'A frog'], [['ŉ Vis', 'A fish'], ['ŉ Slang', 'A snake'], ['ŉ Akkedis', 'A lizard']], ['Paddavissies is die jong paddas.', 'Tadpoles are young frogs.'], 'frog'),
    k(2, ['Wat gebeur ná bestuiwing in ŉ blomplant?', 'What happens after pollination in a flowering plant?'], ['ŉ Vrug met sade vorm', 'A fruit with seeds forms'], [['Die saad ontkiem', 'The seed germinates'], ['Wortels verskyn', 'Roots appear'], ['Die plant verander in ŉ dier', 'The plant becomes an animal']], ['Bestuifde blomme maak vrugte en sade.', 'Pollinated flowers make fruits and seeds.']),
    k(2, ['Blackjack-saadjies sit vas aan ŉ hond se pels. Hoe word sade hier versprei?', 'Blackjack seeds stick to a dog’s fur. How are seeds dispersed here?'], ['Deur diere', 'By animals'], [['Deur die wind', 'By the wind'], ['Deur water', 'By water'], ['Deur ŉ peul wat oopbars', 'By a pod bursting open']], ['Die saadjies haak vas en word weggedra.', 'The seeds hook on and are carried away.']),
    k(2, ['Wat is die korrekte volgorde vir ŉ skoenlapper?', 'What is the correct order for a butterfly?'], ['Eier, ruspe, papie, skoenlapper', 'Egg, caterpillar, pupa, butterfly'], [['Ruspe, eier, papie, skoenlapper', 'Caterpillar, egg, pupa, butterfly'], ['Eier, papie, ruspe, skoenlapper', 'Egg, pupa, caterpillar, butterfly'], ['Skoenlapper, papie, eier, ruspe', 'Butterfly, pupa, egg, caterpillar']], ['Die ruspe verander in die papie.', 'The caterpillar changes inside the pupa.'], 'butterfly'),
    k(2, ['ŉ Hen sit op haar eiers om hulle warm te hou. Dit is ŉ voorbeeld van …', 'A hen sits on her eggs to keep them warm. This is an example of …'], ['Ouerlike sorg', 'Parental care'], [['Saadverspreiding', 'Seed dispersal'], ['Bestuiwing', 'Pollination'], ['Ontkieming', 'Germination']], ['Sy sorg dat die eiers uitbroei.', 'She makes sure the eggs hatch.']),
    k(2, ['ŉ Springbok-lammertjie drink sy ma se …', 'A baby springbok drinks its mother’s …'], ['Melk', 'Milk'], [['Neektar', 'Nectar'], ['Water net', 'Only water'], ['Bloed', 'Blood']], ['Soogdiere voed hul kleintjies met melk.', 'Mammals feed their young with milk.']),
    k(2, ['Waar lê paddas hul eiers?', 'Where do frogs lay their eggs?'], ['In water', 'In water'], [['In bome', 'In trees'], ['In ŉ nes van vere', 'In a nest of feathers'], ['In droë sand', 'In dry sand']], ['Die eiers en paddavissies het water nodig.', 'The eggs and tadpoles need water.']),
    k(3, ['ŉ Beesklou-saadjie dryf op die wind. Wat is dit?', 'A dandelion seed floats on the wind. What is this?'], ['Saadverspreiding deur wind', 'Seed dispersal by wind'], [['Bestuiwing deur ŉ by wat stuifmeel dra', 'Pollination by a bee carrying pollen'], ['Ontkieming van die saad in vogtige grond', 'Germination of the seed in damp soil'], ['Ouerlike sorg deur die ouerplant vir sy saad', 'Parental care by the parent plant for its seed']], ['Die wind dra die saad weg van die ouerplant.', 'The wind carries the seed away from the parent plant.']),
    k(3, ['Watter jong dier lyk baie anders as sy ouers?', 'Which young animal looks very different from its parents?'], ['ŉ Ruspe, wat later ŉ skoenlapper word', 'A caterpillar, later a butterfly'], [['ŉ Hondjie, wat baie soos ŉ klein hond lyk', 'A puppy, which looks very much like a small dog'], ['ŉ Lammetjie, wat baie soos ŉ klein skaap lyk', 'A lamb, which looks very much like a small sheep'], ['ŉ Katjie, wat baie soos ŉ klein kat lyk', 'A kitten, which looks very much like a small cat']], ['ŉ Ruspe lyk niks soos ŉ skoenlapper nie.', 'A caterpillar looks nothing like a butterfly.']),
    k(3, ['Hoekom het ŉ plant blomme in sy lewensiklus nodig?', 'Why does a plant need flowers in its life cycle?'], ['Om sade vir die volgende geslag te maak', 'To make seeds for the next generation'], [['Om wortels te maak wat die plant in die grond vashou', 'To make roots that hold the plant in the soil'], ['Om reën te lok sodat die plant genoeg water kry', 'To attract rain so that the plant gets enough water'], ['Om skadu te gee aan die diere wat daar rus', 'To give shade to the animals that rest there']], ['Uit die blom ontwikkel die vrug met sade.', 'The fruit with seeds develops from the flower.']),
    k(3, ['Waarom is baie vrugte sag, soet en helderkleurig?', 'Why are many fruits soft, sweet and brightly coloured?'], ['Om diere te lok om dit te eet en die sade te versprei', 'To attract animals to eat them and spread the seeds'], [['Om die wortels te voed met suiker wat in die vrug is', 'To feed the roots with the sugar that is in the fruit'], ['Om reën te lok sodat die sade in nat grond kan val', 'To attract rain so that the seeds can fall in wet soil'], ['Om bye weg te hou sodat hulle nie die blomme steur nie', 'To keep bees away so that they do not disturb the flowers']], ['Die dier verlaat die sade ver van die plant af.', 'The animal leaves the seeds far from the plant.']),
    k(3, ['ŉ Olifant eet maroelavrugte. Hoe word die sade versprei?', 'An elephant eats marula fruit. How are the seeds spread?'], ['Die sade kom later in die mis ver van die boom uit', 'The seeds come out later in its dung far from the tree'], [['Die sade bars binne die olifant se maag oop en groei daar', 'The seeds burst open inside the elephant\'s stomach and grow there'], ['Olifante begrawe die sade doelbewus met hul slurp in die grond', 'Elephants bury the seeds on purpose in the soil with their trunks'], ['Die wind waai die sade uit sy maag uit tot ver weg', 'The wind blows the seeds out of his stomach far away']], ['Die mis gee ook kunsmis vir die nuwe plantjie.', 'The dung also gives fertiliser for the new seedling.']),
    k(3, ['Watter stadium verbind die volwasse hen weer met die eier?', 'Which stage links the adult hen back to the egg?'], ['Paring en eiers lê', 'Mating and laying eggs'], [['Uitbroei, wanneer die kuiken uit die dop kom', 'Hatching, when the chick comes out of the shell'], ['Groei, wanneer die kuiken groter en swaarder word', 'Growing, when the chick gets bigger and heavier'], ['Voer, wanneer die hen die kuikens kos gee', 'Feeding, when the hen gives the chicks food']], ['Dit maak die siklus rond.', 'It completes the cycle.']),
    k(4, ['ŉ Padda lê 1000 eiers, maar net ŉ paar word volwasse. Wat is die beste rede?', 'A frog lays 1000 eggs, but only a few become adults. What is the best reason?'], ['Baie eiers en paddavissies word geëet of vrek', 'Many eggs and tadpoles are eaten or die'], [['Net die wyfies kan oorleef, en die mannetjies vrek vroeg', 'Only the females can survive, and the males die early'], ['Paddas lê meestal leë eiers wat nooit kan uitbroei nie', 'Frogs mostly lay empty eggs that can never hatch'], ['Paddavissies het geen kos nodig nie, en vrek tog baie', 'Tadpoles need no food, yet many of them still die']], ['Sonder ouerlike sorg is baie dood op enige stadium.', 'Without parental care many die at any stage.']),
    k(4, ['ŉ Olifant kry een kalf en sorg jare lank daarvoor; ŉ padda lê honderde eiers sonder om te sorg. Hoekom kan die olifant met min kleintjies klaarkom?', 'An elephant has one calf and looks after it for years; a frog lays hundreds of eggs without care. Why can the elephant manage with few young?'], ['Ouerlike sorg hou die meeste kleintjies lewend', 'Parental care keeps most of the young alive'], [['Olifante leef in water waar niks hulle kleintjies kan eet nie', 'Elephants live in water where nothing can eat their young'], ['Olifantkalwers sterf nooit nie, so hulle het net een nodig', 'Elephant calves never die, so they need only one'], ['Olifante is kleiner as paddas, so hulle kleintjies is veilig', 'Elephants are smaller than frogs, so their young are safe']], ['Sorg vervang getalle.', 'Care replaces numbers.']),
    k(4, ['Dood kan op enige stadium van die lewensiklus plaasvind. Watter voorbeeld wys dit?', 'Death can happen at any stage of the life cycle. Which example shows this?'], ['ŉ Saailing wat deur ŉ bok geëet word voordat dit blom', 'A seedling eaten by a goat before it flowers'], [['ŉ Blom wat deur ŉ by bestuif word en sade maak', 'A flower that is pollinated by a bee and makes seeds'], ['ŉ Boontjie wat in vogtige grond ontkiem en dan groei', 'A bean that germinates and then grows in damp soil'], ['ŉ Hen wat in haar eie hoenderhok haar eiers lê', 'A hen that lays her eggs in her own chicken coop']], ['Die saailing sterf voordat dit sade kon maak.', 'The seedling dies before it could make seeds.']),
    k(4, ['ŉ Ruspe vorm ŉ papie. Wat gebeur binne-in?', 'A caterpillar forms a pupa. What happens inside?'], ['Sy liggaam verander in dié van ŉ skoenlapper', 'Its body changes into that of a butterfly'], [['Dit lê daarin ŉ klomp eiers vir die volgende geslag', 'It lays a batch of eggs in it for the next generation'], ['Dit slaap net daarin sonder enige verandering aan sy liggaam', 'It only sleeps in it without any change to its body'], ['Dit verander in ŉ saad wat in die grond kan val', 'It turns into a seed that can fall into the soil']], ['Dit is die gedaanteverwisseling.', 'This is the metamorphosis.']),
    k(4, ['Watter lys is in die regte volgorde vir ŉ boontjieplant?', 'Which list is in the right order for a bean plant?'], ['Saad, saailing, volwasse plant, blom, vrug', 'Seed, seedling, adult plant, flower, fruit'], [['Saad, blom, saailing, vrug, volwasse plant', 'Seed, flower, seedling, fruit, adult plant'], ['Saailing, saad, blom, volwasse plant, vrug', 'Seedling, seed, flower, adult plant, fruit'], ['Vrug, saad, volwasse plant, saailing, blom', 'Fruit, seed, adult plant, seedling, flower']], ['Elke stadium lei tot die volgende.', 'Each stage leads to the next.']),
    k(5, ['ŉ Boer spuit gif wat alle bye doodmaak. Watter stadium van die plante se siklus word versteur?', 'A farmer sprays poison that kills all the bees. Which stage of the plants’ cycle is disturbed?'], ['Bestuiwing', 'Pollination'], [['Ontkieming', 'Germination'], ['Saadverspreiding deur wind', 'Seed dispersal by wind'], ['Wortelgroei', 'Root growth']], ['Bye dra die stuifmeel; sonder hulle vorm min vrugte.', 'Bees carry the pollen; without them few fruits form.']),
    k(5, ['Alle sade val reg onder die ouerplant. Watter probleem kry die saailinge?', 'All seeds fall straight under the parent plant. What problem do the seedlings have?'], ['Hulle verdring mekaar en veg om lig, water en ruimte', 'They crowd each other and compete for light, water and space'], [['Hulle word vroeër ouers as ander saailinge wat verder weg groei', 'They become parents sooner than other seedlings that grow further away'], ['Hulle verander in diere omdat hulle so naby aan mekaar groei', 'They turn into animals because they grow so close to one another'], ['Hulle het nooit water nodig nie omdat die ouerplant dit gee', 'They never need water because the parent plant gives it to them']], ['Verspreiding gee elke saailing ruimte.', 'Dispersal gives each seedling room.']),
    k(5, ['Watter stadium kom in ŉ padda se lewensiklus voor, maar nie in ŉ hen s’n nie?', 'Which stage occurs in a frog’s life cycle but not in a hen’s?'], ['Paddavissie, met kiewe', 'Tadpole, with gills'], [['Eier, in ŉ nes of in die water', 'Egg, in a nest or in the water'], ['Volwassene, met longe op land', 'Adult, with lungs on land'], ['Paring, om nuwe eiers te maak', 'Mating, to make new eggs']], ['ŉ Hen se kuiken lyk reeds soos ŉ klein hoender.', 'A hen’s chick already looks like a small chicken.']),
  ],
};

export const UNITS_BODY3: Unit[] = [U14, U15, U16, U17, U18, U19, U20, U21];
