// Everything there is on "My Farm": what can be planted, kept, built and
// cooked, what it costs and when it is unlocked. Pure data, so the voice
// list and the tests can read it too.
//
// The rule of the farm: nothing grows by waiting or by tapping alone.
//   stars  – earned in the learning games – buy things;
//   water  – earned by finishing rounds – makes crops grow;
//   the farm's level rises with what is done, and unlocks more.
import type { Lang } from '../i18n';
import { WONDERS } from './mine-data';

type Name = Record<Lang, string>;

/** Something that is harvested, collected or cooked, and kept in the store. */
export interface Good {
  id: string;
  pic: string;
  name: Name;
  /** what an order pays for one of it, in farm points */
  value: number;
}

const G = (id: string, pic: string, af: string, en: string, value: number): Good => ({ id, pic, name: { af, en }, value });

export const GOODS: Good[] = [
  // from the fields
  G('carrot', 'carrot', 'wortel', 'carrot', 1),
  G('corn', 'ear-of-corn', 'mielie', 'corn', 1),
  G('wheat', 'sheaf-of-rice', 'koring', 'wheat', 1),
  G('tomato', 'tomato', 'tamatie', 'tomato', 1),
  G('lettuce', 'leafy-green', 'blaarslaai', 'lettuce', 1),
  G('potato', 'potato', 'aartappel', 'potato', 1),
  G('strawberry', 'strawberry', 'aarbei', 'strawberry', 1),
  G('sunflower', 'sunflower', 'sonneblom', 'sunflower', 2),
  G('watermelon', 'watermelon', 'waatlemoen', 'watermelon', 3),
  G('onion', 'onion', 'ui', 'onion', 1),
  G('grapes', 'grapes', 'druiwe', 'grapes', 2),
  G('pineapple', 'pineapple', 'pynappel', 'pineapple', 4),
  // from the trees
  G('apple', 'red-apple', 'appel', 'apple', 2),
  G('orange', 'tangerine', 'lemoen', 'orange', 2),
  G('lemon', 'lemon', 'suurlemoen', 'lemon', 2),
  G('banana', 'banana', 'piesang', 'banana', 2),
  G('mango', 'mango', 'mango', 'mango', 3),
  G('peach', 'peach', 'perske', 'peach', 3),
  G('cherries', 'cherries', 'kersies', 'cherries', 3),
  G('coconut', 'coconut', 'klapper', 'coconut', 4),
  // from the animals
  G('egg', 'egg', 'eier', 'egg', 3),
  G('feather', 'feather', 'veer', 'feather', 3),
  G('wool', 'yarn', 'wol', 'wool', 4),
  G('cheese', 'cheese-wedge', 'kaas', 'cheese', 4),
  G('milk', 'glass-of-milk', 'melk', 'milk', 4),
  G('mushroom', 'mushroom', 'sampioen', 'mushroom', 4),
  G('honey', 'honey-pot', 'heuning', 'honey', 6),
  // from the kitchen
  G('popcorn', 'popcorn', 'springmielies', 'popcorn', 4),
  G('bread', 'bread', 'brood', 'bread', 4),
  G('friedegg', 'cooking', 'gebakte eier', 'fried egg', 8),
  G('salad', 'green-salad', 'slaai', 'salad', 6),
  G('chips', 'french-fries', 'skyfies', 'chips', 4),
  G('pie', 'pie', 'pastei', 'pie', 8),
  G('cake', 'shortcake', 'koek', 'cake', 9),
  G('scarf', 'scarf', 'serp', 'scarf', 12),
  G('icecream', 'soft-ice-cream', 'roomys', 'ice cream', 9),
  G('juice', 'tropical-drink', 'sap', 'juice', 7),
  G('pizza', 'pizza', 'pizza', 'pizza', 11),
  G('cookies', 'cookie', 'koekies', 'cookies', 11),
  G('pancakes', 'pancakes', 'pannekoek', 'pancakes', 14),
];

export const GOOD = new Map(GOODS.map((g) => [g.id, g]));

/** What a field can grow. */
export interface Crop {
  /** the good it gives */
  id: string;
  level: number;
  /** how often it must be watered before it is ripe */
  water: number;
  /** how many it gives */
  gives: number;
  /** farm points for a harvest */
  xp: number;
}

const C = (id: string, level: number, water: number, gives: number, xp: number): Crop => ({ id, level, water, gives, xp });

export const CROPS: Crop[] = [
  C('carrot', 1, 2, 2, 2),
  C('corn', 1, 3, 3, 3),
  C('wheat', 3, 2, 2, 2),
  C('tomato', 4, 3, 3, 3),
  C('lettuce', 5, 2, 2, 2),
  C('potato', 7, 3, 3, 3),
  C('strawberry', 9, 4, 4, 4),
  C('sunflower', 11, 4, 2, 5),
  C('onion', 13, 3, 3, 3),
  C('watermelon', 15, 5, 2, 6),
  C('grapes', 18, 5, 4, 6),
  C('pineapple', 22, 6, 2, 8),
];

/** the picture shown on a plant that is still growing */
export const GROWING_PIC = 'hourglass-not-done';

export const CROP = new Map(CROPS.map((c) => [c.id, c]));

export type Category = 'plants' | 'animals' | 'buildings' | 'fun';

export const CATEGORIES: Category[] = ['plants', 'animals', 'buildings', 'fun'];

export interface Kind {
  id: string;
  cat: Category;
  /** a picture of the picture set, or "art:name" for one drawn in src/farm/art.ts */
  pic: string;
  name: Name;
  /** in stars */
  price: number;
  level: number;
  /** tiles it covers */
  w: number;
  h: number;
  /** a field: crops are planted on it */
  field?: boolean;
  /** a fruit tree: watered `water` times, it gives `gives` of `fruit`, again and again */
  fruit?: string;
  water?: number;
  gives?: number;
  /** an animal: fed one `eats`, it gives `makes` (or, without `makes`, only farm points) */
  eats?: string;
  makes?: string;
  /** farm points for a harvest of the tree, or for looking after the animal */
  xp?: number;
  /** only one of these can be owned */
  single?: boolean;
  /** the house: the next, bigger one */
  next?: string;
  /** not sold in the shop (a bigger house is built from the one before) */
  hidden?: boolean;
  /** water it adds to every finished round */
  rain?: number;
  /** what it does, for the shop: said and shown */
  note?: NoteKey;
  /** building materials it costs, besides the stars */
  cost?: Cost;
  /** an animal that lives in a pen: how much room it takes (1 small … 4 huge) */
  size?: number;
  /** a piece of a pen's fence, and the gate in it */
  fence?: boolean;
  gate?: boolean;
  /** how much more of each material the farm can keep */
  room?: number;
  /** a workshop: turns one material into another */
  works?: 'sawmill' | 'kiln';
}

export type Cost = Partial<Record<Mat, number>>;

export type NoteKey = 'noteRain' | 'noteBarn' | 'noteSilo' | 'noteOven' | 'noteTractor' | 'notePet' | 'noteRoom' | 'noteSawmill' | 'noteKiln' | 'notePen' | 'noteGate';

const K = (id: string, cat: Category, pic: string, af: string, en: string, price: number, level: number, more: Partial<Kind> = {}): Kind => ({
  id, cat, pic, name: { af, en }, price, level, w: 1, h: 1, ...more,
});

const animal = (id: string, pic: string, af: string, en: string, price: number, level: number, eats: string, makes: string | undefined, xp: number): Kind =>
  K(id, 'animals', pic, af, en, price, level, { eats, makes, xp, ...(makes ? {} : { note: 'notePet' as const }) });

const tree = (id: string, af: string, en: string, price: number, level: number, fruit: string, water: number, gives: number, xp: number, pic = 'deciduous-tree'): Kind =>
  K(id, 'plants', pic, af, en, price, level, { fruit, water, gives, xp });

export const KINDS: Kind[] = [
  // ----- plants -----
  K('field', 'plants', 'art:field', 'akker', 'field', 4, 1, { field: true }),
  tree('appletree', 'appelboom', 'apple tree', 11, 3, 'apple', 3, 2, 4),
  tree('orangetree', 'lemoenboom', 'orange tree', 13, 8, 'orange', 3, 2, 5),
  tree('lemontree', 'suurlemoenboom', 'lemon tree', 14, 12, 'lemon', 4, 3, 5),
  tree('bananatree', 'piesangboom', 'banana tree', 16, 16, 'banana', 4, 3, 6, 'palm-tree'),
  tree('mangotree', 'mangoboom', 'mango tree', 18, 20, 'mango', 5, 3, 7),
  tree('peachtree', 'perskeboom', 'peach tree', 21, 24, 'peach', 5, 3, 8),
  tree('cherrytree', 'kersieboom', 'cherry tree', 24, 28, 'cherries', 6, 4, 9),
  tree('coconuttree', 'klapperboom', 'coconut tree', 27, 32, 'coconut', 6, 3, 10, 'palm-tree'),

  // ----- animals -----
  animal('chicken', 'chicken', 'hoender', 'chicken', 6, 1, 'corn', 'egg', 2),
  animal('duck', 'duck', 'eend', 'duck', 10, 3, 'wheat', 'feather', 2),
  animal('rabbit', 'rabbit', 'konyn', 'rabbit', 11, 4, 'carrot', undefined, 3),
  animal('sheep', 'ewe', 'skaap', 'sheep', 12, 6, 'lettuce', 'wool', 3),
  animal('dog', 'dog', 'hond', 'dog', 13, 7, 'egg', undefined, 5),
  animal('goat', 'goat', 'bok', 'goat', 14, 8, 'carrot', 'cheese', 3),
  animal('cow', 'cow', 'koei', 'cow', 15, 10, 'wheat', 'milk', 3),
  animal('cat', 'cat', 'kat', 'cat', 14, 11, 'milk', undefined, 6),
  animal('pig', 'pig', 'vark', 'pig', 15, 12, 'potato', 'mushroom', 3),
  animal('bees', 'art:beehive', 'bye', 'bees', 17, 14, 'sunflower', 'honey', 4),
  animal('turkey', 'turkey', 'kalkoen', 'turkey', 16, 15, 'corn', 'feather', 3),
  animal('goose', 'goose', 'gans', 'goose', 17, 17, 'lettuce', 'egg', 3),
  animal('horse', 'horse', 'perd', 'horse', 21, 19, 'apple', undefined, 8),
  animal('donkey', 'donkey', 'donkie', 'donkey', 19, 21, 'carrot', undefined, 6),
  animal('llama', 'llama', 'lama', 'llama', 22, 23, 'tomato', 'wool', 4),
  animal('peacock', 'peacock', 'pou', 'peacock', 24, 25, 'strawberry', 'feather', 4),
  animal('tortoise', 'turtle', 'skilpad', 'tortoise', 21, 26, 'lettuce', undefined, 7),
  animal('swan', 'swan', 'swaan', 'swan', 25, 27, 'wheat', undefined, 7),
  // from the bushveld, for a farm that has grown big
  animal('zebra', 'zebra', 'sebra', 'zebra', 28, 29, 'apple', undefined, 10),
  animal('giraffe', 'giraffe', 'kameelperd', 'giraffe', 31, 31, 'banana', undefined, 11),
  animal('hippo', 'hippopotamus', 'seekoei', 'hippo', 34, 33, 'watermelon', undefined, 12),
  animal('elephant', 'elephant', 'olifant', 'elephant', 37, 35, 'mango', undefined, 13),
  animal('rhino', 'rhinoceros', 'renoster', 'rhino', 40, 37, 'grapes', undefined, 14),
  animal('lion', 'lion', 'leeu', 'lion', 46, 39, 'pineapple', undefined, 16),

  // ----- buildings -----
  K('tent', 'buildings', 'tent', 'tent', 'tent', 0, 1, { w: 2, h: 2, single: true, next: 'hut', hidden: true }),
  K('hut', 'buildings', 'hut', 'hut', 'hut', 15, 3, { w: 2, h: 2, single: true, next: 'house', hidden: true }),
  K('house', 'buildings', 'house', 'huis', 'house', 25, 8, { w: 2, h: 2, single: true, next: 'farmhouse', hidden: true }),
  K('farmhouse', 'buildings', 'house-with-garden', 'plaashuis', 'farmhouse', 46, 17, { w: 2, h: 2, single: true, next: 'castle', hidden: true }),
  K('castle', 'buildings', 'castle', 'kasteel', 'castle', 103, 30, { w: 2, h: 2, single: true, hidden: true }),
  K('well', 'buildings', 'art:well', 'put', 'well', 16, 2, { single: true, rain: 1, note: 'noteRain' }),
  K('scarecrow', 'buildings', 'art:scarecrow', 'voëlverskrikker', 'scarecrow', 12, 5, {}),
  K('tractor', 'buildings', 'tractor', 'trekker', 'tractor', 25, 6, { single: true, note: 'noteTractor' }),
  K('oven', 'buildings', 'art:oven', 'oond', 'oven', 22, 7, { single: true, note: 'noteOven' }),
  K('barn', 'buildings', 'art:barn', 'skuur', 'barn', 31, 9, { w: 2, h: 2, single: true, note: 'noteBarn' }),
  K('truck', 'buildings', 'pickup-truck', 'bakkie', 'truck', 21, 10, { single: true }),
  K('windpump', 'buildings', 'art:windpump', 'windpomp', 'wind pump', 34, 13, { single: true, rain: 1, note: 'noteRain' }),
  K('silo', 'buildings', 'art:silo', 'silo', 'silo', 40, 16, { single: true, note: 'noteSilo' }),
  K('dam', 'buildings', 'art:dam', 'dam', 'dam', 49, 20, { w: 2, h: 2, single: true, rain: 1, note: 'noteRain' }),
  K('fence', 'buildings', 'art:fence', 'heining', 'fence', 1, 1, { fence: true, note: 'notePen' }),
  K('gate', 'buildings', 'art:gate', 'hek', 'gate', 1, 1, { gate: true, note: 'noteGate' }),
  K('storehouse', 'buildings', 'art:storehouse', 'store', 'storehouse', 8, 2, { w: 2, h: 2, room: 40, note: 'noteRoom' }),
  K('sawmill', 'buildings', 'art:sawmill', 'saagmeule', 'sawmill', 14, 4, { w: 2, h: 2, single: true, works: 'sawmill', note: 'noteSawmill' }),
  K('kiln', 'buildings', 'art:kiln', 'steenoond', 'brick kiln', 16, 6, { w: 2, h: 2, single: true, works: 'kiln', note: 'noteKiln' }),
  K('warehouse', 'buildings', 'art:warehouse', 'pakhuis', 'warehouse', 30, 12, { w: 3, h: 2, room: 100, note: 'noteRoom' }),

  // ----- for fun -----
  K('tulip', 'fun', 'tulip', 'tulp', 'tulip', 3, 2),
  K('tree', 'fun', 'deciduous-tree', 'boom', 'tree', 6, 2),
  K('path', 'fun', 'art:path', 'paadjie', 'path', 2, 3),
  K('rock', 'fun', 'rock', 'rots', 'rock', 3, 3),
  K('logs', 'fun', 'wood', 'hout', 'wood', 3, 4),
  K('teddy', 'fun', 'teddy-bear', 'teddiebeer', 'teddy bear', 11, 4),
  K('rose', 'fun', 'rose', 'roos', 'rose', 4, 5),
  K('balloon', 'fun', 'balloon', 'ballon', 'balloon', 8, 5),
  K('pine', 'fun', 'evergreen-tree', 'denneboom', 'pine tree', 8, 6),
  K('blossom', 'fun', 'blossom', 'geel blom', 'yellow flower', 4, 7),
  K('cactus', 'fun', 'cactus', 'kaktus', 'cactus', 7, 8),
  K('campfire', 'fun', 'fire', 'kampvuur', 'campfire', 12, 9),
  K('hibiscus', 'fun', 'hibiscus', 'hibiskus', 'hibiscus', 5, 10),
  K('palm', 'fun', 'palm-tree', 'palmboom', 'palm tree', 11, 11),
  K('umbrella', 'fun', 'umbrella-on-ground', 'sambreel', 'umbrella', 11, 12),
  K('kite', 'fun', 'kite', 'vlieër', 'kite', 12, 13),
  K('bicycle', 'fun', 'bicycle', 'fiets', 'bicycle', 15, 14),
  K('slide', 'fun', 'playground-slide', 'glyplank', 'slide', 21, 15),
  K('bell', 'fun', 'bell', 'klok', 'bell', 13, 16),
  K('fountain', 'fun', 'fountain', 'fontein', 'fountain', 25, 18),
  K('snowman', 'fun', 'snowman-without-snow', 'sneeuman', 'snowman', 16, 19),
  K('sailboat', 'fun', 'sailboat', 'seilboot', 'sailing boat', 19, 21),
  K('christmastree', 'fun', 'christmas-tree', 'Kersboom', 'Christmas tree', 21, 22),
  K('circus', 'fun', 'circus-tent', 'sirkustent', 'circus tent', 34, 24),
  K('carousel', 'fun', 'carousel-horse', 'mallemeule', 'merry-go-round', 37, 26),
  K('trophy', 'fun', 'trophy', 'beker', 'trophy', 43, 28),
  K('rollercoaster', 'fun', 'roller-coaster', 'tuimeltrein', 'roller coaster', 52, 31),
  K('ferriswheel', 'fun', 'ferris-wheel', 'reusewiel', 'big wheel', 55, 34),
  K('helicopter', 'fun', 'helicopter', 'helikopter', 'helicopter', 61, 36),
  K('rainbow', 'fun', 'rainbow', 'reënboog', 'rainbow', 67, 38),
  K('rocket', 'fun', 'rocket', 'vuurpyl', 'rocket', 82, 40),
];

/** How much room an animal takes in its pen. Pets and bees need no pen. */
const SIZES: Record<string, number> = {
  chicken: 1, duck: 1, rabbit: 1, turkey: 1, goose: 1, tortoise: 1, swan: 1, peacock: 1,
  sheep: 2, goat: 2, pig: 2, llama: 2, donkey: 2,
  cow: 3, horse: 3, zebra: 3, giraffe: 3,
  hippo: 4, elephant: 4, rhino: 4, lion: 4,
};

/** What each thing costs in building materials (as well as stars). */
const COSTS: Record<string, Cost> = {
  hut: { wood: 12 },
  house: { plank: 10, stone: 6 },
  farmhouse: { plank: 20, brick: 12, stone: 10 },
  castle: { brick: 40, stone: 40, plank: 30 },
  well: { stone: 6 },
  scarecrow: { wood: 4 },
  tractor: { plank: 4, stone: 2 },
  oven: { stone: 8, clay: 4 },
  barn: { plank: 12, wood: 8 },
  truck: { plank: 8 },
  windpump: { plank: 8, stone: 4 },
  silo: { brick: 10, stone: 6 },
  dam: { stone: 20, clay: 8 },
  fence: { wood: 1 },
  gate: { wood: 2 },
  storehouse: { wood: 15 },
  sawmill: { wood: 12, stone: 4 },
  kiln: { stone: 12, clay: 6 },
  warehouse: { plank: 20, brick: 10 },
};

for (const k of KINDS) {
  if (SIZES[k.id]) k.size = SIZES[k.id];
  if (COSTS[k.id]) k.cost = COSTS[k.id];
  // things for fun cost a little wood or stone, so that building takes work too
  else if (k.cat === 'fun' && k.price >= 4) k.cost = k.id === 'rock' || k.id === 'fountain' ? { stone: Math.ceil(k.price / 4) } : { wood: Math.ceil(k.price / 4) };
}

// the things made in the mine's workshop: not sold in the shop, but put down from the shed (see mine.ts)
for (const w of WONDERS) {
  KINDS.push(K(w.id, w.kind === 'building' ? 'buildings' : 'fun', w.pic, w.name.af, w.name.en, w.stars, 1, { w: w.w, h: w.h, hidden: true, ...(w.rain ? { rain: w.rain, note: 'noteRain' as const } : {}), }));
}

export const KIND = new Map(KINDS.map((k) => [k.id, k]));

export function kind(id: string): Kind {
  const k = KIND.get(id);
  if (!k) throw new Error(`No such thing on the farm: ${id}`);
  return k;
}

/** The houses, from the first to the last. */
export const HOUSES = ['tent', 'hut', 'house', 'farmhouse', 'castle'];

/** What the kitchen can make, once there is an oven. */
export interface Recipe {
  /** the good it makes */
  id: string;
  level: number;
  needs: Array<[good: string, count: number]>;
  xp: number;
}

const R = (id: string, level: number, xp: number, ...needs: Array<[string, number]>): Recipe => ({ id, level, needs, xp });

export const RECIPES: Recipe[] = [
  R('popcorn', 7, 4, ['corn', 2]),
  R('bread', 7, 4, ['wheat', 2]),
  R('friedegg', 8, 5, ['egg', 2]),
  R('salad', 9, 6, ['lettuce', 1], ['tomato', 1], ['carrot', 1]),
  R('chips', 10, 5, ['potato', 2]),
  R('pie', 11, 7, ['wheat', 1], ['apple', 2]),
  R('cake', 12, 8, ['wheat', 1], ['egg', 1], ['strawberry', 2]),
  R('scarf', 13, 9, ['wool', 2]),
  R('icecream', 14, 8, ['milk', 1], ['strawberry', 2]),
  R('juice', 15, 7, ['orange', 2]),
  R('pizza', 16, 10, ['wheat', 1], ['tomato', 2], ['cheese', 1]),
  R('cookies', 18, 10, ['wheat', 2], ['honey', 1]),
  R('pancakes', 20, 12, ['wheat', 1], ['egg', 1], ['milk', 1]),
];

export const RECIPE = new Map(RECIPES.map((r) => [r.id, r]));

// ----- the land -----

/** The farm is made of square plots; one is there from the start, the others are bought, without end. */
export const PLOT = 8;

/** The price in stars of the next plot, when the farm has `owned` plots: it rises faster and faster. */
export function plotPrice(owned: number): number {
  const n = Math.max(1, owned) - 1;
  return 10 + 5 * n + Math.floor(0.8 * n * n);
}

// ----- materials -----

export type Mat = 'wood' | 'stone' | 'clay' | 'plank' | 'brick';

export interface Material {
  id: Mat;
  pic: string;
  name: Name;
}

export const MATS: Material[] = [
  { id: 'wood', pic: 'wood', name: { af: 'hout', en: 'wood' } },
  { id: 'stone', pic: 'rock', name: { af: 'klip', en: 'stone' } },
  { id: 'clay', pic: 'art:clay', name: { af: 'klei', en: 'clay' } },
  { id: 'plank', pic: 'art:plank', name: { af: 'planke', en: 'planks' } },
  { id: 'brick', pic: 'brick', name: { af: 'bakstene', en: 'bricks' } },
];

export const MAT = new Map(MATS.map((m) => [m.id, m]));

/** How much of each material fits in the farm before a storehouse is built. */
export const STORE_BASE = 30;

/** The workshops: what goes in, what comes out. */
export const WORKS = {
  sawmill: { from: 'wood', to: 'plank', need: 2, gives: 1 },
  kiln: { from: 'clay', to: 'brick', need: 2, gives: 1 },
} as const;

// ----- workers -----

export type Job2 = 'lumberjack' | 'miner' | 'herder' | 'gardener';

export interface WorkerType {
  id: Job2;
  pic: string;
  name: Name;
  level: number;
  /** shirt and hat colours when drawn */
  shirt: string;
  hat: string;
}

export const WORKER_TYPES: WorkerType[] = [
  { id: 'lumberjack', pic: 'axe', name: { af: 'houtkapper', en: 'woodcutter' }, level: 2, shirt: '#c0392b', hat: '#7b4e2b' },
  { id: 'miner', pic: 'pick', name: { af: 'myner', en: 'miner' }, level: 4, shirt: '#3b6fb6', hat: '#f2b63c' },
  { id: 'herder', pic: 'cow-face', name: { af: 'veewagter', en: 'herder' }, level: 6, shirt: '#2f9e5b', hat: '#e8d9a8' },
  { id: 'gardener', pic: 'seedling', name: { af: 'tuinier', en: 'gardener' }, level: 8, shirt: '#8e5bb5', hat: '#f4f0e0' },
];

export const WORKER = new Map(WORKER_TYPES.map((w) => [w.id, w]));

/** The price in stars of the next worker, when the farm has `hired` of them. */
/** How fast a worker of this level works (1 = a very slow beginner, 5 = quick). */
export const WORKER_PACE = [0.4, 0.55, 0.75, 1, 1.3];
export const WORKER_MAX = WORKER_PACE.length;
/** The picture on the button that makes a worker better */
export const UPGRADE_PIC = 'up-arrow';

/** What it costs (building points) to take a worker from this level to the next. */
export const upgradePrice = (lvl: number): number => 8 * lvl * lvl;

/** The best level a worker may be raised to at this farm level: the farm must have grown too. */
export const workerCap = (farmLevel: number): number => Math.max(1, Math.min(WORKER_MAX, 1 + Math.floor(farmLevel / 6)));

export function workerPrice(hired: number): number {
  return 12 + 9 * hired + Math.floor(hired * hired / 2);
}

// ----- levels -----

export const MAX_LEVEL = 40;

/** Farm points needed to go from this level to the next. */
export function pointsFor(level: number): number {
  return 30 + 19 * (level - 1);
}

/** Orders are taken from this level on. */
export const ORDERS_LEVEL = 2;

/** A field costs a little more each time; this is the most it can cost. */
export const FIELD_PRICE_STEP = 2;
export const FIELD_PRICE_MAX = 20;

// ----- medals: for the album -----

export interface Medal {
  id: string;
  pic: string;
  /** which count it looks at */
  stat: StatKey;
  /** how much of it is needed */
  goal: number;
}

export type StatKey = 'harvests' | 'produce' | 'orders' | 'cooked' | 'jobs' | 'rounds' | 'gathered' | 'level' | 'plots' | 'animals' | 'kinds' | 'workers' | 'pens';

const M = (stat: StatKey, pic: string, ...goals: number[]): Medal[] => goals.map((goal) => ({ id: `${stat}-${goal}`, pic, stat, goal }));

export const MEDALS: Medal[] = [
  ...M('harvests', 'carrot', 1, 25, 100, 300, 800),
  ...M('produce', 'egg', 1, 25, 100, 300),
  ...M('orders', 'package', 1, 10, 40, 120),
  ...M('cooked', 'cooking', 1, 10, 40, 120),
  ...M('jobs', 'clipboard', 1, 10, 40, 120),
  ...M('rounds', 'droplet', 10, 50, 200, 500),
  ...M('level', 'glowing-star', 5, 10, 20, 30, 40),
  ...M('plots', 'world-map', 3, 6, 10, 20, 40),
  ...M('gathered', 'wood', 20, 100, 400, 1500),
  ...M('workers', 'construction-worker', 1, 3, 6, 12),
  ...M('pens', 'house-with-garden', 1, 3, 6, 12),
  ...M('animals', 'red-heart', 3, 8, 15, 24),
  ...M('kinds', 'open-book', 10, 25, 50, KINDS.length - WONDERS.length),
];

/** Pictures the farm's screens use besides those of the goods and kinds. */
export const FARM_PICS = [
  'droplet', 'seedling', 'herb', 'shopping-cart', 'clipboard', 'package', 'cooking', 'basket', 'open-book', 'raised-hand',
  'glowing-star', 'locked', 'red-heart', 'sparkles', 'wrapped-gift', 'world-map', 'hammer', 'check-mark-button', 'tractor', 'right-arrow', 'egg', 'carrot', 'magnifying-glass-tilted-left',
  'wood', 'rock', 'brick', 'axe', 'pick', 'cow-face', 'construction-worker', 'hammer-and-wrench', 'house-with-garden', 'thought-balloon', 'zzz',
];

/** The names of everything, for the voice. */
export function farmNames(lang: Lang): string[] {
  return [...GOODS.map((g) => g.name[lang]), ...KINDS.map((k) => k.name[lang]), ...MATS.map((m) => m.name[lang]), ...WORKER_TYPES.map((w) => w.name[lang])];
}

/** Every picture of the picture set that the farm needs. */
export function farmPics(): string[] {
  const out = new Set<string>(FARM_PICS);
  for (const g of GOODS) out.add(g.pic);
  for (const k of KINDS) if (!k.pic.startsWith('art:')) out.add(k.pic);
  for (const m of MEDALS) out.add(m.pic);
  for (const m of MATS) if (!m.pic.startsWith('art:')) out.add(m.pic);
  for (const w of WORKER_TYPES) out.add(w.pic);
  return [...out];
}
