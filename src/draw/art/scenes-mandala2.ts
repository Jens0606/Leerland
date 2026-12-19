// @ts-nocheck -- art code: shapes are checked by looking at them (contact sheets) and by the picture tests
// Mandalas, round and square: rings of ornaments built by turning one shape, each ring a small design of its own
// (petals within petals, beaded arches, lace, zig-zag bands) so that a ring has several things to colour.
import type { Lesson } from '../lessons';
import { Pic, band, circ, circles, lace, lazyPic, nest, rays, ringDots, rr, star, rep, turn, fill } from './kit2';

const C = 200;
const rad = (a) => (a * Math.PI) / 180;
const ptAt = (r, deg, cx = C, cy = C) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];

/** One ring between r0 and r1 with n ornaments. Each motif returns a list of line groups. */
const MOTIFS = {
  // a petal with two smaller petals inside it and a vein
  petalV: (r0, r1, n, o) => [band(C, C, r0, r1, n, 'petal', [0.74, 0.5, 0.26], o), rays(C, C, r0 + (r1 - r0) * 0.1, r0 + (r1 - r0) * 0.55, n, -90 + (o.start ?? 0), 0.6), circles(C, C, [r0], 1)],
  // petals with a bead at the tip and a second row of petals between them
  petalBead: (r0, r1, n, o) => [band(C, C, r0, r1, n, 'petal', [0.62], { ...o, dot: 1.6 }), band(C, C, r0, r0 + (r1 - r0) * 0.55, n, 'leaf', [0.5], { start: 180 / n + (o.start ?? 0), fw: 0.5 }), circles(C, C, [r0], 1)],
  // arches with a ring and a bead in each
  archBead: (r0, r1, n, o) => [band(C, C, r0, r1, n, 'arch', [0.62, 0.3], { ...o, fw: 0.7 }), ringDots(C, C, r0 + (r1 - r0) * 0.42, n, Math.min(3, (r1 - r0) * 0.1), true, -90 + (o.start ?? 0)), circles(C, C, [r0], 1)],
  // leaves in two rows, one pointing out, one in between
  leaves: (r0, r1, n, o) => [band(C, C, r0, r1, n, 'leaf', [0.62, 0.3], o), band(C, C, r0, r0 + (r1 - r0) * 0.5, n, 'tri', [0.5], { start: 180 / n + (o.start ?? 0), fw: 0.4 }), circles(C, C, [r0, r1], 1)],
  // a zig-zag band: triangles out and triangles in, each with a smaller one inside
  zig: (r0, r1, n, o) => [band(C, C, r0, r1, n, 'tri', [0.55], { ...o, fw: 0.9 }), band(C, C, r0, r1, n, 'tri', [], { ...o, inward: true, start: 180 / n + (o.start ?? 0), fw: 0.9 }), circles(C, C, [r0, r1], 1)],
  // a chain of beads between two lines, each bead a ring with a dot
  beads: (r0, r1, n, o) => {
    const rm = (r0 + r1) / 2;
    const rb = Math.min((r1 - r0) / 2 - 1.5, Math.PI * rm / n - 1);
    return [circles(C, C, [r0, r1], 1), ringDots(C, C, rm, n, rb, false, -90 + (o.start ?? 0)), ringDots(C, C, rm, n, rb * 0.5, false, -90 + (o.start ?? 0)), ringDots(C, C, rm, n, rb * 0.18, true, -90 + (o.start ?? 0))];
  },
  // two rows of lace scallops with beads at the joins
  scallop: (r0, r1, n, o) => [lace(C, C, r1, n, 1, -90 + (o.start ?? 0)), lace(C, C, r1 - (r1 - r0) * 0.45, n, 1, -90 + (o.start ?? 0) + 180 / n), ringDots(C, C, r1, n, 1.7, true, -90 + (o.start ?? 0)), circles(C, C, [r0], 1)],
  // kites with drops between
  kites: (r0, r1, n, o) => [band(C, C, r0, r1, n, 'kite', [0.62, 0.3], o), band(C, C, r0, r0 + (r1 - r0) * 0.7, n, 'drop', [0.55], { start: 180 / n + (o.start ?? 0), fw: 0.55 }), circles(C, C, [r0], 1)],
  // buds on a lace edge
  buds: (r0, r1, n, o) => [band(C, C, r0, r1 - 4, n, 'petal', [0.6, 0.3], o), lace(C, C, r1, n, 1, -90 + (o.start ?? 0) + 180 / n), circles(C, C, [r0], 1)],
  // paisleys all turning one way
  paisley: (r0, r1, n, o) => [band(C, C, r0, r1, n, 'paisley', [0.62, 0.3], { ...o, fw: 0.7 }), circles(C, C, [r0], 1)],
  // a ring of small stars
  stars: (r0, r1, n, o) => {
    const rm = (r0 + r1) / 2;
    const s = Math.min((r1 - r0) / 2 - 1, (Math.PI * rm) / n - 1);
    const out = [circles(C, C, [r0, r1], 1)];
    const ds = [];
    for (let k = 0; k < n; k++) { const [x, y] = ptAt(rm, -90 + (o.start ?? 0) + (360 / n) * k); ds.push(star(x, y, s, s * 0.45, 6, -90 + (360 / n) * k + (o.start ?? 0))); }
    out.push({ d: ds.join(' '), w: 0.9 });
    out.push(ringDots(C, C, rm, n, 1, true, -90 + (o.start ?? 0)));
    return out;
  },
  // fine rays in a ring with a row of dots
  fine: (r0, r1, n, o) => [circles(C, C, [r0, r1], 1), rays(C, C, r0, r1, n * 2, -90 + (o.start ?? 0), 0.6), ringDots(C, C, (r0 + r1) / 2, n, 1.3, true, -90 + (o.start ?? 0) + 180 / n)],
  // round-topped windows
  windows: (r0, r1, n, o) => [band(C, C, r0, r1, n, 'round', [0.6, 0.25], { ...o, fw: 0.6 }), circles(C, C, [r0], 1), ringDots(C, C, r1 + 3, n, 1, true, -90 + (o.start ?? 0))],
};

/** spec: [motif, thickness, multiple of n, half-step?] from the middle out; ['gap', width] leaves some room. */
function mandala(p, n, spec, outer = 192, cx = C, cy = C) {
  let r = 5;
  p.layer(circ(C, C, outer + 3), [circles(C, C, [outer - 2], 0.8)], { w: 1.8 });
  // the heart
  p.layer(null, [circles(C, C, [r + 1], 1), band(C, C, r + 1, r + 26, n, 'petal', [0.6, 0.3]), circles(C, C, [r + 28], 1)]);
  r += 30;
  const total = spec.reduce((a, [m, t]) => a + t + 2, 0);
  const k = (outer - 4 - r) / total;
  for (const [m, tt, mult, half] of spec) {
    const t = tt * k;
    const nn = Math.round(n * (mult ?? 1));
    p.layer(null, MOTIFS[m](r, r + t, nn, { start: half ? 180 / nn : 0 }));
    r += t + 2;
  }
  p.layer(null, [circles(C, C, [r], 1)]);
}

const lotus = (p) => mandala(p, 8, [['petalV', 34, 1], ['archBead', 22, 2], ['beads', 14, 4], ['petalBead', 34, 2, true], ['scallop', 16, 4], ['zig', 14, 2], ['leaves', 24, 4], ['beads', 11, 8]]);
const sun = (p) => mandala(p, 12, [['kites', 30, 1], ['fine', 12, 2], ['petalV', 32, 2], ['beads', 14, 4], ['zig', 16, 2], ['paisley', 26, 4], ['fine', 8, 4]]);
const stars = (p) => mandala(p, 10, [['stars', 24, 1], ['leaves', 30, 2], ['beads', 14, 4], ['kites', 30, 2, true], ['scallop', 14, 4], ['petalBead', 30, 4], ['zig', 10, 4]]);
const rosette = (p) => mandala(p, 16, [['paisley', 24, 1], ['beads', 12, 2], ['petalV', 28, 1, true], ['windows', 20, 2], ['zig', 14, 2], ['buds', 28, 2], ['beads', 10, 4]]);
const snow = (p) => mandala(p, 6, [['petalV', 36, 2], ['stars', 22, 2], ['kites', 30, 2], ['beads', 14, 4], ['archBead', 28, 4], ['zig', 14, 4], ['petalBead', 22, 4]]);
const dahlia = (p) => mandala(p, 12, [['leaves', 26, 1], ['petalBead', 30, 1, true], ['beads', 12, 2], ['paisley', 26, 2], ['scallop', 14, 4], ['windows', 20, 4], ['fine', 10, 4]]);

const lacy = (p) => mandala(p, 12, [['stars', 22, 1], ['scallop', 20, 2], ['petalV', 30, 1, true], ['beads', 12, 2], ['windows', 24, 2], ['paisley', 24, 2, true], ['scallop', 12, 4]]);
const bloom = (p) => mandala(p, 9, [['petalV', 30, 1], ['leaves', 26, 1, true], ['beads', 12, 2], ['petalBead', 34, 2], ['archBead', 22, 2, true], ['fine', 8, 4]]);
const compass = (p) => mandala(p, 16, [['kites', 26, 1], ['fine', 10, 1], ['petalBead', 28, 1, true], ['zig', 12, 2], ['stars', 22, 1], ['beads', 12, 2], ['buds', 24, 2], ['fine', 8, 4]]);

function square(p) {
  const s = rr(10, 10, 380, 380, 14);
  p.layer(s, [nest(s, [0.965, 0.93], 0.8)], { w: 1.8 });
  const frame = rr(14, 14, 372, 372, 10);
  for (const [sx, sy] of [[14, 14], [386, 14], [386, 386], [14, 386]]) {
    p.layer(frame, [circles(sx, sy, [20, 28, 56, 60, 88, 92, 118, 124], 1), band(sx, sy, 20, 28, 20, 'tri', [0.5], { fw: 0.9 }), band(sx, sy, 28, 56, 16, 'petal', [0.6, 0.3]), band(sx, sy, 60, 88, 24, 'arch', [0.55]), band(sx, sy, 92, 118, 32, 'leaf', [0.6]), ringDots(sx, sy, 106, 16, 1.4, true), band(sx, sy, 124, 142, 48, 'round', [0.5])], { hide: false, w: 0 });
  }
  p.layer(circ(C, C, 168), [circles(C, C, [163], 0.8)], { w: 1.6 });
  mandala(p, 8, [['petalV', 30, 1], ['archBead', 20, 2], ['beads', 12, 4], ['leaves', 30, 2, true], ['scallop', 14, 4], ['zig', 12, 2]], 166);
}

export const MANDALAS2: Lesson[] = [
  lazyPic('m2-lotus', 'Lotusmandala met kant', 'Lace lotus mandala', lotus),
  lazyPic('m2-sun', 'Sonmandala', 'Sunburst mandala', sun),
  lazyPic('m2-square', 'Vierkantige mandala', 'Square mandala', square),
  lazyPic('m2-stars', 'Sterrandala', 'Star mandala', stars),
  lazyPic('m2-rosette', 'Roset', 'Rosette mandala', rosette),
  lazyPic('m2-snow', 'Sneeuvlokmandala', 'Snowflake mandala', snow),
  lazyPic('m2-dahlia', 'Dahlia-mandala', 'Dahlia mandala', dahlia),
  lazyPic('m2-lace', 'Kantmandala', 'Lace and stars mandala', lacy),
  lazyPic('m2-bloom', 'Blommandala', 'Bloom mandala', bloom),
  lazyPic('m2-compass', 'Kompasmandala', 'Compass rose mandala', compass),
];
