// Detailed bird pictures: eagle, peacock, macaw, flamingo, swan, hummingbird.
import { ellipsePath, feathers, fur, hatch, leaves, petals, scales, waves } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyScenes } from './lazy';

// The pictures are built together the first time one of them is opened (see lazy.ts); until then the list knows their names.
function build(): Lesson[] {

type Pt = [number, number];
const f = (n: number): string => String(Math.round(n * 10) / 10);
const pt = (p: Pt): string => `${f(p[0])} ${f(p[1])}`;
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** Moves (and mirrors) a path that only uses M L C Q Z with absolute numbers. */
function tr(d: string, dx = 0, dy = 0, mir = false): string {
  return d.replace(/([MLCQ])([^MLCQZ]*)/g, (_m, c: string, a: string) => {
    const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number);
    const o: string[] = [];
    for (let i = 0; i + 1 < n.length; i += 2) o.push(`${f((mir ? 200 - n[i] : n[i]) + dx)} ${f(n[i + 1] + dy)}`);
    return c + o.join(' ');
  });
}
const mp = (p: Piece, dx = 0, dy = 0, mir = false): Piece => ({ ...p, d: tr(p.d, dx, dy, mir), ...(p.clip ? { clip: tr(p.clip, dx, dy, mir) } : {}) });
const P = (d: string, w?: number): Piece => (w ? { d, w } : { d });
const circ = (x: number, y: number, r: number): string => ellipsePath(x, y, r, r);
const spot = (x: number, y: number, r: number): Piece => ({ d: circ(x, y, r), dot: true });

/** control points for the rounded tips of a fan of feathers (bases P, tips T) */
function arcs(B: Pt[], T: Pt[], bulge: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < B.length - 1; i++) {
    const bm = lerp(B[i], B[i + 1], 0.5);
    const tm = lerp(T[i], T[i + 1], 0.5);
    const dx = tm[0] - bm[0];
    const dy = tm[1] - bm[1];
    const l = Math.hypot(dx, dy) || 1;
    out.push([tm[0] + (dx / l) * bulge, tm[1] + (dy / l) * bulge]);
  }
  return out;
}
/** a fan of closed feathers side by side, as ONE piece */
function fan(B: Pt[], T: Pt[], bulge: number, w?: number): Piece {
  const c = arcs(B, T, bulge);
  const parts: string[] = [];
  for (let i = 0; i < B.length - 1; i++) parts.push(`M${pt(B[i])} L${pt(T[i])} Q${pt(c[i])} ${pt(T[i + 1])} L${pt(B[i + 1])}Z`);
  return P(parts.join(' '), w);
}
/** the quill line of every feather of a fan (not reaching the tip) */
function quills(B: Pt[], T: Pt[], bulge: number, k = 0.7): Piece {
  const c = arcs(B, T, bulge);
  const parts: string[] = [];
  for (let i = 0; i < B.length - 1; i++) {
    const bm = lerp(B[i], B[i + 1], 0.5);
    const tip: Pt = [0.25 * T[i][0] + 0.5 * c[i][0] + 0.25 * T[i + 1][0], 0.25 * T[i][1] + 0.5 * c[i][1] + 0.25 * T[i + 1][1]];
    parts.push(`M${pt(bm)} L${pt(lerp(bm, tip, k))}`);
  }
  return P(parts.join(' '), 0.6);
}

// ===================== 1. EAGLE =====================
const E_LP: Pt[] = ([[30, 54], [32, 63], [34, 72], [36, 81], [39, 89], [43, 96], [49, 101], [58, 104], [67, 107], [76, 110], [84, 112]] as Pt[]).map(([x, y]) => [x, y - 14]);
const E_Q: Pt[] = ([[38, 64], [42, 70], [44, 78], [46, 86], [49, 92], [53, 97], [57, 92], [64, 95], [71, 97], [78, 99], [84, 100]] as Pt[]).map(([x, y]) => [x, y - 14]);
const E_T: Pt[] = [[4, 30], [2, 42], [2, 54], [6, 66], [12, 78], [22, 88], [36, 98]];
const E_S: Pt[] = [[36, 98], [46, 105], [57, 109], [69, 111], [86, 112]];
const E_LEAD = 'M84 72 C72 52 50 40 30 40';
const E_QC = arcs(E_LP, E_Q, 3);
const E_LESSER = `${E_LEAD} L${pt(E_Q[0])} ${E_Q.slice(1).map((q, i) => `Q${pt(E_QC[i])} ${pt(q)}`).join(' ')} L84 72Z`;
const E_PRIM = fan(E_LP.slice(0, 7), E_T, 6);
const E_SEC = fan(E_LP.slice(6), E_S, 4);
const E_COV = fan(E_LP, E_Q, 3);
const E_BODY = 'M88 50 Q100 56 112 50 L114 60 L116 72 L116 98 L112 126 L88 126 L84 98 L84 72 L86 60 Z';
const E_HEAD = 'M88 50 C85 46 83 43 84 38 L84 28 C86 18 96 12 106 16 C114 20 116 32 114 40 L112 50 Q100 56 88 50 Z';
const E_BEAK = 'M84 28 C75 26 67 30 66 40 L68 50 C70 44 74 41 79 41 C82 41 83 40 84 38 Z';
const E_TB: Pt[] = [[88, 126], [92, 126], [96, 126], [100, 126], [104, 126], [108, 126], [112, 126]];
const E_TT: Pt[] = [[82, 146], [85, 153], [91, 158], [100, 160], [109, 158], [115, 153], [118, 146]];
const nY = (x: number): number => {
  const q = (a: number, b: number, c: number, t: number): number => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
  if (x <= 60) return q(170, 162, 176, x / 60);
  if (x <= 140) return q(176, 186, 176, (x - 60) / 80);
  return q(176, 162, 168, (x - 140) / 60);
};
const E_RIDGE: Pt[] = [[0, 142], [14, 126], [24, 114], [34, 128], [44, 122], [54, 136], [66, 148], [80, 160], [100, 168], [120, 160], [134, 148], [150, 132], [162, 114], [172, 126], [182, 118], [192, 128], [200, 124]];
const E_GROUND = 'M0 170 Q30 162 60 176 Q100 186 140 176 Q170 162 200 168 L200 200 L0 200 Z';
const E_FAR = `M${E_RIDGE.map(pt).join(' L')} L200 168 Q170 162 140 176 Q100 186 60 176 Q30 162 0 170 Z`;
const cap = (R: Pt[], i: number, k = 0.5): string => {
  const p = R[i];
  const a = lerp(p, R[i - 1], k);
  const b = lerp(p, R[i + 1], k);
  const z = (t: number, dy: number): Pt => { const m = lerp(b, a, t); return [m[0], m[1] + dy]; };
  return `M${pt(a)} L${pt(p)} L${pt(b)} L${pt(z(0.25, 7))} L${pt(z(0.5, 0))} L${pt(z(0.75, 7))}Z`;
};
const pine = (x: number, base: number, h: number): Piece[] => {
  const w = h * 0.34;
  const t1 = base - h * 0.14;
  return [
    P(`M${f(x - 1.4)} ${f(base)} L${f(x - 1.4)} ${f(t1)} L${f(x + 1.4)} ${f(t1)} L${f(x + 1.4)} ${f(base)}Z`),
    P(`M${f(x)} ${f(base - h)} L${f(x - w * 0.55)} ${f(base - h * 0.62)} L${f(x - w * 0.3)} ${f(base - h * 0.62)} L${f(x - w * 0.8)} ${f(base - h * 0.34)} L${f(x - w * 0.5)} ${f(base - h * 0.34)} L${f(x - w)} ${f(t1)} L${f(x + w)} ${f(t1)} L${f(x + w * 0.5)} ${f(base - h * 0.34)} L${f(x + w * 0.8)} ${f(base - h * 0.34)} L${f(x + w * 0.3)} ${f(base - h * 0.62)} L${f(x + w * 0.55)} ${f(base - h * 0.62)}Z`),
  ];
};
const cloud = (x: number, y: number, s = 1): string => `M${f(x)} ${f(y)} Q${f(x - 2 * s)} ${f(y - 6 * s)} ${f(x + 6 * s)} ${f(y - 6 * s)} Q${f(x + 8 * s)} ${f(y - 13 * s)} ${f(x + 16 * s)} ${f(y - 9 * s)} Q${f(x + 22 * s)} ${f(y - 14 * s)} ${f(x + 27 * s)} ${f(y - 7 * s)} Q${f(x + 34 * s)} ${f(y - 6 * s)} ${f(x + 32 * s)} ${f(y)} Z`;
const ray = (cx: number, cy: number, r0: number, r1: number, n: number): string => {
  const o: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = (Math.PI * 2 * k) / n;
    o.push(`M${f(cx + r0 * Math.cos(a))} ${f(cy + r0 * Math.sin(a))} L${f(cx + r1 * Math.cos(a))} ${f(cy + r1 * Math.sin(a))}`);
  }
  return o.join(' ');
};

// ---- smooth curves through points (Catmull-Rom), cut in pieces so that neighbouring shapes share exactly the same line ----
type Seg = [Pt, Pt, Pt, Pt];
function crSegs(p: Pt[], closed = false): Seg[] {
  const n = p.length;
  const out: Seg[] = [];
  const m = closed ? n : n - 1;
  const g = (k: number): Pt => (closed ? p[((k % n) + n) % n] : p[Math.max(0, Math.min(n - 1, k))]);
  for (let i = 0; i < m; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    out.push([p1, [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2]);
  }
  return out;
}
/** the curve from vertex a to vertex b (going forward, or backward when back is true); no M */
function run(s: Seg[], a: number, b: number, back = false): string {
  const n = s.length;
  const o: string[] = [];
  if (!back) {
    let k = a;
    do { o.push(`C${pt(s[k][1])} ${pt(s[k][2])} ${pt(s[k][3])}`); k = (k + 1) % n; } while (k !== b);
  } else {
    for (let k = a; k !== b; k = (k - 1 + n) % n) { const q = s[(k - 1 + n) % n]; o.push(`C${pt(q[2])} ${pt(q[1])} ${pt(q[0])}`); }
  }
  return o.join(' ');
}
/** like run, but for an open curve: from vertex a to vertex b (either direction) */
function runO(s: Seg[], a: number, b: number): string {
  const o: string[] = [];
  if (a < b) for (let k = a; k < b; k++) o.push(`C${pt(s[k][1])} ${pt(s[k][2])} ${pt(s[k][3])}`);
  else for (let k = a - 1; k >= b; k--) o.push(`C${pt(s[k][2])} ${pt(s[k][1])} ${pt(s[k][0])}`);
  return o.join(' ');
}
/** the two edges of a ribbon around a centre line (left edge, right edge), with a width at every point */
function ribbon(c: Pt[], w: number[]): [Pt[], Pt[]] {
  const L: Pt[] = [];
  const R: Pt[] = [];
  for (let i = 0; i < c.length; i++) {
    const a = c[Math.max(0, i - 1)];
    const b = c[Math.min(c.length - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    const nx = dy / l;
    const ny = -dx / l;
    L.push([c[i][0] + (nx * w[i]) / 2, c[i][1] + (ny * w[i]) / 2]);
    R.push([c[i][0] - (nx * w[i]) / 2, c[i][1] - (ny * w[i]) / 2]);
  }
  return [L, R];
}
const vx = (s: Seg[], i: number): Pt => s[((i % s.length) + s.length) % s.length][0];
/** one smooth path through all the points */
const smooth = (p: Pt[], closed = false): string => { const s = crSegs(p, closed); return `M${pt(p[0])} ${run(s, 0, closed ? 0 : s.length)}${closed ? 'Z' : ''}`; };
/** a pointed leaf from base to tip with a midrib and veins; returns the outline and the lines */
function leaf(b: Pt, t: Pt, w: number, n: number, slant = 0.14): { out: string; veins: string } {
  const mid = lerp(b, t, 0.5);
  const dx = t[0] - b[0];
  const dy = t[1] - b[1];
  const l = Math.hypot(dx, dy);
  const nx = -dy / l;
  const ny = dx / l;
  const c1: Pt = [mid[0] + nx * w * 1.7, mid[1] + ny * w * 1.7];
  const c2: Pt = [mid[0] - nx * w * 1.7, mid[1] - ny * w * 1.7];
  const q = (c: Pt, u: number): Pt => [(1 - u) * (1 - u) * b[0] + 2 * (1 - u) * u * c[0] + u * u * t[0], (1 - u) * (1 - u) * b[1] + 2 * (1 - u) * u * c[1] + u * u * t[1]];
  const out = `M${pt(b)} Q${pt(c1)} ${pt(t)} Q${pt(c2)} ${pt(b)}Z`;
  const v: string[] = [`M${pt(b)} L${pt(t)}`];
  for (let k = 1; k <= n; k++) {
    const u = (k / (n + 1)) * 0.92;
    const m = lerp(b, t, u);
    const u2 = Math.min(0.97, u + slant);
    v.push(`M${pt(m)} L${pt(q(c1, u2))} M${pt(m)} L${pt(q(c2, u2))}`);
  }
  return { out, veins: v.join(' ') };
}

/** a palm frond: a curved spine with a pair of narrow leaflets at every step (each leaflet is a closed shape) */
function frond(p0: Pt, pc: Pt, p1: Pt, steps: number, len: number, hw = 2.2, ang = 58): { spine: string; leaflets: string } {
  const q = (t: number): Pt => [(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * pc[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * pc[1] + t * t * p1[1]];
  const spine = `M${pt(p0)} Q${pt(pc)} ${pt(p1)}`;
  const o: string[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = 0.08 + (0.88 * (i - 1)) / (steps - 1);
    const b = q(t);
    const a = q(t + 0.01);
    const tg = Math.atan2(a[1] - b[1], a[0] - b[0]);
    const L = len * (0.45 + 0.55 * Math.sin(Math.PI * Math.pow(t, 0.75)));
    for (const sd of [-1, 1]) {
      const th = tg + (sd * ang * Math.PI) / 180;
      const e: Pt = [b[0] + L * Math.cos(th), b[1] + L * Math.sin(th)];
      const m = lerp(b, e, 0.5);
      const c1: Pt = [m[0] - Math.sin(th) * 2 * hw, m[1] + Math.cos(th) * 2 * hw];
      const c2: Pt = [m[0] + Math.sin(th) * 2 * hw, m[1] - Math.cos(th) * 2 * hw];
      o.push(`M${pt(b)} Q${pt(c1)} ${pt(e)} Q${pt(c2)} ${pt(b)}Z`);
    }
  }
  return { spine, leaflets: o.join(' ') };
}
const frondPieces = (p0: Pt, pc: Pt, p1: Pt, steps: number, len: number, hw = 2.2): Piece[] => { const fr = frond(p0, pc, p1, steps, len, hw); return [P(fr.spine, 1.3), P(fr.leaflets)]; };

const bothWings = (p: Piece): Piece[] => [p, mp(p, 0, 0, true)];

const EAGLE: Lesson = {
  id: 'bird-eagle', af: 'Visarend bo die berge', en: 'Eagle above the mountains', level: 4, size: 200,
  steps: [
    [P(E_BODY), P(E_HEAD)],
    [P(E_BEAK), spot(73, 34, 1.2), P('M84 38 Q76 39 70 43', 0.7)],
    [P(circ(95, 31, 4.8)), spot(95, 31, 2.5), spot(93.8, 29.6, 0.9), P('M88 25 Q96 21 105 26')],
    [P(E_LESSER), P(tr(E_LESSER, 0, 0, true))],
    bothWings(E_PRIM),
    bothWings(E_SEC),
    bothWings(E_COV),
    [E_QC.length ? quills(E_LP.slice(0, 7), E_T, 6) : P(''), mp(quills(E_LP.slice(0, 7), E_T, 6), 0, 0, true), quills(E_LP.slice(6), E_S, 4), mp(quills(E_LP.slice(6), E_S, 4), 0, 0, true)],
    [fan(E_TB, E_TT, 4)],
    [feathers(E_BODY, { x: 84, y: 62, w: 32, h: 66 }, 9, 0.6), P('M104 28 Q107 32 105 38 M109 26 Q112 32 110 40 M102 42 Q104 46 102 49', 0.6)],
    [scales(E_LESSER, { x: 28, y: 38, w: 58, h: 36 }, 4, 0.55), scales(tr(E_LESSER, 0, 0, true), { x: 114, y: 38, w: 58, h: 36 }, 4, 0.55)],
    [P(E_FAR)],
    [P(cap(E_RIDGE, 2)), P(cap(E_RIDGE, 4)), P(cap(E_RIDGE, 12)), P(cap(E_RIDGE, 14))],
    [P(`M24 114 L28 128 L24 142 L26 ${f(nY(26))}`), P(`M44 122 L46 136 L42 150 L44 ${f(nY(44))}`), P(`M162 114 L158 128 L164 142 L160 ${f(nY(160))}`), P(`M182 118 L180 132 L184 146 L182 ${f(nY(182))}`)],
    [hatch(`M24 114 L34 128 L44 122 L46 136 L42 150 L44 ${f(nY(44))} L26 ${f(nY(26))} L24 142 L28 128Z`, { x: 24, y: 114, w: 22, h: 54 }, 65, 3.5, 0.5), hatch(`M162 114 L172 126 L182 118 L180 132 L184 146 L182 ${f(nY(182))} L160 ${f(nY(160))} L164 142 L158 128Z`, { x: 158, y: 114, w: 26, h: 54 }, 65, 3.5, 0.5)],
    [P('M58 170 L62 162 L66 170Z M66 171 L71 161 L76 171Z M124 171 L129 162 L134 171Z M134 170 L138 163 L142 170Z')],
    [P(E_GROUND), ...pine(16, 196, 24), ...pine(30, 194, 20)],
    [...pine(172, 196, 24), ...pine(186, 194, 20), P(ellipsePath(100, 192, 30, 5)), waves(ellipsePath(100, 192, 30, 5), { x: 70, y: 188, w: 60, h: 10 }, 4, 4, 0.5)],
    [P('M44 190 L48 184 L56 183 L60 190Z'), P('M140 192 L143 186 L150 185 L154 192Z'), P('M62 197 L64 191 L66 197 M68 197 L71 190 L73 197 M126 197 L128 191 L130 197 M132 197 L135 190 L137 197', 0.8)],
    [P(circ(172, 18, 8)), P(ray(172, 18, 11, 15, 12), 0.8)],
    [P(cloud(30, 22, 0.8)), P(cloud(122, 14, 0.6)), P(cloud(62, 12, 0.5))],
  ],
};



// ===================== 2. PEACOCK =====================
const PC: Pt = [100, 140];
const pp = (r: number, a: number): Pt => [PC[0] + r * Math.cos((a * Math.PI) / 180), PC[1] + r * Math.sin((a * Math.PI) / 180)];
const rotEllipse = (c: Pt, maj: number, min: number, deg: number): string => {
  const u: Pt = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  const a: Pt = [c[0] - u[0] * maj, c[1] - u[1] * maj];
  const b: Pt = [c[0] + u[0] * maj, c[1] + u[1] * maj];
  return `M${pt(a)} A${f(maj)} ${f(min)} ${f(deg)} 1 0 ${pt(b)} A${f(maj)} ${f(min)} ${f(deg)} 1 0 ${pt(a)}Z`;
};
const PK_N = 17;
const PK_A0 = 172;
const PK_DA = 196 / PK_N;
const pkIdx = Array.from({ length: PK_N }, (_, i) => i);
const pkMid = (i: number): number => PK_A0 + (i + 0.5) * PK_DA;
const PK_INNER = pkIdx.map((i) => { const a = PK_A0 + i * PK_DA; const b = a + PK_DA; return `M${pt(pp(56, a))} L${pt(pp(74, a))} A74 74 0 0 1 ${pt(pp(74, b))} L${pt(pp(56, b))} A56 56 0 0 0 ${pt(pp(56, a))}Z`; }).join(' ');
const PK_OUTER = pkIdx.map((i) => { const a = PK_A0 + i * PK_DA; const b = a + PK_DA; return `M${pt(pp(74, a))} L${pt(pp(96, a))} Q${pt(pp(101, (a + b) / 2))} ${pt(pp(96, b))} L${pt(pp(74, b))} A74 74 0 0 0 ${pt(pp(74, a))}Z`; }).join(' ');
const PK_EYE1 = pkIdx.map((i) => rotEllipse(pp(85, pkMid(i)), 6.6, 4.3, pkMid(i))).join(' ');
const PK_EYE2 = pkIdx.map((i) => rotEllipse(pp(85, pkMid(i)), 4.2, 2.6, pkMid(i))).join(' ');
const PK_EYE3 = pkIdx.map((i) => rotEllipse(pp(85, pkMid(i)), 1.9, 1.2, pkMid(i))).join(' ');
const PK_RACHIS = pkIdx.map((i) => `M${pt(pp(58, pkMid(i)))} L${pt(pp(72, pkMid(i)))} M${pt(pp(75.5, pkMid(i)))} L${pt(pp(78.2, pkMid(i)))}`).join(' ');
const PK_BARBS = pkIdx.map((i) => { const m = pkMid(i); return `M${pt(pp(60, m))} L${pt(pp(66, m - 3))} M${pt(pp(60, m))} L${pt(pp(66, m + 3))} M${pt(pp(66, m))} L${pt(pp(72, m - 3))} M${pt(pp(66, m))} L${pt(pp(72, m + 3))}`; }).join(' ');
const PK_FRINGE = pkIdx.map((i) => { const m = pkMid(i); return `M${pt(pp(97, m))} L${pt(pp(100, m))} M${pt(pp(96.5, m - 2.6))} L${pt(pp(99, m - 3.6))} M${pt(pp(96.5, m + 2.6))} L${pt(pp(99, m + 3.6))}`; }).join(' ');
const PK_NECK = 'M94 114.7 C92 124 90 132 86 138 L114 138 C110 132 108 124 106 114.7 A8.5 9.5 0 0 1 94 114.7 Z';
const PK_HEAD = ellipsePath(100, 108, 8.5, 9.5);
const PK_BODY = 'M86 138 C68 142 66 174 88 178 L112 178 C134 174 132 142 114 138 Z';
const PK_GROUND = 'M0 176 Q40 172 88 178 L112 178 Q160 172 200 176 L200 200 L0 200 Z';
const flower = (x: number, y: number, r = 5.5): Piece => petals(x, y, 1.6, r, 5, 0.55, false, -90);

const PEACOCK: Lesson = {
  id: 'bird-peacock', af: 'Pou met sy waaier', en: 'Peacock with fanned tail', level: 4, size: 200,
  steps: [
    [P(PK_BODY), P(PK_NECK)],
    [P(PK_HEAD), P('M91.8 105.5 L82.5 109.5 L91.9 111.2 A8.5 9.5 0 0 1 91.8 105.5Z')],
    [P(circ(97, 106, 2.6)), spot(97, 106, 1.3), P('M96 99.5 L92 91 M99 98.7 L98 89.5 M102 98.7 L104 89.5 M105 99.5 L109 91'), spot(92, 90, 1.5), spot(98, 88.5, 1.5), spot(104, 88.5, 1.5), spot(109, 90, 1.5)],
    [P(PK_INNER)],
    [P(PK_OUTER)],
    [P(PK_EYE1)],
    [P(PK_EYE2), { d: PK_EYE3, dot: true }],
    [P(PK_RACHIS, 0.6), P(PK_BARBS, 0.5), P(PK_FRINGE, 0.6)],
    [scales(PK_NECK, { x: 84, y: 112, w: 32, h: 28 }, 3, 0.5), P('M80 150 Q72 164 86 174 M120 150 Q128 164 114 174', 0.7)],
    [feathers(PK_BODY, { x: 66, y: 140, w: 68, h: 40 }, 7, 0.5)],
    [P(PK_GROUND), P('M20 184 L22 178 L24 184 M26 184 L29 177 L31 184 M160 186 L162 179 L164 186 M166 186 L169 178 L171 186 M70 188 L72 183 L74 188 M130 189 L132 184 L134 189', 0.8)],
    [flower(34, 190), flower(58, 193), flower(146, 191), flower(178, 188), flower(188, 196), flower(12, 194)],
    [P(circ(24, 24, 8)), P(ray(24, 24, 11, 15, 12), 0.8)],
    [P(cloud(120, 24, 0.7)), P(cloud(150, 14, 0.6)), P('M60 22 Q64 17 68 22 Q72 17 76 22 M168 36 Q171 32 174 36 Q177 32 180 36', 0.9)],
  ],
};


// ===================== 3. SCARLET MACAW =====================
const M_BODY = 'M62 32 C66 20 84 16 94 24 C104 30 108 44 106 56 C112 70 122 92 122 110 L108 124 L80 124 C68 112 64 98 64 86 C61 76 61 70 62 64 L62 54 Q57 44 62 32 Z';
const M_BEAK = 'M62 32 C50 26 38 30 38 46 C38 56 40 62 46 71 C46 62 54 56 62 54 Q57 44 62 32 Z';
const M_LOWER = 'M62 54 C54 56 46 62 46 71 C52 70 58 68 62 64 Z';
const M_PATCH = 'M62 34 C68 32 78 32 82 40 C84 48 78 54 70 55 C66 55 63 55 62 54 Q57 44 62 34 Z';
const M_WP: Pt[] = ([[93, 60], [84, 70], [79, 84], [80, 96], [85, 108], [93, 118], [102, 127], [108, 118], [113, 106], [116, 94], [116, 82], [112, 70], [103, 61]] as Pt[]).map(([x, y]) => [x - 5, y]);
const M_WS = crSegs(M_WP, true);
const mw = (i: number): Pt => vx(M_WS, i);
const M_R1 = `M${pt(mw(0))} ${run(M_WS, 0, 2)} L${pt(mw(10))} ${run(M_WS, 10, 0)}Z`;
const M_R2 = `M${pt(mw(2))} ${run(M_WS, 2, 3)} L${pt(mw(9))} ${run(M_WS, 9, 10)}Z`;
const M_R3 = `M${pt(mw(3))} ${run(M_WS, 3, 4)} L${pt(mw(8))} ${run(M_WS, 8, 9)}Z`;
const M_R4 = `M${pt(mw(4))} ${run(M_WS, 4, 8)}Z`;
const M_D1 = lerp(mw(4), mw(8), 0.34);
const M_D2 = lerp(mw(4), mw(8), 0.68);
const M_TB: Pt[] = [[122, 110], [119.2, 112.8], [116.4, 115.6], [113.6, 118.4], [110.8, 121.2], [108, 124]];
const M_TT: Pt[] = [[158, 168], [152, 178], [143, 187], [133, 193], [122, 196], [112, 196]];
const M_BAND = `M${M_TB.map((b, i) => pt(lerp(b, M_TT[i], 0.62))).join(' L')}`;
const M_BRL = 'M0 134 L108.6 134 L109.2 146 L0 146 Z';
const M_BRR = 'M136.9 134 L200 134 L200 146 L144.3 146 Z';

const MACAW: Lesson = {
  id: 'bird-macaw', af: 'Skarlakenrooi ara', en: 'Scarlet macaw on a branch', level: 4, size: 200,
  steps: [
    [P(M_BODY)],
    [P(M_BEAK), P(M_LOWER), spot(44, 41, 1.3)],
    [P(M_PATCH), P(circ(73, 43, 4.2)), spot(73, 43, 2.2), spot(71.8, 41.6, 0.9)],
    [P('M66 39 Q72 37 78 40 M66 49 Q72 52 77 50', 0.6), P('M70 28 Q78 26 84 30 M86 38 Q90 36 94 40 M84 46 Q90 46 94 50 M80 54 Q88 56 92 62', 0.6)],
    [P(M_R1), P(M_R2), P(M_R3)],
    [P(M_R4), P(`M${pt(M_D1)} L${pt(mw(6))} M${pt(M_D2)} L${pt(mw(6))}`)],
    [fan(M_TB, M_TT, 3)],
    [P(M_BAND, 0.9)],
    [P('M82 124 L92 124 Q94 130 94 134 L82 134 Q80 130 82 124Z M95 124 L105 124 Q106 130 104 134 L95 134 Z'), P('M85 128 L85 134 M89 128 L89 134 M98 128 L98 134 M102 128 L102 134', 0.6)],
    [P(M_BRL), P(M_BRR)],
    [P('M6 139 Q22 137 38 139 M46 142 Q62 140 78 142 M12 143.5 Q24 142 30 143.5 M84 138.5 Q96 137 106 139', 0.6, ), P('M150 139 Q165 137 180 139 M156 143 Q172 141 192 143', 0.6), P(ellipsePath(56, 139.5, 3.2, 2))],
    [scales(M_R1, { x: 74, y: 60, w: 40, h: 26 }, 3.5, 0.5), P('M64 70 Q70 74 66 80 M68 90 Q74 96 70 104 M80 112 Q84 118 80 122', 0.6), P('M98 40 Q102 46 100 52 M102 52 Q106 58 103 64 M96 30 Q100 34 99 38', 0.6)],
    frondPieces([20, 122], [18, 62], [30, 12], 10, 16),
    frondPieces([178, 98], [176, 52], [140, 12], 10, 24),
    frondPieces([4, 172], [50, 186], [92, 172], 10, 20),
    frondPieces([176, 198], [178, 176], [168, 154], 5, 14),
    [flower(174, 121, 10), spot(174, 121, 1.8), P('M174 121 L174 112 M174 121 L167 117 M174 121 L181 117', 0.6)],
  ],
};

// ===================== 4. FLAMINGO =====================
const WY = 142;
const F_BODY_P: Pt[] = [[98, 58], [112, 56], [130, 58], [146, 64], [160, 72], [146, 84], [130, 96], [112, 100], [96, 94], [86, 84], [84, 74], [86, 70]];
const F_BS = crSegs(F_BODY_P, true);
const F_BODY = `M${pt(F_BODY_P[0])} ${run(F_BS, 0, 0)}Z`;
const F_HEAD_P: Pt[] = [[82.1, 9.9], [76, 5], [69, 7], [66, 11], [67, 16], [72, 18], [77.9, 14.1]];
const F_HS = crSegs(F_HEAD_P, true);
const F_HEAD = `M${pt(F_HEAD_P[0])} ${run(F_HS, 0, 0)}Z`;
const F_NC: Pt[] = [[92, 64], [80, 54], [76, 40], [84, 28], [86, 18], [80, 12]];
const F_NW = [11, 9, 8, 7, 6.4, 6];
const [F_NL0, F_NR0] = ribbon(F_NC, F_NW);
const F_NL: Pt[] = [F_BODY_P[11], F_NL0[1], F_NL0[2], F_NL0[3], F_NL0[4], F_HEAD_P[6]];
const F_NR: Pt[] = [F_BODY_P[0], F_NR0[1], F_NR0[2], F_NR0[3], F_NR0[4], F_HEAD_P[0]];
const F_NLS = crSegs(F_NL);
const F_NRS = crSegs(F_NR);
const F_NECK = `M${pt(F_NL[0])} ${runO(F_NLS, 0, 5)} ${run(F_HS, 6, 0)} ${runO(F_NRS, 5, 0)} ${run(F_BS, 0, 11, true)}Z`;
const F_BEAK = `M${pt(F_HEAD_P[3])} C61 9 56 11 54 17 L52 25 C57 23 59 20 60 18 C63 18 65 17.5 ${pt(F_HEAD_P[4])} ${run(F_HS, 4, 3, true)}Z`;
const F_WP: Pt[] = [[100, 68], [114, 63], [134, 65], [148, 71], [152, 76], [138, 83], [122, 86], [108, 84], [100, 76]];
const F_WS = crSegs(F_WP, true);
const F_WING = `M${pt(F_WP[0])} ${run(F_WS, 0, 0)}Z`;
const F_WFRONT = `M${pt(F_WP[6])} ${run(F_WS, 6, 2)} Q128 76 ${pt(F_WP[6])}Z`;
const F_WBACK = `M${pt(F_WP[2])} ${run(F_WS, 2, 6)} Q128 76 ${pt(F_WP[2])}Z`;
const legR = (a: Pt[], w: number): string => { const [l, r] = ribbon(a, a.map(() => w)); const ls = crSegs(l); const rs = crSegs(r); return `M${pt(l[0])} ${runO(ls, 0, l.length - 1)} L${pt(r[r.length - 1])} ${runO(rs, r.length - 1, 0)}Z`; };
const F_LEG1 = legR([[116, 97], [118, 118], [112, WY]], 4);
const F_LEG2 = legR([[106, 98], [98, 118], [100, WY]], 4);
const flip = (d: string, y0: number, k: number): string => d.replace(/([MLCQ])([^MLCQZ]*)/g, (_m, c: string, a: string) => { const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number); const o: string[] = []; for (let i = 0; i + 1 < n.length; i += 2) o.push(`${f(n[i])} ${f(y0 + (y0 - n[i + 1]) * k)}`); return c + o.join(' '); });
const ripple = (x: number, y: number, r: number): string => `M${f(x - r)} ${f(y)} Q${f(x)} ${f(y + r * 0.28)} ${f(x + r)} ${f(y)}`;
const pad = (cx: number, cy: number, rx: number, a0: number, a1: number): string => {
  const ry = rx * 0.34;
  const e = (a: number): Pt => [cx + rx * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180)];
  return `M${f(cx)} ${f(cy)} L${pt(e(a0))} A${f(rx)} ${f(ry)} 0 1 0 ${pt(e(a1))}Z`;
};
const F_ISL_L = `M0 ${WY} L0 128 Q30 120 60 130 Q80 138 92 ${WY} Z`;
const F_ISL_R = `M128 ${WY} Q150 130 180 126 Q195 124 200 128 L200 ${WY} Z`;
const FK = 0.42;
const F_REFL = [F_BODY, F_NECK, F_HEAD].map((d) => flip(d, WY, FK));

const FLAMINGO: Lesson = {
  id: 'bird-flamingo', af: 'Flamink in die water', en: 'Flamingo in the lake', level: 4, size: 200,
  steps: [
    [P(F_BODY), P(F_NECK)],
    [P(F_HEAD), P(F_BEAK), { d: 'M52.5 20 L52 25 L55 23.5 Z', dot: true }],
    [P(circ(72.5, 10, 2.2)), spot(72.5, 10, 1.2), P('M68 7.5 Q72 6 76 8', 0.7)],
    [P(F_LEG1), P(F_LEG2)],
    [P(F_WING), P(`M${pt(F_WP[6])} Q128 76 ${pt(F_WP[2])}`)],
    [feathers(F_WFRONT, { x: 98, y: 62, w: 40, h: 28 }, 6, 0.55), hatch(F_WBACK, { x: 120, y: 62, w: 36, h: 28 }, 12, 3.2, 0.5)],
    [P('M88 80 Q94 74 92 68 M90 88 Q98 84 96 78 M120 92 Q126 94 132 90', 0.7), scales(F_NECK, { x: 70, y: 8, w: 32, h: 60 }, 3.2, 0.45)],
    [P(`M0 ${WY} L200 ${WY}`)],
    [P(ripple(116, WY + 3, 11), 0.8), P(ripple(116, WY + 7, 17), 0.7), P(ripple(100, WY + 3, 11), 0.8), P(ripple(100, WY + 7, 17), 0.7)],
    [P(F_REFL[0]), P(F_REFL[1]), P(F_REFL[2])],
    [waves(F_REFL[0], { x: 80, y: 142, w: 90, h: 40 }, 3.4, 3, 0.5), waves(F_REFL[1], { x: 60, y: 142, w: 50, h: 60 }, 3.4, 3, 0.5)],
    [P(F_ISL_L), P(F_ISL_R)],
    [leaves(F_ISL_L, { x: 0, y: 118, w: 92, h: 26 }, 6, 0.6), leaves(F_ISL_R, { x: 128, y: 118, w: 72, h: 26 }, 6, 0.6)],
    [P(pad(32, 160, 14, -25, 25)), P(pad(46, 186, 13, 200, 250)), P(pad(176, 158, 13, 160, 210)), P(pad(150, 189, 12, -20, 30)), P(pad(112, 192, 9, 40, 90))],
    [petals(32, 160, 1.5, 7, 6, 0.55), petals(176, 158, 1.5, 7, 6, 0.55), petals(150, 189, 1.5, 6, 6, 0.55)],
    [P(leaf([6, 200], [10, 158], 2.6, 0).out), P(leaf([14, 200], [20, 166], 2.4, 0).out), P(leaf([190, 200], [186, 160], 2.6, 0).out), P(leaf([198, 200], [194, 170], 2.4, 0).out), P(leaf([182, 200], [174, 172], 2.2, 0).out)],
    [P(circ(172, 36, 13)), P(ray(172, 36, 16, 21, 14), 0.8)],
    [P(cloud(106, 30, 0.8)), P(cloud(16, 24, 0.9)), P('M130 14 Q133 10 136 14 Q139 10 142 14 M146 26 Q149 22 152 26 Q155 22 158 26', 0.9)],
  ],
};

// ===================== 5. SWAN =====================
const bez = (a: Pt, b: Pt, c: Pt, d: Pt, t: number): Pt => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; };
const S_BP: Pt[] = [[70, 130], [62, 118], [62, 104], [68, 94], [84, 88], [100, 84], [122, 82], [146, 80], [166, 76], [174, 84], [164, 100], [150, 118], [136, 130]];
const S_BS = crSegs(S_BP);
const S_BODY = `M${pt(S_BP[0])} ${runO(S_BS, 0, 12)}Z`;
const S_HEAD_P: Pt[] = [[61.1, 23.5], [56, 19.5], [50, 20.5], [47, 23], [47, 27], [51, 29.5], [54.9, 28.5]];
const S_HS = crSegs(S_HEAD_P, true);
const S_HEAD = `M${pt(S_HEAD_P[0])} ${run(S_HS, 0, 0)}Z`;
const S_NC: Pt[] = [[76, 91], [66, 80], [62, 64], [68, 50], [66, 36], [58, 26]];
const [S_NL0, S_NR0] = ribbon(S_NC, [18, 14, 11, 10, 9, 8]);
const S_NL: Pt[] = [S_BP[3], S_NL0[1], S_NL0[2], S_NL0[3], S_NL0[4], S_HEAD_P[6]];
const S_NR: Pt[] = [S_BP[4], S_NR0[1], S_NR0[2], S_NR0[3], S_NR0[4], S_HEAD_P[0]];
const S_NLS = crSegs(S_NL);
const S_NRS = crSegs(S_NR);
const S_NECK = `M${pt(S_NL[0])} ${runO(S_NLS, 0, 5)} ${run(S_HS, 6, 0)} ${runO(S_NRS, 5, 0)} ${runO(S_BS, 4, 3)}Z`;
const S_TIP: Pt = [28, 32];
const S_BT: [Pt, Pt] = [[41, 22], [33, 26]];
const S_BB: [Pt, Pt] = [[33, 35], [41, 31]];
const S_BEAK = `M${pt(S_HEAD_P[3])} C${pt(S_BT[0])} ${pt(S_BT[1])} ${pt(S_TIP)} C${pt(S_BB[0])} ${pt(S_BB[1])} ${pt(S_HEAD_P[4])} ${run(S_HS, 4, 3, true)}Z`;
const S_KNOB = `M${pt(bez(S_HEAD_P[3], S_BT[0], S_BT[1], S_TIP, 0.3))} L${pt(bez(S_TIP, S_BB[0], S_BB[1], S_HEAD_P[4], 0.72))}`;
const S_WB: Pt[] = [[94, 106], [103, 102], [112, 99], [121, 97], [130, 96], [139, 96], [148, 96]];
const S_WT: Pt[] = [S_WB[0], [100, 95], [112, 89], [127, 86], [140, 87], [148, 91], S_WB[6]];
const S_WTIP: Pt[] = S_WB.map(([x, y], i) => [x + 14 + i * 0.6, y + 17 - i * 0.5]);
const S_WTS = crSegs(S_WT);
const S_WCOV = `M${pt(S_WB[0])} ${runO(S_WTS, 0, 6)} ${S_WB.slice(0, 6).reverse().map((q) => `L${pt(q)}`).join(' ')}Z`;
const S_WFAN = fan(S_WB, S_WTIP, 3);
const S_REFL = [S_BODY, S_NECK, S_HEAD].map((d) => flip(d, 130, 0.45));
const S_HILL = `M0 72 L0 56 Q24 50 40 62 Q46 66 50 72 Z`;
const S_RIDGE: Pt[] = [[88, 72], [96, 58], [112, 52], [126, 44], [146, 28], [158, 44], [170, 40], [184, 30], [200, 46]];
const S_MOUNT = `M${S_RIDGE.map(pt).join(' L')} L200 72 Z`;
const reed = (x: number, y0: number, y1: number, lean: number, cat = false): Piece[] => {
  const l = leaf([x, y0], [x + lean, y1], 2.4, 0);
  const o: Piece[] = [P(l.out)];
  if (cat) o.push(P(ellipsePath(x + lean * 1.0, y1 - 9, 2.8, 8)));
  return o;
};

const SWAN: Lesson = {
  id: 'bird-swan', af: 'Swaan op die meer', en: 'Swan on the lake', level: 4, size: 200,
  steps: [
    [P(S_BODY), P(S_NECK)],
    [P(S_HEAD), P(S_BEAK), P(S_KNOB)],
    [spot(51.5, 23.5, 1.7), spot(50.8, 22.8, 0.6), spot(32, 28, 1)],
    [P(S_WCOV)],
    [S_WFAN, quills(S_WB, S_WTIP, 3)],
    [scales(S_WCOV, { x: 92, y: 84, w: 60, h: 24 }, 4, 0.5), fur(`M72 100 L92 100 L92 129 L72 129 Z`, { x: 70, y: 98, w: 24, h: 34 }, 6, 20, 0.5), P('M62 112 Q66 106 72 108', 0.6)],
    [P('M70 130 Q52 134 32 130 M136 130 Q156 134 176 130 M66 134 Q50 139 36 135 M142 134 Q158 139 172 135', 0.8)],
    [P(S_REFL[0]), P(S_REFL[1]), P(S_REFL[2])],
    [waves(S_REFL[0], { x: 60, y: 130, w: 120, h: 30 }, 3.6, 3, 0.5), waves(S_REFL[1], { x: 40, y: 130, w: 60, h: 70 }, 3.6, 3, 0.5)],
    [P(S_MOUNT)],
    [P(cap(S_RIDGE, 4)), P(cap(S_RIDGE, 7)), hatch('M88 72 L96 62 L112 56 L126 52 L138 46 L146 44 L158 52 L170 48 L184 44 L200 52 L200 72Z', { x: 88, y: 44, w: 112, h: 28 }, 70, 5, 0.45)],
    [P(S_HILL), leaves(S_HILL, { x: 0, y: 50, w: 50, h: 24 }, 5, 0.6)],
    [...reed(188, 200, 96, -4, true), ...reed(196, 200, 110, -2), ...reed(180, 200, 116, 3), ...reed(172, 200, 134, 2, true)],
    [P(pad(120, 172, 14, -25, 25)), P(pad(150, 190, 13, 200, 250)), P(pad(96, 192, 11, 40, 90)), P(pad(24, 170, 13, 160, 210)), P(pad(12, 192, 10, -20, 30))],
    [petals(120, 172, 1.5, 7, 6, 0.55), petals(24, 170, 1.5, 7, 6, 0.55)],
    [P(circ(108, 20, 8)), P(ray(108, 20, 11, 15, 12), 0.8)],
    [P(cloud(136, 14, 0.8)), P(cloud(6, 14, 0.8)), P('M170 26 Q173 22 176 26 Q179 22 182 26 M80 36 Q83 32 86 36 Q89 32 92 36', 0.9)],
  ],
};

// ===================== 6. HUMMINGBIRD =====================
const H_HC: Pt = [84, 72];
const H_HR = 11;
const hp = (deg: number): Pt => [H_HC[0] + H_HR * Math.cos((deg * Math.PI) / 180), H_HC[1] + H_HR * Math.sin((deg * Math.PI) / 180)];
const H_PA = hp(50);
const H_PB = hp(140);
const H_BACK: [Pt, Pt, Pt, Pt] = [H_PA, [104, 84], [118, 98], [122, 112]];
const H_HEAD = ellipsePath(84, 72, 11, 11);
const H_BODY = `M${pt(H_PB)} C70 96 84 118 104 128 L122 112 C118 98 104 84 ${pt(H_PA)} A11 11 0 0 1 ${pt(H_PB)}Z`;
const H_BEAK = `M${pt(hp(190))} L47.5 91 L${pt(hp(170))} A11 11 0 0 1 ${pt(hp(190))}Z`;
const H_TB: Pt[] = [0, 1, 2, 3, 4].map((k) => lerp([122, 112], [104, 128], k / 4));
const H_TT: Pt[] = [[148, 136], [146, 148], [138, 157], [126, 160], [112, 158]];
const hb = (t: number): Pt => bez(H_BACK[0], H_BACK[1], H_BACK[2], H_BACK[3], t);
const H_NB: Pt[] = [0.44, 0.52, 0.6, 0.68, 0.76, 0.84].map(hb);
const H_NT: Pt[] = [[138, 34], [148, 40], [155, 50], [160, 62], [162, 74], [160, 86]];
const H_FB: Pt[] = [0.1, 0.16, 0.22, 0.28, 0.34, 0.4].map(hb);
const H_FT: Pt[] = [[104, 26], [112, 20], [120, 22], [125, 28], [127, 36], [126, 46]];
const H_GORGET = smooth([[77, 85], [86, 88], [90, 94], [86, 102], [79, 100], [75, 92]], true);
const H_TUBE = 'M40 78 Q24 82 10 100 Q26 108 40 106 A7 14 0 0 1 40 78Z';
const H_MOUTH = ellipsePath(40, 92, 7, 14);
const H_STEM = 'M10 100 Q4 140 14 175.6';
const H_GROUND = 'M0 178 Q50 168 100 176 Q150 184 200 172 L200 200 L0 200 Z';

const hleaf = (b: Pt, t: Pt, w: number, n: number): Piece[] => { const l = leaf(b, t, w, n); return [P(l.out), P(l.veins, 0.6)]; };
const H_FLOWER_TL = petals(24, 30, 3, 15, 5, 0.62);
const H_FLOWER_BR = petals(172, 160, 3, 14, 5, 0.62);

const HUMMINGBIRD: Lesson = {
  id: 'bird-hummingbird', af: 'Kolibrie by die blom', en: 'Hummingbird at the flower', level: 4, size: 200,
  steps: [
    [P(H_BODY), P(H_HEAD)],
    [P(H_BEAK), spot(80, 69, 2), spot(79.3, 68.3, 0.7)],
    [fan(H_TB, H_TT, 3)],
    [fan(H_FB, H_FT, 4)],
    [fan(H_NB, H_NT, 4)],
    [quills(H_FB, H_FT, 4, 0.8), quills(H_NB, H_NT, 4, 0.8)],
    [P(H_GORGET), P('M80 90 L86 92 M79 95 L85 97', 0.6)],
    [P('M99 100 Q104 108 100 116 M108 104 Q112 110 108 118', 0.6), scales('M96 98 L112 104 L106 118 L98 122 L92 110Z', { x: 90, y: 96, w: 24, h: 28 }, 3, 0.5)],
    [P(H_TUBE), P(H_MOUTH)],
    [P('M14 98 Q26 94 36 90 M13 101 Q26 100 34 96 M14 103 Q26 106 34 102', 0.6), P(H_STEM, 1.2)],
    hleaf([8, 139], [36, 128], 5, 3),
    hleaf([10, 157], [38, 150], 5, 3),
    [H_FLOWER_TL, spot(24, 30, 2.4)],
    [H_FLOWER_BR, spot(172, 160, 2.4), ...hleaf([172, 175], [150, 168], 4, 2)],
    [petals(82, 146, 3, 13, 5, 0.62), spot(82, 146, 2.2), P('M82 159 Q80 166 84 174', 1.2), petals(60, 152, 3, 10, 5, 0.62), spot(60, 152, 2), P('M60 162 Q61 168 60 172.5', 1.2)],
    [P(H_GROUND), P('M30 186 L32 179 L34 186 M36 186 L39 178 L41 186 M70 190 L72 183 L74 190 M120 190 L122 183 L124 190 M126 190 L129 182 L131 190 M180 186 L182 180 L184 186', 0.8)],
    [flower(54, 192, 5), flower(94, 190, 5), flower(150, 193, 5), flower(190, 194, 4)],
    [P(circ(182, 16, 9)), P(ray(182, 16, 12, 16, 12), 0.8)],
    [P(cloud(60, 10, 0.6)), P('M132 14 Q142 12 150 20 M166 54 Q172 60 172 70 M44 54 Q50 52 56 56', 0.8)],
  ],
};
  return [EAGLE, PEACOCK, MACAW, FLAMINGO, SWAN, HUMMINGBIRD];
}

export const BIRDS: Lesson[] = lazyScenes([
  ['bird-eagle', 'Visarend bo die berge', 'Eagle above the mountains'],
  ['bird-peacock', 'Pou met sy waaier', 'Peacock with fanned tail'],
  ['bird-macaw', 'Skarlakenrooi ara', 'Scarlet macaw on a branch'],
  ['bird-flamingo', 'Flamink in die water', 'Flamingo in the lake'],
  ['bird-swan', 'Swaan op die meer', 'Swan on the lake'],
  ['bird-hummingbird', 'Kolibrie by die blom', 'Hummingbird at the flower']
], build, 200);
