// Geography course, units 10–18: water use, Africa (map and physical), weather, mining, latitude and longitude,
// scale and the atlas, trade, raw materials and value.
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

// ───────── drawing helpers (all drawings are 400 × 300) ─────────
const ST = 'stroke="#333" stroke-width="2"';
const f = (n: number) => Math.round(n * 10) / 10;

/** Africa drawn from longitude/latitude: x = 60 + (lon + 18) × 3.9, y = 10 + (37 − lat) × 3.9 */
const ax = (lon: number) => f(60 + (lon + 18) * 3.9);
const ay = (lat: number) => f(10 + (37 - lat) * 3.9);
const poly = (pts: Array<[number, number]>, attrs: string) =>
  `<polygon points="${pts.map(([lo, la]) => `${ax(lo)},${ay(la)}`).join(' ')}" ${attrs} stroke-linejoin="round"/>`;
const line = (pts: Array<[number, number]>, attrs: string) =>
  `<polyline points="${pts.map(([lo, la]) => `${ax(lo)},${ay(la)}`).join(' ')}" fill="none" ${attrs} stroke-linecap="round" stroke-linejoin="round"/>`;

const AFRICA: Array<[number, number]> = [
  [-5.8, 35.8], [10, 37.2], [11, 37], [10.2, 34], [11, 33], [15, 32.3], [19, 30.3], [20, 32.2], [23, 32.7], [30, 31.2], [32.3, 31.3], [32.5, 30], [34, 27], [36, 22],
  [37.3, 18], [39, 15.5], [43, 12.5], [43.2, 11.5], [51.3, 11.8], [49, 6], [46, 2], [42, -1], [39.7, -4], [39.3, -6.8], [40.5, -10.5], [40.6, -15],
  [35, -20.5], [34.8, -19.8], [35.5, -24], [32.6, -26], [31, -29.9], [27.9, -33], [25.6, -34], [20, -34.8], [18.4, -34], [17.9, -31], [16.5, -28.6],
  [14.5, -23], [11.8, -17], [13.2, -8.8], [12.3, -6], [9.5, 0.5], [9.5, 4], [6, 4.3], [0, 5.5], [-4, 5.2], [-7.5, 4.4], [-10.8, 6.3], [-13.2, 8.5], [-14, 10],
  [-16.8, 12.5], [-17.5, 14.7], [-16.5, 19.5], [-17, 21], [-13, 27.5], [-10, 29.5], [-9.6, 30.4], [-7.6, 33.6],
];
const MADAGASCAR: Array<[number, number]> = [[49.3, -12], [50.4, -15.5], [49.5, -17.5], [47.5, -24.5], [45, -25.5], [43.7, -23], [44.4, -20], [44.3, -16.5], [47, -15]];
const SOUTH_AFRICA: Array<[number, number]> = [
  [16.5, -28.6], [20, -28.4], [20, -24.8], [25.5, -25.6], [27, -23.4], [29.3, -22.2], [31.3, -22.4], [32, -25.5], [32.9, -26.85], [31, -29.9],
  [27.9, -33], [25.6, -34], [20, -34.8], [18.4, -34], [17.9, -31],
];
const AFRICA_BASE = (id: string) =>
  `<rect x="0" y="0" width="400" height="300" fill="#e3f2fb"/>` +
  `<clipPath id="${id}"><polygon points="${AFRICA.map(([lo, la]) => `${ax(lo)},${ay(la)}`).join(' ')}"/></clipPath>` +
  poly(AFRICA, `fill="#f6ecc9" ${ST}`) + poly(MADAGASCAR, `fill="#f6ecc9" ${ST}`);

// ───────── diagrams ─────────
const D_WATER_PIPELINE = `
<rect width="400" height="300" fill="#eaf6fd"/>
<path d="M0 215 L112 215 L150 232 L400 232 L400 300 L0 300 Z" fill="#e8d7a8" ${ST}/>
<rect x="10" y="130" width="90" height="85" fill="#9fd3f0" stroke="#333" stroke-width="2"/>
<polygon points="98,105 118,105 124,215 98,215" fill="#b8b8b8" ${ST}/>
<path d="M120 205 L120 245 L168 245" fill="none" stroke="#5b7fa8" stroke-width="6"/>
<rect x="150" y="190" width="80" height="42" fill="#ffe0b2" ${ST}/>
<circle cx="170" cy="190" r="13" fill="#cfeaf7" ${ST}/><circle cx="205" cy="190" r="13" fill="#cfeaf7" ${ST}/>
<path d="M232 245 L262 245 L262 190" fill="none" stroke="#5b7fa8" stroke-width="6"/>
<path d="M228 245 L168 245" fill="none" stroke="#5b7fa8" stroke-width="6"/>
<rect x="238" y="140" width="48" height="40" rx="6" fill="#9fd3f0" ${ST}/>
<path d="M246 180 L240 232 M278 180 L284 232" fill="none" stroke="#333" stroke-width="3"/>
<path d="M262 180 L262 245" fill="none" stroke="#5b7fa8" stroke-width="6"/>
<path d="M262 245 L330 245 L330 222" fill="none" stroke="#5b7fa8" stroke-width="6"/>
<polygon points="300,200 330,176 360,200" fill="#e57373" ${ST}/><rect x="306" y="200" width="48" height="32" fill="#fff3d6" ${ST}/>
<rect x="324" y="212" width="12" height="20" fill="#8d6e63" ${ST}/>
<path d="M356 232 L356 262 L330 262" fill="none" stroke="#8c8c8c" stroke-width="5" stroke-dasharray="6 4"/>
<path d="M330 262 L180 262" fill="none" stroke="#8c8c8c" stroke-width="5" stroke-dasharray="6 4"/>
<rect x="140" y="252" width="44" height="26" rx="4" fill="#c8e6c9" ${ST}/>
<path d="M0 285 Q60 275 120 288 T240 284 T400 288" fill="none" stroke="#4aa3df" stroke-width="7"/>
<path d="M184 270 L215 282" fill="none" stroke="#8c8c8c" stroke-width="4" stroke-dasharray="4 3"/>`;

const D_AFRICA_MAP =
  AFRICA_BASE('af1') +
  line([[-17, 0], [51, 0]], 'stroke="#d84315" stroke-width="2" stroke-dasharray="7 5"') +
  poly(SOUTH_AFRICA, `fill="#a5d6a7" ${ST}`) +
  `<circle cx="${ax(28.2)}" cy="${ay(-29.6)}" r="5" fill="#fff59d" ${ST}/>` +
  poly(MADAGASCAR, `fill="#ffcc80" ${ST}`);

const D_AFRICA_PHYSICAL =
  AFRICA_BASE('af2') +
  `<g clip-path="url(#af2)">` +
  poly([[-18, 30], [-5, 31], [10, 31], [25, 30], [34, 27], [34, 16], [20, 14], [0, 16], [-18, 17]], 'fill="#f4d58d" stroke="none"') +
  poly([[11, -16], [13.5, -17], [16, -27], [17, -29], [14, -26]], 'fill="#e5b96a" stroke="none"') +
  `</g>` +
  poly(AFRICA, `fill="none" ${ST}`) +
  poly(MADAGASCAR, `fill="#f6ecc9" ${ST}`) +
  line([[32, -1], [32, 4], [32.5, 10], [33.5, 15], [31, 19], [31, 24], [32, 28], [31, 31.2]], 'stroke="#3b8fd6" stroke-width="3"') +
  line([[27, -10], [26, -4], [24, 1], [20, 1.5], [17, -1.5], [14, -5], [12.3, -6]], 'stroke="#3b8fd6" stroke-width="3"') +
  line([[23, -13], [26, -17.5], [30, -16], [33, -17], [36.3, -18.8]], 'stroke="#3b8fd6" stroke-width="3"') +
  line([[28.2, -29.5], [24, -29], [20, -28.6], [16.5, -28.6]], 'stroke="#3b8fd6" stroke-width="3"') +
  `<ellipse cx="${ax(33)}" cy="${ay(-1)}" rx="9" ry="8" fill="#6bb6ee" ${ST}/>` +
  `<polygon points="${ax(37.4) - 7},${ay(-3.1) + 6} ${ax(37.4)},${ay(-3.1) - 7} ${ax(37.4) + 7},${ay(-3.1) + 6}" fill="#8d6e63" ${ST}/>`;

const D_WEATHER = `
<rect width="400" height="300" fill="#eaf6fd"/>
<circle cx="52" cy="48" r="20" fill="#ffd54f" ${ST}/>
<path d="M52 14 V6 M52 82 V90 M18 48 H10 M86 48 H94 M28 24 L22 18 M76 24 L82 18 M28 72 L22 78 M76 72 L82 78" stroke="#f9a825" stroke-width="3" stroke-linecap="round"/>
<path d="M170 70 q-24 0 -24 -18 q0 -16 20 -16 q6 -18 28 -14 q18 2 20 18 q22 0 22 16 q0 14 -22 14 Z" fill="#fff" ${ST}/>
<path d="M176 84 l-5 12 M194 84 l-5 12 M212 84 l-5 12" stroke="#4aa3df" stroke-width="3" stroke-linecap="round"/>
<rect x="60" y="120" width="22" height="130" rx="11" fill="#fff" ${ST}/>
<rect x="68" y="150" width="6" height="90" fill="#e53935"/>
<circle cx="71" cy="262" r="17" fill="#e53935" ${ST}/>
<path d="M90 130 h8 M90 150 h8 M90 170 h8 M90 190 h8 M90 210 h8 M90 230 h8" stroke="#333" stroke-width="2"/>
<path d="M150 140 L238 140 L228 250 L160 250 Z" fill="#e8f5fd" ${ST}/>
<path d="M156 215 L232 215 L228 250 L160 250 Z" fill="#6bb6ee"/>
<path d="M150 140 L238 140 L228 250 L160 250 Z" fill="none" ${ST}/>
<path d="M150 140 L194 118 L238 140" fill="#bfe3f7" ${ST}/>
<path d="M170 160 h12 M170 180 h12 M170 200 h12" stroke="#333" stroke-width="2"/>
<rect x="308" y="110" width="8" height="140" fill="#8c8c8c" ${ST}/>
<path d="M312 108 L262 90 L262 126 Z" fill="#e57373" ${ST}/>
<path d="M312 108 L352 100 L352 116 Z" fill="#ffcdd2" ${ST}/>
<path d="M270 252 h84" stroke="#333" stroke-width="3"/>`;

const D_MINE = `
<rect width="400" height="300" fill="#d7ecfa"/>
<rect x="0" y="80" width="400" height="220" fill="#d9c3a0" ${ST}/>
<rect x="0" y="80" width="400" height="14" fill="#8fce7a"/>
<path d="M0 80 L50 80 L66 108 L84 108 L100 136 L116 136 L132 164 L148 164 L148 164 L164 164 L180 136 L196 136 L212 108 L228 108 L244 80 L400 80" fill="#cdb48a" ${ST}/>
<path d="M66 108 H228 M100 136 H196 M132 164 H164" fill="none" stroke="#8d6e63" stroke-width="3"/>
<rect x="296" y="30" width="14" height="50" fill="#9e9e9e" ${ST}/>
<polygon points="288,30 318,30 303,12" fill="#bdbdbd" ${ST}/>
<rect x="318" y="52" width="40" height="28" fill="#ffe0b2" ${ST}/>
<rect x="298" y="80" width="10" height="170" fill="#4d4d4d" stroke="#222" stroke-width="1"/>
<path d="M303 250 L303 262 L240 262 M303 262 L370 262" fill="none" stroke="#333" stroke-width="10"/>
<path d="M303 175 L260 175 M303 175 L350 175" fill="none" stroke="#333" stroke-width="10"/>
<path d="M200 296 Q230 230 270 215 L400 215 L400 240 Q300 240 240 296 Z" fill="#ffd54f" opacity="0.85" ${ST}/>
<polygon points="10,80 26,56 44,80" fill="#a1887f" ${ST}/>
<polygon points="368,80 384,60 400,80" fill="#a1887f" ${ST}/>`;

const D_GLOBE = `
<rect width="400" height="300" fill="#eaf6fd"/>
<circle cx="200" cy="150" r="120" fill="#bfe3f7" ${ST}/>
<path d="M80 150 H320" stroke="#d84315" stroke-width="4"/>
<path d="M104 90 H296 M104 210 H296 M158 33 H242 M158 267 H242" stroke="#555" stroke-width="1.5" fill="none"/>
<path d="M200 30 V270" stroke="#2e7d32" stroke-width="4"/>
<path d="M200 30 A60 120 0 0 1 200 270 M200 30 A104 120 0 0 1 200 270 M200 30 A60 120 0 0 0 200 270 M200 30 A104 120 0 0 0 200 270" stroke="#555" stroke-width="1.5" fill="none"/>
<circle cx="200" cy="30" r="4" fill="#333"/><circle cx="200" cy="270" r="4" fill="#333"/>`;

const D_SCALE = `
<rect width="400" height="300" fill="#fffdf4"/>
<rect x="20" y="20" width="360" height="170" rx="6" fill="#dff1d6" ${ST}/>
<path d="M60 150 Q140 70 230 110 T340 60" fill="none" stroke="#6bb6ee" stroke-width="5"/>
<path d="M105 70 L300 135" fill="none" stroke="#d84315" stroke-width="3" stroke-dasharray="8 6"/>
<circle cx="105" cy="70" r="9" fill="#e57373" ${ST}/><circle cx="300" cy="135" r="9" fill="#64b5f6" ${ST}/>
<rect x="40" y="225" width="80" height="14" fill="#333" ${ST}/><rect x="120" y="225" width="80" height="14" fill="#fff" ${ST}/>
<rect x="200" y="225" width="80" height="14" fill="#333" ${ST}/><rect x="280" y="225" width="80" height="14" fill="#fff" ${ST}/>
<path d="M40 245 V255 M120 245 V255 M200 245 V255 M280 245 V255 M360 245 V255" stroke="#333" stroke-width="2"/>
<rect x="60" y="262" width="260" height="22" fill="#ffe082" ${ST}/>
<path d="M60 262 v10 M80 262 v7 M100 262 v10 M120 262 v7 M140 262 v10 M160 262 v7 M180 262 v10 M200 262 v7 M220 262 v10 M240 262 v7 M260 262 v10 M280 262 v7 M300 262 v10 M320 262 v10" stroke="#333" stroke-width="1.5"/>`;

const D_TRADE = `
<rect width="400" height="300" fill="#d7ecfa"/>
<g transform="translate(110 40) scale(1.6)">
<polygon points="${[[16.5, -28.6], [20, -28.4], [20, -24.8], [25.5, -25.6], [27, -23.4], [29.3, -22.2], [31.3, -22.4], [32, -25.5], [32.9, -26.85], [31, -29.9], [27.9, -33], [25.6, -34], [20, -34.8], [18.4, -34], [17.9, -31]].map(([lo, la]) => `${f((lo - 16) * 6.2 - 0)},${f((-la - 22) * 6.2)}`).join(' ')}" fill="#a5d6a7" stroke="#333" stroke-width="1.3"/>
</g>
<path d="M30 130 H100" stroke="#1e88e5" stroke-width="8"/><polygon points="100,116 126,130 100,144" fill="#1e88e5"/>
<path d="M262 168 H352" stroke="#e65100" stroke-width="8"/><polygon points="352,154 378,168 352,182" fill="#e65100"/>
<rect x="14" y="196" width="52" height="34" fill="#c9a26b" ${ST}/><path d="M14 213 H66 M40 196 V230" stroke="#333" stroke-width="2"/>
<rect x="318" y="86" width="60" height="38" fill="#ffd54f" ${ST}/><path d="M318 105 H378 M348 86 V124" stroke="#333" stroke-width="2"/>
<path d="M20 275 L120 275 L108 296 L36 296 Z" fill="#455a64" ${ST}/><rect x="52" y="256" width="38" height="19" fill="#eceff1" ${ST}/><rect x="60" y="238" width="8" height="18" fill="#e53935" ${ST}/>`;

const D_VALUE = `
<rect width="400" height="300" fill="#fffdf4"/>
<path d="M40 20 V260 H380" fill="none" stroke="#333" stroke-width="3"/>
<rect x="70" y="246" width="60" height="14" fill="#a1887f" ${ST}/>
<rect x="170" y="162" width="60" height="98" fill="#ffb74d" ${ST}/>
<rect x="270" y="50" width="60" height="210" fill="#81c784" ${ST}/>
<path d="M104 230 C120 190 140 160 168 140 M168 140 L152 142 M168 140 L158 152" fill="none" stroke="#d84315" stroke-width="3" stroke-linecap="round"/>
<path d="M204 146 C230 110 250 84 268 70 M268 70 L252 72 M268 70 L260 84" fill="none" stroke="#d84315" stroke-width="3" stroke-linecap="round"/>`;

// ───────── the units ─────────
export const UNITS_GEOGRAPHY2: Unit[] = [
  // ───────────── 10 ─────────────
  {
    id: "geo-water-gebruik",
    title: B("Van dam tot kraan: water kry en skoon hou", "From dam to tap: getting and keeping water clean"),
    blurb: B("Hoe kom water by jou kraan, en waarheen gaan dit daarna?", "How does water get to your tap, and where does it go afterwards?"),
    pic: "potable-water",
    ages: ["6-8", "9-11"],
    caps: [{ grade: 4, term: 4, subject: 'Social Sciences', topic: 'Geography: Water in South Africa (getting water, pollution, waste water)' }],
    pages: [
      {
        title: B("Waar kry mense water?", "Where do people get water?"),
        pic: "droplet",
        text: B(
          "Alle varswater begin as reën. Mense haal water uit riviere en fonteine, uit damme waar rivierwater gestoor word, en uit boorgate. 'n Boorgat is 'n diep gat in die grond waaruit 'n pomp grondwater optrek.\n\nSommige plekke het geen rivier naby nie. Dan bring watertenkwaens water, of mense versamel reënwater in tenks.",
          "All fresh water begins as rain. People take water from rivers and springs, from dams where river water is stored, and from boreholes. A borehole is a deep hole in the ground from which a pump lifts underground water.\n\nSome places have no river nearby. Then water trucks bring water, or people collect rainwater in tanks.",
        ),
      },
      {
        title: B("Die pad van dam na kraan", "The journey from dam to tap"),
        pic: "factory",
        diagram: {
          svg: D_WATER_PIPELINE,
          parts: [
            { id: "dam", x: 108, y: 160, name: B("Dam", "Dam"), info: B("'n Muur keer 'n rivier en berg die water op, ook vir droë tye.", "A wall blocks a river and stores the water, also for dry times.") },
            { id: "works", x: 190, y: 212, name: B("Watersuiweringswerke", "Water purification works"), info: B("Hier word vuil water skoon en veilig om te drink gemaak.", "Here dirty water is made clean and safe to drink.") },
            { id: "reservoir", x: 262, y: 160, name: B("Reservoir (watertoring)", "Reservoir (water tower)"), info: B("'n Groot tenk op 'n hoë plek. Swaartekrag druk die water deur die pype.", "A big tank in a high place. Gravity pushes the water through the pipes.") },
            { id: "tap", x: 330, y: 216, name: B("Huis en kraan", "House and tap"), info: B("Skoon water kom deur pype by die kraan uit.", "Clean water arrives through pipes at the tap.") },
            { id: "waste", x: 162, y: 266, name: B("Rioolwerke", "Waste water works"), info: B("Gebruikte water uit toilette en wasbakke word hier skoongemaak.", "Used water from toilets and sinks is cleaned here.") },
            { id: "river", x: 300, y: 284, name: B("Rivier", "River"), info: B("Skoongemaakte water vloei terug in die rivier.", "The cleaned water flows back into the river.") },
          ],
        },
        text: B(
          "Water uit 'n dam gaan eers na 'n watersuiweringswerke. Daar word dit skoongemaak. Dan word dit in 'n reservoir gestoor, gewoonlik op 'n heuwel of in 'n watertoring. Omdat die reservoir hoog is, druk swaartekrag die water deur pype na huise, skole en fabrieke.\n\nDie reservoir hou ook 'n voorraad: as 'n pyp breek of almal terselfdertyd water gebruik, is daar steeds water.",
          "Water from a dam first goes to a water purification works, where it is cleaned. Then it is stored in a reservoir, usually on a hill or in a water tower. Because the reservoir is high, gravity pushes the water through pipes to homes, schools and factories.\n\nThe reservoir also keeps a supply: if a pipe breaks or everyone uses water at the same time, there is still water.",
        ),
      },
      {
        title: B("Hoe word water skoongemaak?", "How is water made clean?"),
        pic: "bubbles",
        text: B(
          "Suiwering gaan in stappe. Eers word groot rommel soos takke uitgesif. Dan word stowwe bygevoeg wat die fyn modder laat klont, sodat dit na die bodem sak. Die helder water gaan deur 'n filter van sand en gruis wat nog klein stukkies vashou. Laastens word chloor bygevoeg om kieme dood te maak.\n\nSo word water veilig om te drink, al lyk die dam se water bruin.",
          "Purification happens in steps. First big rubbish such as twigs is screened out. Then chemicals are added that make the fine mud clump together and sink to the bottom. The clear water passes through a filter of sand and gravel that traps tiny pieces. Last, chlorine is added to kill germs.\n\nThat is how water becomes safe to drink, even if the dam water looks brown.",
        ),
        fun: B("Tydens die droogte in Kaapstad in 2018 was inwoners se limiet 50 liter water per persoon per dag. Dis ongeveer vyf emmers.", "During the 2018 drought in Cape Town, residents were limited to 50 litres of water per person per day. That is about five buckets."),
      },
      {
        title: B("Besoedeling en rioolwater", "Pollution and waste water"),
        pic: "toilet",
        text: B(
          "Besoedeling is wanneer iets skadeliks in water, lug of grond kom. Rivierwater word besoedel deur rommel en skoonmaakmiddels uit huise, chemikalieë uit fabrieke, kunsmis en gif van plase, en afval van myne.\n\nGebruikte water uit toilette, baddens en wasbakke gaan deur rioolpype na rioolwerke. Daar word dit skoongemaak voordat dit terug in 'n rivier vloei. Almal stroomaf gebruik weer dieselfde water. Dis die watergebruiksiklus: neem, gebruik, skoonmaak, gee terug.",
          "Pollution is when something harmful gets into water, air or soil. River water is polluted by litter and cleaning products from homes, chemicals from factories, fertiliser and poison from farms, and waste from mines.\n\nUsed water from toilets, baths and sinks goes through sewer pipes to a waste water works. There it is cleaned before it flows back into a river. People downstream use the same water again. This is the water-use cycle: take, use, clean, return.",
        ),
      },
      {
        title: B("Spaar water by die huis", "Saving water at home"),
        pic: "bucket",
        text: B(
          "Skoon water kos geld en moeite om te maak, en in Suid-Afrika is reën min. Jy kan help: draai die kraan toe terwyl jy tande borsel, herstel druppende krane, neem kort stortbaddens, gebruik reënwater uit 'n tenk vir die tuin en gebruik 'n emmer eerder as 'n pyp om die kar te was.\n\n'n Kraan wat drup, mors dag en nag water wat reeds skoongemaak is.",
          "Clean water costs money and effort to make, and in South Africa rain is scarce. You can help: close the tap while brushing your teeth, fix dripping taps, take short showers, use rainwater from a tank for the garden and use a bucket instead of a hosepipe to wash the car.\n\nA dripping tap wastes water, day and night, that has already been cleaned.",
        ),
      },
    ],
    asks: [
      Q(1, "Water uit 'n boorgat kom uit ...", "Water from a borehole comes from ...", "die grond (grondwater)", "the ground (groundwater)", ["die see naby die kus", "'n wolk wat verbyry", "'n watertoring in die dorp"], ["the sea near the coast", "a cloud passing overhead", "a water tower in town"], "'n Boorgat is 'n diep gat waaruit 'n pomp water uit die grond optrek.", "A borehole is a deep hole from which a pump lifts water out of the ground.", "droplet"),
      Q(1, "Waar word vuil water gemaak om te drink?", "Where is dirty water made fit to drink?", "By 'n suiweringswerke", "At a purification works", ["By 'n reservoir op 'n heuwel", "By 'n boorgat in die veld", "By 'n damwal in die berge"], ["At a reservoir on a hill", "At a borehole in the veld", "At a dam wall in the mountains"], "Suiwering maak water skoon en veilig; die reservoir stoor dit net.", "Purification cleans the water and makes it safe; the reservoir only stores it.", "factory"),
      Q(1, "Wat word bygevoeg om kieme in die water dood te maak?", "What is added to kill germs in the water?", "Chloor", "Chlorine", ["Tafelsout", "Fine sand", "Wasseep"], ["Table salt", "Fine sand", "Washing soap"], "Chloor is die laaste stap in suiwering en maak kieme dood.", "Chlorine is the last step in purification and kills germs.", "bubbles"),
      Q(1, "Hoekom word 'n reservoir op 'n hoë plek gebou?", "Why is a reservoir built in a high place?", "Swaartekrag druk water deur die pype", "Gravity pushes water through the pipes", ["Hoë plekke kry meer reën om dit te vul", "Die water bly daar koeler en word skoon", "Dit is makliker om dit van ver af te sien"], ["High places get more rain to fill it", "The water stays cooler there and becomes clean", "It is easier to see it from far away"], "Water vloei afdraand, so 'n hoë reservoir gee druk in die pype.", "Water flows downhill, so a high reservoir gives pressure in the pipes."),
      Q(2, "Watter lys wys die regte volgorde van dam tot kraan?", "Which list shows the right order from dam to tap?", "dam, suiweringswerke, reservoir, kraan", "dam, purification works, reservoir, tap", ["dam, reservoir, suiweringswerke, kraan", "suiweringswerke, dam, kraan, reservoir", "reservoir, dam, kraan, suiweringswerke"], ["dam, reservoir, purification works, tap", "purification works, dam, tap, reservoir", "reservoir, dam, tap, purification works"], "Die water word eers skoongemaak en dan gestoor en versprei.", "The water is first cleaned, then stored and distributed."),
      Q(2, "Hoekom moet damwater gesuiwer word voor ons dit drink?", "Why must dam water be purified before we drink it?", "Dit kan vuilgoed en kieme bevat", "It may contain dirt and germs", ["Dit is veels te koud om veilig te drink", "Dit het te veel sout soos seewater", "Dit het geen smaak nie, so niemand drink dit nie"], ["It is far too cold to drink safely", "It has too much salt, like seawater", "It has no taste, so nobody drinks it"], "Dam- en rivierwater kan modder, kieme en ander stowwe bevat.", "Dam and river water can hold mud, germs and other things."),
      Q(2, "Reën was kunsmis van 'n plaas in 'n rivier in. Dit is besoedeling deur ...", "Rain washes fertiliser from a farm into a river. This is pollution from ...", "landbou", "farming", ["'n fabriek", "'n myn", "'n reservoir"], ["a factory", "a mine", "a reservoir"], "Kunsmis en gif van plase is een bron van waterbesoedeling.", "Fertiliser and poison from farms are one source of water pollution."),
      Q(2, "Waarheen gaan die water uit 'n toilet en wasbak?", "Where does water from a toilet and a sink go?", "Deur rioolpype na rioolwerke", "Through sewers to a waste water works", ["Reguit terug in die naaste dam", "Na die drinkwaterreservoir", "Reguit na die see sonder om skoongemaak te word"], ["Straight back into the nearest dam", "To the drinking-water reservoir", "Straight into the sea without being cleaned"], "Rioolwerke maak gebruikte water skoon voor dit na 'n rivier terugvloei.", "Waste water works clean used water before it flows back to a river.", "toilet"),
      Q(2, "Watter aksie spaar water?", "Which action saves water?", "Die kraan toedraai terwyl jy tande borsel", "Closing the tap while brushing your teeth", ["Die kraan laat loop terwyl jy tande borsel", "Die sypaadjie met 'n pyp natspuit", "'n Druppende kraan nie regmaak nie"], ["Letting the tap run while you brush your teeth", "Spraying the pavement with a hosepipe", "Not fixing a dripping tap"], "Elke liter wat jy nie mors nie hoef nie gesuiwer te word nie.", "Every litre you do not waste does not need to be purified.", "bucket"),
      Q(3, "Wat is die werk van die sand-en-gruis-filter by die suiweringswerke?", "What is the job of the sand-and-gravel filter at the purification works?", "Om klein stukkies vuil vas te hou", "To trap tiny pieces of dirt in the water", ["Om chloor aan die einde by die water te voeg", "Om die water oornag vir die dorp te stoor", "Om die water koud te maak voordat dit uitgestuur word"], ["To add chlorine to the water at the end", "To store the water for the town overnight", "To make the water cold before it is sent out"], "Die filter is een stap van suiwering: dit sif klein stukkies uit.", "The filter is one step of purification: it strains out small pieces."),
      Q(3, "Na die stof wat die modder laat klont en na die bodem laat sak het, wat is die volgende stap?", "After the chemicals have made the mud clump and sink, what is the next step?", "Die helder water word deur 'n filter gestuur", "The clear water is sent through a filter", ["Die water word dadelik ongefiltreer gedrink", "Die water word weer met vars modder vuil gemaak", "Die water word in die rivier teruggegooi"], ["The water is drunk straight away, unfiltered", "The water is made dirty again with fresh mud", "The water is poured back into the river"], "Volgorde: sif, klont en sak, filter, chloor.", "Order: screen, clump and sink, filter, chlorine."),
      Q(3, "Hoekom kan 'n boorgat in 'n droë gebied tog opdroog?", "Why can a borehole in a dry area run dry?", "Water word vinniger uitgepomp as wat reën aanvul", "Water is pumped out faster than rain adds it", ["Grondwater is soutwater wat vinnig opgebruik raak", "Die pomp maak die water vuil en dit verdwyn", "Boorgate werk net in die winter, wanneer dit reën"], ["Groundwater is salt water that gets used up quickly", "The pump makes the water dirty and it disappears", "Boreholes only work in winter, when there is rain"], "Grondwater kom van reën wat in die grond insypel; as dit vinniger gebruik word as wat dit aanvul, raak dit min.", "Groundwater comes from rain that soaks in; if it is used faster than it is refilled, it runs low."),
      Q(3, "'n Dorp se pyp van die dam breek en die dorp gebruik 200 000 liter per dag. Die reservoir hou 600 000 liter. Hoe lank hou die water as almal dieselfde bly gebruik?", "A town's pipe from the dam breaks and the town uses 200 000 litres a day. The reservoir holds 600 000 litres. How long does the water last if everyone keeps using the same amount?", "3 dae", "3 days", ["2 dae", "6 dae", "12 dae"], ["2 days", "6 days", "12 days"], "600 000 ÷ 200 000 = 3.", "600 000 ÷ 200 000 = 3.", "water-wave"),
      Q(3, "Hoekom moet ons 'n druppende kraan regmaak, al is dit 'n klein druppeltjie?", "Why should we fix a dripping tap, even if the drip is small?", "Gesuiwerde water mors dag en nag", "Cleaned water is wasted day and night", ["Druppels maak die kraan te warm om aan te raak", "Water verdwyn vir altyd uit die kraan", "Dit maak die hele reservoir in die nag leeg"], ["Drips make the tap too hot to touch", "Water vanishes from the tap for ever", "It empties the whole reservoir overnight"], "Klein druppels loop die hele dag en nag op; die water het suiweringskoste gehad.", "Small drips add up all day and night, and the water cost effort to clean."),
      Q(3, "Wat is besoedeling?", "What is pollution?", "Skadelike dinge in water, lug of grond", "Harmful things in water, air or soil", ["Wanneer water in die lug verdamp", "Wanneer reën al maande lank uitbly", "Wanneer water tot skoon gefiltreer word"], ["When water evaporates into the air", "When rain stays away for too long", "When water is filtered until it is clean"], "Besoedeling is skadelike stowwe wat nie in die natuur hoort nie of te veel is.", "Pollution is harmful stuff that does not belong in nature or is too much."),
      Q(4, "'n Dorp stroomaf haal sy drinkwater uit dieselfde rivier as 'n dorp stroomop. Hoekom maak dit saak dat die stroomop-dorp sy rioolwater skoonmaak?", "A town downstream takes its drinking water from the same river as a town upstream. Why does it matter that the upstream town cleans its waste water?", "Die stroomaf-water kom uit daardie rivier", "Downstream water comes from that river", ["Die rivier vloei terug berg-op na die eerste dorp", "Skoon water maak die rivier vinniger vloei", "Stroomaf-dorpe gebruik net reënwater"], ["The river flows back uphill to the first town", "Clean water makes the river flow faster", "Downstream towns only use rainwater"], "Wat een dorp in die rivier gooi, kom by die dorp stroomaf aan.", "What one town puts into the river reaches the town downstream."),
      Q(4, "Tydens die droogte was die limiet 50 liter per persoon per dag. Hoeveel liter mag 'n gesin van vier in 'n week gebruik?", "During the drought the limit was 50 litres per person per day. How many litres may a family of four use in a week?", "1 400 liter", "1 400 litres", ["350 liter", "700 liter", "2 800 liter"], ["350 litres", "700 litres", "2 800 litres"], "4 × 50 = 200 liter per dag; 200 × 7 = 1 400.", "4 × 50 = 200 litres a day; 200 × 7 = 1 400."),
      Q(4, "'n Boorgat is naby 'n vullisstortingsterrein gegrawe. Watter risiko is daar?", "A borehole is dug close to a rubbish dump. What is the risk?", "Skadelike stowwe kan in die grondwater sypel", "Harmful substances can seep into the groundwater", ["Die boorgat sal veels te veel water gee", "Die vullis sal die water in die winter koud maak", "Daar is geen risiko nie, want grond filter alles"], ["The borehole will give far too much water", "The rubbish will make the water cold in winter", "There is no risk, because soil filters everything"], "Besoedeling kan deur grond na die water onder die grond beweeg.", "Pollution can travel through soil to the water underground."),
      Q(4, "Hoe help 'n reënwatertenk om die druk op damme te verminder?", "How does a rainwater tank reduce the pressure on dams?", "Die tuin gebruik dakwater, nie damwater nie", "The garden uses roof water, not dam water", ["Dit maak reën meer gereeld op die dak val", "Dit suiwer die dam se water voor gebruik", "Dit laat die dam vinniger as reën volloop"], ["It makes rain fall more often on the roof", "It purifies the dam's water before use", "It makes the dam fill up faster than rain"], "Reënwater vir tuin en toilet beteken minder water uit die dam.", "Rainwater for the garden and toilets means less water from the dam."),
      Q(4, "'n Fabriek gooi onbehandelde afval in 'n rivier. Watter maatreël beskerm mense stroomaf die beste?", "A factory pours untreated waste into a river. Which measure protects people downstream best?", "Die fabriek moet sy afvalwater eers skoonmaak", "The factory must clean its waste water first", ["Mense stroomaf moet meer chloor drink", "Die rivier moet baie vinniger laat vloei word", "Die fabriek moet net in die nag sy afval stort"], ["People downstream should drink more chlorine", "The river should be made to flow much faster", "The factory should only dump its waste at night"], "Die beste oplossing is om besoedeling by die bron te keer.", "The best solution is to stop pollution at its source."),
      Q(4, "Hoekom is 'n reservoir minder nuttig as 'n dorp op 'n heuwel hoër as die reservoir is?", "Why is a reservoir less useful if a town lies on a hill higher than the reservoir?", "Water vloei nie op eie krag opdraand nie", "Water does not flow uphill by itself", ["Heuwels maak die water onderweg vuil", "Reservoirs werk net as hulle naby die see is", "Water kan nooit in pype op heuwels kom nie"], ["Hills make the water dirty on the way", "Reservoirs only work close to the sea", "Water can never get into pipes on hills"], "Swaartekrag druk water afdraand; vir hoër plekke gebruik mense pompe.", "Gravity pushes water downhill; for higher places people use pumps."),
      Q(5, "'n Kraan drup en vul elke 2 uur 'n emmer van 10 liter. Hoeveel liter mors dit in 'n dag (24 uur)?", "A tap drips and fills a 10-litre bucket every 2 hours. How many litres does it waste in a day (24 hours)?", "120 liter", "120 litres", ["20 liter", "48 liter", "240 liter"], ["20 litres", "48 litres", "240 litres"], "24 ÷ 2 = 12 emmers; 12 × 10 = 120 liter.", "24 ÷ 2 = 12 buckets; 12 × 10 = 120 litres."),
      Q(5, "'n Gesin van 4 het 600 liter per dag gebruik. Die limiet is 50 liter per persoon per dag. Hoeveel liter per dag moet hulle minder gebruik?", "A family of 4 used 600 litres a day. The limit is 50 litres per person per day. How many litres a day must they use less?", "400 liter", "400 litres", ["200 liter", "550 liter", "600 liter"], ["200 litres", "550 litres", "600 litres"], "Limiet = 4 × 50 = 200 liter. 600 − 200 = 400 liter minder.", "Limit = 4 × 50 = 200 litres. 600 − 200 = 400 litres less."),
      Q(5, "Watter stelling beskryf die watergebruiksiklus die beste?", "Which statement describes the water-use cycle best?", "Water word geneem, gebruik, skoongemaak, teruggegee en stroomaf hergebruik", "Water is taken, used, cleaned, returned and reused downstream", ["Water word een keer gebruik en verdwyn dan vir altyd uit die kringloop", "Water vloei reguit van die kraan terug na die dam sonder skoonmaak", "Gebruikte water gaan direk na die reservoir om weer gedrink te word"], ["Water is used once and then disappears for ever from the cycle", "Water flows from the tap straight back to the dam without cleaning", "Used water goes straight to the reservoir to be drunk again"], "Die water kom terug in die rivier en word dikwels weer geneem en gebruik; dit hou net as dit skoon teruggaan.", "The water returns to the river and is often taken and used again; this only works if it goes back clean."),
    ],
  },
  // ───────────── 11 ─────────────
  {
    id: "geo-afrika-kaart",
    title: B("Afrika: lande, stede en hoofstede", "Africa: countries, cities and capitals"),
    blurb: B("Ons kontinent het 54 lande. Kan jy hulle lees soos 'n kaart?", "Our continent has 54 countries. Can you read them like a map?"),
    pic: "globe-showing-europe-africa",
    ages: ["9-11"],
    caps: [{ grade: 5, term: 1, subject: 'Social Sciences', topic: 'Geography: Map skills, focus Africa (countries, cities, capitals)' }],
    pages: [
      {
        title: B("Afrika op die wêreldkaart", "Africa on the world map"),
        pic: "globe-showing-europe-africa",
        diagram: {
          svg: D_AFRICA_MAP,
          parts: [
            { id: "cairo", x: ax(31.2), y: ay(30), name: B("Kaïro, Egipte", "Cairo, Egypt"), info: B("Hoofstad van Egipte aan die Nyl, in Noord-Afrika.", "Capital of Egypt on the Nile, in North Africa.") },
            { id: "lagos", x: ax(3.4), y: ay(6.5), name: B("Lagos, Nigerië", "Lagos, Nigeria"), info: B("Nigerië se grootste stad, in Wes-Afrika. Die hoofstad is Abuja.", "Nigeria's biggest city, in West Africa. The capital is Abuja.") },
            { id: "nairobi", x: ax(36.8), y: ay(-1.3), name: B("Nairobi, Kenia", "Nairobi, Kenya"), info: B("Hoofstad van Kenia, in Oos-Afrika, amper op die ewenaar.", "Capital of Kenya, in East Africa, almost on the Equator.") },
            { id: "equator", x: ax(-12), y: ay(0), name: B("Ewenaar", "Equator"), info: B("Die lyn om die aarde op 0°. Dit sny dwarsdeur die middel van Afrika.", "The line around the Earth at 0°. It cuts across the middle of Africa.") },
            { id: "sa", x: ax(24), y: ay(-30), name: B("Suid-Afrika", "South Africa"), info: B("Aan die suidpunt van Afrika. Binne-in lê Lesotho, 'n land omring deur Suid-Afrika.", "At the southern tip of Africa. Inside it lies Lesotho, a country surrounded by South Africa.") },
            { id: "mada", x: ax(46.5), y: ay(-19), name: B("Madagaskar", "Madagascar"), info: B("'n Groot eiland-land in die Indiese Oseaan, oos van Mosambiek.", "A large island country in the Indian Ocean, east of Mozambique.") },
          ],
        },
        text: B(
          "Afrika is die tweede grootste kontinent. Die Atlantiese Oseaan lê aan sy weste, die Indiese Oseaan aan sy ooste, die Middellandse See aan die noorde en die Rooi See in die noordooste. Die ewenaar loop dwarsdeur die middel van Afrika. Suid-Afrika lê heel onder, aan die suidpunt.\n\nAfrika het 54 lande. 'n Eiland soos Madagaskar kan 'n eie land wees; Zanzibar is weer deel van Tanzanië.",
          "Africa is the second biggest continent. The Atlantic Ocean lies on its west, the Indian Ocean on its east, the Mediterranean Sea in the north and the Red Sea in the northeast. The Equator runs across the middle of Africa. South Africa lies at the very bottom, at the southern tip.\n\nAfrica has 54 countries. An island like Madagascar can be a country of its own; Zanzibar is part of Tanzania.",
        ),
      },
      {
        title: B("Lande, grense en hoofstede", "Countries, borders and capitals"),
        pic: "world-map",
        text: B(
          "'n Land het grense, lyne op die kaart wat dit van sy bure skei. Soms is 'n grens 'n rivier, soos die Limpopo tussen Suid-Afrika en Zimbabwe.\n\nElke land het 'n hoofstad, die stad waar die regering sit. Suid-Afrika het drie: Pretoria (uitvoerende hoofstad), Kaapstad (wetgewende) en Bloemfontein (regterlike). 'n Hoofstad is nie altyd die grootste stad nie: Nigerië se hoofstad is Abuja, maar Lagos is groter.",
          "A country has borders, lines on the map that separate it from its neighbours. Sometimes a border is a river, like the Limpopo between South Africa and Zimbabwe.\n\nEvery country has a capital, the city where the government sits. South Africa has three: Pretoria (executive), Cape Town (legislative) and Bloemfontein (judicial). A capital is not always the biggest city: Nigeria's capital is Abuja, but Lagos is bigger.",
        ),
      },
      {
        title: B("Suid-Afrika se bure", "South Africa's neighbours"),
        pic: "compass",
        text: B(
          "Suid-Afrika grens aan ses lande: Namibië (hoofstad Windhoek) in die noordweste, Botswana (Gaborone) en Zimbabwe (Harare) in die noorde, Mosambiek (Maputo) en Eswatini (Mbabane) in die noordooste. Lesotho (Maseru) lê heeltemal binne Suid-Afrika.\n\nMosambiek en Namibië het 'n kuslyn. Botswana, Zimbabwe, Eswatini en Lesotho het nie: hulle is land-ingeslote lande, sonder toegang tot die see.",
          "South Africa shares borders with six countries: Namibia (capital Windhoek) in the northwest, Botswana (Gaborone) and Zimbabwe (Harare) in the north, Mozambique (Maputo) and Eswatini (Mbabane) in the northeast. Lesotho (Maseru) lies completely inside South Africa.\n\nMozambique and Namibia have a coastline. Botswana, Zimbabwe, Eswatini and Lesotho do not: they are landlocked countries, with no access to the sea.",
        ),
        fun: B("Eswatini was tot 2018 amptelik bekend as Swaziland. Lesotho is een van baie min lande ter wêreld wat heeltemal binne 'n ander land lê.", "Eswatini was officially called Swaziland until 2018. Lesotho is one of very few countries in the world that lie completely inside another country."),
      },
      {
        title: B("Noord, suid, oos, wes", "North, south, east, west"),
        pic: "compass",
        text: B(
          "Ons beskryf waar 'n land lê met die kompaspunte. Egipte en Libië lê in Noord-Afrika, Nigerië en Ghana in Wes-Afrika, Kenia en Tanzanië in Oos-Afrika, en Suid-Afrika, Namibië en Botswana in Suider-Afrika. Kenia, Uganda en Gabon word deur die ewenaar gesny.\n\nGroot stede: Kaïro (Egipte), Lagos (Nigerië), Nairobi (Kenia) en Johannesburg (Suid-Afrika). Om die kaart te lees, kyk altyd eers na die kaartsleutel, en onthou: noord is gewoonlik bo.",
          "We describe where a country lies with compass directions. Egypt and Libya lie in North Africa, Nigeria and Ghana in West Africa, Kenya and Tanzania in East Africa, and South Africa, Namibia and Botswana in Southern Africa. Kenya, Uganda and Gabon are cut by the Equator.\n\nBig cities: Cairo (Egypt), Lagos (Nigeria), Nairobi (Kenya) and Johannesburg (South Africa). To read the map, always look at the key first, and remember: north is usually at the top.",
        ),
      },
    ],
    asks: [
      Q(1, "Watter oseaan lê aan Afrika se ooskus?", "Which ocean lies along Africa's east coast?", "Die Indiese Oseaan", "The Indian Ocean", ["Die Atlantiese Oseaan", "Die Stille Oseaan", "Die Noordelike Ysoseaan"], ["The Atlantic Ocean", "The Pacific Ocean", "The Arctic Ocean"], "Die Indiese Oseaan lê oos van Afrika; die Atlantiese Oseaan weswaarts.", "The Indian Ocean lies east of Africa; the Atlantic lies on the west.", "world-map"),
      Q(1, "Wat is die hoofstad van Namibië?", "What is the capital of Namibia?", "Windhoek", "Windhoek", ["Maputo", "Harare", "Gaborone"], ["Maputo", "Harare", "Gaborone"], "Maputo is Mosambiek se hoofstad, Harare Zimbabwe s'n en Gaborone Botswana s'n.", "Maputo is Mozambique's capital, Harare Zimbabwe's and Gaborone Botswana's."),
      Q(1, "Hoeveel hoofstede het Suid-Afrika?", "How many capital cities does South Africa have?", "Drie, in drie stede", "Three, in three cities", ["Een, naamlik net Pretoria", "Twee, Pretoria en Kaapstad", "Nege, een in elke provinsie"], ["One, which is Pretoria only", "Two, Pretoria and Cape Town", "Nine, one in each province"], "Pretoria, Kaapstad en Bloemfontein.", "Pretoria, Cape Town and Bloemfontein."),
      Q(1, "'n Land sonder kuslyn waar jy nie aan die see kan kom nie, is ...", "A country with no coastline, with no access to the sea, is called ...", "land-ingeslote", "landlocked", ["'n skiereiland", "'n eiland", "'n kontinent"], ["a peninsula", "an island", "a continent"], "Land-ingeslote beteken omring deur ander lande.", "Landlocked means surrounded by other countries."),
      Q(2, "Watter land lê heeltemal binne Suid-Afrika?", "Which country lies completely inside South Africa?", "Lesotho", "Lesotho", ["Eswatini", "Botswana", "Namibië"], ["Eswatini", "Botswana", "Namibia"], "Eswatini het ook 'n grens met Mosambiek; net Lesotho word heeltemal omring.", "Eswatini also borders Mozambique; only Lesotho is completely surrounded."),
      Q(2, "Watter van hierdie lande is land-ingeslote?", "Which of these countries is landlocked?", "Zimbabwe", "Zimbabwe", ["Mosambiek", "Namibië", "Kenia"], ["Mozambique", "Namibia", "Kenya"], "Zimbabwe het geen kus nie; die ander drie het almal 'n kuslyn.", "Zimbabwe has no coast; the other three all have a coastline.", "compass"),
      Q(2, "Watter stad is die hoofstad van Egipte?", "Which city is the capital of Egypt?", "Kaïro", "Cairo", ["Lagos", "Nairobi", "Pretoria"], ["Lagos", "Nairobi", "Pretoria"], "Kaïro lê aan die Nyl in Noord-Afrika.", "Cairo lies on the Nile in North Africa."),
      Q(2, "Madagaskar is ...", "Madagascar is ...", "'n eilandstaat in die Indiese Oseaan", "an island country in the Indian Ocean", ["'n provinsie van Mosambiek, langs sy kus", "'n skiereiland van Tanzanië, naby Zanzibar", "'n eiland in die Atlantiese Oseaan, by Angola"], ["a province of Mozambique, off its coast", "a peninsula of Tanzania, near Zanzibar", "an island in the Atlantic, off Angola"], "Madagaskar is los van die vasteland en het sy eie regering.", "Madagascar is separate from the mainland and has its own government.", "world-map"),
      Q(2, "Zanzibar is deel van watter land?", "Zanzibar is part of which country?", "Tanzanië", "Tanzania", ["Kenia", "Mosambiek", "Madagaskar"], ["Kenya", "Mozambique", "Madagascar"], "Zanzibar is 'n eiland voor Tanzanië se kus.", "Zanzibar is an island off the coast of Tanzania."),
      Q(2, "Wat is 'n hoofstad?", "What is a capital city?", "Die stad waar die regering sit", "The city where the government sits", ["Die grootste stad in die hele land", "Die stad wat die naaste aan die see lê", "Die oudste stad in die hele land"], ["The biggest city in the whole country", "The city that lies nearest to the sea", "The oldest city in the whole country"], "'n Hoofstad is nie noodwendig die grootste stad nie; dink aan Abuja en Lagos.", "A capital is not necessarily the biggest city; think of Abuja and Lagos."),
      Q(3, "Nigerië se grootste stad is Lagos. Wat is sy hoofstad?", "Nigeria's biggest city is Lagos. What is its capital?", "Abuja", "Abuja", ["Lagos", "Nairobi", "Accra"], ["Lagos", "Nairobi", "Accra"], "Abuja is die hoofstad; Lagos is die grootste stad.", "Abuja is the capital; Lagos is the biggest city."),
      Q(3, "Watter reeks bevat net Suid-Afrika se bure?", "Which list contains only neighbours of South Africa?", "Namibië, Botswana, Zimbabwe, Lesotho", "Namibia, Botswana, Zimbabwe, Lesotho", ["Namibië, Zambië, Tanzanië, Mosambiek", "Angola, Botswana, Zimbabwe, Madagaskar", "Kenia, Botswana, Namibië, Mosambiek"], ["Namibia, Zambia, Tanzania, Mozambique", "Angola, Botswana, Zimbabwe, Madagascar", "Kenya, Botswana, Namibia, Mozambique"], "Die ses bure is Namibië, Botswana, Zimbabwe, Mosambiek, Eswatini en Lesotho.", "The six neighbours are Namibia, Botswana, Zimbabwe, Mozambique, Eswatini and Lesotho."),
      Q(3, "Watter rivier vorm 'n deel van die grens tussen Suid-Afrika en Zimbabwe?", "Which river forms part of the border between South Africa and Zimbabwe?", "Die Limpopo", "The Limpopo", ["Die Nyl", "Die Kongo", "Die Sambesi"], ["The Nile", "The Congo", "The Zambezi"], "Die Limpopo vorm ook die grens met Botswana; die Sambesi lê noordwaarts in Zimbabwe self.", "The Limpopo also forms the border with Botswana; the Zambezi lies further north inside Zimbabwe."),
      Q(3, "In watter deel van Afrika lê Kenia?", "In which part of Africa does Kenya lie?", "Oos-Afrika", "East Africa", ["Wes-Afrika", "Noord-Afrika", "Suider-Afrika"], ["West Africa", "North Africa", "Southern Africa"], "Kenia se kus is aan die Indiese Oseaan; dis in die ooste.", "Kenya's coast is on the Indian Ocean; it lies in the east."),
      Q(3, "Op 'n kaart van Afrika lê Kaïro bo-aan en Kaapstad onder-aan. In watter rigting reis jy van Kaapstad na Kaïro?", "On a map of Africa Cairo is at the top and Cape Town at the bottom. In which direction do you travel from Cape Town to Cairo?", "Noord, na bo", "North, up the map", ["Suid, na onder", "Oos, na regs", "Wes, na links"], ["South, down the map", "East, to the right", "West, to the left"], "Noord is gewoonlik bo-aan die kaart.", "North is usually at the top of the map."),
      Q(3, "Watter land word deur die ewenaar gesny?", "Which country is cut by the Equator?", "Kenia", "Kenya", ["Namibië", "Egipte", "Suid-Afrika"], ["Namibia", "Egypt", "South Africa"], "Die ewenaar sny deur Kenia, Uganda, Gabon en ander; die ander drie is ver daarvandaan.", "The Equator cuts through Kenya, Uganda, Gabon and others; the other three are far from it."),
      Q(3, "Eswatini se vorige naam was ...", "Eswatini's former name was ...", "Swaziland", "Swaziland", ["Lesotho", "Basoetoland", "Rhodesië"], ["Lesotho", "Basutoland", "Rhodesia"], "Die naam het in 2018 amptelik na Eswatini verander.", "The name officially changed to Eswatini in 2018."),
      Q(4, "Botswana lê tussen Namibië en Zimbabwe, en het geen kus nie. Wat volg?", "Botswana lies between Namibia and Zimbabwe, with no coast. What follows?", "Sy goedere gaan deur ander lande se hawens", "Its goods leave via other countries' ports", ["Botswana kan met geen ander land handel dryf nie", "Botswana het met geen land 'n grens nie", "Botswana is 'n eiland wat deur water omring is"], ["Botswana cannot trade with any other country", "Botswana has no borders with any country", "Botswana is an island surrounded by water"], "Land-ingeslote lande gebruik dikwels hawens in bure.", "Landlocked countries often use ports in their neighbours."),
      Q(4, "Watter stelling oor Suid-Afrika se ligging is reg?", "Which statement about South Africa's position is correct?", "Dit lê aan Afrika se suidpunt, by twee oseane", "It lies on Africa's southern tip, by two oceans", ["Dit lê op die ewenaar in die middel van Afrika", "Dit lê in Noord-Afrika, langs die Middellandse See", "Dit het alleen 'n kus aan die Atlantiese Oseaan, in die weste"], ["It lies on the Equator in the middle of Africa", "It lies in North Africa, next to the Mediterranean", "It has a coast only on the Atlantic Ocean, in the west"], "Die Wes-Kus is Atlanties, die Oos- en Suidkus Indies.", "The west coast is Atlantic, the south and east coasts Indian."),
      Q(4, "Watter van hierdie hoofstede lê in 'n land-ingeslote land?", "Which of these capital cities lies in a landlocked country?", "Maseru", "Maseru", ["Maputo", "Windhoek", "Nairobi"], ["Maputo", "Windhoek", "Nairobi"], "Lesotho (Maseru) het geen kus nie; Mosambiek, Namibië en Kenia het almal 'n kuslyn.", "Lesotho (Maseru) has no coast; Mozambique, Namibia and Kenya all have a coastline."),
      Q(4, "Hoekom is die ewenaar-lyn op die kaart van Afrika deur lande in die middel en nie deur Suid-Afrika nie?", "Why does the Equator cross the middle of Africa and not South Africa?", "Suid-Afrika lê ver suid van die ewenaar", "South Africa lies far south of the Equator", ["Suid-Afrika is te klein", "Die ewenaar loop net oor see", "Suid-Afrika lê in die Noordelike Halfrond"], ["South Africa is too small", "The Equator only crosses the sea", "South Africa is in the Northern Hemisphere"], "Die ewenaar is op 0°; Suid-Afrika is ongeveer 22° tot 35° suid daarvan.", "The Equator is at 0°; South Africa is about 22° to 35° south of it."),
      Q(5, "Lesotho is omring deur Suid-Afrika. Watter gevolg het dit vir Lesotho se reisigers wat die see wil bereik?", "Lesotho is surrounded by South Africa. What follows for travellers from Lesotho who want to reach the sea?", "Hulle moet deur Suid-Afrika reis", "They must travel through South Africa", ["Hulle kan oor die grens na die Atlantiese Oseaan loop", "Hulle ry deur Eswatini", "Hulle gebruik Lesotho se hawe"], ["They can walk straight across the border to the Atlantic", "They drive through Eswatini", "They use Lesotho's harbour"], "Lesotho het geen kus nie en geen ander buurland as Suid-Afrika.", "Lesotho has no coast and no neighbour other than South Africa."),
      Q(5, "'n Kaart toon 'n land met die Atlantiese Oseaan in die weste, Angola in die noorde, Botswana in die ooste en Suid-Afrika in die suide. Watter land is dit?", "A map shows a country with the Atlantic Ocean to the west, Angola to the north, Botswana to the east and South Africa to the south. Which country is it?", "Namibië", "Namibia", ["Zimbabwe", "Mosambiek", "Lesotho"], ["Zimbabwe", "Mozambique", "Lesotho"], "Net Namibië het die Atlantiese Oseaan en Angola as bure en grens aan Suid-Afrika en Botswana.", "Only Namibia has the Atlantic and Angola as neighbours and borders South Africa and Botswana."),
      Q(5, "Waarom kan Nairobi sê \"ons woon amper op die ewenaar\" maar Kaapstad nie?", "Why can people in Nairobi say \"we live almost on the Equator\" but people in Cape Town cannot?", "Nairobi is naby 0°; Kaapstad is ongeveer 34° suid", "Nairobi is near 0°; Cape Town is about 34° south", ["Nairobi lê reg aan die kus van die see", "Kaapstad lê in die Noordelike Halfrond, naby Kaïro", "Die ewenaar loop deur Kaapstad se see"], ["Nairobi lies right on the shore of the sea", "Cape Town is in the Northern Hemisphere, near Cairo", "The Equator runs through Cape Town's sea"], "Die afstand na die ewenaar word in grade gemeet.", "Distance from the Equator is measured in degrees."),
    ],
  },
  // ───────────── 12 ─────────────
  {
    id: "geo-afrika-fisies",
    title: B("Fisiese Afrika: berge, riviere, mere en woestyne", "Physical Africa: mountains, rivers, lakes and deserts"),
    blurb: B("Van Kilimandjaro tot die Sahara: die natuurlike kenmerke van ons kontinent.", "From Kilimanjaro to the Sahara: the natural features of our continent."),
    pic: "snow-capped-mountain",
    ages: ["9-11"],
    caps: [{ grade: 5, term: 1, subject: 'Social Sciences', topic: 'Geography: Map skills, focus Africa (physical features)' }],
    pages: [
      {
        title: B("Hoe wys 'n kaart hoogte?", "How does a map show height?"),
        pic: "world-map",
        diagram: {
          svg: D_AFRICA_PHYSICAL,
          parts: [
            { id: "sahara", x: ax(8), y: ay(23), name: B("Sahara", "Sahara"), info: B("Die grootste warm woestyn ter wêreld, ongeveer 9 miljoen km².", "The biggest hot desert in the world, about 9 million km².") },
            { id: "nile", x: ax(31), y: ay(23), name: B("Nyl", "Nile"), info: B("Die langste rivier in Afrika (ongeveer 6 650 km). Vloei noordwaarts na die Middellandse See.", "The longest river in Africa (about 6 650 km). Flows north to the Mediterranean Sea.") },
            { id: "congo", x: ax(20), y: ay(1.5), name: B("Kongorivier", "Congo River"), info: B("Afrika se kragtigste rivier, deur die reënwoud. Vloei na die Atlantiese Oseaan.", "Africa's most powerful river, through the rainforest. Flows to the Atlantic Ocean.") },
            { id: "victoria", x: ax(31), y: ay(-1), name: B("Victoriameer", "Lake Victoria"), info: B("Afrika se grootste meer; deel van Uganda, Kenia en Tanzanië.", "Africa's biggest lake, shared by Uganda, Kenya and Tanzania.") },
            { id: "kili", x: ax(37.4) + 9, y: ay(-3.1) - 11, name: B("Kilimandjaro", "Kilimanjaro"), info: B("Afrika se hoogste berg: 5 895 m, in Tanzanië.", "Africa's highest mountain: 5 895 m, in Tanzania.") },
            { id: "zambezi", x: ax(30), y: ay(-16), name: B("Sambesi", "Zambezi"), info: B("Rivier met die Victoria-waterval; vloei na die Indiese Oseaan.", "River with the Victoria Falls; flows to the Indian Ocean.") },
            { id: "namib", x: ax(13.5), y: ay(-22), name: B("Namib", "Namib Desert"), info: B("'n Droë woestyn langs die kus van Namibië.", "A dry desert along the coast of Namibia.") },
            { id: "gariep", x: ax(22), y: ay(-29), name: B("Gariep (Oranjerivier)", "Gariep (Orange River)"), info: B("Suid-Afrika se grootste rivier; vloei wes na die Atlantiese Oseaan en vorm die grens met Namibië.", "South Africa's biggest river; flows west to the Atlantic Ocean and forms the border with Namibia.") },
          ],
        },
        text: B(
          "'n Fisiese kaart wys natuurlike kenmerke soos berge, riviere en woestyne. Hoogte word met kleur getoon (skakering): groen vir lae land, geel en bruin vir hoër land, en wit of donkerbruin vir die hoogste berge. 'n Kaartsleutel verduidelik die kleure.\n\n'n Puntwaarde (puntspoed) op die kaart is 'n kolletjie met 'n getal wat die presiese hoogte bo seevlak in meter gee, byvoorbeeld 5 895 m.",
          "A physical map shows natural features such as mountains, rivers and deserts. Height is shown with colour (shading): green for low land, yellow and brown for higher land, and white or dark brown for the highest mountains. A key explains the colours.\n\nA spot height on the map is a dot with a number that gives the exact height above sea level in metres, for example 5 895 m.",
        ),
      },
      {
        title: B("Berge van Afrika", "Africa's mountains"),
        pic: "snow-capped-mountain",
        text: B(
          "Afrika se hoogste berg is Kilimandjaro in Tanzanië, met 5 895 m. Hy is 'n slapende vulkaan, en sy top is bedek met ys en sneeu, hoewel hy amper op die ewenaar staan. Die tweede hoogste is Mount Kenya in Kenia (5 199 m).\n\nIn Suider-Afrika is Thabana Ntlenyana in Lesotho (3 482 m) die hoogste punt. In Suid-Afrika self is Mafadi in die Drakensberg die hoogste (ongeveer 3 450 m).",
          "Africa's highest mountain is Kilimanjaro in Tanzania, at 5 895 m. It is a dormant volcano, and its top is covered with ice and snow, even though it stands almost on the Equator. The second highest is Mount Kenya in Kenya (5 199 m).\n\nIn Southern Africa, Thabana Ntlenyana in Lesotho (3 482 m) is the highest point. In South Africa itself, Mafadi in the Drakensberg is the highest (about 3 450 m).",
        ),
        fun: B("Hoe hoër jy klim, hoe kouer word dit. Daarom het Kilimandjaro sneeu, al lê hy naby die ewenaar.", "The higher you climb, the colder it gets. That is why Kilimanjaro has snow although it lies near the Equator."),
      },
      {
        title: B("Riviere en mere", "Rivers and lakes"),
        pic: "water-wave",
        text: B(
          "Die Nyl is die langste rivier in Afrika; die Kongo is die tweede. Ander groot riviere is die Niger in Wes-Afrika, die Sambesi, die Limpopo en die Gariep (Oranjerivier) in die suide.\n\nDie groot mere lê in die Oos-Afrikaanse slenk: Victoriameer (die grootste meer), Tanganjikameer (baie diep) en Malawimeer. Riviere en mere vorm dikwels grense. Die Victoriameer word deur Uganda, Kenia en Tanzanië gedeel.",
          "The Nile is the longest river in Africa; the Congo is the second. Other big rivers are the Niger in West Africa, and the Zambezi, the Limpopo and the Gariep (Orange River) in the south.\n\nThe great lakes lie in the East African Rift Valley: Lake Victoria (the biggest lake), Lake Tanganyika (very deep) and Lake Malawi. Rivers and lakes often form borders. Lake Victoria is shared by Uganda, Kenya and Tanzania.",
        ),
      },
      {
        title: B("Watervalle en woestyne", "Waterfalls and deserts"),
        pic: "desert",
        text: B(
          "Die Victoria-waterval in die Sambesi (tussen Zambië en Zimbabwe) is ongeveer 108 m hoog en meer as 1 km breed. In Lesotho val die Maletsunyane-waterval 192 m. Die Augrabies-waterval in die Gariep in die Noord-Kaap val ongeveer 56 m.\n\nDie Sahara in die noorde is die grootste warm woestyn ter wêreld. Die Namib langs die kus van Namibië en die Kalahari ('n halfwoestyn in Botswana, Namibië en Suid-Afrika) lê in die suide. Reën val baie min in woestyne.",
          "The Victoria Falls on the Zambezi (between Zambia and Zimbabwe) are about 108 m high and more than 1 km wide. In Lesotho the Maletsunyane Falls drop 192 m. The Augrabies Falls on the Gariep in the Northern Cape drop about 56 m.\n\nThe Sahara in the north is the biggest hot desert in the world. The Namib along the coast of Namibia and the Kalahari (a semi-desert in Botswana, Namibia and South Africa) lie in the south. Very little rain falls in deserts.",
        ),
      },
    ],
    asks: [
      Q(1, "Wat is Afrika se hoogste berg?", "What is Africa's highest mountain?", "Kilimandjaro", "Kilimanjaro", ["Mount Kenya", "Thabana Ntlenyana", "Mafadi"], ["Mount Kenya", "Thabana Ntlenyana", "Mafadi"], "Kilimandjaro (5 895 m) is hoër as Mount Kenya (5 199 m).", "Kilimanjaro (5 895 m) is higher than Mount Kenya (5 199 m).", "snow-capped-mountain"),
      Q(1, "Wat is die langste rivier in Afrika?", "What is the longest river in Africa?", "Die Nyl", "The Nile", ["Die Kongo", "Die Limpopo", "Die Sambesi"], ["The Congo", "The Limpopo", "The Zambezi"], "Die Nyl is ongeveer 6 650 km lank.", "The Nile is about 6 650 km long."),
      Q(1, "Wat is die grootste warm woestyn in die wêreld?", "What is the biggest hot desert in the world?", "Die Sahara", "The Sahara", ["Die Namib", "Die Kalahari", "Die Karoo"], ["The Namib", "The Kalahari", "The Karoo"], "Die Sahara dek ongeveer 9 miljoen km².", "The Sahara covers about 9 million km².", "desert"),
      Q(1, "Wat is Afrika se grootste meer?", "What is Africa's biggest lake?", "Victoriameer", "Lake Victoria", ["Malawimeer", "Tanganjikameer", "Kariba-meer"], ["Lake Malawi", "Lake Tanganyika", "Lake Kariba"], "Victoriameer is die grootste meer (deur oppervlakte).", "Lake Victoria is the biggest lake (by area)."),
      Q(2, "Wat toon 'n puntwaarde op 'n fisiese kaart?", "What does a spot height on a physical map show?", "Die hoogte bo seevlak", "The height above sea level", ["Die diepte van 'n meer by daardie punt", "Die aantal mense in 'n stad", "Die temperatuur op daardie plek"], ["The depth of a lake at that point", "The number of people in a city", "The temperature at that place"], "'n Kolletjie met 'n getal gee die hoogte in meter.", "A dot with a number gives the height in metres."),
      Q(2, "Op 'n fisiese kaart is 'n gebied groen geskakeer. Dit beteken gewoonlik ...", "On a physical map an area is shaded green. This usually means ...", "lae land", "low land", ["die hoogste berge", "'n woestyn", "'n meer"], ["the highest mountains", "a desert", "a lake"], "Die kaartsleutel wys groen vir lae land en bruin vir hoër land.", "The key shows green for low land and brown for higher land."),
      Q(2, "Watter waterval lê in die Sambesi-rivier?", "Which waterfall is on the Zambezi River?", "Victoria-waterval", "Victoria Falls", ["Augrabies-waterval", "Maletsunyane-waterval", "Howick-waterval"], ["Augrabies Falls", "Maletsunyane Falls", "Howick Falls"], "Die Victoria-waterval lê tussen Zambië en Zimbabwe.", "The Victoria Falls lie between Zambia and Zimbabwe."),
      Q(2, "Die Gariep (Oranjerivier) vloei na ...", "The Gariep (Orange River) flows to ...", "die Atlantiese Oseaan", "the Atlantic Ocean", ["die Indiese Oseaan by Durban", "die Rooi See naby Egipte", "die Middellandse See"], ["the Indian Ocean off Durban", "the Red Sea near Egypt", "the Mediterranean Sea"], "Die Gariep vloei van Lesotho weswaarts tot by die Atlantiese Oseaan.", "The Gariep flows west from Lesotho to the Atlantic Ocean."),
      Q(2, "Watter land lê die Maletsunyane-waterval in?", "In which country are the Maletsunyane Falls?", "Lesotho", "Lesotho", ["Zimbabwe", "Kenia", "Namibië"], ["Zimbabwe", "Kenya", "Namibia"], "Lesotho het hoë berge en hoë watervalle.", "Lesotho has high mountains and high waterfalls."),
      Q(2, "Wat is Thabana Ntlenyana se belangrikheid?", "Why is Thabana Ntlenyana important?", "Dit is Suider-Afrika se hoogste punt", "It is Southern Africa's highest point", ["Dit is die hoogste berg in die hele Afrika", "Dit is 'n rivier wat deur Lesotho vloei", "Dit is die grootste woestyn in Suider-Afrika"], ["It is the highest mountain in all of Africa", "It is a river that flows through Lesotho", "It is the biggest desert in Southern Africa"], "Dit is 3 482 m hoog, in Lesotho.", "It is 3 482 m high, in Lesotho."),
      Q(3, "Hoeveel hoër is Kilimandjaro (5 895 m) as Thabana Ntlenyana (3 482 m)?", "How much higher is Kilimanjaro (5 895 m) than Thabana Ntlenyana (3 482 m)?", "2 413 m", "2 413 m", ["2 313 m", "3 413 m", "9 377 m"], ["2 313 m", "3 413 m", "9 377 m"], "5 895 − 3 482 = 2 413.", "5 895 − 3 482 = 2 413."),
      Q(3, "Hoekom het Kilimandjaro sneeu, al lê hy amper op die ewenaar?", "Why does Kilimanjaro have snow although it is almost on the Equator?", "Dit is baie hoog, so dit is daar koud", "It is very high, so it is cold there", ["Die ewenaar is daar eintlik baie koud", "Dit lê baie nader aan die Noordpool", "Die Indiese Oseaan waai sneeu daarheen"], ["The Equator is actually very cold there", "It lies much closer to the North Pole", "The Indian Ocean blows snow onto it"], "Lug word kouer met hoogte; die top is bo die sneeulyn.", "Air gets colder with height; the top is above the snow line."),
      Q(3, "Die Victoriameer word gedeel deur ...", "Lake Victoria is shared by ...", "Uganda, Kenia en Tanzanië", "Uganda, Kenya and Tanzania", ["Egipte, Soedan en Libië", "Namibië, Botswana en Zambië", "Zimbabwe, Mosambiek en Malawi"], ["Egypt, Sudan and Libya", "Namibia, Botswana and Zambia", "Zimbabwe, Mozambique and Malawi"], "Drie Oos-Afrika-lande deel die meer.", "Three East African countries share the lake."),
      Q(3, "Die Nyl vloei van die suide na die noorde. Na watter see vloei hy?", "The Nile flows from the south to the north. Into which sea does it flow?", "Die Middellandse See", "The Mediterranean Sea", ["Die Rooi See, oos van Egipte", "Die Atlantiese Oseaan, in die weste", "Die Indiese Oseaan, in die ooste"], ["The Red Sea, east of Egypt", "The Atlantic Ocean, in the west", "The Indian Ocean, in the east"], "Die Nyl vloei deur Egipte na die Middellandse See.", "The Nile flows through Egypt to the Mediterranean Sea."),
      Q(3, "Op 'n kaart is 'n bruin skakering met 'n kolletjie \"4 507\". Wat beteken dit?", "On a map a brown shaded area has a dot marked \"4 507\". What does it mean?", "'n Hoë plek, 4 507 m bo seevlak", "A high place, 4 507 m above sea level", ["Die plek is 4 507 km van die see", "Ongeveer 4 507 mense woon op die plek", "Die plek bestaan al 4 507 jaar"], ["The place is 4 507 km from the sea", "About 4 507 people live in that place", "The place has been there for 4 507 years"], "Bruin is hoë land; die getal is die hoogte in meter.", "Brown is high land; the number is the height in metres."),
      Q(3, "Waarvoor is die Namib bekend?", "What is the Namib best known as?", "'n Woestyn aan die Namibiese kus", "A desert on the Namibian coast", ["'n Groot varswatermeer in Malawi", "'n Hoë bergreeks in Lesotho", "'n Wye rivier in die suide van Mosambiek"], ["A huge freshwater lake in Malawi", "A high mountain range in Lesotho", "A wide river in southern Mozambique"], "Die Namib lê tussen die Atlantiese Oseaan en die hoogland.", "The Namib lies between the Atlantic Ocean and the highlands."),
      Q(3, "Watter rivier is die tweede langste in Afrika?", "Which river is the second longest in Africa?", "Die Kongo", "The Congo", ["Die Gariep", "Die Limpopo", "Die Sambesi"], ["The Gariep", "The Limpopo", "The Zambezi"], "Na die Nyl kom die Kongo (ongeveer 4 700 km).", "After the Nile comes the Congo (about 4 700 km).", "water-wave"),
      Q(4, "'n Rivier vorm die grens tussen twee lande. Wat is die voordeel van 'n rivier as grens?", "A river forms the border between two countries. What is the advantage of a river as a border?", "Dit is 'n duidelike natuurlike kenmerk wat maklik sigbaar is", "It is a clear natural feature that is easy to see", ["Riviere verander nooit van plek nie, selfs nie in vloede nie", "Water keer dat mense tussen die lande reis", "Elke rivier word deur die twee presidente besit"], ["Rivers never change their course, even in floods", "Water stops people from travelling between them", "Every river is owned by the two presidents"], "Riviere en berge is duidelike natuurlike grense, maar riviere kan wel van loop verander.", "Rivers and mountains are clear natural borders, although rivers can change course."),
      Q(4, "Watter kenmerk vorm 'n groot deel van die grens tussen Namibië en Suid-Afrika?", "Which feature forms a large part of the border between Namibia and South Africa?", "Die Gariep (Oranjerivier)", "The Gariep (Orange River)", ["Die Nyl wat noord na Egipte vloei", "Die Namib-woestyn aan die kus", "Die Drakensberg-bergreeks"], ["The Nile, flowing north to Egypt", "The Namib Desert on the coast", "The Drakensberg mountain range"], "Die Gariep vloei weswaarts langs die noordgrens van die Noord-Kaap.", "The Gariep flows west along the northern edge of the Northern Cape."),
      Q(4, "Watter rivier sou jy volg om van die Victoria-waterval by die Indiese Oseaan uit te kom?", "Which river would you follow to get from the Victoria Falls to the Indian Ocean?", "Die Sambesirivier", "The Zambezi River", ["Die Nylrivier in Egipte", "Die Kongorivier in die weste", "Die Gariep-rivier"], ["The Nile River, in Egypt", "The Congo River in the west", "The Gariep River"], "Die Sambesi loop van die waterval deur Mosambiek na die Indiese Oseaan.", "The Zambezi runs from the falls through Mozambique to the Indian Ocean."),
      Q(4, "Die Augrabies-waterval is 56 m hoog en die Maletsunyane 192 m. Hoeveel keer hoër is die Maletsunyane, ongeveer?", "The Augrabies Falls are 56 m high and the Maletsunyane 192 m. About how many times higher is the Maletsunyane?", "Ongeveer 3 keer", "About 3 times", ["Ongeveer 2 keer", "Ongeveer 10 keer", "Ongeveer 136 keer"], ["About 2 times", "About 10 times", "About 136 times"], "56 × 3 = 168 en 56 × 4 = 224, so 192 lê by ongeveer 3,4.", "56 × 3 = 168 and 56 × 4 = 224, so 192 is about 3,4 times."),
      Q(4, "Hoekom lê Afrika se grootste mere meestal in Oos-Afrika langs lang dun lyne?", "Why do Africa's biggest lakes lie mostly in East Africa in long, thin lines?", "Hulle vul 'n diep slenk in die aardkors", "They fill a deep rift valley in the crust", ["Hulle is lank gelede deur reuse-gletsers gegrawe", "Hulle volg presies die lyn van die ewenaar", "Hulle is mensgemaakte damme wat lank gelede gebou is"], ["They were dug by giant glaciers long ago", "They follow the line of the Equator exactly", "They are human-made dams built long ago"], "Tanganjika en Malawi lê in die Oos-Afrikaanse slenk, 'n lang laagte tussen hoogtes.", "Tanganyika and Malawi lie in the East African Rift, a long low trough between highlands."),
      Q(5, "Die Victoria-waterval is 108 m hoog. Hoeveel keer sou jy 'n 18 m-skool moet stapel om dieselfde hoogte te kry?", "The Victoria Falls are 108 m high. How many 18 m school buildings would you need to stack to get the same height?", "6", "6", ["5", "8", "9"], ["5", "8", "9"], "108 ÷ 18 = 6.", "108 ÷ 18 = 6."),
      Q(5, "Die Gariep begin in Lesotho se berge en loop deur die droë Noord-Kaap. Wat sê dit oor sy water?", "The Gariep starts in Lesotho's mountains and flows through the dry Northern Cape. What does this tell you about its water?", "Dit kom van reën en sneeu in die berge", "It comes from rain and snow in the mountains", ["Dit kom van ondergrondse fonteine in die woestyn", "Dit kom deur pype van die Atlantiese Oseaan", "Dit is lank gelede deur die Augrabies-waterval gemaak"], ["It comes from underground springs in the desert", "It comes from the Atlantic Ocean through pipes", "It was made by the Augrabies Falls long ago"], "Berge kry meer reën; die rivier dra dit deur droë gebiede.", "Mountains get more rain; the river carries it through dry regions."),
      Q(5, "Kilimandjaro, 5 895 m, en Mount Kenya, 5 199 m. Watter bewering is reg?", "Kilimanjaro is 5 895 m and Mount Kenya is 5 199 m. Which statement is correct?", "Kilimandjaro is 696 m hoër as Mount Kenya", "Kilimanjaro is 696 m higher than Mount Kenya", ["Mount Kenya is 696 m hoër as Kilimandjaro", "Hulle het dieselfde hoogte, omtrent 5 500 m", "Kilimandjaro is 1 696 m hoër as Mount Kenya"], ["Mount Kenya is 696 m higher than Kilimanjaro", "They are the same height, about 5 500 m", "Kilimanjaro is 1 696 m higher than Mount Kenya"], "5 895 − 5 199 = 696.", "5 895 − 5 199 = 696."),
      Q(5, "Afrika se Sahara is 'n warm woestyn, maar Kilimandjaro se top het ys. Wat leer ons?", "Africa's Sahara is a hot desert, but Kilimanjaro's top has ice. What does this teach us?", "Hoogte maak ook saak, nie net die ewenaar nie", "Height matters, not only distance from the Equator", ["Die Sahara lê op 'n veel hoër berg as Kilimandjaro", "Ys vorm net in woestyne en nooit op berge nie", "Kilimandjaro lê werklik by die Noordpool"], ["The Sahara lies on a much higher mountain than Kilimanjaro", "Ice forms only in deserts, never on mountains", "Kilimanjaro really lies at the North Pole"], "Hoogte maak dit kouer; die Sahara is laag en warm.", "Height makes it colder; the Sahara is low and hot."),
    ],
  },
  // ───────────── 13 ─────────────
  {
    id: "geo-weer-meet",
    title: B("Weer en hoe ons dit meet", "Weather and how we measure it"),
    blurb: B("Termometers, reënmeters en windwysers: wees jou eie weerman.", "Thermometers, rain gauges and wind vanes: be your own weather forecaster."),
    pic: "sun-behind-rain-cloud",
    ages: ["6-8", "9-11"],
    caps: [{ grade: 5, term: 3, subject: 'Social Sciences', topic: 'Geography: Weather, climate and vegetation of South Africa (elements of weather, measuring)' }],
    pages: [
      {
        title: B("Wat is weer?", "What is weather?"),
        pic: "sun-behind-cloud",
        text: B(
          "Weer is hoe die lug op 'n sekere plek en tyd is: warm of koud, droog of nat, windstil of winderig, helder of bewolk. Dit kan binne 'n dag verander.\n\nWeerkundiges meet vier dinge: temperatuur (hoe warm of koud), wind (rigting en spoed), wolkbedekking (hoeveel van die lug wolke is) en reënval (hoeveel water uit die lug val).",
          "Weather is what the air is like at a certain place and time: warm or cold, dry or wet, calm or windy, clear or cloudy. It can change within a day.\n\nWeather scientists (meteorologists) measure four things: temperature (how warm or cold), wind (direction and speed), cloud cover (how much of the sky is cloud) and rainfall (how much water falls from the sky).",
        ),
      },
      {
        title: B("Instrumente", "Instruments"),
        pic: "thermometer",
        diagram: {
          svg: D_WEATHER,
          parts: [
            { id: "sun", x: 52, y: 48, name: B("Sonskyn", "Sunshine"), info: B("'n Helder lug beteken min of geen wolke.", "A clear sky means little or no cloud.") },
            { id: "cloud", x: 195, y: 55, name: B("Wolke", "Clouds"), info: B("Wolkbedekking word beskryf as helder, gedeeltelik bewolk of bewolk (of in agtstes, \"oktas\").", "Cloud cover is described as clear, partly cloudy or cloudy (or in eighths, called oktas).") },
            { id: "thermo", x: 71, y: 185, name: B("Termometer", "Thermometer"), info: B("Meet temperatuur in grade Celsius (°C).", "Measures temperature in degrees Celsius (°C).") },
            { id: "rain", x: 194, y: 195, name: B("Reënmeter", "Rain gauge"), info: B("'n Houer met 'n skaal wat reënval in millimeter (mm) meet.", "A container with a scale that measures rainfall in millimetres (mm).") },
            { id: "vane", x: 312, y: 100, name: B("Windwyser", "Wind vane"), info: B("Die pyl wys na waar die wind vandaan kom.", "The arrow points to where the wind comes from.") },
          ],
        },
        text: B(
          "'n Termometer meet temperatuur in grade Celsius (°C). 'n Reënmeter vang reën in 'n houer met 'n skaal; die reënval word in millimeter (mm) gelees. Een millimeter reën beteken een liter water op elke vierkante meter grond.\n\n'n Windwyser, 'n pyl op 'n paal, draai tot sy punt reg in die wind wys. 'n Windsak wys ook rigting en hoe sterk die wind is.",
          "A thermometer measures temperature in degrees Celsius (°C). A rain gauge catches rain in a container with a scale; rainfall is read in millimetres (mm). One millimetre of rain means one litre of water on every square metre of ground.\n\nA wind vane, an arrow on a pole, turns until its point faces straight into the wind. A windsock also shows direction and how strong the wind is.",
        ),
      },
      {
        title: B("Wind en neerslag", "Wind and precipitation"),
        pic: "wind-face",
        text: B(
          "Windrigting word genoem na waar die wind vandaan kom. 'n Westewind waai uit die weste na die ooste. 'n Suidewind waai van suid na noord.\n\nNeerslag is enige water wat uit wolke val: reën, hael (balle van ys, gewoonlik in donderstorms) en sneeu. Sneeu val in Suid-Afrika op die Drakensberg en die Suid-Kaapse berge in die winter. Reën is die algemeenste vorm.",
          "Wind direction is named after where the wind comes from. A west wind blows from the west to the east. A south wind blows from the south to the north.\n\nPrecipitation is any water that falls from clouds: rain, hail (balls of ice, usually in thunderstorms) and snow. In South Africa snow falls on the Drakensberg and the Cape mountains in winter. Rain is the most common form.",
        ),
        fun: B("In Sutherland in die Karoo sneeu dit byna elke winter, en dis een van die koudste dorpe in Suid-Afrika.", "In Sutherland in the Karoo it snows almost every winter, and it is one of the coldest towns in South Africa."),
      },
      {
        title: B("Weer in jou lewe", "Weather in your life"),
        pic: "umbrella",
        text: B(
          "Weer bepaal wat ons dra, wanneer boere plant en oes, en of vlugte kan opstyg. Mis, sterk wind of hael kan reis gevaarlik maak.\n\nOm weer te leer ken, hou 'n weerrekord: elke dag op dieselfde tyd lees jy die temperatuur, meet die reën, noem die wolke en wind, en skryf alles in 'n tabel. Na twee weke sien jy patrone, en kan jy die gemiddelde bereken: tel al die temperature saam en deel deur die aantal dae.",
          "Weather decides what we wear, when farmers plant and harvest, and whether flights can take off. Fog, strong wind or hail can make travel dangerous.\n\nTo get to know weather, keep a weather record: every day at the same time you read the temperature, measure the rain, describe the clouds and wind, and write everything in a table. After two weeks you see patterns, and you can work out the average: add all the temperatures and divide by the number of days.",
        ),
      },
    ],
    asks: [
      Q(1, "Waarmee meet jy temperatuur?", "What do you use to measure temperature?", "'n Termometer", "A thermometer", ["'n Reënmeter", "'n Windwyser op 'n dak", "'n Houtliniaal"], ["A rain gauge", "A wind vane on a roof", "A wooden ruler"], "Temperatuur word in °C met 'n termometer gemeet.", "Temperature is measured in °C with a thermometer.", "thermometer"),
      Q(1, "In watter eenheid meet ons reënval?", "In which unit do we measure rainfall?", "Millimeter", "Millimetres", ["Grade Celsius", "Kilogram", "Kilometer per uur"], ["Degrees Celsius", "Kilograms", "Kilometres per hour"], "Reënmeters het 'n skaal in mm.", "Rain gauges have a scale in mm."),
      Q(1, "Watter instrument wys van waar die wind waai?", "Which instrument shows where the wind blows from?", "'n Windwyser", "A wind vane", ["'n Termometer", "'n Reënmeter", "'n Kompas"], ["A thermometer", "A rain gauge", "A compass"], "Die pyl draai in die rigting waarvandaan die wind kom.", "The arrow turns to face the direction the wind comes from.", "wind-face"),
      Q(1, "Hael is ...", "Hail is ...", "balle van ys uit wolke", "balls of ice from clouds", ["baie sterk wind tydens 'n storm", "'n baie dik wolk voor die reën", "Reën wat in die lug verdamp"], ["very strong wind in a storm", "a very thick cloud before rain", "rain that evaporates in the air"], "Hael is 'n vorm van neerslag.", "Hail is a form of precipitation."),
      Q(2, "'n Westewind waai ...", "A west wind blows ...", "uit die weste na die ooste", "from the west to the east", ["uit die ooste na die weste", "uit die noorde na die suide", "in sirkels om die huis"], ["from the east to the west", "from the north to the south", "in circles around the house"], "Wind word genoem na waar dit vandaan kom.", "Wind is named after where it comes from."),
      Q(2, "Wat is neerslag?", "What is precipitation?", "Water wat uit wolke val", "Water that falls from clouds", ["Water wat vir drinkwater in 'n dam gestoor word", "Water wat van die seeoppervlak verdamp", "Die dou op gras in die oggend"], ["Water that is stored in a dam for drinking", "Water that evaporates from the sea surface", "The dew on grass in the morning"], "Neerslag is alle water wat uit wolke op die aarde val.", "Precipitation is all water that falls from clouds to the ground."),
      Q(2, "Die reënmeter lees 12 mm. Wat beteken dit?", "The rain gauge reads 12 mm. What does that mean?", "Daar het 12 mm reën geval", "12 mm of rain fell", ["Dit is 12 grade warm", "Die wind waai teen 12 km/h", "Daar is 12 wolke"], ["It is 12 degrees warm", "The wind blows at 12 km/h", "There are 12 clouds"], "mm is die eenheid vir reënval.", "mm is the unit of rainfall."),
      Q(2, "Watter ding is NIE iets wat weerkundiges gewoonlik meet nie?", "Which is NOT something weather scientists usually measure?", "Die bevolking van 'n stad", "The population of a city", ["Temperatuur van die lug", "Windrigting en -spoed", "Hoeveel wolk die lug bedek"], ["Temperature of the air", "Wind direction and speed", "How much cloud covers the sky"], "Die vier dinge is temperatuur, wind, wolke en reën.", "The four things are temperature, wind, cloud and rain."),
      Q(2, "'n Pyl op 'n windwyser wys na die noorde. Die wind kom uit die ...", "The arrow of a wind vane points to the north. The wind comes from the ...", "noorde, waarheen die pyl wys", "north, where it points", ["suide, teenoor die pyl", "ooste, aan die kant van die pyl", "weste, aan die kant van die pyl"], ["south, opposite to the arrow", "east, to the side of the arrow", "west, to the side of the arrow"], "Die pyl wys in die wind in, na waar dit vandaan kom.", "The arrow points into the wind, to where it comes from."),
      Q(2, "Wanneer sneeu in Suid-Afrika gewoonlik?", "When does snow usually fall in South Africa?", "In die winter, op hoë berge", "In winter, on high mountains", ["Elke somer aan die kus", "Elke dag in die Kalahari", "In Durban elke Januarie-oggend"], ["Every summer on the coast", "Every day in the Kalahari", "In Durban every January morning"], "Sneeu val as dit koud genoeg is, hoog bo seevlak.", "Snow falls when it is cold enough, high above sea level."),
      Q(3, "Een millimeter reën is gelyk aan watter hoeveelheid water op een vierkante meter?", "One millimetre of rain equals how much water on one square metre?", "Een liter", "One litre", ["Een emmer", "Een glas", "Honderd liter"], ["One bucket", "One glass", "A hundred litres"], "1 m² × 1 mm = 0,001 m³ = 1 liter.", "1 m² × 1 mm = 0,001 m³ = 1 litre."),
      Q(3, "Die temperatuur oor vyf dae was 20, 22, 24, 22 en 22 °C. Wat is die gemiddelde?", "Over five days the temperatures were 20, 22, 24, 22 and 22 °C. What is the average?", "22 °C", "22 °C", ["20 °C", "24 °C", "110 °C"], ["20 °C", "24 °C", "110 °C"], "20 + 22 + 24 + 22 + 22 = 110; 110 ÷ 5 = 22.", "20 + 22 + 24 + 22 + 22 = 110; 110 ÷ 5 = 22."),
      Q(3, "Hoekom lees weerkundiges die temperatuur elke dag op dieselfde tyd?", "Why do meteorologists read the temperature at the same time every day?", "Sodat die lesings vergelyk kan word", "So the readings can be compared", ["Omdat die termometer net dan werk", "Omdat dit die warmste tyd is", "Omdat weer net op die uur verander"], ["Because the thermometer only works then", "Because that is the hottest time", "Because weather only changes on the hour"], "Verskillende tye gee verskillende temperature; dieselfde tyd is regverdig.", "Different times give different temperatures; the same time is fair."),
      Q(3, "Die rekord van reënval: Ma 0 mm, Di 4 mm, Wo 0 mm, Do 10 mm, Vr 2 mm. Op watter dag het dit die meeste gereën?", "The rainfall record: Mon 0 mm, Tue 4 mm, Wed 0 mm, Thu 10 mm, Fri 2 mm. On which day did it rain most?", "Donderdag, met 10 mm", "Thursday, with 10 mm", ["Dinsdag, met 4 mm reën", "Woensdag, sonder enige reën", "Vrydag, met 2 mm reën"], ["Tuesday, with 4 mm of rain", "Wednesday, with no rain at all", "Friday, with 2 mm of rain"], "10 mm is die grootste getal.", "10 mm is the biggest number."),
      Q(3, "Wat moet 'n boer doen wat weet dit gaan môre hael?", "What should a farmer do who knows hail is coming tomorrow?", "Die oes dek of die diere laat skuil", "Cover the crops or shelter the animals", ["Die diere in die oop veld buite laat", "Die damme voor die storm leegmaak", "Die termometer toemaak om dit droog te hou"], ["Leave the animals outside in the open field", "Empty the dams before the storm", "Close the thermometer to keep it dry"], "Hael kan gewasse en diere beseer.", "Hail can damage crops and hurt animals."),
      Q(3, "Hoeveel liter reën val op 'n dak van 20 m² as die reënmeter 5 mm lees?", "How many litres of rain fall on a roof of 20 m² if the rain gauge reads 5 mm?", "100 liter", "100 litres", ["5 liter", "25 liter", "1 000 liter"], ["5 litres", "25 litres", "1 000 litres"], "1 mm = 1 liter per m²; 5 × 20 = 100 liter.", "1 mm = 1 litre per m²; 5 × 20 = 100 litres.", "bucket"),
      Q(4, "Die weer vandag: heldere lug, 34 °C, geen wind. Watter beskrywing pas die beste?", "Today's weather: clear sky, 34 °C, no wind. Which description fits best?", "Warm, sonnig en windstil", "Hot, sunny and calm", ["Koud en nat met motreën", "Winderig en bewolk, die hele dag grys", "Sneeu en stormagtig, onder nul"], ["Cold and wet, with drizzle", "Windy and cloudy, grey all day", "Snowy and stormy, below zero"], "34 °C is warm en heldere lug beteken sonskyn.", "34 °C is hot and a clear sky means sunshine."),
      Q(4, "Die weerkaart wys 'n suidewind. Waarheen sal die wasgoedlyn se hemde waai?", "The weather map shows a south wind. Which way will the shirts on the washing line blow?", "Na die noorde, saam met die wind", "Towards the north, with the wind", ["Na die suide, teen die wind in", "Na die ooste, dwars oor die wind", "Na die weste, dwars oor die wind"], ["Towards the south, into the wind", "Towards the east, across the wind", "Towards the west, across the wind"], "'n Suidewind kom uit die suide en waai na die noorde.", "A south wind comes from the south and blows to the north."),
      Q(4, "Vyf dae se temperature om 14:00: 28, 31, 25, 33, 28. Watter dag was die warmste en hoeveel warmer as die koudste?", "Five days' temperatures at 14:00: 28, 31, 25, 33, 28. The hottest day was how much hotter than the coldest?", "8 °C", "8 °C", ["3 °C", "5 °C", "33 °C"], ["3 °C", "5 °C", "33 °C"], "33 − 25 = 8.", "33 − 25 = 8."),
      Q(4, "Waarom kan vlugte vertraag word wanneer daar mis is?", "Why can flights be delayed when there is fog?", "Piloote sien nie ver genoeg nie", "Pilots cannot see far enough", ["Mis maak vliegtuie swaarder", "Mis keer dat die enjins aangaan", "Mis laat reën op die aanloopbaan val"], ["Fog makes aeroplanes heavier", "Fog stops the engines from starting", "Fog makes rain fall on the runway"], "Mis verminder sigbaarheid.", "Fog reduces visibility."),
      Q(4, "Een week het 3 mm, 0 mm, 7 mm, 0 mm, 0 mm, 2 mm en 8 mm gebring. Hoeveel reën het gedurende die week geval en op hoeveel dae het dit gereën?", "One week brought 3 mm, 0 mm, 7 mm, 0 mm, 0 mm, 2 mm and 8 mm. How much rain fell during the week and on how many days did it rain?", "20 mm op 4 dae", "20 mm on 4 days", ["20 mm op 7 dae", "18 mm op 4 dae", "12 mm op 4 dae"], ["20 mm on 7 days", "18 mm on 4 days", "12 mm on 4 days"], "3 + 7 + 2 + 8 = 20; vier dae het meer as 0 mm gehad.", "3 + 7 + 2 + 8 = 20; four days had more than 0 mm."),
      Q(5, "Gemiddelde van twee weke se middagtemperature is 26 °C. Een week se gemiddeld was 24 °C. Wat was die ander week se gemiddeld (elk 7 dae)?", "The average of two weeks' midday temperatures is 26 °C. One week's average was 24 °C. What was the other week's average (7 days each)?", "28 °C", "28 °C", ["25 °C", "26 °C", "30 °C"], ["25 °C", "26 °C", "30 °C"], "Twee weke teen 26 = 52; 52 − 24 = 28.", "Two weeks averaging 26 means 52 in total; 52 − 24 = 28."),
      Q(5, "Dit het 24 mm op 'n sportveld van 50 m² gereën. Hoeveel liter is dit?", "It rained 24 mm on a sports field of 50 m². How many litres is that?", "1 200 liter", "1 200 litres", ["24 liter", "74 liter", "12 000 liter"], ["24 litres", "74 litres", "12 000 litres"], "24 × 50 = 1 200 liter.", "24 × 50 = 1 200 litres."),
      Q(5, "Hoekom is een enkele dag se weer nie genoeg om te sê hoe die weer \"gewoonlik\" daar is nie?", "Why is one single day's weather not enough to say what the weather is \"usually\" like in a place?", "Weer verander elke dag, so jy het baie dae nodig", "Weather changes each day, so you need many days", ["Weer verander nooit van een dag na die volgende nie", "Een dag is veels te kort om temperatuur te meet", "Die termometer werk net in die week, nie oor naweke nie"], ["Weather never changes from one day to the next", "One day is far too short to measure temperature", "The thermometer only works on weekdays, not weekends"], "Patrone en gemiddeldes kom uit baie metings.", "Patterns and averages come from many measurements."),
    ],
  },
  // ───────────── 14 ─────────────
  {
    id: "geo-mynbou-mense",
    title: B("Mynbou: minerale, steenkool en mense", "Mining: minerals, coal and people"),
    blurb: B("Wat lê onder ons voete, hoe kom ons daaraan, en wat kos dit?", "What lies under our feet, how do we get it, and what does it cost?"),
    pic: "pick",
    ages: ["9-11"],
    caps: [{ grade: 5, term: 4, subject: 'Social Sciences', topic: 'Geography: Minerals and mining in South Africa' }],
    pages: [
      {
        title: B("Minerale en steenkool", "Minerals and coal"),
        pic: "gem-stone",
        text: B(
          "'n Mineraal is 'n natuurlike, nie-lewende stof in die grond, soos goud, diamante, yster of platinum. Minerale is nie-hernubaar: sodra dit uitgemyn is, kan dit nie in ons leeftyd weer groei nie.\n\nSteenkool is nie 'n mineraal nie. Dit het ontstaan uit plantreste wat miljoene jare gelede onder druk begrawe is. Steenkool is 'n brandstof: ons brand dit om elektrisiteit te maak, veral in Mpumalanga se kragstasies.",
          "A mineral is a natural, non-living substance in the ground, such as gold, diamonds, iron or platinum. Minerals are non-renewable: once mined, they cannot grow back in our lifetime.\n\nCoal is not a mineral. It formed from plant remains that were buried and pressed millions of years ago. Coal is a fuel: we burn it to make electricity, especially in power stations in Mpumalanga.",
        ),
      },
      {
        title: B("Suid-Afrika se minerale en hul gebruike", "South Africa's minerals and their uses"),
        pic: "hammer-and-pick",
        text: B(
          "Goud kom van die Witwatersrand rondom Johannesburg; ons maak dit juweliersware en gebruik dit in elektronika. Platinum (veral naby Rustenburg) is in motors se uitlaatpype en in juweliersware. Diamante kom van Kimberley. Ystererts uit die Noord-Kaap word staal. Chroom maak vlekvrye staal, mangaan harde staal, en koper elektriese drade.\n\nSuid-Afrika het van die wêreld se grootste voorrade van goud, platinum, chroom en mangaan. Dorpe soos Kimberley en Johannesburg het om myne gegroei.",
          "Gold comes from the Witwatersrand around Johannesburg; we make jewellery from it and use it in electronics. Platinum (especially near Rustenburg) is used in cars' exhaust systems and in jewellery. Diamonds come from Kimberley. Iron ore from the Northern Cape becomes steel. Chrome makes stainless steel, manganese makes hard steel, and copper makes electrical wires.\n\nSouth Africa has some of the world's biggest supplies of gold, platinum, chrome and manganese. Towns such as Kimberley and Johannesburg grew around mines.",
        ),
      },
      {
        title: B("Dagbouput of skagmyn?", "Open-cast or shaft mine?"),
        pic: "hole",
        diagram: {
          svg: D_MINE,
          parts: [
            { id: "pit", x: 148, y: 120, name: B("Dagbouput", "Open-cast pit"), info: B("'n Groot put waar lae grond en rots van bo af verwyder word. Goedkoper as 'n skag as die erts naby die oppervlak is.", "A big pit where layers of soil and rock are removed from the top. Cheaper than a shaft when the ore is near the surface.") },
            { id: "headgear", x: 303, y: 22, name: B("Skagtoring", "Headgear tower"), info: B("Die toring met die katrolle wat die hysbak in die skag op en af laat gaan.", "The tower with the pulleys that moves the cage up and down the shaft.") },
            { id: "shaft", x: 303, y: 135, name: B("Skag", "Shaft"), info: B("'n Diep vertikale tonnel waardeur mynwerkers en erts gehys word.", "A deep vertical tunnel through which miners and ore are hoisted.") },
            { id: "tunnels", x: 340, y: 175, name: B("Horisontale tonnels", "Horizontal tunnels"), info: B("Vanuit die skag word tonnels op verskillende vlakke na die erts gegrawe.", "From the shaft, tunnels are dug to the ore at different levels.") },
            { id: "ore", x: 300, y: 235, name: B("Erts", "Ore"), info: B("Rots wat die mineraal bevat, soos 'n goudrif.", "Rock that contains the mineral, like a gold reef.") },
            { id: "dump", x: 26, y: 68, name: B("Mynhoop", "Mine dump"), info: B("Hoop afvalrots wat bo-op die grond gestapel word. Dit kan stof en gif na die omgewing versprei.", "A heap of waste rock piled up on the surface. It can spread dust and poison into the environment.") },
          ],
        },
        text: B(
          "Daar is twee hoof-maniere om te mynbou. By dagbou (oopgroef) word die grond en rots van bo af weggegrawe totdat die erts blootgelê is. Dit gebeur wanneer die erts naby die oppervlak lê, soos by baie steenkoolmyne in Mpumalanga en die Groot Gat by Kimberley.\n\nBy skagmynbou word 'n diep vertikale skag gegrawe, met horisontale tonnels op verskillende vlakke. Dit is nodig as die erts diep lê, soos die goudmyne van Johannesburg, wat meer as drie kilometer diep kan wees.",
          "There are two main ways of mining. In open-cast mining the soil and rock are dug away from the top until the ore is exposed. This is done when the ore lies near the surface, as at many coal mines in Mpumalanga and the Big Hole at Kimberley.\n\nIn shaft mining a deep vertical shaft is dug, with horizontal tunnels at different levels. This is needed when the ore lies deep, like the gold mines around Johannesburg, which can be more than three kilometres deep.",
        ),
      },
      {
        title: B("Wat kos mynbou?", "What does mining cost?"),
        pic: "safety-vest",
        text: B(
          "Mynbou gee werk en uitvoer, maar het ook koste. Vir die omgewing: stof en gif in lug en water, afvalhope, en natuurlike habitatte wat verlore gaan. Suur mynwater (water wat deur ou myne vloei en suur en giftig word) kan riviere besoedel.\n\nVir mynwerkers: rotsvalle, hitte, min lug en stof. Stof uit rots kan longe beskadig en 'n siekte genaamd silikose veroorsaak. Daarom is daar reëls: ventilasie met groot waaiers, steunpilare teen rotsvalle, helms en gesigmaskers. Wanneer 'n myn sluit, kan die dorp daarom ook agteruitgaan.",
          "Mining provides work and exports, but it also has costs. For the environment: dust and poison in air and water, waste heaps, and natural habitats that are lost. Acid mine water (water that flows through old mines and becomes acid and poisonous) can pollute rivers.\n\nFor miners: rock falls, heat, thin air and dust. Dust from rock can damage lungs and cause a disease called silicosis. That is why there are rules: ventilation with big fans, supports against rock falls, helmets and dust masks. When a mine closes, the town around it can also decline.",
        ),
      },
    ],
    asks: [
      Q(1, "Steenkool het ontstaan uit ...", "Coal was formed from ...", "plantreste wat lank gelede begrawe is", "plant remains buried long ago", ["diamante wat deur swaar rots saamgepers is", "dooie vis wat in die seebodem begrawe is", "goud wat in 'n vulkaan gesmelt het"], ["diamonds squeezed by heavy rock", "dead fish buried in the sea floor", "gold that melted in a volcano"], "Steenkool is 'n fossielbrandstof uit plante.", "Coal is a fossil fuel made from plants.", "pick"),
      Q(1, "Wat word van ystererts gemaak?", "What is made from iron ore?", "Staal", "Steel", ["Papier", "Glas", "Plastiek"], ["Paper", "Glass", "Plastic"], "Yster word gesmelt en word staal.", "Iron is smelted and becomes steel."),
      Q(1, "Waar is die Groot Gat?", "Where is the Big Hole?", "Kimberley", "Kimberley", ["Rustenburg", "Kaapstad", "Durban"], ["Rustenburg", "Cape Town", "Durban"], "Die Groot Gat is 'n diamantmyn, met die hand gegrawe.", "The Big Hole is a diamond mine, dug by hand.", "gem-stone"),
      Q(1, "Wat is 'n mineraal?", "What is a mineral?", "'n Natuurlike, nie-lewende stof", "A natural, non-living substance", ["'n Plant wat diep in die grond groei", "'n Voedselgewas soos mielies of koring", "'n Mensgemaakte stof soos plastiek"], ["A plant that grows deep in the soil", "A food crop such as maize or wheat", "A human-made substance such as plastic"], "Goud, yster en diamante is minerale.", "Gold, iron and diamonds are minerals."),
      Q(2, "Wat is die hoofgebruik van steenkool in Suid-Afrika?", "What is the main use of coal in South Africa?", "Om elektrisiteit te maak", "To make electricity", ["Om juweliersware vir uitvoer te maak", "Om motors sonder petrol te laat ry", "Om die water in damme te suiwer"], ["To make jewellery for export", "To make cars run without petrol", "To purify the water in dams"], "Steenkool word in kragstasies verbrand.", "Coal is burned in power stations."),
      Q(2, "Platinum word veral gebruik in ...", "Platinum is especially used in ...", "uitlaatpype en juweliersware", "car exhausts and jewellery", ["koerante en gedrukte boeke", "bakstene vir die bou van huise", "voedselverpakking en blikkies"], ["newspapers and printed books", "bricks for building houses", "food packaging and cans"], "Platinum help skadelike gasse uit uitlaatpype te verminder.", "Platinum helps reduce harmful gases from exhausts."),
      Q(2, "By dagbou ...", "In open-cast mining ...", "word rots van bo af weggegrawe", "rock is dug away from the top", ["word 'n nou skag diep afgegrawe", "word erts uit die seebodem opgepomp", "word erts met vuur gesmelt in die grond"], ["a narrow shaft is dug deep down", "ore is pumped up from the sea floor", "ore is melted in the ground by fire"], "Dagbou lê die erts bloot deur die bogrond te verwyder.", "Open-cast mining exposes the ore by removing the cover."),
      Q(2, "Wat is silikose?", "What is silicosis?", "'n Longsiekte deur rotsstof", "A lung disease caused by rock dust", ["'n Veiligheidshelm wat mynwerkers dra", "'n Soort goudrif wat in Gauteng voorkom", "'n Giftige gas wat in myne voorkom"], ["A safety helmet that miners wear", "A kind of gold reef found in Gauteng", "A poisonous gas found in mines"], "Stof wat mynwerkers inasem, beskadig die longe.", "Dust that miners breathe in damages the lungs."),
      Q(2, "Hoekom is minerale nie-hernubaar?", "Why are minerals non-renewable?", "Hulle groei nie weer nadat hulle gemyn is nie", "They do not grow back once mined", ["Hulle is giftig vir mense en diere", "Hulle word stadig deur die reën weggespoel", "Hulle kom net in Suid-Afrika voor"], ["They are poisonous to people and animals", "They are slowly washed away by the rain", "They are only found in South Africa"], "Minerale het miljoene jare geneem om te vorm.", "Minerals took millions of years to form."),
      Q(2, "Waarvoor is ventilasie in 'n myn?", "What is ventilation for in a mine?", "Om vars lug ondergronds in te bring", "To bring fresh air underground", ["Om erts diep onder die grond te smelt", "Om rots makliker te breek", "Om die water onder die grond te suiwer"], ["To melt ore deep underground", "To break rock more easily", "To purify the water underground"], "Diep myne is warm en het min lug; waaiers verbeter dit.", "Deep mines are hot and have little air; fans improve it."),
      Q(3, "Watter mineraal kom van die Witwatersrand?", "Which mineral comes from the Witwatersrand?", "Goud", "Gold", ["Diamante", "Steenkool", "Chroom"], ["Diamonds", "Coal", "Chrome"], "Johannesburg is op goudrif gebou.", "Johannesburg is built on a gold reef."),
      Q(3, "'n Erts lê 40 m onder die oppervlak oor 'n groot vlak gebied. Watter metode is waarskynlik die beste?", "An ore lies 40 m below the surface over a large flat area. Which method is probably best?", "Dagbou", "Open-cast mining", ["Skagmynbou", "Groot dam bou", "Dit kan nie gemyn word nie"], ["Shaft mining", "Building a big dam", "It cannot be mined"], "Naby die oppervlak is dagbou goedkoper.", "Near the surface open-cast mining is cheaper."),
      Q(3, "Waarom is goudmyne in Johannesburg skagmyne?", "Why are the gold mines around Johannesburg shaft mines?", "Die goudrif lê baie diep", "The gold reef lies very deep", ["Daar is nie plek vir 'n put nie", "Goud lê aan die oppervlak", "Skagte is goedkoper as oopgrawe"], ["There is no room for a pit", "Gold lies at the surface", "Shafts are cheaper than digging open"], "Diep erts vereis 'n skag en tonnels.", "Deep ore needs a shaft and tunnels."),
      Q(3, "Wat is suur mynwater?", "What is acid mine water?", "Giftige suurwater uit ou myne", "Poisonous acid water from old mines", ["Skoon drinkwater vir die mynwerkers", "Seewater wat in die myn ingeloop het", "Warm water uit 'n steenkoolkragstasie"], ["Clean drinking water for the miners", "Sea water that has flooded the mine", "Hot water from a coal power station"], "Dit kan riviere besoedel.", "It can pollute rivers."),
      Q(3, "Watter dorp het ontstaan as gevolg van goudmynbou?", "Which town grew because of gold mining?", "Johannesburg", "Johannesburg", ["Kaapstad", "Pietermaritzburg", "Mossel Bay"], ["Cape Town", "Pietermaritzburg", "Mossel Bay"], "Goud is in 1886 op die Witwatersrand gevind; die stad het vinnig gegroei.", "Gold was found on the Witwatersrand in 1886 and the city grew fast."),
      Q(3, "Watter metode het die Groot Gat by Kimberley gevorm?", "Which method formed the Big Hole at Kimberley?", "Oopgraaf van bo af (dagbou)", "Digging from the top (open-cast)", ["Skagmynbou diep onder die grond", "'n Meteorietinslag lank gelede", "'n Rivier wat die grond weggevreet het"], ["Shaft mining deep underground", "A meteorite impact long ago", "A river that wore the ground away"], "Die mynwerkers het van bo af gegrawe.", "The miners dug from the top."),
      Q(4, "Watter stelling oor steenkool is reg?", "Which statement about coal is correct?", "Dit is 'n nie-hernubare fossielbrandstof", "It is a non-renewable fossil fuel", ["Dit is 'n mineraal wat homself vernuwe", "Dit is 'n plant wat nog groei", "Dit is 'n edelsteen wat in skagte gemyn word"], ["It is a mineral that renews itself", "It is a plant that is still growing", "It is a gemstone mined in shafts"], "Steenkool kom van plante, so dis nie 'n mineraal nie.", "Coal comes from plants, so it is not a mineral."),
      Q(4, "Hoekom kan 'n dorp agteruitgaan wanneer die myn sluit?", "Why can a town decline when the mine closes?", "Mense verloor werk en trek weg", "People lose work and move away", ["Die grond sink dadelik in die see", "Die dorp verloor sy rivier wanneer mynbou ophou", "Die myn neem die huise saam"], ["The land immediately sinks into the sea", "The town loses its river when mining stops", "The mine takes the houses with it"], "Baie mense en besighede hang van die myn af.", "Many people and businesses depend on the mine."),
      Q(4, "Watter maatreël beskerm mynwerkers teen rotsvalle?", "Which measure protects miners from rock falls?", "Steunpilare en stutte", "Supports and props", ["Meer waaiers in die tonnels", "Chloor in die drinkwater", "Hoër skagtorings bo die grond"], ["More fans in the tunnels", "Chlorine in the drinking water", "Taller headgear towers"], "Stutte hou die dak van tonnels reg.", "Props hold up the roof of tunnels."),
      Q(4, "'n Myn gooi stowwerige afval op 'n hoop langs die dorp. Watter probleem kan dit skep?", "A mine dumps dusty waste on a heap beside the town. Which problem can this cause?", "Stowwerige lug en vergiftigde water", "Dusty air and poisoned water", ["Meer reën wat op die dorp val", "Beter, ryker grond vir die tuine", "Die afvalrots word oor tyd weer erts"], ["More rain falling on the town", "Better, richer soil for the gardens", "The waste rock turns back into ore"], "Mynhope kan stof en stowwe versprei.", "Mine dumps can spread dust and chemicals."),
      Q(4, "Hoekom is dit moeiliker en duurder om erts uit 3 000 m diepte te haal as uit 30 m?", "Why is it harder and more expensive to get ore from 3 000 m than from 30 m?", "Dit vereis lang skagte en koeling", "It needs long shafts and cooling", ["Diep erts is baie minder werd per ton", "Die rots is op daardie diepte nat en sag", "Die son gee meer hitte aan diep rots"], ["Deep ore is worth far less per tonne", "The rock is wet and soft at that depth", "The sun gives more heat to deep rock"], "Dieper beteken meer hitte, druk en gevaar.", "Deeper means more heat, pressure and danger."),
      Q(5, "'n Myn mik om elke jaar 2 miljoen ton erts te produseer. Hoeveel ton is dit per maand, gemiddeld?", "A mine aims to produce 2 million tonnes of ore a year. About how many tonnes is that per month?", "Ongeveer 167 000 ton", "About 167 000 tonnes", ["Ongeveer 24 000 ton", "Ongeveer 400 000 ton", "Ongeveer 1 700 000 ton"], ["About 24 000 tonnes", "About 400 000 tonnes", "About 1 700 000 tonnes"], "2 000 000 ÷ 12 ≈ 166 667.", "2 000 000 ÷ 12 ≈ 166 667."),
      Q(5, "Waarom beveel mense aan dat myne ná sluiting \"gerehabiliteer\" word (die land word herstel)?", "Why do people recommend that mines are \"rehabilitated\" (the land restored) after closing?", "Om die grond veilig en bruikbaar te maak", "To make the land safe and usable again", ["Om dieper af meer minerale te vind", "Om die mynhoop groter en hoër te maak", "Om die rivier heeltemal te laat opdroog"], ["To find more minerals deeper down", "To make the mine dump bigger and higher", "To make the river dry up completely"], "Gevulde putte en geplante gras voorkom erosie en besoedeling.", "Filled pits and planted grass prevent erosion and pollution."),
      Q(5, "Suid-Afrika voer baie minerale uit. Watter stelling is die beste verduideliking van hoekom mynbou belangrik is vir die ekonomie, maar nie die hele oplossing nie?", "South Africa exports many minerals. Which statement best explains why mining is important to the economy, but not the whole solution?", "Dit skep werk, maar minerale raak op", "It creates jobs, but minerals run out", ["Dit skep geen werk of uitvoere nie", "Minerale is hernubaar, so dit hou nooit op nie", "Dit het geen koste vir die omgewing nie"], ["It creates no jobs and no exports", "Minerals are renewable, so it never ends", "It has no costs to the environment"], "Nie-hernubare hulpbronne raak op; dit is goed om ook ander ekonomiese aktiwiteite te hê.", "Non-renewable resources run out; it is good to have other economic activities too."),
      Q(5, "Waarom word steenkool dikwels in dagbou gemyn, maar goud in skagte?", "Why is coal often mined open-cast, but gold in shafts?", "Steenkool lê naby die oppervlak, goud diep", "Coal lies near the surface, gold deep down", ["Steenkool is swaarder as goud en kan nie opgehys word nie", "Goud brand nie, so dit het 'n ander metode nodig", "Steenkool word van die seebodem gemyn, maar goud op land"], ["Coal is heavier than gold, so it cannot be lifted", "Gold does not burn, so it needs a different method", "Coal is mined from the sea floor, but gold on land"], "Diepte bepaal die metode.", "Depth decides the method."),
    ],
  },
  // ───────────── 15 ─────────────
  {
    id: "geo-lengte-breedte",
    title: B("Breedtegraad, lengtegraad en halfrondte", "Latitude, longitude and hemispheres"),
    blurb: B("Gee enige plek op aarde 'n adres met twee getalle.", "Give any place on Earth an address with two numbers."),
    pic: "globe-showing-americas",
    ages: ["9-11"],
    caps: [{ grade: 6, term: 1, subject: 'Social Sciences', topic: 'Geography: Map skills, focus World (latitude, longitude, hemispheres)' }],
    pages: [
      {
        title: B("Lyne op die aardbol", "Lines on the globe"),
        pic: "world-map",
        diagram: {
          svg: D_GLOBE,
          parts: [
            { id: "np", x: 200, y: 32, name: B("Noordpool", "North Pole"), info: B("Die noordelikste punt op aarde: 90° noord.", "The northernmost point on Earth: 90° north.") },
            { id: "eq", x: 255, y: 150, name: B("Ewenaar (0°)", "Equator (0°)"), info: B("Die lyn om die middel van die aarde, 0° breedtegraad. Dit verdeel die aarde in 'n noordelike en suidelike halfrond.", "The line around the middle of the Earth, 0° latitude. It divides the Earth into a northern and a southern hemisphere.") },
            { id: "pm", x: 200, y: 195, name: B("Greenwich-meridiaan (0°)", "Prime (Greenwich) Meridian (0°)"), info: B("Die lengtegraad 0°. Dit loop deur Greenwich in Engeland en verdeel die aarde in 'n oostelike en westelike halfrond.", "The line of longitude 0°. It runs through Greenwich in England and divides the Earth into an eastern and a western hemisphere.") },
            { id: "lat", x: 280, y: 210, name: B("Breedtegraadlyn", "Line of latitude"), info: B("Elke parallelle sirkel is 'n breedtegraad. Dit loop ooswes en is ewewydig aan die ewenaar.", "Each parallel circle is a line of latitude. It runs east–west, parallel to the Equator.") },
            { id: "long", x: 257, y: 110, name: B("Lengtegraadlyn", "Line of longitude"), info: B("Elke meridiaan loop van pool tot pool.", "Each meridian runs from pole to pole.") },
          ],
        },
        text: B(
          "Die aarde is 'n bol, en geleerdes het denkbeeldige lyne op die aardbol getrek. Die ewenaar loop ooswes om die middel van die aarde en is 0°. Die Noordpool is 90° noord en die Suidpool 90° suid.\n\nLyne wat ewewydig aan die ewenaar loop, heet breedtegrade (parallelle). Lyne wat van pool tot pool loop, heet lengtegrade (meridiane).",
          "The Earth is a sphere, and scientists have drawn imaginary lines on the globe. The Equator runs east–west around the middle of the Earth and is 0°. The North Pole is 90° north and the South Pole 90° south.\n\nLines that run parallel to the Equator are called lines of latitude (parallels). Lines that run from pole to pole are called lines of longitude (meridians).",
        ),
      },
      {
        title: B("Breedtegrade en lengtegrade in grade", "Latitude and longitude in degrees"),
        pic: "straight-ruler",
        text: B(
          "Breedtegraad meet hoe ver noord of suid van die ewenaar 'n plek is, van 0° tot 90°. Ons skryf N of S agter die getal. Lengtegraad meet hoe ver oos of wes van die Greenwich-meridiaan 'n plek is, van 0° tot 180°, met O of W.\n\nKaapstad lê by ongeveer 34° S en 18° O. Johannesburg is ongeveer 26° S en 28° O. Kyk altyd eers na die breedtegraad (noord/suid), dan na die lengtegraad.",
          "Latitude measures how far north or south of the Equator a place is, from 0° to 90°. We write N or S after the number. Longitude measures how far east or west of the Greenwich Meridian a place is, from 0° to 180°, with E or W.\n\nCape Town lies at about 34° S and 18° E. Johannesburg is about 26° S and 28° E. Always give the latitude (north/south) first, then the longitude.",
        ),
        fun: B("Een graad breedtegraad is ongeveer 111 km. Van die ewenaar tot by die Noordpool is dit 90 × 111 ≈ 10 000 km.", "One degree of latitude is about 111 km. From the Equator to the North Pole is 90 × 111 ≈ 10 000 km."),
      },
      {
        title: B("Halfrondte", "Hemispheres"),
        pic: "globe-showing-europe-africa",
        text: B(
          "'n Halfrond is die helfte van die aarde. Die ewenaar verdeel die aarde in die Noordelike en Suidelike Halfrond. Die Greenwich-meridiaan (en die 180°-lyn aan die ander kant) verdeel die aarde in die Oostelike en Westelike Halfrond.\n\nSuid-Afrika lê in die Suidelike én Oostelike Halfrond. Dit het gevolge: terwyl dit somer in Suid-Afrika is, is dit winter in die Noordelike Halfrond, soos in Engeland.",
          "A hemisphere is half of the Earth. The Equator divides the Earth into the Northern and Southern Hemispheres. The Greenwich Meridian (and the 180° line on the other side) divides the Earth into the Eastern and Western Hemispheres.\n\nSouth Africa lies in the Southern and the Eastern Hemisphere. This has consequences: when it is summer in South Africa, it is winter in the Northern Hemisphere, as in England.",
        ),
      },
      {
        title: B("Soek 'n plek met koördinate", "Finding a place with coordinates"),
        pic: "compass",
        text: B(
          "Die twee getalle saam is die koördinate. Soek op die kaart die breedtegraad (die ooswes-lyn) en die lengtegraad (die noord-suid-lyn) en kyk waar hulle kruis.\n\nByvoorbeeld: 34° S en 18° O is naby Kaapstad. 30° S en 31° O is naby Durban. As jy ooswaarts beweeg, neem die lengtegraad toe (tot 180° O). As jy suidwaarts van die ewenaar beweeg, neem die suidelike breedtegraad toe.",
          "The two numbers together are the coordinates. Find the latitude (the east–west line) and the longitude (the north–south line) on the map and see where they cross.\n\nFor example: 34° S and 18° E is near Cape Town. 30° S and 31° E is near Durban. If you move east, the longitude increases (up to 180° E). If you move south of the Equator, the south latitude increases.",
        ),
      },
    ],
    asks: [
      Q(1, "Wat is die breedtegraad van die ewenaar?", "What is the latitude of the Equator?", "0°", "0°", ["90°", "180°", "45°"], ["90°", "180°", "45°"], "Die ewenaar is die beginpunt vir breedtegrade.", "The Equator is the starting point for latitude.", "globe-showing-europe-africa"),
      Q(1, "Breedtegrade loop ...", "Lines of latitude run ...", "ooswes, ewewydig aan die ewenaar", "east–west, parallel to the Equator", ["van pool tot pool, soos lemoenskywe", "diagonaal oor die aarde, soos 'n kruis", "net oor see, nooit oor land nie"], ["from pole to pole, like orange slices", "diagonally across the Earth, like a cross", "only over the sea, never over land"], "Breedtegrade is parallelle.", "Lines of latitude are parallels."),
      Q(1, "Lengtegrade loop ...", "Lines of longitude run ...", "van pool tot pool", "from pole to pole", ["ooswes om die aarde", "net deur Afrika", "ewewydig aan die ewenaar"], ["east–west around the Earth", "only through Africa", "parallel to the Equator"], "Lengtegrade (meridiane) verbind die pole.", "Longitude lines (meridians) join the poles."),
      Q(1, "Hoeveel grade is die Noordpool?", "What is the latitude of the North Pole?", "90° noord", "90° north", ["0°", "180° noord", "45° noord"], ["0°", "180° north", "45° north"], "Die pole is 90°.", "The poles are at 90°."),
      Q(2, "Watter lyn verdeel die aarde in die Noordelike en Suidelike Halfrond?", "Which line divides the Earth into the Northern and Southern Hemispheres?", "Die ewenaar", "The Equator", ["Die Greenwich-meridiaan", "Die Noordpool", "Die 180°-lyn"], ["The Greenwich Meridian", "The North Pole", "The 180° line"], "Die ewenaar loop ooswes by 0°.", "The Equator runs east–west at 0°."),
      Q(2, "Die Greenwich-meridiaan is lengtegraad ...", "The Greenwich Meridian is longitude ...", "0°", "0°", ["90°", "180°", "23,5°"], ["90°", "180°", "23,5°"], "Dit is die beginlyn vir lengtegraad.", "It is the starting line for longitude."),
      Q(2, "In watter halfronde lê Suid-Afrika?", "In which hemispheres does South Africa lie?", "Suidelik en Oostelik", "Southern and Eastern", ["Noordelik en Oostelik", "Suidelik en Wes", "Noordelik en Wes"], ["Northern and Eastern", "Southern and Western", "Northern and Western"], "SA is suid van die ewenaar en oos van Greenwich.", "SA is south of the Equator and east of Greenwich."),
      Q(2, "Kaapstad se ligging is ongeveer ...", "Cape Town is at about ...", "34° S, 18° O", "34° S, 18° E", ["34° N, 18° W", "18° S, 34° O", "34° N, 18° O"], ["34° N, 18° W", "18° S, 34° E", "34° N, 18° E"], "Suid van die ewenaar en oos van Greenwich.", "South of the Equator and east of Greenwich."),
      Q(2, "Watter een is die Oostelike Halfrond?", "Which is the Eastern Hemisphere?", "Die helfte oos van die Greenwich-meridiaan", "The half east of the Greenwich Meridian", ["Die helfte van die wêreld noord van die ewenaar", "Die helfte van die wêreld suid van die ewenaar", "Die helfte van die wêreld om die Atlantiese Oseaan"], ["The half of the world north of the Equator", "The half of the world south of the Equator", "The half of the world around the Atlantic Ocean"], "Oos en wes word deur lengtegraad bepaal.", "East and west are decided by longitude."),
      Q(2, "Watter koördinate lyk soos 'n plek in die Noordelike Halfrond?", "Which coordinates are in the Northern Hemisphere?", "40° N, 3° W", "40° N, 3° W", ["40° S, 3° W", "40° S, 3° O", "0°, 0°"], ["40° S, 3° W", "40° S, 3° E", "0°, 0°"], "N beteken noord van die ewenaar.", "N means north of the Equator."),
      Q(3, "Op hierdie koördinate is die plek in die Suidelike Halfrond: 20° N, 10° O; 20° S, 10° O; 20° N, 10° W; 0°, 0°. Watter een?", "One of these places is in the Southern Hemisphere: 20° N 10° E; 20° S 10° E; 20° N 10° W; 0° 0°. Which?", "20° S, 10° O", "20° S, 10° E", ["20° N, 10° O", "20° N, 10° W", "0°, 0°"], ["20° N, 10° E", "20° N, 10° W", "0°, 0°"], "S beteken suid van die ewenaar.", "S means south of the Equator."),
      Q(3, "Johannesburg lê by ongeveer 26° S, 28° O. Hoekom is die suidelike breedtegraad nader aan 0° as Kaapstad s'n (34° S)?", "Johannesburg is at about 26° S, 28° E. Why is its latitude closer to 0° than Cape Town's (34° S)?", "Johannesburg is nader aan die ewenaar", "Johannesburg is closer to the Equator", ["Johannesburg is 'n veel groter stad as Kaapstad", "Johannesburg is aan die kus", "Johannesburg is verder oos"], ["Johannesburg is a much bigger city than Cape Town", "Johannesburg is on the coast", "Johannesburg is further east"], "Kleiner breedtegraad = nader aan die ewenaar.", "A smaller latitude number = closer to the Equator."),
      Q(3, "Watter plek is nader aan die Greenwich-meridiaan: een by 18° O of een by 31° O?", "Which place is closer to the Greenwich Meridian: one at 18° E or one at 31° E?", "Die een by 18° O", "The one at 18° E", ["Die een by 31° O", "Hulle is ewe ver", "Dit kan nie gesê word nie"], ["The one at 31° E", "They are equally far", "It cannot be said"], "Lengtegraad meet die afstand van 0° af.", "Longitude measures distance from 0°."),
      Q(3, "Een graad breedtegraad is ongeveer 111 km. Hoe ver is dit van die ewenaar na 10° S?", "One degree of latitude is about 111 km. How far is it from the Equator to 10° S?", "Ongeveer 1 110 km", "About 1 110 km", ["Ongeveer 111 km", "Ongeveer 11 100 km", "Ongeveer 10 km"], ["About 111 km", "About 11 100 km", "About 10 km"], "10 × 111 = 1 110.", "10 × 111 = 1 110."),
      Q(3, "Wat is die verskil tussen breedtegraad en lengtegraad?", "What is the difference between latitude and longitude?", "Breedtegraad meet noord–suid, lengtegraad oos–wes", "Latitude measures north–south, longitude east–west", ["Breedtegraad word op land gebruik, lengtegraad net op see", "Hulle beteken presies dieselfde, net die name verskil", "Breedtegraad meet hoogte, lengtegraad meet diepte"], ["Latitude is used on land, longitude is used only at sea", "They mean exactly the same, only the names differ", "Latitude measures height, longitude measures depth"], "Twee getalle saam vind enige plek.", "Two numbers together find any place."),
      Q(3, "Eerste getal van koördinate is gewoonlik die ...", "The first number of coordinates is usually the ...", "breedtegraad", "latitude", ["lengtegraad", "hoogte bo seevlak", "afstand in kilometer"], ["longitude", "height above sea level", "distance in kilometres"], "Ons gee breedtegraad eerste, dan lengtegraad.", "We give latitude first, then longitude."),
      Q(4, "Dit is Desember en somer in Suid-Afrika. Watter seisoen is dit dan in Londen (Noordelike Halfrond)?", "If summer in South Africa is in December, what is the season in London (Northern Hemisphere) then?", "Winter", "Winter", ["Somer", "Lente", "Dit is altyd dieselfde"], ["Summer", "Spring", "It is always the same"], "Halfronde het teenoorgestelde seisoene.", "The hemispheres have opposite seasons."),
      Q(4, "'n Skip is by 0°, 0°. Dit vaar 10° suid en 10° oos. Waar is dit nou?", "A ship is at 0°, 0°. It sails 10° south and 10° east. Where is it now?", "10° S, 10° O", "10° S, 10° E", ["10° N, 10° O", "10° S, 10° W", "10° N, 10° W"], ["10° N, 10° E", "10° S, 10° W", "10° N, 10° W"], "Suid gee S, oos gee O.", "South gives S, east gives E."),
      Q(4, "Van Kaapstad (34° S) na die ewenaar is hoeveel kilometer ongeveer, in 'n reguit lyn noordwaarts (1° ≈ 111 km)?", "About how far is it from Cape Town (34° S) straight north to the Equator (1° ≈ 111 km)?", "Ongeveer 3 800 km", "About 3 800 km", ["Ongeveer 340 km", "Ongeveer 1 100 km", "Ongeveer 38 000 km"], ["About 340 km", "About 1 100 km", "About 38 000 km"], "34 × 111 = 3 774, ongeveer 3 800.", "34 × 111 = 3 774, about 3 800."),
      Q(4, "'n Punt op die kaart is by 45° S, 20° O. Lê dit suid van Afrika se suidpunt (ongeveer 35° S)?", "A point on the map is at 45° S, 20° E. Is it south of South Africa's southern tip (about 35° S)?", "Ja, ver suid, in die Suidelike Oseaan", "Yes, far south, in the Southern Ocean", ["Nee, dit is in Namibië, naby die Skeleton Coast", "Nee, dit lê in die stad Kaapstad self", "Ja, dit is op die kus van Antarktika self"], ["No, it is in Namibia, near the Skeleton Coast", "No, it lies in the city of Cape Town itself", "Yes, it is on the coast of Antarctica itself"], "45° S is baie verder suid as Kaap Agulhas, op ongeveer 35° S.", "45° S is much further south than Cape Agulhas, at about 35° S."),
      Q(4, "Waarom het ons twee getalle nodig om 'n plek te vind?", "Why do we need two numbers to find a place?", "'n Breedtegraad alleen is 'n hele sirkel", "A latitude on its own is a whole circle", ["Een getal is te klein om op 'n kaart te pas", "Die aarde het twee kante, voor en agter", "Rekenaars kan net getalle in pare lees"], ["One number is too small to fit on a map", "The Earth has two sides, front and back", "Computers can only read numbers in pairs"], "Net waar die twee lyne kruis, is een plek.", "Only where the two lines cross is there one place."),
      Q(5, "Plek A: 30° S, 31° O. Plek B: 30° S, 18° O. Watter stelling is reg?", "Place A is at 30° S, 31° E. Place B is at 30° S, 18° E. Which is correct?", "A lê oos van B op dieselfde breedtegraad", "A lies east of B on the same latitude", ["A lê noord van B op dieselfde lengtegraad", "A lê suid van B, 13° verder suid", "A en B is presies dieselfde plek"], ["A lies north of B on the same longitude", "A lies south of B, 13° further south", "A and B are exactly the same place"], "Dieselfde breedtegraad = dieselfde ooswes-lyn; groter O = verder oos.", "Same latitude = same east–west line; larger E = further east."),
      Q(5, "Die Noordpool is by 90° N. Waarom word daar nie 'n lengtegraad vir die Noordpool gegee nie?", "The North Pole is at 90° N. Why is no longitude given for it?", "Alle meridiane ontmoet by die pool", "All meridians meet at the pole", ["Dit lê te ver weg", "Die pool lê op die Greenwich-meridiaan", "Lengtegraad is net vir see"], ["It lies too far away", "The pole lies on the Greenwich Meridian", "Longitude is only for the sea"], "By die pole kruis alle lengtegrade.", "At the poles all lines of longitude cross."),
      Q(5, "Jy soek 'n plek by 34° S en 151° O. Dit is op die kaart ver na die oostekant van Afrika. In watter halfrond lê dit, en is dit digter by 0° of by 180° lengte?", "You look for a place at 34° S and 151° E. In which hemispheres does it lie, and is its longitude closer to 0° or to 180°?", "Suidelik en Oostelik, nader aan 180°", "Southern and Eastern, closer to 180°", ["Noordelik en Oostelik, nader aan 0°", "Suidelik en Westelik, nader aan 0°", "Suidelik en Oostelik, effens nader aan 0°"], ["Northern and Eastern, closer to 0°", "Southern and Western, closer to 0°", "Southern and Eastern, a little closer to 0°"], "151 is nader aan 180 as aan 0; dit is naby Sydney in Australië.", "151 is closer to 180 than to 0; it is near Sydney in Australia."),
    ],
  },
  // ───────────── 16 ─────────────
  {
    id: "geo-skaal-atlas",
    title: B("Skaal, afstand en die atlas", "Scale, distance and the atlas"),
    blurb: B("Meet die pad tussen twee stede met 'n liniaal, en lees die atlas soos 'n kenner.", "Measure the distance between two cities with a ruler, and read the atlas like an expert."),
    pic: "straight-ruler",
    ages: ["9-11"],
    caps: [{ grade: 6, term: 1, subject: 'Social Sciences', topic: 'Geography: Map skills, focus World (scale, distance, atlas)' }],
    pages: [
      {
        title: B("Wat is skaal?", "What is scale?"),
        pic: "world-map",
        text: B(
          "'n Kaart is 'n klein prentjie van 'n groot gebied. Die skaal sê hoeveel werklike afstand een sentimeter op die kaart voorstel. Dit kan met woorde geskryf word: \"1 cm stel 100 km voor\".\n\nOp 'n lynskaal is 'n liniaal-agtige lyn onder aan die kaart in dele verdeel, en elke deel gee 'n werklike afstand. Albei maniere sê dieselfde: hoe ver die werklikheid is.",
          "A map is a small picture of a large area. The scale says how much real distance one centimetre on the map stands for. It can be written in words: \"1 cm represents 100 km\".\n\nOn a line scale a ruler-like line at the bottom of the map is divided into parts, and each part gives a real distance. Both ways say the same thing: how far the real world is.",
        ),
      },
      {
        title: B("Afstand meet", "Measuring distance"),
        pic: "straight-ruler",
        diagram: {
          svg: D_SCALE,
          parts: [
            { id: "a", x: 105, y: 70, name: B("Stad A", "City A"), info: B("Een punt. Meet vanaf die middel van die kolletjie.", "One point. Measure from the middle of the dot.") },
            { id: "b", x: 300, y: 135, name: B("Stad B", "City B"), info: B("Die ander punt, waar die liniaal eindig.", "The other point, where the ruler ends.") },
            { id: "line", x: 200, y: 102, name: B("Reguit lyn", "Straight line"), info: B("Die kortste afstand tussen twee plekke op die kaart (\"soos die kraai vlieg\").", "The shortest distance between two places on the map (\"as the crow flies\").") },
            { id: "river", x: 142, y: 100, name: B("Kronkelende rivier", "Winding river"), info: B("Vir kronkelende paaie of riviere gebruik jy 'n tou langs die lyn en meet die tou.", "For winding roads or rivers you lay a string along the line and then measure the string.") },
            { id: "bar", x: 200, y: 231, name: B("Lynskaal", "Line scale"), info: B("Elke swart of wit blok stel 100 km voor.", "Each black or white block stands for 100 km.") },
            { id: "ruler", x: 190, y: 273, name: B("Liniaal", "Ruler"), info: B("Meet die afstand in cm; vermenigvuldig dan met die skaal.", "Measure the distance in cm; then multiply by the scale.") },
          ],
        },
        text: B(
          "Om die reguitlyn-afstand tussen twee stede te kry: (1) meet die afstand op die kaart met 'n liniaal, in sentimeter; (2) vermenigvuldig met die skaal.\n\nVoorbeeld: stad A en B is 5 cm uit mekaar en die skaal is 1 cm = 100 km. Dan is die afstand 5 × 100 = 500 km. Omgekeerd: 800 km op 'n kaart met 1 cm = 100 km is 800 ÷ 100 = 8 cm.",
          "To find the straight-line distance between two cities: (1) measure the distance on the map with a ruler, in centimetres; (2) multiply by the scale.\n\nExample: cities A and B are 5 cm apart and the scale is 1 cm = 100 km. Then the distance is 5 × 100 = 500 km. The other way around: 800 km on a map with 1 cm = 100 km is 800 ÷ 100 = 8 cm.",
        ),
        fun: B("Die reguit afstand tussen Johannesburg en Kaapstad is ongeveer 1 260 km. Op 'n kaart met 1 cm = 100 km sal dit ongeveer 12,6 cm wees.", "The straight-line distance between Johannesburg and Cape Town is about 1 260 km. On a map with 1 cm = 100 km that would be about 12,6 cm."),
      },
      {
        title: B("Groot skaal en klein skaal", "Large scale and small scale"),
        pic: "magnifying-glass-tilted-left",
        text: B(
          "'n Grootskaalse kaart wys 'n klein gebied met baie besonderhede, byvoorbeeld 'n skool: 1 cm = 5 m. 'n Kleinskaalse kaart wys 'n groot gebied met min besonderhede, byvoorbeeld die wêreld: 1 cm = 1 000 km.\n\nOm te onthou: as die getal in die skaal klein is (1 cm = 5 m), is die kaart groot-skaals. As dit groot is (1 cm = 1 000 km), is die kaart klein-skaals.",
          "A large-scale map shows a small area with lots of detail, for example a school: 1 cm = 5 m. A small-scale map shows a large area with little detail, for example the world: 1 cm = 1 000 km.\n\nTo remember: if the number in the scale is small (1 cm = 5 m), the map is large-scale. If it is big (1 cm = 1 000 km), the map is small-scale.",
        ),
      },
      {
        title: B("Die atlas en wêreldrekords", "The atlas and world records"),
        pic: "books",
        text: B(
          "'n Atlas is 'n boek van kaarte. Agter in is 'n indeks: 'n alfabetiese lys van plekname, elk met 'n bladsynommer en 'n roosterverwysing (soos D3). Om Bloemfontein te vind, soek jy dit in die indeks, gaan na die bladsy, en volg die letter en syfer.\n\nIn die atlas vind jy ook rekords: Mount Everest is die hoogste berg (8 849 m), die Stille Oseaan die grootste oseaan, die Sahara die grootste warm woestyn en Rusland die grootste land. Die kleinste land is Vatikaanstad.",
          "An atlas is a book of maps. At the back is an index: an alphabetical list of place names, each with a page number and a grid reference (like D3). To find Bloemfontein you look it up in the index, go to the page, and follow the letter and number.\n\nIn the atlas you also find records: Mount Everest is the highest mountain (8 849 m), the Pacific is the biggest ocean, the Sahara the biggest hot desert and Russia the biggest country. The smallest country is Vatican City.",
        ),
      },
    ],
    asks: [
      Q(1, "Wat sê die skaal van 'n kaart?", "What does the scale of a map tell you?", "Watter werklike afstand 1 cm voorstel", "What real distance 1 cm stands for", ["Hoe oud die kaart is en wie dit geteken het", "Hoeveel mense daar in totaal woon", "Hoe hoog die berge bo seevlak is"], ["How old the map is and who drew it", "How many people live there in total", "How high the mountains are above sea"], "Skaal verbind kaartafstand met werklike afstand.", "Scale links distance on the map to real distance.", "straight-ruler"),
      Q(1, "Waarmee meet jy afstand op 'n kaart?", "What do you use to measure distance on a map?", "'n Liniaal", "A ruler", ["'n Termometer", "'n Kompas alleen", "'n Maatbeker"], ["A thermometer", "A compass alone", "A measuring jug"], "Meet in cm, vermenigvuldig dan met die skaal.", "Measure in cm, then multiply by the scale."),
      Q(1, "Waar in 'n atlas vind jy die bladsy van 'n stad?", "Where in an atlas do you find the page of a city?", "In die indeks agter in", "In the index at the back", ["In die titelblad voor in", "In die kaartsleutel op elke bladsy", "Op die buiteblad van die atlas"], ["On the title page at the front", "In the map key on each page", "On the cover of the atlas"], "Die indeks gee bladsy en roosterverwysing.", "The index gives the page and grid reference."),
      Q(1, "Watter is die hoogste berg ter wêreld?", "Which is the highest mountain in the world?", "Mount Everest", "Mount Everest", ["Kilimandjaro", "Mount Kenya", "Thabana Ntlenyana"], ["Kilimanjaro", "Mount Kenya", "Thabana Ntlenyana"], "Everest is 8 849 m hoog.", "Everest is 8 849 m high."),
      Q(2, "Die skaal is 1 cm = 100 km. Twee stede is 6 cm uitmekaar op die kaart. Hoe ver is hulle werklik?", "The scale is 1 cm = 100 km. Two cities are 6 cm apart on the map. How far apart are they in real life?", "600 km", "600 km", ["60 km", "106 km", "6 000 km"], ["60 km", "106 km", "6 000 km"], "6 × 100 = 600.", "6 × 100 = 600."),
      Q(2, "Die skaal is 1 cm = 50 km. Twee dorpe is 4 cm uitmekaar. Hoe ver is hulle werklik?", "The scale is 1 cm = 50 km. Two towns are 4 cm apart. How far apart are they in real life?", "200 km", "200 km", ["54 km", "45 km", "400 km"], ["54 km", "45 km", "400 km"], "4 × 50 = 200.", "4 × 50 = 200."),
      Q(2, "Wat is groter: 'n grootskaalse of kleinskaalse kaart se gebied?", "Which shows a bigger area: a large-scale or a small-scale map?", "'n Kleinskaalse kaart", "A small-scale map", ["'n Grootskaalse kaart", "Albei dieselfde", "Dit hang van die kleur af"], ["A large-scale map", "Both the same", "It depends on the colour"], "Kleinskaals wys 'n groot gebied met min besonderhede.", "Small-scale shows a big area with little detail."),
      Q(2, "Watter skaal is op 'n kaart van 'n klaskamer waarskynlik?", "Which scale is a map of a classroom probably drawn at?", "1 cm = 1 m", "1 cm = 1 m", ["1 cm = 1 000 km", "1 cm = 100 km", "1 cm = 50 km"], ["1 cm = 1 000 km", "1 cm = 100 km", "1 cm = 50 km"], "Klein plekke het klein skale (grootskaalse kaarte).", "Small places use small scale numbers (large-scale maps)."),
      Q(2, "Wat is die grootste oseaan?", "What is the biggest ocean?", "Die Stille Oseaan", "The Pacific Ocean", ["Die Atlantiese Oseaan", "Die Indiese Oseaan", "Die Noordelike Ysoseaan"], ["The Atlantic Ocean", "The Indian Ocean", "The Arctic Ocean"], "Die Stille Oseaan is groter as al die ander.", "The Pacific is bigger than all the others."),
      Q(2, "Wat is \"D3\" in 'n atlasindeks?", "What is \"D3\" in an atlas index?", "'n Roosterverwysing", "A grid reference", ["'n Telefoonnommer", "'n Hoogte in meter", "'n Kaartskaal in kilometer"], ["A telephone number", "A height in metres", "A map scale in kilometres"], "Letter en syfer wys die blokkie op die bladsy.", "Letter and number show the square on the page."),
      Q(3, "Skaal 1 cm = 200 km. Twee stede is 7,5 cm uitmekaar. Hoe ver is dit?", "Scale 1 cm = 200 km. Two cities are 7,5 cm apart. How far is that?", "1 500 km", "1 500 km", ["1 400 km", "207,5 km", "15 000 km"], ["1 400 km", "207,5 km", "15 000 km"], "7,5 × 200 = 1 500.", "7,5 × 200 = 1 500."),
      Q(3, "Skaal 1 cm = 100 km. Twee stede is 450 km uitmekaar. Hoeveel cm is dit op die kaart?", "Scale 1 cm = 100 km. Two cities are 450 km apart. How many cm is that on the map?", "4,5 cm", "4,5 cm", ["45 cm", "0,45 cm", "5 cm"], ["45 cm", "0,45 cm", "5 cm"], "450 ÷ 100 = 4,5.", "450 ÷ 100 = 4,5."),
      Q(3, "Waarom meet ons vir kronkelende paaie met 'n tou?", "Why do we use a string to measure winding roads?", "'n Tou volg die kurwes; 'n liniaal kan nie", "A string follows the curves; a ruler cannot", ["Tou is baie akkurater as die kaart self", "Kronkels is altyd korter as reguit lyne", "Touwe het eenhede in km daarop gedruk"], ["String is more accurate than the map itself", "Curves are always shorter than straight lines", "Strings have units printed in km on them"], "Gekromde roete is langer as die reguit afstand.", "A curved route is longer than the straight distance."),
      Q(3, "Hoe vergelyk die skale 1 cm = 5 m en 1 cm = 5 km?", "How do the scales 1 cm = 5 m and 1 cm = 5 km compare?", "1 cm = 5 m is groter skaal en wys meer besonderhede", "1 cm = 5 m is the larger scale, showing more detail", ["1 cm = 5 km is groter skaal en wys meer besonderhede", "Hulle is dieselfde skaal en wys dieselfde besonderhede", "1 cm = 5 m wys 'n veel groter gebied as 1 cm = 5 km"], ["1 cm = 5 km is the larger scale, showing more detail", "They are the same scale, showing the same detail", "1 cm = 5 m shows a much bigger area than 1 cm = 5 km"], "Kleiner skaalgetal = groter skaal = meer detail.", "Smaller scale number = larger scale = more detail."),
      Q(3, "Op 'n lynskaal is elke blok 100 km. Die afstand tussen twee dorpe is 3 blokke en 'n halwe blok. Hoeveel km?", "On a line scale each block is 100 km. The distance between two towns is 3 blocks and half a block. How many km?", "350 km", "350 km", ["300 km", "3,5 km", "3 500 km"], ["300 km", "3,5 km", "3 500 km"], "3,5 × 100 = 350.", "3,5 × 100 = 350."),
      Q(3, "Hoe vind jy Bloemfontein in 'n atlas?", "How do you find Bloemfontein in an atlas?", "Soek die naam in die indeks", "Look up the name in the index", ["Blaai tot jy dit raak sien", "Soek die naam op die kaartsleutel", "Meet 12 cm oos van Kaapstad"], ["Page through until you see it", "Look for its name in the map key", "Measure 12 cm east of Cape Town"], "Die indeks is alfabeties.", "The index is alphabetical."),
      Q(4, "Johannesburg–Kaapstad is ongeveer 1 260 km reguit. Watter skaal laat dit ongeveer 12,6 cm wees?", "Johannesburg–Cape Town is about 1 260 km in a straight line. Which scale makes it about 12,6 cm?", "1 cm = 100 km", "1 cm = 100 km", ["1 cm = 10 km", "1 cm = 1 000 km", "1 cm = 50 km"], ["1 cm = 10 km", "1 cm = 1 000 km", "1 cm = 50 km"], "1 260 ÷ 12,6 = 100.", "1 260 ÷ 12,6 = 100."),
      Q(4, "Twee plekke is 3 cm uitmekaar op kaart A (1 cm = 10 km) en 3 cm uitmekaar op kaart B (1 cm = 100 km). Watter stelling is reg?", "Two places are 3 cm apart on map A (1 cm = 10 km) and 3 cm apart on map B (1 cm = 100 km). Which statement is correct?", "Op kaart A is hulle 30 km uitmekaar, op kaart B 300 km", "On map A they are 30 km apart, on map B 300 km", ["Hulle is op albei kaarte 30 km uitmekaar, want albei wys 3 cm", "Hulle is op albei kaarte 300 km uitmekaar, want albei wys 3 cm", "Kaart A se skaal is verkeerd, want die kaarte verskil"], ["They are 30 km apart on both maps, as both show 3 cm", "They are 300 km apart on both maps, as both show 3 cm", "Map A's scale is wrong, because the maps differ"], "3 × 10 = 30 en 3 × 100 = 300.", "3 × 10 = 30 and 3 × 100 = 300."),
      Q(4, "'n Motor ry teen 100 km/h. Die reguitlyn-afstand is 6 cm op 'n kaart met 1 cm = 50 km. Hoe lank sou dit ongeveer neem as die pad reguit was?", "A car travels at 100 km/h. The straight-line distance is 6 cm on a map with 1 cm = 50 km. About how long would it take if the road were straight?", "3 uur", "3 hours", ["30 minute", "6 uur", "12 uur"], ["30 minutes", "6 hours", "12 hours"], "6 × 50 = 300 km; 300 ÷ 100 = 3.", "6 × 50 = 300 km; 300 ÷ 100 = 3."),
      Q(4, "Waarom gee 'n kleinskaalse kaart van Afrika nie die straatnaam in 'n dorp nie?", "Why does a small-scale map of Africa not show street names in a town?", "Daar is nie plek vir soveel detail nie", "There is no room for that much detail", ["Strate bestaan nie in die meeste van Afrika nie", "Dit sou die kaart te groot maak om te druk", "Straatname word deur die dorpe geheim gehou"], ["Streets do not exist in most of Africa", "It would make the map too big to print", "Street names are kept secret by the towns"], "Klein skaal wys groot gebied met min detail.", "Small scale shows a big area with little detail."),
      Q(4, "'n Atlas se indeks sê Kimberley: 45 D3. Wat is dit?", "An atlas index says Kimberley: 45 D3. What does it mean?", "Bladsy 45, blokkie D3", "Page 45, square D3", ["Kimberley is 45 km van D3", "Kimberley het 45 000 mense", "Kimberley is in kaart 3 van reeks D"], ["Kimberley is 45 km from D3", "Kimberley has 45 000 people", "Kimberley is on map 3 of series D"], "Bladsy en roosterverwysing.", "Page and grid reference."),
      Q(5, "Op kaart X is die skaal 1 cm = 20 km. 'n Rivier is 1,2 dm op die kaart. (10 cm = 1 dm.) Hoe lank is die rivier?", "On map X the scale is 1 cm = 20 km. A river measures 1,2 dm on the map. (10 cm = 1 dm.) How long is the river?", "240 km", "240 km", ["24 km", "2 400 km", "21,2 km"], ["24 km", "2 400 km", "21,2 km"], "1,2 dm = 12 cm; 12 × 20 = 240.", "1,2 dm = 12 cm; 12 × 20 = 240."),
      Q(5, "Jy meet 8 cm tussen twee dorpe. Die skaal-lyn toon 4 cm = 120 km. Hoe ver is die dorpe?", "You measure 8 cm between two towns. The line scale shows 4 cm = 120 km. How far apart are the towns?", "240 km", "240 km", ["30 km", "120 km", "480 km"], ["30 km", "120 km", "480 km"], "4 cm = 120 km, so 1 cm = 30 km; 8 × 30 = 240.", "4 cm = 120 km, so 1 cm = 30 km; 8 × 30 = 240."),
      Q(5, "Die kaart is op 1 cm = 100 km. Dit word nou fotokopieer sodat alles twee keer so klein is. Wat is die nuwe skaal, ongeveer?", "A map is at 1 cm = 100 km. It is photocopied so that everything is half the size. What is the new scale?", "1 cm = 200 km", "1 cm = 200 km", ["1 cm = 50 km", "1 cm = 100 km", "1 cm = 20 km"], ["1 cm = 50 km", "1 cm = 100 km", "1 cm = 20 km"], "Alles is half so groot, so 1 cm stel nou twee keer soveel voor. Die lynskaal op die kopie word ook kleiner, so dit bly korrek.", "Everything is half as big, so 1 cm now stands for twice as much. The line scale on the copy shrinks too, so it stays correct."),
    ],
  },
  // ───────────── 17 ─────────────
  {
    id: "geo-handel",
    title: B("Handel: invoer, uitvoer en geld", "Trade: imports, exports and money"),
    blurb: B("Waarom ruil mense dinge, en hoe kom Suid-Afrika se goedere oor die see?", "Why do people trade, and how do South Africa's goods cross the sea?"),
    pic: "ship",
    ages: ["6-8", "9-11"],
    caps: [{ grade: 6, term: 2, subject: 'Social Sciences', topic: 'Geography: Trade (focus South Africa and the world)' }],
    pages: [
      {
        title: B("Ruil en koop", "Swapping and buying"),
        pic: "handshake",
        text: B(
          "Niemand het alles wat hy nodig het nie. 'n Boer het melk maar geen skoene nie; 'n skoenmaker het skoene maar geen melk nie. Hulle kan ruil: melk vir skoene. Dit heet ruilhandel.\n\nRuilhandel is moeilik: die ander persoon moet net dit wil hê wat jy het. Daarom gebruik mense geld. Met geld koop jy wat jy nodig het van enigiemand, en verkoop jy wat jy maak. In Suid-Afrika is die geld die rand.",
          "Nobody has everything they need. A farmer has milk but no shoes; a shoemaker has shoes but no milk. They can swap: milk for shoes. This is called barter.\n\nBarter is hard: the other person must want just what you have. That is why people use money. With money you buy what you need from anyone, and you sell what you make. In South Africa the money is the rand.",
        ),
      },
      {
        title: B("Invoer en uitvoer", "Imports and exports"),
        pic: "ship",
        diagram: {
          svg: D_TRADE,
          parts: [
            { id: "sa", x: 195, y: 100, name: B("Suid-Afrika", "South Africa"), info: B("Verkoop goedere (uitvoer) en koop goedere (invoer).", "Sells goods (exports) and buys goods (imports).") },
            { id: "imp", x: 63, y: 130, name: B("Invoer", "Imports"), info: B("Goedere wat 'n land van ander lande koop en inbring.", "Goods a country buys from other countries and brings in.") },
            { id: "exp", x: 310, y: 168, name: B("Uitvoer", "Exports"), info: B("Goedere wat 'n land verkoop aan ander lande.", "Goods a country sells to other countries.") },
            { id: "incrate", x: 40, y: 213, name: B("Invoerlading", "Imported cargo"), info: B("Byvoorbeeld rou olie, masjiene, rekenaars en medisyne.", "For example crude oil, machines, computers and medicine.") },
            { id: "outcrate", x: 348, y: 105, name: B("Uitvoerlading", "Exported cargo"), info: B("Byvoorbeeld goud, platinum, steenkool, ystererts, sitrusvrugte, wyn en motors.", "For example gold, platinum, coal, iron ore, citrus fruit, wine and cars.") },
            { id: "ship", x: 70, y: 268, name: B("Skip en hawe", "Ship and port"), info: B("Meeste handel gaan per skip deur hawens soos Durban, Richardsbaai en Kaapstad.", "Most trade goes by ship through ports such as Durban, Richards Bay and Cape Town.") },
          ],
        },
        text: B(
          "Lande handel ook met mekaar. Wat 'n land aan ander lande verkoop, heet uitvoer. Wat dit van ander lande koop, heet invoer.\n\nSuid-Afrika voer onder meer goud, platinum, steenkool, ystererts, sitrusvrugte, wyn en motors uit. Dit voer onder meer olie, masjiene, rekenaars en medisyne in. Lande handel omdat hulle verskillende hulpbronne, klimate en vaardighede het. Die meeste handel gaan per skip deur hawens.",
          "Countries trade with each other too. What a country sells to other countries is called exports. What it buys from other countries is called imports.\n\nSouth Africa exports gold, platinum, coal, iron ore, citrus fruit, wine and cars, among other things. It imports oil, machines, computers and medicine, among other things. Countries trade because they have different resources, climates and skills. Most trade goes by ship through ports.",
        ),
        fun: B("Suid-Afrika het geen oliebronne van betekenis nie, so die land koop die meeste van sy petrol en diesel van ander lande.", "South Africa has no significant oil fields, so it buys most of its petrol and diesel from other countries."),
      },
      {
        title: B("Hawens en roetes", "Ports and routes"),
        pic: "motor-boat",
        text: B(
          "'n Hawe is 'n plek waar skepe goedere aflaai en inlaai. Durban het die grootste houerhawe in Suid-Afrika. Richardsbaai in KwaZulu-Natal is die hawe waardeur baie steenkool uitgevoer word, en Saldanhabaai aan die Wes-Kus voer ystererts uit. Kaapstad voer onder meer vrugte uit.\n\nLande sonder kus, soos Botswana en Lesotho, stuur goedere per pad of spoor na die hawens van hul bure.",
          "A port is a place where ships unload and load goods. Durban has South Africa's biggest container port. Richards Bay in KwaZulu-Natal is the port through which a lot of coal is exported, and Saldanha Bay on the West Coast exports iron ore. Cape Town exports fruit, among other things.\n\nLandlocked countries, such as Botswana and Lesotho, send goods by road or rail to their neighbours' ports.",
        ),
      },
      {
        title: B("Geld van ander lande", "Other countries' money"),
        pic: "coin",
        text: B(
          "Ander lande gebruik ander geld: die Verenigde State die dollar, Europa die euro en Brittanje die pond. As Suid-Afrika iets uit die Verenigde State koop, moet rand eers in dollar verander word. Die wisselkoers sê hoeveel rand een dollar kos. Byvoorbeeld: as R18 een dollar koop, kos 'n ding van 10 dollar R180.\n\nAs die rand swakker word en R20 vir een dollar nodig is, kos dieselfde ding R200. Ingevoerde goedere word dan duurder.",
          "Other countries use other money: the United States the dollar, Europe the euro and Britain the pound. When South Africa buys something from the United States, rand must first be changed into dollars. The exchange rate says how many rand one dollar costs. For example: if R18 buys one dollar, something that costs 10 dollars costs R180.\n\nIf the rand becomes weaker and R20 is needed for one dollar, the same thing costs R200. Imported goods then become dearer.",
        ),
      },
      {
        title: B("Handelsvennote", "Trade partners"),
        pic: "world-map",
        text: B(
          "'n Handelsvennoot is 'n land met wie jy gereeld handel dryf. Suid-Afrika se belangrikste vennote verander oor tyd. In onlangse jare was China die grootste enkele handelsvennoot, saam met onder meer die Verenigde State, Duitsland, Indië en die Verenigde Koninkryk. Daar is ook baie handel met bure in die Suider-Afrikaanse Ontwikkelingsgemeenskap (SAOG).\n\nWanneer 'n land meer uitvoer as invoer, het dit 'n handelsoorskot. Wanneer dit meer invoer as uitvoer, is daar 'n handelstekort.",
          "A trade partner is a country you trade with regularly. South Africa's main partners change over time. In recent years China has been the biggest single trade partner, along with the United States, Germany, India and the United Kingdom, among others. There is also a lot of trade with neighbours in the Southern African Development Community (SADC).\n\nWhen a country exports more than it imports it has a trade surplus. When it imports more than it exports there is a trade deficit.",
        ),
      },
    ],
    asks: [
      Q(1, "Wat is ruilhandel?", "What is barter?", "Om goedere sonder geld te ruil", "Swapping goods without using money", ["Om alles by 'n winkel met geld te koop", "Om goedere weg te gooi as hulle oud is", "Om goedere van ander mense te steel"], ["Buying everything with money at a shop", "Throwing goods away when they are old", "Stealing goods from other people"], "By ruilhandel gebruik jy nie geld nie.", "In barter you do not use money."),
      Q(1, "Watter geld gebruik Suid-Afrika?", "Which money does South Africa use?", "Die rand", "The rand", ["Die dollar", "Die euro", "Die pond"], ["The dollar", "The euro", "The pound"], "Die rand is Suid-Afrika se geld.", "The rand is South Africa's money."),
      Q(1, "Goedere wat 'n land aan ander lande verkoop, heet ...", "Goods a country sells to other countries are called ...", "uitvoer", "exports", ["invoer", "ruilings", "afvalgoedere"], ["imports", "swap deals", "waste goods"], "Uit = die land uit.", "Exports go out of the country."),
      Q(1, "Goedere wat 'n land van ander lande koop, heet ...", "Goods a country buys from other countries are called ...", "invoer", "imports", ["uitvoer", "ruil", "gawes"], ["exports", "swaps", "gifts"], "In = die land in.", "Imports come into the country."),
      Q(2, "Wat is een van Suid-Afrika se uitvoere?", "Which one of these is a South African export?", "Goud", "Gold", ["Rou olie", "Rekenaars", "Medisyne"], ["Crude oil", "Computers", "Medicine"], "Goud en platinum is bekende uitvoere; olie moet ingevoer word.", "Gold and platinum are well-known exports; oil has to be imported."),
      Q(2, "Hoekom ruil mense dinge of koop hulle by ander?", "Why do people swap things or buy from others?", "Niemand het alles wat hy nodig het nie", "Nobody has everything they need", ["Omdat hulle in die week verveeld raak", "Omdat ruil goedkoper is as om te groei", "Omdat winkels so mooi uitgestal lyk"], ["Because they get bored during the week", "Because swapping is cheaper than growing", "Because shops look so nicely decorated"], "Verskillende mense maak verskillende dinge.", "Different people make different things."),
      Q(2, "Hoe kom die meeste goedere oor see na ander lande?", "How do most goods cross the sea to other countries?", "Per skip", "By ship", ["Per vliegtuig", "Per trein", "Per motorfiets"], ["By aeroplane", "By train", "By motorbike"], "Skepe dra baie meer en is goedkoper.", "Ships carry much more and are cheaper."),
      Q(2, "Deur watter hawe verlaat baie van Suid-Afrika se steenkool die land?", "Through which port does much of South Africa's coal leave the country?", "Richardsbaai", "Richards Bay", ["Kaapstad", "Saldanhabaai", "Port Nolloth"], ["Cape Town", "Saldanha Bay", "Port Nolloth"], "Richardsbaai in KwaZulu-Natal is die steenkoolhawe; Saldanhabaai voer ystererts uit.", "Richards Bay in KwaZulu-Natal is the coal port; Saldanha Bay exports iron ore."),
      Q(2, "Watter is 'n invoer vir Suid-Afrika?", "Which is an import for South Africa?", "Rekenaars", "Computers", ["Sitrusvrugte", "Platinum", "Steenkool"], ["Citrus fruit", "Platinum", "Coal"], "SA koop baie rekenaars van oorsee.", "SA buys many computers from overseas."),
      Q(2, "Boere ruil 2 sakke mielies vir 1 hoender. Hoeveel sakke vir 3 hoenders?", "A farmer swaps 2 bags of maize for 1 chicken. How many bags for 3 chickens?", "6 sakke", "6 bags", ["3 sakke", "5 sakke", "9 sakke"], ["3 bags", "5 bags", "9 bags"], "3 × 2 = 6.", "3 × 2 = 6."),
      Q(3, "Hoekom is ruilhandel soms moeilik?", "Why is barter sometimes difficult?", "Die ander een moet jou goedere wil hê", "The other person must want your goods", ["Daar is te veel geld in die winkels", "Goedere is altyd te swaar om ver te dra", "Ruil is in die meeste lande onwettig"], ["There is too much money in the shops", "Goods are always too heavy to carry far", "Swapping is illegal in most countries"], "Geld los die probleem op.", "Money solves the problem."),
      Q(3, "Suid-Afrika het byna geen olie nie. Wat volg?", "South Africa has almost no oil. What follows?", "Dit moet olie invoer", "It must import oil", ["Dit moet olie uitvoer", "Dit hoef geen petrol te gebruik nie", "Dit kan olie by die see maak"], ["It must export oil", "It does not need to use petrol", "It can make oil at the sea"], "Wat ons nie het nie, koop ons.", "What we do not have, we buy."),
      Q(3, "Waarom is handel tussen lande belangrik?", "Why is trade between countries important?", "Lande het verskillende hulpbronne en vaardighede", "Countries have different resources and skills", ["Alle lande het presies dieselfde dinge", "Lande hoef self niks te maak nie", "Dit verminder die aantal skepe wat op see nodig is"], ["All countries have exactly the same things", "Countries do not have to make anything themselves", "It reduces the number of ships needed at sea"], "Elke land maak wat dit goed kan.", "Each country makes what it does well."),
      Q(3, "Wat is 'n handelsvennoot?", "What is a trade partner?", "'n Land met wie jy gereeld handel dryf", "A country you trade with regularly", ["'n Skip wat goedere oorsee vervoer", "'n Winkel wat ingevoerde goedere verkoop", "'n Mark waar mense dinge ruil"], ["A ship that carries goods overseas", "A shop that sells imported goods", "A market where people swap things"], "Vennoot = maat in handel.", "Partner = trading mate."),
      Q(3, "'n Land het meer uitvoer as invoer. Dit het 'n ...", "A country exports more than it imports. It has a ...", "handelsoorskot", "trade surplus", ["handelstekort", "ruilhandel, ruil sonder geld", "perfek gelyke handel"], ["trade deficit", "barter, swapping goods", "perfectly equal trade"], "Oorskot = oorbly.", "Surplus = left over."),
      Q(3, "Waarom het lande aan see hawens nodig?", "Why do coastal countries need ports?", "Om skepe te laat aandoen en te laai", "To let ships dock and load goods", ["Om vis vir die markte te vang", "Om sout uit seewater te maak", "Om strande vir vakansiegangers te hê"], ["To catch fish for the markets", "To make salt from sea water", "To have beaches for holidaymakers"], "Hawens is die poorte vir see-handel.", "Ports are the gateways for sea trade."),
      Q(4, "Suid-Afrika het in 'n jaar R100 miljard se goedere uitgevoer en R90 miljard ingevoer. Wat is die handelsbalans?", "In one year South Africa exported R100 billion of goods and imported R90 billion. What is the trade balance?", "'n Oorskot van R10 miljard", "A surplus of R10 billion", ["'n Tekort van R10 miljard", "'n Oorskot van R190 miljard", "R0, want uitvoer is gelyk aan invoer"], ["A deficit of R10 billion", "A surplus of R190 billion", "R0, as exports equal imports"], "100 − 90 = 10; uitvoer is meer.", "100 − 90 = 10; exports are more."),
      Q(4, "Botswana het geen kus nie. Hoe voer dit goedere deur die see uit?", "Botswana has no coast. How can it export goods across the sea?", "Deur ander lande se hawens", "Through other countries' ports", ["Dit kan niks oor die see uitvoer nie", "Dit grawe 'n eie hawe in die Kalahari", "Dit stuur goedere met die wind in ballonne"], ["It cannot export anything across the sea", "It digs its own port in the Kalahari", "It sends goods on the wind in balloons"], "Land-ingeslote lande vervoer goedere per pad of spoor na kuste.", "Landlocked countries move goods by road or rail to coasts."),
      Q(4, "Boer A het 12 kg tamaties, boer B het 4 hoenders. Hulle ruil teen 3 kg tamaties vir 1 hoender. Hoeveel hoenders kry boer A?", "Farmer A has 12 kg of tomatoes, farmer B has 4 chickens. They swap at 3 kg of tomatoes for 1 chicken. How many chickens does farmer A get?", "4 hoenders", "4 chickens", ["3 hoenders", "9 hoenders", "36 hoenders"], ["3 chickens", "9 chickens", "36 chickens"], "12 ÷ 3 = 4.", "12 ÷ 3 = 4."),
      Q(4, "Hoekom is dit nuttig om ook goedere in te voer wat Suid-Afrika self kan maak?", "Why might a country import some goods it could make itself?", "Dit kan dalk goedkoper of beter van elders kom", "They may be cheaper or better from elsewhere", ["Omdat dit onwettig is om dit self in die land te maak", "Omdat dit nie op die rakke in winkels pas nie", "Omdat dit altyd swaarder is om te dra"], ["Because it is illegal to make them yourself", "Because they do not fit on the shelves in shops", "Because they are always heavier to carry"], "Lande koop waar die prys of gehalte die beste is.", "Countries buy where the price or quality is best."),
      Q(4, "Watter een kan SA nie maklik uitvoer nie omdat hy dit nie het nie?", "Which one can South Africa not easily export because it does not have it?", "Rou olie uit die grond", "Crude oil from the ground", ["Steenkool uit Mpumalanga", "Sitrusvrugte uit Limpopo", "Goud uit die Witwatersrand"], ["Coal from Mpumalanga", "Citrus fruit from Limpopo", "Gold from the Witwatersrand"], "SA het min olie.", "SA has little oil."),
      Q(5, "'n Land verkoop 100 000 ton koper teen R50 000 per ton. Die prys val na R25 000 per ton. Hy verkoop dieselfde ton. Hoeveel minder verdien dit?", "A country sells 100 000 tonnes of copper at R50 000 per tonne. The price falls to R25 000 per tonne. It sells the same tonnes. How much less does it earn?", "R2,5 miljard", "R2,5 billion", ["R25 000", "R5 miljard", "R125 miljoen"], ["R25 000", "R5 billion", "R125 million"], "Eers: 100 000 × 50 000 = R5 miljard. Daarna: 100 000 × 25 000 = R2,5 miljard. Verskil: R2,5 miljard.", "Before: 100 000 × 50 000 = R5 billion. After: 100 000 × 25 000 = R2,5 billion. Difference: R2,5 billion."),
      Q(5, "Waarom kan 'n land wat net een ding uitvoer (soos steenkool) in die moeilikheid kom?", "Why can a country that exports only one thing (such as coal) get into trouble?", "As die prys daal, verloor dit sy inkomste", "If the price falls, it loses its income", ["Dit word swaarder en kos meer om te dra", "Skepe kan nie net een soort ding dra nie", "Dit sou veels te veel hawens daarvoor nodig hê"], ["It gets heavier and costs more to carry", "Ships cannot carry only one kind of thing", "It would need far too many ports for that"], "Baie verskillende produkte maak 'n land veiliger.", "Many different products make a country safer."),
      Q(5, "Die rand word minder werd teenoor die dollar. Wat gebeur met die prys van ingevoerde petrol in rand?", "The rand becomes worth less against the dollar. What happens to the price of imported petrol in rand?", "Dit styg, want ons betaal meer rand per dollar", "It rises, as we pay more rand per dollar", ["Dit daal, want die rand koop meer dollars", "Dit bly altyd dieselfde, wat die rand ook doen", "Dit word gratis, want die rand is swakker"], ["It falls, because the rand buys more dollars", "It always stays the same, whatever the rand does", "It becomes free, because the rand is weaker"], "Hoe meer rand vir een dollar, hoe duurder die invoer.", "The more rand for one dollar, the dearer the import."),
    ],
  },
  // ───────────── 18 ─────────────
  {
    id: "geo-grondstowwe-waarde",
    title: B("Grondstowwe, vervaardigde goedere en waarde", "Raw materials, manufactured goods and value"),
    blurb: B("Van kakaoboon tot sjokoladeblok: waar word die geld gemaak?", "From cocoa bean to chocolate bar: where is the money made?"),
    pic: "chocolate-bar",
    ages: ["9-11"],
    caps: [{ grade: 6, term: 2, subject: 'Social Sciences', topic: 'Geography: Trade (raw materials, manufactured goods and value)' }],
    pages: [
      {
        title: B("Grondstowwe en vervaardigde goedere", "Raw materials and manufactured goods"),
        pic: "ear-of-corn",
        text: B(
          "'n Grondstof is iets wat uit die natuur kom en nog nie verwerk is nie: kakaobone, goudertse, katoen, hout, wol, suikerriet. Hulle word primêre produkte genoem omdat dit eerste kom.\n\nVervaardigde goedere (sekondêre produkte) word in fabrieke uit grondstowwe gemaak: sjokolade, juweliersware, T-hemde, staal, meubels. Die proses om iets te vervaardig, heet vervaardiging.\n\nDiens is ook 'n deel van die ekonomie: onderwysers, dokters, drywers en winkeliers verkoop hul vaardighede, nie 'n ding nie.",
          "A raw material is something that comes from nature and has not yet been processed: cocoa beans, gold ore, cotton, wood, wool, sugar cane. They are called primary products because they come first.\n\nManufactured goods (secondary products) are made from raw materials in factories: chocolate, jewellery, T-shirts, steel, furniture. The process of making something is called manufacturing.\n\nServices are also part of the economy: teachers, doctors, drivers and shopkeepers sell their skills, not a thing.",
        ),
      },
      {
        title: B("Waarde word bygevoeg", "Value is added"),
        pic: "factory",
        text: B(
          "Elke stap verander die ding en maak dit meer werd. Dit heet waardetoevoeging. 'n Kakaoboer pluk peule en droog die bone. 'n Fabriek maal die bone, meng dit met suiker en melk en vorm sjokolade. 'n Winkel verkoop die blokkie aan jou.\n\nDie ruwe boon is min werd; die sjokoladeblok baie meer. Dieselfde met goud: ongesuiwerde goudert is minder werd as goud wat in 'n ring gemaak is.",
          "Every step changes the thing and makes it worth more. This is called adding value. A cocoa farmer picks the pods and dries the beans. A factory grinds the beans, mixes them with sugar and milk and shapes chocolate. A shop sells the bar to you.\n\nThe raw bean is worth little; the chocolate bar much more. It is the same with gold: raw gold ore is worth less than gold made into a ring.",
        ),
      },
      {
        title: B("Van goudert tot ring", "From gold ore to a ring"),
        pic: "ring",
        text: B(
          "Goud begin as erts: rots met klein deeltjies goud daarin. Die myn haal die erts uit die grond. Dan word die rots fyn gemaal en die goud word uitgehaal en gesmelt. Suiwer goud word in staafies gegiet. 'n Juwelier maak daarvan 'n ring, wat in 'n winkel verkoop word.\n\nElke skakel in hierdie ketting (myn, smelter, juwelier, winkel) het werkers, masjiene en koste. Hoe verder die produk van die grondstof af kom, hoe meer werk is daarin, en hoe meer is dit werd.",
          "Gold begins as ore: rock with tiny particles of gold in it. The mine takes the ore out of the ground. Then the rock is ground fine and the gold is taken out and melted. Pure gold is poured into bars. A jeweller makes a ring from it, which is sold in a shop.\n\nEvery link in this chain (mine, smelter, jeweller, shop) has workers, machines and costs. The further the product gets from the raw material, the more work is in it, and the more it is worth.",
        ),
      },
      {
        title: B("Wie kry die geld?", "Who gets the money?"),
        pic: "bar-chart",
        diagram: {
          svg: D_VALUE,
          parts: [
            { id: "beans", x: 100, y: 253, name: B("Kakaobone (grondstof)", "Cocoa beans (raw material)"), info: B("Voorbeeld: die bone vir een blokkie kos ongeveer R2. Die boer kry min.", "Example: the beans for one bar cost about R2. The farmer gets little.") },
            { id: "factory", x: 200, y: 215, name: B("Sjokolade by die fabriek", "Chocolate at the factory"), info: B("Voorbeeld: die blokkie word teen ongeveer R14 uit die fabriek verkoop. Die waarde het gegroei.", "Example: the bar leaves the factory at about R14. The value has grown.") },
            { id: "shop", x: 300, y: 155, name: B("In die winkel", "In the shop"), info: B("Voorbeeld: die winkel verkoop dit vir R30, met koste vir vervoer, verpakking en winkelhuur.", "Example: the shop sells it for R30, with costs for transport, packaging and shop rent.") },
            { id: "up1", x: 136, y: 150, name: B("Waarde bygevoeg", "Value added"), info: B("Elke stap verhoog die prys.", "Each step raises the price.") },
            { id: "axis", x: 40, y: 140, name: B("Prys-as", "Price axis"), info: B("Hoe hoër die staaf, hoe meer is die ding werd (voorbeeldsyfers, nie presies nie).", "The taller the bar, the more the thing is worth (example figures, not exact).") },
          ],
        },
        text: B(
          "Kyk na die grafiek: die voorbeeldkoste van die kakaobone in een blokkie is R2. Die fabriek verkoop die blokkie vir R14, die winkel vir R30. Die waarde het met R12 en toe nog R16 toegeneem.\n\nDie meeste geld word gewoonlik gemaak waar die produk vervaardig en verkoop word, nie waar die grondstof groei nie. Daarom wil baie lande, ook Suid-Afrika, hul minerale self verwerk eerder as om net ertse uit te voer. Dit heet beneficiasie.",
          "Look at the graph: the example cost of the cocoa beans in one bar is R2. The factory sells the bar for R14, the shop for R30. The value rose by R12 and then by another R16.\n\nMost of the money is usually made where the product is manufactured and sold, not where the raw material grows. That is why many countries, South Africa too, want to process their minerals themselves instead of only exporting ores. This is called beneficiation.",
        ),
        fun: B("Kakaobome groei net in warm, nat lande naby die ewenaar, soos Ghana en Ivoorkus. Die meeste sjokolade word ver van daar gemaak.", "Cocoa trees grow only in hot, wet countries near the Equator, such as Ghana and Côte d'Ivoire. Most chocolate is made far away."),
      },
    ],
    asks: [
      Q(1, "Watter een is 'n grondstof?", "Which one is a raw material?", "Kakaobone", "Cocoa beans", ["Sjokolade", "'n Gouden ring", "'n T-hemp"], ["Chocolate", "A gold ring", "A T-shirt"], "Boontjies kom reguit uit die natuur.", "Beans come straight from nature."),
      Q(1, "Watter een is 'n vervaardigde produk?", "Which is a manufactured product?", "'n T-hemp", "A T-shirt", ["Katoen aan die plant", "Goudert", "Hout in 'n boom"], ["Cotton on the plant", "Gold ore", "Wood in a tree"], "'n T-hemp word in 'n fabriek van katoen gemaak.", "A T-shirt is made in a factory from cotton."),
      Q(1, "Wie verkoop 'n diens?", "Who sells a service?", "'n Onderwyser", "A teacher", ["'n Mielieboer", "'n Goudgrawer", "'n Wolskaapboer"], ["A maize farmer", "A gold digger", "A wool farmer"], "Mense wat hul vaardigheid verkoop, lewer 'n diens.", "People who sell a skill provide a service."),
      Q(1, "Wat beteken waarde byvoeg?", "What does adding value mean?", "Dit meer werd maak deur dit te verwerk", "Making it worth more by processing it", ["Iets weggooi nadat jy dit gebruik het", "Iets goedkoper vir die koper maak", "Iets in 'n geslote kas wegbêre en toesluit"], ["Throwing something away after using it", "Making something cheaper for the buyer", "Putting something away in a locked cupboard"], "Elke stap in die ketting verhoog die prys.", "Each step in the chain raises the price."),
      Q(2, "Wat is die volgorde: sjokolade verkoop in winkel, kakao gepluk, sjokolade in fabriek gemaak?", "What is the order: chocolate sold in a shop, cocoa picked, chocolate made in a factory?", "Kakao gepluk, sjokolade gemaak, sjokolade verkoop", "Cocoa picked, chocolate made, chocolate sold", ["Sjokolade gemaak, kakao gepluk, sjokolade verkoop", "Sjokolade verkoop, kakao gepluk, sjokolade gemaak", "Sjokolade gemaak, sjokolade verkoop, kakao gepluk"], ["Chocolate made, cocoa picked, chocolate sold", "Chocolate sold, cocoa picked, chocolate made", "Chocolate made, chocolate sold, cocoa picked"], "Eers die grondstof, dan die fabriek, dan die winkel.", "First the raw material, then the factory, then the shop."),
      Q(2, "Wat is vervaardiging?", "What is manufacturing?", "Dinge uit grondstowwe maak", "Making things from raw materials", ["Dinge in winkels en markte verkoop", "Dinge op plase en in tuine plant", "Dinge vir ander dinge ruil"], ["Selling things in shops and markets", "Growing things on farms and in gardens", "Swapping things for other things"], "Vervaardiging is om grondstowwe te verwerk.", "Manufacturing is processing raw materials."),
      Q(2, "Watter een is NIE 'n grondstof nie?", "Which one is NOT a raw material?", "Staal", "Steel", ["Ystererts", "Katoen", "Hout"], ["Iron ore", "Cotton", "Wood"], "Staal word in 'n fabriek van ystererts gemaak.", "Steel is made in a factory from iron ore."),
      Q(2, "Goudert word in 'n ring verander. Wat het gebeur?", "Gold ore is made into a ring. What has happened?", "Waarde is bygevoeg", "Value has been added", ["Dit het goedkoper geword", "Dit het in 'n grondstof verander", "Dit het sy waarde verloor"], ["It became cheaper", "It turned into a raw material", "It lost its value"], "Smelt, suiwer en vorm maak dit meer werd.", "Smelting, refining and shaping make it worth more.", "ring"),
      Q(2, "'n Winkelier verkoop 'n diens of 'n produk?", "Does a shopkeeper mainly sell a service or a product?", "Albei: produkte en 'n diens", "Both: products and a service", ["Net grondstowwe van plase", "Niks, die fabriek doen die verkoop", "Net vervaardigde goedere aan fabrieke"], ["Only raw materials from farms", "Nothing, the factory does the selling", "Only manufactured goods to factories"], "Handel is ook 'n diens.", "Trade is also a service.", "shopping-cart"),
      Q(2, "Wol van 'n skaap is ...", "Wool from a sheep is ...", "'n grondstof", "a raw material", ["'n vervaardigde produk", "'n diens", "'n masjien"], ["a manufactured product", "a service", "a machine"], "Dit kom van die skaap; dit is nog nie verwerk nie.", "It comes from the sheep; it has not been processed yet."),
      Q(3, "In die voorbeeld kos die bone R2 en die blokkie in die winkel R30. Hoeveel meer is die blokkie werd?", "In the example the beans cost R2 and the bar in the shop R30. How much more is the bar worth?", "R28", "R28", ["R2", "R32", "R15"], ["R2", "R32", "R15"], "30 − 2 = 28.", "30 − 2 = 28."),
      Q(3, "Die blokkie verlaat die fabriek teen R14 en die winkel verkoop dit vir R30. Hoeveel waarde het die winkel bygevoeg?", "The bar leaves the factory at R14 and the shop sells it for R30. How much value did the shop add?", "R16", "R16", ["R14", "R30", "R44"], ["R14", "R30", "R44"], "30 − 14 = 16.", "30 − 14 = 16."),
      Q(3, "Hoekom verkoop 'n land liewer vervaardigde goedere as net grondstowwe?", "Why might a country prefer to sell manufactured goods rather than only raw materials?", "Vervaardigde goedere verdien meer en skep werk", "Manufactured goods earn more and create jobs", ["Grondstowwe is gevaarlik om te vervoer", "Dit is verbode om grondstowwe oorsee te verkoop", "Vervaardigde goedere is altyd goedkoper om te maak"], ["Raw materials are dangerous to transport", "It is forbidden to sell raw materials abroad", "Manufactured goods are always cheaper to make"], "Fabrieke gee werk en hoër inkomste.", "Factories give work and higher income."),
      Q(3, "Die verwerking van minerale in Suid-Afrika self eerder as om dit as ertse uit te voer, heet ...", "Processing minerals in South Africa rather than exporting them as ores is called ...", "beneficiasie", "beneficiation", ["invoer van erts", "ruilhandel sonder geld", "mynbou van erts"], ["importing ores", "barter without money", "mining the ore"], "Beneficiasie = waarde plaaslik byvoeg.", "Beneficiation = adding value locally."),
      Q(3, "Katoen word tot gare, stof en dan T-hemde. Hoeveel stappe is verwerking?", "Cotton becomes thread, then cloth, then T-shirts. How many processing steps are there after the raw cotton?", "3", "3", ["1", "2", "4"], ["1", "2", "4"], "Gare, stof, T-hemp: drie stappe.", "Thread, cloth, T-shirt: three steps."),
      Q(3, "Wat is 'n primêre produk?", "What is a primary product?", "'n Grondstof uit die natuur", "A raw material from nature", ["'n Eindproduk uit 'n fabriek", "'n Diens wat 'n winkel aan kliënte lewer", "'n Gedrukte kaart of atlasbladsy"], ["A finished product from a factory", "A service that a shop gives customers", "A printed map or atlas page"], "Primêr beteken eerste.", "Primary means first."),
      Q(4, "Die blokkie se grondstowwe kos R2 en dit word verkoop vir R30. Hoeveel keer meer?", "The bar's raw materials cost R2 and it sells for R30. How many times more is that?", "15 keer", "15 times", ["2 keer", "14 keer", "28 keer"], ["2 times", "14 times", "28 times"], "30 ÷ 2 = 15.", "30 ÷ 2 = 15."),
      Q(4, "'n Land voer net goudert uit en voer juweliersware in. Wat is die probleem?", "A country exports only gold ore and imports jewellery. What is the problem?", "Dit verkoop goedkoop, koop duur terug", "It sells cheaply, buys back dearly", ["Dit verdien te veel en kan dit nie spandeer nie", "Dit het te veel myne vir sy mense", "Dit het te min skepe om die goud te dra"], ["It earns too much and cannot spend it", "It has too many mines for its people", "It has too few ships to carry the gold"], "Waarde word elders bygevoeg.", "The value is added elsewhere."),
      Q(4, "Waarom kan 'n kakaoboer min geld uit 'n sjokoladeblokkie kry, al is dit R30 in die winkel?", "Why can a cocoa farmer get little money from a chocolate bar, even though it costs R30 in the shop?", "Die prys betaal meestal vir die fabriek en winkel", "The price mostly pays for the factory and shop", ["Die boer weier om geld vir kakao te neem", "Kakao is gratis, want dit groei wild in die woude", "Die winkel hou al die geld vir homself"], ["The farmer refuses to take money for cocoa", "Cocoa is free, as it grows wild in the forest", "The shop keeps all the money for itself"], "Baie stappe deel die prys.", "Many steps share the price."),
      Q(4, "Watter een is 'n sekondêre produk?", "Which is a secondary product?", "Staal", "Steel", ["Ystererts", "Steenkool in die grond", "Reën"], ["Iron ore", "Coal in the ground", "Rain"], "Sekondêr = in 'n fabriek gemaak.", "Secondary = made in a factory."),
      Q(4, "'n Fabriek maak T-hemde teen R40 elk (koste R25). Hoeveel wins per 100 T-hemde?", "A factory makes T-shirts selling at R40 each (cost R25). How much profit on 100 T-shirts?", "R1 500", "R1 500", ["R15", "R2 500", "R4 000"], ["R15", "R2 500", "R4 000"], "40 − 25 = 15 per hemp; 15 × 100 = 1 500.", "40 − 25 = 15 per shirt; 15 × 100 = 1 500."),
      Q(5, "Verbeeld: grondstof R10, fabriek-prys R25, winkelprys R40. By watter stap is die toename in rand die grootste en hoeveel?", "Imagine: raw material R10, factory price R25, shop price R40. At which step is the increase in rand the biggest, and how much?", "Fabriek en winkel albei R15", "Factory and shop both R15", ["Fabriek, met R25 bygevoeg", "Winkel, met R40 bygevoeg", "Grondstof, met R10 bygevoeg"], ["Factory, with R25 added", "Shop, with R40 added", "Raw material, with R10 added"], "25 − 10 = 15 en 40 − 25 = 15.", "25 − 10 = 15 and 40 − 25 = 15."),
      Q(5, "Hoekom kan beneficiasie vir Suid-Afrika help om werk te skep?", "How can beneficiation help South Africa create jobs?", "Fabrieke vir verwerking het werkers nodig", "Processing factories need workers", ["Minder myne beteken minder mense kry werk", "Dit stuur werkers oorsee om daar te werk", "Dit maak die minerale weer hernubaar"], ["Fewer mines mean fewer people get jobs", "It sends the workers overseas to work", "It makes the minerals renewable again"], "Verwerking binne die land beteken meer werk daar.", "Processing in the country means more work there."),
      Q(5, "Platinum word in motors se uitlaat gebruik. Watter stelling beskryf die waardeketting van erts tot motor die beste?", "Platinum is used in cars' exhausts. Which statement describes the value chain best?", "Elke stap voeg waarde by, van erts tot motor", "Each step adds value, from ore to car", ["Net die myn voeg waarde by die platinum", "Die klaar motor is minder werd as die erts", "Niks word bygevoeg nadat die erts gemyn is nie"], ["Only the mine adds any value to the platinum", "The finished car is worth less than the ore", "Nothing is added after the ore is mined"], "Elke skakel in die ketting dra by.", "Every link in the chain contributes."),
      Q(5, "Waarom is dit nie genoeg om net hoe duurder die winkel se prys is, te kyk om te sê wie die meeste wins maak nie?", "Why is looking at the shop price not enough to say who makes the most profit?", "Elke skakel het sy eie koste en wins", "Every link has its own costs and profit", ["Prys en wins is altyd dieselfde ding", "Winkels maak nooit wins op wat hulle verkoop nie", "Fabrieke het glad geen koste om te betaal nie"], ["Price and profit are always the same thing", "Shops never make a profit on what they sell", "Factories have no costs to pay at all"], "Wins = verkoopprys min koste.", "Profit = selling price minus costs."),
    ],
  },
];
