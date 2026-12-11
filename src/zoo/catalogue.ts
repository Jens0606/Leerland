// Everything that can be bought for the zoo, besides the animals themselves (those are in species/):
// paths, fences, ground, buildings, decorations, staff and land. Pure data, so the tests, the voice
// list and the balance checks can read it. Ids are stable once written.
import type { Lang } from '../i18n';
import type { FenceKind, PathKind, StaffKind, Terrain } from './types';

type Name = Record<Lang, string>;
const N = (af: string, en: string): Name => ({ af, en });

export type Cat = 'animals' | 'paths' | 'fences' | 'ground' | 'food' | 'shops' | 'comfort' | 'fun' | 'scenery' | 'habitat' | 'staff' | 'land';
export const CATS: Cat[] = ['animals', 'paths', 'fences', 'ground', 'habitat', 'food', 'shops', 'comfort', 'fun', 'scenery', 'staff', 'land'];
export const CAT_NAME: Record<Cat, Name> = {
  animals: N('Diere', 'Animals'), paths: N('Paaie', 'Paths'), fences: N('Heinings', 'Fences'), ground: N('Grond', 'Ground'),
  habitat: N('Hok-goed', 'Enclosure things'), food: N('Kos en drinkgoed', 'Food and drinks'), shops: N('Winkels', 'Shops'),
  comfort: N('Gaste-gemak', 'Guest comfort'), fun: N('Pret', 'Fun'), scenery: N('Tuin en prag', 'Scenery'), staff: N('Personeel', 'Staff'), land: N('Grond koop', 'Buy land'),
};
export const CAT_ICON: Record<Cat, string> = {
  animals: 'lion', paths: 'person-walking', fences: 'fence', ground: 'herb', habitat: 'rock', food: 'hamburger', shops: 'shopping-bags',
  comfort: 'toilet', fun: 'carousel-horse', scenery: 'deciduous-tree', staff: 'construction-worker', land: 'world-map',
};

// ----- paths, fences, ground -----

export interface PathInfo { id: PathKind; name: Name; price: number; colour: string; edge: string; /** adds to how nice the zoo looks, 0..2 */ nice: number; stars: number }
export const PATHS: PathInfo[] = [
  { id: 'dirt', name: N('Grondpad', 'Dirt path'), price: 1, colour: '#c9a878', edge: '#a8875a', nice: 0, stars: 0 },
  { id: 'stone', name: N('Klippad', 'Stone path'), price: 3, colour: '#c8c8c8', edge: '#9a9a9a', nice: 1, stars: 0 },
  { id: 'brick', name: N('Baksteenpad', 'Brick path'), price: 5, colour: '#c2715a', edge: '#97503d', nice: 1, stars: 1 },
  { id: 'wood', name: N('Houtbrug-pad', 'Boardwalk'), price: 8, colour: '#b98a55', edge: '#8a6335', nice: 2, stars: 2 },
];
export const PATH = new Map(PATHS.map((p) => [p.id, p]));

export interface FenceInfo { id: FenceKind; name: Name; price: number; /** how strong: 1 wire/wood, 2 stone/mesh, 3 glass/moat */ strength: number; colour: string; stars: number; tall: number }
export const FENCES: FenceInfo[] = [
  { id: 'wire', name: N('Draadheining', 'Wire fence'), price: 4, strength: 1, colour: '#8d99a6', stars: 0, tall: 14 },
  { id: 'wood', name: N('Houtheining', 'Wooden fence'), price: 7, strength: 1, colour: '#a9794a', stars: 0, tall: 16 },
  { id: 'mesh', name: N('Voëlnet', 'Aviary mesh'), price: 12, strength: 2, colour: '#aab4be', stars: 1, tall: 40 },
  { id: 'stone', name: N('Klipmuur', 'Stone wall'), price: 14, strength: 3, colour: '#a39e94', stars: 1, tall: 22 },
  { id: 'moat', name: N('Grag', 'Moat'), price: 20, strength: 3, colour: '#4aa3df', stars: 2, tall: 0 },
  { id: 'glass', name: N('Glaswand', 'Glass wall'), price: 25, strength: 3, colour: '#bfe6f5', stars: 2, tall: 26 },
];
export const FENCE = new Map(FENCES.map((f) => [f.id, f]));
/** A gate costs this many pieces of the fence it sits in. */
export const GATE_FACTOR = 2;

export interface GroundInfo { id: Terrain; name: Name; price: number; stars: number }
export const GROUNDS: GroundInfo[] = [
  { id: 'grass', name: N('Gras', 'Grass'), price: 1, stars: 0 },
  { id: 'savanna', name: N('Savanne', 'Savanna'), price: 2, stars: 0 },
  { id: 'forest', name: N('Woud-grond', 'Forest floor'), price: 3, stars: 0 },
  { id: 'jungle', name: N('Oerwoud-grond', 'Jungle floor'), price: 4, stars: 1 },
  { id: 'sand', name: N('Sand', 'Sand'), price: 2, stars: 0 },
  { id: 'rock', name: N('Rotsgrond', 'Rocky ground'), price: 4, stars: 0 },
  { id: 'mud', name: N('Modder', 'Mud'), price: 2, stars: 0 },
  { id: 'snow', name: N('Sneeu en ys', 'Snow and ice'), price: 5, stars: 1 },
  { id: 'water', name: N('Water', 'Water'), price: 6, stars: 0 },
  { id: 'ocean', name: N('Seewater', 'Sea water'), price: 10, stars: 1 },
];
export const GROUND = new Map(GROUNDS.map((g) => [g.id, g]));

// ----- things that stand on the ground -----

export type Tag =
  | 'food' | 'drink' | 'snack' | 'restaurant' | 'souvenir'
  | 'toilet' | 'bench' | 'bin' | 'fountain' | 'firstaid' | 'info' | 'lamp' | 'atm' | 'parking' | 'sign'
  | 'ride' | 'playground' | 'show'
  | 'shelter' | 'water' | 'toy' | 'perch' | 'feeder' | 'tree' | 'rock' | 'scenery';

/** What one use does to a guest (negative hunger, thirst or bladder is relief). */
export interface Fx { hunger?: number; thirst?: number; bladder?: number; energy?: number; happy?: number }

export interface Item {
  id: string;
  cat: Cat;
  name: Name;
  /** footprint in tiles */
  w: number;
  h: number;
  price: number;
  /** dollars a day */
  upkeep: number;
  stars: number;
  tag: Tag;
  /** what a guest pays for one use */
  fee: number;
  fx: Fx;
  /** seconds a use takes */
  time: number;
  /** how many can use it at once */
  spots: number;
  /** 0..5: a pretty sight for guests, or enrichment inside an enclosure */
  appeal: number;
  /** blocks walking */
  solid: boolean;
}

interface Extra { fee?: number; fx?: Fx; time?: number; spots?: number; appeal?: number; solid?: boolean; upkeep?: number; stars?: number }
const ITEMS_LIST: Item[] = [];
function I(id: string, cat: Cat, af: string, en: string, w: number, h: number, price: number, tag: Tag, x: Extra = {}): void {
  ITEMS_LIST.push({
    id, cat, name: N(af, en), w, h, price, upkeep: x.upkeep ?? Math.max(0, Math.round(price / 90)), stars: x.stars ?? 0, tag,
    fee: x.fee ?? 0, fx: x.fx ?? {}, time: x.time ?? 6, spots: x.spots ?? 1, appeal: x.appeal ?? 0, solid: x.solid ?? true,
  });
}

// food and drinks: a guest pays `fee`, and hunger/thirst go down
I('burger-stall', 'food', 'Burgerkraampie', 'Burger stall', 1, 1, 180, 'food', { fee: 6, fx: { hunger: -45, thirst: 10, happy: 4 }, spots: 2 });
I('hotdog-stand', 'food', 'Worsbroodjie-kraam', 'Hot dog stand', 1, 1, 160, 'food', { fee: 5, fx: { hunger: -40, thirst: 8, happy: 3 }, spots: 2 });
I('drinks-stall', 'food', 'Koeldrankkraam', 'Cool drinks stall', 1, 1, 120, 'drink', { fee: 3, fx: { thirst: -55, happy: 2 }, spots: 2, time: 4 });
I('ice-cream-stall', 'food', 'Roomyskraampie', 'Ice cream stall', 1, 1, 150, 'snack', { fee: 4, fx: { hunger: -15, thirst: -20, happy: 8 }, spots: 2, time: 4 });
I('popcorn-cart', 'food', 'Springmielie-karretjie', 'Popcorn cart', 1, 1, 140, 'snack', { fee: 3, fx: { hunger: -20, thirst: 10, happy: 5 }, time: 4 });
I('coffee-cart', 'food', 'Tee- en koffiekar', 'Tea and coffee cart', 1, 1, 150, 'drink', { fee: 3, fx: { thirst: -35, energy: 12, happy: 3 }, time: 5 });
I('pancake-stand', 'food', 'Pannekoekkraam', 'Pancake stand', 1, 1, 200, 'food', { fee: 5, fx: { hunger: -40, happy: 8 }, stars: 1, spots: 2 });
I('pizza-stand', 'food', 'Pizzakraam', 'Pizza stand', 1, 1, 220, 'food', { fee: 7, fx: { hunger: -55, thirst: 8, happy: 5 }, stars: 1, spots: 2 });
I('smoothie-bar', 'food', 'Skommelmelk-kroeg', 'Smoothie bar', 1, 1, 260, 'drink', { fee: 4, fx: { thirst: -50, hunger: -10, happy: 6 }, stars: 1, spots: 2 });
I('braai-area', 'food', 'Braaiplek', 'Braai area', 2, 2, 700, 'food', { fee: 8, fx: { hunger: -60, thirst: 5, happy: 9 }, stars: 2, spots: 4, time: 9 });
I('cafe', 'food', 'Kafee', 'Cafe', 2, 2, 900, 'restaurant', { fee: 9, fx: { hunger: -50, thirst: -50, energy: 20, happy: 6 }, stars: 2, spots: 6, time: 10 });
I('restaurant', 'food', 'Restaurant', 'Restaurant', 3, 3, 2600, 'restaurant', { fee: 16, fx: { hunger: -80, thirst: -60, energy: 30, happy: 10 }, stars: 3, spots: 10, time: 14 });

// shops
I('postcard-stand', 'shops', 'Poskaartjie-staander', 'Postcard stand', 1, 1, 120, 'souvenir', { fee: 2, fx: { happy: 3 }, time: 3 });
I('cap-stand', 'shops', 'Hoedekraam', 'Cap stand', 1, 1, 250, 'souvenir', { fee: 7, fx: { happy: 6 }, time: 4 });
I('face-paint', 'shops', 'Gesigverf-kraam', 'Face painting', 1, 1, 280, 'souvenir', { fee: 4, fx: { happy: 10 }, time: 8 });
I('plush-shop', 'shops', 'Speelgoeddier-winkel', 'Plush toy shop', 1, 1, 350, 'souvenir', { fee: 10, fx: { happy: 10 }, spots: 2, time: 5 });
I('book-shop', 'shops', 'Boekwinkel', 'Book shop', 2, 1, 900, 'souvenir', { fee: 12, fx: { happy: 8 }, stars: 1, spots: 3, time: 6 });
I('gift-shop', 'shops', 'Geskenkwinkel', 'Gift shop', 2, 2, 1100, 'souvenir', { fee: 15, fx: { happy: 14 }, stars: 2, spots: 5, time: 7 });
I('pet-shop', 'shops', 'Troeteldier-winkel', 'Pet shop', 2, 2, 1500, 'souvenir', { fee: 18, fx: { happy: 16 }, stars: 3, spots: 5, time: 7 });

// guest comfort
I('toilet', 'comfort', 'Toilet', 'Toilet', 1, 1, 90, 'toilet', { fx: { bladder: -100 }, time: 7 });
I('toilet-block', 'comfort', 'Toiletgebou', 'Toilet block', 2, 2, 320, 'toilet', { fx: { bladder: -100 }, time: 6, spots: 4, stars: 1 });
I('bench', 'comfort', 'Bankie', 'Bench', 1, 1, 35, 'bench', { fx: { energy: 45 }, time: 12, solid: false, appeal: 1 });
I('picnic-table', 'comfort', 'Piekniektafel', 'Picnic table', 2, 1, 90, 'bench', { fx: { energy: 50, happy: 3 }, time: 14, spots: 4, appeal: 1 });
I('rest-area', 'comfort', 'Rusplek met skaduwee', 'Shady rest area', 2, 2, 250, 'bench', { fx: { energy: 70, happy: 4 }, time: 14, spots: 6, stars: 1, appeal: 1 });
I('gazebo', 'comfort', 'Koepel', 'Gazebo', 2, 2, 420, 'bench', { fx: { energy: 60, happy: 6 }, time: 12, spots: 4, stars: 1, appeal: 2 });
I('bin', 'comfort', 'Asblik', 'Litter bin', 1, 1, 20, 'bin', { time: 2, solid: false, upkeep: 0 });
I('drinking-fountain', 'comfort', 'Drinkfontein', 'Drinking fountain', 1, 1, 60, 'fountain', { fx: { thirst: -40 }, time: 3, solid: false });
I('lamp-post', 'comfort', 'Lamppaal', 'Lamp post', 1, 1, 40, 'lamp', { solid: false, appeal: 1 });
I('info-kiosk', 'comfort', 'Inligtingskiosk', 'Information kiosk', 1, 1, 200, 'info', { fx: { happy: 4 }, time: 4 });
I('map-sign', 'comfort', 'Kaartbord', 'Map sign', 1, 1, 50, 'sign', { solid: false, appeal: 1 });
I('first-aid', 'comfort', 'Noodhulppos', 'First aid post', 1, 1, 300, 'firstaid', { stars: 1, upkeep: 6 });
I('atm', 'comfort', 'Kontantmasjien', 'Cash machine', 1, 1, 250, 'atm', { fx: { happy: 2 }, time: 4, stars: 1 });
I('car-park', 'comfort', 'Parkeerarea', 'Car park', 3, 2, 800, 'parking', { stars: 1, solid: false });

// fun
I('playground', 'fun', 'Speelpark', 'Playground', 3, 3, 900, 'playground', { fx: { happy: 15, energy: -10 }, time: 16, spots: 8, stars: 1, appeal: 2 });
I('bouncy-castle', 'fun', 'Springkasteel', 'Bouncy castle', 2, 2, 900, 'ride', { fee: 2, fx: { happy: 14, energy: -12 }, time: 14, spots: 6, stars: 1, appeal: 2 });
I('splash-pad', 'fun', 'Plas-speelplek', 'Splash pad', 2, 2, 1200, 'playground', { fx: { happy: 14, thirst: -10, energy: -8 }, time: 14, spots: 6, stars: 2, appeal: 2 });
I('carousel', 'fun', 'Mallemeule', 'Carousel', 2, 2, 1600, 'ride', { fee: 3, fx: { happy: 14 }, time: 12, spots: 6, stars: 2, appeal: 3 });
I('train-ride', 'fun', 'Dieretrein', 'Zoo train', 3, 3, 4000, 'ride', { fee: 5, fx: { happy: 16, energy: 10 }, time: 20, spots: 10, stars: 3, appeal: 4 });
I('show-arena', 'fun', 'Skouarena', 'Show arena', 4, 4, 5000, 'show', { fee: 4, fx: { happy: 20, energy: 10 }, time: 26, spots: 30, stars: 3, appeal: 5 });
I('safari-jeep', 'fun', 'Safari-rit', 'Safari jeep ride', 2, 2, 3500, 'ride', { fee: 6, fx: { happy: 18 }, time: 20, spots: 6, stars: 4, appeal: 4 });
I('ferris-wheel', 'fun', 'Reuserad', 'Big wheel', 3, 3, 6000, 'ride', { fee: 6, fx: { happy: 20 }, time: 24, spots: 12, stars: 4, appeal: 5 });
I('monorail', 'fun', 'Eenspoortrein', 'Monorail', 3, 2, 7500, 'ride', { fee: 7, fx: { happy: 20, energy: 12 }, time: 24, spots: 12, stars: 5, appeal: 5 });

// scenery (trees and so on; inside an enclosure they are shade and something to enjoy)
const T = (id: string, af: string, en: string, price: number, appeal: number, stars = 0, tag: Tag = 'tree', w = 1): void => I(id, 'scenery', af, en, w, w, price, tag, { appeal, stars, upkeep: 0 });
T('acacia', 'Kameeldoringboom', 'Acacia tree', 40, 2);
T('baobab', 'Kremetartboom', 'Baobab', 260, 4, 1, 'tree', 2);
T('oak', 'Eikeboom', 'Oak tree', 50, 2);
T('pine', 'Denneboom', 'Pine tree', 45, 2);
T('palm', 'Palmboom', 'Palm tree', 55, 2);
T('birch', 'Berkeboom', 'Birch tree', 45, 2);
T('jacaranda', 'Jakarandaboom', 'Jacaranda', 90, 3, 1);
T('fever-tree', 'Koorsboom', 'Fever tree', 70, 3);
T('banana-tree', 'Piesangboom', 'Banana tree', 60, 2);
T('bamboo', 'Bamboes', 'Bamboo', 35, 2);
T('cactus', 'Kaktus', 'Cactus', 30, 1);
T('aloe', 'Aalwyn', 'Aloe', 30, 1);
T('bush', 'Bos', 'Bush', 15, 1, 0, 'scenery');
T('fynbos', 'Fynbos', 'Fynbos', 25, 2, 0, 'scenery');
T('hedge', 'Heining-heg', 'Hedge', 12, 1, 0, 'scenery');
T('flower-bed', 'Blombedding', 'Flower bed', 30, 2, 0, 'scenery');
T('sunflowers', 'Sonneblomme', 'Sunflowers', 35, 2, 0, 'scenery');
T('rock', 'Rots', 'Rock', 20, 1, 0, 'rock');
T('boulder', 'Rotsblok', 'Boulder', 90, 2, 0, 'rock', 2);
T('statue-lion', 'Leeu-standbeeld', 'Lion statue', 350, 3, 1, 'scenery');
T('statue-elephant', 'Olifant-standbeeld', 'Elephant statue', 600, 4, 2, 'scenery');
T('garden-fountain', 'Tuinfontein', 'Fountain', 700, 4, 2, 'scenery', 2);
T('pond', 'Visdam', 'Pond', 400, 4, 1, 'water', 2);
T('wishing-well', 'Wensput', 'Wishing well', 300, 3, 1, 'scenery');
T('arch', 'Blommeboog', 'Flower arch', 220, 3, 1, 'scenery');
T('flagpole', 'Vlagpaal', 'Flag pole', 60, 1, 0, 'scenery');
T('totem', 'Totempaal', 'Totem pole', 260, 3, 1, 'scenery');
T('topiary', 'Gesnoeide diere-heg', 'Animal hedge', 320, 3, 1, 'scenery');
T('picnic-lawn', 'Piekniekgras', 'Picnic lawn', 80, 1, 0, 'scenery', 2);

// things for an enclosure: shelter, water, toys and food stations
const H = (id: string, af: string, en: string, w: number, price: number, tag: Tag, appeal: number, stars = 0): void => I(id, 'habitat', af, en, w, w, price, tag, { appeal, stars, upkeep: 0 });
H('wooden-hut', 'Houthuisie', 'Wooden shelter', 1, 80, 'shelter', 1);
H('burrow', 'Gat', 'Burrow', 1, 50, 'shelter', 0);
H('den', 'Hok', 'Den', 1, 70, 'shelter', 1);
H('nest-box', 'Nesboks', 'Nest box', 1, 40, 'shelter', 1);
H('reptile-hide', 'Skuilplek', 'Reptile hide', 1, 60, 'shelter', 1);
H('stable', 'Stal', 'Stable', 2, 220, 'shelter', 1);
H('cave', 'Grot', 'Cave', 2, 260, 'shelter', 2, 1);
H('igloo', 'Ysgrot', 'Ice den', 2, 240, 'shelter', 2, 1);
H('sea-cave', 'Seegrot', 'Sea cave', 1, 90, 'shelter', 2, 1);
H('water-trough', 'Drinkbak', 'Water trough', 1, 50, 'water', 0);
H('pool', 'Swembad', 'Pool', 2, 300, 'water', 2);
H('waterfall', 'Waterval', 'Waterfall', 2, 650, 'water', 4, 2);
H('log', 'Stomp', 'Log', 1, 20, 'toy', 1);
H('hay-bale', 'Hooibaal', 'Hay bale', 1, 25, 'feeder', 1);
H('feeding-station', 'Voerstasie', 'Feeding station', 1, 70, 'feeder', 1);
H('ball', 'Bal', 'Big ball', 1, 25, 'toy', 2);
H('rope-swing', 'Toutjie-swaai', 'Rope swing', 1, 60, 'toy', 2);
H('tyre-swing', 'Bandswaai', 'Tyre swing', 1, 55, 'toy', 2);
H('climbing-frame', 'Klimraam', 'Climbing frame', 2, 240, 'toy', 3, 1);
H('scratch-post', 'Krabpaal', 'Scratching post', 1, 45, 'toy', 2);
H('perch', 'Sitstok', 'Perch', 1, 35, 'perch', 2);
H('bird-bath', 'Voëlbad', 'Bird bath', 1, 55, 'water', 1);
H('rock-pile', 'Rotsstapel', 'Rock pile', 1, 60, 'toy', 2);
H('sun-rock', 'Son-rots', 'Sun rock', 1, 40, 'rock', 1);
H('termite-mound', 'Termietheuwel', 'Termite mound', 1, 70, 'toy', 2);
H('ice-slide', 'Yskoker', 'Ice slide', 2, 280, 'toy', 3, 1);
H('coral', 'Koraal', 'Coral', 1, 45, 'toy', 2, 1);
H('sea-plants', 'Seeplante', 'Sea plants', 1, 25, 'toy', 1, 1);
H('shipwreck', 'Skeepswrak', 'Shipwreck', 2, 320, 'toy', 4, 1);
H('mud-wallow', 'Modderbad', 'Mud wallow', 1, 45, 'toy', 2);

export const ITEMS: readonly Item[] = ITEMS_LIST;
export const ITEM = new Map(ITEMS_LIST.map((i) => [i.id, i]));
export const itemsOf = (cat: Cat): Item[] => ITEMS_LIST.filter((i) => i.cat === cat);

// ----- staff -----

export interface StaffInfo { id: StaffKind; name: Name; about: Name; /** dollars a day */ wage: number; /** dollars to hire */ hire: number; stars: number }
export const STAFF_TYPES: StaffInfo[] = [
  { id: 'keeper', name: N('Oppasser', 'Zookeeper'), about: N('Voer die diere en maak die hokke skoon.', 'Feeds the animals and cleans the enclosures.'), wage: 25, hire: 60, stars: 0 },
  { id: 'cleaner', name: N('Skoonmaker', 'Cleaner'), about: N('Tel rommel op en maak die asblikke leeg.', 'Picks up litter and empties the bins.'), wage: 15, hire: 40, stars: 0 },
  { id: 'vet', name: N('Veearts', 'Vet'), about: N('Genees siek diere.', 'Heals sick animals.'), wage: 40, hire: 120, stars: 1 },
  { id: 'attendant', name: N('Winkelhulp', 'Shop assistant'), about: N('Maak winkels en kraampies gouer en gelukkiger.', 'Makes shops and stalls quicker and friendlier.'), wage: 18, hire: 50, stars: 1 },
  { id: 'guide', name: N('Gids', 'Guide'), about: N('Vertel gaste van die diere, so hulle leer en geniet dit meer.', 'Tells guests about the animals, so they learn and enjoy it more.'), wage: 30, hire: 90, stars: 2 },
  { id: 'entertainer', name: N('Vermaker', 'Entertainer'), about: N('Maak gaste bly met grappies en dans.', 'Cheers up guests with jokes and dancing.'), wage: 30, hire: 90, stars: 2 },
];
export const STAFF = new Map(STAFF_TYPES.map((s) => [s.id, s]));

// ----- land -----

export const BLOCK = 12;
/** The price of the next block of land, when `owned` blocks are owned already. */
export function landPrice(owned: number): number {
  return Math.min(8000, Math.round((500 * 1.32 ** Math.max(0, owned - 1)) / 10) * 10);
}

// ----- what an animal costs to keep and what is paid for a baby -----

export const SELL_BACK = 0.5;
export const BABY_SELL = 0.45;
export const RESEARCH_FACTOR = 2.5;

// ----- the voice list -----

export function zooCatalogueNames(lang: Lang): string[] {
  const out: string[] = [];
  for (const c of CATS) out.push(CAT_NAME[c][lang]);
  for (const x of [...PATHS, ...FENCES, ...GROUNDS, ...ITEMS_LIST, ...STAFF_TYPES]) out.push(x.name[lang]);
  for (const s of STAFF_TYPES) out.push(s.about[lang]);
  return out;
}
