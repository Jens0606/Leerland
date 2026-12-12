// The glass tank: a water box that rises out of the ground in the angled view. Pure drawing, no zoo state.
// Everything is drawn in "tank space": the origin is the north corner of the tank on the ground (u along the lower right,
// v along the lower left, in tiles; z is the height in pixels). The tank draws in layers that the zoo draws in this order:
//   back  (floor, back glass with the water behind it)  ->  the animals and things inside  ->  front (glass, water film, lid, rim)
// `back` and `front` never change (they are cached as sprites); `caustics`, `surface`, `bubbles`... are the live parts.
import { shade } from './kit';

type Ctx = CanvasRenderingContext2D;

export type Tone = 'deep' | 'shallow' | 'icy';
export type Face = 'NE' | 'NW' | 'SE' | 'SW';

export interface TankLook {
  /** the size of the water box in tiles (from the middle of one wall to the middle of the opposite one) */
  w: number;
  h: number;
  /** pixel heights above the ground: the rim of the glass, the plinth (floor of the water), the water surface, the top of a ledge */
  top: number;
  base: number;
  surf: number;
  /** water tiles and land ledge tiles inside, as [i, j] with tile (i, j) spanning u from i + 0.5 to i + 1.5 and v from j + 0.5 to j + 1.5 */
  water: Array<[number, number]>;
  ledge: Array<[number, number]>;
  tone: Tone;
  /** air breathers live here: part of the lid is open (u and v of the middle of the opening) */
  hatch: { u: number; v: number } | null;
  /** doors in the glass: the face, and where along it (u for NE and SW, v for NW and SE) */
  gates: Array<{ face: Face; c: number }>;
  seed: number;
}

/** The pixel box of a tank picture, from the origin (north corner on the ground). */
export function tankBox(l: Pick<TankLook, 'w' | 'h' | 'top'>): { x0: number; y0: number; x1: number; y1: number } {
  return { x0: -l.h * 32 - 6, x1: l.w * 32 + 6, y0: -l.top - 10, y1: (l.w + l.h) * 16 + 6 };
}

export const X = (u: number, v: number): number => (u - v) * 32;
export const Y = (u: number, v: number, z: number): number => (u + v) * 16 - z;

const PAL: Record<Tone, { top: string; mid: string; bot: string; floor: string; tint: string }> = {
  deep: { top: '#82e4f6', mid: '#2796dc', bot: '#0f5aa6', floor: '#d8cba0', tint: '0,130,225' },
  shallow: { top: '#b6f2f0', mid: '#52cbe0', bot: '#1b84b0', floor: '#e2d6ac', tint: '0,160,210' },
  icy: { top: '#d8f6fa', mid: '#86d6ea', bot: '#2f98c2', floor: '#dedbcc', tint: '30,150,215' },
};
export const waterColour = (tone: Tone): string => PAL[tone].mid;

/** A small stable number 0..1. */
export function rnd(seed: number, i: number): number {
  const s = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

/** Runs `fn` in the space of one face of the box: x along the face (tiles), y up (pixels). */
function onFace(g: Ctx, l: TankLook, face: Face, fn: (len: number) => void): void {
  g.save();
  switch (face) {
    case 'NE': g.transform(32, 16, 0, -1, 0, 0); break;
    case 'NW': g.transform(-32, 16, 0, -1, 0, 0); break;
    case 'SE': g.transform(-32, 16, 0, -1, 32 * l.w, 16 * l.w); break;
    case 'SW': g.transform(32, 16, 0, -1, -32 * l.h, 16 * l.h); break;
  }
  fn(face === 'NE' || face === 'SW' ? l.w : l.h);
  g.restore();
}

function diamond(g: Ctx, u0: number, v0: number, u1: number, v1: number, z: number): void {
  g.moveTo(X(u0, v0), Y(u0, v0, z));
  g.lineTo(X(u1, v0), Y(u1, v0, z));
  g.lineTo(X(u1, v1), Y(u1, v1, z));
  g.lineTo(X(u0, v1), Y(u0, v1, z));
  g.closePath();
}

/** The door of a face (a keeper's door in the glass): a frame and a handle. */
function door(g: Ctx, l: TankLook, face: Face, c: number): void {
  onFace(g, l, face, () => {
    const z0 = l.base;
    const z1 = l.base + (l.top - l.base) * 0.78;
    g.fillStyle = 'rgba(255,255,255,0.14)';
    g.fillRect(c - 0.45, z0, 0.9, z1 - z0);
    g.strokeStyle = 'rgba(40,56,70,0.85)';
    g.lineWidth = 0.05;
    g.strokeRect(c - 0.45, z0, 0.9, z1 - z0);
    g.fillStyle = '#2b3946';
    g.fillRect(c + 0.28, z0 + (z1 - z0) * 0.45, 0.06, 6);
  });
}

// ---------------------------------------------------------------------------------------------- the back

/** The floor, and the two back panes of glass with the water behind them. */
export function drawBack(g: Ctx, l: TankLook): void {
  const P = PAL[l.tone];
  const { w, h, base, surf, top } = l;
  // the floor: sand and gravel, darker at the back, tinted by the water
  const fg = g.createLinearGradient(0, Y(0, 0, base), 0, Y(w, h, base));
  fg.addColorStop(0, shade(P.floor, 0.72));
  fg.addColorStop(0.55, shade(P.floor, 0.9));
  fg.addColorStop(1, P.floor);
  g.beginPath();
  diamond(g, 0, 0, w, h, base);
  g.fillStyle = fg;
  g.fill();
  g.fillStyle = `rgba(${P.tint},0.4)`;
  g.fill();
  g.save();
  g.clip();
  for (let i = 0; i < 44 + w * h; i++) {
    const u = rnd(l.seed, i * 3 + 1) * w;
    const v = rnd(l.seed, i * 3 + 2) * h;
    const k = rnd(l.seed, i * 3 + 3);
    g.fillStyle = k > 0.5 ? 'rgba(235,222,180,0.35)' : 'rgba(80,66,44,0.28)';
    g.beginPath();
    g.ellipse(X(u, v), Y(u, v, base), 1.3 + k * 2.6, 0.7 + k * 1.2, 0, 0, Math.PI * 2);
    g.fill();
  }
  // soft ripples in the sand
  g.strokeStyle = 'rgba(255,240,200,0.16)';
  g.lineWidth = 1;
  for (let i = 0; i < 6 + w; i++) {
    const u = rnd(l.seed, 200 + i) * (w - 1) + 0.5;
    const v = rnd(l.seed, 300 + i) * (h - 1) + 0.5;
    g.beginPath();
    g.moveTo(X(u, v), Y(u, v, base));
    g.quadraticCurveTo(X(u + 0.4, v - 0.1), Y(u + 0.4, v - 0.1, base) - 1.5, X(u + 0.8, v), Y(u + 0.8, v, base));
    g.stroke();
  }
  g.restore();

  // the back panes: opaque water below the surface, a faint tint of glass above it
  for (const face of ['NE', 'NW'] as Face[]) {
    onFace(g, l, face, (len) => {
      g.fillStyle = 'rgba(200,236,248,0.07)';
      g.fillRect(0, surf, len, top - surf);
      const wg = g.createLinearGradient(0, surf, 0, base);
      wg.addColorStop(0, P.top);
      wg.addColorStop(0.45, P.mid);
      wg.addColorStop(1, P.bot);
      g.fillStyle = wg;
      g.fillRect(0, base, len, surf - base);
      // a reef of rocks and corals along the bottom of the wall (dim: it is far back in the water)
      for (let i = 0; i < len * 2.4; i++) {
        const s0 = rnd(l.seed + (face === 'NE' ? 0 : 9), i) * len;
        const hh = 6 + rnd(l.seed, 40 + i) * Math.min(24, (surf - base) * 0.4);
        const ww = 0.16 + rnd(l.seed, 80 + i) * 0.3;
        const coral = rnd(l.seed, 120 + i) > 0.6;
        g.fillStyle = coral ? ['rgba(255,120,140,0.34)', 'rgba(255,170,90,0.3)', 'rgba(190,120,230,0.3)'][i % 3] : 'rgba(10,60,120,0.4)';
        g.beginPath();
        g.moveTo(s0 - ww, base);
        g.quadraticCurveTo(s0 - ww * 0.8, base + hh, s0, base + hh * 0.9);
        g.quadraticCurveTo(s0 + ww * 0.7, base + hh * 1.1, s0 + ww, base);
        g.closePath();
        g.fill();
        if (coral) {
          g.strokeStyle = g.fillStyle;
          g.lineWidth = 0.05;
          g.beginPath();
          g.moveTo(s0, base + hh * 0.5); g.lineTo(s0 - ww * 1.2, base + hh * 1.25);
          g.moveTo(s0, base + hh * 0.6); g.lineTo(s0 + ww * 1.1, base + hh * 1.3);
          g.stroke();
        }
      }
      // light from the surface in slanted beams
      for (let i = 0; i < Math.ceil(len / 1.7); i++) {
        const s0 = 0.4 + i * 1.7 + rnd(l.seed, 20 + i) * 0.6;
        const bg = g.createLinearGradient(0, surf, 0, base);
        bg.addColorStop(0, 'rgba(255,255,255,0.20)');
        bg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = bg;
        g.beginPath();
        g.moveTo(s0, surf);
        g.lineTo(s0 + 0.5, surf);
        g.lineTo(s0 + 1.3, base);
        g.lineTo(s0 + 0.4, base);
        g.closePath();
        g.fill();
      }
      // the darker corner where the wall meets the floor
      const sg = g.createLinearGradient(0, base, 0, base + 14);
      sg.addColorStop(0, 'rgba(0,20,50,0.4)');
      sg.addColorStop(1, 'rgba(0,20,50,0)');
      g.fillStyle = sg;
      g.fillRect(0, base, len, 14);
    });
  }
  // the post in the back corner
  g.strokeStyle = 'rgba(214,232,244,0.7)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(X(0, 0), Y(0, 0, base));
  g.lineTo(X(0, 0), Y(0, 0, top));
  g.stroke();
  for (const gt of l.gates) if (gt.face === 'NE' || gt.face === 'NW') door(g, l, gt.face, gt.c);
}

// ---------------------------------------------------------------------------------------------- the front

/** The plinth, the glass of the two front faces (water film, sheen), the surface of the water, the lid and the rim. */
export function drawFront(g: Ctx, l: TankLook): void {
  const P = PAL[l.tone];
  const { w, h, base, surf, top } = l;
  for (const face of ['SW', 'SE'] as Face[]) {
    onFace(g, l, face, (len) => {
      // the plinth the tank stands on
      const pg = g.createLinearGradient(0, base, 0, 0);
      pg.addColorStop(0, face === 'SW' ? '#9aa7b2' : '#78858f');
      pg.addColorStop(1, face === 'SW' ? '#6d7a85' : '#56626c');
      g.fillStyle = pg;
      g.fillRect(0, 0, len, base);
      g.fillStyle = 'rgba(255,255,255,0.35)';
      g.fillRect(0, base - 0.9, len, 0.9);
      // the glass: the water behind it gets darker and bluer towards the bottom
      const gg = g.createLinearGradient(0, surf, 0, base);
      gg.addColorStop(0, `rgba(${P.tint},0.0)`);
      gg.addColorStop(0.5, `rgba(${P.tint},0.1)`);
      gg.addColorStop(1, 'rgba(4,52,130,0.34)');
      g.fillStyle = gg;
      g.fillRect(0, base, len, surf - base);
      g.fillStyle = 'rgba(200,236,248,0.08)';
      g.fillRect(0, surf, len, top - surf);
      // the shine of the glass: two slanted streaks and a bright band along the top
      const sh = (s: number, wd: number, a: number): void => {
        g.fillStyle = `rgba(255,255,255,${a})`;
        g.beginPath();
        g.moveTo(s, base + 2);
        g.lineTo(s + wd, base + 2);
        g.lineTo(s + wd + 0.9, top - 3);
        g.lineTo(s + 0.9, top - 3);
        g.closePath();
        g.fill();
      };
      const s0 = face === 'SW' ? 0.18 : 0.55;
      sh(len * s0, 0.34, 0.13);
      sh(len * s0 + 0.55, 0.12, 0.1);
      sh(len * Math.min(0.8, s0 + 0.45), 0.2, 0.08);
      const bg = g.createLinearGradient(0, top, 0, top - 13);
      bg.addColorStop(0, 'rgba(255,255,255,0.32)');
      bg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = bg;
      g.fillRect(0, top - 13, len, 13);
    });
  }
  // edges of the glass
  g.lineJoin = 'round';
  g.strokeStyle = 'rgba(236,249,255,0.9)';
  g.lineWidth = 1.3;
  g.beginPath();
  g.moveTo(X(0, h), Y(0, h, base)); g.lineTo(X(0, h), Y(0, h, top)); g.lineTo(X(w, h), Y(w, h, top)); g.lineTo(X(w, h), Y(w, h, base)); g.lineTo(X(0, h), Y(0, h, base));
  g.moveTo(X(w, h), Y(w, h, top)); g.lineTo(X(w, 0), Y(w, 0, top)); g.lineTo(X(w, 0), Y(w, 0, base)); g.lineTo(X(w, h), Y(w, h, base));
  g.stroke();
  // the doors
  for (const gt of l.gates) if (gt.face === 'SW' || gt.face === 'SE') door(g, l, gt.face, gt.c);
  // the water surface, seen from above (the ledges stand out of it)
  g.beginPath();
  diamond(g, 0, 0, w, h, surf);
  for (const [i, j] of l.ledge) diamond(g, i + 0.5, j + 0.5, i + 1.5, j + 1.5, surf);
  const sg = g.createLinearGradient(X(0, h), Y(0, h, surf), X(w, 0), Y(w, 0, surf));
  sg.addColorStop(0, 'rgba(150,228,250,0.2)');
  sg.addColorStop(0.5, 'rgba(110,205,240,0.12)');
  sg.addColorStop(1, 'rgba(150,228,250,0.2)');
  g.fillStyle = sg;
  g.fill('evenodd');
  // the lid (glass), with an opening where seals and dolphins come up for air
  g.beginPath();
  diamond(g, 0.1, 0.1, w - 0.1, h - 0.1, top);
  if (l.hatch) diamond(g, l.hatch.u - 0.8, l.hatch.v - 0.8, l.hatch.u + 0.8, l.hatch.v + 0.8, top);
  g.fillStyle = 'rgba(228,246,255,0.15)';
  g.fill('evenodd');
  g.strokeStyle = 'rgba(255,255,255,0.22)';
  g.lineWidth = 1;
  g.beginPath();
  for (const k of [1 / 3, 2 / 3]) { g.moveTo(X(0.1, h * k), Y(0.1, h * k, top)); g.lineTo(X(w - 0.1, h * k), Y(w - 0.1, h * k, top)); }
  g.stroke();
  // the rim: a frame round the top, thick at the front
  g.beginPath();
  diamond(g, 0, 0, w, h, top);
  diamond(g, 0.12, 0.12, w - 0.12, h - 0.12, top);
  g.fillStyle = '#e6edf2';
  g.fill('evenodd');
  g.strokeStyle = '#8795a1';
  g.lineWidth = 1;
  g.beginPath();
  diamond(g, 0, 0, w, h, top);
  g.stroke();
  g.beginPath();
  diamond(g, 0.12, 0.12, w - 0.12, h - 0.12, top);
  g.stroke();
  for (const [c, a, b] of [['#aebac4', [0, h], [w, h]], ['#929fab', [w, h], [w, 0]]] as const) {
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(X(a[0], a[1]), Y(a[0], a[1], top));
    g.lineTo(X(b[0], b[1]), Y(b[0], b[1], top));
    g.lineTo(X(b[0], b[1]), Y(b[0], b[1], top - 4));
    g.lineTo(X(a[0], a[1]), Y(a[0], a[1], top - 4));
    g.closePath();
    g.fill();
  }
  // the opening in the lid: a steel frame round it
  if (l.hatch) {
    g.strokeStyle = '#cfd9e0';
    g.lineWidth = 2.2;
    g.beginPath();
    diamond(g, l.hatch.u - 0.8, l.hatch.v - 0.8, l.hatch.u + 0.8, l.hatch.v + 0.8, top);
    g.stroke();
    g.strokeStyle = '#7d8c98';
    g.lineWidth = 0.8;
    g.stroke();
  }
  // the posts at the three outer corners
  g.lineCap = 'round';
  for (const [u, v] of [[0, h], [w, h], [w, 0]] as const) {
    g.strokeStyle = '#7d8c98';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(X(u, v), Y(u, v, 0));
    g.lineTo(X(u, v), Y(u, v, top));
    g.stroke();
    g.strokeStyle = '#dbe4ea';
    g.lineWidth = 2.4;
    g.stroke();
  }
}

/** The tint of the whole water volume between the things inside (draws the shape the water has on the screen). */
export function drawHaze(g: Ctx, l: TankLook, alpha: number): void {
  const { w, h, base, surf } = l;
  g.beginPath();
  g.moveTo(X(0, 0), Y(0, 0, surf));
  g.lineTo(X(w, 0), Y(w, 0, surf));
  g.lineTo(X(w, 0), Y(w, 0, base));
  g.lineTo(X(w, h), Y(w, h, base));
  g.lineTo(X(0, h), Y(0, h, base));
  g.lineTo(X(0, h), Y(0, h, surf));
  g.closePath();
  g.fillStyle = `rgba(${PAL[l.tone].tint},${alpha})`;
  g.fill();
}

// ---------------------------------------------------------------------------------------------- the live parts

/** Light that wobbles on the floor and the back glass. */
export function drawCaustics(g: Ctx, l: TankLook, t: number): void {
  const { w, h, base, surf } = l;
  g.save();
  g.globalCompositeOperation = 'lighter';
  const n = Math.min(16, 6 + Math.round((w * h) / 8));
  for (let i = 0; i < n; i++) {
    const u = 0.4 + (w - 0.8) * (0.5 + 0.5 * Math.sin(t * (0.2 + 0.07 * rnd(l.seed, i)) + i * 2.3 + rnd(l.seed, i + 50) * 6));
    const v = 0.4 + (h - 0.8) * (0.5 + 0.5 * Math.cos(t * (0.17 + 0.06 * rnd(l.seed, i + 9)) + i * 1.7));
    const a = 0.05 + 0.05 * Math.sin(t * 1.7 + i * 1.3);
    g.fillStyle = `rgba(190,255,255,${a})`;
    g.beginPath();
    g.ellipse(X(u, v), Y(u, v, base), 11 + (i % 3) * 3, 4 + (i % 2) * 1.4, 0, 0, Math.PI * 2);
    g.fill();
  }
  for (const face of ['NE', 'NW'] as Face[]) {
    onFace(g, l, face, (len) => {
      for (let i = 0; i < 4; i++) {
        const s = ((i + 0.5) * len) / 4 + Math.sin(t * 0.4 + i * 2) * 0.35;
        const a = 0.05 + 0.04 * Math.sin(t * 1.3 + i * 1.9);
        g.fillStyle = `rgba(210,255,255,${a})`;
        g.beginPath();
        g.ellipse(s, base + (surf - base) * (0.35 + 0.2 * Math.sin(t * 0.5 + i)), 0.32, 9, 0, 0, Math.PI * 2);
        g.fill();
      }
    });
  }
  g.restore();
}

/** The line of the water on the two back panes, and the ripples, glints and the foam at the opening on the surface. */
export function drawSurface(g: Ctx, l: TankLook, t: number, spots: Array<{ u: number; v: number }> = []): void {
  const { w, h, surf } = l;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.strokeStyle = 'rgba(255,255,255,0.7)';
  g.lineWidth = 1.2;
  g.beginPath();
  for (const [u0, v0, u1, v1] of [[0, 0, w, 0], [0, 0, 0, h]] as const) {
    const n = 14;
    for (let k = 0; k <= n; k++) {
      const f = k / n;
      const u = u0 + (u1 - u0) * f;
      const v = v0 + (v1 - v0) * f;
      const z = surf - 0.5 + 0.9 * Math.sin(t * 2.2 + f * 9 + (v1 > 0 ? 1.7 : 0));
      if (k === 0) g.moveTo(X(u, v), Y(u, v, z));
      else g.lineTo(X(u, v), Y(u, v, z));
    }
  }
  g.stroke();
  // gentle waves across the surface
  g.strokeStyle = 'rgba(255,255,255,0.3)';
  g.lineWidth = 1;
  g.beginPath();
  for (let r = 0; r < 4; r++) {
    const v = ((r + 0.5) * h) / 4;
    for (let k = 0; k <= 12; k++) {
      const u = (w * k) / 12;
      const z = surf + 0.9 * Math.sin(t * 1.6 + k * 0.9 + r * 2);
      if (k === 0) g.moveTo(X(u, v), Y(u, v, z));
      else g.lineTo(X(u, v), Y(u, v, z));
    }
  }
  g.stroke();
  // glints
  g.fillStyle = '#ffffff';
  for (let i = 0; i < Math.min(10, 3 + Math.round((w * h) / 9)); i++) {
    const a = Math.sin(t * 2.4 + i * 3.1);
    if (a < 0.45) continue;
    const u = rnd(l.seed, 400 + i) * w;
    const v = rnd(l.seed, 500 + i) * h;
    g.globalAlpha = (a - 0.45) * 1.4;
    g.fillRect(X(u, v) - 1.5, Y(u, v, surf) - 0.5, 3, 1);
  }
  g.globalAlpha = 1;
  // foam where an animal breaks the surface
  g.strokeStyle = 'rgba(255,255,255,0.65)';
  for (const s of spots) {
    for (const o of [0, 0.5]) {
      const p = (t * 0.7 + o + s.u * 0.3) % 1;
      g.globalAlpha = 1 - p;
      g.beginPath();
      g.ellipse(X(s.u, s.v), Y(s.u, s.v, surf), 7 + p * 12, (7 + p * 12) * 0.36, 0, 0, Math.PI * 2);
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}

/** Bubbles rising from a few places on the floor. */
export function drawBubbles(g: Ctx, l: TankLook, t: number): void {
  const { w, h, base, surf } = l;
  const n = Math.max(2, Math.min(7, Math.round((w * h) / 14)));
  g.beginPath();
  const dots: Array<[number, number, number]> = [];
  for (let s = 0; s < n; s++) {
    const u0 = 0.8 + rnd(l.seed, 600 + s) * (w - 1.6);
    const v0 = 0.8 + rnd(l.seed, 700 + s) * (h - 1.6);
    for (let k = 0; k < 3; k++) {
      const p = (t * (0.18 + 0.08 * rnd(l.seed, 800 + s * 3 + k)) + k / 3 + rnd(l.seed, 900 + s)) % 1;
      const z = base + 3 + p * (surf - base - 5);
      const u = u0 + 0.05 * Math.sin(t * 2 + k + s);
      const v = v0 + 0.05 * Math.cos(t * 1.6 + k * 2 + s);
      dots.push([X(u, v) + Math.sin(t * 3 + k * 2 + s) * 1.2, Y(u, v, z), 1.1 + 1.6 * p]);
    }
  }
  for (const [x, y, r] of dots) { g.moveTo(x + r, y); g.arc(x, y, r, 0, Math.PI * 2); }
  g.fillStyle = 'rgba(255,255,255,0.18)';
  g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.75)';
  g.lineWidth = 0.9;
  g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.8)';
  for (const [x, y, r] of dots) g.fillRect(x - r * 0.45, y - r * 0.5, 1, 1);
}

/** The line of the water along the glass of a front face, between s0 and s1 (tiles), wobbling a little. */
export function drawFrontWave(g: Ctx, l: TankLook, face: 'SW' | 'SE', s0: number, s1: number, t: number): void {
  g.strokeStyle = 'rgba(255,255,255,0.75)';
  g.lineWidth = 1.2;
  g.beginPath();
  for (let k = 0; k <= 3; k++) {
    const s = s0 + ((s1 - s0) * k) / 3;
    const z = l.surf - 0.5 + 0.9 * Math.sin(t * 2.2 + s * 2.6);
    const [u, v] = face === 'SW' ? [s, l.h] : [l.w, s];
    if (k === 0) g.moveTo(X(u, v), Y(u, v, z));
    else g.lineTo(X(u, v), Y(u, v, z));
  }
  g.stroke();
}

// ---------------------------------------------------------------------------------------------- a ledge block

const LEDGE: Record<string, { top: string; side: string; dot: string }> = {
  snow: { top: '#f4fafc', side: '#bdd2dc', dot: '#cfe3ee' },
  ice: { top: '#d4eef8', side: '#8fc3da', dot: '#f4fcff' },
  rock: { top: '#a29f98', side: '#6c6a66', dot: '#7e7b75' },
  sand: { top: '#e3cd96', side: '#b89f68', dot: '#c9b27c' },
  grass: { top: '#7cc45a', side: '#7a6644', dot: '#5ea442' },
  savanna: { top: '#d2c070', side: '#9a8450', dot: '#b8a458' },
  forest: { top: '#5fa24a', side: '#6a553a', dot: '#4a8a38' },
  jungle: { top: '#3f9a44', side: '#5c4a32', dot: '#2f8038' },
  mud: { top: '#8a6c4a', side: '#5e4730', dot: '#6e553a' },
  wetland: { top: '#7aa86a', side: '#5e5a3c', dot: '#5f8d52' },
};

/** A block of land that stands in the water (haul-out ledge, ice shelf), `height` pixels tall, whose top corner is at the origin. */
export function drawLedge(g: Ctx, terrain: string, height: number, seed: number, wet: number): void {
  const c = LEDGE[terrain] ?? LEDGE.rock;
  g.lineJoin = 'round';
  g.fillStyle = shade(c.side, 0.82);
  g.beginPath();
  g.moveTo(-32, 16 - height); g.lineTo(0, 32 - height); g.lineTo(0, 32); g.lineTo(-32, 16);
  g.closePath();
  g.fill();
  g.fillStyle = c.side;
  g.beginPath();
  g.moveTo(32, 16 - height); g.lineTo(0, 32 - height); g.lineTo(0, 32); g.lineTo(32, 16);
  g.closePath();
  g.fill();
  // the part under the water is blue and darker
  const wg = g.createLinearGradient(0, 16 - wet, 0, 32);
  wg.addColorStop(0, 'rgba(40,150,215,0.45)');
  wg.addColorStop(1, 'rgba(8,70,150,0.7)');
  g.fillStyle = wg;
  g.beginPath();
  g.moveTo(-32, 16 - wet); g.lineTo(0, 32 - wet); g.lineTo(32, 16 - wet); g.lineTo(32, 16); g.lineTo(0, 32); g.lineTo(-32, 16);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.7)';
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(-32, 16 - wet); g.lineTo(0, 32 - wet); g.lineTo(32, 16 - wet);
  g.stroke();
  // strata
  g.strokeStyle = 'rgba(0,0,0,0.13)';
  g.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const z = (height * i) / 4;
    if (z > wet) break;
    g.beginPath();
    g.moveTo(-32, 16 - z); g.lineTo(0, 32 - z); g.lineTo(32, 16 - z);
    g.stroke();
  }
  g.fillStyle = c.top;
  g.beginPath();
  g.moveTo(0, -height); g.lineTo(32, 16 - height); g.lineTo(0, 32 - height); g.lineTo(-32, 16 - height);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.45)';
  g.stroke();
  g.fillStyle = c.dot;
  for (let i = 0; i < 9; i++) {
    const a = rnd(seed, i * 2 + 1);
    const b = rnd(seed, i * 2 + 2);
    const x = (a - b) * 24;
    const y = 16 + (a + b - 1) * 10 - height;
    g.beginPath();
    g.ellipse(x, y, 2 + a * 2.5, 1 + b * 1.1, 0, 0, Math.PI * 2);
    g.fill();
  }
}
