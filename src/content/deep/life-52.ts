// Deep course "life", coverage gap units, part 3 (Grades 1–3, ages 6–8): pollution, reuse and compost, road signs,
// symbols of South Africa, letters and messages, then and now, caring for public places, picture maps and routes.
import { G, Q, U, circ, dp, ell, life, line, path, poly, rect, D } from './fp50kit';
import type { Unit } from './kit';

const octagon = (cx: number, cy: number, r: number) =>
  Array.from({ length: 8 }, (_, k) => {
    const a = (Math.PI / 8) * (2 * k + 1);
    return `${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`;
  }).join(' ');
const SIGNS = (() => {
  let s = rect(0, 0, 400, 300, '#eef3ff', 'stroke-width="0"');
  s += poly(octagon(75, 100, 52), '#d6382f') + rect(45, 93, 60, 14, '#ffffff', 'stroke-width="0"');
  s += poly('200,150 265,45 135,45', '#ffffff', 'stroke="#d6382f" stroke-width="10"');
  s += circ(325, 100, 52, '#d6382f') + rect(295, 92, 60, 16, '#ffffff', 'stroke-width="0"');
  s += rect(60, 190, 70, 100, '#444', 'rx="10"') + circ(95, 213, 14, '#e0453a') + circ(95, 240, 14, '#ffb347') + circ(95, 267, 14, '#5cc15c');
  s += rect(190, 255, 190, 20, '#ffffff') + rect(190, 255, 20, 20, '#333', 'stroke-width="0"') + rect(230, 255, 20, 20, '#333', 'stroke-width="0"') + rect(270, 255, 20, 20, '#333', 'stroke-width="0"') + rect(310, 255, 20, 20, '#333', 'stroke-width="0"') + rect(350, 255, 20, 20, '#333', 'stroke-width="0"');
  return s;
})();
const FLAG = (() => {
  let s = '<defs><clipPath id="flagclip"><rect x="30" y="35" width="340" height="230"/></clipPath></defs>';
  s += rect(30, 35, 340, 115, '#de3831', 'stroke-width="0"') + rect(30, 150, 340, 115, '#002395', 'stroke-width="0"');
  s += '<g clip-path="url(#flagclip)">';
  const y = 'M30 35 L150 150 L30 265 M150 150 L370 150';
  s += path(y, 'none', 'stroke="#ffffff" stroke-width="52" stroke-linejoin="miter"');
  s += path(y, 'none', 'stroke="#007a4d" stroke-width="30" stroke-linejoin="miter"');
  s += poly('30,70 112,150 30,230', '#ffb612', 'stroke-width="0"') + poly('30,92 92,150 30,208', '#111111', 'stroke-width="0"');
  s += '</g>' + rect(30, 35, 340, 230, 'none');
  return s;
})();
const PICMAP = (() => {
  let s = rect(0, 0, 400, 300, '#e9f6e0', 'stroke-width="0"');
  s += rect(0, 120, 400, 60, '#9fd3ff', 'stroke-width="0"') + path('M0 128 Q50 112 100 128 T200 128 T300 128 T400 128', 'none', 'stroke="#6aa8e0" stroke-width="3"');
  s += rect(165, 112, 70, 76, '#c9a27a');
  s += rect(30, 215, 80, 55, '#ffd2a1') + poly('22,215 70,175 118,215', '#e0453a');
  s += rect(290, 40, 70, 55, '#ffe7a8') + poly('282,40 325,8 368,40', '#d86b6b');
  s += circ(345, 240, 24, '#6cc06c') + rect(341, 258, 8, 24, '#8a5a2b');
  return s;
})();

// ================================================================= pollution
const U1: Unit = U(
  'life-g-pollution-kinds',
  'Besoedeling | Pollution',
  'Water, grond, lug en geraas | Water, land, air and noise',
  'litter-in-bin-sign',
  [life(3, 3, 'Beginning Knowledge: pollution (kinds, effects on people and the environment, cleaning up)')],
  [
    G('Wat is besoedeling? | What is pollution?', 'Besoedeling is vuilheid wat skade doen. Dit maak lug, water en grond vuil. | Pollution is dirt that does harm. It makes air, water and land dirty.', 'litter-in-bin-sign'),
    G('Vier soorte | Four kinds', 'Rommel in ’n rivier is waterbesoedeling. Rommel op die grond is grondbesoedeling. Rook is lugbesoedeling. Harde geraas is geraasbesoedeling. | Litter in a river is water pollution. Litter on the ground is land pollution. Smoke is air pollution. Loud noise is noise pollution.', 'cigarette'),
    G('Wat doen dit? | What does it do?', 'Vuil water maak diere en mense siek. Visse sterf. Rook laat ons hoes. Harde geraas maak ons ore seer. | Dirty water makes animals and people sick. Fish die. Smoke makes us cough. Loud noise hurts our ears.', 'fish'),
    G('Ons kan help | We can help', 'Gebruik die asblik. Tel rommel op met handskoene en ’n grootmens. Loop of ry fiets. Hou musiek sag. | Use the bin. Pick up litter with gloves and a grown-up. Walk or ride a bike. Keep music soft.', 'recycling-symbol'),
  ],
  [
    Q(1, 'Wat is besoedeling? | What is pollution?', 'vuilheid wat skade doen | dirt that does harm', ['skoon water vir almal | clean water for everyone', '’n tipe speelgoed | a kind of toy', '’n soort lekker kos in die winkel | a kind of nice food in the shop'], 'Dit maak dinge vuil. | It makes things dirty.'),
    Q(1, 'Rommel in ’n rivier is … besoedeling. | Litter in a river is … pollution.', 'water | water', ['lug | air', 'geraas | noise', 'son | sun'], 'Die rivier is water. | The river is water.'),
    Q(1, 'Rook is … besoedeling. | Smoke is … pollution.', 'lug | air', ['water | water', 'grond | land', 'son | sun'], 'Rook is in die lug. | Smoke is in the air.', 'cigarette'),
    Q(1, 'Waar gooi ons rommel? | Where do we put litter?', 'in die asblik | in the bin', ['in die rivier | in the river', 'op die pad | on the road', 'in die tuin | in the garden'], 'Die asblik is vir rommel. | The bin is for litter.', 'litter-in-bin-sign'),
    Q(2, 'Harde geraas is … | Loud noise is …', 'geraasbesoedeling | noise pollution', ['waterbesoedeling | water pollution', 'grondbesoedeling | land pollution', 'lugbesoedeling alleen | air pollution only'], 'Geraas is klank. | Noise is sound.', 'loudspeaker'),
    Q(2, 'Wat gebeur as ’n rivier vuil is? | What happens when a river is dirty?', 'baie visse kan sterf | many fish may die', ['visse word groter | fish grow bigger', 'dit word soet | it turns sweet', 'dit word ’n see | it becomes a sea'], 'Vuil water maak siek. | Dirty water makes sick.', 'fish'),
    Q(2, 'Rommel op die grond is … | Litter on the ground is …', 'grondbesoedeling | land pollution', ['waterbesoedeling | water pollution', 'lugbesoedeling | air pollution', 'geraasbesoedeling | noise pollution'], 'Grond is land. | The ground is land.'),
    Q(2, 'Wat doen rook aan ons? | What does smoke do to us?', 'ons hoes | we cough', ['ons sing | we sing', 'ons slaap beter | we sleep better', 'ons word groter | we grow taller'], 'Rook is sleg vir longe. | Smoke is bad for lungs.'),
    Q(2, 'Wat tel ons veilig op? | What do we use to pick up litter?', 'handskoene | gloves', ['kaal hande | bare hands', 'ons tande | our teeth', '’n hoed | a hat'], 'Handskoene beskerm. | Gloves protect.', 'gloves'),
    Q(3, 'Watter een is lugbesoedeling? | Which one is air pollution?', 'rook van ’n fabriek | smoke from a factory', ['’n blikkie in ’n sloot | a tin in a ditch', 'olie in ’n rivier | oil in a river', 'plastiek op die gras | plastic on the grass'], 'Rook is in die lug. | Smoke is in the air.', 'factory'),
    Q(3, 'Watter een is waterbesoedeling? | Which one is water pollution?', 'olie in ’n rivier | oil in a river', ['rook van ’n kar | smoke from a car', 'harde musiek | loud music', 'plastiek op die gras | plastic on the grass'], 'Die olie is in water. | The oil is in water.'),
    Q(3, 'Hoe kan ons lugbesoedeling verminder? | How can we reduce air pollution?', 'loop of ry fiets | walk or ride a bike', ['almal ry kar alleen | everyone drives alone', 'verbrand rommel | burn the rubbish', 'maak groot vure | make big fires'], 'Minder uitlaatrook. | Less exhaust smoke.', 'bicycle'),
    Q(3, 'Wie mag rommel in ’n rivier gooi? | Who may throw rubbish into a river?', 'niemand nie | no one at all', ['almal | everyone', 'net kinders | only children', 'net grootmense | only grown-ups'], 'Dit maak die rivier vuil. | It makes the river dirty.'),
    Q(3, 'Wat doen ons met musiek om geraas te verminder? | What do we do with music to reduce noise?', 'hou dit sag | keep it soft', ['draai dit hard | turn it up loud', 'sing nog harder | sing even louder', 'speel dit heeldag | play it all day'], 'Sagte musiek is gesond. | Soft music is healthier.'),
    Q(4, 'Plastiek in die see maak ’n skilpad siek. Watter besoedeling? | Plastic in the sea makes a turtle sick. Which pollution?', 'waterbesoedeling | water pollution', ['lugbesoedeling | air pollution', 'geraasbesoedeling | noise pollution', 'geen besoedeling | no pollution'], 'Die see is water. | The sea is water.', 'turtle'),
    Q(4, 'Ons het 12 stukke rommel. Ons tel 7 op. Hoeveel bly? | We have 12 pieces of litter. We pick up 7. How many are left?', '5 | 5', ['4 | 4', '6 | 6', '19 | 19'], '12 − 7 = 5.'),
    Q(4, 'Wat is die beste plek vir ’n blikkie? | What is the best place for a tin can?', 'in die asblik | in the bin', ['in die sloot | in the ditch', 'in die see | in the sea', 'langs die pad in die gras | beside the road in the grass'], 'Asblik help die omgewing. | The bin helps the environment.'),
    Q(5, 'Een kind gooi ’n blikkie weg. Tien kinders doen dit. Wat gebeur? | One child drops a tin. Ten children do it. What happens?', 'die plek raak baie vuil | the place gets very dirty', ['die plek word skoon | the place gets clean', 'niks gebeur nie | nothing happens', 'die blikkies verdwyn self | the tins vanish by themselves'], 'Klein dinge tel op. | Small things add up.'),
    Q(1, 'Wat dra ons om rommel op te tel? | What do we wear to pick up litter?', 'handskoene | gloves', ['sonbrille | sunglasses', 'skoene | shoes', 'hoede alleen | hats only'], 'Dit beskerm jou hande. | It protects your hands.'),
  ],
);

// ================================================================= reuse, compost, water
const U2: Unit = U(
  'life-g-reuse-compost-water',
  'Hergebruik en kompos | Reuse and compost',
  'Waarheen gaan ons rommel? | Where does our rubbish go?',
  'recycling-symbol',
  [life(3, 2, 'Beginning Knowledge: recycling (what happens to waste, reduce, reuse, recycle, compost, reusing water)')],
  [
    G('Waar gaan ons rommel heen? | Where does our rubbish go?', 'Die asblik gaan na die vullishoop. Die vullishoop raak vol. Dit maak die land en water siek. | Our rubbish goes to the dump. The dump gets full. It harms land and water.', 'wastebasket'),
    G('Verminder, hergebruik, herwin | Reduce, reuse, recycle', 'Verminder is minder gebruik. Hergebruik is weer gebruik, soos ’n bottel as blompot. Herwin is om iets nuuts uit ou papier, glas of blik te maak. | Reduce means use less. Reuse means use again, like a bottle as a flower pot. Recycle means to make something new from old paper, glass or tin.', 'recycling-symbol'),
    G('Wat kan nie herwin word nie? | What cannot be recycled?', 'Kosreste en wegdoenbare doeke kan nie herwin word nie. Vuil, vet papier ook nie. Kosreste kan kompos word. | Food scraps and nappies cannot be recycled. Greasy, dirty paper cannot either. Food scraps can become compost.', 'banana'),
    G('Kompos en water | Compost and water', 'Piele en blare vrot en word kompos. Kompos voed die grond. Gebruik badwater op die tuin. Vang reën in ’n emmer. | Peels and leaves rot and become compost. Compost feeds the soil. Use bath water on the garden. Catch rain in a bucket.', 'bucket'),
  ],
  [
    Q(1, 'Waarheen gaan ons asblik? | Where does our rubbish go?', 'na die vullishoop | to the dump', ['na die rivier | to the river', 'na die see | to the sea', 'na ’n ander land se see | to another country’s sea'], 'Dit word weggery. | It is taken away.'),
    Q(1, 'Wat beteken “verminder”? | What does “reduce” mean?', 'minder gebruik | use less', ['meer gebruik | use more', 'weggooi | throw away', 'baie meer koop | buy a lot more'], 'Minder rommel. | Less rubbish.'),
    Q(1, 'Wat beteken “hergebruik”? | What does “reuse” mean?', 'weer gebruik | use again', ['weggooi | throw away', 'in stukke breek | break into pieces', 'verbrand | burn'], 'Ons gebruik dit weer. | We use it again.'),
    Q(1, 'Wat word kompos? | What becomes compost?', 'piele en blare | peels and leaves', ['plastiek en glas | plastic and glass', 'blikke en ysters | cans and iron', 'klippe en sand | stones and sand'], 'Plantdele vrot. | Plant parts rot.', 'banana'),
    Q(2, 'Wat is hergebruik? | Which one is reusing?', '’n bottel as blompot | a bottle as a flower pot', ['’n bottel in die rivier | a bottle in the river', '’n bottel verbrand | a burnt bottle', '’n bottel in die vullishoop gegooi | a bottle thrown into the dump'], 'Ons gebruik dit weer. | We use it again.'),
    Q(2, 'Wat kan ons herwin? | What can we recycle?', 'ou papier | old paper', ['kosreste | food scraps', 'wegdoenbare doeke | nappies', 'vuil blare | dirty leaves'], 'Papier word nuwe papier. | Paper becomes new paper.', 'newspaper'),
    Q(2, 'Waarmee voed kompos die grond? | What does compost do for the soil?', 'dit voed die grond | it feeds the soil', ['dit maak die grond hard | it makes soil hard', 'dit maak die grond blou | it makes soil blue', 'dit maak grond weggaan | it makes soil disappear'], 'Kompos het voedsel vir plante. | Compost has food for plants.'),
    Q(2, 'Waarvoor gebruik ons badwater? | What can we use bath water for?', 'die tuin | the garden', ['om te drink | to drink', 'om kos te maak | to cook food', 'vir die vrieskas | for the freezer'], 'Dit spaar water. | It saves water.', 'bathtub'),
    Q(2, 'Waarin vang ons reën? | What do we catch rain in?', '’n emmer | a bucket', ['’n sak | a bag', '’n skoen | a shoe', '’n papiersak | a paper bag'], 'Reënwater is nuttig. | Rain water is useful.', 'bucket'),
    Q(3, 'Wat kan nie herwin word nie? | What cannot be recycled?', 'wegdoenbare doeke | nappies', ['ou papier | old paper', 'glasbottels | glass bottles', 'koerante en tydskrifte | newspapers and magazines'], 'Dit is vuil. | It is dirty.'),
    Q(3, 'Wat kan ons met glasbottels doen? | What can we do with glass bottles?', 'herwin of hergebruik | recycle or reuse', ['in die rivier gooi | throw in the river', 'in die rivier laat dryf | let them float in the river', 'breek op die pad | break on the road'], 'Glas kan weer gebruik word. | Glass can be used again.', 'bottle-with-popping-cork'),
    Q(3, 'Wat gaan op ’n komposhoop? | What goes on a compost heap?', 'groente-skille | vegetable peels', ['plastiek | plastic', 'blikke | tins', 'botteldoppe van metaal | metal bottle tops'], 'Net plantreste vrot. | Only plant scraps rot.'),
    Q(3, 'Hoe verminder ons rommel? | How do we reduce rubbish?', 'minder koop wat ons nie nodig het nie | buy less we do not need', ['meer plastiek koop | buy more plastic', 'alles weggooi | throw everything away', 'altyd nuwe dinge koop wat ons wil hê | always buy new things we want'], 'Minder koop is minder rommel. | Buying less means less rubbish.'),
    Q(3, 'Wat is herwin? | What is recycling?', 'nuwe dinge van ou goed maak | making new things from old', ['dinge weggooi | throwing things away', 'dinge breek | breaking things', 'ou dinge in die grond begrawe en vergeet | burying old things in the ground and forgetting'], 'Ou papier word nuut. | Old paper becomes new.'),
    Q(4, 'Ons het 3 bottels. Ons hergebruik 2 as blompotte. Hoeveel bly? | We have 3 bottles. We reuse 2 as flower pots. How many are left?', '1 | 1', ['2 | 2', '3 | 3', '5 | 5'], '3 − 2 = 1.'),
    Q(4, 'Waarom is die vullishoop ’n probleem? | Why is the dump a problem?', 'dit raak vol | it gets full', ['dit is te klein vir muise | too small for mice', 'dit is te mooi | it is too pretty', 'dit sing | it sings'], 'Daar is nie ruimte nie. | There is no room.'),
    Q(4, 'Ons spoel groente en gebruik die water vir blomme. Dit is … | We rinse vegetables and use the water for flowers. It is …', 'water hergebruik | reusing water', ['water mors | wasting water', 'water vervuil | polluting water', 'water in die see gooi | pouring water into the sea'], 'Ons spaar water. | We save water.'),
    Q(5, 'Een gesin maak kompos van skille. Wat gebeur ná ’n paar maande? | A family makes compost from peels. What happens after some months?', 'dit word donker, ryk grond | it becomes dark rich soil', ['dit word nuwe skoon plastiek | it becomes new clean plastic', 'dit word ’n klip | it becomes a stone', 'dit verdwyn nie | it never changes'], 'Skille vrot tot grond. | Peels rot into soil.'),
    Q(1, 'Waar sit ons ou koerante? | Where do we put old newspapers?', 'by die herwinning | with recycling', ['in die kompos | in the compost', 'in die rivier | in the river', 'op die straat voor die huis | on the street in front of the house'], 'Papier word herwin. | Paper is recycled.', 'newspaper'),
  ],
);

// ================================================================= road signs
const U3: Unit = U(
  'life-g-road-signs',
  'Padtekens | Road signs',
  'Rooi sê nee, groen sê gaan | Red says no, green says go',
  'stop-sign',
  [life(2, 3, 'Beginning Knowledge: road safety (road signs, pedestrians, cyclists, passengers, scholar patrol)')],
  [
    G('Stop en gee pad | Stop and give way', 'Die stoptekens is rooi. Jy moet stop. Die gee-pad-teken is ’n driehoek. Jy moet wag en gee pad. | The stop sign is red. You must stop. The give-way sign is a triangle. You must wait and give way.', undefined, 'Rooi beteken “wees versigtig of moenie”. | Red means “be careful or do not”.', D(SIGNS, [dp('s', 75, 100, 'Stop | Stop', 'Hou stil. Kyk. | Stand still. Look.'), dp('g', 200, 90, 'Gee pad | Give way', 'Laat ander eers verby. | Let others go first.'), dp('n', 325, 100, 'Geen toegang | No entry', 'Moenie hier ingaan nie. | Do not go in here.'), dp('t', 95, 240, 'Verkeerslig | Traffic light', 'Rooi, oranje, groen. | Red, orange, green.'), dp('z', 280, 265, 'Sebra-oorgang | Zebra crossing', 'Hier loop voetgangers oor. | Pedestrians cross here.')])),
    G('Verkeerslig | Traffic light', 'Rooi: stop. Oranje: wees gereed. Groen: gaan, maar kyk eers. Kyk altyd links en regs. | Red: stop. Orange: get ready. Green: go, but look first. Always look left and right.', 'vertical-traffic-light'),
    G('Voetgangers en fietse | Walkers and bikes', 'Loop op die sypaadjie. Steek by ’n sebra-oorgang oor. Fietsryers dra ’n helm. | Walk on the pavement. Cross at a zebra crossing. Bicycle riders wear a helmet.', 'bicycle'),
    G('Passasiers en hulp | Passengers and helpers', 'In ’n kar sit ons met ’n gordel aan. ’n Skoolwag help ons oorsteek. Doen wat die verkeersbeampte sê. | In a car we sit with a seatbelt on. A school patrol helps us cross. Do what the traffic officer says.', 'police-car-light'),
  ],
  [
    Q(1, 'Watter kleur is ’n stopteken? | What colour is a stop sign?', 'rooi | red', ['blou | blue', 'groen | green', 'geel | yellow'], 'Stop is rooi. | Stop is red.', 'stop-sign'),
    Q(1, 'Rooi lig beteken … | A red light means …', 'stop | stop', ['gaan | go', 'dans | dance', 'hardloop | run'], 'Rooi is stop. | Red is stop.', 'vertical-traffic-light'),
    Q(1, 'Groen lig beteken … | A green light means …', 'gaan, maar kyk | go, but look', ['bly staan altyd | always stand still', 'draai om | turn around', 'sing | sing'], 'Kyk eers. | Look first.'),
    Q(1, 'Waar steek ons oor? | Where do we cross?', 'by ’n sebra-oorgang | at a zebra crossing', ['by ’n bus | at a bus', 'onder ’n brug | under a bridge', 'op die middel van die pad | in the middle of the road'], 'Dit is veilig. | It is safe.'),
    Q(2, 'Wat is ’n gee-pad-teken se vorm? | What shape is a give-way sign?', 'driehoek | triangle', ['sirkel | circle', 'vierkant | square', 'reghoek | rectangle'], 'Drie kante. | Three sides.'),
    Q(2, 'Oranje lig beteken … | An orange light means …', 'wees gereed | get ready', ['hardloop | run', 'slaap in die pad | sleep in the road', 'skree | shout'], 'Wag vir groen. | Wait for green.'),
    Q(2, 'Watter teken sê “moenie ingaan nie”? | Which sign says “do not enter”?', 'geen toegang | no entry', ['stop | stop', 'verkeerslig | traffic light', 'sebra-oorgang | zebra crossing'], 'Rooi sirkel met ’n streep. | A red circle with a bar.'),
    Q(2, 'Wat dra ’n fietsryer? | What does a cyclist wear?', 'helm | helmet', ['hoed | hat', 'sak | bag', 'bril | glasses'], 'Dit beskerm jou kop. | It protects your head.'),
    Q(2, 'Waar loop ons? | Where do we walk?', 'op die sypaadjie | on the pavement', ['in die pad | in the road', 'op die gras | on the lawn', 'in die middel van die pad | in the middle of the road'], 'Dit is veilig. | It is safe.'),
    Q(3, 'Wat doen ons by ’n stopteken? | What do we do at a stop sign?', 'stop en kyk | stop and look', ['hardloop vinnig | run fast', 'sluit ons oë | close our eyes', 'skree hard | shout loud'], 'Stop eers. | Stop first.'),
    Q(3, 'In ’n kar het ons … aan. | In a car we have our … on.', 'gordel | seatbelt', ['hoed | hat', 'jas | coat', 'skoene alleen | only shoes'], 'Die gordel beskerm. | The seatbelt protects.'),
    Q(3, 'Wie help ons oorsteek by die skool? | Who helps us cross at school?', 'skoolwag | school patrol', ['bakker | baker', 'tuinier van die skool | school gardener', 'boer | farmer'], 'Die wag help. | The patrol helps.'),
    Q(3, 'Hoe moet ons met ’n verkeersbeampte maak? | What must we do about a traffic officer?', 'luister na hom | listen to him or her', ['ignoreer hom | ignore him', 'maak of hy nie daar is nie | pretend he is not there', 'hardloop weg | run away'], 'Hulle hou ons veilig. | They keep us safe.'),
    Q(3, 'Watter volgorde is reg? | Which order is right?', 'rooi, oranje, groen | red, orange, green', ['groen, rooi, oranje | green, red, orange', 'oranje, groen, rooi | orange, green, red', 'rooi, groen, oranje | red, green, orange'], 'Dit is die volgorde van bo na onder. | This is the order from top to bottom.'),
    Q(4, 'Die lig is rooi vir karre. Wat doen die voetganger? | The light is red for cars. What does a walker do?', 'wag eers en kyk | wait first and look', ['hardloop sonder kyk | run without looking', 'staan in die pad | stand in the road', 'speel in die pad | play in the road'], 'Karre mag nog ry. | Cars may still move.'),
    Q(4, 'Daar is 3 kinders op 3 fietse. Hoeveel het ’n helm nodig? | There are 3 children on 3 bicycles. How many need a helmet?', '3 | 3', ['1 | 1', '2 | 2', '0 | 0'], 'Elke fietsryer. | Every rider.', 'bicycle'),
    Q(4, 'Gee pad beteken … | Give way means …', 'laat die ander eers gaan | let the others go first', ['jy gaan eerste | you go first', 'jy moet vinniger ry en nie stop nie | you must go faster and not stop', 'jy parkeer hier | you park here'], 'Wag jou beurt. | Wait your turn.'),
    Q(5, 'Die lig is groen, maar ’n kar jaag nog oor die kruising. Wat doen jy? | The light is green but a car is still racing through. What do you do?', 'wag en kyk eers | wait and look first', ['loop sonder om te kyk | walk without looking', 'hardloop | run', 'speel in die pad | play in the road'], 'Kyk altyd. | Always look.'),
  ],
);

// ================================================================= symbols of South Africa
const U4: Unit = U(
  'life-g-sa-symbols',
  'Simbole van Suid-Afrika | South African symbols',
  'Vlag, volkslied, springbok en protea | Flag, anthem, springbok and protea',
  'flag-in-hole',
  [life(2, 4, 'Beginning Knowledge: our country (the flag, the national anthem)'), life(3, 4, 'Beginning Knowledge: symbols of South Africa')],
  [
    G('Ons vlag | Our flag', 'Ons vlag het ses kleure: rooi, wit, blou, groen, swart en geel. Die groen Y bring ons bymekaar. | Our flag has six colours: red, white, blue, green, black and yellow. The green Y brings us together.', undefined, 'Ons vlag is in 1994 aangeneem. | Our flag was first flown in 1994.', D(FLAG, [dp('r', 250, 90, 'Rooi band | Red band', 'Die boonste helfte. | The top half.'), dp('b', 250, 210, 'Blou band | Blue band', 'Die onderste helfte. | The bottom half.'), dp('g', 220, 150, 'Groen Y | Green Y', 'Dit bring mense saam. | It brings people together.'), dp('k', 55, 150, 'Swart driehoek | Black triangle', 'In die hyser. | At the hoist.')])),
    G('Ons volkslied | Our anthem', 'Ons volkslied is ’n lied vir ons land. Ons staan stil en luister. Dit het woorde in vyf tale. | Our national anthem is a song for our country. We stand still and listen. It has words in five languages.', 'musical-note'),
    G('Ons nasionale dier en voël | Our national animal and bird', 'Die springbok is ons nasionale dier. Die bloukraanvoël is ons nasionale voël. | The springbok is our national animal. The blue crane is our national bird.', 'deer'),
    G('Ons blom en boom | Our flower and tree', 'Die koningprotea is ons nasionale blom. Die regte geelhout is ons nasionale boom. | The king protea is our national flower. The real yellowwood is our national tree.', 'hibiscus'),
  ],
  [
    Q(1, 'Hoeveel kleure het ons vlag? | How many colours has our flag?', '6 | 6', ['3 | 3', '4 | 4', '8 | 8'], 'Ses kleure. | Six colours.'),
    Q(1, 'Wat is ons nasionale dier? | What is our national animal?', 'springbok | springbok', ['groot kameelperd | big giraffe', 'olifant | elephant', 'luiperd | leopard'], 'Die springbok is ons dier. | The springbok is our animal.'),
    Q(1, 'Wat doen ons as ons volkslied gespeel word? | What do we do when the anthem plays?', 'staan stil en luister | stand still and listen', ['praat hard | talk loudly', 'sing hard en dans rond | sing loudly and dance around', 'sit en eet | sit and eat'], 'Ons wys respek. | We show respect.'),
    Q(1, 'Watter kleur is die boonste band? | What colour is the top band of our flag?', 'rooi | red', ['blou | blue', 'groen | green', 'swart | black'], 'Rooi is bo. | Red is at the top.'),
    Q(2, 'Wat is ons nasionale voël? | What is our national bird?', 'bloukraanvoël | blue crane', ['arend | eagle', 'groot wit pelikaan | big white pelican', 'pikkewyn | penguin'], 'Die bloukraanvoël is ons voël. | The blue crane is our bird.'),
    Q(2, 'Wat is ons nasionale blom? | What is our national flower?', 'koningprotea | king protea', ['groot rooi roos | big red rose', 'madeliefie | daisy', 'sonneblom | sunflower'], 'Die protea is ons blom. | The protea is our flower.'),
    Q(2, 'In hoeveel tale is die volkslied? | In how many languages is the anthem?', '5 | 5', ['2 | 2', '3 | 3', '11 | 11'], 'Vyf tale. | Five languages.'),
    Q(2, 'Wat is ons nasionale boom? | What is our national tree?', 'regte geelhout | real yellowwood', ['eikeboom | oak tree', 'dennebôom | pine tree', 'groot kokosneutboom | big coconut tree'], 'Die geelhout is ons boom. | The yellowwood is our tree.'),
    Q(2, 'Watter vorm is op ons vlag? | Which letter shape is on our flag?', 'Y | Y', ['X | X', 'T | T', 'O | O'], 'Die Y lê op sy sy. | The Y lies on its side.'),
    Q(3, 'Watter kleur is die onderste band? | What colour is the bottom band?', 'blou | blue', ['rooi | red', 'geel | yellow', 'wit | white'], 'Blou is onder. | Blue is at the bottom.'),
    Q(3, 'Waar sien ons die vlag waai? | Where do we see the flag flying?', 'by skole en geboue | at schools and buildings', ['onder die bed | under the bed', 'in ’n kas in die huis | in a cupboard in the house', 'in die ysbak | in the ice box'], 'Die vlag hang op hoë pale. | It hangs on tall poles.'),
    Q(3, 'Wat beteken die groen Y? | What does the green Y stand for in a simple way?', 'mense wat bymekaar kom | people coming together', ['net plante | only plants', 'net bome | only trees', 'net gras en blare in ’n tuin | only grass and leaves in a garden'], 'Die arms van die Y kom bymekaar. | The arms of the Y meet.'),
    Q(3, 'Wat is ’n springbok? | What is a springbok?', '’n soort bokkie | a kind of antelope', ['’n soort vis | a kind of fish', '’n soort slang | a kind of snake', '’n soort groot seevis met vlerke | a kind of big sea fish with wings'], 'Die springbok is ’n bokkie. | The springbok is an antelope.'),
    Q(4, 'Ons vlag het 3 kleure van rooi, wit en blou. Hoeveel kleure nog? | Our flag has red, white and blue. How many colours more?', '3 | 3', ['2 | 2', '6 | 6', '9 | 9'], '6 − 3 = 3.'),
    Q(4, 'Wanneer is die vlag vir die eerste keer gehys? | When was the flag first raised?', 'in 1994 | in 1994', ['in 1800 | in 1800', 'in 1500 | in 1500', 'in 1970 | in 1970'], 'Dit is nuut in 1994. | It is new in 1994.'),
    Q(4, 'Watter een is ’n plant-simbool? | Which one is a plant symbol?', 'koningprotea | king protea', ['springbok in die veld | springbok in the field', 'bloukraanvoël | blue crane', 'galjoen | galjoen'], 'Dit is ’n blom. | It is a flower.'),
    Q(5, 'Die galjoen is ons nasionale … | The galjoen is our national …', 'vis | fish', ['voël | bird', 'dier | animal', 'blom | flower'], 'Die galjoen is ’n vis in die see. | The galjoen is a sea fish.'),
    Q(1, 'Watter lied sing ons vir ons land? | Which song do we sing for our country?', 'die volkslied | the national anthem', ['’n slaaplied vir babas | a lullaby for babies', '’n verjaarsdagliedjie | a birthday song', '’n gospellied | a gospel song'], 'Die volkslied is vir ons land. | The anthem is for our country.'),
  ],
);
void ell;

// ================================================================= letters, messages
const U5: Unit = U(
  'life-g-letters-messages',
  'Briewe en boodskappe | Letters and messages',
  'Skryf, pos, lees en luister | Write, post, read and listen',
  'envelope',
  [life(2, 4, 'Beginning Knowledge: ways we communicate (write letters and cards and post them, read instructions, listen, sign language)')],
  [
    G('’n Brief skryf | Writing a letter', '’n Brief begin met ’n groet: Liewe Ouma. Dan kom die boodskap. Dan sê ons totsiens en skryf ons naam. | A letter starts with a greeting: Dear Gran. Then comes the message. Then we say goodbye and write our name.', 'envelope'),
    G('Pos dit | Post it', 'Skryf die adres op die koevert. Plak ’n seël. Gooi dit in die posbus. ’n Posbode bring dit na die adres. | Write the address on the envelope. Stick on a stamp. Drop it in the postbox. A postman takes it to the address.', 'postbox'),
    G('Lees en luister | Read and listen', 'Ons lees instruksies, soos op ’n pakkie. Ons lees advertensies. Ons luister na die radio en na stories. | We read instructions, like on a packet. We read adverts. We listen to the radio and to stories.', 'radio'),
    G('Sonder woorde | Without words', 'Dowe mense gebruik gebaretaal met hul hande. Ons kan ook met ’n gesig en gebare iets sê. | Deaf people use sign language with their hands. We can also say something with our face and gestures.', 'ear-with-hearing-aid'),
  ],
  [
    Q(1, 'Waarmee begin ’n brief? | How does a letter begin?', 'met ’n groet | with a greeting', ['met die adres van die huis | with the address of the house', 'met ’n seël | with a stamp', 'met ’n pos | with the post'], 'Eers groet ons. | First we greet.'),
    Q(1, 'Wat plak ons op ’n koevert? | What do we stick on an envelope?', '’n seël | a stamp', ['’n lekker | a sweet', '’n blaar | a leaf', '’n sticker van ’n dier | an animal sticker'], 'Die seël betaal vir die pos. | The stamp pays for the post.', 'envelope'),
    Q(1, 'Waar gooi ons ’n brief in? | Where do we put a letter?', 'die posbus | the postbox', ['die asblik | the dustbin', 'die toilet | the toilet', 'die yskas | the fridge'], 'Die posbus is vir briewe. | The postbox is for letters.', 'postbox'),
    Q(1, 'Wie bring die pos? | Who brings the post?', '’n posbode | a postman', ['’n bakker | a baker', '’n brandweerman | a firefighter', '’n bouer | a builder'], 'Die posbode lewer briewe. | The postman delivers letters.'),
    Q(2, 'Wat skryf ons op ’n koevert? | What do we write on an envelope?', 'die adres | the address', ['die weer | the weather', 'ons gunstelingkos | our favourite food', 'die resep | the recipe'], 'Die pos moet weet waarheen. | The post must know where.'),
    Q(2, 'Waarvoor gebruik ons ’n kaartjie? | What do we use a card for?', 'om iets te sê | to say something nice', ['om te eet | to eat', 'om dit te eet saam met brood | to eat with bread', 'om te swem | to swim'], 'Ons stuur dit vir ’n verjaarsdag. | We send it for a birthday.', 'birthday-cake'),
    Q(2, 'Waarna luister ons? | What do we listen to?', 'die radio | the radio', ['die muur | the wall', 'die tafel | the table', 'die klip | the stone'], 'Die radio praat. | The radio talks.', 'radio'),
    Q(2, 'Wat lees ons op ’n pakkie? | What do we read on a packet?', 'die instruksies | the instructions', ['die liedjies | the songs', 'die storie van die dag | the story of the day', 'die weer | the weather'], 'Dit wys hoe om dit te gebruik. | It shows how to use it.'),
    Q(2, 'Waarmee praat dowe mense? | What do deaf people use to talk?', 'gebaretaal | sign language', ['groot trommels en fluite | big drums and whistles', 'fluite | whistles', 'sirenes | sirens'], 'Hulle gebruik hul hande. | They use their hands.'),
    Q(3, 'Wat kom aan die einde van ’n brief? | What comes at the end of a letter?', 'totsiens en ons naam | goodbye and our name', ['die adres en die seël alleen | the address and stamp only', 'die seël alleen | the stamp only', 'die weer alleen | the weather only'], 'Ons sluit af. | We finish.'),
    Q(3, 'Wat wys ’n advertensie? | What does an advert show?', 'iets om te koop | something to buy', ['iets om te slaap | something to sleep in', 'iets om te sing | something to sing', 'iets om te spel | something to spell'], 'Dit wil jou laat koop. | It wants you to buy.'),
    Q(3, 'Wat is ’n gebaar? | What is a gesture?', 'ons wys met ons hande | we show with our hands', ['’n seer maag | a sore stomach', '’n soort brood | a kind of bread', '’n boek met baie prente | a book with many pictures'], 'Gebare praat sonder woorde. | Gestures speak without words.'),
    Q(3, 'Wat doen ’n glimlag? | What does a smile say?', 'hallo of vriendelik | hello or friendly', ['ek is kwaad | I am angry', 'ek is siek | I am sick', 'ek is baie moeg en wil slaap | I am very tired and want to sleep'], 'Gesigte praat ook. | Faces talk too.'),
    Q(3, 'Hoe vind die pos jou huis? | How does the post find your home?', 'deur die adres | by the address', ['deur die weer | by the weather', 'deur ’n towerspreuk | by magic', 'deur die kleur | by the colour'], 'Die adres wys waar. | The address shows where.'),
    Q(4, 'Jy skryf aan Ouma. Wat is die eerste reël? | You write to Gran. What is the first line?', 'Liewe Ouma | Dear Gran', ['Totsiens Ouma | Goodbye Gran', 'Ouma se huis | Gran’s house', 'Ouma-koek | Gran’s cake'], 'Die groet kom eerste. | The greeting comes first.'),
    Q(4, 'Ons stuur 3 kaartjies en 2 briewe. Hoeveel seëls? | We send 3 cards and 2 letters. How many stamps?', '5 | 5', ['3 | 3', '2 | 2', '6 | 6'], '3 + 2 = 5.'),
    Q(4, 'Hoe kry jy ’n boodskap van ver? | How can you get a message from far away?', 'met ’n brief | with a letter', ['met ’n skoen | with a shoe', 'met ’n baie groot tafel | with a very big table', 'met ’n klip | with a stone'], 'Briewe dra boodskappe. | Letters carry messages.'),
    Q(5, 'Hoe stuur ek ’n boodskap aan iemand wat nie kan hoor nie? | How do I send a message to someone who cannot hear?', 'gebaretaal of ’n briefie | sign language or a note', ['hard skree | shouting loudly', 'sing | singing', 'baie hard in die oor skree | shouting very loudly in the ear'], 'Skryf of gebare wys. | Write or use signs.'),
    Q(1, 'Waar skryf ons Liewe Ouma? | Where do we write “Dear Gran”?', 'bo-aan die brief | at the top of the letter', ['onder die brief | at the bottom of the letter', 'op die agterkant van die seël | on the back of the stamp', 'op die posbus | on the postbox'], 'Die groet kom eerste. | The greeting comes first.'),
  ],
);

// ================================================================= then and now
const U6: Unit = U(
  'life-g-then-and-now',
  'Vroeër en nou | Then and now',
  'Gereedskap, speelgoed en eetgerei van lank gelede | Tools, toys and utensils of long ago',
  'old-key',
  [life(3, 3, 'Beginning Knowledge: ways of life in the past (objects, toys, utensils, change and continuity)')],
  [
    G('Ou en nuwe dinge | Old and new things', 'Lank gelede het mense kerse gebruik vir lig. Nou gebruik ons gloeilampe. Albei gee lig. | Long ago people used candles for light. Now we use light bulbs. Both give light.', 'candle'),
    G('Gereedskap en eetgerei | Tools and utensils', 'Voorheen is klere met ’n wasbord gewas. Nou gebruik ons ’n wasmasjien. Mense het uit kalbasse en houtlepels geëet. | Long ago clothes were washed on a washboard. Now we use a washing machine. People ate from gourds and with wooden spoons.', 'broom'),
    G('Speelgoed | Toys', 'Kinders het met klei-diertjies en toue gespeel. Nou speel ons ook met selfone en rekenaars. | Children played with clay animals and ropes. Now we also play with cell phones and computers.', 'teddy-bear'),
    G('Wat het verander? | What has changed?', 'Baie dinge het verander. Sommige dinge bly dieselfde: ons eet, slaap en speel nog. Vra ouma en oupa. | Many things have changed. Some things stay the same: we still eat, sleep and play. Ask Gran and Grandpa.', 'older-person'),
  ],
  [
    Q(1, 'Wat het mense lank gelede vir lig gebruik? | What did people use for light long ago?', 'kerse | candles', ['gloeilampe | light bulbs', 'selfone | cell phones', 'sonbrille | sunglasses'], 'Kerse gee lig. | Candles give light.', 'candle'),
    Q(1, 'Wat gebruik ons nou vir lig? | What do we use for light now?', 'gloeilampe | light bulbs', ['kerse alleen | candles only', 'vure alleen | fires only', 'klippe | stones'], 'Elektrisiteit maak lig. | Electricity makes light.', 'light-bulb'),
    Q(1, 'Hoe is klere lank gelede gewas? | How were clothes washed long ago?', 'op ’n wasbord | on a washboard', ['in ’n wasmasjien | in a washing machine', 'in ’n vrieskas | in a freezer', 'met ’n selfoon | with a cell phone'], 'Hand-was was swaar werk. | Hand washing was hard work.'),
    Q(1, 'Waaruit het mense geëet? | What did people eat from long ago?', 'kalbasse | gourds', ['plastiese pakke alleen | only plastic packets', 'rekenaars | computers', 'selfone | cell phones'], 'Hulle het natuurlike goed gebruik. | They used natural things.'),
    Q(2, 'Wat het kinders lank gelede mee gespeel? | What did children play with long ago?', 'klei-diertjies | clay animals', ['selfone | cell phones', 'rekenaars | computers', 'tablet-rekenaars | tablet computers'], 'Hulle het self speelgoed gemaak. | They made their own toys.'),
    Q(2, 'Wat is ’n wasmasjien? | What is a washing machine?', 'nuut | newer', ['ouer as ’n wasbord | older than a washboard', 'ouer as ’n kers | older than a candle', 'gemaak van klei | made of clay'], 'Dis ’n nuwe uitvinding. | It is a newer invention.'),
    Q(2, 'Wie kan ons oor die verlede vra? | Who can we ask about the past?', 'ouma en oupa | gran and grandpa', ['die muur | the wall', 'die televisie in die sitkamer | the television in the lounge', 'die klip | the stone'], 'Hulle onthou. | They remember.'),
    Q(2, 'Wat help ons sien hoe mense gelyk het? | What shows how people looked long ago?', 'ou foto’s | old photos', ['nuwe speelgoed | new toys', 'die weer | the weather', 'snoepgoed | sweets'], 'Foto’s wys die verlede. | Photos show the past.', 'framed-picture'),
    Q(2, 'Watter een is nuut? | Which one is new?', 'selfoon | cell phone', ['kers | candle', 'wasbord | washboard', 'houtlepel | wooden spoon'], 'Selfone is nuut. | Cell phones are new.', 'mobile-phone'),
    Q(3, 'Wat is dieselfde as lank gelede? | What is the same as long ago?', 'ons slaap en eet nog | we still sleep and eat', ['ons het selfone | we have cell phones', 'ons ry in die lug | we fly everywhere', 'ons het baie nuwe masjiene en selfone | we have many new machines and phones'], 'Mense het altyd kos en slaap nodig. | People always need food and sleep.'),
    Q(3, 'Wat het verander? | What has changed?', 'hoe ons lig maak | how we make light', ['dat ons eet | that we eat', 'dat ons slaap | that we sleep', 'dat ons almal ’n huis nodig het | that we all need a home'], 'Kerse is nou lampe. | Candles became bulbs.'),
    Q(3, 'Waarom het mense houtlepels gebruik? | Why did people use wooden spoons?', 'hulle het dit gemaak | they made them', ['hulle het dit gekoop by die winkel | they bought them at the shop', 'hulle het dit in ’n fabriek gekry | they got them from a factory', 'hulle het geen lepels gehad nie | they had no spoons'], 'Hout is maklik om te kry. | Wood is easy to find.'),
    Q(3, 'Ou en nuwe dinge doen … | Old and new things can do …', 'dieselfde werk | the same job', ['nooit dieselfde werk | never the same job', 'net sing | only singing', 'net sit | only sitting'], 'Kers en lamp gee albei lig. | Candle and bulb both give light.'),
    Q(3, 'Voor selfone het mense … gebruik. | Before cell phones people used …', 'briewe | letters', ['rekenaars | computers', 'robotte | robots', 'vliegtuie vir boodskappe | planes for messages'], 'Briewe is ouer. | Letters are older.'),
    Q(4, 'Ons het 2 ou voorwerpe en 3 nuwe. Hoeveel altesaam? | We have 2 old objects and 3 new ones. How many altogether?', '5 | 5', ['1 | 1', '6 | 6', '23 | 23'], '2 + 3 = 5.'),
    Q(4, 'Ouma was met ’n wasbord. Mama gebruik ’n wasmasjien. Wat verander? | Gran uses a washboard. Mum uses a washing machine. What changed?', 'die manier van was | the way of washing', ['dat ons skoon klere wil hê | that we want clean clothes', 'dat ons klere dra | that we wear clothes', 'dat ons water gebruik | that we use water'], 'Die doel bly dieselfde. | The goal stays the same.'),
    Q(4, 'Hoekom is dit moeilik om oor lank gelede te leer? | Why is it hard to learn about long ago?', 'ons was nie daar nie | we were not there', ['dit het nooit gebeur nie | it never happened', 'almal lieg | everyone lies', 'daar was geen mense nie | there were no people'], 'Ons vra en kyk na ou goed. | We ask and look at old things.'),
    Q(5, 'Watter een het nie verander nie? | Which one stayed the same?', 'ons eet nog brood | we still eat bread', ['ons gebruik selfone | we use cell phones', 'ons ry in trems | we ride trams', 'ons gebruik robotte | we use robots'], 'Brood is nog in gebruik. | Bread is still used.'),
    Q(1, 'Wat is ’n kers? | What is a candle?', 'iets wat brand en lig gee | something that burns and gives light', ['iets wat sing | something that sings', 'iets wat swem | something that swims', 'iets wat in die lug vlieg en groot is | something that flies in the air and is big'], 'Die vlam gee lig. | The flame gives light.', 'candle'),
  ],
);

// ================================================================= caring for public places
const U7: Unit = U(
  'life-g-caring-for-places',
  'Ons sorg vir plekke | We care for places',
  'Parke, toilette en openbare fone | Parks, toilets and public phones',
  'chair',
  [life(1, 3, 'Beginning Knowledge: my community (respect for facilities, keep places clean, use dustbins, avoid littering)')],
  [
    G('Plekke vir almal | Places for everyone', 'Parke, biblioteke, toilette, busse en openbare fone is vir almal. Ons gebruik hulle sorgvuldig. | Parks, libraries, toilets, buses and public phones are for everyone. We use them with care.', 'chair'),
    G('Hou plekke skoon | Keep places clean', 'Gooi rommel in die asblik. Spoel die toilet. Was jou hande. Los die park skoon. | Put litter in the bin. Flush the toilet. Wash your hands. Leave the park clean.', 'litter-in-bin-sign'),
    G('Moenie breek nie | Do not break things', 'Ons skryf nie op mure nie. Ons breek nie banke of krane nie. Ons vertel ’n grootmens as iets stukkend is. | We do not write on walls. We do not break benches or taps. We tell a grown-up if something is broken.', 'warning'),
    G('Wag jou beurt | Wait your turn', 'In die bus staan ons in ’n ry. Ons gee ’n sitplek aan ’n oumens. Ons deel die park. | On the bus we stand in a line. We give a seat to an older person. We share the park.', 'bus-stop'),
  ],
  [
    Q(1, 'Waar gooi ons rommel? | Where do we put litter?', 'in die asblik | in the bin', ['op die grond | on the ground', 'in die bank | on the bench', 'in die toilet | in the toilet'], 'Die asblik is vir rommel. | The bin is for litter.', 'litter-in-bin-sign'),
    Q(1, 'Wat doen ons ná die toilet? | What do we do after the toilet?', 'was ons hande | wash our hands', ['hardloop | run', 'speel in die modder | play in the mud', 'slaap | sleep'], 'Hande dra kieme. | Hands carry germs.', 'soap'),
    Q(1, 'Vir wie is ’n park? | Who is a park for?', 'vir almal | for everyone', ['net vir een kind | for one child only', 'net vir diere | for animals only', 'niemand | nobody'], 'Almal gebruik die park. | Everyone uses the park.'),
    Q(1, 'Waarmee gaan ons versigtig om? | What do we use with care?', 'banke en krane | benches and taps', ['net speelgoed | only toys', 'net skoene | only shoes', 'net ons eie speelgoed | only our own toys'], 'Ons breek dit nie. | We do not break them.'),
    Q(2, 'Ons spoel die toilet … | We flush the toilet …', 'ná gebruik | after use', ['nooit | never', 'in die nag alleen | at night only', 'voor ons gebruik | before using it'], 'Dit hou dit skoon. | It keeps it clean.'),
    Q(2, 'Wat doen ons as ’n kraan stukkend is? | What do we do if a tap is broken?', 'vertel ’n grootmens | tell a grown-up', ['skop dit | kick it', 'los dit stukkend | leave it broken', 'breek dit totaal stukkend | break it completely'], 'Iemand moet dit herstel. | Someone must fix it.', 'potable-water'),
    Q(2, 'Mag ons op mure skryf? | May we write on walls?', 'nee | no', ['ja | yes', 'altyd | always', 'net met potlood | only with a pencil'], 'Dit maak plekke lelik. | It spoils places.'),
    Q(2, 'Wat doen ons in ’n bus? | What do we do in a bus?', 'ry sit of staan veilig | sit or stand safely', ['klim op die stoele | climb on seats', 'skree hard | shout loudly', 'swaai aan die stang en skree hard | swing on the rail and shout loudly'], 'Ons is veilig. | We are safe.', 'bus'),
    Q(2, 'Wie kry ’n sitplek in die bus? | Who should get a seat in a bus?', 'ou mense | older people', ['net kinders | only children', 'net die vinnigste | only the fastest', 'niemand | nobody'], 'Ons help ouer mense. | We help older people.'),
    Q(3, 'Waarom gooi ons nie rommel in die park nie? | Why do we not litter in the park?', 'sodat dit skoon bly | so it stays clean', ['omdat rommel pret is | because litter is fun', 'omdat die park groot is | because the park is big', 'omdat dit lig is | because it is light'], 'Almal wil ’n skoon park hê. | Everyone wants a clean park.'),
    Q(3, 'Waarvoor is ’n openbare foon? | What is a public phone for?', 'om te bel | to make calls', ['om te eet | to eat', 'om die mure te verf | to paint the walls', 'om op te sit | to sit on'], 'Dit is vir bel. | It is for calling.', 'telephone'),
    Q(3, 'Wat is ’n goeie ding om te doen in ’n biblioteek? | What is good to do in a library?', 'sag praat | speak softly', ['hard skree | shout loudly', 'boeke skeur | tear books', 'rondhardloop | run about'], 'Ander lees ook. | Others are reading.', 'books'),
    Q(3, 'Wat gebeur met ’n vuil park? | What happens to a dirty park?', 'mense wil nie daar speel nie | people do not want to play there', ['almal wil daar speel | everyone wants to play there', 'dit raak vanself weer heeltemal skoon | it becomes very clean again all by itself', 'dit sing | it sings'], 'Rommel jaag mense weg. | Litter chases people away.'),
    Q(3, 'Hoe wys ons respek vir ’n openbare plek? | How do we show respect for a public place?', 'ons los dit skoon | we leave it clean', ['ons los ons rommel | we leave our litter', 'ons breek dit | we break it', 'ons verf op die mure | we paint the walls'], 'Skoon is respek. | Clean is respect.'),
    Q(4, 'Daar is 5 kinders by die kraan. 2 gaan weg. Hoeveel bly? | There are 5 children at the tap. 2 leave. How many stay?', '3 | 3', ['2 | 2', '4 | 4', '7 | 7'], '5 − 2 = 3.'),
    Q(4, 'Jy sien iemand rommel gooi. Wat is goed om te doen? | You see someone litter. What is good to do?', 'dit self in die bin sit | put it in the bin yourself', ['dieselfde doen | do the same', 'lag | laugh', 'sê niks en loop net weg van daar | say nothing and just walk away from there'], 'Ons help die plek. | We help the place.'),
    Q(4, 'Wie het die park nodig? | Who needs the park?', 'almal in die gemeenskap | everyone in the community', ['net die polisie | only the police', 'net ’n bakker | only a baker', 'net die mense wat naby woon | only people who live nearby'], 'Dit is vir almal. | It is for everyone.'),
    Q(5, 'Een kind los ’n paar blikkies. Die volgende dag is dit 10 blikkies. Wat leer ons? | One child leaves a few tins. The next day there are 10. What do we learn?', 'rommel groei as ons dit los | litter grows if we leave it', ['rommel verdwyn self | litter vanishes by itself', 'blikkies maak die plek baie mooier | tins make the place much prettier', 'rommel is goed | litter is good'], 'Rommel trek meer rommel. | Litter attracts more litter.'),
    Q(1, 'Waar sit ons in die park? | Where do we sit in the park?', 'op ’n bank | on a bench', ['in die boom se takke | in the tree branches', 'op die tafel in die winkel | on the table in a shop', 'op die dak | on the roof'], 'Banke is om op te sit. | Benches are for sitting.', 'chair'),
  ],
);

// ================================================================= picture maps and routes
const U8: Unit = U(
  'life-g-picture-routes',
  'Prentkaarte en roetes | Picture maps and routes',
  'Waar is dit? Hoe kom ek daar? | Where is it? How do I get there?',
  'world-map',
  [life(1, 4, 'Beginning Knowledge: picture maps (find places, routes, events on a map)')],
  [
    G('Wat is ’n prentkaart? | What is a picture map?', '’n Prentkaart is ’n prent wat wys waar dinge is. Dit kyk van bo af. | A picture map is a drawing that shows where things are. It looks from above.', undefined, 'Elke kaart het ’n storie. | Every map tells a story.', D(PICMAP, [dp('sc', 325, 65, 'Skool | School', 'Bo regs. | Top right.'), dp('ho', 70, 240, 'Huis | House', 'Onder links. | Bottom left.'), dp('br', 200, 150, 'Brug | Bridge', 'Oor die rivier. | Over the river.'), dp('ri', 80, 150, 'Rivier | River', 'Water loop daar. | Water flows there.')])),
    G('Woorde vir die pad | Words for the route', 'Langs, bo, onder, op, af, oor, links, regs. “Loop oor die brug. Draai links.” | Next to, over, under, up, down, across, left, right. “Walk over the bridge. Turn left.”', 'right-arrow'),
    G('Vind jou pad | Find your way', 'Begin by die huis. Loop op na die brug. Gaan oor die brug. Die skool is bo regs. | Start at the house. Walk up to the bridge. Go over the bridge. The school is top right.', 'footprints'),
    G('Storie op ’n kaart | A story on a map', 'Ons kan ’n storie op ’n kaart wys. Eerste is dit hier. Dan gaan die kind daar. Laaste kom hy by die skool. | We can show a story on a map. First it is here. Then the child goes there. Last she gets to school.', 'books'),
  ],
  [
    Q(1, 'Waar is die skool op die kaart? | Where is the school on the map?', 'bo regs | top right', ['onder links | bottom left', 'in die rivier | in the river', 'onder die brug | under the bridge'], 'Die skool is bo regs. | The school is top right.'),
    Q(1, 'Wat is onder links? | What is bottom left?', 'die huis | the house', ['die skool | the school', 'die brug | the bridge', 'die boom | the tree'], 'Die huis is onder links. | The house is bottom left.'),
    Q(1, 'Wat gaan oor die rivier? | What goes over the river?', 'die brug | the bridge', ['die huis | the house', 'die skool | the school', 'die boom | the tree'], 'Brue gaan oor water. | Bridges go over water.'),
    Q(1, 'Van watter kant kyk ’n prentkaart? | From where does a picture map look?', 'van bo af | from above', ['van onder af | from below', 'van binne ’n huis | from inside a house', 'van agter ’n boom | from behind a tree'], 'Kaarte wys van bo. | Maps show from above.'),
    Q(2, 'Waar begin ons ons roete? | Where does our route start?', 'by die huis | at the house', ['by die skool | at the school', 'by die rivier | at the river', 'by die boom | at the tree'], 'Die huis is die begin. | The house is the start.'),
    Q(2, 'Oor wat loop ons na die skool? | What do we cross to get to school?', 'die brug | the bridge', ['die huis | the house', 'die boom | the tree', 'die klein huis in die hoek | the little house in the corner'], 'Oor die brug. | Over the bridge.'),
    Q(2, 'Wat is die rivier se kleur op die kaart? | What colour is the river?', 'blou | blue', ['rooi | red', 'swart | black', 'wit | white'], 'Water is blou. | Water is blue.'),
    Q(2, 'Die boom is … die huis. | The tree is … the house.', 'langs | next to', ['bo-oor | above', 'onder | under', 'bo-op die dak | on top of the roof'], 'Hulle staan langsmekaar. | They stand next to each other.', 'deciduous-tree'),
    Q(2, 'Wat is die woord vir “links” se teenoorgestelde? | What is the opposite of left?', 'regs | right', ['bo | up', 'af | down', 'agteruit | backwards'], 'Links en regs is teenoorgesteld. | Left and right are opposite.'),
    Q(3, 'Ons gaan van die huis na die skool. Wat is die eerste stap? | We go from the house to the school. What is the first step?', 'loop op na die brug | walk up to the bridge', ['loop na die rivier se einde alleen | walk to the end of the river only', 'swem deur die rivier | swim through the river', 'bly by die huis | stay at home'], 'Eers die brug. | The bridge first.'),
    Q(3, 'Wat kom ná die brug? | What comes after the bridge?', 'die skool | the school', ['die huis | the house', 'die rivier weer | the river again', 'niks | nothing'], 'Oor die brug is die skool. | Over the bridge is the school.'),
    Q(3, '“Onder die brug” beteken … | “Under the bridge” means …', 'water loop daar | water flows there', ['kinders loop daar | children walk there', 'karre ry daar | cars drive there', 'voëls slaap daar | birds sleep there'], 'Die rivier is onder die brug. | The river is under the bridge.'),
    Q(3, 'Wat help jou om jou pad te vind? | What helps you find your way?', '’n prentkaart | a picture map', ['’n skaal | a scale', '’n groot lang liniaal | a big long ruler', '’n horlosie | a clock'], 'Kaarte wys plekke. | Maps show places.', 'world-map'),
    Q(3, 'Draai regs. Waar wys jou regterhand? | Turn right. Where does your right hand point?', 'na regs | to the right', ['na links | to the left', 'reguit vorentoe | straight ahead', 'na onder | down'], 'Regs is regs. | Right is right.'),
    Q(4, 'Die huis → die brug → die skool. Hoeveel plekke is dit? | The house, bridge and school. How many places?', '3 | 3', ['2 | 2', '4 | 4', '1 | 1'], 'Een, twee, drie. | One, two, three.'),
    Q(4, 'Die kind loop in die verkeerde rigting. Wat sal gebeur? | The child walks the wrong way. What will happen?', 'sy kom nie by die skool uit nie | she will not reach school', ['sy kom vinniger by die skool | she reaches school faster', 'die skool loop agter haar aan huis toe | the school follows her home', 'niks nie | nothing'], 'Die verkeerde pad lei ver weg. | The wrong way leads away.'),
    Q(4, 'Watter een wys plekke van bo af? | Which one shows places from above?', 'prentkaart | picture map', ['foto van jou gesig | photo of your face', 'liedjie | song', 'storie sonder prente | story without pictures'], 'Die kaart wys van bo. | The map shows from above.'),
    Q(5, 'Die huis is onder links. Die skool is bo regs. Watter rigting moet ons loop? | The house is bottom left. The school is top right. Which way do we walk?', 'op en na regs | up and to the right', ['af en na links | down and to the left', 'net af | down only', 'net links | left only'], 'Bo regs is op en regs. | Top right is up and right.'),
    Q(1, 'Wat is ’n kaart? | What is a map?', '’n prent van ’n plek | a picture of a place', ['’n soort groot stuk kos met groente | a kind of big dish with vegetables', '’n soort liedjie | a kind of song', '’n soort skoen | a kind of shoe'], 'Kaarte wys plekke. | Maps show places.'),
  ],
);
void poly;
void line;

export const UNITS_LIFE52: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8];
