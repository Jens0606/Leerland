// @ts-nocheck -- art code: shapes are checked by looking at them (contact sheets) and by the picture tests
// Mandalas, round and square: rings of petals, leaves, arches and lace round a centre, built by turning one ornament.
import type { Lesson } from '../lessons';
import { Pic, band, circ, circles, lace, lazyPic, nest, rays, ringDots, rr, sector, star, rep, turn, poly, fill, ell, gear } from './kit2';

const C = 200;
type Row = [number, number, number, string, number[]?, Record<string, unknown>?] | ['dots', number, number, number, boolean?] | ['lace', number, number, number?] | ['rays', number, number, number] | ['ring', ...number[]] | ['star', number, number, number, number[]?];

/** A mandala from rings, from the middle out. A row is [r0, r1, n, shape, smaller copies, options], or dots / lace / rays / ring. */
function rings(p: Pic, rows: Row[], cx = C, cy = C): void {
  for (const r of rows) {
    if (r[0] === 'dots') p.layer(null, [ringDots(cx, cy, r[1], r[2], r[3], !!r[4])]);
    else if (r[0] === 'lace') p.layer(null, [lace(cx, cy, r[1], r[2], r[3] ?? 1)]);
    else if (r[0] === 'rays') p.layer(null, [rays(cx, cy, r[1], r[2], r[3])]);
    else if (r[0] === 'ring') p.layer(null, [circles(cx, cy, r.slice(1) as number[], 1)]);
    else if (r[0] === 'star') p.layer(null, [{ d: rep(star(cx, cy, r[2], r[1], r[3]), cx, cy, 1).join(' '), w: 1 }, ...(r[4] ?? []).map((k) => nest(star(cx, cy, r[2], r[1], r[3]), [k]))]);
    else {
      const [r0, r1, n, kind, ks, o] = r as [number, number, number, string, number[]?, Record<string, unknown>?];
      p.layer(null, [band(cx, cy, r0, r1, n, kind, ks ?? [], o ?? {}), circles(cx, cy, [r0], 1)]);
    }
  }
}

function lotus(p: Pic): void {
  p.layer(circ(C, C, 195), [], { w: 1.4 });
  rings(p, [
    ['ring', 8, 12], [12, 38, 8, 'petal', [0.7, 0.4]], [38, 62, 8, 'leaf', [0.6], { start: 22.5 }],
    ['ring', 64], [64, 92, 16, 'petal', [0.72, 0.45]], ['dots', 100, 16, 3.4], ['dots', 100, 16, 1.2, true],
    [108, 134, 16, 'arch', [0.55], { start: 11.25 }], ['ring', 110, 136],
    [136, 160, 32, 'bud', [], { w: 0.8 }], ['lace', 162, 32, 1.1],
    [164, 190, 32, 'petal', [0.6]], ['ring', 164, 190],
  ]);
}

function sun(p: Pic): void {
  p.layer(circ(C, C, 195), [], { w: 1.4 });
  rings(p, [
    ['ring', 6, 10], [10, 34, 12, 'petal', [0.5]], ['ring', 36], ['dots', 44, 24, 2, true],
    [50, 76, 12, 'kite', [0.6, 0.3], { start: 15 }], [50, 76, 12, 'drop', [0.5]], ['ring', 78, 82],
    [82, 118, 24, 'drop', [0.5]], ['dots', 126, 48, 1.6, true], ['ring', 122, 130],
    [132, 168, 16, 'tri', [0.7, 0.45, 0.22]], [132, 160, 16, 'leaf', [0.6], { start: 11.25 }], ['ring', 166],
    [168, 192, 48, 'round', [0.5]],
  ]);
}

function square(p: Pic): void {
  const s = rr(10, 10, 380, 380, 14);
  p.layer(s, [nest(s, [0.965, 0.93], 0.8)], { w: 1.4 });
  const frame = rr(14, 14, 372, 372, 10);
  for (const [sx, sy] of [[14, 14], [386, 14], [386, 386], [14, 386]]) {
    p.layer(frame, [circles(sx, sy, [20, 28, 56, 60, 88, 92, 118, 124], 1), band(sx, sy, 20, 28, 20, 'tri', [0.5], { fw: 0.9 }), band(sx, sy, 28, 56, 16, 'petal', [0.6, 0.3]), band(sx, sy, 60, 88, 24, 'arch', [0.55]), band(sx, sy, 92, 118, 32, 'leaf', [0.6]), band(sx, sy, 124, 142, 48, 'round', [0.5])], { hide: false, w: 0 });
  }
  p.layer(circ(C, C, 165), [circles(C, C, [160], 0.8)], { w: 1.3 });
  rings(p, [
    ['ring', 6], [6, 28, 8, 'petal', [0.6]], ['ring', 30], [30, 56, 8, 'drop', [0.5], { start: 22.5 }], ['dots', 64, 16, 2.6, true],
    [70, 100, 16, 'leaf', [0.6, 0.3]], ['ring', 102, 108], [108, 134, 24, 'arch', [0.55]], [108, 134, 24, 'round', [], { start: 7.5, fw: 0.6 }],
    [136, 160, 48, 'tri', [0.5]],
  ]);
}

function stars(p: Pic): void {
  p.layer(circ(C, C, 195), [], { w: 1.4 });
  rings(p, [
    ['ring', 14], [14, 46, 10, 'tri', [0.6, 0.3]], [14, 40, 10, 'petal', [0.5], { start: 18 }], ['ring', 48],
    [50, 90, 20, 'kite', [0.62, 0.3]], ['dots', 98, 20, 3, false, ], ['dots', 98, 20, 1.1, true], ['ring', 104],
    [106, 146, 10, 'drop', [0.7, 0.45, 0.2]], [106, 138, 10, 'petal', [0.6], { start: 18 }],
    ['ring', 148], [148, 170, 40, 'arch', [0.5]], ['lace', 172, 40, 1.1], [174, 192, 40, 'petal', [0.5], { start: 4.5 }],
  ]);
}

function flowerGarden(p: Pic): void {
  // a flower mandala: big petals, leaves between, a ring of small flowers
  p.layer(circ(C, C, 195), [], { w: 1.4 });
  const small = (cx, cy, r) => [band(cx, cy, r * 0.28, r, 6, 'petal', [0.55]), circles(cx, cy, [r * 0.28, r * 0.12], 0.8)];
  rings(p, [['ring', 10, 15], [15, 44, 10, 'petal', [0.7, 0.45]], [44, 76, 10, 'leaf', [0.6], { start: 18 }], ['ring', 46]]);
  p.layer(null, [band(C, C, 78, 128, 5, 'petal', [0.8, 0.62, 0.44, 0.26], { fw: 0.8 }), circles(C, C, [78], 1)]);
  p.layer(null, [band(C, C, 80, 130, 5, 'leaf', [0.4], { start: 36, fw: 0.45 })]);
  const flowers = [];
  for (let k = 0; k < 10; k++) {
    const a = ((-90 + 36 * k) * Math.PI) / 180;
    flowers.push(small(C + 150 * Math.cos(a), C + 150 * Math.sin(a), 24));
  }
  p.layer(null, [circles(C, C, [132], 1), flowers]);
  rings(p, [['ring', 178], [180, 192, 40, 'round', [0.5]], ['dots', 176, 40, 1.4, true]]);
}

function rosette(p: Pic): void {
  const R = 190;
  p.layer(circ(C, C, R + 5), [], { w: 1.4 });
  rings(p, [
    ['ring', 7], [7, 26, 16, 'tri', [0.6]], ['ring', 28], [28, 54, 16, 'petal', [0.7, 0.4]], ['ring', 56],
    [56, 82, 16, 'bud', [0.6], { start: 11.25 }], [56, 78, 16, 'tri', [0.5]], ['dots', 90, 32, 2.2, true],
    [96, 126, 32, 'leaf', [0.6]], [96, 126, 32, 'leaf', [0.6], { start: 5.625, fw: 0.5 }], ['ring', 128],
    [130, 160, 24, 'drop', [0.55]], ['ring', 162], ['dots', 170, 48, 2.4], [176, 195, 48, 'tri', [0.55]],
  ]);
}

function halfFlower(p: Pic): void {
  // snowflake-like: six arms
  p.layer(circ(C, C, 195), [], { w: 1.4 });
  rings(p, [
    ['ring', 10], [10, 34, 6, 'petal', [0.6, 0.3]], [30, 60, 6, 'kite', [0.6, 0.3], { start: 30 }], ['ring', 62],
    [64, 104, 12, 'drop', [0.7, 0.45]], [64, 98, 12, 'leaf', [0.6], { start: 15 }], ['dots', 112, 12, 4, false], ['dots', 112, 12, 1.4, true],
    [120, 160, 12, 'petal', [0.75, 0.55, 0.35]], [120, 148, 12, 'arch', [0.5], { start: 15, fw: 0.5 }], ['ring', 162],
    [164, 192, 36, 'round', [0.5]], [164, 188, 36, 'tri', [0.5], { start: 5 }],
  ]);
}

export const MANDALAS2: Lesson[] = [
  lazyPic('m2-lotus', 'Lotusmandala met kant', 'Lace lotus mandala', lotus),
  lazyPic('m2-sun', 'Sonmandala', 'Sunburst mandala', sun),
  lazyPic('m2-square', 'Vierkantige mandala', 'Square mandala', square),
  lazyPic('m2-stars', 'Sterrandala', 'Star mandala', stars),
  lazyPic('m2-garden', 'Blommandala', 'Flower garden mandala', flowerGarden),
  lazyPic('m2-rosette', 'Roset', 'Rosette mandala', rosette),
  lazyPic('m2-snow', 'Sneeuvlokmandala', 'Snowflake mandala', halfFlower),
];
