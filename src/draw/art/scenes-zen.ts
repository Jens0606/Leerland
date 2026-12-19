// @ts-nocheck -- art code: shapes are checked by looking at them (contact sheets) and by the picture tests
// Ornate (zentangle-style) animals: a silhouette cut into zones, every zone with its own pattern.
import type { Lesson } from '../lessons';
import { Pic, at, band, bz, circ, circles, curve, ell, fill, inset, lazyPic, mirror, nest, petal, poly, radial, rays, ringDots, rivets, rr, rep, spots, rings, star, turn, xf, leaf, lace, sector, paisley, bboxOf } from './kit2';
import type { Dt } from './kit2';
import { cloud, flower, grass, hill, pine, roundTree, sparkles, sun, rng } from './scenery2';

const mir = (d: Dt, cx = 200): Dt => ({ ...d, d: mirror(d.d, cx), ...(d.within ? { within: mirror(d.within, cx) } : {}) });
/** A shape and its mirror image about x = cx, each with the same details. */
function sym(p: Pic, outline: string, details: Dt[] | ((d: string) => Dt[]) = [], o: { w?: number; cx?: number } = {}): void {
  const cx = o.cx ?? 200;
  const mk = (d: string): Dt[] => (typeof details === 'function' ? details(d) : details).flat();
  p.layer(outline, mk(outline), { w: o.w });
  const m = mirror(outline, cx);
  p.layer(m, typeof details === 'function' ? details(m) : details.flat().map((x) => mir(x, cx)), { w: o.w });
}
/** A round backdrop: rings of petals and lace round (cx, cy), from r0 to r1. */
function halo(p: Pic, cx: number, cy: number, r0: number, r1: number, n = 24): void {
  p.layer(circ(cx, cy, r1), [], { w: 1.2 });
  const m = (r1 - r0) / 3;
  p.layer(null, [circles(cx, cy, [r0, r0 + m, r0 + 2 * m], 0.9), band(cx, cy, r0, r0 + m, n, 'petal', [0.6], {}), band(cx, cy, r0 + m, r0 + 2 * m, n, 'arch', [0.55], { start: 180 / n, fw: 0.7 }), band(cx, cy, r0 + 2 * m, r1 - 2, n * 2, 'tri', [0.5], {}), ringDots(cx, cy, r0 + m * 1.5, n, 1.6, true, -90 + 180 / n)]);
}

function owl(p: Pic): void {
  halo(p, 200, 190, 128, 192);
  // branch
  const br = bz([[-10, 352], [100, 340], [210, 350], [320, 338], [412, 346], [412, 366], [320, 360], [210, 370], [100, 362], [-10, 372]], 0.9);
  // body
  const body = bz([[200, 84], [250, 100], [282, 160], [292, 240], [276, 320], [236, 358], [200, 362], [164, 358], [124, 320], [108, 240], [118, 160], [150, 100]]);
  p.layer(body, [fill(body, 'scales', 8, 0, 0.6)], { w: 1.4 });
  p.layer(br, [fill(br, 'hatch', 6, 8, 0.5), { d: 'M20 360 q40 -8 80 0 M240 356 q50 -8 100 0', w: 0.6 }], { w: 1.3 });
  // ears
  const ear = bz([[142, 118, 1], [128, 66], [176, 104, 1]], 0.6);
  sym(p, ear, (d) => [fill(d, 'hatch', 4, 80, 0.5)]);
  // wings
  const wing = bz([[124, 170], [96, 240], [104, 320], [150, 350], [170, 300], [166, 220]]);
  sym(p, wing, (d) => [fill(d, 'feathers', 12, 0, 0.6), nest(d, [0.9], 0.6)]);
  // chest
  const chest = bz([[200, 190], [240, 214], [248, 290], [200, 344], [152, 290], [160, 214]]);
  p.layer(chest, [fill(chest, 'lotus', 11, 0, 0.55), nest(chest, [0.86], 0.7)], { w: 1.1 });
  // face discs and eyes
  const disc = (x: number): void => {
    p.layer(circ(x, 150, 42), [circles(x, 150, [36, 28], 0.8), band(x, 150, 28, 36, 20, 'tri', [], { fw: 0.9 }), rays(x, 150, 20, 28, 24, -90, 0.5)], { w: 1.3 });
    p.layer(circ(x, 150, 20), [circles(x, 150, [14, 8], 0.8), band(x, 150, 8, 14, 12, 'petal', [], { fw: 0.8 })], { w: 1.1 });
    p.layer(circ(x, 150, 4), [], { w: 1 });
  };
  disc(158); disc(242);
  p.layer(bz([[200, 160, 1], [214, 170], [200, 202], [186, 170]]), [{ d: 'M200 164 V198', w: 0.6 }], { w: 1.2 });
  // brows
  p.layer(null, [{ d: 'M120 108 Q158 82 190 110 M280 108 Q242 82 210 110', w: 1.2 }]);
  // feet
  for (const x of [168, 232]) {
    p.layer(null, [{ d: `M${x - 18} 350 Q${x - 22} 340 ${x - 18} 334 M${x} 352 Q${x} 338 ${x} 332 M${x + 18} 350 Q${x + 22} 340 ${x + 18} 334`, w: 1.6 }]);
  }
  // leaves on the branch
  for (const [x, y, a] of [[40, 346, -40], [60, 360, 30], [350, 342, -30], [376, 356, 40], [320, 360, 140], [96, 340, -150]] as Array<[number, number, number]>) {
    p.layer(at(leaf(30, 9), x, y, 1, a), [{ d: at('M0 0 L30 0', x, y, 1, a), w: 0.6 }], { w: 1 });
  }
  sparkles(p, [[40, 50, 5], [360, 60, 5], [54, 200, 4], [350, 220, 4]]);
}

function butterfly(p: Pic): void {
  const cx = 200;
  // background rings
  p.layer(null, [circles(cx, 200, [186, 180], 1.1), band(cx, 200, 180, 196, 48, 'round', [0.5], {}), ringDots(cx, 200, 172, 48, 1.4, true)]);
  const up = bz([[196, 190], [150, 100], [80, 40], [30, 60], [26, 130], [70, 190], [130, 220], [186, 230]], 0.9);
  const lo = bz([[196, 232], [140, 224], [82, 250], [66, 320], [100, 366], [150, 356], [184, 300]], 0.9);
  const wingD = (d: string): Dt[] => [nest(d, [0.9, 0.78, 0.66, 0.54, 0.42, 0.3, 0.18], 0.7), rays(196, 210, 20, 200, 18, 140, 0.6), rays(196, 210, 20, 200, 12, 200, 0.6)];
  sym(p, up, wingD, { w: 1.4 });
  sym(p, lo, wingD, { w: 1.4 });
  // eye spots on the wings
  for (const [x, y, r] of [[96, 100, 20], [90, 300, 16], [60, 130, 8], [132, 322, 8]] as Array<[number, number, number]>) {
    const c = circ(x, y, r);
    p.layer(c, [circles(x, y, [r * 0.7, r * 0.42], 0.8)], { w: 1.2 });
    p.layer(circ(310 + (90 - x) + (x - 90) * 0 + (200 - x) * 0 + 0, 0.1), []);
    const mx = 400 - x;
    p.layer(circ(mx, y, r), [circles(mx, y, [r * 0.7, r * 0.42], 0.8)], { w: 1.2 });
  }
  // body
  p.layer(ell(cx, 220, 11, 82), [{ d: Array.from({ length: 12 }, (_, k) => `M${cx - 11} ${150 + k * 12} H${cx + 11}`).join(' '), w: 0.8 }], { w: 1.3 });
  p.layer(circ(cx, 130, 14), [circles(cx, 130, [8], 0.8)], { w: 1.2 });
  p.layer(null, [{ d: `M${cx - 5} 118 Q${cx - 30} 70 ${cx - 56} 80 M${cx + 5} 118 Q${cx + 30} 70 ${cx + 56} 80`, w: 1.4 }]);
  p.layer(circ(cx - 56, 80, 5), [], { w: 1 }); p.layer(circ(cx + 56, 80, 5), [], { w: 1 });
  // flowers in the corners
  for (const [x, y, s] of [[40, 380, 1], [360, 380, 1], [200, 396, 0.8]] as Array<[number, number, number]>) flower(p, x, y, s, 8, 36);
  sparkles(p, [[200, 30, 5], [60, 30, 4], [340, 30, 4], [30, 240, 3], [370, 240, 3]]);
}

function koi(p: Pic): void {
  // two koi circling, in a pond with lilies
  const water = circ(200, 200, 190);
  p.layer(water, [fill(water, 'waves', 8, 7, 0.45)], { w: 1.5 });
  p.layer(circ(200, 200, 150), [], { w: 0.8, hide: false });
  const fish = (cx: number, cy: number, rot: number, s: number, k: number): void => {
    const f = (d: string): string => turn(xf(d, cx, cy, s), cx, cy, rot);
    const body = f(bz([[-96, 0, 1], [-60, -34], [0, -42], [60, -22], [96, 0], [60, 22], [0, 42], [-60, 34]], 0.9));
    const tail = f(bz([[-92, 0, 1], [-124, -30], [-150, -52, 1], [-130, -12], [-146, 0], [-130, 12], [-150, 52, 1], [-124, 30]], 0.7));
    const fin1 = f(bz([[-10, -38, 1], [20, -72], [50, -50, 1], [30, -36]], 0.7));
    const fin2 = f(bz([[-10, 38, 1], [20, 72], [50, 50, 1], [30, 36]], 0.7));
    p.layer(tail, [fill(tail, 'hatch', 5, 0 + rot, 0.5)], { w: 1.2 });
    p.layer(fin1, [fill(fin1, 'hatch', 4, 60 + rot, 0.5)], { w: 1.1 });
    p.layer(fin2, [fill(fin2, 'hatch', 4, -60 + rot, 0.5)], { w: 1.1 });
    p.layer(body, [fill(body, 'scales', 9 * s, 0, 0.6), nest(body, [0.0001], 0.1)], { w: 1.3 });
    const spot = f(bz([[-20, -22], [10, -28], [34, -12], [20, 6], [-14, 8], [-34, -6]]));
    p.layer(spot, [fill(spot, k ? 'lotus' : 'rings', k ? 9 : 5, 0, 0.5)], { w: 1.1 });
    const [ex, ey] = (() => { const a = (rot * Math.PI) / 180; return [cx + (70 * s) * Math.cos(a) - (-12 * s) * Math.sin(a), cy + (70 * s) * Math.sin(a) + (-12 * s) * Math.cos(a)]; })();
    p.layer(circ(ex, ey, 6 * s), [circles(ex, ey, [3 * s], 0.7)], { w: 1 });
  };
  fish(192, 214, 200, 1.0, 0);
  fish(214, 190, 20, 0.9, 1);
  // lily pads and flowers
  for (const [x, y, r] of [[90, 100, 26], [320, 300, 28], [330, 110, 20], [86, 310, 22]] as Array<[number, number, number]>) {
    const pad = `M${x} ${y} L${x + r} ${y - r * 0.3} A${r} ${r} 0 1 1 ${x + r * 0.3} ${y - r}Z`;
    p.layer(pad, [rays(x, y, 2, r, 9, 20, 0.5)], { w: 1.1 });
    const lf = rep(at(petal(r * 0.8, r * 0.28), x - r * 0.2, y - r * 0.2), x - r * 0.2, y - r * 0.2, 8);
    p.layer(lf, [], { w: 0.9 });
    p.layer(circ(x - r * 0.2, y - r * 0.2, r * 0.18), [], { w: 0.9 });
  }
  p.layer(null, [circles(200, 200, [190, 194], 1.2), band(200, 200, 194, 204, 60, 'round', [0.5], {}).slice(0, 0)]);
}

function horse(p: Pic): void {
  halo(p, 200, 200, 130, 195, 28);
  // head and neck in profile, facing left
  const neck = bz([[300, 396, 1], [320, 300], [300, 200], [250, 130], [200, 90], [150, 80, 1], [120, 110], [96, 170], [70, 240], [64, 290], [96, 302], [118, 270], [140, 240], [176, 250], [200, 300], [200, 396, 1]], 0.9);
  p.layer(neck, [fill(neck, 'scales', 9, 0, 0.55)], { w: 1.5 });
  const mane = bz([[218, 100], [264, 120], [300, 180], [320, 260], [330, 340], [300, 396], [290, 340], [284, 260], [256, 190], [220, 150]], 0.9);
  p.layer(mane, [fill(mane, 'fur', 8, 30, 0.6), nest(mane, [0.85], 0.6)], { w: 1.3 });
  const ear = bz([[168, 82, 1], [176, 30], [200, 84, 1]], 0.6);
  p.layer(ear, [fill(ear, 'hatch', 4, 80, 0.5)], { w: 1.2 });
  const ear2 = bz([[192, 90, 1], [214, 38], [226, 100, 1]], 0.6);
  p.layer(ear2, [fill(ear2, 'hatch', 4, 80, 0.5)], { w: 1.2 });
  const cheek = bz([[150, 140], [180, 150], [200, 200], [170, 240], [140, 214]]);
  p.layer(cheek, [fill(cheek, 'lotus', 11, 0, 0.5), nest(cheek, [0.8], 0.6)], { w: 1.1 });
  const muzzle = bz([[66, 240], [90, 262], [116, 270], [122, 288], [96, 304], [66, 296]]);
  p.layer(muzzle, [fill(muzzle, 'dots', 5, 1.1)], { w: 1.2 });
  p.layer(circ(82, 280, 3), [], { w: 1 });
  p.layer(circ(132, 152, 16), [circles(132, 152, [10, 4], 0.9)], { w: 1.3 });
  p.layer(null, [{ d: 'M100 200 Q130 190 150 210 M150 112 Q130 102 110 120', w: 1 }]);
  // bridle
  p.layer(null, [{ d: 'M64 262 Q110 262 140 232 Q150 200 130 150 M96 302 Q130 280 158 236', w: 1.6 }, rivets('M70 262 Q110 262 140 232', 9, 1.6)]);
  p.layer(circ(150, 218, 8), [circles(150, 218, [4], 0.8)], { w: 1.1 });
  const star1 = star(200, 40, 12, 5, 8);
  p.layer(star1, [], { w: 1 });
  sparkles(p, [[40, 60, 5], [360, 70, 5], [40, 360, 4], [366, 366, 4]]);
}

function turtle(p: Pic): void {
  const bg = circ(200, 200, 192);
  p.layer(bg, [fill(bg, 'waves', 9, 8, 0.5)], { w: 1.5 });
  // flippers, head, tail
  for (const [x, y, a] of [[116, 120, -40], [284, 120, 40], [110, 290, 40], [290, 290, -40]] as Array<[number, number, number]>) {
    const fl = turn(bz([[x, y, 1], [x - 40, y - 30], [x - 70, y - 60], [x - 36, y - 62], [x + 10, y - 40], [x + 20, y - 4]], 0.9), x, y, a * 0 + 0);
    p.layer(fl, [fill(fl, 'scales', 6, 0, 0.5)], { w: 1.2 });
  }
  const head = bz([[200, 56, 1], [226, 52], [236, 24], [200, 6], [164, 24], [174, 52]], 0.9);
  p.layer(head, [fill(head, 'dots', 7, 1.2)], { w: 1.2 });
  p.layer(circ(188, 28, 3), [], { w: 1 }); p.layer(circ(212, 28, 3), [], { w: 1 });
  // shell: hexagon plates
  const shell = ell(200, 204, 112, 128);
  p.layer(shell, [], { w: 1.5 });
  p.layer(ell(200, 204, 100, 116), [fill(ell(200, 204, 100, 116), 'lotus', 20, 0, 0.7)], { w: 1.2 });
  p.layer(null, [band(200, 204, 100, 112, 48, 'round', [0.5], { fw: 0.7 }).slice(0, 0)]);
  const plate = poly(Array.from({ length: 6 }, (_, k): [number, number] => [200 + 36 * Math.cos((Math.PI / 3) * k + 0.5236), 204 + 36 * Math.sin((Math.PI / 3) * k + 0.5236)]));
  p.layer(plate, [nest(plate, [0.7, 0.45], 0.8), rays(200, 204, 0.1, 36, 6, 30, 0.6)], { w: 1.3 });
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k;
    const x = 200 + 70 * Math.cos(a); const y = 204 + 74 * Math.sin(a);
    const h = poly(Array.from({ length: 6 }, (_, j): [number, number] => [x + 30 * Math.cos((Math.PI / 3) * j + 0.5236), y + 30 * Math.sin((Math.PI / 3) * j + 0.5236)]));
    p.layer(h, [nest(h, [0.7, 0.42], 0.8), rays(x, y, 0.1, 30, 6, 30, 0.5)], { w: 1.2 });
  }
  p.layer(null, [ringDots(200, 204, 106, 32, 1.5, true)]);
  sparkles(p, [[40, 40, 4], [360, 40, 4], [40, 360, 4], [360, 360, 4]]);
}

export const ZEN: Lesson[] = [
  lazyPic('z2-owl', 'Pronk-uil', 'Ornate owl', owl),
  lazyPic('z2-butterfly', 'Pronk-skoenlapper', 'Ornate butterfly', butterfly),
  lazyPic('z2-koi', 'Koi-visse', 'Koi in the pond', koi),
  lazyPic('z2-horse', 'Pronk-perd', 'Ornate horse', horse),
  lazyPic('z2-turtle', 'Skilpad met patrone', 'Patterned turtle', turtle),
];
