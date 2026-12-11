// Afrikaans Huistaal (CAPS Grade 4-6), units 21-30: samestellings, afleidings, leesstrategieë, verhaalelemente,
// begripsvlakke, feitetekste, gedigte, paragrawe, vertellings en prosedures.
// Language course: the lesson and question text is Afrikaans only (the same text in the `af` and `en` fields).
import { B, type Ask, type Both, type Page, type Unit } from './kit';

const A = (s: string): Both => B(s, s);
const pg = (title: string, text: string, pic?: string, fun?: string, diagram?: { svg: string; parts: Array<[string, number, number, string, string]> }): Page => ({
  title: A(title),
  text: A(text),
  ...(pic ? { pic } : {}),
  ...(fun ? { fun: A(fun) } : {}),
  ...(diagram ? { diagram: { svg: diagram.svg, parts: diagram.parts.map(([id, x, y, n, i]) => ({ id, x, y, name: A(n), info: A(i) })) } } : {}),
});
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string): Ask => ({
  q: A(q), a: A(a), wrong: [A(w[0]), A(w[1]), A(w[2])], why: A(why), hard,
});
const S = `stroke="#333" stroke-width="2"`;

// ---------------------------------------------------------------- 21 samestellings
const SAMESTELLING = `<rect x="30" y="30" width="140" height="120" rx="14" fill="#fff3b0" ${S}/>
<circle cx="100" cy="90" r="26" fill="#ffd23f" ${S}/>
<path d="M100 48v-8M100 132v8M58 90h-8M150 90h-8M70 60l-6-6M130 60l6-6M70 120l-6 6M130 120l6 6" ${S} fill="none"/>
<rect x="230" y="30" width="140" height="120" rx="14" fill="#cfe8ff" ${S}/>
<ellipse cx="275" cy="90" rx="22" ry="17" fill="#555" ${S}/><ellipse cx="325" cy="90" rx="22" ry="17" fill="#555" ${S}/>
<path d="M297 88q3 -6 6 0M253 86l-20 -8M347 86l20 -8" ${S} fill="none"/>
<path d="M200 80v40M180 100h40" stroke="#e8743b" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M200 160v22M188 172l12 12l12 -12" stroke="#e8743b" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="80" y="200" width="120" height="85" rx="12" fill="#fff3b0" ${S}/><rect x="200" y="200" width="120" height="85" rx="12" fill="#cfe8ff" ${S}/>
<circle cx="200" cy="242" r="10" fill="#c7f0c2" ${S}/>
<circle cx="140" cy="242" r="20" fill="#ffd23f" ${S}/>
<ellipse cx="240" cy="242" rx="15" ry="12" fill="#555" ${S}/><ellipse cx="285" cy="242" rx="15" ry="12" fill="#555" ${S}/><path d="M255 240q5 -5 15 0" ${S} fill="none"/>`;

const U21: Unit = {
  id: 'afrikaans-samestellings',
  title: B('Samestellings', 'Compound words'),
  blurb: A('Twee woorde word een: son + bril = sonbril. Hoe werk dit?'),
  pic: 'link',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word formation: compound words' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word formation: compound words' },
    { grade: 6, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word formation: compound words' },
  ],
  pages: [
    pg('Twee woorde word een', `'n Samestelling is 'n woord wat uit twee of meer selfstandige woorde bestaan. Elke deel is 'n stam: 'n woord wat alleen kan staan.\n\nson + bril = sonbril\ntafel + poot = tafelpoot\nreën + boog = reënboog\n\nOns skryf 'n samestelling altyd as een woord, sonder spasie en sonder koppelteken: skoolsak, nie "skool sak" nie.`, 'link', `'n Samestelling kan nog langer word: vuur + toring = vuurtoring, en vuurtoring + wagter = vuurtoringwagter. Dit is een woord met drie stamme!`),
    pg('Die laaste deel dra die betekenis', `Die laaste stam sê wát die ding is. Die eerste stam vertel watter soort of waarvoor.\n\n'n Skoolsak is 'n sak (vir die skool). 'n Melkbottel is 'n bottel (vir melk). Maar bottelmelk is melk (wat in 'n bottel verkoop word).\n\nAs jy die stamme se plek wissel, kry jy dus 'n ander woord met 'n ander betekenis, of soms glad nie 'n woord nie.\n\nOpgelet: vuurtjie is nie 'n samestelling nie. Dit het net een stam (vuur) met 'n kleiner-maak-eindsel (-tjie).`, 'glass-of-milk'),
    pg(`Bou 'n samestelling`, `Kyk hoe die stukke inmekaar pas. Tik die genommerde kolle.`, 'puzzle-piece', undefined, {
      svg: SAMESTELLING,
      parts: [
        ['stam1', 100, 90, 'Eerste stam', 'Hier is dit "son". Dit sê watter soort bril dit is.'],
        ['stam2', 300, 90, 'Tweede stam', `Hier is dit "bril". Hierdie stam dra die hoofbetekenis: dit is steeds 'n bril.`],
        ['knop', 200, 242, 'Geen spasie', 'Die stukke klik teen mekaar vas: daar is geen spasie of streepie tussen nie.'],
        ['saam', 285, 242, 'Die samestelling', 'sonbril: een woord, een betekenis.'],
      ],
    }),
    pg('Tussenletters', `Soms kom daar 'n tussenletter of tussenklank tussen die stamme. Jy hoor dit gewoonlik as jy die woord sê.\n\nverjaar + s + dag = verjaarsdag\nstad + s + raad = stadsraad\nkind + er + kamer = kinderkamer\n\nDie woord bly steeds een woord. Hoor jy 'n klank tussen die stamme, skryf dit saam met die res.`, 'house'),
    pg('Strandvakansie', `Dit was die eerste dag van die vakansie. Pa het die sonbrille, die strandmatte en die windskerm in die kar gepak. By die see het Lerato 'n sandkasteel gebou. Anna het seeskulpe in haar emmer versamel. Ver weg het die vuurtoring in die son geskitter. Teen die aand het almal om die kampvuur gesit.\n\nSoek die samestellings: sonbrille, strandmatte, windskerm, sandkasteel, seeskulpe, vuurtoring, kampvuur.`, 'beach-with-umbrella'),
  ],
  asks: [
    k(1, `Watter een is 'n samestelling?`, `sonbril`, [`sonnig`, `sonder`, `sonnigste`], `Son en bril is albei stamme wat alleen kan staan; saam vorm hulle een woord.`),
    k(1, `Hoe skryf ons 'n samestelling?`, `As een woord`, [`As twee woorde met 'n spasie`, `Met 'n koppelteken tussen die stamme`, `Met 'n hoofletter in die middel`], `'n Samestelling is een woord: sonder spasie en sonder streepie.`),
    k(1, `Uit watter twee stamme bestaan "tafelpoot"?`, `tafel + poot`, [`taf + elpoot`, `tafe + lpoot`, `tafelp + oot`], `Tafel en poot kan albei alleen staan. Die ander stukke beteken niks.`),
    k(1, `Watter samestelling is reg geskryf?`, `skoolsak`, [`skool sak`, `skool-sak`, `skoolSak`], `Samestellings word as een woord geskryf.`),
    k(2, `Uit watter twee stamme bestaan "reënboog"?`, `reën + boog`, [`ree + nboog`, `reën + bog`, `re + ënboog`], `Reën en boog is albei woorde. Die reënboog is 'n boog in die reën.`),
    k(2, `Wat is 'n melkbottel?`, `'n Bottel vir melk`, [`Melk wat in 'n bottel verkoop word`, `'n Soort melk`, `'n Bottel wat soos melk lyk`], `Die laaste stam (bottel) sê wat dit is. Dit is 'n bottel vir melk.`),
    k(2, `'n Skoolsak is 'n soort ...`, `sak`, [`skool`, `onderwyser`, `klas`], `Die laaste stam dra die betekenis: skoolsak is 'n sak.`),
    k(2, `Wat kry jy as jy "wind" en "skerm" saamvoeg?`, `windskerm`, [`wind skerm`, `wind-skerm`, `skerm wind`], `Die stamme word sonder spasie of streepie aanmekaar geskryf.`),
    k(2, `Watter woord is NIE 'n samestelling nie?`, `kasteel`, [`sandkasteel`, `seeskulp`, `vuurtoring`], `Kasteel het net een stam. Die ander drie het elk twee stamme.`),
    k(2, `Uit hoeveel stamme bestaan "vuurtoring"?`, `Twee`, [`Een`, `Drie`, `Vier`], `Vuur + toring.`),
    k(3, `Uit hoeveel stamme bestaan "vuurtoringwagter"?`, `Drie`, [`Twee`, `Vier`, `Een`], `Vuur + toring + wagter.`),
    k(3, `Watter woord het 'n -s- as tussenletter tussen die stamme?`, `verjaarsdag`, [`sandkasteel`, `kampvuur`, `seeskulp`], `Verjaar + s + dag. In seeskulp is die s deel van die stam skulp.`),
    k(3, `Watter tussenklank hoor jy in "kinderkamer"?`, `-er-`, [`-en-`, `-ke-`, `-de-`], `Kind + er + kamer.`),
    k(3, `Hoe verskil 'n melkbottel van bottelmelk?`, `'n Melkbottel is 'n bottel; bottelmelk is melk`, [`Hulle beteken presies dieselfde`, `'n Melkbottel is melk; bottelmelk is 'n bottel`, `Bottelmelk is 'n groter bottel as 'n melkbottel`], `Die laaste stam bepaal wat die ding is. Dus is melkbottel 'n bottel en bottelmelk melk.`),
    k(3, `Wat is 'n kampvuur?`, `'n Vuur by 'n kamp`, [`'n Kamp wat brand`, `'n Kamp waar net vure gemaak word`, `'n Vuur wat kamp`], `Die laaste stam is vuur. Dit is dus 'n soort vuur.`),
    k(3, `Hoeveel samestellings staan in hierdie sin? "Pa het die sonbrille en die windskerm in die kar gepak."`, `Twee`, [`Een`, `Drie`, `Vier`], `Sonbrille en windskerm. Die ander woorde het net een stam.`),
    k(4, `Watter sin bevat 'n spelfout?`, `Ek het my son bril verloor.`, [`Die reënboog was baie pragtig.`, `Ons sit saam om die kampvuur.`, `Anna dra haar nuwe skoolsak.`], `Sonbril moet een woord wees.`),
    k(4, `Watter woord is NIE 'n samestelling nie?`, `vuurtjie`, [`vuurtoring`, `kampvuur`, `vuurwerk`], `Vuurtjie is vuur + die eindsel -tjie. Dit is net een stam met 'n eindsel.`),
    k(4, `Wat is 'n verjaarsdagkoek?`, `'n Koek vir 'n verjaarsdag`, [`'n Verjaarsdag wat soos 'n koek lyk`, `'n Dag waarop net koek geëet word`, `'n Spesiale soort verjaarsdag`], `Die laaste stam is koek.`),
    k(4, `Sipho skryf "vuur toring wagter". Watter regstelling is reg?`, `vuurtoringwagter`, [`vuur-toring-wagter`, `vuurtoring wagter`, `vuur toringwagter`], `Al drie stamme word as een woord geskryf.`),
    k(4, `Watter reeks bevat net samestellings?`, `stadsraad, sandkasteel, windskerm, kampvuur`, [`stadsraad, kasteel, windskerm, kampvuur`, `sonbril, vuurtjie, windskerm, kampvuur`, `sandkasteel, windjie, seeskulpe, stadsraade`], `Kasteel, vuurtjie en wind het elk net een stam.`),
    k(5, `Watter paar stamme gee TWEE verskillende regte woorde as jy die volgorde wissel?`, `melk en bottel`, [`sand en kasteel`, `wind en skerm`, `skool en leerder`], `Melkbottel en bottelmelk is albei regte woorde, met verskillende betekenisse.`),
    k(5, `'n Winkel verkoop net sakke. Watter naam is reg gebou en pas by die winkel?`, `sakwinkel`, [`winkelsak`, `sak winkel`, `winkel-sak`], `Die laaste stam (winkel) sê wat dit is; winkelsak sou 'n sak wees.`),
    k(5, `Die skool het 'n winkel wat skoolsakke verkoop. Watter een-woord-naam is reg?`, `skoolsakwinkel`, [`skool sak winkel`, `winkelskoolsak`, `sakskoolwinkel`], `Drie stamme in die regte volgorde: skool + sak + winkel. Die laaste stam is winkel.`),
  ],
};

// ---------------------------------------------------------------- 22 afleidings
const WOORDBOOM = `<rect x="0" y="262" width="400" height="38" fill="#d9f0c4"/>
<path d="M185 270 L190 160 L210 160 L215 270 Z" fill="#c8985f" ${S}/>
<path d="M190 190 Q150 170 110 130" fill="none" stroke="#333" stroke-width="7" stroke-linecap="round"/>
<path d="M210 190 Q250 170 290 130" fill="none" stroke="#333" stroke-width="7" stroke-linecap="round"/>
<path d="M190 190 Q150 170 110 130" fill="none" stroke="#c8985f" stroke-width="4" stroke-linecap="round"/>
<path d="M210 190 Q250 170 290 130" fill="none" stroke="#c8985f" stroke-width="4" stroke-linecap="round"/>
<circle cx="200" cy="100" r="48" fill="#bfe6a8" ${S}/>
<ellipse cx="85" cy="110" rx="48" ry="30" fill="#ffd9a8" ${S}/>
<ellipse cx="315" cy="110" rx="48" ry="30" fill="#cfe8ff" ${S}/>
<path d="M170 100h60M200 80v40" stroke="#5aa845" stroke-width="3" fill="none" opacity="0.6"/>
<rect x="110" y="225" width="180" height="28" rx="8" fill="#fff3b0" ${S}/>
<path d="M150 225v28M240 225v28" ${S} fill="none"/>`;

const U22: Unit = {
  id: 'afrikaans-afleidings',
  title: B('Voor- en agtervoegsels', 'Prefixes and suffixes'),
  blurb: A(`Met 'n paar klein stukkies kan jy honderde nuwe woorde bou.`),
  pic: 'seedling',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word formation: prefixes, suffixes and derivations' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Word formation: derivations' },
    { grade: 6, subject: 'Afrikaans Huistaal', topic: 'Language Structures and Conventions: Base forms, prefixes and suffixes' },
  ],
  pages: [
    pg('Stam en afleiding', `Die basisvorm van 'n woord is die stam. Die stam kan alleen staan: seker, lees, vriend.\n\nAs jy 'n stukkie voor of agter die stam voeg, kry jy 'n afleiding:\n• voorvoegsel: staan voor die stam (on-seker)\n• agtervoegsel: staan agter die stam (lees-baar)\n\nVoor- en agtervoegsels kan nie alleen as woorde staan nie. Dit is die verskil met 'n samestelling.`, 'herb', `In die woord "gekoopte" werk drie stukkies saam: ge- + koop + -te. Die stam is koop.`),
    pg('Voorvoegsels', `Die belangrikste voorvoegsels is ge-, be-, ver-, ont-, her- en on-.\n\n• on- maak die teenoorgestelde: seker → onseker\n• her- beteken weer: lees → herlees, bou → herbou\n• ont- haal iets weg of draai dit om: ken → ontken\n• be-, ver- en ge- verander dikwels die soort woord: kyk → bekyk\n\nDie voorvoegsel verander die betekenis, maar die stam bly dieselfde.`, 'plus'),
    pg('Agtervoegsels', `Agtervoegsels kom agter die stam.\n• -heid en -skap en -ing maak selfstandige naamwoorde: skoon → skoonheid, vriend → vriendskap, skilder → skildering\n• -lik en -ig en -baar en -loos maak byvoeglike naamwoorde: gevaar → gevaarlik, wolk → wolkig, eet → eetbaar (kan geëet word), wolk → wolkloos (sonder wolke)\n• -er maak iemand wat iets doen: swem → swemmer\n• -tjie maak iets klein: stoel → stoeltjie\n\nSo verander die woordsoort dikwels: werkwoord → byvoeglike naamwoord.`, 'seedling'),
    pg('Die woordboom', `Die stam is die hoofdeel van die boom. Links groei die voorvoegsel, regs die agtervoegsel.\n\nOnleesbaar = on + lees + baar. Hierdie woord beteken: kan nie gelees word nie.\n\nTik die genommerde kolle.`, 'deciduous-tree', undefined, {
      svg: WOORDBOOM,
      parts: [
        ['stam', 200, 100, 'Die stam', 'Lees: die basisvorm wat alleen kan staan.'],
        ['voor', 85, 110, 'Voorvoegsel', 'On-: staan voor die stam en maak die teenoorgestelde.'],
        ['agter', 315, 110, 'Agtervoegsel', '-baar: staan agter die stam en beteken "kan ... word".'],
        ['woord', 200, 239, 'Die afleiding', 'Onleesbaar: een woord wat uit drie stukkies gebou is.'],
      ],
    }),
    pg('Kunsprojek', `Die klas het 'n kunsprojek gedoen. Elkeen moes 'n skildering van die dorp maak. Tumelo se tekening was kleurig, maar sy verf was nog nat. Anna het hom gehelp om dit stadig weg te dra. "Dankie vir jou vriendelikheid," het hy gesê. Juffrou Viljoen het die werk bekyk en gesê dit is wonderlik, want niks was vuil of onseker nie.\n\nSoek die afleidings: skildering, tekening, kleurig, vriendelikheid, bekyk, wonderlik, onseker.`, 'artist-palette'),
  ],
  asks: [
    k(1, `Wat is die stam van "onseker"?`, `seker`, [`onsek`, `sekere`, `seke`], `On- is die voorvoegsel. Wat oorbly en alleen kan staan, is die stam.`),
    k(1, `Watter deel van "onleesbaar" is die voorvoegsel?`, `on-`, [`-baar`, `lees`, `leesbaar`], `Die voorvoegsel staan voor die stam.`),
    k(1, `Watter woord het 'n agtervoegsel?`, `wolkig`, [`wolkbreuk`, `windskerm`, `kleurpotlood`], `Wolkig is wolk + -ig.`),
    k(1, `Wat beteken die voorvoegsel her- in "herlees"?`, `weer`, [`nie`, `sonder`, `voor`], `Herlees is om iets weer te lees.`),
    k(2, `Wat beteken die agtervoegsel -loos?`, `sonder`, [`weer eens`, `baie veel`, `nie meer`], `Wolkloos beteken sonder wolke.`),
    k(2, `Wat is die stam van "tekening"?`, `teken`, [`tek`, `ening`, `tekeni`], `Tekening is teken + -ing.`),
    k(2, `Watter woord het 'n voorvoegsel?`, `herbou`, [`bouplan`, `bouer`, `boomhuis`], `Herbou is her- + bou.`),
    k(2, `Wat beteken "eetbaar"?`, `Dit kan geëet word`, [`Dit eet baie`, `Dit het niks om te eet nie`, `Dit is weer geëet`], `Die agtervoegsel -baar beteken "kan ... word".`),
    k(2, `Wat is die agtervoegsel in "vriendskap"?`, `-skap`, [`vriend-`, `-end`, `-p`], `Vriendskap is die stam vriend + -skap.`),
    k(2, `Watter woord is NIE 'n afleiding nie?`, `sonbril`, [`onseker`, `wolkig`, `bekyk`], `Sonbril is 'n samestelling (son + bril). Die ander het 'n voor- of agtervoegsel.`),
    k(3, `Uit eet (werkwoord) kry ons eetbaar. Watter woordsoort is eetbaar?`, `Byvoeglike naamwoord`, [`Onbepaalde werkwoord`, `Selfstandige naamwoord`, `Betreklike voornaamwoord`], `Eetbaar sê iets van 'n ding: die appel is eetbaar.`),
    k(3, `Hoe maak jy 'n selfstandige naamwoord uit die werkwoord "skilder"?`, `skildering`, [`skilderbaar`, `skilderloos`, `onskilder`], `Die agtervoegsel -ing maak 'n selfstandige naamwoord.`),
    k(3, `Watter woord beteken "sonder wolke"?`, `wolkloos`, [`wolkig`, `wolkbaar`, `onwolk`], `-loos beteken sonder.`),
    k(3, `Watter woord beteken die teenoorgestelde van "seker"?`, `onseker`, [`verseker`, `beseker`, `herseker`], `On- maak die teenoorgestelde.`),
    k(3, `Wat doen die agtervoegsel -er in "swemmer"?`, `Dit maak 'n persoon wat iets doen`, [`Dit maak iets klein of lieflik`, `Dit beteken sonder, soos in "kleurloos"`, `Dit beteken weer, soos in "herhaal"`], `Swemmer is iemand wat swem.`),
    k(3, `Hoe verskil 'n afleiding van 'n samestelling?`, `'n Afleiding het 'n deel wat nie alleen kan staan nie`, [`'n Afleiding is altyd langer as 'n samestelling`, `'n Samestelling het altyd 'n voorvoegsel voor die stam`, `'n Afleiding skryf ons altyd in twee aparte woorde`], `In 'n samestelling is al die dele stamme; in 'n afleiding kan die voor- of agtervoegsel nie alleen staan nie.`),
    k(4, `Wat beteken "onleesbaar"?`, `Dit kan nie gelees word nie`, [`Dit kan weer en weer gelees word`, `Dit het geen lees in homself nie`, `Iemand wat nie wil lees nie`], `on- (nie) + lees + -baar (kan word).`),
    k(4, `Watter woord beteken "sonder waarde"?`, `waardeloos`, [`waardebaar`, `onwaarde`, `waardelik`], `Waarde + -loos.`),
    k(4, `Watter woord het NIE dieselfde stam as "vriendelikheid" nie?`, `vrolikheid`, [`vriendskap`, `vriendelik`, `onvriendelik`], `Die stam van die ander drie is vriend.`),
    k(4, `Hoeveel van hierdie woorde is afleidings? skildering, kleurig, tafel, onseker, hond`, `Drie`, [`Een`, `Twee`, `Vier`], `Skildering (-ing), kleurig (-ig) en onseker (on-). Tafel en hond het net 'n stam.`),
    k(4, `Watter woord het 'n voorvoegsel EN 'n agtervoegsel?`, `onleesbaar`, [`leesbaarheid`, `onbekend`, `eetbaarheid`], `On- + lees + -baar.`),
    k(5, `Wat is die regte volgorde om "onleesbaar" te bou?`, `lees → leesbaar → onleesbaar`, [`lees → onlees → onleesbaar`, `baar → leesbaar → onleesbaar`, `lees → onleesbaar → leesbaar`], `Onlees is nie 'n woord nie. Eers kom die agtervoegsel, dan die voorvoegsel.`),
    k(5, `Waarom is "kamp + vuur" 'n samestelling, maar "skoon + heid" 'n afleiding?`, `Heid kan nie alleen as woord staan nie`, [`Heid is korter as vuur en het minder letters`, `Skoon is nie 'n stam nie, want dit is 'n byvoeglike naamwoord`, `Samestellings het altyd twee klinkers`], `Heid is 'n agtervoegsel; kamp en vuur is albei stamme.`),
    k(5, `Watter dele het "onvriendelikheid"? (Die -e- is 'n tussenklank.)`, `on- (voorvoegsel), vriend (stam), -lik, -heid (agtervoegsels)`, [`on- en vriend (albei stamme), -lik en -heid (albei voorvoegsels)`, `onvriend (stam), -elik en -heid (twee agtervoegsels)`, `on- (voorvoegsel), vriendelik (stam), -heid (voorvoegsel)`], `Een woord kan 'n voorvoegsel en meer as een agtervoegsel hê.`),
  ],
};

// ---------------------------------------------------------------- 23 leesstrategie en teksdele
const BOEKBLAD = `<rect x="15" y="25" width="370" height="255" rx="12" fill="#8fb8e8" ${S}/>
<rect x="28" y="38" width="172" height="232" rx="6" fill="#fffdf5" ${S}/><rect x="200" y="38" width="172" height="232" rx="6" fill="#fffdf5" ${S}/>
<rect x="50" y="56" width="100" height="12" rx="3" fill="#7d6bb8"/>
<g fill="#cfcfcf"><rect x="50" y="95" width="95" height="6"/><rect x="50" y="120" width="80" height="6"/><rect x="50" y="145" width="100" height="6"/><rect x="50" y="170" width="70" height="6"/><rect x="50" y="195" width="90" height="6"/><rect x="50" y="220" width="85" height="6"/></g>
<g fill="#7d6bb8"><rect x="165" y="95" width="16" height="6"/><rect x="165" y="120" width="16" height="6"/><rect x="165" y="145" width="16" height="6"/><rect x="165" y="170" width="16" height="6"/><rect x="165" y="195" width="16" height="6"/><rect x="165" y="220" width="16" height="6"/></g>
<rect x="222" y="56" width="125" height="16" rx="3" fill="#ef8d8d"/>
<rect x="222" y="84" width="75" height="9" rx="3" fill="#f5c26b"/>
<g fill="#cfcfcf"><rect x="222" y="102" width="128" height="5"/><rect x="222" y="113" width="118" height="5"/></g>
<rect x="222" y="130" width="118" height="75" fill="#bfe6a8" ${S}/><circle cx="250" cy="152" r="9" fill="#ffd23f" ${S}/><path d="M222 205 L262 168 L292 190 L318 160 L340 205 Z" fill="#8cc97a" ${S}/>
<rect x="222" y="212" width="105" height="6" fill="#999"/>
<g fill="#cfcfcf"><rect x="222" y="232" width="128" height="5"/><rect x="222" y="243" width="110" height="5"/></g>`;

const U23: Unit = {
  id: 'afrikaans-leesstrategie',
  title: B('Leesstrategieë en teksdele', 'Reading strategies and text parts'),
  blurb: A('Slim lesers voorspel, vluglees en soeklees. Weet jy hoe?'),
  pic: 'books',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Reading strategies (predicting, skimming, scanning)' },
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Parts of a book and text features' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Reading strategies and context clues' },
  ],
  pages: [
    pg('Voorspel voor jy lees', `Goeie lesers dink eers, dan lees hulle. Kyk na die opskrif, die prente en die onderskrifte en voorspel: Waaroor gaan hierdie teks? Wat gaan gebeur?\n\nDie voorspelling hoef nie reg te wees nie. Terwyl jy lees, kyk jy of jy reg geraai het en verander jou voorspelling as dit nodig is.`, 'crystal-ball'),
    pg('Vluglees en soeklees', `Ons lees nie alles op dieselfde manier nie.\n\nVluglees: jy laat jou oë vinnig oor die teks gaan om te sien waaroor dit gaan (kyk na opskrifte, prente en die eerste sin van paragrawe).\n\nSoeklees: jy soek 'n bepaalde feit, soos 'n naam, 'n datum of 'n tyd, en jy slaan alles anders oor.\n\nBy 'n busrooster gebruik jy soeklees. By 'n koerant om te kies wat jy gaan lees, gebruik jy vluglees.`, 'magnifying-glass-tilted-left'),
    pg(`Dele van 'n boek`, `Elke deel van 'n boek het sy werk:\n• Titelbladsy: die titel, die skrywer en die uitgewer.\n• Inhoudsopgawe: voor in die boek; lys die hoofstukke met bladsynommers.\n• Hoofstuk: een groot deel van die boek met sy eie opskrif.\n• Glossarium: agter in die boek; verduidelik moeilike woorde.\n• Indeks: agter in die boek; 'n alfabetiese lys van onderwerpe met bladsynommers.\n\nVoorbeeld van 'n inhoudsopgawe:\n1 Ons dorp . . . . 3\n2 Die skool . . . . 9\n3 Sport . . . . 15\n4 Die Karoo . . . . 22`, 'closed-book'),
    pg('Opskrif, subopskrif en onderskrif', `Kyk hoe 'n bladsy gebou is. Tik die kolle.`, 'open-book', undefined, {
      svg: BOEKBLAD,
      parts: [
        ['inhoud', 100, 150, 'Inhoudsopgawe', `Elke streep is 'n hoofstuk, met sy bladsynommer aan die einde.`],
        ['opskrif', 285, 64, 'Opskrif', 'Die titel van die hoofstuk of teks. Dit sê waaroor dit gaan.'],
        ['subopskrif', 260, 88, 'Subopskrif', `Kleiner opskrif bo 'n deel van die teks. Dit verdeel die teks in dele.`],
        ['prent', 280, 168, 'Prent', 'Die prent help jou verstaan en voorspel.'],
        ['onderskrif', 275, 215, 'Onderskrif', `Die klein sin onder 'n prent. Dit sê wat die prent wys.`],
      ],
    }),
    pg('Raai die woord uit die konteks', `Kom jy op 'n moeilike woord af? Hou op, kyk na die woorde rondom dit. Dit heet kontekstuele leidrade.\n\n"Die renoster is 'n herbivoor, want hy eet net gras en ander plante." Die woorde "eet net gras en ander plante" wys dat 'n herbivoor 'n planteter is.\n\nWerk die leidrade nie? Dan gebruik jy 'n woordeboek. Woorde staan daar alfabeties, so jy kyk na die eerste, tweede en derde letter.`, 'light-bulb', `Die witrenoster kan tot ongeveer 40 kilometer per uur hardloop, vinniger as die meeste mense op 'n fiets.`),
  ],
  asks: [
    k(1, `Wat doen jy as jy voorspel voor jy lees?`, `Jy raai uit die opskrif en prente waaroor dit gaan`, [`Jy lees die hele teks drie keer van voor tot agter`, `Jy kyk elke moeilike woord in die woordeboek op`, `Jy skryf self 'n einde vir die storie voor jy lees`], `Voorspel beteken om vooruit te raai.`),
    k(1, `Waar vind jy 'n lys van die hoofstukke met bladsynommers?`, `In die inhoudsopgawe`, [`In die glossarium agter in die boek`, `Op die onderskrif onder 'n prent`, `In die titelbladsy van die boek`], `Die inhoudsopgawe staan voor in die boek.`),
    k(1, `Watter deel van 'n boek wys die titel en die skrywer?`, `Die titelbladsy`, [`Die indeks agter in die boek`, `Die glossarium agter in die boek`, `Die onderskrif onder 'n prent`], `Die titelbladsy is een van die eerste bladsye.`),
    k(1, `Wat is 'n opskrif?`, `Die titel bo-aan 'n teks`, [`Die sin onder 'n prent`, `Die laaste sin van 'n paragraaf`, `Die woord wat die skrywer die meeste gebruik`], `Die opskrif sê waaroor die teks gaan.`),
    k(2, `Wat beteken vluglees?`, `Vinnig deur die teks kyk vir die hoofgedagte`, [`Een bepaalde feit in die teks gaan opsoek`, `Elke woord stadig en hardop vir die klas lees`, `Die hele teks uit die kop leer vir 'n toets`], `Vluglees gee jou 'n eerste prentjie van die teks.`),
    k(2, `Jy soek die tyd waarop 'n bus vertrek. Watter strategie gebruik jy?`, `Soeklees`, [`Vluglees`, `Voorspel`, `Hardop lees`], `Jy soek een bepaalde stukkie inligting.`),
    k(2, `Waarvoor gebruik jy 'n glossarium?`, `Om moeilike woorde te verduidelik`, [`Om bladsynommers van hoofstukke te vind`, `Om die skrywer se naam te vind`, `Om na die prente te kyk`], `Die glossarium staan agter in die boek.`),
    k(2, `Watter boekdeel is 'n alfabetiese lys van onderwerpe met bladsynommers, agter in die boek?`, `Die indeks`, [`Die inhoudsopgawe`, `Die titelbladsy`, `Die glossarium`], `In die indeks soek jy 'n onderwerp alfabeties en dit sê op watter bladsye dit voorkom.`),
    k(2, `Wat is 'n onderskrif?`, `Die klein sin onder 'n prent`, [`Die titel van die boek op die voorblad`, `Die laaste hoofstuk van die boek`, `'n Lys van moeilike woorde met betekenisse`], `Dit sê wat die prent wys.`),
    k(2, `Wat is 'n subopskrif?`, `'n Kleiner opskrif bo 'n deel`, [`Die titel van die hele teks`, `Die sin wat onder 'n prent staan`, `Die laaste sin van die teks`], `Subopskrifte verdeel 'n teks in dele.`),
    k(3, `Hier is 'n inhoudsopgawe: 1 Ons dorp 3; 2 Die skool 9; 3 Sport 15; 4 Die Karoo 22. Op watter bladsy begin die hoofstuk oor sport?`, `15`, [`13`, `19`, `22`], `Sport is hoofstuk 3 en begin op bladsy 15.`),
    k(3, `Die busrooster: 06:30, 07:15, 08:00, 13:45. Sipho kom om 07:30 by die halte. Watter bus is die eerste wat hy kan haal?`, `08:00`, [`07:15`, `06:30`, `13:45`], `Die busse om 06:30 en 07:15 het reeds vertrek. 08:00 is die eerste ná 07:30.`),
    k(3, `"Die dag was so skroeiend warm dat ons almal in die skaduwee gaan sit het." Wat beteken skroeiend?`, `Baie warm`, [`Baie koud`, `Baie nat`, `Windverwaaid`], `Ons gaan in die skaduwee sit omdat dit baie warm is.`),
    k(3, `"Die renoster is 'n herbivoor, want hy eet net gras en ander plante." Wat is 'n herbivoor?`, `'n Planteter`, [`'n Vleiseter`, `'n Dier wat in die nag jag`, `'n Dier wat hard hardloop`], `Die leidraad is "eet net gras en ander plante".`),
    k(3, `Jy kry 'n koerant en wil net sien of die artikel oor sport of oor die weer gaan. Watter strategie gebruik jy?`, `Vluglees`, [`Soeklees`, `Woordeboek gebruik`, `Die indeks lees`], `Jy hoef nie alles te lees nie, net te sien waaroor dit gaan.`),
    k(3, `Die boek se titel is "Die groot waterval", en op die voorblad is 'n kind in 'n bootjie by 'n waterval. Watter voorspelling is die redelikste?`, `Die verhaal gaan oor 'n avontuur by 'n waterval`, [`Die verhaal gaan oor 'n sneeustorm in die Karoo`, `Dit is 'n kookboek oor roosterkoek`, `Dit is 'n boek oor sterre`], `Die titel en die prent pas by 'n waterval-avontuur.`),
    k(4, `Jy soek in 'n dierboek inligting oor die renoster. Wat is die vinnigste manier?`, `Die woord "renoster" in die indeks opsoek`, [`Die hele boek van voor af lees totdat jy dit kry`, `Die titelbladsy lees`, `Die onderskrifte van al die prente lees`], `Die indeks is alfabeties en wys die bladsynommers.`),
    k(4, `Watter volgorde is die beste om 'n inligtingsboek vir 'n skoolprojek te gebruik?`, `Inhoudsopgawe, vluglees, dan soeklees vir feite`, [`Alles twee keer lees van voor tot agter`, `Net na die prente kyk en nie lees nie`, `Begin by die laaste bladsy en lees dan agtertoe`], `Jy gaan van groot na klein: kies eers die regte hoofstuk, kry 'n prentjie, dan soek jy die feite.`),
    k(4, `Watter vraag beantwoord jy die beste met soeklees?`, `Hoe laat vertrek die tweede bus?`, [`Waaroor gaan die artikel ongeveer?`, `Hoe voel die skrywer oor die dorp?`, `Wat dink jy gaan volgende gebeur?`], `Die tyd is 'n feit wat jy kan opsoek.`),
    k(4, `Wat is die verskil tussen 'n glossarium en 'n indeks?`, `'n Glossarium verklaar woorde; 'n indeks wys bladsye vir onderwerpe`, [`'n Glossarium staan voor in die boek, 'n indeks agter in die boek`, `'n Indeks verduidelik woorde; 'n glossarium wys op watter bladsye iets staan`, `Hulle is dieselfde ding met twee verskillende name`], `Albei is agter in die boek, maar hulle doen verskillende werk.`),
    k(4, `"Die mense van die dorp is baie gasvry: hulle het ons dadelik uitgenooi vir kos en vir ons kamers gegee." Wat beteken gasvry?`, `Vriendelik teenoor gaste`, [`Baie duur vir almal wat daar bly`, `Bang vir vreemdelinge`, `Ongeduldig met gaste`], `Hulle nooi en versorg die gaste, dus is hulle gasvry.`),
    k(5, `Hoofstuk 3 begin op bladsy 20 en hoofstuk 4 op bladsy 31. Hoeveel bladsye is hoofstuk 3?`, `11`, [`10`, `12`, `31`], `Bladsy 20 tot 30 is 11 bladsye (31 − 20 = 11).`),
    k(5, `In die indeks staan: renoster 14, 28–30; seekoei 9; sebra 22. Op hoeveel bladsye word daar oor die renoster gepraat?`, `4`, [`3`, `2`, `5`], `Bladsy 14 en bladsye 28, 29, 30 is vier bladsye.`),
    k(5, `Boek A se inhoud: Reptiele 5, Voëls 18, Soogdiere 30. Boek B se indeks: bees 41, bok 12, renoster 30–32. Jy soek inligting oor 'n slang. Waar begin jy?`, `Boek A, hoofstuk Reptiele, bladsy 5`, [`Boek B, onder bees op bladsy 41`, `Boek A, hoofstuk Voëls op bladsy 18`, `Boek B, onder bok op bladsy 12`], `Slange is reptiele. Slang kom nie in Boek B se indeks voor nie.`),
  ],
};

// ---------------------------------------------------------------- 24 verhaalelemente
const STORIEBULT = `<rect x="0" y="0" width="400" height="300" fill="#e8f4ff"/>
<circle cx="340" cy="45" r="22" fill="#ffe27a" ${S}/>
<path d="M0 270 L110 205 L200 70 L295 190 L400 270 Z" fill="#d6c8f0" ${S} stroke-linejoin="round"/>
<path d="M200 70 L175 108 L190 100 L205 118 L215 100 L228 112 Z" fill="#fff" ${S} stroke-linejoin="round"/>
<path d="M10 262 Q60 235 110 205 Q160 150 200 70 Q250 140 295 190 Q340 235 390 262" fill="none" stroke="#e8743b" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>
<path d="M200 70 V35" ${S}/><path d="M200 35 L228 45 L200 55 Z" fill="#e85d5d" ${S} stroke-linejoin="round"/>
<rect x="0" y="262" width="400" height="38" fill="#cfe8b0"/>`;

const U24: Unit = {
  id: 'afrikaans-verhaalelemente',
  title: B('Verhaalelemente', 'Story elements'),
  blurb: A(`Karakters, konflik, klimaks: wat maak 'n storie 'n storie?`),
  pic: 'mountain',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Stories: plot, characters, setting, theme' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Stories and drama: plot and characters' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Stories: conflict and climax' },
  ],
  pages: [
    pg('Wie, waar en wanneer?', `'n Storie het bestanddele. Die karakters is die mense (of diere) in die storie. Die hoofkarakter is die belangrikste een. Die ander is byfigure.\n\nDie ruimte is die plek waar die storie afspeel (die Karoo, 'n skool, die strand). Die tyd is wanneer dit gebeur (November, 'n Sondagoggend).\n\nDie karakters kom jy ook deur hul woorde, dade en gedagtes te ken. As Anna haar boeke vir Pieter gee omdat hy syne vergeet het, weet jy sy is behulpsaam.`, 'busts-in-silhouette'),
    pg('Die storiebult', `Die intrige is die reeks gebeure in 'n storie. Dit het gewoonlik vier dele:\n\n1. Aanloop: ons ontmoet die karakters, die ruimte en die tyd.\n2. Konflik: daar kom 'n probleem. Die spanning styg.\n3. Klimaks: die oomblik van die grootste spanning.\n4. Afloop: die probleem word opgelos en die storie eindig.\n\nTik die kolle op die storiebult.`, 'mountain', undefined, {
      svg: STORIEBULT,
      parts: [
        ['aanloop', 62, 240, 'Aanloop', 'Hier begin die storie: wie, waar en wanneer. Dit is nog rustig.'],
        ['konflik', 140, 158, 'Konflik', 'Die probleem kom: die spanning begin styg.'],
        ['klimaks', 200, 72, 'Klimaks', 'Die hoogste punt: die grootste spanning of die belangrikste oomblik.'],
        ['afloop', 330, 224, 'Afloop', `Die probleem is opgelos en die storie kom tot 'n einde.`],
      ],
    }),
    pg('Tema en verteller', `Die tema of boodskap is die les wat die storie leer, soos "Moenie moed opgee nie" of "Eerlikheid word beloon". Die skrywer sê dit dikwels nie reguit nie: jy moet dit self uitwerk uit wat met die karakters gebeur.\n\nDie verteller is die stem wat die storie vertel. In die eerstepersoon sê hy of sy "ek" (Ek het die pyp gevolg). In die derdepersoon praat die verteller oor ander: "Tumelo het die pyp gevolg."`, 'speech-balloon', `Fabels, soos dié van die jakkals en die kraai, het diere wat kan praat. Dit is onrealisties. 'n Realistiese storie kan in die werklike lewe gebeur.`),
    pg('Die leë dam', `Tumelo het die skoolvakansie by Oupa se plaas in die Karoo deurgebring. Dit was November en die veld was dor. Elke oggend het hy en Oupa die skape na die dam geneem.\n\nEen oggend was die dam leeg! Tumelo se hart het gesink. "Oupa, waar is die water?" het hy gevra. "Die pyp is seker gebreek," het Oupa gesug.\n\nTumelo het die pyp deur die doringbosse gevolg tot hy 'n klein gaatjie gevind het. Hy het 'n stuk rubber en draad gevat en dit reggemaak. Binne 'n uur het die water weer begin loop.\n\n"Jy het ons skape gered," het Oupa glimlaggend gesê. Daardie aand het Tumelo geweet: as jy nie moed opgee nie, kan jy 'n probleem oplos.\n\nSoek: ruimte, tyd, hoofkarakter, konflik, klimaks, afloop, tema.`, 'ewe'),
  ],
  asks: [
    k(1, `Tumelo het die vakansie by Oupa se plaas in die Karoo deurgebring. Hoe noem ons die plek waar 'n storie afspeel?`, `Die ruimte`, [`Die karakter`, `Die intrige`, `Die tema`], `Die ruimte is die plek van die storie.`),
    k(1, `Die storie gaan oor Tumelo, en Oupa help hom net. Hoe noem ons Tumelo?`, `Die hoofkarakter`, [`'n Byfiguur in die storie`, `Die verteller van die storie`, `Die skrywer van die storie`], `Die hoofkarakter is die belangrikste karakter.`),
    k(1, `Hoe noem ons die oomblik van die grootste spanning in 'n storie?`, `Die klimaks`, [`Die aanloop`, `Die afloop`, `Die ruimte`], `Die klimaks is die hoogste punt op die storiebult.`),
    k(1, `Hoe noem ons die deel waar die probleem opgelos is en die storie eindig?`, `Die afloop`, [`Die konflik`, `Die aanloop`, `Die klimaks`], `Die afloop is die einde van die storie.`),
    k(2, `Wat is die intrige van 'n storie?`, `Die reeks gebeure`, [`Die plek waar dit gebeur`, `Die naam van die skrywer`, `Die les wat die storie leer`], `Die intrige is wat in die storie gebeur, van begin tot einde.`),
    k(2, `Tumelo kry een oggend die dam leeg. Hoe noem ons so 'n probleem in 'n storie?`, `Die konflik`, [`Die afloop van die storie`, `Die tema van die storie`, `Die tyd van die storie`], `Die konflik is die probleem wat die spanning laat styg.`),
    k(2, `Oupa help Tumelo, maar die storie gaan nie oor hom nie. Wat is Oupa?`, `'n Byfiguur`, [`Die hoofkarakter`, `Die verteller`, `Die ruimte`], `Byfigure is die ander karakters in die storie.`),
    k(2, `Watter sin sê wanneer die gebeure plaasvind?`, `Dit was vroeg op 'n Sondagoggend.`, [`Die plaas lê diep in die Karoo.`, `Tumelo het 'n rooi baadjie aan gehad.`, `Hy was baie bang vir die donker.`], `Sondagoggend vertel ons die tyd.`),
    k(2, `Wat is die tema van 'n storie?`, `Die les of boodskap wat die storie leer`, [`Die plek waar die storie afspeel en gebeur`, `Die belangrikste karakter in die storie`, `Die titel wat die skrywer gekies het`], `Die tema is die boodskap.`),
    k(2, `Watter gebeurtenis kan in die werklike lewe gebeur?`, `'n Seun maak 'n gebreekte waterpyp reg`, [`'n Skaap praat Engels met 'n klein kind`, `'n Hele berg loop vanaf die veld na die dorp`, `'n Leë dam sing 'n lied vir die skape`], `Die ander drie kan nie regtig gebeur nie. Hulle is onrealisties.`),
    k(3, `"Anna het haar boeke vir Pieter gegee omdat hy syne vergeet het." Wat leer ons van Anna?`, `Sy is behulpsaam`, [`Sy is gierig`, `Sy is vergeetlik`, `Sy is skaam`], `Ons leer van 'n karakter deur wat sy doen.`),
    k(3, `Watter volgorde van die storiedele is reg?`, `aanloop → konflik → klimaks → afloop`, [`konflik → aanloop → afloop → klimaks`, `klimaks → aanloop → konflik → afloop`, `afloop → konflik → klimaks → aanloop`], `Dit is die volgorde van die storiebult.`),
    k(3, `Watter sin word in die eerstepersoon vertel?`, `Ek het die pyp gevolg tot ek die lek gevind het.`, [`Hy het die pyp gevolg tot hy die lek gevind het.`, `Tumelo het die pyp gevolg tot hy die lek gevind het.`, `Sy het die pyp gevolg tot sy die lek gevind het.`], `Die verteller sê "ek": hy of sy is self deel van die storie.`),
    k(3, `In 'n storie praat 'n jakkals met 'n kraai. Is dit realisties?`, `Nee, diere kan in die werklikheid nie praat nie`, [`Ja, want jakkalse is baie slim diere en kan leer praat`, `Ja, want alle stories is altyd presies waar`, `Nee, want kraaie kan glad nie vlieg of sing nie`], `Dit is 'n fabel: 'n onrealistiese gebeurtenis.`),
    k(3, `Lerato wil graag in die skoolkonsert sing, maar sy is skaam. Wat is haar konflik?`, `Sy wil sing, maar sy is skaam`, [`Sy hou baie van sing en oefen elke dag`, `Die konsert is in die saal en die ouers kom kyk`, `Die skool het 'n koor wat elke week oefen`], `Die konflik is die probleem wat die karakter moet oplos.`),
    k(3, `'n Seun deel sy brood met 'n honger hond. Later red die hond hom. Watter boodskap pas die beste?`, `Goedheid word beloon`, [`Honde is gevaarlik as hulle honger is`, `Brood is gesond vir kinders en diere`, `Wees altyd haastig as jy kan`], `Die boodskap is die les wat uit die gebeure kom.`),
    k(4, `"Sipho het sy tas in die gang neergegooi en sy deur toegeklap sonder om te groet." Wat vermoed jy van sy gevoel?`, `Hy is kwaad of ontsteld`, [`Hy is baie opgewonde`, `Hy is bang vir sy tas`, `Hy is lief vir sy kamer`], `Hoe iemand optree, wys wat hy voel.`),
    k(4, `Watter stelling is 'n tema en nie net 'n gebeurtenis nie?`, `Dit is belangrik om nie moed op te gee nie`, [`Tumelo het die gebreekte pyp reggemaak`, `Oupa het 'n groot dam op sy plaas in die Karoo`, `Dit was November en die veld was dor`], `Die tema is 'n les. Die ander drie is feite in die storie.`),
    k(4, `Die konflik is dat die skool se sokkerspan geen bal het nie. Watter afloop pas daarby?`, `Die spanlede maak geld bymekaar en koop 'n bal`, [`Die skool kry 'n splinternuwe sportsaal gebou`, `Lerato wen die netbalwedstryd teen die ander skool`, `Die onderwyser raak siek en bly by die huis`], `Die afloop moet die konflik oplos.`),
    k(4, `Aan die begin was Lerato te skaam om te praat. Aan die einde het sy voor die hele skool gesing. Wat het in die storie gebeur?`, `Die karakter het verander`, [`Die ruimte het verander`, `Die verteller het verander`, `Haar naam het verander`], `Karakters verander dikwels deur wat met hulle gebeur.`),
    k(4, `Waarom word die klimaks die spannendste deel van 'n storie genoem?`, `Hier is die spanning en probleem op sy ergste`, [`Hier word al die karakters aan ons voorgestel en beskryf`, `Hier is die storie heeltemal klaar en afgehandel`, `Hier verduidelik die skrywer self vir ons die tema`], `Die klimaks is die hoogste punt van spanning.`),
    k(5, `'n Skrywer wil 'n storie met die boodskap "Eerlikheid word beloon" skryf. Watter intrige pas?`, `Pieter vind 'n beursie en gee dit terug; die eienaar help hom later`, [`Pieter hou die geld en koop 'n nuwe fiets daarmee vir homself`, `Pieter vind 'n beursie en kyk eers mooi of niemand dit sien`, `Pieter gooi die beursie in 'n diep dam sodat niemand dit ooit kan kry`], `Die gebeure moet wys dat eerlikheid goed uitwerk.`),
    k(5, `Waarom kan 'n eerstepersoonsverteller gewoonlik nie sê wat ander karakters dink nie?`, `Hy of sy ken net sy eie gedagtes`, [`Hy of sy is nie in die storie nie`, `Ander karakters dink nie`, `Dit is teen die reël`], `Die "ek" vertel wat hy of sy self sien, hoor en dink.`),
    k(5, `Die konflik is dat die dorp se water opraak. Watter klimaks pas?`, `Die kinders vind 'n nuwe bron net voor die water op is`, [`Die dorp hou 'n groot partytjie in die kerksaal op Saterdag`, `Die skool maak vroeg toe vir die lang somervakansie`, `Dit reën 'n bietjie, maar niemand merk dit werklik nie`], `Die klimaks is die oomblik van grootste spanning waar die probleem beslis word.`),
  ],
};

// ---------------------------------------------------------------- 25 begripsvlakke
const LEESLEER = `<rect x="0" y="0" width="400" height="300" fill="#f4f8ff"/>
<rect x="115" y="15" width="10" height="275" rx="4" fill="#c8985f" ${S}/><rect x="275" y="15" width="10" height="275" rx="4" fill="#c8985f" ${S}/>
<rect x="125" y="235" width="150" height="40" rx="8" fill="#cfe8ff" ${S}/>
<rect x="125" y="185" width="150" height="40" rx="8" fill="#c7f0c2" ${S}/>
<rect x="125" y="135" width="150" height="40" rx="8" fill="#fff3b0" ${S}/>
<rect x="125" y="85" width="150" height="40" rx="8" fill="#ffd9a8" ${S}/>
<rect x="125" y="35" width="150" height="40" rx="8" fill="#f5b5c8" ${S}/>
<circle cx="330" cy="55" r="14" fill="#ffd23f" ${S}/><path d="M330 31v-8M330 79v8M306 55h-8M354 55h8" ${S} fill="none"/>`;

const U25: Unit = {
  id: 'afrikaans-begripsvlakke',
  title: B('Leesbegrip: vyf soorte vrae', 'Comprehension: five kinds of questions'),
  blurb: A('Leer om te sien watter soort vraag jy beantwoord, en jy sal altyd beter antwoord.'),
  pic: 'thinking-face',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Comprehension (literal, inference, evaluation)' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Comprehension and critical reading' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Comprehension and critical reading' },
  ],
  pages: [
    pg('Die leesleer', `Nie alle vrae oor 'n teks is dieselfde nie. Daar is vyf soorte, soos trappe van 'n leer, van maklik na moeilik:\n\n1. Letterlik\n2. Herorganisasie\n3. Afleiding\n4. Evaluering\n5. Waardering\n\nAs jy weet watter soort vraag jy kry, weet jy waar om die antwoord te soek. Tik die kolle op die leer.`, 'ladder', undefined, {
      svg: LEESLEER,
      parts: [
        ['letterlik', 200, 255, 'Letterlik', 'Die antwoord staan reguit in die teks. Wie? Wat? Waar? Wanneer?'],
        ['herorg', 200, 205, 'Herorganisasie', 'Jy groepeer, vergelyk of som inligting uit die teks op.'],
        ['afleiding', 200, 155, 'Afleiding', 'Die antwoord staan nie reguit nie; jy werk dit uit leidrade uit (hoekom? wat bedoel hy?).'],
        ['evaluering', 200, 105, 'Evaluering', `Jy gee jou eie mening met 'n rede: Dink jy dit is reg? Stem jy saam?`],
        ['waardering', 200, 55, 'Waardering', 'Jy sê hoe die teks jou laat voel en wat jy van die taal dink.'],
      ],
    }),
    pg('Letterlik en herorganisasie', `By 'n letterlike vraag kan jy jou vinger op die antwoord in die teks sit. Voorbeeld: "Wat het Anna op Dinsdag ingepak?"\n\nBy herorganisasie gebruik jy inligting uit die teks, maar jy moet dit eers rangskik: tel, groepeer, vergelyk of opsom. Voorbeeld: "Hoeveel verskillende dinge het Anna ingepak?"\n\nAl twee se antwoorde kom uit die teks.`, 'magnifying-glass-tilted-left'),
    pg('Afleiding: tussen die reëls', `By afleiding staan die antwoord nie in een sin nie. Jy gebruik leidrade in die teks en jou eie kennis.\n\nAnna het haar reënjas, stewels en ekstra sokkies ingepak. Hoekom? Die teks sê dit net so nie, maar jy kan uitwerk: sy was bekommerd oor die reën.\n\nVrae soos "Hoekom?", "Hoe voel hy?" en "Wat bedoel die skrywer?" is dikwels afleidingsvrae.`, 'detective'),
    pg('Evaluering en waardering', `Evaluering: jy oordeel en gee 'n rede. "Dink jy dit was slim van Anna om stewels in te pak?" Jy sê ja of nee, en jy gee 'n rede uit die teks: "Ja, want dit het gereën."\n\nWaardering: jy sê wat jy voel of hoe jy die teks of die taal vind. "Hoe laat dit jou voel as Anna vir Sipho sokkies gee?"\n\nBy hierdie twee vrae mag verskillende lesers verskillende antwoorde hê, maar goeie antwoorde het altyd 'n rede.`, 'balance-scale'),
    pg('Die reënpad', `Anna was die hele week bekommerd. Hulle klas se uitstappie na die Kaapse Skiereiland sou Vrydag wees, maar die weerman het reën voorspel. Maandag het sy haar reënjas ingepak. Dinsdag het sy ook haar stewels ingepak. Donderdagaand het sy selfs 'n tweede paar sokkies bygesit.\n\n"Anna, jy gaan op 'n uitstappie en nie op 'n ekspedisie nie," het Ma gelag.\n\nVrydag het dit gereën, en die busrit was lank. By Kaappunt het almal se skoene nat geword. Net Anna se voete was warm en droog. Sy het vir Sipho 'n paar sokkies gegee, want sy skoene het gelek. "Dankie," het hy gesê. "Nou is ek bly jy was bekommerd."\n\nOefen: Watter soort vraag is "Wat het Anna op Dinsdag ingepak?" (letterlik) en "Hoekom was Sipho bly?" (afleiding)?`, 'umbrella'),
  ],
  asks: [
    k(1, `By 'n letterlike vraag is die antwoord ...`, `reguit in die teks`, [`nêrens in die teks`, `net in jou eie kop`, `in 'n woordeboek`], `Jy kan jou vinger op die antwoord sit.`),
    k(1, `Wat doen jy by 'n afleidingsvraag?`, `Jy werk dit uit leidrade in die teks uit`, [`Jy kopieer net een sin woord vir woord uit die teks`, `Jy skryf net neer wat jy van die onderwerp voel`, `Jy tel hoeveel woorde en sinne die teks het`], `Die antwoord staan nie reguit nie; jy lees tussen die reëls.`),
    k(1, `"Maandag het sy haar reënjas ingepak. Dinsdag het sy ook haar stewels ingepak." Wat het Anna op Dinsdag ingepak?`, `Stewels`, [`Sokkies`, `Reënjas`, `Sambreel`], `Dit staan reguit in die teks: 'n letterlike vraag.`),
    k(1, `Watter soort vraag is: "Wat het Sipho in sy tas gesit?"`, `Letterlik`, [`Afleidend`, `Evaluerend`, `Waarderend`], `Die antwoord staan reguit in die teks.`),
    k(2, `Watter soort vraag is: "Dink jy dit was slim om stewels in te pak? Gee 'n rede."`, `Evaluerend`, [`Letterlik`, `Herorganisasie`, `Afleidend`], `Jy gee jou eie mening met 'n rede.`),
    k(2, `Watter een is 'n afleidingsvraag?`, `Hoekom het Anna ekstra sokkies ingepak?`, [`Op watter dag het sy die reënjas ingepak?`, `Dink jy Anna het te veel gepak?`, `Hoe voel jy oor die slot van die storie?`], `Die teks sê nie reguit hoekom nie; jy werk dit uit.`),
    k(2, `Wat doen jy by 'n herorganisasievraag?`, `Jy groepeer of som inligting uit die teks op`, [`Jy sê net hoe jy oor die storie voel en waarom`, `Jy raai wat die skrywer vir ontbyt geëet het`, `Jy kopieer net die titel van die storie neer`], `Die inligting is in die teks, maar jy moet dit rangskik.`),
    k(2, `Watter vraag is 'n waarderingsvraag?`, `Hoe voel jy as Anna vir Sipho sokkies gee?`, [`Wanneer het Anna die sokkies in haar tas ingepak?`, `Hoekom het Anna se klas na die Skiereiland gegaan?`, `Hoeveel dae het Anna se pakkery presies geduur?`], `Waardering gaan oor jou gevoel en reaksie.`),
    k(2, `"Ma het gelag en gesê: 'Anna, jy gaan op 'n uitstappie en nie op 'n ekspedisie nie.'" Wat het Ma gedoen toe sy dit gesê het?`, `Sy het gelag`, [`Sy het geskree`, `Sy het gehuil`, `Sy het gebel`], `Die woord "gelag" staan in die teks.`),
    k(2, `Watter soort vraag is die onderste trap van die leesleer?`, `Letterlik`, [`Waardering`, `Evaluering`, `Afleiding`], `Letterlik is die maklikste: die antwoord staan reguit in die teks.`),
    k(3, `"Net Anna se voete was warm en droog." Hoekom was haar voete droog?`, `Sy het stewels en ekstra sokkies ingepak`, [`Dit het nie vir haar gereën nie, net vir die ander`, `Sy het heeldag in die bus gebly en nie uitgeklim nie`, `Haar skoene was splinternuut en dus waterdig`], `Jy werk dit uit die vorige sinne uit: sy het ingepak vir reën.`),
    k(3, `Sipho sê: "Nou is ek bly jy was bekommerd." Wat bedoel hy?`, `Anna se voorbereiding was nuttig`, [`Hy is kwaad vir Anna omdat sy bekommerd was`, `Hy wil nie sokkies van haar hê nie`, `Hy dink die weer was darem mooi`], `Haar bekommernis het gemaak dat sy genoeg ingepak het, en dit het hom gehelp.`),
    k(3, `Anna het 'n reënjas (Maandag), stewels (Dinsdag) en sokkies (Donderdag) ingepak. Hoeveel verskillende dinge het sy ingepak?`, `Drie`, [`Twee`, `Vier`, `Vyf`], `Jy tel die dinge. Dit is herorganisasie, want jy moes inligting bymekaarmaak.`),
    k(3, `Watter soort vraag is: "Dink jy Anna se ma het gelyk gehad om te lag? Verduidelik."`, `Evaluerend`, [`Letterlik`, `Afleidend`, `Herorganisasie`], `Jy oordeel en gee 'n rede.`),
    k(3, `Watter soort vraag is: "Hoe voel jy as jy lees dat Anna vir Sipho sokkies gee?"`, `Waarderend`, [`Letterlik`, `Afleidend`, `Evaluerend`], `Dit vra na jou gevoel oor die teks.`),
    k(3, `Uit die sin "Net Anna se voete was warm en droog." kan jy watter vraag LETTERLIK beantwoord?`, `Wie se voete was warm en droog?`, [`Hoekom was haar voete warm?`, `Was dit slim om stewels in te pak?`, `Hoe laat dit jou voel?`], `Die antwoord (Anna s'n) staan reguit in die sin.`),
    k(4, `"Pieter het sy skoene gepoleer en sy beste hemp aangetrek. By die saal het hy sy hande gevryf en diep asemgehaal." Hoe voel Pieter waarskynlik?`, `Senuweeagtig oor iets groots`, [`Verveeld oor iets onbelangriks`, `Siek van iets wat hy geëet het`, `Kwaad vir sy ma oor sy skoene`], `Mooi aantrek en diep asemhaal wys dat dit vir hom belangrik is.`),
    k(4, `Wat is die beste antwoord op: "Dink jy dit was slim van Anna om stewels in te pak?"`, `Ja, want die weerman het reën voorspel`, [`Ja, want stewels is baie mooi en duur`, `Ek hou self van stewels en reënjasse`, `Sy het haar reënjas ook ingepak, dis al`], `Evaluering het 'n mening én 'n rede uit die teks nodig.`),
    k(4, `Watter drie vrae pas by die vlakke letterlik, afleiding en evaluering (in dié volgorde)?`, `Wie het sokkies gekry? / Hoekom het Sipho dankie gesê? / Dink jy Anna was goed voorbereid?`, [`Dink jy Anna was goed voorbereid? / Wie het sokkies gekry? / Hoekom het Sipho dankie gesê?`, `Hoekom het Sipho dankie gesê? / Dink jy Anna was goed voorbereid? / Wie het sokkies gekry?`, `Wie het sokkies gekry? / Dink jy Anna was goed voorbereid? / Hoekom het Sipho dankie gesê?`], `Letterlik: wie? Afleiding: hoekom? Evaluering: dink jy?`),
    k(4, `"Sy het vir Sipho 'n paar sokkies gegee, want sy skoene het gelek." Wat kan jy aflei oor Anna se karakter?`, `Sy is gaaf en behulpsaam`, [`Sy is selfsugtig en gierig`, `Sy is lui en wil nie help nie`, `Sy is baie ryk en kry alles`], `Sy deel met iemand wat dit nodig het.`),
    k(4, `Watter vraag kan verskillende reg antwoorde hê?`, `Hoe voel jy oor Anna se besluit?`, [`Wat het Anna op Dinsdag in haar tas ingepak?`, `Wat het die weerman voorspel?`, `Waarheen het die klas gegaan?`], `Die ander drie het een antwoord in die teks. By jou gevoel mag lesers verskil.`),
    k(5, `"Op Donderdagaand het sy selfs 'n tweede paar sokkies bygesit." Wat wys die woord "selfs"?`, `Dit was meer as wat 'n mens verwag het`, [`Dit was die belangrikste ding in die tas`, `Dit het op Maandag gebeur`, `Dit het nie gereën nie`], `Selfs beteken: ook dit, wat dalk onverwags is. Dit wys hoe goed Anna voorberei het.`),
    k(5, `Twee leerders antwoord "Hoekom was Anna se voete droog?" Pieter: "Sy het stewels en ekstra sokkies ingepak." Lerato: "Sy het net geluk gehad." Wie se antwoord word deur die teks gesteun?`, `Pieter s'n, want die teks wys wat sy inpak`, [`Lerato s'n, want dit het die hele dag gereën`, `Albei s'n is ewe goed en word gesteun`, `Nie een s'n nie, die teks sê niks hiervan`], `Goeie antwoorde word deur bewyse in die teks gesteun.`),
    k(5, `Watter sin uit die storie is die beste bewys vir die stelling "Anna is behulpsaam"?`, `Sy het vir Sipho 'n paar sokkies gegee`, [`Sy het haar reënjas en stewels ingepak`, `Die busrit na die skiereiland was baie lank`, `Dit het die hele Vrydag gereën`], `Sy help iemand anders: dit wys dat sy behulpsaam is.`),
  ],
};

// ---------------------------------------------------------------- 26 feitetekste en nuusberigte
const KOERANT = `<rect x="25" y="12" width="350" height="278" rx="6" fill="#fbf7ea" ${S}/>
<rect x="40" y="22" width="320" height="22" fill="#e6dcc0" ${S}/><path d="M180 33h40" stroke="#333" stroke-width="3"/>
<rect x="40" y="54" width="320" height="30" fill="#333"/><rect x="50" y="64" width="190" height="9" fill="#fff"/><rect x="250" y="64" width="40" height="9" fill="#fff"/>
<rect x="40" y="92" width="200" height="10" fill="#e8743b"/>
<rect x="40" y="112" width="130" height="90" fill="#bfe6a8" ${S}/><circle cx="70" cy="135" r="9" fill="#ffd23f" ${S}/><path d="M40 202 L85 155 L115 180 L140 150 L170 202 Z" fill="#8cc97a" ${S} stroke-linejoin="round"/>
<rect x="40" y="208" width="130" height="6" fill="#777"/><rect x="40" y="219" width="95" height="6" fill="#777"/>
<g fill="#222"><rect x="182" y="112" width="178" height="5"/><rect x="182" y="122" width="178" height="5"/><rect x="182" y="132" width="160" height="5"/><rect x="182" y="142" width="178" height="5"/></g>
<g fill="#aaa"><rect x="182" y="162" width="85" height="4"/><rect x="182" y="171" width="85" height="4"/><rect x="182" y="180" width="85" height="4"/><rect x="182" y="189" width="70" height="4"/><rect x="182" y="198" width="85" height="4"/><rect x="275" y="162" width="85" height="4"/><rect x="275" y="171" width="85" height="4"/><rect x="275" y="180" width="85" height="4"/><rect x="275" y="189" width="85" height="4"/><rect x="275" y="198" width="60" height="4"/>
<rect x="40" y="240" width="140" height="4"/><rect x="40" y="249" width="140" height="4"/><rect x="40" y="258" width="140" height="4"/><rect x="190" y="240" width="170" height="4"/><rect x="190" y="249" width="170" height="4"/><rect x="190" y="258" width="170" height="4"/></g>`;

const U26: Unit = {
  id: 'afrikaans-feitetekste',
  title: B('Feitetekste en nuusberigte', 'Factual texts and news reports'),
  blurb: A(`Wat is 'n feit, wat is 'n mening, en hoe is 'n nuusberig gebou?`),
  pic: 'newspaper',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Information texts and news reports' },
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Factual reports' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Newspaper reports' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Information texts: newspaper and magazine articles' },
  ],
  pages: [
    pg('Feit of mening?', `'n Feit kan bewys word. 'n Mening is wat iemand dink of voel; ander mag verskil.\n\nFeit: Kaapstad lê aan die see.\nMening: Kaapstad is die mooiste stad.\n\nMeningswoorde help jou: dink, glo, mooi, lekker, die beste, die ergste, sleg. 'n Feitetekst gee feite. Dit sê vir ons hoe dinge is, soos 'n nuusberig, 'n verslag of 'n inligtingsartikel.`, 'balance-scale'),
    pg(`Hoe is 'n nuusberig gebou?`, `Kyk na die koerant en tik die kolle.`, 'newspaper', undefined, {
      svg: KOERANT,
      parts: [
        ['kop', 140, 69, 'Kop (opskrif)', 'Groot, kort titel wat sê waaroor die berig gaan.'],
        ['sub', 140, 97, 'Subopskrif', `Kleiner reël onder die kop met 'n bietjie meer inligting.`],
        ['foto', 105, 157, 'Foto', 'Wys die gebeurtenis of die mense.'],
        ['onderskrif', 105, 211, 'Onderskrif', 'Kort teks onder die foto wat sê wat dit wys.'],
        ['kern', 270, 127, 'Kernparagraaf', `Die eerste paragraaf: die belangrikste feite, in 'n paar sinne.`],
        ['kolomme', 270, 181, 'Kolomme', 'Die res van die berig staan in smal kolomme met die besonderhede.'],
      ],
    }),
    pg('Wie? Wat? Waar? Wanneer? Waarom?', `Die kernparagraaf van 'n nuusberig beantwoord gewoonlik hierdie vrae:\n• Wie? (die mense)\n• Wat? (wat het gebeur)\n• Waar? (die plek)\n• Wanneer? (die tyd)\n• Waarom? en Hoe? (die rede en die manier)\n\nNuusberigte word in die derde persoon en gewoonlik in die verlede tyd geskryf, sonder die skrywer se mening. Soms staan daar 'n aanhaling in, die presiese woorde van 'n persoon: "Die kinders het baie moeite gedoen," het hy gesê.`, 'red-question-mark'),
    pg('Koerant en tydskrif', `'n Koerantartikel is kort en saaklik. 'n Tydskrifartikel mag langer wees en 'n lekkerder styl hê: dit praat dikwels direk met die leser, gebruik 'n vraag om jou nuuskierig te maak ("Het jy al gewonder hoe 'n stokstertmeerkat sy gesin beskerm?") en gee interessante besonderhede.\n\nBeide het 'n hoofgedagte (waaroor die teks hoofsaaklik gaan) en ondersteunende besonderhede (feite wat dit steun).`, 'rolled-up-newspaper'),
    pg('Pret-hardloop', `Leerders hardloop R8 000 vir nuwe boeke\nGemeenskap steun skoolbiblioteek\n\nMeer as 200 leerders van Laerskool Bergsig in Worcester het verlede Saterdag aan 'n pret-hardloop van vyf kilometer deelgeneem. Die geleentheid het om 08:00 by die skoolterrein begin. Die skool wou geld insamel vir nuwe boeke vir die biblioteek.\n\nVolgens die skoolhoof, mnr. Pieter Louw, is altesaam R8 000 ingesamel. "Die kinders het baie moeite gedoen," het hy gesê. Die eerste leerder oor die streep was Lerato Mokoena (Graad 6), wat die roete in 24 minute voltooi het. Die biblioteek kry volgende maand sy nuwe boeke.`, 'person-running'),
  ],
  asks: [
    k(1, `Watter sin is 'n feit?`, `Kaapstad lê aan die see.`, [`Kaapstad is die mooiste stad.`, `Die see is te koud om in te swem.`, `Almal moet Kaapstad besoek.`], `Dit kan bewys word. Die ander is menings.`),
    k(1, `Roosterkoek is lekkerder as pannekoek. Is dit 'n feit of 'n mening?`, `'n Mening, want dit hang af van wie dit sê`, [`'n Feit, want almal weet dit`, `'n Feit, want dit staan in 'n boek`, `'n Feit, want dit is in die teenwoordige tyd`], `Lekkerder is 'n meningswoord. Ander mag pannekoek verkies.`),
    k(1, `Wat is die kop van 'n nuusberig?`, `Die groot titel bo-aan die berig`, [`Die sin onder die foto van die gebeurtenis`, `Die laaste paragraaf van die hele berig`, `Die naam van die koerant bo-aan die bladsy`], `Die kop is groot en kort.`),
    k(1, `Watter vraagwoord vra na die plek?`, `Waar?`, [`Wie?`, `Wanneer?`, `Hoekom?`], `Waar? sê die plek waar iets gebeur het.`),
    k(2, `Wat is die kernparagraaf van 'n nuusberig?`, `Die eerste paragraaf met die kernfeite`, [`Die laaste paragraaf met die skrywer se mening`, `Die opskrif bo-aan die hele berig`, `Die onderskrif by die foto van die gebeurtenis`], `Dit gee kort antwoorde op Wie? Wat? Waar? Wanneer?`),
    k(2, `Wat is 'n onderskrif by 'n foto?`, `Die kort teks onder die foto`, [`Die groot titel van die hele berig`, `Die naam van die skrywer van die berig`, `Die laaste paragraaf aan die einde van die berig`], `Onder die foto staan die onderskrif.`),
    k(2, `"Meer as 200 leerders van Laerskool Bergsig in Worcester het aan 'n pret-hardloop deelgeneem." Waar het die hardloop plaasgevind?`, `By Laerskool Bergsig in Worcester`, [`In Kaapstad op die strand by die see`, `By 'n biblioteek in die middestad van Pretoria`, `In Kimberley by die groot gat`], `Waar? Laerskool Bergsig in Worcester.`),
    k(2, `"Die geleentheid het verlede Saterdag om 08:00 begin." Wanneer het die hardloop begin?`, `Saterdagoggend om 08:00`, [`Vrydagoggend om 08:00`, `Sondagmiddag om 14:00`, `Saterdagaand om 20:00 uur`], `Wanneer? Saterdag om 08:00.`),
    k(2, `"Die skool wou geld insamel vir nuwe boeke vir die biblioteek." Waarom het die skool die hardloop gehou?`, `Om geld vir nuwe boeke in te samel`, [`Om 'n nuwe sportveld vir die skool te bou`, `Omdat dit Saterdag was en niemand skool gehad het nie`, `Om die vinnigste leerder in die dorp te vind`], `Waarom? Vir nuwe boeke.`),
    k(2, `In watter persoon word nuusberigte gewoonlik geskryf?`, `Die derde persoon (hy, sy)`, [`Die eerste persoon (ek en ons) soos in 'n dagboek`, `Die tweede persoon (jy) soos in 'n brief`, `Dit maak glad nie saak watter persoon gebruik word nie`], `Die skrywer vertel oor ander en nie oor homself nie.`),
    k(3, `Watter kop pas die beste by die berig oor die hardloop by Laerskool Bergsig?`, `Leerders hardloop R8 000 vir nuwe boeke`, [`Worcester se lekkerste padkos vir al die lesers`, `Skoolhoof gaan na dertig jaar met pensioen`, `Hardloop is gesond vir kinders van alle ouderdomme`], `Die kop moet sê waaroor die berig gaan.`),
    k(3, `Watter sin hoort NIE in 'n nuusberig nie?`, `Dit was sonder twyfel die mooiste hardloop ooit.`, [`Altesaam R8 000 is deur die leerders ingesamel.`, `Die geleentheid het om 08:00 by die skool begin.`, `Lerato het die roete in net 24 minute voltooi.`], `Mooiste is 'n mening; nuusberigte gee feite.`),
    k(3, `"Die kinders het baie moeite gedoen," het hy gesê. Waarom gebruik 'n berig aanhalings?`, `Om iemand se presiese woorde te wys`, [`Om die berig langer en interessanter te maak`, `Om die skrywer se eie mening te wys`, `Om die kop vir die leser te verduidelik`], `Aanhalings wys wat 'n persoon werklik gesê het.`),
    k(3, `Watter teks begin die waarskynlikste met "Het jy al gewonder hoe...?"`, `'n Tydskrifartikel`, [`'n Nuusberig oor 'n ongeluk`, `'n Busrooster`, `'n Resep`], `Tydskrifartikels praat dikwels direk met die leser en gebruik vrae om nuuskierig te maak.`),
    k(3, `"Terwyl die ander meerkatte kos soek, staan een op sy agterpote en hou die lug dop. As hy gevaar sien, blaf hy 'n waarskuwing. Dan hardloop almal na die gat." Wat is die hoofgedagte?`, `Een meerkat hou wag vir die groep`, [`Meerkatte soek kos in die woestyn`, `Meerkatte graaf gate in die sand`, `Meerkatte hardloop baie vinnig na hul gat`], `Die hoofgedagte sê waaroor die paragraaf hoofsaaklik gaan.`),
    k(3, `"Terwyl die ander meerkatte kos soek, staan een op sy agterpote en hou die lug dop." Waarom staan die meerkat op sy agterpote?`, `Sodat hy gevaar kan sien kom`, [`Omdat hy baie honger is en kos soek`, `Omdat hy slaap en gemaklik wil lê`, `Omdat dit te warm is op die grond`], `Hy hou die lug dop, dus kyk hy uit na gevaar.`),
    k(4, `Watter vraag word NIE deur die berig oor die hardloop beantwoord nie? (Eerste leerder: Lerato, 24 min; R8 000 ingesamel; Saterdag 08:00.)`, `Wie het tweede gekom?`, [`Hoeveel geld is deur die leerders ingesamel?`, `Wie was die eerste leerder oor die streep?`, `Wanneer het die hardloop begin?`], `Die berig noem nie die tweede plek nie.`),
    k(4, `Watter sin bevat 'n meningswoord, al lyk dit soos 'n feit?`, `Die heerlike pannekoeke is op die skoolterrein verkoop.`, [`Die pannekoeke is op die skoolterrein deur die leerders verkoop.`, `Die skool het R8 000 vir boeke ingesamel.`, `Die hardloop het om 08:00 by die skool begin.`], `Heerlike is 'n mening; ander mag nie saamstem nie.`),
    k(4, `"'n Verlore kat, Mimi, is gister in Paarl gevind nadat sy twee dae weg was. Mev. Anna Botha het haar langs die spoorlyn gekry." Watter kop pas?`, `Verlore kat ná twee dae in Paarl gevind`, [`Kat is die beste troeteldier ter wêreld`, `Mev. Botha koop 'n nuwe huis in Paarl`, `Spoorlyne is te gevaarlik vir al die diere`], `Die kop gee die kern van die berig.`),
    k(4, `Waarom bly 'n nuusberig by die feite en hou die skrywer sy eie mening uit?`, `Die leser kry die feite en besluit self`, [`Omdat dit die berig baie korter en netter maak`, `Omdat meningswoorde nie mooi klink nie`, `Omdat die skrywer sy naam wil wegsteek`], `Dit maak die berig eerlik en betroubaar.`),
    k(4, `Watter beskrywing pas by 'n tydskrifartikel en nie by 'n kort nuusberig nie?`, `Dit praat direk met die leser en vra vrae`, [`Dit gee kort, saaklike feite sonder enige versiering`, `Dit beantwoord net Wie? Wat? Waar? en Wanneer?`, `Dit begin altyd met 'n kernparagraaf soos 'n nuusberig`], `Tydskrifartikels het dikwels 'n lewendiger, persoonliker styl.`),
    k(5, `A: "Die burgemeester het gesê die nuwe brug sal in Maart klaar wees." B: "Die nuwe brug sal in Maart klaar wees." Watter sin is die akkuraatste as feit?`, `A, want dit sê wie dit beweer`, [`B, want dit is korter en maklik om te lees`, `B, want dit klink asof die skrywer seker is`, `Albei is presies dieselfde as feite`], `A weergee net wat die burgemeester gesê het. B stel 'n toekoms-gebeurtenis as vaste feit.`),
    k(5, `Die kernparagraaf sê: "Twee leerders is Dinsdag ligtelik beseer toe hulle by 'n pretpark van die bus gestruikel het." Die kop is "Ernstige ongeluk by pretpark". Wat is die probleem met die kop?`, `Dit oordryf: ligtelik beseer is nie ernstig`, [`Dit is te kort vir 'n koerantkop`, `Dit sê nie wanneer die ongeluk gebeur het nie`, `Dit is in die verkeerde persoon geskryf`], `Die kop moet by die feite pas. Ligtelik beseer is nie ernstig nie.`),
    k(5, `Wie: Sipho Dlamini (10). Wat: wen skaakkampioenskap. Waar: Kimberley. Wanneer: Saterdag. Watter kernparagraaf gee die meeste van die vier antwoorde?`, `Sipho Dlamini (10) het Saterdag in Kimberley die skaakkampioenskap gewen.`, [`Sipho het in 'n belangrike kampioenskap gewen toe hy baie goed gespeel het.`, `Die skaakkampioenskap is Saterdag in Kimberley deur baie spelers gespeel.`, `Sipho Dlamini (10) het in Kimberley die skaakkampioenskap gewen.`], `Die eerste sin sê wie, wat, waar én wanneer.`),
  ],
};

// ---------------------------------------------------------------- 27 gedigte
const GEDIGBLAD = `<rect x="20" y="15" width="360" height="270" rx="10" fill="#fffdf5" ${S}/>
<rect x="60" y="48" width="240" height="22" rx="8" fill="#ffd9a8" ${S}/>
<rect x="60" y="98" width="240" height="22" rx="8" fill="#ffd9a8" ${S}/>
<rect x="60" y="168" width="240" height="22" rx="8" fill="#cfe8ff" ${S}/>
<rect x="60" y="218" width="240" height="22" rx="8" fill="#cfe8ff" ${S}/>
<circle cx="335" cy="59" r="15" fill="#ef8d3c" ${S}/><circle cx="335" cy="109" r="15" fill="#ef8d3c" ${S}/>
<circle cx="335" cy="179" r="15" fill="#4a90d9" ${S}/><circle cx="335" cy="229" r="15" fill="#4a90d9" ${S}/>
<g fill="#7d6bb8" stroke="#333" stroke-width="1.5"><circle cx="72" cy="143" r="6"/><circle cx="102" cy="143" r="6"/><circle cx="132" cy="143" r="6"/><circle cx="162" cy="143" r="6"/><circle cx="192" cy="143" r="6"/><circle cx="222" cy="143" r="6"/><circle cx="252" cy="143" r="6"/><circle cx="282" cy="143" r="6"/></g>
<path d="M60 143h230" stroke="#333" stroke-width="1" stroke-dasharray="3 4" fill="none" opacity="0.4"/>`;

const U27: Unit = {
  id: 'afrikaans-gedigte',
  title: B('Gedigte: rym, ritme en herhaling', 'Poems: rhyme, rhythm and repetition'),
  blurb: A('Klap saam, tel die lettergrepe en vind die rym in vier eie gedigte.'),
  pic: 'musical-notes',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry: rhyme, rhythm and repetition' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry and songs' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Reading and Viewing: Poetry' },
  ],
  pages: [
    pg('Rym en rymskema', `Rym beteken dat woorde dieselfde eindklank het: dak en skoolsak, hek en gek, weer en meer. In 'n gedig kom rym gewoonlik aan die einde van reëls.\n\nOm die rymskema te sien, gee jy elke nuwe eindklank 'n letter:\n\nAABB: reël 1 rym met 2, reël 3 met 4.\nABAB: reël 1 rym met 3, reël 2 met 4.\n\nOnthou: rym gaan oor die klank, nie die spelling nie. "Brood" en "groot" rym, al eindig hulle op verskillende letters.`, 'musical-note'),
    pg('Ritme en lettergrepe', `Ritme is die klop of die vloei van 'n reël. Jy hoor dit as jy saamklap. Elke klap is 'n lettergreep.\n\nSkol-lie wag vir my by die hek: 8 lettergrepe.\nSy stert wip heen en weer en weer: ook 8.\n\nAs reëls ewe veel lettergrepe het, loop die gedig glad. Let op: 'doringboom' is drie lettergrepe (do-ring-boom), en 'plasse' is twee (plas-se).`, 'drum', `Die woord "ritme" kom van die Griekse woord rhythmos, wat "vloei" beteken.`),
    pg('Klank en herhaling', `Digters speel met klanke:\n\n• Herhaling: dieselfde woord of reël kom weer (weer en weer en weer).\n• Klanknabootsing: 'n woord wat 'n geluid naboots (tik-tak, woef-woef, pang, plas).\n• Alliterasie: woorde met dieselfde begin-medeklinker (Slim slang sluip stil).\n\nAlmal laat die gedig lewendig klink en help jou om dit te onthou.`, 'speaker-high-volume'),
    pg(`Hoe lyk 'n gedig?`, `Hier is 'n gedig van vier reëls. Reël 1 en 2 het dieselfde kleur, want hulle rym. Tik die kolle.`, 'scroll', undefined, {
      svg: GEDIGBLAD,
      parts: [
        ['rymA1', 335, 59, 'Eindwoord reël 1', 'Die eindklank van reël 1. Reël 2 het dieselfde klank, dus rym hulle: A.'],
        ['rymA2', 335, 109, 'Eindwoord reël 2', 'Dit rym met reël 1. Saam vorm hulle die eerste rympaar.'],
        ['rymB1', 335, 179, 'Eindwoord reël 3', `Nuwe eindklank, dus 'n nuwe letter: B.`],
        ['rymB2', 335, 229, 'Eindwoord reël 4', 'Rym met reël 3: die rymskema is AABB.'],
        ['ritme', 72, 143, 'Lettergreep-kolle', `Elke kol is 'n klap, 'n lettergreep. Hierdie reël het 8.`],
      ],
    }),
    pg('Drie gedigte', `Reën\nPit-pit, pit-pit, daar op die dak,\ndie reën maak nat my skoolsak.\nEk speel in die plasse met stewels aan,\ndis lekker om in die modder te staan.\n\nSkollie\nSkollie wag vir my by die hek,\nhy blaf van blydskap, die klein gek!\nSy stert wip heen en weer en weer,\nen ek is lief vir hom al meer.\n\nKaroo-oggend\nDie son klim stadig oor die rant,\nen goud val oor die Karoo-land.\nDie wind sing sag in die doringboom,\nen ek luister soos in 'n droom.`, 'books'),
  ],
  asks: [
    k(1, `"Pit-pit, pit-pit, daar op die dak, die reën maak nat my skoolsak." Watter woord rym met "dak"?`, `skoolsak`, [`reën wat val`, `nat en koud`, `my eie sak`], `Dak en skoolsak eindig op dieselfde klank.`),
    k(1, `Wat is rym?`, `Woorde met dieselfde eindklank`, [`Woorde met dieselfde betekenis`, `Woorde wat met 'n hoofletter begin`, `Woorde wat dieselfde lank is`], `Rym gaan oor klank.`),
    k(1, `"Die klok het getik: tik-tak, tik-tak." Watter woorde boots 'n klank na?`, `tik-tak`, [`klok se naam`, `getik van tyd`, `het gesê`], `Tik-tak klink soos die klok.`),
    k(1, `Wat is herhaling in 'n gedig?`, `Dieselfde woord of reël kom weer`, [`Twee woorde wat rym met mekaar`, `Die gedig het altyd vier reëls`, `Die titel van die gedig is baie lank`], `Herhaling beteken: weer en weer.`),
    k(2, `In 'n gedig rym reël 1 met 2 en reël 3 met 4. Watter rymskema is dit?`, `AABB`, [`ABAB`, `ABBA`, `AAAA`], `Eerste twee reëls rym (AA), volgende twee rym (BB).`),
    k(2, `"Die wind sing sag in die doringboom." Watter woord rym met "doringboom"?`, `droom`, [`wind in die takke`, `sing 'n liedjie`, `sag en stil`], `Boom en droom het dieselfde eindklank.`),
    k(2, `Hoeveel lettergrepe het "Skollie wag vir my by die hek"?`, `8`, [`6`, `7`, `9`], `Skol-lie wag vir my by die hek.`),
    k(2, `Hoeveel lettergrepe het "stewels"?`, `2`, [`1`, `3`, `4`], `Stew-els.`),
    k(2, `Watter reël het alliterasie?`, `Slim slang sluip stil`, [`Die kat slaap op die mat`, `Ons gaan môre strand toe`, `Sipho lees 'n boek in die tuin`], `Slim, slang, sluip en stil begin almal met s.`),
    k(2, `"Ek speel in die plasse met stewels aan, dis lekker om in die modder te staan." Waaroor gaan hierdie twee reëls?`, `'n Kind wat in die reën speel`, [`'n Hond wat by die hek wag`, `'n Dag by die skool met die juffrou`, `'n Storm op die wye see`], `Die kind speel in plasse en modder.`),
    k(3, `Die strand is lank, die son is warm, / die see is koel en blou. / Ma hou my styf in haar arm, / en sê: "Ek is lief vir jou." Watter rymskema het hierdie vers?`, `ABAB`, [`AABB`, `ABBA`, `AAAA`], `Warm rym met arm (A), blou rym met jou (B): reël 1 en 3, reël 2 en 4.`),
    k(3, `"Die strand is lank, die son is warm." Watter woord rym met "warm"?`, `arm`, [`blou`, `lank`, `jou`], `Warm en arm eindig op -arm.`),
    k(3, `Watter reël het ook 8 lettergrepe soos "Skollie wag vir my by die hek"?`, `Sy stert wip heen en weer en weer`, [`Die wind sing sag in die doringboom`, `Ons lees en skryf en reken en leer`, `Tot die klok lui weer en weer`], `Sy stert wip heen en weer en weer = 8. Doringboom het drie lettergrepe, dus het die reël 'Die wind sing sag in die doringboom' 9.`),
    k(3, `Watter een is NIE klanknabootsing nie?`, `blou`, [`tik-tak`, `pang`, `woef-woef`], `Blou is 'n kleur; die ander boots klanke na.`),
    k(3, `"Ek speel in die plasse met stewels aan, dis lekker om in die modder te staan." Watter gevoel kry jy?`, `Blydskap oor speel in die reën`, [`Angs vir die donker reën`, `Verveling by die skool die hele dag`, `Hartseer oor 'n verlore hond`], `Die kind sê dit is "lekker": hy of sy geniet dit.`),
    k(3, `"Sy stert wip heen en weer en weer." Wat doen die herhaling van "weer"?`, `Dit wys hoe aanhoudend die stert beweeg`, [`Dit wys dat die hond slaap`, `Dit laat die reël met 'n ander woord rym`, `Dit verander die hele tema van die gedig`], `Die herhaling klink soos die heen-en-weer-beweging.`),
    k(4, `Hoeveel lettergrepe het die reël "Die wind sing sag in die doringboom"?`, `9`, [`7`, `8`, `10`], `Die(1) wind(2) sing(3) sag(4) in(5) die(6) do(7) ring(8) boom(9). Doringboom het drie lettergrepe.`),
    k(4, `"Pit-pit, pit-pit, daar op die dak" het 8 lettergrepe. "Ek speel in die plasse met stewels aan" het 10. Hoeveel méér is die tweede?`, `2`, [`1`, `3`, `4`], `10 − 8 = 2.`),
    k(4, `In die gedig rym "hek" met "gek". Watter woord sou die rym BREEK as dit as laaste woord van reël 2 gebruik word?`, `hond`, [`plek`, `spek`, `tjek`], `Hond het nie dieselfde eindklank as hek nie. Die ander rym wel.`),
    k(4, `Wat is die verskil tussen herhaling en rym?`, `Herhaling is dieselfde woord weer; rym is ander woorde met dieselfde eindklank`, [`Herhaling gebruik net klanke; rym gebruik net geskrewe letters`, `Rym kom net in die middel van reëls voor en nooit aan die einde van 'n reël nie`, `Hulle is eintlik presies dieselfde ding met twee name`], `By herhaling sê jy dieselfde woord weer. By rym het verskillende woorde dieselfde klank.`),
    k(4, `"Die son klim stadig oor die rant, en goud val oor die Karoo-land." Watter stemming het hierdie reëls?`, `Rustig en vredig`, [`Gejaagd en bang`, `Kwaad en ongeduldig`, `Snaaks en baie lawaaierig`], `Stadig, goud en sag skep 'n rustige prentjie.`),
    k(5, `Reël 1 is: "Ek sit by die dam, die lug is blou" (9 lettergrepe). Watter reël pas die beste by 'n AABB-rym én dieselfde ritme?`, `en ek dink aan my maats en aan jou`, [`en dink aan jou`, `en ek hoor die voëls sing in die bome`, `en die dam is koud en baie diep en groot en blou en nat`], `Die eerste rym met blou en het ook 9 lettergrepe. Die ander is te kort, rym nie, of is te lank.`),
    k(5, `Hoeveel lettergrepe het die twee reëls saam? "Die son klim stadig oor die rant, / en goud val oor die Karoo-land."`, `16`, [`14`, `15`, `17`], `Reël 1: 8; reël 2: en goud val oor die Ka-roo-land = 8. 8 + 8 = 16.`),
    k(5, `Watter reël het alliterasie én klanknabootsing?`, `Plip-plop, plip-plop, plas die plasse`, [`Pang! sê die geweer by die ou plaashek`, `Die slim slang sluip stil deur die gras`, `Die kat slaap op die sagte mat`], `Plip-plop boots die geluid na, en plip, plop, plas en plasse begin almal met p. Die ander het die een of die ander nie.`),
  ],
};

// ---------------------------------------------------------------- 28 paragraaf en skryfproses
const SANDWICH = `<ellipse cx="200" cy="268" rx="170" ry="20" fill="#e9eef5" ${S}/>
<path d="M85 120 Q85 45 200 45 Q315 45 315 120 Z" fill="#e8b86d" ${S}/>
<path d="M120 80h12M170 66h12M225 72h12M270 90h12" stroke="#fff3d0" stroke-width="3" stroke-linecap="round"/>
<path d="M75 122 Q95 142 115 122 Q135 142 155 122 Q175 142 195 122 Q215 142 235 122 Q255 142 275 122 Q295 142 325 122 L325 138 L75 138 Z" fill="#7bc86c" ${S} stroke-linejoin="round"/>
<rect x="85" y="138" width="230" height="22" rx="6" fill="#ef6b5b" ${S}/>
<path d="M80 160 L320 160 L300 188 L100 188 Z" fill="#ffd95a" ${S} stroke-linejoin="round"/>
<rect x="85" y="188" width="230" height="18" rx="6" fill="#d98f7c" ${S}/>
<path d="M85 206 H315 V222 Q315 244 290 244 H110 Q85 244 85 222 Z" fill="#e8b86d" ${S}/>`;

const U28: Unit = {
  id: 'afrikaans-paragraaf',
  title: B('Skryf: die paragraaf en die skryfproses', 'Writing: the paragraph and the writing process'),
  blurb: A(`Bou 'n paragraaf soos 'n toebroodjie en werk deur die stappe van goeie skryf.`),
  pic: 'memo',
  ages: ['9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Paragraphs and the writing process' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Paragraphs and the writing process' },
    { grade: 6, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Paragraphs and the writing process' },
  ],
  pages: [
    pg('Een idee per paragraaf', `'n Paragraaf is 'n groepie sinne oor een idee. As jy by 'n nuwe idee kom, begin jy 'n nuwe paragraaf op 'n nuwe reël.\n\n'n Goeie paragraaf het:\n• 'n kernsin: dit sê waaroor die paragraaf gaan (gewoonlik die eerste sin);\n• ondersteunende sinne: besonderhede, voorbeelde en redes;\n• 'n slotsin: dit rond af.\n\nAlle sinne hoort by dieselfde idee. 'n Sin wat nie pas nie, moet uit.`, 'page-facing-up'),
    pg('Die paragraaf-toebroodjie', `Dink aan 'n toebroodjie: die boonste snytjie is die kernsin, die vulsel is die besonderhede en die onderste snytjie is die slotsin. Alles lê op een bord: een idee.`, 'sandwich', undefined, {
      svg: SANDWICH,
      parts: [
        ['kern', 200, 85, 'Kernsin', 'Die boonste snytjie: sê reguit waaroor die paragraaf gaan.'],
        ['besonder', 200, 148, 'Besonderhede', 'Die vulsel: ondersteunende sinne met feite, voorbeelde en redes.'],
        ['vulsel2', 200, 175, 'Meer besonderhede', 'Elke laag voeg iets by. Hoe meer ondersteuning, hoe sterker die paragraaf.'],
        ['slot', 200, 228, 'Slotsin', 'Die onderste snytjie: maak die paragraaf toe en onthou die hoofgedagte.'],
        ['bord', 200, 268, 'Een bord, een idee', 'Alles in die paragraaf gaan oor een idee.'],
      ],
    }),
    pg('Verbindingswoorde', `Verbindingswoorde plak sinne aan mekaar en wys hoe hulle verband hou:\n• volgorde: eerstens, tweedens, daarna, laastens, ten slotte\n• byvoeging: ook, verder\n• rede: omdat, daarom, want\n\nVoorbeeld: Ons skool het 'n tuin. Eerstens groei daar groente. Verder is dit 'n plek vir leer. Daarom is ons trots daarop.\n\nTen slotte hoort meestal naby die einde van die paragraaf.`, 'link'),
    pg('Die skryfproses', `Goeie skrywers skryf nie net een keer nie. Hulle gaan deur stappe:\n\n1. Dinkskrum: skryf idees neer, byvoorbeeld in 'n kopkaart (onderwerp in die middel, idees as takke).\n2. Eerste weergawe: skryf alles neer.\n3. Hersien: kyk na inhoud en volgorde. Is alles duidelik? Pas elke sin?\n4. Redigeer: verbeter spelling, leestekens en hoofletters.\n5. Proeflees: lees dit nog een keer deur vir oorgeslaande foute.\n6. Finale weergawe: skryf of tik die skoon kopie.`, 'writing-hand'),
    pg('Voorbeeld', `My gunsteling-dier is die skilpad. Eerstens is hy rustig en nooit haastig nie. Tweedens dra hy sy eie huis op sy rug, sodat hy altyd veilig is. Verder kan sommige skilpaaie meer as honderd jaar oud word. Daarom dink ek die skilpad is een van die interessantste diere.\n\nSoek die kernsin, die besonderhede en die slotsin. Watter verbindingswoorde sien jy?`, 'turtle'),
  ],
  asks: [
    k(1, `Wat is 'n kernsin?`, `Die sin wat die hoofgedagte gee`, [`Die laaste sin van 'n lang storie`, `Die sin met die meeste woorde in`, `Die titel van die boek of storie`], `Die kernsin gee die hoofgedagte.`),
    k(1, `Oor hoeveel idees gaan 'n goeie paragraaf?`, `Een`, [`Twee`, `Drie`, `So veel as moontlik`], `Een paragraaf, een idee.`),
    k(1, `Watter woord is 'n verbindingswoord?`, `eerstens`, [`tafeltjie`, `grootste`, `loopbaan`], `Eerstens wys die volgorde.`),
    k(1, `Wat is die eerste stap van die skryfproses?`, `Dinkskrum`, [`Finale weergawe`, `Proeflees`, `Redigeer`], `Jy dink eers aan idees voor jy skryf.`),
    k(2, `Lees: (1) Daar groei groente soos beet en wortels. (2) Ons skool het 'n pragtige tuin. (3) Die kinders gee elke dag water. (4) Dit is dus 'n plek waar ons leer en saamwerk. Watter sin is die kernsin?`, `Ons skool het 'n pragtige tuin.`, [`Daar groei groente soos beet en wortels.`, `Die kinders gee elke dag water.`, `Dit is dus 'n plek waar ons leer en saamwerk.`], `Dit sê waaroor die paragraaf gaan; die ander gee besonderhede of rond af.`),
    k(2, `Watter sin pas NIE? "Ons skool het 'n pragtige tuin. Daar groei groente soos beet en wortels. Pa ry 'n rooi kar. Die kinders gee elke dag water."`, `Pa ry 'n rooi kar.`, [`Daar groei groente soos beet en wortels.`, `Die kinders gee elke dag water.`, `Ons skool het 'n pragtige tuin.`], `Dit gaan nie oor die tuin nie.`),
    k(2, `"My hond Skollie is baie slim. Hy kan sit, lê en rol. Hy maak die hek met sy snoet oop. Dis hoekom ek dink Skollie die slimste hond is." Watter sin is die slotsin?`, `Dis hoekom ek Skollie die slimste hond vind.`, [`Hy kan sit, lê en rol as ek vir hom sê.`, `My hond Skollie is baie slim en lief vir my.`, `Hy maak die hek met sy snoet vanself oop.`], `Die laaste sin sluit af.`),
    k(2, `Wat doen jy by die stap hersien?`, `Jy kyk na inhoud en volgorde`, [`Jy verbeter net die spelling`, `Jy skryf die titel bo-aan`, `Jy gee die opstel in by die juffrou`], `Hersien gaan oor wat jy sê en in watter volgorde.`),
    k(2, `Wat doen jy by die stap redigeer?`, `Jy verbeter spelling, leestekens, hoofletters`, [`Jy skryf nuwe idees vir die hele opstel neer`, `Jy verander die volgorde van al die paragrawe`, `Jy kies 'n goeie opskrif vir die opstel`], `Redigeer is die foutjies regmaak.`),
    k(2, `Wat is 'n kopkaart?`, `'n Kaart met die onderwerp in die middel en idees as takke`, [`'n Kaart van Suid-Afrika wat al sy provinsies en hoofstede wys`, `'n Lys van baie moeilike woorde met hulle betekenisse langsaan`, `'n Tekening van 'n mens se kop met die gesig en hare`], `Dit help jou om idees te versamel.`),
    k(3, `Watter volgorde van die skryfproses is reg?`, `dinkskrum, eerste weergawe, hersien, redigeer, proeflees, finale weergawe`, [`eerste weergawe, dinkskrum, redigeer, hersien, finale weergawe, proeflees`, `dinkskrum, redigeer, eerste weergawe, hersien, proeflees, finale weergawe`, `hersien, dinkskrum, eerste weergawe, proeflees, redigeer, finale weergawe`], `Jy beplan, skryf, hersien, redigeer en proeflees voor die finale weergawe.`),
    k(3, `Kies die regte verbindingswoord: "Ons het binne gebly, ___ dit het gereën."`, `omdat`, [`daarom`, `eerstens`, `ten slotte`], `Omdat gee die rede. Daarom sou die oorsaak omkeer.`),
    k(3, `Die kernsin is "Die Karoo is 'n droë streek." Watter sin ondersteun dit NIE?`, `Kaapstad het 'n beroemde berg.`, [`Daar val min reën in die streek.`, `Die gras is dor in die somer.`, `Riviere is dikwels heeltemal droog.`], `Dit gaan oor Kaapstad en nie oor droogte nie.`),
    k(3, `Wanneer begin jy 'n nuwe paragraaf?`, `Wanneer jy by 'n nuwe idee kom`, [`Na elke drie sinne wat jy skryf`, `Wanneer jy moeg word van skryf`, `Wanneer jy die woord "en" skryf`], `Een idee per paragraaf.`),
    k(3, `Wat wys eerstens, tweedens en ten slotte?`, `Die volgorde van idees of stappe`, [`Die rede vir iets wat gebeur het`, `Dat iets nie waar is nie`, `Wie in die storie praat`], `Dit is volgorde-woorde.`),
    k(3, `Wat staan in die middel van 'n kopkaart?`, `Die onderwerp`, [`Die slotsin`, `Die spelfoute`, `Die datum`], `Al die idees groei uit die onderwerp.`),
    k(4, `Hierdie sinne is deurmekaar: (1) Daarna het ons 'n vuur gemaak en worse gebraai. (2) Eers het ons die tent opgeslaan. (3) Ons het verlede naweek in die Bosveld gekamp. (4) Dit was 'n wonderlike naweek. Watter volgorde maak die beste paragraaf?`, `3, 2, 1, 4`, [`2, 3, 1, 4`, `4, 3, 2, 1`, `1, 2, 3, 4`], `Sin 3 sê waaroor dit gaan, sin 2 en 1 volg in volgorde, en sin 4 sluit af.`),
    k(4, `"Eerstens het ons verf gekoop. Daarna het ons die muur geverf. Laastens het ons die kwaste skoongemaak." Watter kernsin pas die beste?`, `Ons klas het 'n muur geverf.`, [`Verf is baie duur in winkels.`, `Kwaste is nodig vir die werk.`, `Die muur was vuil en oud.`], `Die kernsin moet die hele paragraaf dek.`),
    k(4, `Anna lees haar opstel en sien dat twee sinne omgeruil moet word. Watter stap doen sy?`, `Hersien`, [`Redigeer`, `Proeflees`, `Dinkskrum`], `Die volgorde van sinne is deel van die inhoud.`),
    k(4, `Pieter verbeter 'n spelfout en sit 'n hoofletter by 'n naam. Watter stap is dit?`, `Redigeer`, [`Hersien`, `Dinkskrum`, `Eerste weergawe`], `Spelling, leestekens en hoofletters word by redigeer reggemaak.`),
    k(4, `Waarom is dit 'n probleem as 'n paragraaf met "Ten slotte" begin?`, `Dit wys die einde by die begin`, [`Dit is 'n spelfout van die skrywer`, `Dit klink te lank vir 'n paragraaf`, `Dit moet altyd 'n vraag wees`], `Ten slotte hoort naby die einde.`),
    k(5, `Sinne: A "Verder moet jy genoeg water drink." B "Daarom is dit slim om gesond te leef." C "Eerstens moet jy gesonde kos eet." D "Gesonde gewoontes hou jou liggaam sterk." E "Laastens moet jy elke dag beweeg." Watter volgorde maak die beste paragraaf?`, `D, C, A, E, B`, [`C, A, E, D, B`, `D, A, C, E, B`, `B, C, A, E, D`], `D is die kernsin, C-A-E volg in volgorde (eerstens, verder, laastens) en B rond af.`),
    k(5, `"Ek hou van my skool. Ons skool het 'n groot sportveld. My boetie hou van sokker. Vandag het ons ook geld ingesamel." Wat is die grootste fout van hierdie paragraaf?`, `Dit spring van idee na idee`, [`Dit het te min sinne`, `Dit begin met 'n kernsin`, `Dit gebruik te veel verbindingswoorde`], `Die sinne gaan nie almal oor dieselfde idee nie.`),
    k(5, `Waarom hersien jy eers en redigeer jy daarna?`, `Spelling regmaak is nutteloos as sinne later skrap`, [`Spelling maak glad nie saak by 'n opstel nie`, `Redigeer is baie moeiliker as om te hersien`, `Hersien verander net die slotsin van die hele opstel`], `Eers die inhoud, dan die fyn foutjies.`),
  ],
};

// ---------------------------------------------------------------- 29 vertelling
const KAARTE = `<g ${S}>
<rect x="11" y="80" width="66" height="130" rx="10" fill="#cfe8ff"/>
<rect x="89" y="80" width="66" height="130" rx="10" fill="#ffd9a8"/>
<rect x="167" y="80" width="66" height="130" rx="10" fill="#f5b5c8"/>
<rect x="245" y="80" width="66" height="130" rx="10" fill="#fff3b0"/>
<rect x="323" y="80" width="66" height="130" rx="10" fill="#c7f0c2"/>
</g>
<g ${S} stroke-linejoin="round">
<path d="M26 142 L44 118 L62 142 Z" fill="#e8743b"/><rect x="31" y="142" width="26" height="22" fill="#fff"/>
<path d="M130 108 L110 148 L126 148 L114 178 L142 134 L126 134 Z" fill="#ffd23f"/>
<circle cx="188" cy="130" r="7" fill="#fff"/><circle cx="212" cy="150" r="7" fill="#fff"/><circle cx="190" cy="170" r="7" fill="#fff"/>
<circle cx="278" cy="140" r="20" fill="#ffd23f"/><path d="M270 164 h16 v10 h-16 Z" fill="#999"/>
<path d="M356 170 C320 140 336 118 356 138 C376 118 392 140 356 170 Z" fill="#e85d5d"/>
</g>
<path d="M30 250 H360" stroke="#333" stroke-width="4" stroke-linecap="round"/><path d="M345 238 L365 250 L345 262" fill="none" stroke="#333" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="#333"><path d="M78 145 l9 0 m-4 -5 l5 5 l-5 5" stroke="#333" stroke-width="3" fill="none"/><path d="M156 145 l9 0 m-4 -5 l5 5 l-5 5" stroke="#333" stroke-width="3" fill="none"/><path d="M234 145 l9 0 m-4 -5 l5 5 l-5 5" stroke="#333" stroke-width="3" fill="none"/><path d="M312 145 l9 0 m-4 -5 l5 5 l-5 5" stroke="#333" stroke-width="3" fill="none"/></g>`;

const U29: Unit = {
  id: 'afrikaans-vertelling',
  title: B('Skryf: stories en persoonlike vertelling', 'Writing: stories and personal narratives'),
  blurb: A(`Skryf 'n storie wat 'n begin, 'n probleem en 'n goeie einde het.`),
  pic: 'writing-hand',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Narrative writing and personal narratives' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Narrative writing' },
    { grade: 6, term: 3, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Short stories' },
  ],
  pages: [
    pg(`Hoe 'n storie gebou is`, `'n Vertelling het dele wat in volgorde kom:\n\n1. Inleiding: wie, waar en wanneer.\n2. Probleem: iets gebeur.\n3. Gebeure: die karakters probeer iets doen.\n4. Oplossing: die probleem word opgelos.\n5. Afsluiting: die einde, dikwels wat die karakter gevoel of geleer het.\n\nTik die kaarte om elke deel te sien.`, 'open-book', undefined, {
      svg: KAARTE,
      parts: [
        ['inleiding', 44, 195, 'Inleiding', 'Wie? Waar? Wanneer? Dis hier waar jy die karakters en die plek voorstel.'],
        ['probleem', 122, 195, 'Probleem', 'Iets gaan skeef of iets moet gebeur. Dit hou die leser nuuskierig.'],
        ['gebeure', 200, 195, 'Gebeure', 'Die karakters probeer die probleem hanteer. Een ding lei tot die volgende.'],
        ['oplossing', 278, 195, 'Oplossing', 'Die probleem word opgelos. Dit is die oomblik van die meeste spanning of verligting.'],
        ['afsluiting', 356, 195, 'Afsluiting', 'Die einde: wat het die karakter geleer of gevoel?'],
      ],
    }),
    pg('Verlede tyd en tydwoorde', `Stories word in die verlede tyd vertel: Ek het gespeel. Ons het geloop. Hy het gesing. Die werkwoord word met het en ge- gebou. Bly in dieselfde tyd; moenie middel in die storie na die teenwoordige tyd spring nie.\n\nTydwoorde wys die volgorde:\neers, toe, daarna, terwyl, skielik, later, uiteindelik, die volgende dag.\n\n"Toe" beteken in die verlede: Toe ons by die see aankom, het die son geskyn.`, 'hourglass-not-done'),
    pg('Gesprek en beeldende woorde', `Dialoog (gesprek) skryf jy in aanhalingstekens. Elke nuwe spreker kry 'n nuwe reël:\n\n"Dis koud!" het ek geskree.\n"Kom, ons gaan speel," het Ma gelag.\n\nBeeldende woorde laat die leser sien, hoor en voel. In plaas van "Die see was groot" skryf jy: "Die golwe het donderend teen die rotse gebreek." In plaas van "Sy was bang" skryf jy: "Haar hande het gebewe."`, 'speech-balloon'),
    pg('My eerste dag by die strand', `Verlede Desember het ons vir die eerste keer na die see gery. Ek was tien jaar oud en ek het nog nooit 'n golf gesien nie. Toe ons by Hermanus aankom, het die son helder geskyn. Eers het ek net by die water gestaan, want ek was bang.\n\nSkielik het 'n golf my voete natgemaak. "Dis koud!" het ek geskree, maar toe het ek gelag. Daarna het ek en my boetie 'n sandkasteel gebou terwyl Ma die kos uitgepak het. Teen die aand was ek moeg, bruin gebrand en baie gelukkig. Ek sal daardie dag nooit vergeet nie.\n\nHierdie is 'n persoonlike vertelling: dit gaan oor iets wat die skrywer self beleef het, in die eerstepersoon ("ek").`, 'beach-with-umbrella'),
  ],
  asks: [
    k(1, `Watter deel van 'n storie sê wie, waar en wanneer?`, `Die inleiding`, [`Die oplossing`, `Die afsluiting`, `Die probleem`], `Die inleiding stel karakters en plek voor.`),
    k(1, `Watter sin is in die verlede tyd?`, `Ek het gister gespeel.`, [`Ek speel nou saam met my maats.`, `Ek gaan môre saam met hulle speel.`, `Ek wil graag saam met hulle speel.`], `Het + ge- maak die verlede tyd.`),
    k(1, `Watter woord wys volgorde in tyd?`, `daarna`, [`bietjie`, `mooiste`, `groter`], `Daarna sê wat volgende gebeur het.`),
    k(1, `Hoe skryf jy dialoog?`, `In aanhalingstekens`, [`Binne hakies na elke sin`, `Met 'n sterretjie voor elke reël`, `Sonder enige spesiale teken`], `Wat iemand sê, gaan tussen aanhalingstekens.`),
    k(2, `Watter sin hoort eerste? (a) Toe het ek die water ingehardloop. (b) Eers het ek my skoene uitgetrek. (c) Daarna het ek 'n sandkasteel gebou.`, `Eers het ek my skoene uitgetrek.`, [`Toe het ek die water ingehardloop.`, `Daarna het ek 'n sandkasteel gebou.`, `Dit maak nie saak nie.`], `Eers wys dat dit die eerste stap is.`),
    k(2, `Watter sin is die beste storie-inleiding?`, `Dit was 'n warm dag toe Lerato strand toe gestap het.`, [`Die einde van die lang en warm dag was uiteindelik daar.`, `Toe het almal moeg en tevrede weer huis toe gegaan.`, `Dit was alles wat daar daardie dag kon gebeur.`], `Die inleiding sê wanneer, waar en wie.`),
    k(2, `"Gister het ons na die see gery. Ons het sandkastele gebou. Toe loop Ma na die winkel." Watter sin is in die verkeerde tyd?`, `Toe loop Ma na die winkel.`, [`Gister het ons na die see gery.`, `Ons het sandkastele gebou.`, `Almal is korrek.`], `Dit moet wees: Toe het Ma na die winkel geloop.`),
    k(2, `Watter sin is die beeldendste?`, `Die golwe het donderend teen rotse gebreek.`, [`Die see was baie groot, blou en baie mooi.`, `Daar was baie golwe in die see by die strand.`, `Ek het die see van baie ver af gesien.`], `Beeldende woorde laat jou die gebeure sien en hoor.`),
    k(2, `"Ek bou 'n sandkasteel terwyl Ma die kos uitpak." Wat beteken terwyl?`, `Op dieselfde tyd`, [`Daarna, as die ander ding klaar is`, `Voor dit alles begin het`, `Nooit, in die hele storie`], `Albei dinge gebeur gelyk.`),
    k(2, `Watter sin is in die eerste persoon?`, `Ek het my voete in die water gesteek.`, [`Hy het sy voete in die water gesteek.`, `Sy het haar voete in die water gesteek.`, `Hulle het hul voete in die water gesteek.`], `Die verteller sê "ek".`),
    k(3, `Watter sin is reg geskryf?`, `"Dis koud!" het ek geskree.`, [`Dis koud! het ek geskree.`, `"Dis koud!" Het ek geskree.`, `"Dis koud! het ek geskree."`], `Die gesproke woorde gaan tussen aanhalingstekens en die spreker-gedeelte buite, met 'n kleinletter.`),
    k(3, `Wanneer begin jy 'n nuwe reël in 'n gesprek?`, `Wanneer 'n nuwe persoon praat`, [`Na elke komma in die gesprek`, `Wanneer die bladsy vol is`, `Wanneer 'n sin baie lank word`], `Elke spreker kry sy eie reël.`),
    k(3, `Watter sin wys dat Sipho bang is, sonder om dit te sê?`, `Sipho se hande het gebewe, sy hart het geklop.`, [`Sipho was heeldag by die huis en het gelees.`, `Sipho het 'n blou hemp en lang broek aangehad.`, `Sipho het sy ma by die voordeur gegroet.`], `Gebewe hande en hartklop wys vrees.`),
    k(3, `Watter woord pas? "Ons het sandkastele gebou ___ Ma die kos uitgepak het."`, `terwyl`, [`eers`, `daarna`, `skielik`], `Terwyl verbind twee dinge wat gelyk gebeur.`),
    k(3, `Wat gebeur in die afsluiting van 'n vertelling?`, `Die storie word afgerond met 'n gevoel of les`, [`Die karakters en die plek word aan die leser voorgestel`, `Die probleem word hier vir die eerste keer gewys`, `Die spanning is op sy hoogste punt`], `Die afsluiting is die einde.`),
    k(3, `Watter slot pas die beste by "My eerste dag by die strand"?`, `Ek sal daardie dag nooit vergeet nie.`, [`Die golwe is nat en koud en groot.`, `Strande het sand en klippe en skulpe.`, `Toe begin dit hard reën oor die dorp.`], `Dit rond af met 'n gevoel en pas by 'n persoonlike vertelling.`),
    k(4, `Hierdie gebeure is deurmekaar: (1) Pieter het Skollie gesoek. (2) Hy het Skollie onder die brug gekry. (3) Op 'n Saterdag het Skollie weggeloop. (4) Pieter was baie bly en het hom vasgehou. (5) Pieter was bekommerd. Watter volgorde is reg?`, `3, 5, 1, 2, 4`, [`5, 3, 1, 2, 4`, `3, 1, 5, 4, 2`, `1, 3, 2, 5, 4`], `Eers loop die hond weg, dan die bekommernis, die soek, die vind en die blydskap.`),
    k(4, `"Ons het by die dam gekom. Sipho trek sy skoene uit en spring in. Die water was koud." Watter sin is in die verkeerde tyd?`, `Sipho trek sy skoene uit.`, [`Ons het by die dam gekom.`, `Die water was koud.`, `Almal is in die regte tyd.`], `Dit moet wees: Sipho het sy skoene uitgetrek en ingespring.`),
    k(4, `Watter opening trek die leser die beste in?`, `Donderweer het die huis laat bewe toe ek wakker word.`, [`Ek het 'n storie om vir julle almal te vertel.`, `Dit was 'n baie gewone dag vir almal in die dorp.`, `Eendag, lank, lank gelede, het daar iemand in 'n dorp gewoon.`], `Dit wys 'n tyd, 'n plek en spanning.`),
    k(4, `"Die ou man het stadig geloop." Watter herskryf is die beste?`, `Die ou man het met swaar tree gesukkel.`, [`Die ou man het baie gestap.`, `Die man was baie oud en grys.`, `Die ou man het stadig stadig stadig geloop.`], `Beeldende woorde en besonderhede maak die prentjie duidelik.`),
    k(4, `Wat maak "My eerste dag by die strand" 'n persoonlike vertelling?`, `Die skrywer vertel sy eie ervaring as "ek"`, [`Diere praat met mekaar en met die mense in die storie`, `Die storie speel in 'n towerland met draakkoninge af`, `Die verteller is 'n vreemdeling wat die see net gesien het`], `Persoonlik beteken: oor die skrywer se eie ervaring.`),
    k(5, `Watter sin gebruik "toe" reg?`, `Toe ons by die see kom, het dit gereën.`, [`Toe ons môre by die see aankom, sal dit reën.`, `Toe ek nou skryf, hou ek van stories.`, `Toe ek eendag groot is, gaan ek soontoe.`], `Toe beteken wanneer in die verlede.`),
    k(5, `"Ek was bang en toe was ek veilig." Hoe kan jy hierdie opsomming in 'n goeie vertelling verander?`, `Wys wat ek gesien en gedoen het`, [`Dit net korter en vinniger maak`, `Alle dialoog uit die storie verwyder`, `Alles in die teenwoordige tyd skryf`], `Besonderhede en gebeure maak 'n opsomming 'n storie.`),
    k(5, `"Anna het in die Bosveld gebly. Een dag het sy 'n olifant gesien. Sy was baie bang. Dit was 'n wonderlike dag." Watter storiedeel ontbreek die duidelikste?`, `Die oplossing: wat sy gedoen het`, [`Die inleiding met die karakter en die plek`, `Die ruimte waar alles gebeur het`, `Die titel van die storie`], `Die probleem is daar, maar ons weet nie hoe sy dit hanteer het nie.`),
  ],
};

// ---------------------------------------------------------------- 30 prosedure
const KAART = `<rect x="0" y="0" width="400" height="300" fill="#eaf5dc"/>
<rect x="120" y="70" width="30" height="230" fill="#d4d4d4"/><rect x="120" y="70" width="270" height="30" fill="#d4d4d4"/>
<path d="M135 295 V95 M135 85 H385" stroke="#fff" stroke-width="2" stroke-dasharray="8 6" fill="none"/>
<g ${S} stroke-linejoin="round">
<rect x="25" y="170" width="75" height="70" fill="#f5b5c8"/><path d="M20 170 L62 140 L105 170 Z" fill="#e8743b"/>
<rect x="55" y="62" width="58" height="38" fill="#ffd9a8"/>
<rect x="180" y="24" width="60" height="38" fill="#cfe8ff"/>
<rect x="265" y="24" width="75" height="38" fill="#c7f0c2"/>
<rect x="190" y="125" width="70" height="45" fill="#fff3b0"/><rect x="290" y="125" width="60" height="45" fill="#e6dcc0"/>
</g>
<rect x="95" y="196" width="12" height="16" fill="#8a6a3d" ${S}/>
<path d="M100 205 H135 V85 H305 V66" fill="none" stroke="#e8743b" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M300 76 L305 64 L310 76" fill="none" stroke="#e8743b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;

const U30: Unit = {
  id: 'afrikaans-prosedure',
  title: B('Skryf: instruksies, resepte en aanwysings', 'Writing: instructions, recipes and directions'),
  blurb: A(`Stap vir stap: hoe jy 'n resep, 'n knutsel en 'n roete só skryf dat enigiemand dit kan volg.`),
  pic: 'pancakes',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 4, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Instructions, procedures and directions' },
    { grade: 4, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Procedures' },
    { grade: 5, term: 1, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Instructions and directions' },
    { grade: 6, term: 2, subject: 'Afrikaans Huistaal', topic: 'Writing and Presenting: Instructions and directions' },
  ],
  pages: [
    pg(`Wat is 'n prosedure?`, `'n Prosedure sê stap vir stap hoe jy iets doen: 'n resep, 'n knutselinstruksie, 'n speletjie se reëls of aanwysings na 'n plek.\n\nDit het:\n• 'n doel of titel (wat gaan jy maak?),\n• materiaal of bestanddele (wat het jy nodig?),\n• stappe in die regte volgorde, gewoonlik genommer.\n\nElke stap is 'n opdrag: dit begin met die werkwoord. Meng die meel. Klits die eier. Draai links. Moenie die opdragte omruil nie!`, 'clipboard'),
    pg('Resep: pannekoek', `Bestanddele: 1 koppie (250 ml) koekmeel, 1 eier, 1 koppie (250 ml) melk, 'n knippie sout, olie vir bak.\n\n1. Meng die meel en sout in 'n groot bak.\n2. Klits die eier en melk saam in 'n ander bak.\n3. Giet die melkmengsel by die meel en klits tot dit glad is, sodat daar geen klonte is nie.\n4. Laat die beslag 15 minute staan.\n5. Verhit 'n bietjie olie in 'n pan.\n6. Giet 'n lepel beslag in die warm pan en bak tot dit onderaan goudbruin is.\n7. Draai die pannekoek om en bak die ander kant.\n\nDie "sodat" gedeelte gee die rede vir 'n stap.`, 'pancakes'),
    pg('Resep: roosterkoek', `Roosterkoek word oor warm kole gebraai. Maak seker 'n grootmens help by die vuur.\n\nStappe in volgorde:\n1. Meng die droë bestanddele (meel, sout, suiker en kitsgis) in 'n bak.\n2. Voeg louwarm water by en meng tot 'n deeg.\n3. Knie die deeg tien minute lank.\n4. Laat die deeg rys tot dit dubbel so groot is.\n5. Vorm platterige balle en laat hulle nog 20 minute rys.\n6. Braai dit oor warm kole en draai een keer om.\n\nDie volgorde maak saak: jy kan nie braai voor jy die deeg gemaak het nie.`, 'bread'),
    pg('Aanwysings: van die skool na die biblioteek', `Stap by die skoolhek uit en draai links in Kerkstraat. Loop reguit tot by die winkel op die hoek (ongeveer 200 meter). Draai daar regs in Mielie-laan. Die poskantoor is die eerste gebou aan jou linkerhand en die biblioteek is die tweede.\n\nGoeie aanwysings gebruik links, regs, reguit, bakens (geboue en ander opvallende dinge) en afstande (afgerond: ongeveer 200 meter).`, 'compass', undefined, {
      svg: KAART,
      parts: [
        ['skool', 62, 200, 'Skool', 'Hier begin die roete. Die hek staan na Kerkstraat toe.'],
        ['kerkstraat', 135, 150, 'Kerkstraat', 'Draai links by die skoolhek en loop reguit (ongeveer 200 meter).'],
        ['winkel', 85, 82, 'Winkel op die hoek', 'Die baken (opvallende gebou): hier draai jy regs.'],
        ['mielie', 250, 85, 'Mielie-laan', 'Draai regs en stap reguit. Die geboue is aan jou linkerhand.'],
        ['pos', 210, 43, 'Poskantoor', 'Die eerste gebou aan jou linkerhand.'],
        ['biblioteek', 303, 43, 'Biblioteek', 'Die tweede gebou aan jou linkerhand: jy het die bestemming bereik.'],
      ],
    }),
    pg('Skryf dit goed', `Onthou as jy 'n prosedure skryf:\n\n• Gebruik opdragte: Sny die karton. Moenie "ek sny" of "ek het gesny" skryf nie.\n• Een stap, een aksie. Nommer die stappe.\n• Voeg getalle en maatstawwe by: 250 ml, 10 minute, 200 meter.\n• Gebruik tydwoorde: eers, dan, daarna, laastens.\n• Gee die rede as dit help: ... sodat daar geen klonte is nie.\n• Lees dit deur: sal 'n ander mens dit kan volg?\n\nKnutsel-voorbeeld: Boekmerker. Materiaal: karton, skêr, lint, kryte. 1. Sny 'n reghoek uit die karton. 2. Kleur dit in. 3. Maak 'n gaatjie bo-aan. 4. Knoop die lint daardeur.`, 'scissors'),
  ],
  asks: [
    k(1, `Watter deel van 'n resep lys wat jy nodig het?`, `Die bestanddele`, [`Die stappe van die resep`, `Die titel van die resep`, `Die rede vir die stappe`], `Bestanddele is die dinge wat jy nodig het.`),
    k(1, `Watter sin is 'n opdrag soos in 'n resep?`, `Meng die meel en sout.`, [`Die meel is wit en fyn.`, `Ek meng graag meel en water.`, `Hy het die meel gister gemeng.`], `Opdragte begin met die werkwoord.`),
    k(1, `Hoe skryf ons die stappe van 'n resep?`, `In genommerde volgorde`, [`In die vorm van 'n gedig`, `In 'n lukrake, deurmekaar volgorde`, `As 'n lang storie`], `Die volgorde help jou om dit te volg.`),
    k(1, `Watter woord wys 'n rigting?`, `links`, [`eerstens`, `klits`, `koppie`], `Links, regs en reguit is rigtings.`),
    k(2, `Watter stap kom eerste? (a) Giet die beslag in die warm pan. (b) Meng die beslag. (c) Draai die pannekoek om.`, `Meng die beslag.`, [`Giet die beslag in die warm pan.`, `Draai die pannekoek om.`, `Dit maak nie saak nie.`], `Jy moet eers beslag hê.`),
    k(2, `Wat is die doel van 'n prosedure?`, `Om te wys hoe jy iets stap vir stap doen`, [`Om 'n storie met 'n klimaks en 'n einde te vertel`, `Om 'n mens se mening oor iets te vra`, `Om 'n plek in mooi woorde te beskryf`], `Dit leer die leser om iets te doen.`),
    k(2, `Watter sin is in die opdragvorm?`, `Klits die eier.`, [`Ek klits die eier.`, `Hy het die eier geklits.`, `Die eier word geklits.`], `Opdragte begin met die werkwoord.`),
    k(2, `"Stap by die skoolhek uit en draai links in Kerkstraat." Watter rigting draai jy by die skoolhek?`, `Links`, [`Regs`, `Reguit`, `Jy draai om`], `Die aanwysing sê draai links.`),
    k(2, `Wat is 'n baken in aanwysings?`, `'n Opvallende ding waaraan jy jou kan rig`, [`Die lengte van die pad in meter`, `Die naam van die skool of van die dorp`, `'n Kaart wat die hele dorp en sy paaie wys`], `Bakens, soos 'n winkel op die hoek, help jou om die plek te vind.`),
    k(2, `Waarom lys 'n resep die bestanddele voor die stappe?`, `Sodat jy alles gereed kan hê voor jy begin`, [`Omdat bestanddele lekkerder is as stappe`, `Omdat dit nie saak maak waar dit staan nie`, `Sodat die resep langer en netter lyk`], `Jy kan nie halfpad ophou en iets gaan soek nie.`),
    k(3, `Boekmerker. Materiaal: karton, skêr, lint, kryte. 1. Sny 'n reghoek uit die karton. 2. Kleur dit in. 3. ___ 4. Knoop die lint daardeur vas. Watter stap ontbreek by 3?`, `Maak 'n gaatjie`, [`Kleur dit nog 'n keer in met kryte`, `Gooi die karton in die asblik`, `Eet al die kryte op`], `Jy moet 'n gaatjie hê voor jy die lint daardeur kan knoop.`),
    k(3, `Watter volgorde is reg vir roosterkoek? A Meng die droë bestanddele. B Knie die deeg. C Voeg louwarm water by. D Laat die deeg rys. E Braai oor die kole.`, `A, C, B, D, E`, [`C, A, B, D, E`, `A, B, C, D, E`, `A, C, D, B, E`], `Eers meng, dan water, dan knie, dan rys, dan braai.`),
    k(3, `"Loop reguit tot by die winkel op die hoek. Draai daar regs in Mielie-laan." Waar draai jy regs?`, `By die winkel op die hoek`, [`By die skoolhek waar jy begin het`, `By die poskantoor op Mielie-laan`, `By die biblioteek aan die einde`], `Die winkel is die baken waar jy regs draai.`),
    k(3, `"Klits die beslag tot dit glad is, sodat daar geen klonte is nie." Waarom is die "sodat"-deel daar?`, `Dit gee die rede vir die stap`, [`Dit is 'n nuwe stap in die resep`, `Dit is 'n bestanddeel van die beslag`, `Dit is die titel van die resep`], `Sodat gee die rede of die gevolg.`),
    k(3, `Die winkel is 198 meter van die skool af. Hoe skryf jy dit afgerond in aanwysings?`, `ongeveer 200 meter`, [`ongeveer 100 meter`, `ongeveer 20 meter`, `ongeveer 2 kilometer`], `198 is amper 200.`),
    k(3, `Watter aanwysing is die duidelikste?`, `Draai links by die geel winkel op die hoek.`, [`Draai links by daardie ding daar êrens naby.`, `Loop 'n ruk en draai dan iewers links.`, `Gaan maar daardie kant toe, jy sal sien.`], `Dit gee 'n rigting, 'n baken en 'n plek.`),
    k(4, `Jy stap noord en draai regs. In watter rigting stap jy nou?`, `Oos`, [`Wes`, `Noord`, `Suid`], `Regs van noord (as jy daarheen kyk) is oos.`),
    k(4, `Op pad na die biblioteek het jy by die winkel regs in Mielie-laan gedraai. Nou stap jy terug langs Mielie-laan tot by die winkel en wil weer in Kerkstraat af skool toe gaan. Watter kant draai jy by die winkel?`, `Links`, [`Regs`, `Reguit`, `Jy draai om`], `Heen was dit regs, so terug is dit links (die omgekeerde).`),
    k(4, `"Verhit die olie. Giet die beslag in. Bak tot goudbruin." Waarom moet die olie eers verhit word?`, `Sodat die beslag dadelik bak`, [`Sodat die beslag koud en rou bly`, `Omdat olie net in 'n warm kombuis giet`, `Omdat dit in al die resepte so staan`], `In 'n warm pan begin die beslag dadelik bak.`),
    k(4, `Die resep gee 1 koppie meel vir 4 pannekoeke. Hoeveel koppies meel is nodig vir 12 pannekoeke?`, `3`, [`2`, `4`, `12`], `12 ÷ 4 = 3, dus 3 keer die meel.`),
    k(4, `Hierdie stappe is verkeerd: 1. Meng meel en sout. 2. Klits eier en melk. 3. Bak die pannekoek. 4. Giet die melkmengsel by die meel. Watter twee stappe moet omgeruil word?`, `3 en 4`, [`1 en 2`, `2 en 3`, `1 en 4`], `Jy moet eers die beslag klaarmaak voor jy bak.`),
    k(5, `Dit is 10:00 as jy begin. Die deeg moet 20 minute rys, dan 15 minute gebraai word en 5 minute afkoel. Wanneer kan jy eet?`, `10:40`, [`10:35`, `10:45`, `11:00`], `20 + 15 + 5 = 40 minute, dus 10:40.`),
    k(5, `Jy stap 200 m noord, draai regs en stap 150 m, draai weer regs en stap 200 m. Waar is jy ten opsigte van jou beginpunt?`, `150 m oos van die begin`, [`Terug by die begin van die roete`, `150 m wes van die beginpunt af`, `200 m suid van die beginpunt af`], `Noord 200, oos 150, dan suid 200: dieselfde hoogte as die begin, maar 150 m oos.`),
    k(5, `"Ek meng die meel en gooi die water in en toe wag ek." Hoe herskryf jy dit as 'n prosedure?`, `1. Meng die meel. 2. Gooi water by. 3. Wag.`, [`Ek het die meel gemeng en water ingegooi gister.`, `Wie meng die meel en gooi die water in?`, `Die meel is gemeng en die water is ingegooi.`], `Prosedures gebruik genommerde opdragte.`),
  ],
};
export const UNITS_AFRIKAANS3: Unit[] = [U21, U22, U23, U24, U25, U26, U27, U28, U29, U30];
