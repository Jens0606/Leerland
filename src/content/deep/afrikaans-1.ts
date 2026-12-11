// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 4–6), units 1–10: alfabet en lettergrepe, sinsoorte en leestekens,
// naamwoorde en lidwoorde, meervoude, verkleinwoorde en geslag, werkwoorde en tye, hulpwerkwoorde, byvoeglike naamwoorde,
// trappe van vergelyking, bywoorde.
// Language course: lessons and questions are in Afrikaans ONLY (the same text sits in the `af` and `en` fields);
// only the unit titles and blurbs are bilingual.
import { B, type Ask, type Page, type Unit, type Diagram } from './kit';

/** one question (Afrikaans only): hardness, question, right answer, three wrong answers, why */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: B(q, q),
  a: B(a, a),
  wrong: [B(w[0], w[0]), B(w[1], w[1]), B(w[2], w[2])],
  why: B(why, why),
  ...(pic ? { pic } : {}),
});

/** one page (Afrikaans only) */
const pg = (title: string, text: string, extra: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: B(title, title),
  text: B(text, text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: B(extra.fun, extra.fun) } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
});

/** a diagram part (Afrikaans only) */
const part = (id: string, x: number, y: number, name: string, info: string) => ({ id, x, y, name: B(name, name), info: B(info, info) });

const S = '#333';

// ───────────────────────── Unit 1: alfabet en lettergrepe ─────────────────────────

const DICT = (() => {
  let s = `<rect x="15" y="25" width="180" height="250" rx="8" fill="#fff6dc" stroke="${S}" stroke-width="2"/><rect x="205" y="25" width="180" height="250" rx="8" fill="#fff6dc" stroke="${S}" stroke-width="2"/>`;
  s += `<rect x="30" y="38" width="70" height="14" rx="4" fill="#ffcf70" stroke="${S}" stroke-width="1.5"/><rect x="290" y="38" width="80" height="14" rx="4" fill="#ffcf70" stroke="${S}" stroke-width="1.5"/>`;
  for (let i = 0; i < 4; i++) {
    const y = 75 + i * 48;
    s += `<rect x="30" y="${y}" width="55" height="9" rx="3" fill="#2f2f2f"/><rect x="30" y="${y + 15}" width="145" height="6" rx="3" fill="#b9b2a0"/><rect x="30" y="${y + 26}" width="110" height="6" rx="3" fill="#b9b2a0"/>`;
    s += `<rect x="220" y="${y}" width="60" height="9" rx="3" fill="#2f2f2f"/><rect x="220" y="${y + 15}" width="145" height="6" rx="3" fill="#b9b2a0"/><rect x="220" y="${y + 26}" width="100" height="6" rx="3" fill="#b9b2a0"/>`;
  }
  return s;
})();

const SYL = `
<rect x="35" y="110" width="55" height="90" rx="12" fill="#ffd9d9" stroke="${S}" stroke-width="2"/>
<rect x="100" y="110" width="90" height="90" rx="12" fill="#d9ecff" stroke="${S}" stroke-width="2"/>
<rect x="200" y="110" width="165" height="90" rx="12" fill="#dff5d4" stroke="${S}" stroke-width="2"/>
<circle cx="62" cy="235" r="12" fill="#ff8f8f" stroke="${S}" stroke-width="2"/><circle cx="145" cy="235" r="12" fill="#6aaef5" stroke="${S}" stroke-width="2"/><circle cx="282" cy="235" r="12" fill="#7fcf63" stroke="${S}" stroke-width="2"/>
<path d="M45 85 q17 -30 35 0M110 85 q35 -30 70 0M210 85 q72 -34 145 0" fill="none" stroke="${S}" stroke-width="2"/>`;

const U1: Unit = {
  id: 'afrikaans-alfabet-lettergrepe',
  title: B('Alfabet en lettergrepe', 'Alphabet and syllables'),
  blurb: B('Soek woorde vinnig in die woordeboek en breek woorde reg af.', 'Find words fast in a dictionary and split words correctly.'),
  pic: 'input-latin-letters',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Alphabetical order, syllables and word division' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Alphabetical order, syllables and word division' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Alphabetical order and word division' },
  ],
  pages: [
    pg(
      'Die alfabet en alfabetiese rangskikking',
      'Die Afrikaanse alfabet het 26 letters, van a tot z. Woorde in ’n woordeboek staan in alfabetiese volgorde.\n\nOm woorde te rangskik, kyk jy eers na die eerste letter. Is dit dieselfde, kyk dan na die tweede letter, daarna die derde, en so aan: appel kom voor banaan, en kat kom voor kis. Is ’n kort woord die begin van ’n langer een, kom die kort een eerste: ba, baba, bad.',
      { pic: 'input-latin-letters', fun: 'Die woord “alfabet” kom van die eerste twee letters van die ou Griekse alfabet: alfa en beta.' },
    ),
    pg(
      'Die woordeboek',
      '’n Woordeboek verduidelik woorde. Elke woord bo-aan ’n inskrywing is ’n hoofwoord. Die twee woorde bo-aan die bladsy heet leidwoorde: die eerste en die laaste hoofwoord op daardie bladsy.\n\nSoek jy “kameel” en die leidwoorde is “kam” en “kat”, dan is “kameel” op daardie bladsy, want dit kom tussen die twee in. Tik die genommerde kolle om die dele van die bladsy te sien.',
      {
        diagram: {
          svg: DICT,
          parts: [
            part('leid', 65, 45, 'Leidwoorde', 'Die eerste en die laaste hoofwoord op die bladsy. Hulle wys of jou woord op hierdie bladsy is.'),
            part('hoof', 58, 79, 'Hoofwoord', 'Die woord wat verduidelik word. Dit staan vet gedruk aan die begin van die inskrywing.'),
            part('bet', 110, 98, 'Betekenis', 'Hier staan wat die woord beteken, en dikwels ’n voorbeeldsin.'),
            part('volg', 250, 170, 'Alfabetiese volgorde', 'Die hoofwoorde volg in alfabetiese volgorde van bo na onder.'),
          ],
        },
      },
    ),
    pg(
      'Lettergrepe',
      '’n Lettergreep is ’n stukkie van ’n woord wat jy in een asemteug uitspreek. Elke lettergreep het ’n klinkerklank as kern: a, e, i, o, u, of ’n klinkergroep soos ui, ei, oe of aa.\n\nOlifant het drie lettergrepe: o-li-fant. Klap jou hande vir elke stukkie. “Skaap” het net een lettergreep, want daar is net een klinkerklank (aa).',
      {
        pic: 'elephant',
        diagram: {
          svg: SYL,
          parts: [
            part('o', 62, 155, 'o', 'Die eerste lettergreep. Net een klinker, maar dit is ’n volledige lettergreep.'),
            part('li', 145, 155, 'li', 'Die tweede lettergreep. Die klinker i is die kern.'),
            part('fant', 282, 155, 'fant', 'Die derde lettergreep. Die klinker a is die kern; n en t hang daaraan vas.'),
          ],
        },
      },
    ),
    pg(
      'Woorde afbreek aan die einde van ’n reël',
      'As ’n woord nie meer op die reël pas nie, breek ons dit tussen lettergrepe af en sit ’n koppelteken (-) daar.\n\nReëls:\n• Een medeklinker tussen twee klinkers gaan saam met die volgende lettergreep: ta-fel, ba-naan.\n• Twee medeklinkers word gewoonlik tussen hulle verdeel: kin-der, hond-jie.\n• Samestellings breek by die dele: skool-sak, son-bril.\n• ’n Woord met net een lettergreep, soos “hond” of “skaap”, word nie afgebreek nie.',
      { pic: 'scissors' },
    ),
    pg(
      'Lerato se eie woordeboek',
      'Lerato het ’n skrif gekry waarin sy nuwe woorde wil skryf. “Ek maak my eie woordeboek,” sê sy vir Juffrou Viljoen. Op die eerste bladsy skryf sy die A-woorde: aap, appel, as. Op die volgende bladsy kom die B-woorde: baba, bad, banaan, bank.\n\n“Skryf ook die lettergrepe,” sê Juffrou. Lerato skryf: ba-naan, ap-pel, ta-fel. Aan die einde van die dag het sy veertien woorde, almal in volgorde.',
      { pic: 'open-book' },
    ),
  ],
  asks: [
    k(1, 'Hoeveel letters het die Afrikaanse alfabet?', '26', ['24', '28', '30'], 'Die alfabet loop van a tot z en het 26 letters.'),
    k(1, 'Hoeveel lettergrepe het die woord “olifant”?', '3', ['2', '4', '5'], 'o-li-fant: drie stukkies, elk met ’n klinkerklank.'),
    k(1, 'Watter woord kom EERSTE in ’n woordeboek?', 'appel', ['pad', 'mielie', 'hond'], 'Die a kom voor p, m en h in die alfabet.'),
    k(1, 'Watter afbreking van “tafel” is korrek?', 'ta-fel', ['taf-el', 't-afel', 'tafe-l'], 'Een medeklinker tussen twee klinkers gaan saam met die volgende lettergreep.'),
    k(2, 'In watter volgorde staan hierdie woorde in ’n woordeboek: kat, boom, appel, hond?', 'appel, boom, hond, kat', ['appel, hond, boom, kat', 'boom, appel, kat, hond', 'kat, hond, boom, appel'], 'Kyk na die eerste letters: a, b, h, k.'),
    k(2, 'Wat noem ons die twee woorde bo-aan ’n woordeboekbladsy?', 'Leidwoorde', ['Hoofwoorde', 'Lettergrepe', 'Betekenisse'], 'Leidwoorde wys die eerste en laaste woord op die bladsy.'),
    k(2, 'Hoeveel lettergrepe het “piesang”?', '2', ['1', '3', '4'], 'pie-sang: twee klinkerklanke (ie en a).'),
    k(2, 'Watter afbreking van “skoolsak” is korrek?', 'skool-sak', ['sko-olsak', 'skoo-lsak', 'skools-ak'], 'Samestellings word by die dele afgebreek: skool + sak.'),
    k(2, 'Watter woord kom eerste: “dak” of “dam”?', 'dak', ['dam', 'Hulle staan op dieselfde plek', 'Dit hang van die bladsy af'], 'Beide begin met “da”. Die derde letter besluit: k kom voor m.'),
    k(2, 'Watter afbreking van “hondjie” is korrek?', 'hond-jie', ['ho-ndjie', 'hon-djie', 'hondj-ie'], 'Twee medeklinkers word tussen hulle verdeel; hond en jie is die twee dele van die woord.'),
    k(3, 'Watter volgorde is alfabeties: kat, kameel, kas, kanarie?', 'kameel, kanarie, kas, kat', ['kanarie, kameel, kas, kat', 'kameel, kanarie, kat, kas', 'kas, kat, kameel, kanarie'], 'Almal begin met “ka”. Die derde letter: m, n, s, t.'),
    k(3, 'Hoeveel lettergrepe het “televisie”?', '4', ['3', '5', '2'], 'te-le-vi-sie: vier klinkerklanke.'),
    k(3, 'Die leidwoorde op ’n bladsy is “mier” en “mos”. Watter woord vind jy op daardie bladsy?', 'moeg', ['maan', 'muis', 'mak'], 'moeg kom ná mier (o is later as i) en voor mos (e kom voor s). maan en mak kom voor mier; muis kom na mos.'),
    k(3, 'Watter afbreking van “banaan” is korrek?', 'ba-naan', ['ban-aan', 'bana-an', 'b-anaan'], 'Die enkele n gaan saam met die volgende lettergreep: ba-naan.'),
    k(3, 'Hoe word een medeklinker tussen twee klinkers gewoonlik afgebreek, soos in “ta-fel”?', 'Dit gaan by die volgende lettergreep', ['Dit bly by die vorige lettergreep staan', 'Dit staan alleen op die volgende reël', 'Dit word altyd uit die woord weggelaat'], 'Ons breek voor die medeklinker af: ta-fel, ba-naan, o-li-fant.'),
    k(3, 'Watter woord kom eerste: “vis” of “voël”?', 'vis', ['voël', 'Albei is gelyk', 'Dit hang van die kappie af'], 'Beide begin met v. Die tweede letter: i kom voor o.'),
    k(4, 'Watter lys is alfabeties: pad, perd, piesang?', 'pad, perd, piesang', ['perd, pad, piesang', 'piesang, perd, pad', 'pad, piesang, perd'], 'Tweede letter: a, e, i, in alfabetiese volgorde.'),
    k(4, 'Hoeveel lettergrepe het “sjokolade”?', '4', ['3', '5', '6'], 'sjo-ko-la-de: vier klinkerklanke.'),
    k(4, 'Watter woord kan jy NIE aan die einde van ’n reël afbreek nie, omdat dit net een lettergreep het?', 'skaap', ['tafel', 'olifant', 'piesang'], 'Skaap het een klinkerklank (aa) en dus een lettergreep.'),
    k(4, 'Die leidwoorde op ’n bladsy is “kam” en “kat”. Is “kameel” op die bladsy?', 'Ja, dit kom tussen kam en kat', ['Nee, dit kom eers ná die woord “kat”', 'Nee, dit kom voor die woord “kam”', 'Dit kan niemand vooraf sê nie'], 'kameel begin met kam, so dit is nie voor kam nie. En kam-e kom voor kat, want m kom voor t.'),
    k(4, 'Watter afbreking van “sprinkaan” is korrek?', 'sprin-kaan', ['sprink-aan', 'spri-nkaan', 'sp-rinkaan'], 'Die n en k is twee medeklinkers wat tussen twee klinkers staan; ons verdeel hulle: sprin-kaan.'),
    k(5, 'Watter volgorde is korrek: skoen, skool, skaap, skelm?', 'skaap, skelm, skoen, skool', ['skaap, skoen, skool, skelm', 'skelm, skaap, skool, skoen', 'skoen, skool, skelm, skaap'], 'Almal begin met “sk”. Derde letter: a, e, o, o. Skoen en skool: dan die vierde letter, e voor o.'),
    k(5, 'Hoe moet jy hierdie woorde rangskik: bad, ba, bank, baba?', 'ba, baba, bad, bank', ['baba, ba, bad, bank', 'ba, bad, baba, bank', 'bad, ba, baba, bank'], '“ba” is die kortste en begin die ander, so dit kom eerste. Dan baba (bab-) voor bad (bad), want b kom voor d, en laaste bank.'),
    k(5, 'Watter woord kom eerste in die woordeboek: “skaap” of “skape”?', 'skaap', ['skape', 'Albei is dieselfde woord', 'skape, want dit is die meervoud'], 'Sk-a-a… teenoor sk-a-p…: die derde letter is dieselfde (a), maar die vierde: a kom voor p.'),
  ],
};

// ───────────────────────── Unit 2: sinsoorte en leestekens ─────────────────────────

const BUBBLES = `
<g stroke="${S}" stroke-width="2">
<rect x="20" y="20" width="170" height="120" rx="18" fill="#d9ecff"/>
<rect x="210" y="20" width="170" height="120" rx="18" fill="#fff0c9"/>
<rect x="20" y="160" width="170" height="120" rx="18" fill="#dff5d4"/>
<rect x="210" y="160" width="170" height="120" rx="18" fill="#ffd9d9"/>
</g>
<circle cx="105" cy="80" r="9" fill="${S}"/>
<path d="M275 58 q0 -22 20 -22 q20 0 20 18 q0 12 -14 20 q-6 4 -6 14" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><circle cx="295" cy="113" r="6" fill="${S}"/>
<path d="M65 222 h70 M115 202 l22 20 l-22 20" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="288" y="182" width="14" height="52" rx="6" fill="${S}"/><circle cx="295" cy="254" r="7" fill="${S}"/>`;

const U2: Unit = {
  id: 'afrikaans-sinsoorte-leestekens',
  title: B('Sinsoorte en basiese leestekens', 'Sentence types and basic punctuation'),
  blurb: B('Stel, vra, beveel of roep uit, en maak seker jou leestekens is reg.', 'State, ask, command or exclaim, and get your punctuation right.'),
  pic: 'speech-balloon',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Sentence types (statement, question, command, exclamation)' },
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Capital letters, full stop and comma' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Capital letters and punctuation' },
  ],
  pages: [
    pg(
      'Vier soorte sinne',
      'Daar is vier sinsoorte.\n• Stelsin: sê iets. “Die son skyn.”\n• Vraagsin: vra iets. “Waar is my skoen?”\n• Bevelsin: gee ’n opdrag. “Maak die deur toe.”\n• Uitroepsin: wys ’n sterk gevoel. “Wat ’n mooi dag!”\n\nTik die kolle om die eindleestekens te sien.',
      {
        diagram: {
          svg: BUBBLES,
          parts: [
            part('stel', 105, 80, 'Stelsin', 'Sê iets. Eindig met ’n punt (.).'),
            part('vraag', 295, 75, 'Vraagsin', 'Vra iets. Eindig altyd met ’n vraagteken (?). Dikwels begin dit met wie, wat, waar, wanneer, hoekom of hoe.'),
            part('bevel', 105, 222, 'Bevelsin', 'Gee ’n opdrag. Eindig met ’n punt of ’n uitroepteken. Dit begin dikwels met ’n werkwoord: Gaan, Maak, Kom.'),
            part('uitroep', 295, 210, 'Uitroepsin', 'Wys ’n sterk gevoel soos blydskap of skrik. Eindig met ’n uitroepteken (!).'),
          ],
        },
      },
    ),
    pg(
      'Hoofletters',
      'Ons gebruik ’n hoofletter\n• aan die begin van ’n sin;\n• vir eiename: Anna, Pieter, Kaapstad, Karoo, Tafelberg.\n\nAfrikaans het ’n spesiale reël: die woordjie ’n skryf ons met ’n kleinletter, ook aan die begin van ’n sin. Die volgende woord kry dan die hoofletter: “’n Hond blaf.”\n\nDae van die week en maande van die jaar skryf ons met kleinletters: maandag, januarie.',
      { pic: 'input-latin-uppercase' },
    ),
    pg(
      'Punt, komma, vraagteken en uitroepteken',
      'Elke sin eindig met ’n leesteken: ’n punt (.), ’n vraagteken (?) of ’n uitroepteken (!).\n\nDie komma (,) laat ons asemhaal en skei dinge in ’n lys: “Ons het rys, vleis en slaai geëet.” Voor die woordjie “en” staan geen komma nie. Ons gebruik ook ’n komma as ons iemand aanspreek: “Anna, kom hier!”',
      { pic: 'memo' },
    ),
    pg(
      'Die speelgrond',
      'Op die speelgrond van Laerskool Eikehof is dit warm. Tumelo hardloop na die netbalpaal. “Kom speel saam met ons!” roep hy.\n\nAnna vra: “Waar is die bal?”\n\n“Dit is by die hek,” sê Sipho. “Gaan haal dit asseblief.”\n\nAnna hardloop weg. “Pas op vir die plas!” skree Tumelo. Sy spring daaroor en lag. Die bal is rooi en groot.',
      { pic: 'school' },
    ),
  ],
  asks: [
    k(1, 'Watter soort sin is “Die son skyn.”?', 'Stelsin', ['Vraagsin', 'Bevelsin', 'Uitroepsin'], 'Die sin sê net iets, en eindig met ’n punt.'),
    k(1, 'Met watter leesteken eindig ’n vraagsin?', 'Met ’n vraagteken', ['Met ’n punt', 'Met ’n komma', 'Met ’n uitroepteken'], 'Elke vraag eindig met ’n vraagteken (?).'),
    k(1, 'Watter soort sin is “Waar is my skoen?”', 'Vraagsin', ['Stelsin', 'Bevelsin', 'Uitroepsin'], 'Die sin vra iets, en dit eindig met ’n vraagteken.'),
    k(1, 'Waarmee begin elke sin?', 'Met ’n hoofletter', ['Met ’n klein letter', 'Met ’n komma', 'Met ’n leesteken'], 'Die eerste woord van ’n sin kry ’n hoofletter. Net die woordjie ’n bly klein.'),
    k(2, 'Watter soort sin is “Maak die vensters oop.”?', 'Bevelsin', ['Stelsin', 'Vraagsin', 'Uitroepsin'], 'Dit gee ’n opdrag.'),
    k(2, 'Watter soort sin is “Wat ’n pragtige dag!”?', 'Uitroepsin', ['Stelsin (’n mededeling)', 'Vraagsin', 'Bevelsin (’n opdrag)'], 'Dit wys ’n sterk gevoel en eindig met ’n uitroepteken.'),
    k(2, 'Watter sin het die regte eindteken?', 'Waar is jou pa?', ['Waar is jou pa.', 'Waar is jou pa!', 'Waar is jou pa,'], 'Dis ’n vraag, so dit eindig met ’n vraagteken.'),
    k(2, 'Watter woord moet ’n hoofletter hê: “Dit reën in kaapstad vandag.”?', 'kaapstad', ['reën', 'vandag', 'in'], 'Kaapstad is ’n eienaam en kry altyd ’n hoofletter.'),
    k(2, 'Waar hoort die kommas in die sin? “Ek koop appels pere en piesangs.”', 'Ek koop appels, pere en piesangs.', ['Ek koop, appels, pere, en piesangs.', 'Ek koop appels pere, en piesangs.', 'Ek, koop appels pere en piesangs.'], 'In ’n lys skei ons die dele met kommas. Voor “en” kom geen komma nie.'),
    k(2, 'Watter woord kry ’n hoofletter? “’n appel lê op die tafel.”', 'appel', ['tafel', 'lê', 'op'], 'Die ’n bly klein; die eerste woord ná die ’n kry die hoofletter: “’n Appel lê op die tafel.”'),
    k(3, 'Watter soort sin is “Gaan haal die bal!”?', 'Bevelsin', ['Stelsin', 'Vraagsin', 'Uitroepsin'], 'Dit gee ’n opdrag. ’n Bevelsin kan ook met ’n uitroepteken eindig.'),
    k(3, 'Watter sin is ’n vraagsin?', 'Hoekom is die lug blou?', ['Jy het honger.', 'Ek wonder hoekom die lug blou is.', 'Kyk hoe blou die lug is!'], 'Net die eerste sin vra regtig iets en het ’n vraagteken.'),
    k(3, 'Watter soort sin is “Ek wonder waar my sakkie is.”?', 'Stelsin', ['Vraagsin', 'Bevelsin', 'Uitroepsin'], 'Die sin sê wat ek wonder; dit vra niemand iets nie, en eindig met ’n punt.'),
    k(3, 'Watter sin het die kommas reg?', 'Ons het rys, vleis en slaai geëet.', ['Ons het rys, vleis, en slaai geëet.', 'Ons het rys vleis en slaai, geëet.', 'Ons het, rys vleis en slaai geëet.'], 'Kommas skei die dinge in die lys; voor “en” staan geen komma nie.'),
    k(3, 'Watter sin is korrek geskryf?', 'Ek verjaar op 5 januarie.', ['Ek verjaar op 5 Januarie.', 'Ek Verjaar op 5 januarie.', 'ek verjaar op 5 januarie.'], 'Maande skryf ons met ’n kleinletter, en die sin begin met ’n hoofletter.'),
    k(3, 'Wat is verkeerd met “wanneer kom Lerato terug?”', 'Die eerste woord moet ’n hoofletter hê', ['Dit het geen vraagteken nodig nie', 'Lerato moet met ’n kleinletter geskryf word', 'Daar ontbreek ’n komma ná “wanneer”'], 'Elke sin begin met ’n hoofletter: “Wanneer kom Lerato terug?”'),
    k(4, 'Watter reeks is korrek? Die woorde: wie het my pen geneem', 'Wie het my pen geneem?', ['Wie het my pen geneem.', 'wie het my pen geneem?', 'Wie het my pen geneem!'], 'Dit begin met ’n hoofletter en eindig met ’n vraagteken, want dit is ’n vraag.'),
    k(4, 'Wat is die verskil tussen “Anna, kom hier!” en “Anna kom hier.”?', 'In die eerste roep iemand vir Anna; in die tweede sê iemand Anna kom', ['In die eerste kom Anna nader; in die tweede roep iemand haar', 'Daar is geen verskil in betekenis nie, die komma is net versiering vir die oog', 'Die eerste is ’n vraag aan Anna, die tweede is ’n bevel aan haar'], 'Die komma wys dat Anna aangespreek word. Sonder komma is Anna die onderwerp: sy kom.'),
    k(4, 'Watter eindteken pas by: “Ek wonder of dit gaan reën”?', 'Punt', ['Vraagteken', 'Uitroepteken', 'Komma'], 'Dit is ’n stelsin: iemand sê wat hy wonder; hy vra niemand iets nie.'),
    k(4, 'Lees: “Dit is by die hek,” sê Sipho. Watter soort sin is die woorde tussen die aanhalingstekens?', 'Stelsin', ['Vraagsin', 'Bevelsin', 'Uitroepsin'], 'Sipho sê net waar die bal is. Dit is ’n stelsin met ’n komma voor die aanhalingsteken.'),
    k(4, 'Watter sin is reg geskryf?', 'My pa werk in Johannesburg.', ['my pa werk in johannesburg.', 'My pa werk in johannesburg.', 'My Pa werk in Johannesburg'], 'Die sin begin met ’n hoofletter, Johannesburg is ’n eienaam en die sin het ’n punt.'),
    k(5, 'Watter sin is korrek geskryf?', '’n Man loop met ’n hond.', ['’N man loop met ’n hond.', '’n man loop met ’n hond.', '’n Man loop met ’n Hond.'], 'Die ’n bly altyd klein, en die woord daarna kry die hoofletter aan die begin van die sin.'),
    k(5, 'Lees die sin sonder leestekens: “anna vra waar is my skoen” Watter weergawe is heeltemal reg?', 'Anna vra: “Waar is my skoen?”', ['Anna vra waar is my skoen?', 'Anna vra: “waar is my skoen.”', 'anna vra: “Waar is my skoen?”'], 'Die sin begin met ’n hoofletter. Die vraag self het sy eie hoofletter en vraagteken.'),
    k(5, 'Watter sinne het ’n hoofletter-fout? A: “Môre is Saterdag.” B: “Ons gaan op maandag skool toe.” C: “Hy het ’n Hond.” D: “Ek koop brood, melk en eiers.”', 'A en C', ['Net A', 'Net B', 'B en D'], 'In A moet “saterdag” ’n kleinletter hê (dae skryf ons klein), en in C moet “hond” ’n kleinletter hê (dit is nie ’n eienaam nie). B en D is reg.'),
  ],
};

// ───────────────────────── Unit 3: naamwoorde en lidwoorde ─────────────────────────

const NOUNTREE = `
<rect x="130" y="12" width="140" height="42" rx="10" fill="#ffe9a8" stroke="${S}" stroke-width="2"/>
<path d="M200 54 V80 M200 80 H55 V120 M200 80 H150 V120 M200 80 H250 V120 M200 80 H345 V120" fill="none" stroke="${S}" stroke-width="2"/>
<rect x="12" y="120" width="86" height="56" rx="10" fill="#d9ecff" stroke="${S}" stroke-width="2"/>
<rect x="107" y="120" width="86" height="56" rx="10" fill="#ffd9d9" stroke="${S}" stroke-width="2"/>
<rect x="207" y="120" width="86" height="56" rx="10" fill="#dff5d4" stroke="${S}" stroke-width="2"/>
<rect x="302" y="120" width="86" height="56" rx="10" fill="#fff0c9" stroke="${S}" stroke-width="2"/>
<rect x="30" y="205" width="50" height="8" rx="3" fill="#a9754a" stroke="${S}" stroke-width="2"/><rect x="36" y="213" width="6" height="30" fill="#a9754a" stroke="${S}" stroke-width="2"/><rect x="68" y="213" width="6" height="30" fill="#a9754a" stroke="${S}" stroke-width="2"/>
<path d="M130 245 l20 -40 l20 40z" fill="#c8b8f0" stroke="${S}" stroke-width="2"/><path d="M145 210 l5 -12 l5 12" fill="none" stroke="${S}" stroke-width="2"/>
<g fill="#7fcf63" stroke="${S}" stroke-width="2"><circle cx="225" cy="215" r="10"/><circle cx="247" cy="215" r="10"/><circle cx="269" cy="215" r="10"/><circle cx="236" cy="234" r="10"/><circle cx="258" cy="234" r="10"/></g>
<path d="M312 245 q35 -55 66 0z" fill="#f0d79a" stroke="${S}" stroke-width="2"/>`;

const U3: Unit = {
  id: 'afrikaans-naamwoorde-lidwoorde',
  title: B('Selfstandige naamwoorde en lidwoorde', 'Nouns and articles'),
  blurb: B('Naamwoorde is name vir alles om jou: mense, plekke, goed en groepe.', 'Nouns are names for everything around you: people, places, things and groups.'),
  pic: 'label',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Nouns (common, proper, collective, mass) and articles' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Parts of speech in context: nouns and articles' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Abstract nouns' },
  ],
  pages: [
    pg(
      'Wat is ’n selfstandige naamwoord?',
      '’n Selfstandige naamwoord is die naam van ’n mens, dier, plek, ding of idee: Pieter, hond, Kaapstad, tafel, liefde.\n\nAs jy “die” of “’n” voor ’n woord kan sit en dit maak sin, is dit gewoonlik ’n selfstandige naamwoord: die hond, ’n tafel.',
      { pic: 'label' },
    ),
    pg(
      'Soortname en eiename',
      'Ons kan naamwoorde in groepe sorteer.\n• Soortnaam: ’n naam vir enige ding van ’n soort. Hond, boom, stad, tafel.\n• Eienaam: die naam van een bepaalde persoon of plek. Anna, Tafelberg, Limpopo, Suid-Afrika. Dit kry altyd ’n hoofletter.\n\n“Stad” is ’n soortnaam. “Kaapstad” is ’n eienaam.',
      {
        diagram: {
          svg: NOUNTREE,
          parts: [
            part('naam', 200, 33, 'Selfstandige naamwoord', 'Die naam van ’n mens, dier, plek, ding of idee.'),
            part('soort', 55, 148, 'Soortnaam', 'Naam vir enige ding van ’n soort: tafel, hond, boom, stad.'),
            part('eie', 150, 148, 'Eienaam', 'Naam van een bepaalde persoon of plek, met ’n hoofletter: Thabo, Kimberley, Karoo.'),
            part('versamel', 250, 148, 'Versamelnaam', 'Een woord vir ’n groep dinge: ’n trop leeus, ’n swerm bye, ’n kudde skape.'),
            part('massa', 345, 148, 'Massanaam', 'Naam vir iets wat jy nie een-een kan tel nie: sand, water, sout, melk, rys.'),
          ],
        },
      },
    ),
    pg(
      'Versamelname en massanaamwoorde',
      '’n Versamelnaam is een woord vir ’n hele groep: ’n trop olifante, ’n swerm bye, ’n kudde skape, ’n skool visse, ’n bos sleutels, ’n tros druiwe.\n\nMassanaamwoorde noem iets wat ons nie een-een tel nie: sand, water, sout, melk, rys. Ons sê nie “drie sand” nie, maar “drie bakke sand”.\n\nDit is nog ’n soort naam: abstrakte naamwoorde, soos liefde, vrees en vryheid. Jy kan hulle nie sien of aanraak nie.',
      { pic: 'elephant', fun: 'Daar is baie mooi versamelname: ’n troppie meerkatte, ’n swerm sprinkane en ’n span osse wat ’n wa trek.' },
    ),
    pg(
      'Die lidwoorde',
      'Daar is net twee lidwoorde in Afrikaans.\n• Die bepaalde lidwoord: die. Ons praat van een spesifieke ding: die hond (die een wat ons ken).\n• Die onbepaalde lidwoord: ’n. Dit is enige een: ’n hond.\n\nDie meervoud het nie ’n onbepaalde lidwoord nie: ’n hond, maar net honde.',
      { pic: 'dog-face' },
    ),
    pg(
      'Op die mark',
      'Elke Saterdag verkoop Ouma Betty haar goed op die mark in Kimberley. Sy het ’n tros druiwe, ’n sak mielies, sout en drie bottels heuning. Naby haar staan ’n man met ’n kudde skape op sy vragmotor.\n\n“Ek bring môre sand vir jou tuin,” sê Thabo. Ouma Betty glimlag. Sy het baie vriende op die mark, en ’n groot liefde vir haar werk.',
      { pic: 'shopping-cart' },
    ),
  ],
  asks: [
    k(1, 'Watter woord is ’n eienaam?', 'Pieter', ['tafel', 'pampoen', 'skoene'], 'Pieter is die naam van een bepaalde persoon.'),
    k(1, 'Watter woordjie is die onbepaalde lidwoord?', '’n', ['die', 'dit', 'en'], 'Die onbepaalde lidwoord is ’n: ’n hond, ’n boom.'),
    k(1, 'Wat is “tafel”?', 'Soortnaam', ['Eienaam', 'Versamelnaam', 'Werkwoord'], 'Tafel is ’n naam vir enige ding van die soort.'),
    k(1, 'Waarom skryf ons “Kaapstad” met ’n hoofletter?', 'Dit is ’n eienaam', ['Dit is ’n groot stad', 'Dit is ’n massanaam', 'Dit is die eerste woord'], 'Eiename van mense en plekke kry altyd ’n hoofletter.'),
    k(2, 'In “’n trop olifante” is “trop” ’n …', 'versamelnaam', ['abstrakte naam', 'massanaam (stof)', 'lidwoord (’n of die)'], 'Trop is een woord vir ’n groep olifante.'),
    k(2, 'Watter woord is ’n massanaam?', 'sand', ['bal', 'sak', 'boom'], 'Ons tel nie sand een-een nie; ons sê “’n bak sand”.'),
    k(2, 'Watter woord pas: “’n swerm ___”?', 'bye', ['skape', 'leeus', 'boeke'], 'Bye vlieg in ’n swerm.'),
    k(2, 'Wat is ’n soortnaam?', 'Die naam vir enige ding van ’n soort', ['Die naam van een bepaalde persoon of plek', 'Die woord vir ’n hele groep dinge saam', 'Die woord wat sê wat iemand doen of is'], 'Hond, boom en tafel is soortname: hulle noem enige een van die soort.'),
    k(2, 'Watter woord is ’n versamelnaam?', 'kudde', ['perd', 'melk', 'Pieter'], 'Kudde noem ’n groep diere saam, soos ’n kudde skape.'),
    k(2, 'Watter soort naamwoord is “rys” in “Pieter eet rys”?', 'Massanaam', ['Eienaam', 'Versamelnaam', 'Lidwoord'], 'Ons tel nie rys een-een nie, dit is ’n massanaam.'),
    k(3, 'Hoeveel eiename kom in die sin voor? “Anna ry van Kimberley na Kaapstad.”', '3', ['1', '2', '4'], 'Anna, Kimberley en Kaapstad is almal eiename.'),
    k(3, 'Watter groepering is verkeerd?', '’n swerm skape', ['’n swerm bye', '’n kudde skape', '’n trop olifante'], 'Skape loop in ’n kudde, nie in ’n swerm nie.'),
    k(3, 'Watter woord is ’n abstrakte naamwoord (jy kan dit nie sien of aanraak nie)?', 'liefde', ['sandpad', 'hondjie', 'tafels'], 'Liefde is ’n gevoel; jy kan dit nie sien of vashou nie.'),
    k(3, 'Watter een is NIE ’n massanaam nie?', 'bal', ['sout', 'rys', 'melk'], 'Ons kan bal tel: een bal, twee balle. Sout, rys en melk tel ons nie een-een nie.'),
    k(3, 'Watter sin het ’n onbepaalde lidwoord?', '’n Hond blaf.', ['Die hond blaf.', 'Daardie hond blaf.', 'Hulle hond blaf.'], 'Net ’n is die onbepaalde lidwoord; die, daardie en hulle sê watter hond.'),
    k(3, 'Watter twee woorde moet hoofletters kry? “Ons het met ’n toyota na pretoria gery.”', 'toyota en pretoria', ['toyota, gery en pretoria', 'ons en toyota', 'pretoria en gery'], 'Toyota is ’n eienaam (’n merknaam) en Pretoria ook. “Ons” staan voor in die sin en het reeds ’n hoofletter.'),
    k(4, 'In “’n Trop leeus lê onder die doringboom” wat is “trop” en “leeus”?', 'Versamelnaam en soortnaam', ['Eienaam en soortnaam', 'Massanaam en eienaam', 'Soortnaam en versamelnaam'], 'Trop noem die groep; leeus is die soort diere in die groep.'),
    k(4, 'Is “goud” ’n soortnaam of ’n massanaam?', 'Massanaam', ['Soortnaam', 'Eienaam', 'Versamelnaam'], 'Ons sê nie “een goud, twee goud” nie, maar “’n stuk goud”.'),
    k(4, 'Watter sin het ’n massanaam én ’n eienaam?', 'Thabo drink melk.', ['Die kind drink melk.', 'Thabo ry fiets.', 'Die tafel is groot.'], 'Thabo is ’n eienaam en melk is ’n massanaam.'),
    k(4, 'Pieter sê: “Kaapstad is ’n soortnaam, want dit is ’n stad.” Is hy reg?', 'Nee, Kaapstad is een bepaalde stad; “stad” is die soortnaam', ['Ja, elke woord vir ’n stad is ’n soortnaam, ook Kaapstad', 'Nee, Kaapstad is ’n massanaam, soos sand en water', 'Ja, want ’n stad is ’n groot en belangrike plek en dus ’n soortnaam'], 'Soortnaam = enige stad; eienaam = een bepaalde stad.'),
    k(4, 'Hoeveel soortname is daar in die sin? “Die seuns het ’n hond, ’n kat en ’n voël gesien.”', '4', ['3', '2', '5'], 'Seuns, hond, kat en voël is almal soortname. “Gesien” is ’n werkwoord.'),
    k(5, 'Watter reeks is reg vir Betty, sout, tros, Kimberley in: “Betty verkoop sout en ’n tros druiwe in Kimberley.”', 'eienaam, massanaam, versamelnaam, eienaam', ['eienaam, soortnaam, massanaam, eienaam', 'soortnaam, massanaam, versamelnaam, eienaam', 'eienaam, massanaam, soortnaam, versamelnaam'], 'Betty en Kimberley het hoofletters (eiename). Sout tel ons nie (massanaam). ’n Tros is ’n groep druiwe (versamelnaam).'),
    k(5, 'Waarom sê ons nie “drie sand” nie, maar “drie bakke sand”?', 'Sand is ’n massanaam; ons tel dit nie een-een nie', ['Sand is ’n eienaam en daarom word dit nie getel nie', 'Sand is ’n lidwoord, daarom meet ons dit met bakke', 'Sand is ’n versamelnaam en het daarom ’n meervoud'], 'Massanaamwoorde meet ons in houers of hoeveelhede; ons tel nie die korrels nie.'),
    k(5, 'Lerato skryf: “Ek het twee sands in my skoen.” Wat is die fout?', 'Sand is ’n massanaam en het nie ’n meervoud nie', ['Sand is ’n eienaam en moet ’n hoofletter kry', 'Daar moet ’n komma voor die woord “twee” kom in die sin', 'Sand is ’n werkwoord en kan nie ’n s kry nie'], 'Ons kan sê “sand in my skoen” of “twee bakke sand”.'),
  ],
};

// ───────────────────────── Unit 4: meervoude ─────────────────────────

const PLURAL = (() => {
  const tree = (x: number, y: number, s: number) =>
    `<rect x="${x - 5 * s}" y="${y}" width="${10 * s}" height="${30 * s}" fill="#a9754a" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="${y - 10 * s}" r="${28 * s}" fill="#9ed67b" stroke="${S}" stroke-width="2"/>`;
  return `<rect x="25" y="40" width="140" height="210" rx="14" fill="#fff6dc" stroke="${S}" stroke-width="2"/><rect x="235" y="40" width="140" height="210" rx="14" fill="#e3f2ff" stroke="${S}" stroke-width="2"/>${tree(95, 140, 1.6)}${tree(270, 140, 0.9)}${tree(305, 165, 0.9)}${tree(340, 140, 0.9)}<path d="M178 145 h45 M208 130 l16 15 l-16 15" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
})();

const U4: Unit = {
  id: 'afrikaans-meervoude',
  title: B('Meervoude', 'Plurals'),
  blurb: B('Een boom, twee bome: hoe word een ding baie dinge?', 'One boom, two bome: how does one thing become many?'),
  pic: 'evergreen-tree',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Nouns: plurals' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Nouns: plurals' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Nouns: plurals' },
  ],
  pages: [
    pg(
      'Enkelvoud en meervoud',
      'Enkelvoud beteken een: een boom. Meervoud beteken meer as een: drie bome.\n\nDie meeste naamwoorde kry in die meervoud ’n -e of ’n -s aan die einde. Soms verander die woord se spelling ook. Dit is ’n spesiale kenmerk van Afrikaans.',
      {
        diagram: {
          svg: PLURAL,
          parts: [
            part('een', 95, 140, 'Enkelvoud', 'Een ding: een boom, een kat, een skool.'),
            part('pyl', 200, 145, 'Verandering', 'Die woord verander: boom word bome, kat word katte, skool word skole.'),
            part('meer', 305, 150, 'Meervoud', 'Meer as een: bome, katte, skole.'),
          ],
        },
      },
    ),
    pg(
      'Die einde -e en klinkers wat verkort',
      'Die meeste woorde kry -e: hand – hande, skool – skole, kerk – kerke, stoel – stoele, hond – honde.\n\nLang klinkers wat dubbel geskryf word (aa, ee, oo), word in die meervoud enkel: maan – mane, boom – bome, skaap – skape, week – weke, been – bene.\n\nIn die meervoud staan die lang klinker in ’n oop lettergreep (bo-me, ma-ne). Dan skryf ons dit net een keer.',
      { pic: 'ewe' },
    ),
    pg(
      'Medeklinkers wat verdubbel',
      'As die klinker kort is, moet ons die medeklinker verdubbel om dit kort te hou: kat – katte, bus – busse, man – manne, plan – planne, pot – potte, kop – koppe.\n\nSommige woorde verander ’n letter: dag – dae, stad – stede, lid – lede, brief – briewe, wolf – wolwe.',
      { pic: 'cat-face' },
    ),
    pg(
      'Die einde -s en -ers',
      'Woorde wat op -el, -er, -em, -en of -ie eindig, kry gewoonlik ’n -s: tafel – tafels, vlinder – vlinders, meisie – meisies, bakkie – bakkies.\n\nWoorde wat op ’n klinker eindig, kry ’n apostrof en -s: foto – foto’s, ma – ma’s, pa – pa’s, taxi – taxi’s.\n\nSommige woorde kry -ers: kind – kinders, ei – eiers.',
      { pic: 'taxi' },
    ),
    pg(
      'Die plaas',
      'Op ’n plaas in die Karoo woon oom Piet en tante Anna. Hulle het een bus wat die kinders skool toe neem. In die kraal staan ’n skaap met twee lammers, en in die tuin groei ’n groot boom. Elke oggend sit ’n haan op die dak en kraai.\n\nOm vier uur kom die kinders terug. Hulle bring tassies, boeke en een bal huis toe.',
      { pic: 'house-with-garden' },
    ),
  ],
  asks: [
    k(1, 'Wat is die meervoud van “boom”?', 'bome', ['booms', 'boome', 'bomen'], 'Die lang oo word een o in die oop lettergreep: bo-me.'),
    k(1, 'Wat is die meervoud van “skool”?', 'skole', ['skoole', 'skools', 'skolen'], 'skool word skole: die lang oo word een o.'),
    k(1, 'Wat beteken “meervoud”?', 'Meer as een', ['Net een', 'Die kleinste een', 'Die ou een'], 'Enkelvoud = een; meervoud = meer as een.'),
    k(1, 'Wat is die meervoud van “kat”?', 'katte', ['kate', 'kats', 'katen'], 'Die klinker is kort, so ons verdubbel die t: kat-te.'),
    k(2, 'Wat is die meervoud van “maan”?', 'mane', ['maane', 'maans', 'manne'], 'Die aa word een a in die meervoud: ma-ne.'),
    k(2, 'Wat is die meervoud van “bus”?', 'busse', ['buse', 'buss', 'bussen'], 'Kort klinker: ons verdubbel die s.'),
    k(2, 'Wat is die meervoud van “hand”?', 'hande', ['hand’s', 'hands', 'handen'], 'Die meeste woorde kry net ’n -e.'),
    k(2, 'Watter woord is ’n korrekte meervoud?', 'tafels', ['tafele', 'tafelle', 'tafelen'], 'Woorde op -el kry ’n -s.'),
    k(2, 'Wat is die meervoud van “foto”?', 'foto’s', ['fotoe', 'fotos', 'fotoen'], 'Woorde wat op ’n klinker eindig, kry ’n apostrof en s.'),
    k(2, 'Watter een is die meervoud van “dag”?', 'dae', ['dage', 'dags', 'dagge'], 'Die g val weg: dag word dae.'),
    k(3, 'Wat is die meervoud van “stad”?', 'stede', ['stade', 'stads', 'stadde'], 'Stad is ’n spesiale woord wat sy a in e verander.'),
    k(3, 'Wat is die meervoud van “brief”?', 'briewe', ['briefe', 'briefs', 'briefen'], 'Die f verander in w: brie-we.'),
    k(3, 'Watter meervoud is verkeerd?', 'skaaps', ['honde', 'kinders', 'bome'], 'Die meervoud van skaap is skape.'),
    k(3, 'Watter sin het die meervoud korrek? “Ons het twee ___ gesien.”', 'vlinders', ['vlindere', 'vlinderen', 'vlinderde'], 'Woorde op -er kry ’n -s: vlinders.'),
    k(3, 'Wat is die meervoud van “kind”?', 'kinders', ['kinde', 'kindere', 'kind’s'], 'Dit is ’n spesiale woord: kind – kinders.'),
    k(3, 'Wat is die meervoud van “pot”?', 'potte', ['pote', 'pots', 'potten'], 'Kort klinker, so die t verdubbel: pot-te.'),
    k(4, 'Wat is die meervoud van “week”?', 'weke', ['weeke', 'weeks', 'wekke'], 'Die lang ee word een e in die oop lettergreep: we-ke.'),
    k(4, 'Waarom het “kat” twee t’s in “katte”, maar “maan” een n in “mane”?', 'Kat het ’n kort klinker en verdubbel; maan het ’n lang klinker', ['Kat is ’n dier en maan is ’n voorwerp, so hulle spel verskillend in die meervoud', 'Dit is net toeval; ons kan kies of ons verdubbel of nie', 'Katte is ’n spesiale uitsondering wat nie ’n reël volg nie'], 'Kort klinker: verdubbel die medeklinker. Lang klinker: skryf dit enkel in die oop lettergreep.'),
    k(4, 'Watter reeks is almal reg?', 'boom – bome, kat – katte, skool – skole', ['boom – booms, kat – kate, skool – skoole', 'boom – bome, kat – kate, skool – skoole', 'boom – boome, kat – katte, skool – skole'], 'Lang klinker: enkel (bome, skole); kort klinker: verdubbel (katte).'),
    k(4, 'Watter meervoud van “wolf” is reg?', 'wolwe', ['wolfe', 'wolfs', 'wolve'], 'Soos by brief – briewe verander f in w.'),
    k(4, 'Kies die meervoud van “plan”.', 'planne', ['plane', 'plans', 'plannen'], 'Kort klinker, dus verdubbel die n: plan-ne.'),
    k(5, 'Watter sin het die meervoud reg? “Pa het drie ___ gestuur.”', 'briewe', ['briefe', 'briefs', 'brieve'], 'Brief word briewe.'),
    k(5, 'Lees: “Die ma’s en pa’s kom na die skool.” Hoekom het ma en pa ’n apostrof voor die s?', 'Woorde wat op ’n klinker eindig, kry ’n apostrof en s', ['Dit is die meervoud van ’n eienaam, soos Pieter se', 'Dit wys dat die woord iets besit of toebehoort', 'Dit is ’n uitsondering net vir familiewoorde soos ma en pa'], 'Ma en pa eindig op ’n klinker; so ons skryf ma’s en pa’s, net soos foto’s.'),
    k(5, 'Lees: “Die kinders bring tassies, boeke en een bal huis toe.” Wat is die enkelvoud van “tassies”?', 'tassie', ['tassien', 'tasse', 'tassietjie'], 'Woorde op -ie kry -s: tassie – tassies.'),
  ],
};

// ───────────────────────── Unit 5: verkleinwoorde en geslag ─────────────────────────

const DOGS = (() => {
  const dog = (x: number, y: number, s: number) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="45" ry="26" fill="#e8c9a0" stroke="${S}" stroke-width="${2 / s}"/><circle cx="48" cy="-18" r="20" fill="#e8c9a0" stroke="${S}" stroke-width="${2 / s}"/><path d="M58 -34 l14 -14 l2 22z" fill="#b98a55" stroke="${S}" stroke-width="${2 / s}"/><circle cx="55" cy="-20" r="3" fill="${S}"/><circle cx="68" cy="-14" r="4" fill="${S}"/><rect x="-35" y="14" width="12" height="30" fill="#e8c9a0" stroke="${S}" stroke-width="${2 / s}"/><rect x="22" y="14" width="12" height="30" fill="#e8c9a0" stroke="${S}" stroke-width="${2 / s}"/><path d="M-44 -8 q-24 -20 -22 -38" fill="none" stroke="${S}" stroke-width="${4 / s}" stroke-linecap="round"/></g>`;
  return `<rect x="20" y="30" width="360" height="240" rx="16" fill="#eef7ff" stroke="${S}" stroke-width="2"/>${dog(130, 150, 1.5)}${dog(310, 200, 0.6)}<path d="M200 80 q40 -30 75 20 m-15 -3 l15 3 l-5 -17" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`;
})();

const U5: Unit = {
  id: 'afrikaans-verkleinwoorde-geslag',
  title: B('Verkleinwoorde en geslag', 'Diminutives and gender'),
  blurb: B('Hond word hondjie en haan het ’n hen: klein en groot, manlik en vroulik.', 'Hond becomes hondjie, and a haan has a hen: small and big, male and female.'),
  pic: 'dog-face',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Nouns: diminutives and gender' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Nouns: diminutives and gender' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Nouns: diminutives and collective nouns' },
  ],
  pages: [
    pg(
      'Verkleinwoorde: klein en liefies',
      '’n Verkleinwoord maak ’n selfstandige naamwoord klein: ’n hond is groot, ’n hondjie is klein. Ons gebruik die verkleinwoord ook as ons iemand lief het: “my hartjie”, “my skatjie”.\n\nDie einde van die woord verander. Dit is meestal -tjie, -ie, -pie of -kie.',
      {
        pic: 'dog-face',
        diagram: {
          svg: DOGS,
          parts: [
            part('groot', 110, 150, 'hond', 'Die gewone woord. ’n Hond is ’n soortnaam vir ’n groot of gewone dier.'),
            part('klein', 310, 200, 'hondjie', 'Die verkleinwoord: ’n klein hond, of ’n hond waarvan ons baie hou. Die -jie is die verkleiningsuitgang.'),
            part('pyl', 232, 75, 'Verkleining', 'Aan die einde van die woord kom ’n uitgang by: hond + jie.'),
          ],
        },
      },
    ),
    pg(
      'Hoe vorm ons verkleinwoorde?',
      'Die gewoonste einde is -tjie: kat – katjie, hond – hondjie, voël – voëltjie, hand – handjie, stoel – stoeltjie, seun – seuntjie.\n\nNa ’n m of p kom -pie: boom – boompie, kop – koppie.\nNa ’n kort klinker en k kom -kie: sak – sakkie.\nSommige woorde kry -ie: boek – boekie, huis – huisie, bank – bankie.\n\nWoorde met ’n kort klinker en ’n l, m, n, r of ng kry -etjie: blom – blommetjie, bal – balletjie, man – mannetjie, ring – ringetjie.\n\nKyk in ’n woordeboek as jy nie seker is nie.',
      { pic: 'sparkles' },
    ),
    pg(
      'Geslag: manlik en vroulik',
      'Baie naamwoorde het ’n manlike en ’n vroulike vorm.\n• Diere: haan – hen, bul – koei, ram – ooi, hings – merrie.\n• Mense: seun – dogter, oom – tante, oupa – ouma, broer – suster.\n• Titels: prins – prinses, koning – koningin.\n\nOns noem dit die geslag van die woord.',
      { pic: 'rooster' },
    ),
    pg(
      'Die voëltjie en die hen',
      'Op ’n warm dag het ’n klein voëltjie op ’n takkie gesit. Onder die boom het die hen haar kuikentjies bymekaar gehou. Die haan het op die dak van die hoenderhokkie gestaan en gekraai.\n\n“Hallo, voëltjie,” sê die hen. “Kom drink ’n bietjie water uit my bakkie.” Die voëltjie het skaam saam met die kuikentjies kom drink, en toe het hy weer weggevlieg.',
      { pic: 'baby-chick' },
    ),
  ],
  asks: [
    k(1, 'Wat is die verkleinwoord van “kat”?', 'katjie', ['kattie', 'katie', 'katpie'], 'Na ’n t sit ons -jie aan: kat + jie.'),
    k(1, 'Wat doen ’n verkleinwoord?', 'Dit maak iets klein of liefies', ['Dit maak iets groot of belangrik', 'Dit sê wat iemand doen of gedoen het', 'Dit maak ’n woord meervoud of lank'], 'Hondjie is ’n klein of liewe hond.'),
    k(1, 'Wat is die vroulike vorm van “haan”?', 'hen', ['koei', 'ooi', 'merrie'], 'Die haan is die mannetjie en die hen is die wyfie.'),
    k(1, 'Wat is die manlike vorm van “koei”?', 'bul', ['ram', 'haan', 'hings'], 'Die bul en die koei is ’n paar.'),
    k(2, 'Wat is die verkleinwoord van “boom”?', 'boompie', ['boomtjie', 'boomie', 'boomkie'], 'Na ’n m kom -pie.'),
    k(2, 'Wat is die verkleinwoord van “voël”?', 'voëltjie', ['voëlpie', 'voëlkie', 'voëlietjie'], 'Na l kom -tjie: voël + tjie.'),
    k(2, 'Wat is die vroulike vorm van “seun”?', 'dogter', ['tannie', 'mevrou', 'moeder'], 'Seun en dogter is ’n paar.'),
    k(2, 'Wat is die vroulike vorm van “oom”?', 'tante', ['dogter', 'suster', 'ooi'], 'Oom en tante is ’n paar.'),
    k(2, 'Wat is die vroulike vorm van “prins”?', 'prinses', ['prinsin', 'prinsie', 'prinsde'], 'Prins word prinses.'),
    k(2, 'Watter woord is ’n verkleinwoord?', 'huisie', ['huise', 'houer', 'huurder'], 'Huisie is ’n klein huis.'),
    k(3, 'Wat is die verkleinwoord van “hand”?', 'handjie', ['handtjie', 'handie', 'handpie'], 'Na d kom -jie.'),
    k(3, 'Wat is die verkleinwoord van “blom”?', 'blommetjie', ['blomtjie', 'blompietjie', 'blomkietjie'], 'Kort klinker en m: die m verdubbel en -etjie kom by.'),
    k(3, 'Wat is die verkleinwoord van “ring”?', 'ringetjie', ['ringtjie', 'ringkie', 'ringpietjie'], 'Kort klinker en ng: -etjie kom by.'),
    k(3, 'Wat is die vroulike vorm van “ram”?', 'ooi', ['merrie', 'koei', 'hen'], 'Die ram is die manlike skaap; die ooi die vroulike.'),
    k(3, 'Wat is die verkleinwoord van “kop” (soos in koffie drink)?', 'koppie', ['koptjie', 'kopie', 'kopkie'], 'Na p kom -pie, en die p verdubbel omdat die klinker kort is.'),
    k(3, 'Wat is die verkleinwoord van “sak”?', 'sakkie', ['saktjie', 'sakie', 'sakpie'], 'Kort klinker en k: sak + kie, met dubbel k.'),
    k(4, 'Watter verkleinwoord is verkeerd gespel?', 'boomtjie', ['voëltjie', 'hondjie', 'katjie'], 'Na m moet -pie kom: boompie.'),
    k(4, 'Watter verkleinwoord pas: “Ma het ’n ___ op die tafel gesit.” (tafel)', 'tafeltjie', ['tafelpie', 'tafelkietjie', 'tafelie'], 'Na l kom gewoonlik -tjie.'),
    k(4, 'Wat beteken “my hartjie” hoofsaaklik?', 'Dit is ’n liefdevolle naam, nie ’n klein hart nie', ['Iemand se hart is baie klein en swak', 'Iemand het ’n siek hart en moet rus', 'Dit is ’n voorwerp wat in die kombuis gebruik word'], 'Verkleinwoorde wys soms vriendelikheid, nie net grootte nie.'),
    k(4, 'Watter sin het ’n verkleinwoord én ’n vroulike woord?', 'Die hen het ’n kuikentjie.', ['Die haan sit op die dak.', 'Die bul loop in die kraal.', 'Die hond blaf.'], 'Hen is die vroulike woord en kuikentjie is ’n verkleinwoord.'),
    k(4, 'Watter paar is reg (manlik – vroulik)?', 'bul – koei', ['haan – ooi', 'ram – hen', 'seun – tante'], 'Haan – hen, ram – ooi, seun – dogter.'),
    k(5, 'Wat is die verkleinwoord van “man”?', 'mannetjie', ['mantjie', 'mannie', 'manpietjie'], 'Kort klinker en n: die n verdubbel en -etjie kom by.'),
    k(5, 'Hoekom skryf ons “blommetjie” met twee m’s maar “boompie” met een m?', 'Blom het ’n kort klinker; boom ’n lang klinker (oo)', ['Dit is ’n toevallige uitsondering; daar is geen spelreël vir hierdie woorde', 'Blom is ’n eienaam en kry dus ekstra letters', 'Boom is ’n woord wat nooit ’n verkleinwoord kry nie'], 'Kort klinker = verdubbel; lang klinker (oo) bly enkel.'),
    k(5, 'Pieter skryf: “Die dogtertjie speel met haar ballettjie.” Watter woord is verkeerd gespel?', 'ballettjie', ['dogtertjie', 'speel met', 'met haar'], 'Die verkleinwoord van bal is balletjie: bal + l + etjie.'),
  ],
};

// ───────────────────────── Unit 6: werkwoorde en tydsvorme ─────────────────────────

const TIMELINE = `
<rect x="15" y="85" width="123" height="130" rx="10" fill="#e6e6e6" stroke="${S}" stroke-width="2"/>
<rect x="139" y="85" width="123" height="130" rx="10" fill="#d4efc8" stroke="${S}" stroke-width="2"/>
<rect x="263" y="85" width="123" height="130" rx="10" fill="#d4e6fa" stroke="${S}" stroke-width="2"/>
<path d="M30 250 H370 M355 238 l15 12 l-15 12" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="#b3b3b3" stroke="${S}" stroke-width="2"><ellipse cx="50" cy="165" rx="9" ry="15"/><ellipse cx="85" cy="135" rx="9" ry="15"/><ellipse cx="108" cy="175" rx="9" ry="15"/></g>
<circle cx="200" cy="120" r="16" fill="#ffd9a8" stroke="${S}" stroke-width="2"/><path d="M200 136 v45 M200 150 l-24 22 M200 150 l24 22 M200 181 l-20 28 M200 181 l20 28" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
<g fill="none" stroke="${S}" stroke-width="2.5" stroke-dasharray="6 5"><circle cx="325" cy="125" r="14"/><path d="M325 139 v40 M325 150 l-20 18 M325 150 l20 18 M325 179 l-16 24 M325 179 l16 24"/></g>`;

const U6: Unit = {
  id: 'afrikaans-werkwoorde-tye',
  title: B('Werkwoorde en tydsvorme', 'Verbs and tenses'),
  blurb: B('Gister, vandag en môre: leer hoe werkwoorde van tyd verander.', 'Yesterday, today and tomorrow: learn how verbs change with time.'),
  pic: 'man-running',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Verbs and tenses (present, past, future)' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Present and past tense' },
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Tenses (present, past, future)' },
  ],
  pages: [
    pg(
      'Wat is ’n werkwoord?',
      '’n Werkwoord sê wat iemand doen of is: loop, eet, speel, skryf, is, het. Elke sin het ’n werkwoord.\n\nWerkwoorde vertel ook wanneer iets gebeur. Dit noem ons die tydsvorm van die werkwoord.',
      { pic: 'man-running' },
    ),
    pg(
      'Drie tydsvorme',
      'Afrikaans het drie tydsvorme.\n• Teenwoordige tyd: dit gebeur nou. “Ons eet.”\n• Verlede tyd: dit het gebeur. “Ons het geëet.”\n• Toekomende tyd: dit sal gebeur. “Ons sal eet.”\n\nWoorde soos gister, vandag en môre help jou raai watter tyd dit is.',
      {
        diagram: {
          svg: TIMELINE,
          parts: [
            part('verlede', 76, 150, 'Verlede tyd', 'Dit het reeds gebeur. “Hy het geloop.” Kyk vir het + ge-.'),
            part('hede', 200, 150, 'Teenwoordige tyd', 'Dit gebeur nou. “Hy loop.”'),
            part('toekoms', 325, 150, 'Toekomende tyd', 'Dit sal later gebeur. “Hy sal loop.” Kyk vir sal.'),
            part('pyl', 340, 250, 'Tyd gaan aan', 'Die tyd loop van links na regs: eers verlede, dan nou, dan later.'),
          ],
        },
      },
    ),
    pg(
      'Die verlede tyd: het + ge-',
      'Die verlede tyd maak ons met het en ’n werkwoord wat gewoonlik met ge- begin.\n• loop – Hy het geloop.\n• speel – Hulle het gespeel.\n• eet – Ons het geëet.\n• bak – Ma het gebak.\n\nPas op: werkwoorde wat met be-, ver-, ont- of her- begin, kry geen ge- nie: Ek het die brief vergeet. Sy het kos bestel.\n\nDie verlede van “is” is “was”: Dit is koud – Dit was koud.',
      { pic: 'calendar' },
    ),
    pg(
      'Die toekomende tyd: sal',
      'Vir die toekomende tyd sit ons sal voor die werkwoord: Ek sal môre swem. Ons sal volgende week kom.\n\nHet kan ook ’n gewone werkwoord wees (die teenwoordige tyd van hê): “Ek het ’n hond.” Dit is nie verlede tyd nie. Kyk of daar ’n ge-woord by is: “Ek het geloop.”',
      { pic: 'hourglass-done' },
    ),
    pg(
      'Lerato se dagboek',
      'Liewe dagboek,\n\nGister het ons by Ouma in Calvinia gekuier. Ons het koeksisters geëet en Ouma het ’n storie vertel. Vandag is ek moeg, maar gelukkig. Ek lees my boek. Môre sal ons huis toe ry, en volgende week sal ek weer skool toe gaan.',
      { pic: 'notebook' },
    ),
  ],
  asks: [
    k(1, 'Watter woord is die werkwoord? “Die kind loop skool toe.”', 'loop', ['kind', 'skool', 'die'], 'Loop sê wat die kind doen.'),
    k(1, 'In watter tyd is “Gister het ek geloop”?', 'Verlede tyd', ['Teenwoordige tyd', 'Toekomende tyd', 'Geen tyd nie'], 'Gister en het geloop wys op die verlede.'),
    k(1, 'In watter tyd is “Ek sal môre swem”?', 'Toekomende tyd', ['Verlede tyd', 'Teenwoordige tyd', 'Geen tyd nie'], 'Sal en môre wys op die toekoms.'),
    k(1, 'Wat sê ’n werkwoord?', 'Wat iemand doen of is', ['Hoe iets lyk of voel', 'Wie of wat iemand is', 'Waar iets is of staan'], 'Werkwoorde noem ’n daad of ’n toestand.'),
    k(2, 'Wat is die verlede tyd van “Ons eet”?', 'Ons het geëet', ['Ons sal gaan eet', 'Ons het gaan eet', 'Ons was geëet'], 'Verlede tyd = het + ge-werkwoord.'),
    k(2, 'Watter tyd wys die woord “gister” gewoonlik?', 'Verlede tyd', ['Teenwoordige tyd', 'Toekomende tyd', 'Geen tyd nie'], 'Gister was die dag voor vandag.'),
    k(2, 'Wat is die verlede tyd van “Hy speel”?', 'Hy het gespeel', ['Hy sal gaan speel', 'Hy was gespeel', 'Hy het speel'], 'Het + ge-: gespeel.'),
    k(2, 'Wat is die toekomende tyd van “Hulle bak koekies”?', 'Hulle sal koekies bak', ['Hulle het koekies gebak', 'Hulle bak koekies gister', 'Hulle het sal bak'], 'Sal voor die werkwoord: sal bak.'),
    k(2, 'In watter tyd is “Ons het gister gebak.”?', 'Verlede tyd', ['Teenwoordige tyd', 'Toekomende tyd', 'Geen tyd nie'], 'Het + gebak en gister: dit het alreeds gebeur.'),
    k(2, 'Watter woord is die werkwoord? “Sy skryf ’n brief.”', 'skryf', ['brief', 'sy', '’n'], 'Skryf sê wat sy doen.'),
    k(3, 'In watter tyd is “Ek het ’n hond.”?', 'Teenwoordige tyd', ['Verlede tyd', 'Toekomende tyd', 'Dit het nie ’n tyd nie'], 'Dit sê wat ek nou het. Daar is geen ge-werkwoord ná het nie.'),
    k(3, 'Wat is die verlede tyd van “Ek kook”?', 'Ek het gekook', ['Ek sal gaan kook', 'Ek het kook', 'Ek was gekook'], 'Verlede tyd is het + gekook.'),
    k(3, 'Watter sin is in die verlede tyd?', 'Ek het die brief geskryf.', ['Ek sal môre die brief skryf.', 'Ek skryf nou die brief vir Ma.', 'Ek wil graag die brief skryf.'], 'Het + geskryf wys iets wat klaar gebeur het.'),
    k(3, 'Watter woord vul die gaping? “Môre ___ ek die boek lees.”', 'sal', ['het', 'is', 'was'], 'Môre is die toekoms; sal is die toekomstige hulpwerkwoord.'),
    k(3, 'Wat is die verlede tyd van “Dit is koud.”?', 'Dit was koud.', ['Dit het koud.', 'Dit sal koud wees.', 'Dit het gekoud.'], 'Die verlede tyd van is is was.'),
    k(3, 'Watter sin is in die teenwoordige tyd?', 'Anna lees ’n boek.', ['Anna het ’n boek gelees.', 'Anna sal ’n boek lees.', 'Anna was in die biblioteek.'], 'Lees sê wat sy nou doen.'),
    k(4, 'Watter woord vul die gaping? “Ek het my sleutels ___.” (vergeet)', 'vergeet', ['gevergeet', 'gevergeed', 'vergeed'], 'Werkwoorde met ver- kry geen ge- nie.'),
    k(4, 'Watter woord vul die gaping? “Hy het die kos ___.” (bestel)', 'bestel', ['gebestel', 'bestelt', 'gebestelt'], 'Werkwoorde met be- kry geen ge- nie.'),
    k(4, 'Watter sin is korrek?', 'Volgende week sal ons Kaapstad toe ry.', ['Volgende week het ons Kaapstad toe gery.', 'Volgende week ry ons het Kaapstad toe.', 'Volgende week sal ons Kaapstad toe gery.'], 'Volgende week = toekoms, dus sal + ry.'),
    k(4, 'Verander na verlede tyd: “Pieter loop skool toe. Hy speel sokker.”', 'Pieter het skool toe geloop. Hy het sokker gespeel.', ['Pieter sal skool toe loop. Hy sal sokker speel.', 'Pieter het skool toe loop. Hy het sokker speel.', 'Pieter loop skool toe geloop. Hy speel sokker gespeel.'], 'Elke werkwoord kry het + ge-deelwoord.'),
    k(4, 'In watter tyd is “Ons het honger.”?', 'Teenwoordige tyd', ['Voltooide verlede tyd', 'Toekomende tyd', 'Geen bepaalde tyd'], 'Het is hier die gewone werkwoord “hê”: ons het honger = ons is nou honger.'),
    k(5, 'Watter reeks is almal in die verlede tyd?', 'Ek het geloop, sy het gesing, ons het gebak', ['Ek loop, sy het gesing, ons het gebak', 'Ek het geloop, sy sal gaan sing, ons het gebak', 'Ek sal loop, sy sing nou, ons het gebak'], 'Net die eerste reeks het het + ge- in al drie.'),
    k(5, 'Die woord “het” kom in “Ek het geloop” en “Ek het ’n hond”. Hoe weet jy watter een die verlede tyd is?', 'In die verlede tyd volg ’n ge-werkwoord (geloop)', ['In die verlede tyd staan “het” altyd aan die einde van die sin', 'Die een met die langste sin is die verlede tyd', 'Die een met ’n hoofletter is die verlede tyd'], 'Die verlede tyd is het + ge-woord; in “Ek het ’n hond” is hond ’n naamwoord.'),
    k(5, 'Lees die dagboek: “Gister het ons by Ouma gekuier. Ons het koeksisters geëet. Môre sal ons huis toe ry.” Hoeveel van die drie sinne praat oor die verlede?', '2', ['1', '3', '0'], 'Sin 1 en 2 het het + ge-werkwoord; sin 3 het sal en is die toekoms.'),
  ],
};

// ───────────────────────── Unit 7: hulpwerkwoorde en deelwoorde ─────────────────────────

const STRIP = `
<rect x="15" y="110" width="65" height="70" rx="10" fill="#e6e6e6" stroke="${S}" stroke-width="2"/>
<rect x="92" y="110" width="75" height="70" rx="10" fill="#ffd9a8" stroke="${S}" stroke-width="2"/>
<rect x="179" y="110" width="95" height="70" rx="10" fill="#fff6c8" stroke="${S}" stroke-width="2"/>
<rect x="286" y="110" width="100" height="70" rx="10" fill="#cfeec2" stroke="${S}" stroke-width="2"/>
<path d="M129 190 v30 M336 190 v30 M129 220 h207" fill="none" stroke="${S}" stroke-width="2.5" stroke-dasharray="5 4"/>
<path d="M129 215 l-8 12 h16z M336 215 l-8 12 h16z" fill="${S}"/>`;

const U7: Unit = {
  id: 'afrikaans-hulpwerkwoorde',
  title: B('Hoof- en hulpwerkwoorde, deelwoorde', 'Main and auxiliary verbs, participles'),
  blurb: B('Kan, moet, wil, het, sal: klein werkwoorde wat groot werk doen.', 'Kan, moet, wil, het, sal: small verbs that do big work.'),
  pic: 'gear',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Main verbs, auxiliary verbs and participles' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Auxiliary verbs and participles' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Verbs and participles' },
  ],
  pages: [
    pg(
      'Hoofwerkwoord en hulpwerkwoord',
      'In ’n sin staan die hoofwerkwoord vir die hoofdaad: swem, eet, kook, speel. Dikwels kry dit ’n hulpwerkwoord by wat sê wanneer dit gebeur of hoe dit gebeur.\n\n“Ek het gister gebak.” Hier is het die hulpwerkwoord en gebak die hoofwerkwoord.\n“Ons sal môre swem.” Hier is sal die hulpwerkwoord en swem die hoofwerkwoord.',
      {
        diagram: {
          svg: STRIP,
          parts: [
            part('ond', 47, 145, 'Onderwerp', 'Wie of wat die werk doen: Ek.'),
            part('hulp', 130, 145, 'Hulpwerkwoord', 'Het wys dat dit in die verlede gebeur het. Dit staan voor.'),
            part('tyd', 226, 145, 'Tydwoord', 'Gister wys wanneer. Dit kan ook elders in die sin staan.'),
            part('hoof', 336, 145, 'Hoofwerkwoord', 'Gebak is die hoofdaad. Dit staan aan die einde van die gedeelte.'),
          ],
        },
      },
    ),
    pg(
      'Hulpwerkwoorde van tyd en wyse',
      'Hulpwerkwoorde van tyd is het (verlede) en sal (toekoms).\n\nModale hulpwerkwoorde wys wat iemand kan, wil, moet of mag doen:\n• kan: vermoë. “Pieter kan vinnig hardloop.”\n• wil: wens. “Ek wil wen.”\n• moet: verpligting. “Ons moet hard oefen.”\n• mag: toestemming. “Mag ek gaan?”\n\nVerlede vorme: kon, wou, moes, mog.',
      { pic: 'thought-balloon' },
    ),
    pg(
      'Die deelwoord',
      'Die deelwoord is die werkwoord met ge- ervoor: loop – geloop, kook – gekook, speel – gespeel. Dit kom ná het in die verlede tyd: “Ma het die eier gekook.”\n\nDit kan ook beskryf: die gekookte eier, die gebakte brood. Dan kry dit ’n -e agteraan.',
      { pic: 'cooked-rice' },
    ),
    pg(
      'Die sportdag',
      'Môre is ons skool se sportdag. Ek wil die 100 m-wedloop wen, maar ek moet eers my skoene vind. Ma sê ek mag nie sonder ontbyt gaan nie.\n\nPieter kan baie vinnig hardloop. Verlede jaar het hy eerste gekom. Hy sal seker weer wen, tensy dit reën.',
      { pic: 'sports-medal' },
    ),
  ],
  asks: [
    k(1, 'Watter woord is die hulpwerkwoord? “Ek het gebak.”', 'het', ['Ek', 'gebak', 'Geen een nie'], 'Het help om die verlede tyd te vorm.'),
    k(1, 'Wat is “sal” in “Ons sal swem”?', 'Hulpwerkwoord', ['Hoofwerkwoord', 'Selfstandige naamwoord', 'Byvoeglike naamwoord'], 'Sal wys op die toekoms en help die hoofwerkwoord swem.'),
    k(1, 'Watter woord is die hoofwerkwoord? “Ons sal swem.”', 'swem', ['sal', 'Ons', 'Geen een nie'], 'Swem is die hoofdaad.'),
    k(1, 'Watter woord is ’n modale hulpwerkwoord?', 'kan', ['tafel', 'blou', 'gister'], 'Kan wys op vermoë.'),
    k(2, 'Watter woord pas? “Ek is sterk. Ek ___ die swaar sak tel.”', 'kan', ['het', 'is', 'was'], 'Kan wys op vermoë.'),
    k(2, 'Wat is die deelwoord van “kook”?', 'gekook', ['kook', 'gekooktde', 'kooktge'], 'Ge- + kook = gekook.'),
    k(2, 'Wat is die deelwoord van “loop”?', 'geloop', ['gelope', 'loopge', 'geloopt'], 'Ge- + loop = geloop.'),
    k(2, 'Wat wys “moet”?', 'Dat jy iets móét doen (verpligting)', ['Dat jy iets graag wil doen (begeerte)', 'Dat iets reeds in die verlede gebeur het', 'Dat jy iets mag doen (toestemming)'], 'Moet beteken dit is verpligtend.'),
    k(2, 'Wat wys “mag”?', 'Toestemming', ['Verpligting', 'Vermoë', 'Verlede tyd'], '“Mag ek gaan?” vra of dit toegelaat word.'),
    k(2, 'Watter woord is die hoofwerkwoord in “Pieter het gebak”?', 'gebak', ['Pieter', 'het', 'Geen een nie'], 'Gebak sê wat Pieter gedoen het; het help net.'),
    k(3, 'Watter modale hulpwerkwoord wys ’n wens?', 'wil', ['moet', 'mag', 'sal'], 'Wil beteken jy wens of beplan iets.'),
    k(3, 'Wat wys “mag” in “Ma sê ek mag nie sonder ontbyt gaan nie”?', 'Dat dit nie toegelaat word nie', ['Dat ek dit nie fisies kan doen nie', 'Dat dit gister of vroeër gebeur het', 'Dat ek dit baie graag wil doen'], 'Mag nie = nie toegelaat nie.'),
    k(3, 'Wat is die verlede vorm van “kan”?', 'kon', ['kan', 'gekan', 'kane'], 'Kan word kon.'),
    k(3, 'Wat is die verlede vorm van “wil”?', 'wou', ['wil', 'gewil', 'wile'], 'Wil word wou.'),
    k(3, 'Watter woord is die hoofwerkwoord in “Ons het gister gebraai”?', 'gebraai', ['het', 'gister', 'Ons'], 'Gebraai is die hoofdaad; het is die hulpwerkwoord.'),
    k(3, 'Watter sin het die woorde in die regte volgorde?', 'Ek kan vinnig hardloop.', ['Ek hardloop kan vinnig.', 'Kan ek vinnig hardloop.', 'Ek vinnig kan hardloop.'], 'Die hulpwerkwoord kom ná die onderwerp en die hoofwerkwoord kom aan die einde.'),
    k(4, 'Lees: “Pieter kan baie vinnig hardloop.” Wat wys “kan”?', 'Vermoë', ['Verpligting', 'Toestemming', 'Verlede tyd'], 'Pieter het die vermoë om vinnig te hardloop.'),
    k(4, 'Lees: “Ek moet eers my skoene vind.” Watter sin sê dieselfde?', 'Ek is verplig om eers my skoene te vind', ['Ek mag eers my skoene gaan vind as Ma dit toelaat', 'Ek wil eers my skoene gaan vind voor ons ry', 'Ek het eers gister my skoene gevind'], 'Moet wys op ’n verpligting.'),
    k(4, 'Watter woord is die hoofwerkwoord? “Verlede jaar het hy eerste gekom.”', 'gekom', ['het', 'eerste', 'hy'], 'Gekom sê wat hy gedoen het; het help die verlede tyd vorm.'),
    k(4, 'Wat is die verlede vorm van “moet”, “kan” en “wil”?', 'moes, kon, wou', ['gemoet, gekan, gewil', 'moet, kan, wil', 'moes, kan, wou'], 'Die verlede vorme is moes, kon en wou.'),
    k(4, 'Watter sin het geen hulpwerkwoord nie?', 'Ek lees ’n boek.', ['Ek het ’n boek gelees.', 'Ek sal ’n boek lees.', 'Ek kan ’n boek lees.'], 'Net lees is daar; geen hulpwerkwoord nie.'),
    k(5, 'Watter sin is die korrekte ontkenning?', 'Hy wou nie eet nie.', ['Hy wou nie meer eet.', 'Hy wou nie gaan eet.', 'Hy nie wou eet nie.'], 'Afrikaans gebruik twee nies: een voor die hoofwerkwoord en een aan die einde.'),
    k(5, 'Watter sin is verkeerd?', 'Ons sal gister gesing.', ['Ons sal môre swem.', 'Ons het gister gesing.', 'Ons kan nou swem.'], 'Sal wys op die toekoms; gister is die verlede.'),
    k(5, 'Watter sin het die woorde in die regte volgorde?', 'Ek kan dit doen.', ['Ek dit kan doen.', 'Ek doen kan dit.', 'Dit kan ek doen ek.'], 'Onderwerp (Ek), hulpwerkwoord (kan), voorwerp (dit), hoofwerkwoord (doen).'),
  ],
};

// ───────────────────────── Unit 8: byvoeglike naamwoorde ─────────────────────────

const ADJ = `
<g stroke="${S}" stroke-width="2">
<circle cx="200" cy="150" r="30" fill="#ffd54a"/>
<g fill="#ff9fb8"><ellipse cx="200" cy="105" rx="18" ry="26"/><ellipse cx="200" cy="195" rx="18" ry="26"/><ellipse cx="155" cy="150" rx="26" ry="18"/><ellipse cx="245" cy="150" rx="26" ry="18"/></g>
<circle cx="200" cy="150" r="22" fill="#ffd54a"/>
<path d="M200 220 v60" fill="none" stroke-width="4"/>
<ellipse cx="225" cy="255" rx="22" ry="10" fill="#9ed67b"/>
<circle cx="70" cy="60" r="42" fill="#ff7b7b"/>
<circle cx="335" cy="60" r="42" fill="#fff0a0"/>
<circle cx="70" cy="245" r="42" fill="#b9dcff"/>
<circle cx="335" cy="245" r="42" fill="#d9c8ff"/>
</g>
<path d="M110 80 l40 40 M295 80 l-40 40 M110 225 l40 -40 M295 225 l-40 -40" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="5 4"/>`;

const U8: Unit = {
  id: 'afrikaans-byvoeglike-naamwoorde',
  title: B('Byvoeglike naamwoorde, verbuiging en intensiewe vorme', 'Adjectives'),
  blurb: B('Maak jou skryfwerk kleurvol met woorde wat beskryf.', 'Make your writing colourful with describing words.'),
  pic: 'artist-palette',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adjectives: inflection and intensive forms' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adjectives: degrees of comparison' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adjectives: intensive forms and degrees of comparison' },
  ],
  pages: [
    pg(
      'Woorde wat beskryf',
      '’n Byvoeglike naamwoord beskryf ’n selfstandige naamwoord: hoe dit lyk, voel, ruik of is. Die groot hond. ’n Rooi bal. Die mooi blom.\n\nHy staan gewoonlik voor die naamwoord. Hy kan ook ná “is” staan: Die hond is groot.\n\nTik die kolle om te sien hoe verskillende woorde dieselfde blom beskryf.',
      {
        pic: 'hibiscus',
        diagram: {
          svg: ADJ,
          parts: [
            part('blom', 200, 150, 'Die naamwoord: blom', 'Die selfstandige naamwoord wat beskryf word.'),
            part('rooi', 70, 60, 'rooi', 'Wys die kleur: ’n rooi blom.'),
            part('geel', 335, 60, 'klein', 'Wys die grootte: ’n klein blom.'),
            part('blou', 70, 245, 'mooi', 'Wys wat ons daarvan dink: ’n mooi blom.'),
            part('pers', 335, 245, 'geurige', 'Wys hoe dit ruik: ’n geurige blom. Hier kry die woord ’n -e.'),
          ],
        },
      },
    ),
    pg(
      'Intensiewe vorme',
      'Soms is gewone woorde nie sterk genoeg nie. Dan gebruik ons ’n intensiewe vorm: ’n byvoeglike naamwoord met ’n sterk woord daarvoor.\n\nklein – piepklein\nrooi – bloedrooi\nstil – doodstil\nkoud – yskoud\nswart – pikswart\nwit – spierwit\nnuut – splinternuut\n\nSo help dit om ’n prentjie in die lesers se koppe te maak.',
      { pic: 'sparkles', fun: 'Afrikaans het baie sulke woorde: stokstyf, kraakhelder, dolgelukkig.' },
    ),
    pg(
      'Verbuiging: die -e agteraan',
      'Voor ’n naamwoord kry baie byvoeglike naamwoorde ’n -e: ’n gesonde kind, ’n droë blaar. Staan hy ná “is”, bly die woord gewoon: Die kind is gesond.\n\nDeelwoorde wat beskryf, kry -te of -de:\n• Ná k, p, s, f of t kry dit -te: gekook – die gekookte eier, verlep – die verlepte blom.\n• Andersins kry dit -de: gebraai – die gebraaide vleis, gevul – die gevulde pampoen.\n\nDit heet verbuiging.',
      { pic: 'cooked-rice' },
    ),
    pg(
      'Die mark',
      'Elke Saterdag is daar ’n kleurvolle mark in die dorp. Die tafels is vol groot, ronde pampoene en piepklein tamaties. Daar is ’n bloedrooi appel op ’n spierwit doek.\n\nMevrou Fortuin verkoop gekookte mielies. “Dis lekker en warm,” sê sy. Die dag is yskoud, maar die gesonde kinders staan lank by haar tafel.',
      { pic: 'shopping-cart' },
    ),
  ],
  asks: [
    k(1, 'Watter woord is die byvoeglike naamwoord? “Die groot hond blaf.”', 'groot', ['hond', 'blaf', 'Die'], 'Groot beskryf die hond.'),
    k(1, 'Wat doen ’n byvoeglike naamwoord?', 'Dit beskryf ’n selfstandige naamwoord', ['Dit sê wat iemand in die sin doen of gedoen het', 'Dit vervang ’n naamwoord in die sin, soos hy of sy', 'Dit sê wanneer of waar iets gebeur'], 'Byvoeglike naamwoorde sê hoe iets lyk of is.'),
    k(1, 'Watter woord is die byvoeglike naamwoord? “Die rooi bal rol.”', 'rooi', ['bal', 'rol', 'Die'], 'Rooi beskryf die bal.'),
    k(1, 'Wat is die intensiewe vorm van “klein”?', 'piepklein', ['kleiner', 'kleinste', 'kleintjie'], 'Piepklein beteken baie klein.'),
    k(2, 'Wat beteken “bloedrooi”?', 'Baie rooi', ['Effens rooi', 'Soos bloed ruik', 'Net bloed'], 'Bloed- maak die kleur sterker.'),
    k(2, 'Watter intensiewe vorm beteken baie wit?', 'spierwit', ['pikswart', 'bloedrooi', 'piepklein'], 'Spierwit is baie wit.'),
    k(2, 'Wat beteken “yskoud”?', 'Baie koud', ['Net ys', 'Effens koud', 'Warm'], 'Ys- maak koud sterker.'),
    k(2, 'Watter woord pas? “’n ___ kind” (gesond)', 'gesonde', ['gesond', 'gesondde', 'gesonte'], 'Voor die naamwoord kry baie byvoeglike naamwoorde ’n -e.'),
    k(2, 'Watter woord is die byvoeglike naamwoord? “Die ou man stap stadig.”', 'ou', ['man', 'stap', 'stadig'], 'Ou beskryf man. Stadig sê hoe hy stap; dit is ’n bywoord.'),
    k(2, 'Wat beteken “pikswart”?', 'Baie swart', ['Effens swart', 'Swart soos ’n pik', 'Heeltemal wit'], 'Pik- versterk swart.'),
    k(3, 'Watter woord pas? “Die ___ blom het gesterf.” (verlep)', 'verlepte', ['verlep', 'verlepde', 'verlepe'], 'Verlep eindig op p, dus kry dit -te.'),
    k(3, 'Watter woord pas? “Ma het ’n ___ eier gegee.” (gekook)', 'gekookte', ['gekookde', 'gekook', 'gekooke'], 'Gekook eindig op k: -te.'),
    k(3, 'Watter woord pas? “Die ___ vleis ruik lekker.” (gebraai)', 'gebraaide', ['gebraaite', 'gebraai', 'gebraaie'], 'Gebraai eindig op ’n klinker: -de.'),
    k(3, 'Watter sin is reg?', 'Die kind is gesond.', ['Die kind is gesonde.', 'Die gesond kind speel.', 'Die kind is gesondde.'], 'Ná “is” bly die byvoeglike naamwoord gewoonlik onveranderd.'),
    k(3, 'Watter woord is NIE ’n intensiewe vorm nie?', 'rooi', ['bloedrooi', 'piepklein', 'doodstil'], 'Rooi is die gewone woord.'),
    k(3, 'Watter woord pas? “Die ___ blaar het van die tak geval.” (droog)', 'droë', ['droog', 'drooge', 'droogte'], 'Voor die naamwoord word droog droë.'),
    k(4, 'Hoeveel byvoeglike naamwoorde: “Die kleurvolle mark het groot, ronde pampoene en piepklein tamaties.”', '4', ['3', '2', '5'], 'Kleurvolle, groot, ronde en piepklein beskryf almal ’n naamwoord.'),
    k(4, 'Watter woord pas? “Die kamer was so stil. Dit was ___.”', 'doodstil', ['spierwit', 'pikswart', 'bloedrooi'], 'Doodstil is die intensiewe vorm van stil.'),
    k(4, 'Watter woord pas? “Ma het die ___ brood in die mandjie gesit.” (gebak)', 'gebakte', ['gebakde', 'gebak', 'gebakke'], 'Gebak eindig op k: -te.'),
    k(4, 'Watter reeks bevat net byvoeglike naamwoorde?', 'groot, rooi, mooi', ['loop, groot, rooi', 'blom, mooi, rooi', 'rooi, tafel, klein'], 'Groot, rooi en mooi beskryf almal iets.'),
    k(4, 'Watter sin het ’n intensiewe vorm?', 'Die hond is piepklein.', ['Die hond is my troeteldier.', 'Die hond blaf in die tuin.', 'Die hond is groot en bruin.'], 'Piepklein is die intensiewe vorm van klein.'),
    k(5, 'Hoekom kry “verlep” die uitgang -te in “die verlepte blom”?', 'Dit eindig op p, en ná k, p, s, f of t kom -te', ['Dit eindig op ’n l, en ná l kom daarom altyd -te', 'Alle byvoeglike naamwoorde kry altyd -te aan die einde', 'Dit is ’n uitsondering sonder ’n reël, en moet net onthou word'], 'Die reël: ná k, p, s, f of t kom -te; andersins -de.'),
    k(5, 'Watter paar is reg? “Die ___ eiers en die ___ vleis.” (gekook, gebraai)', 'gekookte, gebraaide', ['gekookde, gebraaide', 'gekookte, gebraaite', 'gekookde, gebraaite'], 'Gekook eindig op k (-te); gebraai op ’n klinker (-de).'),
    k(5, 'Wat is die intensiewe vorm van “moeg”?', 'doodmoeg', ['piepmoeg', 'spiermoeg', 'pikmoeg'], 'Doodmoeg beteken baie moeg.'),
  ],
};

// ───────────────────────── Unit 9: trappe van vergelyking ─────────────────────────

const BARS = `
<path d="M25 270 H375" stroke="${S}" stroke-width="3"/>
<rect x="45" y="210" width="80" height="60" rx="6" fill="#bfe3ff" stroke="${S}" stroke-width="2"/>
<rect x="160" y="150" width="80" height="120" rx="6" fill="#9fd0f7" stroke="${S}" stroke-width="2"/>
<rect x="275" y="60" width="80" height="210" rx="6" fill="#6fb3ee" stroke="${S}" stroke-width="2"/>
<g fill="#ffd54a" stroke="${S}" stroke-width="2"><circle cx="85" cy="190" r="8"/><circle cx="200" cy="130" r="8"/><circle cx="315" cy="40" r="8"/></g>`;

const U9: Unit = {
  id: 'afrikaans-trappe-van-vergelyking',
  title: B('Trappe van vergelyking', 'Degrees of comparison'),
  blurb: B('Groot, groter, grootste: vergelyk soos ’n kampioen.', 'Groot, groter, grootste: compare like a champion.'),
  pic: 'bar-chart',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Degrees of comparison' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Degrees of comparison' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Degrees of comparison' },
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adjectives: degrees of comparison and inflected forms' },
  ],
  pages: [
    pg(
      'Drie trappe',
      'As ons dinge vergelyk, verander die byvoeglike naamwoord. Daar is drie trappe.\n• Stellende trap: net een ding. “Die berg is groot.”\n• Vergrotende trap: twee dinge word vergelyk. “Hierdie berg is groter as daardie een.”\n• Oortreffende trap: een van baie is die meeste. “Dit is die grootste berg in die land.”\n\nTik die kolle op die staafgrafiek.',
      {
        diagram: {
          svg: BARS,
          parts: [
            part('stel', 85, 235, 'Stellende trap: groot', 'Die gewone vorm. Dit vergelyk niks nie.'),
            part('verg', 200, 205, 'Vergrotende trap: groter', 'Gewoonlik -er agteraan. Ons gebruik “as” by die vergelyking.'),
            part('oort', 315, 160, 'Oortreffende trap: grootste', 'Gewoonlik -ste agteraan. Dit is die meeste van almal.'),
          ],
        },
      },
    ),
    pg(
      'Hoe verander die spelling?',
      'Die meeste byvoeglike naamwoorde kry -er en -ste: mooi – mooier – mooiste, vinnig – vinniger – vinnigste, warm – warmer – warmste.\n\nPas op vir die spelling:\n• Kort klinker: die medeklinker verdubbel in die vergrotende trap: dik – dikker – dikste.\n• Lang klinker (oo, aa, ee): groot – groter – grootste.\n• Woorde op r kry -der: swaar – swaarder – swaarste, ver – verder – verste.\n• Hoog word hoër en hoogste.',
      { pic: 'straight-ruler' },
    ),
    pg(
      'Onreëlmatige trappe',
      'Party woorde volg nie die reëls nie. Leer hulle!\n\ngoed – beter – beste\nbaie – meer – meeste\nmin – minder – minste\ngraag – liewer – liefs\n\nSê nooit “meer groter” of “meer beter” nie. Die -er is reeds daar; “meer” is dubbel.',
      { pic: 'trophy' },
    ),
    pg(
      'Rekordhouers',
      'In Suid-Afrika leef baie rekordhouers. Die kameelperd is die hoogste landdier. Die olifant is groter as ’n renoster, maar kleiner as ’n blouwalvis in die see. Die jagluiperd is die vinnigste landdier.\n\nDie volstruis is die swaarste voël. Hy is nie vinniger as die jagluiperd nie, maar hy hardloop vinniger as ’n mens.',
      { pic: 'giraffe', fun: '“So … soos” is ’n gelykstelling: Die kameelperd is so hoog soos ’n dak. Dit wys dat dinge ewe veel is.' },
    ),
  ],
  asks: [
    k(1, 'Wat is die vergrotende trap van “groot”?', 'groter', ['grootste', 'meer groot', 'grootter'], 'Vergrotende trap = -er: groot word groter.'),
    k(1, 'Wat is die oortreffende trap van “groot”?', 'grootste', ['groter', 'grootte', 'meeste groot'], 'Oortreffende trap = -ste.'),
    k(1, 'Watter trap is “groot”?', 'Stellende trap', ['Vergrotende trap', 'Oortreffende trap', 'Geen trap nie'], 'Dit is die gewone vorm.'),
    k(1, 'Wat is die vergrotende trap van “goed”?', 'beter', ['gooder', 'meer goed', 'goedste'], 'Goed is onreëlmatig: goed – beter – beste.'),
    k(2, 'Wat is die vergrotende trap van “dik”?', 'dikker', ['diker', 'dikter', 'meer dik'], 'Kort klinker: die k verdubbel.'),
    k(2, 'Wat is die oortreffende trap van “lank”?', 'langste', ['lanker', 'lankste', 'meeste lank'], 'Lank word langer en langste.'),
    k(2, 'Wat is die vergrotende trap van “mooi”?', 'mooier', ['mooiter', 'mooer', 'meer mooi'], 'Mooi kry net -er.'),
    k(2, 'Wat is die vergrotende trap van “baie”?', 'meer', ['baier', 'baiester', 'meeste'], 'Baie is onreëlmatig: baie – meer – meeste.'),
    k(2, 'Watter woord pas? “Die olifant is ___ as die muis.” (groot)', 'groter', ['grootste', 'groot', 'meer groot'], 'Twee dinge word vergelyk: vergrotende trap.'),
    k(2, 'Wat is die vergrotende trap van “gou”?', 'gouer', ['gouter', 'goue', 'meer gou'], 'Gou kry -er.'),
    k(3, 'Wat is die vergrotende trap van “min”?', 'minder', ['miner', 'minner', 'meer min'], 'Min is onreëlmatig: min – minder – minste.'),
    k(3, 'Wat is die oortreffende trap van “goed”?', 'beste', ['gooste', 'beter', 'meeste goed'], 'Goed – beter – beste.'),
    k(3, 'Watter woord pas? “Dié berg is ___ as daardie een.” (hoog)', 'hoër', ['hoog', 'hoogter', 'meer hoog'], 'Hoog word hoër; die g verdwyn.'),
    k(3, 'Wat is die vergrotende trap van “vinnig”?', 'vinniger', ['vinnigter', 'vinnigerer', 'meer vinnig'], 'Vinnig kry -er.'),
    k(3, 'Watter trap is “die langste”?', 'Oortreffende trap', ['Stellende trap (gewone vorm)', 'Vergrotende trap', 'Geen trap nie'], 'Die -ste wys dat dit die meeste is.'),
    k(3, 'Wat is die oortreffende trap van “warm”?', 'warmste', ['warmeste', 'warmmerste', 'meeste warm'], 'Warm kry -ste.'),
    k(4, 'Watter reeks is reg?', 'dik – dikker – dikste', ['dik – diker – dikste', 'dik – dikker – dikkste', 'dik – dikter – dikste'], 'Die k verdubbel net in die vergrotende trap.'),
    k(4, 'Wat is die vergrotende trap van “graag”?', 'liewer', ['gragter', 'graager', 'beter'], 'Graag – liewer – liefs.'),
    k(4, 'Watter sin is reg?', 'Sy is groter as ek.', ['Sy is meer groter as ek.', 'Sy is grootste as ek.', 'Sy is groot as ek.'], 'Groter is reeds die vergrotende trap; geen “meer” nodig nie.'),
    k(4, 'Lees: “Die jagluiperd is die vinnigste landdier.” Watter trap is “vinnigste”?', 'Oortreffende trap', ['Stellende trap', 'Vergrotende trap', 'Dit is nie ’n trap nie'], 'Die jagluiperd is vinniger as al die ander landdiere.'),
    k(4, 'Watter woord pas? “Hy is so lank ___ sy pa.”', 'soos', ['maar', 'omdat', 'terwyl'], 'Die gelykstelling is “so … soos”.'),
    k(5, 'Watter sin is korrek?', 'Pieter is beter as Anna, maar Lerato is die beste.', ['Pieter is gooder as Anna, maar Lerato is die goedste.', 'Pieter is meer goed as Anna, maar Lerato is meeste goed.', 'Pieter is beter as Anna, maar Lerato is die goedste.'], 'Goed – beter – beste.'),
    k(5, 'Pad A is 5 km. Pad B is langer as A. Pad C is die langste. Watter volgorde is van kort na lank?', 'A, B, C', ['C, B, A', 'B, A, C', 'A, C, B'], 'B is langer as A; C is langer as al die ander.'),
    k(5, 'Hoekom is “meer groter” verkeerd?', 'Groter is reeds die vergrotende trap; “meer” is dubbel', ['Groot het geen vergrotende trap nie en kry dus “meer”', '“Meer” is die oortreffende trap en pas dus by groter woorde', 'Dit is reg, want albei woorde wys ’n vergelyking'], 'Sê groter, nie “meer groter” nie.'),
  ],
};

// ───────────────────────── Unit 10: bywoorde ─────────────────────────

const ADV = `
<rect x="12" y="25" width="118" height="250" rx="14" fill="#fff0c9" stroke="${S}" stroke-width="2"/>
<rect x="141" y="25" width="118" height="250" rx="14" fill="#dff5d4" stroke="${S}" stroke-width="2"/>
<rect x="270" y="25" width="118" height="250" rx="14" fill="#d9ecff" stroke="${S}" stroke-width="2"/>
<circle cx="71" cy="110" r="38" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M71 110 V85 M71 110 L90 120" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
<path d="M178 100 L200 155 L222 100z" fill="#ff7b7b" stroke="${S}" stroke-width="2"/><circle cx="200" cy="85" r="28" fill="#ff7b7b" stroke="${S}" stroke-width="2"/><circle cx="200" cy="85" r="10" fill="#fff" stroke="${S}" stroke-width="2"/>
<ellipse cx="200" cy="215" rx="38" ry="9" fill="#a9d99a" stroke="${S}" stroke-width="2"/>
<path d="M290 120 h60 m-16 -16 l16 16 l-16 16" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M290 190 q16 -16 32 0 t32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`;

const U10: Unit = {
  id: 'afrikaans-bywoorde',
  title: B('Bywoorde van tyd, plek en wyse', 'Adverbs'),
  blurb: B('Wanneer, waar en hoe: bywoorde vertel die res van die storie.', 'When, where and how: adverbs tell the rest of the story.'),
  pic: 'alarm-clock',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adverbs of time, place and manner' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adverbs' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adverbs' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adverbs in context' },
  ],
  pages: [
    pg(
      'Wat is ’n bywoord?',
      '’n Bywoord vertel meer oor die werkwoord: wanneer, waar of hoe iets gebeur. Daar is drie soorte, en elkeen antwoord op ’n vraag.\n• Bywoord van tyd: wanneer? gister, nou, môre\n• Bywoord van plek: waar? hier, daar, tuis, buite\n• Bywoord van wyse: hoe? lekker, vinnig, stadig\n\nTik die kolle om die drie kolomme te sien.',
      {
        diagram: {
          svg: ADV,
          parts: [
            part('tyd', 71, 110, 'Bywoord van tyd', 'Antwoord op wanneer? Voorbeelde: gister, nou, môre, vandag, altyd, dikwels.'),
            part('plek', 200, 100, 'Bywoord van plek', 'Antwoord op waar? Voorbeelde: hier, daar, tuis, buite, binne.'),
            part('wyse', 330, 120, 'Bywoord van wyse', 'Antwoord op hoe? Voorbeelde: lekker, vinnig, stadig, mooi, hard.'),
          ],
        },
      },
    ),
    pg(
      'Bywoorde in ’n sin',
      '“Sy het gister lekker by my geëet.” Gister vertel wanneer (tyd). Lekker vertel hoe (wyse). By my vertel waar (plek).\n\nDie gewone volgorde in ’n sin is: eers tyd, dan wyse, dan plek. Ons het gister lekker hier gespeel.\n\nBegin die sin met ’n bywoord, dan moet die werkwoord tweede kom: Môre sal ons swem. Gister het ek geloop.',
      { pic: 'writing-hand' },
    ),
    pg(
      'Bywoord of byvoeglike naamwoord?',
      'Party woorde kan albei wees. Kyk wat hulle beskryf.\n• Die stadige skilpad. Stadige beskryf die skilpad (’n byvoeglike naamwoord).\n• Die skilpad loop stadig. Stadig sê hoe hy loop (’n bywoord).\n\nBywoorde van wyse kry nie ’n -e agteraan nie.',
      { pic: 'turtle' },
    ),
    pg(
      'Die wedloop',
      'Dis Saterdagoggend op die atletiekbaan. Pieter staan voor by die lyn en Anna staan agter hom. Die skeidsregter blaas sy fluitjie en hulle hardloop vinnig weg. Eers loop Thabo stadig, maar later gaan hy baie vinniger.\n\nBuite die baan staan die ouers en juig hard. Môre sal hulle weer hier oefen.',
      { pic: 'chequered-flag' },
    ),
  ],
  asks: [
    k(1, 'Watter soort bywoord is “gister” in “Gister het ek geloop”?', 'Bywoord van tyd', ['Bywoord van plek', 'Bywoord van wyse', 'Werkwoord'], 'Gister antwoord op wanneer?'),
    k(1, 'Watter soort bywoord is “buite” in “Die hond slaap buite”?', 'Bywoord van plek', ['Bywoord van tyd', 'Bywoord van wyse', 'Lidwoord'], 'Buite antwoord op waar?'),
    k(1, 'Watter soort bywoord is “stadig” in “Sy loop stadig”?', 'Bywoord van wyse', ['Bywoord van tyd', 'Bywoord van plek', 'Selfstandige naamwoord'], 'Stadig antwoord op hoe?'),
    k(1, 'Watter vraag beantwoord ’n bywoord van tyd?', 'Wanneer?', ['Waarheen?', 'Waarom?', 'Hoeveel?'], 'Bywoorde van tyd: gister, nou, môre.'),
    k(2, 'Watter soort bywoord is “môre” in “Hy kom môre”?', 'Bywoord van tyd', ['Bywoord van plek', 'Bywoord van wyse', 'Selfstandige naamwoord'], 'Môre sê wanneer hy kom.'),
    k(2, 'Watter soort bywoord is “mooi” in “Pieter sing mooi”?', 'Bywoord van wyse', ['Bywoord van tyd', 'Bywoord van plek', 'Byvoeglike naamwoord'], 'Mooi sê hoe Pieter sing.'),
    k(2, 'Watter soort bywoord is “hier” in “Ons woon hier”?', 'Bywoord van plek', ['Bywoord van tyd', 'Bywoord van wyse', 'Lidwoord'], 'Hier sê waar ons woon.'),
    k(2, 'Watter vraag beantwoord ’n bywoord van plek?', 'Waar?', ['Wanneer?', 'Hoe?', 'Wie?'], 'Bywoorde van plek: hier, daar, tuis.'),
    k(2, 'Watter vraag beantwoord ’n bywoord van wyse?', 'Hoe?', ['Waar?', 'Wanneer?', 'Wie?'], 'Bywoorde van wyse: lekker, vinnig, stadig.'),
    k(2, 'Watter soort bywoord is “vinnig” in “Anna eet vinnig”?', 'Bywoord van wyse', ['Bywoord van tyd', 'Bywoord van plek', 'Werkwoord'], 'Dit sê hoe Anna eet.'),
    k(3, 'Watter soort bywoord is “nou” in “Ek is nou klaar”?', 'Bywoord van tyd', ['Bywoord van plek', 'Bywoord van wyse', 'Telwoord'], 'Nou sê wanneer ek klaar is.'),
    k(3, 'Watter woord antwoord op “Hoe het sy gesing?”', 'mooi', ['gister', 'hier', 'môre'], 'Mooi is ’n bywoord van wyse.'),
    k(3, 'Watter soort bywoord is “tuis” in “Ons bly tuis”?', 'Bywoord van plek', ['Bywoord van tyd', 'Bywoord van wyse', 'Voorsetsel'], 'Tuis sê waar ons bly.'),
    k(3, 'Watter soort bywoord is “altyd”?', 'Bywoord van tyd', ['Bywoord van plek', 'Bywoord van wyse', 'Byvoeglike naamwoord'], 'Altyd sê wanneer of hoe dikwels.'),
    k(3, 'Watter soort bywoord is “lekker” in “Sy het gister lekker by my geëet”?', 'Bywoord van wyse', ['Bywoord van tyd', 'Bywoord van plek', 'Byvoeglike naamwoord'], 'Lekker sê hoe sy geëet het.'),
    k(3, 'Watter woord is die bywoord van tyd in “Sy het gister lekker by my geëet”?', 'gister', ['lekker', 'geëet', 'het'], 'Gister sê wanneer.'),
    k(4, 'Watter sin is korrek?', 'Môre sal ons swem.', ['Môre ons sal swem.', 'Môre swem sal ons.', 'Sal môre ons swem.'], 'Begin die sin met ’n bywoord, kom die werkwoord (sal) tweede.'),
    k(4, 'Watter sin het die bywoorde in die gewone volgorde (tyd, wyse, plek)?', 'Ons het gister lekker hier gespeel.', ['Ons het hier lekker gister gespeel.', 'Ons het lekker hier gister gespeel.', 'Ons het hier gister lekker gespeel.'], 'Die gewone volgorde is tyd, wyse, plek.'),
    k(4, 'Lees: “Eers loop Thabo stadig, maar later gaan hy baie vinniger.” Watter woorde is bywoorde van tyd?', 'eers en later', ['stadig en vinniger', 'Thabo en hy', 'loop en gaan'], 'Eers en later sê wanneer.'),
    k(4, 'Lees: “Die ouers juig hard.” Watter soort bywoord is “hard”?', 'Wyse', ['Tyd', 'Plek', 'Dit is nie ’n bywoord nie'], 'Hard sê hoe die ouers juig.'),
    k(4, 'Wat is die verskil tussen “die stadige slak” en “die slak loop stadig”?', 'Stadige is ’n byvoeglike naamwoord; stadig is ’n bywoord', ['In albei sinne is stadig ’n byvoeglike naamwoord wat die slak beskryf', 'In albei sinne is stadig ’n bywoord wat die werkwoord beskryf', 'In die eerste is dit ’n werkwoord; in die tweede ’n lidwoord'], 'Stadige beskryf die slak; stadig sê hoe hy loop.'),
    k(5, 'Hoeveel bywoorde is daar in “Gister het ek hier lekker geslaap”?', '3', ['2', '4', '1'], 'Gister (tyd), hier (plek), lekker (wyse).'),
    k(5, 'Skryf die sin met “Môre” voor: “Ons gaan môre Kaapstad toe.”', 'Môre gaan ons Kaapstad toe.', ['Môre ons gaan Kaapstad toe.', 'Môre gaan Kaapstad ons toe.', 'Ons môre gaan Kaapstad toe.'], 'Die werkwoord moet tweede kom.'),
    k(5, 'In watter sin is “vinnig” ’n bywoord?', 'Die kar ry vinnig.', ['Die kar is vinnig.', 'Die vinnige kar ry weg.', 'Dit is ’n vinnige kar.'], 'Net in die eerste sê vinnig hoe die kar ry; in die ander beskryf dit die kar.'),
  ],
};

export const UNITS_AFRIKAANS1: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8, U9, U10];
