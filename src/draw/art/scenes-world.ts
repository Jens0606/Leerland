// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Scenes of the world and space: a rocket among the planets, a steam train on a viaduct, Cape Town,
// a lighthouse at sunset, a safari at sunset (the Big Five) and hot-air balloons over a farm.
// Every picture is a Lesson on a square of 400 × 400 (level 4); all steps together are the colouring page,
// so every shape is closed and a shape behind another stops at its outline (see `hole`).
import {
  bricks, crosshatch, dots, ellipsePath, fur, grid, hatch, leaves, scales, shingles, stripes, waves,
} from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyLesson } from './lazy';

type Pt = [number, number];
type Xf = (x: number, y: number) => Pt;
interface Box { x: number; y: number; w: number; h: number }

const f = (n: number): string => String(Math.round(n * 10) / 10);
const rad = (deg: number): number => (deg * Math.PI) / 180;

// ---------- paths: parse, map, reverse ----------
interface Edge { t: 'L' | 'C' | 'Q'; c: number[]; to: Pt }
interface Sub { s: Pt; e: Edge[]; z: boolean }

function parse(d: string): Sub[] {
  const tk = d.match(/[A-Za-z]|-?\d*\.?\d+/g) ?? [];
  const subs: Sub[] = [];
  let cur: Sub | null = null;
  let x = 0;
  let y = 0;
  let i = 0;
  let cmd = '';
  const num = (): number => parseFloat(tk[i++]);
  const need = (): Sub => {
    if (!cur || cur.z) {
      cur = { s: [x, y], e: [], z: false };
      subs.push(cur);
    }
    return cur;
  };
  while (i < tk.length) {
    if (/[A-Za-z]/.test(tk[i])) cmd = tk[i++];
    if (cmd === 'M') {
      x = num();
      y = num();
      cur = { s: [x, y], e: [], z: false };
      subs.push(cur);
      cmd = 'L';
    } else if (cmd === 'L') {
      x = num();
      y = num();
      need().e.push({ t: 'L', c: [], to: [x, y] });
    } else if (cmd === 'H') {
      x = num();
      need().e.push({ t: 'L', c: [], to: [x, y] });
    } else if (cmd === 'V') {
      y = num();
      need().e.push({ t: 'L', c: [], to: [x, y] });
    } else if (cmd === 'C') {
      const c = [num(), num(), num(), num()];
      x = num();
      y = num();
      need().e.push({ t: 'C', c, to: [x, y] });
    } else if (cmd === 'Q') {
      const c = [num(), num()];
      x = num();
      y = num();
      need().e.push({ t: 'Q', c, to: [x, y] });
    } else if (cmd === 'Z') {
      if (cur) {
        cur.z = true;
        x = cur.s[0];
        y = cur.s[1];
      }
    } else throw new Error(`path command ${cmd} not supported here`);
  }
  return subs;
}

function ser(subs: Sub[]): string {
  return subs
    .map((s) => `M${f(s.s[0])} ${f(s.s[1])}` + s.e.map((e) => (e.t === 'L' ? 'L' : e.t) + [...e.c, ...e.to].map(f).join(' ')).join('') + (s.z ? 'Z' : ''))
    .join('');
}

/** Every point of a path moved by a function. */
function mapPath(d: string, fn: Xf): string {
  const subs = parse(d).map((s) => ({
    s: fn(s.s[0], s.s[1]),
    z: s.z,
    e: s.e.map((e) => {
      const c: number[] = [];
      for (let k = 0; k < e.c.length; k += 2) c.push(...fn(e.c[k], e.c[k + 1]));
      return { t: e.t, c, to: fn(e.to[0], e.to[1]) };
    }),
  }));
  return ser(subs);
}

function area(s: Sub): number {
  const pts: Pt[] = [s.s];
  for (const e of s.e) {
    for (let k = 0; k < e.c.length; k += 2) pts.push([e.c[k], e.c[k + 1]]);
    pts.push(e.to);
  }
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % pts.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a;
}

function reverseSub(s: Sub): Sub {
  const nodes: Pt[] = [s.s, ...s.e.map((e) => e.to)];
  const m = s.e.length;
  const out: Edge[] = [];
  const closeGap = Math.hypot(nodes[m][0] - nodes[0][0], nodes[m][1] - nodes[0][1]) > 0.05;
  if (closeGap) out.push({ t: 'L', c: [], to: nodes[m] });
  for (let i = m - 1; i >= 0; i--) {
    const e = s.e[i];
    const c: number[] = [];
    for (let k = e.c.length - 2; k >= 0; k -= 2) c.push(e.c[k], e.c[k + 1]);
    out.push({ t: e.t, c, to: nodes[i] });
  }
  return { s: nodes[0], e: out, z: true };
}

/** The same path, drawn clockwise (cw) or the other way round (the rule `nonzero` makes a hole of a shape that runs against the one around it). */
function norm(d: string, cw: boolean): string {
  return ser(parse(d).map((s) => ((area(s) > 0) === cw ? s : reverseSub(s))));
}

function B(d: string): Box {
  let x0 = 1e9;
  let y0 = 1e9;
  let x1 = -1e9;
  let y1 = -1e9;
  for (const s of parse(d)) {
    const pts: Pt[] = [s.s];
    for (const e of s.e) {
      for (let k = 0; k < e.c.length; k += 2) pts.push([e.c[k], e.c[k + 1]]);
      pts.push(e.to);
    }
    for (const p of pts) (x0 = Math.min(x0, p[0])), (y0 = Math.min(y0, p[1])), (x1 = Math.max(x1, p[0])), (y1 = Math.max(y1, p[1]));
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/** A clip that is everything except the shapes: a line drawn with it stops at their outlines. */
const hole = (...ds: string[]): string => 'M-20 -20V420H420V-20Z' + ds.map((d) => norm(d, true)).join('');
/** A clip that is the shape without the shapes that lie wholly inside it (for a pattern). */
const inside = (d: string, ...holes: string[]): string => norm(d, true) + holes.map((h) => norm(h, false)).join('');

// ---------- curves and shapes ----------
/** Smooth curve through points, as cubic pieces (the first point is where the pen already is). */
function crv(pts: Pt[], k = 0.17): string {
  let s = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? pts[i + 1];
    s += `C${f(p1[0] + (p2[0] - p0[0]) * k)} ${f(p1[1] + (p2[1] - p0[1]) * k)} ${f(p2[0] - (p3[0] - p1[0]) * k)} ${f(p2[1] - (p3[1] - p1[1]) * k)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return s;
}
/** An open smooth line through points. */
const ln = (pts: Pt[], k = 0.17): string => `M${f(pts[0][0])} ${f(pts[0][1])}${crv(pts, k)}`;
/** A closed smooth shape through points. */
function sm(pts: Pt[], k = 0.17): string {
  const n = pts.length;
  let s = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    s += `C${f(p1[0] + (p2[0] - p0[0]) * k)} ${f(p1[1] + (p2[1] - p0[1]) * k)} ${f(p2[0] - (p3[0] - p1[0]) * k)} ${f(p2[1] - (p3[1] - p1[1]) * k)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return s + 'Z';
}
/** A straight-sided shape. */
const poly = (pts: Pt[]): string => `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z`;
/** An open straight line through points. */
const pl = (pts: Pt[]): string => `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}`;

/** An ellipse (four cubic pieces, clockwise), turned by deg. */
function E(cx: number, cy: number, rx: number, ry: number, deg = 0): string {
  const k = 0.5523;
  const c = Math.cos(rad(deg));
  const s = Math.sin(rad(deg));
  const q = (x: number, y: number): string => `${f(cx + x * c - y * s)} ${f(cy + x * s + y * c)}`;
  return `M${q(rx, 0)}C${q(rx, ry * k)} ${q(rx * k, ry)} ${q(0, ry)}C${q(-rx * k, ry)} ${q(-rx, ry * k)} ${q(-rx, 0)}C${q(-rx, -ry * k)} ${q(-rx * k, -ry)} ${q(0, -ry)}C${q(rx * k, -ry)} ${q(rx, -ry * k)} ${q(rx, 0)}Z`;
}
/** Points along an ellipse from angle a0 to a1 (degrees), turned by rot. */
function ep(cx: number, cy: number, rx: number, ry: number, rot: number, a0: number, a1: number, n = 12): Pt[] {
  const out: Pt[] = [];
  const c = Math.cos(rad(rot));
  const s = Math.sin(rad(rot));
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + ((a1 - a0) * i) / n);
    const x = rx * Math.cos(a);
    const y = ry * Math.sin(a);
    out.push([cx + x * c - y * s, cy + x * s + y * c]);
  }
  return out;
}
/** A capsule (a sausage) between two points: an arm, a leg, a tail. */
function cap(x0: number, y0: number, x1: number, y1: number, r0: number, r1 = r0): string {
  const l = Math.hypot(x1 - x0, y1 - y0) || 1;
  const dx = (x1 - x0) / l;
  const dy = (y1 - y0) / l;
  const nx = -dy;
  const ny = dx;
  const h = 0.7071;
  const pts: Pt[] = [
    [x0 + nx * r0, y0 + ny * r0],
    [x0 + (nx - dx) * r0 * h, y0 + (ny - dy) * r0 * h],
    [x0 - dx * r0, y0 - dy * r0],
    [x0 + (-nx - dx) * r0 * h, y0 + (-ny - dy) * r0 * h],
    [x0 - nx * r0, y0 - ny * r0],
    [x1 - nx * r1, y1 - ny * r1],
    [x1 + (-nx + dx) * r1 * h, y1 + (-ny + dy) * r1 * h],
    [x1 + dx * r1, y1 + dy * r1],
    [x1 + (nx + dx) * r1 * h, y1 + (ny + dy) * r1 * h],
    [x1 + nx * r1, y1 + ny * r1],
  ];
  return sm(pts);
}
/** A five-pointed star. */
function star(cx: number, cy: number, r: number, deg = 0, inner = 0.45): string {
  const pts: Pt[] = [];
  for (let i = 0; i < 10; i++) {
    const a = rad(-90 + deg + i * 36);
    const rr = i % 2 ? r * inner : r;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return poly(pts);
}
/** A four-pointed sparkle. */
const sparkle = (x: number, y: number, r: number): string => `M${f(x)} ${f(y - r)}Q${f(x + r * 0.12)} ${f(y - r * 0.12)} ${f(x + r)} ${f(y)}Q${f(x + r * 0.12)} ${f(y + r * 0.12)} ${f(x)} ${f(y + r)}Q${f(x - r * 0.12)} ${f(y + r * 0.12)} ${f(x - r)} ${f(y)}Q${f(x - r * 0.12)} ${f(y - r * 0.12)} ${f(x)} ${f(y - r)}Z`;

/** Move, turn, scale (and mirror) a shape drawn around its own origin. */
function mk(tx: number, ty: number, s = 1, deg = 0, flip = false): Xf {
  const c = Math.cos(rad(deg));
  const sn = Math.sin(rad(deg));
  return (x, y) => {
    const X = (flip ? -x : x) * s;
    const Y = y * s;
    return [tx + X * c - Y * sn, ty + X * sn + Y * c];
  };
}
const mp = (d: string, xf: Xf): string => mapPath(d, xf);
/** Pieces drawn around their own origin, placed. */
const place = (ps: Piece[], xf: Xf): Piece[] => ps.map((p) => ({ ...p, d: mapPath(p.d, xf), ...(p.clip ? { clip: mapPath(p.clip, xf) } : {}) }));

// ---------- pieces ----------
const L = (d: string, w?: number): Piece => (w ? { d, w } : { d });
/** A line that stops where it meets the outline of the shapes in front of it. */
const behind = (d: string, ...front: string[]): Piece => ({ d, clip: hole(...front) });
/** A line only inside a shape. */
const within = (d: string, shape: string, w?: number): Piece => ({ d, clip: shape, ...(w ? { w } : {}) });
const dot = (x: number, y: number, r = 2): Piece => ({ d: E(x, y, r, r), dot: true });
/** A big eye: an outline, a dark pupil. */
const eye = (x: number, y: number, r = 6, dx = 0, dy = 0): Piece[] => [L(E(x, y, r, r)), dot(x + dx, y + dy, r * 0.58)];
const hat = (shape: string, deg = 45, gap = 8, w = 0.5): Piece => hatch(shape, B(shape), deg, gap, w);
const spots = (shape: string, gap = 12, r = 1.4): Piece => dots(shape, B(shape), gap, r);
const sc = (shape: string, r = 8, w = 0.7): Piece => scales(shape, B(shape), r, w);
const wv = (shape: string, gap = 9, wave = 6, w = 0.6): Piece => waves(shape, B(shape), gap, wave, w);
const fr = (shape: string, size = 8, lean = 25, w = 0.6): Piece => fur(shape, B(shape), size, lean, w);
const lv = (shape: string, size = 11, w = 0.6): Piece => leaves(shape, B(shape), size, w);
const br = (shape: string, bw = 18, bh = 9, w = 0.6): Piece => bricks(shape, B(shape), bw, bh, w);
const sh = (shape: string, tw = 12, th = 9, w = 0.7): Piece => shingles(shape, B(shape), tw, th, w);
const gr = (shape: string, gap = 10, w = 0.6, angle = 0): Piece => grid(shape, B(shape), gap, w, angle);
const ch = (shape: string, gap = 8, w = 0.5): Piece[] => crosshatch(shape, B(shape), gap, w);
const stp = (shape: string, gap = 14, angle = 80, bend = 4, width = 3): Piece => stripes(shape, B(shape), gap, angle, bend, width);
void [shingles, stripes, grid, ellipsePath];

/** A fluffy cloud with a flat bottom, made of round puffs (closed shape). */
function cloud(x: number, y: number, s = 1, flip = false): string {
  const xf = mk(x, y, s, 0, flip);
  const d = 'M-46 14C-60 14-62 -8-44 -9C-44 -26-22 -32-12 -20C-6 -38 22 -40 28 -22C42 -28 58 -16 50 -4C64 -2 62 14 46 14Z';
  return mp(d, xf);
}
/** A leaf (closed) from a stem point, leaning at deg, with a midrib line. */
function leaf(x: number, y: number, deg: number, len: number, wid = len * 0.38): Piece[] {
  const xf = mk(x, y, 1, deg);
  const d = `M0 0C${f(wid)} ${f(-len * 0.25)} ${f(wid * 0.8)} ${f(-len * 0.75)} 0 ${f(-len)}C${f(-wid * 0.8)} ${f(-len * 0.75)} ${f(-wid)} ${f(-len * 0.25)} 0 0Z`;
  return [L(mp(d, xf)), L(mp(`M0 ${f(-len * 0.12)}L0 ${f(-len * 0.8)}`, xf), 0.6)];
}
/** A tuft of grass (open strokes). */
function tuft(x: number, y: number, s = 1): Piece {
  const d = `M${f(x - 9 * s)} ${f(y)}Q${f(x - 8 * s)} ${f(y - 8 * s)} ${f(x - 13 * s)} ${f(y - 14 * s)}M${f(x - 3 * s)} ${f(y)}Q${f(x - 3 * s)} ${f(y - 11 * s)} ${f(x - 4 * s)} ${f(y - 19 * s)}M${f(x + 3 * s)} ${f(y)}Q${f(x + 4 * s)} ${f(y - 10 * s)} ${f(x + 9 * s)} ${f(y - 16 * s)}M${f(x + 9 * s)} ${f(y)}Q${f(x + 9 * s)} ${f(y - 6 * s)} ${f(x + 14 * s)} ${f(y - 10 * s)}`;
  return { d, w: 0.9 };
}
/** A flower seen from the front: round petals round a middle. */
function flower(x: number, y: number, r: number, n = 5, deg = 0): Piece[] {
  const out: Piece[] = [];
  const pr = r * 0.55;
  for (let i = 0; i < n; i++) {
    const a = rad(deg - 90 + (360 / n) * i);
    out.push(L(E(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, pr, pr * 0.8, deg + (360 / n) * i)));
  }
  out.push(L(E(x, y, r * 0.33, r * 0.33)));
  return out;
}
/** A seagull far away: two arcs. */
const gull = (x: number, y: number, s = 1): Piece => ({ d: `M${f(x - 12 * s)} ${f(y)}Q${f(x - 6 * s)} ${f(y - 9 * s)} ${f(x)} ${f(y)}Q${f(x + 6 * s)} ${f(y - 9 * s)} ${f(x + 12 * s)} ${f(y)}`, w: 1 });
/** A sun: a circle with a face-less ring and pointed rays. */
function sunRays(x: number, y: number, r0: number, r1: number, n: number, deg = 0): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = rad(deg + (180 / n) * i);
    const rr = i % 2 ? r0 * 1.12 : r1;
    pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]);
  }
  return poly(pts);
}

const lesson = (id: string, af: string, en: string, steps: Piece[][]): Lesson => ({ id, af, en, level: 4, size: 400, steps });

// ---------- 1. a rocket among the planets ----------
const dotsAlong = (pts: Pt[], r = 1.3, clip?: string): Piece => ({ d: pts.map((p) => E(p[0], p[1], r, r)).join(''), dot: true, ...(clip ? { clip } : {}) });

function rocketScene(): Lesson {
  const xf = mk(215, 205, 0.92, 32);
  const T = (d: string): string => mp(d, xf);
  const mir = (d: string): string => mp(d, (x, y) => [-x, y]);
  const BODY_L = `M-30 60${crv([[-30, 60], [-34, 15], [-33, -20], [-27, -55], [-14, -82], [0, -100], [14, -82], [27, -55], [33, -20], [34, 15], [30, 60]])}Z`;
  const NOZ_L = 'M-17 56L-21 76Q0 83 21 76L17 56Z';
  const body = T(BODY_L);
  const noz = T(NOZ_L);
  const finL = ln([[-26, 8], [-34, 14], [-50, 36], [-61, 60], [-63, 86], [-48, 80], [-33, 68], [-26, 62]]);
  const finLpiece = behind(T(finL), body);
  const finRpiece = behind(T(mir(finL)), body);
  const flame = 'M-18 74Q-30 100 -22 116Q-16 108 -12 100Q-12 128 0 158Q12 128 12 100Q16 108 22 116Q30 100 18 74';
  const flame2 = 'M-9 76Q-14 98 0 130Q14 98 9 76';
  const flame3 = 'M-4 78Q-6 92 0 104Q6 92 4 78';
  const glassBig = T(E(0, -27, 11.5, 11.5));
  const rivets: Pt[] = [];
  for (let i = 0; i < 10; i++) rivets.push(xf(13.8 * Math.cos(rad(i * 36)), -27 + 13.8 * Math.sin(rad(i * 36))));

  // ringed planet
  const rc: Pt = [338, 82];
  const rr = 38;
  const planet = E(rc[0], rc[1], rr, rr);
  const ringPts = (rx: number, ry: number, a0: number, a1: number): Pt[] => ep(rc[0], rc[1], rx, ry, -20, a0, a1, 18);
  const oF = ringPts(70, 17, 0, 180);
  const iF = ringPts(52, 11.5, 180, 0);
  const band = `M${f(oF[0][0])} ${f(oF[0][1])}${crv(oF)}L${f(iF[0][0])} ${f(iF[0][1])}${crv(iF)}Z`;

  // small planet
  const sp: Pt = [135, 182];
  const smallPlanet = E(sp[0], sp[1], 26, 26);
  const orbit: Pt[] = [];
  orbit.push(...ep(sp[0], sp[1], 44, 12, -28, 0, 360, 40).slice(0, 40));

  // big planet in the corner
  const bigP = E(10, 440, 162, 162);

  // astronaut
  const ax = mk(318, 300, 1.05, -14);
  const A = (d: string): string => mp(d, ax);
  const helmetL = E(0, -22, 23, 23);
  const bodyL = sm([[-17, 4], [0, 1], [17, 4], [19, 22], [16, 40], [0, 43], [-16, 40], [-19, 22]]);
  const bodyA = A(bodyL);
  const helmet = A(helmetL);
  const armL = cap(-17, 10, -33, -6, 6.5);
  const armR = cap(17, 10, 34, 26, 6.5);
  const legL = cap(-8, 38, -12, 58, 7.5);
  const legR = cap(8, 38, 13, 58, 7.5);
  const gloveL = E(-35, -9, 7.5, 7.5);
  const gloveR = E(36, 28, 7.5, 7.5);
  const bootL = sm([[-19, 56], [-4, 56], [-3, 68], [-8, 71], [-20, 69]]);
  const bootR = sm([[4, 56], [19, 57], [21, 69], [9, 71], [3, 68]]);
  const pack = sm([[-22, 6], [-26, 24], [-22, 38], [-16, 36], [-16, 8]]);
  void pack;

  const steps: Piece[][] = [
    [L(body)],
    [within(T('M-40 -58Q0 -47 40 -58'), body), within(T('M-40 30Q0 38 40 30'), body), within(T('M-40 46Q0 54 40 46'), body)],
    [finLpiece, finRpiece],
    [behind(T('M-17 56L-21 76Q0 83 21 76L17 56'), body), within(T('M-26 67Q0 74 26 67'), noz)],
    [L(T(E(0, -27, 16, 16))), L(glassBig), L(T(E(0, 14, 9.5, 9.5))), L(T(E(0, 14, 6.5, 6.5)))],
    [dot(...xf(-4.4, -29.5), 1.9), dot(...xf(4.4, -29.5), 1.9), L(T('M-5.5 -22.5Q0 -18 5.5 -22.5'), 0.9), dotsAlong(rivets.filter((_, i) => i % 2 === 0), 1.2)],
    [behind(T(flame), body, noz), behind(T(flame2), body, noz), behind(T(flame3), body, noz)],
    // ringed planet
    [{ d: planet, clip: hole(band) }],
    [L(ln(oF)), L(ln(ringPts(61, 14.2, 0, 180)))],
    [L(ln(iF)), behind(ln(ringPts(70, 17, 180, 360)), planet), behind(ln(ringPts(61, 14.2, 180, 360)), planet), behind(ln(ringPts(52, 11.5, 180, 360)), planet)],
    [within(ln([[rc[0] - 44, rc[1] - 24], [rc[0], rc[1] - 17], [rc[0] + 44, rc[1] - 24]]), planet), within(ln([[rc[0] - 44, rc[1] - 8], [rc[0], rc[1] - 2], [rc[0] + 44, rc[1] - 8]]), planet)],
    // moon
    [L(E(70, 82, 38, 38))],
    [L(E(54, 68, 10, 8.5)), L(E(84, 96, 8, 7)), L(E(90, 62, 5.5, 5)), L(E(55, 100, 5, 4.5)), L(E(100, 82, 3.5, 3.5))],
    // small planet
    [L(smallPlanet), L(sm([[sp[0] - 17, sp[1] - 8], [sp[0] - 9, sp[1] - 16], [sp[0] + 2, sp[1] - 13], [sp[0] - 2, sp[1] - 4], [sp[0] - 10, sp[1]], [sp[0] - 17, sp[1] + 1]])), L(sm([[sp[0] + 6, sp[1] + 4], [sp[0] + 16, sp[1] - 1], [sp[0] + 19, sp[1] + 9], [sp[0] + 11, sp[1] + 17], [sp[0] + 3, sp[1] + 13]]))],
    [dotsAlong(orbit, 1.3, hole(smallPlanet)), L(E(sp[0] + 42, sp[1] - 4, 4, 4))],
    // the big planet
    [L(bigP)],
    [L(E(62, 336, 28, 11)), L(E(62, 336, 18, 6)), L(E(132, 384, 24, 9)), L(E(34, 392, 14, 6)), L(E(105, 345, 9, 4)), L(E(80, 404, 10, 4))],
    [L('M96 300L96 262', 1.2), L(poly([[96, 262], [124, 270], [96, 280]]))],
    // astronaut
    [L(bodyA)],
    [L(helmet), L(A(E(0, -22, 16, 13)))],
    [behind(A(armL), bodyA, A(gloveL)), behind(A(armR), bodyA, A(gloveR)), L(A(gloveL)), L(A(gloveR))],
    [behind(A(legL), bodyA, A(bootL)), behind(A(legR), bodyA, A(bootR)), L(A(bootL)), L(A(bootR))],
    [dot(...ax(-5, -23), 1.9), dot(...ax(5, -23), 1.9), L(A('M-5 -17Q0 -13 5 -17'), 0.9), L(A(E(0, 23, 7, 7)), 0.9)],
    [L(star(...ax(40, 8), 12, 20)), behind(A('M-23 -10Q-30 -2 -22 6'), bodyA)],
    // stars and sparkles
    [L(star(30, 190, 11, 10)), L(star(188, 52, 9, -8)), L(star(300, 40, 6.5, 15)), L(star(382, 182, 8, 0)), L(star(206, 352, 10, 18)), L(star(268, 268, 7, -10)), L(star(112, 28, 7, 8))],
    [L(sparkle(150, 112, 9)), L(sparkle(300, 190, 7)), L(sparkle(388, 28, 8)), L(sparkle(30, 140, 7)), L(sparkle(250, 340, 8)), L(sparkle(360, 250, 6))],
    [dot(165, 20, 1.6), dot(60, 30, 1.5), dot(215, 90, 1.6), dot(20, 235, 1.5), dot(350, 340, 1.6), dot(398, 110, 1.5), dot(290, 30, 1.5), dot(178, 148, 1.5), dot(380, 300, 1.4), dot(285, 360, 1.6), dot(150, 240, 1.4)],
    // comet and rocks
    [L(E(204, 24, 8, 8)), behind('M198 19Q232 0 270 8Q244 20 262 30Q236 32 248 48Q222 42 209 31', E(204, 24, 8, 8))],
    [L(sm([[255, 350], [266, 344], [276, 352], [272, 364], [258, 365]])), L(sm([[236, 296], [244, 291], [250, 298], [244, 304]])), L(sm([[368, 372], [380, 366], [390, 374], [384, 386], [370, 384]]))],
  ];
  return lesson('world-rocket', 'Vuurpyl tussen die planete', 'Rocket among the planets', steps);
}

// ---------- helpers shared by the scenes ----------
/** A rounded rectangle (closed, clockwise). */
function rr(x0: number, y0: number, x1: number, y1: number, r = 4): string {
  const k = r * 0.4477;
  return `M${f(x0 + r)} ${f(y0)}H${f(x1 - r)}C${f(x1 - k)} ${f(y0)} ${f(x1)} ${f(y0 + k)} ${f(x1)} ${f(y0 + r)}V${f(y1 - r)}C${f(x1)} ${f(y1 - k)} ${f(x1 - k)} ${f(y1)} ${f(x1 - r)} ${f(y1)}H${f(x0 + r)}C${f(x0 + k)} ${f(y1)} ${f(x0)} ${f(y1 - k)} ${f(x0)} ${f(y1 - r)}V${f(y0 + r)}C${f(x0)} ${f(y0 + k)} ${f(x0 + k)} ${f(y0)} ${f(x0 + r)} ${f(y0)}Z`;
}
/** Shapes in layers: each one stops where the ones before it (in front) begin. */
const layers = (shapes: string[], front: string[] = []): Piece[] => shapes.map((d, i) => behind(d, ...front, ...shapes.slice(0, i)));
/** A spoked wheel around (x, y): rim, tyre, hub, spokes. */
function wheel(x: number, y: number, r: number, spokes = 6): Piece[] {
  const sp: string[] = [];
  for (let i = 0; i < spokes; i++) {
    const a = rad((360 / spokes) * i + 15);
    sp.push(`M${f(x + r * 0.24 * Math.cos(a))} ${f(y + r * 0.24 * Math.sin(a))}L${f(x + r * 0.66 * Math.cos(a))} ${f(y + r * 0.66 * Math.sin(a))}`);
  }
  return [L(E(x, y, r, r)), L(E(x, y, r * 0.66, r * 0.66), 0.8), L(E(x, y, r * 0.24, r * 0.24)), L(sp.join(''), 0.8)];
}
/** A pine tree whose foot is at (x, y). */
function pine(x: number, y: number, h: number, w = h * 0.5): Piece[] {
  const t = h * 0.14;
  const trunk = `M${f(x - t * 0.5)} ${f(y)}V${f(y - h * 0.16)}H${f(x + t * 0.5)}V${f(y)}Z`;
  const tier = (top: number, bot: number, ww: number): string => `M${f(x)} ${f(top)}L${f(x + ww)} ${f(bot)}Q${f(x)} ${f(bot + h * 0.05)} ${f(x - ww)} ${f(bot)}Z`;
  const a = tier(y - h, y - h * 0.58, w * 0.5);
  const b = tier(y - h * 0.8, y - h * 0.34, w * 0.72);
  const c = tier(y - h * 0.58, y - h * 0.14, w * 0.95);
  return [...layers([a, b, c]), behind(trunk, c)];
}
/** A pebble. */
const pebble = (x: number, y: number, rx: number, ry: number, deg = 0): Piece => L(E(x, y, rx, ry, deg));

/** Pointed rays round a circle: each one a closed triangle that stands on the circle. */
function rays(cx: number, cy: number, r: number, len: number, n: number, deg = 0, hw = 8): Piece[] {
  const out: Piece[] = [];
  for (let i = 0; i < n; i++) {
    const a = deg + (360 / n) * i;
    const p = (rr_: number, aa: number): Pt => [cx + rr_ * Math.cos(rad(aa)), cy + rr_ * Math.sin(rad(aa))];
    out.push(L(poly([p(r - 0.5, a - hw), p(r + len, a), p(r - 0.5, a + hw)])));
  }
  return out;
}

// ---------- 2. a steam train on a viaduct ----------
function trainScene(): Lesson {
  const Y = 240; // the rails
  // viaduct
  const arches: Array<[number, number]> = [[10, 66], [86, 142], [162, 218], [238, 294]];
  let wall = 'M0 240H300V346';
  for (const [xl, xr] of [...arches].reverse()) {
    const m = (xl + xr) / 2;
    const hw = (xr - xl) / 2;
    wall += `H${xr}V300C${xr} ${f(300 - hw * 0.5523)} ${f(m + hw * 0.5523)} 272 ${m} 272C${f(m - hw * 0.5523)} 272 ${xl} ${f(300 - hw * 0.5523)} ${xl} 300V346`;
  }
  wall += 'H0Z';
  const ringOf = (xl: number, xr: number, o: number): string => {
    const m = (xl + xr) / 2;
    const hw = (xr - xl) / 2 + o;
    const top = 272 - o;
    return `M${xl - o} 346V300C${xl - o} ${f(300 - hw * 0.5523)} ${f(m - hw * 0.5523)} ${top} ${m} ${top}C${f(m + hw * 0.5523)} ${top} ${xr + o} ${f(300 - hw * 0.5523)} ${xr + o} 300V346`;
  };
  const ticks: string[] = [];
  for (let y = 252; y < 346; y += 12) for (const x0 of [-4, 72, 148, 224, 294]) ticks.push(`M${x0 < 0 ? 0 : x0} ${y}H${x0 < 0 ? 4 : x0 + 8}`);
  const slabTicks: string[] = [];
  for (let x = 12; x < 300; x += 18) slabTicks.push(`M${x} 240V252`);
  // train pieces
  const T1 = mk(190, Y);
  const boilerL = 'M40 -60H90C96 -60 100 -54 100 -48V-38C100 -32 96 -26 90 -26H40Z';
  const lampL = E(101, -46, 5.5, 5.5);
  const wheelsL = [E(30, -15, 15, 15), E(62, -15, 15, 15), E(88, -9, 9, 9)];
  const g = (d: string): string => mp(d, T1);
  const gw = wheelsL.map(g);
  const boiler = g(boilerL);
  const cab = g(rr(2, -63, 40, -26, 1));
  const roofL = rr(-3, -70, 45, -63, 3);
  const frame = g('M2 -26H102V-14H2Z');
  const funnelL = 'M80 -59L83 -76L77 -80H97L91 -76L94 -59';
  const lamp = g(lampL);
  const loco: Piece[][] = [
    [behind(cab, ...gw), behind(g(roofL), ...gw)],
    [behind(boiler, lamp, ...gw)],
    [behind(frame, ...gw), behind(g('M102 -14L114 0H98Z'), ...gw)],
    [...[0, 1, 2].map((i) => L(gw[i])), ...wheel(...T1(30, -15), 15).slice(1).map((p) => p), ...wheel(...T1(62, -15), 15).slice(1), ...wheel(...T1(88, -9), 9, 4).slice(1)],
    [L(g(rr(10, -56, 32, -34, 4))), L(g(rr(14, -52, 28, -38, 2)), 0.7), within(g('M56 -60V-26M82 -60V-26'), boiler), behind(g('M52 -59C52 -72 70 -72 70 -59'), boiler), behind(g(funnelL), boiler), L(g('M83 -76H91'), 0.8)],
    [L(lamp), dot(...T1(101, -46), 2), L(g('M104 -12L108 -4M101 -12L104 -4'), 0.8), behind(g('M90 -50V-30'), ...gw)],
  ];
  const T2 = mk(136, Y);
  const h = (d: string): string => mp(d, T2);
  const tw = [h(E(12, -10, 10, 10)), h(E(38, -10, 10, 10))];
  const tender = h('M2 -14V-44H48V-14Z');
  const tender2: Piece[][] = [
    [behind(tender, ...tw), behind(h('M4 -44C8 -58 18 -60 24 -52C30 -62 42 -58 46 -44'), tender), L(h(E(16, -49, 4, 3))), L(h(E(32, -50, 5, 3.5))), within(h('M2 -30H48'), tender)],
    [...wheel(...T2(12, -10), 10, 5), ...wheel(...T2(38, -10), 10, 5), L(pl([T2(48, -26), T1(0, -26)]), 1.2)],
  ];
  function carriage(x: number): Piece[][] {
    const T = mk(x, Y);
    const q = (d: string): string => mp(d, T);
    const cw = [q(E(11, -8, 8, 8)), q(E(51, -8, 8, 8))];
    const box = q(rr(0, -50, 62, -10, 3));
    const wins = [10, 26, 42].map((wx) => q(rr(wx, -38, wx + 11, -22, 3)));
    return [
      [behind(box, ...cw), behind(q('M0 -43H62'), ...cw), within(q('M0 -16H62'), box)],
      [...wins.map((w) => L(w)), L(q('M6 -50V-12M56 -50V-12'), 0.7)],
      [...wheel(...T(11, -8), 8, 5), ...wheel(...T(51, -8), 8, 5), L(pl([T(62, -22), T(66, -22)]), 1.2)],
    ];
  }
  const car1 = carriage(70);
  const car2 = carriage(4);
  const trainBodies = [cab, g(roofL), boiler, frame, tender, ...[70, 4].map((x) => mp(rr(0, -50, 62, -10, 3), mk(x, Y))), g(funnelL + 'Z'), g('M52 -60C52 -72 70 -72 70 -60Z')];

  // smoke
  const puffs = [cloud(272, 142, 0.3), cloud(246, 122, 0.4), cloud(206, 106, 0.5), cloud(158, 96, 0.55, true), cloud(108, 98, 0.45)];
  // sky things
  const sunC: Pt = [52, 46];
  const sunBody = E(sunC[0], sunC[1], 20, 20);
  const clouds = [cloud(190, 36, 0.55), cloud(340, 50, 0.6, true), cloud(95, 215, 0.0001)].slice(0, 2);

  // mountains
  const MA = poly([[-10, 262], [40, 175], [90, 100], [118, 140], [140, 118], [235, 262]]);
  const MB = poly([[232, 346], [232, 250], [290, 150], [330, 86], [365, 125], [400, 102], [400, 346]]);
  const shadeA = poly([[90, 100], [118, 140], [140, 118], [168, 160], [106, 160]]);
  const shadeB = poly([[330, 86], [365, 125], [400, 102], [400, 160], [338, 160]]);
  const mtn = (d: string, ...ex: string[]): string => hole(wall, ...trainBodies, ...puffs, ...clouds, ...ex) && d;
  void mtn;
  const front = [wall, ...trainBodies, ...puffs, ...clouds];

  // tunnel
  const outerArch = 'M305 240V212C305 187.1 325.1 167 350 167C374.9 167 395 187.1 395 212V240';
  const innerArch = 'M315 240V212C315 192.7 330.7 177 350 177C369.3 177 385 192.7 385 212V240';
  const innerClosed = innerArch + 'Z';
  const vous: string[] = [];
  for (let a = 195; a < 360; a += 15) vous.push(`M${f(350 + 35 * Math.cos(rad(a)))} ${f(212 + 35 * Math.sin(rad(a)))}L${f(350 + 45 * Math.cos(rad(a)))} ${f(212 + 45 * Math.sin(rad(a)))}`);
  for (let y = 222; y < 240; y += 9) vous.push(`M315 ${y}H305M385 ${y}H395`);

  const waterY = 346;
  const riverShape = poly([[0, 346], [400, 346], [400, 400], [0, 400]]);
  const steps: Piece[][] = [
    ...loco.slice(0, 1), loco[1], loco[2], loco[3], loco[4], loco[5],
    ...tender2, ...car1, ...car2,
    // smoke
    [...layers(puffs.slice(0, 3))],
    [...layers(puffs.slice(3), puffs.slice(0, 3))],
    // viaduct
    [L(wall)],
    [within(pl([[0, 252], [300, 252]]), wall), ...arches.map(([a, b]) => within(ringOf(a, b, 6), wall)), within(slabTicks.join(''), wall, 0.6)],
    [within(ticks.join(''), wall, 0.6), L(pl([[0, waterY], [400, waterY]]))],
    // mountains
    [behind(MB, ...front), behind(MA, ...front)],
    [behind(pl([[296, 132], [310, 142], [320, 130], [332, 146], [344, 130], [355, 142], [366, 130], [376, 140], [390, 128]]), ...front, ...[]), behind(pl([[60, 138], [70, 148], [82, 136], [94, 150], [106, 137], [116, 146], [126, 136]]), ...front)].map((p, i) => (i === 0 ? { ...p, clip: inside(MB, ...[]) } : { ...p, clip: MA })),
    [hat(shadeA, 60, 8), behind(pl([[90, 100], [106, 160], [118, 205], [128, 262]]), ...front)],
    [hat(shadeB, 60, 8), L(pl([[330, 86], [338, 160]]))],
    // tunnel
    [L(outerArch), L(innerArch), L(pl([[300, 240], [400, 240]]))],
    [L(vous.join(''), 0.7), hat(innerClosed, 70, 4.5, 0.5)],
    [br(poly([[300, 240], [400, 240], [400, 346], [300, 346]]), 24, 13, 0.6)],
    [...arches.map(([a, b]) => { const m = (a + b) / 2; const op = `M${a} 346V300C${a} 284.5 ${m - 15.5} 272 ${m} 272C${m + 15.5} 272 ${b} 284.5 ${b} 300V346Z`; return within(ln([[a - 2, 332], [m - 10, 322], [m + 14, 330], [b + 2, 318]]), op); })],
    // water
    [wv(riverShape, 9, 7, 0.6)],
    [pebble(40, 384, 14, 8), pebble(70, 392, 8, 5), pebble(355, 380, 16, 9), pebble(318, 390, 8, 5), pebble(385, 392, 9, 6)],
    [L(pl([[20, 400], [18, 372]]), 1.2), L(E(18, 368, 3, 7)), L(pl([[28, 400], [30, 366]]), 1.2), L(E(30, 362, 3, 8)), L(pl([[10, 400], [8, 380]]), 1.2), L(E(8, 376, 2.5, 6))],
    // sky
    [L(sunBody), ...rays(52, 46, 20, 14, 12)],
    [L(clouds[0]), L(clouds[1])],
    [gull(120, 40, 1), gull(150, 28, 0.8), gull(285, 70, 0.9), gull(310, 90, 0.7)],
  ].filter((s) => s.length > 0) as Piece[][];
  return lesson('world-train-viaduct', 'Stoomtrein op die brug', 'Steam train on the viaduct', steps);
}

// ---------- 3. Cape Town: Table Mountain, the harbour and the penguins ----------
/** An African penguin facing us, feet at the origin, about 100 high. Returns the pieces in four groups. */
function penguin(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const bodyD = sm([[0, -100], [22, -93], [33, -66], [37, -34], [30, -8], [0, -2], [-30, -8], [-37, -34], [-33, -66], [-22, -93]]);
  const body = T(bodyD);
  const feetD = [E(-14, -2, 13, 5.5), E(14, -2, 13, 5.5)];
  const feet = feetD.map(T);
  const flipL = T(sm([[-30, -66], [-46, -48], [-50, -26], [-43, -22], [-33, -42]]));
  const flipR = T(sm([[30, -66], [46, -48], [50, -26], [43, -22], [33, -42]]));
  const belly = T(sm([[0, -60], [17, -54], [25, -34], [18, -12], [0, -7], [-18, -12], [-25, -34], [-17, -54]]));
  const mask = T(sm([[0, -68], [12, -73], [21, -83], [17, -95], [6, -93], [0, -89], [-6, -93], [-17, -95], [-21, -83], [-12, -73]]));
  const beak = T('M-6 -80Q0 -88 6 -80L3.5 -72Q0 -69 -3.5 -72Z');
  const eyes: Piece[] = [];
  for (const sx of [-1, 1]) {
    const [ex, ey] = xf(sx * 10, -86);
    const s = Math.hypot(xf(1, 0)[0] - xf(0, 0)[0], xf(1, 0)[1] - xf(0, 0)[1]);
    eyes.push(L(E(ex, ey, 4.6 * s, 4.6 * s)), dot(ex + sx * 0.4 * s, ey + 0.4 * s, 2.6 * s));
  }
  const spotsP = [[-8, -46], [8, -47], [0, -36], [-11, -28], [10, -28], [0, -18]].map(([x, y]) => dot(...xf(x, y), 1.5));
  return [
    [behind(body, ...feet)],
    [behind(flipL, body), behind(flipR, body), L(belly), L(mask)],
    [L(beak), ...eyes],
    [...feet.map((d) => L(d)), ...spotsP],
  ];
}

function capeScene(): Lesson {
  // the big shapes
  const mountain = 'M-10 266V240L30 190Q46 150 56 128Q60 118 76 118H324Q340 118 346 128Q356 150 372 190L410 240V266Z';
  const lion = 'M-10 266Q10 222 40 210Q70 200 100 220Q125 240 135 266Z';
  const cloth0 = 'M76 126C70 100 100 92 112 104C118 84 150 82 160 100C172 80 208 80 216 98C230 82 262 84 268 102C284 92 316 100 306 126C322 130 328 146 318 150C312 160 296 156 294 146C288 160 268 160 264 146C256 160 236 158 232 146C224 158 204 158 200 146C192 158 172 158 168 146C160 158 140 158 136 146C128 158 108 156 106 146C98 156 80 154 80 142C66 142 62 132 76 126Z';
  const cloth = mp(cloth0, (x, y) => [200 + (x - 200) * 0.82, 120 + (y - 120) * 0.82]);
  const bx: Array<[number, number, number]> = [[140, 160, 238], [163, 182, 246], [185, 206, 230], [209, 228, 244], [232, 256, 236], [260, 280, 246], [284, 308, 232], [312, 332, 242], [336, 362, 236], [366, 402, 244]];
  const blds = bx.map(([a, b, t]) => poly([[a, 266], [a, t], [b, t], [b, 266]]));
  const gondola = rr(181, 196, 205, 212, 3);
  const shore: Pt[] = [[0, 316], [60, 309], [130, 317], [200, 311], [270, 317], [340, 309], [400, 315]];
  const water = `M0 266H400V315${crv([...shore].reverse())}Z`;
  // ships
  const sx = mk(338, 297, 0.75);
  const hullD = 'M-52 0H56L44 16H-44Z';
  const sail = (x: number, y: number, s: number): Piece[][] => {
    const T = mk(x, y, s);
    const q = (d: string): string => mp(d, T);
    const hull = q('M-22 0H22Q18 12 12 12H-12Q-18 12-22 0Z');
    const main = q('M1 -4V-42L19 -5Z');
    const jib = q('M-2 -4V-34L-19 -5Z');
    return [[L(hull)], [L(q('M0 0V-44'), 1.1), L(main), L(jib), within(q('M1 -20L10 -17'), main, 0.7)], [L(q('M0 -44L8 -41L0 -38'), 0.9), within(q('M-2 -18L-11 -16'), jib, 0.7)]];
  };
  const sb1 = sail(96, 308, 1);
  const sb2 = sail(206, 296, 0.75);
  const shipSil = poly([...[[-52, 0], [-52, -19], [2, -19], [2, -29], [8, -29], [8, -41], [18, -41], [18, -29], [46, -29], [46, 0], [56, 0], [44, 16], [-44, 16]]].map(([x, y]) => sx(x, y)));
  const sbHull1 = mp('M-22 0H22Q18 12 12 12H-12Q-18 12-22 0Z', mk(96, 308));
  const sbHull2 = mp('M-22 0H22Q18 12 12 12H-12Q-18 12-22 0Z', mk(206, 296, 0.75));
  const sbSil1 = poly([[74, 266], [74, 308], [118, 308], [114, 320], [78, 320]]);
  void sbSil1;
  const container = (x: number, y: number): Piece[] => [L(mp(rr(0, 0, 15, 9, 1), mk(x, y))), L(mp('M7.5 0V9', mk(x, y)), 0.6)];
  const shipPieces: Piece[] = [L(mp(hullD, sx)), within(mp('M-48 8H50', sx), mp(hullD, sx), 0.8)];
  const ship2: Piece[] = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) ship2.push(...container(sx(-49 + i * 16, -9 - j * 9)[0], sx(-49 + i * 16, -9 - j * 9)[1]));
  const bridge = mp('M6 0V-29H46V0Z', sx);
  const bridgeP: Piece[] = [L(bridge), L(mp(rr(11, -24, 19, -17, 1), sx)), L(mp(rr(23, -24, 31, -17, 1), sx)), L(mp(rr(35, -24, 42, -17, 1), sx)), L(mp('M8 -29L10 -41H18L20 -29', sx)), L(mp('M9 -35H19', sx), 0.8)];

  const pens: Array<[number, number, number]> = [[200, 392, 0.82], [112, 394, 0.62], [292, 394, 0.7]];
  const P = pens.map(([x, y, s]) => penguin(mk(x, y, s)));
  const chick = penguin(mk(338, 384, 0.4));
  void chick;
  const boulders = [
    sm([[-6, 340], [14, 326], [44, 322], [62, 336], [66, 358], [48, 368], [10, 368], [-6, 358]]),
    sm([[22, 392], [40, 376], [70, 374], [90, 384], [86, 402], [26, 402]]),
    sm([[336, 340], [356, 324], [384, 322], [408, 336], [408, 366], [384, 376], [352, 376], [338, 362]]),
    sm([[330, 398], [346, 384], [376, 382], [394, 392], [392, 402], [334, 402]]),
  ];
  const steps: Piece[][] = [
    [...P.map((g) => g[0][0])],
    [...P.flatMap((g) => g[1])],
    [...P.flatMap((g) => g[2])],
    [...P.flatMap((g) => g[3])],
    // mountain
    [behind(mountain, lion, ...blds, cloth)],
    [L(cloth)],
    [within('M92 112C98 108 104 112 108 118M150 96C158 90 166 94 170 100M206 94C214 88 222 92 226 98M258 98C266 92 274 96 278 104', cloth, 0.8), ...[0].map(() => within('M96 134C102 128 110 132 114 138M140 132C148 126 156 130 160 136M180 134C188 128 196 132 200 138M236 134C244 128 252 132 256 138', cloth, 0.8))],
    [behind('M118 150L112 190M156 150L160 184M196 150L190 190M244 150L250 188M284 150L282 192M330 135L336 175M70 135L62 170', cloth, gondola, lion), behind('M100 170Q130 164 160 168M250 172Q290 168 330 176M290 205Q330 200 380 212', cloth, lion, gondola)],
    [hat(poly([[300, 165], [352, 165], [394, 232], [300, 232]]), 65, 8)],
    [L(lion), L(E(40, 244, 18, 8)), L(E(84, 240, 13, 7)), L(E(62, 258, 16, 6))],
    // the town, cable car
    [...blds.slice(0, 5).map((b) => L(b))],
    [...blds.slice(5).map((b) => L(b)), L(pl([[0, 266], [400, 266]]))],
    [behind('M232 150L148 232', gondola, cloth, ...blds), L(gondola), L('M193 190V196', 1.2) && L(pl([[193, 187], [193, 196]]), 1), L(rr(184, 200, 190, 207, 1), 0.7), L(rr(195, 200, 201, 207, 1), 0.7)],
    ...bx.slice(0, 10).reduce<Piece[][]>((acc, [a, b, t], i) => {
      const w: Piece[] = [];
      const wy = t + 8;
      w.push(L(rr(a + 4, wy, a + 9, wy + 6, 0.5), 0.8), L(rr(b - 9, wy, b - 4, wy + 6, 0.5), 0.8));
      if (b - a > 20) w.push(L(rr(a + 4, wy + 12, a + 9, wy + 18, 0.5), 0.8), L(rr(b - 9, wy + 12, b - 4, wy + 18, 0.5), 0.8));
      if (i % 2 === 0) w.push(L(pl([[a, t], [(a + b) / 2, t - 8], [b, t]]), 1));
      (acc[Math.floor(i / 5)] ??= []).push(...w);
      return acc;
    }, []),
    // the harbour
    [{ ...wv(water, 8, 7, 0.6), d: waves(water, { x: 0, y: 270, w: 400, h: 50 }, 8, 7, 0.6).d, clip: inside(water, shipSil, sbHull1, sbHull2) }],
    [...sb1[0], ...sb2[0], ...shipPieces],
    [...sb1[1], ...sb2[1], ...ship2],
    [...bridgeP, ...sb1[2], ...sb2[2]],
    // beach
    [L(ln(shore))],
    [L(boulders[0]), L(boulders[2])],
    [L(boulders[1]), L(boulders[3]), within('M20 332Q30 346 28 364M48 330Q44 346 54 360', boulders[0], 0.8), within('M372 330Q362 346 374 362M350 340Q356 352 352 372', boulders[2], 0.8)],
    [dot(160, 330, 1.6), dot(250, 334, 1.6), dot(140, 350, 1.6), dot(238, 352, 1.6), dot(190, 326, 1.5), dot(270, 366, 1.5), dot(86, 340, 1.5), dot(150, 392, 1.6), dot(252, 394, 1.6), dot(120, 330, 1.4), dot(310, 340, 1.4), dot(80, 322, 1.4), dot(230, 326, 1.4)],
    [pebble(156, 372, 7, 4), pebble(250, 372, 6, 3.5), pebble(80, 350, 5, 3), pebble(318, 350, 6, 3.5), pebble(160, 332, 5, 3)],
    // sky
    [L(E(345, 48, 22, 22)), ...rays(345, 48, 22, 14, 12)],
    [L(cloud(60, 56, 0.7)), L(cloud(190, 40, 0.55, true)), ],
    [gull(250, 34, 1), gull(280, 22, 0.8), gull(40, 120, 0.9), gull(15, 96, 0.7), gull(130, 68, 0.7)],
  ].filter((s) => s.length > 0) as Piece[][];
  return lesson('world-cape-town', 'Kaapstad en Tafelberg', 'Cape Town and Table Mountain', steps);
}

// ---------- 4. a lighthouse on the rocks in the evening ----------
/** A chubby gull standing (feet at the origin, facing right). */
function gullSit(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const body = T(E(0, -16, 16, 15));
  const head = T(E(6, -36, 9, 9));
  const beak = T('M14 -37L25 -33L14 -31Z');
  return [
    [behind(body, head), L(head)],
    [behind(T('M-14 -14L-30 -8L-12 -5'), body), L(T(sm([[-10, -21], [8, -23], [12, -11], [-6, -7]]))), L(beak)],
    [dot(...xf(9, -38), 1.9), L(T('M-5 -1V6M-6 6H-10M5 -1V6M4 6H8'), 1)],
  ];
}
/** A sailing boat sitting on the water at the origin. */
function sailboat(x: number, y: number, s: number): { parts: Piece[][]; sil: string } {
  const T = mk(x, y, s);
  const q = (d: string): string => mp(d, T);
  const hull = q('M-24 0H24Q20 13 13 13H-13Q-20 13-24 0Z');
  const main = q('M1 -5V-46L22 -6Z');
  const jib = q('M-2 -5V-36L-21 -6Z');
  return {
    parts: [[L(hull)], [L(q('M0 0V-48'), 1.1), L(main), L(jib)], [within(q('M1 -22L12 -19M1 -34L8 -32'), main, 0.7), within(q('M-2 -18L-12 -16'), jib, 0.7), L(q('M0 -48L9 -45L0 -42'), 0.9)]],
    sil: poly([T(-22, -50), T(22, -50), T(24, 14), T(-24, 14)].map((p) => p)),
  };
}
function lighthouseScene(): Lesson {
  const HZ = 232;
  const tower = 'M285 335Q291 230 298 130H342Q349 230 355 335Z';
  const R1 = sm([[236, 374], [248, 346], [286, 330], [330, 326], [372, 332], [398, 350], [404, 404], [236, 404]]);
  const R2 = sm([[246, 388], [252, 366], [272, 356], [290, 366], [296, 386], [286, 404], [250, 404]]);
  const R3 = sm([[346, 392], [352, 368], [374, 358], [398, 366], [404, 404], [350, 404]]);
  const rocksFront = [R2, R3];
  const lantern = rr(302, 78, 338, 106, 3);
  const roof = 'M298 78Q320 50 342 78Z';
  const gallery = 'M288 130H352V121H288Z';
  const lampHouse = [lantern, roof, gallery];
  // sea for the waves (left of the tower and its rocks) and a sliver on the right
  const seaL = poly([[0, HZ], [282, HZ], [282, 326], [262, 334], [246, 346], [236, 372], [234, 400], [0, 400]]);
  const seaR = poly([[360, HZ], [400, HZ], [400, 324], [360, 326]]);
  const fishX = mk(70, 336, 1.1);
  const F = (d: string): string => mp(d, fishX);
  const fishHull = F('M-34 0H34Q30 14 18 14H-24Q-34 12-34 0Z');
  const cabin = F(rr(-12, -22, 12, 0, 2));
  const fishSil = poly([fishX(-34, -36), fishX(34, -36), fishX(34, 15), fishX(-34, 15)]);
  const buoySil = poly([[203, 324], [227, 324], [227, 360], [203, 360]]);
  const sb = sailboat(160, 282, 0.8);
  const far = mk(262, 250, 0.45);
  const farHull = mp('M-24 0H24Q20 13 13 13H-13Q-20 13-24 0Z', far);
  const farSil = poly([far(-24, -50), far(24, -50), far(24, 14), far(-24, 14)]);
  const wavesL = waves(seaL, { x: 0, y: 238, w: 282, h: 160 }, 12, 7, 0.6);
  const sun = 'M54 232C54 206.6 74.6 186 100 186C125.4 186 146 206.6 146 232Z';
  const sunRays: Piece[] = [];
  for (let a = 195; a <= 345; a += 15) {
    const p = (r: number, aa: number): Pt => [100 + r * Math.cos(rad(aa)), 232 + r * Math.sin(rad(aa))];
    sunRays.push(L(poly([p(45.5, a - 6.5), p(64, a), p(45.5, a + 6.5)])));
  }
  const gl = sailboat;
  void gl;
  const gull1 = gullSit(mk(268, 332, 0.8));
  const lanternParts: Piece[] = [L(lantern), L(E(320, 92, 8, 8)), dot(320, 92, 3), L(roof), L(E(320, 49, 4, 4)), L(pl([[320, 45], [320, 34]]), 1)];
  const beamL = poly([[302, 92], [170, 64], [170, 122]]);
  const beamR = poly([[338, 92], [400, 80], [400, 104]]);
  const strat = (x: number, y: number, len: number, h = 7): string => sm([[x, y], [x + len * 0.3, y - h], [x + len * 0.7, y - h * 0.9], [x + len, y], [x + len * 0.7, y + h * 0.9], [x + len * 0.3, y + h]], 0.2);
  const steps: Piece[][] = [
    [behind(tower, R1)],
    [within('M284 295Q320 303 356 295M284 255Q320 263 356 255M284 215Q320 223 356 215M284 175Q320 183 356 175', tower)],
    [L(gallery), L(lantern), L(roof)],
    [behind(pl([[292, 121], [292, 106]]), lantern), ...[292, 300, 308, 316, 324, 332, 340, 348].map((x) => L(pl([[x, 121], [x, 107]]), 0.9)), L(pl([[288, 107], [352, 107]]), 0.9)],
    [L(E(320, 92, 8, 8)), dot(320, 92, 3), L(E(320, 49, 4, 4)), L(pl([[320, 45], [320, 34]]), 1)],
    [L('M306 335V316Q320 296 334 316V335Z') && behind('M306 340V316Q320 296 334 316V340Z', R1), ...[275, 235, 195, 152].map((y) => L(E(320, y, 5, 7), 0.9))],
    [L(beamL), L(beamR)],
    // rocks
    [behind(R1, ...rocksFront)],
    [L(R2), L(R3)],
    [within('M262 330Q272 342 266 356M300 340Q310 352 304 364M340 334Q332 348 340 360M372 346Q366 358 372 368', R1, 0.8), within('M262 372Q268 380 262 392M370 372Q378 380 372 394', R2 + R3, 0.8)].map((p, i) => (i === 1 ? within('M262 372Q268 380 262 392', R2, 0.8) : p)),
    [within('M370 372Q378 380 372 394', R3, 0.8), ...gull1[0], ...gull1[1]],
    [...gull1[2]],
    // the sea
    [behind(pl([[0, HZ], [400, HZ]]), tower)],
    [{ ...wavesL, clip: inside(seaL, fishSil, sb.sil, farSil, buoySil) }],
    [{ ...waves(seaR, { x: 360, y: 238, w: 40, h: 90 }, 12, 7, 0.6), clip: seaR }],
    // boats
    [L(fishHull), L(cabin), L(F('M-34 -4H34'), 0.7) && within(F('M-34 -4H34'), fishHull, 0.7)],
    [L(F(rr(-8, -18, 4, -8, 1))), L(F(E(20, -8, 5, 5))), L(F('M-26 -4V-34'), 1.1), L(F('M-26 -34L-16 -31L-26 -28Z'), 0.9), L(F('M12 -22H-16'), 0.001) && L(F('M20 -2V-6'))].slice(0, 5),
    [...sb.parts[0], ...sb.parts[1], ...sb.parts[2]],
    [L(E(215, 351, 11, 8)), L(poly([[209, 346], [215, 326], [221, 346]])), within(pl([[203, 351], [227, 351]]), E(215, 351, 11, 8), 0.8), L(E(215, 325, 2.5, 2.5))],
    [L(farHull), L(mp('M0 0V-26M1 -4V-24L12 -5Z', far), 1)],
    // sun
    [L(sun)],
    [...sunRays],
    [...[[80, 244, 120], [72, 254, 128], [64, 266, 136], [56, 280, 144]].map(([a, y, b]) => within(pl([[a, y], [b, y]]), seaL, 1))],
    // sky
    [L(strat(30, 140, 90)), L(strat(40, 160, 60, 5)), L(strat(190, 168, 70, 6)), L(cloud(60, 110, 0.5, true)), L(cloud(230, 205, 0.0001))].slice(0, 4),
    [L('M60 28A22 22 0 1 0 82 56A17 17 0 1 1 60 28Z')],
    [L(star(130, 34, 8, 8)), L(star(214, 28, 6, 0)), L(star(256, 56, 5, 14)), L(star(24, 100, 6, 0)), L(star(380, 40, 7, 20)), L(sparkle(160, 20, 6)), L(sparkle(340, 60, 5))],
    [gull(210, 150, 1), gull(240, 134, 0.8), gull(120, 160, 0.9), gull(360, 150, 0.9)],
    [L(pl([[236, 344], [232, 376]]), 0.001)].slice(0, 0),
  ].filter((s) => s.length > 0) as Piece[][];
  void lampHouse;
  void lanternParts;
  return lesson('world-lighthouse', 'Vuurtoring in die aand', 'Lighthouse in the evening', steps);
}

// ---------- 5. a safari: the Big Five at sunset ----------
/** A closed outline of round bumps (a lion's mane, a cloud, a bush). */
function scal(cx: number, cy: number, r: number, n: number, bump: number, start = 0): string {
  const p = (rr_: number, a: number): string => `${f(cx + rr_ * Math.cos(rad(a)))} ${f(cy + rr_ * Math.sin(rad(a)))}`;
  let d = `M${p(r, start)}`;
  for (let i = 0; i < n; i++) d += `Q${p(r + bump, start + (360 / n) * (i + 0.5))} ${p(r, start + (360 / n) * (i + 1))}`;
  return d + 'Z';
}
const leg = (x0: number, x1: number, top = -30): string => `M${x0} ${top}V-3Q${x0} 0 ${x0 + 4} 0H${x1 - 4}Q${x1} 0 ${x1} -3V${top}`;

function elephant(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const body = T(sm([[-52, -64], [-24, -78], [28, -76], [56, -58], [64, -30], [56, -18], [-50, -18], [-60, -34]]));
  const head = T(E(-64, -52, 26, 28));
  const ear = T(sm([[-52, -88], [-26, -92], [-12, -66], [-20, -34], [-40, -30], [-54, -52]]));
  const trunk = T(sm([[-84, -46], [-102, -34], [-112, -16], [-108, -2], [-98, 0], [-96, -8], [-100, -18], [-90, -30], [-76, -40]]));
  const legs = [[-50, -30], [-26, -8], [14, 34], [38, 58]].map(([a, b]) => T(leg(a, b)));
  const tusk = T('M-70 -38Q-78 -24 -76 -8Q-72 -24 -64 -34Z');
  const tail = T(cap(60, -50, 70, -20, 2, 1.6));
  return [
    [behind(body, head, ear), ...legs.map((l) => behind(l, body, head, ear, trunk))],
    [behind(head, ear), behind(trunk, head, ear), behind(tusk, head, trunk)],
    [L(ear), within(T('M-48 -82Q-28 -66 -38 -38'), ear, 0.8), dot(...xf(-74, -57), 2.3), L(T('M-58 -36Q-52 -30 -46 -36'), 0.9)],
    [behind(tail, body), L(T('M70 -20L66 -12M70 -20L71 -11M70 -20L75 -12'), 0.9), within(T('M-30 -64Q-20 -50 -26 -30M10 -70Q20 -50 12 -26M40 -62Q48 -48 44 -32'), body, 0.8), ...[-44, -20, 24, 48].flatMap((x) => [dot(...xf(x, -5), 1.3), dot(...xf(x - 6, -5), 1.3)])],
  ];
}
function buffalo(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const body = T(sm([[-30, -60], [0, -74], [34, -66], [54, -48], [56, -22], [46, -14], [-34, -14], [-44, -30], [-44, -50]]));
  const head = T(sm([[-46, -52], [-64, -54], [-80, -40], [-82, -20], [-70, -8], [-52, -10], [-42, -24]]));
  const muzzle = T(E(-72, -14, 11, 8));
  const horn = T('M-44 -50C-50 -70-74 -72-92 -62C-76 -62-62 -60-56 -50Z');
  const ear = T(sm([[-44, -48], [-34, -58], [-26, -50], [-36, -42]]));
  const legs = [[-38, -24], [-20, -6], [24, 38], [42, 54]].map(([a, b]) => T(leg(a, b, -24)));
  return [
    [behind(body, head, ear), ...legs.map((l) => behind(l, body, head))],
    [behind(head, muzzle, ear), behind(horn, head, ear), L(muzzle), L(ear)],
    [dot(...xf(-62, -36), 2.2), dot(...xf(-76, -14), 1.5), dot(...xf(-68, -14), 1.5)],
    [behind(T(cap(54, -46, 60, -20, 1.6, 1.3)), body), within(T('M-24 -58Q-12 -68 0 -64M6 -58Q18 -66 30 -60M20 -44Q32 -50 42 -42M-30 -40Q-22 -34 -16 -40'), body, 0.9)],
  ];
}
function rhino(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const body = T(sm([[-40, -52], [-8, -62], [30, -60], [54, -44], [58, -20], [48, -16], [-38, -16], [-50, -30]]));
  const head = T(sm([[-42, -46], [-66, -42], [-90, -28], [-98, -16], [-86, -8], [-62, -14], [-42, -22]]));
  const horn = T(sm([[-94, -26], [-96, -44], [-88, -54], [-80, -50], [-80, -30]]));
  const horn2 = T(sm([[-76, -36], [-76, -46], [-70, -44], [-68, -36]]));
  const ear = T(sm([[-46, -48], [-42, -62], [-32, -52], [-38, -44]]));
  const legs = [[-34, -16], [-12, 6], [24, 42], [44, 60]].map(([a, b]) => T(leg(a, b, -26)));
  return [
    [behind(body, head, ear), ...legs.map((l) => behind(l, body, head))],
    [behind(head, horn, horn2, ear), behind(horn, head), behind(horn2, head), L(ear)],
    [dot(...xf(-60, -30), 2.2), dot(...xf(-88, -14), 1.5), L(T('M-92 -12Q-80 -6 -66 -14'), 0.9)],
    [behind(T(cap(58, -40, 66, -22, 1.6, 1.3)), body), within(T('M-30 -58Q-22 -40 -30 -20M30 -60Q24 -40 32 -20M-14 -60Q-8 -48 -14 -34'), body, 0.9), within(T('M-4 -56Q10 -50 24 -56M-4 -44Q10 -38 24 -44'), body, 0.7)],
  ];
}
function lion(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const sc2 = Math.hypot(xf(1, 0)[0] - xf(0, 0)[0], xf(1, 0)[1] - xf(0, 0)[1]);
  const mane = T(scal(0, -92, 46, 14, 6, -90));
  const mane2 = T(scal(0, -92, 36, 12, 4, -80));
  const face = T(E(0, -90, 27, 25));
  const muzzle = T(E(0, -80, 14, 10));
  const paws = [T(E(-18, -4, 13, 6)), T(E(18, -4, 13, 6))];
  const body = T(sm([[-24, -68], [-32, -40], [-34, -8], [-12, 0], [12, 0], [34, -8], [32, -40], [24, -68]]));
  const ears = [T(E(-23, -118, 8, 8)), T(E(23, -118, 8, 8))];
  const eyes: Piece[] = [];
  for (const sx of [-1, 1]) {
    const [ex, ey] = xf(sx * 12, -96);
    eyes.push(L(E(ex, ey, 4.6 * sc2, 4.6 * sc2)), dot(ex - sx * 0.4 * sc2, ey + 0.5 * sc2, 2.7 * sc2));
  }
  return [
    [behind(body, mane, ...paws), behind(mane, ...ears)],
    [behind(mane2, face), behind(face, muzzle), ...paws.map((p) => L(p)), L(T('M0 -50V-6'), 0.9), ...ears.map((e) => behind(e, mane2, face))],
    [L(muzzle), L(T('M-6 -86H6L0 -79Z')), L(T('M0 -79V-74M-9 -72Q-4 -68 0 -74Q4 -68 9 -72'), 0.9), ...eyes],
    [L(T('M-18 -106Q-12 -110 -6 -106M18 -106Q12 -110 6 -106'), 0.9), ...[-8, -5, 5, 8].map((x, i) => dot(...xf(x, -80 + (i % 2) * 3), 0.9)), within(T('M-14 -40Q-8 -30 0 -40Q8 -30 14 -40M-12 -26Q-6 -16 0 -26Q6 -16 12 -26'), body, 0.8)],
  ];
}
function jeep(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const sc2 = Math.hypot(xf(1, 0)[0] - xf(0, 0)[0], xf(1, 0)[1] - xf(0, 0)[1]);
  const body = T('M-72 -12V-38Q-72 -42 -66 -42H44L74 -34Q78 -34 78 -30V-12Z');
  const w1 = T(E(-46, -20, 20, 20));
  const w2 = T(E(46, -20, 20, 20));
  const spare = T(E(-84, -32, 12, 12));
  const driverHead = T(E(10, -64, 9, 9));
  const kidHead = T(E(-34, -64, 8.5, 8.5));
  const hatBrim = T(E(10, -71, 15, 3.5));
  const hatCrown = T(sm([[0, -72], [2, -84], [18, -84], [20, -72]]));
  const tors = (x: number): string => T(sm([[x - 12, -52], [x + 12, -52], [x + 14, -38], [x - 14, -38]]));
  const wheelParts = (cx: number): Piece[] => {
    const [x, y] = xf(cx, -20);
    const rim: string[] = [];
    for (let i = 0; i < 12; i++) rim.push(E(x + 16.5 * sc2 * Math.cos(rad(i * 30)), y + 16.5 * sc2 * Math.sin(rad(i * 30)), 0.9, 0.9));
    return [L(E(x, y, 12.5 * sc2, 12.5 * sc2), 0.8), L(E(x, y, 4.5 * sc2, 4.5 * sc2)), { d: rim.join(''), dot: true }];
  };
  return [
    [behind(body, w1, w2, spare), behind(T('M-68 -40V-92H-8V-40'), body, ...[driverHead, kidHead].map(() => ''))].map((p, i) => (i === 1 ? behind(T('M-68 -40V-82H-8V-40'), body) : p)),
    [L(w1), L(w2), ...wheelParts(-46), ...wheelParts(46)],
    [behind(tors(10), body), behind(tors(-34), body), L(driverHead), L(kidHead), L(hatBrim), behind(hatCrown, hatBrim)],
    [dot(...xf(6, -65), 1.6), dot(...xf(14, -65), 1.6), L(T('M6 -59Q10 -56 14 -59'), 0.9), L(T(rr(-30, -70, -14, -61, 3))), dot(...xf(-34, -58), 0.001) && L(T('M-38 -58Q-34 -55 -30 -58'), 0.9)],
    [behind(T(E(-84, -32, 12, 12)), body), behind(T(E(-84, -32, 7, 7)), body), L(T(E(76, -26, 4.5, 4.5))), L(T(rr(78, -20, 86, -10, 2))), within(T('M-72 -26H78M-26 -42V-14M12 -42V-14'), body, 0.8), L(T('M26 -41L34 -76H44L44 -41'), 0.9), L(T('M64 -33V-14M69 -33V-14M74 -32V-14'), 0.7)],
  ];
}
const acaciaTiny = (x: number, y: number, s: number): Piece[] => [L(poly([[x - 1.5 * s, y], [x - 1 * s, y - 14 * s], [x + 1 * s, y - 14 * s], [x + 1.5 * s, y]])), L(sm([[x - 14 * s, y - 14 * s], [x - 6 * s, y - 20 * s], [x + 8 * s, y - 21 * s], [x + 15 * s, y - 14 * s], [x + 2 * s, y - 11 * s]]))];

function safariScene(): Lesson {
  const HZ = 192;
  const ground = poly([[0, HZ], [400, HZ], [400, 400], [0, 400]]);
  const hill1 = 'M-10 192Q10 176 50 178Q80 180 104 192Z';
  const hill2 = 'M220 192Q260 176 320 178Q380 180 410 192Z';
  const hill2b = 'M300 192Q340 182 410 184V192Z';
  void hill2b;
  const sunC: Pt = [262, 170];
  const sunBody = E(sunC[0], sunC[1], 40, 40);
  const sunRays: Piece[] = [];
  for (let a = 190; a <= 350; a += 12) {
    const p = (r: number, aa: number): Pt => [sunC[0] + r * Math.cos(rad(aa)), sunC[1] + r * Math.sin(rad(aa))];
    sunRays.push({ ...L(poly([p(40.5, a - 4.5), p(60, a), p(40.5, a + 4.5)])), clip: hole(ground, hill1, hill2) });
  }
  // the acacia
  const trunk = sm([[64, 246], [72, 222], [76, 190], [74, 156], [66, 126], [96, 126], [98, 160], [94, 196], [98, 224], [106, 246]], 0.14);
  const canopy = sm([[10, 114], [24, 94], [56, 84], [100, 80], [142, 84], [176, 92], [192, 108], [178, 126], [140, 122], [100, 126], [58, 124], [26, 130]]);
  const branch = sm([[90, 162], [130, 162], [168, 154], [178, 160], [132, 176], [92, 184]], 0.14);
  const leo = leopardParts(mk(142, 158, 1));
  const mound = sm([[6, 262], [10, 246], [18, 232], [28, 230], [36, 244], [44, 262]]);
  const E1 = elephant(mk(330, 272, 0.88, 0, false));
  const B1 = buffalo(mk(204, 270, 0.7, 0, false));
  const R1 = rhino(mk(250, 356, 0.78, 0, false));
  const L1 = lion(mk(348, 396, 0.72, 0, false));
  const J1 = jeep(mk(98, 376, 0.92, 0, false));
  const steps: Piece[][] = [
    J1[0], J1[1], J1[2], J1[3], J1[4],
    L1[0], L1[1], L1[2], L1[3],
    E1[0], E1[1], E1[2], E1[3],
    R1[0], R1[1], R1[2], R1[3],
    B1[0], B1[1], B1[2], B1[3],
    // tree and leopard
    [behind(trunk, canopy)],
    [L(canopy), behind(branch, trunk)],
    [sc(canopy, 11, 0.6)],
    [within('M72 230Q80 200 76 170M96 220Q90 190 96 160M84 246V210', trunk, 0.8)],
    ...leo,
    // the land
    [behind(pl([[0, HZ], [400, HZ]]), trunk)],
    [behind(hill1, trunk), L(hill2)],
    [L(mound), within('M16 252Q24 246 30 252M12 240Q22 236 34 240', mound, 0.8), ...acaciaTiny(358, 190, 0.9), ...acaciaTiny(386, 191, 0.7), ...acaciaTiny(226, 190, 0.7)],
    // sun
    [{ ...L(sunBody), clip: hole(ground, hill1, hill2) }],
    [...sunRays],
    // grass
    [tuft(30, 215, 1), tuft(118, 236, 1.1), tuft(120, 280, 1.2), tuft(196, 296, 1), tuft(300, 296, 1.1), tuft(30, 392, 1.1), tuft(190, 394, 1.2), tuft(380, 296, 1)],
    [...flower(205, 380, 8, 5), ...flower(268, 382, 8, 6, 10), ...flower(18, 304, 8, 5, 20), ...flower(392, 304, 7, 5, 5), ...flower(150, 392, 6, 5, 0)],
    [L(cloud(330, 52, 0.65)), L(cloud(70, 40, 0.55, true)), L(cloud(190, 100, 0.0001))].slice(0, 2),
    [gull(150, 30, 1), gull(180, 18, 0.8), gull(210, 56, 0.9), gull(360, 110, 0.8), gull(330, 96, 0.6)],
    [pebble(40, 280, 8, 5), pebble(218, 366, 7, 4), pebble(14, 346, 6, 4), pebble(378, 292, 7, 4), pebble(300, 380, 6, 3.5)],
  ].filter((s) => s.length > 0) as Piece[][];
  void leo;
  return lesson('world-safari', 'Safari met die Groot Vyf', 'Safari with the Big Five', steps);
}

/** The leopard lying on its branch (origin: under its belly). */
function leopardParts(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const body = T(cap(-34, -10, 20, -10, 11, 10));
  const head = T(E(32, -6, 12, 11));
  const ears = [T(E(25, -17, 4.5, 4.5)), T(E(39, -16, 4.5, 4.5))];
  const paws = [T(cap(12, -2, 14, 11, 4.5, 4)), T(cap(-26, -2, -24, 11, 4.5, 4))];
  const tail = T(cap(-42, -12, -56, 8, 3, 2.4));
  const rosettes = [[-30, -14], [-20, -6], [-14, -15], [-4, -9], [4, -16], [10, -7], [-26, -4]].map(([x, y]) => L(T(E(x, y, 2.6, 2.2)), 0.8));
  return [
    [behind(body, head, ...paws), behind(tail, body)],
    [...paws.map((p) => behind(p, body)), ...ears.map((e) => behind(e, head, body)), L(head)],
    [dot(...xf(28, -8), 1.7), dot(...xf(37, -8), 1.7), L(T('M31 -4L34 -4L32.5 -1.5Z')), L(T('M28 1Q32.5 4 37 1'), 0.9), ...rosettes, dot(...xf(32, -13), 1)],
  ];
}

// ---------- 6. hot-air balloons over a farm ----------
function balloon(xf: Xf, kind: 0 | 1 | 2): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const s = Math.hypot(xf(1, 0)[0] - xf(0, 0)[0], xf(1, 0)[1] - xf(0, 0)[1]);
  const env = T(sm([[0, -50], [26, -44], [43, -22], [46, 0], [38, 24], [22, 40], [12, 48], [-12, 48], [-22, 40], [-38, 24], [-46, 0], [-43, -22], [-26, -44]]));
  const basket = T(rr(-16, 84, 16, 104, 3));
  const heads = [T(E(-6, 80, 5.5, 5.5)), T(E(7, 81, 5, 5))];
  const ropes = [[-12, -15], [-4, -5], [4, 5], [12, 15]].map(([a, b]) => L(T(`M${a} 48L${b} 84`), 0.9));
  const lines: Piece[] = [];
  if (kind === 0 || kind === 1) {
    lines.push(within(T(ln([[0, -50], [-22, -30], [-30, 0], [-24, 30], [-12, 48]])), env), within(T(ln([[0, -50], [22, -30], [30, 0], [24, 30], [12, 48]])), env), within(T('M0 -50V48'), env));
  } else {
    for (const x of [-30, -15, 0, 15, 30]) lines.push(within(T(ln([[x * 0.2, -50], [x * 1.1, -20], [x * 1.1, 10], [x * 0.55, 48]])), env));
  }
  const bands: Piece[] = kind === 2 ? [within(T('M-50 24Q0 34 50 24'), env)] : [within(T('M-50 -16Q0 -8 50 -16'), env), within(T('M-50 14Q0 22 50 14'), env)];
  const deco: Piece[] =
    kind === 0
      ? [L(star(...xf(-12, 0), 6.5 * s, 0)), L(star(...xf(12, 0), 6.5 * s, 0)), within(T('M-50 36Q0 44 50 36'), env, 0.8)]
      : kind === 1
        ? [hat(T(sm([[-30, 16], [0, 22], [30, 16], [22, 40], [12, 48], [-12, 48], [-22, 40]])), 60, 6 * s, 0.5)].slice(0, 0).concat([L(T(E(-14, 0, 5, 5))), L(T(E(14, 0, 5, 5))), L(T(E(0, -30, 5, 5)))])
        : [L(T(E(0, -4, 6, 6))), L(T(E(0, -30, 4, 4)))];
  return [
    [L(env)],
    [...lines, ...bands],
    [...ropes, L(basket), behind(heads[0], basket), behind(heads[1], basket)],
    [...deco, ...[dot(...xf(-6, 80), 1.3 * s + 0.2), dot(...xf(7, 81), 1.2 * s + 0.2)], hat(basket, 0, 5 * s, 0.6), L(T('M0 50Q-5 57 0 64Q5 57 0 50Z'), 0.9)],
  ];
}
function tractor(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const rear = T(E(24, -24, 24, 24));
  const front = T(E(-40, -14, 14, 14));
  const hood = T(rr(-54, -46, -6, -22, 5));
  const cab = T(rr(-4, -72, 40, -26, 4));
  const roof = T(rr(-8, -80, 44, -72, 3));
  const chassis = T(rr(-44, -30, 30, -20, 2));
  const wheelPart = (cx: number, cy: number, r: number, sp: number): Piece[] => {
    const [x, y] = xf(cx, cy);
    const k = Math.hypot(xf(1, 0)[0] - xf(0, 0)[0], xf(1, 0)[1] - xf(0, 0)[1]);
    const tread: string[] = [];
    for (let i = 0; i < 14; i++) tread.push(E(x + r * 0.84 * k * Math.cos(rad(i * (360 / 14))), y + r * 0.84 * k * Math.sin(rad(i * (360 / 14))), 1.1, 1.1));
    return [...wheel(x, y, r * k, sp).slice(1, 4), { d: tread.join(''), dot: true }];
  };
  return [
    [behind(cab, rear), behind(roof, rear), behind(hood, front)],
    [behind(chassis, rear, front, hood), L(rear), L(front)],
    [...wheelPart(24, -24, 24, 6), ...wheelPart(-40, -14, 14, 5)],
    [L(T(rr(0, -66, 34, -42, 3))), L(T(E(15, -54, 7, 7))), L(T(E(15, -62, 11, 3))), L(T(sm([[8, -64], [10, -73], [20, -73], [22, -64]]))), dot(...xf(12, -55), 1.3), dot(...xf(18, -55), 1.3)],
    [L(T(E(-56, -34, 4, 4))), within(T('M-52 -44V-24M-48 -44V-24M-44 -44V-24'), hood, 0.8), L(T(cap(-30, -46, -30, -66, 3, 2.4))), L(T('M-8 -26H40'), 0.001) && within(T('M-44 -33H-8'), hood, 0.8)],
  ];
}
function cow(xf: Xf): Piece[][] {
  const T = (d: string): string => mp(d, xf);
  const body = T(rr(-26, -36, 22, -12, 9));
  const head = T(E(-36, -30, 10, 9));
  const legs = [-22, -12, 8, 18].map((x) => T(`M${x} -16V-2H${x + 5}V-16`));
  return [
    [behind(body, head), ...legs.map((l) => behind(l, body))],
    [L(head), L(T(E(-43, -26, 6, 4.5))), behind(T('M-40 -38L-44 -46M-32 -38L-30 -46'), head), dot(...xf(-37, -33), 1.6)],
    [within(T(sm([[-18, -34], [-6, -36], [-4, -22], [-16, -20]])), body), within(T(sm([[6, -30], [18, -34], [22, -22], [10, -16]])), body), behind(T(cap(22, -30, 28, -12, 1.4, 1.2)), body), L(T(E(-4, -12, 4, 3)))].map((p, i) => (i < 2 ? L(p.clip as string) : p)),
  ];
}

function balloonScene(): Lesson {
  const FY = 236; // the yard line
  // fields
  const xl = (y: number): number => 302 - (y - 236) * 0.585;
  const xr = (y: number): number => 338 + (y - 236) * 0.207;
  const ys = [236, 276, 322, 400];
  const jit = [[0, 5, -4, 0], [0, -6, 4, 0], [0, 3, -5, 0]];
  const leftCells: string[] = [];
  const fl = [0, 0.34, 0.64, 1];
  for (let r = 0; r < 3; r++) {
    const P = (c: number, rowi: number): Pt => [xl(ys[rowi]) * fl[c] + (c > 0 && c < 3 ? jit[rowi % 3][c] * (rowi + 1) * 0.6 : 0), ys[rowi]];
    for (let c = 0; c < 3; c++) leftCells.push(poly([P(c, r), P(c + 1, r), P(c + 1, r + 1), P(c, r + 1)]));
  }
  const rightCells: string[] = [];
  const fr2 = [0, 0.5, 1];
  for (let r = 0; r < 3; r++) {
    const P = (c: number, rowi: number): Pt => [xr(ys[rowi]) + (400 - xr(ys[rowi])) * fr2[c], ys[rowi]];
    for (let c = 0; c < 2; c++) rightCells.push(poly([P(c, r), P(c + 1, r), P(c + 1, r + 1), P(c, r + 1)]));
  }
  const road = poly([[302, 236], [338, 236], [372, 400], [206, 400]]);
  void road;
  // the barn
  const barnBody = poly([[288, 236], [288, 192], [372, 192], [372, 236]]);
  const roof = poly([[282, 194], [296, 166], [364, 166], [378, 194]]);
  const door = rr(316, 206, 344, 236, 1);
  const silo = 'M252 236V160Q252 142 265 142Q278 142 278 160V236Z';
  const tower = poly([[46, 236], [54, 130], [58, 130], [66, 236]]);
  const hillA = 'M-10 236V196Q50 160 108 172Q136 180 148 236Z';
  const hillB = 'M240 236Q262 196 320 160Q372 142 410 156V236Z';
  const canopyL = E(226, 204, 21, 21);
  const B1 = balloon(mk(205, 92, 0.98), 0);
  const B2 = balloon(mk(120, 92, 0.58), 1);
  const B3 = balloon(mk(322, 78, 0.5), 2);
  const T1 = tractor(mk(292, 384, 0.92));
  const C1 = cow(mk(190, 236, 0.85));
  const fan = (x: number, y: number, r: number): Piece[] => {
    const out: Piece[] = [L(E(x, y, r, r))];
    for (let i = 0; i < 12; i++) {
      const a = (360 / 12) * i;
      const p = (rr_: number, aa: number): Pt => [x + rr_ * Math.cos(rad(aa)), y + rr_ * Math.sin(rad(aa))];
      out.push(L(poly([p(5, a - 9), p(r - 0.5, a - 5), p(r - 0.5, a + 5), p(5, a + 9)])));
    }
    return out;
  };
  const patterns: Piece[][] = [];
  const pat = (cell: string, kind: number): Piece[] => {
    switch (kind) {
      case 0: return [hat(cell, 90, 7)];
      case 1: return [hat(cell, 0, 7)];
      case 2: return [hat(cell, 45, 8)];
      case 3: return [spots(cell, 12, 1.5)];
      case 4: return [wv(cell, 10, 6, 0.6)];
      case 5: return ch(cell, 9, 0.5);
      case 6: return [hat(cell, -30, 7)];
      default: return [];
    }
  };
  const lk = [0, 4, -1, 2, -1, 3, 1, 5, 6];
  const rk = [2, 0, 3, 1, 4, -1];
  void patterns;
  const steps: Piece[][] = [
    B1[0], B1[1], B1[2], B1[3],
    B2[0], B2[1], B2[2], B2[3],
    B3[0], B3[1], B3[2], B3[3],
    // barn
    [L(barnBody), L(roof)],
    [L(door), within(pl([[316, 206], [344, 236]]) + pl([[344, 206], [316, 236]]), door, 0.9), L(rr(322, 174, 338, 188, 2)), within('M330 174V188M322 181H338', rr(322, 174, 338, 188, 2), 0.7)],
    [sh(roof, 10, 7), { ...hat(barnBody, 90, 8, 0.5), clip: inside(barnBody, door) }],
    // silo
    [L(silo)],
    [within('M252 172H278M252 192H278M252 212H278', silo, 0.9), L('M254 146Q265 138 276 146') && within('M252 156Q265 150 278 156', silo, 0.9)],
    // windmill
    [L(tower), ...fan(56, 120, 26)],
    [within(pl([[48, 214], [64, 194]]) + pl([[64, 214], [48, 194]]) + pl([[50, 186], [62, 168]]) + pl([[62, 186], [50, 168]]) + pl([[52, 160], [60, 146]]) + pl([[60, 160], [52, 146]]), tower, 0.8), L(pl([[44, 236], [68, 236]]), 1), within(pl([[46, 216], [65, 216]]) + pl([[49, 188], [62, 188]]) + pl([[52, 162], [60, 162]]), tower, 0.8)],
    [L(pl([[56, 120], [84, 120]]), 1.2), L(poly([[84, 120], [110, 112], [110, 128]]))],
    // hills and yard
    [behind(hillA, tower, canopyL), behind(hillB, silo, canopyL)],
    [L(pl([[0, FY], [400, FY]]))],
    [L(canopyL), behind(rr(222, 220, 230, 236, 1), canopyL)],
    [lv(canopyL, 10, 0.6)],
    // cow and fence
    ...C1,
    [...[92, 106, 120, 134].map((x) => L(rr(x, 218, x + 5, 236, 1))), ],
    [...[92, 106, 120, 134].map((x) => L(pl([[x + 5, 222], [x + 14, 222]]), 0.9)), ...[92, 106, 120, 134].map((x) => L(pl([[x + 5, 230], [x + 14, 230]]), 0.9))].slice(0, 14),
    // fields
    [...leftCells.slice(0, 5).map((c) => L(c))],
    [...leftCells.slice(5).map((c) => L(c)), ...rightCells.map((c) => L(c))],
    [...leftCells.flatMap((c, i) => (lk[i] >= 0 ? pat(c, lk[i]) : []))],
    [...rightCells.flatMap((c, i) => (rk[i] >= 0 ? pat(c, rk[i]) : []))],
    [L(E(60, 340, 12, 12)), L(E(60, 340, 6, 6), 0.8), L(E(120, 300, 10, 10)), L(E(120, 300, 5, 5), 0.8), L(E(150, 386, 12, 12)), L(E(150, 386, 6, 6), 0.8)],
    // tractor on the road
    ...T1,
    [...[[262, 256], [276, 300], [250, 334]].map(([x, y]) => dot(x + 40, y, 1.5)), L(pl([[320, 244], [323, 258]]), 1), L(pl([[324, 280], [328, 300]]), 1), L(pl([[330, 316], [336, 340]]), 1)],
    // sky
    [L(E(36, 36, 16, 16)), ...rays(36, 36, 16, 12, 10)],
    [L(cloud(130, 34, 0.5)), L(cloud(372, 36, 0.45, true)), L(cloud(250, 168, 0.4))],
    [gull(160, 150, 0.8), gull(184, 160, 0.6), gull(270, 40, 0.9), gull(292, 28, 0.7), gull(350, 160, 0.7)],
    [tuft(80, 232, 0.8), tuft(146, 232, 0.8), tuft(242, 232, 0.8)],
  ].filter((s) => s.length > 0) as Piece[][];
  return lesson('world-balloons-farm', 'Warmlugballonne oor die plaas', 'Hot-air balloons over the farm', steps);
}

void [place, eye, fr, gr, stp, leaf, sunRays, pine];

export const SCENES_WORLD: Lesson[] = [
  lazyLesson(['world-rocket', 'Vuurpyl tussen die planete', 'Rocket among the planets'], 400, rocketScene),
  lazyLesson(['world-train-viaduct', 'Stoomtrein op die brug', 'Steam train on the viaduct'], 400, trainScene),
  lazyLesson(['world-cape-town', 'Kaapstad en Tafelberg', 'Cape Town and Table Mountain'], 400, capeScene),
  lazyLesson(['world-lighthouse', 'Vuurtoring in die aand', 'Lighthouse in the evening'], 400, lighthouseScene),
  lazyLesson(['world-safari', 'Safari met die Groot Vyf', 'Safari with the Big Five'], 400, safariScene),
  lazyLesson(['world-balloons-farm', 'Warmlugballonne oor die plaas', 'Hot-air balloons over the farm'], 400, balloonScene)
];
