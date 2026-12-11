// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 1-3), units 53+, ages 6-8 only: coverage gap-fill.
// Lees en kyk: voorspel en mening, volgorde en oorsaak, storie-dele en waardes, gedigte, advertensies,
// inligting vind, gesprekke en toneelstukke, raaisels, 'n nuusberig.
import { B, type Ask, type Both, type CapsRef, type Diagram, type Page, type Unit } from './kit';

// Language course: lessons and questions are in Afrikaans ONLY (the same text sits in the `af` and `en` fields);
// only the unit titles and blurbs are bilingual.
const T = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why, picture */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: T(q),
  a: T(a),
  wrong: [T(w[0]), T(w[1]), T(w[2])],
  why: T(why),
  ...(pic ? { pic } : {}),
});
/** one page */
const pg = (title: string, text: string, extra: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: T(title),
  text: T(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: T(extra.fun) } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
});
const AF = 'Afrikaans Huistaal';
const cap = (grade: number, term: CapsRef['term'], topic: string): CapsRef => ({ grade, term, subject: AF, topic });
/** a diagram: svg and parts [id, x, y, name, info] */
const dg = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: T(name), info: T(info) })),
});
const S = 'stroke="#333" stroke-width="2"';

const VOORSPEL: Unit = {
  id: 'afrikaans-g-voorspel-mening',
  title: B('Voorspel en sê wat jy dink', 'Predict and say what you think'),
  blurb: B('Ek dink ... omdat ...', 'I think ... because ...'),
  pic: 'thinking-face',
  ages: ['6-8'],
  caps: [cap(1, 1, 'Reading and Viewing: predicts from pictures and the cover'), cap(2, 4, 'Reading and Viewing: opinion with reasons (Ek verkies ... omdat ...)'), cap(3, 4, 'Reading and Viewing: values and what might have happened')],
  pages: [
    pg('Voorspel', 'Kyk na die omslag en die titel. Hulle gee leidrade. \'n Boek met die titel Die Verlore Hondjie en \'n hartseer hond op die omslag gaan dalk oor \'n hondjie wat verdwaal het. Dan lees ons om te kyk.', { pic: 'thinking-face' }),
    pg('My mening', '\'n Mening is wat jy dink. Sê ook hoekom. Ek hou van die storie omdat dit snaaks was. Ek hou nie daarvan nie omdat dit te eng was.', { pic: 'smiling-face-with-hearts' }),
    pg('Wat as?', 'Ons kan vra wat sou gebeur as iets anders was. As Kabelo die beursie gehou het, sou Mevrou Naidoo hartseer gewees het. \'n Goeie storie leer ons \'n waarde, soos eerlikheid of vriendelikheid.', { pic: 'purse' }),
  ],
  asks: [
    k(1, 'Waarna kyk ons om te voorspel waaroor \'n boek gaan?', 'die omslag en die titel', ['die laaste bladsy van die boek', 'die bladsynommers', 'die prys op die rug'], 'Die omslag en titel gee leidrade.'),
    k(1, 'Om te voorspel beteken om te ...', 'raai wat volgende kom', ['baie vinnig te lees', 'die boek toe te maak', '\'n woord oor te skryf'], 'Ons gebruik leidrade om te raai.'),
    k(1, '\'n Mening is ...', 'wat jy dink', ['\'n feit wat jy kan nagaan', '\'n titel', '\'n getal'], 'Dit is wat jy dink en voel.'),
    k(1, 'Watter woord kom dikwels voor \'n rede?', 'omdat', ['en', 'maar', 'alhoewel'], 'Omdat gee \'n rede.'),
    k(2, 'Die omslag wys \'n hartseer hondjie in die reën. Waaroor kan die boek gaan?', '\'n verlore hondjie', ['\'n verjaarsdagpartytjie', '\'n sokkerwedstryd', '\'n ruimtereis'], '\'n Hartseer hond in die reën is dalk verlore.', 'dog'),
    k(2, 'Die boek se titel is Die Groot Storm. Wat kan daarin gebeur?', '\'n storm kom', ['\'n baba word gebore', '\'n koek word gebak', '\'n wedloop word gehardloop'], 'Die titel sê \'n storm.', 'cloud-with-lightning'),
    k(2, 'Watter sin gee \'n mening met \'n rede?', 'Ek hou daarvan omdat dit snaaks was.', ['Ek hou daarvan, en ek lees dit weer elke dag.', 'Dit was lank en het tien bladsye.', 'Dit het tien bladsye en \'n omslag.'], 'Dit sê wat ek dink en hoekom.'),
    k(2, 'Watter sin is \'n mening?', 'Hierdie storie is die beste.', ['Die storie het tien bladsye.', 'Die boek lê op die rak.', 'Die storie gaan oor \'n hond.'], 'Beste is wat iemand dink.'),
    k(2, 'Die lug is donker en die wind waai. Wat sal volgende gebeur?', 'Dit sal reën.', ['Dit sal \'n warm dag wees.', 'Dit sal sneeu.', 'Dit sal nag word.'], 'Donker wolke en wind bring reën.', 'cloud-with-rain'),
    k(3, 'Zola hou nie van die storie nie. Watter rede pas?', 'Dit was te eng.', ['Dit was haar boek.', 'Dit was \'n lang storie.', 'Dit het baie woorde gehad.'], 'Dit gee \'n rede.'),
    k(3, 'Kabelo het \'n beursie gekry en dit teruggegee. Watter waarde wys dit?', 'eerlikheid', ['gierigheid', 'luiheid', 'trots'], 'Teruggee is eerlik.', 'purse'),
    k(3, 'Sam het sy middagete met \'n maat gedeel. Watter waarde wys dit?', 'vriendelikheid', ['woede', 'vrees', 'onvriendelikheid'], 'Deel is vriendelik.', 'sandwich'),
    k(3, 'Watter sin is \'n voorspelling?', 'Ek dink die jakkals sal wegloop.', ['Die jakkals is rooi en het \'n stert.', 'Die jakkals het gister weggeloop.', 'Jakkalse eet vleis en eiers.'], 'Ek dink ... sal raai wat volgende kom.', 'fox'),
    k(3, 'Ek hou van sokker omdat ...', 'dit lekker is om te speel', ['dit \'n ronde bal is', 'dit \'n Dinsdagspeletjie is', 'dit bene het'], 'Lekker is \'n rede.', 'soccer-ball'),
    k(4, 'As Kabelo die beursie gehou het, hoe sou Mevrou Naidoo gevoel het?', 'hartseer', ['bly', 'trots', 'slaperig'], 'Sy sou haar geld verloor het.'),
    k(4, 'As Tom nie \'n sambreel gehad het nie, wat sou in die reën gebeur het?', 'Hy sou nat geword het.', ['Hy sou droog gebly het.', 'Hy sou \'n muntstuk gekry het.', 'Hy sou gevlieg het.'], 'Sonder \'n sambreel word jy nat.', 'umbrella-with-rain-drops'),
    k(4, 'Op die omslag is \'n leeu en \'n muis. Watter storie kan dit wees?', '\'n leeu en \'n muis word vriende', ['\'n reis na die maan in \'n vuurpyl', '\'n reënerige dag in \'n groot skool', '\'n bakker wat \'n verjaarsdagkoek bak'], 'Die omslag het \'n leeu en \'n muis.', 'lion'),
    k(5, 'Watter mening met rede is die beste?', 'Ek hou daarvan omdat die held dapper was.', ['Ek hou van die einde omdat dit die einde is, want dit is dit.', 'Ek hou daarvan omdat ek daarvan hou, ja.', 'Die einde is op die laaste bladsy van die boek.'], '\'n Goeie rede sê iets oor die storie.'),
  ],
};

const VOLGORDE: Unit = {
  id: 'afrikaans-g-volgorde-oorsaak',
  title: B('Eers, toe, daarna en omdat', 'First, then, next and because'),
  blurb: B('Wat gebeur eerste, en hoekom het dit gebeur?', 'What happens first, and why did it happen?'),
  pic: 'counterclockwise-arrows-button',
  ages: ['6-8'],
  caps: [cap(1, 3, 'Reading and Viewing: cause and effect (omdat)'), cap(2, 4, 'Writing: sequence words eers, toe, daarna, uiteindelik'), cap(3, 2, 'Listening and Speaking: cause and effect with want')],
  pages: [
    pg('Eers, toe, daarna', 'Hierdie woorde sit dinge in volgorde. Eers maak Pa die deeg. Toe bak hy dit. Daarna eet ons die brood. Uiteindelik is die brood op.', { pic: 'bread' }),
    pg('Omdat en want', 'Omdat en want gee die rede. Die pad is nat omdat dit gereën het. Dit het gereën. Dit is die oorsaak. Die nat pad is die gevolg.', { pic: 'cloud-with-rain' }),
    pg('Wat kom volgende?', 'Ons kan raai wat volgende gebeur. Donker wolke kom. Ouma haal die wasgoed in. Volgende sal dit reën.', { pic: 'cloud' }),
  ],
  asks: [
    k(1, 'Watter woord begin \'n lys van stappe?', 'eers', ['uiteindelik', 'daarna', 'omdat'], 'Eers kom eerste.'),
    k(1, 'Watter woord kom aan die einde van die stappe?', 'uiteindelik', ['eers', 'toe', 'daarna'], 'Uiteindelik kom laaste.'),
    k(1, 'Watter woord gee \'n rede?', 'omdat', ['eers', 'toe', 'daarna'], 'Omdat sê hoekom.'),
    k(1, 'Wat doen ons eerste: skoene aantrek of sokkies aantrek?', 'sokkies aantrek', ['skoene aantrek', 'albei saam', 'nie een van die twee nie'], 'Sokkies gaan eers aan.'),
    k(2, 'Eers word ek wakker. Toe eet ek. Uiteindelik gaan ek skool toe. Wat doen ek eerste?', 'wakker word', ['eet', 'skool toe gaan', 'speel'], 'Eers kom eerste.'),
    k(2, 'Die pad is nat omdat dit ___. Watter woord pas?', 'gereën het', ['gesneeu het nie', 'warm was', 'gebrand het'], 'Reën maak die pad nat.', 'cloud-with-rain'),
    k(2, 'Die pad is nat omdat dit gereën het. Wat is die oorsaak?', 'die reën', ['die nat pad', 'die son', 'die wind'], 'Die reën het dit laat gebeur.'),
    k(2, 'Mia is koud, so sy trek \'n trui aan. Wat is die oorsaak?', 'Mia is koud.', ['Sy trek \'n trui aan.', 'Sy is bly.', 'Dit is somer.'], 'Sy is koud, daarom trek sy \'n trui aan.'),
    k(2, 'saad, klein plantjie, groot boom. Wat kom eerste?', 'saad', ['klein plantjie', 'groot boom', 'blare'], 'Die saad kom eerste.', 'seedling'),
    k(3, 'Donker wolke kom. Ouma haal die wasgoed in. Wat sal volgende gebeur?', 'Dit sal reën.', ['Dit sal sneeu.', 'Dit sal warm word.', 'Die son sal skyn.'], 'Donker wolke bring reën.', 'cloud'),
    k(3, 'Die meisie het \'n venster gebreek. Hoekom het sy in die moeilikheid gekom?', 'Sy het die venster gebreek.', ['Sy het in die klas hard gelag.', 'Sy was laat vir die skool.', 'Sy was baie stil.'], 'Sy het iets gebreek.'),
    k(3, 'Tom het van sy fiets geval omdat die heuwel steil was. Hoekom het Tom geval?', 'Die heuwel was steil.', ['Hy het saam met sy maats gelag.', 'Hy was baie slaperig.', 'Dit was warm.'], 'Omdat gee die rede.', 'bicycle'),
    k(3, 'Bak die koek, meng die deeg, eet die koek. Watter stap kom eerste?', 'meng die deeg', ['bak die koek', 'eet die koek', 'was die vloer'], 'Jy meng eers die deeg.', 'shortcake'),
    k(3, 'Anna was laat omdat sy die bus gemis het. Wat het met Anna gebeur?', 'Sy was laat.', ['Sy was vroeg.', 'Sy het gewen.', 'Sy het gelag.'], 'Sy het die bus gemis en was laat.', 'bus'),
    k(4, 'Eers huil die baba. Toe gee Ma hom melk. Uiteindelik slaap hy. Wat gebeur in die middel?', 'Ma gee hom melk.', ['Die baba huil baie hard.', 'Die baba slaap.', 'Ma loop weg.'], 'Toe kom in die middel.', 'baby'),
    k(4, 'Ys lê in die son. Daarna sien ons \'n plas. Wat gebeur met die ys?', 'Dit smelt.', ['Dit groei.', 'Dit word swart.', 'Dit word gedrink.'], 'Ys smelt in die son.'),
    k(4, 'Watter lys is in die regte volgorde?', 'Eers wakker word, toe eet, uiteindelik skool toe.', ['Eers skool toe, toe eet, uiteindelik wakker word.', 'Toe wakker word, eers eet, uiteindelik skool toe.', 'Uiteindelik wakker word, toe skool toe, eers eet.'], 'Wakker word kom eerste.'),
    k(5, 'Watter sin gee die oorsaak EN die gevolg?', 'Dit het gereën, so die pad is nat.', ['Die pad is lank en baie breed.', 'Dit reën soms in die somer in Pretoria.', 'Ons loop met die pad langs na die huis.'], 'Reën is die oorsaak, nat pad die gevolg.'),
  ],
};

const PROBLEEM: Unit = {
  id: 'afrikaans-g-storie-probleem',
  title: B('Karakters, plek en probleem', 'Characters, setting and problem'),
  blurb: B('Wie, waar, wat gaan verkeerd en hoe eindig dit?', 'Who, where, what goes wrong and how does it end?'),
  pic: 'duck',
  ages: ['6-8'],
  caps: [cap(1, 4, 'Reading and Viewing: the initial event or problem of a story'), cap(2, 2, 'Reading and Viewing: main characters and setting'), cap(3, 4, 'Reading and Viewing: characters, storyline and values')],
  pages: [
    pg('Karakters', 'Die karakters is die mense of diere in \'n storie. Mamma Eend verloor \'n eier. Mamma Eend is die hoofkarakter.', { pic: 'duck' }),
    pg('Agtergrond', 'Die agtergrond is waar en wanneer die storie gebeur. Dit kan op \'n plaas wees, by die see of in die woestyn. Dit kan oggend of nag wees.', { pic: 'sunrise' }),
    pg('Probleem en einde', 'Die probleem is wat verkeerd loop. Die einde sê hoe dit opgelos word. Mamma Eend soek die eier. Uiteindelik kry sy dit by die dam.', { pic: 'egg' }),
    pg('Waardes', '\'n Storie leer ons soms iets. Dit kan eerlikheid wees, of om te help, of om geduldig te wees. Dit is die waarde in die storie.', { pic: 'sparkles' }),
  ],
  asks: [
    k(1, 'Wie is \'n karakter?', 'Mamma Eend', ['die dam', 'die oggend', 'die plaas'], 'Karakters is mense of diere.', 'duck'),
    k(1, 'Wat is die agtergrond van \'n storie?', 'waar en wanneer dit gebeur', ['wie dit geskryf het', 'wat die titel van die storie is', 'hoe lank die storie in totaal is'], 'Dit is plek en tyd.'),
    k(1, 'Wat is die probleem in \'n storie?', 'wat verkeerd loop', ['die titel', 'die omslag', 'die skrywer van die boek'], 'Dit is wat verkeerd loop.'),
    k(1, 'Pule woon in die Kalahari. Waar gebeur die storie?', 'in die Kalahari', ['in \'n winkel', 'by die skool in die dorp', 'op die maan'], 'Die agtergrond is die Kalahari.'),
    k(2, 'Mamma Eend verloor \'n eier. Waaroor gaan die storie?', 'Mamma Eend', ['die dam', 'die oggend', 'die eier se kleur'], 'Mamma Eend is die hoofkarakter.'),
    k(2, 'Zodwa se bal rol in die rivier. Wat is die probleem?', 'Die bal is in die rivier.', ['Zodwa is bly en speel.', 'Dit is oggend in die dorp.', 'Die rivier is mooi en blou.'], 'Die bal is weg.'),
    k(2, 'Een oggend het Tumi winkel toe gegaan. Watter woorde sê wanneer?', 'een oggend', ['winkel toe', 'het gegaan', 'Tumi'], 'Een oggend sê wanneer.'),
    k(2, 'Watter woord noem \'n plek?', 'strand', ['gister', 'vinnig', 'bly'], 'Strand is \'n plek.', 'beach-with-umbrella'),
    k(2, 'Watter deel sê hoe die probleem opgelos word?', 'die einde', ['die titel', 'die begin', 'die agtergrond'], 'Die einde los dit op.'),
    k(3, 'Zodwa se bal rol in die rivier. Watter einde pas die beste?', 'Haar pa haal die bal uit.', ['Dit is Maandag en dit reën.', 'Die rivier is baie nat.', 'Zodwa is agt jaar oud.'], 'Dit los die probleem op.'),
    k(3, 'Muis sit vas in \'n net. Leeu byt die net stukkend. Wie help Muis?', 'Leeu', ['die net', 'die boom', 'niemand'], 'Leeu help Muis.', 'lion'),
    k(3, 'Muis sit vas in \'n net. Wat is die probleem?', 'Muis sit vas.', ['Leeu is groot.', 'Dit is warm.', 'Die net is nuut.'], 'Muis kan nie loskom nie.', 'mouse'),
    k(3, 'Gugu plant \'n saadjie en gooi water. \'n Groen loot kom op. Wat het gebeur?', 'Die saad het gegroei.', ['Die saad is heeltemal weg.', 'Dit het die hele dag gesneeu.', 'Gugu het die hele dag geslaap.'], 'Water en tyd laat saad groei.', 'seedling'),
    k(3, 'Watter een is NIE \'n karakter nie: Muis, Leeu, Bos, Meisie?', 'Bos', ['Muis', 'Leeu', 'Meisie'], 'Bos is \'n plek.'),
    k(4, 'Zinzi is bang vir die donker. Haar boetie gee haar \'n flits. Watter waarde wys dit?', 'om te help', ['om te baklei', 'om te skree', 'om te vergeet'], 'Die boetie help haar.'),
    k(4, 'Ben het \'n nuwe fiets. Die wiel val af. Wat is die probleem?', 'Die wiel het afgeval.', ['Ben is baie bly daaroor.', 'Die fiets is splinternuut.', 'Dit is Saterdagoggend.'], 'Die wiel is af.', 'bicycle'),
    k(4, 'In \'n warm, droë woestyn soek \'n slang skaduwee. Watter woorde sê waar?', 'in \'n warm, droë woestyn', ['soek \'n slang', 'skaduwee', '\'n slang'], 'Dit is die plek.'),
    k(5, 'Sam deel sy lekkers. Zola deel haar potlood. Watter waarde wys albei?', 'deel en gee', ['baklei en skree', 'gierigheid', 'luiheid'], 'Albei deel met ander.'),
  ],
};

const GEDIG = 'Ek sien \'n muis, hy bly in \'n huis. Ek sien \'n kat, hy slaap op \'n mat.';

const GEDIGTE: Unit = {
  id: 'afrikaans-g-gedigte-rym',
  title: B('Gedigte en rym', 'Poems and rhyme'),
  blurb: B('Reëls, verse, rymwoorde en klankwoorde.', 'Lines, verses, rhyming words and sound words.'),
  pic: 'scroll',
  ages: ['6-8'],
  caps: [cap(2, 2, 'Reading and Viewing: rhymes, poems and songs and their formats'), cap(3, 1, 'Phonics: rhyme (blaas, raas, haas)'), cap(3, 3, 'Reading and Viewing: poems on one subject, form, meaning, word choice')],
  pages: [
    pg('Reëls en verse', '\'n Gedig bestaan uit reëls. \'n Groep reëls is \'n vers. ' + GEDIG, { pic: 'scroll' }),
    pg('Rym', 'Woorde wat dieselfde eindig, rym. Muis en huis rym. Kat en mat rym. blaas, raas en haas rym ook.', { pic: 'musical-notes' }),
    pg('Klankwoorde', 'Sommige woorde klink soos die ding self. Plons, boem, tik-tak en zoem is klankwoorde. Sipho sing sagte liedjies: baie woorde begin met s.', { pic: 'bell' }),
  ],
  asks: [
    k(1, '\'n Gedig bestaan uit ...', 'reëls', ['resepte', 'pryse', 'kaarte'], '\'n Gedig het reëls.'),
    k(1, '\'n Groep reëls in \'n gedig is \'n ...', 'vers', ['bladsy', 'titel', 'hoofstuk'], '\'n Groep reëls is \'n vers.'),
    k(1, 'Watter woord rym met kat?', 'mat', ['mot', 'kar', 'bal'], 'Kat en mat eindig dieselfde.', 'cat'),
    k(1, 'Watter woord rym met muis?', 'huis', ['kat', 'mos', 'maan'], 'Muis en huis eindig dieselfde.', 'mouse'),
    k(2, 'Plons, plons, die vis in die dam. Watter woord is \'n klankwoord?', 'plons', ['vis', 'dam', 'die dam'], 'Plons klink soos die water.'),
    k(2, 'Watter woord is \'n klankwoord?', 'zoem', ['bye', 'vlerk', 'korf'], 'Zoem klink soos \'n by.', 'honeybee'),
    k(2, 'Watter woord is \'n klankwoord?', 'boem', ['deur', 'muur', 'hard'], 'Boem klink soos \'n harde slag.'),
    k(2, 'Watter woord rym met blaas?', 'haas', ['blaar', 'blad', 'bos'], 'Blaas en haas eindig dieselfde.'),
    k(2, 'Watter paar rym?', 'kat en mat', ['kat en hond', 'mat en bal', 'hond en son'], 'Kat en mat eindig dieselfde.'),
    k(3, 'Ek sien \'n muis, hy bly in \'n huis. Watter woorde rym?', 'muis en huis', ['sien en muis', 'ek en bly', 'in en hy'], 'Muis en huis eindig dieselfde.'),
    k(3, 'Sipho sing sagte liedjies. Wat herhaal?', 'die s-klank aan die begin', ['die laaste woord van die reël', 'die punt aan die einde', '\'n getal in die reël'], 'Dit is alliterasie.'),
    k(3, 'Watter reël het baie woorde wat met dieselfde klank begin?', 'Groot, grys grasmaaiers gons.', ['Die kat sit op die mat en slaap.', 'Reën val op die dak.', 'Zola eet \'n appel.'], 'Baie woorde begin met g.'),
    k(3, '\'n Gedig het vier reëls. Hoeveel verse is dit as al vier saam een groep is?', 'een vers', ['vier verse', 'tien verse', 'geen vers'], 'Een groep van vier reëls is een vers.'),
    k(3, 'Watter woord is die klank van \'n horlosie?', 'tik-tak', ['horlosie', 'wysters', 'tyd'], 'Tik-tak klink soos die horlosie.', 'alarm-clock'),
    k(4, 'Watter reël rym met: Die haan kraai, die dag breek aan?', 'Die son kom op, ek moet opstaan.', ['Die voëls sing in die groot bome.', 'Ek eet my brood.', 'Dit is \'n mooi dag.'], 'Aan en opstaan eindig dieselfde.', 'rooster'),
    k(4, 'Watter woorde rym met haas?', 'blaas en raas', ['blaar en raak', 'bos en kaas', 'haar en haak'], 'Blaas, raas en haas eindig dieselfde.', 'rabbit'),
    k(4, 'Hoekom gebruik digters klankwoorde?', 'sodat ons die gedig kan hoor', ['om dit langer te maak', 'om die woordeboek te gebruik', 'om die reëls te tel'], 'Klankwoorde laat ons die prentjie hoor.'),
    k(5, 'Watter reël het \'n klankwoord EN baie woorde wat met s begin?', 'Sag sing Sipho sy sagte lied, zoem!', ['Die son is baie warm vandag in die tuin.', 'Ek hou van koek en tert.', 'Hardloop na die park toe.'], 'Zoem is \'n klankwoord en baie woorde begin met s.'),
  ],
};

const ADVERTENSIES: Unit = {
  id: 'afrikaans-g-advertensies-kennisgewings',
  title: B('Advertensies en kennisgewings', 'Adverts and notices'),
  blurb: B('Wat wil dit hê ek moet doen?', 'What does it want me to do?'),
  pic: 'megaphone',
  ages: ['6-8'],
  caps: [cap(2, 1, 'Reading and Viewing: interprets advertisements'), cap(2, 2, 'Reading and Viewing: visual clues and the target audience of adverts'), cap(3, 4, 'Reading and Viewing: analyses adverts (Op wie is die advertensie gerig?)')],
  pages: [
    pg('\'n Advertensie', 'VERSE BROOD! Vandag gebak. Net R12. Koop dit by Sizwe se Bakkery. \'n Advertensie wil hê jy moet iets koop. Dit sê wat dit is, wat dit kos en waar jy dit kry.', { pic: 'baguette-bread' }),
    pg('\'n Kennisgewing', 'KENNISGEWING. Die skool sluit Vrydag om 12:00. Haal asseblief jou kind betyds af. \'n Kennisgewing gee nuus. Dit sê wie, wat en wanneer.', { pic: 'memo' }),
    pg('Vir wie is dit?', 'Elke advertensie is vir \'n groep mense. \'n Speelgoedadvertensie is vir kinders. \'n Brood-advertensie is vir mense wat inkopies doen. Mooi woorde soos vars en beste laat ons dinge wil hê.', { pic: 'children-crossing' }),
  ],
  asks: [
    k(1, 'VERSE BROOD! Net R12. Wat verkoop die advertensie?', 'brood', ['melk', 'lekkers', 'vis'], 'Dit verkoop vars brood.'),
    k(1, 'Net R12. Hoeveel kos die brood?', 'R12', ['R2', 'R21', 'R120'], 'Die prys is R12.'),
    k(1, 'Wat wil \'n advertensie hê jy moet doen?', 'iets koop', ['gaan slaap', '\'n storie skryf', '\'n liedjie sing'], '\'n Advertensie wil hê jy moet koop.'),
    k(1, '\'n Kennisgewing gee ...', 'nuus', ['\'n resep', '\'n gedig', '\'n raaisel'], '\'n Kennisgewing gee nuus.'),
    k(2, 'Koop dit by Sizwe se Bakkery. Waar kan jy die brood koop?', 'by Sizwe se Bakkery', ['by die skool', 'by Ouma se huis', 'by die dorp se biblioteek'], 'Dit sê Sizwe se Bakkery.'),
    k(2, 'Die skool sluit Vrydag om 12:00. Wanneer sluit die skool?', 'Vrydag om 12:00', ['Maandag om 8:00', 'Vrydag om 2:00', 'Sondag om 12:00'], 'Die kennisgewing sê Vrydag om 12:00.'),
    k(2, 'Haal asseblief jou kind betyds af. Wie moet die kind afhaal?', '\'n ouer', ['die juffrou', 'die kind', 'die bakker'], 'Die kennisgewing is vir ouers.'),
    k(2, 'Watter woord laat jou brood wil hê?', 'vars', ['skool', 'Vrydag', 'kennisgewing'], 'Vars is \'n mooi woord.'),
    k(2, '\'n Speelgoedadvertensie is meestal vir ...', 'kinders', ['onderwysers', 'grootouers', 'vlieëniers'], 'Speelgoed is vir kinders.', 'teddy-bear'),
    k(3, 'Waar sal jy \'n kennisgewing oor die skool sien?', 'op die skool se kennisgewingbord', ['op \'n verjaarsdagkoek met kersies bo-op', 'in \'n swembad vol water', 'op \'n busenjin'], 'Kennisgewings hang waar mense kyk.'),
    k(3, 'Roomys! Koud en soet! Net R5! Vir wie is hierdie advertensie?', 'mense wat roomys liefhet', ['mense wat lekkers en roomys haat', 'mense wat altyd slaap', 'mense met geen geld'], 'Dit wil roomysliefhebbers lok.', 'soft-ice-cream'),
    k(3, 'Watter een is \'n kennisgewing?', 'Swembad toe op Maandag.', ['Ek is lief vir swem in die somer.', 'Swem en spat die hele dag!', 'Die swembad is blou en groot.'], 'Dit gee nuus oor wanneer die swembad toe is.'),
    k(3, 'Watter woorde is mooi woorde in \'n advertensie?', 'nuut en beste', ['en die en die', 'is, was en het', 'op, in en onder'], 'Nuut en beste laat ons dinge wil hê.'),
    k(3, 'Die kennisgewing sê: Sportdag is op Donderdag. Watter dag is Sportdag?', 'Donderdag', ['Dinsdag', 'Vrydagmiddag', 'Woensdag'], 'Dit sê Donderdag.'),
    k(4, 'Watter advertensie is vir kinders?', 'Pretpark! Ritte vir kinders!', ['Belastingvorms maklik gemaak', 'Motorbande in die uitverkoping', 'Tuinspades te koop'], 'Kinders en ritte pas bymekaar.'),
    k(4, 'Hoekom sê \'n advertensie Net R5?', 'om dit goedkoop te laat klink', ['om dit baie oud te laat klink', 'om \'n lang storie te vertel', 'om \'n naam te gee'], '\'n Lae prys laat mense wil koop.'),
    k(4, 'Kennisgewing: Verlore: \'n blou tas. Sien asseblief Mev. Dube. Wat moet jy doen as jy dit kry?', 'dit vir Mev. Dube gee', ['dit self hou', 'dit weggooi', 'dit aan \'n maat verkoop'], 'Sien asseblief Mev. Dube.'),
    k(5, 'Wat is die verskil tussen \'n advertensie en \'n kennisgewing?', '\'n Advertensie verkoop, \'n kennisgewing gee nuus.', ['\'n Advertensie gee nuus, \'n kennisgewing verkoop.', 'Hulle is dieselfde.', '\'n Advertensie is \'n storie.'], '\'n Advertensie wil hê jy moet koop. \'n Kennisgewing sê iets.'),
  ],
};

const KAART: Diagram = dg(
  `
<rect x="0" y="0" width="400" height="300" fill="#eaf6e0"/>
<rect x="10" y="140" width="380" height="30" fill="#c9c9c9" ${S}/>
<rect x="185" y="170" width="30" height="75" fill="#c9c9c9" ${S}/>
<path d="M14 155 h372" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>
<path d="M65 80 L35 100 H95 Z" fill="#d9534f" ${S}/><rect x="40" y="100" width="50" height="38" fill="#ffd9d9" ${S}/>
<rect x="172" y="95" width="56" height="43" fill="#fff1b8" ${S}/><path d="M168 95 H232 L226 82 H174 Z" fill="#f0ad4e" ${S}/>
<rect x="310" y="92" width="62" height="46" fill="#cfe8f7" ${S}/><path d="M306 92 L341 68 L376 92 Z" fill="#5b9bd5" ${S}/>
<ellipse cx="200" cy="268" rx="90" ry="28" fill="#9fd88f" ${S}/>
<circle cx="150" cy="262" r="12" fill="#4caf50" ${S}/><circle cx="250" cy="266" r="12" fill="#4caf50" ${S}/>`,
  [
    ['huis', 65, 120, 'Huis', 'Jy begin hier.'],
    ['winkel', 200, 118, 'Winkel', 'Loop reguit tot by die winkel.'],
    ['skool', 341, 118, 'Skool', 'Die skool is verby die winkel, reguit aan.'],
    ['draai', 200, 156, 'Die hoek', 'By die winkel draai jy regs om met die systraat af te gaan.'],
    ['park', 200, 268, 'Park', 'Die park is aan die einde van die systraat.'],
  ],
);

const INLIGTING: Unit = {
  id: 'afrikaans-g-inligting-vind',
  title: B('Inligting vind: almanak, tabel en kaart', 'Finding information: calendar, table and map'),
  blurb: B('Lees \'n almanak, \'n tabel en \'n kaart.', 'Read a calendar, a table and a map.'),
  pic: 'tear-off-calendar',
  ages: ['6-8'],
  caps: [cap(1, 3, 'Reading and Viewing: reads posters, pictures and a simple calendar (almanak)'), cap(3, 2, 'Reading and Viewing: follows directions on a map'), cap(3, 3, 'Reading and Viewing: graphs, tables and maps')],
  pages: [
    pg('Die almanak', '\'n Almanak wys die dae van die maand. \'n Week het sewe dae. Die week begin op Maandag. Die naweek is Saterdag en Sondag.', { pic: 'tear-off-calendar' }),
    pg('\'n Tabel', '\'n Tabel wys inligting in rye. Appels: 4. Piesangs: 6. Lemoene: 2. Die piesangs is die meeste. Die lemoene is die minste.', { pic: 'banana' }),
    pg('Die kaart', 'Hier is \'n kaart. Loop van die huis reguit verby die winkel. By die hoek draai jy regs om by die park te kom.', { diagram: KAART }),
  ],
  asks: [
    k(1, 'Hoeveel dae is daar in \'n week?', '7', ['5', '6', '8'], 'Daar is sewe dae in \'n week.'),
    k(1, 'Watter dag kom ná Maandag?', 'Dinsdag', ['Sondag', 'Vrydag', 'Donderdag'], 'Dinsdag kom ná Maandag.'),
    k(1, 'Appels: 4. Piesangs: 6. Hoeveel piesangs is daar?', '6', ['4', '2', '10'], 'Die tabel sê 6.', 'banana'),
    k(1, 'Watter woord beteken regs of links?', 'rigting', ['kleur', 'prys', 'tydsduur'], 'Regs en links is rigtings.'),
    k(2, 'Appels: 4. Piesangs: 6. Lemoene: 2. Wat is die meeste?', 'piesangs', ['appels', 'lemoene', 'almal ewe veel'], 'Ses is die meeste.'),
    k(2, 'Appels: 4. Piesangs: 6. Lemoene: 2. Wat is die minste?', 'lemoene', ['appels', 'piesangs', 'almal ewe veel'], 'Twee is die minste.'),
    k(2, 'Loop reguit verby die winkel. Wat sien jy?', 'die winkel', ['die park', 'die skool aan die einde', 'die huis'], 'Jy loop verby die winkel.'),
    k(2, 'By die hoek draai jy regs. Watter kant draai jy?', 'regs', ['links', 'terug', 'op'], 'Die woorde sê regs.'),
    k(2, 'Die park is aan die einde van die systraat. Wat is aan die einde van die systraat?', 'die park', ['die winkel', 'die skool', '\'n huis'], 'Die park is daar.', 'national-park'),
    k(3, 'Die almanak sê die partytjie is Saterdag 14 Maart. Watter dag is die partytjie?', 'Saterdag', ['Sondag', 'Woensdag', 'Maandag'], 'Die datum begin met Saterdag.'),
    k(3, 'Vandag is Woensdag. Watter dag is dit oor drie dae?', 'Saterdag', ['Donderdag', 'Vrydag', 'Sondag'], 'Donderdag, Vrydag, Saterdag.'),
    k(3, 'Van die huis af loop jy reguit na die winkel en draai regs. Waar kom jy uit?', 'by die park', ['by die skool', 'by die huis', 'by die winkel'], 'Regs by die winkel lei na die park.'),
    k(3, 'Van die huis af loop jy reguit verby die winkel. Wat is volgende ná die winkel?', 'die skool', ['die park', 'die huis', '\'n meer in die veld'], 'Die skool is reguit aan.'),
    k(3, 'Wat is die laaste dag van \'n kalenderweek wat op Maandag begin?', 'Sondag', ['Saterdag', 'Vrydag', 'Maandag'], 'Sondag is die sewende dag.'),
    k(4, 'Stap: gaan sit. Maak jou boek oop. Lees bladsy 2. Wat doen jy tweede?', 'maak jou boek oop', ['gaan sit', 'lees bladsy 2 baie hard', 'maak dit toe'], 'Die boek gaan tweede oop.'),
    k(4, 'Stap reguit, draai regs, draai links. Hoeveel draaie is dit?', '2', ['1', '3', '0'], 'Een regs en een links.'),
    k(4, 'Waarna kyk jy om te sien hoeveel appels daar is?', 'tabel', ['kaart', 'almanak', 'titel'], 'Die tabel wys die getalle.'),
    k(5, 'Van die park af loop jy terug en draai links by die hoek. Waar kom jy uit?', 'by die huis', ['by die skool', 'by die park', 'by die winkel'], 'Links in daardie rigting lei terug na die huis.'),
  ],
};

const GESPREK: Unit = {
  id: 'afrikaans-g-gesprek-toneel',
  title: B('Gesprekke en toneelstukke', 'Dialogues and plays'),
  blurb: B('Lees wat elke karakter sê.', 'Read what each character says.'),
  pic: 'performing-arts',
  ages: ['6-8'],
  caps: [cap(3, 3, 'Reading and Viewing: drama (toneelstukke)'), cap(3, 4, 'Reading and Viewing: dialogues'), cap(3, 4, 'Writing: dialogues')],
  pages: [
    pg('\'n Gesprek', '\'n Gesprek is twee of meer mense wat praat. Ons skryf eers die naam, dan \'n dubbelpunt, dan die woorde. Lebo: Hallo, Neo. Neo: Hallo, Lebo.', { pic: 'speech-balloon' }),
    pg('Lebo en Neo', 'Lebo: Waar gaan jy heen? Neo: Winkel toe. Ek het brood nodig. Lebo: Mag ek saamkom? Neo: Ja, kom!', { pic: 'baguette-bread' }),
    pg('\'n Toneelstuk', '\'n Toneelstuk is \'n storie wat mense speel. Woorde tussen hakies sê vir die speler wat om te doen. Lebo (glimlag): Dankie! Karakters is die mense in die toneelstuk.', { pic: 'performing-arts' }),
  ],
  asks: [
    k(1, '\'n Gesprek is ...', 'mense wat praat', ['\'n lang gedig oor diere', '\'n prent', '\'n lys woorde'], '\'n Gesprek is twee of meer mense wat praat.'),
    k(1, 'Wat kom eerste in \'n gesprek?', 'die naam van die spreker', ['die laaste woord wat gesê is', '\'n prent van die spreker', '\'n getal'], 'Ons skryf eers wie praat.'),
    k(1, 'Lebo: Hallo, Neo. Wie praat?', 'Lebo', ['Neo', 'die juffrou', 'Ouma'], 'Die naam voor die dubbelpunt praat.'),
    k(1, '\'n Toneelstuk is \'n storie wat mense ...', 'speel', ['verf', 'bak', 'kleur'], 'Mense speel \'n toneelstuk.'),
    k(2, 'Neo: Winkel toe. Ek het brood nodig. Waarheen gaan Neo?', 'winkel toe', ['skool toe', 'park toe', 'dam toe in die veld'], 'Neo sê winkel toe.'),
    k(2, 'Neo: Ek het brood nodig. Wat het Neo nodig?', 'brood', ['melk', 'lekkers', '\'n boek'], 'Hy het brood nodig.'),
    k(2, 'Lebo: Mag ek saamkom? Wat vra Lebo?', 'of sy saam kan gaan', ['of sy tuis kan bly', 'vir geld om te koop', 'vir \'n boek van Neo'], 'Sy vra of sy saam mag kom.'),
    k(2, 'Neo: Ja, kom! Wat sê Neo vir Lebo?', 'Ja, sy kan saamkom.', ['Nee, bly hier.', 'Ek weet nie.', 'Gaan asseblief huis toe.'], 'Hy sê ja.'),
    k(2, 'Wie is die karakters in die gesprek?', 'Lebo en Neo', ['Neo en die bakker', 'Lebo en Ouma', 'Neo en die hond'], 'Lebo en Neo praat.'),
    k(3, 'Lebo (glimlag): Dankie! Wat sê die woord tussen hakies?', 'hoe Lebo dit sê', ['wie Neo is', 'waar die winkel is', 'watter dag dit is'], 'Hakies sê vir die speler wat om te doen.'),
    k(3, 'Watter een is soos \'n gesprek geskryf?', 'Zola: Ek is honger.', ['Ek is honger Zola.', 'Honger: Ek is Zola.', 'Zola ek is. Honger.'], 'Die naam kom eerste, dan \'n dubbelpunt.'),
    k(3, 'Hoeveel sprekers is daar? Mia: Hallo! Tom: Hallo! Mia: Kom ons speel. Tom: Ja!', '2', ['1', '3', '4'], 'Mia en Tom.'),
    k(3, 'Tom (hartseer): Ek het my bal verloor. Hoe voel Tom?', 'hartseer', ['bly', 'kwaad', 'slaperig'], 'Hartseer wys hoe hy voel.'),
    k(3, '\'n Toneelstuk het karakters en ...', 'woorde om te sê', ['\'n resep vir koek', '\'n prys vir \'n kaartjie', '\'n kaart van die dorp'], 'Karakters het woorde om te sê.'),
    k(4, 'Mia: Waar is my hoed? Tom: Dit is op die bed. Wie weet waar die hoed is?', 'Tom', ['Mia', 'niemand', 'die hoed'], 'Tom sê vir Mia.'),
    k(4, 'Watter sin is NIE in \'n gesprek nie?', 'Eendag was daar \'n koning.', ['Mia: Ek is hier by die huis.', 'Tom: Ek ook, ek is hier.', 'Zola (hard): Stop dit nou!'], 'Dit is \'n storiesin, nie iemand wat praat nie.'),
    k(4, 'Pa (kwaad): Wie het die koppie gebreek? Hoe praat Pa?', 'op \'n kwaai manier', ['op \'n bly manier', 'op \'n slaperige manier', 'baie sag en stil'], 'Kwaad wys hoe Pa praat.'),
    k(5, 'Sit in volgorde: 1 Neo: Ja! 2 Lebo: Mag ek saamkom? 3 Lebo: Hallo.', '3, 2, 1', ['1, 2, 3', '2, 1, 3', '3, 1, 2'], 'Hallo, dan die vraag, dan die antwoord.'),
  ],
};

const RAAISELS: Unit = {
  id: 'afrikaans-g-raaisels',
  title: B('Raaisels', 'Riddles'),
  blurb: B('Lees die leidrade en raai.', 'Read the clues and guess.'),
  pic: 'puzzle-piece',
  ages: ['6-8'],
  caps: [cap(1, 4, 'Listening and Speaking: riddles and jokes'), cap(2, 2, 'Listening and Speaking: riddles and jokes'), cap(3, 4, 'Listening and Speaking: jokes and riddles')],
  pages: [
    pg('\'n Raaisel', '\'n Raaisel gee leidrade. Jy raai die antwoord. Ek val uit die lug. Ek maak plasse. Ek is nie \'n voël nie. Wat is ek? Reën!', { pic: 'cloud-with-rain' }),
    pg('Gebruik die leidrade', 'Lees al die leidrade. Ek is geel. Ek is soet. Ape hou van my. Jy skil my. Wat is ek? \'n Piesang! Elke leidraad help.', { pic: 'banana' }),
    pg('Maak jou eie', 'Kies iets. Skryf drie leidrade. Moenie die naam sê nie. Jou maat moet raai.', { pic: 'light-bulb', fun: '\'n Goeie raaisel het leidrade wat almal sin maak.' }),
  ],
  asks: [
    k(1, 'Ek val uit die lug. Ek maak plasse. Wat is ek?', 'reën', ['\'n voël', '\'n boek', '\'n bus'], 'Reën val en maak plasse.', 'cloud-with-rain'),
    k(1, 'Ek is geel en soet. Ape hou van my. Wat is ek?', '\'n piesang', ['\'n suurlemoen', '\'n peer', '\'n skoen'], 'Jy skil \'n piesang.', 'banana'),
    k(1, 'Wat gee \'n raaisel vir jou?', 'leidrade', ['pryse', '\'n kaart', '\'n resep'], '\'n Raaisel gee leidrade.'),
    k(1, 'Wat doen jy met \'n raaisel?', 'die antwoord raai', ['dit verf', 'dit eet', 'daarmee hardloop en spring'], 'Jy raai die antwoord.'),
    k(2, 'Ek het bladsye. Jy lees my. Ek kan nie vlieg nie. Wat is ek?', '\'n boek', ['\'n voël', '\'n vliegtuig', '\'n bus'], '\'n Boek het bladsye.', 'books'),
    k(2, 'Jy dra my op jou kop. Ek hou die son weg. Wat is ek?', '\'n hoed', ['\'n kous', '\'n skoen', '\'n belt'], '\'n Hoed gaan op jou kop.', 'top-hat'),
    k(2, 'Ek het vier bene, maar kan nie loop nie. Jy sit op my. Wat is ek?', '\'n stoel', ['\'n hond', '\'n koei', '\'n gevaarlike leeu'], '\'n Stoel het vier bene.', 'chair'),
    k(2, 'Ek is warm en geel. Ek skyn bo in die lug. Wat is ek?', 'die son', ['die maan', '\'n ster', '\'n wolk'], 'Die son skyn bedags.', 'sun'),
    k(2, 'Ek het \'n slurp, maar is nie \'n boom nie. Ek is groot en grys. Wat is ek?', '\'n olifant', ['\'n beer', '\'n motor', '\'n klein muisie'], '\'n Olifant het \'n slurp.', 'elephant'),
    k(3, 'Ek zoem en maak heuning. Wat is ek?', '\'n by', ['\'n vlieg', '\'n vlermuis', '\'n mier'], '\'n By zoem en maak heuning.', 'honeybee'),
    k(3, 'Ek lê eiers en sê tok-tok. Wat is ek?', '\'n hen', ['\'n koei', '\'n hond', '\'n by'], '\'n Hen lê eiers.', 'chicken'),
    k(3, 'Ek het blomblare en ruik soet. Bye besoek my. Wat is ek?', '\'n blom', ['\'n klip', '\'n lepel', '\'n muur'], 'Bye besoek blomme.', 'tulip'),
    k(3, 'Ek is wit en koud. Kinders maak \'n man van my. Wat is ek?', 'sneeu', ['sand', 'sout', 'suiker'], 'Jy kan \'n sneeuman maak.', 'snowman'),
    k(3, 'Ek blaf. Ek swaai my stert. Ek pas die huis op. Watter leidraad wys dit is \'n dier?', 'Ek blaf', ['Ek pas op', 'Ek is geel', 'Ek is warm'], 'Net diere blaf.', 'dog'),
    k(4, 'Ek is koud. Ek kom uit die vrieskas. Ek is nie warm nie. Watter antwoord kan dit NIE wees nie?', '\'n kers', ['ys', 'bevrore groente', 'bevrore ertjies'], '\'n Kers is nie koud nie.'),
    k(4, 'Ek het wysters, maar nie hande nie. Ek vertel die tyd. Wat is ek?', '\'n horlosie', ['\'n liniaal', '\'n pen', '\'n klok-bord'], '\'n Horlosie het wysters.', 'alarm-clock'),
    k(4, 'Ek is nat en blou. Visse swem in my. Wat is ek?', 'die see', ['die berg', 'die lug', '\'n tafel'], 'Visse swem in die see.', 'water-wave'),
    k(5, 'Jy sien my in water. Ek word nie nat nie. Ek lyk soos jy. Wat is ek?', '\'n weerkaatsing', ['\'n vis', '\'n klip', '\'n boot op die water'], '\'n Weerkaatsing lyk soos jy en is nie nat nie.'),
  ],
};

const NUUS: Unit = {
  id: 'afrikaans-g-nuusberig',
  title: B('\'n Nuusberig', 'A newspaper report'),
  blurb: B('Wie, wat, waar en wanneer?', 'Who, what, where and when?'),
  pic: 'newspaper',
  ages: ['6-8'],
  caps: [cap(3, 4, 'Reading and Viewing: newspaper articles'), cap(3, 4, 'Writing: a short newspaper report (nuusberig)')],
  pages: [
    pg('Die opskrif', '\'n Nuusberig het \'n opskrif. Die opskrif is groot en kort. Dit sê waaroor die berig gaan. LEEUS WEN DIE WEDSTRYD.', { pic: 'newspaper' }),
    pg('Die berig', 'Op Saterdag het die Leeus die Arende 3-1 geklop by Hillview Laerskool. Neo het twee doele aangeteken. Die skare het hard gejuig. \'n Goeie berig sê wie, wat, waar en wanneer.', { pic: 'soccer-ball' }),
    pg('Prent en byskrif', '\'n Prent het \'n byskrif. \'n Byskrif is \'n kort reël onder die prent. Dit sê wie of wat ons sien. Neo skop die laaste doel.', { pic: 'framed-picture' }),
  ],
  asks: [
    k(1, 'Wat staan bo-aan \'n nuusberig?', 'die opskrif', ['die prys', 'die resep', 'die einde van die berig'], 'Die opskrif staan bo-aan.'),
    k(1, 'Die opskrif is ...', 'groot en kort', ['klein en lank', '\'n lang storie', '\'n getal'], '\'n Opskrif is groot en kort.'),
    k(1, '\'n Byskrif staan onder \'n ...', 'prent', ['gedig', 'kaart', 'koppie'], '\'n Byskrif staan onder \'n prent.'),
    k(1, 'Waar lees ons \'n nuusberig?', 'in \'n koerant', ['in \'n pot', 'in \'n skoen', 'op \'n busenjin'], 'Berigte staan in koerante.'),
    k(2, 'Die Leeus het die Arende geklop. Wie het gewen?', 'die Leeus', ['die Arende', 'Neo', 'die skare'], 'Die Leeus het die Arende geklop.'),
    k(2, 'Neo het twee doele aangeteken. Hoeveel doele het Neo aangeteken?', 'twee', ['een', 'drie', 'vier'], 'Neo het twee aangeteken.'),
    k(2, 'Die wedstryd was by Hillview Laerskool. Waar was die wedstryd?', 'by Hillview Laerskool', ['by die strand', 'op \'n plaas', 'by die dieretuin in die stad'], 'Dit was by Hillview Laerskool.'),
    k(2, 'Die wedstryd was op Saterdag. Wanneer was die wedstryd?', 'op Saterdag', ['op Maandag', 'op Vrydagmiddag', 'op Sondag'], 'Dit was op Saterdag.'),
    k(2, 'Die Leeus het 3-1 gewen. Hoeveel doele het die Arende aangeteken?', '1', ['3', '2', '0'], 'Die telling was 3-1.'),
    k(3, 'Watter opskrif pas by die berig?', 'LEEUS WEN DIE WEDSTRYD', ['ARENDE WEN DIE GROOT BEKER', 'REËN KOM NA DIE DORP', 'NUWE WINKEL OOP'], 'Die berig gaan oor die Leeus wat wen.'),
    k(3, 'Watter byskrif pas by \'n foto van Neo wat \'n doel skop?', 'Neo skop die laaste doel.', ['\'n Rooi motor in die straat.', 'Ouma bak brood in die kombuis.', 'Die son sak oor die see.'], 'Die byskrif sê wat ons sien.'),
    k(3, 'Die skare het hard gejuig. Wat het die skare gedoen?', 'bly geskree', ['huis toe gegaan', 'aan die slaap geraak', 'stil gehuil'], 'Gejuig beteken bly geskree.'),
    k(3, 'Watter vraag beantwoord \'n berig?', 'Wie het wat gedoen?', ['Wat is jou naam?', 'Hou jy van koek?', 'Mag ek met julle speel?'], '\'n Berig sê wie wat gedoen het.'),
    k(3, 'Watter sin is \'n feit in die berig?', 'Die Leeus het 3-1 gewen.', ['Die Leeus is die beste.', 'Die wedstryd was vervelig.', 'Die Arende was hartseer.'], 'Die telling kan jy nagaan.'),
    k(4, 'Watter deel sê WANNEER? \'n Brand het \'n skuur in Soweto op Dinsdag verwoes.', 'op Dinsdag', ['\'n skuur', 'in Soweto', '\'n groot brand'], 'Op Dinsdag sê wanneer.'),
    k(4, 'Watter deel sê WAAR? \'n Brand het \'n skuur in Soweto op Dinsdag verwoes.', 'in Soweto', ['op Dinsdag', '\'n brand', 'verwoes'], 'In Soweto sê waar.'),
    k(4, 'Watter opskrif pas by: Mia het Vrydag die skool se spelwedstryd gewen?', 'MIA WEN SPELWEDSTRYD', ['\'N GROOT DAG VIR ALMAL BY DIE SKOOL', 'SPEL', 'WOORDE'], 'Dit sê wie en wat in \'n paar woorde.'),
    k(5, 'Hoekom is \'n opskrif kort?', 'om die nuus gou te vertel', ['om die bladsy vol te maak', 'om die nuus weg te steek', 'om \'n gedig te maak'], 'Mense sien die nuus met een kyk.'),
  ],
};

export const UNITS_AFRIKAANS53: Unit[] = [VOORSPEL, VOLGORDE, PROBLEEM, GEDIGTE, ADVERTENSIES, INLIGTING, GESPREK, RAAISELS, NUUS];
