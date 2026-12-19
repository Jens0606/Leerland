// Walls of an enclosure that can be upgraded (batch 6): level 1 basic wood, 2 strong timber, 3 stone, 4 iron bars, 5 glass and steel, each
// stronger than the one before and a different picture, and a colour from a palette of ten for the whole pen. The level of a fence tile is
// kept in `zoo.extra.b6a.walls` (a tile with no entry is a basic wall: wire and wood are level 1, stone is level 3). Pure (no screen).
import { GATE_FACTOR } from './catalogue';
import { starsFor, fail, type Done } from './actions';
import { key, unkey, type Exhibit, type Layout } from './layout';
import { curve, quote as quoteLevel, track, type Quote } from './b6a-levels';
import { WALL_COLOURS, WALL_MAX, type WallMark } from './b6a-state';
import { LEVELLED, BASE_LEVEL, tileColour, tileLevel, marks } from './b6a-tiles';
import type { Zoo } from './types';

export { wallNeed } from './b6a-tiles';
export { LEVELLED, tileColour, tileLevel, tileLevel as tileStrength, forgetWall, pruneWalls, wallLook } from './b6a-tiles';

export { WALL_COLOURS, WALL_MAX };

/** Level 2 costs 10 dollars a tile, each step after that a little under twice the one before (10, 18, 32, 58); the gate tile costs double. Level 3 needs one star, 4 two, 5 three. */
export const WALL_TRACK = track('wall', curve(10, 1.8, WALL_MAX), [0, 0, 0, 1, 2, 3]);

export interface WallLevelInfo { id: number; af: string; en: string; about: { af: string; en: string }; tall: number }
export const WALL_LEVELS: WallLevelInfo[] = [
  { id: 1, af: 'Gewone hout', en: 'Basic wood', about: { af: 'Eenvoudige houtplanke.', en: 'Simple wooden planks.' }, tall: 18 },
  { id: 2, af: 'Sterk hout', en: 'Strong timber', about: { af: 'Dik, hoë houtpale.', en: 'Thick, tall timber posts.' }, tall: 24 },
  { id: 3, af: 'Klip', en: 'Stone', about: { af: 'ʼN Stewige klipmuur.', en: 'A solid stone wall.' }, tall: 22 },
  { id: 4, af: 'Ysterstawe', en: 'Iron bars', about: { af: 'Swaar ysterstawe op ŉ klipvoet.', en: 'Heavy iron bars on a stone foot.' }, tall: 30 },
  { id: 5, af: 'Glas en staal', en: 'Glass and steel', about: { af: 'Staalraam met glas en ŉ ligstrook.', en: 'Steel frame with glass and a light strip.' }, tall: 34 },
];

/** The wall palette: index 0 is the natural look of each level. */
export interface WallColour { id: number; hex: string; af: string; en: string }
export const WALL_PALETTE: WallColour[] = [
  { id: 0, hex: '#b08850', af: 'Natuurlik', en: 'Natural' },
  { id: 1, hex: '#d9473f', af: 'Rooi', en: 'Red' },
  { id: 2, hex: '#ee8b2b', af: 'Oranje', en: 'Orange' },
  { id: 3, hex: '#f3cb3a', af: 'Geel', en: 'Yellow' },
  { id: 4, hex: '#5fae4a', af: 'Groen', en: 'Green' },
  { id: 5, hex: '#2fa39a', af: 'Seegroen', en: 'Teal' },
  { id: 6, hex: '#3b7fd1', af: 'Blou', en: 'Blue' },
  { id: 7, hex: '#8a5bc4', af: 'Pers', en: 'Purple' },
  { id: 8, hex: '#ec7fb0', af: 'Pienk', en: 'Pink' },
  { id: 9, hex: '#f2efe6', af: 'Wit', en: 'White' },
];

/** The fence tiles that belong to an enclosure: the ones that touch its ground (also across a corner, so the corner posts are part of it). */
export function wallTiles(zoo: Pick<Zoo, 'fences'>, L: Layout, ex: Exhibit): string[] {
  const out = new Set<string>();
  for (const [x, y] of ex.tiles) {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const k = key(x + dx, y + dy);
      if (zoo.fences[k]) out.add(k);
    }
  }
  void L;
  return [...out].sort();
}

export interface PenWall {
  tiles: string[];
  /** the level of the weakest levelled tile (the pen's wall level), and the level of the strongest */
  level: number;
  top: number;
  /** some tiles are a special wall (glass, mesh, moat) and cannot be upgraded */
  special: number;
  /** how many tiles are still below the given level */
  below: (lvl: number) => number;
  /** the colour shared by most tiles (0 natural) */
  colour: number;
  /** how many of the levelled tiles are gates */
  gates: number;
  levelled: number;
}

export function penWall(zoo: Pick<Zoo, 'fences' | 'extra'>, L: Layout, ex: Exhibit): PenWall {
  const tiles = wallTiles(zoo, L, ex);
  let level = WALL_MAX;
  let top = 1;
  let special = 0;
  let gates = 0;
  let levelled = 0;
  const lv: number[] = [];
  const cc = new Map<number, number>();
  for (const k of tiles) {
    const f = zoo.fences[k];
    if (!LEVELLED.has(f.k)) { special++; continue; }
    const l = tileLevel(zoo, k, f);
    lv.push(l);
    levelled++;
    if (f.gate) gates++;
    level = Math.min(level, l);
    top = Math.max(top, l);
    const c = tileColour(zoo, k, f);
    cc.set(c, (cc.get(c) ?? 0) + 1);
  }
  if (!levelled) level = special ? 5 : 1;
  let colour = 0;
  let best = -1;
  for (const [c, n] of cc) if (n > best) { best = n; colour = c; }
  return { tiles, level, top, special, gates, levelled, colour, below: (l) => lv.filter((x) => x < l).length };
}

/** The price of upgrading every tile of a pen by one level (a gate tile costs double), and whether it can be done now. */
export function upgradeQuote(zoo: Zoo, L: Layout, exId: number): (Quote & { tiles: number }) | null {
  const ex = L.exhibits[exId];
  if (!ex) return null;
  const pw = penWall(zoo, L, ex);
  if (!pw.levelled) return null;
  const to = pw.level + 1;
  let units = 0;
  for (const k of pw.tiles) {
    const f = zoo.fences[k];
    if (LEVELLED.has(f.k) && tileLevel(zoo, k, f) < to) units += f.gate ? GATE_FACTOR : 1;
  }
  const q = quoteLevel(WALL_TRACK, pw.level, units, zoo.dollars, starsFor(zoo));
  return { ...q, tiles: pw.below(to) };
}

type Saved = Array<[string, WallMark | undefined]>;

function setMarks(zoo: Zoo, list: Array<[string, WallMark | undefined]>): void {
  const m = marks(zoo);
  for (const [k, v] of list) if (v) m[k] = { ...v }; else delete m[k];
  zoo.rev++;
}

const same = (a: WallMark | undefined, b: WallMark | undefined): boolean => (!a && !b) || Boolean(a && b && a.l === b.l && a.c === b.c);

/** Upgrades the whole wall of a pen by one level (the tiles that are already higher stay as they are). One undo gives the dollars back. */
export function upgradeWalls(zoo: Zoo, L: Layout, exId: number): Done {
  const q = upgradeQuote(zoo, L, exId);
  const ex = L.exhibits[exId];
  if (!q || !ex) return fail('nothing');
  if (q.why === 'max' || q.why === 'none') return fail('nothing');
  if (q.why === 'stars') return fail('locked');
  if (q.why === 'money') return fail('money');
  const pw = penWall(zoo, L, ex);
  const before: Saved = [];
  const after: Saved = [];
  for (const k of pw.tiles) {
    const f = zoo.fences[k];
    if (!LEVELLED.has(f.k) || tileLevel(zoo, k, f) >= q.to) continue;
    before.push([k, marks(zoo)[k] ? { ...marks(zoo)[k] } : undefined]);
    after.push([k, { l: q.to, c: tileColour(zoo, k, f) }]);
  }
  zoo.dollars -= q.cost;
  setMarks(zoo, after);
  zoo.extra.b6a.upgraded += after.length;
  return {
    ok: true, cost: q.cost,
    undo: () => {
      // only the tiles that are still as the upgrade left them
      const back = before.filter(([k], i) => same(marks(zoo)[k], after[i][1]));
      if (!back.length) return false;
      setMarks(zoo, back);
      zoo.dollars += Math.round((q.cost * back.length) / before.length);
      zoo.extra.b6a.upgraded = Math.max(0, zoo.extra.b6a.upgraded - back.length);
      return true;
    },
  };
}

/** Paints the whole wall of a pen one colour from the palette (free). */
export function colourWalls(zoo: Zoo, L: Layout, exId: number, colour: number): Done {
  const ex = L.exhibits[exId];
  if (!ex || colour < 0 || colour >= WALL_COLOURS) return fail('nothing');
  const pw = penWall(zoo, L, ex);
  const before: Saved = [];
  const after: Saved = [];
  for (const k of pw.tiles) {
    const f = zoo.fences[k];
    if (!LEVELLED.has(f.k) || tileColour(zoo, k, f) === colour) continue;
    const l = tileLevel(zoo, k, f);
    before.push([k, marks(zoo)[k] ? { ...marks(zoo)[k] } : undefined]);
    // (a basic tile painted natural again has no entry at all)
    after.push([k, colour === 0 && l === (BASE_LEVEL[f.k] ?? 1) ? undefined : { l, c: colour }]);
  }
  if (!after.length) return fail('nothing');
  setMarks(zoo, after);
  return {
    ok: true, cost: 0,
    undo: () => {
      const back = before.filter(([k], i) => same(marks(zoo)[k], after[i][1]));
      if (!back.length) return false;
      setMarks(zoo, back);
      return true;
    },
  };
}

export const wallLevelName = (l: number, lang: 'af' | 'en'): string => WALL_LEVELS[Math.max(1, Math.min(WALL_MAX, l)) - 1][lang];

/** A tile key of a wall made into numbers (for tests). */
export const wallTilesXY = (zoo: Pick<Zoo, 'fences'>, L: Layout, ex: Exhibit): Array<[number, number]> => wallTiles(zoo, L, ex).map(unkey);


// ----- (zoo ux) choosing any level for the whole wall of a pen in one go -----

/** Part of the price of the steps that are taken away that comes back when a wall is made weaker (the same share as when a pen row is given back). */
export const WALL_REFUND_SHARE = 0.5;

export interface LevelChoice {
  /** the level asked for */
  to: number;
  /** dollars to pay (more than 0), or the refund (less than 0) */
  cost: number;
  /** how many wall tiles change */
  tiles: number;
  /** `same` nothing changes, `stars` the zoo rating is too low, `money` not enough dollars, `none` the pen has no wall that can change */
  why: 'ok' | 'same' | 'stars' | 'money' | 'none';
}

/** What it costs (or gives back) to make every levelled wall tile of a pen exactly level `to`: tiles below pay each step up, tiles above get a share of the steps back. */
export function levelChoice(zoo: Zoo, L: Layout, exId: number, to: number): LevelChoice {
  const ex = L.exhibits[exId];
  const lvl = Math.max(1, Math.min(WALL_MAX, Math.floor(to)));
  if (!ex) return { to: lvl, cost: 0, tiles: 0, why: 'none' };
  const pw = penWall(zoo, L, ex);
  if (!pw.levelled) return { to: lvl, cost: 0, tiles: 0, why: 'none' };
  let pay = 0;
  let back = 0;
  let tiles = 0;
  for (const k of pw.tiles) {
    const f = zoo.fences[k];
    if (!LEVELLED.has(f.k)) continue;
    const cur = tileLevel(zoo, k, f);
    if (cur === lvl) continue;
    tiles++;
    const factor = f.gate ? GATE_FACTOR : 1;
    if (cur < lvl) for (let l = cur + 1; l <= lvl; l++) pay += WALL_TRACK.steps[l] * factor;
    else for (let l = lvl + 1; l <= cur; l++) back += WALL_TRACK.steps[l] * factor;
  }
  const cost = Math.round(pay - back * WALL_REFUND_SHARE);
  if (!tiles) return { to: lvl, cost: 0, tiles: 0, why: 'same' };
  const why = pay > 0 && (WALL_TRACK.stars[lvl] ?? 0) > starsFor(zoo) ? 'stars' : cost > zoo.dollars ? 'money' : 'ok';
  return { to: lvl, cost, tiles, why };
}

/** Makes the whole wall of a pen one level (any of the five) in one go; one undo puts every tile and the dollars back. */
export function setWallLevel(zoo: Zoo, L: Layout, exId: number, to: number): Done {
  const q = levelChoice(zoo, L, exId, to);
  const ex = L.exhibits[exId];
  if (!ex || q.why === 'none' || q.why === 'same') return fail('nothing');
  if (q.why === 'stars') return fail('locked');
  if (q.why === 'money') return fail('money');
  const pw = penWall(zoo, L, ex);
  const before: Saved = [];
  const after: Saved = [];
  for (const k of pw.tiles) {
    const f = zoo.fences[k];
    if (!LEVELLED.has(f.k) || tileLevel(zoo, k, f) === q.to) continue;
    before.push([k, marks(zoo)[k] ? { ...marks(zoo)[k] } : undefined]);
    after.push([k, { l: q.to, c: tileColour(zoo, k, f) }]);
  }
  zoo.dollars -= q.cost;
  setMarks(zoo, after);
  if (q.cost > 0) zoo.extra.b6a.upgraded += after.length;
  return {
    ok: true, cost: q.cost,
    undo: () => {
      const back = before.filter(([k], i) => same(marks(zoo)[k], after[i][1]));
      if (!back.length) return false;
      if (q.cost < 0 && zoo.dollars < -q.cost) return false;
      setMarks(zoo, back);
      zoo.dollars += Math.round((q.cost * back.length) / before.length);
      return true;
    },
  };
}
