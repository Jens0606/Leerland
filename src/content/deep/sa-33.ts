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
export const UNITS_SA33: Unit[] = [meetings];
