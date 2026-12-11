// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 1–3), units 21+: fonika vir 6–8-jariges.
// klanke saamvloei, woordfamilies, dubbelklanke, klanke met twee vokale, tweeklanke, beginklanke,
// spr-/str-/skr-, eindklanke, slot-t of -d, kappie en deelteken, lettergrepe verdeel.
// Language course: lessons and questions are in Afrikaans ONLY (the same text sits in the `af` and `en` fields);
// only the unit titles and blurbs are bilingual.
import { B, type Ask, type Page, type Unit, type Diagram } from './kit';

type W3 = [string, string, string];

/** one question (Afrikaans only): hardness, question, right answer, three wrong answers, why, picture */
const k = (hard: Ask['hard'], q: string, a: string, w: W3, why: string, pic?: string): Ask => ({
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

// ───────────────────────── Eenheid 1: klanke saamvloei ─────────────────────────

const STONES = `
<rect x="0" y="0" width="400" height="300" fill="#e8f6ff"/>
<path d="M0 235 q50 -20 100 0 t100 0 t100 0 t100 0 V300 H0Z" fill="#bfe3f7" stroke="${S}" stroke-width="2"/>
<ellipse cx="70" cy="205" rx="48" ry="30" fill="#ffd9d9" stroke="${S}" stroke-width="2"/>
<ellipse cx="200" cy="205" rx="48" ry="30" fill="#d9ecff" stroke="${S}" stroke-width="2"/>
<ellipse cx="330" cy="205" rx="48" ry="30" fill="#dff5d4" stroke="${S}" stroke-width="2"/>
<path d="M80 150 q60 -70 110 0M210 150 q60 -70 110 0" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="6 6"/>
<circle cx="70" cy="95" r="14" fill="#ff8f8f" stroke="${S}" stroke-width="2"/>
<circle cx="200" cy="95" r="14" fill="#6aaef5" stroke="${S}" stroke-width="2"/>
<circle cx="330" cy="95" r="14" fill="#7fcf63" stroke="${S}" stroke-width="2"/>`;

const U1: Unit = {
  id: 'afrikaans-g-saamvloei',
  title: B('k-a-t: klanke plak', 'k-a-t: blending sounds'),
  blurb: B('Spring op die klanke en plak hulle aanmekaar tot een woord.', 'Hop on the sounds and glue them into one word.'),
  pic: 'cat-face',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Blending, segmenting and substituting sounds' }, { grade: 1, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Beginning and ending sounds; onset and rime' }, { grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Building three-letter words' }],
  pages: [
    pg('Klanke maak woorde', 'Hoor die klanke: k, a, t. Plak hulle aanmekaar. Nou hoor jy: kat!', { pic: 'cat-face', fun: 'Jou mond maak die klanke een vir een.' }),
    pg('Spring op die klanke', 'Spring van klank tot klank. Plak hulle vinnig aanmekaar. Dan is dit een woord.', {
      diagram: {
        svg: STONES,
        parts: [
          part('k', 70, 205, 'k', 'Die eerste klank. Sê: k.'),
          part('a', 200, 205, 'a', 'Die middelste klank. Sê: a.'),
          part('t', 330, 205, 't', 'Die laaste klank. Sê: t. Plak alles aanmekaar: kat!'),
        ],
      },
    }),
    pg('Ruil die eerste klank', 'Kat. Ruil die k vir m. Nou is dit mat! Net een klank verander. Dit is \'n nuwe woord.', { pic: 'sparkles' }),
  ],
  asks: [
    k(1, 'Plak die klanke: k – a – t.', 'kat', ['kot', 'mat', 'tak'], 'k, a, t maak kat.', 'cat-face'),
    k(1, 'Plak die klanke: s – o – p.', 'sop', ['sap', 'pos', 'kop'], 's, o, p maak sop.', 'bowl-with-spoon'),
    k(1, 'Plak die klanke: m – a – n.', 'man', ['mon', 'nam', 'mat'], 'm, a, n maak man.', 'man'),
    k(1, 'Plak die klanke: b – o – m.', 'bom', ['bam', 'mob', 'bok'], 'b, o, m maak bom.'),
    k(2, 'Hoeveel klanke hoor jy in kat?', 'drie', ['twee', 'vier', 'een'], 'k, a en t is drie klanke.', 'cat-face'),
    k(2, 'Wat is die eerste klank van mat?', 'm', ['a', 't', 'k'], 'Mat begin met m.'),
    k(2, 'Wat is die laaste klank van kop?', 'p', ['k', 'o', 's'], 'Kop eindig met p.'),
    k(2, 'Wat is die middelste klank van bok?', 'o', ['b', 'k', 'a'], 'In bok is o in die middel.'),
    k(2, 'Plak: l – a – m. Watter dier is dit?', 'lam', ['mal', 'mol', 'lap'], 'l, a, m maak lam.', 'ewe'),
    k(3, 'Ruil die k in kat vir m. Watter woord kry jy?', 'mat', ['mot', 'kot', 'tam'], 'm, a, t maak mat.'),
    k(3, 'Ruil die k in kop vir s. Watter woord kry jy?', 'sop', ['sok', 'kos', 'pos'], 's, o, p maak sop.'),
    k(3, 'Ruil die t in tak vir s. Watter woord kry jy?', 'sak', ['sat', 'tas', 'kas'], 's, a, k maak sak.'),
    k(3, 'Watter woord begin met dieselfde klank as mat?', 'mol', ['kat', 'lot', 'bom'], 'Mat en mol begin albei met m.'),
    k(3, 'Watter woord eindig met dieselfde klank as kat?', 'pot', ['kom', 'sap', 'bal'], 'Kat en pot eindig albei met t.'),
    k(4, 'Begin by kat. Maak die k \'n m. Maak die t \'n n. Watter woord kry jy?', 'man', ['kan', 'mat', 'nat'], 'kat word mat, mat word man.'),
    k(4, 'Watter woord het vier klanke?', 'stok', ['mat', 'kop', 'lam'], 's, t, o, k is vier klanke.'),
    k(4, 'Watter twee woorde begin met dieselfde klank?', 'kat en kop', ['kat en mat', 'sop en kop', 'bom en man'], 'Kat en kop begin albei met k.'),
    k(5, 'Kat word pan. Hoeveel klanke het verander?', 'twee', ['een', 'drie', 'nul'], 'Die k word p en die t word n. Die a bly dieselfde.'),
  ],
};

// ───────────────────────── Eenheid 2: woordfamilies ─────────────────────────

const TREE = `
<rect x="0" y="0" width="400" height="300" fill="#eef9ff"/>
<rect x="175" y="170" width="50" height="100" rx="8" fill="#c98f5a" stroke="${S}" stroke-width="2"/>
<ellipse cx="200" cy="105" rx="165" ry="85" fill="#cdeebd" stroke="${S}" stroke-width="2"/>
<circle cx="105" cy="115" r="22" fill="#ffd9d9" stroke="${S}" stroke-width="2"/>
<circle cx="185" cy="65" r="22" fill="#d9ecff" stroke="${S}" stroke-width="2"/>
<circle cx="265" cy="95" r="22" fill="#fff1b8" stroke="${S}" stroke-width="2"/>
<circle cx="300" cy="150" r="22" fill="#e6d9ff" stroke="${S}" stroke-width="2"/>
<rect x="165" y="210" width="70" height="40" rx="10" fill="#fff6dc" stroke="${S}" stroke-width="2"/>
<rect x="20" y="268" width="360" height="12" rx="6" fill="#9ed17f" stroke="${S}" stroke-width="2"/>`;

const U2: Unit = {
  id: 'afrikaans-g-woordfamilies',
  title: B('Woordfamilies', 'Word families'),
  blurb: B('Woorde wat dieselfde einde het, is familie en hulle rym.', 'Words with the same ending are a family, and they rhyme.'),
  pic: 'family',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Word families (-at, -ek, -op, -ut ...)' }, { grade: 2, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Rhyming words and word families' }],
  pages: [
    pg('Kat, mat en vat', 'Kat, mat en vat is \'n woordfamilie. Hulle eindig almal op at. Hulle rym.', { pic: 'cat-face', fun: 'Rym beteken die einde klink dieselfde.' }),
    pg('Die ak-boom', 'Hierdie boom is die ak-familie. Sit \'n nuwe letter voor ak. Dan kry jy sak, tak, bak en rak.', {
      diagram: {
        svg: TREE,
        parts: [
          part('ak', 200, 230, 'ak', 'Die einde van die familie. Almal eindig op ak.'),
          part('s', 105, 115, 's + ak', 'sak'),
          part('t', 185, 65, 't + ak', 'tak'),
          part('b', 265, 95, 'b + ak', 'bak'),
          part('r', 300, 150, 'r + ak', 'rak'),
        ],
      },
    }),
    pg('Die ok-familie', 'Bok, rok en sok is die ok-familie. Verander net die eerste letter. Dan kry jy \'n nuwe woord.', { pic: 'socks' }),
  ],
  asks: [
    k(1, 'Watter woord rym met kat?', 'mat', ['sak', 'kop', 'bok'], 'Kat en mat eindig albei op at.', 'cat-face'),
    k(1, 'Watter woord eindig op ak?', 'tak', ['tok', 'tik', 'tek'], 'Tak eindig op ak.'),
    k(1, 'Watter woord rym met bok?', 'rok', ['rak', 'bak', 'bos'], 'Bok en rok eindig albei op ok.'),
    k(1, 'Watter woord rym met sop?', 'kop', ['kos', 'sap', 'kap'], 'Sop en kop eindig albei op op.'),
    k(2, 'Maak \'n woord: s + ak.', 'sak', ['sok', 'sik', 'kas'], 's en ak maak sak.'),
    k(2, 'Maak \'n woord: k + op.', 'kop', ['kap', 'kip', 'pok'], 'k en op maak kop.'),
    k(2, 'Watter woord is NIE in die ak-familie nie?', 'bok', ['sak', 'tak', 'bak'], 'Bok eindig op ok.'),
    k(2, 'Watter woord is NIE in die op-familie nie?', 'pot', ['kop', 'sop', 'pop'], 'Pot eindig op ot.'),
    k(2, 'In watter familie is vis?', 'is', ['ik', 'os', 'ig'], 'Vis eindig op is.', 'fish'),
    k(3, 'Rym: kat, mat, ___', 'vat', ['vak', 'vit', 'kot'], 'Vat eindig ook op at.'),
    k(3, 'Watter twee woorde rym?', 'wit en sit', ['wit en wat', 'sit en sak', 'bok en bek'], 'Wit en sit eindig albei op it.'),
    k(3, 'Watter woord pas by die ek-familie: bek, rek, ___?', 'dek', ['dak', 'dik', 'dok'], 'Dek eindig ook op ek.'),
    k(3, 'Watter woord pas by die in-familie: vin, sin, ___?', 'pin', ['pan', 'pen', 'pon'], 'Pin eindig ook op in.'),
    k(3, 'Tak, sak en bak. Watter familie is dit?', 'ak', ['ek', 'ok', 'at'], 'Hulle eindig almal op ak.'),
    k(4, 'Ek begin met d en ek is in die ak-familie. Wat is ek?', 'dak', ['dok', 'dik', 'dek'], 'd en ak maak dak.', 'house'),
    k(4, 'Watter woord is nie in die familie nie: dop, kop, sop, sak?', 'sak', ['dop', 'kop', 'sop'], 'Dop, kop en sop eindig op op.'),
    k(4, 'Kat, mat, vat en sak. Hoeveel is in die at-familie?', 'drie', ['twee', 'vier', 'een'], 'Kat, mat en vat. Sak is anders.'),
    k(5, 'Ek is in die ok-familie en jy trek my aan jou voet.', 'sok', ['bok', 'rok', 'hoed'], 'Net sok is \'n ok-woord vir jou voet.', 'socks'),
  ],
};

// ───────────────────────── Eenheid 3: dubbelklanke ─────────────────────────

const U3: Unit = {
  id: 'afrikaans-g-dubbelklanke',
  title: B('Dubbelklanke: aa, ee, oo, uu', 'Long double vowels: aa, ee, oo, uu'),
  blurb: B('Twee dieselfde letters maak een lang klank.', 'Two of the same letter make one long sound.'),
  pic: 'cheese-wedge',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Dubbelklanke aa, ee, oo, uu' }, { grade: 2, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Revision of dubbelklanke' }],
  pages: [
    pg('Twee dieselfde letters', 'Twee dieselfde letters maak een lang klank. Dit is dubbelklanke: aa, ee, oo en uu.', { pic: 'cheese-wedge', fun: 'Kaas het twee a\'s, maar jy hoor een lang klank.' }),
    pg('Vier woorde', 'Kaas het aa. Beer het ee. Loop het oo. Vuur het uu. Sê hulle hardop!', { pic: 'bear', fun: 'Beer het ee en vuur het uu.' }),
    pg('Kort en lank', 'Man is kort. Maan is lank. Bom is kort. Boom is lank. Een letter meer maak die klank lank.', { pic: 'full-moon' }),
  ],
  asks: [
    k(1, 'Watter woord het aa?', 'haas', ['hond', 'huis', 'hemp'], 'Haas het twee a\'s.', 'rabbit-face'),
    k(1, 'Watter woord het ee?', 'beer', ['bok', 'bus', 'bom'], 'Beer het twee e\'s.', 'bear'),
    k(1, 'Watter woord het oo?', 'boom', ['bom', 'bal', 'bed'], 'Boom het twee o\'s.', 'deciduous-tree'),
    k(1, 'Watter woord het uu?', 'vuur', ['vis', 'vat', 'vet'], 'Vuur het twee u\'s.', 'fire'),
    k(2, 'Watter letters is dubbelklanke?', 'aa, ee, oo, uu', ['ie, oe, ou, ui', 'ba, be, bo, bu', 'ie, ou, ui, eu'], 'Dubbelklanke is twee dieselfde letters.'),
    k(2, 'Maan of man: watter woord het \'n dubbelklank?', 'maan', ['man', 'mat', 'mal'], 'Maan het aa.', 'full-moon'),
    k(2, 'Watter woord pas by die prentjie?', 'vuur', ['muur', 'vier', 'vrou'], 'Vuur het uu.', 'fire'),
    k(2, 'Watter woord pas by die prentjie?', 'kaas', ['kas', 'kos', 'kis'], 'Kaas het aa.', 'cheese-wedge'),
    k(2, 'Watter woord pas by die prentjie?', 'beer', ['ber', 'bor', 'bur'], 'Beer het ee.', 'bear'),
    k(3, 'Hoeveel klanke het maan?', 'drie', ['twee', 'vier', 'vyf'], 'm, aa en n is drie klanke.', 'full-moon'),
    k(3, 'Ek sê ooo lank. Watter woord is dit?', 'boom', ['bom', 'bok', 'bos'], 'Boom het oo.'),
    k(3, 'Maak man lank. Watter woord kry jy?', 'maan', ['men', 'min', 'mun'], 'Man word maan.'),
    k(3, 'Maak pen lank. Watter woord kry jy?', 'peen', ['paan', 'poen', 'puun'], 'Pen word peen.', 'carrot'),
    k(3, 'Watter woord rym met hoop?', 'koop', ['kop', 'kap', 'hop'], 'Hoop en koop het albei oo.'),
    k(4, 'Watter woord het GEEN dubbelklank nie?', 'kom', ['boom', 'beer', 'vuur'], 'Kom het net een o.'),
    k(4, 'Hoeveel het \'n dubbelklank: maan, kat, boom, vuur, sak?', 'drie', ['twee', 'vier', 'een'], 'Maan, boom en vuur.'),
    k(4, 'Watter twee woorde het albei \'n dubbelklank?', 'baas en haas', ['man en kat', 'bom en kom', 'pen en hen'], 'Baas en haas het albei aa.'),
    k(5, 'Ek is \'n dier met lang ore en ek het aa in my naam.', 'haas', ['beer', 'muis', 'hond'], 'Net haas het aa en lang ore.', 'rabbit-face'),
  ],
};

// ───────────────────────── Eenheid 4: klanke met twee vokale ─────────────────────────

const U4: Unit = {
  id: 'afrikaans-g-twee-vokale',
  title: B('Klanke met twee vokale', 'Sounds with two different vowels'),
  blurb: B('ie, oe, ou, ui, eu, ei: twee verskillende letters, een klank.', 'ie, oe, ou, ui, eu, ei: two different letters, one sound.'),
  pic: 'ant',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: Sounds with two vowels (ie, oe, ou, ui, eu, ei)' }, { grade: 2, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Revision of two-vowel sounds' }],
  pages: [
    pg('Twee verskillende letters', 'Hier is twee verskillende vokale. Saam maak hulle een klank: ie, oe, ou, ui, eu en ei.', { pic: 'ant', fun: 'Die woord die het ook ie.' }),
    pg('ie, oe en ou', 'Mier het ie. Koek het oe. Kous het ou. Hoor die klank in elke woord.', { pic: 'cookie' }),
    pg('ui, eu en ei', 'Huis het ui. Seun het eu. Seil het ei. Dit is ook een klank elk.', { pic: 'house' }),
  ],
  asks: [
    k(1, 'Watter woord pas by die prentjie?', 'mier', ['mer', 'mor', 'muur'], 'Mier het ie.', 'ant'),
    k(1, 'Watter woord pas by die prentjie?', 'huis', ['hus', 'haas', 'hoes'], 'Huis het ui.', 'house'),
    k(1, 'Watter woord pas by die prentjie?', 'seun', ['sen', 'soen', 'sein'], 'Seun het eu.', 'boy'),
    k(1, 'Watter woord pas by die prentjie?', 'koek', ['kok', 'kuk', 'kiek'], 'Koek het oe.', 'cookie'),
    k(2, 'Watter twee letters in kous maak een klank?', 'ou', ['ko', 'us', 'ku'], 'Kous het ou.'),
    k(2, 'Watter woord het ie?', 'vier', ['vuur', 'vaar', 'voor'], 'Vier het ie.'),
    k(2, 'Watter woord het ui?', 'tuin', ['tien', 'toon', 'taal'], 'Tuin het ui.', 'sunflower'),
    k(2, 'Watter woord het ei?', 'klein', ['kool', 'klip', 'kleur'], 'Klein het ei.'),
    k(2, 'Watter woord het oe?', 'boek', ['boom', 'bok', 'bek'], 'Boek het oe.', 'open-book'),
    k(3, 'Hoeveel klanke het koek?', 'drie', ['twee', 'vier', 'vyf'], 'k, oe en k is drie klanke.', 'cookie'),
    k(3, 'Watter woord het ou?', 'koud', ['kind', 'kaal', 'kool'], 'Koud het ou.'),
    k(3, 'Watter woord rym met huis?', 'kruis', ['kous', 'kis', 'kies'], 'Huis en kruis het albei ui.'),
    k(3, 'Watter woord rym met mier?', 'vier', ['vuur', 'veer', 'voor'], 'Mier en vier het albei ie.'),
    k(3, 'Watter woord rym met boek?', 'koek', ['kook', 'kaak', 'kuk'], 'Boek en koek het albei oe.'),
    k(4, 'Watter woord het GEEN twee-vokaalklank nie?', 'bom', ['koud', 'seun', 'tuin'], 'Bom het net een o.'),
    k(4, 'Hoeveel het ei: klein, seil, mier, trein, boek?', 'drie', ['twee', 'vier', 'een'], 'Klein, seil en trein.'),
    k(4, 'Watter woord het \'n dubbelklank, nie ie, oe, ou, ui, eu of ei nie?', 'beer', ['mier', 'koek', 'huis'], 'Beer het ee: twee dieselfde letters.'),
    k(5, 'Hoeveel woorde in Die seun het koek het \'n twee-vokaalklank?', 'drie', ['twee', 'vier', 'een'], 'Die, seun en koek het elk een. Het het nie.'),
  ],
};

// ───────────────────────── Eenheid 5: tweeklanke ─────────────────────────

const U5: Unit = {
  id: 'afrikaans-g-tweeklanke',
  title: B('Tweeklanke: aai, ooi, oei, eeu', 'Three-letter sounds: aai, ooi, oei, eeu'),
  blurb: B('Drie letters, een lang klank: braai, rooi, roei, sneeu.', 'Three letters, one long sound: braai, rooi, roei, sneeu.'),
  pic: 'cut-of-meat',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Tweeklanke aai, ooi, oei, eeu' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Revision of tweeklanke' }],
  pages: [
    pg('Drie letters, een klank', 'Soms maak drie letters een klank. Dit is tweeklanke: aai, ooi, oei en eeu.', { pic: 'cut-of-meat', fun: 'Braai het aai.' }),
    pg('Vier woorde', 'Braai het aai. Rooi het ooi. Roei het oei. Sneeu het eeu. Sê hulle hardop.', { pic: 'snowflake' }),
    pg('Rym-families', 'Koei, roei en groei rym. Raai, waai en laai rym. Gooi en rooi rym ook.', { pic: 'cow-face' }),
  ],
  asks: [
    k(1, 'Watter woord pas by die prentjie?', 'braai', ['brei', 'baai', 'bruin'], 'Braai het aai.', 'cut-of-meat'),
    k(1, 'Watter woord pas by die prentjie?', 'sneeu', ['snee', 'sneu', 'snuw'], 'Sneeu het eeu.', 'snowflake'),
    k(1, 'Watter woord pas by die prentjie?', 'koei', ['koe', 'kooi', 'kui'], 'Koei het oei.', 'cow-face'),
    k(1, 'Watter woord pas by die kleur?', 'rooi', ['roei', 'rou', 'rie'], 'Rooi het ooi.', 'red-circle'),
    k(2, 'Watter woord het aai?', 'waai', ['wei', 'wa', 'wie'], 'Waai het aai.'),
    k(2, 'Watter woord het ooi?', 'gooi', ['goed', 'gou', 'gier'], 'Gooi het ooi.'),
    k(2, 'Watter woord het oei?', 'groei', ['gras', 'grys', 'groen'], 'Groei het oei.', 'seedling'),
    k(2, 'Watter woord het eeu?', 'leeu', ['lees', 'lui', 'lou'], 'Leeu het eeu.', 'lion'),
    k(2, 'Hoeveel letters maak een tweeklank?', 'drie', ['twee', 'vier', 'een'], 'Aai, ooi, oei en eeu is drie letters.'),
    k(3, 'Watter woord rym met raai?', 'laai', ['lei', 'leer', 'lui'], 'Raai en laai het albei aai.'),
    k(3, 'Watter woord rym met roei?', 'groei', ['groen', 'gooi', 'grys'], 'Roei en groei het albei oei.'),
    k(3, 'Watter woord rym met rooi?', 'gooi', ['goed', 'groen', 'gaai'], 'Rooi en gooi het albei ooi.'),
    k(3, 'Rym: laai, waai, ___', 'raai', ['rooi', 'roei', 'reis'], 'Raai het ook aai.'),
    k(3, 'Rym: koei, roei, ___', 'gloei', ['glas', 'glad', 'glip'], 'Gloei het ook oei.'),
    k(4, 'Watter woord het GEEN tweeklank nie?', 'boek', ['braai', 'rooi', 'sneeu'], 'Boek het oe: twee letters.'),
    k(4, 'Watter twee woorde rym?', 'gooi en rooi', ['gooi en groei', 'waai en rooi', 'roei en leeu'], 'Gooi en rooi het albei ooi.'),
    k(4, 'Hoeveel het \'n tweeklank: braai, kat, roei, sneeu, bos?', 'drie', ['twee', 'vier', 'een'], 'Braai, roei en sneeu.'),
    k(5, 'Ek is die koning van die diere. Hoe skryf jy my naam?', 'leeu', ['leew', 'lieu', 'lew'], 'Leeu het die tweeklank eeu.', 'lion'),
  ],
};

// ───────────────────────── Eenheid 6: beginklanke ─────────────────────────

const U6: Unit = {
  id: 'afrikaans-g-beginklanke',
  title: B('Beginklanke: bl, br, st, sl ...', 'Starting blends: bl, br, st, sl ...'),
  blurb: B('Twee letters aan die begin van \'n woord: blom, brood, ster.', 'Two letters at the start of a word: blom, brood, ster.'),
  pic: 'blossom',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Beginning sounds bl-, br-' }, { grade: 2, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Beginning sounds st-, sl-, pl-, kl-, pr-, kr- and others' }],
  pages: [
    pg('Twee letters begin', 'Party woorde begin met twee konsonante. Blom begin met bl. Brood begin met br. Ster begin met st.', { pic: 'blossom', fun: 'Die twee letters klink saam vinnig.' }),
    pg('Nog beginklanke', 'Slang het sl. Swem het sw. Gras het gr. Vlieg het vl. Trein het tr. Draak het dr.', { pic: 'snake' }),
    pg('ge, be en ver', 'Sommige woorde begin met ge, be of ver. Gespeel, begin en vergeet. Ons skryf ge, be en ver.', { pic: 'pencil' }),
  ],
  asks: [
    k(1, 'Brood begin met watter twee letters?', 'br', ['bl', 'dr', 'gr'], 'Brood begin met br.', 'bread'),
    k(1, 'Ster begin met watter twee letters?', 'st', ['sl', 'sp', 'sk'], 'Ster begin met st.', 'star'),
    k(1, 'Slang begin met watter twee letters?', 'sl', ['sn', 'st', 'sm'], 'Slang begin met sl.', 'snake'),
    k(1, 'Watter woord pas by die prentjie?', 'blom', ['bom', 'brom', 'klom'], 'Blom begin met bl.', 'blossom'),
    k(2, 'Watter woord pas by die prentjie?', 'trein', ['drein', 'krein', 'prein'], 'Trein begin met tr.', 'train'),
    k(2, 'Spin begin met watter twee letters?', 'sp', ['sk', 'st', 'sn'], 'Spin begin met sp.', 'spider'),
    k(2, 'Watter woord pas by die prentjie?', 'draak', ['traak', 'graak', 'fraak'], 'Draak begin met dr.', 'dragon'),
    k(2, 'Skaap begin met watter twee letters?', 'sk', ['sp', 'st', 'sl'], 'Skaap begin met sk.', 'ewe'),
    k(2, 'Vlieg begin met watter twee letters?', 'vl', ['fl', 'vr', 'bl'], 'Vlieg begin met vl.', 'fly'),
    k(3, 'Maak \'n woord: pl + ant.', 'plant', ['prant', 'blant', 'flant'], 'pl en ant maak plant.', 'potted-plant'),
    k(3, 'Watter twee letters begin die groen plant gras?', 'gr', ['gl', 'br', 'kr'], 'Gras begin met gr.', 'seedling'),
    k(3, 'Watter woord begin met sw?', 'swem', ['slem', 'stem', 'spem'], 'Swem begin met sw.'),
    k(3, 'Watter woord begin met kw?', 'kwas', ['klas', 'kras', 'kas'], 'Kwas begin met kw.', 'paintbrush'),
    k(3, 'Ek hoor gi-speel. Hoe skryf ons dit?', 'gespeel', ['gispeel', 'gaspeel', 'gospeel'], 'Ons skryf ge, al hoor ons gi.'),
    k(4, 'Ek hoor bi-gin. Hoe skryf ons dit?', 'begin', ['bigin', 'bagin', 'bogin'], 'Ons skryf be, al hoor ons bi.'),
    k(4, 'Ek hoor fer-geet. Hoe skryf ons dit?', 'vergeet', ['fergeet', 'ferget', 'vergeit'], 'Ons skryf ver.'),
    k(4, 'Watter woord begin NIE met twee konsonante nie?', 'kat', ['blom', 'ster', 'slang'], 'Kat begin net met k.'),
    k(5, 'Dit is die kleur van die lug en dit begin met bl.', 'blou', ['bruin', 'groen', 'geel'], 'Blou begin met bl en die lug is blou.'),
  ],
};

// ───────────────────────── Eenheid 7: spr-, str-, skr- ─────────────────────────

const U7: Unit = {
  id: 'afrikaans-g-spr-str-skr',
  title: B('spr, str en skr', 'spr, str and skr'),
  blurb: B('Drie letters aan die begin: spring, straat, skryf.', 'Three letters at the start: spring, straat, skryf.'),
  pic: 'beach-with-umbrella',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Three-letter beginnings spr-, str-, skr-' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Beginning sounds spr-, str-, skr-' }],
  pages: [
    pg('spr', 'Spring begin met spr. Spreek begin met spr. Sproet ook. Hoor die drie klanke.', { pic: 'person-running', fun: 'Sprinkaan begin ook met spr.' }),
    pg('str', 'Straat begin met str. Strand begin met str. Strik en straf ook.', { pic: 'beach-with-umbrella' }),
    pg('skr', 'Skryf begin met skr. Skrik begin met skr. Skrop begin ook met skr.', { pic: 'pencil' }),
  ],
  asks: [
    k(1, 'Watter woord pas by die prentjie?', 'strand', ['strik', 'straat', 'strook'], 'Strand begin met str.', 'beach-with-umbrella'),
    k(1, 'Watter woord pas by die prentjie?', 'skryf', ['skrik', 'skrop', 'spring'], 'Skryf begin met skr.', 'pencil'),
    k(1, 'Spring begin met watter drie letters?', 'spr', ['str', 'skr', 'sk'], 'Spring begin met spr.'),
    k(1, 'Straat begin met watter drie letters?', 'str', ['spr', 'skr', 'sl'], 'Straat begin met str.'),
    k(2, 'Watter woord begin met skr?', 'skrop', ['spring', 'strand', 'spoor'], 'Skrop begin met skr.'),
    k(2, 'Watter woord begin met spr?', 'spreek', ['skryf', 'straat', 'skrik'], 'Spreek begin met spr.'),
    k(2, 'Watter woord begin met str?', 'straf', ['sprong', 'skroom', 'skrop'], 'Straf begin met str.'),
    k(2, 'Watter woord pas by die prentjie?', 'strik', ['skrik', 'sprik', 'strok'], 'Strik begin met str.', 'ribbon'),
    k(2, 'Die spook gee my \'n groot ___.', 'skrik', ['strik', 'straf', 'sproet'], 'Skrik begin met skr.', 'ghost'),
    k(3, 'Ek ___ oor die sloot.', 'spring', ['skryf', 'spreek', 'straf'], 'Spring begin met spr.'),
    k(3, 'Die busse ry in die ___.', 'straat', ['strik', 'skroom', 'spreek'], 'Straat begin met str.', 'bus'),
    k(3, 'Die onderwyser sal jou ___ as jy stout is.', 'straf', ['skryf', 'spring', 'skrop'], 'Straf begin met str.'),
    k(3, 'Ma sê ons moet die vloer ___.', 'skrop', ['skrik', 'spreek', 'strik'], 'Skrop begin met skr.'),
    k(3, 'Mag ek met die baas ___?', 'spreek', ['skryf', 'straf', 'spring'], 'Spreek begin met spr.'),
    k(4, 'Hoeveel letters is daar in die beginklank van sproet?', 'drie', ['twee', 'vier', 'een'], 'spr is drie letters.'),
    k(4, 'Watter woord begin NIE met drie konsonante nie?', 'ster', ['straat', 'spreek', 'skryf'], 'Ster begin met st: twee letters.', 'star'),
    k(4, 'Watter woord begin met str en eindig op d?', 'strand', ['straat', 'strik', 'straf'], 'Strand eindig op d.'),
    k(5, 'Dit is wat jy kry as iets jou bang maak. Dit begin met skr.', 'skrik', ['strik', 'straf', 'skrop'], 'Skrik begin met skr.'),
  ],
};

// ───────────────────────── Eenheid 8: eindklanke ─────────────────────────

const U8: Unit = {
  id: 'afrikaans-g-eindklanke',
  title: B('Eindklanke', 'Word endings'),
  blurb: B('Hoe eindig kers, warm, ketel en drink?', 'How do kers, warm, ketel and drink end?'),
  pic: 'teapot',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: End combinations -rs, -lg, -ng, -rm, -lm, -el, -er, -mp, -nk' }, { grade: 3, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Endings -er, -el, -lm, -ng, -nk' }],
  pages: [
    pg('Twee letters aan die einde', 'Kers eindig op rs. Warm eindig op rm. Berg eindig op rg. Vurk eindig op rk. Kalm eindig op lm.', { pic: 'candle', fun: 'Kers is ook \'n kers van \'n verjaarsdagkoek.' }),
    pg('el en er', 'Ketel eindig op el. Beker eindig op er. Hoor die einde van die woord.', { pic: 'teapot' }),
    pg('mp, nk en ng', 'Stamp eindig op mp. Drink eindig op nk. Kring eindig op ng. Let op: g en k staan nie saam nie.', { pic: 'hot-beverage' }),
  ],
  asks: [
    k(1, 'Watter woord pas by die prentjie?', 'kers', ['kerm', 'kerg', 'kerk'], 'Kers eindig op rs.', 'candle'),
    k(1, 'Watter woord pas by die prentjie?', 'berg', ['bers', 'berm', 'berk'], 'Berg eindig op rg.', 'mountain'),
    k(1, 'Watter woord pas by die prentjie?', 'vurk', ['vurg', 'vurm', 'vurs'], 'Vurk eindig op rk.', 'fork-and-knife'),
    k(1, 'Watter woord pas by die prentjie?', 'ketel', ['ketil', 'ketal', 'ketul'], 'Ketel eindig op el.', 'teapot'),
    k(2, 'Watter woord eindig op rm?', 'warm', ['kalm', 'berg', 'kers'], 'Warm eindig op rm.', 'hot-face'),
    k(2, 'Watter woord eindig op lm?', 'kalm', ['warm', 'volg', 'dalk'], 'Kalm eindig op lm.'),
    k(2, 'Watter woord eindig op mp?', 'stamp', ['drink', 'kring', 'kers'], 'Stamp eindig op mp.'),
    k(2, 'Watter woord eindig op nk?', 'drink', ['stamp', 'kring', 'vurk'], 'Drink eindig op nk.'),
    k(2, 'Watter woord eindig op ng?', 'kring', ['drink', 'stamp', 'berg'], 'Kring eindig op ng.'),
    k(3, 'Hoe eindig beker?', 'er', ['el', 'ar', 'ur'], 'Beker eindig op er.', 'hot-beverage'),
    k(3, 'Hoe eindig ketel?', 'el', ['er', 'al', 'il'], 'Ketel eindig op el.'),
    k(3, 'Watter woord eindig op lk?', 'dalk', ['volg', 'kalm', 'warm'], 'Dalk eindig op lk.'),
    k(3, 'Watter woord eindig op lg?', 'volg', ['dalk', 'berg', 'vurk'], 'Volg eindig op lg.'),
    k(3, 'Watter woord is reg gespel?', 'drink', ['drikg', 'drinkg', 'drigk'], 'g en k staan nie saam nie.'),
    k(4, 'Watter twee woorde eindig op dieselfde twee letters?', 'stamp en lamp', ['kers en berg', 'stamp en drink', 'ketel en beker'], 'Stamp en lamp eindig albei op mp.'),
    k(4, 'Ek hoor drin-k. Watter letters staan aan die einde?', 'nk', ['ng', 'gk', 'kn'], 'Drink eindig op nk.'),
    k(4, 'Watter woord is verkeerd gespel?', 'blingk', ['blink', 'drink', 'sing'], 'g en k staan nie saam nie: blink.'),
    k(5, 'Ek kook water in die kombuis. My naam eindig op el.', 'ketel', ['beker', 'vurk', 'kers'], 'Ketel eindig op el en kook water.', 'teapot'),
  ],
};

// ───────────────────────── Eenheid 9: slot -t of -d ─────────────────────────

const U9: Unit = {
  id: 'afrikaans-g-slot-t-d',
  title: B('Skryf t of d aan die einde', 'Writing t or d at the end'),
  blurb: B('Jy hoor t, maar die woord eindig soms op d.', 'You hear t, but the word sometimes ends in d.'),
  pic: 'bread',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: d sounding like t (brood)' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Final -t and -d' }],
  pages: [
    pg('Hoor t, skryf d', 'Hond klink soos hont. Brood klink soos broot. Tog skryf ons d.', { pic: 'dog-face', fun: 'Baie woorde klink soos t, maar het d.' }),
    pg('Een en baie', 'Een hond, baie honde. Een bord, baie borde. Jy hoor die d in die baie-woord. Dan skryf jy d.', { pic: 'fork-and-knife-with-plate' }),
    pg('Regte t-woorde', 'Kat, pot en maat eindig op t. Een kat, baie katte. Jy hoor die t.', { pic: 'cat-face' }),
  ],
  asks: [
    k(1, 'Hoe skryf ons dit?', 'hond', ['hont', 'honk', 'hunt'], 'Een hond, baie honde: d.', 'dog-face'),
    k(1, 'Hoe skryf ons dit?', 'hand', ['hant', 'hanl', 'hamd'], 'Een hand, baie hande: d.', 'raised-hand'),
    k(1, 'Hoe skryf ons dit?', 'bord', ['bort', 'bora', 'bork'], 'Een bord, baie borde: d.', 'fork-and-knife-with-plate'),
    k(1, 'Hoe skryf ons dit?', 'brood', ['broot', 'brot', 'broet'], 'Brood eindig op d.', 'bread'),
    k(2, 'Watter woord eindig op d?', 'geld', ['kat', 'pot', 'maat'], 'Geld eindig op d.', 'money-bag'),
    k(2, 'Watter woord eindig op t?', 'pot', ['hond', 'hand', 'bord'], 'Pot eindig op t.'),
    k(2, 'Watter woord eindig op t?', 'kat', ['brood', 'bord', 'hand'], 'Kat eindig op t.', 'cat-face'),
    k(2, 'Watter woord pas by die prentjie?', 'ruit', ['ruid', 'ruud', 'ruik'], 'Ruit eindig op t.', 'window'),
    k(2, 'Hoe skryf ons dit?', 'geld', ['gelt', 'geli', 'gelk'], 'Geld eindig op d.', 'money-bag'),
    k(3, 'Een bord, twee borde. Hoe skryf ons bord?', 'bord', ['bort', 'bard', 'burd'], 'Jy hoor die d in borde.'),
    k(3, 'Een woord, baie woorde. Hoe skryf ons woord?', 'woord', ['woort', 'woor', 'wort'], 'Jy hoor die d in woorde.'),
    k(3, 'Een kat, baie katte. Hoe skryf ons kat?', 'kat', ['kad', 'kar', 'kap'], 'Jy hoor die t in katte.', 'cat-face'),
    k(3, 'Een pot, baie potte. Hoe skryf ons pot?', 'pot', ['pod', 'poot', 'port'], 'Jy hoor die t in potte.'),
    k(3, 'Een maat, baie maats. Hoe skryf ons maat?', 'maat', ['maad', 'mat', 'maatt'], 'Jy hoor die t in maats.'),
    k(4, 'Watter twee woorde eindig op d?', 'hond en bord', ['hond en kat', 'bord en pot', 'ruit en maat'], 'Hond en bord eindig albei op d.'),
    k(4, 'Hoeveel eindig op d: hond, kat, geld, pot, hand?', 'drie', ['twee', 'vier', 'een'], 'Hond, geld en hand.'),
    k(4, 'Watter paar is reg gespel?', 'bord en woord', ['bort en woort', 'bord en woort', 'bort en woord'], 'Albei eindig op d.'),
    k(5, 'Jy eet my met botter en dit eindig op d. Wat is dit?', 'brood', ['kaas', 'pap', 'vleis'], 'Net brood eindig op d.', 'bread'),
  ],
};

// ───────────────────────── Eenheid 10: kappie en deelteken ─────────────────────────

const U10: Unit = {
  id: 'afrikaans-g-kappie-deelteken',
  title: B('Kappie en deelteken', 'The circumflex and the diaeresis'),
  blurb: B('ê, ô en ë: klein tekens wat \'n woord reg maak.', 'ê, ô and ë: little marks that make a word right.'),
  pic: 'cloud-with-rain',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: Kappiewoorde and deeltekenwoorde' }],
  pages: [
    pg('Die kappie', 'Die kappie lyk soos \'n klein hoedjie: ê en ô. Dit staan in sê, môre en pêrel.', { pic: 'sunrise', fun: 'Môre het \'n kappie op die o.' }),
    pg('Die deelteken', 'Die deelteken is twee kolletjies: ë. Dit staan in seël, hoë en reën.', { pic: 'cloud-with-rain' }),
    pg('Geen teken', 'Sommige woorde het geen teken nie. Ster, werf en dae het net gewone letters.', { pic: 'star' }),
  ],
  asks: [
    k(1, 'Hoe skryf ons dit? Ek ___ hallo.', 'sê', ['se', 'sé', 'së'], 'Sê het \'n kappie.', 'speaking-head'),
    k(1, 'Watter woord pas by die prentjie?', 'môre', ['more', 'möre', 'mòre'], 'Môre het \'n kappie op die o.', 'sunrise'),
    k(1, 'Watter woord pas by die prentjie?', 'reën', ['reen', 'rêen', 'rëen'], 'Reën het twee kolletjies op die tweede e.', 'cloud-with-rain'),
    k(1, 'Watter woord pas by die prentjie?', 'pêrel', ['perel', 'pérel', 'përel'], 'Pêrel het \'n kappie op die e.'),
    k(2, 'Watter teken is \'n kappie?', 'ê', ['ë', 'é', 'e'], 'Die kappie lyk soos \'n hoedjie.'),
    k(2, 'Watter teken is die deelteken?', 'ë', ['ê', 'é', 'ô'], 'Die deelteken is twee kolletjies.'),
    k(2, 'Watter woord het \'n kappie?', 'môre', ['reën', 'seël', 'hoë'], 'Môre het ô.'),
    k(2, 'Watter woord het \'n deelteken?', 'seël', ['sê', 'môre', 'pêrel'], 'Seël het ë.'),
    k(2, 'Watter woord het GEEN teken nie?', 'ster', ['sê', 'reën', 'pêrel'], 'Ster het geen teken nie.', 'star'),
    k(3, 'Die berge is ___.', 'hoë', ['hoe', 'hoê', 'höe'], 'Hoë het twee kolletjies.', 'mountain'),
    k(3, 'Plak \'n ___ op die brief.', 'seël', ['seel', 'sêel', 'sëel'], 'Seël het twee kolletjies.'),
    k(3, 'Die ___ maak die gras groen.', 'reën', ['reen', 'rêen', 'rëen'], 'Reën het ë.'),
    k(3, 'Ons gaan ___ swem.', 'môre', ['more', 'möre', 'mòre'], 'Môre het \'n kappie.'),
    k(3, 'Ek wil ___ wat ek dink.', 'sê', ['se', 'sé', 'së'], 'Sê het \'n kappie.'),
    k(4, 'Watter woord het \'n kappie op die o?', 'môre', ['pêrel', 'sê', 'reën'], 'Môre het ô.'),
    k(4, 'Watter woord is verkeerd gespel?', 'stêr', ['pêrel', 'reën', 'sê'], 'Ster het geen kappie nie.'),
    k(4, 'Hoeveel het \'n teken: môre, ster, reën, dae, sê?', 'drie', ['twee', 'vier', 'een'], 'Môre, reën en sê.'),
    k(5, 'Ek is \'n sagte wit krale in \'n skulp. My naam het \'n kappie.', 'pêrel', ['seël', 'ster', 'dae'], 'Pêrel het \'n kappie.'),
  ],
};

// ───────────────────────── Eenheid 11: lettergrepe verdeel ─────────────────────────

const TILES = `
<rect x="0" y="0" width="400" height="300" fill="#fffaf0"/>
<path d="M45 95 q25 -40 50 0M150 95 q25 -40 50 0M270 95 q25 -40 50 0" fill="none" stroke="${S}" stroke-width="2"/>
<rect x="30" y="115" width="80" height="90" rx="12" fill="#ffd9d9" stroke="${S}" stroke-width="2"/>
<rect x="125" y="115" width="90" height="90" rx="12" fill="#d9ecff" stroke="${S}" stroke-width="2"/>
<rect x="230" y="115" width="140" height="90" rx="12" fill="#dff5d4" stroke="${S}" stroke-width="2"/>
<circle cx="70" cy="245" r="14" fill="#ff8f8f" stroke="${S}" stroke-width="2"/>
<circle cx="170" cy="245" r="14" fill="#6aaef5" stroke="${S}" stroke-width="2"/>
<circle cx="300" cy="245" r="14" fill="#7fcf63" stroke="${S}" stroke-width="2"/>`;

const U11: Unit = {
  id: 'afrikaans-g-lettergrepe',
  title: B('Lettergrepe verdeel', 'Splitting syllables'),
  blurb: B('Klap die woord in stukkies: o-li-fant.', 'Clap a word into pieces: o-li-fant.'),
  pic: 'elephant',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Dividing words into syllables' }, { grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: Open and closed syllables' }],
  pages: [
    pg('Klap die woord', 'Elke klap is een lettergreep. Hond het een klap. Tafel het twee. Olifant het drie.', { pic: 'elephant', fun: 'Elke lettergreep het ten minste een vokaal.' }),
    pg('Olifant: o-li-fant', 'Klap saam: o, li, fant. Dit is drie lettergrepe. Elke blokkie is een lettergreep.', {
      diagram: {
        svg: TILES,
        parts: [
          part('o', 70, 160, 'o', 'Die eerste lettergreep. Een klap.'),
          part('li', 170, 160, 'li', 'Die tweede lettergreep. Nog een klap.'),
          part('fant', 300, 160, 'fant', 'Die derde lettergreep. Die laaste klap.'),
        ],
      },
    }),
    pg('Katte en bome', 'Katte word kat-te. Hande word han-de. Bome word bo-me. Die lang o bly alleen: bo.', { pic: 'deciduous-tree' }),
  ],
  asks: [
    k(1, 'Hoeveel lettergrepe het piesang?', 'twee', ['een', 'drie', 'vier'], 'pie-sang is twee klappe.', 'banana'),
    k(1, 'Hoeveel lettergrepe het kat?', 'een', ['twee', 'drie', 'vier'], 'Kat is een klap.', 'cat-face'),
    k(1, 'Hoeveel lettergrepe het olifant?', 'drie', ['twee', 'vier', 'een'], 'o-li-fant is drie klappe.', 'elephant'),
    k(1, 'Watter woord het een lettergreep?', 'hond', ['tafel', 'motor', 'appel'], 'Hond is een klap.', 'dog-face'),
    k(2, 'Hoe word tafel verdeel?', 'ta-fel', ['taf-el', 't-afel', 'tafe-l'], 'ta-fel: twee klappe.'),
    k(2, 'Hoe word motor verdeel?', 'mo-tor', ['mot-or', 'm-otor', 'moto-r'], 'mo-tor: twee klappe.'),
    k(2, 'Hoeveel lettergrepe het skoolsak?', 'twee', ['een', 'drie', 'vier'], 'skool-sak is twee klappe.', 'school-backpack'),
    k(2, 'Hoe word katte verdeel?', 'kat-te', ['ka-tte', 'kat-t-e', 'ka-tt-e'], 'kat-te: twee klappe.'),
    k(2, 'Hoe word hande verdeel?', 'han-de', ['ha-nde', 'hand-e', 'h-ande'], 'han-de: twee klappe.', 'raised-hand'),
    k(3, 'Hoe word bome verdeel?', 'bo-me', ['bom-e', 'b-ome', 'bo-m-e'], 'Die lang o bly alleen: bo-me.', 'deciduous-tree'),
    k(3, 'Hoe word appel verdeel?', 'ap-pel', ['a-ppel', 'app-el', 'appe-l'], 'ap-pel: twee klappe.', 'red-apple'),
    k(3, 'Hoeveel lettergrepe het kinders?', 'twee', ['een', 'drie', 'vier'], 'kin-ders is twee klappe.'),
    k(3, 'Hoeveel lettergrepe het piesangboom?', 'drie', ['twee', 'vier', 'een'], 'pie-sang-boom is drie klappe.'),
    k(3, 'Watter woord het drie lettergrepe?', 'kanarie', ['tafel', 'hond', 'skool'], 'ka-na-rie is drie klappe.'),
    k(4, 'Hoe word blare verdeel?', 'bla-re', ['blar-e', 'bl-are', 'blar-re'], 'Die lang a bly alleen: bla-re.'),
    k(4, 'Watter woord het vier lettergrepe?', 'olifantjie', ['olifant', 'kanarie', 'tafel'], 'o-li-fant-jie is vier klappe.'),
    k(4, 'Hoeveel lettergrepe het Ek eet piesang?', 'vier', ['drie', 'twee', 'vyf'], 'Ek, eet, pie, sang is vier klappe.'),
    k(5, 'Watter twee woorde het saam vyf lettergrepe?', 'olifant en tafel', ['kat en hond', 'tafel en motor', 'kanarie en olifant'], 'Drie en twee is vyf.'),
  ],
};

export const UNITS_AFRIKAANS21: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8, U9, U10, U11];
