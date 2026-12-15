// The painted look of the ground: a seamless brush-stroke texture for grass-like ground, cobble borders for paths (with rounded
// corners), pen grass tone and small rocks. Everything is drawn once, into cached canvases or into a ground chunk when it is baked.
import { toIso } from '../farm/iso';
import { hash } from './art/kit';

type G = CanvasRenderingContext2D;

/** The kinds of ground that carry the grass texture, and the three stroke colours (light, mid, dark) each one gets. */
const STROKES: Record<string, [string, string, string]> = {
  grass: ['rgba(206,255,110,0.32)', 'rgba(70,176,40,0.30)', 'rgba(6,84,28,0.36)'],
  meadow: ['rgba(206,255,120,0.28)', 'rgba(96,184,56,0.28)', 'rgba(12,90,36,0.32)'],
  forest: ['rgba(176,230,110,0.3)', 'rgba(80,160,64,0.3)', 'rgba(10,70,32,0.34)'],
  savanna: ['rgba(255,240,150,0.34)', 'rgba(214,176,84,0.3)', 'rgba(140,100,40,0.3)'],
  wetland: ['rgba(190,232,140,0.3)', 'rgba(96,170,96,0.3)', 'rgba(16,80,60,0.32)'],
  jungle: ['rgba(150,230,110,0.3)', 'rgba(52,170,70,0.3)', 'rgba(4,56,30,0.36)'],
};
export const TEXTURED = new Set(Object.keys(STROKES));

/** One period of the texture: 256 by 128 picture pixels (so that it repeats across the 512 by 256 chunks). */
const PW = 256;
const PH = 128;
const textures = new Map<string, CanvasPattern>();

/** A seamless pattern of short curved brush strokes, three tones, some tufts with a dark shadow. */
export function texture(g: G, kind: string): CanvasPattern | null {
  if (typeof document === 'undefined') return null;
  const hit = textures.get(kind);
  if (hit) return hit;
  const cols = STROKES[kind];
  if (!cols) return null;
  const RES = 2;
  const c = document.createElement('canvas');
  c.width = PW * RES;
  c.height = PH * RES;
  const x = c.getContext('2d');
  if (!x) return null;
  x.scale(RES, RES);
  x.lineCap = 'round';
  const seed = kind.length * 17 + kind.charCodeAt(0);
  const stroke = (ox: number, oy: number, ang: number, len: number, w: number, col: string): void => {
    for (const dx of [-PW, 0, PW]) {
      for (const dy of [-PH, 0, PH]) {
        const px = ox + dx;
        const py = oy + dy;
        if (px < -20 || px > PW + 20 || py < -20 || py > PH + 20) continue;
        x.strokeStyle = col;
        x.lineWidth = w;
        x.beginPath();
        x.moveTo(px, py);
        x.quadraticCurveTo(px + Math.cos(ang - 0.5) * len * 0.6, py + Math.sin(ang - 0.5) * len * 0.6, px + Math.cos(ang) * len, py + Math.sin(ang) * len);
        x.stroke();
      }
    }
  };
  // little blade strokes pointing up (and a bit to the sides): the dark ones first, then mid, then the lit ones on top
  for (let pass = 0; pass < 3; pass++) {
    const n = pass === 0 ? 230 : pass === 1 ? 260 : 200;
    for (let i = 0; i < n; i++) {
      const r = (k: number) => hash(seed + pass * 101, i, k);
      const ang = -Math.PI / 2 + (r(3) - 0.5) * 1.5;
      stroke(r(1) * PW, r(2) * PH, ang, 3 + r(4) * 4.2, pass === 2 ? 0.9 + r(5) * 0.5 : 1.2 + r(5) * 0.9, cols[pass === 0 ? 2 : pass === 1 ? 1 : 0]);
    }
  }
  // a few clumps: a dark shadow, then three blades fanned out
  for (let i = 0; i < 14; i++) {
    const r = (k: number) => hash(seed + 9, i, k);
    const cx = r(1) * PW;
    const cy = r(2) * PH;
    for (const dx of [-PW, 0, PW]) for (const dy of [-PH, 0, PH]) {
      const px = cx + dx;
      const py = cy + dy;
      if (px < -12 || px > PW + 12 || py < -12 || py > PH + 12) continue;
      x.fillStyle = 'rgba(8,60,20,0.18)';
      x.beginPath(); x.ellipse(px + 0.5, py + 0.8, 4.2, 1.5, 0, 0, 6.3); x.fill();
      for (let b = -1; b <= 1; b++) {
        x.strokeStyle = b === 0 ? cols[0] : cols[2];
        x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(px + b * 1.4, py); x.quadraticCurveTo(px + b * 2.2, py - 3, px + b * 3.4, py - 5.5 - (b === 0 ? 1.8 : 0)); x.stroke();
      }
    }
  }
  const p = g.createPattern(c, 'repeat');
  if (!p) return null;
  p.setTransform(new DOMMatrix().scale(1 / RES));
  textures.set(kind, p);
  return p;
}

/** A tile's own picture position: the corners of the diamond (u, v in 0..1). */
export const tileAt = (x: number, y: number, u: number, v: number): [number, number] => {
  const p = toIso(x, y);
  return [p.x + (u - v) * 32, p.y + (u + v) * 16];
};

/** Adds the diamond of tile (x, y) to the current path. */
export function tilePath(g: G, x: number, y: number, grow = 0): void {
  const p = toIso(x, y);
  g.moveTo(p.x, p.y - grow); g.lineTo(p.x + 32 + grow, p.y + 16); g.lineTo(p.x, p.y + 32 + grow); g.lineTo(p.x - 32 - grow, p.y + 16); g.closePath();
}

/** Which corners of a path tile are rounded: [(0,0), (1,0), (1,1), (0,1)] in (u, v) (a corner is round when both of its sides are open). */
export function roundCorners(open: { u0: boolean; v0: boolean; u1: boolean; v1: boolean }): [boolean, boolean, boolean, boolean] {
  return [open.u0 && open.v0, open.u1 && open.v0, open.u1 && open.v1, open.u0 && open.v1];
}

const RAD = 0.3;
/** The outline of a path tile with its open corners rounded, as a clip. */
export function roundedTile(g: G, x: number, y: number, rc: readonly boolean[]): void {
  const P = (u: number, v: number): [number, number] => tileAt(x, y, u, v);
  const cs: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [0, 1]];
  g.beginPath();
  for (let i = 0; i < 4; i++) {
    const [cu, cv] = cs[i];
    const [pu, pv] = cs[(i + 3) % 4];
    const [nu, nv] = cs[(i + 1) % 4];
    const a = rc[i] ? P(cu + (pu - cu) * RAD, cv + (pv - cv) * RAD) : P(cu, cv);
    const b = rc[i] ? P(cu + (nu - cu) * RAD, cv + (nv - cv) * RAD) : P(cu, cv);
    if (i === 0) g.moveTo(a[0], a[1]); else g.lineTo(a[0], a[1]);
    if (rc[i]) { const c = P(cu, cv); g.quadraticCurveTo(c[0], c[1], b[0], b[1]); }
  }
  g.closePath();
}

const STONES = ['#e3d4ae', '#d3c196', '#c2ae84', '#ebdfbf', '#b8a47c', '#d9c8a2'];

function stone(g: G, x: number, y: number, rx: number, ry: number, rot: number, col: string, outside: [number, number]): void {
  // a soft shadow thrown to the grass side, the stone with a dark rim, and a lit crescent on its upper left
  g.fillStyle = 'rgba(20,34,8,0.3)';
  g.beginPath(); g.ellipse(x + outside[0] * 1.3, y + outside[1] * 1.3 + 0.9, rx * 1.02, ry * 1.02, rot, 0, 6.3); g.fill();
  g.fillStyle = 'rgba(88,62,24,0.85)';
  g.beginPath(); g.ellipse(x, y, rx + 0.55, ry + 0.5, rot, 0, 6.3); g.fill();
  g.fillStyle = col;
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 6.3); g.fill();
  g.fillStyle = 'rgba(255,250,230,0.55)';
  g.beginPath(); g.ellipse(x - rx * 0.25, y - ry * 0.3, rx * 0.55, ry * 0.4, rot, 0, 6.3); g.fill();
  g.fillStyle = 'rgba(70,46,18,0.22)';
  g.beginPath(); g.ellipse(x + rx * 0.3, y + ry * 0.35, rx * 0.6, ry * 0.45, rot, 0, 6.3); g.fill();
}

/**
 * The cobble border of one path tile: a row of rounded stones on every open side (and round the rounded corners), half of each
 * over the grass, with a soft shadow on the grass side. `open` says which sides have no path next to them.
 */
export function cobbles(g: G, x: number, y: number, open: { u0: boolean; v0: boolean; u1: boolean; v1: boolean }, rc: readonly boolean[]): void {
  const P = (u: number, v: number): [number, number] => tileAt(x, y, u, v);
  const R = (n: number) => hash(x * 5 + 1, y * 7 + 3, n);
  // [open?, start corner (u, v), along (du, dv), the way out (du, dv), start trim, end trim]
  const sides: Array<[boolean, [number, number], [number, number], [number, number], number, number]> = [
    [open.v0, [0, 0], [1, 0], [0, -1], rc[0] ? RAD : 0, rc[1] ? RAD : 0],
    [open.u1, [1, 0], [0, 1], [1, 0], rc[1] ? RAD : 0, rc[2] ? RAD : 0],
    [open.v1, [0, 1], [1, 0], [0, 1], rc[3] ? RAD : 0, rc[2] ? RAD : 0],
    [open.u0, [0, 0], [0, 1], [-1, 0], rc[0] ? RAD : 0, rc[3] ? RAD : 0],
  ];
  let k = 0;
  for (const [isOpen, [su, sv], [au, av], [ou, ov], t0, t1] of sides) {
    k++;
    if (!isOpen) continue;
    const s0 = P(su, sv);
    const s1 = P(su + au, sv + av);
    const ang = Math.atan2(s1[1] - s0[1], s1[0] - s0[0]);
    const span = 1 - t0 - t1;
    const n = Math.max(1, Math.round(span * 5));
    for (let i = 0; i < n; i++) {
      const t = t0 + ((i + 0.5 + (R(k * 9 + i) - 0.5) * 0.35) / n) * span;
      const inset = 0.01 + R(k * 13 + i) * 0.03;
      const u = su + au * t - ou * inset;
      const v = sv + av * t - ov * inset;
      const [px, py] = P(u, v);
      const out = P(u + ou, v + ov);
      const base = P(u, v);
      const dx = out[0] - base[0];
      const dy = out[1] - base[1];
      const dl = Math.hypot(dx, dy) || 1;
      const sz = 0.88 + R(k * 17 + i) * 0.4;
      stone(g, px, py, (6.4 / Math.max(1, n / 5)) * 0.62 * sz + 1.2, 2.5 * sz, ang, STONES[Math.floor(R(k * 23 + i) * STONES.length)], [dx / dl, dy / dl]);
    }
  }
  // round corners: two stones along each arc
  const cs: Array<[number, number]> = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (let i = 0; i < 4; i++) {
    if (!rc[i]) continue;
    const [cu, cv] = cs[i];
    const [pu, pv] = cs[(i + 3) % 4];
    const [nu, nv] = cs[(i + 1) % 4];
    for (const t of [0.3, 0.7]) {
      const aU = cu + (pu - cu) * RAD; const aV = cv + (pv - cv) * RAD;
      const bU = cu + (nu - cu) * RAD; const bV = cv + (nv - cv) * RAD;
      const u = (1 - t) * (1 - t) * aU + 2 * t * (1 - t) * cu + t * t * bU;
      const v = (1 - t) * (1 - t) * aV + 2 * t * (1 - t) * cv + t * t * bV;
      const [px, py] = P(u, v);
      const out = P(u + (cu - 0.5) * 0.4, v + (cv - 0.5) * 0.4);
      const dx = out[0] - px; const dy = out[1] - py; const dl = Math.hypot(dx, dy) || 1;
      stone(g, px, py, 3.1 + R(60 + i + t * 10) * 0.8, 2.3, 0, STONES[Math.floor(R(70 + i + t * 10) * STONES.length)], [dx / dl, dy / dl]);
    }
  }
}

/** A few small rocks (a little group, some lit on the upper left) with soft shadows, for the meadow and the open land. */
export function pebbleGroup(g: G, x: number, y: number, seed: number): void {
  const R = (n: number) => hash(x * 3 + seed, y * 11 + 7, n);
  const [cx, cy] = tileAt(x, y, 0.25 + R(1) * 0.5, 0.25 + R(2) * 0.5);
  const n = 1 + Math.floor(R(3) * 3);
  for (let i = 0; i < n; i++) {
    const px = cx + (R(10 + i) - 0.5) * 12;
    const py = cy + (R(20 + i) - 0.5) * 5;
    const rx = 2.6 + R(30 + i) * 2.8;
    const ry = rx * 0.62;
    g.fillStyle = 'rgba(14,40,10,0.28)';
    g.beginPath(); g.ellipse(px + 1.2, py + 1.1, rx * 1.1, ry, 0, 0, 6.3); g.fill();
    g.fillStyle = '#6e6a66';
    g.beginPath(); g.ellipse(px, py, rx, ry, 0, 0, 6.3); g.fill();
    g.fillStyle = R(40 + i) > 0.5 ? '#a9a49c' : '#b8ad9a';
    g.beginPath(); g.ellipse(px - 0.3, py - ry * 0.25, rx * 0.86, ry * 0.76, 0, 0, 6.3); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.5)';
    g.beginPath(); g.ellipse(px - rx * 0.28, py - ry * 0.45, rx * 0.4, ry * 0.28, 0, 0, 6.3); g.fill();
  }
}
