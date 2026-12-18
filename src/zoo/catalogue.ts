// Everything that can be bought for the zoo, besides the animals themselves (those are in species/):
// paths, fences, ground, buildings, decorations, staff and land. Pure data, so the tests, the voice
// list and the balance checks can read it. Ids are stable once written.
import type { Lang } from '../i18n';
import './b7b-art';
import { ART_ITEMS } from './art/catalogue-art';
import type { FenceKind, PathKind, StaffKind, Terrain } from './types';

type Name = Record<Lang, string>;
const N = (af: string, en: string): Name => ({ af, en });

export type Cat = 'animals' | 'plans' | 'paths' | 'fences' | 'ground' | 'food' | 'shops' | 'comfort' | 'fun' | 'scenery' | 'habitat' | 'toys' | 'staff' | 'land';
export const CATS: Cat[] = ['animals', 'plans', 'paths', 'fences', 'ground', 'habitat', 'toys', 'food', 'shops', 'comfort', 'fun', 'scenery', 'staff', 'land'];
export const CAT_NAME: Record<Cat, Name> = {
  animals: N('Diere', 'Animals'), plans: N('Hokke', 'Exhibits'), paths: N('Paaie', 'Paths'), fences: N('Heinings', 'Fences'), ground: N('Grond', 'Ground'),
  habitat: N('Woonplek', 'Habitat'), toys: N('Speel en kos', 'Play and food'), food: N('Kos en drinkgoed', 'Food and drinks'), shops: N('Winkels', 'Shops'),
  comfort: N('Gaste-gemak', 'Guest comfort'), fun: N('Pret', 'Fun'), scenery: N('Tuin en prag', 'Scenery'), staff: N('Personeel', 'Staff'), land: N('Grond koop', 'Buy land'),
};
export const CAT_ICON: Record<Cat, string> = {
  animals: 'lion', plans: 'building-construction', paths: 'person-walking', fences: 'wood', ground: 'herb', habitat: 'rock', toys: 'teddy-bear', food: 'hamburger', shops: 'shopping-bags',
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
  { id: 'glass', name: N('Glaswand', 'Glass wall'), price: 25, strength: 3, colour: '#bfe6f5', stars: 1, tall: 26 },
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
  | 'ride' | 'playground' | 'show' | 'hall' | 'clinic' | 'staffroom' | 'night'
  | 'shelter' | 'water' | 'toy' | 'perch' | 'feeder' | 'tree' | 'rock' | 'scenery'
  | 'shade' | 'photo' | 'petting'
  | 'breeding' | 'visitors';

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
/** What guests pay at stalls and rides, against the first draft of the prices (learning pays most of what a zoo costs). */
const FEE_SCALE = 0.3;

/** Every item is one picture of the art part (same id): the name and the footprint come from there. */
function I(id: string, cat: Cat, price: number, tag: Tag, x: Extra = {}): void {
  const a = ART_BY_ID.get(id);
  if (!a) throw new Error(`zoo catalogue: no art for ${id}`);
  ITEMS_LIST.push({
    id, cat, name: N(x.af ?? a.af, x.en ?? a.en), w: a.w, h: a.h, price, upkeep: x.upkeep ?? Math.max(0, Math.round(price / 90)), stars: x.stars ?? 0, tag,
    fee: x.fee ? Math.max(1, Math.round(x.fee * FEE_SCALE)) : 0, fx: x.fx ?? {}, time: x.time ?? 6, spots: x.spots ?? 1, appeal: x.appeal ?? 0, solid: x.solid ?? true, building: a.kind === 'building', wet: x.wet ?? false,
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
// batch 7b: the Breeding Centre (levels 1 to 5; see b7b-breed.ts) and the Visitor Centre (stats, animal overview and the collector's album; see view-b7b.ts)
I('breeding-centre', 'comfort', 2400, 'breeding', { stars: 2, upkeep: 9, appeal: 2 });
I('visitor-centre', 'comfort', 1100, 'visitors', { stars: 2, upkeep: 5, appeal: 1 });

// fun
I('playground', 'fun', 900, 'playground', { fx: { happy: 15, energy: -10 }, time: 16, spots: 8, stars: 1, appeal: 2 });
I('carousel', 'fun', 1600, 'ride', { fee: 3, fx: { happy: 14 }, time: 12, spots: 6, stars: 2, appeal: 3 });
I('train-ride', 'fun', 4000, 'ride', { fee: 5, fx: { happy: 16, energy: 10 }, time: 20, spots: 10, stars: 3, appeal: 4 });
I('show-arena', 'fun', 6000, 'show', { fee: 4, fx: { happy: 20, energy: 10 }, time: 26, spots: 30, stars: 3, appeal: 5 });
I('ferris-wheel', 'fun', 6000, 'ride', { fee: 6, fx: { happy: 20 }, time: 24, spots: 12, stars: 4, appeal: 5 });
// halls: indoor exhibitions that guests walk through (the animals of the zoo live in their enclosures: an Aquarium,
// an Aviary and a Reptile house are enclosures, see ExhibitKind in layout.ts)
I('aquarium-tank', 'fun', 3500, 'hall', { af: 'Akwarium-saal', en: 'Aquarium hall', fee: 3, fx: { happy: 16 }, time: 16, spots: 14, stars: 2, appeal: 4 });
I('aviary-dome', 'fun', 3000, 'hall', { af: 'Voëlhuis-koepel', en: 'Aviary dome', fee: 3, fx: { happy: 16 }, time: 16, spots: 14, stars: 2, appeal: 4 });
I('reptile-house', 'fun', 2400, 'hall', { af: 'Reptielhuis', fee: 3, fx: { happy: 14 }, time: 14, spots: 12, stars: 1, appeal: 3 });

// the night zoo (opens after closing, see hours.ts) and the animal hospital and conservation centre (also a vet clinic, see rescue.ts)
I('night-zoo', 'fun', 3200, 'night', { af: 'Nag-dieretuin', en: 'Night Zoo', fee: 3, fx: { happy: 16 }, time: 14, spots: 12, stars: 2, appeal: 4, upkeep: 14 });
I('conservation-centre', 'comfort', 5200, 'clinic', { af: 'Dierehospitaal en bewaringsentrum', en: 'Animal hospital & conservation centre', stars: 3, upkeep: 25, appeal: 2 });

// scenery (trees and so on; inside an enclosure they are shade and something to enjoy)
const T = (id: string, price: number, appeal: number, stars = 0, tag: Tag = 'tree', cat: Cat = 'scenery'): void => I(id, cat, price, tag, { appeal, stars, upkeep: 0 });
T('tree-acacia', 8, 2);
T('tree-baobab', 90, 4, 1);
T('tree-oak', 10, 2);
T('tree-pine', 9, 2);
T('tree-palm', 10, 2);
T('tree-birch', 9, 2);
T('tree-willow', 14, 3);
T('tree-jungle', 15, 3);
T('tree-snowpine', 10, 2);
T('tree-bamboo', 7, 2);
T('tree-cactus', 6, 1);
T('tree-dead', 4, 1);
T('tree-autumn', 12, 3, 1);
T('bush', 4, 1, 0, 'scenery');
T('bush-flowers', 6, 2, 0, 'scenery');
T('hedge', 4, 1, 0, 'scenery');
T('flower-bed', 30, 2, 0, 'scenery');
T('flower-bed-round', 25, 2, 0, 'scenery');
T('statue-lion', 350, 3, 1, 'scenery');
T('statue-elephant', 600, 4, 2, 'scenery');
T('fountain', 700, 4, 2, 'scenery');
T('sand', 25, 0, 0, 'scenery');

// things for an enclosure: shelter, water, rocks, toys and food stations
const H = (id: string, price: number, tag: Tag, appeal: number, stars = 0, wet = false): void => I(id, 'habitat', price, tag, { appeal, stars, upkeep: 0, wet });
H('shelter-den', 25, 'shelter', 1);
H('log-hollow', 6, 'shelter', 1);
H('nest', 6, 'shelter', 1);
H('cliff', 60, 'shelter', 2, 1);
H('pond-small', 20, 'water', 1);
H('pond', 60, 'water', 2);
H('waterfall', 250, 'water', 4, 2);
H('rock-small', 3, 'rock', 1, 0, true);
H('rock-big', 6, 'rock', 1, 0, true);
H('boulders', 15, 'rock', 2, 0, true);
H('log', 3, 'toy', 1);
H('stump', 3, 'toy', 1);
H('feeding-station', 12, 'feeder', 1);
H('ball', 5, 'toy', 2);
H('rope-swing', 15, 'toy', 2);
H('tyre-swing', 15, 'toy', 2);
H('tyres', 8, 'toy', 1);
H('climbing-frame', 90, 'toy', 3, 1);
H('scratch-post', 10, 'toy', 2);
H('perch', 6, 'perch', 2);
H('termite-mound', 20, 'toy', 2);
H('mud-pit', 12, 'toy', 2);
H('ice-block', 8, 'toy', 1, 1, true);
H('ice-pile', 12, 'toy', 2, 1, true);
H('coral', 10, 'toy', 2, 1, true);
H('seaweed', 5, 'toy', 1, 1, true);
H('shipwreck', 120, 'toy', 4, 1, true);
// for the bottom of a water tank
H('kelp', 8, 'toy', 2, 1, true);
H('anemone', 10, 'toy', 2, 1, true);
H('treasure-chest', 40, 'toy', 3, 1, true);
H('rock-arch', 100, 'toy', 4, 2, true);

// batch 3: a food trough that keepers fill, and toys for enrichment (the Play and food tab also lists the older toys that animals love)
const PLAY = (id: string, price: number, tag: Tag, appeal: number): void => I(id, 'toys', price, tag, { appeal, upkeep: 0 });
PLAY('food-trough', 15, 'feeder', 1);
PLAY('puzzle-feeder', 20, 'toy', 3);
PLAY('toy-mirror', 14, 'toy', 2);

// batch 4: shade for guests, a photo spot and the petting corner (a thing that makes a pen with gentle animals a place to pet them)
I('shade-sail', 'comfort', 60, 'shade', { af: 'Skadunet', en: 'Shade sail', solid: false, appeal: 1, upkeep: 0 });
I('photo-spot', 'comfort', 45, 'photo', { af: 'Fotoplek', en: 'Photo spot', solid: false, appeal: 2, upkeep: 0 });
I('pet-corner', 'fun', 350, 'petting', { af: 'Troeteldierhoekie', en: 'Petting corner', stars: 1, appeal: 3, upkeep: 2 });

// batch 5: the zoo shop (prices set by the child, see b5.ts), a cheap little zoo train (at most two), lamps in two more styles, statues, tulips and a paw sign
I('zoo-shop', 'shops', 700, 'souvenir', { fee: 8, fx: { happy: 8 }, spots: 3, time: 5, stars: 1, upkeep: 5, appeal: 1 });
I('zoo-train', 'fun', 1200, 'ride', { fee: 5, fx: { happy: 14, energy: 8 }, time: 16, spots: 6, stars: 1, appeal: 3, upkeep: 6 });
I('lamp-lantern', 'comfort', 55, 'lamp', { solid: false, appeal: 1, upkeep: 0 });
I('lamp-globe', 'comfort', 65, 'lamp', { solid: false, appeal: 1, upkeep: 0 });
I('sign-paw', 'comfort', 60, 'sign', { solid: false, appeal: 1, upkeep: 0 });
T('statue-giraffe', 500, 3, 1, 'scenery');
T('statue-penguin', 450, 3, 1, 'scenery');
T('flower-tulips', 35, 2, 0, 'scenery');

// batch 6: ten more shops (2 by 1 tiles, each with its own sign on the roof). A guest pays `fee`; what a shop does gets better with its level (b6b.ts), and the
// weather matters a little: ice cream, slushies and juice sell more on a hot day, hot drinks and waffles more on a cold or rainy one.
I('shop-slushy', 'food', 260, 'drink', { fee: 4, fx: { thirst: -50, happy: 6 }, spots: 2, time: 4, upkeep: 3, appeal: 1 });
I('shop-icecream', 'food', 380, 'snack', { fee: 5, fx: { hunger: -15, thirst: -20, happy: 9 }, spots: 3, time: 4, stars: 1, upkeep: 4, appeal: 1 });
I('shop-waffle', 'food', 420, 'food', { fee: 6, fx: { hunger: -40, happy: 8 }, spots: 3, time: 6, stars: 1, upkeep: 4, appeal: 1 });
I('shop-hotdog', 'food', 300, 'food', { fee: 5, fx: { hunger: -45, thirst: 8, happy: 4 }, spots: 2, time: 5, upkeep: 3, appeal: 1 });
I('shop-candyfloss', 'food', 280, 'snack', { fee: 3, fx: { hunger: -8, happy: 10 }, spots: 2, time: 4, upkeep: 3, appeal: 1 });
I('shop-hotdrinks', 'food', 320, 'drink', { fee: 4, fx: { thirst: -40, energy: 10, happy: 6 }, spots: 2, time: 5, upkeep: 3, appeal: 1 });
I('shop-juice', 'food', 300, 'drink', { fee: 4, fx: { thirst: -55, happy: 4 }, spots: 2, time: 4, upkeep: 3, appeal: 1 });
I('shop-cupcake', 'food', 340, 'snack', { fee: 4, fx: { hunger: -20, happy: 8 }, spots: 2, time: 4, stars: 1, upkeep: 3, appeal: 1 });
I('shop-pretzel', 'food', 260, 'food', { fee: 4, fx: { hunger: -30, happy: 4 }, spots: 2, time: 4, upkeep: 3, appeal: 1 });
I('shop-toys', 'shops', 600, 'souvenir', { fee: 9, fx: { happy: 10 }, spots: 3, time: 5, stars: 1, upkeep: 5, appeal: 1 });

/** Art that the zoo draws by itself and that is not for sale (the gate at the entrance). */
export const ART_NOT_FOR_SALE: readonly string[] = ['entrance-gate'];

/** The tiles a thing takes, across and down: a thing that is turned (`f`) takes them the other way round. */
export const sizeOf = (def: { w: number; h: number }, it: { f?: boolean }): { w: number; h: number } => (it.f ? { w: def.h, h: def.w } : { w: def.w, h: def.h });

export const ITEMS: readonly Item[] = ITEMS_LIST;
export const ITEM = new Map(ITEMS_LIST.map((i) => [i.id, i]));
/** Plants that the Habitat tab offers beside the things made for pens (they stay in the Scenery tab too, and count as scenery for guests). */
const HABITAT_PLANTS: ReadonlySet<string> = new Set(['tree-acacia', 'tree-oak', 'tree-pine', 'tree-palm', 'tree-birch', 'tree-willow', 'tree-jungle', 'tree-snowpine', 'tree-bamboo', 'tree-cactus', 'tree-dead', 'tree-autumn', 'tree-baobab', 'bush', 'bush-flowers', 'hedge']);
/** The older toys that the Play and food tab shows as well (they stay in Habitat too). */
const PLAY_OLD: ReadonlySet<string> = new Set(['ball', 'rope-swing', 'tyre-swing', 'tyres', 'climbing-frame', 'scratch-post', 'termite-mound', 'mud-pit', 'perch', 'log', 'stump', 'feeding-station', 'ice-block']);
export const itemsOf = (cat: Cat): Item[] => ITEMS_LIST.filter((i) => i.cat === cat || (cat === 'habitat' && HABITAT_PLANTS.has(i.id)) || (cat === 'toys' && PLAY_OLD.has(i.id)));

// ----- staff -----

export interface StaffInfo { id: StaffKind; name: Name; about: Name; /** dollars a day */ wage: number; /** dollars to hire */ hire: number; stars: number }
export const STAFF_TYPES: StaffInfo[] = [
  { id: 'keeper', name: N('Oppasser', 'Zookeeper'), about: N('Voer die diere en maak die hokke skoon.', 'Feeds the animals and cleans the enclosures.'), wage: 25, hire: 60, stars: 0 },
  { id: 'cleaner', name: N('Skoonmaker', 'Cleaner'), about: N('Tel rommel op en maak die asblikke leeg.', 'Picks up litter and empties the bins.'), wage: 15, hire: 40, stars: 0 },
  { id: 'vet', name: N('Veearts', 'Vet'), about: N('Genees siek diere.', 'Heals sick animals.'), wage: 40, hire: 120, stars: 1 },
  { id: 'attendant', name: N('Winkelhulp', 'Shop assistant'), about: N('Maak winkels en kraampies gouer en gelukkiger.', 'Makes shops and stalls quicker and friendlier.'), wage: 18, hire: 50, stars: 1 },
  { id: 'guide', name: N('Gids', 'Guide'), about: N('Vertel gaste van die diere, so hulle leer en geniet dit meer.', 'Tells guests about the animals, so they learn and enjoy it more.'), wage: 30, hire: 90, stars: 2 },
  { id: 'entertainer', name: N('Vermaker', 'Entertainer'), about: N('Maak gaste bly met grappies en dans.', 'Cheers up guests with jokes and dancing.'), wage: 30, hire: 90, stars: 2 },
  { id: 'security', name: N('Veiligheidswag', 'Security guard'), about: N('Hou die skare kalm en gelukkig, so min mense kla oor gedrang en rommel.', 'Keeps the crowds calm and happy, so fewer guests mind crowds and litter.'), wage: 22, hire: 70, stars: 1 },
  { id: 'photographer', name: N('Fotograaf', 'Photographer'), about: N('Neem blye foto’s van gaste by die diere.', 'Takes happy photos of guests next to the animals.'), wage: 20, hire: 60, stars: 1 },
  { id: 'mascot', name: N('Maskot', 'Mascot'), about: N('’n Dier-kostuum wat gaste, veral kinders, opvrolik.', 'A costumed animal that cheers guests up, especially children.'), wage: 28, hire: 80, stars: 2 },
  { id: 'ranger', name: N('Wildwagter', 'Ranger'), about: N('Stap om die hokke, hou almal veilig en gerus.', 'Walks round the pens and keeps everyone safe and calm.'), wage: 28, hire: 80, stars: 1 },
];
export const STAFF = new Map(STAFF_TYPES.map((s) => [s.id, s]));

// ----- land -----

export const BLOCK = 12;
/** The price of the next block of land, when `owned` blocks are owned already. */
export function landPrice(owned: number): number {
  return Math.min(8000, Math.round((500 * 1.32 ** Math.max(0, owned - 1)) / 10) * 10);
}

// ----- exhibit plans: a whole enclosure in one drag -----

/** A ready-made enclosure: the child drags a rectangle and gets the ground, the fence, a gate and the first things inside. */
export interface Plan {
  id: string;
  name: Name;
  about: Name;
  /** what the ring round it is made of */
  fence: FenceKind;
  /** the gate (strong like the fence: a moat gets a stone gate) */
  gate: FenceKind;
  ground: Terrain;
  /** a small pool of water for animals that drink and wade */
  pool: boolean;
  /** a block of land that stands in the water (a tank: a ledge to rest on) */
  ledge?: Terrain;
  /** things put inside (a shelter, a nest) */
  items: string[];
  /** the smallest rectangle (tiles across, fence included) */
  min: number;
  stars: number;
  /** the picture of the menu card: an animal that lives there */
  sample: string;
}
export const PLANS: Plan[] = [
  { id: 'paddock', name: N('Grasveld', 'Grass paddock'), about: N('Grasgrond met ’n houtheining vir weidiere.', 'Grass with a wooden fence, for meadow animals.'), fence: 'wood', gate: 'wood', ground: 'grass', pool: false, items: [], min: 4, stars: 0, sample: 'american-bison' },
  { id: 'savanna', name: N('Savanne', 'Savanna yard'), about: N('Savanne-grond en ’n klipmuur vir groot Afrika-diere.', 'Savanna ground and a stone wall, for big African animals.'), fence: 'stone', gate: 'stone', ground: 'savanna', pool: false, items: [], min: 4, stars: 0, sample: 'plains-zebra' },
  { id: 'forest', name: N('Woud', 'Forest'), about: N('Woud-grond met ’n klipmuur.', 'Forest floor with a stone wall.'), fence: 'stone', gate: 'stone', ground: 'forest', pool: false, items: [], min: 4, stars: 0, sample: 'red-fox' },
  { id: 'jungle', name: N('Oerwoud', 'Jungle'), about: N('Oerwoud-grond met ’n klipmuur.', 'Jungle floor with a stone wall.'), fence: 'stone', gate: 'stone', ground: 'jungle', pool: false, items: [], min: 4, stars: 1, sample: 'jaguar' },
  { id: 'desert', name: N('Woestyn', 'Desert'), about: N('Woestyn-sand met ’n klipmuur.', 'Desert sand with a stone wall.'), fence: 'stone', gate: 'stone', ground: 'sand', pool: false, items: [], min: 4, stars: 0, sample: 'bactrian-camel' },
  { id: 'polar', name: N('Pool', 'Polar'), about: N('Sneeu en ’n klipmuur vir pikkewyne en ysbere.', 'Snow and a stone wall, for penguins and polar bears.'), fence: 'stone', gate: 'stone', ground: 'snow', pool: false, items: [], min: 4, stars: 1, sample: 'emperor-penguin' },
  { id: 'wetland', name: N('Vleiland', 'Wetland'), about: N('Vleiland-grond met ’n klipmuur vir kleiner diere en voëls.', 'Wetland ground with a stone wall, for waders and swimmers.'), fence: 'stone', gate: 'stone', ground: 'wetland', pool: false, items: [], min: 4, stars: 0, sample: 'capybara' },
  { id: 'rocks', name: N('Rotse', 'Rocky hills'), about: N('Rotsgrond met ’n klipmuur vir bergdiere.', 'Rocky ground with a stone wall, for mountain animals.'), fence: 'stone', gate: 'stone', ground: 'rock', pool: false, items: [], min: 4, stars: 1, sample: 'alpine-ibex' },
  { id: 'moat', name: N('Grag-hok', 'Moat yard'), about: N('’n Grag in plaas van ’n muur: gaste sien alles, die diere bly binne.', 'A moat instead of a wall: guests see everything and the animals stay in.'), fence: 'moat', gate: 'stone', ground: 'savanna', pool: false, items: [], min: 5, stars: 2, sample: 'african-lion' },
  { id: 'aviary', name: N('Voëlhuis', 'Aviary'), about: N('Voëlnet om en bo: voëls kan nie wegvlieg nie.', 'Bird mesh all round: birds cannot fly away.'), fence: 'mesh', gate: 'mesh', ground: 'forest', pool: false, items: [], min: 4, stars: 1, sample: 'scarlet-macaw' },
  { id: 'aquarium', name: N('Akwarium', 'Aquarium'), about: N('Glaswande en diep seewater vir seediere.', 'Glass walls and deep sea water for sea animals.'), fence: 'glass', gate: 'glass', ground: 'ocean', pool: false, items: [], min: 5, stars: 1, sample: 'clownfish' },
  { id: 'tank', name: N('Tenk', 'Tank'), about: N('’n Hoë glastenk met diep water en ’n rotsrand: die diere swem agter die glas.', 'A tall glass tank with deep water and a rocky ledge: the animals swim behind the glass.'), fence: 'glass', gate: 'glass', ground: 'ocean', pool: false, ledge: 'rock', items: [], min: 6, stars: 1, sample: 'bottlenose-dolphin' },
  { id: 'reptile', name: N('Reptielhuis', 'Reptile house'), about: N('Glaswande en warm sand vir slange en akkedisse.', 'Glass walls and warm sand for snakes and lizards.'), fence: 'glass', gate: 'glass', ground: 'sand', pool: false, items: [], min: 4, stars: 1, sample: 'bearded-dragon' },
];
export const PLAN = new Map(PLANS.map((p) => [p.id, p]));
/** The biggest plan rectangle (tiles across). */
export const PLAN_MAX = 18;

// ----- animal shows in the arena -----

/** The times of the day (game minutes) when the arena has a show, and how long a show goes on. */
export const SHOW_TIMES: readonly number[] = [11 * 60, 14 * 60, 16 * 60 + 30];
export const SHOW_LENGTH = 45;
/** Animals that can perform in a show: seals and sea lions, dolphins, parrots, elephants, penguins ... (by id). */
const SHOW_CAST = /sea-lion|seal|dolphin|macaw|parrot|cockatoo|kea|elephant|penguin|otter|walrus|orca|beluga|toucan|eagle|hornbill|llama|camel|chimpanzee|orangutan|monkey|meerkat|kookaburra/;
export const canPerform = (speciesId: string): boolean => SHOW_CAST.test(speciesId);

// ----- what an animal costs to keep and what is paid for a baby -----

/** What is paid back for a thing, a fence, a path or an animal that is sold again (the child decided: 70 %). */
export const SELL_BACK = 0.7;
export const BABY_SELL = 0.45;
export const RESEARCH_FACTOR = 2.5;

// ----- the voice list -----

export function zooCatalogueNames(lang: Lang): string[] {
  const out: string[] = [];
  for (const c of CATS) out.push(CAT_NAME[c][lang]);
  for (const x of [...PATHS, ...FENCES, ...GROUNDS, ...ITEMS_LIST, ...STAFF_TYPES]) out.push(x.name[lang]);
  for (const s of STAFF_TYPES) out.push(s.about[lang]);
  for (const p of PLANS) out.push(p.name[lang], p.about[lang]);
  return out;
}
