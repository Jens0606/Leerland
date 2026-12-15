// What an animal needs from its enclosure, and how happy it should be as a result. Pure.
import { ITEM } from './catalogue';
import { wallNeed } from './b6a-tiles';
import { speciesOf } from './data';
import type { Exhibit, Layout } from './layout';
import { depthNeeded, isSwimmer, tankShape, tooShallow } from './tank';
import { STAGE_SIGHT, stageOf } from './growth';
import { likedHere } from './toys';
import type { Habitat, Species, Terrain, Zoo, ZooAnimal } from './types';

/** Which ground suits a habitat, and how well (1 is perfect). */
export const SUITS: Record<Habitat, Partial<Record<Terrain, number>>> = {
  savanna: { savanna: 1, grass: 0.5, sand: 0.3, rock: 0.2 },
  forest: { forest: 1, grass: 0.5, jungle: 0.5, mud: 0.2 },
  jungle: { jungle: 1, forest: 0.6, wetland: 0.4, mud: 0.3 },
  desert: { sand: 1, rock: 0.5, savanna: 0.4 },
  arctic: { snow: 1, ice: 1, rock: 0.3 },
  ocean: { ocean: 1, water: 0.4, rock: 0.5 },
  wetland: { wetland: 1, mud: 1, water: 0.9, grass: 0.4, forest: 0.2 },
  grass: { grass: 1, forest: 0.5, savanna: 0.5 },
  rock: { rock: 1, grass: 0.4, sand: 0.3, snow: 0.2, ocean: 0.6, water: 0.7 },
  aviary: { forest: 1, jungle: 1, grass: 0.8, wetland: 0.6, savanna: 0.5 },
  reptile: { sand: 1, rock: 1, jungle: 0.6, savanna: 0.6, wetland: 0.4 },
  farm: { grass: 1, savanna: 0.6, forest: 0.4 },
};

/** Whether an animal can stand (or swim) on a tile: sea animals only in water, land animals not in the deep sea, and wading only if they like water. */
export function canStandOn(sp: Species, t: Terrain): boolean {
  if (sp.habitat === 'ocean') return t === 'ocean' || t === 'water';
  if (t === 'ocean') return isSwimmer(sp);
  if (t === 'water') return sp.needsWater;
  return true;
}

/** How well the ground of an enclosure suits a species, 0..1. Water tiles do not count against land animals (up to a third of the tiles). */
export function groundFit(sp: Species, ex: Exhibit): number {
  const swims = isSwimmer(sp);
  const suits = swims ? { ...SUITS[sp.habitat], water: 1, ocean: 0.9 } : SUITS[sp.habitat];
  const total = ex.tiles.length;
  if (!total) return 0;
  const wet = (ex.terrain.water ?? 0) + (ex.terrain.ocean ?? 0);
  const aquatic = sp.habitat === 'ocean' || (swims && (ex.terrain.ocean ?? 0) > 0);
  const denom = aquatic ? total : Math.max(1, total - Math.min(wet, Math.floor(total / 3)));
  let sum = 0;
  for (const [t, n] of Object.entries(ex.terrain) as Array<[Terrain, number]>) sum += (suits[t] ?? 0) * n;
  return Math.min(1, sum / denom);
}

export function aviaryOk(ex: Exhibit): boolean {
  const total = Object.values(ex.fence).reduce((a, b) => a + (b ?? 0), 0);
  return total > 0 && (ex.fence.mesh ?? 0) === total;
}

export interface Needs {
  /** 0..1 how well the ground suits */
  fit: number;
  /** tiles of the enclosure that are free, and the tiles all its animals need (for the card) */
  free: number;
  want: number;
  /** free tiles per tile needed, capped at 1 */
  space: number;
  water: boolean;
  shelter: boolean;
  /** a tree or a bush gives shade (true as well when this kind does not need it) */
  shade: boolean;
  /** this kind of animal wants shade (the list shows it only then) */
  needShade: boolean;
  /** 0..1 */
  social: number;
  enrich: number;
  /** a predator shares the enclosure with animals that are not predators */
  mixed: boolean;
  weakFence: boolean;
  /** the wall level this kind needs for full safety (1, 3 or 4: see b6a-wall.ts) and whether the pen's wall is below it (only counted above what weakFence already says) */
  wallNeed: number;
  wallShort: boolean;
  noMesh: boolean;
  /** a sea animal or a reptile in a home that is not walled with glass all round (an aquarium, a reptile house) */
  noGlass: boolean;
  /** a sea animal (or a swimmer) in a glass tank that is not deep enough for how big it is: it needs a bigger tank */
  shallow: boolean;
  /** how deep the tank is and how deep it must be (steps of depth; 0 when the enclosure is not a tank) */
  depth: number;
  needDepth: number;
  /** (for the card) the most important thing that is wrong, or null */
  worst: null | 'ground' | 'space' | 'water' | 'shelter' | 'shade' | 'social' | 'mixed' | 'fence' | 'mesh' | 'glass' | 'enrich';
}

/** The homes whose animals want a tree or a bush to stand in the shade of (polar, sea, rock and reptile homes do not). */
const SHADY: ReadonlySet<Habitat> = new Set<Habitat>(['savanna', 'forest', 'jungle', 'grass', 'farm', 'wetland', 'desert', 'aviary']);
export const wantsShade = (sp: Species): boolean => SHADY.has(sp.habitat);
/** Enrichment (0..1) from which an animal counts as having something to do. */
export const PLAY_OK = 0.4;

/** Tiles of an enclosure that are not covered by a thing. */
export function freeTiles(ex: Exhibit): number {
  let covered = 0;
  for (const it of ex.items) {
    const d = ITEM.get(it.kind);
    if (d) covered += d.w * d.h; // (turned or not, it takes as many)
  }
  return Math.max(0, ex.tiles.length - covered);
}

export function animalsIn(zoo: Zoo, L: Layout, ex: Exhibit): ZooAnimal[] {
  return zoo.animals.filter((a) => {
    const j = (Math.floor(a.y) - L.minY) * L.w + (Math.floor(a.x) - L.minX);
    return j >= 0 && j < L.ex.length && L.ex[j] === ex.id;
  });
}

/** The space an animal takes (a baby takes half). */
export const room = (sp: Species, baby: boolean): number => sp.space * (baby ? 0.5 : 1);

export function needsOf(_zoo: Zoo, ex: Exhibit, sp: Species, all: ZooAnimal[]): Needs {
  const mine = all.filter((a) => a.sp === sp.id);
  const needRoom = all.reduce((n, a) => n + room(speciesOf(a.sp) ?? sp, a.baby), 0);
  const space = needRoom <= 0 ? 1 : Math.min(1, freeTiles(ex) / needRoom);
  const water = !sp.needsWater || ex.water || sp.habitat === 'ocean';
  const shelter = sp.habitat === 'ocean' || ex.shelters > 0;
  const needShade = wantsShade(sp);
  const shade = !needShade || ex.plants > 0;
  const adults = mine.filter((a) => !a.baby).length || mine.length;
  const social = adults >= sp.social[0] ? (adults >= sp.social[1] ? 1 : 0.9) : Math.max(0.2, (0.6 * adults) / Math.max(1, sp.social[0]));
  // (the toys that suit this kind count for more: toys.ts)
  const enrich = Math.min(1, (ex.enrich + likedHere(sp, ex.items).length * 1.5) / (3 + all.length));
  const predators = all.some((a) => speciesOf(a.sp)?.predator);
  const prey = all.some((a) => !speciesOf(a.sp)?.predator);
  const mixed = predators && prey;
  const weakFence = (sp.predator || sp.size >= 3) && ex.weakest < 3;
  const need = wallNeed(sp);
  const wallShort = need >= 4 && !weakFence && ex.wallLevel < need;
  const noMesh = sp.habitat === 'aviary' && !aviaryOk(ex);
  const noGlass = (sp.habitat === 'ocean' || sp.habitat === 'reptile') && !ex.glass;
  const shallow = tooShallow(ex, sp);
  let fit = groundFit(sp, ex);
  if (noMesh || noGlass) fit *= 0.4;
  else if (shallow) fit *= 0.7;
  let worst: Needs['worst'] = null;
  if (mixed) worst = 'mixed';
  else if (shallow) worst = 'glass';
  else if (fit < 0.5) worst = noMesh ? 'mesh' : noGlass ? 'glass' : 'ground';
  else if (!water) worst = 'water';
  else if (space < 0.7) worst = 'space';
  else if (!shelter) worst = 'shelter';
  else if (!shade) worst = 'shade';
  else if (social < 0.7) worst = 'social';
  else if (weakFence) worst = 'fence';
  else if (enrich < PLAY_OK) worst = 'enrich';
  return { fit, free: freeTiles(ex), want: Math.round(needRoom * 10) / 10, space, water, shelter, shade, needShade, social, enrich, mixed, weakFence, wallNeed: need, wallShort, noMesh, noGlass, shallow, depth: tankShape(ex)?.depth ?? 0, needDepth: tankShape(ex) ? depthNeeded(sp) : 0, worst };
}

/** How happy the animal should be, 0..100, given what it needs and how it is right now. */
export function targetHappy(a: ZooAnimal, n: Needs): number {
  let v = 0.21 * (a.food / 100) + 0.22 * n.fit + 0.14 * n.space + 0.1 * n.social + 0.07 * (n.shelter ? 1 : 0) + 0.07 * (n.water ? 1 : 0) + 0.06 * n.enrich + 0.03 * (n.shade ? 1 : 0) + 0.1 * (1 - a.dirt / 100);
  v *= 0.6 + 0.4 * (a.health / 100);
  if (n.mixed) v -= 0.35;
  if (n.weakFence) v -= 0.05;
  if (n.wallShort) v -= 0.03;
  return Math.max(0, Math.min(100, Math.round(v * 100)));
}

/** What a visitor sees in an animal: its appeal, more when it is happy (and cute babies). */
export const sightOf = (a: ZooAnimal, sp: Species): number => sp.appeal * (a.happy / 100) * STAGE_SIGHT[stageOf(a)];
