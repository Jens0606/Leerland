// Draws the zoo on the canvas: ground, paths, fences, things, animals, guests and staff, from an
// angle (the same projection as the farm). All the pictures of animals, guests and buildings come
// from the art part (artapi.ts); the paths, fences, walls and bubbles are drawn here.
import { TH, TW, toIso, visible, type Cam, type Size } from '../farm/iso';
import { shade } from '../farm/paint';
import { FENCE, ITEM, PATH } from './catalogue';
import { drawAnimal, drawBuilding, drawDecor, drawStaff, drawTerrain, drawVisitor } from './artapi';
import { speciesOf } from './data';
import { ENTRANCE, key, type Layout } from './layout';
import type { Terrain, Thought, Zoo } from './types';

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
}

const GROUND: Record<Terrain, [string, string]> = {
  grass: ['#8fcf6a', '#86c562'], savanna: ['#dccb74', '#d3c06a'], forest: ['#63a456', '#5a9a4e'], jungle: ['#3f8f4c', '#37844a'], sand: ['#efdca6', '#e6d29b'],
  snow: ['#f4f9fc', '#e6eff6'], rock: ['#ababab', '#a0a0a0'], mud: ['#8d6c47', '#82633f'], water: ['#5cabe8', '#52a0de'], ocean: ['#2f80c6', '#2977ba'],
};

export function nightAlpha(minute: number): number {
  const m = minute;
  if (m >= 20 * 60 || m < 5 * 60) return 0.5;
  if (m >= 19 * 60) return ((m - 19 * 60) / 60) * 0.5;
  if (m < 6 * 60) return ((6 * 60 - m) / 60) * 0.5;
  return 0;
}

export const seasonOf = (day: number): 0 | 1 | 2 | 3 => (Math.floor((day - 1) / 10) % 4) as 0 | 1 | 2 | 3;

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

type Draw = { d: number; f: () => void };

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
  const frame = Math.floor(s.t * 8);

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
      const c = toIso(x + 0.5, y + 0.5);
      if (far) {
        diamond(g, x, y);
        g.fillStyle = GROUND[terr][(x + y) & 1];
        g.fill();
      } else {
        drawTerrain(g, terr, c.x, c.y, 1);
      }
      const path = zoo.paths[k];
      if (path) {
        const p = PATH.get(path)!;
        diamond(g, x + 0.06, y + 0.06, 0.88, 0.88);
        g.fillStyle = p.colour;
        g.fill();
        if (!far) {
          g.strokeStyle = p.edge;
          g.lineWidth = 1;
          g.stroke();
          if (path === 'wood') {
            g.beginPath();
            for (let i = 1; i < 4; i++) {
              const a = toIso(x + 0.06 + 0.88 * (i / 4), y + 0.06);
              const b = toIso(x + 0.06 + 0.88 * (i / 4), y + 0.94);
              g.moveTo(a.x, a.y);
              g.lineTo(b.x, b.y);
            }
            g.stroke();
          } else if (path === 'brick' || path === 'stone') {
            g.beginPath();
            const m1 = toIso(x + 0.5, y + 0.06);
            const m2 = toIso(x + 0.5, y + 0.94);
            const m3 = toIso(x + 0.06, y + 0.5);
            const m4 = toIso(x + 0.94, y + 0.5);
            g.moveTo(m1.x, m1.y); g.lineTo(m2.x, m2.y); g.moveTo(m3.x, m3.y); g.lineTo(m4.x, m4.y);
            g.stroke();
          }
        }
      }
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
  // fences
  for (const [k, f] of Object.entries(zoo.fences)) {
    const [fx, fy] = k.split(',').map(Number);
    if (fx < v.x0 || fx > v.x1 || fy < v.y0 || fy > v.y1) continue;
    const info = FENCE.get(f.k)!;
    const c = toIso(fx + 0.5, fy + 0.5);
    const hasR = Boolean(zoo.fences[key(fx + 1, fy)]);
    const hasD = Boolean(zoo.fences[key(fx, fy + 1)]);
    drawn.push({ d: fx + fy + 1, f: () => {
      const tall = info.tall;
      if (f.k === 'moat') {
        diamond(g, fx, fy);
        g.fillStyle = '#4aa3df';
        g.fill();
        g.strokeStyle = '#2f7fb5';
        g.stroke();
        return;
      }
      const rail = (nx: number, ny: number) => {
        const b = toIso(nx + 0.5, ny + 0.5);
        g.beginPath();
        g.moveTo(c.x, c.y); g.lineTo(b.x, b.y); g.lineTo(b.x, b.y - tall); g.lineTo(c.x, c.y - tall);
        g.closePath();
        if (f.k === 'glass') { g.fillStyle = 'rgba(190,230,245,0.5)'; g.fill(); g.strokeStyle = 'rgba(120,180,210,0.9)'; g.lineWidth = 1.2; g.stroke(); }
        else if (f.k === 'stone') { g.fillStyle = shade(info.colour, 1.05); g.fill(); g.strokeStyle = shade(info.colour, 0.7); g.lineWidth = 1; g.stroke(); }
        else if (f.k === 'mesh') { g.fillStyle = 'rgba(170,180,190,0.22)'; g.fill(); g.strokeStyle = 'rgba(120,130,140,0.9)'; g.lineWidth = 0.8; g.stroke(); }
        else if (f.k === 'wire') { g.strokeStyle = 'rgba(80,90,100,0.9)'; g.lineWidth = 1; g.stroke(); g.fillStyle = 'rgba(160,170,180,0.15)'; g.fill(); }
        else {
          g.fillStyle = info.colour; g.fillRect(0, 0, 0, 0);
          g.strokeStyle = shade(info.colour, 0.7); g.lineWidth = 3;
          g.beginPath(); g.moveTo(c.x, c.y - tall * 0.35); g.lineTo(b.x, b.y - tall * 0.35); g.moveTo(c.x, c.y - tall * 0.75); g.lineTo(b.x, b.y - tall * 0.75); g.stroke();
        }
      };
      if (!f.gate) {
        if (hasR) rail(fx + 1, fy);
        if (hasD) rail(fx, fy + 1);
      }
      // the post
      g.fillStyle = f.gate ? '#d9a441' : shade(info.colour, 0.8);
      g.fillRect(c.x - 2.5, c.y - tall - 2, 5, tall + 2);
      if (f.gate) {
        g.fillStyle = '#d9a441';
        g.fillRect(c.x - 12, c.y - tall - 3, 24, 4);
        g.fillRect(c.x - 12, c.y - tall - 2, 3, tall);
        g.fillRect(c.x + 9, c.y - tall - 2, 3, tall);
      }
    } });
  }
  // things
  zoo.items.forEach((it, i) => {
    const def = ITEM.get(it.kind);
    if (!def) return;
    if (it.x > v.x1 || it.y > v.y1 || it.x + def.w < v.x0 || it.y + def.h < v.y0) return;
    const c = toIso(it.x + def.w / 2, it.y + def.h / 2);
    drawn.push({ d: it.x + def.w + it.y + def.h - 1.1, f: () => {
      if (def.cat === 'scenery' || def.cat === 'habitat') drawDecor(g, it.kind, c.x, c.y, 1);
      else drawBuilding(g, it.kind, c.x, c.y, 1);
      if (s.selected?.type === 'item' && s.selected.id === it.id) outline(g, it.x, it.y, def.w, def.h, '#ffeb3b');
      void i;
    } });
  });
  // the gate of the zoo
  {
    const c = toIso(ENTRANCE.x + 0.5, ENTRANCE.y + 0.5);
    drawn.push({ d: ENTRANCE.x + ENTRANCE.y + 0.9, f: () => {
      g.fillStyle = '#8d5a2b';
      g.fillRect(c.x - 30, c.y - 46, 6, 46);
      g.fillRect(c.x + 24, c.y - 46, 6, 46);
      g.fillStyle = '#d9a441';
      g.fillRect(c.x - 34, c.y - 54, 68, 12);
      g.fillStyle = '#2e5d2e';
      g.font = 'bold 9px sans-serif';
      g.textAlign = 'center';
      g.fillText('ZOO', c.x, c.y - 45);
    } });
  }
  // animals
  for (const a of zoo.animals) {
    if (a.x < v.x0 || a.x > v.x1 || a.y < v.y0 || a.y > v.y1) continue;
    const sp = speciesOf(a.sp);
    if (!sp) continue;
    const c = toIso(a.x, a.y);
    const moving = a.wait <= 0;
    drawn.push({ d: a.x + a.y, f: () => {
      const sc = a.baby ? 0.6 : 1;
      drawAnimal(g, sp, moving ? frame + a.id : 0, c.x, c.y, sc, a.dir < 0);
      if (s.selected?.type === 'animal' && s.selected.id === a.id) ring(g, c.x, c.y, 16 + sp.size * 3, '#ffeb3b');
      if (a.health < 45 && !far) bubble(g, c.x, c.y - 26 - sp.size * 8, '+', '#e53935');
      else if (a.food < 30 && !far) bubble(g, c.x, c.y - 26 - sp.size * 8, '!', '#f9a825');
    } });
  }
  // guests
  for (const p of zoo.visitors) {
    if (p.x < v.x0 || p.x > v.x1 || p.y < v.y0 || p.y > v.y1) continue;
    const c = toIso(p.x, p.y);
    const moving = p.route.length > 0 && p.busy <= 0;
    drawn.push({ d: p.x + p.y + 0.01, f: () => {
      drawVisitor(g, p.look, moving ? frame + p.id : 0, c.x, c.y, 1, p.dir < 0);
      if (s.selected?.type === 'visitor' && s.selected.id === p.id) ring(g, c.x, c.y, 11, '#ffeb3b');
    } });
  }
  for (const m of zoo.staff) {
    if (m.x < v.x0 || m.x > v.x1 || m.y < v.y0 || m.y > v.y1) continue;
    const c = toIso(m.x, m.y);
    drawn.push({ d: m.x + m.y + 0.02, f: () => {
      drawStaff(g, m.kind, m.route.length ? frame + m.id : 0, c.x, c.y, 1, m.dir < 0);
      if (s.selected?.type === 'staff' && s.selected.id === m.id) ring(g, c.x, c.y, 12, '#ffeb3b');
      if (zoo.strike) bubble(g, c.x, c.y - 40, 'zZ', '#90a4ae');
    } });
  }
  drawn.sort((a, b) => a.d - b.d);
  for (const d of drawn) d.f();

  // thoughts over everything (not when far)
  if (!far) {
    for (const p of zoo.visitors) {
      if (!p.thought || p.x < v.x0 || p.x > v.x1 || p.y < v.y0 || p.y > v.y1) continue;
      const c = toIso(p.x, p.y);
      const sp = p.about ? speciesOf(p.about) : undefined;
      const txt = p.thought === 'love' && sp ? `${s.words.love} ${sp[s.lang]}` : s.words[p.thought];
      bubble(g, c.x, c.y - (p.look.kid ? 36 : 44), txt.trim(), thoughtColour(p.thought));
    }
  }

  // selected enclosure
  if (s.selected?.type === 'exhibit') {
    const ex = L.exhibits[s.selected.id];
    if (ex) for (const [x, y] of ex.tiles) {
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
  if (s.ghost) outline(g, s.ghost.x, s.ghost.y, s.ghost.w, s.ghost.h, s.ghost.ok ? '#43a047' : '#e53935', true);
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
      const r = 70 * cam.zoom;
      const grad = g.createRadialGradient(sx, sy, 2, sx, sy, r);
      grad.addColorStop(0, `rgba(255,220,120,${na * 0.9})`);
      grad.addColorStop(1, 'rgba(255,220,120,0)');
      g.fillStyle = grad;
      g.fillRect(sx - r, sy - r, r * 2, r * 2);
    }
    g.globalCompositeOperation = 'source-over';
  }
}

function thoughtColour(t: Thought): string {
  return t === 'love' || t === 'happy' ? '#e91e63' : t === 'scared' || t === 'toilet' ? '#e53935' : t === 'broke' || t === 'pricey' ? '#6a1b9a' : '#ef6c00';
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

function bubble(g: CanvasRenderingContext2D, x: number, y: number, text: string, colour: string): void {
  g.font = 'bold 12px sans-serif';
  const w = Math.max(20, g.measureText(text).width + 12);
  g.fillStyle = '#fff';
  g.strokeStyle = colour;
  g.lineWidth = 2;
  g.beginPath();
  const r = 8;
  g.moveTo(x - w / 2 + r, y - 20);
  g.arcTo(x + w / 2, y - 20, x + w / 2, y - 4, r);
  g.arcTo(x + w / 2, y - 4, x + 4, y - 4, r);
  g.lineTo(x + 3, y - 4); g.lineTo(x, y + 2); g.lineTo(x - 3, y - 4);
  g.arcTo(x - w / 2, y - 4, x - w / 2, y - 20, r);
  g.arcTo(x - w / 2, y - 20, x + w / 2, y - 20, r);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = colour;
  g.textAlign = 'center';
  g.fillText(text, x, y - 8);
}

export { TH, TW };
