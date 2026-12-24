// Savanna pictures: a lion, an elephant, a giraffe, a zebra, a cheetah and a rhinoceros.
// Every picture is a Lesson on a square of 200 x 200 (level 4); see owl.ts for the idea.
// Shapes are written as points that are joined by smooth curves (sm). Where a part is in front of
// another, the part behind is drawn with a clip that leaves out the front part (behind / region),
// so that no hidden lines are drawn and every area stays a closed outline.
import { dots, fur, hatch, leaves, stripes, waves } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyLesson } from './lazy';

type Pt = [number, number] | [number, number, number];
const f = (n: number): string => String(Math.round(n * 10) / 10);

/** Smooth curve through the points (Catmull-Rom as cubic curves). A point with a 3rd number 1 is a sharp corner. */
function sm(pts: Pt[], closed = true, tension = 1): string {
  const n = pts.length;
  const at = (i: number): Pt => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const k1 = p1[2] ? 0 : tension / 6;
    const k2 = p2[2] ? 0 : tension / 6;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) * k1)} ${f(p1[1] + (p2[1] - p0[1]) * k1)} ${f(p2[0] - (p3[0] - p1[0]) * k2)} ${f(p2[1] - (p3[1] - p1[1]) * k2)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
/** A closed shape of straight lines. */
const poly = (pts: Pt[]): string => `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L')}Z`;
/** An ellipse as four curves (clockwise on the screen), optionally turned. */
function ell(cx: number, cy: number, rx: number, ry: number, rot = 0): string {
  const k = 0.5523;
  const c = Math.cos((rot * Math.PI) / 180), s = Math.sin((rot * Math.PI) / 180);
  const P = (x: number, y: number): string => `${f(cx + x * c - y * s)} ${f(cy + x * s + y * c)}`;
  return `M${P(rx, 0)} C${P(rx, ry * k)} ${P(rx * k, ry)} ${P(0, ry)} C${P(-rx * k, ry)} ${P(-rx, ry * k)} ${P(-rx, 0)} C${P(-rx, -ry * k)} ${P(-rx * k, -ry)} ${P(0, -ry)} C${P(rx * k, -ry)} ${P(rx, -ry * k)} ${P(rx, 0)}Z`;
}

// --- reading a path (only M L Q C Z, all absolute) to find which way round it goes, and to turn it round ---
interface Sub { pts: number[][]; kinds: string[] }
function parse(d: string): Sub {
  const toks = d.match(/[MLQCZ]|-?\d*\.?\d+/g) ?? [];
  const sub: Sub = { pts: [], kinds: [] };
  let i = 0;
  const num = (): number => parseFloat(toks[i++]);
  while (i < toks.length) {
    const c = toks[i++];
    if (c === 'M') sub.pts.push([num(), num()]);
    else if (c === 'L') { sub.kinds.push('L'); sub.pts.push([num(), num()]); }
    else if (c === 'Q') { sub.kinds.push('Q'); sub.pts.push([num(), num()], [num(), num()]); }
    else if (c === 'C') { sub.kinds.push('C'); sub.pts.push([num(), num()], [num(), num()], [num(), num()]); }
  }
  return sub;
}
function area(d: string): number {
  const p = parse(d).pts;
  let a = 0;
  for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; }
  return a / 2;
}
function reverse(d: string): string {
  const s = parse(d);
  let idx = s.pts.length - 1;
  const out: string[] = [`M${f(s.pts[idx][0])} ${f(s.pts[idx][1])}`];
  for (let k = s.kinds.length - 1; k >= 0; k--) {
    const kind = s.kinds[k];
    const n = kind === 'L' ? 1 : kind === 'Q' ? 2 : 3;
    const ctr = s.pts.slice(idx - n + 1, idx).reverse();
    const target = s.pts[idx - n];
    out.push(`${kind}${[...ctr, target].map((p) => `${f(p[0])} ${f(p[1])}`).join(' ')}`);
    idx -= n;
  }
  return out.join(' ') + 'Z';
}
const RECT = 'M0 0 L200 0 L200 200 L0 200Z';
/** A path that goes the same way as the screen's clockwise (positive) or the other way round. */
const turn = (d: string, positive: boolean): string => ((area(d) > 0) === positive ? d : reverse(d));
/** The clip that leaves out the fronts: everything except the shapes (they must not overlap each other). */
const outside = (...fronts: string[]): string => `${RECT} ${fronts.map((x) => turn(x, false)).join(' ')}`;
/** The clip of one shape with holes where other shapes are in front. */
const region = (shape: string, ...fronts: string[]): string => `${turn(shape, true)} ${fronts.map((x) => turn(x, false)).join(' ')}`;
/** A line (or lines) that must not show where the front shapes are. */
const behind = (d: string, fronts: string[], w = 1): Piece => ({ d, clip: outside(...fronts), ...(w !== 1 ? { w } : {}) });
/** A pattern piece, put into the visible part of a shape. */
const within = (p: Piece, shape: string, ...fronts: string[]): Piece => ({ ...p, clip: region(shape, ...fronts) });
const spot = (x: number, y: number, r: number): Piece => ({ d: ell(x, y, r, r), dot: true });
const line = (d: string, w = 1): Piece => (w === 1 ? { d } : { d, w });

/** Sparse little hair strokes (short, curved, a bit random) in rows: a gentle fur texture. */
function tufts(clip: string, b: { x: number; y: number; w: number; h: number }, gap = 9, len = 4, lean = 2, w = 0.55): Piece {
  const parts: string[] = [];
  let n = 0;
  for (let j = 0, y = b.y; y < b.y + b.h; j++, y += gap * 0.85) {
    for (let x = b.x + (j % 2 ? gap / 2 : 0); x < b.x + b.w; x += gap, n++) {
      const jx = ((n * 37) % 7) - 3, jy = ((n * 53) % 5) - 2;
      const l = len * (0.7 + ((n * 11) % 5) * 0.15);
      parts.push(`M${f(x + jx * 0.5)} ${f(y + jy * 0.5)} Q${f(x + jx * 0.5 + lean * 0.2)} ${f(y + jy * 0.5 + l * 0.6)} ${f(x + jx * 0.5 + lean)} ${f(y + jy * 0.5 + l)}`);
    }
  }
  return { d: parts.join(' '), clip, w };
}

/** A tube (a trunk, a tail, a tusk, a horn): a closed shape round a centre line, with a width at each point. */
function tube(c: Pt[], w: number[], round = true): string {
  const n = c.length;
  const left: Pt[] = [], right: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    dx /= l; dy /= l;
    left.push([c[i][0] - dy * w[i], c[i][1] + dx * w[i]]);
    right.push([c[i][0] + dy * w[i], c[i][1] - dx * w[i]]);
  }
  const pts: Pt[] = [...left];
  if (round) {
    const a = c[n - 2], b = c[n - 1];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    pts.push([b[0] + ((b[0] - a[0]) / l) * w[n - 1] * 0.9, b[1] + ((b[1] - a[1]) / l) * w[n - 1] * 0.9]);
  }
  pts.push(...right.reverse());
  return sm(pts);
}
/** Lines across a tube at the given points (rings, folds), a little bent. */
function rings(c: Pt[], w: number[], idx: number[], bend = 1.5): string {
  const n = c.length;
  return idx.map((i) => {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    dx /= l; dy /= l;
    const k = w[i];
    return `M${f(c[i][0] - dy * k)} ${f(c[i][1] + dx * k)} Q${f(c[i][0] + dx * bend)} ${f(c[i][1] + dy * bend)} ${f(c[i][0] + dy * k)} ${f(c[i][1] - dx * k)}`;
  }).join(' ');
}
/** A lumpy round blob (a bush, the crown of a tree). */
function blob(cx: number, cy: number, rx: number, ry: number, n = 9, bump = 0.14, rot = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rot;
    const k = 1 + (i % 2 ? -bump : bump) * (0.8 + ((i * 3) % 3) * 0.2);
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return sm(pts);
}
/** Short curved creases (wrinkled skin) in rows. */
function creases(clip: string, b: { x: number; y: number; w: number; h: number }, gap = 9, len = 7, w = 0.55): Piece {
  const parts: string[] = [];
  let n = 0;
  for (let j = 0, y = b.y; y < b.y + b.h; j++, y += gap * 0.8) {
    for (let x = b.x + (j % 2 ? gap / 2 : 0); x < b.x + b.w; x += gap * 1.2, n++) {
      const jx = ((n * 37) % 7) - 3, jy = ((n * 53) % 5) - 2;
      const l = len * (0.6 + ((n * 11) % 5) * 0.2);
      parts.push(`M${f(x + jx * 0.6)} ${f(y + jy * 0.6)} q${f(l / 2)} ${f(-1.6 - (n % 3) * 0.4)} ${f(l)} ${f((n % 3) - 1)}`);
    }
  }
  return { d: parts.join(' '), clip, w };
}
/** A cloud. */
const cloud = (cx: number, cy: number, k: number): string => sm([[-30, 0], [-32, -8], [-22, -13], [-14, -12], [-8, -21], [6, -23], [14, -14], [24, -14], [32, -6], [26, 0]].map(([x, y]) => [cx + x * k, cy + y * k] as Pt));
/** Blades of grass along a line. */
const blades = (y: number, x0: number, x1: number, h: number, step: number): string => {
  let d = `M${x0} ${y}`;
  for (let x = x0, i = 0; x < x1; x += step, i++) {
    const hh = h * (0.7 + ((i * 5) % 4) * 0.15);
    d += ` Q${f(x + step * 0.1)} ${f(y - hh * 0.6)} ${f(x + step * 0.45)} ${f(y - hh)} Q${f(x + step * 0.55)} ${f(y - hh * 0.4)} ${f(x + step)} ${y}`;
  }
  return d;
};
/** A sun with pointed rays. */
function sunRays(cx: number, cy: number, r0: number, r1: number, n = 12): string {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, d = Math.PI / n * 0.55;
    out.push(`M${f(cx + Math.cos(a - d) * r0)} ${f(cy + Math.sin(a - d) * r0)} L${f(cx + Math.cos(a) * r1)} ${f(cy + Math.sin(a) * r1)} L${f(cx + Math.cos(a + d) * r0)} ${f(cy + Math.sin(a + d) * r0)}`);
  }
  return out.join(' ');
}
/** A pair of birds. */
const bird = (x: number, y: number, s = 1): string => `M${f(x - 4 * s)} ${f(y)} Q${f(x - 2 * s)} ${f(y - 3 * s)} ${f(x)} ${f(y)} Q${f(x + 2 * s)} ${f(y - 3 * s)} ${f(x + 4 * s)} ${f(y)}`;

/** A seeded random number generator (so that a picture is always the same). */
function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
/** Patches like the net of a giraffe: the cells of a loose grid (they never overlap), each a little smaller than its cell. */
function patches(clip: string, b: { x: number; y: number; w: number; h: number }, size: number, test: (x: number, y: number) => boolean, seed = 1, w = 0.9, shrink = 0.8): Piece {
  const r = rng(seed);
  const sites: [number, number][] = [];
  for (let j = -1, y = b.y; y < b.y + b.h + size; j++, y += size * 0.88) {
    for (let x = b.x - size + (j % 2 ? size / 2 : 0); x < b.x + b.w + size; x += size) sites.push([x + (r() - 0.5) * size * 0.5, y + (r() - 0.5) * size * 0.5]);
  }
  const parts: string[] = [];
  for (const [sx, sy] of sites) {
    if (!test(sx, sy)) continue;
    let poly0: [number, number][] = [[sx - size, sy - size], [sx + size, sy - size], [sx + size, sy + size], [sx - size, sy + size]];
    for (const [ox, oy] of sites) {
      if (ox === sx && oy === sy) continue;
      if (Math.hypot(ox - sx, oy - sy) > size * 2.2) continue;
      // keep the side of the middle line that is nearer to (sx, sy)
      const mx = (sx + ox) / 2, my = (sy + oy) / 2, nx = ox - sx, ny = oy - sy;
      const side = (p: [number, number]): number => (p[0] - mx) * nx + (p[1] - my) * ny;
      const out: [number, number][] = [];
      for (let i = 0; i < poly0.length; i++) {
        const p = poly0[i], q = poly0[(i + 1) % poly0.length];
        const sp = side(p), sq = side(q);
        if (sp <= 0) out.push(p);
        if ((sp <= 0) !== (sq <= 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
      }
      poly0 = out;
      if (poly0.length < 3) break;
    }
    if (poly0.length < 3) continue;
    const cx = poly0.reduce((a, p) => a + p[0], 0) / poly0.length, cy = poly0.reduce((a, p) => a + p[1], 0) / poly0.length;
    parts.push(poly(poly0.map((p) => [cx + (p[0] - cx) * shrink, cy + (p[1] - cy) * shrink] as Pt)));
  }
  return { d: parts.join(' '), clip, w };
}

/** Solid round-ish spots (a leopard, a cheetah) on a loose grid, where the test says yes. */
function spotsField(clip: string, b: { x: number; y: number; w: number; h: number }, gap: number, r0: number, r1: number, test: (x: number, y: number) => boolean, seed = 1): Piece {
  const rnd = rng(seed);
  const parts: string[] = [];
  for (let j = 0, y = b.y; y < b.y + b.h; j++, y += gap * 0.9) {
    for (let x = b.x + (j % 2 ? gap / 2 : 0); x < b.x + b.w; x += gap) {
      const cx = x + (rnd() - 0.5) * gap * 0.6, cy = y + (rnd() - 0.5) * gap * 0.6;
      const rx = r0 + rnd() * (r1 - r0), ry = rx * (0.75 + rnd() * 0.3), rot = rnd() * 180;
      if (test(cx, cy)) parts.push(ell(cx, cy, rx, ry, rot));
    }
  }
  return { d: parts.join(' '), clip, dot: true, w: 0.5 };
}

// ---------------------------------------------------------------- 1. LION
/** A shaggy mane: locks that lean the same way, from valleys to tips. */
function mane(cx: number, cy: number, rx: number, ryTop: number, ryBot: number, n: number, depth: number, lean: number, phase = 0): string {
  const at = (deg: number, k: number): [number, number] => {
    const a = (deg * Math.PI) / 180;
    const ry = Math.sin(a) < 0 ? ryTop : ryBot;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  };
  const step = 360 / n;
  const P = (p: [number, number]): string => `${f(p[0])} ${f(p[1])}`;
  let d = `M${P(at(phase, 1 - depth))}`;
  for (let i = 0; i < n; i++) {
    const a0 = phase + i * step;
    const jig = 1 + (((i * 7) % 5) - 2) * 0.03;
    const tip = at(a0 + step * lean, jig);
    d += ` Q${P(at(a0 + step * 0.05, 1 - depth * 0.05))} ${P(tip)} Q${P(at(a0 + step * (lean + 0.15), 1 - depth * 0.6))} ${P(at(a0 + step, 1 - depth))}`;
  }
  return d + 'Z';
}
/** Hair strokes of a mane, going out from the middle. */
function maneHair(cx: number, cy: number, rx: number, ry: number, rings: number[], n: number, len: number, w = 0.6): Piece {
  const parts: string[] = [];
  rings.forEach((r, j) => {
    for (let i = 0; i < n; i++) {
      const a = ((i + (j % 2) * 0.5) / n) * Math.PI * 2 + j * 0.2;
      const P = (k: number, da: number): string => `${f(cx + Math.cos(a + da) * rx * k)} ${f(cy + Math.sin(a + da) * ry * k)}`;
      parts.push(`M${P(r, 0)} Q${P(r + len * 0.6, 0.06)} ${P(r + len, 0.02)}`);
    }
  });
  return { d: parts.join(' '), w };
}
const L_MANE = mane(58, 76, 44, 45, 46, 14, 0.18, 0.75, 5);
const L_FACE = sm([[54, 54], [66, 57], [75, 66], [76, 76], [72, 88], [64, 95], [57, 101], [41, 98], [31, 87], [30, 72], [38, 59]]);
const L_HEADU = sm([[54, 51], [66, 42], [80, 42], [78, 58], [80, 76], [76, 93], [58, 104], [40, 101], [27, 88], [26, 70], [34, 56], [26, 44], [32, 40], [40, 46]]);
const L_EAR_R = sm([[63, 56], [66, 42], [78, 41], [82, 54], [76, 62]]);
const L_EAR_L = sm([[32, 60], [26, 47], [34, 40], [46, 46], [46, 56]]);
const L_BODY = sm([
  [88, 60], [108, 57], [135, 61], [158, 62], [176, 72], [184, 88], [184, 104], [180, 116], [183, 125, 1], [180, 135], [182, 146, 1],
  [160, 146, 1], [158, 143], [166, 140], [168, 132], [160, 124], [156, 121, 1], [152, 133], [154, 143], [156, 146, 1],
  [134, 146, 1], [134, 141], [139, 131], [140, 117], [136, 104],
  [118, 106], [104, 107], [103, 126], [102, 137], [105, 146, 1],
  [62, 146, 1], [61, 142], [66, 134], [66, 122], [68, 110], [72, 98],
], true, 1);
const L_TAIL = sm([[178, 90], [188, 98], [193, 112], [192, 126], [189, 134], [184, 132], [186, 120], [184, 108], [176, 98]]);
const L_TUFT = sm([[184, 130], [191, 130], [196, 140], [192, 150], [187, 156], [181, 148], [180, 138]]);
const L_ROCK = sm([[8, 190, 1], [10, 164], [26, 151], [48, 147], [110, 146], [150, 148], [186, 149], [196, 164], [196, 190, 1]], false) + ' L8 190Z';
const L_SUN = ell(112, 20, 11, 11);
const L_CANOPY = sm([[124, 44], [126, 36], [137, 30], [152, 27], [168, 27], [182, 28], [194, 32], [199, 40], [192, 46], [181, 43], [171, 48], [158, 45], [146, 48], [134, 47]]);
const L_TRUNK = 'M163 46 Q165 56 160 70 L160 84 L176 84 L172 70 Q170 58 173 46';
function lionScene(): Lesson {
  const upper = [L_MANE];
  const bb = [L_BODY];
  const hair = maneHair(58, 76, 44, 46, [0.6, 0.76], 22, 0.16);
  hair.clip = region(L_MANE, L_HEADU);
  const rays: string[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, b1 = a - 0.14, b2 = a + 0.14;
    rays.push(`M${f(112 + Math.cos(b1) * 14)} ${f(20 + Math.sin(b1) * 14)} L${f(112 + Math.cos(a) * 21)} ${f(20 + Math.sin(a) * 21)} L${f(112 + Math.cos(b2) * 14)} ${f(20 + Math.sin(b2) * 14)}`);
  }
  const eyeN = sm([[53, 69], [60, 64.5], [68, 67], [60, 72]]);
  const eyeF = sm([[35, 69], [41, 65.5], [48, 67.5], [41, 71]]);
  const nose = sm([[38, 78], [50, 76], [51, 80], [46, 86], [39, 83]]);
  return {
    id: 'savanna-lion', af: 'Leeu op die rots', en: 'Lion on a rock', level: 4, size: 200,
    steps: [
      [line(L_FACE)],
      [line(eyeN), line(eyeF)],
      [line(ell(60, 68.3, 3.2, 3.2)), line(ell(41.5, 68, 2.6, 2.6)), spot(60.4, 68.3, 1.5), spot(41.8, 68, 1.2)],
      [line(nose), spot(43, 81, 0.9), spot(48, 80, 0.9), line('M44.5 86 L44.5 92 M44.5 92 Q38 97 32 93 M44.5 92 Q54 97 62 91')],
      [line('M52 61 Q60 57 70 62'), line('M32 62 Q40 58 49 63'), line('M50 64 Q52 72 50 76'), line('M54 55 Q56 59 54 62 M60 54 Q62 58 61 60', 0.7)],
      [spot(52, 87, 0.8), spot(56, 89, 0.8), spot(51, 91, 0.8), spot(57, 85, 0.8), line('M33 88 Q22 87 17 91 M33 91 Q23 94 19 99', 0.7), line('M70 80 L76 83 M68 86 L74 90 M72 70 L77 72', 0.7)],
      [behind(L_MANE, [L_FACE, L_EAR_R, L_EAR_L])],
      [behind(L_EAR_R, [L_FACE]), behind(L_EAR_L, [L_FACE]), line('M68 52 Q72 46 76 50', 0.7), line('M30 54 Q31 48 36 46', 0.7)],
      [hair],
      [behind(L_BODY, upper)],
      [behind('M89 146 L88 134 Q86 124 88 108 M156 121 Q148 112 150 98 Q154 84 166 78', upper), line('M104 74 Q113 92 106 107', 0.8)],
      [line('M66 146 L67 141 M72 146 L72 141 M78 146 L78 141 M94 146 L94 141 M100 146 L100 141 M140 146 L140 141 M146 146 L146 141 M164 146 L164 142 M170 146 L170 141', 0.8)],
      [behind(L_TAIL, bb), behind(L_TUFT, bb), line('M187 134 L186 148 M191 133 L191 146 M184 134 L183 144', 0.6)],
      [within(tufts(L_BODY, { x: 60, y: 56, w: 130, h: 90 }, 9, 4.5, 2, 0.55), L_BODY, L_MANE)],
      [behind(L_ROCK, bb), behind('M26 151 Q36 160 30 172 Q36 182 30 190 M70 147 Q80 160 72 172 Q78 182 70 190 M118 146 Q110 160 122 172 M164 149 Q172 160 164 172 Q170 182 166 190', bb), line('M80 160 Q92 156 100 164 M140 170 Q150 166 158 174 M40 172 Q46 168 52 172 M96 178 Q106 175 112 180', 0.8)],
      [behind('M0 131 L200 131', bb)],
      [behind('M100 53 Q130 42 158 50 Q180 44 200 48', upper)],
      [line(L_SUN), { d: rays.join(' '), w: 0.8 }],
      [line(L_CANOPY), within(leaves(L_CANOPY, { x: 124, y: 28, w: 76, h: 22 }, 5, 0.5), L_CANOPY)],
      [behind(L_TRUNK, bb), behind('M162 58 Q154 52 148 47 M172 56 Q180 52 184 46', bb)],
      [line(cloud(30, 22, 0.8)), line(cloud(68, 10, 0.5), 1)],
      [line('M96 40 Q99 36 102 40 Q105 36 108 40', 0.9), line('M80 52 Q82 49 85 52 Q88 49 90 52', 0.9)],
      [line(blades(190, 0, 200, 11, 7))],
    ],
  };
}

// ---------------------------------------------------------------- 2. ELEPHANT
const E_HEAD_PTS: Pt[] = [[58, 45], [70, 52], [76, 70], [77, 94], [72, 114], [60, 127], [46, 130], [34, 126], [29, 112], [28, 98], [32, 78], [42, 56]];
const E_HEAD = sm(E_HEAD_PTS);
// the part of the ear that shows: the outside of the ear and then back along the edge of the head
const E_EAR = sm([[70, 52], [86, 44], [104, 52], [114, 78], [110, 108], [98, 132], [86, 136], [79, 124], [72, 114], [77, 94], [76, 70]]);
const E_BODY = sm([
  [80, 58], [96, 57], [122, 63], [146, 69], [161, 80], [168, 98], [167, 118], [165, 136], [166, 152], [168, 165, 1],
  [123, 165, 1], [122, 150], [121, 138], [118, 130], [110, 127], [101, 130], [100, 142], [100, 155], [101, 165, 1],
  [58, 165, 1], [58, 152], [60, 138], [59, 126], [56, 112], [62, 90],
], true, 1);
const E_TR_C: Pt[] = [[38, 104], [25, 97], [14, 82], [10, 62], [12, 44], [20, 30], [30, 24], [37, 30]];
const E_TR_W = [11, 10.5, 9.5, 8.5, 7.5, 6.5, 5.5, 4];
const E_TRUNK = tube(E_TR_C, E_TR_W);
const E_TUSK_C: Pt[] = [[38, 118], [28, 127], [16, 127], [8, 119], [5, 108]];
const E_TUSK = tube(E_TUSK_C, [4.6, 4.2, 3.4, 2.4, 0.5], false);
const E_TUSK2 = tube([[48, 124], [44, 133], [36, 138], [28, 137]], [3.4, 3, 2.2, 0.5], false);
const E_TAIL = tube([[166, 92], [173, 104], [175, 122], [172, 138]], [2, 1.7, 1.5, 1.3], false);
const E_BAO = sm([[150, 142, 1], [156, 122], [157, 100], [161, 86], [170, 76], [186, 76], [194, 84], [198, 100], [199, 124], [200, 142, 1]], false) + ' L150 142Z';
const E_CR1 = sm([[152, 58], [154, 49], [163, 43], [175, 40], [188, 42], [196, 48], [199, 57], [194, 64], [180, 66], [164, 66]]);


function elephantScene(): Lesson {
  const bb = [E_BODY];
  const hh = [E_HEAD, E_EAR];
  const skin = creases(E_BODY, { x: 58, y: 58, w: 112, h: 108 }, 10, 8, 0.5);
  skin.clip = region(E_BODY, E_HEAD, E_EAR);
  const eyeP = sm([[46, 86], [52, 83], [58, 86], [52, 90]]);
  return {
    id: 'savanna-elephant', af: 'Olifant by die kremetartboom', en: 'Elephant by the baobab', level: 4, size: 200,
    steps: [
      [line(E_HEAD)],
      [behind(E_TRUNK, [E_HEAD])],
      [line(E_EAR)],
      [line(eyeP), line(ell(52, 86.5, 2.6, 2.6)), spot(52.3, 86.6, 1.3)],
      [line('M44 79 Q52 75 60 79 M45 94 Q52 97 60 94 M62 74 Q66 84 64 94', 0.7), line('M46 58 Q54 55 64 59 M40 66 Q52 62 66 67 M36 74 Q50 70 68 76', 0.6)],
      [behind(E_TUSK, [E_HEAD]), behind(E_TUSK2, [E_HEAD])],
      [line('M32 118 Q46 126 62 118', 1), line('M62 118 Q68 114 68 108', 0.7), line('M32 90 Q38 94 36 100 M33 84 Q40 88 40 94', 0.6)],
      [behind(E_BODY, hh)],
      [behind('M81 165 L82 130 Q83 120 82 108 M145 165 L145 130 Q146 112 150 100', hh)],
      [line('M62 165 Q64 158 66 165 M70 165 Q72 158 74 165 M78 165 Q80 158 82 165 M86 165 Q88 158 90 165 M94 165 Q96 158 98 165 M127 165 Q129 158 131 165 M135 165 Q137 158 139 165 M149 165 Q151 158 153 165 M157 165 Q159 158 161 165', 0.9)],
      [behind(E_TAIL, bb), behind('M175 136 L172 148 M174 138 L175 150 M172 136 L169 146', bb)],
      [line('M70 106 Q84 98 90 84 M82 88 Q92 84 100 70 M80 96 Q94 98 104 92 M80 106 Q92 112 100 106 M82 118 Q92 120 96 124 M84 76 Q90 66 94 60', 0.7)],
      [{ d: rings(E_TR_C, E_TR_W, [2, 3, 4, 5, 6], 2), clip: region(E_TRUNK, E_HEAD), w: 0.7 }],
      [skin],
      [behind('M0 143 L200 143', [E_BODY, E_HEAD, E_EAR])],
      [behind(E_BAO, bb), behind('M180 100 Q186 104 192 98 M178 122 Q186 118 194 124 M160 108 Q170 104 176 112', bb)],
      [line(E_CR1), within(leaves(E_CR1, { x: 150, y: 38, w: 50, h: 30 }, 5, 0.45), E_CR1), line('M166 80 L162 66 M180 77 L180 66 M192 82 L194 66', 1.1)],
      [line(ell(104, 26, 12, 12)), { d: sunRays(104, 26, 16, 23), w: 0.8 }],
      [line(cloud(150, 24, 0.8)), line(cloud(70, 12, 0.5)), line(bird(128, 44, 1.2)), line(bird(116, 54, 1))],
      [line(blades(200, 0, 200, 14, 8)), line(ell(30, 178, 7, 3.5)), line(ell(46, 184, 5, 2.5)), line(ell(150, 176, 8, 3.5)), line(ell(168, 182, 5, 2.5)), line('M90 172 Q96 168 102 172 M104 150 Q110 147 116 150', 0.7)],
    ],
  };
}

// ---------------------------------------------------------------- 3. GIRAFFE
const G_BODY = sm([
  [44, 100], [52, 95], [70, 91], [88, 84], [97, 78], [103, 66], [110, 52], [118, 38], [123, 28],
  [126, 22], [134, 22], [144, 26], [154, 32], [161, 37], [161, 42], [154, 44], [146, 44], [138, 46],
  [132, 58], [126, 76], [122, 96], [121, 108], [119, 120], [118, 140], [119, 152], [118, 166], [121, 176, 1],
  [114, 176, 1], [113, 172, 1], [112, 176, 1], [105, 176, 1],
  [104, 168], [105, 152], [105, 140], [106, 129], [100, 129], [86, 130], [74, 129],
  [73, 136], [72, 150], [72, 164], [73, 176, 1], [65, 176, 1], [64, 172, 1], [63, 176, 1], [51, 176, 1],
  [52, 166], [52, 152], [51, 145], [46, 132], [42, 116], [42, 106],
], true, 1);
const G_TAIL = tube([[44, 102], [38, 112], [35, 128], [37, 142]], [2.4, 2, 1.8, 1.6], false);
const G_TUFT = sm([[34, 140], [40, 140], [41, 150], [37, 156], [33, 150]]);
const G_OSS1 = tube([[127, 26], [126, 17], [127, 10]], [2.6, 2.1, 1.8], false);
const G_OSS2 = tube([[135, 24], [137, 15], [139, 9]], [2.6, 2.1, 1.8], false);
const G_EAR = sm([[122, 32], [113, 27], [108, 30], [112, 37], [121, 38]]);
const G_TRUNK = tube([[167, 176], [166, 152], [170, 130], [164, 110], [168, 92]], [7, 5.5, 5, 4.5, 4], false);
const G_CAN1 = sm([[132, 86], [134, 76], [146, 70], [164, 68], [184, 70], [196, 76], [199, 84], [186, 89], [170, 85], [156, 91], [142, 89]]);
const G_CAN2 = sm([[148, 66], [152, 58], [166, 54], [182, 55], [192, 60], [190, 66], [176, 65], [162, 68]]);

function giraffeScene(): Lesson {
  const gb = [G_BODY];
  const both = [G_BODY, G_TRUNK];
  const bodyTest = (x: number, y: number): boolean => !(x > 124 && y < 54);
  const p1 = patches(G_BODY, { x: 36, y: 20, w: 130, h: 160 }, 14, bodyTest, 7, 1, 0.8);
  return {
    id: 'savanna-giraffe', af: 'Kameelperd by die doringboom', en: 'Giraffe by the acacia', level: 4, size: 200,
    steps: [
      [line(G_BODY)],
      [line('M113.5 172 L113 150 Q114 138 112 128', 0.9), line('M63.5 172 L64 150 Q65 138 72 130', 0.9)],
      [behind(G_OSS1, gb), behind(G_OSS2, gb), spot(127, 9, 2.4), spot(139, 8, 2.4)],
      [behind(G_EAR, gb)],
      [line(ell(141, 32, 3, 2.4)), spot(141.4, 32.2, 1.5), line('M137 29 Q141 27 146 30', 0.8)],
      [line('M158 38.5 L158.1 38.6', 1.4), line('M160 42 Q154 43 150 43.5 M146 36 Q151 38 153 36', 0.8)],
      [behind(G_TAIL, gb), line(G_TUFT)],
      [p1],
      [line('M104 72 L107 71 L105 66 L108 65 L107 60 L111 59 L109 53 L113 52 L112 46 L116 45 M119 36 L122 36', 0.8)],
      [line('M105 152 Q111 155 118 152 M52 148 Q58 151 63 148 M64 148 Q68 151 72 148', 0.8), line('M105 128 Q108 134 106 142 M74 129 Q72 136 74 142', 0.7)],
      [behind('M0 150 Q30 134 60 146 Q90 138 120 146 Q150 134 200 148', both)],
      [behind('M0 164 Q40 154 80 160 Q130 152 200 162', both)],
      [line(ell(30, 30, 12, 12)), { d: sunRays(30, 30, 16, 23), w: 0.8 }],
      [line(cloud(80, 14, 0.8)), line(cloud(170, 26, 0.6)), line(bird(100, 34, 1.2)), line(bird(90, 44, 1))],
      [behind(G_TRUNK, [G_BODY, G_CAN1]), behind('M166 104 Q155 96 148 90 M168 100 Q180 94 188 88', [G_BODY, G_CAN1])],
      [line(G_CAN1), line(G_CAN2), within(leaves(G_CAN1, { x: 130, y: 66, w: 70, h: 26 }, 5, 0.45), G_CAN1), within(leaves(G_CAN2, { x: 146, y: 52, w: 48, h: 18 }, 5, 0.45), G_CAN2)],
      [behind('M0 177 L200 177', both), behind(blades(177, 0, 200, 8, 6), both)],
      [line(blades(200, 0, 200, 14, 8)), line(ell(20, 188, 6, 3)), line(ell(90, 186, 7, 3)), line(ell(150, 190, 5, 2.5))],
    ],
  };
}

// ---------------------------------------------------------------- 4. ZEBRA
const Z_BODY = sm([
  [46, 38], [38, 42], [30, 52], [24, 62], [20, 68], [20, 73], [26, 76], [34, 72], [42, 68], [50, 66],
  [56, 76], [60, 90], [62, 104], [63, 120], [65, 140], [66, 156], [65, 166], [66, 172, 1],
  [76, 172, 1], [76, 168, 1], [77, 172, 1], [88, 172, 1],
  [87, 166], [88, 150], [88, 134], [90, 123], [100, 121], [120, 122], [134, 121],
  [138, 130], [138, 144], [139, 158], [138, 166], [140, 172, 1], [150, 172, 1], [151, 168, 1], [152, 172, 1], [164, 172, 1],
  [163, 160], [162, 146], [164, 132], [168, 116], [170, 96], [168, 82], [160, 71], [146, 67], [126, 68], [106, 68], [94, 64],
  [80, 55], [66, 45], [56, 37],
], true, 1);
const Z_CREST: Pt[] = [[56, 37], [66, 45], [80, 55], [94, 64]];
const Z_EAR = sm([[44, 38], [41, 26], [46, 17], [52, 24], [53, 37]]);
const Z_EAR2 = sm([[54, 38], [55, 26], [62, 20], [64, 30], [60, 40]]);
const Z_TAIL = tube([[168, 86], [176, 96], [179, 116], [177, 134]], [2.2, 1.9, 1.6, 1.4], false);
const Z_TUFT = sm([[173, 132], [181, 132], [184, 144], [179, 154], [174, 146]]);
const Z_CAN = sm([[148, 38], [152, 30], [166, 25], [184, 24], [196, 30], [199, 38], [190, 43], [176, 40], [162, 46], [152, 44]]);
const Z_CAN2 = sm([[160, 25], [168, 18], [182, 17], [190, 23]], false);
const Z_TRUNK = tube([[190, 172], [189, 130], [191, 92], [187, 64], [186, 42]], [6, 4.2, 3.6, 3.2, 3], false);

function zebraStripes(): Piece[] {
  const out: string[] = [];
  const band = (c: Pt[], w: number[]): void => { out.push(tube(c, w, false)); };
  // body: upright bands that lean back over the haunch
  for (let x = 74; x <= 164; x += 10.5) {
    const lean = x > 128 ? (x - 128) * 0.28 : 0;
    band([[x - 2, 54], [x + lean * 0.3, 80], [x + lean * 0.7, 104], [x + lean, 130]], [2.4, 3.3, 3.2, 2.4]);
  }
  // neck: bands across the neck, from the crest to the throat
  const crest: Pt[] = [[62, 38], [74, 47], [86, 56]];
  const throat: Pt[] = [[50, 68], [56, 80], [62, 94]];
  crest.forEach((c, i) => band([[c[0] + 3, c[1] - 6], [(c[0] + throat[i][0]) / 2 + 4, (c[1] + throat[i][1]) / 2], [throat[i][0] - 2, throat[i][1] + 2]], [1.8, 2.6, 2])); 
  // head: bands across the face
  band([[50, 34], [49, 50], [52, 64]], [1.6, 2.6, 1.8]);
  out.push('M20 70 Q20 62 26 60 Q30 66 34 70 Q28 76 22 76Z');
  return [{ d: out.join(' '), clip: region(Z_BODY, Z_EAR, Z_EAR2), dot: true, w: 0.5 }];
}
function legBands(): Piece {
  const out: string[] = [];
  for (const [x0, x1] of [[62, 89], [137, 165]]) {
    for (const y of [136, 150, 161]) out.push(tube([[x0 - 3, y - 1], [(x0 + x1) / 2, y + 1.5], [x1 + 3, y - 1]], [1.6, 2.2, 1.6], false));
  }
  return { d: out.join(' '), clip: Z_BODY, dot: true, w: 0.5 };
}

function zebraScene(): Lesson {
  const zb = [Z_BODY];
  const spikes: string[] = [];
  for (let i = 0; i < 11; i++) {
    const t = i / 11, t2 = (i + 1) / 11;
    const at = (u: number): [number, number] => {
      const k = u * (Z_CREST.length - 1), j = Math.min(Z_CREST.length - 2, Math.floor(k)), r = k - j;
      return [Z_CREST[j][0] + (Z_CREST[j + 1][0] - Z_CREST[j][0]) * r, Z_CREST[j][1] + (Z_CREST[j + 1][1] - Z_CREST[j][1]) * r];
    };
    const a = at(t), b = at(t2), m = at((t + t2) / 2);
    spikes.push(`M${f(a[0])} ${f(a[1] + 1)} L${f(m[0] - 1.5)} ${f(m[1] - 9)} L${f(b[0])} ${f(b[1] + 1)}`);
  }
  const eye = sm([[31, 49], [36, 46.5], [42, 49], [36, 52.5]]);
  return {
    id: 'savanna-zebra', af: 'Sebra in die gras', en: 'Zebra in the grass', level: 4, size: 200,
    steps: [
      [line(Z_BODY)],
      [behind(Z_EAR, zb), behind(Z_EAR2, zb), line('M45 34 Q44 26 47 21 M55 34 Q56 27 59 23', 0.7)],
      [line(eye), line(ell(36.4, 49.6, 2.4, 2.4)), spot(36.6, 49.8, 1.3)],
      [line('M22 66 L22.1 66.1', 1.6), line('M25 75 Q31 74 37 70 M21 71 Q22 74 26 75', 0.8), line('M31 44 Q36 42 42 45', 0.8)],
      [line('M64 166 Q76 168 88 166 M138 166 Q150 168 163 166', 0.9)],
      [behind(spikes.join(' '), zb, 0.9)],
      [behind(Z_TAIL, zb), line(Z_TUFT)],
      [{ d: 'M76 172 L76 132 Q77 124 80 120 M151 168 L150 140 Q151 128 154 122', clip: outside(Z_EAR, Z_EAR2), w: 0.8 }],
      [zebraStripes()[0]],
      [legBands()],
      [line('M88 123 Q96 112 92 98 Q90 86 94 70 M138 128 Q146 116 142 100', 0.7), line('M82 128 L86 130 M142 134 L146 136', 0.6)],
      [behind('M0 140 Q40 122 90 138 Q130 124 200 136', [Z_BODY, Z_TRUNK])],
      [behind(Z_TRUNK, [Z_CAN]), behind('M187 62 Q178 54 168 48 M188 58 Q196 52 198 44', [Z_CAN]), line(Z_CAN), line(Z_CAN2, 0.7), within(leaves(Z_CAN, { x: 148, y: 18, w: 52, h: 28 }, 5, 0.45), Z_CAN)],
      [line(ell(120, 24, 12, 12)), { d: sunRays(120, 24, 16, 23), w: 0.8 }],
      [line(cloud(60, 14, 0.6)), line(cloud(160, 8, 0.5)), line(bird(100, 44, 1.2)), line(bird(90, 52, 1))],
      [behind('M0 172 L200 172', [Z_BODY, Z_TRUNK]), behind(blades(172, 0, 200, 8, 6), [Z_BODY, Z_TRUNK])],
      [line(blades(200, 0, 200, 14, 8)), line(ell(30, 184, 7, 3)), line(ell(120, 186, 6, 3)), line(ell(170, 182, 5, 2.5))],
    ],
  };
}

// ---------------------------------------------------------------- 5. CHEETAH
const C_BODY = sm([
  [136, 52], [118, 60], [98, 80], [82, 96], [66, 110], [54, 126], [46, 144], [46, 160], [50, 168, 1],
  [58, 170, 1], [96, 170, 1], [99, 166], [92, 159], [84, 153], [80, 144], [90, 134], [104, 128], [112, 118],
  [113, 140], [114, 160], [112, 170, 1],
  [123, 170, 1], [123, 167, 1], [124, 170, 1], [137, 170, 1],
  [137, 160], [136, 146], [135, 132], [136, 118], [138, 100], [141, 84], [146, 66], [148, 58],
], true, 1);
const C_HEAD = sm([[140, 34], [152, 38], [160, 46], [166, 52], [166, 58], [159, 64], [148, 67], [138, 64], [130, 56], [131, 44]]);
const C_EAR1 = sm([[130, 46], [127, 34], [134, 28], [141, 35]]);
const C_EAR2 = sm([[141, 35], [143, 26], [151, 26], [153, 36]]);
const C_TAIL = tube([[50, 150], [40, 164], [26, 170], [14, 164], [10, 150], [14, 140]], [4, 3.8, 3.5, 3.3, 3.1, 3], true);
const C_CAN = sm([[150, 92], [153, 84], [166, 79], [182, 78], [196, 82], [200, 90], [192, 96], [178, 93], [166, 98], [156, 97]]);
const C_TRUNK = tube([[186, 172], [185, 140], [188, 112], [184, 96]], [5, 3.6, 3.2, 3], false);

function cheetahScene(): Lesson {
  const cb = [C_BODY];
  const hh = [C_HEAD, C_EAR1, C_EAR2];
  const eye = sm([[144, 47], [149, 44], [156, 46], [150, 50]]);
  const notBelly = (x: number, y: number): boolean => !(x > 84 && y > 140 && x < 112) && !(x > 104 && y > 118 && y < 130);
  const bodySpots = spotsField(C_BODY, { x: 40, y: 54, w: 100, h: 118 }, 8, 1.5, 2.3, (x, y) => notBelly(x, y) && !(x > 126 && y < 74), 5);
  bodySpots.clip = region(C_BODY, C_HEAD);
  const faceSpots = spotsField(C_HEAD, { x: 128, y: 32, w: 40, h: 36 }, 5.5, 0.7, 1.1, (x, y) => !(x > 140 && x < 158 && y > 42 && y < 54) && !(x > 158 && y > 46), 9);
  const tailRings = rings([[50, 150], [40, 164], [26, 170], [14, 164], [10, 150], [14, 140]], [4, 3.8, 3.5, 3.3, 3.1, 3], [2, 3, 4], 0);
  return {
    id: 'savanna-cheetah', af: 'Jagluiperd', en: 'Cheetah', level: 4, size: 200,
    steps: [
      [behind(C_BODY, [C_HEAD])],
      [line(C_HEAD)],
      [behind(C_EAR1, [C_HEAD]), behind(C_EAR2, [C_HEAD]), line('M130 40 Q130 34 134 32 M144 32 Q146 29 149 30', 0.7)],
      [line(eye), line(ell(150, 46.5, 2.6, 2.6)), spot(150.4, 46.7, 1.4)],
      [{ d: 'M152 50 Q155 58 151 66 L149.5 66 Q153 58 150 50Z', dot: true, w: 0.5 }, { d: 'M144 50 Q142 56 144 62', w: 0.8 }],
      [{ d: 'M164 49 L168 52 L166 56 L162 54Z', dot: true, w: 0.5 }, line('M166 58 Q158 62 150 61', 0.9), line('M160 56 L160.1 56.1', 1.4)],
      [line('M162 60 Q170 60 176 56 M162 62 Q170 64 176 64 M161 58 Q168 54 175 50', 0.6), spot(158, 53, 0.6), spot(155, 56, 0.6)],
      [behind('M124 170 L124 130 Q125 120 123 110', hh), line('M118 170 L118 164 M130 170 L130 164 M62 170 L62 165 M72 170 L72 165 M82 170 L82 165', 0.7)],
      [behind('M62 112 Q92 114 88 144 Q86 154 94 160 M58 134 Q70 130 78 140', hh), line('M92 128 Q100 126 106 130 M134 118 Q130 112 134 106', 0.7)],
      [behind(C_TAIL, cb)],
      [bodySpots],
      [faceSpots],
      [{ d: tailRings, w: 1.1, clip: C_TAIL }],
      [line(ell(36, 30, 13, 13)), { d: sunRays(36, 30, 17, 25), w: 0.8 }],
      [behind('M0 140 Q30 126 62 136 Q92 124 140 138 Q170 126 200 134', [C_BODY, C_TRUNK])],
      [behind(C_TRUNK, [C_CAN]), behind('M186 108 Q176 100 168 96 M186 104 Q194 100 196 94', [C_CAN]), line(C_CAN), within(leaves(C_CAN, { x: 150, y: 76, w: 52, h: 24 }, 5, 0.45), C_CAN)],
      [line(cloud(90, 16, 0.7)), line(cloud(150, 12, 0.5)), line(bird(70, 40, 1.2)), line(bird(60, 50, 1))],
      [behind('M0 171 L200 171', [C_BODY, C_TRUNK, C_TAIL]), behind(blades(171, 0, 200, 8, 6), [C_BODY, C_TRUNK, C_TAIL])],
      [line(blades(200, 0, 200, 14, 8)), line(ell(30, 186, 7, 3)), line(ell(110, 188, 6, 3)), line(ell(168, 184, 5, 2.5))],
    ],
  };
}

// ---------------------------------------------------------------- 6. RHINOCEROS
const R_BODY = sm([
  [80, 62], [100, 66], [124, 70], [146, 72], [164, 80], [172, 96], [173, 112], [168, 128], [167, 146], [168, 160], [170, 166, 1],
  [153, 166, 1], [152, 162, 1], [151, 166, 1], [136, 166, 1],
  [135, 152], [136, 138], [138, 128], [122, 129], [104, 131], [92, 129],
  [88, 138], [89, 152], [90, 160], [91, 166, 1],
  [76, 166, 1], [75, 162, 1], [74, 166, 1], [57, 166, 1],
  [56, 152], [55, 138], [52, 124], [46, 116], [38, 120], [28, 124], [16, 123], [10, 115], [11, 106], [16, 99],
  [24, 92], [32, 84], [40, 78], [50, 68], [64, 63],
], true, 1);
const R_HORN1 = tube([[20, 98], [16, 86], [12, 72], [9, 60]], [6, 5, 3.6, 0.8], false);
const R_HORN2 = tube([[35, 84], [33, 76], [31, 69]], [4.5, 3.5, 0.6], false);
const R_EAR = sm([[47, 72], [45, 59], [49, 50], [56, 55], [57, 68]]);
const R_TAIL = tube([[172, 98], [180, 108], [182, 126], [180, 138]], [2.2, 1.9, 1.6, 1.4], false);
const R_TUFT = sm([[178, 136], [184, 136], [186, 146], [181, 152], [177, 146]]);
const R_MOUNT = poly([[96, 146], [124, 96], [140, 70], [156, 46], [170, 74], [182, 98], [200, 120], [200, 146]]);
const R_POND = sm([[44, 184], [56, 176], [86, 172], [118, 174], [140, 180], [134, 192], [104, 196], [66, 196], [48, 192]]);

function rhinoScene(): Lesson {
  const rb = [R_BODY];
  const skin = creases(R_BODY, { x: 8, y: 62, w: 170, h: 106 }, 13, 6, 0.45);
  skin.clip = region(R_BODY);
  const bodyOut = [R_BODY];
  const birdBody = sm([[105, 60], [110, 55], [118, 55], [121, 59], [116, 63], [108, 64]]);
  return {
    id: 'savanna-rhino', af: 'Renoster en renosterwagter', en: 'Rhinoceros with an oxpecker', level: 4, size: 200,
    steps: [
      [line(R_BODY)],
      [behind(R_HORN1, rb), behind(R_HORN2, rb)],
      [behind(R_EAR, rb), line('M48 66 Q47 59 50 55', 0.7)],
      [line(sm([[25, 94], [30, 91.5], [35, 94], [30, 96.5]])), spot(30.2, 94, 1.3), line('M22 92 Q29 87 38 91', 0.8)],
      [spot(13, 108, 1.1), line('M11 114 Q22 116 34 113 Q40 111 44 114', 0.9), line('M13 104 Q18 100 22 102', 0.7)],
      [line('M16 99 Q22 104 24 110 M24 92 Q28 100 30 106', 0.7)],
      [line('M94 63 Q82 90 92 124 M99 68 Q90 92 97 118', 1.1), line('M60 66 Q56 90 62 112 M66 64 Q62 86 66 106', 0.9), line('M44 110 Q52 112 58 108 M46 100 Q54 104 62 100', 0.7)],
      [line('M150 73 Q138 100 148 128 M157 76 Q148 100 157 124', 1.1), line('M170 100 Q160 112 164 132 M130 74 Q124 84 130 96', 0.8)],
      [line('M56 150 Q72 154 90 150 M137 148 Q153 152 168 148 M58 134 Q74 138 90 134 M136 134 Q152 138 169 134', 0.9)],
      [line('M75 162 L75 140 Q76 132 80 128 M152 162 L152 140 Q153 130 158 126', 0.9), line('M60 166 L60 160 M66 166 L66 160 M80 166 L80 160 M86 166 L86 160 M140 166 L140 160 M146 166 L146 160 M157 166 L157 160 M163 166 L163 160', 0.8)],
      [behind(R_TAIL, rb), line(R_TUFT), line('M181 138 L180 148 M184 138 L184 147', 0.6)],
      [skin],
      [line(birdBody), line(ell(122, 54, 3.4, 3.2)), spot(123.4, 53.4, 0.8), { d: 'M125 53 L131 54 L125 56Z', dot: true, w: 0.6 }, line('M105 60 L97 65 L100 67 L108 63'), line('M110 59 Q114 57 118 60', 0.7), line('M112 64 L112 69 M116 63 L116 68', 0.9)],
      [behind('M0 146 L200 146', bodyOut)],
      [behind(R_MOUNT, rb), line('M144 66 L150 62 L154 68 L158 62 L162 70', 0.9)],
      [line(ell(64, 24, 12, 12)), { d: sunRays(64, 24, 16, 23), w: 0.8 }],
      [line(cloud(120, 22, 0.8)), line(cloud(180, 14, 0.5)), line(bird(150, 30, 1.2)), line(bird(165, 36, 1)), line(bird(20, 40, 1))],
      [behind('M0 167 L200 167', bodyOut), behind(blades(167, 0, 200, 8, 6), bodyOut)],
      [line(R_POND), within(waves(R_POND, { x: 44, y: 172, w: 100, h: 26 }, 6, 6, 0.6), R_POND)],
      [line('M154 190 Q152 176 156 168 M160 192 Q160 178 164 170 M166 190 Q170 180 172 172', 0.9), line(ell(156, 168, 1.8, 3.4)), line(ell(164, 170, 1.8, 3.4)), line(ell(172, 172, 1.8, 3.4))],
      [line(blades(200, 0, 44, 12, 7)), line(blades(200, 144, 200, 12, 7)), line(ell(20, 182, 7, 3)), line(ell(186, 184, 6, 3))],
    ],
  };
}

void [tufts, dots, fur, hatch, leaves, stripes, within, spot, behind, poly, ell, creases, tube, rings, blob, sunRays, bird, blades, cloud, patches, spotsField, waves];
export const SAVANNA: Lesson[] = [
  lazyLesson(['savanna-lion', 'Leeu op die rots', 'Lion on a rock'], 200, lionScene),
  lazyLesson(['savanna-elephant', 'Olifant by die kremetartboom', 'Elephant by the baobab'], 200, elephantScene),
  lazyLesson(['savanna-giraffe', 'Kameelperd by die doringboom', 'Giraffe by the acacia'], 200, giraffeScene),
  lazyLesson(['savanna-zebra', 'Sebra in die gras', 'Zebra in the grass'], 200, zebraScene),
  lazyLesson(['savanna-cheetah', 'Jagluiperd', 'Cheetah'], 200, cheetahScene),
  lazyLesson(['savanna-rhino', 'Renoster en renosterwagter', 'Rhinoceros with an oxpecker'], 200, rhinoScene),
];
