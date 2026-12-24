// What an animal needs, said before it is bought: water, shade, room (and how big a pen must be), friends, something to climb, what it
// eats and what climate it likes; and whether one of the child's pens could house it today. Pure: the shop card draws it.
import { speciesOf } from './data';
import { animalsIn, needsOf, PLAY_OK, room, wantsShade, type Needs } from './habitat';
import { layoutOf } from './layout';
import type { Diet, Habitat, Species, Zoo, ZooAnimal } from './types';

export type Climate = 'hotdry' | 'warm' | 'hotwet' | 'mild' | 'cold' | 'sea';
/** The climate that each kind of home stands for, in plain words. */
export const CLIMATE_OF: Record<Habitat, Climate> = {
  savanna: 'warm', forest: 'mild', jungle: 'hotwet', desert: 'hotdry', arctic: 'cold', ocean: 'sea', wetland: 'mild', grass: 'mild', rock: 'mild', aviary: 'mild', reptile: 'warm', farm: 'mild',
};

/** Animals that like to climb: they want a frame, a rope or a branch to play on. */
const CLIMBERS: ReadonlySet<string> = new Set(['primate', 'ape', 'sloth']);
export const climbs = (sp: Species): boolean => CLIMBERS.has(sp.shape) || /koala|red-panda|tree-kangaroo|binturong|ocelot|leopard$|jaguar/.test(sp.id);

export interface NeedFacts {
  water: boolean;
  shade: boolean;
  /** tiles of room each animal needs, and how many of its kind it wants to live with at least */
  room: number;
  friends: number;
  /** the smallest pen that fits one group of them, as the side of a square in tiles (fence included) */
  side: number;
  climbing: boolean;
  food: Diet;
  climate: Climate;
  ground: Habitat;
}

/** The side of the smallest square pen (fence round it included) for the first group of an animal, with room left for water, a shelter and a tree. */
export function penSide(sp: Species): number {
  const tiles = Math.ceil(room(sp, false) * Math.max(1, sp.social[0])) + 3;
  return Math.ceil(Math.sqrt(tiles)) + 2;
}

export function needFacts(sp: Species): NeedFacts {
  return {
    water: sp.needsWater || sp.habitat === 'ocean', shade: wantsShade(sp), room: sp.space, friends: sp.social[0], side: penSide(sp),
    climbing: climbs(sp), food: sp.diet, climate: CLIMATE_OF[sp.habitat], ground: sp.habitat,
  };
}

/** What a pen lacks for an animal. The first six must be put right (the animal would be unhappy); the last three are good to have. */
export type Lack = 'ground' | 'space' | 'water' | 'shelter' | 'mixed' | 'fence' | 'mesh' | 'glass' | 'shade' | 'play' | 'friends';
export const HARD: readonly Lack[] = ['ground', 'space', 'water', 'shelter', 'mixed', 'fence', 'mesh', 'glass'];

export interface House {
  /** `none`: no pen at all yet; `yes`: a pen could house it today; `not-yet`: the nearest pen still lacks something */
  state: 'none' | 'yes' | 'not-yet';
  /** the pen (its number in the layout) */
  pen: number;
  /** what is missing: the things to put right, and then the nice-to-haves (a tree, something to play with, a friend) */
  lacks: Lack[];
}

export function lacksOf(n: Needs): Lack[] {
  const out: Lack[] = [];
  if (n.noMesh) out.push('mesh');
  else if (n.noGlass || n.shallow) out.push('glass');
  else if (n.fit < 0.5) out.push('ground');
  if (n.space < 0.7) out.push('space');
  if (!n.water) out.push('water');
  if (!n.shelter) out.push('shelter');
  if (n.mixed) out.push('mixed');
  if (n.weakFence) out.push('fence');
  if (!n.shade) out.push('shade');
  if (n.enrich < PLAY_OK) out.push('play');
  if (n.social < 0.7) out.push('friends');
  return out;
}

/** A pretend newcomer (only its kind matters to the pen's needs). */
export const newcomer = (sp: string): ZooAnimal => ({ id: -1, sp, x: 0, y: 0, food: 100, health: 100, happy: 100, dirt: 0, age: 5, baby: false, tx: 0, ty: 0, wait: 0, dir: 1 });

/** Works out, for any species, whether a pen of this zoo could house it (the pens' animals are looked up once, so that a whole shop list is cheap). */
export function houser(zoo: Zoo): (sp: Species) => House {
  const L = layoutOf(zoo);
  const pens = L.exhibits.map((ex) => ({ ex, there: animalsIn(zoo, L, ex) }));
  return (sp) => {
    if (!pens.length) return { state: 'none', pen: -1, lacks: [] };
    let best: House | null = null;
    let bestScore = Infinity;
    for (const { ex, there } of pens) {
      // (friends do not count against a pen: the child can buy more than one)
      const n = needsOf(zoo, ex, sp, [...there, newcomer(sp.id)]);
      const lacks = lacksOf(n);
      const hard = lacks.filter((l) => HARD.includes(l)).length;
      const score = hard * 10 + lacks.length;
      if (score < bestScore) {
        bestScore = score;
        best = { state: hard === 0 ? 'yes' : 'not-yet', pen: ex.id, lacks };
      }
    }
    return best as House;
  };
}

/** Whether a pen that is already there is good for the first animal of the guided pen: the cheapest kind that one animal can live with alone. */
export function firstAnimalFor(zoo: Zoo, pen: number, isOpen: (s: Species) => boolean, all: readonly Species[]): Species | null {
  const L = layoutOf(zoo);
  const ex = L.exhibits[pen];
  if (!ex) return null;
  const there = animalsIn(zoo, L, ex);
  let best: Species | null = null;
  for (const sp of all) {
    if (!isOpen(sp) || sp.price > zoo.dollars || sp.predator || sp.habitat === 'ocean' || sp.habitat === 'aviary' || sp.habitat === 'reptile') continue;
    const lacks = lacksOf(needsOf(zoo, ex, sp, [...there, newcomer(sp.id)])).filter((l) => HARD.includes(l));
    if (lacks.length) continue;
    const key = (s: Species): number => (s.social[0] === 1 ? 0 : 1e6) + s.price;
    if (!best || key(sp) < key(best)) best = sp;
  }
  return best;
}

/** Looks a kind up by id for the card tests. */
export const needsOfId = (id: string): NeedFacts | null => {
  const sp = speciesOf(id);
  return sp ? needFacts(sp) : null;
};
