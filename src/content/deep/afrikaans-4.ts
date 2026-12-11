// Deep course "afrikaans" (Afrikaans Huistaal, KABV Graad 5), units 31–40:
// sinsdele, sinne, rede, idiome, figuurlike taal, volksverhale, visuele tekste, advertensies, beskrywing, briewe.
// The lesson language is Afrikaans only: the same Afrikaans text is in the af and en fields.
import { B, type Ages, type CapsRef, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';

const t = (s: string): Both => B(s, s);
type Part = [string, number, number, string, string];
/** a diagram: svg + parts [id, x, y, name, info] (text is Afrikaans in both fields) */
const dg = (svg: string, parts: Part[]): Diagram => ({ svg, parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: t(name), info: t(info) })) });
/** a page */
const pg = (title: string, text: string, o: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: t(title),
  text: t(text),
  ...(o.pic ? { pic: o.pic } : {}),
  ...(o.diagram ? { diagram: o.diagram } : {}),
  ...(o.fun ? { fun: t(o.fun) } : {}),
});
/** a question: hardness, question, right answer, three wrong answers, why */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: t(q),
  a: t(a),
  wrong: [t(w[0]), t(w[1]), t(w[2])],
  why: t(why),
  ...(pic ? { pic } : {}),
});
const un = (id: string, title: [string, string], blurb: [string, string], pic: string, ages: Ages[], pages: Page[], asks: Ask[]): Unit => ({
  id,
  title: B(...title),
  blurb: B(...blurb),
  pic,
  ages,
  pages,
  asks,
});
const box = (x: number, y: number, w: number, h: number, fill: string, r = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#333" stroke-width="2"/>`;

// ───────────── 31: sinsdele en die enkelvoudige sin ─────────────
const SINSTROOK = `
${box(8, 100, 92, 64, '#bcd9f5')}
${box(106, 100, 66, 64, '#bfe8c4')}
${box(178, 100, 86, 64, '#fff0a8')}
${box(270, 100, 122, 64, '#f8c9d9')}
<g stroke="#333" stroke-width="3" stroke-linecap="round"><path d="M22 118 H86"/><path d="M22 140 H70"/><path d="M120 124 H158"/><path d="M192 118 H250"/><path d="M192 140 H232"/><path d="M284 118 H378"/><path d="M284 140 H350"/></g>
<g stroke="#333" stroke-width="3"><path d="M8 184 H100"/><path d="M106 184 H172"/><path d="M178 184 H264"/><path d="M270 184 H392"/></g>
`;

const U31 = un(
  'afrikaans-sinsdele',
  ['Sinsdele en die enkelvoudige sin', 'Sentence parts'],
  ['Wie doen wat, met wie, waar en wanneer? Ontdek die dele van \'n sin.', 'Find the parts of a sentence.'],
  'puzzle-piece',
  ['9-11'],
  [
    pg(
      'Die kleinste sin',
      `\'n Sin vertel iets volledigs. Die kleinste sin het twee dele: \'n onderwerp en \'n gesegde.\n\nDie onderwerp sê oor wie of wat die sin gaan. Die gesegde sê wat die onderwerp doen of wat met dit gebeur. Dit bevat die werkwoord.\n\nIn "Die hond blaf" is "Die hond" die onderwerp en "blaf" die gesegde. \'n Sin met net een werkwoord heet \'n enkelvoudige sin.`,
      { pic: 'dog-face', fun: 'Selfs een woord kan \'n sin wees: "Loop!" Die onderwerp (jy) word dan nie gesê nie, maar ons verstaan dit.' },
    ),
    pg(
      'Soek die onderwerp',
      `Hoe vind jy die onderwerp? Soek eers die werkwoord. Vra dan: "Wie of wat" + die werkwoord?\n\nIn "Sipho skop die bal" is die werkwoord "skop". Wie skop? Sipho. Dus is Sipho die onderwerp.\n\nDie onderwerp is nie altyd die eerste woord nie. In "Elke Saterdag besoek my oupa die mark" vra jy: Wie besoek? My oupa. Dit is die onderwerp.`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      'Die voorwerp',
      `Baie werkwoorde laat iets met iemand of iets gebeur. Die woorde wat dit ondergaan, is die voorwerp.\n\nOm die voorwerp te vind, vra: "Wie of wat" + werkwoord + onderwerp?\n\nIn "Sipho skop die bal" vra jy: Wat skop Sipho? Die bal. Dus is "die bal" die voorwerp.\n\nNie elke sin het \'n voorwerp nie. In "Die baba slaap" ondergaan niks iets nie.`,
      { pic: 'soccer-ball' },
    ),
    pg(
      'Bepalings: tyd, plek en wyse',
      `Jy kan \'n sin langer maak met bepalings. \'n Bywoordelike bepaling sê meer oor die werkwoord:\n• wanneer? (tyd): gister, môre, ná skool\n• waar? (plek): buite, in die tuin\n• hoe? (wyse): vinnig, saggies\n\n\'n Byvoeglike bepaling sê watter soort \'n selfstandige naamwoord dit is: die groot hond, \'n rooi bus. Bepalings kan jy weglaat, en die sin bly \'n sin.`,
      { pic: 'building-construction' },
    ),
    pg(
      'Die sin onder die vergrootglas',
      `Kyk na die sin op die prent: Die kat eet die vis in die kombuis.\n\nDie kat: onderwerp (wie eet?). eet: gesegde. die vis: voorwerp (wat eet die kat?). in die kombuis: bepaling van plek (waar?).\n\nProbeer self \'n kort sin uitbrei. "Die kat slaap" word "Die ou kat slaap vandag op die mat." Nou is daar \'n byvoeglike bepaling, \'n bepaling van tyd en een van plek.`,
      {
        diagram: dg(SINSTROOK, [
          ['ond', 54, 132, 'Onderwerp', 'Vra: wie of wat eet? Die kat. Dit is waaroor die sin gaan.'],
          ['ges', 139, 132, 'Gesegde', 'Die werkwoord: dit sê wat die onderwerp doen.'],
          ['vw', 221, 132, 'Voorwerp', 'Vra: wat eet die kat? Die vis. Dit ondergaan die handeling.'],
          ['plek', 331, 132, 'Bepaling van plek', 'Vra: waar eet die kat? In die kombuis.'],
        ]),
      },
    ),
  ],
  [
    k(1, `Wat is die onderwerp in "Pieter lees \'n boek"?`, 'Pieter', ['lees', `\'n boek`, 'boek'], 'Wie lees? Pieter. Hy is die onderwerp.'),
    k(1, 'Watter woord in "Die hond blaf" is die gesegde?', 'blaf', ['Die', 'hond', 'Die hond'], 'Die gesegde bevat die werkwoord: wat doen die hond? Hy blaf.'),
    k(1, 'Watter vraag help jou om die onderwerp te vind?', 'Wie of wat doen dit?', ['Waar presies gebeur dit?', 'Wanneer gebeur dit?', 'Op watter wyse gebeur dit?'], 'Die onderwerp is die wie of wat van die werkwoord.'),
    k(1, 'Op watter vraag antwoord \'n bywoordelike bepaling van plek?', 'Waar?', ['Wanneer?', 'Hoe?', 'Wie?'], 'Plek vertel waar iets gebeur.'),
    k(2, 'Wat is die voorwerp in "Sipho skop die bal"?', 'die bal', ['Sipho', 'skop', 'Sipho skop'], 'Wat skop Sipho? Die bal.'),
    k(2, 'In "Die kinders speel buite" is "buite" \'n bepaling van ...', 'plek', ['tyd', 'wyse', 'die onderwerp'], 'Buite sê waar hulle speel.'),
    k(2, 'In "Môre gaan ons Kaapstad toe" is "môre" \'n bepaling van ...', 'tyd', ['plek', 'wyse', 'die voorwerp'], 'Môre sê wanneer.'),
    k(2, 'In "Lerato sing mooi" is "mooi" \'n bepaling van ...', 'wyse', ['tyd', 'plek', 'die onderwerp'], 'Mooi sê hoe sy sing.'),
    k(2, 'Watter sin het \'n voorwerp?', 'Pa braai vleis.', ['Die son skyn.', 'Die kinders slaap.', 'Dit reën.'], 'Wat braai Pa? Vleis. In die ander sinne ondergaan niks iets nie.'),
    k(2, 'Watter woord in "Die rooi bus ry vinnig" is die byvoeglike bepaling?', 'rooi', ['bus', 'ry', 'vinnig'], 'Rooi sê watter soort bus dit is. Vinnig sê hoe die bus ry.'),
    k(3, 'Watter deel van "Ná skool kuier Anna by haar ouma" is die bepaling van plek?', 'by haar ouma', ['Ná skool', 'Anna kuier', 'kuier by haar'], 'Waar kuier sy? By haar ouma. "Ná skool" is tyd.'),
    k(3, 'Wat is die onderwerp in "Elke Saterdag besoek my oupa die mark"?', 'my oupa', ['Elke Saterdag', 'die mark', 'besoek'], 'Wie besoek? My oupa.'),
    k(3, 'Wat is die voorwerp in "Anna eet gister \'n groot appel"?', `\'n groot appel`, ['Anna eet', 'gister eet', 'Anna eet gister'], 'Wat eet Anna? \'n Groot appel. Gister is tyd.'),
    k(3, 'Watter sin brei "Die kat slaap" uit met \'n bepaling van plek?', 'Die kat slaap op die mat.', ['Die swart kat slaap diep.', 'Die kat slaap vandag lank.', 'Die kat slaap baie sag.'], 'Op die mat sê waar. Swart is byvoeglik, vandag is tyd en sag is wyse.'),
    k(3, 'Watter sin het geen voorwerp nie?', 'Die baba slaap.', ['Ma bak \'n koek.', 'Pa gooi die bal.', 'Ek lees \'n storie.'], 'By slaap ondergaan niks iets nie.'),
    k(3, 'Watter groep woorde is \'n volledige sin met \'n onderwerp en \'n gesegde?', 'Die voëls sing.', ['Die mooi voëls in die boom.', 'Sing soos \'n klok.', 'Wanneer die son opkom.'], 'Net "Die voëls sing" het albei dele; die res is los woordgroepe.'),
    k(4, 'Wat is die bepaling van tyd in "Die vissermanne vang soggens vis in die see"?', 'soggens', ['vis', 'in die see', 'vissermanne'], 'Soggens sê wanneer. "In die see" is plek en "vis" die voorwerp.'),
    k(4, '"Pieter slaan Sipho" word "Sipho slaan Pieter". Wat het verander?', 'Die onderwerp en voorwerp het omgeruil, so wie slaan het verander.', ['Niks het verander nie, want al die woorde is nog daar.', 'Net die gesegde het verander, want die werkwoord is anders.', 'Die sin het nou \'n bepaling van plek wat voorheen nie daar was nie.'], 'Woordorde bepaal wie die onderwerp is.'),
    k(4, 'Watter vraag vind die voorwerp van "Die leeu jaag die bok"?', 'Wat jaag die leeu?', ['Wie jaag die bok?', 'Waar jaag die leeu?', 'Hoe jaag die leeu?'], '"Wie jaag die bok?" soek die onderwerp. Die voorwerp antwoord op wat jaag die leeu: die bok.'),
    k(4, 'Hoeveel bywoordelike bepalings het "Die klein seuntjie loop vanoggend stadig skool toe"?', 'Drie', ['Een', 'Twee', 'Vier'], 'Vanoggend (tyd), stadig (wyse), skool toe (plek). "Klein" is \'n byvoeglike bepaling.'),
    k(4, 'In watter sin is "vinnig(e)" \'n byvoeglike bepaling?', 'Die vinnige trein ry verby.', ['Die trein ry vinnig verby.', 'Hy hardloop vinnig na die huis.', 'Sy skryf vinnig in haar boek.'], 'Slegs in die eerste sê dit watter soort trein dit is.'),
    k(5, 'Wat is die onderwerp in "Die koek bak Ma elke Sondag"?', 'Ma', ['Die koek', 'elke Sondag', 'bak'], 'Vra: wie bak? Ma. Die koek is die voorwerp, al staan dit voor.'),
    k(5, 'Watter twee woordgroepe kan jy uit "Die kat slaap vandag op die mat" weglaat sonder dat dit ophou om \'n sin te wees?', 'vandag en op die mat', ['Die kat en slaap vandag', 'Die kat en op die mat', 'slaap en op die mat'], 'Bepalings kan weggelaat word. Sonder onderwerp en gesegde is daar geen sin nie.'),
    k(5, 'Brei "Anna sing" uit met \'n bepaling van wyse en \'n bepaling van plek, sonder om die onderwerp te verander.', 'Anna sing lekker in die bad.', ['Anna en Lerato sing saam vanmiddag.', 'Die mooi jong Anna sing vanaand.', 'Anna sing \'n liedjie vir haar ouma.'], 'Lekker is wyse en in die bad is plek. Die ander sinne verander die onderwerp of voeg \'n voorwerp of byvoeglike bepaling by.'),
  ],
);

// ───────────── 32: saamgestelde en veelvoudige sinne ─────────────
const SINBLOKKE = `
${box(10, 30, 150, 50, '#bfe8c4')}
${box(240, 30, 150, 50, '#bfe8c4')}
<g stroke="#333" stroke-width="3" fill="#fff"><path d="M160 55 H240" fill="none"/><circle cx="200" cy="55" r="14"/></g>
${box(100, 160, 200, 60, '#bfe8c4')}
${box(190, 235, 130, 44, '#ffd3a3')}
<path d="M250 220 V235" stroke="#333" stroke-width="3"/>`;

const U32 = un(
  'afrikaans-saamgestelde-sinne',
  ['Saamgestelde en veelvoudige sinne', 'Compound and complex sentences'],
  ['Een sin, twee werkwoorde, drie verskillende soorte. Kan jy hulle uitken?', 'Join sentences and find the clauses.'],
  'link',
  ['9-11'],
  [
    pg(
      'Een hoofsin of meer',
      `\'n Hoofsin kan alleen as \'n sin staan. "Die son skyn" is \'n hoofsin. In \'n enkelvoudige sin is daar net een hoofsin, met een werkwoord.\n\nAs jy meer as een hoofsin het, kry jy \'n saamgestelde sin. Dit is dus \'n sin met meer as een hoofsin.`,
      { pic: 'sun' },
    ),
    pg(
      'Saamgestelde sinne: en, maar, of, want',
      `Twee hoofsinne kan met \'n voegwoord verbind word: en, maar, of en want.\n\nEk wil swem, maar die water is yskoud.\nPa braai vleis en Ma maak slaai.\nOns bly tuis, want dit reën.\n\nElke deel kan nog alleen staan, en die werkwoord bly op sy gewone plek, as tweede woordgroep in elke deel.`,
      { pic: 'link', fun: 'Die voegwoord "want" gee \'n rede, maar "omdat" gee dit ook. Net die woordorde verskil: "want ek is moeg", maar "omdat ek moeg is".' },
    ),
    pg(
      'Veelvoudige sinne: hoofsin en bysin',
      `\'n Bysin kan nie alleen staan nie. Dit hang aan \'n hoofsin vas en begin met woorde soos omdat, dat, toe, as, terwyl, nadat of voordat.\n\nAnna is moeg, omdat sy laat geslaap het.\n\nHier is "omdat sy laat geslaap het" \'n bysin. Let op: die werkwoord staan aan die einde van die bysin. \'n Sin met \'n hoofsin en een of meer bysinne is \'n veelvoudige sin.`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'Hoe ken jy die soort?',
      `Hier is \'n kort plan.\n1. Tel die werkwoorde.\n2. Net een? Dan is dit \'n enkelvoudige sin.\n3. Kan elke deel alleen staan en word dit met en, maar, of of want verbind? Saamgestelde sin.\n4. Is daar \'n deel wat nie alleen kan staan nie, met die werkwoord heel laaste? Dit is \'n bysin: veelvoudige sin.\n\nKyk na die prentjie: twee groen blokke langs mekaar, of \'n groen blok met \'n oranje blok onder.`,
      {
        diagram: dg(SINBLOKKE, [
          ['h1', 85, 55, 'Hoofsin', 'Kan alleen as \'n sin staan: Ek wil swem.'],
          ['vw', 200, 55, 'Voegwoord', 'Verbind twee hoofsinne: en, maar, of, want.'],
          ['h2', 315, 55, 'Tweede hoofsin', 'Staan ook alleen: die water is yskoud.'],
          ['h3', 200, 190, 'Hoofsin', 'Die sin wat die bysin dra: Anna is moeg.'],
          ['by', 255, 257, 'Bysin', 'Hang aan die hoofsin: omdat sy laat geslaap het. Werkwoord laaste.'],
        ]),
      },
    ),
    pg(
      'Kort en lank',
      `Goeie skrywers meng kort en lang sinne. Net kort sinne klink asof \'n robot praat. Net lang sinne maak \'n leser moeg.\n\nKort: Dit reën. Lank: Toe die eerste druppels op die sinkdak val, het die hond onder die stoep ingekruip, want hy is bang vir donderweer.\n\nDie lang sin het drie hoofsinne en bysinne. Maar lank beteken nie veelvoudig nie. \'n Enkelvoudige sin kan ook lank wees as hy net een werkwoord het.`,
      { pic: 'cloud-with-rain' },
    ),
  ],
  [
    k(1, 'Hoeveel hoofsinne het \'n saamgestelde sin?', 'Meer as een', ['Net een', 'Nul', 'Een hoofsin en een bysin'], 'Saamgestelde sin: meer as een hoofsin.'),
    k(1, 'Watter woord kan twee hoofsinne verbind?', 'maar', ['omdat', 'toe', 'terwyl'], 'En, maar, of en want verbind hoofsinne.'),
    k(1, '"Die son skyn" is \'n ...', 'enkelvoudige sin', ['saamgestelde sin', 'veelvoudige sin', 'bysin'], 'Een werkwoord, een hoofsin.'),
    k(1, 'Wat is waar van \'n bysin?', 'Dit kan nie alleen as sin staan nie.', ['Dit kan altyd as \'n volledige sin alleen staan.', 'Dit het nooit \'n werkwoord, net \'n onderwerp.', 'Dit begin altyd met die woord "en" of "maar".'], 'Dit hang aan \'n hoofsin vas.'),
    k(2, 'Watter soort sin is "Ek wil swem, maar die water is yskoud"?', 'saamgestelde sin', ['enkelvoudige sin', 'veelvoudige sin', 'bysin'], 'Twee hoofsinne met "maar" verbind.'),
    k(2, 'Hoeveel hoofsinne het "Pa braai vleis en Ma maak slaai"?', 'Twee', ['Een', 'Drie', 'Nul'], 'Pa braai vleis, Ma maak slaai: elkeen kan alleen staan.'),
    k(2, 'Watter soort sin is "Ons bly binne, omdat dit reën"?', 'veelvoudige sin', ['enkelvoudige sin', 'saamgestelde sin', 'vraagsin'], '"Omdat dit reën" is \'n bysin.'),
    k(2, 'Wat is die bysin in "Anna is moeg, omdat sy laat geslaap het"?', 'omdat sy laat geslaap het', ['Anna is moeg, omdat', 'sy laat geslaap het', 'Anna is moeg, omdat sy laat'], 'Die bysin begin by die voegwoord en eindig met die werkwoord.'),
    k(2, 'Watter sin is \'n saamgestelde sin?', 'Ek hou van piesangs, maar my suster hou van pere.', ['Ek eet piesangs elke dag, omdat dit baie gesond is.', 'Die piesangs in die mandjie is lekker geel en groot.', 'Terwyl ek my piesang eet, lees my suster haar boek.'], 'Twee hoofsinne met "maar".'),
    k(2, 'Watter woord begin \'n bysin?', 'toe', ['en', 'maar', 'want'], 'En, maar en want verbind hoofsinne.'),
    k(3, 'Verbind "Ek wou gaan swem. Dit het begin reën." met "maar".', 'Ek wou gaan swem, maar dit het begin reën.', ['Ek wou gaan swem, omdat dit begin reën het.', 'Ek wou gaan swem, of dit het begin reën.', 'Ek wou gaan swem, want dit het begin reën.'], 'Die twee dele staan teenoor mekaar, dus pas "maar".'),
    k(3, 'Watter sin het die werkwoord reg geplaas?', 'Ek weet dat hy môre kom.', ['Ek weet dat hy kom môre.', 'Ek weet hy dat môre kom.', 'Ek weet dat kom hy môre.'], 'In die bysin met "dat" staan die werkwoord heel laaste.'),
    k(3, 'Wat is die hoofsin in "Sy lees terwyl ek kook"?', 'Sy lees', ['terwyl ek kook', 'Sy lees terwyl', 'ek kook'], '"Terwyl ek kook" is die bysin.'),
    k(3, 'Watter sin is veelvoudig?', 'Toe die klok lui, het die kinders klas toe gegaan.', ['Die klok lui en al die kinders gaan dadelik klas toe.', 'Die kinders gaan almal vinnig na hul klaskamers toe.', 'Die klok lui hard, maar niemand in die skool hoor dit nie.'], '"Toe die klok lui" is \'n bysin.'),
    k(3, 'Watter sin het die werkwoord reg geplaas?', 'Ek is bly, omdat my pa gekom het.', ['Ek is bly, omdat my pa het gekom.', 'Ek is bly, omdat het my pa gekom.', 'Ek is bly, omdat gekom my pa het.'], 'In \'n bysin kom "het" saam met die deelwoord heel laaste.'),
    k(3, 'Wat is die bysin in "Ek sal kom as dit nie reën nie"?', 'as dit nie reën nie', ['Ek sal kom as dit', 'dit nie reën nie', 'Ek sal kom as dit nie'], 'Die bysin begin by "as".'),
    k(4, 'Waarom is "Ek bly tuis, want ek is siek" \'n saamgestelde en nie \'n veelvoudige sin nie?', '"Want" verbind twee hoofsinne wat alleen kan staan.', ['Dit het \'n komma, en dit maak elke sin saamgesteld.', 'Elke deel het meer as twee woorde, en dit maak dit saamgesteld.', '"Want" is \'n werkwoord wat albei dele aan mekaar bind.'], 'Albei dele is hoofsinne, en die werkwoord bly tweede.'),
    k(4, 'Watter sin is veelvoudig met twee bysinne?', 'Toe ek wakker word, het ek gesien dat dit sneeu.', ['Ek het wakker geword en dit het gesneeu.', 'Dit het gesneeu.', 'Ek het wakker geword, maar ek het in die bed gebly.'], '"Toe ek wakker word" en "dat dit sneeu" is albei bysinne.'),
    k(4, 'Watter sin sê dieselfde as "Omdat dit warm was, het ons gaan swem"?', 'Ons het gaan swem, omdat dit warm was.', ['Ons het gaan swem, maar dit was warm.', 'Dit was warm, omdat ons gaan swem het.', 'Ons het gaan swem, of dit was warm.'], 'Die rede (warm) en die gevolg (swem) bly dieselfde.'),
    k(4, 'Watter sin het die woordorde reg wanneer die bysin eerste staan?', 'Toe ek aankom, het my ouma gelag.', ['Toe ek aankom, my ouma het gelag.', 'Toe ek aankom, het gelag my ouma.', 'Toe ek aankom my ouma gelag het.'], 'Na die bysin kom die werkwoord van die hoofsin dadelik.'),
    k(4, 'Watter sin is enkelvoudig, al is dit lank?', 'Die groot grys olifant in die wildtuin drink elke middag water.', ['Die olifant in die wildtuin drink water, want dit is baie warm vandag.', 'Toe die son agter die berge gesak het, het die olifant gedrink.', 'Die olifant drink water by die rivier en sy kalf speel in die modder.'], 'Net een werkwoord (drink), dus een hoofsin.'),
    k(5, 'Hoeveel hoofsinne en bysinne het "Ons het gestop, want die pad was toe, en die bestuurder het gesê dat ons moes wag"?', 'Drie hoofsinne en een bysin', ['Twee hoofsinne en twee bysinne', 'Vier hoofsinne', 'Een hoofsin en drie bysinne'], 'Ons het gestop; want die pad was toe; en die bestuurder het gesê: drie hoofsinne. "Dat ons moes wag" is die bysin.'),
    k(5, 'Skryf "Sy het gelag, want hy het \'n grap gemaak" met "omdat".', 'Sy het gelag omdat hy \'n grap gemaak het.', ['Sy het gelag omdat hy het \'n grap gemaak.', 'Sy het gelag omdat hy \'n grap gemaak.', 'Sy het gelag, want hy \'n grap gemaak het.'], 'In die bysin met "omdat" gaan die werkwoord heel agter.'),
    k(5, 'Hoe kan jy \'n bysin van \'n hoofsin onderskei sonder om na die voegwoord te kyk?', 'Die werkwoord staan laaste en dit kan nie alleen staan nie.', ['Dit het altyd \'n komma voor en \'n punt aan die einde van die sin.', 'Dit is altyd langer as die hoofsin en kom altyd eerste in die sin.', 'Dit het geen onderwerp nie en bevat net \'n werkwoord in die sin.'], 'Dit is die twee kenmerke van \'n bysin.'),
  ],
);

// ───────────── 33: direkte en indirekte rede en dialoog ─────────────
const REDE = `
<path d="M20 60 Q20 30 60 30 H170 Q210 30 210 60 V110 Q210 140 170 140 H110 L80 180 L84 140 H60 Q20 140 20 110Z" fill="#fff6c9" stroke="#333" stroke-width="3"/>
<g fill="#333"><path d="M45 55 q0 -14 14 -14 v6 q-6 0 -6 8 h6 v14 h-14z"/><path d="M70 55 q0 -14 14 -14 v6 q-6 0 -6 8 h6 v14 h-14z"/></g>
<path d="M215 85 H255" stroke="#333" stroke-width="4" fill="none"/><path d="M245 72 L260 85 L245 98" stroke="#333" stroke-width="4" fill="none"/>
${box(268, 50, 124, 70, '#cfe8ff')}
<g stroke="#333" stroke-width="2" fill="none"><path d="M30 215 H370"/><path d="M30 245 H300"/><path d="M30 275 H340"/></g>`;

const U33 = un(
  'afrikaans-direkte-indirekte-rede',
  ['Direkte en indirekte rede en dialoog', 'Direct and indirect speech and dialogue'],
  ['Skryf op wat iemand gesê het, woord vir woord of in jou eie woorde.', 'Direct and reported speech.'],
  'left-speech-bubble',
  ['6-8', '9-11'],
  [
    pg(
      'Direkte rede',
      `As jy presies skryf wat iemand gesê het, gebruik jy direkte rede. Die gesproke woorde kom tussen aanhalingstekens.\n\n"Ek is moeg," sê Pieter.\n\nOp die prent is die praatborrel die direkte rede. Die woorde "sê Pieter" wys wie praat. Hulle staan buite die aanhalingstekens.`,
      { pic: 'speaking-head' },
    ),
    pg(
      'Die leestekens van direkte rede',
      `Staan die gesproke woorde eerste, kom daar \'n komma voor die sluit-aanhalingsteken: "Ek is moeg," sê Pieter.\n\nStaan die sê-deel eerste, kom daar \'n dubbelpunt en die gesproke woorde begin met \'n hoofletter: Pieter sê: "Ek is moeg."\n\nWord die sê-deel in die middel gesit, begin die tweede stuk met \'n kleinletter as dit dieselfde sin voortsit: "Ek is moeg," sê Pieter, "en ek wil gaan slaap."`,
      { pic: 'writing-hand' },
    ),
    pg(
      'Indirekte rede',
      `In indirekte rede vertel jy wat iemand gesê het in jou eie sin. Daar is geen aanhalingstekens nie.\n\nDirek: Pieter sê: "Ek is moeg."\nIndirek: Pieter sê dat hy moeg is.\n\nWat verander? Daar kom \'n verbindingswoord (dat), "ek" word "hy" omdat Pieter die spreker is, en die werkwoord skuif na die einde van die bysin.`,
      {
        diagram: dg(REDE, [
          ['borrel', 115, 80, 'Praatborrel', 'Hier staan die presiese woorde: direkte rede.'],
          ['aanhaling', 65, 50, 'Aanhalingstekens', 'Hulle wys waar die gesproke woorde begin en eindig.'],
          ['pyl', 240, 85, 'Omskakeling', 'Direkte rede word indirekte rede: dat, ander voornaamwoord, werkwoord laaste.'],
          ['indirek', 330, 85, 'Indirekte rede', 'Pieter sê dat hy moeg is: geen aanhalingstekens.'],
        ]),
      },
    ),
    pg(
      'Vrae en bevele',
      `Ook vrae en bevele kan indirek word.\n\nVraag: Pa vra vir Sipho: "Is jy gereed?" word Pa vra vir Sipho of hy gereed is. Gebruik "of" by ja-nee-vrae en \'n vraagwoord (waar, wie, wanneer) by ander vrae: Ma vra waar die bus is.\n\nBevel: Ma sê vir Anna: "Ruim jou kamer op." word Ma sê dat Anna haar kamer moet opruim. Hier kry ons "moet".`,
      { pic: 'thought-balloon' },
    ),
    pg(
      'Dialoog en toneelteks',
      `\'n Dialoog is \'n gesprek tussen mense. In \'n toneelteks skryf jy nie aanhalingstekens nie. Voor elke reël staan die naam van die spreker en \'n dubbelpunt, en elke spreker kry \'n nuwe reël.\n\nTumelo: Waar is my hoed?\nMa: Op die bank.\nTumelo (kyk rond): Ek sien dit nie.\n\nAanwysings vir die akteur, soos (kyk rond), staan tussen hakies.`,
      { pic: 'performing-arts', fun: 'In \'n draaiboek vir \'n rolprent of TV-program is die naam van die spreker ook bo elke gesprekslyn gesit, net soos hier.' },
    ),
  ],
  [
    k(1, 'Wat gebruik ons om direkte rede aan te dui?', 'aanhalingstekens', ['\'n kappie bo die letter', 'hakies om die woorde', '\'n koppelteken tussenin'], 'Die gesproke woorde staan tussen aanhalingstekens.'),
    k(1, 'Watter sin is indirekte rede?', 'Pieter sê dat hy moeg is.', ['"Ek is moeg," sê Pieter.', 'Pieter sê: "Ek is moeg."', '"Is jy moeg?" vra Pieter.'], 'Geen aanhalingstekens nie, en "dat" verbind.'),
    k(1, 'Watter woord begin gewoonlik die indirekte rede van \'n stelling?', 'dat', ['of', 'toe', 'want'], 'Pieter sê dat ...'),
    k(1, 'In \'n toneelteks staan voor elke reël ...', 'die spreker se naam en \'n dubbelpunt', ['aanhalingstekens voor en na die naam', 'die datum van die toneel en \'n kappie', '\'n kappie en die naam van die skrywer'], 'So weet die akteur wie praat.'),
    k(2, 'Watter sin is korrek gepunktueer?', '"Ek is honger," sê Lerato.', ['"Ek is honger" sê Lerato.', '"Ek is honger." sê Lerato.', 'Ek is honger, sê Lerato.'], 'Komma voor die sluit-aanhalingsteken as die sê-deel volg.'),
    k(2, 'Skryf indirek: Sipho sê: "Ek hou van sokker."', 'Sipho sê dat hy van sokker hou.', ['Sipho sê dat ek van sokker hou.', 'Sipho sê dat hy hou van sokker.', 'Sipho sê hy van dat sokker hou.'], '"Ek" word "hy", en die werkwoord kom laaste.'),
    k(2, 'Waarom is "ek" in \'n indirekte sin oor Anna verander na "sy"?', 'Die voornaamwoord moet by Anna pas.', ['Omdat dit \'n bevel is en nie \'n vraag nie.', 'Omdat die werkwoord in \'n bysin laaste kom.', 'Omdat dit nou \'n vraag oor Anna is.'], '"Ek" is die woord van die spreker; nou praat \'n ander persoon oor haar.'),
    k(2, 'Waar staan die werkwoord in \'n indirekte sin na "dat"?', 'Heel laaste in die bysin', ['Voor "dat" in die sin', 'Net ná "dat" in die bysin', 'Op enige plek in die bysin'], 'Dit is die bysin-woordorde.'),
    k(2, 'In "Tumelo: Waar is my hoed? Ma: Op die bank." wie antwoord?', 'Ma', ['Tumelo', 'Die hoed', 'Niemand'], 'Elke reël begin met die naam van die spreker.'),
    k(2, 'Waar skryf jy \'n aanwysing soos "(lag)" in \'n toneelteks?', 'Tussen hakies', ['Tussen aanhalingstekens', 'Ná \'n dubbelpunt sonder leestekens', 'Met \'n kappie'], 'Aanwysings vir die akteur staan tussen hakies.'),
    k(3, 'Skryf indirek: Pa vra vir Sipho: "Is jy gereed?"', 'Pa vra vir Sipho of hy gereed is.', ['Pa vra vir Sipho dat hy gereed is.', 'Pa vra vir Sipho of hy is gereed.', 'Pa vra vir Sipho is hy gereed.'], 'Ja-nee-vrae word met "of" ingelei en die werkwoord kom laaste.'),
    k(3, 'Skryf indirek: Ma sê vir Anna: "Ruim jou kamer op."', 'Ma sê dat Anna haar kamer moet opruim.', ['Ma sê dat Anna jou kamer moet opruim.', 'Ma sê dat Anna haar kamer opgeruim het.', 'Ma sê dat Anna moet haar kamer opruim.'], '\'n Bevel word "moet", "jou" word "haar", en die werkwoord kom laaste.'),
    k(3, 'Watter sin het die aanhalingstekens reg?', 'Die juffrou sê: "Ons gaan nou lees."', ['Die juffrou sê, "ons gaan nou lees."', 'Die juffrou sê "ons gaan nou lees".', 'Die juffrou "sê:" Ons gaan nou lees.'], 'Dubbelpunt, aanhalingsteken, hoofletter by die eerste gesproke woord.'),
    k(3, 'Hoe weet jy dat "Thabo vra waar sy skoene is" indirekte rede is?', 'Daar is geen aanhalingstekens nie; die werkwoord staan laaste.', ['Dit het \'n vraagteken aan die einde, wat indirekte rede wys.', 'Dit begin met \'n hoofletter en eindig met \'n punt, soos alle sinne.', 'Thabo se naam kom voor, en dit wys dat dit iemand se woorde is.'], 'Indirekte vrae eindig met \'n punt, nie \'n vraagteken nie.'),
    k(3, 'Pieter vra: "Kom jy saam?" Indirek: Pieter vra ___ ek saamkom.', 'of', ['dat', 'want', 'toe'], 'Ja-nee-vrae word met "of" indirek.'),
    k(3, 'Hoeveel keer praat Lerato in: Sipho: Hallo! Lerato: Hallo, Sipho. Sipho: Kom ons speel. Lerato: Goed.', 'Twee keer', ['Een keer', 'Drie keer', 'Vier keer'], 'Elke "Lerato:" begin \'n nuwe reël.'),
    k(4, 'Wat is nodig as die sê-deel eerste staan: Pieter sê ___ "Ek is moeg."', 'dubbelpunt en hoofletter by Ek', ['komma en kleinletter by ek', 'punt en kleinletter by die woord ek', 'kappie en hoofletter by die woord Ek'], 'Pieter sê: "Ek is moeg."'),
    k(4, 'Watter direkte vraag word indirek: Ma wil weet waar Tumelo woon?', 'Ma vra: "Waar woon Tumelo?"', ['Ma sê: "Tumelo woon hier."', 'Ma sê: "Waar is Tumelo?"', 'Ma vra: "Is dit Tumelo se huis?"'], 'Die vraagwoord "waar" bly dieselfde.'),
    k(4, 'Skryf direk: Anna sê dat sy sal kom.', 'Anna sê: "Ek sal kom."', ['Anna sê: "Sy sal kom."', 'Anna sê: "Jy sal kom."', 'Anna sê "dat sy kom."'], 'In direkte rede praat Anna self: "ek".'),
    k(4, 'Watter sin het die sê-deel reg in die middel?', '"Ek is moeg," sê Pieter, "en ek wil gaan slaap."', ['"Ek is moeg," sê Pieter, "En ek wil gaan slaap."', '"Ek is moeg" sê Pieter "en ek wil gaan slaap."', '"Ek is moeg, sê Pieter, en ek wil gaan slaap."'], 'Dieselfde sin gaan voort, dus \'n kleinletter na die komma.'),
    k(4, 'Watter reël is reg vir \'n toneelteks?', 'Sipho (kyk rond): Waar is die bal?', ['Sipho: "Waar is die bal?" (kyk rond)', '(Sipho) kyk rond: Waar is die bal?', 'Sipho Waar is die bal, kyk rond?'], 'Naam, aanwysing tussen hakies, dubbelpunt, dan die woorde sonder aanhalingstekens.'),
    k(5, 'Skryf indirek: Pa sê vir ons: "Moenie daar speel nie."', 'Pa sê dat ons nie daar moet speel nie.', ['Pa sê dat ons daar moet gaan speel nou.', 'Pa sê of ons daar moet speel nie.', 'Pa sê dat moenie ons daar speel nie.'], 'Die verbod word "moet nie", met die werkwoord laaste.'),
    k(5, 'Tumelo vra vir sy ma: "Mag ek by Sipho gaan speel?" Sy antwoord: "Eers jou huiswerk." Watter indirekte weergawe is reg?', 'Tumelo vra of hy by Sipho mag gaan speel, maar sy ma sê dat hy eers sy huiswerk moet doen.', ['Tumelo vra of ek by Sipho mag gaan speel, maar sy ma sê hy moet eers jou huiswerk doen.', 'Tumelo vra dat hy by Sipho mag gaan speel, maar sy ma sê of hy eers sy huiswerk doen.', 'Tumelo vra of hy mag by Sipho gaan speel, maar sy ma sê dat eers hy sy huiswerk doen moet.'], '"Mag ek" word "of hy mag", die bevel word "moet", en die voornaamwoorde pas by Tumelo.'),
    k(5, 'Lerato sê vir Anna: "Ek sal jou help." Kies die regte voornaamwoorde: Lerato sê vir Anna dat ...', 'sy haar sal help', ['ek haar sal help', 'sy jou sal help', 'ek jou sal help'], 'Sy is Lerato, haar is Anna: die persone verander van gesig.'),
  ],
);

// ───────────── 34: idiome en spreekwoorde ─────────────
const KAT = `
<path d="M110 130 C60 140 50 230 90 270 C130 290 230 290 270 270 C310 230 300 140 250 130 Z" fill="#e8cf9c" stroke="#333" stroke-width="3"/>
<path d="M105 130 Q180 160 255 130" fill="none" stroke="#333" stroke-width="3"/>
<g stroke="#333" stroke-width="2.5"><path d="M130 130 L140 90 L165 118Z" fill="#ffd9a8"/><path d="M215 118 L240 90 L250 130Z" fill="#ffd9a8"/></g>
<ellipse cx="190" cy="130" rx="55" ry="28" fill="#ffd9a8" stroke="#333" stroke-width="2.5"/>
<g fill="#333"><circle cx="172" cy="124" r="4"/><circle cx="208" cy="124" r="4"/></g>
<path d="M184 134 L196 134 L190 141Z" fill="#f48fb1"/>
<path d="M300 150 H340" stroke="#333" stroke-width="4"/><path d="M330 138 L345 150 L330 162" stroke="#333" stroke-width="4" fill="none"/>
${box(350, 110, 44, 80, '#cfe8ff')}`;

const U34 = un(
  'afrikaans-idiome-spreekwoorde',
  ['Idiome en spreekwoorde', 'Idioms and proverbs'],
  ['Wanneer reën dit pypestele? Leer wat Afrikaanse uitdrukkings regtig beteken.', 'What Afrikaans sayings really mean.'],
  'cat-face',
  ['6-8', '9-11'],
  [
    pg(
      'Wat is \'n idioom?',
      `\'n Idioom (idiomatiese uitdrukking) is \'n groep woorde wat iets anders beteken as wat die woorde afsonderlik sê. Jy kan dit nie woord vir woord uitlê nie.\n\n"Dit reën pypestele" beteken nie dat daar pype uit die lug val nie. Dit beteken dat dit baie hard reën.\n\nDie betekenis van \'n idioom staan vas. Jy kan nie die woorde sommer verander nie: "Dit reën bessiestele" is nie \'n idioom nie.`,
      { pic: 'cloud-with-rain' },
    ),
    pg(
      'Idiome met hul betekenis',
      `Hier is \'n paar bekende idiome.\n• die kat uit die sak laat: \'n geheim per ongeluk verklap\n• die spyker op die kop slaan: presies die regte ding sê\n• die bul by die horings pak: \'n moeilike saak dapper aanpak\n• \'n storm in \'n glas water: baie ophef oor iets klein\n• met die deur in die huis val: sê wat jy wil sê sonder om eers te inlei\n• soos \'n vis in die water wees: heeltemal tuis voel`,
      {
        pic: 'cat-face',
        diagram: dg(KAT, [
          ['sak', 180, 230, 'Die sak', 'Dit is die letterlike prent: \'n kat in \'n sak.'],
          ['kat', 190, 120, 'Die kat', 'Die kat staan vir die geheim wat verborge was.'],
          ['pyl', 320, 150, 'Van letterlik na figuurlik', 'Ons dink aan die prent, maar die betekenis is iets anders.'],
          ['bet', 372, 150, 'Figuurlike betekenis', 'Die geheim is uit: iemand het dit per ongeluk vertel.'],
        ]),
      },
    ),
    pg(
      'Hoe werk jy \'n idioom uit?',
      `Kyk na die res van die gesprek of die storie. Wat gebeur daar?\n\n"Pieter het gesê die toets was maklik. Maar toe Anna se punte kom, het hy die kat uit die sak gelaat: hy het glad nie geleer nie." Pieter het sy geheim verklap.\n\nAs jy nie \'n kat en \'n sak in die storie vind nie, is die uitdrukking figuurlik bedoel. Soek dan die betekenis wat by die situasie pas.`,
      { pic: 'thinking-face' },
    ),
    pg(
      'Spreekwoorde',
      `\'n Spreekwoord is \'n kort, bekende sêding wat \'n wysheid vertel. Dit leer ons iets oor die lewe.\n• Oefening maak meester: as jy aanhou oefen, word jy goed.\n• Beter laat as nooit: dit is beter om iets laat te doen as glad nie.\n• Haastige spoed is selde goed: as jy te haastig is, maak jy foute.\n• Waar rook is, is vuur: gerugte het gewoonlik \'n rede.\n• Twee koppe is beter as een: saamdink help.`,
      { pic: 'light-bulb' },
    ),
    pg(
      'Gebruik hulle slim',
      `Idiome en spreekwoorde maak ons taal kleurryk, maar gebruik hulle met sorg.\n• Kies een wat by die situasie pas.\n• Moenie te veel in een sin gebruik nie.\n• Verander nie die woorde nie.\n\nStel jou voor: Lerato verloor haar toets en moet dit weer skryf. Haar ouma sê: "Aanhouer wen." Dit pas, want sy moet bly probeer.`,
      { pic: 'speech-balloon', fun: 'Ons sê "dit reën pypestele", maar in ander tale reën dit katte en honde. Elke taal het sy eie beelde.' },
    ),
  ],
  [
    k(1, 'Wat is \'n idioom?', 'Woorde wat saam figuurlik iets anders beteken', ['\'n Woord wat twee verskillende betekenisse het', '\'n Sin wat geen werkwoord of onderwerp het', '\'n Lang storie met \'n boodskap vir kinders'], 'Die betekenis van die hele groep woorde is nie die som van die woorde nie.'),
    k(1, 'Wat beteken "Dit reën pypestele"?', 'Dit reën baie hard.', ['Daar val pype uit die lug.', 'Dit reën net \'n bietjie.', 'Dit het opgehou reën.'], 'Pypestele is \'n beeld vir dik strale reën.'),
    k(1, 'Watter spreekwoord beteken: aanhou oefen maak jou goed?', 'Oefening maak meester.', ['Beter laat as nooit.', 'Twee koppe is beter as een.', 'Waar rook is, is vuur.'], 'Meester word jy deur te oefen.'),
    k(1, 'Wat beteken "die kat uit die sak laat"?', '\'n Geheim per ongeluk verklap', ['\'n Kat uit \'n sak laat spring', '\'n Sak oopmaak wat toe moes bly', '\'n Dier help ontvlug uit die hok'], 'Die geheim kom uit.'),
    k(2, 'Wat beteken "die spyker op die kop slaan"?', 'Presies die regte ding sê', ['Baie hard op \'n spyker hamer', 'Iemand per ongeluk seermaak', 'Iets met \'n hamer stukkend maak'], 'Die spyker tref die kol presies reg.'),
    k(2, 'Wat beteken "die bul by die horings pak"?', 'Dapper \'n moeilike saak aanpak', ['\'n Wilde dier met touwe vang', 'Bang van \'n moeilike saak wegloop', 'Iemand wat moeilik is uitlag'], 'Jy pak die moeilike deel eerste aan.'),
    k(2, 'Wat beteken "\'n storm in \'n glas water"?', 'Baie ophef oor iets klein', ['\'n Groot ramp in \'n klein dorp', 'Water wat uit \'n glas oorloop', 'Swaar weer met baie reën'], 'In \'n glas is daar geen groot storm moontlik nie.'),
    k(2, 'Vul in: "Beter ___ as nooit."', 'laat', ['vroeg', 'gou', 'groot'], 'Beter laat as nooit.'),
    k(2, 'Vul in: "Haastige ___ is selde goed."', 'spoed', ['werk', 'besluit', 'antwoord'], 'Te haastig beteken dikwels foute.'),
    k(2, 'Watter spreekwoord pas by: "Ons moet saam dink, dan los ons dit gouer op"?', 'Twee koppe is beter as een.', ['Oefening maak meester.', 'Haastige spoed is selde goed.', 'Aanhouer wen.'], 'Saamdink help.'),
    k(3, 'Pieter sê eers die toets was maklik. Toe die punte kom, laat hy per ongeluk die kat uit die sak. Wat het gebeur?', 'Sy geheim het uitgekom: hy het nie geleer nie.', ['Hy het \'n kat in \'n sak by die skool gekry.', 'Hy het die sak met sy boeke in die asblik weggegooi.', 'Hy het sy punte verbeter deur harder te leer.'], 'Die idioom beteken: \'n geheim verklap.'),
    k(3, '"Toe Sipho oor die toets gepraat het, het hy met die deur in die huis geval." Wat het hy gedoen?', 'Hy het sonder inleiding reguit gepraat.', ['Hy het by die deur in die huis ingegaan.', 'Hy het op die vloer geval en seergekry.', 'Hy het die deur met \'n hamer gebreek.'], 'Dit beteken: sonder om eers te inlei.'),
    k(3, 'Ma sê: "Jy is soos \'n vis in die water by die see." Wat bedoel sy?', 'Jy voel heeltemal tuis daar.', ['Jy het twee visse in die water gevang.', 'Jy is koud en wil uit die water klim.', 'Jy kan nie swem nie en is bang vir die see.'], 'Soos \'n vis in die water wees: tuis voel.'),
    k(3, 'Anna se toets is verloor. Sy moet dit weer skryf, maar sy gee nie op nie. Watter spreekwoord pas?', 'Aanhouer wen.', ['Waar rook is, is vuur.', 'Haastige spoed is selde goed.', 'Beter laat as nooit.'], 'Aanhou probeer is wat vir haar pas.'),
    k(3, 'Watter groep woorde is NIE \'n idioom nie?', 'Die kat slaap op die sak.', ['Dit reën pypestele.', 'Die bul by die horings pak.', '\'n Storm in \'n glas water.'], 'Dit is \'n gewone sin wat net sê waar die kat slaap; die ander drie het vaste figuurlike betekenisse.'),
    k(3, 'Waarom kan jy nie sê "Dit reën bessiestele" in plaas van "pypestele" nie?', 'Die woorde van \'n idioom staan vas.', ['Bessies kan nie uit die lug reën nie.', 'Dit is te lank en klink nie mooi nie.', 'Dit het te veel lettergrepe vir \'n idioom.'], 'Idiome verander nie van woorde nie.'),
    k(4, 'Lerato kom laat by die partytjie. Die gasheer sê: "Beter laat as nooit." Wat bedoel hy?', 'Dit is goed dat sy kom, al is sy laat.', ['Sy moes vroeër gekom het, dis nou te laat.', 'Hy is kwaad omdat sy so laat gekom het.', 'Die partytjie is verby en sy het niks gemis nie.'], 'Beter laat as nooit: dit is goed om te kom.'),
    k(4, 'Die dorp praat dat daar \'n brand was. Ouma sê: "Waar rook is, is vuur." Wat bedoel sy?', 'Die gerug het waarskynlik \'n rede.', ['Daar is nie vuur nie en die gerug is vals.', 'Alle rook kom altyd van \'n braai af.', 'Ons moet dadelik die brandweer gaan bel.'], 'Waar rook is, is vuur: gerugte het \'n oorsaak.'),
    k(4, 'Watter idioom pas by \'n ouer wat baie raas oor \'n klein skrapie op die kar?', '\'n Storm in \'n glas water', ['Die bul by die horings pak', 'Soos \'n vis in die water', 'Die kat uit die sak laat'], 'Baie ophef oor iets klein.'),
    k(4, 'Watter kind pak "die bul by die horings"?', 'Thabo, wat dadelik die moeilike som aanpak', ['Thabo, wat die moeilike som vir later los', 'Thabo, wat die koeie in die kraal gaan oppas', 'Thabo, wat vra dat iemand anders dit doen'], 'Dapper en reguit die moeilike ding aanpak.'),
    k(4, 'Waarom is "Dit reën pypestele" \'n idioom en nie letterlik nie?', 'Pype val nie uit die lug nie; dit beteken iets anders.', ['Pype is van plastiek en kan nie nat word nie.', 'Dit is \'n kort sin en dus nie \'n gewone sin nie.', 'Dit het geen werkwoord of onderwerp om dit letterlik te maak nie.'], 'Idiome is figuurlik.'),
    k(5, 'Watter sin gebruik \'n idioom reg?', 'Hy het die spyker op die kop geslaan met sy presiese antwoord.', ['Hy het die spyker op die kop geslaan met sy hamer, maar kon dit nie vind nie.', 'Die spyker op die kop was nat van die reën vanoggend.', 'Hy het die spyker na die kop gegooi om die kat te vang.'], 'Presies die regte antwoord = die spyker op die kop slaan.'),
    k(5, 'Anna oefen elke dag klavier en speel nou mooi. Watter spreekwoord en watter idioom pas die beste by haar storie?', 'Oefening maak meester; sy het die bul by die horings gepak.', ['Haastige spoed is selde goed; sy is soos \'n vis in die water.', 'Waar rook is, is vuur; sy het die kat uit die sak gelaat.', 'Twee koppe is beter as een; \'n storm in \'n glas water.'], 'Die twee pas by oefening en dapperheid.'),
    k(5, 'Wat is die verskil tussen \'n idioom en \'n spreekwoord?', '\'n Idioom is \'n vaste uitdrukking; \'n spreekwoord leer \'n wysheid.', ['\'n Idioom is altyd langer as \'n spreekwoord en het meer woorde.', '\'n Spreekwoord het geen betekenis nie, dis net \'n rympie wat kinders sê.', 'Daar is geen verskil nie; albei is net woorde wat figuurlik gebruik word.'], 'Idiome is beelde, spreekwoorde is wysheid.'),
  ],
);

// ───────────── 35: letterlike en figuurlike taal en vergelykings ─────────────
const MUIS = `
<ellipse cx="90" cy="210" rx="52" ry="30" fill="#c9c9d1" stroke="#333" stroke-width="3"/>
<circle cx="52" cy="190" r="22" fill="#c9c9d1" stroke="#333" stroke-width="3"/>
<circle cx="40" cy="170" r="12" fill="#f6b8c6" stroke="#333" stroke-width="2.5"/><circle cx="64" cy="168" r="12" fill="#f6b8c6" stroke="#333" stroke-width="2.5"/>
<circle cx="46" cy="190" r="3" fill="#333"/><circle cx="34" cy="198" r="3" fill="#333"/>
<path d="M140 215 Q175 200 170 235" fill="none" stroke="#333" stroke-width="3"/>
<g stroke="#333" stroke-width="3"><path d="M178 130 H222"/><path d="M178 150 H222"/></g>
<circle cx="310" cy="150" r="28" fill="#ffd9a8" stroke="#333" stroke-width="3"/>
<circle cx="300" cy="146" r="3" fill="#333"/><circle cx="320" cy="146" r="3" fill="#333"/><path d="M302 160 Q310 166 318 160" fill="none" stroke="#333" stroke-width="2.5"/>
<path d="M280 182 H340 V260 H280Z" fill="#cfe8ff" stroke="#333" stroke-width="3"/>
<path d="M292 182 V150" stroke="none"/>
<path d="M300 125 Q310 110 320 125" fill="none" stroke="#333" stroke-width="2"/>
<rect x="298" y="260" width="10" height="26" fill="#ffd9a8" stroke="#333" stroke-width="2"/><rect x="312" y="260" width="10" height="26" fill="#ffd9a8" stroke="#333" stroke-width="2"/>`;

const U35 = un(
  'afrikaans-figuurlike-taal',
  ['Letterlike en figuurlike taal en vergelykings', 'Literal and figurative language'],
  ['Soos \'n muis so stil: leer hoe beelde taal tot lewe bring.', 'Similes, metaphors and personification.'],
  'sparkles',
  ['6-8', '9-11'],
  [
    pg(
      'Letterlik of figuurlik?',
      `Letterlike taal sê presies wat die woorde beteken: "Die ring is van goud." Figuurlike taal gebruik \'n beeld, en die woorde beteken meer as dit wat hulle sê: "Hy het \'n hart van goud." Dit beteken hy is baie goedhartig, nie dat sy hart van metaal is nie.\n\n"Ek het my kop gestamp" is letterlik. "Ek het my kop gebreek oor die som" is figuurlik: ek het baie hard gedink.`,
      { pic: 'sparkles' },
    ),
    pg(
      'Die vergelyking',
      `\'n Vergelyking sit twee dinge langs mekaar met \'n woord soos "soos", "net soos" of "nes".\n\nSy is so stil soos \'n muis.\nHy is so sterk soos \'n bul.\nHaar hande was net soos ys.\n\nDie prentjie wys die stap: aan die een kant \'n muis, aan die ander kant \'n kind. Die woord "soos" is die brug. Die kind is stil, en ons sien hoe stil.`,
      {
        diagram: dg(MUIS, [
          ['muis', 90, 205, 'Letterlik: die muis', 'Hierdie dier is werklik stil. Dit is die beeld wat ons leen.'],
          ['soos', 200, 140, 'Die woord "soos"', 'Dit verbind die twee dinge wat vergelyk word.'],
          ['kind', 310, 215, 'Figuurlik: die kind', 'Die kind is stil. Die vergelyking wys hoe stil.'],
        ]),
      },
    ),
    pg(
      'Die metafoor',
      `\'n Metafoor sê dat iets iets anders IS. Daar is geen "soos" nie.\n\nDie lewe is \'n reis.\nDie nag is \'n swart kombers.\nDie klaskamer was \'n bynes.\n\nVergelyking: Die kind is soos \'n sonstraal.\nMetafoor: Die kind is \'n sonstraal.\n\nAlbei sê die kind bring lig en vreugde. Die metafoor sê dit net sterker.`,
      { pic: 'honeybee' },
    ),
    pg(
      'Personifikasie',
      `Personifikasie is wanneer jy iets wat nie \'n mens is nie, laat optree soos \'n mens.\n\nDie wind fluister.\nDie son het gelag.\nDie golwe dans teen die rotse.\n\nWind kan nie praat nie, son kan nie lag nie, en golwe het nie bene om mee te dans nie. Tog sien ons dadelik \'n prentjie. Personifikasie laat \'n beskrywing lewendig lyk.`,
      { pic: 'sun-with-face', fun: 'Boeke en liedjies gebruik personifikasie, maar jy hoor dit ook elke dag: "My rekenaar wil nie saamwerk nie."' },
    ),
    pg(
      'Alles saam in \'n paragraaf',
      `Lees hierdie stukkie: "Die Karoo-oggend was so stil soos \'n muis. Die son het stadig oor die koppies geklim, \'n goue bal wat deur die lug gerol het. Oupa se ou bakkie het gebrom soos \'n slapende leeu, en die wind het saggies in die bos gefluister."\n\nKan jy sien? "So stil soos \'n muis" en "gebrom soos \'n slapende leeu" is vergelykings. "\'n Goue bal" is \'n metafoor. "Die wind het gefluister" is personifikasie.`,
      { pic: 'sunrise-over-mountains' },
    ),
  ],
  [
    k(1, 'Wat beteken letterlike taal?', 'Die woorde beteken presies wat hulle sê.', ['Die woorde is net \'n grap om mense te laat lag.', 'Die woorde is in \'n rympie wat maklik onthou word.', 'Die woorde het \'n geheime betekenis agter die woorde.'], 'Letterlik: soos dit daar staan.'),
    k(1, 'Watter sin is \'n vergelyking?', 'Sy is so stil soos \'n muis.', ['Sy is \'n stil, klein muisie.', 'Die wind fluister in die bome.', 'Sy loop baie stil na haar kamer.'], 'Daar is die woorde "so ... soos".'),
    k(1, '"Die wind fluister" is ...', 'personifikasie', ['\'n vergelyking', '\'n metafoor', 'letterlik'], 'Die wind doen wat net \'n mens doen: fluister.'),
    k(1, 'Watter woorde kom dikwels in \'n vergelyking voor?', 'soos, nes', ['maar, want', 'omdat, dat', 'toe, as'], 'Soos en nes verbind die twee dinge.'),
    k(2, 'Is "Die ring is van goud" letterlik of figuurlik?', 'letterlik', ['figuurlik', '\'n metafoor', 'personifikasie'], 'Die ring is werklik van goud gemaak.'),
    k(2, 'Wat beteken "Hy het \'n hart van goud"?', 'Hy is baie goedhartig.', ['Hy is baie ryk.', 'Sy hart is siek.', 'Sy hart is van metaal.'], 'Goud staan vir iets kosbaars: \'n goeie hart.'),
    k(2, 'Vul in: so bang soos \'n ___', 'haas', ['leeu', 'olifant', 'bul'], 'Die haas is bekend as \'n skrikkerige dier.'),
    k(2, '"Die lewe is \'n reis" is ...', '\'n metafoor', ['\'n vergelyking', 'personifikasie', '\'n spreekwoord'], 'Daar is geen "soos" nie: die lewe IS \'n reis.'),
    k(2, 'Watter sin is personifikasie?', 'Die son het gelag.', ['Die son skyn warm.', 'Die son is soos \'n bal.', 'Die son is \'n bal.'], 'Die son kry \'n mens se vermoë om te lag.'),
    k(2, 'Watter sin is letterlik?', 'Ek het my kop teen die deurkosyn gestamp.', ['Ek het my kop gebreek oor die som.', 'Sy het haar kop verloor toe sy die slang sien.', 'Hy het sy kop in die sand gesteek.'], 'Die ander drie gebruik beelde.'),
    k(3, '"Die nag is \'n swart kombers" is ...', '\'n metafoor', ['\'n vergelyking', 'personifikasie', 'letterlik'], 'Die nag IS \'n kombers: geen "soos" nie.'),
    k(3, 'Watter woord(e) wys dat "Haar hande was net soos ys" \'n vergelyking is?', 'net soos', ['Haar hande', 'was net', 'hande was'], '"Net soos" vergelyk die twee dinge.'),
    k(3, 'Vul in: Sy hardloop so vinnig soos die ___.', 'wind', ['slak', 'skilpad', 'boom'], 'Die wind is vinnig.'),
    k(3, 'Skryf die metafoor "Die kind is \'n sonstraal" as vergelyking.', 'Die kind is soos \'n sonstraal.', ['Die kind het \'n sonstraal gesien.', 'Die kind is so sonstraal.', 'Die sonstraal is \'n kind.'], 'Voeg "soos" by.'),
    k(3, '"Die golwe het teen die rotse gedans." Watter mensevermoë het die golwe gekry?', 'Om te dans', ['Om te sing', 'Om te slaap', 'Om te hardloop'], 'Dit is personifikasie.'),
    k(3, 'Watter sin is letterlik?', 'Ons ry met \'n bakkie na die plaas.', ['My hart het van skrik in my skoene gesak.', 'Die bakkie het gekla oor die slegte pad.', 'Dit was \'n oond in die kar, so warm was dit.'], 'Die ander sinne gebruik beelde.'),
    k(3, 'Wat is die verskil tussen \'n vergelyking en \'n metafoor?', '\'n Vergelyking gebruik "soos"; \'n metafoor sê iets IS iets anders.', ['\'n Vergelyking is altyd langer as \'n metafoor en het baie meer woorde.', '\'n Metafoor gebruik altyd "soos" of "nes" om te vergelyk.', 'Daar is geen verskil nie; albei is net mooi woorde.'], 'Dit is die hoofkenmerk.'),
    k(4, '"Die wind het in die bome gefluister en die son het lui oor die berg gekyk." Hoeveel voorbeelde van personifikasie is daar?', 'Twee', ['Een', 'Drie', 'Geen'], 'Fluister en kyk is dinge wat \'n mens doen.'),
    k(4, 'In watter sin is "soos" nie \'n vergelyking nie?', 'Soos jy weet, begin die skool môre.', ['Sy sing so mooi soos \'n voël.', 'Dit was so koud soos ys in die winter.', 'Hy het soos \'n leeu in die kamer gebrul.'], 'In die eerste sin beteken "soos" iets soos "net soos jy al weet"; dit vergelyk niks.'),
    k(4, 'Watter vergelyking pas die beste by iemand wat baie hard werk?', 'Sy werk soos \'n perd.', ['Sy werk soos \'n slak.', 'Sy slaap soos \'n klip.', 'Sy sing soos \'n voël.'], 'Perde bekend vir hul harde werk.'),
    k(4, '"Die klaskamer was \'n bynes. Die kinders het gonsend gepraat soos bye." Wat is die metafoor?', 'Die klaskamer was \'n bynes.', ['gonsend gepraat soos bye', 'Die kinders het gepraat', 'Die kinders het gonsend gepraat'], 'Die klaskamer IS \'n bynes, sonder "soos".'),
    k(4, 'Watter paar is eers letterlik en dan figuurlik?', 'Ek het my hand gebrand. / Ek het my hande vol.', ['Ek het my hande vol. / Ek het my hand gebrand.', 'Ek het my hand gebrand. / Ek het \'n warm koppie.', 'Ek het my hande vol. / Ek het my hart gevolg.'], '"Hande vol hê" beteken baie werk hê.'),
    k(4, 'Lees: "Die Karoo-oggend was so stil soos \'n muis. Die son het stadig oor die koppies geklim, \'n goue bal wat deur die lug gerol het." Wat is die vergelyking?', 'so stil soos \'n muis', ['\'n goue bal', 'oor die koppies geklim', 'deur die lug gerol'], 'Die woorde "so ... soos" wys dit.'),
    k(5, 'Watter sin het sowel personifikasie as vergelyking?', 'Die wind het gehuil soos \'n baba.', ['Die wind het hard gewaai vanoggend.', 'Die wind is soos \'n koue hand.', 'Die wind is \'n huilende baba.'], 'Die wind kan nie huil nie (personifikasie) en dit word met \'n baba vergelyk (soos).'),
    k(5, '"Die nag is \'n swart kombers waarin sterre soos kerse brand." Watter twee beelde kom voor?', 'metafoor en vergelyking', ['twee vergelykings', 'twee metafore', 'personifikasie en letterlike taal'], 'Die nag is \'n kombers (metafoor) en sterre soos kerse (vergelyking).'),
    k(5, 'Waarom is "Sy het die slang gesien en haar kop verloor" figuurlik?', 'Sy het geskrik en nie meer helder gedink nie.', ['Sy het haar kop verloor omdat die slang dit gebyt het.', 'Slange vang mense se koppe en laat dit verdwyn.', 'Dit is \'n vergelyking, want dit gebruik "soos".'], 'Haar kop verloor beteken sy het paniekerig geraak.'),
  ],
);

// ───────────── 36: volksverhale, mites, legendes en fabels ─────────────
const GENRES = `
${box(12, 40, 120, 190, '#cfe8ff', 12)}
${box(140, 40, 120, 190, '#ece0c4', 12)}
${box(268, 40, 120, 190, '#ffe0b8', 12)}
<g fill="#fff" stroke="#333" stroke-width="2.5"><circle cx="50" cy="100" r="16"/><circle cx="72" cy="90" r="20"/><circle cx="96" cy="102" r="15"/><rect x="42" y="100" width="62" height="18" stroke="none"/></g>
<g stroke="#2a7bbd" stroke-width="3"><path d="M56 135 l-6 16"/><path d="M74 135 l-6 16"/><path d="M92 135 l-6 16"/></g>
<path d="M170 190 L180 130 L210 108 L240 128 L248 190Z" fill="#b8a98a" stroke="#333" stroke-width="2.5"/>
<path d="M196 190 Q200 160 214 150" fill="none" stroke="#333" stroke-width="2"/>
<path d="M298 160 L318 100 L338 128 L358 100 L368 160 Q333 186 298 160Z" fill="#f08a3c" stroke="#333" stroke-width="2.5"/>
<path d="M316 150 Q333 175 352 150 L333 168Z" fill="#fff" stroke="#333" stroke-width="2"/>
<circle cx="322" cy="140" r="3" fill="#333"/><circle cx="346" cy="140" r="3" fill="#333"/>
${box(12, 245, 376, 40, '#d6f2d0', 10)}`;

const U36 = un(
  'afrikaans-volksverhale',
  ['Volksverhale, mites, legendes en fabels', 'Folklore, myths, legends and fables'],
  ['Slim hasies, \'n wolk wat moeg raak en \'n rots wat \'n hoed dra.', 'Fables, myths and legends.'],
  'scroll',
  ['6-8', '9-11'],
  [
    pg(
      'Drie soorte verhale',
      `Mense het eeue lank stories vertel voordat hulle dit neergeskryf het. Dit is volksverhale. Daar is verskillende soorte.\n\nMite: verduidelik hoe iets in die natuur ontstaan het, byvoorbeeld reën of berge.\nLegende: gaan oor \'n held of \'n plek. Dit kan \'n kern van waarheid hê.\nFabel: diere praat en tree soos mense op. Aan die einde is daar \'n boodskap, \'n les.`,
      { pic: 'scroll' },
    ),
    pg(
      'Fabel: Die hasie en die jakkals',
      `Eendag het \'n hasie op \'n rots in die Karoo gesit en son geniet. \'n Honger jakkals het onder die rots kom staan en gesmeek: "Mooi hasie, kom af! Ek het \'n hele sak wortels vir jou."\n\nDie hasie het na die jakkals se dun maag en blink oë gekyk. "Dankie, oom Jakkals," het hy gesê, "maar ek hou nie van gaste met honger oë nie." En hy het bly sit.\n\nDie jakkals het sonder aandete weggeslinger.\n\nBoodskap: Wees versigtig vir iemand wat jou net vlei om iets te kry.`,
      { pic: 'rabbit-face' },
    ),
    pg(
      'Mite: Die laat reën van die Karoo',
      `(Hierdie mite is vir die les uitgedink.)\n\nLank gelede het Mamma Wolk so baie seewater gedrink dat sy swaar geword het. Sy moes oor die Swartberge klim, en op elke piek het sy gaan rus om asem te skep. Die mense onder haar het gewag en gewag.\n\nDaarom, sê die storie, kom die reën laat in die Karoo. Maar wanneer sy uiteindelik oor die laaste berg is, laat sy als gaan, en die droë riviere loop vol.`,
      { pic: 'cloud-with-rain', fun: 'Baie volke het mites oor reën, wind en sterre. Hulle verduidelik wat mense gesien het, voor wetenskap die werklike redes kon wys.' },
    ),
    pg(
      'Legende: Hendrik se Hoed',
      `(Hierdie legende is vir die les uitgedink.)\n\nAan die rand van die dorp staan \'n groot ronde rots wat almal Hendrik se Hoed noem. Daar word vertel dat Hendrik, \'n herder, in \'n erge droogte elke oggend voor sonop sy skape na \'n geheime fontein gelei het.\n\nEendag het \'n storm hom gevang. Hy het sy hoed op die fontein gesit om dit teen modder te beskerm, en daar lê dit tot vandag toe, in klip verander. Of dit regtig gebeur het, weet niemand.`,
      { pic: 'rock' },
    ),
    pg(
      'Wat kan werklik gebeur, en wat leer ons?',
      `Vra by elke storie twee goed.\n1. Wat kan in die werklikheid gebeur en wat nie? \'n Jakkals wat praat, kan nie. \'n Herder wat sy skape na water lei, kan wel.\n2. Watter waarde of boodskap kry ons? Die hasie leer ons om versigtig te wees. Hendrik wys omgee en moed.\n\nDie kaart wys die verskil: mite (verduideliking), legende (held en plek) en fabel (diere en \'n les).`,
      {
        diagram: dg(GENRES, [
          ['mite', 72, 120, 'Mite', 'Verduidelik \'n natuurverskynsel, soos reën. Hier: die wolk.'],
          ['legende', 205, 150, 'Legende', 'Oor \'n held of \'n plek: hier die rots. Mag deels waar wees.'],
          ['fabel', 333, 130, 'Fabel', 'Diere wat soos mense optree, met \'n les (boodskap).'],
          ['boodskap', 200, 265, 'Boodskap', 'Die les of waarde wat die storie vir ons wil leer.'],
        ]),
      },
    ),
  ],
  [
    k(1, 'Watter soort verhaal verduidelik hoe iets in die natuur ontstaan het?', 'mite', ['fabel', 'brief', 'nuusberig'], 'Mites verduidelik die wêreld.'),
    k(1, 'Watter soort storie het diere wat praat en \'n les?', 'fabel', ['mite', 'legende', 'berig'], 'Die dier en die boodskap maak dit \'n fabel.'),
    k(1, 'Wat is die boodskap van \'n storie?', 'Die les wat ons uit die storie leer', ['Die titel bo-aan die storie', 'Die skrywer se naam op die voorblad', 'Die eerste sin van die storie'], 'Die boodskap is die les.'),
    k(1, 'Waaroor gaan \'n legende gewoonlik?', '\'n Held of \'n plek', ['\'n Resep vir vetkoek', '\'n Weerberig vir die week', '\'n Advertensie in die koerant'], 'Legendes onthou helde en plekke.'),
    k(2, '"Dankie, oom Jakkals, maar ek hou nie van gaste met honger oë nie." Hoekom kom die hasie nie af nie?', 'Hy vertrou die jakkals nie.', ['Hy is te lui om af te klim.', 'Die rots is te hoog om af te klim.', 'Hy het reeds sy wortels geëet.'], 'Hy sien die honger oë en weet die jakkals wil hom vang.'),
    k(2, 'Wat was die jakkals se plan?', 'Om die hasie af te lok', ['Om die hasie te help afklim', 'Om die rots te klim', 'Om wortels te kry'], 'Hy het gevlei om die hasie te vang.'),
    k(2, 'Wat is die boodskap van "Die hasie en die jakkals"?', 'Wees versigtig vir iemand wat jou vlei.', ['Wortels is gesond en hasies moet baie eet.', 'Jakkalse is baie slim en kan alles regkry.', 'Moenie op hoë rotse sit as dit reën nie.'], 'Dit staan aan die einde van die storie.'),
    k(2, 'In die mite is Mamma Wolk swaar van seewater. Hoekom kom die reën laat in die Karoo?', 'Sy rus op elke piek van die Swartberge.', ['Sy slaap lank op die wolke by die see.', 'Sy hou nie van die droë Karoo se mense nie.', 'Die mense in die Karoo roep haar nie.'], 'Elke rusplek vertraag haar.'),
    k(2, 'Waarom is "Die laat reën van die Karoo" \'n mite?', 'Dit verduidelik \'n natuurverskynsel.', ['Diere praat in die storie en leer \'n les.', 'Dit gaan oor \'n held en \'n plek.', 'Dit is \'n nuusberig oor die weer.'], 'Dit verduidelik waarom die reën laat kom.'),
    k(2, 'Waarom is "Hendrik se Hoed" \'n legende?', 'Dit gaan oor \'n held en kan deels waar wees.', ['Diere praat in die storie en leer \'n les.', 'Dit verduidelik waarom reën laat in die Karoo kom.', 'Dit leer kinders \'n les deur \'n slim dier.'], 'Held + plek = legende.'),
    k(3, 'Watter gebeurtenis kan NIE in die werklikheid gebeur nie?', 'Die hasie praat met die jakkals.', ['Die jakkals was die hele dag honger.', 'Die hasie het op \'n hoë rots gesit.', 'Die jakkals het gou weggeloop.'], 'Diere praat nie.'),
    k(3, 'In "Hendrik se Hoed", watter deel is onwerklik?', 'Die hoed het in klip verander.', ['Die herder lei sy skape oor die berg.', 'Daar was \'n droogte in die vallei.', 'Daar was \'n groot storm in die berge.'], 'Hoede verander nie in klip nie.'),
    k(3, '"Die jong bok het gelag vir die ou donkie se stadige stap. Later het die bok in die donker verdwaal, en die donkie het hom veilig huis toe gebring." Wat is die boodskap?', 'Moenie die ervaring van ouer mense onderskat nie.', ['Bokke is dom en kan nie alleen loop nie.', 'Donkies is vinniger as bokke in die donker.', 'Moenie in die donker alleen oor die berg loop nie.'], 'Die ou donkie ken die pad.'),
    k(3, '"Die berg het ontstaan toe \'n reus homself neergelê het om te rus." Wat is dit?', 'mite', ['fabel', 'brief', 'dagboek'], 'Dit verduidelik hoe \'n berg ontstaan het.'),
    k(3, '"Daar word vertel dat oom Fanie, die eerste boer in die vallei, met sy hande \'n dam gebou het." Wat is dit?', 'legende', ['sprokie', 'nuusberig', 'gedig'], 'Dit gaan oor \'n held en \'n plek.'),
    k(3, 'Wat het \'n mite en \'n legende gemeen?', 'Albei is stories wat oor geslagte vertel is.', ['Albei het altyd diere wat soos mense praat en \'n les leer.', 'Albei is werklike nuusberigte wat in koerante staan.', 'Albei is deur een skrywer in \'n boek gepubliseer.'], 'Volksverhale word aanvanklik mondeling oorgedra.'),
    k(3, 'Hoekom sê die verteller van Hendrik se Hoed: "Of dit regtig gebeur het, weet niemand"?', 'Legendes bevat soms waarheid wat niemand kan bewys nie.', ['Die verteller is bang dat die mense hom nie sal glo nie.', 'Die storie is \'n advertensie wat iets wil verkoop.', 'Niemand het die rots ooit in die berge gesien nie.'], 'Dit wys dat dit \'n legende en nie \'n berig is.'),
    k(4, 'Watter stelling oor mite en fabel is reg?', '\'n Mite verduidelik hoe iets ontstaan het; \'n fabel leer deur diere.', ['\'n Mite het altyd diere wat praat; \'n fabel het altyd gode wat oor mense heers.', '\'n Mite is altyd waar en histories; \'n fabel is altyd heeltemal verdig.', 'Fabels kom net uit Suid-Afrika en word net deur kinders vertel.'], 'Hulle het verskillende doelwitte.'),
    k(4, 'Watter natuurverskynsel verduidelik die mite van Mamma Wolk?', 'Waarom reën laat in die Karoo kom', ['Hoekom dit snags in die Karoo donker is', 'Hoekom die see se water so sout is', 'Hoekom die son elke more in die ooste opkom'], 'Dit gaan oor die Karoo se laat reën.'),
    k(4, 'Watter waarde wys die storie van Hendrik?', 'Omgee en moed in moeilike tye', ['Moenie ooit iemand in die vallei vertrou nie', 'Moenie iemand vertrou nie', 'Wees lui in \'n droogte en wag vir reën'], 'Hy beskerm die fontein en lei sy skape.'),
    k(4, 'Waarom is die hasie slimmer as die jakkals?', 'Hy sien verder as die mooi woorde.', ['Hy is groter en sterker as die jakkals.', 'Hy hardloop baie vinniger as die jakkals.', 'Hy het al die wortels in sy mandjie gehad.'], 'Hy let op wat die jakkals regtig wil hê.'),
    k(4, 'Wat kom in die fabel van die hasie voor, maar NIE in "Hendrik se Hoed" nie?', 'Diere wat soos mense praat', ['\'n Rots waarop die hasie sit', '\'n Boodskap of les', '\'n Karakter wat \'n plan het'], 'Die rots, die les en die karakter met \'n plan is in albei stories; net die pratende dier is nie in die legende nie.'),
    k(5, 'Waarom word fabels nog vertel al kan diere nie praat nie?', 'Die les oor hoe mense optree, bly waar.', ['Diere kan wel praat as die mense luister.', 'Hulle rym en is dus maklik om te onthou.', 'Hulle is kort en daarom maklik om te vertel.'], 'Die diere staan vir menseeienskappe.'),
    k(5, 'Watter stelling vergelyk die legende van Hendrik en die fabel van die jakkals reg?', 'Die legende se held kan werklik wees; in die fabel tree diere soos mense op.', ['In die legende praat die diere soos mense; in die fabel is daar altyd \'n werklike held.', 'Albei verduidelik hoe reën en wind ontstaan het.', 'Albei is heeltemal waar en het nie \'n boodskap of les nie.'], 'Dit is die kerngenre-verskil.'),
    k(5, 'Anna skryf: "Die kameeldoringboom buig vandag nog, want eens het die wind hom gestraf omdat hy te trots was." Watter soort verhaal is dit?', 'mite', ['fabel', 'nuusberig', 'legende'], 'Dit verduidelik \'n natuurverskynsel (die buiging van die boom) met \'n storie waarin die wind optree soos \'n mens.'),
  ],
);

// ───────────── 37: visuele tekste: tabelle, grafieke, kaarte en diagramme ─────────────
const STAAF = `
<path d="M50 20 V250 H380" fill="none" stroke="#333" stroke-width="3"/>
<g stroke="#ccc" stroke-width="1.5"><path d="M50 222 H380"/><path d="M50 194 H380"/><path d="M50 166 H380"/><path d="M50 138 H380"/><path d="M50 110 H380"/><path d="M50 82 H380"/><path d="M50 54 H380"/></g>
<rect x="70" y="110" width="44" height="140" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<rect x="130" y="138" width="44" height="112" fill="#f4a3a3" stroke="#333" stroke-width="2"/>
<rect x="190" y="166" width="44" height="84" fill="#ffb066" stroke="#333" stroke-width="2"/>
<rect x="250" y="194" width="44" height="56" fill="#b79ce8" stroke="#333" stroke-width="2"/>
<rect x="310" y="222" width="44" height="28" fill="#a6d98f" stroke="#333" stroke-width="2"/>`;

const U37 = un(
  'afrikaans-visuele-tekste',
  ['Visuele tekste: tabelle, grafieke en kaarte', 'Visual texts: tables, graphs and maps'],
  ['Lees syfers, balke en kaarte soos \'n speurder.', 'Read tables, bar graphs and maps.'],
  'bar-chart',
  ['6-8', '9-11'],
  [
    pg(
      'Die tabel',
      `\'n Tabel stel inligting in rye en kolomme voor. So kan jy gou iets vind.\n\nGraad 4B se opname: Watter vrug hou jy die meeste van? (30 leerders)\nPiesang: 10\nAppel: 8\nNartjie: 6\nDruiwe: 4\nPere: 2\n\nLees eers die opskrif en die kolomopskrifte. Soek dan die ry en kolom wat jy nodig het. Hier is piesang die gewildste vrug (10 leerders) en pere die minste gewild (2).`,
      { pic: 'spiral-notepad' },
    ),
    pg(
      'Die staafgrafiek',
      `Dieselfde getalle kan jy as \'n staafgrafiek teken. Elke balk wys \'n getal: hoe langer die balk, hoe groter die getal.\n\nDie onderste lyn (x-as) wys die vrugte. Die lyn aan die kant (y-as) wys hoeveel leerders. Op die prent is elke streepie 2 leerders.\n\nVergelyk balke met jou oog: Die piesangbalk is vyf keer so lank as die pere-balk, want 10 is vyf keer 2.`,
      {
        diagram: dg(STAAF, [
          ['piesang', 92, 175, 'Piesangbalk', 'Die langste balk: 10 leerders het piesang gekies.'],
          ['appel', 152, 200, 'Appelbalk', '8 leerders. Hierdie balk is korter as die piesangbalk.'],
          ['pere', 332, 238, 'Pere-balk', 'Die kortste balk: net 2 leerders.'],
          ['yas', 50, 130, 'Y-as', 'Die lyn aan die kant wys hoeveel leerders. Elke streepie is 2.'],
          ['xas', 372, 250, 'X-as', 'Die onderste lyn wys die soorte vrugte.'],
        ]),
      },
    ),
    pg(
      'Die weerstabel',
      `Hier is die weer vir \'n skoolweek in Kaapstad.\n\nMaandag: 22 °C, 0 mm reën\nDinsdag: 25 °C, 0 mm reën\nWoensdag: 19 °C, 12 mm reën\nDonderdag: 17 °C, 8 mm reën\nVrydag: 21 °C, 0 mm reën\n\nDie kolomme wys temperatuur en reënval. Die warmste dag was Dinsdag (25 °C). Die koudste was Donderdag (17 °C). Dit het op twee dae gereën.`,
      { pic: 'sun-behind-rain-cloud', fun: 'Die Kaap kry die meeste reën in die winter, terwyl die res van Suid-Afrika dit gewoonlik in die somer kry.' },
    ),
    pg(
      'Kaarte en tydlyne',
      `\'n Kaart gebruik \'n legende en \'n skaal. Die legende verduidelik die kleure en simbole: blou is water, groen is lande, bruin is \'n grondpad. Die skaal wys hoe afstand op die kaart met werklike afstand verband hou.\n\nSkaal: 1 cm = 50 m. As die dam op die kaart 4 cm van die huis is, is dit 4 × 50 = 200 m in werklikheid.\n\n\'n Tydlyn rangskik gebeure volgens tyd, soos Anna se dag: 06:30 opstaan, 07:15 bus, 08:00 skool, 14:00 skool uit, 15:00 huiswerk, 18:00 aandete.`,
      { pic: 'world-map' },
    ),
    pg(
      'Skryf \'n paragraaf uit \'n tabel',
      `Jy kan \'n tabel in woorde omskakel. Begin met die belangrikste feit, noem die grootste en die kleinste, en gebruik werklike getalle.\n\nVoorbeeld: Piesang is die gewildste vrug in graad 4B, met 10 stemme. Pere is die minste gewild, met 2 stemme. Altesaam het 30 leerders gestem.\n\nPasop vir misleidende grafieke. As die y-as nie by 0 begin nie, lyk klein verskille baie groot. Kyk altyd waar die as begin.`,
      { pic: 'memo' },
    ),
  ],
  [
    k(1, 'Hoe noem ons inligting wat in rye en kolomme gerangskik is?', 'tabel', ['kaart', 'tydlyn', 'plakkaat'], 'Rye en kolomme is die kenmerk van \'n tabel.'),
    k(1, 'Wat wys \'n staafgrafiek?', 'Hoeveel dinge is, met balke', ['Die weer van môre en oormôre', 'Die pad van die huis na die skool', '\'n Storie met \'n begin en \'n einde'], 'Die lengte van die balk wys die getal.'),
    k(1, 'Opname: Piesang 10, Appel 8, Nartjie 6, Druiwe 4, Pere 2. Watter vrug het die meeste stemme?', 'Piesang', ['Appel', 'Nartjie', 'Pere'], 'Piesang het 10, die grootste getal.'),
    k(1, 'Wat verduidelik \'n kaartlegende?', 'Wat die kleure en simbole beteken', ['Wie die kaart geteken en gedruk het', 'Die datum waarop die kaart gemaak is', 'Die hoogte van al die berge in meter'], 'Die legende is die sleutel tot die kaart.'),
    k(2, 'Opname: Piesang 10, Appel 8, Nartjie 6, Druiwe 4, Pere 2. Hoeveel leerders het appel gekies?', '8', ['10', '6', '4'], 'Lees by Appel: 8.'),
    k(2, 'Hoeveel leerders het piesang of pere gekies? (Piesang 10, Pere 2)', '12', ['10', '20', '22'], '10 + 2 = 12.'),
    k(2, 'Hoeveel meer leerders hou van piesang (10) as van druiwe (4)?', '6', ['14', '4', '2'], '10 − 4 = 6.'),
    k(2, 'Weer: Ma 22 °C, Di 25 °C, Wo 19 °C, Do 17 °C, Vr 21 °C. Watter dag was die warmste?', 'Dinsdag', ['Maandag', 'Woensdag', 'Vrydag'], '25 °C is die hoogste.'),
    k(2, 'Reën: Ma 0 mm, Di 0 mm, Wo 12 mm, Do 8 mm, Vr 0 mm. Op watter dae het dit gereën?', 'Woensdag en Donderdag', ['Maandag, Dinsdag en Vrydag', 'Net op Woensdag alleen', 'Dinsdag en Vrydag saam'], 'Net by hierdie twee is die reënval meer as 0.'),
    k(2, 'Skaal: 1 cm = 50 m. Die dam is 4 cm van die huis. Hoe ver is dit in werklikheid?', '200 m', ['54 m', '4 m', '450 m'], '4 × 50 = 200.'),
    k(3, 'Opname: Piesang 10, Appel 8, Nartjie 6, Druiwe 4, Pere 2. Hoeveel leerders het deelgeneem?', '30', ['20', '10', '28'], '10 + 8 + 6 + 4 + 2 = 30.'),
    k(3, 'Piesang 10 van 30 leerders. Hoeveel het nie piesang gekies nie?', '20', ['10', '30', '18'], '30 − 10 = 20.'),
    k(3, 'Reën: Wo 12 mm, Do 8 mm, ander dae 0 mm. Hoeveel mm reën het die week gekry?', '20 mm', ['8 mm', '12 mm', '25 mm'], '12 + 8 = 20.'),
    k(3, 'Temperature: 22, 25, 19, 17, 21 °C. Hoeveel warmer was die warmste dag as die koudste?', '8 °C', ['5 °C', '17 °C', '25 °C'], '25 − 17 = 8.'),
    k(3, 'In \'n staafgrafiek is elke blokkie 2 leerders. Hoeveel blokkies het die balk vir Appel (8 leerders)?', '4', ['8', '2', '16'], '8 ÷ 2 = 4.'),
    k(3, 'Anna is van 08:00 tot 14:00 by die skool. Hoe lank is dit?', '6 uur', ['5 uur', '8 uur', '14 uur'], '14:00 − 08:00 = 6 uur.'),
    k(3, 'Die bus ry 45 minute. Anna klim om 14:10 op. Hoe laat kom sy tuis?', '14:55', ['14:45', '15:10', '14:15'], '14:10 + 45 min = 14:55.'),
    k(4, 'Opname: Piesang 10, Appel 8, Nartjie 6, Druiwe 4, Pere 2. Watter stelling is waar?', 'Druiwe is twee keer so gewild soos pere.', ['Piesang is dubbel so gewild as druiwe in die opname.', 'Appel is twee keer so gewild as pere in die klas.', 'Nartjie en appel het presies dieselfde getal stemme.'], '4 is twee keer 2. Piesang is 10 teenoor 4, appel 8 teenoor 2 (vier keer).'),
    k(4, 'Watter paragraaf som die opname (Piesang 10, Appel 8, Nartjie 6, Druiwe 4, Pere 2) reg op?', 'Piesang is die gewildste met 10 stemme en pere die minste met 2.', ['Pere is die gewildste vrug met 10 stemme en piesang die minste met 2.', 'Piesang het 8 stemme en appel 10, en altesaam het 30 leerders gestem.', 'Altesaam het 20 leerders gestem en piesang het die meeste stemme gekry.'], 'Die ander sinne gebruik verkeerde getalle.'),
    k(4, 'Skaal: 1 cm = 50 m. Die pad is 7 cm lank op die kaart. Hoe lank is dit in werklikheid?', '350 m', ['57 m', '70 m', '700 m'], '7 × 50 = 350.'),
    k(4, 'Anna staan om 06:30 op en skool begin om 08:00. Hoeveel tyd is daar tussen opstaan en skool?', '1 uur 30 minute', ['2 uur 30 minute', '1 uur 45 minute', '30 minute'], '06:30 tot 07:30 is 1 uur, plus 30 minute tot 08:00.'),
    k(4, 'In \'n staafgrafiek is een balk twee keer so lank as \'n ander. Wat weet jy?', 'Dit wys twee keer so veel.', ['Dit wys twee meer as die ander balk.', 'Dit wys die helfte van die ander balk.', 'Dit wys altyd die getal 2.'], 'Die lengte is eweredig aan die getal.'),
    k(5, 'Klas 4B: Piesang 10, Appel 8, Nartjie 6, Druiwe 4, Pere 2. Klas 4C: Piesang 5, Appel 9, Nartjie 8, Druiwe 3, Pere 5. Watter vrug het altesaam die meeste stemme?', 'Appel (17)', ['Piesang (15)', 'Nartjie (14)', 'Pere (7)'], 'Appel: 8 + 9 = 17. Piesang: 10 + 5 = 15. Nartjie: 6 + 8 = 14.'),
    k(5, 'Skaal: 1 cm = 50 m. Op \'n kaart is die huis 3 cm van die dam en die dam 5 cm van die lande. Hoe ver loop die boer van die huis na die dam en dan na die lande?', '400 m', ['150 m', '250 m', '8 m'], '(3 + 5) × 50 = 400.'),
    k(5, '\'n Staafgrafiek se y-as begin by 8 in plaas van by 0. Die balke is 10 en 12. Wat gebeur?', 'Die klein verskil lyk baie groot.', ['Die balke is korter, maar die verskil bly dieselfde.', 'Die grafiek is korrek en eerlik, want dit gebruik getalle.', 'Die getalle self verander as die as verskuif.'], 'Verkort as laat klein verskille groot lyk: kyk altyd waar die as begin.'),
  ],
);

// ───────────── 38: advertensies, plakkate en mediatekste ─────────────
const ADVERT = `
${box(30, 12, 340, 276, '#fffdf2', 10)}
${box(46, 24, 308, 44, '#ffd24d', 6)}
<circle cx="200" cy="140" r="38" fill="#ffb347" stroke="#333" stroke-width="3"/>
<g stroke="#ffb347" stroke-width="5"><path d="M200 84 V72"/><path d="M200 196 V208"/><path d="M144 140 H132"/><path d="M256 140 H268"/><path d="M160 100 L152 92"/><path d="M240 100 L248 92"/><path d="M160 180 L152 188"/><path d="M240 180 L248 188"/></g>
<rect x="74" y="190" width="40" height="64" rx="6" fill="#ffcf70" stroke="#333" stroke-width="2.5"/>
<rect x="84" y="178" width="20" height="14" fill="#fff" stroke="#333" stroke-width="2"/>
${box(130, 212, 160, 34, '#c9e6ff', 17)}
<circle cx="330" cy="240" r="24" fill="#ff8f6b" stroke="#333" stroke-width="3"/>
<path d="M322 242 Q330 226 338 242" fill="none" stroke="#fff" stroke-width="4"/>
${box(46, 262, 308, 18, '#e4e4e4', 4)}`;

const U38 = un(
  'afrikaans-advertensies-media',
  ['Advertensies, plakkate en mediatekste', 'Adverts, posters and media'],
  ['Hoe oorreed \'n advertensie jou? Leer die tegnieke ken en wees \'n slim leser.', 'How adverts try to convince you.'],
  'megaphone',
  ['6-8', '9-11'],
  [
    pg(
      'Doel en teikengroep',
      `\'n Advertensie wil jou oorreed om iets te koop, te doen of te glo. Dit is die doel. \'n Goeie advertensie weet vir wie dit bedoel is: die teikengroep. \'n Advertensie vir springkastele is vir kinders en gesinne, \'n advertensie vir \'n tuinbank vir ouer mense.\n\nVra altyd: Wat verkoop dit? Vir wie? Wat wil dit hê ek moet doen?`,
      { pic: 'megaphone' },
    ),
    pg(
      'Die dele van \'n advertensie',
      `Kyk na die voorbeeld.\n\nSONSKYN-SAP\nElke sluk sonskyn!\nGemaak van egte Boland-lemoene. Net R12 by jou naaste winkel.\n\nDie kop (opskrif) trek aandag. Die beeld wys die produk. Die slagspreuk is \'n kort, pakkende sin: "Elke sluk sonskyn!" Die kenteken (logo) is die simbool van die maatskappy. Onderaan staan die kontakbesonderhede of die prys.`,
      {
        diagram: dg(ADVERT, [
          ['kop', 200, 46, 'Kop', 'Die groot opskrif bo: dit trek jou aandag.'],
          ['beeld', 200, 140, 'Beeld', 'Die prent wys die produk en maak jou lus daarvoor.'],
          ['slag', 210, 229, 'Slagspreuk', 'Kort en maklik om te onthou: "Elke sluk sonskyn!"'],
          ['logo', 330, 240, 'Kenteken (logo)', 'Die simbool van die maatskappy of die produk.'],
          ['kontak', 200, 271, 'Kontak en prys', 'Hier lees jy waar jy dit kan koop of wat dit kos.'],
        ]),
      },
    ),
    pg(
      'Oorredingstegnieke',
      `Skrywers gebruik slim truuks.\n• Rym: "Koop \'n koek by die hoek."\n• Herhaling: "Lekker, lekker, vir die hele gesin!"\n• Alliterasie (dieselfde beginklank): "Beste beskuit by Boland-bakkery."\n• Vergelyking: "Sterk soos \'n bul."\n• Gevoelstaal: "Jou gesin sal dit liefhê."\n\nOok kleur en groot letters trek die oog. Pasop vir woorde soos "beste" en "lekkerste": dit is meninge, nie feite nie.`,
      { pic: 'artist-palette' },
    ),
    pg(
      'Ander mediatekste',
      `Nie al die tekste wil jou iets laat koop nie.\n• \'n Plakkaat trek aandag met groot prente en min woorde.\n• \'n Kennisgewing gee inligting: "Die swembad is Maandag 5 Mei gesluit vir skoonmaak."\n• \'n Strooibiljet (pamflet) kondig \'n geleentheid aan: "Groot Skoolfees! Saterdag 14 Oktober, 09:00 tot 15:00. Springkastele, boeresport en vetkoek! Almal welkom!"\n• \'n Strokiesprent vertel \'n storie in blokkies. \'n Spotprent lag oor iets in die nuus.`,
      { pic: 'newspaper' },
    ),
    pg(
      'Lees soos \'n slim verbruiker',
      `Stel vyf vrae.\n1. Wie het dit gemaak, en waarom?\n2. Wat is feit (jy kan dit toets) en wat is mening?\n3. Watter tegnieke word gebruik?\n4. Wat word nie gesê nie?\n5. Is die inligting volledig? Datum, tyd, plek, prys?\n\n"Die beste sap ter wêreld" is \'n mening. "Gemaak van 100% Boland-lemoene" is \'n bewering wat gekontroleer kan word.`,
      { pic: 'thinking-face', fun: 'Jy sien honderde advertensies per dag. Die maker het net \'n paar sekondes om jou aandag te trek, daarom is die woorde kort en die prente groot.' },
    ),
  ],
  [
    k(1, 'Wat is die doel van \'n advertensie?', 'Om mense te oorreed om iets te koop', ['Om \'n storie met \'n held te vertel', 'Om \'n gedig vir die klas te skryf', 'Om net feite oor die produk neer te skryf'], 'Advertensies oorreed.'),
    k(1, 'Wat is \'n slagspreuk?', '\'n Kort, pakkende sin oor die produk', ['Die prys van die produk, in rande en sente', 'Die adres van die winkel in die dorp', '\'n Lang paragraaf met al die besonderhede'], 'Dit bly in jou kop.'),
    k(1, 'Wat is \'n kenteken (logo)?', '\'n Simbool wat die maatskappy se naam wys', ['\'n Slagspreuk wat by die produk onthou word', 'Die prys wat onder die produk gedruk word', 'Die kleurskema van die hele advertensie'], 'Dit is die maatskappy se merk.'),
    k(1, 'Wie is die teikengroep?', 'Die mense vir wie dit bedoel is', ['Die ontwerper wat die advertensie gemaak het', 'Die winkeleienaar wat die produk verkoop', 'Die koerant waarin die advertensie staan'], 'Dit is die lesers wat die maker wil bereik.'),
    k(2, '"SONSKYN-SAP: Elke sluk sonskyn!" Wat is die slagspreuk?', 'Elke sluk sonskyn!', ['Die naam SONSKYN-SAP', 'Net R12 per bottel', 'Boland-lemoene in elke bottel'], 'Dit is die kort, pakkende sin.'),
    k(2, '"Sonskyn-Sap: gemaak van egte Boland-lemoene, net R12." Wat verkoop die advertensie?', 'Lemoensap', ['Koek', 'Beskuit', 'Sonbrille'], 'Die naam en die inhoud wys dit.'),
    k(2, '"Groot Skoolfees! Saterdag 14 Oktober, 09:00 tot 15:00." Wanneer begin die fees?', '09:00', ['14:00', '15:00', '14 Oktober om 15:00'], 'Die tyd is 09:00 tot 15:00.'),
    k(2, '"Die swembad is Maandag 5 Mei gesluit vir skoonmaak." Wat vertel die kennisgewing?', 'Die swembad is op 5 Mei toe.', ['Die swembad is die hele week oop.', 'Daar is \'n swemgala op Maandag.', 'Die swembad is nuut gebou vir die skool.'], 'Dit is \'n inligtingstuk.'),
    k(2, 'Watter tegniek gebruik "Beste beskuit by Boland-bakkery"?', 'alliterasie', ['personifikasie', 'vergelyking', 'herhaling'], 'Baie woorde begin met dieselfde klank.'),
    k(2, 'Watter tegniek gebruik "Koop \'n koek by die hoek"?', 'rym', ['alliterasie', 'vergelyking', 'herhaling'], 'Koek en hoek rym.'),
    k(3, 'Watter tegniek gebruik "Lekker, lekker, vir die hele gesin"?', 'herhaling', ['rym', 'vergelyking', 'alliterasie'], 'Dieselfde woord kom weer voor.'),
    k(3, 'Watter sin is \'n mening?', 'Die beste beskuit in die land!', ['Die fees begin om 09:00 op Saterdag.', 'Die sap kos net R12 per bottel.', 'Die bakkery is in Dorpstraat.'], '"Die beste" is \'n opinie wat jy nie kan toets nie.'),
    k(3, 'Watter sin is \'n feit?', 'Die fees begin om 09:00.', ['Dit is die lekkerste fees ooit.', 'Almal sal dit geniet.', 'Die kos is die beste.'], 'Dit kan gekontroleer word.'),
    k(3, 'Watter sin gebruik gevoelstaal om te oorreed?', 'Jou gesin sal dit liefhê.', ['Die sap kos net R12 per bottel.', 'Die bottel hou 500 ml sap.', 'Koop dit in Dorpstraat 12.'], 'Dit spreek gevoelens aan.'),
    k(3, '"Groot Skoolfees! Springkastele en vetkoek! Almal welkom!" Watter belangrike inligting ontbreek?', 'Wanneer en waar dit plaasvind', ['Die prys van elke stuk vetkoek', 'Die naam van die drukker van die plakkaat', 'Die kleure van die skool se baadjies'], 'Datum, tyd en plek moet in \'n uitnodiging staan.'),
    k(3, 'Kies die beste slagspreuk vir \'n nuwe skoolsak.', 'Sterk sak, vrolike skooldag!', ['Hierdie sak is vervaardig deur \'n maatskappy wat in 1995 gestig is.', 'Sak.', 'Die sak het \'n rits en twee sakke aan die kant en \'n handvatsel.'], 'Kort, pakkend en maklik om te onthou.'),
    k(4, '"Springkastele, boeresport en vetkoek": wie is die teikengroep?', 'Kinders en gesinne', ['Net bejaarde mense', 'Net rugbyspelers van die dorp', 'Net onderwysers en skoolhoofde'], 'Dit is aktiwiteite vir kinders.'),
    k(4, 'Waarom gebruik \'n advertensie groot, kleurryke letters?', 'Om aandag te trek', ['Om die prys te versteek', 'Om ruimte te vul', 'Om die woorde te verberg'], 'Die oog moet dit eerste sien.'),
    k(4, 'Wat doen die woorde "Net vandag! Slegs 10 oor!"?', 'Hulle laat jou dink jy moet gou koop.', ['Hulle wys hoe die produk gemaak word.', 'Hulle bewys dat dit die beste is.', 'Hulle gee die prys.'], 'Dit skep dringendheid.'),
    k(4, 'Strokiesprent: blok 1 kind sit dof; blok 2 kind drink Sonskyn-Sap; blok 3 kind spring vrolik. Wat wil die advertensie jou laat dink?', 'Die sap maak jou gelukkig en energiek.', ['Die sap is veel goedkoper as ander sap.', 'Die sap is sleg vir jou en maak jou dof.', 'Kinders hou nie van sap en drink liewer water.'], 'Die verandering van dof na vrolik is die oorredingstegniek.'),
    k(4, 'Watter bewering kan jy kontroleer?', 'Gemaak van 100% Boland-lemoene.', ['Die beste sap ter wêreld en omstreke.', 'Almal in die hele land sal dit liefhê.', 'Dit smaak soos die son in \'n bottel.'], 'Jy kan die bestanddele toets.'),
    k(4, 'Watter slagspreuk gebruik \'n vergelyking?', 'Sterk soos \'n bul: dis ons nuwe fiets!', ['Koop \'n koek by die hoek van die straat!', 'Beste beskuit by Boland-bakkery in die dorp!', 'Lekker, lekker, vir die hele gesin en vriende!'], 'Daar is "soos" in die sin.'),
    k(5, 'Advertensie A: "Die beste sap ter wêreld!" Advertensie B: "Gemaak van 100% Boland-lemoene, geen kleurmiddels." Waarom is B oortuigender vir \'n slim leser?', 'B gee feite wat gekontroleer kan word.', ['A gebruik \'n sterk woord soos "beste" en "wêreld".', 'B is korter en daarom meer eerlik as A.', 'A het \'n uitroepteken wat dit eerliker maak.'], '"Beste" is \'n mening; B se bewering kan getoets word.'),
    k(5, 'Die kenteken van Sonskyn-Sap is \'n geel son. Waarom pas dit?', 'Dit herhaal die naam en laat jou aan warmte dink.', ['Son is goedkoop en daarom is die sap ook goedkoop.', 'Mense hou nie van water nie en wil iets geel hê.', 'Dit wys die prys en die adres van die winkel.'], 'Die beeld versterk die boodskap.'),
    k(5, 'Wat is die hoofverskil tussen \'n advertensie en \'n kennisgewing?', '\'n Advertensie oorreed; \'n kennisgewing gee inligting.', ['\'n Advertensie is altyd baie langer as \'n kennisgewing.', '\'n Kennisgewing het altyd \'n slagspreuk en \'n kenteken.', 'Daar is geen verskil nie; albei wil net iets verkoop.'], 'Hulle het verskillende doelwitte.'),
  ],
);

// ───────────── 39: skryf: beskrywende skryfwerk ─────────────
const SINTUIE = `
<circle cx="200" cy="150" r="42" fill="#ffe0bd" stroke="#333" stroke-width="3"/>
<circle cx="187" cy="143" r="4" fill="#333"/><circle cx="213" cy="143" r="4" fill="#333"/><path d="M188 165 Q200 175 212 165" fill="none" stroke="#333" stroke-width="3"/>
<g stroke="#333" stroke-width="3"><path d="M200 108 V70"/><path d="M236 125 L290 80"/><path d="M242 165 L300 190"/><path d="M158 125 L108 80"/><path d="M160 170 L104 205"/></g>
<g stroke="#333" stroke-width="2.5">
<circle cx="200" cy="52" r="26" fill="#cfe8ff"/>
<circle cx="306" cy="66" r="26" fill="#ffd3d3"/>
<circle cx="316" cy="200" r="26" fill="#ffe8a3"/>
<circle cx="92" cy="66" r="26" fill="#d6f2d0"/>
<circle cx="86" cy="215" r="26" fill="#e6d4ff"/></g>
<ellipse cx="200" cy="52" rx="14" ry="8" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="200" cy="52" r="4" fill="#333"/>
<path d="M296 66 Q306 52 316 66 Q306 80 296 66Z" fill="#f48fb1" stroke="#333" stroke-width="2"/>
<path d="M306 200 Q316 188 326 200" fill="none" stroke="#333" stroke-width="3"/><path d="M310 205 L322 205" stroke="#333" stroke-width="3"/>
<path d="M86 52 Q80 66 86 78" fill="none" stroke="#333" stroke-width="3"/><path d="M96 54 q10 6 0 20" fill="none" stroke="#333" stroke-width="3"/>
<path d="M76 222 Q86 208 96 222" fill="none" stroke="#333" stroke-width="3"/><path d="M80 205 Q86 196 92 205" fill="none" stroke="#333" stroke-width="3"/>`;

const U39 = un(
  'afrikaans-skryf-beskrywing',
  ['Skryf: beskrywende skryfwerk', 'Writing: descriptions'],
  ['Teken \'n prentjie met woorde: sien, hoor, ruik, proe en voel.', 'Paint a picture with words.'],
  'artist-palette',
  ['9-11'],
  [
    pg(
      'Drie dele',
      `\'n Beskrywing wys die leser \'n prentjie in woorde. Dit het drie dele.\n\n1. Inleiding: sê wat of wie jy beskryf en waar.\n2. Beskrywing: die besonderhede, in \'n logiese volgorde (van links na regs, van naby na ver, van bo na onder).\n3. Slot: sê hoe jy daaroor voel, of eindig met \'n goeie beeld.\n\nWat jy beskryf, kan \'n mens, \'n dier, \'n plek of \'n ding wees.`,
      { pic: 'writing-hand' },
    ),
    pg(
      'Modelbeskrywing: die mark',
      `Elke Saterdag verander die dorpsplein in \'n kleurryke mark. Die lug ruik na vars koffie, warm vetkoek en kruie. Tannies in helder kopdoeke roep: "Appels, drie vir R10!" Kinders hardloop tussen die staanplekke deur, en iewers speel \'n ou man op \'n konsertina.\n\nEk koop \'n klam, soet koeksister, en die stroop plak aan my vingers. Toe ek huis toe stap, het die geur van vetkoek my nog gevolg.`,
      { pic: 'shopping-bags' },
    ),
    pg(
      'Die vyf sintuie',
      `Die sterkste beskrywings gebruik meer as net sig.\n\nSien: kleur, vorm, grootte\nHoor: geluide, stilte\nRuik: geure\nProe: soet, suur, sout, bitter\nVoel: warm, koud, growwe of sagte oppervlak\n\nOp die prent is daar vyf sintuie rondom die kop. Probeer by elke beskrywing minstens drie gebruik.`,
      {
        diagram: dg(SINTUIE, [
          ['sien', 216, 36, 'Sien', 'Kleure, vorms en grootte: die oë.'],
          ['ruik', 322, 50, 'Ruik', 'Geure van koffie, reën of vetkoek: die neus.'],
          ['proe', 332, 184, 'Proe', 'Soet, suur, sout of bitter: die mond.'],
          ['hoor', 108, 50, 'Hoor', 'Geluide en stilte: die ore.'],
          ['voel', 102, 199, 'Voel', 'Warm, koud, glad of rof: die vel en hande.'],
        ]),
      },
    ),
    pg(
      'Kragtige woorde',
      `Kies woorde wat \'n duidelike prentjie gee.\n\nPlain: Die kat loop stil. Beter: Die kat sluip stil.\nPlain: Die lug was mooi. Beter: Die lug was vlammend oranje en pienk.\nPlain: Die tamatie was rooi. Beter: Die tamatie was bloedrooi en so blink soos \'n spieël.\n\nSterk werkwoorde (sluip, stamp, skree), presiese byvoeglike naamwoorde en \'n goeie vergelyking doen meer werk as baie klein woordjies soos "baie", "lekker" en "mooi".`,
      { pic: 'magnifying-glass-tilted-left', fun: 'Skrywers sê: "Wys, moenie vertel nie." Skryf nie "Pieter was senuweeagtig" nie, maar "Pieter se hande was klam en sy knieë het geskud."' },
    ),
    pg(
      'Modelbeskrywing: die donderstorm',
      `Eers word die lug swart. Die wind val die tuin aan en skud die bome. Die eerste druppels tik soos klein klippies op die sinkdak. Dan breek die donderweer los: \'n harde knal, en die hele huis bewe. Die hond kruip onder die tafel in.\n\nToe dit stil word, het die reën \'n koel, aardse reuk uit die grond laat opstyg.\n\nKyk hoe die skrywer sien, hoor, voel en ruik, en hoe die laaste sin die slot is.`,
      { pic: 'cloud-with-lightning-and-rain' },
    ),
  ],
  [
    k(1, 'Uit watter drie dele bestaan \'n beskrywing?', 'Inleiding, beskrywing en slot', ['Opskrif, tabel en kennisgewing', 'Vraag, antwoord en rym', 'Naam, datum en adres'], 'Inleiding, besonderhede, slot.'),
    k(1, 'Hoeveel sintuie kan jy in \'n beskrywing gebruik?', 'Vyf', ['Twee', 'Drie', 'Ses'], 'Sien, hoor, ruik, proe, voel.'),
    k(1, 'Watter woordsoort sê hoe iets lyk?', 'byvoeglike naamwoord', ['selfstandige naamwoord', 'onderskikkende voegwoord', 'aanwysende voornaamwoord'], 'Byvoeglike naamwoorde beskryf selfstandige naamwoorde.'),
    k(1, 'Watter sin is \'n beskrywing?', 'Die ou boom het dik, knoestige takke.', ['Gaan asseblief na die groot boom toe.', 'Hoeveel bome is daar in die tuin?', 'Plant \'n boom langs die huis.'], 'Dit wys hoe die boom lyk.'),
    k(2, 'Watter woord pas die beste: Die kat ___ stil na die voël.', 'sluip', ['gaan', 'doen', 'wees'], '"Sluip" gee \'n prentjie.'),
    k(2, 'Watter sin gee die duidelikste prentjie?', 'Die lug was vlammend oranje en pienk.', ['Die lug was baie mooi en pragtig vanaand.', 'Die lug was lekker en baie aangenaam.', 'Die lug was ordentlik en netjies vanaand.'], 'Kleure en beelde maak dit duidelik.'),
    k(2, 'Watter sintuig gebruik "Die koffie ruik soet en bitter"?', 'reuk', ['gehoor', 'sig', 'smaak'], 'Ruik is die neus se werk.'),
    k(2, 'Watter sintuig gebruik "Die wind het in die bome gehuil"?', 'gehoor (ore)', ['reuk (neus)', 'smaak (tong)', 'tas (vel)'], 'Huil is \'n geluid.'),
    k(2, 'Watter sin gebruik die smaaksintuig?', 'Die suurlemoen was so suur dat my mond saamtrek.', ['Die huis was groot en wit met \'n rooi dak en \'n tuin.', 'Die radio was so hard dat my ore daarvan seergemaak het.', 'Die vloer was so koud dat my voete bevrore gevoel het.'], 'Suur is \'n smaak.'),
    k(2, 'In watter deel gee jy die meeste besonderhede?', 'In die beskrywing (die middel)', ['In die slot (die einde)', 'In die opskrif (die titel)', 'In die handtekening (onderaan)'], 'Die middelste deel is vol besonderhede.'),
    k(3, 'Watter sin beskryf Oupa die beste?', 'Oupa se gesig was geplooi soos droë grond.', ['Oupa is al baie oud en bly in \'n klein huis.', 'Oupa het \'n gesig, ore en \'n neus soos almal.', 'Oupa is \'n man wat al baie jare lank leef.'], 'Dit gebruik \'n vergelyking en \'n beeld.'),
    k(3, '"Die lug was swart en die wind het die bome geskud. Die reën het op die dak gedreun. Ek hou van sokker. Die donderweer het gebulder." Watter sin pas nie?', 'Ek hou van sokker.', ['Die lug was swart.', 'Die reën het op die dak gedreun.', 'Die donderweer het gebulder.'], 'Dit het niks met die storm te doen nie.'),
    k(3, 'Watter sin gebruik sig, gehoor en reuk?', 'Ek het appels gesien, tannies hoor skree en vetkoek geruik.', ['Ek het die rooi appels en die groen druiwe aan die stalletjie gesien.', 'Ek het warm vetkoek geëet en daarna koue sap gedrink by die mark.', 'Die appels was in \'n groot mandjie op die tafel by die mark.'], 'Drie sintuie in een sin.'),
    k(3, 'Watter sin is \'n goeie slot vir die beskrywing van \'n mark?', 'Toe ek weggaan, het die vetkoekgeur my gevolg.', ['En toe het ek \'n ander hoofstuk in my boek begin.', 'Dis die einde van my storie oor die mark.', 'Ek het nog baie ander dinge die hele dag gedoen.'], 'Dit sluit die beeld af.'),
    k(3, '"Die tannie se kopdoek was so helder soos \'n papawer." Watter figuurlike taal word gebruik?', 'vergelyking', ['metafoor', 'personifikasie', 'rym'], '"So ... soos" wys \'n vergelyking.'),
    k(3, 'Kies die sin wat die duidelikste prentjie gee.', 'Die tamatie was bloedrooi en blink soos \'n spieël.', ['Die tamatie was baie mooi en lekker en goed vir slaai.', 'Die tamatie was goed en gereed om geëet te word daardie dag.', 'Die tamatie was daar, op die tafel by die ander groente.'], 'Dit gee kleur en blinkheid.'),
    k(4, 'Watter sin wys dat Pieter senuweeagtig is, sonder om dit te sê?', 'Pieter se hande was klam en sy knieë het geskud.', ['Pieter was baie senuweeagtig voor die groot toets.', 'Pieter was baie, baie senuweeagtig en bang vir die toets.', 'Pieter het nie van toetse gehou nie, en dit het gewys.'], 'Wys, moenie vertel nie.'),
    k(4, 'Die juffrou het kwaad op die klas ___: "Stilte!"', 'geskree', ['gefluister', 'gesing', 'gevra'], 'Skree pas by kwaad wees.'),
    k(4, 'Watter volgorde is logies vir \'n beskrywing van die mark? (B) Die Saterdagmark is die kleurrykste plek in ons dorp. (C) Tannies verkoop appels, koeksisters en blomme. (A) Ek het met \'n glimlag huis toe gestap.', 'B, C, A', ['A, B, C', 'C, A, B', 'B, A, C'], 'Inleiding, besonderhede, slot.'),
    k(4, 'Watter byvoeglike naamwoord pas NIE by \'n sagte, warm herfsdag nie?', 'ysig', ['sonnig', 'goudkleurig', 'rustig'], 'Ysig beteken baie koud.'),
    k(4, 'Waarom is "Die donderweer het gebulder" sterker as "Dit was baie harde donderweer"?', 'Die sterk werkwoord laat jou dit hoor.', ['Dit is langer en het baie meer woorde in.', 'Dit het meer byvoeglike naamwoorde as die ander.', 'Dit het \'n vergelyking met "soos" in.'], '"Gebulder" skep \'n klankbeeld.'),
    k(4, '"Die lug het na vars koffie geruik. Tannies het geroep: Appels, drie vir R10! Ek het \'n warm vetkoek in my hand gehou." Watter drie sintuie word gebruik?', 'reuk, gehoor, tas', ['sig, smaak, gehoor', 'reuk, sig, smaak', 'smaak, tas, sig'], 'Geruik, geroep (gehoor) en \'n warm vetkoek in die hand (tas).'),
    k(5, 'Watter herskrywing van "Die hond was bang" wys die bangheid sonder om dit te sê?', 'Die hond se stert het tussen sy bene gekrul.', ['Die hond was baie bang vir die harde onweer buite.', 'Die hond was doodbang en het die hele tyd bewerig gestaan.', 'Die hond het hard gebel en in die tuin rondgehardloop.'], 'Die lyftaal en geluid wys dit.'),
    k(5, 'Waarom het die skrywer "klippies" gekies in "Die reën het soos klippies op die dak getik"?', 'Dit laat jou die harde, skerp klank hoor.', ['Klippies is groot en swaar en val vinnig.', 'Reën is in die Karoo van klippies gemaak.', 'Dit is korter as druppels en dus makliker om te lees.'], 'Die beeld skep \'n klank.'),
    k(5, 'Watter beskrywing gebruik meer as een sintuig en \'n vergelyking?', 'Die koeksister was warm en die stroop het soos heuning geplak.', ['Die koeksister was lekker en ek het dit baie geniet by die mark vandag.', 'Ek het \'n koeksister by die winkel in die dorp gekoop.', 'Koeksisters is gewild by baie mense in Suid-Afrika.'], 'Tas, smaak en \'n vergelyking.'),
  ],
);

// ───────────── 40: skryf: briewe, e-posse, uitnodigings en dagboek ─────────────
const BRIEF = `
${box(50, 10, 300, 280, '#fffdf4', 6)}
<g stroke="#333" stroke-width="3"><path d="M250 30 H330"/><path d="M270 44 H330"/><path d="M270 62 H330"/></g>
<path d="M70 98 H150" stroke="#333" stroke-width="4"/>
<g stroke="#999" stroke-width="3"><path d="M70 126 H330"/><path d="M70 142 H330"/><path d="M70 158 H320"/><path d="M70 174 H330"/><path d="M70 190 H300"/><path d="M70 206 H330"/></g>
<path d="M70 232 H160" stroke="#333" stroke-width="4"/>
<path d="M70 258 Q90 240 100 258 Q112 276 126 252 Q140 270 150 258" fill="none" stroke="#2a7bbd" stroke-width="3"/>`;

const U40 = un(
  'afrikaans-skryf-briewe',
  ['Skryf: briewe, e-posse, uitnodigings en dagboek', 'Writing: letters, emails, invitations and diaries'],
  ['Skryf \'n brief wat \'n ouma laat glimlag en \'n e-pos wat die juffrou gou verstaan.', 'Letters, emails, invitations and diaries.'],
  'envelope',
  ['6-8', '9-11'],
  [
    pg(
      'Die vriendskaplike brief',
      `\'n Persoonlike brief het vaste dele.\n\n1. Adres van die skrywer (regs bo)\n2. Datum\n3. Aanhef: Liewe Ouma\n4. Inleiding: Hoe gaan dit met jou?\n5. Liggaam: die nuus\n6. Afsluiting: Jou kleinkind\n7. Naam (handtekening)\n\nSkryf vriendelik en informeel, soos jy praat, maar met volledige sinne.`,
      {
        diagram: dg(BRIEF, [
          ['adres', 290, 37, 'Adres', 'Die skrywer se adres, regs bo, dan die datum.'],
          ['aanhef', 110, 98, 'Aanhef', 'Die groet: Liewe Ouma.'],
          ['liggaam', 200, 166, 'Inleiding en liggaam', 'Die boodskap in kort paragrawe.'],
          ['afsluiting', 115, 232, 'Afsluiting', 'Jou kleinkind, Jou vriend: pas by die aanhef.'],
          ['naam', 105, 258, 'Naam', 'Jou naam of handtekening heel laaste.'],
        ]),
      },
    ),
    pg(
      'Die besigheidsbrief',
      `\'n Besigheidsbrief is kort, beleef en formeel. Dit het \'n adres, \'n datum en \'n aanhef, soos "Geagte Heer/Dame". Skryf kort en duidelik wat jy wil hê, bedank, en eindig met "Die uwe" en jou naam.\n\nVoorbeeld: Geagte Heer/Dame. Ek wil graag weet of die skoolsaal op 14 Oktober beskikbaar is vir \'n konsert. Dankie vir u hulp. Die uwe, Pieter Botha.\n\nGebruik nie "Haai" of grappies nie.`,
      { pic: 'briefcase' },
    ),
    pg(
      'E-pos en SMS',
      `\'n E-pos het velde.\nAan: die ontvanger se e-posadres\nVan: jy\nOnderwerp: \'n kort opskrif\nBoodskap: die inhoud\n\nSkryf \'n duidelike onderwerp, soos "Siek verlof vir Tumelo". Begin met \'n groet en eindig met jou naam.\n\nBy \'n sms of kitsboodskap hou jy dit kort, maar skryf steeds duidelik. Gebruik \'n vriendelike toon, ook as jy haastig is.`,
      { pic: 'e-mail' },
    ),
    pg(
      'Die uitnodiging',
      `\'n Uitnodiging moet vir die genooide alles sê wat hulle moet weet.\n• Wie nooi? Wie word genooi?\n• Waarvoor? (aard van die funksie)\n• Wanneer? (datum en tyd)\n• Waar? (plek)\n• Kleredrag of wat om saam te bring\n• Hoe om te antwoord\n\nVoorbeeld: Pieter nooi jou na sy verjaarsdagpartytjie op 14 Oktober om 15:00 by Dorpstraat 12. Bring jou swemklere.`,
      { pic: 'party-popper' },
    ),
    pg(
      'Die dagboek',
      `In \'n dagboek skryf jy vir jouself. Jy begin met die datum, skryf in die eerste persoon (ek) en gewoonlik in die verlede tyd. Die styl is informeel.\n\nDinsdag, 3 Junie\nVandag het ek my eerste prys gewen. My hande het gebewe toe die juffrou my naam geroep het. Ek het gedink my hart gaan uit my bors spring!\n\nSkryf wat gebeur het, en hoe jy gevoel het.`,
      { pic: 'notebook', fun: 'Anne Frank se dagboek is een van die bekendste dagboeke ter wêreld. Sy het dit geskryf toe sy \'n tiener was.' },
    ),
  ],
  [
    k(1, 'Hoe begin \'n vriendskaplike brief?', 'Met \'n aanhef soos "Liewe Ouma"', ['Met die handtekening onderaan', 'Met die onderwerp bo-aan die bladsy', 'Met "Die uwe" aan die einde'], 'Die aanhef is die groet bo-aan.'),
    k(1, 'Watter deel kom heel laaste in \'n brief?', 'Die naam (handtekening)', ['Die aanhef bo-aan die bladsy', 'Die datum in die hoek', 'Die adres bo die datum'], 'Dit is die laaste ding.'),
    k(1, 'Wat staan in die Onderwerp-veld van \'n e-pos?', '\'n Kort opskrif wat sê waaroor dit gaan', ['Die hele boodskap met aanhef en afsluiting', 'Die ontvanger se e-posadres', 'Jou handtekening en naam'], 'Die onderwerp is die opskrif.'),
    k(1, 'Wat moet in \'n uitnodiging staan?', 'Wat, wanneer en waar', ['Net die gas se naam', 'Jou gunsteling kleur', 'Die weer van gister'], 'Die genooide moet dit weet.'),
    k(2, 'Watter aanhef pas by \'n brief aan jou ouma?', 'Liewe Ouma', ['Geagte Heer/Dame', 'Aan die bestuurder', 'Geagte Mnr.'], 'Warm en persoonlik.'),
    k(2, 'Watter aanhef pas by \'n besigheidsbrief aan \'n onbekende?', 'Geagte Heer/Dame', ['Liewe Ouma Annie', 'Haai ou maat', 'Dag, my maatjie'], 'Formeel en beleef.'),
    k(2, 'Hoe sluit \'n besigheidsbrief af?', 'Die uwe', ['Liefde', 'Totsiens vriend', 'Hoeka'], 'Formele afsluiting.'),
    k(2, 'Watter veld in \'n e-pos is vir die ontvanger se adres?', 'Aan', ['Van', 'Onderwerp', 'Boodskap'], '"Aan" wys wie dit kry.'),
    k(2, 'In watter tyd skryf jy gewoonlik \'n dagboek?', 'verlede tyd', ['toekomende tyd', 'bevelvorm', 'teenwoordige tyd'], 'Jy skryf oor wat gebeur het.'),
    k(2, 'Waarmee begin \'n dagboekinskrywing?', 'Die datum', ['Geagte Heer/Dame', 'Die onderwerp', 'Die slagspreuk'], 'Die datum wys wanneer dit gebeur het.'),
    k(3, 'Watter volgorde is reg vir \'n vriendskaplike brief?', 'Datum, aanhef, inleiding, liggaam, afsluiting, naam', ['Aanhef, datum, naam, inleiding, liggaam, afsluiting', 'Naam, aanhef, liggaam, datum, inleiding', 'Afsluiting, aanhef, datum, liggaam, inleiding, naam'], 'Dit is die vaste volgorde.'),
    k(3, 'Watter e-pos-onderwerp is die beste?', 'Uitnodiging: Anna se verjaarsdag, 14 Okt.', ['Hallo, ek het \'n vraag vir jou asseblief', 'Lees dit asseblief so gou as moontlik', 'Belangrik!!! Moet dit nie misgaan nie, asseblief!!!'], 'Dit sê waaroor die e-pos gaan.'),
    k(3, '"Pieter nooi jou na sy verjaarsdagpartytjie op 14 Oktober om 15:00. Kom speel!" Wat ontbreek?', 'Die plek', ['Die datum', 'Die tyd', 'Wie nooi'], 'Dit sê nie waar dit is nie.'),
    k(3, 'Watter dagboekinskrywing is reg?', 'Vandag het ek my eerste doel gedoen.', ['Vandag sal ek my eerste doel doen in die wedstryd.', 'Doen jou huiswerk asseblief voor ete.', 'Die doelskopper is \'n sokkerspeler van ons span.'], 'Eerste persoon en verlede tyd.'),
    k(3, 'Watter toon pas by \'n brief aan \'n vriend?', 'Vriendelik en informeel', ['Baie formeel en beleef', 'Bevelend en kortaf', 'Vol afkortings en simbole'], 'Dit is \'n persoonlike brief.'),
    k(3, 'Watter afsluiting pas by \'n brief aan \'n vriend?', 'Jou vriend, Tumelo', ['Die uwe, Tumelo', 'Hoogagtend, Tumelo', 'Met groot eerbied, Tumelo'], 'Dit pas by \'n vriendskaplike toon.'),
    k(3, 'Watter deel van die brief bevat "Ek skryf om te vra of ..."?', 'Die inleiding', ['Die aanhef', 'Die afsluiting', 'Die adres'], 'Dit sê waarom jy skryf.'),
    k(4, 'Waarom is "Haai Mnr. Botha, gee my jou prys!" nie reg vir \'n besigheidsbrief nie?', 'Dit is te informeel en nie beleef nie.', ['Dit is te kort en sê nie genoeg nie.', 'Dit het nie \'n datum of \'n adres bo-aan nie.', 'Dit het te veel woorde vir \'n brief.'], 'Besigheidsbriewe is formeel en beleef.'),
    k(4, 'Watter e-posboodskap is beleef en duidelik?', 'Goeiedag Juffrou Viljoen. Tumelo is siek en kom nie skool toe nie. Dankie.', ['Tumelo kom vandag nie skool toe nie, hy is siek, vir die juffrou se inligting.', 'Hey! Tumelo is siek, ok? Hy kom nie skool toe nie, dankie.', 'Juffrou, jy moet weet Tumelo is siek en kom nie!!! Doen iets daaroor, dis dringend!!!'], 'Groet, rede, dank en naam.'),
    k(4, 'Watter inskrywing is \'n dagboekinskrywing?', 'Dinsdag, 3 Junie. Vandag het ek my eerste prys gewen.', ['Geagte Heer, ek skryf om te vra hoeveel dit kos om in te skryf ...', 'Gaan almal asseblief nou huis toe en bly daar.', 'Wanneer ek groot is, sal ek \'n prys wen ...'], 'Datum, ek en verlede tyd.'),
    k(4, '"Aan: pa@huis.co.za. Onderwerp: leeg. Boodskap: Kom haal my." Wat ontbreek?', 'Die onderwerp, tyd en plek', ['Net die handtekening aan die einde', 'Die kenteken van die maatskappy', 'Die slagspreuk van die advertensie'], 'Pa weet nie wanneer of waar nie.'),
    k(4, 'Watter inligting is nodig in \'n uitnodiging as die genooide moet antwoord?', 'Hoe en wanneer om te antwoord', ['Die prys van die geskenk wat jy gaan gee', 'Die gasheer se sokgrootte en kleur', 'Die weer van volgende week in die dorp'], 'Die gasheer moet weet of jy kom.'),
    k(5, 'Watter besigheidsbrief-uitleg is reg?', 'Adres, datum, aanhef, boodskap, "Die uwe", naam', ['"Die uwe", datum, aanhef, boodskap, adres, naam', 'Aanhef, naam, datum, boodskap, adres, "Die uwe"', 'Boodskap, adres, datum, aanhef, naam, "Die uwe"'], 'Dit volg die formele uitleg.'),
    k(5, 'Waarom is "Liewe Ouma" en "Jou kleinkind" \'n goeie paar?', 'Die aanhef en afsluiting het dieselfde warm toon.', ['Albei is baie formeel en styf, soos \'n wetlike dokument.', 'Albei is vrae wat iemand moet antwoord.', 'Albei is bevele wat iemand moet gehoorsaam.'], 'Die toon moet konsekwent wees.'),
    k(5, 'Pieter skryf: "Geagte Heer/Dame, Haai, ek wil weet hoeveel \'n kaartjie kos! Totsiens, Pieter." Wat moet verander?', 'Die "Haai", die afsluiting, en gebruik "Die uwe".', ['Net die datum moet bygevoeg word, niks anders nie.', 'Die handtekening moet heeltemal weg wees.', 'Die aanhef moet verander word na "Liewe Pieter".'], 'Die toon is gemeng; \'n formele brief moet deurgaans formeel wees.'),
  ],
);


/** where the national curriculum (CAPS) asks for what each unit teaches */
const CAPS: Record<string, CapsRef[]> = {
  'afrikaans-sinsdele': [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Simple sentence: subject, object, predicate' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Sentence parts and extension' },
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Sentence parts' },
    { grade: 6, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Adverbial and adjectival phrases' },
  ],
  'afrikaans-saamgestelde-sinne': [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Compound sentences' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Complex sentences (main and subordinate clauses)' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Compound sentences' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Main and subordinate clauses' },
  ],
  'afrikaans-direkte-indirekte-rede': [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Direct and indirect speech' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Direct and indirect speech' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Direct and indirect speech' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Direct and indirect speech' },
  ],
  'afrikaans-idiome-spreekwoorde': [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Idioms' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Idioms and proverbs' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Idiomatic expressions' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Idioms and proverbs' },
  ],
  'afrikaans-figuurlike-taal': [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Literal and figurative language, similes' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Literal and figurative language' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Figurative language' },
  ],
  'afrikaans-volksverhale': [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Folklore: myths and legends' },
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Fables, legends and myths' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Folklore' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Folklore' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Myths, legends and fables' },
  ],
  'afrikaans-visuele-tekste': [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Information texts with visual components (tables, graphs)' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Visual texts' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Reports with tables and maps' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Visual texts (graphs, maps, mind maps)' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Visual texts (diagrams, tables, graphs, maps)' },
  ],
  'afrikaans-advertensies-media': [
    { grade: 4, term: 4, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Advertisements and media texts' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Advertisements and posters' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Persuasive texts: advertisements' },
  ],
  'afrikaans-skryf-beskrywing': [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Descriptive writing' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Descriptive writing' },
    { grade: 6, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Descriptive essay' },
  ],
  'afrikaans-skryf-briewe': [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Diary entries and letters' },
    { grade: 4, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Letters and invitations' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Letters and diary entries' },
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Letters' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Friendly letter and diary' },
  ],
};

export const UNITS_AFRIKAANS4: Unit[] = [U31, U32, U33, U34, U35, U36, U37, U38, U39, U40].map((u) => ({ ...u, caps: CAPS[u.id] }));
