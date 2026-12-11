// South Africa course, coverage round: San society, chiefdoms, Mapungubwe in two parts.
import { B } from './kit';
import type { Ask, Unit } from './kit';

type W3 = [string, string, string];
/** Q(hard, q af, q en, right af, right en, wrong af ×3, wrong en ×3, why af, why en, pic?) */
const Q = (
  hard: 1 | 2 | 3 | 4 | 5,
  qa: string, qe: string, aa: string, ae: string,
  wa: W3, we: W3, ya: string, ye: string, pic?: string,
): Ask => ({
  q: B(qa, qe),
  a: B(aa, ae),
  wrong: [B(wa[0], we[0]), B(wa[1], we[1]), B(wa[2], we[2])],
  why: B(ya, ye),
  hard,
  ...(pic ? { pic } : {}),
});

// ───────────── San society ─────────────
const san: Unit = {
  id: 'sa-san-society',
  title: B(`Die San: lewe met die seisoene, deel en genees`, `The San: living with the seasons, sharing and healing`),
  blurb: B(`Hoe het jagters-versamelaars en herders eeue lank saam in Suider-Afrika gewoon?`, `How did hunter-gatherers and herders live side by side in southern Africa for centuries?`),
  pic: 'seedling',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 1, subject: 'Social Sciences', topic: 'Hunter-gatherers and herders in southern Africa: the Later Stone Age' },
    { grade: 5, term: 1, subject: 'Social Sciences', topic: 'San society: seasonal resources, bow and arrow, sharing, plant medicine, beliefs' },
    { grade: 5, term: 1, subject: 'Social Sciences', topic: 'Khoikhoi herders; how San and Khoikhoi shared the land' },
  ],
  pages: [
    {
      title: B(`'n Baie lang tyd`, `A very long time`),
      pic: 'hourglass-not-done',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#fbf4e2"/>` +
          `<rect x="20" y="132" width="200" height="36" fill="#d6c7a8" stroke="#333" stroke-width="2"/>` +
          `<path d="M222 126 L232 150 L222 174 M232 126 L242 150 L232 174" fill="none" stroke="#333" stroke-width="2"/>` +
          `<rect x="250" y="132" width="130" height="36" fill="#e9b872" stroke="#333" stroke-width="2"/>` +
          `<line x1="340" y1="120" x2="340" y2="180" stroke="#333" stroke-width="2.5"/>` +
          `<line x1="352" y1="120" x2="352" y2="180" stroke="#333" stroke-width="2.5" stroke-dasharray="4 3"/>` +
          `<line x1="378" y1="112" x2="378" y2="188" stroke="#333" stroke-width="3"/>`,
        parts: [
          { id: 'older', x: 120, y: 150, name: B(`Vroeër Steentydperke`, `Earlier Stone Ages`), info: B(`Honderde duisende jare lank het mense klipwerktuie gemaak. Dit is nie op skaal geteken nie.`, `For hundreds of thousands of years people made stone tools. This bar is not drawn to scale.`) },
          { id: 'lsa', x: 300, y: 150, name: B(`Latere Steentydperk (laaste 10 000 jaar)`, `Later Stone Age (last 10 000 years)`), info: B(`Hierdie les kyk na die jagters-versamelaars en herders van hierdie tyd.`, `This lesson looks at the hunter-gatherers and herders of this time.`) },
          { id: 'herders', x: 340, y: 120, name: B(`Khoikhoi-herders (ongeveer 2 000 jaar gelede)`, `Khoikhoi herders (about 2 000 years ago)`), info: B(`Herders met skape en beeste kom in die suidwes aan.`, `Herders with sheep and cattle arrive in the south-west.`) },
          { id: 'farmers', x: 352, y: 180, name: B(`Eerste landbouers (ongeveer 1 700 jaar gelede)`, `First farmers (about 1 700 years ago)`), info: B(`Hulle deel die land met die jagters-versamelaars en herders.`, `They share the land with the hunter-gatherers and herders.`) },
          { id: 'today', x: 378, y: 112, name: B(`Vandag`, `Today`), info: B(`Die jongste punt op die tydlyn.`, `The latest point on the timeline.`) },
        ],
      },
      text: B(
        `Die Steentydperk in Suider-Afrika het honderde duisende jare geduur. Die Latere Steentydperk is die laaste deel, en ons kyk na die laaste 10 000 jaar. Toe het jagters-versamelaars, die San, in klein groepe geleef. Ongeveer 2 000 jaar gelede het herders met skape en beeste, die Khoikhoi, bygekom. Ongeveer 1 700 jaar gelede het die eerste landbouers aangekom. Al drie groepe het lank saam die land gedeel.\n\nWe leer hiervan uit klipwerktuie, krale, rotskuns en die verhale wat mense vertel het.`,
        `The Stone Age in southern Africa lasted hundreds of thousands of years. The Later Stone Age is the last part, and we look at the last 10 000 years. Then hunter-gatherers, the San, lived in small groups. About 2 000 years ago herders with sheep and cattle, the Khoikhoi, arrived. About 1 700 years ago the first farmers came. All three groups shared the land for a long time.\n\nWe learn about this from stone tools, beads, rock art and the stories people told.`,
      ),
    },
    {
      title: B(`Met die seisoene saam`, `Moving with the seasons`),
      pic: 'sunrise-over-mountains',
      text: B(
        `Die San was jagters-versamelaars: hulle het wild gejag en plantvoedsel versamel. Wortels, bolle, bessies, heuning en tsamma-waatlemoene was dikwels meer van hul kos as vleis. Gewoonlik het hulle in klein groepe van families gewoon.\n\nKos het nie dwarsdeur die jaar op een plek gebly nie. Plante het in verskillende seisoene ryp geword en diere het na ander weiding getrek. Daarom het die groepe met die seisoene saamgetrek. Hulle het water in strussie-eierdoppe gedra. Hulle het die veld, plante en diere baie goed geken.`,
        `The San were hunter-gatherers: they hunted game and gathered plant food. Roots, bulbs, berries, honey and tsamma melons were often more of their food than meat. They usually lived in small groups of families.\n\nFood did not stay in one place all year. Plants ripened in different seasons and animals moved to other grazing. So the groups moved with the seasons. They carried water in ostrich eggshells. They knew the veld, plants and animals very well.`,
      ),
      fun: B(`'n Strussie-eier hou ongeveer net soveel as twee dosyn hoendereiers.`, `An ostrich egg holds about as much as two dozen hen's eggs.`),
    },
    {
      title: B(`Pyl en boog, deel en behoort`, `Bow and arrow, sharing and belonging`),
      pic: 'bow-and-arrow',
      text: B(
        `Die boog en pyl was 'n belangrike uitvinding. 'n Jagter kon 'n dier van ver af tref, sonder om te naby te kom. Pyle het stuk- of beenpunte gehad, en soms is plantgif gebruik.\n\nIn San-gemeenskappe was deel belangrik. Vleis is deur die hele groep gedeel, en die persoon wat die dier geskiet het, was nie die baas van die vleis nie. Groepe het besluite deur te praat geneem, en niemand was 'n al-magtige leier nie. Kinders het deur te kyk, te luister en te help geleer.`,
        `The bow and arrow was an important invention. A hunter could hit an animal from far away, without coming too close. Arrows had stone or bone points, and sometimes plant poison was used.\n\nIn San communities sharing was important. Meat was shared by the whole group, and the person who shot the animal was not the boss of the meat. Groups took decisions by talking, and no one was an all-powerful leader. Children learned by watching, listening and helping.`,
      ),
    },
    {
      title: B(`Genesing en geloof`, `Healing and belief`),
      pic: 'herb',
      text: B(
        `Die San het baie plante vir medisyne gebruik: wortels, blare en bas. Hulle het gesnuif, gedrink of aan die vel gesmeer. Kennis van plante is van ouers na kinders oorgedra.\n\nHul geloof het ook plek gemaak vir 'n geesteswêreld. By 'n genesingsdans het 'n genesers in 'n trans gegaan, 'n diep, droomagtige toestand. Hy het geglo hy kon siekes genees en reën bring. Baie rotskunste wys sulke dansers, en die eland is 'n belangrike dier in hierdie geloof. Natuurlike kennis en geloof het saamgewerk.`,
        `The San used many plants for medicine: roots, leaves and bark. They sniffed, drank or rubbed them on the skin. Knowledge of plants was passed from parents to children.\n\nTheir belief also made room for a spirit world. At a healing dance a healer went into a trance, a deep, dreamlike state. He believed he could heal the sick and bring rain. Many rock paintings show such dancers, and the eland is an important animal in this belief. Natural knowledge and belief worked together.`,
      ),
    },
    {
      title: B(`Jagters en herders saam`, `Hunters and herders together`),
      pic: 'ewe',
      text: B(
        `Die Khoikhoi was herders (pastoraliste). Hulle het skape en beeste aangehou en met hul diere saamgetrek om weiding en water te vind. Hul rykdom was hul vee.\n\nDie San het geen vee aangehou nie en het van die veld geleef. Tog het hulle dikwels dieselfde streke gedeel en soms voordeel uit mekaar se kennis getrek. Die woord Khoisan sluit albei groepe in. Later het die land onder druk gekom toe meer landbouers en, later, koloniste aangekom het. Albei groepe het toe grond verloor. Dit is deel van ons geskiedenis wat ons eerlik moet vertel.`,
        `The Khoikhoi were herders (pastoralists). They kept sheep and cattle and moved with their animals to find grazing and water. Their wealth was their livestock.\n\nThe San kept no livestock and lived off the veld. Yet they often shared the same regions and sometimes gained from each other's knowledge. The word Khoisan includes both groups. Later the land came under pressure when more farmers and, later, colonists arrived. Both groups then lost land. This is part of our history that we must tell honestly.`,
      ),
    },
  ],
  asks: [
    Q(1, `Hoe het die San hul kos gekry?`, `How did the San get their food?`, `Deur te jag en plantkos te versamel`, `By hunting and gathering plant food`, [`Deur saad te plant en gewasse te oes`, `Deur hul vee aan te hou en te melk`, `Deur hul kos by die winkels te koop`], [`By planting seeds and harvesting crops`, `By keeping and milking their livestock`, `By buying their food from the shops`], `Jagters-versamelaars het van die veld geleef.`, `Hunter-gatherers lived off the veld.`),
    Q(1, `Die Latere Steentydperk wat ons bestudeer, is die laaste ...`, `The Later Stone Age that we study is the last...`, `10 000 jaar`, `10 000 years`, [`100 jaar`, `1 000 000 jaar`, `500 jaar`], [`100 years`, `1 000 000 years`, `500 years`], `Die Steentydperk was baie langer; ons kyk na die laaste deel.`, `The Stone Age was much longer; we look at its last part.`),
    Q(1, `Watter wapen het die San gebruik om van ver af te jag?`, `Which weapon did the San use to hunt from far away?`, `Boog en pyl`, `Bow and arrow`, [`'n Geweer`, `'n Swaard`, `'n Kanon`], [`A rifle`, `A sword`, `A cannon`], `Die boog en pyl was 'n belangrike uitvinding.`, `The bow and arrow was an important invention.`),
    Q(1, `Watter diere het die Khoikhoi aangehou?`, `Which animals did the Khoikhoi keep?`, `Skape en beeste`, `Sheep and cattle`, [`Perde en kamele`, `Leeus en olifante`, `Varke en kalkoene`], [`Horses and camels`, `Lions and elephants`, `Pigs and turkeys`], `Hulle was herders.`, `They were herders.`),
    Q(2, `Hoekom het San-groepe met die seisoene getrek?`, `Why did San groups move with the seasons?`, `Plante het op verskillende tye ryp geword`, `Plants ripened at different times of year`, [`Hulle het elke jaar graag nuwe hutte gebou`, `Hulle wou die hele jaar naby die see bly`, `Hulle was bang vir die koue winters`], [`They enjoyed building new huts every year`, `They wanted to live near the sea all year`, `They were frightened of the cold winters`], `Hulle moes die kos volg.`, `They had to follow the food.`),
    Q(2, `Waarvoor het die San strussie-eierdoppe gebruik?`, `What did the San use ostrich eggshells for?`, `Om water te dra`, `To carry water`, [`Om in te bak`, `Om op te sit`, `Om gifstowwe te vang`], [`To bake in`, `To sit on`, `To catch poisons`], `Die doppe is groot en sterk genoeg vir water.`, `The shells are big and strong enough for water.`),
    Q(2, `Hoe is vleis in San-groepe verdeel?`, `How was meat shared in San groups?`, `Die hele groep het dit gedeel`, `The whole group shared it`, [`Net die jagter het dit gekry`, `Net die leier het dit geëet`, `Dit is aan vreemdelinge verkoop`], [`Only the hunter got to eat it`, `Only the leader ate it all`, `It was sold to strangers`], `Deel was baie belangrik.`, `Sharing was very important.`),
    Q(2, `Watter vonds vertel ons van mense uit die Latere Steentydperk?`, `Which finds tell us about people of the Later Stone Age?`, `Klipwerktuie en eierdop-krale`, `Stone tools and eggshell beads`, [`Kruit en kanonne uit staal`, `Treinspore en yster-brûe`, `Plastiek en glas-bottels`], [`Gunpowder and steel cannons`, `Railway lines and iron bridges`, `Plastic and glass bottles`], `Dit is dinge wat in die grond bly.`, `These are things that last in the ground.`),
    Q(2, `Ongeveer hoe lank gelede het die eerste landbouers in Suid-Afrika aangekom?`, `About how long ago did the first farmers arrive in South Africa?`, `1 700 jaar`, `1 700 years`, [`170 jaar`, `17 000 jaar`, `700 jaar`], [`170 years`, `17 000 years`, `700 years`], `Dit was ongeveer 1 700 jaar gelede.`, `It was about 1 700 years ago.`),
    Q(2, `Wat is 'n herder (pastoralis)?`, `What is a herder (pastoralist)?`, `Iemand wat vee aanhou en met hulle trek`, `Someone who keeps livestock and moves with it`, [`Iemand wat net wilde kos in die veld versamel`, `Iemand wat tente vir ander bou en dit verkoop`, `Iemand wat net visse in die riviere vang en droog`], [`Someone who only gathers wild food in the veld`, `Someone who builds tents for others and sells them`, `Someone who only catches fish in rivers and dries them`], `Die Khoikhoi was herders.`, `The Khoikhoi were herders.`),
    Q(3, `Waarom was 'n boog en pyl dikwels beter as 'n spies?`, `Why was a bow and arrow often better than a spear?`, `Die jagter kon van 'n afstand af tref`, `The hunter could hit from a distance`, [`Pyle is baie swaarder as spiese`, `Pyle het geen punte nodig om te tref nie`, `Spiese is deur die San nooit gebruik nie`], [`Arrows are much heavier than spears`, `Arrows need no points to hit anything`, `Spears were never used by the San at all`], `Die dier word nie so gou gewaarsku nie.`, `The animal is not alerted as quickly.`),
    Q(3, `Hoekom was deel belangrik vir klein jagters-versamelaar-groepe?`, `Why was sharing important for small hunter-gatherer groups?`, `'n Jag kon misluk, maar deel het almal gevoed`, `A hunt could fail, but sharing fed everyone`, [`Hulle het baie vleis gehad wat oorgebly het`, `Hulle het in die winter nooit honger gely nie`, `Hulle kon alles in 'n winkel gaan koop`], [`They always had a lot of meat left over`, `They never went hungry in the winter`, `They could buy everything in a shop`], `Deel het die groep teen honger beskerm.`, `Sharing protected the group against hunger.`),
    Q(3, `Waarom het 'n genesers in 'n genesingsdans in 'n trans gegaan?`, `Why did a healer go into a trance at a healing dance?`, `Hy het geglo hy kon siekes genees`, `He believed he could heal the sick`, [`Hy was moeg en wou net gaan slaap`, `Hy het 'n nuwe pyl probeer maak`, `Hy het probeer om kos te gaan kook`], [`He was tired and just wanted to sleep`, `He was trying to make a new arrow`, `He was trying to go and cook food`], `Die trans was deel van hul geloof.`, `The trance was part of their belief.`),
    Q(3, `Waar het die San medisyne gekry?`, `Where did the San find medicine?`, `Uit wortels, blare en bas van plante`, `From roots, leaves and bark of plants`, [`Uit apteke in die naaste dorp af`, `Uit plastiekbottels wat hulle gekoop het`, `Uit klippe wat hulle fyn gemaal het`], [`From pharmacies in the nearest town`, `From plastic bottles that they bought`, `From stones that they ground to powder`], `Plantkennis is van ouers na kinders oorgedra.`, `Knowledge of plants was passed from parents to children.`),
    Q(3, `Wat help ons om meer van die San te leer?`, `What helps us learn more about the San?`, `Rotskuns en verhale wat hulle vertel het`, `Rock art and the stories they told`, [`Rekenaar-opnames van hul gesprekke self`, `Verslae wat 'n lugredery oor hulle skryf`, `Die uitslae van verkiesings in die land`], [`Computer recordings of their own talk`, `Reports that an airline wrote about them`, `The results of elections in the country`], `Albei is bronne uit hul eie wêreld.`, `Both are sources from their own world.`),
    Q(3, `Wat bedoel ons as ons sê die San en die eerste landbouers het die landskap gedeel?`, `What do we mean when we say the San and the first farmers shared the landscape?`, `Hulle het in dieselfde streek gelewe`, `They lived in the same region`, [`Hulle het saam in een groot huis gewoon`, `Hulle het presies dieselfde werk gedoen`, `Hulle het mekaar nooit ooit ontmoet nie`], [`They lived together in one big house`, `They did exactly the same kind of work`, `They never ever met one another`], `Hulle het langs mekaar gewoon.`, `They lived next to one another.`),
    Q(4, `Watter stelling is waar?`, `Which statement is true?`, `Die Khoikhoi het vee aangehou; die San nie`, `The Khoikhoi kept livestock; the San did not`, [`Die San het beeste gehad; die Khoikhoi het gejag`, `Albei het groot plase met heinings gehad`, `Nie een van hulle het ooit diere gebruik nie`], [`The San had cattle; the Khoikhoi only hunted`, `Both had big farms with fences around them`, `Neither of them ever used animals at all`], `Dit is die belangrikste verskil in hul lewenswyse.`, `This is the main difference in their way of life.`),
    Q(4, `Waarom moes Khoikhoi-herders met hul vee saamtrek?`, `Why did Khoikhoi herders have to move with their livestock?`, `Die diere het vars gras en water nodig gehad`, `The animals needed fresh grass and water`, [`Die diere kon nie meer self loop nie`, `Hulle wou saam by die see gaan woon`, `Daar was geen grond meer oor om op te bly nie`], [`The animals could no longer walk by themselves`, `They wanted to go and live together at the sea`, `There was no ground left on which to live`], `Weiding raak op.`, `Grazing runs out.`),
    Q(4, `Waarom is die verhale wat San-mense vertel het 'n goeie bron?`, `Why are the stories that San people told a good source?`, `Dit wys hul eie lewe en gelowe`, `They show their own life and beliefs`, [`Dit is deur koloniste geskryf wat nooit met hulle gepraat het nie`, `Dit bestaan net uit lyste getalle en datums`, `Dit is net vir klein kinders geskep om te onthou`], [`They were written by colonists who never spoke to them`, `They consist only of lists of numbers and dates`, `They were created only for little children to remember`], `Eie woorde help ons hul perspektief verstaan.`, `Their own words help us understand their perspective.`),
    Q(4, `Waarom is dit verkeerd om die San "primitief" te noem?`, `Why is it wrong to call the San "primitive"?`, `Hulle het groot kennis van plante en diere gehad`, `They had great knowledge of plants and animals`, [`Hulle het elke dag selfone en rekenaars gebruik`, `Hulle het wolkekrabbers en groot brûe gebou`, `Hulle het in groot stede met baie mense gewoon`], [`They used cell phones and computers every day`, `They built skyscrapers and big bridges`, `They lived in big cities with many people`], `Hulle samelewing was ingewikkeld en vindingryk.`, `Their society was complex and inventive.`),
    Q(4, `By 'n plek vind jy ystererts-slak en stukke pot, maar geen strussie-eierdop-krale nie. Wie het hier gewoon?`, `At a site you find iron slag and pot pieces, but no ostrich-eggshell beads. Who lived here?`, `Waarskynlik landbouers uit die Ystertydperk`, `Probably Iron Age farmers`, [`Jagters-versamelaars uit die Steentydperk`, `Dieselfde mense wat in die Kaap gebly het`, `Niemand ooit nie`], [`Hunter-gatherers of the Stone Age`, `The same people who lived at the Cape`, `Nobody at all`], `Slak is die afval van ystersmelt.`, `Slag is the waste from iron smelting.`),
    Q(5, `Die eerste landbouers het ongeveer 1 700 jaar gelede aangekom. Watter deel van die laaste 10 000 jaar is dit ongeveer?`, `The first farmers arrived about 1 700 years ago. About what part of the last 10 000 years is that?`, `Ongeveer 'n sesde`, `About a sixth`, [`Ongeveer die helfte`, `Ongeveer 'n tiende`, `Ongeveer 'n kwart`], [`About a half`, `About a tenth`, `About a quarter`], `1 700 is ongeveer 17 % van 10 000.`, `1 700 is about 17% of 10 000.`),
    Q(5, `Waarom was versamel van plante dikwels 'n meer betroubare bron van kos as jag?`, `Why was gathering plants often a more dependable source of food than hunting?`, `Plante bly op een plek; 'n jag kan misluk`, `Plants stay in one place; a hunt can fail`, [`Plante loop van mense af weg as hulle nader kom`, `Plante groei net snags wanneer niemand kyk nie`, `'n Jag het nog nooit in die geskiedenis misluk nie`], [`Plants run away from people when they come close`, `Plants grow only at night when nobody is looking`, `A hunt has never once failed in all of history`], `Versamel gee 'n bestendige basis.`, `Gathering gives a steady base.`),
    Q(5, `Watter volgorde is korrek, van vroegste tot laaste?`, `Which order is correct, from earliest to latest?`, `Jagters-versamelaars, Khoikhoi-herders, eerste landbouers, Dias in 1488`, `Hunter-gatherers, Khoikhoi herders, first farmers, Dias in 1488`, [`Dias in 1488, eerste landbouers, Khoikhoi-herders, jagters-versamelaars`, `Eerste landbouers, jagters-versamelaars, Dias in 1488, Khoikhoi-herders`, `Khoikhoi-herders, Dias in 1488, jagters-versamelaars, eerste landbouers`], [`Dias in 1488, first farmers, Khoikhoi herders, hunter-gatherers`, `First farmers, hunter-gatherers, Dias in 1488, Khoikhoi herders`, `Khoikhoi herders, Dias in 1488, hunter-gatherers, first farmers`], `Elke groep het na die ander in die land aangekom of daar gebly.`, `Each group arrived or lived after the other in the land.`),
  ],
};

// ───────────── Khoikhoi herders ─────────────
const khoikhoi: Unit = {
  id: 'sa-khoikhoi-herders',
  title: B(`Die Khoikhoi: herders met matjieshuise`, `The Khoikhoi: herders with mat huts`),
  blurb: B(`Hoe het mense met skape en beeste in die suide en weste van Suid-Afrika gewoon?`, `How did people with sheep and cattle live in the south and west of South Africa?`),
  pic: 'ox',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 1, subject: 'Social Sciences', topic: 'Khoikhoi herders: pastoral life, huts, livestock and leadership' },
    { grade: 5, term: 1, subject: 'Social Sciences', topic: 'How San and Khoikhoi shared the land' },
  ],
  pages: [
    {
      title: B(`Mense van die troppe`, `People of the herds`),
      pic: 'ox',
      text: B(
        `Die Khoikhoi (ook Khoekhoe geskryf) was herders. Die woord beteken ongeveer "mense". Hulle het skape met dik stertte en beeste met lang horings aangehou. Omtrent 2 000 jaar gelede het hulle in die weste en suide van die land begin woon, waar die gras en water hulle vee kon voed.\n\nVroeër boeke het soms 'n beledigende naam vir hierdie mense gebruik. Ons gebruik nie daardie woord nie. Ons gebruik die naam wat die mense self gebruik: Khoekhoe. Respek begin by die naam.`,
        `The Khoikhoi (also spelt Khoekhoe) were herders. The word means roughly "people". They kept fat-tailed sheep and long-horned cattle. About 2 000 years ago they began to live in the west and south of the country, where the grass and water could feed their livestock.\n\nOlder books sometimes used an insulting name for these people. We do not use that word. We use the name the people use themselves: Khoekhoe. Respect begins with the name.`,
      ),
    },
    {
      title: B(`Matjieshuise en trekkampe`, `Mat huts and moving camps`),
      pic: 'hut',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#e9efd8"/>` +
          `<ellipse cx="200" cy="150" rx="150" ry="112" fill="#d9c97c" fill-opacity="0.5" stroke="#8a7a3c" stroke-width="2" stroke-dasharray="7 5"/>` +
          [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; const x = 200 + 118 * Math.cos(a); const y = 150 + 84 * Math.sin(a); return `<path d="M${x - 17} ${y + 10} Q${x} ${y - 28} ${x + 17} ${y + 10} Z" fill="#c9a55a" stroke="#333" stroke-width="2"/>`; }).join('') +
          `<ellipse cx="200" cy="150" rx="56" ry="38" fill="#cfe0a0" stroke="#333" stroke-width="2"/>` +
          `<ellipse cx="184" cy="146" rx="9" ry="6" fill="#f5f5f5" stroke="#333" stroke-width="1.5"/><ellipse cx="204" cy="156" rx="9" ry="6" fill="#f5f5f5" stroke="#333" stroke-width="1.5"/><ellipse cx="216" cy="142" rx="10" ry="7" fill="#a56d3b" stroke="#333" stroke-width="1.5"/><ellipse cx="190" cy="160" rx="10" ry="7" fill="#a56d3b" stroke="#333" stroke-width="1.5"/>` +
          `<g transform="translate(330 232)"><ellipse cx="0" cy="0" rx="22" ry="12" fill="#a56d3b" stroke="#333" stroke-width="2"/><path d="M-16 -8 Q0 -30 16 -8 Z" fill="#c9a55a" stroke="#333" stroke-width="2"/></g>`,
        parts: [
          { id: 'hut', x: 318, y: 150, name: B(`Matjieshuis`, `Mat hut`), info: B(`Riet-matte oor geboë stokke vorm 'n koepelvormige huis. Dit is ligtyd en maklik om af te breek.`, `Reed mats over bent poles form a dome-shaped house. It is light and easy to take down.`) },
          { id: 'circle', x: 200, y: 66, name: B(`Sirkel van huise`, `Circle of huts`), info: B(`Die huise staan in 'n ring. Dit is die kamp of kraal.`, `The huts stand in a ring. This is the camp or kraal.`) },
          { id: 'sheep', x: 184, y: 146, name: B(`Skape in die middel`, `Sheep in the middle`), info: B(`Snags is die diere veilig in die middel.`, `At night the animals are safe in the middle.`) },
          { id: 'cattle', x: 216, y: 142, name: B(`Beeste`, `Cattle`), info: B(`Beeste gee melk en vleis en is 'n teken van rykdom.`, `Cattle give milk and meat and are a sign of wealth.`) },
          { id: 'ox', x: 330, y: 232, name: B(`Os met pak`, `Ox with a load`), info: B(`Ossies het die matte en stokke gedra as die kamp getrek het.`, `Oxen carried the mats and poles when the camp moved.`) },
          { id: 'grass', x: 62, y: 198, name: B(`Weiveld`, `Grazing land`), info: B(`Wanneer die gras opraak, trek die kamp na nuwe weiding.`, `When the grass runs out, the camp moves to new grazing.`) },
        ],
      },
      text: B(
        `Khoikhoi het in matjieshuise gewoon, koepelvormig met riet-matte oor geboë stokke. Die vroue het gewoonlik die huise gebou en herstel. Die huise het in 'n ring gestaan, met die diere in die middel, veilig in die nag.\n\nOmdat die vee gras en water nodig gehad het, het die kamp van tyd tot tyd getrek. Dan is die matte en stokke afgehaal en op ossies gelaai, en by die nuwe weiding weer opgesit. Tik op die diagram om die dele te sien.`,
        `The Khoikhoi lived in mat huts, dome-shaped with reed mats over bent poles. The women usually built and repaired the huts. The huts stood in a ring, with the animals in the middle, safe at night.\n\nBecause the livestock needed grass and water, the camp moved from time to time. Then the mats and poles were taken off and loaded onto oxen, and put up again at the new grazing. Tap the diagram to see the parts.`,
      ),
    },
    {
      title: B(`Melk, vleis en veldkos`, `Milk, meat and veld food`),
      pic: 'baby-bottle',
      text: B(
        `Melk was die belangrikste kos, vars of suur gemaak. Hulle het ook vleis geëet, maar nie elke dag nie, want hul diere was hul rykdom. Vroue het wortels, bolle, bessies en ander veldkos gaan soek. Soms het mans gejag.\n\nHulle het klere van leer en velle gemaak en versier met krale van strussie-eierdop, been en koper. Hulle het ook klei-potte, leerwerk en been-gereedskap gemaak. Hulle het beeste soms as pakdiere en selfs as rydiere gebruik.`,
        `Milk was the most important food, fresh or soured. They also ate meat, but not every day, because their animals were their wealth. Women went to find roots, bulbs, berries and other veld food. Sometimes the men hunted.\n\nThey made clothes of leather and skins and decorated them with beads of ostrich eggshell, bone and copper. They also made clay pots, leatherwork and bone tools. They sometimes used cattle as pack animals and even to ride.`,
      ),
    },
    {
      title: B(`Gesin, klan en leier`, `Family, clan and leader`),
      pic: 'busts-in-silhouette',
      text: B(
        `Families het saam in 'n klan gewoon. Elke klan het 'n leier gehad, soms 'n hoofman of 'n opperhoof, wat raad gekry het van die ouer mense. Hy het geskille besleg en gehelp besluit wanneer en waarheen die kamp trek.\n\nRykdom is in vee gemeet. 'n Man met baie beeste en skape het aansien gehad en kon ander help. Vee is ook by troues, seremonies en ruilhandel gebruik. 'n Droogte kon 'n klan se rykdom baie vinnig laat verdwyn.`,
        `Families lived together in a clan. Each clan had a leader, sometimes a headman or a chief, who took advice from the older people. He settled disputes and helped to decide when and where the camp would move.\n\nWealth was measured in livestock. A man with many cattle and sheep had standing and could help others. Livestock was also used at weddings, ceremonies and for barter. A drought could make a clan's wealth disappear very quickly.`,
      ),
    },
    {
      title: B(`Ruil en saamleef`, `Trading and sharing the land`),
      pic: 'handshake',
      text: B(
        `Khoikhoi het ook met ander groepe handel gedryf. Hulle het vee en velle verruil vir yster, koper en krale. Toe skepe aan die Kaap gestop het, het hulle skape en beeste vir koper, tabak en krale geruil.\n\nHulle het baie dieselfde streke as die San gedeel, en albei het die veld goed gekeer. Later het meer landbouers en koloniste gekom en weiveld en water vir hulself gevat. Dit het die lewe van die Khoikhoi en die San baie verander, en dit is deel van ons geskiedenis wat ons eerlik moet vertel.`,
        `The Khoikhoi also traded with other groups. They swapped livestock and skins for iron, copper and beads. When ships stopped at the Cape, they swapped sheep and cattle for copper, tobacco and beads.\n\nThey shared many of the same regions as the San, and both knew the veld well. Later more farmers and colonists came and took grazing and water for themselves. This changed the lives of the Khoikhoi and the San a great deal, and it is part of our history that we must tell honestly.`,
      ),
    },
  ],
  asks: [
    Q(1, `Watter diere het die Khoikhoi aangehou?`, `Which animals did the Khoikhoi keep?`, `Skape en beeste`, `Sheep and cattle`, [`Perde en kamele`, `Varke en kalkoene`, `Leeus en olifante`], [`Horses and camels`, `Pigs and turkeys`, `Lions and elephants`], `Hulle was herders.`, `They were herders.`),
    Q(1, `Waarvan is die Khoikhoi se huise gemaak?`, `What were the Khoikhoi's huts made of?`, `Riet-matte oor geboë stokke`, `Reed mats over bent poles`, [`Baksteen en sement`, `Staal en glas`, `Steen en beton`], [`Brick and cement`, `Steel and glass`, `Stone and concrete`], `Dit is matjieshuise.`, `They are mat huts.`),
    Q(1, `Wat was die Khoikhoi se belangrikste kos?`, `What was the Khoikhoi's most important food?`, `Melk`, `Milk`, [`Rys`, `Brood`, `Vis`], [`Rice`, `Bread`, `Fish`], `Melk van die koeie en skape.`, `Milk from the cows and sheep.`),
    Q(1, `Waarin is die Khoikhoi se rykdom gemeet?`, `What was the Khoikhoi's wealth measured in?`, `Vee`, `Livestock`, [`Goud`, `Banknote`, `Glasvensters`], [`Gold`, `Banknotes`, `Glass windows`], `Hoe meer vee, hoe ryker.`, `The more livestock, the richer.`),
    Q(2, `Hoekom was die matjieshuise maklik om te trek?`, `Why were the mat huts easy to move?`, `Matte en stokke is op ossies gelaai`, `Mats and poles went on oxen`, [`Hulle is aan die grond vasgemaak`, `Hulle was van swaar klip gemaak`, `Hulle is nooit ooit verskuif nie`], [`They were fixed to the ground`, `They were made of heavy stone`, `They were never moved at all`], `Ligte materiaal maak trek maklik.`, `Light material makes moving easy.`),
    Q(2, `Watter diere het die matte gedra?`, `Which animals carried the mats?`, `Ossies`, `Oxen`, [`Skape`, `Leeus`, `Voëls`], [`Sheep`, `Lions`, `Birds`], `Beeste is sterk genoeg om te dra.`, `Cattle are strong enough to carry loads.`),
    Q(2, `Wat het die vroue gewoonlik gedoen?`, `What did the women usually do?`, `Huise gebou en kos gesoek`, `Built huts and gathered food`, [`Groot handelskepe bestuur`, `Gewere vir al die jagters gemaak`, `Die eerste spoorlyne gebou`], [`Sailed the big trading ships`, `Made guns for all the hunters`, `Built the first railway lines`], `Hulle het baie sleutelwerk gedoen.`, `They did a lot of key work.`),
    Q(2, `Wat beteken "Khoekhoe" ongeveer?`, `Roughly what does "Khoekhoe" mean?`, `Mense`, `People`, [`Beeste`, `Bure`, `Berge`], [`Cattle`, `Neighbours`, `Mountains`], `Dit is hoe hulle hulself noem.`, `It is what they call themselves.`),
    Q(2, `Hoekom het die Khoikhoi-kampe getrek?`, `Why did Khoikhoi camps move?`, `Die vee het gras nodig gehad`, `The livestock needed grass`, [`Hulle het graag skool toe gegaan`, `Hulle het die see gesoek`, `Hulle was bang vir die bure`], [`They enjoyed going to school`, `They were looking for the sea`, `They feared the neighbours`], `Weiding het opgeraak.`, `The grazing ran out.`),
    Q(2, `Wat het die Khoikhoi aan skepe by die Kaap verruil?`, `What did the Khoikhoi swap with ships at the Cape?`, `Skape en beeste vir koper`, `Sheep and cattle for copper`, [`Mielies vir splinternuwe motors`, `Goud vir nuwe rekenaars`, `Water vir elektriese ligte`], [`Maize for brand new motor cars`, `Gold for new desktop computers`, `Water for electric light bulbs`], `Dit was ruilhandel.`, `It was barter.`),
    Q(3, `Hoekom het die huise in 'n ring gestaan met diere in die middel?`, `Why did the huts stand in a ring with animals in the middle?`, `Diere was snags veilig`, `Animals were safe at night`, [`Dit het mooi vir toeriste gelyk`, `Die diere het elders geslaap`, `Dit het die koue wind gestop`], [`It looked pretty for tourists`, `The animals slept elsewhere`, `It kept out the cold wind`], `'n Ring is maklik om te beskerm.`, `A ring is easy to protect.`),
    Q(3, `Hoekom het die Khoikhoi ook veldkos versamel?`, `Why did the Khoikhoi also gather veld food?`, `Om vee te spaar en kos te wissel`, `To save animals and add variety`, [`Hulle het glad nie van melk gehou nie`, `Hulle het geen diere gehad om te slag nie`, `Veldkos is in winkels verkoop`], [`They disliked milk a great deal`, `They had no animals to slaughter`, `Veld food was sold in the shops`], `Vee was rykdom, so min is geslag.`, `Livestock was wealth, so few were slaughtered.`),
    Q(3, `Hoekom was 'n klan se leier belangrik?`, `Why was a clan's leader important?`, `Hy het geskille besleg en trek gelei`, `He settled disputes and led moves`, [`Hy het al die vee alleen besit`, `Hy het niks vir die klan gedoen nie`, `Hy het die groot skepe by die Kaap gebou`], [`He owned all of the livestock alone`, `He did nothing at all for the clan`, `He built the big ships at the Cape`], `Leiers het die klan saamgehou.`, `Leaders held the clan together.`),
    Q(3, `Hoekom was 'n matjieshuis 'n goeie huis vir herders?`, `Why was a mat hut a good home for herders?`, `Lig en vinnig op- en afgesit`, `Light, quick to put up and down`, [`Dit was van soliede betonstene gebou`, `Dit was te swaar om ver te dra`, `Dit het geen dak of mure gehad nie`], [`It was built of solid concrete bricks`, `It was too heavy to carry far away`, `It had no roof or walls at all`], `Dit pas by 'n lewe op die trek.`, `It suits a life on the move.`),
    Q(3, `Hoe noem ons mense wat met hul vee saamtrek?`, `What do we call people who move with their livestock?`, `Herders (pastoraliste)`, `Herders (pastoralists)`, [`Mynwerkers`, `Seevaarders`, `Skrywers`], [`Miners`, `Sailors`, `Writers`], `Pastoraal beteken met vee boer.`, `Pastoral means farming with livestock.`),
    Q(3, `Hoekom vermy ons beledigende ou name vir die Khoikhoi?`, `Why do we avoid insulting old names for the Khoikhoi?`, `Ons gebruik die name wat mense self gebruik`, `We use the names people use themselves`, [`Die ou woorde is veel te lank`, `Hulle is in geen woordeboek nie`, `Niemand onthou hulle meer nie`], [`The old words are far too long`, `They are not in any dictionary`, `Nobody can remember them any more`], `Name dra waardigheid.`, `Names carry dignity.`),
    Q(4, `Hoe verskil die Khoikhoi van die eerste landbouers?`, `How did the Khoikhoi differ from the first farmers?`, `Hulle het getrek met hul vee`, `They herded and moved around`, [`Hulle het veel meer gewasse as boere gekweek`, `Hulle het nooit enige diere besit nie`, `Hulle het nooit van die huis af getrek nie`], [`They grew far more crops than farmers`, `They never owned any animals`, `They never moved from their homes`], `Die belangrikste verskil was die lewenswyse.`, `The main difference was the way of life.`),
    Q(4, `Hoe kon 'n droogte 'n Khoikhoi-klan benadeel?`, `How could a drought hurt a Khoikhoi clan?`, `Min gras en diere sterf`, `Little grass and animals die`, [`Meer gras en baie meer rykdom`, `Die huise sou groter word`, `Dit sou glad geen uitwerking hê nie`], [`More grass and a lot more wealth`, `The huts would grow bigger`, `It would have no effect at all`], `Vee is lewende rykdom.`, `Livestock is living wealth.`),
    Q(4, `Waarom was beeste meer as net kos?`, `Why were cattle more than just food?`, `Rykdom, status en vervoer`, `Wealth, status and transport`, [`Hulle is net as troeteldiere gehou`, `Hulle is nooit regtig gebruik nie`, `Hulle was net vir in die tuin`], [`They were only kept as pets`, `They were never really used at all`, `They were only for the garden`], `Beeste het baie rolle gehad.`, `Cattle had many roles.`),
    Q(4, `Watter stelling wys dat die San en Khoikhoi dieselfde land gedeel het?`, `Which statement shows that the San and Khoikhoi shared the same land?`, `Albei het dieselfde streke gebruik`, `Both used the same regions`, [`Hulle het in ander lande gewoon`, `Hulle het mekaar nooit gesien nie`, `Net een van die groepe het bestaan`], [`They lived in other countries`, `They never saw one another`, `Only one of the groups existed`], `Hulle het langs mekaar geleef.`, `They lived alongside each other.`),
    Q(4, `Wat sê die Khoikhoi se ruil met skepe oor hulle?`, `What does the Khoikhoi's swapping with ships say about them?`, `Hulle wou kry wat hulle kort gehad het`, `They wanted what they lacked`, [`Hulle het niks ooit verhandel nie`, `Hulle was bang vir enige ruil`, `Hulle het alles gesteel wat hulle gehad het`], [`They never did any trading`, `They were afraid of swapping`, `They stole everything they had`], `Ruil is 'n teken van handelsvaardigheid.`, `Swapping shows trading skill.`),
    Q(5, `'n Kudde van 20 melkkoeie gee elk 3 liter per dag. Hoeveel liter is dit in 'n week?`, `A herd of 20 milking cows gives 3 litres each per day. How many litres is that in a week?`, `420 liter`, `420 litres`, [`60 liter`, `140 liter`, `600 liter`], [`60 litres`, `140 litres`, `600 litres`], `20 × 3 = 60 per dag, en 60 × 7 = 420.`, `20 × 3 = 60 a day, and 60 × 7 = 420.`),
    Q(5, `Hoekom beskerm gereelde trek die weiveld?`, `Why does regular moving protect the grazing?`, `Die gras kan weer groei`, `The grass can grow back`, [`Die diere eet dan veel meer`, `Die gras word altyd kleiner`, `Dit maak die grond harder`], [`The animals eat much more`, `The grass always shrinks`, `It makes the ground harder`], `Rus laat gras herstel.`, `Rest lets grass recover.`),
    Q(5, `Waarom het afgekampte plase die Khoikhoi se lewe so moeilik gemaak?`, `Why did fenced farms make life so hard for the Khoikhoi?`, `Hulle het oop weiding en water nodig gehad`, `They needed open grazing and water`, [`Hulle wou self ook heinings bou`, `Hulle het nie meer enige vee besit nie`, `Hulle het alles by die plase gekoop`], [`They wanted to build fences as well`, `They no longer owned any livestock`, `They bought everything from the farms`], `Heinings het die trek en water afgesny.`, `Fences cut off moving and water.`),
  ],
};

// ───────────── Life in a chiefdom ─────────────
const chiefdom: Unit = {
  id: 'sa-chiefdom-life',
  title: B(`Lewe in 'n opperhoofskap: leier, werk en inwyding`, `Life in a chiefdom: leader, work and initiation`),
  blurb: B(`Wie het besluit, wie het gewerk en hoe het jongmense volwasse geword?`, `Who decided, who worked and how did young people grow up?`),
  pic: 'hut',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 2, subject: 'Social Sciences', topic: 'First farmers: chiefdoms, role of the chief, roles of men, women, boys and girls' },
    { grade: 5, term: 2, subject: 'Social Sciences', topic: 'First farmers: initiation, cooperation, trade, metalwork, pottery and healing' },
  ],
  pages: [
    {
      title: B(`Die leier en sy raad`, `The leader and the council`),
      pic: 'crown',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#f6efe0"/>` +
          `<polygon points="200,22 238,82 162,82" fill="#f2c230" stroke="#333" stroke-width="2"/>` +
          `<polygon points="156,92 244,92 276,152 124,152" fill="#e9b872" stroke="#333" stroke-width="2"/>` +
          `<polygon points="120,162 280,162 312,222 88,222" fill="#d9c19a" stroke="#333" stroke-width="2"/>` +
          `<polygon points="84,232 316,232 350,284 50,284" fill="#cfe0b8" stroke="#333" stroke-width="2"/>` +
          [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${100 + i * 40}" cy="258" r="9" fill="#a56d3b" stroke="#333" stroke-width="1.5"/>`).join('') +
          [0, 1, 2, 3].map((i) => `<circle cx="${140 + i * 40}" cy="192" r="8" fill="#a56d3b" stroke="#333" stroke-width="1.5"/>`).join('') +
          [0, 1].map((i) => `<circle cx="${180 + i * 40}" cy="124" r="8" fill="#a56d3b" stroke="#333" stroke-width="1.5"/>`).join('') +
          `<circle cx="200" cy="58" r="9" fill="#a56d3b" stroke="#333" stroke-width="1.5"/>`,
        parts: [
          { id: 'chief', x: 200, y: 58, name: B(`Die opperhoof`, `The chief`), info: B(`Het leiding gegee, regspraak gedoen, oor die grond gewaak en seremonies gelei. Die opperhoof was nie alleen nie: raadgewers het gehelp.`, `Gave leadership, judged disputes, looked after the land and led ceremonies. The chief was not alone: councillors helped.`) },
          { id: 'council', x: 200, y: 124, name: B(`Raadgewers`, `Councillors`), info: B(`Ouer, ervare mense wat die opperhoof raad gee. Hulle bespreek belangrike sake.`, `Older, experienced people who advise the chief. They discuss important matters.`) },
          { id: 'headmen', x: 200, y: 192, name: B(`Onderhoofde en families se leiers`, `Headmen and family heads`), info: B(`Hulle lei kleiner dorpe of ruimtes en bring die mense se sake na die raad.`, `They lead smaller villages or wards and bring the people's matters to the council.`) },
          { id: 'people', x: 200, y: 258, name: B(`Gesinne en huishoudings`, `Families and households`), info: B(`Die meeste mense werk op die lande, met die vee en in die handwerk. Hulle kan praat by 'n vergadering.`, `Most people work in the fields, with the cattle and at crafts. They can speak at a meeting.`) },
        ],
      },
      text: B(
        `'n Opperhoofskap is 'n gemeenskap onder 'n opperhoof (inkosi, kgosi, morena, hosi of khosi). Die opperhoof het regspraak gedoen, oor die grond gewaak, seremonies gelei en die gemeenskap beskerm. Maar hy of sy het nie alleen besluit nie. Raadgewers en ouer mense het raad gegee.\n\nMense kon by 'n openbare vergadering praat, soos 'n kgotla of imbizo. As 'n opperhoof onregverdig was, kon mense na 'n ander leier trek. Ons gebruik die woord opperhoofskap, nie "stam" nie.`,
        `A chiefdom is a community under a chief (inkosi, kgosi, morena, hosi or khosi). The chief judged disputes, looked after the land, led ceremonies and protected the community. But the chief did not decide alone. Councillors and older people gave advice.\n\nPeople could speak at a public meeting, such as a kgotla or imbizo. If a chief was unfair, people could move to another leader. We use the word chiefdom, not "tribe".`,
      ),
    },
    {
      title: B(`Wie het wat gedoen?`, `Who did what?`),
      pic: 'farmer',
      text: B(
        `In baie gemeenskappe het mans en seuns na die beeste omgesien en jag, ystergemaak en kralle gebou. Vroue en meisies het die lande bewerk, kos gemaak, potte gemaak en gesorg vir die huis. Presies wat wie gedoen het, het van plek tot plek verskil.\n\nKinders het ook gewerk. Hulle het bokke opgepas, voëls van die gewasse weggejaag, water gehaal en die ouers gehelp. So het hulle geleer wat hulle later self sou doen. Hulle het ook stories, spreekwoorde en liedjies geleer wat waardes oorgedra het.`,
        `In many communities men and boys looked after the cattle, hunted, worked iron and built kraals. Women and girls worked the fields, prepared food, made pots and looked after the home. Exactly who did what differed from place to place.\n\nChildren worked too. They minded goats, chased birds from the crops, fetched water and helped their parents. In this way they learned what they would later do themselves. They also learned stories, proverbs and songs that passed on values.`,
      ),
    },
    {
      title: B(`Op pad na volwassenheid`, `On the way to adulthood`),
      pic: 'seedling',
      text: B(
        `Wanneer jongmense tieners was, is hulle in baie gemeenskappe ingewy. Inwyding was 'n tyd waarin hulle van kinders na volwassenes beweeg het. Hulle het geleer van hul verantwoordelikhede, die gemeenskap se waardes, respek vir ouer mense en die reëls van die samelewing.\n\nJongmense van dieselfde ouderdom is dikwels saam ingewy, en dit het bande tussen hulle gebou. Die gebruike het van gemeenskap tot gemeenskap verskil, en baie dele is privaat. Daarom noem ons net wat algemeen bekend is. Vandag word inwyding in sommige gemeenskappe steeds met respek gehou.`,
        `When young people were teenagers, in many communities they were initiated. Initiation was a time in which they moved from being children to being adults. They learned about their responsibilities, the community's values, respect for older people and the rules of society.\n\nYoung people of the same age were often initiated together, and this built bonds between them. The customs differed from community to community, and many parts are private. That is why we mention only what is publicly known. Today initiation is still practised with respect in some communities.`,
      ),
    },
    {
      title: B(`Beeste, handel en samewerking`, `Cattle, trade and cooperation`),
      pic: 'ox',
      text: B(
        `Beeste het melk, vleis en velle gegee en was 'n teken van rykdom. Hulle is ook by troues en seremonies gebruik. Iemand kon 'n kalf aan 'n familielid leen, en dit het vertroue gebou. Buurmanne het by werkpartye saamgewerk om te ploeg, 'n kraal te bou of te oes.\n\nOpperhoofskappe het ook handel gedryf. Yster-houe en kopersieraad is verruil vir sout, graan, vel en ivoor. Handelaars het ver gereis, selfs tot by die kus. Die opperhoof wat die handel beheer het, het dikwels ryk en magtig geword.`,
        `Cattle gave milk, meat and hides and were a sign of wealth. They were also used at weddings and ceremonies. Someone could lend a calf to a relative, and this built trust. Neighbours worked together at work parties to plough, build a kraal or harvest.\n\nChiefdoms also traded. Iron hoes and copper ornaments were swapped for salt, grain, skins and ivory. Traders travelled far, even to the coast. The chief who controlled the trade often became rich and powerful.`,
      ),
    },
    {
      title: B(`Genesers en pottebakkers`, `Healers and potters`),
      pic: 'herb',
      text: B(
        `Genesers het kruie, wortels en bas gebruik om siekes te help. Sommige was kruiedokters (soos 'n inyanga) en ander waarsêers wat gelei het oor gesondheid en geloof (soos 'n isangoma). Hulle het by ouer genesers geleer.\n\nPottebakkers, gewoonlik vroue, het klei in potte gevorm: vir kos, water en bier, en vir seremonies. Sewe groot klei-koppe, die Lydenburg-koppe, is naby Lydenburg gevind en is ongeveer 1 500 jaar oud. Dit wys hoe vaardig mense was. Niemand weet seker waarvoor hulle gebruik is nie.`,
        `Healers used herbs, roots and bark to help the sick. Some were herbalists (like an inyanga) and others diviners who guided on health and belief (like an isangoma). They learned from older healers.\n\nPotters, usually women, shaped clay into pots: for food, water and beer, and for ceremonies. Seven large clay heads, the Lydenburg Heads, were found near Lydenburg and are about 1 500 years old. They show how skilled people were. Nobody knows for sure what they were used for.`,
      ),
    },
  ],
  asks: [
    Q(1, `Hoe noem ons 'n gemeenskap onder 'n opperhoof?`, `What do we call a community under a chief?`, `'n Opperhoofskap`, `A chiefdom`, [`'n Stam`, `'n Stad`, `'n Provinsie`], [`A tribe`, `A city`, `A province`], `CAPS gebruik "opperhoofskap", nie "stam" nie.`, `CAPS uses "chiefdom", not "tribe".`),
    Q(1, `Wie het in baie gemeenskappe na die beeste omgesien?`, `Who looked after the cattle in many communities?`, `Mans en seuns`, `Men and boys`, [`Net die opperhoof`, `Net ou vroue`, `Net vreemdelinge`], [`Only the chief`, `Only old women`, `Only strangers`], `Dit was gewoonlik mans- en seunswerk.`, `This was usually men's and boys' work.`),
    Q(1, `Waarvan is potte gemaak?`, `What were pots made from?`, `Klei`, `Clay`, [`Yster`, `Hout`, `Leer`], [`Iron`, `Wood`, `Leather`], `Klei is gevorm en gebak.`, `Clay was shaped and fired.`),
    Q(1, `Waarvan was beeste 'n teken?`, `What were cattle a sign of?`, `Rykdom`, `Wealth`, [`Oorlog`, `Siekte`, `Honger`], [`War`, `Illness`, `Hunger`], `Wie baie beeste gehad het, was ryk.`, `Whoever had many cattle was rich.`),
    Q(2, `Wie het die opperhoof van raad gedien?`, `Who advised the chief?`, `Raadgewers en ouer mense`, `Councillors and older people`, [`Net die kinders van die dorp`, `Net die vreemdelinge in die land`, `Niemand uit die gemeenskap nie`], [`Only the children of the village`, `Only the strangers in the country`, `Nobody from the community at all`], `Die opperhoof het nie alleen besluit nie.`, `The chief did not decide alone.`),
    Q(2, `Wat is 'n kgotla of imbizo?`, `What is a kgotla or imbizo?`, `'n Vergadering waar mense kon praat`, `A meeting where people could speak`, [`'n Groot kleipot om bier in te brou`, `'n Swaar wapen wat in oorloë gebruik is`, `'n Dik kos wat van gemaalde mielies gekook is`], [`A large clay pot used for brewing beer`, `A heavy weapon that was used in wars`, `A thick food cooked from ground maize`], `Dit is 'n plek van bespreking.`, `It is a place for discussion.`),
    Q(2, `Wat het die smid van yster gemaak?`, `What did the blacksmith make from iron?`, `Houe, byle, spiese en pylpunte`, `Hoes, axes, spears and arrow tips`, [`Papier, penne en boeke vir die skool`, `Treine, skepe en vragmotors`, `Glas, plastiek en rubber`], [`Paper, pens and books for the school`, `Trains, ships and trucks`, `Glass, plastic and rubber`], `Yster is hard en kon gevorm word.`, `Iron is hard and could be shaped.`),
    Q(2, `Wat het kinders in baie gemeenskappe gedoen?`, `What did children do in many communities?`, `Bokke opgepas en water gehaal`, `Minded goats and fetched water`, [`Treine bestuur en kaartjies verkoop`, `Winkels besit en geld tel`, `Net in die klaskamer sit en luister`], [`Drove trains and sold tickets`, `Owned shops and counted money`, `Only sat in the classroom and listened`], `Hulle het ook gewerk en so geleer.`, `They also worked and so learned.`),
    Q(2, `Wat was inwyding?`, `What was initiation?`, `'n Tyd om na volwassenheid te beweeg`, `A time to move towards adulthood`, [`'n Soort handel in sout en yster`, `'n Lang reis na die see toe`, `'n Fees om die oes te vier`], [`A kind of trade in salt and iron`, `A long journey down to the sea`, `A festival to celebrate the harvest`], `Hulle het hul pligte en waardes geleer.`, `They learned their duties and values.`),
    Q(2, `Waarvan het genesers medisyne gemaak?`, `What did healers make medicine from?`, `Kruie, wortels, blare en bas`, `Herbs, roots, leaves and bark`, [`Plastiek en glas wat gekoop is`, `Sement en sand wat gemeng is`, `Goud en silwer wat gemyn is`], [`Plastic and glass that was bought`, `Cement and sand that were mixed`, `Gold and silver that was mined`], `Dit is plante-medisyne.`, `This is plant medicine.`),
    Q(3, `Hoekom het 'n opperhoof na raadgewers geluister?`, `Why did a chief listen to councillors?`, `Om wyse en regverdige besluite te neem`, `To make wise and fair decisions`, [`Omdat die raadgewers die vyand was`, `Omdat hy nie kon praat nie`, `Omdat dit verbode was om te besluit`], [`Because the councillors were the enemy`, `Because he could not speak`, `Because it was forbidden to decide`], `Meer stemme gee beter besluite.`, `More voices make better decisions.`),
    Q(3, `Hoekom was kinders se werk belangrik?`, `Why was children's work important?`, `Dit het die gesin gehelp en hulle het geleer`, `It helped the family; they learned`, [`Dit is net vir pret gedoen, nooit vir werk nie`, `Dit het die kinders net moeg en siek gemaak`, `Dit het geen nuttige doel vir enigiemand gehad nie`], [`It was only done for fun, never for work`, `It only made the children tired and ill`, `It had no useful purpose for anybody`], `Werk was ook opvoeding.`, `Work was also education.`),
    Q(3, `Hoekom was handel nuttig?`, `Why was trade useful?`, `Dit het mense dinge gegee soos sout`, `It gave people things like salt`, [`Dit het alle werk onnodig gemaak`, `Dit het die reën laat kom`, `Dit het beeste vinniger laat groei`], [`It made all work unnecessary`, `It made the rain come down`, `It made cattle grow much faster`], `Verskillende plekke het verskillende dinge.`, `Different places have different things.`),
    Q(3, `Wat wys die Lydenburg-koppe ons?`, `What do the Lydenburg Heads show us?`, `Dat pottebakkers baie vaardig was`, `That potters were very skilled`, [`Dat daar geen klei was nie`, `Dat mense nie kuns kon maak nie`, `Dat hulle geen ambagte gehad het nie`], [`That there was no clay`, `That people could not make art`, `That they had no crafts`], `Hulle is mooi en ingewikkeld gemaak.`, `They are made beautifully and in a complex way.`),
    Q(3, `Hoekom was werkpartye 'n goeie idee?`, `Why were work parties a good idea?`, `Baie hande het gou klaargemaak`, `Many hands finished the job fast`, [`Niemand het enige werk gehad nie`, `Dit het net die opperhoof gehelp`, `Dit was 'n manier om te baklei`], [`Nobody had any work to do`, `It helped only the chief himself`, `It was just a way of fighting`], `Samewerking is sterk.`, `Cooperation is strong.`),
    Q(3, `Hoekom vermy ons die woord "stam" vir hierdie gemeenskappe?`, `Why do we avoid the word "tribe" for these communities?`, `Dit wys mense as vas en baie eenvoudig`, `It shows people as fixed and very simple`, [`Omdat dit 'n Engelse woord is wat ons nie hou nie`, `Omdat die woord veels te kort is vir gebruik`, `Omdat dit hier net 'n baie nuwe woord is`], [`Because it is an English word we dislike`, `Because the word is far too short for use`, `Because it is only a very new word here`], `Opperhoofskappe het verander en gemeng.`, `Chiefdoms changed and mixed.`),
    Q(4, `Watter stelling oor 'n opperhoof is korrek?`, `Which statement about a chief is correct?`, `Hy het raad gevra; mense kon trek`, `He asked advice; people could leave`, [`Hy het elke saak altyd heeltemal alleen besluit`, `Niemand kon ooit wegtrek sodra hy regeer het nie`, `Hy het nooit enige van die mense se sake beoordeel nie`], [`He always decided every matter entirely alone`, `Nobody could ever leave once a chief ruled`, `He never judged any of the people's cases`], `Mag was gedeel en moes regverdig wees.`, `Power was shared and had to be fair.`),
    Q(4, `'n Gesin leen 'n kalf aan 'n familielid. Wat bou dit?`, `A family lends a calf to a relative. What does this build?`, `Vertroue en bande tussen mense`, `Trust and bonds between people`, [`Ongelykheid en rusies tussen die mense`, `Niks nuuts tussen die mense nie`, `Net verlies vir die een wat leen`], [`Inequality and quarrels between the people`, `Nothing new between the people`, `Only loss for the one who lends`], `Lenings was deel van samewerking.`, `Lending was part of cooperation.`),
    Q(4, `Hoekom was yster- en koperhandel waardevol?`, `Why was trade in iron and copper valuable?`, `Dit vra vaardigheid en is nuttig`, `They take skill and are useful`, [`Hulle was vir niemand nuttig nie`, `Enigiemand kon dit in 'n uur maak`, `Niemand in die land wou dit hê nie`], [`They were not useful to anybody`, `Anyone could make them in an hour`, `Nobody in the country wanted them`], `Skaars vaardigheid maak goedere kosbaar.`, `Scarce skill makes goods valuable.`),
    Q(4, `Hoekom is kennis deur stories en liedjies oorgedra?`, `Why was knowledge passed on through stories and songs?`, `Daar was nie skrif in daardie tyd nie`, `There was no writing back then`, [`Boeke was baie te duur om te koop`, `Stories was deur die hoof verbied`, `Niemand kon praat of sing nie`], [`Books were far too dear to buy`, `Stories were forbidden by the chief`, `Nobody could speak or sing a song`], `Mondelinge oordrag hou kennis lewend.`, `Oral teaching keeps knowledge alive.`),
    Q(4, `Hoekom was inwyding vir die gemeenskap belangrik?`, `Why was initiation important for the community?`, `Dit het jongmense voorberei op pligte`, `It prepared the young for duties`, [`Dit het die gemeenskap kleiner gemaak`, `Dit was net 'n spel sonder doel`, `Dit het niemand iets geleer nie`], [`It made the community a lot smaller`, `It was only a game without a purpose`, `It taught nobody a single thing`], `Samelewings het nuwe volwassenes nodig.`, `Societies need new adults.`),
    Q(5, `Nege bure werk vier uur lank by 'n werkparty. Hoeveel uur werk is dit saam?`, `Nine neighbours work four hours at a work party. How many hours of work is that altogether?`, `36 uur`, `36 hours`, [`13 uur`, `4 uur`, `9 uur`], [`13 hours`, `4 hours`, `9 hours`], `9 × 4 = 36.`, `9 × 4 = 36.`),
    Q(5, `Yster-houe het houtgraafstokke vervang. Wat was die waarskynlike gevolg?`, `Iron hoes replaced wooden digging sticks. What was the likely effect?`, `Die grond kon beter bewerk word`, `The soil could be worked better`, [`Daar was minder kos vir mense`, `Mense het heeltemal opgehou ploeg`, `Die houe was sagter as hout`], [`There was less food for the people`, `People stopped ploughing completely`, `The hoes were softer than the wood`], `Beter gereedskap beteken meer kos.`, `Better tools mean more food.`),
    Q(5, `Hoekom het opperhoofde wat die handel in ivoor en yster beheer het, dikwels magtig geword?`, `Why did chiefs who controlled the trade in ivory and iron often become powerful?`, `Rykdom het volgelinge help versorg`, `Wealth helped to support followers`, [`Hulle het geen volgelinge nodig gehad nie`, `Handel het nooit iemand ryk gemaak nie`, `Niemand het ivoor of yster gewil nie`], [`They did not need any followers`, `Trade never made anybody rich`, `Nobody wanted ivory or iron at all`], `Wie rykdom het, kan ander help en gesag kry.`, `Those with wealth can help others and gain authority.`),
  ],
};

// ───────────── Mapungubwe: the rise ─────────────
const mapRise: Unit = {
  id: 'sa-mapungubwe-rise',
  title: B(`Mapungubwe 1: van Schroda en K2 tot die heuwel`, `Mapungubwe 1: from Schroda and K2 to the hill`),
  blurb: B(`Hoe het kleiner dorpe in die Limpopovallei in die eerste staat van Suider-Afrika verander?`, `How did small settlements in the Limpopo valley grow into the first state of southern Africa?`),
  pic: 'castle',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 1, subject: 'Social Sciences', topic: 'An African kingdom long ago: Mapungubwe, 900–1300' },
    { grade: 6, term: 1, subject: 'Social Sciences', topic: 'Settlements before Mapungubwe: K2 and Schroda; the first state, king, palace and social classes' },
  ],
  pages: [
    {
      title: B(`'n Vallei verander`, `A valley changes`),
      pic: 'national-park',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#fbf4e2"/>` +
          `<line x1="30" y1="250" x2="378" y2="250" stroke="#333" stroke-width="3"/>` +
          [0, 100, 200, 300, 400].map((k) => `<line x1="${30 + k * 0.62}" y1="244" x2="${30 + k * 0.62}" y2="256" stroke="#333" stroke-width="2"/>`).join('') +
          `<rect x="30" y="100" width="62" height="34" fill="#f1d28a" stroke="#333" stroke-width="2"/>` +
          `<rect x="92" y="100" width="136" height="34" fill="#e9b872" stroke="#333" stroke-width="2"/>` +
          `<rect x="228" y="100" width="50" height="34" fill="#c97b3d" stroke="#333" stroke-width="2"/>` +
          `<rect x="154" y="168" width="216" height="34" fill="#9dc4a0" stroke="#333" stroke-width="2"/>` +
          `<line x1="278" y1="60" x2="278" y2="250" stroke="#8a2b2b" stroke-width="2" stroke-dasharray="5 4"/>`,
        parts: [
          { id: 'schroda', x: 61, y: 117, name: B(`Schroda (ongeveer 900–1000)`, `Schroda (about 900–1000)`), info: B(`'n Vroeë nedersetting aan die Limpopo met ivoor, glaskrale en klei-figuurtjies.`, `An early settlement on the Limpopo with ivory, glass beads and clay figurines.`) },
          { id: 'k2', x: 160, y: 117, name: B(`K2 (ongeveer 1000–1220)`, `K2 (about 1000–1220)`), info: B(`'n Groter dorp met baie vee en handel.`, `A bigger town with many cattle and trade.`) },
          { id: 'map', x: 253, y: 117, name: B(`Mapungubwe (ongeveer 1220–1300)`, `Mapungubwe (about 1220–1300)`), info: B(`Die eerste staat in Suider-Afrika, met 'n koning op die heuwel.`, `The first state in southern Africa, with a king on the hill.`) },
          { id: 'gz', x: 262, y: 185, name: B(`Groot Zimbabwe (ongeveer 1100–1450)`, `Great Zimbabwe (about 1100–1450)`), info: B(`Dit het langer gebly en na Mapungubwe die belangrikste sentrum geword.`, `It lasted longer and became the most important centre after Mapungubwe.`) },
          { id: 'end', x: 278, y: 68, name: B(`Omstreeks 1300: verandering`, `Around 1300: a change`), info: B(`Die klimaat het droër en kouer geraak en handel het na Groot Zimbabwe verskuif.`, `The climate turned drier and cooler, and trade moved towards Great Zimbabwe.`) },
        ],
      },
      text: B(
        `Tussen ongeveer 900 en 1300 het groepe in die Limpopovallei groter, beter georganiseerd en ingewikkelder geword. Hulle het sorghum en giers geplant, beeste aangehou en ivoor en goud verhandel. Dit het die vallei verander, van klein dorpe na 'n koninkryk.\n\nDie tydlyn wys wat gebeur het: eers Schroda, dan K2, dan Mapungubwe. Groot Zimbabwe het later die belangrikste sentrum geword. Elke streepie onderaan is honderd jaar, van 900 tot 1300.`,
        `Between about 900 and 1300 groups in the Limpopo valley became bigger, better organised and more complex. They grew sorghum and millet, kept cattle and traded ivory and gold. This changed the valley, from small villages to a kingdom.\n\nThe timeline shows what happened: first Schroda, then K2, then Mapungubwe. Great Zimbabwe later became the most important centre. Each tick at the bottom is one hundred years, from 900 to 1300.`,
      ),
    },
    {
      title: B(`Schroda en K2`, `Schroda and K2`),
      pic: 'bone',
      text: B(
        `Argeoloë het twee nedersettings voor Mapungubwe ondersoek. Schroda (ongeveer 900–1000) het ivoor-afval, glaskrale uit die Indiese Oseaan-handel en klein klei-diere en -mense gehad. Dit wys dat mense reeds met die kus handel gedryf het.\n\nK2 (ongeveer 1000–1220) was groter. Daar is baie beeste-misafsetting, krale, ivoor en klip-ysterwerk gevind. Mense het vee gehou en in groepe georganiseer. Die vroeë dorpe het baie van Mapungubwe se gebruike voorberei.`,
        `Archaeologists have studied two settlements before Mapungubwe. Schroda (about 900–1000) had ivory waste, glass beads from the Indian Ocean trade and little clay animals and people. This shows that people were already trading with the coast.\n\nK2 (about 1000–1220) was bigger. Many layers of cattle dung, beads, ivory and ironwork were found. People kept herds and were organised in groups. These early towns prepared much of what Mapungubwe became.`,
      ),
    },
    {
      title: B(`Die koning op die heuwel`, `The king on the hill`),
      pic: 'crown',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#e6f3fb"/>` +
          `<rect x="0" y="230" width="400" height="70" fill="#d3e8b8" stroke="#333" stroke-width="2"/>` +
          `<path d="M0 270 Q100 255 200 275 Q300 290 400 265 L400 300 L0 300 Z" fill="#8ec3e6" stroke="#2b7bb9" stroke-width="2"/>` +
          `<polygon points="110,232 134,118 158,100 262,100 286,118 312,232" fill="#d7a76a" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>` +
          `<path d="M148 110 h28 v-12 h20 v12 h30 M230 110 v-14 h24 v14" fill="none" stroke="#6b5a3a" stroke-width="4"/>` +
          `<polygon points="198,96 210,96 214,84 202,76 190,84" fill="#f2c230" stroke="#333" stroke-width="1.5"/>` +
          `<g fill="#a56d3b" stroke="#333" stroke-width="1.5"><polygon points="40,238 56,222 72,238"/><polygon points="76,244 92,228 108,244"/><polygon points="20,246 36,232 52,246"/></g>` +
          `<rect x="330" y="236" width="56" height="22" fill="#8fd16f" stroke="#333" stroke-width="2"/>` +
          `<circle cx="325" cy="222" r="14" fill="none" stroke="#333" stroke-width="2.5"/>`,
        parts: [
          { id: 'palace', x: 190, y: 106, name: B(`Paleis bo-op die heuwel`, `Palace on top of the hill`), info: B(`Die koning en sy naaste mense het bo gewoon, met klipmure. Dit is die eerste paleis van sy soort in Suider-Afrika.`, `The king and his closest people lived on top, with stone walls. It is the first palace of its kind in southern Africa.`) },
          { id: 'graves', x: 205, y: 82, name: B(`Koninklike grafte`, `Royal graves`), info: B(`Hier is goue voorwerpe soos die goue renoster gevind. Dit wys hoe belangrik die leiers was.`, `Golden objects such as the golden rhino were found here. They show how important the leaders were.`) },
          { id: 'cliff', x: 150, y: 170, name: B(`Klipkranse`, `Sandstone cliffs`), info: B(`Die steil heuwel was maklik om te verdedig en het mense bokant die res geplaas.`, `The steep hill was easy to defend and placed the rulers above everyone else.`) },
          { id: 'town', x: 72, y: 236, name: B(`Die dorp onder`, `The town below`), info: B(`Gewone mense het by die voet gewoon. Dit is die eerste dorp in Suider-Afrika.`, `Ordinary people lived at the foot. This is the first town in southern Africa.`) },
          { id: 'fields', x: 358, y: 246, name: B(`Lande en kraal`, `Fields and kraal`), info: B(`Sorghum, giers en beeste het die dorp gevoed.`, `Sorghum, millet and cattle fed the town.`) },
          { id: 'river', x: 200, y: 280, name: B(`Limpoporivier`, `Limpopo River`), info: B(`Water, vrugbare grond en 'n handelsroete.`, `Water, fertile soil and a trade route.`) },
        ],
      },
      text: B(
        `Omtrent 1220 het Mapungubwe die eerste staat in Suider-Afrika geword. Die koning het op die heuwel gewoon, in 'n paleis met klipmure, en was 'n heilige leier. Mense het geglo hy het 'n band met die voorouers en met die reën. Gewone mense het in 'n dorp aan die voet gewoon, die eerste dorp in Suider-Afrika. Daar was duidelike klasse: leiers bo, ander onder.\n\nTik op die diagram om die dele te sien.`,
        `Around 1220 Mapungubwe became the first state in southern Africa. The king lived on the hill, in a palace with stone walls, and was a sacred leader. People believed he had a link with the ancestors and the rain. Ordinary people lived in a town at the foot, the first town in southern Africa. There were clear classes: rulers above, others below.\n\nTap the diagram to see the parts.`,
      ),
    },
    {
      title: B(`Klasse en rykdom`, `Classes and wealth`),
      pic: 'gem-stone',
      text: B(
        `Hoe weet ons dat daar klasse was? Op die heuwel is leiers met goue krale, armbande en die goue renoster begrawe. In die dorp onder is gewone mense met baie minder voorwerpe begrawe. Die verskil wys dat die samelewing in klasse verdeel was.\n\nDie leiers het rykdom uit beeste, ivoor, goud en handel gekry. Mense het hulle gedien, en hulle het beskerming gegee. 'n Staat het dus 'n leier, 'n hoofstad en klasse. Plaaslike mense het die heuwel lank as 'n besonderse plek gerespekteer.`,
        `How do we know there were classes? On the hill leaders were buried with golden beads, bracelets and the golden rhino. In the town below, ordinary people were buried with far fewer objects. The difference shows that society was divided into classes.\n\nThe rulers got wealth from cattle, ivory, gold and trade. People served them, and they gave protection. A state therefore has a leader, a capital and classes. Local people had respected the hill for a long time as a special place.`,
      ),
    },
    {
      title: B(`Hoekom het dit verander?`, `Why did it change?`),
      pic: 'sun',
      text: B(
        `Omstreeks 1300 het Mapungubwe se mag afgeneem. Een rede is die klimaat: die lug het droër en kouer geword, en gewasse en weiding in die vallei het gesukkel. 'n Ander rede is handel: die roetes het na Groot Zimbabwe, verder noord, verskuif. Mense het weggetrek.\n\nMaar dit was nie die einde van die storie nie. Mense en hul gebruike het voortgegaan, ook in Groot Zimbabwe. Verandering en kontinuïteit is saam: iets verdwyn, iets bly. Vandag is Mapungubwe 'n Wêrelderfenisgebied (sedert 2003) en 'n nasionale park.`,
        `Around 1300 Mapungubwe's power faded. One reason is the climate: the air turned drier and cooler, and crops and grazing in the valley struggled. Another reason is trade: the routes shifted towards Great Zimbabwe, further north. People moved away.\n\nBut it was not the end of the story. People and their customs carried on, including at Great Zimbabwe. Change and continuity go together: something disappears, something stays. Today Mapungubwe is a World Heritage Site (since 2003) and a national park.`,
      ),
    },
  ],
  asks: [
    Q(1, `Watter was die eerste staat in Suider-Afrika?`, `Which was the first state in southern Africa?`, `Mapungubwe`, `Mapungubwe`, [`Soweto`, `Kimberley`, `Pietermaritzburg`], [`Soweto`, `Kimberley`, `Pietermaritzburg`], `Dit het omstreeks 1220 ontstaan.`, `It arose around 1220.`),
    Q(1, `In watter riviervallei lê Mapungubwe?`, `In which river valley does Mapungubwe lie?`, `Die Limpopo`, `The Limpopo`, [`Die Thukela`, `Die Vaal`, `Die Oranje`], [`The Thukela`, `The Vaal`, `The Orange`], `Die Limpopo vorm die noordgrens.`, `The Limpopo forms the northern border.`),
    Q(1, `Watter goue voorwerp is by Mapungubwe gevind?`, `Which golden object was found at Mapungubwe?`, `Die goue renoster`, `The golden rhino`, [`Die goue leeu`, `Die goue olifant`, `Die goue kroon`], [`The golden lion`, `The golden elephant`, `The golden crown`], `Dit is 'n simbool van koninklike mag.`, `It is a symbol of royal power.`),
    Q(1, `Wie het op die heuwel gewoon?`, `Who lived on top of the hill?`, `Die koning en sy naaste familie`, `The king and his close family`, [`Al die gewone mense van die dorp`, `Net die diere van die koning`, `Net die handelaars van die kus`], [`All the ordinary people of the town`, `Only the animals of the king`, `Only the traders from the coast`], `Die leiers het bo gewoon.`, `The rulers lived above.`),
    Q(2, `Wanneer was Mapungubwe op sy hoogtepunt?`, `When was Mapungubwe at its height?`, `Ongeveer 1220 tot 1300`, `About 1220 to 1300`, [`Ongeveer 1652 tot 1700`, `Ongeveer 1900 tot 1950`, `Ongeveer 100 tot 200`], [`About 1652 to 1700`, `About 1900 to 1950`, `About 100 to 200`], `Dit was in die Middeleeue.`, `It was in the Middle Ages.`),
    Q(2, `Watter twee nedersettings het voor Mapungubwe gekom?`, `Which two settlements came before Mapungubwe?`, `Schroda en K2`, `Schroda and K2`, [`Kimberley en Soweto`, `Durban en Kaapstad`, `Pretoria en Pilgrim's Rest`], [`Kimberley and Soweto`, `Durban and Cape Town`, `Pretoria and Pilgrim's Rest`], `Hulle het die weg voorberei.`, `They prepared the way.`),
    Q(2, `Waar het gewone mense by Mapungubwe gewoon?`, `Where did ordinary people live at Mapungubwe?`, `In die dorp by die voet van die heuwel`, `In the town at the hill's foot`, [`Bo-op die heuwel by die koning`, `In 'n kasteel van klip en hout`, `Op groot skepe wat in die rivier lê`], [`On top of the hill with the king`, `In a castle of stone and wood`, `On large ships lying in the river`], `Die dorp was onder.`, `The town lay below.`),
    Q(2, `Watter handelsgoed het van die kus af gekom?`, `Which trade goods came from the coast?`, `Glaskrale uit die Indiese Oseaan`, `Glass beads from the Indian Ocean`, [`Mielies uit die ooste van die land`, `Beeste uit die suide van die land`, `Yster uit die hoë berge in die ooste`], [`Maize from the east of the country`, `Cattle from the south of the country`, `Iron from the high mountains in the east`], `Hulle is in die Indiese Oseaan-handel verruil.`, `They were traded in the Indian Ocean trade.`),
    Q(2, `Watter gewasse is in die vallei gekweek?`, `Which crops were grown in the valley?`, `Sorghum en giers`, `Sorghum and millet`, [`Rys en tee`, `Koffie en kakao`, `Suikerriet en katoen`], [`Rice and tea`, `Coffee and cocoa`, `Sugarcane and cotton`], `Dit was gewasse wat in droë weer kon groei.`, `They were crops that could grow in dry weather.`),
    Q(2, `Wat is 'n staat?`, `What is a state?`, `'n Samelewing met 'n leier en klasse`, `A society with a leader and classes`, [`'n Klein gesin met net twee mense`, `'n Groot skip wat oor die see vaar`, `'n Boer se klein plaas met skape`], [`A small family with only two people`, `A big ship that sails across the sea`, `A farmer's small farm with sheep`], `Mapungubwe het dit gehad.`, `Mapungubwe had these.`),
    Q(3, `Hoekom was 'n steil heuwel 'n goeie plek vir 'n paleis?`, `Why was a steep hill a good place for a palace?`, `Dit was veilig en het mag gewys`, `It was safe and showed power`, [`Dit was reg langs die see geleë`, `Dit het die meeste reën gevang`, `Dit was die enigste plek met klip`], [`It was situated right beside the sea`, `It caught the most rain of all places`, `It was the only place that had stone`], `Die heuwel het mag gewys.`, `The hill showed power.`),
    Q(3, `Watter vonds wys dat daar klasse was?`, `Which finds show there were classes?`, `Ryk grafte wat op die heuwel gevind is`, `Rich graves found on the hill`, [`Presies dieselfde in elke graf`, `Geen grafte is ooit gevind nie`, `Net potskerwe en 'n paar bene`], [`Exactly the same in every grave`, `No graves were ever found at all`, `Only pot pieces and a few bones`], `Verskil in grafgawes wys verskil in status.`, `A difference in grave goods shows a difference in status.`),
    Q(3, `Hoekom was ivoor waardevol vir handel?`, `Why was ivory valuable for trade?`, `Mense ver weg het dit gewil`, `People far away wanted it`, [`Dit was net 'n nuttelose afval`, `Niemand het dit ooit gebruik nie`, `Dit was die enigste kos daar`], [`It was just a useless waste product`, `Nobody ever used it for anything`, `It was the only food they had there`], `Handel in skaars goedere maak ryk.`, `Trade in scarce goods makes people rich.`),
    Q(3, `K2 was groter as Schroda. Wat wys dit?`, `K2 was bigger than Schroda. What does this show?`, `Gemeenskappe het groter en ryker geword`, `Communities became larger and richer`, [`Mense het uit die vallei getrek`, `Die vallei was heeltemal leeg`, `Daar was geen handel meer nie`], [`People moved out of the valley`, `The valley was completely empty`, `There was no trade any more`], `Groei was die patroon van 900 tot 1300.`, `Growth was the pattern from 900 to 1300.`),
    Q(3, `Hoekom was beeste vir Mapungubwe se mense belangrik?`, `Why were cattle important to the people of Mapungubwe?`, `Hulle was kos en 'n teken van rykdom`, `They were food and a sign of wealth`, [`Hulle was net troeteldiere vir kinders`, `Hulle het glad geen waarde gehad nie`, `Hulle is nooit vir iets gebruik nie`], [`They were only pets for children`, `They had absolutely no value at all`, `They were never used for anything`], `Beeste het koninkryke gevoed en gebou.`, `Cattle fed and built kingdoms.`),
    Q(3, `Wat het omstreeks 1300 verander?`, `What changed around 1300?`, `Die klimaat het droër en kouer geword`, `The climate turned drier and colder`, [`Die vallei het onder water gekom`, `Die koning het na Europa gevaar`, `'n Groot oorlog het uitgebreek`], [`The valley went under the water`, `The king sailed away to Europe`, `A great war broke out in the valley`], `Albei het die staat verswak.`, `Both weakened the state.`),
    Q(4, `Watter volgorde is korrek, van vroegste tot laaste?`, `Which order is correct, from earliest to latest?`, `Schroda, K2, Mapungubwe, Groot Zimbabwe`, `Schroda, K2, Mapungubwe, Great Zimbabwe`, [`K2, Schroda, Groot Zimbabwe, Mapungubwe`, `Mapungubwe, K2, Schroda, Groot Zimbabwe`, `Groot Zimbabwe, Mapungubwe, K2, Schroda`], [`K2, Schroda, Great Zimbabwe, Mapungubwe`, `Mapungubwe, K2, Schroda, Great Zimbabwe`, `Great Zimbabwe, Mapungubwe, K2, Schroda`], `Dit volg die tydlyn.`, `It follows the timeline.`),
    Q(4, `By Schroda word ivoor-afval en glaskrale gevind. Wat dui dit aan?`, `At Schroda ivory waste and glass beads are found. What does this suggest?`, `Mense het met die kus gehandel`, `People traded with the coast`, [`Daar was glad geen handel nie`, `Die dorp was 'n groot skool`, `Hulle het net eie kos gekweek`], [`There was no trade at all`, `The town was a big school`, `They only grew their own food`], `Krale kom van ver oor die see.`, `Beads come from far across the sea.`),
    Q(4, `Hoekom is dit verkeerd om te sê almal het gesterf toe Mapungubwe verval het?`, `Why is it wrong to say that everyone died when Mapungubwe declined?`, `Gebruike en mense het voortgegaan`, `Customs and people carried on`, [`Niemand het ooit in die vallei gewoon nie`, `Die koning was eintlik 'n koningin`, `Die dorp het in die lug verdwyn`], [`Nobody ever lived in the valley at all`, `The king was really a queen`, `The town vanished into thin air`], `Dit is kontinuïteit: iets bly oor.`, `This is continuity: something remains.`),
    Q(4, `Wat is die beste beskrywing van die goue renoster?`, `What is the best description of the golden rhino?`, `'n Simbool van koninklike mag en rykdom`, `A symbol of royal power and wealth`, [`'n Speelding wat kinders gebruik het`, `'n Muntstuk wat uit Europa gekom het`, `'n Kos wat by 'n feesmaal gedien is`], [`A toy that children used to play with`, `A coin that came from Europe long ago`, `A food that was served at a feast`], `Dit is gemaak van dun goudfoelie oor hout.`, `It is made of thin gold foil over wood.`),
    Q(4, `Hoekom kan 'n droër klimaat 'n koninkryk van beeste en gewasse benadeel?`, `Why can a drier climate hurt a kingdom of cattle and crops?`, `Minder gras en water gee minder kos`, `Less grass and water gives less food`, [`Dit maak die rivier baie dieper`, `Dit gee ekstra reën vir die lande`, `Dit het geen uitwerking op mense nie`], [`It makes the river much deeper`, `It gives extra rain for the fields`, `It has no effect at all on people`], `Voedsel bepaal of 'n samelewing kan voortbestaan.`, `Food decides whether a society can carry on.`),
    Q(5, `K2 het ongeveer 220 jaar geduur (1000–1220) en Mapungubwe ongeveer 80 jaar (1220–1300). Hoeveel keer langer was K2?`, `K2 lasted about 220 years (1000–1220) and Mapungubwe about 80 years (1220–1300). About how many times longer was K2?`, `Ongeveer 3 keer`, `About 3 times`, [`Ongeveer 10 keer`, `Ongeveer 2 keer`, `Ongeveer 6 keer`], [`About 10 times`, `About 2 times`, `About 6 times`], `220 ÷ 80 = 2,75.`, `220 ÷ 80 = 2.75.`),
    Q(5, `Groot Zimbabwe het omstreeks 1100 begin en Mapungubwe was sterk van 1220 tot 1300. Vir hoeveel jaar het albei bestaan?`, `Great Zimbabwe began around 1100 and Mapungubwe was strong from 1220 to 1300. For how many years did both exist?`, `80 jaar`, `80 years`, [`120 jaar`, `200 jaar`, `1 jaar`], [`120 years`, `200 years`, `1 year`], `1300 − 1220 = 80.`, `1300 − 1220 = 80.`),
    Q(5, `Watter stelling verklaar die beste waarom Mapungubwe se mag afgeneem het?`, `Which statement best explains why Mapungubwe's power declined?`, `Klimaat het verander en handel het verskuif`, `Climate changed and trade shifted`, [`Die vallei het te vrugbaar geword`, `Mense het besluit om skool toe te gaan`, `Die koning het sy kroon verloor`], [`The valley became far too fertile`, `The people decided to go off to school`, `The king lost his royal crown`], `Verskeie oorsake kan saamwerk.`, `Several causes can work together.`),
  ],
};

// ───────────── Mapungubwe: trade and legacy ─────────────
const mapWorld: Unit = {
  id: 'sa-mapungubwe-world',
  title: B(`Mapungubwe 2: handel, goud en 'n verbinde wêreld`, `Mapungubwe 2: trade, gold and a connected world`),
  blurb: B(`Hoe het goud en ivoor uit die Limpopovallei by Asië uitgekom?`, `How did gold and ivory from the Limpopo valley reach Asia?`),
  pic: 'gem-stone',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 1, subject: 'Social Sciences', topic: 'Mapungubwe: trade across Africa and the Indian Ocean (globalisation), trade goods, journeys on foot' },
    { grade: 6, term: 1, subject: 'Social Sciences', topic: 'Mapungubwe: golden rhino and gold objects, World Heritage Site, Order of Mapungubwe; change and continuity in East Coast trade' },
  ],
  pages: [
    {
      title: B(`Wat is verhandel?`, `What was traded?`),
      pic: 'coin',
      text: B(
        `Mapungubwe se leiers het ryk geword deur handel. Hulle het goud, ivoor en koper verkoop. Van die kus af het hulle glaskrale, lap en ander goedere gekry. Die krale is in Asië gemaak en het oor die Indiese Oseaan gekom.\n\nGoud en ivoor was skaars en gesog in ver lande, daarom het handelaars baie vir hulle betaal. Wie die handel beheer het, het mag gekry. Die verskillende dorpe langs die roete het ook handel gedryf en baie mense het so 'n bestaan gemaak.`,
        `Mapungubwe's rulers became rich through trade. They sold gold, ivory and copper. From the coast they got glass beads, cloth and other goods. The beads were made in Asia and crossed the Indian Ocean.\n\nGold and ivory were scarce and wanted in faraway lands, so traders paid a lot for them. Whoever controlled the trade gained power. The villages along the route also traded, and many people made a living this way.`,
      ),
    },
    {
      title: B(`Die lang pad na die see`, `The long road to the sea`),
      pic: 'hiking-boot',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#cfe8f7"/>` +
          `<polygon points="0,0 330,0 322,60 330,120 340,160 318,200 300,300 0,300" fill="#efe5c8" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>` +
          `<path d="M150 150 Q210 160 270 150 Q310 148 336 152" fill="none" stroke="#4a90c9" stroke-width="3.5"/>` +
          `<path d="M150 150 Q210 140 270 128 Q310 122 334 150" fill="none" stroke="#8a2b2b" stroke-width="3" stroke-dasharray="6 5"/>` +
          `<path d="M345 150 Q370 100 392 60" fill="none" stroke="#8a2b2b" stroke-width="3" stroke-dasharray="6 5"/><polygon points="392,60 382,66 386,74" fill="#8a2b2b"/>` +
          `<polygon points="150,70 158,58 172,58 180,70 172,84 158,84" fill="#c9b79c" stroke="#333" stroke-width="2"/>` +
          `<circle cx="150" cy="150" r="7" fill="#f2c230" stroke="#333" stroke-width="2"/>` +
          `<circle cx="336" cy="152" r="6" fill="#fff" stroke="#333" stroke-width="2"/>`,
        parts: [
          { id: 'map', x: 150, y: 150, name: B(`Mapungubwe`, `Mapungubwe`), info: B(`Die koning se hoofstad aan die Limpopo. Goud en ivoor het hier begin hul reis.`, `The king's capital on the Limpopo. Gold and ivory began their journey here.`) },
          { id: 'limpopo', x: 240, y: 156, name: B(`Limpoporivier`, `Limpopo River`), info: B(`Die rivier het handelaars gehelp om die pad na die kus te vind.`, `The river helped traders to find the way to the coast.`) },
          { id: 'route', x: 270, y: 129, name: B(`Handelsroete`, `Trade route`), info: B(`Mense het honderde kilometers te voet gestap, met draers wat goedere dra.`, `People walked hundreds of kilometres on foot, with porters carrying goods.`) },
          { id: 'gz', x: 165, y: 70, name: B(`Groot Zimbabwe`, `Great Zimbabwe`), info: B(`Later het dit die belangrikste handelsentrum geword.`, `Later it became the most important trading centre.`) },
          { id: 'port', x: 336, y: 152, name: B(`Hawe aan die ooskus`, `Port on the east coast`), info: B(`Hier is goedere op skepe gelaai, soos by Chibuene en Sofala in Mosambiek.`, `Goods were loaded onto ships here, as at Chibuene and Sofala in Mozambique.`) },
          { id: 'sea', x: 380, y: 78, name: B(`Indiese Oseaan-roetes`, `Indian Ocean routes`), info: B(`Skepe het goud en ivoor na Arabië, Indië en China gebring.`, `Ships carried gold and ivory to Arabia, India and China.`) },
        ],
      },
      text: B(
        `Van Mapungubwe tot by die kus was dit honderde kilometers. Handelaars en draers het te voet gestap, want daar was nog nie perde of wiele soos later nie. Die reis was gevaarlik: hitte en dors, riviere wat vol was, wilde diere en siektes. Gidse het die pad geken. Hulle het riviere en bekende bome en heuwels gevolg.\n\nOp die kus het skepe die goedere oor die Indiese Oseaan gevaar, na Arabië, Indië en China.`,
        `From Mapungubwe to the coast was hundreds of kilometres. Traders and porters walked on foot, because there were no horses or wheels as later. The journey was dangerous: heat and thirst, rivers in flood, wild animals and illness. Guides knew the way. They followed rivers and well-known trees and hills.\n\nAt the coast ships carried the goods across the Indian Ocean, to Arabia, India and China.`,
      ),
    },
    {
      title: B(`Goud en wat dit beteken`, `Gold and what it meant`),
      pic: 'rhinoceros',
      text: B(
        `In 1933 is die goue renoster op die koninklike grafte op die heuwel gevind. Dit is van dun goudfoelie wat om gesnyde hout gevou is. Daar is ook 'n goue septer en 'n goue bak gevind.\n\nGoud was nie geld nie. Dit was 'n teken van aansien en mag. Die renoster is sterk en gevaarlik, en die koning het dalk daardeur sy krag gewys. Goudsmede het die goud tot dun velle gehamer, sodat 'n bietjie goud ver strek. Hierdie voorwerpe vertel ons hoe die koning en sy mense die wêreld gesien het.`,
        `In 1933 the golden rhino was found on the royal graves on the hill. It is made of thin gold foil wrapped around carved wood. A golden sceptre and a golden bowl were also found.\n\nGold was not money. It was a sign of status and power. The rhino is strong and dangerous, and the king may have shown his strength through it. Goldsmiths hammered the gold into thin sheets, so that a little gold goes a long way. These objects tell us how the king and his people saw the world.`,
      ),
    },
    {
      title: B(`'n Verbinde wêreld`, `A connected world`),
      pic: 'globe-showing-europe-africa',
      text: B(
        `Dit lyk asof Afrika afgesonder was, maar Mapungubwe was al deel van 'n wêreldwye netwerk. Krale uit Asië het in die Limpopovallei beland, en Afrika se ivoor en goud het in Asië beland. Mense praat vandag van globalisering: lande en mense wat deur handel verbind is. Dit het nie in ons eeu begin nie.\n\nDit gebeur terwyl Marco Polo in dieselfde eeu deur Asië gereis het. Lank voor Europese skepe om die Kaap gevaar het, het Afrikane reeds met Asië handel gedryf.`,
        `It may look as if Africa was cut off, but Mapungubwe was already part of a worldwide network. Beads from Asia ended up in the Limpopo valley, and Africa's ivory and gold ended up in Asia. People today speak of globalisation: countries and people linked by trade. It did not begin in our century.\n\nThis happened while Marco Polo was travelling through Asia in the same century. Long before European ships sailed around the Cape, Africans were already trading with Asia.`,
      ),
    },
    {
      title: B(`Mapungubwe vandag`, `Mapungubwe today`),
      pic: 'trophy',
      text: B(
        `Die Mapungubwe-kultuurlandskap is sedert 2003 'n Wêrelderfenisgebied. Daar is 'n nasionale park en die heuwel word beskerm. Die goue voorwerpe word in Pretoria bewaar, in die Universiteit van Pretoria se Mapungubwe-museum.\n\nSuid-Afrika se hoogste toekenning vir prestasie is die Orde van Mapungubwe, wat in 2002 ingestel is. Dit gebruik die goue renoster as simbool. So herinner die land aan sy ryk, lang geskiedenis. Dit is ook 'n voorbeeld van kontinuïteit: 'n simbool uit die verlede leef voort in die hede.`,
        `The Mapungubwe Cultural Landscape has been a World Heritage Site since 2003. There is a national park and the hill is protected. The golden objects are kept in Pretoria, in the University of Pretoria's Mapungubwe Museum.\n\nSouth Africa's highest award for achievement is the Order of Mapungubwe, created in 2002. It uses the golden rhino as a symbol. In this way the country remembers its rich, long history. It is also an example of continuity: a symbol from the past lives on in the present.`,
      ),
    },
  ],
  asks: [
    Q(1, `Watter dier se goue model is by Mapungubwe gevind?`, `Which animal's golden model was found at Mapungubwe?`, `'n Renoster uit die veld`, `A rhinoceros from the bush`, [`'n Leeu met 'n groot maanhaar`, `'n Olifant met groot tande`, `'n Kameelperd met 'n lang nek`], [`A lion with a big mane`, `An elephant with big tusks`, `A giraffe with a long neck`], `Dit is die bekende goue renoster.`, `It is the famous golden rhino.`),
    Q(1, `Watter twee goedere het Mapungubwe uitgevoer?`, `Which two goods did Mapungubwe export?`, `Goud en ivoor`, `Gold and ivory`, [`Mielies en rys`, `Tee en koffie`, `Papier en glas`], [`Maize and rice`, `Tea and coffee`, `Paper and glass`], `Goud en ivoor was waardevol.`, `Gold and ivory were valuable.`),
    Q(1, `Hoe het handelaars meestal gereis?`, `How did traders mostly travel?`, `Te voet`, `On foot`, [`Per trein`, `Met vliegtuie`, `Met motors`], [`By train`, `By aeroplane`, `By car`], `Daar was nog geen perde of wiele vir lang afstande nie.`, `There were no horses or wheels for long distances yet.`),
    Q(1, `Oor watter oseaan is goedere verhandel?`, `Across which ocean were goods traded?`, `Die Indiese Oseaan`, `The Indian Ocean`, [`Die Atlantiese Oseaan`, `Die Stille Oseaan`, `Die Noordpoolsee`], [`The Atlantic Ocean`, `The Pacific Ocean`, `The Arctic Ocean`], `Die Indiese Oseaan het Afrika en Asië verbind.`, `The Indian Ocean linked Africa and Asia.`),
    Q(2, `Wat het Mapungubwe se handelaars van die kus af gekry?`, `What did Mapungubwe's traders get from the coast?`, `Glaskrale en lap`, `Glass beads and cloth`, [`Trekkers en vrugte uit Europa`, `Boeke en penne uit Asië`, `Horlosies en selfone uit Japan`], [`Tractors and fruit from Europe`, `Books and pens from Asia`, `Clocks and cell phones from Japan`], `Die krale is in Asië gemaak.`, `The beads were made in Asia.`),
    Q(2, `Wat het met die goedere by die kus gebeur?`, `What happened to the goods at the coast?`, `Skepe het hulle oor die see gebring`, `Ships carried them over the sea`, [`Hulle is in die see gegooi`, `Hulle is op die strand begrawe`, `Hulle is in 'n groot vuur verbrand`], [`They were thrown into the open sea`, `They were buried on the beach`, `They were burned in a big fire`], `Die kus was waar die seehandel begin het.`, `The coast was where the sea trade began.`),
    Q(2, `Lê Groot Zimbabwe noord of suid van die Limpopo?`, `Does Great Zimbabwe lie north or south of the Limpopo?`, `Noord`, `North`, [`Suid`, `Op die rivier`, `In die see`], [`South`, `On the river`, `In the sea`], `Dit lê in die huidige Zimbabwe.`, `It lies in present-day Zimbabwe.`),
    Q(2, `In watter stad word die goue renoster bewaar?`, `In which city is the golden rhino kept?`, `Pretoria`, `Pretoria`, [`Kaapstad`, `Durban`, `Kimberley`], [`Cape Town`, `Durban`, `Kimberley`], `Dit is in die Universiteit van Pretoria se museum.`, `It is in the University of Pretoria's museum.`),
    Q(2, `Watter toekenning dra Mapungubwe se naam?`, `Which award carries Mapungubwe's name?`, `Die Orde van Mapungubwe`, `The Order of Mapungubwe`, [`Die Orde van die Springbok`, `Die Orde van Tafelberg`, `Die Orde van die Krugerwildtuin`], [`The Order of the Springbok`, `The Order of Table Mountain`, `The Order of the Kruger Park`], `Dit is Suid-Afrika se hoogste toekenning vir prestasie.`, `It is South Africa's highest award for achievement.`),
    Q(2, `Sedert watter jaar is Mapungubwe 'n Wêrelderfenisgebied?`, `Since which year has Mapungubwe been a World Heritage Site?`, `2003`, `2003`, [`1903`, `1803`, `1653`], [`1903`, `1803`, `1653`], `Dit is in 2003 aangewys.`, `It was named in 2003.`),
    Q(3, `Waarom het handelaars in groepe gereis?`, `Why did traders travel in groups?`, `Dit was veiliger en meer hande het gehelp`, `It was safer and more hands helped`, [`Hulle het nie van alleen reis gehou nie`, `Dit was 'n wet van die koning self`, `Daar was net een pad vir almal`], [`They did not like travelling alone`, `It was a law of the king himself`, `There was only one road for everyone`], `Sekuriteit en vrag was die redes.`, `Safety and loads were the reasons.`),
    Q(3, `Watter gevaar het reisigers te voet in die vallei gehad?`, `Which danger did travellers on foot face in the valley?`, `Hitte, dors en vol riviere`, `Heat, thirst and full rivers`, [`Verkeersopeenhopings op die pad`, `Sneeustorms in die vallei`, `Seerowers op die Limpoporivier`], [`Traffic jams on the road`, `Snowstorms in the valley`, `Pirates on the Limpopo River`], `Dit was 'n warm, droë vallei.`, `It was a hot, dry valley.`),
    Q(3, `Hoe kon gidse die pad vind?`, `How could guides find the way?`, `Met riviere en heuwels as merkers`, `With rivers and hills as markers`, [`Deur 'n GPS-toestel te gebruik`, `Deur 'n gedrukte kaart te volg`, `Deur 'n kompas met batterye te hê`], [`By using a GPS device`, `By following a printed map`, `By having a compass with batteries`], `Hulle het die omgewing van binne geken.`, `They knew the landscape from the inside.`),
    Q(3, `Hoekom was 'n renoster 'n goeie simbool vir 'n koning?`, `Why was a rhinoceros a good symbol for a king?`, `Dit is sterk en gevaarlik`, `It is strong and dangerous`, [`Dit is klein en maklik om te vang`, `Dit is bang vir mense`, `Dit eet net gras`], [`It is small and easy to catch`, `It is afraid of people`, `It only eats grass`], `Die renoster het krag verteenwoordig.`, `The rhino represented strength.`),
    Q(3, `Hoekom het goudsmede goud tot dun velle gehamer?`, `Why did goldsmiths hammer gold into thin sheets?`, `Goud is skaars en strek ver`, `Gold is scarce and goes far`, [`Dun goud is baie swaarder`, `Dik goud smelt in die son`, `Hulle het geen ander gereedskap gehad nie`], [`Thin gold is very much heavier`, `Thick gold melts in the sun`, `They had no other tools to use`], `Dun foelie het baie goud gespaar.`, `Thin foil saved a lot of gold.`),
    Q(3, `Wat is 'n handelsnetwerk?`, `What is a trade network?`, `Baie plekke wat deur roetes verbind is`, `Many places linked by routes`, [`'n Visnet vir groot riviere`, `'n Pad sonder enige reisigers`, `'n Klein winkel in 'n dorp`], [`A fishing net for big rivers`, `A road without any travellers`, `A small shop in a town`], `Dit is 'n stelsel van roetes en kopers.`, `It is a system of routes and buyers.`),
    Q(4, `Krale wat in Indië gemaak is, word in die Limpopovallei gevind. Wat wys dit?`, `Beads made in India are found in the Limpopo valley. What does this show?`, `Handel het die vallei met Asië verbind`, `Trade linked the valley with Asia`, [`Indiërs het die hele vallei gebou`, `Die krale het self daar aangestap`, `Daar was glad geen handel nie`], [`Indians built the whole valley`, `The beads walked there by themselves`, `There was no trade at all`], `Die krale het ver gereis.`, `The beads travelled far.`),
    Q(4, `Hoekom het die lang reis te voet die goedere duurder gemaak?`, `Why did the long journey on foot make the goods more expensive?`, `Dit het baie tyd en moeite gekos`, `It took a lot of time and effort`, [`Die goedere was heeltemal gratis`, `Draers is nooit vir hul werk betaal nie`, `Die roete was baie kort en maklik`], [`The goods were completely free`, `Porters were never paid for their work`, `The route was very short and easy`], `Afstand en moeite voeg by die prys.`, `Distance and effort add to the price.`),
    Q(4, `Hoe wys Mapungubwe verandering en kontinuïteit in handel met die kus?`, `How does Mapungubwe show change and continuity in trade with the coast?`, `Handel was daar al, maar nou groter`, `Trade was there, but now bigger`, [`Daar was nooit enige handel nie`, `Handel het gestop toe dit begin het`, `Dit was altyd presies dieselfde`], [`There was never any trade at all`, `Trade stopped when Mapungubwe began`, `It was always exactly the same`], `Iets bly dieselfde, iets verander.`, `Something stays, something changes.`),
    Q(4, `Waarom is dit belangrik dat die heuwel beskerm word?`, `Why is it important that the hill is protected?`, `'n Spesiale plek vol bewyse`, `A special place full of proof`, [`Dit is 'n goeie plek vir winkels`, `Daar is niks van waarde daar nie`, `Dit is net 'n gewone groot klip`], [`It is a good place to build shops`, `There is nothing of value there`, `It is only an ordinary big stone`], `Erfenis vertel ons wie ons was.`, `Heritage tells us who we were.`),
    Q(4, `Wat sê die Orde van Mapungubwe oor hoe ons die verlede onthou?`, `What does the Order of Mapungubwe say about how we remember the past?`, `Dit eer prestasie met 'n eie simbool`, `It honours achievement with its own symbol`, [`Die verlede is al lank vergeet`, `Niemand weet meer van Mapungubwe nie`, `Dit is 'n toekenning wat Europa gee`], [`The past has been forgotten for ages`, `Nobody knows about Mapungubwe any more`, `It is an award that Europe gives out`], `Dit is kontinuïteit.`, `This is continuity.`),
    Q(5, `'n Handelsgroep stap 25 km per dag oor 650 km. Hoeveel dae neem die reis?`, `A trading party walks 25 km a day over 650 km. How many days does the journey take?`, `26 dae`, `26 days`, [`13 dae`, `65 dae`, `20 dae`], [`13 days`, `65 days`, `20 days`], `650 ÷ 25 = 26.`, `650 ÷ 25 = 26.`),
    Q(5, `'n Draer dra ongeveer 25 kg, en 'n seilskip ongeveer 25 000 kg. Hoeveel draers is nodig vir dieselfde vrag?`, `A porter carries about 25 kg and a sailing ship about 25 000 kg. How many porters are needed for the same load?`, `1 000`, `1 000`, [`100`, `10 000`, `10`], [`100`, `10 000`, `10`], `25 000 ÷ 25 = 1 000. Skepe is vir groot vrag baie beter.`, `25 000 ÷ 25 = 1 000. Ships are far better for big loads.`),
    Q(5, `Watter stelling wys dat die wêreld omstreeks 1250 reeds verbind was?`, `Which statement shows that the world was already connected around 1250?`, `Krale uit Asië hier, ivoor uit Afrika daar`, `Asian beads here, African ivory there`, [`Elke land was heeltemal afgesny van ander`, `Daar was nog net een kontinent op aarde`, `Niemand het ooit oor die see gereis nie`], [`Every country was completely cut off from others`, `There was only one continent on earth`, `Nobody ever travelled over the sea`], `Handel het kontinente verbind lank voor Europese skepe.`, `Trade linked continents long before European ships.`),
  ],
};
export const UNITS_SA32: Unit[] = [san, khoikhoi, chiefdom, mapRise, mapWorld];
