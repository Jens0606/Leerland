// South Africa course, coverage round: farming regions, place names, landscape features, river systems, land and people.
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

/** The outline of South Africa on the 400 × 300 canvas (schematic, the same as in sa-1). */
const SA_OUTLINE =
  '30,157 38,178 48,200 56,218 62,236 66,250 69,261 71,268 86,274 102,276 125,271 145,265 180,262 217,261 240,254 264,242 285,229 300,215 318,198 328,183 340,168 350,155 360,140 367,125 358,114 350,104 348,98 348,80 342,58 336,40 334,38 294,34 270,45 250,58 246,64 240,80 237,99 205,103 170,100 140,94 116,90 102,86 102,120 102,150 90,148 75,152 55,150 40,155';
const sea = `<rect x="0" y="0" width="400" height="300" fill="#cfe8f7"/>`;
const land = (fill = '#f2ecd8') => `<polygon points="${SA_OUTLINE}" fill="${fill}" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`;

// ───────────── Farming regions ─────────────
const farming: Unit = {
  id: 'sa-farming-regions',
  title: B(`Boerdery in Suid-Afrika: wat groei waar?`, `Farming in South Africa: what grows where?`),
  blurb: B(`Mielies, koring, sitrus, skape en meer: kyk waar ons kos vandaan kom.`, `Maize, wheat, citrus, sheep and more: see where our food comes from.`),
  pic: 'tractor',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Social Sciences', topic: 'Food and farming in South Africa' },
    { grade: 4, term: 3, subject: 'Social Sciences', topic: 'Types of farming: subsistence and commercial' },
    { grade: 4, term: 3, subject: 'Social Sciences', topic: 'Crop and livestock farming; fruit and livestock case studies' },
  ],
  pages: [
    {
      title: B(`Twee soorte boerdery`, `Two kinds of farming`),
      pic: 'farmer',
      text: B(
        `Boere verbou gewasse en hou diere aan om kos te kry. Gewasse is plante wat ons kweek, soos mielies en groente. Vee is die diere op 'n plaas.\n\nOp 'n bestaansplaas kweek 'n gesin kos hoofsaaklik vir hulleself: mielies, pampoen, boontjies en 'n paar hoenders of bokke. Op 'n kommersiële plaas kweek die boer kos om te verkoop, aan winkels, fabrieke en soms ander lande. Kommersiële plase is gewoonlik groter en gebruik trekkers, kunsmis en besproeiing.`,
        `Farmers grow crops and keep animals to get food. Crops are plants that we grow, such as maize and vegetables. Livestock are the animals on a farm.\n\nOn a subsistence farm a family grows food mainly for itself: maize, pumpkins, beans and a few chickens or goats. On a commercial farm the farmer grows food to sell, to shops, factories and sometimes other countries. Commercial farms are usually bigger and use tractors, fertiliser and irrigation.`,
      ),
      fun: B(`Een hektaar is 10 000 vierkante meter. 'n Groot kommersiële koringplaas kan honderde hektaar groot wees.`, `One hectare is 10 000 square metres. A big commercial wheat farm can cover hundreds of hectares.`),
    },
    {
      title: B(`Gewasse op die kaart`, `Crops on the map`),
      pic: 'ear-of-corn',
      diagram: {
        svg:
          sea + land('#f4efdc') +
          `<ellipse cx="225" cy="120" rx="42" ry="24" fill="#f6dc6a" fill-opacity="0.9" stroke="#333" stroke-width="1.5"/>` +
          `<ellipse cx="84" cy="232" rx="20" ry="14" fill="#d9b36a" stroke="#333" stroke-width="1.5"/>` +
          `<ellipse cx="102" cy="256" rx="16" ry="9" fill="#c9a2e0" stroke="#333" stroke-width="1.5"/>` +
          `<ellipse cx="335" cy="170" rx="9" ry="22" fill="#8fd16f" stroke="#333" stroke-width="1.5" transform="rotate(25 335 170)"/>` +
          `<ellipse cx="322" cy="92" rx="13" ry="10" fill="#8fd16f" stroke="#333" stroke-width="1.5"/>` +
          `<ellipse cx="280" cy="62" rx="22" ry="13" fill="#ffb347" stroke="#333" stroke-width="1.5"/>` +
          `<ellipse cx="205" cy="246" rx="16" ry="9" fill="#ffb347" stroke="#333" stroke-width="1.5"/>` ,
        parts: [
          { id: 'maize', x: 225, y: 120, name: B(`Mielies`, `Maize`), info: B(`Ons belangrikste landbougewas. Dit groei op die somerreën van die Hoëveld: veral in die Vrystaat, Noordwes en Mpumalanga.`, `Our most important field crop. It grows on the Highveld's summer rain: mainly in the Free State, North West and Mpumalanga.`) },
          { id: 'wheat', x: 84, y: 232, name: B(`Koring (Wes-Kaap)`, `Wheat (Western Cape)`), info: B(`Die Swartland kry winterreën en is 'n groot koringstreek. Koring groei ook in die Vrystaat.`, `The Swartland gets winter rain and is a big wheat region. Wheat also grows in the Free State.`) },
          { id: 'vine', x: 102, y: 256, name: B(`Druiwe en appels`, `Grapes and apples`), info: B(`Wyn- en tafeldruiwe, appels en pere groei in die Wes-Kaap, waar die winters koel en die somers sonnig is.`, `Wine and table grapes, apples and pears grow in the Western Cape, where winters are cool and summers sunny.`) },
          { id: 'cane', x: 335, y: 170, name: B(`Suikerriet (KZN-kus)`, `Sugarcane (KZN coast)`), info: B(`Suikerriet hou van warm, nat weer: die KwaZulu-Natal-kus.`, `Sugarcane likes warm, wet weather: the KwaZulu-Natal coast.`) },
          { id: 'cane2', x: 322, y: 92, name: B(`Suikerriet (Laeveld)`, `Sugarcane (Lowveld)`), info: B(`Ook die warm Laeveld van Mpumalanga het suikerrietplase, met besproeiing.`, `The warm Lowveld of Mpumalanga also has sugarcane farms, with irrigation.`) },
          { id: 'citrus1', x: 280, y: 62, name: B(`Sitrus (Limpopo)`, `Citrus (Limpopo)`), info: B(`Lemoene en nawels groei in die warm noorde, waar daar min ryp is.`, `Oranges grow in the warm north, where there is little frost.`) },
          { id: 'citrus2', x: 205, y: 246, name: B(`Sitrus (Oos-Kaap)`, `Citrus (Eastern Cape)`), info: B(`Die Sondagsrivier-vallei besproei groot lemoenboorde.`, `The Sundays River Valley irrigates large orange orchards.`) },
        ],
      },
      text: B(
        `Verskillende gewasse het verskillende reën en warmte nodig, so elke streek kweek wat daarby pas. Mielies, ons belangrikste landbougewas, groei op die Hoëveld se somerreën, veral in die Vrystaat, Noordwes en Mpumalanga. Koring groei op die Wes-Kaap se winterreën en ook in die Vrystaat. Suikerriet hou van die warm, nat KwaZulu-Natal-kus en die Laeveld van Mpumalanga.\n\nTik op die kaart om te sien waar elke gewas groei.`,
        `Different crops need different rain and warmth, so each region grows what suits it. Maize, our most important field crop, grows on the Highveld's summer rain, mainly in the Free State, North West and Mpumalanga. Wheat grows on the Western Cape's winter rain and also in the Free State. Sugarcane likes the warm, wet KwaZulu-Natal coast and the Lowveld of Mpumalanga.\n\nTap the map to see where each crop grows.`,
      ),
    },
    {
      title: B(`Vrugteboerdery: 'n gevallestudie`, `Fruit farming: a case study`),
      pic: 'tangerine',
      text: B(
        `Suid-Afrika kweek vrugte vir eie gebruik en vir uitvoer. Sitrusvrugte (lemoene, suurlemoene, pomelo's) het warm weer en min ryp nodig. Hulle word in Limpopo, Mpumalanga, die Oos-Kaap en die Wes-Kaap gekweek, met besproeiing. Appels, pere en druiwe doen goed waar die winters koel en die somers sonnig is: in die Wes-Kaap.\n\nVrugteplase gee werk aan baie plukkers en pakkers. Die vrugte gaan in koelkamers en skepe na ver markte.`,
        `South Africa grows fruit for itself and for export. Citrus fruits (oranges, lemons, grapefruit) need warm weather and little frost. They grow in Limpopo, Mpumalanga, the Eastern Cape and the Western Cape, with irrigation. Apples, pears and grapes do well where winters are cool and summers sunny: in the Western Cape.\n\nFruit farms give work to many pickers and packers. The fruit travels in cold stores and ships to faraway markets.`,
      ),
      fun: B(`Rooibos-tee groei van nature net in 'n klein streek van die wêreld: die Sederberge in die Wes-Kaap.`, `Rooibos tea grows naturally in only one small region of the world: the Cederberg in the Western Cape.`),
    },
    {
      title: B(`Vee: grootvee, kleinvee en pluimvee`, `Livestock: large stock, small stock and poultry`),
      pic: 'cow',
      text: B(
        `Grootvee is beeste, wat vir vleis (beesvleis) en melk aangehou word. Kleinvee is skape en bokke, vir vleis, wol en mohair. Pluimvee is hoenders, eende en kalkoene, vir vleis en eiers.\n\nIn droë gebiede soos die Karoo is daar min gras en struike. Daarom gebruik boere groot plase vir skape en bokke. Beeste wei in die nattiger ooste en op die grasvelde. 'n Goeie boer gee sy diere skaduwee, skoon water, genoeg kos en 'n veearts se sorg wanneer hulle siek is.`,
        `Large stock are cattle, kept for meat (beef) and milk. Small stock are sheep and goats, kept for meat, wool and mohair. Poultry are chickens, ducks and turkeys, kept for meat and eggs.\n\nIn dry areas such as the Karoo there is little grass and few shrubs. That is why farmers use big farms for sheep and goats. Cattle graze in the wetter east and on the grasslands. A good farmer gives animals shade, clean water, enough food and a vet's care when they are ill.`,
      ),
    },
    {
      title: B(`Kos in die stad`, `Food grown in town`),
      pic: 'seedling',
      text: B(
        `Nie alle boerdery is op die platteland nie. Baie gesinne in dorpe en stede kweek groente in klein tuine, in ou bande en emmers, en by skole. Markttuine aan die rand van 'n stad bring vars groente vinnig na winkels. Hoenderplase is ook dikwels naby groot stede.\n\nOm kos in die stad te kweek gee vars kos, spaar geld en leer kinders van plante. Mens moet net water mooi gebruik.`,
        `Not all farming is in the countryside. Many families in towns and cities grow vegetables in small gardens, in old tyres and buckets, and at schools. Market gardens on the edge of a city bring fresh vegetables quickly to the shops. Chicken farms are also often near big cities.\n\nGrowing food in town gives fresh food, saves money and teaches children about plants. We just have to use water wisely.`,
      ),
    },
  ],
  asks: [
    Q(1, `Boerdery waar 'n gesin hoofsaaklik kos vir hulleself kweek, heet...`, `Farming where a family mainly grows food for itself is called...`, `bestaansboerdery`, `subsistence farming`, [`kommersiële boerdery`, `uitvoerboerdery`, `fabrieksboerdery`], [`commercial farming`, `export farming`, `factory farming`], `Bestaansboere kweek kos om self te eet.`, `Subsistence farmers grow food to eat themselves.`, 'farmer'),
    Q(1, `Watter gewas is Suid-Afrika se belangrikste landbougewas?`, `Which crop is South Africa's most important field crop?`, `Mielies`, `Maize`, [`Rys`, `Koffie`, `Ananas`], [`Rice`, `Coffee`, `Pineapples`], `Mielies groei op groot dele van die Hoëveld.`, `Maize grows over large parts of the Highveld.`, 'ear-of-corn'),
    Q(1, `Waar word suikerriet hoofsaaklik gekweek?`, `Where is sugarcane mainly grown?`, `Aan die warm, nat KwaZulu-Natal-kus`, `On the warm, wet KwaZulu-Natal coast`, [`In die droë, warm Karoo, ver van die see`, `Op die koue, winderige Drakensberg-pieke`, `In die Richtersveld-woestyn in die noordweste`], [`In the dry, hot Karoo, far from the sea`, `On the cold, windy Drakensberg peaks`, `In the Richtersveld desert in the north-west`], `Suikerriet het warm, nat weer nodig.`, `Sugarcane needs warm, wet weather.`),
    Q(1, `Watter diere is kleinvee?`, `Which animals are small stock?`, `Skape en bokke`, `Sheep and goats`, [`Beeste en perde`, `Hoenders en eende`, `Beeste en donkies`], [`Cattle and horses`, `Chickens and ducks`, `Cattle and donkeys`], `Kleinvee is skape en bokke; hoenders en eende is pluimvee.`, `Small stock are sheep and goats; chickens and ducks are poultry.`, 'goat'),
    Q(2, `Waar groei rooibos van nature?`, `Where does rooibos grow naturally?`, `In die Sederberge in die Wes-Kaap`, `In the Cederberg in the Western Cape`, [`In die Laeveld van Mpumalanga naby Kruger`, `Aan die KwaZulu-Natal-kus naby Durban`, `In die Vrystaat se mielielande`], [`In the Lowveld of Mpumalanga near Kruger`, `On the KwaZulu-Natal coast near Durban`, `In the Free State's maize fields`], `Rooibos groei net in 'n klein streek van die Wes-Kaap.`, `Rooibos grows only in one small region of the Western Cape.`),
    Q(2, `Wat is 'n kommersiële plaas?`, `What is a commercial farm?`, `'n Plaas wat kos kweek om te verkoop`, `A farm that grows food to sell`, [`'n Plaas waar net een gesin se kos groei`, `'n Plaas wat net blomme kweek`, `'n Plaas sonder trekkers of masjiene`], [`A farm where only one family's food grows`, `A farm that grows only flowers`, `A farm without tractors or machines`], `Kommersiële plase verkoop hul oeste aan winkels en fabrieke.`, `Commercial farms sell their harvest to shops and factories.`),
    Q(2, `Wat is pluimvee?`, `What is poultry?`, `Hoenders, eende en kalkoene`, `Chickens, ducks and turkeys`, [`Skape, bokke en varke op plase`, `Beeste en perde vir ry en trek`, `Al die wilde voëls van die veld`], [`Sheep, goats and pigs on farms`, `Cattle and horses kept for riding`, `All the wild birds of the veld`], `Pluimvee is voëls wat vir vleis en eiers aangehou word.`, `Poultry are birds kept for meat and eggs.`, 'chicken'),
    Q(2, `Watter gewas groei op die Wes-Kaap se winterreën en word tot meel gemaal?`, `Which crop grows on the Western Cape's winter rain and is milled into flour?`, `Koring`, `Wheat`, [`Suikerriet`, `Sitrus`, `Rooibos`], [`Sugarcane`, `Citrus`, `Rooibos`], `Die Swartland is 'n groot koringstreek.`, `The Swartland is a big wheat region.`),
    Q(2, `Watter diere gee wol?`, `Which animals give wool?`, `Skape`, `Sheep`, [`Beeste`, `Volstruise`, `Varke`], [`Cattle`, `Ostriches`, `Pigs`], `Skape word in die Karoo en Oos-Kaap vir wol aangehou.`, `Sheep are kept for wool in the Karoo and the Eastern Cape.`),
    Q(2, `'n Markstuin lê aan die rand van 'n groot stad. Waarom is dit 'n goeie plek?`, `A market garden lies on the edge of a big city. Why is that a good place?`, `Vars groente kom vinnig by baie kopers uit`, `Fresh vegetables quickly reach many buyers`, [`Reën val net binne groot stede en dorpe`, `Groente groei net goed in stadsgrond en sand`, `Die stad het geen winkels nie, so boere verkoop daar`], [`Rain only falls inside big cities and towns`, `Vegetables only grow well in city sand and soil`, `The city has no shops, so farmers sell there`], `Naby die kopers kom vars kos vinnig en goedkoop in die winkels.`, `Close to the buyers, fresh food reaches the shops quickly and cheaply.`),
    Q(3, `Waarom word die Karoo vir skape en bokke gebruik en nie vir mielies nie?`, `Why is the Karoo used for sheep and goats and not for maize?`, `Dis te droog vir gewasse, maar skape en bokke vreet struike`, `It is too dry for crops, but sheep and goats eat shrubs`, [`Dit het te veel reën vir mielies en die lande sou oorstroom`, `Skape en bokke woon net op koue plekke waar sneeu val`, `Karoo-boere wou nog nooit enige mielies probeer plant nie`], [`It has too much rain for maize and the fields would flood`, `Sheep and goats only live in cold places where snow falls`, `Karoo farmers have never wanted to try to plant any maize`], `Waar min reën val, kan diere wyd wei, maar gewasse misluk.`, `Where little rain falls, animals can graze widely, but crops fail.`),
    Q(3, `Waarom groei lemoene goed in die warm Sondagsrivier-vallei?`, `Why do oranges grow well in the warm Sundays River Valley?`, `Sitrus hou van warmte en min ryp, en die plase het water`, `Citrus likes warmth and little frost, and the farms have water`, [`Lemoene groei die beste in koue weer, en die vallei is koud`, `Sitrusbome het glad geen water nodig nie, so die droë vallei pas`, `Daar val elke winter sneeu en lemoene is mal oor sneeu`], [`Oranges grow best in cold weather, and the valley is cold`, `Citrus trees need no water at all, so the dry valley suits them`, `Snow falls every winter and oranges love snow`], `Warmte en water is wat sitrus nodig het.`, `Warmth and water are what citrus needs.`),
    Q(3, `Watter paar pas by mekaar?`, `Which pair belongs together?`, `Mielies: Vrystaat`, `Maize: Free State`, [`Suikerriet: Karoo`, `Koring: Kalahari-duine`, `Sitrus: Drakensberg-pieke`], [`Sugarcane: Karoo`, `Wheat: Kalahari dunes`, `Citrus: Drakensberg peaks`], `Die Vrystaat is een van die belangrikste mielie-streke.`, `The Free State is one of the main maize regions.`),
    Q(3, `Waarom gee 'n goeie boer sy beeste skaduwee en skoon water?`, `Why does a good farmer give cattle shade and clean water?`, `Diere het sorg nodig, en gesonde beeste gee beter melk`, `Animals need care, and healthy cattle give better milk`, [`Beeste kan net een keer per dag drink, dus snags`, `Skaduwee verander die kleur van die vleis wat hulle gee`, `Dit word veral gedoen sodat besoekers mooi foto's kan neem`], [`Cattle can only drink once a day, so it is done at night`, `Shade changes the colour of the meat that cattle give`, `It is done mainly so that visitors can take nice photographs`], `Diere is lewende wesens wat versorg moet word.`, `Animals are living creatures that need care.`),
    Q(3, `Watter gesin is bestaansboere?`, `Which family are subsistence farmers?`, `Hulle kweek mielies en pampoen, hoofsaaklik om self te eet`, `They grow maize and pumpkins, mainly to eat themselves`, [`Hulle verkoop jaarliks baie ton koring aan 'n groot meule`, `Hulle koop byna al hul kos by 'n groot supermark`, `Hulle pak sitrusvrugte en voer dit na winkels in Europa uit`], [`They sell many tons of wheat to a big mill each year`, `They buy almost all of their food at a large supermarket`, `They pack and export citrus fruit to shops in Europe`], `Bestaansboere kweek kos vir hul eie gesin.`, `Subsistence farmers grow food for their own family.`),
    Q(3, `Watter produkte kom van melkplase?`, `Which products come from dairy farms?`, `Melk, kaas en botter`, `Milk, cheese and butter`, [`Wol en mohair van skape en bokke`, `Eiers en vleis van hoenders`, `Mielies en koring van lande`], [`Wool and mohair from sheep and goats`, `Eggs and meat from chickens`, `Maize and wheat from fields`], `Melkkoeie gee melk, waarvan kaas en botter gemaak word.`, `Dairy cows give milk, from which cheese and butter are made.`, 'cow'),
    Q(4, `Op 'n kaart is 'n gebied droog met min gras en baie struike. Watter boerdery pas die beste?`, `On a map an area is dry, with little grass and many shrubs. Which farming fits best?`, `Skape en bokke op groot plase`, `Sheep and goats on large farms`, [`Suikerriet met reën van agt maande`, `Groot mieliegronde sonder besproeiing`, `Sitrusboorde sonder water`], [`Sugarcane with eight months of rain`, `Large maize fields without irrigation`, `Citrus orchards without water`], `In droë gebiede het diere baie grond nodig om genoeg te eet te kry.`, `In dry areas animals need a lot of land to find enough to eat.`),
    Q(4, `Appels en pere groei goed rondom Elgin en Ceres. Wat is die beste rede?`, `Apples and pears grow well around Elgin and Ceres. What is the best reason?`, `Die winters is koel en die somers sonnig`, `The winters are cool and the summers sunny`, [`Dit is die warmste plek in die hele land`, `Daar is nooit 'n winterseisoen daar nie`, `Dit lê reg langs die Kalahari-woestyn`], [`It is the hottest place in the whole country`, `It never has a winter season there`, `It lies right next to the Kalahari desert`], `Hierdie vrugtebome hou van koel winters en sonnige somers.`, `These fruit trees like cool winters and sunny summers.`),
    Q(4, `Plaas A is 400 hektaar mielies wat aan 'n meule verkoop word. Plaas B is 'n halwe hektaar mielies vir die gesin. Wat is waar?`, `Farm A is 400 hectares of maize sold to a mill. Farm B is half a hectare of maize for the family. What is true?`, `A is kommersieel en B is bestaansboerdery`, `A is commercial and B is subsistence`, [`A is bestaansboerdery en B is kommersieel`, `Albei is kommersieel`, `Nie een is boerdery nie`], [`A is subsistence and B is commercial`, `Both are commercial`, `Neither is farming`], `Plaas A verkoop sy oes; Plaas B voed 'n gesin.`, `Farm A sells its harvest; Farm B feeds a family.`),
    Q(4, `Wat is een voordeel van groente in 'n stadstuin?`, `What is one benefit of vegetables in a city garden?`, `Gesinne kry vars kos naby en spaar geld`, `Families get fresh food nearby and save money`, [`Dit verhoog die stad se reënval met baie`, `Dit laat alle kosewinkels in die stad toemaak`, `Groente het dan geen water nodig om te groei nie`], [`It raises the city's rainfall by a large amount`, `It makes all the food shops in the city close`, `Vegetables then need no water to grow`], `Kos naby jou verminder reiskoste en gee vars groente.`, `Food close by cuts travel costs and gives fresh vegetables.`),
    Q(4, `'n Boer wil suikerriet plant. Watter plek is die beste?`, `A farmer wants to plant sugarcane. Which site is best?`, `Warm, nat heuwels naby die KwaZulu-Natal-kus`, `Warm, wet hills near the KwaZulu-Natal coast`, [`'n Koue, droë vlakte in die middel van die Karoo`, `'n Warm, droë sandduin in die Kalahari-streek`, `'n Ryperige rif hoog in die Drakensberge`], [`A cold, dry plain in the middle of the Karoo`, `A hot, dry sand dune in the Kalahari region`, `A frosty ridge high in the Drakensberg range`], `Suikerriet het warmte en baie water nodig.`, `Sugarcane needs warmth and plenty of water.`),
    Q(5, `Na 'n droogte is daar minder mielies. Waarom styg die prys van mielie-meel dikwels?`, `After a drought there is less maize. Why does the price of maize meal often rise?`, `Mielies raak skaarser, so die prys styg`, `Maize is scarcer, so the price goes up`, [`Mielies word groter wanneer daar 'n droogte is`, `Winkels maak toe wanneer die weer droog is`, `Meel word net tydens reën uit mielies gemaak`], [`Maize grows bigger when there is a drought`, `Shops close down whenever the weather is dry`, `Meal is only made from maize during rain`], `Wanneer 'n produk skaars is, styg die prys gewoonlik.`, `When a product is scarce, the price usually rises.`),
    Q(5, `Brood se pad: koringland, meule, bakkery, winkel. 'n Vloed vernietig die koringlande. Watter stap word as volgende geraak?`, `The road of bread: wheat field, mill, bakery, shop. A flood destroys the wheat fields. Which step is hit next?`, `Die meule, wat geen koring het om te maal nie`, `The mill, which has no wheat to grind`, [`Die winkel, want dit het dadelik geen brood nie`, `Die bakkery, want dit het geen oond nie`, `Geen stap word geraak nie`], [`The shop, because it has no bread at once`, `The bakery, because it has no oven`, `No step is affected`], `Elke stap hang van die vorige af: die meule is eerste in die ry.`, `Each step depends on the one before: the mill is first in line.`),
    Q(5, `Waarom kweek Suid-Afrika verskillende gewasse in verskillende streke?`, `Why does South Africa grow different crops in different regions?`, `Elke gewas het sy eie reën en warmte nodig, wat verskil`, `Each crop needs its own rain and warmth, which differ`, [`Boere in elke streek het alle ander soorte gewasse verbied`, `Alle gewasse groei oral in die hele land ewe goed`, `Dis wet dat 'n gewas in net een provinsie mag groei`], [`Farmers in each region have banned all other kinds of crops`, `All crops grow equally well everywhere in the whole country`, `It is the law that a crop may grow in only one province`], `Klimaat bepaal wat die beste groei.`, `Climate decides what grows best.`),
  ],
};

// ───────────── Place names ─────────────
const pin = (x: number, y: number, c = '#e8573d') => `<circle cx="${x}" cy="${y}" r="3.5" fill="${c}" stroke="#333" stroke-width="1"/>`;
const placeNames: Unit = {
  id: 'sa-place-names',
  title: B(`Plekname: hoe kry plekke hul name?`, `Place names: how places got their names`),
  blurb: B(`Agter elke naam op die kaart is 'n storie: mense, taal, berge en gebeure.`, `Behind every name on the map is a story: people, languages, mountains and events.`),
  pic: 'world-map',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 2, subject: 'Social Sciences', topic: 'Physical features of South Africa: how three places got their names' },
    { grade: 4, term: 4, subject: 'Social Sciences', topic: 'Heritage: names of places (Free State example)' },
  ],
  pages: [
    {
      title: B(`Name op die kaart`, `Names on the map`),
      pic: 'world-map',
      diagram: {
        svg:
          sea + land('#e9efd8') +
          pin(338, 173) + pin(322, 163) + pin(195, 151) + pin(148, 265) + pin(262, 99) + pin(125, 271) + pin(229, 167) + pin(320, 85),
        parts: [
          { id: 'durban', x: 338, y: 173, name: B(`Durban`, `Durban`), info: B(`Vernoem na sir Benjamin d'Urban, goewerneur van die Kaap in 1835. In isiZulu: eThekwini.`, `Named after Sir Benjamin d'Urban, governor of the Cape, in 1835. In isiZulu: eThekwini.`) },
          { id: 'pmb', x: 322, y: 163, name: B(`Pietermaritzburg`, `Pietermaritzburg`), info: B(`Vernoem na twee Voortrekkerleiers: Piet Retief en Gert Maritz.`, `Named after two Voortrekker leaders: Piet Retief and Gert Maritz.`) },
          { id: 'kimberley', x: 195, y: 151, name: B(`Kimberley`, `Kimberley`), info: B(`Vernoem na lord Kimberley, die Britse kolonie-minister toe die dorp in 1873 'n naam gekry het.`, `Named after Lord Kimberley, the British colonial secretary when the town got its name in 1873.`) },
          { id: 'mossel', x: 148, y: 265, name: B(`Mosselbaai`, `Mossel Bay`), info: B(`Vernoem na die mossels wat daar gevind is.`, `Named after the mussels (mossels) found there.`) },
          { id: 'soweto', x: 262, y: 99, name: B(`Soweto (by Johannesburg)`, `Soweto (near Johannesburg)`), info: B(`Die naam is 'n afkorting: SOuth WEstern TOwnships.`, `The name is an abbreviation: SOuth WEstern TOwnships.`) },
          { id: 'agulhas', x: 125, y: 271, name: B(`Kaap Agulhas`, `Cape Agulhas`), info: B(`Portugese seevaarders het dit "agulhas" genoem, wat "naalde" beteken.`, `Portuguese sailors called it "agulhas", which means "needles".`) },
          { id: 'bloem', x: 229, y: 167, name: B(`Bloemfontein`, `Bloemfontein`), info: B(`Afrikaans vir "fontein van blomme". In Sesotho: Mangaung, "plek van jagluiperds".`, `Afrikaans for "fountain of flowers". In Sesotho: Mangaung, "place of cheetahs".`) },
          { id: 'mpum', x: 320, y: 85, name: B(`Mpumalanga`, `Mpumalanga`), info: B(`Uit isiZulu en siSwati: "die plek waar die son opkom".`, `From isiZulu and siSwati: "the place where the sun rises".`) },
        ],
      },
      text: B(
        `Elke plek het 'n naam, en die meeste name het 'n rede. Sommige name kom van die landskap, soos Tafelberg. Ander kom van mense, soos Kimberley en Durban. Sommige is van 'n gebeurtenis of 'n ding wat daar gevind is, soos Mosselbaai. En baie kom uit die taal van die mense wat daar woon.\n\nTik op die kaart en lees die storie agter elke naam.`,
        `Every place has a name, and most names have a reason. Some names come from the landscape, like Table Mountain. Others come from people, like Kimberley and Durban. Some come from an event or something found there, like Mossel Bay. And many come from the language of the people who live there.\n\nTap the map and read the story behind each name.`,
      ),
    },
    {
      title: B(`Drie stories`, `Three stories`),
      pic: 'speech-balloon',
      text: B(
        `Kimberley het sy naam van lord Kimberley, die Britse minister wat in 1873 oor die kolonies beslis het. Die diamantdorp is dus na 'n man vernoem wat nooit daar gebly het nie.\n\nSoweto is 'n kortvorm: SOuth WEstern TOwnships, die swart woongebiede suidwes van Johannesburg. Die naam het ontstaan uit die woorde self.\n\nBloemfontein is Afrikaans vir "fontein van blomme". Mense wat Sesotho praat noem die stad Mangaung, "plek van jagluiperds". Een stad, twee name, twee stories.`,
        `Kimberley got its name from Lord Kimberley, the British minister who decided about the colonies in 1873. The diamond town was named after a man who never lived there.\n\nSoweto is a short form: SOuth WEstern TOwnships, the Black residential areas south-west of Johannesburg. The name grew out of the words themselves.\n\nBloemfontein is Afrikaans for "fountain of flowers". Sesotho speakers call the city Mangaung, "place of cheetahs". One city, two names, two stories.`,
      ),
      fun: B(`Tafelberg is deur die Khoekhoe Hoerikwaggo genoem, wat volgens baie bronne "berg in die see" beteken.`, `The Khoekhoe called Table Mountain Hoerikwaggo, which according to many sources means "mountain in the sea".`),
    },
    {
      title: B(`Een plek, baie tale`, `One place, many languages`),
      pic: 'speech-balloon',
      text: B(
        `Suid-Afrika het baie tale, en dus het baie plekke meer as een naam. Die Oranjerivier is in 1779 na die Nederlandse koningshuis van Oranje vernoem. Die Khoekhoe het dit Gariep genoem, "die groot rivier". Johannesburg se isiZulu-naam is eGoli, "plek van goud". Pretoria is vernoem na Andries Pretorius, en die munisipaliteit heet Tshwane.\n\nSulke name vertel wie daar gebly het, wie later gekom het en wat hulle belangrik gevind het.`,
        `South Africa has many languages, so many places have more than one name. The Orange River was named in 1779 after the Dutch royal House of Orange. The Khoekhoe called it Gariep, "the great river". Johannesburg's isiZulu name is eGoli, "place of gold". Pretoria is named after Andries Pretorius, and the municipality is called Tshwane.\n\nSuch names tell us who lived there, who came later and what they thought important.`,
      ),
    },
    {
      title: B(`Wanneer name verander`, `When names change`),
      pic: 'scroll',
      text: B(
        `Name kan verander. Pietersburg is Polokwane, "plek van veiligheid" in Sepedi. Mafeking is Mahikeng, "plek van rotse" in Setswana: Mafeking was eintlik 'n Engelse spelling van die Setswana-naam. Die Hendrik Verwoerd-dam is in 2005 Gariep-dam genoem, na die rivier. In 2021 het Port Elizabeth se amptelike naam Gqeberha geword, 'n isiXhosa-naam.\n\nDie Suid-Afrikaanse Geografiese Naamraad adviseer oor amptelike name. Mense kan oor nuwe name praat en hulle sê wat hulle dink.`,
        `Names can change. Pietersburg is now Polokwane, "place of safety" in Sepedi. Mafeking is now Mahikeng, "place of rocks" in Setswana: Mafeking was really an English spelling of the Setswana name. The Hendrik Verwoerd Dam was renamed Gariep Dam in 2005, after the river. In 2021 Port Elizabeth's official name became Gqeberha, an isiXhosa name.\n\nThe South African Geographical Names Council advises on official names. People may speak up about new names and say what they think.`,
      ),
    },
    {
      title: B(`Lees 'n naam soos 'n speurder`, `Read a name like a detective`),
      pic: 'magnifying-glass-tilted-left',
      text: B(
        `Baie plekname bestaan uit woorde wat jy kan ontsyfer. In Afrikaanse name beteken fontein 'n bron, kloof 'n skeur tussen berge, drif 'n plek waar jy deur 'n rivier kan loop of ry, berg 'n berg, vlei 'n moerasagtige laagte en baai 'n inham in die kus. So sal Rietfontein 'n bron met riet wees.\n\nIn isiZulu beteken kwa- "die plek van": KwaZulu is "die plek van die Zulu's". Name met Port, Fort of -burg wys dikwels op hawens, forte en dorpe wat mense gestig het.`,
        `Many place names are made of words you can decode. In Afrikaans names, fontein means a spring, kloof a gorge between mountains, drif a place where you can cross a river on foot or by wagon, berg a mountain, vlei a marshy hollow and baai a bay. So Rietfontein would be a spring with reeds.\n\nIn isiZulu, kwa- means "the place of": KwaZulu is "the place of the Zulu". Names with Port, Fort or -burg often point to harbours, forts and towns that settlers founded.`,
      ),
      fun: B(`"Agulhas" is Portugees vir "naalde". Seevaarders het opgemerk dat hul kompasnaalde daar reg noord gewys het.`, `"Agulhas" is Portuguese for "needles". Sailors noticed that their compass needles pointed true north there.`),
    },
  ],
  asks: [
    Q(1, `Wat beteken "Mpumalanga"?`, `What does "Mpumalanga" mean?`, `Die plek waar die son opkom`, `The place where the sun rises`, [`Die plek van die hoë berge`, `Die plek waar riviere ontspring`, `Die plek van die rooi sand`], [`The place of the high mountains`, `The place where rivers begin`, `The place of the red sand`], `Die naam kom uit isiZulu en siSwati en verwys na die ooste.`, `The name comes from isiZulu and siSwati and refers to the east.`),
    Q(1, `Soweto is 'n afkorting van...`, `Soweto is an abbreviation of...`, `South Western Townships`, `South Western Townships`, [`South West Township Areas`, `Southern Western Towns`, `Sunny West Towns`], [`South West Township Areas`, `Southern Western Towns`, `Sunny West Towns`], `SOuth WEstern TOwnships: die eerste twee letters van elke woord.`, `SOuth WEstern TOwnships: the first two letters of each word.`),
    Q(1, `Waarna is Mosselbaai vernoem?`, `What is Mossel Bay named after?`, `Mossels wat daar gevind is`, `Mussels that were found there`, [`'n Koning wat Mossel geheet het`, `'n Rivier wat Mossel genoem is`, `Die pienk kleur van die rotse`], [`A king who was called Mossel`, `A river that was called Mossel`, `The pink colour of the rocks`], `Die naam beskryf iets wat daar gevind is.`, `The name describes something that was found there.`),
    Q(1, `Waarna is Durban vernoem?`, `Who is Durban named after?`, `Sir Benjamin d'Urban, goewerneur van die Kaap`, `Sir Benjamin d'Urban, governor of the Cape`, [`Koning Dingane, die Zulu-koning van 1835`, `Vasco da Gama, die Portugese seevaarder van 1497`, `Cecil Rhodes, 'n sakeman in Kimberley`], [`King Dingane, the Zulu king in 1835`, `Vasco da Gama, the Portuguese sailor of 1497`, `Cecil Rhodes, a businessman in Kimberley`], `Die hawe is in 1835 na die goewerneur vernoem.`, `The port was named after the governor in 1835.`),
    Q(2, `Na wie is Kimberley vernoem?`, `Who is Kimberley named after?`, `Lord Kimberley, 'n Britse kolonie-minister`, `Lord Kimberley, a British colonial secretary`, [`'n Boere-generaal wat in die Anglo-Boereoorlog geveg het`, `'n Rivier wat eens by die diamantvelde verbygevloei het`, `'n Beroemde diamant wat in die Groot Gat gevind is`], [`A Boer general who fought in the South African War`, `A river that once flowed past the diamond fields`, `A famous diamond that was found at the Big Hole`], `Die dorp is na 'n minister in Brittanje vernoem.`, `The town was named after a minister in Britain.`),
    Q(2, `Wat beteken die Setswana-naam Mahikeng?`, `What does the Setswana name Mahikeng mean?`, `Plek van rotse`, `Place of rocks`, [`Plek van water`, `Plek van gras`, `Plek van mense`], [`Place of water`, `Place of grass`, `Place of people`], `Die dorp is vroeër as Mafeking geskryf.`, `The town used to be spelt Mafeking.`),
    Q(2, `Wat beteken Polokwane in Sepedi?`, `What does Polokwane mean in Sepedi?`, `Plek van veiligheid`, `Place of safety`, [`Plek van die son`, `Plek van die jagluiperd`, `Plek van die wind`], [`Place of the sun`, `Place of the cheetah`, `Place of the wind`], `Polokwane was voorheen Pietersburg.`, `Polokwane used to be Pietersburg.`),
    Q(2, `Wat beteken Bloemfontein in Afrikaans?`, `What does Bloemfontein mean in Afrikaans?`, `Fontein van blomme`, `Fountain of flowers`, [`Berg vol bome`, `Rivier met baie riet`, `Dorp van goud gebou`], [`Mountain full of trees`, `River with many reeds`, `Town built of gold`], `Bloem is 'n blom en fontein is 'n bron.`, `Bloem is a flower and fontein is a spring.`),
    Q(2, `Na watter twee Voortrekkerleiers is Pietermaritzburg vernoem?`, `After which two Voortrekker leaders is Pietermaritzburg named?`, `Piet Retief en Gert Maritz`, `Piet Retief and Gert Maritz`, [`Paul Kruger en Piet Joubert`, `Andries Pretorius en Piet Uys`, `Jan Smuts en Louis Botha`], [`Paul Kruger and Piet Joubert`, `Andries Pretorius and Piet Uys`, `Jan Smuts and Louis Botha`], `Die twee name is saamgevoeg.`, `The two names were joined together.`),
    Q(2, `Wat beteken "agulhas" in Portugees?`, `What does "agulhas" mean in Portuguese?`, `Naalde`, `Needles`, [`Seevoëls`, `Rotse`, `Golwe`], [`Seabirds`, `Rocks`, `Waves`], `Die Portugese seevaarders het die kaap "naalde" genoem.`, `The Portuguese sailors called the cape "needles".`),
    Q(3, `Die Gariepdam het sy naam van die Gariep-rivier. In watter taal en wat beteken dit?`, `The Gariep Dam gets its name from the Gariep River. In which language, and what does it mean?`, `Khoekhoe: die groot rivier`, `Khoekhoe: the great river`, [`isiZulu: die klein rooi rivier`, `Afrikaans: die lang pad`, `Sesotho: die koue water`], [`isiZulu: the little red river`, `Afrikaans: the long road`, `Sesotho: the cold water`], `Gariep is die Khoekhoe-naam vir die Oranjerivier.`, `Gariep is the Khoekhoe name for the Orange River.`),
    Q(3, `Waarom kan een plek meer as een naam hê?`, `Why can one place have more than one name?`, `Verskillende taalgroepe het dit in verskillende tye 'n naam gegee`, `Different language groups gave it a name at different times`, [`Kaartmakers hou daarvan om vir elke plek nuwe name te versin`, `Elke inwoner moet 'n eie naam vir die dorp kies`, `Name verander elke jaar volgens die seisoen se weer`], [`Mapmakers like to invent new names for every place they draw`, `Each resident must choose a name of their own for the town`, `Names change every year according to the season's weather`], `Mense in verskillende tale en tye het dieselfde plek anders genoem.`, `People in different languages and times named the same place differently.`),
    Q(3, `In Afrikaanse plekname beteken "fontein" ...`, `In Afrikaans place names "fontein" means...`, `'n bron of fontein`, `a spring or fountain`, [`'n hoë berg`, `'n inham in die see`, `'n plek om 'n rivier oor te steek`], [`a high mountain`, `a bay in the sea`, `a place to cross a river`], `Fontein is 'n bron: Bloemfontein en Rietfontein.`, `Fontein is a spring: Bloemfontein and Rietfontein.`),
    Q(3, `Wat is 'n "kloof" in 'n pleknaam?`, `What is a "kloof" in a place name?`, `'n Nou skeur of gleuf tussen berge`, `A narrow gorge between mountains`, [`'n Groot, plat weiveld vir skape`, `'n Sanderige plek reg langs die see`, `'n Hoë boom wat langs die pad groei`], [`A big, flat pasture for sheep`, `A sandy place right by the sea`, `A tall tree growing beside the road`], `Kloof beteken 'n gorge.`, `Kloof means a gorge.`),
    Q(3, `Wat beteken "kwa-" in KwaZulu?`, `What does "kwa-" mean in KwaZulu?`, `Die plek van`, `The place of`, [`Die berg van`, `Die water van`, `Die dorp van`], [`The mountain of`, `The water of`, `The town of`], `KwaZulu is "die plek van die Zulu's".`, `KwaZulu is "the place of the Zulu".`),
    Q(3, `Watter liggaam adviseer die regering oor amptelike plekname?`, `Which body advises the government about official place names?`, `Die Suid-Afrikaanse Geografiese Naamraad`, `The South African Geographical Names Council`, [`Die Suid-Afrikaanse Reserwebank in Pretoria`, `Die kantoor van die Suid-Afrikaanse Weerdiens`, `Die hoofkantoor van die Suid-Afrikaanse Poskantoor`], [`The South African Reserve Bank in Pretoria`, `The office of the South African Weather Service`, `The head office of the South African Post Office`], `Die raad hanteer name van plekke en geografiese kenmerke.`, `The council deals with names of places and geographical features.`),
    Q(4, `Jy sien 'n plaas met die naam Rietfontein. Wat sal jy waarskynlik daar kry?`, `You see a farm called Rietfontein. What will you probably find there?`, `'n Bron met riet daaromheen`, `A spring with reeds around it`, [`'n Bergpiek wat met sneeu bedek is`, `'n Hawe waar groot skepe aanle`, `'n Diamantmyn met 'n diep gat`], [`A mountain peak covered in snow`, `A harbour where large ships dock`, `A diamond mine with a deep pit`], `Riet is reeds en fontein is 'n bron.`, `Riet is reeds and fontein is a spring.`),
    Q(4, `Watter lys bevat net plekke wat na mense vernoem is?`, `Which list contains only places named after people?`, `Durban, Pietermaritzburg, Kimberley`, `Durban, Pietermaritzburg, Kimberley`, [`Mosselbaai, Soweto, Bloemfontein`, `Durban, Mosselbaai, Mpumalanga`, `Soweto, Bloemfontein, Tafelberg`], [`Mossel Bay, Soweto, Bloemfontein`, `Durban, Mossel Bay, Mpumalanga`, `Soweto, Bloemfontein, Table Mountain`], `Die ander lyste bevat 'n naam uit die landskap of 'n afkorting.`, `The other lists include a landscape name or an abbreviation.`),
    Q(4, `Waarom kry baie plekke nuwe name in Afrikatale?`, `Why do many places get new names in African languages?`, `Om die tale en geskiedenis van plaaslike mense te eer`, `To honour the languages and history of local people`, [`Omdat die ou name te lank is om op kaarte te pas`, `Omdat nuwe name gedrukte kaarte baie goedkoper maak`, `Omdat toeriste die ouer plekname nie kan lees nie`], [`Because the old names are too long to fit on maps`, `Because new names make printed maps much cheaper`, `Because tourists cannot read the older place names`], `Nuwe name bring tale en stories terug op die kaart.`, `New names bring languages and stories back onto the map.`),
    Q(4, `Die Hendrik Verwoerd-dam is Gariepdam genoem. Waaraan koppel die nuwe naam die dam?`, `The Hendrik Verwoerd Dam was renamed Gariep Dam. What does the new name link the dam to?`, `Die rivier waarop dit gebou is en sy Khoekhoe-naam`, `The river it is built on and its Khoekhoe name`, [`Die koning van Lesotho wat die dam eerste bestel het`, `Die lughawe wat op die plato daarnaby staan`, `Die jaar toe die damwal klaar gebou is`], [`The king of Lesotho who first ordered the dam`, `The airport that stands nearby on the plateau`, `The year when the dam wall was finished`], `Die dam is in die Oranjerivier gebou, in die Khoekhoe-taal Gariep.`, `The dam is built on the Orange River, in Khoekhoe called Gariep.`),
    Q(4, `Jy sien "drif", "kloof" en "berg" in name op 'n kaart. Watter kenmerke verwag jy?`, `You see "drif", "kloof" and "berg" in names on a map. Which features do you expect?`, `Riviervoorde, gorges en berge`, `River crossings, gorges and mountains`, [`Strande, eilande en beskutte baaie`, `Woestyne, sandduine en droë soutpanne`, `Mynskagte, groot damme en staalbrûe`], [`Beaches, islands and sheltered bays`, `Deserts, sand dunes and dry salt pans`, `Mine shafts, big dams and steel bridges`], `Drif is 'n riviervoor, kloof 'n gorge en berg 'n berg.`, `Drif is a river crossing, kloof a gorge and berg a mountain.`),
    Q(5, `Johannesburg se isiZulu-naam is eGoli. Watter feit verklaar die naam die beste?`, `Johannesburg's isiZulu name is eGoli. Which fact explains the name best?`, `Goud is in 1886 op die Witwatersrand gevind`, `Gold was found on the Witwatersrand in 1886`, [`Die stad is deur Zulu-konings gestig`, `Daar is baie swart diamante gemyn`, `Die stad is die naaste aan die see`], [`The city was founded by Zulu kings`, `Many black diamonds were mined there`, `The city is the closest to the sea`], `eGoli beteken "plek van goud".`, `eGoli means "place of gold".`),
    Q(5, `Mafeking was 'n Engelse spelling van 'n Setswana-naam. Wat wys die verandering na Mahikeng?`, `Mafeking was an English spelling of a Setswana name. What does the change to Mahikeng show?`, `Dit volg nou hoe Setswana-sprekers dit sê`, `It now follows how Setswana speakers say it`, [`Die dorp het na 'n nuwe provinsie in die noorde getrek`, `Die dorp het sy rotse in 'n grondverskuiwing verloor`, `Engels mag nie meer in die hele land gebruik word nie`], [`The town moved to a new province in the north`, `The town lost its rocks in a landslide long ago`, `English may no longer be used in the whole country`], `Die nuwe spelling volg hoe Setswana-sprekers die naam sê.`, `The new spelling follows how Setswana speakers say the name.`),
    Q(5, `Die rivier het 'n Nederlandse koningshuis-naam (Oranje) én 'n Khoekhoe-naam (Gariep). Wat wys dit?`, `The river has a Dutch royal-house name (Orange) and a Khoekhoe name (Gariep). What does this show?`, `Kulture het dit op verskillende tye benoem`, `Cultures named it at different times`, [`Daar is twee riviere wat langs mekaar loop`, `Die rivier het ná 'n vloed van rigting verander`, `Een van die name is verkeerd en moet weg`], [`There are two rivers that run side by side`, `The river changed direction after a flood`, `One of the names is wrong and must go`], `Name bewaar geskiedenis; dieselfde rivier het meer as een storie.`, `Names preserve history; the same river has more than one story.`),
  ],
};

// ───────────── Landscape features ─────────────
const features: Unit = {
  id: 'sa-landmarks-map',
  title: B(`Berge, kuste en watervalle op die kaart`, `Mountains, coasts and falls on the map`),
  blurb: B(`Tafelberg, Kaappunt, Augrabies en meer: vind elke landskapkenmerk.`, `Table Mountain, Cape Point, Augrabies and more: find each landscape feature.`),
  pic: 'mountain',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 2, subject: 'Social Sciences', topic: 'Physical features of South Africa: mountains, valleys, waterfalls, capes and bays' },
    { grade: 5, term: 2, subject: 'Social Sciences', topic: 'Height above sea level; physical map of South Africa' },
  ],
  pages: [
    {
      title: B(`Hoogte bo seevlak`, `Height above sea level`),
      pic: 'mountain',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#e6f3fb"/>` +
          `<rect x="0" y="240" width="400" height="60" fill="#cfe8f7"/>` +
          `<polygon points="0,240 22,239 60,236 100,218 140,176 190,150 240,112 268,72 310,66 400,67 400,240" fill="#d3e8b8" stroke="#333" stroke-width="2" stroke-linejoin="round"/>` +
          `<polygon points="268,72 310,66 400,67 400,150 330,150 290,120" fill="#c9b79c" fill-opacity="0.55"/>` +
          `<line x1="0" y1="240" x2="400" y2="240" stroke="#2b7bb9" stroke-width="2" stroke-dasharray="6 4"/>` +
          `<circle cx="30" cy="239" r="4" fill="#e8573d" stroke="#333"/><circle cx="140" cy="176" r="4" fill="#e8573d" stroke="#333"/><circle cx="268" cy="72" r="4" fill="#e8573d" stroke="#333"/><circle cx="350" cy="66" r="4" fill="#e8573d" stroke="#333"/>`,
        parts: [
          { id: 'sea', x: 200, y: 248, name: B(`Seevlak (0 m)`, `Sea level (0 m)`), info: B(`Die gemiddelde hoogte van die see. Hoogtes op land word hiervandaan gemeet.`, `The average height of the sea. Heights on land are measured from here.`) },
          { id: 'dbn', x: 30, y: 236, name: B(`Durban (ongeveer 0 m)`, `Durban (about 0 m)`), info: B(`Aan die kus, amper op seevlak.`, `On the coast, almost at sea level.`) },
          { id: 'pmb', x: 140, y: 172, name: B(`Pietermaritzburg (ongeveer 650 m)`, `Pietermaritzburg (about 650 m)`), info: B(`Die pad klim al landinwaarts.`, `The road is already climbing inland.`) },
          { id: 'pass', x: 268, y: 68, name: B(`Die rand van die plato (ongeveer 1 700 m)`, `The edge of the plateau (about 1 700 m)`), info: B(`Hier gaan die pad oor die Drakensberg se Groot Platorand.`, `Here the road crosses the Great Escarpment of the Drakensberg.`) },
          { id: 'jhb', x: 350, y: 62, name: B(`Johannesburg (ongeveer 1 750 m)`, `Johannesburg (about 1 750 m)`), info: B(`Hoog op die Hoëveld.`, `High on the Highveld.`) },
        ],
      },
      text: B(
        `Wanneer ons sê 'n berg is 1 000 m hoog, bedoel ons 1 000 m bo seevlak. Seevlak is die gemiddelde hoogte van die see; ons gebruik dit as nul.\n\nOp 'n fisiese kaart wys kleure die hoogte: groen is laag, geel en bruin is hoër. Soms staan 'n klein driehoek met 'n getal, 'n puntshoogte. Die diagram wys 'n reis van Durban na Johannesburg: die land styg van ongeveer 0 m tot ongeveer 1 750 m.`,
        `When we say a mountain is 1 000 m high, we mean 1 000 m above sea level. Sea level is the average height of the sea; we use it as zero.\n\nOn a physical map colours show height: green is low, yellow and brown are higher. Sometimes a small triangle has a number: a spot height. The diagram shows a journey from Durban to Johannesburg: the land rises from about 0 m to about 1 750 m.`,
      ),
    },
    {
      title: B(`Berge, heuwels en valleie`, `Mountains, hills and valleys`),
      pic: 'sunrise-over-mountains',
      text: B(
        `Tafelberg in Kaapstad het 'n plat bopunt en is ongeveer 1 086 m hoog. Die Waterberg in Limpopo is 'n gebied van sandsteenheuwels en kranse. 'n Heuwel is laer en rondeliker as 'n berg. 'n Vallei is lae grond tussen heuwels of berge, dikwels met 'n rivier. In KwaZulu-Natal lê die Vallei van Duisend Heuwels tussen Durban en Pietermaritzburg.\n\nHoë gebiede kry dikwels meer reën en is koeler as die laagtes.`,
        `Table Mountain in Cape Town has a flat top and is about 1 086 m high. The Waterberg in Limpopo is an area of sandstone hills and cliffs. A hill is lower and rounder than a mountain. A valley is low land between hills or mountains, often with a river. In KwaZulu-Natal the Valley of a Thousand Hills lies between Durban and Pietermaritzburg.\n\nHigh areas often get more rain and are cooler than the lowlands.`,
      ),
    },
    {
      title: B(`Kuste: kape en baaie`, `Coasts: capes and bays`),
      pic: 'ship',
      text: B(
        `'n Kaap is land wat in die see uitsteek. 'n Baai is 'n deel van die see wat in die land inkrul. Kaappunt is die suidwestelike punt van die Kaapse Skiereiland. Kaap Agulhas is die suidelikste punt van Afrika. Tafelbaai, Valsbaai, Mosselbaai en Algoabaai (by Gqeberha in die Oos-Kaap) is bekende baaie.\n\nBaaie bied dikwels skuiling teen golwe en wind. Daarom is baie hawens, soos Kaapstad en Durban, in baaie gebou.`,
        `A cape is land that sticks out into the sea. A bay is a part of the sea that curves into the land. Cape Point is the south-western tip of the Cape Peninsula. Cape Agulhas is the southernmost point of Africa. Table Bay, False Bay, Mossel Bay and Algoa Bay (at Gqeberha in the Eastern Cape) are well-known bays.\n\nBays often give shelter from waves and wind. That is why many harbours, such as Cape Town and Durban, were built in bays.`,
      ),
    },
    {
      title: B(`Water: meer en waterval`, `Water: a lake and a waterfall`),
      pic: 'droplet',
      text: B(
        `Lake St Lucia in KwaZulu-Natal is 'n groot mere wat deur 'n nou kanaal met die see verbind is. Nylperde en krokodille leef daar, en dit is deel van die iSimangaliso-Vleilandpark, 'n Wêrelderfenisgebied.\n\nBy die Augrabies-waterval in die Noord-Kaap stort die Oranjerivier ongeveer 56 m in 'n granietkloof. Die naam kom uit Khoekhoe en beteken ongeveer "plek van groot lawaai". Na swaar reën stroom meer water oor die rand.`,
        `Lake St Lucia in KwaZulu-Natal is a big lake joined to the sea by a narrow channel. Hippos and crocodiles live there, and it is part of the iSimangaliso Wetland Park, a World Heritage Site.\n\nAt the Augrabies Falls in the Northern Cape the Orange River drops about 56 m into a granite gorge. The name comes from Khoekhoe and means roughly "place of great noise". After heavy rain more water pours over the edge.`,
      ),
      fun: B(`Die Augrabies-waterval is deel van 'n nasionale park wat bekend is vir sy klipdassies en kokerbome.`, `The Augrabies Falls lie in a national park known for its rock hyraxes (dassies) and quiver trees.`),
    },
    {
      title: B(`Vind dit op die kaart`, `Find it on the map`),
      pic: 'world-map',
      diagram: {
        svg:
          sea + land('#e9efd8') +
          `<path d="M268 178 Q240 170 205 162 Q165 152 118 152 L30 157" fill="none" stroke="#4a90c9" stroke-width="3"/>` +
          `<path d="M292 204 L300 190 L306 176 L312 160 L318 146 L322 130 L326 110 L330 92" fill="none" stroke="#9a7b56" stroke-width="5" stroke-linejoin="round" stroke-dasharray="1 6" stroke-linecap="round"/>` +
          `<polygon points="260,66 276,58 290,66 284,76 266,76" fill="#c9b79c" stroke="#333" stroke-width="1.5"/>` +
          `<polygon points="258,170 284,166 292,184 280,196 262,194 254,182" fill="#f7d9a8" stroke="#333" stroke-width="1.5"/>`,
        parts: [
          { id: 'table', x: 80, y: 250, name: B(`Tafelberg`, `Table Mountain`), info: B(`Wes-Kaap. 'n Plat berg van ongeveer 1 086 m bokant Kaapstad.`, `Western Cape. A flat-topped mountain of about 1 086 m above Cape Town.`) },
          { id: 'point', x: 70, y: 268, name: B(`Kaappunt`, `Cape Point`), info: B(`Wes-Kaap. Die suidwestelike punt van die Kaapse Skiereiland.`, `Western Cape. The south-western tip of the Cape Peninsula.`) },
          { id: 'algoa', x: 209, y: 261, name: B(`Algoabaai`, `Algoa Bay`), info: B(`Oos-Kaap. 'n Baai by Gqeberha met 'n belangrike hawe.`, `Eastern Cape. A bay at Gqeberha with an important harbour.`) },
          { id: 'stlucia', x: 357, y: 138, name: B(`Lake St Lucia`, `Lake St Lucia`), info: B(`KwaZulu-Natal. 'n Groot mere naby die kus met nylperde en krokodille.`, `KwaZulu-Natal. A large lake near the coast with hippos and crocodiles.`) },
          { id: 'augrabies', x: 118, y: 152, name: B(`Augrabies-waterval`, `Augrabies Falls`), info: B(`Noord-Kaap. Die Oranjerivier stort hier in 'n granietkloof.`, `Northern Cape. The Orange River drops into a granite gorge here.`) },
          { id: 'waterberg', x: 275, y: 66, name: B(`Waterberg`, `Waterberg`), info: B(`Limpopo. 'n Gebied van sandsteenheuwels en kranse.`, `Limpopo. An area of sandstone hills and cliffs.`) },
          { id: 'drak', x: 312, y: 160, name: B(`Drakensberg`, `Drakensberg`), info: B(`Die oostelike rand van die plato; die grens tussen KwaZulu-Natal en Lesotho.`, `The eastern edge of the plateau; the border between KwaZulu-Natal and Lesotho.`) },
          { id: 'orange', x: 205, y: 162, name: B(`Oranjerivier`, `Orange River`), info: B(`Vloei van die Drakensberg weswaarts na die Atlantiese Oseaan.`, `Flows from the Drakensberg west to the Atlantic Ocean.`) },
        ],
      },
      text: B(
        `Om 'n kenmerk te beskryf, sê ons in watter provinsie dit lê en waar, bietjie soos 'n adres. Tafelberg en Kaappunt is in die Wes-Kaap, Algoabaai in die Oos-Kaap, die Augrabies-waterval in die Noord-Kaap, Lake St Lucia in KwaZulu-Natal en die Waterberg in Limpopo.\n\nTik op die kaart en leer waar elke kenmerk lê.`,
        `To describe a feature, we say in which province it lies and where, a bit like an address. Table Mountain and Cape Point are in the Western Cape, Algoa Bay in the Eastern Cape, the Augrabies Falls in the Northern Cape, Lake St Lucia in KwaZulu-Natal and the Waterberg in Limpopo.\n\nTap the map and learn where each feature lies.`,
      ),
    },
  ],
  asks: [
    Q(1, `Watter berg met 'n plat bopunt staan bo Kaapstad?`, `Which flat-topped mountain stands above Cape Town?`, `Tafelberg`, `Table Mountain`, [`Die Waterberg`, `Thabana Ntlenyana`, `Die Magaliesberg`], [`The Waterberg`, `Thabana Ntlenyana`, `The Magaliesberg`], `Tafelberg het 'n plat bopunt.`, `Table Mountain has a flat top.`, 'mountain'),
    Q(1, `Wat is 'n kaap?`, `What is a cape?`, `Land wat in die see uitsteek`, `Land that sticks out into the sea`, [`Water wat tussen berge vloei`, `'n Meer wat met die see verbind is`, `'n Hoë plat plato`], [`Water that flows between mountains`, `A lake joined to the sea`, `A high flat plateau`], `Kaappunt en Kaap Agulhas is voorbeelde.`, `Cape Point and Cape Agulhas are examples.`),
    Q(1, `Wat is 'n baai?`, `What is a bay?`, `'n Deel van die see wat in die land inkrul`, `A part of the sea that curves into the land`, [`'n Stuk land wat in die see uitsteek`, `'n Rivier wat in 'n meer eindig`, `'n Plat berg naby die kus`], [`A piece of land that sticks out into the sea`, `A river that ends in a lake`, `A flat mountain near the coast`], `Mosselbaai en Algoabaai is baaie.`, `Mossel Bay and Algoa Bay are bays.`),
    Q(1, `Hoogtes op 'n kaart word bo watter vlak gemeet?`, `Heights on a map are measured above which level?`, `Seevlak`, `Sea level`, [`Rivierlaag`, `Wolkvlak`, `Dallaag`], [`River level`, `Cloud level`, `Valley floor`], `Seevlak is die nulpunt.`, `Sea level is the zero point.`),
    Q(2, `In watter provinsie is die Augrabies-waterval?`, `In which province are the Augrabies Falls?`, `Noord-Kaap`, `Northern Cape`, [`Limpopo`, `KwaZulu-Natal`, `Oos-Kaap`], [`Limpopo`, `KwaZulu-Natal`, `Eastern Cape`], `Die Oranjerivier stort daar in 'n kloof.`, `The Orange River drops into a gorge there.`),
    Q(2, `In watter provinsie lê Lake St Lucia?`, `In which province does Lake St Lucia lie?`, `KwaZulu-Natal`, `KwaZulu-Natal`, [`Wes-Kaap`, `Mpumalanga`, `Vrystaat`], [`Western Cape`, `Mpumalanga`, `Free State`], `Dit is 'n mere naby die ooskus.`, `It is a lake near the east coast.`),
    Q(2, `Watter baai lê by Gqeberha in die Oos-Kaap?`, `Which bay lies at Gqeberha in the Eastern Cape?`, `Algoabaai`, `Algoa Bay`, [`Tafelbaai`, `Valsbaai`, `Saldanhabaai`], [`Table Bay`, `False Bay`, `Saldanha Bay`], `Algoabaai het 'n belangrike hawe.`, `Algoa Bay has an important harbour.`),
    Q(2, `Watter gebied van sandsteenheuwels en kranse lê in Limpopo?`, `Which area of sandstone hills and cliffs lies in Limpopo?`, `Die Waterberg`, `The Waterberg`, [`Tafelberg`, `Kaappunt`, `Die Richtersveld`], [`Table Mountain`, `Cape Point`, `The Richtersveld`], `Die Waterberg is in die noorde van die land.`, `The Waterberg is in the north of the country.`),
    Q(2, `Watter kenmerk is die suidwestelike punt van die Kaapse Skiereiland?`, `Which feature is the south-western tip of the Cape Peninsula?`, `Kaappunt`, `Cape Point`, [`Kaap Agulhas`, `Algoabaai`, `Tafelberg`], [`Cape Agulhas`, `Algoa Bay`, `Table Mountain`], `Kaap Agulhas is die suidelikste punt van Afrika.`, `Cape Agulhas is the southernmost point of Africa.`),
    Q(2, `Wat is 'n vallei?`, `What is a valley?`, `Lae grond tussen heuwels of berge`, `Low land between hills or mountains`, [`'n Hoë plat plato bo die see`, `'n Stuk land wat in die see uitsteek`, `'n Waterval in 'n rivier`], [`A high flat plateau above the sea`, `A piece of land that sticks out into the sea`, `A waterfall in a river`], `Daar loop dikwels 'n rivier deur.`, `A river often runs through it.`),
    Q(3, `Op 'n fisiese kaart is 'n gebied donkerbruin. Wat beteken dit gewoonlik?`, `On a physical map an area is dark brown. What does this usually mean?`, `Dit is hoë land`, `It is high land`, [`Dit is diep see`, `Dit is net 'n dorp`, `Dit is 'n provinsiegrens`], [`It is deep sea`, `It is just a town`, `It is a provincial border`], `Kleure wys hoogte: groen is laag en bruin is hoog.`, `Colours show height: green is low and brown is high.`),
    Q(3, `Waarom is baaie dikwels goeie plekke vir hawens?`, `Why are bays often good places for harbours?`, `Skepe is beskut teen golwe en wind`, `Ships are sheltered from waves and wind`, [`Die water in baaie is altyd diep genoeg om te dryf`, `Baaie het nooit enige golwe of storms nie`, `Baaie lê altyd langs groot goudvelde`], [`The water in bays is always deep enough to float`, `Bays never have any waves or storms at all`, `Bays always lie beside large goldfields`], `'n Baai beskerm skepe soos 'n arm.`, `A bay shelters ships like an arm.`),
    Q(3, `'n Kaart wys 'n driehoek met "1 086 m". Wat vertel dit jou?`, `A map shows a triangle with "1 086 m". What does it tell you?`, `Die hoogte van daardie punt bo seevlak`, `The height of that point above sea level`, [`Die lengte van die pad wat daarheen opgaan`, `Die diepte van die see wat daar naby lê`, `Die aantal mense wat reg daar woon`], [`The length of the road that goes up to it`, `The depth of the sea that lies nearby`, `The number of people who live right there`], `So 'n getal is 'n puntshoogte.`, `Such a number is a spot height.`),
    Q(3, `Durban is ongeveer 0 m en Johannesburg ongeveer 1 750 m hoog. Wat is waar?`, `Durban is about 0 m and Johannesburg about 1 750 m high. What is true?`, `Johannesburg lê ongeveer 1 750 m hoër as Durban`, `Johannesburg lies about 1 750 m higher than Durban`, [`Durban lê ongeveer 1 750 m hoër as Johannesburg`, `Hulle lê op presies dieselfde hoogte bo seevlak`, `Johannesburg lê onder seevlak, Durban erbo`], [`Durban lies about 1 750 m higher than Johannesburg`, `They lie at exactly the same height above sea level`, `Johannesburg lies below sea level and Durban above it`], `Trek 0 van 1 750 af.`, `Subtract 0 from 1 750.`),
    Q(3, `Wat verklaar die naam "plek van groot lawaai" by die Augrabies-waterval?`, `What explains the name "place of great noise" at the Augrabies Falls?`, `Die rivier stort hard in 'n kloof en dit raas`, `The river drops hard into a gorge and roars`, [`Mense skree altyd daar vir die toeriste`, `Daar is 'n groot padkruising met baie verkeer`, `Die wind blaas altyd uit die woestyn deur 'n rotsgat`], [`People always shout there for the tourists`, `There is a big road junction with much traffic`, `The wind always blows out of the desert through a rock hole`], `Die waterval maak groot lawaai wanneer water van die rand val.`, `The waterfall makes great noise when water falls from the edge.`),
    Q(3, `Wat is waar van Lake St Lucia?`, `What is true of Lake St Lucia?`, `'n Mere met 'n kanaal na die see, met nylperde`, `A lake joined to the sea, with hippos`, [`'n Woestyn waarin daar glad nie water is nie`, `'n Sneeuberg met 'n skiheuwel bo-op`, `'n Waterval in die droë Karoo-halfwoestyn`], [`A desert in which there is no water at all`, `A snowy mountain with a ski slope on top`, `A waterfall in the dry Karoo semi-desert`], `Dit lê in die iSimangaliso-Vleilandpark.`, `It lies in the iSimangaliso Wetland Park.`),
    Q(4, `Die pad van Durban na Johannesburg gaan by ongeveer 0 m, 650 m, 1 700 m en 1 750 m verby. Wat wys dit?`, `The road from Durban to Johannesburg passes about 0 m, 650 m, 1 700 m and 1 750 m. What does this show?`, `Die meeste klim is voor die plato se rand`, `Most of the climb is before the plateau's edge`, [`Die pad gaan bestendig af na die see toe`, `Die land is plat vir die hele reis lank`, `Die grootste klim kom op die Hoëveld self`], [`The road goes steadily downhill towards the sea`, `The land is perfectly flat for the entire journey`, `The biggest climb comes on the Highveld itself`], `Van 1 700 m na 1 750 m is net 50 m.`, `From 1 700 m to 1 750 m is only 50 m.`),
    Q(4, `Watter twee kenmerke lê albei in die Wes-Kaap?`, `Which two features both lie in the Western Cape?`, `Tafelberg en Kaappunt`, `Table Mountain and Cape Point`, [`Tafelberg en die Waterberg`, `Kaappunt en Algoabaai`, `Die Waterberg en Lake St Lucia`], [`Table Mountain and the Waterberg`, `Cape Point and Algoa Bay`, `The Waterberg and Lake St Lucia`], `Albei lê by Kaapstad.`, `Both lie near Cape Town.`),
    Q(4, `'n Dorp ontstaan by 'n rivier se mond aan 'n baai. Watter voordele het dit?`, `A town begins at a river mouth on a bay. What are its advantages?`, `'n Beskutte hawe en varswater`, `A sheltered harbour and fresh water`, [`Groot berge wat die wind laat waai`, `Geen reën die hele jaar nie`, `Gratis suikerriet langs die pad`], [`Big mountains that make the wind blow`, `No rain all year round`, `Free sugarcane along the road`], `Skepe is veilig en mense het water om te drink.`, `Ships are safe and people have water to drink.`),
    Q(4, `Watter een is NIE 'n kenmerk aan die kus nie?`, `Which one is NOT a feature on the coast?`, `Die Augrabies-waterval`, `The Augrabies Falls`, [`Kaappunt op die skiereiland`, `Algoabaai by Gqeberha`, `Mosselbaai aan die suidkus`], [`Cape Point on the peninsula`, `Algoa Bay near Gqeberha`, `Mossel Bay on the south coast`], `Die waterval lê binnelands in die Noord-Kaap.`, `The waterfall lies inland in the Northern Cape.`),
    Q(4, `Jy lees: "Noord-Kaap, aan die Oranjerivier, bekend vir sy gebrul". Watter kenmerk is dit?`, `You read: "Northern Cape, on the Orange River, known for its roar." Which feature is this?`, `Die Augrabies-waterval`, `The Augrabies Falls`, [`Tafelberg by Kaapstad`, `Lake St Lucia in KwaZulu-Natal`, `Algoabaai by Gqeberha`], [`Table Mountain at Cape Town`, `Lake St Lucia in KwaZulu-Natal`, `Algoa Bay at Gqeberha`], `Provinsie plus rivier wys na Augrabies.`, `Province plus river points to Augrabies.`),
    Q(5, `Rivier A val 1 500 m oor 150 km. Rivier B val 1 500 m oor 600 km. Watter een is gemiddeld steiler?`, `River A drops 1 500 m over 150 km. River B drops 1 500 m over 600 km. Which one is steeper on average?`, `Rivier A, want dit daal 10 m per km`, `River A, because it drops 10 m per km`, [`Rivier B, want dit is langer`, `Albei is ewe steil omdat die daling dieselfde is`, `Rivier B, want dit daal 10 m per km`], [`River B, because it is longer`, `Both are equally steep because the drop is the same`, `River B, because it drops 10 m per km`], `1 500 ÷ 150 = 10 en 1 500 ÷ 600 = 2,5 m per km.`, `1 500 ÷ 150 = 10 and 1 500 ÷ 600 = 2.5 m per km.`),
    Q(5, `Thabana Ntlenyana is 3 482 m en Tafelberg 1 086 m. Hoeveel hoër is Thabana Ntlenyana ongeveer?`, `Thabana Ntlenyana is 3 482 m and Table Mountain 1 086 m. About how much higher is Thabana Ntlenyana?`, `Ongeveer 2 400 m`, `About 2 400 m`, [`Ongeveer 4 500 m`, `Ongeveer 1 100 m`, `Ongeveer 3 400 m`], [`About 4 500 m`, `About 1 100 m`, `About 3 400 m`], `3 482 − 1 086 = 2 396, ongeveer 2 400 m.`, `3 482 − 1 086 = 2 396, about 2 400 m.`),
    Q(5, `Swaar somerreën val in die Lesotho-hooglande. Wat gebeur ná 'n paar dae by die Augrabies-waterval?`, `Heavy summer rain falls in the Lesotho highlands. What happens a few days later at the Augrabies Falls?`, `Ekstra water stort oor, en die gebrul groei`, `Extra water pours over, so the roar grows`, [`Die waterval droog skielik heeltemal op`, `Die water begin eerder teen die helling op vloei`, `Die rivier verander in 'n droë sandwoestyn`], [`The waterfall suddenly dries up completely`, `The water begins to flow uphill instead`, `The river changes into a dry sandy desert`], `Die Oranjerivier dra reën uit sy opvanggebied stroomaf.`, `The Orange River carries rain from its catchment downstream.`),
  ],
};
export const UNITS_SA30: Unit[] = [farming, placeNames, features];
