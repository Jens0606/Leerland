// Draws the zoo on the canvas: ground, paths, fences, things, animals, guests and staff, from an
// angle (the same projection as the farm). All the pictures come from the art part (artapi.ts); the
// adapters below translate between the zoo's data and what the art part wants (a tile's top corner,
// the time in seconds, a fence along the line of tiles). Pictures that never change are cached (sprites.ts).
import { TH, TW, toIso, visible, type Cam, type Size } from '../farm/iso';
import { shade } from '../farm/paint';
import {
  drawAnimal, drawBubble, drawBuilding, drawDecor, drawFenceBack, drawStaff, drawTerrain, drawVisitor, terrainColour, fromGuest, personHeight,
  type AnimalLook, type BubbleIcon, type PersonPose, type StaffRole, type VisitorLook as ArtLook,
} from './artapi';
import { drawBadge, gateStyleOf, pathArtOf, tintDecor, tintPath } from './brand-draw';
import { logoHex, themeOf } from './brand';
import { FENCE, ITEM, type Item } from './catalogue';
import { speciesOf } from './data';
import { seasonOf, type Weather } from './day';
import { ENTRANCE, key, type Layout } from './layout';
import { actOf } from './mood';
import { moves, sprite, stamp, type Sprite } from './sprites';
import { drawCrew, type CrewRole } from './art/extra';
import { isCrew } from './crew';
import type { HolidayId } from './events';
import { isAsleep } from './hours';
import { drawSky, drawSpeech, extraDrawables } from './overlay';
import { WET } from './art/animal-kit';
import { glowAtNight, glowTank, inTank, pushTanks, tanksOf, type TankEnv } from './tank';
import type { PathKind, Species, StaffKind, Terrain, Thought, VisitorLook, Zoo } from './types';

export interface Floater { x: number; y: number; born: number; life: number; text: string; colour: string }

export type Selection =
  | { type: 'animal'; id: number }
  | { type: 'visitor'; id: number }
  | { type: 'staff'; id: number }
  | { type: 'item'; id: number }
  | { type: 'exhibit'; id: number };

export interface Scene {
  zoo: Zoo;
  L: Layout;
  cam: Cam;
  size: Size;
  /** seconds since the screen opened (for little animations) */
  t: number;
  selected: Selection | null;
  /** a thing or animal being placed */
  ghost: { x: number; y: number; w: number; h: number; ok: boolean; kind?: string } | null;
  /** tiles that a brush is about to change */
  preview: { tiles: Array<[number, number]>; ok: boolean } | null;
  /** blocks of land that can be bought, while choosing land */
  forSale: Array<{ bx: number; by: number; price: number }> | null;
  floats: Floater[];
  /** thought texts, in the language of the child */
  words: Record<Thought, string>;
  lang: 'af' | 'en';
  /** zoomed far out: skip the details */
  far: boolean;
  /** only a picture: the weather of the day, the season, confetti of a show, whether a show is on */
  weather?: Weather;
  season?: 0 | 1 | 2 | 3;
  confetti?: Array<{ x: number; y: number; born: number }>;
  showing?: boolean;
  /** the holiday whose decorations are up (events.ts) */
  holiday?: HolidayId | null;
}

/** The zoo's ground names and the art part's. */
const GROUND_ART: Record<Terrain, string> = {
  grass: 'grass', savanna: 'savanna', forest: 'forest', jungle: 'jungle', sand: 'desert', snow: 'snow', rock: 'rock', mud: 'mud', wetland: 'wetland', ice: 'ice', water: 'water-shallow', ocean: 'water-deep',
};
const PATH_ART: Record<PathKind, string> = { dirt: 'path-dirt', stone: 'path-stone', brick: 'path-brick', wood: 'path-boardwalk', plaza: 'plaza' };
/** The art part's staff roles for the zoo's staff (cleaners alternate with the maintenance look). */
const staffRole = (k: Exclude<StaffKind, CrewRole>, face: number): StaffRole => (k === 'attendant' ? 'shop' : k === 'cleaner' && face % 2 === 1 ? 'maintenance' : k);

export function nightAlpha(minute: number): number {
  const m = minute;
  if (m >= 20 * 60 || m < 5 * 60) return 0.5;
  if (m >= 19 * 60) return ((m - 19 * 60) / 60) * 0.5;
  if (m < 6 * 60) return ((6 * 60 - m) / 60) * 0.5;
  return 0;
}

export { seasonOf };

function diamond(g: CanvasRenderingContext2D, tx: number, ty: number, w = 1, h = 1): void {
  const a = toIso(tx, ty);
  const b = toIso(tx + w, ty);
  const c = toIso(tx + w, ty + h);
  const d = toIso(tx, ty + h);
  g.beginPath();
  g.moveTo(a.x, a.y);
  g.lineTo(b.x, b.y);
  g.lineTo(c.x, c.y);
  g.lineTo(d.x, d.y);
  g.closePath();
}

// ----- adapters to the art part (everything that draws a sprite goes through these) -----

/** Which of 12 looks a tile has: a scrambled number of its place, so that no pattern shows. */
const tileSeed = (x: number, y: number): number => {
  let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) % 12;
};

/** One ground or path tile whose top corner is tile (x, y). */
function groundTile(g: CanvasRenderingContext2D, art: string, x: number, y: number, t: number): void {
  const p = toIso(x, y);
  const seed = tileSeed(x, y);
  const live = (gg: CanvasRenderingContext2D, tt: number) => drawTerrain(gg, art, 0, 0, 1, seed, tt);
  const mv = moves(`terrain:${art}`, (gg, tt) => live(gg, tt));
  const phase = mv ? Math.floor(t * 3) % 6 : 0;
  const sp = sprite(`terrain:${art}:${seed}:${phase}`, 76, 52, 38, 14, (gg) => live(gg, phase / 3));
  if (sp) stamp(g, sp, p.x, p.y);
  else drawTerrain(g, art, p.x, p.y, 1, seed, t);
}

let scratch: HTMLCanvasElement | null = null;
const SC = { w: 760, h: 640, ox: 380, oy: 500 };
/** A thing of the zoo (a building or scenery), drawn once into a cropped sprite when it never moves. */
function itemSprite(def: Item, zoo?: Zoo): Sprite | null {
  // scenery gets the soft tint of the zoo's theme (a cached picture for each theme)
  const tint = zoo && !def.building && themeOf(zoo).decor.alpha > 0 ? zoo : null;
  const k = tint ? `item:${def.id}:${tint.theme}` : `item:${def.id}`;
  const draw = (g: CanvasRenderingContext2D, t: number) => {
    if (def.building) drawBuilding(g, def.id, 0, 0, 1, t);
    else {
      drawDecor(g, def.id, 0, 0, 1, t);
      if (tint) tintDecor(g, tint);
    }
  };
  if (moves(k, draw)) return null;
  return cropped(k, draw);
}
interface Box { x0: number; y0: number; x1: number; y1: number }
const boundsCache = new Map<string, Box | null>();
/** The smallest box (in picture pixels, from the origin) that holds everything that `draw` draws; found once by looking at the pixels. */
function boundsOf(k: string, draw: (g: CanvasRenderingContext2D, t: number) => void): Box | null {
  if (boundsCache.has(k)) return boundsCache.get(k)!;
  let out: Box | null = null;
  if (typeof document !== 'undefined') {
    if (!scratch) {
      scratch = document.createElement('canvas');
      scratch.width = SC.w;
      scratch.height = SC.h;
    }
    const g = scratch.getContext('2d', { willReadFrequently: true });
    if (g) {
      g.clearRect(0, 0, SC.w, SC.h);
      g.save();
      g.translate(SC.ox, SC.oy);
      try { draw(g, 0.3); } catch { /* left blank */ }
      g.restore();
      const data = g.getImageData(0, 0, SC.w, SC.h).data;
      let x0 = SC.w, y0 = SC.h, x1 = -1, y1 = -1;
      for (let y = 0; y < SC.h; y++) {
        for (let x = 0; x < SC.w; x++) {
          if (data[(y * SC.w + x) * 4 + 3] > 8) {
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
          }
        }
      }
      if (x1 >= 0) out = { x0: x0 - SC.ox, y0: y0 - SC.oy, x1: x1 + 1 - SC.ox, y1: y1 + 1 - SC.oy };
    }
  }
  boundsCache.set(k, out);
  return out;
}
const croppedCache = new Map<string, Sprite | null>();
function cropped(k: string, draw: (g: CanvasRenderingContext2D, t: number) => void): Sprite | null {
  if (croppedCache.has(k)) return croppedCache.get(k)!;
  const b = boundsOf(k, draw);
  const out = b ? sprite(`crop:${k}`, b.x1 - b.x0 + 4, b.y1 - b.y0 + 4, 2 - b.x0, 2 - b.y0, (gg) => draw(gg, 0)) : null;
  croppedCache.set(k, out);
  return out;
}

/** Draws a picture (origin and all) so that it fills a size by size square (never bigger than `max` times its own size). */
function fitted(g: CanvasRenderingContext2D, k: string, size: number, max: number, draw: (g: CanvasRenderingContext2D, t: number) => void): void {
  const b = boundsOf(k, draw);
  if (!b) return;
  const w = b.x1 - b.x0;
  const h = b.y1 - b.y0;
  const f = Math.min((size * 0.92) / w, (size * 0.92) / h, max);
  g.save();
  g.translate(size / 2 - ((b.x0 + b.x1) / 2) * f, size / 2 - ((b.y0 + b.y1) / 2) * f);
  g.scale(f, f);
  try { draw(g, 0.3); } catch { /* left blank */ }
  g.restore();
}

/** A thing standing with the top corner of its footprint at tile (x, y). */
function drawThing(g: CanvasRenderingContext2D, def: Item, x: number, y: number, t: number, zoo?: Zoo): void {
  const p = toIso(x, y);
  const sp = itemSprite(def, zoo);
  if (sp) stamp(g, sp, p.x, p.y);
  else if (def.building) drawBuilding(g, def.id, p.x, p.y, 1, t);
  else drawDecor(g, def.id, p.x, p.y, 1, t);
  // the signs of the zoo carry its logo
  if (zoo && def.tag === 'sign') drawBadge(g, zoo, p.x, p.y + TH / 2 - 36, 6, drawAnimalPicture);
}

const looks = new Map<number, ArtLook>();
/** The look of a guest for the art part (cached by guest). */
function artLook(id: number, l: VisitorLook): ArtLook {
  const hit = looks.get(id);
  if (hit) return hit;
  const out = fromGuest(l);
  if (looks.size > 2000) looks.clear();
  looks.set(id, out);
  return out;
}

export const THOUGHT_ICON: Record<Thought, BubbleIcon> = {
  hungry: 'hungry', thirsty: 'thirsty', toilet: 'toilet', tired: 'tired', love: 'love', broke: 'money', dirty: 'litter', scared: 'scared', pricey: 'money', bored: 'bored', happy: 'happy',
  lost: 'lost', crowded: 'crowd', wow: 'wow', queue: 'hourglass', litter: 'litter', sadanimals: 'sad', photo: 'camera', sad: 'sad', angry: 'angry',
};

const POSE_OF: Record<string, PersonPose> = {
  walk: 'walk', run: 'run', stand: 'stand', look: 'look', photo: 'photo', pose: 'pose', eat: 'eat', drink: 'drink', sit: 'sit', queue: 'queue', cheer: 'cheer', cry: 'cry', wave: 'wave', throw: 'throw', toilet: 'stand', leave: 'walk', search: 'search',
};
/** People are drawn a little bigger than life so that a face can be read. */
export const PEOPLE_SCALE = 1.2;

const animalLook = (sp: Species): AnimalLook => sp;

/** An animal in a pose at a moment: stamped from a small cache of frames (8 a second for walking, 4 for the rest) when that is sharp enough, else drawn live. */
function drawAnimalCached(g: CanvasRenderingContext2D, sp: Species, pose: 'idle' | 'walk' | 'eat' | 'sleep', t: number, x: number, y: number, scale: number, flip: boolean, live: boolean, under = false): void {
  const look = animalLook(sp);
  /** the picture inside the water of a tank: no ripples and no shadow on the ground */
  const art = (gg: CanvasRenderingContext2D, fr: { pose: 'idle' | 'walk' | 'eat' | 'sleep'; t: number }, ax: number, ay: number, sc: number, fl: boolean): void => {
    WET.under = under;
    try { drawAnimal(gg, look, fr, ax, ay, sc, fl); } finally { WET.under = false; }
  };
  const b = live ? null : boundsOf(`animal${under ? 'u' : ''}:${sp.id}`, (gg, tt) => art(gg, { pose: 'idle', t: tt }, 0, 0, 1, false));
  if (!b) {
    art(g, { pose, t }, x, y, scale, flip);
    return;
  }
  const f = pose === 'walk' ? Math.floor(t * 8) % 16 : Math.floor(t * 4) % 8;
  const mx = (b.x1 - b.x0) * 0.35 + 8;
  const my = (b.y1 - b.y0) * 0.35 + 8;
  const x0 = Math.floor(b.x0 - mx);
  const y0 = Math.floor(b.y0 - my);
  const sp2 = sprite(`animal${under ? 'u' : ''}:${sp.id}:${pose}:${f}`, Math.ceil(b.x1 + mx - x0), Math.ceil(b.y1 + my - y0), -x0, -y0, (gg) => art(gg, { pose, t: f / (pose === 'walk' ? 8 : 4) }, 0, 0, 1, false), 1);
  if (!sp2) {
    art(g, { pose, t }, x, y, scale, flip);
    return;
  }
  g.save();
  g.translate(x, y);
  g.scale(flip ? -scale : scale, scale);
  g.drawImage(sp2.c, -sp2.ox, -sp2.oy, sp2.w, sp2.h);
  g.restore();
}

/** What the tanks (tank.ts) need from this file: pictures of animals and things, rings, labels. */
const tankEnv: TankEnv = {
  animal: (g, sp, pose, t, scale, live, under) => drawAnimalCached(g, sp, pose, t, 0, 0, scale, false, live, under),
  body: (sp, under) => {
    const k = `animal${under ? 'u' : ''}:${sp.id}`;
    const b = boundsOf(k, (gg, tt) => { WET.under = under; try { drawAnimal(gg, animalLook(sp), { pose: 'idle', t: tt }, 0, 0, 1, false); } finally { WET.under = false; } });
    return b ? { up: Math.max(4, -b.y0), down: Math.max(0, b.y1) } : { up: 20, down: 4 };
  },
  thing: (g, def, x, y, t) => drawThing(g, def, x, y, t),
  ring: (g, x, y, r, colour) => ring(g, x, y, r, colour),
  label: (g, x, y, text, colour) => label(g, x, y, text, colour),
  bubble: (g, icon, x, y, t) => drawBubble(g, icon, x, y, 1, t),
};
export { tankEnv };

type Draw = { d: number; f: () => void };

/** The line of fence from the middle of tile (fx, fy) to the middle of its neighbour on the right and the one below. */
function fenceLines(g: CanvasRenderingContext2D, kind: string, c: { x: number; y: number }, hasR: boolean, hasD: boolean, lone: boolean): void {
  if (hasR || hasD) drawFenceBack(g, kind, c.x, c.y, 1, { n: hasR, w: hasD });
  else if (lone) drawFenceBack(g, kind, c.x, c.y, 1, { n: true });
}

export function renderZoo(g: CanvasRenderingContext2D, s: Scene, dpr: number): void {
  const { zoo, L, cam, size } = s;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = '#b9d79a';
  g.fillRect(0, 0, size.w, size.h);
  g.setTransform(dpr * cam.zoom, 0, 0, dpr * cam.zoom, dpr * (size.w / 2 - cam.x * cam.zoom), dpr * (size.h / 2 - cam.y * cam.zoom));
  const v = visible(cam, size, 3);
  const owned = new Set(zoo.land);
  const isOwned = (x: number, y: number) => owned.has(`${Math.floor(x / 12)},${Math.floor(y / 12)}`);
  const far = s.far;
  const tks = tanksOf(zoo, L);

  // land for sale: a lighter patch with a price
  if (s.forSale) {
    for (const b of s.forSale) {
      diamond(g, b.bx * 12, b.by * 12, 12, 12);
      g.fillStyle = 'rgba(255,255,255,0.45)';
      g.fill();
      g.strokeStyle = '#2e7d32';
      g.lineWidth = 3;
      g.setLineDash([10, 8]);
      g.stroke();
      g.setLineDash([]);
    }
  }

  // ground
  const drawn: Draw[] = [];
  for (let y = Math.max(v.y0, L.minY - 1); y <= Math.min(v.y1, L.minY + L.h); y++) {
    for (let x = Math.max(v.x0, L.minX - 1); x <= Math.min(v.x1, L.minX + L.w); x++) {
      if (!isOwned(x, y)) continue;
      const k = key(x, y);
      const terr = zoo.ground[k] ?? 'grass';
      const path = zoo.paths[k];
      if (tks.floor.has(k)) { /* the floor of a tank is drawn with the tank (tank.ts) */ } else if (far) {
        diamond(g, x, y);
        g.fillStyle = path ? terrainColour(PATH_ART[path]) : terrainColour(GROUND_ART[terr]);
        g.fill();
      } else groundTile(g, path ? pathArtOf(zoo, path, PATH_ART[path]) : GROUND_ART[terr], x, y, s.t);
      if (path) tintPath(g, zoo, x, y);
      // the low wall along the edge of the land
      if (!isOwned(x + 1, y) || !isOwned(x, y + 1) || !isOwned(x - 1, y) || !isOwned(x, y - 1)) {
        const edges: Array<[number, number, number, number, boolean]> = [];
        if (!isOwned(x, y - 1)) edges.push([x, y, x + 1, y, true]);
        if (!isOwned(x - 1, y)) edges.push([x, y, x, y + 1, true]);
        if (!isOwned(x + 1, y)) edges.push([x + 1, y, x + 1, y + 1, false]);
        if (!isOwned(x, y + 1)) edges.push([x, y + 1, x + 1, y + 1, false]);
        for (const [ax, ay, bx, by, back] of edges) {
          const a = toIso(ax, ay);
          const b = toIso(bx, by);
          drawn.push({ d: ax + ay + bx + by - (back ? 4 : 0) + 0.2, f: () => {
            g.beginPath();
            g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineTo(b.x, b.y - 9); g.lineTo(a.x, a.y - 9);
            g.closePath();
            g.fillStyle = '#c9b48d';
            g.fill();
            g.strokeStyle = '#8f7a55';
            g.lineWidth = 1;
            g.stroke();
          } });
        }
      }
    }
  }
  // litter
  if (!far) for (const [k, n] of Object.entries(zoo.litter)) {
    const [lx, ly] = k.split(',').map(Number);
    if (lx < v.x0 || lx > v.x1 || ly < v.y0 || ly > v.y1) continue;
    const c = toIso(lx + 0.5, ly + 0.5);
    drawn.push({ d: lx + ly + 1, f: () => {
      for (let i = 0; i < n; i++) {
        g.fillStyle = i % 2 ? '#e8e8e8' : '#e07b39';
        g.fillRect(c.x - 8 + i * 7, c.y - 3 + (i % 2) * 4, 5, 4);
      }
    } });
  }
  // fences: a line through the middle of the fence tiles
  for (const [k, f] of Object.entries(zoo.fences)) {
    const [fx, fy] = k.split(',').map(Number);
    if (fx < v.x0 - 1 || fx > v.x1 || fy < v.y0 - 1 || fy > v.y1) continue;
    if (tks.walls.has(k)) continue; // the glass of a tank is drawn with the tank
    const info = FENCE.get(f.k)!;
    const c = toIso(fx + 0.5, fy + 0.5);
    const hasR = Boolean(zoo.fences[key(fx + 1, fy)]);
    const hasD = Boolean(zoo.fences[key(fx, fy + 1)]);
    const hasL = Boolean(zoo.fences[key(fx - 1, fy)]);
    const hasU = Boolean(zoo.fences[key(fx, fy - 1)]);
    const art = f.k === 'mesh' ? 'aviary' : f.k;
    if (f.k === 'moat') {
      drawn.push({ d: fx + fy + 0.5, f: () => {
        // a ditch: a whole tile of deep water, with the banks of the art part on the sides that face the ground
        groundTile(g, 'water-deep', fx, fy, s.t);
        if (!far) {
          const p = toIso(fx, fy);
          drawFenceBack(g, 'moat', p.x, p.y, 1, { n: !hasU, w: !hasL, e: !hasR, s: !hasD });
        }
      } });
      continue;
    }
    drawn.push({ d: fx + fy + 1.25, f: () => {
      if (far) {
        g.strokeStyle = shade(info.colour, 0.7);
        g.lineWidth = 3;
        g.beginPath();
        if (hasR) { const b = toIso(fx + 1.5, fy + 0.5); g.moveTo(c.x, c.y - 6); g.lineTo(b.x, b.y - 6); }
        if (hasD) { const b = toIso(fx + 0.5, fy + 1.5); g.moveTo(c.x, c.y - 6); g.lineTo(b.x, b.y - 6); }
        g.stroke();
        return;
      }
      if (f.gate) {
        // a gate: two posts and a bar over the opening, and the fence goes on at both sides
        const along: Array<[number, number]> = hasL || hasR ? [[0.5, 0], [-0.5, 0]] : [[0, 0.5], [0, -0.5]];
        const pts = along.map(([dx, dy]) => toIso(fx + 0.5 + dx, fy + 0.5 + dy));
        gateFrame(g, pts[0], pts[1], info.tall);
        if (hasR || hasD) fenceLines(g, art, c, hasR && !zoo.fences[key(fx + 1, fy)]?.gate, hasD && !zoo.fences[key(fx, fy + 1)]?.gate, false);
        return;
      }
      fenceLines(g, art, c, hasR, hasD, !hasL && !hasU);
    } });
  }
  // things
  for (const it of zoo.items) {
    const def = ITEM.get(it.kind);
    if (!def) continue;
    if (it.x > v.x1 || it.y > v.y1 || it.x + def.w < v.x0 - 2 || it.y + def.h < v.y0 - 4) continue;
    if (tks.items.has(it.id)) continue; // coral and the like inside a tank are drawn in the water
    drawn.push({ d: it.x + def.w + it.y + def.h - 1.1, f: () => {
      drawThing(g, def, it.x, it.y, s.t, zoo);
      if (s.selected?.type === 'item' && s.selected.id === it.id) outline(g, it.x, it.y, def.w, def.h, '#ffeb3b');
    } });
  }
  // the gate of the zoo
  {
    const gate = ITEM.get('entrance-gate');
    drawn.push({ d: ENTRANCE.x + ENTRANCE.y + 1.9, f: () => drawEntrance(g, s.t, gate, zoo) });
  }
  // animals (a pose by what they are doing, and sleeping at night)
  for (const a of zoo.animals) {
    if (a.x < v.x0 || a.x > v.x1 || a.y < v.y0 || a.y > v.y1) continue;
    const sp = speciesOf(a.sp);
    if (!sp) continue;
    if (tks.list.length && inTank(zoo, L, a)) continue; // swimming in a tank (tank.ts)
    const c = toIso(a.x, a.y);
    const moving = a.wait <= 0;
    drawn.push({ d: a.x + a.y, f: () => {
      const sc = a.baby ? 0.6 : 1;
      const eating = !moving && ((Math.floor(s.t / 5) + a.id) % 4 === 0);
      const pose = moving ? 'walk' : isAsleep(sp.id, zoo.minute) && !(s.selected?.type === 'animal' && s.selected.id === a.id) ? 'sleep' : eating ? 'eat' : 'idle';
      drawAnimalCached(g, sp, pose, s.t + a.id * 0.37, c.x, c.y, sc, a.dir < 0, cam.zoom > 1.25);
      if (s.selected?.type === 'animal' && s.selected.id === a.id) ring(g, c.x, c.y, 16 + sp.size * 3, '#ffeb3b');
      if (a.name && !far && (cam.zoom >= 1.2 || (s.selected?.type === 'animal' && s.selected.id === a.id))) label(g, c.x, c.y + 14, a.name, '#6a4b1e');
      // an animal shows only two bars (health and happiness), no mood pictures: always when zoomed in, else when it needs care
      if (!far && (cam.zoom >= 1.1 || a.health < 60 || a.happy < 40 || a.ill || (s.selected?.type === 'animal' && s.selected.id === a.id))) animalBars(g, a, c.x, c.y - 20 - sp.size * 9);
    } });
  }
  // guests (a crowd of more than 90 on the screen: the rest are little dots, so that a full zoo stays quick)
  let shown = 0;
  for (const p of zoo.visitors) {
    if (p.x < v.x0 || p.x > v.x1 || p.y < v.y0 || p.y > v.y1) continue;
    const c = toIso(p.x, p.y);
    if (++shown > 90 && s.selected?.type !== 'visitor') {
      drawn.push({ d: p.x + p.y + 0.01, f: () => { g.fillStyle = p.look.shirt; g.fillRect(c.x - 2.5, c.y - 12, 5, 10); g.fillStyle = p.look.skin; g.fillRect(c.x - 2.5, c.y - 17, 5, 5); } });
      continue;
    }
    drawn.push({ d: p.x + p.y + 0.01, f: () => {
      const act = actOf(zoo, p);
      drawVisitor(g, artLook(p.id, p.look), { pose: POSE_OF[act] ?? 'stand', t: s.t + p.id * 0.31, face: p.face, carry: p.carry }, c.x, c.y, PEOPLE_SCALE, p.dir < 0);
      if (s.selected?.type === 'visitor' && s.selected.id === p.id) ring(g, c.x, c.y, 12, '#ffeb3b');
    } });
  }
  // the holiday decorations, Easter eggs, the school bus and the patient of the conservation centre
  for (const d of extraDrawables(g, s, v, { animal: (sp, x, y, t, asleep) => drawAnimalCached(g, sp, asleep ? 'sleep' : 'idle', t, x, y, 1, false, false) })) drawn.push(d);
  for (const m of zoo.staff) {
    if (m.off || m.x < v.x0 || m.x > v.x1 || m.y < v.y0 || m.y > v.y1) continue;
    const c = toIso(m.x, m.y);
    drawn.push({ d: m.x + m.y + 0.02, f: () => {
      const frame = { pose: (m.route.length ? 'walk' : m.busy > 0 && m.job && m.job.type !== 'wander' && m.job.type !== 'mind' ? 'work' : 'stand') as PersonPose, t: s.t + m.id * 0.29, bubble: (zoo.strike ? 'tired' : undefined) as BubbleIcon | undefined };
      if (isCrew(m.kind)) drawCrew(g, m.kind as CrewRole, frame, c.x, c.y, PEOPLE_SCALE, m.dir < 0, m.face);
      else drawStaff(g, staffRole(m.kind as Exclude<StaffKind, CrewRole>, m.face), frame, c.x, c.y, PEOPLE_SCALE, m.dir < 0, logoHex(zoo));
      if (s.selected?.type === 'staff' && s.selected.id === m.id) ring(g, c.x, c.y, 12, '#ffeb3b');
    } });
  }
  pushTanks(drawn, g, tankEnv, { zoo, L, t: s.t, far, zoom: cam.zoom, selected: s.selected, v });
  drawn.sort((a, b) => a.d - b.d);
  for (const d of drawn) d.f();

  // thoughts over everything (not when far): a picture as big on the screen as a finger can read; they fade in and out
  if (!far) {
    const bs = Math.max(1, Math.min(2.6, 1.7 / cam.zoom));
    let n = 0;
    const maxB = size.w < 500 ? 5 : 8;
    for (const p of zoo.visitors) {
      if (!p.thought || p.thoughtLeft <= 0 || p.x < v.x0 || p.x > v.x1 || p.y < v.y0 || p.y > v.y1) continue;
      if (++n > maxB && !(s.selected?.type === 'visitor' && s.selected.id === p.id)) continue;
      const c = toIso(p.x, p.y);
      const al = Math.min(1, p.thoughtAge / 0.3, p.thoughtLeft / 0.6);
      const pop = 0.75 + 0.25 * Math.min(1, p.thoughtAge / 0.3);
      const art = artLook(p.id, p.look);
      const by = c.y - (personHeight(art) * PEOPLE_SCALE + 2) - (bs - 1) * 6;
      drawBubble(g, THOUGHT_ICON[p.thought], c.x, by, bs * pop, s.t, al);
      const sp = p.about ? speciesOf(p.about) : undefined;
      if ((p.thought === 'love' || p.thought === 'wow') && sp && cam.zoom >= 0.7) label(g, c.x, by - 26 * bs, sp[s.lang], '#c2185b');
    }
  }

  // what the guests say, and the guide's fun facts
  drawSpeech(g, s, v);

  // selected enclosure
  if (s.selected?.type === 'exhibit') {
    const ex = L.exhibits[s.selected.id];
    const tkSel = ex ? tks.byEx.get(ex.id) : undefined;
    if (tkSel) glowTank(g, tkSel);
    else if (ex) for (const [x, y] of ex.tiles) {
      diamond(g, x, y);
      g.fillStyle = 'rgba(255,235,59,0.22)';
      g.fill();
    }
  }
  // brush and ghost
  if (s.preview) {
    for (const [x, y] of s.preview.tiles) {
      diamond(g, x, y);
      g.fillStyle = s.preview.ok ? 'rgba(76,175,80,0.45)' : 'rgba(229,57,53,0.45)';
      g.fill();
    }
  }
  if (s.ghost) {
    const def = s.ghost.kind ? ITEM.get(s.ghost.kind) : undefined;
    if (def && !far) {
      g.globalAlpha = 0.7;
      drawThing(g, def, s.ghost.x, s.ghost.y, s.t, zoo);
      g.globalAlpha = 1;
    }
    outline(g, s.ghost.x, s.ghost.y, s.ghost.w, s.ghost.h, s.ghost.ok ? '#43a047' : '#e53935', true);
  }
  // land prices
  if (s.forSale) {
    g.textAlign = 'center';
    for (const b of s.forSale) {
      const c = toIso(b.bx * 12 + 6, b.by * 12 + 6);
      g.font = 'bold 30px sans-serif';
      g.fillStyle = '#1b5e20';
      g.fillText(`$${b.price}`, c.x, c.y);
      g.lineWidth = 4;
      g.strokeStyle = 'rgba(255,255,255,0.9)';
      g.strokeText(`$${b.price}`, c.x, c.y);
      g.fillText(`$${b.price}`, c.x, c.y);
    }
  }
  // the show: confetti over the arena
  if (s.confetti && s.confetti.length) {
    for (let i = s.confetti.length - 1; i >= 0; i--) if (s.t - s.confetti[i].born > 4) s.confetti.splice(i, 1);
    const cols = ['#ef5350', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc'];
    s.confetti.forEach((c, i) => {
      const age = s.t - c.born;
      const q = toIso(c.x, c.y);
      g.fillStyle = cols[i % cols.length];
      g.fillRect(q.x + Math.sin(age * 4 + i) * 14, q.y - 70 + age * 26, 5, 3);
    });
  }
  // floating text (money)
  for (const f of s.floats) {
    const age = (s.t - f.born) / f.life;
    const c = toIso(f.x, f.y);
    g.globalAlpha = Math.max(0, 1 - age);
    g.font = 'bold 16px sans-serif';
    g.textAlign = 'center';
    g.lineWidth = 3;
    g.strokeStyle = 'rgba(0,0,0,0.5)';
    g.strokeText(f.text, c.x, c.y - 30 - age * 30);
    g.fillStyle = f.colour;
    g.fillText(f.text, c.x, c.y - 30 - age * 30);
    g.globalAlpha = 1;
  }

  // light: night, lamps, the season
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const season = seasonOf(zoo.day);
  const tint = ['rgba(150,255,150,0.03)', 'rgba(255,225,110,0.05)', 'rgba(210,120,40,0.07)', 'rgba(170,205,255,0.1)'][season];
  g.fillStyle = tint;
  g.fillRect(0, 0, size.w, size.h);
  // dusk and dawn: a warm glow
  const m = zoo.minute;
  const glow = m >= 17 * 60 && m < 19.5 * 60 ? Math.min(1, (m - 17 * 60) / 60) * Math.min(1, (19.5 * 60 - m) / 45) : m >= 5 * 60 && m < 7.5 * 60 ? Math.min(1, (m - 5 * 60) / 45) * Math.min(1, (7.5 * 60 - m) / 60) : 0;
  if (glow > 0.01) {
    g.fillStyle = `rgba(255,150,60,${glow * 0.14})`;
    g.fillRect(0, 0, size.w, size.h);
  }
  weatherFx(g, s);
  const na = nightAlpha(zoo.minute);
  if (na > 0.01) {
    g.fillStyle = `rgba(12,20,60,${na})`;
    g.fillRect(0, 0, size.w, size.h);
    g.globalCompositeOperation = 'lighter';
    for (const it of zoo.items) {
      if (ITEM.get(it.kind)?.tag !== 'lamp') continue;
      const c = toIso(it.x + 0.5, it.y + 0.5);
      const sx = (c.x - cam.x) * cam.zoom + size.w / 2;
      const sy = (c.y - 30 - cam.y) * cam.zoom + size.h / 2;
      if (sx < -100 || sy < -100 || sx > size.w + 100 || sy > size.h + 100) continue;
      const r = 70 * cam.zoom;
      const grad = g.createRadialGradient(sx, sy, 2, sx, sy, r);
      grad.addColorStop(0, `rgba(255,220,120,${na * 0.9})`);
      grad.addColorStop(1, 'rgba(255,220,120,0)');
      g.fillStyle = grad;
      g.fillRect(sx - r, sy - r, r * 2, r * 2);
    }
    for (const tk of tks.list) glowAtNight(g, tk, cam, size, na); // a tank is lit from inside
    g.globalCompositeOperation = 'source-over';
  }
  drawSky(g, s, na);
}

/** Only a picture: a few drifting specks for the weather (around forty, so a phone does not mind). */
function weatherFx(g: CanvasRenderingContext2D, s: Scene): void {
  const w = s.weather;
  if (!w || w === 'sun') return;
  const { w: W, h: H } = s.size;
  if (w === 'cloud') {
    g.fillStyle = 'rgba(90,100,120,0.07)';
    g.fillRect(0, 0, W, H);
    return;
  }
  const n = w === 'rain' ? 60 : 40;
  if (w === 'rain') {
    g.fillStyle = 'rgba(60,80,120,0.1)';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(210,228,255,0.9)';
    g.lineWidth = 2;
    g.beginPath();
  }
  for (let i = 0; i < n; i++) {
    const sp = 0.4 + ((i * 37) % 10) / 14;
    const x0 = ((i * 97.3) % 1) * 0 + ((i * 131) % 997) / 997 * W;
    const y = ((s.t * (w === 'rain' ? 380 : 60) * sp + ((i * 53) % 541) / 541 * H) % (H + 20)) - 10;
    if (w === 'rain') {
      const x = (x0 - y * 0.15 + W) % W;
      g.moveTo(x, y);
      g.lineTo(x - 4, y + 14);
      continue;
    }
    const x = (x0 + Math.sin(s.t * 1.3 + i) * 18 + W) % W;
    g.fillStyle = w === 'snow' ? 'rgba(255,255,255,0.9)' : w === 'leaves' ? (i % 2 ? 'rgba(214,120,40,0.9)' : 'rgba(180,70,30,0.9)') : (i % 2 ? 'rgba(255,182,205,0.95)' : 'rgba(255,230,240,0.95)');
    g.beginPath();
    if (w === 'snow') g.arc(x, y, 3, 0, Math.PI * 2);
    else g.ellipse(x, y, 4, 2.2, s.t + i, 0, Math.PI * 2);
    g.fill();
  }
  if (w === 'rain') g.stroke();
}

/** A gate in a fence: two posts and a bar over the opening, between two points on the ground. */
function gateFrame(g: CanvasRenderingContext2D, a: { x: number; y: number }, b: { x: number; y: number }, tall: number): void {
  const posts = Math.max(18, Math.min(30, tall));
  g.strokeStyle = '#d9a441';
  g.lineWidth = 4;
  g.beginPath();
  for (const p of [a, b]) { g.moveTo(p.x, p.y); g.lineTo(p.x, p.y - posts); }
  g.moveTo(a.x, a.y - posts); g.lineTo(b.x, b.y - posts);
  g.stroke();
  g.lineWidth = 2;
  g.strokeStyle = '#8d5a2b';
  g.beginPath();
  g.moveTo(a.x, a.y - posts * 0.5); g.lineTo(b.x, b.y - posts * 0.5);
  g.stroke();
}

/** The gate of the zoo (a 3 by 1 building of the art part) across the entrance tile. */
function drawEntrance(g: CanvasRenderingContext2D, t: number, def: Item | undefined, zoo: Zoo): void {
  const w = def?.w ?? 3;
  drawBuilding(g, 'entrance-gate', toIso(ENTRANCE.x + 0.5 - w / 2, ENTRANCE.y).x, toIso(ENTRANCE.x + 0.5 - w / 2, ENTRANCE.y).y, 1, t, gateStyleOf(zoo, drawAnimalPicture));
}

/** The gate of a zoo (with its theme and logo) as a picture of size by size (for the logo panel). */
export function drawGatePicture(g: CanvasRenderingContext2D, zoo: Pick<Zoo, 'logo' | 'theme'>, size: number): void {
  fitted(g, 'gate', size, 2.2, (gg, t) => drawBuilding(gg, 'entrance-gate', 0, 0, 1, t, gateStyleOf(zoo, drawAnimalPicture)));
}

/** The logo of a zoo as a round badge that fills a size by size square. */
export function drawLogoPicture(g: CanvasRenderingContext2D, zoo: Pick<Zoo, 'logo'>, size: number): void {
  drawBadge(g, zoo, size / 2, size / 2, size / 2 - 1, drawAnimalPicture);
}

/** The two little bars over an animal: health (red to green) and happiness (yellow). */
function animalBars(g: CanvasRenderingContext2D, a: { health: number; happy: number }, x: number, y: number): void {
  const w = 26;
  g.save();
  g.fillStyle = 'rgba(30,30,30,0.55)';
  g.fillRect(x - w / 2 - 1, y - 1, w + 2, 11);
  for (const [i, v, good, bad] of [[0, a.health, '#4caf50', '#e53935'], [1, a.happy, '#ffca28', '#ef6c00']] as const) {
    g.fillStyle = 'rgba(255,255,255,0.3)';
    g.fillRect(x - w / 2, y + i * 5, w, 4);
    g.fillStyle = v >= 40 ? good : bad;
    g.fillRect(x - w / 2, y + i * 5, (w * Math.max(0, Math.min(100, v))) / 100, 4);
  }
  g.restore();
}

function label(g: CanvasRenderingContext2D, x: number, y: number, text: string, colour: string): void {
  g.font = 'bold 11px sans-serif';
  g.textAlign = 'center';
  const w = g.measureText(text).width + 8;
  g.fillStyle = 'rgba(255,255,255,0.92)';
  g.strokeStyle = colour;
  g.lineWidth = 1.5;
  g.beginPath();
  g.roundRect(x - w / 2, y - 10, w, 14, 7);
  g.fill();
  g.stroke();
  g.fillStyle = colour;
  g.fillText(text, x, y + 1);
}

function ring(g: CanvasRenderingContext2D, x: number, y: number, r: number, colour: string): void {
  g.beginPath();
  g.ellipse(x, y, r, r / 2, 0, 0, Math.PI * 2);
  g.strokeStyle = colour;
  g.lineWidth = 3;
  g.stroke();
}

function outline(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, colour: string, fill = false): void {
  diamond(g, x, y, w, h);
  if (fill) {
    g.fillStyle = colour === '#43a047' ? 'rgba(76,175,80,0.35)' : 'rgba(229,57,53,0.35)';
    g.fill();
  }
  g.strokeStyle = colour;
  g.lineWidth = 3;
  g.stroke();
}

export { TH, TW };

// ----- little pictures for menus and cards -----

/** An animal standing, fitted into a size by size square. */
export function drawAnimalPicture(g: CanvasRenderingContext2D, sp: Species, size: number): void {
  fitted(g, `animal:${sp.id}`, size, 3.2, (gg, t) => drawAnimal(gg, animalLook(sp), { pose: 'idle', t }, 0, 0, 1, false));
}

/** A thing (building or scenery) fitted into a size by size square. */
export function drawThingPicture(g: CanvasRenderingContext2D, def: Item, size: number): void {
  fitted(g, `pic:${def.id}`, size, 1.6, (gg, t) => (def.building ? drawBuilding(gg, def.id, 0, 0, 1, t) : drawDecor(gg, def.id, 0, 0, 1, t)));
}

/** A patch of ground or path (2 by 2 tiles) fitted into a size by size square. */
export function drawGroundPicture(g: CanvasRenderingContext2D, what: { terrain?: Terrain; path?: PathKind }, size: number): void {
  const art = what.path ? PATH_ART[what.path] : GROUND_ART[what.terrain ?? 'grass'];
  const k = (size * 0.96) / 128;
  const cx = size / 2;
  const top = size / 2 - 32 * k;
  for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) {
    const p = toIso(x, y);
    drawTerrain(g, art, cx + p.x * k, top + p.y * k, k, tileSeed(x + 1, y), 0.4);
  }
}

/** A piece of fence, or a gate in a fence (three tiles long), fitted into a size by size square. */
export function drawFencePicture(g: CanvasRenderingContext2D, kind: string, size: number, gate = false): void {
  const art = kind === 'mesh' ? 'aviary' : kind;
  const tall = FENCE.get(kind as never)?.tall ?? 16;
  fitted(g, `fence:${kind}:${gate ? 'gate' : 'wall'}`, size, 2.4, (gg) => {
    if (art === 'moat') {
      drawFenceBack(gg, art, 0, 0, 1, { n: true, w: true });
      drawFenceBack(gg, art, 32, 16, 1, { n: true });
      return;
    }
    drawFenceBack(gg, art, 0, 0, 1, { n: true });
    drawFenceBack(gg, art, 64, 32, 1, { n: true });
    if (gate) gateFrame(gg, { x: 32, y: 16 }, { x: 64, y: 32 }, tall);
    else drawFenceBack(gg, art, 32, 16, 1, { n: true });
  });
}
