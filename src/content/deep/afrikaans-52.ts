// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 1-3), units 52+, ages 6-8 only: coverage gap-fill.
// Lees en kyk: dele van 'n boek, baie kort stories vir Graad 1, 2 en 3, feitetekste, hoofgedagte en titel.
// Die vraagteks herhaal die sin wat dit nodig het, want vrae word sonder die les gewys.
import { B, type Ask, type Both, type CapsRef, type Page, type Unit } from './kit';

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
const pg = (title: string, text: string, extra: { pic?: string; fun?: string } = {}): Page => ({
  title: T(title),
  text: T(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: T(extra.fun) } : {}),
});
const AF = 'Afrikaans Huistaal';
const cap = (grade: number, term: CapsRef['term'], topic: string): CapsRef => ({ grade, term, subject: AF, topic });

const BOEK: Unit = {
  id: 'afrikaans-g-boek-dele',
  title: B('Die dele van \'n boek', 'The parts of a book'),
  blurb: B('Omslag, titel, skrywer en inhoudsopgawe.', 'Cover, title, writer and table of contents.'),
  pic: 'open-book',
  ages: ['6-8'],
  caps: [cap(1, 1, 'Reading and Viewing: concepts of print and book handling (omslag, voorblad, agterblad, titel)'), cap(3, 2, 'Reading and Viewing: inhoudsopgawe, indeks, bladsynommers')],
  pages: [
    pg('Voor op die boek', 'Die omslag is die buitekant van die boek. Die titel is die naam van die boek. Die skrywer het die boek geskryf.', { pic: 'closed-book' }),
    pg('Binne in die boek', 'Elke bladsy het \'n nommer. Die inhoudsopgawe is \'n lys voor in die boek. Dit wys die hoofstukke en hulle bladsynommers.', { pic: 'bookmark-tabs' }),
    pg('Hoe ons lees', 'Ons lees van links na regs en van bo na onder. Tussen woorde is daar \'n spasie. Die indeks agter in die boek lys woorde van A tot Z.', { pic: 'open-book' }),
  ],
  asks: [
    k(1, 'Waar staan die titel van \'n boek?', 'op die omslag', ['op die laaste bladsy', 'in die middel', 'op die rug van jou hand'], 'Die titel staan op die omslag.'),
    k(1, 'Die naam van die boek is die ...', 'titel', ['skrywer', 'bladsy', 'indeks'], 'Die titel is die naam van die boek.'),
    k(1, 'Wie het die boek geskryf?', 'die skrywer', ['die leser', 'die bakker', 'die bestuurder'], 'Die skrywer skryf die boek.'),
    k(1, 'In watter rigting lees ons?', 'van links na regs', ['van regs na links', 'van onder na bo', 'van agter na voor'], 'Ons lees van links na regs.'),
    k(2, 'Wat wys die inhoudsopgawe?', 'die hoofstukke', ['die prys', 'die skrywer se huis', 'die laaste woord'], 'Dit wys die hoofstukke en bladsynommers.'),
    k(2, 'Wat is tussen woorde?', '\'n spasie', ['\'n komma', '\'n prent', '\'n nommer'], 'Tussen woorde laat ons \'n spasie.'),
    k(2, 'Wat vertel die bladsynommer?', 'op watter bladsy jy is', ['hoe oud die boek al is', 'wie die skrywer van die boek is', 'wat die titel van die boek is'], 'Dit wys op watter bladsy jy is.'),
    k(2, 'Waar is die inhoudsopgawe?', 'voor in die boek', ['agter in die boek', 'op die omslag se agterkant', 'oral'], 'Die inhoudsopgawe is voor in die boek.'),
    k(2, 'Die indeks is \'n lys woorde van A tot Z. Waar is dit?', 'agter in die boek', ['voor in die boek', 'op die voorblad van die boek', 'in die titel'], 'Die indeks is agter in die boek.'),
    k(3, 'Voëls bladsy 8, Paddas bladsy 3, Visse bladsy 12. Op watter bladsy is Visse?', '12', ['3', '8', '15'], 'Visse is op bladsy 12.', 'fish'),
    k(3, 'Katte bladsy 2, Honde bladsy 6, Perde bladsy 10. Wat is op bladsy 6?', 'Honde', ['Katte', 'Perde', 'Visse'], 'Honde is op bladsy 6.'),
    k(3, 'Hoeveel woorde is daar? Ek sien \'n kat.', '4', ['2', '3', '5'], 'Ek, sien, \'n, kat.'),
    k(3, 'Wat is \'n opskrif?', 'die naam bo \'n storie of deel', ['die laaste sin van \'n boek en storie', 'die nommer van \'n bladsy in \'n boek', 'die prys van \'n boek in die winkel'], '\'n Opskrif staan bo \'n storie of deel.'),
    k(3, 'Op die omslag is \'n leeu. Waaroor kan die boek gaan?', 'oor \'n leeu', ['oor \'n motor', 'oor \'n bakker', 'oor \'n ruimtereis'], 'Die prent gee \'n leidraad.', 'lion'),
    k(4, 'Hoofstuk 1 begin op bladsy 4. Hoofstuk 2 begin op bladsy 12. Hoeveel bladsye is hoofstuk 1?', '8', ['4', '6', '12'], '12 min 4 is 8.'),
    k(4, 'Waar kyk jy om te sien op watter bladsy \'n hoofstuk begin?', 'in die inhoudsopgawe', ['op die omslag van die boek', 'by die skrywer', 'in die titel'], 'Die inhoudsopgawe wys dit.'),
    k(4, 'Die indeks het: aap, bok, kat, perd. Watter woord kom eerste?', 'aap', ['bok', 'kat', 'perd'], 'A kom voor b in die alfabet.'),
    k(5, 'Hoekom is dit goed om die inhoudsopgawe te gebruik?', 'jy vind gou wat jy soek', ['jy hoef nie te lees nie', 'die boek is dan dikker', 'jy sien die skrywer se foto'], 'Dit wys vinnig waar iets is.'),
  ],
};

const STORIE1: Unit = {
  id: 'afrikaans-g-storie-gr1',
  title: B('Klein stories: Graad 1', 'Tiny stories: Grade 1'),
  blurb: B('Lees drie baie kort stories en antwoord.', 'Read three very short stories and answer.'),
  pic: 'hatching-chick',
  ages: ['6-8'],
  caps: [cap(1, 1, 'Reading and Viewing: listens to and discusses a story'), cap(1, 2, 'Reading and Viewing: main idea and main characters'), cap(1, 3, 'Reading and Viewing: sequence and cause and effect')],
  pages: [
    pg('Sipho se hen', 'Sipho het \'n hen. Die hen is bruin. Sy sit in \'n boks. Die hen het \'n eier.', { pic: 'hatching-chick' }),
    pg('Die nat dag', 'Dit is \'n nat dag. Mia het \'n groot sambreel. Sy spring in \'n plas. Plons! Haar sokkies is nat. Mia lag.', { pic: 'umbrella-with-rain-drops' }),
    pg('Ouma se pot', 'Ouma het \'n groot pot. Sy gooi water in. Dan gooi sy rys in. Die rys word warm. Ons eet dit met \'n lepel.', { pic: 'cooked-rice' }),
  ],
  asks: [
    k(1, 'Sipho het \'n hen. Wat het Sipho?', '\'n hen', ['\'n hond', '\'n kat', '\'n bok'], 'Sipho het \'n hen.', 'hatching-chick'),
    k(1, 'Die hen is bruin. Watter kleur is die hen?', 'bruin', ['swart', 'wit', 'rooi'], 'Die hen is bruin.'),
    k(1, 'Die hen sit in \'n boks. Waar sit die hen?', 'in \'n boks', ['op \'n stoel', 'in \'n boom', 'op \'n bed'], 'Sy sit in \'n boks.'),
    k(1, 'Mia het \'n groot sambreel. Wat het Mia?', '\'n sambreel', ['\'n vlieër', '\'n bal', '\'n hoed en jas'], 'Mia het \'n groot sambreel.', 'umbrella-with-rain-drops'),
    k(2, 'Mia spring in \'n plas. Plons! Wat is nat?', 'haar sokkies', ['haar boek', 'haar hoed', 'haar skooltas'], 'Haar sokkies is nat.'),
    k(2, 'Ouma gooi water in. Dan gooi sy rys in. Wat gaan eerste in?', 'water', ['rys', '\'n lepel', 'sout'], 'Die water gaan eerste in.'),
    k(2, 'Ouma het \'n groot pot. Wat het Ouma?', '\'n groot pot', ['\'n groot sak', '\'n groot hoed', '\'n groot hond'], 'Ouma het \'n groot pot.'),
    k(2, 'Ons eet die rys met \'n lepel. Waarmee eet ons?', '\'n lepel', ['\'n stok', '\'n koppie', '\'n hand'], 'Ons gebruik \'n lepel.', 'spoon'),
    k(2, 'Wie is in die storie Die nat dag?', 'Mia', ['Sipho', 'Ouma', 'Zola'], 'Mia is die meisie in die storie.'),
    k(3, 'Dit is \'n nat dag. Hoe is die weer?', 'reënerig', ['sonnig', 'winderig', 'warm'], '\'n Nat dag beteken reën.', 'cloud-with-rain'),
    k(3, 'Mia spring in \'n plas. Hoekom is haar sokkies nat?', 'Die plas is nat.', ['Sy is baie koud.', 'Sy is baie warm.', 'Die son skyn helder.'], '\'n Plas het water in.'),
    k(3, 'Watter titel pas by die storie oor die hen?', 'Sipho se hen', ['Die nat dag', 'Ouma se pot', '\'n Groot sambreel'], 'Die storie gaan oor Sipho en sy hen.'),
    k(3, 'Mia lag. Hoe voel Mia?', 'bly', ['hartseer', 'kwaad', 'bang'], 'Ons lag as ons bly is.', 'grinning-face'),
    k(3, 'Die hen het \'n eier. Wat kan eendag uitkom?', '\'n kuiken', ['\'n hondjie', '\'n vis', '\'n padda'], '\'n Eier van \'n hen word \'n kuiken.', 'baby-chick'),
    k(4, 'Ouma gooi rys in. Die rys word warm. Wat maak Ouma?', '\'n warm maaltyd', ['\'n koue drankie', '\'n koek', '\'n toebroodjie'], 'Sy kook rys.'),
    k(4, 'Wat gebeur laaste in Ouma se pot?', 'Ons eet die rys.', ['Sy gooi water in.', 'Sy gooi rys in.', 'Die pot is leeg.'], 'Ons eet as die rys gaar is.'),
    k(4, 'Mia het \'n sambreel en daar is \'n plas. Wat sal sy doen?', 'in die reën speel', ['gaan slaap', 'middagete eet', '\'n lang boek lees'], 'Sy spring in die plas.'),
    k(5, 'Watter sin is NIE in die stories nie?', 'Die kat sit op die mat.', ['Die hen is bruin.', 'Mia lag.', 'Ons eet dit met \'n lepel.'], 'Daar is geen kat in die stories nie.'),
  ],
};

const STORIE2: Unit = {
  id: 'afrikaans-g-storie-gr2',
  title: B('Kort stories: Graad 2', 'Short stories: Grade 2'),
  blurb: B('Drie stories met wie, wat, waar en hoekom.', 'Three stories with who, what, where and why.'),
  pic: 'running-shoe',
  ages: ['6-8'],
  caps: [cap(2, 1, 'Reading and Viewing: key details and sequence'), cap(2, 2, 'Reading and Viewing: main characters, setting and cause and effect'), cap(2, 4, 'Reading and Viewing: opinions with reasons')],
  pages: [
    pg('Die verlore skoen', 'Neo maak klaar vir skool. Hy kan sy linkerskoen nêrens kry nie. Hy soek onder sy bed en agter die deur. Uiteindelik kry hy dit in die tuin. Die hond het dit! Neo lag en trek dit aan.', { pic: 'running-shoe' }),
    pg('Ouma se tuin', 'Elke oggend gooi Ouma water op haar tuin. Sy kweek pampoen, spinasie en tamaties. Verlede week was die tamaties groen. Nou is hulle rooi en ryp. Vandag het Ouma ses tamaties gepluk.', { pic: 'tomato' }),
    pg('Die groot wedstryd', 'Lebo speel sokker vir haar skool. Op Saterdag het dit gereën en die veld was modderig. Lebo het gegly, maar sy het opgestaan en \'n doel aangeteken. Haar span het twee teen een gewen.', { pic: 'soccer-ball' }),
  ],
  asks: [
    k(1, 'Neo kan sy linkerskoen nêrens kry nie. Wat kan Neo nie kry nie?', 'sy linkerskoen', ['sy hoed', 'sy swart skooltas', 'sy groen trui'], 'Die storie sê sy linkerskoen.', 'running-shoe'),
    k(1, 'Neo kry sy skoen in die tuin. Waar kry hy dit?', 'in die tuin', ['onder die bed', 'agter die deur', 'in die motor'], 'Hy kry dit in die tuin.'),
    k(1, 'Ouma gooi elke oggend water op haar tuin. Wanneer doen sy dit?', 'elke oggend', ['elke nag', 'elke Sondag', 'elke tweede dag'], 'Sy doen dit elke oggend.'),
    k(1, 'Ouma het ses tamaties gepluk. Hoeveel het sy gepluk?', 'ses', ['vier', 'tien', 'twee'], 'Die storie sê ses.'),
    k(2, 'Wie het die skoen gehad?', 'die hond', ['die kat', 'Ouma', 'die juffrou'], 'Die hond het dit!', 'dog'),
    k(2, 'Verlede week was die tamaties groen. Watter kleur is hulle nou?', 'rooi', ['blou', 'wit', 'swart'], 'Nou is hulle rooi en ryp.', 'tomato'),
    k(2, 'Dit het op Saterdag gereën. Hoe was die veld?', 'modderig', ['droog', 'stowwerig', 'yskoud'], 'Die veld was modderig.'),
    k(2, 'Haar span het twee teen een gewen. Watter span het gewen?', 'Lebo se span', ['die ander span', 'niemand', 'Neo se span'], 'Lebo se span het gewen.'),
    k(2, 'Waar soek Neo eerste? Hy soek onder sy bed en agter die deur.', 'onder sy bed', ['agter die deur', 'in die tuin', 'in die motor'], 'Onder sy bed kom eerste.'),
    k(3, 'Neo lag toe hy sy skoen kry. Hoekom lag hy?', 'Die hond het dit gehad.', ['Hy was baie kwaad.', 'Hy was laat vir die skool.', 'Hy was hartseer.'], 'Dit was snaaks dat die hond die skoen gehad het.'),
    k(3, 'Die tamaties is rooi en ryp. Wat beteken ryp?', 'reg om te eet', ['te klein', 'nog hard', 'baie droog en oud'], 'Ryp vrugte is reg om te eet.'),
    k(3, 'Lebo het gegly, maar sy het opgestaan. Watter soort meisie is Lebo?', 'dapper', ['lui', 'selfsugtig', 'onbeskof'], 'Sy het nie opgegee nie.'),
    k(3, 'Watter titel pas by die storie oor Ouma?', 'Ouma se tuin', ['Die verlore skoen', 'Die groot wedstryd', '\'n Reënerige dag'], 'Die storie gaan oor Ouma en haar tuin.'),
    k(3, 'Waar is Ouma as sy tamaties pluk?', 'in haar tuin', ['by die skool', 'by die see', '\'n winkel in die dorp'], 'Die tamaties groei in haar tuin.'),
    k(4, 'Wat het eerste gebeur? Neo het onder sy bed gesoek. Neo het sy skoen aangetrek.', 'Hy het onder sy bed gesoek.', ['Hy het sy skoen weer aangetrek.', 'Hy het gelag.', 'Hy het skool toe gegaan.'], 'Hy moes dit eers kry voor hy dit aantrek.'),
    k(4, 'Die tamaties was groen en nou is hulle rooi. Wat het met hulle gebeur?', 'Hulle het ryp geword.', ['Hulle het kleiner geword.', 'Hulle het vrot geword.', 'Hulle is weggeneem.'], 'Hulle het met tyd ryp geword.'),
    k(4, 'Lebo het \'n doel aangeteken. Dink jy sy was bly?', 'ja, haar span het gewen', ['nee, dit het gereën', 'nee, sy het gegly en geval', 'ons kan nie weet nie'], 'Sy het geskop en haar span het gewen.'),
    k(5, 'Die veld was modderig. Hoekom het Lebo gegly?', 'Modder is glad.', ['Sy was moeg.', 'Sy was lank.', 'Sy het geen skoene gehad nie.'], 'Modder is nat en glad.'),
  ],
};

const STORIE3: Unit = {
  id: 'afrikaans-g-storie-gr3',
  title: B('Stories wat jou laat dink: Graad 3', 'Stories that make you think: Grade 3'),
  blurb: B('Lees tussen die reëls en gee jou mening.', 'Read between the lines and give your opinion.'),
  pic: 'purse',
  ages: ['6-8'],
  caps: [cap(3, 1, 'Reading and Viewing: main idea and main characters'), cap(3, 3, 'Reading and Viewing: storyline and opinion with reasons'), cap(3, 4, 'Reading and Viewing: characters, storyline and values')],
  pages: [
    pg('Die eerlike seun', 'Kabelo het \'n beursie buite die hoekwinkel gekry. Daarin was R50 en \'n kaartjie met \'n foonnommer. Hy was honger en kon \'n vetkoek koop. Maar die beursie was nie syne nie. Hy het dit vir Mevrou Naidoo in die winkel gegee. "Dit is myne," het sy gesê. "Jy is \'n eerlike seun."', { pic: 'purse' }),
    pg('Die storm', 'Donker wolke het oor die heuwels gerol. Pule en sy suster Lindi was ver van die huis af. Die wind het gehuil en groot druppels het geval. "Hardloop!" het Pule geskree. Hulle het in \'n grot gaan skuil en dig bymekaar gesit. Weerlig het geflits, maar hulle was droog. Ná die storm was daar \'n reënboog.', { pic: 'cloud-with-lightning' }),
    pg('Skilpad en die maroela', 'Skilpad wou die ryp maroelas hê, maar hy kon nie in die boom klim nie. Aap het gelag. "Te stadig!" Skilpad het nie kwaad geword nie. Hy het onder die boom gewag. Toe die wind waai, het die ryp vrugte geval. Skilpad het gesmul tot hy vol was.', { pic: 'turtle' }),
  ],
  asks: [
    k(1, 'Kabelo het \'n beursie gekry. Waar het hy dit gekry?', 'buite die hoekwinkel', ['in die tuin by die huis', 'by die skool op die veld', 'in \'n taxi na die dorp'], 'Hy het dit buite die hoekwinkel gekry.', 'purse'),
    k(1, 'Pule en Lindi het in \'n grot geskuil. Waar het hulle geskuil?', 'in \'n grot', ['in \'n motor', 'in \'n winkel', 'in \'n boom'], 'Hulle het in \'n grot geskuil.'),
    k(1, 'Skilpad wou die ryp maroelas hê. Wat wou Skilpad hê?', 'die vrugte', ['die aap', 'die wind', 'die hele boom'], 'Hy wou die maroelavrugte hê.'),
    k(1, 'Ná die storm was daar \'n reënboog. Wat het ná die storm gekom?', '\'n reënboog', ['\'n grot', '\'n aap', 'nog \'n storm'], '\'n Reënboog het ná die storm gekom.', 'rainbow'),
    k(2, 'Kabelo was honger. Wat kon hy met R50 koop?', '\'n vetkoek', ['\'n motor', '\'n huis', '\'n fiets en \'n bal'], 'Die storie sê hy kon \'n vetkoek koop.'),
    k(2, 'Wie se beursie was dit?', 'Mevrou Naidoo s\'n', ['Kabelo s\'n', 'Pule s\'n', 'Lindi en Pule s\'n'], '"Dit is myne," het sy gesê.'),
    k(2, 'Aap het gelag en gesê "Te stadig!" Vir wie het hy gelag?', 'vir Skilpad', ['vir Pule', 'vir Kabelo', 'vir Mevrou Naidoo'], 'Hy het vir Skilpad gelag.'),
    k(2, 'Pule het "Hardloop!" geskree. Hoekom het hy geskree?', 'Die storm het gekom.', ['Hy het \'n grot gesien.', 'Hy het sy beursie verloor.', 'Hy was baie honger.'], 'Groot druppels het begin val.'),
    k(3, 'Kabelo het die beursie teruggegee. Wat wys dit?', 'Hy is eerlik.', ['Hy is gierig.', 'Hy is onbeskof.', 'Hy is lui.'], '\'n Eerlike mens gee terug wat nie syne is nie.'),
    k(3, 'Skilpad het nie kwaad geword nie. Watter soort dier is hy?', 'kalm en geduldig', ['kwaad en luidrugtig', 'vinnig en lawaaierig', 'skaam en \'n bietjie bang'], 'Hy het rustig gewag.'),
    k(3, 'Die wind het gehuil. Wat beteken gehuil hier?', 'baie hard gewaai', ['heeltemal opgehou', 'baie lekker geruik', 'so koud geword'], 'Die wind het hard gewaai.'),
    k(3, 'Hoekom het die maroelas geval?', 'Die wind het gewaai.', ['Aap het hulle gegooi.', 'Skilpad het geklim.', 'Dit het gereën.'], 'Die wind het die boom geskud.'),
    k(3, 'Watter titel pas by die storie oor Pule en Lindi?', 'Die storm', ['Die eerlike seun', 'Die hoekwinkel', 'Maroelas'], 'Die storie gaan oor \'n storm.'),
    k(4, 'Hoekom was Kabelo se keuse moeilik?', 'Hy was honger en het geen geld gehad nie.', ['Hy was haastig om huis toe te gaan.', 'Hy kon nie die kaartjie met die nommer lees nie.', 'Hy was moeg en wou gaan slaap.'], 'Hy kon kos gekoop het, maar het eerlik gebly.'),
    k(4, 'Die maroelas het geval. Hoekom het Aap honger gebly?', 'Hy het in die takke gebly.', ['Hy was te vol om te eet.', 'Hy het in die son geslaap.', 'Hy hou nie van maroelas nie.'], 'Skilpad het onder die boom gewag waar die vrugte geval het.'),
    k(4, 'Wat sal Mevrou Naidoo waarskynlik volgende doen?', 'weer dankie sê', ['vir hom skree', 'die polisie bel', 'die winkel toemaak en huis toe gaan'], 'Sy was bly om haar beursie terug te kry.'),
    k(4, 'Wat kan ons uit die storie van Skilpad leer?', 'Geduld kan beloon word.', ['Ape is altyd gemeen.', 'Skilpaaie kan in bome klim.', 'Maroelas is baie suur.'], 'Om rustig te wag het hom die vrugte gegee.'),
    k(5, 'Pule en Lindi het droog gebly. Hoekom?', 'Hulle het in \'n grot geskuil.', ['Die reën het skielik opgehou.', 'Hulle het groot sambrele gehad.', 'Hulle het so vinnig huis toe gegaan.'], 'Die grot het hulle beskerm.', 'cloud-with-rain'),
  ],
};

const FEITE: Unit = {
  id: 'afrikaans-g-feite-lees',
  title: B('Feite lees', 'Reading facts'),
  blurb: B('Pikkewyne, kremetartbome en Tafelberg.', 'Penguins, baobabs and Table Mountain.'),
  pic: 'penguin',
  ages: ['6-8'],
  caps: [cap(2, 4, 'Reading and Viewing: fiction and non-fiction'), cap(3, 2, 'Reading and Viewing: finds information in non-fiction (sleutelwoorde)'), cap(3, 4, 'Reading and Viewing: fiction and non-fiction texts')],
  pages: [
    pg('Brilpikkewyne', 'Brilpikkewyne woon by die see naby Kaapstad. Hulle kan nie vlieg nie, maar hulle swem baie vinnig. Hulle eet klein visse. Hulle roep soos \'n donkie.', { pic: 'penguin' }),
    pg('Die kremetartboom', 'Die kremetartboom groei in Limpopo. Sy stam is baie dik en kan water bêre. In die winter het hy geen blare nie. Sommige kremetartbome leef meer as duisend jaar.', { pic: 'deciduous-tree' }),
    pg('Tafelberg', 'Tafelberg is in Kaapstad. Die bokant is plat. \'n Kabelkar ry mense boontoe. Soms lê \'n wolk soos \'n tafeldoek op die berg.', { pic: 'mountain' }),
  ],
  asks: [
    k(1, 'Brilpikkewyne woon naby Kaapstad. Waar woon hulle?', 'naby Kaapstad', ['naby Durban', 'naby Polokwane', 'naby Kimberley'], 'Hulle woon by die see naby Kaapstad.', 'penguin'),
    k(1, 'Pikkewyne kan nie vlieg nie. Wat doen hulle baie vinnig?', 'swem', ['hardloop', 'klim', 'spring'], 'Hulle swem baie vinnig.'),
    k(1, 'Die kremetartboom groei in Limpopo. Waar groei hy?', 'Limpopo', ['Gauteng', 'Vrystaat', 'Kaapstad'], 'Die teks sê Limpopo.'),
    k(1, 'Tafelberg se bokant is plat. Hoe lyk die bokant?', 'plat', ['skerp', 'rond', 'krom'], 'Die bokant is plat.', 'mountain'),
    k(2, 'Pikkewyne eet klein visse. Wat eet hulle?', 'klein visse', ['gras', 'brood', 'insekte en wurms'], 'Hulle eet klein visse.', 'fish'),
    k(2, 'Die kremetartboom se stam kan water bêre. Wat bêre dit?', 'water', ['sand', 'melk', 'saad en blare'], 'Die dik stam bêre water.'),
    k(2, '\'n Kabelkar ry mense boontoe. Wat ry mense na Tafelberg se bokant?', '\'n kabelkar', ['\'n trein', '\'n taxi', '\'n klein vliegtuig'], '\'n Kabelkar ry boontoe.'),
    k(2, 'In die winter het die kremetartboom geen blare nie. Wanneer het hy geen blare nie?', 'in die winter', ['in die somer', 'in die lente', 'die hele jaar'], 'Hy verloor sy blare in die winter.'),
    k(2, 'Die pikkewyn roep soos \'n donkie. Waarna klink sy roep?', '\'n donkie', ['\'n leeu', '\'n voël', '\'n blaffende hond'], 'Sy roep klink soos \'n donkie.'),
    k(3, 'Watter sin is \'n feit?', 'Pikkewyne eet klein visse.', ['Pikkewyne is die beste diere.', 'Pikkewyne is baie mooi.', 'Almal is lief vir pikkewyne.'], '\'n Feit kan jy nagaan. Die ander is menings.'),
    k(3, 'Watter sin is \'n mening?', 'Tafelberg is pragtig.', ['Tafelberg is in Kaapstad.', 'Die bokant is plat.', '\'n Kabelkar ry boontoe.'], 'Pragtig is wat iemand dink.'),
    k(3, 'Wat is \'n tafeldoek-wolk?', '\'n wolk op Tafelberg se bokant', ['\'n doek op \'n tafel in \'n kombuis', '\'n wolk wat oor die see hang', '\'n baie swart reënwolk'], 'Die wolk bedek die bokant soos \'n doek.'),
    k(3, 'Watter titel pas by die teks oor die kremetartboom?', 'Die kremetartboom', ['Pikkewyne by die see', 'Tafelberg', 'Visse in die see'], 'Die teks gaan oor die kremetartboom.'),
    k(3, 'Watter boek vertel ons van pikkewyne?', '\'n boek oor diere', ['\'n boek oor motors', '\'n boek oor kos maak', '\'n boek oor die ruimte'], '\'n Boek oor diere vertel van pikkewyne.'),
    k(4, '\'n Kremetartboom kan duisend jaar leef. Wat sê dit vir ons?', 'Hy is baie oud.', ['Hy is baie klein.', 'Hy groei vinnig.', 'Hy het vrugte.'], 'Duisend jaar is baie lank.'),
    k(4, 'Hoekom kan pikkewyne so vinnig swem?', 'Hulle het vlerke om mee te swem.', ['Hulle het baie lang bene om mee te swem.', 'Hulle het dik pelsjasse aan.', 'Hulle kan in die lug swem.'], 'Pikkewyne swem met hulle vlerke.'),
    k(4, 'Wat is waar van pikkewyne EN kremetartbome?', 'Hulle kom in Suid-Afrika voor.', ['Hulle het albei blare in die winter.', 'Hulle kan albei baie hoog vlieg.', 'Hulle eet albei klein visse.'], 'Albei kom in Suid-Afrika voor.'),
    k(5, 'Waar kyk jy om die bladsy oor kremetartbome te vind?', 'in die indeks', ['op die omslag', 'op die laaste bladsy', 'in die titel'], '\'n Indeks lys onderwerpe en bladsynommers.'),
  ],
};

const HOOFGEDAGTE: Unit = {
  id: 'afrikaans-g-hoofgedagte-titel',
  title: B('Hoofgedagte en titel', 'Main idea and title'),
  blurb: B('Waaroor gaan dit regtig?', 'What is it really about?'),
  pic: 'light-bulb',
  ages: ['6-8'],
  caps: [cap(1, 2, 'Reading and Viewing: main idea'), cap(2, 2, 'Listening and Speaking: main idea and details'), cap(3, 1, 'Listening and Speaking: is this the best title? why?')],
  pages: [
    pg('Die hoofgedagte', 'Die hoofgedagte is waaroor \'n teks meestal gaan. My hond Rex hou van water. Hy swem in die dam. Hy speel in die reën. Die hoofgedagte: Rex hou van water.', { pic: 'dog' }),
    pg('Besonderhede', 'Besonderhede vertel meer van die hoofgedagte. Rex swem in die dam. Rex speel in die reën. Dit is besonderhede oor Rex en water.', { pic: 'droplet' }),
    pg('Die beste titel', '\'n Titel gee die hoofgedagte in \'n paar woorde. "Rex hou van water" is \'n goeie titel. "Die dam" is te klein.', { pic: 'books' }),
  ],
  asks: [
    k(1, 'Wat is die hoofgedagte van \'n teks?', 'waaroor dit meestal gaan', ['die prys', 'die eerste letter van elke reël', 'die laaste woord op die bladsy'], 'Dit is waaroor die teks meestal gaan.'),
    k(1, 'Rex swem in die dam. Is dit \'n besonderheid?', 'ja', ['nee', 'dit is die titel', 'dit is \'n vraag'], 'Dit vertel meer oor Rex.'),
    k(1, '\'n Titel is ...', 'die naam van \'n teks', ['\'n punt aan die einde', 'die laaste bladsy', '\'n prent op die omslag'], '\'n Titel is die naam van \'n teks.'),
    k(1, 'My kat is sag. My kat is wit. My kat spin. Waaroor gaan die teks?', 'my kat', ['my pa', '\'n sagte bed', '\'n lang slaap'], 'Al die sinne gaan oor die kat.', 'cat'),
    k(2, 'Ek hou van reën. Reën laat plante groei. Reën vul die damme. Wat is die hoofgedagte?', 'Reën is goed.', ['Dit reën.', 'Ek hou van plante.', 'Dit is koud buite.'], 'Al die sinne sê hoekom reën goed is.', 'cloud-with-rain'),
    k(2, 'Zola het \'n fiets. Sy ry skool toe. Sy ry in die park. Wat is die hoofgedagte?', 'Zola ry op haar fiets.', ['Zola gaan skool toe.', 'Die park is groot.', 'Fietse is rooi.'], 'Elke sin gaan oor die fiets.', 'bicycle'),
    k(2, 'Watter titel pas? \'n Padda spring. \'n Padda swem. \'n Padda eet vlieë.', 'Alles oor paddas', ['\'n Vlieg in die dam', 'Spring en swem', 'Die groot dam'], 'Die titel sê waaroor die teks gaan.', 'frog'),
    k(2, 'Watter sin is \'n besonderheid? Visse woon in water. Visse het vinne.', 'Visse het vinne.', ['Diere is goed.', 'Ek hou van troeteldiere.', 'Water is nat en koud.'], 'Vinne is \'n besonderheid oor visse.', 'fish'),
    k(2, 'Watter titel pas by \'n teks oor \'n leeu?', 'Die leeu', ['Vleis', '\'n Boom', 'Slaap'], 'Dit noem waaroor die teks gaan.', 'lion'),
    k(3, 'Bye maak heuning. Bye bly in korwe. Bye vlieg van blom na blom. Wat is die hoofgedagte?', 'Bye', ['Eet', 'Blomme is rooi', 'Korwe is van hout'], 'Alles gaan oor bye.', 'honeybee'),
    k(3, 'Ons skool het \'n tuin. Ons kweek boontjies. Ons gooi elke dag water. Wat is die beste titel?', 'Ons skooltuin', ['Boontjies', 'Water elke dag', '\'n Groot dag by die skool'], 'Dit dek die hele teks.'),
    k(3, 'Watter sin hoort NIE? Ek is mal oor sokker. Ek speel op Saterdae. My ouma maak tee. Ek skop doele.', 'My ouma maak tee.', ['Ek is mal oor sokker.', 'Ek speel op Saterdae.', 'Ek skop doele.'], 'Die ander gaan oor sokker.', 'soccer-ball'),
    k(3, 'Watter titel is te klein vir \'n teks oor die hele plaas?', 'Die rooi hek', ['Lewe op die plaas', 'Ons plaas', '\'n Dag op die plaas'], 'Die hek is net een deel.'),
    k(3, 'Watter sin gee die hoofgedagte? Winter is koud. Ons dra truie. Ons drink warm sop.', 'Winter is koud.', ['Ons dra truie.', 'Ons drink warm sop.', 'Sop is baie warm.'], 'Die ander sinne is besonderhede.', 'snowflake'),
    k(4, 'Sipho het sy knie seergemaak. Ma het \'n pleister op gesit. Sipho het beter gevoel. Wat is die hoofgedagte?', 'Ma het Sipho gehelp.', ['Sipho hou van pleisters.', 'Knieë is seer.', 'Ma het \'n motor.'], 'Die teks gaan oor Ma wat help.'),
    k(4, '\'n Teks gaan oor hoe \'n saadjie groei. Wat is die beste titel?', 'Van saad tot plant', ['\'n Klein saadjie', 'In die grond', 'Die son en die reën'], 'Dit vertel die hele storie van groei.', 'seedling'),
    k(4, 'Watter besonderheid pas by die hoofgedagte Olifante is groot?', '\'n Olifant is groter as \'n motor.', ['Olifante woon in Afrika en Asië.', 'Olifante hou daarvan om in water te speel.', 'Babaolifante speel saam met hulle ma\'s.'], 'Dit wys hoe groot hulle is.', 'elephant'),
    k(5, 'Pikkewyne swem. Pikkewyne eet visse. Pikkewyne lê eiers. Watter hoofgedagte is TE GROOT?', 'Diere', ['Pikkewyne', 'Wat pikkewyne doen', 'Eiers'], 'Diere sluit baie ander diere in.', 'penguin'),
  ],
};

export const UNITS_AFRIKAANS52: Unit[] = [BOEK, STORIE1, STORIE2, STORIE3, FEITE, HOOFGEDAGTE];
