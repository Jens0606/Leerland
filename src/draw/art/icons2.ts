// @ts-nocheck -- art code
// Small icons and block letters for the doodle-collage pages (a country full of its own things). Local coordinates run about -30..30.
import { Pic, at, bz, circ, circles, ell, fill, mirror, nest, petal, poly, rays, rivets, rr, rep, spots, rings, star, turn, xf, leaf, band, ringDots, arch } from './kit2';
import type { Dt } from './kit2';

export class Q {
  constructor(public p: Pic, public x: number, public y: number, public s: number, public rot = 0) {}
  L(d: string): string { return xf(d, this.x, this.y, this.s, this.rot); }
  pt(x: number, y: number): [number, number] { const a = (this.rot * Math.PI) / 180; return [this.x + (x * Math.cos(a) - y * Math.sin(a)) * this.s, this.y + (x * Math.sin(a) + y * Math.cos(a)) * this.s]; }
  layer(d: string | null, details: Dt[] = [], o: { w?: number; hide?: boolean } = {}): this { this.p.layer(d === null ? null : this.L(d), details, { w: (o.w ?? 1) * 1, hide: o.hide }); return this; }
  fill(d: string, kind: string, a = 8, b = 0, w = 0.5): Dt { return fill(this.L(d), kind as never, a * this.s, b, w); }
  raw(d: string, w = 0.7): Dt { return { d: this.L(d), w }; }
  spots(pts: Array<[number, number]>, r = 1.4): Dt { return spots(pts.map(([x, y]) => this.pt(x, y)), r * this.s); }
  rings(pts: Array<[number, number]>, r: number, w = 0.7): Dt { return rings(pts.map(([x, y]) => this.pt(x, y)), r * this.s, w); }
  nest(d: string, ks: number[], w = 0.7): Dt { return nest(this.L(d), ks, w); }
}
type Ic = (q: Q) => void;
const R = (x: number, y: number, w: number, h: number, r = 0): string => rr(x, y, w, h, r);

// ---- generic
export const heart: Ic = (q) => q.layer(bz([[0, 26, 1], [-26, 4], [-24, -14], [-10, -20], [0, -8], [10, -20], [24, -14], [26, 4]], 0.9), [q.fill('M-30 -30 H30 V30 H-30Z', 'hatch', 4, 50, 0.4)], { w: 1.1 });
export const sunIc: Ic = (q) => { q.layer(circ(0, 0, 12), [q.nest(circ(0, 0, 12), [0.6], 0.6)]); q.layer(rep('M-4 -16 L0 -28 L4 -16Z', 0, 0, 12).join(' '), []); };
export const starIc: Ic = (q) => q.layer(star(0, 0, 26, 11, 5), [q.nest(star(0, 0, 26, 11, 5), [0.55], 0.7)], { w: 1.1 });
export const leafMaple: Ic = (q) => {
  const pts: Array<[number, number]> = [[0, -30], [6, -16], [14, -20], [12, -6], [26, -10], [20, 2], [28, 8], [10, 12], [12, 20], [2, 16], [2, 30], [-2, 30], [-2, 16], [-12, 20], [-10, 12], [-28, 8], [-20, 2], [-26, -10], [-12, -6], [-14, -20], [-6, -16]];
  const d = poly(pts);
  q.layer(d, [q.raw('M0 28 V-24 M0 6 L-18 -6 M0 6 L18 -6 M0 -6 L-9 -16 M0 -6 L9 -16', 0.7)], { w: 1.1 });
};
export const flowerIc: Ic = (q) => {
  q.layer(rep(at(petal(20, 9), 0, 0), 0, 0, 6).join(' ') && rep(petal(20, 9), 0, 0, 6).join(' '), [], { w: 1 });
  q.layer(circ(0, 0, 6), [q.nest(circ(0, 0, 6), [0.5], 0.6)], { w: 1 });
};
export const balloon: Ic = (q) => { const d = ell(0, -8, 16, 20); q.layer(d, [q.fill(d, 'hatch', 4, 70, 0.4), q.nest(d, [0.6], 0.6)], { w: 1.1 }); q.layer(poly([[-3, 12], [3, 12], [0, 17]]), []); q.p.layer(null, [q.raw('M0 17 Q-6 24 0 30', 0.7)]); };
export const cloudIc: Ic = (q) => q.layer('M-24 10 Q-30 10 -28 2 Q-26 -6 -16 -4 Q-14 -18 0 -16 Q10 -26 20 -14 Q32 -12 28 0 Q32 10 22 10Z', [q.raw('M-14 0 Q-8 -8 0 -2 M6 -6 Q12 -12 18 -4', 0.6)], { w: 1 });
export const ballRugby: Ic = (q) => { const d = ell(0, 0, 26, 16, -25); q.layer(d, [q.raw(turn('M-12 0 H12 M-6 -4 V4 M0 -4 V4 M6 -4 V4', 0, 0, -25), 0.8), q.fill(d, 'hatch', 4, 60, 0.35)], { w: 1.1 }); };
export const teacup: Ic = (q) => { const d = bz([[-18, -10, 1], [-16, 10], [-6, 18], [6, 18], [16, 10], [18, -10, 1]], 0.8); q.layer(d, [q.fill(d, 'hatch', 4, 80, 0.35), q.nest(d, [0.8], 0.6)], { w: 1.1 }); q.layer(ell(0, -10, 18, 4), [], { w: 1 }); q.layer('M18 -4 Q30 -4 26 6 Q22 12 15 10', [], { w: 1 }); q.layer(ell(0, 22, 24, 4), [], { w: 1 }); };
export const crown: Ic = (q) => { const d = poly([[-22, 14], [-24, -12], [-11, 0], [0, -20], [11, 0], [24, -12], [22, 14]]); q.layer(d, [q.raw('M-22 6 H22', 0.7), q.spots([[-12, 10], [0, 10], [12, 10]], 1.6), q.fill(d, 'hatch', 4, 70, 0.3)], { w: 1.2 }); q.layer(circ(-24, -14, 3), []); q.layer(circ(0, -22, 3), []); q.layer(circ(24, -14, 3), []); };
export const tree: Ic = (q) => { q.layer(R(-3, 4, 6, 24), []); const c = bz([[-18, 8], [-22, -8], [-10, -26], [8, -26], [22, -8], [18, 8], [0, 12]]); q.layer(c, [q.fill(c, 'scales', 6, 0, 0.5)], { w: 1.1 }); };
export const pineIc: Ic = (q) => { q.layer(R(-3, 18, 6, 10), []); for (const [y, w] of [[10, 20], [-2, 16], [-14, 12]] as Array<[number, number]>) { const d = poly([[-w, y + 8], [0, y - 16], [w, y + 8]]); q.layer(d, [q.fill(d, 'hatch', 3.5, 70, 0.4)], { w: 1 }); } };
export const mountain: Ic = (q) => { const d = poly([[-30, 24], [-10, -16], [4, 4], [14, -8], [30, 24]]); q.layer(d, [q.fill(d, 'hatch', 4, 60, 0.4), q.raw('M-10 -16 L-16 -4 L-8 -8 L-4 0 L4 4', 0.8)], { w: 1.1 }); };
export const tableMountain: Ic = (q) => { const d = poly([[-32, 24], [-26, -4], [-18, -12], [18, -12], [26, -4], [32, 24]]); q.layer(d, [q.fill(d, 'hatch', 4, 80, 0.4), q.raw('M-26 -4 H26', 0.7)], { w: 1.1 }); const c = 'M-24 -12 Q-20 -22 -8 -18 Q0 -26 10 -18 Q22 -22 24 -12Z'; q.layer(c, [q.raw('M-14 -14 Q-8 -20 -2 -14 M6 -14 Q12 -20 18 -14', 0.6)], { w: 1 }); };
export const protea: Ic = (q) => { for (const a of [-30, 0, 30]) q.layer(turn(petal(22, 7), 0, 0, a + 180), [], { w: 0.9 }); q.layer(rep(at(petal(20, 6), 0, 0), 0, 0, 12).join(' ') && rep(petal(24, 6), 0, 0, 12).join(' '), [], { w: 0.9 }); q.layer(circ(0, 0, 8), [q.rings([[0, 0]], 4, 0.6), q.spots([[0, 0]], 1.2)], { w: 1 }); q.layer('M0 24 V32 M0 32 L-8 28', [], { w: 1 }); };
export const braai: Ic = (q) => { const d = poly([[-24, -6], [24, -6], [18, 12], [-18, 12]]); q.layer(d, [q.raw('M-20 0 H20 M-16 6 H16', 0.8), q.fill(d, 'hatch', 3.5, 0, 0.4)], { w: 1.1 }); q.layer('M-14 12 L-18 28 M14 12 L18 28', [], { w: 1.2 }); q.layer(bz([[-8, -8, 1], [-12, -20], [-2, -28], [0, -16], [4, -22], [10, -14], [8, -8, 1]], 0.7), [], { w: 1 }); };
export const vuvuzela: Ic = (q) => { const d = poly([[-28, 18], [-24, 22], [16, -2], [28, -18], [16, -22], [6, -8]]); q.layer(d, [q.raw('M-12 12 L-6 18 M0 6 L6 12 M10 0 L16 6', 0.8), q.fill(d, 'hatch', 4, 40, 0.4)], { w: 1.1 }); q.layer(ell(22, -20, 10, 5, -30), [], { w: 1 }); };
export const hutZulu: Ic = (q) => { const d = bz([[-26, 20, 1], [-26, 0], [-14, -16], [0, -22], [14, -16], [26, 0], [26, 20, 1]], 0.9); q.layer(d, [q.fill(d, 'arches', 7, 0, 0.5), q.raw('M-24 4 Q0 -6 24 4', 0.7)], { w: 1.2 }); const door = `M-7 20 V4 A7 7 0 0 1 7 4 V20Z`; q.layer(door, [q.fill(door, 'hatch', 3, 90, 0.4)], { w: 1 }); };
export const penguin: Ic = (q) => { const b = ell(0, 2, 17, 25); q.layer(b, [], { w: 1.2 }); const belly = ell(0, 8, 11, 17); q.layer(belly, [q.fill(belly, 'dots', 5, 1.0)], { w: 1 }); q.layer(circ(-6, -12, 3.5), [], { w: 0.9 }); q.layer(circ(6, -12, 3.5), [], { w: 0.9 }); q.layer(poly([[-4, -6], [4, -6], [0, 2]]), [], { w: 1 }); q.layer(bz([[-16, -6], [-28, 8], [-18, 12]], 1), [], { w: 1 }); q.layer(bz([[16, -6], [28, 8], [18, 12]], 1), [], { w: 1 }); q.layer(ell(-9, 28, 8, 3), [], { w: 1 }); q.layer(ell(9, 28, 8, 3), [], { w: 1 }); };
export const lionFace: Ic = (q) => { const m = rep(at(petal(14, 8), 0, -16), 0, 0, 14).join(' '); q.layer(m, [], { w: 1 }); const f = circ(0, 0, 17); q.layer(circ(0, 0, 22), [q.fill(circ(0, 0, 22), 'fur', 4, 25, 0.4)], { w: 1.1 }); q.layer(f, [], { w: 1.1 }); q.layer(circ(-7, -4, 2.5), [], { w: 0.9 }); q.layer(circ(7, -4, 2.5), [], { w: 0.9 }); q.layer(poly([[-4, 3], [4, 3], [0, 8]]), [], { w: 1 }); q.layer('M0 8 V12 M-8 12 Q0 18 8 12', [], { w: 1 }); q.layer(circ(-16, -16, 6), [], { w: 1 }); q.layer(circ(16, -16, 6), [], { w: 1 }); };
export const springbok: Ic = (q) => { const f = bz([[0, 28, 1], [-12, 6], [-14, -12], [0, -18], [14, -12], [12, 6]], 0.9); q.layer('M-8 -14 Q-20 -24 -14 -36 M8 -14 Q20 -24 14 -36', [], { w: 1.4 }); q.layer(bz([[-12, -14], [-30, -20], [-24, -10]], 1), [], { w: 1 }); q.layer(bz([[12, -14], [30, -20], [24, -10]], 1), [], { w: 1 }); q.layer(f, [q.raw('M0 -18 V10', 0.8), q.fill(f, 'hatch', 4, 80, 0.3)], { w: 1.1 }); q.layer(circ(-6, -6, 2), [], { w: 0.9 }); q.layer(circ(6, -6, 2), [], { w: 0.9 }); q.layer(ell(0, 22, 4, 3), [], { w: 1 }); };
export const elephantFace: Ic = (q) => { for (const sx of [-1, 1]) { const e = bz([[sx * 10, -16], [sx * 30, -24], [sx * 34, 0], [sx * 24, 16], [sx * 10, 8]]); q.layer(e, [q.fill(e, 'hatch', 4, 80, 0.4), q.nest(e, [0.7], 0.5)], { w: 1.1 }); } const f = bz([[0, -22], [14, -14], [14, 10], [8, 30], [0, 30], [-8, 30], [-14, 10], [-14, -14]]); q.layer(f, [q.fill(f, 'hatch', 3.5, 0, 0.35)], { w: 1.2 }); q.layer(circ(-7, -6, 2), [], { w: 0.9 }); q.layer(circ(7, -6, 2), [], { w: 0.9 }); };
export const baobab: Ic = (q) => { const t = bz([[-10, 28, 1], [-12, 6], [-6, -8], [-8, -14], [8, -14], [6, -8], [12, 6], [10, 28, 1]], 0.8); q.layer(t, [q.fill(t, 'hatch', 3.5, 90, 0.4)], { w: 1.1 }); const c = bz([[-26, -18], [-18, -30], [0, -34], [18, -30], [26, -18], [10, -12], [-10, -12]]); q.layer(c, [q.fill(c, 'scales', 5, 0, 0.45)], { w: 1.1 }); };
export const mask: Ic = (q) => { const d = bz([[0, -28], [14, -22], [16, 0], [8, 22], [0, 28], [-8, 22], [-16, 0], [-14, -22]]); q.layer(d, [q.fill(d, 'zig', 5, 0, 0.4)], { w: 1.2 }); q.layer(ell(-6, -8, 4, 2.5), [], { w: 1 }); q.layer(ell(6, -8, 4, 2.5), [], { w: 1 }); q.layer(poly([[0, -6], [3, 8], [-3, 8]]), [], { w: 1 }); q.layer(ell(0, 16, 5, 2), [], { w: 1 }); };
export const giraffe: Ic = (q) => { const n = poly([[-6, 30], [-4, -10], [4, -10], [6, 30]]); q.layer(n, [q.fill(n, 'rings', 2.4, 0, 0.5)], { w: 1.1 }); const h = bz([[-14, -14], [8, -22], [18, -14], [14, -6], [-6, -6]]); q.layer(h, [], { w: 1.1 }); q.layer('M-4 -22 V-30 M4 -22 V-30', [], { w: 1.2 }); q.layer(circ(-4, -30, 2), [], { w: 1 }); q.layer(circ(4, -30, 2), [], { w: 1 }); q.layer(circ(4, -14, 1.8), [], { w: 0.9 }); };
// ---- Holland
export const tulip: Ic = (q) => { q.layer('M0 30 V6', [], { w: 1.4 }); q.layer(at(leaf(20, 6), 0, 24, 1, -60), [], { w: 1 }); q.layer(at(leaf(18, 5), 0, 20, 1, -120), [], { w: 1 }); const d = bz([[-12, -6, 1], [-14, -20], [-6, -26, 1], [0, -16], [6, -26, 1], [14, -20], [12, -6, 1], [0, 8]], 0.8); q.layer(d, [q.raw('M0 -16 V6', 0.7), q.fill(d, 'hatch', 3.5, 70, 0.35)], { w: 1.1 }); };
export const windmill: Ic = (q) => { const t = poly([[-10, 28], [-6, -4], [6, -4], [10, 28]]); q.layer(t, [q.fill(t, 'bricks', 5, 3, 0.35)], { w: 1.1 }); q.layer(poly([[-8, -4], [0, -16], [8, -4]]), [], { w: 1 }); for (let k = 0; k < 4; k++) { const sail = turn('M0 -8 L0 -30 L10 -30 L10 -10Z', 0, -8, k * 90 + 20); q.layer(sail, [q.fill(sail, 'grid', 3.5, 0, 0.35)], { w: 0.9 }); } q.layer(circ(0, -8, 2.5), [], { w: 1 }); q.layer(`M-3 28 V20 A3 3 0 0 1 3 20 V28Z`, [], { w: 0.9 }); };
export const clog: Ic = (q) => { const d = bz([[-26, 10, 1], [-24, -4], [-14, -10], [-6, -22], [8, -22], [10, -6], [20, 0], [26, 8], [24, 14, 1]], 0.8); q.layer(d, [q.fill(d, 'hatch', 3.5, 20, 0.4), q.raw('M-6 -14 Q4 -10 10 -6', 0.7), q.nest(d, [0.001], 0.1)], { w: 1.2 }); q.layer(ell(2, -20, 8, 3), [], { w: 1 }); };
export const cheese: Ic = (q) => { const d = poly([[-26, 6], [0, -14], [26, 6], [26, 18], [-26, 18]]); q.layer(d, [q.rings([[-12, 12], [6, 10], [16, 13], [-2, 13]], 2.6, 0.8), q.raw('M-26 6 L26 6', 0.7), q.spots([[10, 12]], 1.4)], { w: 1.2 }); };
export const bike: Ic = (q) => { for (const x of [-18, 18]) q.layer(circ(x, 10, 12), [q.nest(circ(x, 10, 12), [0.8, 0.12], 0.5), q.raw(`M${x} 10 m-12 0 H${x + 12} M${x} -2 V22`, 0.4)], { w: 1 }); q.p.layer(null, [q.raw('M-18 10 L-4 -8 H10 M-4 -8 L0 10 H-18 M0 10 L10 -8 L18 10 M10 -8 L8 -16 H14 M-6 -10 H2', 1.4)]); };
export const houseSmall: Ic = (q) => { const w = R(-16, -4, 32, 28, 0); q.layer(w, [q.fill(w, 'bricks', 6, 3.5, 0.35), q.rings([[-7, 6], [7, 6]], 3, 0.6)], { w: 1.1 }); const r = poly([[-20, -4], [0, -22], [20, -4]]); q.layer(r, [q.fill(r, 'shingles', 5, 4, 0.4)], { w: 1.1 }); q.layer('M-3 24 V12 H3 V24Z', [], { w: 0.9 }); };
export const canalBoat: Ic = (q) => { const h = bz([[-28, 4, 1], [-20, 20], [20, 20], [28, 4, 1]], 0.7); q.layer(h, [q.fill(h, 'hatch', 3.5, 90, 0.4)], { w: 1.1 }); q.layer(R(-10, -10, 20, 14, 2), [q.rings([[-4, -3], [4, -3]], 2.2, 0.6)], { w: 1 }); };
export const flagH = (c: number): Ic => (q) => { q.layer(R(-26, -16, 52, 32, 1), [q.raw('M-26 -5 H26 M-26 5 H26', 1)], { w: 1.1 }); void c; };
// ---- Japan
export const fujiIc: Ic = (q) => { const d = poly([[-30, 24], [-8, -18], [8, -18], [30, 24]]); q.layer(d, [q.fill(d, 'hatch', 4, 70, 0.4)], { w: 1.1 }); q.layer(poly([[-8, -18], [8, -18], [12, -10], [6, -12], [0, -8], [-6, -12], [-12, -10]]), [q.spots([[-3, -14], [3, -14]], 0.9)], { w: 1 }); };
export const torii: Ic = (q) => { q.layer(R(-18, -4, 6, 32, 0), [], { w: 1.1 }); q.layer(R(12, -4, 6, 32, 0), [], { w: 1.1 }); q.layer(R(-26, -18, 52, 6, 2), [q.fill(R(-26, -18, 52, 6, 2), 'hatch', 3, 90, 0.4)], { w: 1.1 }); q.layer(R(-20, -8, 40, 5, 1), [], { w: 1 }); };
export const fan: Ic = (q) => { const d = `M0 20 L-26 -8 A36 36 0 0 1 26 -8Z`; q.layer(d, [q.raw(rep('M0 20 L-26 -8', 0, 20, 1).join(''), 0.1), q.raw('M0 20 L-13 -14 M0 20 L0 -16 M0 20 L13 -14 M0 20 L-22 -8 M0 20 L22 -8', 0.7), q.fill(d, 'lotus', 8, 0, 0.35)], { w: 1.1 }); };
export const sushi: Ic = (q) => { const r = ell(0, 6, 22, 10); q.layer(r, [q.fill(r, 'dots', 4, 0.9)], { w: 1.1 }); const f = bz([[-22, 0], [-8, -10], [14, -10], [22, 0], [14, 4], [-14, 4]]); q.layer(f, [q.raw('M-12 -6 L-8 2 M-4 -8 L0 3 M4 -8 L8 3', 0.7)], { w: 1.1 }); };
export const lantern: Ic = (q) => { const d = ell(0, 0, 14, 20); q.layer(d, [q.raw('M-14 0 H14 M-12 -10 H12 M-12 10 H12', 0.7), q.fill(d, 'hatch', 3.5, 90, 0.3)], { w: 1.1 }); q.layer(R(-6, -26, 12, 6, 1), [], { w: 1 }); q.layer(R(-6, 20, 12, 5, 1), [], { w: 1 }); q.layer('M0 25 V34 M-3 34 H3', [], { w: 1 }); };
export const sakura: Ic = (q) => { q.layer(rep(at(bz([[0, 0, 1], [8, -8], [4, -18], [0, -15, 1], [-4, -18], [-8, -8]], 0.8), 0, 0), 0, 0, 5).join(' ') && rep(bz([[0, 0, 1], [8, -8], [4, -18], [0, -15, 1], [-4, -18], [-8, -8]], 0.8), 0, 0, 5).join(' '), [], { w: 1 }); q.layer(circ(0, 0, 4), [q.spots([[0, 0]], 1.2)], { w: 0.9 }); };
export const teapotIc: Ic = (q) => { const b = bz([[-16, 0], [-14, -14], [0, -18], [14, -14], [16, 0], [10, 14], [-10, 14]]); q.layer(b, [q.fill(b, 'lotus', 7, 0, 0.35)], { w: 1.1 }); q.layer(poly([[-6, -18], [0, -26], [6, -18]]), [], { w: 1 }); q.layer('M16 -6 L28 -12 L26 -8 L16 2', [], { w: 1 }); q.layer('M-16 -6 Q-30 -4 -28 6 Q-26 10 -14 8', [], { w: 1 }); };
export const bonsai: Ic = (q) => { q.layer(R(-14, 16, 28, 10, 2), [q.fill(R(-14, 16, 28, 10, 2), 'hatch', 3, 90, 0.35)], { w: 1.1 }); q.layer(bz([[-2, 16, 1], [0, 4], [6, -4], [0, -10], [3, -14], [-3, -14], [-6, -6], [-4, 4]], 0.8), [], { w: 1 }); for (const [x, y, r] of [[-12, -12, 9], [10, -14, 10], [0, -24, 9]] as Array<[number, number, number]>) q.layer(circ(x, y, r), [q.fill(circ(x, y, r), 'scales', 3.2, 0, 0.4)], { w: 1 }); };
// ---- Canada
export const moose: Ic = (q) => { const f = bz([[0, 28, 1], [-12, 6], [-12, -10], [0, -14], [12, -10], [12, 6]], 0.9); q.layer(f, [q.fill(f, 'hatch', 3.5, 80, 0.35)], { w: 1.1 }); for (const sx of [-1, 1]) { q.layer(`M${sx * 10} -12 Q${sx * 28} -14 ${sx * 30} -28 M${sx * 22} -16 L${sx * 24} -26 M${sx * 26} -20 L${sx * 34} -22 M${sx * 18} -14 L${sx * 18} -24`, [], { w: 1.2 }); q.layer(ell(sx * 14, -10, 6, 3, sx * 25), [], { w: 1 }); } q.layer(circ(-5, -4, 2), [], { w: 0.9 }); q.layer(circ(5, -4, 2), [], { w: 0.9 }); q.layer(ell(0, 22, 7, 4), [], { w: 1 }); };
export const puck: Ic = (q) => { q.layer(ell(0, 6, 22, 8), [], { w: 1.1 }); q.layer('M-22 6 V-2 A22 8 0 0 1 22 -2 V6', [], { w: 1.1 }); q.layer(ell(0, -2, 22, 8), [q.nest(ell(0, -2, 22, 8), [0.7], 0.6)], { w: 1.1 }); q.layer(poly([[-26, 20], [-4, -26], [0, -24], [-20, 22]]), [], { w: 1 }); };
export const canoe: Ic = (q) => { const h = bz([[-30, 0, 1], [-14, 12], [14, 12], [30, 0, 1], [14, -4], [-14, -4]], 0.8); q.layer(h, [q.fill(h, 'hatch', 3.5, 80, 0.35)], { w: 1.1 }); q.layer(ell(0, -4, 8, 4), [], { w: 1 }); q.layer(poly([[-4, -14], [-14, -26], [-8, -28]]), [], { w: 1 }); };
export const maplesyrup: Ic = (q) => { const d = bz([[-14, 26, 1], [-18, -4], [-8, -18], [8, -18], [18, -4], [14, 26, 1]], 0.8); q.layer(d, [q.fill(d, 'hatch', 3.5, 0, 0.35)], { w: 1.1 }); q.layer(R(-6, -28, 12, 10, 2), [], { w: 1 }); q.layer(leafMapleMini(), [], { w: 1 }); function leafMapleMini(): string { return poly([[0, -8], [4, -2], [10, -4], [6, 4], [0, 14], [-6, 4], [-10, -4], [-4, -2]]); } };
export const beaver: Ic = (q) => { const b = ell(-4, 4, 20, 14); q.layer(b, [q.fill(b, 'fur', 4, 25, 0.4)], { w: 1.1 }); const t = ell(24, 12, 12, 5, 20); q.layer(t, [q.fill(t, 'diamonds', 4, 0, 0.4)], { w: 1.1 }); q.layer(circ(-18, -6, 10), [], { w: 1.1 }); q.layer(circ(-22, -14, 4), [], { w: 1 }); q.layer(circ(-14, -14, 4), [], { w: 1 }); q.layer(circ(-22, -8, 1.8), [], { w: 0.9 }); q.layer(R(-26, -2, 5, 6, 1), [], { w: 0.9 }); };
// ---- Great Britain
export const busIc: Ic = (q) => { const d = R(-28, -18, 56, 34, 4); q.layer(d, [q.raw('M-28 0 H28', 1), q.fill(R(-28, 6, 56, 6, 0), 'hatch', 3, 45, 0.4)], { w: 1.2 }); q.p.layer(null, [{ d: q.L('M-24 -14 H24 V-4 H-24Z M-12 -14 V-4 M0 -14 V-4 M12 -14 V-4'), w: 0.8 }]); q.layer(circ(-16, 18, 6), [q.nest(circ(-16, 18, 6), [0.5], 0.6)], { w: 1.1 }); q.layer(circ(16, 18, 6), [q.nest(circ(16, 18, 6), [0.5], 0.6)], { w: 1.1 }); };
export const bigBen: Ic = (q) => { const b = R(-8, -4, 16, 34, 0); q.layer(b, [q.fill(b, 'bricks', 4, 3, 0.35)], { w: 1.1 }); q.layer(R(-10, -22, 20, 18, 1), [q.nest(R(-10, -22, 20, 18, 1), [0.7], 0.6)], { w: 1.1 }); q.layer(circ(0, -13, 6), [q.raw('M0 -13 V-17 M0 -13 L3 -11', 0.8)], { w: 1 }); q.layer(poly([[-10, -22], [0, -36], [10, -22]]), [q.fill(poly([[-10, -22], [0, -36], [10, -22]]), 'hatch', 3, 70, 0.4)], { w: 1.1 }); };
export const unionFlag: Ic = (q) => { q.layer(R(-26, -16, 52, 32, 0), [q.raw('M-26 -16 L26 16 M26 -16 L-26 16 M0 -16 V16 M-26 0 H26', 1.2), q.raw('M-3 -16 V16 M3 -16 V16 M-26 -3 H26 M-26 3 H26', 0.6)], { w: 1.1 }); };
export const phoneBox: Ic = (q) => { const d = R(-12, -26, 24, 54, 2); q.layer(d, [q.fill(R(-9, -22, 18, 36, 0), 'grid', 6, 0, 0.5), q.raw('M-9 14 H9', 0.8)], { w: 1.2 }); q.layer(bz([[-12, -26, 1], [-10, -32], [10, -32], [12, -26, 1]], 0.4), [], { w: 1 }); };
export const guard: Ic = (q) => { const h = bz([[-14, 10, 1], [-18, -12], [-8, -30], [8, -30], [18, -12], [14, 10, 1]], 0.8); q.layer(h, [q.fill(h, 'fur', 4, 20, 0.4)], { w: 1.1 }); q.layer(R(-14, 10, 28, 6, 2), [], { w: 1 }); q.layer(R(-8, 16, 16, 10, 2), [q.spots([[0, 21]], 1.2)], { w: 1 }); };
export const rose: Ic = (q) => { const o = rep(petal(16, 9), 0, 0, 5).join(' '); q.layer(o, [], { w: 1 }); q.layer(circ(0, 0, 8), [q.nest(circ(0, 0, 8), [0.6, 0.3], 0.6)], { w: 1 }); };
export const fishChips: Ic = (q) => { const c = poly([[-18, -4], [18, -4], [14, 24], [-14, 24]]); q.layer(c, [q.fill(c, 'hatch', 3.5, 45, 0.4)], { w: 1.1 }); for (let k = 0; k < 5; k++) q.layer(turn(R(-3, -18, 6, 18, 1), 0, -4, -30 + k * 15), [], { w: 0.9 }); };
// ---- Paris
export const eiffel: Ic = (q) => { const t = poly([[-14, 30], [-4, -4], [-2, -26], [0, -34], [2, -26], [4, -4], [14, 30]]); q.layer(t, [q.raw('M-9 14 H9 M-5 0 H5 M-3 -12 H3', 0.8), q.raw('M-14 30 Q0 8 14 30', 0.8), q.fill(t, 'cross', 4, 0, 0.35)], { w: 1.2 }); q.layer(R(-7, 12, 14, 3, 0), [], { w: 0.9 }); };
export const croissant: Ic = (q) => { const d = 'M-30 12 Q-26 -24 0 -26 Q26 -24 30 12 Q20 6 14 -4 Q0 -10 -14 -4 Q-20 6 -30 12Z'; q.layer(d, [q.raw('M-20 4 Q-18 -14 -8 -22 M-8 -2 Q-6 -12 -2 -24 M8 -2 Q6 -12 2 -24 M20 4 Q18 -14 8 -22', 0.8), q.fill(d, 'hatch', 3, 80, 0.3)], { w: 1.2 }); };
export const baguette: Ic = (q) => { const d = turn(bz([[-30, 0, 1], [-26, -6], [26, -6], [30, 0, 1], [26, 6], [-26, 6]], 0.7), 0, 0, -20); q.layer(d, [q.raw(turn('M-20 -6 L-16 6 M-8 -6 L-4 6 M4 -6 L8 6 M16 -6 L20 6', 0, 0, -20), 0.8)], { w: 1.1 }); };
export const beret: Ic = (q) => { const d = bz([[-26, 8], [-22, -8], [-6, -16], [14, -14], [26, 0], [20, 12], [-6, 14]]); q.layer(d, [q.nest(d, [0.7, 0.4], 0.6), q.raw('M0 -14 V-22', 1)], { w: 1.1 }); };
export const macaron: Ic = (q) => { for (const y of [-6, 8]) q.layer(bz([[-18, y, 1], [-18, y - 8], [0, y - 12], [18, y - 8], [18, y, 1], [0, y + 4]], 0.8), [q.fill(R(-18, y - 12, 36, 16, 0), 'dots', 4, 0.8)], { w: 1.1 }); q.layer(R(-17, -2, 34, 5, 2), [q.raw('M-12 0 V2 M-4 0 V2 M4 0 V2 M12 0 V2', 0.8)], { w: 1 }); };
export const arcTriomphe: Ic = (q) => { const d = R(-26, -12, 52, 40, 0); q.layer(d, [q.fill(d, 'bricks', 7, 4, 0.35)], { w: 1.2 }); q.layer(`M-8 28 V8 A8 8 0 0 1 8 8 V28Z`, [], { w: 1.1 }); q.layer(R(-28, -20, 56, 8, 0), [q.raw('M-22 -14 H22', 0.6)], { w: 1.1 }); };
export const wineGlass: Ic = (q) => { const g = bz([[-14, -24, 1], [-16, -6], [-6, 6], [0, 8], [6, 6], [16, -6], [14, -24, 1]], 0.8); q.layer(g, [q.raw('M-15 -12 Q0 -6 15 -12', 0.8), q.fill(bz([[-15, -12], [-14, -6], [-6, 6], [0, 8], [6, 6], [14, -6], [15, -12]]), 'hatch', 3, 60, 0.35)], { w: 1.1 }); q.layer(R(-1.5, 8, 3, 16, 0), [], { w: 1 }); q.layer(ell(0, 26, 12, 3), [], { w: 1 }); };
export const notre: Ic = (q) => { for (const x of [-18, 8]) { const t = R(x, -24, 14, 52, 0); q.layer(t, [q.fill(t, 'bricks', 5, 3, 0.35), q.raw(`M${x + 3} -14 V-4 M${x + 11} -14 V-4`, 0.8)], { w: 1.1 }); } q.layer(R(-4, 4, 12, 24, 0), [], { w: 1 }); q.layer(circ(1, -6, 6), [q.nest(circ(1, -6, 6), [0.5], 0.5)], { w: 1 }); };
export const cafe: Ic = (q) => { q.layer(ell(0, -6, 20, 5), [], { w: 1 }); q.layer(R(-20, -6, 40, 6, 0), [q.fill(R(-20, -6, 40, 6, 0), 'hatch', 3, 70, 0.4)], { w: 1 }); q.layer(R(-1.5, 0, 3, 24, 0), [], { w: 1 }); q.layer(ell(0, 26, 12, 3), [], { w: 1 }); };
// ---- USA
export const usFlag: Ic = (q) => { q.layer(R(-28, -18, 56, 36, 0), [q.raw('M-28 -12 H28 M-28 -6 H28 M-28 0 H28 M-28 6 H28 M-28 12 H28', 0.9)], { w: 1.1 }); q.layer(R(-28, -18, 24, 20, 0), [q.spots([[-24, -14], [-18, -14], [-12, -14], [-8, -14], [-21, -8], [-15, -8], [-9, -8], [-24, -2], [-18, -2], [-12, -2], [-8, -2]], 1.2)], { w: 1.1 }); };
export const liberty: Ic = (q) => { const c = poly([[-10, -10], [10, -10], [8, -22], [0, -34], [-8, -22]]); q.layer(R(-10, -4, 20, 30, 2), [q.fill(R(-10, -4, 20, 30, 2), 'hatch', 3.5, 90, 0.4)], { w: 1.1 }); q.layer(circ(0, -14, 9), [], { w: 1.1 }); for (let k = 0; k < 7; k++) q.layer(turn(poly([[-1.5, -22], [0, -32], [1.5, -22]]), 0, -14, -90 + k * 30 - 90 + 0), [], { w: 0.8 }); void c; q.layer('M10 4 L22 -14', [], { w: 1.4 }); q.layer(bz([[18, -16], [22, -28], [26, -16]], 1), [], { w: 1 }); q.layer(R(-14, 26, 28, 6, 1), [], { w: 1 }); };
export const cowboyHat: Ic = (q) => { const b = bz([[-30, 8, 1], [-18, 14], [0, 10], [18, 14], [30, 8, 1], [20, 0], [-20, 0]], 0.8); q.layer(b, [q.fill(b, 'hatch', 3, 80, 0.35)], { w: 1.1 }); const c = bz([[-14, 2, 1], [-16, -14], [-6, -20], [0, -14], [6, -20], [16, -14], [14, 2, 1]], 0.8); q.layer(c, [q.raw('M-14 -4 H14', 0.9), q.fill(c, 'hatch', 3.5, 90, 0.3)], { w: 1.1 }); };
export const burger: Ic = (q) => { const t = bz([[-22, -4, 1], [-20, -16], [0, -22], [20, -16], [22, -4, 1]], 0.8); q.layer(t, [q.spots([[-8, -14], [0, -17], [8, -14], [-2, -10], [10, -8], [-12, -8]], 1.1)], { w: 1.1 }); q.layer(R(-24, -4, 48, 6, 3), [], { w: 1 }); q.layer('M-22 2 Q-14 8 -6 2 Q2 8 10 2 Q18 8 22 2 V6 H-22Z', [], { w: 1 }); q.layer(R(-22, 6, 44, 6, 3), [q.fill(R(-22, 6, 44, 6, 3), 'hatch', 3, 60, 0.35)], { w: 1 }); q.layer(bz([[-22, 12, 1], [-20, 20], [0, 22], [20, 20], [22, 12, 1]], 0.8), [], { w: 1.1 }); };
export const baseball: Ic = (q) => { q.layer(circ(-6, 6, 15), [q.raw('M-16 -4 Q-8 4 -16 16 M4 -4 Q-4 4 4 16', 0.8), q.fill(circ(-6, 6, 15), 'hatch', 3, 80, 0.2)], { w: 1.1 }); const b = poly([[8, -28], [12, -26], [2, 10], [-2, 8]]); q.layer(b, [], { w: 1.1 }); };
export const skyscraper: Ic = (q) => { const d = R(-12, -26, 24, 56, 0); q.layer(d, [q.fill(d, 'grid', 6, 0, 0.5)], { w: 1.2 }); q.layer(R(-8, -34, 16, 8, 0), [], { w: 1.1 }); q.layer('M0 -34 V-42', [], { w: 1.2 }); };
export const cactusIc: Ic = (q) => { const c = bz([[-6, 30, 1], [-7, 0], [0, -18], [7, 0], [6, 30, 1]], 0.8); q.layer(c, [q.raw('M0 28 V-16 M-3 28 V-10 M3 28 V-10', 0.6)], { w: 1.1 }); q.layer(bz([[-6, 10], [-18, 10], [-18, -6], [-12, -6], [-12, 4], [-6, 4]]), [], { w: 1 }); q.layer(bz([[6, 14], [18, 14], [18, 0], [12, 0], [12, 8], [6, 8]]), [], { w: 1 }); };
export const hotdog: Ic = (q) => { const b = turn(bz([[-28, 0, 1], [-24, -10], [24, -10], [28, 0, 1], [24, 10], [-24, 10]], 0.8), 0, 0, -15); q.layer(b, [], { w: 1.1 }); const s = turn(R(-32, -4, 64, 8, 4), 0, 0, -15); q.layer(s, [q.raw(turn('M-20 -2 L-16 2 M-8 -2 L-4 2 M4 -2 L8 2 M16 -2 L20 2', 0, 0, -15), 0.7)], { w: 1.1 }); };
export const route66: Ic = (q) => { const d = poly([[-14, -24], [14, -24], [18, -10], [14, 10], [0, 22], [-14, 10], [-18, -10]]); q.layer(d, [q.nest(d, [0.8], 0.6), q.raw('M-8 -12 L-4 -12 L-4 0 L-8 0Z M2 -12 H8 V-6 H2Z M2 -4 H8 V2 H2Z', 0.8)], { w: 1.1 }); };

// ---- block letters (a letter is an outline and perhaps holes, in a box of 5 × 7)
const LET: Record<string, number[][][]> = {
  A: [[[0, 7], [1.8, 0], [3.2, 0], [5, 7], [3.5, 7], [3.2, 5.6], [1.8, 5.6], [1.5, 7]], [[2.2, 4.4], [2.8, 4.4], [2.5, 2.4]]],
  B: [[[0, 0], [4, 0], [5, 1], [5, 2.8], [4.4, 3.5], [5, 4.2], [5, 6], [4, 7], [0, 7]], [[1.5, 1.4], [3.4, 1.4], [3.5, 1.6], [3.5, 2.6], [3.4, 2.8], [1.5, 2.8]], [[1.5, 4.2], [3.4, 4.2], [3.5, 4.4], [3.5, 5.4], [3.4, 5.6], [1.5, 5.6]]],
  C: [[[1.2, 0], [3.8, 0], [5, 1.2], [5, 2.4], [3.5, 2.4], [3.4, 1.5], [1.6, 1.5], [1.5, 2], [1.5, 5], [1.6, 5.5], [3.4, 5.5], [3.5, 4.6], [5, 4.6], [5, 5.8], [3.8, 7], [1.2, 7], [0, 5.8], [0, 1.2]]],
  D: [[[0, 0], [3.6, 0], [5, 1.4], [5, 5.6], [3.6, 7], [0, 7]], [[1.5, 1.4], [3.2, 1.4], [3.5, 1.8], [3.5, 5.2], [3.2, 5.6], [1.5, 5.6]]],
  E: [[[0, 0], [5, 0], [5, 1.4], [1.5, 1.4], [1.5, 2.8], [4.2, 2.8], [4.2, 4.2], [1.5, 4.2], [1.5, 5.6], [5, 5.6], [5, 7], [0, 7]]],
  F: [[[0, 0], [5, 0], [5, 1.4], [1.5, 1.4], [1.5, 2.9], [4.2, 2.9], [4.2, 4.3], [1.5, 4.3], [1.5, 7], [0, 7]]],
  G: [[[1.2, 0], [3.8, 0], [5, 1.2], [5, 2.2], [3.5, 2.2], [3.4, 1.5], [1.6, 1.5], [1.5, 2], [1.5, 5], [1.6, 5.5], [3.4, 5.5], [3.5, 4.4], [2.6, 4.4], [2.6, 3.1], [5, 3.1], [5, 5.8], [3.8, 7], [1.2, 7], [0, 5.8], [0, 1.2]]],
  H: [[[0, 0], [1.5, 0], [1.5, 2.9], [3.5, 2.9], [3.5, 0], [5, 0], [5, 7], [3.5, 7], [3.5, 4.3], [1.5, 4.3], [1.5, 7], [0, 7]]],
  I: [[[0.5, 0], [4.5, 0], [4.5, 1.3], [3.2, 1.3], [3.2, 5.7], [4.5, 5.7], [4.5, 7], [0.5, 7], [0.5, 5.7], [1.8, 5.7], [1.8, 1.3], [0.5, 1.3]]],
  J: [[[2.4, 0], [5, 0], [5, 5.8], [4, 7], [1, 7], [0, 5.8], [0, 4.4], [1.5, 4.4], [1.5, 5.3], [1.7, 5.6], [3.3, 5.6], [3.5, 5.3], [3.5, 1.4], [2.4, 1.4]]],
  K: [[[0, 0], [1.5, 0], [1.5, 2.9], [3.4, 0], [5, 0], [2.9, 3.4], [5, 7], [3.3, 7], [1.5, 4.2], [1.5, 7], [0, 7]]],
  L: [[[0, 0], [1.5, 0], [1.5, 5.6], [5, 5.6], [5, 7], [0, 7]]],
  M: [[[0, 7], [0, 0], [1.5, 0], [2.5, 3.6], [3.5, 0], [5, 0], [5, 7], [3.6, 7], [3.6, 3.4], [2.9, 5.6], [2.1, 5.6], [1.4, 3.4], [1.4, 7]]],
  N: [[[0, 0], [1.5, 0], [3.5, 4.2], [3.5, 0], [5, 0], [5, 7], [3.5, 7], [1.5, 2.8], [1.5, 7], [0, 7]]],
  O: [[[1.2, 0], [3.8, 0], [5, 1.2], [5, 5.8], [3.8, 7], [1.2, 7], [0, 5.8], [0, 1.2]], [[1.7, 1.4], [3.3, 1.4], [3.5, 1.8], [3.5, 5.2], [3.3, 5.6], [1.7, 5.6], [1.5, 5.2], [1.5, 1.8]]],
  P: [[[0, 0], [4, 0], [5, 1], [5, 3.4], [4, 4.4], [1.5, 4.4], [1.5, 7], [0, 7]], [[1.5, 1.4], [3.4, 1.4], [3.5, 1.6], [3.5, 3], [3.4, 3.1], [1.5, 3.1]]],
  R: [[[0, 0], [4, 0], [5, 1], [5, 3], [4.2, 3.8], [5, 4.6], [5, 7], [3.5, 7], [3.5, 5], [3.2, 4.4], [1.5, 4.4], [1.5, 7], [0, 7]], [[1.5, 1.4], [3.4, 1.4], [3.5, 1.6], [3.5, 2.8], [3.4, 3], [1.5, 3]]],
  S: [[[1, 0], [5, 0], [5, 1.4], [1.5, 1.4], [1.5, 2.7], [4, 2.7], [5, 3.7], [5, 5.9], [4, 7], [0, 7], [0, 5.6], [3.5, 5.6], [3.5, 4.3], [1, 4.3], [0, 3.3], [0, 1]]],
  T: [[[0, 0], [5, 0], [5, 1.4], [3.2, 1.4], [3.2, 7], [1.8, 7], [1.8, 1.4], [0, 1.4]]],
  U: [[[0, 0], [1.5, 0], [1.5, 5], [2, 5.6], [3, 5.6], [3.5, 5], [3.5, 0], [5, 0], [5, 5.4], [4, 7], [1, 7], [0, 5.4]]],
  V: [[[0, 0], [1.6, 0], [2.5, 4.8], [3.4, 0], [5, 0], [3.3, 7], [1.7, 7]]],
  W: [[[0, 0], [1.4, 0], [1.4, 3.6], [2.1, 1.4], [2.9, 1.4], [3.6, 3.6], [3.6, 0], [5, 0], [5, 7], [3.5, 7], [2.5, 3.4], [1.5, 7], [0, 7]]],
  Y: [[[0, 0], [1.7, 0], [2.5, 2.8], [3.3, 0], [5, 0], [3.2, 4.2], [3.2, 7], [1.8, 7], [1.8, 4.2]]],
};
/** A line of block letters, left edge x, top y, letter height h; returns the width. Letters get a pattern. */
export function title(p: Pic, text: string, x: number, y: number, h: number, kind = 'hatch'): number {
  const k = h / 7;
  let cx = x;
  let n = 0;
  for (const ch of text) {
    if (ch === ' ') { cx += 3 * k; continue; }
    const g = LET[ch];
    if (!g) continue;
    const outs = g.map((pts) => poly(pts.map(([a, b]) => [cx + a * k, y + b * k] as [number, number])));
    const body = outs[0];
    const holes = outs.slice(1);
    // a shadow behind the letter, then the letter with a pattern of its own, then the holes
    const sh = g.map((pts) => poly(pts.map(([a, b]) => [cx + a * k + 0.55 * k, y + b * k + 0.55 * k] as [number, number])))[0];
    p.layer(sh, [], { w: 1 });
    const kinds = [kind, 'dots', 'zig', 'cross', 'waves', 'chevron'];
    const pat = kinds[n++ % kinds.length];
    p.layer(body, [fill(body, pat as never, pat === 'dots' ? 3.6 : 3.4, 60, 0.4), nest(body, [0.0001], 0.1)].slice(0, 1), { w: 1.7 });
    for (const h of holes) p.layer(h, [], { w: 1.3 });
    cx += 6.3 * k;
  }
  return cx - x;
}
export const titleWidth = (text: string, h: number): number => {
  let w = 0;
  for (const ch of text) w += ch === ' ' ? 3 : 6.3;
  return (w - 1.3) * (h / 7);
};

/** A page full of a country's things: a title in block letters in the middle and icons round it. */
export function collage(p: Pic, lines: string[], icons: Ic[], seed = 1, hLetter = 40): void {
  const r = (() => { let a = seed * 9301 + 49297; return () => ((a = (a * 9301 + 49297) % 233280) / 233280); })();
  const lh = hLetter;
  const total = lines.length * lh + (lines.length - 1) * 10;
  const ty = 200 - total / 2;
  const boxes: Array<[number, number, number, number]> = [];
  lines.forEach((t, i) => {
    const w = titleWidth(t, lh);
    const x = 200 - w / 2;
    const y = ty + i * (lh + 10);
    title(p, t, x, y, lh, i % 2 ? 'dots' : 'hatch');
    boxes.push([x - 14, y - 14, x + w + 14, y + lh + 14]);
  });
  const pts: Array<[number, number, number]> = [];
  const cell = 76;
  let k = 0;
  const nIc = icons.length;
  for (let gy = 0; gy < 5; gy++) {
    for (let gx = 0; gx < 5; gx++) {
      const x = 40 + gx * 80 + (r() - 0.5) * 20 + (gy % 2 ? 20 : -10);
      const y = 40 + gy * 80 + (r() - 0.5) * 20;
      if (x < 22 || x > 380 || y < 22 || y > 380) continue;
      if (boxes.some(([a, b, c, d]) => x > a - 16 && x < c + 16 && y > b - 16 && y < d + 16)) continue;
      pts.push([x, y, 1.2 + r() * 0.3]);
    }
  }
  void cell;
  for (const [x, y, s] of pts) {
    const ic = icons[k % nIc];
    k++;
    ic(new Q(p, x, y, s, (r() - 0.5) * 24));
  }
  // small fillers in the gaps
  const fill2: Ic[] = [starIc, heart];
  for (let m = 0; m < 40; m++) {
    const x = 16 + r() * 368; const y = 16 + r() * 368;
    if (boxes.some(([a, b, c, d]) => x > a - 10 && x < c + 10 && y > b - 10 && y < d + 10)) continue;
    if (pts.some(([px, py]) => Math.hypot(px - x, py - y) < 52)) continue;
    fill2[m % 2](new Q(p, x, y, 0.28 + r() * 0.12, (r() - 0.5) * 40));
  }
}
// ---- Christmas
export const bell: Ic = (q) => { const d = bz([[-4, -24, 1], [-18, -8], [-22, 14], [-26, 20, 1], [26, 20, 1], [22, 14], [18, -8], [4, -24, 1]], 0.7); q.layer(d, [q.raw('M-20 8 Q0 14 20 8', 0.8), q.fill(d, 'hatch', 3.5, 80, 0.35)], { w: 1.2 }); q.layer(circ(0, 25, 4), [], { w: 1 }); q.layer(circ(0, -27, 3), [], { w: 1 }); };
export const candy: Ic = (q) => { q.layer('M8 28 V-10 A14 14 0 0 0 -20 -10 V-6', [], { w: 7 }); const d = 'M-2 28 H8 V-8 A8 8 0 0 0 -8 -8 V-4 H-14 V-8 A14 14 0 0 1 14 -8 V28Z'; void d; q.layer(poly([[2, 28], [14, 28], [14, -8], [-14, -8], [-14, -4], [2, -4]]), [q.fill(poly([[-14, -8], [14, -8], [14, 28], [2, 28], [2, -4], [-14, -4]]), 'stripes', 7, 20, 0.5)], { w: 1.2 }); };
export const ginger: Ic = (q) => { const d = bz([[0, -28], [10, -26], [12, -16], [6, -10], [20, -12], [28, -6], [24, 2], [12, 2], [14, 10], [20, 26], [8, 28], [0, 14], [-8, 28], [-20, 26], [-14, 10], [-12, 2], [-24, 2], [-28, -6], [-20, -12], [-6, -10], [-12, -16], [-10, -26]], 0.8); q.layer(d, [q.spots([[-4, -20], [4, -20], [0, -2], [0, 6]], 1.6), q.raw('M-5 -14 Q0 -10 5 -14 M-22 -4 q4 3 8 0 M14 -4 q4 3 8 0 M-14 22 q4 3 8 0 M6 22 q4 3 8 0', 0.8)], { w: 1.2 }); };
export const sock: Ic = (q) => { const d = bz([[-10, -26, 1], [12, -26, 1], [12, 4], [26, 18], [22, 28], [4, 24], [-10, 8]], 0.8); q.layer(d, [q.fill(d, 'chevron', 5, 0, 0.4)], { w: 1.2 }); q.layer(rr(-12, -32, 26, 10, 3), [q.fill(rr(-12, -32, 26, 10, 3), 'hatch', 3, 80, 0.4)], { w: 1.1 }); };
export const wreath: Ic = (q) => { q.layer(rep(at(leaf(18, 6), 0, -22, 1, 90), 0, 0, 14).join(' '), [], { w: 1 }); q.layer(circ(0, 0, 22), [q.nest(circ(0, 0, 22), [0.6], 0.6)], { w: 1.1, hide: false }); q.layer(poly([[-8, 22], [0, 26], [8, 22], [10, 32], [0, 28], [-10, 32]]), [], { w: 1.1 }); q.layer(null, [q.spots([[-14, -16], [16, -10], [-4, 20], [18, 12]], 2.2)]); };
export const present: Ic = (q) => { q.layer(R(-24, -6, 48, 32, 1), [q.raw('M0 -6 V26', 1.2), q.fill(R(-24, -6, 48, 32, 1), 'dots', 6, 1.0)], { w: 1.2 }); q.layer(R(-27, -16, 54, 12, 2), [q.raw('M0 -16 V-4', 1.2)], { w: 1.2 }); q.layer(bz([[0, -16, 1], [-16, -34], [-24, -22], [0, -16]], 0.8), [], { w: 1 }); q.layer(bz([[0, -16, 1], [16, -34], [24, -22], [0, -16]], 0.8), [], { w: 1 }); };
export const candle: Ic = (q) => { q.layer(R(-8, -6, 16, 34, 1), [q.raw('M-8 4 Q-4 10 0 4 Q4 10 8 4', 0.8)], { w: 1.2 }); q.layer(bz([[0, -8, 1], [-8, -18], [0, -32], [8, -18]], 0.8), [q.nest(bz([[0, -8], [-8, -18], [0, -32], [8, -18]]), [0.5], 0.6)], { w: 1.1 }); q.layer(ell(0, 30, 18, 4), [], { w: 1.1 }); };
export const reindeer: Ic = (q) => moose(q);
export const snowman: Ic = (q) => { q.layer(circ(0, 14, 16), [q.spots([[0, 8], [0, 16], [0, 24]], 1.6)], { w: 1.2 }); q.layer(circ(0, -10, 11), [q.spots([[-4, -13], [4, -13]], 1.4)], { w: 1.1 }); q.layer(poly([[0, -9], [10, -7], [0, -5]]), [], { w: 1 }); q.layer(R(-10, -24, 20, 6, 1), [], { w: 1 }); q.layer(R(-7, -34, 14, 11, 1), [q.fill(R(-7, -34, 14, 11, 1), 'hatch', 3, 80, 0.4)], { w: 1.1 }); q.layer('M-14 4 L-30 -6 M14 4 L30 -6', [], { w: 1.4 }); };
