// Putting the whole farm picture together: the ground, everything standing on
// it drawn from the back to the front, the little signs above things that need
// something, and the shadows and outlines that show what is chosen. Also the
// other way round: what is under a finger.
import { KIND, PLOT, type Kind } from './catalogue';
import { animal, hasLook, hive, person, shadowOf, type Pose } from './creatures';
import { fromScreen, toIso, toScreen, visible, type Cam, type Size } from './iso';
import { key, nodeAt, plotOf, plotsForSale, strength, type NodeKind } from './land';
import type { Farm, Placed } from './logic';
import { penAt, pensOf, roomOf, type Piece } from './pens';
import { P, ground, poly, shadow, sprite, stroke } from './paint';
import { field, fence, fruitTree, groundTile, plotEdge, thing, wild } from './scenery';
import type { Run } from './workers';

/** Where an animal or a worker is drawn: between tiles while it walks. */
export interface Mover {
  x: number;
  y: number;
  dir: 1 | -1;
  walking: boolean;
  /** seconds spent on the job (for the swing of the tool) */
  working: number;
}

export interface Fx {
  x: number;
  y: number;
  born: number;
  life: number;
  text?: string;
  pic?: string;
  colour?: string;
}

export interface Ghost {
  /** what is held (null while a pen is being drawn) */
  kind: Kind | null;
  x: number;
  y: number;
  ok: boolean;
}

export type Sel =
  | { type: 'item'; id: number }
  | { type: 'worker'; id: number }
  | { type: 'node'; x: number; y: number }
  | { type: 'plot'; plot: string }
  /** a pen, by a tile inside it */
  | { type: 'pen'; x: number; y: number };

export interface SceneState {
  farm: Farm;
  /** seconds, for the little motions */
  t: number;
  /** milliseconds, for the wild things that grow back */
  now: number;
  cam: Cam;
  size: Size;
  movers: Map<number, Mover>;
  runs: Map<number, Run>;
  /** things that are bouncing (item id or "x,y" of a wild thing) → seconds left */
  bump: Map<string, number>;
  selected: Sel | null;
  ghost: Ghost | null;
  /** several things picked up to move together: which, and (once chosen) where to, and whether it fits */
  group: { ids: Set<number>; dx: number; dy: number; ok: boolean | null } | null;
  /** tiles where the held thing fits */
  valid: Set<string> | null;
  pen: { pieces: Piece[]; ok: boolean; inside: Array<[number, number]> } | null;
  fx: Fx[];
  /** stars the child has, to show which land can be bought */
  stars: number;
  landPrice: number;
  gateOpen: Set<number>;
}

/** How tall things stand, for finding what a finger touched. */
function heightOf(k: Kind): number {
  if (k.cat === 'buildings' && k.w >= 2) return 70;
  if (k.id === 'silo' || k.id === 'windpump') return 70;
  if (k.fruit) return 55;
  if (k.size) return 40;
  if (k.cat === 'buildings') return 34;
  return k.price <= 5 ? 26 : 44;
}

interface Drawable {
  depth: number;
  x: number;
  y: number;
  draw: (ctx: CanvasRenderingContext2D) => void;
  /** for touching: a box on the screen (unzoomed picture units) */
  box: { x0: number; y0: number; x1: number; y1: number };
  hit: Hit;
  /** the ground it stands on (tile units): a tap on this ground means this thing */
  foot?: { x: number; y: number; w: number; h: number };
}

export type Hit =
  | { type: 'item'; id: number }
  | { type: 'worker'; id: number }
  | { type: 'node'; x: number; y: number; kind: NodeKind }
  | { type: 'sale'; plot: string }
  | { type: 'tile'; x: number; y: number };

const FLAT = -1000;

function boxOf(tx: number, ty: number, w: number, d: number, up: number): Drawable['box'] {
  const xs = [toIso(tx, ty).x, toIso(tx + w, ty).x, toIso(tx, ty + d).x, toIso(tx + w, ty + d).x];
  const ys = [toIso(tx, ty).y, toIso(tx + w, ty).y, toIso(tx, ty + d).y, toIso(tx + w, ty + d).y];
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys) - up, y1: Math.max(...ys) };
}

function plotPos(plot: string): { x: number; y: number } {
  const [a, b] = plot.split(',').map(Number);
  return { x: a * PLOT, y: b * PLOT };
}

/** Everything that stands in the visible part of the farm, with its order and its place on the screen. */
function collect(s: SceneState): Drawable[] {
  const v = visible(s.cam, s.size, 3);
  const out: Drawable[] = [];
  const fences = new Map<string, Placed>();
  for (const i of s.farm.items) {
    const k = KIND.get(i.kind)!;
    if (k.fence || k.gate) fences.set(key(i.x, i.y), i);
  }
  const popOf = (id: string) => s.bump.get(id) ?? 0;

  for (const i of s.farm.items) {
    const k = KIND.get(i.kind)!;
    if (i.x > v.x1 || i.y > v.y1 || i.x + k.w < v.x0 || i.y + k.h < v.y0) continue;
    const hitOf: Hit = { type: 'item', id: i.id };
    const idKey = String(i.id);
    if (k.size || k.eats) {
      // animals draw from their moving place
      const m = s.movers.get(i.id) ?? { x: i.x, y: i.y, dir: 1 as const, walking: false, working: 0 };
      if (k.id === 'bees') {
        out.push({ depth: m.x + m.y + 1, x: m.y, y: m.x, draw: (c) => hive(c, i.x, i.y, s.t), box: boxOf(i.x, i.y, 1, 1, 40), hit: hitOf, foot: { x: i.x, y: i.y, w: 1, h: 1 } });
        continue;
      }
      const hungry = !i.ready && Boolean(k.makes);
      const pose: Pose = { dir: m.dir, t: s.t + i.id * 1.7, walking: m.walking, sad: hungry && false };
      out.push({
        depth: m.x + m.y + 1,
        x: m.x,
        y: m.y,
        draw: (c) => {
          const [px, py] = P(m.x + 0.5, m.y + 0.5);
          shadow(c, m.x + 0.5, m.y + 0.5, shadowOf(i.kind));
          c.save();
          c.translate(px, py);
          const pop = popOf(idKey);
          if (pop > 0) c.translate(0, -Math.abs(Math.sin(pop * 14)) * 7);
          animal(c, i.kind, pose);
          c.restore();
          if (!hasLook(i.kind)) {
            const img = sprite(k.pic);
            if (img) c.drawImage(img, px - 16, py - 32, 32, 32);
          }
        },
        box: boxOf(m.x, m.y, 1, 1, 14 + (roomOf(i) + 1) * 12),
        hit: hitOf,
        foot: { x: m.x, y: m.y, w: 1, h: 1 },
      });
      continue;
    }
    let draw: Drawable['draw'];
    let depth = i.x + i.y + k.w + k.h - 1;
    if (k.field) {
      draw = (c) => field(c, i, s.t);
      depth = FLAT + i.x + i.y;
    } else if (k.fruit) draw = (c) => fruitTree(c, i, k, s.t);
    else if (k.fence || k.gate) {
      const link = { e: fences.has(key(i.x + 1, i.y)), s: fences.has(key(i.x, i.y + 1)), w: fences.has(key(i.x - 1, i.y)), n: fences.has(key(i.x, i.y - 1)) };
      draw = (c) => fence(c, i, link, Boolean(k.gate), s.gateOpen.has(i.id));
    } else {
      draw = (c) => thing(c, i, k, s.t);
      if (k.id === 'path' || k.id === 'dam') depth = FLAT + i.x + i.y;
    }
    const wrapped: Drawable['draw'] = (c) => {
      const pop = popOf(idKey);
      if (pop > 0) {
        const [px, py] = P(i.x + k.w / 2, i.y + k.h / 2);
        c.save();
        const sc = 1 + Math.sin(pop * 10) * 0.06;
        c.translate(px, py);
        c.scale(sc, sc);
        c.translate(-px, -py);
        draw(c);
        c.restore();
      } else draw(c);
    };
    out.push({ depth, x: i.x, y: i.y, draw: wrapped, box: boxOf(i.x, i.y, k.w, k.h, heightOf(k)), hit: hitOf, foot: { x: i.x, y: i.y, w: k.w, h: k.h } });
  }

  // wild things
  for (let y = v.y0; y <= v.y1; y++) {
    for (let x = v.x0; x <= v.x1; x++) {
      const kind = nodeAt(s.farm, x, y, s.now);
      if (!kind) continue;
      const left = strength(s.farm, x, y, kind);
      const shake = s.bump.get(key(x, y)) ?? 0;
      out.push({
        depth: x + y + 1,
        x,
        y,
        draw: (c) => wild(c, kind, x, y, s.farm.seed, left, shake),
        box: boxOf(x, y, 1, 1, kind === 'tree' ? 48 : 20),
        hit: { type: 'node', x, y, kind },
        foot: { x, y, w: 1, h: 1 },
      });
    }
  }

  // people
  for (const w of s.farm.workers) {
    const m = s.movers.get(w.id) ?? { x: w.x, y: w.y, dir: 1 as const, walking: false, working: 0 };
    out.push({
      depth: m.x + m.y + 1.01,
      x: m.x,
      y: m.y,
      draw: (c) => {
        const [px, py] = P(m.x + 0.5, m.y + 0.5);
        shadow(c, m.x + 0.5, m.y + 0.5, 7);
        c.save();
        c.translate(px, py);
        person(c, w.job, w.id, { dir: m.dir, t: s.t + w.id, walking: m.walking }, m.working);
        c.restore();
      },
      box: boxOf(m.x, m.y, 1, 1, 40),
      hit: { type: 'worker', id: w.id },
      foot: { x: m.x, y: m.y, w: 1, h: 1 },
    });
  }

  // land for sale
  const sale = plotsForSale(s.farm);
  for (const plot of sale) {
    const o = plotPos(plot);
    if (o.x > v.x1 || o.y > v.y1 || o.x + PLOT < v.x0 || o.y + PLOT < v.y0) continue;
    const cx = o.x + PLOT / 2 - 0.5;
    const cy = o.y + PLOT / 2 - 0.5;
    const afford = s.stars >= s.landPrice;
    out.push({
      depth: cx + cy + 1,
      x: cx,
      y: cy,
      draw: (c) => signBoard(c, cx, cy, s.landPrice, afford, s.t),
      box: boxOf(cx - 0.5, cy - 0.5, 2, 2, 60),
      hit: { type: 'sale', plot },
    });
  }
  return out.sort((a, b) => a.depth - b.depth || a.y - b.y || a.x - b.x);
}

function signBoard(ctx: CanvasRenderingContext2D, tx: number, ty: number, price: number, afford: boolean, t: number): void {
  const [x, y] = P(tx + 0.5, ty + 0.5);
  shadow(ctx, tx + 0.55, ty + 0.55, 10);
  stroke(ctx, [[x - 6, y], [x - 6, y - 34]], '#8a5a34', 3.5);
  stroke(ctx, [[x + 6, y], [x + 6, y - 34]], '#8a5a34', 3.5);
  const bob = Math.sin(t * 2.4) * 1.2;
  ctx.save();
  ctx.translate(0, bob);
  poly(ctx, [[x - 24, y - 60], [x + 24, y - 60], [x + 24, y - 30], [x - 24, y - 30]], afford ? '#fff2c2' : '#e4dfd0', '#8a5a34');
  ctx.fillStyle = afford ? '#e0a800' : '#9a9486';
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★', x - 12, y - 45);
  ctx.fillStyle = '#4a3418';
  ctx.fillText(String(price), x + 8, y - 44);
  ctx.restore();
}

function bubble(ctx: CanvasRenderingContext2D, x: number, y: number, pic: string, t: number, extra?: string): void {
  const bob = Math.sin(t * 3 + x * 0.05) * 2;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.fillStyle = 'rgba(255,255,255,0.96)';
  ctx.strokeStyle = 'rgba(60,40,10,0.35)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-4, 11);
  ctx.lineTo(0, 17);
  ctx.lineTo(4, 11);
  ctx.arc(0, 0, 13, Math.PI * 0.62, Math.PI * 2.38, false);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  const img = sprite(pic);
  if (img) ctx.drawImage(img, -9, extra ? -11 : -9, 18, 18);
  if (extra) {
    ctx.fillStyle = '#3a2a12';
    ctx.font = '800 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(extra, 0, 9);
  }
  ctx.restore();
}

function footprint(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, d: number, fill: string, line: string, width = 2): void {
  poly(ctx, [P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)], fill, line);
  ctx.lineWidth = width;
  ctx.strokeStyle = line;
  ctx.stroke();
}


// ----- the ground, drawn once for every plot when the picture is far away (thousands of tiles otherwise, thirty times a second) -----

/** Below this zoom the ground comes from a picture kept for each plot of land. */
export const GROUND_CACHE_BELOW = 0.9;
type GroundPic = HTMLCanvasElement & { left: number; top: number; scale: number };
const groundPics = new Map<string, GroundPic | null>();

/** The picture of one plot's ground, as seen from the usual angle (made once; half the size when the picture is very far away). */
function plotGround(px: number, py: number, owned: boolean, seed: number, scale: number): GroundPic | null {
  const id = `${seed}:${px},${py}:${owned ? 1 : 0}:${scale}`;
  const had = groundPics.get(id);
  if (had !== undefined) return had;
  if (typeof document === 'undefined') return null;
  const x0 = px * PLOT;
  const y0 = py * PLOT;
  const left = toIso(x0, y0 + PLOT).x - 2;
  const top = toIso(x0, y0).y - 2;
  const cv = document.createElement('canvas');
  cv.width = Math.ceil((PLOT * 64 + 4) * scale);
  cv.height = Math.ceil((PLOT * 32 + 8) * scale);
  const c = cv.getContext('2d');
  if (!c) {
    groundPics.set(id, null);
    return null;
  }
  c.scale(scale, scale);
  c.translate(-left, -top);
  for (let y = y0; y < y0 + PLOT; y++) for (let x = x0; x < x0 + PLOT; x++) groundTile(c, x, y, owned, seed);
  // (a very long visit must not fill the memory)
  if (groundPics.size > 260) groundPics.delete(groundPics.keys().next().value as string);
  const ready = Object.assign(cv, { left, top, scale });
  groundPics.set(id, ready);
  return ready;
}

function cachedGround(ctx: CanvasRenderingContext2D, s: SceneState, v: { x0: number; y0: number; x1: number; y1: number }, owned: Set<string>): void {
  const { cam, size } = s;
  const scale = cam.zoom < 0.5 ? 0.5 : 1;
  // the part of the picture that is on the screen (in picture pixels)
  const sx0 = cam.x - size.w / 2 / cam.zoom;
  const sx1 = cam.x + size.w / 2 / cam.zoom;
  const sy0 = cam.y - size.h / 2 / cam.zoom;
  const sy1 = cam.y + size.h / 2 / cam.zoom;
  const p0 = plotOf(v.x0, v.y0).split(',').map(Number);
  const p1 = plotOf(v.x1, v.y1).split(',').map(Number);
  for (let py = p0[1]; py <= p1[1]; py++) {
    for (let px = p0[0]; px <= p1[0]; px++) {
      const left = toIso(px * PLOT, py * PLOT + PLOT).x - 2;
      const top = toIso(px * PLOT, py * PLOT).y - 2;
      if (left > sx1 || left + PLOT * 64 + 4 < sx0 || top > sy1 || top + PLOT * 32 + 8 < sy0) continue;
      const isOwned = owned.has(`${px},${py}`);
      const pic = plotGround(px, py, isOwned, s.farm.seed, scale);
      if (pic) ctx.drawImage(pic, pic.left, pic.top, pic.width / scale, pic.height / scale);
      else for (let y = py * PLOT; y < py * PLOT + PLOT; y++) for (let x = px * PLOT; x < px * PLOT + PLOT; x++) groundTile(ctx, x, y, isOwned, s.farm.seed);
    }
  }
}

export function render(ctx: CanvasRenderingContext2D, s: SceneState): void {
  const { cam, size } = s;
  ctx.save();
  ctx.fillStyle = '#6fa447';
  ctx.fillRect(0, 0, size.w, size.h);
  ctx.translate(size.w / 2 - cam.x * cam.zoom, size.h / 2 - cam.y * cam.zoom);
  ctx.scale(cam.zoom, cam.zoom);

  const v = visible(cam, size, 2);
  const owned = new Set(s.farm.plots);
  if (cam.zoom < GROUND_CACHE_BELOW) cachedGround(ctx, s, v, owned);
  else for (let y = v.y0; y <= v.y1; y++) for (let x = v.x0; x <= v.x1; x++) groundTile(ctx, x, y, owned.has(plotOf(x, y)), s.farm.seed);
  // the edge of the farm, and of the land for sale
  for (const plot of s.farm.plots) {
    const [px, py] = plot.split(',').map(Number);
    plotEdge(ctx, px, py, PLOT, { n: !owned.has(`${px},${py - 1}`), e: !owned.has(`${px + 1},${py}`), s: !owned.has(`${px},${py + 1}`), w: !owned.has(`${px - 1},${py}`) });
  }
  for (const plot of plotsForSale(s.farm)) {
    const o = plotPos(plot);
    ground(ctx, o.x, o.y, PLOT, PLOT, 'rgba(255,230,120,0.10)');
  }

  // where the held thing may go
  if (s.valid) {
    const pulse = 0.18 + 0.08 * Math.sin(s.t * 4);
    for (const k of s.valid) {
      const [x, y] = k.split(',').map(Number);
      if (x < v.x0 || x > v.x1 || y < v.y0 || y > v.y1) continue;
      ground(ctx, x + 0.06, y + 0.06, 0.88, 0.88, `rgba(255,255,255,${pulse})`);
    }
  }

  const list = collect(s);
  // the selection goes under the things, like a mat
  const sel = s.selected;
  if (sel?.type === 'item') {
    const i = s.farm.items.find((q) => q.id === sel.id);
    if (i) {
      const k = KIND.get(i.kind)!;
      const m = s.movers.get(i.id);
      const px = m && (k.size || k.eats) ? m.x : i.x;
      const py = m && (k.size || k.eats) ? m.y : i.y;
      footprint(ctx, px, py, k.w, k.h, 'rgba(255,255,255,0.28)', `rgba(255,214,64,${0.8 + 0.2 * Math.sin(s.t * 6)})`, 3);
    }
  } else if (sel?.type === 'node') footprint(ctx, sel.x, sel.y, 1, 1, 'rgba(255,255,255,0.28)', '#ffd640', 3);
  else if (sel?.type === 'plot') {
    const o = plotPos(sel.plot);
    footprint(ctx, o.x, o.y, PLOT, PLOT, 'rgba(255,230,120,0.22)', '#ffd640', 3);
  } else if (sel?.type === 'worker') {
    const m = s.movers.get(sel.id);
    const w = s.farm.workers.find((q) => q.id === sel.id);
    if (w) footprint(ctx, Math.round(m?.x ?? w.x), Math.round(m?.y ?? w.y), 1, 1, 'rgba(255,255,255,0.28)', '#ffd640', 3);
  } else if (sel?.type === 'pen') {
    // the whole floor of the pen lights up
    const pen = penAt(pensOf(s.farm, s.now), sel.x, sel.y);
    const glow = 0.22 + 0.08 * Math.sin(s.t * 4);
    for (const tl of pen?.tiles ?? []) {
      const [x, y] = tl.split(',').map(Number);
      ground(ctx, x + 0.04, y + 0.04, 0.92, 0.92, `rgba(255,214,64,${glow})`);
    }
  }

  // several things picked up together: where they stand, and where they would go
  if (s.group) {
    for (const id of s.group.ids) {
      const i = s.farm.items.find((q) => q.id === id);
      if (!i) continue;
      const k = KIND.get(i.kind)!;
      footprint(ctx, i.x, i.y, k.w, k.h, 'rgba(255,255,255,0.28)', `rgba(255,214,64,${0.8 + 0.2 * Math.sin(s.t * 6)})`, 3);
      if (s.group.ok !== null) footprint(ctx, i.x + s.group.dx, i.y + s.group.dy, k.w, k.h, s.group.ok ? 'rgba(90,220,110,0.38)' : 'rgba(235,80,70,0.38)', s.group.ok ? '#2fb457' : '#e0453a', 2);
    }
  }

  // a pen being drawn
  if (s.pen) {
    for (const [x, y] of s.pen.inside) ground(ctx, x, y, 1, 1, s.pen.ok ? 'rgba(120,220,120,0.32)' : 'rgba(230,90,80,0.28)');
    for (const p of s.pen.pieces) {
      const [px, py] = P(p.x + 0.5, p.y + 0.5);
      ctx.globalAlpha = 0.8;
      poly(ctx, [[px - 3, py], [px + 3, py], [px + 3, py - 14], [px - 3, py - 14]], p.gate ? '#e8c78a' : s.pen.ok ? '#d3b07a' : '#d98a80');
      ctx.globalAlpha = 1;
    }
  }

  for (const d of list) d.draw(ctx);

  // the thing being held, at the place it would go
  const g = s.ghost;
  if (g?.kind) {
    const k = g.kind;
    footprint(ctx, g.x, g.y, k.w, k.h, g.ok ? 'rgba(90,220,110,0.38)' : 'rgba(235,80,70,0.38)', g.ok ? '#2fb457' : '#e0453a', 3);
    ctx.save();
    ctx.globalAlpha = 0.85;
    const fake: Placed = { id: -1, kind: k.id, x: g.x, y: g.y };
    if (k.field) field(ctx, fake, s.t);
    else if (k.fruit) fruitTree(ctx, fake, k, s.t);
    else if (k.size || k.eats) {
      if (k.id === 'bees') hive(ctx, g.x, g.y, s.t);
      else {
        const [px, py] = P(g.x + 0.5, g.y + 0.5);
        ctx.translate(px, py);
        animal(ctx, k.id, { dir: 1, t: s.t, walking: false });
      }
    } else if (k.fence || k.gate) {
      const [px, py] = P(g.x + 0.5, g.y + 0.5);
      poly(ctx, [[px - 3, py], [px + 3, py], [px + 3, py - 14], [px - 3, py - 14]], '#d3b07a');
    } else thing(ctx, fake, k, s.t);
    ctx.restore();
  }

  // (the signs over the things that wait for something are buttons on the page, see pins.ts)
  for (const w of s.farm.workers) {
    const run = s.runs.get(w.id);
    if (!run?.reason || run.task) continue;
    const m = s.movers.get(w.id) ?? { x: w.x, y: w.y };
    const [bx, by] = P(m.x + 0.5, m.y + 0.5);
    bubble(ctx, bx, by - 52, run.reason === 'full' ? 'package' : run.reason === 'dry' ? 'droplet' : 'zzz', s.t);
  }

  // little shows: things floating up
  for (const f of s.fx) {
    const age = (s.t - f.born) / f.life;
    if (age < 0 || age > 1) continue;
    const [fx, fy] = P(f.x + 0.5, f.y + 0.5);
    ctx.save();
    ctx.globalAlpha = age < 0.7 ? 1 : 1 - (age - 0.7) / 0.3;
    ctx.translate(fx, fy - 30 - age * 34);
    if (f.pic) {
      const img = sprite(f.pic);
      if (img) ctx.drawImage(img, -10, -10, 20, 20);
    }
    if (f.text) {
      ctx.font = '800 15px system-ui, sans-serif';
      ctx.textAlign = f.pic ? 'left' : 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(255,255,255,0.95)';
      ctx.strokeText(f.text, f.pic ? 12 : 0, 0);
      ctx.fillStyle = f.colour ?? '#3a2a12';
      ctx.fillText(f.text, f.pic ? 12 : 0, 0);
    }
    ctx.restore();
  }
  ctx.restore();
}

/** What is under a finger at a screen pixel: the front-most thing whose box holds the point, or else just the tile. */
function isFenceHit(s: SceneState, hit: Hit): boolean {
  if (hit.type !== 'item') return false;
  const it = s.farm.items.find((i) => i.id === hit.id);
  const k = it ? KIND.get(it.kind) : undefined;
  return Boolean(k?.fence || k?.gate);
}

export function pick(s: SceneState, px: number, py: number): Hit {
  const f = fromScreen(s.cam, s.size, px, py);
  const ix = (px - s.size.w / 2) / s.cam.zoom + s.cam.x;
  const iy = (py - s.size.h / 2) / s.cam.zoom + s.cam.y;
  const list = collect(s);
  let best: Drawable | null = null;
  let bestFence: Drawable | null = null;
  let onGround: Drawable | null = null;
  for (const d of list) {
    if (d.depth <= FLAT + 1e6 && d.depth < -500) continue; // flat things are found by their tile
    const b = d.box;
    // (the middle of a tile lies exactly on the edge of the box of a thing two tiles away: a small margin keeps that tile its own)
    if (ix < b.x0 + 4 || ix > b.x1 - 4 || iy < b.y0 || iy > b.y1) continue;
    const fence = isFenceHit(s, d.hit);
    // a tap on the ground something stands on means that thing (even if a taller one is drawn over its corner)
    const ft = d.foot;
    if (ft && !fence && f.x >= ft.x - 0.1 && f.x < ft.x + ft.w + 0.1 && f.y >= ft.y - 0.1 && f.y < ft.y + ft.h + 0.1) {
      if (!onGround || d.depth >= onGround.depth) onGround = d;
    }
    // fence is see-through: whatever stands behind it (an animal in its pen) is touched first
    if (fence) {
      if (!bestFence || d.depth >= bestFence.depth) bestFence = d;
      continue;
    }
    if (!best || d.depth >= best.depth) best = d;
  }
  if (onGround) best = onGround;
  const tx = Math.floor(f.x);
  const ty = Math.floor(f.y);
  const there = s.farm.items.find((i) => {
    const k = KIND.get(i.kind)!;
    return tx >= i.x && tx < i.x + k.w && ty >= i.y && ty < i.y + k.h;
  });
  if (!best && bestFence) {
    // a fence post reaches up over the tiles beside it: a tap on a field or on the floor of the pen there means that, not the post
    const ft = bestFence.foot;
    const onPost = ft && tx >= ft.x && tx < ft.x + ft.w && ty >= ft.y && ty < ft.y + ft.h;
    if (onPost || (!there && !penAt(pensOf(s.farm, s.now), tx, ty))) best = bestFence;
  }
  if (best) return best.hit;
  if (there) return { type: 'item', id: there.id };
  return { type: 'tile', x: tx, y: ty };
}

/** The screen pixel of the middle of a tile (for tests, and for putting little windows beside things). */
export function screenOf(s: SceneState, tx: number, ty: number): { x: number; y: number } {
  return toScreen(s.cam, s.size, tx + 0.5, ty + 0.5);
}
