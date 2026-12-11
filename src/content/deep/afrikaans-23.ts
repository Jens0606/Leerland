// Afrikaans Huistaal, Graad 1-3 (ages 6-8): kappie en deelteken, lettergrepe, homofone, dae en maande,
// alfabet en woordeboek, hoofletters en punte, leestekens, sinsoorte, naamwoorde en werkwoorde, byvoeglike naamwoorde en bywoorde.
// Language course: lesson and question text is Afrikaans only (the same text in the `af` and `en` fields).
import { B, type Ask, type Both, type Page, type Unit } from './kit';

const A = (s: string): Both => B(s, s);
type Parts = Array<[string, number, number, string, string]>;
const pg = (title: string, text: string, extra: { pic?: string; fun?: string; svg?: string; parts?: Parts } = {}): Page => ({
  title: A(title),
  text: A(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: A(extra.fun) } : {}),
  ...(extra.svg && extra.parts
    ? { diagram: { svg: extra.svg, parts: extra.parts.map(([id, x, y, n, i]) => ({ id, x, y, name: A(n), info: A(i) })) } }
    : {}),
});
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  q: A(q),
  a: A(a),
  wrong: [A(w[0]), A(w[1]), A(w[2])],
  why: A(why),
  hard,
  ...(pic ? { pic } : {}),
});
const S = `stroke="#333" stroke-width="2"`;

// ---------------------------------------------------------------- 22 kappie en deelteken
const KAPPIE = `<rect x="25" y="30" width="165" height="240" rx="16" fill="#fff3b0" ${S}/>
<path d="M65 80L108 48L151 80" fill="none" stroke="#e8743b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M68 165H148A40 40 0 1 0 136 196" fill="none" stroke="#333" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="210" y="30" width="165" height="240" rx="16" fill="#cfe8ff" ${S}/>
<circle cx="256" cy="75" r="10" fill="#e8743b" ${S}/><circle cx="330" cy="75" r="10" fill="#e8743b" ${S}/>
<path d="M253 165H333A40 40 0 1 0 321 196" fill="none" stroke="#333" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;

const U22: Unit = {
  id: 'afrikaans-g-kappie-deelteken',
  title: B('Kappie en deelteken', 'Circumflex and diaeresis'),
  blurb: A('Sommige letters dra \'n dakkie of twee kolletjies. Wat sê hulle?'),
  pic: 'house',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: Kappiewoorde and deeltekenwoorde' }],
  pages: [
    pg('Die kappie', `Die kappie is 'n klein dakkie bo 'n letter.\n\nOns skryf: ê en ô.\n\nsê, pêrel, môre`, { pic: 'house', fun: `Die kappie is soos 'n klein dak bo die letter.` }),
    pg('Die deelteken', `Die deelteken is twee kolletjies bo 'n letter: ë.\n\nDit wys: hier begin 'n nuwe klank.\n\nseël, hoë, reën`, { pic: 'cloud-with-rain' }),
    pg('Kappie of kolletjies?', `Links is 'n kappie. Regs is 'n deelteken.\n\nTik die genommerde kolletjies.`, {
      svg: KAPPIE,
      parts: [
        ['kappie', 108, 62, `Kappie`, `Die dakkie bo die e. Dit gee ê, soos in sê.`],
        ['e1', 100, 170, `Letter ê`, `Dit is die letter e met sy dakkie.`],
        ['kolle', 293, 75, `Deelteken`, `Twee kolletjies bo die e. Dit gee ë, soos in reën.`],
        ['e2', 293, 170, `Letter ë`, `Dit is die letter e met twee kolletjies.`],
      ],
    }),
    pg('Sommige woorde het niks', `Nie elke woord het 'n kappie of kolletjies nie.\n\nster, werf, dae\n\nDie e staan alleen.`, { pic: 'star' }),
  ],
  asks: [
    k(1, `Hoe lyk 'n kappie?`, `Soos 'n dakkie`, [`Soos twee kolletjies`, `Soos 'n streepie`, `Soos 'n sterretjie`], `Die kappie is 'n klein dakkie bo 'n letter.`, 'house'),
    k(1, `Hoe lyk 'n deelteken?`, `Twee kolletjies`, [`'n Dakkie`, `Een kolletjie`, `'n Streepie`], `Die deelteken is twee kolletjies bo 'n letter.`),
    k(1, `Watter woord is reg geskryf?`, `môre`, [`more`, `möre`, `moré`], `Môre het 'n kappie bo die o.`, 'sun-behind-cloud'),
    k(1, `Hoe heet die twee kolletjies bo 'n letter?`, `Deelteken`, [`Kappie`, `Punt`, `Komma`], `Twee kolletjies is 'n deelteken.`),
    k(2, `Watter woord het 'n kappie?`, `pêrel`, [`reën`, `seël`, `hoë`], `Pêrel het 'n dakkie bo die e.`),
    k(2, `Watter woord het 'n deelteken?`, `seël`, [`sê`, `môre`, `pêrel`], `Seël het twee kolletjies bo die e.`),
    k(2, `Ek ___ dankie. Watter woord pas?`, `sê`, [`se`, `së`, `sé`], `Sê het 'n kappie.`, 'speaking-head'),
    k(2, `Die wolk gee ___. Watter woord is reg?`, `reën`, [`reen`, `rëen`, `reèn`], `Reën het twee kolletjies bo die tweede e.`, 'cloud-with-rain'),
    k(2, `Watter woord het GEEN kappie of kolletjies nie?`, `ster`, [`môre`, `seël`, `pêrel`], `In ster staan die e alleen.`, 'star'),
    k(3, `Watter woord is reg geskryf?`, `koeël`, [`koeel`, `koeêl`, `kôeël`], `Koeël het kolletjies bo die laaste e.`),
    k(3, `Waar staan die kappie in wêreld?`, `Bo die eerste e`, [`Bo die w`, `Bo die r`, `Bo die l`], `Die dakkie staan bo die e: wêreld.`, 'globe-showing-europe-africa'),
    k(3, `Watter woord het 'n kappie?`, `bêre`, [`seël`, `koeël`, `reën`], `Bêre het 'n dakkie bo die e.`),
    k(3, `Watter woord het 'n deelteken?`, `hoë`, [`wêreld`, `sê`, `môre`], `Hoë het twee kolletjies bo die e.`),
    k(3, `Hoeveel kolletjies het 'n deelteken?`, `Twee`, [`Een`, `Drie`, `Vier`], `Deel-teken: twee kolletjies.`),
    k(4, `Hoe verdeel ons môre in lettergrepe?`, `mô-re`, [`môr-e`, `m-ôre`, `mô-r-e`], `Die lettergreep mô eindig by die o.`),
    k(4, `Waar breek ons spasiëer?`, `spa-si-ëer`, [`spas-iëer`, `spasi-ëer`, `sp-asi-ëer`], `Voor die deelteken begin 'n nuwe lettergreep.`),
    k(4, `Watter twee woorde is reg geskryf?`, `sê en seël`, [`se en seel`, `së en seêl`, `se en seël`], `Sê het 'n kappie en seël het kolletjies.`),
    k(5, `Watter sin is reg geskryf?`, `Môre sê ek 'n mooi gedig.`, [`More se ek 'n mooi gedig.`, `Môre se ek 'n mooi gedig.`, `More sê ek 'n mooi gedig.`], `Môre en sê het albei 'n kappie.`),
  ],
};

// ---------------------------------------------------------------- 23 lettergrepe
const LETTERGREEP = `<rect x="20" y="215" width="360" height="10" rx="5" fill="#ddd" ${S}/>
<rect x="30" y="130" width="70" height="75" rx="12" fill="#ffd2a8" ${S}/>
<rect x="110" y="130" width="100" height="75" rx="12" fill="#c7f0c2" ${S}/>
<rect x="220" y="130" width="150" height="75" rx="12" fill="#cfe8ff" ${S}/>
<circle cx="65" cy="167" r="8" fill="#333"/>
<circle cx="145" cy="167" r="8" fill="#333"/><circle cx="175" cy="167" r="8" fill="#333"/>
<circle cx="260" cy="167" r="8" fill="#333"/><circle cx="295" cy="167" r="8" fill="#333"/><circle cx="330" cy="167" r="8" fill="#333"/>
<circle cx="145" cy="70" r="18" fill="#ffe08a" ${S}/><circle cx="175" cy="70" r="18" fill="#ffe08a" ${S}/>
<path d="M130 40l-6-12M160 38v-14M190 40l6-12" fill="none" ${S} stroke-linecap="round"/>`;

const U23: Unit = {
  id: 'afrikaans-g-lettergrepe',
  title: B('Lettergrepe verdeel', 'Splitting words into syllables'),
  blurb: A('Klap jou hande en tel die dele van \'n woord.'),
  pic: 'clapping-hands',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Dividing words into syllables' }, { grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: Open and closed syllables' }],
  pages: [
    pg('Klap die woord', `'n Lettergreep is een klap van 'n woord.\n\nhond: 1 klap\ntafel: ta-fel, 2 klappe\nolifant: o-li-fant, 3 klappe`, { pic: 'clapping-hands', fun: `Elke lettergreep het ten minste een vokaal: a, e, i, o of u.` }),
    pg('Olifant', `Kyk hoe ons olifant in blokkies breek.\n\nTik die genommerde kolletjies.`, {
      svg: LETTERGREEP,
      parts: [
        ['l1', 65, 150, `Eerste lettergreep`, `o. Dit is een klap.`],
        ['l2', 160, 150, `Tweede lettergreep`, `li. Dit is die tweede klap.`],
        ['l3', 295, 150, `Derde lettergreep`, `fant. Dit is die derde klap.`],
        ['klap', 160, 70, `Klap-hande`, `Ons klap een keer vir elke lettergreep.`],
      ],
    }),
    pg('Twee letters, twee dele', `Sit twee dieselfde konsonante in 'n woord? Ons breek tussen hulle.\n\nkat-te\nhan-de\nap-pel`, { pic: 'cat-face' }),
    pg('Oop lettergreep', `'n Lettergreep wat met 'n vokaal eindig, is oop.\n\nta-fel\nbo-me\nmô-re\n\nDie vokaal klink lank.`, { pic: 'deciduous-tree' }),
  ],
  asks: [
    k(1, `Hoeveel lettergrepe het hond?`, `1`, [`2`, `3`, `4`], `Hond is een klap.`, 'dog-face'),
    k(1, `Hoeveel lettergrepe het kat?`, `1`, [`2`, `3`, `4`], `Kat is een klap.`, 'cat-face'),
    k(1, `Hoeveel lettergrepe het tafel?`, `2`, [`1`, `3`, `4`], `Ta-fel is twee klappe.`),
    k(1, `Ons klap een keer vir elke ...`, `lettergreep`, [`letter`, `sin`, `punt`], `Een klap is een lettergreep.`, 'clapping-hands'),
    k(2, `Hoeveel lettergrepe het olifant?`, `3`, [`1`, `2`, `4`], `O-li-fant is drie klappe.`, 'elephant'),
    k(2, `Hoeveel lettergrepe het vlinder?`, `2`, [`1`, `3`, `4`], `Vlin-der is twee klappe.`, 'butterfly'),
    k(2, `Watter woord het net een lettergreep?`, `skoen`, [`tafel`, `appel`, `vlinder`], `Skoen is net een klap.`, 'running-shoe'),
    k(2, `Hoeveel lettergrepe het banaan?`, `2`, [`1`, `3`, `4`], `Ba-naan is twee klappe.`, 'banana'),
    k(2, `Hoe verdeel ons katte?`, `kat-te`, [`ka-tte`, `katt-e`, `k-atte`], `Ons breek tussen die twee t's.`),
    k(3, `Hoe verdeel ons hande?`, `han-de`, [`ha-nde`, `hand-e`, `h-ande`], `Han-de het twee lettergrepe.`),
    k(3, `Hoeveel lettergrepe het televisie?`, `4`, [`2`, `3`, `5`], `Te-le-vi-sie is vier klappe.`, 'television'),
    k(3, `Watter woord is reg verdeel?`, `ta-fel`, [`taf-el`, `t-afel`, `tafe-l`], `Ta eindig met 'n vokaal.`),
    k(3, `Elke lettergreep het ten minste een ...`, `vokaal`, [`punt`, `hoofletter`, `komma`], `Dit is a, e, i, o of u.`),
    k(3, `Watter woord het 3 lettergrepe?`, `kakkerlak`, [`hoender`, `appel`, `bessie`], `Kak-ker-lak is drie klappe.`),
    k(4, `Watter woord se eerste lettergreep is oop?`, `ta-fel`, [`kat-te`, `han-de`, `ap-pel`], `Ta eindig met die vokaal a.`),
    k(4, `Watter woord het die meeste lettergrepe?`, `olifant`, [`skoen`, `appel`, `vlinder`], `Olifant het drie, die ander een of twee.`),
    k(4, `Hoe verdeel ons mamma?`, `mam-ma`, [`ma-mma`, `mamm-a`, `m-amma`], `Ons breek tussen die twee m's.`),
    k(5, `Hoeveel lettergrepe het Johannesburg?`, `4`, [`2`, `3`, `5`], `Jo-han-nes-burg is vier klappe.`, 'cityscape'),
  ],
};

// ---------------------------------------------------------------- 24 homofone
const U24: Unit = {
  id: 'afrikaans-g-homofone',
  title: B('Dieselfde klank, ander spelling', 'Same sound, different spelling'),
  blurb: A('hart en hard klink eenders. Hoe weet jy watter een?'),
  pic: 'ear',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: The same sound spelled differently (homophones)' }],
  pages: [
    pg('Hoor die klank', `Sommige woorde klink dieselfde, maar hulle het ander spelling en ander betekenis.\n\nDie sin sê vir ons watter woord reg is.`, { pic: 'ear', fun: `Hierdie woorde heet homofone.` }),
    pg('hart en hard', `My hart klop.\n\nDie klip is hard.\n\nhart: in jou bors\nhard: nie sag nie`, { pic: 'red-heart' }),
    pg('lei en ly', `Die juffrou gaan die kinders lei.\n\nDie arme hond moet honger ly.\n\nlei: wys die pad\nly: pyn of nood hê`, { pic: 'teacher' }),
    pg('graat en graad', `Daar is 'n graat in my vis.\n\nEk is in graad twee.\n\ngraat: 'n klein been in 'n vis\ngraad: 'n klas by die skool`, { pic: 'fish' }),
  ],
  asks: [
    k(1, `My ___ klop. Watter woord pas?`, `hart`, [`hard`, `hand`, `harp`], `Jou hart klop in jou bors.`, 'red-heart'),
    k(1, `Die klip is ___. Watter woord pas?`, `hard`, [`hart`, `hand`, `harp`], `Hard beteken nie sag nie.`, 'rock'),
    k(1, `Hoe klink hart en hard?`, `Dieselfde`, [`Anders`, `Soos kat`, `Soos hond`], `Hulle klink eenders, maar word anders geskryf.`, 'ear'),
    k(1, `Daar is 'n ___ in my vis. Watter woord pas?`, `graat`, [`graad`, `gras`, `groot`], `Graat is 'n klein vissebeen.`, 'fish'),
    k(2, `Ek is in ___ twee. Watter woord pas?`, `graad`, [`graat`, `gras`, `groot`], `Graad is jou klas by die skool.`, 'school'),
    k(2, `Die juffrou sal ons ___. Watter woord pas?`, `lei`, [`ly`, `lê`, `leer`], `Lei beteken om die pad te wys.`),
    k(2, `Die hond moet honger ___. Watter woord pas?`, `ly`, [`lei`, `lê`, `lui`], `Ly beteken om pyn of nood te hê.`, 'dog-face'),
    k(2, `Watter twee woorde klink dieselfde?`, `hart en hard`, [`hart en hond`, `lei en leer`, `graat en gras`], `Hart en hard klink eenders.`),
    k(2, `Die dokter luister na jou ___ in jou bors.`, `hart`, [`hard`, `hand`, `harp`], `Die hart klop in jou bors.`, 'anatomical-heart'),
    k(3, `Wat beteken hard?`, `Nie sag nie`, [`In jou bors`, `'n Klas`, `'n Vissebeen`], `Hard is die teenoorgestelde van sag.`),
    k(3, `Wat beteken graat?`, `'n Been in 'n vis`, [`'n Klas by die skool`, `Nie sag nie`, `Jou hart`], `Pasop vir die graat as jy vis eet.`),
    k(3, `Wat beteken graad?`, `'n Klas by die skool`, [`'n Been in 'n vis`, `Nie sag nie`, `Jou hart`], `Graad een, twee en drie is skoolklasse.`),
    k(3, `Ma moet die baba na die dokter ___.`, `lei`, [`ly`, `lê`, `lui`], `Lei beteken om iemand te vergesel.`),
    k(3, `Hy moet ___ van die koue. Watter woord pas?`, `ly`, [`lei`, `lê`, `leer`], `Om koud te kry, is om te ly.`, 'cold-face'),
    k(4, `Die man het 'n goeie ___. Watter woord pas?`, `hart`, [`hard`, `hand`, `hou`], `Iemand met 'n goeie hart is vriendelik.`),
    k(4, `Ek is in ___ drie. Watter woord pas?`, `graad`, [`graat`, `gras`, `grap`], `Graad is die klas.`),
    k(4, `Pasop vir die ___ as jy vis eet.`, `graat`, [`graad`, `gras`, `groot`], `Die graat kan in jou keel steek.`, 'fish'),
    k(5, `Die klip is ___, maar my ___ is sag.`, `hard; hart`, [`hart; hard`, `hard; hard`, `hart; hart`], `Die klip is hard. Die hart is sag.`),
  ],
};

// ---------------------------------------------------------------- 25 dae en maande
const WEEK = `<rect x="12" y="95" width="48" height="80" rx="8" fill="#cfe8ff" ${S}/>
<rect x="66" y="95" width="48" height="80" rx="8" fill="#cfe8ff" ${S}/>
<rect x="120" y="95" width="48" height="80" rx="8" fill="#cfe8ff" ${S}/>
<rect x="174" y="95" width="48" height="80" rx="8" fill="#cfe8ff" ${S}/>
<rect x="228" y="95" width="48" height="80" rx="8" fill="#cfe8ff" ${S}/>
<rect x="282" y="95" width="48" height="80" rx="8" fill="#ffd2a8" ${S}/>
<rect x="336" y="95" width="48" height="80" rx="8" fill="#ffd2a8" ${S}/>
<circle cx="36" cy="135" r="8" fill="#333"/><circle cx="90" cy="135" r="8" fill="#333"/><circle cx="144" cy="135" r="8" fill="#333"/><circle cx="198" cy="135" r="8" fill="#333"/><circle cx="252" cy="135" r="8" fill="#333"/>
<circle cx="307" cy="135" r="8" fill="#e8743b"/><circle cx="361" cy="135" r="8" fill="#e8743b"/>
<path d="M282 195v12h102v-12" fill="none" ${S}/>
`;

const U25: Unit = {
  id: 'afrikaans-g-dae-maande',
  title: B('Dae en maande', 'Days and months'),
  blurb: A('Sewe dae in \'n week en twaalf maande in \'n jaar.'),
  pic: 'calendar',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Writing the days of the week and the months of the year' }],
  pages: [
    pg('Die dae van die week', `Daar is sewe dae in 'n week.\n\nMaandag, Dinsdag, Woensdag, Donderdag, Vrydag, Saterdag, Sondag.\n\nOns skryf elke dag met 'n hoofletter.`, { pic: 'calendar', fun: `Saterdag en Sondag is die naweek.` }),
    pg('Een week', `Kyk na die sewe dae. Die blou dae is skooldae. Die oranje dae is die naweek.\n\nTik die genommerde kolletjies.`, {
      svg: WEEK,
      parts: [
        ['ma', 36, 135, `Maandag`, `Die eerste skooldag.`],
        ['wo', 144, 135, `Woensdag`, `Die middel van die skoolweek.`],
        ['vr', 252, 135, `Vrydag`, `Die laaste skooldag.`],
        ['sa', 307, 135, `Saterdag`, `Die eerste dag van die naweek.`],
        ['so', 361, 135, `Sondag`, `Die tweede dag van die naweek.`],
      ],
    }),
    pg('Die maande van die jaar', `Daar is twaalf maande in 'n jaar.\n\nJanuarie, Februarie, Maart, April, Mei, Junie, Julie, Augustus, September, Oktober, November, Desember.\n\nOok met 'n hoofletter!`, { pic: 'spiral-calendar' }),
    pg('Die seisoene', `Daar is vier seisoene: somer, herfs, winter en lente.\n\nIn Suid-Afrika is Desember warm. Dis somer.`, { pic: 'sun' }),
  ],
  asks: [
    k(1, `Watter dag kom ná Maandag?`, `Dinsdag`, [`Woensdag`, `Sondag`, `Vrydag`], `Na Maandag kom Dinsdag.`, 'calendar'),
    k(1, `Watter dag kom ná Vrydag?`, `Saterdag`, [`Donderdag`, `Maandag`, `Sondag`], `Na Vrydag kom Saterdag.`),
    k(1, `Hoeveel dae is daar in 'n week?`, `7`, [`5`, `6`, `12`], `'n Week het sewe dae.`),
    k(1, `Watter maand kom ná Januarie?`, `Februarie`, [`Maart`, `Desember`, `April`], `Na Januarie kom Februarie.`),
    k(2, `Watter dag kom voor Sondag?`, `Saterdag`, [`Maandag`, `Vrydag`, `Dinsdag`], `Voor Sondag kom Saterdag.`),
    k(2, `Wat is die laaste maand van die jaar?`, `Desember`, [`Januarie`, `November`, `Maart`], `Desember is die twaalfde maand.`),
    k(2, `Wat is die eerste maand van die jaar?`, `Januarie`, [`Desember`, `Februarie`, `April`], `Januarie is die eerste maand.`),
    k(2, `Watter dag is tussen Dinsdag en Donderdag?`, `Woensdag`, [`Maandag`, `Vrydag`, `Saterdag`], `Dinsdag, Woensdag, Donderdag.`),
    k(2, `Hoeveel maande is daar in 'n jaar?`, `12`, [`7`, `10`, `52`], `'n Jaar het twaalf maande.`),
    k(3, `Watter dag is reg geskryf?`, `Donderdag`, [`donderdag`, `Dondersdag`, `Donderdagg`], `Ons skryf die dag met 'n hoofletter.`),
    k(3, `Watter maand is reg geskryf?`, `Augustus`, [`Agustus`, `augustus`, `Auguztus`], `Augustus begin met 'n hoofletter.`),
    k(3, `Watter maand kom tussen Maart en Mei?`, `April`, [`Junie`, `Februarie`, `Julie`], `Maart, April, Mei.`),
    k(3, `Hoeveel dae is die naweek?`, `2`, [`1`, `3`, `5`], `Die naweek is Saterdag en Sondag.`),
    k(3, `Watter dag kom voor Donderdag?`, `Woensdag`, [`Vrydag`, `Dinsdag`, `Saterdag`], `Woensdag kom net voor Donderdag.`),
    k(4, `Vandag is Woensdag. Watter dag is dit oor twee dae?`, `Vrydag`, [`Donderdag`, `Saterdag`, `Dinsdag`], `Donderdag, dan Vrydag.`),
    k(4, `Vandag is Maandag. Watter dag was gister?`, `Sondag`, [`Dinsdag`, `Saterdag`, `Vrydag`], `Voor Maandag kom Sondag.`),
    k(4, `Na winter kom ...`, `lente`, [`somer`, `herfs`, `Julie`], `Die seisoene: somer, herfs, winter, lente.`, 'cherry-blossom'),
    k(5, `Vandag is Vrydag. Watter dag is dit oor vier dae?`, `Dinsdag`, [`Maandag`, `Sondag`, `Woensdag`], `Saterdag, Sondag, Maandag, Dinsdag.`),
  ],
};

// ---------------------------------------------------------------- 26 alfabet en woordeboek
const WOORDEBOEK = `<path d="M200 55Q130 35 40 50V255Q130 240 200 262Z" fill="#fffdf5" ${S}/>
<path d="M200 55Q270 35 360 50V255Q270 240 200 262Z" fill="#fffdf5" ${S}/>
<path d="M200 55V262" ${S}/>
<rect x="60" y="80" width="40" height="12" rx="6" fill="#e8743b"/>
<rect x="60" y="110" width="110" height="8" rx="4" fill="#bbb"/><rect x="60" y="130" width="90" height="8" rx="4" fill="#bbb"/>
<rect x="60" y="165" width="40" height="12" rx="6" fill="#e8743b"/>
<rect x="60" y="195" width="110" height="8" rx="4" fill="#bbb"/><rect x="60" y="215" width="80" height="8" rx="4" fill="#bbb"/>
<rect x="225" y="80" width="50" height="45" rx="6" fill="#c7f0c2" ${S}/>
<circle cx="250" cy="102" r="10" fill="#ffd23f" ${S}/>
<rect x="290" y="85" width="50" height="12" rx="6" fill="#e8743b"/><rect x="290" y="108" width="50" height="8" rx="4" fill="#bbb"/>
<rect x="225" y="150" width="115" height="8" rx="4" fill="#bbb"/><rect x="225" y="172" width="100" height="8" rx="4" fill="#bbb"/><rect x="225" y="194" width="110" height="8" rx="4" fill="#bbb"/>
<rect x="360" y="60" width="26" height="30" rx="5" fill="#ffd2a8" ${S}/><rect x="360" y="100" width="26" height="30" rx="5" fill="#cfe8ff" ${S}/><rect x="360" y="140" width="26" height="30" rx="5" fill="#c7f0c2" ${S}/>`;

const U26: Unit = {
  id: 'afrikaans-g-alfabet-woordeboek',
  title: B('Alfabet en woordeboek', 'Alphabet and dictionary'),
  blurb: A('Waar kom aap, bos en dam in die woordeboek?'),
  pic: 'books',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: Word bank by beginning letter' }, { grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing: Using a dictionary (alphabetical order)' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Alphabetical order of letters and words' }, { grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Using a dictionary' }],
  pages: [
    pg('Die alfabet', `Die alfabet het 26 letters.\n\na b c d e f g h i j k l m n o p q r s t u v w x y z\n\nDie eerste letter is a. Die laaste is z.`, { pic: 'input-latin-lowercase', fun: `Die alfabet het 26 letters.` }),
    pg('Woorde in volgorde', `Woorde in 'n woordeboek staan in alfabetvolgorde.\n\naap, bos, dam\n\nHet twee woorde dieselfde eerste letter? Kyk na die tweede letter: aap, appel.`, { pic: 'monkey-face' }),
    pg('Die woordeboek', `'n Woordeboek wys hoe ons 'n woord skryf. Dit wys ook wat die woord beteken.\n\nTik die genommerde kolletjies.`, {
      svg: WOORDEBOEK,
      parts: [
        ['woord', 80, 86, `Woord`, `Hierdie woord staan eerste in die inskrywing.`],
        ['betekenis', 115, 114, `Betekenis`, `Hier staan wat die woord beteken.`],
        ['prent', 250, 102, `Prentjie`, `Soms wys 'n prentjie wat die woord beteken.`],
        ['oortjie', 373, 75, `Letter-oortjie`, `Dit help ons om vinnig die regte letter te vind.`],
      ],
    }),
  ],
  asks: [
    k(1, `Hoeveel letters het die alfabet?`, `26`, [`20`, `24`, `30`], `Die alfabet het 26 letters.`),
    k(1, `Watter letter kom na c?`, `d`, [`b`, `e`, `a`], `Dit gaan a, b, c, d.`, 'input-latin-lowercase'),
    k(1, `Wat is die eerste letter van die alfabet?`, `a`, [`b`, `z`, `m`], `Die alfabet begin by a.`),
    k(1, `Wat is die laaste letter van die alfabet?`, `z`, [`a`, `y`, `x`], `Die alfabet eindig by z.`),
    k(2, `Watter woord kom eerste in die woordeboek?`, `aap`, [`bos`, `dam`, `eend`], `Aap begin by a, die eerste letter.`, 'monkey-face'),
    k(2, `Watter letter kom voor m?`, `l`, [`n`, `k`, `o`], `Dit gaan k, l, m.`),
    k(2, `Watter letter kom tussen b en d?`, `c`, [`a`, `e`, `f`], `Dit gaan b, c, d.`),
    k(2, `Watter woord kom laaste: kat, appel of boom?`, `kat`, [`appel`, `boom`, `Hulle is gelyk`], `k kom na a en b.`),
    k(2, `Wat wys 'n woordeboek?`, `Hoe ons 'n woord skryf`, [`Hoe laat dit is`, `Waar ons woon`, `Wie ons ma is`], `Dit wys ook wat die woord beteken.`, 'open-book'),
    k(3, `Watter volgorde is reg?`, `appel, boom, kat`, [`boom, appel, kat`, `kat, boom, appel`, `appel, kat, boom`], `a, dan b, dan k.`),
    k(3, `Watter woord kom laaste: mier, muis, maan of mes?`, `muis`, [`mier`, `maan`, `mes`], `Kyk na die tweede letter: a, e, i, u. Die u kom laaste.`, 'mouse-face'),
    k(3, `Watter woord kom eerste: dam, deur of dop?`, `dam`, [`deur`, `dop`, `Hulle is gelyk`], `Kyk na die tweede letter: a kom voor e en o.`),
    k(3, `Watter letter kom ná s?`, `t`, [`r`, `u`, `p`], `Dit gaan r, s, t.`),
    k(4, `Watter woord kom eerste: aap of appel?`, `aap`, [`appel`, `Hulle is gelyk`, `Nie een van hulle nie`], `Die tweede letter: a kom voor p.`, 'red-apple'),
    k(4, `Watter volgorde is reg?`, `sak, skaap, slang`, [`slang, skaap, sak`, `skaap, sak, slang`, `sak, slang, skaap`], `Die tweede letter: a, k, l.`),
    k(3, `Watter letter kom tussen p en r?`, `q`, [`o`, `s`, `t`], `Dit gaan p, q, r.`),
    k(4, `Wat help jou om vinnig 'n woord te vind?`, `Die letter-oortjie`, [`Die prentjie`, `Die bladsynommer net`, `Die kleur`], `Die oortjie wys die letter.`),
    k(5, `Watter lys is in alfabetvolgorde?`, `boom, bos, brood`, [`bos, boom, brood`, `brood, bos, boom`, `boom, brood, bos`], `Tweede letter o, derde letter o voor s, dan r.`),
  ],
};

// ---------------------------------------------------------------- 27 hoofletters en punte
const SIN = `<rect x="20" y="105" width="80" height="70" rx="12" fill="#cfe8ff" ${S}/>
<rect x="110" y="105" width="80" height="70" rx="12" fill="#cfe8ff" ${S}/>
<rect x="200" y="105" width="110" height="70" rx="12" fill="#cfe8ff" ${S}/>
<rect x="36" y="118" width="16" height="44" rx="4" fill="#e8743b"/><rect x="52" y="118" width="22" height="12" rx="4" fill="#e8743b"/>
<rect x="66" y="140" width="22" height="22" rx="5" fill="#333"/>
<rect x="126" y="140" width="20" height="22" rx="5" fill="#333"/><rect x="152" y="140" width="22" height="22" rx="5" fill="#333"/>
<rect x="216" y="140" width="20" height="22" rx="5" fill="#333"/><rect x="242" y="125" width="20" height="37" rx="5" fill="#333"/><rect x="268" y="140" width="24" height="22" rx="5" fill="#333"/>
<circle cx="332" cy="162" r="11" fill="#e8743b" ${S}/>
<path d="M20 205v14h314v-14" fill="none" ${S}/>
`;

const U27: Unit = {
  id: 'afrikaans-g-hoofletters-punte',
  title: B('Hoofletters en punte', 'Capital letters and full stops'),
  blurb: A(`Hoe begin en eindig 'n sin?`),
  pic: 'memo',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Afrikaans Huistaal', topic: 'Listening and Speaking: The terms sin, hoofletter, punt' }, { grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: Capital letter at the start of a sentence and for proper names' }, { grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Capitals and full stops, capitals for names' }],
  pages: [
    pg(`'n Sin`, `'n Sin sê iets wat sin maak.\n\nDie kat slaap.\n\nDit begin met 'n hoofletter. Dit eindig met 'n punt.`, { pic: 'memo', fun: `Die kleinletter is die klein letter, soos a. Die hoofletter is die groot letter, soos A.` }),
    pg('Hoofletter en punt', `Kyk na die sin. Die oranje blokkie is die hoofletter. Die ronde kolletjie is die punt.\n\nTik die genommerde kolletjies.`, {
      svg: SIN,
      parts: [
        ['hoof', 50, 140, `Hoofletter`, `Die eerste letter van 'n sin is groot.`],
        ['woord', 150, 140, `Woord`, `Elke blokkie is een woord.`],
        ['sin', 165, 215, `Sin`, `Al die woorde saam is die sin.`],
        ['punt', 332, 162, `Punt`, `Die punt staan aan die einde van die sin.`],
      ],
    }),
    pg('Name', `Name van mense en plekke kry ook 'n hoofletter. Dit is eiename.\n\nThabo, Anna, Durban, Kaapstad\n\nAnna bly in Kaapstad.`, { pic: 'busts-in-silhouette' }),
  ],
  asks: [
    k(1, `Waarmee begin 'n sin?`, `Hoofletter`, [`Kleinletter`, `Punt`, `Komma`], `'n Sin begin met 'n hoofletter.`),
    k(1, `Waarmee eindig Die hond blaf?`, `Punt`, [`Hoofletter`, `Komma`, `Spasie`], `Dit is 'n gewone sin, dus kom 'n punt.`, 'dog-face'),
    k(1, `Wat is A?`, `Hoofletter`, [`Kleinletter`, `Punt`, `Woord`], `A is die groot letter.`),
    k(1, `Wat is a?`, `Kleinletter`, [`Hoofletter`, `Punt`, `Sin`], `a is die klein letter.`),
    k(2, `Watter sin is reg geskryf?`, `Die hond blaf.`, [`die hond blaf.`, `Die hond blaf`, `die Hond blaf`], `Hoofletter voor, punt agter.`),
    k(2, `Watter naam is reg geskryf?`, `Thabo`, [`thabo`, `tHabo`, `thaBo`], `Name het 'n hoofletter.`),
    k(2, `Watter plek is reg geskryf?`, `Kaapstad`, [`kaapstad`, `kaapStad`, `kaapstaD`], `Plekname begin met 'n hoofletter.`, 'cityscape'),
    k(2, `Wat kom aan die einde van 'n gewone sin?`, `Punt`, [`Hoofletter`, `Prentjie`, `Spasie`], `Die punt wys: die sin is klaar.`),
    k(2, `Watter een is 'n sin?`, `Ek is bly.`, [`bly ek`, `Ek bly`, `Ek is`], `Dit sê iets, het 'n hoofletter en 'n punt.`),
    k(3, `Watter woord kry 'n hoofletter?`, `Lerato`, [`hond`, `bal`, `skool`], `Lerato is 'n naam.`),
    k(3, `Watter sin is reg geskryf?`, `Anna bly in Pretoria.`, [`anna bly in pretoria.`, `Anna bly in pretoria.`, `anna bly in Pretoria.`], `Die sin begin groot, en die name ook.`),
    k(3, `Wat het die sin ek eet pap nodig?`, `Hoofletter en punt`, [`Net 'n punt`, `Net 'n hoofletter`, `Niks`], `Die sin het albei nodig.`, 'bowl-with-spoon'),
    k(3, `Hoeveel sinne is daar? Die son skyn. Dit is warm. Ons swem.`, `3`, [`1`, `2`, `4`], `Daar is drie punte, dus drie sinne.`, 'sun'),
    k(3, `Wat is die eerste letter van Durban?`, `D`, [`d`, `u`, `b`], `Plekname begin met 'n hoofletter.`),
    k(4, `Hoeveel hoofletters is daar? Sipho gaan Durban toe.`, `2`, [`1`, `3`, `4`], `S van Sipho en D van Durban.`),
    k(4, `Wat is fout met die kat slaap?`, `Hoofletter en punt ontbreek`, [`Daar is te veel woorde`, `Daar is 'n komma`, `Die kat is 'n naam`], `Die sin het albei nodig.`, 'cat-face'),
    k(4, `Hoeveel hoofletters het: Anna en Thabo speel in Kimberley.`, `3`, [`1`, `2`, `4`], `Anna, Thabo en Kimberley.`),
    k(5, `Watter sin is heeltemal reg?`, `Ons gaan na Kimberley.`, [`ons gaan na Kimberley.`, `Ons gaan na kimberley.`, `Ons gaan na Kimberley`], `Hoofletter voor, hoofletter vir die plek, punt agter.`, 'gem-stone'),
  ],
};

// ---------------------------------------------------------------- 28 leestekens
const BELLE = `<ellipse cx="105" cy="68" rx="80" ry="45" fill="#ffe08a" ${S}/><path d="M60 105l-16 28l44 -20" fill="#ffe08a" ${S}/>
<circle cx="105" cy="82" r="9" fill="#333"/>
<ellipse cx="295" cy="68" rx="80" ry="45" fill="#c7f0c2" ${S}/><path d="M340 105l16 28l-44 -20" fill="#c7f0c2" ${S}/>
<circle cx="288" cy="68" r="9" fill="#333"/><path d="M288 74q0 18 -12 24" fill="none" stroke="#333" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="105" cy="205" rx="80" ry="45" fill="#cfe8ff" ${S}/><path d="M60 240l-16 38l44 -22" fill="#cfe8ff" ${S}/>
<path d="M92 190q0 -17 14 -17q14 0 14 13q0 10 -14 16v6" fill="none" stroke="#333" stroke-width="7" stroke-linecap="round"/><circle cx="106" cy="228" r="6" fill="#333"/>
<ellipse cx="295" cy="205" rx="80" ry="45" fill="#ffd2a8" ${S}/><path d="M340 240l16 38l-44 -22" fill="#ffd2a8" ${S}/>
<path d="M295 180v32" fill="none" stroke="#333" stroke-width="9" stroke-linecap="round"/><circle cx="295" cy="230" r="6" fill="#333"/>`;

const U28: Unit = {
  id: 'afrikaans-g-leestekens',
  title: B('Leestekens', 'Punctuation marks'),
  blurb: A('Punt, komma, vraagteken en uitroepteken: wat doen hulle?'),
  pic: 'red-question-mark',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading: Punctuation marks' }, { grade: 2, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing: Comma in a list' }, { grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: Full stops, commas, question marks, exclamation marks' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing: Quotation marks (aanhalingstekens)' }],
  pages: [
    pg('Die punt en die vraagteken', `Die punt . sluit 'n gewone sin af.\n\nDie vraagteken ? kom ná 'n vraag.\n\nWaar is my skoen?`, { pic: 'red-question-mark' }),
    pg('Die uitroepteken', `Die uitroepteken ! wys jy skree of is bly of skrik.\n\nPasop!\nHoera!\n\nDit lyk soos 'n streepie met 'n kolletjie.`, { pic: 'red-exclamation-mark' }),
    pg('Vier leestekens', `Kyk na die vier leestekens. Hulle help ons om te lees.\n\nTik die genommerde kolletjies.`, {
      svg: BELLE,
      parts: [
        ['punt', 140, 82, `Punt`, `Aan die einde van 'n gewone sin.`],
        ['komma', 325, 68, `Komma`, `Tussen woorde in 'n lys: appels, pere, druiwe.`],
        ['vraag', 145, 200, `Vraagteken`, `Ná 'n vraag.`],
        ['uitroep', 335, 205, `Uitroepteken`, `Ná iets wat ons hard of opgewonde sê.`],
      ],
    }),
    pg('Wat iemand sê', `Aanhalingstekens staan om die woorde wat iemand sê.\n\nSipho sê: "Ek is honger."\n\nDie woorde in die tekens is wat hy sê.`, { pic: 'speech-balloon', fun: `Die komma gee ook 'n rusie as ons lees.` }),
  ],
  asks: [
    k(1, `Watter teken is dit: ?`, `Vraagteken`, [`Punt`, `Komma`, `Uitroepteken`], `Dit is 'n vraagteken.`),
    k(1, `Watter teken is dit: !`, `Uitroepteken`, [`Vraagteken`, `Punt`, `Komma`], `Dit is 'n uitroepteken.`),
    k(1, `Watter teken is dit: .`, `Punt`, [`Komma`, `Vraagteken`, `Uitroepteken`], `Dit is 'n punt.`),
    k(1, `Watter teken is dit: ,`, `Komma`, [`Punt`, `Vraagteken`, `Uitroepteken`], `Dit is 'n komma.`),
    k(2, `Waar is my skoen___ Watter teken pas?`, `?`, [`.`, `!`, `,`], `Dit is 'n vraag.`, 'running-shoe'),
    k(2, `Pasop___ Watter teken pas?`, `!`, [`?`, `.`, `,`], `Ons skree pasop met 'n uitroepteken.`, 'warning'),
    k(2, `Die kat slaap___ Watter teken pas?`, `.`, [`?`, `!`, `,`], `Dit is 'n gewone sin.`, 'cat-face'),
    k(2, `Watter teken skei woorde in 'n lys?`, `Komma`, [`Punt`, `Vraagteken`, `Uitroepteken`], `Appels, pere, druiwe.`),
    k(2, `Watter sin is 'n vraag?`, `Hoe oud is jy?`, [`Ek is agt jaar oud.`, `Hoera!`, `Kyk daar!`], `Dit vra iets en het 'n vraagteken.`),
    k(3, `Wat staan om die woorde wat iemand sê?`, `Aanhalingstekens`, [`Kommas`, `Punte`, `Vraagtekens`], `Dit wys wat iemand sê.`, 'speech-balloon'),
    k(3, `Watter sin sal 'n uitroepteken kry?`, `Kyk uit`, [`Ek is moeg`, `Waar is Ma`, `Dit is Dinsdag`], `Ons roep kyk uit.`),
    k(3, `Ek koop appels, pere, piesangs en druiwe. Hoeveel kommas?`, `2`, [`0`, `1`, `4`], `Een komma ná appels en een ná pere.`, 'red-apple'),
    k(3, `Watter sin is reg?`, `Hoe oud is jy?`, [`Hoe oud is jy.`, `Hoe oud is jy!`, `Hoe oud is jy,`], `'n Vraag kry 'n vraagteken.`),
    k(3, `Wat doen 'n punt?`, `Dit sluit 'n sin af`, [`Dit vra iets`, `Dit skree`, `Dit wys wie praat`], `Die punt is die einde van die sin.`),
    k(4, `Watter sin is reg geskryf?`, `Waar is my bal?`, [`Waar is my bal!`, `Waar is my bal.`, `Waar is my bal,`], `Dit is 'n vraag.`, 'soccer-ball'),
    k(4, `Watter sin het 'n komma nodig?`, `Ek eet pap, brood en kaas.`, [`Ek eet pap.`, `Ons gaan skool toe.`, `Waar is Ma?`], `Die komma skei die dinge in die lys.`),
    k(4, `Sipho sê: "Ek is honger." Wat sê hy?`, `Ek is honger`, [`Sipho sê`, `Sipho sê: Ek`, `Honger is Sipho`], `Hy sê die woorde tussen die aanhalingstekens.`),
    k(5, `Watter sin het al die leestekens reg?`, `Thandi sê: "Waar is my bal?"`, [`Thandi sê: "Waar is my bal."`, `Thandi sê: Waar is my bal?`, `Thandi sê: "Waar is my bal"`], `Dit is 'n vraag in aanhalingstekens.`),
  ],
};

// ---------------------------------------------------------------- 29 sinsoorte
const SINDEEL = `<path d="M20 235H380" ${S}/>
<circle cx="75" cy="105" r="24" fill="#ffd2a8" ${S}/><rect x="52" y="130" width="46" height="70" rx="14" fill="#cfe8ff" ${S}/>
<path d="M65 200v35M85 200l35 20" fill="none" stroke="#333" stroke-width="8" stroke-linecap="round"/>
<path d="M135 175H225" fill="none" stroke="#e8743b" stroke-width="9" stroke-linecap="round"/><path d="M212 158L232 175L212 192" fill="none" stroke="#e8743b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="315" cy="212" r="24" fill="#fff" ${S}/><path d="M315 196l12 9l-5 14h-14l-5 -14z" fill="#333"/>`;

const U29: Unit = {
  id: 'afrikaans-g-sinne-soorte',
  title: B('Stelling, vraag of bevel?', 'Statement, question or command'),
  blurb: A('Sinne vertel, vra of gee opdragte.'),
  pic: 'speech-balloon',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Statements, questions and commands (stelsinne, vraagsinne, bevelsinne)' }, { grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Listening and Speaking: The terms onderwerp, werkwoord, voorwerp' }],
  pages: [
    pg('Stelling', `'n Stelling vertel iets.\n\nDie son skyn.\nEk is agt jaar oud.\n\nDit eindig met 'n punt.`, { pic: 'sun' }),
    pg('Vraag en bevel', `'n Vraag vra iets: Waar is jou skoen?\n\n'n Bevel sê wat iemand moet doen: Maak die deur toe.\n\nVraag: vraagteken. Bevel: punt of uitroepteken.`, { pic: 'megaphone' }),
    pg('Wie doen wat?', `Die onderwerp is wie iets doen. Die werkwoord is wat hy doen. Die voorwerp is wat gedoen word.\n\nThabo skop die bal.\n\nTik die genommerde kolletjies.`, {
      svg: SINDEEL,
      parts: [
        ['ond', 75, 155, `Onderwerp`, `Thabo. Dit is wie iets doen.`],
        ['wkw', 180, 175, `Werkwoord`, `skop. Dit is wat Thabo doen.`],
        ['vrw', 315, 212, `Voorwerp`, `die bal. Dit is wat geskop word.`],
      ],
    }),
  ],
  asks: [
    k(1, `Die son skyn. Watter soort sin is dit?`, `Stelling`, [`Vraag`, `Bevel`, `Naam`], `Dit vertel iets.`, 'sun'),
    k(1, `Waar is my skoen? Watter soort sin is dit?`, `Vraag`, [`Stelling`, `Bevel`, `Naam`], `Dit vra iets.`),
    k(1, `Maak die deur toe. Watter soort sin is dit?`, `Bevel`, [`Stelling`, `Vraag`, `Naam`], `Dit sê wat jy moet doen.`, 'door'),
    k(1, `Watter teken kom ná 'n vraag?`, `Vraagteken`, [`Komma`, `Punt`, `Aanhalingsteken`], `Vrae kry 'n vraagteken.`),
    k(2, `Watter sin is 'n vraag?`, `Is dit jou boek?`, [`Dit is jou boek.`, `Gee my die boek.`, `Die boek is dik.`], `Dit vra iets.`, 'closed-book'),
    k(2, `Watter sin is 'n bevel?`, `Staan stil.`, [`Ek staan stil.`, `Staan jy stil?`, `Hy staan stil.`], `Dit sê wat jy moet doen.`),
    k(2, `Watter sin is 'n stelling?`, `Die kat slaap.`, [`Slaap nou.`, `Slaap die kat?`, `Maak die lig af.`], `Dit vertel net iets.`, 'cat-face'),
    k(2, `Ek is agt jaar oud. Watter soort sin is dit?`, `Stelling`, [`Vraag`, `Bevel`, `Groet`], `Dit vertel iets.`),
    k(2, `Kom hier. Watter soort sin is dit?`, `Bevel`, [`Stelling`, `Vraag`, `Naam`], `Dit sê iemand moet iets doen.`),
    k(3, `Wie doen iets in Thabo skop die bal?`, `Thabo`, [`skop`, `die bal`, `die`], `Thabo is die onderwerp.`, 'soccer-ball'),
    k(3, `Wat is die werkwoord in Thabo skop die bal?`, `skop`, [`Thabo`, `die bal`, `bal`], `Skop is wat Thabo doen.`),
    k(3, `Wat is die voorwerp in Ma bak 'n koek?`, `'n koek`, [`Ma`, `bak`, `Ma bak`], `Die koek word gebak.`, 'shortcake'),
    k(3, `Watter sin is 'n vraag?`, `Wie het my pen?`, [`Gee my pen.`, `Ek het 'n pen.`, `Die pen is blou.`], `Dit vra wie.`),
    k(3, `Watter sin is 'n stelling?`, `Ons speel buite.`, [`Speel buite.`, `Speel ons buite?`, `Gaan buite toe.`], `Dit vertel wat ons doen.`),
    k(4, `Wat is die onderwerp in Die kat jaag die muis?`, `Die kat`, [`die muis`, `jaag`, `Die kat jaag`], `Die kat doen die jaag.`, 'cat-face'),
    k(4, `Wat is die voorwerp in Die kat jaag die muis?`, `die muis`, [`Die kat`, `jaag`, `kat`], `Die muis word gejaag.`, 'mouse-face'),
    k(4, `Watter sin is 'n bevel?`, `Maak die venster oop.`, [`Die venster is oop.`, `Is die venster oop?`, `Ek maak die venster oop.`], `Dit sê wat jy moet doen.`),
    k(5, `Wat is die onderwerp, werkwoord en voorwerp in Lerato lees 'n boek?`, `Lerato, lees, 'n boek`, [`'n boek, lees, Lerato`, `Lerato, 'n boek, lees`, `lees, Lerato, 'n boek`], `Lerato doen die lees. Die boek word gelees.`, 'open-book'),
  ],
};

// ---------------------------------------------------------------- 30 naamwoorde en werkwoorde
const HOND = `<circle cx="335" cy="55" r="26" fill="#ffe08a" ${S}/><path d="M335 15v-8M335 95v8M295 55h-8M375 55h8" ${S} fill="none" stroke-linecap="round"/>
<path d="M20 250H380" ${S}/>
<ellipse cx="190" cy="180" rx="62" ry="32" fill="#f4c28a" ${S}/>
<circle cx="258" cy="150" r="28" fill="#f4c28a" ${S}/><path d="M246 130l-10 -22l-8 28z" fill="#c98b4e" ${S}/>
<circle cx="266" cy="146" r="4" fill="#333"/><ellipse cx="284" cy="158" rx="8" ry="6" fill="#333"/>
<path d="M130 170q-30 -20 -22 -42" fill="none" stroke="#c98b4e" stroke-width="9" stroke-linecap="round"/>
<path d="M150 205v38M175 208v38M215 208v38M240 205v38" fill="none" stroke="#c98b4e" stroke-width="12" stroke-linecap="round"/>
<path d="M30 160h50M45 185h60M30 210h50" fill="none" stroke="#e8743b" stroke-width="6" stroke-linecap="round"/>
<circle cx="335" cy="228" r="18" fill="#ff7a7a" ${S}/>`;

const U30: Unit = {
  id: 'afrikaans-g-naamwoorde-werkwoorde',
  title: B('Naamwoorde en werkwoorde', 'Nouns and verbs'),
  blurb: A('Watter woorde is dinge en watter doen iets?'),
  pic: 'dog-face',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Nouns (with help)' }, { grade: 2, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing: Selfstandige naamwoorde and werkwoorde' }, { grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structure and Use: Selfstandige naamwoord, werkwoord' }],
  pages: [
    pg('Naamwoord', `'n Naamwoord is die naam van 'n mens, 'n dier of 'n ding.\n\nhond, Ma, bal, tafel\n\nDie volle naam is selfstandige naamwoord.`, { pic: 'dog-face' }),
    pg('Werkwoord', `'n Werkwoord sê wat iemand doen.\n\nloop, eet, slaap, lees\n\nJy kan dit doen.`, { pic: 'person-running', fun: `Eiename soos Sipho en Durban is ook naamwoorde.` }),
    pg('Hond en bal', `Die hond hardloop agter die bal aan.\n\nHond en bal is naamwoorde. Hardloop is 'n werkwoord.\n\nTik die genommerde kolletjies.`, {
      svg: HOND,
      parts: [
        ['hond', 190, 175, `Hond`, `Dit is 'n naamwoord: 'n dier.`],
        ['bal', 335, 228, `Bal`, `Dit is 'n naamwoord: 'n ding.`],
        ['lyne', 55, 185, `Hardloop`, `Die lyne wys beweging. Hardloop is 'n werkwoord.`],
        ['son', 335, 55, `Son`, `Ook 'n naamwoord: 'n ding.`],
      ],
    }),
  ],
  asks: [
    k(1, `Watter woord is 'n naamwoord?`, `hond`, [`hardloop`, `eet`, `slaap`], `Hond is 'n dier.`, 'dog-face'),
    k(1, `Watter woord is 'n werkwoord?`, `hardloop`, [`hond`, `bal`, `tafel`], `Hardloop is iets wat jy doen.`, 'person-running'),
    k(1, `'n Naamwoord is die naam van ...`, `'n mens, dier of ding`, [`'n kleur`, `'n getal`, `wat iemand doen`], `Mens, dier of ding.`),
    k(1, `Watter woord is 'n naamwoord?`, `bal`, [`skop`, `gooi`, `vang`], `Bal is 'n ding.`),
    k(2, `Soek die naamwoord: Die kat slaap.`, `kat`, [`slaap`, `Die`, `slaap kat`], `Die kat is 'n dier.`, 'cat-face'),
    k(2, `Soek die werkwoord: Ons eet pap.`, `eet`, [`Ons`, `pap`, `Ons eet`], `Eet is wat ons doen.`, 'bowl-with-spoon'),
    k(2, `Watter woord is 'n werkwoord?`, `lees`, [`boek`, `tafel`, `juffrou`], `Lees is iets wat jy doen.`),
    k(2, `Watter woord is 'n naamwoord?`, `tafel`, [`loop`, `sing`, `lag`], `Tafel is 'n ding.`),
    k(2, `Watter woord is 'n werkwoord?`, `sing`, [`voël`, `boom`, `huis`], `Sing is iets wat jy doen.`, 'bird'),
    k(3, `Watter woord is 'n eienaam?`, `Sipho`, [`hond`, `skool`, `kat`], `Sipho is 'n naam van 'n mens.`),
    k(3, `Hoeveel naamwoorde is daar? Die seun eet brood en kaas.`, `3`, [`1`, `2`, `4`], `Seun, brood en kaas.`, 'bread'),
    k(3, `Watter woord is die werkwoord in Die voël sing?`, `sing`, [`voël`, `Die`, `voël sing`], `Sing is wat die voël doen.`),
    k(3, `Watter lys het net werkwoorde?`, `loop, sing, lag`, [`loop, hond, lag`, `sing, bal, lag`, `boom, sing, lag`], `Al drie is doenwoorde.`),
    k(3, `Watter lys het net naamwoorde?`, `hond, bal, tafel`, [`hond, loop, tafel`, `bal, eet, tafel`, `slaap, bal, tafel`], `Al drie is name van dinge of diere.`),
    k(4, `Watter sin het 2 werkwoorde?`, `Die kinders sing en dans.`, [`Die kinders speel buite.`, `Die kat eet vis.`, `Ma bak 'n koek.`], `Sing en dans is albei werkwoorde.`),
    k(4, `Watter sin het 'n eienaam?`, `Naledi lees 'n boek.`, [`Die meisie lees 'n boek.`, `Ons lees 'n boek.`, `Hulle lees boeke.`], `Naledi is 'n naam.`),
    k(4, `Soek die naamwoord: Die hond blaf hard.`, `hond`, [`blaf`, `Die`, `hard`], `Hond is 'n dier.`),
    k(5, `Hoeveel werkwoorde is daar? Thabo hardloop, spring en lag.`, `3`, [`1`, `2`, `4`], `Hardloop, spring en lag.`),
  ],
};

// ---------------------------------------------------------------- 31 byvoeglike naamwoorde en bywoorde
const HUISE = `<path d="M20 260H380" ${S}/>
<rect x="30" y="200" width="80" height="60" fill="#cfe8ff" ${S}/><path d="M22 200L70 165L118 200z" fill="#ff7a7a" ${S}/><rect x="58" y="226" width="24" height="34" fill="#8fa8ff" ${S}/>
<rect x="160" y="110" width="210" height="150" fill="#ffe08a" ${S}/><path d="M148 110L265 40L382 110z" fill="#ff7a7a" ${S}/>
<rect x="240" y="190" width="50" height="70" fill="#5f8cff" ${S}/><rect x="180" y="135" width="40" height="40" fill="#cfe8ff" ${S}/><rect x="310" y="135" width="40" height="40" fill="#cfe8ff" ${S}/>`;

const U31: Unit = {
  id: 'afrikaans-g-byvoeglike-bywoorde',
  title: B('Byvoeglike naamwoorde en bywoorde', 'Adjectives and adverbs'),
  blurb: A('Maak jou sinne ryker met woorde wat beskryf.'),
  pic: 'artist-palette',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structure and Use: Byvoeglike naamwoord' }, { grade: 3, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing: Byvoeglike naamwoorde and bywoorde' }],
  pages: [
    pg('Byvoeglike naamwoord', `'n Byvoeglike naamwoord sê hoe 'n ding lyk.\n\nDie groot huis.\nDie rooi bal.\n\nDit beskryf 'n naamwoord.`, { pic: 'red-circle' }),
    pg('Bywoord', `'n Bywoord sê hoe, wanneer of waar iets gebeur.\n\nDie kat loop vinnig. (hoe)\nHy kom gister. (wanneer)\nKom hier. (waar)`, { pic: 'high-voltage' }),
    pg('Twee huise', `Kyk na die twee huise.\n\nTik die genommerde kolletjies.`, {
      svg: HUISE,
      parts: [
        ['klein', 70, 235, `Klein huis`, `Klein is 'n byvoeglike naamwoord. Dit sê hoe groot die huis is.`],
        ['groot', 215, 150, `Groot huis`, `Groot is ook 'n byvoeglike naamwoord.`],
        ['dak', 265, 75, `Rooi dak`, `Rooi sê watter kleur die dak het.`],
        ['deur', 265, 230, `Blou deur`, `Blou is 'n byvoeglike naamwoord. Deur is die naamwoord.`],
      ],
    }),
    pg('Ryker sinne', `Byvoeglike naamwoorde en bywoorde maak sinne mooier.\n\nDie hond blaf.\nDie groot hond blaf hard.`, { pic: 'dog-face' }),
  ],
  asks: [
    k(1, `Watter woord sê hoe 'n ding lyk?`, `rooi`, [`eet`, `skool`, `Thabo`], `Rooi is 'n kleur: dit beskryf.`, 'red-circle'),
    k(1, `'n Byvoeglike naamwoord sê meer van 'n ...`, `naamwoord`, [`werkwoord`, `punt`, `hoofletter`], `Dit beskryf 'n ding of dier.`),
    k(1, `Watter woord is 'n bywoord?`, `vinnig`, [`bal`, `huis`, `Anna`], `Vinnig sê hoe iets gebeur.`),
    k(1, `Bywoorde sê ...`, `hoe, wanneer of waar`, [`net wie dit is`, `net hoeveel`, `net watter kleur`], `Hoe, wanneer en waar.`),
    k(2, `Soek die byvoeglike naamwoord: Die klein hond blaf.`, `klein`, [`Die`, `hond`, `blaf`], `Klein beskryf die hond.`, 'dog-face'),
    k(2, `Soek die bywoord: Die kat loop stadig.`, `stadig`, [`kat`, `loop`, `Die`], `Stadig sê hoe die kat loop.`, 'snail'),
    k(2, `Watter woord sê wanneer iets gebeur?`, `gister`, [`groot`, `stadig`, `skool`], `Gister is 'n tyd.`),
    k(2, `Watter woord sê waar iets is?`, `hier`, [`mooi`, `vinnig`, `rooi`], `Hier is 'n plek.`),
    k(2, `Watter sin het 'n byvoeglike naamwoord?`, `Ek het 'n blou fiets.`, [`Ek ry vinnig.`, `Ek loop huis toe.`, `Ons gaan môre.`], `Blou beskryf die fiets.`, 'bicycle'),
    k(3, `Soek die byvoeglike naamwoord: Die mooi voël sing.`, `mooi`, [`voël`, `sing`, `Die`], `Mooi beskryf die voël.`, 'bird'),
    k(3, `Soek die bywoord: Die kinders speel buite.`, `buite`, [`kinders`, `speel`, `Die`], `Buite sê waar hulle speel.`),
    k(3, `Hy loop ___. Watter woord pas?`, `vinnig`, [`rooi`, `groot`, `bal`], `Vinnig sê hoe hy loop.`, 'person-running'),
    k(3, `Die ___ olifant drink water. Watter woord pas?`, `groot`, [`vinnig`, `gister`, `hier`], `Groot beskryf die olifant.`, 'elephant'),
    k(3, `Hoeveel byvoeglike naamwoorde? Die klein, bruin hond eet.`, `2`, [`1`, `3`, `4`], `Klein en bruin beskryf die hond.`),
    k(4, `Watter sin het 'n bywoord én 'n byvoeglike naamwoord?`, `Die groot hond hardloop vinnig.`, [`Die hond hardloop.`, `Die groot hond blaf.`, `Die hond hardloop vinnig.`], `Groot beskryf, vinnig sê hoe.`),
    k(4, `Ek sien 'n ___ voël. Watter woord pas?`, `geel`, [`gister`, `hier`, `sing`], `Geel is 'n kleur.`),
    k(4, `Gister het ek geswem. Watter woord sê wanneer?`, `Gister`, [`ek`, `geswem`, `het`], `Gister sê wanneer.`, 'person-swimming'),
    k(5, `Soek die bywoord en die byvoeglike naamwoord: Die slim kind lees stil.`, `stil; slim`, [`slim; stil`, `kind; lees`, `lees; slim`], `Slim beskryf die kind. Stil sê hoe hy lees.`),
  ],
};

const ALL_UNITS_AFRIKAANS23: Unit[] = [U22, U23, U24, U25, U26, U27, U28, U29, U30, U31];

const DROP_UNITS_AFRIKAANS23 = new Set(['afrikaans-g-kappie-deelteken', 'afrikaans-g-lettergrepe']);
/** units that another file of this course already has (two writers overlapped) are left out here */
export const UNITS_AFRIKAANS23: Unit[] = ALL_UNITS_AFRIKAANS23.filter((u) => !DROP_UNITS_AFRIKAANS23.has(u.id));
