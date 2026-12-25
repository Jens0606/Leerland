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
        'Moenie by ’n stortingsterrein, ’n spoorlyn, ’n besige pad of ’n bouterrein speel nie. By die stortingsterrein lê skerp goed en gif. By die bouterrein kan swaar goed val. Speel liewer in die park.',
        'Do not play at a rubbish dump, a railway line, a busy road or a building site. At the dump there are sharp things and poison. At the building site heavy things can fall. Rather play in the park.',
      ),
      pic: 'construction',
      fun: B('’n Trein kan nie vinnig stop nie.', 'A train cannot stop quickly.'),
    },
    {
      title: B('Waarskuwingstekens', 'Warning signs'),
      text: B(
        'Tekens waarsku ons. ’n Rooi sirkel met ’n wit streep beteken: moenie ingaan nie. Die weerligstraal is elektrisiteit. Die doodskop is gif. Die vlam is vir goed wat maklik brand.',
        'Signs warn us. A red circle with a white bar means: do not go in. The lightning bolt is electricity. The skull is poison. The flame is for things that burn easily.',
      ),
      diagram: diagram(SIGNS, [
        part('noentry', 110, 80, 'Moenie ingaan nie|Do not enter', '’n Rooi sirkel met ’n streep. Gaan nie hier in nie.|A red circle with a bar. Do not go in here.'),
        part('bolt', 290, 88, 'Elektrisiteit|Electricity', 'Die weerligstraal waarsku vir elektriese drade.|The lightning bolt warns of electric wires.'),
        part('skull', 110, 207, 'Gif|Poison', 'Die doodskop beteken gif. Moenie aanraak of drink nie.|The skull means poison. Do not touch or drink it.'),
        part('flame', 290, 227, 'Vuurgevaar|Fire danger', 'Die vlam waarsku vir goed wat maklik brand.|The flame warns of things that burn easily.'),
      ]),
    },
    {
      title: B('Veilig met taxi en trein', 'Safe taxi and train rides'),
      text: B(
        'Wag vir die taxi op die sypaadjie. Klim in as dit stilstaan. Moenie by ’n oop deur ry nie: wag vir die volgende taxi. By die stasie staan jy ver van die rand. Gebruik die voetbrug oor die spoor.',
        'Wait for the taxi on the pavement. Get in when it has stopped. Do not ride at an open door: wait for the next taxi. At the station, stand back from the edge. Use the footbridge over the tracks.',
      ),
      pic: 'oncoming-taxi',
    },
    {
      title: B('Drade, gif en vuur', 'Wires, poison and fire'),
      text: B(
        'Bly weg van drade wat afhang. Raak nooit met nat hande aan ’n prop nie: water laat elektrisiteit deur. Paraffien, petrol en onkruiddoder is gif. Petrol en paraffien brand ook maklik. Hou dit in hul eie bottels.',
        'Stay away from hanging wires. Never touch a plug with wet hands: water lets electricity through. Paraffin, petrol and weed killer are poison. Petrol and paraffin also burn easily. Keep them in their own bottles.',
      ),
      pic: 'high-voltage',
    },
  ],
  asks: [
    k(1, 'Wat beteken ’n rooi sirkel met ’n wit streep?|What does a red circle with a white bar mean?', 'Moenie ingaan nie|Do not go in', 'Stop en wag hier eers|Stop and wait here first', 'Hier is gif|There is poison here', 'Pas op vir vuur|Beware of fire', 'Die streep keer jou, soos ’n toe hek.|The bar stops you, like a closed gate.', 'no-entry'),
    k(1, 'Wat beteken ’n doodskop op ’n bottel?|What does a skull on a bottle mean?', 'Dit is gif|It is poison', 'Dit brand maklik|It burns easily', 'Dit kan jou skok|It can shock you', 'Dit breek maklik|It breaks easily', 'Moenie dit aanraak, ruik of drink nie.|Do not touch, smell or drink it.', 'skull-and-crossbones'),
    k(1, 'Watter teken waarsku vir elektriese drade?|Which sign warns of electric wires?', '’n Weerligstraal|A lightning bolt', '’n Doodskop|A skull', '’n Vlam|A flame', '’n Rooi sirkel|A red circle', 'Elektrisiteit kan jou skok, soos weerlig.|Electricity can shock you, like lightning.'),
    k(1, 'Waar wag jy vir ’n taxi?|Where do you wait for a taxi?', 'Op die sypaadjie|On the pavement', 'Op die rand van die pad|On the edge of the road', 'Agter ’n ander taxi|Behind another taxi', 'Tussen geparkeerde karre|Between parked cars', 'Op die sypaadjie is jy weg van die verkeer.|On the pavement you are away from the traffic.', 'oncoming-taxi'),
    k(2, 'Hoekom is ’n spoorlyn so gevaarlik?|Why is a railway line so dangerous?', '’n Trein kan nie vinnig stop nie|A train cannot stop quickly', 'Treine ry net in die nag|Trains run only at night', 'Die spoor is altyd warm|The track is always hot', 'Die trein ry van die spoor af|The train leaves the track', 'Selfs as die drywer rem, ry die trein nog ver.|Even when the driver brakes, the train still goes far.', 'railway-track'),
    k(2, 'Hoe kom jy veilig oor die spoor by ’n stasie?|How do you cross the tracks safely at a station?', 'Met die voetbrug|By the footbridge', 'Waar daar nie ’n trein is nie|Where there is no train', 'Voor ’n trein wat stilstaan|In front of a train standing still', 'By die punt van die platform|At the end of the platform', '’n Trein kan enige tyd kom of wegtrek.|A train can come or pull away at any time.'),
    k(2, 'Watter twee is gif én brand maklik?|Which two are poison and also burn easily?', 'Petrol en paraffien|Petrol and paraffin', 'Skoonmaakasyn en sout|Cleaning vinegar and salt', 'Kookolie en melk|Cooking oil and milk', 'Seep en water|Soap and water', 'Hou dit weg van vuur en van kinders.|Keep them away from fire and from children.'),
    k(2, '’n Vragmotor het ’n vlam op ’n teken. Wat beteken dit?|A truck has a flame on a sign. What does it mean?', 'Die vrag brand maklik|The load burns easily', 'Die enjin word te warm|The engine gets too hot', 'Die vrag is gif|The load is poison', 'Die vrag is warm kos|The load is hot food', 'Die vlam waarsku: hou vuur weg.|The flame warns: keep fire away.'),
    k(2, 'Wat maak ’n stortingsterrein gevaarlik?|What makes a rubbish dump dangerous?', 'Skerp goed en gif|Sharp things and poison', 'Vinnige treine|Fast trains', 'Hoë elektriese drade|High electric wires', 'Diep swembaddens|Deep swimming pools', 'Glas, roes en gif lê onder die rommel.|Glass, rust and poison lie under the rubbish.'),
    k(3, '’n Draad hang van ’n kragpaal af. Wat doen jy?|A wire hangs down from a power pole. What do you do?', 'Bly weg en vertel ’n grootmens|Stay away and tell a grown-up', 'Toets dit eers met ’n droë stok|First test it with a dry stick', 'Trek dit uit die pad|Pull it out of the way', 'Kyk of dit warm is|Feel if it is hot', 'Jy kan nie sien of daar krag in die draad is nie.|You cannot see if there is power in the wire.'),
    k(3, 'Iemand hou paraffien in ’n koeldrankbottel. Wat kan gebeur?|Someone keeps paraffin in a cool-drink bottle. What can happen?', '’n Kind drink dit per ongeluk|A child drinks it by mistake', 'Die paraffien word skoon|The paraffin becomes clean', 'Die paraffien hou op brand|The paraffin stops burning', 'Die paraffien word soet|The paraffin turns sweet', 'Hou gif in sy eie bottel, met ’n etiket op.|Keep poison in its own bottle, with a label on it.'),
    k(3, 'Net by die taxi se oop deur is nog plek. Wat doen jy?|The only space is at the taxi’s open door. What do you do?', 'Wag vir die volgende taxi|Wait for the next taxi', 'Hou styf vas en ry saam|Hold on tight and ride', 'Sit op iemand se skoot|Sit on someone’s lap', 'Vra hom om stadig te ry|Ask him to drive slowly', 'By ’n oop deur kan jy uitval, al ry die taxi stadig.|At an open door you can fall out, even if the taxi goes slowly.'),
    k(3, 'Hoekom raak jy nooit met nat hande aan ’n prop nie?|Why do you never touch a plug with wet hands?', 'Water laat elektrisiteit deur|Water lets electricity through', 'Water laat die prop afbreek|Water makes the plug snap', 'Die prop word te koud|The plug gets too cold', 'Die krag raak dan op|Then the power runs out', 'Die krag kan deur die water na jou lyf gaan.|The power can go through the water into your body.', 'electric-plug'),
    k(3, 'Jou maats wil op ’n bouterrein speel. Wat sê jy?|Your friends want to play on a building site. What do you say?', '“Kom ons gaan park toe”|“Let’s go to the park”', '“Kom ons dra skoene”|“Let’s wear shoes”', '“Kom ons wag tot saans”|“Let’s wait until evening”', '“Kom ons speel versigtig”|“Let’s play carefully”', 'Daar kan swaar goed val, al is julle versigtig.|Heavy things can fall there, even if you are careful.', 'construction'),
    k(4, 'Jou bal rol op die spoor. Jy sien geen trein nie. Wat doen jy?|Your ball rolls onto the track. You see no train. What do you do?', 'Los dit en kry hulp|Leave it and get help', 'Haal dit baie vinnig|Fetch it very quickly', 'Luister eers, haal dit dan|Listen first, then fetch it', 'Stuur die vinnigste maat|Send the fastest friend', '’n Trein kom vinnig en stop stadig. ’n Bal is nie jou lewe werd nie.|A train comes fast and stops slowly. A ball is not worth your life.'),
    k(4, 'Iemand gooi petrol oor naby ’n braaivuur. Hoekom keer jy hom?|Someone pours petrol near a braai fire. Why do you stop him?', 'Een vonk kan dit laat brand|One spark can set it alight', 'Die petrol word gou te koud|The petrol soon gets too cold', 'Petrol maak vuur dood|Petrol puts out fire', 'Die petrol word water|The petrol turns to water', 'Petrol brand baie maklik, selfs ’n entjie van die vlam af.|Petrol burns very easily, even a little way from the flame.'),
    k(4, 'Watter twee tekens pas by ’n kan petrol?|Which two signs fit a can of petrol?', 'Doodskop en vlam|Skull and flame', 'Vlam en weerligstraal|Flame and lightning bolt', 'Weerligstraal en doodskop|Lightning bolt and skull', 'Rooi sirkel en weerligstraal|Red circle and lightning bolt', 'Petrol is gif en dit brand maklik.|Petrol is poison and it burns easily.'),
    k(5, '’n Park, ’n leë pad en ’n stil spoorlyn. Hoekom is net die park veilig?|A park, an empty road and a quiet railway line. Why is only the park safe?', 'Niks kan daar skielik aankom nie|Nothing can suddenly drive up there', 'Dit is altyd die naaste|It is always the nearest', 'Daar is minder kinders|There are fewer children', 'Op stil plekke gebeur nooit iets nie|Nothing ever happens in quiet places', '’n Kar of trein kan enige tyd kom, al lyk dit stil.|A car or train can come at any time, even if it looks quiet.'),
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
        'Stop by die rand van die pad. Kyk regs, links en weer regs: die naaste karre kom van regs. Luister. Loop as die pad leeg is. Is daar nie ’n sypaadjie nie? Loop met jou gesig na die verkeer.',
        'Stop at the edge of the road. Look right, left and right again: the nearest cars come from the right. Listen. Walk when the road is clear. Is there no pavement? Walk facing the traffic.',
      ),
      pic: 'person-walking',
    },
    {
      title: B('Verkeerslig en sebraoorgang', 'Traffic light and zebra crossing'),
      text: B(
        'Rooi beteken stop. Oranje beteken maak gereed om te stop. Groen beteken ry. Die groen mannetjie wys ons mag loop, maar ons kyk eers self. Steek oor by ’n sebraoorgang, nooit tussen geparkeerde karre nie.',
        'Red means stop. Orange means get ready to stop. Green means go. The green man shows we may walk, but we look for ourselves first. Cross at a zebra crossing, never between parked cars.',
      ),
      diagram: diagram(TRAFFIC, [
        part('red', 200, 75, 'Rooi|Red', 'Rooi beteken stop.|Red means stop.'),
        part('orange', 200, 155, 'Oranje|Orange', 'Oranje beteken maak gereed om te stop.|Orange means get ready to stop.'),
        part('green', 200, 235, 'Groen|Green', 'Groen beteken ry.|Green means go.'),
        part('zebra', 330, 150, 'Sebraoorgang|Zebra crossing', 'Hier kruis ons die pad.|We cross the road here.'),
        part('pavement', 70, 262, 'Sypaadjie|Pavement', 'Ons wag op die sypaadjie.|We wait on the pavement.'),
      ]),
    },
    {
      title: B('Fiets en kar', 'Bicycle and car'),
      text: B(
        'Op ’n fiets dra jy ’n helm met ’n vas band en ry jy links. In ’n kar maak jy jou gordel vas voor die kar ry. Klim uit aan die sypaadjie se kant.',
        'On a bicycle you wear a helmet with the strap fastened and you keep left. In a car you fasten your seatbelt before the car moves. Get out on the pavement side.',
      ),
      pic: 'bicycle',
    },
    {
      title: B('Skolierpatrollie', 'Scholar patrol'),
      text: B(
        '’n Skolierpatrollie help kinders oor die pad. Hulle dra helder baadjies sodat bestuurders hulle van ver af sien. ’n Verkeersbeampte se handteken tel meer as die verkeerslig.',
        'A scholar patrol helps children across the road. They wear bright vests so that drivers see them from far away. A traffic officer’s hand signal counts more than the traffic light.',
      ),
      pic: 'police-officer',
    },
  ],
  asks: [
    k(1, 'Wat doen jy heel eerste by die rand van die pad?|What do you do first of all at the edge of the road?', 'Ek stop|I stop', 'Ek kyk links|I look left', 'Ek luister|I listen', 'Ek loop vinnig|I walk fast', 'Eers stop, dan kyk, dan luister.|First stop, then look, then listen.'),
    k(1, 'Wat beteken die oranje verkeerslig?|What does the orange traffic light mean?', 'Maak gereed om te stop|Get ready to stop', 'Ry vinnig oor die kruising|Drive fast over the crossing', 'Toet en ry gerus aan|Hoot and carry on', 'Draai om en ry terug|Turn round and drive back', 'Ná oranje kom rooi.|After orange comes red.', 'vertical-traffic-light'),
    k(1, 'Aan watter kant van die pad ry ’n fiets in Suid-Afrika?|On which side of the road do you cycle in South Africa?', 'Links|On the left', 'Regs|On the right', 'In die middel|In the middle', 'Aan enige kant|On any side', 'Ons karre en fietse ry links.|Our cars and bicycles keep left.', 'bicycle'),
    k(1, 'Wie dra helder baadjies en help kinders oor die pad?|Who wears bright vests and helps children across the road?', 'Die skolierpatrollie|The scholar patrol', 'Die skoolhoof|The school principal', 'Die taxibestuurders|The taxi drivers', 'Die busopsigters|The bus inspectors', 'Die patrollie staan by die skool se oorgang.|The patrol stands at the school crossing.'),
    k(2, 'In watter volgorde kyk jy voor jy oorstap?|In which order do you look before you cross?', 'Regs, links, regs|Right, left, right', 'Links, regs, links|Left, right, left', 'Regs, regs, links|Right, right, left', 'Links, links, regs|Left, left, right', 'Die naaste karre kom van regs, daarom kyk jy weer daar.|The nearest cars come from the right, so you look there again.'),
    k(2, 'Waar is dit die veiligste om oor die pad te stap?|Where is it safest to cross the road?', 'By ’n sebraoorgang|At a zebra crossing', 'By ’n skerp draai|At a sharp bend', 'Tussen geparkeerde karre|Between parked cars', 'Net oor ’n bult|Just over a hill', 'Daar kan bestuurders jou sien en verwag.|There drivers can see and expect you.'),
    k(2, 'Wanneer maak jy jou veiligheidsgordel vas?|When do you fasten your seatbelt?', 'Voor die kar ry|Before the car moves', 'As die kar vinnig ry|When the car goes fast', 'Net op lang ritte|Only on long trips', 'Net as jy voor sit|Only when you sit in front', '’n Ongeluk kan ook op ’n kort rit gebeur.|An accident can happen on a short trip too.'),
    k(2, 'Daar is nie ’n sypaadjie nie. Hoe loop jy langs die pad?|There is no pavement. How do you walk along the road?', 'Met my gesig na die verkeer|Facing the traffic', 'Met my rug na die verkeer|With my back to the traffic', 'In die middel van die pad|In the middle of the road', 'Waar dit die gladste is|Where it is smoothest', 'So sien jy die karre wat aankom.|Then you see the cars that are coming.', 'person-walking'),
    k(2, 'Aan watter kant klim jy uit ’n kar?|On which side do you get out of a car?', 'Die sypaadjie se kant|The pavement side', 'Die verkeer se kant|The traffic side', 'Die bestuurder se kant|The driver’s side', 'Die kant waar ek sit|The side where I sit', 'Daar ry geen karre verby nie.|No cars drive past there.'),
    k(3, 'Die groen mannetjie brand, maar ’n kar kom vinnig. Wat doen jy?|The green man is on, but a car is coming fast. What do you do?', 'Wag tot die kar stop|Wait until the car stops', 'Hardloop gou oor|Run across quickly', 'Loop, want dit is groen|Walk, because it is green', 'Hou my hand op en loop|Hold up my hand and walk', 'Kyk altyd self ook. Nie alle bestuurders stop nie.|Always look for yourself too. Not all drivers stop.'),
    k(3, 'Die lig is groen, maar ’n verkeersbeampte hou haar hand op. Wat doen die karre?|The light is green, but a traffic officer holds up her hand. What do the cars do?', 'Hulle stop|They stop', 'Hulle ry, dit is groen|They go, it is green', 'Hulle ry stadig verby|They drive past slowly', 'Hulle toet en ry|They hoot and go', 'Die beampte se teken tel meer as die lig.|The officer’s signal counts more than the light.', 'police-officer'),
    k(3, 'Hoekom is dit gevaarlik om tussen geparkeerde karre uit te stap?|Why is it dangerous to step out between parked cars?', 'Bestuurders sien jou te laat|Drivers see you too late', 'Die pad is daar breër|The road is wider there', 'Die karre is te warm|The cars are too hot', 'Jy hoor dan niks nie|You then hear nothing', '’n Kind is klein en agter ’n kar weggesteek.|A child is small and hidden behind a car.'),
    k(3, 'Hoekom moet jou helm se band vas wees?|Why must your helmet’s strap be fastened?', 'Anders val dit af|Otherwise it falls off', 'Anders ry ek stadiger|Otherwise I ride slower', 'Anders raak dit vuil|Otherwise it gets dirty', 'Anders sien ek minder|Otherwise I see less', 'As jy val, moet die helm op jou kop bly.|When you fall, the helmet must stay on your head.'),
    k(3, 'Jou maat roep jou van oorkant die pad. Wat doen jy?|Your friend calls you from across the road. What do you do?', 'Stop, kyk, luister, loop dan|Stop, look, listen, then walk', 'Hardloop dadelik oor|Run across at once', 'Loop en waai vir haar|Walk and wave to her', 'Kyk na haar en loop|Look at her and walk', 'Eers maak jy seker die pad is leeg.|First you make sure the road is clear.'),
    k(4, 'Hoekom kyk ons in Suid-Afrika eerste na regs?|Why do we look right first in South Africa?', 'Die naaste karre kom van regs|The nearest cars come from the right', 'Karre kom nooit van links nie|Cars never come from the left', 'Ons karre ry regs|Our cars drive on the right', 'Ons skryf met regs|We write with the right', 'Ons karre ry links, dus kom die naaste kar van regs.|Our cars keep left, so the nearest car comes from the right.'),
    k(4, 'Dit word donker en jy stap huis toe. Watter klere is die veiligste?|It is getting dark and you walk home. Which clothes are safest?', '’n Geel baadjie|A yellow jacket', '’n Donkerblou trui|A dark blue jersey', '’n Swart reënjas|A black raincoat', '’n Bruin hemp|A brown shirt', 'Bestuurders sien helder kleure van ver af.|Drivers see bright colours from far away.'),
    k(4, 'Dit reën hard. Hoekom moet jy nog versigtiger wees by die pad?|It is raining hard. Why must you be even more careful at the road?', 'Karre vat langer om te stop|Cars take longer to stop', 'Karre ry dan regs|Cars then drive on the right', 'Karre mag nie toet nie|Cars may not hoot', 'Verkeersligte werk nie|Traffic lights do not work', '’n Nat pad is glad, en bestuurders sien swakker.|A wet road is slippery, and drivers see less well.'),
    k(5, 'Lebo ry regs op haar fiets, met ’n helm en donker klere. Wat moet sy verander?|Lebo cycles on the right, with a helmet and dark clothes. What must she change?', 'Haar kant en haar klere|Her side and her clothes', 'Haar helm en haar kant|Her helmet and her side', 'Haar helm en haar klere|Her helmet and her clothes', 'Net haar klere|Only her clothes', 'Sy moet links ry en helder klere dra. Die helm is reg.|She must keep left and wear bright clothes. The helmet is right.'),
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
        '’n Brand, ’n vloed, ’n storm of ’n aardbewing kan skielik gebeur. Bly kalm. Vertel ’n grootmens en gaan na ’n veilige plek. Van ’n selfoon af kan jy 112 bel vir hulp.',
        'A fire, a flood, a storm or an earthquake can happen suddenly. Stay calm. Tell a grown-up and go to a safe place. From a cell phone you can call 112 for help.',
      ),
      pic: 'warning',
    },
    {
      title: B('Brand', 'Fire'),
      text: B(
        'Los jou goed, gaan uit en bly uit. Moenie wegkruip nie, want helpers moet jou kan vind. Rook styg, so kruip laag. As jou klere brand: stop, gaan lê en rol. Dan kry die vlamme nie lug nie.',
        'Leave your things, get out and stay out. Do not hide, because helpers must be able to find you. Smoke rises, so crawl low. If your clothes catch fire: stop, drop and roll. Then the flames get no air.',
      ),
      pic: 'fire',
      fun: B('Brandweermanne dra swaar klere en ’n masker.', 'Firefighters wear heavy clothes and a mask.'),
    },
    {
      title: B('Storm, weerlig en vloed', 'Storm, lightning and flood'),
      text: B(
        'In ’n storm bly jy binne, weg van vensters. Weerlig tref hoë goed, soos ’n boom of ’n paal. In ’n vloed loop water oor droë land. Dit kan ’n kar wegsleep. Gaan vroeg na hoër grond.',
        'In a storm stay inside, away from windows. Lightning hits high things, like a tree or a pole. In a flood, water runs over dry land. It can wash a car away. Go to higher ground early.',
      ),
      pic: 'cloud-with-lightning-and-rain',
    },
    {
      title: B('Aardbewing en hulp', 'Earthquake and helpers'),
      text: B(
        '’n Aardbewing kom sonder waarskuwing. Skuil onder ’n sterk tafel en hou vas. As dit ophou, gaan jy saam met ’n grootmens uit. Brandweermanne en reddingswerkers help ons.',
        'An earthquake comes without a warning. Shelter under a strong table and hold on. When it stops, go outside with a grown-up. Firefighters and rescue workers help us.',
      ),
      pic: 'firefighter',
    },
  ],
  asks: [
    k(1, 'Jou klere vat vlam. Wat doen jy?|Your clothes catch fire. What do you do?', 'Stop, gaan lê en rol|Stop, drop and roll', 'Hardloop, spring en skree|Run, jump and shout', 'Staan stil en waai|Stand still and fan it', 'Hardloop vinnig na die kraan|Run quickly to the tap', 'As jy hardloop, kry die vlamme meer lug.|If you run, the flames get more air.'),
    k(1, 'Waarheen gaan jy in ’n vloed?|Where do you go in a flood?', 'Na hoër grond|To higher ground', 'Na laer grond|To lower ground', 'Na die brug|To the bridge', 'Na die rivier|To the river', 'Water loop af na lae plekke.|Water runs down to low places.'),
    k(1, 'Waar skuil jy as die aarde bewe?|Where do you shelter when the earth shakes?', 'Onder ’n sterk tafel|Under a strong table', 'Voor ’n venster|In front of a window', 'Langs ’n hoë kas|Next to a tall cupboard', 'Op ’n balkon|On a balcony', 'Die tafel keer dinge wat val.|The table stops things that fall.'),
    k(1, 'Watter noodnommer kan jy van ’n selfoon af bel?|Which emergency number can you call from a cell phone?', '112|112', '911|911', '123|123', '999|999', '911 is Amerika se nommer. In Suid-Afrika is dit 112.|911 is America’s number. In South Africa it is 112.', 'mobile-phone'),
    k(2, 'Daar is rook in die gang. Hoe kom jy uit?|There is smoke in the passage. How do you get out?', 'Ek kruip laag|I crawl low', 'Ek loop regop|I walk upright', 'Ek hardloop vinnig|I run fast', 'Ek spring op en af|I jump up and down', 'Rook styg. Naby die vloer is die lug skoner.|Smoke rises. Near the floor the air is cleaner.'),
    k(2, 'Hoekom kruip jy nie weg in ’n brand nie?|Why do you not hide in a fire?', 'Helpers kan my nie vind nie|Helpers cannot find me', 'Dit is te donker daar|It is too dark there', 'Die kas is te klein vir my|The cupboard is too small', 'Ek word dan vaak|Then I get sleepy', 'Gaan uit en bly uit, dan weet almal jy is veilig.|Get out and stay out, so everyone knows you are safe.', 'firefighter'),
    k(2, 'Wat tref weerlig die maklikste?|What does lightning hit most easily?', '’n Hoë boom alleen in ’n veld|A tall tree alone in a field', '’n Lae bos teen ’n muur|A low bush against a wall', '’n Plat klip in die gras|A flat stone in the grass', '’n Kort paal by ’n huis|A short pole at a house', 'Weerlig tref gewoonlik die hoogste ding.|Lightning usually hits the highest thing.'),
    k(2, 'Die wind ruk aan die huis. Waar is dit die veiligste?|The wind shakes the house. Where is it safest?', 'Binne, ver van vensters|Inside, away from windows', 'Binne, by die venster|Inside, at the window', 'Buite, teen die muur|Outside, against the wall', 'Buite, onder ’n boom|Outside, under a tree', 'Wind kan glas breek en takke afruk.|Wind can break glass and tear off branches.', 'cloud-with-lightning-and-rain'),
    k(2, 'Wat is ’n vloed?|What is a flood?', 'Water oor land wat eers droog was|Water over land that was dry', '’n Hoë golf ver in die see|A high wave far out at sea', '’n Dag met baie wolke|A day with many clouds', '’n Rivier wat opdroog|A river that dries up', 'Te veel reën kan ’n rivier laat oorloop.|Too much rain can make a river overflow.'),
    k(3, 'Hoekom help dit om te rol as jou klere brand?|Why does it help to roll when your clothes burn?', 'Die vlamme kry nie lug nie|The flames get no air', 'Die vloer is nat|The floor is wet', 'Rol maak my klere nat|Rolling makes my clothes wet', 'Rol waai die vuur dood|Rolling blows out the fire', 'Vuur het lug nodig om te brand.|Fire needs air to burn.'),
    k(3, 'Hoekom ry ’n mens nie deur vloedwater nie?|Why do people not drive through flood water?', 'Dit kan die kar wegsleep|It can wash the car away', 'Dit maak die ligte dof|It makes the lights dim', 'Dit gebruik te veel petrol|It uses too much petrol', 'Dit laat die bande krimp|It makes the tyres shrink', 'Vloedwater is sterker as wat dit lyk.|Flood water is stronger than it looks.'),
    k(3, 'Die aarde hou op bewe. Wat doen jy nou?|The earth stops shaking. What do you do now?', 'Gaan saam met ’n grootmens uit|Go outside with a grown-up', 'Kyk by die venster wat gebeur het|See from the window what happened', 'Klim in ’n hysbak|Get into a lift', 'Gaan slaap weer|Go back to sleep', 'Die gebou kan beskadig wees. Buite is dit veiliger.|The building may be damaged. Outside is safer.'),
    k(3, 'Jy speel sokker en hoor donderweer. Waarheen gaan jy?|You play soccer and hear thunder. Where do you go?', 'In ’n gebou in|Into a building', 'Onder die naaste boom|Under the nearest tree', 'Na die doelpale|To the goalposts', 'Na die middel van die veld|To the middle of the field', 'Weerlig tref bome, pale en mense in ’n oop veld.|Lightning hits trees, poles and people in an open field.'),
    k(3, 'Die brandalarm lui terwyl jy werk. Wat doen jy?|The fire alarm rings while you work. What do you do?', 'Los alles en loop uit|Leave everything and walk out', 'Pak eers my tas|Pack my bag first', 'Wag of dit ophou|Wait to see if it stops', 'Gaan kyk waar dit brand|Go and see where the fire is', 'Jou lewe is belangriker as jou goed.|Your life matters more than your things.'),
    k(4, 'Hoekom kruip jy laag as daar rook is?|Why do you crawl low when there is smoke?', 'Die skoonste lug is onder|The cleanest air is low down', 'Vuur brand net bo|Fire burns only up high', '’n Mens kruip vinniger|People crawl faster', 'Die vloer brand nooit|The floor never burns', 'Rook is warm en styg na die dak.|Smoke is hot and rises to the roof.'),
    k(4, 'Dit reën al drie dae en die rivier styg. Wat doen die gesin?|It has rained for three days and the river is rising. What does the family do?', 'Gaan vroeg na hoër grond|Go to higher ground early', 'Wag tot water inkom|Wait until water comes in', 'Ry gou oor die rivier|Drive over the river quickly', 'Kyk van die oewer af|Watch from the river bank', 'As hulle wag, kan die pad onder water wees.|If they wait, the road may be under water.'),
    k(4, 'Watter een kom meestal sonder waarskuwing?|Which one usually comes without a warning?', '’n Aardbewing|An earthquake', '’n Vloed ná dae se reën|A flood after days of rain', '’n Storm met donker wolke|A storm with dark clouds', '’n Koue front in die winter|A cold front in winter', 'Wolke en reën sien ons kom. ’n Aardbewing nie.|We see clouds and rain coming. Not an earthquake.'),
    k(5, 'Jy is uit die brandende huis, maar jou kat nie. Wat is die beste?|You are out of the burning house, but your cat is not. What is best?', 'Sê vir die brandweer waar sy is|Tell the firefighters where she is', 'Gaan haal haar baie vinnig|Fetch her very quickly', 'Roep haar hard by die voordeur|Call loudly at the front door', 'Stuur ’n ouer kind in|Send an older child inside', 'Brandweermanne het maskers en veilige klere. Jy bly uit.|Firefighters have masks and safe clothes. You stay out.'),
  ],
};

const FRIENDS: Unit = {
  id: 'life-g-friends-bullying',
  title: B('Vriende en boelies', 'Friends and bullying'),
  blurb: B('Wat ’n goeie vriend doen, en wat om te doen oor boeliery.', 'What a good friend does, and what to do about bullying.'),
  pic: 'people-holding-hands',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 1, subject: 'Life Skills', topic: 'Beginning Knowledge: Me and others (friends, conflict, bullying)' }],
  pages: [
    {
      title: B('’n Goeie vriend', 'A good friend'),
      text: B(
        '’n Goeie vriend deel, help en luister tot jy klaar gepraat het. ’n Goeie vriend sê die waarheid en nooi ander om saam te speel. Ons wys almal respek.',
        'A good friend shares, helps and listens until you have finished talking. A good friend tells the truth and invites others to play. We show respect to everyone.',
      ),
      pic: 'people-holding-hands',
    },
    {
      title: B('As ons stry', 'When we argue'),
      text: B(
        'Almal stry soms. Kalmeer eers. Sê hoe jy voel, sonder om te blameer. Luister na jou maat. Was jy verkeerd? Sê jammer en sê wat jy gedoen het. Vra die onderwyser as praat nie help nie.',
        'Everyone argues sometimes. Calm down first. Say how you feel, without blaming. Listen to your friend. Were you wrong? Say sorry and say what you did. Ask the teacher if talking does not help.',
      ),
      pic: 'speech-balloon',
    },
    {
      title: B('Boelies', 'Bullying'),
      text: B(
        'Boeliery is om iemand met opset seer te maak, oor en oor. Dit kan slaan wees, lelike woorde of iemand uitsluit. Een ongeluk is nie boeliery nie. Dit is nooit die seer kind se skuld nie.',
        'Bullying is hurting someone on purpose, over and over. It can be hitting, mean words or leaving someone out. One accident is not bullying. It is never the hurt child’s fault.',
      ),
      pic: 'angry-face',
    },
    {
      title: B('Wat kan ek doen?', 'What can I do?'),
      text: B(
        'Sê stop met ’n sterk stem. Loop weg en vertel ’n grootmens. Dit is nie klik nie: dit hou iemand veilig. Staan by die kind wat seerkry. As almal stilbly, hou die boelie aan.',
        'Say stop in a strong voice. Walk away and tell a grown-up. That is not telling tales: it keeps someone safe. Stand by the child who is hurt. If everyone keeps quiet, the bully carries on.',
      ),
      pic: 'raised-hand',
      fun: B('Om vir ’n grootmens te vertel is dapper.', 'Telling a grown-up is brave.'),
    },
  ],
  asks: [
    k(1, 'Wat is boeliery?|What is bullying?', 'Iemand aanhoudend seermaak|Hurting someone again and again', 'Een keer oor ’n speletjie stry|Arguing once about a game', 'Per ongeluk teen iemand stamp|Bumping someone by accident', 'Alleen wil speel|Wanting to play alone', 'Boeliery is met opset en hou aan.|Bullying is on purpose and goes on.'),
    k(1, 'Wat doen jy eerste as jy en ’n maat stry?|What do you do first when you and a friend argue?', 'Ek kalmeer|I calm down', 'Ek praat harder|I talk louder', 'Ek roep my maats|I call my friends', 'Ek loop huis toe|I walk home', 'As jy kalm is, kan julle praat en luister.|When you are calm, you can talk and listen.'),
    k(1, 'Iemand word geboelie. Wie se skuld is dit?|Someone is being bullied. Whose fault is it?', 'Die boelie s’n|The bully’s', 'Die kind wat seerkry s’n|The hurt child’s', 'Die onderwyser s’n|The teacher’s', 'Almal s’n ewe veel|Everyone’s, all the same', 'Niemand verdien om geboelie te word nie.|Nobody deserves to be bullied.'),
    k(1, 'Hoe sê jy “stop” vir ’n boelie?|How do you say “stop” to a bully?', 'Met ’n sterk stem|In a strong voice', 'Met ’n fluisterstem|In a whisper', 'Met ’n glimlag|With a smile', 'Met my vuis|With my fist', 'Staan regop, sê stop en loop weg.|Stand up straight, say stop and walk away.', 'raised-hand'),
    k(2, 'Jou maat vertel jou iets hartseers. Wat doen ’n goeie vriend?|Your friend tells you something sad. What does a good friend do?', 'Luister tot sy klaar is|Listens until she has finished', 'Vertel gou ’n grap|Quickly tells a joke', 'Praat oor iets anders|Talks about something else', 'Vertel dit vir almal|Tells everyone about it', 'Om te luister wys jy gee om.|Listening shows that you care.'),
    k(2, 'Watter een is boeliery?|Which one is bullying?', 'Iemand elke dag uitsluit|Leaving someone out every day', 'Een keer ’n bal misgooi|Throwing a ball badly once', 'Vra vir jou beurt|Asking for your turn', 'Stry oor wie wen|Arguing about who wins', 'Uitsluit maak ook seer as dit aanhou.|Leaving out hurts too when it goes on.'),
    k(2, 'Watter woorde help as julle stry?|Which words help when you argue?', '“Dit maak my hartseer”|“It makes me sad”', '“Jy is altyd so”|“You are always like that”', '“Dis net jou skuld”|“It is all your fault”', '“Ek speel nooit weer nie”|“I will never play again”', 'Sê hoe jy voel. Dit blameer niemand nie.|Say how you feel. That blames nobody.', 'speech-balloon'),
    k(2, 'Julle praat, maar stry nog steeds. Wie kan help?|You talk, but still argue. Who can help?', 'Die onderwyser|The teacher', 'Die sterkste kind|The strongest child', 'Die kinders wat lag|The children who laugh', 'Die een wat eerste skree|The one who shouts first', '’n Onderwyser luister na albei kante.|A teacher listens to both sides.'),
    k(2, 'Ander kinders lag vir ’n seun. Wat doen jy?|Other children laugh at a boy. What do you do?', 'Ek gaan staan by hom|I go and stand with him', 'Ek lag net saggies|I laugh only softly', 'Ek kyk en sê niks|I watch and say nothing', 'Ek neem dit af|I film it', 'Een maat wat bystaan, maak ’n groot verskil.|One friend who stands by makes a big difference.'),
    k(3, 'Jy het iemand gestamp. Watter jammer is die beste?|You pushed someone. Which sorry is best?', '“Jammer dat ek jou gestamp het”|“Sorry that I pushed you”', '“Jammer, maar jy het begin”|“Sorry, but you started it”', '“Jammer dat jy geval het”|“Sorry that you fell”', '“Jammer as jy kwaad is”|“Sorry if you are cross”', '’n Goeie jammer sê wat jy verkeerd gedoen het.|A good sorry says what you did wrong.'),
    k(3, 'Klik jy as jy vir ’n grootmens van boeliery vertel?|Are you a tell-tale if you tell a grown-up about bullying?', 'Nee, dit hou iemand veilig|No, it keeps someone safe', 'Ja, boeliery is ’n geheim|Yes, bullying is a secret', 'Ja, die boelie kry raas|Yes, the bully gets into trouble', 'Ja, maats bly altyd stil|Yes, friends always keep quiet', 'Vertel is dapper en dit help.|Telling is brave and it helps.'),
    k(3, 'Ayanda vat Zinzi se potlood per ongeluk. Is dit boeliery?|Ayanda takes Zinzi’s pencil by accident. Is it bullying?', 'Nee, dit was nie met opset nie|No, it was not on purpose', 'Nee, ’n potlood is te klein|No, a pencil is too small', 'Ja, vat is altyd boeliery|Yes, taking is always bullying', 'Ja, want Zinzi is kwaad|Yes, because Zinzi is cross', 'Ayanda sê jammer en gee dit terug.|Ayanda says sorry and gives it back.', 'pencil'),
    k(3, '’n Nuwe kind staan alleen in die pouse. Wat doen jy?|A new child stands alone at break. What do you do?', 'Nooi hom om te speel|Invite him to play', 'Wag tot hy self kom|Wait until he comes over', 'Wys hom vir my maats|Point him out to my friends', 'Los hom, hy is nuut|Leave him, he is new', 'Dit is moeilik om self te vra as jy nuut is.|It is hard to ask when you are new.'),
    k(3, 'Twee maats wil dieselfde bal hê. Wat is regverdig?|Two friends want the same ball. What is fair?', 'Hulle maak beurte|They take turns', 'Die vinnigste kry dit|The fastest one gets it', 'Die oudste besluit|The oldest one decides', 'Niemand mag speel nie|Nobody may play', 'Beurte is regverdig vir albei.|Turns are fair to both.', 'soccer-ball'),
    k(4, 'Julle stry oor ’n speletjie. Watter volgorde werk die beste?|You argue about a game. Which order works best?', 'Kalmeer, praat, luister|Calm down, talk, listen', 'Praat, skree, wegloop|Talk, shout, walk off', 'Luister, lag, vergeet|Listen, laugh, forget', 'Wegloop, wag, weer stry|Walk off, wait, argue again', 'Mense wat kwaad is, luister nie goed nie. Kalmeer eers.|Angry people do not listen well. Calm down first.'),
    k(4, 'Wat is die verskil tussen stry en boeliery?|What is the difference between arguing and bullying?', 'Boeliery is met opset en hou aan|Bullying is on purpose and goes on', 'Boeliery is net as iemand slaan|Bullying is only when someone hits', 'Stry is altyd erger|Arguing is always worse', 'Daar is geen verskil nie|There is no difference', 'Maats stry soms en maak weer vrede.|Friends sometimes argue and then make peace.'),
    k(4, 'Almal sien die boeliery, maar niemand sê iets nie. Wat gebeur dalk?|Everyone sees the bullying, but nobody says anything. What may happen?', 'Die boelie hou aan|The bully carries on', 'Die boelie sê jammer|The bully says sorry', 'Die seer kind voel beter|The hurt child feels better', 'Die onderwyser weet dit klaar|The teacher already knows', 'Stilbly laat die boelie dink dit is reg.|Silence makes the bully think it is all right.'),
    k(5, 'Lerato se maat sê: “Los Anna uit, of ek speel nie met jou nie.” Wat is die beste?|Lerato’s friend says: “Leave Anna out, or I won’t play with you.” What is best?', 'Sê nee en nooi Anna|Say no and invite Anna', 'Los Anna net vandag uit|Leave Anna out just today', 'Speel skelm met Anna|Play with Anna secretly', 'Sê Anna moet wag|Tell Anna to wait', 'Iemand uitsluit maak seer. ’n Goeie vriend dwing jou nie.|Leaving someone out hurts. A good friend does not force you.'),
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
        'Ons lyk anders, praat verskillende tale en leer op verskillende maniere. So leer ons by mekaar. Maar almal het gevoelens en wil vriende hê. Almal is spesiaal.',
        'We look different, speak different languages and learn in different ways. So we learn from each other. But everyone has feelings and wants friends. Everyone is special.',
      ),
      pic: 'people-holding-hands',
    },
    {
      title: B('Dinge wat help', 'Things that help'),
      text: B(
        '’n Bril help ons sien. ’n Gehoorapparaat maak klanke harder. ’n Rolstoel of loopraam help mense beweeg. ’n Wit kierie of ’n gidshond help blinde mense. Baie dowe mense praat met hul hande: gebaretaal.',
        'Glasses help us see. A hearing aid makes sounds louder. A wheelchair or walking frame helps people move. A white cane or a guide dog helps blind people. Many deaf people talk with their hands: sign language.',
      ),
      pic: 'glasses',
      fun: B('Braille is bultjies wat blindes met hul vingers lees.', 'Braille is bumps that blind people read with their fingers.'),
    },
    {
      title: B('Hoe kan ek help?', 'How can I help?'),
      text: B(
        'Vra eers: wil jy hulp hê? Moenie staar nie: dit maak seer. Kyk na ’n dowe maat as jy praat. Moenie ’n gidshond aai terwyl hy werk nie. ’n Oprit help enigiets met wiele.',
        'Ask first: do you want help? Do not stare: it hurts. Look at a deaf friend when you talk. Do not stroke a guide dog while he works. A ramp helps anything with wheels.',
      ),
      pic: 'handshake',
    },
    {
      title: B('Ek kan ’n held wees', 'I can be a hero'),
      text: B(
        '’n Held is vriendelik en help ander. Deel, luister en maak plek vir almal. Enige kind kan enige werk kies wanneer hy groot is.',
        'A hero is kind and helps others. Share, listen and make room for everyone. Any child can choose any job when they grow up.',
      ),
      pic: 'glowing-star',
    },
  ],
  asks: [
    k(1, 'Wat doen ’n gehoorapparaat?|What does a hearing aid do?', 'Dit maak klanke harder|It makes sounds louder', 'Dit maak letters groter|It makes letters bigger', 'Dit hou jou regop|It holds you up', 'Dit wys jou die pad|It shows you the way', 'Dit help iemand wat nie goed hoor nie.|It helps someone who does not hear well.', 'ear-with-hearing-aid'),
    k(1, 'Wat is Braille?|What is Braille?', 'Bultjies wat jy met vingers lees|Bumps you read with your fingers', 'Groot letters op die bord|Big letters on the board', 'Prentjies in ’n boek|Pictures in a book', 'Tekens wat jy met hande maak|Signs you make with your hands', 'Blinde mense voel die bultjies en lees so.|Blind people feel the bumps and read that way.'),
    k(1, 'Wie help ’n gidshond?|Who does a guide dog help?', 'Iemand wat nie kan sien nie|Someone who cannot see', 'Iemand wat nie kan hoor nie|Someone who cannot hear', 'Iemand wat nie kan loop nie|Someone who cannot walk', 'Iemand wat nie kan lees nie|Someone who cannot read', 'Die hond lei sy eienaar veilig oor die pad.|The dog leads its owner safely across the road.', 'guide-dog'),
    k(1, 'Wat is gebaretaal?|What is sign language?', 'Praat met jou hande|Talking with your hands', 'Lees met jou vingers|Reading with your fingers', 'Skryf met groot letters|Writing in big letters', 'Praat met ’n harde stem|Talking in a loud voice', 'Baie dowe mense praat so.|Many deaf people talk this way.'),
    k(2, 'Jy wil ’n kind in ’n rolstoel help. Wat doen jy eerste?|You want to help a child in a wheelchair. What do you do first?', 'Vra of hy hulp wil hê|Ask if he wants help', 'Stoot sy rolstoel|Push his wheelchair', 'Vra dit vir sy maat|Ask his friend about it', 'Dra sy tas weg|Carry his bag away', 'Dalk wil hy dit self doen.|Maybe he wants to do it himself.'),
    k(2, 'Wat doen ’n blinde mens met ’n wit kierie?|What does a blind person do with a white cane?', 'Voel wat voor is|Feels what is ahead', 'Wys vir ander die pad|Shows others the way', 'Jaag honde weg|Chases dogs away', 'Reik na hoë goed|Reaches for high things', 'Die kierie raak eerste aan ’n trap of muur.|The cane touches a step or wall first.'),
    k(2, 'Ouma kan loop, maar sy wankel. Wat help haar?|Gran can walk, but she is unsteady. What helps her?', '’n Loopraam|A walking frame', '’n Gehoorapparaat|A hearing aid', '’n Bril|Glasses', 'Braille|Braille', 'Sy hou aan die loopraam vas en val nie.|She holds on to the frame and does not fall.'),
    k(2, 'Wat is by alle mense dieselfde?|What is the same for all people?', 'Almal het gevoelens|Everyone has feelings', 'Almal leer ewe vinnig|Everyone learns equally fast', 'Almal hou van sport|Everyone likes sport', 'Almal praat een taal|Everyone speaks one language', 'Ons lyk en doen anders, maar ons voel almal bly en seer.|We look and do things differently, but we all feel joy and hurt.'),
    k(2, 'By die deur is net trappe. Wat kort iemand in ’n rolstoel?|At the door there are only steps. What does someone in a wheelchair need?', '’n Oprit|A ramp', '’n Mat|A mat', '’n Wit kierie|A white cane', '’n Klokkie|A bell', '’n Rolstoel kan teen ’n oprit opry, maar nie teen trappe nie.|A wheelchair can roll up a ramp, but not up steps.'),
    k(3, 'Jou maat is doof. Hoe praat jy die beste met haar?|Your friend is deaf. How do you talk to her best?', 'Met gebare, voor haar|With signs, in front of her', 'Met ’n baie harde stem|In a very loud voice', 'Met my rug na haar|With my back to her', 'Net deur haar broer|Only through her brother', 'Sy moet jou hande en jou gesig kan sien.|She must be able to see your hands and your face.'),
    k(3, 'Hoekom aai jy nie ’n gidshond wat werk nie?|Why do you not stroke a guide dog that is working?', 'Dan let hy nie op nie|Then he does not pay attention', 'Dan word hy siek|Then he gets sick', 'Gidshonde byt maklik|Guide dogs bite easily', 'Hy hou nie van mense nie|He does not like people', 'Sy eienaar kan seerkry as die hond nie oplet nie.|His owner can get hurt if the dog is not paying attention.'),
    k(3, 'Hoekom staar ons nie na iemand wat anders lyk nie?|Why do we not stare at someone who looks different?', 'Dit kan hom seermaak|It can hurt his feelings', 'Dit is teen die wet|It is against the law', 'Dit maak ons oë moeg|It makes our eyes tired', 'Hy kan ons nie sien nie|He cannot see us', 'Groet en gesels liewer soos met enige maat.|Rather greet and chat as with any friend.'),
    k(3, '’n Meisie, ’n seun en ’n kind in ’n rolstoel. Wie kan dokter word?|A girl, a boy and a child in a wheelchair. Who can become a doctor?', 'Al drie|All three', 'Net die seun|Only the boy', 'Net die meisie|Only the girl', 'Net die eerste twee|Only the first two', 'Enige kind kan enige werk kies.|Any child can choose any job.', 'health-worker'),
    k(3, 'Musa sien die bord nie goed nie. Wat help hom die beste?|Musa does not see the board well. What helps him best?', '’n Bril en ’n plek voor|Glasses and a seat in front', '’n Bril en ’n plek agter|Glasses and a seat at the back', '’n Gehoorapparaat|A hearing aid', 'Iemand wat harder praat|Someone who talks louder', 'Hy moet beter kan sien, nie beter kan hoor nie.|He needs to see better, not to hear better.'),
    k(4, 'Zanele gebruik ’n rolstoel. Die speletjie is bo teen die trappe. Wat is regverdig?|Zanele uses a wheelchair. The game is up the stairs. What is fair?', 'Speel onder, saam met haar|Play downstairs, with her', 'Speel bo, sy kyk van onder|Play upstairs, she watches', 'Vertel haar later daarvan|Tell her about it later', 'Gee haar iets anders om te doen|Give her something else to do', 'Skuif die speletjie, dan kan almal meedoen.|Move the game, then everyone can join in.'),
    k(4, '’n Oprit help rolstoele. Wie help dit nog?|A ramp helps wheelchairs. Who else does it help?', '’n Ma met ’n stootwaentjie|A mum with a pram', '’n Kind wat Braille lees|A child who reads Braille', '’n Kind met ’n bril|A child with glasses', '’n Kind met ’n gehoorapparaat|A child with a hearing aid', 'Alles met wiele kom makliker teen ’n oprit op.|Anything with wheels goes up a ramp more easily.'),
    k(4, 'Hoekom is dit goed dat maats verskil?|Why is it good that friends are different?', 'Elkeen kan iets anders leer|Each can teach something else', 'Dan dink almal dieselfde|Then all think the same', 'Dan hoef niemand te help nie|Then nobody needs to help', 'Dan is een kind die beste|Then one child is the best', 'Een kan teken, een kan bou, een kan mooi luister.|One can draw, one can build, one listens well.'),
    k(5, 'Tim stoot Neo se rolstoel sonder om te vra. Neo is ontsteld. Hoekom?|Tim pushes Neo’s wheelchair without asking. Neo is upset. Why?', 'Neo wil self besluit|Neo wants to decide himself', 'Tim stoot te stadig|Tim pushes too slowly', 'Neo wil nie maats hê nie|Neo does not want friends', 'Tim mag nooit help nie|Tim may never help', 'Tim bedoel dit goed, maar hy moet eers vra.|Tim means well, but he must ask first.'),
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
        'Ons voel bly, hartseer, kwaad of bang. Gevoelens is nie verkeerd nie. Ons lyf wys dit ook: as jy bang is, klop jou hart vinnig. Soms voel ons twee dinge op een slag.',
        'We feel happy, sad, angry or scared. Feelings are not wrong. Our body shows them too: when you are scared, your heart beats fast. Sometimes we feel two things at once.',
      ),
      diagram: diagram(FACES, [
        part('happy', 105, 80, 'Bly|Happy', 'Ons glimlag as ons bly is.|We smile when we are happy.'),
        part('sad', 295, 80, 'Hartseer|Sad', '’n Hartseer gesig het ’n krom mond en trane.|A sad face has a down mouth and tears.'),
        part('angry', 105, 215, 'Kwaad|Angry', 'Kwaad: die wenkbroue sak en die mond is styf.|Angry: the eyebrows drop and the mouth is tight.'),
        part('scared', 295, 215, 'Bang|Scared', 'Bang: groot oë en ’n klein mond.|Scared: big eyes and a small round mouth.'),
      ]),
    },
    {
      title: B('Bekommerd en eensaam', 'Worried and lonely'),
      text: B(
        'Bekommerd is wanneer jy dink iets sleg kan gebeur. Eensaam is wanneer jy voel niemand is by jou nie. Praat met ’n grootmens of ’n vriend. Dit help.',
        'Worried is when you think something bad may happen. Lonely is when you feel that nobody is with you. Talk to a grown-up or a friend. It helps.',
      ),
      pic: 'worried-face',
    },
    {
      title: B('Wys kwaad op ’n goeie manier', 'Show anger in a good way'),
      text: B(
        'Jy mag kwaad wees, maar jy mag niemand seermaak nie. Haal diep asem. Tel stadig tot tien. Sê hoe jy voel: “Ek is kwaad oor my boek.” Of teken ’n prent.',
        'You may be angry, but you may not hurt anyone. Take deep breaths. Count slowly to ten. Say how you feel: “I am angry about my book.” Or draw a picture.',
      ),
      pic: 'angry-face',
    },
    {
      title: B('Sê jammer', 'Saying sorry'),
      text: B(
        'As jy iemand seergemaak het, sê jammer. Sê wat jy gedoen het. Moenie “maar” sê nie. Vra: kan ek help? Probeer om dit nie weer te doen nie.',
        'If you hurt someone, say sorry. Say what you did. Do not say “but”. Ask: can I help? Try not to do it again.',
      ),
      pic: 'folded-hands',
    },
  ],
  asks: [
    k(1, 'Wat is bekommernis?|What is worry?', 'Dink iets sleg kan gebeur|Thinking something bad may happen', 'Kwaad wees vir ’n maat|Being angry with a friend', 'Niemand hê om mee te speel nie|Having nobody to play with', 'Bly wees oor ’n verrassing|Being happy about a surprise', 'Praat daaroor, dan voel dit ligter.|Talk about it, then it feels lighter.', 'worried-face'),
    k(1, 'Wat beteken eensaam?|What does lonely mean?', 'Voel jy het niemand by jou nie|Feeling you have nobody with you', 'Voel iets sleg gaan gebeur|Feeling something bad will happen', 'Voel jy wil iets breek|Feeling you want to break something', 'Voel jy kan nie wag nie|Feeling you cannot wait', '’n Mens kan eensaam wees, selfs tussen baie kinders.|You can be lonely, even among many children.'),
    k(1, 'Wat help jou om te kalmeer?|What helps you to calm down?', 'Stadig tot tien tel|Counting slowly to ten', 'Vinnig asemhaal|Breathing fast', 'Vuiste maak|Making fists', 'Aan die stryery dink|Thinking about the fight', 'Diep asemhaal en tel gee jou lyf tyd.|Deep breaths and counting give your body time.'),
    k(1, 'Hoe lyk ’n bang gesig?|What does a scared face look like?', 'Groot oë, klein mond|Big eyes, small mouth', 'Lae wenkbroue, stywe mond|Low eyebrows, tight mouth', 'Trane en ’n krom mond|Tears and a down mouth', 'Klein oë, breë mond|Small eyes, wide mouth', 'Lae wenkbroue en ’n stywe mond wys kwaad.|Low eyebrows and a tight mouth show anger.'),
    k(2, 'Jou hart klop vinnig en jy bewe. Hoe voel jy dalk?|Your heart beats fast and you shake. How may you feel?', 'Bang|Scared', 'Verveeld|Bored', 'Rustig|Calm', 'Vaak|Sleepy', 'Jou lyf maak gereed om weg te hardloop.|Your body gets ready to run away.'),
    k(2, 'Noma lê wakker oor môre se toets. Hoe voel sy?|Noma lies awake about tomorrow’s test. How does she feel?', 'Bekommerd|Worried', 'Eensaam|Lonely', 'Kwaad|Angry', 'Trots|Proud', 'Sy dink iets kan verkeerd loop.|She thinks something may go wrong.'),
    k(2, 'Jy mag kwaad wees. Wat mag jy NIE doen nie?|You may be angry. What may you NOT do?', 'Iemand seermaak|Hurt someone', 'Sê dat ek kwaad is|Say that I am angry', '’n Kwaai prent teken|Draw an angry picture', 'Alleen gaan sit|Go and sit alone', 'Die gevoel is reg, maar seermaak is nie.|The feeling is fine, but hurting is not.'),
    k(2, 'Almal kry ’n uitnodiging, behalwe Pieter. Hoe voel hy dalk?|Everyone gets an invitation except Pieter. How may he feel?', 'Eensaam|Lonely', 'Trots|Proud', 'Rustig|Calm', 'Dankbaar|Thankful', 'Niemand hou daarvan om uitgesluit te word nie.|Nobody likes to be left out.', 'love-letter'),
    k(2, 'Watter sin sê hoe jy voel?|Which sentence says how you feel?', '“Ek is kwaad oor my boek”|“I am angry about my book”', '“Jy is ’n slegte maat”|“You are a bad friend”', '“Gee dit nou terug”|“Give it back now”', '“Jy doen dit altyd”|“You always do that”', 'Begin met “ek”, nie met “jy” nie.|Start with “I”, not with “you”.'),
    k(3, 'Jy het Mia se prent geskeur. Watter jammer is die beste?|You tore Mia’s picture. Which sorry is best?', '“Jammer, ek het jou prent geskeur”|“Sorry, I tore your picture”', '“Jammer, maar dis net papier”|“Sorry, but it is only paper”', '“Jammer dat jou prent geskeur is”|“Sorry that your picture got torn”', '“Ek het mos jammer gesê”|“I did say sorry”', 'Sê wat jy gedoen het en vra hoe jy kan help.|Say what you did and ask how you can help.'),
    k(3, 'Thabo se hond is weg. Hy skree op jou. Wat voel hy regtig?|Thabo’s dog is missing. He shouts at you. What does he really feel?', 'Hartseer en bekommerd|Sad and worried', 'Trots en bly|Proud and happy', 'Jaloers op jou|Jealous of you', 'Verveeld en vaak|Bored and sleepy', 'Soms lyk hartseer soos kwaad.|Sometimes sadness looks like anger.'),
    k(3, 'Bheki is bang vir donderweer. Wat help hom die beste?|Bheki is scared of thunder. What helps him best?', 'Dit vir sy pa vertel|Telling his dad about it', 'Maak of hy dapper is|Pretending to be brave', 'Dit ’n geheim hou|Keeping it a secret', 'Vir homself kwaad word|Getting cross with himself', 'Almal is soms bang. Iemand kan jou gerusstel.|Everyone is scared sometimes. Someone can comfort you.'),
    k(3, 'Jy sê jammer, maar stamp haar môre weer. Wat kort nog?|You say sorry, but push her again tomorrow. What is missing?', 'Dit nie weer doen nie|Not doing it again', 'Harder jammer sê|Saying sorry louder', 'Vir haar iets koop|Buying her something', 'Wag tot sy vergeet|Waiting until she forgets', '’n Regte jammer beteken jy probeer beter doen.|A real sorry means you try to do better.'),
    k(3, 'Jou bloktoring val om. Jy wil skree. Wat is ’n goeie plan?|Your block tower falls. You want to scream. What is a good plan?', 'Diep asemhaal en weer bou|Breathe deeply and build again', 'Die blokke rondgooi|Throw the blocks around', 'Vir ’n maat die skuld gee|Blame a friend', 'Nooit weer bou nie|Never build again', 'Eers kalmeer, dan weer probeer.|Calm down first, then try again.'),
    k(4, 'Sam skop die deur as hy kwaad is. Hoekom is dit beter om te teken?|Sam kicks the door when he is angry. Why is drawing better?', 'Dit wys kwaad sonder skade|It shows anger without harm', 'Kwaad wees is verkeerd|Being angry is wrong', 'Dan weet niemand hy is kwaad nie|Then nobody knows he is angry', 'Dan raak hy nooit weer kwaad nie|Then he never gets angry again', 'Kwaad mag uitkom, maar niks en niemand kry seer nie.|Anger may come out, but nothing and nobody gets hurt.'),
    k(4, 'Jy het jou sussie laat huil. Watter volgorde is die beste?|You made your sister cry. Which order is best?', 'Kalmeer, sê jammer, help|Calm down, say sorry, help', 'Sê jammer, lag, loop weg|Say sorry, laugh, walk off', 'Loop weg, vergeet, speel|Walk off, forget, play', 'Kalmeer, wag, sê niks|Calm down, wait, say nothing', 'Jammer werk die beste as jy ook iets regmaak.|Sorry works best when you also put something right.'),
    k(4, 'Die uitstappie is afgelas. Een kind is bly, een is hartseer. Wie is reg?|The outing is cancelled. One child is glad, one is sad. Who is right?', 'Albei, gevoelens verskil|Both, feelings differ', 'Net die hartseer kind|Only the sad child', 'Net die bly kind|Only the glad child', 'Nie een van hulle nie|Neither of them', 'Gevoelens is nie reg of verkeerd nie.|Feelings are not right or wrong.'),
    k(5, 'Zodwa is opgewonde én bang op haar eerste skooldag. Wat sê jy?|Zodwa is excited and scared on her first school day. What do you say?', '“Jy kan albei voel”|“You can feel both”', '“Kies net een gevoel”|“Choose just one feeling”', '“Bang is vir babas”|“Scared is for babies”', '“Bly dan maar tuis”|“Then just stay at home”', 'Ons kan twee gevoelens op een slag hê.|We can have two feelings at once.'),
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
      title: B('Wat is ’n reg?', 'What is a right?'),
      text: B(
        '’n Reg is iets wat elke kind mag hê. Jy hoef dit nie te verdien nie. Jy het die reg op kos, water, ’n veilige huis, skool, liefde, speel en versorging as jy siek is.',
        'A right is something every child may have. You do not have to earn it. You have the right to food, water, a safe home, school, love, play and care when you are sick.',
      ),
      pic: 'house',
      fun: B('Elke kind ter wêreld het dieselfde regte.', 'Every child in the world has the same rights.'),
    },
    {
      title: B('Wat is ’n verantwoordelikheid?', 'What is a responsibility?'),
      text: B(
        '’n Verantwoordelikheid is iets wat jy moet doen. By die huis pak jy jou skooltas en maak jou bed op. By die skool luister jy en sorg vir boeke.',
        'A responsibility is something you must do. At home you pack your school bag and make your bed. At school you listen and look after books.',
      ),
      pic: 'books',
    },
    {
      title: B('Almal het regte', 'Everyone has rights'),
      text: B(
        'Regte en verantwoordelikhede gaan saam. Jy het die reg om te leer, en jou maat ook. Daarom is ons stil as die juffrou praat. Jy mag speel, maar niemand mag seerkry nie.',
        'Rights and responsibilities go together. You have the right to learn, and so does your friend. So we are quiet when the teacher speaks. You may play, but nobody may get hurt.',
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
    k(1, 'Wat is ’n reg?|What is a right?', 'Iets wat elke kind mag hê|Something every child may have', 'Iets wat jy moet verdien|Something you must earn', 'Iets wat jy moet doen|Something you must do', 'Iets wat net grootmense het|Something only grown-ups have', 'Jy hoef nie vir ’n reg te werk nie.|You do not have to work for a right.'),
    k(1, 'Wat is ’n verantwoordelikheid?|What is a responsibility?', 'Iets wat jy moet doen|Something you must do', 'Iets wat jy present kry|Something you get as a gift', 'Iets wat jy wil hê|Something you want to have', 'Iets wat ander vir jou doen|Something others do for you', 'Byvoorbeeld: sorg vir jou boeke.|For example: looking after your books.'),
    k(1, 'Watter een is ’n reg?|Which one is a right?', 'Om skool toe te gaan|Going to school', 'Om jou bed op te maak|Making your bed', 'Om die hond kos te gee|Feeding the dog', 'Om rommel op te tel|Picking up litter', 'Elke kind mag leer. Die ander is take.|Every child may learn. The others are tasks.', 'school'),
    k(1, 'Wie het regte?|Who has rights?', 'Elke mens|Every person', 'Net kinders|Only children', 'Net grootmense|Only grown-ups', 'Net mense wat werk|Only people who work', 'Jy het regte, en elke ander mens ook.|You have rights, and so does every other person.'),
    k(2, 'Skoon water om te drink. Wat is dit?|Clean water to drink. What is it?', '’n Reg|A right', '’n Verantwoordelikheid|A responsibility', '’n Beloning|A reward', '’n Reël|A rule', 'Niemand hoef skoon water te verdien nie.|Nobody has to earn clean water.', 'droplet'),
    k(2, 'Jy hou jou biblioteekboek netjies. Wat is dit?|You keep your library book neat. What is that?', '’n Verantwoordelikheid|A responsibility', '’n Reg|A right', '’n Beloning|A reward', '’n Straf|A punishment', 'Ander kinders wil die boek ook lees.|Other children want to read the book too.', 'books'),
    k(2, 'Watter een is ’n verantwoordelikheid teenoor die natuur?|Which one is a responsibility towards nature?', 'Water spaar|Saving water', 'Skoon lug inasem|Breathing clean air', 'Buite speel|Playing outside', 'In die koelte sit|Sitting in the shade', 'Ons sorg vir die omgewing sodat almal dit kan geniet.|We care for nature so everyone can enjoy it.'),
    k(2, 'Watter taak pas by ’n kind van agt?|Which task suits a child of eight?', 'My skooltas pak|Packing my school bag', 'Aandete op die stoof kook|Cooking supper on the stove', 'Alleen na die baba kyk|Minding the baby alone', 'Die huisgeld uitwerk|Working out the house money', 'Take moet veilig wees en by jou ouderdom pas.|Tasks must be safe and suit your age.'),
    k(2, '’n Kind is siek. Watter reg help hom nou?|A child is sick. Which right helps him now?', 'Die reg op versorging|The right to care', 'Die reg om te speel|The right to play', 'Die reg om te leer|The right to learn', 'Die reg op ’n huis|The right to a home', 'Elke kind mag hulp by ’n kliniek kry.|Every child may get help at a clinic.'),
    k(3, 'Jy het die reg om te leer. Watter verantwoordelikheid pas daarby?|You have the right to learn. Which responsibility goes with it?', 'Luister en jou werk doen|Listening and doing your work', 'Altyd die beste punte kry|Always getting the best marks', 'Kom net as jy wil|Coming only when you want to', '’n Maat se werk afskryf|Copying a friend’s work', '’n Reg en ’n verantwoordelikheid gaan saam.|A right and a responsibility go together.'),
    k(3, '’n Kind raas terwyl die juffrou lees. Watter reg van die klas skaad hy?|A child is noisy while the teacher reads. Which right of the class does he harm?', 'Die reg om te leer|The right to learn', 'Die reg op kos|The right to food', 'Die reg op water|The right to water', 'Die reg op ’n huis|The right to a home', 'Niemand kan leer as hulle nie kan hoor nie.|Nobody can learn if they cannot hear.'),
    k(3, 'Die park is vol rommel. Wie moet help?|The park is full of litter. Who must help?', 'Almal wat die park gebruik|Everyone who uses the park', 'Net die munisipaliteit|Only the municipality', 'Net die skoolkinders|Only the school children', 'Niemand, rommel verdwyn|Nobody, litter disappears', 'Die park is almal s’n, so almal sorg daarvoor.|The park belongs to all, so all look after it.', 'wastebasket'),
    k(3, 'Lindi moet elke dag werk en kan nie skool toe gaan nie. Watter reg kort sy?|Lindi must work every day and cannot go to school. Which right is she missing?', 'Die reg om te leer|The right to learn', 'Die reg op water|The right to water', 'Die reg op ’n naam|The right to a name', 'Die reg op liefde|The right to love', 'Kinders hoort in die skool, nie by werk nie.|Children belong in school, not at work.'),
    k(3, 'Jy het die reg om te speel. Wat moet jy onthou?|You have the right to play. What must you remember?', 'Maak niemand seer nie|Do not hurt anyone', 'Kies altyd self die spel|Always choose the game yourself', 'Speel tot jy wen|Play until you win', 'Speel eers as almal weg is|Play only when all have left', 'Ander kinders het die reg om veilig te wees.|Other children have the right to be safe.'),
    k(4, 'Thandi sê: “Ek mag speel, dus speel ek in die pad.” Wat vergeet sy?|Thandi says: “I may play, so I play in the road.” What does she forget?', 'Sy moet ook veilig bly|She must also stay safe', 'Speel is nie ’n reg nie|Playing is not a right', 'Net groot kinders mag speel|Only big children may play', 'Sy moet eers geld betaal|She must pay money first', 'Speel is ’n reg, maar kies ’n veilige plek.|Playing is a right, but choose a safe place.'),
    k(4, 'Watter paar pas bymekaar?|Which pair belongs together?', 'Reg op water, spaar water|Right to water, save water', 'Reg op skool, kom laat|Right to school, come late', 'Reg op kos, mors kos|Right to food, waste food', 'Reg op speel, breek speelgoed|Right to play, break toys', 'As jy ’n reg het, moet jy mooi daarmee werk.|When you have a right, you must use it well.'),
    k(4, 'Sipho mag sê wat hy dink. Musa praat nog. Wat doen Sipho?|Sipho may say what he thinks. Musa is still talking. What does Sipho do?', 'Hy wag en praat dan|He waits and then speaks', 'Hy praat harder as Musa|He speaks louder than Musa', 'Hy sê nooit iets nie|He never says anything', 'Hy sê Musa moet ophou|He tells Musa to stop', 'Musa het dieselfde reg. Albei kry ’n beurt.|Musa has the same right. Both get a turn.'),
    k(5, 'Twee klasse wil gelyk op een veld speel. Hoe kry almal hul reg?|Two classes want one field at the same time. How does everyone get their right?', 'Hulle maak beurte|They take turns', 'Die ouer klas speel|The older class plays', 'Wie eerste kom, bly|Whoever came first stays', 'Niemand speel nie|Nobody plays', 'Elke klas se reg tel ewe veel.|Each class’s right counts the same.', 'soccer-ball'),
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
        'Die weer kan warm, koud, sonnig, winderig, mistig of reënerig wees. Op die weerkaart teken ons ’n simbool: ’n son, ’n wolk, ’n wolk met druppels of ’n vlag wat waai.',
        'The weather can be hot, cold, sunny, windy, foggy or rainy. On the weather chart we draw a symbol: a sun, a cloud, a cloud with drops or a blowing flag.',
      ),
      pic: 'sun-behind-cloud',
    },
    {
      title: B('Weer en klere', 'Weather and clothes'),
      text: B(
        'Warm dag: ’n sonhoed en ligte klere. Koue dag: ’n trui en baadjie. Reën: ’n reënjas of sambreel. Kyk nooit reguit na die son nie. Dit beskadig jou oë.',
        'Hot day: a sun hat and light clothes. Cold day: a jersey and jacket. Rain: a raincoat or umbrella. Never look straight at the sun. It damages your eyes.',
      ),
      pic: 'umbrella-with-rain-drops',
      fun: B('Mis is soos ’n wolk op die grond.', 'Fog is like a cloud on the ground.'),
    },
    {
      title: B('Vier seisoene', 'Four seasons'),
      text: B(
        'Die jaar het vier seisoene: somer, herfs, winter en lente. In Suid-Afrika is Desember somer en Julie winter. In Engeland is dit andersom.',
        'The year has four seasons: summer, autumn, winter and spring. In South Africa December is summer and July is winter. In England it is the other way round.',
      ),
      diagram: diagram(SEASONS, [
        part('summer', 268, 88, 'Somer|Summer', 'Warm en sonnig. Desember tot Februarie.|Hot and sunny. December to February.'),
        part('autumn', 270, 212, 'Herfs|Autumn', 'Blare word bruin. Maart tot Mei.|Leaves turn brown. March to May.'),
        part('winter', 120, 205, 'Winter|Winter', 'Koud. In Kaapstad reën dit. Junie tot Augustus.|Cold. It rains in Cape Town. June to August.'),
        part('spring', 118, 82, 'Lente|Spring', 'Blomme kom uit. September tot November.|Flowers come out. September to November.'),
      ]),
    },
    {
      title: B('Seisoene en ons', 'Seasons and us'),
      text: B(
        'In die lente saai boere saad. In die somer groei die plante. In die herfs oes hulle, en swaels vlieg na warm lande waar daar insekte is. Baie diere kry dik pelse vir die winter.',
        'In spring farmers sow seeds. In summer the plants grow. In autumn they harvest, and swallows fly to warm countries where there are insects. Many animals grow thick coats for winter.',
      ),
      pic: 'seedling',
    },
  ],
  asks: [
    k(1, 'Hoeveel seisoene is daar in ’n jaar?|How many seasons are there in a year?', 'Vier|Four', 'Twee|Two', 'Sewe|Seven', 'Twaalf|Twelve', 'Daar is sewe dae in ’n week en twaalf maande in ’n jaar.|There are seven days in a week and twelve months in a year.'),
    k(1, 'Buite is dit wit en jy sien amper niks. Watter weer is dit?|Outside it is white and you see almost nothing. What weather is it?', 'Mistig|Foggy', 'Winderig|Windy', 'Sonnig|Sunny', 'Warm|Hot', 'Mis is soos ’n wolk op die grond.|Fog is like a cloud on the ground.'),
    k(1, 'In watter seisoen word die blare bruin?|In which season do the leaves turn brown?', 'Herfs|Autumn', 'Lente|Spring', 'Somer|Summer', 'Winter|Winter', 'Daarna val baie blare af.|After that many leaves fall.'),
    k(1, 'In watter seisoen kom die blomme uit?|In which season do the flowers come out?', 'Lente|Spring', 'Herfs|Autumn', 'Somer|Summer', 'Winter|Winter', 'In die lente word dit warmer en plante groei.|In spring it gets warmer and plants grow.', 'blossom'),
    k(2, 'Dit is winter. Watter seisoen kom volgende?|It is winter. Which season comes next?', 'Lente|Spring', 'Somer|Summer', 'Herfs|Autumn', 'Weer winter|Winter again', 'Winter, lente, somer, herfs, en dan weer winter.|Winter, spring, summer, autumn, and then winter again.'),
    k(2, 'Wanneer oes boere wat hulle in die lente gesaai het?|When do farmers harvest what they sowed in spring?', 'In die herfs|In autumn', 'In dieselfde lente|In the same spring', 'In die volgende lente|In the next spring', '’n Week later|A week later', 'Die plante het die hele somer nodig om te groei.|The plants need the whole summer to grow.'),
    k(2, 'Dit reën vandag. Watter simbool teken jy op die weerkaart?|It is raining today. Which symbol do you draw on the weather chart?', '’n Wolk met druppels|A cloud with drops', '’n Wolk sonder druppels|A cloud without drops', '’n Son met strale|A sun with rays', '’n Vlag wat waai|A blowing flag', '’n Wolk sonder druppels wys net bewolk.|A cloud without drops shows only cloudy.'),
    k(2, 'Watter maand is somer in Suid-Afrika?|Which month is summer in South Africa?', 'Desember|December', 'Junie|June', 'Julie|July', 'Augustus|August', 'Junie, Julie en Augustus is winter.|June, July and August are winter.', 'sun'),
    k(2, 'Dit is koud en dit reën. Wat trek jy aan?|It is cold and it rains. What do you wear?', '’n Trui en ’n reënjas|A jersey and a raincoat', '’n Trui en ’n sonhoed|A jersey and a sun hat', '’n T-hemp en sandale|A T-shirt and sandals', '’n Reënjas en swembroek|A raincoat and swimsuit', 'Die trui hou jou warm en die reënjas hou jou droog.|The jersey keeps you warm and the raincoat keeps you dry.'),
    k(3, 'Hoekom vlieg swaels in die herfs weg?|Why do swallows fly away in autumn?', 'Hulle soek warmte en kos|They look for warmth and food', 'Hulle slaap die hele winter|They sleep all winter', 'Hulle soek koue plekke|They look for cold places', 'Hulle soek blomsaad|They look for flower seeds', 'Swaels eet insekte, en in die winter is daar min.|Swallows eat insects, and in winter there are few.', 'bird'),
    k(3, 'Jy kuier in Julie in Kaapstad. Wat pak jy in?|You visit Cape Town in July. What do you pack?', '’n Warm baadjie|A warm jacket', '’n Swembroek|A swimming costume', '’n Sonhoed|A sun hat', 'Sandale|Sandals', 'Julie is winter en in Kaapstad reën dit dan.|July is winter, and it rains in Cape Town then.'),
    k(3, 'Jy wil ’n vlieër laat vlieg. Watter weer soek jy?|You want to fly a kite. Which weather do you look for?', 'Winderig|Windy', 'Mistig|Foggy', 'Reënerig|Rainy', 'Windstil|Still', 'Wind hou die vlieër in die lug.|Wind keeps the kite in the air.', 'kite'),
    k(3, 'Hoekom kyk jy nooit reguit na die son nie?|Why do you never look straight at the sun?', 'Dit beskadig jou oë|It damages your eyes', 'Dit maak jou vaak|It makes you sleepy', 'Dit maak die son dof|It makes the sun dim', 'Dit laat jou koud kry|It makes you cold', 'Selfs ’n paar sekondes kan skade doen.|Even a few seconds can do harm.'),
    k(3, 'Hoekom kry baie diere voor die winter dik pelse?|Why do many animals grow thick coats before winter?', 'Om warm te bly|To stay warm', 'Om vinniger te hardloop|To run faster', 'Om reën te drink|To drink rain', 'Om beter te sien|To see better', 'In die lente verloor hulle die ekstra hare.|In spring they lose the extra hair.'),
    k(4, 'Boere saai in die lente en oes in die herfs. Wat gebeur in die somer?|Farmers sow in spring and harvest in autumn. What happens in summer?', 'Die plante groei|The plants grow', 'Die saad word gesaai|The seed is sown', 'Die oes word ingebring|The harvest is brought in', 'Die blare val af|The leaves fall', 'Somer is tussen saai en oes.|Summer is between sowing and harvesting.', 'seedling'),
    k(4, 'Die oggend is koud en die middag warm. Hoe trek jy aan?|The morning is cold and the afternoon is hot. How do you dress?', '’n T-hemp onder ’n trui|A T-shirt under a jersey', 'Net ’n dik trui|Only a thick jersey', 'Net ’n T-hemp|Only a T-shirt', '’n Reënjas en stewels|A raincoat and boots', 'As dit warm word, trek jy die trui uit.|When it gets hot, you take off the jersey.'),
    k(4, 'Dit is nou somer. Watter seisoene volg, in die regte volgorde?|It is summer now. Which seasons follow, in the right order?', 'Herfs, winter, lente|Autumn, winter, spring', 'Lente, winter, herfs|Spring, winter, autumn', 'Winter, herfs, lente|Winter, autumn, spring', 'Herfs, lente, winter|Autumn, spring, winter', 'Eers koeler, dan koud, dan weer warmer.|First cooler, then cold, then warmer again.'),
    k(5, 'In Desember speel jou niggie in Engeland in die sneeu. Hoekom swem jy dan?|In December your cousin in England plays in the snow. Why are you swimming then?', 'Hul winter is ons somer|Their winter is our summer', 'Ons het geen winter nie|We have no winter', 'Dit is hier nog Junie|Here it is still June', 'Hulle het net winter|They have only winter', 'As dit in Engeland winter is, is dit hier somer.|When it is winter in England, it is summer here.'),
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
        'Vrugte en groente kom van plante. Aartappels groei onder die grond. Brood kom van koring. Koeie eet gras en gee melk. Kaas en jogurt word van melk gemaak. Henne lê eiers.',
        'Fruit and vegetables come from plants. Potatoes grow under the ground. Bread comes from wheat. Cows eat grass and give milk. Cheese and yoghurt are made from milk. Hens lay eggs.',
      ),
      pic: 'cow-face',
    },
    {
      title: B('Kos help ons', 'Food helps us'),
      text: B(
        'Sommige kos laat ons groei. Sommige gee energie om te speel. Sommige hou ons gesond. Eet gesonde kos, en nie te veel nie. Lekkers is net ’n bietjie.',
        'Some food helps us grow. Some gives energy to play. Some keeps us healthy. Eat healthy food, and not too much. Sweets are only a little.',
      ),
      pic: 'red-apple',
    },
    {
      title: B('Kos bewaar', 'Keeping food'),
      text: B(
        'Vars kos word gou sleg, veral as dit warm is. Die yskas hou dit ’n paar dae goed. Die vrieskas hou dit maande goed. Droë kos en kos in ’n blik bly lank goed. Vlieë dra kieme: maak kos toe.',
        'Fresh food goes bad fast, especially when warm. The fridge keeps it good for a few days. The freezer keeps it good for months. Dry and tinned food lasts long. Flies carry germs: cover food.',
      ),
      pic: 'canned-food',
    },
  ],
  asks: [
    k(1, 'Watter drie dinge het mense, diere en plante nodig?|Which three things do people, animals and plants need?', 'Water, lug en kos|Water, air and food', 'Water, melk en brood|Water, milk and bread', 'Lug, vleis en vrugte|Air, meat and fruit', 'Kos, klere en skoene|Food, clothes and shoes', 'Sonder dit kan niks lewe nie.|Without these nothing can live.'),
    k(1, 'Waarvan word kaas gemaak?|What is cheese made from?', 'Melk|Milk', 'Eiers|Eggs', 'Meel|Flour', 'Mielies|Mealies', 'Jogurt en botter word ook van melk gemaak.|Yoghurt and butter are made from milk too.', 'cheese-wedge'),
    k(1, 'Watter een groei onder die grond?|Which one grows under the ground?', '’n Aartappel|A potato', '’n Tamatie|A tomato', '’n Appel|An apple', '’n Mielie|A mealie', 'Ons grawe aartappels uit die grond.|We dig potatoes out of the ground.'),
    k(1, 'Waarvan word brood gemaak?|What is bread made from?', 'Koring|Wheat', 'Boontjies|Beans', 'Melk|Milk', 'Appels|Apples', 'Koring word tot meel gemaal.|Wheat is ground into flour.', 'bread'),
    k(2, 'Watter een hou vleis maande lank goed?|Which one keeps meat good for months?', 'Die vrieskas|The freezer', 'Die yskas|The fridge', 'Die koskas|The food cupboard', '’n Koeltas|A cooler bag', 'Die yskas hou vleis net ’n paar dae goed.|The fridge keeps meat good for only a few days.'),
    k(2, 'Watter kos kom van ’n dier?|Which food comes from an animal?', 'Jogurt|Yoghurt', 'Rys|Rice', 'Brood|Bread', 'Boontjies|Beans', 'Jogurt word van koeimelk gemaak.|Yoghurt is made from cow’s milk.'),
    k(2, 'Hoe help die son om vrugte te bewaar?|How does the sun help to keep fruit?', 'Dit maak dit droog|It dries it', 'Dit maak dit koud|It makes it cold', 'Dit was dit skoon|It washes it clean', 'Dit hou dit nat|It keeps it wet', 'Droë kos bly lank goed, soos rosyne.|Dry food stays good for long, like raisins.'),
    k(2, 'Hoekom maak ons kos toe?|Why do we cover food?', 'Vlieë dra kieme|Flies carry germs', 'Vlieë eet alles op|Flies eat it all', 'Dan word dit soeter|Then it gets sweeter', 'Dan word dit gou gaar|Then it cooks fast', 'Vlieë sit eers op vuil goed en dan op jou kos.|Flies sit on dirty things first and then on your food.', 'fly'),
    k(2, 'Watter peuselhappie is goed vir elke dag?|Which snack is good for every day?', 'Wortelstokkies|Carrot sticks', 'Skyfies|Chips', '’n Lekkerstok|A lollipop', '’n Stuk koek|A piece of cake', 'Wortels hou jou gesond. Die ander is net bederfies.|Carrots keep you healthy. The others are only treats.'),
    k(3, 'Jy kamp sonder ’n yskas. Watter kos bly goed?|You camp without a fridge. Which food stays good?', 'Boontjies in ’n blik|Beans in a tin', 'Vars vleis in ’n sak|Fresh meat in a bag', 'Melk in ’n beker|Milk in a jug', 'Jogurt|Yoghurt', 'In ’n toe blik kan kieme nie inkom nie.|Germs cannot get into a closed tin.', 'canned-food'),
    k(3, '’n Plant staan in ’n donker kas. Jy gee water. Wat kort dit nog?|A plant stands in a dark cupboard. You water it. What else does it need?', 'Sonlig|Sunlight', 'Meer water|More water', 'Sout|Salt', 'Skadu|Shade', 'Plante gebruik sonlig om te groei.|Plants use sunlight to grow.', 'potted-plant'),
    k(3, 'Hoekom kan jy nie net van lekkers leef nie?|Why can you not live on sweets only?', 'Dit help my nie groei nie|They do not help me grow', 'Dit gee geen energie nie|They give no energy', 'Dit kom van diere|They come from animals', 'Dit word gou sleg|They go bad quickly', 'Suiker gee vinnig energie, maar jou lyf het meer nodig.|Sugar gives quick energy, but your body needs more.', 'lollipop'),
    k(3, 'Die melk ruik suur. Wat het waarskynlik gebeur?|The milk smells sour. What probably happened?', 'Dit was te lank warm|It was warm for too long', 'Dit was te koud|It was too cold', 'Dit is te vars|It is too fresh', 'Dit het te min son gekry|It got too little sun', 'Melk word gou sleg as dit nie koud bly nie.|Milk goes bad fast if it does not stay cold.', 'glass-of-milk'),
    k(3, 'Jou maat sê: “Alle kos kom van plante.” Watter een wys dit is verkeerd?|Your friend says: “All food comes from plants.” Which one shows this is wrong?', 'Eiers|Eggs', 'Pap|Pap', 'Rosyne|Raisins', 'Aartappels|Potatoes', 'Eiers kom van henne. Die ander kom van plante.|Eggs come from hens. The others come from plants.'),
    k(4, 'Hoe kom melk by jou huis? Kies die regte volgorde.|How does milk get to your home? Choose the right order.', 'Koei, vragmotor, winkel, yskas|Cow, truck, shop, fridge', 'Winkel, koei, vragmotor, yskas|Shop, cow, truck, fridge', 'Vragmotor, koei, yskas, winkel|Truck, cow, fridge, shop', 'Koei, yskas, winkel, vragmotor|Cow, fridge, shop, truck', 'Die melk bly die hele pad koud.|The milk stays cold all the way.', 'cow-face'),
    k(4, 'Dit reën maande lank nie. Hoekom is daar dan minder melk?|It does not rain for months. Why is there then less milk?', 'Koeie kry min gras|Cows get little grass', 'Koeie slaap dan meer|Cows then sleep more', 'Melk word van reën gemaak|Milk is made from rain', 'Die yskaste gaan af|The fridges go off', 'Gras het water nodig, en koeie het gras nodig.|Grass needs water, and cows need grass.'),
    k(4, 'Pannekoek: meel, eiers en melk. Wat kom van ’n plant?|Pancakes: flour, eggs and milk. What comes from a plant?', 'Net die meel|Only the flour', 'Net die eiers|Only the eggs', 'Die meel en melk|The flour and milk', 'Al drie|All three', 'Meel kom van koring. Eiers en melk kom van diere.|Flour comes from wheat. Eggs and milk come from animals.'),
    k(5, 'Die krag is af tot môre. Watter kos eet julle eerste?|The power is off until tomorrow. Which food do you eat first?', 'Die hoender in die yskas|The chicken in the fridge', 'Die rys in die kas|The rice in the cupboard', 'Die vis in ’n blik|The fish in a tin', 'Die gedroogde vrugte|The dried fruit', 'Vars hoender word die gouste sleg. Droë en geblikte kos bly goed.|Fresh chicken goes bad first. Dry and tinned food stays good.'),
  ],
};

const FOOD_GROUPS: Unit = {
  id: 'life-g-food-groups',
  title: B('Voedselgroepe', 'Food groups'),
  blurb: B('Wat is op ’n gesonde bord?', 'What goes on a healthy plate?'),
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
        'Brood, pap en rys is koolhidrate. Dit gee energie. Eiers, boontjies, vleis en neute is proteïene. Dit help ons groei. ’n Mens wat nie vleis eet nie, kan die ander proteïene eet.',
        'Bread, pap and rice are carbohydrates. They give energy. Eggs, beans, meat and nuts are proteins. They help us grow. Someone who eats no meat can eat the other proteins.',
      ),
      pic: 'bread',
    },
    {
      title: B('Suiwel', 'Dairy'),
      text: B(
        'Melk, kaas en jogurt is suiwel. Kaas en jogurt word van melk gemaak. Suiwel maak bene en tande sterk. ’n Eier is nie suiwel nie. Dit is proteïen.',
        'Milk, cheese and yoghurt are dairy. Cheese and yoghurt are made from milk. Dairy makes bones and teeth strong. An egg is not dairy. It is protein.',
      ),
      pic: 'glass-of-milk',
    },
    {
      title: B('’n Gebalanseerde bord', 'A balanced plate'),
      text: B(
        '’n Gebalanseerde bord het ’n bietjie van al vier groepe. Net een groep is nie genoeg nie. Kyk na die bord. Lekkers en skyfies is net vir soms.',
        'A balanced plate has a little of all four groups. Only one group is not enough. Look at the plate. Sweets and chips are only for sometimes.',
      ),
      diagram: diagram(PLATE, [
        part('veg', 150, 105, 'Vrugte en groente|Fruit and vegetables', 'Gee vitamiene en hou ons gesond.|Give vitamins and keep us healthy.'),
        part('carb', 269, 101, 'Koolhidrate|Carbohydrates', 'Brood, pap en rys gee energie.|Bread, pap and rice give energy.'),
        part('protein', 252, 200, 'Proteïene|Proteins', 'Eiers, boontjies, vleis en neute help ons groei.|Eggs, beans, meat and nuts help us grow.'),
        part('dairy', 152, 210, 'Suiwel|Dairy', 'Melk, kaas en jogurt maak bene sterk.|Milk, cheese and yoghurt make bones strong.'),
      ]),
    },
  ],
  asks: [
    k(1, 'In watter groep is pap en rys?|Which group are pap and rice in?', 'Koolhidrate|Carbohydrates', 'Proteïene|Proteins', 'Suiwel|Dairy', 'Vrugte en groente|Fruit and vegetables', 'Koolhidrate gee energie.|Carbohydrates give energy.'),
    k(1, 'In watter groep is eiers?|Which group are eggs in?', 'Proteïene|Proteins', 'Suiwel|Dairy', 'Koolhidrate|Carbohydrates', 'Vrugte en groente|Fruit and vegetables', 'Eiers lê by melk in die winkel, maar dit is proteïen.|Eggs stand near milk in the shop, but they are protein.', 'egg'),
    k(1, 'Wat gee vrugte en groente veral vir ons?|What do fruit and vegetables mainly give us?', 'Vitamiene|Vitamins', 'Proteïene|Proteins', 'Vet|Fat', 'Sout|Salt', 'Vitamiene hou ons gesond.|Vitamins keep us healthy.', 'broccoli'),
    k(1, 'Watter een is suiwel?|Which one is dairy?', 'Jogurt|Yoghurt', 'Eiers|Eggs', 'Neute|Nuts', 'Rys|Rice', 'Suiwel word van melk gemaak.|Dairy is made from milk.'),
    k(2, 'Wat doen proteïene vir jou lyf?|What do proteins do for your body?', 'Help dit groei|Help it grow', 'Maak dit vaak|Make it sleepy', 'Koel dit af|Cool it down', 'Hou dit skoon|Keep it clean', 'Boontjies, eiers, vleis en neute is proteïene.|Beans, eggs, meat and nuts are proteins.'),
    k(2, 'Watter een is NIE ’n koolhidraat nie?|Which one is NOT a carbohydrate?', 'Kaas|Cheese', 'Brood|Bread', 'Pap|Pap', 'Rys|Rice', 'Kaas is suiwel.|Cheese is dairy.'),
    k(2, 'Watter groep maak jou bene en tande sterk?|Which group makes your bones and teeth strong?', 'Suiwel|Dairy', 'Koolhidrate|Carbohydrates', 'Lekkers|Sweets', 'Vette|Fats', 'Melk, kaas en jogurt help bene en tande.|Milk, cheese and yoghurt help bones and teeth.', 'tooth'),
    k(2, 'Watter ry het net proteïene?|Which row has only proteins?', 'Eiers, boontjies, neute|Eggs, beans, nuts', 'Eiers, melk, kaas|Eggs, milk, cheese', 'Vleis, brood, neute|Meat, bread, nuts', 'Boontjies, rys, pap|Beans, rice, pap', 'Melk en kaas is suiwel. Brood, rys en pap is koolhidrate.|Milk and cheese are dairy. Bread, rice and pap are carbohydrates.'),
    k(2, 'Hoekom is kaas en melk in dieselfde groep?|Why are cheese and milk in the same group?', 'Kaas word van melk gemaak|Cheese is made from milk', 'Albei is drankies|Both are drinks', 'Albei kom van plante|Both come from plants', 'Albei word gekook|Both get cooked', 'Alles wat van melk gemaak word, is suiwel.|Everything made from milk is dairy.'),
    k(3, 'Jy hardloop môre ver. Watter ontbyt gee die meeste energie?|You run far tomorrow. Which breakfast gives the most energy?', '’n Bak pap|A bowl of pap', '’n Bord spinasie|A plate of spinach', '’n Paar wortels|A few carrots', '’n Glas water|A glass of water', 'Pap is ’n koolhidraat.|Pap is a carbohydrate.', 'person-running'),
    k(3, 'Thabo het brood en ’n appel. Wat kan hy bysit vir proteïen?|Thabo has bread and an apple. What can he add for protein?', '’n Gekookte eier|A boiled egg', 'Nog ’n sny brood|Another slice of bread', '’n Piesang|A banana', '’n Lepel konfyt|A spoon of jam', '’n Piesang is ’n vrug en brood is ’n koolhidraat.|A banana is a fruit and bread is a carbohydrate.'),
    k(3, 'Mia hou nie van melk nie. Wat uit dieselfde groep kan sy eet?|Mia does not like milk. What can she eat from the same group?', 'Jogurt|Yoghurt', 'Eiers|Eggs', 'Rys|Rice', 'Wortels|Carrots', 'Jogurt is ook suiwel.|Yoghurt is dairy too.'),
    k(3, 'Iemand eet nooit vrugte of groente nie. Wat kort sy lyf?|Someone never eats fruit or vegetables. What does his body lack?', 'Vitamiene|Vitamins', 'Proteïene|Proteins', 'Koolhidrate|Carbohydrates', 'Suiker|Sugar', 'Sonder vitamiene word ’n mens makliker siek.|Without vitamins a person gets sick more easily.'),
    k(3, 'Lindi eet elke pouse skyfies. Wat is ’n beter ruil?|Lindi eats chips every break. What is a better swap?', '’n Appel en neute|An apple and nuts', 'Koek en koeldrank|Cake and fizzy drink', '’n Sjokolade|A chocolate bar', 'Lekkers en sap|Sweets and juice', 'Dit gee vitamiene en proteïen.|This gives vitamins and protein.'),
    k(4, 'Middagete: pap, boontjies en spinasie. Watter groep ontbreek?|Lunch: pap, beans and spinach. Which group is missing?', 'Suiwel|Dairy', 'Proteïene|Proteins', 'Koolhidrate|Carbohydrates', 'Vrugte en groente|Fruit and vegetables', 'Pap is ’n koolhidraat, boontjies proteïen en spinasie groente.|Pap is a carbohydrate, beans protein and spinach a vegetable.'),
    k(4, 'Watter bord het al vier voedselgroepe?|Which plate has all four food groups?', 'Rys, vleis, spinasie, kaas|Rice, meat, spinach, cheese', 'Eiers, vleis, kaas, neute|Eggs, meat, cheese, nuts', 'Appel, wortel, brood, pap|Apple, carrot, bread, pap', 'Brood, rys, melk, jogurt|Bread, rice, milk, yoghurt', 'Tel die groepe, nie die kosse nie.|Count the groups, not the foods.', 'fork-and-knife-with-plate'),
    k(4, 'Hoekom is net brood nie ’n gebalanseerde ete nie?|Why is bread alone not a balanced meal?', 'Dit is net een groep|It is only one group', 'Dit gee geen energie nie|It gives no energy', 'Dit kom van diere|It comes from animals', 'Dit is suiwel|It is dairy', 'Jou lyf het ’n bietjie van elke groep nodig.|Your body needs a little of each group.', 'bread'),
    k(5, 'Sara eet nie vleis nie. Hoe kry sy genoeg proteïen?|Sara does not eat meat. How does she get enough protein?', 'Boontjies, neute en eiers|Beans, nuts and eggs', 'Brood, pap en rys|Bread, pap and rice', 'Appels, wortels en spinasie|Apples, carrots and spinach', 'Sy kan dit nie kry nie|She cannot get it', 'Vleis is net een van die proteïene.|Meat is only one of the proteins.'),
  ],
};

export const UNITS_LIFE2: Unit[] = [PUBLIC_SAFETY, ROAD_SAFETY, DISASTERS, FRIENDS, SPECIAL, FEELINGS, RIGHTS, WEATHER, NEEDS_FOOD, FOOD_GROUPS];
