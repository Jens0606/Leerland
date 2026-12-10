// Geography course, units 19–27: fair trade, world climate, rainforests, deserts and conifer forests,
// people in South Africa and the world, earthquakes and floods, transport and tourism, sustainable resources.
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

/** The outline of South Africa on the 400 × 300 canvas (schematic). */
const SA_OUTLINE =
  '30,157 38,178 48,200 56,218 62,236 66,250 69,261 71,268 86,274 102,276 125,271 145,265 180,262 217,261 240,254 264,242 285,229 300,215 318,198 328,183 340,168 350,155 360,140 367,125 358,114 350,104 348,98 348,80 342,58 336,40 334,38 294,34 270,45 250,58 246,64 240,80 237,99 205,103 170,100 140,94 116,90 102,86 102,120 102,150 90,148 75,152 55,150 40,155';

const S = '#333';
/** A month bar chart helper: n bars from x0, width w, base y, heights h[] (px). */
const bars = (x0: number, base: number, w: number, gap: number, hs: number[], fill: string): string =>
  hs.map((h, i) => `<rect x="${x0 + i * (w + gap)}" y="${base - h}" width="${w}" height="${h}" fill="${fill}" stroke="${S}" stroke-width="1"/>`).join('');
/** A temperature polyline over the same bars. */
const line = (x0: number, w: number, gap: number, ys: number[], col: string): string =>
  `<polyline points="${ys.map((y, i) => `${x0 + i * (w + gap) + w / 2},${y}`).join(' ')}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`;

export const UNITS_GEOGRAPHY3: Unit[] = [
  // ───────────── 19 ─────────────
  {
    id: 'geo-regverdige-handel',
    title: B('Regverdige handel', 'Fair trade'),
    blurb: B('Wie kry hoeveel as jy \'n sjokolade koop? Leer wat regverdig is.', 'Who gets how much when you buy a chocolate? Learn what is fair.'),
    pic: 'handshake',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Wat is regverdig?', 'What is fair?'),
        pic: 'handshake',
        text: B(
          'Handel is regverdig as albei kante tevrede is met die ooreenkoms en niemand uitgebuit word nie. Die persoon wat iets maak of kweek (die produsent) moet genoeg betaal word om van te lewe en om sy of haar werk veilig te doen.\n\nHandel is onregverdig as een kant die ander dwing om vir te min te werk, of as die produsent nie \'n keuse het nie.',
          'Trade is fair when both sides are happy with the deal and nobody is taken advantage of. The person who makes or grows something (the producer) must be paid enough to live on and must be able to work safely.\n\nTrade is unfair when one side forces the other to work for too little, or when the producer has no choice.',
        ),
      },
      {
        title: B('Wie kry wat?', 'Who gets what?'),
        diagram: {
          svg:
            '<rect x="0" y="0" width="400" height="300" fill="#fbf6ea"/>' +
            '<rect x="40" y="60" width="19.2" height="50" fill="#f2a28f" stroke="#333" stroke-width="2"/>' +
            '<rect x="59.2" y="60" width="44.8" height="50" fill="#f7d9a8" stroke="#333" stroke-width="2"/>' +
            '<rect x="104" y="60" width="144" height="50" fill="#bcd8f2" stroke="#333" stroke-width="2"/>' +
            '<rect x="248" y="60" width="112" height="50" fill="#cde8bd" stroke="#333" stroke-width="2"/>' +
            '<rect x="40" y="170" width="38.4" height="50" fill="#f2a28f" stroke="#333" stroke-width="2"/>' +
            '<rect x="78.4" y="170" width="44.8" height="50" fill="#f7d9a8" stroke="#333" stroke-width="2"/>' +
            '<rect x="123.2" y="170" width="134.4" height="50" fill="#bcd8f2" stroke="#333" stroke-width="2"/>' +
            '<rect x="257.6" y="170" width="102.4" height="50" fill="#cde8bd" stroke="#333" stroke-width="2"/>' +
            '<path d="M40 130 L360 130 M40 240 L360 240" stroke="#333" stroke-width="2"/>' +
            '<path d="M40 124 L40 136 M360 124 L360 136 M40 234 L40 246 M360 234 L360 246" stroke="#333" stroke-width="2"/>',
          parts: [
            { id: 'a', x: 50, y: 85, name: B('Boer (onregverdig)', 'Farmer (unfair)'), info: B('Voorbeeld: van elke R100 wat aan \'n sjokolade bestee word, kry die kakaoboer net R6.', 'Example: of every R100 spent on a chocolate, the cocoa farmer gets only R6.') },
            { id: 'b', x: 82, y: 85, name: B('Handelaars en skepe', 'Traders and shipping'), info: B('Vervoer, skeepsvrag en tussengangers kry in die voorbeeld R14.', 'Transport, shipping and middlemen get R14 in the example.') },
            { id: 'c', x: 176, y: 85, name: B('Fabriek', 'Factory'), info: B('Die maak van die sjokolade, die verpakking en advertensies: R45 in die voorbeeld.', 'Making the chocolate, the packaging and advertising: R45 in the example.') },
            { id: 'd', x: 304, y: 85, name: B('Winkel', 'Shop'), info: B('Die winkel betaal huur en salarisse en hou R35 oor in die voorbeeld.', 'The shop pays rent and salaries and keeps R35 in the example.') },
            { id: 'e', x: 59, y: 195, name: B('Boer (regverdig)', 'Farmer (fair)'), info: B('By regverdige handel kry die boer in die voorbeeld R12: dubbeld soveel.', 'With fair trade the farmer gets R12 in the example: twice as much.') },
          ],
        },
        text: B(
          'Kyk na twee voorbeelde van waarheen R100 gaan wat jy aan \'n sjokolade bestee. Die getalle is net \'n voorbeeld, maar die patroon is eg: die boer wat die kakaobone kweek, kry dikwels die kleinste deel.\n\nBoeretjies is baie en arm; die groot maatskappye wat koop, is min en sterk. Daarom kan hulle die prys laag druk.',
          'Look at two examples of where R100 goes when you spend it on a chocolate. The numbers are only an example, but the pattern is real: the farmer who grows the cocoa beans often gets the smallest share.\n\nThere are many poor small farmers; the big companies that buy are few and strong. So they can push the price down.',
        ),
        fun: B('Daar word gesê dat meer as die helfte van die wêreld se kakao uit net twee lande in Wes-Afrika kom: Ghana en Ivoorkus.', 'More than half of the world\'s cocoa is said to come from just two countries in West Africa: Ghana and Côte d\'Ivoire.'),
      },
      {
        title: B('Wanneer is handel onregverdig?', 'When is trade unfair?'),
        pic: 'balance-scale',
        text: B(
          'Onregverdige handel kan beteken: baie lae betaling, lang ure, gevaarlike werk sonder beskerming, of kinders wat moet werk in plaas van skool toe te gaan. Dit gebeur gewoonlik wanneer mense so arm is dat hulle enige werk moet aanvaar.\n\nDie koper, ver weg, sien dit nie. Al wat hy sien, is \'n lae prys op die rak.',
          'Unfair trade can mean: very low pay, long hours, dangerous work without protection, or children who have to work instead of going to school. It usually happens when people are so poor that they must accept any work.\n\nThe buyer, far away, does not see this. All he sees is a low price on the shelf.',
        ),
      },
      {
        title: B('Regverdige handel in aksie', 'Fair trade in action'),
        pic: 'seedling',
        text: B(
          'Stel jou \'n koöperasie van koffieboere voor (\'n voorbeeld): hulle sluit saam aan en verkoop as een groep. Saam is hulle sterker en kan \'n beter prys vra.\n\nRegverdige handel het gewoonlik: \'n minimum prys wat die koste dek, \'n ekstra bedrag vir die gemeenskap (vir \'n skool of kliniek), veilige werk en geen kinderarbeid. Die Fairtrade-etiket op \'n pak wys dat dit nagegaan is.',
          'Picture a cooperative of coffee farmers (an example): they join together and sell as one group. Together they are stronger and can ask a better price.\n\nFair trade usually has: a minimum price that covers the costs, an extra amount for the community (for a school or clinic), safe work and no child labour. The Fairtrade label on a pack shows that this was checked.',
        ),
      },
      {
        title: B('Jy as koper', 'You as a buyer'),
        pic: 'shopping-cart',
        text: B(
          'Elke keer as jy iets koop, stem jy as\'t ware oor hoe dinge gemaak word. Jy kan:\n• etikette soek, soos Fairtrade;\n• vra waar iets vandaan kom;\n• plaaslike produkte van mense wat jy ken, koop.\n\nTog is \'n etiket nie \'n towerstaffie nie. Goeie kopers kyk ook na ander bronne en vra: wie sê dit is regverdig, en kan ek dit nagaan?',
          'Every time you buy something, you are in a way voting on how things are made. You can:\n• look for labels such as Fairtrade;\n• ask where something comes from;\n• buy local products from people you know.\n\nBut a label is not a magic wand. Good buyers also look at other sources and ask: who says this is fair, and can I check it?',
        ),
      },
    ],
    asks: [
      Q(1, 'Wie is die produsent van kakao?', 'Who is the producer of cocoa?', 'Die boer wat die kakaobone kweek', 'The farmer who grows the cocoa beans', ['Die kassier by die winkel', 'Die kind wat die sjokolade eet', 'Die vragmotorbestuurder'], ['The cashier at the shop', 'The child who eats the chocolate', 'The truck driver'], 'Die produsent maak of kweek die ding wat verkoop word.', 'The producer makes or grows the thing that is sold.', 'chocolate-bar'),
      Q(1, 'Handel is regverdig as…', 'Trade is fair when…', 'albei kante tevrede is en niemand uitgebuit word nie', 'both sides are happy and nobody is taken advantage of', ['net die koper tevrede is', 'die prys so laag moontlik is', 'net die winkel wins maak'], ['only the buyer is happy', 'the price is as low as possible', 'only the shop makes a profit'], 'Regverdig beteken albei kante maak \'n eerlike ooreenkoms.', 'Fair means both sides make an honest deal.'),
      Q(1, 'Waarvoor staan die Fairtrade-etiket op \'n pak?', 'What does the Fairtrade label on a pack show?', 'Dat die produk volgens regverdige handelsreëls gemaak is', 'That the product was made following fair-trade rules', ['Dat die produk gratis is', 'Dat die produk net in Suid-Afrika gemaak is', 'Dat die produk nooit duur is nie'], ['That the product is free', 'That the product was made only in South Africa', 'That the product is never expensive'], 'Die etiket wys dat die reëls nagegaan is.', 'The label shows that the rules were checked.'),
      Q(1, 'Watter een is \'n teken van onregverdige handel?', 'Which one is a sign of unfair trade?', 'Kinders wat moet werk in plaas van skool toe te gaan', 'Children who must work instead of going to school', ['Werkers wat veilige skoene dra', 'Boere wat \'n minimum prys kry', 'Werkers wat vir hul werk betaal word'], ['Workers wearing safe shoes', 'Farmers who get a minimum price', 'Workers who are paid for their work'], 'Kinders hoort in die skool, nie in gevaarlike werk nie.', 'Children belong in school, not in dangerous work.'),
      Q(2, 'In die voorbeeld kry die kakaoboer R6 van elke R100. Wie kry die meeste?', 'In the example the cocoa farmer gets R6 of every R100. Who gets the most?', 'Die fabriek, met R45', 'The factory, with R45', ['Die boer, met R6', 'Die winkel, met R5', 'Die skip, met R14'], ['The farmer, with R6', 'The shop, with R5', 'The ship, with R14'], 'In die voorbeeld is R45 die grootste deel; dit gaan na die fabriek.', 'In the example R45 is the biggest share; it goes to the factory.'),
      Q(2, 'Hoekom kan groot maatskappye die prys laag druk?', 'Why can big companies push the price down?', 'Daar is baie arm boeretjies en min groot kopers, so die boere het min keuse', 'There are many poor small farmers and few big buyers, so the farmers have little choice', ['Omdat kakao in die winkel gratis groei', 'Omdat boere nie wil verkoop nie', 'Omdat die wet sê die prys moet laag wees'], ['Because cocoa grows free in the shop', 'Because farmers do not want to sell', 'Because the law says the price must be low'], 'Wie min keuse het, moet maklik die prys van die sterk koper aanvaar.', 'Someone with little choice must usually accept the strong buyer\'s price.'),
      Q(2, 'Wat is \'n koöperasie?', 'What is a cooperative?', 'Mense wat saamwerk en as een groep verkoop', 'People who work together and sell as one group', ['\'n Winkel wat net uit die buiteland invoer', '\'n Fabriek wat net masjiene gebruik', '\'n Belasting wat boere moet betaal'], ['A shop that only imports from abroad', 'A factory that only uses machines', 'A tax that farmers must pay'], 'Saam is klein produsente sterker as alleen.', 'Together small producers are stronger than alone.'),
      Q(2, 'Wat doen die ekstra bedrag in regverdige handel gewoonlik?', 'What does the extra amount in fair trade usually pay for?', 'Dinge vir die gemeenskap, soos \'n skool of kliniek', 'Things for the community, such as a school or clinic', ['Die winkel se advertensies', 'Duurder verpakking', 'Die koper se vakansie'], ['The shop\'s advertising', 'Fancier packaging', 'The buyer\'s holiday'], 'Die ekstra geld word deur die gemeenskap self vir gemeenskapsbehoeftes gebruik.', 'The community itself uses the extra money for its needs.'),
      Q(2, 'Watter een is \'n voorbeeld van \'n gevaarlike werkplek?', 'Which one is an example of a dangerous workplace?', 'Werkers sonder beskerming by gevaarlike masjiene', 'Workers without protection at dangerous machines', ['Werkers met helms en handskoene', 'Werkers wat gereeld rus', 'Werkers met \'n kontrak'], ['Workers with helmets and gloves', 'Workers who rest regularly', 'Workers with a contract'], 'Veilige werk beteken beskerming en rus.', 'Safe work means protection and rest.'),
      Q(2, 'Hoekom aanvaar arm mense soms baie lae betaling?', 'Why do poor people sometimes accept very low pay?', 'Hulle het kos en geld nodig en het min ander keuses', 'They need food and money and have few other choices', ['Hulle hou van lang ure', 'Hulle weet nie wat geld is nie', 'Die wet dwing hulle om gratis te werk'], ['They like long hours', 'They do not know what money is', 'The law forces them to work for free'], 'Armoede beperk keuses; dit maak uitbuiting makliker.', 'Poverty limits choices; that makes exploitation easier.'),
      Q(3, 'Een boer verkoop alleen aan \'n groot maatskappy. \'n Ander boer is lid van \'n koöperasie. Wie kan waarskynlik \'n beter prys kry, en hoekom?', 'One farmer sells alone to a big company. Another is a member of a cooperative. Who can probably get a better price, and why?', 'Die lid van die koöperasie, want die groep is sterker en het meer om te verkoop', 'The cooperative member, because the group is stronger and has more to sell', ['Die alleen boer, want die maatskappy wil kleiner boere hê', 'Albei dieselfde, want die maatskappy besluit alles', 'Die alleen boer, want koöperasies verbied hoë pryse'], ['The lone farmer, because the company prefers smaller farmers', 'Both the same, because the company decides everything', 'The lone farmer, because cooperatives forbid high prices'], 'In \'n groep het produsente meer krag om te onderhandel.', 'In a group, producers have more power to bargain.'),
      Q(3, 'In die voorbeeld verdubbel die boer se deel van R6 na R12. Hoeveel meer is dit vir elke R100?', 'In the example the farmer\'s share doubles from R6 to R12. How much more is that for every R100?', 'R6', 'R6', ['R12', 'R18', 'R2'], ['R12', 'R18', 'R2'], '12 − 6 = 6. Dit is dubbeld, maar nog steeds net \'n klein deel van die prys.', '12 − 6 = 6. It is double, but still only a small part of the price.'),
      Q(3, 'Watter van hierdie is die beste rede om \'n etiket nie blindelings te vertrou nie?', 'Which of these is the best reason not to trust a label blindly?', 'Ons moet vra wie dit nagegaan het en dit met ander bronne vergelyk', 'We should ask who checked it and compare with other sources', ['Etikette is altyd leuens', 'Etikette is net vir duur goed', 'Gedrukte woorde is nooit waar nie'], ['Labels are always lies', 'Labels are only for expensive goods', 'Printed words are never true'], 'Goeie kopers gebruik meer as een bron.', 'Good buyers use more than one source.'),
      Q(3, 'Waarom is kinderarbeid \'n probleem vir die toekoms?', 'Why is child labour a problem for the future?', 'Kinders wat nie skool toe gaan nie, leer minder en het later minder keuses', 'Children who do not go to school learn less and have fewer choices later', ['Kinders word te sterk', 'Kinders vergeet hoe om te speel', 'Dit maak die produk te goedkoop om te verkoop'], ['Children become too strong', 'Children forget how to play', 'It makes the product too cheap to sell'], 'Onderwys open deure vir later werk.', 'Education opens doors for later work.'),
      Q(3, 'Die ekstra Fairtrade-geld word deur die dorp self besluit. Watter gebruik is die logiesste?', 'The town itself decides how to use the extra Fairtrade money. Which use is the most sensible?', 'Skoon water en \'n kliniek vir almal in die dorp', 'Clean water and a clinic for everyone in the town', ['Die kassier se ekstra loon in \'n ver winkel', 'Aankope wat net die burgemeester bevoordeel', 'Alles in \'n bank in \'n ander land sit'], ['The extra wage of a cashier in a far-away shop', 'Purchases that only benefit the mayor', 'Putting everything into a bank in another country'], 'Die geld is bedoel om almal in die gemeenskap te help.', 'The money is meant to help everyone in the community.'),
      Q(3, 'Wat is \'n minimum prys?', 'What is a minimum price?', 'Die laagste prys waarvoor die produsent mag verkoop, wat sy koste dek', 'The lowest price the producer may sell for, which covers his costs', ['Die hoogste prys wat \'n winkel mag vra', 'Die prys van die goedkoopste produk in die winkel', 'Die prys wat die koper self besluit'], ['The highest price a shop may ask', 'The price of the cheapest product in the shop', 'The price the buyer decides alone'], 'Die minimum prys is \'n vloer waaronder die prys nie mag sak nie.', 'The minimum price is a floor that the price may not go under.'),
      Q(4, 'Twee sjokolades kos dieselfde. Een het \'n Fairtrade-etiket, die ander nie. Wat kan jy sonder om te raai sê?', 'Two chocolates cost the same. One has a Fairtrade label, the other does not. What can you say without guessing?', 'Dat net die een met die etiket nagegaan is vir regverdige reëls; van die ander weet ons nie', 'That only the one with the label was checked for fair rules; about the other we do not know', ['Dat die ander een sekerlik onregverdig is', 'Dat die een met die etiket gratis gekweek is', 'Dat albei presies dieselfde boer het'], ['That the other one is certainly unfair', 'That the one with the label was grown for free', 'That both have exactly the same farmer'], 'Geen etiket beteken nie "onregverdig" nie, net "nie nagegaan nie".', 'No label does not mean "unfair", only "not checked".'),
      Q(4, 'Op \'n voorbeeld-pak koffie van R80 kry die boer 5%. Hoeveel rand kry hy? (Wys jou werk.)', 'On an example pack of coffee costing R80 the farmer gets 5%. How many rand is that? (Show your working.)', 'R4', 'R4', ['R5', 'R16', 'R0,40'], ['R5', 'R16', 'R0,40'], '5% van 80 = 80 ÷ 100 × 5 = 0,80 × 5 = R4.', '5% of 80 = 80 ÷ 100 × 5 = 0,80 × 5 = R4.'),
      Q(4, 'Verduidelik: hoekom help dit nie net om die boer meer te betaal as die werkers van die plaas steeds onveilig werk nie?', 'Explain: why does paying only the farmer more not help if the farm\'s workers still work unsafely?', 'Regverdig beteken ook veilige werk en billike loon vir die werkers, nie net \'n goeie prys nie', 'Fair also means safe work and fair pay for the workers, not just a good price', ['Omdat werkers nie geld nodig het nie', 'Omdat veilige werk net vir groot maatskappye is', 'Omdat die prys dan te hoog sou wees'], ['Because workers do not need money', 'Because safe work is only for big companies', 'Because the price would then be too high'], 'Regverdige handel dek die hele ketting tot by die werkers.', 'Fair trade covers the whole chain, down to the workers.'),
      Q(4, 'Lees: "Hierdie T-hemp kos net R30!" Wat is die slimste vraag om te vra?', 'Read: "This T-shirt costs only R30!" What is the cleverest question to ask?', 'Wie het dit gemaak en hoeveel is hulle betaal as dit so goedkoop is?', 'Who made it, and how much were they paid if it is so cheap?', ['Hoekom is dit nie nog goedkoper nie?', 'Watter kleur is die duurste?', 'Hoeveel kan ek vir R30 weggooi?'], ['Why is it not even cheaper?', 'Which colour is the dearest?', 'How many can I throw away for R30?'], 'Baie lae pryse kan beteken die werkers kry baie min.', 'Very low prices can mean the workers get very little.'),
      Q(4, 'Wat is die voordeel van "kies plaaslik" om meer regverdig te koop?', 'What is a benefit of "choose local" for buying more fairly?', 'Jy kan die maker ken en self sien hoe dit gemaak word', 'You may know the maker and see for yourself how it is made', ['Plaaslik is altyd goedkoper', 'Plaaslik beteken geen werkers nodig nie', 'Plaaslike produkte het nooit probleme nie'], ['Local is always cheaper', 'Local means no workers are needed', 'Local products never have problems'], 'Nabyheid maak nagaan makliker, maar dit is nie \'n waarborg nie.', 'Closeness makes checking easier, but it is not a guarantee.'),
      Q(5, 'In die voorbeeld styg die boer se deel van R6 na R12 en die fabriek se deel daal van R45 na R42. Wat sê dit oor regverdige handel?', 'In the example the farmer\'s share rises from R6 to R12 and the factory\'s drops from R45 to R42. What does this say about fair trade?', 'Dit verskuif \'n bietjie geld van die ketting na die boer, sonder dat die prys van R100 hoef te styg', 'It shifts a little money in the chain to the farmer, without the R100 price having to rise', ['Dit maak die sjokolade onmoontlik duur', 'Dit gee die boer al die geld', 'Dit verwyder die fabriek uit die ketting'], ['It makes the chocolate impossibly expensive', 'It gives the farmer all the money', 'It removes the factory from the chain'], 'Die prys bly R100, maar die deel van die boer verdubbel.', 'The price stays R100, but the farmer\'s share doubles.'),
      Q(5, 'Koper A koop altyd die goedkoopste. Koper B betaal liewer R10 meer vir Fairtrade. Watter stelling is eerlik?', 'Buyer A always buys the cheapest. Buyer B prefers to pay R10 more for Fairtrade. Which statement is honest?', 'Koper B kies dalk meer regverdigheid vir \'n hoër prys, maar sy moet steeds die etiket se bron kan vertrou', 'Buyer B may be choosing more fairness at a higher price, but she must still be able to trust the label\'s source', ['Koper B is altyd arm', 'Koper A skaad niemand nie', 'Etikette verander niks'], ['Buyer B is always poor', 'Buyer A harms nobody', 'Labels change nothing'], 'Keuses het koste en voordele; die etiket moet geloofwaardig wees.', 'Choices have costs and benefits; the label must be believable.'),
      Q(5, 'Waarom is die regverdige-handel-patroon van "baie klein produsente, min groot kopers" nie net by sjokolade nie, maar ook by koffie, tee en klere?', 'Why is the fair-trade pattern of "many small producers, few big buyers" found not only in chocolate but also in coffee, tea and clothes?', 'Baie produkte word deur arm boere of werkers gemaak maar deur groot maatskappye in ryk lande gekoop', 'Many products are made by poor farmers or workers but bought by big companies in rich countries', ['Omdat net sjokolade, koffie en klere bestaan', 'Omdat alle maatskappye klein is', 'Omdat boere nooit wil saamwerk nie'], ['Because only chocolate, coffee and clothes exist', 'Because all companies are small', 'Because farmers never want to cooperate'], 'Dieselfde magsverskil kom in baie bedrywe voor.', 'The same imbalance of power occurs in many industries.'),
    ],
  },
  // ───────────── 20 ─────────────
  {
    id: 'geo-klimaat-wereld',
    title: B('Klimaatstreke van die wêreld', 'Climate zones of the world'),
    blurb: B('Waarom is dit somer in Desember by ons maar winter in Kanada?', 'Why is it summer in December here but winter in Canada?'),
    pic: 'thermometer',
    ages: ['9-11'],
    pages: [
      {
        title: B('Weer of klimaat?', 'Weather or climate?'),
        pic: 'cloud-with-rain',
        text: B(
          'Weer is wat die lug nou of vandag doen: dit reën, dis 30 °C, die wind waai. Dit verander van uur tot uur en van dag tot dag.\n\nKlimaat is die gewone weer van \'n plek oor baie jare: gemiddeld hoe warm en hoe nat dit gewoonlik in elke seisoen is. Een warm dag in Junie verander nie Kaapstad se klimaat nie.\n\nOm klimaat te ken, meet mense die weer jare lank en bereken gemiddeldes.',
          'Weather is what the air is doing now or today: it is raining, it is 30 °C, the wind is blowing. It changes from hour to hour and day to day.\n\nClimate is the usual weather of a place over many years: on average how warm and how wet it normally is in each season. One warm day in June does not change Cape Town\'s climate.\n\nTo know a climate, people measure the weather for many years and work out averages.',
        ),
      },
      {
        title: B('Warm, gematig en koud', 'Warm, temperate and cold'),
        diagram: {
          svg:
            '<rect x="20" y="40" width="360" height="29" fill="#dcecf7"/>' +
            '<rect x="20" y="69" width="360" height="52" fill="#d8ecc4"/>' +
            '<rect x="20" y="121" width="360" height="58" fill="#f9d9a6"/>' +
            '<rect x="20" y="179" width="360" height="52" fill="#d8ecc4"/>' +
            '<rect x="20" y="231" width="360" height="29" fill="#dcecf7"/>' +
            '<polygon points="194,106 210,105 232,112 234,116 243,135 251,136 240,154 240,168 235,180 232,186 220,193 217,187 212,171 209,152 210,144 192,145 183,133 183,124 190,113" fill="#efe5d0" stroke="#333" stroke-width="2" stroke-linejoin="round"/>' +
            '<path d="M20 69 L380 69 M20 121 L380 121 M20 179 L380 179 M20 231 L380 231" stroke="#333" stroke-width="1.5" stroke-dasharray="6 4"/>' +
            '<path d="M20 150 L380 150" stroke="#c0392b" stroke-width="2.5"/>' +
            '<circle cx="225" cy="185" r="5" fill="#e74c3c" stroke="#333" stroke-width="2"/>' +
            '<rect x="20" y="40" width="360" height="220" fill="none" stroke="#333" stroke-width="2"/>',
          parts: [
            { id: 'cold-n', x: 70, y: 55, name: B('Koue streek (noord)', 'Cold region (north)'), info: B('Naby die Noordpool: baie lang, koue winters en kort, koel somers.', 'Near the North Pole: very long, cold winters and short, cool summers.') },
            { id: 'temp-n', x: 70, y: 95, name: B('Gematigde streek (noord)', 'Temperate region (north)'), info: B('Tussen warm en koud, met vier duidelike seisoene. Europa en groot dele van Noord-Amerika.', 'Between warm and cold, with four clear seasons. Europe and much of North America.') },
            { id: 'tropics', x: 70, y: 135, name: B('Warm streek (tropies)', 'Warm region (tropics)'), info: B('Tussen die Kreefkeerkring en die Steenbokkeerkring. Die son staan hoog, so dit is warm die hele jaar.', 'Between the Tropic of Cancer and the Tropic of Capricorn. The sun stands high, so it is warm all year.') },
            { id: 'eq', x: 330, y: 150, name: B('Ewenaar (0°)', 'Equator (0°)'), info: B('Die rooi lyn om die middel van die aarde. Hier is dit die warmste.', 'The red line around the middle of the Earth. It is warmest here.') },
            { id: 'sa', x: 225, y: 185, name: B('Suid-Afrika', 'South Africa'), info: B('Net suid van die Steenbokkeerkring, in die suidelike gematigde streek.', 'Just south of the Tropic of Capricorn, in the southern temperate region.') },
            { id: 'cold-s', x: 330, y: 245, name: B('Koue streek (suid)', 'Cold region (south)'), info: B('Rondom die Suidpool: Antarktika is die koudste plek op aarde.', 'Around the South Pole: Antarctica is the coldest place on Earth.') },
          ],
        },
        text: B(
          'Die son se strale tref die aarde by die Ewenaar byna reguit van bo, en by die pole skuins. Reguit strale verhit meer, daarom is dit naby die Ewenaar warm en naby die pole koud.\n\nDie wêreld het dus streke: warm (die tropiese streek), gematig (tussen warm en koud) en koud (naby die pole). Suid-Afrika lê meestal in die gematigde streek.',
          'The sun\'s rays hit the Earth almost straight from above at the Equator, and at a slant at the poles. Straight rays heat more, so it is warm near the Equator and cold near the poles.\n\nSo the world has zones: warm (the tropical zone), temperate (between warm and cold) and cold (near the poles). South Africa lies mostly in the temperate zone.',
        ),
        fun: B('Die Kreefkeerkring en Steenbokkeerkring lê by ongeveer 23,5° noord en suid. Daar staan die middagson een keer per jaar reg bo-oor.', 'The Tropic of Cancer and the Tropic of Capricorn lie at about 23.5° north and south. At noon the sun is straight overhead there once a year.'),
      },
      {
        title: B('Seisoene wissel', 'The seasons swap'),
        pic: 'globe-showing-europe-africa',
        text: B(
          'Die aarde se as is geskuins, so die noordelike en suidelike halfrond kry om die beurt meer son. In Januarie neig die suidelike halfrond na die son: dis somer in Suid-Afrika en Australië, maar winter in Kanada en Rusland.\n\nIn Julie is dit andersom. Op \'n Januarie-temperatuurkaart is die suide dus warmer, op \'n Julie-kaart die noorde.\n\nNaby die Ewenaar verander die temperatuur oor die jaar amper nie.',
          'The Earth\'s axis is tilted, so the northern and southern hemispheres take turns getting more sun. In January the southern hemisphere leans towards the sun: it is summer in South Africa and Australia, but winter in Canada and Russia.\n\nIn July it is the other way round. On a January temperature map the south is therefore warmer, on a July map the north.\n\nNear the Equator the temperature hardly changes through the year.',
        ),
      },
      {
        title: B('Nat en droog: lees \'n klimaatgrafiek', 'Wet and dry: reading a climate graph'),
        diagram: {
          svg:
            '<rect x="0" y="0" width="400" height="300" fill="#fbf6ea"/>' +
            '<path d="M55 20 L55 130 L340 130 M55 160 L55 270 L340 270" fill="none" stroke="#333" stroke-width="2"/>' +
            bars(60, 130, 18, 5, [10.5, 11.9, 14, 28, 45.5, 56, 59.5, 49, 31.5, 24.5, 17.5, 14], '#9cc7ea') +
            line(60, 18, 5, [63, 63, 66, 72, 82, 88, 92, 88, 85, 79, 72, 66], '#e74c3c') +
            bars(60, 270, 18, 5, [87.5, 59.5, 56, 35, 10.5, 5.6, 4.9, 4.2, 17.5, 49, 70, 77], '#9cc7ea') +
            line(60, 18, 5, [206, 208, 212, 222, 233, 243, 241, 233, 222, 216, 212, 208], '#e74c3c'),
          parts: [
            { id: 'ct-rain', x: 207, y: 62, name: B('Kaapstad: nat winters', 'Cape Town: wet winters'), info: B('Kaapstad kry die meeste reën in Mei tot Augustus, en droë, warm somers. Dit is \'n Mediterreense klimaat. (Benaderde gemiddeldes.)', 'Cape Town gets most of its rain from May to August, and has dry, warm summers. This is a Mediterranean climate. (Approximate averages.)') },
            { id: 'ct-temp', x: 72, y: 54, name: B('Kaapstad: temperatuur', 'Cape Town: temperature'), info: B('Die rooi lyn is die gemiddelde temperatuur: ongeveer 21 °C in Januarie en 12 °C in Julie.', 'The red line is the average temperature: about 21 °C in January and 12 °C in July.') },
            { id: 'jo-rain', x: 69, y: 174, name: B('Johannesburg: nat somers', 'Johannesburg: wet summers'), info: B('Johannesburg kry sy reën in die somer (Oktober tot Maart), dikwels as middag-donderstorms.', 'Johannesburg gets its rain in summer (October to March), often as afternoon thunderstorms.') },
            { id: 'jo-dry', x: 207, y: 245, name: B('Johannesburg: droë winter', 'Johannesburg: dry winter'), info: B('Van Mei tot Augustus val byna geen reën nie, en nagte is koud.', 'From May to August almost no rain falls, and nights are cold.') },
            { id: 'jo-temp', x: 138, y: 214, name: B('Johannesburg: temperatuur', 'Johannesburg: temperature'), info: B('Rooi lyn: ongeveer 20 °C in Januarie en 10 °C in Julie.', 'Red line: about 20 °C in January and 10 °C in July.') },
          ],
        },
        text: B(
          'Hier is twee klimaatgrafieke (benaderde gemiddeldes): Kaapstad bo, Johannesburg onder. Die blou stawe wys die reën per maand, die rooi lyn die temperatuur. Die maande loop van Januarie (links) tot Desember (regs).\n\nKaapstad het winterreën; Johannesburg het somerreën. Twee plekke op ongeveer dieselfde breedtegraad kan dus verskillende klimate hê.',
          'Here are two climate graphs (approximate averages): Cape Town on top, Johannesburg below. The blue bars show the rain per month, the red line the temperature. The months run from January (left) to December (right).\n\nCape Town has winter rain; Johannesburg has summer rain. Two places at about the same latitude can therefore have different climates.',
        ),
      },
      {
        title: B('Kaarte saam lees', 'Reading maps together'),
        pic: 'world-map',
        text: B(
          'Een kaart vertel nie alles nie. Slim kaartlesers kyk na meer as een kaart: \'n temperatuurkaart vir Januarie en Julie en \'n kaart van jaarlikse reënval. Dit heet kruisverwysing.\n\nVoorbeeld: waar dit warm is én baie reën val (naby die Ewenaar) kan reënwoude groei. Waar dit warm is maar byna nooit reën nie, is daar woestyn.\n\nVoordat jy \'n kaart lees, kyk altyd na die sleutel: dit wys wat elke kleur beteken.',
          'One map does not tell everything. Clever map readers look at more than one map: a temperature map for January and July and a map of yearly rainfall. This is called cross-referencing.\n\nExample: where it is warm and a lot of rain falls (near the Equator), rainforests can grow. Where it is warm but it almost never rains, there is desert.\n\nBefore you read a map, always look at the key: it shows what each colour means.',
        ),
      },
    ],
    asks: [
      Q(1, 'Wat is die verskil tussen weer en klimaat?', 'What is the difference between weather and climate?', 'Weer is hoe die lug nou is; klimaat is die gewone weer oor baie jare', 'Weather is how the air is now; climate is the usual weather over many years', ['Weer is vir warm plekke; klimaat is vir koue plekke', 'Weer is oor jare; klimaat is net vir vandag', 'Daar is geen verskil nie'], ['Weather is for warm places; climate is for cold places', 'Weather is over years; climate is only for today', 'There is no difference'], 'Klimaat is die langtermyn-gemiddelde van weer.', 'Climate is the long-term average of weather.'),
      Q(1, 'Waar is dit gewoonlik die warmste op aarde?', 'Where is it usually warmest on Earth?', 'Naby die Ewenaar', 'Near the Equator', ['By die Noordpool', 'By die Suidpool', 'Op hoë berge'], ['At the North Pole', 'At the South Pole', 'On high mountains'], 'Naby die Ewenaar tref die son se strale amper reguit van bo.', 'Near the Equator the sun\'s rays hit almost straight from above.'),
      Q(1, 'Waar dit koud is naby die pole, noem ons die streek…', 'The region near the poles, where it is cold, is called…', 'die koue streek', 'the cold zone', ['die tropiese streek', 'die woestynstreek', 'die reënwoudstreek'], ['the tropical zone', 'the desert zone', 'the rainforest zone'], 'Naby die pole is dit die koudste.', 'It is coldest near the poles.'),
      Q(1, 'Wat wys die sleutel (legende) van \'n kaart?', 'What does the key (legend) of a map show?', 'Wat die kleure en tekens beteken', 'What the colours and signs mean', ['Hoe ver die kaart gemaak is', 'Wie die kaart gekoop het', 'Watter maand dit is'], ['How far the map was made', 'Who bought the map', 'Which month it is'], 'Sonder die sleutel kan jy nie die kleure lees nie.', 'Without the key you cannot read the colours.'),
      Q(2, 'Dit is 12 Januarie en dit reën in Durban. Is dit weer of klimaat?', 'It is 12 January and it is raining in Durban. Is that weather or climate?', 'Weer: dit beskryf net die dag', 'Weather: it describes only that day', ['Klimaat: dit beskryf Durban vir altyd', 'Albei dieselfde', 'Geen een nie'], ['Climate: it describes Durban for all time', 'Both the same', 'Neither'], 'Een dag se toestand is weer.', 'The condition on one day is weather.'),
      Q(2, 'In Januarie is dit somer in Suid-Afrika. Wat is dit in Kanada?', 'In January it is summer in South Africa. What is it in Canada?', 'Winter', 'Winter', ['Somer', 'Lente', 'Altyd dieselfde as hier'], ['Summer', 'Spring', 'Always the same as here'], 'Kanada lê op die noordelike halfrond, waar seisoene omgekeer is.', 'Canada lies in the northern hemisphere, where the seasons are reversed.'),
      Q(2, 'Waarom is dit by die pole koud?', 'Why is it cold at the poles?', 'Die son se strale tref die aarde skuins en versprei oor \'n groter oppervlak', 'The sun\'s rays hit the Earth at a slant and spread over a bigger area', ['Die son skyn daar nooit nie', 'Die pole is die verste van die maan', 'Daar is geen lug daar nie'], ['The sun never shines there', 'The poles are furthest from the moon', 'There is no air there'], 'Skuins strale versprei hul hitte oor meer grond.', 'Slanting rays spread their heat over more ground.'),
      Q(2, 'Wat meet die blou stawe op \'n klimaatgrafiek soos die een van Kaapstad?', 'What do the blue bars measure on a climate graph like the one for Cape Town?', 'Die reën in elke maand', 'The rain in each month', ['Die wind in elke maand', 'Die aantal toeriste', 'Die hoogte van berge'], ['The wind in each month', 'The number of tourists', 'The height of mountains'], 'Die stawe is reënval, die lyn is temperatuur.', 'The bars are rainfall, the line is temperature.'),
      Q(2, 'In watter seisoen kry Kaapstad die meeste reën?', 'In which season does Cape Town get the most rain?', 'Winter', 'Winter', ['Somer', 'Lente', 'Dit reën elke maand ewe veel'], ['Summer', 'Spring', 'It rains equally every month'], 'Kaapstad het winterreën, van ongeveer Mei tot Augustus.', 'Cape Town has winter rain, from about May to August.'),
      Q(2, 'Waar is die seisoene byna dieselfde die hele jaar?', 'Where are the seasons almost the same all year?', 'Naby die Ewenaar', 'Near the Equator', ['Naby die pole', 'In Europa', 'In die gematigde streek'], ['Near the poles', 'In Europe', 'In the temperate zone'], 'Naby die Ewenaar verander die son se hoogte min oor die jaar.', 'Near the Equator the sun\'s height changes little over the year.'),
      Q(3, 'Op \'n grafiek is Julie se reën 85 mm en Januarie s\'n 15 mm. Watter plek kan dit wees?', 'On a graph July\'s rain is 85 mm and January\'s is 15 mm. Which place could this be?', 'Kaapstad', 'Cape Town', ['Johannesburg', 'Skukuza', 'Die Sahara'], ['Johannesburg', 'Skukuza', 'The Sahara'], 'Natter in Julie as in Januarie = winterreën.', 'Wetter in July than in January = winter rain.'),
      Q(3, 'Waarom het Johannesburg en Kaapstad verskillende klimate al lê hulle op min of meer dieselfde breedte?', 'Why do Johannesburg and Cape Town have different climates although they lie at about the same latitude?', 'Hulle is by verskillende winde, seë en hoogtes: reën kom uit verskillende rigtings en tye', 'They have different winds, seas and heights: rain comes from different directions and times', ['Omdat die son net oor Johannesburg skyn', 'Omdat die aarde nie ronde is nie', 'Omdat een in die noorde lê'], ['Because the sun shines only on Johannesburg', 'Because the Earth is not round', 'Because one lies in the north'], 'Wind, see en hoogte beïnvloed die klimaat, nie net breedte nie.', 'Wind, sea and height affect climate, not only latitude.'),
      Q(3, 'Hoe is Moskou in Julie, volgens \'n Julie-temperatuurkaart?', 'According to a July temperature map, what is Moscow like in July?', 'Warm, want dit is somer op die noordelike halfrond', 'warm, because it is summer in the northern hemisphere', ['Baie koud, want dit is winter', 'Presies so warm as Durban', 'Altyd bevrore'], ['very cold, because it is winter', 'Exactly as warm as Durban', 'Always frozen'], 'In Julie neig die noordelike halfrond na die son.', 'In July the northern hemisphere leans towards the sun.'),
      Q(3, 'Wat is die beste manier om \'n plek se klimaat te ken?', 'What is the best way to know a place\'s climate?', 'Die weer jare lank meet en gemiddeldes bereken', 'Measure the weather for years and work out averages', ['Een dag se temperatuur meet', 'Vra net die toeriste', 'Kyk na die wolke van vandag'], ['Measure one day\'s temperature', 'Ask only the tourists', 'Look at today\'s clouds'], 'Klimaat is \'n gemiddelde oor lang tyd.', 'Climate is an average over a long time.'),
      Q(3, 'Watter streek lê tussen die Kreefkeerkring en die Steenbokkeerkring?', 'Which zone lies between the Tropic of Cancer and the Tropic of Capricorn?', 'Die tropiese (warm) streek', 'The tropical (warm) zone', ['Die koue streek', 'Die gematigde streek', 'Die poolstreek'], ['The cold zone', 'The temperate zone', 'The polar zone'], 'Die tropiese streek omring die Ewenaar.', 'The tropical zone surrounds the Equator.'),
      Q(3, 'Waar sou jy \'n warm somer en \'n koue winter met vier duidelike seisoene verwag?', 'Where would you expect a warm summer, a cold winter and four clear seasons?', 'In die gematigde streek, soos Europa', 'In the temperate zone, such as Europe', ['By die Ewenaar', 'By die Suidpool', 'In die middel van die Sahara'], ['At the Equator', 'At the South Pole', 'In the middle of the Sahara'], 'Gematigde streke het vier duidelike seisoene.', 'Temperate zones have four clear seasons.'),
      Q(4, 'Plek X is die hele jaar 27 °C en kry elke maand baie reën. Plek Y is 30 °C en kry byna geen reën nie. Watter plantegroei pas by elk?', 'Place X is 27 °C all year and gets a lot of rain each month. Place Y is 30 °C and gets almost no rain. Which vegetation suits each?', 'X: reënwoud; Y: woestyn', 'X: rainforest; Y: desert', ['X: woestyn; Y: reënwoud', 'Albei: reënwoud', 'X: koue naaldbos; Y: reënwoud'], ['X: desert; Y: rainforest', 'Both: rainforest', 'X: cold conifer forest; Y: rainforest'], 'Warm en nat gee reënwoud; warm en droog gee woestyn.', 'Warm and wet gives rainforest; warm and dry gives desert.'),
      Q(4, 'Johannesburg het in Desember 110 mm reën en in Junie 8 mm. Hoeveel keer meer reën kry dit in Desember, ongeveer?', 'Johannesburg has 110 mm of rain in December and 8 mm in June. About how many times more rain is that in December? (Show working.)', 'Ongeveer 14 keer', 'About 14 times', ['Ongeveer 2 keer', 'Ongeveer 102 keer', 'Ongeveer 3 keer'], ['About 2 times', 'About 102 times', 'About 3 times'], '110 ÷ 8 ≈ 13,75, ongeveer 14.', '110 ÷ 8 ≈ 13.75, about 14.'),
      Q(4, 'Hoekom kan \'n Januarie-kaart en \'n Julie-kaart van dieselfde plek baie anders lyk, terwyl die plek nie beweeg het nie?', 'Why can a January map and a July map of the same place look very different, even though the place has not moved?', 'Die aarde se as is geskuins, so die seisoene verander, en dus die temperatuur', 'The Earth\'s axis is tilted, so the seasons change, and so does the temperature', ['Omdat die kaartmakers nie opgelet het nie', 'Omdat die Ewenaar beweeg', 'Omdat die see in Julie verdwyn'], ['Because the mapmakers did not pay attention', 'Because the Equator moves', 'Because the sea disappears in July'], 'Die kanteling van die aarde veroorsaak seisoene.', 'The tilt of the Earth causes seasons.'),
      Q(4, 'Twee stede lê albei by 34° suid. Een kry reën in die winter, die ander in die somer. Wat kan dit verklaar?', 'Two cities both lie at 34° south. One gets rain in winter, the other in summer. What can explain this?', 'Verskillende winde en seestrome en hoe naby aan die kus hulle lê', 'Different winds, sea currents and how close to the coast they lie', ['Net toeval, niks verklaar dit', 'Een lê op \'n ander planeet', 'Die son skyn net op een van hulle'], ['Pure chance, nothing explains it', 'One lies on another planet', 'The sun shines only on one of them'], 'Breedte alleen bepaal nie klimaat nie.', 'Latitude alone does not decide climate.'),
      Q(4, 'Die Januarie-temperatuurkaart wys Australië amper heeltemal oranje (warm). Die Julie-kaart wys dit geel (koeler). Wat is die beste afleiding?', 'The January temperature map shows Australia almost all orange (hot). The July map shows it yellow (cooler). What is the best conclusion?', 'Die middel van Australië is die warmste in die suidelike somer en koeler in die winter', 'Australia is hottest in the southern summer and cooler in winter', ['Australië lê op die noordelike halfrond', 'Die son skyn net in Januarie', 'Die kaarte is verkeerd'], ['Australia lies in the northern hemisphere', 'The sun shines only in January', 'The maps are wrong'], 'Australië is op die suidelike halfrond: Januarie is somer.', 'Australia is in the southern hemisphere: January is summer.'),
      Q(5, 'Plek A: 20 °C in Januarie, 10 °C in Julie, reën hoofsaaklik in Desember. Plek B: 21 °C in Januarie, 12 °C in Julie, reën hoofsaaklik in Julie. Wat is waar?', 'Place A: 20 °C in January, 10 °C in July, rain mainly in December. Place B: 21 °C in January, 12 °C in July, rain mainly in July. What is true?', 'Hulle het dieselfde temperature maar verskillende reëntye: A het somerreën, B winterreën', 'They have similar temperatures but different rain times: A has summer rain, B winter rain', ['Albei het winterreën', 'A is koud, B is warm', 'Albei lê by die Ewenaar'], ['Both have winter rain', 'A is cold, B is warm', 'Both lie at the Equator'], 'Net die reënpatroon verskil: dit is \'n verskil in klimaat.', 'Only the rain pattern differs: that is a difference in climate.'),
      Q(5, 'Op \'n grafiek lyk Johannesburg se Julie-lyn kouer as Kaapstad s\'n (10 teen 12 °C), maar Johannesburg lê nader aan die Ewenaar. Wat verduidelik dit waarskynlik die beste?', 'On a graph Johannesburg\'s July line looks colder than Cape Town\'s (10 against 12 °C), yet Johannesburg lies nearer the Equator. What best explains this?', 'Johannesburg lê baie hoër bo seevlak, en hoë plekke is koeler', 'Johannesburg lies much higher above sea level, and higher places are cooler', ['Johannesburg is verder van die son', 'Die Ewenaar maak plekke kouer', 'Die termometer is stukkend'], ['Johannesburg is further from the sun', 'The Equator makes places colder', 'The thermometer is broken'], 'Hoogte beïnvloed temperatuur: Johannesburg is ongeveer 1 750 m hoog.', 'Height affects temperature: Johannesburg is about 1 750 m above sea level.'),
      Q(5, 'Jy sien twee kaarte: 1) jaarlikse reën, 2) temperatuur. Plek P is warm op kaart 2 en droog op kaart 1. Wat sal \'n slim kaartleser veral aflei oor plantegroei by P?', 'You see two maps: 1) yearly rainfall, 2) temperature. Place P is warm on map 2 and dry on map 1. What will a clever map reader conclude about the plants at P?', 'Min plante, aangepas by droogte, soos in \'n woestyn of halfwoestyn', 'Few plants, adapted to dryness, as in a desert or semi-desert', ['Dik reënwoud', 'Naaldwoud', 'Gras wat nie water nodig het nie'], ['Thick rainforest', 'Conifer forest', 'Grass that needs no water'], 'Plante het water nodig: warm én droog beteken min plantegroei.', 'Plants need water: warm and dry means little vegetation.'),
    ],
  },
  // ───────────── 21 ─────────────
  {
    id: 'geo-reenwoud',
    title: B('Tropiese reënwoude', 'Tropical rainforests'),
    blurb: B('Warm, nat en vol lewe: die digste woude op aarde.', 'Warm, wet and full of life: the thickest forests on Earth.'),
    pic: 'palm-tree',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Warm en nat die hele jaar', 'Warm and wet all year'),
        diagram: {
          svg:
            '<rect x="0" y="0" width="400" height="300" fill="#fbf6ea"/>' +
            '<path d="M45 20 L45 250 L378 250" fill="none" stroke="#333" stroke-width="2"/>' +
            bars(50, 250, 20, 7, [176, 184, 200, 184, 160, 88, 72, 56, 104, 144, 168, 184], '#9cc7ea') +
            line(50, 20, 7, [115, 115, 115, 115, 115, 120, 120, 115, 115, 115, 115, 115], '#e74c3c'),
          parts: [
            { id: 'wet', x: 114, y: 44, name: B('Elke maand nat', 'Wet every month'), info: B('Die hoogste staaf is meer as 200 mm in een maand. Johannesburg kry in sy natste maand ongeveer 125 mm.', 'The highest bar is more than 200 mm in one month. Johannesburg gets about 125 mm in its wettest month.') },
            { id: 'dry', x: 249, y: 185, name: B('Die "droogste" maand', 'The "driest" month'), info: B('Selfs die droogste maand het ongeveer 70 mm: baie meer as in \'n droë gebied.', 'Even the driest month has about 70 mm: much more than in a dry region.') },
            { id: 'temp', x: 60, y: 108, name: B('Temperatuur', 'Temperature'), info: B('Die rooi lyn is amper plat: ongeveer 26–27 °C die hele jaar.', 'The red line is almost flat: about 26–27 °C all year.') },
            { id: 'axis', x: 200, y: 262, name: B('Maande, Januarie tot Desember', 'Months, January to December'), info: B('Die twaalf stawe is die twaalf maande van die jaar. (Tipiese reënwoudgrafiek, benaderde syfers.)', 'The twelve bars are the twelve months of the year. (A typical rainforest graph, approximate figures.)') },
          ],
        },
        text: B(
          'Tropiese reënwoude groei naby die Ewenaar: in die Amasone (Suid-Amerika), die Kongobekken (Afrika) en Suidoos-Asië. Dit is warm (ongeveer 25–28 °C) en dit reën byna elke dag.\n\nDie grafiek wys \'n tipiese reënwoud: elke maand nat en die temperatuur amper plat. Daar is geen koue winter of droë seisoen nie. Meer as 2 000 mm reën val per jaar; Johannesburg kry ongeveer 700 mm.',
          'Tropical rainforests grow near the Equator: in the Amazon (South America), the Congo Basin (Africa) and South-East Asia. It is warm (about 25–28 °C) and it rains almost every day.\n\nThe graph shows a typical rainforest: wet every month and the temperature almost flat. There is no cold winter or dry season. More than 2 000 mm of rain falls per year; Johannesburg gets about 700 mm.',
        ),
      },
      {
        title: B('Die lae van die woud', 'The layers of the forest'),
        diagram: {
          svg:
            '<rect x="0" y="0" width="400" height="300" fill="#dff1fb"/>' +
            '<rect x="0" y="255" width="400" height="45" fill="#b08a5a" stroke="#333" stroke-width="2"/>' +
            '<rect x="70" y="50" width="9" height="205" fill="#a67c52" stroke="#333" stroke-width="1.5"/>' +
            '<rect x="250" y="40" width="9" height="215" fill="#a67c52" stroke="#333" stroke-width="1.5"/>' +
            '<rect x="120" y="110" width="7" height="145" fill="#a67c52" stroke="#333" stroke-width="1.5"/>' +
            '<rect x="190" y="110" width="7" height="145" fill="#a67c52" stroke="#333" stroke-width="1.5"/>' +
            '<rect x="305" y="110" width="7" height="145" fill="#a67c52" stroke="#333" stroke-width="1.5"/>' +
            '<g fill="#5fae5f" stroke="#333" stroke-width="2"><ellipse cx="30" cy="100" rx="42" ry="25"/><ellipse cx="124" cy="95" rx="46" ry="25"/><ellipse cx="194" cy="100" rx="42" ry="24"/><ellipse cx="308" cy="100" rx="48" ry="25"/><ellipse cx="378" cy="105" rx="40" ry="24"/></g>' +
            '<g fill="#7bbf6a" stroke="#333" stroke-width="2"><ellipse cx="74" cy="42" rx="40" ry="22"/><ellipse cx="254" cy="36" rx="42" ry="22"/></g>' +
            '<g fill="#a9dc9b" stroke="#333" stroke-width="2"><ellipse cx="40" cy="152" rx="32" ry="18"/><ellipse cx="150" cy="150" rx="36" ry="18"/><ellipse cx="222" cy="156" rx="32" ry="18"/><ellipse cx="335" cy="154" rx="36" ry="18"/></g>' +
            '<g fill="#3f8f4a" stroke="#333" stroke-width="2"><path d="M20 255 Q40 205 60 255 Z"/><path d="M95 255 Q120 200 145 255 Z"/><path d="M215 255 Q240 215 265 255 Z"/><path d="M335 255 Q360 205 385 255 Z"/></g>' +
            '<circle cx="328" cy="98" r="7" fill="#e74c3c" stroke="#333" stroke-width="2"/>',
          parts: [
            { id: 'em', x: 74, y: 20, name: B('Uitstekende laag', 'Emergent layer'), info: B('Die allerhoogste bome steek bo die res uit, soms 50 m of meer. Hulle kry die meeste son en wind.', 'The very tallest trees stick out above the rest, sometimes 50 m or more. They get the most sun and wind.') },
            { id: 'ca', x: 124, y: 72, name: B('Kruinlaag (kanopie)', 'Canopy'), info: B('\'n Dik dak van blare. Dit hou die meeste son en reën weg van onder. Hier leef baie voëls, ape en insekte.', 'A thick roof of leaves. It keeps most of the sun and rain from reaching the bottom. Many birds, monkeys and insects live here.') },
            { id: 'bird', x: 328, y: 82, name: B('Diere in die kanopie', 'Animals in the canopy'), info: B('Baie diere, soos papegaaie en ape, bly hul hele lewe in die bome.', 'Many animals, such as parrots and monkeys, spend their whole lives in the trees.') },
            { id: 'un', x: 222, y: 138, name: B('Onderlaag', 'Understory'), info: B('Kleiner bome en struike in die skadu. Dit is vogtig en donker.', 'Smaller trees and shrubs in the shade. It is humid and dark.') },
            { id: 'fl', x: 240, y: 235, name: B('Woudvloer', 'Forest floor'), info: B('Baie donker: net ongeveer 2% van die sonlig kom hier aan. Gevalle blare verrot vinnig en voed die woud.', 'Very dark: only about 2% of the sunlight gets here. Fallen leaves rot quickly and feed the forest.') },
          ],
        },
        text: B(
          'Die woud het lae, soos \'n gebou met verdiepings. Heel bo is die uitstekende bome. Onder hulle is die kanopie: \'n dik dak van blare. Dan kom die onderlaag, en heel onder die woudvloer.\n\nBlare in die kanopie vang byna al die sonlig. Daarom kry die woudvloer net \'n bietjie lig en groei daar min plante. Die meeste diere leef hoër in die bome.',
          'The forest has layers, like a building with floors. At the very top are the emergent trees. Below them is the canopy: a thick roof of leaves. Then comes the understory, and at the very bottom the forest floor.\n\nLeaves in the canopy catch almost all the sunlight. So the forest floor gets only a little light and few plants grow there. Most animals live higher up in the trees.',
        ),
        fun: B('Baie reënwoudblare het \'n lang, dun punt, die drupspits. Dit laat reënwater vinnig afloop sodat die blaar nie vol swam en skimmel nie.', 'Many rainforest leaves have a long thin point, the drip tip. It lets rainwater run off quickly so the leaf does not grow mould.'),
      },
      {
        title: B('Vol lewe', 'Full of life'),
        pic: 'monkey',
        text: B(
          'Reënwoude is tuiste vir ongelooflik baie soorte plante en diere. Hulle het dit warm, nat en daar is die hele jaar kos. Plante wedywer om lig: sommige groei bo-op ander bome (epifiete) en slingerplante klim hoog.\n\nDiere bly in alle lae: gorillas en woudolifante in die Kongo, jaguars en luiaards in die Amasone, orangoetangs in Suidoos-Asië. Elke soort het sy eie plek en kos, so hulle kan almal saamleef.',
          'Rainforests are home to an incredible number of kinds of plants and animals. It is warm and wet, and there is food all year. Plants compete for light: some grow on top of other trees (epiphytes) and climbers go up high.\n\nAnimals live in all the layers: gorillas and forest elephants in the Congo, jaguars and sloths in the Amazon, orangutans in South-East Asia. Each kind has its own place and food, so they can all live together.',
        ),
      },
      {
        title: B('Wanneer die woud verdwyn', 'When the forest disappears'),
        pic: 'axe',
        text: B(
          'Ontbossing is wanneer woude met groot getalle bome gekap of verbrand word. Redes: hout (kap), plase vir beeste of palmolie, myne en paaie.\n\nGevolge: diere en plante verloor hul huis (habitatverlies) en sommige sterf uit. Sonder bome spoel die reën die grond weg. En omdat bome koolstofdioksied opneem, bly meer daarvan in die lug, wat help om die klimaat warmer te maak.',
          'Deforestation is when forests are cut or burned in large numbers. Reasons: timber (logging), farms for cattle or palm oil, mines and roads.\n\nConsequences: animals and plants lose their home (habitat loss) and some die out. Without trees the rain washes the soil away. And because trees take in carbon dioxide, more of it stays in the air, which helps to make the climate warmer.',
        ),
      },
      {
        title: B('Wat kan ons doen?', 'What can we do?'),
        pic: 'seedling',
        text: B(
          'Daar is oplossings: beskermde gebiede, nuwe bome plant (herbebossing), hout van volhoubare plase gebruik en minder papier en palmolie vermors.\n\nJy kan help: kies hout- en papierprodukte met \'n FSC-etiket (dit wys dat die hout uit \'n goed bestuurde bos kom), herwin papier en praat daaroor met jou familie.',
          'There are solutions: protected areas, planting new trees (reforestation), using timber from sustainable farms and wasting less paper and palm oil.\n\nYou can help: choose wood and paper products with an FSC label (it shows the wood comes from a well-managed forest), recycle paper and talk about it with your family.',
        ),
      },
    ],
    asks: [
      Q(1, 'Waar groei tropiese reënwoude?', 'Where do tropical rainforests grow?', 'Naby die Ewenaar', 'Near the Equator', ['Naby die Noordpool', 'In die Sahara', 'Op die hoogste berge'], ['Near the North Pole', 'In the Sahara', 'On the highest mountains'], 'Dit is warm en nat naby die Ewenaar.', 'It is warm and wet near the Equator.', 'palm-tree'),
      Q(1, 'Hoe is die weer in \'n reënwoud?', 'What is the weather like in a rainforest?', 'Warm en nat die hele jaar', 'Warm and wet all year', ['Koud en droog', 'Warm en droog', 'Koud met sneeu'], ['Cold and dry', 'Warm and dry', 'Cold with snow'], 'Reënwoude het nie \'n koue of droë seisoen nie.', 'Rainforests have no cold or dry season.'),
      Q(1, 'Watter van hierdie is \'n reënwoud?', 'Which of these is a rainforest?', 'Die Amasone', 'The Amazon', ['Die Namib', 'Die Karoo', 'Antarktika'], ['The Namib', 'The Karoo', 'Antarctica'], 'Die Amasone in Suid-Amerika is die grootste reënwoud.', 'The Amazon in South America is the biggest rainforest.'),
      Q(1, 'Wat is die dak van blare in \'n reënwoud?', 'What is the roof of leaves in a rainforest called?', 'Die kanopie', 'The canopy', ['Die woudvloer', 'Die onderlaag', 'Die drupspits'], ['The forest floor', 'The understory', 'The drip tip'], 'Die kanopie is die dik laag blare bo-op die woud.', 'The canopy is the thick layer of leaves on top of the forest.'),
      Q(2, 'Wat is ontbossing?', 'What is deforestation?', 'Wanneer baie bome gekap of verbrand word', 'When many trees are cut or burned', ['Wanneer nuwe bome geplant word', 'Wanneer reën die woud natmaak', 'Wanneer diere in die woud intrek'], ['When new trees are planted', 'When rain makes the forest wet', 'When animals move into the forest'], 'Ontbossing beteken woude verdwyn.', 'Deforestation means forests disappear.'),
      Q(2, 'Hoekom kry die woudvloer min lig?', 'Why does the forest floor get little light?', 'Die blare van die kanopie vang byna al die sonlig', 'The leaves of the canopy catch almost all the sunlight', ['Omdat dit nag is', 'Omdat daar geen son in die tropies is nie', 'Omdat die vloer onder die grond is'], ['Because it is night', 'Because there is no sun in the tropics', 'Because the floor is under the ground'], 'Die dik dak hou lig weg van onder.', 'The thick roof keeps light from below.'),
      Q(2, 'Watter een is \'n rede vir ontbossing?', 'Which one is a reason for deforestation?', 'Bome kap vir hout en plase', 'Cutting trees for timber and farms', ['Te veel reën', 'Te veel diere', 'Die maan'], ['Too much rain', 'Too many animals', 'The moon'], 'Hout, plase, myne en paaie kos woud.', 'Timber, farms, mines and roads cost forest.'),
      Q(2, 'Watter laag het die allerhoogste bome?', 'Which layer has the very tallest trees?', 'Die uitstekende laag', 'The emergent layer', ['Die woudvloer', 'Die onderlaag', 'Die grond'], ['The forest floor', 'The understory', 'The ground'], 'Uitstekende bome steek bo die kanopie uit.', 'Emergent trees stick out above the canopy.'),
      Q(2, 'Watter diere bly in die Kongo-reënwoud?', 'Which animals live in the Congo rainforest?', 'Gorillas en woudolifante', 'Gorillas and forest elephants', ['Pikkewyne', 'Kameelperde van die Karoo', 'Poolbere'], ['Penguins', 'Karoo giraffes', 'Polar bears'], 'Die Kongo lê in Afrika naby die Ewenaar.', 'The Congo lies in Africa near the Equator.'),
      Q(2, 'Wat is \'n beskermde gebied?', 'What is a protected area?', 'Grond waar bome en diere nie gekap of gejag mag word nie', 'Land where trees and animals may not be cut or hunted', ['\'n Plek vir net toeriste', '\'n Plek sonder reën', '\'n Plek waar niemand mag stap nie'], ['A place only for tourists', 'A place without rain', 'A place where nobody may walk'], 'Beskerming hou die woud en sy diere veilig.', 'Protection keeps the forest and its animals safe.'),
      Q(3, 'Die rooi lyn op die reënwoudgrafiek is amper plat. Wat beteken dit?', 'The red line on the rainforest graph is almost flat. What does it mean?', 'Die temperatuur verander amper nie oor die jaar nie', 'The temperature hardly changes over the year', ['Dit reën nooit', 'Dit is die hele jaar koud', 'Daar is geen maande nie'], ['It never rains', 'It is cold all year', 'There are no months'], 'Die lyn is die temperatuur: plat is konstant.', 'The line is the temperature: flat means constant.'),
      Q(3, 'Waarom is daar baie diere in die kanopie?', 'Why are there so many animals in the canopy?', 'Daar is baie kos (blare, vrugte, blomme) en son', 'There is plenty of food (leaves, fruit, flowers) and sunlight', ['Omdat dit die koudste laag is', 'Omdat die grond te nat is om op te loop', 'Omdat daar geen roofdiere is nie'], ['Because it is the coldest layer', 'Because the ground is too wet to walk on', 'Because there are no predators'], 'Kos en lig is bo; die vloer is donker.', 'Food and light are up top; the floor is dark.'),
      Q(3, 'Wat is \'n epifiet?', 'What is an epiphyte?', '\'n Plant wat op \'n boom groei om by lig uit te kom, sonder om die boom te eet', 'A plant that grows on a tree to reach light, without eating the tree', ['\'n Dier wat bome eet', '\'n Boom wat in die grond se wortels leef', '\'n Rivier in die woud'], ['An animal that eats trees', 'A tree that lives in the ground\'s roots', 'A river in the forest'], 'Epifiete gebruik die boom net as \'n plek om te sit.', 'Epiphytes use the tree only as a place to sit.'),
      Q(3, 'Waarom spoel reën grond weg nadat bome gekap is?', 'Why does rain wash soil away after trees are cut?', 'Wortels hou nie meer die grond vas nie en blare breek nie meer die reën nie', 'Roots no longer hold the soil and leaves no longer break the rain', ['Bome maak grond nat', 'Reën is sterker sonder bome', 'Grond smelt in die son'], ['Trees make soil wet', 'Rain is stronger without trees', 'Soil melts in the sun'], 'Bome beskerm die grond.', 'Trees protect the soil.'),
      Q(3, 'Waarom kan baie soorte diere in een woud saamleef?', 'Why can so many kinds of animals live together in one forest?', 'Elke soort het sy eie plek en kos', 'Each kind has its own place and food', ['Hulle eet almal dieselfde ding', 'Daar is net een laag', 'Hulle slaap nooit'], ['They all eat the same thing', 'There is only one layer', 'They never sleep'], 'Verskillende plekke en kos verminder stryd.', 'Different places and foods reduce competition.'),
      Q(3, 'Wat doen \'n FSC-etiket op hout of papier?', 'What does an FSC label on wood or paper do?', 'Wys dat die hout uit \'n goed bestuurde bos kom', 'Shows the wood comes from a well-managed forest', ['Wys dat dit gratis is', 'Wys dat dit uit \'n reënwoud gesteel is', 'Wys dat dit geen bome gebruik'], ['Shows that it is free', 'Shows that it was stolen from a rainforest', 'Shows that it uses no trees'], 'Die etiket help kopers om verantwoordelik te kies.', 'The label helps buyers choose responsibly.'),
      Q(4, 'Die grafiek se droogste maand het ongeveer 70 mm reën. Wat sê dit?', 'The graph\'s driest month has about 70 mm of rain. What does that tell us?', 'Selfs die "droë" maand is nat; reënwoude het nie \'n regte droë seisoen nie', 'Even the "dry" month is wet; rainforests have no real dry season', ['Dit is \'n woestyn', 'Die grafiek is verkeerd', 'Reënwoude is soms sonder reën'], ['It is a desert', 'The graph is wrong', 'Rainforests are sometimes without rain'], '70 mm in een maand is baie vir \'n "droë" maand.', '70 mm in one month is a lot for a "dry" month.'),
      Q(4, 'Hoeveel keer meer reën kry \'n reënwoud (2 400 mm per jaar) as Johannesburg (ongeveer 700 mm)? Rond af. (Wys jou werk.)', 'How many times more rain does a rainforest (2 400 mm a year) get than Johannesburg (about 700 mm)? Round off. (Show working.)', 'Ongeveer 3 keer', 'About 3 times', ['Ongeveer 17 keer', 'Ongeveer 2 keer', 'Ongeveer 30 keer'], ['About 17 times', 'About 2 times', 'About 30 times'], '2 400 ÷ 700 ≈ 3,4, dus ongeveer 3.', '2 400 ÷ 700 ≈ 3.4, so about 3.'),
      Q(4, 'Waarom is dit \'n probleem as \'n reënwoud vir \'n plaas afgekap word, al lyk die grond ryk?', 'Why is it a problem when a rainforest is cut for a farm, even though the soil looks rich?', 'Die voedingstowwe is meestal in die bome en blare; sonder woud word die grond gou arm', 'Most nutrients are in the trees and leaves; without forest the soil soon becomes poor', ['Omdat plase te veel reën kry', 'Omdat bome gif maak', 'Omdat boere nie kan loop nie'], ['Because farms get too much rain', 'Because trees make poison', 'Because farmers cannot walk'], 'Die voedingstowwe kring vinnig tussen blare en bome; dit raak weg as die bome weg is.', 'Nutrients cycle quickly between leaves and trees; they are lost when the trees are gone.'),
      Q(4, 'Plek M is 27 °C, het 2 200 mm reën en het digte, hoë woud. Plek N is 27 °C, 150 mm reën en min plante. Wat verduidelik die verskil?', 'Place M is 27 °C, has 2 200 mm of rain and dense, tall forest. Place N is 27 °C, 150 mm of rain and few plants. What explains the difference?', 'Die verskil in reën: bome het baie water nodig', 'The difference in rain: trees need a lot of water', ['Die temperatuur, want albei is verskillend', 'Plek M is nader aan die pool', 'N het te veel reën'], ['The temperature, because they are different', 'Place M is nearer the pole', 'N has too much rain'], 'Albei is ewe warm: die water maak die verskil.', 'Both are equally warm: the water makes the difference.'),
      Q(4, 'Waarom het diere in die kanopie dikwels lang ledemate of sterte om te gryp, maar diere op die vloer nie noodwendig nie?', 'Why do animals in the canopy often have long limbs or tails for gripping, while ground animals need not?', 'In die bome moet hulle takke vashou en van tak na tak beweeg', 'In the trees they must hold on to branches and move from branch to branch', ['Omdat die vloer te warm is', 'Omdat bome nie takke het nie', 'Omdat grypers aan die son hou'], ['Because the floor is too hot', 'Because trees have no branches', 'Because grippers like the sun'], 'Bouvorm pas by die plek waar \'n dier leef.', 'Body shape fits the place where an animal lives.'),
      Q(4, 'Wat is een van die redes dat ontbossing ook die klimaat kan beïnvloed?', 'What is one reason why deforestation can also affect the climate?', 'Bome neem koolstofdioksied op; minder bome beteken meer daarvan in die lug', 'Trees take in carbon dioxide; fewer trees means more of it stays in the air', ['Bome maak die lug koud deur te groei', 'Bome sit sout in die lug', 'Bome gee warm lug af, dus beteken minder bome meer koue'], ['Trees make the air cold by growing', 'Trees put salt in the air', 'Trees give off hot air, so fewer trees means more cold'], 'Koolstofdioksied hou hitte vas; bome verwyder dit.', 'Carbon dioxide holds heat; trees remove it.'),
      Q(5, 'In die Amasone is 20% van die woud is gekap en die res is gesond. \'n Boer sê "daar is nog soveel oor". Waarom is dit \'n swak argument?', 'In an example forest, 20% of the forest has been cut and the rest is healthy. A farmer says "there is still so much left". Why is that a weak argument?', 'Dit word voortgesit, diere verloor hul huise in stukkies, en gekapte woud herstel stadig of nooit', 'It continues, animals lose their homes piece by piece, and cut forest recovers slowly or never', ['Omdat 20% niks is nie', 'Omdat bome in die Amasone nie groei nie', 'Omdat boere nooit reg is nie'], ['Because 20% is nothing', 'Because trees in the Amazon do not grow', 'Because farmers are never right'], 'Wat oorbly, kan ook verlore gaan; habitat word versplinter.', 'What is left can also be lost; habitat is broken into pieces.'),
      Q(5, 'Twee plekke by die Ewenaar kry albei 2 000 mm reën. Een lê op 3 000 m hoogte, die ander op seevlak. Watter een sal waarskynlik koeler wees, en watter plantegroei sal anders wees?', 'Two places at the Equator both get 2 000 mm of rain. One lies at 3 000 m, the other at sea level. Which will probably be cooler, and which vegetation will differ?', 'Die hoë een is koeler en sal koeler-woud (bergwoud) hê; nie dieselfde reënwoud as laag nie', 'The high one is cooler and will have cooler (mountain) forest, not the same rainforest as the low one', ['Albei presies dieselfde', 'Die hoë een is warmer', 'Die hoë een is woestyn'], ['Both exactly the same', 'The high one is warmer', 'The high one is desert'], 'Hoogte verlaag die temperatuur, ook by die Ewenaar.', 'Height lowers the temperature, even at the Equator.'),
      Q(5, 'Plek Q het in elke maand ongeveer 220 mm reën. Plek R het 400 mm in drie maande en byna niks in nege maande. Watter stelling klop?', 'Place Q has about 220 mm of rain in each month. Place R has 400 mm in each of three months and almost nothing in nine months. Which statement is correct?', 'Q is \'n reënwoud-patroon; R het \'n lang droë seisoen en kan nie dieselfde woud hê nie', 'Q has a rainforest pattern; R has a long dry season and cannot have the same forest', ['Albei is reënwoud', 'R is nat die hele jaar', 'Q is \'n woestyn'], ['Both are rainforest', 'R is wet all year', 'Q is a desert'], 'Reënwoud het die hele jaar reën, nie net in \'n kort seisoen nie.', 'Rainforest has rain all year, not only in a short season.'),
    ],
  },
  // ───────────── 22 ─────────────
  {
    id: 'geo-woestyn-naaldwoud',
    title: B('Woestyne en naaldwoude', 'Hot deserts and conifer forests'),
    blurb: B('Die droogste en die koudste woude: hoe oorleef plante, diere en mense daar?', 'The driest places and the coldest forests: how do plants, animals and people survive there?'),
    pic: 'cactus',
    ages: ['9-11'],
    pages: [
      {
        title: B('Warm woestyne', 'Hot deserts'),
        pic: 'desert',
        text: B(
          '\'n Woestyn is \'n plek met baie min reën: minder as ongeveer 250 mm per jaar. Warm woestyne lê meestal om 30° noord en suid van die Ewenaar. Daar sak droë lug neer en wolke vorm skaars.\n\nDie Sahara in Noord-Afrika is die grootste warm woestyn. Die Namib aan die Namibiese kus is een van die oudste woestyne. Die Kalahari is \'n halfwoestyn: dit kry effens meer reën as \'n ware woestyn.\n\nBy dag is dit baie warm, maar snags koud, want helder lug hou nie die hitte vas nie.',
          'A desert is a place with very little rain: less than about 250 mm a year. Hot deserts mostly lie around 30° north and south of the Equator. There dry air sinks and clouds form rarely.\n\nThe Sahara in North Africa is the biggest hot desert. The Namib on the Namibian coast is one of the oldest deserts. The Kalahari is a semi-desert: it gets a little more rain than a true desert.\n\nBy day it is very hot, but at night it is cold, because clear air does not hold the heat.',
        ),
      },
      {
        title: B('Drie klimate langs mekaar', 'Three climates side by side'),
        diagram: {
          svg:
            '<rect x="0" y="0" width="400" height="300" fill="#fbf6ea"/>' +
            '<rect x="10" y="30" width="120" height="230" fill="#fdf0d5" stroke="#333" stroke-width="1.5"/>' +
            '<rect x="140" y="30" width="120" height="230" fill="#e6f2ea" stroke="#333" stroke-width="1.5"/>' +
            '<rect x="270" y="30" width="120" height="230" fill="#e3f4e3" stroke="#333" stroke-width="1.5"/>' +
            '<path d="M10 170 L390 170" stroke="#333" stroke-width="1.5" stroke-dasharray="5 4"/>' +
            bars(15, 250, 7, 2, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], '#9cc7ea') +
            line(15, 7, 2, [128, 122, 110, 95, 80, 71, 68, 68, 77, 92, 113, 125], '#e74c3c') +
            bars(145, 250, 7, 2, [16, 12, 12, 12, 16, 24, 28, 28, 24, 20, 20, 18], '#9cc7ea') +
            line(145, 7, 2, [236, 224, 200, 170, 146, 128, 119, 128, 146, 170, 200, 224], '#e74c3c') +
            bars(275, 250, 7, 2, [88, 92, 100, 92, 80, 44, 36, 28, 52, 72, 84, 92], '#9cc7ea') +
            line(275, 7, 2, [89, 89, 89, 89, 89, 92, 92, 89, 89, 89, 89, 89], '#e74c3c'),
          parts: [
            { id: 'd-t', x: 72, y: 56, name: B('Woestyn: baie warm', 'Desert: very hot'), info: B('Die rooi lyn (temperatuur) styg tot ongeveer 34 °C in die warmste maande. (Tipiese, benaderde syfers.)', 'The red line (temperature) rises to about 34 °C in the hottest months. (Typical, approximate figures.)') },
            { id: 'd-r', x: 70, y: 238, name: B('Woestyn: byna geen reën', 'Desert: almost no rain'), info: B('Die blou stawe is so laag dat jy hulle skaars sien: byna geen reën in enige maand.', 'The blue bars are so low you hardly see them: almost no rain in any month.') },
            { id: 'c-t', x: 150, y: 222, name: B('Naaldwoud: koue winter', 'Conifer forest: cold winter'), info: B('Die lyn sak ver onder die stippellyn (0 °C): ongeveer −20 °C in die koudste maande.', 'The line falls far below the dotted line (0 °C): about −20 °C in the coldest months.') },
            { id: 'c-w', x: 202, y: 106, name: B('Naaldwoud: kort somer', 'Conifer forest: short summer'), info: B('In Julie word dit net ongeveer 15–17 °C. Die groeiseisoen is kort.', 'In July it reaches only about 15–17 °C. The growing season is short.') },
            { id: 'r-r', x: 297, y: 140, name: B('Reënwoud: baie reën', 'Rainforest: lots of rain'), info: B('Hoë stawe in elke maand, en die temperatuurlyn is amper plat.', 'High bars in every month, and the temperature line is almost flat.') },
            { id: 'zero', x: 393, y: 160, name: B('Die 0 °C-lyn', 'The 0 °C line'), info: B('Onder die stippellyn is dit onder vriespunt: water word ys.', 'Below the dotted line it is below freezing: water turns to ice.') },
          ],
        },
        text: B(
          'Hier is drie klimaatgrafieke langs mekaar: woestyn links, naaldwoud in die middel en reënwoud regs. Blou stawe wys die reën per maand (Januarie links tot Desember regs), die rooi lyn die temperatuur. Die stippellyn is 0 °C.\n\nGebruik dit om te vergelyk: die woestyn is warm en droog, die naaldwoud koud met matige reën of sneeu, die reënwoud warm en nat.',
          'Here are three climate graphs side by side: desert on the left, conifer forest in the middle and rainforest on the right. Blue bars show rain per month (January on the left to December on the right), the red line the temperature. The dotted line is 0 °C.\n\nUse them to compare: the desert is hot and dry, the conifer forest cold with moderate rain or snow, the rainforest warm and wet.',
        ),
      },
      {
        title: B('Oorlewing in die woestyn', 'Surviving in the desert'),
        diagram: {
          svg:
            '<rect x="0" y="0" width="400" height="160" fill="#fdf3d8"/>' +
            '<rect x="0" y="160" width="400" height="102" fill="#f2dca0"/>' +
            '<rect x="0" y="262" width="400" height="38" fill="#bcd8f2"/>' +
            '<path d="M0 160 L400 160 M0 262 L400 262" stroke="#333" stroke-width="2"/>' +
            '<circle cx="350" cy="45" r="22" fill="#ffd966" stroke="#333" stroke-width="2"/>' +
            '<path d="M113 160 Q60 175 20 172 M113 160 Q165 176 205 170 M113 160 Q100 185 85 190" fill="none" stroke="#8b5a2b" stroke-width="3"/>' +
            '<g fill="#7fbf7f" stroke="#333" stroke-width="2"><rect x="100" y="80" width="26" height="80" rx="12"/><rect x="78" y="105" width="30" height="12" rx="6"/><rect x="78" y="90" width="12" height="27" rx="6"/><rect x="118" y="97" width="28" height="12" rx="6"/><rect x="134" y="82" width="12" height="27" rx="6"/></g>' +
            '<path d="M302 160 L302 262 M302 200 Q285 215 280 232 M302 215 Q320 230 325 247" fill="none" stroke="#8b5a2b" stroke-width="4"/>' +
            '<rect x="298" y="92" width="8" height="68" fill="#a67c52" stroke="#333" stroke-width="1.5"/>' +
            '<ellipse cx="302" cy="84" rx="52" ry="15" fill="#7bbf6a" stroke="#333" stroke-width="2"/>',
          parts: [
            { id: 'stem', x: 113, y: 120, name: B('Dik stam wat water bêre', 'Thick stem that stores water'), info: B('\'n Kaktus bêre water in sy vetterige stam en gebruik doringe in plaas van blare, sodat dit minder water verdamp.', 'A cactus stores water in its fleshy stem and uses spines instead of leaves, so it loses less water.') },
            { id: 'shallow', x: 40, y: 175, name: B('Wye vlak wortels', 'Wide shallow roots'), info: B('Die wortels versprei wyd naby die oppervlak om vinnig die min reën op te suig wanneer dit val.', 'The roots spread wide near the surface to soak up the little rain quickly when it falls.') },
            { id: 'deep', x: 302, y: 235, name: B('Diep penwortel', 'Deep taproot'), info: B('Sommige bome stuur wortels tot 30 m of dieper af tot by grondwater.', 'Some trees send roots 30 m or deeper down to reach groundwater.') },
            { id: 'water', x: 200, y: 282, name: B('Grondwater', 'Groundwater'), info: B('Water onder die grond. Waar dit by die oppervlak uitkom, vorm \'n oase met palms en \'n dorpie.', 'Water under the ground. Where it comes to the surface it forms an oasis with palms and a village.') },
            { id: 'sun', x: 350, y: 45, name: B('Warm, helder son', 'Hot, bright sun'), info: B('Plante en diere moet hitte oorleef. Baie diere skuil by dag en jag snags.', 'Plants and animals must survive the heat. Many animals shelter by day and hunt at night.') },
          ],
        },
        text: B(
          'Plante en diere is "uitgevind" vir droogte. \'n Kaktus bêre water in sy stam. Die Namib se welwitschia het net twee lang blare en suig misvog op. Die gemsbok kan sonder om te drink lank aangaan en kameel bêre vet in sy bult.\n\nMense bly by oases, plekke waar grondwater uitkom. Nomades trek met hul diere van plek tot plek om gras en water te soek.',
          'Plants and animals are "designed" for drought. A cactus stores water in its stem. The Namib\'s welwitschia has just two long leaves and takes in fog moisture. The gemsbok can go a long time without drinking, and the camel stores fat in its hump.\n\nPeople live at oases, places where groundwater comes out. Nomads move with their animals from place to place to look for grass and water.',
        ),
        fun: B('Die Namib-mistorkewer staan met sy kop laag op \'n duin en laat mis teen sy rug neerslaan; die druppels loop na sy mond.', 'The Namib fog-basking beetle stands with its head low on a dune and lets fog condense on its back; the droplets run to its mouth.'),
      },
      {
        title: B('Naaldwoude', 'Coniferous forests'),
        pic: 'evergreen-tree',
        text: B(
          'Naaldwoude (die taiga) strek in \'n breë gordel deur die noorde van Kanada, Skandinawië en Rusland. Winters is lank en bitter koud (tot −30 °C of laer), somers kort en koel.\n\nBome soos denne en sparre dra naalde en keëls. Naalde het \'n waslaag en min oppervlak, en die takke buig, sodat sneeu afgly. Die bome bly die hele jaar groen sodat hulle vinnig kan groei in die kort somer.\n\nHier leef wolwe, bere en rendiere.',
          'Coniferous forests (the taiga) stretch in a wide belt across the north of Canada, Scandinavia and Russia. Winters are long and bitterly cold (down to −30 °C or lower), summers short and cool.\n\nTrees such as pines and spruces carry needles and cones. Needles have a waxy coat and little surface, and the branches bend so snow slides off. The trees stay green all year so they can grow fast in the short summer.\n\nWolves, bears and reindeer live here.',
        ),
      },
      {
        title: B('Mense en woude', 'People and forests'),
        pic: 'axe',
        text: B(
          'Naaldwoude lewer sagte hout vir bouwerk en meubels, en papier. Dit is een van die wêreld se grootste hout-bronne. Mense jag en vang ook pelsdiere (bontvangs) en toeriste kom vir sneeu, nasionale parke en die noorderlig.\n\nSoos by die reënwoude moet kap beplan word: nuwe bome moet geplant word en woude moet beskerm word, anders verdwyn habitat en droog die woud uit.',
          'Coniferous forests supply softwood for building and furniture, and paper. They are one of the world\'s biggest sources of timber. People also hunt and trap fur animals (fur trapping), and tourists come for snow, national parks and the northern lights.\n\nAs with rainforests, logging must be planned: new trees must be planted and forests protected, otherwise habitat disappears and the forest is lost.',
        ),
      },
    ],
    asks: [
      Q(1, 'Hoeveel reën kry \'n woestyn gewoonlik per jaar?', 'How much rain does a desert usually get per year?', 'Minder as ongeveer 250 mm', 'Less than about 250 mm', ['Meer as 2 000 mm', 'Ongeveer 1 000 mm', 'Presies 500 mm elke maand'], ['More than 2 000 mm', 'About 1 000 mm', 'Exactly 500 mm every month'], 'Woestyne is baie droog.', 'Deserts are very dry.', 'desert'),
      Q(1, 'Watter is die grootste warm woestyn?', 'Which is the biggest hot desert?', 'Die Sahara', 'The Sahara', ['Die Kalahari', 'Die Namib', 'Die Karoo'], ['The Kalahari', 'The Namib', 'The Karoo'], 'Die Sahara in Noord-Afrika is die grootste.', 'The Sahara in North Africa is the biggest.'),
      Q(1, 'Wat dra naaldwoudbome?', 'What do coniferous trees carry?', 'Naalde en keëls', 'Needles and cones', ['Groot, plat blare en vrugte', 'Net doringe', 'Blomme sonder blare'], ['Big, flat leaves and fruit', 'Only thorns', 'Flowers without leaves'], 'Konifere beteken keëldraers.', 'Conifers are cone-bearers.', 'evergreen-tree'),
      Q(1, 'Waar is \'n oase?', 'What is an oasis?', 'Waar grondwater uitkom en plante groei in \'n woestyn', 'Where groundwater comes out and plants grow in a desert', ['\'n Plek sonder water', '\'n Sneeubedekte berg', '\'n Dorp op die kus'], ['A place without water', 'A snow-covered mountain', 'A town on the coast'], 'Oases het water in die woestyn.', 'Oases have water in the desert.'),
      Q(2, 'Waarom is dit snags koud in \'n woestyn?', 'Why is it cold at night in a desert?', 'Die helder, droë lug hou die hitte nie vas nie', 'The clear, dry air does not hold the heat', ['Omdat die son kouer word', 'Omdat dit sneeu', 'Omdat die sand nat is'], ['Because the sun becomes colder', 'Because it snows', 'Because the sand is wet'], 'Sonder wolke ontsnap hitte snags.', 'Without clouds the heat escapes at night.'),
      Q(2, 'Waarvoor gebruik \'n kaktus sy dik stam?', 'What does a cactus use its thick stem for?', 'Om water te bêre', 'To store water', ['Om kos te vang', 'Om skadu vir hom te maak', 'Om te loop'], ['To catch food', 'To make shade for itself', 'To walk'], 'Water is skaars; die stam bêre dit.', 'Water is scarce; the stem stores it.'),
      Q(2, 'Waar lê die taiga?', 'Where does the taiga lie?', 'In die verre noorde: Kanada, Skandinawië en Rusland', 'In the far north: Canada, Scandinavia and Russia', ['By die Ewenaar', 'In die Sahara', 'In die suide van Afrika'], ['At the Equator', 'In the Sahara', 'In the south of Africa'], 'Dit is \'n koue gordel om die noordelike halfrond.', 'It is a cold belt around the northern hemisphere.'),
      Q(2, 'Wat is een gebruik van naaldwoude vir mense?', 'What is one use of coniferous forests for people?', 'Hout en papier', 'Timber and paper', ['Kakao en koffie', 'Diamante', 'Sout'], ['Cocoa and coffee', 'Diamonds', 'Salt'], 'Sagte hout van denne en sparre word gebruik.', 'Softwood from pines and spruces is used.'),
      Q(2, 'Wie is nomades?', 'Who are nomads?', 'Mense wat met hul diere rondtrek om gras en water te soek', 'People who move around with their animals looking for grass and water', ['Mense wat in groot stede werk', 'Mense wat net by oases bly', 'Mense wat net visvang'], ['People who work in big cities', 'People who live only at oases', 'People who only fish'], 'Nomades het geen vaste huis nie.', 'Nomads have no fixed home.'),
      Q(2, 'Watter diere leef in naaldwoude?', 'Which animals live in coniferous forests?', 'Wolwe, bere en rendiere', 'Wolves, bears and reindeer', ['Kamele en slange', 'Gorillas en luiperds', 'Seekoeie en krokodille'], ['Camels and snakes', 'Gorillas and leopards', 'Hippos and crocodiles'], 'Dit is koue woudediere.', 'These are cold-forest animals.'),
      Q(3, 'Op die klimaatgrafiek is die rooi lyn van \'n plek onder die 0 °C-lyn in die winter, en die bloustawe is middelgroot. Watter klimaat is dit waarskynlik?', 'On a climate graph a place\'s red line is below the 0 °C line in winter and the blue bars are medium. Which climate is it probably?', 'Naaldwoud', 'Conifer forest', ['Reënwoud', 'Warm woestyn', 'Tropiese savanne'], ['Rainforest', 'Hot desert', 'Tropical savanna'], 'Onder 0 °C in die winter en gematigde reën is \'n naaldwoud.', 'Below 0 °C in winter and moderate rain means conifer forest.'),
      Q(3, 'Hoekom buig naaldwoudtakke en het die bome naalde?', 'Why do coniferous branches bend and the trees have needles?', 'Sneeu gly makliker af en minder water gaan verlore', 'Snow slides off more easily and less water is lost', ['Om meer son te vang', 'Om diere uit te hou', 'Om beter te ruik'], ['To catch more sun', 'To keep animals out', 'To smell better'], 'Die vorm help teen swaar sneeu en koue.', 'The shape helps against heavy snow and cold.'),
      Q(3, 'Waarom het woestynplante dikwels baie wye of baie diep wortels?', 'Why do desert plants often have very wide or very deep roots?', 'Om min reën vinnig op te suig of tot by grondwater te kom', 'To soak up scarce rain quickly or to reach groundwater', ['Om die plant swaarder te maak', 'Om hitte te maak', 'Om diere te eet'], ['To make the plant heavier', 'To make heat', 'To eat animals'], 'Water is skaars, so wortels moet ver soek.', 'Water is scarce, so roots must search far.'),
      Q(3, 'Wat beteken dit dat die Kalahari \'n halfwoestyn is?', 'What does it mean that the Kalahari is a semi-desert?', 'Dit kry effens meer reën as \'n ware woestyn en het meer plante', 'It gets slightly more rain than a true desert and has more plants', ['Dit het geen sand nie', 'Dit is half onder water', 'Dit kry nooit reën nie'], ['It has no sand', 'It is half under water', 'It never gets rain'], 'Halfwoestyne is nie so droog soos ware woestyne nie.', 'Semi-deserts are not as dry as true deserts.'),
      Q(3, 'Hoekom is naaldwoude die hele jaar groen?', 'Why are conifer forests green all year?', 'Hulle kan dadelik groei sodra die kort somer begin, sonder om nuwe blare te maak', 'They can start growing at once when the short summer begins, without making new leaves', ['Omdat dit nooit winter word nie', 'Omdat hulle in warm gebiede lê', 'Omdat hulle geverf is'], ['Because it never becomes winter', 'Because they lie in warm areas', 'Because they are painted'], 'Die naalde bly aan die boom en kan dadelik werk.', 'The needles stay on the tree and can work at once.'),
      Q(3, 'Wat is die grootste verskil tussen \'n warm woestyn en \'n naaldwoud?', 'What is the biggest difference between a hot desert and a conifer forest?', 'Die woestyn is warm en baie droog; die naaldwoud het bitter koue winters met sneeu', 'The desert is hot and very dry; the conifer forest has bitterly cold winters with snow', ['Die woestyn het reënwoude; die naaldwoud nie', 'Die naaldwoud lê by die Ewenaar', 'Daar is geen verskil nie'], ['The desert has rainforests; the conifer forest does not', 'The conifer forest lies at the Equator', 'There is no difference'], 'Een is hitte en droogte, die ander koue en sneeu.', 'One is heat and drought, the other cold and snow.'),
      Q(4, 'Twee grafieke: X het die hele jaar bo 25 °C en byna geen reën. Y het 28 °C maar 200 mm per maand. Watter een is die woestyn en watter die reënwoud?', 'Two graphs: X is above 25 °C all year and has almost no rain. Y is 28 °C but has 200 mm per month. Which is the desert and which the rainforest?', 'X is die woestyn; Y die reënwoud', 'X is the desert; Y the rainforest', ['X is die reënwoud; Y die woestyn', 'Albei is woestyne', 'Albei is naaldwoude'], ['X is the rainforest; Y the desert', 'Both are deserts', 'Both are conifer forests'], 'Droog en warm is woestyn; warm en nat is reënwoud.', 'Dry and hot is desert; hot and wet is rainforest.'),
      Q(4, 'Die Namib lê by die koue Atlantiese kus. Mis rol gereeld in. Waarom help dit diere en plante?', 'The Namib lies on the cold Atlantic coast. Fog often rolls in. Why does this help animals and plants?', 'Hulle kan mis opsuig of kondenseer en drink sonder reën', 'They can soak up or condense fog and drink without rain', ['Mis maak die sand koud', 'Mis maak diere onsigbaar vir die son', 'Mis is eintlik ys'], ['Fog makes the sand cold', 'Fog hides animals from the sun', 'Fog is really ice'], 'Mis is \'n bron van water.', 'Fog is a source of water.'),
      Q(4, 'Waarom het groot naaldwoude min soorte plante in vergelyking met \'n reënwoud?', 'Why do big conifer forests have fewer kinds of plants than a rainforest?', 'Dit is koud met kort groeitye, so min plante kan oorleef', 'It is cold with a short growing season, so few plants can survive', ['Omdat bome nie in die noorde kan groei nie', 'Omdat dit te nat is', 'Omdat daar geen son is nie'], ['Because trees cannot grow in the north', 'Because it is too wet', 'Because there is no sun'], 'Koue beperk wat kan groei.', 'Cold limits what can grow.'),
      Q(4, 'Die grafiek van \'n naaldwoud wys −20 °C in Januarie en 17 °C in Julie. Wat is die verskil in temperatuur? (Wys jou werk.)', 'A conifer forest graph shows −20 °C in January and 17 °C in July. What is the difference in temperature? (Show working.)', '37 °C', '37 °C', ['3 °C', '17 °C', '20 °C'], ['3 °C', '17 °C', '20 °C'], '17 − (−20) = 17 + 20 = 37.', '17 − (−20) = 17 + 20 = 37.'),
      Q(4, 'Waarom is dit \'n slegte plan om net te besluit: "die Sahara het niks, laat ons dit gebruik vir ál ons vullis"?', 'Why is it a bad plan to say: "the Sahara has nothing, let us use it for all our rubbish"?', 'Mense, diere en plante leef daar, en vullis kan grondwater en oases bederf', 'People, animals and plants live there, and rubbish can spoil groundwater and oases', ['Omdat sand nie vullis hou nie', 'Omdat die Sahara vol sneeu is', 'Omdat niemand die Sahara ken nie'], ['Because sand does not hold rubbish', 'Because the Sahara is full of snow', 'Because nobody knows the Sahara'], '"Leeg" lyk is nie ledig nie; water is kosbaar.', '"Empty" does not mean nobody lives there; water is precious.'),
      Q(5, 'Plek A: gemiddeld 30 °C in Julie, 12 °C in Januarie, 10 mm reën per jaar. Plek B: 16 °C in Julie, −22 °C in Januarie, 450 mm reën (meeste sneeu) per jaar. Watter beskrywing pas?', 'Place A: 30 °C average in July, 12 °C in January, 10 mm of rain per year. Place B: 16 °C in July, −22 °C in January, 450 mm of rain (mostly snow) per year. Which description fits?', 'A is \'n woestyn (op die noordelike halfrond) en B is \'n naaldwoud', 'A is a desert (in the northern hemisphere) and B is a conifer forest', ['A is \'n naaldwoud en B \'n woestyn', 'Albei is reënwoude', 'A is \'n reënwoud en B \'n woestyn'], ['A is a conifer forest and B a desert', 'Both are rainforests', 'A is a rainforest and B a desert'], 'Baie warm en baie droog is woestyn; baie koue winters met sneeu is naaldwoud.', 'Very hot and very dry is desert; very cold winters with snow is conifer forest.'),
      Q(5, 'Boere wil dikwels woestyngrond met besproeiing gebruik. Waarom kan dit na jare vir die grond skadelik wees, al is daar genoeg water uit \'n put?', 'Farmers often want to use desert land with irrigation. Why can this harm the soil after years, even if there is enough water from a well?', 'Water verdamp in die hitte en laat sout agter; die grond word sout en onvrugbaar, en grondwater raak op', 'Water evaporates in the heat and leaves salt behind; the soil becomes salty and infertile, and groundwater runs out', ['Water maak sand altyd sagter', 'Water vries in die woestyn', 'Besproeiing maak die son kouer'], ['Water always makes sand softer', 'Water freezes in the desert', 'Irrigation makes the sun colder'], 'Verdamping laat sout agter, en grondwater hernu stadig.', 'Evaporation leaves salt behind, and groundwater renews slowly.'),
      Q(5, 'Naaldwoude het miljoene bome. Waarom kan hulle tog in gevaar wees as kap nie beplan word nie?', 'Conifer forests have millions of trees. Why can they still be at risk if logging is not planned?', 'Bome groei stadig in die koue, so gekapte woud herstel stadig', 'Trees grow slowly in the cold, so cut forest recovers slowly', ['Bome groei vinniger as ons kap', 'Koue maak bome onsterflik', 'Woude het geen diere nie'], ['Trees grow faster than we cut', 'Cold makes trees immortal', 'Forests have no animals'], 'Kort groeitye beteken stadige herstel.', 'Short growing seasons mean slow recovery.'),
    ],
  },
  // ───────────── 23 ─────────────
  {
    id: 'geo-bevolking-sa',
    title: B('Mense en bevolking in Suid-Afrika', 'People and population in South Africa'),
    blurb: B('Hoeveel mense woon waar, en hoekom? Leer om digtheid te bereken.', 'How many people live where, and why? Learn to work out density.'),
    pic: 'busts-in-silhouette',
    ages: ['9-11'],
    pages: [
      {
        title: B('Verspreiding en digtheid', 'Distribution and density'),
        pic: 'busts-in-silhouette',
        text: B(
          'Bevolking is al die mense wat in \'n gebied woon. Bevolkingsverspreiding wys waar die mense woon: op \'n kaart sien jy digte kolle en leë kolle.\n\nBevolkingsdigtheid meet hoe saamgepak mense is: die gemiddelde aantal mense per vierkante kilometer (km²).\n\nDigtheid = aantal mense ÷ oppervlakte in km².\n\nVoorbeeld: 2 000 mense op 40 km² is 2 000 ÷ 40 = 50 mense per km².',
          'Population is all the people living in an area. Population distribution shows where people live: on a map you see crowded spots and empty spots.\n\nPopulation density measures how packed people are: the average number of people per square kilometre (km²).\n\nDensity = number of people ÷ area in km².\n\nExample: 2 000 people on 40 km² is 2 000 ÷ 40 = 50 people per km².',
        ),
      },
      {
        title: B('Mense per provinsie', 'People per province'),
        diagram: {
          svg:
            '<rect x="0" y="0" width="400" height="300" fill="#fbf6ea"/>' +
            '<path d="M40 20 L40 250 L380 250" fill="none" stroke="#333" stroke-width="2"/>' +
            '<g stroke="#333" stroke-width="1.5">' +
            '<rect x="45" y="100" width="28" height="150" fill="#f2a28f"/>' +
            '<rect x="81" y="126" width="28" height="124" fill="#f7d9a8"/>' +
            '<rect x="117" y="176" width="28" height="74" fill="#bcd8f2"/>' +
            '<rect x="153" y="178" width="28" height="72" fill="#bcd8f2"/>' +
            '<rect x="189" y="180" width="28" height="70" fill="#bcd8f2"/>' +
            '<rect x="225" y="199" width="28" height="51" fill="#cde8bd"/>' +
            '<rect x="261" y="212" width="28" height="38" fill="#cde8bd"/>' +
            '<rect x="297" y="220" width="28" height="30" fill="#cde8bd"/>' +
            '<rect x="333" y="236" width="28" height="14" fill="#cde8bd"/></g>' +
            '<path d="M36 100 L44 100 M36 175 L44 175 M36 250 L44 250" stroke="#333" stroke-width="2"/>',
          parts: [
            { id: 'gp', x: 59, y: 90, name: B('Gauteng', 'Gauteng'), info: B('Ongeveer 15 miljoen mense (Sensus 2022, afgerond): die meeste, al is dit die kleinste provinsie na oppervlakte.', 'About 15 million people (Census 2022, rounded): the most, even though it is the smallest province by area.') },
            { id: 'kzn', x: 95, y: 116, name: B('KwaZulu-Natal', 'KwaZulu-Natal'), info: B('Ongeveer 12 miljoen: die tweede meeste.', 'About 12 million: the second most.') },
            { id: 'wc', x: 131, y: 166, name: B('Wes-Kaap', 'Western Cape'), info: B('Ongeveer 7 miljoen, meestal in en om Kaapstad.', 'About 7 million, mostly in and around Cape Town.') },
            { id: 'lp', x: 203, y: 170, name: B('Limpopo', 'Limpopo'), info: B('Ongeveer 7 miljoen, meestal in landelike dorpe en dorpies.', 'About 7 million, mostly in rural villages and towns.') },
            { id: 'fs', x: 311, y: 210, name: B('Vrystaat', 'Free State'), info: B('Ongeveer 3 miljoen op \'n groot oppervlakte: dus ylerig.', 'About 3 million on a big area: so thinly populated.') },
            { id: 'nc', x: 347, y: 226, name: B('Noord-Kaap', 'Northern Cape'), info: B('Ongeveer 1,4 miljoen: die minste, al is dit die grootste provinsie.', 'About 1.4 million: the fewest, even though it is the biggest province.') },
          ],
        },
        text: B(
          'Die staafgrafiek wys die benaderde bevolking van elke provinsie volgens die 2022-sensus (afgerond): Gauteng, KwaZulu-Natal, Wes-Kaap, Oos-Kaap, Limpopo, Mpumalanga, Noordwes, Vrystaat, Noord-Kaap. Saam is dit ongeveer 62 miljoen.\n\nGauteng is die kleinste provinsie, maar het die meeste mense. Die Noord-Kaap is die grootste, maar het die minste.',
          'The bar graph shows the approximate population of each province according to the 2022 census (rounded): Gauteng, KwaZulu-Natal, Western Cape, Eastern Cape, Limpopo, Mpumalanga, North West, Free State, Northern Cape. Together that is about 62 million.\n\nGauteng is the smallest province but has the most people. The Northern Cape is the biggest but has the fewest.',
        ),
      },
      {
        title: B('Dig of ylerig?', 'Crowded or thin?'),
        diagram: {
          svg:
            '<rect x="0" y="0" width="400" height="300" fill="#fbf6ea"/>' +
            '<rect x="30" y="60" width="150" height="150" fill="#f1f7e6" stroke="#333" stroke-width="2"/>' +
            '<rect x="220" y="60" width="150" height="150" fill="#f1f7e6" stroke="#333" stroke-width="2"/>' +
            '<g fill="#e74c3c" stroke="#333" stroke-width="1.5"><circle cx="60" cy="90" r="6"/><circle cx="140" cy="110" r="6"/><circle cx="90" cy="170" r="6"/><circle cx="155" cy="185" r="6"/>' +
            [0, 1, 2, 3, 4, 5].flatMap((i) => [85, 120, 155, 190].map((y) => `<circle cx="${238 + i * 25}" cy="${y}" r="6"/>`)).join('') +
            '</g>' +
            '<path d="M30 235 L180 235 M220 235 L370 235 M30 229 L30 241 M180 229 L180 241 M220 229 L220 241 M370 229 L370 241" stroke="#333" stroke-width="2"/>',
          parts: [
            { id: 'thin', x: 105, y: 135, name: B('Ylerig bevolk', 'Thinly populated'), info: B('4 mense in \'n vierkant van 1 km²: digtheid 4 per km².', '4 people in a square of 1 km²: density 4 per km².') },
            { id: 'dense', x: 295, y: 135, name: B('Dig bevolk', 'Densely populated'), info: B('24 mense in dieselfde grootte vierkant: digtheid 24 per km², ses keer soveel.', '24 people in the same size square: density 24 per km², six times as many.') },
            { id: 'p', x: 60, y: 90, name: B('Een persoon', 'One person'), info: B('Elke rooi kolletjie is een persoon (in die prent is die getalle klein; dit is net om die idee te wys).', 'Each red dot is one person (the numbers in the picture are small; this is only to show the idea).') },
            { id: 'same', x: 200, y: 235, name: B('Dieselfde oppervlakte', 'Same area'), info: B('Albei vierkante is ewe groot, so ons kan die getal mense regverdig vergelyk.', 'Both squares are the same size, so we can compare the numbers of people fairly.') },
          ],
        },
        text: B(
          'Twee vierkante van dieselfde grootte: een met 4 mense, een met 24. Die tweede is dikker bevolk: sy digtheid is hoër.\n\nIn die regte lewe: Gauteng het ongeveer 15 miljoen mense op ongeveer 18 000 km²: ongeveer 830 per km². Die Noord-Kaap het ongeveer 1,4 miljoen op ongeveer 373 000 km²: net ongeveer 4 per km². Vir die hele Suid-Afrika is dit ongeveer 50 per km².',
          'Two squares of the same size: one with 4 people, one with 24. The second is more densely populated: its density is higher.\n\nIn real life: Gauteng has about 15 million people on about 18 000 km²: roughly 830 per km². The Northern Cape has about 1.4 million on about 373 000 km²: only about 4 per km². For the whole of South Africa it is about 50 per km².',
        ),
      },
      {
        title: B('Hoekom woon mense waar hulle woon?', 'Why do people live where they do?'),
        pic: 'house',
        text: B(
          'Mense vestig hulle waar daar water is, goeie grond, \'n aangename klimaat, werk en vervoer. Gauteng het baie mense omdat goud op die Witwatersrand ontdek is en groot stede en werk gegroei het. Kaapstad en Durban het hawens.\n\nIn droë gebiede soos die Karoo en Noord-Kaap is water skaars, daarom is dit ylerig bevolk.\n\nWette uit die verlede, soos gedwonge verskuiwings, het ook bepaal waar baie mense nou woon.',
          'People settle where there is water, good soil, a pleasant climate, work and transport. Gauteng has many people because gold was found on the Witwatersrand and big cities and jobs grew. Cape Town and Durban have harbours.\n\nIn dry areas such as the Karoo and Northern Cape water is scarce, so they are thinly populated.\n\nLaws of the past, such as forced removals, also decided where many people live today.',
        ),
      },
      {
        title: B('Platteland na stad', 'From countryside to city'),
        pic: 'cityscape',
        text: B(
          'Landelik beteken platteland: plase en dorpies met oop grond. Stedelik beteken in \'n stad of dorp.\n\nBaie mense trek van die platteland na stede. Stootfaktore dryf hulle weg: min werk, droogte, ver skole en klinieke. Trekfaktore lok hulle: werk, skole, hospitale.\n\nStede groei, maar daar kom probleme: nie genoeg huise nie (informele nedersettings), verkeer, druk op water en krag.',
          'Rural means countryside: farms and villages with open land. Urban means in a city or town.\n\nMany people move from the countryside to the cities. Push factors drive them away: little work, drought, distant schools and clinics. Pull factors attract them: jobs, schools, hospitals.\n\nCities grow, but problems arrive: not enough houses (informal settlements), traffic, pressure on water and power.',
        ),
      },
    ],
    asks: [
      Q(1, 'Wat is bevolkingsdigtheid?', 'What is population density?', 'Die gemiddelde aantal mense per vierkante kilometer', 'The average number of people per square kilometre', ['Die aantal huise in \'n stad', 'Die hoogte van die grond', 'Die aantal provinsies'], ['The number of houses in a city', 'The height of the land', 'The number of provinces'], 'Digtheid = mense ÷ oppervlakte.', 'Density = people ÷ area.'),
      Q(1, 'Watter provinsie het die meeste mense?', 'Which province has the most people?', 'Gauteng', 'Gauteng', ['Noord-Kaap', 'Vrystaat', 'Noordwes'], ['Northern Cape', 'Free State', 'North West'], 'Gauteng het ongeveer 15 miljoen mense.', 'Gauteng has about 15 million people.'),
      Q(1, 'Watter provinsie het die minste mense?', 'Which province has the fewest people?', 'Noord-Kaap', 'Northern Cape', ['Gauteng', 'Wes-Kaap', 'KwaZulu-Natal'], ['Gauteng', 'Western Cape', 'KwaZulu-Natal'], 'Die Noord-Kaap het ongeveer 1,4 miljoen mense.', 'The Northern Cape has about 1.4 million people.'),
      Q(1, 'Wat beteken "landelik"?', 'What does "rural" mean?', 'Platteland, met plase en dorpies', 'Countryside, with farms and villages', ['In \'n groot stad', 'Op die see', 'In \'n myn'], ['In a big city', 'On the sea', 'In a mine'], 'Stedelik is die teenoorgestelde: stad.', 'Urban is the opposite: city.'),
      Q(2, 'Wat meet bevolkingsverspreiding?', 'What does population distribution show?', 'Waar mense woon: digte en leë kolle', 'Where people live: crowded and empty spots', ['Hoe oud mense is', 'Hoeveel mense werk het', 'Hoe lank mense leef'], ['How old people are', 'How many people have jobs', 'How long people live'], 'Verspreiding is die patroon van waar mense woon.', 'Distribution is the pattern of where people live.'),
      Q(2, 'Bereken die digtheid: 600 mense op 20 km².', 'Work out the density: 600 people on 20 km².', '30 mense per km²', '30 people per km²', ['12 000 mense per km²', '580 mense per km²', '3 mense per km²'], ['12 000 people per km²', '580 people per km²', '3 people per km²'], '600 ÷ 20 = 30.', '600 ÷ 20 = 30.'),
      Q(2, 'Watter een is \'n trekfaktor?', 'Which one is a pull factor?', 'Werk en skole in die stad', 'Jobs and schools in the city', ['Droogte op die plaas', 'Geen kliniek naby nie', 'Min werk op die platteland'], ['Drought on the farm', 'No clinic nearby', 'Little work in the countryside'], 'Trekfaktore lok mense na \'n plek.', 'Pull factors attract people to a place.'),
      Q(2, 'Watter een is \'n stootfaktor?', 'Which one is a push factor?', 'Droogte wat die oeste misluk', 'Drought that makes the harvest fail', ['\'n Nuwe hospitaal in die stad', 'Goeie skole in die stad', 'Meer werk in die stad'], ['A new hospital in the city', 'Good schools in the city', 'More jobs in the city'], 'Stootfaktore dryf mense weg van \'n plek.', 'Push factors drive people away from a place.'),
      Q(2, 'Hoekom het Kaapstad en Durban baie mense?', 'Why do Cape Town and Durban have many people?', 'Hulle is groot hawestede met werk en handel', 'They are big port cities with jobs and trade', ['Hulle lê in woestyne', 'Hulle is nuwe stede sonder water', 'Hulle het geen paaie nie'], ['They lie in deserts', 'They are new cities without water', 'They have no roads'], 'Hawens bring handel en werk.', 'Harbours bring trade and jobs.'),
      Q(2, 'Wat is \'n informele nedersetting?', 'What is an informal settlement?', 'Huise wat sonder volle dienste gebou is, dikwels aan die rand van \'n stad', 'Houses built without full services, often at the edge of a city', ['\'n Luukse woonbuurt', '\'n Plaas met baie diere', '\'n Winkelsentrum'], ['A luxury suburb', 'A farm with many animals', 'A shopping mall'], 'Dit gebeur wanneer stede vinnig groei.', 'It happens when cities grow quickly.'),
      Q(3, 'Die Noord-Kaap is die grootste provinsie maar het die minste mense. Wat is \'n goeie rede?', 'The Northern Cape is the biggest province but has the fewest people. What is a good reason?', 'Dit is baie droog, met min water en min werk', 'It is very dry, with little water and few jobs', ['Dit het geen son nie', 'Almal word daar gebore en verhuis dan', 'Dit het te veel reën'], ['It has no sun', 'Everyone is born there and then moves away', 'It has too much rain'], 'Water en werk bepaal baie waar mense woon.', 'Water and work decide largely where people live.'),
      Q(3, 'Gauteng is klein maar vol mense. Watter rede pas die beste?', 'Gauteng is small but full of people. Which reason fits best?', 'Die goudvelde en groot stede het werk en nuwe mense gelok', 'The goldfields and big cities attracted work and newcomers', ['Dit lê aan die see', 'Dit het die meeste woestyn', 'Dit het die meeste plase'], ['It lies on the sea', 'It has the most desert', 'It has the most farms'], 'Gauteng groei om Johannesburg en Pretoria.', 'Gauteng grew around Johannesburg and Pretoria.'),
      Q(3, 'Provinsie P het 3 miljoen mense en provinsie Q het 6 miljoen. Wat kan jy daaruit sê oor hul digtheid?', 'Province P has 3 million people and province Q 6 million. What can you say about their density?', 'Niks sonder om die oppervlaktes te ken nie', 'Nothing without knowing their areas', ['Q is dikker bevolk', 'P is dikker bevolk', 'Hulle is ewe dig'], ['Q is more densely populated', 'P is more densely populated', 'They are equally dense'], 'Digtheid hang van mense én oppervlakte af.', 'Density depends on both people and area.'),
      Q(3, 'Wat doen stede se vinnige groei dikwels aan dienste?', 'What does fast growth of cities often do to services?', 'Dit sit druk op water, krag, huise en paaie', 'It puts pressure on water, power, housing and roads', ['Dit maak al die dienste goedkoper', 'Dit laat huise verdwyn', 'Dit het geen uitwerking nie'], ['It makes all services cheaper', 'It makes houses disappear', 'It has no effect'], 'Meer mense beteken groter vraag.', 'More people mean bigger demand.'),
      Q(3, 'Hoekom kan wette uit die verlede nog steeds beïnvloed waar mense bly?', 'Why can laws of the past still affect where people live?', 'Gedwonge verskuiwings het gemeenskappe ver van werk gevestig, en dit bly lank', 'Forced removals placed communities far from work, and this lasts a long time', ['Omdat wette nooit verander nie', 'Omdat mense nie mag trek nie', 'Omdat wette huise bou'], ['Because laws never change', 'Because people may not move', 'Because laws build houses'], 'Plekke waar mense gevestig is, verander stadig.', 'Places where people were settled change slowly.'),
      Q(3, 'Watter van die volgende is \'n geografiese rede waarom mense naby riviere woon?', 'Which of the following is a geographical reason why people live near rivers?', 'Water vir drink, boerdery en vervoer', 'Water for drinking, farming and transport', ['Riviere is altyd warm', 'Riviere het geen diere nie', 'Riviere hou nooit op nie'], ['Rivers are always warm', 'Rivers have no animals', 'Rivers never end'], 'Water is een van mense se eerste behoeftes.', 'Water is one of people\'s first needs.'),
      Q(4, 'Gauteng: ongeveer 15 000 000 mense op 18 000 km². Hoeveel mense per km² is dit, ongeveer? (Wys jou werk.)', 'Gauteng: about 15 000 000 people on 18 000 km². About how many people per km² is that? (Show working.)', 'Ongeveer 830', 'About 830', ['Ongeveer 8 300', 'Ongeveer 83', 'Ongeveer 270 000 000'], ['About 8 300', 'About 83', 'About 270 000 000'], '15 000 000 ÷ 18 000 ≈ 833.', '15 000 000 ÷ 18 000 ≈ 833.'),
      Q(4, 'Noord-Kaap: 1 400 000 mense op 373 000 km². Hoeveel mense per km² is dit ongeveer?', 'Northern Cape: 1 400 000 people on 373 000 km². About how many people per km² is that?', 'Ongeveer 4', 'About 4', ['Ongeveer 40', 'Ongeveer 400', 'Ongeveer 0,4'], ['About 40', 'About 400', 'About 0.4'], '1 400 000 ÷ 373 000 ≈ 3,75, afgerond 4.', '1 400 000 ÷ 373 000 ≈ 3.75, rounded 4.'),
      Q(4, 'Gauteng se digtheid is ongeveer 830 en Noord-Kaap s\'n ongeveer 4. Ongeveer hoeveel keer digter is Gauteng?', 'Gauteng\'s density is about 830 and the Northern Cape\'s about 4. About how many times denser is Gauteng?', 'Ongeveer 200 keer', 'About 200 times', ['Ongeveer 20 keer', 'Ongeveer 2 keer', 'Ongeveer 2 000 keer'], ['About 20 times', 'About 2 times', 'About 2 000 times'], '830 ÷ 4 ≈ 207, dus ongeveer 200.', '830 ÷ 4 ≈ 207, so about 200.'),
      Q(4, 'Lees: "Die staafgrafiek wys Limpopo en die Wes-Kaap het byna dieselfde bevolking." Watter bewering is veilig?', 'Read: "The bar graph shows Limpopo and the Western Cape have almost the same population." Which statement is safe?', 'Hul bevolking is ewe groot, maar ons weet nie hul digtheid nie, want ons weet nie hul oppervlakte nie', 'Their populations are equal, but we do not know their density, because we do not know their areas', ['Hulle is ewe dig bevolk', 'Limpopo is groter, dus digter', 'Die Wes-Kaap het geen stede nie'], ['They are equally dense', 'Limpopo is bigger, so denser', 'The Western Cape has no cities'], 'Staafgrafiek toon mense, nie digtheid nie.', 'The bar graph shows people, not density.'),
      Q(4, 'Hoekom kan \'n platteland-dorpie se skool sluit as baie gesinne na die stad trek?', 'Why might a rural village school close if many families move to the city?', 'Daar is te min kinders oor om die skool te regverdig', 'There are too few children left to justify the school', ['Omdat stede alle skole afbreek', 'Omdat kinders nie skool toe wil gaan nie', 'Omdat dit altyd droog is'], ['Because cities pull down all schools', 'Because children do not want to go to school', 'Because it is always dry'], 'Landelike dienste hang van mense af.', 'Rural services depend on people.'),
      Q(5, 'Dorp A: 5 000 mense op 25 km². Dorp B: 12 000 mense op 80 km². Watter dorp is digter bevolk? (Wys jou werk.)', 'Town A: 5 000 people on 25 km². Town B: 12 000 people on 80 km². Which town is more densely populated? (Show working.)', 'Dorp A: 200 per km² teen 150 per km²', 'Town A: 200 per km² against 150 per km²', ['Dorp B: 200 per km² teen 150 per km²', 'Albei dieselfde', 'Dorp B, want dit het meer mense'], ['Town B: 200 per km² against 150 per km²', 'Both the same', 'Town B, because it has more people'], '5 000 ÷ 25 = 200; 12 000 ÷ 80 = 150.', '5 000 ÷ 25 = 200; 12 000 ÷ 80 = 150.'),
      Q(5, 'Die bevolking van \'n dorp verdubbel, maar die oppervlakte bly dieselfde. Wat gebeur met die digtheid, en wat beteken dit vir die dorp?', 'A town\'s population doubles, but its area stays the same. What happens to the density, and what does it mean for the town?', 'Die digtheid verdubbel; meer mense deel dieselfde ruimte, water en dienste', 'The density doubles; more people share the same space, water and services', ['Die digtheid halveer', 'Die digtheid bly dieselfde', 'Daar is nou meer ruimte per persoon'], ['The density halves', 'The density stays the same', 'There is now more space per person'], 'Dubbel soveel mense op dieselfde grond is dubbel die digtheid.', 'Twice as many people on the same land is twice the density.'),
      Q(5, 'Maak \'n voorspelling: \'n groot droogte tref \'n landelike distrik van die Oos-Kaap vir drie jaar. Wat sal waarskynlik met sy bevolking en die stede nabyby gebeur?', 'Make a prediction: a big drought hits a rural district of the Eastern Cape for three years. What will probably happen to its population and the nearby cities?', 'Meer mense trek na stede (stootfaktor); die distrik word ylerig en stede kry meer druk', 'More people move to cities (push factor); the district becomes thinner and cities come under more pressure', ['Meer mense kom na die distrik', 'Stede word leër', 'Niks verander nie'], ['More people come to the district', 'Cities become emptier', 'Nothing changes'], 'Droogte is \'n stootfaktor; die stad is die trekfaktor.', 'Drought is a push factor; the city is the pull factor.'),
    ],
  },
];
