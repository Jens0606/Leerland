// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 1-3, ages 6-8 only), units 32-42 of the Foundation Phase outline:
// pronouns, prepositions and conjunctions, singular and plural, diminutives, opposites and synonyms, tenses,
// negation, building a sentence, paragraphs, letters/cards/lists, the writing process.
// Language course: the text of lessons and questions is in Afrikaans only (the same string in `af` and `en`).
import { B, type Ask, type Diagram, type Page, type Unit } from './kit';

/** one question: hardness, question, right answer, three wrong answers, why, optional picture */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: B(q, q),
  a: B(a, a),
  wrong: [B(w[0], w[0]), B(w[1], w[1]), B(w[2], w[2])],
  why: B(why, why),
  ...(pic ? { pic } : {}),
});
/** one page */
const pg = (title: string, text: string, pic?: string, fun?: string, diagram?: Diagram): Page => ({
  title: B(title, title),
  text: B(text, text),
  ...(pic ? { pic } : {}),
  ...(fun ? { fun: B(fun, fun) } : {}),
  ...(diagram ? { diagram } : {}),
});
const dg = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: B(name, name), info: B(info, info) })),
});

// ───────────────────────── 32: voornaamwoorde ─────────────────────────

const U32: Unit = {
  id: 'afrikaans-g-voornaamwoorde',
  title: B('Voornaamwoorde: ek, jy, hy, sy', 'Pronouns: ek, jy, hy, sy'),
  blurb: B('Kort woordjies wat vir name staan.', 'Little words that stand in for names.'),
  pic: 'speaking-head',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Personal pronouns ek, jy, hy, sy, my (with help)' }, { grade: 2, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Voornaamwoorde' }, { grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Pronouns' }],
  pages: [
    pg('Woorde vir name', 'Thandi speel. Thandi lag. Ons kan sê: Thandi speel. Sy lag. Die woord "sy" staan in die plek van "Thandi". Dit is \'n voornaamwoord.', 'girl', '\'n Voornaamwoord staan in die plek van \'n naam.'),
    pg('Ek en jy', 'Ek is die een wat praat. Jy is die een met wie ek praat. "Ek" en "jy" is voornaamwoorde.', 'speaking-head'),
    pg('Hy en sy', '"Hy" is vir \'n seun of \'n man. "Sy" is vir \'n meisie of \'n vrou. Sipho is \'n seun. Hy hardloop. Lerato is \'n meisie. Sy sing.', 'boy'),
    pg('Ons, julle en hulle', 'Jy en ek is ons. Jy en jou maats is julle. Ander mense is hulle. Ons, julle en hulle is vir baie mense.', 'family'),
  ],
  asks: [
    k(1, 'Watter woord staan in die plek van Sipho (\'n seun)?', 'Hy', ['Sy', 'Ons', 'Julle'], 'Sipho is \'n seun, dus hy.', 'boy'),
    k(1, 'Jy praat met jou maat. Watter woord gebruik jy vir hom?', 'Jy', ['Ek', 'Ons', 'Hulle'], 'Jy is die een met wie ek praat.', 'speaking-head'),
    k(1, 'Watter woord is \'n voornaamwoord?', 'Hulle', ['Hond', 'Rooi', 'Hardloop'], 'Hulle staan in die plek van name.'),
    k(1, 'Jy praat van jouself. Watter woord gebruik jy?', 'Ek', ['Jy', 'Hy', 'Sy'], 'Ek is die een wat praat.'),
    k(2, 'Ma en Pa werk. ___ werk hard.', 'Hulle', ['Ons', 'Julle', 'Hy'], 'Ons praat van ander mense: hulle.', 'family'),
    k(2, 'Jy en ek speel sokker. ___ speel sokker.', 'Ons', ['Hulle', 'Julle', 'Jy'], 'Jy en ek is ons.', 'soccer-ball'),
    k(2, 'Ek sê vir Ben en Lisa: "___ luister nou."', 'Julle', ['Ons', 'Ek', 'Hy'], 'Ek praat met hulle: julle.'),
    k(2, 'Ouma bak koeke. ___ bak koeke.', 'Sy', ['Hy', 'Ek', 'Ons'], 'Ouma is \'n vrou, dus sy.', 'old-woman'),
    k(2, 'Dit is ___ boek. Dit is myne.', 'my', ['sy', 'hulle', 'julle'], 'My wys dat dit myne is.', 'books'),
    k(3, 'Lerato sê: "___ is agt jaar oud."', 'Ek', ['Hy', 'Julle', 'Hulle'], 'Lerato praat van haarself.'),
    k(3, 'Wat staan in die plek van "Thandi en ek"?', 'ons', ['hulle', 'julle', 'sy'], 'Ek en Thandi saam is ons.'),
    k(3, 'Ek vertel van Sipho en Thandi. Watter woord staan vir hulle name?', 'hulle', ['ons', 'julle', 'hy'], 'Ek praat van ander mense: hulle.'),
    k(3, 'Ma sê vir Zanele en Ben: "___ moet nou eet."', 'Julle', ['Ons', 'Hulle', 'Ek'], 'Ma praat met hulle: julle.'),
    k(3, 'Wat is \'n voornaamwoord?', 'Woord in plek van \'n naam', ['Woord vir \'n kleur', 'Woord vir iets wat jy doen', 'Woord vir \'n plek'], 'Dit staan in die plek van \'n naam.'),
    k(4, 'Thandi en Sipho speel. Sy gooi die bal. Wie gooi die bal?', 'Thandi', ['Sipho', 'Albei', 'Die bal'], 'Sy is vir \'n meisie.', 'soccer-ball'),
    k(4, 'Watter woord kan jy vir meer as een mens gebruik?', 'Hulle', ['Hy', 'Sy', 'Ek'], 'Hy, sy en ek is net vir een.'),
    k(4, 'Lisa wys na Sam en sê: "___ is my boetie."', 'Hy', ['Sy', 'Ek', 'Ons'], 'Sam is \'n seun.'),
    k(5, 'Ek en Zinhle wys na Sam en Lerato. Ons sê: "___ is gelukkig."', 'Hulle', ['Ons', 'Julle', 'Ek'], 'Ons praat van ander mense: hulle.'),
    k(2, 'Pa lees die koerant. ___ lees baie.', 'Hy', ['Sy', 'Ons', 'Julle'], 'Pa is \'n man, dus hy.', 'newspaper'),
  ],
};

// ───────────────────────── 33: voorsetsels en voegwoorde ─────────────────────────

const PREP = `
<rect x="0" y="236" width="400" height="8" fill="#d9ecc8" stroke="#333" stroke-width="2"/>
<rect x="110" y="140" width="180" height="16" rx="4" fill="#f1cf9f" stroke="#333" stroke-width="2"/>
<rect x="118" y="156" width="12" height="80" fill="#f1cf9f" stroke="#333" stroke-width="2"/>
<rect x="270" y="156" width="12" height="80" fill="#f1cf9f" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="122" r="18" fill="#ffb3b3" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="214" r="18" fill="#b3d9ff" stroke="#333" stroke-width="2"/>
<circle cx="340" cy="217" r="18" fill="#c8f0b0" stroke="#333" stroke-width="2"/>
<circle cx="52" cy="192" r="16" fill="#ffe08a" stroke="#333" stroke-width="2"/>
<path d="M18 198h68v38h-68z" fill="#e6d3f5" stroke="#333" stroke-width="2"/>`;

const U33: Unit = {
  id: 'afrikaans-g-voorsetsels-voegwoorde',
  title: B('Waar is dit? Voorsetsels en voegwoorde', 'Where is it? Prepositions and conjunctions'),
  blurb: B('Op, in, onder, en, maar, want.', 'On, in, under, and, but, because.'),
  pic: 'link',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing: Voorsetsels (prepositions)' }, { grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: Prepositions' }, { grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Joining sentences with voegwoorde (en, maar, want)' }],
  pages: [
    pg('Waar is die kat?', 'Die kat is op die boks. Die woord "op" sê waar die kat is. Dit is \'n voorsetsel.', 'cat', 'Voorsetsels sê waar iets is.'),
    pg('Op, in, onder, langs', 'Die rooi bal is op die tafel. Die blou bal is onder die tafel. Die groen bal is langs die tafel. Die geel bal is in die boks. Tik op die kolletjies.', undefined, undefined,
      dg(PREP, [
        ['op', 200, 122, 'op', 'Die bal is op die tafel.'],
        ['onder', 200, 214, 'onder', 'Die bal is onder die tafel.'],
        ['langs', 340, 217, 'langs', 'Die bal is langs die tafel.'],
        ['in', 52, 192, 'in', 'Die bal is in die boks.'],
      ])),
    pg('En', 'Ek eet brood. Ek drink melk. Ek eet brood en ek drink melk. Die woord "en" sit twee sinne aan mekaar. Dit is \'n voegwoord.', 'bread'),
    pg('Maar en want', 'Ek wil speel, maar dit reën. Ek bly binne, want dit reën. "Maar" wys \'n verskil. "Want" gee die rede.', 'umbrella-with-rain-drops'),
  ],
  asks: [
    k(1, 'Die bal is op die tafel. Watter woord sê waar?', 'op', ['bal', 'tafel', 'is'], 'Op sê waar die bal is.', 'soccer-ball'),
    k(1, 'Die kat is in die boks. Watter woord sê waar?', 'in', ['kat', 'boks', 'die'], 'In is die voorsetsel.', 'cat'),
    k(1, 'Ek eet brood ___ ek drink melk.', 'en', ['op', 'onder', 'langs'], 'En sit die twee sinne aan mekaar.', 'bread'),
    k(1, 'Watter woord is \'n voegwoord?', 'maar', ['tafel', 'onder', 'rooi'], 'Maar sit sinne aan mekaar.'),
    k(2, 'Ek staan in die ry. Thabo staan voor my. Ek staan ___ Thabo.', 'agter', ['op', 'in', 'onder'], 'Ek is na hom in die ry.'),
    k(2, 'Ek wil speel, ___ dit reën.', 'maar', ['en', 'op', 'onder'], 'Maar wys \'n verskil.', 'umbrella-with-rain-drops'),
    k(2, 'Ek dra \'n trui, ___ dit is koud.', 'want', ['maar', 'op', 'langs'], 'Want gee die rede.'),
    k(2, 'Die bal is binne die boks. Dit is ___ die boks.', 'in', ['op', 'langs', 'agter'], 'Binne beteken in.', 'package'),
    k(2, 'Watter woord is \'n voorsetsel?', 'onder', ['bed', 'tas', 'groot'], 'Onder sê waar iets is.'),
    k(3, 'Wat doen die woord "want"?', 'Gee \'n rede', ['Sê waar iets is', 'Sê hoeveel', 'Sê hoe groot'], 'Want wys hoekom.'),
    k(3, 'Wat beteken "langs" die tafel?', 'Aan die kant', ['Bo-op', 'Binne-in', 'Heeltemal weg'], 'Langs is naby die kant.'),
    k(3, 'Ek is klein, ___ ek is sterk.', 'maar', ['want', 'op', 'in'], 'Klein en sterk is \'n verskil.', 'ant'),
    k(3, 'Die kat spring op die tafel. Waar is die kat nou?', 'Bo-op die tafel', ['Onder die tafel', 'In die tafel', 'Agter die tafel'], 'Op beteken bo-op.', 'cat'),
    k(3, 'Die skoene staan op die mat. Die mat is ___ die skoene.', 'onder', ['op', 'in', 'langs'], 'Die skoene is bo, die mat is onder.', 'running-shoe'),
    k(4, 'Die bal is onder die tafel. Die kat is op die tafel. Wat is hoër?', 'Die kat', ['Die bal', 'Albei', 'Nie een nie'], 'Op die tafel is bo onder die tafel.', 'cat'),
    k(4, 'Ek is moeg, ___ ek gaan nog speel.', 'maar', ['want', 'op', 'onder'], 'Moeg en speel is \'n verskil.'),
    k(4, 'Ek bly tuis, want ek is siek. Wat is die rede?', 'Ek is siek', ['Ek bly tuis', 'Ek is bly', 'Dit reën'], 'Na "want" kom die rede.', 'face-with-thermometer'),
    k(5, 'Die bal is in die boks. Die boks is onder die tafel. Waar is die bal?', 'Onder die tafel', ['Op die tafel', 'Bo die tafel', 'Langs die tafel'], 'Die boks en die bal is onder die tafel.', 'package'),
  ],
};

// ───────────────────────── 34: enkelvoud en meervoud ─────────────────────────

const U34: Unit = {
  id: 'afrikaans-g-enkelvoud-meervoud',
  title: B('Een of baie? Enkelvoud en meervoud', 'One or many? Singular and plural'),
  blurb: B('Een hond, baie honde.', 'One dog, many dogs.'),
  pic: 'dog-face',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing: Plurals with -s and -e' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Plurals of long-vowel words' }, { grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Plurals of words with doubled consonants, two vowels and tweeklanke' }],
  pages: [
    pg('Een en baie', 'Een hond is enkelvoud. Baie honde is meervoud. Ons maak die woord langer: hond, honde.', 'dog-face', 'Meervoud beteken meer as een.'),
    pg('-s of -e', 'Baie woorde kry -s: appel, appels. Baie kry -e: boek, boeke. Deur, deure. Mier, miere.', 'red-apple'),
    pg('Kort klank: dubbel letter', 'Kat, katte. Pot, potte. Kop, koppe. Vis, visse. Na \'n kort klank skryf ons die letter twee keer.', 'cat'),
    pg('Lang klank: een letter weg', 'Boom, bome. Maan, mane. Skool, skole. By \'n lang klank val een letter weg.', 'deciduous-tree'),
  ],
  asks: [
    k(1, 'Een kat, baie ___.', 'katte', ['kats', 'kate', 'kattes'], 'Kat kry twee t\'s: katte.', 'cat'),
    k(1, 'Een appel, baie ___.', 'appels', ['appele', 'appelle', 'appel'], 'Appel kry net -s.', 'red-apple'),
    k(1, 'Een boek, baie ___.', 'boeke', ['boeks', 'boekke', 'boekes'], 'Boek kry -e.', 'books'),
    k(1, 'Een hond, baie ___.', 'honde', ['honds', 'hondde', 'honden'], 'Hond kry -e.', 'dog-face'),
    k(2, 'Een ster, baie ___.', 'sterre', ['sters', 'stere', 'sterte'], 'Ster kry twee r\'s: sterre.', 'star'),
    k(2, 'Een boom, baie ___.', 'bome', ['booms', 'boome', 'boomme'], 'Boom het \'n lang klank: een o val weg.', 'deciduous-tree'),
    k(2, 'Een deur, baie ___.', 'deure', ['deurs', 'deurre', 'deuren'], 'Deur kry -e.', 'door'),
    k(2, 'Een pot, baie ___.', 'potte', ['pots', 'pote', 'potten'], 'Pot kry twee t\'s.', 'pot-of-food'),
    k(2, 'Wat beteken meervoud?', 'Baie van iets', ['Net een', 'Niks', '\'n Kleur'], 'Meervoud is meer as een.'),
    k(3, 'Watter woord is meervoud?', 'vlooie', ['vlooi', 'hond', 'stoel'], 'Vlooie is baie vlooie.', 'cricket'),
    k(3, 'Een vis, baie ___.', 'visse', ['vise', 'viss', 'vissie'], 'Vis kry twee s\'e.', 'fish'),
    k(3, 'Een kop, baie ___.', 'koppe', ['kops', 'kope', 'koppen'], 'Kop kry twee p\'s.'),
    k(3, 'Een mier, baie ___.', 'miere', ['miers', 'mierre', 'mieren'], 'Mier kry -e.', 'ant'),
    k(3, 'Een koei, baie ___.', 'koeie', ['koeis', 'koeies', 'koeje'], 'Koei kry -e.', 'cow-face'),
    k(4, 'Watter woord is verkeerd geskryf?', 'boome', ['bome', 'katte', 'honde'], 'Dit moet bome wees.'),
    k(4, 'Een maan, baie ___.', 'mane', ['maans', 'maane', 'manne'], 'Maan het \'n lang klank: een a val weg.', 'crescent-moon'),
    k(4, 'Een skool, baie ___.', 'skole', ['skools', 'skoole', 'skolle'], 'Skool het \'n lang klank: een o val weg.', 'school'),
    k(5, 'Een vrou, baie ___.', 'vroue', ['vrous', 'vrouwe', 'vrouen'], 'Vrou kry -e.', 'woman'),
    k(2, 'Een bed, baie ___. Watter woord pas?', 'bedde', ['beds', 'bede', 'beddens'], 'Bed kry twee d\'s en -e.', 'bed'),
  ],
};

// ───────────────────────── 35: verkleinwoorde ─────────────────────────

const U35: Unit = {
  id: 'afrikaans-g-verkleinwoorde',
  title: B('Klein dingetjies: verkleinwoorde', 'Little things: diminutives'),
  blurb: B('Hond word hondjie.', 'Hond becomes hondjie.'),
  pic: 'mouse-face',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Diminutives (-tjie, -jie, -pie, -ie)' }, { grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Diminutives (-etjie, -kie, doubled consonant)' }],
  pages: [
    pg('Iets kleins', 'Hond is groot. Hondjie is klein. \'n Woord vir iets kleins is \'n verkleinwoord. Ons maak \'n eindjie aan die woord vas.', 'dog-face', 'Verkleinwoorde klink soet en klein.'),
    pg('-tjie', 'Mat, matjie. Deur, deurtjie. Boot, bootjie. Haan, haantjie. Vlooi, vlooitjie. Koei, koeitjie.', 'rooster'),
    pg('-jie, -pie en -ie', 'Hond, hondjie. Lied, liedjie. Boom, boompie. Muis, muisie. Kous, kousie.', 'mouse-face'),
    pg('-kie en dubbel letter', 'Tak, takkie. Bus, bussie. Kas, kassie. Ding, dingetjie. Blom, blommetjie.', 'blossom'),
  ],
  asks: [
    k(1, '\'n Klein hond is \'n ___.', 'hondjie', ['hondtjie', 'hondie', 'hondpie'], 'Hond kry -jie.', 'dog-face'),
    k(1, '\'n Klein mat is \'n ___.', 'matjie', ['mattie', 'matie', 'matpie'], 'Mat kry -jie.'),
    k(1, 'Wat is \'n verkleinwoord?', 'Woord vir iets kleins', ['Woord vir iets groots', 'Woord vir baie', 'Woord vir \'n kleur'], 'Dit wys iets is klein.'),
    k(1, '\'n Klein deur is \'n ___.', 'deurtjie', ['deurjie', 'deurie', 'deurpie'], 'Deur kry -tjie.', 'door'),
    k(2, '\'n Klein boot is \'n ___.', 'bootjie', ['bootie', 'bootpie', 'bootkie'], 'Boot kry -jie.', 'sailboat'),
    k(2, '\'n Klein boom is \'n ___.', 'boompie', ['boomtjie', 'boomjie', 'boomie'], 'Boom kry -pie.', 'deciduous-tree'),
    k(2, '\'n Klein muis is \'n ___.', 'muisie', ['muistjie', 'muisjie', 'muispie'], 'Muis kry -ie.', 'mouse-face'),
    k(2, '\'n Klein kous is \'n ___.', 'kousie', ['koustjie', 'kousjie', 'kouspie'], 'Kous kry -ie.', 'socks'),
    k(2, '\'n Klein lied is \'n ___.', 'liedjie', ['liedtjie', 'liedie', 'liedpie'], 'Lied kry -jie.', 'musical-note'),
    k(3, '\'n Klein haan is \'n ___.', 'haantjie', ['haanjie', 'haanie', 'haanpie'], 'Haan kry -tjie.', 'rooster'),
    k(3, '\'n Klein vlooi is \'n ___.', 'vlooitjie', ['vlooijie', 'vlooipie', 'vlooikie'], 'Vlooi kry -tjie.', 'cricket'),
    k(3, '\'n Klein koei is \'n ___.', 'koeitjie', ['koeijie', 'koeipie', 'koeikie'], 'Koei kry -tjie.', 'cow-face'),
    k(3, '\'n Klein tak is \'n ___.', 'takkie', ['taktjie', 'takjie', 'takpie'], 'Tak kry twee k\'s: takkie.'),
    k(3, '\'n Klein bus is \'n ___.', 'bussie', ['bustjie', 'busie', 'busjie'], 'Bus kry twee s\'e: bussie.', 'bus'),
    k(4, 'Watter woord is NIE \'n verkleinwoord nie?', 'boom', ['matjie', 'boompie', 'muisie'], 'Boom is groot, boompie is klein.'),
    k(4, '\'n Klein kas is \'n ___.', 'kassie', ['kastjie', 'kasie', 'kaspie'], 'Kas kry twee s\'e: kassie.'),
    k(4, '\'n Klein ding is \'n ___.', 'dingetjie', ['dingjie', 'dingtjie', 'dingie'], 'Ding kry -etjie.'),
    k(5, '\'n Klein blom is \'n ___.', 'blommetjie', ['blomtjie', 'blomjie', 'blomie'], 'Blom kry twee m\'s en -etjie.', 'blossom'),
  ],
};

// ───────────────────────── 36: teenoorgesteldes en sinonieme ─────────────────────────

const U36: Unit = {
  id: 'afrikaans-g-teenoorgesteldes-sinonieme',
  title: B('Teenoorgesteldes en sinonieme', 'Opposites and words that mean the same'),
  blurb: B('Groot en klein; mooi en pragtig.', 'Groot and klein; mooi and pragtig.'),
  pic: 'left-right-arrow',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Synonyms and antonyms' }, { grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Listening and Speaking: The terms sinoniem and antoniem' }],
  pages: [
    pg('Teenoorgesteldes', 'Groot en klein is teenoorgesteldes. Hulle beteken die teenoorgestelde van mekaar. Warm en koud. Dag en nag.', 'left-right-arrow', 'Teenoorgesteldes is ook antonieme.'),
    pg('Nog paartjies', 'Oop en toe. Nat en droog. Vinnig en stadig. Hoog en laag. Jonk en oud. Vol en leeg.', 'sun'),
    pg('Sinonieme', 'Mooi en pragtig beteken amper dieselfde. Dit is sinonieme. Gou en vinnig. Bly en gelukkig. Huis en woning.', 'smiling-face-with-smiling-eyes'),
    pg('Kies die regte woord', 'Die sop is te warm. Ek brand my mond. Die woord moet by die sin pas.', 'bowl-with-spoon'),
  ],
  asks: [
    k(1, 'Die teenoorgestelde van groot is ___.', 'klein', ['dik', 'lank', 'hoog'], 'Groot en klein is teenoorgesteldes.'),
    k(1, 'Die teenoorgestelde van warm is ___.', 'koud', ['nat', 'lank', 'vol'], 'Warm en koud is teenoorgesteldes.', 'snowflake'),
    k(1, 'Die teenoorgestelde van dag is ___.', 'nag', ['son', 'môre', 'maan'], 'Dag en nag is teenoorgesteldes.', 'crescent-moon'),
    k(1, 'Groot en klein is ___.', 'teenoorgesteldes', ['sinonieme', 'name', 'getalle'], 'Hulle beteken die teenoorgestelde.'),
    k(2, 'Die teenoorgestelde van oop is ___.', 'toe', ['leeg', 'vol', 'hoog'], 'Oop en toe is teenoorgesteldes.', 'door'),
    k(2, 'Die teenoorgestelde van nat is ___.', 'droog', ['koud', 'vol', 'swaar'], 'Nat en droog is teenoorgesteldes.', 'droplet'),
    k(2, 'Die teenoorgestelde van vinnig is ___.', 'stadig', ['gou', 'groot', 'vol'], 'Vinnig en stadig is teenoorgesteldes.', 'turtle'),
    k(2, 'Die teenoorgestelde van hoog is ___.', 'laag', ['bo', 'lank', 'groot'], 'Hoog en laag is teenoorgesteldes.'),
    k(2, 'Die teenoorgestelde van jonk is ___.', 'oud', ['klein', 'nuut', 'lank'], 'Jonk en oud is teenoorgesteldes.'),
    k(3, 'Watter woord beteken amper dieselfde as mooi?', 'pragtig', ['lelik', 'klein', 'stadig'], 'Mooi en pragtig is sinonieme.'),
    k(3, 'Watter woord beteken amper dieselfde as gou?', 'vinnig', ['stadig', 'laat', 'moeg'], 'Gou en vinnig is sinonieme.'),
    k(3, 'Watter paar is teenoorgesteldes?', 'vol en leeg', ['gou en vinnig', 'mooi en pragtig', 'bly en gelukkig'], 'Vol en leeg is die teenoorgestelde van mekaar.'),
    k(3, 'Watter paar beteken dieselfde?', 'bly en gelukkig', ['dag en nag', 'oop en toe', 'warm en koud'], 'Bly en gelukkig is sinonieme.'),
    k(3, 'Die teenoorgestelde van lank is ___.', 'kort', ['dik', 'hoog', 'groot'], 'Lank en kort is teenoorgesteldes.'),
    k(4, 'Watter woord beteken amper dieselfde as huis?', 'woning', ['tuin', 'stoel', 'straat'], 'Huis en woning is sinonieme.', 'house'),
    k(4, 'Die teenoorgestelde van sterk is ___.', 'swak', ['lank', 'vinnig', 'nat'], 'Sterk en swak is teenoorgesteldes.'),
    k(4, 'Die sop is te ___. Ek brand my mond.', 'warm', ['koud', 'nat', 'laag'], 'Warm sop brand jou mond.', 'bowl-with-spoon'),
    k(5, 'Wat is die teenoorgestelde van die teenoorgestelde van groot?', 'groot', ['klein', 'laag', 'dik'], 'Groot word klein, en klein word weer groot.'),
  ],
};

// ───────────────────────── 37: tye ─────────────────────────

const U37: Unit = {
  id: 'afrikaans-g-tye',
  title: B('Nou, gister en môre: tye', 'Now, yesterday and tomorrow: tenses'),
  blurb: B('Ek speel. Ek het gespeel. Ek sal speel.', 'Ek speel. Ek het gespeel. Ek sal speel.'),
  pic: 'calendar',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Past tense (with help)' }, { grade: 1, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing: Present and past tense' }, { grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: Present and past tense' }, { grade: 2, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Present, past and future tense' }, { grade: 3, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: Present and past tense' }],
  pages: [
    pg('Nou', 'Ek speel nou. Ons sing nou. Dit gebeur nou. Dit is die teenwoordige tyd.', 'child', 'Werkwoorde wys wanneer iets gebeur.'),
    pg('Gister', 'Ek het gister gespeel. Ons het gesing. Dit het al gebeur. Dit is die verlede tyd. Ons sê "het" en "ge-".', 'calendar'),
    pg('Môre', 'Ek sal môre speel. Ons sal sing. Dit gaan nog gebeur. Dit is die toekomende tyd. Ons sê "sal".', 'sunrise'),
    pg('Tydwoorde', 'Nou, vandag, gister, môre. Hulle wys wanneer. Gister, nou, môre is die volgorde.', 'hourglass-not-done'),
  ],
  asks: [
    k(1, 'Ek speel nou. Wanneer is dit?', 'Nou', ['Gister', 'Môre', 'Laas jaar'], 'Nou is die teenwoordige tyd.'),
    k(1, 'Ek het gister gespeel. Wanneer is dit?', 'Gister', ['Nou', 'Môre', 'Netnou'], 'Dit het al gebeur.'),
    k(1, 'Ek sal môre speel. Wanneer is dit?', 'Môre', ['Nou', 'Gister', 'Vandag'], 'Dit gaan nog gebeur.'),
    k(1, 'Watter woord wys dat iets verby is?', 'gister', ['môre', 'nou', 'netnou'], 'Gister is al verby.'),
    k(2, 'Ons sing nou. Gister het ons ___.', 'gesing', ['singe', 'gesinge', 'sing'], 'Gister: het gesing.', 'musical-note'),
    k(2, 'Ek loop nou. Gister het ek ___.', 'geloop', ['loop', 'sal loop', 'geloopt'], 'Gister: het geloop.', 'person-walking'),
    k(2, 'Ma bak nou. Môre ___ sy bak.', 'sal', ['het', 'is', 'was'], 'Môre: sal bak.', 'shortcake'),
    k(2, 'Watter sin gaan oor gister?', 'Ek het gister gedans.', ['Ek dans nou.', 'Ek sal môre dans.', 'Ons dans elke dag.'], 'Het gedans is verby.'),
    k(2, 'Watter sin gaan oor môre?', 'Hy sal môre swem.', ['Hy het gister geswem.', 'Hy swem nou.', 'Hy het geswem.'], 'Sal wys op môre.', 'person-swimming'),
    k(3, 'Ek skryf nou. Gister het ek ___.', 'geskryf', ['skryf', 'skryfde', 'sal skryf'], 'Gister: het geskryf.', 'pencil'),
    k(3, 'Hulle ___ gister gesing.', 'het', ['sal', 'is', 'nou'], 'Het wys dat dit verby is.'),
    k(3, 'Ek ___ môre bak.', 'sal', ['het', 'is', 'gebak'], 'Sal wys op môre.'),
    k(3, 'Wat sê ons vir iets wat nou gebeur?', 'speel', ['gespeel', 'sal speel', 'speelde'], 'Speel is nou.'),
    k(3, 'Watter woord wys dat iets nog gaan gebeur?', 'sal', ['het', 'gister', 'gebak'], 'Sal is vir môre.'),
    k(4, 'Watter sin is verkeerd?', 'Ek sal gister swem.', ['Ek het gister geswem.', 'Ek swem nou.', 'Ek sal môre swem.'], 'Gister en sal pas nie saam nie.'),
    k(4, 'Wat is die regte volgorde?', 'Gister, nou, môre', ['Nou, gister, môre', 'Môre, nou, gister', 'Nou, môre, gister'], 'Eers gister, dan nou, dan môre.'),
    k(4, '"Het gedans" is watter tyd?', 'Verlede tyd', ['Teenwoordige tyd', 'Toekomende tyd', 'Geen tyd'], 'Het gedans het al gebeur.'),
    k(5, 'Ouma het gister gebak. Môre sal sy weer ___.', 'bak', ['gebak', 'bakke', 'het'], 'Na "sal" kom die gewone woord: bak.', 'shortcake'),
  ],
};

// ───────────────────────── 38: ontkenning ─────────────────────────

const U38: Unit = {
  id: 'afrikaans-g-ontkenning',
  title: B('Nee-sinne: ontkenning', 'No-sentences: negation'),
  blurb: B('Ek is nie bang nie.', 'Ek is nie bang nie.'),
  pic: 'prohibited',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structure and Use: Negation (app addition; not named in CAPS)' }],
  pages: [
    pg('Nie', 'Ek is bang. Ek is nie bang nie. Die woord "nie" maak die sin ontkennend. Dit sê "nee".', 'prohibited', 'In Afrikaans sê ons dikwels twee keer "nie".'),
    pg('Twee nies', 'Ek is nie bly nie. Die eerste "nie" kom by die werkwoord. Die tweede "nie" is heel agter in die sin.', 'speech-balloon'),
    pg('Geen', 'Ek het geen koek nie. Geen beteken nie een nie. Na geen kom die "nie" agter in die sin.', 'shortcake'),
    pg('Niemand', 'Niemand is hier nie. Niemand beteken geen mens. Die huis is leeg.', 'house'),
  ],
  asks: [
    k(1, 'Ek is nie bang ___.', 'nie', ['ja', 'geen', 'my'], 'Die tweede nie kom agter.'),
    k(1, 'Watter woord maak \'n sin ontkennend?', 'nie', ['en', 'ja', 'op'], 'Nie sê nee.'),
    k(1, 'Ek het ___ koek nie.', 'geen', ['nie', 'ja', 'baie'], 'Geen beteken nie een nie.', 'shortcake'),
    k(1, 'Niemand is hier nie. Hoeveel mense is hier?', 'Geen een', ['Een', 'Baie', 'Almal'], 'Niemand beteken geen mens.'),
    k(2, 'Die hond is nie groot ___.', 'nie', ['ja', 'nee', 'geen'], 'Die tweede nie kom heel agter.', 'dog-face'),
    k(2, 'Ek kan nie swem ___.', 'nie', ['ja', 'niemand', 'geen'], 'Nie ... nie.', 'person-swimming'),
    k(2, 'Sy het ___ boeke nie.', 'geen', ['niemand', 'nie', 'ja'], 'Geen boeke beteken nul boeke.', 'books'),
    k(2, 'Watter sin is ontkennend?', 'Ek hou nie van pap nie.', ['Ek hou van pap.', 'Ek eet pap.', 'Pap is lekker.'], 'Die sin het nie.'),
    k(2, 'Ek is nie moeg nie. Is ek moeg?', 'Nee', ['Ja', 'Soms', 'Baie'], 'Nie sê nee.'),
    k(3, 'Kies die regte sin.', 'Ek sien nie die kat nie.', ['Ek sien nie die kat.', 'Ek sien die kat nie.', 'Nie ek sien die kat.'], 'Ons het twee nies.', 'cat'),
    k(3, 'Die huis is leeg. ___ is daar nie.', 'Niemand', ['Almal', 'Ons', 'Hy'], 'Niemand beteken geen mens.', 'house'),
    k(3, 'Maak ontkennend: "Ek is bly."', 'Ek is nie bly nie.', ['Ek is nie bly.', 'Ek nie is bly nie.', 'Ek is bly nie.'], 'Eerste nie na is, tweede nie agter.'),
    k(3, 'Hoeveel nies het "Ek is nie bang nie"?', 'Twee', ['Een', 'Drie', 'Geen'], 'Nie ... nie.'),
    k(3, 'Ons het geen melk nie. Het ons melk?', 'Nee', ['Ja', 'Baie', 'Bietjie'], 'Geen melk beteken nul.', 'glass-of-milk'),
    k(4, 'Watter sin het \'n fout?', 'Ek wil nie gaan.', ['Ek wil nie gaan nie.', 'Ek is nie bang nie.', 'Ons het geen brood nie.'], 'Die tweede nie ontbreek.'),
    k(4, 'Ek het geen geld nie. Wat het ek?', 'Geen geld', ['Baie geld', 'Min geld', 'Bietjie geld'], 'Geen beteken nul.', 'coin'),
    k(4, 'Waar sit die tweede "nie"?', 'Heel agter', ['Heel voor', 'Na "Ek"', 'Tussen die woorde'], 'Die tweede nie sluit die sin af.'),
    k(5, 'Watter sin sê dieselfde as "Ek het geen brood nie"?', 'Ek het nie brood nie.', ['Ek het brood nie.', 'Ek het nie brood.', 'Ek het baie brood.'], 'Geen brood is nie brood nie.', 'bread'),
  ],
};

// ───────────────────────── 39: bou 'n sin ─────────────────────────

const U39: Unit = {
  id: 'afrikaans-g-skryf-sin',
  title: B('Bou \'n sin', 'Build a sentence'),
  blurb: B('Hoofletter, woorde in volgorde, punt.', 'Capital, words in order, full stop.'),
  pic: 'memo',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing: Copying and writing sentences' }, { grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Sentences with learned sounds and sight words' }, { grade: 2, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing: At least three sentences' }],
  pages: [
    pg('Hoofletter en punt', 'Die kat slaap. \'n Sin begin met \'n hoofletter. \'n Sin eindig met \'n punt.', 'cat', 'Die eerste letter van \'n sin is groot.'),
    pg('Woorde in volgorde', '"Slaap kat die" is nie \'n sin nie. "Die kat slaap" maak sin. Die woorde moet in die regte volgorde wees.', 'puzzle-piece'),
    pg('Maak die sin klaar', 'Ek drink ___. Dit kan melk wees. Die woord moet by die sin pas.', 'glass-of-milk'),
    pg('Wat sien jy?', 'Kyk na die prentjie. Skryf een sin. Die seun skop die bal.', 'boy'),
  ],
  asks: [
    k(1, 'Waarmee begin \'n sin?', '\'n Hoofletter', ['\'n Punt', '\'n Komma', '\'n Getal'], 'Die eerste letter is groot.'),
    k(1, 'Waarmee eindig \'n sin gewoonlik?', '\'n Punt', ['\'n Hoofletter', '\'n Prent', '\'n Kleur'], 'Die punt wys die sin is klaar.'),
    k(1, 'Watter sin is reg geskryf?', 'Die kat slaap.', ['die kat slaap.', 'Die kat slaap', 'kat die slaap'], 'Hoofletter en punt.', 'cat'),
    k(1, 'Watter is \'n sin?', 'Ek eet brood.', ['Brood eet', 'Ek brood', 'Eet'], 'Dit maak sin.', 'bread'),
    k(2, 'Watter sin het die woorde in die regte volgorde?', 'Die hond blaf.', ['Blaf hond die.', 'Hond blaf die.', 'Die blaf hond.'], 'Die hond blaf maak sin.', 'dog-face'),
    k(2, 'Ek drink ___.', 'melk', ['stoel', 'hardloop', 'boek'], 'Jy drink melk.', 'glass-of-milk'),
    k(2, 'Die seun skop die ___.', 'bal', ['water', 'huis', 'ster'], 'Jy skop \'n bal.', 'soccer-ball'),
    k(2, 'Wat het die sin "die kat slaap." nodig?', 'Hoofletter', ['Komma', 'Prent', 'Getal'], 'Die eerste woord kry \'n hoofletter.'),
    k(2, 'Watter woord kom laaste in \'n sin?', 'Die punt', ['Die hoofletter', 'Die naam', 'Die prent'], 'Die punt is heel agter.'),
    k(3, 'Kies die regte volgorde.', 'Ma bak koek.', ['Koek ma bak.', 'Bak koek ma.', 'Ma koek bak.'], 'Ma bak koek maak sin.', 'shortcake'),
    k(3, 'Die voël ___ in die boom.', 'sit', ['eet', 'is groot', 'blou'], 'Sit pas by in die boom.', 'bird'),
    k(3, 'Watter sin het \'n fout?', 'my ouma is lief.', ['Ek is lief.', 'Ouma is lief.', 'Pa is lief.'], 'Dit het nie \'n hoofletter nie.'),
    k(3, 'Watter sin het \'n fout?', 'Die son skyn', ['Die son skyn.', 'Dit reën.', 'Ek lag.'], 'Dit het nie \'n punt nie.', 'sun'),
    k(3, 'Wat maak \'n sin \'n sin?', 'Dit maak sin', ['Dit het baie woorde', 'Dit is lank', 'Dit het \'n prent'], 'Die woorde moet saam sin maak.'),
    k(4, 'Watter sin pas by \'n prent van \'n meisie wat sing?', 'Die meisie sing.', ['Die meisie eet.', 'Die meisie slaap.', 'Die meisie swem.'], 'Die sin moet by die prent pas.', 'girl'),
    k(4, 'Watter sin is heeltemal reg?', 'Thandi lees \'n boek.', ['thandi lees \'n boek.', 'Thandi lees \'n boek', 'Lees thandi boek.'], 'Hoofletter, regte volgorde en punt.', 'books'),
    k(4, 'Maak \'n sin: die / eet / hond / vleis.', 'Die hond eet vleis.', ['Eet hond die vleis.', 'Vleis die eet hond.', 'Hond vleis die eet.'], 'Dit is die regte volgorde.'),
    k(5, 'Ek sien \'n ___ in die lug. Watter woord pas NIE?', 'sop', ['voël', 'wolk', 'vliegtuig'], 'Jy sien nie sop in die lug nie.', 'cloud'),
  ],
};

// ───────────────────────── 40: paragraaf ─────────────────────────

const U40: Unit = {
  id: 'afrikaans-g-skryf-paragraaf',
  title: B('Van sinne na \'n paragraaf', 'From sentences to a paragraph'),
  blurb: B('Sinne wat saam oor een ding gaan.', 'Sentences that go together about one thing.'),
  pic: 'page-with-curl',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: A paragraph of at least five sentences' }, { grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing: Two paragraphs; eendag and uiteindelik' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing: One paragraph of eight sentences' }],
  pages: [
    pg('\'n Paragraaf', 'My hond heet Bokkie. Hy is bruin. Hy hou van bal speel. Ek is lief vir hom. Al die sinne gaan oor een ding. Dit is \'n paragraaf.', 'dog-face', '\'n Paragraaf begin op \'n nuwe reël.'),
    pg('Die eerste sin', 'Die eerste sin sê waaroor die paragraaf gaan. My ouma bak lekker koeke. Dan vertel die ander sinne meer.', 'old-woman'),
    pg('Eers, toe, daarna', 'Eers was ek my hande. Toe maak ek die brood. Daarna eet ek. Uiteindelik is ek vol. Hierdie woorde wys die volgorde.', 'bread'),
    pg('Die sin wat nie pas nie', 'Ek is lief vir koek. Koek is soet. Die maan is ver. Ek eet koek. Die maan pas nie by koek nie.', 'shortcake'),
  ],
  asks: [
    k(1, 'Waaroor gaan "My hond heet Bokkie. Hy is bruin."?', 'My hond', ['My kat', 'My skool', 'My ouma'], 'Al die sinne vertel van die hond.', 'dog-face'),
    k(1, 'Wat is \'n paragraaf?', 'Sinne oor een ding', ['Een woord', 'Net \'n prent', '\'n Lang woord'], 'Sinne wat saam oor een ding gaan.'),
    k(1, 'Watter woord kom eerste: eers of uiteindelik?', 'eers', ['uiteindelik', 'laaste', 'einde'], 'Eers is die begin.'),
    k(1, 'Waar begin \'n nuwe paragraaf?', 'Op \'n nuwe reël', ['Op die einde', 'In die middel van \'n woord', 'Nêrens'], 'Ons begin \'n nuwe reël.'),
    k(2, 'Eers was ek my hande. ___ eet ek.', 'Daarna', ['Eers', 'Gister', 'Onder'], 'Daarna wys wat volg.', 'hand-with-fingers-splayed'),
    k(2, 'Eendag was daar \'n klein muisie. Watter woord wys die begin van \'n storie?', 'Eendag', ['Uiteindelik', 'Daarna', 'Toe'], 'Stories begin dikwels met eendag.', 'mouse-face'),
    k(2, 'Ek kook sop. Die sop is warm. Ek eet die sop. Waaroor gaan die sinne?', 'Sop', ['Brood', 'Melk', 'Koek'], 'Al die sinne gaan oor sop.', 'bowl-with-spoon'),
    k(2, 'Watter woord wys die einde: uiteindelik of eers?', 'uiteindelik', ['eers', 'eendag', 'toe'], 'Uiteindelik is laaste.'),
    k(2, 'Watter sin begin \'n paragraaf oor die see?', 'Ek is lief vir die see.', ['Ek is lief vir koek.', 'My skoene is nuut.', 'Pa ry kar.'], 'Dit vertel waaroor die paragraaf gaan.', 'water-wave'),
    k(3, 'Ek is lief vir koek. Koek is soet. Die maan is ver. Watter sin pas nie?', 'Die maan is ver.', ['Ek is lief vir koek.', 'Koek is soet.', 'Al drie pas'], 'Dit gaan nie oor koek nie.'),
    k(3, 'Watter sin gaan eerste: "Toe eet ek." of "Eers het ek brood gemaak."?', 'Eers het ek brood gemaak.', ['Toe eet ek.', 'Albei is eerste', 'Nie een nie'], 'Eers is die begin.', 'bread'),
    k(3, 'Eers kry ek my skoene. ___ trek ek hulle aan.', 'Toe', ['Eers', 'Gister', 'Nooit'], 'Toe wys die volgende stap.', 'running-shoe'),
    k(3, 'Uiteindelik is die koek gaar. Wat beteken uiteindelik?', 'Op die end', ['Op die begin', 'Nooit', 'Gister'], 'Uiteindelik is laaste.'),
    k(3, 'Watter woorde wys volgorde?', 'eers, toe, daarna', ['hond, kat, muis', 'groot, klein, rooi', 'op, in, onder'], 'Dit wys wat eerste, tweede en derde gebeur.'),
    k(4, 'Wat is die regte volgorde? (1) Toe eet ek. (2) Eers maak ek brood. (3) Uiteindelik is ek vol.', '2, 1, 3', ['1, 2, 3', '3, 2, 1', '1, 3, 2'], 'Eers, toe, uiteindelik.'),
    k(4, 'Ek is vol. Ek het eers brood geëet. Daarna het ek sop gedrink. Wat het ek eerste gedoen?', 'Brood geëet', ['Sop gedrink', 'Beide gelyk', 'Niks'], 'Eers wys die begin.', 'bread'),
    k(4, 'Ek eet pap. Die pap is warm. Pa het \'n kar. Ek is lief vir pap. Watter sin pas nie?', 'Pa het \'n kar.', ['Ek eet pap.', 'Die pap is warm.', 'Ek is lief vir pap.'], 'Dit gaan nie oor pap nie.', 'bowl-with-spoon'),
    k(5, 'Eers het ek gebad. Toe het ek geëet. Daarna het ek geslaap. Uiteindelik was dit oggend. Wat het ek net voor ek geslaap het gedoen?', 'Geëet', ['Gebad', 'Geslaap', 'Opgestaan'], 'Eers gebad, toe geëet, daarna geslaap.', 'bed'),
  ],
};

// ───────────────────────── 41: briewe, kaartjies en lyste ─────────────────────────

const U41: Unit = {
  id: 'afrikaans-g-skryf-formate',
  title: B('Briewe, kaartjies en lyste', 'Letters, cards and lists'),
  blurb: B('Uitnodiging, dankie-kaartjie en resep.', 'Invitation, thank-you card and recipe.'),
  pic: 'envelope',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Card message' }, { grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: Invitation, message, thank-you card, letter' }, { grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing: Recipe' }, { grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Diary entry, letter to a relative, description' }, { grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing: Newspaper report, recipe' }],
  pages: [
    pg('Uitnodiging', 'Kom na my partytjie! Wanneer? Saterdag om 3. Waar? By my huis. Van Sipho. \'n Uitnodiging sê wie, wanneer en waar.', 'party-popper', '\'n Uitnodiging vra mense om te kom.'),
    pg('Kaartjies', 'Baie dankie vir die geskenk! Dit is \'n bedankingskaartjie. Word gou gesond! Dit is \'n beterskapkaartjie. Hallo van die see! Dit is \'n poskaart.', 'wrapped-gift'),
    pg('\'n Brief', 'Liewe Ouma, ek mis jou. Kom gou kuier. Liefde van Thandi. Die brief het \'n groet en \'n einde.', 'envelope'),
    pg('Resep en lys', 'Resep: eers die bestanddele, dan die stappe. Lys: appels, pere, piesangs. Ons gebruik \'n komma tussen die woorde.', 'pot-of-food'),
  ],
  asks: [
    k(1, 'Wat staan op \'n uitnodiging? Wanneer en ___?', 'waar', ['wat', 'hoekom', 'nooit'], 'Dit sê wanneer en waar.', 'party-popper'),
    k(1, 'Jy kry \'n geskenk. Watter kaartjie skryf jy?', 'Bedankingskaartjie', ['Beterskapkaartjie', 'Uitnodiging', 'Poskaart'], 'Jy sê dankie.', 'wrapped-gift'),
    k(1, 'Jou vriend is siek. Watter kaartjie skryf jy?', 'Beterskapkaartjie', ['Bedankingskaartjie', 'Uitnodiging', 'Resep'], 'Jy wens hom gou gesond.', 'face-with-thermometer'),
    k(1, 'Jy is by die see met vakansie. Wat stuur jy?', 'Poskaart', ['Resep', 'Lys', 'Uitnodiging'], 'Jy stuur \'n poskaart uit die vakansie.', 'beach-with-umbrella'),
    k(2, 'Partytjie Saterdag om 3 by Sipho se huis. Wanneer is die partytjie?', 'Saterdag', ['Sondag', 'Vrydag', 'Maandag'], 'Die uitnodiging sê Saterdag.', 'party-popper'),
    k(2, 'Partytjie Saterdag om 3 by Sipho se huis. Waar is die partytjie?', 'By Sipho se huis', ['By die skool', 'By die see', 'By Ouma se huis'], 'Die uitnodiging sê waar.', 'house'),
    k(2, '\'n Brief begin met "Liewe Ouma". Wat is dit?', 'Die groet', ['Die einde', 'Die resep', 'Die datum'], 'Die groet kom eerste.'),
    k(2, 'Waarmee eindig \'n brief?', 'Liefde van Thandi', ['Liewe Ouma', 'Eerste koek', 'Saterdag'], 'Dit is die einde van die brief.'),
    k(2, 'Wat kom eerste in \'n resep?', 'Die bestanddele', ['Die stappe', 'Die prentjie', 'Die einde'], 'Ons sê eers wat jy nodig het.', 'pot-of-food'),
    k(3, 'Appels, pere en piesangs. Watter teken kom tussen appels en pere?', 'Komma', ['Punt', 'Vraagteken', 'Hoofletter'], 'Ons skei die dinge in \'n lys met kommas.', 'red-apple'),
    k(3, 'Wat is \'n lys?', 'Dinge onder mekaar', ['\'n Storie', '\'n Brief', '\'n Liedjie'], 'Dit sit dinge een vir een neer.'),
    k(3, 'Oupa het my \'n fiets gegee. Watter kaartjie skryf ek?', 'Bedankingskaartjie', ['Beterskapkaartjie', 'Poskaart', 'Resep'], 'Ek sê dankie vir die geskenk.', 'bicycle'),
    k(3, 'Watter woord is die groet in \'n brief?', 'Liewe', ['Liefde', 'Saterdag', 'Klaar'], 'Liewe begin die brief.'),
    k(3, 'Wat sê \'n uitnodiging?', 'Wie, wanneer en waar', ['Hoekom en hoe', 'Wat en wie', 'Net die naam'], 'Dit sê wie nooi, wanneer en waar.'),
    k(4, 'Watter lys het kommas reg?', 'brood, melk, kaas', ['brood melk kaas', 'brood. melk. kaas', 'brood? melk? kaas'], 'Kommas skei die woorde.', 'bread'),
    k(4, 'In \'n resep: "Meng die eiers." Is dit \'n bestanddeel of \'n stap?', '\'n Stap', ['\'n Bestanddeel', '\'n Groet', '\'n Datum'], 'Dit sê wat om te doen.', 'egg'),
    k(4, 'Jy het die party gemis. Jou maat wil weet hoe dit was. Watter ding skryf jy?', '\'n Brief', ['\'n Resep', '\'n Lys', '\'n Uitnodiging'], 'In \'n brief vertel jy.', 'envelope'),
    k(5, 'Ouma is in die hospitaal. Watter kaartjie en wat skryf jy?', 'Beterskap: Word gou gesond!', ['Dankie vir die brood!', 'Kom na my partytjie!', 'Hallo van die see!'], 'Siek mense kry \'n beterskapkaartjie.', 'hospital'),
  ],
};

// ───────────────────────── 42: beplan, skryf en verbeter ─────────────────────────

const U42: Unit = {
  id: 'afrikaans-g-skryf-proses',
  title: B('Beplan, skryf en verbeter', 'Plan, write and improve'),
  blurb: B('Hoe \'n goeie storie groei.', 'How a good story grows.'),
  pic: 'pencil',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: The writing process (beplanning, skryf, redigeer)' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing: Plan, write and edit' }, { grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing: Pre-writing strategies and giving feedback' }],
  pages: [
    pg('Beplan', 'Eers dink ek. Waaroor gaan ek skryf? Ek maak \'n kopkaart. In die middel is my onderwerp. Rondom skryf ek my idees.', 'light-bulb', 'Beplanning kom eerste.'),
    pg('Skryf', 'Nou skryf ek my sinne. Ek begin met \'n hoofletter. Ek eindig met \'n punt. Ek gee my skrywe \'n opskrif.', 'pencil'),
    pg('Redigeer', 'Nou lees ek my werk weer. Is daar foute? Hoofletters? Punte? Spelling? Ek maak dit reg. Dit is redigeer.', 'magnifying-glass-tilted-left'),
    pg('Aanbied', 'Laaste wys ek my werk. Ek skryf netjies oor. Ek lees dit vir my maats. Dit is aanbied.', 'books'),
  ],
  asks: [
    k(1, 'Wat doen jy eerste as jy skryf?', 'Beplan', ['Aanbied', 'Redigeer', 'Wegsit'], 'Eers dink jy en beplan.', 'light-bulb'),
    k(1, 'Wat doen jy laaste?', 'Aanbied', ['Beplan', 'Dink', 'Begin'], 'Laaste wys jy jou werk.'),
    k(1, 'Wat beteken redigeer?', 'Nasien en regmaak', ['Wegsit', 'Weer begin', 'Wegsmyt'], 'Jy kyk vir foute en maak dit reg.', 'magnifying-glass-tilted-left'),
    k(1, 'Wat is \'n opskrif?', '\'n Titel bo-aan', ['\'n Punt agter', '\'n Prent onder', '\'n Foutjie'], 'Die opskrif staan bo-aan.'),
    k(2, 'Wat kom ná skryf?', 'Redigeer', ['Beplan', 'Niks', 'Dink'], 'Na skryf kyk jy vir foute.'),
    k(2, 'Wat is verkeerd? "my hond is groot."', 'Geen hoofletter', ['Geen punt', 'Geen werkwoord', 'Te baie woorde'], 'My moet My wees.', 'dog-face'),
    k(2, 'Wat is verkeerd? "Die kat slaap"', 'Geen punt', ['Geen hoofletter', 'Geen kat', 'Te lank'], 'Die sin kort \'n punt.', 'cat'),
    k(2, 'Waarmee help \'n kopkaart?', 'Idees kry', ['Netjies oorskryf', 'Foute vind', 'Opskrif maak'], 'Dit help jou dink.'),
    k(2, 'Watter woord is reg gespel?', 'huis', ['huus', 'hous', 'huys'], 'Dit is huis.', 'house'),
    k(3, 'Wat is die regte volgorde?', 'Beplan, skryf, redigeer, aanbied', ['Skryf, beplan, aanbied, redigeer', 'Aanbied, skryf, beplan, redigeer', 'Redigeer, beplan, skryf, aanbied'], 'Eers dink, dan skryf, dan nasien, dan wys.'),
    k(3, 'Jy lees jou werk en sien \'n foutjie. Wat doen jy?', 'Maak dit reg', ['Los dit', 'Skeur dit', 'Slaap'], 'Redigeer beteken regmaak.', 'eraser'),
    k(3, 'Waar skryf jy jou onderwerp op \'n kopkaart?', 'In die middel', ['Heel onder', 'Nêrens', 'Agter'], 'Die onderwerp is in die middel, idees rondom.'),
    k(3, 'Watter woord is reg gespel?', 'kaas', ['kaass', 'kaaz', 'kaes'], 'Dit is kaas.', 'cheese-wedge'),
    k(3, 'Wat doen jy met jou netjiese werk?', 'Wys dit', ['Wegsmyt', 'Slaap', 'Vergeet'], 'Aanbied is wys.'),
    k(4, 'Watter sin is reg: "ek hou van koek" of "Ek hou van koek."?', 'Ek hou van koek.', ['ek hou van koek', 'Ek hou van koek', 'ek hou van koek.'], 'Hoofletter en punt.', 'shortcake'),
    k(4, 'Watter opskrif pas by \'n storie oor \'n klein hondjie wat weggeraak het?', 'Die verlore hondjie', ['Die groot kar', 'My skoene', 'Die sop'], 'Dit pas by die storie.', 'dog-face'),
    k(4, 'Wat moet jy nagaan as jy redigeer?', 'Hoofletters en punte', ['Net die prent', 'Net die opskrif', 'Die kleur van die papier'], 'Jy kyk vir foute.'),
    k(5, 'Anna skryf eers haar sinne en dan beplan sy. Wat het sy verkeerd gedoen?', 'Sy het nie eers beplan nie', ['Sy het te veel geskryf', 'Sy het nie opgeskryf nie', 'Sy het nie aangebied nie'], 'Beplan kom eerste.'),
  ],
};

export const UNITS_AFRIKAANS24: Unit[] = [U32, U33, U34, U35, U36, U37, U38, U39, U40, U41, U42];
