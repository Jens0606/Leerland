// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Dense pictures: ornate compositions with many small areas (waves, scales, leaves, feathers, flowers, bricks),
// in the style of a colouring book for grown-ups. Each is on a square of 400, built with the helpers of
// scenes-reef.ts (a shape in front hides the lines behind it, so every area stays closed).
import { bricks, dots, ellipsePath, feathers, fur, hatch, leaves, scales, shingles, waves } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { Scene, along, anemone, boxOf, branchCoral, brainCoral, bubble, bubbleSil, circ, cloudD, DOT, dotsAt, drop, eye, fanCoral, fishThing, flatten, gull, hexgrid, inShape, jelly, kelp, mapThing, mp, P, reg, ribbon, ringsIn, ripple, rock, scallop, shapeOf, smooth, spiralShell, sparkle, starD, starfish, sunRays, tf, tubes, turtleThing, walk, wavy, yRange, Zp } from './scenes-reef';
import type { Pt, SP, Thing, Tf } from './scenes-reef';
import { lazyLesson } from './lazy';

const f = (n: number): string => String(Math.round(n * 10) / 10);
const rad = (d: number): number => (d * Math.PI) / 180;

/** A thing from one outline and some lines inside it. */
const thing = (sil: string | string[], ...ps: Piece[]): Thing => ({ sil: Array.isArray(sil) ? sil : [sil], g: { all: ps } });

/** A curling wave, a volute: a ribbon that comes up from the base and rolls into a spiral. Local base at (0,0). */
function scrollWave(x: number, y: number, s: number, fx = false, rot = 0): Thing {
  const spine: Pt[] = [[-52, 8], [-48, -14], [-36, -34]];
  const cx = -4;
  const cy = -44;
  for (let k = 0; k <= 11; k++) {
    const th = rad(200 + k * 36);
    const r = 40 - k * 2.9;
    spine.push([cx + r * Math.cos(th), cy + r * Math.sin(th)]);
  }
  const d = ribbon(spine, 4, 3, false, 4, 24);
  const t: Tf = { x, y, s, fx, rot };
  const D = tf(d, t);
  const vein = smooth(along(spine, 8).filter((_, i) => i % 4 === 0).slice(1, -6), false);
  const foam = [[-34, 2], [-22, -2], [-10, 0], [4, -3]].map(([a, b]) => tf(circ(a, b, 3.4), t)).join('');
  // a second, smaller curl in front of the wave
  const sp2: Pt[] = [[-6, 8], [4, -4]];
  for (let k = 0; k <= 8; k++) {
    const th = rad(150 + k * 38);
    sp2.push([22 + (16 - k * 1.6) * Math.cos(th), -10 + (16 - k * 1.6) * Math.sin(th)]);
  }
  const d2 = ribbon(sp2, 3, 2.5, false, 3.5, 10);
  return thing([D, tf(d2, t)], P(D), P(tf(vein, t), 0.8), P(tf(d2, t)), { d: foam, w: 0.8 });
}

/** A row of scroll waves along a baseline. */
function waveBand(sc: Scene, z: number, y: number, n: number, s: number, x0 = -10, x1 = 410, flip = false): Thing[] {
  const out: Thing[] = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * (i + 0.5)) / n;
    out.push(reg(sc, z + i * 0.01, scrollWave(x, y + (i % 2) * 6, s * (0.9 + 0.2 * ((i * 7) % 3) / 2), flip ? i % 2 === 0 : i % 2 === 1)));
  }
  return out;
}

/** The width (half) of a ribbon at fraction t. */
const hw = (w0: number, w1: number, bulge: number, t: number): number => (w0 + (w1 - w0) * t + bulge * Math.sin(Math.PI * t)) / 2;

/** Lines that follow a ribbon (grooves, stripes): at fractions k of the half width, from t0 to t1; side +1 / -1. */
function along2(spine: Pt[], w0: number, w1: number, bulge: number, ks: number[], t0: number, t1: number, side: number): string {
  const wk = walk(spine, 4);
  const parts: string[] = [];
  for (const k of ks) {
    const pts = wk.filter((p) => p.t >= t0 && p.t <= t1).map((p): Pt => {
      const h = hw(w0, w1, bulge, p.t) * k * side;
      return [p.x - Math.sin(p.a) * h, p.y + Math.cos(p.a) * h];
    });
    if (pts.length > 3) parts.push(smooth(pts.filter((_, i) => i % 3 === 0 || i === pts.length - 1), false));
  }
  return parts.join('');
}

// ---------------------------------------------------------------- 1. a whale among waves, seaweed and shells

function whaleWaves(): Lesson {
  const sc = new Scene();
  const body = smooth([[46, 206, 1], [62, 184], [98, 166], [150, 158], [206, 158], [256, 150], [300, 132], [330, 106], [344, 88, 1], [358, 98, 1], [342, 134], [310, 172], [268, 208], [214, 234], [150, 248], [96, 244], [60, 232], [44, 216]], true, 0.95);
  const whale = reg(sc, 6, thing([body], P(body)));
  const fl: Tf = { x: 351, y: 94, rot: 38, s: 1.05 };
  const flukeD = tf(smooth([[-6, 6], [-30, -6], [-52, -24], [-62, -46, 1], [-38, -40], [-14, -32], [0, -40, 1], [14, -32], [38, -40], [62, -46, 1], [52, -24], [30, -6], [6, 6]], true, 0.9), fl);
  const flukeLines = tf('M0 -2 L0 -34 M-20 -8 Q-36 -22 -48 -38 M20 -8 Q36 -22 48 -38 M-12 -6 Q-22 -20 -28 -33 M12 -6 Q22 -20 28 -33', fl);
  sc.sil(7, flukeD);
  const zone = 'M44 214 Q150 228 250 198 Q322 170 346 104 L358 98 L342 134 L310 172 L268 208 L214 234 L150 248 L96 244 L60 232 Z';
  const grooves = hatch(zone, { x: 40, y: 90, w: 330, h: 170 }, -16, 7, 0.8);
  const grooves2 = { ...hatch(body, { x: 40, y: 130, w: 320, h: 130 }, -22, 7, 0.8), clip: 'M46 206 L150 222 L240 200 L300 150 L342 134 L330 106 L300 132 L256 150 L206 158 L150 158 L98 166 L62 184 Z' };
  void grooves2;
  const mouth = smooth([[48, 208], [80, 222], [122, 226], [166, 218], [196, 204]], false);
  const barn = [[84, 188], [100, 180], [118, 176], [96, 198], [124, 190], [142, 178]].map(([x, y]) => circ(x, y, 3.8)).join('');
  const fin = 'M230 158 Q244 128 272 124 Q258 140 262 156 Z';
  sc.sil(7, fin);
  const flipper = smooth([[172, 228, 1], [150, 252], [128, 274], [116, 292], [106, 284, 1], [108, 268], [118, 250], [146, 228]], true, 0.95);
  sc.sil(8, flipper);
  const flLines = 'M150 236 Q138 250 130 262 M158 238 Q144 256 128 276 M144 244 Q132 258 120 272';

  const waveTop = waveBand(sc, 1, 52, 5, 0.9, 10, 400);
  const waveMid = [reg(sc, 2, scrollWave(60, 150, 0.7, false)), reg(sc, 2.01, scrollWave(352, 206, 0.7, true)), reg(sc, 2.02, scrollWave(48, 276, 0.6, true)), reg(sc, 2.03, scrollWave(352, 286, 0.6, false))];
  const weeds = [kelp(22, 360, 130, 18, 8), kelp(380, 360, 130, 18, -8)].flatMap((w, i) => w.map((t, j) => reg(sc, 3 + i * 0.05 + j * 0.01, t)));
  const school = [[228, 94, 0.3, 4, false], [266, 82, 0.28, -6, false], [206, 114, 0.26, 10, false], [256, 118, 0.28, 2, false]].map(([x, y, s, r, fx], i) => reg(sc, 7 + i * 0.01, mapThing(fishThing({ h: 22, spread: 0.9, stripes: [12], smile: false, eyeR: 3.4 }), { x, y, s, rot: r, fx })));
  const bands = [waveBand(sc, 9, 336, 4, 0.95, 0, 420, true), waveBand(sc, 10, 378, 5, 0.8, -10, 420, false)];
  const shells = [scallop(70, 392, 36, -8), scallop(200, 396, 40, 4), scallop(330, 392, 36, 8), spiralShell(140, 392, 22), spiralShell(272, 394, 22, 0, true)];
  const stars = [starfish(34, 392, 13), starfish(374, 394, 12, -60)];
  for (const t of [...shells, ...stars]) sc.sil(12, t.sil);
  const bub: Array<[number, number, number]> = [[26, 214, 5], [38, 190, 4], [22, 176, 6], [378, 226, 5], [366, 204, 4], [384, 188, 6], [200, 280, 5], [216, 262, 4], [140, 128, 4], [112, 116, 3]];
  for (const [x, y, r] of bub) sc.sil(13, bubbleSil(x, y, r));

  sc.step(Zp(6, P(body)), Zp(7, P(flukeD)));
  sc.step(Zp(7, P(flukeLines, 0.8)), Zp(6, P(mouth, 1)));
  sc.step(Zp(6, grooves), Zp(6, eye(176, 208, 7, 0.15)), Zp(6, { d: barn, w: 0.8 }), Zp(7, P(fin)));
  sc.step(Zp(8, P(flipper)), Zp(8, P(flLines, 0.8)));
  sc.step(waveTop.map((t) => Zp(t.z, t.g.all)));
  sc.step(waveMid.map((t) => Zp(t.z, t.g.all)));
  sc.step(weeds.map((t) => Zp(t.z, t.g.all)));
  sc.step(school.map((t) => Zp(t.z, t.g.body, t.g.fins, t.g.face, t.g.pattern)));
  sc.step(bands[0].map((t) => Zp(t.z, t.g.all)));
  sc.step(bands[1].map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(12, shells.map((t) => t.ps)), Zp(12, stars.map((t) => t.ps)));
  sc.step(bub.map(([x, y, r]) => Zp(13, bubble(x, y, r))));
  return sc.lesson('dense-whale-waves', 'Walvis tussen die golwe', 'A whale among the waves');
}

// ---------------------------------------------------------------- shared small things

/** A flower seen from the front: n petals round a centre; every part is a closed shape. */
function flowerThing(x: number, y: number, r: number, n = 8, rot = 0, core = 0.3): Thing {
  const w = Math.min(r * 0.46, r * 0.95 * Math.sin(Math.PI / n));
  const petal = `M0 0 C${f(w * 1.1)} ${f(-r * 0.2)} ${f(w * 1.1)} ${f(-r * 0.85)} 0 ${f(-r)} C${f(-w * 1.1)} ${f(-r * 0.85)} ${f(-w * 1.1)} ${f(-r * 0.2)} 0 0Z`;
  const ds: string[] = [];
  const mids: string[] = [];
  for (let k = 0; k < n; k++) {
    const t: Tf = { x, y, rot: rot + (360 / n) * k };
    ds.push(tf(petal, t));
    mids.push(tf(`M0 ${f(-r * core * 1.3)} L0 ${f(-r * 0.72)}`, t));
  }
  const c = circ(x, y, r * core);
  const seeds = ringsIn(c, x - r * core, y - r * core, r * core * 2, r * core * 2, r * core * 0.62, r * core * 0.16, 0.7);
  return { sil: [...ds, c], g: { all: [...ds.map((d) => P(d)), { d: mids.join(''), w: 0.7 }, P(c), seeds] } };
}

/** A leaf with a midrib and side veins. Base at (x, y), pointing up before the turn. */
function leafThing(x: number, y: number, len: number, wid: number, rot = 0, veins = 3): Thing {
  const d = `M0 0 C${f(wid * 0.9)} ${f(-len * 0.22)} ${f(wid * 0.75)} ${f(-len * 0.74)} 0 ${f(-len)} C${f(-wid * 0.75)} ${f(-len * 0.74)} ${f(-wid * 0.9)} ${f(-len * 0.22)} 0 0Z`;
  let v = `M0 -2 L0 ${f(-len * 0.94)}`;
  for (let k = 1; k <= veins; k++) {
    const yy = -len * (0.14 + 0.2 * k);
    const w2 = wid * (0.86 - 0.2 * k * 0.8);
    v += `M0 ${f(yy)} L${f(w2)} ${f(yy - len * 0.14)} M0 ${f(yy)} L${f(-w2)} ${f(yy - len * 0.14)}`;
  }
  const t: Tf = { x, y, rot };
  return { sil: [tf(d, t)], g: { all: [P(tf(d, t)), P(tf(v, t), 0.8)] } };
}

/** A copy of a shape made smaller about a point (for the rings inside a wing). */
const inset = (d: string, cx: number, cy: number, k: number): string => tf(d, { s: k, x: cx * (1 - k), y: cy * (1 - k) });
const mirrorX = (d: string, axis = 200): string => tf(d, { fx: true, x: axis * 2 });

/** Grass blades along the ground: thin closed leaves. */
function grass(x0: number, x1: number, y: number, h: number, gap = 12): Thing[] {
  const out: Thing[] = [];
  for (let x = x0, i = 0; x < x1; x += gap, i++) out.push(leafThing(x, y, h * (0.7 + 0.3 * ((i * 5) % 4) / 3), 5, ((i * 37) % 40) - 20, 1));
  return out;
}

/** A tall flower on a stem with leaves. */
function stemFlower(x: number, y: number, hgt: number, r: number, n: number, lean = 0, rot = 0): Thing[] {
  const top: Pt = [x + lean, y - hgt];
  const stem = ribbon([[x, y], [x + lean * 0.3, y - hgt * 0.5], top], 7, 4, true, 6);
  const out: Thing[] = [thing([stem], P(stem))];
  out.push(leafThing(x + lean * 0.25, y - hgt * 0.35, hgt * 0.32, r * 0.5, -60 + lean));
  out.push(leafThing(x + lean * 0.4, y - hgt * 0.5, hgt * 0.28, r * 0.45, 62 + lean));
  out.push(flowerThing(top[0], top[1], r, n, rot));
  return out;
}

// ---------------------------------------------------------------- 2. a peacock with its tail spread

/** One tail feather: a long leaf with an eye near the tip and fine barbs. Base at the origin, pointing up. */
function eyeFeather(L: number, w: number): { d: string; ps: Piece[] } {
  const d = `M0 0 C${f(w * 0.7)} ${f(-L * 0.2)} ${f(w * 1.05)} ${f(-L * 0.78)} 0 ${f(-L)} C${f(-w * 1.05)} ${f(-L * 0.78)} ${f(-w * 0.7)} ${f(-L * 0.2)} 0 0Z`;
  const ey = -L * 0.78;
  const eyes = [[w * 0.62, w * 0.82], [w * 0.42, w * 0.58], [w * 0.2, w * 0.3]].map(([rx, ry]) => ellipsePath(0, ey, rx, ry));
  const barbs: string[] = [];
  for (let k = 1; k <= 5; k++) {
    const yy = -L * (0.1 + 0.075 * k);
    barbs.push(`M0 ${f(yy)} L${f(w * 0.8)} ${f(yy - L * 0.07)} M0 ${f(yy)} L${f(-w * 0.8)} ${f(yy - L * 0.07)}`);
  }
  return { d, ps: [P(d), { d: barbs.join(''), clip: d, w: 0.6 }, P(eyes[0]), P(eyes[1]), P(eyes[2], 0.9), P(`M0 -2 L0 ${f(ey + w * 0.82)}`, 0.8)] };
}

function peacock(): Lesson {
  const sc = new Scene();
  const C: Pt = [200, 262];
  const feathers: Thing[] = [];
  const rows: Array<[number, number, number, number, number]> = [[176, 30, 15, 17, 1], [134, 25, 14, 14, 2], [92, 20, 13, 17, 3]];
  for (const [L, w, n, span, z] of rows) {
    for (let k = 0; k < n; k++) {
      const a = (-1 + (2 * k) / (n - 1)) * (z === 1 ? 104 : z === 2 ? 98 : 90);
      const ft = eyeFeather(L, w);
      const T: Tf = { x: C[0], y: C[1], rot: a };
      const t = thing([tf(ft.d, T)], ...ft.ps.map((p) => ({ ...p, d: tf(p.d, T), ...(p.clip ? { clip: tf(p.clip, T) } : {}) })));
      feathers.push(reg(sc, z + k * 0.001, t));
    }
    void span;
  }
  // the bird: body, neck, head, crest, wings, legs
  const body = smooth([[200, 214], [232, 230], [246, 280], [236, 330], [214, 352], [186, 352], [164, 330], [154, 280], [168, 230]], true, 0.95);
  const neck = ribbon([[200, 232], [200, 196], [200, 170]], 40, 26, false, 5);
  const head = smooth([[200, 134], [218, 146], [220, 168], [208, 184], [192, 184], [180, 168], [182, 146]], true, 0.95);
  const wingL = smooth([[170, 244, 1], [152, 276], [150, 318], [166, 346, 1], [178, 312], [182, 272]], true, 0.95);
  const wingR = mirrorX(wingL);
  const beak = 'M192 164 L208 164 L200 182Z';
  const crest: string[] = [];
  const crestTips: string[] = [];
  for (const dx of [-26, -13, 0, 13, 26]) {
    const top = 84 + Math.abs(dx) * 0.7;
    crest.push(`M200 134 Q${200 + dx * 0.4} ${(134 + top) / 2} ${200 + dx} ${top + 6}`);
    crestTips.push(circ(200 + dx, top, 5.5));
  }
  const bodyShade = feathers.length;
  void bodyShade;
  const parts = {
    body: reg(sc, 5, thing([body], P(body), scales(body, { x: 150, y: 214, w: 100, h: 140 }, 6, 0.6))),
    neck: reg(sc, 5.5, thing([neck], P(neck), scales(neck, { x: 170, y: 160, w: 60, h: 80 }, 4.5, 0.6))),
    head: reg(sc, 6, thing([head], P(head))),
    wl: reg(sc, 6, thing([wingL], P(wingL), feathersPat(wingL, 150, 244, 40, 100))),
    wr: reg(sc, 6, thing([wingR], P(wingR), feathersPat(wingR, 210, 244, 40, 100))),
  };
  const crestD = crest.join('');
  const tips = crestTips.map((d) => P(d));
  sc.sil(6, ...crestTips);
  const flowers = [flowerThing(44, 360, 34, 9, 10), flowerThing(356, 362, 34, 9, -8), flowerThing(100, 388, 22, 7, 20), flowerThing(302, 390, 22, 7, 0), flowerThing(30, 40, 24, 8), flowerThing(372, 38, 24, 8, 12)].map((t, i) => reg(sc, 7 + i * 0.01, t));
  const leaves = [leafThing(70, 392, 60, 18, 30), leafThing(20, 380, 58, 18, -10), leafThing(332, 392, 60, 18, -30), leafThing(384, 384, 56, 18, 10), leafThing(150, 396, 40, 12, 20), leafThing(252, 396, 40, 12, -20)].map((t, i) => reg(sc, 6.5 + i * 0.01, t));
  const legs = P('M188 350 L184 384 M184 384 L170 392 M184 384 L184 394 M184 384 L198 392 M212 350 L216 384 M216 384 L202 392 M216 384 L216 394 M216 384 L230 392', 1);
  const sparkles = [[58, 120, 8], [342, 116, 8], [30, 220, 6], [372, 224, 6], [120, 40, 6], [282, 40, 6]].map(([x, y, r]) => sparkle(x, y, r));
  sparkles.forEach((d) => sc.sil(1.5, d));

  sc.step(feathers.slice(0, 15).map((t) => Zp(t.z, t.g.all)));
  sc.step(feathers.slice(15, 29).map((t) => Zp(t.z, t.g.all)));
  sc.step(feathers.slice(29).map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(5, parts.body.g.all), Zp(5.5, parts.neck.g.all));
  sc.step(Zp(6, parts.head.g.all), Zp(6, P(beak)), Zp(6, eye(190, 158, 5), eye(210, 158, 5)));
  sc.step(Zp(6, parts.wl.g.all, parts.wr.g.all));
  sc.step(Zp(6, P(crestD, 1)), Zp(6, tips));
  sc.step(Zp(5, legs));
  sc.step(leaves.map((t) => Zp(t.z, t.g.all)));
  sc.step(flowers.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(1.5, sparkles.map((d) => P(d))));
  return sc.lesson('dense-peacock', 'Pou met sy stert oop', 'A peacock with its tail spread');
}

/** Rows of small feathers inside a wing. */
const feathersPat = (clip: string, x: number, y: number, w: number, h: number): Piece => feathers(clip, { x: x - 6, y, w: w + 12, h }, 12, 0.6);

// ---------------------------------------------------------------- 3. a butterfly garden

function butterflyGarden(): Lesson {
  const sc = new Scene();
  const upper = smooth([[194, 168, 1], [176, 120], [136, 70], [86, 44], [46, 62], [36, 108], [62, 152], [118, 176]], true, 0.95);
  const lower = smooth([[194, 176, 1], [150, 190], [100, 212], [78, 246], [90, 282], [128, 284], [168, 250], [192, 214]], true, 0.95);
  const wings: Thing[] = [];
  const mk = (d: string, cx: number, cy: number, z: number): Thing[] => {
    const out: Thing[] = [];
    for (const side of [0, 1]) {
      const D = side ? mirrorX(d) : d;
      const X = side ? 400 - cx : cx;
      const rings = [0.8, 0.6, 0.4].map((k) => inset(D, X, cy, k));
      const spokes = [];
      for (let a = 0; a < 360; a += 30) spokes.push(`M${f(X)} ${f(cy)} L${f(X + 120 * Math.cos(rad(a)))} ${f(cy + 120 * Math.sin(rad(a)))}`);
      const pats: Piece[] = [P(D), ...rings.map((r) => P(r)), { d: spokes.join(''), clip: D, w: 0.6 }];
      const spots = ringsIn(inset(D, X, cy, 0.97), 0, 0, 400, 300, 17, 3.2, 0.8);
      out.push(reg(sc, z + side * 0.001, thing([D], ...pats, { ...spots, clip: inset(D, X, cy, 0.97) })));
    }
    return out;
  };
  wings.push(...mk(lower, 124, 240, 5), ...mk(upper, 110, 112, 5.5));
  const spine: Pt[] = [[200, 110], [200, 170], [200, 250]];
  const abd = ribbon(spine, 20, 9, false, 5, 6);
  const rings = [];
  for (let y = 140; y < 250; y += 10) rings.push(`M${f(200 - hwAt(y))} ${y} L${f(200 + hwAt(y))} ${y}`);
  function hwAt(y: number): number { return 8.5 - (y - 110) * 0.045 + 6 * Math.sin((Math.PI * (y - 110)) / 140) / 1; }
  const bodyT = reg(sc, 6, thing([abd], P(abd), { d: rings.join(''), clip: abd, w: 0.8 }));
  const headD = circ(200, 100, 14);
  const headT = reg(sc, 6.5, thing([headD], P(headD), eye(194, 98, 3.4), eye(206, 98, 3.4)));
  const ant = ['M194 90 Q186 62 160 56', 'M206 90 Q214 62 240 56'];
  const antTips = [circ(158, 56, 4.5), circ(242, 56, 4.5)];
  sc.sil(6.5, ...antTips);
  const small = (x: number, y: number, sc2: number, rot: number): Thing => {
    const base = (d: string): string => tf(d, { x: -200, y: -150 });
    const ds = [upper, lower].flatMap((d) => [d, mirrorX(d)]).map((d) => tf(base(d), { s: 0.2 * sc2, rot, x, y }));
    const bd = tf(base('M200 100 L200 250'), { s: 0.2 * sc2, rot, x, y });
    const dd = ds.map((d, i) => (i < 2 ? d : d));
    return thing(dd, ...dd.map((d) => P(d)), P(bd, 1.1), ...dd.slice(0, 2).map((d) => ({ d: tf(inset(d, 0, 0, 1), {}), w: 0.5 })).slice(0, 0));
  };
  const flowers: Thing[] = [];
  const stems = [
    ...stemFlower(34, 398, 150, 26, 10, 8, 0),
    ...stemFlower(96, 398, 110, 22, 8, -6, 14),
    ...stemFlower(160, 398, 160, 24, 12, 4, 0),
    ...stemFlower(238, 398, 130, 24, 8, -4, 20),
    ...stemFlower(306, 398, 170, 28, 10, -8, 5),
    ...stemFlower(368, 398, 120, 24, 9, 6, 0),
  ];
  stems.forEach((t, i) => flowers.push(reg(sc, 2 + i * 0.01, t)));
  const gr = grass(0, 400, 398, 40, 11).map((t, i) => reg(sc, 3 + i * 0.001, t));
  const clouds = [cloudD(70, 56, 1.0, [[-44, 9], [-24, 13], [0, 16], [26, 12], [46, 9]]), cloudD(334, 42, 0.9, [[-44, 9], [-24, 13], [0, 16], [26, 12], [46, 9]])];
  clouds.forEach((d) => sc.sil(1, d));
  const ladyD = ellipsePath(300, 318, 9, 7);
  const bees = (x: number, y: number): Thing => thing([ellipsePath(x, y, 10, 7)], P(ellipsePath(x, y, 10, 7)), P(`M${x - 3} ${y - 7} V${y + 7} M${x + 3} ${y - 7} V${y + 7}`, 0.9));
  const sm = [small(344, 150, 1.0, 12), small(52, 190, 0.9, -16), small(352, 268, 0.8, 8), small(46, 292, 0.7, 10)].map((t, i) => reg(sc, 4 + i * 0.01, t));
  void ladyD;
  void bees;

  sc.step(wings.filter((w) => w.z < 5.5).map((t) => Zp(t.z, t.g.all)));
  sc.step(wings.filter((w) => w.z >= 5.5).map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(6, bodyT.g.all), Zp(6.5, headT.g.all), Zp(6.5, P(ant.join(''), 1), antTips.map((d) => P(d))));
  sc.step(flowers.slice(0, 20).map((t) => Zp(t.z, t.g.all)));
  sc.step(flowers.slice(20).map((t) => Zp(t.z, t.g.all)));
  sc.step(gr.map((t) => Zp(t.z, t.g.all)));
  sc.step(sm.map((t) => Zp(t.z, t.g.all)), clouds.map((d) => Zp(1, P(d))));
  return sc.lesson('dense-butterfly-garden', 'Skoenlapper in die tuin', 'A butterfly in the garden');
}

// ---------------------------------------------------------------- 4. a castle among the clouds

function crenel(x0: number, x1: number, yTop: number, mh: number, mw: number, yb: number): string {
  let d = `M${x0} ${yb} V${yTop + mh}`;
  const n = Math.max(2, Math.round((x1 - x0 + mw) / (mw * 2)));
  const gap = (x1 - x0 - n * mw) / (n - 1);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (mw + gap);
    d += `V${yTop} H${f(x + mw)} V${yTop + mh}`;
    if (i < n - 1) d += ` H${f(x + mw + gap)}`;
  }
  return d + ` V${yb}Z`;
}
const arch = (x: number, y: number, w: number, h: number): string => `M${f(x - w / 2)} ${f(y + h)} V${f(y + w / 2)} Q${f(x)} ${f(y - w / 2 + 1)} ${f(x + w / 2)} ${f(y + w / 2)} V${f(y + h)}Z`;

function castleClouds(): Lesson {
  const sc = new Scene();
  const yb = 316;
  const things: Thing[] = [];
  const add = (z: number, t: Thing): Thing => (things.push(t), reg(sc, z, t));
  const brickPat = (d: string, x: number, y: number, w: number, h: number): Piece => bricks(d, { x: x + 14, y, w: w - 28, h }, 14, 8, 0.55);
  const tower = (cx: number, w: number, top: number, roofH: number, z: number, wins: number): void => {
    const body = crenel(cx - w / 2, cx + w / 2, top, 9, 8, yb);
    const roof = `M${cx - w / 2 - 6} ${top} L${cx} ${top - roofH} L${cx + w / 2 + 6} ${top}Z`;
    const ps: Piece[] = [P(body), brickPat(body, cx - w / 2, top, w, yb - top)];
    for (let i = 0; i < wins; i++) ps.push(P(arch(cx, top + 26 + i * 50, 11, 22), 0.9));
    add(z, thing([body], ...ps));
    add(z + 0.1, thing([roof], P(roof), shingles2(roof, cx, top - roofH, w + 12, roofH), P(`M${cx} ${top - roofH} V${top - roofH - 22} L${cx + 16} ${top - roofH - 17} L${cx} ${top - roofH - 12}`, 1)));
  };
  tower(86, 52, 150, 48, 4, 3);
  tower(314, 52, 150, 48, 4, 3);
  tower(151, 36, 176, 38, 4.2, 2);
  tower(249, 36, 176, 38, 4.2, 2);
  const keep = crenel(176, 224, 118, 10, 9, yb);
  add(5, thing([keep], P(keep), brickPat(keep, 176, 118, 48, 200), P(arch(200, 142, 14, 28), 0.9), P(arch(200, 194, 14, 28), 0.9), P(circ(200, 244, 12), 0.9)));
  const roofK = 'M170 118 L200 58 L230 118Z';
  add(5.1, thing([roofK], P(roofK), shingles2(roofK, 170, 58, 60, 60), P('M200 58 V30 L222 38 L200 46', 1)));
  const wall = crenel(46, 354, 268, 9, 10, yb);
  add(6, thing([wall], P(wall), brickPat(wall, 46, 268, 308, 50), P(`M${200 - 20} ${yb} V${yb - 24} Q200 ${yb - 52} ${200 + 20} ${yb - 24} V${yb}`, 1.2), P(`M${180} ${yb - 20} H${220} M${180} ${yb - 40} H${220} M190 ${yb - 46} V${yb} M200 ${yb - 52} V${yb} M210 ${yb - 46} V${yb}`, 0.6)));
  // clouds in front (the castle stands on them) and round it
  const cb: Array<[number, number]> = [[-44, 10], [-26, 15], [-6, 19], [16, 15], [36, 10]];
  const base = [cloudD(40, 346, 1.1, cb), cloudD(140, 348, 1.2, cb), cloudD(250, 346, 1.2, cb), cloudD(356, 348, 1.1, cb), cloudD(90, 396, 1.15, cb), cloudD(200, 398, 1.25, cb), cloudD(310, 396, 1.15, cb)];
  base.forEach((d, i) => sc.sil(7 + i * 0.1, d));
  const sky = [cloudD(60, 70, 0.9, [[-44, 9], [-24, 13], [0, 16], [26, 12], [46, 9]]), cloudD(344, 96, 0.8, [[-44, 9], [-24, 13], [0, 16], [26, 12], [46, 9]]), cloudD(300, 40, 0.7, [[-44, 9], [-24, 13], [0, 16], [26, 12], [46, 9]])];
  sky.forEach((d) => sc.sil(1, d));
  const sunD = circ(52, 56, 0);
  void sunD;
  const stars = [[120, 40, 7], [260, 30, 6], [20, 150, 5], [380, 180, 6], [140, 110, 4], [288, 98, 5]].map(([x, y, r]) => starD(x, y, r, r * 0.45));
  stars.forEach((d) => sc.sil(1, d));
  const birds = [gull(112, 90, 0.6, 4), gull(280, 70, 0.55, -4), gull(220, 24, 0.5, 2)].map((g) => reg(sc, 2, g));
  const bridge = 'M170 316 L230 316 L238 340 L162 340Z';
  const cl = (d: string, k: number): Piece[] => [P(d), waves(d, { x: 0, y: 300, w: 420, h: 110 }, 9, 4, 0.6)].slice(0, k > 0 ? 2 : 1);

  sc.step(things.filter((t) => t.z >= 5 && t.z < 5.5).map((t) => Zp(t.z, t.g.all)));
  sc.step(things.filter((t) => t.z >= 4 && t.z < 5).map((t) => Zp(t.z, t.g.all)));
  sc.step(things.filter((t) => t.z >= 6).map((t) => Zp(t.z, t.g.all)));
  sc.step(sky.map((d) => Zp(1, P(d))), stars.map((d) => Zp(1, P(d))));
  sc.step(birds.map((g) => Zp(2, g.g.all)));
  sc.step(base.map((d, i) => Zp(7 + i * 0.1, cl(d, 1))));
  void bridge;
  return sc.lesson('dense-castle-clouds', 'Kasteel tussen die wolke', 'A castle among the clouds');
}
const shingles2 = (clip: string, x: number, y: number, w: number, h: number): Piece => shingles(clip, { x: x - 6, y, w: w + 12, h }, 12, 9, 0.6);

// ---------------------------------------------------------------- shared: symmetric shapes, rings of locks, chains

/** A closed outline from the points of its right half (top to bottom, x >= axis); the left half is the mirror. */
function symm(right: SP[], axis = 200, k = 0.95): string {
  const left: SP[] = right.slice().reverse().map(([x, y, c]) => (c !== undefined ? [2 * axis - x, y, c] : [2 * axis - x, y]) as SP);
  return smooth([...right, ...left], true, k);
}
/** n teardrop locks round a centre (each a closed shape pointing out), from radius r0 to r1. */
function locks(cx: number, cy: number, r0: number, r1: number, n: number, start: number, wid: number): Array<{ d: string; mid: string }> {
  const out: Array<{ d: string; mid: string }> = [];
  for (let i = 0; i < n; i++) {
    const a = start + (360 / n) * i;
    const t: Tf = { x: cx, y: cy, rot: a + 90 };
    const len = r1 - r0;
    const d = `M0 ${f(-r0)} C${f(wid * 0.9)} ${f(-r0 - len * 0.2)} ${f(wid * 0.9)} ${f(-r0 - len * 0.62)} ${f(wid * 0.25)} ${f(-r1)} Q0 ${f(-r1 - len * 0.1)} ${f(-wid * 0.25)} ${f(-r1)} C${f(-wid * 0.9)} ${f(-r0 - len * 0.62)} ${f(-wid * 0.9)} ${f(-r0 - len * 0.2)} 0 ${f(-r0)}Z`;
    out.push({ d: tf(d, t), mid: tf(`M0 ${f(-r0 - len * 0.08)} Q${f(wid * 0.2)} ${f(-r0 - len * 0.45)} 0 ${f(-r1 + len * 0.1)}`, t) });
  }
  return out;
}
/** Small circles along a curve (beads). */
const beads = (pts: Pt[], gap: number, r: number): string[] => walk(pts, gap).map((p) => circ(p.x, p.y, r));
/** Lines across a ribbon, at fractions of its length. */
function across(spine: Pt[], w0: number, w1: number, bulge: number, from: number, to: number, step: number): string {
  const wk = walk(spine, step);
  return wk.filter((p) => p.t >= from && p.t <= to).map((p) => {
    const h2 = hw(w0, w1, bulge, p.t) * 0.98;
    const nx = -Math.sin(p.a);
    const ny = Math.cos(p.a);
    return `M${f(p.x + nx * h2)} ${f(p.y + ny * h2)} Q${f(p.x + Math.cos(p.a) * 3)} ${f(p.y + Math.sin(p.a) * 3)} ${f(p.x - nx * h2)} ${f(p.y - ny * h2)}`;
  }).join('');
}
const lcg = (seed: number): (() => number) => {
  let x = seed;
  return () => ((x = (x * 1664525 + 1013904223) % 4294967296) / 4294967296);
};

// ---------------------------------------------------------------- 5. a rocket in a starry sky

function rocketSky(): Lesson {
  const sc = new Scene();
  const T: Tf = { x: 212, y: 178, rot: 14, s: 0.8 };
  const X = (d: string): string => tf(d, T);
  const body = smooth([[0, -150, 1], [22, -118], [34, -70], [38, -10], [38, 60], [42, 100, 1], [-42, 100, 1], [-38, 60], [-38, -10], [-34, -70], [-22, -118]], true, 0.95);
  const nose = 'M-22 -118 Q0 -104 22 -118';
  const fL = smooth([[-37, 36, 1], [-62, 62], [-82, 96], [-84, 134, 1], [-44, 104, 1], [-40, 70]], true, 0.9);
  const fR = tf(fL, { fx: true });
  const fC = smooth([[-10, 70, 1], [-8, 116], [0, 140, 1], [8, 116], [10, 70]], true, 0.9);
  const nozzle = 'M-28 100 L28 100 L36 126 L-36 126Z';
  const flames = [`M-30 126 C-40 160 -12 190 0 232 C12 190 40 160 30 126Z`, `M-20 128 C-26 152 -8 172 0 204 C8 172 26 152 20 128Z`, `M-10 130 C-12 146 -3 158 0 176 C3 158 12 146 10 130Z`];
  const win1 = [circ(0, -66, 19), circ(0, -66, 13)];
  const win2 = [circ(0, -14, 12), circ(0, -14, 7.5)];
  const rivets = [-30, -20, -10, 10, 20, 30].map((x) => circ(x, 20 + (x * x) / 400, 1.6)).join('');
  const stripe = `M-38 -8 Q0 6 38 -8 L38 62 Q0 76 -38 62Z`;
  const stripeBars = (() => { const out: string[] = []; for (let x = -34; x <= 34; x += 14) out.push(`M${x} ${f(-4 + (x * x) / 400)} V${f(66 + (x * x) / 400)}`); return out.join(''); })();
  const finLines = 'M-38 40 L-72 96 M-42 54 L-70 108 M-40 66 L-66 118';
  const fins = [reg(sc, 5, thing([X(fL)], P(X(fL)), P(X(finLines), 0.8))), reg(sc, 5.01, thing([X(fR)], P(X(fR)), P(X(tf(finLines, { fx: true })), 0.8)))];
  const cen = reg(sc, 4.9, thing([X(fC)], P(X(fC)), P(X('M0 76 V134'), 0.8)));
  const noseCone = `M0 -150 Q22 -118 22 -118 Q0 -104 -22 -118Z`;
  const bodyT = reg(sc, 6, thing([X(body)], P(X(body)), P(X(nose), 1), hatch(X(noseCone), { x: 100, y: 0, w: 220, h: 200 }, 60, 6, 0.6), P(X(stripe)), { d: X(stripeBars), clip: X(stripe), w: 0.7 }, ...win1.map((d) => P(X(d))), ...win2.map((d) => P(X(d))), P(X('M-17 -66 H17 M0 -83 V-49'), 0.8), { d: X(rivets), w: 0.8 }));
  const noz = reg(sc, 5.5, thing([X(nozzle)], P(X(nozzle)), P(X('M-14 100 V126 M0 100 V126 M14 100 V126'), 0.8)));
  const fl = flames.map((d, i) => reg(sc, 3 + i * 0.1, thing([X(d)], P(X(d)))));
  // the sky: a ringed planet (the ring passes behind the top and in front of the bottom)
  const [px, py, pr] = [76, 82, 44];
  const planet = circ(px, py, pr);
  const RT: Tf = { x: px, y: py, rot: -22 };
  const ringBack = tf('M-80 0 A80 21 0 0 1 80 0 M-58 0 A58 14 0 0 1 58 0', RT);
  const ringBackEnds = tf('M-80 0 L-58 0 M80 0 L58 0', RT);
  const ringFront = tf('M-80 0 A80 21 0 0 0 80 0 M-58 0 A58 14 0 0 0 58 0', RT);
  const ringBand = tf('M-80 0 A80 21 0 0 0 80 0 L58 0 A58 14 0 0 1 -58 0Z', RT);
  sc.sil(2, planet);
  sc.sil(2.5, ringBand);
  const craters = [[96, 60, 8], [56, 100, 7], [92, 104, 5], [52, 62, 4]].map(([x, y, r]) => circ(x, y, r));
  const pBands = hatch(planet, { x: 20, y: 30, w: 110, h: 110 }, -22, 12, 0.7);
  const crescent = 'M352 30 A48 48 0 1 0 352 126 A36 36 0 1 1 352 30Z';
  sc.sil(2, crescent);
  const cr2 = [[322, 70, 6], [316, 96, 4], [332, 112, 5]].map(([x, y, r]) => circ(x, y, r));
  const rnd = lcg(11);
  const stars: string[] = [];
  const keepOut: Array<[number, number, number]> = [[76, 82, 100], [330, 78, 66], [190, 60, 64], [205, 130, 64], [222, 200, 74], [240, 270, 70], [352, 292, 50], [60, 322, 66], [322, 196, 56]];
  const placed: Array<[number, number]> = [];
  for (let i = 0; i < 400 && stars.length < 30; i++) {
    const x = 14 + rnd() * 372;
    const y = 14 + rnd() * 340;
    if (keepOut.some(([a, b, r]) => Math.hypot(x - a, y - b) < r)) continue;
    if (placed.some(([a, b]) => Math.hypot(x - a, y - b) < 34)) continue;
    placed.push([x, y]);
    const r = 5 + rnd() * 5;
    stars.push(i % 3 === 0 ? sparkle(x, y, r * 1.15) : starD(x, y, r, r * 0.46, -90 + rnd() * 30));
  }
  stars.forEach((d) => sc.sil(1, d));
  const planet2 = circ(352, 292, 28);
  sc.sil(2, planet2);
  const p2 = [hatch(planet2, { x: 320, y: 262, w: 64, h: 60 }, 8, 9, 0.7), P(circ(342, 284, 5), 0.8)];
  // a satellite
  const sat = (): Thing => {
    const St: Tf = { x: 60, y: 322, rot: -24, s: 0.9 };
    const bodyS = 'M-14 -12 H14 V12 H-14Z';
    const pan = (x0: number): string => `M${x0} -16 H${x0 + 40} V16 H${x0}Z`;
    const ds = [bodyS, pan(-60), pan(20)].map((d) => tf(d, St));
    const grids = [pan(-60), pan(20)].map((d, i) => ({ ...hatch(tf(d, St), { x: 0, y: 250, w: 140, h: 140 }, -24, 7, 0.6) }));
    const grids2 = [pan(-60), pan(20)].map((d) => hatch(tf(d, St), { x: 0, y: 250, w: 140, h: 140 }, 66, 8, 0.6));
    const dish = tf('M0 -12 V-26 M-10 -34 Q0 -22 10 -34Z', St);
    return thing(ds, ...ds.map((d) => P(d)), ...grids, ...grids2, P(dish, 0.9), P(tf('M-14 0 H-20 M14 0 H20', St), 0.9));
  };
  const satT = reg(sc, 4, sat());
  const rocks = [[290, 150, 14, 9, 20], [130, 160, 12, 8, -10], [296, 340, 16, 10, 8], [130, 360, 12, 8, -20]].map(([x, y, rx, ry, rot]) => rock(x, y, rx, ry, rot));
  rocks.forEach((r) => sc.sil(2, r.sil));
  const mini = [[170, 30, 15], [268, 40, 12], [26, 190, 13], [372, 372, 11]].map(([x, y, r]) => ({ d: circ(x, y, r), b: hatch(circ(x, y, r), { x: x - r, y: y - r, w: 2 * r, h: 2 * r }, -18, 6, 0.6) }));
  mini.forEach((m) => sc.sil(2, m.d));
  // a flying saucer
  const ufo = ((): Thing => {
    const U: Tf = { x: 322, y: 196, rot: -8, s: 0.8 };
    const dome = tf('M-22 -4 C-22 -34 22 -34 22 -4Z', U);
    const disc = tf(smooth([[-52, 4, 1], [-34, -8], [34, -8], [52, 4, 1], [34, 16], [-34, 16]], true, 0.9), U);
    const lights = [-34, -17, 0, 17, 34].map((x) => tf(circ(x, 4, 3.6), U));
    return thing([dome, disc], P(dome), P(disc), ...lights.map((d) => P(d, 0.9)), P(tf('M-10 -14 Q0 -22 10 -14', U), 0.8));
  })();
  const ufoT = reg(sc, 4, ufo);
  const beam = tf('M-14 16 L-34 70 L34 70 L14 16Z', { x: 322, y: 196, rot: -8, s: 0.8 });
  const smoke = [cloudD(150, 396, 1.0, [[-40, 10], [-22, 15], [0, 19], [22, 14], [40, 10]]), cloudD(214, 398, 1.1, [[-40, 10], [-22, 15], [0, 19], [22, 14], [40, 10]]), cloudD(290, 396, 1.0, [[-40, 10], [-22, 15], [0, 19], [22, 14], [40, 10]]), cloudD(40, 394, 0.9, [[-40, 10], [-22, 15], [0, 19], [22, 14], [40, 10]]), cloudD(372, 396, 0.9, [[-40, 10], [-22, 15], [0, 19], [22, 14], [40, 10]])];
  smoke.forEach((d, i) => sc.sil(8 + i * 0.1, d));
  void beam;

  sc.step(Zp(5, fins[0].g.all), Zp(5.01, fins[1].g.all), Zp(4.9, cen.g.all));
  sc.step(Zp(6, bodyT.g.all));
  sc.step(Zp(5.5, noz.g.all), fl.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(1, P(ringBack), P(ringBackEnds)), Zp(2, P(planet), pBands, craters.map((d) => P(d, 0.8))), Zp(3, P(ringFront)));
  sc.step(Zp(2, P(crescent), cr2.map((d) => P(d, 0.8))));
  sc.step(Zp(2, P(planet2), p2));
  sc.step(Zp(4, satT.g.all), Zp(4, ufoT.g.all));
  sc.step(Zp(2, rocks.map((r) => r.ps)), Zp(2, mini.map((m) => [P(m.d), m.b])));
  sc.step(Zp(1, stars.map((d) => P(d))));
  sc.step(smoke.map((d, i) => Zp(8 + i * 0.1, P(d), waves(d, { x: 0, y: 370, w: 420, h: 40 }, 8, 4, 0.6))));
  return sc.lesson('dense-rocket-stars', 'Vuurpyl in die sterrehemel', 'A rocket in the starry sky');
}

// ---------------------------------------------------------------- 6. a lion among flowers

function lionFlowers(): Lesson {
  const sc = new Scene();
  const [cx, cy] = [200, 196];
  const outer = locks(cx, cy, 82, 158, 18, -90, 26);
  const inner = locks(cx, cy, 72, 120, 18, -80, 20);
  const outerT = outer.map((l, i) => reg(sc, 3 + i * 0.001, thing([l.d], P(l.d), P(l.mid, 0.8))));
  const innerT = inner.map((l, i) => reg(sc, 4 + i * 0.001, thing([l.d], P(l.d), P(l.mid, 0.8))));
  const face = symm([[200, 116], [236, 122], [262, 150], [272, 194], [262, 238], [236, 270], [200, 282]], 200, 0.95);
  const faceT = reg(sc, 5, thing([face], P(face)));
  const ears = [[142, 118], [258, 118]].map(([x, y]) => [circ(x, y, 22), circ(x, y, 12)]);
  ears.forEach((e) => sc.sil(4.5, e[0]));
  const eyesD = [[166, 172], [234, 172]].map(([x, y]) => `M${x - 20} ${y} Q${x} ${y - 14} ${x + 20} ${y} Q${x} ${y + 12} ${x - 20} ${y}Z`);
  const pupils = [[166, 172], [234, 172]].map(([x, y]) => circ(x, y, 7));
  const brows = 'M140 150 Q162 138 190 148 M260 150 Q238 138 210 148';
  const nose = 'M178 208 Q200 196 222 208 Q216 232 200 238 Q184 232 178 208Z';
  const bridge = 'M192 150 Q196 184 188 204 M208 150 Q204 184 212 204';
  const mouth = 'M200 238 V256 M200 256 Q184 276 158 264 M200 256 Q216 276 242 264';
  const cheeks = [circ(172, 246, 26), circ(228, 246, 26)];
  const whisk = [[160, 236], [166, 248], [176, 242], [168, 258]].flatMap(([x, y]) => [circ(x, y, 1.8), circ(400 - x, y, 1.8)]);
  const chin = 'M176 276 Q200 296 224 276';
  const faceParts = [P(eyesD[0]), P(eyesD[1]), P(pupils[0]), P(pupils[1]), P(brows, 1.1), P(nose), P(bridge, 0.8), P(mouth, 1), P(cheeks[0], 0.8), P(cheeks[1], 0.8), { d: whisk.join(''), dot: true }, P(chin, 0.9)];
  // the circle of ornaments behind
  const orn = [scallopsRing(cx, cy, 176, 28, 11), dotsRing(cx, cy, 190, 40, 2.6)];
  const flowers = [flowerThing(48, 352, 40, 10, 8), flowerThing(354, 356, 40, 10, -10), flowerThing(24, 292, 24, 8, 0), flowerThing(380, 296, 24, 8, 18), flowerThing(112, 378, 26, 8, 14), flowerThing(292, 380, 26, 8, 0), flowerThing(36, 40, 26, 8, 0), flowerThing(366, 40, 26, 8, 12), flowerThing(206, 388, 20, 7, 0)].map((t, i) => reg(sc, 7 + i * 0.01, t));
  const leaves = [leafThing(78, 388, 62, 20, 40), leafThing(16, 372, 56, 18, -20), leafThing(326, 390, 62, 20, -40), leafThing(386, 372, 56, 18, 20), leafThing(150, 396, 46, 14, 20), leafThing(250, 396, 46, 14, -20), leafThing(56, 70, 46, 14, 120), leafThing(344, 70, 46, 14, -120)].map((t, i) => reg(sc, 6.5 + i * 0.01, t));
  const sp = [[100, 60, 7], [300, 60, 7], [24, 150, 6], [376, 150, 6], [20, 230, 5], [380, 230, 5]].map(([x, y, r]) => sparkle(x, y, r));
  sp.forEach((d) => sc.sil(1, d));

  sc.step(outerT.map((t) => Zp(t.z, t.g.all)));
  sc.step(innerT.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(5, faceT.g.all), ears.map((e) => Zp(4.6, P(e[0]), P(e[1]))));
  sc.step(Zp(5.5, faceParts));
  sc.step(Zp(1, orn));
  sc.step(leaves.map((t) => Zp(t.z, t.g.all)));
  sc.step(flowers.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(1, sp.map((d) => P(d))));
  return sc.lesson('dense-lion-flowers', 'Leeu tussen blomme', 'A lion among flowers');
}
const scallopsRing = (cx: number, cy: number, r: number, n: number, size: number): Piece => {
  const parts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = rad(-90 + (360 / n) * k);
    const a2 = rad(-90 + (360 / n) * (k + 1));
    parts.push(`M${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))} A${size} ${size} 0 0 1 ${f(cx + r * Math.cos(a2))} ${f(cy + r * Math.sin(a2))}`);
  }
  return { d: parts.join(' ') };
};
const dotsRing = (cx: number, cy: number, r: number, n: number, dr: number): Piece => {
  const parts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = rad(-90 + (360 / n) * k);
    parts.push(circ(cx + r * Math.cos(a), cy + r * Math.sin(a), dr));
  }
  return { d: parts.join('') };
};

// ---------------------------------------------------------------- 7. an elephant with ornaments

function elephantOrnate(): Lesson {
  const sc = new Scene();
  const [cx, cy] = [200, 200];
  const mand = [
    petalsPiece(cx, cy, 128, 186, 20, 0.5, true),
    petalsPiece(cx, cy, 150, 196, 20, 0.35, false, -81),
    dotsRing(cx, cy, 198, 60, 2.2),
    scallopsRing(cx, cy, 120, 24, 14),
    petalsPiece(cx, cy, 186, 206, 40, 0.3, false, -90),
  ];
  const earL = smooth([[150, 112], [104, 84], [50, 100], [24, 160], [28, 228], [60, 286], [104, 296], [136, 262], [150, 210]], true, 0.95);
  const earR = mirrorX(earL);
  const earInL = inset(earL, 92, 190, 0.7);
  const earInR = mirrorX(earInL);
  const earT = [earL, earR].map((d, i) => {
    const inn = i ? earInR : earInL;
    const inn2 = inset(inn, i ? 308 : 92, 190, 0.62);
    return reg(sc, 4 + i * 0.01, thing([d], P(d), P(inn), P(inn2), scales(inn, { x: 0, y: 90, w: 400, h: 220 }, 10, 0.6), ringsIn(inn2, 0, 90, 400, 220, 15, 4, 0.7)));
  });
  const head = symm([[200, 66], [238, 76], [262, 110], [270, 160], [262, 214], [240, 262], [214, 290]], 200, 0.95);
  const headT = reg(sc, 6.2, thing([head], P(head)));
  const trunkSpine: Pt[] = [[200, 200], [200, 262], [204, 322], [226, 356], [256, 344], [254, 320]];
  const trunk = ribbon(trunkSpine, 62, 22, false, 6, 6);
  const trunkT = reg(sc, 6, thing([trunk], P(trunk), P(across(trunkSpine, 62, 22, 6, 0.2, 0.96, 11), 0.8)));
  const tuskSp: Pt[][] = [[[168, 246], [140, 292], [112, 312], [98, 292]], [[232, 246], [260, 292], [288, 312], [302, 292]]];
  const tusks = tuskSp.map((sp) => reg(sc, 6.1, thing([ribbon(sp, 20, 4, false, 5, 0)], P(ribbon(sp, 20, 4, false, 5, 0)), P(across(sp, 20, 4, 0, 0.1, 0.9, 14), 0.7))));
  const eyesAt = [[162, 150], [238, 150]];
  const eyeP = eyesAt.flatMap(([x, y]) => [P(ellipsePath(x, y, 15, 10)), P(circ(x, y, 6)), P(`M${x - 18} ${y - 8} Q${x} ${y - 24} ${x + 18} ${y - 8}`, 0.9)]);
  const crown = 'M168 96 L178 62 L190 84 L200 50 L210 84 L222 62 L232 96 Q200 112 168 96Z';
  const crownT = reg(sc, 7, thing([crown], P(crown), P('M178 62 V90 M200 50 V100 M222 62 V90', 0.8), P(circ(200, 82, 6), 0.8)));
  const jewel = [circ(200, 124, 12), 'M200 108 L212 124 L200 140 L188 124Z'];
  const chain = [...beads([[150, 116], [175, 132], [200, 142], [225, 132], [250, 116]], 12, 3.4)];
  sc.sil(7, jewel[0]);
  const forehead = [P(jewel[0]), P(jewel[1], 0.9), { d: chain.join(''), w: 0.8 }];
  sc.sil(7, ...chain);
  const cheekDots = [[142, 214], [158, 226], [174, 232], [258, 214], [242, 226], [226, 232]].map(([x, y]) => circ(x, y, 4));
  sc.sil(7, ...cheekDots);
  const lower = ['M132 180 Q154 200 168 246', 'M268 180 Q246 200 232 246'];
  const rnd = lcg(3);
  const sp = [[40, 40, 8], [360, 40, 8], [24, 350, 7], [376, 350, 7]].map(([x, y, r]) => sparkle(x, y, r));
  sp.forEach((d) => sc.sil(1, d));
  const headIn = inset(head, 200, 178, 0.9);
  const headBeads = flatten(headIn, 10)[0].filter((_, i) => i % 3 === 0).map(([x, y]) => circ(x, y, 2.6));
  sc.sil(7, ...headBeads);
  const bunting = 'M154 108 L246 108 Q200 124 154 108Z';
  const flags: string[] = [];
  for (let i = 0; i < 6; i++) { const x = 160 + i * 16; flags.push(`M${x} 112 L${x + 16} 112 L${x + 8} 128Z`); }
  const cheekFlowers = [flowerThing(122, 222, 17, 7, 0), flowerThing(278, 222, 17, 7, 20)].map((t, i) => reg(sc, 6.6 + i * 0.01, t));
  void bunting;
  sc.step(Zp(1, mand));
  sc.step(earT.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(6.2, headT.g.all));
  sc.step(Zp(6, trunkT.g.all), tusks.map((t) => Zp(6.1, t.g.all)));
  sc.step(Zp(6.5, eyeP), Zp(6.5, P(lower[0], 1), P(lower[1], 1)));
  sc.step(Zp(7, headBeads.map((d) => P(d, 0.8))), Zp(7, P(headIn, 0.8)));
  sc.step(Zp(7, crownT.g.all), Zp(7, forehead), Zp(7, cheekDots.map((d) => P(d, 0.8))), cheekFlowers.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(1, sp.map((d) => P(d))));
  void rnd;
  return sc.lesson('dense-elephant-ornate', 'Versierde olifant', 'An ornate elephant');
}
const petalsPiece = (cx: number, cy: number, r0: number, r1: number, n: number, spread: number, mid: boolean, start = -90): Piece => {
  const polar = (r: number, deg: number): string => `${f(cx + r * Math.cos(rad(deg)))} ${f(cy + r * Math.sin(rad(deg)))}`;
  const parts: string[] = [];
  const half = (180 / n) * spread * 2;
  for (let k = 0; k < n; k++) {
    const a = start + (360 / n) * k;
    const rm = (r0 + r1) / 2;
    parts.push(`M${polar(r0, a)} Q${polar(rm * 1.05, a - half)} ${polar(r1, a)} Q${polar(rm * 1.05, a + half)} ${polar(r0, a)}Z`);
    if (mid) parts.push(`M${polar(r0 + (r1 - r0) * 0.12, a)} L${polar(r1 - (r1 - r0) * 0.15, a)}`);
  }
  return { d: parts.join(' ') };
};

// ---------------------------------------------------------------- 8. a mermaid in a shell

function mermaid(): Lesson {
  const sc = new Scene();
  // a big scallop shell behind her
  const fan = smooth([[200, 392, 1], [84, 340], [36, 250], [40, 160], [84, 84], [150, 40], [200, 30], [250, 40], [316, 84], [360, 160], [364, 250], [316, 340]], true, 0.9);
  const ribs: string[] = [];
  const fanShape = shapeOf([fan]);
  for (let k = -5; k <= 5; k++) {
    const a = rad(k * 15);
    let r = 30;
    while (r < 460 && inShape(fanShape, 200 + Math.sin(a) * (r + 2), 392 - Math.cos(a) * (r + 2))) r += 2;
    ribs.push(`M${f(200 + Math.sin(a) * 30)} ${f(392 - Math.cos(a) * 30)} L${f(200 + Math.sin(a) * r)} ${f(392 - Math.cos(a) * r)}`);
  }
  const rings = [0.5, 0.74, 0.92].map((k) => inset(fan, 200, 392, k));
  sc.sil(1, fan);
  const hSp: Pt[] = [[178, 72], [146, 104], [152, 150], [128, 196], [150, 238], [132, 274]];
  const hairL = ribbon(hSp, 22, 34, false, 6, 22);
  const hairR = mirrorX(hairL);
  sc.sil(3, hairL, hairR);
  const strandsL = [along2(hSp, 22, 34, 22, [0.35, 0.7], 0.05, 0.98, 1), along2(hSp, 22, 34, 22, [0.35, 0.7], 0.05, 0.98, -1)].join('');
  const strandsR = mirrorX(strandsL);
  const head = ellipsePath(200, 98, 27, 31);
  const neck = 'M190 124 L190 142 L210 142 L210 124Z';
  const torso = smooth([[174, 142], [226, 142], [230, 178], [218, 216], [182, 216], [170, 178]], true, 0.95);
  const armL = ribbon([[176, 150], [148, 178], [140, 214]], 15, 10, false, 5, 0);
  const armR = ribbon([[224, 150], [254, 132], [268, 96]], 15, 10, false, 5, 0);
  const handL = circ(140, 220, 9);
  const handR = circ(270, 88, 9);
  const shells = [scallop(187, 184, 22, -14), scallop(213, 184, 22, 14)];
  const tailSp: Pt[] = [[200, 206], [210, 252], [190, 298], [206, 330], [226, 350]];
  const tail = ribbon(tailSp, 62, 18, false, 6, 8);
  const fluke1 = smooth([[226, 350, 1], [258, 330], [300, 322], [316, 342, 1], [292, 366], [252, 372]], true, 0.9);
  const fluke2 = smooth([[222, 354, 1], [198, 372], [168, 376, 1], [184, 350]], true, 0.9);
  sc.sil(5, fluke1, fluke2);
  const flukeLines = 'M232 350 Q268 340 306 334 M234 356 Q268 356 298 350 M220 358 Q198 366 178 370';
  const waist = across(tailSp, 62, 20, 6, 0.0, 0.1, 10);
  const crown = 'M176 70 L182 48 L192 62 L200 44 L208 62 L218 48 L224 70 Q200 78 176 70Z';
  const face = [
    `M180 96 Q187 91 194 96`, `M206 96 Q213 91 220 96`, `M200 104 V110`, `M190 116 Q200 124 210 116`,
  ];
  const cheeks = [circ(184, 108, 5), circ(216, 108, 5)];
  const lashes = 'M179 96 L175 91 M186 93 L185 88 M221 96 L225 91 M214 93 L215 88';
  const pearls = beads([[176, 72], [200, 78], [224, 72]], 12, 3);
  const things = {
    hair: reg(sc, 3, thing([hairL], P(hairL), P(strandsL, 0.8))),
    hairR: reg(sc, 3.01, thing([hairR], P(hairR), P(strandsR, 0.8))),
    tail: reg(sc, 4, thing([tail], P(tail), scales(tail, { x: 140, y: 190, w: 140, h: 200 }, 8, 0.6), P(waist, 0.9))),
    torso: reg(sc, 4.5, thing([torso, neck], P(torso))),
    head: reg(sc, 5, thing([head], P(head))),
    armL: reg(sc, 4.6, thing([armL, handL], P(armL), P(handL))),
    armR: reg(sc, 4.6, thing([armR, handR], P(armR), P(handR))),
  };
  const shellT = shells.map((t, i) => (sc.sil(5, t.sil), t));
  const kel = [kelp(30, 396, 120, 16, 6, 2), kelp(372, 396, 120, 16, -6, 2)].flat().map((t, i) => reg(sc, 2 + i * 0.01, t));
  const fishes = [[56, 118, 0.3, 4, false], [350, 150, 0.3, -6, true], [70, 220, 0.28, 8, false]].map(([x, y, sc2, r, fx], i) => reg(sc, 6 + i * 0.01, mapThing(fishThing({ h: 22, spread: 0.9, stripes: [12], smile: false, eyeR: 3.4 }), { x, y, s: sc2, rot: r, fx })));
  const bub: Array<[number, number, number]> = [[300, 60, 6], [318, 40, 4], [290, 30, 3], [330, 78, 5], [92, 52, 5], [74, 34, 3], [336, 262, 5], [350, 240, 4], [58, 290, 5]];
  bub.forEach(([x, y, r]) => sc.sil(7, bubbleSil(x, y, r)));
  const bandD = [waveBand(sc, 8, 400, 5, 0.55, -10, 420, true)];
  const stars = [starfish(40, 392, 13), starfish(364, 394, 12, -60)];
  stars.forEach((t) => sc.sil(9, t.sil));

  sc.step(Zp(1, P(fan)), Zp(1, P(ribs.join(''), 0.8)), Zp(1, rings.map((d) => P(d, 0.8))));
  sc.step(Zp(3, things.hair.g.all), Zp(3.01, things.hairR.g.all));
  sc.step(Zp(4, things.tail.g.all), Zp(5, P(fluke1), P(fluke2), P(flukeLines, 0.8)));
  sc.step(Zp(4.5, things.torso.g.all), Zp(4.6, things.armL.g.all, things.armR.g.all));
  sc.step(Zp(5, things.head.g.all), Zp(5.5, P(face.join(''), 1), P(lashes, 0.9), cheeks.map((d) => P(d, 0.7))), Zp(5.5, P(crown), pearls.map((d) => P(d, 0.8))));
  sc.step(Zp(5, shellT.map((t) => t.ps)));
  sc.step(kel.map((t) => Zp(t.z, t.g.all)));
  sc.step(fishes.map((t) => Zp(t.z, t.g.body, t.g.fins, t.g.face, t.g.pattern)));
  sc.step(bub.map(([x, y, r]) => Zp(7, bubble(x, y, r))), bandD[0].map((t) => Zp(t.z, t.g.all)), Zp(9, stars.map((t) => t.ps)));
  return sc.lesson('dense-mermaid', 'Meermin in haar skulp', 'A mermaid in her shell');
}

// ---------------------------------------------------------------- 9. a fox in the forest

function foxForest(): Lesson {
  const sc = new Scene();
  const trees: Thing[] = [];
  const trunk = (x: number, w0: number, w1: number, top: number, z: number): void => {
    const sp: Pt[] = [[x, 384], [x + 4, 250], [x - 2, top]];
    const d = ribbon(sp, w0, w1, true, 6, 0);
    trees.push(reg(sc, z, thing([d], P(d), P(across(sp, w0, w1, 0, 0.1, 0.95, 18), 0.7))));
  };
  const crown = (x: number, y: number, s: number, z: number): void => {
    const d = cloudD(x, y, s, [[-46, 20], [-24, 28], [0, 32], [26, 28], [48, 20]]);
    trees.push(reg(sc, z, thing([d], P(d), leaves(d, { x: x - 120, y: y - 110, w: 240, h: 120 }, 13 * s, 0.6))));
  };
  trunk(40, 34, 20, 130, 2);
  crown(40, 150, 1.6, 2.1);
  trunk(368, 34, 20, 120, 2);
  crown(368, 140, 1.6, 2.1);
  trunk(112, 20, 12, 150, 1.5);
  crown(112, 172, 1.1, 1.6);
  trunk(300, 20, 12, 150, 1.5);
  crown(300, 170, 1.1, 1.6);
  // the fox: sitting, facing us
  const bodyD = smooth([[158, 224], [242, 224], [272, 262], [282, 322], [262, 374], [200, 386], [138, 374], [118, 322], [128, 262]], true, 0.95);
  const tailSp: Pt[] = [[262, 340], [322, 344], [356, 300], [346, 244], [318, 206]];
  const tail = ribbon(tailSp, 46, 12, false, 6, 34);
  const tailTip = ribbon([[346, 244], [334, 220], [318, 206]], 36, 6, false, 5, 0);
  const chest = smooth([[200, 236], [226, 250], [238, 300], [226, 372], [200, 380], [174, 372], [162, 300], [174, 250]], true, 0.95);
  const legL = smooth([[166, 332], [190, 332], [194, 378], [186, 392], [156, 392], [150, 378]], true, 0.9);
  const legR = mirrorX(legL);
  const head = symm([[200, 116], [232, 124], [256, 142], [276, 170, 1], [258, 178], [268, 196, 1], [242, 200], [222, 220], [200, 232]], 200, 0.9);
  const earL = smooth([[152, 124, 1], [140, 62, 1], [190, 108]], true, 0.6);
  const earInL = smooth([[158, 116, 1], [150, 80, 1], [182, 108]], true, 0.6);
  const earR = mirrorX(earL);
  const earInR = mirrorX(earInL);
  const muzzle = symm([[200, 178], [222, 186], [248, 204], [226, 212], [212, 226], [200, 230]], 200, 0.95);
  const eyesL = ['M164 158 Q178 148 192 160 Q178 166 164 158Z', mirrorX('M164 158 Q178 148 192 160 Q178 166 164 158Z')];
  const pupils = [circ(180, 158, 4), circ(220, 158, 4)];
  const nose = ellipsePath(200, 224, 9, 6.5);
  const mouth = 'M200 230 V240 M200 240 Q188 250 176 244 M200 240 Q212 250 224 244';
  const brows = 'M160 146 Q178 136 194 146 M240 146 Q222 136 206 146';
  const furBody = fur(bodyD, { x: 110, y: 220, w: 180, h: 180 }, 9, 28, 0.6);
  const furTail = fur(tail, { x: 240, y: 190, w: 140, h: 180 }, 9, 28, 0.6);
  const furChest = fur(chest, { x: 150, y: 230, w: 100, h: 160 }, 7, 20, 0.6);
  const parts = {
    tail: reg(sc, 4, thing([tail], P(tail), furTail)),
    tip: reg(sc, 4.1, thing([tailTip], P(tailTip))),
    body: reg(sc, 5, thing([bodyD], P(bodyD), furBody)),
    chest: reg(sc, 5.2, thing([chest], P(chest), furChest)),
    legL: reg(sc, 5.3, thing([legL], P(legL), P('M164 392 V380 M174 392 V380', 0.9))),
    legR: reg(sc, 5.3, thing([legR], P(legR), P('M236 392 V380 M226 392 V380', 0.9))),
    earL: reg(sc, 5.5, thing([earL], P(earL), P(earInL, 0.9))),
    earR: reg(sc, 5.5, thing([earR], P(earR), P(earInR, 0.9))),
    head: reg(sc, 6, thing([head], P(head))),
    muzzle: reg(sc, 6.1, thing([muzzle], P(muzzle))),
  };
  // the forest floor and what grows in it
  const hill = smooth([[-20, 392], [60, 372], [140, 384], [220, 392], [300, 376], [380, 384], [440, 392]], false);
  const floor = `${hill} L440 420 L-20 420Z`;
  sc.sil(7, floor);
  const mush = (x: number, y: number, s: number): Thing => {
    const cap = tf('M-22 0 C-22 -26 22 -26 22 0 Q0 7 -22 0Z', { x, y, s });
    const stem = tf('M-8 0 L-6 22 L6 22 L8 0Z', { x, y, s });
    const spots = [[-9, -12], [6, -16], [12, -6], [-2, -5]].map(([a, b]) => tf(circ(a, b, 3.2), { x, y, s })).join('');
    return thing([cap, stem], P(stem), P(cap), { d: spots, w: 0.9 });
  };
  const mushT = [mush(70, 378, 1.1), mush(96, 386, 0.7), mush(318, 380, 1.0), mush(344, 388, 0.65)].map((t, i) => reg(sc, 6.5 + i * 0.01, t));
  const ferns = [leafThing(18, 394, 70, 16, 24, 4), leafThing(40, 396, 60, 14, 50, 3), leafThing(384, 394, 70, 16, -24, 4), leafThing(360, 396, 60, 14, -50, 3), leafThing(94, 396, 44, 12, 10, 2), leafThing(306, 396, 44, 12, -10, 2)].map((t, i) => reg(sc, 7.5 + i * 0.01, t));
  const moon = circ(214, 54, 26);
  sc.sil(1, moon);
  const moonCr = [circ(206, 48, 6), circ(224, 62, 4.5), circ(222, 40, 3.5)];
  const sparks = [[150, 40, 6], [284, 36, 6], [96, 100, 5], [344, 100, 5], [190, 100, 4], [250, 100, 4]].map(([x, y, r]) => sparkle(x, y, r));
  sparks.forEach((d) => sc.sil(1, d));
  const leavesFalling = [[70, 230, 14, 30], [330, 250, 14, -30], [124, 300, 12, 70], [276, 320, 12, -80]].map(([x, y, l, r]) => leafThing(x, y, l, l * 0.5, r, 1)).map((t, i) => reg(sc, 3 + i * 0.01, t));

  sc.step(Zp(4, parts.tail.g.all), Zp(4.1, parts.tip.g.all));
  sc.step(Zp(5, parts.body.g.all), Zp(5.2, parts.chest.g.all), Zp(5.3, parts.legL.g.all, parts.legR.g.all));
  sc.step(Zp(5.5, parts.earL.g.all, parts.earR.g.all), Zp(6, parts.head.g.all), Zp(6.1, parts.muzzle.g.all));
  sc.step(Zp(6.2, P(eyesL[0]), P(eyesL[1]), pupils.map((d) => P(d)), P(brows, 1), P(nose), P(mouth, 1)));
  sc.step(trees.filter((t) => t.z >= 2 && t.z < 2.1).map((t) => Zp(t.z, t.g.all)));
  sc.step(trees.filter((t) => t.z >= 2.1).map((t) => Zp(t.z, t.g.all)));
  sc.step(trees.filter((t) => t.z < 2).map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(7, P(hill, 1.2)), mushT.map((t) => Zp(t.z, t.g.all)), ferns.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(1, P(moon), moonCr.map((d) => P(d, 0.8))), Zp(1, sparks.map((d) => P(d))), leavesFalling.map((t) => Zp(t.z, t.g.all)));
  return sc.lesson('dense-fox-forest', 'Jakkals in die bos', 'A fox in the forest');
}

// ---------------------------------------------------------------- 10. a dragon among the clouds

function dragonClouds(): Lesson {
  const sc = new Scene();
  const spine: Pt[] = [[104, 118], [196, 84], [296, 106], [340, 176], [296, 236], [196, 246], [110, 290], [140, 348], [236, 352], [326, 330]];
  const [w0, w1, bl] = [50, 7, 14];
  const body = ribbon(spine, w0, w1, false, 6, bl);
  const bodyT = reg(sc, 5, thing([body], P(body), scales(body, { x: 60, y: 60, w: 320, h: 320 }, 8, 0.6), P(along2(spine, w0, w1, bl, [0.0], 0.04, 0.97, 1), 0.9)));
  const belly = along2(spine, w0, w1, bl, [0.55], 0.04, 0.97, -1);
  // plates on the belly side
  const plates = (() => {
    const wk = walk(spine, 12);
    const parts: string[] = [];
    for (const p of wk) {
      if (p.t < 0.06 || p.t > 0.96) continue;
      const h2 = hw(w0, w1, bl, p.t);
      const nx = -Math.sin(p.a);
      const ny = Math.cos(p.a);
      parts.push(`M${f(p.x - nx * h2 * 0.2)} ${f(p.y - ny * h2 * 0.2)} L${f(p.x - nx * h2 * 0.98)} ${f(p.y - ny * h2 * 0.98)}`);
    }
    return parts.join('');
  })();
  // spines along the back
  const spikes: Thing[] = [];
  walk(spine, 20).forEach((p, i) => {
    if (p.t < 0.07 || p.t > 0.95) return;
    const h2 = hw(w0, w1, bl, p.t);
    const nx = -Math.sin(p.a);
    const ny = Math.cos(p.a);
    const bx = p.x + nx * h2 * 0.9;
    const by = p.y + ny * h2 * 0.9;
    const L = 10 + h2 * 0.5;
    const dx = Math.cos(p.a);
    const dy = Math.sin(p.a);
    const d = `M${f(bx - dx * 7)} ${f(by - dy * 7)} L${f(bx + nx * L + dx * 5)} ${f(by + ny * L + dy * 5)} L${f(bx + dx * 7)} ${f(by + dy * 7)}Z`;
    spikes.push(reg(sc, 4.5 + i * 0.001, thing([d], P(d))));
  });
  // the head, facing left, at the start of the spine
  const H: Tf = { x: 96, y: 120, rot: -8, s: 1 };
  const X = (d: string): string => tf(d, H);
  const skull = X(smooth([[8, -36], [-18, -42], [-52, -34], [-84, -20, 1], [-90, 0], [-74, 14], [-40, 20], [-30, 36], [0, 38], [24, 20], [30, -10]], true, 0.9));
  const jaw = X(smooth([[-74, 14], [-52, 34], [-22, 38]], false));
  const hornA = X(ribbon([[6, -34], [26, -66], [58, -84], [84, -74]], 16, 2, false, 5, 0));
  const hornB = X(ribbon([[-4, -38], [8, -76], [34, -100]], 12, 2, false, 5, 0));
  const eyeD = X(ellipsePath(-30, -16, 11, 8));
  const pupil = X(circ(-30, -16, 4.2));
  const nostril = X(ellipsePath(-78, -8, 4, 3));
  const brow = X('M-50 -28 Q-30 -36 -10 -26');
  const whisk = [ribbon([[-84, -4], [-130, -20], [-150, 10], [-120, 30]], 8, 1.5, false, 5, 0), ribbon([[-80, 8], [-120, 36], [-130, 70]], 8, 1.5, false, 5, 0)].map((d) => X(d));
  const mane = X(smooth([[34, -20, 1], [58, -44], [66, -6, 1], [76, 22], [56, 30, 1], [36, 26]], true, 0.9));
  const teeth = X('M-70 14 L-64 24 L-58 16 M-48 24 L-42 32 L-36 24');
  const headT = reg(sc, 6, thing([skull, mane], P(skull), P(mane), P(jaw, 1), P(eyeD), P(pupil), P(nostril, 0.8), P(brow, 0.9), P(teeth, 0.9), scales(skull, { x: -40, y: -50, w: 80, h: 90 }, 6, 0.5)));
  sc.sil(6.1, hornA, hornB, ...whisk);
  const pearl = circ(34, 168, 24);
  // a pearl in front of the head? it floats to the left, under the chin
  sc.sil(6.2, pearl);
  const pearlLines = ['M18 160 A18 18 0 0 1 34 148', 'M44 184 A18 18 0 0 0 52 172'];
  // clouds and waves in the background
  const swirls = [reg(sc, 2, scrollWave(60, 400, 1.1, false)), reg(sc, 2.01, scrollWave(350, 400, 1.1, true)), reg(sc, 2.02, scrollWave(200, 60, 0.7, false)), reg(sc, 2.03, scrollWave(46, 220, 0.6, true)), reg(sc, 2.04, scrollWave(368, 304, 0.55, false))];
  const clouds = [cloudD(340, 60, 1.0, [[-44, 9], [-24, 13], [0, 16], [26, 12], [46, 9]]), cloudD(56, 60, 0.9, [[-44, 9], [-24, 13], [0, 16], [26, 12], [46, 9]]), cloudD(190, 398, 1.1, [[-44, 9], [-24, 13], [0, 16], [26, 12], [46, 9]])];
  clouds.forEach((d) => sc.sil(1, d));
  const sp = [[260, 30, 7], [150, 40, 6], [30, 330, 6], [380, 240, 6], [240, 300, 6], [60, 170, 5]].map(([x, y, r]) => sparkle(x, y, r));
  sp.forEach((d) => sc.sil(1, d));
  const tailFlame = ribbon([[326, 330], [350, 320], [376, 336], [388, 316]], 14, 2, false, 5, 0);
  sc.sil(4, tailFlame);

  sc.step(Zp(5, bodyT.g.all));
  sc.step(Zp(5, P(plates, 0.7), P(belly, 0.7)));
  sc.step(spikes.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(6, headT.g.all), Zp(6.1, P(hornA), P(hornB), whisk.map((d) => P(d))));
  sc.step(Zp(6.2, P(pearl), pearlLines.map((d) => P(d, 0.9))), Zp(4, P(tailFlame)));
  sc.step(swirls.map((t) => Zp(t.z, t.g.all)));
  sc.step(clouds.map((d) => Zp(1, P(d), waves(d, { x: 0, y: 0, w: 420, h: 420 }, 8, 4, 0.6))), Zp(1, sp.map((d) => P(d))));
  return sc.lesson('dense-dragon-clouds', 'Draak tussen die wolke', 'A dragon among the clouds');
}

// ---------------------------------------------------------------- 11. a sea turtle among waves

function turtleWaves(): Lesson {
  const sc = new Scene();
  const turtle = turtleThing();
  const T: Tf = { x: 186, y: 206, rot: -6, s: 1.02 };
  const shell = reg(sc, 7, mapThing(turtle.shell, T));
  const head = reg(sc, 8, mapThing(turtle.head, T));
  const flips = turtle.flip.map((fl) => reg(sc, 6, mapThing(fl, T)));
  const top = waveBand(sc, 1, 54, 5, 0.85, 10, 400);
  const bot = [waveBand(sc, 9, 340, 4, 0.9, 0, 420, true), waveBand(sc, 10, 382, 5, 0.75, -10, 420, false)];
  const fishes = [[40, 130, 0.34, 6, false], [66, 98, 0.3, -6, false], [30, 176, 0.3, 4, false], [360, 130, 0.34, -6, true], [336, 168, 0.3, 6, true]].map(([x, y, s2, r, fx], i) => reg(sc, 5 + i * 0.01, mapThing(fishThing({ h: 22, spread: 0.9, stripes: [12], smile: false, eyeR: 3.4 }), { x, y, s: s2, rot: r, fx })));
  const angel = reg(sc, 5, mapThing(fishThing({ h: 36, fork: -40, spread: 0.8, stripes: [22, 4, -18], dorsal: 0.9 }), { x: 340, y: 290, s: 0.5, rot: -10, fx: true }));
  const fan = reg(sc, 3, fanCoral(60, 332, 44, -6));
  const coral = branchCoral(344, 336, 110, 80).map((t, i) => reg(sc, 3 + i * 0.1, t));
  const sf = [starfish(240, 330, 14), starfish(150, 332, 12, -60)];
  const shells = [scallop(110, 380, 28, -6), scallop(300, 384, 30, 6), spiralShell(206, 386, 20)];
  [...sf, ...shells].forEach((t) => sc.sil(11, t.sil));
  const bub: Array<[number, number, number]> = [[310, 56, 5], [322, 74, 4], [296, 42, 3], [120, 60, 5], [134, 80, 4], [28, 262, 5], [44, 242, 4], [370, 230, 5]];
  bub.forEach(([x, y, r]) => sc.sil(12, bubbleSil(x, y, r)));

  sc.step(Zp(7, shell.g.dome), Zp(7, shell.g.rim));
  sc.step(Zp(7, shell.g.hex));
  sc.step(Zp(8, head.g.head, head.g.face, head.g.spots));
  sc.step(flips.map((fl) => Zp(6, fl.g.all)));
  sc.step(top.map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(3, fan.g.all), coral.map((t) => Zp(t.z, t.g.all)));
  sc.step(fishes.map((t) => Zp(t.z, t.g.body, t.g.fins, t.g.face, t.g.pattern)), Zp(5, angel.g.body, angel.g.fins, angel.g.face, angel.g.pattern));
  sc.step(bot[0].map((t) => Zp(t.z, t.g.all)));
  sc.step(bot[1].map((t) => Zp(t.z, t.g.all)));
  sc.step(Zp(11, sf.map((t) => t.ps), shells.map((t) => t.ps)));
  sc.step(bub.map(([x, y, r]) => Zp(12, bubble(x, y, r))));
  return sc.lesson('dense-turtle-waves', 'Seeskilpad tussen die golwe', 'A sea turtle among the waves');
}

// ---------------------------------------------------------------- 12. jellyfish in a coral garden

function jellyGarden(): Lesson {
  const sc = new Scene();
  const gy = (x: number): number => 366 + 5 * Math.sin(x / 40);
  const jf = [reg(sc, 5, jelly(112, 112, 2.3)), reg(sc, 5.1, jelly(296, 92, 1.8)), reg(sc, 5.2, jelly(214, 216, 2.5))];
  const jx: Array<[number, number, number]> = [[112, 112, 2.3], [296, 92, 1.8], [214, 216, 2.5]];
  const jellyExtra = jx.map(([x, y, k], i) => {
    const dome = jf[i].g.dome[0].d;
    const spokes: string[] = [];
    for (let a = -165; a <= -15; a += 15) spokes.push(`M${f(x)} ${f(y + 4 * k)} L${f(x + 70 * k * Math.cos(rad(a)))} ${f(y + 4 * k + 70 * k * Math.sin(rad(a)))}`);
    return [{ d: spokes.join(''), clip: dome, w: 0.7 }, { d: inset(dome, x, y, 0.72), clip: dome, w: 0.8 }, { d: inset(dome, x, y, 0.5), clip: dome, w: 0.8 }];
  });
  const small = [[352, 190, 0.8], [56, 300, 0.8], [300, 300, 0.6]].map(([x, y, k], i) => reg(sc, 5.3 + i * 0.01, jelly(x, y, k)));
  const fans = [reg(sc, 3, fanCoral(50, gy(50), 56, -6)), reg(sc, 3.1, fanCoral(352, gy(352), 54, 6))];
  const tubeT = tubes(138, gy(138), [[-18, 17, 50], [0, 21, 78], [22, 17, 58], [40, 14, 34]]).map((t, i) => reg(sc, 4 + i * 0.01, t));
  const brain = reg(sc, 5, brainCoral(264, gy(264), 32));
  const branch = branchCoral(206, gy(206), 90, 70).map((t, i) => reg(sc, 3.5 + i * 0.1, t));
  const anem = [anemone(88, gy(88) + 4, 0.9), anemone(310, gy(310) + 4, 0.9)].flat().map((t, i) => reg(sc, 4 + i * 0.005, t));
  const weeds = [kelp(14, gy(14), 140, 18, 8), kelp(392, gy(392), 130, 18, -8), kelp(176, gy(176), 60, 14, 4, 2), kelp(232, gy(232), 54, 14, 2, 2)].flatMap((w, i) => w.map((t, j) => reg(sc, 2 + i * 0.05 + j * 0.01, t)));
  const fishes = [[340, 196, 0.42, -8, true], [60, 226, 0.4, 8, false], [190, 308, 0.36, 4, false]].map(([x, y, s2, r, fx], i) => reg(sc, 6 + i * 0.01, mapThing(fishThing({ h: 28, spread: 0.85, stripes: [24, 0, -26], dorsal: 0.6 }), { x, y, s: s2, rot: r, fx })));
  const sf = [starfish(112, 388, 14), starfish(300, 386, 13, -40), starfish(30, 390, 10)];
  const shells = [scallop(54, 396, 26, -8), spiralShell(250, 392, 22, 0, true), spiralShell(352, 394, 20)];
  [...sf, ...shells].forEach((t) => sc.sil(9, t.sil));
  const bub: Array<[number, number, number]> = [[40, 70, 6], [58, 46, 4], [28, 40, 3], [370, 60, 6], [352, 38, 4], [384, 30, 3], [200, 70, 5], [214, 52, 4], [168, 130, 4], [330, 150, 5], [70, 300, 5], [370, 290, 5]];
  bub.forEach(([x, y, r]) => sc.sil(10, bubbleSil(x, y, r)));
  const surf = [wavy(22, 4, 50), wavy(38, 3, 70)];
  const ripples = [ripple(10, 372, 40), ripple(160, 396, 40), ripple(214, 372, 30), ripple(330, 374, 40)];

  sc.step(jf.map((t) => Zp(t.z, t.g.dome)));
  sc.step(jellyExtra.map((e, i) => Zp(jf[i].z, e)));
  sc.step(jf.map((t) => Zp(t.z, t.g.arms)), jf.map((t) => Zp(t.z, t.g.tens)));
  sc.step(small.map((t) => Zp(t.z, t.g.dome, t.g.arms, t.g.tens)));
  sc.step(fans.map((t) => Zp(t.z, t.g.all)));
  sc.step(tubeT.map((t) => Zp(t.z, t.g.all)), Zp(5, brain.g.all));
  sc.step(branch.map((t) => Zp(t.z, t.g.all)));
  sc.step(anem.map((t) => Zp(t.z, t.g.all)));
  sc.step(weeds.map((t) => Zp(t.z, t.g.all)));
  sc.step(fishes.map((t) => Zp(t.z, t.g.body, t.g.fins, t.g.face, t.g.pattern)));
  sc.step(Zp(0, surf.map((d) => P(d))), bub.map(([x, y, r]) => Zp(10, bubble(x, y, r))));
  sc.step(Zp(9, sf.map((t) => t.ps), shells.map((t) => t.ps)), Zp(0, ripples));
  return sc.lesson('dense-jellyfish-garden', 'Jellievisse in die koraaltuin', 'Jellyfish in the coral garden');
}

/** The new dense pictures, by the theme they join (see index.ts). */
export const DENSE: Record<'reef' | 'world' | 'savanna' | 'forest' | 'meadow' | 'dino', Lesson[]> = {
  reef: [lazyLesson(['dense-whale-waves', 'Walvis tussen die golwe', 'A whale among the waves'], 400, whaleWaves), lazyLesson(['dense-turtle-waves', 'Seeskilpad tussen die golwe', 'A sea turtle among the waves'], 400, turtleWaves)],
  world: [lazyLesson(['dense-castle-clouds', 'Kasteel tussen die wolke', 'A castle among the clouds'], 400, castleClouds)],
  savanna: [lazyLesson(['dense-lion-flowers', 'Leeu tussen blomme', 'A lion among flowers'], 400, lionFlowers), lazyLesson(['dense-elephant-ornate', 'Versierde olifant', 'An ornate elephant'], 400, elephantOrnate)],
  forest: [lazyLesson(['dense-fox-forest', 'Jakkals in die bos', 'A fox in the forest'], 400, foxForest)],
  meadow: [lazyLesson(['dense-peacock', 'Pou met sy stert oop', 'A peacock with its tail spread'], 400, peacock), lazyLesson(['dense-butterfly-garden', 'Skoenlapper in die tuin', 'A butterfly in the garden'], 400, butterflyGarden)],
  dino: [],
};
