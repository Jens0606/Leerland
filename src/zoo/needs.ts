// "What I need": the checklist of an animal (or of every kind in a pen), each need a tick or a cross with the one thing that puts it right.
// Nothing here is new to the zoo: every line comes from what the simulation already counts (habitat.ts: ground, room, water, shelter, shade,
// friends, something to do, the fence; sim.ts: hunger, dirt and sickness; feeding.ts: the trough), so a tick is never a pretend tick.
// Pure (no screen): view-needs.ts draws it, and the fixes are the older actions of the zoo.
import { isOpen, paint, type Done } from './actions';
import { LEVELLED, wallNeed } from './b6a-tiles';
import { levelChoice } from './b6a-wall';
import { HEAL_COST } from './sim';
import { ITEM, GROUND } from './catalogue';
import { speciesOf } from './data';
import { foodsOf } from './diet';
import { LOW, TROUGH, troughsIn, troughState } from './feeding';
import { animalsIn, needsOf, PLAY_OK, SUITS, wantsShade, type Needs } from './habitat';
import { key, layoutOf, type Exhibit, type Layout } from './layout';
import { PIN_AT } from './restyle-a';
import { likedToys } from './toys';
import type { Habitat, Species, Terrain, Zoo, ZooAnimal } from './types';

export type NeedId = 'mixed' | 'vet' | 'hungry' | 'glass' | 'tank' | 'mesh' | 'ground' | 'water' | 'space' | 'shelter' | 'fence' | 'clean' | 'shade' | 'friends' | 'play' | 'trough';
/** `ok` a tick; `bad` must be put right (the animal is unhappy); `warn` is good to have (amber) */
export type NeedState = 'ok' | 'bad' | 'warn';
export type NeedFix =
  | { kind: 'place'; item: string }
  | { kind: 'feed' }
  | { kind: 'feedpen' }
  | { kind: 'grow' }
  | { kind: 'fence'; level: number }
  | { kind: 'fencecard' }
  | { kind: 'vet' }
  | { kind: 'clean' }
  | { kind: 'buy'; sp: string; n: number }
  | { kind: 'move'; animal: number }
  | { kind: 'ground'; terrain: Terrain }
  | { kind: 'none' };

export interface NeedRow {
  id: NeedId;
  state: NeedState;
  fix: NeedFix;
  /** dollars the fix costs (0 when free or unknown) */
  price: number;
  /** a number for the words: tiles wanted and free, friends missing, the wall level */
  n?: number;
  free?: number;
}

/** The order of the list: the worst thing first. */
export const NEED_ORDER: readonly NeedId[] = ['mixed', 'vet', 'hungry', 'glass', 'tank', 'mesh', 'ground', 'water', 'space', 'shelter', 'fence', 'clean', 'shade', 'friends', 'play', 'trough'];

/** The ground that suits a kind best (the one named like its home when that is perfect, else the best and then the cheapest). */
export function bestTerrain(sp: Pick<Species, 'habitat'>): Terrain {
  const suits = SUITS[sp.habitat];
  if ((suits[sp.habitat as Terrain] ?? 0) >= 1) return sp.habitat as Terrain;
  let best: Terrain = 'grass';
  let bv = -1;
  for (const [t, v] of Object.entries(suits) as Array<[Terrain, number]>) {
    const price = GROUND.get(t)?.price ?? 99;
    const bp = GROUND.get(best)?.price ?? 99;
    if (v > bv || (v === bv && price < bp)) { best = t; bv = v; }
  }
  return best;
}

/** The shelter for a kind: a nest for birds, a den for the big ones, a hollow log for the rest (none for sea animals). */
export function shelterFor(sp: Pick<Species, 'habitat' | 'size'>): string | null {
  if (sp.habitat === 'ocean') return null;
  if (sp.habitat === 'aviary') return 'nest';
  return sp.size >= 3 ? 'shelter-den' : 'log-hollow';
}

const TREE_OF: Partial<Record<Habitat, string>> = { savanna: 'tree-acacia', forest: 'tree-oak', jungle: 'tree-jungle', desert: 'tree-cactus', wetland: 'tree-willow', grass: 'tree-oak', farm: 'tree-oak', aviary: 'tree-oak', arctic: 'tree-snowpine', rock: 'tree-pine' };
/** The tree that gives a kind shade (null for kinds that want none). */
export const treeFor = (sp: Pick<Species, 'habitat'>): string | null => (wantsShade(sp as Species) ? TREE_OF[sp.habitat] ?? 'tree-oak' : null);

/** The toy a kind likes best that is open now (the ball when none is). */
export function toyFor(zoo: Zoo, sp: Species): string {
  for (const k of likedToys(sp)) { const d = ITEM.get(k); if (d && isOpen(zoo, k, d.stars)) return k; }
  return 'ball';
}

/** The water for a kind: a small pond (a sea animal lives in the water already). */
export const waterFor = (sp: Pick<Species, 'habitat'>): string | null => (sp.habitat === 'ocean' ? null : 'pond-small');

const price = (kind: string | null): number => (kind ? ITEM.get(kind)?.price ?? 0 : 0);

/** Whether a trough of the pen holds a food this kind eats, with something left in it. */
export function fedFromTrough(zoo: Zoo, ex: Pick<Exhibit, 'items'>, sp: Species): boolean {
  return troughsIn(ex).some((t) => { const s = troughState(zoo, t.id); return s !== null && s.fill > 0 && foodsOf(sp).includes(s.food); });
}

/**
 * The rows for a kind in a pen: `n` is what habitat.ts says the pen gives it, `mine` the animals of this kind that are looked at (one on the animal's
 * own card, all of them on the pen card: the worst one counts), `all` every animal of the pen.
 */
export function needRows(zoo: Zoo, ex: Exhibit, sp: Species, n: Needs, mine: ZooAnimal[], all: ZooAnimal[]): NeedRow[] {
  const rows: NeedRow[] = [];
  const row = (id: NeedId, ok: boolean, fix: NeedFix, cost = 0, extra: Partial<NeedRow> = {}, warn = false): void => {
    rows.push({ id, state: ok ? 'ok' : warn ? 'warn' : 'bad', fix: ok ? { kind: 'none' } : fix, price: ok ? 0 : cost, ...extra });
  };
  // the neighbours: a predator and its prey in one pen
  if (n.mixed) {
    const predator = all.find((a) => speciesOf(a.sp)?.predator) ?? mine[0];
    row('mixed', false, { kind: 'move', animal: (sp.predator ? mine[0] : predator)?.id ?? -1 });
  } else row('mixed', true, { kind: 'none' });
  // the animal itself: sick, hungry, dirty
  const sick = mine.filter((a) => a.ill || a.health < PIN_AT.health).length;
  row('vet', sick === 0, { kind: 'vet' }, HEAL_COST * Math.max(1, sick), { n: sick });
  const hungry = mine.filter((a) => a.food < LOW).length;
  row('hungry', hungry === 0, { kind: 'feedpen' }, 0, { n: hungry });
  // the house: glass, a deep enough tank, mesh, the ground
  if (sp.habitat === 'ocean' || sp.habitat === 'reptile' || n.noGlass) row('glass', !n.noGlass, { kind: 'fencecard' });
  if (n.shallow || n.needDepth > 0) row('tank', !n.shallow, { kind: 'grow' }, 0, { n: n.needDepth, free: n.depth });
  if (sp.habitat === 'aviary' || n.noMesh) row('mesh', !n.noMesh, { kind: 'fencecard' });
  const terrain = bestTerrain(sp);
  const groundTiles = ex.tiles.filter(([x, y]) => { const g = zoo.ground[key(x, y)] ?? 'grass'; return g !== terrain && !(terrain !== 'ocean' && terrain !== 'water' && (g === 'water' || g === 'ocean')); }).length;
  row('ground', n.fit >= 0.5 || n.noMesh || n.noGlass, { kind: 'ground', terrain }, groundTiles * (GROUND.get(terrain)?.price ?? 0), { n: Math.round(n.fit * 100) });
  row('water', n.water, waterFor(sp) ? { kind: 'place', item: waterFor(sp)! } : { kind: 'fencecard' }, price(waterFor(sp)));
  row('space', n.space >= 0.7, { kind: 'grow' }, 0, { n: Math.ceil(n.want), free: n.free });
  const shelter = shelterFor(sp);
  row('shelter', n.shelter, shelter ? { kind: 'place', item: shelter } : { kind: 'none' }, price(shelter));
  // the fence: strong enough for this kind (a one-tap upgrade when the wall has levels, else the fence card)
  const need = wallNeed(sp);
  const levelled = Object.keys(ex.fence).some((k) => LEVELLED.has(k as never));
  const fenceCost = levelled ? Math.max(0, levelChoice(zoo, layoutOf(zoo), ex.id, need).cost) : 0;
  row('fence', !n.weakFence && !n.wallShort, levelled ? { kind: 'fence', level: need } : { kind: 'fencecard' }, fenceCost, { n: need });
  const dirty = mine.filter((a) => a.dirt > PIN_AT.dirt).length;
  row('clean', dirty === 0, { kind: 'clean' }, 0, { n: dirty });
  const tree = treeFor(sp);
  if (n.needShade) row('shade', n.shade, tree ? { kind: 'place', item: tree } : { kind: 'none' }, price(tree));
  const adults = mine.filter((a) => !a.baby).length || mine.length;
  const missing = Math.max(0, sp.social[0] - adults);
  row('friends', n.social >= 0.7, { kind: 'buy', sp: sp.id, n: Math.max(1, missing) }, sp.price * Math.max(1, missing), { n: Math.max(1, missing) });
  const toy = toyFor(zoo, sp);
  row('play', n.enrich >= PLAY_OK, { kind: 'place', item: toy }, price(toy));
  // food in a trough: good to have (the keepers feed by hand too), amber when it is not there
  const troughs = troughsIn(ex).length;
  row('trough', fedFromTrough(zoo, ex, sp), troughs ? { kind: 'feed' } : { kind: 'place', item: TROUGH }, troughs ? 0 : price(TROUGH), {}, true);
  return rows;
}

const RANK: Record<NeedState, number> = { bad: 0, warn: 1, ok: 2 };
/** The rows with the worst first (the crosses, then the amber ones, then the ticks), each group in the order of the list. */
export function worstFirst(rows: NeedRow[]): NeedRow[] {
  return [...rows].sort((a, b) => RANK[a.state] - RANK[b.state] || NEED_ORDER.indexOf(a.id) - NEED_ORDER.indexOf(b.id));
}

/** The rows of one animal (null when it is not in a pen). */
export function animalNeeds(zoo: Zoo, animalId: number, L: Layout = layoutOf(zoo)): { ex: Exhibit; sp: Species; rows: NeedRow[] } | null {
  const a = zoo.animals.find((x) => x.id === animalId);
  const sp = a && speciesOf(a.sp);
  if (!a || !sp) return null;
  for (const ex of L.exhibits) {
    const all = animalsIn(zoo, L, ex);
    if (!all.some((x) => x.id === a.id)) continue;
    return { ex, sp, rows: needRows(zoo, ex, sp, needsOf(zoo, ex, sp, all), [a], all) };
  }
  return null;
}

/** The rows of every kind in a pen, the kind with the worst need first. */
export function penNeeds(zoo: Zoo, exId: number, L: Layout = layoutOf(zoo)): Array<{ sp: Species; animals: ZooAnimal[]; rows: NeedRow[] }> {
  const ex = L.exhibits[exId];
  if (!ex) return [];
  const all = animalsIn(zoo, L, ex);
  const bySp = new Map<string, ZooAnimal[]>();
  for (const a of all) bySp.set(a.sp, [...(bySp.get(a.sp) ?? []), a]);
  const out: Array<{ sp: Species; animals: ZooAnimal[]; rows: NeedRow[] }> = [];
  for (const [id, mine] of bySp) {
    const sp = speciesOf(id);
    if (!sp) continue;
    out.push({ sp, animals: mine, rows: needRows(zoo, ex, sp, needsOf(zoo, ex, sp, all), mine, all) });
  }
  const worst = (rows: NeedRow[]): number => Math.min(...rows.map((r) => (r.state === 'bad' ? NEED_ORDER.indexOf(r.id) : r.state === 'warn' ? 50 + NEED_ORDER.indexOf(r.id) : 99)));
  return out.sort((a, b) => worst(a.rows) - worst(b.rows));
}

/** How many crosses a list has (for the chip on a card). */
export const badCount = (rows: NeedRow[]): number => rows.filter((r) => r.state === 'bad').length;

/** Paints the whole floor of a pen with a ground (the water stays): one tap for "the right ground". */
export function regroundPen(zoo: Zoo, exId: number, terrain: Terrain): Done {
  const L = layoutOf(zoo);
  const ex = L.exhibits[exId];
  if (!ex) return { ok: false, why: 'nothing' };
  const wet = terrain === 'water' || terrain === 'ocean';
  const tiles = ex.tiles.filter(([x, y]) => { const g = zoo.ground[key(x, y)] ?? 'grass'; return g !== terrain && (wet || !(g === 'water' || g === 'ocean')); });
  if (!tiles.length) return { ok: false, why: 'nothing' };
  return paint(zoo, { type: 'ground', terrain }, tiles);
}
