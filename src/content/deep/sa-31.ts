// South Africa course, coverage round: rainfall patterns, climate kinds, savanna, mines on the map.
import { B } from './kit';
import type { Ask, Unit } from './kit';

type W3 = [string, string, string];
/** Q(hard, q af, q en, right af, right en, wrong af ×3, wrong en ×3, why af, why en, pic?) */
const Q = (
  hard: 1 | 2 | 3 | 4 | 5,
  qa: string, qe: string, aa: string, ae: string,
  wa: W3, we: W3, ya: string, ye: string, pic?: string,
): Ask => ({
  q: B(qa, qe),
  a: B(aa, ae),
  wrong: [B(wa[0], we[0]), B(wa[1], we[1]), B(wa[2], we[2])],
  why: B(ya, ye),
  hard,
  ...(pic ? { pic } : {}),
});

/** The outline of South Africa on the 400 × 300 canvas (schematic, the same as in sa-1). */
const SA_OUTLINE =
  '30,157 38,178 48,200 56,218 62,236 66,250 69,261 71,268 86,274 102,276 125,271 145,265 180,262 217,261 240,254 264,242 285,229 300,215 318,198 328,183 340,168 350,155 360,140 367,125 358,114 350,104 348,98 348,80 342,58 336,40 334,38 294,34 270,45 250,58 246,64 240,80 237,99 205,103 170,100 140,94 116,90 102,86 102,120 102,150 90,148 75,152 55,150 40,155';
const sea = `<rect x="0" y="0" width="400" height="300" fill="#cfe8f7"/>`;
const outline = (fill: string) => `<polygon points="${SA_OUTLINE}" fill="${fill}" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`;

/** twelve monthly bars (J F M A M J J A S O N D) as SVG rectangles */
const bars = (vals: number[], y0: number, h: number, scale: number, color: string): string =>
  `<rect x="20" y="${y0 - h - 6}" width="364" height="${h + 14}" rx="6" fill="#f7f9fb" stroke="#bcc8d4" stroke-width="1.5"/>` +
  `<line x1="30" y1="${y0}" x2="376" y2="${y0}" stroke="#333" stroke-width="2"/>` +
  vals.map((v, i) => `<rect x="${34 + i * 28.5}" y="${(y0 - v * scale).toFixed(1)}" width="22" height="${(v * scale).toFixed(1)}" fill="${color}" stroke="#333" stroke-width="1.2"/>`).join('');

const JHB = [125, 95, 85, 50, 15, 8, 8, 8, 25, 75, 105, 115];
const CPT = [15, 17, 20, 40, 70, 90, 85, 75, 40, 30, 20, 15];
const GEO = [40, 45, 60, 55, 50, 45, 45, 60, 65, 70, 70, 45];

// ───────────── Rain patterns ─────────────
const rain: Unit = {
  id: 'sa-rain-patterns',
  title: B(`Reënvalpatrone: somer, winter of heeljaar?`, `Rainfall patterns: summer, winter or all year?`),
  blurb: B(`Lees reënvalkaarte en staafgrafieke soos 'n weerkundige.`, `Read rainfall maps and bar graphs like a weather scientist.`),
  pic: 'cloud-with-rain',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 3, subject: 'Social Sciences', topic: 'Rainfall in South Africa: distribution map' },
    { grade: 5, term: 3, subject: 'Social Sciences', topic: 'Rainfall patterns: summer, winter and all-year rainfall; bar graphs for selected places' },
  ],
  pages: [
    {
      title: B(`Waar reën dit die meeste?`, `Where does it rain most?`),
      pic: 'cloud-with-rain',
      diagram: {
        svg:
          sea +
          `<defs><clipPath id="sa31c1"><polygon points="${SA_OUTLINE}"/></clipPath></defs>` +
          `<g clip-path="url(#sa31c1)">` +
          `<rect x="0" y="0" width="400" height="300" fill="#a9cfe8"/>` +
          `<polygon points="0,0 205,0 195,90 190,150 175,215 135,300 0,300" fill="#f3e6b8"/>` +
          `<polygon points="0,100 110,95 100,200 40,200 20,180" fill="#e8d49a"/>` +
          `<polygon points="290,0 400,0 400,300 280,300 300,190 290,120" fill="#5d9fd0"/>` +
          `<polygon points="60,230 120,235 150,300 60,300" fill="#7fb2d6"/><polygon points="125,255 250,244 255,268 125,280" fill="#7fb2d6"/>` +
          `</g>` + `<polygon points="${SA_OUTLINE}" fill="none" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`,
        parts: [
          { id: 'east', x: 330, y: 150, name: B(`Nat ooste (meer as 800 mm)`, `Wet east (more than 800 mm)`), info: B(`Die warm Indiese Oseaan en die berge bring baie reën.`, `The warm Indian Ocean and the mountains bring a lot of rain.`) },
          { id: 'highveld', x: 230, y: 100, name: B(`Hoëveld (500–800 mm)`, `Highveld (500–800 mm)`), info: B(`Middelmatig: meestal somerbuie.`, `Medium: mostly summer showers.`) },
          { id: 'karoo', x: 150, y: 190, name: B(`Karoo (minder as 400 mm)`, `Karoo (less than 400 mm)`), info: B(`Droog: die land is halfwoestyn.`, `Dry: the land is semi-desert.`) },
          { id: 'desert', x: 70, y: 122, name: B(`Weskus-woestyn (minder as 100 mm)`, `West-coast desert (less than 100 mm)`), info: B(`Die droogste deel: die koue Benguelastroom bring mis, maar byna geen reën.`, `The driest part: the cold Benguela Current brings mist, but hardly any rain.`) },
          { id: 'swcape', x: 90, y: 245, name: B(`Suidwes-Kaap (winterreën)`, `South-western Cape (winter rain)`), info: B(`Hier val die reën in die winter.`, `The rain falls here in winter.`) },
          { id: 'garden', x: 190, y: 258, name: B(`Suidkus (heeljaar)`, `South coast (all year)`), info: B(`Reën in elke seisoen, bv. by George en Knysna.`, `Rain in every season, e.g. at George and Knysna.`) },
        ],
      },
      text: B(
        `Reën word in millimeter (mm) gemeet. In Suid-Afrika neem dit van oos na wes af. Die ooste en die Drakensberg kry meer as 800 mm per jaar. Die Hoëveld kry ongeveer 500 tot 800 mm. Die Karoo kry minder as 400 mm, en die woestyn in die weste minder as 100 mm.\n\nOp 'n reënvalkaart wys donkerder blou nattiger gebiede. Tik op die kaart en lees die syfers.`,
        `Rain is measured in millimetres (mm). In South Africa it decreases from east to west. The east and the Drakensberg get more than 800 mm a year. The Highveld gets about 500 to 800 mm. The Karoo gets less than 400 mm, and the desert in the west less than 100 mm.\n\nOn a rainfall map darker blue shows wetter areas. Tap the map and read the numbers.`,
      ),
    },
    {
      title: B(`Somer-, winter- en heeljaarreën`, `Summer, winter and all-year rain`),
      pic: 'sun-behind-rain-cloud',
      text: B(
        `In die somer, van ongeveer Oktober tot Maart, val die meeste reën in die grootste deel van die land, as middagbuie met donderstorms. Dit heet somerreënval, en die Hoëveld, die ooste en die Bosveld het dit.\n\nIn die suidwestelike Wes-Kaap val die meeste reën in die winter (Mei tot Augustus), wanneer koue fronte van die Atlantiese Oseaan inwaai. Dit is winterreënval. Aan die suidkus, by George en Knysna, val daar reën in elke seisoen: heeljaarreënval.`,
        `In summer, from about October to March, most of the rain falls over the biggest part of the country, as afternoon showers with thunderstorms. This is summer rainfall, and the Highveld, the east and the Bushveld have it.\n\nIn the south-western Western Cape most rain falls in winter (May to August), when cold fronts blow in from the Atlantic Ocean. This is winter rainfall. On the south coast, at George and Knysna, rain falls in every season: all-year rainfall.`,
      ),
      fun: B(`Een millimeter reën op 'n vierkante meter is presies een liter water.`, `One millimetre of rain on one square metre is exactly one litre of water.`),
    },
    {
      title: B(`Lees 'n staafgrafiek`, `Reading a bar graph`),
      pic: 'bar-chart',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#ffffff"/>` +
          bars(JHB, 92, 76, 0.6, '#4a90c9') + bars(CPT, 190, 76, 0.6, '#8c6bc8') + bars(GEO, 288, 76, 0.6, '#5fb58a'),
        parts: [
          { id: 'jhb', x: 36, y: 40, name: B(`Johannesburg (somerreën)`, `Johannesburg (summer rain)`), info: B(`Die hoogste kolomme is in Desember en Januarie (ongeveer 115 en 125 mm). Van Junie tot Augustus val byna niks (ongeveer 8 mm per maand).`, `The tallest bars are in December and January (about 115 and 125 mm). From June to August almost nothing falls (about 8 mm a month).`) },
          { id: 'jhbpeak', x: 62, y: 20, name: B(`Johannesburg se natste maand`, `Johannesburg's wettest month`), info: B(`Januarie, ongeveer 125 mm.`, `January, about 125 mm.`) },
          { id: 'cpt', x: 36, y: 140, name: B(`Kaapstad (winterreën)`, `Cape Town (winter rain)`), info: B(`Die hoogste kolomme is Junie en Julie (ongeveer 90 en 85 mm). In Januarie val net ongeveer 15 mm.`, `The tallest bars are June and July (about 90 and 85 mm). In January only about 15 mm fall.`) },
          { id: 'cptpeak', x: 172, y: 114, name: B(`Kaapstad se natste maand`, `Cape Town's wettest month`), info: B(`Junie, ongeveer 90 mm.`, `June, about 90 mm.`) },
          { id: 'geo', x: 36, y: 240, name: B(`George (heeljaar)`, `George (all year)`), info: B(`Al die kolomme is ongeveer ewe hoog: tussen 40 en 70 mm.`, `All the bars are about equally tall: between 40 and 70 mm.`) },
          { id: 'axis', x: 200, y: 292, name: B(`Maande: J F M A M J J A S O N D`, `Months: J F M A M J J A S O N D`), info: B(`Elke kolom is een maand, van Januarie tot Desember. Hoe hoër die kolom, hoe meer reën.`, `Each bar is one month, from January to December. The taller the bar, the more rain.`) },
        ],
      },
      text: B(
        `'n Staafgrafiek wys reënval per maand. Elke staaf is een maand, van Januarie tot Desember, en hoe hoër die staaf, hoe meer reën. Die grafiek wys die gemiddelde reën oor baie jare (afgerond).\n\nJohannesburg (blou): groot staafs in Desember en Januarie, amper niks in die winter. Kaapstad (pers): die hoogste staafs in Junie en Julie. George (groen): al twaalf staafs is ongeveer ewe hoog. Dit is die drie patrone.`,
        `A bar graph shows rainfall per month. Each bar is one month, from January to December, and the taller the bar, the more rain. The graph shows the average rain over many years (rounded).\n\nJohannesburg (blue): big bars in December and January, almost nothing in winter. Cape Town (purple): the tallest bars in June and July. George (green): all twelve bars are about equally tall. These are the three patterns.`,
      ),
    },
    {
      title: B(`Millimeter en liters`, `Millimetres and litres`),
      pic: 'droplet',
      text: B(
        `Een millimeter reën op een vierkante meter is een liter water. Dus: 10 mm reën op 'n dak van 20 m² gee 10 × 20 = 200 liter. Dit is hoekom reënwatertenks op dake werk.\n\nJaarlikse reën verskil baie: Suid-Afrika se gemiddelde is ongeveer 450 mm, terwyl die wêreld se gemiddelde ongeveer 860 mm is. Reën wat te min val, bring droogte. Reën wat te vinnig val, bring vloede. Boere en dorpe moet met albei leer saamleef.`,
        `One millimetre of rain on one square metre is one litre of water. So: 10 mm of rain on a roof of 20 m² gives 10 × 20 = 200 litres. That is why rainwater tanks on roofs work.\n\nYearly rain differs a lot: South Africa's average is about 450 mm, while the world's average is about 860 mm. Too little rain brings drought. Rain that falls too fast brings floods. Farmers and towns have to learn to live with both.`,
      ),
    },
    {
      title: B(`Die patroon herken`, `Recognising the pattern`),
      pic: 'magnifying-glass-tilted-left',
      text: B(
        `Hoe herken jy 'n patroon in 'n tabel of grafiek? Kyk eers waar die hoogste syfers is. As die meeste reën van Oktober tot Maart val: somerreën. As die meeste van Mei tot Augustus val: winterreën. As geen seisoen werklik droog is nie: heeljaarreën.\n\nDie patroon bepaal ook wat boere kan doen. Op die Hoëveld plant boere mielies in die lente voor die somerreën. In die Wes-Kaap word koring in Mei en Junie gesaai, wanneer die winterreën begin.`,
        `How do you recognise a pattern in a table or graph? First look at where the highest numbers are. If most rain falls from October to March: summer rain. If most falls from May to August: winter rain. If no season is really dry: all-year rain.\n\nThe pattern also decides what farmers can do. On the Highveld farmers plant maize in spring, before the summer rain. In the Western Cape wheat is sown in May and June, when the winter rain begins.`,
      ),
    },
  ],
  asks: [
    Q(1, `In watter seisoen val die meeste reën in die grootste deel van Suid-Afrika?`, `In which season does most rain fall in the largest part of South Africa?`, `Somer`, `Summer`, [`Winter`, `Herfs`, `Lente`], [`Winter`, `Autumn`, `Spring`], `Die Hoëveld en ooste het somerreën.`, `The Highveld and east have summer rain.`),
    Q(1, `In watter seisoen kry Kaapstad die meeste reën?`, `In which season does Cape Town get most of its rain?`, `Winter`, `Winter`, [`Somer`, `Lente`, `Elke seisoen ewe veel`], [`Summer`, `Spring`, `Every season equally`], `Kaapstad het winterreënval.`, `Cape Town has winter rainfall.`),
    Q(1, `Watter kant van die land is gewoonlik nattiger?`, `Which side of the country is usually wetter?`, `Die ooste`, `The east`, [`Die weste`, `Die noorde`, `Die suide`], [`The west`, `The north`, `The south`], `Reën neem van oos na wes af.`, `Rain decreases from east to west.`),
    Q(1, `Reën wat in elke seisoen val, heet...`, `Rain that falls in every season is called...`, `heeljaarreën`, `all-year rainfall`, [`somerreën`, `winterreën`, `donderreën`], [`summer rainfall`, `winter rainfall`, `thunder rainfall`], `George en Knysna het so 'n patroon.`, `George and Knysna have this pattern.`),
    Q(2, `In watter eenheid word reën gemeet?`, `In which unit is rain measured?`, `Millimeter`, `Millimetres`, [`Kilogram`, `Graad Celsius`, `Kilometer per uur`], [`Kilograms`, `Degrees Celsius`, `Kilometres per hour`], `Reënval word in mm gemeet.`, `Rainfall is measured in mm.`),
    Q(2, `Watter kusgebied kry reën in elke seisoen?`, `Which coastal area gets rain in every season?`, `Die suidkus by George en Knysna`, `The south coast at George and Knysna`, [`Die weskus by die Richtersveld-woestyn`, `Die middelste vlaktes van die droë Karoo`, `Die noordelike Kalahari by die grens`], [`The west coast at the Richtersveld desert`, `The central plains of the dry Karoo`, `The northern Kalahari near the border`], `Daar bots koue en warm lug dwarsdeur die jaar.`, `Cold and warm air meet there throughout the year.`),
    Q(2, `Wat bring winterreën na die suidwestelike Wes-Kaap?`, `What brings winter rain to the south-western Western Cape?`, `Koue fronte van die Atlantiese Oseaan`, `Cold fronts from the Atlantic Ocean`, [`Donderstorms wat uit die Kalahari inwaai`, `Warm winde van die Indiese Oseaan in winter`, `Smeltende sneeu van die hoë Drakensberg`], [`Thunderstorms blowing in from the Kalahari`, `Warm winds from the Indian Ocean in winter`, `Melting snow from the high Drakensberg`], `Fronte waai in die winter oor die Wes-Kaap.`, `Fronts blow over the Western Cape in winter.`),
    Q(2, `Watter weer bring somerreën na die Hoëveld?`, `Which weather brings summer rain to the Highveld?`, `Middag-donderstorms`, `Afternoon thunderstorms`, [`Koue fronte uit die weste`, `Sneeustorms`, `Mis van die see`], [`Cold fronts from the west`, `Snowstorms`, `Mist from the sea`], `Warm lug styg en vorm donderwolke.`, `Warm air rises and forms thunderclouds.`),
    Q(2, `Watter gebied kry die minste reën, minder as 100 mm per jaar?`, `Which area gets the least rain, less than 100 mm a year?`, `Die woestyn aan die weskus`, `The desert on the west coast`, [`Die nat KwaZulu-Natal-kus en heuwels`, `Die hoë pieke van die Drakensberg`, `Die woude langs die Tuinroete`], [`The wet KwaZulu-Natal coast and hills`, `The high peaks of the Drakensberg`, `The forests along the Garden Route`], `Die Richtersveld is die droogste deel.`, `The Richtersveld is the driest part.`),
    Q(2, `Hoeveel liter water is 1 mm reën op 1 m²?`, `How many litres of water is 1 mm of rain on 1 m²?`, `1 liter`, `1 litre`, [`10 liter`, `100 liter`, `0,1 liter`], [`10 litres`, `100 litres`, `0.1 litres`], `1 mm op 1 m² is 1 liter.`, `1 mm on 1 m² is 1 litre.`),
    Q(3, `'n Dorp se maandelikse reën (mm) van Jan tot Des: 120, 100, 90, 40, 10, 5, 5, 5, 20, 70, 100, 110. Watter patroon?`, `A town's monthly rain (mm) from Jan to Dec: 120, 100, 90, 40, 10, 5, 5, 5, 20, 70, 100, 110. Which pattern?`, `Somerreën`, `Summer rain`, [`Winterreën`, `Heeljaarreën`, `Geen reën`], [`Winter rain`, `All-year rain`, `No rain`], `Die hoogste syfers val van Oktober tot Maart.`, `The highest numbers fall from October to March.`),
    Q(3, `Maandeliks (mm) Jan tot Des: 15, 15, 25, 45, 75, 95, 90, 80, 45, 30, 20, 15. Watter patroon?`, `Monthly (mm) Jan to Dec: 15, 15, 25, 45, 75, 95, 90, 80, 45, 30, 20, 15. Which pattern?`, `Winterreën`, `Winter rain`, [`Somerreën`, `Heeljaarreën`, `Geen patroon`], [`Summer rain`, `All-year rain`, `No pattern`], `Die hoogste syfers is in Mei tot Augustus.`, `The highest numbers are in May to August.`),
    Q(3, `Elke maand het tussen 40 en 70 mm reën. Watter patroon is dit?`, `Every month has between 40 and 70 mm of rain. Which pattern is this?`, `Heeljaarreën`, `All-year rain`, [`Somerreën`, `Winterreën`, `Woestynreën`], [`Summer rain`, `Winter rain`, `Desert rain`], `Geen seisoen is werklik droog nie.`, `No season is really dry.`),
    Q(3, `10 mm reën val op 'n dak van 20 m². Hoeveel liter water is dit?`, `10 mm of rain falls on a roof of 20 m². How many litres of water is this?`, `200 liter`, `200 litres`, [`20 liter`, `30 liter`, `2 000 liter`], [`20 litres`, `30 litres`, `2 000 litres`], `10 × 20 = 200.`, `10 × 20 = 200.`),
    Q(3, `In die Johannesburg-grafiek is die hoogste staaf ongeveer 125 mm. In watter maand?`, `In the Johannesburg graph the tallest bar is about 125 mm. In which month?`, `Januarie`, `January`, [`Julie`, `Mei`, `September`], [`July`, `May`, `September`], `Johannesburg se natste maand is Januarie.`, `Johannesburg's wettest month is January.`),
    Q(3, `Wat is waar van Johannesburg se winter?`, `What is true of Johannesburg's winter?`, `Dit is byna heeltemal droog`, `It is almost completely dry`, [`Dit is die natste tyd van die jaar`, `Dit reën daar elke dag`, `Dit sneeu elke week swaar`], [`It is the wettest time of the year`, `It rains there every day`, `It snows heavily every week`], `Van Junie tot Augustus val net ongeveer 8 mm per maand.`, `From June to August only about 8 mm a month fall.`),
    Q(4, `'n Wes-Kaapse boer saai koring in Mei. Waarom?`, `A Western Cape farmer sows wheat in May. Why?`, `Die winterreën begin dan`, `The winter rain is starting`, [`Die somerreën begin dan`, `Dit is die droogste maand`, `Koring groei net sonder water`], [`The summer rain is starting`, `It is the driest month`, `Wheat only grows without water`], `Die saad het reën nodig om te ontkiem.`, `The seed needs rain to sprout.`),
    Q(4, `'n Toergids waarsku: "Middagstorms, hael en weerlig van Desember tot Februarie". Watter reënpatroon is dit?`, `A tour guide warns: "Afternoon storms, hail and lightning from December to February." Which rainfall pattern is this?`, `Somerreën`, `Summer rain`, [`Winterreën`, `Heeljaarreën`, `Mis-reën`], [`Winter rain`, `All-year rain`, `Mist rain`], `Hoëveld-storms is somerstorms.`, `Highveld storms are summer storms.`),
    Q(4, `Dorp X kry 650 mm per jaar en dorp Y kry 280 mm. Watter een lê waarskynlik verder wes in die Karoo?`, `Town X gets 650 mm a year and town Y gets 280 mm. Which one probably lies further west in the Karoo?`, `Dorp Y`, `Town Y`, [`Dorp X`, `Albei ewe veel`, `Dit kan nie gesê word nie`], [`Town X`, `Both equally`, `It cannot be said`], `Reën neem na die weste af.`, `Rain decreases towards the west.`),
    Q(4, `Watter jaarlikse reëntotaal pas by die Karoo?`, `Which yearly rainfall total fits the Karoo?`, `Ongeveer 200 mm`, `About 200 mm`, [`Ongeveer 1 200 mm`, `Ongeveer 2 000 mm`, `Ongeveer 900 mm`], [`About 1 200 mm`, `About 2 000 mm`, `About 900 mm`], `Die Karoo is halfwoestyn.`, `The Karoo is semi-desert.`),
    Q(4, `Watter twee dinge pas by mekaar?`, `Which two things belong together?`, `Johannesburg en somerreën; Kaapstad en winterreën`, `Johannesburg and summer rain; Cape Town and winter rain`, [`Johannesburg en winterreën; Kaapstad en somerreën`, `Johannesburg en heeljaarreën; Kaapstad en geen reën`, `Kaapstad en somerreën; George en winterreën`], [`Johannesburg and winter rain; Cape Town and summer rain`, `Johannesburg and all-year rain; Cape Town and no rain`, `Cape Town and summer rain; George and winter rain`], `Dit is die twee patrone van die grafiek.`, `These are the two patterns on the graph.`),
    Q(5, `Kaapstad kry in Junie, Julie en Augustus ongeveer 90, 85 en 75 mm uit ongeveer 515 mm per jaar. Watter breuk van die jaar se reën is dit ongeveer?`, `Cape Town gets about 90, 85 and 75 mm in June, July and August, out of about 515 mm a year. About what fraction of the year's rain is that?`, `Ongeveer die helfte`, `About half`, [`Ongeveer 'n tiende`, `Ongeveer 'n kwart`, `Ongeveer driekwart`], [`About a tenth`, `About a quarter`, `About three quarters`], `90 + 85 + 75 = 250, en 250 is ongeveer die helfte van 515.`, `90 + 85 + 75 = 250, and 250 is about half of 515.`),
    Q(5, `Johannesburg kry ongeveer 8 mm in elke wintermaand (Junie tot Augustus). Hoeveel reën val in dié drie maande saam?`, `Johannesburg gets about 8 mm in each winter month (June to August). How much rain falls in those three months together?`, `Ongeveer 24 mm`, `About 24 mm`, [`Ongeveer 8 mm`, `Ongeveer 240 mm`, `Ongeveer 80 mm`], [`About 8 mm`, `About 240 mm`, `About 80 mm`], `3 × 8 = 24.`, `3 × 8 = 24.`),
    Q(5, `Twee dorpe kry elk 700 mm per jaar: een in Gauteng, een aan die suidkus. Watter inligting wys hoe hulle verskil?`, `Two towns each get 700 mm a year: one in Gauteng, one on the south coast. Which information shows how they differ?`, `Reën per maand: Gauteng het droë winters`, `Rain per month: Gauteng has dry winters`, [`Die totale hoeveelheid reën per jaar alleen`, `Die kleur van die dakke in elke dorp`, `Die aantal mense wat in elke dorp woon`], [`The total amount of rain per year alone`, `The colour of the roofs in each town`, `The number of people living in each town`], `Dieselfde totaal kan verskillende patrone hê.`, `The same total can have different patterns.`),
  ],
};

// ───────────── Mines on the map ─────────────
const mines: Unit = {
  id: 'sa-mines-map',
  title: B(`Myne op die kaart: waar is die minerale en watter dorpe het gegroei?`, `Mines on the map: where the minerals are and the towns that grew`),
  blurb: B(`Van Witwatersrand-goud tot Mpumalanga-steenkool: lees die mynkaart.`, `From Witwatersrand gold to Mpumalanga coal: read the mining map.`),
  pic: 'pick',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 4, subject: 'Social Sciences', topic: 'Minerals and mining in South Africa: location of mineral and coal mines and settlement patterns' },
    { grade: 5, term: 4, subject: 'Social Sciences', topic: 'Coal as a non-renewable resource; mining, health and safety rules' },
  ],
  pages: [
    {
      title: B(`Minerale op die kaart`, `Minerals on the map`),
      pic: 'pick',
      diagram: {
        svg:
          sea + outline('#efe9d4') +
          `<ellipse cx="262" cy="100" rx="20" ry="7" fill="#f2c230" stroke="#333" stroke-width="1.5" transform="rotate(-18 262 100)"/>` +
          `<ellipse cx="252" cy="78" rx="22" ry="12" fill="#d3d8e0" stroke="#333" stroke-width="1.5"/>` +
          `<ellipse cx="300" cy="104" rx="22" ry="12" fill="#5a5a5a" fill-opacity="0.85" stroke="#333" stroke-width="1.5"/>` +
          `<ellipse cx="162" cy="132" rx="12" ry="9" fill="#c46a4a" stroke="#333" stroke-width="1.5"/>` +
          `<circle cx="195" cy="151" r="7" fill="#9fd8f0" stroke="#333" stroke-width="1.5"/>` +
          `<circle cx="326" cy="62" r="6" fill="#d98a3f" stroke="#333" stroke-width="1.5"/>` +
          `<path d="M300 104 L330 120 L352 148" fill="none" stroke="#333" stroke-width="2" stroke-dasharray="5 4"/>`,
        parts: [
          { id: 'gold', x: 262, y: 100, name: B(`Goud: Witwatersrand`, `Gold: the Witwatersrand`), info: B(`'n Lang rif van goudmyne by Johannesburg. Daar is ook goud in die Vrystaat (Welkom).`, `A long reef of gold mines at Johannesburg. There is also gold in the Free State (Welkom).`) },
          { id: 'platinum', x: 248, y: 82, name: B(`Platinum en chroom: Bosveld`, `Platinum and chrome: the Bushveld`), info: B(`Rustenburg en omgewing in Noordwes en Limpopo. Suid-Afrika het meeste van die wêreld se platinum.`, `Rustenburg and surroundings in the North West and Limpopo. South Africa has most of the world's platinum.`) },
          { id: 'coal', x: 300, y: 104, name: B(`Steenkool: Mpumalanga`, `Coal: Mpumalanga`), info: B(`eMalahleni (Witbank) en Secunda. Daar is ook steenkool in Limpopo en KwaZulu-Natal.`, `eMalahleni (Witbank) and Secunda. There is also coal in Limpopo and KwaZulu-Natal.`) },
          { id: 'iron', x: 162, y: 132, name: B(`Ystererts en mangaan: Kathu en Hotazel`, `Iron ore and manganese: Kathu and Hotazel`), info: B(`In die Noord-Kaap. Sishen is een van die grootste ystererts-myne.`, `In the Northern Cape. Sishen is one of the biggest iron ore mines.`) },
          { id: 'diamond', x: 195, y: 151, name: B(`Diamante: Kimberley`, `Diamonds: Kimberley`), info: B(`Die Groot Gat is 'n ou diamantmyn. Daar is ook diamante by Cullinan.`, `The Big Hole is an old diamond mine. There are also diamonds at Cullinan.`) },
          { id: 'copper', x: 326, y: 62, name: B(`Koper: Phalaborwa`, `Copper: Phalaborwa`), info: B(`In Limpopo, naby die Krugerwildtuin.`, `In Limpopo, near the Kruger National Park.`) },
          { id: 'rbay', x: 352, y: 148, name: B(`Richardsbaai`, `Richards Bay`), info: B(`'n Groot hawe waar steenkool uitgevoer word.`, `A big harbour where coal is exported.`) },
        ],
      },
      text: B(
        `Minerale lê nie oral nie. Goud lê in 'n lang rif by die Witwatersrand. Platinum en chroom is in die Bosveld by Rustenburg. Steenkool is in Mpumalanga. Diamante is by Kimberley, ystererts en mangaan by Kathu en Hotazel in die Noord-Kaap, en koper by Phalaborwa in Limpopo.\n\nTik op die kaart om elke myngebied te sien.`,
        `Minerals do not lie everywhere. Gold lies in a long reef at the Witwatersrand. Platinum and chrome are in the Bushveld at Rustenburg. Coal is in Mpumalanga. Diamonds are at Kimberley, iron ore and manganese at Kathu and Hotazel in the Northern Cape, and copper at Phalaborwa in Limpopo.\n\nTap the map to see each mining area.`,
      ),
    },
    {
      title: B(`Myne en die dorpe wat groei`, `Mines and the towns that grow`),
      pic: 'cityscape',
      text: B(
        `Waar 'n myn oopmaak, kom werkers, winkels, skole en paaie. So het dorpe ontstaan: Kimberley rondom die diamante, Johannesburg rondom die goud, Welkom in die Vrystaat, Rustenburg by die platinum, Phalaborwa by die koper en eMalahleni by die steenkool.\n\nMaar minerale raak op, want hulle is nie hernubaar nie. Wanneer 'n myn sluit, verdwyn werk en mense trek weg. Pilgrim's Rest in Mpumalanga het in die 1870's 'n goudkoors-dorp geword. Vandag is dit 'n erfenisdorp wat toeriste lok.`,
        `Where a mine opens, workers, shops, schools and roads arrive. That is how towns began: Kimberley around the diamonds, Johannesburg around the gold, Welkom in the Free State, Rustenburg at the platinum, Phalaborwa at the copper and eMalahleni at the coal.\n\nBut minerals run out, because they are not renewable. When a mine closes, jobs disappear and people move away. Pilgrim's Rest in Mpumalanga became a gold-rush town in the 1870s. Today it is a heritage town that attracts tourists.`,
      ),
    },
    {
      title: B(`Spoorlyne en hawens`, `Railways and harbours`),
      pic: 'train',
      text: B(
        `Erts en steenkool is swaar. Daarom word dit met treine na hawens vervoer en op skepe uitgevoer. Ystererts reis meer as 800 km per spoor van Sishen in die Noord-Kaap na Saldanhabaai aan die weskus. Steenkool reis per spoor na Richardsbaai aan die ooskus. Goud, platinum en ander metale gaan na lughawens en hawens.\n\nOp 'n kaart wys 'n spoorlyn van 'n myn na 'n hawe die uitvoerroete. Mynbou het ons land se spoorlyne en hawens gevorm.`,
        `Ore and coal are heavy. That is why they are carried by train to harbours and exported by ship. Iron ore travels more than 800 km by rail from Sishen in the Northern Cape to Saldanha Bay on the west coast. Coal travels by rail to Richards Bay on the east coast. Gold, platinum and other metals go to airports and harbours.\n\nOn a map a railway line from a mine to a harbour shows the export route. Mining has shaped our country's railways and harbours.`,
      ),
    },
    {
      title: B(`Steenkool en elektrisiteit`, `Coal and electricity`),
      pic: 'electric-plug',
      text: B(
        `Steenkool is nie 'n mineraal nie. Dit het miljoene jare gelede uit plantreste gevorm. Dit is 'n nie-hernubare brandstof. Die meeste van Suid-Afrika se elektrisiteit word uit steenkool opgewek: dit word in kragstasies gebrand om water te kook, en die stoom draai turbines.\n\nBaie kragstasies staan in Mpumalanga, naby die steenkoolmyne, omdat steenkool swaar is om ver te vervoer. Hoogspanningslyne dra die krag na stede. Steenkool brand maak ook rook en gasse wat die lug besoedel. Daarom bou ons ook wind- en sonkragaanlegte, veral in die sonnige Noord-Kaap.`,
        `Coal is not a mineral. It formed millions of years ago from plant remains. It is a non-renewable fuel. Most of South Africa's electricity is made from coal: it is burnt in power stations to boil water, and the steam turns turbines.\n\nMany power stations stand in Mpumalanga, near the coal mines, because coal is heavy to carry far. High-voltage lines carry the power to cities. Burning coal also makes smoke and gases that pollute the air. That is why we also build wind and solar plants, especially in the sunny Northern Cape.`,
      ),
    },
    {
      title: B(`Veilige mynbou en die wet`, `Safe mining and the law`),
      pic: 'safety-vest',
      text: B(
        `Mynwerk is gevaarlik. Rotsvalle, hitte, stof en gesteentes in die lug kan werkers beseer of siek maak. Stof kan longsiekte soos silikose veroorsaak. Daarom is daar wette, soos die Wet op Mynbou-gesondheid en -veiligheid van 1996.\n\nMynwerkers moet helms, stofmaskers en ligte dra, gereeld mediese toetse kry en deur reddingspanne beskerm word. Die wet gee werkers die reg om gevaarlike werk te weier. Mynbou-inspekteurs kontroleer myne, en 'n myn wat nie veilig is nie, kan gesluit word.`,
        `Mining work is dangerous. Rock falls, heat, dust and gases in the air can hurt or sicken workers. Dust can cause lung disease such as silicosis. That is why there are laws, such as the Mine Health and Safety Act of 1996.\n\nMiners must wear helmets, dust masks and lamps, have regular medical checks and be protected by rescue teams. The law gives workers the right to refuse dangerous work. Mine inspectors check mines, and a mine that is not safe can be closed.`,
      ),
    },
  ],
  asks: [
    Q(1, `Waar word goud rondom Johannesburg gemyn?`, `Where is gold mined around Johannesburg?`, `Op die Witwatersrand`, `On the Witwatersrand`, [`In die Kalahari-woestyn`, `Bo-op Tafelberg`, `Langs die Limpoporivier`], [`In the Kalahari desert`, `On top of Table Mountain`, `Along the Limpopo River`], `Die Witwatersrand is 'n lang goudrif.`, `The Witwatersrand is a long gold reef.`),
    Q(1, `Watter mineraal word by Kimberley gemyn?`, `Which mineral is mined at Kimberley?`, `Diamante`, `Diamonds`, [`Steenkool`, `Koper`, `Platinum`], [`Coal`, `Copper`, `Platinum`], `Die Groot Gat was 'n diamantmyn.`, `The Big Hole was a diamond mine.`),
    Q(1, `Watter brandstof word in Mpumalanga gemyn om elektrisiteit te maak?`, `Which fuel is mined in Mpumalanga to make electricity?`, `Steenkool`, `Coal`, [`Goud`, `Diamante`, `Koper`], [`Gold`, `Diamonds`, `Copper`], `Steenkool word in kragstasies gebrand.`, `Coal is burnt in power stations.`),
    Q(1, `Uit watter hawe aan die ooskus word steenkool uitgevoer?`, `From which harbour on the east coast is coal exported?`, `Richardsbaai`, `Richards Bay`, [`Saldanhabaai`, `Mosselbaai`, `Walvisbaai`], [`Saldanha Bay`, `Mossel Bay`, `Walvis Bay`], `Richardsbaai is 'n groot steenkoolhawe.`, `Richards Bay is a big coal harbour.`),
    Q(2, `Waar word platinum hoofsaaklik gemyn?`, `Where is platinum mainly mined?`, `By Rustenburg in die Bosveld`, `Near Rustenburg in the Bushveld`, [`By Kimberley in die Noord-Kaap`, `By Phalaborwa in Limpopo`, `By Welkom in die Vrystaat`], [`Near Kimberley in the Northern Cape`, `Near Phalaborwa in Limpopo`, `Near Welkom in the Free State`], `Die Bosveld het die meeste platinum.`, `The Bushveld has the most platinum.`),
    Q(2, `Watter erts word by Sishen en Kathu gemyn?`, `Which ore is mined at Sishen and Kathu?`, `Ystererts`, `Iron ore`, [`Goud`, `Diamante`, `Steenkool`], [`Gold`, `Diamonds`, `Coal`], `Ystererts word tot staal gemaak.`, `Iron ore is made into steel.`),
    Q(2, `By watter dorp in Limpopo word koper gemyn?`, `At which town in Limpopo is copper mined?`, `Phalaborwa`, `Phalaborwa`, [`Rustenburg`, `Welkom`, `Kimberley`], [`Rustenburg`, `Welkom`, `Kimberley`], `Phalaborwa lê naby Kruger.`, `Phalaborwa lies near Kruger.`),
    Q(2, `In watter provinsie staan die meeste kragstasies wat steenkool brand?`, `In which province do most of the coal-burning power stations stand?`, `Mpumalanga`, `Mpumalanga`, [`Wes-Kaap`, `Noord-Kaap`, `Oos-Kaap`], [`Western Cape`, `Northern Cape`, `Eastern Cape`], `Hulle staan naby die steenkoolmyne.`, `They stand near the coal mines.`),
    Q(2, `Welke een is 'n dorp wat om 'n myn gegroei het?`, `Which one is a town that grew around a mine?`, `Kimberley`, `Kimberley`, [`Kaapstad`, `Mosselbaai`, `Durban`], [`Cape Town`, `Mossel Bay`, `Durban`], `Kimberley het by die diamante ontstaan.`, `Kimberley began at the diamonds.`),
    Q(2, `In watter provinsie lê die diamantmyn by Cullinan?`, `In which province is the diamond mine at Cullinan?`, `Gauteng`, `Gauteng`, [`Limpopo`, `Vrystaat`, `Noord-Kaap`], [`Limpopo`, `Free State`, `Northern Cape`], `Cullinan lê oos van Pretoria.`, `Cullinan lies east of Pretoria.`),
    Q(3, `Waarom word ystererts na Saldanhabaai gespoor?`, `Why is iron ore railed to Saldanha Bay?`, `Dit word daar op skepe gelaai om uit te voer`, `It is put onto ships there to be exported`, [`Dit word daar in tente op die strand gebêre`, `Dit word daar tot tafelsout vir winkels gemaak`, `Dit word daar vir die visse in die see gestort`], [`It is stored in tents on the beach there`, `It is turned into table salt for the shops`, `It is thrown into the sea there for fish`], `Skepe vervoer die erts oor see.`, `Ships carry the ore across the sea.`),
    Q(3, `Waarom is spoorlyne na myne gebou?`, `Why were railways built to mines?`, `Om swaar erts, steenkool en werkers te vervoer`, `To carry heavy ore, coal and workers`, [`Om reën vir die mynwerkersdorpe te vang`, `Om toeriste af te neem na die see`, `Om wilde diere van die myne weg te hou`], [`To catch rain for the mining towns`, `To take tourists down to the sea`, `To keep wild animals away from mines`], `Treine kan swaar vrag ver en goedkoop vervoer.`, `Trains can carry heavy loads far and cheaply.`),
    Q(3, `Wat gebeur dikwels met 'n mynwerkersdorp wanneer die myn sluit?`, `What often happens to a mining town when the mine closes?`, `Werk verdwyn en baie mense trek weg`, `Jobs disappear and many people move away`, [`Dit verander in 'n hawe aan die kus`, `Splinternuwe diamante word presies daar gevind`, `Dit beweeg stadig terug af see toe`], [`It turns into a harbour on the coast`, `Brand new diamonds are found right there`, `It slowly moves back down to the sea`], `Sonder die myn is daar min ander werk.`, `Without the mine there is little other work.`),
    Q(3, `Waarom staan baie kragstasies naby die Mpumalanga-steenkoolmyne?`, `Why do many power stations stand near the Mpumalanga coal mines?`, `Steenkool is baie swaar en moeilik om ver te vervoer`, `Coal is very heavy and hard to carry far`, [`Daar is nêrens anders elektrisiteit nie`, `Steenkool brand net behoorlik in Mpumalanga`, `Dis reg langs die Indiese Oseaan`], [`There is no electricity anywhere else`, `Coal only burns properly in Mpumalanga`, `It is right next to the Indian Ocean`], `Dis goedkoper om krag te vervoer as steenkool.`, `It is cheaper to carry power than coal.`),
    Q(3, `Wat het gebeur met Pilgrim's Rest toe die goud opraak?`, `What happened to Pilgrim's Rest when the gold ran out?`, `Dit het 'n erfenis- en toeristedorp geword`, `It became a heritage and tourist town`, [`Dit het die grootste stad in die land geword`, `Dit het 'n hawe geword`, `Dit het verdwyn in 'n dam`], [`It became the biggest city in the country`, `It became a harbour`, `It vanished into a dam`], `Dit bewaar die storie van die goudkoors.`, `It preserves the story of the gold rush.`),
    Q(3, `Is steenkool 'n mineraal?`, `Is coal a mineral?`, `Nee, dit het uit plantreste gevorm`, `No, it formed from plant remains`, [`Ja, dis 'n sagte, blink soort metaal`, `Ja, want dit het uit warm lawa gevorm`, `Nee, dis 'n soort kosbare edelsteen`], [`Yes, it is a soft, shiny kind of metal`, `Yes, because it formed from hot lava`, `No, it is a type of precious gemstone`], `Minerale is nie uit plante gemaak nie.`, `Minerals are not made from plants.`),
    Q(4, `Op 'n kaart lê myne in 'n lang, geboë strook by Johannesburg. Wat sê dit vir jou?`, `On a map mines lie in a long, curved strip at Johannesburg. What does this tell you?`, `Die rif loop in 'n lang, geboë band`, `The reef runs in a long, curved band`, [`Die myne is bloot toevallig daar gebou`, `Daar is net een enkele, baie groot myn`, `Die strook is eintlik 'n ou rivierbedding`], [`The mines were built there by pure chance`, `There is only one single, very big mine`, `The strip is really an old river bed`], `Myne volg die rif onder die grond.`, `Mines follow the reef underground.`),
    Q(4, `Watter bron van elektrisiteit is hernubaar, in plaas van steenkool?`, `Which source of electricity is renewable, instead of coal?`, `Sonkrag en windkrag`, `Solar and wind power`, [`Al meer en meer steenkool brand`, `Dieselenjins in groot vragmotors`, `Goud uit die diep myne`], [`More and more coal burning`, `Diesel engines in big trucks`, `Gold from the deep mines`], `Son en wind raak nie op nie.`, `Sun and wind do not run out.`),
    Q(4, `'n Kaartlyn verbind 'n myn aan 'n hawe. Wat wys dit?`, `A map line joins a mine to a harbour. What does it show?`, `Die roete om minerale uit te voer`, `The route used to export the minerals`, [`Die rigting waarin die rivier vloei`, `Die grens tussen twee groot provinsies`, `Die patroon van reënval in die gebied`], [`The direction in which the river flows`, `The border between two big provinces`, `The pattern of rainfall in the area`], `Dit is gewoonlik 'n spoorlyn.`, `It is usually a railway line.`),
    Q(4, `Watter rede help om te verklaar waarom baie mense in Johannesburg bly?`, `Which reason helps explain why many people live in Johannesburg?`, `Die goudmyne het baie werk geskep`, `The gold mines created a lot of work`, [`Dit het die grootste hawe ter wêreld`, `Dit lê reg aan die rand van die see`, `Daar was nog nooit 'n droogte daar nie`], [`It has the biggest harbour in the world`, `It lies right on the shore of the sea`, `There has never been a drought there`], `Werk trek mense aan.`, `Work attracts people.`),
    Q(4, `Waarom is 'n wet oor mynveiligheid nodig?`, `Why is a law about mine safety needed?`, `Mynbou is riskant en werkers moet beskerm word`, `Mining is risky, so workers need protection`, [`Myne is so veilig dat geen reëls ooit nodig is nie`, `Net die myneienaar mag veiligheidsreëls maak`, `Werkers wil glad nie enige werk doen nie`], [`Mines are so safe that no rules are ever needed`, `Only the mine owner is allowed to make safety rules`, `Workers simply do not want to do any work at all`], `Reëls verminder beserings en siektes.`, `Rules reduce injuries and diseases.`),
    Q(5, `'n Ystererts-trein het 200 trokke met elk 100 ton. Hoeveel ton dra drie sulke treine?`, `An iron-ore train has 200 wagons with 100 tons each. How many tons do three such trains carry?`, `60 000 ton`, `60 000 tons`, [`20 000 ton`, `6 000 ton`, `30 000 ton`], [`20 000 tons`, `6 000 tons`, `30 000 tons`], `200 × 100 = 20 000, en 3 × 20 000 = 60 000.`, `200 × 100 = 20 000, and 3 × 20 000 = 60 000.`),
    Q(5, `Steenkool kan 20 km of 600 km na 'n kragstasie vervoer word. Watter keuse is gewoonlik beter?`, `Coal can be carried 20 km or 600 km to a power station. Which choice is usually better?`, `20 km: dit is goedkoper en vra minder brandstof`, `20 km: it is cheaper and needs less fuel`, [`600 km, want dit is vinniger daar`, `Albei kos presies dieselfde bedrag geld`, `600 km, want dit is veel veiliger vir treine`], [`600 km, because it is quicker to get there`, `Both cost exactly the same amount of money`, `600 km, because it is much safer for trains`], `Hoe korter die pad, hoe minder koste.`, `The shorter the road, the lower the cost.`),
    Q(5, `Watter volgorde is korrek? Die goudprys val ...`, `Which order is correct? The gold price falls ...`, `Myn sluit, werkers verloor werk, winkels verloor kopers, bevolking daal`, `mine closes, workers lose jobs, shops lose customers, population falls`, [`Bevolking daal, myn sluit, winkels verloor kopers, werkers verloor werk`, `Winkels verloor kopers, bevolking daal, myn sluit, werkers verloor werk`, `Werkers verloor werk, bevolking daal, winkels verloor kopers, myn sluit`], [`population falls, mine closes, shops lose customers, workers lose jobs`, `shops lose customers, population falls, mine closes, workers lose jobs`, `workers lose jobs, population falls, shops lose customers, mine closes`], `Oorsaak-en-gevolg: elke stap volg uit die vorige.`, `Cause and effect: each step follows from the one before.`),
  ],
};
export const UNITS_SA31: Unit[] = [rain, mines];
