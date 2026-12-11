// Life skills for ages 6–8 (Grades 1–3), part 2: public and road safety, disasters, friends, feelings,
// rights, weather and seasons, food. Short pages, big pictures, short questions (the voice reads them aloud).
import { B, type Ask, type Both, type Diagram, type Unit } from './kit';

/** 'af|en' → Both */
const t = (s: string): Both => {
  const [af, en] = s.split('|');
  return B(af, en);
};
/** a short ask: hardness, question, right answer, three wrong answers, why, optional picture; every text as 'af|en' */
const k = (hard: Ask['hard'], q: string, a: string, w1: string, w2: string, w3: string, why: string, pic?: string): Ask => ({
  q: t(q), a: t(a), wrong: [t(w1), t(w2), t(w3)], why: t(why), hard, ...(pic ? { pic } : {}),
});

const S = 'stroke="#333" stroke-width="2"';

// ---------- diagrams ----------
const SIGNS = `
<rect x="0" y="0" width="400" height="300" fill="#f4f1e8"/>
<circle cx="110" cy="80" r="52" fill="#f4a6a6" ${S}/>
<rect x="76" y="72" width="68" height="16" rx="3" fill="#fff" ${S}/>
<polygon points="290,30 345,122 235,122" fill="#ffe98a" ${S} stroke-linejoin="round"/>
<polygon points="296,54 276,88 289,88 282,114 306,78 292,78" fill="#333"/>
<polygon points="110,160 165,215 110,270 55,215" fill="#d9f2d0" ${S} stroke-linejoin="round"/>
<line x1="88" y1="219" x2="132" y2="239" ${S} stroke-width="4"/>
<line x1="132" y1="219" x2="88" y2="239" ${S} stroke-width="4"/>
<circle cx="110" cy="207" r="16" fill="#fff" ${S}/>
<rect x="102" y="221" width="16" height="9" rx="2" fill="#fff" ${S}/>
<circle cx="104" cy="205" r="3.5" fill="#333"/><circle cx="116" cy="205" r="3.5" fill="#333"/>
<polygon points="290,160 345,215 290,270 235,215" fill="#ffd7b5" ${S} stroke-linejoin="round"/>
<path d="M290 187 C310 207 312 225 302 239 C296 247 284 247 278 239 C268 225 276 211 284 207 C284 215 288 219 292 215 C294 205 292 195 290 187 Z" fill="#ff8a3d" ${S}/>
`;

const TRAFFIC = `
<rect x="0" y="0" width="400" height="300" fill="#dff1ff"/>
<rect x="10" y="20" width="120" height="270" rx="10" fill="#e8e0d0" ${S}/>
<circle cx="70" cy="120" r="16" fill="#f5cba7" ${S}/>
<rect x="52" y="138" width="36" height="56" rx="12" fill="#7fb3ff" ${S}/>
<line x1="60" y1="194" x2="58" y2="240" ${S} stroke-width="5"/><line x1="80" y1="194" x2="82" y2="240" ${S} stroke-width="5"/>
<rect x="150" y="20" width="100" height="270" rx="20" fill="#d6d6d6" ${S}/>
<circle cx="200" cy="75" r="30" fill="#f26a6a" ${S}/>
<circle cx="200" cy="155" r="30" fill="#ffb84d" ${S}/>
<circle cx="200" cy="235" r="30" fill="#6cd58a" ${S}/>
<rect x="270" y="20" width="120" height="270" fill="#bdbdbd" ${S}/>
<rect x="288" y="40" width="84" height="24" fill="#fff"/><rect x="288" y="84" width="84" height="24" fill="#fff"/>
<rect x="288" y="128" width="84" height="24" fill="#fff"/><rect x="288" y="172" width="84" height="24" fill="#fff"/>
<rect x="288" y="216" width="84" height="24" fill="#fff"/>
`;

const SEASONS = `
<rect x="0" y="0" width="400" height="300" fill="#f7f7f2"/>
<path d="M200 150 L200 25 A125 125 0 0 1 325 150 Z" fill="#ffe27a" ${S}/>
<path d="M200 150 L325 150 A125 125 0 0 1 200 275 Z" fill="#ffc48a" ${S}/>
<path d="M200 150 L200 275 A125 125 0 0 1 75 150 Z" fill="#bcd8f5" ${S}/>
<path d="M200 150 L75 150 A125 125 0 0 1 200 25 Z" fill="#bfe8b8" ${S}/>
<circle cx="200" cy="150" r="20" fill="#fff" ${S}/>
<circle cx="268" cy="88" r="17" fill="#ffb300" ${S}/>
<g stroke="#ffb300" stroke-width="4"><line x1="268" y1="60" x2="268" y2="66"/><line x1="296" y1="88" x2="290" y2="88"/><line x1="240" y1="88" x2="246" y2="88"/><line x1="288" y1="68" x2="284" y2="72"/><line x1="248" y1="68" x2="252" y2="72"/></g>
<ellipse cx="270" cy="212" rx="22" ry="12" transform="rotate(-35 270 212)" fill="#d9782d" ${S}/>
<line x1="256" y1="224" x2="246" y2="236" ${S}/>
<ellipse cx="118" cy="205" rx="26" ry="13" fill="#fff" ${S}/><ellipse cx="136" cy="215" rx="20" ry="11" fill="#fff" ${S}/>
<line x1="108" y1="232" x2="104" y2="244" stroke="#3b7dd8" stroke-width="4"/><line x1="124" y1="232" x2="120" y2="244" stroke="#3b7dd8" stroke-width="4"/><line x1="140" y1="232" x2="136" y2="244" stroke="#3b7dd8" stroke-width="4"/>
<g ${S}><circle cx="118" cy="68" r="9" fill="#fff"/><circle cx="132" cy="82" r="9" fill="#fff"/><circle cx="118" cy="96" r="9" fill="#fff"/><circle cx="104" cy="82" r="9" fill="#fff"/></g>
<circle cx="118" cy="82" r="7" fill="#ffb300" ${S}/>
`;

const PLATE = `
<rect x="0" y="0" width="400" height="300" fill="#f7f1e6"/>
<circle cx="200" cy="150" r="136" fill="#fff" ${S}/>
<path d="M200 150 L200 52 A98 98 0 0 0 102 150 Z" fill="#cdeccd" ${S}/>
<path d="M200 150 L200 52 A98 98 0 0 1 298 150 Z" fill="#fde9b0" ${S}/>
<path d="M200 150 L298 150 A98 98 0 0 1 200 248 Z" fill="#f8c9c9" ${S}/>
<path d="M200 150 L200 248 A98 98 0 0 1 102 150 Z" fill="#d6e6fa" ${S}/>
<circle cx="150" cy="105" r="17" fill="#e8504a" ${S}/><path d="M150 88 Q156 80 164 82" fill="none" ${S}/><ellipse cx="170" cy="96" rx="9" ry="5" fill="#6cc070" ${S}/>
<rect x="246" y="86" width="46" height="30" rx="14" fill="#e0b060" ${S}/>
<ellipse cx="252" cy="200" rx="17" ry="21" fill="#fff" ${S}/><circle cx="252" cy="202" r="8" fill="#ffc93c" ${S}/>
<polygon points="136,188 168,188 162,232 142,232" fill="#fff" ${S} stroke-linejoin="round"/><rect x="141" y="206" width="26" height="24" fill="#e8f1fb"/>
`;

const FACES = `
<rect x="0" y="0" width="400" height="300" fill="#fbfaf5"/>
<circle cx="105" cy="80" r="55" fill="#ffe27a" ${S}/>
<circle cx="86" cy="68" r="6" fill="#333"/><circle cx="124" cy="68" r="6" fill="#333"/>
<path d="M80 92 Q105 122 130 92" fill="none" ${S} stroke-width="4" stroke-linecap="round"/>
<circle cx="295" cy="80" r="55" fill="#bcd8f5" ${S}/>
<circle cx="276" cy="70" r="6" fill="#333"/><circle cx="314" cy="70" r="6" fill="#333"/>
<path d="M272 108 Q295 86 318 108" fill="none" ${S} stroke-width="4" stroke-linecap="round"/>
<path d="M322 90 Q326 102 322 106 Q318 102 322 90 Z" fill="#6aa8e8"/>
<circle cx="105" cy="215" r="55" fill="#f7a99a" ${S}/>
<line x1="76" y1="192" x2="98" y2="202" ${S} stroke-width="4" stroke-linecap="round"/><line x1="134" y1="192" x2="112" y2="202" ${S} stroke-width="4" stroke-linecap="round"/>
<circle cx="88" cy="212" r="5" fill="#333"/><circle cx="122" cy="212" r="5" fill="#333"/>
<line x1="86" y1="243" x2="124" y2="243" ${S} stroke-width="4" stroke-linecap="round"/>
<circle cx="295" cy="215" r="55" fill="#d8c8f0" ${S}/>
<path d="M268 190 Q278 180 290 188" fill="none" ${S} stroke-width="3" stroke-linecap="round"/><path d="M322 190 Q312 180 300 188" fill="none" ${S} stroke-width="3" stroke-linecap="round"/>
<circle cx="278" cy="208" r="8" fill="#fff" ${S}/><circle cx="312" cy="208" r="8" fill="#fff" ${S}/>
<circle cx="278" cy="209" r="3.5" fill="#333"/><circle cx="312" cy="209" r="3.5" fill="#333"/>
<ellipse cx="295" cy="240" rx="9" ry="11" fill="#fff" ${S}/>
`;

const diagram = (svg: string, parts: Diagram['parts']): Diagram => ({ svg, parts });
const part = (id: string, x: number, y: number, name: string, info: string) => ({ id, x, y, name: t(name), info: t(info) });

// ---------- units ----------
const PUBLIC_SAFETY: Unit = {
  id: 'life-g-public-safety',
  title: B('Veilig buite', 'Staying safe outside'),
  blurb: B('Weet watter plekke en tekens gevaarlik is.', 'Know which places and signs mean danger.'),
  pic: 'warning',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Public safety' }],
  pages: [
    {
      title: B('Gevaarlike plekke', 'Dangerous places'),
      text: B(
        'Sommige plekke is nie veilig om te speel nie. Moenie speel by ŉ stortingsterrein, ŉ spoorlyn, ŉ besige pad of ŉ bouterrein nie. Speel by die park.',
        'Some places are not safe to play. Do not play at a rubbish dump, a railway line, a busy road or a building site. Play at the park.',
      ),
      pic: 'construction',
      fun: B('ŉ Trein kan nie vinnig stop nie.', 'A train cannot stop quickly.'),
    },
    {
      title: B('Waarskuwingstekens', 'Warning signs'),
      text: B(
        'Tekens waarsku ons. ŉ Rooi sirkel met ŉ streep beteken: moenie ingaan nie. Die weerligstraal is elektrisiteit. Die doodskop is gif. Die vlam is vuur.',
        'Signs warn us. A red circle with a bar means: do not go in. The lightning bolt is electricity. The skull is poison. The flame is fire.',
      ),
      diagram: diagram(SIGNS, [
        part('noentry', 110, 80, 'Moenie ingaan nie|Do not enter', 'ŉ Rooi sirkel met ŉ streep. Gaan nie hier in nie.|A red circle with a bar. Do not go in here.'),
        part('bolt', 290, 88, 'Elektrisiteit|Electricity', 'Die weerligstraal waarsku vir elektriese drade.|The lightning bolt warns of electric wires.'),
        part('skull', 110, 207, 'Gif|Poison', 'Die doodskop beteken gif. Moenie aanraak of drink nie.|The skull means poison. Do not touch or drink it.'),
        part('flame', 290, 227, 'Vuurgevaar|Fire danger', 'Die vlam waarsku vir goed wat maklik brand.|The flame warns of things that burn easily.'),
      ]),
    },
    {
      title: B('Veilig met taxi en trein', 'Safe taxi and train rides'),
      text: B(
        'Wag vir die taxi op die sypaadjie. Klim eers in as dit stilstaan. By die stasie staan jy ver van die rand. Gebruik die brug om oor die spoor te gaan.',
        'Wait for the taxi on the pavement. Get in only when it has stopped. At the station, stand back from the edge. Use the bridge to cross the tracks.',
      ),
      pic: 'oncoming-taxi',
    },
    {
      title: B('Drade, gif en vuur', 'Wires, poison and fire'),
      text: B(
        'Raak nooit kragproppe of drade aan nie, veral nie met nat hande nie. Paraffien, petrol en onkruiddoder is gif. Petrol en paraffien brand maklik. Vra ŉ grootmens.',
        'Never touch plugs or wires, especially with wet hands. Paraffin, petrol and weed killer are poison. Petrol and paraffin burn easily. Ask a grown-up.',
      ),
      pic: 'high-voltage',
    },
  ],
  asks: [
    k(1, 'Waar is dit veilig om te speel?|Where is it safe to play?', 'By die park|At the park', 'Op ŉ spoorlyn|On a railway line', 'By ŉ stortingsterrein|At a rubbish dump', 'Op ŉ besige pad|On a busy road', 'Die park is vir speel gemaak.|A park is made for play.', 'deciduous-tree'),
    k(1, 'Waar wag jy vir ŉ taxi?|Where do you wait for a taxi?', 'Op die sypaadjie|On the pavement', 'In die pad|In the road', 'Op die spoor|On the tracks', 'By die stortingsterrein|At the dump', 'Die sypaadjie is weg van die verkeer.|The pavement is away from traffic.', 'oncoming-taxi'),
    k(1, 'Watter teken waarsku vir elektrisiteit?|Which sign warns of electricity?', 'Weerlig|Lightning', 'Doodskop|Skull', 'Vlam|Flame', 'Rooi sirkel|Red circle', 'Die weerligstraal beteken elektrisiteit.|The bolt means electricity.', 'high-voltage'),
    k(1, 'Wat beteken die doodskop?|What does the skull mean?', 'Gif|Poison', 'Vuur en rook|Fire and smoke', 'Elektrisiteit|Electricity', 'Moenie ingaan nie|Do not enter', 'ŉ Doodskop wys gif.|A skull shows poison.', 'skull-and-crossbones'),
    k(2, 'Jy sien ŉ draad op die grond. Wie sê jy?|You see a wire on the ground. Who do you tell?', 'ŉ Grootmens|A grown-up', 'ŉ Maat|A friend', 'Niemand|No one', 'My boetie|My little brother', 'Grootmense weet wat om te doen.|Grown-ups know what to do.'),
    k(2, 'Waarop is dit gevaarlik om te speel?|Which is dangerous to play on?', 'ŉ Spoorlyn|A railway line', 'ŉ Wipplank|A seesaw', 'ŉ Sandput|A sandpit', 'ŉ Sokkerveld|A soccer field', 'Treine ry vinnig en kan nie stop nie.|Trains are fast and cannot stop.', 'railway-track'),
    k(2, 'Wat beteken ŉ rooi sirkel met ŉ streep?|What does a red circle with a bar mean?', 'Moenie ingaan nie|Do not go in', 'Kom maar in|You may come in right now', 'Speel hier binne|Play inside here today', 'Wag hier|Wait here', 'Die streep sê: nee.|The bar says: no.'),
    k(2, 'Waarvoor waarsku die vlam?|What does the flame warn about?', 'Vuurgevaar|Fire danger', 'Gif|Poison', 'Elektrisiteit|Electricity', 'Diep water|Deep water', 'Die vlam wys iets wat brand.|The flame shows something that burns.', 'fire'),
    k(2, 'Waar kruis jy die spoor by ŉ stasie?|Where do you cross the tracks at a station?', 'Oor die brug|On the bridge', 'Oor die spoor|Over the tracks', 'Onder die trein|Under the train', 'Enige plek|Anywhere', 'Die brug is veilig.|The bridge is safe.'),
    k(3, 'Wanneer klim jy in ŉ taxi?|When do you get into a taxi?', 'As dit stilstaan|When it has stopped', 'Terwyl dit ry|While it is moving', 'Voor dit aankom|Before it arrives', 'As dit draai|When it turns', 'Klim net in as dit stilstaan.|Get in only when it stands still.'),
    k(3, 'Hoekom is ŉ bouterrein gevaarlik?|Why is a building site dangerous?', 'Swaar goed kan val|Heavy things can fall', 'Dit is te stil|It is too quiet', 'Voëls woon daar|Birds live there', 'Dit is ver van die huis|It is far from home', 'Op ŉ bouterrein kan goed val.|Things can fall on a building site.', 'construction'),
    k(3, 'Waar hou ons paraffien?|Where do we keep paraffin?', 'Weg van vuur|Away from fire', 'By die stoof|Next to the stove', 'In ŉ koeldrankbottel|In a cool-drink bottle', 'In die speelgoedkis|In the toy box', 'Paraffien brand maklik en is gif.|Paraffin burns easily and is poison.'),
    k(3, 'Wat raak jy nooit met nat hande aan nie?|What do you never touch with wet hands?', 'ŉ Kragprop|A plug', 'ŉ Handdoek|A towel', 'ŉ Lepel|A spoon', 'ŉ Spons|A sponge', 'Water en elektrisiteit is gevaarlik saam.|Water and electricity are dangerous together.'),
    k(3, 'Waar staan jy by die stasie?|Where do you stand at the station?', 'Ver van die rand|Back from the edge', 'Aan die rand|At the very edge', 'Op die spoor|On the tracks', 'In die trein se pad|In the train\'s way', 'Die trein kom vinnig verby.|The train rushes past.'),
    k(4, 'ŉ Bal rol op ŉ spoorlyn. Wat doen jy?|A ball rolls onto a railway line. What do you do?', 'Sê vir ŉ grootmens|Tell a grown-up', 'Hardloop en haal dit|Run and fetch it', 'Vra ŉ maat om dit te haal|Ask a friend to fetch it', 'Wag en kyk na die trein|Wait and watch the train', 'Geen bal is jou lewe werd nie.|No ball is worth your life.'),
    k(4, 'ŉ Driehoek met ŉ weerligstraal. Wat is naby?|A triangle with a lightning bolt. What is near?', 'Elektriese drade|Electric wires', 'Gif in ŉ bottel|Poison in a bottle', 'ŉ Brandende vuur|A burning fire', 'ŉ Trein op die spoor|A train on the track', 'Die bout beteken elektrisiteit.|The bolt means electricity.'),
    k(4, 'Hoekom is vuur naby petrol gevaarlik?|Why is fire near petrol dangerous?', 'Petrol brand maklik|Petrol burns easily', 'Petrol is baie koud|Petrol is very cold', 'Petrol is baie swaar|Petrol is very heavy', 'Petrol is soet|Petrol is sweet', 'Een vonk kan petrol aan die brand steek.|One spark can set petrol alight.'),
    k(5, 'Watter teken is op ŉ bottel onkruiddoder?|Which sign is on a bottle of weed killer?', 'Doodskop|A skull', 'Vlam|A flame', 'Weerligstraal|A lightning bolt', 'Rooi sirkel|A red circle', 'Onkruiddoder is gif.|Weed killer is poison.'),
  ],
};

const ROAD_SAFETY: Unit = {
  id: 'life-g-road-safety',
  title: B('Padveiligheid', 'Road safety'),
  blurb: B('Leer hoe om veilig oor die pad te kom.', 'Learn how to get across the road safely.'),
  pic: 'vertical-traffic-light',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Road safety' }],
  pages: [
    {
      title: B('Stop, kyk, luister', 'Stop, look, listen'),
      text: B(
        'Stop by die rand van die sypaadjie. Kyk regs, links en weer regs. Luister. Loop net as die pad leeg is. Moenie hardloop nie.',
        'Stop at the edge of the pavement. Look right, left and right again. Listen. Walk only when the road is clear. Do not run.',
      ),
      pic: 'person-walking',
    },
    {
      title: B('Verkeerslig en sebraoorgang', 'Traffic light and zebra crossing'),
      text: B(
        'Rooi beteken stop. Oranje beteken maak gereed. Groen beteken ry. Ons kruis by ŉ sebraoorgang. Kyk eers weer.',
        'Red means stop. Orange means get ready. Green means go. We cross at a zebra crossing. Look first, then walk.',
      ),
      diagram: diagram(TRAFFIC, [
        part('red', 200, 75, 'Rooi|Red', 'Rooi beteken stop.|Red means stop.'),
        part('orange', 200, 155, 'Oranje|Orange', 'Oranje beteken maak gereed.|Orange means get ready.'),
        part('green', 200, 235, 'Groen|Green', 'Groen beteken ry.|Green means go.'),
        part('zebra', 330, 150, 'Sebraoorgang|Zebra crossing', 'Hier kruis ons die pad.|We cross the road here.'),
        part('pavement', 70, 262, 'Sypaadjie|Pavement', 'Ons wag op die sypaadjie.|We wait on the pavement.'),
      ]),
    },
    {
      title: B('Fiets en kar', 'Bicycle and car'),
      text: B(
        'Op ŉ fiets dra jy ŉ helm en ry aan die linkerkant. In ŉ kar sit jy met ŉ gordel vas. Jou kop en arms bly binne die venster.',
        'On a bicycle you wear a helmet and ride on the left. In a car you sit with a seatbelt on. Your head and arms stay inside the window.',
      ),
      pic: 'bicycle',
    },
    {
      title: B('Skolierpatrollie', 'School patrol'),
      text: B(
        'ŉ Skolierpatrollie help kinders om die pad te kruis. Hulle dra helder baadjies sodat bestuurders hulle sien. Doen wat patrollies en verkeersbeamptes sê.',
        'A school patrol helps children cross the road. They wear bright vests so drivers can see them. Do what patrols and traffic officers say.',
      ),
      pic: 'police-officer',
    },
  ],
  asks: [
    k(1, 'Watter kleur beteken stop?|Which colour means stop?', 'Rooi|Red', 'Groen|Green', 'Oranje|Orange', 'Blou|Blue', 'Rooi beteken stop.|Red means stop.', 'red-circle'),
    k(1, 'Watter kleur beteken ry?|Which colour means go?', 'Groen|Green', 'Rooi|Red', 'Oranje|Orange', 'Blou|Blue', 'Groen beteken ry.|Green means go.', 'vertical-traffic-light'),
    k(1, 'Wat dra jy op ŉ fiets?|What do you wear on a bicycle?', 'ŉ Helm|A helmet', 'ŉ Pet|A cap', 'ŉ Sonbril|Sunglasses', 'ŉ Serp|A scarf', 'ŉ Helm beskerm jou kop.|A helmet protects your head.', 'bicycle'),
    k(1, 'Wat dra jy in ŉ kar?|What do you wear in a car?', 'ŉ Veiligheidsgordel|A seatbelt', 'ŉ Helm|A helmet', 'Handskoene|Gloves', 'ŉ Serp|A scarf', 'ŉ Gordel hou jou veilig.|A belt keeps you safe.'),
    k(2, 'Waar kruis jy die veiligste?|Where is it safest to cross?', 'By ŉ sebraoorgang|At a zebra crossing', 'Agter ŉ geparkeerde kar|Behind a parked car', 'By ŉ draai|Around a bend', 'Tussen twee taxi\'s|Between two taxis', 'Bestuurders verwag jou by ŉ oorgang.|Drivers expect you at a crossing.'),
    k(2, 'Watter kleur beteken maak gereed?|Which colour means get ready?', 'Oranje|Orange', 'Helderrooi|Bright red', 'Liggroen|Light green', 'Donkerblou|Dark blue', 'Oranje is tussen stop en ry.|Orange is between stop and go.'),
    k(2, 'Wie help kinders om die pad te kruis?|Who helps children cross the road?', 'Skolierpatrollie|The school patrol', 'Die bakker langsaan|The baker next door', 'Die tuinier|The gardener', 'ŉ Taxibestuurder|A taxi driver', 'Die patrollie is daar vir ons veiligheid.|The patrol is there for our safety.', 'police-officer'),
    k(2, 'Voor jy kruis, kyk jy...|Before you cross, you look...', 'Regs, links, regs|Right, left, right', 'Op, af, op, af|Up, down, up, down', 'Net na jou skoene kyk|Only at your shoes', 'Net na links|Left only', 'Jy kyk vir karre.|You look for cars.'),
    k(2, 'Waar bly jou kop in ŉ kar?|Where does your head stay in a car?', 'Binne die kar|Inside the car', 'By die venster uit|Out of the window', 'Op die dak|On the roof', 'Op die paneelbord|On the dashboard', 'Buite die kar kan jy seerkry.|Outside the car you can get hurt.'),
    k(3, 'Die loper is groen, maar ŉ kar stop nie. Wat doen jy?|The walking person is green, but a car is not stopping. What do you do?', 'Wag|Wait', 'Hardloop|Run', 'Loop stadig|Walk slowly', 'Waai en loop|Wave and walk', 'Kyk altyd self ook.|Always look for yourself too.'),
    k(3, 'Aan watter kant ry fietsryers?|Which side do cyclists ride on?', 'Links|Left', 'Regs|Right', 'In die middel|In the middle', 'Enige kant|Any side', 'In Suid-Afrika ry ons links.|In South Africa we keep left.'),
    k(3, 'Hoekom kyk ons regs, links en regs?|Why do we look right, left and right?', 'Om karre te sien|To check for cars', 'Om voëls te tel|To count birds', 'Om winkels te sien|To look at shops', 'Om bome te tel|To count trees', 'Karre kan van enige kant kom.|Cars can come from either side.'),
    k(3, 'Hoekom dra jy ŉ helm?|Why do you wear a helmet?', 'Om jou kop te beskerm|To protect your head', 'Om vinniger as ander te ry|To go faster than others', 'Om warm te bly in die winter|To keep warm in winter', 'Om mooi en netjies te lyk|To look pretty and smart', 'ŉ Val kan jou kop seermaak.|A fall can hurt your head.'),
    k(3, 'ŉ Verkeersbeampte wink jou aan. Wat doen jy?|A traffic officer waves you on. What do you do?', 'Doen wat hy sê|Do what he says', 'Ignoreer hom|Ignore him', 'Hardloop weg|Run away', 'Wink terug en staan|Wave back and stand', 'Beamptes hou die pad veilig.|Officers keep the road safe.'),
    k(4, 'Jou bal rol in die pad. Wat doen jy?|Your ball rolls into the road. What do you do?', 'Vra ŉ grootmens|Ask a grown-up', 'Jaag dit agterna|Run after it', 'Skree vir karre|Shout at cars', 'Kruip agterna|Crawl after it', 'ŉ Bal is nie jou lewe werd nie.|A ball is not worth your life.', 'soccer-ball'),
    k(4, 'Jou maat roep van oorkant. Wat doen jy?|A friend calls from across the road. What do you do?', 'Wag en kyk|Wait and look', 'Hardloop oor|Run across', 'Gaan tussen karre deur|Go between cars', 'Maak jou oë toe|Close your eyes', 'Eers veilig kyk, dan loop.|Look safely first, then walk.'),
    k(4, 'Hoekom dra die patrollie helder baadjies?|Why does the patrol wear bright vests?', 'Sodat bestuurders hulle sien|So drivers see them', 'Om warm te bly in die winter|To keep warm in winter', 'Om mooi te lyk in die straat|To look pretty in the street', 'Om vir die karre weg te kruip|To hide from the cars', 'Helder kleure val op.|Bright colours stand out.'),
    k(5, 'Dit is donker. Wat help ŉ kind langs die pad?|It is dark. What helps a child by the road?', 'Helder klere|Bright clothes', 'Donker klere|Dark clothes', 'Swart jas|A black coat', 'Harde skoene|Loud shoes', 'Bestuurders sien helder kleure beter.|Drivers see bright colours better.'),
  ],
};

const DISASTERS: Unit = {
  id: 'life-g-disasters',
  title: B('Wat as iets gevaarliks gebeur?', 'When something dangerous happens'),
  blurb: B('Brand, storm en vloed: weet wat om te doen.', 'Fire, storm and flood: know what to do.'),
  pic: 'fire-engine',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Disasters and what to do' }],
  pages: [
    {
      title: B('Bly kalm', 'Stay calm'),
      text: B(
        'Soms gebeur iets gevaarliks, soos ŉ brand, ŉ storm of ŉ vloed. Bly kalm. Sê vir ŉ grootmens. Gaan na ŉ veilige plek.',
        'Sometimes something dangerous happens, like a fire, a storm or a flood. Stay calm. Tell a grown-up. Go to a safe place.',
      ),
      pic: 'warning',
    },
    {
      title: B('Brand', 'Fire'),
      text: B(
        'As daar vuur is: gaan uit en bly uit. Moenie wegkruip nie, dan kan helpers jou vind. As jou klere brand: stop, gaan lê en rol.',
        'If there is fire: get out and stay out. Do not hide, so helpers can find you. If your clothes catch fire: stop, drop and roll.',
      ),
      pic: 'fire',
      fun: B('Brandweermanne dra swaar klere en ŉ masker.', 'Firefighters wear heavy clothes and a mask.'),
    },
    {
      title: B('Storm, weerlig en vloed', 'Storm, lightning and flood'),
      text: B(
        'In ŉ storm bly jy binne, weg van vensters. By weerlig staan jy nie onder ŉ boom nie. Moenie in vloedwater loop of speel nie. Gaan na hoër grond.',
        'In a storm stay inside, away from windows. In lightning, do not stand under a tree. Never walk or play in flood water. Go to higher ground.',
      ),
      pic: 'cloud-with-lightning-and-rain',
    },
    {
      title: B('Aardbewing en hulp', 'Earthquake and helpers'),
      text: B(
        'In ŉ aardbewing: gaan af, skuil onder ŉ tafel en hou vas. Wanneer dit stop, gaan met ŉ grootmens uit. Brandweermanne en reddingswerkers help ons.',
        'In an earthquake: get down, shelter under a table and hold on. When it stops, go out with a grown-up. Firefighters and rescue workers help us.',
      ),
      pic: 'firefighter',
    },
  ],
  asks: [
    k(1, 'Wat doen jy eerste in gevaar?|What do you do first in danger?', 'Bly kalm|Stay calm', 'Skree hard|Shout loudly', 'Lag daaroor|Laugh about it', 'Met ŉ speelding speel|Play with a toy', 'ŉ Kalm kop dink beter.|A calm mind thinks better.'),
    k(1, 'Wie blus vure?|Who puts out fires?', 'Brandweermanne|Firefighters', 'Onderwysers|Teachers', 'Dokters|Doctors', 'Taxibestuurders|Taxi drivers', 'Brandweermanne is opgelei vir vuur.|Firefighters are trained for fire.', 'fire-engine'),
    k(1, 'Waar gaan jy in ŉ storm?|Where do you go in a storm?', 'Binne|Inside', 'Onder ŉ boom|Under a tree', 'Na die see|To the sea', 'In die rivier|Into the river', 'Binne is droog en veilig.|Inside is dry and safe.', 'cloud-with-lightning-and-rain'),
    k(1, 'Watter een is ŉ ramp?|Which one is a disaster?', 'ŉ Vloed|A flood', 'ŉ Verjaarsdag|A birthday', 'ŉ Piekniek|A picnic', 'ŉ Speletjie|A game', 'ŉ Vloed kan huise skade doen.|A flood can damage homes.', 'water-wave'),
    k(2, 'Jou klere brand. Wat doen jy?|Your clothes catch fire. What do you do?', 'Stop, gaan lê, rol|Stop, drop, roll', 'Hardloop vinnig|Run fast', 'Spring op en af|Jump up and down', 'Kruip in die bed|Hide in bed', 'Rol maak die vlamme dood.|Rolling smothers the flames.'),
    k(2, 'Waarheen gaan jy in ŉ vloed?|Where do you go in a flood?', 'Hoër grond|Higher ground', 'Laer grond|Lower ground', 'In die water|Into the water', 'Onder die brug|Under the bridge', 'Water loop na laag.|Water flows to low places.'),
    k(2, 'In ŉ aardbewing skuil jy onder ŉ...|In an earthquake you shelter under a...', 'Tafel|Table', 'Boom|Tree', 'Kar|Car', 'Wolk|Cloud', 'ŉ Tafel beskerm jou kop.|A table protects your head.'),
    k(2, 'By weerlig staan jy nie onder ŉ...|In lightning you do not stand under a...', 'Boom|Tree', 'Dak|Roof', 'Bed|Bed', 'Tafel|Table', 'Weerlig tref hoë bome.|Lightning hits tall trees.'),
    k(2, 'Wie help ná ŉ vloed of aardbewing?|Who helps after a flood or earthquake?', 'Reddingswerkers|Rescue workers', 'Bakkers|Bakers', 'Sangers|Singers', 'Winkeleienaars|Shop owners', 'Reddingswerkers help mense in nood.|Rescue workers help people in need.'),
    k(3, 'Hoekom bly jy weg van vensters in ŉ storm?|Why stay away from windows in a storm?', 'Glas kan breek|Glass can break', 'Vensters is koud|Windows are cold', 'Reën is lawaaierig|Rain is loud', 'Wind is ŉ maat|Wind is a friend', 'Stukkende glas kan seermaak.|Broken glass can hurt.'),
    k(3, 'Hoekom speel ons nie in vloedwater nie?|Why do we not play in flood water?', 'Dit kan jou wegsleep|It can sweep you away', 'Dit is te warm|It is too warm', 'Dit is te skoon|It is too clean', 'Dit ruik na seep|It smells of soap', 'Vloedwater is sterk.|Flood water is strong.'),
    k(3, 'Hoekom rol jy as jou klere brand?|Why do you roll if your clothes burn?', 'Om vlamme dood te maak|To put out flames', 'Om droog en warm te word|To get dry and warm', 'Om te speel|To play', 'Om die vloer te koel|To cool the floor', 'Die vlamme kry geen lug nie.|The flames get no air.'),
    k(3, 'Wat doen jy ná ŉ aardbewing?|What do you do after an earthquake?', 'Gaan uit met ŉ grootmens|Go out with a grown-up', 'Gaan weer slaap|Go back to sleep', 'Klim op die tafel|Climb on the table', 'Hardloop alleen|Run alone', 'Gaan saam met ŉ grootmens.|Go with a grown-up.'),
    k(3, 'Watter plek is die veiligste in ŉ storm?|Which place is safest in a storm?', 'In ŉ huis|Inside a house', 'Onder ŉ hoë boom|Under a tall tree', 'Op ŉ heuwel|On a hill', 'In ŉ oop veld|In an open field', 'ŉ Huis beskerm jou.|A house shelters you.'),
    k(4, 'ŉ Rivier styg naby jou huis. Wat doen jy?|A river is rising near your home. What do you do?', 'Gaan na hoër grond|Go to higher ground', 'Kruis dit vinnig|Cross it quickly', 'Swem daarin|Swim in it', 'Kyk van die rand|Watch from the edge', 'Hoër grond is veilig.|Higher ground is safe.'),
    k(4, 'Jy sien rook in die kombuis. Wat doen jy eerste?|You see smoke in the kitchen. What first?', 'Gaan uit|Get out', 'Maak die yskas oop|Open the fridge', 'Soek jou speelgoed|Find your toys', 'Kruip in jou kamer|Hide in your room', 'Kom uit en bly uit.|Get out and stay out.'),
    k(4, 'Dit donder terwyl jy buite sokker speel. Wat doen jy?|It thunders while you play soccer outside. What do you do?', 'Gaan binne|Go inside', 'Speel aan|Keep playing', 'Staan by die doelpale|Stand by the goalposts', 'Klim in ŉ boom|Climb a tree', 'Weerlig is gevaarlik buite.|Lightning is dangerous outside.'),
    k(5, 'Die brandalarm lui. Jou potloodsakkie is op jou lessenaar. Wat doen jy?|The fire alarm rings. Your pencil case is on your desk. What do you do?', 'Los dit en gaan uit|Leave it and go out', 'Haal dit gou|Quickly fetch it first', 'Soek dit eers|Look for it first', 'Wag vir dit|Wait for it', 'Jou lewe is belangriker as goed.|Your life matters more than things.'),
  ],
};

const FRIENDS: Unit = {
  id: 'life-g-friends-bullying',
  title: B('Vriende en boelies', 'Friends and bullying'),
  blurb: B('Wat ŉ goeie vriend doen, en wat om te doen as iemand boelie.', 'What a good friend does, and what to do about bullying.'),
  pic: 'people-holding-hands',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Me and others (friends, conflict, bullying)' }],
  pages: [
    {
      title: B('ŉ Goeie vriend', 'A good friend'),
      text: B(
        'ŉ Goeie vriend deel, help en luister. ŉ Goeie vriend is vriendelik en sê die waarheid. Ons wys almal respek.',
        'A good friend shares, helps and listens. A good friend is kind and tells the truth. We show respect to everyone.',
      ),
      pic: 'people-holding-hands',
    },
    {
      title: B('As ons stry', 'When we argue'),
      text: B(
        'Almal stry soms. Kalmeer eers. Sê wat jou ontstel. Luister na jou maat. Sê jammer as jy verkeerd was. Vra die juffrou as dit nie werk nie.',
        'Everyone argues sometimes. Calm down first. Say what upsets you. Listen to your friend. Say sorry if you were wrong. Ask the teacher if it does not work.',
      ),
      pic: 'speech-balloon',
    },
    {
      title: B('Boelies', 'Bullying'),
      text: B(
        'Boelie is wanneer iemand met opset gemeen is, aanhoudend. Dit is nie reg nie. Dit is nooit jou skuld nie.',
        'Bullying is when someone is mean on purpose, again and again. It is not okay. It is never your fault.',
      ),
      pic: 'angry-face',
    },
    {
      title: B('Wat kan ek doen?', 'What can I do?'),
      text: B(
        'Sê stop met ŉ sterk stem. Loop weg. Vertel ŉ grootmens. Staan by die kind wat seergemaak word. Moenie saamlag nie.',
        'Say stop in a strong voice. Walk away. Tell a grown-up. Stand by the child who is being hurt. Do not laugh along.',
      ),
      pic: 'raised-hand',
      fun: B('Om vir ŉ grootmens te vertel is dapper.', 'Telling a grown-up is brave.'),
    },
  ],
  asks: [
    k(1, 'ŉ Goeie vriend...|A good friend...', 'Deel|Shares', 'Vat jou goed|Takes your things', 'Lag jou uit|Laughs at you', 'Lieg|Tells lies', 'Vriende deel.|Friends share.'),
    k(1, 'Wat is boelie?|What is bullying?', 'Gemeen met opset|Being mean on purpose', 'ŉ Speletjie saam speel|Playing a game together', 'ŉ Speelding mooi deel|Sharing a toy nicely', 'ŉ Grap vertel|Telling a joke', 'Boelie maak seer, aanhoudend.|Bullying hurts, again and again.'),
    k(1, 'Wie kan jy van boelie vertel?|Who can you tell about bullying?', 'ŉ Grootmens|A grown-up', 'Niemand|No one', 'Die boelie|The bully', 'My speelgoed|My toy', 'Grootmense kan help.|Grown-ups can help.'),
    k(1, 'Wat sê jy as jy verkeerd was?|What do you say when you were wrong?', 'Jammer|Sorry', 'Weg met jou|Go away', 'Dis myne|It is mine', 'Ha ha|Ha ha', 'Jammer sê wys jy gee om.|Saying sorry shows you care.'),
    k(2, 'Wat doen ŉ goeie vriend?|What does a good friend do?', 'Luister na jou|Listens to you', 'Slaan jou|Hits you', 'Steek jou sak weg|Hides your bag', 'Noem jou name|Calls you names', 'Vriende luister.|Friends listen.'),
    k(2, 'Wat sê jy vir ŉ boelie?|What do you say to a bully?', 'Stop|Stop', 'Slaan my|Hit me', 'Ek hou daarvan|I like it', 'Doen dit weer|Do it again', 'Sê stop met ŉ sterk stem.|Say stop in a strong voice.'),
    k(2, 'As julle stry, wat doen jy eerste?|When you argue, what do you do first?', 'Kalmeer|Calm down', 'Skree harder|Shout louder', 'Slaan terug|Hit back', 'Loop vir altyd weg|Walk away for good', 'Kalm mense kan praat.|Calm people can talk.'),
    k(2, 'Watter een is boelie?|Which one is bullying?', 'Elke dag name noem|Name-calling every day', 'Beurte neem in die ry|Taking turns in the line', 'Etes deel met maats|Sharing lunch with friends', 'ŉ Regverdige speletjie|A fair game', 'Aanhoudend seermaak is boelie.|Hurting again and again is bullying.'),
    k(2, 'Wie help as praat nie werk nie?|Who helps if talking does not work?', 'Die onderwyser|The teacher', 'Die boelie|The bully', 'ŉ Vreemdeling|A stranger', 'My troeteldier|My pet', 'Onderwysers help ons.|Teachers help us.'),
    k(3, 'Hoekom sê jy vir ŉ grootmens van boelie?|Why tell a grown-up about bullying?', 'Hulle kan help|They can help', 'Om te spog|To brag', 'Om snaaks te wees|To be funny', 'Om onbeskof te wees|To be rude', 'Grootmense kan dit stop.|Grown-ups can stop it.'),
    k(3, 'ŉ Kind sit alleen en huil. Wat kan jy doen?|A child sits alone and cries. What can you do?', 'Vriendelik wees|Be kind to them', 'Hulle uitlag|Laugh at them', 'Hulle ignoreer|Ignore them', 'Hulle kos vat|Take their lunch', 'Vriendelikheid help.|Kindness helps.'),
    k(3, 'Ander lag vir ŉ kind wat geboelie word. Jy...|Others laugh at a bullied child. You...', 'Lag nie saam nie|Do not laugh along', 'Lag ook saam|Laugh along too', 'Neem dit met jou foon op|Film it with your phone', 'Doen saam|Join in', 'Saamlag maak dit erger.|Laughing along makes it worse.'),
    k(3, 'Watter woorde is vriendelik?|Which words are kind?', 'Wil jy saamspeel?|Do you want to play?', 'Gaan weg hier!|Go away from here!', 'Jy is só dom!|You are so very silly!', 'Gee dit hier!|Give me that!', 'Vriendelike woorde nooi ander in.|Kind words invite others in.'),
    k(3, 'Om van boelie te vertel is...|Telling about bullying is...', 'Dapper|Brave', 'Stout|Naughty', 'Dom|Silly', 'Onbeskof|Rude', 'Dit verg moed.|It takes courage.'),
    k(4, 'Ayanda het Zinzi se potlood per ongeluk gevat. Wat sê Ayanda?|Ayanda took Zinzi\'s pencil by accident. What does Ayanda say?', 'Jammer, hier is dit|Sorry, here it is', 'Dis nou myne|It is mine now', 'Nie my skuld nie|Not my fault', 'Maak nie saak nie, ha ha|Never mind, ha ha', 'Jammer sê en terugsit is reg.|Saying sorry and giving it back is right.'),
    k(4, 'Wanneer is iets boelie?|When is something bullying?', 'Dit gebeur aanhoudend|It happens again and again', 'Dit gebeur een keer per ongeluk|It happens once by accident', 'Dit is ŉ speletjie|It is a game', 'Iemand sê jammer|Someone says sorry', 'Boelie herhaal en maak seer.|Bullying repeats and hurts.'),
    k(4, 'Jou vriend word geboelie. Wat help die meeste?|Your friend is bullied. What helps most?', 'Staan by hom|Stand by him', 'Loop net reguit verby|Just walk straight past', 'Agter ŉ boom wegkruip|Hide behind a tree', 'Doen saam en lag|Join in and laugh', 'ŉ Vriend wat bystaan, gee moed.|A friend who stands by gives courage.'),
    k(5, 'Twee vriende wil dieselfde bal hê. Wat is regverdig?|Two friends want the same ball. What is fair?', 'Beurte neem|Take turns', 'Sterkste wen|The strongest wins', 'Skeur die bal|Tear the ball', 'Huil tot een gee|Cry until one gives in', 'Beurte is regverdig vir albei.|Turns are fair to both.'),
  ],
};

const SPECIAL: Unit = {
  id: 'life-g-everyone-special',
  title: B('Almal is spesiaal', 'Everyone is special'),
  blurb: B('Ons is anders, maar almal tel. Hoe kan ons help?', 'We are different, but everyone counts. How can we help?'),
  pic: 'glowing-star',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Everyone is special' }],
  pages: [
    {
      title: B('Eenders en anders', 'Same and different'),
      text: B(
        'Ons is almal anders. Ons lyk anders en doen verskillende dinge. Maar ons is ook eenders: ons het almal gevoelens en wil vriende hê. Almal is spesiaal.',
        'We are all different. We look different and do different things. But we are also the same: we all have feelings and want friends. Everyone is special.',
      ),
      pic: 'people-holding-hands',
    },
    {
      title: B('Dinge wat help', 'Things that help'),
      text: B(
        'ŉ Bril help ons sien. ŉ Gehoorapparaat help ons hoor. ŉ Rolstoel en ŉ loopraam help mense loop. ŉ Wit kierie en ŉ gidshond help blinde mense.',
        'Glasses help us see. A hearing aid helps us hear. A wheelchair and a walking frame help people move. A white cane and a guide dog help blind people.',
      ),
      pic: 'glasses',
      fun: B('Braille is bultjies wat blindes met hul vingers lees.', 'Braille is bumps that blind people read with their fingers.'),
    },
    {
      title: B('Hoe kan ek help?', 'How can I help?'),
      text: B(
        'Vra eers: wil jy hulp hê? Moenie staar nie. Praat gewoon. Nooi almal om saam te speel. ŉ Skuinspad laat ŉ rolstoel ingaan.',
        'Ask first: do you want help? Do not stare. Just talk. Invite everyone to play. A ramp lets a wheelchair go in.',
      ),
      pic: 'handshake',
    },
    {
      title: B('Ek kan ŉ held wees', 'I can be a hero'),
      text: B(
        'ŉ Held is vriendelik en help ander. Deel, luister en maak plek vir almal. Enige kind kan enige werk kies wanneer hy groot is.',
        'A hero is kind and helps others. Share, listen and make room for everyone. Any child can choose any job when they grow up.',
      ),
      pic: 'glowing-star',
    },
  ],
  asks: [
    k(1, 'Waarmee help ŉ gehoorapparaat?|What does a hearing aid help with?', 'Hoor|Hearing', 'Sien|Seeing', 'Loop|Walking', 'Ruik|Smelling', 'Dit maak klanke harder.|It makes sounds louder.', 'ear-with-hearing-aid'),
    k(1, 'Wat help jou beter sien?|What helps you see better?', 'ŉ Bril|Glasses', 'ŉ Loopraam|A walking frame', 'ŉ Gehoorapparaat|A hearing aid', 'ŉ Rolstoel|A wheelchair', 'ŉ Bril maak dinge duidelik.|Glasses make things clear.', 'glasses'),
    k(1, 'Wat help iemand wat nie kan loop nie?|What helps someone who cannot walk?', 'ŉ Rolstoel|A wheelchair', 'ŉ Bril|Glasses', 'ŉ Gehoorapparaat|A hearing aid', 'Braille|Braille', 'ŉ Rolstoel dra jou rond.|A wheelchair carries you around.', 'person-in-manual-wheelchair'),
    k(1, 'Almal is...|Everyone is...', 'Spesiaal|Special', 'Eenders|The same', 'Vervelig|Boring', 'Perfek|Perfect', 'Elke mens is spesiaal.|Every person is special.', 'glowing-star'),
    k(2, 'Wie help ŉ gidshond?|Who does a guide dog help?', 'ŉ Blinde persoon|A blind person', 'ŉ Dowe persoon|A deaf person', 'ŉ Atleet|A runner', 'ŉ Boer|A farmer', 'ŉ Gidshond wys die pad.|A guide dog shows the way.', 'dog-face'),
    k(2, 'Wat doen jy eerste om te help?|What do you do first to help?', 'Vra|Ask', 'Stoot|Push', 'Staar|Stare', 'Trek|Pull', 'Vra of hulle hulp wil hê.|Ask if they want help.'),
    k(2, 'Waarmee lees ŉ mens Braille?|What do you read Braille with?', 'Vingers|Fingers', 'Jou ore|Your ears', 'Jou tone|Your toes', 'Jou neus|Your nose', 'Braille is bultjies om aan te voel.|Braille is bumps to feel.'),
    k(2, 'Hoe nooi jy ŉ vriend in ŉ rolstoel?|How do you include a friend in a wheelchair?', 'Maak plek|Make room', 'Los hom uit|Leave him out', 'Staar na hom|Stare at him', 'Loop weg|Walk away', 'Maak plek sodat almal kan speel.|Make room so all can play.'),
    k(2, 'Wat is vir alle mense eenders?|What is the same for all people?', 'Ons het gevoelens|We have feelings', 'Ons lyk eenders|We look alike', 'Ons eet dieselfde|We eat the same', 'Ons is ewe oud|We are the same age', 'Almal voel bly en hartseer.|All feel happy and sad.'),
    k(3, 'Wat help ŉ dowe kind?|What helps a deaf child?', 'Gebaretaal|Sign language', 'Harde musiek|Loud music', 'Braille|Braille', 'ŉ Wit kierie|A white cane', 'Gebaretaal gebruik hande.|Sign language uses hands.'),
    k(3, 'ŉ Nuwe meisie dra ŉ gehoorapparaat. Wat doen jy?|A new girl wears a hearing aid. What do you do?', 'Groet haar|Say hello', 'Staar|Stare', 'Trek daaraan|Pull at it', 'Loop weg|Walk away', 'Vriendelikheid maak ŉ nuwe maat welkom.|Kindness welcomes a new friend.'),
    k(3, 'Hoekom staar ons nie?|Why do we not stare?', 'Dit kan seermaak|It can hurt feelings', 'Dit vermoei die oë|It tires the eyes', 'Dit is stadig|It is slow', 'Dit is hard|It is loud', 'Staar laat iemand anders voel.|Staring makes a person feel different.'),
    k(3, 'Wie kan dokter word?|Who can become a doctor?', 'Enigiemand|Anyone', 'Net seuns|Only boys', 'Net meisies|Only girls', 'Net lang mense|Only tall people', 'Enige persoon kan enige werk kies.|Any person can choose any job.', 'health-worker'),
    k(3, 'Waarmee help ŉ loopraam?|What does a walking frame help with?', 'Loop|Walking', 'Sien|Seeing', 'Hoor|Hearing', 'Lees|Reading', 'Dit gee steun by loop.|It gives support for walking.'),
    k(4, 'ŉ Maat in ŉ rolstoel kan nie trappe klim nie. Die speletjie is bo. Wat doen jy?|A friend in a wheelchair cannot climb stairs. The game is upstairs. What do you do?', 'Verander die speletjie|Change the game', 'Los hom uit|Leave him out', 'Speel bo|Play upstairs anyway', 'Dra hom sonder om te vra|Carry him without asking', 'Kies ŉ speletjie vir almal.|Choose a game for everyone.'),
    k(4, 'ŉ Meisie lees met haar vingers. Wat gebruik sy?|A girl reads with her fingers. What is she using?', 'Braille|Braille', 'ŉ Foon|A phone', 'ŉ Prenteboek|A picture book', 'Gebaretaal|Sign language', 'Braille het bultjies.|Braille has bumps.'),
    k(4, 'Hoekom is dit goed dat ons anders is?|Why is it good that we are different?', 'Ons leer by mekaar|We learn from each other', 'Ons kan oor alles baklei|We can fight about everything', 'Ons raak verlore|We get lost', 'Ons stem nooit saam nie|We never agree', 'Elkeen weet iets anders.|Each of us knows something different.'),
    k(5, 'Wie het ŉ skuinspad nodig?|Who needs a ramp?', 'ŉ Rolstoelgebruiker|A wheelchair user', 'ŉ Gidshond en sy eienaar|A guide dog and its owner', 'ŉ Dowe kind|A deaf child', 'ŉ Leser|A reader', 'ŉ Rolstoel kan nie by trappe op nie.|A wheelchair cannot go up steps.'),
  ],
};

const FEELINGS: Unit = {
  id: 'life-g-feelings',
  title: B('Gevoelens', 'Feelings'),
  blurb: B('Bly, kwaad, bang: wat doen ek met my gevoelens?', 'Happy, angry, scared: what do I do with my feelings?'),
  pic: 'smiling-face-with-smiling-eyes',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Feelings' }],
  pages: [
    {
      title: B('Gesigte wys gevoelens', 'Faces show feelings'),
      text: B(
        'Ons voel bly, hartseer, kwaad of bang. Almal voel só. Gevoelens is nie verkeerd nie. Soms voel ons twee dinge op een slag.',
        'We feel happy, sad, angry or scared. Everyone feels like this. Feelings are not wrong. Sometimes we feel two things at once.',
      ),
      diagram: diagram(FACES, [
        part('happy', 105, 80, 'Bly|Happy', 'Ons glimlag as ons bly is.|We smile when we are happy.'),
        part('sad', 295, 80, 'Hartseer|Sad', 'ŉ Hartseer gesig het ŉ krom mond en trane.|A sad face has a down mouth and tears.'),
        part('angry', 105, 215, 'Kwaad|Angry', 'Kwaad: die wenkbroue sak en die mond is styf.|Angry: the eyebrows drop and the mouth is tight.'),
        part('scared', 295, 215, 'Bang|Scared', 'Bang: groot oë en ŉ klein mond.|Scared: big eyes and a small round mouth.'),
      ]),
    },
    {
      title: B('Bekommerd en alleen', 'Worried and lonely'),
      text: B(
        'Bekommerd is wanneer jy dink iets sleg kan gebeur. Alleen is wanneer jy niemand het om mee te speel nie. Praat met ŉ grootmens of ŉ vriend. Dit help.',
        'Worried is when you think something bad may happen. Lonely is when you have no one to play with. Talk to a grown-up or a friend. It helps.',
      ),
      pic: 'worried-face',
    },
    {
      title: B('Wys kwaad op ŉ goeie manier', 'Show anger in a good way'),
      text: B(
        'Jy mag kwaad wees. Maar jy mag nie seermaak nie. Haal diep asem. Tel tot tien. Sê met woorde hoe jy voel. Of teken ŉ prentjie.',
        'You may feel angry. But you may not hurt anyone. Take deep breaths. Count to ten. Say with words how you feel. Or draw a picture.',
      ),
      pic: 'angry-face',
    },
    {
      title: B('Sê jammer', 'Saying sorry'),
      text: B(
        'As jy iemand seergemaak het, sê jammer. Kyk na hom. Sê wat jy gedoen het. Vra: kan ek help? Probeer om dit nie weer te doen nie.',
        'If you hurt someone, say sorry. Look at them. Say what you did. Ask: can I help? Try not to do it again.',
      ),
      pic: 'folded-hands',
    },
  ],
  asks: [
    k(1, 'Hoe voel hierdie gesig?|How does this face feel?', 'Bly|Happy', 'Hartseer|Sad', 'Kwaad|Angry', 'Bang|Scared', 'Bly mense glimlag.|Happy people smile.', 'grinning-face'),
    k(1, 'Hoe voel hierdie gesig?|How does this face feel?', 'Kwaad|Angry', 'Bly|Happy', 'Slaperig|Sleepy', 'Hongerig|Hungry', 'Die wenkbroue wys kwaad.|The eyebrows show anger.', 'angry-face'),
    k(1, 'Wat sê jy nadat jy iemand seergemaak het?|What do you say after you hurt someone?', 'Jammer|Sorry', 'Weg met jou|Go away', 'Ha ha|Ha ha', 'Dis myne|Mine', 'Jammer sê help.|Saying sorry helps.'),
    k(1, 'Hoe kalmeer jy?|How do you calm down?', 'Diep asem haal|Deep breaths', 'Skree|Shout', 'Slaan|Hit', 'Goed gooi|Throw things', 'Diep asem maak jou kalm.|Deep breaths make you calm.'),
    k(2, 'Watter gevoel is dit?|Which feeling is this?', 'Bekommerd|Worried', 'Bly|Happy', 'Trots|Proud', 'Slaperig|Sleepy', 'Die gesig is bekommerd.|The face looks worried.', 'worried-face'),
    k(2, 'Hoe voel jy as niemand met jou speel nie?|How do you feel when no one plays with you?', 'Alleen|Lonely', 'Opgewonde|Excited', 'Trots|Proud', 'Snaaks|Silly', 'Alleen beteken niemand is by jou nie.|Lonely means no one is with you.', 'crying-face'),
    k(2, 'Jy tel tot...|You count to...', 'Tien|Ten', 'Twee|Two', 'Vyftig|Fifty', 'Honderd|A hundred', 'Tel tot tien om te kalmeer.|Count to ten to calm down.'),
    k(2, 'Wat help as jy bekommerd is?|What helps when you are worried?', 'Met iemand praat|Talk to someone', 'Dit wegsteek en wag|Hide it and wait', 'ŉ Muur slaan|Hit a wall', 'Stil bly|Stay silent', 'Praat maak dit ligter.|Talking makes it lighter.'),
    k(2, 'Jammer dat ek jou speelgoed ___.|I am sorry I ___ your toy.', 'gebreek het|broke', 'gehou het van|liked', 'gevind het|found', 'omhels het|hugged', 'Jy sê wat jy gedoen het.|You say what you did.'),
    k(3, 'Wat is ŉ goeie manier om kwaad te wys?|What is a good way to show anger?', 'ŉ Prentjie teken|Draw a picture', 'ŉ Maat slaan|Hit a friend', 'ŉ Speelding breek|Break a toy', 'Name noem|Call names', 'Teken seermaak niemand nie.|Drawing hurts no one.'),
    k(3, 'Hoekom sê ons jammer?|Why do we say sorry?', 'Om te wys ons gee om|To show we care', 'Om die hele spel te wen|To win the whole game', 'Om lekkers te kry|To get a sweet', 'Om hard te wees|To be loud', 'Jammer wys jy gee om.|Sorry shows you care.'),
    k(3, 'Jou toring val om en jy is kwaad. Wat nou?|Your tower falls and you are angry. What now?', 'Asem haal, probeer weer|Breathe, try again', 'Skop ŉ maat se toring|Kick a friend\'s tower', 'Skree vir almal|Scream at everyone', 'Gooi die blokke|Throw the blocks', 'Kalm bly en weer probeer.|Stay calm and try again.'),
    k(3, 'Gevoelens is...|Feelings are...', 'Reg om te hê|Okay to have', 'Altyd verkeerd|Always wrong', 'ŉ Geheim|A secret', 'Dom|Silly', 'Almal het gevoelens.|Everyone has feelings.'),
    k(3, 'Bheki is bang vir donder. Wat help?|Bheki is scared of thunder. What helps?', 'ŉ Grootmens vertel|Tell a grown-up', 'Niks vir iemand sê nie|Say nothing to anyone', 'Alleen wegkruip|Hide alone', 'Daarvoor lag|Laugh at it', 'Iemand kan jou gerusstel.|Someone can comfort you.'),
    k(4, 'ŉ Vriend lyk hartseer. Wat vra jy?|A friend looks sad. What do you ask?', 'Is jy reg?|Are you okay?', 'Hoekom is jy dom?|Why are you silly?', 'Kan ek dit hê?|Can I have that?', 'Gaan weg?|Go away?', 'Vra om te wys jy gee om.|Ask to show you care.'),
    k(4, 'Sam skree as hy kwaad is. Wat is beter?|Sam shouts when angry. What is better?', 'Woorde gebruik|Use words', 'Harder slaan|Hit harder', 'ŉ Bal na ŉ maat skop|Kick a ball at a friend', 'ŉ Deur toeslaan|Slam the door', 'Sê: ek is kwaad.|Say: I am angry.'),
    k(4, 'Wat is deel van ŉ goeie jammer?|What is part of a good sorry?', 'Sê wat jy gedoen het|Say what you did', 'Blameer ŉ maat|Blame a friend', 'Wegloop|Run away', 'Sê: maak nie saak|Say: whatever', 'Wys jy verstaan.|It shows you understand.'),
    k(5, 'Zodwa is opgewonde en bang op haar eerste skooldag. Hoekom?|Zodwa is excited and scared on her first school day. Why?', 'Ons kan twee dinge voel|We can feel two things', 'Sy is regtig baie siek vandag|She is really very ill today', 'Gevoelens is stukkend|Feelings are broken', 'Sy is slaperig|She is sleepy', 'Ons kan twee gevoelens saam hê.|We can have two feelings at once.'),
  ],
};

const RIGHTS: Unit = {
  id: 'life-g-rights-responsibilities',
  title: B('Regte en verantwoordelikhede', 'Rights and responsibilities'),
  blurb: B('Wat mag ek hê, en wat moet ek doen?', 'What may I have, and what must I do?'),
  pic: 'balance-scale',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Rights and responsibilities' }],
  pages: [
    {
      title: B('Wat is ŉ reg?', 'What is a right?'),
      text: B(
        'ŉ Reg is iets wat elke kind mag hê. Jy het die reg op kos, water, ŉ veilige huis, skool, liefde en speel.',
        'A right is something every child may have. You have the right to food, water, a safe home, school, love and play.',
      ),
      pic: 'house',
      fun: B('Elke kind ter wêreld het dieselfde regte.', 'Every child in the world has the same rights.'),
    },
    {
      title: B('Wat is ŉ verantwoordelikheid?', 'What is a responsibility?'),
      text: B(
        'ŉ Verantwoordelikheid is iets wat jy moet doen. By die huis pak jy jou tas en maak jou kamer netjies. By die skool luister jy en sorg vir boeke.',
        'A responsibility is something you must do. At home you pack your bag and tidy your room. At school you listen and look after books.',
      ),
      pic: 'books',
    },
    {
      title: B('Almal het regte', 'Everyone has rights'),
      text: B(
        'Ander mense het ook regte. Jy het die reg om te leer. Jou maat het dit ook. Daarom is ons stil as die juffrou praat. Dit is respek.',
        'Other people have rights too. You have the right to learn. Your friend has it too. So we are quiet when the teacher speaks. This is respect.',
      ),
      pic: 'handshake',
    },
    {
      title: B('Omgewing en gemeenskap', 'Nature and community'),
      text: B(
        'Ons sorg ook vir die omgewing. Gooi rommel in die asblik en spaar water. In die gemeenskap gebruik ons parke en toilette mooi.',
        'We also look after nature. Put rubbish in the bin and save water. In the community we use parks and toilets with care.',
      ),
      pic: 'potted-plant',
    },
  ],
  asks: [
    k(1, 'Watter een is ŉ reg?|Which is a right?', 'Skool toe gaan|Going to school', 'Huiswerk doen|Doing homework', 'Jou kamer opruim|Tidying your room', 'Die hond kos gee|Feeding the dog', 'Elke kind mag leer.|Every child may learn.', 'school'),
    k(1, 'Watter een is ŉ verantwoordelikheid?|Which is a responsibility?', 'Jou kamer opruim|Tidy your room', 'Kos om te eet|Food to eat', 'ŉ Veilige huis|A safe home', 'Tyd om te speel|Time to play', 'Dit is jou werk.|It is your job.'),
    k(1, 'Elke kind het die reg om...|Every child has the right to...', 'Veilig te wees|Be safe', 'Ander te slaan|Hit others', 'Goed te vat|Take things', 'Onbeskof te wees|Be rude', 'Almal verdien veiligheid.|Everyone deserves safety.'),
    k(1, 'Wat wys ons as ons luister?|What do we show when we listen?', 'Respek|Respect', 'Kwaadheid|Anger', 'Vrees|Fear', 'Trots|Pride', 'Luister wys respek.|Listening shows respect.'),
    k(2, 'Skoon water is ŉ...|Clean water is a...', 'Reg|Right', 'Verantwoordelikheid|Responsibility', 'Straf|Punishment', 'Speelding|Toy', 'Elke kind mag skoon water hê.|Every child may have clean water.', 'droplet'),
    k(2, 'Sorg vir skoolboeke is ŉ...|Looking after school books is a...', 'Verantwoordelikheid|Responsibility', 'Reg|Right', 'Prys|Prize', 'Speletjie|Game', 'Dit is jou werk.|It is your job.', 'books'),
    k(2, 'Waar sit jy rommel?|Where do you put rubbish?', 'In die asblik|In the bin', 'Op die grond|On the ground', 'In die rivier|In the river', 'Onder die lessenaar|Under the desk', 'Die asblik hou ons omgewing skoon.|The bin keeps our place clean.', 'wastebasket'),
    k(2, 'Watter een is jou taak by die huis?|Which is your job at home?', 'Jou skooltas pak|Pack your school bag', 'Die gesin se aandete kook|Cook the family dinner', 'Al die rekenings betaal|Pay all the bills', 'Die kar bestuur|Drive the car', 'Kinders kan met kleiner take help.|Children can help with smaller jobs.'),
    k(2, 'Wie se regte tel?|Whose rights count?', 'Almal s\'n|Everyone\'s', 'Net myne|Only mine', 'Net seuns s\'n|Only boys\'', 'Net grootmense s\'n|Only grown-ups\'', 'Almal het regte.|Everyone has rights.'),
    k(3, 'Hoekom is ons stil as die juffrou praat?|Why are we quiet when the teacher speaks?', 'Om ander te respekteer|To respect others', 'Om in die klas te slaap|To sleep in the class', 'Om weg te kruip|To hide', 'Om vreemd te wees|To be strange', 'Almal het die reg om te leer.|Everyone has the right to learn.'),
    k(3, 'Wie sorg vir die park?|Who looks after the park?', 'Almal|Everyone', 'Net die burgemeester|Only the mayor', 'Niemand|No one', 'Net voëls|Only birds', 'Die park behoort aan almal.|The park belongs to everyone.', 'national-park'),
    k(3, 'Jy mag speel, maar jy moet...|You may play, but you must...', 'Niemand seermaak nie|Not hurt anyone', 'Speelgoed breek as jy wil|Break toys if you like', 'Stil bly|Stay silent', 'Wegloop|Run away', 'Regte kom met verantwoordelikhede.|Rights come with responsibilities.'),
    k(3, 'Wat spaar water?|What saves water?', 'Die kraan toedraai|Closing the tap', 'Die kraan laat loop|Leaving it running', 'Die bad volmaak|Filling the bath', 'Die pad natgooi|Watering the road', 'Moenie water mors nie.|Do not waste water.', 'droplet'),
    k(3, 'Wat wys respek?|What shows respect?', 'Op jou beurt wag|Wait your turn', 'Voor in die ry indruk|Push in at the front', 'ŉ Speelding vat|Take a toy', 'Skree|Shout', 'Beurte is regverdig.|Turns are fair.'),
    k(4, 'Almal het die reg om veilig te voel. Wat moet ons doen?|Everyone has the right to feel safe. What must we do?', 'Niemand boelie nie|Not bully anyone', 'So vinnig as ons kan hardloop|Run as fast as we can', 'Hard wees|Be loud', 'Skool oorslaan|Skip school', 'Ons moet ander veilig hou.|We must keep others safe.'),
    k(4, '"Ek mag leer" gaan saam met...|"I may learn" goes with...', 'Ek moet luister|I must listen', 'Ek mag skree|I may shout', 'Ek mag slaap|I may sleep', 'Ek mag uithardloop|I may run out', 'Reg en verantwoordelikheid gaan saam.|A right and a responsibility go together.'),
    k(4, 'Wie het die reg om veilig te wees by die skool?|Who has the right to be safe at school?', 'Elke kind|Every child', 'Net groot kinders|Only big children', 'Net die onderwyser|Only the teacher', 'Net die hoof|Only the principal', 'Almal in die skool is veilig.|Everyone at school is safe.'),
    k(5, 'Thandi sê: "Ek mag speel, dus speel ek in die pad." Wat is verkeerd?|Thandi says: "I may play, so I play in the road." What is wrong?', 'Ander se veiligheid tel|Safety matters', 'Paaie is pret|Roads are fun', 'Niks is verkeerd|Nothing is wrong', 'Speel is nie ŉ reg nie|Play is not a right', 'Ons regte moet veilig bly.|Our rights must stay safe.'),
  ],
};

const WEATHER: Unit = {
  id: 'life-g-weather-seasons',
  title: B('Weer en seisoene', 'Weather and seasons'),
  blurb: B('Sonnig, reënerig, winderig: en die vier seisoene van die jaar.', 'Sunny, rainy, windy: and the four seasons of the year.'),
  pic: 'sun-behind-cloud',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: The weather' }, { grade: 2, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Seasons' }],
  pages: [
    {
      title: B('Die weer', 'The weather'),
      text: B(
        'Die weer kan warm, koud, sonnig, winderig, mistig of reënerig wees. Ons kyk elke dag buite en teken ŉ simbool: ŉ son, ŉ wolk of reëndruppels.',
        'The weather can be hot, cold, sunny, windy, foggy or rainy. Each day we look outside and draw a symbol: a sun, a cloud or raindrops.',
      ),
      pic: 'sun-behind-cloud',
    },
    {
      title: B('Weer en klere', 'Weather and clothes'),
      text: B(
        'Warm dag: ŉ hoed en ligte klere. Koue dag: ŉ trui en baadjie. Reën: ŉ reënjas of sambreel. Kyk nooit reguit na die son nie.',
        'Hot day: a hat and light clothes. Cold day: a jersey and jacket. Rain: a raincoat or umbrella. Never look straight at the sun.',
      ),
      pic: 'umbrella-with-rain-drops',
      fun: B('Die son kan jou oë seermaak.', 'The sun can hurt your eyes.'),
    },
    {
      title: B('Vier seisoene', 'Four seasons'),
      text: B(
        'Die jaar het vier seisoene: somer, herfs, winter en lente. In Suid-Afrika is Desember somer. Dit is warm. Winter is koud.',
        'The year has four seasons: summer, autumn, winter and spring. In South Africa December is summer. It is hot. Winter is cold.',
      ),
      diagram: diagram(SEASONS, [
        part('summer', 268, 88, 'Somer|Summer', 'Warm en sonnig. Desember tot Februarie.|Hot and sunny. December to February.'),
        part('autumn', 270, 212, 'Herfs|Autumn', 'Blare word bruin. Maart tot Mei.|Leaves turn brown. March to May.'),
        part('winter', 120, 205, 'Winter|Winter', 'Koud en reënerig. Junie tot Augustus.|Cold and rainy. June to August.'),
        part('spring', 118, 82, 'Lente|Spring', 'Blomme kom uit. September tot November.|Flowers come out. September to November.'),
      ]),
    },
    {
      title: B('Seisoene en ons', 'Seasons and us'),
      text: B(
        'In die lente saai boere saad. In die somer groei plante. In die herfs oes hulle. Sommige voëls vlieg ver na warm plekke. Diere kry dik pelse vir die winter.',
        'In spring farmers sow seeds. In summer plants grow. In autumn they harvest. Some birds fly far away to warm places. Animals grow thick coats for winter.',
      ),
      pic: 'seedling',
    },
  ],
  asks: [
    k(1, 'Watter weer is dit?|What weather is this?', 'Reënerig|Rainy', 'Sonnig|Sunny', 'Winderig|Windy', 'Mistig|Foggy', 'Reëndruppels wys reën.|Raindrops show rain.', 'cloud-with-rain'),
    k(1, 'Watter seisoen is die koudste?|Which season is the coldest?', 'Winter|Winter', 'Somer|Summer', 'Lente|Spring', 'Herfs|Autumn', 'Winter is koud.|Winter is cold.'),
    k(1, 'Wat neem jy saam as dit reën?|What do you take when it rains?', 'ŉ Sambreel|An umbrella', 'ŉ Sonbril|Sunglasses', 'ŉ Sonhoed|A sun hat', 'ŉ Sonroom|Sunscreen', 'ŉ Sambreel hou jou droog.|An umbrella keeps you dry.', 'umbrella'),
    k(1, 'Hoeveel seisoene is daar?|How many seasons are there?', 'Vier|Four', 'Twee|Two', 'Drie|Three', 'Vyf|Five', 'Somer, herfs, winter en lente.|Summer, autumn, winter and spring.'),
    k(2, 'In watter seisoen is dit warmste?|In which season is it hottest?', 'Somer|Summer', 'Winter|Winter', 'Lente|Spring', 'Herfs|Autumn', 'Somer is warm en sonnig.|Summer is hot and sunny.', 'sun'),
    k(2, 'Watter seisoen kom ná winter?|Which season comes after winter?', 'Lente|Spring', 'Somer|Summer', 'Herfs|Autumn', 'Winter|Winter', 'Ná winter kom lente.|Spring follows winter.'),
    k(2, 'Wanneer oes boere?|When do farmers harvest?', 'Herfs|Autumn', 'Winter|Winter', 'Lente|Spring', 'Somer|Summer', 'Hulle oes in die herfs.|They harvest in autumn.'),
    k(2, 'Wat dra jy op ŉ koue dag?|What do you wear on a cold day?', 'ŉ Trui|A jersey', 'ŉ Kortbroek|Shorts', 'ŉ Swemklere|A swimming costume', 'Sandale|Sandals', 'ŉ Trui hou jou warm.|A jersey keeps you warm.'),
    k(2, 'Watter weer maak dit moeilik om te sien?|Which weather makes it hard to see?', 'Mistig|Foggy', 'Sonnig|Sunny', 'Warm|Hot', 'Winderig|Windy', 'Mis is soos ŉ wolk op die grond.|Fog is like a cloud on the ground.', 'fog'),
    k(3, 'Wanneer saai boere saad?|When do farmers sow seeds?', 'Lente|Spring', 'Herfs|Autumn', 'Winter|Winter', 'Somer|Summer', 'In die lente begin plante groei.|In spring plants start to grow.', 'seedling'),
    k(3, 'Hoekom vlieg sommige voëls weg?|Why do some birds fly away?', 'Om warm plekke te kry|To find warm places', 'Om skool te kry|To find school', 'Om vriende te besoek|To visit friends', 'Om te slaap|To sleep', 'Hulle soek warmte en kos.|They look for warmth and food.'),
    k(3, 'In Suid-Afrika, watter maand is somer?|In South Africa, which month is summer?', 'Desember|December', 'Junie|June', 'Julie|July', 'Augustus|August', 'Desember is warm hier.|December is hot here.'),
    k(3, 'Watter weer laat ŉ vlieër vlieg?|Which weather lets a kite fly?', 'Winderig|Windy', 'Mistig|Foggy', 'Reënerig|Rainy', 'Windstil|Still', 'Wind hou ŉ vlieër in die lug.|Wind holds a kite up.', 'kite'),
    k(3, 'Hoekom kyk jy nooit reguit na die son nie?|Why never look straight at the sun?', 'Dit maak jou oë seer|It hurts your eyes', 'Dit is baie koud daar bo|It is very cold up there', 'Dit is te ver weg|It is much too far away', 'Dit is veels te hard|It is far too loud', 'Die son is te helder.|The sun is too bright.'),
    k(4, 'Dit is Julie in Kaapstad. Watter seisoen?|It is July in Cape Town. Which season?', 'Winter|Winter', 'Somer|Summer', 'Lente|Spring', 'Herfs|Autumn', 'Julie is in winter.|July is in winter.'),
    k(4, 'Dit is warm en sonnig. Wat is die beste?|It is hot and sunny. What is best?', 'Hoed en water|A hat and water', 'Reënjas en stewels|Raincoat and boots', 'ŉ Dik trui|A thick jersey', 'Sambreel en trui|Umbrella and jersey', 'Beskerm jou teen die son.|Protect yourself from the sun.'),
    k(4, 'Boere saai in die lente en oes in die herfs. Wat gebeur in die somer?|Farmers sow in spring and harvest in autumn. What happens in summer?', 'Plante groei|Plants grow', 'Saad word gesaai|Seeds are sown', 'Vrugte word gepluk|Fruit is picked', 'Diere slaap|Animals sleep', 'Tussen saai en oes groei plante.|Plants grow between sowing and harvest.'),
    k(5, 'Wat is die volgorde ná somer?|What is the order after summer?', 'Herfs, winter, lente|Autumn, winter, spring', 'Lente, winter, herfs|Spring, winter, autumn', 'Winter, herfs, lente|Winter, autumn, spring', 'Herfs, lente, winter|Autumn, spring, winter', 'Die jaar gaan in ŉ sirkel.|The year goes in a circle.'),
  ],
};

const NEEDS_FOOD: Unit = {
  id: 'life-g-needs-food',
  title: B('Wat ons nodig het en ons kos', 'What we need and our food'),
  blurb: B('Water, lug en kos, en hoe ons kos vars hou.', 'Water, air and food, and how we keep food fresh.'),
  pic: 'red-apple',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: What do we need to live?' }, { grade: 1, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Food' }],
  pages: [
    {
      title: B('Wat ons nodig het', 'What we need'),
      text: B(
        'Mense, diere en plante het water, lug en kos nodig. Plante het ook sonlig nodig. Sonder dit kan hulle nie lewe nie.',
        'People, animals and plants need water, air and food. Plants also need sunlight. Without these they cannot live.',
      ),
      pic: 'droplet',
    },
    {
      title: B('Waar kos vandaan kom', 'Where food comes from'),
      text: B(
        'Vrugte en groente groei aan plante. Melk kom van koeie. Eiers kom van henne. Vleis kom van diere.',
        'Fruit and vegetables grow on plants. Milk comes from cows. Eggs come from hens. Meat comes from animals.',
      ),
      pic: 'cow-face',
    },
    {
      title: B('Kos help ons', 'Food helps us'),
      text: B(
        'Sommige kos laat ons groei. Sommige gee energie om te speel. Sommige hou ons gesond. Eet gesonde kos, en nie te veel nie. Lekkers is net ŉ bietjie.',
        'Some food helps us grow. Some gives energy to play. Some keeps us healthy. Eat healthy food, and not too much. Sweets are only a little.',
      ),
      pic: 'red-apple',
    },
    {
      title: B('Kos bewaar', 'Keeping food'),
      text: B(
        'Vars kos word gou sleg. Ons hou dit koud in die yskas. Ons kan kos vries, blik of droog maak, soos gedroogde vrugte. Maak kos toe teen vlieë.',
        'Fresh food goes bad fast. We keep it cold in the fridge. We can freeze, tin or dry food, like dried fruit. Cover food from flies.',
      ),
      pic: 'canned-food',
    },
  ],
  asks: [
    k(1, 'Plante het water, lug en... nodig.|Plants need water, air and...', 'Sonlig|Sunlight', 'Lekkers|Lots of sweets', 'Speelgoed|Toys', 'Skoene|Shoes', 'Plante gebruik sonlig om te groei.|Plants use sunlight to grow.', 'sun'),
    k(1, 'Melk kom van ŉ...|Milk comes from a...', 'Koei|Cow', 'Hen|Hen', 'Vark|Pig', 'Vis|Fish', 'Koeie gee melk.|Cows give milk.', 'cow-face'),
    k(1, 'Eiers kom van ŉ...|Eggs come from a...', 'Hen|Hen', 'Koei|Cow', 'Skaap|Sheep', 'Padda|Frog', 'Henne lê eiers.|Hens lay eggs.', 'egg'),
    k(1, 'Waar groei ŉ appel?|Where does an apple grow?', 'Aan ŉ boom|On a tree', 'In die see|In the sea', 'Onder die grond|Under the ground', 'Aan ŉ koei|On a cow', 'Appels groei aan bome.|Apples grow on trees.', 'red-apple'),
    k(2, 'Wat het alle lewende dinge nodig?|What do all living things need?', 'Water|Water', 'Lekkers|Sweets', 'Speelgoed|Toys', 'Televisie|Television', 'Sonder water kan niks lewe nie.|Nothing can live without water.', 'droplet'),
    k(2, 'Waar hou ons bevrore kos?|Where do we keep frozen food?', 'In die vrieskas|In the freezer', 'In die kas|In the cupboard', 'In die son|In the sun', 'Op die tafel|On the table', 'Die vrieskas is baie koud.|The freezer is very cold.'),
    k(2, 'Watter een is ŉ gesonde keuse?|Which is a healthy choice?', 'ŉ Appel|An apple', 'Lekkers|Sweets', 'Skyfies|Chips', 'Koeldrank|Fizzy drink', 'Vrugte hou ons gesond.|Fruit keeps us healthy.'),
    k(2, 'Wat hou kos koud?|What keeps food cold?', 'Die yskas|The fridge', 'Die warm oond|The hot oven', 'Die stoof|The stove', 'Die son|The sun', 'Die yskas is koud.|The fridge is cold.'),
    k(2, 'Hoekom eet ons kos?|Why do we eat food?', 'Vir energie|For energy', 'Om slaperig te wees|To be sleepy', 'Om hard te wees|To be loud', 'Om verveeld te wees|To be bored', 'Kos gee energie en help ons groei.|Food gives energy and helps us grow.'),
    k(3, 'Watter een is gedroogde kos?|Which is dried food?', 'Gedroogde vrugte|Dried fruit', 'Vars melk|Fresh milk', 'Bevrore ertjies|Frozen peas', 'Roomys|Ice cream', 'Droog maak kos lank goed.|Drying keeps food for long.'),
    k(3, 'Watter kos is ingeblik?|Which food is tinned?', 'Gebakte boontjies|Baked beans', 'ŉ Vars appel|A fresh apple', 'ŉ Rou eier|A raw egg', 'Warm brood|Warm bread', 'Blikkies hou kos veilig.|Tins keep food safe.', 'canned-food'),
    k(3, 'Hoekom maak ons kos toe?|Why do we cover food?', 'Teen vlieë|To keep flies off', 'Om dit soet te maak|To make it sweet', 'Om dit vinnig te maak|To make it fast', 'Om dit weg te steek|To hide it', 'Vlieë dra kieme.|Flies carry germs.'),
    k(3, 'Te veel lekkers is...|Too many sweets are...', 'Nie gesond nie|Not healthy', 'Die beste vir jou|Best for you', 'Goed vir tande|Good for teeth', 'Elke dag nodig|Needed every day', 'Eet lekkers net ŉ bietjie.|Eat sweets only a little.', 'lollipop'),
    k(3, 'Watter kos is vars?|Which food is fresh?', 'ŉ Ryp tamatie|A ripe tomato', 'Ingemaakte ertjies|Tinned peas', 'Droë boontjies|Dried beans', 'Bevrore vis|Frozen fish', 'Vars is net gepluk.|Fresh means just picked.', 'tomato'),
    k(4, 'Ouma koop vis en wil dit ŉ maand hou. Wat is die beste?|Gran buys fish and wants to keep it for a month. What is best?', 'Vries dit|Freeze it', 'Los dit op die tafel|Leave it on the table', 'Sit dit in die son|Put it in the sun', 'Sit dit in die kas|Put it in a cupboard', 'Vries hou kos lank vars.|Freezing keeps food for long.'),
    k(4, 'Ma pak middagete vir ŉ lang warm dag. Wat hou dit vars?|Mum packs lunch for a long hot day. What keeps it fresh?', 'ŉ Koeltas|A cooler bag', 'ŉ Sonnige venster|A sunny window', 'ŉ Warm kar|A hot car', 'ŉ Oop blik|An open tin', 'Koue hou kos vars.|Cold keeps food fresh.'),
    k(4, 'ŉ Plant het water en lug. Wat nog?|A plant has water and air. What else does it need?', 'Sonlig|Sunlight', 'Lekkers|Lots of sweets', 'Melk|Milk', 'Skyfies|Chips', 'Plante het sonlig nodig.|Plants need sunlight.', 'seedling'),
    k(5, 'ŉ Boer het mielies, melk, eiers en appels. Wat kom van plante?|A farmer has maize, milk, eggs and apples. What comes from plants?', 'Mielies en appels|Maize and apples', 'Melk en eiers|Milk and eggs', 'Eiers en appels|Eggs and apples', 'Melk en mielies|Milk and maize', 'Mielies en appels groei aan plante.|Maize and apples grow on plants.', 'ear-of-corn'),
  ],
};

const FOOD_GROUPS: Unit = {
  id: 'life-g-food-groups',
  title: B('Voedselgroepe', 'Food groups'),
  blurb: B('Wat is op ŉ gesonde bord?', 'What goes on a healthy plate?'),
  pic: 'fork-and-knife-with-plate',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Healthy eating habits (food groups)' }],
  pages: [
    {
      title: B('Vrugte en groente', 'Fruit and vegetables'),
      text: B(
        'Kos het groepe. Vrugte en groente gee ons vitamiene. Vitamiene hou ons gesond. Appels, wortels en spinasie is vrugte en groente.',
        'Food has groups. Fruit and vegetables give us vitamins. Vitamins keep us healthy. Apples, carrots and spinach are fruit and vegetables.',
      ),
      pic: 'broccoli',
    },
    {
      title: B('Energie en bouers', 'Energy and builders'),
      text: B(
        'Brood, pap en rys is koolhidrate. Dit gee energie. Eiers, bone, vleis en neute is proteïene. Dit help ons groei.',
        'Bread, pap and rice are carbohydrates. They give energy. Eggs, beans, meat and nuts are proteins. They help us grow.',
      ),
      pic: 'bread',
    },
    {
      title: B('Suiwel', 'Dairy'),
      text: B(
        'Melk, kaas en jogurt is suiwel. Suiwel maak bene en tande sterk. ŉ Eier is nie suiwel nie. Dit is proteïen.',
        'Milk, cheese and yoghurt are dairy. Dairy makes bones and teeth strong. An egg is not dairy. It is protein.',
      ),
      pic: 'glass-of-milk',
    },
    {
      title: B('ŉ Gebalanseerde bord', 'A balanced plate'),
      text: B(
        'ŉ Gebalanseerde bord het ŉ bietjie van elke groep. Kyk na die bord. Lekkers en skyfies is net ŉ bietjie.',
        'A balanced plate has a little of each group. Look at the plate. Sweets and chips are only a little.',
      ),
      diagram: diagram(PLATE, [
        part('veg', 150, 105, 'Vrugte en groente|Fruit and vegetables', 'Gee vitamiene en hou ons gesond.|Give vitamins and keep us healthy.'),
        part('carb', 269, 101, 'Koolhidrate|Carbohydrates', 'Brood, pap en rys gee energie.|Bread, pap and rice give energy.'),
        part('protein', 252, 200, 'Proteïene|Proteins', 'Eiers, bone, vleis en neute help ons groei.|Eggs, beans, meat and nuts help us grow.'),
        part('dairy', 152, 210, 'Suiwel|Dairy', 'Melk, kaas en jogurt maak bene sterk.|Milk, cheese and yoghurt make bones strong.'),
      ]),
    },
  ],
  asks: [
    k(1, 'Tot watter groep behoort ŉ appel?|Which group is an apple in?', 'Vrugte en groente|Fruit and vegetables', 'Suiwelprodukte|Dairy products', 'Proteïene en vleis|Proteins and meat', 'Koolhidrate en graan|Carbohydrates and grain', 'ŉ Appel is ŉ vrug.|An apple is a fruit.', 'red-apple'),
    k(1, 'Melk is...|Milk is...', 'Suiwel|Dairy', 'Proteïen|Protein', 'ŉ Vrug|A fruit', 'Koolhidraat|A carbohydrate', 'Melk kom van koeie.|Milk comes from cows.', 'glass-of-milk'),
    k(1, 'ŉ Eier is ŉ...|An egg is a...', 'Proteïen|Protein', 'Suiwelkos|Dairy foods', 'Koolhidraat|Carbohydrate', 'Groente|Vegetable', 'Eiers help ons groei.|Eggs help us grow.', 'egg'),
    k(1, 'Brood gee ons...|Bread gives us...', 'Energie|Energy', 'Slaap|Sleep', 'Geraas|Noise', 'Kleur|Colour', 'Koolhidrate gee energie.|Carbohydrates give energy.', 'bread'),
    k(2, 'Vitamiene kom van...|Vitamins come from...', 'Vrugte en groente|Fruit and vegetables', 'Lekkers en sjokolade|Sweets and chocolates', 'Skyfies en koeldrank|Chips and fizzy drink', 'Suiker en heuning|Sugar and honey', 'Vrugte en groente het vitamiene.|Fruit and vegetables have vitamins.'),
    k(2, 'Kaas is...|Cheese is...', 'Suiwel|Dairy', 'ŉ Groente|A vegetable', 'ŉ Koolhidraat|A carbohydrate', 'ŉ Vrug|A fruit', 'Kaas word van melk gemaak.|Cheese is made from milk.', 'cheese-wedge'),
    k(2, 'Watter een is ŉ koolhidraat?|Which is a carbohydrate?', 'Pap|Pap', 'Eier|Egg', 'Melk|Milk', 'Wortel|Carrot', 'Pap gee energie.|Pap gives energy.'),
    k(2, 'Watter een is ŉ proteïen?|Which is a protein?', 'Bone|Beans', 'Rys|Rice', 'Appel|Apple', 'Jogurt|Yoghurt', 'Bone help ons groei.|Beans help us grow.'),
    k(2, 'Wat maak bene en tande sterk?|What makes bones and teeth strong?', 'Melk|Milk', 'Lekkers|Sweets', 'Skyfies|Chips', 'Koeldrank|Fizzy drink', 'Suiwel maak bene sterk.|Dairy makes bones strong.'),
    k(3, 'Watter groep gee mees energie?|Which group mostly gives energy?', 'Koolhidrate|Carbohydrates', 'Suiwel en kaas|Dairy and cheese', 'Vitamiene|Vitamins', 'Proteïene|Proteins', 'Brood, pap en rys gee energie.|Bread, pap and rice give energy.'),
    k(3, 'Watter is almal proteïene?|Which are all proteins?', 'Eiers, bone, neute|Eggs, beans, nuts', 'Melk, kaas, jogurt|Milk, cheese, yoghurt', 'Brood, pap, rys|Bread, pap, rice', 'Appel, peer, wortel|Apple, pear, carrot', 'Hierdie help ons groei.|These help us grow.'),
    k(3, 'Vitamiene hou ons...|Vitamins keep us...', 'Gesond|Healthy', 'Moeg|Tired', 'Hongerig|Hungry', 'Koud|Cold', 'Vitamiene beskerm ons liggaam.|Vitamins protect our body.'),
    k(3, 'Watter twee is koolhidrate?|Which two are carbohydrates?', 'Brood en rys|Bread and rice', 'Melk en kaas|Milk and cheese', 'Eier en bone|Egg and beans', 'Appel en peer|Apple and pear', 'Brood en rys gee energie.|Bread and rice give energy.'),
    k(3, 'ŉ Wortel is...|A carrot is...', 'ŉ Groente|A vegetable', 'Suiwel|Dairy', 'ŉ Proteïen|A protein', 'ŉ Lekker|A sweet', 'Wortels is groente.|Carrots are vegetables.', 'carrot'),
    k(4, 'ŉ Gebalanseerde bord het...|A balanced plate has...', 'ŉ Bietjie van elke groep|A little of each group', 'Net lekkers en sjokolade|Only sweets and chocolate', 'Net brood|Only bread', 'Net vleis|Only meat', 'Ons liggaam het almal nodig.|Our body needs them all.'),
    k(4, 'Watter een is nie suiwel nie?|Which is not dairy?', 'Eier|Egg', 'Melk|Milk', 'Kaas|Cheese', 'Jogurt|Yoghurt', 'ŉ Eier is proteïen.|An egg is protein.', 'egg'),
    k(4, 'Middagete: pap, bone, spinasie. Watter groep ontbreek?|Lunch: pap, beans, spinach. Which group is missing?', 'Suiwel|Dairy', 'Proteïen|Protein', 'Koolhidraat|Carbohydrate', 'Vitamiene|Vitamins', 'Pap is energie, bone proteïen, spinasie vitamiene.|Pap is energy, beans protein, spinach vitamins.'),
    k(5, 'Watter middagete is die beste gebalanseer?|Which lunch is best balanced?', 'Rys, eier, tamatie|Rice, egg, tomato', 'Skyfies en lekkers|Chips and sweets', 'Brood en konfyt|Bread and jam', 'Koek en sap|Cake and juice', 'Dit het energie, proteïen en vitamiene.|It has energy, protein and vitamins.'),
  ],
};

export const UNITS_LIFE2: Unit[] = [PUBLIC_SAFETY, ROAD_SAFETY, DISASTERS, FRIENDS, SPECIAL, FEELINGS, RIGHTS, WEATHER, NEEDS_FOOD, FOOD_GROUPS];
