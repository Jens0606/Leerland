// @ts-nocheck -- art code
// Scenery pieces for the second batch: skies, clouds, hills, trees, fences, flowers, grass. Each adds layers to a Pic.
import { Pic, bz, circ, ell, fill, rr, poly, nest, turn, curve, at, bumps, star, spots, rings, petal, leaf, rep, radial, circles, rays, xf, inset, bboxOf } from './kit2';
import type { Dt } from './kit2';

/** A cloud (puffy outline, a few curls inside). */
export function cloud(p: Pic, x: number, y: number, s = 1, curls = true): void {
  const d = `M${x - 46 * s} ${y + 14 * s} Q${x - 62 * s} ${y + 14 * s} ${x - 58 * s} ${y - 2 * s} Q${x - 56 * s} ${y - 16 * s} ${x - 38 * s} ${y - 14 * s} Q${x - 34 * s} ${y - 34 * s} ${x - 10 * s} ${y - 30 * s} Q${x + 6 * s} ${y - 46 * s} ${x + 26 * s} ${y - 30 * s} Q${x + 48 * s} ${y - 32 * s} ${x + 50 * s} ${y - 10 * s} Q${x + 68 * s} ${y - 6 * s} ${x + 62 * s} ${y + 8 * s} Q${x + 60 * s} ${y + 16 * s} ${x + 48 * s} ${y + 14 * s}Z`;
  const c: Dt[] = [];
  if (curls) {
    c.push({ d: `M${x - 40 * s} ${y - 2 * s} Q${x - 34 * s} ${y - 12 * s} ${x - 22 * s} ${y - 6 * s} M${x - 8 * s} ${y - 16 * s} Q${x + 2 * s} ${y - 26 * s} ${x + 14 * s} ${y - 16 * s} M${x + 28 * s} ${y - 6 * s} Q${x + 38 * s} ${y - 18 * s} ${x + 48 * s} ${y - 4 * s} M${x - 24 * s} ${y + 6 * s} H${x + 30 * s}`, w: 0.7 });
  }
  p.layer(d, c, { w: 1 });
}

/** A sun with rays (round face band and triangular rays). */
export function sun(p: Pic, x: number, y: number, r: number, n = 16): void {
  p.layer(null, [{ d: Array.from({ length: n }, (_, k) => turn(`M${x - r * 0.18} ${y - r * 1.15} L${x} ${y - r * 1.75} L${x + r * 0.18} ${y - r * 1.15}Z`, x, y, (360 / n) * k)).join(' '), w: 0.9 }]);
  p.layer(circ(x, y, r), [nest(circ(x, y, r), [0.78, 0.55, 0.32])], { w: 1.1 });
}

/** A hill: outline through points, a pattern inside, and a few tufts. */
export function hill(p: Pic, pts: Array<[number, number, number?]>, kind = 'hatch', a = 7, b = 60): string {
  const d = bz(pts);
  p.layer(d, [fill(d, kind, a, b, 0.5)]);
  return d;
}

/** A round tree: trunk, crown of leaves (or scales). */
export function roundTree(p: Pic, x: number, y: number, s = 1, kind = 'leaves'): void {
  const trunk = `M${x - 5 * s} ${y} Q${x - 4 * s} ${y - 20 * s} ${x - 7 * s} ${y - 34 * s} L${x + 7 * s} ${y - 34 * s} Q${x + 4 * s} ${y - 20 * s} ${x + 5 * s} ${y}Z`;
  p.layer(trunk, [{ d: `M${x - 1 * s} ${y} V${y - 30 * s} M${x + 2.5 * s} ${y - 3 * s} Q${x + 1 * s} ${y - 16 * s} ${x + 3 * s} ${y - 30 * s}`, w: 0.6 }]);
  const crown = bz([[x - 34 * s, y - 52 * s], [x - 26 * s, y - 78 * s], [x - 4 * s, y - 92 * s], [x + 22 * s, y - 84 * s], [x + 36 * s, y - 58 * s], [x + 22 * s, y - 36 * s], [x - 8 * s, y - 32 * s]]);
  p.layer(crown, [fill(crown, kind, 8 * s, 0, 0.6), nest(crown, [0.72], 0.7)]);
}

/** A pine tree: stacked tiers with hatching. */
export function pine(p: Pic, x: number, y: number, s = 1, tiers = 4): void {
  p.layer(`M${x - 3 * s} ${y} V${y - 14 * s} H${x + 3 * s} V${y}Z`, []);
  for (let k = 0; k < tiers; k++) {
    const w = (30 - k * 5) * s;
    const yb = y - (10 + k * 20) * s;
    const d = `M${x - w} ${yb} Q${x - w * 0.3} ${yb - 4 * s} ${x} ${yb - 30 * s} Q${x + w * 0.3} ${yb - 4 * s} ${x + w} ${yb} Q${x + w * 0.5} ${yb + 5 * s} ${x} ${yb + 3 * s} Q${x - w * 0.5} ${yb + 5 * s} ${x - w} ${yb}Z`;
    p.layer(d, [fill(d, 'hatch', 4.5 * s, 70, 0.55)]);
  }
}

/** A palm tree. */
export function palm(p: Pic, x: number, y: number, s = 1, lean = 12): void {
  const top: [number, number] = [x + lean * s, y - 110 * s];
  const trunk = bz([[x - 6 * s, y], [x + (lean * 0.3 - 4) * s, y - 55 * s], [top[0] - 4 * s, top[1]], [top[0] + 4 * s, top[1]], [x + (lean * 0.3 + 6) * s, y - 55 * s], [x + 6 * s, y]], 1);
  p.layer(trunk, [fill(trunk, 'hatch', 5 * s, 0, 0.6)]);
  for (const [ang, len] of [[-170, 52], [-140, 56], [-110, 44], [-70, 44], [-40, 56], [-10, 52], [160, 44], [20, 44]]) {
    const l = len * s;
    const d = turn(`M${top[0]} ${top[1]} C${top[0] + l * 0.3} ${top[1] - l * 0.28} ${top[0] + l * 0.7} ${top[1] - l * 0.2} ${top[0] + l} ${top[1] + l * 0.12} C${top[0] + l * 0.7} ${top[1] + l * 0.0} ${top[0] + l * 0.3} ${top[1] - l * 0.02} ${top[0]} ${top[1]}Z`, top[0], top[1], ang);
    p.layer(d, [fill(d, 'hatch', 4 * s, ang + 70, 0.5)]);
  }
}

/** A small flower on a stem. */
export function flower(p: Pic, x: number, y: number, s = 1, n = 6, hgt = 40): void {
  p.layer(`M${x} ${y} Q${x + 3 * s} ${y - hgt * 0.5 * s} ${x} ${y - hgt * s}`, [], { w: 0.8 });
  p.layer(leaf(14 * s, 4 * s) && at(leaf(14 * s, 4.5 * s), x, y - hgt * 0.35 * s, 1, -25), [], { w: 0.8 });
  const cy = y - hgt * s;
  const pet = rep(at(petal(11 * s, 5 * s), x, cy), x, cy, n);
  p.layer(pet, [], { w: 0.9 });
  p.layer(circ(x, cy, 3.6 * s), [], { w: 0.9 });
}

/** A row of grass tufts along y between x0 and x1. */
export function grass(p: Pic, x0: number, x1: number, y: number, gap = 14, h = 12): void {
  const d: string[] = [];
  for (let x = x0; x < x1; x += gap) d.push(`M${x} ${y} Q${x + 1} ${y - h * 0.6} ${x - 3} ${y - h} M${x + 3} ${y} Q${x + 4} ${y - h * 0.7} ${x + 8} ${y - h * 0.9} M${x + 6} ${y} Q${x + 6} ${y - h * 0.5} ${x + 4} ${y - h * 0.65}`);
  p.layer(null, [{ d: d.join(' '), w: 0.7 }]);
}

/** A picket fence along a line of posts (x0..x1 at y), height h. */
export function fence(p: Pic, x0: number, x1: number, y: number, h = 30, gap = 14): void {
  const pales: string[] = [];
  for (let x = x0; x < x1; x += gap) pales.push(`M${x} ${y} V${y - h + 4} L${x + (gap - 3) / 2} ${y - h} L${x + gap - 3} ${y - h + 4} V${y}Z`);
  p.layer(pales, [], { w: 0.9 });
  p.layer(null, [{ d: `M${x0} ${y - h * 0.3} H${x1} M${x0} ${y - h * 0.7} H${x1}`, w: 0.8 }]);
}

/** Stars scattered in the sky (small four-point sparkles and dots). */
export function sparkles(p: Pic, pts: Array<[number, number, number?]>): void {
  p.layer(null, [{ d: pts.map(([x, y, r = 5]) => `M${x} ${y - r} Q${x + r * 0.15} ${y - r * 0.15} ${x + r} ${y} Q${x + r * 0.15} ${y + r * 0.15} ${x} ${y + r} Q${x - r * 0.15} ${y + r * 0.15} ${x - r} ${y} Q${x - r * 0.15} ${y - r * 0.15} ${x} ${y - r}Z`).join(' '), w: 0.8 }]);
}

/** Ground: a band along the bottom with a pattern. */
export function ground(p: Pic, y: number, kind = 'bricks', a = 14, b = 0): string {
  const d = `M-4 ${y} H404 V404 H-4Z`;
  p.layer(d, [fill(d, kind, a, b, 0.6)]);
  return d;
}

/** A grid of windows (closed little shapes) inside the box. arched = round-topped. */
export function windows(x: number, y: number, w: number, h: number, cols: number, rows: number, fillF = 0.55, arched = false, frame = true): Dt[] {
  const out: string[] = [];
  const bars: string[] = [];
  const cw = w / cols;
  const rh = h / rows;
  const ww = cw * fillF;
  const wh = Math.min(rh * 0.7, ww * 1.5);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x0 = x + cw * i + (cw - ww) / 2;
      const y0 = y + rh * j + (rh - wh) / 2;
      if (arched) out.push(`M${x0} ${y0 + wh} V${y0 + ww / 2} A${ww / 2} ${ww / 2} 0 0 1 ${x0 + ww} ${y0 + ww / 2} V${y0 + wh}Z`);
      else out.push(rr(x0, y0, ww, wh, 1));
      if (frame) bars.push(`M${x0 + ww / 2} ${y0 + (arched ? 1 : 0)} V${y0 + wh} M${x0} ${y0 + wh * 0.55} H${x0 + ww}`);
    }
  }
  return [{ d: out.join(' '), w: 0.8 }, ...(frame ? [{ d: bars.join(' '), w: 0.5 }] : [])];
}

/** Deterministic little random numbers (so a picture is always the same). */
export function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** A skyline of buildings with windows between x0 and x1, standing on y. */
export function skyline(p: Pic, x0: number, x1: number, y: number, hmin: number, hmax: number, seed = 1, kinds = 0): void {
  const r = rng(seed);
  let x = x0;
  while (x < x1) {
    const w = 26 + r() * 30;
    const h = hmin + r() * (hmax - hmin);
    const d = rr(x, y - h, w, h, 0);
    const roof = r();
    const det: Dt[] = [windows(x + 4, y - h + 8, w - 8, h - 16, Math.max(2, Math.round(w / 12)), Math.max(2, Math.round(h / 16)), 0.55, r() < 0.3)];
    p.layer(d, det, { w: 1 });
    if (roof < 0.35) p.layer(`M${x - 2} ${y - h} L${x + w / 2} ${y - h - 14 - r() * 10} L${x + w + 2} ${y - h}Z`, [fill(`M${x - 2} ${y - h} L${x + w / 2} ${y - h - 24} L${x + w + 2} ${y - h}Z`, 'hatch', 3.5, 80, 0.5)]);
    else if (roof < 0.55) p.layer(`M${x + 4} ${y - h} V${y - h - 8} A${(w - 8) / 2} ${(w - 8) / 2} 0 0 1 ${x + w - 4} ${y - h - 8} V${y - h}Z`, []);
    else if (roof < 0.75) p.layer(rr(x + w / 2 - 2, y - h - 18, 4, 18, 1), [rings([[x + w / 2, y - h - 20]], 2.5)]);
    x += w + 2 + r() * 6;
  }
}
