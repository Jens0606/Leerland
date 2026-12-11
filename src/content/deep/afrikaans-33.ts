// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 4-6): coverage units, part 4 (Woordeskat en poësie):
// woordeskat: gevoelens, een woord vir 'n omskrywing, landskap en weer; taalspeletjies; kort gedigte (digvorme).
// Language course: lessons and questions are in Afrikaans ONLY (the same text sits in the `af` and `en` fields).
import { B, dg, k, pg } from './afrikaans-helpers';
import type { Unit } from './kit';

const S = '#333';

// ───────────────────────── Unit 17: woordeskat: gevoelens ─────────────────────────

const SKAAL = `
<rect width="400" height="300" fill="#fffdf2"/>
<g stroke="${S}" stroke-width="2">
<rect x="20" y="200" width="70" height="60" rx="6" fill="#ffe7a3"/><rect x="110" y="160" width="70" height="100" rx="6" fill="#ffd27a"/><rect x="200" y="110" width="70" height="150" rx="6" fill="#ffb347"/><rect x="290" y="50" width="70" height="210" rx="6" fill="#ff8f4d"/>
</g>
<g fill="#fff" stroke="${S}" stroke-width="2"><circle cx="55" cy="180" r="14"/><circle cx="145" cy="140" r="14"/><circle cx="235" cy="90" r="14"/><circle cx="325" cy="30" r="14"/></g>
<g fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"><path d="M48 182q7 6 14 0"/><path d="M138 142q7 7 14 0"/><path d="M228 94q7 -7 14 0"/><path d="M318 36q7 -8 14 0"/></g>`;

const U17: Unit = {
  id: 'afrikaans-woordeskat-gevoelens',
  title: B(`Woordeskat: gevoelens en graad van sterkte`, `Vocabulary: feelings and strength`),
  blurb: B(`Van bly tot dolbly: kies die woord wat presies pas by wat jy voel.`, `From happy to over the moon: choose the word that fits exactly what you feel.`),
  pic: 'smiling-face-with-smiling-eyes',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Vocabulary in context: feelings' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Synonyms and intensive forms' },
  ],
  pages: [
    pg(`Een gevoel, baie woorde`, `Daar is baie woorde vir dieselfde gevoel. Hulle verskil in sterkte:

• bly → opgewonde → verheug → dolbly
• kwaad → ergerlik → briesend → woedend
• bang → senuweeagtig → bekommerd → doodbang
• hartseer → ongelukkig → bedroef → ontroosbaar

Hoe sterker die gevoel, hoe sterker die woord. Skrywers kies die woord wat die beste pas, nie net die eerste een wat opkom nie.`, 'smiling-face-with-smiling-eyes', undefined,
      dg(SKAAL, [
        ['laag', 55, 230, `Sagte gevoel`, `Bv. bly of effens kwaad. Dit is die swakste vorm.`],
        ['mid', 145, 210, `Medium`, `Bv. opgewonde of ergerlik. Die gevoel groei.`],
        ['hoog', 235, 185, `Sterk`, `Bv. verheug of briesend. Die gevoel is baie sterk.`],
        ['top', 325, 155, `Baie sterk`, `Bv. dolbly of woedend. Dit is die sterkste vorm.`],
      ])),
    pg(`Intensiewe vorme`, `Voor 'n gevoelswoord kan jy 'n intensiewe vorm sit om dit te versterk:
• dolbly (so bly dat jy "dol" is), dolgelukkig
• doodbang, doodmoeg, doodstil
• bloedrooi (in woede of skaamte)
• stokoud, piepklein en splinternuut is ander bekende intensiewe vorme.

Let op: nie alle samestellings werk nie. Gebruik woorde wat jy in 'n woordeboek kan opsoek.`, 'fire'),
    pg(`Gevoelens vertel stories`, `Wanneer jy skryf, kan jy gevoelens wys en nie net noem nie:

• "Sy was bang." (noem)
• "Haar hande het gebewe en haar hart het gejaag." (wys)

Maar die regte gevoelswoord help ook: "Ek was bekommerd" en "Ek was doodbang" sê twee verskillende dinge.

Soms voel ons twee dinge: trots en senuweeagtig, hartseer en verlig. Gebruik gerus meer as een woord.`, 'writing-hand'),
    pg(`Skaam, trots, jaloers en eensaam`, `Ander gevoelens wat jy moet ken:
• trots: tevrede met jouself of iemand anders
• skaam: jy wil jou wegsteek
• jaloers: jy wil hê wat iemand anders het
• eensaam: jy is alleen en mis iemand
• verlig: 'n las is van jou skouers af
• teleurgesteld: dit het nie gegaan soos jy gehoop het nie

Hierdie woorde help jou om presies te sê hoe jy voel.`, 'thinking-face'),
  ],
  asks: [
    k(1, `Watter woord beteken baie, baie bly?`, `dolbly`, [`tevrede`, `vrolik`, `rustig`], `Dol is 'n intensiewe vorm.`),
    k(1, `Watter woord is die sterkste vir kwaad?`, `woedend`, [`ergerlik`, `ontsteld`, `kwaad`], `Woedend is baie sterk.`),
    k(1, `Watter woord pas by "bang"?`, `doodbang`, [`doodmooi`, `dolbly`, `doodstil`], `Doodbang is 'n sterk vorm van bang.`),
    k(1, `Wat is 'n intensiewe vorm?`, `'n Woord wat die gevoel versterk`, [`'n Woord wat 'n getal of rang aandui`, `'n Woord wat 'n plek of rigting wys`, `'n Woord wat 'n dier of plant noem`], `Dit maak die gevoel sterker.`),
    k(2, `Watter woord pas by 'n sagte hartseer?`, `ongelukkig`, [`ontroosbaar`, `woedend`, `dolbly`], `Dit is minder sterk as ontroosbaar.`),
    k(2, `Watter woord is die sterkste vir hartseer?`, `ontroosbaar`, [`ongelukkig`, `bedroef`, `effe hartseer`], `Ontroosbaar beteken niemand kan jou troos nie.`),
    k(2, `Waarom is "jaloers" nie dieselfde as "trots" nie?`, `Jaloers wil hê wat ander het; trots is tevrede.`, [`Jaloers is bly, maar trots is baie kwaad en bang.`, `Albei woorde beteken presies dieselfde ding altyd.`, `Trots is 'n werkwoord en jaloers 'n selfstandige naamwoord.`], `Die gevoelens is verskillend.`),
    k(2, `Wat voel jy as jy "verlig" is?`, `'n Las is van jou skouers af.`, [`Jy is baie kwaad en wil iets breek.`, `Jy is baie honger en wil dadelik eet.`, `Jy wil wegkruip omdat jy jou skaam voel.`], `Verlig beteken rustig na spanning.`),
    k(2, `Wat voel jy as jy eensaam is?`, `Jy is alleen en mis iemand.`, [`Jy is vol opgewondenheid.`, `Jy is baie trots op jouself.`, `Jy is moeg van hardloop.`], `Eensaam is om alleen te voel.`),
    k(2, `Watter een is NIE 'n gevoelswoord nie?`, `tafel`, [`bly`, `skaam`, `trots`], `Tafel is 'n voorwerp.`),
    k(3, `Kies die beste woord: "Toe sy haar toetspunt sien, was sy ___." (baie bly)`, `dolbly`, [`doodmoeg`, `doodstil`, `bloedrooi`], `Dolbly pas by blydskap.`),
    k(3, `Kies die beste woord: "Die lig het gedoof en hy was ___." (baie bang)`, `doodbang`, [`dolbly`, `dolgelukkig`, `bloedrooi`], `Doodbang pas by vrees.`),
    k(3, `Watter paar is sinonieme?`, `hartseer – bedroef`, [`opgewonde – ontroosbaar`, `senuweeagtig – woedend`, `verlig – jaloers`], `Albei beteken hartseer.`),
    k(3, `Watter paar is antonieme?`, `bly – hartseer`, [`kwaad – woedend`, `bang – doodbang`, `bly – opgewonde`], `Dit is teenoorgesteldes.`),
    k(3, `Watter sin wys die gevoel sonder om dit te noem?`, `Haar hande het gebewe en haar hart het gejaag.`, [`Sy was baie bang en wou weghardloop.`, `Sy het gesê sy is bang vir die donker.`, `Sy het bang gevoel toe die lig doodgaan.`], `Wys, nie net sê nie.`),
    k(4, `"Hy het in die klas gesit en sy gesig was bloedrooi." Watter gevoel pas die beste?`, `Skaamte`, [`Verveling`, `Honger`, `Slaperigheid`], `Mense bloos van skaamte.`),
    k(4, `Watter woord pas by 'n kind wat 'n kompetisie gewen het, maar sy vriend het verloor?`, `Gemengde gevoelens`, [`Net blydskap en niks anders`, `Net woede en niks anders`, `Geen gevoel nie, helemaal niks`], `Sy kan bly én jammer wees.`),
    k(4, `Hoekom is "ontroosbaar" 'n sterker woord as "hartseer"?`, `Dit beteken niemand kan jou troos nie.`, [`Dit het baie meer letters as die woord hartseer.`, `Dit is 'n tussenwerpsel wat jy hardop uitroep.`, `Dit is 'n lidwoord wat voor naamwoorde staan.`], `Die betekenis is sterker.`),
    k(4, `Watter woord pas by "Ek hoop sy hou van my present, maar ek is nie seker nie"?`, `Senuweeagtig`, [`Dolgelukkig`, `Ontroosbaar`, `Teleurgesteld`], `Dit is onsekere spanning.`),
    k(4, `Watter sin gebruik 'n intensiewe vorm?`, `Die kamer was doodstil.`, [`Die kamer was groot.`, `Die kamer was by die skool.`, `Die kamer het 'n tafel.`], `Doodstil is baie stil.`),
    k(5, `Waarom is "Hy was baie, baie, baie kwaad" nie so goed soos "Hy was woedend"?`, `Een sterk woord sê dit beter as drie keer "baie".`, [`Woedend is 'n werkwoord en wys 'n handeling aan.`, `Baie is 'n verbode woord in alle skryfwerk by skole.`, `Woedend is korter, daarom is dit altyd veel beter.`], `Presiese woordkeuse.`),
    k(5, `Jy beskryf iemand wat goeie nuus kry, maar bang is oor die verandering. Watter woorde pas?`, `opgewonde en senuweeagtig`, [`woedend en skaam`, `ontroosbaar en dolgelukkig`, `eensaam en jaloers`], `Gemengde gevoelens.`),
    k(5, `"Toe die toets begin, was haar maag vol skoenlappers." Wat voel sy?`, `Senuweeagtig`, [`Dolgelukkig`, `Ontroosbaar`, `Teleurgesteld`], `Dit is 'n beeld vir senuwees.`),
    k(5, `Watter sin laat die leser die sterkste voel vir die karakter?`, `Haar knieë het geknik en sy kon nie praat nie.`, [`Sy het vir almal gesê dat dit goed met haar gaan.`, `Sy het 'n bruin rok en swart skoene aangehad.`, `Sy het in die kamer by die venster gesit.`], `Die liggaamlike besonderhede wys die vrees of skok.`),
    k(5, `Waarom help dit om 'n ryk gevoelswoordeskat te hê?`, `Jy kan presies sê wat jy voel en skryf.`, [`Jy hoef nie meer te praat of te skryf nie.`, `Jy kry altyd die beste punte in alle toetse.`, `Jy hou op om enige gevoel te voel.`], `Presiese woorde, presiese gevoelens.`),
  ],
};

// ───────────────────────── Unit 18: een woord vir 'n omskrywing ─────────────────────────

const WOORDBLOK = `
<rect width="400" height="300" fill="#f5f9ff"/>
<g stroke="${S}" stroke-width="2">
<rect x="20" y="30" width="360" height="60" rx="10" fill="#fff"/><rect x="20" y="130" width="130" height="60" rx="10" fill="#d9ecff"/><rect x="250" y="130" width="130" height="60" rx="10" fill="#dff5d4"/>
<rect x="20" y="230" width="360" height="50" rx="10" fill="#ffe7a3"/>
</g>
<g stroke="${S}" stroke-width="3"><path d="M200 94v22l-75 12M200 94v22l75 12"/></g>
<g stroke="#aaa" stroke-width="5" stroke-linecap="round"><path d="M40 50h300M40 66h200"/></g>`;

const U18: Unit = {
  id: 'afrikaans-woordeskat-omskrywing',
  title: B(`Een woord vir 'n omskrywing`, `One word for a description`),
  blurb: B(`In plaas van 'n lang beskrywing: vind die een woord wat alles sê.`, `Instead of a long description: find the one word that says it all.`),
  pic: 'speech-balloon',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: One word for a description' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: One word for a description' },
  ],
  pages: [
    pg(`Hoekom een woord?`, `'n Omskrywing is 'n lang manier om iets te sê: "iemand wat boeke skryf". Daar is gewoonlik 'n enkele woord daarvoor: skrywer.

CAPS noem dit "een woord vir 'n omskrywing". Dit maak jou skryfwerk korter, netjieser en presieser. Boonop ken jy meer woorde.

Voorbeelde:
• 'n plek waar boeke geleen word → biblioteek
• iemand wat vir ander kos maak → kok
• 'n man wie se vrou dood is → wewenaar
• 'n vrou wie se man dood is → weduwee`, 'speech-balloon', undefined,
      dg(WOORDBLOK, [
        ['lang', 200, 60, `Die lang omskrywing`, `Baie woorde wat iets beskryf.`],
        ['kort', 85, 160, `Een woord`, `Die woord wat alles in 'n enkele woord sê.`],
        ['reel', 315, 160, `Presiesheid`, `Die regte woord is presies en nie te lank nie.`],
        ['sin', 200, 255, `In 'n sin`, `Gebruik die woord in 'n sin: "My ma is 'n kok."`],
      ])),
    pg(`Plekke en mense`, `Mense en plekke het dikwels 'n eie woord:
• 'n gebou waar jy oornag as jy op reis is → hotel
• 'n plek waar siek mense behandel word → hospitaal
• iemand wat nie kan sien nie → blind
• iemand wat nie kan hoor nie → doof
• iemand wat 'n vliegtuig bestuur → vlieënier
• iemand wat in jou naburige huis woon → buurman of buurvrou
• iemand wat jou onderrig → onderwyser`, 'hospital'),
    pg(`Diere, dinge en tyd`, `Ook diere, dinge en tyd het hul eie woorde:
• 'n dier wat net plante eet → plantvreter
• 'n dier wat net vleis eet → vleisvreter
• die tyd tussen sononder en sonop → nag
• 'n klein stukkie papier wat jy op 'n brief plak → posseël
• 'n boek met woorde en hul betekenisse → woordeboek
• 'n versameling skape → kudde
• "vyf jaar" bly twee woorde: nie elke frase het 'n eie een-woord-vervanger nie.`, 'open-book'),
    pg(`Hoe vind jy die woord?`, `1. Lees die omskrywing deeglik.
2. Vra: Is dit 'n mens, 'n plek, 'n ding of 'n eienskap?
3. Dink aan woorde wat jy ken wat pas.
4. Toets: kan jy die omskrywing met jou woord vervang en steeds sin hê?
5. Kyk in 'n woordeboek as jy onseker is.

Onthou: een woord vervang 'n hele omskrywing, maar dit moet presies dieselfde beteken.`, 'light-bulb'),
  ],
  asks: [
    k(1, `Wat is die een woord vir "iemand wat boeke skryf"?`, `skrywer`, [`leser`, `drukker`, `bibliotekaris`], `Hy of sy skryf boeke.`),
    k(1, `Wat is die een woord vir "'n plek waar boeke geleen word"?`, `biblioteek`, [`boekwinkel`, `bakkery`, `apteek`], `Mense leen boeke daar.`),
    k(1, `Wat is die een woord vir "iemand wat kos maak"?`, `kok`, [`dokter`, `boer`, `loodgieter`], `Hy of sy kook.`),
    k(1, `Wat is 'n omskrywing?`, `Baie woorde wat iets beskryf`, [`'n Woord wat 'n geluid van 'n dier maak`, `'n Letter van die alfabet wat jy skryf`, `'n Kort gedig met rym in vier reëls`], `Dit verduidelik iets met 'n paar woorde.`),
    k(2, `Een woord vir "iemand wie se vrou dood is" is ...`, `wewenaar`, [`weduwee`, `vrygesel`, `jongman`], `Wewenaar is die man.`),
    k(2, `Een woord vir "'n vrou wie se man dood is" is ...`, `weduwee`, [`wewenaar`, `bruid`, `dogter`], `Weduwee is die vrou.`),
    k(2, `Een woord vir "iemand wat 'n vliegtuig bestuur" is ...`, `vlieënier`, [`bestuurder`, `matroos`, `bankier`], `Hy of sy vlieg.`),
    k(2, `Een woord vir "'n dier wat net plante eet" is ...`, `plantvreter`, [`vleisvreter`, `kleinvee`, `jagter`], `Plantvreter eet plante.`),
    k(2, `Een woord vir "'n dier wat net vleis eet" is ...`, `vleisvreter`, [`plantvreter`, `allesvreter`, `knaagdier`], `Vleisvreter eet vleis.`),
    k(2, `Een woord vir "'n klein stukkie papier wat jy op 'n brief plak" is ...`, `posseël`, [`aanplakbiljet`, `koevert`, `lêer`], `Dit betaal vir die pos.`),
    k(3, `Een woord vir "'n gebou waar jy oornag as jy op reis is" is ...`, `hotel`, [`hospitaal`, `kafee`, `skool`], `Reisigers slaap daar.`),
    k(3, `Een woord vir "iemand wat nie kan sien nie" is ...`, `blind`, [`doof`, `stom`, `kreupel`], `Blind kan nie sien nie.`),
    k(3, `Een woord vir "die tyd tussen sononder en sonop" is ...`, `nag`, [`dag`, `môre`, `middag`], `Dit is donker.`),
    k(3, `Een woord vir "'n boek met woorde en hul betekenisse" is ...`, `woordeboek`, [`dagboek`, `leesboek`, `kookboek met resepte`], `Jy soek woorde daarin op.`),
    k(3, `Een woord vir "iemand wat langs jou woon" is ...`, `buurman`, [`verwant`, `kennis`, `gas`], `Buurman bly langsaan.`),
    k(4, `Hoekom is "buurman of buurvrou" 'n goeie woord vir die omskrywing?`, `Dit vervang die lang omskrywing presies.`, [`Dit is langer as die lang omskrywing is.`, `Dit is 'n tussenwerpsel wat 'n uitroep wys.`, `Dit is 'n telwoord wat 'n getal noem.`], `Een woord is korter en duideliker.`),
    k(4, `Watter omskrywing pas by "kudde"?`, `'n Groep skape of beeste`, [`'n Groep visse in die see`, `'n Groep bye in 'n byekorf`, `'n Groep leeus in die veld`], `Skape is 'n kudde.`),
    k(4, `Watter woord pas by "iemand wat vir geld kos maak vir mense in 'n restaurant"?`, `kok`, [`kelner`, `bakker`, `slagter`], `Die kok maak die kos; die kelner bring dit.`),
    k(4, `Watter omskrywing pas by "kloktoring"?`, `'n Toring met 'n groot horlosie`, [`'n Hotel met 'n groot kamer binne`, `'n Hospitaal vir seer diere`, `'n Skool vir kinders wat musiek maak`], `'n Kloktoring hou 'n klok.`),
    k(4, `Watter een is NIE 'n goeie een-woord-omskrywing nie?`, `Vyf jaar → een woord`, [`Biblioteek → boeke leen`, `Wewenaar → man wie se vrou dood is`, `Vlieënier → bestuurder van 'n vliegtuig`], `Nie alle frases het een woord nie.`),
    k(5, `Watter een is die een woord vir "'n persoon wat nuus skryf vir 'n koerant"?`, `joernalis`, [`bibliotekaris`, `skilder`, `verpleegkundige`], `Joernaliste skryf nuus.`),
    k(5, `Watter sin gebruik die een woord korrek? "My ma is 'n ___." (iemand wat siekes versorg)`, `verpleegkundige`, [`vlieënier van die dorp`, `bibliotekaris van skool`, `slagter van die dorp`], `Dit pas by die omskrywing.`),
    k(5, `Waarom help dit om 'n omskrywing met een woord te vervang?`, `Skryfwerk word korter en netjieser.`, [`Skryfwerk word altyd baie langer as vroeër.`, `Dit verander die betekenis van die sin heeltemal.`, `Dit is nie toegelaat in 'n skoolopstel nie.`], `Dit is presiese taal.`),
    k(5, `Een woord vir "'n man wat besig is om te trou" is ...`, `bruidegom`, [`bruid`, `skoonseun`, `huwelik`], `Bruidegom is die man op sy troudag.`),
    k(5, `Hoe toets jy of jou een woord goed is?`, `Vervang die omskrywing met jou woord en lees die sin weer.`, [`Tel hoeveel letters die woord het en kyk of dit lank genoeg is.`, `Kyk of die woord met 'n hoofletter begin of nie.`, `Vra net 'n vriend, want 'n vriend weet altyd beter.`], `Dit moet presies dieselfde beteken.`),
  ],
};

// ───────────────────────── Unit 19: woordeskat: landskap en weer ─────────────────────────

const LANDSKAP = `
<rect width="400" height="300" fill="#dff1ff"/>
<polygon points="0,200 60,90 120,200" fill="#8a9a7a" stroke="${S}" stroke-width="2"/>
<polygon points="90,200 190,60 290,200" fill="#a8b898" stroke="${S}" stroke-width="2"/>
<polygon points="260,200 330,100 400,200" fill="#8a9a7a" stroke="${S}" stroke-width="2"/>
<polygon points="190,60 175,85 205,85" fill="#fff" stroke="${S}" stroke-width="2"/>
<rect x="0" y="200" width="400" height="100" fill="#d9c89a" stroke="${S}" stroke-width="2"/>
<path d="M0 250q80 -20 160 0t160 0t80 0" fill="none" stroke="#6aaef5" stroke-width="12"/>
<path d="M0 250q80 -20 160 0t160 0t80 0" fill="none" stroke="#b9ddff" stroke-width="4"/>
<ellipse cx="320" cy="270" rx="40" ry="12" fill="#7bb3e0" stroke="${S}" stroke-width="2"/>
<g fill="#7a9a4a" stroke="${S}" stroke-width="2"><circle cx="40" cy="230" r="14"/><circle cx="85" cy="225" r="10"/></g>
<g fill="#fff" stroke="${S}" stroke-width="2"><ellipse cx="80" cy="40" rx="35" ry="16"/><ellipse cx="320" cy="50" rx="40" ry="18"/></g>`;

const U19: Unit = {
  id: 'afrikaans-woordeskat-landskap-weer',
  title: B(`Woordeskat: landskap, weer en seisoene`, `Vocabulary: landscape, weather and seasons`),
  blurb: B(`Berg, kloof, spruit, vlei en motreën: die regte woord vir die Suid-Afrikaanse natuur.`, `Mountain, gorge, stream, vlei and drizzle: the right word for South African nature.`),
  pic: 'mountain',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Vocabulary in context: weather and landscape' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Vocabulary extension' },
  ],
  pages: [
    pg(`Landskapwoorde`, `Suid-Afrika het baie soorte landskappe, en Afrikaans het woorde vir almal:
• berg: baie hoog; koppie of kop: 'n klein berg
• vallei: laagte tussen berge
• kloof: 'n diep, smal vallei met steil kante
• rivier: groot waterloop; spruit: klein waterloop
• vlakte: groot plat stuk grond
• vlei: nat grond met water en riete
• duin: berg sand
• veld: oop grasland of natuurlike plantegroei`, 'mountain', undefined,
      dg(LANDSKAP, [
        ['berg', 190, 120, `Berg`, `'n Baie hoë landvorm met 'n spits.`],
        ['kop', 60, 140, `Koppie`, `'n Lae, klein berg.`],
        ['vlakte', 200, 220, `Vlakte`, `Plat, oop grond, soos in die Karoo.`],
        ['spruit', 80, 245, `Spruit`, `'n Klein stroompie water.`],
        ['vlei', 320, 270, `Vlei`, `Nat grond waar water bly staan.`],
      ])),
    pg(`Weerwoorde`, `Weer het ook sy eie woordeskat:
• reën: water uit die wolke
• motreën: baie fyn, sagte reën
• gietreën of stortreën: baie harde reën
• donderstorm: reën, weerlig en donder
• hael: harde ysbolletjies
• mis: wolk naby die grond
• ryp: dun ysbedekking in koue winter
• wolkloos: sonder wolke
• bewolk: vol wolke
• windstil: sonder wind

Voorbeeld: "Dit is bewolk en daar kom 'n donderstorm op."`, 'cloud-with-rain'),
    pg(`Die vier seisoene`, `Suid-Afrika het vier seisoene:
• lente (September tot November): blomme en nuwe groei
• somer (Desember tot Februarie): warm en baie son
• herfs (Maart tot Mei): blare val en dit word koeler
• winter (Junie tot Augustus): koud, in die suide en berge dikwels reën of sneeu

In Kaapstad reën dit gewoonlik in die winter. In Johannesburg reën dit gewoonlik in die somer.`, 'sun'),
    pg(`Beskrywende taal`, `Skrywers kombineer landskap- en weerwoorde om 'n prent te skep:

"Die môre was wolkloos, maar die kloof was vol mis. In die vlei het die paddas gekwaak, en die rivier het suinig deur die vlakte geloop."

Jy kan so 'n plek nou voor jou sien en selfs ruik. Gebruik spesifieke woorde, nie net "mooi" of "groot" nie.`, 'framed-picture'),
  ],
  asks: [
    k(1, `Wat is 'n koppie?`, `'n Klein berg of heuwel`, [`'n Klein koppie vir tee`, `'n Diep gat in die grond`, `'n Nat vlei met riete`], `Koppie of kop is 'n klein berg.`),
    k(1, `Wat is 'n spruit?`, `'n Klein waterloop, kleiner as 'n rivier`, [`'n Baie groot rivier met baie water in`, `'n Hoë berg met sneeu op die kruin daarvan`, `'n Plat vlakte sonder enige water daarop nie`], `Spruit is kleiner as rivier.`),
    k(1, `Wat is 'n vlakte?`, `'n Groot stuk plat, oop grond`, [`'n Baie hoë berg met 'n spits kruin`, `'n Diep kloof met steil kante rondom`, `'n Nat vlei met riete en water daarin`], `Vlak is plat.`),
    k(1, `Wat is 'n vlei?`, `Nat grond met riete en water`, [`'n Droë duin van sand en wind`, `'n Hoë berg met sneeu bo-op`, `'n Groot dorp met baie huise`], `Vleie het baie water.`),
    k(2, `Wat is motreën?`, `Baie fyn, sagte reën`, [`Harde, swaar reën wat gietend val`, `Reën met groot, harde hael in`, `Sneeu wat in die winter val`], `Mot beteken fyn.`),
    k(2, `Wat is gietreën?`, `Baie harde reën`, [`Fyn nattigheid wat skaars val`, `Dik mis wat bo-oor die dal hang`, `'n Dun ryplaag op die gras`], `Dit giet.`),
    k(2, `Wat is hael?`, `Harde ysbolletjies wat uit die lug val`, [`Sagte sneeuvlokkies wat saggies daal`, `Baie fyn reën wat skaars voel`, `Dik mis wat naby die grond hang`], `Hael is ys.`),
    k(2, `Wat beteken "wolkloos"?`, `Daar is geen wolke nie`, [`Die lug is vol donker wolke`, `Daar is geen wind in die lug nie`, `Daar is geen son in die lug nie`], `-loos beteken sonder.`),
    k(2, `Wat beteken "windstil"?`, `Daar is geen wind nie`, [`Daar is baie harde wind`, `Daar is baie reën en nat gras`, `Daar is baie koue en ryp`], `Die wind is stil.`),
    k(2, `Watter seisoen volg ná somer?`, `Herfs`, [`Lente`, `Winter`, `Somer`], `Die volgorde: lente, somer, herfs, winter.`),
    k(3, `'n Kloof is ...`, `'n diep, smal vallei met steil kante`, [`'n plat, oop vlakte met gras en veld`, `'n groot nat gebied met riete en paddas`, `'n berg van sand wat die wind gevorm het`], `Kloof het steil kante.`),
    k(3, `'n Duin is ...`, `'n berg sand`, [`'n berg klip`, `'n klein spruit`, `'n diep gat`], `Duine vind jy by die see en in die woestyn.`),
    k(3, `Watter woord is die beste vir 'n dun laag ys op die grond in die winter?`, `ryp`, [`hael`, `mis`, `motreën`], `Ryp is ys op gras of glas.`),
    k(3, `Wanneer reën dit gewoonlik in Kaapstad?`, `In die winter`, [`In die somer`, `In die lente`, `Dit reën nooit`], `Die Wes-Kaap het winterreën.`),
    k(3, `Wanneer begin die lente in Suid-Afrika?`, `In September`, [`In Maart of April`, `In Junie of Julie`, `In Desember`], `Die lente is September tot November.`),
    k(4, `"Die rivier het deur die vlakte geloop." Watter woord is die landskapwoord vir 'n groot waterloop?`, `rivier`, [`vlakte`, `geloop`, `deur`], `Rivier is die waterloop.`),
    k(4, `Watter sin is die mees beskrywend?`, `Die kloof was vol mis en die vlei was stil.`, [`Dit was 'n mooi dag vir almal daar in die veld.`, `Die plek was baie groot en wyd om ons.`, `Ek het iets gesien daar in die veld by die dam.`], `Spesifieke woorde skep 'n beeld.`),
    k(4, `Watter weer pas by "bewolk en donker met weerlig"?`, `'n Donderstorm`, [`Windstil en wolkloos`, `Wolkloos en droog`, `Ryp en helder`], `Weerlig hoort by 'n donderstorm.`),
    k(4, `Watter woord is NIE 'n landskapwoord nie?`, `motreën`, [`koppie`, `vallei`, `vlakte`], `Motreën is weer.`),
    k(4, `Hoe verskil 'n rivier en 'n spruit?`, `'n Rivier is groter as 'n spruit.`, [`'n Spruit is groter as 'n rivier.`, `Albei is 'n nat vlakte met riete.`, `'n Rivier is 'n berg met 'n spits.`], `Spruit is klein.`),
    k(5, `Watter paar is albei weerwoorde?`, `mis en hael`, [`kloof en duin`, `berg en vlei`, `vlakte en spruit`], `Albei is weerverskynsels.`),
    k(5, `Jy lees: "Die Karoo-vlakte was droog en wolkloos." Wat sê dit van die dag?`, `Dit was droog en helder.`, [`Dit het die hele dag gestort.`, `Daar was baie dik mis oral.`, `Dit was baie koud en nat.`], `Wolkloos = geen wolke.`),
    k(5, `Hoekom is "motreën" 'n beter woord as "reën" in 'n storie oor 'n sagte, mistige oggend?`, `Dit sê presies watter soort reën dit is.`, [`Dit het meer letters as die woord reën.`, `Dit is 'n tussenwerpsel wat 'n uitroep wys.`, `Dit is 'n lidwoord wat voor naamwoorde staan.`], `Spesifieke woorde help die leser.`),
    k(5, `Waar sal jy waarskynlik 'n duin vind?`, `By die see of in 'n woestyn`, [`Op 'n berg se hoë en koue top`, `In 'n bos vol groot, ou bome`, `In 'n vlei met water en riete`], `Duine is van sand.`),
    k(5, `'n Skrywer wil 'n stil dag beskryf. Watter woorde pas die beste?`, `windstil, wolkloos en 'n spieëlgladde dam`, [`donderstorm, hael en stortreën en weerlig`, `sneeu, ryp, mis en baie koue lug`, `wind, stof, rumoer en stofstorms ook`], `Dit pas by stilte en helderheid.`),
  ],
};

// ───────────────────────── Unit 20: taalspeletjies ─────────────────────────

const SPEEL = `
<rect width="400" height="300" fill="#fff8e6"/>
<g stroke="${S}" stroke-width="2">
<rect x="30" y="40" width="48" height="48" rx="6" fill="#ffe7a3"/><rect x="86" y="40" width="48" height="48" rx="6" fill="#d9ecff"/><rect x="142" y="40" width="48" height="48" rx="6" fill="#dff5d4"/><rect x="198" y="40" width="48" height="48" rx="6" fill="#ffd9d9"/><rect x="254" y="40" width="48" height="48" rx="6" fill="#e9d9ff"/>
<rect x="30" y="140" width="48" height="48" rx="6" fill="#e9d9ff"/><rect x="86" y="140" width="48" height="48" rx="6" fill="#ffd9d9"/><rect x="142" y="140" width="48" height="48" rx="6" fill="#dff5d4"/><rect x="198" y="140" width="48" height="48" rx="6" fill="#d9ecff"/><rect x="254" y="140" width="48" height="48" rx="6" fill="#ffe7a3"/>
</g>
<g fill="none" stroke="${S}" stroke-width="3"><path d="M170 105q-110 20 -105 25M170 105q100 15 95 25"/></g>
<rect x="30" y="220" width="270" height="50" rx="10" fill="#fff" stroke="${S}" stroke-width="2"/>
<g stroke="#aaa" stroke-width="5" stroke-linecap="round"><path d="M45 240h230M45 256h160"/></g>`;

const U20: Unit = {
  id: 'afrikaans-taalspeletjies',
  title: B(`Taalspeletjies: palindrome, anagramme en tongbrekers`, `Language games: palindromes, anagrams and tongue twisters`),
  blurb: B(`Speel met woorde: omgekeerd, deurmekaar of vinnig-vinnig sê.`, `Play with words: backwards, jumbled or said fast.`),
  pic: 'puzzle-piece',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Language games' },
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Language games' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Language games' },
  ],
  pages: [
    pg(`Palindrome`, `'n Palindroom is 'n woord (of sin) wat van links na regs en van regs na links dieselfde lees.

• lepel
• kajak
• radar
• pop
• tot
• reder

"Lepel" agtertoe is "lepel". Probeer self: kyk of jou eie naam of die naam van jou dorp 'n palindroom is. Party name, soos "Anna", is.`, 'repeat-button', undefined,
      dg(SPEEL, [
        ['voor', 100, 64, `Vorentoe`, `Lees die woord van links na regs.`],
        ['agter', 100, 164, `Agtertoe`, `Lees die woord van regs na links: dit is dieselfde as dit 'n palindroom is.`],
        ['wys', 170, 105, `Spieël`, `Die woord lyk in die middel soos in 'n spieël.`],
        ['reel', 160, 245, `Reël`, `Toets elke woord letter vir letter van albei kante af.`],
      ])),
    pg(`Anagramme`, `'n Anagram is 'n woord waarvan die letters in 'n ander volgorde 'n nuwe woord vorm.

• kat → tak
• neus → seun
• pot → top
• ster → rest

Dit werk net as albei woorde regte woorde is.

Hoe soek jy 'n anagram? Skryf die letters los, skuif hulle rond en kyk watter woord ontstaan.`, 'puzzle-piece'),
    pg(`Tongbrekers`, `'n Tongbreker is 'n sin wat moeilik is om vinnig te sê, want die klanke lyk almal dieselfde:

• "Sewe skaapwagters skei sewe skape skoon."
• "Die dik, dun, dowwe dief draai dikwels doelloos."
• "Koos kook koek en kap kos."

Sê dit stadig en dan al hoe vinniger. Waar struikel jy? Gewoonlik by klanke wat baie na aan mekaar lê.`, 'speaking-head'),
    pg(`Raaisels en woordspeletjies`, `Raaisels maak jou dink:
• "Ek het 'n rug, maar nie 'n lyf nie. Ek het bladsye maar geen vel nie. Wat is ek?" – 'n Boek.

Woordspeletjies:
• woordketting: die laaste letter van een woord is die eerste van die volgende (hond → dak → kat → tafel)
• verborge woorde: "Die kat het sy kos gekry" (kat, kos)
• kruiswoordraaisel: elke leidraad het 'n woord wat pas by die vakkies

Taalspeletjies bou jou woordeskat en spelling op 'n lekker manier.`, 'puzzle-piece'),
  ],
  asks: [
    k(1, `Wat is 'n palindroom?`, `'n Woord wat voor- en agtertoe dieselfde lees`, [`'n Woord met drie lettergrepe in 'n sin vol`, `'n Woord wat met 'n ander woord rym daarop`, `'n Woord met 'n hoofletter aan die begin altyd`], `Dit is simmetries.`),
    k(1, `Watter woord is 'n palindroom?`, `kajak`, [`hondjie`, `perdjie`, `katjies`], `Kajak lees voor en agter dieselfde.`),
    k(1, `Watter woord is 'n palindroom?`, `lepel`, [`lemoen`, `vurkie`, `bordjie`], `Lepel agtertoe is lepel.`),
    k(1, `Wat is 'n anagram?`, `'n Woord met dieselfde letters in 'n ander volgorde`, [`'n Woord wat met 'n ander woord rym in 'n reël`, `'n Woord wat 'n geluid van 'n dier maak aan`, `'n Woord met twee verskillende betekenisse in sinne`], `Die letters word herrangskik.`),
    k(2, `Watter woord is 'n anagram van "kat"?`, `tak`, [`kit`, `kar`, `kap`], `Dieselfde letters.`),
    k(2, `Watter woord is 'n anagram van "neus"?`, `seun`, [`nuus`, `neut`, `neer`], `Dieselfde letters.`),
    k(2, `Watter woord is 'n anagram van "pot"?`, `top`, [`pop`, `tap`, `pit`], `Dieselfde letters.`),
    k(2, `Wat is 'n tongbreker?`, `'n Sin wat moeilik is om vinnig te sê`, [`'n Sin wat jy hardop in 'n liedjie sing`, `'n Sin sonder woorde, net met letters`, `'n Sin wat altyd met 'n rympie eindig`], `Dit laat jou tong struikel.`),
    k(2, `Waarom is tongbrekers moeilik?`, `Die klanke lyk almal baie dieselfde.`, [`Hulle is altyd baie lank en moeilik om te lees.`, `Hulle het geen betekenis nie en is net geraas.`, `Hulle het geen regte woorde nie, net klanke.`], `Soortgelyke klanke verwar.`),
    k(2, `In 'n woordketting begin elke woord met ...`, `die laaste letter van die vorige woord`, [`die eerste letter van die vorige woord`, `die letter A`, `'n hoofletter`], `hond → dak → kat.`),
    k(3, `Watter woord kan jy nie in 'n woordketting ná "hond" plaas nie?`, `tafel`, [`dakkie`, `dagboek`, `dam`], `Ná hond moet die woord met d begin.`),
    k(3, `Watter woord is 'n palindroom?`, `radar`, [`radio`, `rader`, `radius`], `Radar is dieselfde agtertoe.`),
    k(3, `Watter woord is NIE 'n palindroom nie?`, `kat`, [`pop`, `tot`, `kajak`], `Kat agtertoe is tak.`),
    k(3, `"Ek het 'n rug, maar nie 'n lyf nie. Ek het bladsye, maar geen vel nie." Wat is ek?`, `'n Boek`, [`'n Boom`, `'n Stoel`, `'n Hond`], `Boeke het 'n rug en bladsye.`),
    k(3, `Watter woord is 'n anagram van "ster"?`, `rest`, [`stel`, `sterk`, `stem`], `Dieselfde letters.`),
    k(4, `Hoekom is "pot" en "top" 'n goeie anagram-paar, maar "kat" en "kar" nie?`, `"Kat" en "kar" het nie dieselfde letters nie.`, [`"Kat" en "kar" is te kort om anagramme te wees.`, `"Kar" is glad nie 'n bekende woord nie.`, `"Pot" en "top" is net rymwoorde.`], `Anagramme gebruik presies dieselfde letters.`),
    k(4, `Verborge woord: "Die kat het sy kos gekry." Watter woord is 'n dier?`, `kat`, [`kos`, `sy`, `die`], `Kat is 'n dier.`),
    k(4, `Watter sin is 'n tongbreker?`, `Sewe skaapwagters skei sewe skape skoon.`, [`Ek loop vandag oor die lang pad skool toe.`, `Die son skyn vandag vir al die mense hier.`, `My ma bak koek en my pa maak tee.`], `Baie sk-klanke naby mekaar.`),
    k(4, `Hoe toets jy of 'n woord 'n palindroom is?`, `Lees dit van regs na links en kyk of dit dieselfde is.`, [`Tel die lettergrepe en kyk of daar twee of meer is.`, `Kyk of die woord met die letter A begin en ook eindig.`, `Soek die woord in die woordeboek op, dan weet jy dit.`], `Omkeer en vergelyk.`),
    k(4, `Hoeveel letters het "kajak" en is dit 'n palindroom?`, `Vyf; ja`, [`Vier; ja`, `Vyf; nee`, `Ses; nee`], `K-a-j-a-k is dieselfde agtertoe.`),
    k(5, `Watter een is 'n palindroom-sin as jy die spasies ignoreer?`, `Anna`, [`Annie`, `Hanna`, `Marie`], `Anna lees agtertoe dieselfde.`),
    k(5, `Watter kombinasie is 'n goeie anagram: "baard" en ...?`, `braad`, [`bakker`, `baie`, `baai`], `Albei is regte woorde met dieselfde letters.`),
    k(5, `Waarom is taalspeletjies goed vir jou skryfwerk?`, `Hulle leer jou meer woorde en spelling op 'n lekker manier.`, [`Hulle vervang spelling heeltemal en maak toetse onnodig.`, `Hulle maak woorde korter en moeilik om te onthou nie.`, `Hulle is nie belangrik nie, want dit is net speletjies hier.`], `Speel bou vaardigheid.`),
    k(5, `Jy maak 'n eie tongbreker. Watter reël help die meeste?`, `Gebruik baie woorde met dieselfde beginklank.`, [`Gebruik net baie lang woorde sonder 'n patroon.`, `Gebruik net getalle en geen werkwoorde nie.`, `Gebruik nooit twee woorde met dieselfde letter.`], `Dieselfde begin klank maak dit moeilik.`),
  ],
};

// ───────────────────────── Unit 21: kort gedigte en digvorme ─────────────────────────

const DIGVORM = `
<rect width="400" height="300" fill="#f8f0ff"/>
<g stroke="${S}" stroke-width="2">
<rect x="20" y="20" width="110" height="130" rx="8" fill="#fff"/><rect x="145" y="20" width="110" height="130" rx="8" fill="#fff"/><rect x="270" y="20" width="110" height="130" rx="8" fill="#fff"/>
</g>
<g stroke="#bbb" stroke-width="5" stroke-linecap="round"><path d="M34 45h80M34 65h60M34 85h80M34 105h55M159 50h50M159 80h90M159 110h50M284 40h80M284 60h70M284 80h84M284 100h50M284 120h75"/></g>
<g fill="#ffd27a" stroke="${S}" stroke-width="2"><rect x="30" y="170" width="24" height="24" rx="4"/><rect x="60" y="170" width="24" height="24" rx="4"/><rect x="90" y="170" width="24" height="24" rx="4"/><rect x="170" y="170" width="24" height="24" rx="4"/><rect x="200" y="170" width="24" height="24" rx="4"/><rect x="230" y="170" width="24" height="24" rx="4"/></g>`;

const U21: Unit = {
  id: 'afrikaans-gedigvorme-skryf',
  title: B(`Kort gedigte skryf: rympie, akrostigon en haikoe`, `Writing short poems: rhyme, acrostic and haiku`),
  blurb: B(`Ken die vorm en bou jou eie gedig: rym, letters of lettergrepe.`, `Know the form and build your own poem: rhyme, letters or syllables.`),
  pic: 'musical-note',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Writing short poems and songs' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Short poems (rhyme, rhythm, assonance)' },
    { grade: 6, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Poems' },
  ],
  pages: [
    pg(`Die rympie en die liedjie`, `'n Rympie is 'n kort gedig met rym en 'n duidelike ritme. Die rym kan wees:
• AABB (reël 1 en 2 rym, reël 3 en 4 rym)
• ABAB (reël 1 en 3 rym, reël 2 en 4 rym)

Voorbeeld AABB: "Die kat sit op die mat, / die hond is baie fat. / Die hen sit in die son, / die kuikens speel en hol." Die woorde aan die einde van die reëls (mat/fat) moet regtig rym.

'n Liedjie het dikwels 'n vers (wat verander) en 'n refrein (wat herhaal).`, 'musical-note'),
    pg(`Die akrostigon`, `'n Akrostigon is 'n gedig waarvan die eerste letters van die reëls 'n woord spel.

S – Sonskyn op die gras
O – Ons swem in die dam
M – Mielies groei hoog
E – Eindelik vakansie
R – Roosterkoek en lag

Die woord SOMER staan regop aan die linkerkant. Elke reël moet met die regte letter begin en iets sê oor die onderwerp.`, 'sun'),
    pg(`Die haikoe`, `'n Haikoe is 'n kort gedig van drie reëls wat uit die Japannese tradisie kom. Dit het 'n vaste lettergreeptelling: 5, 7, 5.

Die son sak stil weg (5)
agter die berg en die bos. (7)
Net die nag bly oor. (5)

Tel die lettergrepe met jou hande: Die (1) son (2) sak (3) stil (4) weg (5). Dit beskryf gewoonlik 'n kort oomblik in die natuur, sonder rym.`, 'cherry-blossom', undefined,
      dg(DIGVORM, [
        ['r1', 75, 85, `Rympie`, `Reëls wat aan die einde rym.`],
        ['r2', 200, 80, `Akrostigon`, `Die eerste letters van die reëls vorm 'n woord.`],
        ['r3', 325, 80, `Haikoe`, `Drie reëls met 5, 7 en 5 lettergrepe.`],
        ['lg', 140, 182, `Lettergrepe`, `Tel die lettergrepe van elke reël: die blokkies wys dit.`],
      ])),
    pg(`Vrye vers`, `Vrye vers is 'n gedig sonder rym en sonder vaste lettergreeptelling. Die digter kies self waar die reël breek.

Dit klink vry, maar dit is nie lukraak nie: elke woord en elke reëlbreking is bedoel om 'n gevoel of beeld te skep.

Wanneer jy 'n eie gedig skryf: kies eers jou onderwerp, skryf kernwoorde neer, kies die vorm (rympie, akrostigon, haikoe of vrye vers) en lees dit dan hardop vir die klank.`, 'writing-hand'),
  ],
  asks: [
    k(1, `Hoeveel reëls het 'n haikoe?`, `Drie`, [`Twee`, `Vier`, `Vyf`], `Dit het drie reëls.`),
    k(1, `Wat is die lettergreeptelling van 'n haikoe?`, `5, 7, 5`, [`7, 5, 7`, `4, 4, 4`, `3, 5, 3`], `Vyf, sewe, vyf.`),
    k(1, `Wat is 'n akrostigon?`, `'n Gedig waarvan die eerste letters 'n woord spel`, [`'n Gedig sonder woorde, net met prente en kleure daarin`, `'n Gedig oor die see en die strand in Kaapstad self`, `'n Gedig met net een reël en een rymwoord daaraan`], `Die letters vorm 'n woord.`),
    k(1, `Wat is rym?`, `Woorde wat dieselfde klink aan die einde`, [`Woorde wat dieselfde betekenis het in 'n sin`, `Woorde wat met 'n hoofletter begin in 'n gedig`, `Woorde wat 'n dier of 'n plant noem daar`], `Soos kat en mat.`),
    k(2, `Watter twee woorde rym?`, `kat en mat`, [`kat en hond`, `mat en tafel`, `perd en koei`], `Albei eindig op -at.`),
    k(2, `Hoeveel lettergrepe het "die son sak stil weg"?`, `Vyf`, [`Vier`, `Ses`, `Sewe`], `Die-son-sak-stil-weg.`),
    k(2, `Watter woord spel die akrostigon in die voorbeeld?`, `SOMER`, [`WINTER`, `HERFS`, `LENTE`], `S-O-M-E-R.`),
    k(2, `Wat is 'n refrein?`, `Die deel van 'n liedjie wat herhaal word`, [`Die eerste woord van 'n liedjie in elke vers`, `Die naam van die sanger wat die liedjie sing`, `Die einde van 'n gedig of van 'n liedjie`], `Dit kom elke keer terug.`),
    k(2, `Wat is 'n vers in 'n liedjie?`, `Die deel wat verander`, [`Die deel wat herhaal word`, `Die titel van die liedjie`, `Die laaste woord daarvan`], `Verse vertel die storie.`),
    k(2, `Hoe tel jy lettergrepe?`, `Klap by elke klank van die woord`, [`Tel elke letter van die woord een vir een`, `Tel net die klinkers wat in die woord staan`, `Tel die woorde van die hele reël saam`], `Een klap per lettergreep.`),
    k(3, `Watter rymskema het "kat/mat/hond/fond" (reël 1 en 2 rym, reël 3 en 4 rym)?`, `AABB`, [`ABAB`, `ABBA`, `Geen rym`], `Twee paartjies.`),
    k(3, `Watter reël het 7 lettergrepe?`, `Agter die berg en die bos`, [`Die son sak stil weg in die weste`, `Net die nag bly oor vir die slaap`, `Ek loop met 'n hoed in die son`], `Ag-ter die berg en die bos = 7.`),
    k(3, `Wat is vrye vers?`, `'n Gedig sonder rym en sonder vaste lettergrepe`, [`'n Gedig met 'n vaste rym en vaste lettergrepe in elke reël`, `'n Gedig wat 'n liedjie met 'n refrein is vir 'n koor`, `'n Gedig van presies drie reëls met 5-7-5 lettergrepe`], `Die digter kies die vorm.`),
    k(3, `Watter reël kan jy by 'n akrostigon op SOMER begin met R?`, `Roosterkoek en lag`, [`Sonskyn op die gras`, `Ons swem in die dam`, `Mielies groei hoog`], `Die vyfde reël begin met R.`),
    k(3, `Watter vorm het geen rym nie en gebruik 5-7-5?`, `Haikoe`, [`Rympie`, `Liedjie`, `Akrostigon`], `Haikoes het lettergrepe, nie rym nie.`),
    k(4, `Tel die lettergrepe: "Net die nag bly oor".`, `Vyf`, [`Vier`, `Ses`, `Sewe`], `Net-die-nag-bly-oor.`),
    k(4, `Wat sê die haikoe "Die son sak stil weg ... Net die nag bly oor" vir ons?`, `Dat die dag eindig en die nag oorneem`, [`Dat dit lente is en die blomme oopgaan`, `Dat die son bly skyn en nooit sak nie`, `Dat die berg sak en weer groter word`], `Dit beskryf 'n sonsondergang.`),
    k(4, `Skryf 'n akrostigon vir KAT: watter reël pas by die eerste K?`, `Klein pootjies in die gras`, [`Amper tyd vir 'n slaap in die son`, `Tevrede op die warm mat in die huis`, `Hond en kat is saam vriende hier`], `Die reël moet met K begin.`),
    k(4, `Hoekom is "stil" in die haikoe 'n goeie woord?`, `Dit skep 'n kalm, rustige gevoel.`, [`Dit is 'n telwoord wat 'n getal noem.`, `Dit is 'n voegwoord wat sinne verbind.`, `Dit is 'n hoofletter wat aan die begin staan.`], `Woordkeuse maak sfeer.`),
    k(4, `Watter een is NIE deel van 'n liedjie nie?`, `Die belangrikste feite en bronnelys`, [`'n Vers wat die storie vertel`, `'n Refrein wat steeds herhaal`, `'n Ritme wat die maat hou`], `Bronne hoort by verslae, nie liedjies nie.`),
    k(5, `Kies die beste einde vir die rympie: "Die kat sit op die mat, ..."`, `die hond is baie fat.`, [`die hond loop in die pad.`, `die koei gee melk.`, `die perd is groot.`], `Mat en fat rym.`),
    k(5, `Jy wil 'n gedig oor reën skryf, maar sonder rym. Watter vorm pas?`, `Haikoe of vrye vers`, [`Rympie met AABB`, `Refrein van 'n liedjie`, `Net 'n lys`], `Haikoes en vrye vers het geen vaste rym nodig nie.`),
    k(5, `Waarom help dit om jou gedig hardop te lees?`, `Jy hoor die ritme en die klank en kan verbeter.`, [`Dit maak die gedig langer en moeiliker om te lees.`, `Dit verander die vorm van die gedig heeltemal.`, `Dit vervang die rym wat daar moet wees.`], `Gedigte is vir die oor.`),
    k(5, `'n Haikoe het 6 lettergrepe in die eerste reël. Wat moet jy doen?`, `Een lettergreep weglaat sodat dit vyf is.`, [`Een reël weglaat sodat daar twee reëls is.`, `Die haikoe net so laat staan met ses.`, `Die laaste reël verander na 'n nuwe een.`], `Die eerste reël moet vyf wees.`),
    k(5, `Wat is die verskil tussen 'n rympie en 'n haikoe?`, `Die rympie rym; die haikoe het 'n vaste lettergreeptelling.`, [`Hulle is presies dieselfde soort gedig met net verskillende name.`, `Die haikoe is langer as die rympie en het meer reëls.`, `Die rympie het geen reëls en ook geen woorde nie.`], `Die vorme verskil.`),
  ],
};

export const UNITS_AFRIKAANS33: Unit[] = [U17, U18, U19, U20, U21];
