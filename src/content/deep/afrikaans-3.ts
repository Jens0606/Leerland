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
    k(3, `Watter tussenklank hoor jy in "kinderkamer"?`, `-er-`, [`-e-`, `-s-`, `-k-`], `Kind + er + kamer.`),
    k(3, `Hoe verskil 'n melkbottel van bottelmelk?`, `'n Melkbottel is 'n bottel; bottelmelk is melk`, [`Hulle beteken presies dieselfde`, `'n Melkbottel is melk; bottelmelk is 'n bottel`, `Bottelmelk is 'n groter bottel as 'n melkbottel`], `Die laaste stam bepaal wat die ding is. Dus is melkbottel 'n bottel en bottelmelk melk.`),
    k(3, `Wat is 'n kampvuur?`, `'n Vuur by 'n kamp`, [`'n Kamp wat brand`, `'n Kamp waar net vure gemaak word`, `'n Vuur wat kamp`], `Die laaste stam is vuur. Dit is dus 'n soort vuur.`),
    k(3, `Hoeveel samestellings staan in hierdie sin? "Pa het die sonbrille en die windskerm in die kar gepak."`, `Twee`, [`Een`, `Drie`, `Vier`], `Sonbrille en windskerm. Die ander woorde het net een stam.`),
    k(4, `Watter sin bevat 'n spelfout?`, `Ek het my son bril verloor.`, [`Die reënboog was pragtig.`, `Ons sit om die kampvuur.`, `Anna dra haar skoolsak.`], `Sonbril moet een woord wees.`),
    k(4, `Watter woord is NIE 'n samestelling nie?`, `vuurtjie`, [`vuurtoring`, `kampvuur`, `vuurwerk`], `Vuurtjie is vuur + die eindsel -tjie. Dit is net een stam met 'n eindsel.`),
    k(4, `Wat is 'n verjaarsdagkoek?`, `'n Koek vir 'n verjaarsdag`, [`'n Verjaarsdag wat soos 'n koek lyk`, `'n Dag waarop net koek geëet word`, `'n Spesiale soort verjaarsdag`], `Die laaste stam is koek.`),
    k(4, `Sipho skryf "vuur toring wagter". Watter regstelling is reg?`, `vuurtoringwagter`, [`vuur-toring-wagter`, `vuurtoring wagter`, `vuur toringwagter`], `Al drie stamme word as een woord geskryf.`),
    k(4, `Watter reeks bevat net samestellings?`, `stadsraad, sandkasteel, windskerm, kampvuur`, [`stadsraad, kasteel, windskerm, kampvuur`, `sonbril, vuurtjie, windskerm, kampvuur`, `sandkasteel, wind, seeskulp, stadsraad`], `Kasteel, vuurtjie en wind het elk net een stam.`),
    k(5, `Watter paar stamme gee TWEE verskillende regte woorde as jy die volgorde wissel?`, `melk en bottel`, [`son en bril`, `kamp en vuur`, `skool en sak`], `Melkbottel en bottelmelk is albei regte woorde, met verskillende betekenisse.`),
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
    k(1, `Wat is die stam van "onseker"?`, `seker`, [`on`, `onse`, `sek`], `On- is die voorvoegsel. Wat oorbly en alleen kan staan, is die stam.`),
    k(1, `Watter deel van "onleesbaar" is die voorvoegsel?`, `on-`, [`-baar`, `lees`, `leesbaar`], `Die voorvoegsel staan voor die stam.`),
    k(1, `Watter woord het 'n agtervoegsel?`, `wolkig`, [`wolk`, `wind`, `kleur`], `Wolkig is wolk + -ig.`),
    k(1, `Wat beteken die voorvoegsel her- in "herlees"?`, `weer`, [`nie`, `sonder`, `voor`], `Herlees is om iets weer te lees.`),
    k(2, `Wat beteken die agtervoegsel -loos?`, `sonder`, [`weer`, `baie`, `nie`], `Wolkloos beteken sonder wolke.`),
    k(2, `Wat is die stam van "tekening"?`, `teken`, [`tek`, `ening`, `tekeni`], `Tekening is teken + -ing.`),
    k(2, `Watter woord het 'n voorvoegsel?`, `herbou`, [`bou`, `bouer`, `boom`], `Herbou is her- + bou.`),
    k(2, `Wat beteken "eetbaar"?`, `Dit kan geëet word`, [`Dit eet baie`, `Dit het niks om te eet nie`, `Dit is weer geëet`], `Die agtervoegsel -baar beteken "kan ... word".`),
    k(2, `Wat is die agtervoegsel in "vriendskap"?`, `-skap`, [`vriend-`, `-end`, `-p`], `Vriendskap is die stam vriend + -skap.`),
    k(2, `Watter woord is NIE 'n afleiding nie?`, `sonbril`, [`onseker`, `wolkig`, `bekyk`], `Sonbril is 'n samestelling (son + bril). Die ander het 'n voor- of agtervoegsel.`),
    k(3, `Uit eet (werkwoord) kry ons eetbaar. Watter woordsoort is eetbaar?`, `Byvoeglike naamwoord`, [`Werkwoord`, `Selfstandige naamwoord`, `Voorsetsel`], `Eetbaar sê iets van 'n ding: die appel is eetbaar.`),
    k(3, `Hoe maak jy 'n selfstandige naamwoord uit die werkwoord "skilder"?`, `skildering`, [`skilderbaar`, `skilderloos`, `onskilder`], `Die agtervoegsel -ing maak 'n selfstandige naamwoord.`),
    k(3, `Watter woord beteken "sonder wolke"?`, `wolkloos`, [`wolkig`, `wolkbaar`, `onwolk`], `-loos beteken sonder.`),
    k(3, `Watter woord beteken die teenoorgestelde van "seker"?`, `onseker`, [`verseker`, `beseker`, `herseker`], `On- maak die teenoorgestelde.`),
    k(3, `Wat doen die agtervoegsel -er in "swemmer"?`, `Dit maak 'n persoon wat iets doen`, [`Dit maak iets klein`, `Dit beteken sonder`, `Dit beteken weer`], `Swemmer is iemand wat swem.`),
    k(3, `Hoe verskil 'n afleiding van 'n samestelling?`, `'n Afleiding het 'n voor- of agtervoegsel wat nie alleen kan staan nie`, [`'n Afleiding is altyd langer`, `'n Samestelling het altyd 'n voorvoegsel`, `'n Afleiding skryf ons in twee woorde`], `In 'n samestelling is al die dele stamme; in 'n afleiding kan die voor- of agtervoegsel nie alleen staan nie.`),
    k(4, `Wat beteken "onleesbaar"?`, `Dit kan nie gelees word nie`, [`Dit kan weer gelees word`, `Dit het geen lees nie`, `Iemand wat nie lees nie`], `on- (nie) + lees + -baar (kan word).`),
    k(4, `Watter woord beteken "sonder waarde"?`, `waardeloos`, [`waardebaar`, `onwaarde`, `waardelik`], `Waarde + -loos.`),
    k(4, `Watter woord het NIE dieselfde stam as "vriendelikheid" nie?`, `vrolikheid`, [`vriendskap`, `vriendelik`, `onvriendelik`], `Die stam van die ander drie is vriend.`),
    k(4, `Hoeveel van hierdie woorde is afleidings? skildering, kleurig, tafel, onseker, hond`, `Drie`, [`Een`, `Twee`, `Vier`], `Skildering (-ing), kleurig (-ig) en onseker (on-). Tafel en hond het net 'n stam.`),
    k(4, `Watter woord het 'n voorvoegsel EN 'n agtervoegsel?`, `onleesbaar`, [`leesbaar`, `onseker`, `eetbaar`], `On- + lees + -baar.`),
    k(5, `Wat is die regte volgorde om "onleesbaar" te bou?`, `lees → leesbaar → onleesbaar`, [`lees → onlees → onleesbaar`, `baar → leesbaar → onleesbaar`, `lees → onleesbaar → leesbaar`], `Onlees is nie 'n woord nie. Eers kom die agtervoegsel, dan die voorvoegsel.`),
    k(5, `Waarom is "kamp + vuur" 'n samestelling, maar "skoon + heid" 'n afleiding?`, `Heid kan nie alleen as woord staan nie`, [`Heid is korter as vuur`, `Skoon is nie 'n stam nie`, `Samestellings het altyd twee klinkers`], `Heid is 'n agtervoegsel; kamp en vuur is albei stamme.`),
    k(5, `Watter dele het "onvriendelikheid"? (Die -e- is 'n tussenklank.)`, `on- (voorvoegsel), vriend (stam), -lik en -heid (agtervoegsels)`, [`on- en vriend (stamme), -lik en -heid (voorvoegsels)`, `onvriend (stam), -elik en -heid (agtervoegsels)`, `on- (voorvoegsel), vriendelik (stam), -heid (voorvoegsel)`], `Een woord kan 'n voorvoegsel en meer as een agtervoegsel hê.`),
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
    k(1, `Wat doen jy as jy voorspel voor jy lees?`, `Jy raai uit die opskrif en prente waaroor die teks gaan`, [`Jy lees die teks drie keer van voor tot agter`, `Jy kyk elke woord in die woordeboek op`, `Jy skryf self die einde van die storie`], `Voorspel beteken om vooruit te raai.`),
    k(1, `Waar vind jy 'n lys van die hoofstukke met bladsynommers?`, `In die inhoudsopgawe`, [`In die glossarium`, `Op die onderskrif`, `In die subopskrif`], `Die inhoudsopgawe staan voor in die boek.`),
    k(1, `Watter deel van 'n boek wys die titel en die skrywer?`, `Die titelbladsy`, [`Die indeks`, `Die glossarium`, `Die onderskrif`], `Die titelbladsy is een van die eerste bladsye.`),
    k(1, `Wat is 'n opskrif?`, `Die titel bo-aan 'n teks`, [`Die sin onder 'n prent`, `Die laaste sin van 'n paragraaf`, `Die woord wat die skrywer die meeste gebruik`], `Die opskrif sê waaroor die teks gaan.`),
    k(2, `Wat beteken vluglees?`, `Vinnig deur die teks kyk om te sien waaroor dit gaan`, [`Een bepaalde feit in die teks opsoek`, `Elke woord stadig en hardop lees`, `Die hele teks uit die kop leer`], `Vluglees gee jou 'n eerste prentjie van die teks.`),
    k(2, `Jy soek die tyd waarop 'n bus vertrek. Watter strategie gebruik jy?`, `Soeklees`, [`Vluglees`, `Voorspel`, `Hardop lees`], `Jy soek een bepaalde stukkie inligting.`),
    k(2, `Waarvoor gebruik jy 'n glossarium?`, `Om moeilike woorde te verduidelik`, [`Om bladsynommers van hoofstukke te vind`, `Om die skrywer se naam te vind`, `Om na die prente te kyk`], `Die glossarium staan agter in die boek.`),
    k(2, `Watter boekdeel is 'n alfabetiese lys van onderwerpe met bladsynommers, agter in die boek?`, `Die indeks`, [`Die inhoudsopgawe`, `Die titelbladsy`, `Die glossarium`], `In die indeks soek jy 'n onderwerp alfabeties en dit sê op watter bladsye dit voorkom.`),
    k(2, `Wat is 'n onderskrif?`, `Die klein sin onder 'n prent`, [`Die titel van die boek`, `Die laaste hoofstuk`, `'n Lys van moeilike woorde`], `Dit sê wat die prent wys.`),
    k(2, `Wat is 'n subopskrif?`, `'n Kleiner opskrif bo 'n deel van die teks`, [`Die titel van die boek`, `Die sin onder 'n prent`, `Die laaste sin`], `Subopskrifte verdeel 'n teks in dele.`),
    k(3, `Hier is 'n inhoudsopgawe: 1 Ons dorp 3; 2 Die skool 9; 3 Sport 15; 4 Die Karoo 22. Op watter bladsy begin die hoofstuk oor sport?`, `15`, [`3`, `9`, `22`], `Sport is hoofstuk 3 en begin op bladsy 15.`),
    k(3, `Die busrooster: 06:30, 07:15, 08:00, 13:45. Sipho kom om 07:30 by die halte. Watter bus is die eerste wat hy kan haal?`, `08:00`, [`07:15`, `06:30`, `13:45`], `Die busse om 06:30 en 07:15 het reeds vertrek. 08:00 is die eerste ná 07:30.`),
    k(3, `"Die dag was so skroeiend warm dat ons almal in die skaduwee gaan sit het." Wat beteken skroeiend?`, `Baie warm`, [`Koud`, `Nat`, `Windverwaaid`], `Ons gaan in die skaduwee sit omdat dit baie warm is.`),
    k(3, `"Die renoster is 'n herbivoor, want hy eet net gras en ander plante." Wat is 'n herbivoor?`, `'n Planteter`, [`'n Vleiseter`, `'n Dier wat in die nag jag`, `'n Dier wat hard hardloop`], `Die leidraad is "eet net gras en ander plante".`),
    k(3, `Jy kry 'n koerant en wil net sien of die artikel oor sport of oor die weer gaan. Watter strategie gebruik jy?`, `Vluglees`, [`Soeklees`, `Woordeboek gebruik`, `Die indeks lees`], `Jy hoef nie alles te lees nie, net te sien waaroor dit gaan.`),
    k(3, `Die boek se titel is "Die groot waterval", en op die voorblad is 'n kind in 'n bootjie by 'n waterval. Watter voorspelling is die redelikste?`, `Die verhaal gaan oor 'n avontuur by 'n waterval`, [`Die verhaal gaan oor 'n sneeustorm in die Karoo`, `Dit is 'n kookboek oor roosterkoek`, `Dit is 'n boek oor sterre`], `Die titel en die prent pas by 'n waterval-avontuur.`),
    k(4, `Jy soek in 'n dierboek inligting oor die renoster. Wat is die vinnigste manier?`, `Die woord "renoster" in die indeks opsoek`, [`Die hele boek van voor af lees totdat jy dit kry`, `Die titelbladsy lees`, `Die onderskrifte van al die prente lees`], `Die indeks is alfabeties en wys die bladsynommers.`),
    k(4, `Watter volgorde is die beste om 'n inligtingsboek vir 'n skoolprojek te gebruik?`, `Inhoudsopgawe nagaan, die hoofstuk vluglees, dan soeklees vir die feite`, [`Alles twee keer lees`, `Net na die prente kyk`, `Begin by die laaste bladsy en lees agtertoe`], `Jy gaan van groot na klein: kies eers die regte hoofstuk, kry 'n prentjie, dan soek jy die feite.`),
    k(4, `Watter vraag beantwoord jy die beste met soeklees?`, `Hoe laat vertrek die tweede bus?`, [`Waaroor gaan die artikel ongeveer?`, `Hoe voel die skrywer oor die dorp?`, `Wat dink jy gaan volgende gebeur?`], `Die tyd is 'n feit wat jy kan opsoek.`),
    k(4, `Wat is die verskil tussen 'n glossarium en 'n indeks?`, `'n Glossarium verduidelik woorde; 'n indeks wys op watter bladsye 'n onderwerp voorkom`, [`'n Glossarium staan voor, 'n indeks agter in die boek`, `'n Indeks verduidelik woorde; 'n glossarium wys bladsynommers`, `Hulle is dieselfde ding met twee name`], `Albei is agter in die boek, maar hulle doen verskillende werk.`),
    k(4, `"Die mense van die dorp is baie gasvry: hulle het ons dadelik uitgenooi vir kos en vir ons kamers gegee." Wat beteken gasvry?`, `Vriendelik teenoor gaste`, [`Duur`, `Bang vir vreemdelinge`, `Ongeduldig`], `Hulle nooi en versorg die gaste, dus is hulle gasvry.`),
    k(5, `Hoofstuk 3 begin op bladsy 20 en hoofstuk 4 op bladsy 31. Hoeveel bladsye is hoofstuk 3?`, `11`, [`10`, `12`, `31`], `Bladsy 20 tot 30 is 11 bladsye (31 − 20 = 11).`),
    k(5, `In die indeks staan: renoster 14, 28–30; seekoei 9; sebra 22. Op hoeveel bladsye word daar oor die renoster gepraat?`, `4`, [`3`, `2`, `5`], `Bladsy 14 en bladsye 28, 29, 30 is vier bladsye.`),
    k(5, `Boek A se inhoud: Reptiele 5, Voëls 18, Soogdiere 30. Boek B se indeks: bees 41, bok 12, renoster 30–32. Jy soek inligting oor 'n slang. Waar begin jy?`, `Boek A, hoofstuk Reptiele op bladsy 5`, [`Boek B, bladsy 41`, `Boek A, hoofstuk Voëls op bladsy 18`, `Boek B, bladsy 12`], `Slange is reptiele. Slang kom nie in Boek B se indeks voor nie.`),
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
    k(1, `Die storie gaan oor Tumelo, en Oupa help hom net. Hoe noem ons Tumelo?`, `Die hoofkarakter`, [`'n Byfiguur`, `Die verteller`, `Die skrywer`], `Die hoofkarakter is die belangrikste karakter.`),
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
    k(3, `In 'n storie praat 'n jakkals met 'n kraai. Is dit realisties?`, `Nee, diere kan nie in die werklike lewe praat nie`, [`Ja, want jakkalse is baie slim diere`, `Ja, want alle stories is altyd waar`, `Nee, want kraaie kan nie vlieg nie`], `Dit is 'n fabel: 'n onrealistiese gebeurtenis.`),
    k(3, `Lerato wil graag in die skoolkonsert sing, maar sy is skaam. Wat is haar konflik?`, `Sy wil sing, maar sy is skaam`, [`Sy hou van sing`, `Die konsert is in die saal`, `Die skool het 'n koor`], `Die konflik is die probleem wat die karakter moet oplos.`),
    k(3, `'n Seun deel sy brood met 'n honger hond. Later red die hond hom. Watter boodskap pas die beste?`, `Goedheid word beloon`, [`Honde is gevaarlik as hulle honger is`, `Brood is gesond vir kinders en diere`, `Wees altyd haastig as jy kan`], `Die boodskap is die les wat uit die gebeure kom.`),
    k(4, `"Sipho het sy tas in die gang neergegooi en sy deur toegeklap sonder om te groet." Wat vermoed jy van sy gevoel?`, `Hy is kwaad of ontsteld`, [`Hy is baie opgewonde`, `Hy is bang vir sy tas`, `Hy is lief vir sy kamer`], `Hoe iemand optree, wys wat hy voel.`),
    k(4, `Watter stelling is 'n tema en nie net 'n gebeurtenis nie?`, `Dit is belangrik om nie moed op te gee nie`, [`Tumelo het die gebreekte pyp reggemaak`, `Oupa het 'n dam op sy plaas in die Karoo`, `Dit was November en die veld was dor`], `Die tema is 'n les. Die ander drie is feite in die storie.`),
    k(4, `Die konflik is dat die skool se sokkerspan geen bal het nie. Watter afloop pas daarby?`, `Die spanlede maak geld bymekaar en koop 'n bal`, [`Die skool kry 'n splinternuwe sportsaal gebou`, `Lerato wen die netbalwedstryd teen die ander skool`, `Die onderwyser raak siek en bly by die huis`], `Die afloop moet die konflik oplos.`),
    k(4, `Aan die begin was Lerato te skaam om te praat. Aan die einde het sy voor die hele skool gesing. Wat het in die storie gebeur?`, `Die karakter het verander`, [`Die ruimte het verander`, `Die verteller het verander`, `Haar naam het verander`], `Karakters verander dikwels deur wat met hulle gebeur.`),
    k(4, `Waarom word die klimaks die spannendste deel van 'n storie genoem?`, `Hier is die probleem op sy ergste en die uitkoms word duidelik`, [`Hier word al die karakters aan ons voorgestel en beskryf`, `Hier is die storie heeltemal klaar en afgehandel`, `Hier verduidelik die skrywer self vir ons die tema`], `Die klimaks is die hoogste punt van spanning.`),
    k(5, `'n Skrywer wil 'n storie met die boodskap "Eerlikheid word beloon" skryf. Watter intrige pas?`, `Pieter vind 'n beursie met geld en gee dit terug; die eienaar help hom later`, [`Pieter hou die geld en koop 'n nuwe fiets daarmee`, `Pieter vind 'n beursie en kyk eers of niemand dit sien`, `Pieter gooi die beursie in 'n dam sodat niemand dit kry`], `Die gebeure moet wys dat eerlikheid goed uitwerk.`),
    k(5, `Waarom kan 'n eerstepersoonsverteller gewoonlik nie sê wat ander karakters dink nie?`, `Hy of sy ken net sy eie gedagtes`, [`Hy of sy is nie in die storie nie`, `Ander karakters dink nie`, `Dit is teen die reël`], `Die "ek" vertel wat hy of sy self sien, hoor en dink.`),
    k(5, `Die konflik is dat die dorp se water opraak. Watter klimaks pas?`, `Die kinders vind 'n nuwe bron net voor die laaste emmer leeg is`, [`Die dorp hou 'n groot partytjie in die kerksaal`, `Die skool maak toe vir die somervakansie`, `Dit reën 'n bietjie en niemand merk dit nie`], `Die klimaks is die oomblik van grootste spanning waar die probleem beslis word.`),
  ],
};
export const UNITS_AFRIKAANS3: Unit[] = [U21, U22, U23, U24];
