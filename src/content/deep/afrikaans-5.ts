// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 4-6), units 41-50: reports, clauses, passive, punctuation,
// word formation, poetic devices, critical awareness, register, reviews/summaries, figures of speech.
// Language course: the text of lessons and questions is in Afrikaans only (the same string in `af` and `en`).
import { B, type Ask, type Diagram, type Page, type Unit } from './kit';

/** one question: hardness, question, right answer, three wrong answers, why */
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
/** a diagram whose part names and infos are the same in both languages */
const dg = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: B(name, name), info: B(info, info) })),
});

// ───────────────────────── Unit 41: verslae en nuusberigte ─────────────────────────

const PYRAMID = `
<rect x="90" y="6" width="220" height="20" rx="6" fill="#c9def5" stroke="#333" stroke-width="2"/>
<polygon points="50,34 350,34 310,104 90,104" fill="#ffc98a" stroke="#333" stroke-width="2"/>
<polygon points="90,110 310,110 270,180 130,180" fill="#ffe7a3" stroke="#333" stroke-width="2"/>
<polygon points="130,186 270,186 200,280" fill="#e3f1c9" stroke="#333" stroke-width="2"/>
<g stroke="#8a6a3a" stroke-width="3" stroke-linecap="round"><path d="M110 55h180M120 72h160M130 89h140"/><path d="M135 128h130M148 145h104M158 162h84"/><path d="M165 204h70M178 222h44"/></g>
<polygon points="372,40 392,40 392,200 398,200 382,250 366,200 372,200" fill="#f4a6a6" stroke="#333" stroke-width="2"/>`;

const U41: Unit = {
  id: 'afrikaans-verslag-nuusberig',
  title: B('Skryf: verslae en nuusberigte', 'Writing: reports and news'),
  blurb: B(`Skryf soos 'n joernalis: die belangrikste feite eerste!`, `Write like a journalist: the most important facts first!`),
  pic: 'newspaper',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: News and factual reports' },
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Factual reports' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Newspaper reports' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Reports from tables and maps' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Short reports' },
  ],
  pages: [
    pg(`Wat is 'n verslag?`, `'n Verslag of nuusberig vertel wat regtig gebeur het. Dit gee feite, nie die skrywer se mening nie.

'n Verslag word in die derde persoon geskryf (hy, sy, hulle, die leerlinge) en gewoonlik in die verlede tyd, want die gebeurtenis is verby: "Die brandweer het die vuur geblus."

Woorde soos "verskriklik", "pragtig" of "ek dink" gee 'n mening. Jy los hulle uit.`, 'newspaper', 'Die eerste Afrikaanse koerant in Suid-Afrika het in 1876 in Paarl verskyn: Die Afrikaanse Patriot.'),
    pg('Die ses vrae', `'n Goeie verslag beantwoord ses vrae:
• Wie? (die mense wat betrokke was)
• Wat? (wat het gebeur?)
• Waar? (die plek)
• Wanneer? (dag en tyd)
• Waarom? (die rede of oorsaak)
• Hoe? (op watter manier het dit gebeur?)

Voorbeeld: "Leerlinge van Laerskool Protea (wie) het Saterdagoggend (wanneer) op die dorp se sportgronde (waar) 'n atletiekdag (wat) gehou."`, 'red-question-mark'),
    pg('Die omgekeerde piramide', `Joernaliste skryf met die belangrikste feite eerste. Dit noem ons die omgekeerde piramide: die wye deel is bo, en die inligting word na onder al minder belangrik.

Bo kom die opskrif en die kernparagraaf met wie, wat, waar en wanneer. Dan volg die besonderhede (waarom en hoe). Heel onder kom agtergrond of die slot.

Só kry die leser die kernfeite dadelik, selfs as hy ophou lees.`, 'newspaper', undefined,
      dg(PYRAMID, [
        ['kop', 200, 16, `Opskrif`, `Kort en duidelik: sê waaroor die berig gaan, bv. "Brand verwoes skoolsaal".`],
        ['kern', 200, 70, `Kernparagraaf`, `Die belangrikste feite: wie, wat, waar en wanneer.`],
        ['besonder', 200, 146, `Besonderhede`, `Waarom en hoe dit gebeur het, en wat mense gesê het.`],
        ['slot', 200, 216, `Slot of agtergrond`, `Die minste belangrike inligting, of wat daarna gebeur. Dit kan afgesny word.`],
        ['pyl', 382, 150, `Belangrikheid`, `Die pyl wys: die belangrikste feite is bo, na onder word dit minder belangrik.`],
      ])),
    pg('Opskrif, volgorde en slot', `Die opskrif is kort en sê waaroor die berig gaan. Dit is gewoonlik nie 'n volledige sin nie: "Leerlinge vind verlore hondjie".

Die gebeure word in die regte volgorde (tydsorde) vertel: eers wat eerste gebeur het, dan wat daarna gebeur het.

Die slot sê wat daarna gebeur of gaan gebeur, byvoorbeeld: "Die skool sal Dinsdag weer oopmaak." 'n Verslag eindig nie met "Ek hoop dit gebeur nooit weer nie" nie, want dit is 'n mening.`, 'stopwatch'),
    pg('Feit of mening?', `Lees die voorbeeldverslag:

"Brand by skool. 'n Brand het Maandag om 14:00 in die skoolsaal van Laerskool Rooibos uitgebreek. Die skoolhoof, mnr. Pieterse, het al 240 leerlinge veilig na die speelgrond gelei. Volgens die brandweer het 'n kortsluiting die vuur veroorsaak. Die brandweer het die vuur om 15:00 geblus en niemand is beseer nie. Die skool sal Dinsdag weer oopmaak."

Sê wie, wat, waar en wanneer! Let op: "volgens die brandweer" wys waar die inligting vandaan kom.`, 'fire-engine'),
  ],
  asks: [
    k(1, `Watter vraagwoord vra na die plek waar iets gebeur het?`, `Waar`, [`Wie`, `Wanneer`, `Waarom`], `"Waar" gee die plek, "wanneer" die tyd.`),
    k(1, `In watter persoon word 'n verslag geskryf?`, `Die derde persoon (hy, sy, hulle)`, [`Die eerste persoon (ek, ons)`, `Die tweede persoon (jy, julle)`, `Die eerste persoon meervoud (ons)`], `'n Verslag gee feite oor ander, daarom word dit in die derde persoon geskryf.`),
    k(1, `Wat staan in die kernparagraaf van 'n nuusberig?`, `Die kernfeite: wie, wat, waar en wanneer`, [`Net die skrywer se persoonlike mening daaroor`, `Die minste belangrike besonderhede en agtergrond`, `'n Gedig of storie oor die gebeurtenis`], `Die kernparagraaf kom eerste en bevat die kernfeite.`),
    k(1, `Wat doen 'n opskrif?`, `Dit sê kortliks waaroor die berig gaan.`, [`Dit vertel die hele storie van begin tot einde.`, `Dit gee die skrywer se mening oor die gebeure.`, `Dit verklap hoe die berig gaan eindig.`], `'n Opskrif is kort en trek die leser se aandag.`),
    k(2, `Watter sin gee 'n mening en hoort NIE in 'n verslag nie?`, `Die optog was sonder twyfel die vervelendste ooit.`, [`Die optog het Saterdag om 10:00 by die kerk begin.`, `Meer as honderd mense het aan die optog deelgeneem.`, `Die optog het by die markplein in die dorp geëindig.`], `"Vervelendste" is 'n mening; die ander sinne is feite wat jy kan nagaan.`),
    k(2, `"Laerskool Protea se atletiekdag het Saterdag op die dorp se sportgronde plaasgevind." Watter vraag word in hierdie sin NIE beantwoord nie?`, `Waarom dit plaasgevind het`, [`Wie dit gehou het`, `Waar dit plaasgevind het`, `Wanneer dit plaasgevind het`], `Die skool (wie), die atletiekdag (wat), die sportgronde (waar) en Saterdag (wanneer) staan almal in die sin, maar nie die rede nie.`),
    k(2, `In watter tyd word 'n verslag gewoonlik geskryf?`, `Die verlede tyd`, [`Die toekomende tyd`, `Die teenwoordige tyd`, `Die bevelvorm`], `Die gebeurtenis is al verby, so die werkwoorde staan in die verlede tyd.`),
    k(2, `Waarom word die omgekeerde piramide gebruik?`, `Die leser kry die kernfeite dadelik.`, [`Dit maak die berig langer as nodig.`, `Dit laat die slot baie spannend lyk.`, `Dit laat die skrywer sy mening eerste gee.`], `Die belangrikste inligting is bo, die minste belangrike onder.`),
    k(2, `Watter opskrif pas die beste by 'n berig oor twee leerlinge wat 'n verlore hondjie gevind het?`, `Leerlinge vind verlore hondjie`, [`Hondjies is die beste troeteldiere`, `Dit was 'n baie, baie lekker dag vir almal wat daar was`, `Hondjie`], `'n Goeie opskrif is kort en sê wat gebeur het, sonder mening.`),
    k(2, `Watter volgorde is die beste vir 'n verslag?`, `Opskrif, kernparagraaf, besonderhede, slot`, [`Slot, opskrif, besonderhede, kernparagraaf`, `Besonderhede, slot, opskrif, kernparagraaf`, `Kernparagraaf, slot, opskrif, besonderhede`], `Die opskrif en die kernfeite kom eerste; die slot kom laaste.`),
    k(3, `Watter sin pas die beste aan die einde (slot) van 'n berig oor 'n skoolbrand?`, `Die skool sal Dinsdag weer oopmaak.`, [`'n Brand het Maandag om 14:00 in die saal uitgebreek.`, `Ek hoop dit gebeur nooit weer nie!`, `Wie sal ons nou help om die saal te herbou?`], `Die slot gee feite oor wat daarna gebeur. Die tweede is die kernsin, die derde 'n mening en die vierde 'n vraag.`),
    k(3, `Tabel: Skool Protea het 3 goue medaljes, Skool Vallei 5 en Skool Duine 2. Watter sin gee die inligting korrek weer?`, `Skool Vallei het die meeste goue medaljes gewen, naamlik vyf.`, [`Skool Protea het die meeste goue medaljes gewen.`, `Skool Duine het twee meer as Skool Protea gewen.`, `Skool Protea en Skool Vallei het ewe veel goue medaljes gewen.`], `5 is meer as 3 en 2; Duine het een minder as Protea, nie twee meer nie.`),
    k(3, `Watter sin is nie reg vir 'n verslag nie?`, `Ek het gesien hoe kinders hardloop.`, [`Die kinders het vinnig om die baan gehardloop.`, `Die onderwyser het die wenner aangekondig.`, `Die wedloop het om 09:00 by die skool begin.`], `'n Verslag gebruik die derde persoon, nie "ek" nie.`),
    k(3, `Watter sin beantwoord die vraag HOE?`, `Die brandweermanne het die vuur met slange geblus.`, [`Die brand het om 14:00 by die skool uitgebreek.`, `Die brand was in die skoolsaal langs die kantoor.`, `'n Kortsluiting in die kombuis het die vuur veroorsaak.`], `"Hoe" vra na die manier. Die ander sinne gee die tyd, die plek en die oorsaak.`),
    k(3, `Watter openingsin is die beste vir 'n berig oor 'n ongeluk?`, `Twee taxi's het Vrydag op die N1 gebots.`, [`Dit was 'n verskriklike, hartseer ongeluk!`, `Die dokter het later gesê almal sal gesond word.`, `Padongelukke gebeur elke dag in die land.`], `Die eerste sin noem dadelik wie, wat, waar en wanneer.`),
    k(3, `Waarom skryf 'n joernalis soms "volgens die polisie" in 'n berig?`, `Dit wys waar die inligting vandaan kom.`, [`Dit laat die berig langer lyk.`, `Dit wys dat die joernalis 'n mening het.`, `Dit is die opskrif van die berig.`], `Feite word meer betroubaar as die bron genoem word.`),
    k(4, `Watter sin is die mees feitelike?`, `Die storm het die dakke van 40 huise afgewaai.`, [`Die verskriklike storm het die hele dorp getref.`, `Die arme mense het in die storm alles verloor.`, `Dit was die ergste storm wat die dorp ooit beleef het.`], `Die woorde "verskriklike", "arme" en "ergste" gee meninge; "veertig huise" kan nagegaan word.`),
    k(4, `(1) Die brandweer het die vuur om 15:00 geblus. (2) Om 14:00 het rook uit die saal begin opstyg. (3) Om 14:05 het die skoolhoof die kinders na die speelgrond gelei. In watter volgorde het dit gebeur?`, `2, 3, 1`, [`1, 2, 3`, `3, 1, 2`, `2, 1, 3`], `Rook (14:00), kinders buite (14:05), vuur geblus (15:00): kyk na die tye.`),
    k(4, `Waarom hoort "Dit was die ergste ramp ooit" nie in 'n verslag nie?`, `Dit is 'n mening wat jy nie kan bewys nie.`, [`Dit is te kort en sê te min vir 'n verslag.`, `Dit staan in die verlede tyd, en dit mag nie.`, `Dit noem nie die plek en die tyd van die ramp nie.`], `'n Verslag bevat feite wat nagegaan kan word.`),
    k(4, `"'n Brand het gister om 14:00 uitgebreek." Wat ontbreek in hierdie kernsin?`, `Waar dit gebeur het`, [`Wanneer dit gebeur het`, `Wat gebeur het`, `Hoe laat dit gebeur het`], `Die sin sê wat (brand), wanneer (gister) en hoe laat (14:00), maar nie die plek nie.`),
    k(4, `Tabel: 40 leerlinge het vir die kompetisie ingeskryf; 30 het opgedaag. Watter sin klop met die tabel?`, `Een kwart van die leerlinge het nie opgedaag nie.`, [`Die helfte van die leerlinge het nie opgedaag nie.`, `Drie kwart van die leerlinge het nie opgedaag nie.`, `Al die ingeskrewe leerlinge het opgedaag.`], `40 − 30 = 10, en 10 is 'n kwart van 40.`),
    k(5, `Wat is die verskil tussen "Die toets was moeilik" en "Veertien van die dertig leerlinge het onder 50% gekry"?`, `Die eerste is 'n mening; die tweede is 'n feit.`, [`Die eerste is 'n feit; die tweede is 'n mening.`, `Albei is meninge wat jy nie kan nagaan nie.`, `Albei is feite wat jy maklik kan nagaan.`], `Wat vir een kind moeilik is, kan vir 'n ander maklik wees; 'n getal kan nagegaan word.`),
    k(5, `'n Koerant moet 'n berig verkort omdat daar nie genoeg plek is nie. Waarom is dit maklik as die omgekeerde piramide gebruik is?`, `Die einde kan afgesny word sonder om kernfeite te verloor.`, [`Die opskrif kan weggelaat word, want dit herhaal die berig.`, `Die kernparagraaf kan afgesny word omdat dit herhaal word.`, `Almal se name moet eers verwyder word om plek te spaar.`], `Die belangrikste inligting is bo; wat onder staan, is die minste belangrik.`),
    k(5, `Berig A: "Pieter Dlamini (11) het Saterdag by Laerskool Protea die 100 m in 14,2 sekondes gewen." Berig B: "Dit was 'n baie warm dag en baie mense het gekom om te kyk." Waarom is A 'n beter opening?`, `Dit noem dadelik wie, wat, waar en wanneer.`, [`Dit is langer en bevat baie meer woorde as B.`, `Dit gee die skrywer se mening oor die wedloop.`, `Dit begin met die weer, wat altyd die belangrikste is.`], `B gee net algemene inligting, nie die kernfeite nie.`),
  ],
};

// ───────────────────────── Unit 42: bysinne en frases ─────────────────────────

const CLAUSE_TREE = `
<rect x="40" y="25" width="320" height="56" rx="12" fill="#cde7ff" stroke="#333" stroke-width="2"/>
<path d="M120 81V118H110M280 81V118H295" fill="none" stroke="#333" stroke-width="2"/>
<rect x="30" y="125" width="190" height="64" rx="12" fill="#ffe3b8" stroke="#333" stroke-width="2"/>
<rect x="40" y="135" width="44" height="44" rx="8" fill="#ffb347" stroke="#333" stroke-width="2"/>
<rect x="172" y="135" width="38" height="44" rx="8" fill="#f4a6a6" stroke="#333" stroke-width="2"/>
<path d="M96 157h64" stroke="#8a6a3a" stroke-width="4" stroke-linecap="round"/>
<rect x="240" y="125" width="130" height="64" rx="12" fill="#d8f0cc" stroke="#333" stroke-width="2"/>
<path d="M254 157h100" stroke="#5a8a3a" stroke-width="4" stroke-linecap="round"/>
<path d="M60 215h280M60 240h220M60 265h250" stroke="#bbb" stroke-width="5" stroke-linecap="round"/>`;

const U42: Unit = {
  id: 'afrikaans-bysinne-frases',
  title: B('Bysinne en frases', 'Subordinate clauses and phrases'),
  blurb: B(`Sinne binne-in sinne! Leer die bouwerk van lang sinne ken.`, `Sentences inside sentences! Learn how long sentences are built.`),
  pic: 'link',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Subordinate clauses and phrases' },
  ],
  pages: [
    pg(`Hoofsin en bysin`, `'n Hoofsin kan alleen as 'n sin staan: "Die seun praat."

'n Bysin kan nie alleen staan nie. Dit begin met 'n voegwoord (omdat, sodat, toe, terwyl) of met "wat", en dit hang van die hoofsin af. Voorbeeld: "Die seun praat sodat die dak dreun."

"Sodat die dak dreun" is die bysin. Dit het sy eie onderwerp (die dak) en werkwoord (dreun), maar dit maak nie sin sonder die hoofsin nie.`, 'link'),
    pg(`Die bywoordelike bysin`, `'n Bywoordelike bysin vertel meer van die werkwoord, soos 'n bywoord. Dit sê:
• wanneer: Toe die son opkom, het Sipho die beeste gelei. (tyd: toe, terwyl, nadat, voordat)
• hoekom: Ons bly binne omdat dit reën. (rede: omdat)
• waarvoor: Pa het die lig aangeskakel sodat ons beter kon sien. (doel: sodat)

Let op: as die bysin voor die hoofsin staan, volg 'n komma en word die werkwoord van die hoofsin die tweede woord: "Omdat dit reën, bly ons binne."`, 'cloud-with-rain'),
    pg(`Die byvoeglike bysin`, `'n Byvoeglike bysin vertel meer van 'n selfstandige naamwoord, soos 'n byvoeglike naamwoord. Dit begin gewoonlik met "wat" en sê watter of wat vir 'n soort:

"Die kinders wat groot voete het, loop vinnig."

"Wat groot voete het" sê watter kinders. Daarom noem ons dit 'n byvoeglike bysin (ook 'n betrekkike bysin). Die werkwoord staan aan die einde van die bysin: "wat groot voete het".`, 'footprints'),
    pg(`Frases en die sinsboom`, `'n Frase is 'n groep woorde wat saam hoort, maar wat nie sy eie onderwerp en werkwoord het nie. Voorbeeld: "met die mooi stem" en "na die skool".

Die byvoeglike frase vertel meer van 'n naamwoord: "Die meisie met die mooi stem het gewen."
Die bywoordelike frase vertel meer van die werkwoord: "Ons speel sokker na die skool."

'n Bysin het wél 'n eie werkwoord: "nadat die skool uitgaan".`, 'deciduous-tree' , undefined,
      dg(CLAUSE_TREE, [
        ['hoof', 200, 53, `Hoofsin`, `Kan alleen staan en het 'n eie onderwerp en werkwoord. Dit is die "stam" van die sin.`],
        ['voeg', 62, 157, `Voegwoord`, `Die woordjie wat die bysin begin, bv. omdat, sodat, toe, terwyl, of "wat".`],
        ['bysin', 128, 157, `Bysin`, `Sinsdeel met sy eie onderwerp en werkwoord, wat van die hoofsin afhang.`],
        ['werk', 191, 157, `Werkwoord in die bysin`, `In die bysin staan die werkwoord gewoonlik aan die einde.`],
        ['frase', 305, 157, `Frase`, `Groep woorde sonder eie onderwerp en werkwoord, bv. "met die mooi stem".`],
      ])),
    pg(`Die werkwoord in die bysin`, `In 'n hoofsin staan die werkwoord op die tweede plek: "Ek bly tuis." Maar in 'n bysin gaan die werkwoord na die einde:

• "Ek bly tuis omdat ek siek is."
• "Ek weet dat Pieter môre kom."
• "Hy het gelag toe hy die grap gehoor het."

Lees hierdie stukkie en soek die bysinne: "Toe die taxi by die stasie stop, het Lerato uitgeklim. Sy het gehaas omdat die trein vroeg vertrek. Die man wat langs haar gesit het, het haar tas aangegee."`, 'bus-stop'),
  ],
  asks: [
    k(1, `Watter woord begin 'n bywoordelike bysin?`, `omdat`, [`hardloop`, `mooi`, `onder`], `"Omdat" is 'n voegwoord wat 'n bysin van rede begin.`),
    k(1, `"Die seun praat sodat die dak dreun." Wat is die bysin?`, `sodat die dak dreun`, [`Die seun praat hard`, `sodat die dak`, `Die seun praat sodat`], `Die bysin begin by die voegwoord en het sy eie onderwerp (die dak) en werkwoord (dreun).`),
    k(1, `Wat is waar van 'n hoofsin?`, `Dit kan alleen as 'n sin staan.`, [`Dit begin altyd met "omdat".`, `Dit het nooit 'n werkwoord nie.`, `Dit kan nie 'n onderwerp hê nie.`], `'n Hoofsin maak op sy eie sin; 'n bysin nie.`),
    k(1, `Met watter woord begin 'n byvoeglike bysin gewoonlik?`, `wat`, [`omdat`, `sodat`, `terwyl`], `"Die kinders wat groot voete het" gebruik "wat".`),
    k(2, `"Ons het binne gebly omdat dit gereën het." Wat vertel die bysin?`, `Die rede (hoekom)`, [`Die tyd (wanneer)`, `Die plek (waar)`, `Die doel (waarvoor)`], `"Omdat dit gereën het" gee die rede.`),
    k(2, `"Toe die son opkom, het Sipho die beeste gelei." Wat vertel die bysin "toe die son opkom"?`, `Wanneer dit gebeur het`, [`Waar dit alles gebeur het`, `Hoekom dit so gebeur het`, `Wie dit alles gedoen het`], `"Toe" begin 'n bysin van tyd.`),
    k(2, `Waar staan die werkwoord gewoonlik in 'n bysin?`, `Aan die einde van die bysin`, [`Op die eerste plek in die bysin`, `Op die tweede plek in die bysin`, `Voor die onderwerp van die bysin`], `Soos in "omdat ek siek is": die werkwoord kom laaste.`),
    k(2, `"Die kinders wat groot voete het, loop vinnig." Watter deel vertel meer van die kinders?`, `wat groot voete het`, [`loop baie vinnig`, `Die kinders van die skool`, `baie vinnig`], `Dit is 'n byvoeglike bysin: dit sê watter kinders.`),
    k(2, `Waarom is "met die mooi stem" 'n frase en nie 'n bysin nie?`, `Dit het nie 'n eie onderwerp en werkwoord nie.`, [`Dit het geen selfstandige naamwoord of lidwoord nie.`, `Dit staan aan die begin van die hele sin.`, `Dit bestaan uit meer as twee losse woorde.`], `'n Bysin het 'n onderwerp en 'n werkwoord; 'n frase nie.`),
    k(2, `Watter voegwoord begin 'n bysin van tyd?`, `terwyl`, [`omdat`, `sodat`, `maar`], `"Terwyl" dui aan wanneer iets gebeur: "Terwyl Ma kos maak, lees ek."`),
    k(3, `Watter sin is korrek?`, `Ek bly tuis omdat ek siek is.`, [`Ek bly tuis omdat ek is siek.`, `Ek bly tuis omdat is ek siek.`, `Ek bly tuis omdat siek ek is.`], `In die bysin gaan die werkwoord ("is") na die einde.`),
    k(3, `Watter sin is korrek?`, `Omdat dit reën, bly ons binne.`, [`Omdat dit reën, ons bly binne.`, `Omdat dit reën, ons binne bly.`, `Omdat dit reën, binne bly ons.`], `Na 'n bysin aan die begin kom die werkwoord van die hoofsin eerste: "bly ons".`),
    k(3, `"Die man wat langs ons woon, is 'n dokter." Wat doen "wat langs ons woon"?`, `Dit sê watter man dit is.`, [`Dit sê wanneer hy dokter geword het.`, `Dit sê hoekom hy dokter is.`, `Dit vertel meer van die werkwoord "is".`], `Dit is 'n byvoeglike bysin by die naamwoord "man".`),
    k(3, `"Die meisie met die mooi stem het gewen." Wat is "met die mooi stem"?`, `'n Byvoeglike frase oor die meisie`, [`'n Bysin van tyd wat sê wanneer`, `'n Hoofsin met sy eie werkwoord`, `'n Bywoordelike frase wat die plek wys`], `Dit het geen eie werkwoord nie en vertel meer van "meisie".`),
    k(3, `Watter sin bevat 'n bysin (nie net 'n frase nie)?`, `Ons speel sokker nadat die klok lui.`, [`Ons speel sokker na skool in die park.`, `Ons speel sokker op die veld by die skool.`, `Ons speel sokker saam met Tumelo en Sipho.`], `Net "nadat die klok gelui het" het 'n eie onderwerp en werkwoord.`),
    k(3, `Watter sin kombineer "Dit reën. Ons bly binne." korrek met "omdat"?`, `Ons bly binne omdat dit reën.`, [`Ons bly binne omdat reën dit.`, `Omdat ons bly binne dit reën.`, `Ons omdat bly binne dit reën.`], `Die bysin "omdat dit reën" volg die hoofsin, met die werkwoord aan die einde.`),
    k(4, `"Toe die taxi by die stasie stop, het Lerato uitgeklim. Sy het gehaas omdat die trein vroeg vertrek. Die man wat langs haar gesit het, het haar tas aangegee." Hoeveel bysinne is daar?`, `3`, [`1`, `2`, `4`], `"Toe die taxi by die stasie stop", "omdat die trein vroeg vertrek" en "wat langs haar gesit het".`),
    k(4, `"Sy het gehaas omdat die trein vroeg vertrek." Watter soort bysin is "omdat die trein vroeg vertrek"?`, `Bywoordelike bysin van rede`, [`Bywoordelike bysin van manier`, `Byvoeglike bysin by "trein"`, `Hoofsin met eie werkwoord`], `Dit sê hoekom sy gehaas het.`),
    k(4, `"Tumelo het 'n trui aangetrek ..." Watter bysin gee die rede?`, `omdat dit koud was`, [`toe die son opgekom het`, `met die lang warm moue`, `sodat is dit koud`], `"Omdat" gee die rede, en die werkwoord "was" is laaste.`),
    k(4, `Watter sin het die werkwoord in die bysin op die verkeerde plek?`, `Ons wag totdat is die bus hier.`, [`Ek weet dat Pieter siek is.`, `Sy sê dat sy môre kom.`, `Hy het gelag toe hy die grap gehoor het.`], `Dit moet wees: "totdat die bus hier is".`),
    k(4, `Watter een is 'n bysin?`, `wat in die Karoo woon`, [`in die droë Karoo`, `met die mense van die Karoo`, `ver in die droë Karoo`], `Net hierdie groep het 'n eie werkwoord ("woon") en begin met "wat".`),
    k(5, `"Terwyl Ma kos maak, lees ek 'n boek wat ek by die biblioteek geleen het." Hoeveel bysinne is daar?`, `2`, [`1`, `3`, `4`], `"Terwyl Ma kos maak" en "wat ek by die biblioteek geleen het"; die hoofsin is "lees ek 'n boek".`),
    k(5, `Wat is die verskil tussen "Hy was moeg ná die lang dag" en "Hy was moeg nadat hy die hele dag gewerk het"?`, `Die eerste het 'n frase; die tweede 'n bysin.`, [`Die eerste het 'n bysin; die tweede het 'n frase.`, `Albei het 'n bysin met 'n werkwoord.`, `Albei het net 'n frase sonder werkwoord.`], `"ná die lang dag" het geen werkwoord nie; "nadat hy die hele dag gewerk het" het "hy" en "gewerk het".`),
    k(5, `Watter sin bevat sowel 'n byvoeglike bysin as 'n bywoordelike bysin?`, `Die seun wat skoene dra, hardloop omdat hy laat is.`, [`Die seun hardloop vinnig na die skool toe.`, `Die seun met die skoene hardloop vinnig na die skool.`, `Die seun wat skoene dra, hardloop vinnig skool toe.`], `"wat skoene dra" is byvoeglik en "omdat hy laat is" is bywoordelik.`),
  ],
};

// ───────────────────────── Unit 43: bedrywende en lydende vorm ─────────────────────────

const VOICE = `
<rect x="25" y="35" width="110" height="52" rx="10" fill="#cde7ff" stroke="#333" stroke-width="2"/>
<rect x="145" y="35" width="100" height="52" rx="10" fill="#ffd9a8" stroke="#333" stroke-width="2"/>
<rect x="255" y="35" width="120" height="52" rx="10" fill="#d8f0cc" stroke="#333" stroke-width="2"/>
<rect x="25" y="195" width="120" height="52" rx="10" fill="#d8f0cc" stroke="#333" stroke-width="2"/>
<rect x="155" y="195" width="100" height="52" rx="10" fill="#ffd9a8" stroke="#333" stroke-width="2"/>
<rect x="265" y="195" width="30" height="52" rx="8" fill="#e3d0f5" stroke="#333" stroke-width="2"/>
<rect x="305" y="195" width="75" height="52" rx="10" fill="#cde7ff" stroke="#333" stroke-width="2"/>
<g fill="none" stroke="#333" stroke-width="2" stroke-dasharray="6 4"><path d="M80 90C80 140 330 150 340 190"/><path d="M315 90C315 140 85 150 85 190"/></g>
<polygon points="340,190 333,176 347,176" fill="#333"/><polygon points="85,190 78,176 92,176" fill="#333"/>`;

const U43: Unit = {
  id: 'afrikaans-bedrywend-lydend',
  title: B('Bedrywende en lydende vorm', 'Active and passive voice'),
  blurb: B(`Wie doen wat? Draai 'n sin om sonder om die betekenis te verander.`, `Who does what? Turn a sentence around without changing its meaning.`),
  pic: 'counterclockwise-arrows-button',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Active and passive voice' },
    { grade: 4, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Active and passive voice' },
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Active and passive voice' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Active and passive voice' },
  ],
  pages: [
    pg(`Die bedrywende vorm`, `In 'n bedrywende sin doen die onderwerp die handeling: "Die hond byt die man."

Die hond is die onderwerp (die dader) en die man is die voorwerp (die een met wie dit gebeur). Ons kan vra: Wie byt? Die hond. Wie word gebyt? Die man.

Meeste sinne wat jy skryf, is bedrywend: "Ma bak die koek." "Sipho skop die bal."`, 'dog'),
    pg(`Die lydende vorm`, `In 'n lydende sin word die voorwerp die onderwerp. Die dader volg ná "deur":

Bedrywend: Die hond byt die man.
Lydend: Die man word deur die hond gebyt.

Ons gebruik "word" + "deur" + 'n deelwoord (gebyt, geskop, gebak). Die man is nou die onderwerp, die hond staan agter "deur".`, 'repeat-button'),
    pg(`Teenwoordige en verlede tyd`, `Die hulpwerkwoord wys die tyd:
• Teenwoordig: Die koek word deur Ma gebak.
• Verlede: Die koek is deur Ma gebak.
• Toekomend: Die koek sal deur Ma gebak word.

Bedrywende sinne gebruik "het" in die verlede tyd ("Ma het die koek gebak"); lydende sinne gebruik "is". Die tyd bly dieselfde wanneer jy die sin omdraai.`, 'hourglass-not-done', undefined,
      dg(VOICE, [
        ['subj', 80, 61, `Onderwerp (bedrywend)`, `Die dader: die een wat die handeling doen, bv. "Die hond".`],
        ['verb', 195, 61, `Werkwoord`, `"byt" in die bedrywende vorm.`],
        ['obj', 315, 61, `Voorwerp`, `Die een met wie dit gebeur, bv. "die man".`],
        ['pobj', 85, 221, `Nuwe onderwerp (lydend)`, `Die voorwerp word nou die onderwerp: "Die man".`],
        ['pverb', 205, 221, `Word / is + deelwoord`, `"word ... gebyt" (teenwoordig) of "is ... gebyt" (verlede).`],
        ['deur', 280, 221, `deur`, `Die woordjie wat die dader inlei.`],
        ['agent', 342, 221, `Dader`, `Die dader kom agter "deur": "deur die hond".`],
      ])),
    pg(`Waarom die lydende vorm?`, `Soms weet ons nie wie die dader is nie, of dit is nie belangrik nie. Dan laat ons die "deur"-deel weg:

"Die bank is gisteraand beroof."
"Die venster is gebreek."

Koerante gebruik dit dikwels. Ook as die ding wat gebeur het, die belangrikste is: "Die dorp is deur 'n storm getref."

Let op: die deelwoord kry gewoonlik "ge-" (gebak, geskop, gelees). Woorde wat met ver-, be-, ont-, her- begin, kry nie "ge-" nie: "Die huis is deur die bure verkoop."`, 'newspaper'),
    pg(`Draai die sin om`, `Sleutel: onderwerp en voorwerp ruil plekke.

1. Vind die dader (onderwerp) en die voorwerp.
2. Sit die voorwerp eerste.
3. Voeg "word" of "is" by (volgens die tyd).
4. Sit "deur" + die dader.
5. Gebruik die deelwoord.

Bedrywend: Tumelo het die bal geskop.
Lydend: Die bal is deur Tumelo geskop.

Die hulpwerkwoord "het" van die bedrywende sin verdwyn, en "is" kom in die plek.`, 'soccer-ball'),
  ],
  asks: [
    k(1, `Watter sin is bedrywend?`, `Die hond jaag die kat.`, [`Die kat word deur die hond gejaag.`, `Die kat is deur die hond gejaag.`, `Die kat is gejaag.`], `In 'n bedrywende sin doen die onderwerp (die hond) die handeling.`),
    k(1, `Watter sin is lydend?`, `Die koek word deur Ma gebak.`, [`Ma bak die koek vir ons gesin.`, `Ma het die koek gister gebak.`, `Ma sal die koek môreoggend bak.`], `Die voorwerp (die koek) is die onderwerp en die dader volg ná "deur".`),
    k(1, `Watter hulpwerkwoord gebruik ons in die lydende vorm in die teenwoordige tyd?`, `word`, [`het`, `gaan`, `wil`], `"Die brief word geskryf."`),
    k(1, `Watter woordjie lei die dader in 'n lydende sin in?`, `deur`, [`voor`, `onder`, `oor`], `"deur die hond", "deur Ma".`),
    k(2, `Watter sin is die lydende vorm van "Sipho skop die bal"?`, `Die bal word deur Sipho geskop.`, [`Die bal skop deur Sipho.`, `Sipho word deur die bal geskop.`, `Die bal word Sipho geskop.`], `Die voorwerp (bal) kom eerste, dan "word", "deur" en die dader.`),
    k(2, `Watter sin is die bedrywende vorm van "Die wedloop is deur Anna gewen"?`, `Anna het die wedloop gewen.`, [`Anna wen die wedloop.`, `Die wedloop het Anna gewen.`, `Anna is die wedloop gewen.`], `Die tyd is verlede, so die bedrywende sin gebruik "het".`),
    k(2, `"Die koek is deur Ma gebak." Wie het gebak?`, `Ma`, [`Die koek`, `Die kind`, `Dit staan nie in die sin nie`], `Die dader staan agter "deur".`),
    k(2, `In watter tyd staan "Die huis is deur die bure gebou"?`, `Verlede tyd`, [`Teenwoordige tyd`, `Toekomende tyd`, `Dit het geen tyd nie`], `"is ... gebou" is die verlede tyd van die lydende vorm.`),
    k(2, `"Die man word deur die hond gebyt." Wat is die onderwerp van die sin?`, `Die man`, [`die hond`, `gebyt`, `deur`], `In die lydende vorm is die onderwerp die een met wie dit gebeur.`),
    k(2, `Watter sin is die lydende vorm van "Die leerlinge lees die boek"?`, `Die boek word deur die leerlinge gelees.`, [`Die leerlinge word deur die boek gelees.`, `Die boek lees die leerlinge.`, `Die boek is deur die leerlinge lees.`], `Voorwerp eerste, dan "word ... deur" en die deelwoord "gelees".`),
    k(3, `Watter sin is die lydende vorm van "Pa het die kar gewas"?`, `Die kar is deur Pa gewas.`, [`Die kar word deur Pa gewas.`, `Pa is deur die kar gewas.`, `Die kar het deur Pa gewas.`], `Die verlede tyd gebruik "is" in die lydende vorm.`),
    k(3, `Waarom skryf 'n joernalis "Die bank is gisteraand beroof"?`, `Die dader is dalk nog nie bekend nie.`, [`Dit is in die toekomende tyd geskryf.`, `Die bank het self iemand anders beroof.`, `Dit is 'n vraagsin oor die bank.`], `Die lydende vorm laat jou toe om die dader weg te laat.`),
    k(3, `Watter sin is korrek?`, `Die huis is deur die bure verkoop.`, [`Die huis is deur die bure geverkoop.`, `Die huis het deur die bure verkoop.`, `Die huis is die bure verkoop.`], `Deelwoorde van werkwoorde met "ver-" kry nie "ge-" nie.`),
    k(3, `Watter sin noem NIE die dader nie?`, `Die ruit is gisteraand gebreek.`, [`Die ruit is deur die bal gebreek.`, `Die ruit is deur Sipho gebreek.`, `Die ruit is deur die storm gebreek.`], `Daar is geen "deur"-deel nie, dus kom die dader nie voor nie.`),
    k(3, `Watter sin is die bedrywende vorm van "Die dief is deur die polisie gevang"?`, `Die polisie het die dief gevang.`, [`Die polisie is deur die dief gevang.`, `Die dief het die polisie gevang.`, `Die polisie vang die dief.`], `Die polisie is die dader, en die tyd bly verlede.`),
    k(3, `Watter sin is lydend en in die teenwoordige tyd?`, `Die lied word deur die koor gesing.`, [`Die lied is deur die koor gesing.`, `Die koor sing die lied elke dag.`, `Die koor het die lied gisteraand gesing.`], `"word" wys teenwoordige tyd; "is" wys verlede tyd.`),
    k(4, `Watter sin is die lydende vorm van "Tumelo het die koek versier"?`, `Die koek is deur Tumelo versier.`, [`Die koek is deur Tumelo geversier.`, `Tumelo is deur die koek versier.`, `Die koek word deur Tumelo versier.`], `"versier" begin met "ver-" en kry geen "ge-" nie; die tyd is verlede, so "is".`),
    k(4, `Watter sin beteken dieselfde as "Die leeu het die bok gejaag"?`, `Die bok is deur die leeu gejaag.`, [`Die leeu is deur die bok gejaag.`, `Die bok het die leeu gejaag.`, `Die leeu word deur die bok gejaag.`], `Die leeu bly die dader, die bok die voorwerp.`),
    k(4, `"Die bal is deur Sipho skop." Wat is verkeerd?`, `"skop" moet "geskop" wees.`, [`Die woord "deur" moet "van" wees.`, `Die woord "is" moet "het" wees.`, `Sipho moet voor die bal staan.`], `Die lydende vorm gebruik 'n deelwoord met "ge-": geskop.`),
    k(4, `Watter opskrif is in die lydende vorm?`, `Dorp deur storm getref`, [`Brand verwoes die skool`, `Dief steel foon van kind`, `Taxi bots teen groot boom`], `"deur storm getref" gee die dader ná "deur"; die ander opskrifte is bedrywend.`),
    k(4, `Watter twee sinne beteken dieselfde?`, `Die kok het die brood gebak. / Die brood is deur die kok gebak.`, [`Die kok bak die brood. / Die brood is deur die kok gebak.`, `Die kok het die brood gebak. / Die kok is deur die brood gebak.`, `Die kok het die brood gebak. / Die brood word deur die kok gebak.`], `Die tyd en die dader moet in albei sinne dieselfde bly.`),
    k(5, `"Die tent is deur die seuns opgeslaan. Die meisies maak vuur. Die kos word deur Ma gekook." Hoeveel lydende sinne is daar?`, `2`, [`0`, `1`, `3`], `Die eerste en derde sin het "is/word ... deur"; die tweede is bedrywend.`),
    k(5, `Watter sin kan nie sommer in die lydende vorm geskryf word nie, omdat dit geen voorwerp het nie?`, `Die baba slaap.`, [`Die kat vang die muis.`, `Ma lees die boek.`, `Die seun skop die bal.`], `Daar is niks wat "die onderwerp" kan word nie: "Die baba slaap" het geen voorwerp.`),
    k(5, `Watter sin is die lydende vorm van "Die polisie sal die dief vang"?`, `Die dief sal deur die polisie gevang word.`, [`Die dief word deur die polisie gevang.`, `Die dief is deur die polisie gevang.`, `Die polisie sal deur die dief gevang word.`], `Die toekoms bly: "sal ... word" met die deelwoord "gevang".`),
  ],
};

// ───────────────────────── Unit 44: leestekens en afkortings ─────────────────────────

/** one punctuation card at (x,y) of 110 x 115 */
const card = (x: number, y: number, fill: string, glyph: string) =>
  `<rect x="${x}" y="${y}" width="110" height="115" rx="12" fill="${fill}" stroke="#333" stroke-width="2"/><g transform="translate(${x} ${y})" fill="#333" stroke="#333" stroke-width="2">${glyph}</g>`;
const TOOLBOX =
  card(15, 25, '#cde7ff', `<circle cx="52" cy="62" r="8"/><path d="M52 66 q2 22 -14 32" fill="none" stroke-width="7" stroke-linecap="round"/>`) +
  card(145, 25, '#ffe3b8', `<circle cx="55" cy="44" r="8"/><circle cx="55" cy="72" r="8"/><path d="M55 76 q2 22 -14 30" fill="none" stroke-width="7" stroke-linecap="round"/>`) +
  card(275, 25, '#d8f0cc', `<circle cx="55" cy="40" r="9"/><circle cx="55" cy="78" r="9"/>`) +
  card(15, 160, '#f5d6e8', `<circle cx="36" cy="48" r="9"/><circle cx="72" cy="48" r="9"/><path d="M36 52 q2 18 -14 28M72 52 q2 18 -14 28" fill="none" stroke-width="7" stroke-linecap="round"/>`) +
  card(145, 160, '#e3d9f7', `<circle cx="25" cy="70" r="7"/><circle cx="55" cy="70" r="7"/><circle cx="85" cy="70" r="7"/>`) +
  card(275, 160, '#fff2b3', `<rect x="18" y="64" width="76" height="9" rx="4"/>`);

const U44: Unit = {
  id: 'afrikaans-leestekens-afkortings',
  title: B('Leestekens, afkortings en akronieme', 'Advanced punctuation and abbreviations'),
  blurb: B(`Een klein teken kan 'n hele sin verander. Maak 'n gereedskapkis vol leestekens.`, `One small mark can change a whole sentence. Fill a toolbox with punctuation.`),
  pic: 'pencil',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Colon, quotation marks, abbreviations' },
    { grade: 5, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Semicolon' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Comma, semicolon, quotation marks and colon' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Ellipsis, dashes, abbreviations and acronyms' },
  ],
  pages: [
    pg(`Die komma`, `Die komma gee die leser 'n kort rusplek. Ons gebruik dit:
• in lyste: "Ek koop appels, pere en piesangs." (Voor "en" kom gewoonlik geen komma nie.)
• ná 'n inleidende bysin of frase: "Toe die klok gelui het, het almal gehardloop."
• wanneer ons iemand aanspreek: "Pieter, kom hier!"
• voor "maar": "Ek wou gaan, maar dit het gereën."

'n Komma kan die betekenis verander: "Kom ons eet, Ouma!" nooi Ouma. "Kom ons eet Ouma!" sê iets heeltemal anders.`, 'pencil', `Die woord "komma" kom van Grieks en beteken "'n stukkie wat afgesny is".`),
    pg(`Dubbelpunt, kommapunt en aanhalingstekens`, `Die dubbelpunt (:) kondig iets aan: 'n lys of direkte rede.
"Ons het drie dinge nodig: hout, vuurhoutjies en strooi."
"Ma sê: “Kom eet!”"

Aanhalingstekens (“ ”) staan om die woorde wat iemand presies sê.

Die kommapunt (;) sit twee verwante hoofsinne bymekaar: "Die son het ondergegaan; dit het koud geword." Dit skei ook lysitems wat self komma's het.`, 'speech-balloon', undefined,
      dg(TOOLBOX, [
        ['komma', 67, 90, `Komma (,)`, `Lyste, ná inleidende bysinne en by aanspreek: "Pieter, kom hier!"`],
        ['kpunt', 200, 84, `Kommapunt (;)`, `Skei twee verwante hoofsinne of lysitems wat self komma's het.`],
        ['dpunt', 330, 82, `Dubbelpunt (:)`, `Kondig 'n lys of direkte rede aan.`],
        ['aanh', 68, 210, `Aanhalingstekens (“ ”)`, `Staan om die presiese woorde van 'n spreker.`],
        ['ellips', 200, 230, `Ellips (...)`, `Drie kolletjies wys 'n pouse, twyfel of 'n sin wat nie klaar is nie.`],
        ['aandag', 330, 230, `Aandagstreep (–)`, `Sluit 'n bykomende gedagte in of wys 'n skielike afbreking.`],
      ])),
    pg(`Ellips en aandagstreep`, `Die ellips (...) is drie kolletjies. Dit wys 'n pouse, twyfel of 'n gedagte wat nie klaar is nie: "Ek dink ... ja, dis reg."

Die aandagstreep (–) is langer as 'n koppelteken. 'n Paar aandagstrepe sluit 'n tussengedagte in: "My ouma – sy is 78 – woon in Kimberley."

Moenie die aandagstreep (–) met die koppelteken (-) verwar nie. Die koppelteken verbind woorde, soos in "Suid-Afrika".`, 'thought-balloon'),
    pg(`Afkortings`, `'n Afkorting is 'n kort vorm van 'n woord of woordgroep. Meeste kry 'n punt:
• mnr. = meneer
• mev. = mevrou
• dr. = dokter
• bv. = byvoorbeeld
• o.a. = onder andere
• ens. = ensovoorts
• d.w.s. = dit wil sê

Lees die afkorting altyd voluit: "mnr. Vosloo" lees jy as "meneer Vosloo".`, 'memo'),
    pg(`Akronieme en verkortings`, `'n Akroniem is 'n kortvorm wat jy soos 'n gewone woord uitspreek: Eskom, Unesco, Vigs. Dit kry gewoonlik nie punte nie.

Verkortings laat letters weg wanneer ons vinnig praat. In die skryfwerk wys 'n afkappingsteken (') dat letters weg is: "ek's" (ek is), "hy's" (hy is). Ook "dis" is 'n verkorting van "dit is".

Verkortings pas in informele taal. In formele skryfwerk skryf jy die woorde voluit.`, 'input-latin-letters'),
  ],
  asks: [
    k(1, `Watter leesteken kom in die gaping? "Ek koop appels__ pere en piesangs."`, `,`, [`;`, `:`, `...`], `In 'n lys skei die komma die items.`),
    k(1, `Wat wys 'n ellips (...)?`, `'n Pouse of 'n onvoltooide gedagte`, [`Dat die sin 'n bevel of opdrag is`, `Dat 'n woord 'n afkorting of akroniem is`, `Dat iemand regstreeks aan jou praat`], `Die kolletjies laat die sin oop.`),
    k(1, `Watter leesteken kom in die gaping? "Ma sê__ “Kom eet!”"`, `:`, [`;`, `!`, `...`], `Die dubbelpunt kondig die direkte rede aan.`),
    k(1, `Waarvoor staan "bv."?`, `byvoorbeeld`, [`bladsynommer`, `beskrywing`, `beduidend`], `"bv." is die afkorting van "byvoorbeeld".`),
    k(2, `Waarvoor staan "mnr."?`, `meneer`, [`mevrou`, `minister`, `mans`], `"mnr." is die afkorting van "meneer".`),
    k(2, `Watter een is 'n akroniem (jy sê dit soos een woord)?`, `Eskom`, [`d.w.s.`, `m.a.w.`, `ens.`], `Eskom spreek ons soos 'n gewone woord uit.`),
    k(2, `Watter teken wys dat letters weggelaat is in "ek's"?`, `Die afkappingsteken (')`, [`Die kappie (ˆ) bo die e`, `Die deelteken (¨) bo die e`, `Die koppelteken (-) na ek`], `"ek's" is 'n verkorting van "ek is".`),
    k(2, `"My ouma – sy is 78 – woon in Kimberley." Waarvoor word die aandagstrepe gebruik?`, `Om 'n bykomende gedagte in te sluit`, [`Om 'n lys van items aan te kondig`, `Om te wys dat die sin 'n vraag is`, `Om te wys dat iemand regstreeks praat`], `Die aandagstrepe sit die bykomende inligting tussen die res van die sin.`),
    k(2, `Watter leesteken kom in die gaping? "Toe die klok gelui het__ het almal gehardloop."`, `,`, [`:`, `;`, `–`], `Ná 'n inleidende bysin kom 'n komma.`),
    k(2, `Watter sin is korrek?`, `Ma sê: “Kom eet!”`, [`Ma sê; “Kom eet!”`, `Ma sê: Kom eet!`, `Ma sê... “Kom eet!”`], `Die dubbelpunt kondig die direkte rede aan en die aanhalingstekens omring die woorde.`),
    k(3, `Watter leesteken kom in die gaping? "Ons het die volgende nodig__ hout, vuurhoutjies en 'n bos strooi."`, `:`, [`;`, `...`, `–`], `Die dubbelpunt kondig 'n lys aan.`),
    k(3, `Wanneer kan 'n kommapunt gebruik word?`, `Tussen twee verwante hoofsinne`, [`Aan die einde van 'n vraagsin`, `Om 'n ellips van drie punte te vorm`, `Voor 'n kort woord soos "en"`], `Voorbeeld: "Die son het ondergegaan; dit het koud geword."`),
    k(3, `Waarvoor staan "o.a."?`, `onder andere`, [`ook ander dinge`, `of anders nie`, `oor alles heen`], `"o.a." is die afkorting van "onder andere".`),
    k(3, `Watter sin het 'n komma wat nie daar hoort nie?`, `Ek koop brood, melk, en eiers.`, [`Ek koop brood, melk en eiers.`, `Pieter, kom hier!`, `Toe ek wakker word, was dit lig.`], `In 'n lys staan gewoonlik geen komma voor "en" nie.`),
    k(3, `Watter afkorting beteken "ensovoorts"?`, `ens.`, [`bv.`, `d.w.s.`, `o.a.`], `"ens." sluit 'n lys af wat nog kan voortgaan.`),
    k(3, `"Ek weet nie ... miskien môre." Wat doen die ellips hier?`, `Dit wys 'n aarseling of pouse.`, [`Dit wys dat die sin 'n bevel is.`, `Dit wys dat dit 'n afkorting is.`, `Dit wys dat iemand iets aanhaal.`], `Die kolletjies wys dat die spreker huiwer.`),
    k(4, `Watter weergawe is korrek?`, `Ma het gesê ons moet inkopies doen: brood, melk, eiers en kaas.`, [`Ma het gesê, ons moet inkopies doen; brood; melk, eiers en kaas.`, `Ma het gesê: ons moet inkopies doen brood, melk, eiers, en kaas.`, `Ma het gesê ons moet inkopies doen... brood: melk; eiers en kaas.`], `Die dubbelpunt kondig die lys aan, en die komma's skei die items.`),
    k(4, `Watter sin is korrek geskryf?`, `Tumelo vra: “Waar is my sak?”`, [`Tumelo vra, “Waar is my sak”?`, `Tumelo vra; “Waar is my sak?”`, `Tumelo vra “Waar is my sak?”:`], `Dubbelpunt voor die direkte rede; die vraagteken staan binne die aanhalingstekens.`),
    k(4, `Hoekom skryf ons "Eskom" sonder punte?`, `Dit is 'n akroniem wat soos 'n woord klink.`, [`Dit is 'n verkorting met 'n afkappingsteken.`, `Dit is 'n afkorting van iemand se voornaam.`, `Dit is 'n vreemde woord uit Engels.`], `Afkortings (mnr., bv.) kry punte; akronieme gewoonlik nie.`),
    k(4, `Watter paar bevat net akronieme?`, `Eskom en Unesco`, [`mnr., mev. en dr.`, `Eskom, bv. en ens.`, `dr., Unesco en prof.`], `Eskom en Unesco word soos woorde uitgespreek; mnr., mev., bv. en dr. is afkortings.`),
    k(4, `Wat staan "Ek's lief vir braai en hy's lief vir sokker" voluit?`, `Ek is lief vir braai en hy is lief vir sokker.`, [`Ek was lief vir braai en hy was lief vir sokker.`, `Ek het lief vir braai en hy het lief vir sokker.`, `Ek sal lief wees vir braai en hy sal lief wees vir sokker.`], `"'s" staan vir "is".`),
    k(5, `Watter sin beteken dat iemand vir Ouma uitnooi om te eet?`, `Kom ons eet, Ouma!`, [`Kom ons eet Ouma!`, `Kom, ons eet Ouma!`, `Kom ons: eet Ouma!`], `Die komma voor "Ouma" wys dat ons Ouma aanspreek.`),
    k(5, `Watter weergawe is die beste?`, `Ouma – sy woon in Kimberley – het ons besoek.`, [`Ouma: sy woon in Kimberley: het ons besoek.`, `Ouma; sy woon in Kimberley; het ons besoek.`, `Ouma... sy woon in Kimberley... het ons besoek.`], `Aandagstrepe sluit 'n tussengedagte in.`),
    k(5, `"Ons het Kaapstad, in die Wes-Kaap; Durban, in KwaZulu-Natal; en Mokopane, in Limpopo, besoek." Waarom word kommapunte gebruik?`, `Die items bevat self komma's.`, [`Dit is 'n vraag aan die leser.`, `Dit is direkte rede van iemand.`, `Dit is 'n afkorting van plekke.`], `Komma's binne elke item sou die lys verwarrend maak.`),
  ],
};

// ───────────────────────── Unit 45: woordvorming, klankverandering en leenwoorde ─────────────────────────

const WORD_TREE = `
<rect x="182" y="190" width="36" height="90" rx="6" fill="#c9966a" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="3" fill="none"><path d="M200 190L90 80M200 190L165 42M200 190L240 42M200 190L312 80M200 190L345 160"/></g>
<circle cx="200" cy="140" r="38" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<circle cx="90" cy="80" r="30" fill="#bfe3a8" stroke="#333" stroke-width="2"/>
<circle cx="165" cy="42" r="28" fill="#cde7ff" stroke="#333" stroke-width="2"/>
<circle cx="240" cy="42" r="28" fill="#f5c6d6" stroke="#333" stroke-width="2"/>
<circle cx="312" cy="80" r="30" fill="#ffd9a8" stroke="#333" stroke-width="2"/>
<circle cx="345" cy="160" r="28" fill="#e3d0f5" stroke="#333" stroke-width="2"/>`;

const U45: Unit = {
  id: 'afrikaans-woordvorming-gevorderd',
  title: B('Woordvorming, klankverandering en leenwoorde', 'Word formation, sound change, loanwords'),
  blurb: B(`Waar kom woorde vandaan? Bou, verander en leen woorde soos 'n taaldetektief.`, `Where do words come from? Build, change and borrow words like a language detective.`),
  pic: 'puzzle-piece',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word formation, sound change and loanwords' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word formation, loanwords and word families' },
  ],
  pages: [
    pg(`Simpleks en kompleks`, `'n Simpleks is 'n woord met net een stam: hond, huis, skool, loop.

'n Kompleks is 'n woord wat uit meer as een deel gebou is: hondehok, onhandig, skoolsak.

Die stam of basisvorm is die kern van die woord. In "onhandig" is die stam "hand"; "on-" en "-ig" is toevoegings. Wanneer jy 'n woord kry, vra: kan ek dit in dele opbreek?`, 'puzzle-piece'),
    pg(`Samestelling en afleiding`, `Daar is twee maniere om komplekse woorde te maak.

Samestelling: twee (of meer) stamme word een woord: son + bril = sonbril; huis + dier + winkel = huisdierwinkel. Skryf dit altyd aanmekaar.

Afleiding: 'n voorvoegsel (voor die stam) of agtervoegsel (agter die stam) word bygevoeg: on- + geluk + -ig = ongelukkig; vriend + -skap = vriendskap.

Die voorvoegsel "on-" maak dikwels die teenoorgestelde: gelukkig, ongelukkig.`, 'building-construction'),
    pg(`Woordfamilies`, `Woorde wat dieselfde stam het, vorm 'n woordfamilie. Die stam "werk" het baie familielede: werker, werkloos, werkplek, werkwoord, werkgewer.

Alle woorde in die familie het iets met die stam se betekenis te doen. "Wereld" lyk dalk soos "werk", maar hoort nie in die familie nie.

Hoe groter die woordfamilie, hoe meer woorde kan jy self bou en verstaan.`, 'herb', undefined,
      dg(WORD_TREE, [
        ['stam', 200, 140, `Stam: werk`, `Die kern van die woordfamilie. Al die ander woorde is hierop gebou.`],
        ['w1', 90, 80, `werker`, `Afleiding: werk + -er. Iemand wat werk.`],
        ['w2', 165, 42, `werkloos`, `Afleiding: werk + -loos. Sonder werk.`],
        ['w3', 240, 42, `werkplek`, `Samestelling: werk + plek. Die plek waar jy werk.`],
        ['w4', 312, 80, `werkwoord`, `Samestelling: werk + woord. 'n Woord wat 'n handeling wys.`],
        ['w5', 345, 160, `werkgewer`, `Samestelling: werk + gewer. Iemand wat werk gee.`],
      ])),
    pg(`Klankverandering in die stam`, `Soms verander die stam wanneer ons 'n woord buig of bou:
• stad – stede (die a word 'n e)
• lid – lede
• skip – skepe
• dag – dae (die g val weg)

Ander woorde verander net die spelling: man – manne, bus – busse.

Dit help om die reël te ken: kyk waarna die klank in die meervoud lyk, en skryf dit so.`, 'input-latin-letters'),
    pg(`Leenwoorde en nuutskeppings`, `Afrikaans het woorde uit baie tale geleen, want mense uit verskillende lande het saam in Suid-Afrika gewoon.

• Uit Maleis: piesang, baie, baadjie
• Uit 'n Khoi-taal: kierie (wandelstok)
• Ander: mielie (Portugees)

'n Nuutskepping is 'n nuwe woord wat iemand maak vir iets nuuts, soos "rekenaar" (reken + -aar) en "selfoon".

Ons kan ook een woord vir 'n omskrywing gebruik: "iemand wat kos maak" is 'n kok; "die plek waar boeke gehou word" is 'n biblioteek.`, 'books'),
  ],
  asks: [
    k(1, `Watter woord is 'n simpleks (net een stam)?`, `hond`, [`hondehok`, `onbeleef`, `skoolsak`], `"hond" kan nie verder opgebreek word nie.`),
    k(1, `Watter woord is 'n samestelling?`, `sonbril`, [`vriendskap`, `onkundig`, `klein`], `"son" + "bril" is twee stamme.`),
    k(1, `Watter woord is 'n afleiding met 'n voor- en agtervoegsel?`, `ongelukkig`, [`klaskamerdeur`, `tafelpoot`, `boekrakkie`], `on- + geluk + -ig: een stam met 'n voorvoegsel en 'n agtervoegsel.`),
    k(1, `Watter woord het Afrikaans uit Maleis geleen?`, `piesang`, [`winkelier`, `vensterbank`, `hondehok`], `"Piesang" kom van die Maleise "pisang".`),
    k(2, `Watter woord hoort NIE in die woordfamilie van "werk" nie?`, `wereld`, [`werker`, `werkloos`, `werkplek`], `"Wereld" het 'n ander stam.`),
    k(2, `Wat is die stam van "onvriendelik"?`, `vriend`, [`on`, `vriendelik`, `onvriend`], `"on-" en "-elik" is toevoegings; die kern is "vriend".`),
    k(2, `Wat is die meervoud van "stad"?`, `stede`, [`stads`, `stadde`, `stades`], `Die klank in die stam verander: stad – stede.`),
    k(2, `Watter een woord beteken "die plek waar boeke geleen word"?`, `biblioteek`, [`boekwinkel`, `klaskamer`, `boekrak`], `'n Biblioteek is waar jy boeke leen of lees.`),
    k(2, `Watter een woord beteken "iemand wat brood bak"?`, `bakker`, [`kok`, `slagter`, `melkman`], `Bak + -er = bakker.`),
    k(2, `'n Kierie is 'n woord wat Afrikaans uit 'n Khoi-taal geneem het. Wat is 'n kierie?`, `'n Kort wandelstok`, [`'n Warm kledingstuk`, `'n Soort tropiese vrug`, `'n Soort mielieplant`], `Dit is 'n kort stok wat jy kan dra of in jou hand hou.`),
    k(3, `Watter woord is 'n nuutskepping?`, `rekenaar`, [`piesang`, `kierie`, `marmelade`], `"Rekenaar" is nuut gemaak uit "reken" + "-aar"; die ander is leenwoorde.`),
    k(3, `Watter woord hoort NIE in die woordfamilie van "skryf" nie?`, `skerp`, [`skrywer`, `handskrif`, `skryfboek`], `"Skerp" is 'n ander stam.`),
    k(3, `Watter paar toon klinkerverandering?`, `skip – skepe`, [`hond – honde`, `boek – boeke`, `kat – katte`], `Die i word 'n e. In die ander paar verander net die agtervoegsel of die spelling.`),
    k(3, `Wat gebeur met die stam in "dag – dae"?`, `Die g val weg.`, [`Die a word 'n e.`, `Daar kom 'n s by.`, `Niks verander nie.`], `Die meervoud is "dae", sonder g.`),
    k(3, `Watter een woord beteken "die plek waar vliegtuie land en opstyg"?`, `lughawe`, [`lugmag`, `hawe`, `vliegtuig`], `Lug + hawe = lughawe.`),
    k(3, `Watter woord is 'n afleiding met 'n voorvoegsel EN 'n agtervoegsel?`, `ongelukkig`, [`geluksvoël`, `gelukkige`, `ongelukke`], `Net "ongelukkig" het sowel "on-" as "-ig".`),
    k(4, `Hoekom het Afrikaans woorde soos piesang en baie?`, `Mense met verskillende tale het saam woorde gedeel.`, [`Skoolkinders het hulle self uitgedink vir pret.`, `Die woorde is deur die regering vir ons gemaak.`, `Afrikaans het altyd net sy eie woorde gehad.`], `Taal verander wanneer mense kontak met ander tale het.`),
    k(4, `Uit hoeveel stamme bestaan "huisdierwinkel"?`, `3`, [`1`, `2`, `4`], `huis + dier + winkel.`),
    k(4, `Watter drie woorde is almal in die woordfamilie van "lees"?`, `leser, leesboek, leesbril`, [`leeu, leesboek, leesbril`, `leser, leefstyl, leesbril`, `leser, leesboek, liggaam`], `Net hierdie drie het die stam "lees".`),
    k(4, `Watter woord is deur 'n agtervoegsel by "vriend" gevorm?`, `vriendskap`, [`klasvriend`, `onvriend`, `skoolvriend`], `vriend + -skap. "Klasvriend" en "skoolvriend" is samestellings.`),
    k(4, `Watter een woord beteken "iemand wat vir siek diere sorg"?`, `veearts`, [`dierkunde`, `apteker`, `boer`], `Vee + arts = veearts.`),
    k(5, `Waarom is "onhandig" 'n afleiding, maar "handsak" 'n samestelling?`, `"Onhandig" het een stam; "handsak" het twee stamme.`, [`"Onhandig" is langer en moeiliker as "handsak".`, `"Handsak" het 'n voorvoegsel; "onhandig" het nie.`, `Albei het twee stamme en 'n agtervoegsel.`], `Afleiding gebruik voor- en/of agtervoegsels; samestelling gebruik meer as een stam.`),
    k(5, `Skip – skepe en stad – stede. Wat is waarskynlik die meervoud van "lid"?`, `lede`, [`lids`, `lidde`, `liede`], `Dieselfde patroon: die i in die stam word 'n e.`),
    k(5, `Watter lys bevat net leenwoorde uit die Maleise en Khoi-tale?`, `piesang, baie, kierie`, [`piesang, huis, kierie`, `baie, hond, kierie`, `piesang, baie, skool`], `Piesang en baie kom uit Maleis; kierie uit 'n Khoi-taal. Huis, hond en skool is nie leenwoorde uit hierdie tale nie.`),
  ],
};

// ───────────────────────── Unit 46: digtersmiddele en beelde ─────────────────────────

const POEM_SVG = (lines: number[], marks: Array<[number, string]>) =>
  `<rect x="55" y="12" width="290" height="276" rx="10" fill="#fffdf3" stroke="#333" stroke-width="2"/>` +
  lines.map((w, i) => `<rect x="75" y="${34 + i * 31}" width="${w}" height="13" rx="6" fill="#d9d4c4"/>`).join('') +
  marks.map(([i, c]) => `<rect x="75" y="${34 + i * 31}" width="${lines[i]}" height="13" rx="6" fill="${c}" stroke="#333" stroke-width="1.5"/>`).join('');
const POEM_LINES = [210, 175, 200, 150, 190, 160, 205, 130];
const POEM = POEM_SVG(POEM_LINES, [[1, '#ffe27a'], [3, '#f5b8cc'], [5, '#a9d8f5'], [7, '#b9e6a8']]);

const U46: Unit = {
  id: 'afrikaans-digtersmiddele',
  title: B('Digtersmiddele en beelde', 'Poetic devices and images'),
  blurb: B(`Hoe maak 'n digter jou sien, hoor en voel? Ontdek die gereedskap van die digter.`, `How does a poet make you see, hear and feel? Discover the poet's toolkit.`),
  pic: 'scroll',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry: alliteration and assonance' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry: figures and sound devices' },
    { grade: 6, term: 4, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry' },
  ],
  pages: [
    pg(`Die digter se gereedskap`, `'n Digter kies woorde baie noukeurig. Digtersmiddele is die gereedskap wat help om 'n prentjie in jou kop te maak of 'n klank in jou ore.

Lees die eerste gedig:

Karoonag
Die maan is 'n silwer muntstuk
bo die slapende koppies.
Die wind fluister deur die bossies,
sag soos 'n ma se hand oor 'n kind se hare.
Tjirp-tjirp, sing die kriekie.
Sterre blink, sterre blink, sterre blink –
Karoo, jy slaap onder 'n kombersie van lig.`, 'milky-way'),
    pg(`Klank: alliterasie, assonansie, klanknabootsing`, `Alliterasie is wanneer woorde naby mekaar met dieselfde klank begin: "sag soos sneeu, stil en sag".

Assonansie is wanneer dieselfde klinkerklank in woorde naby mekaar herhaal word: "Dof lê die hond op die stof."

Klanknabootsing is 'n woord wat 'n klank naboots: tjirp, drup, brul, kraak, ratel.

Herhaling is wanneer 'n woord of reël weer en weer kom. In "Karoonag" herhaal "sterre blink" drie keer, soos sterre wat een vir een uitkom.`, 'musical-note'),
    pg(`Beeldspraak: vergelyking, metafoor, personifikasie`, `Die vergelyking vergelyk twee dinge met "soos" of "net soos": "Die wind is sag soos 'n ma se hand."

Die metafoor sê een ding is die ander: "Die maan is 'n silwer muntstuk." Daar is geen "soos" nie.

Personifikasie gee aan 'n ding of dier menslike eienskappe: "Die wind fluister", "Karoo, jy slaap". Wind kan nie regtig fluister nie, maar ons sien dit voor ons.`, 'framed-picture'),
    pg(`Die gedig op 'n kaart`, `Hier is 'n gedig waar elke gekleurde reël 'n ander digtermiddel het. Tik op die kolletjies om te sien watter.

Die digter se woordkeuse skep ook die stemming: dit is die gevoel van die gedig, bv. rustig, bang of bly. Woorde soos "sag" en "fluister" maak 'n rustige stemming; woorde soos "brul" en "bars" maak 'n angswekkende een.`, 'artist-palette', undefined,
      dg(POEM, [
        ['herh', 75 + 175, 34 + 31 + 6, `Herhaling`, `Reël 2: die woorde word herhaal vir effek, soos "sterre blink, sterre blink".`],
        ['pers', 75 + 150, 34 + 93 + 6, `Personifikasie`, `Reël 4: die wind of die Karoo doen iets wat net mense kan doen.`],
        ['verg', 75 + 160, 34 + 155 + 6, `Vergelyking`, `Reël 6: twee dinge word met "soos" vergelyk.`],
        ['meta', 75 + 130, 34 + 217 + 6, `Metafoor`, `Reël 8: een ding word 'n ander ding genoem, sonder "soos".`],
      ])),
    pg(`Donderweer: stemming`, `Lees die tweede gedig en let op die woorde wat 'n stemming skep:

Donderweer
Die wolke rol swart oor die berg,
die donder brul en bars.
Reëndruppels trommel op die dak –
drip, drup, drip, drup.
Die wind huil deur die kloof
en die bome buig in vrees.
Dan: stilte. En die reënboog span sy brug oor die dal.

Die eerste reëls klink dreigend. Die laaste reël bring rus en hoop: die reënboog is soos 'n brug.`, 'cloud-with-lightning-and-rain'),
  ],
  asks: [
    k(1, `Wat is 'n vergelyking?`, `Twee dinge word met "soos" vergelyk.`, [`'n Woord wat 'n klank soos 'n dier naboots.`, `Menslike eienskappe word aan 'n ding gegee.`, `Dieselfde begin-klank in woorde naby mekaar.`], `"Sag soos 'n ma se hand" is 'n vergelyking.`),
    k(1, `Watter woord boots 'n klank na?`, `tjirp`, [`kriekie`, `sterre`, `nag`], `"Tjirp" klink soos die geluid self.`),
    k(1, `"Sterre blink, sterre blink, sterre blink." Watter digtermiddel is dit?`, `Herhaling`, [`Personifikasie`, `Metafoor`, `Vergelyking`], `Dieselfde woorde kom weer en weer.`),
    k(1, `Wat is alliterasie?`, `Dieselfde beginklank in woorde naby mekaar`, [`Dieselfde klinker in woorde naby mekaar`, `'n Woord wat 'n klank van 'n dier naboots`, `Twee dinge word met "soos" met mekaar vergelyk`], `Voorbeeld: "sag en stil en sneeuwit".`),
    k(2, `"Die maan is 'n silwer muntstuk." Watter digtermiddel is dit?`, `Metafoor`, [`Vergelyking`, `Personifikasie`, `Alliterasie`], `Die maan word 'n muntstuk genoem, sonder "soos".`),
    k(2, `"Die wind fluister deur die bossies." Watter digtermiddel is dit?`, `Personifikasie`, [`Metafoor`, `Hiperbool (oordrywing)`, `Vergelyking met "soos"`], `Die wind kry 'n menslike eienskap: fluister.`),
    k(2, `"Sy hare was so sag soos wol." Watter digtermiddel is dit?`, `Vergelyking`, [`Metafoor`, `Klanknabootsing`, `Personifikasie`], `Die woord "soos" vergelyk die hare met wol.`),
    k(2, `"Die groot grys gogga het gou gekruip." Watter klankmiddel kom hier voor?`, `Alliterasie`, [`Assonansie`, `Metafoor`, `Klanknabootsing`], `Baie woorde begin met die g-klank.`),
    k(2, `"Dof lê die hond op die stof." Watter digtermiddel is dit hoofsaaklik?`, `Assonansie`, [`Alliterasie`, `Metafoor`, `Vergelyking`], `Die o-klank herhaal in dof, hond, op en stof.`),
    k(2, `Wat beteken "Karoo, jy slaap onder 'n kombersie van lig"?`, `Die sterlig lê sag oor die Karoo soos 'n kombers.`, [`Die Karoo is baie koud en iemand het 'n kombers nodig.`, `Iemand het 'n kombers in die veld gelos.`, `Die son brand die Karoo.`], `Die digter sê die sterlig bedek die slapende land, soos 'n kombersie.`),
    k(3, `Watter reël bevat 'n vergelyking (nie 'n metafoor nie)?`, `Die rivier kronkel soos 'n silwer slang.`, [`Die rivier is 'n silwer slang vol water.`, `Die rivier fluister saggies vir die riet.`, `Plop, plop, val die druppels in die dam.`], `Net hierdie reël gebruik "soos".`),
    k(3, `Watter woorde in "Donderweer" boots die reën na?`, `drip, drup`, [`reëndruppels`, `trommel`, `stilte`], `"Drip, drup" klink soos druppels wat val.`),
    k(3, `Watter stemming skep die eerste reëls van "Donderweer" ("Die wolke rol swart ... die donder brul en bars")?`, `Spanning en dreiging`, [`Blydskap en uitbundigheid`, `Rustigheid en vrede`, `Humor en gelag`], `Woorde soos "swart", "brul" en "bars" klink gevaarlik.`),
    k(3, `"Die wind huil deur die kloof." Watter digtermiddel is dit?`, `Personifikasie`, [`Hiperbool (oordrywing)`, `Herhaling van woorde`, `Vergelyking met "soos"`], `Net mense huil; hier word die wind soos 'n mens beskryf.`),
    k(3, `"Die reënboog span sy brug oor die dal." Waarmee word die reënboog vergelyk?`, `'n Brug`, [`'n Dak`, `'n Berg`, `'n Rivier`], `Die reënboog "span" 'n brug oor die dal.`),
    k(3, `Wat is die verskil tussen 'n vergelyking en 'n metafoor?`, `Die vergelyking gebruik "soos"; die metafoor nie.`, [`Die metafoor gebruik "soos"; die vergelyking nie.`, `Die vergelyking is altyd langer as die metafoor.`, `Daar is geen verskil tussen hulle nie.`], `"Sy is soos 'n engel" is 'n vergelyking; "Sy is 'n engel" is 'n metafoor.`),
    k(4, `Watter reël bevat sowel 'n vergelyking as personifikasie?`, `Die wolk huil soos 'n baba.`, [`Die wolk is 'n groot baba.`, `Die wolk hang laag bo die berg.`, `Plof, plof, val die reën neer.`], `"huil" is personifikasie en "soos 'n baba" is 'n vergelyking.`),
    k(4, `Die digter wil 'n eensame, stil nag beskryf. Watter metafoor pas die beste?`, `Die nag is 'n groot, leë kamer.`, [`Die nag is 'n verjaardagpartytjie.`, `Die nag is 'n klomp stoute kinders.`, `Die nag is 'n warm braaivleisvuur.`], `Net die leë kamer klink eensaam en stil.`),
    k(4, `"Haar glimlag was 'n son in die klas." Wat beteken dit?`, `Haar glimlag het almal bly gemaak.`, [`Dit was warm in die klas daardie dag.`, `Sy het in die son gesit en gelees.`, `Haar glimlag het 'n sonbrand veroorsaak.`], `Die metafoor sê die glimlag bring lig en warmte.`),
    k(4, `Hoekom herhaal die digter "sterre blink, sterre blink, sterre blink"?`, `Dit wys hoeveel sterre daar is.`, [`Die digter het vergeet wat om te skryf.`, `Dit is 'n vergelyking tussen sterre.`, `Dit maak die gedig korter en eenvoudiger.`], `Herhaling beklemtoon en skep ritme.`),
    k(4, `Watter woorde skep 'n bang stemming?`, `swart, brul, bars`, [`sag, rustig, silwer`, `pragtig, bly, warm`, `klein, lekker, speel`], `Dit is harde, donker woorde.`),
    k(5, `"Die dag het sy goue mantel oor die vallei gegooi." Watter twee middele kom voor?`, `Personifikasie en metafoor`, [`Vergelyking en klanknabootsing`, `Alliterasie en herhaling`, `Assonansie en vergelyking`], `Die dag "gooi" iets (menslik) en die lig is 'n "goue mantel" (sonder "soos").`),
    k(5, `Sipho skryf: "Die taxi se toeter het gebeep, beep, beep." Watter digtermiddels gebruik hy?`, `Klanknabootsing en herhaling`, [`Alliterasie en metafoor`, `Personifikasie en vergelyking`, `Assonansie en metafoor`], `"Beep" boots 'n klank na, en dit word herhaal.`),
    k(5, `Watter sin gebruik GEEN beeldspraak nie?`, `Pieter is my boetie.`, [`Sy is 'n ster in ons span.`, `Die tafel is 'n eiland van boeke.`, `Ons klas is 'n bye-korf.`], `Pieter is regtig die skrywer se boetie; die ander sinne gebruik metafore.`),
  ],
};

// ───────────────────────── Unit 47: kritiese taalbewustheid ─────────────────────────

const SCALE = `
<rect x="190" y="70" width="20" height="185" rx="4" fill="#c9966a" stroke="#333" stroke-width="2"/>
<rect x="130" y="252" width="140" height="22" rx="8" fill="#a98250" stroke="#333" stroke-width="2"/>
<path d="M45 85L355 85" stroke="#333" stroke-width="6" stroke-linecap="round"/>
<circle cx="200" cy="82" r="14" fill="#ffe27a" stroke="#333" stroke-width="2"/>
<path d="M60 88L25 165M60 88L100 165M340 88L305 165M340 88L375 165" stroke="#333" stroke-width="2" fill="none"/>
<path d="M18 165h90a45 40 0 0 1 -90 0z" fill="#f5c6c6" stroke="#333" stroke-width="2"/>
<path d="M298 165h90a45 40 0 0 1 -90 0z" fill="#cfe9c6" stroke="#333" stroke-width="2"/>
<rect x="30" y="130" width="28" height="35" fill="#e88" stroke="#333" stroke-width="2"/><rect x="62" y="140" width="28" height="25" fill="#e88" stroke="#333" stroke-width="2"/>
<rect x="312" y="145" width="26" height="20" fill="#7c7" stroke="#333" stroke-width="2"/><rect x="344" y="145" width="26" height="20" fill="#7ac" stroke="#333" stroke-width="2"/>`;

const U47: Unit = {
  id: 'afrikaans-kritiese-taalbewustheid',
  title: B('Kritiese taalbewustheid', 'Critical language awareness'),
  blurb: B(`Moenie alles glo wat jy lees nie! Leer hoe woorde jou kan beïnvloed.`, `Don't believe everything you read! Learn how words can influence you.`),
  pic: 'detective',
  ages: ['9-11'],
  caps: [
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Critical language awareness: stereotypes, bias, exaggeration' },
    { grade: 6, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Critical language awareness' },
    { grade: 6, term: 4, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Critical language awareness' },
  ],
  pages: [
    pg(`Stereotipes en vooroordeel`, `'n Stereotipe is 'n vaste, dikwels onregverdige idee oor 'n hele groep: "Alle seuns hou van sokker en meisies nie." Dit is nie waar nie, want mense verskil.

'n Vooroordeel is 'n mening oor iemand voordat jy hom ken, gewoonlik gegrond op 'n stereotipe.

As jy 'n bewering lees met woorde soos "almal", "altyd", "nooit" of "alle", vra: is dit werklik waar vir elke persoon in die groep?`, 'thinking-face'),
    pg(`Partydigheid`, `'n Teks is partydig as dit net een kant steun en die ander kant onregverdig behandel. Lees:

"Spaar-Meer is die beste winkel in die wêreld. Dit het gisteren om 08:00 oopgemaak. Die ou winkel Vrede se kos is vuil en duur. Net dwase koop daar."

Feit: Spaar-Meer het gisteren om 08:00 oopgemaak. Mening: "die beste", "vuil", "dwase". Die skrywer wil jou laat dink dat Vrede sleg is, sonder bewyse.`, 'newspaper'),
    pg(`Versagting en oordrywing`, `Eufemisme (versagting) is 'n sagter manier om iets onaangenaams te sê: "Hy het lang vingers" beteken hy steel; "die maatskappy het werknemers laat gaan" beteken hulle is afgedank.

Hiperbool (oordrywing) maak iets groter as wat dit is: "Ek het honderd keer gesê jy moet jou kamer opruim!" Dit is nie letterlik waar nie.

Albei kan die leser lei om iets anders te glo as wat werklik gebeur het.`, 'speech-balloon'),
    pg(`Dubbelsinnig en veeldoelig`, `'n Sin is dubbelsinnig as dit op twee maniere verstaan kan word. Opskrif: "Juffrou sien meisie met verkyker." Het die juffrou die verkyker, of die meisie?

'n Woord is veeldoelig as dit meer as een betekenis het: "bank" (sitplek of geldinstelling).

Skrywers moet dubbelsinnigheid vermy as hulle duidelik wil wees, maar digters en grapmakers gebruik dit met opset.`, 'magnifying-glass-tilted-left'),
    pg(`Wie skryf dit, en hoekom?`, `Elke teks het 'n skrywer wat iets wil hê. 'n Advertensie wil hê jy moet koop. 'n Nuusberig behoort feite te gee.

Oorredingstegnieke is slim woordkeuses wat jou aanmoedig om iets te glo of te doen: "Almal in die dorp koop reeds hier!", "Slegs vandag!", die gebruik van beroemde name.

Vra altyd: Wie het dit geskryf? Wie voordeel daarby? Is dit 'n feit of 'n mening? Watter kant ontbreek?`, 'balance-scale', undefined,
      dg(SCALE, [
        ['links', 70, 170, `Eensydige weergawe`, `Net een kant word gewys, met sterk woorde soos "vuil" en "dwase".`],
        ['regs', 345, 170, `Gebalanseerde weergawe`, `Albei kante kry plek, met feite en getalle.`],
        ['mid', 200, 82, `Die skrywer`, `Die skrywer se woordkeuse bepaal waarheen die weegskaal neig.`],
        ['pilaar', 200, 180, `Die leser besluit`, `Jy het die finale sê: vra vrae, toets die feite, en besluit self.`],
      ])),
  ],
  asks: [
    k(1, `Watter bewering is 'n stereotipe?`, `Alle seuns hou net van sokker.`, [`Tumelo speel graag sokker by die skool.`, `Baie leerlinge speel sokker op Saterdae.`, `Ons span het Saterdag die wedstryd gewen.`], `Dit maak 'n vaste, onregverdige gevolgtrekking oor 'n hele groep.`),
    k(1, `Wat is 'n eufemisme?`, `'n Sagter woord vir iets onaangenaams`, [`'n Oordrywing om iets groot te maak`, `'n Woord wat twee betekenisse het`, `'n Vergelyking van twee dinge met "soos"`], `Voorbeeld: "lang vingers hê" vir "steel".`),
    k(1, `Watter sin is 'n oordrywing (hiperbool)?`, `Ek het dit honderd keer gesê!`, [`Ek het dit gister vir jou gesê.`, `Jy moet jou kamer netjies opruim.`, `Ek het dit twee keer vir jou gesê.`], `Niemand het dit letterlik honderd keer gesê nie.`),
    k(1, `Wat beteken dubbelsinnig?`, `Dit kan twee dinge beteken.`, [`Dit is net 'n baie kort sin.`, `Dit is twee keer oor geskryf.`, `Dit bevat 'n rympie in die middel.`], `Die sin het twee moontlike betekenisse.`),
    k(2, `Wat beteken "Hy het lang vingers"?`, `Hy steel.`, [`Hy kan goed klim.`, `Hy kan goed klavier speel.`, `Hy is baie lank.`], `Dit is 'n eufemisme vir diefstal.`),
    k(2, `Watter sin is 'n eufemisme?`, `Hy het 'n bietjie lang vingers.`, [`Hy het die beursie gesteel.`, `Hy is 'n groot dief!`, `Hy het honderd beursies gesteel.`], `Die eerste sin sê dit sagter as die ander.`),
    k(2, `"Juffrou sien meisie met verkyker." Waarom is die opskrif dubbelsinnig?`, `Dit is onduidelik wie die verkyker het.`, [`Dit het geen werkwoord of lidwoord nie.`, `Dit is te lank vir 'n opskrif.`, `Dit is 'n vraag aan die leser.`], `Dit kan beteken die juffrou gebruik 'n verkyker, of die meisie het een.`),
    k(2, `Wat beteken partydig?`, `Dit steun een kant en is onregverdig.`, [`Dit is 'n soort partytjie vir kinders.`, `Dit gee albei kante ewe veel plek.`, `Dit is baie kort en eenvoudig.`], `'n Partydige teks is eensydig.`),
    k(2, `Wat is 'n vooroordeel?`, `'n Mening voordat jy iemand ken`, [`'n Feit wat bewys en nagegaan is`, `'n Soort vergelyking met "soos"`, `'n Voorspelling van die weer`], `Dit kom van "voor" en "oordeel".`),
    k(2, `"Die vreeslike, vuil ou winkel is 'n skande." Watter woorde wys die skrywer se mening?`, `vreeslike en vuil`, [`winkel, ou en skande`, `Die, ou en winkel`, `is, 'n, die en ou`], `Dit is oordelende woorde, nie feite nie.`),
    k(3, `"Spaar-Meer is die beste winkel in die wêreld. Dit het gisteren om 08:00 oopgemaak. Net dwase koop by Vrede." Watter deel is 'n feit?`, `Spaar-Meer het gisteren om 08:00 oopgemaak.`, [`Spaar-Meer is die beste winkel in die wêreld.`, `Net dwase mense koop by Vrede.`, `Vrede is 'n baie slegte winkel.`], `Die tyd kan nagegaan word; die ander is meninge.`),
    k(3, `Watter sin is die mees gebalanseerd?`, `Spaar-Meer se brood kos R14 en Vrede s'n R16.`, [`Spaar-Meer het baie beter brood as Vrede s'n.`, `Vrede se brood is glad nie die moeite werd nie.`, `Almal in die dorp weet Spaar-Meer is die beste.`], `Dit gee feite en getalle oor albei.`),
    k(3, `"Almal in die dorp bak met Sonskyn-meel! Moet nie die enigste wees wat dit mis nie!" Watter oorredingstegniek is dit?`, `Dit laat jou voel jy word uitgelos.`, [`Dit gee jou net die prys van die meel.`, `Dit leer jou stap vir stap hoe om te bak.`, `Dit waarsku jou vir gevaar in die kombuis.`], `Dit werk op die gevoel om by die groep te hoort.`),
    k(3, `"Die lekkerste roomys in die hele heelal!" Hoekom is dit 'n oordrywing?`, `Niemand kan alles in die heelal geproe het nie.`, [`Roomys is eintlik glad nie lekker nie.`, `Die opskrif is te kort vir 'n advertensie.`, `Dit is 'n vraag aan al die kopers.`], `Dit is nie letterlik waar nie.`),
    k(3, `Watter sin is dubbelsinnig?`, `Ma het die seun met die tas gesien.`, [`Ma het die tas by die deur gesien.`, `Ma het gister die seun in die tuin gesien.`, `Die seun dra 'n tas na die skool.`], `Het Ma 'n tas gebruik, of het die seun een gehad?`),
    k(3, `Watter woord het meer as een betekenis?`, `bank`, [`olifant`, `skoolsak`, `piesang`], `'n Bank is 'n sitplek of 'n plek waar jy geld bewaar.`),
    k(4, `"Ou mense kan nie met selfone werk nie." Waarom is dit 'n stereotipe?`, `Dit sê almal in 'n groep is dieselfde.`, [`Dit is 'n vraag wat iemand moet beantwoord.`, `Dit is 'n vergelyking tussen ou en jong mense.`, `Dit is 'n feit omdat dit in 'n boek staan.`], `Baie ou mense gebruik selfone goed.`),
    k(4, `Wat is die beste reaksie op "Meisies kan nie sokker speel nie"?`, `Vra of dit vir elke meisie waar is.`, [`Dit glo, want baie mense sê dit so.`, `Dit as 'n feit onthou en vertel.`, `Dit nie nagaan nie, want dit is lank gelede gesê.`], `'n Stereotipe moet getoets word.`),
    k(4, `"Slegs vandag! Koop 3, betaal vir 2!" Wie het dit waarskynlik geskryf en hoekom?`, `'n Winkel, om jou te laat koop`, [`'n Joernalis, om nuus te gee`, `'n Onderwyser, om te leer`, `'n Digter, om 'n gedig te maak`], `Dit is 'n advertensie.`),
    k(4, `"Die maatskappy het 'n paar werknemers laat gaan." Wat beteken dit werklik?`, `Die werknemers is afgedank.`, [`Hulle is bevorder.`, `Hulle het met vakansie gegaan.`, `Hulle is na ander afdelings verskuif.`], `"Laat gaan" is 'n eufemisme vir afdank.`),
    k(4, `Watter opskrif is nie meer dubbelsinnig nie?`, `Juffrou gebruik 'n verkyker om 'n meisie te sien`, [`Juffrou sien meisie met verkyker deur die venster`, `Meisie met verkyker deur juffrou gesien`, `Juffrou en meisie met verkyker`], `Net hierdie weergawe sê duidelik wie die verkyker gebruik.`),
    k(5, `Skool A het Skool B met 3–2 geklop. Die berig sê: "Skool A het gelukkig gewen." Watter woord wys partydigheid?`, `gelukkig`, [`Skool A het`, `geklop`, `3–2 geklop`], `"Gelukkig" gee 'n mening: dit laat lyk asof Skool A nie verdien het om te wen nie.`),
    k(5, `Watter sin bevat sowel 'n oordrywing as 'n stereotipe?`, `Alle seuns is altyd lawaaierig.`, [`Sommige seuns is lawaaierig.`, `Tumelo was gister lawaaierig.`, `Die klas was lawaaierig toe die onderwyser weg was.`], `"Alle" en "altyd" oordryf en maak 'n gevolgtrekking oor 'n hele groep.`),
    k(5, `Watter vraag help jou die beste om 'n teks krities te lees?`, `Wie het dit geskryf en waarom?`, [`Hoeveel woorde en reëls het dit?`, `Is die letters groot en duidelik?`, `Staan dit op die eerste bladsy?`], `Dit bring die skrywer se doel na vore.`),
  ],
};

// ───────────────────────── Unit 48: register, styl en gepastheid ─────────────────────────

/** an annular sector of the gauge, from angle a0 to a1 (degrees, 180 = left, 0 = right) */
const arc = (a0: number, a1: number, fill: string) => {
  const p = (r: number, a: number) => `${(200 + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(235 - r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
  return `<path d="M${p(150, a0)} A150 150 0 0 1 ${p(150, a1)} L${p(85, a1)} A85 85 0 0 0 ${p(85, a0)}Z" fill="${fill}" stroke="#333" stroke-width="2"/>`;
};
const DIAL = `${arc(180, 120, '#ffd9a8')}${arc(120, 60, '#fff2b3')}${arc(60, 0, '#cde7ff')}
<path d="M200 235L${(200 + 130 * Math.cos((40 * Math.PI) / 180)).toFixed(1)} ${(235 - 130 * Math.sin((40 * Math.PI) / 180)).toFixed(1)}" stroke="#333" stroke-width="6" stroke-linecap="round"/>
<circle cx="200" cy="235" r="16" fill="#e88" stroke="#333" stroke-width="2"/>
<rect x="60" y="255" width="280" height="12" rx="6" fill="#ddd"/>`;

const U48: Unit = {
  id: 'afrikaans-register',
  title: B('Register, styl en gepastheid', 'Register, style and appropriateness'),
  blurb: B(`Jy praat nie met die skoolhoof soos met jou boet nie. Leer die regte toon kies.`, `You don't talk to the headmaster like you talk to your brother. Learn to pick the right tone.`),
  pic: 'speaking-head',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Register and audience' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Register, style and appropriateness' },
  ],
  pages: [
    pg(`Wat is register?`, `Register is die soort taal wat by die gehoor, die doel en die situasie pas. Jy praat nie met jou boetie soos met die skoolhoof nie, en jy skryf nie 'n sms soos 'n amptelike brief nie.

Formeel is beleef, volledig en netjies: "Goeiedag, mnr. Vosloo."
Informeel is losser en vriendeliker: "Hallo, Vossie!"

Gepastheid beteken: kies die register wat by die persoon en die geleentheid pas.`, 'speaking-head'),
    pg(`Formeel of informeel?`, `Formele taal:
• volledige sinne en beleefde woorde ("Ek wil graag vra ...")
• geen slang of verkortings (ek is, nie ek's nie)
• "u" vir 'n persoon in gesag
• afsluiting soos "Die uwe"

Informele taal:
• kort sinne en vriendelike woorde ("Haai", "Sien jou Vrydag!")
• verkortings soos "ek's" is aanvaarbaar
• "jy" en "jou"

Die diagram wys hoe jy die register kan verskuif, soos 'n klankknop.`, 'level-slider', undefined,
      dg(DIAL, [
        ['info', 90, 190, `Informeel`, `Kort sinne, vriendelike en ontspanne woorde, bv. "Haai, ek's laat!" Pas by vriende.`],
        ['neutr', 200, 130, `Neutraal`, `Gewone, beleefde taal vir mense wat jy ken, bv. "Hallo, hoe gaan dit?"`],
        ['form', 310, 190, `Formeel`, `Volledige, beleefde taal: "Geagte mnr. ...", "Die uwe". Pas by amptelike briewe en gesagspersone.`],
        ['naald', 252, 152, `Die register-naald`, `Jy wys die naald na die kant wat by die gehoor pas.`],
      ])),
    pg(`Standaardtaal, spreektaal en vaktaal`, `Standaardtaal is die taal van handboeke, koerante en amptelike dokumente: netjies en volgens die reëls.

Spreektaal en groeptaal is hoe ons met vriende en familie praat. Tieners het byvoorbeeld hul eie woorde. Dit pas by die groep, maar nie by 'n formele verslag nie.

Vaktaal is woorde wat net mense in 'n beroep of stokperdjie goed ken: 'n dokter praat van 'n "diagnose"; 'n rekenaargebruiker van "RAM" en "hardeskyf". Gebruik vaktaal net as jou leser dit ook verstaan.`, 'books'),
    pg(`Twee briewe, twee registers`, `Formeel (aan die skoolhoof):
"Geagte mnr. Vosloo
Ek skryf graag om te vra of my seun, Tumelo Mokoena, Donderdag verskoon kan word, aangesien hy 'n doktersafspraak het. Ek dank u vooraf vir u hulp.
Die uwe
Z. Mokoena"

Informeel (aan 'n vriend):
"Haai Tumi
Ek kan nie Donderdag skool toe kom nie – ek's by die dokter! Vertel jy my wat ek misgeloop het? Sien jou Vrydag!
Lerato"

Dieselfde nuus, twee verskillende registers.`, 'envelope'),
  ],
  asks: [
    k(1, `Wat is register?`, `Taal wat by die gehoor en situasie pas`, [`'n Lys van name en woorde in 'n teks`, `Die lengte van elke sin in 'n teks`, `Die spelling van elke woord in 'n teks`], `Dit gaan oor hoe formeel of informeel jy praat of skryf.`),
    k(1, `Watter groet pas by die skoolhoof?`, `Goeiedag, mnr. Vosloo.`, [`Hallo, Vossie, hoe gaan dit?`, `Haai, boet, hoe lyk dit?`, `Dag, ou maat, alles goed?`], `Die skoolhoof is 'n gesagspersoon; gebruik die formele groet.`),
    k(1, `Aan wie sou jy "Haai, hoe lyk dit?" sê?`, `'n Vriend`, [`Die skoolhoof`, `Die burgemeester`, `'n Nuwe klasonderwyser`], `Dis informele taal vir iemand wat jy goed ken.`),
    k(1, `Watter afsluiting pas by 'n formele brief?`, `Die uwe`, [`Baai-baai!`, `Sien jou later!`, `Totsiens, my maat!`], `"Die uwe" is die formele afsluiting.`),
    k(2, `Watter sin is die formeelste?`, `Mag ek asseblief vroeër gaan?`, [`Kan ek maar vroeg pad gee vandag?`, `Sê, mag ek vandag vroeg trek?`, `Ek's weg, ons sien mekaar, hoor!`], `Dit is volledig, beleef en sonder slang.`),
    k(2, `Watter aanhef pas by 'n e-pos aan die burgemeester?`, `Geagte Burgemeester`, [`Haai Burgie, hoe gaan dit?`, `Hallo, ou maat van die dorp`, `Dag, boet, hoe lyk dit?`], `'n Amptelike persoon kry 'n formele aanhef.`),
    k(2, `Watter woord maak "Haai Tumi, ek's by die dokter!" informeel?`, `Haai`, [`dokter`, `by`, `die`], `"Haai" is 'n vriendelike, losse groet (ook "ek's" is informeel).`),
    k(2, `"Hardeskyf" en "RAM" is voorbeelde van ...`, `vaktaal`, [`eufemismes`, `verkleinwoorde`, `vergelykings`], `Dit is woorde wat rekenaargebruikers ken.`),
    k(2, `Watter taalvorm gebruik 'n skoolhandboek gewoonlik?`, `Standaardtaal`, [`Tienertaal van vriende`, `Sms-taal met afkortings`, `Straatslang`], `Handboeke gebruik netjiese, standaard Afrikaans.`),
    k(2, `Wat bepaal register?`, `Die gehoor, doel en situasie`, [`Net die lengte van die hele teks`, `Die kleur van die papier en die pen`, `Hoe vinnig en netjies jy skryf`], `Jy kies die register volgens wie jou gaan lees of hoor.`),
    k(3, `Watter sin is die formele weergawe van "Ek's jammer, ek's laat!"?`, `Ek is jammer dat ek laat is.`, [`Ek's jammer dat ek laat is.`, `Jammer, ek's baie laat vandag!`, `Sorry, ek is vandag laat!`], `Formeel skryf ons woorde voluit en sonder slang.`),
    k(3, `Watter sin pas in 'n e-pos aan 'n meneer wat jy nie ken nie?`, `Ek sal dit waardeer as u antwoord.`, [`Antwoord my vinnig, ou maat, dankie!`, `Kry jou boel reg en sê gou vir my!`, `Stuur net iets terug, ja, boet?`], `Beleefd en volledig, met "u".`),
    k(3, `"Die dokter se diagnose was 'n verkoue." Watter woord is vaktaal uit die gesondheidsveld?`, `diagnose`, [`verkoue`, `Die dokter`, `gister`], `"Diagnose" is die dokter se beroepswoord.`),
    k(3, `Wanneer gebruik jy "u" in plaas van "jy"?`, `In formele taal, uit respek`, [`Altyd wanneer jy met vriende praat`, `Net in gedigte en liedjies`, `Net as jy kwaad is vir iemand`], `"U" is die beleefde vorm.`),
    k(3, `Wie is die gehoor van: "Geagte Heer/Dame, ek skryf om 'n aansoek in te dien."?`, `'n Onbekende firma`, [`'n Boetie van graad drie`, `'n Beste maat uit die skool`, `Jou ouma op die plaas`], `"Geagte Heer/Dame" word gebruik as jy nie die naam ken nie.`),
    k(3, `Hoekom is "Hallo, Vossie!" nie reg vir 'n brief aan die skoolhoof nie?`, `Dit is te informeel vir die skoolhoof.`, [`Dit is te lank vir 'n kort brief.`, `Dit het 'n spelfout in die naam.`, `Dit het geen werkwoord of lidwoord nie.`], `Die register moet by die gehoor pas.`),
    k(4, `"Geagte mnr. Vosloo, ek skryf om te vra of Tumelo Donderdag verskoon kan word. Hy is by die dokter, ou maat! Die uwe, Z. Mokoena." Watter deel pas nie by die formele brief nie?`, `ou maat`, [`Geagte mnr. Vosloo`, `Die uwe`, `verskoon kan word`], `"Ou maat" is informeel.`),
    k(4, `"Hoe gaan dit met jou, boet?" Watter register is dit?`, `Informeel (spreektaal)`, [`Formeel (skryftaal)`, `Vaktaal (beroepstaal)`, `Amptelike taal van die staat`], `"Boet" en die losse toon wys dit is informeel.`),
    k(4, `Jy skryf 'n sms aan jou maat. Watter register is gepas?`, `Informeel, met kort sinne`, [`Baie formeel, met "Die uwe"`, `Vaktaal met baie vreemde woorde`, `Die formaat van 'n amptelike brief`], `'n Sms aan 'n vriend mag losser wees.`),
    k(4, `Watter lys gaan van mees informeel na mees formeel?`, `Haai, boet! – Hallo, Tumelo. – Goeiedag, mnr. Vosloo.`, [`Goeiedag, mnr. Vosloo. – Hallo, Tumelo. – Haai, boet!`, `Hallo, Tumelo. – Goeiedag, mnr. Vosloo. – Haai, boet!`, `Goeiedag, mnr. Vosloo. – Haai, boet! – Hallo, Tumelo.`], `Hoe losser die groet, hoe informeler.`),
    k(4, `Hoekom is vaktaal ongepas in 'n brief aan 'n gewone leser?`, `Hy verstaan die woorde dalk nie.`, [`Vaktaal is altyd verkeerd gespel.`, `Vaktaal is altyd te kort.`, `Vaktaal is net vir gedigte.`], `Wie die woorde nie ken nie, kan nie die boodskap volg nie.`),
    k(5, `Waarom kan "ek's" in 'n gesprek aanvaarbaar wees, maar nie in 'n formele verslag nie?`, `Verkortings pas by informele taal, nie by verslae nie.`, [`"Ek's" is in elke geval verkeerd gespel.`, `Formele taal gebruik net Engels en Latyn.`, `Verslae mag geen werkwoorde of lidwoorde bevat nie.`], `Dit is 'n kwessie van register, nie van reg of verkeerd nie.`),
    k(5, `Twee tekste vertel dieselfde gebeurtenis. A: "Die klas het 'n heerlike dag by die see gehad." B: "Ons het by die see so lekker gespeel, né!" Wie skryf waarskynlik wat?`, `A: 'n Onderwyser in 'n skoolkoerant; B: 'n kind aan 'n vriend`, [`A: 'n Kind aan 'n vriend; B: 'n onderwyser in 'n skoolkoerant`, `A: 'n Vriend in 'n sms; B: die burgemeester`, `A en B: albei is amptelike verslae`], `A klink netjies en neutraal; B klink soos 'n gesprek.`),
    k(5, `Jy skuif van 'n brief aan jou vriend na 'n brief aan die skoolhoof. Watter dinge verander gewoonlik?`, `Die aanhef, woordkeuse en afsluiting`, [`Die papiergrootte, die pen en die kleur`, `Net die datum en die plek`, `Die taal verander na Engels`], `Jy kies formeler woorde en groete.`),
  ],
};

// ───────────────────────── Unit 49: resensies, opsommings, biografie en CV ─────────────────────────

const REVIEW = `
<rect x="40" y="10" width="320" height="42" rx="10" fill="#cde7ff" stroke="#333" stroke-width="2"/>
<rect x="40" y="60" width="320" height="42" rx="10" fill="#d8f0cc" stroke="#333" stroke-width="2"/>
<rect x="40" y="110" width="320" height="76" rx="10" fill="#ffe9b3" stroke="#333" stroke-width="2"/>
<rect x="40" y="194" width="320" height="52" rx="10" fill="#ffd6d6" stroke="#333" stroke-width="2"/>
<rect x="40" y="254" width="320" height="38" rx="10" fill="#e3d0f5" stroke="#333" stroke-width="2"/>
<g stroke="#8a6a3a" stroke-width="4" stroke-linecap="round"><path d="M60 31h120M60 81h200M60 130h260M60 148h240M60 166h200M60 212h250M60 230h180"/></g>
<g fill="#ffd54a" stroke="#333" stroke-width="2"><circle cx="270" cy="273" r="9"/><circle cx="295" cy="273" r="9"/><circle cx="320" cy="273" r="9"/><circle cx="345" cy="273" r="9" fill="#fff"/></g>`;

const U49: Unit = {
  id: 'afrikaans-resensie-opsomming',
  title: B('Skryf: resensies, opsommings, biografie en CV', 'Writing: reviews, summaries, biography and CV'),
  blurb: B(`Skryf oor boeke, mense se lewens en jouself, sonder om die einde weg te gee.`, `Write about books, people's lives and yourself, without giving away the ending.`),
  pic: 'open-book',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Book report and biography' },
    { grade: 6, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Biography, autobiography and CV' },
    { grade: 6, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Book report and summary' },
  ],
  pages: [
    pg(`Die boekresensie`, `'n Resensie vertel ander mense wat jy van 'n boek dink, sodat hulle kan besluit of hulle dit wil lees. Dit het drie dele:
1. Konteks: die titel, skrywer en soort boek.
2. Beskrywing: wie die karakters is en waaroor die storie gaan, maar gee nie die einde weg nie.
3. Evaluering: jou oordeel, met redes, en of jy dit aanbeveel.

Oordeelswoorde is woorde soos genotvol, snaaks, lagwekkend, spannend, uitstekend, vervelig.`, 'open-book', undefined,
      dg(REVIEW, [
        ['kop', 200, 31, `Titel en skrywer`, `Die konteks: noem die titel, die skrywer en die soort boek.`],
        ['soort', 200, 81, `Soort boek`, `Avontuur, grap, geheimsinnig, feitelik: sê vir wie dit bedoel is.`],
        ['besk', 200, 148, `Beskrywing`, `Wie die karakters is en waaroor die storie gaan, sonder om die einde weg te gee.`],
        ['eval', 200, 220, `Evaluering`, `Jou oordeel met redes: wat was goed, wat nie, en vir wie?`],
        ['sterre', 308, 273, `Aanbeveling`, `Sê of jy die boek aanbeveel, bv. met sterre.`],
      ])),
    pg(`'n Voorbeeldresensie`, `"Die Skatkaart" deur Anna Botha is 'n avontuurverhaal vir lesers van nege tot twaalf.

Lerato en haar boetie Sipho vind 'n verbleikte kaart in hul ouma se ou kis. Die kaart lei hulle na 'n plek ver in die Karoo, waar niks is soos dit lyk nie. Hulle moet slim wees, saamwerk en nie bang word nie.

Die storie is spannend en op sommige plekke baie snaaks, veral wanneer Sipho vir 'n dassie skree. Die karakters voel regtig. Die einde is darem 'n bietjie vinnig, maar ek beveel die boek aan vir almal wat van avontuur hou.`, 'compass'),
    pg(`Die opsomming`, `'n Opsomming is 'n kort weergawe van 'n teks in jou eie woorde. Dit bevat net die hoofgedagtes.

Reëls:
• lees die teks goed en onderstreep die hoofgedagtes
• skryf in jou eie woorde, nie oor nie
• geen eie mening nie
• wees kort: van 'n teks van 230 tot 280 woorde maak jy 'n opsomming van ongeveer 40 tot 70 woorde

Voorbeeld: "Die kinders van Laerskool Rooibos het 'n tuin gemaak, groente geoes en dit aan 'n kinderhuis geskenk."`, 'scissors'),
    pg(`Biografie en outobiografie`, `'n Biografie is die lewensverhaal van iemand, deur 'n ander persoon geskryf, in die derde persoon: "Hy is in 1950 in Kimberley gebore."

'n Outobiografie is 'n persoon se eie lewensverhaal, in die eerste persoon: "Ek is in Kimberley gebore."

In albei word die gebeure gewoonlik in tydsorde vertel: geboorte, kinderjare, skool, werk, prestasies.`, 'bust-in-silhouette'),
    pg(`Die CV`, `'n CV (curriculum vitae) is 'n kort opsomming van wie jy is en wat jy kan doen, bv. as jy vir 'n werk aansoek doen. Dit bevat:
• persoonlike besonderhede (naam, geboortedatum, kontakinligting)
• opleiding (skole)
• ervaring en prestasies (bv. "kaptein van die netbalspan")
• stokperdjies
• referente: mense wat jou kan aanbeveel

Wees eerlik en spesifiek. "Ek is goed met kinders" is swakker as "Ek het twee jaar lank by die Sondagskool gehelp."

Moenie persoonlike geheime soos wagwoorde invul nie.`, 'page-facing-up'),
  ],
  asks: [
    k(1, `Wat is 'n boekresensie?`, `Jou beskrywing en oordeel oor 'n boek`, [`Die hele boek, woord vir woord oorgeskryf`, `'n Gedig oor die skrywer se lewe`, `'n Lys van moeilike woorde in die boek`], `Dit help ander lesers besluit of hulle die boek wil lees.`),
    k(1, `Watter woord is 'n oordeelswoord?`, `genotvol`, [`skrywer`, `hoofstuk`, `titelblad`], `"Genotvol" gee 'n oordeel.`),
    k(1, `Wat is 'n biografie?`, `Iemand se lewe deur 'n ander geskryf`, [`Iemand skryf oor sy eie lewe as kind`, `'n Gedig oor iemand se lewe`, `'n Toets oor lewensverhale`], `Die woord "biografie" beteken lewensbeskrywing.`),
    k(1, `Wat staan op 'n CV?`, `Besonderhede, opleiding, stokperdjies`, [`Net die skrywer se mening oor jou`, `Die plot van 'n boek en sy karakters`, `Net 'n lys van boeke wat jy gelees het`], `'n CV vertel van wie jy is en wat jy kan doen.`),
    k(2, `Watter deel van 'n resensie noem die titel en skrywer?`, `Die konteks`, [`Die evaluering`, `Die aanbeveling`, `Die beskrywing van die karakters`], `Dit kom eerste en gee die agtergrond.`),
    k(2, `Watter sin kom uit 'n outobiografie?`, `Ek is in Gqeberha gebore.`, [`Sy is in 1980 in Gqeberha gebore.`, `Hy het as kind baie boeke gelees.`, `Hulle het baie jare in Gqeberha gewoon.`], `"Ek" wys dat die skrywer self oor sy lewe skryf.`),
    k(2, `Wat doen 'n opsomming?`, `Dit gee die hoofgedagtes in jou eie woorde.`, [`Dit skryf die hele teks woord vir woord oor.`, `Dit voeg jou eie mening oor die teks by.`, `Dit gee net die einde van die teks.`], `Dit is kort en objektief.`),
    k(2, `Watter sin is 'n evaluering?`, `Die boek is spannend en ek beveel dit aan.`, [`Die storie speel in die Karoo en Kaapstad af.`, `Lerato vind 'n kaart in die kis.`, `Die skrywer is Anna Botha van Pretoria.`], `Dit gee 'n oordeel.`),
    k(2, `Wat is "referente" op 'n CV?`, `Mense wat jou kan aanbeveel`, [`Plekke waar jy al gewoon het`, `Boeke wat jy gelees het`, `Name van jou troeteldiere`], `Referente bevestig wat jy sê.`),
    k(2, `Watter volgorde is die beste vir 'n biografie?`, `Geboorte, skool, werk, prestasies`, [`Prestasies, werk, skool, geboorte`, `Werk, geboorte, prestasies, skool`, `Skool, prestasies, geboorte, werk`], `'n Biografie volg gewoonlik tydsorde.`),
    k(3, `Watter sin gee die einde van die storie weg en hoort nie in 'n resensie nie?`, `Op die end vind Lerato die skat in haar tuin.`, [`Lerato vind 'n geheimsinnige kaart in haar ouma se kis.`, `Die boek speel baie jare gelede in die Karoo af.`, `Die karakters voel regtig soos mense wat jy ken.`], `'n Resensie moenie die einde verklap nie.`),
    k(3, `"Die kinders van Laerskool Rooibos het 'n tuin gemaak. Hulle het saad gesaai, water gegee en na twee maande groente geoes. Die groente is aan 'n kinderhuis geskenk." Watter opsomming is die beste?`, `Leerlinge het 'n tuin gemaak, groente geoes en dit aan 'n kinderhuis geskenk.`, [`Die kinders van Laerskool Rooibos het 'n tuin gemaak. Hulle het saad gesaai, water gegee en groente geoes.`, `Dit was 'n wonderlike projek en almal moet dit doen.`, `Laerskool Rooibos het 'n tuin.`], `Dit bevat die hoofgedagtes, is kort en gee geen mening.`),
    k(3, `Watter woord is NIE 'n oordeelswoord nie?`, `Dinsdag`, [`lagwekkend`, `uitstekend`, `vervelig`], `"Dinsdag" is 'n dag, nie 'n oordeel nie.`),
    k(3, `Watter inligting hoort NIE op 'n kind se CV nie?`, `Sy bankwagwoord`, [`Sy naam`, `Haar stokperdjies`, `Haar skool`], `Persoonlike geheime soos wagwoorde moet nooit gedeel word nie.`),
    k(3, `'n CV het: Naam, Geboortedatum, Skool, Stokperdjies. Wat ontbreek nog?`, `Kontakbesonderhede en referente`, [`'n Boekresensie van 'n storie`, `Die opskrif van 'n lang koerantberig`, `Die einde van 'n storie`], `Die leser moet jou kan bereik en iemand kan vra wat van jou dink.`),
    k(3, `Hoeveel woorde moet 'n opsomming van 'n teks van 250 woorde ongeveer wees?`, `Tussen 40 en 70`, [`Presies 250 woorde`, `Meer as 300 woorde`, `Net een woord of twee`], `'n Opsomming is baie korter as die oorspronklike teks.`),
    k(4, `"Hy is in 1950 in Kimberley gebore. Hy het diamantslyp geleer en later 'n winkel geopen." Wat is dit?`, `'n Biografie, want dit gebruik "hy"`, [`'n Outobiografie, want dit gee jaartalle`, `'n Resensie, want dit gee feite en name`, `'n CV, want dit noem 'n werk en 'n jaar`], `"Hy" wys dat iemand anders vertel.`),
    k(4, `'n Resensie noem net die titel en skrywer. Wat ontbreek?`, `Beskrywing en die resensent se oordeel`, [`Die skrywer se foto en sy woonplek`, `'n Lys van alle woorde in die hele boek`, `Die laaste bladsy van die hele boek`], `Konteks alleen is nie genoeg nie.`),
    k(4, `Watter sin is die beste evaluering?`, `Die storie is spannend, maar die einde was te vinnig.`, [`Die boek is glad nie goed nie, dis my mening.`, `Almal moet dit lees, want ek hou baie daarvan, so dit is goed.`, `Dit was oukei, maar ek weet nie hoekom nie.`], `Dit gee redes en 'n aanbeveling.`),
    k(4, `Wat mag jy NIE in 'n opsomming doen nie?`, `Jou eie mening byvoeg`, [`Die hoofgedagtes kies`, `Dit in jou eie woorde skryf`, `Dit korter maak`], `'n Opsomming bevat net wat die teks sê.`),
    k(4, `Waarom gebruik 'n outobiografie "ek" en "my"?`, `Die skrywer vertel sy eie lewe.`, [`Dit is 'n brief aan 'n vriend.`, `Dit is 'n resensie van iemand se boek.`, `Dit is 'n gedig oor die skrywer.`], `Die persoon oor wie dit gaan, is ook die skrywer.`),
    k(5, `Waarom is "Ek vind die karakters vervelig" op sy eie 'n swak evaluering?`, `Dit gee geen rede vir die mening nie.`, [`Dit is te lank vir 'n resensie.`, `Dit is nie in die verlede tyd geskryf nie.`, `Dit het geen werkwoord of lidwoord nie.`], `Redes laat die leser jou oordeel verstaan.`),
    k(5, `'n Teks oor 'n skooltuin het 260 woorde. Watter opsomming is die beste?`, `Ongeveer 55 woorde met die hoofgedagtes`, [`Twaalf woorde met net die titel en skrywer`, `Dieselfde 260 woorde met 'n paar woorde verander`, `55 woorde wat my mening oor die teks gee`], `Dit is kort, bevat die hoofgedagtes en is in eie woorde.`),
    k(5, `Waarom is "Ek was kaptein van die netbalspan" 'n sterker CV-inskrywing as "Ek is goed in alles"?`, `Dit is spesifiek en nagaanbaar.`, [`Dit is korter en lyk netjieser.`, `Dit bevat geen werkwoord, net name.`, `Dit is in die toekomende tyd geskryf.`], `Konkrete besonderhede oortuig meer as grootpraat.`),
  ],
};

// ───────────────────────── Unit 50: stylfigure, woordspeling en vertelperspektief ─────────────────────────

const JOKE = `
<rect x="20" y="40" width="165" height="220" rx="14" fill="#fff2b3" stroke="#333" stroke-width="2.5"/>
<rect x="215" y="40" width="165" height="220" rx="14" fill="#d8f0cc" stroke="#333" stroke-width="2.5"/>
<path d="M70 110q0 -28 32 -28q32 0 32 26q0 18 -26 30q-6 4 -6 14v8" fill="none" stroke="#333" stroke-width="9" stroke-linecap="round"/>
<circle cx="102" cy="190" r="7" fill="#333"/>
<circle cx="298" cy="125" r="38" fill="#ffe27a" stroke="#333" stroke-width="2.5"/>
<rect x="283" y="160" width="30" height="22" rx="5" fill="#bbb" stroke="#333" stroke-width="2"/>
<path d="M285 120q13 18 26 0" fill="none" stroke="#333" stroke-width="3"/>
<path d="M300 205l-10 20h20z" fill="#f4a6a6" stroke="#333" stroke-width="2"/>
<path d="M110 30Q200 -5 280 30" fill="none" stroke="#333" stroke-width="4"/>
<polygon points="282,32 266,34 274,18" fill="#333"/>`;

const U50: Unit = {
  id: 'afrikaans-stylfigure-woordspeling',
  title: B('Stylfigure, woordspeling en vertelperspektief', 'Figures of speech, wordplay and narrator'),
  blurb: B(`Ironie, grappe, raaisels en wie die storie vertel: die geheime van slim skrywers.`, `Irony, jokes, riddles and who tells the story: the secrets of clever writers.`),
  pic: 'performing-arts',
  ages: ['9-11'],
  caps: [
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Figures of speech, wordplay and narrator perspective' },
  ],
  pages: [
    pg(`Stylfigure`, `Stylfigure is slim maniere om iets te sê wat 'n sin sterker maak.

• Ironie: jy sê die teenoorgestelde van wat jy bedoel. Dit reën pypestele en jy sê: "Wat 'n pragtige dag!"
• Antitese: teenoorgestelde idees staan langs mekaar: "Hy is klein van lyf, maar groot van hart."
• Retoriese vraag: 'n vraag waarvan die antwoord vanselfsprekend is: "Wie wil nou in die reën sit?"
• Hiperbool en eufemisme ken jy reeds: oordrywing en versagting.

Gebruik hulle om jou skryfwerk meer lewendig te maak.`, 'performing-arts'),
    pg(`Simbole en woordspeling`, `'n Simbool is iets wat vir 'n groter idee staan: 'n wit duif simboliseer vrede; 'n gebreekte horlosie kan hartseer simboliseer, waar die tyd gestop het.

Woordspeling is wanneer 'n woord twee betekenisse het en 'n grap daarop gebou word:

"Waarom is die rekenaar siek? Dit het 'n virus."
"Waarom het die onderwyser sonbrille in die klas gedra? Haar leerlinge was te helder."

Anagramme is woorde met dieselfde letters: kat / tak, neus / seun.`, 'light-bulb', undefined,
      dg(JOKE, [
        ['vraag', 102, 100, `Die vraag`, `Die grap begin met 'n vraag wat jou laat dink aan die gewone betekenis van 'n woord.`],
        ['pyl', 200, 14, `Die draai`, `Die kaart draai om en wys die tweede betekenis van die woord.`],
        ['antw', 298, 110, `Die antwoord`, `Die woord het 'n tweede betekenis, bv. "helder" is lig én slim.`],
        ['spel', 300, 215, `Die woordspeling`, `Die snaakse deel: een woord, twee betekenisse.`],
      ])),
    pg(`Wie vertel die storie?`, `Die vertelperspektief sê wie die storie vertel, en dit bepaal wat die leser weet.

Eerstepersoonsverteller: 'n karakter vertel met "ek": "Ek het my hand na die slang uitgesteek." Ons weet net wat hy self sien en voel.

Derdepersoonsverteller: 'n buitestaander vertel met "hy" en "sy": "Lerato het haar hand uitgesteek."

Alwetende verteller: weet alles, ook wat elke karakter dink: "Lerato het haar hand uitgesteek, maar wat sy nie geweet het nie, was dat die slang net 'n speelding was."`, 'speaking-head'),
    pg(`Hoe 'n storie gebou word`, `'n Storie het gewoonlik 'n dramatiese struktuur:
1. Aanloop: ons ontmoet die karakters en die plek.
2. Komplikasie: 'n probleem ontstaan.
3. Klimaks: die spannendste oomblik, die keerpunt.
4. Ontknoping: die probleem word opgelos en die storie word afgesluit.

Voorbeeld: Anna se pa verloor sy werk. Sy bak koekies om te verkoop (komplikasie). Eers koop niemand. Dan wen sy 'n kompetisie en die hele dorp bestel (klimaks). Haar pa kry weer werk (ontknoping).`, 'chart-increasing'),
    pg(`Raaisels en taalspeletjies`, `'n Raaisel is 'n vraag wat jou laat dink. Dit is dikwels gebou op woorde wat anders klink as wat hulle bedoel.

"Ek is nie lewendig nie, maar ek groei; ek het nie longe nie, maar ek het lug nodig. Wat is ek?" – Vuur.

Probeer self: dink aan 'n woord met twee betekenisse (bv. "bank", "ster", "pad") en bou 'n grap daarop.

Hoe beter jy stylfigure ken, hoe beter verstaan jy wat skrywers regtig sê.`, 'puzzle-piece'),
  ],
  asks: [
    k(1, `Wat is ironie?`, `Jy sê die omgekeerde van wat jy bedoel.`, [`'n Woord wat 'n dier se klank naboots`, `Twee dinge word met "soos" of "as" vergelyk`, `'n Sagter woord vir iets onaangenaams of lelik`], `Voorbeeld: "Wat 'n pragtige dag!" in die stortreën.`),
    k(1, `Wat is 'n retoriese vraag?`, `'n Vraag met 'n vanselfsprekende antwoord`, [`'n Vraag wat jy vir die onderwyser vra`, `'n Vraag wat sonder vraagteken geskryf is`, `'n Vraag oor die weer van gister`], `Mens verwag nie regtig 'n antwoord nie.`),
    k(1, `"Hy is klein van lyf, maar groot van hart." Watter stylfiguur is dit?`, `Antitese`, [`Ironie`, `Hiperbool`, `Simbool`], `Twee teenoorgestelde idees staan langs mekaar.`),
    k(1, `Wat is 'n simbool?`, `Iets wat vir 'n groter idee staan`, [`'n Soort rym aan die einde van reëls`, `'n Woord met 'n voorvoegsel`, `'n Afkorting van 'n lang woord`], `'n Duif simboliseer vrede.`),
    k(2, `"Ek is so honger ek kan 'n olifant opeet." Watter stylfiguur is dit?`, `Hiperbool`, [`Retoriese vraag`, `Simbool`, `Antitese`], `Dit is 'n oordrywing.`),
    k(2, `Tumelo staan in modder en stortreën en sê: "Wat 'n pragtige dag!" Watter stylfiguur is dit?`, `Ironie`, [`Simbool`, `Antitese`, `Retoriese vraag`], `Hy bedoel die teenoorgestelde van wat hy sê.`),
    k(2, `Watter sin is 'n retoriese vraag?`, `Is dit nie 'n pragtige dag nie?`, [`Hoe laat begin die fliek vanmiddag?`, `Maak asseblief die deur toe!`, `Die fliek begin vanmiddag om vyf.`], `Die spreker verwag dat jy saamstem.`),
    k(2, `'n Wit duif simboliseer gewoonlik ...`, `vrede`, [`oorlog`, `geld`, `honger`], `Dit is 'n bekende simbool.`),
    k(2, `Waarom werk die grap "Waarom is die rekenaar siek? Dit het 'n virus"?`, `Die woord "virus" het twee betekenisse.`, [`Dit is 'n retoriese vraag oor siekte.`, `Dit is 'n simbool van 'n siek rekenaar.`, `Rekenaars word regtig siek soos mense.`], `Dit is woordspeling.`),
    k(2, `"Ek het my skoolsak gegryp en gehardloop." Watter vertelperspektief is dit?`, `Eerstepersoon`, [`Derdepersoon`, `Alwetende verteller`, `Tweedepersoon`], `"Ek" wys dat die karakter self vertel.`),
    k(3, `Die verteller weet wat Tumelo dink én wat Lerato dink. Watter verteller is dit?`, `Alwetende verteller`, [`Eerstepersoonsverteller`, `Die leser`, `'n Karakter in die storie`], `Net 'n alwetende verteller weet wat almal dink.`),
    k(3, `Watter sin bevat 'n antitese?`, `Die dag was kort, die nag lank.`, [`Die nag was baie lank en donker.`, `Dit was 'n lang dag vir almal.`, `Wat 'n lang nag vir almal!`], `"Kort" en "lank" is teenoorgesteldes.`),
    k(3, `Watter deel van 'n storie is die spannendste hoogtepunt?`, `Die klimaks`, [`Die aanloop`, `Die ontknoping`, `Die opskrif`], `Daar draai die storie.`),
    k(3, `Watter volgorde van die dramatiese struktuur is reg?`, `Aanloop, komplikasie, klimaks, ontknoping`, [`Klimaks, aanloop, ontknoping, komplikasie`, `Ontknoping, klimaks, aanloop, komplikasie`, `Komplikasie, aanloop, ontknoping, klimaks`], `Eers kom ons ken die karakters, dan die probleem.`),
    k(3, `Wat gebeur in die ontknoping?`, `Die probleem word opgelos en afgesluit.`, [`Ons ontmoet die karakters en die plek.`, `Die probleem ontstaan vir die karakter.`, `Die storie begin met 'n kort inleiding.`], `Dit is die einde van die storie.`),
    k(3, `Watter woord is 'n anagram van "neus"?`, `seun`, [`neer`, `nuus`, `suur`], `Dieselfde letters in 'n ander volgorde.`),
    k(4, `"Ek is nie lewendig nie, maar ek groei; ek het nie longe nie, maar ek het lug nodig." Wat is ek?`, `Vuur`, [`'n Boom`, `'n Klip`, `'n Voël`], `Vuur groei en het suurstof nodig, maar leef nie.`),
    k(4, `Watter sin kom van 'n alwetende verteller?`, `Sy het nie geweet die slang is net 'n speelding nie.`, [`Ek het my hand na die groot slang uitgesteek.`, `Lerato het haar hand stadig na die slang uitgesteek.`, `Jy steek jou hand na die slang uit.`], `Die verteller weet iets wat die karakter nie weet nie.`),
    k(4, `In 'n storie staan 'n gebreekte horlosie in Oupa se kamer, en Ouma se tyd het ook gestop. Wat is die horlosie waarskynlik?`, `'n Simbool van haar hartseer`, [`'n Fout wat die skrywer gemaak het`, `'n Grap om die leser te laat lag`, `'n Gewone horlosie sonder betekenis`], `Die skrywer laat die horlosie vir 'n groter idee staan.`),
    k(4, `'n Resensent skryf oor 'n boek wat hy haat: "Dit is nie heeltemal my smaak nie." Watter stylfiguur is dit?`, `Eufemisme`, [`Hiperbool`, `Simbool`, `Antitese`], `Hy sê dit sagter as wat hy bedoel.`),
    k(4, `Anna se pa verloor sy werk. Sy bak koekies. Eers koop niemand. Dan wen sy 'n kompetisie en die hele dorp bestel. Haar pa kry weer werk. Watter deel is die klimaks?`, `Sy wen die kompetisie en almal bestel.`, [`Anna se pa verloor sy werk in die dorp.`, `Niemand wil eers koekies by haar koop nie.`, `Haar pa kry uiteindelik weer werk.`], `Dit is die keerpunt van die probleem.`),
    k(5, `Waarom werk 'n retoriese vraag soos "Moet ons nog 'n jaar wag?" beter as "Ons moet nie nog 'n jaar wag nie"?`, `Dit laat die leser self dink.`, [`Dit is korter en makliker om te lees.`, `Dit het 'n rym wat lekker klink.`, `Dit is 'n feit wat jy kan nagaan.`], `Die leser doen self die denkwerk en stem saam.`),
    k(5, `Een teks sê "Ek het my sak gegryp en gehardloop"; 'n ander "Tumelo het sy sak gegryp, en hy het nie geweet dat Ma dit in die kar gelos het nie." Wat is die verskil?`, `Die eerste weet net wat hy sien; die tweede weet meer.`, [`Die eerste is in die verlede tyd, die tweede in die teenwoordige.`, `Die eerste is 'n gedig oor 'n sak, die tweede 'n storie.`, `Die tweede is 'n eerstepersoonsverteller wat dit onthou.`], `Dit is die verskil tussen 'n beperkte en 'n alwetende perspektief.`),
    k(5, `"Waarom het die onderwyser sonbrille in die klas gedra? Haar leerlinge was te helder." Watter woord is die woordspeling?`, `helder`, [`klas`, `bril`, `onderwyser`], `"Helder" beteken sowel baie lig as slim.`),
  ],
};

export const UNITS_AFRIKAANS5: Unit[] = [U41, U42, U43, U44, U45, U46, U47, U48, U49, U50];
