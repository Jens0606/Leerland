// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Graad 1-3), units 12-21 of the 6-8 list: kinds of texts and the
// sound system (blending, word families, dubbelklanke, klanke met twee vokale, tweeklanke, beginklanke, spr/str/skr,
// eindklanke, slot-t-of-d). For ages 6-8 only: short pages, short questions, 18 per unit.
// Language course: the text of lessons and questions is in Afrikaans only (the same string in `af` and `en`).
import { B, type Ask, type Page, type Unit } from './kit';

/** one question: hardness, question, right answer, three wrong answers, why, optional picture */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: B(q, q),
  a: B(a, a),
  wrong: [B(w[0], w[0]), B(w[1], w[1]), B(w[2], w[2])],
  why: B(why, why),
  ...(pic ? { pic } : {}),
});
/** one page: a title, a short text, a big picture and one short fun fact */
const pg = (title: string, text: string, pic: string, fun?: string): Page => ({
  title: B(title, title),
  text: B(text, text),
  pic,
  ...(fun ? { fun: B(fun, fun) } : {}),
});

// ───────────────────────── 12: soorte tekste ─────────────────────────

const U12: Unit = {
  id: 'afrikaans-g-teks-soorte',
  title: B('Soorte tekste', 'Kinds of texts'),
  blurb: B('Storie, resep of koerantberig? Kyk wat dit is!', 'Story, recipe or news report? Find out what it is!'),
  pic: 'newspaper',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Fiction and non-fiction' }, { grade: 3, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Drama and different texts' }, { grade: 3, term: 4, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Newspaper articles, dialogues and graphic texts' }],
  pages: [
    pg('Storie of feite?', `'n Storie vertel van 'n karakter en wat met hom gebeur. 'n Feiteteks vertel dinge wat waar is. Dit leer jou iets.`, 'open-book', `'n Leeu slaap amper die hele dag.`),
    pg('Resep en aanwysings', `'n Resep vertel hoe om kos te maak. Dit sê eers wat jy nodig het. Dan sê dit wat jy moet doen: eers, dan, daarna.`, 'cooking', `Pannekoek is 'n gewilde kos op 'n reënerige dag.`),
    pg('Koerantberig en toneelstuk', `'n Koerantberig vertel wat gebeur het. 'n Toneelstuk word gespeel. Die mense in 'n toneelstuk praat met mekaar.`, 'newspaper', `Die eerste koerante is lank gelede met die hand geskryf.`),
  ],
  asks: [
    k(1, `Watter teks vertel in die koerant wat gebeur het?`, `koerantberig`, [`resep`, `toneelstuk`, `sprokie`], `'n Koerantberig vertel wat gebeur het.`),
    k(1, `Watter teks leer jou om kos te maak?`, `resep`, [`toneelstuk`, `koerantberig`, `sprokie`], `'n Resep sê hoe om kos te maak.`, 'cooking'),
    k(1, `Wat doen mense in 'n toneelstuk?`, `Hulle speel en praat`, [`Hulle bak koek`, `Hulle lys kos`, `Hulle skryf 'n brief`], `In 'n toneelstuk praat die mense met mekaar.`),
    k(1, `"Eendag was daar 'n klein muis." Watter teks is dit?`, `storie`, [`feiteteks`, `resep`, `koerantberig`], `Eendag begin 'n storie.`, 'mouse-face'),
    k(2, `"Die leeu woon in Afrika. Hy eet vleis." Watter teks is dit?`, `feiteteks`, [`sprokie`, `toneelstuk`, `resep`], `Dit vertel dinge wat waar is.`, 'lion'),
    k(2, `"Eers klits jy die eiers." Watter teks is dit?`, `resep`, [`storie`, `toneelstuk`, `koerantberig`], `Dit sê wat jy moet doen.`, 'egg'),
    k(2, `Thabo: "Waar is my sak?" Ma: "Op die bed." Watter teks is dit?`, `toneelstuk`, [`resep`, `koerantberig`, `feiteteks`], `Die mense praat met mekaar.`),
    k(2, `"Die skool het gister die sokkerwedstryd gewen." Watter teks is dit?`, `koerantberig`, [`resep`, `sprokie`, `toneelstuk`], `Dit vertel wat gebeur het.`),
    k(2, `Wat sê 'n resep eerste?`, `Wat jy nodig het`, [`Hoe die kos smaak`, `Wie dit gemaak het`, `Waar die winkel is`], `Eers kom die lys van wat jy nodig het.`),
    k(3, `Watter sin is 'n feit?`, `'n Vis leef in water.`, [`Die vis het vir die maan gesing.`, `Die vis het koek gebak.`, `Die vis het sy maats genooi.`], `Net die eerste sin is waar.`, 'fish'),
    k(3, `Watter sin begin 'n storie?`, `Eendag was daar 'n prinses.`, [`Klits die eiers.`, `Die leeu eet vleis.`, `Gooi die meel in die bak.`], `Eendag is 'n storiewoord.`),
    k(3, `Watter boek vertel feite?`, `'n boek oor diere`, [`'n sprokie oor 'n draak`, `'n toneelstuk oor 'n heks`, `'n storie oor 'n pratende hond`], `Feiteboeke vertel dinge wat waar is.`, 'books'),
    k(3, `Jy wil pannekoek bak. Watter teks help jou?`, `'n resep`, [`'n koerantberig`, `'n toneelstuk`, `'n storie`], `'n Resep wys wat om te doen.`),
    k(3, `Wat vertel 'n koerantberig?`, `Wat regtig gebeur het`, [`Wat 'n draak doen`, `Hoe om koek te bak`, `Wat die karakters sê`], `Dit gee die nuus.`, 'newspaper'),
    k(4, `"Gooi die meel in die bak. Roer dit." Wat mis hier vir 'n goeie resep?`, `die lys van wat jy nodig het`, [`'n kleurprent`, `'n liedjie`, `'n rympie`], `Eers moet jy weet wat jy nodig het.`),
    k(4, `Ma: "Kom eet!" Sipho: "Ek kom nou!" Hoe weet jy dit is 'n toneelstuk?`, `Die mense praat met mekaar`, [`Dit sê hoe om kos te maak`, `Dit vertel van gister se nuus`, `Daar is geen mense nie`], `In 'n toneelstuk praat die karakters.`),
    k(4, `Watter een kan 'n koerantberig wees?`, `Die brandweer het gister 'n brand geblus.`, [`Eendag het 'n draak vuur gespoeg.`, `Eers moet jy die vuur maak.`, `Ma vra: "Waar is my sleutel?"`], `Dit vertel wat regtig gebeur het.`, 'fire-engine'),
    k(5, `Lerato wil meer van springbokke leer. Watter boek kies sy?`, `'n feiteboek oor diere`, [`'n resepboek`, `'n toneelstuk oor 'n heks`, `'n storie oor 'n draak`], `Sy wil iets leer wat waar is.`),
  ],
};

// ───────────────────────── 13: klanke saamvloei ─────────────────────────

const U13: Unit = {
  id: 'afrikaans-g-klanke-saamvloei',
  title: B('k-a-t: klanke saamvloei', 'Blend the sounds'),
  blurb: B('Klanke word woorde. Kan jy hulle saamvloei?', 'Sounds become words. Can you blend them?'),
  pic: 'ear',
  ages: ['6-8'],
  pages: [
    pg('Klanke is boublokke', `Elke woord het klanke. Die woord kat het drie klanke: k, a, t. Ons luister na klanke en ons skryf letters.`, 'ear', `Jy kan die klanke van jou eie naam hoor.`),
    pg('Vloei saam', `Klanke vloei saam tot 'n woord. k-a-t word kat. s-o-p word sop.`, 'cat-face'),
    pg('Verander een klank', `Verander die eerste klank en jy kry 'n nuwe woord. kat word mat. kop word sop.`, 'mouse-face', `Een klank kan 'n heel nuwe woord maak.`),
  ],
  asks: [
    k(1, `k-a-t. Watter woord is dit?`, `kat`, [`kot`, `kit`, `kan`], `k, a en t vloei saam tot kat.`, 'cat-face'),
    k(1, `s-o-p. Watter woord is dit?`, `sop`, [`sap`, `sup`, `sit`], `s, o en p maak sop.`),
    k(1, `Hoeveel klanke hoor jy in bus?`, `drie`, [`twee`, `vier`, `vyf`], `b, u, s: drie klanke.`, 'bus'),
    k(1, `Wat is die eerste klank van mier?`, `m`, [`i`, `e`, `r`], `Mier begin met m.`, 'ant'),
    k(2, `b-e-d. Watter woord is dit?`, `bed`, [`bad`, `bid`, `bud`], `b, e en d vloei saam.`, 'bed'),
    k(2, `Verander die k in kat na m. Watter woord kry jy?`, `mat`, [`mot`, `mus`, `kam`], `m-a-t is mat.`),
    k(2, `Watter woord het die klanke h-o-k?`, `hok`, [`hak`, `hek`, `hul`], `h, o en k vloei saam tot hok.`),
    k(2, `Wat is die laaste klank van vis?`, `s`, [`v`, `i`, `t`], `v-i-s: die laaste klank is s.`, 'fish'),
    k(2, `Verander die s in sop na k. Watter woord kry jy?`, `kop`, [`kap`, `kip`, `sop`], `k-o-p is kop.`),
    k(3, `Watter woord het vier klanke?`, `stok`, [`kop`, `sak`, `bed`], `s-t-o-k: vier klanke.`),
    k(3, `Verander die b in bok na r. Watter woord kry jy?`, `rok`, [`bak`, `rek`, `rug`], `r-o-k is rok.`),
    k(3, `Watter woord begin met dieselfde klank as maan?`, `mier`, [`kaas`, `boom`, `vis`], `Maan en mier begin albei met m.`, 'ant'),
    k(3, `Watter woord eindig op dieselfde klank as maan?`, `pen`, [`pet`, `pot`, `put`], `Maan en pen eindig albei op n.`),
    k(3, `s-l-a-k. Watter woord is dit?`, `slak`, [`sak`, `slap`, `stok`], `Vier klanke vloei saam tot slak.`, 'snail'),
    k(4, `Verander die s in sop na h en die p na k. Watter woord kry jy?`, `hok`, [`hop`, `sok`, `kop`], `h-o-k is hok.`),
    k(4, `Hoeveel klanke het plek?`, `vier`, [`drie`, `vyf`, `twee`], `p-l-e-k: vier klanke.`),
    k(4, `Watter klanke vloei saam tot 'n regte woord?`, `p-o-t`, [`p-t-o`, `t-p-o`, `o-t-p`], `Net p-o-t maak pot.`),
    k(5, `Verander die p in pot na h en die t na k. Watter woord kry jy?`, `hok`, [`hot`, `pok`, `kot`], `h-o-k is hok.`),
  ],
};

// ───────────────────────── 14: woordfamilies ─────────────────────────

const U14: Unit = {
  id: 'afrikaans-g-woordfamilies',
  title: B('Woordfamilies', 'Word families'),
  blurb: B('Kat, mat, rat: woorde wat rym!', 'Cat, mat, rat: words that rhyme!'),
  pic: 'cat-face',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Word families (-at, -ek, -op, -ut ...)' }, { grade: 2, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Rhyming words and word families' }],
  pages: [
    pg('Woorde wat rym', `Woorde wat rym, het dieselfde einde. kat, mat, rat en vat rym. Hulle is 'n woordfamilie: -at.`, 'cat-face', `Baie rympies het woorde wat rym.`),
    pg('Die familie -op', `kop, sop, mop en hop is 'n familie. Hulle het almal die einde -op.`, 'hot-beverage'),
    pg('Nog families', `-ak: sak, bak, dak. -ek: nek, bek, rek. -is: vis, mis.`, 'fish', `Jy kan self nuwe woorde in 'n familie vind.`),
  ],
  asks: [
    k(1, `Watter woord rym met kat?`, `mat`, [`mis`, `kop`, `sak`], `Kat en mat het dieselfde einde: -at.`),
    k(1, `Watter woord rym met sop?`, `kop`, [`sak`, `kat`, `vis`], `Sop en kop het die einde -op.`),
    k(1, `Watter woord rym met dak?`, `sak`, [`dop`, `mat`, `bek`], `Dak en sak het die einde -ak.`),
    k(1, `Watter woord rym met vis?`, `mis`, [`mus`, `kat`, `bek`], `Vis en mis het die einde -is.`, 'fish'),
    k(2, `Watter woord rym met nek?`, `rek`, [`rok`, `rug`, `rat`], `Nek en rek het die einde -ek.`),
    k(2, `Watter woord pas nie by kat, mat, rat nie?`, `kop`, [`kat`, `mat`, `rat`], `Kop het nie die einde -at nie.`),
    k(2, `Watter woord is in die familie -ok?`, `rok`, [`rat`, `rek`, `rug`], `Rok het die einde -ok.`),
    k(2, `Watter woord het die einde -ak?`, `bak`, [`bok`, `bek`, `bus`], `Bak eindig op -ak.`),
    k(2, `Watter woord rym met pot?`, `bot`, [`bed`, `bus`, `bok`], `Pot en bot het die einde -ot.`),
    k(3, `kat, mat, rat. Watter woord pas ook by die familie?`, `vat`, [`vis`, `vak`, `vos`], `Vat eindig op -at.`),
    k(3, `Watter twee woorde rym?`, `mop en hop`, [`mop en mat`, `hop en bok`, `kop en kat`], `Mop en hop het albei die einde -op.`),
    k(3, `Dit is bo op die huis en rym met sak. Watter woord is dit?`, `dak`, [`deur`, `dop`, `dek`], `Dak rym met sak.`, 'house'),
    k(3, `Watter sin het twee woorde wat rym?`, `Die kat sit op die mat.`, [`Die hond slaap in die huis.`, `Ma maak 'n lekker sop.`, `Ek sien 'n groot boom.`], `Kat en mat rym.`),
    k(3, `Watter woord begin met b en rym met nek?`, `bek`, [`bok`, `bak`, `bad`], `Bek rym met nek.`),
    k(4, `Watter woord pas nie by mop, hop, sop nie?`, `mat`, [`kop`, `top`, `dop`], `Mat het nie die einde -op nie.`),
    k(4, `Dit is 'n dier en rym met mis. Watter woord is dit?`, `vis`, [`kat`, `hond`, `mier`], `Vis is 'n dier en rym met mis.`, 'fish'),
    k(4, `Hoeveel woorde rym met kat? mat, kop, rat, vat, sop`, `drie`, [`twee`, `vier`, `vyf`], `Mat, rat en vat rym met kat.`),
    k(5, `Dit is 'n dier en hoort by die familie -at. Watter woord is dit?`, `rat`, [`mat`, `vat`, `sak`], `Rat is 'n dier en eindig op -at.`),
  ],
};

// ───────────────────────── 15: dubbelklanke ─────────────────────────

const U15: Unit = {
  id: 'afrikaans-g-dubbelklanke',
  title: B('Dubbelklanke: aa, ee, oo, uu', 'Long sounds: aa, ee, oo, uu'),
  blurb: B('Twee dieselfde letters maak een lang klank.', 'Two of the same letter make one long sound.'),
  pic: 'cheese-wedge',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Dubbelklanke aa, ee, oo, uu' }, { grade: 2, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Revision of dubbelklanke' }],
  pages: [
    pg('Lang klanke', `Soms hoor ons 'n lang klank. Ons skryf dit met twee dieselfde letters: aa, ee, oo, uu. Dit is dubbelklanke.`, 'ear'),
    pg('Voorbeelde', `aa in kaas. ee in beer. oo in boom. uu in vuur.`, 'cheese-wedge', `Daar is net vier dubbelklanke.`),
    pg('Een boom, baie bome', `Een boom, twee bome. In bome skryf ons net een o. In boom skryf ons twee o's.`, 'deciduous-tree'),
  ],
  asks: [
    k(1, `Watter woord het aa?`, `kaas`, [`beer`, `boom`, `vuur`], `Kaas het die dubbelklank aa.`, 'cheese-wedge'),
    k(1, `Watter woord het ee?`, `beer`, [`kaas`, `boom`, `vuur`], `Beer het die dubbelklank ee.`),
    k(1, `Watter woord het oo?`, `boom`, [`kaas`, `beer`, `vuur`], `Boom het die dubbelklank oo.`, 'deciduous-tree'),
    k(1, `Watter woord het uu?`, `vuur`, [`kaas`, `beer`, `boom`], `Vuur het die dubbelklank uu.`, 'fire'),
    k(2, `Watter dubbelklank hoor jy in maan?`, `aa`, [`ee`, `oo`, `uu`], `Maan het aa.`),
    k(2, `Watter dubbelklank hoor jy in been?`, `ee`, [`aa`, `oo`, `uu`], `Been het ee.`, 'bone'),
    k(2, `Watter dubbelklank hoor jy in muur?`, `uu`, [`aa`, `ee`, `oo`], `Muur het uu.`),
    k(2, `Watter woord het 'n dubbelklank?`, `poot`, [`pot`, `pet`, `put`], `Poot het die dubbelklank oo.`),
    k(2, `Hoeveel letters het 'n dubbelklank?`, `twee`, [`een`, `drie`, `vier`], `Dit is twee dieselfde letters.`),
    k(3, `Een boom, twee ...`, `bome`, [`boome`, `boomen`, `boomes`], `Ons los een o uit: bome.`),
    k(3, `Een maan, twee ...`, `mane`, [`maane`, `manne`, `manes`], `Ons los een a uit: mane.`),
    k(3, `Een been, twee ...`, `bene`, [`beene`, `benne`, `beens`], `Ons los een e uit: bene.`),
    k(3, `Watter woord het 'n kort o?`, `bom`, [`boom`, `poot`, `kool`], `Bom het een o: dit is kort.`),
    k(3, `Watter woord het 'n dubbelklank en is 'n dier?`, `aap`, [`kat`, `vis`, `mier`], `Aap het die dubbelklank aa.`),
    k(4, `Watter woord het GEEN dubbelklank nie?`, `bok`, [`maan`, `been`, `muur`], `Bok het net een o.`),
    k(4, `Dit is warm. Jy sien dit by 'n kampvuur. Watter woord het uu?`, `vuur`, [`vur`, `voor`, `veer`], `Vuur het die dubbelklank uu.`, 'fire'),
    k(4, `Een poot, twee ...`, `pote`, [`poote`, `potte`, `poten`], `Ons los een o uit: pote.`),
    k(5, `Een boom, twee bome. Watter woorde volg dieselfde reël?`, `maan - mane`, [`kat - katte`, `hond - honde`, `bok - bokke`], `Lang klank word kort: maan - mane.`),
  ],
};

// ───────────────────────── 16: klanke met twee vokale ─────────────────────────

const U16: Unit = {
  id: 'afrikaans-g-twee-vokale',
  title: B('Klanke met twee vokale', 'Sounds with two vowels'),
  blurb: B('ie, oe, ou, ui, eu, ei: twee letters, een klank!', 'ie, oe, ou, ui, eu, ei: two letters, one sound!'),
  pic: 'house',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: Sounds with two vowels (ie, oe, ou, ui, eu, ei)' }, { grade: 2, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Revision of two-vowel sounds' }],
  pages: [
    pg('Twee vokale saam', `Soms staan twee vokale saam en maak een klank. Hulle is: ie, oe, ou, ui, eu, ei.`, 'ant'),
    pg('Woorde', `ie in mier. oe in koek. ou in kous. ui in huis. eu in seun. ei in seil.`, 'house', `Mier is 'n baie klein dier.`),
    pg('Nog woorde', `vier, boek, koud, tuin, klein. Die boek is klein. Die tuin is koud.`, 'open-book'),
  ],
  asks: [
    k(1, `Watter woord het ie?`, `mier`, [`koek`, `kous`, `huis`], `Mier het ie.`, 'ant'),
    k(1, `Watter woord het oe?`, `koek`, [`mier`, `kous`, `huis`], `Koek het oe.`),
    k(1, `Watter woord het ou?`, `kous`, [`mier`, `koek`, `huis`], `Kous het ou.`),
    k(1, `Watter woord het ui?`, `huis`, [`mier`, `koek`, `kous`], `Huis het ui.`, 'house'),
    k(2, `Watter woord het eu?`, `seun`, [`seil`, `kous`, `huis`], `Seun het eu.`, 'boy'),
    k(2, `Watter woord het ei?`, `seil`, [`seun`, `koek`, `mier`], `Seil het ei.`),
    k(2, `Watter klank hoor jy in boek?`, `oe`, [`ou`, `ui`, `ie`], `Boek het oe.`),
    k(2, `Watter klank hoor jy in tuin?`, `ui`, [`ei`, `eu`, `oe`], `Tuin het ui.`),
    k(2, `Watter klank hoor jy in klein?`, `ei`, [`eu`, `ie`, `ou`], `Klein het ei.`),
    k(3, `Watter woord het ou?`, `koud`, [`koek`, `kind`, `kuil`], `Koud het ou.`),
    k(3, `Watter woord het ie?`, `vier`, [`veer`, `voor`, `vuur`], `Vier het ie.`),
    k(3, `Watter woord het twee vokale wat een klank maak?`, `boek`, [`bos`, `bed`, `pot`], `Boek het oe. Bos het net o.`),
    k(3, `Watter woord rym met huis?`, `muis`, [`mier`, `kous`, `seil`], `Huis en muis het albei ui.`, 'mouse-face'),
    k(3, `Watter woord het dieselfde klank as kous?`, `goud`, [`koek`, `kuil`, `kies`], `Kous en goud het albei ou.`),
    k(4, `Watter woord het GEEN twee vokale wat een klank maak nie?`, `kat`, [`mier`, `seun`, `huis`], `Kat het net a.`, 'cat-face'),
    k(4, `Die lap van 'n boot is s__l. Watter klank ontbreek?`, `ei`, [`ie`, `ou`, `ui`], `Seil het ei.`, 'sailboat'),
    k(4, `Ons eet 'n k__k by die tee. Watter klank ontbreek?`, `oe`, [`ie`, `ou`, `eu`], `Koek het oe.`, 'cupcake'),
    k(5, `Watter drie woorde het almal twee vokale wat een klank maak?`, `mier, koek, huis`, [`mier, kat, huis`, `koek, bok, huis`, `pot, koek, mier`], `Mier, koek en huis het ie, oe en ui.`),
  ],
};

// ───────────────────────── 17: tweeklanke ─────────────────────────

const U17: Unit = {
  id: 'afrikaans-g-tweeklanke',
  title: B('Tweeklanke: aai, ooi, oei, eeu', 'Three-letter sounds'),
  blurb: B('Drie letters maak een groot klank!', 'Three letters make one big sound!'),
  pic: 'cow-face',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Tweeklanke aai, ooi, oei, eeu' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Revision of tweeklanke' }],
  pages: [
    pg('Drie letters, een klank', `Sommige klanke het drie letters: aai, ooi, oei, eeu. Ons noem hulle tweeklanke.`, 'ear'),
    pg('Woorde', `aai in braai. ooi in rooi. oei in roei. eeu in sneeu.`, 'snowman', `Daar is hoog in die berge soms sneeu.`),
    pg('Rympies', `koei, roei, groei rym. raai, waai, laai rym. gooi, rooi, mooi rym.`, 'cow-face'),
  ],
  asks: [
    k(1, `Watter woord het aai?`, `braai`, [`rooi`, `roei`, `sneeu`], `Braai het aai.`),
    k(1, `Watter woord het ooi?`, `rooi`, [`braai`, `roei`, `sneeu`], `Rooi het ooi.`),
    k(1, `Watter woord het oei?`, `roei`, [`braai`, `rooi`, `sneeu`], `Roei het oei.`),
    k(1, `Watter woord het eeu?`, `sneeu`, [`braai`, `rooi`, `roei`], `Sneeu het eeu.`, 'snowman'),
    k(2, `Watter woord het eeu?`, `leeu`, [`leer`, `loop`, `laai`], `Leeu het eeu.`, 'lion'),
    k(2, `Watter woord het aai?`, `kraai`, [`kraan`, `kreef`, `kruis`], `Kraai het aai.`),
    k(2, `Watter woord het ooi?`, `mooi`, [`moet`, `maan`, `meer`], `Mooi het ooi.`),
    k(2, `Watter woord het oei?`, `koei`, [`kool`, `kous`, `kuil`], `Koei het oei.`, 'cow-face'),
    k(2, `Hoeveel letters het 'n tweeklank?`, `drie`, [`twee`, `vier`, `een`], `Aai, ooi, oei en eeu het drie letters.`),
    k(3, `Watter woord rym met koei?`, `groei`, [`kraai`, `rooi`, `sneeu`], `Koei en groei het oei.`),
    k(3, `Watter woord rym met waai?`, `laai`, [`lui`, `lou`, `leeu`], `Waai en laai het aai.`),
    k(3, `Watter woord rym met rooi?`, `gooi`, [`roei`, `raai`, `rie`], `Rooi en gooi het ooi.`),
    k(3, `Watter woord rym met sneeu?`, `leeu`, [`lui`, `leer`, `laai`], `Sneeu en leeu het eeu.`),
    k(3, `Watter woord het 'n tweeklank en is 'n dier?`, `koei`, [`kat`, `aap`, `muis`], `Koei het oei.`),
    k(4, `Watter woord het GEEN tweeklank nie?`, `boom`, [`mooi`, `leeu`, `braai`], `Boom het 'n dubbelklank, nie 'n tweeklank nie.`),
    k(4, `Jy ... 'n boot met 'n roeispaan: r__. Watter klank ontbreek?`, `oei`, [`aai`, `ooi`, `eeu`], `Roei het oei.`, 'sailboat'),
    k(4, `Watter drie woorde het almal 'n tweeklank?`, `braai, rooi, leeu`, [`braai, boom, leeu`, `rooi, kat, leeu`, `koei, kaas, sneeu`], `Braai, rooi en leeu het aai, ooi en eeu.`),
    k(5, `Hoeveel klanke hoor jy in roei: r-oei?`, `twee`, [`een`, `drie`, `vier`], `r en oei: twee klanke.`),
  ],
};

// ───────────────────────── 18: beginklanke ─────────────────────────

const U18: Unit = {
  id: 'afrikaans-g-beginklanke',
  title: B('Beginklanke: bl, br, st, sp ...', 'Beginning blends: bl, br, st, sp ...'),
  blurb: B('Twee letters aan die begin vloei saam.', 'Two letters at the start flow together.'),
  pic: 'snake',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Beginning sounds bl-, br-' }, { grade: 2, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Beginning sounds st-, sl-, pl-, kl-, pr-, kr- and others' }],
  pages: [
    pg('Twee letters aan die begin', `Sommige woorde begin met twee konsonante. Hulle vloei saam: bl in blaar, br in broer.`, 'leaf-fluttering-in-wind'),
    pg('Nog beginklanke', `st in ster. sl in slang. gr in gras. kl in klok.`, 'snake', `Daar is baie slange in Suid-Afrika.`),
    pg('ge-, be- en ver-', `Ons skryf ge-, be- en ver- voor 'n woord: geskryf, begin, vergeet.`, 'memo'),
  ],
  asks: [
    k(1, `Watter woord begin met bl?`, `blaar`, [`broer`, `gras`, `ster`], `Blaar begin met bl.`),
    k(1, `Watter woord begin met br?`, `broer`, [`blaar`, `gras`, `ster`], `Broer begin met br.`),
    k(1, `Watter woord begin met st?`, `ster`, [`blaar`, `broer`, `gras`], `Ster begin met st.`),
    k(1, `Watter woord begin met sl?`, `slang`, [`blaar`, `broer`, `ster`], `Slang begin met sl.`, 'snake'),
    k(2, `Watter woord begin met gr?`, `gras`, [`glas`, `klok`, `ster`], `Gras begin met gr.`),
    k(2, `Watter woord begin met kl?`, `klok`, [`kraan`, `plant`, `vlag`], `Klok begin met kl.`, 'bell'),
    k(2, `Watter woord begin met pl?`, `plant`, [`prent`, `vlag`, `klok`], `Plant begin met pl.`, 'seedling'),
    k(2, `Watter woord begin met vl?`, `vlag`, [`vrou`, `plant`, `slak`], `Vlag begin met vl.`),
    k(2, `Met watter twee letters begin draak?`, `dr`, [`br`, `tr`, `gr`], `Draak begin met dr.`),
    k(3, `Watter woord begin met sw?`, `swaan`, [`slang`, `snoep`, `skoen`], `Swaan begin met sw.`),
    k(3, `Watter woord begin met tw?`, `twee`, [`trein`, `drie`, `vier`], `Twee begin met tw.`),
    k(3, `Watter woord begin met kw?`, `kwas`, [`kraan`, `klok`, `kos`], `Kwas begin met kw.`),
    k(3, `Met watter twee letters begin trein?`, `tr`, [`dr`, `br`, `kr`], `Trein begin met tr.`, 'train'),
    k(3, `Watter woord begin met fr?`, `frikkadel`, [`vlag`, `plant`, `klok`], `Frikkadel begin met fr.`),
    k(4, `Watter woord het GEEN beginklank van twee konsonante nie?`, `kat`, [`klok`, `trein`, `slang`], `Kat begin met net een konsonant.`, 'cat-face'),
    k(4, `Ons skryf ge- voor skryf. Watter woord kry ons?`, `geskryf`, [`gaskryf`, `giskryf`, `geskyf`], `Ge- plus skryf is geskryf.`),
    k(4, `Watter woord begin met be-?`, `begin`, [`gaan`, `bos`, `bok`], `Begin begin met be-.`),
    k(5, `Watter drie woorde begin almal met twee konsonante?`, `slang, brood, vlag`, [`slang, bed, vlag`, `brood, mier, klok`, `stoel, kat, plant`], `Slang, brood en vlag begin met sl, br en vl.`),
  ],
};

// ───────────────────────── 19: spr-, str-, skr- ─────────────────────────

const U19: Unit = {
  id: 'afrikaans-g-spr-str-skr',
  title: B('spr-, str- en skr- woorde', 'Words with spr, str and skr'),
  blurb: B('Drie konsonante aan die begin: sprong, straat, skryf!', 'Three consonants at the start: jump, street, write!'),
  pic: 'memo',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Afrikaans Huistaal', topic: 'Phonics: Three-letter beginnings spr-, str-, skr-' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Beginning sounds spr-, str-, skr-' }],
  pages: [
    pg('Drie konsonante', `Sommige woorde begin met drie konsonante: spr, str of skr. Ons hoor: s-p-r.`, 'ear'),
    pg('spr en str', `spr in spreek, sprong en springbok. str in straat, strand en strik.`, 'deer', `Die springbok is Suid-Afrika se nasionale dier.`),
    pg('skr', `skr in skryf, skrik en skroef. Ons skryf met 'n pen.`, 'memo'),
  ],
  asks: [
    k(1, `Watter woord begin met spr?`, `sprong`, [`straat`, `skryf`, `spel`], `Sprong begin met spr.`),
    k(1, `Watter woord begin met str?`, `straat`, [`sprong`, `skryf`, `slang`], `Straat begin met str.`),
    k(1, `Watter woord begin met skr?`, `skryf`, [`straat`, `sprong`, `skoen`], `Skryf begin met skr.`, 'memo'),
    k(1, `Met watter drie letters begin strand?`, `str`, [`spr`, `skr`, `sta`], `Strand begin met str.`),
    k(2, `Watter woord begin met str?`, `strik`, [`skrik`, `spreek`, `sleutel`], `Strik begin met str.`),
    k(2, `Watter woord begin met skr?`, `skrik`, [`strik`, `sprong`, `slak`], `Skrik begin met skr.`),
    k(2, `Watter woord begin met spr?`, `spreek`, [`streep`, `skryf`, `spel`], `Spreek begin met spr.`),
    k(2, `Hoeveel konsonante staan voor die vokaal in strand?`, `drie`, [`een`, `twee`, `vier`], `s, t en r staan voor die a.`),
    k(2, `Watter dier se naam begin met spr?`, `springbok`, [`kameelperd`, `leeu`, `olifant`], `Springbok begin met spr.`),
    k(3, `Wat doen jy met 'n pen?`, `skryf`, [`sprong`, `strand`, `skroef`], `Met 'n pen skryf jy.`),
    k(3, `Taxi's ry op die str__t. Watter woord is reg?`, `straat`, [`spraat`, `skraat`, `straad`], `Straat begin met str.`, 'taxi'),
    k(3, `Jy bind 'n str_k om jou nek. Watter woord is reg?`, `strik`, [`skrik`, `sprik`, `strek`], `Strik begin met str.`),
    k(3, `Watter woord beteken skielik bang word?`, `skrik`, [`strik`, `sprong`, `straf`], `Skrik begin met skr.`),
    k(3, `Watter woord begin met drie konsonante?`, `strand`, [`stoel`, `skool`, `spel`], `Strand begin met str.`),
    k(4, `Watter woord begin NIE met drie konsonante nie?`, `spel`, [`streep`, `skroef`, `sprong`], `Spel begin met net twee konsonante.`),
    k(4, `Watter woord is reg gespel?`, `springbok`, [`spingbok`, `sprinbok`, `sprigbok`], `Springbok het spr aan die begin.`),
    k(4, `Watter groep begin almal met drie konsonante?`, `straat, skryf, sprong`, [`straat, skool, sprong`, `stoel, skryf, sprong`, `straat, skryf, spoor`], `Straat, skryf en sprong begin met str, skr en spr.`),
    k(5, `Dit is by die see. Jy bou sandkastele daar. Watter woord is dit?`, `strand`, [`straat`, `skool`, `spoor`], `By die strand speel jy in die sand.`, 'beach-with-umbrella'),
  ],
};

// ───────────────────────── 20: eindklanke ─────────────────────────

const U20: Unit = {
  id: 'afrikaans-g-eindklanke',
  title: B('Eindklanke', 'Word endings'),
  blurb: B('Hoe eindig kers, berg, warm en drink?', 'How do cherry, mountain, warm and drink end?'),
  pic: 'fork-and-knife-with-plate',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: End combinations -rs, -lg, -ng, -rm, -lm, -el, -er, -mp, -nk' }, { grade: 3, term: 2, subject: 'Afrikaans Huistaal', topic: 'Phonics: Endings -er, -el, -lm, -ng, -nk' }],
  pages: [
    pg('Hoe woorde eindig', `Woorde het ook eindklanke: kers, berg, warm, drink. Luister goed na die einde van 'n woord.`, 'ear'),
    pg('Eindklanke', `-ng in kring. -rm in warm. -lm in kalm. -rk in vurk. -mp in stamp. -nk in drink.`, 'fork-and-knife-with-plate', `Tafelberg in Kaapstad is 'n beroemde berg.`),
    pg('-lik, -ies en g met k', `-lik: sieklik. -ies: kalfies. Die letters g en k staan nooit saam nie. Ons skryf sing en blink.`, 'memo'),
  ],
  asks: [
    k(1, `Watter woord eindig op -rs?`, `kers`, [`berg`, `warm`, `drink`], `Kers eindig op -rs.`),
    k(1, `Watter woord eindig op -rg?`, `berg`, [`kers`, `warm`, `drink`], `Berg eindig op -rg.`),
    k(1, `Watter woord eindig op -rm?`, `warm`, [`kers`, `berg`, `drink`], `Warm eindig op -rm.`),
    k(1, `Watter woord eindig op -nk?`, `drink`, [`kers`, `berg`, `warm`], `Drink eindig op -nk.`),
    k(2, `Watter woord eindig op -lm?`, `kalm`, [`kers`, `kring`, `stamp`], `Kalm eindig op -lm.`),
    k(2, `Watter woord eindig op -rk?`, `vurk`, [`berg`, `warm`, `melk`], `Vurk eindig op -rk.`),
    k(2, `Watter woord eindig op -mp?`, `stamp`, [`kring`, `dalk`, `volg`], `Stamp eindig op -mp.`),
    k(2, `Watter woord eindig op -ng?`, `kring`, [`kers`, `kalm`, `berg`], `Kring eindig op -ng.`),
    k(2, `Watter woord eindig op -lk?`, `melk`, [`volg`, `kalm`, `vurk`], `Melk eindig op -lk.`, 'glass-of-milk'),
    k(3, `Watter woord eindig op -el?`, `ketel`, [`kers`, `kring`, `stamp`], `Ketel eindig op -el.`),
    k(3, `Watter woord eindig op -er?`, `beker`, [`ketel`, `kers`, `warm`], `Beker eindig op -er.`),
    k(3, `Hoe eindig volg?`, `-lg`, [`-rg`, `-ng`, `-lk`], `Volg eindig op -lg.`),
    k(3, `Watter woord is reg gespel? Jy ___ 'n liedjie.`, `sing`, [`singk`, `zing`, `sinng`], `Ons skryf nooit g en k saam nie.`),
    k(3, `Watter woord is reg gespel? Jy ___ water.`, `drink`, [`drinng`, `dringk`, `drik`], `Drink eindig op -nk.`),
    k(4, `Watter woord eindig NIE op twee konsonante nie?`, `beker`, [`kers`, `berg`, `warm`], `Beker eindig op -er.`),
    k(4, `Voeg -ies by kalf. Watter woord kry jy?`, `kalfies`, [`kalfjies`, `kalfis`, `kalflik`], `Kalf plus -ies is kalfies.`),
    k(4, `Voeg -lik by siek. Watter woord kry jy?`, `sieklik`, [`siekies`, `siekel`, `sieker`], `Siek plus -lik is sieklik.`),
    k(5, `Dit is 'n gebou waar mense bid. Watter woord is dit?`, `kerk`, [`kers`, `kerm`, `kerg`], `Kerk eindig op -rk.`),
  ],
};

// ───────────────────────── 21: slot-t of -d ─────────────────────────

const U21: Unit = {
  id: 'afrikaans-g-slot-t-d',
  title: B('Skryf ek t of d?', 'Do I write t or d?'),
  blurb: B('Ons hoor t, maar skryf soms d. Hoe weet jy?', 'We hear t, but sometimes write d. How do you know?'),
  pic: 'dog-face',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Afrikaans Huistaal', topic: 'Phonics: d sounding like t (brood)' }, { grade: 3, term: 1, subject: 'Afrikaans Huistaal', topic: 'Phonics: Final -t and -d' }],
  pages: [
    pg('t of d?', `Ons hoor t aan die einde, maar ons skryf soms d. Ons hoor hont, maar ons skryf hond.`, 'dog-face'),
    pg('Maak dit meer', `Maak die woord meer. Hoor jy d? Skryf d. Een hond, baie honde. Hoor jy t? Skryf t. Een boot, baie bote.`, 'bread', `Een brood, twee brode.`),
    pg('Hart en hard', `Hart en hard klink dieselfde. Jou hart klop. Die klip is hard.`, 'red-heart'),
  ],
  asks: [
    k(1, `Hoe skryf ons die dier wat blaf?`, `hond`, [`hont`, `hondt`, `hunt`], `Ons skryf hond met d.`, 'dog-face'),
    k(1, `Hoe skryf ons die kos wat ons eet?`, `brood`, [`broot`, `brod`, `brot`], `Ons skryf brood met d.`, 'bread'),
    k(1, `Een hond, baie ...`, `honde`, [`honte`, `hondte`, `hondes`], `Ons hoor d in honde, dus skryf ons d.`),
    k(1, `Een boot, baie ...`, `bote`, [`bode`, `boote`, `bots`], `Ons hoor t in bote, dus skryf ons t.`),
    k(2, `Een hand, twee ...`, `hande`, [`hante`, `handte`, `hands`], `Ons hoor d in hande.`),
    k(2, `Een bord, twee ...`, `borde`, [`borte`, `bort`, `bords`], `Ons hoor d in borde.`),
    k(2, `Een hout, baie ...`, `houte`, [`houde`, `hout`, `houdte`], `Ons hoor t in houte.`),
    k(2, `Een brood, twee ...`, `brode`, [`brote`, `broode`, `broods`], `Ons hoor d in brode.`),
    k(2, `Watter woord eindig op d?`, `hand`, [`boot`, `kat`, `hout`], `Ons skryf hand met d.`),
    k(3, `Een veld, baie ...`, `velde`, [`velte`, `veldte`, `vellde`], `Ons hoor d in velde.`),
    k(3, `Een land, baie ...`, `lande`, [`lante`, `landte`, `landde`], `Ons hoor d in lande.`),
    k(3, `Jy kyk deur die r__t van 'n venster. Watter woord is reg?`, `ruit`, [`ruid`, `ruidt`, `rwit`], `Ons skryf ruit met t.`),
    k(3, `Een goot, baie ...`, `gote`, [`gode`, `goote`, `gotte`], `Ons hoor t in gote.`),
    k(3, `Wat help jou om t of d te kies?`, `Maak die woord meer`, [`Maak dit kleiner`, `Skryf dit vinniger`, `Tel die letters`], `In die meervoud hoor jy die d of t.`),
    k(4, `Watter woord is reg gespel?`, `wind`, [`wint`, `windt`, `wnd`], `Ons skryf wind met d: winde.`, 'wind-face'),
    k(4, `My ___ klop vinnig. Watter woord is reg?`, `hart`, [`hard`, `hert`, `hurt`], `Jou hart klop in jou bors.`, 'red-heart'),
    k(4, `Die klip is ___. Watter woord is reg?`, `hard`, [`hart`, `hert`, `hurd`], `Hard beteken nie sag nie.`),
    k(5, `In watter woord hoor jy t, maar skryf jy d?`, `hond`, [`hout`, `pot`, `kat`], `Ons hoor hont, maar skryf hond.`),
  ],
};

const ALL_UNITS_AFRIKAANS22: Unit[] = [U12, U13, U14, U15, U16, U17, U18, U19, U20, U21];

const DROP_UNITS_AFRIKAANS22 = new Set(['afrikaans-g-woordfamilies', 'afrikaans-g-dubbelklanke', 'afrikaans-g-twee-vokale', 'afrikaans-g-tweeklanke', 'afrikaans-g-beginklanke', 'afrikaans-g-spr-str-skr', 'afrikaans-g-eindklanke', 'afrikaans-g-slot-t-d', 'afrikaans-g-klanke-saamvloei']);
/** units that another file of this course already has (two writers overlapped) are left out here */
export const UNITS_AFRIKAANS22: Unit[] = ALL_UNITS_AFRIKAANS22.filter((u) => !DROP_UNITS_AFRIKAANS22.has(u.id));
