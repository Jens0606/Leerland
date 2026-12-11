// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 4-6): coverage units, part 2 (Lees en kyk: reading original texts on the screen):
// toespraak (oorredend), strokiesprent en spotprent, kennisgewing en brosjure, hoofgedagtes en notas, uitleg en ontwerp, gedigbegrip.
// Language course: lessons and questions are in Afrikaans ONLY (the same text sits in the `af` and `en` fields).
import { B, dg, k, pg } from './afrikaans-helpers';
import type { Unit } from './kit';

const S = '#333';

// ───────────────────────── Unit 6: die oorredende toespraak ─────────────────────────

const REDE = `
<rect width="400" height="300" fill="#f4eefc"/>
<rect x="150" y="150" width="100" height="110" rx="8" fill="#c9a06b" stroke="${S}" stroke-width="2"/>
<rect x="140" y="140" width="120" height="14" rx="5" fill="#b98a5a" stroke="${S}" stroke-width="2"/>
<circle cx="200" cy="85" r="26" fill="#f4cf9e" stroke="${S}" stroke-width="2"/><path d="M174 80q26 -30 52 0" fill="#4a3426" stroke="${S}" stroke-width="2"/>
<rect x="172" y="108" width="56" height="36" rx="10" fill="#6aaef5" stroke="${S}" stroke-width="2"/>
<rect x="190" y="118" width="20" height="22" rx="6" fill="#555" stroke="${S}" stroke-width="2"/>
<g fill="#d9cfee" stroke="${S}" stroke-width="2"><circle cx="50" cy="240" r="16"/><circle cx="105" cy="260" r="16"/><circle cx="300" cy="260" r="16"/><circle cx="355" cy="240" r="16"/></g>
<path d="M280 70q30 -34 60 0q-6 24 -30 20l-8 12l-2 -12q-20 0 -20 -20z" fill="#fff" stroke="${S}" stroke-width="2"/>`;

const U6: Unit = {
  id: 'afrikaans-lees-toespraak',
  title: B(`Lees 'n oorredende toespraak`, `Reading a persuasive speech`),
  blurb: B(`Hoe probeer 'n spreker jou oortuig, en hoe weet jy of hy eerlik is?`, `How does a speaker try to convince you, and how do you know whether he is being fair?`),
  pic: 'megaphone',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Persuasive texts and posters' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Persuasive texts and speeches (emotive language, bias)' },
  ],
  pages: [
    pg(`Wat is 'n oorredende teks?`, `'n Oorredende teks wil jou oortuig om iets te glo of te doen. Dit kom voor in toesprake, advertensies en briewe aan die koerant.

Daar is altyd 'n standpunt (wat die skrywer glo) en 'n gewenste uitkoms (wat die skrywer wil hê jy moet doen). Die skrywer kies woorde en voorbeelde wat sy kant sterk laat lyk.

Wanneer jy so 'n teks lees, vra jou af: Wat wil die spreker hê ek moet doen? Is dit eerlik of eensydig?`, 'megaphone', undefined,
      dg(REDE, [
        ['spreker', 200, 85, `Die spreker`, `Die spreker het 'n standpunt en wil die gehoor oortuig.`],
        ['mik', 200, 128, `Die mikrofoon`, `Die spreker se stem moet by almal uitkom.`],
        ['gehoor', 105, 260, `Die gehoor`, `Die mense vir wie die rede bedoel is: die teikengroep.`],
        ['woorde', 310, 70, `Die woorde`, `Kragtige woorde en gevoelstaal probeer die gehoor beweeg.`],
      ])),
    pg(`'n Toespraak: Laat ons bome plant!`, `Liewe skoolhoof, onderwysers en medeleerders,

Kyk vandag om jou rond. Wat sien jy? Warm teer, harde sement en een enkele klein boompie. Is dit die skool wat ons verdien?

Ek glo ons verdien beter. Bome gee skaduwee in die somer. Bome maak 'n tuiste vir voëls. Bome maak ons skoolgrond mooi en koel.

Ons skool het ses honderd leerders. As elkeen een boom plant, het ons ses honderd bome! Stel jou voor hoe pragtig dit kan wees.

Daarom vra ek julle vandag: Sê ja vir bome! Kom ons begin Saterdag, met 'n graaf in die een hand en 'n saailing in die ander. Saam kan ons 'n verskil maak.

Dankie.`, 'deciduous-tree'),
    pg(`Die gereedskap van die oorreder`, `Sprekers gebruik gereedskap om te oortuig:
• Retoriese vrae: "Is dit die skool wat ons verdien?" Die antwoord is vanselfsprekend.
• Gevoelstaal: woorde wat gevoelens wek ("pragtig", "verdien beter").
• Herhaling: "Bome gee ... Bome maak ... Bome maak ..." Dit bly in die gehoor se kop.
• Voorbeelde en getalle: "ses honderd bome" maak die plan konkreet.
• Oproep tot aksie: "Sê ja vir bome!" sê vir die gehoor wat om te doen.

Hierdie dinge is nie verkeerd nie, maar jy moet weet wanneer iemand jou probeer beweeg.`, 'toolbox'),
    pg(`Eerlik of eensydig?`, `'n Teks is eensydig (partydig) as dit net een kant wys en ander kante uitlaat. Die toespraak praat net van die voordele van bome. Dit sê niks oor wie die bome gaan natmaak nie, of waar die geld vandaan kom.

Dit beteken nie die spreker lieg nie. Dit beteken jy moet self vra: Watter inligting ontbreek? Wie wen as ek saamstem? Is dit 'n feit of net 'n opinie?

Feite kan nagegaan word ("Ons skool het 600 leerders"). Opinies is wat iemand glo ("Dit is pragtig").`, 'balance-scale'),
  ],
  asks: [
    k(1, `Wat wil 'n oorredende teks doen?`, `Die leser oortuig om iets te glo of te doen`, [`Net 'n feitelike verslag oor die onderwerp lewer`, `Die lesers aan die slaap sus met 'n lang storie`, `Woorde in 'n lys rangskik sonder enige doel`], `Oorreding beteken oortuig.`),
    k(1, `Wat is 'n standpunt?`, `Wat die skrywer glo of vind`, [`Waar die skrywer staan terwyl hy skryf`, `Die prys van die toespraak self`, `Die lengte van die toespraak`], `Dit is die skrywer se opinie.`),
    k(1, `Wat is 'n gewenste uitkoms?`, `Wat die skrywer wil hê jy moet doen`, [`Hoe lank die toespraak gaan duur vandag`, `Wie die gehoor in die saal gaan wees`, `Waar die toespraak aangebied gaan word`], `Die skrywer wil iets bereik.`),
    k(1, `Waaroor gaan die toespraak?`, `Dat die skool bome moet plant`, [`Dat die skool 'n nuwe dak kry`, `Dat die skool 'n sportdag hou`, `Dat die skool 'n nuwe naam kry`], `Die titel sê dit.`),
    k(2, `Hoeveel leerders het die skool volgens die spreker?`, `Ses honderd`, [`Vier honderd`, `Een duisend`, `Twee honderd`], `Dit staan in die derde paragraaf.`),
    k(2, `Wanneer wil die spreker met die planting begin?`, `Saterdag`, [`Vrydag`, `Volgende jaar`, `Môre in die pouse`], `Sy sê "Kom ons begin Saterdag".`),
    k(2, `Waarmee moet die leerders kom?`, `'n Graaf en 'n saailing`, [`'n Bakkie en 'n swembroek`, `'n Boek en 'n potlood`, `'n Hoed en 'n sambreel`], `Dit is die voorwerpe in haar oproep.`),
    k(2, `Wat sien die spreker volgens haar op die skoolgrond?`, `Teer, sement en een klein boompie`, [`Gras, blomme en baie hoë bome oral`, `'n Dam, 'n tuin en 'n groot visgrond`, `Sand, klippe, 'n windpomp en 'n dam`], `Sy beskryf 'n kaal terrein.`),
    k(2, `"Is dit die skool wat ons verdien?" Watter soort vraag is dit?`, `'n Retoriese vraag`, [`'n Vraag oor feite`, `'n Vraag oor die tyd`, `'n Vraag vir die skoolhoof`], `Die antwoord is vanselfsprekend.`),
    k(2, `Watter woord is gevoelstaal?`, `pragtig`, [`Saterdag`, `sement`, `leerders`], `"Pragtig" wek 'n goeie gevoel.`),
    k(3, `Wat is die herhaling in "Bome gee ... Bome maak ... Bome maak ..."?`, `Die woord "Bome" aan die begin van sinne`, [`Die woord "maak" aan die einde van die reëls en sinne`, `Die woord "skaduwee" in elke sin van die rede`, `Die woord "ons" aan die begin van die toespraak`], `Herhaling laat die gedagte bly.`),
    k(3, `Hoekom noem die spreker "ses honderd bome"?`, `Dit laat die plan groot en moontlik klink.`, [`Dit is die aantal bome wat reeds gegroei het.`, `Dit is die prys van die bome.`, `Dit is die aantal onderwysers.`], `Getalle maak 'n plan konkreet.`),
    k(3, `Watter deel van die toespraak is die oproep tot aksie?`, `Sê ja vir bome! Kom ons begin Saterdag.`, [`Liewe skoolhoof, onderwysers en medeleerders.`, `Kyk vandag om jou rond.`, `Dankie.`], `Dit sê vir die gehoor wat om te doen.`),
    k(3, `Watter sin is 'n feit?`, `Ons skool het ses honderd leerders.`, [`Bome is die pragtigste ding op aarde.`, `Ons verdien 'n beter skool.`, `Almal sal bome liefhê.`], `Dit kan nagegaan word.`),
    k(3, `Watter sin is 'n opinie?`, `Bome maak ons skoolgrond mooi en koel.`, [`Die spreker staan voor die hele skool.`, `Die gehoor bestaan uit leerders en onderwysers.`, `Die skool het een klein boompie op die terrein.`], `"Mooi" is 'n oordeel.`),
    k(4, `Hoekom is die toespraak eensydig?`, `Dit noem net die voordele en laat die koste uit.`, [`Dit is te kort om iets nuttigs te sê nie.`, `Dit bevat geen enkele feit of voorbeeld nie.`, `Dit is in die verlede tyd geskryf, nie hede nie.`], `Net een kant van die saak word gewys.`),
    k(4, `Watter inligting ontbreek in die toespraak?`, `Wie die bome gaan natmaak en wie dit gaan betaal`, [`Waar die skool geleë is en hoe groot dit is`, `Wie die spreker se beste vriende in die skool is`, `Hoe lank die toespraak gaan duur en wanneer dit eindig`], `Praktiese besonderhede is uitgelaat.`),
    k(4, `Die spreker begin met: "Kyk vandag om jou rond." Hoekom is dit 'n goeie begin?`, `Dit laat die gehoor hulle eie skool sien soos dit is.`, [`Dit gee die datum van die toespraak aan die hele gehoor.`, `Dit herhaal die titel van die toespraak vir die skoolhoof.`, `Dit bedank die skoolhoof vir sy tyd en moeite hier.`], `Dit trek aandag en laat die gehoor saamdink.`),
    k(4, `Hoekom is "Sê ja vir bome!" sterker as "Ek dink dit sou goed wees as ons dalk bome plant"?`, `Dit is kort, stellig en gee 'n duidelike opdrag.`, [`Dit is langer en bevat baie feite oor bome en tuine.`, `Dit is 'n vraag wat die gehoor se antwoord wil weet.`, `Dit bevat 'n verskoning en 'n paar wyse woorde.`], `Kragtige taal oortuig beter.`),
    k(4, `Watter teikengroep het die spreker voor oë?`, `Die skoolhoof, onderwysers en leerders`, [`Die ouers van die leerders in die dorp`, `Die burgemeester en sy raad van dorpe`, `Net die onderwysers se kinders in die saal`], `Die aanhef noem hulle.`),
    k(5, `'n Ander leerder sê: "Bome stook stof op en maak die gras vuil." Wat doen hy met die toespraak?`, `Hy wys 'n ander kant wat die spreker uitgelaat het.`, [`Hy stem heeltemal met alles saam wat die spreker sê.`, `Hy skryf die hele toespraak van die spreker oor.`, `Hy lees die toespraak net hardop vir die klas.`], `Dit is 'n teenargument.`),
    k(5, `Waarom werk 'n toespraak dikwels beter as 'n geskrewe brief?`, `Die spreker se stem en gesig kan die gehoor beweeg.`, [`'n Brief is altyd langer en bevat baie meer woorde.`, `'n Toespraak het geen woorde nodig om te oortuig nie.`, `'n Brief het nooit 'n standpunt of 'n doel nie.`], `Toon en liggaamstaal oortuig.`),
    k(5, `Jy lees: "Elke slim kind weet dat bome die beste is." Wat is die probleem met die sin?`, `Dit maak dié wat verskil dom en gebruik druk, nie rede nie.`, [`Dit is nie in die teenwoordige tyd geskryf nie en klink dus verkeerd.`, `Dit het te min woorde om 'n regte argument te wees vir ons.`, `Dit bevat 'n spelfout wat die betekenis heeltemal verander hier.`], `Dit is 'n manier om vooroordeel te skep.`),
    k(5, `Hoe kan jy as leser seker maak 'n toespraak is eerlik?`, `Vra: watter inligting ontbreek en wie wen daarby?`, [`Tel hoeveel sinne daar in die toespraak is.`, `Kyk of die toespraak mooi en netjies geskryf is.`, `Glo dit as die spreker kalm en vriendelik lyk.`], `Kritiese lees stel vrae.`),
  ],
};

// ───────────────────────── Unit 7: strokiesprent en spotprent ─────────────────────────

const STROOK = `
<rect width="400" height="300" fill="#fff"/>
<g stroke="${S}" stroke-width="3" fill="#fffde8"><rect x="10" y="20" width="120" height="260"/><rect x="140" y="20" width="120" height="260"/><rect x="270" y="20" width="120" height="260"/></g>
<g stroke="${S}" stroke-width="2"><circle cx="70" cy="190" r="22" fill="#f4cf9e"/><rect x="48" y="214" width="44" height="50" rx="8" fill="#6aaef5"/><circle cx="200" cy="190" r="22" fill="#f4cf9e"/><rect x="178" y="214" width="44" height="50" rx="8" fill="#6aaef5"/><circle cx="330" cy="190" r="22" fill="#f4cf9e"/><rect x="308" y="214" width="44" height="50" rx="8" fill="#6aaef5"/></g>
<path d="M30 40h80q8 0 8 12v24q0 12 -8 12h-44l-10 14l-2 -14h-24q-8 0 -8 -12v-24q0 -12 8 -12z" fill="#fff" stroke="${S}" stroke-width="2"/>
<g fill="#fff" stroke="${S}" stroke-width="2"><circle cx="165" cy="150" r="5"/><circle cx="178" cy="136" r="8"/><path d="M160 40h90q10 0 10 14v20q0 14 -10 14h-90q-10 0 -10 -14v-20q0 -14 10 -14z"/></g>
<polygon points="285,50 300,72 325,55 322,88 360,92 328,108 345,135 315,125 300,150 290,120 262,125 280,100 262,82 290,84" fill="#ffd34d" stroke="${S}" stroke-width="2" transform="translate(0,-18) scale(0.9) translate(30,10)"/>
<path d="M180 184q6 6 14 0M310 184q8 -8 16 0" fill="none" stroke="${S}" stroke-width="2"/>`;

const U7: Unit = {
  id: 'afrikaans-lees-strokie-spotprent',
  title: B(`Lees 'n strokiesprent, spotprent en foto`, `Reading a comic strip, a cartoon and a photograph`),
  blurb: B(`Prente vertel ook stories: leer om te lees wat 'n teken, 'n oordrywing of 'n foto sê.`, `Pictures tell stories too: learn to read what a sign, an exaggeration or a photograph says.`),
  pic: 'framed-picture',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Visual literacy: pictures and posters' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Visual literacy: cartoons and comic strips' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Visual literacy: cartoons, comic strips and photographs' },
  ],
  pages: [
    pg(`Die strokiesprent`, `'n Strokiesprent vertel 'n storie in 'n reeks prentjies (blokkies of panele). Jy lees van links na regs en van bo na onder.

• Spraakborrels wys wat 'n karakter sê. Die stertjie van die borrel wys na die spreker.
• Dinkborrels (wolkies met kolletjies) wys wat iemand dink.
• Klanknabootsings soos BOEM! of ZZZ! wys geluide.
• Onderskrifte bo of onder 'n paneel gee tyd en plek: "Later daardie middag ...".

Soms is daar geen woorde nie. Dan moet jy uit die gesigte en liggaamstaal lees wat gebeur.`, 'speech-balloon', undefined,
      dg(STROOK, [
        ['paneel1', 70, 125, `Eerste paneel`, `Hier begin die storie. Jy lees links na regs.`],
        ['spraak', 70, 62, `Spraakborrel`, `Wat 'n karakter sê. Die stertjie wys na die spreker.`],
        ['dink', 205, 62, `Dinkborrel`, `Wat 'n karakter dink maar nie hardop sê nie.`],
        ['klank', 305, 56, `Klanknabootsing`, `'n Geluid soos BOEM! In 'n ster of skerp vorm geskryf.`],
        ['gesig', 330, 190, `Gesigsuitdrukking`, `Die mond en oë wys hoe die karakter voel.`],
      ])),
    pg(`Lees die stroke`, `Stel jou 'n strokiesprent met drie panele voor:

Paneel 1: Thabo staar na 'n groot berg skoolwerk. Dinkborrel: "Dit is te veel."
Paneel 2: Thabo sit en skryf. 'n Klok wys dit is nege-uur. Sy gesig is moeg.
Paneel 3: Thabo se bed. Hy slaap met sy kop op die boek. Borrel: "ZZZ".

Wat leer ons? Die skrywer wys dat Thabo hard gewerk het en uitgeput is, sonder dat iemand dit sê. Dit is "wys, nie sê nie".`, 'framed-picture'),
    pg(`Die spotprent`, `'n Spotprent is 'n enkele tekening wat kommentaar lewer op 'n gebeurtenis of probleem in die nuus. Die tekenaar wil jou laat dink, en soms lag, oor 'n ernstige saak.

Spotprente gebruik:
• oordrywing: 'n heel groot vulpen teenoor 'n klein mannetjie;
• simbole: 'n skaal vir geregtigheid, 'n druppel vir water;
• byskrifte en byskrifte-woorde wat die punt maak;
• humor of ironie om 'n boodskap oor te dra.

Vra: Waaroor gaan dit? Wat is oordryf? Wat is die tekenaar se standpunt?`, 'artist-palette', `Spotprente is al meer as 'n honderd jaar 'n manier om gesag te bevraagteken sonder lang artikels.`),
    pg(`Lees 'n foto`, `Foto's in koerante en op webwerwe vertel ook 'n storie. Vra:
• Wie en wat is in die foto?
• Waar en wanneer is dit geneem?
• Hoe lyk die mense (bly, hartseer, moeg)?
• Wat is nader, groter of helderder, en dus belangrik?

Die onderskrif (die klein teks onder die foto) sê wat die foto wys. 'n Onderskrif kan ook die manier verander waarop ons die foto sien: "Die wenners" en "Die verloorders" sê twee verskillende dinge oor dieselfde foto.`, 'camera'),
  ],
  asks: [
    k(1, `Wat wys 'n spraakborrel in 'n strokiesprent?`, `Wat 'n karakter hardop sê`, [`Wat die skrywer dink`, `Die datum van die prent`, `Die naam van die tekenaar`], `Die stertjie wys na die spreker.`),
    k(1, `Wat wys 'n dinkborrel?`, `Wat 'n karakter dink`, [`Wat 'n karakter skree`, `Waar die storie gebeur`, `Hoe laat dit is`], `Dit is 'n wolkie met kolletjies.`),
    k(1, `Hoe lees jy 'n strokiesprent?`, `Van links na regs en van bo na onder`, [`Van onder na bo, soos 'n trap`, `Van regs na links, soos 'n spieël`, `Net die middelste prent, niks anders`], `Soos gewone teks.`),
    k(1, `Wat is BOEM! in 'n strokiesprent?`, `'n Klanknabootsing`, [`'n Titel`, `'n Karakter se naam`, `'n Datum`], `Dit boots 'n geluid na.`),
    k(2, `Wat is 'n spotprent?`, `'n Tekening wat kommentaar op die nuus lewer`, [`'n Foto van 'n familie by 'n groot braai`, `'n Landkaart van 'n gebied in die Karoo`, `'n Prentjie in 'n kleurboek vir klein kinders`], `Dit wys 'n standpunt oor 'n saak.`),
    k(2, `Wat is 'n onderskrif by 'n foto?`, `Die klein teks wat sê wat die foto wys`, [`Die naam van die fotograaf wat dit geneem het`, `Die lens van die kamera wat dit geneem het`, `Die rand wat om die foto self geplaas is`], `Dit staan onder die prent.`),
    k(2, `In paneel 1 van die voorbeeld staar Thabo na 'n berg skoolwerk. Wat dink hy?`, `Dit is te veel.`, [`Dit is baie maklik.`, `Ek is honger.`, `Ek wil gaan speel.`], `Dit staan in die dinkborrel.`),
    k(2, `Wat beteken ZZZ in paneel 3?`, `Thabo slaap.`, [`Thabo sing.`, `Thabo skree.`, `Daar is 'n bye in die kamer.`], `ZZZ is die geluid van slaap.`),
    k(2, `Wat is 'n paneel?`, `Een prentjie of blokkie in 'n strokiesprent`, [`'n Hele boek met prente van 'n skrywer daarin`, `'n Spotprent wat in die koerant verskyn het`, `'n Foto van 'n skool met 'n groep leerders`], `Elke blokkie is 'n paneel.`),
    k(2, `Wat help jou om te weet hoe 'n karakter voel as daar geen woorde is nie?`, `Sy gesigsuitdrukking en liggaamstaal`, [`Die kleur van die papier waarop dit gedruk is`, `Die bladsynommer onderaan in die hoek`, `Die naam van die uitgewer van die boek`], `Gesigte wys gevoelens.`),
    k(3, `Wat doen oordrywing in 'n spotprent?`, `Dit lê klem op die punt wat die tekenaar maak.`, [`Dit maak die prent netjies en mooi gekleur.`, `Dit wys die tyd van die dag aan die leser.`, `Dit is net daar om die ruimte te vul met iets.`], `Groot dinge val op.`),
    k(3, `'n Spotprent wys 'n klein man met 'n reuse-dropbottel in die woestyn. Waarvoor staan die dropbottel waarskynlik?`, `Die tekort aan water`, [`'n Groot partytjie vir die dorp`, `Die prys van kos in die winkel`, `'n Probleem met die vervoer`], `Die tekenaar gebruik dit as simbool.`),
    k(3, `Waarom is die woorde "wys, nie sê nie" belangrik by 'n strokiesprent met min woorde?`, `Die leser moet uit die prente self die storie aflei.`, [`Daar mag in so 'n strokiesprent geen prente wees nie.`, `Die karakters in so 'n storie kan nie praat nie.`, `Jy mag nie na die prente kyk wanneer jy lees nie.`], `Prente dra die storie.`),
    k(3, `Wat vertel die onderskrif "Later daardie middag ..." vir die leser?`, `Dat tyd verbygegaan het sedert die vorige paneel`, [`Dat die storie nou heeltemal klaar en afgesluit is`, `Dat die karakter in die storie nou gesterf het`, `Dat die prent in werklikheid 'n foto van 'n dorp is`], `Onderskrifte gee tyd en plek.`),
    k(3, `Watter paneel in Thabo se storie wys dat hy uitgeput is?`, `Die laaste, waar hy op sy boek aan die slaap raak`, [`Die eerste, waar hy 'n berg skoolwerk sien lê`, `Dié waar die klok teen die muur van die kamer hang`, `Daar is geen paneel wat dit duidelik wys nie`], `Slaap met die kop op die boek wys uitputting.`),
    k(4, `'n Foto wys twee sokkerspelers: een vier sy sege, die ander sit met sy kop in sy hande. Watter onderskrif pas die beste by die foto?`, `Vreugde en hartseer op een veld`, [`Die weer was mooi en helder vandag`, `Die bal is baie rond en wit gekleur`, `Sokker word gespeel met 'n bal en twee doele`], `Die onderskrif moet by die gevoelens in die foto pas.`),
    k(4, `Hoekom kan 'n onderskrif die boodskap van 'n foto verander?`, `Dit lei die kyker se interpretasie van wat hy sien.`, [`Dit verander die kleure van die foto self heeltemal.`, `Dit maak die foto groter as die res van die bladsy.`, `Dit sny die foto in die middel in twee dele.`], `Woorde stuur ons denke.`),
    k(4, `Die tekenaar van 'n spotprent teken 'n burgemeester met 'n reuse-mond en klein ore. Wat wil die tekenaar waarskynlik sê?`, `Die burgemeester praat baie, maar luister min.`, [`Die burgemeester het 'n siekte aan sy mond en ore.`, `Die burgemeester is baie lank en het groot voete.`, `Die burgemeester is 'n gewilde sanger in die dorp.`], `Oordrywing wys 'n gebrek.`),
    k(4, `Wat is die verskil tussen 'n strokiesprent en 'n spotprent?`, `'n Strokiesprent vertel 'n storie; 'n spotprent lewer kommentaar.`, [`Niks, want dit is presies dieselfde soort prent en teks.`, `'n Strokiesprent is altyd waar, maar 'n spotprent is altyd vals.`, `'n Spotprent het net woorde en 'n strokiesprent het net prente.`], `Die doel en bou verskil.`),
    k(4, `Hoekom kan jy 'n spotprent nie altyd letterlik lees nie?`, `Dit gebruik simbole en oordrywing met 'n verborge betekenis.`, [`Dit is geskryf in 'n vreemde taal wat niemand ken nie.`, `Dit bevat nooit enige prente of tekeninge van mense nie.`, `Dit is net vir klein kinders wat nog nie kan lees nie.`], `Jy moet die simbole verstaan.`),
    k(5, `Jy sien 'n spotprent: 'n reuse-vuurhoutjie by 'n krans droë gras met die woorde "Veldbrande". Wat is die standpunt?`, `Mense moet versigtig wees met vuur in die droë veld.`, [`Droë gras is baie lekker om gemaklik op te sit.`, `Vuurhoutjies is deesdae gratis by elke groot winkel.`, `Daar is hoegenaamd geen gras in die hele dorp nie.`], `Die tekenaar waarsku.`),
    k(5, `'n Foto in die koerant wys 'n kind wat 'n boek lees. Die onderskrif lui: "Hy het gewen." Wat sê dit?`, `Die kind het dalk 'n leeskompetisie gewen.`, [`Die kind het sy boek in die bus verloor.`, `Die kind is baie siek en lê in die hospitaal.`, `Die kind is die nuwe onderwyser by die skool.`], `Die onderskrif gee die konteks.`),
    k(5, `Waarom is 'n strokiesprent met net ses panele nog steeds 'n volledige storie?`, `Dit het 'n begin, probleem en oplossing in min prente.`, [`Dit het geen enkele karakter nodig om te werk nie.`, `Dit is altyd bedoel as 'n grap vir die lesers.`, `Dit mag nooit 'n einde of 'n slot hê nie.`], `Elke paneel is 'n gebeurtenis.`),
    k(5, `Wat is die beste vraag om te vra wanneer jy 'n spotprent die eerste keer sien?`, `Waaroor gaan dit en wat wil die tekenaar sê?`, [`Hoeveel verskillende kleure is daar in die prent?`, `Wie het die papier gemaak waarop dit gedruk is?`, `Staan dit in 'n boek of in 'n koerant geplaas?`], `Dit begin met standpunt en saak.`),
  ],
};

// ───────────────────────── Unit 8: kennisgewing, pamflet en brosjure ─────────────────────────

const BORD = `
<rect width="400" height="300" fill="#e9f3e0"/>
<rect x="30" y="30" width="340" height="230" rx="8" fill="#c9a06b" stroke="${S}" stroke-width="3"/>
<rect x="50" y="50" width="130" height="95" fill="#fff" stroke="${S}" stroke-width="2"/>
<rect x="195" y="50" width="155" height="60" fill="#fff6a8" stroke="${S}" stroke-width="2"/>
<rect x="195" y="122" width="155" height="120" fill="#cfe7ff" stroke="${S}" stroke-width="2"/>
<rect x="50" y="160" width="130" height="82" fill="#ffd9d9" stroke="${S}" stroke-width="2"/>
<rect x="60" y="62" width="110" height="14" fill="#555"/><g stroke="#aaa" stroke-width="5" stroke-linecap="round"><path d="M60 92h100M60 106h100M60 120h70"/></g>
<rect x="205" y="60" width="90" height="10" fill="#555"/><g stroke="#aaa" stroke-width="4" stroke-linecap="round"><path d="M205 82h125M205 94h90"/></g>
<rect x="205" y="132" width="135" height="14" fill="#2b6cb0"/><g stroke="#8aa" stroke-width="4" stroke-linecap="round"><path d="M205 162h130M205 176h130M205 190h90M205 210h110"/></g>
<rect x="60" y="170" width="110" height="14" fill="#c0392b"/><g stroke="#a88" stroke-width="4" stroke-linecap="round"><path d="M60 198h110M60 212h80"/></g>
<circle cx="115" cy="48" r="5" fill="#d33" stroke="${S}"/><circle cx="272" cy="48" r="5" fill="#d33" stroke="${S}"/>`;

const U8: Unit = {
  id: 'afrikaans-lees-kennisgewing-brosjure',
  title: B(`Lees 'n kennisgewing, pamflet en brosjure`, `Reading a notice, a flyer and a brochure`),
  blurb: B(`Vind vinnig die belangrike inligting: wanneer, waar, hoeveel en vir wie?`, `Find the important information fast: when, where, how much and for whom?`),
  pic: 'pushpin',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Weather reports, notices and flyers' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Notices, flyers and weather reports' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Brochures and reports' },
  ],
  pages: [
    pg(`Kort tekste met 'n doel`, `'n Kennisgewing (of aanplakbiljet) laat mense iets weet: 'n vergadering, 'n verandering of 'n waarskuwing. 'n Pamflet (strooibiljet) adverteer of nooi uit en word aan mense uitgedeel. 'n Brosjure is 'n gevoude pamflet met meer inligting, dikwels oor 'n plek of 'n diens.

Hierdie tekste is kort en het die belangrikste inligting in duidelike afdelings. Jy "lees" hulle gewoonlik nie van begin tot einde nie, jy soek net wat jy nodig het: dit is soeklees (scanning).`, 'pushpin', undefined,
      dg(BORD, [
        ['kenn', 115, 100, `Kennisgewing`, `'n Amptelike boodskap oor 'n gebeurtenis of reël.`],
        ['plakkaat', 272, 80, `Plakkaat`, `'n Groot, opvallende teks wat mense na 'n geleentheid lok.`],
        ['pamflet', 272, 180, `Pamflet`, `'n Blaai met nuttige inligting oor 'n diens of 'n geleentheid.`],
        ['waarsku', 115, 200, `Waarskuwing`, `Rooi kleur trek aandag en wys dat dit belangrik is.`],
      ])),
    pg(`Voorbeeld: Pret-hardloop`, `KENNISGEWING
Die jaarlikse skool-pret-hardloop vind plaas op Saterdag 14 Junie.
Begin: 08:00 by die skoolhek. Roetes: 2 km vir graad 4 tot 5; 5 km vir graad 6 tot 7.
Koste: R20 per leerder (sluit 'n bottel water in).
Inskrywings sluit Vrydag 6 Junie by die skoolkantoor.
Dra gemaklike skoene. Geen fietse op die roete.
Navrae: Mnr. Pretorius, 082 555 0000.`, 'person-running'),
    pg(`Voorbeeld: Weerverslag en brosjure`, `WEERVERSLAG vir Kaapstad
Vrydag: Koel, wolkig, 14 °C tot 19 °C. Reën teen die aand.
Saterdag: Helder, windstil, 12 °C tot 22 °C.
Sondag: Warm, 15 °C tot 25 °C. Matige suidoostewind.

BROSJURE: Besoek die Vleiland-wildtuin
Uurrooster: Daagliks 07:00–17:00 (laaste ingang 16:00).
Toegangsfooi: Volwassenes R60, kinders onder 12 R30.
Loop of ry 'n 12 km-roete. Jy kan elande, koedoes en volstruise sien.
Neem asseblief jou eie water saam.`, 'sun-behind-cloud'),
    pg(`Soeklees: hoe vind jy vinnig die antwoord?`, `Gebruik hierdie stappe:
1. Weet eers wat jy soek (tyd? prys? plek?).
2. Soek kernwoorde en getalle: datums, tye en rande val vinnig op.
3. Kyk na opskrifte en vet druk.
4. Lees die sinne rondom die kernwoord noukeurig.
5. Maak seker jy het die regte vraag beantwoord: soek jy kinders of volwassenes se fooi?

Let ook op die doel (inlig, waarsku, nooi) en die teikengroep (leerders, ouers, besoekers).`, 'magnifying-glass-tilted-left'),
  ],
  asks: [
    k(1, `Wat is die doel van 'n kennisgewing?`, `Om mense van iets in kennis te stel`, [`Om 'n lang storie vir hulle te vertel`, `Om mense te laat lag met 'n grap`, `Om 'n gedig vir hulle te wys`], `Dit gee inligting.`),
    k(1, `Wat is soeklees?`, `Vinnig na bepaalde inligting soek`, [`Elke woord stadig en hardop lees van begin`, `Net na die prente en foto's op die bladsy kyk`, `Die teks van agter af lees tot by die opskrif`], `Jy soek net wat jy nodig het.`),
    k(1, `Wanneer is die skool se pret-hardloop?`, `Saterdag 14 Junie`, [`Vrydag 13 Junie`, `Sondag 15 Junie`, `Saterdag 7 Junie`], `Dit staan in die eerste sin.`),
    k(1, `Hoe laat begin die pret-hardloop?`, `08:00`, [`07:00`, `09:00`, `10:30`], `Begin: 08:00.`),
    k(2, `Hoeveel kos dit om aan die pret-hardloop deel te neem?`, `R20 per leerder`, [`R30 per gesin`, `R60 per leerder`, `Dit is gratis`], `Koste: R20.`),
    k(2, `Wat is by die R20 ingesluit?`, `'n Bottel water`, [`'n T-hemp`, `'n Medalje`, `'n Pakkie vrugte`], `Dit staan tussen hakies.`),
    k(2, `Op watter dag sluit inskrywings?`, `Vrydag 6 Junie`, [`Saterdag 14 Junie`, `Donderdag 5 Junie`, `Maandag 9 Junie`], `Inskrywings sluit Vrydag 6 Junie.`),
    k(2, `Hoe ver hardloop graad 6 en 7?`, `5 km`, [`2 km`, `10 km`, `1 km`], `Die roetes word per graad gegee.`),
    k(2, `Wat is die weer vir Vrydag in Kaapstad?`, `Koel en wolkig met reën teen die aand`, [`Warm en helder met 'n sagte bries`, `Winderig en droog met baie son`, `Mistig en sonder enige wolke of reën`], `Vrydag se verslag.`),
    k(2, `Wat is die toegangsfooi vir 'n kind van 10 by die wildtuin?`, `R30`, [`R60`, `R20`, `R90`], `Kinders onder 12 betaal R30.`),
    k(3, `Wat is die verskil tussen 'n kennisgewing en 'n brosjure?`, `'n Kennisgewing is kort en dringend; 'n brosjure verduidelik meer.`, [`Daar is geen verskil tussen die twee soorte tekste nie.`, `'n Kennisgewing is altyd langer as 'n brosjure oor 'n plek.`, `'n Brosjure het nooit prente of kaarte of kleure nie.`], `Brosjures verduidelik meer.`),
    k(3, `Wie sou die kennisgewing van die pret-hardloop die meeste interesseer?`, `Leerders en hul ouers`, [`Net die skoolhoof`, `Toeriste`, `Mense wat 'n kar wil koop`], `Dit is vir die skool se teikengroep.`),
    k(3, `Wat is die laaste ingangstyd by die wildtuin?`, `16:00`, [`07:00`, `17:00`, `15:00`], `Die brosjure sê "laaste ingang 16:00".`),
    k(3, `Hoeveel betaal 'n volwassene en 'n kind van 8 saam by die wildtuin?`, `R90`, [`R60`, `R120`, `R30`], `R60 + R30 = R90.`),
    k(3, `Watter weer sal die beste wees vir 'n stap op Saterdag?`, `Helder en windstil`, [`Koel en wolkig`, `Matige suidoostewind`, `Reën teen die aand`], `Saterdag is helder en windstil.`),
    k(4, `Wat is die laagste temperatuur wat vir die naweek voorspel is?`, `12 °C`, [`14 °C`, `15 °C`, `19 °C`], `Saterdag begin by 12 °C.`),
    k(4, `Hoekom staan "Geen fietse op die roete" in die kennisgewing?`, `Dit is 'n reël vir die veiligheid van die hardlopers.`, [`Fietse is te duur om op skoolgrond te gebruik.`, `Dit is 'n grap wat bedoel is om die kinders te laat lag.`, `Dit beskryf hoe lank die roete vir die wedloop is.`], `Reëls hou almal veilig.`),
    k(4, `Hoekom word kernwoorde en getalle in kennisgewings dikwels vet gedruk?`, `Sodat die leser dit vinnig kan sien en onthou`, [`Omdat hulle die belangrikste woorde in die woordeboek is`, `Omdat die drukker 'n fout gemaak het`, `Omdat dit mooi lyk, maar niks beteken nie`], `Dit help met soeklees.`),
    k(4, `Wat is 'n goeie plek vir 'n pamflet oor 'n nuwe fietswinkel?`, `By 'n sportwinkel en 'n fietsryklub`, [`In 'n skeepsroete naby die hawe waar bote vaar`, `Op 'n bakstoof in die kombuis van 'n restaurant`, `In 'n kerkboek wat net Sondae gebruik word`], `Die teikengroep ry fiets.`),
    k(4, `Die brosjure sê: "Neem asseblief jou eie water saam." Watter soort sin is dit?`, `'n Beleefde bevel`, [`'n Vraag`, `'n Uitroep van blydskap`, `'n Gedig`], `Dit is 'n opdrag met "asseblief".`),
    k(5, `'n Kennisgewing sê net: "Geen toegang." Wat ontbreek?`, `Waar dit geld, vir wie en hoekom`, [`Die naam van die skrywer en sy adres`, `'n Prent van die skool en sy gronde`, `Die prys van die kaartjie vir die toegang`], `Kennisgewings moet volledig wees.`),
    k(5, `Hoekom gebruik waarskuwingskennisgewings dikwels rooi?`, `Rooi trek aandag en dui op gevaar.`, [`Rooi is goedkoper as al die ander kleure.`, `Rooi is die skool se amptelike kleur oral.`, `Rooi maak die letters groter as die res.`], `Kleur is deel van die boodskap.`),
    k(5, `'n Kind wil weet of sy 6-jarige boetie by die wildtuin gratis ingaan. Wat moet sy doen?`, `Die toegangsfooi vir kinders onder 12 opsoek.`, [`Die weerverslag vir die naweek in Kaapstad lees.`, `Die uurrooster van die wildtuin deeglik bestudeer.`, `Die lengte van die roete in kilometers uitreken.`], `Hy betaal R30; dit is nie gratis nie.`),
    k(5, `Die kennisgewing sluit die inskrywings op Vrydag 6 Junie en die wedloop is Saterdag 14 Junie. Hoeveel dae tussen sluitingsdatum en wedloop?`, `8 dae`, [`7 dae`, `9 dae`, `6 dae`], `Van 6 Junie tot 14 Junie is 8 dae.`),
  ],
};

// ───────────────────────── Unit 9: hoofgedagtes en notas ─────────────────────────

const KOPKAART = `
<rect width="400" height="300" fill="#fffaf0"/>
<g stroke="${S}" stroke-width="2" fill="none"><path d="M200 150L90 70M200 150L310 70M200 150L90 235M200 150L310 235"/></g>
<ellipse cx="200" cy="150" rx="62" ry="34" fill="#ffd27a" stroke="${S}" stroke-width="2"/>
<ellipse cx="90" cy="65" rx="55" ry="26" fill="#d9ecff" stroke="${S}" stroke-width="2"/>
<ellipse cx="310" cy="65" rx="55" ry="26" fill="#dff5d4" stroke="${S}" stroke-width="2"/>
<ellipse cx="90" cy="238" rx="55" ry="26" fill="#ffd9d9" stroke="${S}" stroke-width="2"/>
<ellipse cx="310" cy="238" rx="55" ry="26" fill="#e9d9ff" stroke="${S}" stroke-width="2"/>`;

const U9: Unit = {
  id: 'afrikaans-lees-hoofgedagtes-notas',
  title: B(`Hoofgedagtes, notas en opsomming`, `Main ideas, notes and summaries`),
  blurb: B(`Haal die kern uit 'n teks: hoofgedagte, ondersteunende besonderhede, kopkaart en opsomming.`, `Pull the core out of a text: main idea, supporting details, mind map and summary.`),
  pic: 'memo',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Main ideas, supporting details and note-making' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Making notes and summarising' },
    { grade: 6, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Summarising' },
  ],
  pages: [
    pg(`Die hoofgedagte`, `Elke paragraaf het 'n hoofgedagte: die een belangrikste ding wat die paragraaf sê. Die ondersteunende besonderhede is die feite en voorbeelde wat dit verduidelik.

Die hoofgedagte staan dikwels in die eerste of laaste sin (die kernsin). Om dit te vind, vra: "Waaroor gaan die hele paragraaf?"

Voorbeeld: "Die Karoo is 'n droë gebied. Daar val min reën. Die grond is rooi en klipperig. Plante moet met min water oorleef." Hoofgedagte: die Karoo is droog.`, 'bullseye'),
    pg(`Teks: Lewe in die Karoo`, `Die Karoo is 'n groot, droë gebied in die middel van Suid-Afrika. Daar val min reën, en die somers is baie warm. In die winter is dit snags koud en daar kan sneeu op die berge val.

Plante en diere in die Karoo het wonderlike maniere om te oorleef. Vetplante soos die vygie bêre water in hul blare. Die springbok kan lank sonder om te drink, omdat hy genoeg water uit sy kos kry.

Boere in die Karoo hou skaap aan, want skape kan van die lae bossies leef. Hulle gebruik windpompe om water uit die grond na dammetjies en drinkbakke te pomp.

Mense het die Karoo lief vir sy groot lug en sy sterre. Dis 'n plek vir stilte.`, 'desert', undefined,
      dg(KOPKAART, [
        ['kern', 200, 150, `Die Karoo`, `Die onderwerp staan in die middel van 'n kopkaart.`],
        ['weer', 90, 65, `Weer`, `Min reën, warm somers, koue winters.`],
        ['plant', 310, 65, `Plante en diere`, `Vetplante en springbokke wat met min water oorleef.`],
        ['boer', 90, 238, `Boere`, `Skaapboerdery en windpompe.`],
        ['mens', 310, 238, `Mense`, `Hulle hou van die lug, die sterre en die stilte.`],
      ])),
    pg(`Notas en die kopkaart`, `Notas is kort en bevat net kernwoorde, nie volledige sinne nie:

Karoo
• droog, min reën, warm somer, koue winter
• vetplante (water in blare)
• springbok (water uit kos)
• skaap, windpomp

'n Kopkaart (breinkaart) wys dieselfde in 'n prentjie: die onderwerp in die middel en die hooftakke daaromheen. Jy kan dit gebruik om te beplan of te leer.

Vra by elke tak: Wat is die hoofidee? Watter besonderhede pas daaronder?`, 'brain'),
    pg(`Die opsomming`, `'n Opsomming sê in jou eie, kort woorde wat die teks sê. Jy laat besonderhede uit en hou net die hoofgedagtes.

CAPS vra vir 'n opsomming van 40–50 woorde uit 'n teks van ongeveer 230 woorde (Graad 4), 50–60 woorde uit 250 (Graad 5) en 60–70 woorde uit 280 (Graad 6).

Stappe: 1. Lees die hele teks. 2. Onderstreep kernwoorde. 3. Skryf die hoofgedagte van elke paragraaf. 4. Verbind dit in jou eie woorde. 5. Tel die woorde.

'n Goeie opsomming het geen eie opinie en geen nuwe inligting nie.`, 'scissors'),
  ],
  asks: [
    k(1, `Wat is die hoofgedagte van 'n paragraaf?`, `Die belangrikste ding wat dit sê`, [`Die kleinste woord in die paragraaf`, `Die laaste punt van die teks`, `Die naam van die skrywer`], `Dit is waaroor die paragraaf gaan.`),
    k(1, `Wat doen ondersteunende besonderhede?`, `Hulle verduidelik die hoofgedagte met feite en voorbeelde.`, [`Hulle verander die onderwerp van die paragraaf heeltemal.`, `Hulle maak die paragraaf korter en minder interessant.`, `Hulle vervang die titel van die hele teks met 'n ander een.`], `Hulle ondersteun die kern.`),
    k(1, `Hoe skryf mens notas?`, `Met kernwoorde, nie volledige sinne nie`, [`In lang, volledige paragrawe met 'n slot`, `Net in hoofletters sonder enige leestekens`, `Net met prentjies en geen woorde nie`], `Notas is kort.`),
    k(1, `Waar staan die onderwerp in 'n kopkaart?`, `In die middel`, [`Heel onder aan die bladsy`, `Heel regs aan die kant`, `Heel bo in die hoek`], `Die takke begin by die middel.`),
    k(2, `Waarvoor gebruik die springbok water uit sy kos?`, `Om lank sonder drink te kan klaarkom`, [`Om sy hoorns baie vinnig te laat groei`, `Om vinniger te kan hardloop as 'n jagluiperd`, `Om sy bont 'n ander kleur te laat kry`], `Dit staan in die tweede paragraaf.`),
    k(2, `Waar bêre die vygie water?`, `In sy blare`, [`In sy wortels`, `In sy blom`, `In die sand`], `Vetplante bêre water in hul blare.`),
    k(2, `Waarom hou Karoo-boere skape aan?`, `Skape kan van die lae bossies leef.`, [`Skape drink in die Karoo nooit enige water nie.`, `Skape hou baie van sneeu op die berge.`, `Skape bou self die windpompe wat water haal.`], `Die derde paragraaf verduidelik dit.`),
    k(2, `Wat doen 'n windpomp in die Karoo?`, `Dit pomp water uit die grond.`, [`Dit maak elektrisiteit vir die huis.`, `Dit kuel die lug in die somer.`, `Dit mik na die sterre.`], `Dit is waarvoor boere dit gebruik.`),
    k(2, `Wat gebeur in die Karoo in die winter?`, `Dit is snags koud en daar kan sneeu op die berge val.`, [`Dit reën elke dag baie en al die vlaktes oorstroom dan.`, `Dit is dan baie warmer as in die somer in die gebied.`, `Die wind waai dag en nag sonder dat dit ophou.`], `Eerste paragraaf.`),
    k(2, `Wat is die hoofgedagte van die laaste paragraaf?`, `Mense het die Karoo se lug, sterre en stilte lief.`, [`Daar is baie skape en bokke in die hele Karoo-gebied.`, `Die Karoo is vol gevaar en maak almal bang vir die nag.`, `Dit reën baie in die winter oor die hele Karoo.`], `Die laaste sin vat dit saam.`),
    k(3, `Wat is die hoofgedagte van die tweede paragraaf?`, `Plante en diere het maniere om met min water te oorleef.`, [`Die springbok is die snelste en slimste dier in die land.`, `Die vygie het die groenste blare van al die plante hier.`, `Die Karoo het baie reën in die somer en in die winter.`], `Vetplante en springbokke is voorbeelde.`),
    k(3, `Watter een is 'n ondersteunende besonderheid van "Die Karoo is droog"?`, `Daar val min reën.`, [`Mense hou van die sterre.`, `Skape vreet bossies.`, `Daar is 'n berg in die weste.`], `Dit bewys die droogte.`),
    k(3, `Watter notas pas by paragraaf 3?`, `skaap, bossies, windpomp, water`, [`warm, koud, sneeu, reën, wind, winter`, `vetplant, vygie, blare, water, bêre`, `sterre, stilte, lug, stil, plek, mense`], `Dit is die kernwoorde van paragraaf drie.`),
    k(3, `Wat is 'n kopkaart?`, `'n Prent met die onderwerp in die middel en takke vir hoofidees`, [`'n Boek met hoofstukke, 'n inhoudsopgawe en 'n verklarende woordelys agter`, `'n Lys van woorde in alfabetiese volgorde, elk met sy betekenis daarby`, `'n Brief aan 'n vriend met 'n aanhef, 'n liggaam en 'n slot`], `Dit organiseer idees visueel.`),
    k(3, `Hoe lank moet 'n Graad 5-opsomming volgens CAPS wees?`, `50–60 woorde`, [`10–20 woorde`, `100–150 woorde`, `200–250 woorde`], `Die opsomming is baie korter as die teks.`),
    k(4, `Watter sin hoort NIE in 'n opsomming van die teks nie?`, `Ek dink die Karoo is die mooiste plek op aarde.`, [`Die Karoo is 'n baie droë gebied in die binneland.`, `Plante en diere oorleef met min water in die gebied.`, `Boere hou skape aan en gebruik windpompe vir water.`], `'n Opsomming bevat nie jou eie opinie nie.`),
    k(4, `Watter sin is die beste opsomming van die hele teks?`, `Die Karoo is droog, maar plante, diere en mense kan daar leef.`, [`Die Karoo het 'n springbok wat sy water uit sy kos haal en dit bêre.`, `Skape eet bossies in die Karoo en boere hou graag baie skape aan.`, `Mense hou van die sterre en die stilte in die groot Karoo-lug.`], `Dit bevat al die hoofgedagtes.`),
    k(4, `Hoekom moet 'n opsomming in jou eie woorde wees?`, `Dit wys dat jy die teks verstaan.`, [`Dit maak die opsomming langer.`, `Jy mag nie kopieer nie, want dit is lelik.`, `Die onderwyser lees dit nie.`], `Jy moet die idee verstaan om dit te herformuleer.`),
    k(4, `Die eerste sin van 'n paragraaf sê: "Die springbok is 'n slim dier." Die res gee drie voorbeelde. Wat is die hoofgedagte?`, `Die springbok is slim.`, [`Daar is drie voorbeelde.`, `Die springbok bly in die Karoo.`, `Die paragraaf het vier sinne.`], `Die kernsin is die hoofgedagte.`),
    k(4, `Watter stap kom eerste wanneer jy 'n opsomming maak?`, `Lees die hele teks.`, [`Tel die woorde.`, `Skryf die finale weergawe.`, `Teken 'n prentjie.`], `Jy moet eers verstaan.`),
    k(5, `Waarom is 'n kopkaart nuttig voordat jy 'n opstel skryf?`, `Dit organiseer jou idees in groepe.`, [`Dit vervang die opstel wat jy moet skryf.`, `Dit maak die opstel baie korter en gouer klaar.`, `Dit tel die woorde van die opstel vir jou.`], `Dit is beplanning.`),
    k(5, `'n Teks van 230 woorde moet in 45 woorde opgesom word. Hoe veel woorde word weggelaat ongeveer?`, `Omtrent 185 woorde`, [`Omtrent 45 woorde`, `Omtrent 275 woorde`, `Omtrent 100 woorde`], `230 − 45 = 185.`),
    k(5, `Watter opsomming van die Karoo-teks is te lank en bevat te veel besonderhede?`, `Dit noem elke plant, elke dier en elke boer se naam.`, [`Dit gee die hoofgedagtes in net drie kort en duidelike sinne.`, `Dit noem die droogte, die plante en die mense saam.`, `Dit bevat net die belangrikste idees van die hele teks daar.`], `Opsommings laat klein besonderhede uit.`),
    k(5, `Waarom is "Daar kan sneeu op die berge val" 'n besonderheid en nie 'n hoofgedagte nie?`, `Dit verduidelik net een deel van die winter.`, [`Dit is 'n kort sin wat net drie woorde het.`, `Dit is 'n vraag wat die leser moet beantwoord.`, `Dit is 'n titel wat bo-aan die teks staan.`], `Die hoofgedagte is die winter is koud.`),
  ],
};

// ───────────────────────── Unit 10: uitleg en ontwerp ─────────────────────────

const BLAD = `
<rect width="400" height="300" fill="#f0f0f0"/>
<rect x="40" y="10" width="320" height="280" fill="#fff" stroke="${S}" stroke-width="2"/>
<rect x="55" y="22" width="290" height="30" fill="#2b6cb0"/>
<rect x="55" y="60" width="180" height="14" fill="#7aa6e0"/>
<rect x="55" y="82" width="135" height="95" fill="#bfe3a4" stroke="${S}" stroke-width="2"/><circle cx="100" cy="115" r="14" fill="#ffe27a"/><path d="M55 177l45 -45l35 30l25 -20l30 35z" fill="#7bb36a"/>
<rect x="55" y="182" width="135" height="12" fill="#e0e0e0"/>
<g stroke="#999" stroke-width="5" stroke-linecap="round"><path d="M205 90h140M205 104h140M205 118h140M205 132h110M205 156h140M205 170h140M205 184h100"/></g>
<g stroke="#999" stroke-width="5" stroke-linecap="round"><path d="M55 214h135M55 228h135M55 242h100M205 214h140M205 228h140M205 242h90"/></g>
<rect x="205" y="196" width="140" height="8" fill="#ffd27a"/>`;

const U10: Unit = {
  id: 'afrikaans-lees-uitleg-ontwerp',
  title: B(`Uitleg en ontwerp van 'n teks`, `The layout and design of a text`),
  blurb: B(`Hoe help skrif, kleur, grootte en prente jou om te lees en te glo?`, `How do font, colour, size and pictures help you to read and to believe?`),
  pic: 'artist-palette',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Impact of layout and design features' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Layout and design: fonts, headings, captions' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Layout and design features' },
  ],
  pages: [
    pg(`Dele van 'n bladsy`, `Die uitleg van 'n bladsy help jou om vinnig te sien wat belangrik is.

• Die opskrif is groot en vet. Dit sê waaroor die artikel gaan.
• Die subopskrif is kleiner en verdeel die teks in dele.
• Kolomme verdeel die teks in smal stroke, soos in 'n koerant. Dit lees makliker.
• 'n Prent, foto of diagram wys iets wat woorde nie so goed kan sê nie.
• Die byskrif (onderskrif) staan by die prent en verduidelik dit.
• Wit ruimte laat die oog rus.`, 'newspaper', undefined,
      dg(BLAD, [
        ['kop', 200, 37, `Opskrif`, `Groot, vet en opvallend. Dit lees jy eerste.`],
        ['sub', 145, 67, `Subopskrif`, `Kleiner as die opskrif en verdeel die teks.`],
        ['prent', 122, 130, `Prent`, `Die prent trek aandag en wys die onderwerp.`],
        ['byskrif', 122, 188, `Byskrif`, `Die klein teks wat verduidelik wat die prent wys.`],
        ['kolom', 275, 130, `Kolom`, `'n Smal stuk teks wat maklik lees.`],
        ['uitlig', 275, 200, `Uitlig`, `'n Gekleurde streep wat 'n belangrike deel beklemtoon.`],
      ])),
    pg(`Skrif, grootte en kleur`, `Skriftipes (die vorm van die letters) het 'n doel:
• 'n Sierlike skrif pas by 'n uitnodiging.
• 'n Dik, groot skrif pas by 'n waarskuwing.
• Hoofletters kan klem lê, maar te veel is moeilik om te lees.

Skrifgrootte wys wat belangrik is: groot is belangrik, klein is detail.
Vet druk en kursiewe druk benadruk woorde.
Kleur laat aandag val en skep stemming: rooi vir gevaar, groen vir natuur, blou vir kalmte.

Goeie ontwerp is konsekwent en maak die teks leesbaar.`, 'artist-palette'),
    pg(`Ontwerp en oortuiging`, `Ontwerpers kies hul ontwerp met 'n doel.

'n Advertensie vir 'n drankie gebruik helder kleure en groot prente om dit lekker te laat lyk. 'n Inligtingsbladsy gebruik duidelike opskrifte en smal kolomme sodat die leser feite vinnig kan vind.

Daarom is dit slim om te vra: Wat probeer die ontwerp my laat voel? Wat sien ek eerste? Wat wil die ontwerper hê ek moet onthou?

Ontwerp kan help om te verstaan, maar dit kan jou ook beïnvloed.`, 'light-bulb'),
    pg(`Lyste, nommers en kolpunte`, `Lyste maak inligting maklik om te skandeer.
• Kolpunte (•) gebruik jy wanneer die volgorde nie saak maak nie.
• Nommers (1, 2, 3) gebruik jy wanneer die volgorde wel saak maak, soos by 'n resep.
• Kort frases werk beter as lang sinne.

Vergelyk: "Jy moet eers die deeg meng en dan, nadat dit gerys het, kan jy dit bak." met:
1. Meng die deeg.
2. Laat dit rys.
3. Bak dit.

Die tweede is makliker om vinnig te volg.`, 'clipboard'),
  ],
  asks: [
    k(1, `Wat is die opskrif van 'n artikel?`, `Die groot titel wat sê waaroor dit gaan`, [`Die laaste sin van die hele teks daar`, `Die naam van die drukker wat dit gedruk het`, `Die klein prentjie wat langsaan staan`], `Dit is die eerste ding wat jy sien.`),
    k(1, `Wat is 'n byskrif?`, `Die teks by 'n prent wat dit verduidelik`, [`Die titel van die koerant wat dit gedruk het`, `Die naam van die skrywer van die artikel`, `Die bladsynommer onderaan in die regterhoek`], `Dit staan by of onder die prent.`),
    k(1, `Wat doen kolomme in 'n koerant?`, `Hulle verdeel die teks in smal, maklik leesbare stroke.`, [`Hulle maak die prente groter as al die ander dele.`, `Hulle wys die datum van die uitgawe aan die leser.`, `Hulle verander die kleure van die woorde op die bladsy.`], `Smal lyne lees makliker.`),
    k(1, `Wanneer gebruik jy nommers in 'n lys?`, `As die volgorde saak maak`, [`As jy kleure wil mooi maak`, `As jy 'n storie vertel`, `As die lys baie kort is`], `Soos die stappe van 'n resep.`),
    k(2, `Waarvoor gebruik 'n ontwerper vet druk?`, `Om belangrike woorde te beklemtoon`, [`Om die teks langer te laat lyk as dit is`, `Om papier te bespaar wat anders sou mors`, `Om 'n fout in die teks aan te dui`], `Vet druk val op.`),
    k(2, `Watter kleur pas die beste by 'n waarskuwing oor gevaar?`, `Rooi`, [`Pers`, `Liggroen`, `Bruin`], `Rooi wys gevaar.`),
    k(2, `Wat is 'n subopskrif?`, `'n Kleiner opskrif wat die teks in dele verdeel`, [`Die titel van die hele boek wat op die voorblad staan`, `Die slotsin wat die artikel op die laaste bladsy kom afsluit`, `Die datum van die artikel wat in die hoek geskryf is`], `Dit staan onder die hoofopskrif.`),
    k(2, `Watter skrif sal die beste by 'n uitnodiging vir 'n troue pas?`, `'n Sierlike skrif`, [`'n Dik, harde skrif`, `Net hoofletters in rooi`, `'n Baie klein, saai skrif`], `Dit pas by 'n fyn geleentheid.`),
    k(2, `Wat wys groot letters in 'n opskrif?`, `Dat dit belangrik is`, [`Dat dit nie waar is nie`, `Dat dit lank is`, `Dat dit oud is`], `Grootte wys belangrikheid.`),
    k(2, `Waar sal jy kolpunte gebruik?`, `By 'n lys van dinge wat jy saam moet bring`, [`By die stappe van 'n resep wat gevolg moet word`, `By die opskrif van 'n boek se eerste hoofstuk`, `By 'n datum en tyd van 'n belangrike geleentheid`], `Die volgorde maak nie saak nie.`),
    k(3, `Waarom gebruik 'n advertensie vir 'n drankie helder kleure en groot prente?`, `Om die produk aantreklik te laat lyk`, [`Om die prys vir almal te verberg`, `Om die woorde langer te maak as nodig`, `Om die skrywer se naam te wys aan almal`], `Ontwerp oortuig.`),
    k(3, `Hoekom is te veel hoofletters moeilik om te lees?`, `Die woorde het almal dieselfde vorm en lyk dieselfde.`, [`Hoofletters is altyd kleiner as die gewone letters.`, `Hoofletters is altyd rooi gedruk, wat moeilik lees.`, `Hoofletters het geen klanke wat mens kan uitspreek nie.`], `Die woordvorm help ons lees.`),
    k(3, `Watter een is 'n goeie rede vir wit ruimte op 'n bladsy?`, `Dit laat die oog rus en help die leser om te fokus.`, [`Dit maak die bladsy baie duurder om te druk en te kopieer.`, `Dit is 'n fout wat die drukker per ongeluk gemaak het.`, `Dit wys dat die teks nog onvolledig en ongereed is.`], `Te veel in een ruimte verwar die leser.`),
    k(3, `Wat is die doel van 'n foto met 'n byskrif in 'n nuusartikel?`, `Om te wys en te verduidelik waaroor die artikel gaan`, [`Om die bladsy net met iets te vul sodat dit vol lyk`, `Om die koerant swaarder te laat voel in die hand`, `Om die titel van die artikel heeltemal te kan vervang`], `Prent en byskrif werk saam.`),
    k(3, `Hoekom is "1. Meng. 2. Laat rys. 3. Bak." makliker as 'n lang sin?`, `Die stappe is kort, genommer en in die regte volgorde.`, [`Dit is in 'n ander taal geskryf as die res.`, `Dit het geen werkwoorde wat 'n mens kan volg nie.`, `Dit is nie 'n resep nie, maar 'n liedjie.`], `Genommerde stappe is maklik om te volg.`),
    k(4, `'n Kennisgewing oor 'n lekkende pyp gebruik groot, vet, swart letters op geel. Wat wil die ontwerper hê?`, `Dat jy dit dadelik sien en goed op die inligting let`, [`Dat jy dit mooi vind en dit graag wil bewaar vir later`, `Dat jy dit wegsteek en nooit weer daarna kyk nie`, `Dat jy na iets heel anders aan die muur gaan kyk`], `Geel en swart trek aandag.`),
    k(4, `Waarom is konsekwente ontwerp (dieselfde skrif en kleure) in 'n boek belangrik?`, `Dit help die leser sien wat 'n opskrif en wat gewone teks is.`, [`Dit maak die boek goedkoper om in 'n groot hoeveelheid te druk.`, `Dit verander die storie in die boek van begin tot einde.`, `Dit laat die boek korter lyk as wat dit in werklikheid is.`], `Konsekwentheid is 'n gids.`),
    k(4, `Wat sien jy eerste in 'n goeie bladsyontwerp?`, `Die opskrif en die groot prent by die opskrif`, [`Die voetnota onderaan die bladsy se rand`, `Die fyn druk aan die einde van die teks`, `Die laaste sin van die laaste paragraaf`], `Dit is wat die ontwerper bedoel jy moet sien.`),
    k(4, `'n Ontwerper kies 'n groen agtergrond vir 'n bladsy oor natuurbewaring. Hoekom?`, `Groen laat dink aan plante en die natuur.`, [`Groen is die goedkoopste kleur om mee te druk.`, `Groen is 'n kleur wat jy skaars kan sien.`, `Groen beteken in die algemeen dat daar gevaar is.`], `Kleur skep verbande.`),
    k(4, `Hoekom is 'n kolpunt beter as 'n nommer vir 'n inkopielys?`, `Die volgorde van die items maak nie saak nie.`, [`Kolpunte is groter en opvallender as nommers.`, `Nommers is by wet verbode op 'n inkopielys.`, `Kolpunte het 'n kleur wat jy kan sien.`], `Jy koop in enige volgorde.`),
    k(5, `Twee advertensies verkoop dieselfde sjokolade. Die een het 'n groot foto en min woorde; die ander het 'n groot prysaanduiding. Wie is die teikengroep van die tweede?`, `Mense wat op prys let`, [`Mense wat nie kan lees nie`, `Mense wat net foto's hou`, `Kinders onder 3`], `Die prys is die verkoopspunt.`),
    k(5, `Hoe kan ontwerp jou mislei?`, `Mooi prente kan swak inligting laat goed lyk.`, [`Ontwerp kan 'n leser nooit mislei of beïnvloed nie.`, `Prente maak die waarheid altyd duideliker en eerliker.`, `Kleur het geen uitwerking op wat ons glo nie.`], `Kritiese kykers vra altyd wat ontbreek.`),
    k(5, `'n Koerant het 'n foto van 'n groot skare, met die byskrif "Skoolhoof word met groot vreugde verwelkom". Die foto wys net 'n klein groepie. Wat sê dit?`, `Die byskrif is dalk oordrewe en nie soos die foto lyk nie.`, [`Die foto is die enigste fout wat in die hele koerant voorkom.`, `Die skare is te klein vir 'n skool van daardie grootte in die dorp.`, `Die koerant het in die geheel geen redakteur wat dit nasien nie.`], `Kritiese kyk vergelyk prent en woord.`),
    k(5, `Waarom gebruik 'n brosjure oor 'n wildtuin groot foto's van diere?`, `Dit lok toeriste deur te wys wat hulle kan sien.`, [`Dit versteek die prys van die toegang vir almal.`, `Dit is die enigste inligting wat jy in die brosjure kry.`, `Dit wys dat die wildtuin baie klein en onbelangrik is.`], `Die foto's verkoop die ervaring.`),
  ],
};

// ───────────────────────── Unit 11: 'n gedig lees en verstaan ─────────────────────────

const WINDPOMP = `
<rect width="400" height="300" fill="#fbe9c9"/>
<circle cx="330" cy="55" r="28" fill="#ffd34d" stroke="${S}" stroke-width="2"/>
<rect x="0" y="240" width="400" height="60" fill="#d9b784" stroke="${S}" stroke-width="2"/>
<path d="M180 240L200 120L220 240M190 200h20M185 220h30" fill="none" stroke="${S}" stroke-width="4"/>
<g fill="#b8c4d0" stroke="${S}" stroke-width="2"><polygon points="200,120 160,95 168,86"/><polygon points="200,120 240,95 232,86"/><polygon points="200,120 160,145 168,154"/><polygon points="200,120 240,145 232,154"/><polygon points="200,120 195,70 205,70"/><polygon points="200,120 195,170 205,170"/></g>
<circle cx="200" cy="120" r="7" fill="#555" stroke="${S}" stroke-width="2"/>
<rect x="260" y="205" width="70" height="35" rx="4" fill="#9ec8f0" stroke="${S}" stroke-width="2"/>
<ellipse cx="60" cy="235" rx="22" ry="12" fill="#fff" stroke="${S}" stroke-width="2"/><circle cx="46" cy="225" r="8" fill="#fff" stroke="${S}" stroke-width="2"/>`;

const U11: Unit = {
  id: 'afrikaans-lees-gedig-begrip',
  title: B(`'n Gedig lees en verstaan`, `Reading and understanding a poem`),
  blurb: B(`Wat sê die gedig letterlik, waaroor gaan dit regtig en watter woorde skep die gevoel?`, `What does the poem say literally, what is it really about and which words create the feeling?`),
  pic: 'scroll',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry: literal meaning, theme and message' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry: word choice and images' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry' },
    { grade: 6, term: 4, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry' },
  ],
  pages: [
    pg(`Hoe lees jy 'n gedig?`, `'n Gedig sê baie in min woorde. Lees dit minstens drie keer:
1. Lees dit vir die klank en die ritme.
2. Lees dit vir die letterlike betekenis: Wat sê die woorde? Wie praat? Waar is dit?
3. Lees dit vir die dieper betekenis: Wat is die tema (waaroor dit werklik gaan) en die boodskap?

Die titel, die woordkeuse en die beelde help jou. Kyk ook na die rym, die herhaling en die reëlindeling (strofes).`, 'scroll'),
    pg(`Gedig: Die windpomp`, `Die windpomp draai in die Karoo-son,
sy arms is dun en lank.
Hy trek die water uit 'n koel, diep bron
en kry van die skape 'n stille dank.

Wanneer die wind in die aand gaan lê,
staan hy stil soos 'n wag.
Hy wag geduldig die hele nag
op die wind van 'n nuwe dag.`, 'wind-face', undefined,
      dg(WINDPOMP, [
        ['arms', 200, 120, `Die wiek`, `"Sy arms is dun en lank": die wieke draai in die wind.`],
        ['bron', 200, 232, `Die diep bron`, `Die water kom van diep onder die grond.`],
        ['tenk', 295, 220, `Die dam`, `Hier kom die water vir die skape uit.`],
        ['skaap', 60, 232, `Die skape`, `Hulle bedank die windpomp met hul "stille dank".`],
        ['son', 330, 55, `Die Karoo-son`, `Die warm son lê oor die hele toneel.`],
      ])),
    pg(`Letterlik en tema`, `Letterlike betekenis: Die gedig beskryf 'n windpomp in die Karoo. Hy draai in die wind, haal water uit die grond en staan stil as dit windstil is.

Tema: geduld en diens. Die windpomp dien die skape en wag geduldig vir nuwe wind.

Beelde en woordkeuse:
• "soos 'n wag" is 'n vergelyking.
• "sy arms" en "hy wag" is personifikasie: die windpomp word soos 'n mens beskryf.
• "stille dank" wys 'n sagte, dankbare sfeer.
• Die herhaling van "wag" in die tweede strofe wys hoe lank hy wag.`, 'thinking-face'),
    pg(`Rym, klank en ritme`, `Die rym staan aan die einde van reëls: lank / dank. Hulle vorm 'n rymskema. In strofe 2 rym "wag", "nag" en "dag".

Ritme is die slag van die lettergrepe. Klap saam terwyl jy lees. Waar is die sterk klanke?

Die woordkeuse maak die gevoel: sagte woorde soos "stil", "geduldig" en "koel" skep kalmte. Harde woorde sou 'n ander gevoel gee.

Vra altyd: Waarom het die digter juis hierdie woord gekies?`, 'musical-notes'),
  ],
  asks: [
    k(1, `Wat is die titel van die gedig?`, `Die windpomp`, [`Die Karoo-son`, `Die diep bron`, `Die skape se dank`], `Dit staan bo-aan.`),
    k(1, `In watter gebied speel die gedig af?`, `Die Karoo`, [`Die see`, `Die stad`, `Die Kruger-wildtuin`], `Die eerste reël sê dit.`),
    k(1, `Wat is 'n strofe?`, `'n Groepie reëls in 'n gedig`, [`'n Woord wat met 'n ander woord rym`, `Die titel van die gedig bo-aan`, `Die naam van die digter van die gedig`], `Die gedig het twee strofes.`),
    k(1, `Hoeveel strofes het die gedig?`, `Twee`, [`Een`, `Drie`, `Vier`], `Daar is twee groepies van vier reëls.`),
    k(2, `Waar kry die windpomp die water?`, `Uit 'n koel, diep bron`, [`Uit 'n wye, sterk rivier`, `Uit die reën wat uit wolke val`, `Uit 'n klein dam naby die huis`], `Strofe 1.`),
    k(2, `Wie bedank die windpomp?`, `Die skape`, [`Die boer`, `Die kinders`, `Die wind`], `Hulle gee "stille dank".`),
    k(2, `Wanneer staan die windpomp stil?`, `Wanneer die wind in die aand gaan lê`, [`Wanneer dit baie hard reën en donder`, `Wanneer die son bo-oor die berge uitkom`, `Wanneer al die skape in die kraal gaan slaap`], `Strofe 2.`),
    k(2, `Met wat word die windpomp in strofe 2 vergelyk?`, `'n Wag`, [`'n Boom`, `'n Skaap`, `'n Berg`], `"Soos 'n wag".`),
    k(2, `Watter woord rym met "lank"?`, `dank`, [`bron`, `lê`, `son`], `Lank en dank rym.`),
    k(2, `Watter woorde rym in strofe 2?`, `wag, nag, dag`, [`lê, wag`, `wind, aand`, `stil, geduldig`], `Die reëls 2, 3 en 4 eindig op rymwoorde.`),
    k(3, `"Sy arms is dun en lank." Waaroor praat die digter?`, `Die wieke van die windpomp`, [`Die skaapwagter se lang, dun arms`, `Die boer se arms wat water pomp`, `Die wind se arms wat die pomp stoot`], `Dit is personifikasie.`),
    k(3, `Wat is die tema van die gedig?`, `Geduld en diens`, [`Oorlog en vrede`, `Die skool en die skool se reëls`, `Die see en die golwe`], `Die windpomp dien en wag.`),
    k(3, `Watter figuur is "Hy wag geduldig die hele nag"?`, `Personifikasie`, [`Metafoor`, `Klanknabootsing`, `Alliterasie`], `'n Windpomp kan nie werklik wag nie, 'n mens kan.`),
    k(3, `Waarom is "soos 'n wag" 'n vergelyking?`, `Dit gebruik "soos" om twee dinge te vergelyk.`, [`Dit laat twee reëls aan die einde rym.`, `Dit herhaal 'n woord drie keer agtermekaar.`, `Dit noem 'n geluid wat 'n ding maak.`], `"Soos" of "nes" wys 'n vergelyking.`),
    k(3, `Wat beteken "stille dank"?`, `Dankbaarheid wat nie hardop gesê word nie`, [`Dankbaarheid wat met 'n harde geluid gewys word`, `Dankbaarheid wat met geld betaal word`, `Dankbaarheid wat net die boer aan die pomp wys`], `Die skape sê niks nie.`),
    k(4, `Hoekom is "stil" en "geduldig" goeie woorde vir hierdie gedig?`, `Hulle skep 'n kalm, vredige sfeer.`, [`Hulle maak die rym makliker.`, `Hulle maak die gedig harder.`, `Hulle wys dat die windpomp kwaad is.`], `Woordkeuse skep stemming.`),
    k(4, `Die laaste reël is "op die wind van 'n nuwe dag". Wat wil die digter sê?`, `Die windpomp hoop op nuwe wind en 'n nuwe begin.`, [`Die windpomp is stukkend en sal nooit weer draai.`, `Die dag is verby en die aand het gekom.`, `Die wind is te sterk en breek die wieke.`], `Dit wys hoop.`),
    k(4, `Hoe verander die stemming tussen strofe 1 en strofe 2?`, `Van bedrywig na rustig`, [`Van bang na baie bly en opgewonde`, `Van koud na warm en weer terug`, `Van hard na lui en traag in die aand`], `Eers werk hy, dan wag hy.`),
    k(4, `Waarom herhaal die digter die woord "wag"?`, `Om te wys hoe lank en geduldig die windpomp wag`, [`Omdat die digter 'n rymwoord kort gehad het`, `Omdat dit die enigste woord is wat hy ken`, `Omdat dit 'n skryffout is wat reggemaak moet word`], `Herhaling beklemtoon.`),
    k(4, `Watter woord in strofe 1 wys dat die water nie maklik bykom nie?`, `diep`, [`koel`, `stille`, `son`], `Hy moet dit uit 'n diep bron trek.`),
    k(5, `Waarom is 'n windpomp 'n goeie onderwerp vir 'n gedig oor geduld?`, `Hy werk en wag sonder om te kla.`, [`Hy is die grootste ding in die Karoo.`, `Hy is die eerste masjien wat gemaak is.`, `Hy is bang vir die skape.`], `Die digter sien menslike eienskappe in 'n ding.`),
    k(5, `Hoe sou die gedig anders voel as die digter "kreun" in plaas van "draai" gebruik?`, `Dit sou moeg en swaar klink.`, [`Dit sou vrolik klink.`, `Dit sou koud klink.`, `Dit sou presies dieselfde voel.`], `Woordkeuse verander die stemming.`),
    k(5, `Wat sou 'n goeie ander titel vir die gedig wees?`, `Geduld in die Karoo`, [`Die reënseisoen`, `Die stad in die nag`, `Die skoolbel`], `Dit pas by die tema.`),
    k(5, `'n Kind sê: "Die gedig gaan net oor water." Hoekom is dit nie die hele waarheid nie?`, `Dit gaan ook oor geduld en dankbaarheid.`, [`Dit gaan oor 'n mielie wat in 'n pot kook.`, `Daar is geen water in die hele gedig nie.`, `Die kind is nog te jonk om dit te lees.`], `Die letterlike en die tema is nie dieselfde nie.`),
  ],
};

export const UNITS_AFRIKAANS31: Unit[] = [U6, U7, U8, U9, U10, U11];
