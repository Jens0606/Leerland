// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 4-6): coverage units, part 5 (Skryf en aanbied: the structure of writing):
// oorredende skryfwerk, dialoog en toneel, kennisgewing/plakkaat/boodskap/kaartjie, hersien/redigeer/proeflees.
// Language course: lessons and questions are in Afrikaans ONLY (the same text sits in the `af` and `en` fields).
import { B, dg, k, pg } from './afrikaans-helpers';
import type { Unit } from './kit';

const S = '#333';

// ───────────────────────── Unit 22: oorredende skryfwerk ─────────────────────────

const TAFEL = `
<rect width="400" height="300" fill="#f6f9ff"/>
<rect x="40" y="70" width="320" height="40" rx="8" fill="#ffd27a" stroke="${S}" stroke-width="2"/>
<rect x="70" y="110" width="30" height="130" fill="#b98a5a" stroke="${S}" stroke-width="2"/><rect x="185" y="110" width="30" height="130" fill="#b98a5a" stroke="${S}" stroke-width="2"/><rect x="300" y="110" width="30" height="130" fill="#b98a5a" stroke="${S}" stroke-width="2"/>
<rect x="20" y="240" width="360" height="30" rx="6" fill="#dff5d4" stroke="${S}" stroke-width="2"/>
<g stroke="#999" stroke-width="5" stroke-linecap="round"><path d="M70 90h260"/></g>
<polygon points="200,15 180,60 220,60" fill="#ff8f8f" stroke="${S}" stroke-width="2"/>`;

const U22: Unit = {
  id: 'afrikaans-skryf-oorredend',
  title: B(`Skryf: oorredende tekste en kort toesprake`, `Writing: persuasive texts and short speeches`),
  blurb: B(`Bou 'n stelling met argumente soos 'n tafel met drie bene, en sluit af met 'n oproep.`, `Build a claim with arguments like a table with three legs, and end with a call to action.`),
  pic: 'megaphone',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Persuasive text and short speeches' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Persuasive text' },
  ],
  pages: [
    pg(`Die struktuur van oorreding`, `'n Oorredende teks wil die leser oortuig. Dit het gewoonlik vier dele:
1. Inleiding: jou stelling (standpunt) in een duidelike sin.
2. Argumente: twee of drie redes met bewyse of voorbeelde.
3. Teenargument: jy erken wat die ander kant sê en antwoord daarop.
4. Slot: jy herhaal jou stelling en doen 'n oproep tot aksie.

Dink aan 'n tafel: die blad is die stelling en die bene is die argumente. Sonder bene val die blad.`, 'megaphone', undefined,
      dg(TAFEL, [
        ['blad', 200, 90, `Die stelling`, `Jou standpunt: wat jy wil hê die leser moet glo.`],
        ['been1', 85, 175, `Argument 1`, `Die eerste rede, met 'n voorbeeld.`],
        ['been2', 200, 175, `Argument 2`, `Die tweede rede, met bewys.`],
        ['been3', 315, 175, `Argument 3`, `Die derde rede, die sterkste een.`],
        ['slot', 200, 36, `Die oproep`, `Wat jy wil hê die leser moet doen.`],
      ])),
    pg(`Modelparagraaf`, `Stelling: Ons skool moet elke dag 'n leeskwartier hê.

Eerstens verbeter lees jou woordeskat, want jy ontmoet elke dag nuwe woorde. Tweedens help dit jou konsentreer, omdat jy 'n kwartier lank stil by een ding bly. Boonop is dit lekker: jy kan jou eie storie kies.

Party sal sê daar is nie tyd nie. Dit is waar dat ons rooster vol is, maar 'n kwartier is net 'n klein deel van die dag.

Daarom vra ek julle: Laat ons dit probeer, en kyk hoeveel beter ons leer.`, 'books'),
    pg(`Sterk en swak argumente`, `'n Sterk argument het 'n rede en 'n bewys:
• "Lees verbeter woordeskat, want jy ontmoet nuwe woorde." (rede)
• "Kinders wat lees, skryf gewoonlik beter stories." (bewys of voorbeeld)

Swak argumente kan jy maklik herken:
• "Almal weet dat dit reg is." (niemand het dit bewys nie)
• "Wie dit nie glo nie, is dom." (aanval op mense, nie op die saak nie)
• "Dit is die beste ding ooit." (oordrywing)

Goeie skrywers is eerlik en beleef.`, 'balance-scale'),
    pg(`Taal en lengte`, `Verbindingswoorde help jou argumente vloei: eerstens, tweedens, boonop, daarom, hoewel, ten slotte.

Gevoelstaal werk, maar gebruik dit spaarsaam: "Ons verdien beter" is sterker as tien uitroeptekens.

CAPS vra vir opstelle van ongeveer 100–120 woorde in Graad 4, 120–140 in Graad 5 en 140–150 in Graad 6. Vir 'n kort toespraak is een paragraaf per deel (inleiding, drie argumente, slot) genoeg.

Beplan met 'n kopkaart: stelling in die middel, argumente as takke.`, 'memo'),
  ],
  asks: [
    k(1, `Wat is 'n stelling in 'n oorredende teks?`, `Jou standpunt in een duidelike sin`, [`Die lys van almal wat verskil van jou`, `Die laaste woord van die hele teks`, `Die titel van 'n gedig oor die saak`], `Dit is wat jy wil hê die leser moet glo.`),
    k(1, `Hoeveel argumente is 'n goeie getal vir 'n kort oorredende teks?`, `Twee of drie`, [`Presies een of twee`, `Meer as vyftien`, `Presies nul`], `Twee of drie is genoeg.`),
    k(1, `Wat is 'n argument?`, `'n Rede waarom jou stelling reg is`, [`'n Gesprek tussen twee mense in 'n boek`, `'n Prent by 'n gedig op 'n bladsy`, `'n Woord wat jy nie ken in 'n sin nie`], `Dit ondersteun die stelling.`),
    k(1, `Wat is 'n oproep tot aksie?`, `Wat jy wil hê die leser moet doen`, [`Wat jy gister saam met jou vriende gedoen het`, `Waar jy gebore is en waar jy woon`, `Hoe oud die skrywer van die teks is`], `Dit staan gewoonlik in die slot.`),
    k(2, `Waarmee begin die modelparagraaf?`, `Met die stelling oor 'n leeskwartier`, [`Met 'n gedig oor die skool en die kinders`, `Met 'n lys van almal se name in die klas`, `Met die skoolhoof se naam en sy adres`], `Die stelling kom eerste.`),
    k(2, `Watter verbindingswoord begin die eerste argument?`, `Eerstens`, [`Tweedens`, `Ten slotte`, `Boonop`], `Eerstens sit die eerste argument in.`),
    k(2, `Watter rede gee die teks vir "lees verbeter woordeskat"?`, `Jy ontmoet nuwe woorde.`, [`Jy lees baie vinnig.`, `Jy kry 'n prys daarvoor.`, `Jy leer van 'n onderwyser.`], `Dit is die rede wat die teks noem.`),
    k(2, `Wat doen die woord "Boonop"?`, `Dit voeg nog 'n rede by`, [`Dit begin die slot`, `Dit wys 'n teenstelling`, `Dit stel 'n vraag`], `Boonop beteken verder.`),
    k(2, `Watter deel erken wat die ander kant sê?`, `Die teenargument`, [`Die titel`, `Die handtekening`, `Die datum`], `Dit wys dat jy eerlik is.`),
    k(2, `Watter sin is 'n swak argument?`, `Almal weet dat dit reg is.`, [`Lees verbeter woordeskat, want jy ontmoet nuwe woorde.`, `Kinders wat lees skryf gewoonlik beter.`, `Stilte help jou konsentreer.`], `Niemand het dit bewys nie.`),
    k(3, `Hoekom is "Wie dit nie glo nie, is dom" swak?`, `Dit val mense aan in plaas van die saak.`, [`Dit is te kort om enigiets te bewys.`, `Dit bevat 'n spelfout in die eerste woord.`, `Dit is 'n vraag wat 'n antwoord soek.`], `Dit is nie 'n argument nie.`),
    k(3, `Watter sin gee 'n bewys of voorbeeld?`, `Kinders wat lees, skryf gewoonlik beter stories.`, [`Dit is die beste ding op aarde, dit weet almal van.`, `Almal hou daarvan en dit is dus waar en reg.`, `Dit klink net baie goed vir my, so ek glo dit.`], `Dit lyk soos 'n feit wat jy kan toets.`),
    k(3, `Wat is 'n teenargument?`, `Wat die ander kant sê, met jou antwoord daarop`, [`'n Argument wat niemand regtig kan verstaan of volg nie`, `'n Sin sonder 'n werkwoord in die slot van die teks`, `'n Slotsin met 'n prent daarby wat gedruk is`], `Jy antwoord eerlik op die ander mening.`),
    k(3, `Watter woord pas die beste in die slot?`, `Daarom`, [`Eerstens`, `Tweedens`, `Boonop`], `Daarom lei 'n gevolgtrekking in.`),
    k(3, `Hoe lank is 'n Graad 5-opstel volgens CAPS?`, `Ongeveer 120–140 woorde`, [`Ongeveer 20–40 woorde`, `Ongeveer 400–500 woorde`, `Net een sin`], `Dit is die CAPS-lengte.`),
    k(4, `Watter stelling is die beste vir 'n oorredende teks oor afval?`, `Ons moet ons skool se afval skei.`, [`Afval is 'n slegte ding.`, `Hoekom is afval so vuil?`, `Afval kom in verskillende kleure voor.`], `Dit is 'n duidelike opdrag en standpunt.`),
    k(4, `Die slot van 'n oorredende teks moet ...`, `die stelling herhaal en tot aksie oproep`, [`'n nuwe argument begin sonder 'n slot`, `net die titel herhaal`, `'n storie vertel wat niks met die onderwerp te doen het nie`], `Dit rond die betoog af.`),
    k(4, `Watter argument is die sterkste?`, `Fietsry hou jou fiks, en dit maak minder verkeer in die dorp.`, [`Fietse is die beste ding wat daar is, almal weet dit al lank.`, `Wie nie fietsry nie, is lui en wil niks vir homself doen nie.`, `Fietse is gewoon baie mooi en kom in baie kleure en vorms voor.`], `Dit het twee duidelike redes.`),
    k(4, `Hoekom is oordrywing soos "die beste ding ooit" gevaarlik in 'n argument?`, `Die leser sal nie jou ander woorde glo nie.`, [`Dit maak die teks korter en dus vinniger klaar.`, `Dit is 'n tussenwerpsel en nie 'n argument nie.`, `Dit verander die titel van die hele teks.`], `Eerlikheid wen vertroue.`),
    k(4, `Watter deel van die tafelbeeld is die argumente?`, `Die bene`, [`Die tafelblad`, `Die vloer`, `Die kleed`], `Die bene dra die stelling.`),
    k(5, `Jy wil jou ouers oortuig dat die skool 'n biblioteek moet hê. Watter twee argumente pas?`, `Boeke verbeter lees, en dit gee kinders 'n stil plek om te leer.`, [`Boeke is swaar en die vloer van die skool is groen en nat.`, `Almal hou van biblioteke, daarom is dit sommer reg en ook waar.`, `Die skool het 'n biblioteek nodig, want dit is baie nodig.`], `Redes wat verskil en iets bewys.`),
    k(5, `Waarom noem 'n goeie skrywer eers wat die ander kant sê?`, `Dit wys dat hy eerlik is en maak sy argument sterker.`, [`Dit maak die teks langer sonder dat dit iets by voeg.`, `Dit wys dat hy nie heeltemal seker is van sy saak nie.`, `Dit is 'n reël van die woordeboek wat jy moet volg.`], `Teenargumente bou vertroue.`),
    k(5, `Wat moet jy as eerste doen voor jy begin skryf?`, `Beplan met 'n kopkaart: stelling en argumente`, [`Die slot skryf, want dit is die belangrikste`, `Die titel van 'n boek kies en dit onthou`, `Die opstel netjies afskryf in jou beste skrif`], `Beplanning kom voor die eerste weergawe.`),
    k(5, `Watter sin hoort in die slot van 'n teks oor 'n leeskwartier?`, `Laat ons dus saam 'n leeskwartier begin.`, [`Eerstens verbeter lees die woordeskat van almal.`, `Party sê daar is nie genoeg tyd daarvoor nie.`, `Die skool het ses honderd leerders in totaal.`], `Die slot doen 'n oproep.`),
  ],
};

// ───────────────────────── Unit 23: dialoog en kort toneel skryf ─────────────────────────

const SKRIPBLAD = `
<rect width="400" height="300" fill="#f7f3ff"/>
<rect x="40" y="10" width="320" height="280" rx="6" fill="#fff" stroke="${S}" stroke-width="2"/>
<rect x="60" y="24" width="140" height="14" fill="#2b6cb0"/>
<rect x="60" y="48" width="260" height="10" fill="#e0d6f0"/>
<rect x="60" y="76" width="60" height="12" fill="#ffd27a"/><g stroke="#999" stroke-width="5" stroke-linecap="round"><path d="M130 82h190"/></g>
<rect x="60" y="106" width="150" height="12" fill="#c9e6f9" stroke="#7aa6e0"/>
<rect x="60" y="136" width="60" height="12" fill="#ffd27a"/><g stroke="#999" stroke-width="5" stroke-linecap="round"><path d="M130 142h160"/></g>
<rect x="60" y="166" width="60" height="12" fill="#ffb3b3"/><g stroke="#999" stroke-width="5" stroke-linecap="round"><path d="M130 172h120"/></g>
<rect x="60" y="196" width="170" height="12" fill="#c9e6f9" stroke="#7aa6e0"/>
<rect x="60" y="226" width="60" height="12" fill="#ffd27a"/><g stroke="#999" stroke-width="5" stroke-linecap="round"><path d="M130 232h170"/></g>`;

const U23: Unit = {
  id: 'afrikaans-skryf-toneel',
  title: B(`Skryf: dialoog en 'n kort toneel`, `Writing: dialogue and a short scene`),
  blurb: B(`Laat karakters praat: formaat, toneelaanwysings en 'n probleem wat opgelos word.`, `Let characters speak: format, stage directions and a problem that is solved.`),
  pic: 'performing-arts',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Dialogues and short plays' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Scenes and dialogue' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Dialogue and drama' },
  ],
  pages: [
    pg(`Die formaat van 'n toneel`, `'n Toneel word volgens vaste reëls geskryf:
1. Die titel en die plek ("Toneel 1: Die klaskamer").
2. Die personasie: wie in die toneel is.
3. Elke spreker kry 'n nuwe reël: Naam, dubbelpunt, dan wat hy sê. Geen aanhalingstekens nie.
4. Toneelaanwysings staan tussen hakies, in die teenwoordige tyd: (kyk uit die venster).

Skryf nooit "sê hy" in 'n toneel nie. Die toneelaanwysing wys hoe iemand praat.`, 'performing-arts', undefined,
      dg(SKRIPBLAD, [
        ['titel', 130, 31, `Titel en plek`, `Waar en waarvoor die toneel gaan.`],
        ['perso', 190, 53, `Personasie`, `Die karakters wat in die toneel optree.`],
        ['spreker', 90, 82, `Spreker se naam`, `Die naam staan links, met 'n dubbelpunt agter.`],
        ['aanwys', 135, 112, `Toneelaanwysing`, `Tussen hakies: wat die speler doen of hoe hy praat.`],
        ['dialoog', 210, 142, `Dialoog`, `Die woorde wat die karakter sê. Elke spreker op 'n nuwe reël.`],
      ])),
    pg(`Voorbeeld: Die verlore sambreel`, `Toneel 1: Die skoolhek, middag.
Personasie: Sipho (10, bekommerd), Lerato (10, geduldig), Juffrou Viljoen.

Sipho: (kyk om hom rond) My sambreel is weg! Dit reën amper.
Lerato: (sit haar hand op sy arm) Het jy dit in die klas gelos?
Sipho: (stil) Ek dink so. Maar die klas is toe.
Juffrou Viljoen: (kom aan met 'n sleutel) Ek hoor julle. Kom, ons gaan kyk.
Sipho: (glimlag) Dankie, juffrou!`, 'umbrella'),
    pg(`Dialoog met konflik`, `'n Goeie toneel het 'n probleem (konflik) wat in 'n begin, middel en einde opgelos word:
• begin: die probleem word bekend (Sipho se sambreel is weg);
• middel: die karakters probeer iets (Lerato vra, Sipho dink);
• einde: die probleem word opgelos (Juffrou help).

Elke karakter moet anders praat: Sipho is bekommerd, Lerato is geduldig. Korter sinne wys haas; lang sinne wys rustigheid.

Hou dit kort: sowat 60–80 woorde is genoeg vir 'n kort toneel.`, 'speech-balloon'),
    pg(`Van storie na toneel`, `Soms verander jy 'n storie in 'n toneel:
Storie: Sipho het sy sambreel verloor. "Ek is bekommerd," het hy gesê.
Toneel: Sipho: (bekommerd) Ek is bekommerd.

Let op: die verteller verdwyn. Wat in die storie 'n beskrywing is (hy was bekommerd), word 'n toneelaanwysing of 'n gesprek. Jy verander "het gesê" in 'n dubbelpunt en laat die aanhalingstekens weg.

Jy kan ook direkte rede (met aanhalingstekens) in indirekte rede verander, maar in 'n toneel gebruik jy die formaat.`, 'writing-hand'),
  ],
  asks: [
    k(1, `Hoe begin elke nuwe spreker se reël in 'n toneel?`, `Met sy naam, 'n dubbelpunt en wat hy sê`, [`Met aanhalingstekens en 'n komma daarna`, `Met 'n tussenwerpsel en 'n punt daarna`, `Met 'n nommer en 'n kommapunt daarna`], `Voorbeeld: Sipho: Ek is bekommerd.`),
    k(1, `Waar staan toneelaanwysings?`, `Tussen hakies`, [`Tussen aanhalingstekens`, `Aan die einde van die bladsy`, `Bo-aan as 'n opskrif`], `Dit lyk so: (kyk om).`),
    k(1, `Wat noem ons die lys karakters?`, `Die personasie`, [`Die slotsin van die toneel`, `Die rym van die gedig`, `Die voetnota onderaan`], `Dit staan voor die dialoog.`),
    k(1, `Wat is 'n konflik in 'n toneel?`, `Die probleem wat opgelos moet word`, [`Die datum van die toneel self en die plek`, `Die naam van die skrywer en sy skool`, `Die prys van die kaartjie by die deur`], `Daarom gebeur daar iets.`),
    k(2, `Waar speel die voorbeeldtoneel af?`, `By die skoolhek`, [`In die biblioteek`, `By die strand`, `In 'n winkel`], `Dit staan by die titel.`),
    k(2, `Wat het Sipho verloor?`, `Sy sambreel`, [`Sy sakgeld`, `Sy skoolsak`, `Sy hoed`], `Dit is die probleem.`),
    k(2, `Wie los die probleem op?`, `Juffrou Viljoen`, [`Lerato en Sipho saam`, `Mnr. Dlamini die oom`, `Die skoolhoof self`], `Sy het die sleutel.`),
    k(2, `Watter toneelaanwysing wys dat Lerato vriendelik is?`, `(sit haar hand op sy arm)`, [`(kyk om hom rond met groot oë)`, `(kom aan met 'n sleutel in haar hand)`, `(stil en met gebuigde kop)`], `Aanraking wys sorg.`),
    k(2, `In watter tyd skryf mens toneelaanwysings?`, `In die teenwoordige tyd`, [`In die verlede tyd`, `In die toekomende tyd`, `In enige tyd, dit maak nie saak nie`], `Die toneel gebeur nou.`),
    k(2, `Gebruik jy aanhalingstekens in 'n toneel?`, `Nee, die formaat wys wie praat`, [`Ja, altyd en by elke reël daarin`, `Net as dit 'n vraag of 'n uitroep is`, `Net by tussenwerpsels soos Ag en Sjoe`], `Die dubbelpunt vervang dit.`),
    k(3, `Watter reël is reg geformateer?`, `Lerato: (glimlag) Kom ons gaan kyk.`, [`"Kom ons gaan kyk," sê Lerato.`, `Lerato, kom ons gaan kyk glimlag.`, `Lerato glimlag en kom ons gaan kyk.`], `Naam, dubbelpunt, aanwysing, woorde.`),
    k(3, `Hoe skryf jy dit as 'n toneel: "Ek is bekommerd," het Sipho gesê.`, `Sipho: (bekommerd) Ek is bekommerd.`, [`"Sipho: Ek is bekommerd," het hy gesê.`, `Sipho het gesê dat hy bekommerd is.`, `(Sipho) bekommerd: ek is.`], `Die verteller word 'n aanwysing.`),
    k(3, `Wat is die begin van die konflik?`, `Sipho ontdek sy sambreel is weg.`, [`Die juffrou kom met 'n sleutel aan.`, `Sipho sê dankie vir die hulp.`, `Dit hou op reën en die son kom uit.`], `Dit is die probleem.`),
    k(3, `Watter woord pas by Lerato se karakter?`, `Geduldig`, [`Lui`, `Gierig`, `Ongeskik`], `Sy vra rustig vrae.`),
    k(3, `Wat is die einde van die toneel?`, `Die probleem word opgelos en Sipho is dankbaar.`, [`Die sambreel word verloor en niemand wil help nie.`, `Dit begin reën en almal word baie nat.`, `Almal gaan huis toe sonder enige plan nie.`], `Die einde los die probleem op.`),
    k(4, `Waarom gebruik die skrywer korter sinne vir Sipho?`, `Dit wys sy haas en bekommernis.`, [`Dit is 'n spelfout.`, `Dit is die reël van die formaat.`, `Dit wys dat hy kalm is.`], `Kort sinne is gejaag.`),
    k(4, `Watter een is 'n goeie toneelaanwysing vir iemand wat skaam is?`, `(kyk af en frommel aan sy hemp)`, [`(skree hard en spring op en af)`, `(sing 'n liedjie en klap sy hande)`, `(lag hardop en gooi sy sak neer)`], `Dit wys skaamte.`),
    k(4, `Hoekom is "het gesê" nie nodig in 'n toneel nie?`, `Die spreker se naam staan reeds voor sy woorde.`, [`Dit is 'n tussenwerpsel wat 'n uitroep wys in 'n sin.`, `Dit is te lank om in 'n toneel te pas, daarom.`, `Dit is verbode om dit in 'n toneel te skryf nie.`], `Die naam wys wie praat.`),
    k(4, `Watter sin hoort NIE in 'n toneelteks nie?`, `Sipho het bekommerd na die lug gekyk, want dit het gelyk of dit sou reën.`, [`Sipho: (kyk bekommerd na die lug) Dit gaan seker reën.`, `Lerato: (kyk na hom) Kom ons soek maar jou sambreel gou.`, `Juffrou: (kom aan) Wat is dan nou eintlik aan die gang?`], `'n Toneel het geen verteller nie.`),
    k(4, `Hoe lank is 'n kort toneel gewoonlik in 'n graad 4-taak?`, `Ongeveer 60–80 woorde`, [`Ongeveer 10 woorde lank`, `Ongeveer 600 woorde lank`, `Net een kort sin lank`], `Kort en bondig.`),
    k(5, `Jy verander 'n storie in 'n toneel. Wat doen jy met die verteller se woorde "Sy was bang"?`, `Jy maak dit 'n toneelaanwysing: (bewe).`, [`Jy los dit net so in die toneel staan.`, `Jy skryf dit in hoofletters en klein druk.`, `Jy skrap alles wat die verteller se woorde was.`], `Gevoelens word gewys.`),
    k(5, `Waarom help die personasie die gehoor?`, `Dit wys wie wie is voor die toneel begin.`, [`Dit gee die einde van die toneel reeds weg.`, `Dit is net versiering sonder 'n doel.`, `Dit maak die toneel net langer as nodig.`], `Dit stel karakters bekend.`),
    k(5, `Watter dialoog wys die beste konflik?`, `A: Ek wil dit hê. B: Maar dit is myne!`, [`A: Hallo. B: Hallo, hoe gaan dit met jou?`, `A: Dit is lekker. B: Ja, dit is baie lekker.`, `A: Goeiemôre. B: Goeiemôre, het jy goed geslaap?`], `Twee wense botsend.`),
    k(5, `Wat is die belangrikste doel van 'n goeie dialoog?`, `Dit wys karakter en bring die storie vorentoe.`, [`Dit vul die bladsy met baie woorde en reëls.`, `Dit herhaal die titel van die toneel in elke reël.`, `Dit gee die datum en die tyd van die toneel aan.`], `Elke reël moet iets doen.`),
  ],
};

// ───────────────────────── Unit 24: kennisgewing, plakkaat, boodskap en kaartjie skryf ─────────────────────────

const PLAKKAAT = `
<rect width="400" height="300" fill="#eef6ff"/>
<rect x="80" y="12" width="240" height="276" rx="8" fill="#fff" stroke="${S}" stroke-width="3"/>
<rect x="95" y="26" width="210" height="46" rx="6" fill="#ff6b6b"/>
<rect x="110" y="86" width="180" height="90" rx="8" fill="#bfe3a4" stroke="${S}" stroke-width="2"/><circle cx="160" cy="116" r="16" fill="#ffe27a"/><path d="M110 176l50 -45l40 30l30 -22l60 37z" fill="#7bb36a"/>
<rect x="125" y="188" width="150" height="14" rx="4" fill="#ffd27a"/>
<g stroke="#999" stroke-width="5" stroke-linecap="round"><path d="M105 220h190M105 236h190M105 252h120"/></g>
<rect x="105" y="266" width="140" height="10" fill="#c9e6f9"/>`;

const U24: Unit = {
  id: 'afrikaans-skryf-kennisgewing-plakkaat',
  title: B(`Skryf: kennisgewing, plakkaat, boodskap en kaartjie`, `Writing: notice, poster, message and card`),
  blurb: B(`Kort tekste met 'n doel: wat moet daarop staan, en wat kan jy weglaat?`, `Short texts with a purpose: what must be on them and what can you leave out?`),
  pic: 'envelope',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Notices, posters and messages' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Posters, notices and flyers' },
    { grade: 5, term: 4, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Greeting cards and messages' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Short transactional texts' },
  ],
  pages: [
    pg(`Die kennisgewing`, `'n Kennisgewing sê vir mense wat, wanneer en waar iets gebeur, kort en duidelik. Dit moet beantwoord:
• Wat? (die geleentheid of reël)
• Wanneer? (dag, datum, tyd)
• Waar? (plek)
• Vir wie? (teikengroep)
• Navrae? (naam en nommer)

Gebruik 'n duidelike opskrif (KENNISGEWING of die onderwerp). Los onnodige woorde uit. CAPS: kort tekste is 30–40 woorde in Graad 4, 40–60 in Graad 5 en 60–80 in Graad 6.`, 'pushpin'),
    pg(`Die plakkaat`, `'n Plakkaat moet mense dadelik aandag laat gee, uit die verte.

• 'n Groot, kort opskrif wat opval
• 'n Prent of foto
• 'n Slagspreuk of kort sin wat bly (bv. "Kom hardloop saam!")
• die belangrikste inligting: wat, wanneer, waar
• kontakbesonderhede, klein onder aan

Min woorde, groot letters en kleur. 'n Plakkaat word nie gelees nie, dit word gesien.`, 'framed-picture', undefined,
      dg(PLAKKAAT, [
        ['kop', 200, 50, `Opskrif`, `Groot en opvallend: die eerste ding wat jy sien.`],
        ['prent', 200, 130, `Prent`, `Wys waaroor dit gaan en trek aandag.`],
        ['slag', 200, 195, `Slagspreuk`, `'n Kort, onthoubare sin.`],
        ['info', 200, 236, `Inligting`, `Wat, wanneer en waar.`],
        ['kontak', 175, 271, `Kontak`, `Klein druk onder: wie om te bel.`],
      ])),
    pg(`Boodskap en nota`, `'n Boodskap of nota laat jy vir iemand wat nie daar is nie:
• Aan wie? (aanhef: Liewe Ma)
• Wat? (kort en duidelik)
• Van wie? (jou naam)
• Wanneer? (die tyd, as dit saak maak)

Voorbeeld: "Ma, ek is by Pieter se huis. Ek is om 5 uur terug. Sipho."

'n SMS is dieselfde: kort, duidelik en beleef. Jy kan afkortings gebruik, maar skryf nooit so dat die ontvanger dit nie verstaan nie.`, 'speech-balloon'),
    pg(`Die groetekaartjie`, `'n Groetekaartjie het gewoonlik:
• 'n aanhef: Liewe Ouma
• 'n wens: Baie geluk met jou verjaardag!
• 'n persoonlike sin: Ek hoop jy het 'n lekker dag.
• 'n afsluiting: Liefde van Lerato

Pas die taal by die persoon: vriendelik vir ouma, speels vir 'n maat. Die toon moet pas by die geleentheid: bly vir 'n verjaardag, ernstig by 'n sterfte.`, 'love-letter'),
  ],
  asks: [
    k(1, `Watter vrae moet 'n kennisgewing beantwoord?`, `Wat, wanneer en waar`, [`Wie, waarom en hoekom nie`, `Watter kleur, watter prys en hoeveel`, `Hoe oud, hoe groot en hoe ver`], `Dit is die kerninligting.`),
    k(1, `Hoe lank is 'n kort teks in Graad 5 volgens CAPS?`, `40–60 woorde`, [`4–6 woorde`, `400–600 woorde`, `1 sin`], `CAPS gee die lengte.`),
    k(1, `Wat is 'n slagspreuk?`, `'n Kort sin wat bly kleef`, [`'n Lang opstel van drie bladsye`, `'n Datum met 'n dag en maand`, `'n Naam van 'n bekende persoon`], `Dit is kort en onthoubaar.`),
    k(1, `Wat is die eerste ding wat jy op 'n plakkaat sien?`, `Die groot opskrif`, [`Die klein druk`, `Die telefoonnommer`, `Die laaste sin`], `Dit trek die oog.`),
    k(2, `Watter inligting ontbreek? "Kom na die fees, Saterdag om 10:00."`, `Waar dit is`, [`Wanneer dit is`, `Watter dag dit is`, `Hoe laat dit begin`], `Daar is geen plek nie.`),
    k(2, `Watter inligting ontbreek? "Kom na die fees by die skool om 10:00."`, `Die dag of datum`, [`Die plek van die fees`, `Die tyd van die fees`, `Die naam van die fees`], `Die dag staan nie daar nie.`),
    k(2, `Watter opskrif pas by 'n plakkaat vir 'n boekeverkoping?`, `BOEKE-VERKOPING: Alles R5!`, [`Die geskiedenis van papier`, `Bladsy 1`, `Ek skryf 'n storie`], `Kort, duidelik en lok aan.`),
    k(2, `Watter aanhef pas by 'n kaartjie aan jou ouma?`, `Liewe Ouma`, [`Aan die Direkteur`, `Geagte Heer`, `Dag, Mnr.`], `Dit is persoonlik en warm.`),
    k(2, `Wat moet by 'n nota vir jou ma staan?`, `Aan wie, wat, en van wie`, [`Net die datum en die tyd`, `Net jou naam en jou skool`, `Net 'n prent en 'n kleur`], `Dit moet volledig en kort wees.`),
    k(2, `Waarom is 'n plakkaat kort?`, `Mense moet dit vinnig sien en lees.`, [`Daar is te min papier om meer te druk.`, `Plakkate mag nie woorde bevat nie.`, `Die drukker maak dit altyd so kort.`], `Dit word gesien, nie lank gelees nie.`),
    k(3, `Watter nota is die beste?`, `Ma, ek is by Pieter. Ek is 5 uur terug. Sipho.`, [`Hallo, ek is nou weg en kom later weer terug huis toe.`, `Ek gaan nou, totsiens, doei vir nou en kom later.`, `Ma, ek is iewers anders en kom later vanaand.`], `Dit het wie, waar, wanneer.`),
    k(3, `Watter wens pas by 'n verjaardagkaartjie?`, `Baie geluk met jou verjaardag!`, [`Beterskap en sterkte!`, `Baie sterkte met die toets!`, `Veilige reis en lekker vakansie!`], `Dit pas by die geleentheid.`),
    k(3, `Hoekom moet jy die toon by die kaartjie laat pas?`, `Mense voel anders by verjaardae en by hartseer.`, [`Dit maak die kaartjie goedkoper om te koop vir almal.`, `Toon het niks met kaartjies te doen nie, glad niks.`, `Dit is net vir plakkate en skoolkennisgewings alleen.`], `Die gevoel moet pas.`),
    k(3, `Watter een is deel van 'n kennisgewing?`, `Kontaknommer vir navrae`, [`Die skrywer se gunsteling kos`, `'n Gedig`, `'n Storie`], `Mense wil weet wie om te bel.`),
    k(3, `Wat hoort NIE op 'n kennisgewing nie?`, `'n Lang storie oor die geskiedenis van die skool`, [`Die datum en die plek van die vergadering self`, `Die tyd en die sakelys van die vergadering self`, `Die naam en nommer vir navrae oor die vergadering`], `Dit moet kort wees.`),
    k(4, `'n Kennisgewing sê: "Vergadering Donderdag." Wat ontbreek?`, `Tyd, plek en vir wie dit is`, [`Die naam van die president en sy vrou`, `Die kleur van die papier`, `Net die handtekening van die skrywer`], `Dit is te min inligting.`),
    k(4, `Hoekom werk 'n slagspreuk goed op 'n plakkaat?`, `Dit is kort en bly in jou kop.`, [`Dit is lank en vol feite.`, `Dit is moeilik om uit die verte te lees.`, `Dit is net vir ouers en onderwysers bedoel.`], `Slagspreuke onthou jy.`),
    k(4, `Watter plakkaat is die beste ontwerp?`, `Een met 'n groot opskrif, 'n prent en kort inligting`, [`Een met baie klein letters en min kleur daarop gedruk`, `Een met net 'n lang paragraaf teks sonder 'n prent`, `Een sonder 'n opskrif of enige prent of kleur`], `Dit lees jy uit die verte.`),
    k(4, `Hoekom is "Kom saam hardloop!" 'n goeie slagspreuk vir 'n pret-hardloop?`, `Dit is kort, vriendelik en nooi die leser uit.`, [`Dit is 'n tussenwerpsel sonder enige betekenis hier.`, `Dit het baie woorde en moeilike sinne daarin.`, `Dit is 'n vraag oor die prys van kaartjies.`], `Dit lok mense.`),
    k(4, `Watter een is 'n SMS wat te vaag is?`, `Kom gou.`, [`Kom asseblief om 15:00 na die skool. Ek wag by die hek.`, `Ek is laat. Kan jy my om 17:00 by die winkel kry?`, `Die vergadering is Maandag om 09:00 in die saal.`], `Waarheen? Wanneer?`),
    k(5, `Jy moet 'n kennisgewing van 40 woorde skryf oor 'n boeksale. Watter beplanning help die meeste?`, `Eers skryf wat, wanneer, waar, vir wie neer.`, [`Begin met 'n lang storie oor boeke en skrywers.`, `Skryf alles neer wat jy van alle boeke ken.`, `Kies eers 'n baie lang titel vir die kennisgewing.`], `Die vrae gee die inhoud.`),
    k(5, `Waarom is die toon van 'n skoolkennisgewing formeler as dié van 'n SMS aan 'n maat?`, `Dit is vir baie mense en amptelik.`, [`Dit is vir een persoon en dus persoonlik.`, `Dit is 'n grap en nie ernstig nie.`, `Dit is nie belangrik nie.`], `Teikengroep bepaal register.`),
    k(5, `Jy ontwerp 'n plakkaat vir 'n skoolkonsert. Wat is die belangrikste eerste?`, `'n Opvallende opskrif met die dag en tyd`, [`Al die name van die kinders wat sing`, `Die geskiedenis van die skool en sy gronde`, `'n Lang beskrywing van elke lied wat gesing word`], `Dit is wat mense moet sien.`),
    k(5, `Watter sin is beter vir 'n kaartjie: "Ek hoop jy kry baie geskenke" of "Ek hoop jou dag is vol liefde en pret"?`, `Die tweede, want dit is persoonliker en minder materialisties.`, [`Die eerste, want geskenke is die belangrikste ding.`, `Albei is verkeerd en moet heeltemal vervang word.`, `Dit maak geen verskil of jy die een of ander kies.`], `Warm, persoonlike woorde.`),
  ],
};

// ───────────────────────── Unit 25: hersien, redigeer en proeflees ─────────────────────────

const PROSES = `
<rect width="400" height="300" fill="#f5fff5"/>
<g stroke="${S}" stroke-width="2">
<rect x="10" y="110" width="68" height="70" rx="10" fill="#ffd9d9"/><rect x="88" y="110" width="68" height="70" rx="10" fill="#ffe7a3"/><rect x="166" y="110" width="68" height="70" rx="10" fill="#dff5d4"/><rect x="244" y="110" width="68" height="70" rx="10" fill="#d9ecff"/><rect x="322" y="110" width="68" height="70" rx="10" fill="#e9d9ff"/>
</g>
<g fill="${S}"><polygon points="82,145 88,139 88,151"/><polygon points="160,145 166,139 166,151"/><polygon points="238,145 244,139 244,151"/><polygon points="316,145 322,139 322,151"/></g>
<g fill="#fff" stroke="${S}" stroke-width="2"><circle cx="44" cy="215" r="12"/><circle cx="122" cy="215" r="12"/><circle cx="200" cy="215" r="12"/><circle cx="278" cy="215" r="12"/><circle cx="356" cy="215" r="12"/></g>
<path d="M44 190v14M122 190v14M200 190v14M278 190v14M356 190v14" stroke="${S}" stroke-width="2"/>`;

const U25: Unit = {
  id: 'afrikaans-skryf-hersien-proeflees',
  title: B(`Hersien, redigeer en proeflees`, `Revise, edit and proofread`),
  blurb: B(`Van eerste weergawe tot netjiese finale teks: eers die idees, dan die foute.`, `From first draft to neat final text: first the ideas, then the mistakes.`),
  pic: 'pencil',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: The writing process: revise, edit, proofread' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: The writing process' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: The writing process' },
  ],
  pages: [
    pg(`Die skryfproses`, `Goeie skrywers skryf nie net een keer nie. Die proses het stappe:
1. Beplan: dinkskrum, kopkaart, doel en teikengroep.
2. Eerste weergawe: skryf al jou idees neer.
3. Hersien: verbeter die inhoud, volgorde, woordkeuse en sinne.
4. Redigeer: korrigeer spelling, grammatika en leestekens.
5. Proeflees en finale weergawe: lees nog een keer vir klein foute en skryf netjies oor.

Moet nie spelling regmaak voor jy die idees reggemaak het nie: dit is mors van tyd as jy die sin gaan skrap.`, 'pencil', undefined,
      dg(PROSES, [
        ['p1', 44, 145, `Beplan`, `Dinkskrum en kopkaart.`],
        ['p2', 122, 145, `Eerste weergawe`, `Skryf al die idees neer.`],
        ['p3', 200, 145, `Hersien`, `Inhoud, volgorde en woordkeuse.`],
        ['p4', 278, 145, `Redigeer`, `Spelling, grammatika en leestekens.`],
        ['p5', 356, 145, `Proeflees`, `Laaste kontrole van klein foute.`],
      ])),
    pg(`Hersien: die groot dinge`, `By hersiening vra jy:
• Het ek die doel bereik? (Is dit 'n goeie storie, brief of verslag?)
• Is die volgorde logies? (begin, middel, einde)
• Is daar sinne wat nie pas nie of wat ek kan skrap?
• Kan ek 'n beter woord kies? (nie "goed" nie, maar "uitstekend")
• Is my sinne en paragrawe gevarieer?

Hier verander jy die teks self: skrap, voeg by, skuif om.

Voorbeeld: "Ons het baie lekker gespeel. Dit was 'n goeie dag." Verbeter: "Ons het die hele middag in die rivier gespeel. Dit was 'n wonderlike dag."`, 'magnifying-glass-tilted-left'),
    pg(`Redigeer: die klein dinge`, `By redigering soek jy foute:
• Spelling: "kinders" nie "kinder's"; "hulle" nie "hulle's".
• Hoofletters: begin van 'n sin, name (Pieter, Kaapstad).
• Leestekens: 'n punt, vraagteken of komma wat ontbreek.
• Ontkenning: Hy het nie gekom nie. (twee keer nie)
• Woordorde: Gister het ek gehardloop.
• Tyd: bly in dieselfde tyd (verlede of hede).

Voorbeeld met foute: "gister het ek na die winkel gegaan en ek het nie geld gehad" (hoofletter, tweede nie, punt).
Reg: "Gister het ek na die winkel gegaan en ek het nie geld gehad nie."`, 'pencil'),
    pg(`Proeflees en die kontrolelys`, `Proeflees is die laaste kontrole. Lees stadig, soms hardop, en gebruik 'n vinger of 'n liniaal om reël vir reël te lees.

Gebruik 'n kontrolelys:
☐ Het elke sin 'n hoofletter en 'n punt?
☐ Is elke name met 'n hoofletter?
☐ Is die spelling reg? (gebruik 'n woordeboek)
☐ Is daar 'n nie ... nie waar nodig?
☐ Is die handskrif netjies en die bladsy skoon?

Laat ook iemand anders jou werk lees: nuwe oë sien foute wat jy mis.`, 'clipboard'),
  ],
  asks: [
    k(1, `Wat doen jy by hersiening?`, `Jy verbeter die inhoud, volgorde en woordkeuse.`, [`Jy tel net die woorde en skryf dit netjies oor.`, `Jy skryf net die titel oor met 'n nuwe pen.`, `Jy kies die papier waarop jy gaan skryf.`], `Hersien gaan oor die groot dinge.`),
    k(1, `Wat doen jy by redigering?`, `Jy korrigeer spelling, grammatika en leestekens.`, [`Jy kies die onderwerp van die opstel self.`, `Jy bedink net 'n lekker titel vir die teks.`, `Jy teken 'n prentjie by die teks as versiering daarby.`], `Redigeer gaan oor klein foute.`),
    k(1, `Wat is proeflees?`, `Die laaste kontrole vir klein foute`, [`Die eerste idee wat jy deur dink`, `Die titel wat jy aan die begin kies`, `Die keuse van 'n kleur vir die kantlyn`], `Dit kom heel laaste.`),
    k(1, `Watter stap kom eerste?`, `Beplan`, [`Proeflees`, `Redigeer`, `Hersien`], `Eers dink, dan skryf.`),
    k(2, `Waarmee begin 'n sin?`, `'n Hoofletter`, [`'n Komma`, `'n Kolpunt`, `'n Uitroepteken`], `Elke sin het 'n hoofletter.`),
    k(2, `Waarmee eindig 'n stelsin?`, `'n Punt`, [`'n Komma`, `'n Kolon`, `'n Streep`], `Stellings eindig met 'n punt.`),
    k(2, `Watter een is reg?`, `Hy het nie gekom nie.`, [`Hy het nie gekom.`, `Hy het gekom nie.`, `Hy nie het gekom nie.`], `Ons gebruik twee keer nie.`),
    k(2, `Watter naam het 'n hoofletter?`, `Kaapstad`, [`kaapstad`, `KAAPstad`, `kaapSTAD`], `Name het hoofletters.`),
    k(2, `Watter instrument help jou om spelling te kontroleer?`, `'n Woordeboek`, [`'n Liniaal om mee te meet`, `'n Passer vir sirkels`, `'n Gom om weg te vee`], `Dit wys die korrekte spelling.`),
    k(2, `Waarom lees mens jou werk hardop tydens proeflees?`, `Jy hoor foute wat jy nie sien nie.`, [`Dit is verpligtend deur die skool.`, `Dit maak die teks korter as dit was.`, `Dit verander die titel van die teks.`], `Ore vang foute.`),
    k(3, `"gister het ek gehardloop." Wat is die fout?`, `Die sin begin nie met 'n hoofletter nie.`, [`Daar is geen werkwoord in die sin nie.`, `Die woord "gehardloop" is 'n Engelse woord.`, `Die sin is te lank vir een reël.`], `Gister moet "Gister" wees.`),
    k(3, `"Sy het nie my boek gesien." Hoe maak jy dit reg?`, `Sy het nie my boek gesien nie.`, [`Sy het my boek nie gesien.`, `Sy nie het my boek gesien nie.`, `Sy het nie nie my boek gesien.`], `Die tweede nie kom aan die einde.`),
    k(3, `Watter sin is in dieselfde tyd?`, `Ek het gisteraand gelees en toe geslaap.`, [`Ek het gisteraand gelees en nou slaap ek al.`, `Ek lees gisteraand en sal later slaap.`, `Ek sal gelees het en dan slaap.`], `Albei werkwoorde is in die verlede tyd.`),
    k(3, `Watter woord is 'n beter keuse as "goed"?`, `uitstekend`, [`ook die goed`, `maar tog`, `en dan`], `Dit is 'n sterker, meer presiese woord.`),
    k(3, `Watter foutkategorie is "kinder's" in plaas van "kinders"?`, `Spelling`, [`Woordorde`, `Tyd`, `Sinsbou`], `Daar is geen afkappingsteken in die meervoud nie.`),
    k(4, `Wat moet jy EERS regmaak?`, `Die volgorde van die idees, dan die spelling`, [`Elke spelfout voor jy iets anders regmaak nie`, `Net die handskrif en die kantlyne van die bladsy`, `Net die titel van die opstel bo-aan die bladsy`], `Hersien eers, redigeer later.`),
    k(4, `"Ons het in die rivier gespeel en dit was goed." Watter verbetering is die beste?`, `Ons het die hele middag in die rivier gespeel en dit was wonderlik.`, [`Ons het gespeel in die rivier en dit was baie goed gewees daar nou.`, `Dit was baie goed en ons het in die rivier gespeel saam.`, `Ons het ons in die rivier gespeel, en dit was heel goed.`], `Presiese woorde en besonderhede.`),
    k(4, `Watter sin het twee foute?`, `gister het ek na die winkel gegaan en ek het nie geld gehad`, [`Gister het ek na die winkel gegaan met my ma.`, `Ek het geld gehad om 'n boek te koop vir my.`, `Die winkel was oop en almal was baie vriendelik.`], `Geen hoofletter en geen tweede nie.`),
    k(4, `Hoekom is dit nuttig dat iemand anders jou werk lees?`, `Hulle sien foute wat jy mis.`, [`Hulle skryf dit vir jou oor.`, `Dit tel die woorde van die opstel.`, `Dit verander die onderwerp van die opstel.`], `Nuwe oë help.`),
    k(4, `Wat doen die kontrolelys?`, `Dit herinner jou aan al die dinge om na te gaan.`, [`Dit skryf die hele opstel vir jou oor en gee dit.`, `Dit maak die opstel korter as wat dit was.`, `Dit kies al die woorde in die opstel vir jou.`], `Dit is 'n gids.`),
    k(5, `Watter paragraaf is beter geredigeer?`, `Die kinders speel buite. Hulle hardloop en lag.`, [`die kinders speel buite hulle hardloop en lag`, `Die kinders speel buite hulle hardloop en lag.`, `Die kinders speel buite. hulle hardloop en lag.`], `Hoofletters en punte.`),
    k(5, `Jy lees jou storie en sien dat een paragraaf glad nie by die res pas nie. Watter stap is dit?`, `Hersiening`, [`Redigering`, `Proeflees`, `Skoonskryf`], `Dit gaan oor inhoud en volgorde.`),
    k(5, `Jy sien dat jy "hulle's" geskryf het. Watter stap vang dit?`, `Redigering of proeflees`, [`Dinkskrum of beplanning`, `Die titel kies`, `Skoonskryf`], `Dit is 'n spelfout.`),
    k(5, `Hoekom gee die kontrolelys 'n vraag soos "Is daar 'n nie ... nie waar nodig?"`, `Dit is 'n tipiese fout in Afrikaans.`, [`Dit is 'n tussenwerpsel wat 'n uitroep wys.`, `Dit kom in alle tale ter wêreld voor.`, `Dit is glad nie 'n fout in Afrikaans nie.`], `Dubbele ontkenning is eie aan Afrikaans.`),
    k(5, `Watter gewoonte maak jou 'n beter skrywer?`, `Dit eers hersien, dan redigeer, dan proeflees`, [`Net een keer skryf en dadelik indien sonder te lees`, `Net die titel verander en dan dadelik klaar wees`, `Dit nooit weer lees nadat jy klaar geskryf het nie`], `Goeie skrywers werk in stappe.`),
  ],
};

export const UNITS_AFRIKAANS34: Unit[] = [U22, U23, U24, U25];
