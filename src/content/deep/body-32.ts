// Deep course "body" (Life and living), coverage units 35–37: the four food groups and food labels, the kinds of
// ecosystems, and reading food webs (CAPS Gr 6 T1: nutrients in food, ecosystems and food webs).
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

const NST = 'Natural Sciences and Technology';

// ───────────────── Unit 35: the four food groups and food labels ─────────────────

const LABEL = `
<rect x="0" y="0" width="400" height="300" fill="#fff6e0"/>
<rect x="40" y="12" width="320" height="276" rx="8" fill="#fff" stroke="#333" stroke-width="2.5"/>
<path d="M40 20 a8 8 0 0 1 8 -8 h304 a8 8 0 0 1 8 8 v22 h-320z" fill="#2e7d5b" stroke="#333" stroke-width="2.5"/>
<rect x="54" y="56" width="292" height="38" rx="4" fill="#f4f4f4" stroke="#999" stroke-width="1.5"/>
<g stroke="#bbb" stroke-width="3" stroke-linecap="round"><path d="M64 68h190M64 80h230"/></g>
<g stroke="#ddd" stroke-width="1.5"><path d="M54 106h292M54 138h292M54 170h292M54 202h292M54 234h292M54 266h292"/></g>
<g stroke="#333" stroke-width="2">
<rect x="132" y="112" width="189" height="22" fill="#f5c542"/>
<rect x="132" y="144" width="67" height="22" fill="#f58fb0"/>
<rect x="132" y="176" width="16" height="22" fill="#e8584d"/>
<rect x="132" y="208" width="54" height="22" fill="#7aa6d9"/>
<rect x="132" y="240" width="5" height="22" fill="#999"/></g>
<g fill="#ddd"><rect x="58" y="118" width="60" height="10" rx="3"/><rect x="68" y="150" width="50" height="10" rx="3"/><rect x="58" y="182" width="60" height="10" rx="3"/><rect x="58" y="214" width="60" height="10" rx="3"/><rect x="58" y="246" width="60" height="10" rx="3"/></g>`;

const U35: Unit = {
  id: 'body-food-groups',
  title: B('Die vier voedselgroepe en voedseletikette', 'The four food groups and food labels'),
  blurb: B('Watter kos gee energie, bou jou liggaam en beskerm jou? En wat staan op die pakkie?', 'Which food gives energy, builds your body and protects you? And what does the packet say?'),
  pic: 'bowl-with-spoon',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Nutrients in food (carbohydrates, proteins, fats and oils, vitamins and minerals)' },
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Nutrients in food (most natural foods contain several nutrients)' },
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Nutrients in food (processed foods and reading food labels)' },
  ],
  pages: [
    {
      title: B('Vier groepe voedingstowwe', 'Four groups of nutrients'),
      text: B(
        'Kos bevat voedingstowwe. Ons verdeel hulle in vier groepe:\n• Koolhidrate gee energie: brood, suiker, mielie-meel, aartappel, rys, pasta.\n• Proteïene help ons groei en herstel: eiers, bone, vleis, vis, kaas.\n• Vette en olies stoor energie as liggaamsvet, hou warm en beskerm senuwees en organe: margarien, kookolie, botter.\n• Vitamiene en minerale hou bene en tande sterk en help teen siektes: vars vrugte en groente. Melk is ŉ bron van kalsium.',
        'Food contains nutrients. We sort them into four groups:\n• Carbohydrates give energy: bread, sugar, maize meal, potato, rice, pasta.\n• Proteins help us grow and repair: eggs, beans, meat, fish, cheese.\n• Fats and oils store energy as body fat, keep us warm and protect nerves and organs: margarine, cooking oil, butter.\n• Vitamins and minerals keep bones and teeth strong and help against disease: fresh fruit and vegetables. Milk is a source of calcium.',
      ),
      pic: 'bread',
    },
    {
      title: B('Meeste kos het meer as een voedingstof', 'Most foods have more than one nutrient'),
      text: B(
        'ŉ Kos is selde net een groep. Melk het proteïen, vet, kalsium en natuurlike melksuiker. ŉ Eier het proteïen en vet. Grondboontjies het proteïen en baie vet. Bone het proteïen, koolhidrate en vesel.\n\nOns sê dat ŉ kos “ŉ bron van” die voedingstof is wat die meeste daarin is. Eiers is ŉ bron van proteïen, brood van koolhidrate en kookolie van vet.\n\nOm gesond te eet het ons kos uit al die groepe nodig, saam met water en vesel.',
        'A food is seldom only one group. Milk has protein, fat, calcium and natural milk sugar. An egg has protein and fat. Peanuts have protein and a lot of fat. Beans have protein, carbohydrates and fibre.\n\nWe say a food is “a source of” the nutrient that there is most of in it. Eggs are a source of protein, bread of carbohydrates and cooking oil of fat.\n\nTo eat healthily we need food from all the groups, together with water and fibre.',
      ),
      pic: 'peanuts',
      fun: B('ŉ Eier het byna alle voedingstowwe wat ŉ kuiken nodig het om te groei, behalwe koolhidrate.', 'An egg has nearly all the nutrients a chick needs to grow, except carbohydrates.'),
    },
    {
      title: B('Natuurlike en verwerkte kos', 'Natural and processed food'),
      text: B(
        'Natuurlike kos, soos ŉ vars appel of ŉ mielie, is feitlik net soos dit gegroei het. Verwerkte kos is verander voordat ons dit koop: gesny, gekook, gedroog, ingemaak of gemeng.\n\nBaie verwerkte kos het stowwe bygevoeg: sout vir smaak, suiker, preserveermiddels wat dit langer vars hou, kleurstowwe en geurmiddels. Koekies, skyfies en koeldrank is voorbeelde. Dit beteken nie dat verwerkte kos “slegte” kos is nie, maar te veel sout en suiker is nie goed vir ons nie.',
        'Natural food, such as a fresh apple or a mealie, is almost as it grew. Processed food has been changed before we buy it: cut, cooked, dried, canned or mixed.\n\nMuch processed food has things added: salt for taste, sugar, preservatives that keep it fresh longer, colourants and flavourings. Biscuits, chips and cool drinks are examples. It does not mean processed food is “bad”, but too much salt and sugar is not good for us.',
      ),
      pic: 'canned-food',
    },
    {
      title: B('Lees die etiket', 'Read the label'),
      text: B(
        'Die etiket op ŉ pakkie het twee dele. Die bestanddele is gelys van die meeste na die minste, dus is die eerste bestanddeel die grootste deel. Die voedingstabel wys hoeveel van elke voedingstof in 100 g is, sodat ons kosse regverdig kan vergelyk.\n\nHierdie etiket is vir ŉ koekie: 100 g het 70 g koolhidrate (waarvan 25 g suiker), 6 g proteïen, 20 g vet en 0,8 g sout. Tik op die kolletjies.',
        'The label on a packet has two parts. The ingredients are listed from most to least, so the first ingredient is the biggest part. The nutrition table shows how much of each nutrient is in 100 g, so that we can compare foods fairly.\n\nThis label is for a biscuit: 100 g has 70 g carbohydrates (of which 25 g sugar), 6 g protein, 20 g fat and 0.8 g salt. Tap the dots.',
      ),
      diagram: {
        svg: LABEL,
        parts: [
          { id: 'head', x: 200, y: 28, name: B('Naam en energie', 'Name and energy'), info: B('Bo staan die naam en die energie, hier ongeveer 1 900 kJ per 100 g.', 'At the top are the name and the energy, here about 1 900 kJ per 100 g.') },
          { id: 'ingredients', x: 200, y: 75, name: B('Bestanddele', 'Ingredients'), info: B('Gelys van die meeste na die minste: byvoorbeeld koringmeel, suiker, palmolie, sout, kleurstof.', 'Listed from most to least: for example wheat flour, sugar, palm oil, salt, colourant.') },
          { id: 'carbs', x: 230, y: 123, name: B('Koolhidrate: 70 g', 'Carbohydrates: 70 g'), info: B('Die grootste deel van die koekie. Dit gee energie.', 'The biggest part of the biscuit. It gives energy.') },
          { id: 'sugar', x: 166, y: 155, name: B('Waarvan suiker: 25 g', 'Of which sugar: 25 g'), info: B('Suiker is ŉ soort koolhidraat. Dit is ongeveer ŉ derde van die koolhidrate.', 'Sugar is a kind of carbohydrate. It is about a third of the carbohydrates.') },
          { id: 'protein', x: 145, y: 187, name: B('Proteïen: 6 g', 'Protein: 6 g'), info: B('Min proteïen. Die koekie is nie ŉ goeie bron daarvan nie.', 'Little protein. The biscuit is not a good source of it.') },
          { id: 'fat', x: 187, y: 219, name: B('Vet: 20 g', 'Fat: 20 g'), info: B('ŉ Vyfde van die koekie is vet.', 'A fifth of the biscuit is fat.') },
          { id: 'salt', x: 136, y: 251, name: B('Sout: 0,8 g', 'Salt: 0.8 g'), info: B('ŉ Klein hoeveelheid, maar sout kan in baie kos opbou.', 'A small amount, but salt can add up in many foods.') },
        ],
      },
    },
    {
      title: B('ŉ Gebalanseerde bord', 'A balanced plate'),
      text: B(
        'ŉ Goeie maaltyd het van elke groep ŉ bietjie: pap of rys vir energie, bone of vleis vir proteïen, groente en vrugte vir vitamiene en minerale, en net ŉ bietjie olie. Drink water.\n\nStel jou ŉ ete voor van witbrood met konfyt en ŉ koeldrank. Dit het baie koolhidrate en suiker, maar byna geen proteïen, vitamiene of minerale nie. Met ŉ eier, ŉ tamatie en ŉ lemoen is dit baie beter.',
        'A good meal has a bit from each group: pap or rice for energy, beans or meat for protein, vegetables and fruit for vitamins and minerals, and just a little oil. Drink water.\n\nImagine a meal of white bread with jam and a cool drink. It has lots of carbohydrates and sugar, but almost no protein, vitamins or minerals. With an egg, a tomato and an orange it is much better.',
      ),
      pic: 'green-salad',
    },
  ],
  asks: [
    k(1, ['Watter groep voedingstowwe gee ons energie?', 'Which group of nutrients gives us energy?'], ['Koolhidrate', 'Carbohydrates'], [['Proteïene', 'Proteins'], ['Vitamiene en water', 'Vitamins and water'], ['Vesel en klippies', 'Fibre and small stones']], ['Brood, pap en rys is ryk aan koolhidrate.', 'Bread, pap and rice are rich in carbohydrates.']),
    k(1, ['Watter kos is ŉ goeie bron van proteïen?', 'Which food is a good source of protein?'], ['Eiers en bone', 'Eggs and beans'], [['Suiker', 'Sugar'], ['Kookolie en margarien', 'Cooking oil and margarine'], ['Water en ys', 'Water and ice']], ['Eiers, vleis, vis en bone het baie proteïen.', 'Eggs, meat, fish and beans have a lot of protein.'], 'egg'),
    k(1, ['Watter voedingstowwe help ons groei en herstel?', 'Which nutrients help us grow and repair?'], ['Proteïene', 'Proteins'], [['Vette', 'Fats'], ['Koolhidrate in suikerkos', 'Carbohydrates in sugary foods'], ['Sout in die kos', 'Salt in the food']], ['Proteïen bou nuwe weefsel.', 'Protein builds new tissue.']),
    k(1, ['In watter kos is daar baie vet?', 'Which food contains a lot of fat?'], ['Kookolie', 'Cooking oil'], [['Rys', 'Rice'], ['Appels en ander vrugte', 'Apples and other fruit'], ['Spinasie en slaai', 'Spinach and lettuce']], ['Olies en botter is feitlik suiwer vet.', 'Oils and butter are almost pure fat.']),
    k(2, ['Watter groep help ons bene en tande sterk te hou en teen siektes te veg?', 'Which group helps keep bones and teeth strong and fight disease?'], ['Vitamiene en minerale', 'Vitamins and minerals'], [['Koolhidrate en plantolies', 'Carbohydrates and plant oils'], ['Vette en suikers', 'Fats and sugars'], ['Sout en peper alleen', 'Salt and pepper only']], ['Vrugte, groente en melk bevat hulle.', 'Fruit, vegetables and milk contain them.']),
    k(2, ['Watter mineraal in melk maak bene hard?', 'Which mineral in milk makes bones hard?'], ['Kalsium', 'Calcium'], [['Yster', 'Iron'], ['Natrium uit tafelsout', 'Sodium from table salt'], ['Koolstof uit steenkool', 'Carbon from coal']], ['Melk is ŉ bron van kalsium.', 'Milk is a source of calcium.'], 'glass-of-milk'),
    k(2, ['Watter een is ŉ goeie bron van koolhidrate?', 'Which is a good source of carbohydrates?'], ['Mielie-meel (pap)', 'Maize meal (pap)'], [['Kookolie', 'Cooking oil'], ['ŉ Stuk gekookte vis', 'A piece of cooked fish'], ['ŉ Glas skoon water', 'A glass of clean water']], ['Pap is gemaak van mielie-meel vol koolhidrate.', 'Pap is made from maize meal full of carbohydrates.']),
    k(2, ['Watter een is NIE ŉ werk van vette en olies nie?', 'Which is NOT a job of fats and oils?'], ['Om bene hard te maak', 'To make bones hard'], [['Om warm te hou', 'To keep warm'], ['Om energie as liggaamsvet te stoor', 'To store energy as body fat'], ['Om senuwees en organe te beskerm', 'To protect nerves and organs']], ['Bene word hard van kalsium, nie van vet nie.', 'Bones are hardened by calcium, not by fat.']),
    k(2, ['Watter lys bevat net proteïenryke kos?', 'Which list has only protein-rich foods?'], ['Eiers, bone en vis', 'Eggs, beans and fish'], [['Rys, suiker en brood', 'Rice, sugar and bread'], ['Olie en botter', 'Oil and butter'], ['Appels, piesangs en pere', 'Apples, bananas and pears']], ['Eiers, bone en vis bou die liggaam.', 'Eggs, beans and fish build the body.']),
    k(2, ['Wat word dikwels by verwerkte kos gevoeg?', 'What is often added to processed food?'], ['Sout, suiker en preserveermiddels', 'Salt, sugar and preservatives'], [['Meer vitamiene in elke happie', 'More vitamins in every bite'], ['Water uit die kraan alleen', 'Tap water only'], ['Minder smaak en kleur as vars kos', 'Less flavour and colour than fresh food']], ['Dit hou die kos langer vars en gee smaak.', 'It keeps food fresh for longer and gives it flavour.']),
    k(3, ['Melk het proteïen, vet en kalsium. Wat wys dit?', 'Milk has protein, fat and calcium. What does this show?'], ['Meeste kos het verskeie voedingstowwe', 'Most foods have several nutrients'], [['Melk is net ŉ koolhidraat, soos brood', 'Milk is only a carbohydrate, like bread'], ['ŉ Kos kan net ooit een voedingstof hê', 'A food can only ever have one nutrient in it'], ['Melk het glad geen water in nie', 'Milk has no water in it at all']], ['Ons noem ŉ kos ŉ bron van die voedingstof wat die meeste daarin is.', 'We call a food a source of the nutrient there is most of in it.'], 'glass-of-milk'),
    k(3, ['Grondboontjies bevat baie proteïen en baie vet. Wat is waar?', 'Peanuts contain a lot of protein and a lot of fat. What is true?'], ['Hulle is ŉ bron van twee voedingstowwe', 'They are a source of two nutrients'], [['Hulle is net ŉ koolhidraat, soos brood of rys', 'They are only a carbohydrate, like bread or rice'], ['Hulle het glad geen voedingstowwe nie', 'They have no nutrients at all'], ['Hulle bevat net vitamiene', 'They contain only vitamins']], ['Baie kos het meer as een groot voedingstof.', 'Many foods have more than one main nutrient.'], 'peanuts'),
    k(3, ['Wat beteken dit dat die eerste bestanddeel op ŉ etiket eerste gelys is?', 'What does it mean that the first ingredient on a label is listed first?'], ['Dit is die grootste deel van die produk', 'It is the biggest part of the product'], [['Dit is die gesondste deel', 'It is the healthiest part'], ['Dit is die duurste deel van die hele produk', 'It is the most expensive part of the product'], ['Dit is die laaste wat bygevoeg is', 'It is the last thing that was added']], ['Bestanddele word van die meeste na die minste gelys.', 'Ingredients are listed from most to least.']),
    k(3, ['ŉ Pakkie lys: suiker, meel, olie, sout. Wat is die kleinste deel?', 'A packet lists: sugar, flour, oil, salt. Which is the smallest part?'], ['Sout', 'Salt'], [['Suiker', 'Sugar'], ['Meel', 'Flour'], ['Olie', 'Oil']], ['Die laaste bestanddeel is die kleinste.', 'The last ingredient is the smallest.']),
    k(3, ['Waarvoor dien ŉ preserveermiddel?', 'What is a preservative for?'], ['Om kos langer vars te hou', 'To keep food fresh for longer'], [['Om kos soeter te maak', 'To make food sweeter'], ['Om kos kleur te gee en lekkerder te laat lyk', 'To give food colour and make it look nicer'], ['Om kos vinniger te laat verteer', 'To make food digest faster']], ['Dit keer dat mikrobes die kos bederf.', 'It stops microbes from spoiling the food.']),
    k(3, ['Watter een is natuurlike, onverwerkte kos?', 'Which one is natural, unprocessed food?'], ['ŉ Vars appel', 'A fresh apple'], [['Ingemaakte vrugte in stroop', 'Canned fruit in syrup'], ['ŉ Koeldrank', 'A cool drink'], ['ŉ Pakkie aartappelskyfies', 'A packet of potato chips']], ['ŉ Appel is soos dit gegroei het.', 'An apple is as it grew.'], 'red-apple'),
    k(4, ['100 g koekie het 70 g koolhidrate, 20 g vet en 6 g proteïen. Watter voedingstof is die grootste deel?', 'In 100 g of biscuit there are 70 g carbohydrates, 20 g fat and 6 g protein. Which nutrient is the biggest part?'], ['Koolhidrate, wat energie gee', 'Carbohydrates, which give energy'], [['Vet, wat spiere bou', 'Fat, which builds muscles'], ['Proteïen, wat energie gee en bene hard maak', 'Protein, which gives energy and hardens bones'], ['Sout, wat die liggaam beskerm', 'Salt, which protects the body']], ['70 g is meer as 20 g of 6 g.', '70 g is more than 20 g or 6 g.']),
    k(4, ['Graan A het 30 g suiker per 100 g. Graan B het 5 g suiker per 100 g. Watter een het die minste suiker?', 'Cereal A has 30 g sugar per 100 g. Cereal B has 5 g sugar per 100 g. Which has the least sugar?'], ['Graan B, want 5 g is minder as 30 g', 'Cereal B, as 5 g is less than 30 g'], [['Graan A, want 30 groter as 5 is', 'Cereal A, as 30 is bigger than 5'], ['Albei dieselfde, want albei is graan', 'Both the same, because both are called cereal'], ['Mens kan nie sê nie, want die twee bokse verskil', 'You cannot tell, because the two boxes are different']], ['Die etiket gee per 100 g sodat ons regverdig kan vergelyk.', 'The label gives per 100 g so we can compare fairly.']),
    k(4, ['Watter twee kosse saam gee proteïen én vitamiene in een maaltyd?', 'Which two foods together give protein and vitamins in one meal?'], ['Bone met spinasie', 'Beans with spinach'], [['Witbrood met konfyt', 'White bread with jam'], ['Skyfies met koeldrank', 'Chips with a cool drink'], ['Pap met suiker', 'Pap with sugar']], ['Bone is proteïenryk en spinasie het vitamiene en minerale.', 'Beans are rich in protein and spinach has vitamins and minerals.']),
    k(4, ['ŉ Kind eet elke dag net witbrood, lekkers en skyfies. Watter groepe kry sy waarskynlik te min van?', 'A child eats only white bread, sweets and chips every day. Which groups is she probably missing?'], ['Proteïene en vitamiene en minerale', 'Proteins and vitamins and minerals'], [['Koolhidrate en vette uit die skyfies en lekkers', 'Carbohydrates and fats from the chips and sweets'], ['Net koolhidrate', 'Only carbohydrates'], ['Geen een nie, want sy eet baie', 'None, because she eats a lot']], ['Haar kos is vol energie, maar het min bouers en beskermers.', 'Her food is full of energy but has few builders and protectors.']),
    k(4, ['Waarom gee ŉ etiket die voedingstowwe per 100 g?', 'Why does a label give the nutrients per 100 g?'], ['Sodat ons kosse regverdig kan vergelyk', 'So we can compare foods fairly'], [['Omdat elkeen 100 g van elke kos per dag moet eet', 'Because everyone must eat 100 g of each food a day'], ['Omdat pakkies 100 g weeg', 'Because packets weigh 100 g'], ['Omdat 100 g die duurste hoeveelheid is', 'Because 100 g is the most expensive amount']], ['Dieselfde hoeveelheid maak vergelyking regverdig.', 'The same amount makes a comparison fair.']),
    k(5, ['ŉ Koekie het 20 g vet per 100 g. Hoeveel vet is in ŉ 50 g koekie?', 'A biscuit has 20 g fat per 100 g. How much fat is in a 50 g biscuit?'], ['10 g, want 50 g is die helfte van 100 g', '10 g, because 50 g is half of 100 g'], [['20 g, want die etiket sê 20 g', '20 g, because the label says 20 g'], ['40 g, want die koekie is 50 g en 20 g × 2 = 40 g', '40 g, because the biscuit is 50 g and 20 g × 2 = 40 g'], ['5 g, want 50 ÷ 10 = 5', '5 g, because 50 ÷ 10 = 5']], ['Die helfte van 20 g is 10 g.', 'Half of 20 g is 10 g.']),
    k(5, ['Bestanddele: suiker, koringmeel, palmolie, sout. Wat kan ons veilig sê?', 'Ingredients: sugar, wheat flour, palm oil, salt. What can we safely say?'], ['Daar is meer suiker as meel in die produk', 'There is more sugar than flour in the product'], [['Daar is meer sout as suiker in die produk', 'There is more salt than sugar in the product'], ['Die produk bevat net suiker en geen ander nie', 'The product contains only sugar and nothing else'], ['Die produk is gesond omdat dit meel bevat', 'The product is healthy because it contains flour']], ['Die eerste bestanddeel is die grootste.', 'The first ingredient is the biggest.']),
    k(5, ['Drankie A het 10 g suiker per 100 ml. ŉ Blikkie is 250 ml. Hoeveel suiker is daarin?', 'Drink A has 10 g sugar per 100 ml. A can holds 250 ml. How much sugar is in the can?'], ['25 g, want 10 g × 2,5 = 25 g', '25 g, because 10 g × 2.5 = 25 g'], [['10 g, want die etiket sê 10 g', '10 g, because the label says 10 g'], ['250 g, want die blikkie is 250 ml', '250 g, because the can is 250 ml'], ['2,5 g, want 10 ÷ 4 = 2,5', '2.5 g, because 10 ÷ 4 = 2.5']], ['Skaal op: 10 g × 2,5 = 25 g, ongeveer ses teelepels.', 'Scale up: 10 g × 2.5 = 25 g, about six teaspoons.']),
  ],
};

// ───────────────── Unit 36: the kinds of ecosystems ─────────────────

const SHORE = `
<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>
<circle cx="352" cy="36" r="20" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<g stroke="#f5c542" stroke-width="3" stroke-linecap="round"><path d="M352 4v8M352 60v8M320 36h8M376 36h8M329 13l6 6M375 13l-6 6"/></g>
<path d="M54 60 q14 -16 28 0 q14 -16 28 0" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/>
<path d="M0 120 L110 126 L200 176 L260 230 L400 250 L400 300 L0 300Z" fill="#9a9aa3" stroke="#333" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M200 300 L232 236 C280 218 340 212 400 210 L400 300Z" fill="#8fd0ee" stroke="#333" stroke-width="2.5"/>
<path d="M240 232 q14 -8 28 0 t28 0 t28 0 t28 0" fill="none" stroke="#fff" stroke-width="3"/>
<g fill="#2a2f66" stroke="#111" stroke-width="2"><ellipse cx="48" cy="168" rx="11" ry="7" transform="rotate(-20 48 168)"/><ellipse cx="66" cy="176" rx="11" ry="7" transform="rotate(10 66 176)"/><ellipse cx="86" cy="170" rx="11" ry="7" transform="rotate(-10 86 170)"/><ellipse cx="58" cy="188" rx="11" ry="7" transform="rotate(25 58 188)"/><ellipse cx="80" cy="190" rx="11" ry="7" transform="rotate(-25 80 190)"/></g>
<g fill="#c9b79c" stroke="#333" stroke-width="2"><path d="M132 176 l12 -14 l12 14z"/><path d="M158 192 l11 -13 l11 13z"/><path d="M120 196 l10 -12 l10 12z"/></g>
<ellipse cx="96" cy="258" rx="54" ry="20" fill="#8fd0ee" stroke="#333" stroke-width="2.5"/>
<path d="M96 258 l14 -26 l8 22 l22 -2 l-18 14 l6 20 l-20 -12 l-20 14 l4 -22 l-20 -10 l24 -4z" fill="#f58a3a" stroke="#333" stroke-width="1.5" stroke-linejoin="round" transform="scale(0.5) translate(96 258)"/>
<circle cx="120" cy="260" r="9" fill="#e8584d" stroke="#333" stroke-width="2"/><g stroke="#e8584d" stroke-width="2"><path d="M114 254v-6M120 252v-8M126 254v-6"/></g>
<ellipse cx="186" cy="226" rx="16" ry="10" fill="#e8584d" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="2" fill="#e8584d"><path d="M172 222 l-10 -10 l8 -2z"/><path d="M200 222 l10 -10 l-8 -2z"/></g>
<g fill="none" stroke="#3e8e41" stroke-width="5" stroke-linecap="round"><path d="M300 290 C290 270 310 260 300 240"/><path d="M322 292 C314 272 332 262 324 244"/><path d="M344 290 C336 272 354 266 346 250"/></g>`;

const U36: Unit = {
  id: 'body-ecosystem-kinds',
  title: B('Ekostelsels van naby: strand, vlei en Karoo', 'Ecosystems up close: shore, wetland and Karoo'),
  blurb: B('Wat leef en wat leef nie in ŉ ekostelsel, en hoe hang dit alles saam?', 'What lives and what does not live in an ecosystem, and how does it all hang together?'),
  pic: 'national-park',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Ecosystems and food webs (kinds of ecosystems: river, mountain, sea, rocky shore, pond, wetland, grassland, forest, desert)' },
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Ecosystems and food webs (living and non-living things depend on each other)' },
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Ecosystems and food webs (studying an area: counting kinds of organisms)' },
  ],
  pages: [
    {
      title: B('Lewend en nie-lewend saam', 'Living and non-living together'),
      text: B(
        'ŉ Ekostelsel is ŉ gebied waar lewende en nie-lewende dinge van mekaar afhang. Daar is ekostelsels van alle groottes: ŉ vrot stomp, ŉ dam, ŉ bos, ŉ woestyn, die see.\n\nLewend: plante, diere, swamme en mikro-organismes. Nie-lewend: sonlig, lug, water, grond en klip, en ook temperatuur.\n\nElkeen hang van die ander af: plante het sonlig, water en grond nodig, diere het plante, lug en water nodig, en dooie dinge word deur ontbinders in grond verander wat plante weer kan gebruik.',
        'An ecosystem is an area where living and non-living things depend on one another. Ecosystems come in all sizes: a rotting log, a dam, a forest, a desert, the sea.\n\nLiving: plants, animals, fungi and micro-organisms. Non-living: sunlight, air, water, soil and rock, and also temperature.\n\nEach depends on the others: plants need sunlight, water and soil, animals need plants, air and water, and dead things are turned into soil by decomposers so that plants can use them again.',
      ),
      pic: 'national-park',
    },
    {
      title: B('Verskillende ekostelsels', 'Different ecosystems'),
      text: B(
        'Ekostelsels is onder meer riviere, berge, die see, rotsstrande, damme, vleilande, grasvelde, woude en woestyne.\n\nRotsstrand: die getye maak dit teen hoogwater nat en teen laagwater droog. Mossels, klipkleefsnaakse (limpets), seesterre en seewier moet beide kan oorleef.\n\nVlei: riete, paddas, reiers en insekte. Dit filter water en berg dit soos ŉ spons.\n\nKaroo: droog en warm. Vetplante, skilpaaie, springbokke en meerkatte.\n\nWoud: koel en vogtig, soos die Knysna-woud met geelhoutbome en loeries.',
        'Ecosystems include rivers, mountains, the sea, rocky shores, ponds, wetlands, grasslands, forests and deserts.\n\nRocky shore: the tides make it wet at high tide and dry at low tide. Mussels, limpets, starfish and seaweed must be able to survive both.\n\nWetland: reeds, frogs, herons and insects. It filters water and stores it like a sponge.\n\nKaroo: dry and hot. Succulents, tortoises, springbok and meerkats.\n\nForest: cool and moist, like the Knysna forest with yellowwood trees and louries.',
      ),
      pic: 'crab',
    },
    {
      title: B('ŉ Gebied bestudeer', 'Studying an area'),
      text: B(
        'Om ŉ ekostelsel te bestudeer, kies ons ŉ klein gebied, soos ŉ vierkant van 5 m × 5 m op die skoolterrein. Ons tel hoeveel soorte plante en diere ons vind, ons meet die temperatuur en kyk na die grond en die skadu. Dit is ŉ monster van die hele gebied.\n\nŉ Voorbeeld uit so ŉ opname: gras 40, klawer 12, madeliefies 6, miere 25, slakke 4, erdwurms 9. Dit is ses soorte. Maar die gebied met die meeste soorte, nie met die meeste individue nie, het die grootste biodiversiteit.',
        'To study an ecosystem we choose a small area, such as a 5 m × 5 m square on the school grounds. We count how many kinds of plants and animals we find, measure the temperature and look at the soil and the shade. This is a sample of the whole area.\n\nAn example from such a survey: grass 40, clover 12, daisies 6, ants 25, snails 4, earthworms 9. That is six kinds. But the area with the most kinds, not the most individuals, has the greatest biodiversity.',
      ),
      pic: 'magnifying-glass-tilted-right',
      fun: B('ŉ Enkele handvol vrugbare grond kan meer lewende organismes bevat as daar mense op Aarde is.', 'A single handful of fertile soil can hold more living organisms than there are people on Earth.'),
    },
    {
      title: B('Die rotsstrand', 'The rocky shore'),
      text: B(
        'Dit is ŉ rotsstrand by laagwater. Tik op die kolletjies. By elk: is dit lewend of nie-lewend, en wat doen dit in die ekostelsel?',
        'This is a rocky shore at low tide. Tap the dots. For each one: is it living or non-living, and what does it do in the ecosystem?',
      ),
      diagram: {
        svg: SHORE,
        parts: [
          { id: 'sun', x: 352, y: 36, name: B('Sonlig', 'Sunlight'), info: B('Nie-lewend. Dit gee die energie vir die alge en die seewier.', 'Non-living. It gives the energy for the algae and the seaweed.') },
          { id: 'gull', x: 82, y: 58, name: B('Seemeeu', 'Seagull'), info: B('Lewend, ŉ verbruiker. Dit eet krappe, visse en ander diertjies.', 'Living, a consumer. It eats crabs, fish and other small animals.') },
          { id: 'mussels', x: 66, y: 178, name: B('Mossels', 'Mussels'), info: B('Lewend. Hulle sit vas en filter klein plante uit die seewater. Hulle moet getye oorleef.', 'Living. They stay fixed and filter tiny plants from the sea water. They must survive the tides.') },
          { id: 'limpets', x: 144, y: 182, name: B('Klipkleefsnaakse', 'Limpets'), info: B('Lewend, plantvreters. Hulle skraap alge van die rots af en druk teen die rots vas as die tyd droog is.', 'Living, plant-eaters. They scrape algae off the rock and clamp tight when it is dry.') },
          { id: 'pool', x: 96, y: 258, name: B('Rotspoel', 'Rock pool'), info: B('Water bly agter by laagwater. Die seester en ander diere kan daar bly lewe.', 'Water stays behind at low tide. The starfish and other animals can keep living there.') },
          { id: 'crab', x: 186, y: 226, name: B('Krap', 'Crab'), info: B('Lewend, ŉ verbruiker. Eet dooie diere en klein lewende diere.', 'Living, a consumer. It eats dead animals and small living ones.') },
          { id: 'weed', x: 322, y: 266, name: B('Seewier', 'Seaweed'), info: B('Lewend, ŉ produsent. Dit maak kos met sonlig, soos landplante.', 'Living, a producer. It makes food using sunlight, like land plants.') },
          { id: 'rock', x: 30, y: 250, name: B('Rots', 'Rock'), info: B('Nie-lewend. Dit is die “huis” waaraan baie diere vasklou.', 'Non-living. It is the “home” that many animals cling to.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Wat is ŉ ekostelsel?', 'What is an ecosystem?'], ['Lewende en nie-lewende dinge wat van mekaar afhang', 'Living and non-living things that depend on each other'], [['Net die groot wilde diere wat in ŉ nasionale park woon', 'Only the large wild animals living in a big national park'], ['ŉ Groep plante van een soort wat in rye saam groei', 'A group of plants of one kind growing together in neat rows'], ['Die huisie waar een enkele dier woon en slaap', 'The small home where one single animal lives and sleeps']], ['Beide lewende en nie-lewende dele tel.', 'Both living and non-living parts count.']),
    k(1, ['Watter een is nie-lewend in ŉ ekostelsel?', 'Which one is non-living in an ecosystem?'], ['Sonlig', 'Sunlight'], [['Mos op ŉ klip', 'Moss on a stone'], ['ŉ Kewer op ŉ blaar', 'A beetle on a leaf'], ['ŉ Boom langs die rivier', 'A tree beside the river']], ['Sonlig is energie, nie ŉ lewende ding nie.', 'Sunlight is energy, not a living thing.']),
    k(1, ['Watter een is ŉ voorbeeld van ŉ ekostelsel?', 'Which one is an example of an ecosystem?'], ['ŉ Vlei', 'A wetland'], [['ŉ Enkele boom op ŉ plaas', 'A single tree on a farm'], ['ŉ Hand vol klein klippies', 'A handful of small pebbles'], ['ŉ Leë blik wat weggegooi is', 'An empty tin that was thrown away']], ['Plante, diere en water saam vorm ŉ ekostelsel.', 'Plants, animals and water together form an ecosystem.']),
    k(1, ['Wat is ŉ produsent?', 'What is a producer?'], ['ŉ Plant wat self kos maak', 'A plant that makes its own food'], [['ŉ Dier wat net plante eet en niks anders', 'An animal that only eats plants and nothing else'], ['ŉ Mikrobe wat dooie dinge afbreek en gebruik', 'A microbe that breaks down and uses dead things'], ['ŉ Jagter wat ander diere vang en vreet', 'A hunter that catches and eats other animals']], ['Plante maak kos met sonlig.', 'Plants make food using sunlight.']),
    k(2, ['Wat doen ontbinders in ŉ ekostelsel?', 'What do decomposers do in an ecosystem?'], ['Hulle breek dooie dinge af en voed die grond', 'They break down dead things and feed the soil'], [['Hulle maak kos met sonlig en water in die blare', 'They make food with sunlight and water in their leaves'], ['Hulle jag ander diere en vreet hulle op', 'They hunt other animals and eat them up'], ['Hulle bring reën en wind na die plante', 'They bring rain and wind to the plants']], ['Sonder ontbinders sou dooie goed opgehoop het.', 'Without decomposers dead matter would pile up.'], 'mushroom'),
    k(2, ['Wat is die verskil tussen ŉ habitat en ŉ ekostelsel?', 'What is the difference between a habitat and an ecosystem?'], ['ŉ Habitat is waar een soort leef; ŉ ekostelsel is alles saam', 'A habitat is where one kind lives; an ecosystem is everything together'], [['Hulle is presies dieselfde ding, net met verskillende name', 'They are exactly the same thing, only with different names'], ['ŉ Habitat is altyd veel groter as ŉ hele ekostelsel', 'A habitat is always much bigger than a whole ecosystem'], ['ŉ Ekostelsel het net plante en ŉ habitat het net diere daarin', 'An ecosystem has only plants in it, and a habitat has only animals in it']], ['Die rietbos is ŉ habitat vir paddas; die vlei is die ekostelsel.', 'The reed bed is a habitat for frogs; the wetland is the ecosystem.']),
    k(2, ['Wat het plante van die nie-lewende dele van ŉ ekostelsel nodig?', 'What do plants need from the non-living parts of an ecosystem?'], ['Sonlig, water en grond', 'Sunlight, water and soil'], [['Warm klippe en wind in die nag', 'Warm stones and wind in the night'], ['Net die geluide van diere om hulle', 'Only the sounds of the animals around them'], ['Papier en plastiek van mense', 'Paper and plastic left by people']], ['Sonlig, water en grond (en lug) hou plante aan die lewe.', 'Sunlight, water and soil (and air) keep plants alive.']),
    k(2, ['Waar kan jy mossels en seesterre vind?', 'Where can you find mussels and starfish?'], ['Op ŉ rotsstrand', 'On a rocky shore'], [['In die droë Karoo-vlakte', 'On the dry Karoo plains'], ['In ŉ koel bos in die berge', 'In a cool forest in the mountains'], ['In ŉ woestyn sonder water', 'In a desert with no water']], ['Mossels en seesterre leef in en by die see.', 'Mussels and starfish live in and by the sea.']),
    k(2, ['Wat is waar van ŉ vlei?', 'What is true of a wetland?'], ['Dit filter water en bêre dit soos ŉ spons', 'It filters water and stores it like a sponge'], [['Dit is altyd baie droog en stowwerig, soos ŉ woestyn', 'It is always very dry and dusty, like a desert'], ['Dit het geen plante of diere nie', 'It has no plants or animals at all'], ['Dit kom net aan die kus voor', 'It is found only along the coast']], ['Vleilande help om ons water skoon te hou.', 'Wetlands help to keep our water clean.']),
    k(2, ['Watter dier op ŉ rotsstrand skraap alge van die rotse af?', 'Which animal on a rocky shore scrapes algae off the rocks?'], ['ŉ Klipkleefsnaak (limpet)', 'A limpet'], [['ŉ Seemeeu wat hoog bo die see vlieg', 'A seagull that flies high above the sea'], ['ŉ Krap wat tussen die klippe wegkruip', 'A crab that hides between the stones'], ['ŉ Seester in ŉ rotspoel', 'A starfish in a rock pool']], ['Die klipkleefsnaak is ŉ plantvreter wat alge eet.', 'The limpet is a plant-eater that eats algae.']),
    k(3, ['Waarom moet ŉ mossel op ŉ rotsstrand teen hoogwater én laagwater kan oorleef?', 'Why must a mussel on a rocky shore survive both high tide and low tide?'], ['Die getye maak die strand afwisselend nat en droog', 'The tides make the shore wet and dry in turn'], [['Mossels het die koue see en die warm son albei nodig om te groei', 'Mussels need both the cold sea and the warm sun to grow'], ['Mossels kan net in droë grond groei', 'Mussels can grow only in dry soil'], ['Seewater verdwyn nooit van die strand af nie', 'Sea water never leaves the shore']], ['Die getye verander die toestande twee keer per dag.', 'The tides change the conditions twice a day.'], 'crab'),
    k(3, ['Waarom is ŉ Karoo-skilpad goed aangepas by sy ekostelsel?', 'Why is a Karoo tortoise well suited to its ecosystem?'], ['Dit kan lank sonder water klaarkom en eet droë plante', 'It can last long without water and eats dry plants'], [['Dit swem elke dag in diep riviere om visse en paddas te vang', 'It swims in deep rivers every day to catch fish and frogs'], ['Dit hou van koue sneeu en ys', 'It likes cold snow and ice'], ['Dit eet net vis uit die see', 'It eats only fish from the sea']], ['Die Karoo is droog, so water spaar is belangrik.', 'The Karoo is dry, so saving water is important.'], 'turtle'),
    k(3, ['In ŉ 5 m × 5 m opname is daar gras 40, klawer 12, miere 25, slakke 4. Hoeveel soorte lewende dinge is daar?', 'In a 5 m × 5 m survey there are grass 40, clover 12, ants 25, snails 4. How many kinds of living things are there?'], ['Vier', 'Four'], [['Een en tagtig', 'Eighty-one'], ['Twee', 'Two'], ['Honderd', 'One hundred']], ['Tel die soorte, nie die individue nie: 4.', 'Count the kinds, not the individuals: 4.']),
    k(3, ['Waarom word ŉ klein vierkant ondersoek in plaas van die hele veld?', 'Why is a small square studied instead of the whole field?'], ['Dit is ŉ monster wat wys hoe die hele gebied lyk', 'It is a sample that shows what the whole area is like'], [['Die res van die veld het geen lewe nie, so daar is niks om te tel nie', 'The rest of the field has no life, so there is nothing to count'], ['ŉ Vierkant maak plante vinniger groei', 'A square makes plants grow faster'], ['Dit is die enigste plek waar diere woon', 'It is the only place where animals live']], ['Ons kan nie elke plant tel nie; ŉ monster is genoeg.', 'We cannot count every plant; a sample is enough.']),
    k(3, ['Watter een is ŉ produsent op ŉ rotsstrand?', 'Which one is a producer on a rocky shore?'], ['Seewier', 'Seaweed'], [['ŉ Seemeeu', 'A seagull'], ['ŉ Krap', 'A crab'], ['ŉ Klipkleefsnaak', 'A limpet']], ['Seewier maak kos met sonlig.', 'Seaweed makes food using sunlight.']),
    k(3, ['Watter stelling oor ŉ woud is waar?', 'Which statement about a forest is true?'], ['Dit is koel en vogtig, met baie skaduwee', 'It is cool and moist, with plenty of shade'], [['Dit is droog en die son brand daar die hele dag neer', 'It is dry and the sun always burns down there all day'], ['Dit het geen bome nie', 'It has no trees at all'], ['Dit is net sand en klippe', 'It is just sand and stones']], ['Die bome gee skaduwee en hou die lug vogtig.', 'The trees give shade and keep the air moist.']),
    k(4, ['Opname A: 40 grasplante van 2 soorte. Opname B: 15 plante van 6 soorte. Watter een het die meeste biodiversiteit?', 'Survey A: 40 grass plants of 2 kinds. Survey B: 15 plants of 6 kinds. Which has the most biodiversity?'], ['Opname B, want dit het meer soorte', 'Survey B, because it has more kinds'], [['Opname A, want dit het meer plante', 'Survey A, because it has more plants'], ['Albei ewe veel, want albei het plante', 'Both the same, because both have plants'], ['Geen een nie, want gras is te klein', 'Neither, because grass is too small']], ['Biodiversiteit tel soorte, nie getalle nie.', 'Biodiversity counts kinds, not numbers.']),
    k(4, ['Die vlei word drooggemaak vir ŉ pad. Watter gevolg is die waarskynlikste?', 'A wetland is drained to build a road. Which result is most likely?'], ['Paddas en reiers verloor hul huis en skoon water', 'Frogs and herons lose their home and clean water'], [['Daar sal meer paddas en reiers kom woon en broei', 'More frogs and herons will come to live there and breed'], ['Die water sal skoner as ooit raak', 'The water will become cleaner than ever'], ['Niks sal verander nie', 'Nothing will change at all']], ['ŉ Vlei is ŉ habitat en ŉ waterfilter.', 'A wetland is a habitat and a water filter.']),
    k(4, ['ŉ Droogte tref die Karoo. Watter nie-lewende verandering beïnvloed eers die lewende dinge?', 'A drought hits the Karoo. Which non-living change affects the living things first?'], ['Min water, so plante groei swak en plantvreters het minder kos', 'Little water, so plants grow poorly and plant-eaters have less food'], [['Die son verdwyn uit die lug, so elke dier word koud en kan nie jag nie', 'The Sun disappears from the sky, so every animal gets cold and cannot hunt'], ['Die rotse smelt, so alles word nat', 'The rocks melt, so everything gets wet'], ['Die lug verdwyn, so diere kan nie asemhaal nie', 'The air disappears, so animals cannot breathe']], ['Water is ŉ sleutel nie-lewende deel.', 'Water is a key non-living part.']),
    k(4, ['Watter ekostelsel het getye as ŉ belangrike nie-lewende faktor?', 'Which ecosystem has tides as an important non-living factor?'], ['ŉ Rotsstrand', 'A rocky shore'], [['ŉ Berg-woud', 'A mountain forest'], ['ŉ Droë woestyn', 'A dry desert'], ['ŉ Grasveld op ŉ plato', 'A grassland on a plateau']], ['Getye kom net by die see voor.', 'Tides occur only at the sea.']),
    k(4, ['Waarom hang die plante en diere in ŉ dam van die sonlig af, al is sonlig nie-lewend?', 'Why do the plants and animals in a dam depend on sunlight, even though sunlight is non-living?'], ['Alge en plante gebruik dit om die kos te maak wat diere eet', 'Algae and plants use it to make the food animals eat'], [['Diere kan net slaap as die son die hele dag op die water skyn', 'Animals can only sleep when the Sun shines on the water'], ['Sonlig maak die water soet', 'Sunlight makes the water sweet'], ['Dit is nie waar nie; die dam het geen sonlig nodig nie', 'It is not true; the dam needs no sunlight']], ['Die energie van die son gaan deur die hele ekostelsel.', 'The Sun’s energy goes through the whole ecosystem.']),
    k(5, ['ŉ Rotspoel se water raak baie warm in die middag en die water verdamp. Wat sal waarskynlik met die seester en die klein plante gebeur?', 'The water of a rock pool gets very hot in the afternoon and evaporates. What will probably happen to the starfish and the small plants?'], ['Sommige sterf as die poel heeltemal uitdroog', 'Some die if the pool dries out completely'], [['Hulle word groter en gesonder in die warm water', 'They become bigger and healthier in the warm water'], ['Hulle verander in klein klippies', 'They turn into little stones'], ['Hulle loop weg na die land', 'They walk away onto the land']], ['Nie-lewende toestande soos hitte bepaal wat kan leef.', 'Non-living conditions such as heat decide what can live.']),
    k(5, ['Twee ekostelsels het dieselfde plante en diere, maar ŉ ekostelsel kry baie meer reën. Wat kan jy verwag?', 'Two ecosystems have the same plants and animals, but one gets much more rain. What can you expect?'], ['Meer plante, dus kos vir meer diere', 'More plants, so food for more animals'], [['Minder plante, want te veel reën is skadelik vir hulle', 'Fewer plants, because too much rain is harmful to them'], ['Geen verskil nie, want water maak nie saak nie', 'No difference, because water does not matter'], ['Meer rots en minder grond', 'More rock and less soil']], ['Water laat plante groei, en diere hang van plante af.', 'Water makes plants grow, and animals depend on plants.']),
    k(5, ['ŉ Leerder wil weet of ŉ plek op die skoolterrein ŉ gesonde ekostelsel is. Wat is die beste ding om te tel en te meet?', 'A learner wants to know whether a place on the school grounds is a healthy ecosystem. What is best to count and measure?'], ['Soorte plante en diere, plus temperatuur en grond', 'Kinds of plants and animals, plus temperature and soil'], [['Net die aantal mense wat soggens verbyloop', 'Only the number of people who walk past in the morning'], ['Net die grootte van die skool', 'Only the size of the school'], ['Die kleur van die lug', 'The colour of the sky']], ['ŉ Gesonde ekostelsel het baie soorte en goeie toestande.', 'A healthy ecosystem has many kinds and good conditions.']),
  ],
};

// ───────────────── Unit 37: reading food webs ─────────────────

const ARROW = (x1: number, y1: number, x2: number, y2: number, r = 25): string => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const sx = x1 + ux * r;
  const sy = y1 + uy * r;
  const ex = x2 - ux * r;
  const ey = y2 - uy * r;
  const hx = ex - ux * 11;
  const hy = ey - uy * 11;
  const px = -uy * 5;
  const py = ux * 5;
  const f = (n: number) => n.toFixed(1);
  return `<path d="M${f(sx)} ${f(sy)} L${f(hx)} ${f(hy)}" stroke="#333" stroke-width="2.5"/><polygon points="${f(ex)},${f(ey)} ${f(hx + px)},${f(hy + py)} ${f(hx - px)},${f(hy - py)}" fill="#333"/>`;
};
const NODE = (x: number, y: number, fill: string): string => `<circle cx="${x}" cy="${y}" r="23" fill="${fill}" stroke="#333" stroke-width="2.5"/>`;

const WEB = `
<rect x="0" y="0" width="400" height="300" fill="#f3f8ec"/>
${ARROW(90, 244, 60, 160)}${ARROW(90, 244, 170, 160)}${ARROW(260, 244, 170, 160)}${ARROW(260, 244, 320, 160)}${ARROW(170, 160, 110, 66)}${ARROW(60, 160, 110, 66)}${ARROW(60, 160, 240, 66)}${ARROW(170, 160, 240, 66)}
${NODE(90, 244, '#8fd16f')}${NODE(260, 244, '#8fd16f')}
${NODE(60, 160, '#f5b86a')}${NODE(170, 160, '#f5b86a')}${NODE(320, 160, '#f5b86a')}
${NODE(110, 66, '#e8584d')}${NODE(240, 66, '#e8584d')}
<ellipse cx="350" cy="258" rx="34" ry="20" fill="#b58b5e" stroke="#333" stroke-width="2.5" stroke-dasharray="6 4"/>`;

const U37: Unit = {
  id: 'body-food-webs-practice',
  title: B('Voedselwebbe lees en bou', 'Reading and building food webs'),
  blurb: B('Karoo-diere in ŉ web: volg die pyle en voorspel wat gebeur as een verdwyn.', 'Karoo animals in a web: follow the arrows and predict what happens if one disappears.'),
  pic: 'fox',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Ecosystems and food webs (a food web joins food chains)' },
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Ecosystems and food webs (producers, consumers and decomposers)' },
    { grade: 6, term: 1, subject: NST, topic: 'Life and Living: Ecosystems and food webs (healthy ecosystems need biodiversity)' },
  ],
  pages: [
    {
      title: B('Van kettings tot web', 'From chains to a web'),
      text: B(
        'ŉ Voedselketting wys een roete van energie. In die natuur eet die meeste diere meer as een soort kos, en word hulle deur meer as een jagter geëet. Wanneer ons al die kettings saam teken, kry ons ŉ voedselweb.\n\nIn die Karoo eet die springbok gras én Karoo-bossies. Die haas eet gras. Die skilpad eet Karoo-bossies. Die rooikat (karakal) jag springbokke en hase, en die jakkals jag ook hase en springbokke. ŉ Web wys hoe die lewe in die ekostelsel verbind is.',
        'A food chain shows one route of energy. In nature most animals eat more than one kind of food, and are eaten by more than one hunter. When we draw all the chains together we get a food web.\n\nIn the Karoo the springbok eats grass and Karoo bushes. The hare eats grass. The tortoise eats Karoo bushes. The caracal hunts springbok and hares, and the jackal also hunts hares and springbok. A web shows how life in the ecosystem is connected.',
      ),
      pic: 'rabbit-face',
    },
    {
      title: B('Hoe jy ŉ web lees', 'How to read a web'),
      text: B(
        'Elke pyl wys van die kos na die eter. Produsente (plante) het geen pyl wat na hulle wys nie. Verbruikers het ten minste een pyl wat na hulle wys. Plantvreters het pyle van plante; vleisvreters het pyle van ander diere.\n\nOm die kettings in ŉ web te vind, volg jy die pyle van ŉ plant tot by ŉ dier waaruit geen pyl meer gaan nie. Elke roete is ŉ ketting.\n\nOntbinders (swamme en bakterieë) is ook deel van die web: hulle breek alle dooie plante en diere af en gee die voedingstowwe aan die grond terug.',
        'Each arrow points from the food to the eater. Producers (plants) have no arrow pointing to them. Consumers have at least one arrow pointing to them. Plant-eaters have arrows from plants; meat-eaters have arrows from other animals.\n\nTo find the chains in a web, follow the arrows from a plant to an animal with no arrows leaving it. Each route is a chain.\n\nDecomposers (fungi and bacteria) are also part of the web: they break down all dead plants and animals and return the nutrients to the soil.',
      ),
      pic: 'mushroom',
    },
    {
      title: B('Wat as een verdwyn?', 'What if one disappears?'),
      text: B(
        'In ŉ web is daar altyd ŉ ander roete. As die hase verdwyn, het die rooikat en die jakkals nog springbokke om te jag. Dit lyk veilig, maar nou word meer springbokke gejag, en hul getalle daal. Die gras kry weer meer ruimte.\n\nAs die gras verdwyn, het die hase geen kos nie, en die springbok moet net van Karoo-bossies leef. As daar baie soorte is, kan diere na ander kos oorskakel. Dis hoekom ŉ web met baie soorte (hoë biodiversiteit) sterker is as ŉ web met net ŉ paar soorte.',
        'In a web there is always another route. If the hares disappear, the caracal and the jackal still have springbok to hunt. That looks safe, but now more springbok are hunted, and their numbers fall. The grass gets more room again.\n\nIf the grass disappears, the hares have no food and the springbok have to live on Karoo bushes alone. If there are many kinds, animals can switch to other food. That is why a web with many kinds (high biodiversity) is stronger than a web with only a few kinds.',
      ),
      pic: 'fox',
      fun: B('Wanneer wolwe in Yellowstone teruggebring is, het die hele ekostelsel verander: die takbokke (elk) het minder gevreet, die bome het teruggekom en riviere se walle het herstel.', 'When wolves were brought back to Yellowstone, the whole ecosystem changed: elk grazed less, trees came back and river banks recovered.'),
    },
    {
      title: B('Die Karoo-web', 'The Karoo web'),
      text: B(
        'Groen sirkels is plante (onder), oranje is plantvreters (middel), rooi is vleisvreters (bo) en die bruin gestippelde vorm is die ontbinders. Pyle wys van kos na eter. Tik op die kolletjies.',
        'Green circles are plants (bottom), orange are plant-eaters (middle), red are meat-eaters (top) and the brown dotted shape is the decomposers. Arrows go from food to eater. Tap the dots.',
      ),
      diagram: {
        svg: WEB,
        parts: [
          { id: 'grass', x: 90, y: 244, name: B('Gras', 'Grass'), info: B('Produsent. Die haas en die springbok eet dit.', 'Producer. The hare and the springbok eat it.') },
          { id: 'bush', x: 260, y: 244, name: B('Karoo-bossie', 'Karoo bush'), info: B('Produsent. Die springbok en die skilpad eet dit.', 'Producer. The springbok and the tortoise eat it.') },
          { id: 'hare', x: 60, y: 160, name: B('Haas', 'Hare'), info: B('Plantvreter (eet gras). Die rooikat en die jakkals jag hom.', 'Plant-eater (eats grass). The caracal and the jackal hunt it.') },
          { id: 'springbok', x: 170, y: 160, name: B('Springbok', 'Springbok'), info: B('Plantvreter (gras en Karoo-bossies). Die rooikat en die jakkals jag veral die kleintjies.', 'Plant-eater (grass and Karoo bushes). The caracal and the jackal hunt especially the young.') },
          { id: 'tortoise', x: 320, y: 160, name: B('Skilpad', 'Tortoise'), info: B('Plantvreter (Karoo-bossies). In hierdie web het dit geen jagters nie.', 'Plant-eater (Karoo bushes). In this web it has no hunters.') },
          { id: 'caracal', x: 110, y: 66, name: B('Rooikat (karakal)', 'Caracal'), info: B('Vleisvreter. Eet hase en springbokke.', 'Carnivore. Eats hares and springbok.') },
          { id: 'jackal', x: 240, y: 66, name: B('Jakkals', 'Jackal'), info: B('Eet hase en springbokke.', 'Eats hares and springbok.') },
          { id: 'decomp', x: 350, y: 258, name: B('Ontbinders', 'Decomposers'), info: B('Swamme en bakterieë wat alle dooie plante en diere afbreek en die voedingstowwe aan die grond terugbesorg.', 'Fungi and bacteria that break down all dead plants and animals and return the nutrients to the soil.') },
        ],
      },
    },
  ],
  asks: [
    k(1, ['Wat is ŉ voedselweb?', 'What is a food web?'], ['Baie voedselkettings wat aanmekaar verbind is', 'Many food chains joined together'], [['ŉ Groot spinnekopweb wat tussen die bome hang', 'A big spider’s web hanging between the trees'], ['Die plek waar al die diere gaan slaap', 'The place where all the animals go to sleep'], ['ŉ Lys van die grootste diere in die Karoo', 'A list of the largest animals in the Karoo']], ['Een ketting is net een roete; ŉ web wys almal.', 'One chain is only one route; a web shows them all.']),
    k(1, ['Wat wys elke pyl in ŉ voedselweb?', 'What does each arrow in a food web show?'], ['Van die kos na die eter', 'From the food to the eater'], [['Van die eter na die kos wat dit eet', 'From the eater to the food it eats'], ['Van die kleinste na die grootste dier', 'From the smallest to the biggest animal'], ['Van die oudste na die jongste dier', 'From the oldest to the youngest animal']], ['Die pyl volg die energie.', 'The arrow follows the energy.']),
    k(1, ['Wat is die produsente in die Karoo-web?', 'What are the producers in the Karoo web?'], ['Gras en Karoo-bossies', 'Grass and Karoo bushes'], [['Die haas en die springbok', 'The hare and the springbok'], ['Die rooikat en die jakkals', 'The caracal and the jackal'], ['Swamme en bakterieë', 'Fungi and bacteria']], ['Net plante maak self kos.', 'Only plants make their own food.']),
    k(1, ['Wat is ontbinders?', 'What are decomposers?'], ['Swamme en bakterieë wat dooie dinge afbreek', 'Fungi and bacteria that break down dead things'], [['Diere wat al die ander diere jag en vreet', 'Animals that hunt and eat all the other animals'], ['Plante wat in die water groei en mooi blomme maak', 'Plants that grow and flower in the water'], ['Diere wat net plante en niks anders eet', 'Animals that eat only plants and nothing else']], ['Hulle gee voedingstowwe aan die grond terug.', 'They return nutrients to the soil.'], 'mushroom'),
    k(2, ['In die Karoo-web, wat eet die springbok?', 'In the Karoo web, what does the springbok eat?'], ['Gras en Karoo-bossies', 'Grass and Karoo bushes'], [['Hase en skilpaaie', 'Hares and tortoises'], ['Jakkalse en rooikatte', 'Jackals and caracals'], ['Net gras en niks anders', 'Only grass and nothing else']], ['Die springbok is ŉ plantvreter met twee bronne.', 'The springbok is a plant-eater with two sources.']),
    k(2, ['Watter diere in die Karoo-web is plantvreters?', 'Which animals in the Karoo web are plant-eaters?'], ['Haas, springbok en skilpad', 'Hare, springbok and tortoise'], [['Rooikat en jakkals', 'Caracal and jackal'], ['Springbok, rooikat en jakkals', 'Springbok, caracal and jackal'], ['Haas en jakkals', 'Hare and jackal']], ['Hulle eet plante.', 'They eat plants.']),
    k(2, ['Watter dier eet hase in die web?', 'Which animals eat hares in the web?'], ['Die rooikat en die jakkals', 'The caracal and the jackal'], [['Net die springbok en die skilpad', 'Only the springbok and the tortoise'], ['Die skilpad en die gras', 'The tortoise and the grass'], ['Net die Karoo-bossie', 'Only the Karoo bush']], ['Albei vleisvreters jag hase.', 'Both meat-eaters hunt hares.']),
    k(2, ['Wat is die rooikat in die Karoo-web?', 'What is the caracal in the Karoo web?'], ['ŉ Vleisvreter', 'A carnivore'], [['ŉ Plantvreter van gras', 'A plant-eater of grass'], ['ŉ Produsent van kos', 'A producer of food'], ['ŉ Ontbinder van dooie plante', 'A decomposer of dead plants']], ['Dit eet ander diere.', 'It eats other animals.']),
    k(2, ['Watter dier in die web het geen jagters nie?', 'Which animal in the web has no hunters?'], ['Die skilpad', 'The tortoise'], [['Die haas', 'The hare'], ['Die springbok', 'The springbok'], ['Die gras', 'The grass']], ['Geen pyl gaan van die skilpad na ŉ ander dier nie.', 'No arrow goes from the tortoise to another animal.'], 'turtle'),
    k(2, ['Wat gebeur met dooie plante en diere in ŉ web?', 'What happens to dead plants and animals in a web?'], ['Ontbinders breek hulle af en voed die grond', 'Decomposers break them down and feed the soil'], [['Hulle bly vir ewig en altyd onveranderd op die grond', 'They stay on the ground unchanged for ever and ever'], ['Hulle verdamp in die lug en verdwyn', 'They evaporate into the air and vanish'], ['Hulle word deur die son in sand verander', 'They are turned into sand by the Sun']], ['Ontbinders sluit die siklus van voedingstowwe.', 'Decomposers close the cycle of nutrients.']),
    k(3, ['Hoeveel kettings in die Karoo-web begin by gras en eindig by ŉ rooikat of jakkals?', 'How many chains in the Karoo web start at the grass and end with a caracal or a jackal?'], ['Vier', 'Four'], [['Een', 'One'], ['Twee', 'Two'], ['Agt', 'Eight']], ['gras→haas→rooikat, gras→haas→jakkals, gras→springbok→rooikat, gras→springbok→jakkals.', 'grass→hare→caracal, grass→hare→jackal, grass→springbok→caracal, grass→springbok→jackal.']),
    k(3, ['Waarom is die springbok ŉ plantvreter met twee kosbronne ŉ voordeel?', 'Why is it an advantage for the springbok to have two food sources?'], ['As een plant skaars is, eet dit meer van die ander', 'If one plant is scarce, it eats more of the other'], [['Dit kan dan ook hase eet', 'It can then also eat hares'], ['Dit laat die springbok baie groot en baie sterk groei', 'It makes the springbok grow very big and very strong'], ['Dit beteken dat dit nooit water hoef te drink nie', 'It means that it never has to drink water']], ['Meer kosbronne beteken meer sekuriteit.', 'More food sources mean more security.']),
    k(3, ['Wat is ŉ ketting in die web wat die skilpad insluit?', 'Which chain in the web includes the tortoise?'], ['Karoo-bossie → skilpad', 'Karoo bush → tortoise'], [['Skilpad → Karoo-bossie', 'Tortoise → Karoo bush'], ['Gras → skilpad', 'Grass → tortoise'], ['Skilpad → rooikat', 'Tortoise → caracal']], ['Die skilpad eet Karoo-bossies en word nie geëet nie.', 'The tortoise eats Karoo bushes and is not eaten.']),
    k(3, ['Watter dier in die Karoo-web eet iets en word self ook geëet?', 'Which animal in the Karoo web eats something and is also eaten itself?'], ['Die haas: dit eet gras en word deur die rooikat gejag', 'The hare: it eats grass and is hunted by the caracal'], [['Die skilpad: dit eet Karoo-bossies en word deur die jakkals gejag', 'The tortoise: it eats Karoo bushes and is hunted by the jackal'], ['Die rooikat: dit eet hase en word deur die jakkals gejag', 'The caracal: it eats hares and is hunted by the jackal'], ['Die gras: dit eet sonlig en word deur die rooikat gejag', 'The grass: it eats sunlight and is hunted by the caracal']], ['Die haas is ŉ middelste skakel: hy eet plante en word self geëet.', 'The hare is a middle link: it eats plants and is eaten itself.'], 'rabbit-face'),
    k(3, ['Wat wys ŉ produsent in ŉ voedselweb?', 'How can you recognise a producer in a food web?'], ['Daar is geen pyl wat na hom wys nie', 'No arrow points to it'], [['Dit het die meeste pyle wat van hom af gaan', 'It has the most arrows leaving it'], ['Dit is altyd die grootste lewende ding', 'It is always the biggest living thing'], ['Dit staan altyd bo-aan die web', 'It is always at the top of the web']], ['Produsente maak self kos; niemand voed hulle nie.', 'Producers make their own food; nothing feeds them.']),
    k(3, ['Hoeveel pyle wys na die springbok in die Karoo-web?', 'How many arrows point to the springbok in the Karoo web?'], ['Twee', 'Two'], [['Een', 'One'], ['Drie', 'Three'], ['Vier', 'Four']], ['Een van gras en een van die Karoo-bossie.', 'One from grass and one from the Karoo bush.']),
    k(4, ['As al die hase verdwyn, wat gebeur waarskynlik met die springbokke?', 'If all the hares disappeared, what would probably happen to the springbok?'], ['Hulle word meer gejag, want die jagters draai na hulle', 'They are hunted more, as the hunters turn to them'], [['Hulle word minder gejag en hul getalle sal altyd bly styg', 'They are hunted less and their numbers will always rise'], ['Hulle verander in hase', 'They turn into hares'], ['Niks, want die rooikat eet net gras', 'Nothing, because the caracal eats only grass']], ['Die jagters het minder kos en gebruik die ander prooi.', 'The hunters have less food and use the other prey.'], 'rabbit-face'),
    k(4, ['Wat sal waarskynlik eerste gebeur as die gras in die Karoo doodgaan?', 'What would probably happen first if the grass in the Karoo died?'], ['Hase verloor hul kos en springbokke het minder', 'Hares lose their food and springbok have less'], [['Die skilpad het geen kos meer nie en moet na die see gaan', 'The tortoise has no more food and must go to the sea'], ['Die jakkals eet dan gras', 'The jackal then eats grass'], ['Die rooikat word ŉ plantvreter', 'The caracal becomes a plant-eater']], ['Dit hang van die pyle af: gras → haas en gras → springbok.', 'It depends on the arrows: grass → hare and grass → springbok.']),
    k(4, ['Watter web is die sterkste?', 'Which web is the strongest?'], ['ŉ Web met baie soorte en baie kosbronne', 'A web with many kinds and many food sources'], [['ŉ Web met net twee soorte', 'A web with only two kinds'], ['ŉ Web waar elke dier net een soort kos kan eet', 'A web in which each animal can eat only one kind of food'], ['ŉ Web sonder plante', 'A web without plants']], ['Meer soorte en keuses maak ŉ web sterker.', 'More kinds and choices make a web stronger.']),
    k(4, ['As die jakkals verwyder word, wat gebeur met die rooikat se kos?', 'If the jackal is removed, what happens to the caracal’s food?'], ['Dit het steeds hase en springbokke om te jag', 'It still has hares and springbok to hunt'], [['Dit het glad geen kos oor nie en sal verhonger', 'It has no food left at all and will starve'], ['Dit moet gras eet', 'It must eat grass'], ['Dit kan nie meer jag nie', 'It can no longer hunt']], ['Die rooikat het dieselfde prooi en nou minder mededingers.', 'The caracal has the same prey and now fewer competitors.']),
    k(4, ['Waarom het die ontbinders pyle wat na hulle toe wys vanaf al die ander organismes?', 'Why do decomposers get arrows from all the other organisms?'], ['Alle organismes sterf eendag en vergaan', 'All organisms die one day and decay'], [['Ontbinders eet net lewende diere', 'Decomposers eat only living animals'], ['Ontbinders is die grootste en sterkste vleisvreters', 'Decomposers are the biggest and strongest carnivores'], ['Ontbinders maak kos met sonlig', 'Decomposers make food with sunlight']], ['Daarom is hulle by almal betrokke.', 'That is why they are involved with everything.']),
    k(5, ['Daar is twee webbe. Web 1: gras → haas → rooikat net. Web 2 is die volle Karoo-web. Een jaar is baie droog. Watter web hanteer die droogte beter en waarom?', 'There are two webs. Web 1: grass → hare → caracal only. Web 2 is the full Karoo web. One year is very dry. Which web copes better, and why?'], ['Web 2, want diere kan na ander kos oorskakel', 'Web 2, because animals can switch to other food'], [['Web 1, want dit het minder diere wat gevoed moet word', 'Web 1, because it has fewer animals that must be fed'], ['Albei ewe goed, want droogte maak nie saak nie', 'Both equally, because drought does not matter'], ['Nie een nie, want webbe kan nie droogte oorleef nie', 'Neither, because webs cannot survive drought']], ['Alternatiewe roetes maak ŉ web veerkragtig.', 'Alternative routes make a web resilient.']),
    k(5, ['ŉ Boer skiet al die rooikatte en jakkalse in sy deel van die Karoo. Wat is die waarskynlike langtermyn-gevolg?', 'A farmer shoots all the caracals and jackals in his part of the Karoo. What is the likely long-term result?'], ['Hase en springbokke word eers meer en verhonger dan', 'Hares and springbok first increase, then starve'], [['Die plante word vir ewig meer, want daar is geen diere nie', 'The plants increase for ever, because there are no animals'], ['Hase en springbokke bly vir ewig dieselfde getal', 'Hares and springbok stay the same in number for ever'], ['Die skilpaaie word vleisvreters', 'The tortoises become carnivores']], ['Sonder jagters kan prooi te veel word en hul kos opraak.', 'Without hunters prey can become too many and run out of food.']),
    k(5, ['In die Karoo-web, watter organisme se verdwyning sal die meeste ander diere bedreig en waarom?', 'In the Karoo web, which organism’s disappearance would threaten the most other animals, and why?'], ['Die gras, want dit voed die hele web', 'The grass, because it feeds the whole web'], [['Die skilpad, want almal in die web eet hom', 'The tortoise, because everyone in the web eats it'], ['Die rooikat, want hy eet gras', 'The caracal, because it eats grass'], ['Die jakkals, want hy maak kos vir die plante', 'The jackal, because it makes food for the plants']], ['Die produsente is die basis van die hele web.', 'The producers are the base of the whole web.']),
  ],
};

export const UNITS_BODY32: Unit[] = [U35, U36, U37];
