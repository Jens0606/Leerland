// Deep course "afrikaans" (Afrikaans Huistaal, CAPS Gr 4-6): coverage units, part 1 (Lees en kyk: reading original texts on the screen):
// kortverhaal, dagboek, onderhoud, toneelteks, biografie.
// Language course: lessons and questions are in Afrikaans ONLY (the same text sits in the `af` and `en` fields).
import { B, dg, k, pg } from './afrikaans-helpers';
import type { Unit } from './kit';

const S = '#333';

// ───────────────────────── Unit 1: die kortverhaal lees ─────────────────────────

const SPRUIT = `
<rect width="400" height="300" fill="#dff1ff"/>
<circle cx="340" cy="45" r="24" fill="#ffe27a" stroke="${S}" stroke-width="2"/>
<rect x="0" y="130" width="400" height="30" fill="#bfe3a4" stroke="${S}" stroke-width="2"/>
<rect x="0" y="160" width="400" height="70" fill="#a77c52" stroke="${S}" stroke-width="2"/>
<path d="M0 175q30 -10 60 0t60 0t60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#7a5532" stroke-width="3"/>
<path d="M0 200q30 -10 60 0t60 0t60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#7a5532" stroke-width="3"/>
<rect x="0" y="230" width="400" height="70" fill="#bfe3a4" stroke="${S}" stroke-width="2"/>
<rect x="130" y="150" width="140" height="12" fill="#c9a06b" stroke="${S}" stroke-width="2"/>
<path d="M150 150v-22M190 150v-22M230 150v-22M258 150v-22M130 128h140" fill="none" stroke="${S}" stroke-width="2"/>
<rect x="20" y="85" width="60" height="45" fill="#ffd9a6" stroke="${S}" stroke-width="2"/><polygon points="14,85 50,55 86,85" fill="#d96b5f" stroke="${S}" stroke-width="2"/>
<rect x="310" y="80" width="70" height="50" fill="#f4e08a" stroke="${S}" stroke-width="2"/><polygon points="304,80 345,50 386,80" fill="#6a8fd8" stroke="${S}" stroke-width="2"/>
<rect x="300" y="245" width="70" height="28" rx="6" fill="#e89a4f" stroke="${S}" stroke-width="2"/><circle cx="315" cy="277" r="8" fill="#555" stroke="${S}" stroke-width="2"/><circle cx="355" cy="277" r="8" fill="#555" stroke="${S}" stroke-width="2"/>
<circle cx="70" cy="215" r="10" fill="#8d5a3b" stroke="${S}" stroke-width="2"/><rect x="62" y="225" width="16" height="22" rx="4" fill="#e66" stroke="${S}" stroke-width="2"/>`;

const U1: Unit = {
  id: 'afrikaans-lees-kortverhaal',
  title: B(`Lees 'n kortverhaal`, `Reading a short story`),
  blurb: B(`Wie is die karakter, wat is sy probleem en wanneer is die spannendste oomblik?`, `Who is the character, what is the problem and when is the most exciting moment?`),
  pic: 'open-book',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Short stories: characters, conflict and climax' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Short stories' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Short stories' },
  ],
  pages: [
    pg(`Wat is 'n kortverhaal?`, `'n Kortverhaal is 'n storie wat jy in 'n kort rukkie kan lees. Dit het gewoonlik net een hoofkarakter, een groot probleem en 'n paar gebeure.

Omdat die storie kort is, kies die skrywer elke woord met sorg. Elke sin moet iets vir die storie doen: dit wys 'n karakter, dit bou spanning of dit gee 'n leidraad.

Lees 'n kortverhaal drie keer: eers vir die storie, dan vir die karakters en laastens vir die woorde wat die skrywer gekies het.`, 'open-book'),
    pg(`Die brug oor die spruit`, `Dit het die hele nag gereën. Toe Sipho die oggend wakker word, was die spruit tussen sy huis en die skool 'n bruin, wilde rivier. "Ek kan dit nie oorsteek nie," dink hy, en sy maag trek saam. Vandag skryf hy die belangrikste toets van die jaar.

Hy staar na die water. Dan sien hy Mnr. Dlamini se bakkie aan die ander kant. Die oom wuif en wys na 'n smal brug stroomop, 'n paar honderd tree van hom af. Sipho het dit nog nooit gesien nie.

Sy bene bewe terwyl hy oor die nat planke loop. Een plank kraak. Hy hou sy asem op en sit die laaste tree.

Aan die ander kant klop sy hart soos 'n trom. "Dankie, Oom!" roep hy. Toe lag hy. Die toets kon nou maar kom.`, 'water-wave', undefined,
      dg(SPRUIT, [
        ['huis', 50, 110, `Sipho se huis`, `Hier begin die storie. Sipho moet na die skool aan die ander kant van die spruit.`],
        ['spruit', 70, 190, `Die spruit`, `Die reën het die spruit 'n wilde rivier gemaak. Dit is die probleem (konflik) in die storie.`],
        ['brug', 200, 140, `Die smal brug`, `Hier is die klimaks: Sipho moet oor die nat planke loop, al is hy bang.`],
        ['bakkie', 335, 258, `Mnr. Dlamini se bakkie`, `Mnr. Dlamini wys vir Sipho die brug. Hy help die hoofkarakter.`],
        ['skool', 345, 105, `Die skool`, `Sipho se doel: hy wil by die skool kom vir sy toets.`],
      ])),
    pg(`Hoe leer ons 'n karakter ken?`, `Die skrywer sê nie altyd vir ons hoe 'n karakter is nie. Ons moet dit self uitwerk uit:
• wat hy doen (hy loop oor die swaar brug, al bewe sy bene);
• wat hy sê en dink ("Ek kan dit nie oorsteek nie");
• wat ander oor hom sê of hoe hulle hom help;
• hoe hy voel (sy maag trek saam, sy hart klop).

Uit hierdie leidrade weet ons: Sipho is bang, maar hy is ook dapper, want hy doen dit tog.`, 'person'),
    pg(`Konflik en klimaks`, `Konflik is die stryd of probleem in 'n storie. Daar is drie hoofsoorte:
• mens teen natuur (Sipho teen die vol spruit);
• mens teen mens (twee vriende stry);
• mens teen homself (iemand is bang of twyfel).

Die klimaks is die spannendste oomblik, waar ons nie weet of dit goed gaan nie. In Sipho se storie is dit wanneer die plank kraak.

Die afloop vertel hoe dit eindig. Die titel en die laaste sin gee dikwels die boodskap van die storie: ons kan dapper wees al is ons bang.`, 'high-voltage', `Baie skrywers skryf die laaste sin eerste, sodat hulle weet waarheen die storie op pad is.`),
  ],
  asks: [
    k(1, `Hoeveel hoofkarakters het 'n kortverhaal gewoonlik?`, `Een`, [`Twaalf`, `Geen`, `Altyd drie`], `'n Kortverhaal is kort en fokus op een karakter.`),
    k(1, `Wat is die konflik in 'n storie?`, `Die probleem of stryd`, [`Die titel`, `Die laaste sin`, `Die naam van die skrywer`], `Konflik is wat die karakter se lewe moeilik maak.`),
    k(1, `Wat is die klimaks van 'n storie?`, `Die spannendste oomblik`, [`Die eerste sin`, `Die agtergrond van die storie`, `Die lys van karakters`], `By die klimaks weet ons nie of dit goed sal gaan nie.`),
    k(1, `In die storie "Die brug oor die spruit": wie is die hoofkarakter?`, `Sipho`, [`Mnr. Dlamini`, `Die toetsopsiener`, `Die bakkiebestuurder se dogter`], `Die storie gaan oor wat Sipho doen en voel.`),
    k(2, `Hoekom kan Sipho nie die spruit oorsteek nie?`, `Dit het die nag gereën en die spruit het 'n wilde, bruin rivier geword.`, [`Hy het sy skoene verloor en kan dus nie meer na die skool toe stap nie.`, `Die skool is vandag gesluit omdat die onderwysers nie kon kom nie.`, `Mnr. Dlamini het die pad gesper sodat niemand kan verbyry nie.`], `Die tweede sin van die storie gee die rede.`),
    k(2, `Wie wys vir Sipho die smal brug?`, `Mnr. Dlamini`, [`Sy suster`, `Sy juffrou`, `'n Vreemdeling by die skool`], `Die oom wuif en wys na die brug.`),
    k(2, `Waar is die brug in die storie?`, `'n Paar honderd tree stroomop`, [`Reg langs Sipho se eie huis aan die water`, `By die skoolhek aan die ander kant van die dorp`, `Onder die bakkie langs die pad`], `Die oom wys na 'n brug stroomop.`),
    k(2, `Watter toets moet Sipho skryf?`, `Die belangrikste toets van die hele jaar`, [`'n Klein kleurtoets oor die reënboog`, `'n Sporttoets wat hy gisteraand reeds geskryf het`, `'n Toets wat die juffrou nog vir Vrydag moet maak`], `Dit staan in die eerste paragraaf.`),
    k(2, `"Sy maag trek saam." Wat voel Sipho?`, `Hy is bang.`, [`Hy is honger.`, `Hy is slaperig.`, `Hy is kwaad vir sy ma.`], `Die liggaam wys die gevoel: vrees.`),
    k(2, `Waarvoor staan "Sy hart klop soos 'n trom" in die storie?`, `Hy is vol spanning en verligting terselfdertyd.`, [`Hy het 'n musiekinstrument in die kaal veld gehoor.`, `Hy speel vandag in die skoolorkes se trommelgroep.`, `Hy is siek en moet dadelik by die huis bly.`], `Dit is 'n vergelyking wat sterk gevoel wys.`),
    k(3, `Watter woord beskryf Sipho die beste?`, `Dapper`, [`Gierig`, `Lui`, `Onbeskof`], `Hy is bang, maar doen dit tog.`),
    k(3, `Watter soort konflik kom in die storie voor?`, `Mens teen natuur`, [`Mens teen mens`, `Twee lande wat oorlog maak`, `Mens teen 'n masjien`], `Die vol spruit is die probleem.`),
    k(3, `Wat is die klimaks van die storie?`, `Sipho loop oor die brug en 'n plank kraak.`, [`Sipho word wakker en sien dit het die hele nag gereën.`, `Sipho se ma maak vir hom 'n ligte ontbyt in die kombuis.`, `Sipho skryf die toets met 'n groot glimlag op sy gesig.`], `Dit is die oomblik van die meeste spanning.`),
    k(3, `Hoekom hou Sipho sy asem op?`, `'n Plank kraak en hy is bang dat dit nou sal breek.`, [`Hy wil graag onder die water duik en weer opkom.`, `Hy ruik iets baie slegs wat van die spruit af kom.`, `Hy is baie siek omdat dit die hele nag gereën het.`], `Die kraak maak die oomblik gevaarlik.`),
    k(3, `Wat is die ander kant van die brug se doel in die storie?`, `Dit bring Sipho by die skool, waar sy toets op hom wag.`, [`Dit is 'n groot speelplek vir al die kinders in die dorp.`, `Dit is Mnr. Dlamini se plaas waar hy sy skape aanhou.`, `Dit is die ou skool wat reeds jare gelede gesluit is.`], `Hy wil by die skool uitkom.`),
    k(3, `Hoe weet ons dat Sipho aan die einde verlig is?`, `Hy roep "Dankie" en lag.`, [`Hy gaan dadelik terug huis toe.`, `Hy sit neer en begin hard huil.`, `Hy sluit die brug agter hom toe.`], `Dankie en lag wys verligting.`),
    k(4, `Wat is waarskynlik die boodskap van die storie?`, `Ons kan dapper wees al is ons bang.`, [`Reën is altyd 'n gevaar vir kinders.`, `Jy moet nooit 'n toets in die reën skryf nie.`, `Alle bruie oor riviere is baie veilig.`], `Sipho is bang, maar kry dit reg.`),
    k(4, `Die skrywer skryf nie "Sipho was bang" nie, maar "sy maag trek saam". Waarom is dit beter?`, `Dit wys die gevoel sodat die leser dit self kan voel en beleef.`, [`Dit is korter en dus vinniger om te lees as die lang weergawe.`, `Dit is 'n feit wat jy in enige woordeboek kan opsoek en nagaan.`, `Dit is 'n manier om die storie langer te laat lyk as wat dit is.`], `"Wys, moenie net sê nie" maak 'n storie lewendiger.`),
    k(4, `Wat sou gebeur as Mnr. Dlamini nie die brug gewys het nie?`, `Sipho sou waarskynlik nie by die skool kon uitkom nie.`, [`Die spruit sou onmiddellik opdroog en die brug sou verdwyn.`, `Die toets sou vir die hele klas gekanselleer word.`, `Sipho sou vir altyd ophou bang wees vir water.`], `Die oom is sy hulp, die oplossing van die probleem.`),
    k(4, `"Hy hou sy asem op en sit die laaste tree." Watter woord beskryf die sfeer?`, `Gespanne`, [`Vrolik`, `Vervelig`, `Slaperig`], `Asem ophou wys spanning.`),
    k(4, `Waarom begin die skrywer met die reën?`, `Dit verduidelik waarom die spruit 'n probleem is.`, [`Dit is die enigste ding wat in 'n storie kan gebeur.`, `Dit wys dat Sipho hou van reën.`, `Dit beteken dat die brug nuut is.`], `Die reën is die oorsaak van die konflik.`),
    k(5, `Watter titel sou die beste by 'n storie pas waar 'n kind sy vrees oorwin?`, `Die brug oor die spruit`, [`Mnr. Dlamini se geel bakkie`, `'n Reënerige dag by die skool`, `Die toets wat alles verander`], `Die brug is die plek waar Sipho sy vrees oorwin.`),
    k(5, `Een leser sê: "Sipho is lafhartig." Hoekom is dit nie die beste lees van die storie nie?`, `Hy is bang, maar doen dit tog, en dit is juis dapper.`, [`Hy het nooit gedink om oor die brug te loop nie.`, `Lafhartig beteken dat jy baie nuuskierig is.`, `Die storie sê reguit dat hy 'n lafaard is en niks anders nie.`], `Dapper is nie dieselfde as sonder vrees nie.`),
    k(5, `Die skrywer gebruik die woord "wilde" vir die spruit. Wat sê dit vir die leser?`, `Die spruit is gevaarlik en onbeheerbaar.`, [`Die spruit is stil, vredig en vol klein visse.`, `Die spruit is splinternuut en pas gebou.`, `Die spruit is 'n gewone, droë paadjie in die veld.`], `Woordkeuse skep die sfeer van die gevaar.`),
  ],
};

// ───────────────────────── Unit 2: die dagboek lees ─────────────────────────

const DAGBLAD = `
<rect x="60" y="14" width="280" height="272" rx="10" fill="#fff7e0" stroke="${S}" stroke-width="2"/>
<rect x="60" y="14" width="26" height="272" rx="6" fill="#e0a85a" stroke="${S}" stroke-width="2"/>
<rect x="105" y="30" width="110" height="14" rx="4" fill="#ffd27a" stroke="${S}" stroke-width="2"/>
<rect x="105" y="58" width="90" height="9" rx="3" fill="#7aa6e0"/>
<g stroke="#b9b2a0" stroke-width="5" stroke-linecap="round"><path d="M105 90h210M105 108h210M105 126h180M105 144h210M105 162h150"/></g>
<rect x="105" y="178" width="210" height="26" rx="6" fill="#ffe0e8" stroke="${S}" stroke-width="2"/>
<g stroke="#b9b2a0" stroke-width="5" stroke-linecap="round"><path d="M105 224h200M105 242h120"/></g>
<rect x="230" y="258" width="90" height="12" rx="4" fill="#bde0a6" stroke="${S}" stroke-width="2"/>`;

const U2: Unit = {
  id: 'afrikaans-lees-dagboek',
  title: B(`Lees 'n dagboek`, `Reading a diary`),
  blurb: B(`Lees tussen die reëls: wat het gebeur, hoe het die skrywer gevoel en hoekom?`, `Read between the lines: what happened, how did the writer feel and why?`),
  pic: 'notebook',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Diary and journal entries' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Diary entries' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Diary entries' },
  ],
  pages: [
    pg(`Wat is 'n dagboek?`, `'n Dagboek is 'n persoonlike boek waarin iemand skryf oor wat met hom of haar gebeur het. Die skrywer gebruik "ek", skryf gewoonlik in die verlede tyd en sit die datum bo-aan elke inskrywing.

'n Dagboek is anders as 'n koerantberig: dit gee nie net feite nie, maar ook gevoelens en opinies. Daarom is die taal informeel en persoonlik, soos 'n gesprek met 'n vriend.`, 'notebook'),
    pg(`Lerato se kampdagboek`, `Maandag, 10 Maart

Liewe Dagboek

Vandag het ons by Kamp Vlakte aangekom. Ek en Zanele het ons tasse dadelik na ons kamer gesleep. Die boonste bed is myne! Vanaand het ons om die kampvuur gesit en worsies gebraai. Ek was so opgewonde dat ek amper nie kon eet nie. Net een ding bekommer my: môre moet ons oor die toutjiebrug klim, en ek is baie bang vir hoogtes.

Dinsdag, 11 Maart

Ek het dit gedoen! Halfpad het my knieë geskud, maar Zanele het van onder af geskree: "Jy kan dit, Lerato!" Ek het aangehou stap. Toe ek aan die ander kant kom, het almal gejuig. Dit was die trotste oomblik van my lewe. Nou gaan ek slaap, want my arms is moeg.

Totsiens

Lerato`, 'tent'),
    pg(`Lees tussen die reëls`, `In 'n dagboek moet jy dikwels self uitwerk hoekom iemand so voel.

• Gevoelens: "so opgewonde dat ek amper nie kon eet nie" wys dat Lerato baie opgewonde was.
• Redes: sy is bekommerd, want sy is bang vir hoogtes en moet oor 'n brug klim.
• Tydwoorde (Maandag, vanaand, môre, toe) wys die volgorde van gebeure.
• Die toon: "Ek het dit gedoen!" is trots en vrolik.

Let ook op wat verander tussen twee inskrywings: Lerato was eers bekommerd, later trots.`, 'thinking-face', undefined,
      dg(DAGBLAD, [
        ['datum', 160, 37, `Die datum`, `Elke inskrywing begin met die dag en datum, sodat ons weet wanneer dit gebeur het.`],
        ['aanhef', 150, 63, `Die aanhef`, `Baie mense skryf "Liewe Dagboek", asof hulle met 'n vriend praat.`],
        ['gebeure', 210, 126, `Wat gebeur het`, `Die skrywer vertel in die verlede tyd wat die dag gebring het.`],
        ['gevoel', 210, 191, `Gevoelens`, `Hier sê die skrywer hoe sy gevoel het en hoekom: dit maak 'n dagboek persoonlik.`],
        ['slot', 275, 264, `Die afsluiting`, `'n Kort groet en die skrywer se naam of voorletter.`],
      ])),
    pg(`Dagboek, joernaal en verslag`, `'n Joernaal is soos 'n dagboek, maar dit hou gewoonlik 'n spesifieke onderwerp dop, byvoorbeeld 'n reis, 'n eksperiment of 'n kamp.

'n Verslag is anders: dit gee feite in die derde persoon, sonder die skrywer se gevoelens. "Die leerders het die brug oorgesteek" is 'n verslag. "Ek het dit gedoen!" is 'n dagboek.

Wanneer jy 'n dagboekteks lees, vra jou af: Wie skryf? Wanneer? Hoe voel die skrywer? Wat het verander?`, 'writing-hand'),
  ],
  asks: [
    k(1, `In watter persoon skryf mens gewoonlik in 'n dagboek?`, `Eerste persoon (ek)`, [`Derde persoon (hy of sy)`, `Tweede persoon (jy)`, `Altyd in die toekomende tyd`], `'n Dagboek is persoonlik: "ek".`),
    k(1, `Wat staan bo-aan 'n dagboekinskrywing?`, `Die dag en datum`, [`Die prys`, `Die skrywer se huisadres`, `Die uitgewer`], `Dit wys wanneer dit gebeur het.`),
    k(1, `Watter groet staan aan die begin van Lerato se dagboek?`, `Liewe Dagboek`, [`Geagte Mevrou`, `Beste Vriende`, `Hallo, Wêreld`], `Sy praat met haar dagboek.`),
    k(1, `Waarheen het Lerato se klas gegaan?`, `Kamp Vlakte`, [`Kruger-wildtuin`, `Die Boland`, `Kaapstad`], `Dit staan in die eerste inskrywing.`),
    k(2, `Met wie het Lerato 'n kamer gedeel?`, `Zanele`, [`Juffrou Viljoen`, `Haar ma`, `Haar suster`], `"Ek en Zanele het ons tasse na ons kamer gesleep."`),
    k(2, `Wat het die kinders om die kampvuur gedoen?`, `Hulle het worsies gebraai.`, [`Hulle het mielies geplant.`, `Hulle het getoets geskryf.`, `Hulle het gedans.`], `Dit staan in die eerste inskrywing.`),
    k(2, `Hoekom was Lerato bekommerd?`, `Sy is bang vir hoogtes en moet oor die toutjiebrug klim.`, [`Sy het haar tas verloor toe die bus by die kamp gestop het.`, `Sy hou nie van worsies of kampvure in die aand nie.`, `Sy het nie 'n bed in die kamer gekry wat vir haar pas nie.`], `Die rede staan in die eerste inskrywing.`),
    k(2, `Watter woord wys dat 'n sin in die toekoms gebeur?`, `môre`, [`Vandag`, `Dinsdag`, `aangekom`], `"Môre" is 'n tydwoord vir die toekoms.`),
    k(2, `Wie het "Jy kan dit, Lerato!" geskree?`, `Zanele`, [`Juffrou Viljoen`, `Die kampleier`, `Lerato self`], `Zanele het van onder af geskree.`),
    k(2, `Wat het Lerato se arms gedoen aan die einde van Dinsdag?`, `Hulle was moeg.`, [`Hulle het geskud van die koue.`, `Hulle het gejeuk.`, `Hulle was gebreek.`], `Sy sê dit is die rede dat sy gaan slaap.`),
    k(3, `Hoe het Lerato op Maandag gevoel?`, `Opgewonde, maar ook bekommerd`, [`Kwaad en vol verveling oor die kamp`, `Heeltemal kalm en sorgeloos van begin tot einde`, `Hartseer en baie eensaam in die kamer`], `Sy is opgewonde oor die kamp, maar bang vir die brug.`),
    k(3, `Hoe het Lerato op Dinsdag gevoel nadat sy oor die brug is?`, `Trots`, [`Bang`, `Verveeld`, `Skaam`], `Sy sê dit was die trotste oomblik van haar lewe.`),
    k(3, `Wat beteken "my knieë het geskud" in die teks?`, `Sy was bang of senuweeagtig.`, [`Sy het van pure vreugde gedans.`, `Haar knieë was baie seer van die stap.`, `Sy het 'n splinternuwe broek gedra.`], `Dit is 'n liggaamlike teken van vrees.`),
    k(3, `Hoekom is die dagboek in die verlede tyd geskryf?`, `Lerato vertel wat reeds gebeur het.`, [`Sy weet nie wat in die toekoms gebeur nie.`, `Die kamp was lank gelede.`, `Dagboeke mag nie in die hede wees nie.`], `Die inskrywing is aan die einde van die dag geskryf.`),
    k(3, `Watter sin kom uit 'n verslag en nie uit 'n dagboek nie?`, `Die leerders het die toutjiebrug oorgesteek.`, [`Ek het dit gedoen en niemand kan my keer nie!`, `My knieë het geskud toe ek bo was.`, `Ek is so moeg dat ek dadelik wil gaan slaap.`], `'n Verslag gebruik die derde persoon en sê nie hoe iemand voel nie.`),
    k(4, `Wat het tussen die twee inskrywings met Lerato se gevoel verander?`, `Van bekommerd na trots`, [`Van trots na bekommerd`, `Van moeg na opgewonde`, `Van kwaad na bly`], `Haar vrees het plek gemaak vir trots.`),
    k(4, `Hoekom het Zanele se woorde saak gemaak?`, `Dit het Lerato aangemoedig om aan te hou.`, [`Dit het die brug skielik baie korter gemaak.`, `Dit het die toutjies stewiger en veiliger gemaak.`, `Dit het die kampvuur weer aan die brand gesteek.`], `Sy het aangehou stap ná die roep.`),
    k(4, `Lerato skryf "Ek het dit gedoen!" Waarom gebruik sy 'n uitroepteken?`, `Om haar blydskap en trots te wys`, [`Omdat dit die einde van die dag is`, `Omdat die sin 'n vraag is`, `Omdat sy kwaad is`], `Die uitroepteken wys sterk gevoel.`),
    k(4, `'n Dagboek is nie altyd eerlik oor alles nie. Waarom is dit tog 'n goeie bron om te leer hoe iemand gevoel het?`, `Die skrywer skryf vir homself oor eie gevoelens.`, [`Dit bevat altyd net koue feite en geen opinies nie.`, `Dit is deur 'n koerant gepubliseer en nagegaan.`, `Dit is deur 'n onderwyser nagesien en gemerk met rooi pen.`], `'n Dagboek is persoonlik en gee die skrywer se kant.`),
    k(4, `Hoeveel dae strek die dagboekinskrywings in die teks?`, `Twee dae`, [`Een dag`, `Drie dae`, `'n Week`], `Maandag en Dinsdag.`),
    k(5, `Lerato sou nie "Ek het dit gedoen!" kon skryf as sy nie ... nie.`, `oor die brug gestap het`, [`die worsies geëet het`, `by die kampvuur gesit het`, `Zanele ontmoet het`], `Die sin verwys na die brug.`),
    k(5, `Watter vraag sal jy vra om 'n dagboek goed te verstaan?`, `Wie skryf, wanneer, hoe voel die skrywer en wat het verander?`, [`Hoeveel woorde is daar, en is die handskrif netjies en leesbaar?`, `Wie het die boek gedruk en hoeveel het dit gekos?`, `Hoe lank is die teks en op watter bladsy begin dit?`], `Dit help jou om gevoel en gebeure te lees.`),
    k(5, `Lees: "Dit was die ergste dag. Ek wou my kop in my kussing steek." Watter gevoel word uitgedruk?`, `Skaamte of hartseer`, [`Vreugde en trots`, `Dankbaarheid en rus`, `Gelatenheid en kalmte`], `Om jou kop weg te steek wys dat jy jou verskuil.`),
    k(5, `Waarom sal 'n joernaal van 'n eksperiment anders lyk as Lerato se dagboek?`, `Dit hou 'n bepaalde onderwerp dop met datums en waarnemings.`, [`Dit is altyd in die toekomende tyd en vol voorspellings.`, `Dit bevat net rympies en liedjies sonder enige datums.`, `Dit moet altyd deur die onderwyser geskryf word, nie die leerder nie.`], `'n Joernaal fokus op een ding oor tyd.`),
  ],
};

// ───────────────────────── Unit 3: die onderhoud lees ─────────────────────────

const ONDERHOUD = `
<rect width="400" height="300" fill="#eaf3ff"/>
<rect x="120" y="190" width="160" height="14" rx="5" fill="#b98a5a" stroke="${S}" stroke-width="2"/>
<rect x="130" y="204" width="12" height="60" fill="#a8764a" stroke="${S}" stroke-width="2"/><rect x="258" y="204" width="12" height="60" fill="#a8764a" stroke="${S}" stroke-width="2"/>
<circle cx="80" cy="120" r="30" fill="#f4cf9e" stroke="${S}" stroke-width="2"/><rect x="50" y="150" width="60" height="70" rx="14" fill="#6aaef5" stroke="${S}" stroke-width="2"/>
<circle cx="320" cy="120" r="30" fill="#c58f63" stroke="${S}" stroke-width="2"/><rect x="290" y="150" width="60" height="70" rx="14" fill="#ff9f7a" stroke="${S}" stroke-width="2"/>
<rect x="190" y="140" width="20" height="50" rx="8" fill="#555" stroke="${S}" stroke-width="2"/><circle cx="200" cy="130" r="14" fill="#777" stroke="${S}" stroke-width="2"/>
<path d="M50 70q-10 -30 20 -34h60q28 4 20 34q-8 18 -40 14l-14 14l-2 -14q-40 4 -44 -14z" fill="#fff" stroke="${S}" stroke-width="2"/>
<path d="M270 40h60q28 2 24 30q-6 22 -40 16l-14 14l-2 -14q-40 2 -42 -16q-2 -26 14 -30z" fill="#fff" stroke="${S}" stroke-width="2"/>`;

const U3: Unit = {
  id: 'afrikaans-lees-onderhoud',
  title: B(`Lees 'n onderhoud`, `Reading an interview`),
  blurb: B(`Vrae en antwoorde in 'n gesprek: wie praat, wat wil hulle weet en wat leer ons?`, `Questions and answers in a conversation: who talks, what do they want to know and what do we learn?`),
  pic: 'microphone',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Interviews' },
    { grade: 4, term: 4, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Interviews and talk shows' },
    { grade: 6, term: 4, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Radio and written interviews' },
  ],
  pages: [
    pg(`Wat is 'n onderhoud?`, `'n Onderhoud is 'n gesprek waarin een persoon vrae vra en 'n ander persoon antwoord. Die een wat vra, is die onderhoudvoerder. Die een wat antwoord, is die persoon wat ondervra word.

Jy kry onderhoude in koerante en tydskrifte (geskrewe onderhoud) en op die radio of televisie (mondelinge onderhoud). In 'n geskrewe onderhoud staan die naam van die spreker voor elke reël, gevolg deur 'n dubbelpunt.`, 'microphone', undefined,
      dg(ONDERHOUD, [
        ['vraer', 82, 120, `Die onderhoudvoerder`, `Hy of sy vra die vrae en lei die gesprek.`],
        ['gas', 318, 120, `Die persoon wat antwoord`, `Hierdie persoon vertel van sy of haar lewe, werk of ervaring.`],
        ['mik', 200, 130, `Die mikrofoon`, `Op die radio of televisie neem 'n mikrofoon die gesprek op.`],
        ['vraag', 100, 60, `Die vraag`, `Die onderhoudvoerder se vraag laat die gas iets vertel.`],
        ['antw', 315, 62, `Die antwoord`, `Die gas gee inligting, vertel 'n storie of gee 'n opinie.`],
      ])),
    pg(`Naledi, die jong bakker`, `Op 'n radiostasie in Pretoria het Tendai Naledi Mokoena (11) ondervra nadat sy 'n landswye bakkompetisie vir kinders gewen het.

Tendai: Naledi, baie geluk! Wanneer het jy begin bak?
Naledi: Dankie! Ek was sewe, toe my ouma my geleer het om melktert te maak.
Tendai: Wat het jy in die kompetisie gebak?
Naledi: 'n Rooibos-koekie met suurlemoenversiering. Ek het die rooibos self in die tee-boer se tuin gaan haal.
Tendai: Was jy nie senuweeagtig nie?
Naledi: Baie! My hande het gebewe. Maar Ouma het gesê: "Maak asof jy tuis bak."
Tendai: Wat raai jy ander kinders aan?
Naledi: Moenie bang wees om te mors nie. Elke bak is 'n les.`, 'cupcake'),
    pg(`Goeie vrae en slim lees`, `Daar is twee soorte vrae:
• geslote vrae het 'n kort antwoord, soos "ja" of "nee" ("Was jy senuweeagtig?");
• oop vrae laat die gas uitbrei ("Hoe het jy gevoel?").

Oop vrae begin dikwels met Wie, Wat, Waar, Hoekom of Hoe. Hulle gee meer inligting.

Wanneer jy 'n onderhoud lees, vra jou af:
• Wie praat nou?
• Wat is die belangrikste inligting?
• Is dit 'n feit of die gas se opinie?
• Watter opvolgvraag sou jy self vra?`, 'speech-balloon'),
    pg(`Die opskrif en die inleiding`, `'n Geskrewe onderhoud het gewoonlik:
1. 'n opskrif wat sê wie ondervra word of waaroor die onderhoud gaan;
2. 'n kort inleiding wat vertel wie die gas is en hoekom die onderhoud gehou word;
3. die vrae en antwoorde met die spreker se naam voor elke reël;
4. soms 'n slot waarin die onderhoudvoerder die gas bedank.

Jy skryf die onderhoud in die woorde van die gas neer. Jy sit nie jou eie opinie in nie.`, 'newspaper'),
  ],
  asks: [
    k(1, `Wie vra die vrae in 'n onderhoud?`, `Die onderhoudvoerder`, [`Die gas wat antwoorde gee`, `Die leser van die koerant`, `Die drukker van die blad`], `Die onderhoudvoerder lei die gesprek.`),
    k(1, `Wat staan in 'n geskrewe onderhoud voor elke reël?`, `Die naam van die spreker`, [`Die tyd van die dag`, `Die prys van die koerant`, `Die bladsynommer van die artikel`], `Sodat jy weet wie praat.`),
    k(1, `Watter leesteken volg gewoonlik op die spreker se naam?`, `'n Dubbelpunt`, [`'n Kommapunt`, `'n Punt`, `'n Uitroepteken`], `"Tendai: ..."`),
    k(1, `Wie het die bakkompetisie gewen?`, `Naledi Mokoena`, [`Tendai`, `Naledi se ouma`, `Die tee-boer`], `Die onderhoud begin met haar sukses.`),
    k(2, `Hoe oud was Naledi toe sy begin bak het?`, `Sewe jaar oud`, [`Elf jaar oud`, `Vyf jaar oud`, `Nege jaar oud`], `Sy sê "Ek was sewe".`),
    k(2, `Wie het Naledi geleer om melktert te maak?`, `Haar ouma`, [`Haar ma`, `Haar juffrou`, `Die tee-boer`], `Ouma het haar geleer.`),
    k(2, `Wat het Naledi in die kompetisie gebak?`, `'n Rooibos-koekie met suurlemoenversiering`, [`'n Melktert met kaneel en strooisuiker bo-op`, `'n Pannekoek met kaneelsuiker en suurlemoen`, `'n Roosterkoek met botter en appelkooskonfyt`], `Sy noem dit in haar tweede antwoord.`),
    k(2, `Wat het Ouma vir Naledi gesê oor haar senuwees?`, `Maak asof jy tuis bak.`, [`Moenie in die kompetisie bak nie.`, `Bak net so vinnig as wat jy kan.`, `Bak slegs vir my en niemand anders.`], `Dit is Ouma se raad aan haar.`),
    k(2, `Watter een is 'n geslote vraag?`, `Was jy nie senuweeagtig nie?`, [`Wat het jy in die kompetisie gebak?`, `Hoe het jy gevoel toe jy gewen het?`, `Wanneer het jy op sewejarige ouderdom begin bak?`], `Die antwoord is net ja of nee.`),
    k(2, `Watter een is 'n oop vraag?`, `Wat raai jy ander kinders aan?`, [`Is dit warm?`, `Het jy gewen?`, `Was dit jou eerste kompetisie?`], `Dit laat die gas self uitbrei.`),
    k(3, `Watter soort teks is die gesprek tussen Tendai en Naledi?`, `'n Onderhoud`, [`'n Dagboekinskrywing`, `'n Resep vir koekies`, `'n Vriendskaplike brief`], `Een stel vrae en antwoorde.`),
    k(3, `Hoekom het Tendai Naledi ondervra?`, `Sy het 'n landswye bakkompetisie gewen.`, [`Sy het haar skool verlaat en verhuis.`, `Sy het 'n nuwe boek oor bak geskryf en uitgegee.`, `Sy het 'n nuwe rekord in swem gestel by die galas.`], `Die inleiding verduidelik dit.`),
    k(3, `Watter vraag sou 'n goeie opvolgvraag wees op "Ek was sewe, toe my ouma my geleer het om melktert te maak"?`, `Wat onthou jy van daardie eerste dag?`, [`Hoeveel is sewe maal sewe en dan nog drie?`, `Is jy ooit bang vir honde of ander diere?`, `Waar is die radiostasie en hoe laat sluit dit?`], `Dit bou voort op wat sy gesê het.`),
    k(3, `Watter sin is 'n opinie van Naledi en nie 'n feit nie?`, `Elke bak is 'n les.`, [`Sy was sewe toe sy begin bak het.`, `Sy het die kompetisie gewen.`, `Die onderhoud was op die radio.`], `Dit is haar mening oor bak.`),
    k(3, `Wat doen die inleiding van 'n geskrewe onderhoud?`, `Dit sê wie die gas is en hoekom hy of sy ondervra word.`, [`Dit gee al die antwoorde van die gas vooruit aan die leser.`, `Dit sluit die onderhoud af en bedank die onderhoudvoerder.`, `Dit lys al die resepte wat in die tydskrif verskyn.`], `Dit is die agtergrond.`),
    k(4, `Hoekom gebruik Naledi die woorde "Baie!" in antwoord op "Was jy nie senuweeagtig nie?"`, `Om te wys dat sy beslis senuweeagtig was`, [`Om te sê sy was glad nie bang gewees nie.`, `Om die vraag glad nie te beantwoord nie.`, `Om die onderhoud skielik te beëindig daar.`], `"Baie" versterk die ja-antwoord.`),
    k(4, `Wat is die kernboodskap van Naledi se laaste antwoord?`, `Jy leer by foute, so moenie bang wees om te mors nie.`, [`Jy moet net bak wanneer jy heeltemal seker is dat jy gaan wen.`, `Jy moet nooit kos mors nie, want kos is baie duur.`, `Jy kan net by 'n ouma leer, nie by 'n skool of boek nie.`], `Elke bak is 'n les.`),
    k(4, `Die onderhoudvoerder wil meer weet oor Naledi se raad. Watter vraag is die beste?`, `Hoe het jy self by jou foute geleer?`, [`Hou jy van melk en koekies saam?`, `Is jy ook bevrore van die koue?`, `Hoe laat het die radio-onderhoud vandag begin?`], `Dit is oop en bou op die onderwerp.`),
    k(4, `Waarom is 'n onderhoud op die radio anders as een in die koerant?`, `Die gehoor luister na die stemme, nie na geskrewe woorde nie.`, [`Dit het geen vrae en antwoorde nie, net 'n lang storie.`, `Dit het geen gas nie, net 'n onderhoudvoerder wat praat.`, `Dit is altyd veel langer as 'n koerantonderhoud en het prente.`], `Op die radio hoor jy toon en pouses.`),
    k(4, `Watter een is NIE deel van 'n goeie onderhoudsformaat nie?`, `Die onderhoudvoerder se eie opinie vervang die gas s'n.`, [`'n Kort inleiding oor wie die gas is en waarom`, `Die spreker se naam voor elke reël in die onderhoud`, `Oop vrae wat die gas aanmoedig om breedvoerig te vertel`], `'n Onderhoud gee die gas se woorde.`),
    k(5, `Jy gaan jou skoolhoof ondervra. Watter drie vrae gee die meeste inligting?`, `Wat het jou hoof gemaak? Hoe lyk jou dag? Waarvoor is jy trots?`, [`Is jy lank? Dra jy 'n bril? Was jy al ooit in 'n groot vliegtuig?`, `Ja? Nee? Miskien? Seker? Nooit? Altyd? Soms?`, `Hoe laat? Hoeveel? Watter kleur? Hoe ver? Hoe diep?`], `Oop vrae gee ryk antwoorde.`),
    k(5, `Naledi sê "Ek het die rooibos self in die tee-boer se tuin gaan haal." Wat sê dit vir ons van haar?`, `Sy is gedetermineerd en wil dinge self doen.`, [`Sy is baie lui en laat ander dinge doen.`, `Sy hou nie van bak nie en verkies om tuine te besoek.`, `Sy is bang vir plante en alle tuine.`], `Sy gaan self na die tuin.`),
    k(5, `Waarom sê Tendai "Wanneer het jy begin bak?" eerste?`, `Dit is 'n maklike vraag wat die gas gemaklik maak.`, [`Dit is die moeilikste vraag van die hele onderhoud.`, `Dit is die einde van die onderhoud en die slotvraag.`, `Dit is 'n feit wat reeds in die koerant gestaan het.`], `Goeie onderhoudvoerders begin met 'n maklike vraag.`),
    k(5, `Jy lees: "Pieter: Dit was die slegste wedstryd ooit." Is dit 'n feit of opinie?`, `Opinie, want "slegste" is 'n persoonlike oordeel.`, [`Feit, want dit staan netjies in die koerant.`, `Feit, want Pieter het dit self gesê, dus is dit waar.`, `Dit is nie 'n sin nie, want die werkwoord ontbreek.`], `Mense verskil oor wat "slegste" is.`),
  ],
};

// ───────────────────────── Unit 4: die toneelteks lees ─────────────────────────

const STAGE = `
<rect width="400" height="300" fill="#f3e9ff"/>
<rect x="20" y="20" width="360" height="200" fill="#fdf4d6" stroke="${S}" stroke-width="2"/>
<path d="M20 20h60q-10 60 -4 200h-56z" fill="#d85a6a" stroke="${S}" stroke-width="2"/>
<path d="M380 20h-60q10 60 4 200h56z" fill="#d85a6a" stroke="${S}" stroke-width="2"/>
<rect x="20" y="220" width="360" height="40" fill="#c9a06b" stroke="${S}" stroke-width="2"/>
<rect x="130" y="150" width="140" height="14" fill="#b98a5a" stroke="${S}" stroke-width="2"/><rect x="140" y="164" width="10" height="42" fill="#a8764a" stroke="${S}" stroke-width="2"/><rect x="250" y="164" width="10" height="42" fill="#a8764a" stroke="${S}" stroke-width="2"/>
<circle cx="165" cy="105" r="16" fill="#f4cf9e" stroke="${S}" stroke-width="2"/><rect x="150" y="122" width="30" height="40" rx="8" fill="#6aaef5" stroke="${S}" stroke-width="2"/>
<circle cx="235" cy="105" r="16" fill="#c58f63" stroke="${S}" stroke-width="2"/><rect x="220" y="122" width="30" height="40" rx="8" fill="#ff9f7a" stroke="${S}" stroke-width="2"/>
<rect x="30" y="268" width="340" height="22" rx="6" fill="#e0d6f0" stroke="${S}" stroke-width="2"/>`;

const U4: Unit = {
  id: 'afrikaans-lees-toneel',
  title: B(`Lees 'n toneelteks`, `Reading a play script`),
  blurb: B(`Karakters, toneelaanwysings en dialoog: hoe lees jy 'n teks wat gespeel gaan word?`, `Characters, stage directions and dialogue: how do you read a text that will be performed?`),
  pic: 'performing-arts',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Drama, role play and dialogue' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Drama and dialogue' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Drama and dialogue' },
  ],
  pages: [
    pg(`Hoe lyk 'n toneelteks?`, `'n Toneelteks (drama) is geskryf om gespeel te word. Daar is geen verteller nie. Ons leer alles uit wat die karakters sê en doen.

• Die karakternaam staan links, gevolg deur 'n dubbelpunt.
• Wat die karakter sê, staan na die dubbelpunt, sonder aanhalingstekens.
• Toneelaanwysings staan tussen hakies, dikwels kursief. Hulle sê hoe iemand praat of wat hy doen: (kyk bekommerd om).
• 'n Toneel is een deel van die stuk, in een plek en een tyd.`, 'performing-arts', undefined,
      dg(STAGE, [
        ['gordyn', 50, 120, `Die gordyn`, `Die gordyn gaan oop wanneer die toneel begin en toe wanneer dit eindig.`],
        ['verhoog', 200, 240, `Die verhoog`, `Hier speel die akteurs. Dit is die plek van die toneel.`],
        ['speler1', 165, 105, `Akteur`, `Hy of sy speel 'n karakter en sê die woorde van die teks.`],
        ['tafel', 200, 156, `Rekwisiete`, `Voorwerpe soos die tafel wat die toneel lewensgetrou maak.`],
        ['gehoor', 200, 279, `Die gehoor`, `Mense wat na die toneelstuk kyk of luister.`],
      ])),
    pg(`Toneel: Die tuisnywerheid-wenner`, `Toneel 1: Die skool se snoepwinkeltjie, pouse.

Personasie: Palesa (11, ywerig), Johan (10, gierig), Mev. Basson (die snoepwinkel-vrou).

Palesa: (hou haar beursie op) Ek wil 'n sjokolade koop, asseblief.
Mev. Basson: Dit is R5, my kind.
Johan: (sluip nader, sag) Palesa, leen my R2. Ek het net R3.
Palesa: (kyk hom stip aan) Maar jy het gister ook geleen, Johan.
Johan: (skop teen die vloer) Ek sal jou môre terugbetaal. Belowe!
Mev. Basson: (glimlag) Dit is nie 'n slegte plan om vir mekaar te sorg nie. Maar belowe is belowe.
Palesa: (gee die geld) Hier. Maar môre, Johan, nie oormôre nie.`, 'candy'),
    pg(`Wat vertel die toneelaanwysings?`, `Toneelaanwysings gee leidrade oor karakters en gevoelens:
• (sluip nader, sag) wys dat Johan skugter of skuldig is;
• (kyk hom stip aan) wys dat Palesa agterdogtig is;
• (glimlag) wys dat Mev. Basson vriendelik bly.

Hulle sê ook waar mense is, hoe hulle beweeg en watter toon hulle gebruik.

'n Toneel het ook 'n bou: 'n begin (die probleem word bekend gestel), 'n middel (die konflik) en 'n einde (iets word besluit). In die voorbeeld is die probleem: Johan het nie genoeg geld nie.`, 'eyes'),
    pg(`Lees 'n toneelteks hardop`, `Toneelteks is geskryf vir die oor. Wanneer jy dit hardop lees, gebruik jy:
• jou stem se toon (kwaad, sag, vrolik);
• pouses waar die teks 'n punt of 'n ellips (...) het;
• tempo (vinnig vir opgewondenheid, stadig vir spanning);
• liggaamstaal wat by die toneelaanwysings pas.

Drama praat tot ons deur gesprek. Daarom word karakters se belangrikste eienskappe gewys deur wat hulle sê én doen.`, 'speaking-head', `Die bekendste toneelskrywer ter wêreld, William Shakespeare, het sy stukke vir die oor geskryf, want baie mense kon nie lees nie.`),
  ],
  asks: [
    k(1, `Wat staan tussen hakies in 'n toneelteks?`, `Toneelaanwysings`, [`Die titel`, `Die datum`, `Die bladsynommer`], `Dit sê hoe iemand praat of beweeg.`),
    k(1, `Hoe skryf mens die karakter se naam voor sy woorde in 'n toneelteks?`, `Met 'n dubbelpunt agter die naam`, [`Met 'n vraagteken ná die naam van die speler`, `In aanhalingstekens voor en ná die naam`, `Met 'n kommapunt voor die karakter se woorde`], `"Palesa: Ek wil 'n sjokolade koop."`),
    k(1, `Wat is 'n toneel?`, `'n Deel van die stuk op een plek en tyd`, [`'n Lys van al die karakters wat optree`, `'n Boek oor akteurs en hul werk in die teater`, `Die applous van die gehoor aan die einde`], `Toneel 1 is die snoepwinkel.`),
    k(1, `Wie is die snoepwinkel-vrou?`, `Mev. Basson`, [`Palesa`, `Juffrou Viljoen`, `Johan se ma`], `Dit staan by die personasie.`),
    k(2, `Waar speel Toneel 1 af?`, `By die skool se snoepwinkeltjie`, [`By die kerk langs die dorpsplein`, `In die klaskamer tydens die les`, `By die strand tydens die somervakansie`], `Die toneelopskrif sê dit.`),
    k(2, `Hoeveel geld kos die sjokolade?`, `R5`, [`R2`, `R3`, `R10`], `Mev. Basson sê dit is R5.`),
    k(2, `Hoeveel geld het Johan?`, `R3`, [`R5`, `R2`, `R10`], `Hy het net R3.`),
    k(2, `Hoeveel moet Johan by Palesa leen?`, `R2`, [`R3`, `R5`, `R1`], `R5 min R3 is R2.`),
    k(2, `Wanneer sê Johan hy sal terugbetaal?`, `Môre`, [`Oormôre`, `Gister`, `Volgende maand`], `"Ek sal jou môre terugbetaal."`),
    k(3, `Wat wys die toneelaanwysing "(kyk hom stip aan)" oor Palesa?`, `Sy vertrou Johan nie heeltemal nie.`, [`Sy is baie lief vir hom en wil hom soen.`, `Sy is verveeld en wil eerder gaan speel.`, `Sy is slaperig en kan haar oë skaars oophou.`], `Stip kyk kan wantroue wys.`),
    k(3, `Hoekom het die skrywer "(sluip nader, sag)" vir Johan geskryf?`, `Om te wys dat hy skugter of skuldig is`, [`Om te wys dat hy baie bly en vrolik is`, `Om die gehoor te laat lag oor 'n grap`, `Om die toneel baie korter te maak as nodig`], `Dit is 'n leidraad oor sy houding.`),
    k(3, `Hoekom het Palesa gesê "jy het gister ook geleen"?`, `Johan leen gereeld sonder om terug te betaal.`, [`Sy het gister ook by die snoepwinkel gaan inkoop.`, `Sy het die dag verwar en dink dis nog Maandag.`, `Mev. Basson het dit vooraf vir haar gesê en gewaarsku.`], `Dit wys 'n patroon.`),
    k(3, `Wat is die konflik in die toneel?`, `Johan het nie genoeg geld nie en moet by Palesa leen.`, [`Die snoepwinkel is gesluit en niemand kan koop nie.`, `Palesa het haar beursie verloor en kan nie betaal nie.`, `Mev. Basson is baie kwaad vir die twee kinders.`], `Die probleem is die geld.`),
    k(3, `Wat doen die personasie in 'n toneelteks?`, `Dit lys die karakters wat in die toneel is.`, [`Dit gee die prys van die kaartjies aan die gehoor.`, `Dit sluit die storie af met 'n groot gevolgtrekking.`, `Dit sê wie die skrywer is en waar hy woon.`], `Dit kom voor die dialoog.`),
    k(4, `"Dit is nie 'n slegte plan om vir mekaar te sorg nie. Maar belowe is belowe." Wat bedoel Mev. Basson?`, `Dit is goed om te help, maar hou jou belofte.`, [`Sy sal vir Johan 'n gratis sjokolade gee.`, `Palesa mag nooit weer iets vir iemand leen nie.`, `Belowe is nie belangrik as jy ver van die skool is.`], `Sy sê twee dinge: help mekaar én hou belofte.`),
    k(4, `Hoe sou jy Johan se reël "Ek sal jou môre terugbetaal. Belowe!" hardop lees?`, `Met 'n smekende, ernstige stem`, [`Met 'n slaperige, onverskillige stem`, `Fluisterend en baie stadig`, `Met 'n kwaai, skreeuende stem`], `Hy wil Palesa oortuig.`),
    k(4, `Watter karaktereienskap pas by Palesa?`, `Versigtig, maar vriendelik`, [`Wreed, kwaad en baie ongeduldig`, `Lui en onverskillig`, `Bang vir alles en almal`], `Sy vra vir die belofte, maar gee tog die geld.`),
    k(4, `Hoekom is daar geen verteller in 'n toneelteks nie?`, `Ons leer die storie uit wat karakters sê en doen.`, [`'n Verteller is in 'n toneelteks deur die wet verbode.`, `'n Verteller sou die toneel baie te lank maak.`, `Slegs kinders mag 'n toneelteks lees en speel.`], `Die gehoor sien en hoor alles self.`),
    k(4, `Wat sal waarskynlik môre gebeur as Johan nie betaal nie?`, `Palesa sal hom nie weer help nie.`, [`Mev. Basson sal die winkel sluit.`, `Palesa sal sy geld kry en niks sê nie.`, `Johan sal 'n prys wen.`], `Vertroue gaan verlore.`),
    k(5, `Skryf 'n toneelaanwysing om te wys dat Johan skaam is:`, `(kyk af en krap aan sy kop)`, [`(spring op en af en klap hande)`, `(sing hard)`, `(gooi die beursie neer)`], `Afkyk en krap wys skaamte.`),
    k(5, `Hoe verskil 'n toneelteks van 'n storie?`, `Dit bestaan uit dialoog en toneelaanwysings, sonder 'n verteller.`, [`Dit het geen karakters nie, net 'n verteller wat praat.`, `Dit word altyd in die verlede tyd geskryf en word nooit gespeel nie.`, `Dit het nie 'n begin of 'n einde nie.`], `Dit is om te speel, nie om net te lees nie.`),
    k(5, `Waarom sal 'n ellips (...) in 'n toneelteks 'n akteur help?`, `Dit wys waar hy of sy 'n pouse moet laat.`, [`Dit wys dat die toneel nou heeltemal verby is.`, `Dit wys dat een van die karakters gesterf het.`, `Dit is net versiering sonder enige betekenis.`], `Pouses maak die spel natuurlik.`),
    k(5, `Mev. Basson sê niks wat Johan se belofte weerlê nie. Wat sê dit oor haar?`, `Sy laat Palesa self besluit en wys liefdevol.`, [`Sy is baie kwaad vir beide kinders en wil hulle straf.`, `Sy hou glad nie van kinders in haar winkel nie.`, `Sy wil Johan straf omdat hy altyd leen.`], `Sy is vriendelik en fyn.`),
    k(5, `'n Toneelskrywer wil wys dat Palesa kwaad word sonder om dit te sê. Watter aanwysing werk?`, `(klem haar tande en kyk weg)`, [`(glimlag breed en sing saggies)`, `(vra baie beleefd of sy kan help)`, `(lag hardop en klap haar hande)`], `Tande klem en wegkyk wys woede.`),
  ],
};

// ───────────────────────── Unit 5: biografie en outobiografie lees ─────────────────────────

const TYDLYN = `
<rect width="400" height="300" fill="#fffaf0"/>
<path d="M30 150h340" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
<polygon points="378,150 362,141 362,159" fill="${S}"/>
<g stroke="${S}" stroke-width="2"><circle cx="50" cy="150" r="13" fill="#ffd9d9"/><circle cx="125" cy="150" r="13" fill="#d9ecff"/><circle cx="200" cy="150" r="13" fill="#dff5d4"/><circle cx="275" cy="150" r="13" fill="#ffe7a3"/><circle cx="345" cy="150" r="13" fill="#e9d9ff"/></g>
<g stroke="${S}" stroke-width="2" fill="#fff"><rect x="25" y="60" width="50" height="45" rx="6"/><rect x="100" y="195" width="50" height="45" rx="6"/><rect x="175" y="60" width="50" height="45" rx="6"/><rect x="250" y="195" width="50" height="45" rx="6"/><rect x="320" y="60" width="50" height="45" rx="6"/></g>
<g stroke="${S}" stroke-width="2"><path d="M50 105v32M125 195v-32M200 105v32M275 195v-32M345 105v32"/></g>`;

const U5: Unit = {
  id: 'afrikaans-lees-biografie',
  title: B(`Lees 'n biografie en outobiografie`, `Reading a biography and an autobiography`),
  blurb: B(`Iemand se lewe op 'n tydlyn: wie skryf, in watter volgorde en hoe oud was hy of sy?`, `A life on a timeline: who writes, in what order and how old was he or she?`),
  pic: 'bust-in-silhouette',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Biography' },
    { grade: 5, term: 3, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Biography and diary' },
    { grade: 6, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Autobiography and biography' },
  ],
  pages: [
    pg(`Biografie of outobiografie?`, `'n Biografie is die lewensverhaal van 'n persoon, deur iemand anders geskryf. Dit gebruik die derde persoon (sy, hy) en die verlede tyd: "Sy is in 1948 gebore."

'n Outobiografie is die lewensverhaal van 'n persoon, deur homself of haarself geskryf. Dit gebruik "ek": "Ek is in 1948 gebore."

Albei vertel gewoonlik in chronologiese volgorde, dit is in die volgorde waarin dit gebeur het: geboorte, kinderjare, skool, werk, prestasies.`, 'bust-in-silhouette'),
    pg(`Dalena Visagie, onderwyseres`, `Dalena Visagie is in 1948 in Calvinia gebore. As kind het sy al haar ouma se Afrikaanse boeke gelees, want haar pa het gesê: "Mense wat lees, kan enige plek kom."

Na skool het sy by 'n onderwyskollege gaan studeer en in 1970 haar eerste klas in 'n klein plaasskool onderrig. In 1989 het sy skoolhoof geword.

Mev. Visagie het gesien dat die kinders geen boeke het nie. In 1995 het sy die dorp se eerste skoolbiblioteek geopen, met boeke wat die dorpsmense gegee het.

Sy het in 2008 afgetree, maar die biblioteek bestaan nog en dra haar naam.`, 'books', undefined,
      dg(TYDLYN, [
        ['geb', 50, 150, `1948`, `Dalena Visagie is in Calvinia gebore.`],
        ['skool', 125, 150, `1970`, `Sy begin haar eerste klas onderrig, op 22.`],
        ['hoof', 200, 150, `1989`, `Sy word skoolhoof, op 41.`],
        ['biblio', 275, 150, `1995`, `Die eerste skoolbiblioteek van die dorp gaan oop, toe sy 47 was.`],
        ['aftree', 345, 150, `2008`, `Sy tree af, op 60.`],
      ])),
    pg(`Feit en opinie, en die skrywer se kyk`, `Let op wat 'n biografie as feite gee (datums, plekke, gebeure) en wat dit as opinie of waardering sê ("sy was die beste onderwyseres").

Die skrywer wil dikwels iets van die persoon se karakter of waardes wys. Hoe kan jy weet? Lees wat sy doen, wat ander oor haar sê en watter gebeure die skrywer kies.

Teks-leidrade: "sy het gesien dat die kinders geen boeke het nie" wys iemand wat omgee. Haar pa se woorde wys hoekom lees vir haar belangrik was.`, 'magnifying-glass-tilted-left'),
    pg(`Rekenwerk met datums`, `'n Tydlyn help jou om die volgorde van gebeure te sien en om uit te werk hoe oud iemand was:

ouderdom = gebeurtenisjaar min geboortejaar

Voorbeeld: Mev. Visagie is in 1948 gebore en word in 1989 skoolhoof. 1989 − 1948 = 41. Sy was 41.

Hoe lank het iets geduur? Trek die beginjaar van die eindjaar af: 2008 − 1970 = 38. Sy het 38 jaar lank onderrig.`, 'timer-clock'),
  ],
  asks: [
    k(1, `Wie skryf 'n biografie?`, `Iemand anders as die persoon self`, [`Net die skoolhoof van 'n dorpskool`, `Slegs 'n bibliotekaris wat boeke bewaar`, `Die persoon wat dit gelees het eerste`], `Die woord "bio" is lewe, "grafie" is skryf: iemand skryf jou lewe.`),
    k(1, `Wie skryf 'n outobiografie?`, `Die persoon self`, [`Die uitgewer van die boek`, `Die tydskrif wat dit koop`, `Haar ouma in Calvinia`], `"Outo" beteken self.`),
    k(1, `In watter persoon skryf mens 'n outobiografie?`, `Eerste persoon (ek)`, [`Derde persoon (sy)`, `Tweede persoon (jy)`, `Die toekoms`], `Jy skryf oor jouself.`),
    k(1, `Wat beteken chronologiese volgorde?`, `In die volgorde waarin dit gebeur het`, [`In alfabetiese volgorde van die gebeure`, `Van die belangrikste na die minste belangrike`, `Heeltemal willekeurig, soos wat jy onthou`], `Eerste gebeure eerste.`),
    k(2, `Waar is Dalena Visagie gebore?`, `In Calvinia`, [`In Kaapstad`, `In Pretoria`, `In Durban`], `Dit staan in die eerste sin.`),
    k(2, `In watter jaar het Mev. Visagie haar eerste klas onderrig?`, `1970`, [`1948`, `1989`, `1995`], `Op die tydlyn.`),
    k(2, `Wat het haar pa vir haar gesê?`, `Mense wat lees, kan enige plek kom.`, [`Loop vinnig as jy kan en hou nooit op nie.`, `Bly altyd tuis, want daar is dit veilig.`, `Geld is al wat in die lewe regtig tel.`], `Dit is haar pa se woorde.`),
    k(2, `Wat het sy in 1995 gedoen?`, `Sy het die dorp se eerste skoolbiblioteek geopen.`, [`Sy het afgetree en na die kus verhuis om te rus.`, `Sy het skoolhoof geword en haar eie kantoor gekry.`, `Sy is gebore in 'n klein dorpie in die Karoo.`], `Dit staan in paragraaf drie.`),
    k(2, `Waarvan het die biblioteek se boeke gekom?`, `Van die dorpsmense wat dit gegee het`, [`Van die regering wat dit gratis gestuur het`, `Van 'n uitgewer in Kaapstad wat dit geskenk het`, `Van die skoolhoof se eie private versameling`], `Die dorp het gegee.`),
    k(2, `Hoekom is die teks 'n biografie?`, `Iemand skryf in die derde persoon oor haar.`, [`Mev. Visagie het dit self vir haar kinders geskryf.`, `Dit is 'n storie wat net in die verbeelding bestaan.`, `Dit is 'n resep met stappe en bestanddele.`], `"Sy" en die verlede tyd wys 'n biografie.`),
    k(3, `Hoe oud was Mev. Visagie toe sy haar eerste klas onderrig het?`, `22`, [`19`, `32`, `38`], `1970 − 1948 = 22.`),
    k(3, `Hoe oud was sy toe sy skoolhoof geword het?`, `41`, [`31`, `42`, `38`], `1989 − 1948 = 41.`),
    k(3, `Hoeveel jaar het sy geleef toe sy in 2008 afgetree het?`, `60 jaar`, [`50 jaar`, `70 jaar`, `38 jaar`], `2008 − 1948 = 60.`),
    k(3, `Watter sin is 'n opinie?`, `Sy was die beste onderwyseres.`, [`Sy is in 1948 gebore.`, `Sy het in 1995 'n biblioteek geopen.`, `Sy het in 2008 afgetree.`], `"Beste" is 'n oordeel.`),
    k(3, `Hoe lank het sy van 1970 tot 2008 onderrig?`, `38 jaar`, [`22 jaar`, `42 jaar`, `48 jaar`], `2008 − 1970 = 38.`),
    k(4, `Watter karaktereienskap wys die skrywer met "sy het gesien dat die kinders geen boeke het nie"?`, `Omgee en inisiatief`, [`Gierigheid en selfsug`, `Lafhartigheid en vrees`, `Onverskilligheid en traagheid`], `Sy sien 'n probleem en doen iets.`),
    k(4, `Hoekom gebruik die biografie haar pa se woorde?`, `Dit wys waarom lees vir haar belangrik geword het.`, [`Dit maak die teks langer sonder om iets by te voeg.`, `Dit is 'n feit oor die dorp en sy bevolking.`, `Dit wys dat haar pa self 'n skoolhoof was.`], `Dit gee die agtergrond van haar liefde vir boeke.`),
    k(4, `Dieselfde gebeurtenis in 'n outobiografie sal begin met:`, `"In 1989 het ek skoolhoof geword."`, [`"In 1989 het sy skoolhoof geword."`, `"Mev. Visagie het in 1989 hoof geword."`, `"In 1989 word jy skoolhoof."`], `"Ek" wys 'n outobiografie.`),
    k(4, `Watter gebeurtenis het eerste plaasgevind?`, `Sy het skoolhoof geword.`, [`Die biblioteek is geopen.`, `Sy het afgetree.`, `Die biblioteek het haar naam gekry.`], `1989 is voor 1995 en 2008.`),
    k(4, `Hoeveel jaar na haar aanstelling as hoof is die biblioteek geopen?`, `6 jaar`, [`4 jaar`, `8 jaar`, `19 jaar`], `1995 − 1989 = 6.`),
    k(5, `Hoekom is die biblioteek in 'n dorp met min boeke so 'n belangrike prestasie?`, `Dit gee kinders boeke wat hulle nie voorheen gehad het nie.`, [`Dit verdien baie geld vir die skool en die dorp.`, `Dit het die skool in 'n baie groter gebou met meer klaskamers gemaak.`, `Dit is 'n tydlyn van haar lewe wat almal kan sien.`], `Die biblioteek los 'n probleem op.`),
    k(5, `'n Biografie sê "Mev. Visagie was altyd 'n heldin." Hoekom moet jy versigtig wees?`, `"Heldin" is 'n opinie, nie 'n bewese feit nie.`, [`Alle biografieë is vals en bevat net leuens.`, `Die woord is te kort om iets te beteken.`, `Dit is 'n datum wat bevestig moet word, nie 'n woord nie.`], `Opinie en feit moet apart bly.`),
    k(5, `Wat sou 'n outobiografie van Mev. Visagie bykomend kon wys?`, `Hoe sy persoonlik oor haar werk en kinderjare gevoel het`, [`Net haar geboortedatum en haar plek van geboorte.`, `Wat die ander onderwysers in die dorp verdien het.`, `Die prys van die boeke wat sy in die biblioteek aangekoop het.`], `Die skrywer self deel gevoelens.`),
    k(5, `Dalena sou in watter jaar 70 geword het?`, `2018`, [`2008`, `2028`, `2020`], `1948 + 70 = 2018.`),
  ],
};

export const UNITS_AFRIKAANS30: Unit[] = [U1, U2, U3, U4, U5];
