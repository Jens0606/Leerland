// Detailed pictures of buildings: a castle, a lighthouse, a windmill, a Cape Dutch manor house, a church and the pyramids.
// (See owl.ts for how a picture is made.) A few helpers first: paths from points, arches, trees that are drawn
// as one clean silhouette, and a little geometry to stop a line where something else stands in front of it.
import { ellipsePath, bricks, shingles, grid, hatch, fur, waves, leaves, petals } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyScenes } from './lazy';

// The pictures are built together the first time one of them is opened (see lazy.ts); until then the list knows their names.
function build(): Lesson[] {

type Pt = [number, number];
type Nd = [number, number] | [number, number, number, number];
const r2 = (n: number): string => String(Math.round(n * 100) / 100);
const pts = (a: Pt[]): string => a.map((p) => `${r2(p[0])} ${r2(p[1])}`).join('L');
const poly = (a: Pt[]): string => `M${pts(a)}Z`;
const ln = (d: string, w?: number): Piece => (w ? { d, w } : { d });
const rect = (x: number, y: number, w: number, h: number): string => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
const rectH = (x: number, y: number, w: number, h: number): string => `M${x} ${y}V${y + h}H${x + w}V${y}Z`;
/** a round-topped window or door (clockwise) */
const arch = (cx: number, top: number, w: number, bottom: number): string => `M${cx - w / 2} ${bottom}V${top + w / 2}A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${top + w / 2}V${bottom}Z`;
/** the same, the other way round: a hole in a clip */
const archH = (cx: number, top: number, w: number, bottom: number): string => `M${cx - w / 2} ${bottom}H${cx + w / 2}V${top + w / 2}A${w / 2} ${w / 2} 0 0 0 ${cx - w / 2} ${top + w / 2}Z`;
/** a pointed (gothic) window or door */
const pw = (cx: number, top: number, w: number, bottom: number): string => `M${cx - w / 2} ${bottom}V${r2(top + w * 0.9)}Q${cx - w / 2} ${r2(top + w * 0.3)} ${cx} ${top}Q${cx + w / 2} ${r2(top + w * 0.3)} ${cx + w / 2} ${r2(top + w * 0.9)}V${bottom}Z`;
const pwH = (cx: number, top: number, w: number, bottom: number): string => `M${cx - w / 2} ${bottom}H${cx + w / 2}V${r2(top + w * 0.9)}Q${cx + w / 2} ${r2(top + w * 0.3)} ${cx} ${top}Q${cx - w / 2} ${r2(top + w * 0.3)} ${cx - w / 2} ${r2(top + w * 0.9)}Z`;
const circ = (cx: number, cy: number, r: number): string => ellipsePath(cx, cy, r, r);
const spot = (x: number, y: number, r: number): Piece => ({ d: `M${r2(x - r)} ${y} A${r} ${r} 0 1 0 ${r2(x + r)} ${y} A${r} ${r} 0 1 0 ${r2(x - r)} ${y}Z`, dot: true });
const box = (x: number, y: number, w: number, h: number) => ({ x, y, w, h });

/** a clip: an outline (clockwise) with holes (the other way round) */
const clipOf = (outer: string, ...holes: string[]): string => outer + holes.join('');

const rng = (seed: number): (() => number) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
};

// ---------- paths made of points and curves ----------
const toD = (n: Nd[]): string => `M${r2(n[0][0])} ${r2(n[0][1])}` + n.slice(1).map((p) => (p.length === 4 ? `Q${r2(p[2])} ${r2(p[3])} ${r2(p[0])} ${r2(p[1])}` : `L${r2(p[0])} ${r2(p[1])}`)).join('') + 'Z';
const tfNodes = (n: Nd[], f: (x: number, y: number) => Pt): Nd[] =>
  n.map((p) => {
    const a = f(p[0], p[1]);
    if (p.length === 4) {
      const c = f(p[2], p[3]);
      return [a[0], a[1], c[0], c[1]] as Nd;
    }
    return [a[0], a[1]] as Nd;
  });

// ---------- geometry ----------
const area = (a: Pt[]): number => a.reduce((s, p, i) => s + p[0] * a[(i + 1) % a.length][1] - a[(i + 1) % a.length][0] * p[1], 0);
const orient = (a: Pt[], clockwise: boolean): Pt[] => ((area(a) > 0) === clockwise ? a : [...a].reverse());
type Seg = [Pt, Pt];
/** the parts of a segment that lie outside a convex polygon */
function outside(seg: Seg, pg: Pt[]): Seg[] {
  const s = area(pg) > 0 ? 1 : -1;
  const [p0, p1] = seg;
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  let te = 0;
  let tl = 1;
  for (let i = 0; i < pg.length; i++) {
    const a = pg[i];
    const b = pg[(i + 1) % pg.length];
    const ex = b[0] - a[0];
    const ey = b[1] - a[1];
    const num = (ex * (p0[1] - a[1]) - ey * (p0[0] - a[0])) * s;
    const den = (ex * dy - ey * dx) * s;
    if (Math.abs(den) < 1e-9) {
      if (num < 0) return [seg];
      continue;
    }
    const t = -num / den;
    if (den > 0) te = Math.max(te, t);
    else tl = Math.min(tl, t);
  }
  if (te >= tl) return [seg];
  const res: Seg[] = [];
  if (te > 0.0001) res.push([p0, [p0[0] + dx * te, p0[1] + dy * te]]);
  if (tl < 0.9999) res.push([[p0[0] + dx * tl, p0[1] + dy * tl], p1]);
  return res;
}
/** the part of a polygon that lies inside a convex polygon (Sutherland-Hodgman) */
function clipPoly(subject: Pt[], convex: Pt[]): Pt[] {
  const s = area(convex) > 0 ? 1 : -1;
  let out = subject;
  for (let i = 0; i < convex.length; i++) {
    const a = convex[i];
    const b = convex[(i + 1) % convex.length];
    const side = (p: Pt): number => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * s;
    const input = out;
    out = [];
    for (let j = 0; j < input.length; j++) {
      const p = input[j];
      const q = input[(j + 1) % input.length];
      const sp = side(p);
      const sq = side(q);
      if (sp >= 0) out.push(p);
      if ((sp >= 0) !== (sq >= 0)) {
        const t = sp / (sp - sq);
        out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    }
    if (!out.length) break;
  }
  return out;
}
const hide = (segs: Seg[], covers: Pt[][]): Seg[] => covers.reduce((acc, c) => acc.flatMap((s) => outside(s, c)), segs);
const segsOf = (a: Pt[], closed: boolean): Seg[] => {
  const out: Seg[] = [];
  for (let i = 0; i < a.length - (closed ? 0 : 1); i++) out.push([a[i], a[(i + 1) % a.length]]);
  return out;
};
const segsD = (segs: Seg[]): string => {
  let d = '';
  let last: Pt | null = null;
  for (const [a, b] of segs) {
    if (!last || Math.abs(last[0] - a[0]) > 0.001 || Math.abs(last[1] - a[1]) > 0.001) d += `M${r2(a[0])} ${r2(a[1])}`;
    d += `L${r2(b[0])} ${r2(b[1])}`;
    last = b;
  }
  return d;
};
const sampleQ = (p0: Pt, c: Pt, p1: Pt, n = 10): Pt[] => {
  const out: Pt[] = [];
  for (let i = 1; i <= n; i++) {
    const t = i / n;
    out.push([(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1]]);
  }
  return out;
};

/** a bumpy round crown (clockwise), made of little arcs, as points */
function blob(cx: number, cy: number, r: number, n: number, seed: number, jit = 0.06): Pt[] {
  const rnd = rng(seed);
  const base: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const a = ((-90 + (360 * k) / n) * Math.PI) / 180;
    const rr = r * (1 - jit + 2 * jit * rnd());
    base.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const p = base[k];
    const q = base[(k + 1) % n];
    const mx = (p[0] + q[0]) / 2;
    const my = (p[1] + q[1]) / 2;
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const R = L * 0.56;
    const h = Math.sqrt(R * R - (L * L) / 4);
    let ox = mx - cx;
    let oy = my - cy;
    const ol = Math.hypot(ox, oy);
    ox /= ol;
    oy /= ol;
    const c: Pt = [mx - ox * h, my - oy * h];
    const a0 = Math.atan2(p[1] - c[1], p[0] - c[0]);
    let d = Math.atan2(q[1] - c[1], q[0] - c[0]) - a0;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    for (let s = 0; s < 8; s++) {
      const a = a0 + (d * s) / 8;
      out.push([c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)]);
    }
  }
  return out;
}
/** lowest y of a polygon at x */
function bottomY(a: Pt[], x: number): number {
  let best = -1e9;
  for (let i = 0; i < a.length; i++) {
    const p = a[i];
    const q = a[(i + 1) % a.length];
    if ((p[0] - x) * (q[0] - x) <= 0 && p[0] !== q[0]) best = Math.max(best, p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0]));
  }
  return best;
}
/** a tree: a crown (clockwise polygon) and a trunk that ends exactly on the crown */
function tree(cx: number, cy: number, r: number, baseY: number, hw: number, seed: number, n = 8) {
  const crown = blob(cx, cy, r, n, seed);
  const yl = bottomY(crown, cx - hw);
  const yr = bottomY(crown, cx + hw);
  const trunk = `M${r2(cx - hw)} ${r2(yl)}L${r2(cx - hw * 1.7)} ${baseY}H${r2(cx + hw * 1.7)}L${r2(cx + hw)} ${r2(yr)}`;
  const trunkPoly: Pt[] = [[cx - hw, yl], [cx - hw * 1.7, baseY], [cx + hw * 1.7, baseY], [cx + hw, yr]];
  return { crown, crownD: poly(crown), trunk, trunkPoly };
}

// ---------- little things for the sky ----------
const cloud = (x: number, y: number, s = 1): string =>
  `M${x} ${y}H${r2(x + 36 * s)}A${r2(7 * s)} ${r2(7 * s)} 0 0 0 ${r2(x + 36 * s)} ${r2(y - 14 * s)}A${r2(9 * s)} ${r2(9 * s)} 0 0 0 ${r2(x + 20 * s)} ${r2(y - 20 * s)}A${r2(11 * s)} ${r2(11 * s)} 0 0 0 ${r2(x + 4 * s)} ${r2(y - 12 * s)}A${r2(6 * s)} ${r2(6 * s)} 0 0 0 ${x} ${y}Z`;
const star = (x: number, y: number, r: number): string => {
  const p: Pt[] = [];
  for (let k = 0; k < 10; k++) {
    const a = ((-90 + 36 * k) * Math.PI) / 180;
    const rr = k % 2 ? r * 0.45 : r;
    p.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]);
  }
  return poly(p);
};
const bird = (x: number, y: number, s = 1): string => `M${x} ${y}q${r2(5 * s)} ${r2(-6 * s)} ${r2(10 * s)} ${r2(-1 * s)}q${r2(5 * s)} ${r2(-5 * s)} ${r2(10 * s)} ${r2(1 * s)}`;
const sun = (x: number, y: number, r: number, rays = 10): { disc: string; rays: string } => {
  const parts: string[] = [];
  for (let k = 0; k < rays; k++) {
    const a = (k * 2 * Math.PI) / rays;
    parts.push(`M${r2(x + (r + 3) * Math.cos(a))} ${r2(y + (r + 3) * Math.sin(a))}L${r2(x + (r + 8) * Math.cos(a))} ${r2(y + (r + 8) * Math.sin(a))}`);
  }
  return { disc: circ(x, y, r), rays: parts.join('') };
};
const flower = (x: number, y: number, r = 5.5, stem = 12): Piece => ({ d: `${petals(x, y, 1.8, r, 5, 0.6).d}M${x} ${y + r}V${y + r + stem}` });
const tuft = (x: number, y: number): string => `M${x} ${y}q-1 -4 -4 -6M${x} ${y}q0 -5 1 -8M${x} ${y}q1 -4 5 -6`;
const gull = (x: number, y: number, s = 1): string => `M${x} ${y}Q${r2(x + 5 * s)} ${r2(y - 6 * s)} ${r2(x + 10 * s)} ${r2(y - 1 * s)}Q${r2(x + 15 * s)} ${r2(y - 6 * s)} ${r2(x + 20 * s)} ${y}Q${r2(x + 15 * s)} ${r2(y - 3 * s)} ${r2(x + 10 * s)} ${r2(y + 2 * s)}Q${r2(x + 5 * s)} ${r2(y - 3 * s)} ${x} ${y}Z`;

// =====================================================================================================
// 1. A medieval castle
// =====================================================================================================
const C_KEEP = 'M62 150V76H70V84H78V76H86V84H114V76H122V84H130V76H138V150Z';
const C_TL = rect(30, 70, 32, 80);
const C_TR = rect(138, 70, 32, 80);
const C_TC = rect(88, 46, 24, 38);
const C_RL = 'M26 70L46 38L66 70Z';
const C_RR = 'M134 70L154 38L174 70Z';
const C_RC = 'M85 46L100 22L115 46Z';
const C_GATE = arch(100, 112, 24, 150);
const C_SHIELD = 'M95 87H105V95Q105 102 100 104Q95 102 95 95Z';
const C_SHIELDH = 'M95 87V95Q95 102 100 104Q105 102 105 95V87Z';
const C_BRIDGE = poly([[86, 150], [114, 150], [118, 172], [82, 172]]);
const C_MOATL = 'M0 150H86L82 172H0Z';
const C_MOATR = 'M114 150H200V172H118Z';
const C_PATH = 'M82 172H118Q126 186 140 200H60Q74 186 82 172Z';
const C_HL = 'M0 124Q14 108 30 114V150H0Z';
const C_HR = 'M170 114Q186 106 200 120V150H170Z';
const cTreeL = tree(14, 133, 9, 150, 2, 7, 6);
const cTreeR = tree(184, 132, 9, 150, 2, 11, 6);
const cSun = sun(178, 22, 8);
const planks = [155, 160, 165, 170].map((y) => `M${r2(86 - (y - 150) * 0.1818)} ${y}H${r2(114 + (y - 150) * 0.1818)}`).join('');

const CASTLE: Lesson = {
  id: 'building-castle', af: 'Middeleeuse kasteel', en: 'Medieval castle', level: 4, size: 200,
  steps: [
    [ln(C_KEEP), ln(C_TL), ln(C_TR)],
    [ln(C_TC), ln('M26 70H66M134 70H174')],
    [ln(C_RL), ln(C_RR), ln(C_RC)],
    [ln('M46 38V16M46 16Q56 12 66 17Q56 22 46 26'), ln('M154 38V16M154 16Q144 12 134 17Q144 22 154 26'), ln('M100 22V4M100 4Q110 1 120 6Q110 11 100 14')],
    [ln(C_GATE), ln(C_BRIDGE)],
    [ln(arch(74, 94, 8, 112)), ln(arch(126, 94, 8, 112)), ln(arch(100, 54, 8, 72))],
    [ln(arch(46, 86, 8, 104)), ln(arch(46, 116, 8, 134)), ln(arch(154, 86, 8, 104)), ln(arch(154, 116, 8, 134))],
    [ln(C_SHIELD), ln('M100 87V104M95 93H105')],
    [bricks(clipOf(C_KEEP, archH(74, 94, 8, 112), archH(126, 94, 8, 112), archH(100, 112, 24, 150), C_SHIELDH), box(62, 76, 76, 74), 14, 8, 0.7)],
    [bricks(clipOf(C_TL, archH(46, 86, 8, 104), archH(46, 116, 8, 134)), box(30, 70, 32, 80), 11, 8, 0.7), bricks(clipOf(C_TR, archH(154, 86, 8, 104), archH(154, 116, 8, 134)), box(138, 70, 32, 80), 11, 8, 0.7), bricks(clipOf(C_TC, archH(100, 54, 8, 72)), box(88, 46, 24, 38), 9, 8, 0.7)],
    [shingles(C_RL, box(26, 38, 40, 32), 8, 6, 0.6), shingles(C_RR, box(134, 38, 40, 32), 8, 6, 0.6), shingles(C_RC, box(85, 22, 30, 24), 8, 6, 0.6)],
    [grid(C_GATE, box(88, 112, 24, 38), 5, 0.6), ln(planks, 0.7)],
    [ln(C_MOATL), ln(C_MOATR)],
    [waves(C_MOATL, box(0, 155, 86, 17), 6.5, 5, 0.6), waves(C_MOATR, box(114, 155, 86, 17), 6.5, 5, 0.6)],
    [ln(C_PATH), bricks(C_PATH, box(60, 172, 80, 28), 9, 6, 0.55)],
    [ln(C_HL), ln(C_HR), fur(C_HL, box(0, 116, 30, 34), 7, 15, 0.55), fur(C_HR, box(170, 112, 30, 38), 7, 15, 0.55)],
    [ln(cTreeL.crownD), ln(cTreeL.trunk), ln(cTreeR.crownD), ln(cTreeR.trunk)],
    [leaves(cTreeL.crownD, box(0, 122, 28, 22), 5, 0.5), leaves(cTreeR.crownD, box(170, 121, 28, 22), 5, 0.5)],
    [ln(cSun.disc), ln(cSun.rays, 0.8), ln(cloud(6, 34, 0.9)), ln(cloud(66, 58, 0.5))],
    [ln(bird(120, 40, 0.8)), ln(bird(4, 70, 0.7)), ln(tuft(24, 148), 0.7), ln(tuft(176, 148), 0.7)],
  ],
};

// =====================================================================================================
// 2. A lighthouse on a rocky cliff
// =====================================================================================================
const Lx = (y: number): number => 82 + (150 - y) * 0.0889;
const Rx = (y: number): number => 118 - (150 - y) * 0.0889;
const bandDots = (y1: number, y2: number): Piece => {
  const parts: string[] = [];
  for (let y = y2 + 4, j = 0; y <= y1 - 3; y += 6, j++) for (let x = Lx(y) + 4 + (j % 2) * 3; x <= Rx(y) - 4; x += 6) parts.push(`M${r2(x - 0.9)} ${r2(y)}A0.9 0.9 0 1 0 ${r2(x + 0.9)} ${r2(y)}A0.9 0.9 0 1 0 ${r2(x - 0.9)} ${r2(y)}Z`);
  return { d: parts.join(''), dot: true };
};
const L_TOWER = poly([[90, 60], [110, 60], [118, 150], [82, 150]]);
const L_ROCK = 'M0 178V146Q25 134 50 140Q68 143 82 150H118Q132 144 150 140Q178 134 200 146V178Q170 184 140 179Q110 174 80 180Q40 186 0 178Z';
const L_SEAL = 'M0 118H84.8L82 150Q68 143 50 140Q25 134 0 146Z';
const L_SEAR = 'M115.2 118H200V146Q178 134 150 140Q132 144 118 150Z';
const L_SEAF = 'M0 178Q40 186 80 180Q110 174 140 179Q170 184 200 178V200H0Z';
const L_LANT = rect(92, 34, 16, 20);
const L_BEAMR = 'M118 42L198 22V62L118 50Z';
const L_BEAML = 'M82 42L2 22V62L82 50Z';
function lattice(x0: number, y0: number, cw: number, ch: number, nx: number, ny: number, jit: number, seed: number): string {
  const r = rng(seed);
  const g: Pt[][] = [];
  for (let j = 0; j <= ny; j++) {
    const row: Pt[] = [];
    for (let i = 0; i <= nx; i++) row.push([x0 + i * cw + (r() - 0.5) * 2 * jit, y0 + j * ch + (r() - 0.5) * 2 * jit]);
    g.push(row);
  }
  const parts: string[] = [];
  for (let j = 0; j <= ny; j++) parts.push(`M${pts(g[j])}`);
  for (let i = 0; i <= nx; i++) parts.push(`M${pts(g.map((row) => row[i]))}`);
  return parts.join('');
}

const LIGHTHOUSE: Lesson = {
  id: 'building-lighthouse', af: 'Vuurtoring op die rotse', en: 'Lighthouse on the cliff', level: 4, size: 200,
  steps: [
    [ln(L_TOWER)],
    [ln(L_ROCK)],
    [ln('M0 118H84.8M115.2 118H200')],
    [ln(rect(80, 54, 40, 6)), ln(L_LANT), ln('M89 34H111L100 20Z')],
    [ln(rect(82, 45, 10, 9)), ln(rect(108, 45, 10, 9)), ln(circ(100, 17, 3), 0.9), ln('M100 14V6')],
    [ln([132, 114, 96, 78].map((y) => `M${r2(Lx(y))} ${y}H${r2(Rx(y))}`).join(''))],
    [ln(arch(100, 138, 9, 150)), ln(arch(100, 98, 7, 110)), ln(arch(100, 64, 6, 74))],
    [grid(L_LANT, box(92, 34, 16, 20), 4.5, 0.6), hatch(rect(82, 45, 10, 9), box(82, 45, 10, 9), 90, 5, 0.5), hatch(rect(108, 45, 10, 9), box(108, 45, 10, 9), 90, 5, 0.5)],
    [bandDots(132, 114), bandDots(96, 78)],
    [ln(L_BEAMR), ln(L_BEAML)],
    [{ d: lattice(-14, 130, 26, 14, 9, 5, 6.5, 9), clip: L_ROCK, w: 0.9 }],
    [ln(L_SEAL), ln(L_SEAR)],
    [waves(L_SEAL, box(0, 122, 90, 28), 6, 5, 0.6), waves(L_SEAR, box(110, 122, 90, 28), 6, 5, 0.6)],
    [ln(L_SEAF), waves(L_SEAF, box(0, 184, 200, 16), 7, 6, 0.7)],
    [ln('M150 8A12 12 0 1 0 162 23A9 9 0 1 1 150 8Z'), ln(star(30, 8, 3.5)), ln(star(70, 12, 3)), ln(star(130, 12, 3)), ln(star(184, 10, 3.5)), ln(star(20, 80, 3))],
    [ln(gull(36, 84, 1)), ln(gull(62, 100, 0.8)), ln(gull(150, 80, 1)), ln(cloud(8, 108, 0.8)), ln(cloud(128, 108, 0.8))],
  ],
};

// =====================================================================================================
// 3. A windmill in a field
// =====================================================================================================
const HUB: Pt = [100, 66];
const BLADE_A = [-70, 20, 110, 200];
const bladePts = (a: number, r0: number, r1: number, o0: number, o1: number): Pt[] => {
  const ux = Math.cos((a * Math.PI) / 180);
  const uy = Math.sin((a * Math.PI) / 180);
  const vx = -uy;
  const vy = ux;
  const P = (r: number, o: number): Pt => [HUB[0] + ux * r + vx * o, HUB[1] + uy * r + vy * o];
  return [P(r0, o0), P(r1, o0), P(r1, o1), P(r0, o1)];
};
const R0 = Math.sqrt(5.5 * 5.5 - 1.5 * 1.5);
const stocks = BLADE_A.map((a) => orient(bladePts(a, R0, 66, -1.5, 1.5), true));
const sails = BLADE_A.map((a) => orient(bladePts(a, 20, 63, 1.5, 13.5), true));
const covers: Pt[][] = [...stocks, ...sails];
const holesIn = (outer: Pt[]): string[] => covers.map((c) => clipPoly(c, outer)).filter((c) => c.length > 2).map((c) => poly(orient(c, false)));
const M_BODY: Pt[] = [[82, 80], [118, 80], [132, 155], [68, 155]];
const capPts: Pt[] = [[78, 80], ...sampleQ([78, 80], [76, 56], [100, 52], 10), ...sampleQ([100, 52], [124, 56], [122, 80], 10)];
const M_CAP = poly(capPts);
const bodySegs = hide([...segsOf([M_BODY[1], M_BODY[2], M_BODY[3], M_BODY[0]], false)], covers);
const capSegs = hide(segsOf(capPts, true), covers);
const M_PATH: Nd[] = [[94, 155], [106, 155], [118, 176, 104, 168], [140, 200, 135, 184], [52, 200], [70, 180, 55, 188], [94, 155, 92, 170]];
const M_PATHD = toD(M_PATH);
const M_HL = 'M0 138Q36 118 71.5 136V155H0Z';
const M_HR = 'M128.5 136Q160 116 200 132V155H128.5Z';
const mSun = sun(168, 22, 9);
const sailGrid = (i: number): Piece => {
  const c = sails[i].reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4] as Pt, [0, 0] as Pt);
  return grid(poly(sails[i]), box(c[0] - 40, c[1] - 40, 80, 80), 4.5, 0.5, BLADE_A[i]);
};
const mBricks = bricks(clipOf(poly(M_BODY), ...holesIn(M_BODY), archH(100, 92, 8, 104), archH(100, 112, 8, 124), archH(100, 136, 14, 155)), box(68, 80, 64, 75), 10, 6, 0.6);
const mCapTiles = shingles(clipOf(M_CAP, ...holesIn(capPts), circ(HUB[0], HUB[1], 5.5)), box(76, 50, 48, 30), 8, 6, 0.6);

const WINDMILL: Lesson = {
  id: 'building-windmill', af: 'Windmeul in die veld', en: 'Windmill in the field', level: 4, size: 200,
  steps: [
    [ln(segsD(bodySegs))],
    [ln(segsD(capSegs))],
    [ln(circ(HUB[0], HUB[1], 5.5)), ...stocks.map((s) => ln(poly(s)))],
    [...sails.map((s) => ln(poly(s)))],
    sails.map((_, i) => sailGrid(i)),
    [ln(arch(100, 136, 14, 155)), ln(arch(100, 92, 8, 104)), ln(arch(100, 112, 8, 124))],
    [mBricks],
    [mCapTiles],
    [ln('M0 155H68M132 155H200')],
    [ln(M_HL), ln(M_HR), fur(M_HL, box(0, 120, 72, 36), 8, 15, 0.55), fur(M_HR, box(128, 118, 72, 38), 8, 15, 0.55)],
    [ln(M_PATHD), bricks(M_PATHD, box(50, 155, 92, 45), 9, 6, 0.5)],
    [flower(36, 166), flower(54, 180), flower(150, 168), flower(172, 182)],
    [flower(14, 182), flower(150, 188, 5.5, 8), flower(134, 168), flower(190, 166)],
    [ln(mSun.disc), ln(mSun.rays, 0.8), ln(cloud(6, 30, 0.8)), ln(cloud(140, 52, 0.6))],
    [ln(bird(30, 70, 0.8)), ln(bird(158, 74, 0.8)), ln(tuft(14, 162), 0.7), ln(tuft(180, 190), 0.7), ln(tuft(46, 192), 0.7), ln(tuft(160, 176), 0.7)],
  ],
};

// =====================================================================================================
// 4. A Cape Dutch manor house (South Africa): white walls, a curved gable, thatch, shutters, oaks, mountains
// =====================================================================================================
const nearest = (a: Pt[], p: Pt): Pt => a.reduce((best, q) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(best[0] - p[0], best[1] - p[1]) ? q : best), a[0]);
const D_WALL = rect(40, 106, 120, 54);
const D_ROOFL = poly([[32, 106], [44, 90], [80, 90], [80, 106]]);
const D_ROOFR = poly([[120, 90], [156, 90], [168, 106], [120, 106]]);
const D_GABLE = 'M80 106V90Q80 84 87 84Q91 84 91 78Q91 72 96 70L97 64H103L104 70Q109 72 109 78Q109 84 113 84Q120 84 120 90V106Z';
const D_OAKL = tree(17, 88, 17, 160, 4, 3, 9);
const D_OAKR = tree(183, 88, 17, 160, 4, 5, 9);
const dS0 = nearest(D_OAKL.crown, [33, 84]);
const dS1 = nearest(D_OAKR.crown, [167, 84]);
const D_SKYL = `M${r2(dS0[0])} ${r2(dS0[1])}L50 68L60 58L72 70L80 64L91 78`;
const D_SKYR = `M${r2(dS1[0])} ${r2(dS1[1])}L150 68L140 58L128 70L120 64L109 78`;
const D_HILLL = segsD(hide(segsOf([[0, 124], ...sampleQ([0, 124], [20, 112], [40, 120], 14)], false), [D_OAKL.trunkPoly]));
const D_HILLR = segsD(hide(segsOf([[160, 120], ...sampleQ([160, 120], [180, 112], [200, 124], 14)], false), [D_OAKR.trunkPoly]));
const D_PATH = 'M84 172H116Q122 186 138 200H62Q78 186 84 172Z';
const D_WIN = [52, 76, 124, 148];
const dSun = sun(158, 26, 8);

const CAPE: Lesson = {
  id: 'building-cape-dutch', af: 'Kaaps-Hollandse herehuis', en: 'Cape Dutch manor house', level: 4, size: 200,
  steps: [
    [ln(D_WALL), ln(D_ROOFL), ln(D_ROOFR)],
    [ln(D_GABLE)],
    [ln(circ(100, 60.5, 3.5)), ln(circ(100, 77, 5)), ln(arch(100, 90, 12, 104))],
    [ln(arch(100, 128, 16, 160)), ln('M92 136H108M100 136V160'), ln('M40 112H160')],
    D_WIN.map((c) => ln(rect(c - 6, 118, 12, 26))),
    D_WIN.map((c) => ln(`${rect(c - 10.5, 118, 4.5, 26)}${rect(c + 6, 118, 4.5, 26)}`)),
    [...D_WIN.map((c) => grid(rect(c - 6, 118, 12, 26), box(c - 6, 118, 12, 26), 6, 0.55)), grid(arch(100, 90, 12, 104), box(94, 90, 12, 14), 4.5, 0.5)],
    [ln(`${rect(94, 141, 4, 8)}${rect(102, 141, 4, 8)}${rect(94, 151, 4, 7)}${rect(102, 151, 4, 7)}`, 0.8), ...D_WIN.map((c) => hatch(`${rect(c - 10.5, 118, 4.5, 26)}`, box(c - 10.5, 118, 4.5, 26), 0, 6.5, 0.45)).slice(0, 0)],
    [ln(rect(54, 76, 9, 14)), bricks(rect(54, 76, 9, 14), box(54, 76, 9, 14), 4.5, 3.5, 0.45), bricks(clipOf(rect(40, 150, 120, 10), rectH(92, 150, 16, 10)), box(40, 150, 120, 10), 10, 5, 0.5)],
    [shingles(D_ROOFL, box(32, 90, 48, 16), 7, 5, 0.6), shingles(D_ROOFR, box(120, 90, 48, 16), 7, 5, 0.6)],
    [ln(rect(36, 160, 128, 6)), ln(poly([[86, 166], [114, 166], [116, 172], [84, 172]]))],
    [ln(D_OAKL.crownD), ln(D_OAKL.trunk), ln(D_OAKR.crownD), ln(D_OAKR.trunk), ln('M15 124q1 8 0 16M19 136q1 8 0 14M181 124q1 8 0 16M185 136q1 8 0 14', 0.6)],
    [leaves(D_OAKL.crownD, box(0, 62, 38, 40), 7, 0.5), leaves(D_OAKR.crownD, box(162, 62, 38, 40), 7, 0.5)],
    [ln(D_SKYL), ln(D_SKYR), ln(D_HILLL), ln(D_HILLR)],
    [ln('M60 58L56 70M60 58L66 68M80 64L77 74M80 64L85 72M140 58L144 70M140 58L134 68M120 64L123 74M120 64L115 72', 0.6)],
    [ln(D_PATH), bricks(D_PATH, box(60, 172, 80, 28), 9, 6, 0.5)],
    [ln('M0 160H36M164 160H200'), ln(tuft(24, 180), 0.7), ln(tuft(44, 192), 0.7), ln(tuft(176, 176), 0.7), ln(tuft(190, 190), 0.7)],
    [flower(54, 176), flower(36, 184), flower(146, 178), flower(166, 188)],
    [ln(dSun.disc), ln(dSun.rays, 0.8), ln(cloud(68, 32, 0.9)), ln(cloud(8, 40, 0.5)), ln(bird(112, 40, 0.8)), ln(bird(172, 50, 0.7))],
  ],
};

// =====================================================================================================
// 5. A stone church with a bell tower and a rose window
// =====================================================================================================
const F_FAC = poly([[62, 170], [62, 96], [100, 64], [138, 96], [138, 170]]);
const F_TWL = rect(28, 70, 34, 100);
const F_TWR = rect(138, 96, 34, 74);
const F_SPL = poly([[26, 70], [45, 12], [64, 70]]);
const F_SPR = poly([[138, 96], [155, 52], [172, 96]]);
const F_DOOR = 'M86 170V146Q88 128 100 118Q112 128 114 146V170Z';
const F_DOORH = 'M86 170H114V146Q112 128 100 118Q88 128 86 146Z';
const F_PATH = 'M70 180H130Q138 190 150 200H50Q62 190 70 180Z';
const F_TREEL = tree(12, 144, 11, 170, 2, 21, 7);
const F_TREER = tree(188, 144, 11, 170, 2, 23, 7);
const F_BUSHL = blob(20, 188, 12, 6, 31);
const F_BUSHR = blob(180, 188, 12, 6, 33);
const fSun = sun(180, 14, 7, 8);
const F_HOLES_L = [archH(38, 76, 8, 98), archH(52, 76, 8, 98), circ(45, 118, 9), pwH(45, 138, 7, 160)];
const F_HOLES_R = [pwH(155, 106, 8, 130), pwH(155, 140, 8, 160)];
const F_HOLES_F = [circ(100, 96, 13), F_DOORH, pwH(76, 126, 9, 150), pwH(124, 126, 9, 150)];

const CHURCH: Lesson = {
  id: 'building-church', af: 'Klipkerk met kloktoring', en: 'Stone church with a bell tower', level: 4, size: 200,
  steps: [
    [ln(F_FAC), ln(F_TWL), ln(F_TWR)],
    [ln(F_SPL), ln(F_SPR), ln('M45 12V3M41 6H49M155 52V43M151 46H159M100 64V52M95 57H105')],
    [ln(F_DOOR), ln(pw(76, 126, 9, 150)), ln(pw(124, 126, 9, 150))],
    [ln(circ(100, 96, 13)), ln(circ(100, 96, 10)), petals(100, 96, 3, 10, 8, 0.55, false), ln(circ(100, 96, 3))],
    [ln(arch(38, 76, 8, 98)), ln(arch(52, 76, 8, 98)), ln(circ(45, 118, 9)), ln('M45 118V111M45 118L50 121', 0.9), ln(pw(45, 138, 7, 160))],
    [ln(pw(155, 106, 8, 130)), ln(pw(155, 140, 8, 160)), ln(`${rect(76, 170, 48, 5)}${rect(70, 175, 60, 5)}`)],
    [bricks(clipOf(F_FAC, ...F_HOLES_F), box(62, 64, 76, 106), 12, 7, 0.6)],
    [bricks(clipOf(F_TWL, ...F_HOLES_L), box(28, 70, 34, 100), 11, 7, 0.6), bricks(clipOf(F_TWR, ...F_HOLES_R), box(138, 96, 34, 74), 11, 7, 0.6)],
    [shingles(F_SPL, box(26, 12, 38, 58), 7, 6, 0.55), shingles(F_SPR, box(138, 52, 34, 44), 7, 6, 0.55)],
    [hatch(arch(38, 76, 8, 98), box(34, 76, 8, 22), 0, 5, 0.5), hatch(arch(52, 76, 8, 98), box(48, 76, 8, 22), 0, 5, 0.5), grid(pw(76, 126, 9, 150), box(71, 126, 9, 24), 4, 0.5, 45), grid(pw(124, 126, 9, 150), box(119, 126, 9, 24), 4, 0.5, 45)],
    [ln('M100 118V170'), hatch(F_DOOR, box(86, 118, 28, 52), 90, 5.5, 0.5)],
    [ln(F_PATH), bricks(F_PATH, box(50, 180, 100, 20), 10, 6, 0.5)],
    [ln('M0 170H28M172 170H200'), ln(F_TREEL.crownD), ln(F_TREEL.trunk), ln(F_TREER.crownD), ln(F_TREER.trunk)],
    [leaves(F_TREEL.crownD, box(0, 133, 24, 22), 5, 0.5), leaves(F_TREER.crownD, box(176, 133, 24, 22), 5, 0.5)],
    [ln(poly(F_BUSHL)), ln(poly(F_BUSHR)), leaves(poly(F_BUSHL), box(6, 176, 28, 24), 6, 0.5), leaves(poly(F_BUSHR), box(166, 176, 28, 24), 6, 0.5)],
    [ln(fSun.disc), ln(fSun.rays, 0.8), ln(cloud(68, 40, 0.9)), ln(cloud(118, 32, 0.7))],
    [ln(bird(76, 10, 0.8)), ln(bird(130, 10, 0.7)), ln(bird(14, 46, 0.8)), ln(tuft(46, 176), 0.7)],
  ],
};

// =====================================================================================================
// 6. The pyramids of Giza with a camel and palm trees
// =====================================================================================================
const G_A: Pt = [100, 18];
const G_L: Pt = [42, 112];
const G_F: Pt = [104, 130];
const G_R: Pt = [160, 114];
const G_HULL = orient([G_A, G_R, G_F, G_L], true);
const G_LF = orient([G_A, G_F, G_L], true);
const G_RF = orient([G_A, G_R, G_F], true);
const H_A: Pt = [170, 68];
const H_L: Pt = [128, 112];
const H_F: Pt = [172, 118];
const H_R: Pt = [200, 110];
const H_LF = orient([H_A, H_F, H_L], true);
const H_RF = orient([H_A, H_R, H_F], true);
const hOutline = segsD(hide([[H_A, H_R], [H_R, H_F], [H_F, H_L], [H_L, H_A]], [G_HULL]));
const hRidge = segsD(hide([[H_A, H_F]], [G_HULL]));
const hClip = (face: Pt[]): string => clipOf(poly(face), poly(orient(clipPoly(G_HULL, face), false)));

const camT = (x: number, y: number): Pt => [108 + (x - 92) * 0.66, 198 - (200 - y) * 0.66];
const CAMEL0: Nd[] = [
  [92, 122], [99, 113, 92, 115], [112, 104, 106, 111], [119, 100, 114, 100], [120, 93], [126, 100], [135, 110, 132, 102], [146, 136, 140, 122], [152, 140, 148, 142], [163, 118, 152, 120], [178, 134, 176, 118],
  [190, 144, 180, 144], [199, 156, 198, 144], [196, 174, 201, 166], [194, 194], [196, 200], [181, 200], [182, 194], [182, 184], [178, 176], [156, 170, 168, 172], [156, 194], [158, 200], [143, 200], [144, 194], [143, 174],
  [132, 156, 138, 166], [118, 136, 124, 144], [106, 130, 112, 134], [92, 122, 97, 131],
];
const CAMEL = tfNodes(CAMEL0, camT);
const CAMEL_D = toD(CAMEL);
const BLANKET = toD(tfNodes([[158, 146], [178, 146, 168, 142], [178, 164], [158, 164, 168, 168]], camT));
const cp = (x: number, y: number): string => camT(x, y).map(r2).join(' ');
const dune = (y0: number, x0: number, x1: number): string => {
  const p: Pt[] = [];
  for (let x = x0; x <= x1; x += 2) p.push([x, y0 + 2 * Math.sin(x / 18)]);
  return `M${pts(p)}`;
};
const frond = (cx: number, cy: number, ang: number, len: number, wid: number): { d: string; vein: string } => {
  const a = (ang * Math.PI) / 180;
  const t: Pt = [cx + len * Math.cos(a), cy + len * Math.sin(a) + 0.35 * len * Math.abs(Math.cos(a))];
  const m: Pt = [(cx + t[0]) / 2, (cy + t[1]) / 2 - len * 0.18];
  const dx = t[0] - cx;
  const dy = t[1] - cy;
  const l = Math.hypot(dx, dy);
  const nx = (-dy / l) * wid;
  const ny = (dx / l) * wid;
  return { d: `M${r2(cx)} ${r2(cy)}Q${r2(m[0] + nx)} ${r2(m[1] + ny)} ${r2(t[0])} ${r2(t[1])}Q${r2(m[0] - nx)} ${r2(m[1] - ny)} ${r2(cx)} ${r2(cy)}Z`, vein: `M${r2(cx)} ${r2(cy)}Q${r2(m[0])} ${r2(m[1])} ${r2(t[0])} ${r2(t[1])}` };
};
const P1_TRUNK = 'M26 160Q32 128 29 91H35Q38 128 36 160Z';
const P2_TRUNK = 'M185 168Q188 150 187 132H193Q193 150 197 168Z';
const rings = (y0: number, y1: number, x0 = 0): string => {
  let d = '';
  for (let y = y0; y < y1; y += 7) d += `M${x0} ${y}Q${x0 + 25} ${y + 4} ${x0 + 50} ${y}`;
  return d;
};
const P1_FR = [-160, -130, -100, -75, -45, -15].map((a) => frond(32, 91, a, 20, 5));
const P2_FR = [-150, -120, -90, -60, -30].map((a) => frond(190, 132, a, 11, 3.4));
const gSun = sun(172, 24, 9);

const GIZA: Lesson = {
  id: 'building-pyramids', af: 'Piramides van Gisa', en: 'Pyramids of Giza', level: 4, size: 200,
  steps: [
    [ln(poly(G_HULL))],
    [ln(`M${G_A[0]} ${G_A[1]}L${G_F[0]} ${G_F[1]}`)],
    [ln(hOutline), ln(hRidge)],
    [bricks(poly(G_LF), box(42, 18, 62, 114), 14, 6, 0.6), bricks(poly(G_RF), box(100, 18, 60, 114), 10, 6, 0.6)],
    [bricks(hClip(H_LF), box(128, 68, 44, 52), 10, 5, 0.55), bricks(hClip(H_RF), box(170, 68, 30, 52), 10, 5, 0.55)],
    [ln(segsD(hide([[[0, 112], [42, 112]]], [[[30, 100], [36.3, 100], [36.3, 124], [30, 124]]])))],
    [ln(CAMEL_D)],
    [spot(...(camT(113, 108) as Pt), 1.1), ln(`M${cp(92.5, 123)}Q${cp(99, 126)} ${cp(107, 125)}`, 0.8), ln(`M${cp(94, 117)}q1 1.2 2 0.4`, 0.8), ln(`M${cp(144, 194)}H${cp(156, 194).split(' ')[0]}M${cp(182, 194)}H${cp(194, 194).split(' ')[0]}`, 0.7), ln(`M${cp(197, 152)}Q${cp(203, 162)} ${cp(200, 176)}`, 1.1)],
    [ln(BLANKET), grid(BLANKET, box(...camT(158, 146), 13, 12), 4.5, 0.5, 45)],
    [fur(CAMEL_D, box(...camT(124, 102), 16, 40), 4, 20, 0.5)],
    [ln(dune(190, 0, 141.9), 0.9), ln(dune(190, 150.6, 167.4), 0.9), ln(dune(190, 175, 200), 0.9)],
    [ln('M0 146Q40 138 100 146'), ln('M0 168Q40 160 100 170')],
    [ln(tuft(60, 164), 0.8), ln(tuft(110, 182), 0.8), ln(tuft(80, 196), 0.8), ln(tuft(20, 190), 0.8), ln(circ(70, 180, 4)), ln(circ(130, 196, 3)), ln(circ(30, 170, 3))],
    [ln(P1_TRUNK), ln(P2_TRUNK)],
    [{ d: rings(98, 160), clip: P1_TRUNK, w: 0.7 }, { d: rings(136, 168, 165), clip: P2_TRUNK, w: 0.7 }],
    P1_FR.map((f) => ln(f.d)),
    [ln(P1_FR.map((f) => f.vein).join(''), 0.6), ...P2_FR.map((f) => ln(f.d))],
    [ln(P2_FR.map((f) => f.vein).join(''), 0.6), ln(gSun.disc), ln(gSun.rays, 0.8), ln(cloud(4, 44, 0.8)), ln(cloud(122, 30, 0.7)), ln(bird(60, 20, 0.8))],
  ],
};
  return [CASTLE, LIGHTHOUSE, WINDMILL, CAPE, CHURCH, GIZA];
}

export const BUILDINGS: Lesson[] = lazyScenes([
  ['building-castle', 'Middeleeuse kasteel', 'Medieval castle'],
  ['building-lighthouse', 'Vuurtoring op die rotse', 'Lighthouse on the cliff'],
  ['building-windmill', 'Windmeul in die veld', 'Windmill in the field'],
  ['building-cape-dutch', 'Kaaps-Hollandse herehuis', 'Cape Dutch manor house'],
  ['building-church', 'Klipkerk met kloktoring', 'Stone church with a bell tower'],
  ['building-pyramids', 'Piramides van Gisa', 'Pyramids of Giza']
], build, 200);
