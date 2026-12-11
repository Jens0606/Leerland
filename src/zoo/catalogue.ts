// Everything that can be bought for the zoo, besides the animals themselves (those are in species/):
// paths, fences, ground, buildings, decorations, staff and land. Pure data, so the tests, the voice
// list and the balance checks can read it. Ids are stable once written.
import type { Lang } from '../i18n';
import { ART_ITEMS } from './art/catalogue-art';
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
  animals: 'lion', paths: 'person-walking', fences: 'wood', ground: 'herb', habitat: 'rock', food: 'hamburger', shops: 'shopping-bags',
  comfort: 'toilet', fun: 'carousel-horse', scenery: 'deciduous-tree', staff: 'construction-worker', land: 'world-map',
};

// ----- paths, fences, ground -----

export interface PathInfo { id: PathKind; name: Name; price: number; colour: string; edge: string; /** adds to how nice the zoo looks, 0..2 */ nice: number; stars: number }
export const PATHS: PathInfo[] = [
  { id: 'dirt', name: N('Grondpad', 'Dirt path'), price: 1, colour: '#c9a878', edge: '#a8875a', nice: 0, stars: 0 },
  { id: 'stone', name: N('Klippad', 'Stone path'), price: 3, colour: '#c8c8c8', edge: '#9a9a9a', nice: 1, stars: 0 },
  { id: 'brick', name: N('Baksteenpad', 'Brick path'), price: 5, colour: '#c2715a', edge: '#97503d', nice: 1, stars: 1 },
  { id: 'wood', name: N('Plankpad', 'Boardwalk'), price: 8, colour: '#b98a55', edge: '#8a6335', nice: 2, stars: 2 },
  { id: 'plaza', name: N('Plein', 'Plaza'), price: 10, colour: '#d8d2c4', edge: '#b0a998', nice: 2, stars: 2 },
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
  { id: 'sand', name: N('Woestyn-sand', 'Desert sand'), price: 2, stars: 0 },
  { id: 'rock', name: N('Rotsgrond', 'Rocky ground'), price: 4, stars: 0 },
  { id: 'mud', name: N('Modder', 'Mud'), price: 2, stars: 0 },
  { id: 'wetland', name: N('Vleiland', 'Wetland'), price: 3, stars: 0 },
  { id: 'snow', name: N('Sneeu', 'Snow'), price: 5, stars: 1 },
  { id: 'ice', name: N('Ys', 'Ice'), price: 6, stars: 1 },
  { id: 'water', name: N('Vlak water', 'Shallow water'), price: 6, stars: 0 },
  { id: 'ocean', name: N('Diep seewater', 'Deep sea water'), price: 10, stars: 1 },
];
export const GROUND = new Map(GROUNDS.map((g) => [g.id, g]));

// ----- things that stand on the ground -----

export type Tag =
  | 'food' | 'drink' | 'snack' | 'restaurant' | 'souvenir'
  | 'toilet' | 'bench' | 'bin' | 'fountain' | 'firstaid' | 'info' | 'lamp' | 'atm' | 'parking' | 'sign'
  | 'ride' | 'playground' | 'show' | 'clinic' | 'staffroom'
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
  /** drawn as a building (otherwise as a piece of scenery); the art part's two lists are kept apart */
  building: boolean;
  /** may stand in water (rocks, coral and the like) */
  wet: boolean;
}

interface Extra { fee?: number; fx?: Fx; time?: number; spots?: number; appeal?: number; solid?: boolean; upkeep?: number; stars?: number; af?: string; en?: string; wet?: boolean }
const ITEMS_LIST: Item[] = [];
const ART_BY_ID = new Map(ART_ITEMS.map((a) => [a.id, a]));
/** Every item is one picture of the art part (same id): the name and the footprint come from there. */
function I(id: string, cat: Cat, price: number, tag: Tag, x: Extra = {}): void {
  const a = ART_BY_ID.get(id);
  if (!a) throw new Error(`zoo catalogue: no art for ${id}`);
  ITEMS_LIST.push({
    id, cat, name: N(x.af ?? a.af, x.en ?? a.en), w: a.w, h: a.h, price, upkeep: x.upkeep ?? Math.max(0, Math.round(price / 90)), stars: x.stars ?? 0, tag,
    fee: x.fee ?? 0, fx: x.fx ?? {}, time: x.time ?? 6, spots: x.spots ?? 1, appeal: x.appeal ?? 0, solid: x.solid ?? true, building: a.kind === 'building', wet: x.wet ?? false,
  });
}

// food and drinks: a guest pays `fee`, and hunger/thirst go down
I('stall-burger', 'food', 180, 'food', { af: 'Burgerkraampie', en: 'Burger stall', fee: 6, fx: { hunger: -45, thirst: 10, happy: 4 }, spots: 2 });
I('stall-drinks', 'food', 120, 'drink', { af: 'Koeldrankkraam', en: 'Cool drinks stall', fee: 3, fx: { thirst: -55, happy: 2 }, spots: 2, time: 4 });
I('stall-icecream', 'food', 150, 'snack', { af: 'Roomyskraampie', fx: { hunger: -15, thirst: -20, happy: 8 }, fee: 4, spots: 2, time: 4 });
I('stall-popcorn', 'food', 140, 'snack', { af: 'Springmielie-kraampie', fee: 3, fx: { hunger: -20, thirst: 10, happy: 5 }, time: 4 });
I('stall-pancakes', 'food', 200, 'food', { af: 'Pannekoekkraam', fee: 5, fx: { hunger: -40, happy: 8 }, stars: 1, spots: 2 });
I('stall-pizza', 'food', 220, 'food', { af: 'Pizzakraam', fee: 7, fx: { hunger: -55, thirst: 8, happy: 5 }, stars: 1, spots: 2 });
I('cafe', 'food', 900, 'restaurant', { fee: 9, fx: { hunger: -50, thirst: -50, energy: 20, happy: 6 }, stars: 1, spots: 6, time: 10 });
I('restaurant', 'food', 2600, 'restaurant', { fee: 16, fx: { hunger: -80, thirst: -60, energy: 30, happy: 10 }, stars: 3, spots: 10, time: 14 });

// shops
I('shop-souvenir', 'shops', 450, 'souvenir', { fee: 8, fx: { happy: 9 }, spots: 3, time: 5 });
I('gift-shop', 'shops', 1100, 'souvenir', { fee: 15, fx: { happy: 14 }, stars: 2, spots: 5, time: 7 });

// guest comfort
I('toilets', 'comfort', 150, 'toilet', { fx: { bladder: -100 }, time: 6, spots: 3 });
I('bench', 'comfort', 35, 'bench', { fx: { energy: 45 }, time: 12, solid: false, appeal: 1 });
I('picnic-table', 'comfort', 90, 'bench', { fx: { energy: 50, happy: 3 }, time: 14, spots: 4, appeal: 1 });
I('bin', 'comfort', 20, 'bin', { af: 'Asblik', time: 2, solid: false, upkeep: 0 });
I('drinking-fountain', 'comfort', 60, 'fountain', { fx: { thirst: -40 }, time: 3, solid: false });
I('lamp-post', 'comfort', 40, 'lamp', { solid: false, appeal: 1 });
I('signpost', 'comfort', 50, 'sign', { solid: false, appeal: 1 });
I('info-kiosk', 'comfort', 200, 'info', { fx: { happy: 4 }, time: 4 });
I('first-aid', 'comfort', 300, 'firstaid', { stars: 1, upkeep: 6 });
I('vet-clinic', 'comfort', 1500, 'clinic', { stars: 1, upkeep: 12, appeal: 1 });
I('staff-room', 'comfort', 600, 'staffroom', { stars: 1, upkeep: 4, appeal: 0 });
I('car-park', 'comfort', 800, 'parking', { stars: 1, solid: false });

// fun
I('playground', 'fun', 900, 'playground', { fx: { happy: 15, energy: -10 }, time: 16, spots: 8, stars: 1, appeal: 2 });
I('carousel', 'fun', 1600, 'ride', { fee: 3, fx: { happy: 14 }, time: 12, spots: 6, stars: 2, appeal: 3 });
I('train-ride', 'fun', 4000, 'ride', { fee: 5, fx: { happy: 16, energy: 10 }, time: 20, spots: 10, stars: 3, appeal: 4 });
I('show-arena', 'fun', 6000, 'show', { fee: 4, fx: { happy: 20, energy: 10 }, time: 26, spots: 30, stars: 3, appeal: 5 });
I('ferris-wheel', 'fun', 6000, 'ride', { fee: 6, fx: { happy: 20 }, time: 24, spots: 12, stars: 4, appeal: 5 });
// halls: indoor exhibitions that guests walk through (the animals of the zoo live in their enclosures)
I('aquarium-tank', 'fun', 3500, 'show', { af: 'Akwarium-saal', en: 'Aquarium hall', fee: 3, fx: { happy: 16 }, time: 16, spots: 14, stars: 2, appeal: 4 });
I('aviary-dome', 'fun', 3000, 'show', { af: 'Voëlhuis-koepel', en: 'Aviary dome', fee: 3, fx: { happy: 16 }, time: 16, spots: 14, stars: 2, appeal: 4 });
I('reptile-house', 'fun', 2400, 'show', { af: 'Reptielhuis', fee: 3, fx: { happy: 14 }, time: 14, spots: 12, stars: 1, appeal: 3 });

// scenery (trees and so on; inside an enclosure they are shade and something to enjoy)
const T = (id: string, price: number, appeal: number, stars = 0, tag: Tag = 'tree'): void => I(id, 'scenery', price, tag, { appeal, stars, upkeep: 0 });
T('tree-acacia', 40, 2);
T('tree-baobab', 260, 4, 1);
T('tree-oak', 50, 2);
T('tree-pine', 45, 2);
T('tree-palm', 55, 2);
T('tree-birch', 45, 2);
T('tree-willow', 70, 3);
T('tree-jungle', 80, 3);
T('tree-snowpine', 55, 2);
T('tree-bamboo', 35, 2);
T('tree-cactus', 30, 1);
T('tree-dead', 20, 1);
T('tree-autumn', 60, 3, 1);
T('bush', 15, 1, 0, 'scenery');
T('bush-flowers', 25, 2, 0, 'scenery');
T('hedge', 12, 1, 0, 'scenery');
T('flower-bed', 30, 2, 0, 'scenery');
T('flower-bed-round', 25, 2, 0, 'scenery');
T('statue-lion', 350, 3, 1, 'scenery');
T('statue-elephant', 600, 4, 2, 'scenery');
T('fountain', 700, 4, 2, 'scenery');
T('sand', 25, 0, 0, 'scenery');

// things for an enclosure: shelter, water, rocks, toys and food stations
const H = (id: string, price: number, tag: Tag, appeal: number, stars = 0, wet = false): void => I(id, 'habitat', price, tag, { appeal, stars, upkeep: 0, wet });
H('shelter-den', 160, 'shelter', 1);
H('log-hollow', 40, 'shelter', 1);
H('nest', 40, 'shelter', 1);
H('cliff', 260, 'shelter', 2, 1);
H('pond', 400, 'water', 2);
H('waterfall', 650, 'water', 4, 2);
H('rock-small', 20, 'rock', 1, 0, true);
H('rock-big', 45, 'rock', 1, 0, true);
H('boulders', 90, 'rock', 2, 0, true);
H('log', 20, 'toy', 1);
H('stump', 15, 'toy', 1);
H('feeding-station', 70, 'feeder', 1);
H('ball', 25, 'toy', 2);
H('rope-swing', 60, 'toy', 2);
H('tyre-swing', 55, 'toy', 2);
H('tyres', 30, 'toy', 1);
H('climbing-frame', 240, 'toy', 3, 1);
H('scratch-post', 45, 'toy', 2);
H('perch', 35, 'perch', 2);
H('termite-mound', 70, 'toy', 2);
H('mud-pit', 60, 'toy', 2);
H('ice-block', 40, 'toy', 1, 1, true);
H('ice-pile', 55, 'toy', 2, 1, true);
H('coral', 45, 'toy', 2, 1, true);
H('seaweed', 25, 'toy', 1, 1, true);
H('shipwreck', 320, 'toy', 4, 1, true);

/** Art that the zoo draws by itself and that is not for sale (the gate at the entrance). */
export const ART_NOT_FOR_SALE: readonly string[] = ['entrance-gate'];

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
