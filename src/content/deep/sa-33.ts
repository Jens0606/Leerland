// South Africa course, coverage round: first meetings at the coast, a sailor's life, elections, justice, remembering.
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

// ───────────── First meetings at the coast ─────────────
const meetings: Unit = {
  id: 'sa-first-meetings',
  title: B(`Eerste ontmoetings aan die kus: Dias, Da Gama en die Khoikhoi`, `First meetings at the coast: Dias, Da Gama and the Khoikhoi`),
  blurb: B(`Waarom het Portugese seevaarders om Afrika gevaar, en wat het die mense wat daar gewoon het, gesien?`, `Why did Portuguese sailors sail around Africa, and what did the people who lived there see?`),
  pic: 'sailboat',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 2, subject: 'Social Sciences', topic: 'Explorers from Europe find southern Africa: reasons for the voyages; inventions and influence from elsewhere' },
    { grade: 6, term: 2, subject: 'Social Sciences', topic: 'Dias and the Khoikhoi at Mossel Bay, 1488; the voyages of Dias and Da Gama' },
  ],
  pages: [
    {
      title: B(`Hoekom seil?`, `Why sail?`),
      pic: 'compass',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#e6f3fb"/>` +
          `<rect x="0" y="228" width="400" height="72" fill="#8ec3e6"/>` +
          `<path d="M0 232 Q50 222 100 232 T200 232 T300 232 T400 232" fill="none" stroke="#2b7bb9" stroke-width="3"/>` +
          `<polygon points="70,204 330,204 306,246 100,246" fill="#8a5a2b" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>` +
          `<polygon points="306,204 340,190 338,204" fill="#6b4a2b" stroke="#333" stroke-width="2"/>` +
          `<line x1="150" y1="204" x2="150" y2="40" stroke="#6b4a2b" stroke-width="6"/>` +
          `<line x1="250" y1="204" x2="250" y2="62" stroke="#6b4a2b" stroke-width="6"/>` +
          `<polygon points="150,46 150,176 66,170" fill="#fff4d6" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>` +
          `<polygon points="250,68 250,184 168,180" fill="#fff4d6" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>` +
          `<path d="M150 46 L170 54 L150 62" fill="#c0392b" stroke="#333" stroke-width="1.5"/>` +
          `<rect x="318" y="176" width="22" height="30" fill="#6b4a2b" stroke="#333" stroke-width="2"/>` +
          `<rect x="326" y="226" width="12" height="40" fill="#6b4a2b" stroke="#333" stroke-width="2" transform="rotate(10 332 232)"/>` +
          `<circle cx="200" cy="226" r="9" fill="#f2c230" stroke="#333" stroke-width="2"/>`,
        parts: [
          { id: 'lateen', x: 108, y: 140, name: B(`Driehoekige seil (lateenseil)`, `Triangular sail (lateen sail)`), info: B(`Hierdie seil kom van Arabiese skepe. Dit laat 'n skip teen die wind in seil.`, `This sail comes from Arab ships. It lets a ship sail against the wind.`) },
          { id: 'sail2', x: 214, y: 138, name: B(`Tweede seil`, `Second sail`), info: B(`Meer seile gee meer spoed op lang reise.`, `More sails give more speed on long voyages.`) },
          { id: 'mast', x: 150, y: 90, name: B(`Mas`, `Mast`), info: B(`Die hoë paal wat die seil dra.`, `The tall pole that holds the sail.`) },
          { id: 'hull', x: 200, y: 232, name: B(`Romp en lasruim`, `Hull and cargo hold`), info: B(`Hier is kos, water en handelsgoedere gestoor. 'n Karavel was klein en vinnig.`, `Food, water and trade goods were stored here. A caravel was small and fast.`) },
          { id: 'rudder', x: 332, y: 256, name: B(`Roer`, `Rudder`), info: B(`Dit stuur die skip. Die Portugese het dit aan die agterkant gehad.`, `It steers the ship. The Portuguese had it at the back.`) },
          { id: 'cabin', x: 330, y: 190, name: B(`Agterdek`, `Stern deck`), info: B(`Hier het die kaptein en stuurman gewerk met kompas en kaarte.`, `The captain and pilot worked here with compass and charts.`) },
        ],
      },
      text: B(
        `In die 1400's wou Europeërs spesery, sy en goud uit Asië koop. Die landpad was lank en duur. Daarom het Portugese seevaarders na 'n seeroete om Afrika gesoek. Hulle was ook nuuskierig, wou ryk word en glo dat hulle geloof kon versprei.\n\nDie seereise was moontlik deur kennis uit baie plekke. Die kompas en buskruit het uit China gekom. Die driehoekige seil van die karavel het uit die Arabiese wêreld gekom. Die astrolabium is deur Griekse en Arabiese geleerdes verbeter. Europa het dus van ander wêrelddele geleer.`,
        `In the 1400s Europeans wanted to buy spices, silk and gold from Asia. The land route was long and costly. So Portuguese sailors looked for a sea route around Africa. They were also curious, wanted to get rich and believed they could spread their faith.\n\nThe sea voyages were possible because of knowledge from many places. The compass and gunpowder came from China. The triangular sail of the caravel came from the Arab world. The astrolabe was improved by Greek and Arab scholars. Europe therefore learned from other parts of the world.`,
      ),
    },
    {
      title: B(`Bartolomeu Dias, 1488`, `Bartolomeu Dias, 1488`),
      pic: 'anchor',
      text: B(
        `In 1487 het koning João II van Portugal vir Bartolomeu Dias met drie skepe uitgestuur. 'n Storm het hulle om die suidpunt van Afrika gedryf sonder dat hulle dit gesien het. Dias het terug geseil en in 1488 by Mosselbaai geland, waar hy Khoikhoi-herders met hul beeste ontmoet het. Die ontmoeting was gespanne: nie een kant het die ander se taal verstaan nie.\n\nDias het verder oos gevaar, 'n klipkruis (padrão) by Kwaaihoek opgerig en toe omgedraai omdat sy bemanning moeg en bang was. Op pad terug het hy die kaap gesien en dit Kaap van Storms genoem. Die koning het dit later Kaap die Goeie Hoop genoem.`,
        `In 1487 King João II of Portugal sent Bartolomeu Dias out with three ships. A storm drove them south and around the southern tip of Africa, without their seeing it. Dias turned back and landed at Mossel Bay in 1488, where he met Khoikhoi herders with their cattle. The first meeting was tense: neither side understood the other's language.\n\nDias sailed further east, set up a stone cross (padrão) at Kwaaihoek, and then turned back because his crew was tired and afraid. On the way back he saw the cape. He called it the Cape of Storms; the king called it the Cape of Good Hope.`,
      ),
    },
    {
      title: B(`Vasco da Gama, 1497–98`, `Vasco da Gama, 1497–98`),
      pic: 'ship',
      text: B(
        `In Julie 1497 het Vasco da Gama met vier skepe uit Lissabon vertrek. Hy het om die Kaap gevaar, in Mosselbaai gestop en met die Khoikhoi geruil. Rondom Kersdag het hy die kus van die huidige KwaZulu-Natal gesien en dit Natal (Kersfees) genoem.\n\nIn Malindi, in die huidige Kenia, het 'n plaaslike loods saamgevaar wat die moessonwinde oor die Indiese Oseaan geken het. In Mei 1498 het hulle Calicut in Indië bereik. Die seeroete was oop, maar die mense langs die kus was nie "ontdek" nie. Hulle het al lank daar gewoon en handel gedryf.`,
        `In July 1497 Vasco da Gama left Lisbon with four ships. He sailed around the Cape, stopped at Mossel Bay and traded with the Khoikhoi. Around Christmas Day he sighted the coast of today's KwaZulu-Natal and called it Natal (Christmas).\n\nAt Malindi, in present-day Kenya, a local pilot joined who knew the monsoon winds across the Indian Ocean. In May 1498 they reached Calicut in India. The sea route was open, but the people along the coast had not been "discovered". They had lived and traded there for a long time.`,
      ),
    },
    {
      title: B(`Die Poskantoor-boom`, `The Post Office Tree`),
      pic: 'envelope',
      text: B(
        `Daar was geen telefone of radio's nie. Hoe het skepe boodskappe gestuur? In 1500 het die Portugese kaptein Pêro de Ataíde by Mosselbaai 'n brief in 'n ou skoen gelaat en dit in 'n boom gehang. Dit het vertel dat van sy skepe vergaan het. Die volgende vloot het dit gevind en gelees.\n\nDaarna het seevaarders die plek as 'n "poskantoor" gebruik. Vandag staan 'n melkhoutboom in Mosselbaai wat die Poskantoor-boom genoem word, en daar is 'n posbus in die vorm van 'n skoen. Dit herinner ons aan die vroeë kommunikasie en aan die baie gevare van lang seereise.`,
        `There were no telephones or radios. How did ships send messages? In 1500 the Portuguese captain Pêro de Ataíde left a letter in an old shoe at Mossel Bay and hung it in a tree. It told that some of his ships had been lost. The next fleet found it and read it.\n\nAfter that sailors used the place as a "post office". Today a milkwood tree in Mossel Bay is called the Post Office Tree, and there is a post box in the shape of a shoe. It reminds us of early communication and of the many dangers of long sea voyages.`,
      ),
    },
    {
      title: B(`Twee kante van die storie`, `Two sides of the story`),
      pic: 'busts-in-silhouette',
      text: B(
        `Dieselfde gebeurtenis lyk verskillend, afhangend van wie jy is. Vir die Portugese was Mosselbaai 'n plek met vars water op 'n belangrike seeroete. Vir die Khoikhoi was dit hul weiveld, en die vreemdelinge met groot skepe was iets nuuts, miskien gevaarlik, miskien 'n geleentheid om te ruil. Albei kante was nuuskierig en versigtig.\n\nDaarom sê ons "Europeërs het aangekom" en nie net "ontdek" nie: die land was nie leeg nie. Die seeroete het Suid-Afrika deel van wêreldhandel gemaak, maar dit het mettertyd ook baie veranderinge vir die mense wat reeds hier gewoon het, gebring.`,
        `The same event looks different depending on who you are. For the Portuguese, Mossel Bay was a place with fresh water on an important sea route. For the Khoikhoi it was their grazing land, and strangers with big ships were something new, perhaps dangerous, perhaps a chance to trade. Both sides were curious and cautious.\n\nThat is why we say "Europeans arrived" and not just "discovered": the land was not empty. The sea route made South Africa part of world trade, but over time it also brought many changes for the people who already lived here.`,
      ),
    },
  ],
  asks: [
    Q(1, `Wie het in 1488 om die suidpunt van Afrika gevaar?`, `Who sailed around the southern tip of Africa in 1488?`, `Bartolomeu Dias`, `Bartolomeu Dias`, [`Jan van Riebeeck`, `Cecil Rhodes`, `Paul Kruger`], [`Jan van Riebeeck`, `Cecil Rhodes`, `Paul Kruger`], `Dias was 'n Portugese seevaarder.`, `Dias was a Portuguese sailor.`),
    Q(1, `By watter baai het Dias die Khoikhoi ontmoet?`, `At which bay did Dias meet the Khoikhoi?`, `Mosselbaai`, `Mossel Bay`, [`Tafelbaai`, `Algoabaai`, `Saldanhabaai`], [`Table Bay`, `Algoa Bay`, `Saldanha Bay`], `Daar was herders met beeste.`, `There were herders with cattle.`),
    Q(1, `Uit watter land het Dias en Da Gama gekom?`, `From which country did Dias and Da Gama come?`, `Portugal`, `Portugal`, [`Nederland`, `Engeland`, `China`], [`The Netherlands`, `England`, `China`], `Hulle was Portugese seevaarders.`, `They were Portuguese sailors.`),
    Q(1, `Wie het in 1498 per see Indië bereik?`, `Who reached India by sea in 1498?`, `Vasco da Gama`, `Vasco da Gama`, [`Bartolomeu Dias`, `Jan van Riebeeck`, `Marco Polo`], [`Bartolomeu Dias`, `Jan van Riebeeck`, `Marco Polo`], `Hy het om Afrika gevaar.`, `He sailed around Africa.`),
    Q(2, `Hoekom wou Europeërs 'n seeroete na Asië vind?`, `Why did Europeans want to find a sea route to Asia?`, `Om spesery, sy en goud te kry`, `To get spices, silk and gold`, [`Om dorre woestyne te gaan sien`, `Om Antarktika vir die eerste keer te vind`, `Om sneeu na warm lande te bring`], [`To go and see dry deserts`, `To find Antarctica for the first time`, `To bring snow to warm countries`], `Die handel was winsgewend.`, `The trade was profitable.`),
    Q(2, `Watter naam het Dias aan die kaap gegee?`, `What name did Dias give the cape?`, `Kaap van Storms`, `Cape of Storms`, [`Kaap Agulhas`, `Kaap die Goeie Hoop`, `Kaap Natal`], [`Cape Agulhas`, `Cape of Good Hope`, `Cape Natal`], `Die koning het later die naam verander.`, `The king later changed the name.`),
    Q(2, `Wat beteken "Natal" in Portugees?`, `What does "Natal" mean in Portuguese?`, `Kersfees`, `Christmas`, [`Strand`, `Suide`, `Berglandskap`], [`Seaside`, `Southward`, `Mountainous`], `Da Gama het die kus rondom Kersdag gesien.`, `Da Gama saw the coast around Christmas Day.`),
    Q(2, `Watter instrument wys die rigting op see?`, `Which instrument shows direction at sea?`, `Die kompas`, `The compass`, [`Die horlosie`, `Die klok`, `Die termometer`], [`The clock`, `The bell`, `The thermometer`], `Die naald wys noord.`, `The needle points north.`),
    Q(2, `Uit watter land het die kompas en buskruit na Europa gekom?`, `From which country did the compass and gunpowder reach Europe?`, `China`, `China`, [`Portugal`, `Brasilië`, `Australië`], [`Portugal`, `Brazil`, `Australia`], `Europa het ook van ander wêrelddele geleer.`, `Europe also learned from other parts of the world.`),
    Q(2, `Wat het Dias by Kwaaihoek opgerig?`, `What did Dias set up at Kwaaihoek?`, `'n Klipkruis (padrão)`, `A stone cross (padrão)`, [`'n Houtfort met kanonne`, `'n Klein skool vir kinders`, `'n Brug oor die rivier`], [`A wooden fort with cannons`, `A little school for children`, `A bridge across the river`], `Dit het hul besoek gemerk.`, `It marked their visit.`),
    Q(3, `Hoekom was die kompas op see belangrik?`, `Why was the compass important at sea?`, `Dit wys rigting ver van land af`, `It shows direction far from land`, [`Dit het die sterk wind laat bedaar`, `Dit het warm kos vir die bemanning gekook`, `Dit het aan seevaarders die tyd gewys`], [`It made the strong wind calm down`, `It cooked hot food for the crew`, `It showed sailors the time of day`], `Op oop see was daar geen landmerke nie.`, `On open sea there were no landmarks.`),
    Q(3, `Wat was spesiaal van die karavel?`, `What was special about the caravel?`, `Klein, vinnig en seil teen die wind in`, `Small, fast and sails against the wind`, [`Dit was 'n baie groot en swaar vragskip`, `Dit het stoomenjins en twee skroewe gehad`, `Dit het geen seile of wind ooit nodig gehad nie`], [`It was a very big and heavy cargo ship`, `It had steam engines and two propellers`, `It never needed sails or any wind at all`], `Die driehoekige seil het gehelp.`, `The triangular sail helped.`),
    Q(3, `Hoekom het Dias se bemanning terug wou gaan?`, `Why did Dias's crew want to turn back?`, `Hulle was moeg en bang`, `They were tired and afraid`, [`Hulle het die land gevind wat hulle gesoek het`, `Hulle het geld gewen`, `Hulle het honger gehad vir pizza`], [`They had found the land they wanted`, `They had won money`, `They were craving pizza`], `Die reis was lank en gevaarlik.`, `The voyage was long and dangerous.`),
    Q(3, `Hoe is die Poskantoor-boom gebruik?`, `How was the Post Office Tree used?`, `As 'n plek om briewe te los`, `As a place to leave letters`, [`As 'n hawe vir groot skepe`, `As 'n kerk vir seevaarders`, `As 'n mark vir handelsgoed`], [`As a harbour for big ships`, `As a church for sailors`, `As a market for trade goods`], `Dit was 'n tipe poskantoor.`, `It was a kind of post office.`),
    Q(3, `Wat het die loods van Malindi geken?`, `What did the pilot from Malindi know?`, `Die moessonwinde oor die see`, `The monsoon winds across the sea`, [`Die pad na Kaapstad se hawe`, `Die weer in Europa se winter`, `Die taal wat die Khoikhoi gepraat het`], [`The way to Cape Town's harbour`, `The weather in Europe's winter`, `The language that the Khoikhoi spoke`], `Hy het hulle na Indië gelei.`, `He led them to India.`),
    Q(3, `Wie het al by Mosselbaai gewoon toe Dias geland het?`, `Who already lived at Mossel Bay when Dias landed?`, `Khoikhoi-herders`, `Khoikhoi herders`, [`Niemand nie`, `Hollandse boere`, `Britse soldate`], [`Nobody`, `Dutch farmers`, `British soldiers`], `Die land was nie leeg nie.`, `The land was not empty.`),
    Q(4, `Hoekom is "Europeërs het aangekom" beter as "Europeërs het Suid-Afrika ontdek"?`, `Why is "Europeans arrived" better than "Europeans discovered South Africa"?`, `Mense het daar gewoon; net nuut vir Europeërs`, `People lived there; only new to Europeans`, [`Omdat niemand ooit daar gewoon het nie`, `Omdat die skepe vir almal onsigbaar was`, `Omdat Dias nooit aan wal gegaan het nie`], [`Because nobody ever lived there at all`, `Because the ships were invisible to everyone`, `Because Dias never went ashore at all`], `Ontdek beteken om iets vir die eerste keer te sien, maar mense het dit geken.`, `Discover suggests a first sighting, but people knew the place.`),
    Q(4, `Watter volgorde is korrek?`, `Which order is correct?`, `Dias 1488, Da Gama 1497, brief 1500, Van Riebeeck 1652`, `Dias 1488, Da Gama 1497, letter 1500, Van Riebeeck 1652`, [`Da Gama 1497, Dias 1488, Van Riebeeck 1652, brief 1500`, `Van Riebeeck 1652, Dias 1488, brief 1500, Da Gama 1497`, `Brief 1500, Dias 1488, Van Riebeeck 1652, Da Gama 1497`], [`Da Gama 1497, Dias 1488, Van Riebeeck 1652, letter 1500`, `Van Riebeeck 1652, Dias 1488, letter 1500, Da Gama 1497`, `Letter 1500, Dias 1488, Van Riebeeck 1652, Da Gama 1497`], `Dit volg die jaartalle.`, `It follows the years.`),
    Q(4, `Hoe het die seeroete handel verander?`, `How did the sea route change trade?`, `Europeërs kon direk met Indië handel dryf`, `Europeans could trade with India directly`, [`Handel het ná dié roete heeltemal opgehou`, `Almal het teruggekeer na eenvoudige ruilhandel`, `Net Afrika self kon nog handel dryf`], [`Trade came to a complete stop after this route`, `Everyone went back to simple barter`, `Only Africa itself could still trade`], `Die skepe het afstand en tyd verkort.`, `Ships shortened distance and time.`),
    Q(4, `Hoekom het die Khoikhoi en die Portugese dieselfde ontmoeting verskillend gesien?`, `Why did the Khoikhoi and the Portuguese see the same meeting differently?`, `Hulle wou verskillende dinge van die kus`, `They wanted different things from the coast`, [`Albei het presies dieselfde gedink en gevoel`, `Daar was toe geen Khoikhoi in die omgewing nie`, `Die Portugese het geen skepe gehad nie`], [`Both thought and felt in exactly the same way`, `There were no Khoikhoi in the area then`, `The Portuguese did not have any ships`], `Verskillende belange gee verskillende perspektiewe.`, `Different interests give different perspectives.`),
    Q(4, `Watter een toon kennis uit verskillende kulture?`, `Which one shows knowledge from different cultures?`, `'n Karavel met Arabiese seile en Chinese kompas`, `A caravel with Arab sails and a Chinese compass`, [`Net uitvindings wat Portugese self gemaak het`, `Net skepe wat sonder enige seile vaar`, `Net kaarte sonder enige skepe daarop`], [`Only inventions that the Portuguese made themselves`, `Only ships that sail without any sails`, `Only maps without any ships on them`], `Europeërs het baie van ander geleer.`, `Europeans learned much from others.`),
    Q(5, `Da Gama het in Julie 1497 vertrek en in Mei 1498 in Calicut aangekom. Ongeveer hoeveel maande was dit?`, `Da Gama left in July 1497 and arrived in Calicut in May 1498. About how many months was that?`, `10 maande`, `10 months`, [`2 maande`, `22 maande`, `5 maande`], [`2 months`, `22 months`, `5 months`], `Julie na Mei is tien maande.`, `July to May is ten months.`),
    Q(5, `Hoeveel jaar was daar tussen Da Gama se aankoms in Indië (1498) en Van Riebeeck se landing (1652)?`, `How many years were there between Da Gama's arrival in India (1498) and Van Riebeeck's landing (1652)?`, `154 jaar`, `154 years`, [`14 jaar`, `514 jaar`, `54 jaar`], [`14 years`, `514 years`, `54 years`], `1652 − 1498 = 154.`, `1652 − 1498 = 154.`),
    Q(5, `Wat wys die Poskantoor-boom oor kommunikasie in 1500?`, `What does the Post Office Tree show about communication in 1500?`, `Daar was geen vinnige boodskappe nie`, `There were no quick messages`, [`Almal het toe al selfone gebruik`, `Briewe is per vliegtuig vervoer`, `Alle skepe het radio's aan boord gehad`], [`Everyone already used cell phones then`, `Letters were carried by aeroplane`, `All ships had radios on board`], `Seevaarders was van mekaar afgesny.`, `Sailors were cut off from one another.`),
  ],
};

// ───────────── A sailor's life ─────────────
const sailor: Unit = {
  id: 'sa-sailor-life',
  title: B(`Lewe van 'n matroos op 'n VOC-skip`, `A sailor's life on a VOC ship`),
  blurb: B(`Ses maande op see: kos, siektes, storms en 'n welkome stop by Tafelbaai.`, `Six months at sea: food, sickness, storms and a welcome stop at Table Bay.`),
  pic: 'anchor',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 2, subject: 'Social Sciences', topic: 'Life of a sailor on a VOC ship' },
    { grade: 6, term: 2, subject: 'Social Sciences', topic: 'VOC (Dutch East India Company) voyages and the route to the East via southern Africa' },
  ],
  pages: [
    {
      title: B(`'n Drywende dorpie`, `A floating village`),
      pic: 'ship',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#e6f3fb"/>` +
          `<rect x="0" y="250" width="400" height="50" fill="#8ec3e6"/>` +
          `<line x1="130" y1="150" x2="130" y2="30" stroke="#6b4a2b" stroke-width="6"/><line x1="220" y1="150" x2="220" y2="46" stroke="#6b4a2b" stroke-width="6"/>` +
          `<rect x="86" y="44" width="88" height="62" fill="#fff4d6" stroke="#333" stroke-width="2.5"/><rect x="180" y="58" width="80" height="56" fill="#fff4d6" stroke="#333" stroke-width="2.5"/>` +
          `<polygon points="40,150 360,150 330,262 90,262" fill="#8a5a2b" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>` +
          `<rect x="280" y="104" width="76" height="46" fill="#a56d3b" stroke="#333" stroke-width="2.5"/>` +
          `<line x1="62" y1="186" x2="344" y2="186" stroke="#333" stroke-width="2"/><line x1="80" y1="222" x2="338" y2="222" stroke="#333" stroke-width="2"/>` +
          `<rect x="98" y="190" width="26" height="28" fill="#d9a25a" stroke="#333" stroke-width="1.5"/>` +
          `<rect x="98" y="232" width="26" height="26" fill="#d9a25a" stroke="#333" stroke-width="1.5"/><g fill="#d9c19a" stroke="#333" stroke-width="1.5"><circle cx="150" cy="238" r="12"/><circle cx="180" cy="238" r="12"/><circle cx="210" cy="238" r="12"/><circle cx="240" cy="238" r="12"/></g>` +
          `<g fill="#6b4a2b"><circle cx="170" cy="204" r="7"/><circle cx="196" cy="204" r="7"/><circle cx="222" cy="204" r="7"/><circle cx="248" cy="204" r="7"/></g>`,
        parts: [
          { id: 'cabin', x: 318, y: 128, name: B(`Kaptein se kajuit`, `Captain's cabin`), info: B(`Die kaptein en hoër offisiere het in die agterste kajuite gewoon, met meer ruimte.`, `The captain and senior officers lived in the cabins at the back, with more space.`) },
          { id: 'deck', x: 180, y: 160, name: B(`Hoofdek en seile`, `Main deck and sails`), info: B(`Hier het matrose die seile bedien en wag gehou, in alle weer.`, `Here sailors handled the sails and kept watch, in all weather.`) },
          { id: 'galley', x: 111, y: 204, name: B(`Kombuis`, `Galley`), info: B(`Hier is die kos gekook, 'n baie gevaarlike plek vir vuur op 'n houtskip.`, `Food was cooked here, a very risky place for fire on a wooden ship.`) },
          { id: 'quarters', x: 209, y: 204, name: B(`Slaapplek van die bemanning`, `Crew quarters`), info: B(`Bemanning het in houerige, donker en klam ruimtes saam geslaap.`, `The crew slept together in cramped, dark and damp spaces.`) },
          { id: 'hold', x: 111, y: 246, name: B(`Vrag- en voorraadruim`, `Cargo and supplies hold`), info: B(`Vate met water, bier, gesoute vleis, biskuit en handelsgoedere.`, `Barrels of water, beer, salted meat, biscuit and trade goods.`) },
          { id: 'water', x: 240, y: 238, name: B(`Watervate`, `Water barrels`), info: B(`Water het na weke vuil en slymerig geword.`, `After weeks water turned foul and slimy.`) },
        ],
      },
      text: B(
        `Die VOC (Verenigde Oos-Indiese Kompanjie) het groot skepe gehad wat met handelsgoedere en mense na Asië gevaar het. Die reis van Nederland na Batavia (Jakarta) het ongeveer ses maande geneem, met 'n stop aan die Kaap. Op 'n groot skip kon daar meer as 200 mense wees: matrose, soldate, amptenare en soms passasiers.\n\nDit was soos 'n drywende dorpie. Die kaptein en offisiere het in kajuite gebly. Die gewone matrose en soldate het saam in 'n klam, donker, benoude ruimte geslaap. Tik op die diagram om die ruimtes te sien.`,
        `The VOC (Dutch East India Company) had big ships that sailed with trade goods and people to Asia. The voyage from the Netherlands to Batavia (Jakarta) took about six months, with a stop at the Cape. A big ship could carry more than 200 people: sailors, soldiers, officials and sometimes passengers.\n\nIt was like a floating village. The captain and officers stayed in cabins. The ordinary sailors and soldiers slept together in a damp, dark, cramped space. Tap the diagram to see the spaces.`,
      ),
    },
    {
      title: B(`Werk en wagte`, `Work and watches`),
      pic: 'hammer-and-wrench',
      text: B(
        `'n Skip moes dag en nag vaar. Daarom het die matrose in wagte gewerk, kort skofte van ongeveer vier uur. Een span het gewerk terwyl die ander geslaap het. Hulle het seile gehys en gestryk, op die maste geklim, die dek geskrop en die skip gestuur.\n\nDaar was ook ander werk. Die timmerman het lekplekke gestop, die kok het gekook en die skeepschirurg (barbier-chirurg) het siekes behandel. Soldate het die skip en sy vrag beskerm. Gewone matrose het min betaal gekry en was onder streng bevel van die offisiere.`,
        `A ship had to sail day and night. That is why the sailors worked in watches, short shifts of about four hours. One team worked while the others slept. They raised and lowered the sails, climbed the masts, scrubbed the deck and steered the ship.\n\nThere was other work as well. The carpenter stopped leaks, the cook cooked and the ship's surgeon (barber-surgeon) treated the sick. Soldiers protected the ship and its cargo. Ordinary sailors were paid little and were under the strict orders of the officers.`,
      ),
    },
    {
      title: B(`Kos, water en siekte`, `Food, water and sickness`),
      pic: 'bread',
      text: B(
        `Sonder yskaste het vars kos gou bederf. Matrose het gesoute vleis en vis, droë ertjies en boontjies en harde biskuit geëet. Water en bier is in houtvate gebêre. Na weke het die water slymerig en vuil geword.\n\nMense het siek geword. Skeurbuik is veroorsaak deur te min vars vrugte en groente, wat vitamien C bevat. Tandvleis het gebloei en mense het swak geword. Siektes soos disenterie het in die benoude ruimte vinnig versprei. Baie matrose het op die reis gesterf. Stel jou 'n dagboekinskrywing voor: "Dag 78: twaalf man het skeurbuik."`,
        `Without refrigerators fresh food soon spoiled. Sailors ate salted meat and fish, dried peas and beans and hard biscuit. Water and beer were kept in wooden barrels. After weeks the water turned slimy and foul.\n\nPeople fell ill. Scurvy was caused by too little fresh fruit and vegetables, which contain vitamin C. Gums bled and people grew weak. Diseases such as dysentery spread quickly in the cramped space. Many sailors died on the voyage. Imagine a diary entry: "Day 78: twelve men have scurvy."`,
      ),
    },
    {
      title: B(`Storms en die Haarlem`, `Storms and the Haarlem`),
      pic: 'cloud-with-lightning-and-rain',
      text: B(
        `Die see was gevaarlik. Storms, rotse en misleiding het skepe laat vergaan. In 1647 het die VOC-skip Haarlem in Tafelbaai gestrand. Die oorlewendes het ongeveer 'n jaar aan die Kaap gebly. Hulle het groente gekweek, met die Khoikhoi geruil en dit goed gevind.\n\nHulle verslag het die VOC beïnvloed. Die Kompanjie het besluit om 'n verversingspos aan die Kaap te stig. In 1652 het Jan van Riebeeck daar geland. Dit het die lewe van die Khoikhoi en later van baie ander mense verander.`,
        `The sea was dangerous. Storms, rocks and fog made ships wreck. In 1647 the VOC ship Haarlem ran aground in Table Bay. The survivors stayed at the Cape for about a year. They grew vegetables, traded with the Khoikhoi and found it a good place.\n\nTheir report influenced the VOC. The Company decided to set up a refreshment station at the Cape. In 1652 Jan van Riebeeck landed there. This changed the lives of the Khoikhoi and, later, of many other people.`,
      ),
    },
    {
      title: B(`Tafelbaai: verligting`, `Table Bay: relief`),
      pic: 'seedling',
      text: B(
        `Na ongeveer drie maande op see het die skepe by Tafelbaai aangekom. Siek matrose is aan wal gebring. Die Kompanjie se tuin het vars groente gegee en die Khoikhoi het skape en beeste geruil. Water is aangevul en die skip herstel. Na 'n paar weke het die reis weer begin.\n\nDie halfpad-pos was dus 'n antwoord op skeurbuik en bederfde kos. Maar die stasie het ook grond en weiding gevat en die lewe van mense wat reeds daar gewoon het, verander. Beide kante van die storie is deel van ons geskiedenis.`,
        `After about three months at sea the ships arrived at Table Bay. Sick sailors were brought ashore. The Company's garden gave fresh vegetables and the Khoikhoi traded sheep and cattle. Water was refilled and the ship repaired. After a few weeks the voyage began again.\n\nThe halfway station was therefore an answer to scurvy and spoiled food. But the station also took land and grazing and changed the lives of people who already lived there. Both sides of the story are part of our history.`,
      ),
    },
  ],
  asks: [
    Q(1, `Waarvoor staan VOC?`, `What does VOC stand for?`, `Verenigde Oos-Indiese Kompanjie`, `Dutch East India Company`, [`Verenigde Oorlogskompanjie`, `Voorste Oseaan-Klub`, `Vaarders van die Ou Kus`], [`United War Company`, `Front Ocean Club`, `Voyagers of the Old Coast`], `Die VOC het met Asië gehandel.`, `The VOC traded with Asia.`),
    Q(1, `Hoe lank het die reis van Nederland na Batavia ongeveer geneem?`, `About how long did the voyage from the Netherlands to Batavia take?`, `Ongeveer ses maande`, `About six months`, [`Ongeveer een enkele dag`, `Ongeveer net een week`, `Ongeveer twee hele jaar`], [`About one single day`, `About one week only`, `About two whole years`], `Dit was 'n baie lang reis.`, `It was a very long voyage.`),
    Q(1, `Waar het VOC-skepe halfpad gestop?`, `Where did VOC ships stop halfway?`, `By die Kaap, in Tafelbaai`, `At the Cape, in Table Bay`, [`Op die eiland Madagaskar`, `In 'n hawe in Mosambiek`, `Op die eiland St. Helena`], [`On the island of Madagascar`, `In a harbour in Mozambique`, `On the island of St Helena`], `Die Kaap het vars kos gegee.`, `The Cape gave fresh food.`),
    Q(1, `Watter siekte het ontstaan weens te min vars vrugte en groente?`, `Which disease arises from too little fresh fruit and vegetables?`, `Skeurbuik`, `Scurvy`, [`Malaria`, `Masels`, `Griep`], [`Malaria`, `Measles`, `Flu`], `Dit het baie matrose doodgemaak.`, `It killed many sailors.`),
    Q(2, `Wat het matrose meestal geëet?`, `What did sailors mostly eat?`, `Gesoute vleis, ertjies en biskuit`, `Salted meat, peas and biscuit`, [`Vars brood en slaai elke dag`, `Roomys met vars vrugte`, `Net vars vis uit die see`], [`Fresh bread and salad every day`, `Ice cream with fresh fruit`, `Only fresh fish from the sea`], `Dit was kos wat lank kon hou.`, `It was food that could keep for a long time.`),
    Q(2, `Waarin is drinkwater gebêre?`, `Where was drinking water stored?`, `In houtvate`, `In wooden barrels`, [`In plastiekbottels`, `In glaskruike`, `In koelkaste`], [`In plastic bottles`, `In glass jars`, `In fridges`], `Daar was nog geen plastiek nie.`, `There was no plastic yet.`),
    Q(2, `Wie het siekes aan boord behandel?`, `Who treated the sick on board?`, `Die skip se chirurg`, `The ship's surgeon`, [`Die kaptein van die skip`, `Die skip se timmerman`, `Die skip se ou kok`], [`The captain of the ship`, `The ship's carpenter`, `The ship's old cook`], `Hy was ook 'n barbier.`, `He was also a barber.`),
    Q(2, `Hoeveel mense kon 'n groot VOC-skip dra?`, `How many people could a big VOC ship carry?`, `Meer as 200`, `More than 200`, [`Net tien`, `Presies twee`, `Meer as 20 000`], [`Only ten`, `Exactly two`, `More than 20 000`], `Matrose, soldate en amptenare was aan boord.`, `Sailors, soldiers and officials were on board.`),
    Q(2, `Wat is 'n wag op 'n skip?`, `What is a watch on a ship?`, `'n Skof waarin 'n span werk`, `A shift when a team works`, [`'n Klein gevangenis aan boord`, `'n Soort kos in die kombuis`, `'n Seil van die agtermas`], [`A small prison on board`, `A kind of food in the galley`, `A sail from the rear mast`], `Dit hou die skip dag en nag aan die gang.`, `It keeps the ship going day and night.`),
    Q(2, `Watter VOC-skip het in 1647 in Tafelbaai gestrand?`, `Which VOC ship ran aground in Table Bay in 1647?`, `Die Haarlem`, `The Haarlem`, [`Die Groenland`, `Die Dromedaris`, `Die Amsterdam`], [`The Groenland`, `The Dromedaris`, `The Amsterdam`], `Die oorlewendes het die Kaap goed gevind.`, `The survivors found the Cape a good place.`),
    Q(3, `Hoekom het vars kos gou bederf?`, `Why did fresh food spoil quickly?`, `Daar was geen yskaste en dit was warm`, `There were no fridges and it was warm`, [`Die kok het dit elke dag opsetlik laat bederf`, `Vars kos bederf nooit, nêrens nie, glad nie`, `Die see het alle kos heeltemal laat vries`], [`The cook made it spoil on purpose each day`, `Fresh food never spoils anywhere at all`, `The sea made all the food freeze solid`], `Sonder koeling bederf kos.`, `Without cooling, food spoils.`),
    Q(3, `Hoekom het matrose in wagte gewerk?`, `Why did sailors work in watches?`, `Die skip moes dag en nag vaar`, `The ship had to sail day and night`, [`Hulle het nie van slaap gehou nie`, `Daar was net een span matrose`, `Dit was net 'n soort spel`], [`They did not like sleeping at all`, `There was only one team of sailors`, `It was just a kind of game`], `Een span het gewerk terwyl die ander geslaap het.`, `One team worked while the others slept.`),
    Q(3, `Hoekom was die Haarlem se oorlewendes se verslag belangrik?`, `Why was the report of the Haarlem's survivors important?`, `Dit het die VOC oortuig om 'n pos te stig`, `It persuaded the VOC to set up a station`, [`Dit het Tafelbaai se hawe vir ewig gesluit`, `Dit het 'n splinternuwe seeroete na Brasilië gevind`, `Dit het die VOC laat ophou met al sy handel`], [`It closed the harbour of Table Bay for ever`, `It found a brand new sea route to Brazil`, `It made the VOC stop all of its trading`], `Hulle het die Kaap as geskik beskryf.`, `They described the Cape as suitable.`),
    Q(3, `Hoekom het die water in die vate na weke vuil geword?`, `Why did the water in the barrels turn foul after weeks?`, `Dit het weke in houtvate gestaan`, `It stood for weeks in wooden barrels`, [`Seewater het elke dag in die vate ingevloei`, `Dit het in die koue nagte heeltemal gevries`, `Kokke het dit met wyn en bier gemeng`], [`Seawater flowed into the barrels every day`, `It froze solid in the cold of the nights`, `Cooks mixed it with wine and beer`], `Stilstaande water groei bakterieë en alge.`, `Standing water grows bacteria and algae.`),
    Q(3, `Waarom is vars groente en vrugte nodig om skeurbuik te voorkom?`, `Why are fresh vegetables and fruit needed to prevent scurvy?`, `Hulle bevat vitamien C`, `They contain vitamin C`, [`Hulle bevat net water`, `Hulle bevat ystererts`, `Hulle bevat sout`], [`They contain only water`, `They contain iron ore`, `They contain salt`], `Vitamien C hou gesond.`, `Vitamin C keeps people healthy.`),
    Q(3, `Wie het lekplekke in die skip herstel?`, `Who repaired leaks in the ship?`, `Die timmerman van die skip`, `The ship's carpenter`, [`Die kok van die skip`, `Die soldaat op wag`, `Die chirurg van die skip`], [`The ship's own cook`, `The soldier on guard`, `The ship's surgeon`], `Hout is sy werk.`, `Wood was his work.`),
    Q(4, `Hoekom het die VOC 'n halfpad-pos gewil in plaas van net by die einde?`, `Why did the VOC want a halfway station instead of only one at the end?`, `Na drie maande was die bemanning siek`, `After three months the crew was sick`, [`Skepe kon nie by die einde stop nie`, `Die hele reis was net twee dae lank`, `Daar was geen water in Asië nie`], [`Ships could not stop at the end`, `The whole voyage was only two days long`, `There was no water in Asia`], `'n Stop halfpad het baie mense gered.`, `A stop halfway saved many lives.`),
    Q(4, `Hoekom versprei siektes vinnig op 'n skip?`, `Why do diseases spread quickly on a ship?`, `Baie mense bly dig saam in 'n klam ruimte`, `Many people live close together in damp space`, [`Die wind dra alle siektes ver weg`, `Almal het in hul eie aparte huise gewoon`, `Die see maak mense baie sterk en gesond`], [`The wind always carries all diseases far away`, `Everyone lived in their own separate houses`, `The sea makes people very strong and healthy`], `Naby kontak help siektes versprei.`, `Close contact helps disease spread.`),
    Q(4, `Watter kos kon maande lank hou sonder om te bederf?`, `Which food could keep for months without spoiling?`, `Harde biskuit en gesoute vleis`, `Hard biscuit and salted meat`, [`Vars brood uit die oond`, `Vars vis wat gevang is`, `Ryp perskes van die boom`], [`Fresh bread out of the oven`, `Fresh fish that was just caught`, `Ripe peaches from the tree`], `Sout en droogte bewaar kos.`, `Salt and dryness preserve food.`),
    Q(4, `'n Dagboek sê: "Dag 78: twaalf man het skeurbuik." Wat sal die kaptein probeer doen?`, `A diary says: "Day 78: twelve men have scurvy." What will the captain try to do?`, `Gou by Tafelbaai vars kos kry`, `Reach Table Bay soon for fresh food`, [`Die skip na Nederland terugdraai`, `Meer gesoute vleis aan almal gee`, `Met die reis ophou en aan wal bly`], [`Turn the ship back to the Netherlands`, `Give everyone more salted meat`, `Stop the voyage and stay on shore`], `Vars kos help teen skeurbuik.`, `Fresh food helps against scurvy.`),
    Q(4, `Hoekom is een dagboek 'n beperkte bron?`, `Why is one diary a limited source?`, `Dit wys net een persoon se kyk`, `It shows only one person's view`, [`Dagboeke bevat nooit enige waarheid nie`, `Dit is altyd veel te lank om te lees`, `Niemand kan dit ooit verstaan nie`], [`Diaries never contain any truth`, `It is always far too long to read`, `Nobody can ever understand it`], `Ons vergelyk liefs verskeie bronne.`, `We prefer to compare several sources.`),
    Q(5, `'n Skip met 200 mense drink ongeveer 3 liter elk per dag. Hoeveel liter in 30 dae?`, `A ship with 200 people drinks about 3 litres each per day. How many litres in 30 days?`, `18 000 liter`, `18 000 litres`, [`600 liter`, `1 800 liter`, `180 000 liter`], [`600 litres`, `1 800 litres`, `180 000 litres`], `200 × 3 = 600, en 600 × 30 = 18 000.`, `200 × 3 = 600, and 600 × 30 = 18 000.`),
    Q(5, `Skeurbuik wys na ongeveer 2 tot 3 maande sonder vars kos. Waarom was 'n stop halfpad op 'n reis van ses maande noodsaaklik?`, `Scurvy shows after about 2 to 3 months without fresh food. Why was a stop halfway on a six-month voyage essential?`, `Baie bemanning sou in die tweede helfte siek word`, `Many crew would fall ill in the second half`, [`Die skip het nie regtig 'n tweede helfte gehad nie`, `Skeurbuik kom net ooit in Nederland voor`, `Daar was volop vars kos tot by die einde`], [`The ship did not really have a second half`, `Scurvy only ever occurs in the Netherlands`, `There was plenty of fresh food until the end`], `Die stop het die ketting van siekte gebreek.`, `The stop broke the chain of illness.`),
    Q(5, `Watter ketting is korrek?`, `Which chain is correct?`, `Haarlem stuk 1647, verslag, Van Riebeeck 1652, Khoikhoi verloor weiveld`, `Haarlem wrecked 1647, report, Van Riebeeck 1652, Khoikhoi lose grazing`, [`Van Riebeeck 1652, Haarlem stuk 1647, verslag, Khoikhoi verloor weiveld`, `Verslag, Khoikhoi verloor weiveld, Haarlem stuk 1647, Van Riebeeck 1652`, `Khoikhoi verloor weiveld, verslag, Van Riebeeck 1652, Haarlem stuk 1647`], [`Van Riebeeck 1652, Haarlem wrecked 1647, report, Khoikhoi lose grazing`, `Report, Khoikhoi lose grazing, Haarlem wrecked 1647, Van Riebeeck 1652`, `Khoikhoi lose grazing, report, Van Riebeeck 1652, Haarlem wrecked 1647`], `Elke gebeurtenis het die volgende gelei.`, `Each event led to the next.`),
  ],
};

// ───────────── Elections and parties ─────────────
const elections: Unit = {
  id: 'sa-elections-parties',
  title: B(`Politieke partye en 'n nasionale verkiesing`, `Political parties and a national election`),
  blurb: B(`Van registrasie tot stembrief: hoe kies Suid-Afrikaners hul regering?`, `From registering to the ballot paper: how do South Africans choose their government?`),
  pic: 'ballot-box-with-ballot',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 6, term: 3, subject: 'Social Sciences', topic: 'Democracy and citizenship: political parties and voting in national elections' },
    { grade: 6, term: 3, subject: 'Social Sciences', topic: 'How people govern themselves in a democracy: national government and the vote' },
  ],
  pages: [
    {
      title: B(`Wat is 'n politieke party?`, `What is a political party?`),
      pic: 'megaphone',
      text: B(
        `'n Politieke party is 'n groep mense met dieselfde idees oor hoe die land bestuur moet word. Elke party skryf 'n manifes, 'n lys van sy planne en beloftes oor onderwerpe soos skole, werk, gesondheid en veiligheid. Voor 'n verkiesing doen partye veldtogte: hulle hou vergaderings, plak plakkate op en praat in die media.\n\nIn 'n demokrasie is daar baie partye, en mense mag vry kies. Jy hoef nie by 'n party aan te sluit om te stem nie. Jy moet net op die dag kies watter party se planne jou die beste pas.`,
        `A political party is a group of people with the same ideas about how the country should be run. Each party writes a manifesto, a list of its plans and promises about subjects such as schools, jobs, health and safety. Before an election parties campaign: they hold meetings, put up posters and speak in the media.\n\nIn a democracy there are many parties, and people may choose freely. You do not have to join a party to vote. You just have to choose, on the day, whose plans suit you best.`,
      ),
    },
    {
      title: B(`Wie mag stem?`, `Who may vote?`),
      pic: 'identification-card',
      text: B(
        `Elke Suid-Afrikaanse burger wat 18 jaar of ouer is, het die reg om te stem. Jy moet eers by die Onafhanklike Verkiesingskommissie (IEC) registreer, sodat jou naam op die kieserslys is. Jy het 'n geldige ID nodig: 'n groen ID-boekie of 'n slim-ID-kaart.\n\nDie IEC is onafhanklik: dit behoort nie aan 'n party of die regering nie. Dit reël die verkiesing, sodat dit vry en regverdig is. Stem is 'n reg, nie 'n verpligting nie, maar dit is ook 'n verantwoordelikheid wat 'n demokrasie sterk hou.`,
        `Every South African citizen aged 18 or older has the right to vote. You must first register with the Independent Electoral Commission (IEC), so that your name is on the voters' roll. You need a valid ID: a green ID book or a smart ID card.\n\nThe IEC is independent: it does not belong to a party or the government. It organises the election so that it is free and fair. Voting is a right, not a duty, but it is also a responsibility that keeps a democracy strong.`,
      ),
      fun: B(`Verkiesings vir die nasionale en provinsiale wetgewers is elke vyf jaar.`, `Elections for the national and provincial legislatures take place every five years.`),
    },
    {
      title: B(`Verkiesingsdag`, `Election day`),
      pic: 'ballot-box-with-ballot',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#eef3f8"/>` +
          `<rect x="30" y="20" width="200" height="260" rx="6" fill="#ffffff" stroke="#333" stroke-width="2.5"/>` +
          `<rect x="44" y="30" width="172" height="26" fill="#d9e4f1" stroke="#333" stroke-width="1.5"/>` +
          [0, 1, 2, 3, 4].map((i) => `<g><circle cx="62" cy="${84 + i * 38}" r="12" fill="${['#e8573d', '#f2c230', '#4a90c9', '#5fb58a', '#8c6bc8'][i]}" stroke="#333" stroke-width="1.5"/><rect x="84" y="${76 + i * 38}" width="84" height="16" fill="#e6e6e6" stroke="#999"/><rect x="180" y="${70 + i * 38}" width="30" height="28" fill="#fff" stroke="#333" stroke-width="2"/></g>`).join('') +
          `<path d="M188 153 l14 14 m0 -14 l-14 14" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/>` +
          `<rect x="270" y="150" width="100" height="110" fill="#c9b79c" stroke="#333" stroke-width="2.5"/>` +
          `<rect x="290" y="146" width="60" height="10" fill="#8a7a5a" stroke="#333" stroke-width="2"/>` +
          `<path d="M310 118 L310 146 M296 132 L310 146 L324 132" fill="none" stroke="#333" stroke-width="3"/>` +
          `<rect x="262" y="30" width="110" height="80" rx="8" fill="#dfe8c8" stroke="#333" stroke-width="2.5"/>` +
          `<rect x="300" y="42" width="32" height="62" rx="15" fill="#f1c9a5" stroke="#333" stroke-width="2"/><rect x="300" y="42" width="32" height="26" rx="13" fill="#4a3a7a" stroke="#333" stroke-width="2"/>`,
        parts: [
          { id: 'header', x: 130, y: 43, name: B(`Stembrief: bokant`, `Ballot paper: the top`), info: B(`Die stembrief wys die verkiesing se naam en die datum.`, `The ballot paper shows the name of the election and the date.`) },
          { id: 'logo', x: 62, y: 122, name: B(`Party-embleem`, `Party logo`), info: B(`Elke party het 'n embleem en naam om jou te help kies.`, `Each party has a logo and a name to help you choose.`) },
          { id: 'name', x: 126, y: 122, name: B(`Party-naam`, `Party name`), info: B(`Die party se naam staan langs sy embleem.`, `The party's name is beside its logo.`) },
          { id: 'x', x: 195, y: 160, name: B(`Jou kruisie (X)`, `Your cross (X)`), info: B(`Jy maak een X in die blokkie langs die party van jou keuse.`, `You make one X in the box beside the party of your choice.`) },
          { id: 'ink', x: 316, y: 56, name: B(`Duim met ink`, `Thumb with ink`), info: B(`Na jy gestem het, merk die verkiesingswerker jou duim met ink. Dit wys dat jy gestem het.`, `After you vote, the election worker marks your thumb with ink. It shows that you have voted.`) },
          { id: 'box', x: 320, y: 205, name: B(`Stembus`, `Ballot box`), info: B(`Jy vou jou stembrief toe en gooi dit in die verseëlde stembus.`, `You fold your ballot paper and put it in the sealed ballot box.`) },
        ],
      },
      text: B(
        `Op verkiesingsdag gaan jy na jou stemlokaal, gewoonlik 'n skool of saal. Daar kyk 'n amptenaar jou ID en jou naam op die kieserslys na. Jou duim word met onuitwisbare ink gemerk sodat jy nie twee keer kan stem nie.\n\nJy kry 'n stembrief met die partye se name en emblems. In 'n stemhokkie, waar niemand kan kyk nie, maak jy een X langs jou keuse. Dit is 'n geheime stem. Jy vou die stembrief toe en gooi dit in die stembus. Niemand mag jou dwing nie.`,
        `On election day you go to your voting station, usually a school or hall. There an official checks your ID and your name on the voters' roll. Your thumb is marked with indelible ink so that you cannot vote twice.\n\nYou get a ballot paper with the parties' names and logos. In a voting booth, where nobody can look, you make one X beside your choice. This is a secret ballot. You fold the ballot paper and put it in the ballot box. Nobody may force you.`,
      ),
    },
    {
      title: B(`Stemme word setels`, `Votes become seats`),
      pic: 'balance-scale',
      text: B(
        `Nadat die stemlokale sluit, tel amptenare die stemme in die teenwoordigheid van party-verteenwoordigers. Die IEC kondig die uitslae aan.\n\nDie Nasionale Vergadering het 400 lede. Suid-Afrika gebruik proporsionele verteenwoordiging: elke party kry setels volgens sy deel van die stemme. As 'n party 25 % van die stemme kry, kry dit ongeveer 25 % van die 400 setels, dus 100. 'n Party het 'n meerderheid as dit meer as die helfte het, dus ten minste 201 setels. Die Nasionale Vergadering kies die President.`,
        `After the voting stations close, officials count the votes in the presence of party representatives. The IEC announces the results.\n\nThe National Assembly has 400 members. South Africa uses proportional representation: each party gets seats according to its share of the votes. If a party gets 25% of the votes, it gets about 25% of the 400 seats, so 100. A party has a majority if it has more than half, so at least 201 seats. The National Assembly elects the President.`,
      ),
    },
    {
      title: B(`Vry, regverdig en verantwoordelik`, `Free, fair and responsible`),
      pic: 'handshake',
      text: B(
        `'n Verkiesing is vry as almal sonder vrees kan kies, en regverdig as die reëls vir alle partye dieselfde is en die tel eerlik gedoen word. As die uitslag nie jou keuse is nie, respekteer ons dit en probeer weer volgende keer. Dit is wat 'n demokrasie van 'n onregverdige stelsel onderskei.\n\nBurgers kan ook op ander maniere deelneem: by openbare vergaderings praat, petisies teken, vir 'n raadslid skryf en in plaaslike verkiesings stem. Elke reg het 'n verantwoordelikheid: jy mag stem, en jy behoort ander se keuses te respekteer.`,
        `An election is free if everyone can choose without fear, and fair if the rules are the same for all parties and the counting is done honestly. If the result is not your choice, we respect it and try again next time. This is what separates a democracy from an unfair system.\n\nCitizens can also take part in other ways: speak at public meetings, sign petitions, write to a councillor and vote in local elections. Every right comes with a responsibility: you may vote, and you should respect other people's choices.`,
      ),
    },
  ],
  asks: [
    Q(1, `Hoe oud moet jy wees om in Suid-Afrika te stem?`, `How old must you be to vote in South Africa?`, `Agtien jaar of ouer`, `Eighteen years or older`, [`Tien jaar of ouer`, `Sestien jaar of ouer`, `Een-en-twintig jaar of ouer`], [`Ten years or older`, `Sixteen years or older`, `Twenty-one years or older`], `Burgers van 18 jaar en ouer mag stem.`, `Citizens aged 18 and older may vote.`),
    Q(1, `Wie reël verkiesings in Suid-Afrika?`, `Who organises elections in South Africa?`, `Die IEC`, `The IEC`, [`Die polisie`, `'n Politieke party`, `Die weerdiens`], [`The police`, `A political party`, `The weather service`], `Dit is die Onafhanklike Verkiesingskommissie.`, `It is the Independent Electoral Commission.`),
    Q(1, `Wat maak jy op die stembrief?`, `What do you make on the ballot paper?`, `'n X langs jou keuse`, `An X beside your choice`, [`'n Tekening van die party`, `Jou handtekening onderaan`, `'n Stempel van die polisie`], [`A drawing of the party`, `Your signature at the bottom`, `A stamp from the police`], `Een X vir een party.`, `One X for one party.`),
    Q(1, `Wat is 'n politieke party?`, `What is a political party?`, `Mense met dieselfde idees oor regeer`, `People who share ideas on governing`, [`'n Partytjie vir iemand se verjaardag`, `'n Sportspan van 'n plaaslike skool`, `'n Nuwe soort wet vir die hele land`], [`A party for someone's birthday`, `A sports team of a local school`, `A new kind of law for the whole country`], `Partye wil die land help bestuur.`, `Parties want to help run the country.`),
    Q(2, `Wat is 'n manifes?`, `What is a manifesto?`, `'n Party se lys planne en beloftes`, `A party's list of plans and promises`, [`'n Houtkis waarin stemme gaan`, `Die datum van die verkiesing self`, `'n Soort kaart wat jou naam bewys`], [`A wooden box that votes go into`, `The date of the election itself`, `A kind of card that proves your name`], `Dit wys wat die party sal doen.`, `It shows what the party will do.`),
    Q(2, `Waar stem mense?`, `Where do people vote?`, `By 'n stemlokaal`, `At a voting station`, [`By 'n groot hawe vir skepe`, `By 'n dierentuin in die stad`, `By 'n kragstasie in die veld`], [`At a big harbour for ships`, `At a zoo in the city`, `At a power station in the veld`], `Dit is dikwels 'n skool of saal.`, `It is often a school or hall.`),
    Q(2, `Waarom moet jy eers registreer?`, `Why must you register first?`, `Sodat jou naam op die kieserslys is`, `So your name is on the voters' roll`, [`Om 'n eie politieke party te begin`, `Om 'n eie stembrief te laat druk`, `Om geld aan die regering te betaal`], [`To start a political party of your own`, `To have your own ballot paper printed`, `To pay money to the government`], `Die lys wys wie mag stem.`, `The roll shows who may vote.`),
    Q(2, `Waarom word jou duim met ink gemerk?`, `Why is your thumb marked with ink?`, `Om te wys jy het gestem`, `To show that you have voted`, [`Om jou naam daarop te skryf`, `Om jou ouderdom te wys aan almal`, `Om jou party se kleur te wys`], [`To write your name on it`, `To show your age to everyone`, `To show the colour of your party`], `Dit keer dat jy twee keer stem.`, `It stops you voting twice.`),
    Q(2, `Wat beteken 'n geheime stem?`, `What does a secret ballot mean?`, `Niemand sien vir wie jy stem`, `Nobody sees who you vote for`, [`Jy stem net in die donker nag`, `Jy mag glad nie stem nie`, `Net die president weet jou keuse`], [`You only vote in the dark night`, `You are not allowed to vote at all`, `Only the president knows your choice`], `Dit beskerm jou keuse.`, `It protects your choice.`),
    Q(2, `Hoe gereeld is nasionale verkiesings?`, `How often are national elections held?`, `Elke vyf jaar`, `Every five years`, [`Elke maand`, `Elke twintig jaar`, `Nooit`], [`Every month`, `Every twenty years`, `Never`], `Vyf jaar is die termyn.`, `Five years is the term.`),
    Q(3, `Hoeveel lede het die Nasionale Vergadering?`, `How many members does the National Assembly have?`, `400`, `400`, [`40`, `4 000`, `100`], [`40`, `4 000`, `100`], `Dit is waar partye hul setels kry.`, `This is where parties get their seats.`),
    Q(3, `Wat is proporsionele verteenwoordiging?`, `What is proportional representation?`, `Setels volg 'n party se deel van die stemme`, `Seats follow a party's share of the vote`, [`Die grootste party kry al die setels self`, `Elke party kry presies ewe veel setels`, `Setels word met 'n lukrake trekking gegee`], [`The biggest party gets all of the seats`, `Every party gets exactly the same seats`, `Seats are given out by a random draw`], `Meer stemme beteken meer setels.`, `More votes mean more seats.`),
    Q(3, `Wie kies die President?`, `Who elects the President?`, `Die Nasionale Vergadering self`, `The National Assembly itself`, [`Die IEC op sy eie, sonder iemand anders`, `Die kabinet wat uit ministers bestaan`, `Die howe van die hele land saam`], [`The IEC on its own, with nobody else`, `The Cabinet that is made of ministers`, `The courts of the whole country together`], `Die lede stem vir 'n President.`, `The members vote for a President.`),
    Q(3, `Watter ID mag jy gebruik om te stem?`, `Which ID may you use to vote?`, `'n Groen ID-boekie of slim-ID`, `A green ID book or a smart ID`, [`'n Biblioteekkaart van die dorp`, `'n Skoolrapport van laas jaar`, `'n Treinkaartjie na Pretoria`], [`A library card from the town`, `A school report from last year`, `A train ticket to Pretoria`], `Dit bewys wie jy is.`, `It proves who you are.`),
    Q(3, `Is dit verpligtend om te stem?`, `Is it compulsory to vote?`, `Nee, dis 'n reg en 'n verantwoordelikheid`, `No, it is a right and a responsibility`, [`Ja, jy gaan tronk toe as jy nie stem nie`, `Ja, net vir wit mense`, `Nee, dis 'n misdaad om te stem`], [`Yes, you go to prison if you do not vote`, `Yes, only for white people`, `No, it is a crime to vote`], `Stem is vrywillig.`, `Voting is voluntary.`),
    Q(3, `Hoekom is die IEC onafhanklik?`, `Why is the IEC independent?`, `Sodat die verkiesing vry en regverdig is`, `So the election is free and fair`, [`Sodat dit die uitslag kan verander`, `Sodat dit net een party kan help`, `Omdat dit geen werk het om te doen nie`], [`So that it can change the result`, `So that it can help only one party`, `Because it has no job to do at all`], `Dit behoort aan niemand se party nie.`, `It belongs to nobody's party.`),
    Q(4, `'n Party kry 25 % van die stemme. Ongeveer hoeveel van die 400 setels kry dit?`, `A party gets 25% of the votes. About how many of the 400 seats does it get?`, `100`, `100`, [`25`, `40`, `250`], [`25`, `40`, `250`], `25 % van 400 is 100.`, `25% of 400 is 100.`),
    Q(4, `Hoeveel setels is die minimum vir 'n meerderheid van 400?`, `What is the minimum number of seats for a majority of 400?`, `201`, `201`, [`200`, `199`, `150`], [`200`, `199`, `150`], `Meer as die helfte.`, `More than half.`),
    Q(4, `'n Stemmer merk twee partye op een stembrief. Wat gebeur?`, `A voter marks two parties on one ballot paper. What happens?`, `Die stembrief is bederf en tel nie`, `The ballot paper is spoilt and invalid`, [`Albei partye kry 'n stem elk`, `Die IEC kies in die stemmer se plek`, `Die stem tel dubbeld vir albei partye`], [`Both parties get one vote each`, `The IEC chooses in the voter's place`, `The vote counts double for both parties`], `Net een X is toegelaat.`, `Only one X is allowed.`),
    Q(4, `Hoekom is 'n geheime stem belangrik?`, `Why is a secret ballot important?`, `Mense kan sonder vrees kies`, `People can choose without fear`, [`Dit maak stemming vinniger`, `Dit spaar papier`, `Dit hou die uitslag geheim vir ewig`], [`It makes voting faster`, `It saves paper`, `It keeps the result secret for ever`], `Niemand kan jou straf vir jou keuse nie.`, `Nobody can punish you for your choice.`),
    Q(4, `Watter een is 'n verantwoordelikheid van 'n kieser?`, `Which one is a responsibility of a voter?`, `Om ander se keuses te respekteer`, `To respect others' choices`, [`Om ander mense te dwing om te stem`, `Om die stemme van mense te koop`, `Om die ink van jou duim af te was`], [`To force other people to vote`, `To buy the votes of other people`, `To wash the ink off your own thumb`], `Vryheid vra respek.`, `Freedom asks for respect.`),
    Q(5, `Van 20 miljoen geldige stemme kry party X 5 miljoen. Hoeveel van die 400 setels kry party X?`, `Of 20 million valid votes party X gets 5 million. How many of the 400 seats does party X get?`, `100`, `100`, [`50`, `200`, `5`], [`50`, `200`, `5`], `5 ÷ 20 = 25 %, en 25 % van 400 is 100.`, `5 ÷ 20 = 25%, and 25% of 400 is 100.`),
    Q(5, `Party A het 180 van die 400 setels. Hoeveel meer het dit vir 'n meerderheid nodig?`, `Party A has 180 of the 400 seats. How many more does it need for a majority?`, `21`, `21`, [`20`, `220`, `180`], [`20`, `220`, `180`], `201 − 180 = 21.`, `201 − 180 = 21.`),
    Q(5, `'n Land hou 'n verkiesing, maar net vriende van die regering mag stem. Watter beginsel faal?`, `A country holds an election, but only friends of the government may vote. Which principle fails?`, `Dat die verkiesing vry en regverdig is`, `That the election is free and fair`, [`Dat daar 'n stembrief gedruk word`, `Dat daar 'n stembus op die tafel is`, `Dat daar 'n datum in die kalender is`], [`That a ballot paper has been printed`, `That there is a ballot box on the table`, `That there is a date on the calendar`], `Almal moet kan stem.`, `Everyone must be able to vote.`),
  ],
};

// ───────────── Rules, laws and the courts ─────────────
const box = (x: number, y: number, w: number, h: number, fill: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="#333" stroke-width="2.5"/>`;
const arrow = (x1: number, y1: number, x2: number, y2: number) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#333" stroke-width="3"/><polygon points="${x2},${y2} ${x2 - 9},${y2 - 6} ${x2 - 9},${y2 + 6}" fill="#333"/>`;
const justice: Unit = {
  id: 'sa-justice-system',
  title: B(`Reëls, wette en die howe: hoe werk die regstelsel?`, `Rules, laws and the courts: how the justice system works`),
  blurb: B(`Van polisie tot regter: hoe kry mense regverdigheid?`, `From police to judge: how do people get justice?`),
  pic: 'balance-scale',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 3, subject: 'Social Sciences', topic: 'Importance of rules and laws; the legal system; equality before the law' },
    { grade: 6, term: 3, subject: 'Social Sciences', topic: 'The Constitutional Court and the courts of South Africa' },
  ],
  pages: [
    {
      title: B(`Van huisreëls tot wette`, `From house rules to laws`),
      pic: 'house',
      text: B(
        `Waar mense saamleef, is reëls nodig. By die huis is daar huisreëls, by die skool skoolreëls, en vir die hele land is daar wette. Wette word deur die Parlement gemaak en geld vir almal. Hulle sê wat toegelaat is, soos om by 'n rooi robot te stop, en wat verbode is, soos diefstal.\n\nAs jy 'n wet oortree, is daar gevolge. 'n Persoon wat daarvan beskuldig word, kry nie dadelik straf nie. Dit word eers deur die howe beslis, sodat dit regverdig is. Almal is gelyk voor die wet: die president en 'n skoolkind val onder dieselfde wette.`,
        `Where people live together, rules are needed. At home there are house rules, at school school rules, and for the whole country there are laws. Laws are made by Parliament and apply to everyone. They say what is allowed, like stopping at a red traffic light, and what is forbidden, like stealing.\n\nIf you break a law there are consequences. A person who is accused is not punished at once. First the courts decide, so that it is fair. Everyone is equal before the law: the president and a schoolchild fall under the same laws.`,
      ),
    },
    {
      title: B(`Van misdaad tot hof`, `From crime to court`),
      pic: 'police-officer',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#f1f5f9"/>` +
          box(14, 60, 70, 50, '#cfe0f5') + box(110, 60, 70, 50, '#fde7a8') + box(206, 60, 70, 50, '#d9efc9') + box(302, 60, 84, 50, '#f2d4c6') +
          arrow(84, 85, 108, 85) + arrow(180, 85, 204, 85) + arrow(276, 85, 300, 85) +
          box(206, 170, 70, 50, '#e6d3f0') + `<path d="M241 112 L241 168" stroke="#333" stroke-width="3" stroke-dasharray="5 4"/>` +
          box(110, 170, 70, 50, '#fdf3d6') +
          `<circle cx="49" cy="85" r="10" fill="#4a90c9" stroke="#333" stroke-width="2"/><rect x="132" y="74" width="26" height="22" fill="#fff" stroke="#333" stroke-width="2"/><polygon points="226,96 241,70 256,96" fill="#a56d3b" stroke="#333" stroke-width="2"/><circle cx="344" cy="82" r="11" fill="#fff" stroke="#333" stroke-width="2"/>`,
        parts: [
          { id: 'police', x: 49, y: 85, name: B(`Polisie`, `Police`), info: B(`Hulle ondersoek die misdaad en maak 'n verdagte vas as daar bewyse is.`, `They investigate the crime and arrest a suspect if there is evidence.`) },
          { id: 'prosecutor', x: 145, y: 85, name: B(`Aanklaer (NVO)`, `Prosecutor (NPA)`), info: B(`Die Nasionale Vervolgingsgesag besluit of die saak voor 'n hof kom en lei die saak vir die staat.`, `The National Prosecuting Authority decides whether the case goes to court and presents it for the state.`) },
          { id: 'court', x: 241, y: 85, name: B(`Hof`, `Court`), info: B(`'n Magistraat of regter luister na albei kante en beslis.`, `A magistrate or judge listens to both sides and decides.`) },
          { id: 'verdict', x: 344, y: 82, name: B(`Uitspraak`, `Verdict`), info: B(`Skuldig of onskuldig. As iemand skuldig is, volg 'n vonnis.`, `Guilty or not guilty. If a person is guilty, a sentence follows.`) },
          { id: 'defence', x: 241, y: 195, name: B(`Verdediging`, `Defence`), info: B(`'n Regsverteenwoordiger verdedig die beskuldigde. Regshulp help mense wat dit nie kan bekostig nie.`, `A lawyer defends the accused. Legal Aid helps people who cannot afford it.`) },
          { id: 'witness', x: 145, y: 195, name: B(`Getuies en bewyse`, `Witnesses and evidence`), info: B(`Mense en voorwerpe wat wys wat gebeur het.`, `People and objects that show what happened.`) },
        ],
      },
      text: B(
        `Wanneer 'n misdaad gepleeg word, ondersoek die polisie. As daar genoeg bewyse is, besluit 'n aanklaer van die Nasionale Vervolgingsgesag (NVO) of die saak voor 'n hof moet kom. In die hof luister 'n magistraat of regter na die staat se kant en na die verdediging. 'n Regsverteenwoordiger verdedig die beskuldigde. As die persoon skuldig bevind word, volg 'n vonnis; as nie, gaan hy of sy vry. Regshulp Suid-Afrika help mense wat nie vir 'n prokureur kan betaal nie.\n\nTik op die diagram om elke stap te sien.`,
        `When a crime is committed, the police investigate. If there is enough evidence, a prosecutor of the National Prosecuting Authority (NPA) decides whether the case should go to court. In court a magistrate or judge listens to the state's side and to the defence. A lawyer defends the accused. If the person is found guilty a sentence follows; if not, he or she goes free. Legal Aid South Africa helps people who cannot pay for a lawyer.\n\nTap the diagram to see each step.`,
      ),
    },
    {
      title: B(`Howe op verskillende vlakke`, `Courts at different levels`),
      pic: 'classical-building',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#f6f1e6"/>` +
          `<polygon points="30,270 30,222 130,222 130,270" fill="#d9c19a" stroke="#333" stroke-width="2.5"/>` +
          `<polygon points="130,270 130,176 230,176 230,270" fill="#e9b872" stroke="#333" stroke-width="2.5"/>` +
          `<polygon points="230,270 230,130 310,130 310,270" fill="#e0925a" stroke="#333" stroke-width="2.5"/>` +
          `<polygon points="310,270 310,84 390,84 390,270" fill="#c9693a" stroke="#333" stroke-width="2.5"/>` +
          `<path d="M345 76 L345 40 M330 56 L345 40 L360 56" fill="none" stroke="#333" stroke-width="3"/>`,
        parts: [
          { id: 'mag', x: 80, y: 246, name: B(`Landdroshowe`, `Magistrates' courts`), info: B(`Die meeste sake begin hier. Daar is landdroshowe in byna elke dorp.`, `Most cases start here. There are magistrates' courts in almost every town.`) },
          { id: 'high', x: 180, y: 222, name: B(`Hoë howe`, `High Courts`), info: B(`Hanteer ernstiger sake en appèlle uit landdroshowe. Daar is hoë howe in elke provinsie.`, `Handle more serious cases and appeals from magistrates' courts. There are High Courts in every province.`) },
          { id: 'sca', x: 270, y: 190, name: B(`Hoogste Hof van Appèl (Bloemfontein)`, `Supreme Court of Appeal (Bloemfontein)`), info: B(`Hoor appèlle uit die hoë howe.`, `Hears appeals from the High Courts.`) },
          { id: 'cc', x: 350, y: 150, name: B(`Konstitusionele Hof (Johannesburg)`, `Constitutional Court (Johannesburg)`), info: B(`Die hoogste hof oor vrae van die Grondwet. Dit besluit of wette en optrede by die Grondwet pas.`, `The highest court on questions of the Constitution. It decides whether laws and actions fit the Constitution.`) },
          { id: 'appeal', x: 345, y: 62, name: B(`Appèl`, `Appeal`), info: B(`Wie nie tevrede is nie, kan die uitspraak aan 'n hoër hof voorlê.`, `Whoever is not satisfied can ask a higher court to look at the decision.`) },
        ],
      },
      text: B(
        `Daar is verskillende howe, soos treetjies. Die meeste sake begin in 'n landdroshof. Ernstiger sake gaan na die Hoë Hof van die provinsie. As iemand nie tevrede is met die uitspraak nie, kan hy appelleer by 'n hoër hof: die Hoogste Hof van Appèl in Bloemfontein. Die Konstitusionele Hof in Johannesburg is die hoogste hof oor Grondwetlike vrae.\n\nDie Konstitusionele Hof staan op Constitution Hill, waar daar eens 'n tronk was. Dit het in 2004 oopgegaan. Daar het mense soos Gandhi en Mandela vasgehou geword.`,
        `There are different courts, like steps. Most cases start in a magistrate's court. More serious cases go to the provincial High Court. If someone is not satisfied with the decision, he or she can appeal to a higher court: the Supreme Court of Appeal in Bloemfontein. The Constitutional Court in Johannesburg is the highest court on constitutional questions.\n\nThe Constitutional Court stands on Constitution Hill, where there used to be a prison. It opened in 2004. People such as Gandhi and Mandela were held there.`,
      ),
    },
    {
      title: B(`'n Regverdige verhoor`, `A fair trial`),
      pic: 'balance-scale',
      text: B(
        `Die Grondwet gee elke beskuldigde die reg op 'n regverdige verhoor. Jy word as onskuldig beskou totdat die hof jou skuldig bevind. Jy het die reg om te swyg, die reg op 'n regsverteenwoordiger en die reg dat die verhoor in die openbaar plaasvind, sodat mense kan sien dat dit regverdig is. Niemand mag sonder 'n wet gestraf word nie.\n\nRegters moet onafhanklik wees. Hulle besluit volgens die wet, nie omdat die regering of 'n belangrike persoon dit wil hê nie. Vir kinders wat in die moeilikheid is, is daar spesiale reëls wat hulle help om te leer en te verander, omdat hulle nog groei.`,
        `The Constitution gives every accused person the right to a fair trial. You are regarded as innocent until the court finds you guilty. You have the right to remain silent, the right to a lawyer and the right that the trial takes place in public, so that people can see that it is fair. Nobody may be punished without a law.\n\nJudges must be independent. They decide according to the law, not because the government or an important person wants it. For children who are in trouble there are special rules that help them to learn and change, because they are still growing.`,
      ),
    },
    {
      title: B(`Almal is gelyk voor die wet`, `Everyone is equal before the law`),
      pic: 'handshake',
      text: B(
        `Gelykheid voor die wet beteken dieselfde wet geld vir almal, ongeag ryk of arm, president of burger. As 'n minister 'n verkeerswet oortree, moet hy of sy ook 'n boete betaal. Die howe moet almal ewe regverdig behandel.\n\nDie Grondwet is die hoogste wet. As die Konstitusionele Hof beslis dat 'n wet teen die Grondwet is, kan dit nie bly staan nie en moet die Parlement dit verander. So beskerm die howe ons regte, selfs teen die regering. 'n Goeie Grondwet help net as die howe, polisie en mense die reëls respekteer.`,
        `Equality before the law means the same law applies to everyone, rich or poor, president or citizen. If a minister breaks a traffic law, he or she must pay a fine too. The courts must treat everyone equally fairly.\n\nThe Constitution is the highest law. If the Constitutional Court decides that a law is against the Constitution, it cannot stand and Parliament must change it. This is how the courts protect our rights, even against the government. A good Constitution only helps if the courts, police and people respect the rules.`,
      ),
    },
  ],
  asks: [
    Q(1, `Wie ondersoek 'n misdaad?`, `Who investigates a crime?`, `Die polisie`, `The police`, [`Die onderwyser`, `Die brandweer`, `Die dokter`], [`The teacher`, `The fire brigade`, `The doctor`], `Hulle kry die bewyse.`, `They get the evidence.`),
    Q(1, `Wie luister na 'n saak in die hof en besluit?`, `Who listens to a case in court and decides?`, `'n Landdros of regter`, `A magistrate or judge`, [`'n Verkoopsman by die mark`, `'n Skoolhoof van 'n dorp`, `'n Rugbyskeidsregter op die veld`], [`A salesman at the market`, `A principal of a school`, `A rugby referee on the field`], `Hulle beslis volgens die wet.`, `They decide according to the law.`),
    Q(1, `Waar word 'n regssaak aangehoor?`, `Where is a court case heard?`, `In 'n hof`, `In a court`, [`In 'n winkel`, `In 'n kerk`, `In 'n park`], [`In a shop`, `In a church`, `In a park`], `Howe is vir regssake.`, `Courts are for legal cases.`),
    Q(1, `Watter hof besluit oor die Grondwet?`, `Which court decides on the Constitution?`, `Die Konstitusionele Hof`, `The Constitutional Court`, [`Die landdroshof van 'n dorp`, `'n Skoolhof van die onderwysers`, `'n Tennishof by 'n klub`], [`The magistrate's court of a town`, `A school court of the teachers`, `A tennis court at a club`], `Dit is die hoogste hof oor Grondwetlike vrae.`, `It is the highest court on constitutional questions.`),
    Q(2, `Wie besluit of 'n saak voor 'n hof kom?`, `Who decides whether a case goes to court?`, `Die aanklaer van die NVO`, `The NPA prosecutor`, [`Die rugbyspan`, `Die skoolhoof`, `Die koerant`], [`The rugby team`, `The school principal`, `The newspaper`], `Die aanklaer vertolk die staat.`, `The prosecutor represents the state.`),
    Q(2, `Watter hof sit in Bloemfontein?`, `Which court sits in Bloemfontein?`, `Die Hoogste Hof van Appèl`, `The Supreme Court of Appeal`, [`Die Konstitusionele Hof`, `Die landdroshof van Durban`, `Die Hoë Hof van Pretoria`], [`The Constitutional Court`, `The Durban magistrate's court`, `The Pretoria High Court`], `Dit hoor appèlle uit die hoë howe.`, `It hears appeals from the High Courts.`),
    Q(2, `In watter stad is die Konstitusionele Hof?`, `In which city is the Constitutional Court?`, `Johannesburg`, `Johannesburg`, [`Kaapstad`, `Durban`, `Bloemfontein`], [`Cape Town`, `Durban`, `Bloemfontein`], `Dit staan op Constitution Hill.`, `It stands on Constitution Hill.`),
    Q(2, `Wat beteken "onskuldig totdat die teendeel bewys is"?`, `What does "innocent until proven guilty" mean?`, `Onskuldig totdat 'n hof anders besluit`, `Innocent until a court decides otherwise`, [`Skuldig totdat jy jou onskuld bewys`, `Net ryk mense kan onskuldig wees`, `Almal is altyd en oral skuldig`], [`Guilty until you prove your innocence`, `Only rich people can be innocent`, `Everyone is always and everywhere guilty`], `Die staat moet skuld bewys.`, `The state has to prove guilt.`),
    Q(2, `Wie verdedig 'n beskuldigde in die hof?`, `Who defends an accused person in court?`, `'n Regsverteenwoordiger`, `A lawyer`, [`'n Getuie`, `'n Polisieman`, `'n Aanklaer`], [`A witness`, `A police officer`, `A prosecutor`], `Die verdediging praat vir die beskuldigde.`, `The defence speaks for the accused.`),
    Q(2, `Wat is 'n appèl?`, `What is an appeal?`, `Om 'n hoër hof te vra om weer te kyk`, `Asking a higher court to take another look`, [`'n Boete wat die polisie uitskryf`, `'n Soort vonnis na 'n verhoor`, `'n Stuk bewys wat 'n getuie bring`], [`A fine that the police write out`, `A kind of sentence after a trial`, `A piece of proof that a witness brings`], `Wie nie tevrede is nie, kan appelleer.`, `Whoever is not satisfied may appeal.`),
    Q(3, `Hoekom moet regters onafhanklik wees?`, `Why must judges be independent?`, `Hulle besluit volgens die wet, nie onder druk nie`, `They decide by the law, not under pressure`, [`Hulle moet altyd die regering se kant kies`, `Hulle moet vir geld en geskenke besluit`, `Hulle mag nooit in die hof praat nie`], [`They must always take the government's side`, `They must decide for money and gifts`, `They may never speak in the court`], `Onafhanklikheid beskerm regverdigheid.`, `Independence protects fairness.`),
    Q(3, `Hoekom is Regshulp belangrik?`, `Why is Legal Aid important?`, `Dit help mense wat nie 'n prokureur kan betaal nie`, `It helps those who cannot pay a lawyer`, [`Dit betaal die boetes van almal self`, `Dit bou nuwe tronke in die land`, `Dit maak al die wette vir die land`], [`It pays everybody's fines for them`, `It builds new prisons in the country`, `It makes all the laws for the country`], `Sodat reg nie net vir ryk mense is nie.`, `So that justice is not only for rich people.`),
    Q(3, `Hoekom is verhore oop vir die publiek?`, `Why are trials open to the public?`, `Sodat mense kan sien dit is regverdig`, `So people can see that it is fair`, [`Om geld uit kaartjies te maak`, `Om die beskuldigde te laat skaam voel`, `Om die getuies te laat vermaak word`], [`To make money from selling tickets`, `To make the accused feel ashamed`, `To have the witnesses entertained`], `Openheid skep vertroue.`, `Openness creates trust.`),
    Q(3, `In watter hof begin die meeste sake?`, `In which court do most cases start?`, `Die landdroshof`, `The magistrate's court`, [`Die Konstitusionele Hof`, `Die Hoogste Hof van Appèl`, `Die hoërskool`], [`The Constitutional Court`, `The Supreme Court of Appeal`, `The high school`], `Landdroshowe is in byna elke dorp.`, `Magistrates' courts are in almost every town.`),
    Q(3, `Hoekom geld die wet ook vir die president?`, `Why does the law apply to the president too?`, `Almal is gelyk voor die wet`, `Everyone is equal before the law`, [`Die president is 'n regter`, `Die president maak nie wette nie`, `Die wet is net vir kinders`], [`The president is a judge`, `The president does not make laws`, `The law is only for children`], `Niemand staan bó die wet nie.`, `Nobody stands above the law.`),
    Q(3, `Waarom word kinders in die moeilikheid anders behandel?`, `Why are children in trouble treated differently?`, `Hulle groei nog en kan leer en verander`, `They are still growing and can change`, [`Hulle is nooit ooit skuldig aan iets nie`, `Hulle mag nooit 'n regter sien nie`, `Hulle is sterker as die meeste grootmense`], [`They are never ever guilty of anything`, `They are never allowed to see a judge`, `They are stronger than most grown-ups`], `Die doel is om hulle te help.`, `The aim is to help them.`),
    Q(4, `Watter volgorde is korrek?`, `Which order is correct?`, `Misdaad, polisie, aanklaer, verhoor, uitspraak`, `Crime, police, prosecutor, trial, verdict`, [`Uitspraak, verhoor, polisie, misdaad, aanklaer`, `Verhoor, aanklaer, misdaad, uitspraak, polisie`, `Aanklaer, uitspraak, misdaad, polisie, verhoor`], [`Verdict, trial, police, crime, prosecutor`, `Trial, prosecutor, crime, verdict, police`, `Prosecutor, verdict, crime, police, trial`], `Die proses volg 'n logiese reeks.`, `The process follows a logical sequence.`),
    Q(4, `Watter stelling wys gelykheid voor die wet?`, `Which statement shows equality before the law?`, `'n Minister betaal dieselfde boete as ander`, `A minister pays the same fine as others`, [`Ryk mense betaal nooit enige boetes nie`, `Net kinders hoef die wet te volg`, `Die president kies watter wette geld`], [`Rich people never have to pay any fines`, `Only children have to follow the law`, `The president chooses which laws apply`], `Dieselfde wet, dieselfde reël.`, `Same law, same rule.`),
    Q(4, `'n Beskuldigde het geen geld nie. Wat kan help?`, `An accused person has no money. What can help?`, `Regshulp kan 'n regsverteenwoordiger gee`, `Legal Aid can supply a lawyer`, [`Hy moet sonder 'n verdediging praat`, `Die saak word eenvoudig weggegooi`, `Die aanklaer word sy eie prokureur`], [`He must speak without any defence`, `The case is simply thrown away`, `The prosecutor becomes his own lawyer`], `Reg moet vir almal wees.`, `Justice must be for everyone.`),
    Q(4, `Hoekom het 'n beskuldigde die reg om te swyg?`, `Why does an accused have the right to remain silent?`, `Hy word nie gedwing om teen homself te praat nie`, `He is not forced to speak against himself`, [`Hy het beslis niks anders om te sê nie, nooit`, `Die regter wil dit altyd so hê, om te begin`, `Dit is 'n baie goedkoper manier om te verhoor`], [`He certainly has nothing else to say, ever`, `The judge always wants it this way, to begin`, `It is a much cheaper way to run a trial`], `Dit beskerm hom teen druk.`, `It protects him from pressure.`),
    Q(4, `Die Konstitusionele Hof beslis dat 'n wet teen die Grondwet is. Wat gebeur?`, `The Constitutional Court decides that a law is against the Constitution. What happens?`, `Die wet kan nie bly staan nie`, `The law cannot be left standing`, [`Die Grondwet word weggegooi en verbrand`, `Die wet geld dan vir ewig en altyd`, `Die hof word daarna vir goed gesluit`], [`The Constitution is thrown away and burned`, `The law then applies for ever and ever`, `The court is closed down for good afterwards`], `Die Grondwet is die hoogste wet.`, `The Constitution is the highest law.`),
    Q(5, `'n Hof hoor 6 sake per dag, Maandag tot Vrydag, vir 4 weke. Hoeveel sake is dit?`, `A court hears 6 cases a day, Monday to Friday, for 4 weeks. How many cases is that?`, `120`, `120`, [`24`, `30`, `240`], [`24`, `30`, `240`], `6 × 5 × 4 = 120.`, `6 × 5 × 4 = 120.`),
    Q(5, `Hoekom kan 'n goeie Grondwet probleme hê as die howe en polisie swak is?`, `Why can a good Constitution still have problems if the courts and police are weak?`, `Instellings moet regte toepas en beskerm`, `Institutions must apply and protect rights`, [`Grondwette werk altyd heeltemal vanself`, `Howe is eintlik glad nie nodig nie`, `Die polisie maak nie regtig saak nie`], [`Constitutions always work entirely by themselves`, `Courts are really not needed at all`, `The police do not really matter`], `Papier alleen beskerm niemand nie.`, `Paper alone protects nobody.`),
    Q(5, `Hoekom is dit belangrik dat regters redes vir hul uitspraak gee?`, `Why is it important that judges give reasons for their decisions?`, `Redes kan nagegaan en geappelleer word`, `Reasons can be checked and appealed`, [`Dit maak die uitspraak baie korter`, `Niemand lees ooit die regters se redes nie`, `Dit verander die wet self en vir altyd`], [`It makes the verdict much shorter`, `Nobody ever reads the judges' reasons`, `It changes the law itself for good`], `Duidelike redes laat die stelsel deursigtig wees.`, `Clear reasons make the system transparent.`),
  ],
};

// ───────────── Remembering ─────────────
const WHEEL_DAYS: Array<{ id: string; m: number; d: number; r?: number; col: string; name: [string, string]; info: [string, string] }> = [
  { id: 'hr', m: 2, d: 21, col: '#e8573d', name: [`Menseregtedag, 21 Maart`, `Human Rights Day, 21 March`], info: [`Ons onthou Sharpeville in 1960, toe die polisie op mense geskiet het wat teen onregverdige wette betoog het.`, `We remember Sharpeville in 1960, when police fired on people who were protesting against unfair laws.`] },
  { id: 'fd', m: 3, d: 27, col: '#f2c230', name: [`Vryheidsdag, 27 April`, `Freedom Day, 27 April`], info: [`Die eerste demokratiese verkiesing in 1994.`, `The first democratic election in 1994.`] },
  { id: 'wd', m: 4, d: 1, r: 84, col: '#4a90c9', name: [`Werkersdag, 1 Mei`, `Workers' Day, 1 May`], info: [`Ons eer werkers en hul bydrae.`, `We honour workers and their contribution.`] },
  { id: 'yd', m: 5, d: 16, col: '#5fb58a', name: [`Jeugdag, 16 Junie`, `Youth Day, 16 June`], info: [`Ons onthou die skoolkinders van Soweto in 1976 wat vir beter onderwys opgestaan het.`, `We remember the Soweto schoolchildren of 1976 who stood up for better education.`] },
  { id: 'wo', m: 7, d: 9, col: '#8c6bc8', name: [`Nasionale Vrouedag, 9 Augustus`, `National Women's Day, 9 August`], info: [`Ons onthou die vroue wat in 1956 na die Uniegebou gemarsjeer het.`, `We remember the women who marched to the Union Buildings in 1956.`] },
  { id: 'hd', m: 8, d: 24, col: '#f08a4b', name: [`Erfenisdag, 24 September`, `Heritage Day, 24 September`], info: [`Ons vier ons kulture, tale en tradisies.`, `We celebrate our cultures, languages and traditions.`] },
  { id: 'dr', m: 11, d: 16, col: '#3f9fa8', name: [`Versoeningsdag, 16 Desember`, `Day of Reconciliation, 16 December`], info: [`Ons werk aan vrede en eenheid tussen mense.`, `We work towards peace and unity among people.`] },
];
const wheelPos = (m: number, d: number, r: number): [number, number] => {
  const a = (((m + (d - 1) / 30) * 30) - 90) * (Math.PI / 180);
  return [Math.round(200 + r * Math.cos(a)), Math.round(150 + r * Math.sin(a))];
};
const wheelSvg =
  `<rect x="0" y="0" width="400" height="300" fill="#f6f1e6"/>` +
  `<circle cx="200" cy="150" r="112" fill="#fff" stroke="#333" stroke-width="2.5"/><circle cx="200" cy="150" r="64" fill="#efe5c8" stroke="#333" stroke-width="2"/>` +
  Array.from({ length: 12 }, (_, i) => { const [x1, y1] = wheelPos(i, 1, 64); const [x2, y2] = wheelPos(i, 1, 112); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#bbb" stroke-width="1.5"/>`; }).join('') +
  WHEEL_DAYS.map((w) => { const [x, y] = wheelPos(w.m, w.d, w.r ?? 112); return `<circle cx="${x}" cy="${y}" r="9" fill="${w.col}" stroke="#333" stroke-width="2"/>`; }).join('') +
  `<circle cx="200" cy="150" r="22" fill="#f2c230" stroke="#333" stroke-width="2"/>`;

const remember: Unit = {
  id: 'sa-remembering',
  title: B(`Onthou en vier: nasionale dae, gedenkplekke en erfenis`, `Remember and celebrate: national days, memorials and heritage`),
  blurb: B(`Sewe dae, groot gedenkplekke en hoekom ons die verlede bewaar.`, `Seven days, great memorial places and why we protect the past.`),
  pic: 'candle',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 4, subject: 'Social Sciences', topic: 'Heritage: what we commemorate, places of significance and why we protect heritage' },
    { grade: 6, term: 3, subject: 'Social Sciences', topic: 'Democracy and citizenship: national days and commemoration of struggle and freedom' },
  ],
  pages: [
    {
      title: B(`Onthou of vier?`, `Remember or celebrate?`),
      pic: 'candle',
      text: B(
        `Ons het nasionale openbare vakansiedae wat ons help om na te dink oor ons geskiedenis. Sommige dae is vir onthou (gedenk): ons dink met respek aan mense en gebeurtenisse, dikwels ernstig of hartseer. Ander dae is vir vier: ons is bly oor wat ons het.\n\nBeide is belangrik. As ons onthou wat gebeur het, kan ons leer en regverdiger kies. As ons vier, bou ons trots en eenheid. 'n Nasionale dag is dus meer as 'n vry dag: dit is 'n dag om te dink.`,
        `We have national public holidays that help us think about our history. Some days are for remembering (commemorating): we think respectfully about people and events, often seriously or sadly. Other days are for celebrating: we are glad about what we have.\n\nBoth matter. When we remember what happened, we can learn and choose more fairly. When we celebrate, we build pride and unity. A national day is therefore more than a day off: it is a day to think.`,
      ),
    },
    {
      title: B(`Sewe dae wat ons storie vertel`, `Seven days that tell our story`),
      pic: 'calendar',
      diagram: {
        svg: wheelSvg,
        parts: WHEEL_DAYS.map((w) => {
          const [x, y] = wheelPos(w.m, w.d, w.r ?? 112);
          return { id: w.id, x, y, name: B(w.name[0], w.name[1]), info: B(w.info[0], w.info[1]) };
        }),
      },
      text: B(
        `Die wiel wys die jaar, van Januarie bo tot Desember aan die einde. Elke gekleurde kol is 'n nasionale dag. 21 Maart is Menseregtedag, 27 April Vryheidsdag, 1 Mei Werkersdag, 16 Junie Jeugdag, 9 Augustus Nasionale Vrouedag, 24 September Erfenisdag en 16 Desember Versoeningsdag.\n\nTik op elke kol om te lees waaraan die dag ons herinner. Elke dag het 'n storie van moed, harde werk, eenheid of 'n stryd om regverdigheid.`,
        `The wheel shows the year, with January at the top and December at the end. Each coloured dot is a national day. 21 March is Human Rights Day, 27 April Freedom Day, 1 May Workers' Day, 16 June Youth Day, 9 August National Women's Day, 24 September Heritage Day and 16 December the Day of Reconciliation.\n\nTap each dot to read what the day reminds us of. Each day has a story of courage, hard work, unity or a struggle for fairness.`,
      ),
    },
    {
      title: B(`Plekke van herinnering`, `Places of memory`),
      pic: 'classical-building',
      text: B(
        `Sommige plekke bewaar ons verhale. Robbeneiland by Kaapstad, 'n Wêrelderfenisgebied, is waar Nelson Mandela en ander politieke gevangenes aangehou is. Constitution Hill in Johannesburg het 'n ou tronk en die Konstitusionele Hof. Die Hector Pieterson-gedenkplek in Soweto onthou 1976. Vryheidspark in Pretoria eer mense wat vir vryheid gesterf het.\n\nMuseums en gedenkplekke wys voorwerpe, foto's en stories. Hulle help ons om te verstaan wat gebeur het, sodat ons dit nie vergeet of herhaal nie.`,
        `Some places keep our stories. Robben Island near Cape Town, a World Heritage Site, is where Nelson Mandela and other political prisoners were held. Constitution Hill in Johannesburg has an old prison and the Constitutional Court. The Hector Pieterson Memorial in Soweto remembers 1976. Freedom Park in Pretoria honours people who died for freedom.\n\nMuseums and memorials show objects, photographs and stories. They help us understand what happened, so that we do not forget it or repeat it.`,
      ),
    },
    {
      title: B(`Erfenis beskerm`, `Protecting heritage`),
      pic: 'shield',
      text: B(
        `Erfenis kan net bly as ons dit beskerm. Die Wet op Nasionale Erfenishulpbronne (1999) beskerm erfenisplekke. Die Suid-Afrikaanse Erfenishulpbronne-agentskap (SAHRA) sorg daarvoor. Strukture ouer as 60 jaar word beskerm: niemand mag hulle verander of afbreek sonder toestemming nie.\n\nOns kan almal help. Besoek plaaslike museums, vra ouer mense vir hul stories, skryf dit neer, en moenie rotsskilderye of ou geboue beskadig nie. Gemeenskappe en skole kan 'n erfenisroete in hul eie omgewing maak.`,
        `Heritage can only last if we protect it. The National Heritage Resources Act (1999) protects heritage places. The South African Heritage Resources Agency (SAHRA) takes care of this. Structures older than 60 years are protected: nobody may change or demolish them without permission.\n\nWe can all help. Visit local museums, ask older people for their stories, write them down, and do not damage rock paintings or old buildings. Communities and schools can make a heritage route in their own area.`,
      ),
    },
    {
      title: B(`Wie se storie?`, `Whose story?`),
      pic: 'speech-balloon',
      text: B(
        `Erfenis behoort aan almal, en mense onthou dieselfde gebeurtenis soms verskillend. Daarom moet ons na baie stemme luister: vroue en mans, jonk en oud, mense van verskillende tale en gelowe. Ons Grondwet sê almal se kultuur en taal verdien respek.\n\nSommige ou name, standbeelde en monumente word bespreek, omdat hulle vir sommige mense seer maak en vir ander kosbaar is. In 'n demokrasie praat ons daaroor, kom ons met respek tot 'n besluit, en voeg ons soms nuwe monumente by sodat meer van ons storie vertel word. Dit is hoe 'n land saam bou.`,
        `Heritage belongs to everyone, and people sometimes remember the same event differently. That is why we must listen to many voices: women and men, young and old, people of different languages and faiths. Our Constitution says everyone's culture and language deserve respect.\n\nSome old names, statues and monuments are debated, because they hurt some people and are precious to others. In a democracy we talk about it, reach a decision with respect, and sometimes add new monuments so that more of our story is told. That is how a country builds together.`,
      ),
    },
  ],
  asks: [
    Q(1, `Wanneer is Menseregtedag?`, `When is Human Rights Day?`, `21 Maart`, `21 March`, [`27 April`, `16 Junie`, `24 September`], [`27 April`, `16 June`, `24 September`], `Dit onthou Sharpeville in 1960.`, `It remembers Sharpeville in 1960.`),
    Q(1, `Wanneer is Vryheidsdag?`, `When is Freedom Day?`, `27 April`, `27 April`, [`21 Maart`, `9 Augustus`, `16 Desember`], [`21 March`, `9 August`, `16 December`], `Dit is die datum van die verkiesing in 1994.`, `It is the date of the 1994 election.`),
    Q(1, `Wanneer is Jeugdag?`, `When is Youth Day?`, `16 Junie`, `16 June`, [`21 Maart`, `1 Mei`, `9 Augustus`], [`21 March`, `1 May`, `9 August`], `Dit onthou Soweto in 1976.`, `It remembers Soweto in 1976.`),
    Q(1, `Wanneer is Erfenisdag?`, `When is Heritage Day?`, `24 September`, `24 September`, [`1 Mei`, `16 Junie`, `16 Desember`], [`1 May`, `16 June`, `16 December`], `September is ook Erfenismaand.`, `September is also Heritage Month.`),
    Q(2, `Waaraan herinner Nasionale Vrouedag ons?`, `What does National Women's Day remind us of?`, `Die vroue wat in 1956 gemarsjeer het`, `The women who marched in 1956`, [`Die eerste verkiesing van 1994 self`, `Die lang oorlog van 1899 tot 1902`, `Die opening van die Parlement in die Kaap`], [`The very first election of 1994`, `The long war from 1899 to 1902`, `The opening of Parliament in the Cape`], `Hulle het teen die pasbooke betoog.`, `They protested against the pass laws.`),
    Q(2, `Wanneer is Werkersdag?`, `When is Workers' Day?`, `1 Mei`, `1 May`, [`1 Januarie`, `1 Junie`, `1 Desember`], [`1 January`, `1 June`, `1 December`], `Ons eer werkers se bydrae.`, `We honour workers' contribution.`),
    Q(2, `Wanneer is die Versoeningsdag?`, `When is the Day of Reconciliation?`, `16 Desember`, `16 December`, [`16 Junie`, `27 April`, `25 Desember`], [`16 June`, `27 April`, `25 December`], `Dit gaan oor vrede en eenheid.`, `It is about peace and unity.`),
    Q(2, `Waar is Nelson Mandela en ander politieke gevangenes aangehou?`, `Where were Nelson Mandela and other political prisoners held?`, `Op Robbeneiland`, `On Robben Island`, [`Op Tafelberg`, `By Kruger`, `Op Mapungubwe`], [`On Table Mountain`, `At Kruger`, `At Mapungubwe`], `Robbeneiland is 'n Wêrelderfenisgebied.`, `Robben Island is a World Heritage Site.`),
    Q(2, `Watter maand is Erfenismaand?`, `Which month is Heritage Month?`, `September`, `September`, [`Januarie`, `Maart`, `Junie`], [`January`, `March`, `June`], `Erfenisdag is op 24 September.`, `Heritage Day is on 24 September.`),
    Q(2, `Wat beteken "gedenk"?`, `What does "commemorate" mean?`, `Met respek onthou`, `To remember respectfully`, [`Vinnig weer vergeet`, `Eet en drink saam`, `Speel en sing saam`], [`To forget again quickly`, `To eat and drink together`, `To play and sing together`], `Ons gedenk mense en gebeurtenisse.`, `We commemorate people and events.`),
    Q(3, `Hoekom vier ons Erfenisdag?`, `Why do we celebrate Heritage Day?`, `Om ons kulture en tale te eer`, `To honour our cultures and languages`, [`Net om vir 'n braai tyd te maak`, `Om die skool vir 'n dag oop te maak`, `Om al die geld in die land te tel`], [`Only to make time for a braai`, `To open the school for a day`, `To count all the money in the country`], `Dit toon die rykdom van ons mense.`, `It shows the richness of our people.`),
    Q(3, `Watter gebeurtenis in 1960 onthou Menseregtedag?`, `Which event of 1960 does Human Rights Day remember?`, `Sharpeville`, `Sharpeville`, [`Soweto`, `Die verkiesing`, `Die Grondwet`], [`Soweto`, `The election`, `The Constitution`], `Polisie het op betogers geskiet.`, `Police fired on protesters.`),
    Q(3, `Watter gebeurtenis onthou Jeugdag?`, `Which event does Youth Day remember?`, `Die Soweto-skoolkinders van 1976`, `The Soweto schoolchildren of 1976`, [`Die lang Groot Trek van die Boere`, `Die seereis van Bartolomeu Dias`, `Die oorlog van 1899 tot 1902`], [`The long Great Trek of the Boers`, `The sea voyage of Bartolomeu Dias`, `The war from 1899 to 1902`], `Hulle het vir beter onderwys opgestaan.`, `They stood up for better education.`),
    Q(3, `In watter stad is Vryheidspark?`, `In which city is Freedom Park?`, `Pretoria`, `Pretoria`, [`Kaapstad`, `Durban`, `Bloemfontein`], [`Cape Town`, `Durban`, `Bloemfontein`], `Dit eer mense wat vir vryheid gesterf het.`, `It honours people who died for freedom.`),
    Q(3, `Wat is op Constitution Hill?`, `What is on Constitution Hill?`, `'n Ou tronk en 'n hof`, `An old prison and a court`, [`Die groot hekke van Kruger`, `'n Dam met 'n hoë muur`, `Die tuin van die Parlement`], [`The big gates of Kruger Park`, `A dam with a tall wall`, `The garden of Parliament`], `Dit lê in Johannesburg.`, `It lies in Johannesburg.`),
    Q(3, `Hoekom is museums belangrik?`, `Why are museums important?`, `Hulle bewaar bewyse en leer ons`, `They keep evidence and teach us`, [`Hulle is net bedoel vir toeriste`, `Hulle verander die verlede self`, `Hulle is net vir sakemense`], [`They are meant only for tourists`, `They change the past itself`, `They are only for business people`], `Voorwerpe en stories help ons onthou.`, `Objects and stories help us remember.`),
    Q(4, `Watter paar is korrek?`, `Which pair is correct?`, `16 Junie – Soweto 1976`, `16 June – Soweto 1976`, [`27 April – Sharpeville 1960`, `9 Augustus – Eerste verkiesing`, `21 Maart – Die Groot Trek`], [`27 April – Sharpeville 1960`, `9 August – First election`, `21 March – The Great Trek`], `Datum en gebeurtenis moet pas.`, `The date and event must match.`),
    Q(4, `Hoekom is Vryheidsdag op 27 April?`, `Why is Freedom Day on 27 April?`, `Die herdenking van die 1994-verkiesing`, `The anniversary of the 1994 election`, [`Die dag waarop Mandela gebore is self`, `Die dag waarop Dias in Mosselbaai geland het`, `'n Gewone skoolvakansie aan die einde van April`], [`The very day on which Mandela was born`, `The day on which Dias landed at Mossel Bay`, `An ordinary school holiday at the end of April`], `In 1994 het almal vir die eerste keer gestem.`, `In 1994 everyone voted for the first time.`),
    Q(4, `Wat sê die wet oor strukture ouer as 60 jaar?`, `What does the law say about structures older than 60 years?`, `Hulle word deur die wet beskerm`, `They are protected by the law`, [`Hulle moet binnekort afgebreek word`, `Enigeen mag oor hulle verf`, `Hulle behoort aan wie hulle eerste vind`], [`They must soon all be pulled down`, `Anyone may paint over them freely`, `They belong to whoever finds them first`], `Dit beskerm erfenis.`, `This protects heritage.`),
    Q(4, `Watter een is ontasbare erfenis?`, `Which one is intangible heritage?`, `'n Lofdig of 'n liedjie`, `A praise poem or a song`, [`'n Klipmuur van 'n ou fort`, `'n Beeld van 'n bekende man`, `'n Gebou met 'n rooi dak`], [`A stone wall of an old fort`, `A statue of a famous man`, `A building with a red roof`], `Ontasbaar is iets wat jy nie kan aanraak nie.`, `Intangible is something you cannot touch.`),
    Q(4, `Waaraan herinner Jeugdag ons?`, `What does Youth Day remind us of?`, `Moed en die reg op onderwys`, `Courage and the right to education`, [`Net die sportdae wat skole hou`, `Die seereis van Bartolomeu Dias self`, `Die verkiesings van 1994 en hul uitslae`], [`Only the sports days that schools hold`, `The sea voyage of Bartolomeu Dias himself`, `The elections of 1994 and their results`], `Dit eer die leerders van 1976.`, `It honours the learners of 1976.`),
    Q(5, `Sharpeville was in 1960 en die eerste demokratiese verkiesing in 1994. Hoeveel jaar was daar tussenin?`, `Sharpeville was in 1960 and the first democratic election in 1994. How many years lay between?`, `34 jaar`, `34 years`, [`24 jaar`, `44 jaar`, `134 jaar`], [`24 years`, `44 years`, `134 years`], `1994 − 1960 = 34.`, `1994 − 1960 = 34.`),
    Q(5, `Watter reeks sit die dae in die volgorde van die jaar?`, `Which list puts the days in the order of the year?`, `Menseregte, Vryheid, Werkers, Jeug, Vroue, Erfenis, Versoening`, `Human Rights, Freedom, Workers, Youth, Women, Heritage, Reconciliation`, [`Vryheid, Menseregte, Jeug, Werkers, Erfenis, Vroue, Versoening`, `Versoening, Vroue, Erfenis, Jeug, Werkers, Vryheid, Menseregte`, `Werkers, Jeug, Menseregte, Vryheid, Vroue, Versoening, Erfenis`], [`Freedom, Human Rights, Youth, Workers, Heritage, Women, Reconciliation`, `Reconciliation, Women, Heritage, Youth, Workers, Freedom, Human Rights`, `Workers, Youth, Human Rights, Freedom, Women, Reconciliation, Heritage`], `Dit volg die datums van Maart tot Desember.`, `It follows the dates from March to December.`),
    Q(5, `'n Dorp bespreek 'n omstrede standbeeld. Watter benadering pas die Grondwet se waardes die beste?`, `A town debates a controversial statue. Which approach best fits the Constitution's values?`, `Na almal luister en met respek besluit`, `Listen to all and decide respectfully`, [`Dit snags in die geheim vernietig`, `Almal se menings heeltemal ignoreer`, `Die hele bespreking vir almal verbied`], [`Destroy it in secret during the night`, `Completely ignore everybody's opinions`, `Forbid the whole discussion for everyone`], `Demokrasie beteken praat en saam besluit.`, `Democracy means talking and deciding together.`),
  ],
};
export const UNITS_SA33: Unit[] = [meetings, sailor, elections, justice, remember];
