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

// ───────────── Kinds of climate ─────────────
const sun = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="7" fill="#f6c93a" stroke="#333" stroke-width="1.5"/>` +
  [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="${x + 10 * Math.cos((a * Math.PI) / 180)}" y1="${y + 10 * Math.sin((a * Math.PI) / 180)}" x2="${x + 14 * Math.cos((a * Math.PI) / 180)}" y2="${y + 14 * Math.sin((a * Math.PI) / 180)}" stroke="#d99a00" stroke-width="2"/>`).join('');
const cloud = (x: number, y: number, fill = '#ffffff') =>
  `<ellipse cx="${x - 6}" cy="${y + 2}" rx="8" ry="6" fill="${fill}" stroke="#333" stroke-width="1.5"/><ellipse cx="${x + 5}" cy="${y - 2}" rx="9" ry="7" fill="${fill}" stroke="#333" stroke-width="1.5"/><ellipse cx="${x + 2}" cy="${y + 4}" rx="12" ry="5" fill="${fill}" stroke="#333" stroke-width="1.5"/>`;
const drops = (x: number, y: number) => [-6, 2, 10].map((d) => `<line x1="${x + d}" y1="${y + 12}" x2="${x + d - 2}" y2="${y + 18}" stroke="#2b7bb9" stroke-width="2"/>`).join('');

const climateKinds: Unit = {
  id: 'sa-climate-kinds',
  title: B(`Klimaatsoorte, weerkaarte en voorspellings`, `Kinds of climate, weather maps and forecasts`),
  blurb: B(`Warm, koud, nat, droog of vogtig: watter klimaat het jou dorp?`, `Hot, cold, wet, dry or humid: what climate does your town have?`),
  pic: 'thermometer',
  ages: ['6-8', '9-11'],
  caps: [
    { grade: 5, term: 3, subject: 'Social Sciences', topic: 'Weather and climate: difference between weather and climate' },
    { grade: 5, term: 3, subject: 'Social Sciences', topic: 'Kinds of climate in South Africa (hot, warm, cold, cool, dry, wet, humid); climate of own area in summer and winter' },
    { grade: 5, term: 3, subject: 'Social Sciences', topic: 'Weather maps in the media; how weather affects daily life' },
  ],
  pages: [
    {
      title: B(`Weer of klimaat?`, `Weather or climate?`),
      pic: 'sun-behind-cloud',
      text: B(
        `Weer is hoe die lug nou is: warm of koud, droog of nat, windstil of winderig. Weer kan binne 'n uur verander. Klimaat is die gewone weer van 'n plek oor baie jare.\n\nDink so: weer is wat jy vandag aantrek. Klimaat is wat in jou klerekas hang. Jy kan op 'n koue dag in Durban 'n trui dra, maar Durban se klimaat is steeds warm. Een reënerige Julie-dag in Johannesburg verander nie die feit dat Johannesburg se winters gewoonlik droog is nie.`,
        `Weather is what the air is like now: hot or cold, dry or wet, calm or windy. Weather can change within an hour. Climate is the usual weather of a place over many years.\n\nThink of it like this: weather is what you wear today. Climate is what hangs in your wardrobe. You can wear a jersey on a cold day in Durban, but Durban's climate is still warm. One rainy July day in Johannesburg does not change the fact that Johannesburg's winters are usually dry.`,
      ),
    },
    {
      title: B(`Woorde vir klimaat`, `Words for climate`),
      pic: 'thermometer',
      diagram: {
        svg:
          sea + outline('#efe9d4') +
          `<circle cx="338" cy="173" r="6" fill="#f08a4b" stroke="#333" stroke-width="1.5"/>` +
          `<circle cx="78" cy="254" r="6" fill="#8c6bc8" stroke="#333" stroke-width="1.5"/>` +
          `<circle cx="260" cy="100" r="6" fill="#7fb2d6" stroke="#333" stroke-width="1.5"/>` +
          `<circle cx="141" cy="153" r="6" fill="#e8573d" stroke="#333" stroke-width="1.5"/>` +
          `<circle cx="318" cy="84" r="6" fill="#f6c93a" stroke="#333" stroke-width="1.5"/>` +
          `<circle cx="305" cy="190" r="6" fill="#4a90c9" stroke="#333" stroke-width="1.5"/>` +
          `<circle cx="160" cy="265" r="6" fill="#5fb58a" stroke="#333" stroke-width="1.5"/>`,
        parts: [
          { id: 'dbn', x: 338, y: 173, name: B(`Durban: warm en vogtig`, `Durban: warm and humid`), info: B(`Warm, nat somers en sagte winters. Die lug is vol waterdamp, dus voel dit klam en kleverig.`, `Warm, wet summers and mild winters. The air is full of water vapour, so it feels damp and sticky.`) },
          { id: 'cpt', x: 78, y: 254, name: B(`Kaapstad: warm droë somers, koel nat winters`, `Cape Town: hot dry summers, cool wet winters`), info: B(`Winterreën en droë, sonnige somers.`, `Winter rain and dry, sunny summers.`) },
          { id: 'jhb', x: 260, y: 100, name: B(`Johannesburg: warm somers, koel droë winters`, `Johannesburg: warm summers, cool dry winters`), info: B(`Somerbuie; koue, helder wintersnagte met ryp.`, `Summer storms; cold, clear winter nights with frost.`) },
          { id: 'ups', x: 141, y: 153, name: B(`Upington: baie warm en droog`, `Upington: very hot and dry`), info: B(`Somers is dikwels bo 35 °C en daar val min reën.`, `Summers are often above 35 °C and little rain falls.`) },
          { id: 'lowveld', x: 318, y: 84, name: B(`Laeveld: warm en nat in die somer`, `Lowveld: hot and wet in summer`), info: B(`Warm met baie reën in die somer.`, `Hot, with plenty of rain in summer.`) },
          { id: 'drak', x: 305, y: 190, name: B(`Hoë berge: koud`, `High mountains: cold`), info: B(`Hoogte maak die lug kouer; daar is soms sneeu in die winter.`, `Height makes the air colder; sometimes there is snow in winter.`) },
          { id: 'knysna', x: 160, y: 265, name: B(`Suidkus: gematig, reën heeljaar`, `South coast: mild, rain all year`), info: B(`Nie te warm en nie te koud nie, met reën in elke seisoen.`, `Not too hot and not too cold, with rain in every season.`) },
        ],
      },
      text: B(
        `Ons beskryf klimaat met temperatuur-woorde (baie warm, warm, koel, koud) en water-woorde (nat, droog, vogtig). Vogtig beteken daar is baie waterdamp in die lug, so dit voel klam. Tik op die kaart: Durban is warm en vogtig, Kaapstad het warm, droë somers en koel, nat winters, Johannesburg het koel, droë winters en Upington is baie warm en droog.\n\nHoogte maak ook saak: hoër plekke is kouer.`,
        `We describe climate with temperature words (very hot, warm, cool, cold) and water words (wet, dry, humid). Humid means there is a lot of water vapour in the air, so it feels damp. Tap the map: Durban is warm and humid, Cape Town has hot, dry summers and cool, wet winters, Johannesburg has cool, dry winters and Upington is very hot and dry.\n\nHeight matters too: higher places are colder.`,
      ),
    },
    {
      title: B(`Somer en winter by my huis`, `Summer and winter near my home`),
      pic: 'sun',
      text: B(
        `Die klimaat van jou omgewing het 'n somer- en 'n winterkant. Hier is tipiese dagtemperature (afgerond) in Januarie en Julie:\n\nDurban 28 °C en 23 °C; Johannesburg 26 °C en 17 °C; Kaapstad 26 °C en 18 °C; Upington 36 °C en 19 °C.\n\nDie verskil tussen somer en winter is die kleinste in Durban, naby die warm see (5 °C). In Upington, ver van die see, is dit die grootste (17 °C). Die see werk soos 'n groot warmwaterbottel: dit hou kusplekke gematig.`,
        `The climate of your area has a summer side and a winter side. Here are typical daytime temperatures (rounded) in January and July:\n\nDurban 28 °C and 23 °C; Johannesburg 26 °C and 17 °C; Cape Town 26 °C and 18 °C; Upington 36 °C and 19 °C.\n\nThe difference between summer and winter is smallest in Durban, near the warm sea (5 °C). In Upington, far from the sea, it is the biggest (17 °C). The sea works like a big hot-water bottle: it keeps coastal places mild.`,
      ),
    },
    {
      title: B(`Lees 'n weerkaart`, `Reading a weather map`),
      pic: 'cloud-with-rain',
      diagram: {
        svg:
          sea + outline('#efe9d4') +
          `<path d="M24 196 Q46 232 70 300" fill="none" stroke="#2b7bb9" stroke-width="3"/>` +
          `<polygon points="30,208 40,206 36,216" fill="#2b7bb9"/><polygon points="40,226 50,223 47,233" fill="#2b7bb9"/><polygon points="50,246 60,242 58,252" fill="#2b7bb9"/><polygon points="58,268 68,264 66,274" fill="#2b7bb9"/>` +
          cloud(100, 236, '#b9c6d3') + drops(100, 236) +
          sun(142, 134) + sun(256, 80) + sun(190, 160) +
          cloud(335, 188) + sun(322, 188 - 14) + cloud(212, 238, '#dfe5ea'),
        parts: [
          { id: 'cpt', x: 100, y: 236, name: B(`Kaapstad: reën, 9 tot 16 °C`, `Cape Town: rain, 9 to 16 °C`), info: B(`'n Wolk met druppels: reën. Dit wys die laagste en hoogste temperatuur van die dag.`, `A cloud with drops: rain. The numbers give the day's lowest and highest temperature.`) },
          { id: 'front', x: 40, y: 220, name: B(`Koue front`, `Cold front`), info: B(`'n Lyn met driehoeke. Die driehoeke wys die rigting waarin die front beweeg: oos. Daarna kom reën, wind en koeler lug.`, `A line with triangles. The triangles point the way the front moves: east. Rain, wind and cooler air follow.`) },
          { id: 'ups', x: 142, y: 134, name: B(`Upington: sonnig, 5 tot 21 °C`, `Upington: sunny, 5 to 21 °C`), info: B(`'n Son: 'n helder lug. In die winter is die nag baie koud.`, `A sun: clear sky. In winter the night is very cold.`) },
          { id: 'jhb', x: 256, y: 80, name: B(`Gauteng: sonnig, 3 tot 18 °C`, `Gauteng: sunny, 3 to 18 °C`), info: B(`'n Helder winterdag met 'n koue oggend.`, `A clear winter day with a cold morning.`) },
          { id: 'bfn', x: 190, y: 160, name: B(`Bloemfontein: sonnig, 1 tot 17 °C`, `Bloemfontein: sunny, 1 to 17 °C`), info: B(`Koud in die oggend, ryp moontlik.`, `Cold in the morning, frost possible.`) },
          { id: 'dbn', x: 335, y: 188, name: B(`Durban: gedeeltelik bewolk, 14 tot 23 °C`, `Durban: partly cloudy, 14 to 23 °C`), info: B(`Son agter 'n wolk: gedeeltelik bewolk. Warm vir 'n wintersdag.`, `A sun behind a cloud: partly cloudy. Warm for a winter day.`) },
          { id: 'gqe', x: 212, y: 238, name: B(`Gqeberha: bewolk, 11 tot 19 °C`, `Gqeberha: cloudy, 11 to 19 °C`), info: B(`'n Gryser wolk, sonder reën.`, `A grey cloud, without rain.`) },
        ],
      },
      text: B(
        `Weerkaarte op televisie en in koerante gebruik prente. 'n Son beteken helder, 'n son agter 'n wolk is gedeeltelik bewolk, 'n wolk is bewolk en 'n wolk met druppels is reën. Die twee getalle by 'n stad is die laagste (min.) en hoogste (maks.) temperatuur van die dag. 'n Lyn met driehoeke is 'n koue front; hy beweeg in die rigting wat die driehoeke wys.\n\nTik op die voorbeeld om dit te oefen. Dit is 'n voorbeeld van 'n wintersdag.`,
        `Weather maps on television and in newspapers use pictures. A sun means clear, a sun behind a cloud is partly cloudy, a cloud is cloudy and a cloud with drops is rain. The two numbers beside a town are the lowest (min.) and highest (max.) temperature of the day. A line with triangles is a cold front; it moves in the direction the triangles point.\n\nTap the example to practise. It is an example of a winter day.`,
      ),
    },
    {
      title: B(`Weer in ons daaglikse lewe`, `Weather in daily life`),
      pic: 'umbrella-with-rain-drops',
      text: B(
        `Weer bepaal wat ons aantrek, hoe ons reis en wat boere doen. Weervoorspellings help ons beplan: neem 'n sambreel, bly weg van bome tydens weerlig, en bêre water in 'n droogte.\n\nSuid-Afrika het eie weerpatrone. Die suidooster-wind waai in die Kaapse somers en blaas die lug skoon, en word die "Kaapse Dokter" genoem. 'n Bergwind is 'n warm, droë wind wat van die binneland na die kus waai. Op die Hoëveld kan somerstorms hael en gevaarlike weerlig bring.`,
        `Weather decides what we wear, how we travel and what farmers do. Weather forecasts help us plan: take an umbrella, stay away from trees in lightning, and save water in a drought.\n\nSouth Africa has its own weather patterns. The south-easter wind blows in the Cape summers and blows the air clean, and is called the "Cape Doctor". A berg wind is a hot, dry wind that blows from the interior to the coast. On the Highveld, summer storms can bring hail and dangerous lightning.`,
      ),
    },
  ],
  asks: [
    Q(1, `Wat is weer?`, `What is weather?`, `Hoe die lug nou is`, `What the air is like now`, [`Die gewone toestand oor honderd jaar`, `Die reël vir bome in die woud`, `Die plek waar reën val`], [`The usual state over a hundred years`, `The rule for trees in the forest`, `The place where rain falls`], `Weer verander gou, selfs binne 'n uur.`, `Weather can change quickly, even within an hour.`),
    Q(1, `Wat is klimaat?`, `What is climate?`, `Die gewone weer van 'n plek oor jare`, `The usual weather of a place over years`, [`Die weer van een enkele dag net`, `Die wind wat elke oggend vroeg waai`, `Die vorm van die wolke in die lug`], [`The weather in one place for today only`, `The wind that blows in the early morning`, `The shape of the clouds in the sky above`], `Klimaat is 'n patroon oor baie jare.`, `Climate is a pattern over many years.`),
    Q(1, `'n Plek is warm en die lug is vol waterdamp, dus is dit klam. Hoe heet so 'n klimaat?`, `A place is warm and the air is full of water vapour, so it feels damp. What is such a climate called?`, `Vogtig`, `Humid`, [`Droog`, `Koud`, `Woestyn`], [`Dry`, `Cold`, `Desert`], `Vogtig beteken baie waterdamp.`, `Humid means a lot of water vapour.`),
    Q(1, `Watter stad aan die ooskus het 'n warm, vogtige klimaat?`, `Which city on the east coast has a warm, humid climate?`, `Durban`, `Durban`, [`Upington`, `Bloemfontein`, `Kimberley`], [`Upington`, `Bloemfontein`, `Kimberley`], `Die warm Indiese Oseaan maak die lug vogtig.`, `The warm Indian Ocean makes the air humid.`),
    Q(2, `Watter stad het warm, droë somers en koel, nat winters?`, `Which city has hot, dry summers and cool, wet winters?`, `Kaapstad`, `Cape Town`, [`Durban`, `Johannesburg`, `Polokwane`], [`Durban`, `Johannesburg`, `Polokwane`], `Kaapstad het winterreën.`, `Cape Town has winter rain.`),
    Q(2, `Watter dorp is bekend vir baie warm, droë somers?`, `Which town is known for very hot, dry summers?`, `Upington`, `Upington`, [`Knysna`, `Kaapstad`, `Durban`], [`Knysna`, `Cape Town`, `Durban`], `Upington lê in die droë Noord-Kaap.`, `Upington lies in the dry Northern Cape.`),
    Q(2, `Hoe is Johannesburg se winter gewoonlik?`, `What is Johannesburg's winter usually like?`, `Koel en droog met koue nagte`, `Cool and dry with cold nights`, [`Warm en nat met warm nagte`, `Baie warm met swaar reën`, `Nat en sneeu elke dag`], [`Warm and wet with warm nights`, `Very hot with heavy rain`, `Wet with snow every day`], `Die Hoëveld het droë, koue winters.`, `The Highveld has dry, cold winters.`),
    Q(2, `Wat bring 'n koue front gewoonlik?`, `What does a cold front usually bring?`, `Reën, wind en koeler lug`, `Rain, wind and cooler air`, [`Warm lug en droë grond`, `Net 'n bietjie dowwe lig`, `Heeltemal windstil weer`], [`Warm air and dry ground`, `Only a little dull light`, `Completely windless weather`], `Dit is hoekom Kaapstad in die winter reën kry.`, `That is why Cape Town gets rain in winter.`),
    Q(2, `Op 'n weerkaart beteken 'n son agter 'n wolk...`, `On a weather map a sun behind a cloud means...`, `gedeeltelik bewolk`, `partly cloudy`, [`reënbuie`, `'n helder lug die hele dag`, `'n groot donderstorm`], [`rain showers`, `a clear sky all day`, `a big thunderstorm`], `Die son skyn deels en deels is dit bewolk.`, `The sun shines partly and partly it is cloudy.`),
    Q(2, `Wat is die "maks." temperatuur op 'n weervoorspelling?`, `What is the "max." temperature on a weather forecast?`, `Die hoogste temperatuur van die dag`, `The highest temperature of the day`, [`Die laagste temperatuur van die nag`, `Die gemiddelde temperatuur van die jaar`, `Die temperatuur van die see`], [`The lowest temperature of the night`, `The average temperature of the year`, `The temperature of the sea`], `Maks. is die hoogste, min. die laagste.`, `Max. is the highest, min. the lowest.`),
    Q(3, `Watter stelling beskryf weer (nie klimaat nie)?`, `Which statement describes weather (not climate)?`, `Vandag is Durban bewolk, met reën waarskynlik`, `Today Durban is cloudy, with rain likely`, [`Durban is warm en vogtig vir die meeste van die jaar`, `Durban se somers is warm, met baie reën`, `Durban het sagte winters, soos elke jaar`], [`Durban is warm and humid for most of the year`, `Durban's summers are warm, with a lot of rain`, `Durban has mild winters, as it does every year`], `Vandag se toestand is weer.`, `Today's condition is weather.`),
    Q(3, `Watter stelling beskryf klimaat?`, `Which statement describes climate?`, `Kaapstad het gewoonlik nat winters, droë somers`, `Cape Town usually has wet winters, dry summers`, [`Kaapstad kry môre ook bewolkte weer`, `Dit het laatnag baie in Kaapstad gereën`, `Vandag is dit baie winderig in Kaapstad`], [`Cape Town will have cloudy weather tomorrow too`, `It rained a lot in Cape Town late last night`, `Today the wind is very strong in Cape Town`], `Die gewone patroon oor jare is klimaat.`, `The usual pattern over the years is climate.`),
    Q(3, `Die verskil tussen Januarie- en Julie-dagtemperatuur is 5 °C in Durban en 17 °C in Upington. Wat is die beste rede?`, `The difference between January and July daytime temperature is 5 °C in Durban and 17 °C in Upington. What is the best reason?`, `Die see hou Durban gematig; Upington is binnelands`, `The sea keeps Durban mild; Upington is inland`, [`Upington lê by 'n warmer see as Durban`, `Durban kry nie sonlig vir die meeste van die jaar nie`, `Upington kry elke dag van die jaar reën`], [`Upington lies beside a warmer sea than Durban`, `Durban gets no sunshine for most of the year`, `Upington gets rain every day of the year`], `Die see werk soos 'n warmwaterbottel.`, `The sea works like a hot-water bottle.`),
    Q(3, `Waarom is Durban vogtig?`, `Why is Durban humid?`, `Warm lug van die see dra baie damp`, `Warm Indian Ocean air carries lots of vapour`, [`Daar is geen see êrens naby die stad nie`, `Die lug kom reguit uit 'n warm woestyn`, `Dis die koudste plek in die hele land`], [`There is no sea anywhere near the city`, `The air comes straight from a hot desert`, `It is the coldest place in the whole country`], `Die warm see verdamp baie water.`, `The warm sea evaporates a lot of water.`),
    Q(3, `Wat is 'n bergwind?`, `What is a berg wind?`, `'n Warm, droë wind van die binneland na die kus`, `A hot, dry wind from the interior to the coast`, [`'n Koue, nat wind van die see na die berge`, `'n Sneeustorm wat oor die hoë berge trek`, `'n Wind wat reën van die Atlantiese Oseaan bring`], [`A cold, wet wind from the sea to the mountains`, `A snowstorm that sweeps over the high mountains`, `A rain-bringing wind from the Atlantic Ocean`], `Die lug word warm en droog terwyl dit afdaal.`, `The air becomes hot and dry as it descends.`),
    Q(3, `Waarom word die suidooster die "Kaapse Dokter" genoem?`, `Why is the south-easter called the "Cape Doctor"?`, `Dit blaas die lug skoon`, `It blows the air clean`, [`Dit bring siektes na die Kaap`, `Dit bring altyd reën`, `Dit begin in 'n hospitaal`], [`It brings diseases to the Cape`, `It always brings rain`, `It starts in a hospital`], `Die sterk wind verwyder rook en stof.`, `The strong wind removes smoke and dust.`),
    Q(4, `'n Voorspelling vir Johannesburg in Julie: min. 4 °C, maks. 17 °C, helder lug. Hoe sal die nag wees?`, `A forecast for Johannesburg in July: min. 4 °C, max. 17 °C, clear sky. What will the night be like?`, `Baie koud, met moontlik ryp`, `Very cold, with possible frost`, [`Warm en klam, soos 'n somernag`, `Reënerig en warm, met donderstorms`, `Dieselfde as die temperatuur oordag`], [`Warm and damp, like a summer night`, `Rainy and warm, with thunderstorms`, `The same as the daytime temperature`], `4 °C is naby vriespunt; 'n helder lug laat hitte ontsnap.`, `4 °C is near freezing; a clear sky lets heat escape.`),
    Q(4, `Die Karoo het warm dae en koue nagte. Wat is 'n goeie rede?`, `The Karoo has hot days and cold nights. What is a good reason?`, `Droë, helder lug hou nie hitte vas nie`, `Dry, clear air does not hold the heat`, [`Baie wolke vang snags die hitte vas`, `Die see langsaan maak die nagte koud`, `Die Karoo is die hele jaar met wolke bedek`], [`Lots of clouds trap the heat in the night`, `The nearby sea makes the nights very cold`, `The Karoo is covered in cloud all year`], `Min wolke en min waterdamp laat die grond snags afkoel.`, `Few clouds and little water vapour let the ground cool at night.`),
    Q(4, `Watter weer is die gevaarlikste vir mense buite op 'n Hoëveld-somermiddag?`, `Which weather is most dangerous for people outside on a Highveld summer afternoon?`, `Weerlig tydens 'n donderstorm`, `Lightning during a thunderstorm`, [`'n Sagte briesie wat van die see waai`, `Lae temperature in die vroeë oggend`, `Dun mis wat van die oseaan inrol`], [`A gentle breeze blowing from the sea`, `Low temperatures in the early morning`, `Thin mist rolling in from the ocean`], `Weerlig kan dodelik wees; soek skuiling.`, `Lightning can be deadly; look for shelter.`),
    Q(4, `'n Weerkaart wys 'n koue front wat Kaapstad nader. Wat verwag jy die volgende dag?`, `A weather map shows a cold front approaching Cape Town. What do you expect the next day?`, `Reën, wind en koeler lug`, `Rain, wind and cooler air`, [`Warm, droë lug sonder wind`, `Sneeu tot op seevlak`, `'n Bergwind uit die oostelike binneland`], [`Warm, dry air without wind`, `Snow down to sea level`, `A berg wind from the eastern interior`], `Fronte bring reën en 'n koue verandering.`, `Fronts bring rain and a cold change.`),
    Q(4, `Watter sin gebruik "klimaat" en "weer" korrek?`, `Which sentence uses "climate" and "weather" correctly?`, `Die klimaat hier is droog, maar die weer vandag is nat`, `The climate here is dry, but the weather today is wet`, [`Die weer hier is droog, maar die klimaat vandag is nat`, `Die weer van die Karoo is die gewone patroon oor jare`, `Klimaat verander elke uur soos die weer`], [`The weather here is dry, but the climate today is wet`, `The weather of the Karoo is the usual pattern over years`, `Climate changes every hour like the weather`], `Klimaat is die gewone patroon; weer is vandag.`, `Climate is the usual pattern; weather is today.`),
    Q(5, `Die somer-winter-verskil in Upington (17 °C) is ongeveer hoeveel keer dié van Durban (5 °C)?`, `The summer-winter difference in Upington (17 °C) is about how many times that of Durban (5 °C)?`, `Ongeveer 3 keer`, `About 3 times`, [`Ongeveer 12 keer`, `Ongeveer 1 keer`, `Ongeveer 10 keer`], [`About 12 times`, `About 1 time`, `About 10 times`], `17 ÷ 5 = 3,4, dus ongeveer 3.`, `17 ÷ 5 = 3.4, so about 3.`),
    Q(5, `Koue fronte bereik Kaapstad meestal in die winter. Wat verklaar dit?`, `Cold fronts mostly reach Cape Town in winter. What does this explain?`, `Waarom Kaapstad winterreën het`, `Why Cape Town has winter rain`, [`Waarom Kaapstad somerreën het`, `Waarom Durban vogtig is`, `Waarom die Karoo koud is in die somer`], [`Why Cape Town has summer rain`, `Why Durban is humid`, `Why the Karoo is cold in summer`], `Fronte bring die reën wanneer hulle kom.`, `Fronts bring the rain when they come.`),
    Q(5, `'n Boer sê: "In Johannesburg reën dit nooit in die winter nie." Een reënerige Julie-dag bewys nie dat hy verkeerd is nie. Hoekom?`, `A farmer says: "It never rains in Johannesburg in winter." One rainy July day does not prove him wrong. Why?`, `Een dag is weer; klimaat is die lang patroon`, `One day is weather; climate is the long pattern`, [`Julie word nie as 'n wintermaand getel nie`, `Reën tel net as dit gedurende Desember val`, `Johannesburg het geen eie weer om te meet nie`], [`July is not counted as a winter month at all`, `Rain only counts if it falls during December`, `Johannesburg has no weather of its own to measure`], `Een uitsondering verander nie 'n klimaatpatroon nie.`, `One exception does not change a climate pattern.`),
  ],
};

// ───────────── Savanna ─────────────
const savanna: Unit = {
  id: 'sa-savanna',
  title: B(`Die savanne: gras, bome en wild`, `The savanna: grass, trees and wildlife`),
  blurb: B(`Hoe oorleef plante en diere in 'n land van somerreën en winterdroogte?`, `How do plants and animals survive in a land of summer rain and winter drought?`),
  pic: 'elephant',
  ages: ['9-11'],
  caps: [
    { grade: 5, term: 3, subject: 'Social Sciences', topic: 'Natural vegetation: link between vegetation and climate; plant adaptations' },
    { grade: 5, term: 3, subject: 'Social Sciences', topic: 'Case study: savanna grassland (location, climate, vegetation, wildlife)' },
  ],
  pages: [
    {
      title: B(`Waar lê die savanne?`, `Where is the savanna?`),
      pic: 'giraffe',
      diagram: {
        svg:
          sea + outline('#efe9d4') +
          `<defs><clipPath id="sa31c2"><polygon points="${SA_OUTLINE}"/></clipPath></defs><g clip-path="url(#sa31c2)">` +
          `<polygon points="150,98 237,99 240,80 246,64 270,45 294,34 334,38 342,58 348,80 348,98 332,130 300,128 260,120 210,112 150,104" fill="#e6cf7a" fill-opacity="0.9" stroke="#8a6d1c" stroke-width="1.5"/>` +
          `<polygon points="102,88 150,98 150,104 150,142 102,150" fill="#ecd98f" fill-opacity="0.9" stroke="#8a6d1c" stroke-width="1.5"/>` +
          `<polygon points="336,132 352,150 356,166 342,166" fill="#e6cf7a" stroke="#8a6d1c" stroke-width="1.5"/></g>` +
          `<polygon points="${SA_OUTLINE}" fill="none" stroke="#333" stroke-width="2" stroke-linejoin="round"/>`,
        parts: [
          { id: 'kruger', x: 322, y: 68, name: B(`Krugerwildtuin`, `Kruger National Park`), info: B(`Een van Afrika se bekendste wildtuine, in Limpopo en Mpumalanga. Olifante, leeus en giraffe leef hier.`, `One of Africa's best-known game parks, in Limpopo and Mpumalanga. Elephants, lions and giraffes live here.`) },
          { id: 'bushveld', x: 268, y: 72, name: B(`Limpopo-bosveld`, `Limpopo bushveld`), info: B(`Mopanie-bome en kameeldoringbome in die warm noorde.`, `Mopane trees and camel thorn trees in the hot north.`) },
          { id: 'kalahari', x: 125, y: 118, name: B(`Kalahari-doringveld`, `Kalahari thornveld`), info: B(`Rooi sand, gras en doringbome in die Noord-Kaap.`, `Red sand, grass and thorn trees in the Northern Cape.`) },
          { id: 'zulu', x: 346, y: 148, name: B(`Zoeloeland`, `Zululand`), info: B(`'n Strook savanne naby die KwaZulu-Natal-kus, waar neushorings en olifante leef.`, `A strip of savanna near the KwaZulu-Natal coast where rhinos and elephants live.`) },
          { id: 'grass', x: 235, y: 150, name: B(`Hoëveld-grasland`, `Highveld grassland`), info: B(`Hier is baie min bome: dit is grasland, nie savanne nie.`, `There are very few trees here: it is grassland, not savanna.`) },
        ],
      },
      text: B(
        `Savanne is grasland met verspreide bome. Dit is Suid-Afrika se grootste bioom en bedek ongeveer 'n derde van die land: die Bosveld van Limpopo, die Laeveld in Mpumalanga, dele van Noordwes, noordelike KwaZulu-Natal en die Kalahari-doringveld.\n\nDie klimaat het warm somers met reën (ongeveer 400 tot 700 mm) en droë, sagte winters. Die savanne volg die somerreën en die warm weer.`,
        `Savanna is grassland with scattered trees. It is South Africa's biggest biome and covers about a third of the country: the Bushveld of Limpopo, the Lowveld in Mpumalanga, parts of the North West, northern KwaZulu-Natal and the Kalahari thornveld.\n\nThe climate has hot summers with rain (about 400 to 700 mm) and dry, mild winters. The savanna follows the summer rain and the warm weather.`,
      ),
    },
    {
      title: B(`Plante wat droogte kan weerstaan`, `Plants that can cope with drought`),
      pic: 'deciduous-tree',
      diagram: {
        svg:
          `<rect x="0" y="0" width="400" height="300" fill="#fbf0d3"/>` +
          `<rect x="0" y="200" width="400" height="100" fill="#d7bf8f"/>` +
          `<rect x="0" y="196" width="400" height="10" fill="#c8d98a" stroke="#333" stroke-width="1.5"/>` +
          `<path d="M200 200 L196 120 Q198 100 190 90 M200 150 Q220 120 236 108" fill="none" stroke="#6b4a2b" stroke-width="10" stroke-linecap="round"/>` +
          `<path d="M200 200 L204 118" fill="none" stroke="#6b4a2b" stroke-width="12" stroke-linecap="round"/>` +
          `<ellipse cx="204" cy="94" rx="124" ry="26" fill="#7fb560" stroke="#333" stroke-width="2"/>` +
          `<ellipse cx="170" cy="84" rx="62" ry="14" fill="#93c775"/>` +
          `<path d="M200 204 Q170 240 120 270 M200 204 Q205 250 202 290 M200 204 Q240 240 292 276" fill="none" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>` +
          `<path d="M50 196 L44 170 M58 196 L58 166 M66 196 L74 172 M74 196 L84 178 M310 196 L304 176 M318 196 L320 172 M326 196 L336 176 M334 196 L346 182" stroke="#7aa63c" stroke-width="4" stroke-linecap="round"/><path d="M308 196 L302 180 M322 196 L326 178 M338 196 L348 186" stroke="#b9a35a" stroke-width="3" stroke-linecap="round"/>` +
          `<path d="M110 100 l-10 -8 m10 8 l-10 8 M138 106 l-9 -9 m9 9 l-9 9 M262 106 l10 -9 m-10 9 l10 9 M290 98 l10 -8 m-10 8 l10 8" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>`,
        parts: [
          { id: 'crown', x: 204, y: 94, name: B(`Plat kroon`, `Flat crown`), info: B(`Die wye, plat kroon vang sonlig en gee skaduwee aan diere en gras.`, `The wide, flat crown catches sunlight and gives shade to animals and grass.`) },
          { id: 'thorn', x: 120, y: 100, name: B(`Dorings`, `Thorns`), info: B(`Dorings beskerm die blare teen diere wat blare eet (blaarvreters).`, `Thorns protect the leaves from animals that eat leaves (browsers).`) },
          { id: 'trunk', x: 202, y: 150, name: B(`Stam en bas`, `Trunk and bark`), info: B(`Dik bas beskerm teen vuur en hitte.`, `Thick bark protects against fire and heat.`) },
          { id: 'roots', x: 170, y: 240, name: B(`Diep wortels`, `Deep roots`), info: B(`Diep wortels bereik water ver onder die grond, ook in die droë winter.`, `Deep roots reach water far below the ground, even in the dry winter.`) },
          { id: 'grass', x: 68, y: 188, name: B(`Gras`, `Grass`), info: B(`Gras groei weer uit die basis ná 'n brand of nadat diere dit gevreet het.`, `Grass grows again from its base after a fire or after animals have eaten it.`) },
          { id: 'grass2', x: 326, y: 188, name: B(`Droë wintergras`, `Dry winter grass`), info: B(`In die winter is die gras droog en bruin, maar die wortels lewe.`, `In winter the grass is dry and brown, but the roots are alive.`) },
        ],
      },
      text: B(
        `Winters is droog, so plante in die savanne het maniere om te oorleef. Bome soos die doringboom het diep wortels wat water ver onder die grond bereik, en dorings om hul blare te beskerm. Baie bome verloor hul blare in die winter om water te spaar. Die kremetart (baobab) berg water in sy dik stam. Gras groei uit die basis weer na 'n brand.\n\nSulke eienskappe wat 'n plant help oorleef, heet aanpassings.`,
        `Winters are dry, so savanna plants have ways to survive. Trees such as the acacia have deep roots that reach water far below the ground, and thorns to protect their leaves. Many trees lose their leaves in winter to save water. The baobab stores water in its thick trunk. Grass grows again from its base after a fire.\n\nSuch features that help a plant survive are called adaptations.`,
      ),
      fun: B(`Sommige kremetartbome (baobabs) in Limpopo is meer as 1 000 jaar oud.`, `Some baobab trees in Limpopo are more than 1 000 years old.`),
    },
    {
      title: B(`Diere: gras-, blaar- en vleisvreters`, `Animals: grass-eaters, leaf-eaters and meat-eaters`),
      pic: 'zebra',
      text: B(
        `Die savanne het groot troppe diere. Grasvreters (wei-diere) vreet gras, soos sebra's, wildebeeste en buffels. Blaarvreters vreet blare van bome, soos kameelperde en koedoes. Olifante en rooibokke vreet albei. Roofdiere soos leeus, luiperds en jagluiperds jag die plantvreters.\n\nSo is daar 'n voedselketting: gras, sebra, leeu. In die droë winter, wanneer min water oor is, versamel diere by waterposte. Party trek ver om beter weiding te vind.`,
        `The savanna has big herds of animals. Grazers eat grass, like zebras, wildebeest and buffalo. Browsers eat leaves from trees, like giraffes and kudus. Elephants and impalas do both. Predators such as lions, leopards and cheetahs hunt the plant-eaters.\n\nSo there is a food chain: grass, zebra, lion. In the dry winter, when little water is left, animals gather at waterholes. Some travel far to find better grazing.`,
      ),
    },
    {
      title: B(`Reën, droogte en vuur`, `Rain, drought and fire`),
      pic: 'fire',
      text: B(
        `In die reënseisoen is die savanne groen en vol lewe. In die droë winter is die gras bruin en dor, en bome het min blare. Dan kan 'n weerligstraal of 'n vonk 'n veldbrand begin.\n\nVuur is deel van die natuur hier. Dit verbrand ou gras, en ná die eerste reën kom vars, groen gras op wat diere lok. Natuurparke brand soms met opset en onder beheer, om die veld gesond te hou. Maar 'n onbeheerde brand is gevaarlik vir mense en plase.`,
        `In the rainy season the savanna is green and full of life. In the dry winter the grass is brown and dry, and trees have few leaves. Then a lightning bolt or a spark can start a veld fire.\n\nFire is part of nature here. It burns old grass, and after the first rain fresh, green grass appears and attracts animals. Nature parks sometimes burn on purpose and under control, to keep the veld healthy. But an uncontrolled fire is dangerous for people and farms.`,
      ),
    },
    {
      title: B(`Mense en die savanne`, `People and the savanna`),
      pic: 'rhinoceros',
      text: B(
        `Baie mense maak 'n bestaan uit die savanne. Toerisme in parke soos Kruger skep werk. Boere hou beeste en wildspel aan. Ander kweek mielies waar daar genoeg reën is.\n\nDaar is ook gevare. Te veel diere op een plek vernietig die gras (oorbeweiding). Vuil, braak plekke raak bedek met dorings (bosindringing). Stropers jag neushorings en olifante onwettig. Natuurbewaring, wetlike beskerming en sorg van die veld help om die savanne te red.`,
        `Many people make a living from the savanna. Tourism in parks like Kruger creates jobs. Farmers keep cattle and game. Others grow maize where there is enough rain.\n\nThere are also dangers. Too many animals in one place destroy the grass (overgrazing). Bare, neglected land becomes covered in thorn bush (bush encroachment). Poachers illegally hunt rhinos and elephants. Conservation, legal protection and care for the veld help to save the savanna.`,
      ),
    },
  ],
  asks: [
    Q(1, `Wat is savanne?`, `What is savanna?`, `Grasland met verspreide bome`, `Grassland with scattered trees`, [`Digte, nat woud met hoë bome`, `Kaal, droë woestyn sonder plante`, `Nat moeras vol hoë riet`], [`Dense, wet forest with tall trees`, `Bare, dry desert with no plants`, `Wet marsh covered with tall reeds`], `Savanne het gras met hier en daar bome.`, `Savanna has grass with trees here and there.`),
    Q(1, `Watter bekende wildtuin lê in die savanne?`, `Which well-known game park lies in the savanna?`, `Die Krugerwildtuin`, `The Kruger National Park`, [`Die Tafelberg-park`, `Die Richtersveld`, `Die Drakensberg`], [`The Table Mountain park`, `The Richtersveld`, `The Drakensberg`], `Kruger lê in Limpopo en Mpumalanga.`, `Kruger lies in Limpopo and Mpumalanga.`),
    Q(1, `Diere wat blare van bome vreet, heet...`, `Animals that eat leaves from trees are called...`, `blaarvreters`, `browsers`, [`grasvreters`, `roofdiere`, `aasvreters`], [`grazers`, `predators`, `scavengers`], `Die kameelperd is 'n blaarvreter.`, `The giraffe is a browser.`),
    Q(1, `Diere wat gras vreet, heet...`, `Animals that eat grass are called...`, `grasvreters`, `grazers`, [`blaarvreters`, `roofdiere`, `insekvreters`], [`browsers`, `predators`, `insect-eaters`], `Sebras en wildebeeste is grasvreters.`, `Zebras and wildebeest are grazers.`),
    Q(2, `In watter seisoen reën dit in die savanne?`, `In which season does it rain in the savanna?`, `Somer`, `Summer`, [`Winter`, `Elke dag`, `Net in die lente`], [`Winter`, `Every day`, `Only in spring`], `Die savanne het somerreën.`, `The savanna has summer rain.`),
    Q(2, `Watter boom berg water in sy dik stam?`, `Which tree stores water in its thick trunk?`, `Die kremetart (baobab)`, `The baobab`, [`Die doringboom`, `Die dennebome`, `Die wilgerboom`], [`The thorn tree`, `The pine tree`, `The willow tree`], `Dik stamme van die kremetart hou water.`, `The baobab's thick trunk holds water.`),
    Q(2, `Waarom het baie savanne-bome dorings?`, `Why do many savanna trees have thorns?`, `Om hul blare teen blaarvreters te beskerm`, `To protect their leaves from browsers`, [`Om die reën te vang wat op hulle val`, `Om hul wortels snags warm te hou`, `Om meer skaduwee vir die gras te maak`], [`To catch the rain that falls on them`, `To keep their roots warm at night`, `To make more shade for the grass below`], `Dorings maak dit moeilik om blare te vreet.`, `Thorns make it hard to eat the leaves.`),
    Q(2, `Wat doen baie savanne-bome in die droë winter?`, `What do many savanna trees do in the dry winter?`, `Hulle verloor hul blare`, `They lose their leaves`, [`Hulle groei verskriklik vinnig`, `Hulle word groen en blom`, `Hulle trek na die see`], [`They grow terribly fast`, `They turn green and flower`, `They move to the sea`], `Sonder blare verloor hulle minder water.`, `Without leaves they lose less water.`),
    Q(2, `Watter dier is 'n grasvreter?`, `Which animal is a grazer?`, `Die sebra`, `The zebra`, [`Die leeu`, `Die luiperd`, `Die jagluiperd`], [`The lion`, `The leopard`, `The cheetah`], `Sebras wei op gras.`, `Zebras graze on grass.`),
    Q(2, `Ongeveer watter deel van Suid-Afrika bedek die savanne?`, `About what part of South Africa does the savanna cover?`, `'n Derde`, `A third`, [`'n Honderdste`, `Byna alles`, `'n Tiende`], [`A hundredth`, `Almost all of it`, `A tenth`], `Dit is die grootste bioom.`, `It is the biggest biome.`),
    Q(3, `Waarom het 'n doringboom diep wortels?`, `Why does an acacia have deep roots?`, `Om water diep onder die grond te bereik`, `To reach water deep under the ground`, [`Om die boom teen wind vas te hou`, `Om meer blare aan die takke te kry`, `Om meer diere na die boom te lok`], [`To hold the tree firmly against wind`, `To grow more leaves on the branches`, `To attract more animals to the tree`], `In die droë winter is daar nie water naby die oppervlak nie.`, `In the dry winter there is no water near the surface.`),
    Q(3, `Waarom het baie doringbome 'n plat, wye kroon?`, `Why do many acacias have a flat, wide crown?`, `Dit vang sonlig en gee skaduwee`, `It catches sunlight and gives shade`, [`Dit hou meeste reën van die grond af weg`, `Dit lok sneeu in die koue van die winter`, `Dit help om die boom koud te hou`], [`It keeps most of the rain off the soil`, `It attracts snow in the cold of winter`, `It helps to make the tree stay cold`], `In oop land help 'n wye kroon om lig te vang.`, `In open country a wide crown helps catch light.`),
    Q(3, `Hoe oorleef gras 'n brand?`, `How does grass survive a fire?`, `Dit groei weer uit die basis en wortels`, `It grows again from its base and roots`, [`Dit hardloop voor die brand see toe`, `Dit verander binne een dag in 'n boom`, `Dit stoor baie water in sy blare`], [`It runs away to the sea before the fire`, `It changes into a tree within one day`, `It stores plenty of water in its leaves`], `Die wortels bly lewend onder die grond.`, `The roots stay alive under the ground.`),
    Q(3, `Watter paar is roofdier en prooi?`, `Which pair is predator and prey?`, `Leeu en sebra`, `Lion and zebra`, [`Sebra en wildebees`, `Kameelperd en koedoe`, `Olifant en buffel`], [`Zebra and wildebeest`, `Giraffe and kudu`, `Elephant and buffalo`], `Die leeu jag die sebra.`, `The lion hunts the zebra.`),
    Q(3, `Waarom versamel diere in die droë winter by waterposte?`, `Why do animals gather at waterholes in the dry winter?`, `Water is skaars en hulle moet drink`, `Water is scarce and they must drink`, [`Hulle hou van die geraas van ander diere`, `Daar is dan nêrens anders gras nie`, `Die waterposte is warm in die winter`], [`They like the noise of the other animals`, `There is no grass anywhere else then`, `The waterholes are warm in the winter`], `Min plekke het water in die winter.`, `Few places have water in winter.`),
    Q(3, `Watter stelling koppel plantegroei en klimaat?`, `Which statement links vegetation and climate?`, `Savanne groei waar somers nat en winters droog is`, `Savanna grows where summers are wet and winters dry`, [`Savanne groei net waar dit elke dag van die winter sneeu`, `Savanne groei net op plekke waar daar nooit reën val nie`, `Klimaat het geen invloed op wat plante groei nie`], [`Savanna grows only where it snows every day of winter`, `Savanna grows only in places where rain never falls`, `Climate has no influence on what plants grow`], `Plante pas by die reën en temperatuur.`, `Plants fit the rain and temperature.`),
    Q(4, `Watter voedselketting is korrek?`, `Which food chain is correct?`, `Gras → sebra → leeu`, `Grass → zebra → lion`, [`Leeu → sebra → gras`, `Sebra → gras → leeu`, `Gras → leeu → sebra`], [`Lion → zebra → grass`, `Zebra → grass → lion`, `Grass → lion → zebra`], `Pyle wys wie wie eet, van die plant na die roofdier.`, `Arrows show who eats whom, from the plant to the predator.`),
    Q(4, `As al die grasvreters uit 'n gebied verdwyn, wat gebeur waarskynlik met die gras?`, `If all the grazers disappear from an area, what probably happens to the grass?`, `Dit word dik en hoog, so groot brande is makliker`, `It grows thick and tall, so big fires are easier`, [`Dit hou op groei omdat niks dit meer vreet nie`, `Dit verander in sand omdat niemand daarop loop nie`, `Dit verdwyn dadelik wanneer die diere weg is`], [`It stops growing because nothing eats it any more`, `It turns into sand because nobody walks on it`, `It disappears at once when the animals are gone`], `Dit het niemand om dit kort te hou nie.`, `Nobody is there to keep it short.`),
    Q(4, `'n Beheerde brand verbrand die ou gras. Wat is 'n goeie gevolg ná die eerste reën?`, `A controlled fire burns the old grass. What is a good result after the first rain?`, `Vars, groen gras wat die diere lok`, `Fresh, green grass that attracts the animals`, [`Al die bome verdwyn en kom nooit weer terug nie`, `Die reën hou vir 'n hele jaar daarna op val`, `Die rivier wat daarby verbyloop raak heeltemal droog`], [`The trees all disappear and never come back again`, `The rain stops falling for a whole year after`, `The river that flows nearby runs completely dry`], `Vuur maak ruimte vir nuwe groei.`, `Fire makes space for new growth.`),
    Q(4, `Watter aanpassing help 'n plant die beste in 'n lang droogte?`, `Which adaptation helps a plant best in a long drought?`, `Water in die stam stoor`, `Storing water in the trunk`, [`Wye, dun blare hê`, `Vlak wortels hê`, `Baie water verdamp`], [`Having wide, thin leaves`, `Having shallow roots`, `Letting a lot of water evaporate`], `Die kremetart doen dit.`, `The baobab does this.`),
    Q(4, `Waarom is die savanne goed vir wildtoerisme?`, `Why is the savanna good for game tourism?`, `Oop land met min bome laat besoekers wild sien`, `Open land with few trees lets visitors see game`, [`Daar leef nêrens in daardie land enige diere nie`, `Dit is daar so mistig dat dit al die diere wegsteek`, `Net baie klein diere leef in so 'n soort landskap`], [`There are no animals living anywhere in that land`, `It is so foggy there that it hides all the animals`, `Only very small animals live in that sort of landscape`], `Wyd en oop ruimte help om diere te sien.`, `Wide, open space helps to see animals.`),
    Q(5, `Plant A verloor sy blare in die winter. Plant B hou sy wye, dun blare. Die winter het amper geen reën nie. Watter een oorleef waarskynlik beter?`, `Plant A loses its leaves in winter. Plant B keeps its wide, thin leaves. The winter has almost no rain. Which one probably survives better?`, `Plant A, want dit spaar water`, `Plant A, because it saves water`, [`Plant B, want dit vang meer lig`, `Albei ewe goed`, `Nie een nie, die winter is te koud`], [`Plant B, because it catches more light`, `Both equally well`, `Neither, the winter is too cold`], `Blare verloor water deur verdamping.`, `Leaves lose water by evaporation.`),
    Q(5, `In 'n droë jaar droog baie waterposte uit. Wat sal waarskynlik by die oorblywende water gebeur?`, `In a dry year many waterholes dry up. What will probably happen at the remaining water?`, `Diere trek saam en vreet die gras kaal`, `Animals crowd round it and overgraze the grass`, [`Al die diere loop weg tot by die see`, `Die gras rondom die water groei hoër as ooit`, `Die diere hou op om enige water te drink tot dit reën`], [`The animals all leave and walk right down to the sea`, `The grass around the water grows taller than ever`, `The animals stop drinking any water until it rains`], `Baie diere op een plek vreet die gras kaal.`, `Many animals in one place eat the grass bare.`),
    Q(5, `Die savanne lê in die noorde en fynbos in die Wes-Kaap. Watter klimaatverskil verklaar die verskillende plante?`, `The savanna lies in the north and fynbos in the Western Cape. Which climate difference explains the different plants?`, `Savanne: somerreën; fynbos: winterreën, droë somers`, `Savanna: summer rain; fynbos: winter rain, dry summers`, [`Savanne het sneeu in die winter; fynbos het woestynklimaat`, `Savanne het geen reën; fynbos het reën die hele jaar rond`, `Albei het presies dieselfde klimaat in elke maand`], [`Savanna has snow in winter; fynbos has a desert climate`, `Savanna has no rain; fynbos has rain all year round`, `Both have exactly the same climate in every month`], `Verskillende reënpatrone gee verskillende plante.`, `Different rain patterns give different plants.`),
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
export const UNITS_SA31: Unit[] = [rain, climateKinds, savanna, mines];
