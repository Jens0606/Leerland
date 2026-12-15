// Trees, shrubs, grass and rocks with some body to them: crowns built of leafy masses that are lit from the upper left,
// shaded below, with leaf flecks and a rim of light; trunks with bark and roots; rocks with facets, cracks and moss.
// Everything here is drawn once into a cached picture (see sprites.ts), so the strokes are not counted.
import { type Ctx, type Pt, ball, blob, curve, hash, oval, poly, shade, shadowAt, stroke, taper } from './kit';

/** A leafy mass: a scalloped, rounded cluster, dark underneath, lit up left, flecked with leaves. `sy` squashes it. */
export function leafMass(ctx: Ctx, x: number, y: number, r: number, green: string, seed: number, sy = 0.9): void {
  const dark = shade(green, 0.55);
  const under = shade(green, 0.72);
  const mid = shade(green, 0.95);
  const lit = shade(green, 1.3);
  const hi = shade(green, 1.58);
  const R = (n: number) => hash(seed, n, 77);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, sy);
  const lobes = 9 + Math.floor(r / 9);
  const lob = (col: string, dx: number, dy: number, k: number, only?: (a: number) => boolean): void => {
    for (let i = 0; i < lobes; i++) {
      const a = (i / lobes) * Math.PI * 2 + R(i) * 0.5;
      if (only && !only(a)) continue;
      const rr = r * (0.3 + R(i + 40) * 0.14) * k;
      ball(ctx, Math.cos(a) * r * 0.68 * k + dx, Math.sin(a) * r * 0.68 * k + dy, rr, col, 0);
    }
  };
  // the dark underside, a touch lower and to the right
  ball(ctx, r * 0.08, r * 0.12, r * 0.9, dark, 0);
  lob(dark, r * 0.1, r * 0.16, 1.04);
  // the body
  ball(ctx, 0, 0, r * 0.88, under, 0);
  lob(under, 0, 0, 1);
  ball(ctx, -r * 0.05, -r * 0.06, r * 0.8, mid, 0);
  lob(mid, -r * 0.02, -r * 0.04, 0.95, (a) => Math.sin(a) < 0.55);
  // the lit side: lobes towards the upper left, set a little in
  lob(lit, -r * 0.1, -r * 0.14, 0.8, (a) => Math.cos(a) < 0.35 && Math.sin(a) < 0.25);
  lob(hi, -r * 0.16, -r * 0.2, 0.6, (a) => Math.cos(a) < -0.1 && Math.sin(a) < -0.1);
  // leaf flecks: bright up left, dark down right
  const n = 10 + Math.floor(r * 0.7);
  for (let i = 0; i < n; i++) {
    const a = R(i + 80) * Math.PI * 2;
    const d = Math.sqrt(R(i + 120)) * r * 0.78;
    const px = Math.cos(a) * d;
    const py = Math.sin(a) * d;
    const litSide = px + py * 0.8 < -r * 0.05;
    oval(ctx, px, py, 1.7 + R(i + 160) * 1.7, 0.9 + R(i + 200) * 0.8, litSide ? (R(i + 240) > 0.5 ? hi : lit) : dark, R(i + 280) * 3);
  }
  // glossy and round: a soft dark crescent under the crown, a shiny lit patch up left and a small white glint
  ctx.strokeStyle = 'rgba(6,40,16,0.34)';
  ctx.lineWidth = Math.max(2, r * 0.16);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.8, Math.PI * 0.1, Math.PI * 0.8);
  ctx.stroke();
  const gl = ctx.createRadialGradient(-r * 0.3, -r * 0.34, 0, -r * 0.3, -r * 0.34, r * 0.5);
  gl.addColorStop(0, 'rgba(255,255,210,0.34)');
  gl.addColorStop(1, 'rgba(255,255,210,0)');
  ctx.fillStyle = gl;
  ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.34, r * 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.beginPath(); ctx.ellipse(-r * 0.38, -r * 0.46, r * 0.13, r * 0.07, -0.5, 0, Math.PI * 2); ctx.fill();
  // a thin rim of light on the upper left edge
  ctx.strokeStyle = 'rgba(255,255,200,0.22)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.84, Math.PI * 0.95, Math.PI * 1.55);
  ctx.stroke();
  ctx.restore();
}

/** Trunk with a lit and a shaded side, bark lines and a few roots. */
function trunk(ctx: Ctx, x: number, h: number, w0: number, w1: number, col: string, lean = 0, roots = true): void {
  if (roots) {
    for (const s of [-1, 1]) curve(ctx, [[x + s * w0 * 0.3, -h * 0.12], [x + s * w0 * 0.75, -1], [x + s * w0 * 1.25, 2]], shade(col, 0.82), w0 * 0.34);
  }
  taper(ctx, [x, 0], [x + lean, -h], w0, w1, shade(col, 0.8));
  taper(ctx, [x - w0 * 0.12, 0], [x + lean - w1 * 0.12, -h], w0 * 0.62, w1 * 0.6, col);
  taper(ctx, [x - w0 * 0.2, -1], [x + lean - w1 * 0.2, -h + 1], w0 * 0.22, w1 * 0.2, shade(col, 1.3));
  for (let i = 0; i < 5; i++) {
    const f = 0.12 + i * 0.17;
    stroke(ctx, [[x - w0 * 0.2 + lean * f, -h * f], [x + w0 * 0.15 + lean * f, -h * f - 3]], 'rgba(40,24,10,0.35)', 0.9);
  }
}

function grassTufts(ctx: Ctx, n: number, spread: number, cols: readonly string[]): void {
  for (let i = 0; i < n; i++) {
    const x = (hash(i, n, 5) - 0.5) * spread * 2;
    const y = (hash(i, n, 6) - 0.5) * spread * 0.9 + 1;
    for (let b = -1; b <= 1; b++) stroke(ctx, [[x + b * 1.2, y], [x + b * 2.2, y - 4 - hash(i, b, 7) * 3]], cols[(i + b + 3) % cols.length], 1);
  }
}

export function oak(ctx: Ctx, green = '#3f9b3b', bark = '#7b4e2b', big = 1.25, seed = 1): void {
  shadowAt(ctx, 3, 2, 30 * big, 12 * big, 0.2);
  const b = big;
  trunk(ctx, 0, 30 * b, 9 * b, 5.5 * b, bark, 0);
  stroke(ctx, [[0, -22 * b], [-11 * b, -34 * b]], bark, 3.2 * b);
  stroke(ctx, [[0, -24 * b], [10 * b, -33 * b]], bark, 2.8 * b);
  // masses from the lowest and darkest to the top
  const m: ReadonlyArray<readonly [number, number, number, number]> = [
    [-17, -33, 13, 0.78], [17, -32, 13, 0.76], [0, -30, 14, 0.74],
    [-11, -44, 15, 0.9], [12, -44, 14, 0.86], [0, -55, 16, 1],
    [-17, -53, 11, 1.02], [15, -55, 11, 1.0], [-3, -66, 11, 1.08],
  ];
  m.forEach(([x, y, r, s], i) => leafMass(ctx, x * b, y * b, r * b, shade(green, s), seed * 31 + i));
  grassTufts(ctx, 5, 22 * b, ['#4a8a38', '#6aae44']);
}

export function acacia(ctx: Ctx, green = '#7aae44'): void {
  shadowAt(ctx, 3, 2, 40, 14, 0.2);
  const bark = '#5e4326';
  curve(ctx, [[0, 0], [3, -14], [-5, -30], [-2, -44]], shade(bark, 0.8), 7);
  curve(ctx, [[0, 0], [3, -14], [-5, -30], [-2, -44]], bark, 5);
  curve(ctx, [[-1, 0], [2, -14], [-6, -30], [-3, -44]], shade(bark, 1.3), 1.6);
  stroke(ctx, [[-4, -34], [-24, -46]], bark, 3.4);
  stroke(ctx, [[-3, -38], [18, -50]], bark, 3.4);
  stroke(ctx, [[-2, -44], [-2, -54]], bark, 3);
  // a flat, layered, umbrella crown
  const layers: ReadonlyArray<readonly [number, number, number, number, number]> = [
    [-24, -46, 20, 0.7, 0.8], [20, -50, 21, 0.72, 0.82], [-2, -52, 26, 0.86, 0.9],
    [-18, -56, 17, 0.95, 0.9], [16, -60, 17, 0.97, 0.9], [-2, -63, 21, 1.1, 0.9],
  ];
  layers.forEach(([x, y, r, s], i) => leafMass(ctx, x, y, r, shade(green, s), 900 + i, 0.5));
  // little isolated leaf-clumps at the rim make the crown ragged
  for (let i = 0; i < 6; i++) leafMass(ctx, -34 + i * 14, -52 - (i % 3) * 5, 5.5, shade(green, 0.95), 950 + i, 0.6);
}

export function baobab(ctx: Ctx): void {
  shadowAt(ctx, 3, 2, 34, 13, 0.22);
  const bark = '#a58862';
  // flared roots and a fat bottle trunk
  blob(ctx, [[-22, 3], [-15, -4], [-14, -30], [-9, -56], [-5, -64], [5, -64], [9, -56], [14, -30], [15, -4], [22, 3], [0, 6]], shade(bark, 0.78), false);
  blob(ctx, [[-21, 2], [-13, -4], [-12, -30], [-8, -56], [-4, -63], [3, -63], [5, -50], [4, -20], [3, -3], [-6, 4]], bark, false);
  blob(ctx, [[-18, -2], [-12, -8], [-10, -34], [-7, -58], [-6, -50], [-8, -26], [-10, -5]], shade(bark, 1.18), false);
  for (let i = 0; i < 9; i++) stroke(ctx, [[-12 + i * 3 + hash(i, 1, 2) * 2, -3 - hash(i, 2, 2) * 8], [-9 + i * 2.2, -40 - hash(i, 3, 2) * 18]], 'rgba(60,40,22,0.3)', 1.1);
  for (let i = 0; i < 4; i++) oval(ctx, -8 + i * 5, -14 - i * 9, 2.6, 4, 'rgba(60,40,22,0.22)');
  // thick, few, bare branches and tufts of leaves at the ends
  const br: ReadonlyArray<readonly [number, number, number, number]> = [[-4, -62, -24, -80], [0, -64, -4, -88], [4, -62, 20, -84], [2, -58, 30, -70], [-3, -58, -32, -68]];
  for (const [x1, y1, x2, y2] of br) { stroke(ctx, [[x1, y1], [(x1 + x2) / 2 + 2, (y1 + y2) / 2 + 3], [x2, y2]], bark, 4.5); stroke(ctx, [[x1, y1], [x2, y2]], shade(bark, 0.72), 1.2); }
  for (const [, , x, y] of br) leafMass(ctx, x, y - 4, 10, '#6fa84a', 700 + x, 0.75);
  leafMass(ctx, 0, -90, 8, '#7ab852', 711, 0.75);
}

export function palm(ctx: Ctx, t: number, tall = 1): void {
  shadowAt(ctx, 3, 2, 26, 10, 0.2);
  const sway = Math.sin(t * 1.2) * 1.4;
  const top: Pt = [9 + sway, -62 * tall];
  const bark = '#9a7448';
  curve(ctx, [[0, 0], [-3, -26 * tall], [3, -44 * tall], top], shade(bark, 0.75), 6.5);
  curve(ctx, [[0, 0], [-3, -26 * tall], [3, -44 * tall], top], bark, 5);
  curve(ctx, [[-1, 0], [-4, -26 * tall], [2, -44 * tall], [top[0] - 1.5, top[1]]], shade(bark, 1.3), 1.4);
  for (let i = 0; i < 9; i++) stroke(ctx, [[-2 + i * 0.5 + (i > 4 ? 3 : 0), -6 - i * 6.2 * tall], [3 + i * 0.5 + (i > 4 ? 3 : 0), -7.5 - i * 6.2 * tall]], 'rgba(50,30,12,0.4)', 1.1);
  // fronds: a curved spine with leaflets on both sides
  const fr: ReadonlyArray<readonly [number, number]> = [[-34, 10], [-26, -6], [-14, -16], [0, -20], [14, -16], [26, -6], [34, 10], [-28, 22], [30, 22], [-8, -22], [10, -24]];
  const sorted = [...fr].sort((a, b) => b[1] - a[1]);
  sorted.forEach(([dx, dy], fi) => {
    const e: Pt = [top[0] + dx + sway * 0.7, top[1] + dy];
    const m: Pt = [top[0] + dx * 0.5, top[1] + Math.min(dy, 0) - 9];
    const col = fi % 2 ? '#3f9d4a' : '#349040';
    curve(ctx, [top, m, e], '#2c7a38', 2.2);
    for (let k = 1; k <= 9; k++) {
      const f = k / 10;
      const px = (1 - f) * (1 - f) * top[0] + 2 * (1 - f) * f * m[0] + f * f * e[0];
      const py = (1 - f) * (1 - f) * top[1] + 2 * (1 - f) * f * m[1] + f * f * e[1];
      const len = 9 * (1 - Math.abs(f - 0.45) * 0.9);
      for (const s of [-1, 1]) stroke(ctx, [[px, py], [px + s * len * 0.35, py + len * 0.95]], k % 2 ? col : shade(col, 1.25), 1.5);
    }
  });
  ball(ctx, top[0] - 2.5, top[1] + 4, 3.1, '#7a5428', 0.2);
  ball(ctx, top[0] + 3, top[1] + 5, 3.1, '#6a4a22', 0.2);
  ball(ctx, top[0], top[1] + 7, 2.8, '#8a6030', 0.2);
}

export function pine(ctx: Ctx, snow = false, big = 1.2): void {
  shadowAt(ctx, 3, 2, 22 * big, 9 * big, 0.2);
  const b = big;
  poly(ctx, [[-3 * b, 0], [3 * b, 0], [2 * b, -16 * b], [-2 * b, -16 * b]], '#5f3f20');
  poly(ctx, [[-3 * b, 0], [-0.5 * b, 0], [-0.8 * b, -16 * b], [-2 * b, -16 * b]], '#7a5430');
  const tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const bot = (-9 - i * 14) * b;
    const w = (21 - i * 3.6) * b;
    const top = bot - 24 * b;
    const base = i % 2 ? '#2f7a3c' : '#2a6e37';
    // a ragged skirt: a zig-zag bottom edge
    const pts: Pt[] = [[0, top]];
    const n = 6;
    for (let k = 0; k <= n; k++) pts.push([-w + (2 * w * k) / n, bot + (k % 2 ? 3.5 : -1) * b]);
    pts.push([0, top]);
    poly(ctx, pts, base);
    // shaded right half and lit left strip
    poly(ctx, [[0, top], [w * 1.02, bot + 1], [0, bot - 1]], 'rgba(0,25,10,0.22)');
    poly(ctx, [[0, top], [-w, bot], [-w * 0.45, bot], [-w * 0.1, top + 7]], 'rgba(190,240,150,0.2)');
    for (let k = 0; k < 4; k++) stroke(ctx, [[-w * (0.8 - k * 0.2), bot], [-w * (0.5 - k * 0.12), bot - 7 - k]], 'rgba(10,50,20,0.35)', 1);
    if (snow) {
      poly(ctx, [[0, top], [-w * 0.7, bot - 6], [-w * 0.4, bot - 3], [-w * 0.15, bot - 8], [w * 0.2, bot - 3], [w * 0.5, bot - 6], [w * 0.75, bot - 5]], '#f6fafe');
      poly(ctx, [[0, top], [w * 0.75, bot - 5], [w * 0.4, bot - 11], [0, top + 6]], 'rgba(150,185,225,0.35)');
    }
  }
}

export function birch(ctx: Ctx): void {
  shadowAt(ctx, 3, 2, 26, 10, 0.2);
  curve(ctx, [[0, 0], [2, -22], [-2, -44]], '#c9c4b8', 6);
  curve(ctx, [[0, 0], [2, -22], [-2, -44]], '#f2eee6', 4.4);
  for (const y of [-6, -14, -23, -32, -40]) stroke(ctx, [[-2.4, y], [1.8, y - 1.2]], '#2a2a28', 1.3);
  stroke(ctx, [[-1, -34], [-12, -48]], '#e8e4dc', 2.4);
  stroke(ctx, [[-1, -38], [10, -50]], '#e8e4dc', 2.4);
  const m: ReadonlyArray<readonly [number, number, number, number]> = [[-12, -50, 12, 0.85], [12, -52, 12, 0.82], [0, -48, 12, 0.8], [-6, -62, 13, 0.97], [8, -64, 12, 1.0], [0, -74, 11, 1.08]];
  m.forEach(([x, y, r, s], i) => leafMass(ctx, x, y, r, shade('#86c556', s), 400 + i));
}

export function willow(ctx: Ctx, t: number): void {
  shadowAt(ctx, 3, 2, 32, 12, 0.2);
  trunk(ctx, 0, 36, 9, 5, '#6a5030', -2);
  leafMass(ctx, -8, -46, 18, '#5ea63e', 511, 0.8);
  leafMass(ctx, 10, -46, 18, '#68b246', 512, 0.8);
  leafMass(ctx, 0, -56, 18, '#78c050', 513, 0.8);
  for (let i = -7; i <= 7; i++) {
    const sw = Math.sin(t * 1.5 + i) * 1.4;
    const len = 26 + hash(i, 3, 9) * 12;
    curve(ctx, [[i * 3.6, -44 + Math.abs(i) * 1.2], [i * 4.4 + sw, -44 + len * 0.5], [i * 4.6 + sw * 1.6, -44 + len]], i % 2 ? '#58a03e' : '#7cc058', 1.9);
  }
}

export function jungleTree(ctx: Ctx): void {
  shadowAt(ctx, 3, 2, 34, 13, 0.22);
  trunk(ctx, 0, 48, 13, 8, '#5a3a22', 0);
  stroke(ctx, [[-4, -2], [-16, 3]], '#4c321c', 5);
  stroke(ctx, [[4, -2], [16, 3]], '#4c321c', 5);
  const m: ReadonlyArray<readonly [number, number, number, number]> = [[-20, -52, 17, 0.7], [20, -52, 17, 0.68], [0, -48, 17, 0.64], [-12, -64, 18, 0.85], [14, -64, 17, 0.82], [0, -76, 20, 1.0], [-22, -72, 12, 1.0], [22, -72, 12, 0.98]];
  m.forEach(([x, y, r, s], i) => leafMass(ctx, x, y, r, shade('#2f8a3a', s), 600 + i));
  for (const x of [-22, -10, 6, 20]) curve(ctx, [[x, -44], [x + 2, -30], [x - 1, -14]], '#3e8a34', 1.8);
  for (const [x, y] of [[-8, -78], [10, -68], [-18, -58], [20, -76]] as const) { ball(ctx, x, y, 2.8, '#e8442a', 0.3); }
}

export function bush(ctx: Ctx, flowers = false, green = '#4aa045', seed = 3): void {
  shadowAt(ctx, 1, 3, 24, 9, 0.2);
  const m: ReadonlyArray<readonly [number, number, number, number]> = [[-11, -7, 11, 0.8], [11, -7, 11, 0.76], [0, -5, 11, 0.7], [-6, -14, 11, 0.95], [7, -14, 10, 0.98], [0, -20, 9, 1.08]];
  m.forEach(([x, y, r, s], i) => leafMass(ctx, x, y, r, shade(green, s), seed * 13 + i, 0.85));
  if (flowers) {
    const cols = ['#e8442a', '#f7c42a', '#f48ab4', '#ffffff', '#a65ad4'];
    for (let i = 0; i < 12; i++) {
      const x = (hash(i, seed, 1) - 0.5) * 30;
      const y = -8 - hash(i, seed, 2) * 18;
      const c = cols[(i + seed) % cols.length];
      for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283; ball(ctx, x + Math.cos(a) * 1.7, y + Math.sin(a) * 1.2, 1.2, c, 0); }
      ball(ctx, x, y, 0.9, '#fff3a0', 0);
    }
  }
}

/** A small shrub (a third the size of a bush). */
export function shrub(ctx: Ctx, green = '#5aa648', seed = 5): void {
  shadowAt(ctx, 1, 2, 13, 5, 0.18);
  leafMass(ctx, -4, -5, 7, shade(green, 0.85), seed, 0.85);
  leafMass(ctx, 5, -5, 7, shade(green, 0.8), seed + 1, 0.85);
  leafMass(ctx, 0, -10, 7, shade(green, 1.05), seed + 2, 0.85);
}

/** A thick tuft of tall grass (reeds and savanna straw), with seed heads. */
export function tallGrass(ctx: Ctx, dry = false, seed = 4): void {
  shadowAt(ctx, 1, 2, 12, 4, 0.14);
  const cols = dry ? ['#9a8230', '#c9b05a', '#f0dc8c', '#e2c86e'] : ['#3d8a34', '#56a43e', '#86c85a', '#a8e070'];
  const n = 16;
  for (let i = 0; i < n; i++) {
    const x = (hash(seed, i, 1) - 0.5) * 20;
    const h = 11 + hash(seed, i, 2) * 14;
    const lean = (hash(seed, i, 3) - 0.5) * 11;
    curve(ctx, [[x, 1], [x + lean * 0.4, -h * 0.6], [x + lean, -h]], cols[i % cols.length], 1.5);
  }
  if (dry) for (let i = 0; i < 4; i++) { const x = (hash(seed, i, 9) - 0.5) * 16; oval(ctx, x + 3, -22 - hash(seed, i, 4) * 6, 1.1, 3, '#a8803a', 0.3); }
}

/** A clump of flowers in a tuft of leaves. */
export function flowerClump(ctx: Ctx, seed = 2): void {
  shadowAt(ctx, 1, 2, 12, 4, 0.14);
  for (let i = 0; i < 7; i++) { const x = (hash(seed, i, 1) - 0.5) * 18; stroke(ctx, [[x, 1], [x + (hash(seed, i, 2) - 0.5) * 3, -5 - hash(seed, i, 3) * 4]], '#3f8a38', 1.3); }
  const cols = [['#ffffff', '#ffe066'], ['#ff8fb1', '#fff3a0'], ['#ffd54a', '#ffffff'], ['#b39dff', '#fff3a0'], ['#ff6a4a', '#ffe08a']];
  const c = cols[seed % cols.length];
  for (let i = 0; i < 6; i++) {
    const x = (hash(seed, i, 11) - 0.5) * 18;
    const y = -6 - hash(seed, i, 12) * 8;
    for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283 + i; ball(ctx, x + Math.cos(a) * 2, y + Math.sin(a) * 1.4, 1.5, c[0], 0); }
    ball(ctx, x, y, 1.1, c[1], 0);
  }
}

/** A boulder: facets lit from the upper left, a shaded flank, cracks, a cap of moss or snow and some grit round it. */
export function boulder(ctx: Ctx, s = 1, tone = '#9a958c', seed = 1, moss = true, snow = false): void {
  shadowAt(ctx, 2 * s, 2 * s, 20 * s, 8 * s, 0.24);
  const R = (n: number) => hash(seed, n, 91);
  const j = (n: number, v: number) => v * (0.9 + R(n) * 0.2);
  const pts: Pt[] = [[-17, 1], [-16, -9], [-9, -19], [2, -23], [13, -19], [19, -9], [18, 1], [8, 5], [-8, 5]].map(([x, y], i) => [j(i, x) * s, j(i + 20, y) * s] as Pt);
  blob(ctx, pts, shade(tone, 0.78), 'rgba(30,26,22,0.4)');
  // the lit top left, the mid face, the shaded right
  blob(ctx, [pts[0], pts[1], pts[2], pts[3], [3 * s, -12 * s], [-4 * s, -4 * s]], shade(tone, 1.18), false);
  blob(ctx, [pts[3], pts[4], pts[5], [10 * s, -6 * s], [3 * s, -12 * s]], shade(tone, 1.0), false);
  blob(ctx, [[8 * s, -5 * s], pts[5], pts[6], pts[7], [2 * s, 1 * s]], shade(tone, 0.64), false);
  // cracks and strata
  stroke(ctx, [[-10 * s, -12 * s], [-4 * s, -8 * s], [-5 * s, -2 * s]], 'rgba(30,26,22,0.4)', 1);
  stroke(ctx, [[6 * s, -16 * s], [8 * s, -9 * s], [13 * s, -7 * s]], 'rgba(30,26,22,0.32)', 0.9);
  stroke(ctx, [[-14 * s, -4 * s], [-6 * s, -5 * s]], 'rgba(255,255,255,0.18)', 1);
  for (let i = 0; i < 9; i++) ball(ctx, (R(i + 40) - 0.5) * 26 * s, (-R(i + 50) * 18 - 2) * s, 0.7 + R(i + 60) * 0.7, R(i + 70) > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(30,26,22,0.25)', 0);
  if (moss) {
    ctx.save(); ctx.globalAlpha = 0.85;
    blob(ctx, [[-15 * s, -4 * s], [-12 * s, -8 * s], [-7 * s, -6 * s], [-5 * s, 0], [-12 * s, 2 * s]], '#5f8f3c', false);
    ctx.restore();
    for (let i = 0; i < 4; i++) ball(ctx, (-14 + i * 3) * s, (-4 - (i % 2) * 2) * s, 1.4 * s, '#86b852', 0);
  }
  if (snow) {
    blob(ctx, [[-14 * s, -12 * s], [-8 * s, -20 * s], [2 * s, -23 * s], [12 * s, -19 * s], [8 * s, -14 * s], [-2 * s, -16 * s], [-9 * s, -11 * s]], '#f8fbff', false);
    blob(ctx, [[2 * s, -23 * s], [12 * s, -19 * s], [8 * s, -14 * s], [4 * s, -17 * s]], 'rgba(160,190,225,0.45)', false);
  }
  // a few pebbles in front
  for (let i = 0; i < 3; i++) oval(ctx, (R(i + 5) * 40 - 20) * s, (5 + R(i + 6) * 5) * s, 2.2 * s, 1.2 * s, shade(tone, 1 + R(i) * 0.2));
}

/** A cluster of boulders as a rocky outcrop. */
export function outcrop(ctx: Ctx, tone = '#948f86', seed = 7, moss = true, snow = false): void {
  const set: ReadonlyArray<readonly [number, number, number]> = [[-18, -4, 1.25], [16, 4, 1.0], [2, -16, 1.0], [-4, 10, 0.75], [26, -6, 0.6]];
  set.forEach(([x, y, s], i) => { ctx.save(); ctx.translate(x, y); boulder(ctx, s, shade(tone, 0.94 + (i % 3) * 0.06), seed + i, moss && i % 2 === 0, snow); ctx.restore(); });
}

/** A termite-less dry shrub for a desert, with twigs. */
export function drybush(ctx: Ctx, seed = 2): void {
  shadowAt(ctx, 1, 2, 13, 5, 0.16);
  for (let i = 0; i < 12; i++) {
    const a = -1.2 + (i / 11) * 2.4;
    const l = 10 + hash(seed, i, 1) * 9;
    const m: Pt = [Math.sin(a) * l * 0.5, -l * 0.55];
    curve(ctx, [[0, 0], m, [Math.sin(a) * l, -Math.cos(a) * l * 0.9]], i % 3 ? '#8a6a34' : '#b08e4a', 1.2);
    ball(ctx, Math.sin(a) * l, -Math.cos(a) * l * 0.9, 1.4, i % 2 ? '#a8a24a' : '#8a9a3a', 0);
  }
}
