// Deep course "earth": coverage units for the CAPS Natural Sciences and Technology (Gr 4-6), written after the CAPS audit (docs/coverage/natural-sciences.md).
import { B, type Ask, type Page, type Unit } from './kit';

type P = [string, string];
type H = 1 | 2 | 3 | 4 | 5;
const q = (hard: H, qq: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: B(qq[0], qq[1]),
  a: B(a[0], a[1]),
  wrong: [B(w[0][0], w[0][1]), B(w[1][0], w[1][1]), B(w[2][0], w[2][1])],
  why: B(why[0], why[1]),
  hard,
  ...(pic ? { pic } : {}),
});
const pg = (title: P, text: P, o: { pic?: string; diagram?: Page['diagram']; fun?: P } = {}): Page => ({
  title: B(title[0], title[1]),
  text: B(text[0], text[1]),
  ...(o.pic ? { pic: o.pic } : {}),
  ...(o.diagram ? { diagram: o.diagram } : {}),
  ...(o.fun ? { fun: B(o.fun[0], o.fun[1]) } : {}),
});
const part = (id: string, x: number, y: number, n: P, i: P) => ({ id, x, y, name: B(n[0], n[1]), info: B(i[0], i[1]) });
const S = 'stroke="#333" stroke-width="2"';
const NST = 'Natural Sciences and Technology';
const arrow = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
  const bx = x2 - ux * 16, by = y2 - uy * 16;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="6"/><polygon points="${x2},${y2} ${bx - uy * 11},${by + ux * 11} ${bx + uy * 11},${by - ux * 11}" fill="${c}" ${S} stroke-linejoin="round"/>`;
};

// ---------- 1: the water cycle as changes of state (Gr 4 T2) ----------
const cycleSvg =
  `<rect x="0" y="236" width="150" height="64" fill="#81d4fa"/><path d="M0 236 Q20 228 40 236 T80 236 T120 236 T150 236" fill="none" stroke="#0277bd" stroke-width="3"/>` +
  `<path d="M240 250 L310 110 L392 250 Z" fill="#a1887f" ${S} stroke-linejoin="round"/><path d="M290 146 L310 110 L332 150 L318 142 L308 154 L298 142Z" fill="#fff" ${S} stroke-linejoin="round"/><rect x="150" y="248" width="250" height="52" fill="#8bc34a"/>` +
  `<path d="M312 150 C300 190 330 210 270 244 C240 258 190 244 150 250" fill="none" stroke="#29b6f6" stroke-width="6" stroke-linecap="round"/>` +
  `<circle cx="40" cy="42" r="22" fill="#ffee58" ${S}/>` + [[0, -34], [24, -24], [34, 0], [24, 24], [0, 34]].map(([dx, dy]) => `<line x1="${40 + dx * 0.75}" y1="${42 + dy * 0.75}" x2="${40 + dx * 1.15}" y2="${42 + dy * 1.15}" stroke="#f9a825" stroke-width="4" stroke-linecap="round"/>`).join('') +
  arrow(86, 220, 86, 124, '#ef5350') +
  `<g fill="#eceff1" ${S}><circle cx="150" cy="70" r="24"/><circle cx="184" cy="58" r="30"/><circle cx="220" cy="72" r="24"/><rect x="150" y="70" width="70" height="26" stroke="none"/></g>` +
  [[168, 112], [190, 124], [212, 112], [180, 146], [202, 158]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 14}" stroke="#0288d1" stroke-width="4" stroke-linecap="round"/>`).join('');

const U1: Unit = {
  id: 'earth-water-states',
  title: B('Die watersiklus as verandering van toestand', 'The water cycle as changes of state'),
  blurb: B('Verdamp, kondenseer, vries en smelt: hoe water in die lug en op die grond rondbeweeg.', 'Evaporating, condensing, freezing and melting: how water moves through the air and over the land.'),
  pic: 'water-wave',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: NST, topic: 'Matter and Materials: Materials around us (the water cycle)' }, { grade: 4, term: 2, subject: NST, topic: 'Matter and Materials: Materials around us (solids, liquids, gases, change of state)' }],
  pages: [
    pg(
      ['Water in drie toestande', 'Water in three states'],
      [
        'Water is die enigste gewone stof wat ons almal in drie toestande sien. Ys en sneeu is water as ’n vaste stof. Reën, riviere en die see is water as ’n vloeistof. Waterdamp is water as ’n gas, en dit is onsigbaar.\n\nWater vries by 0 °C en kook by 100 °C. Die water bly dieselfde stof: net die toestand verander.\n\nIn die Suid-Afrikaanse winter kry Sutherland in die Karoo ryp en ys, en op die Drakensberge val sneeu, maar by Durban se strande is dit selde onder 0 °C.',
        'Water is the only common substance that we all see in three states. Ice and snow are water as a solid. Rain, rivers and the sea are water as a liquid. Water vapour is water as a gas, and it is invisible.\n\nWater freezes at 0 °C and boils at 100 °C. The water stays the same substance: only the state changes.\n\nIn the South African winter Sutherland in the Karoo gets frost and ice, and snow falls on the Drakensberg, but on Durban’s beaches it is seldom below 0 °C.',
      ],
      { pic: 'snowflake' },
    ),
    pg(
      ['Die son laat water verdamp', 'The Sun makes water evaporate'],
      [
        'Die son verhit die see, riviere, damme en plasse. Warm water verdamp: dit word onsigbare waterdamp wat in die lug opstyg. Plante gee ook water deur hul blare af. Wind laat dit vinniger verdamp.\n\nWaterdamp is in die lug rondom ons, ook al sien ons dit nie. As die lug afkoel, kondenseer die damp teen koue goed: dou op die gras in die oggend, druppels buite teen ’n koue koeldrankglas.\n\nSoutwater verdamp ook, maar die sout bly agter. Daarom is reën nie sout nie.',
        'The Sun heats the sea, rivers, dams and puddles. Warm water evaporates: it becomes invisible water vapour that rises into the air. Plants also give off water through their leaves. Wind makes it evaporate faster.\n\nWater vapour is in the air around us, even though we cannot see it. When the air cools, the vapour condenses on cold things: dew on the grass in the morning, drops on the outside of a cold cooldrink glass.\n\nSalt water evaporates too, but the salt is left behind. That is why rain is not salty.',
      ],
      { pic: 'sun' },
    ),
    pg(
      ['Wolke en reën', 'Clouds and rain'],
      [
        'Hoog in die lug is dit koeler. Die waterdamp kondenseer tot piepklein druppeltjies en sit by stofdeeltjies vas. Baie druppeltjies saam vorm ’n wolk. ’n Wolk is dus nie damp nie, maar klein druppeltjies vloeibare water (en in baie hoë, koue wolke ysskrystaltjies).\n\nAs die druppeltjies saamsmelt en te swaar word, val hulle as reën. Dit heet neerslag. As die lug baie koud is, val die water as sneeu of as hael: ysbrokkies wat in koue wolke gevries het.\n\nSneeu op ’n berg smelt in die lente en voed riviere. Soos die Oranjerivier se water uit die Lesotho-hooglande.',
        'High in the sky it is cooler. The water vapour condenses into tiny droplets that cling to specks of dust. Many droplets together form a cloud. A cloud is therefore not vapour but tiny droplets of liquid water (and, in very high, cold clouds, ice crystals).\n\nWhen the droplets join and become too heavy, they fall as rain. This is called precipitation. When the air is very cold, the water falls as snow or as hail: lumps of ice that froze in cold clouds.\n\nSnow on a mountain melts in spring and feeds rivers, like the water of the Orange River from the Lesotho Highlands.',
      ],
      { pic: 'cloud-with-rain' },
    ),
    pg(
      ['Die hele siklus', 'The whole cycle'],
      [
        'Kyk na die prent. Die son verhit die see: water verdamp (1). Die waterdamp styg op en kondenseer in ’n wolk (2). Water val as reën of sneeu (3). Sneeu op die berg smelt (4) en saam met reën vloei dit in riviere terug na die see (5). Dan begin dit weer.\n\nSo word dieselfde water oor en oor gebruik. Dit gaan nooit verlore nie: dit verander net van toestand en plek.\n\nHitte uit die son dryf die siklus aan: hitte in laat water verdamp; hitte uit laat damp kondenseer.',
        'Look at the picture. The Sun heats the sea: water evaporates (1). The water vapour rises and condenses in a cloud (2). Water falls as rain or snow (3). Snow on the mountain melts (4) and together with rain it flows back to the sea in rivers (5). Then it starts again.\n\nIn this way the same water is used over and over. It is never lost: it only changes state and place.\n\nHeat from the Sun drives the cycle: heat in makes water evaporate; heat out makes vapour condense.',
      ],
      {
        diagram: {
          svg: cycleSvg,
          parts: [
            part('evap', 90, 172, ['Verdamping', 'Evaporation'], ['Die son verhit die see en water word waterdamp.', 'The Sun heats the sea and water becomes water vapour.']),
            part('cloud', 186, 66, ['Kondensasie', 'Condensation'], ['Damp koel af en word druppeltjies in ’n wolk.', 'Vapour cools and becomes droplets in a cloud.']),
            part('rain', 190, 130, ['Neerslag', 'Precipitation'], ['Water val as reën, sneeu of hael.', 'Water falls as rain, snow or hail.']),
            part('snow', 310, 130, ['Smelt', 'Melting'], ['Sneeu op die berg smelt in die lente.', 'Snow on the mountain melts in spring.']),
            part('river', 238, 232, ['Rivier', 'River'], ['Water vloei terug na die see.', 'Water flows back to the sea.']),
            part('sun', 40, 42, ['Son', 'Sun'], ['Die son gee die energie vir die hele siklus.', 'The Sun gives the energy for the whole cycle.']),
          ],
        },
      },
    ),
    pg(
      ['Maak ’n klein watersiklus', 'Make a small water cycle'],
      [
        'Jy kan ’n klein siklus in ’n deursigtige sak maak. Gooi ’n bietjie water met blou kleurstof in ’n plastieksak, maak dit toe en plak dit teen ’n sonnige venster.\n\nNa ’n rukkie sien jy druppeltjies teen die bokant van die sak: die water het verdamp en teen die koeler plastiek gekondenseer. Druppels loop terug af: soos reën.\n\nWaarneem, meet en skryf op: hoe lank neem dit? Is dit vinniger in die son as in die skadu?',
        'You can make a small cycle in a clear bag. Pour a little water with blue colouring into a plastic bag, seal it and tape it to a sunny window.\n\nAfter a while you will see droplets on the top of the bag: the water has evaporated and condensed on the cooler plastic. Drops run back down: like rain.\n\nObserve, measure and write down: how long does it take? Is it faster in the sun than in the shade?',
      ],
      { pic: 'droplet', fun: ['Die water wat jy drink, was al lank gelede in ’n dinosourus se rivier.', 'The water you drink was in a dinosaur’s river long ago.'] },
    ),
  ],
  asks: [
    q(1, ['In watter toestand is ys?', 'In which state is ice?'], ['Vaste stof', 'Solid'], [['Vloeistof', 'Gas'], ['Gas wat opstyg', 'A gas that rises'], ['Waterdamp', 'Water vapour']], ['Ys is bevrore water.', 'Ice is frozen water.']),
    q(1, ['Wat is waterdamp?', 'What is water vapour?'], ['Water as ’n onsigbare gas', 'Water as an invisible gas'], [['Water as ’n bevrore vaste klont', 'Water as a frozen solid lump'], ['Water as ’n sigbare wolk', 'Water as a visible cloud'], ['Water wat sout bevat', 'Water that contains salt']], ['Dit is onsigbaar.', 'It is invisible.']),
    q(1, ['Wat is reën?', 'What is rain?'], ['Vloeibare water wat uit wolke val', 'Liquid water falling from clouds'], [['Ys wat in die lug smelt', 'Ice that melts in the air'], ['Gas wat uit die sneeu kom', 'Gas that comes from the snow'], ['Soutkristalle wat op die droë land val', 'Salt crystals falling on the dry land']], ['Reën is neerslag.', 'Rain is precipitation.']),
    q(1, ['Wat gee die energie vir die watersiklus?', 'What gives the energy for the water cycle?'], ['Die son', 'The Sun'], [['Die maan wat die see trek', 'The Moon pulling the sea'], ['Wind', 'Wind'], ['Die berge wat water stoor', 'The mountains that store water']], ['Sonhitte laat water verdamp.', 'Heat from the Sun makes water evaporate.']),
    q(2, ['Wat is die naam as vloeibare water waterdamp word?', 'What is it called when liquid water becomes water vapour?'], ['Verdamping', 'Evaporation'], [['Kondensasie', 'Condensation'], ['Neerslag', 'Precipitation'], ['Vries', 'Freezing']], ['Vloeistof na gas.', 'Liquid to gas.']),
    q(2, ['Wat gebeur wanneer waterdamp in die hoë, koel lug afkoel?', 'What happens when water vapour cools in the high, cool air?'], ['Dit kondenseer tot druppeltjies en vorm wolke', 'It condenses into droplets and forms clouds'], [['Dit word weer sneeu en val reguit terug soos tevore', 'It becomes snow again and falls straight back down as before'], ['Dit verdamp tot ’n sterker gas', 'It evaporates into a stronger gas'], ['Dit verdwyn in die ruimte', 'It vanishes into space']], ['Afkoel laat damp kondenseer.', 'Cooling makes vapour condense.']),
    q(2, ['Wat gebeur met sneeu wat op warm grond val?', 'What happens to snow that lands on warm ground?'], ['Dit smelt', 'It melts'], [['Dit verdamp dadelik tot wolke', 'It evaporates at once into clouds'], ['Dit kondenseer tot ys', 'It condenses into ice'], ['Dit krimp', 'It dries']], ['Hitte laat ’n vaste stof smelt.', 'Heat makes a solid melt.']),
    q(2, ['Wat is hael?', 'What is hail?'], ['Brokkies ys wat in koue wolke vorm', 'Lumps of ice that form in cold clouds'], [['Reën met baie sout in, soos die see', 'Rain with a lot of salt in it, like the sea'], ['Gas wat afkoel op die grond', 'Gas that cools on the ground'], ['Sneeu wat uit die see kom', 'Snow that comes from the sea']], ['Hael is bevrore water.', 'Hail is frozen water.']),
    q(2, ['Hoekom droog ’n poel in die son op?', 'Why does a puddle dry up in the sun?'], ['Die water verdamp', 'The water evaporates'], [['Die water vries', 'The water freezes'], ['Die water sak in die lug', 'The water sinks into the air'], ['Die water word sneeu', 'The water becomes snow']], ['Dit word waterdamp.', 'It becomes water vapour.']),
    q(2, ['Dou op gras in die oggend is …', 'Dew on grass in the morning is …'], ['Waterdamp wat teen die koel gras gekondenseer het', 'Water vapour that has condensed on the cool grass'], [['Reën wat gedurende die nag geval het en nog daar lê', 'Rain that fell during the night and is still lying there'], ['Water wat uit die gras gekom het', 'Water that came out of the grass'], ['Sneeu wat gesmelt het', 'Snow that has melted']], ['Koel oppervlakke laat damp kondenseer.', 'Cool surfaces make vapour condense.']),
    q(3, ['Wat is die naam as reën, sneeu of hael uit wolke val?', 'What is it called when rain, snow or hail falls from clouds?'], ['Neerslag', 'Precipitation'], [['Verdamping', 'Evaporation'], ['Kondensasie', 'Condensation'], ['Smelting', 'Crystallising']], ['Neerslag is water wat val.', 'Precipitation is water falling.']),
    q(3, ['Sneeu op die Drakensberge smelt in die lente. Waarheen gaan die water?', 'Snow on the Drakensberg melts in spring. Where does the water go?'], ['In riviere wat na die see vloei', 'Into rivers that flow to the sea'], [['Reguit terug na die wolke as ys', 'Straight back to the clouds as ice'], ['Dit verdwyn heeltemal uit die siklus', 'It vanishes completely from the cycle'], ['In die son wat dit opdrink', 'Into the Sun that drinks it']], ['Dit is deel van die siklus.', 'It is part of the cycle.']),
    q(3, ['Watter stap in die siklus is die verandering van gas na vloeistof?', 'Which step in the cycle is the change from gas to liquid?'], ['Kondensasie wanneer wolke vorm', 'Condensation when clouds form'], [['Verdamping van die see', 'Evaporation from the sea'], ['Smelt van die sneeu op die berge', 'Melting of the snow on mountains'], ['Vries van riviere', 'Freezing of rivers']], ['Gas na vloeistof is kondensasie.', 'Gas to liquid is condensation.']),
    q(3, ['Hael vorm in koue wolke. Watter verandering van toestand is dit?', 'Hail forms in cold clouds. Which change of state is this?'], ['Vries: vloeistof word vaste stof', 'Freezing: liquid becomes solid'], [['Smelt: vaste stof word vloeistof', 'Melting: solid becomes liquid'], ['Verdamping: vloeistof word gas', 'Evaporation: liquid becomes gas'], ['Kondensasie: gas word vloeistof', 'Condensation: gas becomes liquid']], ['Water vries in koue wolke.', 'Water freezes in cold clouds.']),
    q(3, ['In die sak teen die venster vorm druppels bo teen die plastiek. Wat is dit?', 'In the bag on the window droplets form at the top against the plastic. What is this?'], ['Kondensasie van waterdamp', 'Condensation of water vapour'], [['Verdamping van die plastiek', 'Evaporation of the plastic'], ['Vries van die sak', 'Freezing of the whole plastic bag'], ['Smelt van die water', 'Melting of the water']], ['Die damp het teen die koeler plastiek gekondenseer.', 'The vapour condensed on the cooler plastic.']),
    q(3, ['Hoekom kan jy nie waterdamp in die lug sien nie?', 'Why can you not see water vapour in the air?'], ['Waterdamp is ’n onsigbare gas', 'Water vapour is an invisible gas'], [['Waterdamp is te ver weg', 'Water vapour is too far away'], ['Waterdamp is te donker', 'Water vapour is too dark'], ['Waterdamp bestaan net in wolke', 'Water vapour exists only in clouds']], ['Net die druppeltjies in wolke is sigbaar.', 'Only the droplets in clouds are visible.']),
    q(4, ['Seewater verdamp. Wat bly agter?', 'Sea water evaporates. What is left behind?'], ['Die sout', 'The salt'], [['Al die water', 'All the water'], ['Die wind', 'The wind'], ['Skoon reën', 'Clean rain']], ['Daarom is reën nie sout nie.', 'That is why rain is not salty.']),
    q(4, ['Op ’n koue oggend sien jy ’n wit wolkie as jy uitasem. Wat is dit?', 'On a cold morning you see a white puff when you breathe out. What is it?'], ['Waterdamp uit jou asem wat in die koue lug kondenseer het', 'Water vapour from your breath that has condensed in the cold air'], [['Rook uit jou longe wat soos ’n piepklein vuur diep binne jou brand', 'Smoke from your lungs burning like a very tiny fire deep inside you'], ['Ys wat jy ingeasem het', 'Ice that you breathed in'], ['Sout van jou tong', 'Salt from your tongue']], ['Jou asem bevat waterdamp.', 'Your breath contains water vapour.']),
    q(4, ['’n Poel verdwyn op ’n warm dag. Waar is die water nou?', 'A puddle disappears on a hot day. Where is the water now?'], ['In die lug as onsigbare waterdamp', 'In the air as invisible water vapour'], [['Dit is vir ewig deur die son vernietig', 'It has been destroyed by the Sun for good'], ['Dit is in die son verander', 'It has been turned into the Sun'], ['Dit sit as ys onder die grond', 'It sits as ice under the ground']], ['Water gaan nie verlore nie.', 'Water is not lost.']),
    q(4, ['Wat is die korrekte volgorde van die siklus?', 'What is the correct order of the cycle?'], ['Verdamping, kondensasie, neerslag, terugvloei na die see', 'Evaporation, condensation, precipitation, flowing back to the sea'], [['Neerslag, verdamping, kondensasie, wind', 'Precipitation, evaporation, condensation, wind'], ['Kondensasie, neerslag, vries, soutvorming en dan weer kook', 'Condensation, precipitation, freezing, salt formation and then boiling'], ['Vries, smelt, verdamp, kook', 'Freezing, melting, evaporating, boiling']], ['Dit is ’n kringloop.', 'It is a cycle.']),
    q(4, ['Hoekom raak die water in die siklus nooit op nie?', 'Why does the water in the cycle never run out?'], ['Dit verander net van toestand en plek', 'It only changes state and place'], [['Elke enkele jaar word daar nuwe water gemaak', 'New water is made every single year'], ['Die son maak water uit lug', 'The Sun makes water from air'], ['Wolke produseer nuwe water', 'Clouds produce new water']], ['Water word nie vernietig nie.', 'Water is not destroyed.']),
    q(5, ['Sneeu op ’n berg smelt stadig deur die lente. Wat doen sneeu vir riviere?', 'Snow on a mountain melts slowly through spring. What does snow do for rivers?'], ['Dit stoor water as ys en gee dit stadig vry', 'It stores water as ice and releases it slowly'], [['Dit maak al die riviere dadelik in die see leeg', 'It empties all the rivers into the sea immediately'], ['Dit gee sout aan die water', 'It gives salt to the water'], ['Dit hou water vir altyd vas', 'It holds water for ever']], ['Sneeu werk soos ’n stoorkamer.', 'Snow works like a store.']),
    q(5, ['Een deksel word met ys gekoel, die ander is warm. Waar vorm meer druppels van die damp onder?', 'One lid is cooled with ice, the other is warm. Where do more droplets form from the vapour below?'], ['Teen die gekoelde deksel', 'On the cooled lid'], [['Net teen die warm deksel', 'On the warm lid only'], ['Op albei ewe veel', 'On both equally'], ['Op geen een nie', 'On neither']], ['Koue oppervlakke laat meer damp kondenseer.', 'Colder surfaces condense more vapour.']),
    q(5, ['In ’n droë jaar kry Kaapstad se dam min water. Watter deel van die siklus het gefaal?', 'In a dry year Cape Town’s dam gets little water. Which part of the cycle failed?'], ['Daar was te min neerslag', 'There was too little precipitation'], [['Die see het opgehou verdamp', 'The sea completely stopped evaporating'], ['Water het nie meer gekondenseer nie', 'Water no longer condensed'], ['Die son het opgehou skyn', 'The Sun stopped shining']], ['Dammens vul uit reën.', 'Dams fill from rain.']),
  ],
};

// ---------- 2: investigating soils (Gr 5 T4) ----------
const jarSvg =
  `<rect x="140" y="40" width="120" height="220" rx="12" fill="#e3f2fd" ${S}/>` +
  `<rect x="142" y="48" width="116" height="26" rx="8" fill="#f5f5f5" stroke="none"/>` +
  `<rect x="142" y="86" width="116" height="40" fill="#d9c9a8"/><rect x="142" y="126" width="116" height="20" fill="#c2a98a"/><rect x="142" y="146" width="116" height="30" fill="#a98f6f"/><rect x="142" y="176" width="116" height="82" rx="10" fill="#e0c9a6"/>` +
  [[160, 230], [190, 242], [220, 232], [240, 246], [172, 216], [208, 220], [150, 246]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#c9a66b" stroke="#8d6e63" stroke-width="1.5"/>`).join('') +
  [[154, 62], [176, 66], [200, 60], [226, 64], [246, 62]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3" fill="#4e342e"/>`).join('') +
  `<line x1="142" y1="176" x2="258" y2="176" stroke="#8d6e63" stroke-width="2"/><line x1="142" y1="146" x2="258" y2="146" stroke="#8d6e63" stroke-width="2"/><line x1="142" y1="126" x2="258" y2="126" stroke="#8d6e63" stroke-width="2"/>`;

const soilBars =
  `<line x1="50" y1="250" x2="380" y2="250" stroke="#333" stroke-width="3"/><line x1="50" y1="250" x2="50" y2="24" stroke="#333" stroke-width="3"/>` +
  [50, 100, 150, 200].map((y) => `<line x1="50" y1="${250 - y}" x2="380" y2="${250 - y}" stroke="#dde3ea" stroke-width="1.5"/>`).join('') +
  [[80, '#e0c9a6'], [50, '#a1887f'], [20, '#8d6e63']].map(([v, c], i) => `<rect x="${85 + i * 100}" y="${250 - (v as number) * 2.5}" width="64" height="${(v as number) * 2.5}" fill="${c}" ${S}/>`).join('');

const U2: Unit = {
  id: 'earth-soil-investigation',
  title: B('Ondersoek grond soos ’n wetenskaplike', 'Investigating soil like a scientist'),
  blurb: B('Kleur, reuk, tekstuur, die flestoets en saailinge: wat sê grond vir jou?', 'Colour, smell, texture, the jar test and seedlings: what does soil tell you?'),
  pic: 'seedling',
  ages: ['9-11'],
  caps: [{ grade: 5, term: 4, subject: NST, topic: 'Planet Earth and Beyond: Surface of the Earth (soil types, investigations)' }, { grade: 5, term: 4, subject: NST, topic: 'Specific Aim 1: Doing science and technology (investigation skills)' }],
  pages: [
    pg(
      ['Van rots tot grond', 'From rock to soil'],
      [
        'Grond kom van rots. Wind, water en temperatuurverskille breek ’n rots in kleiner stukke: klippies, sand, slik en klei. Dis verwering. Wanneer plante en diere sterf en verrot, word hulle humus, en dit meng met die fyn rotsdeeltjies. Dis grond.\n\nDie boonste laag, die bogrond, bevat die meeste humus en is die beste vir plante. Dit vorm baie stadig: honderde jare vir net ’n paar sentimeter. As reën of wind dit wegneem, kan ons dit nie vinnig vervang nie.',
        'Soil comes from rock. Wind, water and temperature changes break a rock into smaller pieces: pebbles, sand, silt and clay. This is weathering. When plants and animals die and rot, they become humus, and it mixes with the fine pieces of rock. That is soil.\n\nThe top layer, the topsoil, has the most humus and is the best for plants. It forms very slowly: hundreds of years for just a few centimetres. If rain or wind takes it away, we cannot replace it quickly.',
      ],
      { pic: 'rock' },
    ),
    pg(
      ['Kyk, voel en ruik', 'Look, feel and smell'],
      [
        'Eerste ondersoek jy grond met jou sintuie. Kleur: donkerbruin of swart grond het baie humus; rooi grond het yster; ligte grond het min humus. Reuk: ’n lekker aardse reuk beteken daar leef dinge in die grond.\n\nTekstuur: vryf ’n bietjie nat grond tussen jou vingers. Rof en korrelrig is sand. Glad en growwel soos meel is slik. Klewerig, en jy kan dit in ’n lang worsie rol, is klei. Leemgrond voel sag en effens klewerig.\n\nSkryf alles in ’n tabel neer.',
        'First you investigate soil with your senses. Colour: dark brown or black soil has a lot of humus; red soil has iron; pale soil has little humus. Smell: a pleasant earthy smell means living things are in the soil.\n\nTexture: rub a little wet soil between your fingers. Rough and gritty is sand. Smooth and floury is silt. Sticky, and you can roll it into a long sausage, is clay. Loam feels soft and slightly sticky.\n\nWrite everything in a table.',
      ],
      { pic: 'hand-with-fingers-splayed' },
    ),
    pg(
      ['Die fles-toets', 'The jar test'],
      [
        'Vul ’n glasfles halfpad met grond, gooi water by tot amper vol, skud goed en laat staan ’n dag lank. Die deeltjies sak volgens grootte: die swaarste, growwe sand, sak eerste en lê onder. Daarbo kom fyn sand, dan slik, dan klei. Die humus is lig en dryf bo-op.\n\nMet die lae kan jy meet hoeveel sand, slik en klei die grond het. As die sandlaag amper die hele grond uitmaak, is dit sanderige grond. As klei dik is, is dit kleigrond. Leemgrond het ’n bietjie van almal en baie humus.',
        'Fill a glass jar half way with soil, add water until almost full, shake well and leave it for a day. The particles sink by size: the heaviest, coarse sand, sinks first and lies at the bottom. Above it come fine sand, then silt, then clay. The humus is light and floats on top.\n\nFrom the layers you can measure how much sand, silt and clay the soil has. If the sand layer makes up almost all of the soil, it is sandy soil. If clay is thick, it is clay soil. Loam has some of each and lots of humus.',
      ],
      {
        diagram: {
          svg: jarSvg,
          parts: [
            part('humus', 200, 62, ['Humus', 'Humus'], ['Lig en dryf bo-op.', 'Light and floats on top.']),
            part('clay', 200, 110, ['Klei', 'Clay'], ['Die fynste deeltjies; hulle sak laaste en maak die water troebel.', 'The finest particles; they settle last and keep the water cloudy.']),
            part('silt', 200, 136, ['Slik', 'Silt'], ['Fyn deeltjies, gladder as sand.', 'Fine particles, smoother than sand.']),
            part('fine', 200, 162, ['Fyn sand', 'Fine sand'], ['Effens growwer as slik.', 'Slightly coarser than silt.']),
            part('coarse', 200, 216, ['Growwe sand', 'Coarse sand'], ['Die swaarste deeltjies sak eerste.', 'The heaviest particles sink first.']),
          ],
        },
      },
    ),
    pg(
      ['Hoeveel water gaan deur?', 'How much water goes through?'],
      [
        'Sit in drie tregters ewe veel grond (bv. 100 g): in een sand, in een leem en in een klei. Hou die tregters oor drie maatsilinders. Gooi in elkeen 100 ml water en meet na 5 minute hoeveel water deurgeloop het.\n\nIn ’n voorbeeldtoets het 80 ml deur die sand geloop, 50 ml deur die leem en 20 ml deur die klei. Sand laat water vinnig deur (growwe korrels, groot gapings); klei hou water vas (baie fyn korrels).\n\nRegverdig? Net die grondsoort verander. Dieselfde massa grond, dieselfde 100 ml water en dieselfde tyd.',
        'Put the same amount of soil (e.g. 100 g) into three funnels: one with sand, one with loam and one with clay. Hold the funnels over three measuring cylinders. Pour 100 ml of water into each and after 5 minutes measure how much water has run through.\n\nIn an example test 80 ml ran through the sand, 50 ml through the loam and 20 ml through the clay. Sand lets water through quickly (coarse grains, big gaps); clay holds water (very fine grains).\n\nIs it fair? Only the kind of soil changes. The same mass of soil, the same 100 ml of water and the same time.',
      ],
      {
        diagram: {
          svg: soilBars,
          parts: [
            part('sand', 117, 54, ['Sand', 'Sand'], ['80 ml het deurgeloop.', '80 ml ran through.']),
            part('loam', 217, 125, ['Leem', 'Loam'], ['50 ml het deurgeloop.', '50 ml ran through.']),
            part('clay', 317, 200, ['Klei', 'Clay'], ['20 ml het deurgeloop.', '20 ml ran through.']),
          ],
        },
      },
    ),
    pg(
      ['Saailinge in verskillende grond', 'Seedlings in different soils'],
      [
        'Plant boontjies in sand, leem en klei in dieselfde soort potte. Gee elkeen elke dag ewe veel water en ewe veel lig. Meet die stingelhoogte na twee weke.\n\nVoorbeeldresultate: leem 14 cm, sand 8 cm, klei 6 cm. In die sand dreineer die water te vinnig en die voedingstowwe spoel weg. In die klei bly die water te lank en daar is min lug vir die wortels. Leem hou ’n goeie balans van water, lug en voedingstowwe.\n\nOm sand beter te maak, kan jy kompos (humus) byvoeg: dit hou water en gee voedsel. Sorg vir jou bogrond.',
        'Plant beans in sand, loam and clay in the same kind of pots. Give each the same amount of water and the same amount of light every day. Measure the stem height after two weeks.\n\nExample results: loam 14 cm, sand 8 cm, clay 6 cm. In the sand the water drains too quickly and the nutrients wash away. In the clay the water stays too long and there is little air for the roots. Loam holds a good balance of water, air and nutrients.\n\nTo improve sand you can add compost (humus): it holds water and gives food. Take care of your topsoil.',
      ],
      { pic: 'potted-plant' },
    ),
  ],
  asks: [
    q(1, ['Waaruit word grond gemaak?', 'What is soil made from?'], ['Klein stukkies rots en humus', 'Small pieces of rock and humus'], [['Net sand van die see', 'Only sand brought in from the sea'], ['Sement en klippies uit myne', 'Cement and stones from mines'], ['Water en lug sonder vaste stof', 'Water and air with no solid']], ['Humus kom van dooie plante en diere.', 'Humus comes from dead plants and animals.']),
    q(1, ['Wat is humus?', 'What is humus?'], ['Verrotte plante en diere in die grond', 'Rotted plants and animals in the soil'], [['Growwe klippies in grond', 'Coarse stones in soil'], ['Water wat in die grond vasgehou en bewaar word', 'Water held in soil'], ['Lug wat deur grond beweeg', 'Air that moves slowly through the soil']], ['Dit gee voedsel aan plante.', 'It gives food to plants.']),
    q(1, ['Wat is bogrond?', 'What is topsoil?'], ['Die boonste laag grond met die meeste humus', 'The top layer of soil with the most humus'], [['Die diepste laag klippe', 'The deepest layer of stones'], ['Grond wat net heel bo-op die kruin van ’n hoë berg lê', 'Soil that lies only on the very top of a high mountain'], ['Grond sonder lewe', 'Soil without life']], ['Dis die beste laag vir plante.', 'It is the best layer for plants.']),
    q(1, ['Watter grond voel rof en korrelrig?', 'Which soil feels rough and gritty?'], ['Sand', 'Sand'], [['Klei', 'Clay'], ['Slik', 'Silt'], ['Humus', 'Humus']], ['Sand het growwe korrels.', 'Sand has coarse grains.']),
    q(2, ['Donkerbruin grond wys gewoonlik dat dit baie … het.', 'Dark brown soil usually shows that it has a lot of …'], ['Humus', 'Humus'], [['Sand', 'Sand'], ['Klippe', 'Stones'], ['Sout', 'Salt']], ['Humus maak grond donker.', 'Humus makes soil dark.']),
    q(2, ['Jy kan grond in ’n lang worsie rol en dit is klewerig. Wat is dit?', 'You can roll soil into a long sausage and it is sticky. What is it?'], ['Klei', 'Clay'], [['Sand', 'Sand'], ['Humus', 'Humus'], ['Kalk', 'Lime']], ['Klei is fyn en klewerig.', 'Clay is fine and sticky.']),
    q(2, ['In die flestoets: watter deeltjies sak eerste?', 'In the jar test: which particles settle first?'], ['Die growwe sand', 'The coarse sand'], [['Die klei', 'The clay'], ['Die humus', 'The humus'], ['Die baie fyn slik', 'The very fine silt']], ['Swaar deeltjies sak vinnig.', 'Heavy particles sink quickly.']),
    q(2, ['In die flestoets: wat dryf bo-op die water?', 'In the jar test: what floats on top of the water?'], ['Humus', 'Humus'], [['Sand', 'Sand'], ['Klippies', 'Pebbles'], ['Klei', 'Clay']], ['Dit is lig.', 'It is light.']),
    q(2, ['Watter soort grond laat water die vinnigste deurloop?', 'Which kind of soil lets water through fastest?'], ['Sand', 'Sand'], [['Klei', 'Clay'], ['Leem', 'Loam'], ['Humus alleen', 'Humus alone']], ['Growwe korrels het groot gapings.', 'Coarse grains have big gaps.']),
    q(2, ['Hoe lank neem dit om ’n paar sentimeter bogrond te vorm?', 'How long does it take to form a few centimetres of topsoil?'], ['Honderde jare', 'Hundreds of years'], [['’n Paar honderd dae', 'A few hundred days'], ['’n Week', 'A week'], ['Een nag', 'One night']], ['Dit vorm baie stadig.', 'It forms very slowly.']),
    q(3, ['In die regverdige grondtoets, wat moet dieselfde bly?', 'In the fair soil test, what must stay the same?'], ['Die massa grond, die water en die tyd', 'The mass of soil, the water and the time'], [['Die soort grond', 'The kind of soil'], ['Die hoeveelheid water wat deur elke tregter loop', 'The amount of water that runs through each funnel'], ['Niks hoef dieselfde te wees', 'Nothing needs to be the same']], ['Net die grondsoort verander.', 'Only the kind of soil changes.']),
    q(3, ['Die staafgrafiek wys sand 80 ml, leem 50 ml, klei 20 ml. Hoeveel meer water gaan deur sand as deur klei?', 'The bar graph shows sand 80 ml, loam 50 ml, clay 20 ml. How much more water goes through sand than clay?'], ['60 ml', '60 ml'], [['100 ml', '100 ml'], ['30 ml', '30 ml'], ['20 ml', '20 ml']], ['80 − 20 = 60.', '80 − 20 = 60.']),
    q(3, ['Watter grond hou die meeste water vas?', 'Which soil holds the most water?'], ['Klei', 'Clay'], [['Sand', 'Sand'], ['Leem', 'Loam'], ['Almal ewe veel', 'All equally']], ['Die minste water loop daardeur.', 'The least water runs through it.']),
    q(3, ['Hoekom is leem goed vir plante?', 'Why is loam good for plants?'], ['Dit het ’n goeie balans van water, lug en voedingstowwe', 'It has a good balance of water, air and nutrients'], [['Dit is net van sand gemaak en het glad geen humus daarin nie', 'It is made only of sand and has no humus at all in it'], ['Dit laat water glad nie deur nie', 'It lets no water through at all'], ['Dit het geen lug nie', 'It has no air']], ['Leem is ’n mengsel van sand, klei en humus.', 'Loam is a mixture of sand, clay and humus.']),
    q(3, ['Hoekom groei plante swak in kleigrond?', 'Why do plants grow poorly in clay soil?'], ['Water bly te lank en daar is min lug vir die wortels', 'Water stays too long and there is little air for the roots'], [['Klei het veel te veel sand in en hou dus glad nie water vas nie', 'Clay has far too much sand in it and so holds no water at all'], ['Water loop te vinnig deur', 'Water runs through too quickly'], ['Klei het geen water nie', 'Clay has no water']], ['Wortels het lug nodig.', 'Roots need air.']),
    q(3, ['Hoekom laat growwe sand water so vinnig deur?', 'Why does coarse sand let water through so fast?'], ['Daar is groot gapings tussen die korrels, so water kan maklik deurloop', 'There are big gaps between the grains, so water can easily run through'], [['Die korrels suig die water in soos ’n spons wat dit vashou', 'The grains soak up the water like a sponge that holds it'], ['Die korrels is aan mekaar vasgeplak sodat water langs hulle glip', 'The grains are stuck to each other so that water slides past them'], ['Sand is eintlik net ’n soort water wat gevorm is om soos grond te lyk', 'Sand is really only a kind of water that has been shaped to look like soil']], ['Groot gapings laat water deurloop.', 'Big gaps let water run through.']),
    q(4, ['Jou fles het ’n dik sandlaag en ’n dun kleilaag. Watter grond is dit waarskynlik?', 'Your jar has a thick sand layer and a thin clay layer. Which soil is it probably?'], ['Sanderige grond', 'Sandy soil'], [['Kleigrond', 'Clay soil'], ['Leemgrond met baie klei', 'Loam with lots of clay'], ['Dit is nie grond nie', 'It is not soil']], ['Die dikste laag wys die hoofsoort.', 'The thickest layer shows the main kind.']),
    q(4, ['Leem 14 cm, sand 8 cm, klei 6 cm. Watter gevolgtrekking pas?', 'Loam 14 cm, sand 8 cm, clay 6 cm. Which conclusion fits?'], ['Die saailinge in leem het in hierdie toets die beste gegroei', 'The seedlings in loam grew best in this test'], [['Sand is altyd die beste grond', 'Sand is always the best soil'], ['Klei laat plante die vinnigste groei van al die grondsoorte wat getoets is', 'Clay makes plants grow the fastest of any of the soils'], ['Grond maak nie saak nie', 'Soil does not matter']], ['Hou by wat die data wys.', 'Keep to what the data shows.']),
    q(4, ['’n Leerder gee die sandpot meer water as die ander. Wat is verkeerd?', 'A learner gives the sand pot more water than the others. What is wrong?'], ['Die hoeveelheid water moet dieselfde wees, anders is die toets onregverdig', 'The amount of water must be the same, otherwise the test is unfair'], [['Niks is verkeerd nie, want sand het altyd meer water as die ander grond nodig', 'Nothing is wrong, because sand always needs more water than the other soils'], ['Water mag nie by sand gevoeg word nie', 'Water may not be added to sand'], ['Sand is nie ’n grond nie', 'Sand is not a soil']], ['Net een ding moet verander.', 'Only one thing must change.']),
    q(4, ['Hoe kan jy sanderige grond beter maak?', 'How can you improve sandy soil?'], ['Voeg kompos (humus) by', 'Add compost (humus)'], [['Voeg baie meer klippies by', 'Add more pebbles'], ['Droog dit in die son', 'Dry it in the sun'], ['Haal al die water uit', 'Take out all the water']], ['Humus hou water en gee voedsel.', 'Humus holds water and gives food.']),
    q(4, ['Waarom is dit moeilik om verlore bogrond te vervang?', 'Why is lost topsoil hard to replace?'], ['Dit vorm baie stadig, honderde jare vir ’n paar cm', 'It forms very slowly, hundreds of years for a few cm'], [['Dit word in groot fabrieke in die stede gemaak en in sakke verkoop', 'It is made in big factories in the cities and sold in bags'], ['Dit is net daar waar dit reën', 'It exists only where it rains'], ['Dit groei so vinnig soos gras', 'It grows as fast as grass']], ['Daarom bewaar ons dit.', 'That is why we conserve it.']),
    q(5, ['Rooi grond, rof, vinnige dreinering, min humus. Watter soort is dit waarskynlik, en wat help?', 'Red soil, rough, fast drainage, little humus. Which kind is it likely to be, and what helps?'], ['Sanderige grond; kompos', 'Sandy soil; compost'], [['Kleigrond; nog baie meer sand', 'Clay soil; more sand'], ['Leem; geen verandering', 'Loam; no change'], ['Humus; sout', 'Humus; salt']], ['Rof en vinnige dreinering = sand.', 'Rough and fast drainage = sand.']),
    q(5, ['Dieselfde toets, dieselfde massa. Grond X laat 15 ml deur, Y laat 70 ml deur. Watter een het die fyner deeltjies?', 'Same test, same mass. Soil X lets 15 ml through, Y lets 70 ml through. Which has the finer particles?'], ['X', 'X'], [['Y', 'Y'], ['Albei dieselfde', 'Both the same'], ['Dit kan nie bepaal word nie', 'It cannot be told']], ['Fyn deeltjies hou meer water vas.', 'Fine particles hold more water.']),
    q(5, ['Waarom het die flestoets ’n dag nodig voordat jy lees?', 'Why does the jar test need a day before you read it?'], ['Die klein klei-deeltjies sak baie stadig, en die lae moet vorm', 'The tiny clay particles sink very slowly, and the layers must form'], [['Die humus moet eers rot', 'The humus must first rot'], ['Die water moet eers heeltemal vries voordat die fles gelees kan word', 'The water must first freeze solid and only then can the jar be read'], ['Die sand moet in klei verander', 'The sand must turn into clay']], ['Fyn deeltjies sak stadig.', 'Fine particles settle slowly.']),
  ],
};

// ---------- 3: the surface of the Earth supports life (Gr 5 T4) ----------
const surfaceSvg =
  `<rect x="0" y="0" width="400" height="120" fill="#e1f5fe"/><circle cx="340" cy="44" r="22" fill="#ffee58" ${S}/>` +
  `<rect x="0" y="120" width="240" height="30" fill="#5d4037"/><rect x="0" y="150" width="240" height="42" fill="#a1887f"/><rect x="0" y="192" width="240" height="44" fill="#bdbdbd"/><rect x="0" y="236" width="400" height="64" fill="#78909c"/>` +
  `<path d="M20 200 L60 212 M90 198 L120 230 M150 205 L190 225 M200 196 L228 214" stroke="#757575" stroke-width="3" fill="none"/>` +
  `<rect x="240" y="120" width="160" height="82" fill="#4fc3f7"/><rect x="240" y="202" width="160" height="98" fill="#78909c"/><path d="M240 120 Q320 112 400 120" fill="none" stroke="#0277bd" stroke-width="3"/>` +
  `<rect x="0" y="116" width="240" height="8" fill="#7cb342"/><rect x="95" y="72" width="12" height="48" fill="#6d4c41" ${S}/><circle cx="101" cy="58" r="30" fill="#66bb6a" ${S}/>` +
  `<path d="M101 124 L84 150 M101 124 L120 154 M101 124 L101 160" stroke="#4e342e" stroke-width="3" fill="none"/>`;

const U3: Unit = {
  id: 'earth-surface-life',
  title: B('Die Aarde se oppervlak en wat lewe ondersteun', 'The Earth’s surface and what supports life'),
  blurb: B('Rots onder ons voete en onder die see, grond bo-op, en vier dinge wat lewe moontlik maak.', 'Rock under our feet and under the sea, soil on top, and four things that make life possible.'),
  pic: 'globe-showing-europe-africa',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 4, subject: NST, topic: 'Planet Earth and Beyond: Surface of the Earth (crust of rock, soil, support for life)' }],
  pages: [
    pg(
      ['Die kors van rots', 'The crust of rock'],
      [
        'Die Aarde se buitenste skil is die kors: ’n harde laag rots. Dit lê oral onder ons voete, selfs onder die see. As jy die water van die see sou kon uitskep, sou jy rots sien: die seebodem.\n\nDie kors is baie dun in vergelyking met die hele Aarde, soos die skil van ’n appel. Op die land lê daar gewoonlik grond bo-op die rots; in die see lê daar modder en sand op die rots.\n\nSteek jy ’n gat in die grond diep genoeg, kom jy op rots uit.',
        'The outer skin of the Earth is the crust: a hard layer of rock. It lies everywhere under our feet, even under the sea. If you could scoop the water out of the sea, you would see rock: the sea floor.\n\nThe crust is very thin compared with the whole Earth, like the skin of an apple. On the land there is usually soil on top of the rock; in the sea there is mud and sand on the rock.\n\nIf you dig a hole in the ground deep enough, you reach rock.',
      ],
      { pic: 'rock' },
    ),
    pg(
      ['Van grond tot rots', 'From soil to rock'],
      [
        'As jy ’n gat grawe, sien jy lae. Bo is die bogrond: donker, met humus en wortels. Daaronder die ondergrond: ligter, met meer klei en klippies. Dan verweerde rots, rots wat besig is om te breek, en uiteindelik vaste rots, die rotsbed.\n\nGrond kom van rots: die rots onder breek stadig in stukke en word die grond bo. Daarom het verskillende plekke verskillende grond: dit hang af van watter rots daaronder lê.\n\nDie prent wys die lae op die land, en die see regs, met rots onder die water.',
        'If you dig a hole, you see layers. At the top is the topsoil: dark, with humus and roots. Below it the subsoil: lighter, with more clay and stones. Then weathered rock, rock that is breaking up, and at last solid rock, the bedrock.\n\nSoil comes from rock: the rock below slowly breaks into pieces and becomes the soil above. That is why different places have different soil: it depends on which rock lies underneath.\n\nThe picture shows the layers on the land, and the sea on the right, with rock under the water.',
      ],
      {
        diagram: {
          svg: surfaceSvg,
          parts: [
            part('top', 40, 135, ['Bogrond', 'Topsoil'], ['Donker, vol humus en wortels.', 'Dark, full of humus and roots.']),
            part('sub', 40, 171, ['Ondergrond', 'Subsoil'], ['Ligter, met meer klei en klippies.', 'Lighter, with more clay and stones.']),
            part('weath', 40, 214, ['Verweerde rots', 'Weathered rock'], ['Rots wat besig is om te breek.', 'Rock that is breaking up.']),
            part('bed', 120, 270, ['Rotsbed', 'Bedrock'], ['Vaste rots: deel van die kors.', 'Solid rock: part of the crust.']),
            part('sea', 320, 160, ['See', 'Sea'], ['Water bedek die kors onder die see.', 'Water covers the crust under the sea.']),
            part('floor', 320, 250, ['Seebodem-rots', 'Rock of the sea floor'], ['Die kors gaan onder die see voort.', 'The crust continues under the sea.']),
          ],
        },
      },
    ),
    pg(
      ['Vier dinge vir lewe', 'Four things for life'],
      [
        'Lewe op die land het vier dinge uit die Aarde se oppervlak nodig.\n\nGrond: plante se wortels hou daarin vas en kry water en voedingstowwe. Lug: diere en plante gebruik suurstof, en plante gebruik koolstofdioksied. Water: elke lewende ding bestaan grotendeels uit water. Sonlig: plante gebruik dit om kos te maak, en die hele kos-ketting begin daar.\n\nAs een ontbreek, is lewe moeilik. Die Maan het geen lug, water of grond nie. In die woestyn is daar min water.',
        'Life on land needs four things from the Earth’s surface.\n\nSoil: plant roots hold on to it and get water and nutrients. Air: animals and plants use oxygen, and plants use carbon dioxide. Water: every living thing is largely made of water. Sunlight: plants use it to make food, and the whole food chain starts there.\n\nIf one is missing, life is hard. The Moon has no air, water or soil. In a desert there is little water.',
      ],
      { pic: 'seedling' },
    ),
    pg(
      ['As een ontbreek', 'When one is missing'],
      [
        'Dink jy aan ’n plant in ’n kas sonder lig: bleek en swak. ’n Plant in ’n pot sonder water: verlep. ’n Plant in ’n boks sonder grond: dit kry geen voedingstowwe nie (tensy dit in water met kos groei). Sonder lug sou plante en diere nie kon asemhaal nie.\n\nTafelberg se rotse het min grond, dus groei daar spesiale plante, soos fynbos, wat met min grond klaarkom. In die Namib is daar so min water dat net werklik gespesialiseerde plante en diere kan leef.\n\nLewe pas by wat die oppervlak bied.',
        'Think of a plant in a cupboard without light: pale and weak. A plant in a pot without water: it wilts. A plant in a box without soil: it gets no nutrients (unless it grows in water with food). Without air, plants and animals could not breathe.\n\nTable Mountain’s rocks have little soil, so special plants, like fynbos, grow there that cope with little soil. In the Namib there is so little water that only very specialised plants and animals can live.\n\nLife fits what the surface offers.',
      ],
      { pic: 'cactus' },
    ),
    pg(
      ['Sorg vir die dun vel', 'Look after the thin skin'],
      [
        'Die lae waarop ons leef, is dun: bogrond en ’n bietjie lug. Bogrond vorm baie stadig en gaan vinnig verlore as die plante weg is. Daarom plant ons bome, sorg ons vir gras, en weerhou ons erosie.\n\nSkoon water en skoon lug is ook kosbaar: besoedeling beskadig albei. Almal kan help: nie vullis in riviere gooi nie, water spaar, minder brandstof verbrand.\n\nDie Aarde se oppervlak is ons enigste huis.',
        'The layers on which we live are thin: topsoil and a little air. Topsoil forms very slowly and is lost quickly when the plants are gone. That is why we plant trees, look after grass and prevent erosion.\n\nClean water and clean air are precious too: pollution harms both. Everyone can help: do not throw rubbish in rivers, save water, burn less fuel.\n\nThe Earth’s surface is our only home.',
      ],
      { pic: 'recycling-symbol' },
    ),
  ],
  asks: [
    q(1, ['Wat is die Aarde se kors?', 'What is the Earth’s crust?'], ['Die buitenste laag rots', 'The outer layer of rock'], [['Die middelste laag water', 'The middle layer of water'], ['’n Wolk van lug om die Aarde', 'A cloud of air round the Earth'], ['Die kern in die middel', 'The core in the middle']], ['Dit is ’n harde laag.', 'It is a hard layer.']),
    q(1, ['Wat lê onder die see?', 'What lies under the sea?'], ['Rots van die kors', 'Rock of the crust'], [['Net water, tot in die middel', 'Only water, all the way to the middle'], ['Net lug', 'Only air'], ['Net sand wat nooit ophou nie', 'Only sand that never stops']], ['Die kors gaan onder die see voort.', 'The crust continues under the sea.']),
    q(1, ['Hoe noem ons die boonste laag grond?', 'What do we call the top layer of soil?'], ['Bogrond', 'Topsoil'], [['Rotsbed', 'Bedrock'], ['Ondergrond', 'Subsoil'], ['Kors', 'Crust']], ['Dis die laag met humus.', 'It is the layer with humus.']),
    q(1, ['Watter een is NIE een van die vier dinge vir lewe op land nie?', 'Which one is NOT one of the four things for life on land?'], ['Goud', 'Gold'], [['Water', 'Water'], ['Sonlig', 'Sunlight'], ['Lug', 'Air']], ['Die vier is grond, lug, water en sonlig.', 'The four are soil, air, water and sunlight.']),
    q(2, ['In die gat van lae, watter laag lê onder die bogrond?', 'In the hole of layers, which layer lies below the topsoil?'], ['Ondergrond', 'Subsoil'], [['Rotsbed direk daaronder', 'Bedrock directly below it'], ['Weer ’n laag lug', 'Another layer of air'], ['Water', 'Water']], ['Dan kom verweerde rots, dan rotsbed.', 'Then weathered rock, then bedrock.']),
    q(2, ['Waar kom grond vandaan?', 'Where does soil come from?'], ['Van rots wat stadig breek en met humus meng', 'From rock that slowly breaks and mixes with humus'], [['Van wolke wat tot op die grond daal en stadig hard word', 'From clouds that sink down to the ground and slowly harden'], ['Van fabrieke wat dit maak', 'From factories that make it'], ['Van die son wat dit bak', 'From the Sun baking it']], ['Verwering maak die stukke.', 'Weathering makes the pieces.']),
    q(2, ['Wat doen die wortels van ’n plant in die grond?', 'What do a plant’s roots do in the soil?'], ['Hulle hou vas en neem water en voedingstowwe op', 'They hold on and take in water and nutrients'], [['Hulle maak sonlig vir die plant', 'They make sunlight for the plant'], ['Hulle maak die grond so hard soos beton om die plant', 'They make the soil as hard as concrete around the plant'], ['Hulle gee rotse kleur', 'They give rocks colour']], ['Wortels verankering en opname.', 'Roots anchor and absorb.']),
    q(2, ['Hoekom het plante lug nodig?', 'Why do plants need air?'], ['Hulle gebruik koolstofdioksied (en suurstof)', 'They use carbon dioxide (and oxygen)'], [['Om rots te word', 'To become rock'], ['Om die wind te maak', 'To make the wind'], ['Om die son te verduister sodat dit in die skaduwee kan groei', 'To darken the Sun so that it grows in the shade']], ['Lug bevat die gasse wat hulle gebruik.', 'Air contains the gases they use.']),
    q(2, ['Waarom is die Maan nie geskik vir lewe soos op Aarde nie?', 'Why is the Moon not suitable for life as on Earth?'], ['Dit het geen lug, water of grond nie', 'It has no air, water or soil'], [['Dit het te veel water', 'It has too much water'], ['Dit is te naby aan die see', 'It is too close to the sea'], ['Dit het baie meer lug as die Aarde self', 'It has more air than the Earth']], ['Dit mis die dinge wat lewe nodig het.', 'It lacks what life needs.']),
    q(2, ['Wat gebeur met ’n plant sonder water?', 'What happens to a plant without water?'], ['Dit verlep', 'It wilts'], [['Dit dryf', 'It sinks'], ['Dit word ’n rots', 'It becomes a rock'], ['Niks, dit het nie water nodig nie', 'Nothing, it does not need water']], ['Water is noodsaaklik.', 'Water is essential.']),
    q(3, ['Hoekom lyk die rotse onder die see soos ons rotse op land?', 'Why are the rocks under the sea like the rocks on land?'], ['Die kors gaan onder die see voort', 'The crust continues under the sea'], [['Hulle word elke dag van land af gedra', 'They are carried from land every day'], ['Hulle is net ys wat vries', 'They are just ice that freezes'], ['Rotse het nie soorte nie', 'Rocks have no kinds']], ['Die seebodem is deel van die kors.', 'The sea floor is part of the crust.']),
    q(3, ['Watter laag het die meeste humus?', 'Which layer has the most humus?'], ['Bogrond', 'Topsoil'], [['Rotsbed', 'Bedrock'], ['Verweerde rots', 'Weathered rock'], ['Ondergrond', 'Subsoil']], ['Plante en diere sterf bo-op.', 'Plants and animals die on top.']),
    q(3, ['Watter laag is die diepste en harde rots?', 'Which layer is the deepest and solid rock?'], ['Rotsbed', 'Bedrock'], [['Bogrond', 'Topsoil'], ['Ondergrond', 'Subsoil'], ['Humus', 'Humus']], ['Dis die rots waaruit alles bo kom.', 'It is the rock from which everything above comes.']),
    q(3, ['Plant A staan in die donker en is bleek. Watter ding mis dit?', 'Plant A stands in the dark and is pale. Which thing is it missing?'], ['Sonlig', 'Sunlight'], [['Vrugbare grond', 'Fertile soil'], ['Humus', 'Humus'], ['Sand', 'Sand']], ['Plante maak kos met sonlig.', 'Plants make food with sunlight.']),
    q(3, ['Hoekom het verskillende plekke verskillende grond?', 'Why do different places have different soil?'], ['Dit hang af van die rots daaronder en die plante en diere daar', 'It depends on the rock below and the plants and animals there'], [['Grond word elke jaar nuut van ander lande af met groot skepe aangebring', 'Soil is brought in new every year from other countries by ship'], ['Alle grond is presies dieselfde', 'All soil is exactly the same'], ['Die son kies die kleur', 'The Sun chooses the colour']], ['Moederrots en humus verskil.', 'Parent rock and humus differ.']),
    q(3, ['Hoekom groei fynbos op Tafelberg met min grond?', 'Why does fynbos grow on Table Mountain with little soil?'], ['Dit is aangepas om met min grond klaar te kom', 'It is adapted to cope with little soil'], [['Fynbos het geen wortels nie', 'Fynbos has no roots'], ['Fynbos groei net op rots sonder water', 'Fynbos grows only on rock without water'], ['Tafelberg het die meeste bogrond van enige berg ter wêreld', 'Table Mountain has the most topsoil in the world']], ['Plante pas by hul omgewing.', 'Plants fit their surroundings.']),
    q(4, ['Hoekom word die kors met ’n appelskil vergelyk?', 'Why is the crust compared with the skin of an apple?'], ['Dit is baie dun in vergelyking met die hele Aarde', 'It is very thin compared with the whole Earth'], [['Dit is rooi en glad', 'It is red and smooth'], ['Dit kan afgeskil word soos die skil van ’n regte appel', 'It can be peeled off like the skin of a real apple'], ['Dit is sag en eetbaar', 'It is soft and edible']], ['Die Aarde is baie groter as die kors se dikte.', 'The Earth is much bigger than the crust is thick.']),
    q(4, ['’n Gat in die grond: eers donker laag, dan ligter, dan klippies, dan vaste rots. Wat is die volgorde?', 'A hole in the ground: first a dark layer, then lighter, then stones, then solid rock. What is the order?', ], ['Bogrond, ondergrond, verweerde rots, rotsbed', 'Topsoil, subsoil, weathered rock, bedrock'], [['Rotsbed, verweerde rots, ondergrond, bogrond', 'Bedrock, weathered rock, subsoil, topsoil'], ['Ondergrond, bogrond, rotsbed, verweerde rots', 'Subsoil, topsoil, bedrock, weathered rock'], ['Verweerde rots, bogrond, rotsbed, ondergrond', 'Weathered rock, topsoil, bedrock, subsoil']], ['Van bo na onder: grond word rots.', 'From top to bottom: soil becomes rock.']),
    q(4, ['Plant X het grond, lug en water maar staan in ’n kas sonder lig. Wat sal gebeur?', 'Plant X has soil, air and water but stands in a cupboard without light. What will happen?'], ['Dit sal bleek en swak word', 'It will become pale and weak'], [['Dit sal vinniger groei as ooit', 'It will grow faster than ever'], ['Dit sal in rots verander', 'It will turn into rock'], ['Dit sal niks verander nie', 'It will not change at all']], ['Sonder lig kan dit nie kos maak nie.', 'Without light it cannot make food.']),
    q(4, ['Watter besluit beskerm bogrond die beste?', 'Which decision protects topsoil best?'], ['Gras en bome plant sodat wortels die grond vashou', 'Plant grass and trees so roots hold the soil'], [['Al die plante verwyder', 'Remove all the plants'], ['Die grond hard bak in die son', 'Bake the soil hard in the sun'], ['Meer sand oor die bogrond gooi sodat die plante nie kan groei nie', 'Pile more sand over the topsoil so that the plants cannot grow']], ['Wortels keer erosie.', 'Roots stop erosion.']),
    q(4, ['Baie mense sê grond is meer werd as goud. Hoekom is dit waar?', 'Many people say soil is worth more than gold. Why is that true?'], ['Dit gee kos, en bogrond vorm baie stadig', 'It gives food, and topsoil forms very slowly'], [['Dit is blink en swaar', 'It is shiny and heavy'], ['Dit word in goud-juweliersware en horlosies gebruik', 'It is used in jewellery'], ['Dit is skaars in alle woestyne', 'It is scarce in all deserts and in every mountain range too']], ['Ons kos begin by grond.', 'Our food starts with soil.']),
    q(5, ['Kan ’n plant in ’n bakkie water sonder grond leef? Wat is die beste antwoord?', 'Can a plant live in a bowl of water without soil? What is the best answer?'], ['Ja, as die water die voedingstowwe bevat wat grond sou gee', 'Yes, if the water holds the nutrients that soil would give'], [['Nee, plante kan nooit sonder grond groei nie, maak nie saak wat in die water is nie', 'No, plants can never grow without soil, no matter what is in the water'], ['Ja, maar net as dit geen water kry nie', 'Yes, but only if it gets no water'], ['Ja, as die plant ’n rots is', 'Yes, if the plant is a rock']], ['Voedingstowwe, nie grond self nie, is nodig.', 'Nutrients, not soil itself, are needed.']),
    q(5, ['Waarom is lewe moeilik in die Namibwoestyn?', 'Why is life hard in the Namib Desert?'], ['Daar is baie min water', 'There is very little water'], [['Daar is te veel bogrond', 'There is too much topsoil'], ['Daar is geen sonlig nie', 'There is no sunlight at all'], ['Daar is geen lug nie', 'There is no air']], ['Een van die vier dinge is skaars.', 'One of the four things is scarce.']),
    q(5, ['As bogrond met 1 cm in 100 jaar vorm, hoe lank vir 5 cm?', 'If topsoil forms at 1 cm in 100 years, how long for 5 cm?'], ['500 jaar', '500 years'], [['50 jaar', '50 years'], ['105 jaar', '105 years'], ['5 jaar', '5 years']], ['5 × 100 = 500.', '5 × 100 = 500.']),
  ],
};

// ---------- 4: fossil detective (Gr 5 T4) ----------
const fossilSvg =
  `<rect x="70" y="30" width="300" height="60" fill="#f5e6b8"/><rect x="70" y="90" width="300" height="60" fill="#e0cf9b"/><rect x="70" y="150" width="300" height="60" fill="#c9b27c"/><rect x="70" y="210" width="300" height="60" fill="#a89268"/><rect x="70" y="30" width="300" height="240" fill="none" ${S}/>` +
  `<circle cx="210" cy="60" r="17" fill="#fff3e0" ${S}/><path d="M210 60 m-8 0 a8 8 0 1 1 8 8 a4 4 0 1 1 -4 -4" fill="none" stroke="#8d6e63" stroke-width="2"/>` +
  `<ellipse cx="210" cy="120" rx="30" ry="12" fill="#eceff1" ${S}/><polygon points="238,120 258,106 258,134" fill="#eceff1" ${S} stroke-linejoin="round"/><circle cx="194" cy="117" r="2.5" fill="#333"/><path d="M200 120 L236 120" stroke="#90a4ae" stroke-width="2"/>` +
  `<path d="M180 190 Q210 150 250 176 Q222 214 180 190Z" fill="#9ccc65" ${S}/><path d="M180 190 L246 178" stroke="#558b2f" stroke-width="2"/>` +
  `<rect x="180" y="238" width="60" height="10" rx="4" fill="#f5f5f5" ${S}/><circle cx="178" cy="238" r="8" fill="#f5f5f5" ${S}/><circle cx="178" cy="248" r="8" fill="#f5f5f5" ${S}/><circle cx="242" cy="238" r="8" fill="#f5f5f5" ${S}/><circle cx="242" cy="248" r="8" fill="#f5f5f5" ${S}/>` +
  arrow(38, 46, 38, 262, '#8d6e63');

const U4: Unit = {
  id: 'earth-fossil-detective',
  title: B('Fossielspeurder', 'Fossil detective'),
  blurb: B('Liggaamsfossiele en spoorfossiele: wat kan ’n voetspoor of ’n skulp ons vertel?', 'Body fossils and trace fossils: what can a footprint or a shell tell us?'),
  pic: 'bone',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 5, term: 4, subject: NST, topic: 'Planet Earth and Beyond: Fossils' }],
  pages: [
    pg(
      ['Liggaams- en spoorfossiele', 'Body and trace fossils'],
      [
        'Fossiele is oorblyfsels van antieke plante en diere wat in rots bewaar is. Daar is twee soorte.\n\nLiggaamsfossiele is dele van die organisme self wat in klip verander het: tande, bene, skulpe, stingels, blare en sade.\n\nSpoorfossiele wys wat ’n dier gedoen het: voetspore, nesse, eiers, mis en gate wat dit gegrawe het. Daar is nie ’n deel van die liggaam nie, maar ’n spoor van sy lewe.\n\nBeide is bewyse van lewe in die verlede.',
        'Fossils are the remains of ancient plants and animals preserved in rock. There are two kinds.\n\nBody fossils are parts of the organism itself that have turned to stone: teeth, bones, shells, stems, leaves and seeds.\n\nTrace fossils show what an animal did: footprints, nests, eggs, droppings and burrows. They are not a part of the body, but a trace of its life.\n\nBoth are evidence of life in the past.',
      ],
      { pic: 'paw-prints', fun: ['Sommige spoorfossiele, soos dinosourusvoetspore, is meer as 150 miljoen jaar oud.', 'Some trace fossils, such as dinosaur footprints, are more than 150 million years old.'] },
    ),
    pg(
      ['Hoe ’n fossiel vorm', 'How a fossil forms'],
      [
        '1. ’n Organisme sterf, bv. ’n vis in ’n meer.\n2. Modder of sand bedek dit vinnig, sodat dit nie opgevreet of weggewas word nie.\n3. Die sagte dele verrot; die harde dele (been, skulp) bly oor.\n4. Minerale in die water vul die klein gaatjies of vervang die been stadig: dit word klip.\n5. Meer lae druk neer; die sediment word sedimentêre rots.\n6. Miljoene jare later bring verwering of beweging die rots na die oppervlak, en ’n wetenskaplike vind dit.\n\nDaarom vind jy fossiele in sedimentêre rots, nie in stollingsrots soos graniet nie.',
        '1. An organism dies, e.g. a fish in a lake.\n2. Mud or sand covers it quickly, so it is not eaten or washed away.\n3. The soft parts rot; the hard parts (bone, shell) remain.\n4. Minerals in the water fill the tiny holes or slowly replace the bone: it turns to stone.\n5. More layers press down; the sediment becomes sedimentary rock.\n6. Millions of years later weathering or movement brings the rock to the surface, and a scientist finds it.\n\nThat is why you find fossils in sedimentary rock, not in igneous rock such as granite.',
      ],
      { pic: 'fish' },
    ),
    pg(
      ['Lees die lae', 'Reading the layers'],
      [
        'Sedimentêre rots lê in lae. Die oudste laag het eerste gevorm en lê onder; die jongste lê bo-op. Fossiele wys dus ook hoe oud ’n laag is: diep onder = ouer.\n\nIn die prent lê ’n skulp in die boonste laag (jongste), ’n vis in die tweede, ’n blaar in die derde en bene in die onderste (oudste). Dit lyk soos ’n bladsy in die geskiedenisboek van die Aarde.\n\nLet op: as die lae deur aardbewegings gevou of gekantel is, moet jy versigtig wees om dit so te lees.',
        'Sedimentary rock lies in layers. The oldest layer formed first and lies at the bottom; the youngest lies on top. Fossils therefore also show how old a layer is: deep down = older.\n\nIn the picture a shell lies in the top layer (youngest), a fish in the second, a leaf in the third and bones in the bottom (oldest). It looks like a page of the Earth’s history book.\n\nNote: if the layers have been folded or tilted by movements of the Earth, you have to be careful reading them this way.',
      ],
      {
        diagram: {
          svg: fossilSvg,
          parts: [
            part('shell', 210, 60, ['Skulp (jongste laag)', 'Shell (youngest layer)'], ['Bo-op: die laag het laaste gevorm.', 'On top: this layer formed last.']),
            part('fish', 210, 120, ['Vis', 'Fish'], ['’n Liggaamsfossiel van ’n antieke vis.', 'A body fossil of an ancient fish.']),
            part('leaf', 212, 184, ['Blaar', 'Leaf'], ['Plante kan ook fossiele word.', 'Plants can become fossils too.']),
            part('bones', 210, 243, ['Bene (oudste laag)', 'Bones (oldest layer)'], ['Onder: die laag het eerste gevorm.', 'At the bottom: this layer formed first.']),
            part('arrow', 38, 150, ['Ouer', 'Older'], ['Die pyl wys na ouer lae.', 'The arrow points to older layers.']),
          ],
        },
      },
    ),
    pg(
      ['Speurwerk met bewyse', 'Detective work with evidence'],
      [
        'Fossiele is leidrade.\n• ’n Voetspoor wys hoe groot die dier was en of dit op twee of vier bene geloop het.\n• Fossielmis wys wat dit geëet het.\n• ’n Tand wys watter soort kos: skerp tande vir vleis, plat tande vir plante.\n• ’n See-skulp hoog op ’n berg wys dat daar eens ’n see was.\n• ’n Gat of nes wys hoe ’n dier gewoon het.\n\nBaie fossiele lyk soos diere wat vandag lewe, maar party is uitgesterf: daar is geen lewende voorbeelde meer nie.',
        'Fossils are clues.\n• A footprint shows how big the animal was and whether it walked on two legs or four.\n• Fossil droppings show what it ate.\n• A tooth shows what kind of food: sharp teeth for meat, flat teeth for plants.\n• A sea shell high up a mountain shows that there was once a sea.\n• A burrow or nest shows how an animal lived.\n\nMany fossils look like animals living today, but some are extinct: there are no living examples left.',
      ],
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      ['Fossiele is beskerm', 'Fossils are protected'],
      [
        'In Suid-Afrika is fossiele beskerm deur die wet, want hulle is skaars en vertel die storie van die Aarde. Moet nooit ’n fossiel uit die rots uitbreek of saamneem nie, want die plek waar dit lê, is deel van die bewys.\n\nAs jy een vind, laat dit lê, neem ’n foto, en meld dit by ’n museum of die Suid-Afrikaanse Erfenishulpbronagentskap (SAHRA).\n\nSuid-Afrika is ryk aan fossiele: in die Karoo, by Barberton en in die Wieg van die Mensdom.',
        'In South Africa fossils are protected by law, because they are rare and tell the story of the Earth. Never break a fossil out of the rock or take it away, because the place where it lies is part of the evidence.\n\nIf you find one, leave it where it is, take a photograph and report it to a museum or the South African Heritage Resources Agency (SAHRA).\n\nSouth Africa is rich in fossils: in the Karoo, at Barberton and in the Cradle of Humankind.',
      ],
      { pic: 'classical-building' },
    ),
  ],
  asks: [
    q(1, ['Wat is ’n fossiel?', 'What is a fossil?'], ['Oorblyfsel van ’n antieke plant of dier in rots', 'The remains of an ancient plant or animal in rock'], [['’n Splinternuwe dier wat vanjaar eers in die dieretuin gebore is', 'A brand new animal that has only just been born in the zoo this year'], ['’n Soort jong, groen rots', 'A kind of young, green rock'], ['’n Klip wat in ’n rivier rol', 'A stone rolling in a river']], ['Dit is ’n bewaarde spoor van lewe.', 'It is a preserved trace of life.']),
    q(1, ['Watter een is ’n liggaamsfossiel?', 'Which one is a body fossil?'], ['’n Tand', 'A tooth'], [['’n Nes', 'A nest'], ['’n Gat in die grond', 'A hole in the ground'], ['Mis van ’n dier', 'An animal’s droppings']], ['’n Tand is deel van die liggaam.', 'A tooth is part of the body.']),
    q(1, ['Watter een is ’n spoorfossiel?', 'Which one is a trace fossil?'], ['’n Voetspoor', 'A footprint'], [['’n Been', 'A bone'], ['’n Seeskulp-fossiel', 'A sea shell fossil'], ['’n Blaar', 'A leaf']], ['Dit wys wat die dier gedoen het.', 'It shows what the animal did.']),
    q(1, ['In watter soort rots vind ons gewoonlik fossiele?', 'In which kind of rock do we usually find fossils?'], ['Sedimentêre rots', 'Sedimentary rock'], [['Stollingsrots soos graniet', 'Igneous rock such as granite'], ['Rots wat gesmelt het', 'Rock that has melted'], ['Net kristalle', 'Only crystals']], ['Dit vorm uit lae sediment.', 'It forms from layers of sediment.']),
    q(2, ['Watter een is NIE ’n spoorfossiel nie?', 'Which one is NOT a trace fossil?'], ['’n Versteende skulp', 'A petrified shell'], [['’n Dinosourus se nes', 'A dinosaur’s nest'], ['’n Eier in rots', 'An egg in rock'], ['Fossielmis', 'Fossil droppings']], ['’n Skulp is ’n deel van die liggaam.', 'A shell is part of the body.']),
    q(2, ['Wat gebeur met die sagte dele van ’n dooie dier?', 'What happens to the soft parts of a dead animal?'], ['Hulle verrot gewoonlik weg', 'They usually rot away'], [['Hulle word altyd ’n edelsteen', 'They become a gemstone'], ['Hulle word weer lewend', 'They come alive again'], ['Hulle word altyd klip', 'They always turn to stone']], ['Net harde dele bly gewoonlik oor.', 'Usually only hard parts remain.']),
    q(2, ['Hoekom moet die organisme vinnig met modder bedek word?', 'Why must the organism be covered quickly with mud?'], ['Dat dit nie opgevreet of weggewas word nie', 'So that it is not eaten or washed away'], [['Dat dit warm bly', 'So that it stays warm'], ['Dat dit sout kan maak', 'So that it can make salt'], ['Dat dit weer kan opstaan en wegloop sodra dit lig word', 'So that it can get up again and walk away']], ['Bedekking beskerm die oorblyfsels.', 'Covering protects the remains.']),
    q(2, ['In ’n rotsdeursnee, watter laag is gewoonlik die oudste?', 'In a rock cross-section, which layer is usually the oldest?'], ['Die onderste', 'The bottom one'], [['Die boonste', 'The top one'], ['Die middelste', 'The middle one'], ['Almal ewe oud', 'All equally old']], ['Die onderste het eerste gevorm.', 'The bottom one formed first.']),
    q(2, ['Wat wys ’n voetspoor ons?', 'What does a footprint show us?'], ['Hoe groot die dier was en hoe dit geloop het', 'How big the animal was and how it walked'], [['Hoe oud die rots in presiese jare en maande is', 'How old the rock is in exact years and months'], ['Watter plante dit geëet het', 'Which plants it ate'], ['Die kleur van sy vel', 'The colour of its skin']], ['Voetspore wys grootte en loop.', 'Footprints show size and gait.']),
    q(2, ['Wat is ’n fossiel nie?', 'What is a fossil NOT?'], ['’n Spoor van lewe wat pas gister gebeur het', 'A trace of life that happened only yesterday'], [['’n Oorblyfsel in rots', 'A remain in rock'], ['’n Bewys van antieke lewe wat in rotslae gevind word', 'Evidence of ancient life found in layers of rock'], ['Gewoonlik baie oud', 'Usually very old']], ['Fossiele is baie oud.', 'Fossils are very old.']),
    q(3, ['Hoekom word fossiele nie in graniet gevind nie?', 'Why are fossils not found in granite?'], ['Graniet is stollingsrots: die gesmelte rots sou die oorblyfsels vernietig', 'Granite is igneous rock: the molten rock would destroy remains'], [['Graniet is te sag', 'Granite is too soft'], ['Daar was nooit enige lewe op die hele Aarde toe die graniet gevorm het nie', 'There was never any life on the whole Earth at all when the granite formed'], ['Graniet het te veel water', 'Granite has too much water']], ['Net sedimentêre rots bewaar fossiele.', 'Only sedimentary rock preserves fossils.']),
    q(3, ['’n See-skulpfossiel word hoog op ’n berg gevind. Wat wys dit?', 'A sea shell fossil is found high on a mountain. What does it show?'], ['Daar was eens ’n see waar die berg nou is', 'There was once a sea where the mountain now is'], [['Seediere kan op berge klim', 'Sea animals can climb mountains'], ['Die skulp het soontoe gewaai', 'The shell blew there'], ['Daar is vandag nog ’n verborge see diep onder die berg', 'There is still a hidden sea deep under the mountain today']], ['Die rots het eens onder water gelê.', 'The rock once lay under water.']),
    q(3, ['Skerp tande in ’n fossiel wys dat die dier …', 'Sharp teeth in a fossil show that the animal …'], ['Vleis geëet het', 'Ate meat'], [['Het gras geëet', 'Ate only grass'], ['Sy kos moes drink', 'Had to drink its food'], ['Nooit geëet het nie', 'Ate nuts']], ['Tande wys dieet.', 'Teeth show diet.']),
    q(3, ['Fossielmis wys ons …', 'Fossil droppings show us …'], ['Wat die dier geëet het', 'What the animal ate'], [['Hoe lank die dier was', 'How long the animal was'], ['Waar die dier gesterf het', 'Where it died'], ['Hoe vinnig die dier gehardloop het', 'How fast the animal ran']], ['Die oorblyfsels van kos is daarin.', 'The remains of food are in it.']),
    q(3, ['Hoekom mag jy nie ’n fossiel uit die rots uitbreek nie?', 'Why may you not break a fossil out of the rock?'], ['Fossiele is beskerm, en die plek is deel van die bewyse', 'Fossils are protected, and the place is part of the evidence'], [['Dit kan jou bytend maak', 'It can make you sick'], ['Dit werk net as dit nat bly', 'It only works if it stays wet'], ['Dit verander in sand sodra jy dit met jou kaal hande in die son raak', 'It turns to sand as soon as you touch it with your bare hands in the sun']], ['Die wet beskerm hulle.', 'The law protects them.']),
    q(3, ['Watter dier sal waarskynlik ’n fossiel word?', 'Which animal is most likely to become a fossil?'], ['’n Vis wat in ’n meer na die modder sink en vinnig bedek word', 'A fish that sinks into the mud of a lake and is covered quickly'], [['’n Voël wat op ’n warm dag in oop veld sterf en gevreet word', 'A bird that dies in open veld on a very hot day and is quickly eaten by jackals'], ['’n Rot wat op ’n sypaadjie in die son gelaat word om te verrot', 'A rat left on a pavement in the sun to rot away'], ['’n Wurm wat in droë sand sterf en uitdroog en verwaai', 'A worm that dies in dry sand and dries out and blows away']], ['Vinnige bedekking in sediment is nodig.', 'Quick covering in sediment is needed.']),
    q(4, ['In ’n rots is ’n varing in die onderste laag en ’n skulp bo-op. Watter vertel jou dit?', 'In a rock there is a fern in the bottom layer and a shell on top. What does this tell you?'], ['Die varing leef ouer terug as die skulp', 'The fern lived longer ago than the shell'], [['Die skulp het eerste geleef', 'The shell lived first'], ['Albei het saam gesterf', 'Both died together'], ['Die lae moes in hierdie geval omgekeer wees', 'The layers must be upside down in this case']], ['Onder = ouer.', 'Lower = older.']),
    q(4, ['’n Fossiel van ’n tand is plat en breed. Wat kan jy sê?', 'A fossil tooth is flat and broad. What can you say?'], ['Dit is waarskynlik van ’n plantvreter', 'It probably belonged to a plant eater'], [['Dit was ’n jagter van ander diere', 'It was a hunter of other animals'], ['Die dier het geen kos geëet nie', 'The animal ate no food'], ['Dit was ’n see-dier sonder enige bene hoegenaamd', 'It was a sea animal without any bones at all']], ['Plat tande maal plante.', 'Flat teeth grind plants.']),
    q(4, ['Watter stap in fossielvorming gebeur ná die modder die dier bedek het?', 'Which step in fossil formation happens after the mud covers the animal?'], ['Die sagte dele verrot en minerale vervang die harde dele', 'The soft parts rot and minerals replace the hard parts'], [['Die dier word dadelik ’n gas en dryf uit die modder uit op', 'The animal immediately becomes a gas and floats up out of the mud'], ['Die rots vorm sy eie lug', 'The rock forms its own air'], ['Die dier word weer lewend', 'The animal comes alive again']], ['Dit is stappe 3 en 4.', 'These are steps 3 and 4.']),
    q(4, ['’n Geoloog vind ’n gat en ’n nes in rots, maar geen bene nie. Watter soort fossiel is dit?', 'A geologist finds a burrow and nest in rock, but no bones. Which kind of fossil is it?'], ['Spoorfossiel', 'Trace fossil'], [['Liggaamsfossiel', 'Body fossil'], ['Plantfossiel', 'Plant fossil'], ['Kristalfossiel', 'Crystal fossil']], ['Dit wys wat die dier gedoen het.', 'It shows what the animal did.']),
    q(4, ['Hoekom is die meeste dooie diere NIE fossiele nie?', 'Why are most dead animals NOT fossils?'], ['Hulle word opgevreet of verrot voordat hulle bedek word', 'They are eaten or rot before they are covered'], [['Dooie diere word altyd deur die son of deur brande verbrand en verwoes', 'Dead animals are always burned up by the Sun or by fires'], ['Fossiele vorm net in woestyne', 'Fossils only form in deserts'], ['Hulle vorm net uit plante', 'They only form from plants']], ['Fossielvorming is baie skaars.', 'Fossil formation is very rare.']),
    q(5, ['Wetenskaplikes vind ’n skulp in laag 1, ’n vis in laag 2, ’n varing in laag 3 (laag 1 is bo). Hoe lank gelede het die varing teenoor die skulp geleef?', 'Scientists find a shell in layer 1, a fish in layer 2, a fern in layer 3 (layer 1 is on top). When did the fern live compared with the shell?'], ['Verder terug in die tyd as die skulp', 'Further back in time than the shell'], [['Meer onlangs as die skulp', 'More recently than the shell'], ['Presies tegelyk met die skulp', 'Exactly at the same time as the shell'], ['Dit kan met geen moontlikheid gesê word nie', 'It cannot be said']], ['Laag 3 is ouer.', 'Layer 3 is older.']),
    q(5, ['Waarom help dit ’n wetenskaplike dat ’n fossiel soos ’n lewende dier lyk?', 'Why does it help a scientist that a fossil looks like a living animal?'], ['Sy kan van die lewende dier se gedrag aflei hoe die antieke een geleef het', 'She can infer from the living animal how the ancient one lived'], [['Dit bewys dat niks op die hele Aarde ooit uitgesterf het of verdwyn het nie', 'It proves that nothing at all ever died out on the whole Earth long ago'], ['Dit maak die fossiel makliker om te breek', 'It makes the fossil easier to break'], ['Dit beteken die fossiel is jonger as ’n week', 'It means the fossil is younger than a week']], ['Vergelyking met lewende dinge gee leidrade.', 'Comparing with living things gives clues.']),
    q(5, ['’n Leerder wil ’n mooi fossiel huis toe neem. Wat is die beste raad?', 'A learner wants to take a nice fossil home. What is the best advice?'], ['Laat dit lê, neem ’n foto en meld dit by ’n museum', 'Leave it, take a photo and report it to a museum'], [['Breek dit stadig af en neem dit saam', 'Slowly break it off and take it with you'], ['Verkoop dit gou aan die eerste toeris wat jy raakloop', 'Sell it quickly to the very first tourist that you happen to see'], ['Gooi dit in ’n rivier', 'Throw it in a river']], ['Fossiele is beskerm.', 'Fossils are protected.']),
  ],
};

export const UNITS_EARTH30: Unit[] = [U1, U2, U3, U4];
