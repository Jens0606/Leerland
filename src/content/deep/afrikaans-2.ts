// Afrikaans (Huistaal) deep course, units 11 to 20: pronouns and numerals, prepositions, conjunctions,
// negation, word order, spelling (vowels, consonants, marks), synonyms and antonyms, homonyms and homophones.
// Language course: the lesson text is Afrikaans only, so af and en hold the same Afrikaans text
// (only the unit title and blurb are bilingual).
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';

type W3 = [string, string, string];
const T = (s: string): Both => B(s, s);
const A = (hard: Ask['hard'], q: string, a: string, w: W3, why: string, pic?: string): Ask => ({
  q: T(q), a: T(a), wrong: [T(w[0]), T(w[1]), T(w[2])], why: T(why), hard, ...(pic ? { pic } : {}),
});
const P = (title: string, text: string, pic?: string, fun?: string, diagram?: Diagram): Page => ({
  title: T(title), text: T(text), ...(pic ? { pic } : {}), ...(fun ? { fun: T(fun) } : {}), ...(diagram ? { diagram } : {}),
});
const D = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg, parts: parts.map(([id, x, y, n, i]) => ({ id, x, y, name: T(n), info: T(i) })),
});

// ---- small drawing helpers (flat pastel shapes, stroke #333 width 2) ----
const BLUE = '#cfe8ff';
const GREEN = '#d4f1c5';
const ORANGE = '#ffe0b8';
const PINK = '#ffd6e0';
const GOLD = '#ffe58a';
const GREY = '#eceff1';
const PURPLE = '#e3d4f5';
const rect = (x: number, y: number, w: number, h: number, fill: string, rx = 6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="#333" stroke-width="2"/>`;
const circ = (x: number, y: number, r: number, fill: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#333" stroke-width="2"/>`;
const line = (x1: number, y1: number, x2: number, y2: number, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#333" stroke-width="2" stroke-linecap="round" ${extra}/>`;
const path = (d: string, fill = 'none', extra = '') =>
  `<path d="${d}" fill="${fill}" stroke="#333" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, col = '#333') => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d: number) => x2 - 10 * Math.cos(a + d);
  const hy = (d: number) => y2 - 10 * Math.sin(a + d);
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M${x2} ${y2} L${hx(0.45)} ${hy(0.45)} L${hx(-0.45)} ${hy(-0.45)} Z" fill="${col}" stroke="${col}" stroke-width="1" stroke-linejoin="round"/>`;
};
/** a row of word cards: w = card width, gold = indexes that are highlighted */
const cards = (x: number, y: number, n: number, w: number, h: number, gap: number, gold: number[], base = BLUE, hi = GOLD) =>
  Array.from({ length: n }, (_, i) => rect(x + i * (w + gap), y, w, h, gold.includes(i) ? hi : base, 7)).join('');

// =====================================================================================
// 11. Voornaamwoorde en telwoorde
// =====================================================================================
const figure = (x: number, y: number, fill: string) =>
  circ(x, y, 11, fill) + path(`M${x - 13} ${y + 40} Q${x - 13} ${y + 14} ${x} ${y + 14} Q${x + 13} ${y + 14} ${x + 13} ${y + 40} Z`, fill);
const PERSONS_SVG =
  rect(10, 18, 120, 100, '#eaf4ff', 12) + rect(140, 18, 120, 100, '#eaf8e4', 12) + rect(270, 18, 120, 100, '#fff2e0', 12) +
  rect(10, 150, 120, 100, '#eaf4ff', 12) + rect(140, 150, 120, 100, '#eaf8e4', 12) + rect(270, 150, 120, 100, '#fff2e0', 12) +
  figure(70, 48, '#7db8f0') + figure(200, 48, '#8fd16f') + figure(330, 48, '#f5a64a') +
  figure(45, 180, '#7db8f0') + figure(95, 180, '#7db8f0') + figure(175, 180, '#8fd16f') + figure(225, 180, '#8fd16f') +
  figure(305, 180, '#f5a64a') + figure(355, 180, '#f5a64a');

const U11: Unit = {
  id: 'afrikaans-voornaamwoorde-telwoorde',
  title: B('Voornaamwoorde en telwoorde', 'Pronouns and numerals'),
  blurb: B('Kort woordjies wat vir ander woorde instaan: ek, jy, hy, sy ... en eerste, tweede, derde.', 'Little words that stand in for other words, and the numbers that count and rank.'),
  pic: 'speech-balloon',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Pronouns and numerals' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Pronouns and numerals' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Pronouns and numerals' },
  ],
  pages: [
    P('Waarom voornaamwoorde?', `Lees hierdie klein storie: "Anna kyk na die bal. Anna gooi die bal vir Pieter. Pieter vang die bal."\n\nDit klink vervelig, nie waar nie? Ons gebruik 'n voornaamwoord om herhaling te vermy.\n\nNou klink dit beter: "Anna kyk na die bal. Sy gooi dit vir Pieter. Hy vang dit."\n\n'n Voornaamwoord is 'n woord wat die plek van 'n selfstandige naamwoord (of 'n ander woord) inneem. Voornaamwoorde laat 'n teks vlot lees en wys wie of wat bedoel word.`, 'speech-balloon', `Die beleefdheidsvorm "u" word gebruik as jy met iemand praat wat jy respekteer: "Juffrou, kan u my help?"`),
    P('Persoonlike voornaamwoorde', `Die persoonlike voornaamwoorde is: ek, jy, hy, sy, dit, ons, julle, hulle (en u, die beleefde vorm).\n\n• ek: die persoon wat praat\n• jy / julle: die persoon / persone met wie ek praat\n• hy, sy, dit / hulle: iemand of iets anders\n• ons: ek en ander saam\n\nKyk na die prent en tik die genommerde kolle.`, 'busts-in-silhouette', undefined,
      D(PERSONS_SVG, [
        ['ek', 70, 82, 'ek', 'Ek is die een wat praat. Net een persoon: enkelvoud. "Ek lees."'],
        ['jy', 200, 82, 'jy', 'Jy is die een met wie ek praat. "Jy lees."'],
        ['hy', 330, 82, 'hy / sy / dit', 'Iemand anders, nie ek of jy nie: hy (seun of man), sy (meisie of vrou), dit (ding of dier). "Hy lees."'],
        ['ons', 70, 205, 'ons', 'Ek en een of meer ander mense saam. "Ons lees."'],
        ['julle', 200, 205, 'julle', 'Meer as een persoon met wie ek praat. "Julle lees."'],
        ['hulle', 330, 205, 'hulle', 'Meer as een ander persoon, ek en jy ingesluit nie. "Hulle lees."'],
      ])),
    P('Besitlike voornaamwoorde', `'n Besitlike voornaamwoord wys wie iets besit.\n\n• my, jou, sy, haar, ons, julle se, hulle se: staan voor die selfstandige naamwoord. "Dis my sak." "Haar hond is bruin."\n• myne, joune, syne, hare, ons s'n, julle s'n, hulle s'n: staan alleen. "Die sak is myne." "Daardie hond is hare."\n\nMet "myne" noem jy nie weer die sak nie, want die voornaamwoord vervang "my sak".`, 'backpack'),
    P('Aanwysend, vraend en betreklik', `Aanwysende voornaamwoorde wys na iets: hierdie (naby), daardie (ver), dié (naby of ver). "Hierdie boek is nuut."\n\nVraende voornaamwoorde begin 'n vraag: wie (mense), wat (dinge), watter (kies uit 'n groep), hoeveel (aantal). "Watter hoed is joune?"\n\nBetreklike voornaamwoorde sluit 'n sinsdeel aan 'n woord aan: "Die man wat langs my sit, is my oom." Hier verwys "wat" terug na "die man".`, 'red-question-mark', `In "Wat is jou naam?" is "wat" vraend. In "Die kind wat sing, is my suster." is "wat" betreklik. Dieselfde woord, ander werk!`),
    P('Telwoorde: tel en rangskik', `Hooftelwoorde sê hoeveel: een, twee, drie ... tien, elf, twaalf, twintig, honderd.\n\nRangtelwoorde sê in watter volgorde iets kom: eerste, tweede, derde, vierde ... tiende, elfde, twaalfde, twintigste, honderdste.\n\nDie reël: tot en met 19 kry die getal -de (vierde, negentiende), van 20 af kry dit -ste (twintigste, vyftigste). Onreëlmatig: eerste, derde en agtste.`, 'input-numbers', `Ons sê "een", maar "eerste" en nie "eenste" nie. Onthou die drie onreëlmatige rangtelwoorde: eerste, derde en agtste.`),
  ],
  asks: [
    A(1, `Watter een van hierdie woorde is 'n persoonlike voornaamwoord?`, 'hulle', ['speel', 'groot', 'tafel'], `Hulle is 'n persoonlike voornaamwoord, soos ek, jy en ons.`),
    A(1, `Anna is my vriendin. ___ woon in Paarl.`, 'Sy', ['Hy', 'Dit', 'Hulle'], `Anna is een meisie, so ons gebruik "sy".`),
    A(1, `Watter een is 'n rangtelwoord?`, 'derde', ['drie', 'driehonderd', 'driemaal'], `Rangtelwoorde wys die plek in 'n volgorde: eerste, tweede, derde.`),
    A(1, `Watter woord is 'n vraende voornaamwoord?`, 'wie', ['hulle', 'daardie', 'joune'], `Met "wie" vra ons na mense: "Wie het gebel?"`),
    A(2, `Pieter en ek gaan swem. ___ is lekker bly.`, 'Ons', ['Julle', 'Hulle', 'Hy'], `Pieter en ek saam is "ons".`),
    A(2, `Ma sê vir Sipho en Lerato: "___ is laat!"`, 'Julle', [`Ons twee`, 'Hulle', `Hy self`], `Ma praat met Sipho en Lerato self, so sy sê "julle".`),
    A(2, `In watter sin kom 'n besitlike voornaamwoord voor?`, 'Dis my pen.', ['Hy gooi die bal.', 'Ons gaan nou.', 'Wie het gebel?'], `"My" wys dat die pen aan my behoort.`),
    A(2, `Pieter staan nommer 2 in die ry. Hy is die ___ in die ry.`, 'tweede', ['twee', 'tweeste', 'tweetal'], `Tot en met 19 kry rangtelwoorde -de: tweede.`),
    A(2, `Watter woord is 'n aanwysende voornaamwoord?`, 'daardie', [`watter`, `myne`, `sommige`], `"Daardie" wys na iets wat ver is.`),
    A(2, `Die rangtelwoord by 20 is:`, 'twintigste', ['twintigde', 'twintig', 'twintigtal'], `Van 20 af kry rangtelwoorde -ste.`),
    A(3, `Wat beteken "joune" in "Die pen is joune"?`, 'Dit is jou pen.', ['Dit is die pen van ons almal.', 'Dit is die pen van hulle.', 'Jy het die pen gesteel.'], `"Joune" vervang "jou pen".`),
    A(3, `"Die man wat langs my sit, is my oom." Watter woord is die betreklike voornaamwoord?`, 'wat', ['man', 'langs', 'is'], `"Wat" sluit die sinsdeel aan "die man" aan.`),
    A(3, `Watter een is die korrekte rangtelwoord by 8?`, 'agtste', ['agtde', 'agtende', 'agtse'], `Agtste is een van die uitsonderings (naas eerste en derde).`),
    A(3, `Anna het 'n hond. Die hond is lief vir ___.`, 'haar', ['sy', 'hy', 'hulle'], `Die hond is lief vir Anna, 'n meisie: "haar".`),
    A(3, `Watter groep sinne gebruik voornaamwoorde om herhaling te vermy?`, `Tumelo het 'n bal. Hy gooi dit vir Anna.`, [`Tumelo het 'n bal. Tumelo gooi die bal vir Anna.`, `Tumelo het 'n bal. Hulle gooi dit vir Anna.`, `Tumelo het 'n bal. Hy gooi hy vir Anna.`], `"Hy" staan vir Tumelo en "dit" vir die bal.`),
    A(3, `Watter getal hoort by "die elfde dag"?`, '11', ['10', '12', '21'], `Elfde is die rangtelwoord van 11.`),
    A(4, `Lerato wys na Sipho en sê: "Dis nie myne nie, dis syne." Wie se sak is dit?`, `Sipho s'n`, [`Lerato s'n`, `Die onderwyser s'n`, `Almal s'n`], `"Syne" verwys na die seun na wie sy wys.`),
    A(4, `In watter sin is "wat" 'n betreklike voornaamwoord?`, `Die meisie wat sing, is Zinzi.`, [`Wat sing die meisie in die koor?`, `Wat is jou naam en jou van?`, `Wat 'n mooi dag vir 'n piekniek!`], `Net in die eerste sin verwys "wat" terug na 'n woord, "die meisie".`),
    A(4, `Hoeveel persoonlike voornaamwoorde is daar in: "Ons het gesê dat ons julle sal help."?`, 'drie', ['een', 'twee', 'vier'], `Ons, ons, julle: drie. "Het", "sal" en "help" is werkwoorde.`),
    A(4, `Ma het vir Anna en my gesê dat ___ moet gaan slaap.`, 'ons', ['julle', 'hulle', 'hy'], `Ma praat oor Anna en my, saam is ons "ons".`),
    A(4, `Watter sin gebruik 'n rangtelwoord korrek?`, 'Sy het die twintigste plek gekry.', [`Sy het gister die twintigde plek gekry.`, 'Sy het die tweeste plek gekry.', 'Sy het die vyfste plek gekry.'], `20 en meer: -ste (twintigste). Maar 2 en 5 kry -de: tweede, vyfde.`),
    A(5, `Hoeveel besitlike voornaamwoorde is daar in: "Die seun wat jou sak gevind het, is my broer."?`, 'twee', ['een', 'drie', 'vier'], `Jou en my is besitlik. "Wat" is betreklik.`),
    A(5, `"Sipho sien Pieter. Hy wink." Wat is die probleem met die tweede sin?`, 'Dit is nie duidelik wie "hy" is nie.', ['"Hy" moet "dit" wees.', `Voornaamwoorde mag nie in 'n tweede sin voorkom nie.`, '"Hy" moet "hulle" wees.'], `Albei is seuns, so "hy" kan Sipho of Pieter wees.`),
    A(5, `Twaalf kinders staan in 'n ry. Ses kinders staan voor Thabo. Thabo is die ___ in die ry.`, 'sewende', ['sesde', 'agtste', 'twaalfde'], `Ses voor hom plus hy self: sewende.`),
  ],
};

// =====================================================================================
// 12. Voorsetsels
// =====================================================================================
const BALL = '#ff9e8f';
const BOX = '#f3d9a8';
const PREP_SVG =
  line(10, 262, 390, 262) +
  circ(306, 150, 15, BALL) +
  rect(240, 120, 60, 60, BOX, 3) +
  rect(120, 120, 60, 60, BOX, 3) +
  rect(20, 180, 360, 16, '#e8c99b', 3) + rect(40, 196, 14, 66, '#e8c99b', 3) + rect(346, 196, 14, 66, '#e8c99b', 3) +
  circ(150, 105, 15, BALL) +
  line(270, 76, 270, 112, 'stroke-dasharray="4 5"') + circ(270, 60, 15, BALL) +
  circ(88, 166, 14, BALL) + circ(210, 166, 14, BALL) + circ(200, 248, 14, BALL);

const U12: Unit = {
  id: 'afrikaans-voorsetsels',
  title: B('Voorsetsels', 'Prepositions'),
  blurb: B('Op, onder, langs, tussen: klein woordjies wat wys waar en wanneer. En waarom jy bang VIR spinnekoppe is.', 'Small words that show where and when, and why you are afraid OF spiders in Afrikaans.'),
  pic: 'compass',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Prepositions (free and fixed combinations)' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Prepositions' },
    { grade: 6, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Prepositions' },
  ],
  pages: [
    P(`Wat is 'n voorsetsel?`, `'n Voorsetsel is 'n woord wat wys hoe twee dinge teenoor mekaar staan. Dit staan voor 'n selfstandige naamwoord of voornaamwoord.\n\n"Die kat sit op die mat." Die voorsetsel "op" vertel waar die kat is.\n\nVoorsetsels van plek: in, op, onder, bo, langs, tussen, agter, voor, by, teen, na.\nVoorsetsels van tyd: voor, na, tydens, gedurende, sedert.`, 'compass'),
    P('Waar is die bal?', `Hier is 'n bal op verskillende plekke. Tik die genommerde kolle en lees hoe die voorsetsel die plek bepaal.\n\nLet op: dieselfde bal en dieselfde kis, maar die voorsetsel verander die plek. Daarom is voorsetsels so belangrik as jy aanwysings gee.`, 'package', undefined,
      D(PREP_SVG, [
        ['op', 150, 105, 'op', 'Die bal rus bo-op die kis: "Die bal is op die kis."'],
        ['bo', 270, 60, 'bo', 'Die bal hang in die lug, nie teen die kis nie: "Die bal is bo die kis."'],
        ['langs', 88, 166, 'langs', 'Die bal is aan die kant van die kis: "Die bal is langs die kis."'],
        ['tussen', 210, 166, 'tussen', 'Die bal is tussen twee kiste: "Die bal is tussen die kiste."'],
        ['onder', 200, 248, 'onder', 'Die bal is laer as die tafel: "Die bal is onder die tafel."'],
        ['agter', 312, 150, 'agter', 'Die kis steek die meeste van die bal weg: "Die bal is agter die kis."'],
      ])),
    P('Vrye en vaste verbindings', `By 'n vrye verbinding kan jy die voorsetsel verander en die sin bly sinvol: "Sy sit langs / op / agter die tafel."\n\nBy 'n vaste verbinding hoort die voorsetsel by die woord daarvoor en kan jy dit nie verander nie:\n• bang vir (spinnekoppe)\n• trots op (jou span)\n• tevrede met (die punte)\n• dink aan (iets)\n• lief vir (jou ouma)\n• jaloers op (iemand)\n\nVaste verbindings moet jy leer, soos woorde.`, 'link'),
    P('Afrikaans is nie Engels nie', `Moenie die voorsetsel van Engels woord vir woord vertaal nie. Afrikaans kies sy eie voorsetsel.\n\n• afraid of: bang vir\n• proud of: trots op\n• listen to: luister na\n• look at: kyk na\n• think of: dink aan\n• in love with: lief vir\n\nAs jy 'n nuwe uitdrukking leer, leer die voorsetsel saam. Sê dit hardop: "bang vir", "trots op", "luister na".`, 'books', `"Bang vir" en "afraid of" beteken presies dieselfde, maar die kleinste woordjie verskil.`),
  ],
  asks: [
    A(1, `Watter woord is die voorsetsel in: "Die kat sit op die mat."?`, 'op', ['kat', 'sit', 'mat'], `"Op" wys waar die kat is, ten opsigte van die mat.`),
    A(1, `Watter voorsetsel het die teenoorgestelde betekenis van "bo"?`, 'onder', ['langs', 'agter', 'tussen'], `Bo en onder is teenoorgesteldes: bo die tafel, onder die tafel.`),
    A(1, `Wat is die voorsetsel in: "Die hond lê agter die kas."?`, 'agter', [`die kas`, 'lê', 'kas'], `"Agter" sê waar die hond lê.`),
    A(1, `Watter woord is die voorsetsel in: "Ek loop na die skool."?`, 'na', ['Ek', 'loop', 'skool'], `"Na" wys die rigting waarheen ek loop.`),
    A(2, `Sy is bang ___ spinnekoppe.`, 'vir', ['op', 'aan', 'met'], `"Bang vir" is 'n vaste verbinding.`),
    A(2, `Ons is trots ___ ons span.`, 'op', ['vir', 'aan', 'met'], `Ons sê trots op.`),
    A(2, `Ek dink ___ my verjaarsdag.`, 'aan', ['op', 'vir', 'met'], `"Dink aan" is 'n vaste verbinding.`),
    A(2, `Anna sit links van Pieter en Sipho sit regs van hom. Pieter sit ___ Anna en Sipho.`, 'tussen', [`bokant`, `onderaan`, 'agter'], `Twee mense is aan weerskante van hom: tussen.`),
    A(2, `Watter voorsetsel dui tyd aan?`, 'tydens', [`oorkant`, 'langs', 'agter'], `"Tydens die pouse" wys wanneer iets gebeur.`),
    A(2, `Watter een is NIE 'n voorsetsel nie?`, 'eet', ['onder', 'tussen', 'agter'], `"Eet" is 'n werkwoord.`),
    A(3, `"Hy sit langs die tafel." Watter soort verbinding is "langs die tafel"?`, 'vrye verbinding', ['vaste verbinding', 'voegwoord', 'werkwoord'], `Ons kan "langs" met "agter" of "onder" vervang en die sin bly sinvol.`),
    A(3, `Ek is tevrede ___ my punte.`, 'met', ['vir', 'op', 'aan'], `"Tevrede met" is 'n vaste verbinding.`),
    A(3, `Die kinders luister ___ die juffrou.`, 'na', ['aan', 'vir', 'op'], `In Afrikaans luister ons na iemand.`),
    A(3, `Hy is lief ___ sy ouma.`, 'vir', ['op', 'aan', 'met'], `Ons sê "lief vir".`),
    A(3, `Watter sin het 'n vrye verbinding?`, 'Die kat slaap onder die stoel.', [`Sy is baie bang vir die donder.`, `Ons is baie trots op jou.`, `Hy dink gedurig aan sy ma.`], `Onder kan vervang word met op, langs of agter. In die ander drie hoort die voorsetsel vas by die woord.`),
    A(3, `Sy is jaloers ___ haar boetie.`, 'op', ['vir', 'aan', 'met'], `"Jaloers op" is 'n vaste verbinding.`),
    A(4, `Hoe sê jy "proud of" in Afrikaans?`, 'trots op', ['trots van', 'trots vir', 'trots aan'], `Afrikaans sê "trots op".`),
    A(4, `Ek kyk ___ die voëls in die lug.`, 'na', ['aan', 'vir', 'op'], `Ons kyk na iets of iemand.`),
    A(4, `Op die tafel staan 'n bord, 'n beker en 'n mandjie. Die bord staan in die middel. Die beker staan links van die bord en die mandjie staan agter die bord. Waar staan die mandjie?`, 'agter die bord', ['voor die bord', 'links van die bord', 'in die bord'], `Die teks sê: "die mandjie staan agter die bord".`),
    A(4, `Watter sin het 'n voorsetsel van tyd?`, 'Ons speel na skool.', ['Ons speel op die gras.', 'Ons speel langs die dam.', 'Ons speel in die tuin.'], `"Na skool" sê wanneer ons speel, nie waar nie.`),
    A(4, `Watter reeks bevat net voorsetsels?`, 'onder, langs, tussen', ['onder, speel, tussen', 'langs, groot, agter', 'op, vinnig, bo'], `Speel is 'n werkwoord, groot 'n byvoeglike naamwoord, vinnig 'n bywoord.`),
    A(5, `Die kis staan op die tafel en die bal lê in die kis. Waar is die bal ten opsigte van die tafel?`, 'bo die tafel', ['onder die tafel', 'langs die tafel', 'agter die tafel'], `Die bal is in die kis en die kis is op die tafel, dus is die bal bo die tafel.`),
    A(5, `Watter sin het 'n verkeerde vaste verbinding?`, 'Ek is bang op slange.', ['Hy is trots op sy suster.', 'Sy is tevrede met haar werk.', 'Ons dink aan jou.'], `Dit moet "bang vir slange" wees.`),
    A(5, `Watter een is 'n vaste verbinding (die voorsetsel kan nie verander word nie)?`, 'gewoond aan', ['voor die deur', 'onder die brug', 'tussen die bome'], `"Gewoond" kry altyd "aan". Die ander drie wys plek en kan verander word.`),
  ],
};

// =====================================================================================
// 13. Voegwoorde
// =====================================================================================
const BRIDGE_SVG = (() => {
  const row = (y: number, conn: string) =>
    rect(20, y, 120, 44, BLUE, 8) + rect(260, y, 120, 44, GREEN, 8) + conn;
  const cy = (y: number) => y + 22;
  return (
    row(18, line(150, cy(18), 250, cy(18), 'stroke-width="3"') + line(200, cy(18) - 14, 200, cy(18) + 14, 'stroke-width="5"') + line(186, cy(18), 214, cy(18), 'stroke-width="5"')) +
    row(90, arrow(146, cy(90), 192, cy(90), '#d9534f') + arrow(254, cy(90), 208, cy(90), '#d9534f')) +
    row(162, path(`M144 ${cy(162)} H180 L254 ${cy(162) - 12} M180 ${cy(162)} L254 ${cy(162) + 12}`, 'none', 'stroke-width="3"') + circ(180, cy(162), 5, GOLD)) +
    row(234, arrow(254, cy(234), 148, cy(234), '#3c9a5f'))
  );
})();

const U13: Unit = {
  id: 'afrikaans-voegwoorde',
  title: B('Voegwoorde', 'Conjunctions'),
  blurb: B('Die brûe tussen woorde en sinne: en, maar, of, want, omdat ... en wat hulle met die woordorde doen.', 'The bridges between words and sentences, and what they do to word order.'),
  pic: 'link',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Conjunctions' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Conjunctions' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Conjunctions' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Conjunctions' },
  ],
  pages: [
    P(`Wat is 'n voegwoord?`, `'n Voegwoord is 'n woord wat woorde, frases of sinne met mekaar verbind.\n\n• woorde: "brood en botter"\n• sinne: "Ek is moeg, maar ek wil speel."\n\nDie voegwoorde wat hoofsinne gelykstaande verbind, is: en, maar, of, want, dus.\n\n• en: nog iets (by)\n• maar: 'n teenstelling\n• of: 'n keuse\n• want: 'n rede\n• dus: 'n gevolg`, 'link'),
    P('Voegwoorde as brûe', `Elke voegwoord bou 'n ander soort brug tussen twee gedagtes. Tik die genommerde kolle en kyk wat elke brug doen.\n\nAs jy die verkeerde brug kies, verander die betekenis. "Ek is moeg, want ek wil speel" klink vreemd, maar "Ek is moeg, maar ek wil speel" is reg.`, 'handshake', undefined,
      D(BRIDGE_SVG, [
        ['en', 200, 40, 'en', 'Voeg twee dinge bymekaar: "Ek lees en jy skryf."'],
        ['maar', 200, 112, 'maar', `Wys 'n teenstelling: twee idees wat teen mekaar in stoot. "Dit was koud, maar ons het geswem."`],
        ['of', 180, 184, 'of', `Gee 'n keuse: een van twee. "Wil jy tee of koffie hê?"`],
        ['want', 200, 256, 'want / omdat', 'Gee die rede: die pyl wys van die rede na die gevolg. "Ek bly tuis, want ek is siek."'],
      ])),
    P('Bysinne en die werkwoord', `Daar is nog voegwoorde wat 'n bysin begin: omdat, dat, as, toe, terwyl, sodat, nadat, voordat, hoewel.\n\nHulle het 'n belangrike effek: die werkwoord skuif na die einde van die bysin.\n\n• Ek bly tuis, want ek is siek. (want: normale woordorde)\n• Ek bly tuis omdat ek siek is. (omdat: werkwoord agter)\n\nOnthou: want en omdat beteken amper dieselfde, maar hulle werk anders.`, 'thinking-face', `"As" en "toe" is albei "when", maar "toe" is vir iets wat al gebeur het ("Toe ek by die huis kom ...") en "as" is vir iets wat gaan gebeur of gereeld gebeur ("As dit reën ...").`),
    P('Verbindingswoorde in stories', `Skrywers gebruik voegwoorde en skakelwoorde om die volgorde in tyd te wys: eers, toe, daarna, terwyl, uiteindelik.\n\nLees hierdie kort verhaal:\n\n"Dit was 'n koue Julie-dag in Kaapstad. Eers het die son geskyn, maar toe het dit skielik begin reën. Terwyl ek op die bus gewag het, het my sambreel omgeslaan. Daarna het ek huis toe gehardloop sodat ek nie nat sou word nie."`, 'umbrella-with-rain-drops'),
  ],
  asks: [
    A(1, `Watter woord is 'n voegwoord? "Ek hou van pizza en ek hou van pasta."`, 'en', ['hou', 'pizza', 'pasta'], `"En" verbind twee sinne.`),
    A(1, `Ek wil speel, ___ dit reën.`, 'maar', ['of', 'dus', 'omdat'], `Daar is 'n teenstelling: ek wil, maar dit kan nie.`),
    A(1, `Watter voegwoord wys 'n keuse?`, 'of', ['maar', 'want', 'en'], `"Of" gee twee opsies: tee of koffie.`),
    A(1, `Watter voegwoord gee 'n rede?`, 'omdat', ['maar', `terwyl`, `hoewel`], `"Omdat" vertel waarom iets gebeur.`),
    A(2, `Ons bly binne ___ dit reën.`, 'want', ['of', 'maar', 'sodat'], `"Want" gee die rede: dit reën.`),
    A(2, `Wil jy tee ___ koffie hê?`, 'of', ['maar', 'want', 'omdat'], `Dit is 'n keuse tussen twee dinge.`),
    A(2, `Eers eet ons, ___ gaan ons speel.`, 'daarna', ['maar', `hoewel`, `sodat`], `"Daarna" wys wat later kom.`),
    A(2, `Pieter lees 'n boek ___ hy op die bus wag.`, 'terwyl', [`hoewel`, 'maar', 'sodat'], `Die twee dinge gebeur gelyk: terwyl.`),
    A(2, `Wat doen 'n voegwoord?`, 'Dit verbind woorde, frases of sinne.', ['Dit wys waar iets is.', `Dit vervang 'n selfstandige naamwoord.`, `Dit beskryf 'n werkwoord.`], `Voegwoorde is die "gom" van taal.`),
    A(2, `Watter reeks is in 'n logiese tydvolgorde vir 'n resep?`, 'eers, daarna, uiteindelik', ['uiteindelik, eers, daarna', 'daarna, uiteindelik, eers', 'daarna, eers, uiteindelik'], `Eers kom eerste, uiteindelik kom laaste.`),
    A(3, `Sy het hard geleer ___ sy kan slaag.`, 'sodat', [`hoewel`, 'maar', 'dus'], `"Sodat" wys die doel.`),
    A(3, `___ ek klein was, het ek in Kimberley gebly.`, 'Toe', ['As', 'Of', 'Sodat'], `Dit het in die verlede gebeur: toe.`),
    A(3, `___ dit môre reën, bly ons tuis.`, 'As', ['Toe', 'Want', 'Terwyl'], `Dit het nog nie gebeur nie: as.`),
    A(3, `Wat beteken "hoewel"?`, 'ten spyte van die feit dat', [`as gevolg van die feit dat`, `met die doel dat dit gebeur`, `net nadat iets gebeur het`], `Hoewel dit gereën het, het ons gespeel: dit het gereën, maar ons het tog gespeel.`),
    A(3, `Watter sin is reg?`, 'Ek eet, want ek is honger.', ['Ek eet, want ek honger is.', 'Ek eet, omdat ek is honger.', 'Ek eet, nadat ek is honger.'], `Na "want" bly die woordorde dieselfde. Na "omdat" gaan die werkwoord agter.`),
    A(3, `Watter voegwoord is 'n voegwoord van tyd?`, 'nadat', ['omdat', 'hoewel', 'sodat'], `"Nadat" wys wat eerste gebeur het.`),
    A(4, `Ek bly tuis ___ ek siek is.`, 'omdat', ['want', 'maar', `hoewel`], `Die werkwoord "is" staan agter in die bysin: dit pas by "omdat". Na "want" sou dit "want ek is siek" wees.`),
    A(4, `Watter sin het die werkwoord op die regte plek?`, `Ek is bly omdat ek 'n pak gekry het.`, [`Ek is bly omdat ek het 'n pak gekry.`, `Ek is bly omdat ek 'n pak het gekry.`, `Ek is bly omdat het ek 'n pak gekry.`], `In die bysin met omdat staan "het" heel agter.`),
    A(4, `Dit was koud, ___ ons het gaan swem.`, 'maar', ['want', 'sodat', 'dus'], `Koud en tog swem: 'n teenstelling.`),
    A(4, `In "Ek weet dat hy kom" is die voegwoord:`, 'dat', ['weet', 'hy', 'kom'], `"Dat" begin die bysin.`),
    A(4, `"Eers het die son geskyn, maar toe het dit begin reën. Terwyl ek wag, het my sambreel omgeslaan. Daarna het ek gehardloop sodat ek nie nat sou word nie." Watter voegwoord wys die doel (waarom hy gehardloop het)?`, 'sodat', ['terwyl', 'maar', 'toe'], `"Sodat" gee die doel: om nie nat te word nie.`),
    A(5, `Watter sin is die beste verbinding van "Hy het baie hard gewerk" en "Hy is moeg"?`, 'Hy is moeg omdat hy baie hard gewerk het.', ['Hy is moeg omdat hy het baie hard gewerk.', 'Hy het baie hard gewerk omdat hy moeg is.', 'Omdat hy is moeg, hy het baie hard gewerk.'], `Hy is moeg as gevolg van die werk; en na omdat gaan die werkwoord agter.`),
    A(5, `Watter sin het 'n fout in die woordorde?`, 'Sy gaan slaap vroeg sodat sy is môre fris.', ['Sy gaan vroeg slaap sodat sy môre fris is.', 'Sy het geskree omdat sy bang was.', 'Ek wag terwyl jy aantrek.'], `Na "sodat" moet die werkwoord agter: "sodat sy môre fris is".`),
    A(5, `Wat gebeur met die woordorde van "Hy is siek" na "omdat"?`, 'Die werkwoord skuif na die einde: omdat hy siek is.', ['Niks verander nie: omdat hy is siek.', 'Die werkwoord skuif na die begin: omdat is hy siek.', 'Die onderwerp skuif na die einde: omdat is siek hy.'], `In 'n bysin staan die werkwoord heel agter.`),
  ],
};

// =====================================================================================
// 14. Ontkenning
// =====================================================================================
const flagPole = (cx: number, y: number) =>
  line(cx, y - 2, cx, y - 20) + path(`M${cx} ${y - 20} L${cx + 14} ${y - 15} L${cx} ${y - 10} Z`, '#ff8a80');
const NIE_SVG =
  cards(30, 60, 5, 60, 44, 10, [2, 4], BLUE, '#ffb3ab') + flagPole(30 + 2 * 70 + 30, 60) + flagPole(30 + 4 * 70 + 30, 60) +
  path('M230 118 Q290 150 350 118', 'none', 'stroke-dasharray="5 5"') +
  cards(28, 190, 7, 44, 40, 6, [4, 6], GREEN, '#ffb3ab') + flagPole(28 + 4 * 50 + 22, 190) + flagPole(28 + 6 * 50 + 22, 190) +
  path('M250 242 Q300 268 350 242', 'none', 'stroke-dasharray="5 5"');

const U14: Unit = {
  id: 'afrikaans-ontkenning',
  title: B('Ontkenning', 'Negation'),
  blurb: B(`Waarom sê Afrikaans "nie" twee keer? Die geheim van die dubbele ontkenning.`, 'Why does Afrikaans say "nie" twice? The secret of the double negative.'),
  pic: 'prohibited',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Negation' },
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Negation' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Negation' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Negation' },
  ],
  pages: [
    P(`Twee keer "nie"`, `In Afrikaans sê ons gewoonlik twee keer "nie" om iets te ontken:\n\n• Ek eet vleis. → Ek eet nie vleis nie.\n• Sy het gesing. → Sy het nie gesing nie.\n\nDie eerste "nie" kom ná die werkwoord (of hulpwerkwoord). Die tweede "nie" staan aan die einde van die sin. Dit is die dubbele ontkenning.\n\nPas op: as jy net een "nie" skryf, is die sin onvolledig: "Ek eet nie vleis" is verkeerd.`, 'prohibited'),
    P('Ontkennende woorde', `Sommige woorde het die ontkenning reeds in hulle:\n\n• nooit: op geen tydstip ("Hy kom nooit laat nie.")\n• niks: geen ding ("Ek het niks gesien nie.")\n• niemand: geen persoon ("Niemand het gekom nie.")\n• nêrens: geen plek ("Ek sien nêrens 'n hond nie.")\n• geen: nie een nie ("Ek het geen geld nie.")\n\nMet hierdie woorde kom die eerste "nie" nie weer voor nie, net die "nie" aan die einde. Dus nie "Ek het nie niks gesien nie"!`, 'no-entry'),
    P('Die twee vlae', `Dink aan die twee "nie"-woorde as vlae wat die sin raam: een in die middel, een aan die einde. Tik die kolle.\n\nIn 'n bysin staan die tweede "nie" aan die einde van die bysin: "Ek weet dat hy nie kom nie."`, 'triangular-flag', undefined,
      D(NIE_SVG, [
        ['n1', 200, 82, 'Eerste "nie"', 'Kom ná die werkwoord (die "het"): "Ek het nie ..."'],
        ['n2', 340, 82, 'Tweede "nie"', 'Staan aan die einde van die sin en sluit die ontkenning af: "... gesê nie."'],
        ['b1', 290, 134, 'Wat tussen die vlae staan', 'Alles wat ontken word (hier "gesê") sit tussen die twee vlae.'],
        ['bn1', 250, 210, 'Eerste "nie" in die bysin', `Ná "hy" en voor die werkwoord: "dat hy nie kom ..."`],
        ['bn2', 350, 210, 'Tweede "nie" in die bysin', 'Heel aan die einde van die bysin: "... kom nie."'],
      ])),
    P('Wanneer net een "nie"?', `As die eerste "nie" reeds aan die einde van die sin staan, kom die tweede nie weer nie.\n\n• Ek eet nie.\n• Ek weet nie.\n• Moenie loop nie! (die bevel: moenie + nie)\n\nIn vrae kom dieselfde reël voor: "Het jy nie gehoor nie?"\n\nLees die gesprek:\n"Jy het my koekie geëet!" – "Ek het jou koekie nie geëet nie." – "Jy lieg. Daar is niks meer oor nie." – "Dis nie waar nie. Die hond het dit geëet." – "Die hond is nie eens binne nie!"`, 'dog-face'),
  ],
  asks: [
    A(1, `Watter sin is ontkennend?`, 'Ek het nie koek geëet nie.', [`Ek het baie koek geëet.`, `Wil jy 'n bietjie koek hê?`, `Eet die koek nou, asseblief!`], `Die woord "nie" ontken die sin.`),
    A(1, `Watter woord is 'n ontkenningswoord?`, 'nooit', ['altyd', 'dikwels', 'soms'], `"Nooit" beteken "op geen tydstip".`),
    A(1, `Maak ontkennend: "Hardloop!"`, 'Moenie hardloop nie!', [`Hardloop nie so vinnig!`, `Moenie vinnig hardloop!`, `Nie meer hardloop nie!`], `Die bevelsvorm is "moenie ... nie".`),
    A(1, `Hoeveel keer kom "nie" gewoonlik in 'n ontkennende sin voor?`, 'twee keer', ['een keer', 'drie keer', 'glad nie'], `Die dubbele ontkenning: een in die middel, een aan die einde.`),
    A(2, `Maak ontkennend: "Ek hou van vis."`, 'Ek hou nie van vis nie.', ['Ek hou van vis nie.', 'Ek nie hou van vis nie.', 'Ek hou nie van vis.'], `Een "nie" ná die werkwoord en een heel aan die einde.`),
    A(2, `Watter sin is korrek?`, 'Ek wil nie gaan nie.', ['Ek wil nie gaan.', 'Ek wil gaan nie.', 'Ek nie wil gaan nie.'], `Eerste "nie" ná "wil", tweede aan die einde.`),
    A(2, `Ek het ___ in die kis gevind. Dit was leeg.`, 'niks', ['niemand', 'nêrens', 'nooit'], `"Niks" beteken "geen ding".`),
    A(2, `Wat beteken "niemand"?`, 'geen persoon', [`geen bepaalde plek`, `geen bepaalde tyd`, `geen enkele ding`], `Niemand is 'n ontkenning vir mense.`),
    A(2, `Wat beteken "nooit"?`, `op geen enkele tyd`, [`op geen enkele plek`, `op geen enkele persoon`, `op geen enkele ding`], `Nooit gaan oor tyd.`),
    A(2, `Ek soek my bril, maar ek kan dit ___ vind.`, 'nêrens', ['niemand', 'geen', 'niks'], `Hier gaan dit oor plek: "nêrens".`),
    A(3, `Watter sin is reg?`, 'Ek het niks gesien nie.', ['Ek het nie niks gesien nie.', 'Ek het niks gesien.', 'Ek het nie niks gesien.'], `"Niks" is reeds ontkennend, so net die laaste "nie" word bygevoeg.`),
    A(3, `Watter sin is die korrekte ontkenning?`, 'Hy kom nooit laat nie.', ['Hy kom nie nooit laat nie.', 'Hy kom nooit nie laat.', 'Hy nooit kom laat nie.'], `Nooit kom ná die werkwoord en nie sluit die sin af.`),
    A(3, `Niemand het gekom ___.`, 'nie', ['nooit', 'niks', 'nêrens'], `Die laaste "nie" sluit die ontkenning af.`),
    A(3, `Ek het geen geld ___.`, 'nie', ['niks', 'nooit', 'nêrens'], `Met "geen" kom daar ook 'n "nie" aan die einde.`),
    A(3, `Watter ontkennende vraag is korrek?`, 'Het jy nie gehoor nie?', ['Het jy gehoor nie?', 'Het nie jy gehoor nie?', 'Nie het jy gehoor nie?'], `Ook in vrae: nie ná die onderwerp en nie aan die einde.`),
    A(3, `"Daar is niks meer oor nie." Wat beteken dit?`, 'Die koekie is op.', [`Daar is nog 'n bietjie koekie.`, 'Die hond het dit nie geëet nie.', 'Pieter is nie binne nie.'], `"Niks meer" beteken dat alles verby is.`),
    A(4, `Watter sin is reg?`, 'Ek weet dat hy nie kom nie.', ['Ek weet dat hy nie kom.', 'Ek weet dat hy kom nie.', 'Ek weet dat nie hy kom nie.'], `In die bysin kom "nie" voor die werkwoord en nog een aan die einde.`),
    A(4, `Waarom het "Ek eet nie." net een "nie"?`, `Die "nie" staan reeds aan die einde.`, [`Dis 'n fout: daar moet altyd twee wees.`, `Dit is 'n vraag aan die leser.`, `Die werkwoord "eet" is te kort.`], `As die ontkenning self die laaste woord is, kom daar nie nog 'n "nie" by nie.`),
    A(4, `In die sin "Die hond is nie eens binne nie." staan die eerste "nie" ná:`, 'die werkwoord "is"', [`die woord "hond" in die sin`, `die woord "binne" in die sin`, `die woord "eens" in die sin`], `Die eerste "nie" volg op die werkwoord.`),
    A(4, `Waar is die fout? "Ek het nie gesê."`, 'Die tweede "nie" ontbreek.', ['Die woord "gesê" is verkeerd.', '"Het" moet "nie het" wees.', 'Daar is geen fout.'], `Dit moet wees: "Ek het nie gesê nie."`),
    A(4, `Watter sin is verkeerd?`, 'Niemand het nie gekom nie.', ['Niemand het gekom nie.', 'Ek het niks gesien nie.', 'Ek weet dat hy nie kom nie.'], `Met "niemand" is geen eerste "nie" nodig nie.`),
    A(5, `Anna sê: "Dit is nie onmoontlik nie." Wat bedoel sy?`, 'Dit is moontlik.', ['Dit is onmoontlik.', 'Sy weet nie.', 'Dit is nie belangrik nie.'], `"Nie onmoontlik" ontken die woord "onmoontlik", so dit beteken "moontlik".`),
    A(5, `Waar kom die tweede "nie" in "Ek weet nie wat hy wil hê nie"?`, `aan die einde van die sin`, [`direk voor die woord "wat"`, `direk ná die woord "wil"`, `direk ná die woord "hy"`], `Die tweede "nie" sluit die ontkenning heel aan die einde af.`),
    A(5, `Wat is fout met "Hy het nie niemand gesien nie"?`, `Daar is te veel ontkennings in die sin.`, [`Dit het te min ontkennings in die sin.`, `Die woord "gesien" is verkeerd gespel.`, `Dit moet "nooit" in plaas van "niemand" wees.`], `Korrek: "Hy het niemand gesien nie."`),
  ],
};

// =====================================================================================
// 15. Woordorde
// =====================================================================================
const ORDER_SVG =
  cards(24, 30, 5, 64, 50, 8, [1], BLUE) +
  cards(23, 120, 6, 54, 50, 6, [1], GREEN) + rect(23, 120, 54, 50, ORANGE, 7) + rect(83, 120, 54, 50, GOLD, 7) +
  cards(23, 210, 6, 54, 50, 6, [5], PINK) + rect(23, 210, 54, 50, PURPLE, 7) + rect(323, 210, 54, 50, GOLD, 7);

const U15: Unit = {
  id: 'afrikaans-woordorde',
  title: B('Woordorde', 'Word order'),
  blurb: B(`Die werkwoord is 'n baas wat sy plek ken: tweede in die hoofsin, laaste in die bysin.`, 'The verb is a boss that knows its place: second in the main clause, last in the subordinate clause.'),
  pic: 'puzzle-piece',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word order' },
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word order' },
    { grade: 4, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word order' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word order' },
  ],
  pages: [
    P('Die werkwoord op plek twee', `'n Hoofsin is 'n sin wat alleen kan staan. In 'n gewone hoofsin staan die werkwoord op die tweede plek (die onderwerp is gewoonlik eerste):\n\n• Ek loop skool toe.\n• Anna lees 'n boek.\n• Ek het my skoen verloor.\n\nAs daar 'n hulpwerkwoord (soos "het") is, staan dit tweede, en die hoofwerkwoord ("verloor") gaan heel agter.`, 'puzzle-piece'),
    P('Omkering (inversie)', `Soms begin 'n hoofsin met iets anders as die onderwerp, byvoorbeeld 'n woord van tyd of plek. Dan moet die werkwoord tog op plek twee bly, en die onderwerp skuif ná die werkwoord:\n\n• Ek het my skoen verloor. → Gister het ek my skoen verloor.\n• Ons gaan strand toe. → Môre gaan ons strand toe.\n\nDit heet omkering. Nie "Gister ek het ..." nie!`, 'left-right-arrow'),
    P('Vrae', `In 'n vraag met ja/nee-antwoord staan die werkwoord eerste: "Het jy my skoen gesien?", "Is dit joune?"\n\nIn 'n vraag met 'n vraagwoord (wie, wat, waar, wanneer, hoekom) is die vraagwoord eerste en die werkwoord tweede: "Waar woon jy?", "Wie het my skoen gesien?"\n\nNooit: "Waar jy woon?" as jy 'n vraag wil stel.`, 'red-question-mark'),
    P('Die bysin: werkwoord agter', `'n Bysin kan nie alleen staan nie. Dit begin met 'n voegwoord (omdat, dat, toe, terwyl, nadat ...), en die werkwoord staan heel agter:\n\n• Ek is bly omdat ek my skoen gevind het.\n\nAs die bysin voor die hoofsin kom, begin die hoofsin met sy werkwoord:\n• Omdat dit reën, bly ons tuis.\n\nTik die genommerde kolle op die rye kaartjies: die goue kaartjie is die werkwoord.`, 'thinking-face', undefined,
      D(ORDER_SVG, [
        ['v1', 128, 55, 'Werkwoord op plek 2', `"Ek HET my skoen verloor": die goue kaartjie is die werkwoord, tweede in 'n gewone hoofsin.`],
        ['adv', 50, 145, 'Tyd vooraan', `"GISTER" begin die sin: 'n woord van tyd kan voor die onderwerp staan.`],
        ['v2', 110, 145, 'Werkwoord bly tweede', `"Gister HET ek ...": die werkwoord bly tweede en die onderwerp "ek" skuif na plek 3.`],
        ['om', 50, 235, 'Voegwoord begin die bysin', `"OMDAT ek my skoen verloor het": die voegwoord begin die bysin.`],
        ['v3', 350, 235, 'Werkwoord heel agter', `In die bysin staan die werkwoord "het" heel agter: "... verloor HET".`],
      ])),
    P('Foutjagter', `Lees die kort teks en soek die fout:\n\n"Anna het gister 'n nuwe fiets gekry. Dadelik sy het daarop gery. Haar boetie was jaloers."\n\nDie tweede sin begin met "dadelik". Dan moet die werkwoord tweede kom: "Dadelik het sy daarop gery."\n\nOnthou: hoofsin = werkwoord tweede, bysin = werkwoord laaste.`, 'magnifying-glass-tilted-left'),
  ],
  asks: [
    A(1, `Watter sin het die werkwoord op die tweede plek?`, `Pieter eet 'n appel.`, [`Pieter 'n appel eet.`, `'n Appel Pieter eet.`, `Eet 'n appel Pieter.`], `Onderwerp (Pieter), werkwoord (eet), dan die res.`),
    A(1, `Op watter plek staan die werkwoord in die hoofsin "Anna lees 'n boek."?`, 'tweede', ['eerste', 'derde', 'laaste'], `Die werkwoord "lees" is die tweede woord.`),
    A(1, `Waar staan die werkwoord in 'n bysin?`, 'heel aan die einde', ['op die eerste plek', 'op die tweede plek', 'voor die onderwerp'], `In 'n bysin gaan die werkwoord agter, soos in "omdat hy siek is".`),
    A(1, `Sit in orde: ek / my / skoen / het / verloor.`, 'Ek het my skoen verloor.', ['Ek my skoen verloor het.', 'Het ek my skoen verloor.', 'Ek verloor my skoen het.'], `"Het" is die tweede woord, "verloor" gaan agter.`),
    A(2, `Skuif "gister" na die begin: "Ek het gister gesing."`, 'Gister het ek gesing.', ['Gister ek het gesing.', 'Gister gesing het ek.', 'Ek gister het gesing.'], `Die werkwoord "het" bly op plek twee.`),
    A(2, `Watter vraag is reg?`, 'Waar woon jy?', ['Waar jy woon?', 'Jy waar woon?', 'Waar woon?'], `Vraagwoord eerste, werkwoord tweede, dan die onderwerp.`),
    A(2, `Watter sin is reg?`, 'Môre gaan ons strand toe.', ['Môre ons gaan strand toe.', 'Môre strand toe gaan ons.', 'Ons môre gaan strand toe.'], `Ná "môre" moet die werkwoord "gaan" volg.`),
    A(2, `Watter sin bevat 'n bysin?`, 'Ek weet dat hy siek is.', [`Hy is al weer siek vandag.`, `Is hy regtig siek vandag?`, `Gaan hy môre dokter toe?`], `"Dat hy siek is" is 'n bysin: die werkwoord "is" staan agter.`),
    A(2, `Watter woord staan eerste in "Gister het ek 'n boek gelees"?`, 'Gister', [`het ek`, `ek het`, `'n boek`], `Die tyd staan vooraan, die werkwoord is nog tweede.`),
    A(2, `Watter sin is reg?`, 'Daarna het sy gebel.', ['Daarna sy het gebel.', 'Daarna gebel het sy.', 'Sy daarna het gebel.'], `Na "daarna" kom die werkwoord, dan die onderwerp.`),
    A(3, `Hoekom is "Gister het ek gesing" reg, maar "Gister ek het gesing" verkeerd?`, 'Die werkwoord moet op die tweede plek bly.', ['Die onderwerp moet altyd eerste wees.', `Gister is 'n voorsetsel.`, 'Die woord "het" mag nie in die sin wees nie.'], `Die tweede plek is vir die werkwoord, ook as iets anders die sin begin.`),
    A(3, `Watter bysin is reg?`, 'omdat ek siek is', ['omdat is ek siek', 'omdat ek is siek', 'omdat siek ek is'], `Die werkwoord "is" staan heel agter.`),
    A(3, `Watter vraag is reg?`, 'Wie het my skoen gesien?', ['Wie my skoen het gesien?', 'Wie het gesien my skoen?', 'Het wie my skoen gesien?'], `Vraagwoord, werkwoord (het), onderwerp/res, dan "gesien" heel agter.`),
    A(3, `Watter woordgroep is 'n bysin (dit kan nie alleen staan nie)?`, 'omdat dit reën', ['Dit reën.', 'Reën dit?', 'Dit reën vandag.'], `Die voegwoord "omdat" maak dit 'n bysin.`),
    A(3, `Maak 'n bysin van "Ek het gewag" met "omdat":`, 'omdat ek gewag het', ['omdat ek het gewag', 'omdat het ek gewag', 'omdat gewag ek het'], `In die bysin skuif "het" na die einde.`),
    A(3, `Begin met "Nou": "Hulle speel."`, 'Nou speel hulle.', ['Nou hulle speel.', 'Nou speel hulle nou.', 'Hulle nou speel.'], `Werkwoord eerste ná "nou", dan die onderwerp.`),
    A(4, `"Anna het gister 'n nuwe fiets gekry. Dadelik sy het daarop gery. Haar boetie was jaloers." Watter sin het die woordorde verkeerd?`, 'Dadelik sy het daarop gery.', [`Anna het gister 'n nuwe fiets gekry.`, 'Haar boetie was jaloers.', 'Geen sin nie, almal is reg.'], `Dit moet wees: "Dadelik het sy daarop gery."`),
    A(4, `Watter sin is reg?`, 'Ek weet nie waarom hy laat is nie.', ['Ek weet nie waarom is hy laat nie.', 'Ek weet nie waarom hy is laat nie.', 'Ek weet nie waarom laat hy is nie.'], `In die bysin "waarom hy laat is" gaan die werkwoord agter.`),
    A(4, `Begin met "Môre": "Ek sal my oupa besoek."`, 'Môre sal ek my oupa besoek.', ['Môre ek sal my oupa besoek.', 'Môre sal besoek ek my oupa.', 'Môre ek besoek sal my oupa.'], `"Sal" bly tweede.`),
    A(4, `Wat is die bysin in: "Ek hou van die winter omdat ek dan warm sjokolade drink."?`, 'omdat ek dan warm sjokolade drink', [`Ek hou van die winter omdat ek dan`, `ek dan warm sjokolade drink`, `warm sjokolade drink omdat ek dan`], `Die bysin begin by die voegwoord en eindig met die werkwoord.`),
    A(4, `"Omdat dit reën, bly ons tuis." Watter woord is die werkwoord van die HOOFSIN?`, 'bly', ['reën', 'omdat', 'tuis'], `Die hoofsin is "bly ons tuis". "Reën" is die werkwoord van die bysin.`),
    A(5, `Watter sin is korrek?`, 'Omdat dit reën, bly ons tuis.', ['Omdat dit reën, ons bly tuis.', 'Omdat dit reën, tuis bly ons.', 'Omdat reën dit, bly ons tuis.'], `Die hoofsin begin met sy werkwoord as die bysin voorafgaan.`),
    A(5, `Watter sin is korrek?`, 'Nadat ons geëet het, gaan ons speel.', ['Nadat ons het geëet, gaan ons speel.', 'Nadat ons geëet het, ons gaan speel.', 'Nadat het ons geëet, gaan ons speel.'], `Bysin: werkwoord ("het") agter. Hoofsin: begin met sy werkwoord ("gaan").`),
    A(5, `Watter bysin pas om die sin reg te maak? "___, het ons gaan swem."`, 'Toe die son skyn', ['Die son het geskyn', 'Ons het die son gesien', 'Die son skyn mooi'], `Net 'n bysin wat met 'n voegwoord begin, laat die hoofsin met die werkwoord begin.`),
  ],
};

// =====================================================================================
// 16. Spelreëls: klinkers en tweeklanke
// =====================================================================================
const SYLL_SVG =
  rect(60, 30, 50, 50, BLUE, 8) + rect(116, 30, 100, 50, GOLD, 8) + rect(222, 30, 50, 50, BLUE, 8) +
  rect(60, 120, 50, 50, BLUE, 8) + rect(116, 120, 50, 50, GOLD, 8) + line(172, 105, 172, 185, 'stroke-dasharray="5 5"') + rect(178, 120, 50, 50, BLUE, 8) + rect(234, 120, 50, 50, GOLD, 8) +
  rect(40, 215, 50, 50, BLUE, 8) + rect(96, 215, 50, 50, GOLD, 8) + rect(152, 215, 50, 50, BLUE, 8) + line(214, 200, 214, 280, 'stroke-dasharray="5 5"') + rect(222, 215, 50, 50, PINK, 8) + rect(278, 215, 50, 50, GOLD, 8);

const U16: Unit = {
  id: 'afrikaans-spel-klinkers',
  title: B('Spelreëls: klinkers en tweeklanke', 'Spelling: vowels and diphthongs'),
  blurb: B(`Waarom word "maan" met twee a's geskryf, maar "mane" met een? Die geheim van lang en kort klinkers.`, `Why "maan" has two a's but "mane" only one: the secret of long and short vowels.`),
  pic: 'input-latin-lowercase',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Spelling patterns: vowels and diphthongs' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Vowel groups and spelling patterns' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Sound image and spelling image' },
  ],
  pages: [
    P('Kort en lang klinkers', `Die klinkers is a, e, i, o, u.\n\nKort klinkers skryf ons met een letter: kat, bed, bril, pot, bus.\n\nLang klinkers skryf ons in 'n geslote lettergreep (een wat op 'n konsonant eindig) met twee letters: aa, ee, oo, uu.\n\n• maan, been, boom, muur\n\nDie digrawe ie en oe is ook klinkers: dier, boek.`, 'input-latin-lowercase'),
    P('Oop en geslote lettergrepe', `Kyk wat met die lang klinker gebeur as 'n woord langer word:\n\n• maan → ma-ne (meervoud: mane)\n• boom → bo-me (bome)\n• skaap → ska-pe (skape)\n• uur → u-re (ure)\n\nIn "ma-ne" eindig die eerste lettergreep op 'n klinker: dit is 'n oop lettergreep. Dan skryf ons die lang klinker met net een letter. Die tweede letter is net nodig as die lettergreep toe is.\n\nTik op die kolle om dit te sien.`, 'input-latin-lowercase', undefined,
      D(SYLL_SVG, [
        ['aa', 166, 55, 'Lang klinker, geslote lettergreep', `In "maan" eindig die lettergreep op 'n konsonant (n): dit is toe. Die lang a word met twee letters geskryf: aa.`],
        ['a', 140, 145, 'Oop lettergreep: een letter', `In "ma-ne" eindig die eerste lettergreep op 'n klinker: oop. Nou is een a genoeg, maar dit klink steeds lank.`],
        ['div', 172, 145, 'Die lettergreepgrens', `Die gestippelde streep wys waar die woord opgebreek word: ma | ne.`],
        ['n2', 248, 240, 'Die verdubbelde konsonant', `By 'n kort klinker (kat, man) verdubbel die konsonant: man → man-ne. Dan bly die klinker kort en die lettergreep toe.`],
        ['e', 259, 145, 'Die nuwe lettergreep', `Die meervoudsuitgang -e begin 'n nuwe lettergreep: ma-ne.`],
      ])),
    P('Kort klinker: verdubbel die konsonant', `By 'n kort klinker gebeur die teenoorgestelde: die konsonant word verdubbel, sodat die klinker kort bly:\n\n• man → manne\n• kat → katte\n• bus → busse\n• pen → penne\n• sak → sakke\n• bril → brille\n\nOnthou: lang klinker maak oop (maan → mane), kort klinker verdubbel die konsonant (man → manne).`, 'cat-face'),
    P('Tweeklanke (diftonge)', `'n Tweeklank (diftong) is twee klanke wat saam een lettergreep vorm:\n\n• ui: huis, tuin\n• ei of y: klein, tyd\n• ou (au in leenwoorde): bou, auto\n• eu: neus, keuse\n• ooi: mooi\n• oei: koei\n• aai: baai\n\nJy hoor die klank gly van een klinker na 'n ander.`, 'speaker-high-volume', `Die woord "mooi" het drie klinkers in een lettergreep: o, o en i. Tog hoor ons 'n gladde glyklank, nie drie los klanke nie.`),
    P('Die bakker', `Lees hierdie teks en let op die woorde met lang en kort klinkers:\n\n"Die bakker staan vroeg op. Hy sien nog die maan bo die bome. Hy maak vyf brode, drie kaasbroodjies en vier koekies. Katte sit buite en wag. Die kinders loop verby met hul sakke en skoene vol sand."\n\nWat gebeur met "brood" in die meervoud? Dit word "brode": die lang klinker maak oop.`, 'bread'),
  ],
  asks: [
    A(1, `Watter woord het 'n lang klinker (twee letters)?`, 'maan', [`manne`, `katte`, 'bed'], `Die lang a in "maan" word met aa geskryf.`),
    A(1, `Wat is die meervoud van "maan"?`, 'mane', ['maane', 'manne', 'maans'], `In die oop lettergreep ma-ne skryf ons net een a.`),
    A(1, `Watter woord bevat 'n tweeklank?`, 'huis', [`katte`, `potte`, 'bed'], `Die ui in "huis" is 'n tweeklank.`),
    A(1, `Wat is die meervoud van "kat"?`, 'katte', ['kate', 'kats', 'kattes'], `Kort klinker: die t word verdubbel.`),
    A(2, `Wat is die meervoud van "boom"?`, 'bome', ['boome', 'boomme', 'bomme'], `Oop lettergreep bo-me: een o.`),
    A(2, `Wat is die meervoud van "bus"?`, 'busse', ['buse', 'busen', 'busses'], `Kort klinker, dus verdubbel die s.`),
    A(2, `Hoeveel letters vorm die lang klinker in "skaap"?`, 'twee', ['een', 'drie', 'vier'], `Die lang a word aa geskryf.`),
    A(2, `Wat is die meervoud van "skaap"?`, 'skape', ['skaape', 'skappe', 'skaaps'], `Skaap word ska-pe: die lang klinker maak oop.`),
    A(2, `Watter woord het 'n kort klinker?`, 'bed', ['been', 'boom', 'muur'], `In "bed" is die e kort; die ander drie het lang klinkers (ee, oo, uu).`),
    A(2, `Watter tweeklank hoor jy in "mooi"?`, 'ooi', ['oei', 'aai', 'ui'], `Die woord "mooi" eindig op die tweeklank ooi.`),
    A(3, `Wat is die meervoud van "bril"?`, 'brille', ['brile', 'brillen', 'brils'], `Kort klinker: verdubbel die l.`),
    A(3, `Hoekom skryf ons "maan" met twee a's, maar "mane" met een a?`, `In 'n oop lettergreep is een letter genoeg.`, [`"Mane" is 'n ander woord met 'n ander klank.`, 'Die tweede a het weggeval omdat dit te lank was.', `Dit is net 'n gewoonte sonder enige rede.`], `Die lettergreep ma-ne eindig op 'n klinker, dus is dit oop.`),
    A(3, `Wat is die meervoud van "poot"?`, 'pote', ['poote', 'potte', 'pootte'], `Lang klinker: po-te.`),
    A(3, `Wat is die meervoud van "uur"?`, 'ure', ['uure', 'urre', 'uurre'], `Die lang u (uu) word een u in 'n oop lettergreep: u-re.`),
    A(3, `Watter woord het die tweeklank "eu"?`, 'neus', ['maan', 'huis', 'bou'], `In "neus" hoor jy eu.`),
    A(3, `Watter woord volg dieselfde reël as man → manne?`, 'pen → penne', ['maan → mane', 'boom → bome', 'skaap → skape'], `Kort klinker, dus verdubbel die konsonant.`),
    A(4, `Watter meervoud is reg?`, 'strate', ['straate', 'stratte', 'straatte'], `"Straat" het 'n lang klinker. In die oop lettergreep stra-te word een a geskryf.`),
    A(4, `Hoekom het "sakke" twee k's?`, `Die klinker is kort, so die k verdubbel.`, [`Die klinker is lank en klink soos 'n aa.`, `Dit is 'n tweeklank soos in "huis".`, `Dit is 'n leenwoord uit 'n ander taal.`], `Verdubbeling hou die klinker kort.`),
    A(4, `Watter reeks het net woorde met tweeklanke?`, 'huis, tuin, bou', ['kat, huis, pot', 'maan, tuin, bed', 'bou, boom, bed'], `Ui, ui en ou is tweeklanke. Kat, pot, bed, maan en boom het dit nie.`),
    A(4, `Wat gebeur met 'n lang klinker as die lettergreep oopgaan, soos in maan → mane?`, 'Die twee letters word een.', [`Die klinker word altyd kort.`, `'n Derde a word weer bygevoeg.`, `Die konsonant agter dit verdubbel.`], `Oop lettergreep: een letter vir die lang klinker.`),
    A(4, `In die bakker-teks staan "brode". Wat is die enkelvoud?`, 'brood', ['brod', 'broodde', 'broode'], `Brood het 'n lang klinker (oo); in die meervoud maak dit oop (bro-de).`),
    A(5, `Watter paar is verkeerd gespel?`, 'pen – pene', ['man – manne', 'been – bene', 'boom – bome'], `"Pen" het 'n kort klinker. Dit moet "penne" wees.`),
    A(5, `Watter spelling is verkeerd?`, 'boome', ['stoele', 'diere', 'huise'], `"Boom" word "bome" in die meervoud. In stoele, diere en huise bly die letters dieselfde, want oe, ie en ui is nie die lang klinkers aa, ee, oo of uu nie.`),
    A(5, `Watter van hierdie woorde se meervoud het twee dieselfde konsonante langs mekaar?`, 'pen', ['been', 'stoel', 'boek'], `Pen (kort klinker) → penne. Been → bene, stoel → stoele, boek → boeke.`),
  ],
};

// =====================================================================================
// 17. Spelreëls: konsonante
// =====================================================================================
const PLURAL_SVG =
  cards(20, 50, 4, 32, 40, 4, [3], BLUE) + arrow(170, 70, 210, 70, '#555') + cards(220, 50, 5, 32, 40, 4, [3], GREEN) +
  cards(10, 170, 5, 28, 40, 3, [4], BLUE) + arrow(170, 190, 204, 190, '#555') + cards(212, 170, 6, 28, 40, 3, [4], GREEN);

const U17: Unit = {
  id: 'afrikaans-spel-konsonante',
  title: B('Spelreëls: d/t, f/v, ei/y en sj', 'Spelling: consonants'),
  blurb: B('Hoe weet jy of dit hond of hont is? Los die raaisel met die meervoudstruuk.', 'Is it hond or hont? Solve the puzzle with the plural trick.'),
  pic: 'magnifying-glass-tilted-left',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Spelling: d/t, f/v, ei/y' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Spelling: d/t, f/v, ei/y' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Spelling: v/f, d/t' },
  ],
  pages: [
    P('d of t? Die meervoudstruuk', `Aan die einde van 'n woord klink d en t dieselfde: hont, hond. Hoe weet jy watter een reg is? Maak die meervoud, want dan hoor jy die regte letter:\n\n• hond → honde (d)\n• hand → hande (d)\n• land → lande (d)\n• kat → katte (t)\n• pot → potte (t)\n\nDie meervoud (of 'n langer vorm van die woord) wys die letter wat jy nie kon hoor nie.`, 'dog-face'),
    P('f of v?', `Dieselfde struuk werk vir f en v. Aan die einde van 'n woord hoor jy f, maar in die langer vorm hoor jy soms w, en dan skryf ons v of w:\n\n• brief → briewe\n• wolf → wolwe\n• dief → diewe\n• lief → liewe\n• lyf → lywe\n\nOp die diagram: die goue kaartjie wys die letter wat verander. Tik op die kolle.`, 'wolf', undefined,
      D(PLURAL_SVG, [
        ['d1', 144, 70, 'Die verborge letter', `In "hond" lyk die laaste letter soos "t" as jy dit hoor. Maar die meervoud wys die waarheid.`],
        ['d2', 344, 70, 'honde: hier hoor jy die d', 'Nou staan die d binne-in die woord, en jy hoor dit duidelik: hon-de. Dus skryf ons hond met d.'],
        ['arr', 190, 70, 'Maak die meervoud', 'Die pyl wys dat jy die woord langer maak om die letter te hoor.'],
        ['f1', 148, 190, 'f aan die einde', 'In "brief" skryf ons f aan die einde van die woord.'],
        ['f2', 350, 190, 'w in die meervoud', `In "briewe" klink dit soos w: bree-we. Die f het in 'n w verander.`],
      ])),
    P('ei of y?', `Die klanke ei en y klink dieselfde: klein, tyd, trein, pyn. Daar is geen eenvoudige reël nie, so jy moet die spelling van die woord leer en dit dikwels lees en skryf.\n\n• ei: klein, eier, trein, meisie, reis\n• y: tyd, pyn, skryf, vyf, kyk, wyn\n\nSommige korter woorde eindig op y: my, by, sy, hy, kry, vry.`, 'pencil'),
    P('g, ch en sj', `Die Afrikaanse g is 'n keelklank: goed, gooi.\n\nIn sommige leenwoorde skryf ons ch: chemie, chaos.\n\nVir die klank "sj" skryf ons sj en nie sh nie: sjokolade, sjaal, sjampoe, sjef.\n\nLees hierdie teks: "By die snoepie koop Anna 'n sjokolade en 'n lekker pie. Lerato kry 'n appel vir tien rand. Die tuinman, oom Sam, ry die vrugte in 'n kruiwa. Die klok lui en almal hardloop weg, behalwe die hond wat nog by die snoepie wag."`, 'chocolate-bar'),
  ],
  asks: [
    A(1, `Watter spelling is reg?`, 'hond', ['hont', 'hon', 'hondt'], `Die meervoud is honde: die d is te hoor.`),
    A(1, `Watter spelling is reg?`, 'brief', ['brif', 'briev', 'bref'], `Aan die einde van die woord skryf ons f.`),
    A(1, `Wat is die meervoud van "brief"?`, 'briewe', ['briefe', 'brieve', 'briewwe'], `Die f word w in die meervoud.`),
    A(1, `Watter spelling is reg?`, 'klein', ['klyn', 'klien', 'kleyn'], `"Klein" word met ei gespel.`),
    A(2, `Wat is die meervoud van "wolf"?`, 'wolwe', ['wolfe', 'wolve', 'wollwe'], `Die f word w: wol-we.`),
    A(2, `Watter spelling is reg?`, 'tyd', ['teid', 'tijd', 'tid'], `"Tyd" word met y gespel.`),
    A(2, `Watter spelling is reg?`, 'pyn', ['pein', 'peyn', 'pijn'], `"Pyn" word met y gespel.`),
    A(2, `Wat is die meervoud van "hand"?`, 'hande', ['hante', 'handde', 'hannde'], `Die d is te hoor in hande.`),
    A(2, `Watter woord is reg gespel?`, 'sjokolade', ['tjokolade', 'shokolade', 'sokolade'], `In Afrikaans skryf ons sj vir die sj-klank.`),
    A(2, `Watter woord het ch?`, 'chemie', ['gemie', 'kemie', 'sjemie'], `Chemie is 'n leenwoord met ch.`),
    A(3, `Hoe kan jy die beste uitwerk of 'n woord op d of t eindig?`, 'Maak die meervoud en luister.', ['Kyk hoe lank die woord is.', `Raai net die eerste een.`, `Skryf altyd t aan die einde.`], `In die meervoud hoor jy die regte letter.`),
    A(3, `Watter woord is die enkelvoud van "diewe"?`, 'dief', ['diev', 'dive', 'diew'], `Dief word diewe in die meervoud.`),
    A(3, `Watter woord is reg gespel? "Om jou nek warm te hou, dra jy 'n ___."`, 'sjaal', ['shaal', 'tjaal', 'sjael'], `Sjaal word met sj gespel.`),
    A(3, `In watter woord skryf ons ei?`, 'klein', [`tydskrif`, 'pyn', 'skryf'], `Klein het ei. Tyd, pyn en skryf het y.`),
    A(3, `In watter woord skryf ons y?`, 'skryf', ['klein', 'trein', 'meisie'], `Skryf het y. Klein, trein en meisie het ei.`),
    A(3, `Die ___ kind is vriendelik.`, 'liewe', ['liefe', 'lieve', 'liewwe'], `Lief word liewe.`),
    A(4, `Watter reeks is almal reg gespel?`, 'hond, brief, tyd, sjaal', ['hont, brief, tyd, sjaal', 'hond, brif, tyd, sjaal', 'hond, brief, teid, sjaal'], `Hont, brif en teid is foute.`),
    A(4, `Watter sin het 'n spelfout?`, `Die klein meisie dra 'n shaal.`, [`Die klein meisie dra 'n sjaal.`, `Ons het in 'n trein gery.`, `Hy skryf 'n brief.`], `Dit moet "sjaal" wees.`),
    A(4, `"Ek het 'n briev aan my oupa geskryf." Wat is die fout?`, '"Briev" moet "brief" wees.', ['"Geskryf" moet "geskryv" wees.', '"Aan" moet "an" wees.', 'Daar is geen fout nie.'], `In die enkelvoud skryf ons f aan die einde.`),
    A(4, `Hoekom skryf ons "hond" met d al hoor ons "hont"?`, `Die meervoud (honde) wys d.`, [`Dit is 'n leenwoord uit Engels.`, `Omdat die d mooier lyk as t.`, `Omdat die meervoud 'n t het.`], `Die meervoud wys die regte letter.`),
    A(4, `Watter woord se meervoud het 'n w?`, 'wolf', ['hond', 'kat', 'dier'], `Wolf → wolwe. Die ander drie het geen w nie.`),
    A(5, `Watter paar is korrek verbind?`, 'wolf – wolwe', ['dief – diefe', 'brief – briefe', 'hond – honte'], `Dief → diewe, brief → briewe, hond → honde.`),
    A(5, `Watter bewering oor ei en y is waar?`, `Albei klink dieselfde; leer elke spelling.`, [`Ei klink altyd anders as y in alle woorde.`, 'Y word net aan die einde van woorde gebruik.', 'Ei word net aan die begin van woorde gebruik.'], `Daar is geen eenvoudige reël nie; "tyd" het y in die middel en "klein" het ei in die middel.`),
    A(5, `Wat is die meervoud van "lyf"?`, 'lywe', ['lyfe', 'lyve', 'lyffe'], `Die f word w: ly-we.`),
  ],
};

// =====================================================================================
// 18. Skryftekens
// =====================================================================================
const key = (cx: number, symbol: string) => rect(cx - 30, 30, 60, 60, GREY, 10) + symbol;
const SYM = {
  kappie: (cx: number, cy: number) => path(`M${cx - 14} ${cy + 8} L${cx} ${cy - 8} L${cx + 14} ${cy + 8}`, 'none', 'stroke-width="4"'),
  deel: (cx: number, cy: number) => circ(cx - 8, cy, 4, '#333') + circ(cx + 8, cy, 4, '#333'),
  akuut: (cx: number, cy: number) => line(cx - 7, cy + 9, cx + 7, cy - 9, 'stroke-width="4"'),
  afkap: (cx: number, cy: number) => path(`M${cx + 2} ${cy - 12} Q${cx + 8} ${cy} ${cx - 4} ${cy + 12}`, 'none', 'stroke-width="4"'),
  koppel: (cx: number, cy: number) => line(cx - 12, cy, cx + 12, cy, 'stroke-width="5"'),
};
const MARKS_SVG =
  key(52, SYM.kappie(52, 60)) + key(126, SYM.deel(126, 60)) + key(200, SYM.akuut(200, 60)) + key(274, SYM.afkap(274, 60)) + key(348, SYM.koppel(348, 60)) +
  arrow(52, 98, 52, 140) + arrow(126, 98, 126, 140) + arrow(200, 98, 200, 140) + arrow(274, 98, 274, 140) + arrow(348, 98, 348, 140) +
  rect(22, 170, 60, 60, GOLD, 8) + SYM.kappie(52, 160) +
  rect(96, 170, 60, 60, GOLD, 8) + SYM.deel(126, 160) +
  rect(170, 170, 60, 60, GOLD, 8) + SYM.akuut(200, 160) +
  rect(244, 170, 28, 60, BLUE, 6) + rect(284, 170, 28, 60, BLUE, 6) + SYM.afkap(278, 182) +
  rect(318, 170, 28, 60, GREEN, 6) + rect(354, 170, 28, 60, GREEN, 6) + SYM.koppel(350, 205);

const U18: Unit = {
  id: 'afrikaans-skryftekens',
  title: B('Skryftekens: kappie, deelteken, koppelteken en afkappingsteken', 'Diacritics and word marks'),
  blurb: B('Klein tekentjies, groot verskil: sê of se? voel of voël?', 'Tiny marks, big difference: sê or se? voel or voël?'),
  pic: 'pencil',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Writing marks: circumflex, diaeresis, hyphen' },
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Writing marks: apostrophe, diaeresis' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Writing marks' },
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Writing marks' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Accents and writing marks' },
  ],
  pages: [
    P('Die kappie', `Die kappie (^) kom op e en o in sommige woorde: ê en ô.\n\n• sê, lê, hê\n• wêreld, pêrel, bêre, nêrens\n• môre\n\nPas op vir "sê" en "se": met 'n kappie is "sê" 'n werkwoord (om iets te sê). Sonder kappie wys "se" op besit: "Anna se hond".`, 'pencil'),
    P('Die deelteken', `Die deelteken (¨) staan op 'n klinker wat apart van die klinker voor dit uitgespreek word:\n\n• ë: reën, geëet, hoë, oë, ideë\n• ï: beïnvloed\n\nDit maak 'n verskil: "voël" (die dier) en "voel" (om iets te voel) is twee verskillende woorde.\n\nDie akuut (´) kom in sommige leenwoorde en as klemteken voor.`, 'bird'),
    P('Koppelteken en afkappingsteken', `Die koppelteken (-) verbind dele van 'n woord: Suid-Afrika, T-hemp, 10-jarige.\n\nDie afkappingsteken (') wys dat een of meer letters weggelaat is:\n• ek's (ek is), hy's (hy is)\n• ons s'n (ons een)\n• 'n (die lidwoord, altyd met 'n kleinletter)\n\nPas op: "dis" skryf ons sonder afkappingsteken.`, 'memo', `'n Sin kan met 'n hoofletter in die tweede woord begin: "'n Man het gekom." Die 'n self kry nooit 'n hoofletter nie, maar die woord daarna wel.`),
    P('Die tekenpaneel', `Hier is die tekens as sleutels op 'n sleutelbord. Onder elke sleutel sien jy waar die teken in 'n woord kom: bo 'n letter, tussen letters of tussen twee woorddele. Tik op die kolle om meer te lees.`, 'keyboard', undefined,
      D(MARKS_SVG, [
        ['kappie', 52, 205, 'Kappie', 'Staan bo e of o: sê, lê, hê, môre, wêreld.'],
        ['deel', 126, 205, 'Deelteken', 'Twee kolletjies bo e of i: reën, voël, hoë, beïnvloed.'],
        ['akuut', 200, 205, 'Akuut', `'n Skuinsstreepie. Kom in sommige leenwoorde en as klemteken voor.`],
        ['afkap', 278, 216, 'Afkappingsteken', `Wys dat letters weggelaat is: ek's, ons s'n.`],
        ['koppel', 350, 224, 'Koppelteken', 'Verbind dele van een woord: Suid-Afrika, T-hemp.'],
      ])),
    P('Foutjagter', `Lees: "Môre sê Ma dat die voël wat in die tuin lê, in die reën sal bly. Ek's seker dis 'n Suid-Afrikaanse voël."\n\nHierdie kort teks het ses woorde met kappies en deeltekens (môre, sê, voël, lê, reën, voël), een afkappingsteken in "ek's", die lidwoord 'n en 'n koppelteken in Suid-Afrikaanse.\n\nAs jy hierdie tekens vergeet, is die woord verkeerd gespel.`, 'magnifying-glass-tilted-left'),
  ],
  asks: [
    A(1, `Hoe skryf ons die dag ná vandag?`, 'môre', ['more', 'mor', 'mòre'], `Môre het 'n kappie op die o.`),
    A(1, `Watter teken staan in "voël"?`, 'deelteken', ['kappie', 'afkappingsteken', 'koppelteken'], `Die twee kolletjies op die e is 'n deelteken.`),
    A(1, `Watter woord is reg gespel?`, 'reën', ['reen', 'rean', 'reên'], `Reën het 'n deelteken op die e.`),
    A(1, `Watter woord het 'n afkappingsteken?`, `ek's`, ['dit', 'ons', 'hulle'], `In "ek's" is die letter i van "is" weggelaat.`),
    A(2, `Wat beteken "ek's"?`, 'ek is', ['ek het', 'ek sal', 'ek was'], `Die afkappingsteken vervang die i van "is".`),
    A(2, `Die kat wil in die son ___.`, 'lê', ['le', 'lé', 'leë'], `Die werkwoord "lê" het 'n kappie.`),
    A(2, `Watter woord is reg gespel?`, 'wêreld', ['wereld', 'wêrld', 'werêld'], `Wêreld het 'n kappie op die eerste e.`),
    A(2, `Watter woord is reg gespel?`, 'geëet', ['geeet', 'geêet', 'geëët'], `Die tweede e kry 'n deelteken omdat dit apart uitgespreek word.`),
    A(2, `Watter woord is reg gespel? 'n Kosbare wit krale in 'n oestersel is 'n ___.`, 'pêrel', ['perel', 'pèrel', 'pérel'], `Pêrel het 'n kappie op die eerste e.`),
    A(2, `Watter naam is reg geskryf?`, 'Suid-Afrika', ['SuidAfrika', 'Suid Afrika', 'Suid-afrika'], `Ons gebruik 'n koppelteken en 'n hoofletter in albei dele.`),
    A(3, `Hoe skryf ons 'n hemp wat soos 'n T lyk?`, 'T-hemp', ['Themp', 'T hemp', 't-hemp'], `'n Letter plus woord word met 'n koppelteken verbind.`),
    A(3, `Watter sin gebruik "se" en "sê" reg?`, 'Ma sê dat Anna se sak weg is.', ['Ma se dat Anna sê sak weg is.', 'Ma se dat Anna se sak weg is.', 'Ma sê dat Anna sê sak weg is.'], `"Sê" is die werkwoord, "se" wys besit.`),
    A(3, `Watter woord is reg gespel?`, 'oë', ['oe', 'oê', 'öe'], `Oë (meervoud van oog) het 'n deelteken.`),
    A(3, `Watter spelling is reg? "Ek kan my skoen ___ vind."`, 'nêrens', ['nerens', 'nèrens', 'nérens'], `Nêrens het 'n kappie.`),
    A(3, `Watter woord is reg gespel?`, 'hê', ['he', 'hè', 'heë'], `"Hê" is 'n werkwoord met 'n kappie.`),
    A(3, `Hoe skryf ons "'n 10-jarige seun" reg?`, `'n 10-jarige seun`, [`'n 10 jarige seun`, `'n 10jarige seun`, `'n 10-Jarige seun`], `Tussen die syfer en die woord kom 'n koppelteken.`),
    A(4, `Watter sin gebruik die afkappingsteken korrek?`, `Ek's baie bly.`, ['Eks baie bly.', `Ek'is baie bly.`, `E'k's baie bly.`], `Die afkappingsteken kom op die plek van die weggelate letter.`),
    A(4, `Ons huis is groter as hulle huis. Hoe sê ons dit korter?`, `Ons s'n is groter as hulle s'n.`, ['Ons sn is groter as hulle sn.', `Ons s'n is groter as hulle sn.`, `Ons sn is groter as hulle s'n.`], `"S'n" vervang "se huis" en kry 'n afkappingsteken.`),
    A(4, `Watter sin het al die tekens reg?`, 'Môre sê Ma dat die voël in die reën lê.', ['More sê Ma dat die voël in die reën lê.', 'Môre sê Ma dat die voel in die reën lê.', 'Môre sê Ma dat die voël in die reen lê.'], `Die ander drie het 'n teken vergeet.`),
    A(4, `Watter teken staan op die i in "beïnvloed"?`, 'deelteken', ['kappie', 'akuut', 'koppelteken'], `Die twee kolletjies wys dat die i apart uitgespreek word.`),
    A(4, `Wat is die verskil tussen "voël" en "voel"?`, `"Voël" is 'n dier; "voel" is 'n werkwoord.`, [`"Voël" is 'n werkwoord; "voel" is 'n dier.`, `Daar is geen verskil in betekenis nie.`, `"Voël" is 'n kleur; "voel" is 'n gevoel.`], `Die deelteken verander die woord se betekenis.`),
    A(5, `Hoeveel woorde met 'n kappie of deelteken is daar in: "Die voël sê dat die wêreld se reën lê."?`, 'vyf', ['drie', 'vier', 'ses'], `Voël, sê, wêreld, reën, lê. "Se" het geen teken nie.`),
    A(5, `Hoeveel afkappingstekens kom voor in: "Ek's seker dat hy's laat, maar ons s'n is nie daar nie."?`, 'drie', ['een', 'twee', 'vier'], `Ek's, hy's en s'n.`),
    A(5, `Watter sin is heeltemal reg?`, `Ek's seker dis 'n Suid-Afrikaanse voël.`, [`Eks seker dis 'n Suid-Afrikaanse voël.`, `Ek's seker dis 'n Suid-afrikaanse voël.`, `Ek's seker dis 'n Suid-Afrikaanse voel.`], `Die ander drie het onderskeidelik 'n afkappingsteken, 'n hoofletter of 'n deelteken vergeet.`),
  ],
};

// =====================================================================================
// 19. Sinonieme en antonieme
// =====================================================================================
const pan = (cx: number, y: number, itemFill: string) =>
  line(cx - 20, 90, cx - 28, y) + line(cx + 20, 90, cx + 28, y) +
  path(`M${cx - 34} ${y} Q${cx} ${y + 28} ${cx + 34} ${y} Z`, '#cfd8dc') + circ(cx, y - 14, 14, itemFill);
const BALANCE_SVG =
  rect(70, 250, 60, 14, GREY, 4) + rect(95, 92, 10, 158, GREY, 3) + rect(25, 84, 150, 10, '#b0bec5', 4) + circ(100, 88, 8, GOLD) +
  pan(42, 150, BLUE) + pan(158, 150, BLUE) +
  path('M300 196 L278 252 L322 252 Z', GREY) +
  path('M205 226 L395 164 L395 176 L205 238 Z', '#e8c99b') +
  circ(228, 212, 13, ORANGE) + circ(372, 150, 13, GREEN) +
  line(210, 270, 390, 270, 'stroke-dasharray="3 6"');

const U19: Unit = {
  id: 'afrikaans-sinonieme-antonieme',
  title: B('Sinonieme en antonieme', 'Synonyms and antonyms'),
  blurb: B('Woorde wat dieselfde sê en woorde wat teenoor mekaar staan: kies die beste woord.', 'Words that say the same and words that stand opposite: pick the best word.'),
  pic: 'balance-scale',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Synonyms and antonyms' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Synonyms and antonyms' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Synonyms and antonyms' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Synonyms and antonyms' },
  ],
  pages: [
    P('Sinonieme: dieselfde betekenis', `'n Sinoniem is 'n woord met dieselfde of byna dieselfde betekenis as 'n ander woord.\n\n• mooi – pragtig\n• vinnig – snel\n• groot – reusagtig, enorm, massief\n• moeg – uitgeput\n• huis – woning\n\nSinonieme help ons om nie dieselfde woord weer en weer te gebruik nie. Maar pas op: die woorde is selde presies dieselfde. "Pragtig" is sterker as "mooi".`, 'balance-scale'),
    P('Antonieme: teenoorgestelde betekenis', `'n Antoniem is 'n woord met die teenoorgestelde betekenis.\n\n• hard – sag\n• ryk – arm\n• oop – toe\n• dag – nag\n• kurkdroog – sopnat\n• dapper – bang\n\nSommige woorde het meer as een antoniem, afhangende van hoe jy dit gebruik. "Swaar" is die antoniem van "lig" (die sak is swaar), maar ook van "maklik" (die toets is swaar).`, 'left-right-arrow'),
    P('Die weegskaal en die wipplank', `Dink aan sinonieme as 'n weegskaal in balans: albei kante weeg dieselfde. Antonieme is soos 'n wipplank: een kant is hoog en die ander een laag.\n\nTik die kolle.`, 'balance-scale', undefined,
      D(BALANCE_SVG, [
        ['pan1', 42, 138, 'Linkerpan', 'Een woord, byvoorbeeld "mooi".'],
        ['pan2', 158, 138, 'Regterpan', 'Die sinoniem, byvoorbeeld "pragtig". Albei pans is in balans.'],
        ['beam', 100, 88, 'Die balk is gelyk', 'Sinonieme het dieselfde of byna dieselfde gewig (betekenis).'],
        ['low', 228, 212, 'Lae kant', 'Een woord van die paar, byvoorbeeld "laag" of "sag".'],
        ['high', 372, 150, 'Hoë kant', 'Die antoniem: "hoog" of "hard". Hulle staan teenoor mekaar.'],
        ['fulcrum', 300, 232, 'Die draaipunt', 'Die betekenis wat hulle deel, maar in teenoorgestelde rigtings: hoogte, hardheid, gewig.'],
      ])),
    P('Kies die beste woord', `Sinonieme is nie altyd gelyk nie. Ons kies die woord wat die beste pas.\n\nVoorbeeld: koud – yskoud – lou. "Yskoud" is baie sterker as "koud". "Lou" is half-warm.\n\nOok loop-woorde verskil: stap, slenter, draf, hardloop, storm. Elkeen wys 'n ander spoed.\n\n'n Tesourus (sinoniemwoordeboek) help jou om woorde te vind.`, 'thinking-face'),
    P('Verbeter die teks', `Lees: "Dit was 'n baie koue dag in die Karoo. Die wind was sterk en die lug was grys. Die kinders was koud en hulle het vinnig huis toe geloop. Hulle het warm sop gedrink. Die sop was lekker en warm."\n\nHier is 'n beter weergawe: "Dit was 'n yskoue dag in die Karoo. Die wind was snerpend en die lug donker. Die kinders het gebewe en huis toe gehaas. Hulle het stomende sop gedrink. Die sop was heerlik."`, 'cloud-with-rain'),
  ],
  asks: [
    A(1, `Watter woord is 'n sinoniem van "mooi"?`, 'pragtig', [`afstootlik`, `ongemaklik`, 'koud'], `"Pragtig" beteken byna dieselfde as "mooi".`),
    A(1, `Watter woord is die antoniem van "warm"?`, 'koud', ['nat', 'dik', 'stadig'], `Warm en koud is teenoorgesteld.`),
    A(1, `Wat is die antoniem van "dag"?`, 'nag', ['son', 'middag', 'week'], `Dag en nag staan teenoor mekaar.`),
    A(1, `Wat beteken "sinoniem"?`, `woord met byna dieselfde betekenis`, [`woord met die teenoorgestelde betekenis`, `woord wat amper dieselfde klink`, `woord met twee verskillende betekenisse`], `Sinoniem beteken dieselfde betekenis.`),
    A(2, `Watter woord is 'n sinoniem van "vinnig"?`, 'snel', ['stadig', 'swaar', 'laat'], `Vinnig en snel beteken dieselfde.`),
    A(2, `Wat is die antoniem van "oop"?`, 'toe', ['oud', 'hoog', 'bo'], `Die deur is oop of toe.`),
    A(2, `Wat is die antoniem van "kurkdroog"?`, 'sopnat', ['skerp', 'bitter', 'swaar'], `Kurkdroog en sopnat is uiterstes van nat en droog.`),
    A(2, `Wat is die antoniem van "arm"?`, 'ryk', ['slim', 'sterk', 'vriendelik'], `Arm en ryk is teenoorgesteld.`),
    A(2, `Watter woord is 'n sinoniem van "huis"?`, 'woning', [`tuinhek`, `dakbalk`, `voordeur`], `Woning beteken ook 'n plek waar mense bly.`),
    A(2, `Wat is die antoniem van "vol"?`, 'leeg', ['nat', 'wyd', 'hoog'], `Vol en leeg is teenoorgesteld.`),
    A(3, `Watter woord is die sterkste?`, 'yskoud', [`koelerig`, `louwarm`, 'koud'], `Yskoud wys 'n uiterste koue.`),
    A(3, `Watter woord is 'n sinoniem van "groot"?`, 'reusagtig', [`piepklein`, `onbeduidend`, `miniatuur`], `Reusagtig beteken baie groot.`),
    A(3, `Watter paar is antonieme?`, 'sterk – swak', ['groot – reusagtig', 'mooi – pragtig', 'vinnig – snel'], `Die ander drie pare is sinonieme.`),
    A(3, `Watter paar is sinonieme?`, 'mooi – pragtig', [`hard – sagmoedig`, `oop – gesluit`, `ryk – behoeftig`], `Die ander drie pare is teenoorgesteld.`),
    A(3, `Watter werkwoord wys die vinnigste beweging?`, 'hardloop', [`wandel`, `drentel`, `strompel`], `Hardloop is vinniger as draf, stap en slenter.`),
    A(3, `Wat is die antoniem van "dapper"?`, 'bang', ['moedig', 'heldhaftig', 'onverskrokke'], `Dapper en bang is teenoorgesteld.`),
    A(4, `"Dit was 'n baie koue dag." Watter woord vervang "baie koue" die beste?`, 'yskoue', ['lou', 'koelerige', 'bietjie koue'], `Yskoue sê alles in een woord.`),
    A(4, `Watter lys bevat net sinonieme van "groot"?`, 'reusagtig, enorm, massief', ['reusagtig, klein, massief', 'enorm, nietig, vlak', 'massief, piepklein, groot'], `In die ander lyste kom woorde voor wat nie "groot" beteken nie.`),
    A(4, `Hoe help 'n tesourus 'n skrywer?`, 'Dit gee ander woorde met dieselfde betekenis.', [`Dit wys hoe 'n woord gespel word.`, `Dit gee die betekenis van 'n woord in 'n ander taal.`, 'Dit wys die meervoud van woorde.'], `Tesourus = sinoniemwoordeboek.`),
    A(4, `Die kat het ___ nader gesluip, sonder om 'n geluid te maak. Watter woord pas?`, 'geruisloos', ['luidrugtig', 'skreeuend', 'dawerend'], `Sonder geluid = geruisloos.`),
    A(4, `Watter woord kan "baie moeg" vervang?`, 'uitgeput', [`opgewonde`, 'gretig', `uitbundig`], `Uitgeput beteken heeltemal moeg.`),
    A(5, `Wat is die antoniem van "swaar" in "Die wiskundetoets was swaar"?`, 'maklik', ['stadig', 'kort', 'vlak'], `Swaar beteken hier moeilik; die antoniem is maklik. By 'n swaar sak sou die antoniem "lig" wees.`),
    A(5, `Watter reeks gaan van swak na sterk?`, 'lou, warm, kokend', ['kokend, warm, lou', 'warm, lou, kokend', 'kokend, lou, warm'], `Lou is net effens warm, kokend is die sterkste.`),
    A(5, `Wat is die antoniem van die antoniem van "hoog"?`, 'hoog', ['laag', 'diep', 'hoër'], `Die antoniem van hoog is laag, en die antoniem van laag is weer hoog.`),
  ],
};

// =====================================================================================
// 20. Homonieme, homofone en woorde wat verwar
// =====================================================================================
const SPLIT_SVG =
  rect(15, 15, 370, 125, '#ffffff', 14) + line(200, 15, 200, 140) +
  rect(25, 82, 42, 30, '#a1887f', 6) + path('M67 82 L140 82 Q146 100 128 112 L67 112 Z', '#cfd8dc') +
  rect(240, 35, 90, 92, '#ffffff', 4) + path('M318 35 L330 47 L318 47 Z', GREY) +
  line(252, 62, 318, 62) + line(252, 77, 318, 77) + line(252, 92, 318, 92) + line(252, 107, 300, 107) +
  rect(165, 62, 70, 38, GOLD, 8) +
  rect(15, 155, 370, 130, '#ffffff', 14) + line(200, 155, 200, 285) +
  rect(45, 218, 110, 14, '#c8995a', 3) + rect(55, 232, 10, 32, '#c8995a', 2) + rect(135, 232, 10, 32, '#c8995a', 2) +
  rect(45, 190, 110, 10, '#c8995a', 3) + rect(55, 200, 8, 18, '#c8995a', 2) + rect(137, 200, 8, 18, '#c8995a', 2) +
  path('M235 215 L300 178 L365 215 Z', PINK) + rect(245, 215, 14, 45, '#ffffff', 2) + rect(284, 215, 14, 45, '#ffffff', 2) + rect(325, 215, 14, 45, '#ffffff', 2) +
  rect(235, 260, 130, 12, GREY, 3) + circ(300, 200, 8, GOLD) +
  rect(165, 208, 70, 38, GOLD, 8);

const U20: Unit = {
  id: 'afrikaans-homonieme-homofone',
  title: B('Homonieme, homofone en woorde wat verwar', 'Homonyms, homophones and confusables'),
  blurb: B('Een woord, twee prentjies: blad, bank en ken. En woorde wat dieselfde klink: maar en maer.', 'One word, two pictures: blad, bank and ken, and words that sound the same: maar and maer.'),
  pic: 'bank',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Homonyms and homophones' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Words that are confused' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Homonyms and homophones' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Homonyms and homophones' },
  ],
  pages: [
    P('Homonieme: een woord, twee betekenisse', `'n Homoniem is 'n woord wat dieselfde klink en dieselfde gespel word, maar verskillende betekenisse het.\n\n• ken: die onderste deel van die gesig; ook "ek ken jou" (ek weet wie jy is)\n• blad: 'n vel papier; ook die skerp deel van 'n mes\n• bank: 'n sitplek; ook 'n plek waar jy geld bêre\n• pad: 'n pad om op te ry; ook 'n amfibie\n• slot: iets om 'n deur te sluit; ook die einde ("ten slotte")\n\nDie sin (die konteks) wys watter betekenis bedoel word.`, 'maple-leaf'),
    P('Een kaart, twee prente', `Hier is twee "gesplete kaarte". Elke woord in die goue blokkie het twee prentjies.\n\nTik die kolle om te sien watter betekenis by watter prentjie hoort.`, 'bank', undefined,
      D(SPLIT_SVG, [
        ['leaf', 100, 97, 'blad: deel van \'n mes', `Die plat, skerp deel van 'n mes: "Die blad van die mes is skerp."`],
        ['page', 285, 78, 'blad: vel papier', `'n Vel of bladsy papier: "Skryf op die blad."`],
        ['w1', 200, 81, 'dieselfde woord', 'Altwee prentjies het dieselfde spelling en klank: blad.'],
        ['bench', 100, 225, 'bank: sitplek', `'n Lang sitplek in die tuin: "Ons sit op die bank."`],
        ['bank', 300, 235, 'bank: geldinstelling', `'n Plek waar jy geld bêre: "Ma gaan na die bank."`],
        ['w2', 200, 227, 'dieselfde woord', 'Weer dieselfde spelling en klank, ander betekenis: bank.'],
      ])),
    P('Homofone: dieselfde klank, ander spelling', `'n Homofoon is 'n woord wat dieselfde klink as 'n ander woord, maar anders gespel word en 'n ander betekenis het.\n\n• maar (teenstelling) – maer (dun): "Hy is maer, maar sterk."\n• blyk (verskyn) – bleik (bleek): "Sy gesig was bleik."\n• hard (nie sag nie) – hart (die organ): "My hart klop hard."\n\nOnthou: homonieme = dieselfde spelling; homofone = ander spelling.`, 'ear'),
    P('Woorde wat verwar', `Party woorde lyk of klink naby aan mekaar en word verwar:\n\n• se (besit) en sê (om te praat): "Anna se hond", "Wat sê jy?"\n• die (lidwoord) en dié (hierdie): "Dié boek is nuut."\n• dit en dat: "Dit reën." / "Ek weet dat dit reën."\n• drink (werkwoord) en drank (iets om te drink): "Ek drink 'n koue drank."\n\nLees die sin tot aan die einde voor jy kies.`, 'thinking-face'),
    P('Bruno en die blad', `Lees hierdie klein storie:\n\n"Lerato se hond, Bruno, sit op die bank in die tuin. Hy kou aan 'n blad uit Lerato se skrif. 'Bruno!' skree Lerato. 'Dis my huiswerk!' Bruno kyk skuldig en lek sy ken. 'Hy ken my stem,' sê Lerato, 'maar hy luister nie.'"\n\nKyk hoe "bank", "blad" en "ken" almal homonieme is.`, 'dog-face'),
  ],
  asks: [
    A(1, `Watter woord is 'n homoniem (een spelling, meer as een betekenis)?`, 'bank', ['kat', 'hond', 'boom'], `Bank is 'n sitplek én 'n plek vir geld.`),
    A(1, `Wat beteken "ken" in: "Hy krap aan sy ken."?`, `deel van die gesig`, [`om iets goed te weet`, `om iets raak te sien`, `om iets stil te hoor`], `Hier is dit 'n selfstandige naamwoord vir 'n deel van die gesig.`),
    A(1, `Watter woord is 'n homofoon van "maar"?`, 'maer', ['maan', 'mare', 'baar'], `Maar en maer klink dieselfde maar word anders gespel.`),
    A(1, `Wat is 'n homofoon?`, `Woorde wat eenders klink maar anders spel.`, [`Woorde wat dieselfde spel en dieselfde klink.`, 'Woorde met teenoorgestelde betekenis.', `Woorde wat aan die einde op mekaar rym.`], `Homofoon = dieselfde klank, ander spelling.`),
    A(2, `Wat beteken "blad" in: "Ek skryf op die blad."?`, 'vel papier', [`die skerp deel van 'n mes`, 'kos', 'kledingstuk'], `Jy skryf op papier.`),
    A(2, `Wat beteken "bank" in: "Ma sit op die bank in die tuin."?`, `'n sitplek`, [`'n plek wat geld bêre`, `'n boom`, `'n kos`], `Mense sit op 'n bank.`),
    A(2, `Die hond is baie ___.`, 'maer', ['maar', 'meer', 'mear'], `Maer beteken dun.`),
    A(2, `Ek wil gaan, ___ dit reën.`, 'maar', ['maer', 'mear', 'moer'], `Maar wys 'n teenstelling.`),
    A(2, `Wat beteken "pad" in: "Die pad spring die dam in."?`, `'n amfibie`, [`'n pad vir motors`, `'n stuk grond`, `'n tipe boom`], `Net 'n dier kan spring en swem.`),
    A(2, `Watter woord beteken "hierdie"?`, 'dié', ['die', 'dit', 'dat'], `"Dié boek" beteken "hierdie boek".`),
    A(3, `Sy gesig was ___ van die skrik.`, 'bleik', ['blyk', 'bleek', 'blik'], `Bleik beteken baie bleek.`),
    A(3, `Dit sal ___ dat hy reg was.`, 'blyk', ['bleik', 'blek', 'blijk'], `Blyk beteken verskyn of aan die lig kom.`),
    A(3, `In watter sin beteken "slot" die einde?`, 'Ten slotte het ons almal gelag.', ['Ek het die slot op die hek gesluit.', 'Die slot is koperkleurig.', 'Hy het die sleutel in die slot gesteek.'], `"Ten slotte" beteken uiteindelik.`),
    A(3, `Wat beteken "lig" in: "Die sak is baie lig."?`, 'nie swaar nie', [`helder van kleur`, `'n lamp in die huis`, `'n rekening om te betaal`], `Lig het ook ander betekenisse, maar hier gaan dit oor gewig.`),
    A(3, `Wat is die verskil tussen "se" en "sê"?`, 'Se wys besit; sê beteken om te praat.', ['Sê wys besit; se beteken om te praat.', `Albei is werkwoorde wat praat beteken.`, `Daar is geen verskil tussen hulle nie.`], `"Anna se hond" teenoor "Wat sê jy?"`),
    A(3, `In die storie kom "ken" twee keer voor. Wat is die verskil?`, `Eers is dit 'n gesigsdeel, daarna "weet".`, [`Eers beteken dit "weet", daarna is dit 'n bank.`, `Albei beteken "weet" in die storie.`, `Albei beteken "gesig" in die storie.`], `Ken is 'n homoniem.`),
    A(4, `Watter sin gebruik dieselfde woord twee keer met verskillende betekenisse?`, 'Ek ken die man met die lang ken.', [`Ek ken die man wat my ook ken.`, `Die hond ruik die ander hond daar.`, `Hy lees 'n boek in die groot boekery.`], `In die eerste is een "ken" 'n werkwoord en die ander 'n selfstandige naamwoord.`),
    A(4, `Die dokter sê my ___ klop sterk.`, 'hart', ['hard', 'hat', 'hert'], `Hart is die organ in jou bors.`),
    A(4, `Watter woord is 'n selfstandige naamwoord in: "Ek drink 'n koue drank."?`, 'drank', ['drink', 'koue', `Ek drink`], `Drank is iets om te drink.`),
    A(4, `Watter sin gebruik "sê" en "se" reg?`, 'Wat sê Anna se ma?', ['Wat se Anna sê ma?', 'Wat sê Anna sê ma?', 'Wat se Anna se ma?'], `Sê is werkwoord; se wys besit.`),
    A(4, `Hoe weet jy watter betekenis 'n homoniem in 'n sin het?`, `Kyk na die konteks van die sin.`, [`Kyk hoe lank die woord is in die sin.`, `Raai net die eerste een.`, 'Kyk na die laaste letter.'], `Die konteks wys die betekenis.`),
    A(5, `Watter paar is homofone (nie homonieme nie)?`, 'maar – maer', ['bank – bank', 'blad – blad', 'slot – slot'], `Maar en maer word anders gespel; die ander pare word presies dieselfde gespel.`),
    A(5, `"Hy het sy ken in sy hand gesit en 'n storie gelees. Hy ken die einde reeds." Hoeveel verskillende betekenisse van "ken" kom voor?`, 'twee', ['een', 'drie', 'vier'], `Een as deel van die gesig, een as "weet".`),
    A(5, `Watter sin is dubbelsinnig as gevolg van 'n homoniem?`, 'Die blad lê op die tafel.', ['Die boek lê op die tafel.', 'Die hond lê onder die tafel.', 'Ons eet by die tafel.'], `"Blad" kan 'n vel papier of die skerp deel van 'n mes wees.`),
  ],
};

export const UNITS_AFRIKAANS2: Unit[] = [U11, U12, U13, U14, U15, U16, U17, U18, U19, U20];
