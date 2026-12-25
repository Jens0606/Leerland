// The look of the land around and inside the zoo, all of it only a picture (nothing here is saved, blocks a path or
// changes the simulation): habitat dressing inside the enclosures (trees, shrubs, tall grass, rocks by the ground of the
// enclosure), the wild land outside the fence (woods, bushes, boulders, hills and far mountains in a haze) and the rock
// face along the front edges of the land. Every prop is placed from its tile coordinates, so nothing flickers.
import { toIso } from '../farm/iso';
import { hash } from './art/kit';
import * as F from './art/flora';
import { DECOR } from './art/decor';
import { sprite, SPRITE_SCALE, type Sprite } from './sprites';
import { fancy, silhouette, shadowPic, type Sun } from './gfx';
import { vnoise } from './gfx';
import { outsideKind, MEADOW } from './gfx-ground';
import type { Layout } from './layout';
import { key as tkey } from './layout';
import type { Terrain, Zoo } from './types';

type G = CanvasRenderingContext2D;
export interface Piece { d: number; f: () => void }
export interface View { x0: number; y0: number; x1: number; y1: number }

interface Art { w: number; h: number; ox: number; oy: number; draw: (g: G, v: number, t: number) => void; shadow: number; moves?: boolean }
const tree = (draw: Art['draw'], w = 150, h = 150, ox = 75, oy = 128): Art => ({ w, h, ox, oy, draw, shadow: 1 });
const low = (draw: Art['draw']): Art => ({ w: 70, h: 60, ox: 35, oy: 46, draw, shadow: 0.5 });
const GREENS = ['#3f9b3b', '#4aa244', '#37913a', '#58a843'];

const ARTS: Record<string, Art> = {
  oak: tree((g, v) => F.oak(g, GREENS[v % 4], '#7b4e2b', 1.15 + (v % 3) * 0.06, v + 1)),
  acacia: tree((g, v) => F.acacia(g, ['#7aae44', '#86b84a', '#6ea23e'][v % 3]), 170, 130, 85, 100),
  baobab: tree((g) => F.baobab(g), 130, 160, 65, 134),
  palm: { ...tree((g, v) => F.palm(g, 0.3 * v, 1), 130, 150, 65, 124), shadow: 0.8 },
  pine: tree((g, v) => F.pine(g, false, 1.1 + (v % 2) * 0.1), 120, 170, 60, 146),
  snowpine: tree((g) => F.pine(g, true, 1.1), 120, 170, 60, 146),
  birch: tree((g) => F.birch(g), 120, 130, 60, 108),
  jungle: tree((g) => F.jungleTree(g), 170, 160, 85, 130),
  willow: tree((g) => F.willow(g, 0.4), 130, 130, 65, 108),
  bush: low((g, v) => F.bush(g, v % 3 === 0, ['#4aa045', '#58a84a', '#3f9640'][v % 3], v + 3)),
  shrub: low((g, v) => F.shrub(g, GREENS[v % 4], v + 5)),
  grass: low((g, v) => F.tallGrass(g, false, v + 1)),
  straw: low((g, v) => F.tallGrass(g, true, v + 1)),
  flowers: low((g, v) => F.flowerClump(g, v)),
  drybush: low((g, v) => F.drybush(g, v)),
  boulder: { w: 90, h: 70, ox: 45, oy: 52, draw: (g, v) => F.boulder(g, 1.15, ['#9a958c', '#8f8a82', '#a49e92'][v % 3], v + 9, v % 2 === 0), shadow: 0.7 },
  rock: { w: 90, h: 70, ox: 45, oy: 52, draw: (g, v) => F.boulder(g, 1.1, ['#a39a88', '#b0a48e', '#9c9484'][v % 3], v + 12, false), shadow: 0.7 },
  snowrock: { w: 90, h: 70, ox: 45, oy: 52, draw: (g, v) => F.boulder(g, 1.15, '#9aa4ae', v + 3, false, true), shadow: 0.7 },
  outcrop: { w: 170, h: 100, ox: 85, oy: 70, draw: (g, v) => F.outcrop(g, ['#948f86', '#a09886', '#8a8680'][v % 3], v + 2, true), shadow: 0.8 },
  cactus: { w: 80, h: 80, ox: 40, oy: 56, draw: (g) => (DECOR['tree-cactus'].draw(g, 0)), shadow: 0.5 },
  dead: { w: 90, h: 90, ox: 45, oy: 62, draw: (g) => (DECOR['tree-dead'].draw(g, 0)), shadow: 0.6 },
};

const trimmed = new Map<string, Sprite | null>();
/** The cached picture of a prop, cut down to the pixels that are painted (stamping big empty margins costs as much as paint). */
const spr = (name: string, v: number, wildSc = false): Sprite | null => {
  const a = ARTS[name];
  if (!a) return null;
  const k = `${name}:${v}:${wildSc ? 1 : 0}`;
  const hit = trimmed.get(k);
  if (hit !== undefined) return hit;
  const sc = wildSc ? 1 : 1.5;
  const full = sprite(`prop:${k}`, a.w, a.h, a.ox, a.oy, (g) => a.draw(g, v, 0), sc);
  let out: Sprite | null = full;
  if (full && typeof document !== 'undefined') {
    try {
      const g0 = full.c.getContext('2d', { willReadFrequently: true });
      const W = full.c.width;
      const H = full.c.height;
      const d = g0 ? g0.getImageData(0, 0, W, H).data : null;
      if (d) {
        let x0 = W, y0 = H, x1 = -1, y1 = -1;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 6) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        if (x1 >= x0) {
          const c = document.createElement('canvas');
          c.width = x1 - x0 + 1;
          c.height = y1 - y0 + 1;
          c.getContext('2d')?.drawImage(full.c, -x0, -y0);
          out = { c, ox: full.ox - x0 / sc, oy: full.oy - y0 / sc, w: c.width / sc, h: c.height / sc };
        }
      }
    } catch { out = full; }
  }
  trimmed.set(k, out);
  return out;
};

/** Which art goes with the ground of an enclosure: [art, weight] lists for big things and small things. */
const HABITAT: Record<string, { big: Array<[string, number]>; small: Array<[string, number]>; density: number }> = {
  savanna: { big: [['acacia', 5], ['baobab', 0.7], ['outcrop', 1.4], ['boulder', 1.4]], small: [['straw', 6], ['drybush', 2], ['rock', 1]], density: 0.2 },
  grass: { big: [['oak', 4], ['birch', 1.5], ['boulder', 1.2]], small: [['bush', 3], ['flowers', 3], ['shrub', 3], ['grass', 2]], density: 0.2 },
  forest: { big: [['oak', 3], ['pine', 3], ['birch', 2]], small: [['bush', 3], ['shrub', 3], ['grass', 3], ['rock', 1]], density: 0.3 },
  jungle: { big: [['jungle', 5], ['palm', 3]], small: [['bush', 3], ['flowers', 2], ['grass', 3], ['shrub', 2]], density: 0.34 },
  sand: { big: [['cactus', 3], ['dead', 1.5], ['outcrop', 2], ['palm', 1]], small: [['drybush', 4], ['rock', 2], ['straw', 1]], density: 0.17 },
  snow: { big: [['snowpine', 5], ['snowrock', 2]], small: [['snowrock', 2]], density: 0.17 },
  ice: { big: [['snowrock', 3]], small: [['snowrock', 2]], density: 0.1 },
  rock: { big: [['outcrop', 3], ['boulder', 3], ['dead', 0.6]], small: [['rock', 3], ['drybush', 2], ['straw', 1]], density: 0.22 },
  mud: { big: [['willow', 2], ['boulder', 1]], small: [['grass', 4], ['rock', 2]], density: 0.17 },
  wetland: { big: [['willow', 3], ['palm', 1.5]], small: [['grass', 6], ['flowers', 2], ['bush', 1]], density: 0.22 },
};

function pick(list: Array<[string, number]>, r: number): string {
  let tot = 0;
  for (const [, w] of list) tot += w;
  let x = r * tot;
  for (const [n, w] of list) { x -= w; if (x <= 0) return n; }
  return list[0][0];
}

/** Whether enclosures are dressed with trees, rocks and stumps that are only a picture (they were, before pens were built bare). */
const DRESS_PENS: boolean = false;

interface Prop { x: number; y: number; art: string; v: number; sc: number; flip: boolean }
let dressed: { rev: number; zoo: Zoo; props: Prop[] } | null = null;

/** The dressing of the enclosures (made again when the layout changes). `skip` has the enclosures drawn some other way (tanks). */
function dressing(zoo: Zoo, L: Layout, skip: Set<number>): Prop[] {
  if (dressed && dressed.rev === L.rev && dressed.zoo === zoo) return dressed.props;
  const out: Prop[] = [];
  for (const ex of L.exhibits) {
    if (skip.has(ex.id) || ex.kind === 'aquarium' || ex.kind === 'reptile') continue;
    // the commonest ground of the enclosure sets the habitat
    let top: Terrain = 'grass';
    let best = -1;
    for (const [t, n] of Object.entries(ex.terrain) as Array<[Terrain, number]>) if (t !== 'water' && t !== 'ocean' && (n ?? 0) > best) { best = n ?? 0; top = t; }
    const hab = HABITAT[top] ?? HABITAT.grass;
    const set = new Set(ex.tiles.map(([x, y]) => tkey(x, y)));
    const gates = [...ex.gates];
    for (const [x, y] of ex.tiles) {
      const k = tkey(x, y);
      if (zoo.paths[k]) continue;
      const g0 = zoo.ground[k];
      if (g0 === 'water' || g0 === 'ocean') continue;
      const i = (y - L.minY) * L.w + (x - L.minX);
      if (L.cover[i] >= 0) continue;
      if (gates.some(([gx, gy]) => Math.abs(gx - x) <= 1 && Math.abs(gy - y) <= 1)) continue;
      const h0 = hash(x, y, 501);
      const inner = set.has(tkey(x - 1, y)) && set.has(tkey(x + 1, y)) && set.has(tkey(x, y - 1)) && set.has(tkey(x, y + 1)) && set.has(tkey(x + 1, y + 1)) && set.has(tkey(x - 1, y - 1));
      // big things (trees, rocks) only away from the fence, and never on a tile next to another big thing
      if (inner && h0 < hab.density * 0.5) {
        out.push({ x: x + 0.3 + hash(x, y, 502) * 0.4, y: y + 0.3 + hash(x, y, 503) * 0.4, art: pick(hab.big, hash(x, y, 504)), v: Math.floor(hash(x, y, 505) * 4), sc: 0.9 + hash(x, y, 506) * 0.3, flip: hash(x, y, 507) > 0.5 });
      } else if (hash(x, y, 508) < hab.density * 1.1) {
        out.push({ x: x + 0.15 + hash(x, y, 509) * 0.7, y: y + 0.15 + hash(x, y, 510) * 0.7, art: pick(hab.small, hash(x, y, 511)), v: Math.floor(hash(x, y, 512) * 4), sc: 0.85 + hash(x, y, 513) * 0.35, flip: hash(x, y, 514) > 0.5 });
      }
    }
  }
  dressed = { rev: L.rev, zoo, props: out };
  return out;
}

// ----- the wild land outside -----

const BLOCK = 8;
let wild: Map<string, Prop[]> = new Map();
let wildKey = '';

function wildBlock(bx: number, by: number, isOwned: (x: number, y: number) => boolean, near: (x: number, y: number) => number): Prop[] {
  const out: Prop[] = [];
  for (let y = by * BLOCK; y < by * BLOCK + BLOCK; y++) {
    for (let x = bx * BLOCK; x < bx * BLOCK + BLOCK; x++) {
      if (isOwned(x, y)) continue;
      const dist = near(x, y);
      if (dist < 2) continue;
      // woods in clumps; thick at the rim of the meadow where the chunk ends
      const wood = vnoise(x / 7 + 11.3, y / 7 + 5.1, 17) * 0.7 + vnoise(x / 2.5 + 3, y / 2.5 + 9, 18) * 0.3;
      const rim = Math.max(0, Math.min(1, (dist - (MEADOW - 6)) / 5));
      const dens = 0.03 + Math.max(0, wood - 0.52) * 0.7 + rim * 0.3;
      const h0 = hash(x, y, 601);
      const kind = outsideKind(x, y);
      if (kind.startsWith('water')) continue;
      if (h0 < dens * 0.55) {
        const r = hash(x, y, 602);
        const art = kind === 'desert' ? pick([['cactus', 2], ['dead', 1], ['palm', 1], ['acacia', 2]], r) : wood > 0.62 ? pick([['pine', 4], ['oak', 3], ['birch', 1.5]], r) : pick([['oak', 4], ['acacia', 1], ['birch', 1.5], ['pine', 1.5], ['bush', 1.5]], r);
        out.push({ x: x + 0.2 + hash(x, y, 603) * 0.6, y: y + 0.2 + hash(x, y, 604) * 0.6, art, v: Math.floor(hash(x, y, 605) * 4), sc: 0.85 + hash(x, y, 606) * 0.5 + rim * 0.2, flip: hash(x, y, 607) > 0.5 });
      } else if (h0 < dens * 0.55 + 0.07) {
        const r = hash(x, y, 608);
        out.push({ x: x + 0.2 + hash(x, y, 609) * 0.6, y: y + 0.2 + hash(x, y, 610) * 0.6, art: pick([['bush', 3], ['flowers', 3], ['grass', 4], ['shrub', 3], ['boulder', 0.8], ['outcrop', 0.4]], r), v: Math.floor(hash(x, y, 611) * 4), sc: 0.9 + hash(x, y, 612) * 0.4, flip: hash(x, y, 613) > 0.5 });
      }
    }
  }
  return out;
}

// ----- hills and mountains (one big picture each, in a haze) -----

const HILL_W = 460;
const HILL_H = 170;
function hillSprite(v: number, far: boolean): Sprite | null {
  return sprite(`hill:${far ? 'f' : 'n'}:${v}`, far ? HILL_W + 80 : HILL_W, far ? 260 : HILL_H, far ? (HILL_W + 80) / 2 : HILL_W / 2, far ? 250 : HILL_H - 14, (g) => {
    const w = far ? HILL_W + 80 : HILL_W;
    const h = far ? 250 : HILL_H - 14;
    const hz = far ? [150, 165, 190] : [118, 150, 140];
    const base = far ? '#8aa4b4' : '#5f9a4c';
    // the outline: a few overlapping rounded humps (peaks when far)
    const pts: Array<[number, number]> = [];
    const n = far ? 7 : 5;
    for (let i = 0; i <= n; i++) {
      const f = i / n;
      const env = Math.sin(f * Math.PI);
      const hh = (0.35 + hash(v, i, 3) * 0.65) * h * (0.45 + env * 0.55) * (far ? 1 : 0.85);
      pts.push([-w / 2 + f * w, -hh]);
    }
    g.beginPath();
    g.moveTo(-w / 2, 6);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const q = pts[i + 1];
      if (far) { g.lineTo(p[0], p[1]); if (q) g.lineTo((p[0] + q[0]) / 2 + (hash(v, i, 4) - 0.5) * 30, Math.min(p[1], q[1]) * (0.55 + hash(v, i, 5) * 0.2)); }
      else if (q) g.quadraticCurveTo(p[0] + (q[0] - p[0]) * 0.1, p[1] - 12 - hash(v, i, 6) * 18, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
      else g.lineTo(p[0], p[1]);
    }
    g.lineTo(w / 2, 6);
    g.closePath();
    const grad = g.createLinearGradient(0, -h, 0, 6);
    grad.addColorStop(0, far ? '#c9d6e2' : '#86bb60');
    grad.addColorStop(0.35, base);
    grad.addColorStop(1, far ? '#a4b8c6' : '#4f8a42');
    g.fillStyle = grad;
    g.fill();
    g.save();
    g.clip();
    // light on the left flanks, shade on the right, strata or trees
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1] = pts[i + 1];
      const sh = g.createLinearGradient(x0, 0, x1, 0);
      sh.addColorStop(0, 'rgba(255,255,220,0.2)');
      sh.addColorStop(0.5, 'rgba(255,255,220,0)');
      sh.addColorStop(1, 'rgba(10,30,60,0.22)');
      g.fillStyle = sh;
      g.fillRect(x0, y0 - 20, x1 - x0, -y0 + 30);
    }
    if (!far) {
      for (let i = 0; i < 70; i++) {
        const x = -w / 2 + hash(v, i, 11) * w;
        const env = Math.sin(((x + w / 2) / w) * Math.PI);
        const y = -hash(v, i, 12) * h * 0.5 * (0.4 + env * 0.6);
        const r = 4 + hash(v, i, 13) * 5;
        g.fillStyle = hash(v, i, 14) > 0.5 ? '#3f7d3b' : '#4a8a40';
        g.beginPath(); g.ellipse(x, y, r, r * 0.8, 0, 0, 6.3); g.fill();
        g.fillStyle = 'rgba(190,230,120,0.4)';
        g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.3, r * 0.55, r * 0.4, 0, 0, 6.3); g.fill();
      }
    } else {
      for (let i = 0; i < pts.length; i++) {
        const [px, py] = pts[i];
        g.fillStyle = 'rgba(255,255,255,0.8)';
        g.beginPath(); g.moveTo(px, py); g.lineTo(px - 26, py + 40); g.lineTo(px - 8, py + 34); g.lineTo(px, py + 48); g.lineTo(px + 12, py + 34); g.lineTo(px + 30, py + 42); g.closePath(); g.fill();
      }
      for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(70,90,110,0.22)'; g.lineWidth = 1.4; g.beginPath(); const x = -w / 2 + hash(v, i, 21) * w; g.moveTo(x, -hash(v, i, 22) * h * 0.6); g.lineTo(x + 18, -hash(v, i, 22) * h * 0.3); g.stroke(); }
    }
    // aerial haze: the lower and the farther, the paler and bluer
    const hg = g.createLinearGradient(0, -h, 0, 6);
    hg.addColorStop(0, `rgba(${hz[0]},${hz[1]},${hz[2]},${far ? 0.18 : 0.05})`);
    hg.addColorStop(1, `rgba(${hz[0] + 70},${hz[1] + 70},${hz[2] + 60},${far ? 0.7 : 0.45})`);
    g.fillStyle = hg;
    g.fillRect(-w / 2, -h, w, h + 10);
    g.restore();
    // the foot melts into the land (or the haze) instead of ending on a line
    g.save();
    g.globalCompositeOperation = 'destination-out';
    const fade = g.createLinearGradient(0, -h * 0.28, 0, 8);
    fade.addColorStop(0, 'rgba(0,0,0,0)');
    fade.addColorStop(1, 'rgba(0,0,0,1)');
    g.fillStyle = fade;
    g.fillRect(-w / 2 - 4, -h * 0.28, w + 8, h * 0.28 + 12);
    g.restore();
  });
}

let hills: Array<{ x: number; y: number; v: number; far: boolean; flip: boolean; k: number }> = [];
let hillKey = '';

function ringHills(b: { x0: number; y0: number; x1: number; y1: number }): void {
  const k = `${b.x0},${b.y0},${b.x1},${b.y1}`;
  if (k === hillKey) return;
  hillKey = k;
  hills = [];
  const rings: Array<[number, boolean]> = [[MEADOW + 4, false], [MEADOW + 19, true]];
  for (const [dist, far] of rings) {
    const x0 = b.x0 - dist;
    const y0 = b.y0 - dist;
    const x1 = b.x1 + dist;
    const y1 = b.y1 + dist;
    const step = far ? 14 : 9;
    for (let t = x0; t <= x1; t += step) for (const y of [y0, y1]) hills.push({ x: t + hash(t, y, 1) * 3, y: y + hash(t, y, 2) * 3, v: Math.floor(hash(t, y, 3) * 4), far, flip: hash(t, y, 4) > 0.5, k: hash(t, y, 5) });
    for (let t = y0 + step; t < y1; t += step) for (const x of [x0, x1]) hills.push({ x: x + hash(x, t, 1) * 3, y: t + hash(x, t, 2) * 3, v: Math.floor(hash(x, t, 3) * 4), far, flip: hash(x, t, 4) > 0.5, k: hash(x, t, 5) });
  }
}

// ----- drawing -----

function propShadow(g: G, p: Prop, name: string, v: number, sp: Sprite, c: { x: number; y: number }, sun: Sun): void {
  const a = ARTS[name];
  if (!a || a.shadow < 0.6 || sun.alpha < 0.05) return;
  const sil = silhouette(sp, sp.c, SPRITE_SCALE);
  if (!sil) return;
  const pic = shadowPic(`prop:${name}:${v}`, sil, SPRITE_SCALE, sp.ox, sp.oy, sp.w, sp.h, 8, sun);
  if (pic) {
    const al = sun.alpha * 0.8 * a.shadow * 1.5;
    if (al < 0.02) return;
    g.globalAlpha = Math.min(1, al);
    g.drawImage(pic.c, c.x + pic.x * p.sc, c.y + pic.y * p.sc, pic.w * p.sc, pic.h * p.sc);
    g.globalAlpha = 1;
  }
}

function stampProp(g: G, p: Prop, c: { x: number; y: number }, wildSc = false): void {
  const sp = spr(p.art, p.v, wildSc);
  if (!sp) return;
  const k = p.sc;
  g.drawImage(sp.c, c.x - sp.ox * k, c.y - sp.oy * k, sp.w * k, sp.h * k);
}

const onScreen = (c: { x: number; y: number }, px: View, pad = 90): boolean => c.x > px.x0 - pad && c.x < px.x1 + pad && c.y > px.y0 - pad * 0.7 && c.y < px.y1 + pad * 2;

/** All the scenery pieces to draw this frame, to be sorted in with the rest by `d`. */
export function sceneryPieces(g: G, o: { zoo: Zoo; L: Layout; px: View; v: View; sun: Sun; far: boolean; land: { x0: number; y0: number; x1: number; y1: number }; isOwned: (x: number, y: number) => boolean; skip: Set<number>; zoom: number; /** the road outside the gate: nothing grows on it */ road?: (x: number, y: number) => boolean }): Piece[] {
  const out: Piece[] = [];
  const { px, sun, far } = o;
  // hills first, then the rest
  ringHills(o.land);
  for (const h of hills) {
    const c = toIso(h.x, h.y);
    if (c.x < px.x0 - 330 || c.x > px.x1 + 330 || c.y < px.y0 - 80 || c.y > px.y1 + 320) continue;
    const sp = hillSprite(h.v, h.far);
    if (!sp) continue;
    // the hills on the near sides of the zoo are lower, so that they never hide it
    const front = h.x + h.y > (o.land.x0 + o.land.x1 + o.land.y0 + o.land.y1) / 2;
    const sc = (h.far ? 1.5 : 1.15) * (front ? 0.62 : 1) * (0.85 + h.k * 0.3);
    out.push({ d: h.x + h.y, f: () => {
      g.save();
      g.translate(c.x, c.y);
      g.scale(h.flip ? -sc : sc, sc);
      g.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h);
      g.restore();
    } });
  }
  if (far) return out;
  // the wild land
  const ownedKey = `${o.zoo.land.length}:${o.zoo.land[o.zoo.land.length - 1]}`;
  if (ownedKey !== wildKey) { wildKey = ownedKey; wild = new Map(); }
  const near = (x: number, y: number): number => {
    // how many tiles from the owned land (searched in squares of growing size, up to the width of the meadow)
    for (let r = 1; r <= MEADOW; r++) {
      for (let i = -r; i <= r; i++) if (o.isOwned(x + i, y - r) || o.isOwned(x + i, y + r) || o.isOwned(x - r, y + i) || o.isOwned(x + r, y + i)) return r;
    }
    return MEADOW + 1;
  };
  const b0 = Math.floor((o.v.x0 - 3) / BLOCK);
  const b1 = Math.floor((o.v.x1 + 3) / BLOCK);
  const c0 = Math.floor((o.v.y0 - 3) / BLOCK);
  const c1 = Math.floor((o.v.y1 + 3) / BLOCK);
  const lim = MEADOW + 8;
  for (let by = c0; by <= c1; by++) {
    for (let bx = b0; bx <= b1; bx++) {
      if (bx * BLOCK > o.land.x1 + lim || bx * BLOCK + BLOCK < o.land.x0 - lim || by * BLOCK > o.land.y1 + lim || by * BLOCK + BLOCK < o.land.y0 - lim) continue;
      const k = `${bx},${by}`;
      let list = wild.get(k);
      if (!list) {
        list = wildBlock(bx, by, o.isOwned, near);
        wild.set(k, list);
      }
      for (const p of list) {
        const c = toIso(p.x, p.y);
        if (!onScreen(c, px) || o.road?.(p.x, p.y)) continue;
        out.push({ d: p.x + p.y, f: () => stampProp(g, p, c, true) });
      }
    }
  }
  // the dressing of the enclosures: off since pens are built bare (the child places the trees, rocks and logs, which then are real things)
  for (const p of DRESS_PENS ? dressing(o.zoo, o.L, o.skip) : []) {
    if (p.x < o.v.x0 - 2 || p.x > o.v.x1 + 2 || p.y < o.v.y0 - 4 || p.y > o.v.y1 + 2) continue;
    const c = toIso(p.x, p.y);
    if (!onScreen(c, px)) continue;
    out.push({ d: p.x + p.y + 0.1, f: () => {
      const sp = spr(p.art, p.v);
      if (sp && fancy()) propShadow(g, p, p.art, p.v, sp, c, sun);
      stampProp(g, p, c);
    } });
  }
  return out;
}

// ----- the rock face along the front edges of the land -----

/** One piece of the rock face under a front edge of the land, from point a to point b (b is 32 to the right or the left of a). */
export function cliffPiece(g: G, a: { x: number; y: number }, b: { x: number; y: number }, seed: number): void {
  const right = b.x > a.x;
  const H = 30;
  const sp = sprite(`cliff:${right ? 'r' : 'l'}:${seed % 5}`, 72, 70, 36, 12, (gg) => {
    // the face hangs below the edge from a (the origin) to b (32 to the right or the left and 16 lower)
    const P0: [number, number] = [0, 0];
    const P1: [number, number] = [right ? 32 : -32, 16];
    gg.save();
    gg.beginPath();
    gg.moveTo(P0[0], P0[1]); gg.lineTo(P1[0], P1[1]); gg.lineTo(P1[0], P1[1] + H); gg.lineTo(P0[0], P0[1] + H);
    gg.closePath();
    const gr = gg.createLinearGradient(0, 0, 0, 16 + H);
    gr.addColorStop(0, '#cfae7e');
    gr.addColorStop(0.5, right ? '#ad8e64' : '#9a7c52');
    gr.addColorStop(1, right ? '#74593b' : '#634a30');
    gg.fillStyle = gr;
    gg.fill();
    gg.clip();
    // strata, speckle, cracks
    for (let i = 1; i < 5; i++) {
      gg.strokeStyle = i % 2 ? 'rgba(70,50,30,0.3)' : 'rgba(255,235,200,0.14)';
      gg.lineWidth = 1.2;
      const yy = (H / 5) * i + hash(seed, i, 1) * 3;
      gg.beginPath(); gg.moveTo(P0[0], P0[1] + yy); gg.lineTo(P1[0], P1[1] + yy + (hash(seed, i, 2) - 0.5) * 3); gg.stroke();
    }
    for (let i = 0; i < 16; i++) {
      const u = hash(seed, i, 3);
      const px = P0[0] + (P1[0] - P0[0]) * u;
      const py = P0[1] + (P1[1] - P0[1]) * u + 3 + hash(seed, i, 4) * (H - 5);
      gg.fillStyle = hash(seed, i, 5) > 0.5 ? 'rgba(255,240,210,0.3)' : 'rgba(50,34,20,0.3)';
      gg.fillRect(px, py, 2 + hash(seed, i, 6) * 3, 1.5);
    }
    for (let i = 0; i < 3; i++) {
      const u = 0.15 + hash(seed, i, 7) * 0.7;
      const px = P0[0] + (P1[0] - P0[0]) * u;
      const py = P0[1] + (P1[1] - P0[1]) * u;
      gg.strokeStyle = 'rgba(40,26,14,0.4)';
      gg.lineWidth = 1;
      gg.beginPath(); gg.moveTo(px, py + 2); gg.lineTo(px + 2, py + 9); gg.lineTo(px - 1, py + 16); gg.stroke();
    }
    const fg = gg.createLinearGradient(0, 10, 0, 16 + H);
    fg.addColorStop(0, 'rgba(30,20,10,0)');
    fg.addColorStop(1, 'rgba(30,20,10,0.38)');
    gg.fillStyle = fg;
    gg.fillRect(-40, 0, 80, 60);
    gg.restore();
    // a lip of turf along the top
    gg.lineCap = 'round';
    gg.strokeStyle = '#5f9d3a';
    gg.lineWidth = 3;
    gg.beginPath(); gg.moveTo(P0[0], P0[1] + 0.5); gg.lineTo(P1[0], P1[1] + 0.5); gg.stroke();
    gg.strokeStyle = '#8cc858';
    gg.lineWidth = 1;
    gg.beginPath(); gg.moveTo(P0[0], P0[1] - 0.5); gg.lineTo(P1[0], P1[1] - 0.5); gg.stroke();
    for (let i = 0; i < 6; i++) {
      const u = (i + hash(seed, i, 9)) / 6;
      const px = P0[0] + (P1[0] - P0[0]) * u;
      const py = P0[1] + (P1[1] - P0[1]) * u;
      gg.strokeStyle = '#5a9a36';
      gg.lineWidth = 1.6;
      gg.beginPath(); gg.moveTo(px, py + 1); gg.lineTo(px + (hash(seed, i, 10) - 0.5) * 2, py + 4 + hash(seed, i, 11) * 5); gg.stroke();
    }
  });
  if (sp) g.drawImage(sp.c, a.x - sp.ox, a.y - sp.oy, sp.w, sp.h);
}
