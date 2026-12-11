// Life skills for ages 6–8, units 21–30 of the Foundation Phase outline (plants, water, soil, sky, animals, night).
import { B, type Ask, type Diagram, type Page, type Unit } from './kit';

type T = [string, string];
const t = (s: string) => {
  const [af, en] = s.split('|');
  return B(af.trim(), en.trim());
};
const pg = (title: string, text: string, pic?: string, fun?: string, diagram?: Diagram): Page => ({
  title: t(title), text: t(text), ...(pic ? { pic } : {}), ...(diagram ? { diagram } : {}), ...(fun ? { fun: t(fun) } : {}),
});
const Q = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  q: t(q), a: t(a), wrong: [t(w[0]), t(w[1]), t(w[2])], why: t(why), hard, ...(pic ? { pic } : {}),
});
const part = (id: string, x: number, y: number, name: T, info: T) => ({ id, x, y, name: B(name[0], name[1]), info: B(info[0], info[1]) });

const PLANT: Diagram = {
  svg:
    '<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>' +
    '<rect x="0" y="205" width="400" height="95" fill="#c9a27a" stroke="#333" stroke-width="2"/>' +
    '<path d="M200 206 C196 235 180 250 160 275 M200 206 C202 240 214 255 230 280 M200 206 L200 285 M200 220 C185 228 172 232 150 232 M200 225 C215 230 232 234 250 232" fill="none" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="194" y="92" width="12" height="116" rx="4" fill="#8fd16b" stroke="#333" stroke-width="2"/>' +
    '<ellipse cx="148" cy="150" rx="44" ry="18" transform="rotate(-25 148 150)" fill="#a8e08a" stroke="#333" stroke-width="2"/>' +
    '<ellipse cx="252" cy="130" rx="44" ry="18" transform="rotate(25 252 130)" fill="#a8e08a" stroke="#333" stroke-width="2"/>' +
    '<g fill="#f7b6cf" stroke="#333" stroke-width="2"><circle cx="200" cy="52" r="15"/><circle cx="222" cy="68" r="15"/><circle cx="178" cy="68" r="15"/><circle cx="214" cy="92" r="15"/><circle cx="186" cy="92" r="15"/></g>' +
    '<circle cx="200" cy="75" r="13" fill="#ffd95a" stroke="#333" stroke-width="2"/>' +
    '<circle cx="340" cy="45" r="24" fill="#ffe27a" stroke="#333" stroke-width="2"/>',
  parts: [
    part('flower', 200, 75, ['Blom', 'Flower'], ['Die blom maak vrugte met sade.', 'The flower makes fruit with seeds.']),
    part('leaf', 130, 160, ['Blaar', 'Leaf'], ['Die blare vang sonlig.', 'The leaves catch sunlight.']),
    part('stem', 200, 160, ['Stam', 'Stem'], ['Die stam hou die plant regop en dra water op.', 'The stem holds the plant up and carries water.']),
    part('root', 200, 262, ['Wortels', 'Roots'], ['Wortels drink water uit die grond.', 'Roots drink water from the soil.']),
  ],
};

const SOIL: Diagram = {
  svg:
    '<rect x="0" y="0" width="400" height="300" fill="#e6f4fb"/>' +
    '<rect x="0" y="70" width="400" height="230" fill="#8a6a4a" stroke="#333" stroke-width="2"/>' +
    '<rect x="0" y="70" width="400" height="80" fill="#6b4a2f" stroke="#333" stroke-width="2"/>' +
    '<rect x="0" y="62" width="400" height="14" fill="#7ccf64" stroke="#333" stroke-width="2"/>' +
    '<path d="M70 62 L70 20 M64 40 L52 28 M76 36 L90 24" stroke="#4f9a3b" stroke-width="6" stroke-linecap="round" fill="none"/>' +
    '<path d="M70 76 C66 100 56 115 48 135 M70 76 C74 100 84 112 94 132" fill="none" stroke="#e8d3b0" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M180 105 C200 85 225 125 250 100 C270 85 285 110 300 98" fill="none" stroke="#f08e8e" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M180 105 C200 85 225 125 250 100 C270 85 285 110 300 98" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>' +
    '<g fill="#b8b8b8" stroke="#333" stroke-width="2"><ellipse cx="90" cy="215" rx="26" ry="16"/><ellipse cx="200" cy="245" rx="34" ry="20"/><ellipse cx="320" cy="205" rx="28" ry="17"/><ellipse cx="290" cy="265" rx="20" ry="12"/></g>' +
    '<g fill="#4a3220"><circle cx="130" cy="180" r="3"/><circle cx="220" cy="190" r="3"/><circle cx="350" cy="170" r="3"/><circle cx="40" cy="260" r="3"/><circle cx="150" cy="140" r="3"/></g>',
  parts: [
    part('plant', 70, 36, ['Plant', 'Plant'], ['Die wortels van die plant groei in die grond.', 'The roots of the plant grow in the soil.']),
    part('topsoil', 340, 112, ['Donker grond bo', 'Dark soil on top'], ['Hier is die beste grond vir plante.', 'This is the best soil for plants.']),
    part('worm', 215, 100, ['Erdwurm', 'Earthworm'], ['Erdwurms maak die grond los.', 'Earthworms make the soil loose.']),
    part('stones', 200, 245, ['Klippe', 'Stones'], ['Dieper af is daar baie klippe.', 'Deeper down there are many stones.']),
  ],
};

const moon = (cx: number, kind: 'new' | 'crescent' | 'half' | 'full') => {
  const r = 36;
  const base = `<circle cx="${cx}" cy="150" r="${r}" fill="#4b5578" stroke="#333" stroke-width="2"/>`;
  if (kind === 'new') return base;
  if (kind === 'full') return `<circle cx="${cx}" cy="150" r="${r}" fill="#fff3b0" stroke="#333" stroke-width="2"/>`;
  const rx = kind === 'half' ? 0.01 : 27;
  return base + `<path d="M${cx} ${150 - r} A${r} ${r} 0 0 1 ${cx} ${150 + r} A${rx} ${r} 0 0 0 ${cx} ${150 - r}Z" fill="#fff3b0" stroke="#333" stroke-width="2"/>`;
};
const MOON: Diagram = {
  svg:
    '<rect x="0" y="0" width="400" height="300" fill="#1f2a4d"/>' +
    '<g fill="#fff6c0"><circle cx="30" cy="40" r="3"/><circle cx="130" cy="60" r="2"/><circle cx="250" cy="35" r="3"/><circle cx="360" cy="70" r="2"/><circle cx="60" cy="250" r="2"/><circle cx="200" cy="260" r="3"/><circle cx="330" cy="250" r="2"/></g>' +
    moon(55, 'new') + moon(150, 'crescent') + moon(250, 'half') + moon(345, 'full'),
  parts: [
    part('new', 55, 150, ['Nuwemaan', 'New moon'], ['Ons sien amper niks van die maan nie.', 'We can hardly see the moon.']),
    part('crescent', 160, 150, ['Sekelmaan', 'Thin moon'], ['Net \'n dun streep lig.', 'Just a thin strip of light.']),
    part('half', 255, 150, ['Halfmaan', 'Half moon'], ['Die helfte van die maan blink.', 'Half of the moon shines.']),
    part('full', 345, 150, ['Volmaan', 'Full moon'], ['Die hele maan is rond en helder.', 'The whole moon is round and bright.']),
  ],
};

const planet = (cx: number, r: number, fill: string) => `<circle cx="${cx}" cy="150" r="${r}" fill="${fill}" stroke="#333" stroke-width="2"/>`;
const PLANETS: Diagram = {
  svg:
    '<rect x="0" y="0" width="400" height="300" fill="#1f2a4d"/>' +
    '<g fill="#fff6c0"><circle cx="60" cy="40" r="2"/><circle cx="170" cy="260" r="2"/><circle cx="300" cy="45" r="2"/><circle cx="380" cy="250" r="2"/><circle cx="120" cy="250" r="2"/></g>' +
    planet(-10, 62, '#ffc94a') + planet(88, 5, '#c9b9a8') + planet(112, 8, '#f0d8a0') + planet(140, 9, '#6fb4ee') + planet(166, 7, '#e8805a') +
    planet(208, 27, '#e8c9a0') + '<ellipse cx="270" cy="150" rx="38" ry="9" fill="none" stroke="#e8d7a0" stroke-width="4"/>' + planet(270, 20, '#f1dfaa') +
    planet(325, 13, '#a8dfe6') + planet(365, 12, '#6f8fe8'),
  parts: [
    part('sun', 25, 150, ['Son', 'Sun'], ['Die son is \'n ster. Die planete wentel om die son.', 'The sun is a star. The planets go around the sun.']),
    part('earth', 140, 150, ['Aarde', 'Earth'], ['Ons woon op die planeet Aarde.', 'We live on the planet Earth.']),
    part('jupiter', 208, 150, ['Jupiter', 'Jupiter'], ['Jupiter is die grootste planeet.', 'Jupiter is the biggest planet.']),
    part('saturn', 270, 150, ['Saturnus', 'Saturn'], ['Saturnus het pragtige ringe.', 'Saturn has beautiful rings.']),
    part('neptune', 365, 150, ['Neptunus', 'Neptune'], ['Neptunus is die verste planeet van die son.', 'Neptune is the planet farthest from the sun.']),
  ],
};

const BUTTERFLY: Diagram = {
  svg:
    '<rect x="0" y="0" width="400" height="300" fill="#eaf6e0"/>' +
    '<g fill="none" stroke="#333" stroke-width="3"><path d="M150 70 L250 70"/><path d="M240 62 L252 70 L240 78"/><path d="M330 105 L330 190"/><path d="M322 180 L330 192 L338 180"/><path d="M250 235 L150 235"/><path d="M160 227 L148 235 L160 243"/><path d="M70 190 L70 105"/><path d="M62 115 L70 103 L78 115"/></g>' +
    '<ellipse cx="70" cy="62" rx="14" ry="18" fill="#fffbe8" stroke="#333" stroke-width="2"/>' +
    '<g fill="#8fd16b" stroke="#333" stroke-width="2"><circle cx="300" cy="62" r="11"/><circle cx="322" cy="64" r="11"/><circle cx="344" cy="62" r="11"/><circle cx="366" cy="64" r="11"/></g>' +
    '<ellipse cx="330" cy="238" rx="16" ry="30" fill="#c9a574" stroke="#333" stroke-width="2"/>' +
    '<g stroke="#333" stroke-width="2"><ellipse cx="55" cy="238" rx="24" ry="30" fill="#f7a8c6"/><ellipse cx="95" cy="238" rx="24" ry="30" fill="#f7a8c6"/><rect x="71" y="210" width="8" height="56" rx="4" fill="#5a4030"/></g>',
  parts: [
    part('egg', 70, 62, ['Eier', 'Egg'], ['Die ma-skoenlapper lê klein eiertjies op \'n blaar.', 'The mother butterfly lays tiny eggs on a leaf.']),
    part('caterpillar', 333, 62, ['Ruspe', 'Caterpillar'], ['Die ruspe eet blare en word groot.', 'The caterpillar eats leaves and grows big.']),
    part('chrysalis', 330, 238, ['Papie', 'Chrysalis'], ['In die papie verander die ruspe.', 'Inside the chrysalis the caterpillar changes.']),
    part('butterfly', 75, 238, ['Skoenlapper', 'Butterfly'], ['Die skoenlapper kom uit en vlieg weg.', 'The butterfly comes out and flies away.']),
  ],
};

// ---------------------------------------------------------------------------------------------
const plants: Unit = {
  id: 'life-g-plants-seeds', title: B('Plante en sade', 'Plants and seeds'), blurb: B('Hoe groei \'n plant uit \'n saadjie?', 'How does a plant grow from a little seed?'),
  pic: 'seedling', ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Plants and seeds' }],
  pages: [
    pg('Plante help ons|Plants help us', 'Plante gee ons kos en skadu. Voëls maak neste in bome.|Plants give us food and shade. Birds build nests in trees.', 'deciduous-tree', 'Die grootste boom is meer as honderd jaar oud.|Some trees are more than a hundred years old.'),
    pg('Die dele van \'n plant|The parts of a plant', 'Wortels, stam, blare en blom. Tik op die dele!|Roots, stem, leaves and flower. Tap the parts!', undefined, undefined, PLANT),
    pg('Sade|Seeds', '\'n Saad het water, grond en son nodig. Dan groei \'n nuwe plant.|A seed needs water, soil and sun. Then a new plant grows.', 'seedling', 'Eers kom daar \'n wortel uit die boontjie.|A bean grows a root first.'),
  ],
  asks: [
    Q(1, 'Watter deel is onder die grond?|Which part is under the ground?', 'Wortels|Roots', ['Blare|Leaves', 'Blom|Flower', 'Vrug|Fruit'], 'Wortels groei in die grond.|Roots grow in the soil.'),
    Q(1, 'Watter deel vang sonlig?|Which part catches sunlight?', 'Blare|Leaves', ['Wortels|Roots', 'Sade|Seeds', 'Grond|Soil'], 'Blare vang die sonlig.|Leaves catch the sunlight.'),
    Q(1, 'Waarvandaan kom sade?|Where do seeds come from?', '\'n Plant|A plant', ['Klippe|Rocks', 'Die see|The sea', 'Wolke|Clouds'], 'Plante maak sade.|Plants make seeds.', 'seedling'),
    Q(1, 'Wat het \'n saad nodig?|What does a seed need?', 'Water en son|Water and sun', ['Lekkers en sap|Sweets and juice', 'Plastiek en klip|Plastic and stone', 'Duisternis|Darkness'], 'Sade het water, grond en son nodig.|Seeds need water, soil and sun.'),
    Q(2, 'Watter deel van slaai eet ons?|Which part of lettuce do we eat?', 'Die blare|The leaves', ['Die wortels|The roots', 'Die blomme|The flowers', 'Die sade|The seeds'], 'Slaai is blare.|Lettuce is leaves.', 'leafy-green'),
    Q(2, 'Watter deel van \'n wortel eet ons?|Which part of a carrot do we eat?', 'Die wortel|The root', ['Die blaar|The leaf', 'Die blom|The flower', 'Die saad|The seed'], '\'n Geelwortel is \'n wortel.|A carrot is a root.', 'carrot'),
    Q(2, 'Wat kom eerste uit \'n boontjie?|What comes out of a bean first?', '\'n Wortel|A root', ['\'n Blom|A flower', '\'n Vrug|A fruit', '\'n Blaar|A leaf'], 'Die wortel kom eerste.|The root comes first.'),
    Q(2, 'Wat gee \'n boom aan voëls?|What does a tree give birds?', '\'n Huis|A home', ['Geld|Money', '\'n Motor|A car', '\'n Foon|A phone'], 'Voëls bou neste in bome.|Birds build nests in trees.', 'bird'),
    Q(2, 'Watter een is \'n saad?|Which one is a seed?', '\'n Boontjie|A bean', ['\'n Klippie|A pebble', '\'n Knoop|A button', '\'n Muntstuk|A coin'], '\'n Boontjie is \'n saad.|A bean is a seed.'),
    Q(3, 'Waar plant jy \'n boontjie?|Where do you plant a bean?', 'In grond in die son|In soil in the sun', ['In \'n laai|In a drawer', 'Op \'n klip|On a rock', 'In \'n donker kas|In a dark cupboard'], 'Dit het grond, water en son nodig.|It needs soil, water and sun.'),
    Q(3, 'Wat doen die stam?|What does the stem do?', 'Hou die plant regop|Holds the plant up', ['Maak sade|Makes seeds', 'Vang insekte|Catches insects', 'Maak skadu net|Only makes shade'], 'Die stam dra ook water op.|The stem also carries water up.'),
    Q(3, '\'n Tamatie het uit watter deel gegroei?|A tomato grew from which part?', '\'n Blom|A flower', ['\'n Lang wortel|A long root', '\'n Groen blaar|A green leaf', '\'n Stam|A stem'], 'Die blom maak die vrug.|The flower makes the fruit.', 'tomato'),
    Q(3, 'Wat is dieselfde by \'n kaktus en \'n boom?|What is the same for a cactus and a tree?', 'Albei het water nodig|Both need water', ['Albei is hoog|Both are tall', 'Albei het groot blare|Both have big leaves', 'Albei het rooi blomme|Both have red flowers'], 'Alle plante het water nodig.|All plants need water.', 'cactus'),
    Q(3, 'Die wortels kry geen water nie. Wat gebeur?|The roots get no water. What happens?', 'Die plant verwelk|The plant wilts', ['Dit word langer|It grows taller', 'Dit maak meer sade|It makes more seeds', 'Dit kry groter blare|It gets bigger leaves'], 'Sonder water vrek plante.|Without water plants die.'),
    Q(4, '\'n Tamatieplant maak geen blomme nie. Wat gebeur?|A tomato plant makes no flowers. What happens?', 'Geen tamaties groei nie|No tomatoes grow', ['Wortels word groter|The roots get bigger', 'Tamaties groei onder die grond|Tomatoes grow underground', 'Blare word tamaties|Leaves turn into tomatoes'], 'Tamaties groei uit blomme.|Tomatoes grow from flowers.'),
    Q(4, 'Twee boontjies: een kry water en son, een net son. Watter groei?|Two beans: one gets water and sun, one only sun. Which grows?', 'Die een met water|The one with water', ['Die een met net son|The one with only sun', 'Albei dieselfde|Both the same', 'Nie een nie|Neither'], 'Sade het water nodig.|Seeds need water.'),
    Q(4, '\'n Voël bou \'n nes in \'n boom. Wat gee die boom?|A bird builds a nest in a tree. What does the tree give?', 'Skuiling|Shelter', ['Sade maak|Making seeds', 'Water drink|Drinking', 'Wortels groei|Growing roots'], 'Bome is huise vir diere.|Trees are homes for animals.', 'nest-with-eggs'),
    Q(5, '\'n Plant het geen blare nie. Wat is die probleem?|A plant has no leaves. What is the problem?', 'Dit kan nie sonlig vang nie|It cannot catch sunlight', ['Dit kan nie water drink nie|It cannot drink water', 'Dit kan nie regop staan nie|It cannot stand up', 'Dit kan nie wortels maak nie|It cannot make roots'], 'Blare vang sonlig vir die plant.|Leaves catch sunlight for the plant.'),
  ],
};

const water: Unit = {
  id: 'life-g-water', title: B('Water', 'Water'), blurb: B('Hoekom is skoon water so kosbaar?', 'Why is clean water so precious?'),
  pic: 'droplet', ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Water' }],
  pages: [
    pg('Ons gebruik water|We use water', 'Ons drink water. Ons was daarmee en maak kos. Plante drink ook water.|We drink water. We wash with it and cook food. Plants drink water too.', 'droplet'),
    pg('Moenie water mors nie|Do not waste water', 'Draai die kraan toe. Gebruik \'n emmer. Dit spaar water.|Close the tap. Use a bucket. This saves water.', 'potable-water', 'Een drupkraan mors baie liter in \'n jaar.|One dripping tap wastes many litres in a year.'),
    pg('Skoon water|Clean water', 'Water kom van riviere, damme, reën en boorgate. Vuil water maak siek. Kook dit of sif dit.|Water comes from rivers, dams, rain and boreholes. Dirty water makes us sick. Boil it or filter it.', 'teapot'),
  ],
  asks: [
    Q(1, 'Waarvoor gebruik ons water?|What do we use water for?', 'Drink en was|Drinking and washing', ['Net speel|Only playing', 'Net slaap|Only sleeping', 'Net sing|Only singing'], 'Ons het water elke dag nodig.|We need water every day.', 'droplet'),
    Q(1, 'Wat drink plante?|What do plants drink?', 'Water|Water', ['Melk|Milk', 'Koeldrank|Cold drink', 'Sap|Juice'], 'Plante het water nodig om te groei.|Plants need water to grow.', 'seedling'),
    Q(1, 'Wat moet jy met \'n drupkraan doen?|What must you do with a dripping tap?', 'Toedraai|Close it', ['Oopmaak|Open it wide', 'Dit laat drup|Let it drip', 'Daarin speel|Play in it'], 'Dan mors ons nie water nie.|Then we do not waste water.', 'potable-water'),
    Q(1, 'Wat maak vuil water met ons?|What does dirty water do to us?', 'Dit maak ons siek|It makes us sick', ['Dit maak ons sterk|It makes us strong', 'Dit maak ons groter|It makes us taller', 'Dit maak ons slim|It makes us clever'], 'Vuil water het kieme.|Dirty water has germs.'),
    Q(2, 'Watter een mors water?|Which one wastes water?', 'Kraan laat loop|Leaving a tap running', ['Emmer gebruik|Using a bucket', 'Kraan toedraai|Closing the tap', 'Kort stort|A short shower'], 'Water loop weg vir niks.|The water runs away for nothing.'),
    Q(2, 'Hoe maak ons vuil water veilig?|How do we make dirty water safe?', 'Kook dit|Boil it', ['Vries dit|Freeze it', 'Verf dit|Paint it', 'Skud dit|Shake it'], 'Kook maak kieme dood.|Boiling kills germs.', 'teapot'),
    Q(2, 'Waarvandaan kom water in \'n kraan?|Where does tap water come from?', '\'n Dam|A dam', ['\'n Winkel|A shop', '\'n Boom|A tree', '\'n Wolk net|Only a cloud'], 'Dams en riviere gee ons water.|Dams and rivers give us water.'),
    Q(2, 'In watter houer bewaar ons skoon water?|What do we keep clean water in?', 'In \'n skoon toe blik|A clean closed tin', ['In \'n vuil oop emmer|A dirty open bucket', 'In \'n oop sloot buite|An open ditch outside', 'In \'n ou verroeste blik|An old rusty tin can'], 'Toe, skoon houers hou water veilig.|Closed, clean containers keep water safe.'),
    Q(2, 'Wat spaar water?|What saves water?', '\'n Kort stort|A short shower', ['\'n Lang bad|A long bath', 'Kraan oop laat|Leaving the tap open', 'Slang speel|Playing with the hosepipe'], 'Minder water word gebruik.|Less water is used.'),
    Q(3, 'Jy borsel jou tande. Wanneer draai jy die kraan toe?|You brush your teeth. When do you close the tap?', 'Terwyl ek borsel|While I brush', ['Nooit|Never', 'Nadat ek klaar is|Only when I am finished', 'Wanneer ma kom kyk|When Mom looks'], 'Water loop anders vir niks weg.|Otherwise water runs away for nothing.'),
    Q(3, 'Waar kom reënwater vandaan?|Where does rain water come from?', 'Wolke|Clouds', ['Klippe|Stones', 'Die son|The sun', 'Die wind net|Only the wind'], 'Reën val uit wolke.|Rain falls from clouds.', 'cloud-with-rain'),
    Q(3, 'Die water in die sloot is bruin. Wat doen jy?|The ditch water is brown. What do you do?', 'Drink dit nie|Do not drink it', ['Drink dit vinnig|Drink it quickly', 'Gee dit vir die baba|Give it to the baby', 'Kook dit nie|Do not boil it'], 'Bruin water kan jou siek maak.|Brown water can make you sick.'),
    Q(3, 'Hoe kan ons water by die skool spaar?|How can we save water at school?', 'Krane toedraai|Close the taps', ['Krane oop laat|Leave taps open', 'Meer speel in die water|Play in the water more', 'Emmers omgooi|Tip over the buckets'], 'Ons gebruik net wat ons nodig het.|We use only what we need.'),
    Q(3, 'Watter een is \'n bron van water?|Which one is a source of water?', '\'n Rivier|A river', ['\'n Pad|A road', '\'n Muur|A wall', '\'n Stoel|A chair'], '\'n Rivier is \'n waterbron.|A river is a source of water.', 'water-wave'),
    Q(4, 'Daar is geen krane nie. Hoe kry jy skoon drinkwater?|There are no taps. How do you get clean drinking water?', 'Kook rivierwater|Boil river water', ['Drink dit sommer|Just drink it', 'Voeg sand by|Add sand', 'Laat dit warm word net|Only let it get warm'], 'Kook maak kieme dood.|Boiling kills germs.'),
    Q(4, 'Ma was klere met \'n emmer. Hoekom is dit goed?|Mom washes clothes with a bucket. Why is it good?', 'Dit gebruik minder water|It uses less water', ['Dit gebruik meer water|It uses more water', 'Dit maak water vuil|It makes water dirty', 'Dit is vinniger|It is faster'], 'Jy gebruik net wat jy nodig het.|You use only what you need.', 'bucket'),
    Q(4, 'Een kraan drup en een is toe. Watter mors water?|One tap drips and one is closed. Which wastes water?', 'Die drupkraan|The dripping one', ['Die toe kraan|The closed one', 'Albei dieselfde|Both the same', 'Nie een nie|Neither'], 'Drupkrane mors elke dag water.|Dripping taps waste water every day.'),
    Q(5, 'Water in \'n dam is kraakhelder. Is dit seker veilig?|Dam water looks crystal clear. Is it surely safe?', 'Nee, kieme sien ons nie|No, we cannot see germs', ['Ja, helder is altyd veilig|Yes, clear is always safe', 'Ja, as dit koud is|Yes, if it is cold', 'Nee, net soutwater is vuil|No, only salty water is dirty'], 'Kieme is te klein om te sien.|Germs are too small to see.'),
  ],
};

const soil: Unit = {
  id: 'life-g-soil', title: B('Grond', 'Soil'), blurb: B('Wie woon onder ons voete?', 'Who lives under our feet?'),
  pic: 'world-map', ages: ['6-8'],
  caps: [{ grade: 2, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Soil' }],
  pages: [
    pg('Soorte grond|Kinds of soil', 'Grond is bruin, rooi, swart of geel. Sand voel rof. Klei voel klewerig.|Soil can be brown, red, black or yellow. Sand feels rough. Clay feels sticky.', 'rock', 'Die Karoo het baie rooi grond.|The Karoo has a lot of red soil.'),
    pg('Diere in die grond|Animals in the soil', 'Erdwurms, miere en mulle woon in die grond. Erdwurms maak die grond los.|Earthworms, ants and moles live in the soil. Earthworms make the soil loose.', 'worm', undefined, SOIL),
    pg('Plante en grond|Plants and soil', 'Plante groei in goeie grond. Ons kan groente in \'n tuin kweek.|Plants grow in good soil. We can grow vegetables in a garden.', 'carrot'),
  ],
  asks: [
    Q(1, 'Watter dier woon in die grond?|Which animal lives in the soil?', 'Erdwurm|Earthworm', ['Vis|Fish', 'Arend|Eagle', 'Kameelperd|Giraffe'], 'Erdwurms woon in grond.|Earthworms live in soil.', 'worm'),
    Q(1, 'Wat groei in grond?|What grows in soil?', 'Plante|Plants', ['Skoene|Shoes', 'Stoele|Chairs', 'Foon|Phones'], 'Plante het grond nodig.|Plants need soil.', 'seedling'),
    Q(1, 'Hoe voel sand?|How does sand feel?', 'Rof|Rough', ['Klewerig|Sticky', 'Nat|Wet', 'Sag soos wol|Soft like wool'], 'Sand het growwe korreltjies.|Sand has coarse grains.'),
    Q(1, 'Watter kleur kan grond wees?|Which colour can soil be?', 'Rooi|Red', ['Pienk|Pink', 'Blou|Blue', 'Pers|Purple'], 'Daar is rooi grond in die Karoo.|There is red soil in the Karoo.'),
    Q(2, 'Wat voel klewerig?|Which soil feels sticky?', 'Klei|Clay', ['Sand|Sand', 'Klip|Stone', 'Gras|Grass'], 'Klei is klewerig as dit nat is.|Clay is sticky when wet.'),
    Q(2, 'Wat maak die grond los?|What makes the soil loose?', 'Erdwurms|Earthworms', ['Klippe en rotse|Stones and rocks', 'Motors|Cars', 'Rooi lig|Red light'], 'Hulle grawe gange.|They dig tunnels.'),
    Q(2, 'Watter diere woon onder die grond?|Which animals live underground?', 'Mulle|Moles', ['Valke|Falcons', 'Visse|Fish', 'Bobbejane|Baboons'], 'Mulle grawe in die grond.|Moles dig in the soil.'),
    Q(2, 'Hoekom kweek mense groente?|Why do people grow vegetables?', 'Vir kos|For food', ['Vir speelgoed|For toys', 'Vir klere|For clothes', 'Vir geraas|For noise'], 'Groente is gesonde kos.|Vegetables are healthy food.', 'tomato'),
    Q(2, 'Wat is \'n tuin?|What is a garden?', '\'n Plek vir plante|A place for plants', ['\'n Plek vir motors|A place for cars', '\'n Plek vir slaap|A place for sleeping', '\'n Plek vir winkels|A place for shops'], 'Plante groei in \'n tuin.|Plants grow in a garden.'),
    Q(3, 'Watter grond is goed vir plante?|Which soil is good for plants?', 'Donker, sagte grond|Dark, soft soil', ['Net harde klip|Only hard rock', 'Net droë sand|Only dry sand', 'Beton|Concrete'], 'Dit hou water en voedsel.|It holds water and food.'),
    Q(3, 'Jy sien gange in die grond. Wie het dit gemaak?|You see tunnels in the soil. Who made them?', 'Erdwurms of mulle|Earthworms or moles', ['Voëls wat in neste woon|Birds that live in nests', 'Visse|Fish', 'Die maan|The moon'], 'Hulle woon in die grond.|They live in the soil.'),
    Q(3, 'Waar sit ons die saad?|Where do we put the seed?', 'In die grond|In the soil', ['Op die dak|On the roof', 'In die lug|In the air', 'In \'n skoen|In a shoe'], 'Die wortels kry plek in die grond.|The roots find room in the soil.', 'seedling'),
    Q(3, 'Wie is langer: \'n erdwurm of \'n mier?|Which is longer: an earthworm or an ant?', 'Erdwurm|Earthworm', ['Mier|Ant', 'Albei dieselfde|Both the same', 'Albei is voëls|Both are birds'], 'Erdwurms is langer as miere.|Earthworms are longer than ants.', 'worm'),
    Q(4, 'Waarom is erdwurms goed vir die tuin?|Why are earthworms good for the garden?', 'Hulle maak grond los|They loosen the soil', ['Hulle eet die groente|They eat the vegetables', 'Hulle maak water vuil|They make water dirty', 'Hulle blaf|They bark'], 'Los grond laat wortels groei.|Loose soil lets roots grow.'),
    Q(4, 'Een pot het sand, een het donker grond. Waar groei die boontjie beter?|One pot has sand, one has dark soil. Where does a bean grow better?', 'In die donker grond|In the dark soil', ['In die sand|In the sand', 'Dieselfde in albei|The same in both', 'In nie een nie|In neither'], 'Donker grond hou water en voedsel.|Dark soil holds water and food.'),
    Q(4, 'Hoekom kweek ons eie groente?|Why grow our own vegetables?', 'Dit is vars en goedkoop|It is fresh and cheap', ['Dit is altyd groot|It is always big', 'Dit kos meer|It costs more', 'Dit is snoepgoed|It is sweets'], 'Jy eet wat jy self geplant het.|You eat what you planted.'),
    Q(4, 'Water loop deur sand vinnig. Wat gebeur met \'n plant in sand?|Water runs through sand fast. What happens to a plant in sand?', 'Dit kan dors word|It can get thirsty', ['Dit kry te veel water|It gets too much water', 'Dit word sterker|It gets stronger', 'Dit swem|It swims'], 'Sand hou min water.|Sand holds little water.'),
    Q(5, 'Die grond is hard soos klip. Wat kan die tuinier doen?|The soil is hard like rock. What can the gardener do?', 'Dit omspit en losmaak|Dig it and loosen it', ['Baie meer klippe indruk|Add a lot more stones', 'Alles toemaak|Cover everything', 'Dit laat staan|Leave it'], 'Wortels groei in los grond.|Roots grow in loose soil.'),
  ],
};

const sky: Unit = {
  id: 'life-g-night-sky', title: B('Die naghemel', 'The sky at night'), blurb: B('Wat sien jy as die son slaap?', 'What do you see when the sun goes to bed?'),
  pic: 'crescent-moon', ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: The sky at night' }],
  pages: [
    pg('Dag en nag|Day and night', 'Bedags skyn die son. In die nag sien ons die maan en sterre.|In the day the sun shines. At night we see the moon and stars.', 'milky-way', 'Kyk nooit reguit na die son nie!|Never look straight at the sun!'),
    pg('Sterre|Stars', '\'n Ster is \'n warm bal van vuur ver weg. Die son is ook \'n ster. Dit is net baie nader.|A star is a hot ball of fire far away. The sun is a star too. It is just much closer.', 'star', 'Sterre lyk klein, maar baie is groter as die son.|Stars look small, but many are bigger than the sun.'),
    pg('Die maan|The moon', 'Die maan is nie \'n ster nie. Dit weerkaats lig van die son. Die vorm verander elke nag \'n bietjie.|The moon is not a star. It reflects light from the sun. Its shape changes a little each night.', 'full-moon', 'Jy kan die maan soms bedags sien.|Sometimes you can see the moon in the day.', MOON),
  ],
  asks: [
    Q(1, 'Wat sien ons bedags?|What do we see in the day?', 'Die son|The sun', ['Net sterre|Only stars', 'Net die maan|Only the moon', 'Vuurwerke|Fireworks'], 'Die son skyn bedags.|The sun shines in the day.', 'sun'),
    Q(1, 'Wat sien ons in die nag?|What do we see at night?', 'Sterre|Stars', ['\'n Reënboog|A rainbow', 'Die son|The sun', 'Skadu\'s van wolke|Cloud shadows'], 'Sterre skyn in die nag.|Stars shine at night.', 'star'),
    Q(1, 'Watter een is \'n ster?|Which one is a star?', 'Die son|The sun', ['Die maan|The moon', 'Die aarde|The earth', '\'n Wolk|A cloud'], 'Die son is \'n ster.|The sun is a star.'),
    Q(1, 'Wat verander aan die maan?|What changes about the moon?', 'Sy vorm|Its shape', ['Sy naam|Its name', 'Sy reuk|Its smell', 'Sy gewig|Its weight'], 'Die maan lyk elke nag anders.|The moon looks different each night.'),
    Q(2, 'Is die maan \'n ster?|Is the moon a star?', 'Nee|No', ['Ja|Yes', 'Net bedags|Only in the day', 'Net in die winter|Only in winter'], 'Die maan het nie eie lig nie.|The moon has no light of its own.', 'full-moon'),
    Q(2, 'Wat is \'n ster?|What is a star?', 'Warm bal van vuur|A hot ball of fire', ['\'n Groot ronde klip|A big round rock', '\'n Groot elektriese lamp|A big electric lamp', 'Bal ys|A ball of ice'], 'Sterre is baie warm.|Stars are very hot.'),
    Q(2, 'Hoe lyk \'n volmaan?|What does a full moon look like?', 'Heel rond|Completely round', ['Soos \'n driehoek|Like a triangle', 'Soos \'n vierkant|Like a square', 'Soos \'n ster|Like a star'], '\'n Volmaan is rond en helder.|A full moon is round and bright.'),
    Q(2, 'Waarom kan ons die maan sien?|Why can we see the moon?', 'Dit weerkaats sonlig|It reflects sunlight', ['Dit is \'n baie helder ster|It is a very bright star', 'Dit is vuur|It is fire', 'Dit is \'n lamp|It is a lamp'], 'Die son beskyn die maan.|The sun shines on the moon.'),
    Q(2, 'Watter een is die helderste in die dag?|Which is brightest in the day?', 'Die son|The sun', ['Die maan|The moon', 'Sterre|Stars', '\'n Vuurvlieg|A firefly'], 'Die son is vir ons die naaste ster.|The sun is the closest star to us.'),
    Q(3, 'Waarom lyk die son groter as ander sterre?|Why does the sun look bigger than other stars?', 'Dit is nader|It is closer', ['Dit is koud|It is cold', 'Dit is nie \'n ster nie|It is not a star', 'Dit is nuwer|It is newer'], 'Ander sterre is baie ver.|Other stars are very far.'),
    Q(3, 'Kan jy die maan bedags sien?|Can you see the moon in the day?', 'Soms|Sometimes', ['Nooit ooit|Never ever', 'Net in die winter|Only in winter', 'Net by volmaan|Only at full moon'], 'Die maan is soms bedags sigbaar.|The moon is sometimes visible in the day.'),
    Q(3, 'Watter maanvorm is dun soos \'n sekel?|Which moon shape is thin like a sickle?', 'Sekelmaan|Thin moon', ['Volmaan|Full moon', 'Halfmaan|Half moon', 'Geen maan|No moon'], 'Net \'n dun streep lig.|Just a thin strip of light.', 'crescent-moon'),
    Q(3, 'Wat is veiliger om bedags te doen?|What is safe to do in the day?', 'Nie na die son kyk nie|Not look at the sun', ['Reguit na die son staar|Stare at the sun', 'Na die son kyk met die oë oop|Look at the sun with wide eyes', 'Sonbril uitgooi|Throw away sunglasses'], 'Die son is te helder vir jou oë.|The sun is too bright for your eyes.'),
    Q(3, 'Wat kom na die volmaan?|What comes after a full moon?', 'Dit word kleiner|It gets smaller', ['Dit word groen|It turns green', 'Dit val|It falls', 'Dit word \'n ster|It becomes a star'], 'Die maan verander elke nag.|The moon changes each night.'),
    Q(4, 'Die son is \'n ster. Hoekom is die ander sterre dan so klein?|The sun is a star. Why do other stars look so tiny?', 'Hulle is baie ver|They are very far', ['Hulle is klein klippies|They are small pebbles', 'Hulle is koud|They are cold', 'Hulle is naby|They are close'], 'Ver dinge lyk klein.|Far things look small.'),
    Q(4, 'Hoekom is die maan helder as dit nie ligte het nie?|Why is the moon bright when it has no lights?', 'Die son beskyn dit|The sun shines on it', ['Dit is \'n warm ster|It is a hot star', 'Dit het baie vuur|It has lots of fire', 'Dit het kersies|It has candles'], 'Die maan weerkaats sonlig.|The moon reflects sunlight.'),
    Q(4, 'Eers is die maan \'n halfmaan, later \'n volmaan. Wat het verander?|The moon was a half moon, later a full moon. What changed?', 'Meer van die maan blink|More of the moon shines', ['Dit het \'n ster geword|It became a star', 'Dit is \'n ander maan|It is a different moon', 'Dit het kleiner geword|It got smaller'], 'Die maanvorm verander stadig.|The moon shape changes slowly.'),
    Q(5, 'Die son en maan is albei bedags in die lug. Wat is anders?|The sun and moon are both in the day sky. What is different?', 'Die son het eie lig|The sun makes its own light', ['Die maan het eie lig|The moon makes its own light', 'Die son is koud|The sun is cold', 'Die maan is vuur|The moon is fire'], 'Net die son is \'n ster.|Only the sun is a star.'),
  ],
};

const space: Unit = {
  id: 'life-g-space', title: B('Ruimte', 'Space'), blurb: B('Wat is daar bo die wolke?', 'What is up above the clouds?'),
  pic: 'ringed-planet', ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Space' }],
  pages: [
    pg('Die aarde van ver|Earth from far away', 'Van ver af lyk die aarde blou en groen. Blou is die see. Wit is wolke.|From far away Earth looks blue and green. Blue is the sea. White is clouds.', 'globe-showing-europe-africa', 'Die aarde is die enigste planeet wat ons ken met lewe.|Earth is the only planet we know that has life.'),
    pg('Planete|Planets', '\'n Planeet is \'n groot bal wat om die son beweeg. Ons het agt planete. Ons woon op die Aarde.|A planet is a big ball that moves around the sun. There are eight planets. We live on Earth.', 'ringed-planet', 'Jupiter is groter as al die ander planete.|Jupiter is bigger than all the other planets.', PLANETS),
    pg('Teleskope en satelliete|Telescopes and satellites', '\'n Teleskoop wys verre dinge naby. SALT in Sutherland is groot. \'n Satelliet gaan om die aarde en stuur foto\'s en TV.|A telescope shows far things close. SALT in Sutherland is big. A satellite goes around Earth and sends photos and TV.', 'telescope', 'Suid-Afrika het een van die grootste teleskope.|South Africa has one of the biggest telescopes.'),
  ],
  asks: [
    Q(1, 'Op watter planeet woon ons?|Which planet do we live on?', 'Aarde|Earth', ['Mercurius|Mercury', 'Jupiter|Jupiter', 'Saturnus|Saturn'], 'Ons woon op die Aarde.|We live on Earth.', 'globe-showing-europe-africa'),
    Q(1, 'Watter kleur lyk die see van ver af?|What colour is the sea from far away?', 'Blou|Blue', ['Helderrooi|Bright red', 'Geel|Yellow', 'Swart|Black'], 'Die see lyk blou.|The sea looks blue.'),
    Q(1, 'Wat doen \'n teleskoop?|What does a telescope do?', 'Wys verre dinge naby|Shows far things close', ['Maak kos baie vinnig warm|Heats food very quickly', 'Speel musiek|Plays music', 'Meet reën|Measures rain'], '\'n Teleskoop help ons sterre sien.|A telescope helps us see stars.', 'telescope'),
    Q(1, 'Wat neem ruimtevaarders ruimte toe?|What carries astronauts into space?', '\'n Vuurpyl|A rocket', ['\'n Trein|A train', '\'n Taxi|A taxi', '\'n Fiets|A bicycle'], '\'n Vuurpyl neem ruimtevaarders ruimte toe.|A rocket takes astronauts to space.', 'rocket'),
    Q(2, 'Wat is wit op die aarde van ver?|What is white on Earth from far away?', 'Wolke|Clouds', ['Bome|Trees', 'Die see|The sea', 'Grond|Soil'], 'Wolke lyk wit.|Clouds look white.'),
    Q(2, 'Hoeveel planete het ons?|How many planets are there?', 'Agt|Eight', ['Net een|Only one', 'Twintig|Twenty', 'Honderd|A hundred'], 'Daar is agt planete.|There are eight planets.'),
    Q(2, 'Waar beweeg planete rond?|What do planets move around?', 'Die son|The sun', ['Die maan|The moon', 'Die wind|The wind', '\'n Wolk|A cloud'], 'Planete gaan om die son.|Planets go around the sun.', 'sun'),
    Q(2, 'Watter planeet het ringe?|Which planet has rings?', 'Saturnus|Saturn', ['Aarde|Earth', 'Mars|Mars', 'Venus|Venus'], 'Saturnus het mooi ringe.|Saturn has beautiful rings.', 'ringed-planet'),
    Q(2, 'Waar is die groot teleskoop SALT?|Where is the big telescope SALT?', 'Sutherland|Sutherland', ['Kaapstad|Cape Town', 'Kruger|Kruger', 'Durban|Durban'], 'SALT is in Sutherland in die Karoo.|SALT is in Sutherland in the Karoo.'),
    Q(3, 'Wat stuur \'n satelliet?|What does a satellite send?', 'Foto\'s en TV|Photos and TV', ['Pizza|Pizza', 'Koeldrank|Cold drink', 'Briewe op papier|Paper letters'], 'Satelliete stuur seine na die aarde.|Satellites send signals to Earth.', 'satellite'),
    Q(3, 'Watter planeet is die grootste?|Which planet is the biggest?', 'Jupiter|Jupiter', ['Aarde|Earth', 'Mars|Mars', 'Mercurius|Mercury'], 'Jupiter is reusagtig.|Jupiter is giant.'),
    Q(3, 'Is die son \'n planeet?|Is the sun a planet?', 'Nee, \'n ster|No, a star', ['Ja|Yes', 'Nee, \'n maan|No, a moon', 'Ja, \'n kleintjie|Yes, a small one'], 'Die son is \'n ster.|The sun is a star.'),
    Q(3, 'Watter planeet is die verste van die son?|Which planet is farthest from the sun?', 'Neptunus|Neptune', ['Mercurius|Mercury', 'Saturnus|Saturn', 'Venus|Venus'], 'Neptunus is die verste.|Neptune is the farthest.'),
    Q(3, 'Wat help ons om sterre te sien?|What helps us see stars better?', '\'n Teleskoop|A telescope', ['\'n Houtlepel|A wooden spoon', '\'n Liniaal|A ruler', '\'n Kameelperd|A giraffe'], '\'n Teleskoop maak sterre helderder.|A telescope makes stars brighter.'),
    Q(4, 'Waarom het ons satelliete?|Why do we have satellites?', 'Om seine te stuur|To send signals', ['Om in die see te swem|To swim in the sea', 'Om te eet|To eat', 'Om reën te maak|To make rain'], 'Hulle stuur TV en weerfoto\'s.|They send TV and weather photos.'),
    Q(4, 'Neptunus is verder as Mars. Watter een is nader aan die son?|Neptune is farther than Mars. Which is closer to the sun?', 'Mars|Mars', ['Neptunus|Neptune', 'Albei dieselfde|Both the same', 'Nie een nie|Neither'], 'Mars is nader as Neptunus.|Mars is closer than Neptune.'),
    Q(4, 'Waarom staan SALT in die droë Karoo?|Why is SALT in the dry Karoo?', 'Die lug is skoon en donker|The sky is clear and dark', ['Dit is nader aan die winkel|It is near the shop', 'Daar is baie wolke|There are many clouds', 'Daar is baie ligte|There are many lights'], 'Skoon, donker lug wys sterre.|Clear dark skies show stars.'),
    Q(5, 'Daar is agt planete. Wat is daar meer van?|There are eight planets. Which are there more of?', 'Sterre|Stars', ['Planete|Planets', 'Ewe baie|The same number', 'Net maans|Only moons'], 'Daar is ontelbaar baie sterre.|There are countless stars.'),
  ],
};

const pets: Unit = {
  id: 'life-g-pets-helpers', title: B('Troeteldiere en diere wat help', 'Pets and animals that help'), blurb: B('Diere versorg ons, en ons versorg hulle.', 'Animals care for us, and we care for them.'),
  pic: 'dog-face', ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'Life Skills', topic: 'Beginning Knowledge: Pets' }, { grade: 3, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Animals and creatures that help us' }],
  pages: [
    pg('Versorg \'n troeteldier|Caring for a pet', '\'n Troeteldier het kos, water en \'n veilige plek nodig. Hou dit skoon. Moenie dit terg nie.|A pet needs food, water and a safe place. Keep it clean. Do not tease it.', 'dog-face', 'Los nooit \'n dier in \'n warm motor nie.|Never leave an animal in a hot car.'),
    pg('Diere gee ons dinge|Animals give us things', 'Bye gee heuning. Henne gee eiers. Koeie gee melk. Skape gee wol.|Bees give honey. Hens give eggs. Cows give milk. Sheep give wool.', 'honeybee'),
    pg('Diere wat werk|Animals that work', '\'n Gidshond help \'n blinde mens. Donkies dra vrag. Perde trek karre.|A guide dog helps a blind person. Donkeys carry loads. Horses pull carts.', 'guide-dog', 'Speurhonde ruik baie goed.|Sniffer dogs have a great sense of smell.'),
  ],
  asks: [
    Q(1, 'Watter dier gee ons wol?|Which animal gives us wool?', 'Skaap|Sheep', ['Perd|Horse', 'Eend|Duck', 'By|Bee'], 'Wol kom van skape.|Wool comes from sheep.', 'ewe'),
    Q(1, 'Wat gee \'n hen ons?|What does a hen give us?', 'Eiers|Eggs', ['Melk|Milk', 'Wol|Wool', 'Heuning|Honey'], 'Henne lê eiers.|Hens lay eggs.', 'chicken'),
    Q(1, 'Wat gee \'n koei ons?|What does a cow give us?', 'Melk|Milk', ['Eiers|Eggs', 'Wol|Wool', 'Heuning|Honey'], 'Ons kry melk by koeie.|We get milk from cows.', 'cow-face'),
    Q(1, 'Wat gee bye ons?|What do bees give us?', 'Heuning|Honey', ['Melk|Milk', 'Eiers|Eggs', 'Wol|Wool'], 'Bye maak heuning.|Bees make honey.', 'honeybee'),
    Q(2, 'Wat het \'n troeteldier nodig?|What does a pet need?', 'Kos en water|Food and water', ['Sjokolade en koek|Chocolate and cake', 'Skoene|Shoes', 'Selfoon|A cellphone'], 'Troeteldiere het kos en water nodig.|Pets need food and water.', 'bowl-with-spoon'),
    Q(2, 'Wie help \'n blinde mens?|Who helps a blind person?', 'Gidshond|A guide dog', ['\'n Wit skaap|A white sheep', 'Hen|A hen', 'Vis|A fish'], '\'n Gidshond wys die pad.|A guide dog shows the way.', 'guide-dog'),
    Q(2, 'Watter dier dra vrag?|Which animal carries loads?', 'Donkie|Donkey', ['Vis|Fish', 'Kat|Cat', 'Hamster|Hamster'], 'Donkies dra swaar goed.|Donkeys carry heavy things.', 'donkey'),
    Q(2, 'Wat doen jy nie met \'n troeteldier nie?|What do you never do to a pet?', 'Dit terg|Tease it', ['Dit elke dag voer|Feed it daily', 'Dit water gee|Give it water', 'Dit streel|Stroke it gently'], 'Moenie diere terg nie.|Do not tease animals.'),
    Q(2, 'Wat trek \'n kar?|What pulls a cart?', 'Perd|A horse', ['\'n Kuiken|A chicken', '\'n Huisvlieg|A housefly', 'Kat|A cat'], 'Perde is sterk.|Horses are strong.', 'horse-face'),
    Q(3, 'Wat doen \'n speurhond?|What does a sniffer dog do?', 'Ruik dinge uit|Sniffs things out', ['Praat heeldag|Talks all day', 'Vlieg baie hoog|Flies very high', 'Kook die gesin se kos|Cooks the family dinner'], 'Honde ruik baie goed.|Dogs smell very well.'),
    Q(3, 'Watter kind sorg goed vir sy hond?|Which child cares well for a dog?', 'Gee kos en water|Gives food and water', ['Skree vir die hond|Shouts at the dog', 'Los hom in die son|Leaves him in the sun', 'Sluit hom in die motor|Locks him in the car'], 'Honde het sorg nodig.|Dogs need care.'),
    Q(3, 'Watter dier gee ons kos?|Which animal gives us food?', 'Koei|Cow', ['Gidshond|Guide dog', 'Spoorhond|Sniffer dog', 'Perdekar|Horse and cart'], 'Koeie gee melk.|Cows give milk.'),
    Q(3, 'Hoekom blaf waghonde?|Why do guard dogs bark?', 'Hulle waarsku ons|They warn us', ['Hulle is honger|They are hungry', 'Hulle sing|They sing', 'Hulle speel net|They only play'], 'Waghonde pas ons huis op.|Guard dogs watch our home.'),
    Q(3, 'Watter een gee ons nie kos nie?|Which one does not give us food?', 'Gidshond|Guide dog', ['Koei|Cow', 'Hen|Hen', 'By|Bee'], 'Dit is \'n helper-dier, nie \'n kosdier nie.|It is a helper animal, not a food animal.'),
    Q(4, 'Dit is warm. Jou hond is in die motor. Wat doen jy?|It is hot. Your dog is in the car. What do you do?', 'Sê ouma dadelik|Tell a grown-up at once', ['Los hom daar|Leave him there', 'Los hom \'n rukkie daar|Leave him there for a while', 'Maak die vensters toe|Close the windows'], 'Warm motors is gevaarlik vir diere.|A hot car is dangerous for animals.'),
    Q(4, 'Ouma het wol nodig. Watter dier help?|Gran needs wool. Which animal helps?', 'Skaap|Sheep', ['Eend|Duck', 'Perd|Horse', 'Hond|Dog'], 'Ons skeer wol van skape.|We shear wool from sheep.'),
    Q(4, 'Hoekom het \'n gidshond opleiding nodig?|Why does a guide dog need training?', 'Om veilig te lei|To lead safely', ['Om te slaap|To sleep', 'Om geraas te maak|To make noise', 'Om te vlieg|To fly'], 'Hy moet die mens veilig lei.|He must lead the person safely.'),
    Q(5, 'Jy het geen eiers nie. Watter dier kan jou help?|You have no eggs. Which animal can help?', 'Hen|A hen', ['Skaap|Sheep', 'Koei|Cow', 'Donkie|Donkey'], 'Henne lê eiers.|Hens lay eggs.'),
  ],
};

const farm: Unit = {
  id: 'life-g-farm-wild', title: B('Plaasdiere en wilde diere', 'Farm and wild animals'), blurb: B('Wie bly op die plaas en wie in die bos?', 'Who lives on the farm and who in the bush?'),
  pic: 'lion', ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Animals (farm and wild animals, camouflage)' }],
  pages: [
    pg('Plaasdiere|Farm animals', 'Die boer hou koeie, skape, varke en henne. Hulle gee ons kos en klere.|The farmer keeps cows, sheep, pigs and hens. They give us food and clothes.', 'cow-face'),
    pg('Wilde diere|Wild animals', 'Wilde diere leef vry in die veld. In Kruger sien ons leeus en olifante. Raak hulle nooit aan nie.|Wild animals live free in the bush. In Kruger we see lions and elephants. Never touch them.', 'elephant', 'Die olifant is die grootste landdier.|The elephant is the biggest land animal.'),
    pg('Kamoeflering|Camouflage', 'Kamoeflering help \'n dier wegkruip. \'n Verkleurmannetjie word soos die blare. \'n Luiperd het kolle.|Camouflage helps an animal hide. A chameleon looks like the leaves. A leopard has spots.', 'leopard'),
  ],
  asks: [
    Q(1, 'Watter dier is \'n plaasdier?|Which animal is a farm animal?', 'Koei|Cow', ['Leeu|Lion', 'Olifant|Elephant', 'Luiperd|Leopard'], '\'n Koei bly op \'n plaas.|A cow lives on a farm.', 'cow-face'),
    Q(1, 'Watter dier is wild?|Which animal is wild?', 'Leeu|Lion', ['Skaap|Sheep', 'Hen|Hen', 'Vark|Pig'], '\'n Leeu leef vry.|A lion lives free.', 'lion'),
    Q(1, 'Waar sien ons leeus en olifante?|Where do we see lions and elephants?', 'In Kruger|In Kruger', ['Op ons bed|On our bed', 'In die winkel|In a shop', 'In die kombuis|In the kitchen'], 'Kruger is \'n wildtuin.|Kruger is a game reserve.'),
    Q(1, 'Wat help \'n dier wegkruip?|What helps an animal hide?', 'Kamoeflering|Camouflage', ['Harde geraas|Loud noise', 'Helder ligte|Bright lights', 'Water|Water'], 'Kamoeflering is skuilkleure.|Camouflage is hiding colours.'),
    Q(2, 'Watter dier gee ons wol?|Which farm animal gives wool?', 'Skaap|Sheep', ['Perd|Horse', 'Eend|Duck', 'Hond|Dog'], 'Skape gee wol.|Sheep give wool.', 'ewe'),
    Q(2, 'Wie versorg plaasdiere?|Who looks after farm animals?', 'Die boer|The farmer', ['Die leeu|The lion', 'Die maan|The moon', 'Die wind|The wind'], 'Die boer gee kos en water.|The farmer gives food and water.'),
    Q(2, 'Watter dier het kolle om weg te kruip?|Which animal has spots to hide?', 'Luiperd|Leopard', ['Koei|Cow', 'Olifant|Elephant', 'Vark|Pig'], '\'n Luiperd se kolle wys soos skadu\'s.|A leopard\'s spots look like shadows.'),
    Q(2, 'Wat doen jy as jy \'n wilde dier sien?|What do you do when you see a wild animal?', 'Bly weg|Keep away', ['Raak hom aan|Touch it', 'Voer hom|Feed it', 'Jaag hom|Chase it'], 'Wilde diere kan gevaarlik wees.|Wild animals can be dangerous.'),
    Q(2, 'Watter diere hou \'n boer aan?|Which animals does a farmer keep?', 'Henne|Hens', ['Leeus|Lions', 'Olifante|Elephants', 'Luiperds|Leopards'], 'Henne is plaasdiere.|Hens are farm animals.', 'chicken'),
    Q(3, 'Watter dier verander kleur om weg te kruip?|Which animal changes colour to hide?', 'Verkleurmannetjie|Chameleon', ['Olifant|Elephant', 'Kameelperd|Giraffe', 'Hartbees|Hartebeest'], 'Dit lyk soos die blare.|It looks like the leaves.', 'lizard'),
    Q(3, 'Waarom kruip diere weg?|Why do animals hide?', 'Om veilig te bly|To stay safe', ['Om liedjies te sing|To sing songs', 'Om te eet net|Only to eat', 'Om te lag|To laugh'], 'Hulle kruip vir gevaar.|They hide from danger.'),
    Q(3, 'Watter een is nie \'n plaasdier nie?|Which is not a farm animal?', 'Leeu|Lion', ['Vark|Pig', 'Skaap|Sheep', 'Koei|Cow'], '\'n Leeu is wild.|A lion is wild.'),
    Q(3, 'Wat gee plaasdiere vir ons?|What do farm animals give us?', 'Kos en klere|Food and clothes', ['Speelgoed en speletjies|Toys and games', 'Foone en radio’s|Phones and radios', 'Boeke en penne|Books and pens'], 'Hulle gee melk, eiers en wol.|They give milk, eggs and wool.'),
    Q(3, 'Waar is \'n groen padda die beste weggesteek?|Where is a green frog hidden best?', 'Op \'n groen blaar|On a green leaf', ['Op rooi sand|On red sand', 'Op \'n wit muur|On a white wall', 'Op \'n swart pad|On a black road'], 'Groen pas by groen.|Green matches green.', 'frog'),
    Q(4, '\'n Bruin dier staan in bruin gras. Waarom is hy moeilik om te sien?|A brown animal stands in brown grass. Why is it hard to see?', 'Hy meng met die gras|He blends with grass', ['Hy is baie klein en dun|He is very small and thin', 'Hy slaap die hele dag|He sleeps all day long', 'Hy is groot|He is huge'], 'Dit is kamoeflering.|It is camouflage.'),
    Q(4, 'Waarom voer ons nie wilde diere nie?|Why do we not feed wild animals?', 'Hulle kan gevaarlik wees|They can be dangerous', ['Hulle haat alle kos altyd|They always hate all food', 'Hulle is almal tam|They are all tame', 'Hulle sing|They sing'], 'Wilde diere moet self kos soek.|Wild animals must find their own food.'),
    Q(4, 'Watter plaasdier help ons met warm klere?|Which farm animal helps with warm clothes?', 'Skaap|Sheep', ['Hen|Hen', 'Vark|Pig', 'Koei|Cow'], 'Wol maak trui\'s.|Wool makes jerseys.'),
    Q(5, 'Die leeu is geel soos droë gras. Hoe help dit hom?|A lion is yellow like dry grass. How does it help him?', 'Hy kan stil nader sluip|He can sneak up quietly', ['Hy voel koud in die gras|He feels cold in the grass', 'Hy hou van die kleur geel|He loves the colour yellow', 'Hy kan vlieg|He can fly'], 'Sy kleur wys soos die gras.|His colour blends in with the grass.'),
  ],
};

const aquatic: Unit = {
  id: 'life-g-water-animals-homes', title: B('Diere in water en hul huise', 'Animals in water and their homes'), blurb: B('Wie bly in die see, die rivier en die nes?', 'Who lives in the sea, the river and the nest?'),
  pic: 'tropical-fish', ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Animals and creatures that live in water' }, { grade: 2, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Animal shelters' }],
  pages: [
    pg('Varswater en see|Fresh water and sea', 'In riviere en damme is vis, krokodille en paddas. In die see en rotspoele is haaie, krappe en seesterre.|Rivers and dams have fish, crocodiles and frogs. The sea and rock pools have sharks, crabs and starfish.', 'crocodile', 'Seewater is sout. Rivierwater nie.|Sea water is salty. River water is not.'),
    pg('Diere wat bou|Animals that build', 'Voëls bou neste. Bye bou korwe. Miere bou neste in die grond.|Birds build nests. Bees build hives. Ants build nests in the ground.', 'nest-with-eggs'),
    pg('Skuilplekke|Shelters', 'Slange kruip in gate. Bobbejane slaap op rotse. Slakke en skilpaaie dra hul huis saam.|Snakes hide in holes. Baboons sleep on rocks. Snails and tortoises carry their homes.', 'snail', 'Die skilpad se dop is sy huis.|A tortoise shell is its home.'),
  ],
  asks: [
    Q(1, 'Waar bly \'n krokodil?|Where does a crocodile live?', 'In \'n rivier|In a river', ['In \'n boom|In a tree', 'In die lug|In the air', 'In \'n nes|In a nest'], '\'n Krokodil bly in die water.|A crocodile lives in the water.', 'crocodile'),
    Q(1, 'Watter dier woon in die see?|Which animal lives in the sea?', 'Haai|Shark', ['Skaap|Sheep', 'Hen|Hen', 'Leeu|Lion'], 'Haaie swem in die see.|Sharks swim in the sea.', 'shark'),
    Q(1, 'Wat dra \'n slak saam?|What does a snail carry?', 'Sy huis|Its home', ['Sy skoene|Its shoes', 'Sy kos|Its lunch', 'Sy boeke|Its books'], 'Die dop is sy huis.|The shell is its home.', 'snail'),
    Q(1, 'Wat bou voëls?|What do birds build?', '\'n Nes|A nest', ['\'n Korf|A hive', '\'n Dam|A dam', '\'n Kar|A car'], 'Voëls bou neste.|Birds build nests.', 'nest-with-eggs'),
    Q(2, 'Waar bly \'n seester?|Where does a starfish live?', 'In die see|In the sea', ['In \'n hoë boom|In a tall tree', 'In \'n tuin|In a garden', 'In die grond|In dry soil'], '\'n Seester bly in soutwater.|A starfish lives in salt water.', 'star'),
    Q(2, 'Wie bou \'n korf?|Who builds a hive?', 'Bye|Bees', ['Voëls|Birds', 'Slange|Snakes', 'Skilpaaie|Tortoises'], 'Bye bou korwe.|Bees build hives.', 'honeybee'),
    Q(2, 'Watter dier dra sy huis?|Which animal carries its home?', 'Skilpad|Tortoise', ['Krokodil|Crocodile', 'Meerkat|Meerkat', 'Voël|Bird'], '\'n Skilpad se dop is sy huis.|A tortoise shell is its home.', 'turtle'),
    Q(2, 'Waar bly paddas?|Where do frogs live?', 'By \'n dam|By a dam', ['In die see|In the sea', 'In die woestyn|In a dry desert', 'In \'n korf|In a hive'], 'Paddas hou van varswater.|Frogs like fresh water.', 'frog'),
    Q(2, 'Wie slaap op rotse?|Who sleeps on rocks?', 'Bobbejane|Baboons', ['Haaie|Sharks', 'Bye|Bees', 'Krappe|Crabs'], 'Bobbejane slaap op rotse.|Baboons sleep on rocks.', 'monkey-face'),
    Q(3, 'Watter water is sout?|Which water is salty?', 'Seewater|Sea water', ['Rivierwater|River water', 'Damwater|Dam water', 'Reënwater|Rain water'], 'Die see is sout.|The sea is salty.', 'water-wave'),
    Q(3, 'Watter dier bou nie sy eie huis nie?|Which animal does not build its home?', 'Slang|Snake', ['Mier|Ant', 'By|Bee', 'Voël|Bird'], '\'n Slang kruip in gate.|A snake hides in holes.', 'snake'),
    Q(3, 'Waar kry jy krappe?|Where do you find crabs?', 'Rotspoele|Rock pools', ['In bome|In trees', 'In neste|In nests', 'In winkels|In shops'], 'Rotspoele is aan die see.|Rock pools are by the sea.', 'crab'),
    Q(3, 'Wie bou neste in die grond?|Who builds nests in the ground?', 'Miere|Ants', ['Voëls|Birds', 'Bye|Bees', 'Haaie|Sharks'], 'Miere graaf neste.|Ants dig nests.', 'ant'),
    Q(3, 'Watter een woon in varswater?|Which one lives in fresh water?', 'Padda|Frog', ['Seester|Starfish', 'Haai|Shark', 'Seekrap|Sea crab'], 'Paddas bly by varswater.|Frogs live in fresh water.'),
    Q(4, '\'n Slak kruip in sy dop. Hoekom?|A snail pulls into its shell. Why?', 'Om veilig te wees|To be safe', ['Om weg te vlieg|To fly away', 'Om te swem|To swim', 'Om te blaf|To bark'], 'Die dop beskerm hom.|The shell protects him.'),
    Q(4, 'Jy vind \'n dier in \'n kliplaaitjie met vyf arms. Wat is dit?|You find an animal in a rock pool with five arms. What is it?', 'Seester|Starfish', ['Haai|Shark', 'Krokodil|Crocodile', 'Padda|Frog'], '\'n Seester het arms soos \'n ster.|A starfish has arms like a star.'),
    Q(4, 'Watter een bou sy eie huis?|Which one builds its own home?', 'Die by|The bee', ['Die bobbejaan|The baboon', 'Albei|Both', 'Nie een nie|Neither'], 'Bye bou korwe. Bobbejane gebruik rotse.|Bees build hives. Baboons use rocks.'),
    Q(5, 'Rivierwater is nie sout nie. Watter dier sal nie daar woon nie?|River water is not salty. Which animal does not live there?', 'Seester|Starfish', ['Krokodil|Crocodile', 'Vis|Fish', 'Padda|Frog'], 'Seesterre bly in die see.|Starfish live in the sea.'),
  ],
};

const insects: Unit = {
  id: 'life-g-insects-cycles', title: B('Insekte en lewensiklusse', 'Insects and life cycles'), blurb: B('Hoe word \'n ruspe \'n skoenlapper?', 'How does a caterpillar become a butterfly?'),
  pic: 'butterfly', ages: ['6-8'],
  caps: [{ grade: 3, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Insects' }, { grade: 3, term: 2, subject: 'Life Skills', topic: 'Beginning Knowledge: Life cycles' }],
  pages: [
    pg('Wat is \'n insek?|What is an insect?', '\'n Insek het ses bene. Sy lyf het drie dele. Miere, vlieë en kewers is insekte.|An insect has six legs. Its body has three parts. Ants, flies and beetles are insects.', 'ant', '\'n Spinnekop het agt bene. Dit is nie \'n insek nie.|A spider has eight legs. It is not an insect.'),
    pg('Help en skaad|Helping and harming', 'Bye maak heuning. Muskiete byt en kan malaria gee. Vlieë dra kieme.|Bees make honey. Mosquitoes bite and can give malaria. Flies carry germs.', 'mosquito'),
    pg('\'n Lewensiklus|A life cycle', '\'n Lewensiklus wys hoe iets groei en weer nuwe babas kry. Skoenlapper: eier, ruspe, papie, skoenlapper.|A life cycle shows how a living thing grows and has new babies. Butterfly: egg, caterpillar, chrysalis, butterfly.', undefined, undefined, BUTTERFLY),
    pg('Ander siklusse|Other cycles', 'Padda: eier, paddavis, jong padda, padda. Hen: eier, kuiken, hen. Hond: hondjie, hond.|Frog: egg, tadpole, young frog, frog. Hen: egg, chick, hen. Dog: puppy, dog.', 'frog', 'Soogdiere soos honde drink melk as babas.|Mammals such as dogs drink milk as babies.'),
  ],
  asks: [
    Q(1, 'Hoeveel bene het \'n insek?|How many legs does an insect have?', 'Ses|Six', ['Twee|Two', 'Vier|Four', 'Agt|Eight'], '\'n Insek het ses bene.|An insect has six legs.', 'beetle'),
    Q(1, 'Watter een is \'n insek?|Which one is an insect?', 'Mier|Ant', ['Spinnekop|Spider', 'Padda|Frog', 'Slang|Snake'], '\'n Mier het ses bene.|An ant has six legs.', 'ant'),
    Q(1, 'Wat kom na die ruspe?|What comes after the caterpillar?', 'Papie|Chrysalis', ['Eier|Egg', 'Padda|Frog', 'Hen|Hen'], 'Die ruspe word \'n papie.|The caterpillar becomes a chrysalis.'),
    Q(1, 'Wat gee bye ons?|What do bees give us?', 'Heuning|Honey', ['Wol|Wool', 'Melk|Milk', 'Eiers|Eggs'], 'Bye maak heuning.|Bees make honey.', 'honeybee'),
    Q(2, 'Hoeveel bene het \'n spinnekop?|How many legs has a spider?', 'Agt|Eight', ['Sewe|Seven', 'Twaalf|Twelve', 'Twee|Two'], '\'n Spinnekop is nie \'n insek nie.|A spider is not an insect.', 'spider'),
    Q(2, 'Watter insek byt en kan malaria gee?|Which insect bites and can give malaria?', 'Muskiet|Mosquito', ['By|Bee', 'Skoenlapper|Butterfly', 'Mier|Ant'], 'Muskiete kan malaria dra.|Mosquitoes can carry malaria.', 'mosquito'),
    Q(2, 'Wat kom eerste in die skoenlappersiklus?|What comes first in the butterfly cycle?', 'Eier|Egg', ['Skoenlapper|Butterfly', 'Papie|Chrysalis', 'Ruspe|Caterpillar'], 'Dit begin met \'n eier.|It starts with an egg.', 'egg'),
    Q(2, 'Wat word \'n paddavis?|What does a tadpole become?', '\'n Padda|A frog', ['\'n Vis|A fish', '\'n Hen|A hen', '\'n Mier|An ant'], '\'n Paddavis word \'n padda.|A tadpole becomes a frog.', 'frog'),
    Q(2, 'Wat dra vlieë?|What do flies carry?', 'Kieme|Germs', ['Heuning|Honey', 'Melk|Milk', 'Wol|Wool'], 'Daarom was ons hande.|That is why we wash our hands.', 'fly'),
    Q(3, 'Hoeveel dele het \'n insek se lyf?|How many body parts has an insect?', 'Drie|Three', ['Een|One', 'Ses|Six', 'Agt|Eight'], 'Kop, bors en agterlyf.|Head, chest and tail part.'),
    Q(3, 'Wat kom uit \'n hen se eier?|What comes out of a hen\'s egg?', '\'n Kuiken|A chick', ['\'n Padda|A frog', '\'n Ruspe|A caterpillar', '\'n Hondjie|A puppy'], 'Uit die eier kom \'n kuiken.|A chick hatches from the egg.', 'baby-chick'),
    Q(3, 'Watter dier is nie \'n insek nie?|Which is not an insect?', 'Spinnekop|Spider', ['Kewer|Beetle', 'Vlieg|Fly', 'Mier|Ant'], 'Dit het agt bene.|It has eight legs.'),
    Q(3, 'Wat is die laaste stap by die skoenlapper?|What is the last stage of a butterfly?', 'Skoenlapper|Butterfly', ['Eier|Egg', 'Ruspe|Caterpillar', 'Papie|Chrysalis'], 'Dan vlieg dit weg.|Then it flies away.', 'butterfly'),
    Q(3, 'Wat drink \'n hondjie?|What does a puppy drink?', 'Melk|Milk', ['Sap|Juice', 'Koeldrank|Cold drink', 'Warm tee|Hot tea'], 'Soogdiere drink ma se melk.|Mammals drink their mother\'s milk.', 'dog-face'),
    Q(4, 'Wat eet \'n ruspe?|What does a caterpillar eat?', 'Blare|Leaves', ['Vleis|Meat', 'Melk|Milk', 'Heuning net|Only honey'], 'Die ruspe eet blare en word groot.|The caterpillar eats leaves and grows.', 'leafy-green'),
    Q(4, 'Watter volgorde is reg vir \'n padda?|Which order is right for a frog?', 'Eier, paddavis, padda|Egg, tadpole, frog', ['Padda, eier, paddavis|Frog, egg, tadpole', 'Paddavis, padda, eier|Tadpole, frog, egg', 'Padda, paddavis, eier|Frog, tadpole, egg'], 'Dit begin altyd by die eier.|It always starts with the egg.'),
    Q(4, 'Hoekom is \'n by goed vir ons?|Why is a bee good for us?', 'Dit maak heuning|It makes honey', ['Dit gee malaria|It gives malaria', 'Dit dra kieme|It carries germs', 'Dit byt skoene|It bites shoes'], 'Bye help ons.|Bees help us.'),
    Q(5, '\'n Diertjie het agt bene en dra \'n web. Is dit \'n insek?|A little animal has eight legs and spins a web. Is it an insect?', 'Nee, dis \'n spinnekop|No, it is a spider', ['Ja, \'n insek|Yes, an insect', 'Ja, \'n skoenlapper|Yes, a butterfly', 'Nee, dis \'n vis|No, it is a fish'], 'Insekte het net ses bene.|Insects have only six legs.'),
  ],
};

const night: Unit = {
  id: 'life-g-night-life', title: B('Naglewe', 'Night life'), blurb: B('Wie is wakker as ons slaap?', 'Who is awake while we sleep?'),
  pic: 'owl', ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'Life Skills', topic: 'Beginning Knowledge: Night life' }],
  pages: [
    pg('Ek gaan slaap|Going to sleep', 'In die aand was ons, borsel tande, lees \'n storie en slaap. Ons droom soms.|In the evening we wash, brush our teeth, read a story and sleep. Sometimes we dream.', 'sleeping-face', 'Kinders het ongeveer tien uur slaap nodig.|Children need about ten hours of sleep.'),
    pg('Mense wat snags werk|People who work at night', 'Nagwagte pas op. Dokters en verpleegsters help siek mense. Vragmotorbestuurders ry ver.|Security guards keep watch. Doctors and nurses help sick people. Truck drivers drive far.', 'health-worker'),
    pg('Nagdiere|Night animals', 'Uile, ystervarke en vlermuise is snags wakker. Hulle slaap bedags.|Owls, porcupines and bats are awake at night. They sleep in the day.', 'owl', 'Die uil se oë is groot en sien goed in die donker.|An owl has big eyes and sees well in the dark.'),
  ],
  asks: [
    Q(1, 'Watter dier is snags wakker?|Which animal is awake at night?', 'Uil|Owl', ['Hen|Hen', 'Koei|Cow', 'Skaap|Sheep'], '\'n Uil jag snags.|An owl hunts at night.', 'owl'),
    Q(1, 'Wat doen ons in die nag?|What do we do at night?', 'Slaap|Sleep', ['Eet ontbyt|Eat breakfast', 'Gaan skool toe|Go to school', 'Speel buite|Play outside'], 'Ons rus snags.|We rest at night.', 'sleeping-face'),
    Q(1, 'Wat borsel ons voor slaap?|What do we brush before sleep?', 'Tande|Teeth', ['Skoene|Shoes', 'Stoele|Chairs', 'Tafels|Tables'], 'Skoon tande bly gesond.|Clean teeth stay healthy.', 'tooth'),
    Q(1, 'Wie pas snags op?|Who keeps watch at night?', 'Nagwag|A security guard', ['Onderwyser|A teacher', 'Skoolkind|A schoolchild', 'Kleuter|A toddler'], 'Die nagwag pas op.|The guard keeps watch.'),
    Q(2, 'Wie help siek mense snags?|Who helps sick people at night?', 'Dokter|A doctor', ['Kok|A chef', 'Boer|A farmer', 'Onderwyser|A teacher'], 'Dokters werk ook snags.|Doctors work at night too.', 'health-worker'),
    Q(2, 'Wat is \'n droom?|What is a dream?', 'Prente in my kop|Pictures in my head', ['\'n Prenteboek by die skool|A picture book at school', '\'n Sagte speelding op my bed|A soft toy on my bed', '\'n Bed|A bed'], 'Ons droom as ons slaap.|We dream while we sleep.'),
    Q(2, 'Wanneer slaap \'n uil?|When does an owl sleep?', 'Bedags|In the day', ['Snags|At night', 'Nooit|Never', 'Net in die winter|Only in winter'], 'Uile slaap bedags.|Owls sleep in the day.'),
    Q(2, 'Wie ry snags ver?|Who drives far at night?', 'Vragmotorbestuurder|A truck driver', ['Skoolkind|A schoolchild', 'Kleuter|A toddler', 'Tuinier|A gardener'], 'Vragmotors ry ook snags.|Trucks drive at night too.', 'articulated-lorry'),
    Q(2, 'Watter dier vlieg snags?|Which animal flies at night?', 'Vlermuis|Bat', ['Hen|Hen', 'Koei|Cow', 'Vark|Pig'], 'Vlermuise vlieg snags.|Bats fly at night.', 'bat'),
    Q(3, 'Watter dier het groot oë vir die donker?|Which animal has big eyes for the dark?', 'Uil|Owl', ['Skaap|Sheep', 'Koei|Cow', 'Hen|Hen'], 'Groot oë sien goed in die donker.|Big eyes see well in the dark.'),
    Q(3, 'Wat doen ons eerste: slaap of tande borsel?|What do we do first: sleep or brush our teeth?', 'Tande borsel|Brush our teeth', ['Slaap|Sleep', 'Dieselfde tyd|At the same time', 'Nie een nie|Neither'], 'Ons maak eers klaar en dan slaap ons.|We get ready first, then we sleep.'),
    Q(3, 'Watter dier is \'n nagdier?|Which animal is a night animal?', 'Ystervark|Porcupine', ['Hen|Hen', 'Skaap|Sheep', 'Koei|Cow'], '\'n Ystervark soek snags kos.|A porcupine looks for food at night.'),
    Q(3, 'Wie werk snags?|Who works at night?', 'Verpleegster|A nurse', ['Onderwyser|A teacher', 'Kleuterskool-juffrou|A pre-school teacher', 'Biblioteekaris|A librarian'], 'Hospitale is dag en nag oop.|Hospitals are always open.'),
    Q(3, 'Wat kan ons voor slaap doen?|What can we do before sleep?', 'Lees \'n storie|Read a story', ['Hardloop|Run races', 'Skree|Shout', 'Sjokolade eet|Eat chocolate'], 'Dit maak ons rustig.|It makes us calm.', 'books'),
    Q(4, 'Hoekom het kinders slaap nodig?|Why do children need sleep?', 'Om te rus en te groei|To rest and grow', ['Om baie kleiner te word|To get a lot smaller', 'Om te sing|To sing', 'Om te vlieg|To fly'], 'Slaap gee ons energie.|Sleep gives us energy.'),
    Q(4, 'Jy wil snags werk en diere help. Wat is jy?|You want to work at night helping sick animals. What are you?', 'Veearts|A vet', ['Onderwyser|A teacher', 'Biblioteekaris|A librarian', 'Tuinier|A gardener'], 'Veeartse help diere.|Vets help animals.'),
    Q(4, 'Die vlermuis slaap bedags. Wanneer jag hy?|The bat sleeps in the day. When does it hunt?', 'In die nag|At night', ['In die oggend|In the morning', 'Teen middag|At noon', 'Gedurig bedags|All day'], 'Dit is \'n nagdier.|It is a night animal.'),
    Q(5, 'Die uil slaap bedags en die hen snags. Wie is dan snags wakker?|The owl sleeps in the day, the hen at night. Who is awake at night?', 'Die uil|The owl', ['Die hen|The hen', 'Albei|Both', 'Nie een nie|Neither'], 'Uile is nagdiere.|Owls are night animals.'),
  ],
};

export const UNITS_LIFE3: Unit[] = [plants, water, soil, sky, space, pets, farm, aquatic, insects, night];
