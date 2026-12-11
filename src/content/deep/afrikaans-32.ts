// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 4-6): coverage units, part 3 (Taalstrukture en woordeskat):
// tussenwerpsels en abstrakte naamwoorde, woordsoorte in konteks, basisvorme en woordeboek, woordeskat: diere, beroepe.
// Language course: lessons and questions are in Afrikaans ONLY (the same text sits in the `af` and `en` fields).
import { B, dg, k, pg } from './afrikaans-helpers';
import type { Unit } from './kit';

const S = '#333';

// ───────────────────────── Unit 12: tussenwerpsels en abstrakte naamwoorde ─────────────────────────

const KONKREET = `
<rect width="400" height="300" fill="#f5f5ff"/>
<rect x="10" y="10" width="185" height="280" rx="10" fill="#fff3d6" stroke="${S}" stroke-width="2"/>
<rect x="205" y="10" width="185" height="280" rx="10" fill="#e6f4ff" stroke="${S}" stroke-width="2"/>
<rect x="60" y="150" width="80" height="14" rx="4" fill="#b98a5a" stroke="${S}" stroke-width="2"/><rect x="68" y="164" width="10" height="45" fill="#a8764a" stroke="${S}" stroke-width="2"/><rect x="122" y="164" width="10" height="45" fill="#a8764a" stroke="${S}" stroke-width="2"/>
<circle cx="100" cy="85" r="30" fill="#f4cf9e" stroke="${S}" stroke-width="2"/><circle cx="90" cy="80" r="3" fill="#333"/><circle cx="110" cy="80" r="3" fill="#333"/><path d="M88 96q12 8 24 0" fill="none" stroke="${S}" stroke-width="2"/>
<path d="M298 120c-30 -50 -85 -10 -50 30c20 24 50 40 50 40c0 0 30 -16 50 -40c35 -40 -20 -80 -50 -30z" fill="#ff9aa8" stroke="${S}" stroke-width="2"/>
<path d="M255 70q40 -50 85 0" fill="none" stroke="#7aa6e0" stroke-width="4" stroke-dasharray="6 6"/>
<circle cx="300" cy="245" r="24" fill="#e9d9ff" stroke="${S}" stroke-width="2" stroke-dasharray="5 5"/>`;

const U12: Unit = {
  id: 'afrikaans-tussenwerpsels-abstrakte-nw',
  title: B(`Tussenwerpsels en abstrakte naamwoorde`, `Interjections and abstract nouns`),
  blurb: B(`Sjoe! Eina! Hoera! En woorde soos liefde en vryheid wat jy nie kan aanraak nie.`, `Wow! Ouch! Hooray! And words like love and freedom that you cannot touch.`),
  pic: 'face-with-open-mouth',
  ages: ['9-11'],
  caps: [
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Interjections and abstract nouns' },
  ],
  pages: [
    pg(`Tussenwerpsels`, `'n Tussenwerpsel is 'n woord wat 'n skielike gevoel uitdruk. Dit is nie deel van die res van die sin nie en staan gewoonlik alleen, met 'n uitroepteken of komma.

• Eina! (pyn)   • Sjoe! (verbasing)   • Hoera! (blydskap)
• Sies! (afkeer)   • Ag! (jammerte of ergernis)   • Ja-nee! (instemming of verbasing)

Voorbeeld: "Sjoe, dit is 'n groot visvang!" "Eina, my vinger!"

Tussenwerpsels is een van die woordsoorte wat CAPS in Graad 6 noem.`, 'face-with-open-mouth'),
    pg(`Abstrakte en konkrete naamwoorde`, `'n Konkrete naamwoord noem iets wat jy kan sien, hoor, ruik, proe of aanraak: tafel, hond, melk, wind.

'n Abstrakte naamwoord noem iets wat jy nie kan aanraak nie, soos 'n gevoel, 'n eienskap of 'n idee: liefde, vrees, vryheid, vriendskap, blydskap, waarheid, hoop.

Toets: kan jy dit in 'n sak sit of op 'n foto wys? Dan is dit konkreet. As jy dit net kan voel of dink, is dit abstrak.`, 'speech-balloon', undefined,
      dg(KONKREET, [
        ['konk', 100, 85, `Konkreet`, `Jy kan 'n tafel en 'n kind aanraak en sien.`],
        ['tafel', 100, 156, `Tafel`, `'n Konkrete naamwoord: jy kan dit aanraak.`],
        ['abs', 298, 135, `Abstrak`, `Liefde kan jy voel, maar nie aanraak nie.`],
        ['dink', 298, 75, `Gedagtes`, `Hoop, vrees en vryheid bestaan net in ons gedagtes en harte.`],
        ['vorm', 300, 245, `Waar kom dit vandaan?`, `Baie abstrakte woorde word van ander woorde gemaak, bv. vriend, vriendskap.`],
      ])),
    pg(`Hoe word abstrakte naamwoorde gevorm?`, `Baie abstrakte naamwoorde ontstaan uit ander woorde met 'n agtervoegsel:
• -heid: mooi, mooiheid; waar, waarheid; vry, vryheid.
• -skap: vriend, vriendskap; moeder, moederskap.
• -te: lank, lengte; warm, warmte; diep, diepte.
• -ing: oefen, oefening; vergader, vergadering.

Let op die spelling: die woord kan effens verander (vry → vryheid; lank → lengte). Kyk altyd in 'n woordeboek as jy nie seker is nie.`, 'puzzle-piece'),
    pg(`Die wedloop`, `"Hoera!" het Thandi geskree toe sy oor die streep hardloop. "Dit was 'n wonderlike wedloop!" Haar vriendskap met Marlize het haar die hele jaar gehelp, want hulle het saam geoefen. Marlize was tweede en het geglimlag.

"Ag, ek wou so graag wen," het sy gesê. "Maar ek is trots op jou."

Mnr. Dlamini het twee medaljes uitgedeel. "Jou volharding het vrugte afgewerp," het hy vir Thandi gesê.

"Sjoe, dankie!" het sy geantwoord, met 'n warm blydskap in haar hart.`, 'trophy'),
  ],
  asks: [
    k(1, `Wat is 'n tussenwerpsel?`, `'n Woord wat 'n skielike gevoel uitdruk`, [`'n Woord wat 'n plek of rigting aandui in die sin`, `'n Woord wat 'n getal of rang noem`, `'n Woord wat twee sinne aan mekaar las`], `Dit is soos "Eina!" of "Sjoe!".`),
    k(1, `Watter woord is 'n tussenwerpsel?`, `Sies!`, [`Skool`, `Stadig`, `Sewe`], `Dit druk afkeer uit.`),
    k(1, `Wat is 'n abstrakte naamwoord?`, `'n Naam van iets wat jy nie kan aanraak nie`, [`'n Naam van iets wat jy kan sien, hoor en aanraak`, `'n Naam van 'n bekende persoon of plek`, `'n Naam wat altyd met 'n hoofletter begin`], `Soos liefde, vrees en vryheid.`),
    k(1, `Watter woord is konkreet?`, `tafel`, [`liefde`, `vryheid`, `hoop`], `Jy kan 'n tafel aanraak.`),
    k(2, `Watter tussenwerpsel pas die beste by pyn?`, `Eina!`, [`Hoera!`, `Sjoe!`, `Sies!`], `Eina is die woord vir pyn.`),
    k(2, `Watter tussenwerpsel pas die beste by blydskap oor 'n oorwinning?`, `Hoera!`, [`Ja-nee!`, `Eina, jammer!`, `Sies tog!`], `Hoera is vir blydskap.`),
    k(2, `Watter woord is abstrak?`, `vriendskap`, [`vriendelik`, `vriendskaplik`, `vriende`], `Vriendskap kan jy nie aanraak nie.`),
    k(2, `Hoe word die abstrakte woord van "mooi" gevorm?`, `mooiheid`, [`mooiskap`, `mooite`, `mooiing`], `-heid word agter byvoeglike naamwoorde gevoeg.`),
    k(2, `Watter woord is die abstrakte naamwoord uit "vriend"?`, `vriendskap`, [`vriendheid`, `vriendte`, `vriending`], `Die agtervoegsel is -skap.`),
    k(2, `Watter agtervoegsel maak van "lank" die woord "lengte"?`, `-te`, [`-heid`, `-skap`, `-ing`], `Die klinker verander ook.`),
    k(3, `"Sjoe, dit is 'n groot visvang!" Watter woord is die tussenwerpsel?`, `Sjoe`, [`groot`, `visvang`, `dit`], `Dit druk verbasing uit.`),
    k(3, `Watter sin bevat 'n abstrakte naamwoord?`, `Haar blydskap was groot.`, [`Die hond blaf baie hard.`, `Sy het 'n boek gelees.`, `Hy sit op 'n stoel hier.`], `Blydskap is 'n gevoel.`),
    k(3, `Watter sin het GEEN tussenwerpsel nie?`, `Die kinders speel buite.`, [`Hoera, ons het gewen!`, `Eina, dit het seergemaak!`, `Sies, dis vieslik!`], `Die ander sinne begin met 'n uitroep.`),
    k(3, `Kies die abstrakte naamwoord uit "Die hond het vryheid, 'n bak en 'n been."`, `vryheid`, [`hondjie`, `bakkie`, `beentjie`], `Dit is die enigste ding wat jy nie kan aanraak nie.`),
    k(3, `Watter woord is die abstrakte naamwoord uit "diep"?`, `diepte`, [`diepheid`, `diepskap`, `diepende`], `Die agtervoegsel is -te.`),
    k(4, `"Ag, ek wou so graag wen." Wat voel Marlize met die woord "Ag"?`, `Jammerte of teleurstelling`, [`Blydskap oor die oorwinning`, `Afkeer van die kos`, `Verbasing oor 'n geluid`], `Dit druk 'n sagte teleurstelling uit.`),
    k(4, `Watter twee abstrakte naamwoorde kom in die laaste paragraaf voor?`, `volharding en blydskap`, [`die wedloop en die streep`, `medaljes en harte`, `skool en onderwyser`], `Dit is gevoelens en eienskappe.`),
    k(4, `Hoekom is "volharding" 'n abstrakte naamwoord?`, `Dit is 'n eienskap wat jy nie kan aanraak nie.`, [`Dit is 'n voorwerp wat jy altyd kan sien, hoor en aanraak.`, `Dit is die naam van 'n bekende plek hier.`, `Dit is die naam van 'n dier op die plaas.`], `Dit beskryf hoe iemand optree.`),
    k(4, `Watter woord kan nie 'n tussenwerpsel wees nie?`, `skool`, [`Hoera`, `Ag nee`, `Eina!`], `Skool is 'n gewone naamwoord.`),
    k(4, `Wat is die verskil tussen "vriend" en "vriendskap"?`, `Vriend is konkreet; vriendskap is abstrak.`, [`Vriend is abstrak; vriendskap is konkreet.`, `Albei is konkreet.`, `Albei is tussenwerpsels.`], `Jy kan 'n vriend sien, nie vriendskap nie.`),
    k(5, `Watter sin gebruik die tussenwerpsel korrek?`, `"Hoera!" het sy geskree toe sy die toets geslaag het.`, [`Hoera dit is 'n hond wat daar loop en blaf hard.`, `Die hoera loop vinnig deur die hele groot saal toe.`, `Sy het die hoera oopgemaak toe sy by die nuwe huis aangekom het.`], `Dit druk 'n skielike gevoel uit, los van die sinsbou.`),
    k(5, `Maak 'n abstrakte naamwoord van "trots": watter een is reg?`, `trots → trotsheid`, [`trots → trotsigheid`, `trots → trotsskap`, `trots → trotsing`], `-heid pas by byvoeglike naamwoorde.`),
    k(5, `"Sy het 'n boek vol hoop gelees." Waarom is "hoop" abstrak en "boek" konkreet?`, `Jy kan 'n boek vashou, maar hoop is net 'n gevoel.`, [`Hoop het 'n hoofletter in die sin, maar boek het nie een nie.`, `Boek is 'n tussenwerpsel in die sin.`, `Albei woorde is abstrak, want hulle noem iets.`], `Konkreet kan jy waarneem.`),
    k(5, `Hoekom gebruik skrywers tussenwerpsels in dialoog?`, `Dit laat die gesprek lewendig en natuurlik klink.`, [`Dit maak die sin langer sonder om iets by te voeg.`, `Dit vervang die werkwoord.`, `Dit wys die tyd van die dag.`], `Mense praat so.`),
  ],
};

// ───────────────────────── Unit 13: woordsoorte in konteks ─────────────────────────

const SINSTROOK = `
<rect width="400" height="300" fill="#fffdf5"/>
<g stroke="${S}" stroke-width="2">
<rect x="10" y="110" width="52" height="40" rx="8" fill="#ffe7a3"/><rect x="68" y="110" width="52" height="40" rx="8" fill="#d9ecff"/><rect x="126" y="110" width="52" height="40" rx="8" fill="#dff5d4"/><rect x="184" y="110" width="52" height="40" rx="8" fill="#ffd9d9"/><rect x="242" y="110" width="52" height="40" rx="8" fill="#e9d9ff"/><rect x="300" y="110" width="52" height="40" rx="8" fill="#ffe0c2"/>
</g>
<g stroke="${S}" stroke-width="2" fill="none"><path d="M36 160v40M94 160v40M152 160v40M210 160v40M268 160v40M326 160v40"/></g>
<g fill="#fff" stroke="${S}" stroke-width="2"><circle cx="36" cy="214" r="12"/><circle cx="94" cy="214" r="12"/><circle cx="152" cy="214" r="12"/><circle cx="210" cy="214" r="12"/><circle cx="268" cy="214" r="12"/><circle cx="326" cy="214" r="12"/></g>`;

const U13: Unit = {
  id: 'afrikaans-woordsoorte-konteks',
  title: B(`Woordsoorte in konteks`, `Parts of speech in context`),
  blurb: B(`Dieselfde woord kan 'n ander werk doen: kyk na die sin om die woordsoort te bepaal.`, `The same word can do another job: look at the sentence to decide the part of speech.`),
  pic: 'puzzle-piece',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Parts of speech in context' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Parts of speech in context' },
  ],
  pages: [
    pg(`Die woordsoorte`, `Elke woord in 'n sin het 'n werk. Dié werk noem ons die woordsoort.

• selfstandige naamwoord: noem iets (hond, Anna, liefde)
• lidwoord: die of 'n
• byvoeglike naamwoord: beskryf 'n naamwoord (groot)
• voornaamwoord: vervang 'n naamwoord (hy, my, dit)
• werkwoord: sê wat gedoen word of is (loop, is)
• bywoord: sê hoe, waar of wanneer (vinnig, hier, gister)
• voorsetsel: wys verhouding (op, onder, langs)
• voegwoord: verbind (en, maar, omdat)
• telwoord: noem getal of rang (drie, derde)
• tussenwerpsel: uitroep (Sjoe!)`, 'puzzle-piece', undefined,
      dg(SINSTROOK, [
        ['w1', 36, 130, `Die`, `Lidwoord. Dit gaan voor 'n naamwoord.`],
        ['w2', 94, 130, `groot`, `Byvoeglike naamwoord. Dit beskryf die hond.`],
        ['w3', 152, 130, `hond`, `Selfstandige naamwoord. Dit noem 'n dier.`],
        ['w4', 210, 130, `blaf`, `Werkwoord. Dit sê wat die hond doen.`],
        ['w5', 268, 130, `hard`, `Bywoord. Dit sê hoe hy blaf.`],
        ['w6', 326, 130, `buite`, `Bywoord van plek: waar hy blaf.`],
      ])),
    pg(`Dieselfde woord, ander werk`, `Party woorde kan in verskillende sinne verskillende woordsoorte wees. Die konteks (die ander woorde in die sin) wys wat die woord doen.

• "Die kos is lekker." (kos = selfstandige naamwoord)
• "Dit kos R5." (kos = werkwoord)
• "Die klip is hard." (hard = byvoeglike naamwoord)
• "Hy werk hard." (hard = bywoord)
• "Sy loop vinnig." (vinnig = bywoord)
• "Die vinnige hond wen." (vinnige = byvoeglike naamwoord)

Vra altyd: Wat doen dié woord in dié sin?`, 'thinking-face'),
    pg(`Ontleed 'n klein teks`, `Lees en kyk na elke woord:

Gister het Pieter en sy suster na die mark gestap. Hulle het drie groot pampoene gekoop, maar die sak was swaar! Sjoe, wat 'n dag. Daarna het hulle vinnig huis toe geloop.

Voorbeelde: "Gister" is 'n bywoord van tyd. "en" is 'n voegwoord. "sy" is 'n besitlike voornaamwoord. "na" is 'n voorsetsel. "drie" is 'n telwoord. "groot" is 'n byvoeglike naamwoord. "Sjoe" is 'n tussenwerpsel.`, 'shopping-bags'),
  ],
  asks: [
    k(1, `Watter woordsoort is "hond" in "Die hond blaf"?`, `Selfstandige naamwoord`, [`Werkwoord en bywoord saam`, `Voegwoord van tyd`, `Tussenwerpsel of lidwoord`], `Hond noem 'n dier.`),
    k(1, `Watter woordsoort is "blaf"?`, `Werkwoord`, [`Selfstandige naamwoord`, `Lidwoord`, `Voorsetsel`], `Dit sê wat die hond doen.`),
    k(1, `Watter woordsoort is "die"?`, `Lidwoord`, [`Voorsetsel`, `Telwoord`, `Voornaamwoord`], `Die is die bepaalde lidwoord.`),
    k(1, `Watter woordsoort is "en"?`, `Voegwoord`, [`Bywoord`, `Voorsetsel`, `Werkwoord`], `Dit verbind woorde of sinne.`),
    k(2, `Watter woordsoort is "vinnig" in "Sy loop vinnig"?`, `Bywoord`, [`Byvoeglike naamwoord`, `Selfstandige naamwoord`, `Voegwoord`], `Dit sê hoe sy loop.`),
    k(2, `Watter woordsoort is "vinnige" in "Die vinnige hond wen"?`, `Byvoeglike naamwoord`, [`Selfstandige naamwoord`, `Bywoord van wyse`, `Voegwoord van rede`], `Dit beskryf die hond.`),
    k(2, `Watter woordsoort is "hy" in "Hy is moeg"?`, `Voornaamwoord`, [`Telwoord`, `Voegwoord`, `Tussenwerpsel`], `Dit vervang 'n naam of naamwoord.`),
    k(2, `Watter woordsoort is "op" in "Die boek lê op die tafel"?`, `Voorsetsel`, [`Voegwoord van rede`, `Bywoord van plek`, `Lidwoord (bepaald)`], `Dit wys waar die boek lê.`),
    k(2, `Watter woordsoort is "drie" in "drie pampoene"?`, `Telwoord`, [`Byvoeglike naamwoord`, `Selfstandige naamwoord`, `Werkwoord`], `Dit noem 'n getal.`),
    k(2, `Watter woordsoort is "Sjoe" in "Sjoe, dit is warm!"?`, `Tussenwerpsel`, [`Voorsetsel van plek`, `Voegwoord van rede`, `Bywoord van wyse`], `Dit is 'n uitroep.`),
    k(3, `"Hy werk hard." Watter woordsoort is "hard"?`, `Bywoord`, [`Byvoeglike naamwoord`, `Selfstandige naamwoord`, `Voorsetsel`], `Dit sê hoe hy werk.`),
    k(3, `"Die klip is hard." Watter woordsoort is "hard"?`, `Byvoeglike naamwoord`, [`Bywoord van wyse`, `Voornaamwoord (besitlik)`, `Hulpwerkwoord van tyd`], `Dit beskryf die klip.`),
    k(3, `"Dit kos R5." Watter woordsoort is "kos"?`, `Werkwoord`, [`Selfstandige naamwoord`, `Byvoeglike naamwoord`, `Bywoord`], `Dit sê wat dit doen: dit kos geld.`),
    k(3, `"Die kos is lekker." Watter woordsoort is "kos"?`, `Selfstandige naamwoord`, [`Werkwoord (hoofwerkwoord)`, `Byvoeglike naamwoord`, `Bywoord van tyd`], `Dit noem iets wat ons eet.`),
    k(3, `Watter woordsoort is "gister" in "Gister het Pieter gestap"?`, `Bywoord van tyd`, [`Bywoord van plek`, `Voegwoord`, `Voorsetsel`], `Dit sê wanneer.`),
    k(4, `Watter woord is die bywoord in "Sy het stadig huis toe geloop"?`, `stadig`, [`Sy`, `huis`, `geloop`], `Dit sê hoe sy geloop het.`),
    k(4, `Watter woorde is albei werkwoorde in "Ons wil sing en dans"?`, `wil en sing`, [`Ons en wil`, `sing en en`, `dans en ons`], `Wil is 'n hulpwerkwoord; sing en dans is hoofwerkwoorde.`),
    k(4, `Watter woordsoort is "my" in "my boek"?`, `Voornaamwoord (besitlik)`, [`Voorsetsel van plek`, `Lidwoord (onbepaald)`, `Byvoeglike naamwoord (trap)`], `Dit toon wie se boek dit is.`),
    k(4, `In "Hy het gehardloop, maar hy was te laat" is "maar" ...`, `'n voegwoord`, [`'n voorsetsel`, `'n bywoord`, `'n telwoord`], `Dit verbind twee sinne.`),
    k(4, `Hoeveel byvoeglike naamwoorde is daar in "Die klein, bruin hond"?`, `Twee`, [`Een`, `Drie`, `Geen`], `Klein en bruin beskryf die hond.`),
    k(5, `Watter sin het die bywoord "buite"?`, `Die kinders speel buite.`, [`Die buite is baie mooi vandag.`, `Die buitedeur van die huis is oop.`, `Hy dra 'n warm buitejas vandag.`], `Dit sê waar hulle speel.`),
    k(5, `Watter paar sinne gebruik "lekker" as bywoord en as byvoeglike naamwoord?`, `Sy sing lekker. Dit is 'n lekker koek.`, [`Dit is lekker. Sy is baie lekker met die lekkers.`, `Sy sing lekker. Hy dans lekker saam met haar.`, `Lekker koek. Lekker kind. Lekker dag vandag.`], `In sing lekker beskryf lekker die werkwoord; in lekker koek die naamwoord.`),
    k(5, `"Hulle het twee vinnige honde gekoop." Watter woorde is NIE byvoeglik nie?`, `Hulle en gekoop`, [`twee en vinnige`, `vinnige en honde`, `het en honde`], `Hulle is 'n voornaamwoord en gekoop 'n werkwoord.`),
    k(5, `Waarom moet jy na die hele sin kyk om die woordsoort te bepaal?`, `Dieselfde woord kan in verskillende sinne verskillende werk doen.`, [`Elke woord het in elke sin net een bepaalde woordsoort.`, `Die laaste woord van die sin bepaal die woordsoort.`, `Die lengte van die woord bepaal die woordsoort.`], `Konteks is die sleutel.`),
  ],
};

// ───────────────────────── Unit 14: basisvorme en die woordeboek ─────────────────────────

const BASIS = `
<rect width="400" height="300" fill="#f7fff2"/>
<g stroke="${S}" stroke-width="2">
<rect x="20" y="30" width="100" height="40" rx="8" fill="#ffd9d9"/><rect x="280" y="30" width="100" height="40" rx="8" fill="#dff5d4"/>
<rect x="20" y="130" width="100" height="40" rx="8" fill="#ffd9d9"/><rect x="280" y="130" width="100" height="40" rx="8" fill="#dff5d4"/>
<rect x="20" y="230" width="100" height="40" rx="8" fill="#ffd9d9"/><rect x="280" y="230" width="100" height="40" rx="8" fill="#dff5d4"/>
</g>
<g stroke="${S}" stroke-width="3" fill="${S}"><path d="M125 50h140"/><polygon points="275,50 258,42 258,58"/><path d="M125 150h140"/><polygon points="275,150 258,142 258,158"/><path d="M125 250h140"/><polygon points="275,250 258,242 258,258"/></g>`;

const U14: Unit = {
  id: 'afrikaans-basisvorme-woordeboek',
  title: B(`Basisvorme en die woordeboek`, `Base forms and the dictionary`),
  blurb: B(`Hoe soek jy "kinders", "gespeel" of "groter" in 'n woordeboek?`, `How do you look up "kinders", "gespeel" or "groter" in a dictionary?`),
  pic: 'closed-book',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Base forms' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Base forms and dictionary use' },
  ],
  pages: [
    pg(`Wat is 'n basisvorm?`, `Die basisvorm is die woord soos dit in 'n woordeboek staan: die eenvoudigste vorm sonder uitgange of voorvoegsels. Dit is die vorm waaronder jy dit opsoek.

• meervoud → enkelvoud: kinders → kind; boeke → boek
• verkleinwoord → naamwoord: katjie → kat
• verlede deelwoord → werkwoord: gespeel → speel; geëet → eet
• trappe van vergelyking → stellende trap: groter → groot; mooiste → mooi

As jy die basisvorm ken, kan jy enige woord opsoek.`, 'closed-book', undefined,
      dg(BASIS, [
        ['a1', 70, 50, `kinders`, `'n Meervoud. Die basisvorm is die enkelvoud.`],
        ['b1', 330, 50, `kind`, `Die basisvorm waaronder jy dit opsoek.`],
        ['a2', 70, 150, `gespeel`, `'n Verlede deelwoord met ge-.`],
        ['b2', 330, 150, `speel`, `Die werkwoord se basisvorm.`],
        ['a3', 70, 250, `groter`, `'n Vergrotende trap.`],
        ['b3', 330, 250, `groot`, `Die stellende trap is die basisvorm.`],
      ])),
    pg(`'n Woordeboekinskrywing`, `'n Inskrywing in 'n woordeboek het gewoonlik:
• die kopwoord (die basisvorm, vet gedruk);
• die woordsoort, dikwels as 'n afkorting (s.nw. = selfstandige naamwoord; b.nw. = byvoeglike naamwoord; ww. = werkwoord; bw. = bywoord);
• die betekenis;
• 'n voorbeeldsin;
• soms die meervoud of die verlede tyd.

Voorbeeld: leen (ww.): iets vir 'n rukkie van iemand kry. "Mag ek jou potlood leen?"

Verskillende woordeboeke gebruik effens verskillende afkortings; kyk na die lys voorin.`, 'bookmark'),
    pg(`Leidwoorde en alfabetiese volgorde`, `Bo-aan elke bladsy in 'n woordeboek staan leidwoorde: die eerste en laaste woord op die bladsy. As die woord wat jy soek tussen hulle val, is dit op dié bladsy.

Woorde staan in alfabetiese volgorde: kyk na die eerste letter, dan die tweede, dan die derde. "bakker" kom voor "bal", want a is voor a en k is voor l.

Soek altyd die basisvorm! Jy kan "gespeel" nie onder g kry nie, maar "speel" onder s.`, 'magnifying-glass-tilted-left'),
    pg(`Voorbeeld: waar is die woord?`, `Voorbeeld: 'n bladsy se leidwoorde is "skaap" en "skool".

Is "skaars" op dié bladsy? Ja, skaars kom tussen skaap en skool, want sk-a-a-r-s volg op sk-a-a-p.

Is "skraal"? Nee, "skraal" kom ná "skool", want sk-r kom ná sk-o.

Reël: vergelyk letter vir letter van links na regs.`, 'books'),
  ],
  asks: [
    k(1, `Wat is die basisvorm van "kinders"?`, `kind`, [`kinde`, `kinders`, `kindjie`], `Die enkelvoud is die basisvorm.`),
    k(1, `Wat is die basisvorm van "gespeel"?`, `speel`, [`gespeel`, `spel`, `ge-speel`], `Die ge- word weggelaat.`),
    k(1, `Wat is die basisvorm van "groter"?`, `groot`, [`grote`, `grootste`, `grot`], `Dit is die stellende trap.`),
    k(1, `Waar kyk jy op 'n woordeboekbladsy om te sien of jou woord daar is?`, `By die leidwoorde bo-aan`, [`By die bladsynommer onder`, `By die laaste sin`, `By die prent`], `Dit wys die eerste en laaste woord.`),
    k(2, `Wat is die basisvorm van "boeke"?`, `boek`, [`boe`, `boeke`, `book`], `Dit is die enkelvoud.`),
    k(2, `Wat is die basisvorm van "katjie"?`, `kat`, [`katjie`, `kate`, `kattie`], `Die verkleining word weggelaat.`),
    k(2, `Wat is die basisvorm van "geëet"?`, `eet`, [`geëet`, `et`, `eten`], `Neem die ge- weg.`),
    k(2, `Wat is die basisvorm van "mooiste"?`, `mooi`, [`mooier`, `mooiste`, `moo`], `Dit is die stellende trap.`),
    k(2, `Waarvoor staan "ww." in 'n woordeboek?`, `werkwoord`, [`woord`, `waardeloos`, `wederwoord`], `Dit is die afkorting vir werkwoord.`),
    k(2, `Waarvoor staan "s.nw." in 'n woordeboek?`, `selfstandige naamwoord`, [`soortnaam of skoolnaam`, `sinsnaamwoord en lidwoord`, `skakelnaamwoord van tyd`], `Dit is die afkorting vir selfstandige naamwoord.`),
    k(3, `Wat is die kopwoord?`, `Die woord wat die inskrywing begin, in sy basisvorm`, [`Die laaste woord van die inskrywing in 'n woordeboek`, `Die titel van die woordeboek op sy voorblad`, `Die naam van die skrywer van die woordeboek self`], `Dit staan vet gedruk.`),
    k(3, `Jy soek "gelees" in 'n woordeboek. Onder watter woord kyk jy?`, `lees`, [`gelees`, `leës`, `gelee`], `Soek die basisvorm.`),
    k(3, `Die leidwoorde is "kat" en "kers". Is "kers" op dié bladsy?`, `Ja, dit is die laaste leidwoord.`, [`Nee, dit kom na die bladsy.`, `Nee, dit begin met 'n ander letter.`, `Dit hang van die uitgewer af.`], `Leidwoorde is op die bladsy.`),
    k(3, `Watter woord kom EERSTE in 'n woordeboek: "bal", "bakker", "baas" of "baie"?`, `baas`, [`bal`, `bakker`, `baie`], `baa- kom voor bai-, bak-, bal-.`),
    k(3, `Watter inligting verduidelik wat die woord beteken?`, `Die betekenis`, [`Die leidwoord`, `Die bladsynommer`, `Die drukker`], `Dit staan by elke inskrywing.`),
    k(4, `Die leidwoorde is "skaap" en "skool". Watter woord is op dié bladsy?`, `skaars`, [`skraal`, `skemer`, `skurf`], `Alfabeties tussen skaap en skool.`),
    k(4, `Hoekom moet jy "gelees" onder "lees" soek en nie onder "g" nie?`, `Woordeboeke gee die basisvorm, nie die deelwoord nie.`, [`Daar is geen enkele woorde onder die letter g nie.`, `Die ge- is eintlik 'n hoofletter wat nie tel nie.`, `Dit is 'n tussenwerpsel wat nie opgesoek kan word nie.`], `Die basisvorm is die kopwoord.`),
    k(4, `Wat is die basisvorm van "stoutste"?`, `stout`, [`stoutste`, `stou`, `stoute`], `Dit is die oortreffende trap van stout.`),
    k(4, `Watter een is NIE 'n basisvorm nie?`, `honde`, [`hond`, `loop`, `groot`], `Honde is 'n meervoud.`),
    k(4, `Watter woord kom die LAASTE in alfabetiese volgorde: "sin", "sit", "sip", "sir"?`, `sit`, [`sin`, `sip`, `sir`], `Vergelyk die derde letter: n, t, p, r. T is die laaste.`),
    k(5, `Jy lees die inskrywing: leen (ww.): iets vir 'n rukkie kry. Watter sin gebruik dit korrek?`, `Mag ek jou potlood leen?`, [`Die leen is rooi.`, `Hy is baie leen.`, `Sy leen en dis nou hier.`], `Dit is 'n werkwoord.`),
    k(5, `Hoekom is die basisvorm van "boompie" nie "boompie" nie?`, `Dit is 'n verkleinwoord van "boom".`, [`Dit is 'n tussenwerpsel wat 'n uitroep wys.`, `Dit het in die sin 'n hoofletter gekry.`, `Dit is die allerkorste vorm van die woord.`], `Die verkleining word afgehaal.`),
    k(5, `Watter reeks is in alfabetiese volgorde?`, `skaap, skaar, skat, skoen`, [`skaar, skaap, skat, skoen`, `skoen, skat, skaar, skaap`, `skat, skaap, skaar, skoen`], `Vergelyk letter vir letter: p voor r voor t.`),
    k(5, `Die leidwoorde is "tafel" en "tee". Op watter bladsy is "taxi"?`, `Op dié bladsy, want taxi val tussen tafel en tee.`, [`Voor dié bladsy, want taxi is te kort.`, `Ná dié bladsy, want taxi begin met x.`, `Nêrens, want dit is 'n leenwoord en staan nie in nie.`], `ta-x kom ná ta-f en voor te-.`),
  ],
};

// ───────────────────────── Unit 15: woordeskat: diere ─────────────────────────

const WONINGS = `
<rect width="400" height="300" fill="#dff1ff"/>
<rect x="0" y="225" width="400" height="75" fill="#bfe3a4" stroke="${S}" stroke-width="2"/>
<rect x="15" y="170" width="70" height="55" fill="#e0a85a" stroke="${S}" stroke-width="2"/><polygon points="8,170 50,135 92,170" fill="#c0392b" stroke="${S}" stroke-width="2"/><rect x="38" y="195" width="24" height="30" fill="#6b4a2a" stroke="${S}" stroke-width="2"/>
<rect x="115" y="100" width="12" height="125" fill="#8d5a3b" stroke="${S}" stroke-width="2"/><circle cx="121" cy="85" r="40" fill="#8cc97a" stroke="${S}" stroke-width="2"/><ellipse cx="121" cy="95" rx="16" ry="9" fill="#c9a06b" stroke="${S}" stroke-width="2"/>
<rect x="190" y="150" width="90" height="75" fill="#d97a5a" stroke="${S}" stroke-width="2"/><polygon points="182,150 235,110 288,150" fill="#8a3b2a" stroke="${S}" stroke-width="2"/><rect x="220" y="180" width="30" height="45" fill="#5a2b1a" stroke="${S}" stroke-width="2"/>
<g stroke="${S}" stroke-width="3"><path d="M300 225v-45M320 225v-45M340 225v-45M360 225v-45M380 225v-45M296 195h92M296 212h92" fill="none"/></g>
<rect x="320" y="60" width="40" height="55" rx="6" fill="#ffd34d" stroke="${S}" stroke-width="2"/><path d="M320 78h40M320 96h40" stroke="${S}" stroke-width="2"/><rect x="332" y="105" width="16" height="10" fill="#555"/>`;

const U15: Unit = {
  id: 'afrikaans-woordeskat-diere',
  title: B(`Woordeskat: diere, klanke en groepe`, `Vocabulary: animals, sounds and groups`),
  blurb: B(`Jongdiere, geluide, groepname en wonings: die regte woord vir elke dier.`, `Young animals, sounds, group names and homes: the right word for every animal.`),
  pic: 'paw-prints',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Vocabulary extension: collective nouns and young animals' },
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Vocabulary in context' },
  ],
  pages: [
    pg(`Jongdiere`, `Baie diere het 'n eie naam vir hul kleintjies:
• skaap → lam
• koei → kalf
• perd → vul
• hen → kuiken
• hond → hondjie of pup
• eend → eendjie

Ander diere se kleintjies kry dikwels die verkleinwoord: kat → katjie, bok → bokkie. Party woorde is heeltemal ander woorde as die ouer diere s'n (lam, kalf, vul). Dié moet jy leer.`, 'ewe'),
    pg(`Diere se klanke`, `Elke dier maak 'n eie geluid, en Afrikaans het die regte werkwoord vir elkeen:
• die hond blaf
• die kat mjoeg
• die koei loei
• die perd runnik
• die skaap blêr
• die bok mekker
• die haan kraai
• die eend kwaak
• die leeu brul
• die slang sis
• die vark knor

Gebruik die regte werkwoord: "Die koei blaf" is verkeerd en snaaks.`, 'speaker-high-volume'),
    pg(`Groepname`, `'n Versamelnaam noem 'n groep diere:
• 'n trop leeus (of olifante)
• 'n swerm bye
• 'n kudde skape of beeste
• 'n skool visse
• 'n span osse
• 'n bos blomme (nie diere nie, maar ook 'n versamelnaam)

Let op: ons sê nie "'n swerm leeus" nie. Die groepnaam pas by die dier.`, 'honeybee'),
    pg(`Wonings`, `Diere en mense bly op verskillende plekke:
• die hond bly in 'n hok
• die voël bly in 'n nes
• die perd bly in 'n stal
• die skaap slaap in 'n kraal
• die byeswerm bly in 'n byekorf
• die hoenders bly in 'n hoenderhok

Wanneer jy 'n teks skryf oor diere, gebruik die regte woorde. Dit maak jou skryfwerk kleurryker en korrek.`, 'house-with-garden', undefined,
      dg(WONINGS, [
        ['hok', 50, 195, `Stal of hok`, `Perde bly in 'n stal, honde in 'n hok.`],
        ['nes', 121, 95, `Nes`, `Voëls bou 'n nes in 'n boom.`],
        ['stal', 235, 190, `Stal`, `Hier bly die perde.`],
        ['kraal', 340, 205, `Kraal`, `Skape en bokke slaap in 'n kraal.`],
        ['byekorf', 340, 90, `Byekorf`, `Hier bly 'n swerm bye.`],
      ])),
  ],
  asks: [
    k(1, `Wat is 'n skaap se kleintjie?`, `lam`, [`kalf`, `vul`, `kuiken`], `Lam is die jong skaap.`),
    k(1, `Wat is 'n koei se kleintjie?`, `kalf`, [`lam`, `vul`, `kuiken`], `Kalf is die jong koei.`),
    k(1, `Wat is 'n perd se kleintjie?`, `vul`, [`lam`, `kalf`, `kuiken`], `Vul is die jong perd.`),
    k(1, `Wat is 'n hen se kleintjie?`, `kuiken`, [`hondjie`, `kalfie`, `lammetjie`], `Kuiken is die jong hen.`),
    k(2, `Watter geluid maak 'n hond?`, `Hy blaf.`, [`Hy mekker.`, `Hy brul.`, `Hy loei.`], `Honde blaf.`),
    k(2, `Watter geluid maak 'n koei?`, `Sy loei.`, [`Sy blêr.`, `Sy knor.`, `Sy kraai.`], `Koeie loei.`),
    k(2, `Wat doen 'n haan?`, `Hy kraai.`, [`Hy kwaak.`, `Hy sis.`, `Hy runnik.`], `Hane kraai.`),
    k(2, `Wat doen 'n skaap?`, `Dit blêr.`, [`Dit knor.`, `Dit brul.`, `Dit mjoeg.`], `Skape blêr.`),
    k(2, `Wat doen 'n slang?`, `Dit sis.`, [`Dit mekker.`, `Dit loei.`, `Dit kwaak.`], `Slange sis.`),
    k(2, `Waar bly 'n voël?`, `In 'n nes`, [`In 'n hok`, `In 'n kraal`, `In 'n stal`], `Voëls bou nes.`),
    k(3, `Watter groepnaam pas by bye?`, `'n swerm`, [`'n kudde`, `'n trop`, `'n skool`], `Bye vlieg in 'n swerm.`),
    k(3, `Watter groepnaam pas by skape?`, `'n kudde`, [`'n swerm`, `'n skool`, `'n trop`], `Skape is 'n kudde.`),
    k(3, `Watter groepnaam pas by visse?`, `'n skool`, [`'n swerm`, `'n kudde`, `'n span`], `Visse swem in 'n skool.`),
    k(3, `Watter groepnaam pas by leeus?`, `'n trop`, [`'n swerm`, `'n kudde`, `'n skool`], `'n Trop leeus.`),
    k(3, `Waar slaap skape in 'n kraal?`, `Op die plaas`, [`In die see by die strand`, `In 'n groot boom daar`, `In 'n huis in die stad`], `Skape slaap in 'n kraal.`),
    k(4, `Watter sin is korrek?`, `Die perd runnik in die stal.`, [`Die perd blaf in die stal daar.`, `Die perd kwaak in die stal daar.`, `Die perd loei in die stal daar.`], `Perde runnik.`),
    k(4, `Watter sin het die regte groepnaam?`, `'n Trop olifante het by die dam gedrink.`, [`'n Swerm olifante het by die dam gedrink.`, `'n Skool olifante het by die dam gedrink.`, `'n Span olifante het by die dam gedrink.`], `Olifante vorm 'n trop.`),
    k(4, `Wat is die woord vir 'n perd se kleintjie in "Die vul is by sy ma"?`, `vul`, [`stal`, `ma`, `sy`], `Vul is die jong perd.`),
    k(4, `Watter een is 'n verkleinwoord vir 'n jong hond?`, `hondjie`, [`kalf`, `vul`, `kuikentjie`], `-jie gee die verkleining.`),
    k(4, `Wat is die geluid van 'n eend?`, `Kwaak`, [`Mekker`, `Sis`, `Loei`], `Eende kwaak.`),
    k(5, `Waarom is "'n trop vis" 'n vreemde groepnaam?`, `Visse swem in 'n skool, nie in 'n trop nie.`, [`Vis is glad nie 'n dier wat 'n groepnaam kry nie.`, `Daar is geen groepname vir visse in Afrikaans nie.`, `Dit klink net te mooi en daarom is dit verkeerd.`], `Groepnaam en dier moet pas.`),
    k(5, `Jy skryf 'n storie. Watter werkwoord maak die sin die lewendigste: "Die leeu ___ in die nag"?`, `brul`, [`doen`, `is`, `maak`], `Brul is die spesifieke geluid van 'n leeu.`),
    k(5, `Waarom is "kat → katjie" nie 'n spesiale jongdiernaam soos "lam" nie?`, `Dit gebruik net die verkleinwoord-agtervoegsel.`, [`Dit is 'n tussenwerpsel wat 'n uitroep wys.`, `Dit het in werklikheid geen betekenis in die taal nie.`, `Dit is 'n werkwoord wat 'n handeling noem.`], `Lam is 'n eie woord; katjie is kat + -jie.`),
    k(5, `Watter paar is reg?`, `bye – byekorf`, [`perd – hoenderhok`, `skaap – nes`, `hond – byekorf`], `Bye bly in 'n byekorf.`),
  ],
};

// ───────────────────────── Unit 16: woordeskat: beroepe en plekke ─────────────────────────

const DORP = `
<rect width="400" height="300" fill="#e9f3ff"/>
<rect x="0" y="230" width="400" height="70" fill="#c8c8c8" stroke="${S}" stroke-width="2"/>
<path d="M0 265h400" stroke="#fff" stroke-width="4" stroke-dasharray="20 14"/>
<rect x="10" y="130" width="70" height="100" fill="#ffd9a6" stroke="${S}" stroke-width="2"/><polygon points="4,130 45,95 86,130" fill="#d96b5f" stroke="${S}" stroke-width="2"/><rect x="35" y="180" width="20" height="50" fill="#7a4a2a" stroke="${S}" stroke-width="2"/>
<rect x="90" y="120" width="75" height="110" fill="#d9ecff" stroke="${S}" stroke-width="2"/><polygon points="84,120 127,85 170,120" fill="#6a8fd8" stroke="${S}" stroke-width="2"/><rect x="115" y="180" width="24" height="50" fill="#555" stroke="${S}" stroke-width="2"/>
<rect x="175" y="140" width="70" height="90" fill="#ffd9d9" stroke="${S}" stroke-width="2"/><polygon points="169,140 210,110 251,140" fill="#c0392b" stroke="${S}" stroke-width="2"/><rect x="200" y="185" width="22" height="45" fill="#aa3322" stroke="${S}" stroke-width="2"/>
<rect x="255" y="110" width="65" height="120" fill="#dff5d4" stroke="${S}" stroke-width="2"/><polygon points="249,110 287,75 326,110" fill="#5a8a3a" stroke="${S}" stroke-width="2"/><rect x="278" y="180" width="20" height="50" fill="#355a22" stroke="${S}" stroke-width="2"/>
<rect x="330" y="150" width="60" height="80" fill="#f4e08a" stroke="${S}" stroke-width="2"/><polygon points="324,150 360,125 396,150" fill="#d4a017" stroke="${S}" stroke-width="2"/><rect x="350" y="190" width="20" height="40" fill="#7a5a10" stroke="${S}" stroke-width="2"/>`;

const U16: Unit = {
  id: 'afrikaans-woordeskat-beroepe',
  title: B(`Woordeskat: beroepe, werkplekke en gereedskap`, `Vocabulary: jobs, workplaces and tools`),
  blurb: B(`Wie werk waar en met wat? Leer die regte woorde vir mense en hul werk.`, `Who works where and with what? Learn the right words for people and their work.`),
  pic: 'hammer-and-wrench',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Vocabulary in context' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Vocabulary extension' },
  ],
  pages: [
    pg(`Mense en hul werk`, `Beroepe het name wat jy moet ken:
• bakker: bak brood (by die bakkery)
• onderwyser: gee klas (by die skool)
• polisieman: hou die wet (by die polisiestasie)
• brandweerman: blus brande (by die brandweerstasie)
• verpleegkundige: versorg siekes (by die hospitaal of kliniek)
• boer: werk op die plaas
• bibliotekaris: werk met boeke (by die biblioteek)
• tandarts: sorg vir tande
• apteker: gee medisyne (by die apteek)`, 'man-teacher', undefined,
      dg(DORP, [
        ['bakkery', 45, 175, `Bakkery`, `Die bakker bak brood en koekies.`],
        ['skool', 127, 160, `Skool`, `Hier gee die onderwyser klas.`],
        ['brandweer', 210, 185, `Brandweerstasie`, `Hier woon die brandweermanne wat brande blus.`],
        ['biblio', 287, 160, `Biblioteek`, `Die bibliotekaris werk met boeke.`],
        ['apteek', 360, 190, `Apteek`, `Die apteker gee medisyne.`],
      ])),
    pg(`Gereedskap`, `Elke werker gebruik gereedskap:
• timmerman: hamer en saag
• loodgieter: tang en pype
• skilder: kwas en verf
• boer: graaf en kruiwa
• tandarts: spieëltjie en boor
• skrynwerker: beitel en skaaf

Let op: "hamer" kan 'n selfstandige naamwoord (die hamer) en 'n werkwoord (ek hamer) wees. Konteks wys die verskil.`, 'hammer-and-wrench'),
    pg(`Agtervoegsels by beroepe`, `Baie beroepname eindig op:
• -er: bak → bakker; skilder; skrywer; speler
• -aar: bibliotekaris (soos in "bibliotekaris"), dien → dienaar
• -man: brandweerman, polisieman, visserman
• -ier: vlieënier, bankier

Party beroepe het 'n vroulike vorm: verpleegster, onderwyseres. Vandag sê ons dikwels 'n neutrale woord, soos verpleegkundige of onderwyser vir beide.`, 'bookmark'),
    pg(`Wie doen wat?`, `Gebruik die regte woord in jou sinne:

"Die tandarts het my tand getrek." "Die brandweermanne het die vuur geblus." "Die bakker het vars brood verkoop." "Die bibliotekaris het my 'n boek aanbeveel."

Vra jouself: Watter werk doen hy of sy? Waar? Met wat? Kyk of jy verskeie woorde vir dieselfde ding ken, soos polisieman en konstabel.`, 'briefcase'),
  ],
  asks: [
    k(1, `Wie bak brood?`, `Die bakker`, [`Die tandarts`, `Die onderwyser`, `Die boer`], `Die bakker werk by die bakkery.`),
    k(1, `Wie blus brande?`, `Die brandweerman`, [`Die polisieman`, `Die apteker`, `Die loodgieter van die straat`], `Hy werk by die brandweerstasie.`),
    k(1, `Wie werk by die biblioteek?`, `Die bibliotekaris`, [`Die apteker`, `Die skilder`, `Die skrynwerker van die dorp`], `Hy of sy bestuur die boeke.`),
    k(1, `Wie gee medisyne by die apteek?`, `Die apteker`, [`Die tandarts`, `Die boer`, `Die bakker`], `Die apteek is sy werkplek.`),
    k(2, `Waar werk 'n onderwyser?`, `By die skool`, [`By die hospitaal`, `By die polisiestasie`, `By die apteek`], `Onderwysers gee klas by die skool.`),
    k(2, `Waar werk 'n polisieman?`, `By die polisiestasie`, [`By die skool`, `By die bakkery in die dorp`, `By die biblioteek`], `Polisiemanne hou die wet.`),
    k(2, `Wat gebruik 'n skilder?`, `'n Kwas en verf`, [`'n Saag en spyker`, `'n Graaf`, `'n Boor`], `Skilders verf mure.`),
    k(2, `Wat gebruik 'n boer?`, `'n Graaf en 'n kruiwa`, [`'n Kwas en 'n blik verf daarby`, `'n Spieëltjie en 'n klein boortjie`, `'n Tang en 'n lang stuk pyp`], `Boere werk met die grond.`),
    k(2, `Wie sorg vir jou tande?`, `Die tandarts`, [`Die apteker`, `Die bakker`, `Die loodgieter`], `Hy werk met 'n spieëltjie en boor.`),
    k(2, `Watter een is 'n beroep?`, `timmerman`, [`hamer`, `gereedskap`, `werkswinkel`], `Timmerman is die mens, hamer die gereedskap.`),
    k(3, `Watter gereedskap pas by 'n timmerman?`, `Hamer en saag`, [`Kwas en verf`, `Graaf en kruiwa`, `Spieëltjie en boor`], `Hy bou van hout.`),
    k(3, `Wie versorg siekes in die hospitaal?`, `Die verpleegkundige`, [`Die bakker`, `Die skilder met sy kwas`, `Die brandweerman`], `Dit is haar of sy werk.`),
    k(3, `Watter agtervoegsel het "bakker"?`, `-er`, [`-aar`, `-man`, `-ier`], `bak + -er.`),
    k(3, `Watter woord het die agtervoegsel -man?`, `brandweerman`, [`bibliotekaris`, `loodgieter`, `skrynwerker`], `Brandweer + -man.`),
    k(3, `Wie vlieg 'n vliegtuig?`, `'n Vlieënier`, [`'n Bankier`, `'n Skilder`, `'n Visserman`], `Vlieënier werk met 'n vliegtuig.`),
    k(4, `Watter een is 'n neutrale woord vir 'n man of vrou wat siekes versorg?`, `verpleegkundige`, [`verpleegster`, `suster van die kliniek`, `dokter van die dorp`], `Verpleegkundige geld vir almal.`),
    k(4, `In "Die tandarts het my tand getrek" is "tandarts" ...`, `'n selfstandige naamwoord`, [`'n werkwoord wat 'n handeling noem`, `'n bywoord wat 'n wyse noem`, `'n voegwoord wat sinne verbind`], `Dit noem 'n mens.`),
    k(4, `In "Ek hamer 'n spyker in" is "hamer" ...`, `'n werkwoord`, [`'n selfstandige naamwoord`, `'n lidwoord`, `'n voorsetsel`], `Dit sê wat ek doen.`),
    k(4, `Watter werkplek pas by 'n skrynwerker?`, `'n Werkswinkel`, [`'n Apteek`, `'n Biblioteek`, `'n Polisiestasie`], `Hy maak met hout.`),
    k(4, `Wat is die beroep van iemand wat 'n huis se pype regmaak?`, `Loodgieter`, [`Skilder`, `Bakker`, `Verpleegkundige`], `Loodgieters werk met pype.`),
    k(5, `Hoekom is "onderwyser" beter as "onderwyseres" as ons nie weet of dit 'n man of vrou is nie?`, `Dit is 'n neutrale woord vir albei.`, [`Dit is korter as al die ander woorde.`, `Dit is 'n werkwoord en geen naamwoord nie.`, `Dit is 'n tussenwerpsel wat jy uitroep.`], `Onderwyser dien vir man of vrou.`),
    k(5, `Watter paar beroep en gereedskap is reg?`, `tandarts – boor`, [`bakker – saag`, `boer – kwas`, `skilder – graaf`], `Die tandarts gebruik 'n boor.`),
    k(5, `Jy lees: "Die ___ het die vuur geblus." Watter woord pas?`, `brandweerman`, [`bibliotekaris`, `skrynwerker`, `verpleegster`], `Brandweermanne blus brande.`),
    k(5, `Waarom is "visserman" 'n samestelling?`, `Dit bestaan uit "visser" en "man".`, [`Dit het 'n voorvoegsel wat agter staan.`, `Dit is 'n tussenwerpsel wat 'n uitroep wys.`, `Dit is 'n verkleinwoord van die woord vis.`], `Twee stamme vorm een woord.`),
  ],
};

export const UNITS_AFRIKAANS32: Unit[] = [U12, U13, U14, U15, U16];
