// Draws the zoo on the canvas: ground, paths, fences, things, animals, guests and staff, from an
// angle (the same projection as the farm). All the pictures come from the art part (artapi.ts); the
// adapters below translate between the zoo's data and what the art part wants (a tile's top corner,
// the time in seconds, a fence along the line of tiles). Pictures that never change are cached (sprites.ts).
import { facingOf } from './facing';
import { levelOf } from './b6b';
import { ui } from '../i18n';
import { STAGE_CHUB, STAGE_SCALE, stageOf } from './growth';
import { animal3d, thumb3d } from './3d/hook';
import { tintCtx, tintedCopy, variantIds } from './b7b-tint';
import { TH, TW, fromIso, toIso, visible, type Cam, type Size } from '../farm/iso';
import { shade } from '../farm/paint';
import {
  drawAnimal, drawBubble, drawBuilding, drawDecor, drawFenceBack, drawStaff, drawTerrain, drawVisitor, fromGuest, personHeight, wallGlow, wallKind, wallMain, wallPostAt, WALL_HEIGHT,
  type AnimalLook, type BubbleIcon, type PersonPose, type StaffRole, type VisitorLook as ArtLook,
} from './artapi';
import { wallLook } from './b6a-tiles';
import { onForecourt } from './arrivals';
import { drawForecourt } from './forecourt';
import { drawBadge, gateStyleOf, pathArtOf, tintDecor, tintPath } from './brand-draw';
import { logoHex, themeOf } from './brand';
import { FENCE, ITEM, sizeOf, type Item, type Plan } from './catalogue';
import { speciesOf } from './data';
import { seasonOf, type Weather } from './day';
import { ENTRANCE, key, type Layout } from './layout';
import { onTurn, rotPoint, rotRect, unrotPoint, type Quarter } from './turn';
import { actOf } from './mood';
import { clearSprites, moves, sprite, stamp, SPRITE_SCALE, type Sprite } from './sprites';
import { drawCrew, type CrewRole } from './art/extra';
import { isCrew } from './crew';
import type { HolidayId } from './events';
import { isAsleep } from './hours';
import { drawSky, drawSpeech, extraDrawables } from './overlay';
import {
  ambientOcclusion, blobShadow, buildingFinish, shadowFrame, shadowPic, stampShadow, confetti, darkness, drawParticles, drawVignette, dust, fancy, heartAt, lightAt, lruPic,
  resetShadows, silhouette, splash, steam, sunAt, sunMirrored, type Sun,
} from './gfx';
import { drawGround, outsideKind, resetGround, waterLive } from './gfx-ground';
import { sceneryPieces } from './scenery';
import { flipped, onFlip, unflipped, upright } from './flip';
import { groundWeather, penSnow, screenWeather, sunGlow, seasonTree, umbrella, windOf, clearSeasonTrees } from './weather';
import { comfortOf } from './climate';
import { drawFireflies, drawHeli, drawSkin, drawZoneNames, drawZoneTints, type B5Scene } from './b5-draw';
import { WET } from './art/animal-kit';
import { glowAtNight, glowTank, inTank, pushTanks, tanksOf, type TankEnv } from './tank';
import type { PathKind, Species, StaffKind, Terrain, Thought, VisitorLook, Zoo } from './types';

export interface Floater { x: number; y: number; born: number; life: number; text: string; colour: string }

export type Selection =
  | { type: 'animal'; id: number }
  | { type: 'visitor'; id: number }
  | { type: 'staff'; id: number }
  | { type: 'item'; id: number }
  | { type: 'exhibit'; id: number; /** the touch was on the pen's fence (the fence card opens) */ wall?: boolean };

export interface Scene {
  zoo: Zoo;
  L: Layout;
  cam: Cam;
  size: Size;
  /** seconds since the screen opened (for little animations) */
  t: number;
  selected: Selection | null;
  /** a thing or animal being placed */
  ghost: { x: number; y: number; w: number; h: number; ok: boolean; kind?: string; turned?: boolean; r?: number; /** (needs batch) a held animal (its kind) or a held piece of path, drawn faint where it hangs */ sp?: string; path?: PathKind } | null;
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
  /** batch 5: the themed zones, the skin, the safari level and the helicopter (b5-draw.ts) */
  b5?: B5Scene;
  /** batch 6a: a whole pen is lifted and hangs over these tiles (green when it can be put down there, red when not); where it was lifted from is shaded */
  lift?: { tiles: Array<[number, number]>; from: Array<[number, number]>; ok: boolean };
  /** the turn view (turn.ts): `zoo` and `L` are then the turned copy (turn-zoo.ts) and `turn` is how many quarter turns it is turned; `real` is the zoo itself (for what is kept by the real objects) */
  turn?: Quarter;
  real?: Zoo;
  /** the number of a pen of the real zoo, from its number in the turned layout (the plate on the gate of a pen) */
  exOf?: (viewId: number) => number;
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
function itemSprite(def: Item, zoo?: Zoo, r = 0, lv = 1): Sprite | null {
  // scenery gets the soft tint of the zoo's theme (a cached picture for each theme)
  const tint = zoo && !def.building && themeOf(zoo).decor.alpha > 0 ? zoo : null;
  const k = tint ? `item:${def.id}:${tint.theme}` : def.building && (r || lv > 1) ? `item:${def.id}:r${r}:l${lv}` : `item:${def.id}`;
  const draw = (g: CanvasRenderingContext2D, t: number) => {
    if (def.building) drawBuilding(g, def.id, 0, 0, 1, t, undefined, r, lv);
    else {
      drawDecor(g, def.id, 0, 0, 1, t);
      if (tint) tintDecor(g, tint);
    }
  };
  if (moves(k, draw)) return null;
  return cropped(k, draw, Boolean(def.building));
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
// the signs on the buildings are drawn mirrored in a flipped view (so that they read right after the picture is mirrored): the pictures are made again
onFlip(() => { croppedCache.clear(); clearSprites(); resetShadows(); clearSeasonTrees(); });
/** (tests) what the last frame drew for the weather: things on the ground, flakes in arctic pens, falling specks */
export const weatherDrawn = { ground: 0, flakes: 0, specks: 0 };
/** how hard the wind blows today (trees sway more on a windy day); set once a frame */
let windNow = 1;
const AUTUMN_TREE = /^(tree-oak|tree-birch|tree-willow|bush|hedge)$/;
const WINTER_TREE = /^(tree-oak|tree-birch|tree-willow|tree-pine|tree-acacia|bush|hedge)$/;
function cropped(k: string, draw: (g: CanvasRenderingContext2D, t: number) => void, finish = false): Sprite | null {
  if (croppedCache.has(k)) return croppedCache.get(k)!;
  const b = boundsOf(k, draw);
  const out = b ? sprite(`crop:${k}`, b.x1 - b.x0 + 4, b.y1 - b.y0 + 4, 2 - b.x0, 2 - b.y0, (gg) => draw(gg, 0)) : null;
  if (out && finish) buildingFinish(out.c, SPRITE_SCALE);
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

/** A thing standing with the top corner of its footprint at tile (x, y). Trees and bushes sway a little in the wind. */
function drawThing(g: CanvasRenderingContext2D, def: Item, x: number, y: number, t: number, id = 0, zoo?: Zoo, turned = false, r = 0, lv = 1): void {
  if (turned && !def.building) {
    // turned the other way: the picture mirrored about the middle of the (swapped) footprint
    const fp = sizeOf(def, { f: true });
    const cx = x + fp.w / 2;
    const cy = y + fp.h / 2;
    const c = toIso(cx, cy);
    g.save();
    g.translate(c.x, 0);
    g.scale(-1, 1);
    g.translate(-c.x, 0);
    drawThing(g, def, cx - def.w / 2, cy - def.h / 2, t, id, zoo && def.tag === 'sign' ? undefined : zoo);
    g.restore();
    if (zoo && def.tag === 'sign') { const p = toIso(x, y); drawBadge(g, zoo, p.x, p.y + TH / 2 - 36, 6, drawAnimalPicture); }
    return;
  }
  const p = toIso(x, y);
  const sp0 = itemSprite(def, zoo, def.building ? r : 0, def.building ? lv : 1);
  // trees and bushes turn colour in autumn and carry snow in winter (a cached picture for each kind and season)
  const se = zoo ? seasonOf(zoo.day) : 0;
  const sp = sp0 && zoo && ((se === 2 && AUTUMN_TREE.test(def.id)) || (se === 3 && WINTER_TREE.test(def.id))) ? seasonTree(`${def.id}:${zoo.theme}`, sp0, se) : sp0;
  const sway = sp && fancy() && def.tag === 'tree';
  if (sway) {
    const baseY = p.y + (def.w + def.h) * 14;
    g.save();
    g.translate(p.x, baseY);
    g.transform(1, 0, (Math.sin(t * 1.25 + id * 1.7) * 0.022 + Math.sin(t * 0.43 + id) * 0.012) * windNow, 1, 0, 0);
    g.translate(-p.x, -baseY);
    stamp(g, sp, p.x, p.y);
    g.restore();
  } else if (sp) stamp(g, sp, p.x, p.y);
  else if (def.building) drawBuilding(g, def.id, p.x, p.y, 1, t, undefined, r, lv);
  else drawDecor(g, def.id, p.x, p.y, 1, t);
  // the signs of the zoo carry its logo
  if (zoo && def.tag === 'sign') drawBadge(g, zoo, p.x, p.y + TH / 2 - 36, 6, drawAnimalPicture);
}

/** The soft occlusion under a thing and the shadow it casts (long in the morning and evening, short at noon). */
function thingShadow(g: CanvasRenderingContext2D, def: Item, x: number, y: number, sun: Sun, turned = false, r = 0, lv = 1): void {
  const fp = sizeOf(def, { f: turned });
  const flat = def.tag === 'sign' || def.tag === 'bin' || def.tag === 'bench';
  ambientOcclusion(g, toIso(x, y).x, toIso(x, y).y, fp.w, fp.h, def.building ? 1 : flat ? 0.5 : 0.8);
  if (!fancy() || flat) return;
  // (a turned thing casts the shadow of its first picture from the middle of its tiles: close enough for a soft shadow)
  const p = turned && !def.building ? toIso(x + fp.w / 2 - def.w / 2, y + fp.h / 2 - def.h / 2) : toIso(x, y);
  const k = def.building && (r || lv > 1) ? `item:${def.id}:r${r}:l${lv}` : `item:${def.id}`;
  const draw = (gg: CanvasRenderingContext2D, t: number) => (def.building ? drawBuilding(gg, def.id, 0, 0, 1, t, undefined, r, lv) : drawDecor(gg, def.id, 0, 0, 1, t));
  const sp = cropped(k, draw);
  if (!sp) return;
  const sil = silhouette(sp, sp.c, SPRITE_SCALE);
  if (!sil) return;
  const pic = shadowPic(k, sil, SPRITE_SCALE, sp.ox, sp.oy, sp.w, sp.h, (def.w + def.h) * 12, sun);
  if (pic) stampShadow(g, pic, p.x, p.y, sun, def.building ? 1 : 0.85);
}

const nextPuff = new Map<number, number>();
/** The little maps of timers are emptied when they grow (guests come and go all day). */
const trim = (m: Map<number, unknown>): void => { if (m.size > 800) m.clear(); };
/** Small life of a thing: steam over a food stall, a splash at a fountain. */
function thingLife(def: Item, it: { id: number; x: number; y: number; f?: boolean }, t: number): void {
  const fp = sizeOf(def, it);
  if (!fancy()) return;
  if (def.tag === 'food' || def.tag === 'restaurant' || def.tag === 'snack') {
    const due = nextPuff.get(it.id) ?? 0;
    if (t < due) return;
    nextPuff.set(it.id, t + 0.45 + Math.random() * 0.35);
    const c = toIso(it.x + fp.w / 2, it.y + fp.h / 2);
    steam(c.x + 2, c.y - (def.building ? 24 : 18), 6);
  } else if (def.tag === 'fountain') {
    const due = nextPuff.get(it.id) ?? 0;
    if (t < due) return;
    nextPuff.set(it.id, t + 0.7 + Math.random() * 0.6);
    const c = toIso(it.x + fp.w / 2, it.y + fp.h / 2);
    splash(c.x + (Math.random() - 0.5) * 10, c.y + 2);
  }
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
export const PEOPLE_SCALE = 1.08;

const ANIMAL_K = 1.22;
/** How round the animal being drawn is (growth.ts: the young are a little wider and lower); set just before it is drawn. */
let CHUB = 1;
const chubY = (c: number): number => (c > 1 ? 1 - (c - 1) * 0.6 : 1);
const animalLook = (sp: Species): AnimalLook => sp;

/** An animal in a pose at a moment: stamped from a small cache of frames (12 a cycle of a step, a few for the rest) with a soft outline and rim light, else drawn live. `under` is the picture inside the water of a tank: no ripples. */
function drawAnimalCached(g: CanvasRenderingContext2D, sp: Species, pose: 'idle' | 'walk' | 'eat' | 'sleep', t: number, x: number, y: number, scale: number, flip: boolean, live: boolean, res: number, id: number, under = false): void {
  // the 3D animal (src/zoo/3d): stamped when its picture is ready and cross-faded in over the 2D art, which stands in until then
  let sh = fancy() ? animal3d(sp, pose, t, id, live ? 4 : res * 1.5, under, boundsOf(`animal${under ? 'u' : ''}:${sp.id}`, (gg, tt) => { WET.under = under; try { drawAnimal(gg, animalLook(sp), { pose: 'idle', t: tt }, 0, 0, 1, false); } finally { WET.under = false; } }), flip) : null;
  // (7b: an animal in a rare colour is the same picture, recoloured once)
  const vr = variantIds.get(id);
  if (sh && vr && vr.sp === sp.id) sh = { pic: { ...sh.pic, c: tintedCopy(sh.pic.c, vr.key, vr.op) }, alpha: sh.alpha };
  if (sh && sh.alpha >= 1) { stamp3d(g, sh, x, y, scale, flip, pose, t, id); return; }
  drawAnimal2d(g, sp, pose, t, x, y, scale, flip, live, res, id, under);
  if (sh) stamp3d(g, sh, x, y, scale, flip, pose, t, id);
}

function stamp3d(g: CanvasRenderingContext2D, sh: { pic: { c: HTMLCanvasElement; ox: number; oy: number; w: number; h: number }; alpha: number }, x: number, y: number, scale: number, flip: boolean, pose: string, t: number, id: number): void {
  const breath = 1 + Math.sin(t * (pose === 'sleep' ? 1.6 : 2.3) + id) * (pose === 'sleep' ? 0.022 : 0.012);
  g.save();
  g.translate(x, y);
  g.scale((flip ? -scale : scale) * CHUB, scale * breath * chubY(CHUB));
  if (sh.alpha < 1) g.globalAlpha = sh.alpha;
  g.drawImage(sh.pic.c, -sh.pic.ox, -sh.pic.oy, sh.pic.w, sh.pic.h);
  g.restore();
}

function drawAnimal2d(g: CanvasRenderingContext2D, sp: Species, pose: 'idle' | 'walk' | 'eat' | 'sleep', t: number, x: number, y: number, scale: number, flip: boolean, live: boolean, res: number, id: number, under = false): void {
  const look = animalLook(sp);
  // (7b: a rare colour is drawn through the picture cache and recoloured once, so it is never drawn live)
  const vr0 = variantIds.get(id);
  const vr = vr0 && vr0.sp === sp.id ? vr0 : null;
  if (vr) live = false;
  // animals are drawn a fifth bigger than their art (the creatures are what a child comes to see)
  scale *= ANIMAL_K;
  const art = (gg: CanvasRenderingContext2D, fr: { pose: 'idle' | 'walk' | 'eat' | 'sleep'; t: number }, ax: number, ay: number, sc: number, fl: boolean): void => {
    WET.under = under;
    try { drawAnimal(gg, look, fr, ax, ay, sc, fl); } finally { WET.under = false; }
  };
  const b = live ? null : boundsOf(`animal${under ? 'u' : ''}:${sp.id}`, (gg, tt) => art(gg, { pose: 'idle', t: tt }, 0, 0, 1, false));
  // a slow breath (the chest rises), deeper when asleep
  const breath = fancy() ? 1 + Math.sin(t * (pose === 'sleep' ? 1.6 : 2.3) + id) * (pose === 'sleep' ? 0.022 : 0.012) : 1;
  if (!b) {
    g.save();
    g.translate(x, y);
    g.scale(CHUB, breath * chubY(CHUB));
    art(g, { pose, t }, 0, 0, scale, flip);
    g.restore();
    return;
  }
  let f: number;
  let tq: number;
  if (pose === 'walk') {
    // one cycle of steps in 12 pictures
    const L = [19, 28, 39, 54][Math.max(0, Math.min(3, sp.size - 1))];
    const per = (Math.PI * 2) / (9 + (5.5 - 9) * Math.max(0, Math.min(1, L / 54)));
    f = Math.floor(((t / per) % 1) * 12) % 12;
    tq = (f * per) / 12;
  } else {
    f = Math.floor(t * 3) % 12;
    tq = f / 3;
  }
  const mx = (b.x1 - b.x0) * 0.35 + 8;
  const my = (b.y1 - b.y0) * 0.35 + 8;
  const x0 = Math.floor(b.x0 - mx);
  const y0 = Math.floor(b.y0 - my);
  const sp2 = lruPic(`animal${under ? 'u' : ''}:${sp.id}${vr ? `~${vr.v}` : ''}:${pose}:${f}:${res}`, Math.ceil(b.x1 + mx - x0), Math.ceil(b.y1 + my - y0), -x0, -y0, res * ANIMAL_K, (gg) => { art(gg, { pose, t: tq }, 0, 0, 1, false); if (vr) tintCtx(gg, vr.op); }, 900, true);
  if (!sp2) {
    art(g, { pose, t }, x, y, scale, flip);
    return;
  }
  g.save();
  g.translate(x, y);
  g.scale((flip ? -scale : scale) * CHUB, scale * breath * chubY(CHUB));
  g.drawImage(sp2.c, -sp2.ox, -sp2.oy, sp2.w, sp2.h);
  g.restore();
}

/** A person (guest or staff) from the cache: a picture per little step of the walk, with an outline. */
function drawPersonCached(
  g: CanvasRenderingContext2D, who: string, pose: string, t: number, face: string | undefined, carry: string | null | undefined,
  x: number, y: number, flip: boolean, res: number, build: number, height: number, draw: (g: CanvasRenderingContext2D, t: number) => void,
): void {
  const walking = pose === 'walk' || pose === 'run' || pose === 'search';
  let f: number;
  let tq: number;
  if (walking) {
    const rate = pose === 'run' ? 13 : build === 1 ? 5.2 : pose === 'search' ? 4.2 : 7.4;
    const per = (Math.PI * 2) / rate;
    f = Math.floor(((t / per) % 1) * 10) % 10;
    tq = (f * per) / 10;
  } else {
    f = Math.floor(t * 5) % 30;
    tq = f / 5;
  }
  const h = height + (carry === 'balloon' || who[0] === 's' ? 36 : 8);
  const pic = lruPic(`${who}:${pose}:${face ?? ''}:${carry ?? ''}:${f}:${res}`, 44, h, 22, h - 4, res * 1.3, (gg) => draw(gg, tq), 1400);
  g.save();
  g.translate(x, y);
  g.scale(flip ? -PEOPLE_SCALE : PEOPLE_SCALE, PEOPLE_SCALE);
  if (pic) g.drawImage(pic.c, -pic.ox, -pic.oy, pic.w, pic.h);
  else draw(g, t);
  g.restore();
}

// ----- spacing, habits and little effects of the creatures -----

interface Spread { id: number; x: number; y: number; r: number; ox: number; oy: number }
/** Pushes creatures that stand on each other gently apart (only for the picture; a smooth function of where they are, so nothing jumps). */
function spread(list: Spread[]): void {
  if (list.length < 2) return;
  const cell = 0.7;
  const grid = new Map<number, Spread[]>();
  const cellKey = (cx: number, cy: number) => cx * 4096 + cy;
  for (const e of list) {
    const k = cellKey(Math.floor(e.x / cell), Math.floor(e.y / cell));
    const a = grid.get(k);
    if (a) a.push(e);
    else grid.set(k, [e]);
  }
  for (const e of list) {
    const cx = Math.floor(e.x / cell);
    const cy = Math.floor(e.y / cell);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const near = grid.get(cellKey(cx + dx, cy + dy));
        if (!near) continue;
        for (const o of near) {
          if (o === e) continue;
          let vx = e.x - o.x;
          let vy = e.y - o.y;
          const d = Math.hypot(vx, vy);
          const need = (e.r + o.r) * 0.9;
          if (d >= need) continue;
          if (d < 0.001) { const a = ((e.id * 2654435761) >>> 0) / 4294967296 * Math.PI * 2; vx = Math.cos(a); vy = Math.sin(a); } else { vx /= d; vy /= d; }
          const push = (need - d) * 0.5;
          e.ox += vx * push;
          e.oy += vy * push;
        }
      }
    }
    const m = Math.hypot(e.ox, e.oy);
    if (m > 0.32) { e.ox *= 0.32 / m; e.oy *= 0.32 / m; }
  }
}

interface Habit { drink: boolean; nap: boolean; play: boolean; at: number }
const habits = new Map<number, Habit>();
const WET_GROUND: Record<string, boolean> = { water: true, ocean: true };
/** What an animal does when it stands still: drinks when it is at the water, naps in the shade at noon, plays near a toy (found again every second or so). */
function habitOf(zoo: Zoo, a: { id: number; x: number; y: number }, t: number, sp?: Species): Habit {
  let h = habits.get(a.id);
  if (!h) { trim(habits); h = { drink: false, nap: false, play: false, at: -9 }; habits.set(a.id, h); }
  if (t - h.at < 1.1 + (a.id % 5) * 0.1) return h;
  h.at = t;
  let wet = false;
  for (let dy = -1; dy <= 1 && !wet; dy++) for (let dx = -1; dx <= 1; dx++) if (WET_GROUND[zoo.ground[key(Math.floor(a.x) + dx, Math.floor(a.y) + dy)] ?? '']) { wet = true; break; }
  let shade = false;
  let toy = false;
  let roof = false;
  for (const it of zoo.items) {
    if (Math.abs(it.x - a.x) > 3 || Math.abs(it.y - a.y) > 3) continue;
    const tag = ITEM.get(it.kind)?.tag;
    if (tag === 'tree' || tag === 'shelter') shade = true;
    else if (tag === 'toy') toy = true;
    if (tag === 'shelter') roof = true;
  }
  // the weather of the day (climate.ts): an animal of a warm home curls up in its shelter on a cold or wet day, one of a cold home plays in the snow
  const cm = sp ? comfortOf(zoo, sp, roof, shade) : null;
  const bucket = Math.floor(t / 24 + a.id * 0.19);
  const r = (n: number) => { let x = Math.imul(a.id * 31 + bucket * 17 + n, 2654435761); x ^= x >>> 15; return ((x >>> 0) % 1000) / 1000; };
  const noon = zoo.minute > 11 * 60 && zoo.minute < 16 * 60;
  h.drink = wet && r(1) < 0.5;
  h.nap = !h.drink && r(2) < (shade && noon ? 0.55 : noon ? 0.14 : 0.07);
  h.play = (toy && r(3) < 0.6) || Boolean(cm?.snowPlay && r(4) < 0.7);
  if (cm?.seeksShelter && roof && r(5) < 0.7) { h.nap = true; h.drink = false; }
  return h;
}

const nextFx = new Map<number, number>();
/** Hearts over happy animals, confetti over babies, ripples where one drinks. */
function animalFx(a: { id: number; baby: boolean; happy: number }, size: number, c: { x: number; y: number }, pose: string, habit: Habit, t: number, zoo: Zoo): void {
  if (pose === 'walk') {
    const due = nextFx.get(a.id) ?? 0;
    if (t >= due && size >= 2 && zoo.minute > 0) {
      nextFx.set(a.id, t + 0.3 + Math.random() * 0.2);
      if (dusty(zoo, c)) dust(c.x - 4 + Math.random() * 8, c.y);
    }
    return;
  }
  const due = nextFx.get(a.id) ?? t + (a.id % 7);
  if (t < due) { if (!nextFx.has(a.id)) { trim(nextFx); nextFx.set(a.id, due); } return; }
  if (a.baby) { confetti(c.x, c.y - 14, 4, 8); nextFx.set(a.id, t + 9 + Math.random() * 8); }
  else if (pose === 'eat' && habit.drink) { splash(c.x + 8, c.y); nextFx.set(a.id, t + 1.8 + Math.random() * 1.5); }
  else if (pose !== 'sleep' && a.happy > 82) { heartAt(c.x, c.y - 18 - size * 9, 0); nextFx.set(a.id, t + 6 + Math.random() * 9); }
  else nextFx.set(a.id, t + 3 + Math.random() * 3);
}
const DUSTY = new Set(['savanna', 'sand', 'mud', 'rock']);
function dusty(zoo: Zoo, c: { x: number; y: number }): boolean {
  const w = fromIso(c.x, c.y);
  const k = key(Math.floor(w.x), Math.floor(w.y));
  const p = zoo.paths[k];
  return p ? p === 'dirt' : DUSTY.has(zoo.ground[k] ?? '');
}
const nextDust = new Map<number, number>();
/** Little puffs of dust under walking feet on dry ground and dirt paths. */
function walkDust(zoo: Zoo, wx: number, wy: number, c: { x: number; y: number }, id: number, t: number, who: string): void {
  const k = id * 4 + (who === 'v' ? 1 : 2);
  const due = nextDust.get(k) ?? 0;
  if (t < due) return;
  trim(nextDust);
  nextDust.set(k, t + 0.28 + Math.random() * 0.2);
  const key0 = key(Math.floor(wx), Math.floor(wy));
  const p = zoo.paths[key0];
  if (p ? p === 'dirt' : DUSTY.has(zoo.ground[key0] ?? '')) dust(c.x - 3 + Math.random() * 6, c.y);
}

/** What the tanks (tank.ts) need from this file: pictures of animals and things, rings, labels. */
const tankEnv: TankEnv = {
  animal: (g, sp, pose, t, scale, live, under) => drawAnimalCached(g, sp, pose, t, 0, 0, scale, false, live, 1.5, 0, under),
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
/** The part of the way from the middle of a fence tile to the middle of its neighbour that is fenced (a gate takes half of each tile it touches). */
type Span = [number, number];
const FULL: Span = [0, 1];
/**
 * How much of the fence from the middle of tile (fx, fy) to the middle of the tile on its right (`r`) and the one below it (`d`) is drawn, or null when
 * there is no fence on that side. A gate is a whole tile with its own posts: the fence stops at its edge (half way between the two middles) and
 * starts again on the other side, so the opening is never filled with wall.
 */
export function fenceSpans(fences: Zoo['fences'], fx: number, fy: number): { r: Span | null; d: Span | null } {
  const self = Boolean(fences[key(fx, fy)]?.gate);
  const one = (nx: number, ny: number): Span | null => {
    const o = fences[key(nx, ny)];
    return o ? [self ? 0.5 : 0, o.gate ? 0.5 : 1] : null;
  };
  return { r: one(fx + 1, fy), d: one(fx, fy + 1) };
}

/** The soft shade a fence leaves on the ground: a dark line under it and a thinner one thrown to the side the sun does not shine from. */
function fenceShade(g: CanvasRenderingContext2D, c: { x: number; y: number }, hasR: boolean, hasD: boolean, tall: number, sun: Sun, rr: Span = FULL, rd: Span = FULL, dot = true): void {
  g.lineCap = 'round';
  const stroke = (w: number, a: number, ox: number, oy: number) => {
    g.strokeStyle = `rgba(28,34,20,${a})`;
    g.lineWidth = w;
    g.beginPath();
    if (hasR && rr[1] > rr[0]) { g.moveTo(c.x + 32 * rr[0] + ox, c.y + 16 * rr[0] + oy); g.lineTo(c.x + 32 * rr[1] + ox, c.y + 16 * rr[1] + oy); }
    if (hasD && rd[1] > rd[0]) { g.moveTo(c.x - 32 * rd[0] + ox, c.y + 16 * rd[0] + oy); g.lineTo(c.x - 32 * rd[1] + ox, c.y + 16 * rd[1] + oy); }
    if (!hasR && !hasD && dot) { g.moveTo(c.x - 3 + ox, c.y + oy); g.lineTo(c.x + 3 + ox, c.y + oy); }
    g.stroke();
  };
  stroke(5, 0.1, 0, 1.5);
  if (fancy() && sun.alpha > 0.05) stroke(3, 0.07 + sun.alpha * 0.25, sun.kx * tall * 0.7, 1 + sun.ky * tall * 0.4);
  g.lineCap = 'butt';
}

/** The line of fence from the middle of tile (fx, fy) to the middle of its neighbour on the right and the one below. */
function fenceLines(g: CanvasRenderingContext2D, kind: string, c: { x: number; y: number }, hasR: boolean, hasD: boolean, lone: boolean, rr: Span = FULL, rd: Span = FULL): void {
  if (!hasR && !hasD && !lone) return;
  const edges = hasR || hasD ? { n: hasR, w: hasD, rn: rr, rw: rd } : { n: true };
  // a fence piece never changes: drawn once into a picture for each kind and shape (a piece that meets a gate stops at the gate's post)
  const cut = `${rr[0]}${rr[1]}${rd[0]}${rd[1]}`;
  const sp = sprite(`fence:${kind}:${hasR ? 1 : 0}${hasD ? 1 : 0}${lone ? 1 : 0}:${cut}`, 90, 80, 45, 52, (gg) => drawFenceBack(gg, kind, 0, 0, 1, edges));
  if (sp) stamp(g, sp, c.x, c.y);
  else drawFenceBack(g, kind, c.x, c.y, 1, edges);
}

let profT = 0;
/** Only when a test has set window.__prof = {}: the time each part of the picture takes (for zoo-play.cjs). */
const prof = (k: string): void => {
  const w = window as unknown as { __prof?: Record<string, number> };
  if (!w.__prof) return;
  const n = performance.now();
  w.__prof[k] = (w.__prof[k] ?? 0) + (n - profT);
  profT = n;
};
export function renderZoo(g: CanvasRenderingContext2D, s: Scene, dpr: number): void {
  if ((window as unknown as { __prof?: unknown }).__prof) profT = performance.now();
  const { zoo, L, cam, size } = s;
  // (the turn view: where the gate is, in the picture)
  const turnK = s.turn ?? 0;
  const gateAt = rotPoint(turnK, ENTRANCE.x + 0.5, ENTRANCE.y + 1);
  const gateDepth = gateAt.x + gateAt.y;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = '#6cb83e';
  g.fillRect(0, 0, size.w, size.h);
  // (a flipped view is the same picture mirrored about the middle of the screen: see flip.ts)
  const mir = flipped();
  g.setTransform(mir ? -dpr * cam.zoom : dpr * cam.zoom, 0, 0, dpr * cam.zoom, dpr * (mir ? size.w / 2 + cam.x * cam.zoom : size.w / 2 - cam.x * cam.zoom), dpr * (size.h / 2 - cam.y * cam.zoom));
  const v = visible(cam, size, 3);
  const owned = new Set(zoo.land);
  const isOwned = (x: number, y: number) => owned.has(`${Math.floor(x / 12)},${Math.floor(y / 12)}`);
  const far = s.far;
  const gateDt = Math.max(0, Math.min(0.1, s.t - gateClock));
  gateClock = s.t;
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

  // ground: baked chunks (blended, with shores and kerbs), the live water on top, and the low wall along the edge of the land
  const drawn: Draw[] = [];
  const lb = landBounds(zoo.land);
  drawGround(g, {
    kindAt: (x, y) => {
      if (!isOwned(x, y)) return outsideKind(x, y);
      const k = key(x, y);
      if (tks.floor.has(k)) return 'grass'; // the floor of a tank is drawn with the tank (tank.ts)
      const path = zoo.paths[k];
      // the way through a pen's gate is a worn path (so the opening reads as a way in and not as a gap in the wall)
      if (!path && zoo.fences[k]?.gate && zoo.fences[k].k !== 'moat') return 'path-dirt';
      return path ? pathArtOf(zoo, path, PATH_ART[path]) : GROUND_ART[zoo.ground[k] ?? 'grass'];
    },
    penAt: (x, y) => x >= L.minX && y >= L.minY && x < L.minX + L.w && y < L.minY + L.h && L.grounds[(y - L.minY) * L.w + (x - L.minX)] === 1,
  }, { px: { x0: cam.x - size.w / (2 * cam.zoom) - 8, y0: cam.y - size.h / (2 * cam.zoom) - 8, x1: cam.x + size.w / (2 * cam.zoom) + 8, y1: cam.y + size.h / (2 * cam.zoom) + 8 }, land: lb, t: s.t, far, zoom: cam.zoom, water: (x, y, art) => waterLive(g, x, y, art, s.t) });
  drawForecourt(g, s.real ?? zoo, turnK, far);
  prof('ground');
  windNow = windOf(s.weather);
  const wctx = { zoo, L, v, isOwned, skip: tks.floor, t: s.t, weather: s.weather ?? 'sun', season: seasonOf(zoo.day), far };
  weatherDrawn.ground = groundWeather(g, wctx);
  if ((s.weather ?? 'sun') === 'sun' && !far) {
    // (the sunny glow lies on the ground only, so it is drawn here with the plain transform, before anything stands on it)
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    sunGlow(g, size.w, size.h, s.t, 1 - darkness(zoo.minute));
    g.restore();
  }
  prof('weather');
  if (s.b5?.zones.length && !far) drawZoneTints(g, s.b5.zones);
  const sun = mir ? sunMirrored(sunAt(zoo.minute)) : sunAt(zoo.minute);
  shadowFrame(sun, zoo.minute);
  for (let y = Math.max(v.y0, L.minY - 1); y <= Math.min(v.y1, L.minY + L.h); y++) {
    for (let x = Math.max(v.x0, L.minX - 1); x <= Math.min(v.x1, L.minX + L.w); x++) {
      if (!isOwned(x, y)) continue;
      if (zoo.paths[key(x, y)] && !tks.floor.has(key(x, y))) tintPath(g, zoo, x, y); // the theme's tint over the baked path
      // the low wall along the edge of the land
      if (!isOwned(x + 1, y) || !isOwned(x, y + 1) || !isOwned(x - 1, y) || !isOwned(x, y - 1)) {
        const edges: Array<[number, number, number, number, boolean]> = [];
        if (!isOwned(x, y - 1)) edges.push([x, y, x + 1, y, true]);
        if (!isOwned(x - 1, y)) edges.push([x, y, x, y + 1, true]);
        if (!isOwned(x + 1, y)) edges.push([x + 1, y, x + 1, y + 1, false]);
        if (!isOwned(x, y + 1)) edges.push([x, y + 1, x + 1, y + 1, false]);
        for (const [ax, ay, bx, by, back] of edges) {
          // the way in: no wall across the gate (the totems of the gate stand at the ends of the wall, which runs on from there)
          // (worked out for the edge as it is in the zoo, before the turn)
          const ra = unrotPoint(turnK, ax, ay);
          const rb = unrotPoint(turnK, bx, by);
          const onGateRow = ra.y === ENTRANCE.y + 1 && rb.y === ra.y;
          const rx = Math.min(ra.x, rb.x);
          if (onGateRow && rx >= ENTRANCE.x - 1 && rx <= ENTRANCE.x + 1) continue;
          const a = toIso(ax, ay);
          const b = toIso(bx, by);
          // (the two pieces beside the gate are drawn before it, so that the totem stands in front of the wall's end)
          const atGate = onGateRow && (rx === ENTRANCE.x - 2 || rx === ENTRANCE.x + 2);
          drawn.push({ d: atGate ? gateDepth : ax + ay + bx + by - (back ? 4 : 0) + 0.2, f: () => wallPiece(g, a, b, back, sun) });
        }
      }
    }
  }
  prof('walls');
  // habitat dressing, woods, hills and rocks (a picture only)
  {
    const px = { x0: cam.x - size.w / (2 * cam.zoom), y0: cam.y - size.h / (2 * cam.zoom), x1: cam.x + size.w / (2 * cam.zoom), y1: cam.y + size.h / (2 * cam.zoom) };
    const skip = new Set<number>(tks.byEx.keys());
    for (const d of sceneryPieces(g, { zoo, L, px, v, sun, far, land: lb, isOwned, skip, zoom: cam.zoom, road: (x, y) => { const q = unrotPoint(turnK, x, y); return onForecourt(s.real ?? zoo, q.x, q.y); } })) drawn.push(d);
  }
  prof('scenery');
  // litter
  if (!far) {
    let drawnLitter = 0;
    for (const [k, n] of Object.entries(zoo.litter)) {
      const [lx, ly] = k.split(',').map(Number);
      if (lx < v.x0 || lx > v.x1 || ly < v.y0 || ly > v.y1 || ++drawnLitter > 60) continue;
      const c = toIso(lx + 0.5, ly + 0.5);
      drawn.push({ d: lx + ly + 1, f: () => {
        // (a few bright pieces; the child can tap them to pick them up)
        for (let i = 0; i < n; i++) {
          g.fillStyle = i % 2 ? '#f4f4f4' : '#e8702a';
          g.fillRect(c.x - 9 + i * 8, c.y - 3 + (i % 2) * 4, 6, 5);
          g.strokeStyle = 'rgba(40,30,20,0.45)';
          g.lineWidth = 0.8;
          g.strokeRect(c.x - 9 + i * 8, c.y - 3 + (i % 2) * 4, 6, 5);
        }
      } });
    }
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
    // (a wall that was upgraded or painted has a look of its own: art/walls.ts)
    const look = wallLook(zoo, k, f);
    const art = look ? wallKind(look.l, look.c) : f.k === 'mesh' ? 'aviary' : f.k;
    const tallHere = look ? WALL_HEIGHT[look.l] : info.tall;
    // where the fence stops for a gate: the gate is a whole tile with its own posts, so the fence ends at its edge and starts again beyond it
    const spans = fenceSpans(zoo.fences, fx, fy);
    const spanR: Span = spans.r ?? FULL;
    const spanD: Span = spans.d ?? FULL;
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
        if (hasR && spanR[1] > spanR[0]) { const b = toIso(fx + 1.5, fy + 0.5); g.moveTo(c.x + (b.x - c.x) * spanR[0], c.y - 6 + (b.y - c.y) * spanR[0]); g.lineTo(c.x + (b.x - c.x) * spanR[1], c.y - 6 + (b.y - c.y) * spanR[1]); }
        if (hasD && spanD[1] > spanD[0]) { const b = toIso(fx + 0.5, fy + 1.5); g.moveTo(c.x + (b.x - c.x) * spanD[0], c.y - 6 + (b.y - c.y) * spanD[0]); g.lineTo(c.x + (b.x - c.x) * spanD[1], c.y - 6 + (b.y - c.y) * spanD[1]); }
        g.stroke();
        return;
      }
      if (f.gate) {
        // a gate: two posts and a leaf that swings open for the staff, and the fence goes on at both sides
        const alongX = hasL || hasR;
        const nb = alongX ? [[fx, fy - 1], [fx, fy + 1]] : [[fx - 1, fy], [fx + 1, fy]];
        const onGrounds = (q: number[]) => { const j = (q[1] - L.minY) * L.w + (q[0] - L.minX); return q[0] >= L.minX && q[1] >= L.minY && q[0] < L.minX + L.w && q[1] < L.minY + L.h && L.grounds[j] === 1; };
        const side: 1 | -1 = onGrounds(nb[1]) ? 1 : onGrounds(nb[0]) ? -1 : 1;
        const inner = onGrounds(nb[0]) ? nb[1] : nb[0];
        const ex = inner[0] >= L.minX && inner[1] >= L.minY && inner[0] < L.minX + L.w && inner[1] < L.minY + L.h ? L.ex[(inner[1] - L.minY) * L.w + (inner[0] - L.minX)] : -1;
        // someone from the staff close by opens it
        let want = 0;
        for (const m of zoo.staff) if (!m.off && Math.abs(m.x - (fx + 0.5)) < 1.7 && Math.abs(m.y - (fy + 0.5)) < 1.7) { want = 1; break; }
        const gk = key(fx, fy);
        const cur = gateAmt.get(gk) ?? 0;
        const amt = cur + (want - cur) * Math.min(1, gateDt * 5);
        gateAmt.set(gk, Math.abs(amt - want) < 0.02 ? want : amt);
        fenceShade(g, c, hasR, hasD, tallHere, sun, spanR, spanD, false);
        if (hasR || hasD) fenceLines(g, art, c, hasR, hasD, false, spanR, spanD);
        drawGate(g, f.k === 'mesh' ? 'mesh' : f.k, tallHere, fx, fy, alongX, side, gateAmt.get(gk) ?? 0, cam.zoom >= 0.8 && ex >= 0 ? (s.exOf ? s.exOf(ex) : ex) + 1 : 0, look);
        return;
      }
      fenceShade(g, c, hasR, hasD, tallHere, sun, spanR, spanD);
      fenceLines(g, art, c, hasR, hasD, !hasL && !hasU, spanR, spanD);
    } });
  }
  // things (each with its soft occlusion and its cast shadow; trees sway, food stalls steam)
  for (const it of zoo.items) {
    const def = ITEM.get(it.kind);
    if (!def) continue;
    const fp = sizeOf(def, it);
    if (it.x > v.x1 || it.y > v.y1 || it.x + fp.w < v.x0 - 2 || it.y + fp.h < v.y0 - 4) continue;
    if (tks.items.has(it.id)) continue; // coral and the like inside a tank are drawn in the water
    drawn.push({ d: it.x + fp.w + it.y + fp.h - 1.1, f: () => {
      if (!far) thingShadow(g, def, it.x, it.y, sun, Boolean(it.f), facingOf(it), levelOf(it));
      drawThing(g, def, it.x, it.y, s.t, it.id, zoo, Boolean(it.f), facingOf(it), levelOf(it));
      if (!far) thingLife(def, it, s.t);
      if (s.selected?.type === 'item' && s.selected.id === it.id) outline(g, it.x, it.y, fp.w, fp.h, '#ffeb3b');
    } });
  }
  // the gate of the zoo
  {
    const gate = ITEM.get('entrance-gate');
    drawn.push({ d: gateDepth + 0.4, f: () => drawEntrance(g, s.t, gate, zoo, turnK) });
  }
  // animals and guests: spread a little where they crowd each other, then drawn with their shadow
  let blobs = 0;
  const res = !fancy() || cam.zoom < 0.6 ? 1 : cam.zoom * dpr > 1.25 ? 2 : 1.5;
  const crowd: Spread[] = [];
  for (const a of zoo.animals) if (a.x >= v.x0 && a.x <= v.x1 && a.y >= v.y0 && a.y <= v.y1 && !(tks.list.length && inTank(zoo, L, a))) crowd.push({ id: a.id, x: a.x, y: a.y, r: 0.16 + (speciesOf(a.sp)?.size ?? 2) * 0.1 * STAGE_SCALE[stageOf(a)], ox: 0, oy: 0 });
  for (const p of zoo.visitors) if (p.x >= v.x0 && p.x <= v.x1 && p.y >= v.y0 && p.y <= v.y1) crowd.push({ id: -p.id, x: p.x, y: p.y, r: 0.2, ox: 0, oy: 0 });
  spread(crowd);
  const off = new Map<number, Spread>();
  for (const c of crowd) off.set(c.id, c);
  for (const a of zoo.animals) {
    if (a.x < v.x0 || a.x > v.x1 || a.y < v.y0 || a.y > v.y1) continue;
    const sp = speciesOf(a.sp);
    if (!sp) continue;
    if (tks.list.length && inTank(zoo, L, a)) continue; // swimming in a tank (tank.ts)
    const o = off.get(a.id);
    const wx = a.x + (o?.ox ?? 0);
    const wy = a.y + (o?.oy ?? 0);
    const c = toIso(wx, wy);
    const moving = a.wait <= 0;
    drawn.push({ d: wx + wy, f: () => {
      const stage = stageOf(a);
      const sc = STAGE_SCALE[stage];
      const isSel = s.selected?.type === 'animal' && s.selected.id === a.id;
      const habit = habitOf(zoo, a, s.t, sp);
      let pose: 'idle' | 'walk' | 'eat' | 'sleep' = 'idle';
      if (moving) pose = 'walk';
      else if (isAsleep(sp.id, zoo.minute) && !isSel) pose = 'sleep';
      else if (!isSel && habit.nap) pose = 'sleep';
      else if (habit.drink || (Math.floor(s.t / 5) + a.id) % 4 === 0) pose = 'eat';
      // a look round now and then while standing
      const turn = pose === 'idle' && Math.floor(s.t / 7 + a.id * 0.37) % 5 === 0 && (s.t / 7 + a.id * 0.37) % 1 > 0.35;
      const hop = habit.play && pose !== 'walk' ? Math.abs(Math.sin(s.t * 5 + a.id)) * 3 * sc : 0;
      if (!far && blobs++ < 90) blobShadow(g, c.x, c.y, (6 + sp.size * 6) * sc * 1.2, (10 + sp.size * 9) * sc * 1.2, sun);
      CHUB = STAGE_CHUB[stage];
      drawAnimalCached(g, sp, pose, s.t + a.id * 0.37, c.x, c.y - hop, sc, a.dir < 0 !== turn, cam.zoom > 2, res, a.id);
      CHUB = 1;
      if (s.selected?.type === 'animal' && s.selected.id === a.id) ring(g, c.x, c.y, 16 + sp.size * 3, '#ffeb3b');
      if (a.name && !far && (cam.zoom >= 1.2 || (s.selected?.type === 'animal' && s.selected.id === a.id))) label(g, c.x, c.y + 14, a.name, '#6a4b1e');
      else if (a.baby && !a.name && !far && cam.zoom >= 0.9) label(g, c.x, c.y + 14, ui('b3NameMe'), '#c2185b');
      // an animal shows only two bars (health and happiness), no mood pictures: always when zoomed in, else when it needs care
      if (!far && (cam.zoom >= 1.1 || a.health < 60 || a.happy < 40 || a.ill || (s.selected?.type === 'animal' && s.selected.id === a.id))) animalBars(g, a, c.x, c.y - 22 - sp.size * 11);
      if (!far && fancy()) animalFx(a, sp.size, c, pose, habit, s.t, zoo);
    } });
  }
  // guests (a crowd of more than 90 on the screen: the rest are little dots, so that a full zoo stays quick)
  let shown = 0;
  for (const p of zoo.visitors) {
    if (p.come || p.x < v.x0 || p.x > v.x1 || p.y < v.y0 || p.y > v.y1) continue; // (still outside the gate: drawn with the vehicles)
    const o = off.get(-p.id);
    const wx = p.x + (o?.ox ?? 0);
    const wy = p.y + (o?.oy ?? 0);
    const c = toIso(wx, wy);
    if (++shown > 90 && s.selected?.type !== 'visitor') {
      drawn.push({ d: wx + wy + 0.01, f: () => { g.fillStyle = p.look.shirt; g.fillRect(c.x - 2.5, c.y - 12, 5, 10); g.fillStyle = p.look.skin; g.fillRect(c.x - 2.5, c.y - 17, 5, 5); } });
      continue;
    }
    drawn.push({ d: wx + wy + 0.01, f: () => {
      const act = actOf(zoo, p);
      const pose = POSE_OF[act] ?? 'stand';
      const look = artLook(p.id, p.look);
      if (!far && blobs++ < 90) blobShadow(g, c.x, c.y, 7.5, personHeight(look) * PEOPLE_SCALE, sun);
      drawPersonCached(g, `v${p.id}`, pose, s.t + p.id * 0.31, p.face, p.carry, c.x, c.y, p.dir < 0, res, look.child ? 2 : look.elder ? 1 : 0, personHeight(look), (gg, tt) => drawVisitor(gg, look, { pose, t: tt, face: p.face, carry: p.carry }, 0, 0, 1, false));
      if (!far && fancy() && s.weather === 'rain' && !p.using && p.id % 4 !== 0 && !(p.plan.type === 'item' && p.busy > 0)) umbrella(g, c.x, c.y, personHeight(look) * PEOPLE_SCALE, p.id);
      if (s.selected?.type === 'visitor' && s.selected.id === p.id) ring(g, c.x, c.y, 12, '#ffeb3b');
      if (!far && fancy() && pose === 'walk') walkDust(zoo, wx, wy, c, p.id, s.t, 'v');
    } });
  }
  // the holiday decorations, Easter eggs, the school bus and the patient of the conservation centre
  for (const d of extraDrawables(g, s, v, {
    animal: (sp, x, y, t, asleep) => drawAnimalCached(g, sp, asleep ? 'sleep' : 'idle', t, x, y, 1, false, false, 1.5, 0),
    person: (id, l, x, y, t, left) => {
      const look = artLook(id, l);
      if (!far && blobs++ < 90) blobShadow(g, x, y, 7.5, personHeight(look) * PEOPLE_SCALE, sun);
      drawPersonCached(g, `v${id}`, 'walk', t + id * 0.31, 'happy', undefined, x, y, left, res, look.child ? 2 : look.elder ? 1 : 0, personHeight(look), (gg, tt) => drawVisitor(gg, look, { pose: 'walk', t: tt, face: 'happy' }, 0, 0, 1, false));
    },
  })) drawn.push(d);
  for (const m of zoo.staff) {
    if (m.off || m.x < v.x0 || m.x > v.x1 || m.y < v.y0 || m.y > v.y1) continue;
    const c = toIso(m.x, m.y);
    drawn.push({ d: m.x + m.y + 0.02, f: () => {
      const pose = m.route.length ? 'walk' : m.busy > 0 && m.job && m.job.type !== 'wander' && m.job.type !== 'mind' ? 'work' : 'stand';
      const role = isCrew(m.kind) ? staffRole('attendant', m.face) : staffRole(m.kind as Exclude<StaffKind, CrewRole>, m.face);
      const logo = logoHex(zoo);
      if (!far && blobs++ < 90) blobShadow(g, c.x, c.y, 7.5, 46 * PEOPLE_SCALE, sun);
      if (isCrew(m.kind)) drawCrew(g, m.kind as CrewRole, { pose: pose as PersonPose, t: s.t + m.id * 0.29, bubble: (zoo.strike ? 'tired' : undefined) as BubbleIcon | undefined }, c.x, c.y, PEOPLE_SCALE, m.dir < 0, m.face);
      else if (zoo.strike) drawStaff(g, role, { pose, t: s.t + m.id * 0.29, bubble: 'tired' }, c.x, c.y, PEOPLE_SCALE, m.dir < 0, logo);
      else drawPersonCached(g, `s${m.id}:${logo ?? ''}`, pose, s.t + m.id * 0.29, undefined, null, c.x, c.y, m.dir < 0, res, 3, role === 'entertainer' ? 62 : 46, (gg, tt) => drawStaff(gg, role, { pose, t: tt }, 0, 0, 1, false, logo));
      if (s.selected?.type === 'staff' && s.selected.id === m.id) ring(g, c.x, c.y, 12, '#ffeb3b');
      if (!far && fancy() && pose === 'walk') walkDust(zoo, m.x, m.y, c, -m.id, s.t, 's');
    } });
  }
  prof('build');
  pushTanks(drawn, g, tankEnv, { zoo, L, t: s.t, far, zoom: cam.zoom, selected: s.selected, v });
  drawn.sort((a, b) => a.d - b.d);
  for (const d of drawn) d.f();
  prof('objects');
  weatherDrawn.flakes = penSnow(g, wctx);
  if (!far) drawParticles(g, s.t);
  prof('particles');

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
  if (s.lift) {
    // a pen that was picked up: the place it came from is a shaded patch, where it hangs now is tinted green or red and breathes a little
    for (const [x, y] of s.lift.from) { diamond(g, x, y); g.fillStyle = 'rgba(60,60,40,0.16)'; g.fill(); }
    const pulse = 0.3 + 0.08 * Math.sin(s.t * 4);
    const set = new Set(s.lift.tiles.map(([x, y]) => `${x},${y}`));
    for (const [x, y] of s.lift.tiles) {
      diamond(g, x, y);
      g.fillStyle = s.lift.ok ? `rgba(76,175,80,${pulse})` : `rgba(229,57,53,${pulse})`;
      g.fill();
    }
    // the edge of the whole pen
    g.strokeStyle = s.lift.ok ? '#43a047' : '#e53935';
    g.lineWidth = 3;
    g.beginPath();
    for (const [x, y] of s.lift.tiles) {
      const a = toIso(x, y); const b = toIso(x + 1, y); const c = toIso(x + 1, y + 1); const d = toIso(x, y + 1);
      if (!set.has(`${x},${y - 1}`)) { g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); }
      if (!set.has(`${x + 1},${y}`)) { g.moveTo(b.x, b.y); g.lineTo(c.x, c.y); }
      if (!set.has(`${x},${y + 1}`)) { g.moveTo(c.x, c.y); g.lineTo(d.x, d.y); }
      if (!set.has(`${x - 1},${y}`)) { g.moveTo(d.x, d.y); g.lineTo(a.x, a.y); }
    }
    g.stroke();
  }
  if (s.ghost) {
    const def = s.ghost.kind ? ITEM.get(s.ghost.kind) : undefined;
    if (def && !far) {
      g.globalAlpha = 0.7;
      drawThing(g, def, s.ghost.x, s.ghost.y, s.t, 0, zoo, Boolean(s.ghost.turned), s.ghost.r ?? (s.ghost.turned ? 3 : 0));
      g.globalAlpha = 1;
    }
    const gsp = s.ghost.sp ? speciesOf(s.ghost.sp) : undefined;
    if (gsp && !far) {
      const c = toIso(s.ghost.x + 0.5, s.ghost.y + 0.5);
      g.globalAlpha = 0.65;
      drawAnimalCached(g, gsp, 'idle', s.t, c.x, c.y, 1, false, false, 1, -1);
      g.globalAlpha = 1;
    }
    outline(g, s.ghost.x, s.ghost.y, s.ghost.w, s.ghost.h, s.ghost.ok ? '#43a047' : '#e53935', true);
  }
  if (s.b5?.zones.length && !far) drawZoneNames(g, s.b5.zones);
  // land prices
  if (s.forSale) {
    g.textAlign = 'center';
    for (const b of s.forSale) {
      const c = toIso(b.bx * 12 + 6, b.by * 12 + 6);
      g.save();
      upright(g, c.x);
      g.font = 'bold 30px sans-serif';
      g.fillStyle = '#1b5e20';
      g.fillText(`$${b.price}`, c.x, c.y);
      g.lineWidth = 4;
      g.strokeStyle = 'rgba(255,255,255,0.9)';
      g.strokeText(`$${b.price}`, c.x, c.y);
      g.fillText(`$${b.price}`, c.x, c.y);
      g.restore();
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
    g.save();
    upright(g, c.x);
    g.globalAlpha = Math.max(0, 1 - age);
    g.font = 'bold 16px sans-serif';
    g.textAlign = 'center';
    g.lineWidth = 3;
    g.strokeStyle = 'rgba(0,0,0,0.5)';
    g.strokeText(f.text, c.x, c.y - 30 - age * 30);
    g.fillStyle = f.colour;
    g.fillText(f.text, c.x, c.y - 30 - age * 30);
    g.restore();
  }

  prof('thoughts');
  // light: the colour of the hour (multiplied over everything), the season, the weather, lamps, a soft dark rim
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const season = seasonOf(zoo.day);
  const lc = lightAt(zoo.minute);
  if (lc[0] < 252 || lc[1] < 252 || lc[2] < 252) {
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = `rgb(${Math.round(lc[0])},${Math.round(lc[1])},${Math.round(lc[2])})`;
    g.fillRect(0, 0, size.w, size.h);
    g.globalCompositeOperation = 'source-over';
  }
  const tint = ['rgba(150,255,150,0.03)', 'rgba(255,225,110,0.05)', 'rgba(210,120,40,0.07)', 'rgba(170,205,255,0.1)'][season];
  g.fillStyle = tint;
  g.fillRect(0, 0, size.w, size.h);
  const na = darkness(zoo.minute);
  weatherDrawn.specks = screenWeather(g, s.weather, size.w, size.h, s.t);
  if (fancy() && !far) {
    // the colour of a sunny day: warm light from the upper left (soft light, so that the colours deepen rather than wash out),
    // and a haze that thickens towards the top of the picture, where the land is farthest
    const day = 1 - na;
    if (day > 0.1) {
      g.globalCompositeOperation = 'soft-light';
      const sg = g.createRadialGradient(size.w * 0.12, -size.h * 0.1, 0, size.w * 0.12, -size.h * 0.1, Math.max(size.w, size.h) * 1.25);
      sg.addColorStop(0, `rgba(255,214,130,${0.5 * day})`);
      sg.addColorStop(0.6, `rgba(255,236,190,${0.18 * day})`);
      sg.addColorStop(1, `rgba(90,110,170,${0.2 * day})`);
      g.fillStyle = sg;
      g.fillRect(0, 0, size.w, size.h);
      g.globalCompositeOperation = 'source-over';
    }
    const hz = g.createLinearGradient(0, 0, 0, size.h * 0.5);
    hz.addColorStop(0, `rgba(196,222,240,${0.3 * day + 0.06})`);
    hz.addColorStop(1, 'rgba(196,222,240,0)');
    g.fillStyle = hz;
    g.fillRect(0, 0, size.w, size.h * 0.5);
  }
  if (s.b5 && s.b5.skin !== 'classic') drawSkin(g, s.b5.skin, size.w, size.h, s.t, !fancy());
  if (fancy()) drawVignette(g, size.w, size.h, 0.2 + na * 0.3);
  if (na > 0.05) {
    g.globalCompositeOperation = 'lighter';
    const lampSpots: Array<[number, number]> = [];
    for (const it of zoo.items) {
      const def = ITEM.get(it.kind);
      if (!def) continue;
      const lamp = def.tag === 'lamp';
      if (!lamp && !(fancy() && def.building && na > 0.2)) continue;
      const fp = sizeOf(def, it);
      const c = toIso(it.x + fp.w / 2, it.y + fp.h / 2);
      const sx = mir ? size.w - ((c.x - cam.x) * cam.zoom + size.w / 2) : (c.x - cam.x) * cam.zoom + size.w / 2;
      const sy = (c.y - cam.y) * cam.zoom + size.h / 2;
      if (sx < -140 || sy < -140 || sx > size.w + 140 || sy > size.h + 140) continue;
      if (lamp) {
        // a warm pool of light on the ground and the glow of the lamp itself
        if (fancy()) {
          const pr = 96 * cam.zoom;
          g.save();
          g.translate(sx, sy);
          g.scale(1, 0.55);
          const pool = g.createRadialGradient(0, 0, 2, 0, 0, pr);
          pool.addColorStop(0, `rgba(255,190,90,${na * 0.5})`);
          pool.addColorStop(0.6, `rgba(255,170,70,${na * 0.18})`);
          pool.addColorStop(1, 'rgba(255,170,70,0)');
          g.fillStyle = pool;
          g.fillRect(-pr, -pr, pr * 2, pr * 2);
          g.restore();
        }
        const r = 46 * cam.zoom * (1 + 0.3 * (s.b5?.safari ?? 0));
        const hy = sy - 30 * cam.zoom;
        if (lampSpots.length < 6) lampSpots.push([sx, sy]);
        const grad = g.createRadialGradient(sx, hy, 1, sx, hy, r);
        grad.addColorStop(0, `rgba(255,226,140,${na * 0.95})`);
        grad.addColorStop(0.35, `rgba(255,200,100,${na * 0.35})`);
        grad.addColorStop(1, 'rgba(255,200,100,0)');
        g.fillStyle = grad;
        g.fillRect(sx - r, hy - r, r * 2, r * 2);
      } else {
        // lit windows: a faint warm glow over a building
        const r = 34 * cam.zoom * Math.max(1, Math.sqrt(def.w * def.h) * 0.7);
        const hy = sy - 14 * cam.zoom;
        const grad = g.createRadialGradient(sx, hy, 1, sx, hy, r);
        grad.addColorStop(0, `rgba(255,200,110,${na * 0.26})`);
        grad.addColorStop(1, 'rgba(255,200,110,0)');
        g.fillStyle = grad;
        g.fillRect(sx - r, hy - r, r * 2, r * 2);
      }
    }
    if ((s.b5?.safari ?? 0) >= 2 && fancy() && !far && na > 0.2) drawFireflies(g, lampSpots, s.t, na);
    for (const tk of tks.list) glowAtNight(g, tk, cam, size, na); // a tank is lit from inside
    g.globalCompositeOperation = 'source-over';
  }
  drawSky(g, s, na);
  if (s.b5?.heli != null) drawHeli(g, size.w, size.h, s.b5.heli);
  prof('light');
}

/** The bounds (in tiles) of the land that belongs to the zoo (found again only when the number of blocks changes). */
let boundsKey = '';
let bounds = { x0: 0, y0: 0, x1: 12, y1: 12 };
function landBounds(land: string[]): { x0: number; y0: number; x1: number; y1: number } {
  const k = `${land.length}:${land[land.length - 1]}`;
  if (k === boundsKey) return bounds;
  boundsKey = k;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const b of land) {
    const [bx, by] = b.split(',').map(Number);
    x0 = Math.min(x0, bx * 12); y0 = Math.min(y0, by * 12); x1 = Math.max(x1, bx * 12 + 12); y1 = Math.max(y1, by * 12 + 12);
  }
  bounds = x0 > x1 ? { x0: 0, y0: 0, x1: 12, y1: 12 } : { x0, y0, x1, y1 };
  return bounds;
}

/** A piece of the low stone wall round the zoo: a lit or a shaded face, a pale cap, mortar and a soft shade on the grass. */
function wallPiece(g: CanvasRenderingContext2D, a: { x: number; y: number }, b: { x: number; y: number }, back: boolean, sun: Sun): void {
  const h = 10;
  const lit = (b.y - a.y) * (b.x - a.x) > 0;
  if (!back) {
    g.strokeStyle = `rgba(30,36,20,${0.1 + sun.alpha * 0.3})`;
    g.lineWidth = 6;
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(a.x, a.y + 2.5); g.lineTo(b.x, b.y + 2.5); g.stroke();
    g.lineCap = 'butt';
  }
  g.beginPath();
  g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineTo(b.x, b.y - h); g.lineTo(a.x, a.y - h);
  g.closePath();
  const grad = g.createLinearGradient(0, Math.min(a.y, b.y) - h, 0, Math.max(a.y, b.y));
  grad.addColorStop(0, lit ? '#e3d3ae' : '#c9b78f');
  grad.addColorStop(1, lit ? '#c4ae84' : '#a89570');
  g.fillStyle = grad;
  g.fill();
  g.strokeStyle = '#8a7650';
  g.lineWidth = 0.8;
  g.stroke();
  // pale cap
  g.strokeStyle = lit ? '#f4e8c8' : '#dccfaa';
  g.lineWidth = 2.2;
  g.beginPath(); g.moveTo(a.x, a.y - h); g.lineTo(b.x, b.y - h); g.stroke();
  // mortar
  g.strokeStyle = 'rgba(100,80,50,0.35)';
  g.lineWidth = 0.7;
  g.beginPath();
  g.moveTo(a.x, a.y - h / 2); g.lineTo(b.x, b.y - h / 2);
  const n = 4;
  for (let i = 1; i < n; i++) { const f = i / n; const x = a.x + (b.x - a.x) * f; const y = a.y + (b.y - a.y) * f; const y0 = y - (i % 2 ? h / 2 : 0); g.moveTo(x, y0); g.lineTo(x, y0 - h / 2); }
  g.stroke();
}

/** How far each pen gate is open, 0 (shut) to 1 (wide), eased from frame to frame. */
const gateAmt = new Map<string, number>();
let gateClock = 0;
// (the ground is baked for the picture's own tiles, and a gate's leaf is kept by tile: both start again after a turn)
onTurn(() => { resetGround(); gateAmt.clear(); });

/**
 * A gate in a pen fence: two posts in the style of the fence (stone pillars, wooden posts, steel posts), a leaf hinged on one post
 * that is shut unless someone from the staff (a keeper, a vet) is at it, then swings open towards the zoo grounds, a latch and lock on
 * the free side and the number of the pen on a little plate. `along` is true when the fence runs along x (the opening is crossed along y).
 */
function drawGate(g: CanvasRenderingContext2D, kind: string, tall: number, fx: number, fy: number, along: boolean, swing: 1 | -1, open: number, num: number, look: { l: number; c: number } | null = null): void {
  const A: [number, number] = along ? [fx, fy + 0.5] : [fx + 0.5, fy];
  const dir: [number, number] = along ? [1, 0] : [0, 1];
  const perp: [number, number] = along ? [0, swing] : [swing, 0];
  const post = Math.max(22, Math.min(34, tall + 8));
  const hi = post - 5;
  const pt = (u: number, v: number, z: number): { x: number; y: number } => {
    const q = toIso(A[0] + dir[0] * u + perp[0] * v, A[1] + dir[1] * u + perp[1] * v);
    return { x: q.x, y: q.y - z };
  };
  const th = open * 1.25;
  const len = 0.84;
  const e0 = pt(Math.cos(th) * len, Math.sin(th) * len, 0);
  const e1 = pt(Math.cos(th) * len, Math.sin(th) * len, hi);
  const h0 = pt(0, 0, 0);
  const h1 = pt(0, 0, hi);
  const b0 = pt(1, 0, 0);
  g.save();
  g.lineCap = 'round';
  g.lineJoin = 'round';
  // the shade on the ground under the leaf and the posts
  g.strokeStyle = 'rgba(30,36,20,0.2)';
  g.lineWidth = 4;
  g.beginPath(); g.moveTo(h0.x, h0.y + 1); g.lineTo(e0.x, e0.y + 1); g.stroke();
  // (a wall that was upgraded or painted: the posts and the leaf follow its level and colour, see art/walls.ts)
  const style = look ? (look.l <= 2 ? 'wood' : look.l === 3 ? 'stone' : look.l === 4 ? 'iron' : 'glass') : kind;
  const main = look ? wallMain(look.l, look.c) : '#b4702c';
  const pillar = (p: { x: number; y: number }): void => {
    if (look) { wallPostAt(g, { level: look.l, colour: look.c }, p.x, p.y); return; }
    if (kind === 'stone') {
      g.fillStyle = '#a9a396'; g.fillRect(p.x - 4, p.y - post, 8, post);
      g.fillStyle = '#cfc9bb'; g.fillRect(p.x - 4, p.y - post, 3, post);
      g.fillStyle = '#6f6a5f'; g.fillRect(p.x + 2, p.y - post, 2, post);
      g.fillStyle = '#ddd7c8'; g.fillRect(p.x - 5.5, p.y - post - 3, 11, 3.5);
      g.strokeStyle = '#7b756a'; g.lineWidth = 0.7; g.strokeRect(p.x - 4, p.y - post, 8, post);
    } else if (kind === 'wood') {
      g.strokeStyle = '#5a3014'; g.lineWidth = 7.4; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x, p.y - post); g.stroke();
      g.strokeStyle = '#b4702c'; g.lineWidth = 5.6; g.beginPath(); g.moveTo(p.x - 0.2, p.y); g.lineTo(p.x - 0.2, p.y - post); g.stroke();
      g.strokeStyle = '#e0a456'; g.lineWidth = 2; g.beginPath(); g.moveTo(p.x - 1.2, p.y - 1); g.lineTo(p.x - 1.2, p.y - post + 1); g.stroke();
      g.fillStyle = '#e0a456'; g.beginPath(); g.arc(p.x, p.y - post - 1, 4, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#5a3014'; g.lineWidth = 0.8; g.stroke();
    } else {
      g.strokeStyle = '#5c6772'; g.lineWidth = 4.6; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x, p.y - post); g.stroke();
      g.strokeStyle = '#a9b6c2'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(p.x - 1, p.y - 1); g.lineTo(p.x - 1, p.y - post + 1); g.stroke();
      g.fillStyle = '#3c454e'; g.beginPath(); g.arc(p.x, p.y - post - 1, 3, 0, Math.PI * 2); g.fill();
    }
  };
  // the far post first, then the leaf, then the near post, so that a leaf swung towards the viewer does not hide its own hinge
  const farFirst = b0.y <= h0.y;
  if (farFirst) pillar(b0); else pillar(h0);
  // the leaf: a panel between the hinge and the free end
  const quad = (): void => { g.beginPath(); g.moveTo(h0.x, h0.y - 2); g.lineTo(e0.x, e0.y - 2); g.lineTo(e1.x, e1.y); g.lineTo(h1.x, h1.y); g.closePath(); };
  const mid = (t: number, z0: number, z1: number): [{ x: number; y: number }, { x: number; y: number }] => [
    { x: h0.x + (e0.x - h0.x) * t, y: h0.y - z0 + (e0.y - h0.y) * t }, { x: h0.x + (e0.x - h0.x) * t, y: h0.y - z1 + (e0.y - h0.y) * t }];
  const rail = (z: number, col: string, w: number): void => {
    g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(h0.x, h0.y - z); g.lineTo(e0.x, e0.y - z); g.stroke();
  };
  if (style === 'wood') {
    quad(); g.fillStyle = look ? shade(main, 0.35) : '#4e2a12'; g.fill();
    for (let i = 0; i < 3; i++) {
      const t0 = i / 3 + 0.02; const t1 = (i + 1) / 3 - 0.02;
      const [a0, a1] = mid(t0, 1.5, hi - 1.5); const [b0, b1] = mid(t1, 1.5, hi - 1.5);
      g.beginPath(); g.moveTo(a0.x, a0.y); g.lineTo(a1.x, a1.y); g.quadraticCurveTo((a1.x + b1.x) / 2, (a1.y + b1.y) / 2 - 3, b1.x, b1.y); g.lineTo(b0.x, b0.y); g.closePath();
      g.fillStyle = look ? shade(main, [1.04, 0.96, 1.1, 1, 1.02][i]) : ['#bd7a34', '#b3702e', '#c4823c', '#b87530', '#ba7832'][i]; g.fill();
      g.strokeStyle = 'rgba(255,224,160,0.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(a0.x + 0.8, a0.y - 1); g.lineTo(a1.x + 0.8, a1.y + 2); g.stroke();
      g.strokeStyle = 'rgba(58,28,8,0.55)'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(a0.x, a0.y); g.lineTo(a1.x, a1.y); g.quadraticCurveTo((a1.x + b1.x) / 2, (a1.y + b1.y) / 2 - 3, b1.x, b1.y); g.lineTo(b0.x, b0.y); g.stroke();
    }
    // two cross bars on the back and the latch side
    rail(6, look ? (look.l === 2 ? '#2b2f35' : shade(main, 0.6)) : '#7a4521', 2.4); rail(hi - 5, look ? (look.l === 2 ? '#2b2f35' : shade(main, 0.6)) : '#7a4521', 2.4);
    rail(6.8, 'rgba(255,214,150,0.5)', 0.8); rail(hi - 4.2, 'rgba(255,214,150,0.5)', 0.8);
    quad(); g.strokeStyle = '#4e2a12'; g.lineWidth = 1; g.stroke();
  } else if (style === 'stone' || style === 'iron') {
    const bar = look ? shade(main, style === 'iron' ? 0.5 : 0.7) : '#2f353b';
    quad(); g.fillStyle = 'rgba(40,46,52,0.18)'; g.fill();
    g.strokeStyle = bar; g.lineWidth = style === 'iron' ? 1.8 : 1.2;
    for (let i = 0; i <= (style === 'iron' ? 8 : 6); i++) { const [p, q] = mid(i / (style === 'iron' ? 8 : 6), 1, hi); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); if (style === 'iron') { g.fillStyle = bar; g.beginPath(); g.moveTo(q.x - 2, q.y); g.lineTo(q.x, q.y - 5); g.lineTo(q.x + 2, q.y); g.closePath(); g.fill(); } }
    rail(4, bar, 2.4); rail(hi - 2, bar, 2.4);
  } else if (style === 'glass') {
    quad(); g.fillStyle = 'rgba(191,230,245,0.42)'; g.fill();
    quad(); g.strokeStyle = '#7e96a6'; g.lineWidth = 1.6; g.stroke();
    rail(hi / 2, 'rgba(255,255,255,0.7)', 1);
    if (look) { g.globalAlpha = 0.4; rail(hi - 7, wallGlow(look.c), 4); g.globalAlpha = 1; rail(hi - 7, wallGlow(look.c), 1.4); }
  } else {
    // wire and mesh: a steel frame with a net across it
    quad(); g.fillStyle = 'rgba(170,182,194,0.2)'; g.fill();
    g.strokeStyle = 'rgba(110,124,138,0.75)'; g.lineWidth = 0.7;
    for (let i = 1; i < 6; i++) { const [p, q] = mid(i / 6, 2, hi); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); }
    for (let k = 1; k < 4; k++) rail((hi * k) / 4, 'rgba(110,124,138,0.75)', 0.7);
    quad(); g.strokeStyle = '#6d7985'; g.lineWidth = 1.6; g.stroke();
  }
  // the latch (a bolt across to the post) and a small gold lock on the free end
  const lk = mid(1, hi * 0.5, hi * 0.5)[0];
  g.fillStyle = '#2d2a27'; g.fillRect(lk.x - 2.5, lk.y - 2, 5, 3.6);
  g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(lk.x, lk.y - 0.2, 1.3, 0, Math.PI * 2); g.fill();
  if (open < 0.3) { g.strokeStyle = '#2d2a27'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(lk.x, lk.y); g.lineTo(b0.x, lk.y); g.stroke(); }
  if (farFirst) pillar(h0); else pillar(b0);
  // the number of the pen on a little plate on the free post
  if (num > 0) {
    const px = b0.x; const py = b0.y - post - 9;
    g.fillStyle = '#f4ead0'; g.fillRect(px - 5.5, py - 4, 11, 8);
    g.strokeStyle = '#6a4a22'; g.lineWidth = 0.9; g.strokeRect(px - 5.5, py - 4, 11, 8);
    g.fillStyle = '#4a2f12'; g.font = 'bold 7px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.save(); upright(g, px); g.fillText(String(num), px, py + 0.5); g.restore();
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  }
  g.restore();
}

/** The gate of the zoo (a 3 by 1 building of the art part) across the entrance tile. */
function drawEntrance(g: CanvasRenderingContext2D, t: number, def: Item | undefined, zoo: Zoo, turn = 0): void {
  const w = def?.w ?? 3;
  // (in a turned view the gate is turned with the zoo: its footprint and its picture)
  const rc = rotRect(turn, ENTRANCE.x + 0.5 - w / 2, ENTRANCE.y, w, 1);
  const p = toIso(rc.x, rc.y);
  // the gate is big and never moves: drawn once into a picture for each theme and logo colour
  const gk = zoo.extra.b6b.gate;
  const sp = sprite(`gate:${zoo.theme}:${zoo.logo.colour}:${zoo.logo.emblem}:${gk.lv}:${gk.pal}:${gk.sign ? zoo.name : ''}:r${turn}`, 340, 300, 170, 215, (gg) => drawBuilding(gg, 'entrance-gate', 0, 0, 1, 0, gateStyleOf(zoo, drawAnimalPicture), turn));
  if (sp) stamp(g, sp, p.x, p.y);
  else drawBuilding(g, 'entrance-gate', p.x, p.y, 1, t, gateStyleOf(zoo, drawAnimalPicture), turn);
}

/** The gate of a zoo (with its theme and logo) as a picture of size by size (for the logo panel). */
export function drawGatePicture(g: CanvasRenderingContext2D, zoo: Pick<Zoo, 'logo' | 'theme'> & { name?: string; extra?: Pick<Zoo['extra'], 'b6b'> }, size: number): void {
  unflipped(() => fitted(g, `gate:${zoo.extra?.b6b.gate.lv ?? 4}`, size, 2.2, (gg, t) => drawBuilding(gg, 'entrance-gate', 0, 0, 1, t, gateStyleOf(zoo, drawAnimalPicture))));
}

/** The logo of a zoo as a round badge that fills a size by size square. */
export function drawLogoPicture(g: CanvasRenderingContext2D, zoo: Pick<Zoo, 'logo'>, size: number): void {
  unflipped(() => drawBadge(g, zoo, size / 2, size / 2, size / 2 - 1, drawAnimalPicture));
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
  g.save();
  upright(g, x);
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
  g.restore();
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

const rareThumbs = new Map<string, HTMLCanvasElement>();
/** An animal standing, fitted into a size by size square. */
export function drawAnimalPicture(g: CanvasRenderingContext2D, sp: Species, size: number, again?: () => void, flat = false, rare?: { op: import('./b7b-variants').Recolour; key: string }): void {
  // (7b: a rare colour is drawn flat, to a small picture of its own, recoloured once)
  if (rare) {
    const k = `${size}:${rare.key}`;
    let c = rareThumbs.get(k);
    if (!c) {
      c = document.createElement('canvas');
      c.width = Math.round(size * 2);
      c.height = Math.round(size * 2);
      const gg = c.getContext('2d', { willReadFrequently: true });
      if (gg) { gg.scale(2, 2); fitted(gg, `animal:${sp.id}`, size, 3.2, (g3, t) => drawAnimal(g3, animalLook(sp), { pose: 'idle', t }, 0, 0, 1, false)); gg.setTransform(1, 0, 0, 1, 0, 0); tintCtx(gg, rare.op); }
      if (rareThumbs.size > 200) rareThumbs.clear();
      rareThumbs.set(k, c);
    }
    g.drawImage(c, 0, 0, size, size);
    return;
  }
  // the animal in 3D (the same as on the map) once it is ready: the flat art until then, and `again` says when to draw it again
  const m = flat ? null : thumb3d(animalLook(sp), again);
  if (m) {
    const k = Math.min((size * 0.94) / m.width, (size * 0.94) / m.height);
    g.drawImage(m, (size - m.width * k) / 2, (size - m.height * k) / 2, m.width * k, m.height * k);
    return;
  }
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
    if (gate) {
      const o = toIso(0, 0.5);
      gg.save();
      gg.translate(32 - o.x, 16 - o.y);
      drawGate(gg, art === 'aviary' ? 'mesh' : kind, tall, 0, 0, true, 1, 0.5, 0);
      gg.restore();
    }
    else drawFenceBack(gg, art, 32, 16, 1, { n: true });
  });
}

/** A ready-made pen: a small yard with its own ground and fence, and an animal that likes it standing inside. */
export function drawPlanPicture(g: CanvasRenderingContext2D, pl: Plan, sp: Species, size: number, again?: () => void): void {
  const art = pl.fence === 'mesh' ? 'aviary' : pl.fence;
  const N2 = 3;
  const k = (size * 0.98) / (N2 * 64 + 6);
  g.save();
  g.translate(size / 2, size - N2 * 32 * k - 5 * k);
  g.scale(k, k);
  for (let y = 0; y < N2; y++) for (let x = 0; x < N2; x++) {
    const at = toIso(x, y);
    drawTerrain(g, GROUND_ART[pl.ground], at.x, at.y, 1, tileSeed(x + 1, y), 0.4);
  }
  const side = (x: number, y: number, edge: { n?: boolean; w?: boolean }): void => { const at = toIso(x, y); drawFenceBack(g, art, at.x, at.y, 1, edge); };
  for (let i = 0; i < N2; i++) { side(i, 0, { n: true }); side(0, i, { w: true }); }
  g.save();
  const a = N2 * 32;
  g.translate(-a / 2, N2 * 16 - a * 0.68);
  drawAnimalPicture(g, sp, a, again);
  g.restore();
  // (the front fence covers only the feet: low walls whole, tall ones see-through)
  g.globalAlpha = (FENCE.get(pl.fence)?.tall ?? 16) > 20 ? 0.45 : 1;
  for (let i = 0; i < N2; i++) { side(i, N2, { n: true }); side(N2, i, { w: true }); }
  g.restore();
}
