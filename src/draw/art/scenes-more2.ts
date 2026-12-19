// @ts-nocheck -- art code: shapes are checked by looking at them (contact sheets) and by the picture tests
// Crowds of faces, festive pages, sweets, fruit, space and steampunk machines (built with kit2.ts).
import type { Lesson } from '../lessons';
import { Pic, at, band, bz, circ, circles, curve, ell, fill, gear, inset, lazyPic, mirror, nest, petal, poly, radial, rays, ringDots, rivets, rr, rep, spots, rings, star, turn, xf, leaf, kite, arch, sector } from './kit2';
import type { Dt } from './kit2';
import { cloud, fence, flower, grass, hill, pine, rng, roundTree, sparkles, sun, windows } from './scenery2';
import { Q, collage } from './icons2';
import * as I from './icons2';

// ---------------------------------------------------------------- crowds

function catFace(p: Pic, x: number, y: number, s: number, r: () => number): void {
  const q = new Q(p, x, y, s);
  const kind = Math.floor(r() * 4);
  q.layer(poly([[-24, -6], [-22, -30], [-6, -20]]), [q.nest(poly([[-24, -6], [-22, -30], [-6, -20]]), [0.55], 0.5)], { w: 1 });
  q.layer(poly([[24, -6], [22, -30], [6, -20]]), [q.nest(poly([[24, -6], [22, -30], [6, -20]]), [0.55], 0.5)], { w: 1 });
  const head = bz([[0, -22], [20, -20], [30, -4], [26, 14], [10, 24], [-10, 24], [-26, 14], [-30, -4], [-20, -20]]);
  const det: Dt[] = [];
  if (kind === 0) det.push(q.raw('M-6 -22 V-14 M0 -22 V-12 M6 -22 V-14', 0.9));
  if (kind === 1) det.push(q.spots([[-18, 6], [-15, 12], [18, 8], [14, 14]], 1.6));
  if (kind === 2) det.push(q.raw('M-30 -2 H-22 M30 -2 H22 M-28 4 H-22 M28 4 H22', 0.8));
  q.layer(head, det, { w: 1.2 });
  // eyes
  const e = r();
  if (e < 0.4) { q.layer(circ(-11, -2, 5.5), [q.spots([[-10, -2]], 2.5)], { w: 1 }); q.layer(circ(11, -2, 5.5), [q.spots([[10, -2]], 2.5)], { w: 1 }); }
  else if (e < 0.7) q.layer(null, [q.raw('M-17 -1 Q-11 -8 -5 -1 M5 -1 Q11 -8 17 -1', 1.3)]);
  else { q.layer(ell(-11, -2, 4, 6), [q.spots([[-11, -1]], 2.2)], { w: 1 }); q.layer(ell(11, -2, 4, 6), [q.spots([[11, -1]], 2.2)], { w: 1 }); }
  q.layer(poly([[-4, 6], [4, 6], [0, 11]]), [], { w: 1 });
  q.p.layer(null, [q.raw('M0 11 Q-5 17 -10 13 M0 11 Q5 17 10 13 M-36 4 L-20 8 M-36 12 L-20 12 M36 4 L20 8 M36 12 L20 12', 0.8)]);
  if (kind === 3) { q.layer(poly([[-8, 22], [0, 26], [8, 22], [8, 32], [0, 28], [-8, 32]]), [], { w: 1 }); }
}

function catsCrowd(p: Pic): void {
  const r = rng(21);
  for (let row = 0; row < 7; row++) for (let col = 0; col < 7; col++) {
    const x = 28 + col * 58 + (row % 2 ? 29 : 0) + (r() - 0.5) * 6;
    const y = 34 + row * 54 + (r() - 0.5) * 5;
    if (x > 392) continue;
    catFace(p, x, y, 0.92 + r() * 0.2, r);
  }
}

function owlFace(p: Pic, x: number, y: number, s: number, r: () => number): void {
  const q = new Q(p, x, y, s);
  q.layer(poly([[-22, -10], [-20, -30], [-4, -22]]), [], { w: 1 });
  q.layer(poly([[22, -10], [20, -30], [4, -22]]), [], { w: 1 });
  const body = bz([[0, -24], [22, -20], [30, 0], [24, 22], [0, 30], [-24, 22], [-30, 0], [-22, -20]]);
  const k = Math.floor(r() * 3);
  q.layer(body, [q.fill(body, k === 0 ? 'scales' : k === 1 ? 'feathers' : 'hatch', k === 0 ? 5 : k === 1 ? 8 : 4, 80, 0.4)], { w: 1.2 });
  for (const sx of [-1, 1]) { q.layer(circ(sx * 11, -3, 11), [q.nest(circ(sx * 11, -3, 11), [0.65, 0.3], 0.6)], { w: 1.1 }); q.layer(circ(sx * 11, -3, 2.4), [], { w: 0.9 }); }
  q.layer(poly([[-3, 6], [3, 6], [0, 14]]), [], { w: 1 });
  const chest = bz([[0, 16], [12, 20], [8, 28], [-8, 28], [-12, 20]]);
  q.layer(chest, [q.fill(chest, 'lotus', 4, 0, 0.35)], { w: 0.9 });
}

function owlsCrowd(p: Pic): void {
  const r = rng(5);
  for (let row = 0; row < 7; row++) for (let col = 0; col < 7; col++) {
    const x = 30 + col * 58 + (row % 2 ? 29 : 0);
    const y = 34 + row * 54;
    if (x > 392) continue;
    owlFace(p, x, y, 0.96 + r() * 0.12, r);
  }
}

function mushroom(p: Pic, x: number, y: number, w: number, h: number, kind: number, r: () => number): void {
  const stem = bz([[x - w * 0.18, y, 1], [x - w * 0.14, y - h * 0.5], [x - w * 0.2, y - h * 0.62], [x + w * 0.2, y - h * 0.62], [x + w * 0.14, y - h * 0.5], [x + w * 0.18, y, 1]], 0.8);
  p.layer(stem, [fill(stem, 'hatch', 3.4, 90, 0.4)], { w: 1.1 });
  const capTop = y - h * 0.58;
  const cap = bz([[x - w * 0.5, capTop + h * 0.05, 1], [x - w * 0.46, capTop - h * 0.2], [x - w * 0.2, capTop - h * 0.38], [x + w * 0.2, capTop - h * 0.38], [x + w * 0.46, capTop - h * 0.2], [x + w * 0.5, capTop + h * 0.05, 1], [x, capTop + h * 0.1]], 0.9);
  const det: Dt[] = [];
  if (kind === 0) det.push({ d: Array.from({ length: 5 }, (_, k) => circ(x - w * 0.34 + k * w * 0.17 + (r() - 0.5) * 3, capTop - h * 0.14 + (k % 2) * 8, 3 + r() * 3)).join(' '), w: 0.8 });
  else if (kind === 1) det.push(fill(cap, 'hatch', 5, 80, 0.5));
  else if (kind === 2) det.push(fill(cap, 'scales', 6, 0, 0.5));
  else det.push(fill(cap, 'rings', 3.4, 0, 0.6));
  p.layer(cap, [...det, rivets(`M${x - w * 0.42} ${capTop + h * 0.03} Q${x} ${capTop + h * 0.12} ${x + w * 0.42} ${capTop + h * 0.03}`, 7, 1.2)], { w: 1.2 });
}

function mushroomsPage(p: Pic): void {
  cloud(p, 80, 40, 0.6); cloud(p, 320, 54, 0.6);
  const g = `M-4 220 Q100 200 200 214 T404 208 V404 H-4Z`;
  p.layer(g, [fill(g, 'fur', 8, 15, 0.45)], { w: 1.3 });
  const r = rng(9);
  const rows = [[250, 86, 100], [300, 104, 120], [356, 120, 140]];
  for (const [y, w, h] of rows) {
    let x = 10 + r() * 20;
    while (x < 390) {
      const ww = w * (0.7 + r() * 0.5);
      mushroom(p, x + ww / 2, y + (r() - 0.5) * 10, ww, h * (0.7 + r() * 0.4), Math.floor(r() * 4), r);
      x += ww * 0.8 + 6;
    }
  }
  grass(p, 0, 400, 404, 14, 14);
}

// ---------------------------------------------------------------- festive


const eggD = (cx: number, cy: number, w: number, h: number): string => {
  const pts: Array<[number, number]> = [];
  for (let k = 0; k < 28; k++) {
    const t = (k / 28) * Math.PI * 2;
    const sx = Math.sin(t);
    pts.push([cx + w * sx * (1 - 0.14 * Math.cos(t)), cy - h * Math.cos(t)]);
  }
  return bz(pts, 1);
};
function easterEggs(p: Pic): void {
  const kinds = ['zig', 'dots', 'stripes', 'lotus', 'scales', 'chevron', 'diamonds', 'waves', 'rings', 'leaves', 'arches', 'hatch'];
  const spots3: Array<[number, number, number, number]> = [[200, 176, 62, 84], [72, 96, 40, 56], [328, 96, 40, 56], [70, 262, 40, 56], [330, 262, 40, 56], [200, 326, 36, 48]];
  const grassD = `M-4 352 Q100 336 200 348 T404 342 V404 H-4Z`;
  let n = 0;
  for (const [cx, cy, w, h] of spots3) {
    const egg = eggD(cx, cy, w, h);
    const bands: string[] = [];
    const nb = 5;
    for (let b = 0; b < nb; b++) { const y0 = cy - h + (2 * h * b) / nb; bands.push(`M${cx - w - 4} ${y0} H${cx + w + 4} V${y0 + (2 * h) / nb} H${cx - w - 4}Z`); }
    const det: Dt[] = bands.map((bd, i) => (i % 2 ? fill(bd, kinds[(n + i * 3) % kinds.length], Math.max(4, w * 0.12), 60, 0.5) : fill(bd, kinds[(n + i * 5 + 1) % kinds.length], Math.max(4, w * 0.1), 30, 0.5)));
    det.push({ d: Array.from({ length: nb - 1 }, (_, b) => { const y0 = cy - h + (2 * h * (b + 1)) / nb; return `M${cx - w - 4} ${y0} H${cx + w + 4}`; }).join(' '), w: 0.9 });
    p.layer(egg, det, { w: 1.4 });
    // a bow of ribbon on some
    if (n % 2 === 0) { const by = cy - h * 0.62; p.layer(bz([[cx, by, 1], [cx - 18, by - 12], [cx - 22, by + 4], [cx, by + 2]], 0.8), [], { w: 1.1 }); p.layer(bz([[cx, by, 1], [cx + 18, by - 12], [cx + 22, by + 4], [cx, by + 2]], 0.8), [], { w: 1.1 }); p.layer(circ(cx, by + 1, 4), [], { w: 1 }); }
    n++;
  }
  p.layer(grassD, [fill(grassD, 'fur', 8, 15, 0.5)], { w: 1.3 });
  for (const x of [20, 70, 130, 200, 270, 330, 380]) flower(p, x, 400, 1.0, 6, 34 + (x % 3) * 8);
  sparkles(p, [[30, 30, 5], [370, 30, 5], [140, 140, 4], [262, 150, 4]]);
}


function pumpkins(p: Pic): void {
  const moon = circ(316, 70, 36);
  p.layer(moon, [circles(316, 70, [28], 0.6), spots([[304, 58], [328, 78], [312, 86], [332, 54]], 2.6)], { w: 1.3 });
  sparkles(p, [[50, 50, 5], [140, 30, 4], [230, 76, 4], [30, 130, 4], [200, 140, 4]]);
  // bats
  for (const [x, y, s2] of [[90, 96, 1], [190, 50, 0.8], [250, 120, 0.7]] as Array<[number, number, number]>) { const b = bz([[x, y, 1], [x - 22 * s2, y - 10 * s2], [x - 34 * s2, y + 4 * s2], [x - 22 * s2, y + 2 * s2], [x - 14 * s2, y + 10 * s2], [x - 6 * s2, y + 2 * s2], [x, y + 8 * s2], [x + 6 * s2, y + 2 * s2], [x + 14 * s2, y + 10 * s2], [x + 22 * s2, y + 2 * s2], [x + 34 * s2, y + 4 * s2], [x + 22 * s2, y - 10 * s2]], 0.6); p.layer(b, [], { w: 1.1 }); }
  // bare tree and fence
  p.layer(bz([[352, 300, 1], [356, 230], [346, 190], [366, 150], [374, 190], [366, 240], [378, 300, 1]], 0.7), [{ d: 'M364 290 V160', w: 0.6 }], { w: 1.2 });
  p.layer(null, [{ d: 'M358 210 L326 184 M368 180 L394 158 M354 240 L330 230 M372 230 L398 214 M348 190 L334 160 M364 160 L362 136', w: 1.6 }]);
  fence(p, 10, 150, 300, 40, 14);
  const hillD = bz([[-30, 300], [60, 276], [200, 288], [330, 270], [440, 296], [440, 404], [-30, 404]], 0.8);
  p.layer(hillD, [fill(hillD, 'fur', 9, 15, 0.5)], { w: 1.3 });
  const pump = (cx: number, cy: number, w: number, h: number, face: number): void => {
    p.layer(rr(cx - 6, cy - h - 16, 12, 22, 3), [{ d: `M${cx} ${cy - h - 14} V${cy - h}`, w: 0.6 }], { w: 1.1 });
    p.layer(`M${cx + 4} ${cy - h - 6} Q${cx + 30} ${cy - h - 14} ${cx + 26} ${cy - h - 34} Q${cx + 20} ${cy - h - 18} ${cx + 4} ${cy - h - 6}Z`, [], { w: 1 });
    for (const k of [-2, 2, -1, 1, 0]) {
      const off = k * w * 0.22;
      const rw = w * 0.3;
      const d = bz([[cx + off, cy - h * 0.98, 1], [cx + off + rw, cy - h * 0.55], [cx + off + rw * 0.9, cy + h * 0.1], [cx + off, cy + h * 0.55, 1], [cx + off - rw * 0.9, cy + h * 0.1], [cx + off - rw, cy - h * 0.55]], 0.9);
      p.layer(d, [{ d: `M${cx + off} ${cy - h * 0.9} Q${cx + off + rw * 0.35} ${cy} ${cx + off} ${cy + h * 0.46}`, w: 0.6 }, fill(d, 'hatch', 5, 90, 0.4)], { w: 1.3 });
    }
    if (face) {
      const u = w / 120;
      p.layer(poly([[cx - 30 * u, cy - 14 * u], [cx - 8 * u, cy - 14 * u], [cx - 19 * u, cy - 36 * u]]), [], { w: 1.2 });
      p.layer(poly([[cx + 8 * u, cy - 14 * u], [cx + 30 * u, cy - 14 * u], [cx + 19 * u, cy - 36 * u]]), [], { w: 1.2 });
      p.layer(poly([[cx - 36 * u, cy + 6 * u], [cx - 18 * u, cy + 2 * u], [cx, cy + 10 * u], [cx + 18 * u, cy + 2 * u], [cx + 36 * u, cy + 6 * u], [cx + 26 * u, cy + 30 * u], [cx + 12 * u, cy + 20 * u], [cx, cy + 32 * u], [cx - 12 * u, cy + 20 * u], [cx - 26 * u, cy + 30 * u]]), [], { w: 1.2 });
    }
  };
  pump(110, 322, 130, 86, 1);
  pump(268, 328, 110, 76, 0);
  pump(190, 376, 90, 62, 1);
  pump(352, 372, 80, 56, 1);
  pump(40, 372, 74, 52, 0);
}


function flake(p: Pic, cx: number, cy: number, R: number, rot: number): void {
  const kt = (len: number, w: number): string => `M0 0 L${w} ${-len * 0.3} L0 ${-len} L${-w} ${-len * 0.3}Z`;
  const parts: string[] = [];
  const inner: string[] = [];
  for (let a = 0; a < 6; a++) {
    const ang = rot + a * 60;
    const T = (d: string, x = 0, y = 0, rr2 = 0): string => turn(at(d, cx, cy, 1, 0), cx, cy, ang + rr2).replace(/^/, '') && turn(xf(d, cx + 0, cy + 0, 1, rr2 * 0) , cx, cy, 0);
    void T;
    const main = turn(at(kt(R * 0.96, R * 0.08), cx, cy), cx, cy, ang);
    parts.push(main);
    inner.push(turn(at(kt(R * 0.96, R * 0.08), cx, cy), cx, cy, ang));
    for (const [t, l] of [[0.34, 0.34], [0.58, 0.26]] as Array<[number, number]>) for (const sd of [-1, 1]) {
      const base = [0, -R * t] as [number, number];
      const bd = turn(at(kt(R * l, R * 0.05), cx + 0, cy + base[1]), cx, cy + base[1], sd * 55);
      parts.push(turn(bd, cx, cy, ang));
    }
    parts.push(turn(circ(cx, cy - R * 0.98, R * 0.045), cx, cy, ang));
  }
  p.layer(poly(Array.from({ length: 6 }, (_, k): [number, number] => [cx + R * 0.2 * Math.cos(((rot + k * 60 - 90) * Math.PI) / 180), cy + R * 0.2 * Math.sin(((rot + k * 60 - 90) * Math.PI) / 180)])), [], { w: 1 });
  p.layer(null, [{ d: parts.join(' '), w: 0.9 }, circles(cx, cy, [R * 0.13], 0.8), ringDots(cx, cy, R * 0.72, 6, R * 0.03, true, rot - 90 + 30)]);
}

function snowflakes(p: Pic): void {
  const L: Array<[number, number, number, number]> = [[116, 116, 100, 0], [312, 100, 66, 12], [320, 262, 86, 6], [100, 300, 70, 20], [212, 214, 40, 30], [40, 210, 32, 10], [210, 350, 44, 8], [374, 376, 28, 4], [210, 36, 28, 14], [376, 176, 26, 0], [156, 394, 20, 8]];
  for (const [x, y, R, rot] of L) flake(p, x, y, R, rot);
  sparkles(p, [[30, 30, 5], [262, 168, 4], [160, 250, 4], [60, 380, 4], [310, 176, 4]]);
}

function christmasPage(p: Pic): void {
  collage(p, ['MERRY', 'CHRISTMAS'], [I.bell, I.candy, I.ginger, I.sock, I.wreath, I.present, I.candle, I.reindeer, I.snowman, I.starIc, I.pineIc, I.heart, I.cloudIc], 31, 34);
}

// ---------------------------------------------------------------- sweets and fruit


function sundae(p: Pic): void {
  const bg = circ(200, 200, 192);
  p.layer(bg, [fill(bg, 'dots', 12, 1.3)], { w: 1.4 });
  for (const a of [-26, 24]) { const w = turn(poly([[188, 160], [214, 160], [214, 30], [188, 30]]), 200, 170, a); p.layer(w, [fill(w, 'diamonds', 7, 0, 0.5)], { w: 1.2 }); }
  // goblet
  p.layer(ell(200, 384, 62, 10), [fill(ell(200, 384, 62, 10), 'hatch', 4, 0, 0.4)], { w: 1.3 });
  p.layer(rr(190, 322, 20, 62, 4), [{ d: 'M195 330 V380 M200 330 V380 M205 330 V380', w: 0.6 }], { w: 1.2 });
  const bowl = bz([[70, 226, 1], [86, 290], [130, 326], [200, 336], [270, 326], [314, 290], [330, 226, 1], [200, 218]], 0.9);
  p.layer(bowl, [fill(bowl, 'diamonds', 12, 0, 0.5), { d: 'M84 276 Q200 306 316 276', w: 0.8 }], { w: 1.5 });
  const scoop = (cx: number, cy: number, r: number, k: string): void => {
    const d = circ(cx, cy, r);
    p.layer(d, [fill(d, k, 7, 0, 0.5)], { w: 1.4 });
    const skirt = bz([[cx - r, cy + r * 0.45, 1], [cx - r * 0.7, cy + r * 0.8], [cx - r * 0.3, cy + r * 0.62], [cx, cy + r * 0.92], [cx + r * 0.3, cy + r * 0.62], [cx + r * 0.7, cy + r * 0.8], [cx + r, cy + r * 0.45, 1], [cx, cy + r * 0.3]], 0.7);
    p.layer(skirt, [{ d: `M${cx - r * 0.55} ${cy + r * 0.78} V${cy + r * 0.45} M${cx} ${cy + r * 0.9} V${cy + r * 0.45} M${cx + r * 0.55} ${cy + r * 0.78} V${cy + r * 0.45}`, w: 0.6 }], { w: 1.1 });
  };
  scoop(130, 214, 52, 'lotus'); scoop(270, 214, 52, 'rings'); scoop(200, 160, 56, 'scales');
  const sauce = bz([[154, 124, 1], [150, 150], [168, 164], [186, 140], [200, 174], [214, 140], [232, 164], [250, 150], [246, 124, 1], [200, 112]], 0.8);
  p.layer(sauce, [fill(sauce, 'hatch', 4, 80, 0.35)], { w: 1.2 });
  p.layer(null, [{ d: Array.from({ length: 26 }, (_, k) => circ(150 + k * 4 + (k % 3), 118 + ((k * 7) % 5) * 3, 1.4)).join(' '), dot: true }]);
  for (const [x, y] of [[176, 108], [226, 110]] as Array<[number, number]>) { p.layer(circ(x, y, 13), [circles(x, y, [7], 0.6), spots([[x - 3, y - 3]], 1.8)], { w: 1.2 }); p.layer(`M${x} ${y - 13} Q${x + 8} ${y - 32} ${x + 16} ${y - 36}`, [], { w: 1 }); }
  p.layer(rr(66, 218, 268, 14, 7), [rivets('M76 225 H324', 12, 1.8)], { w: 1.4 });
  sparkles(p, [[56, 90, 6], [346, 90, 6], [46, 300, 5], [356, 300, 5]]);
}

const R2 = (x: number, y: number, w: number, h: number): string => rr(x, y, w, h, 3);

function cupcake(p: Pic, cx: number, cy: number, s: number, k: number): void {
  const q = new Q(p, cx, cy, s);
  const liner = poly([[-26, 0], [26, 0], [20, 40], [-20, 40]]);
  q.layer(liner, [q.raw('M-20 0 L-15 40 M-10 0 L-8 40 M0 0 V40 M10 0 L8 40 M20 0 L15 40', 0.9), q.fill(liner, 'hatch', 3, 90, 0.3)], { w: 1.2 });
  q.layer(rr(-28, -4, 56, 8, 3), [], { w: 1.1 });
  for (let t = 0; t < 3; t++) {
    const w = 30 - t * 7;
    const y = -4 - t * 15;
    const d = bz([[-w, y, 1], [-w - 4, y - 8], [-w * 0.5, y - 17], [w * 0.5, y - 17], [w + 4, y - 8], [w, y, 1], [0, y + 5]], 0.9);
    q.layer(d, [q.raw(`M${-w * 0.7} ${y - 3} Q0 ${y - 12} ${w * 0.7} ${y - 3}`, 0.8), q.fill(d, k % 2 ? 'dots' : 'hatch', 4, k % 2 ? 1.0 : 70, 0.4)], { w: 1.2 });
  }
  q.layer(circ(0, -58, 6), [q.spots([[-2, -60]], 1.6)], { w: 1 });
  q.layer('M0 -64 Q4 -72 10 -74', [], { w: 1 });
}

function cupcakes(p: Pic): void {
  const bg = rr(10, 10, 380, 380, 20);
  p.layer(bg, [fill(bg, 'diamonds', 22, 0, 0.4), nest(bg, [0.96], 0.8)], { w: 1.5 });
  const pos: Array<[number, number, number, number]> = [[110, 150, 1.5, 0], [290, 150, 1.5, 1], [110, 320, 1.5, 1], [290, 320, 1.5, 0], [200, 236, 1.8, 0]];
  pos.sort((a, b) => a[1] - b[1]);
  for (const [x, y, s, k] of pos) cupcake(p, x, y, s, k);
  sparkles(p, [[200, 46, 6], [46, 240, 5], [354, 240, 5], [200, 372, 5]]);
}

function fruitBasket(p: Pic): void {
  const bg = circ(200, 190, 184);
  p.layer(bg, [fill(bg, 'waves', 9, 8, 0.4)], { w: 1.3 });
  // handle
  p.layer(null, [{ d: 'M70 250 Q200 20 330 250 M82 250 Q200 48 318 250', w: 1.6 }]);
  const fr: Array<[string, number, number, number]> = [['apple', 140, 190, 1], ['pear', 250, 180, 1], ['orange', 196, 150, 1], ['apple', 300, 210, 0.9], ['orange', 100, 220, 0.9], ['grape', 200, 214, 1], ['straw', 254, 238, 0.9], ['straw', 152, 240, 0.9]];
  for (const [k, x, y, s] of fr) {
    const q = new Q(p, x, y, s * 1.3);
    if (k === 'apple') { const d = bz([[0, -22, 1], [20, -22], [28, 0], [18, 24], [0, 26], [-18, 24], [-28, 0], [-20, -22]], 0.9); q.layer(d, [q.fill(d, 'hatch', 4, 70, 0.35), q.raw('M-6 -14 Q-16 -8 -16 4', 0.9)], { w: 1.2 }); q.layer('M0 -22 Q2 -32 6 -34', [], { w: 1.2 }); q.layer(at(leaf(14, 5), 2, -28, 1, -30), [], { w: 1 }); }
    if (k === 'orange') { const d = circ(0, 0, 24); q.layer(d, [q.fill(d, 'dots', 4, 1.0), q.nest(d, [0.001], 0.1)], { w: 1.2 }); q.layer(star(0, -22, 5, 2.4, 6), [], { w: 0.9 }); }
    if (k === 'pear') { const d = bz([[0, -26, 1], [8, -20], [12, -4], [24, 14], [14, 30], [0, 32], [-14, 30], [-24, 14], [-12, -4], [-8, -20]], 0.9); q.layer(d, [q.fill(d, 'scales', 5, 0, 0.4)], { w: 1.2 }); q.layer('M0 -26 Q2 -36 8 -38', [], { w: 1.2 }); }
    if (k === 'grape') { const pts: Array<[number, number]> = []; for (let j = 0; j < 4; j++) for (let i = 0; i <= j; i++) pts.push([(i - j / 2) * 14, -16 + j * 12]); pts.push([0, 32]); for (const [gx, gy] of pts) q.layer(circ(gx, gy, 7.5), [q.spots([[gx - 2.5, gy - 2.5]], 1.2)], { w: 1.1 }); q.layer('M0 -26 V-34 M0 -34 Q10 -38 14 -32', [], { w: 1.2 }); }
    if (k === 'straw') { const d = bz([[0, 26, 1], [-18, 6], [-20, -12], [-8, -20], [8, -20], [20, -12], [18, 6]], 0.9); q.layer(d, [q.spots([[-8, -8], [6, -8], [-2, 4], [10, 4], [-12, 6], [0, 16], [-4, -14], [12, -14]], 1.2)], { w: 1.2 }); q.layer(rep(at(leaf(10, 4), 0, -20, 1, 0), 0, -20, 5, -150).join(' '), [], { w: 1 }); }
  }
  // basket
  const basket = bz([[40, 252, 1], [58, 370], [100, 388], [200, 394], [300, 388], [342, 370], [360, 252, 1], [200, 262]], 0.7);
  p.layer(basket, [fill(basket, 'bricks', 14, 8, 0.7), fill(basket, 'zig', 5, 0, 0.35)], { w: 1.5 });
  p.layer(rr(34, 244, 332, 16, 8), [rivets('M44 252 H356', 10, 1.8)], { w: 1.4 });
  sparkles(p, [[48, 70, 5], [352, 70, 5]]);
}

// ---------------------------------------------------------------- space


function rocketMoon(p: Pic): void {
  const r = rng(4);
  const stars = [] as Array<[number, number, number]>;
  for (let k = 0; k < 40; k++) stars.push([r() * 380 + 10, r() * 380 + 10, 3 + r() * 4]);
  const moon = circ(86, 322, 74);
  p.layer(moon, [fill(moon, 'dots', 9, 1.0), ...[[60, 300, 20], [110, 340, 14], [84, 362, 10], [120, 296, 9]].map(([x, y, q]) => circles(x, y, [q, q * 0.66], 0.9))], { w: 1.6 });
  const planet = circ(322, 94, 44);
  p.layer(ell(322, 96, 74, 15, -20), [], { w: 1.2, hide: false });
  p.layer(planet, [fill(planet, 'stripes', 12, 10, 0.6), nest(planet, [0.8], 0.6)], { w: 1.5 });
  const ring = turn(`M${322 - 74} 96 A74 15 0 0 0 ${322 + 74} 96 L${322 + 64} 96 A64 11 0 0 1 ${322 - 64} 96Z`, 322, 96, -20);
  p.layer(ring, [fill(ring, 'hatch', 3, 80, 0.4)], { w: 1.2 });
  const small = circ(76, 80, 26);
  p.layer(small, [fill(small, 'scales', 7, 0, 0.5)], { w: 1.3 });
  // rocket in the middle
  const cx = 214; const cy = 214;
  for (const sx of [-1, 1]) { const fin = bz([[cx + sx * 26, cy + 4], [cx + sx * 70, cy + 70], [cx + sx * 60, cy + 94], [cx + sx * 24, cy + 62]], 0.6); p.layer(fin, [fill(fin, 'hatch', 4, 60 * sx, 0.5), nest(fin, [0.7], 0.6)], { w: 1.4 }); }
  const flame = bz([[cx - 22, cy + 76, 1], [cx - 16, cy + 108], [cx, cy + 150], [cx + 16, cy + 108], [cx + 22, cy + 76, 1]], 0.9);
  p.layer(flame, [nest(flame, [0.62, 0.3], 0.8), fill(flame, 'hatch', 5, 90, 0.4)], { w: 1.3 });
  const body = bz([[cx, cy - 130, 1], [cx + 30, cy - 70], [cx + 34, cy + 30], [cx + 24, cy + 66, 1], [cx - 24, cy + 66, 1], [cx - 34, cy + 30], [cx - 30, cy - 70]], 0.9);
  p.layer(body, [{ d: `M${cx - 33} ${cy - 40} Q${cx} ${cy - 26} ${cx + 33} ${cy - 40} M${cx - 34} ${cy + 24} Q${cx} ${cy + 40} ${cx + 34} ${cy + 24}`, w: 0.9 }, fill(rr(cx - 40, cy - 36, 80, 60, 0), 'hatch', 5, 80, 0.35)], { w: 1.6 });
  const nose = bz([[cx, cy - 130, 1], [cx + 24, cy - 84], [cx + 30, cy - 62], [cx - 30, cy - 62], [cx - 24, cy - 84]], 0.8);
  p.layer(nose, [fill(nose, 'scales', 6, 0, 0.5)], { w: 1.4 });
  p.layer(circ(cx, cy - 8, 19), [circles(cx, cy - 8, [13, 6], 0.9), rays(cx, cy - 8, 6, 19, 10, 0, 0.5)], { w: 1.5 });
  p.layer(circ(cx, cy - 98, 0.1), []);
  p.layer(rr(cx - 22, cy + 66, 44, 11, 3), [rivets(`M${cx - 16} ${cy + 71.5} H${cx + 16}`, 8, 1.2)], { w: 1.3 });
  // ufo and satellite
  const ufo = ell(310, 250, 28, 10);
  p.layer(bz([[290, 246], [300, 226], [320, 226], [330, 246]]), [fill(bz([[290, 246], [300, 226], [320, 226], [330, 246]]), 'grid', 5, 0, 0.4)], { w: 1.1 });
  p.layer(ufo, [rings([[296, 250], [310, 252], [324, 250]], 2.4)], { w: 1.2 });
  const sat = rr(300, 330, 26, 20, 3);
  p.layer(sat, [circles(313, 340, [5], 0.7)], { w: 1.2 });
  for (const [x2, w2] of [[256, 40], [330, 40]] as Array<[number, number]>) p.layer(rr(x2, 333, w2, 14, 1), [fill(rr(x2, 333, w2, 14, 1), 'grid', 7, 0, 0.5)], { w: 1.1 });
  sparkles(p, stars);
}

function planets(p: Pic): void {
  const r = rng(6);
  const stars = [] as Array<[number, number, number]>;
  for (let k = 0; k < 30; k++) stars.push([r() * 380 + 10, r() * 380 + 10, 3 + r() * 4]);
  sparkles(p, stars);
  const P: Array<[number, number, number, string, number]> = [[110, 110, 70, 'stripes', 12], [300, 120, 44, 'scales', 8], [310, 300, 74, 'waves', 9], [96, 300, 40, 'lotus', 11], [210, 220, 28, 'rings', 4]];
  P.forEach(([x, y, R, k, a], i) => {
    const d = circ(x, y, R);
    if (i === 0 || i === 2) p.layer(ell(x, y, R * 1.7, R * 0.32, i === 0 ? -20 : 14), [], { w: 1.2, hide: false });
    p.layer(d, [fill(d, k, a, 8, 0.6), nest(d, [0.8], 0.6), ...(i === 1 ? [circles(x + 16, y - 10, [8, 4], 0.8)] : [])], { w: 1.5 });
    if (i === 0 || i === 2) { const ring = turn(`M${x - R * 1.7} ${y} A${R * 1.7} ${R * 0.32} 0 0 0 ${x + R * 1.7} ${y} L${x + R * 1.5} ${y} A${R * 1.5} ${R * 0.26} 0 0 1 ${x - R * 1.5} ${y}Z`, x, y, i === 0 ? -20 : 14); p.layer(ring, [fill(ring, 'hatch', 3, 80, 0.4)], { w: 1.2 }); }
  });
  // satellite
  const sat = rr(180, 60, 26, 20, 3);
  p.layer(sat, [circles(193, 70, [5], 0.7)], { w: 1.2 });
  for (const [x, w] of [[130, 48], [210, 48]] as Array<[number, number]>) p.layer(rr(x, 62, w, 16, 1), [fill(rr(x, 62, w, 16, 1), 'grid', 8, 0, 0.5)], { w: 1.1 });
  p.layer(`M193 60 V46 M186 46 H200`, [], { w: 1.1 });
  // comet
  const tail = poly([[330, 40], [394, 20], [380, 70]]);
  p.layer(tail, [fill(tail, 'hatch', 4, 20, 0.4)], { w: 1.1 });
  p.layer(circ(326, 46, 12), [circles(326, 46, [6], 0.7)], { w: 1.3 });
  // astronaut helmet
  const hel = circ(300, 200, 0.01);
  void hel;
}

// ---------------------------------------------------------------- steampunk


function steamOctopus(p: Pic): void {
  const bg = circ(200, 200, 192);
  p.layer(bg, [fill(bg, 'rings', 9, 0, 0.35)], { w: 1.5 });
  // arms: strings of round plates, thinner towards the tip
  const arm = (sx: number, row: number): void => {
    const pts: Array<[number, number, number]> = [];
    for (let k = 0; k <= 9; k++) { const t = k / 9; pts.push([200 + sx * (46 + t * (110 + row * 14)), 250 + row * 34 + Math.sin(t * 5 + row) * 22 + t * 40, 19 - t * 12]); }
    for (let k = pts.length - 1; k >= 0; k--) { const [x, y, r] = pts[k]; p.layer(circ(x, y, r), [circles(x, y, [r * 0.6], 0.8), spots([[x, y]], Math.max(1.2, r * 0.14))], { w: 1.2 }); }
  };
  for (const [sx, row] of [[-1, 0], [1, 0], [-1, 1], [1, 1], [-1, 2], [1, 2]] as Array<[number, number]>) arm(sx, row);
  const head = bz([[200, 40], [270, 56], [300, 130], [280, 220], [200, 250], [120, 220], [100, 130], [130, 56]]);
  p.layer(head, [fill(head, 'bricks', 18, 10, 0.55), rivets('M120 80 Q200 20 280 80', 12, 2), rivets('M112 190 Q200 250 288 190', 12, 2)], { w: 1.6 });
  p.layer(circ(200, 90, 26), [nest(circ(200, 90, 26), [0.7, 0.45], 0.8)], { w: 1.4 });
  p.layer(gear(130, 150, 28, 12, 6), [circles(130, 150, [16, 8], 0.8), rays(130, 150, 8, 16, 6, 0, 0.7)], { w: 1.3 });
  p.layer(gear(270, 150, 22, 10, 5), [circles(270, 150, [12, 6], 0.8), rays(270, 150, 6, 12, 6, 0, 0.7)], { w: 1.3 });
  for (const sx of [-1, 1]) { p.layer(circ(200 + sx * 40, 180, 22), [circles(200 + sx * 40, 180, [16, 9], 0.9), rays(200 + sx * 40, 180, 9, 16, 14, 0, 0.5)], { w: 1.4 }); p.layer(circ(200 + sx * 40, 182, 5), [], { w: 1 }); }
  p.layer(bz([[160, 220, 1], [200, 236], [240, 220, 1], [200, 228]], 0.7), [], { w: 1.1 });
  for (const sx of [-1, 1]) { p.layer(null, [{ d: `M${200 + sx * 90} 80 Q${200 + sx * 160} 40 ${200 + sx * 168} 120 M${200 + sx * 98} 88 Q${200 + sx * 152} 52 ${200 + sx * 158} 120`, w: 1.4 }]); p.layer(rr(200 + sx * 163 - 8, 116, 16, 12, 3), [], { w: 1.2 }); }
  sparkles(p, [[40, 40, 5], [360, 40, 5], [40, 360, 5], [360, 360, 5]]);
}

function steamCrab(p: Pic): void {
  const bg = rr(8, 8, 384, 384, 24);
  p.layer(bg, [fill(bg, 'waves', 9, 8, 0.4)], { w: 1.5 });
  const claw = (sx: number): void => {
    const cx = 200 + sx * 130; const cy = 110;
    const upper = bz([[cx - sx * 20, cy + 30, 1], [cx + sx * 4, cy - 10], [cx + sx * 36, cy - 44], [cx + sx * 60, cy - 30], [cx + sx * 40, cy - 6], [cx + sx * 30, cy + 20, 1]], 0.8);
    const lower = bz([[cx - sx * 10, cy + 40, 1], [cx + sx * 36, cy + 30], [cx + sx * 66, cy + 10], [cx + sx * 66, cy - 6], [cx + sx * 44, cy + 6], [cx + sx * 24, cy + 24, 1]], 0.8);
    p.layer(lower, [fill(lower, 'hatch', 4, 30 * sx, 0.4), rivets(`M${cx} ${cy + 36} L${cx + sx * 56} ${cy + 6}`, 8, 1.3)], { w: 1.3 });
    p.layer(upper, [fill(upper, 'scales', 6, 0, 0.45)], { w: 1.3 });
    const arm = poly([[200 + sx * 70, 208], [cx - sx * 20, 160], [cx - sx * 4, 140], [200 + sx * 84, 190]]);
    p.layer(arm, [fill(arm, 'bricks', 8, 5, 0.4)], { w: 1.2 });
    p.layer(gear(cx - sx * 12, 150, 14, 8, 4), [circles(cx - sx * 12, 150, [7], 0.8)], { w: 1.2 });
  };
  claw(-1); claw(1);
  // legs
  for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) {
    const y0 = 220 + k * 28;
    const leg = `M${200 + sx * 70} ${y0} L${200 + sx * (120 + k * 8)} ${y0 + 20} L${200 + sx * (150 + k * 10)} ${y0 + 70}`;
    p.layer(null, [{ d: leg, w: 3 }, rings([[200 + sx * (120 + k * 8), y0 + 20]], 6, 1)]);
  }
  const body = bz([[200, 150], [290, 170], [320, 230], [280, 290], [200, 308], [120, 290], [80, 230], [110, 170]]);
  p.layer(body, [fill(body, 'bricks', 16, 9, 0.55), rivets('M100 180 Q200 130 300 180', 11, 1.8), rivets('M96 270 Q200 330 304 270', 11, 1.8)], { w: 1.7 });
  p.layer(gear(200, 236, 46, 16, 8), [circles(200, 236, [32, 22, 10], 0.9), rays(200, 236, 10, 32, 10, 0, 0.7)], { w: 1.5 });
  p.layer(circ(200, 236, 6), [], { w: 1 });
  for (const sx of [-1, 1]) { p.layer(rr(200 + sx * 36 - 3, 130, 6, 30, 2), [], { w: 1.1 }); p.layer(circ(200 + sx * 36, 124, 14), [circles(200 + sx * 36, 124, [9, 4], 0.8)], { w: 1.3 }); }
  sparkles(p, [[40, 340, 5], [360, 340, 5], [200, 360, 5]]);
}


function bouquet(p: Pic): void {
  const bg = circ(200, 190, 186);
  p.layer(bg, [fill(bg, 'dots', 13, 1.2)], { w: 1.4 });
  // leaves behind
  for (const [x, y, a, l] of [[200, 250, -100, 120], [200, 250, -80, 120], [200, 262, -128, 110], [200, 262, -52, 110], [200, 270, -152, 96], [200, 270, -28, 96]] as Array<[number, number, number, number]>) {
    const lf = at(leaf(l, l * 0.17), x, y, 1, a);
    p.layer(lf, [{ d: at(`M0 0 L${l * 0.95} 0`, x, y, 1, a), w: 0.8 }, { d: Array.from({ length: 6 }, (_, k) => at(`M${l * (0.18 + k * 0.13)} 0 L${l * (0.3 + k * 0.13)} ${-l * 0.09} M${l * (0.18 + k * 0.13)} 0 L${l * (0.3 + k * 0.13)} ${l * 0.09}`, x, y, 1, a)).join(' '), w: 0.5 }], { w: 1.2 });
  }
  type FlowerSpec = [number, number, number, string];
  const heads: FlowerSpec[] = [[200, 70, 44, 'sun'], [120, 118, 40, 'daisy'], [284, 114, 42, 'rose'], [70, 196, 34, 'daisy'], [336, 190, 36, 'sun'], [160, 170, 36, 'rose'], [246, 176, 34, 'daisy'], [200, 138, 28, 'tulip']];
  for (const [x, y, R, k] of heads) {
    p.layer(`M${x} ${y} Q${(x + 200) / 2} ${(y + 280) / 2 + 20} 200 290`, [], { w: 1.5 });
    if (k === 'daisy') p.layer(rep(at(petal(R, R * 0.2), x, y), x, y, 14), [], { w: 1.1 }), p.layer(circ(x, y, R * 0.28), [fill(circ(x, y, R * 0.28), 'dots', 4, 1.0), nest(circ(x, y, R * 0.28), [0.6], 0.6)], { w: 1.2 });
    if (k === 'sun') { p.layer(rep(at(petal(R, R * 0.14), x, y), x, y, 22), [], { w: 1 }); p.layer(rep(at(petal(R * 0.82, R * 0.12), x, y), x, y, 22, 8), [], { w: 1 }); p.layer(circ(x, y, R * 0.5), [fill(circ(x, y, R * 0.5), 'lotus', 7, 0, 0.5)], { w: 1.3 }); }
    if (k === 'rose') { for (let t = 0; t < 4; t++) p.layer(rep(at(petal(R * (1 - t * 0.2), R * (0.46 - t * 0.06)), x, y), x, y, 5 - (t > 1 ? 1 : 0), t * 36), [], { w: 1.1 }); p.layer(circ(x, y, R * 0.14), [], { w: 1 }); }
    if (k === 'tulip') { p.layer(bz([[x, y + R * 0.6, 1], [x - R * 0.8, y - R * 0.2], [x - R * 0.5, y - R * 1.1, 1], [x, y - R * 0.5], [x + R * 0.5, y - R * 1.1, 1], [x + R * 0.8, y - R * 0.2]], 0.8), [{ d: `M${x} ${y + R * 0.5} V${y - R * 0.4}`, w: 0.7 }], { w: 1.2 }); }
  }
  // vase
  const vase = bz([[150, 292, 1], [140, 330], [120, 364], [150, 394], [250, 394], [280, 364], [260, 330], [250, 292, 1], [200, 286]], 0.8);
  p.layer(vase, [fill(vase, 'lotus', 16, 0, 0.5), { d: 'M142 330 Q200 346 258 330 M124 364 Q200 384 276 364', w: 1 }], { w: 1.6 });
  p.layer(rr(140, 284, 120, 14, 6), [rivets('M150 291 H250', 10, 1.8)], { w: 1.5 });
  sparkles(p, [[50, 70, 6], [350, 60, 6], [40, 320, 5], [360, 330, 5], [200, 14, 5]]);
}

function coach(p: Pic): void {
  const r = rng(8);
  const st = [] as Array<[number, number, number]>;
  for (let k = 0; k < 22; k++) st.push([r() * 380 + 10, r() * 150 + 10, 3 + r() * 4]);
  sparkles(p, st);
  const moon = circ(330, 70, 32);
  p.layer(moon, [circles(330, 70, [24], 0.6)], { w: 1.3 });
  // castle on a far hill
  hill(p, [[-30, 280], [60, 220], [180, 214], [300, 224], [430, 280]], 'hatch', 9, 60);
  for (const [x, w, h, c] of [[250, 34, 90, 1], [290, 30, 120, 1], [330, 34, 80, 1], [232, 22, 64, 0]] as Array<[number, number, number, number]>) {
    const b = rr(x, 230 - h, w, h, 0);
    p.layer(b, [fill(b, 'bricks', 8, 5, 0.4), ...windows(x + w * 0.25, 230 - h + 12, w * 0.5, h - 30, 1, 3, 0.6, true, false)], { w: 1.1 });
    if (c) { const roof = poly([[x - 4, 230 - h], [x + w / 2, 230 - h - w * 1.1], [x + w + 4, 230 - h]]); p.layer(roof, [fill(roof, 'shingles', 5, 4, 0.4)], { w: 1.1 }); }
  }
  // road
  const road = `M-4 290 H404 V404 H-4Z`;
  p.layer(road, [fill(road, 'bricks', 22, 9, 0.5)], { w: 1.2 });
  // the coach: a pumpkin
  const cx = 190; const cy = 200;
  for (const k of [-2, 2, -1, 1, 0]) {
    const off = k * 30; const rw = 42;
    const d = bz([[cx + off, cy - 68, 1], [cx + off + rw, cy - 40], [cx + off + rw * 0.9, cy + 30], [cx + off, cy + 60, 1], [cx + off - rw * 0.9, cy + 30], [cx + off - rw, cy - 40]], 0.9);
    p.layer(d, [{ d: `M${cx + off} ${cy - 62} Q${cx + off + 16} ${cy} ${cx + off} ${cy + 54}`, w: 0.6 }, fill(d, 'hatch', 5, 90, 0.4)], { w: 1.3 });
  }
  const win = bz([[cx - 40, cy - 30], [cx - 36, cy - 52], [cx - 8, cy - 54], [cx - 6, cy - 24]], 0.8);
  p.layer(win, [fill(win, 'diamonds', 7, 0, 0.5)], { w: 1.3 });
  const win2 = bz([[cx + 6, cy - 24], [cx + 8, cy - 54], [cx + 36, cy - 52], [cx + 40, cy - 30]], 0.8);
  p.layer(win2, [fill(win2, 'diamonds', 7, 0, 0.5)], { w: 1.3 });
  p.layer(rr(cx - 8, cy - 90, 16, 24, 3), [{ d: `M${cx} ${cy - 88} V${cy - 68}`, w: 0.6 }], { w: 1.2 });
  p.layer(rr(cx - 70, cy + 58, 160, 14, 6), [rivets(`M${cx - 60} ${cy + 65} H${cx + 80}`, 10, 1.6)], { w: 1.4 });
  p.layer(poly([[cx + 78, cy - 10], [cx + 120, cy + 6], [cx + 120, cy + 20], [cx + 78, cy + 16]]), [], { w: 1.1 });
  p.layer(circ(cx - 70, cy - 40, 10), [circles(cx - 70, cy - 40, [5], 0.7)], { w: 1.1 });
  p.layer(rr(cx - 64, cy - 30, 10, 60, 3), [], { w: 1.1 });
  wheel2(p, cx - 40, cy + 92, 38); wheel2(p, cx + 84, cy + 92, 30);
  const hill2 = bz([[-30, 404], [30, 360], [100, 368], [150, 404]]);
  void hill2;
  grass(p, 0, 400, 404, 16, 12);
  for (const x of [26, 360, 330]) flower(p, x, 400, 1.0, 6, 34);
}
function wheel2(p: Pic, cx: number, cy: number, R: number): void {
  p.layer(circ(cx, cy, R), [circles(cx, cy, [R * 0.84, R * 0.66, R * 0.18], 0.9), rays(cx, cy, R * 0.18, R * 0.66, 24, -90, 0.6), band(cx, cy, R * 0.66, R * 0.84, 24, 'round', [], { fw: 0.8 }).slice(0, 0), ringDots(cx, cy, R * 0.75, 12, R * 0.04, true)], { w: 1.4 });
}

const ALL2: Lesson[] = [
  lazyPic('m2-cats', 'Katte oral', 'A crowd of cats', catsCrowd),
  lazyPic('m2-owls', 'Uile oral', 'A crowd of owls', owlsCrowd),
  lazyPic('m2-mushrooms', 'Sampioene in die bos', 'Mushrooms in the woods', mushroomsPage),
  lazyPic('m2-eggs', 'Paaseiers', 'Easter eggs', easterEggs),
  lazyPic('m2-pumpkins', 'Pampoenland', 'Pumpkin patch', pumpkins),
  lazyPic('m2-snowflakes', 'Sneeuvlokke', 'Snowflakes', snowflakes),
  lazyPic('m2-christmas', 'Kerstyd', 'Merry Christmas', christmasPage),
  lazyPic('m2-cupcakes', 'Koppiekoeke', 'Cupcakes', cupcakes),
  lazyPic('m2-fruit', 'Vrugtemandjie', 'Fruit basket', fruitBasket),
  lazyPic('dense-rocket-stars', 'Vuurpyl tussen die sterre', 'Rocket among the stars', rocketMoon),
  lazyPic('m2-planets', 'Planete', 'Planets and comet', planets),
  lazyPic('m2-steam-octopus', 'Stoomkrakens', 'Steampunk octopus', steamOctopus),
  lazyPic('m2-steam-crab', 'Stoomkrap', 'Steampunk crab', steamCrab),
  lazyPic('m2-bouquet', 'Blompot', 'Bouquet in a vase', bouquet),
  lazyPic('m2-coach', 'Pampoenkoets', 'The pumpkin coach', coach),
];
const pick = (...ids: string[]): Lesson[] => ids.map((id) => ALL2.find((l) => l.id === id)!);
/** Pattern pages: crowds and ornate pictures. */
export const PATTERNS2: Lesson[] = pick('m2-cats', 'm2-owls', 'm2-mushrooms', 'm2-steam-octopus', 'm2-steam-crab', 'm2-bouquet');
/** Feasts and sweets. */
export const FESTIVE2: Lesson[] = pick('m2-eggs', 'm2-pumpkins', 'm2-snowflakes', 'm2-christmas', 'm2-cupcakes', 'm2-fruit', 'm2-coach');
export const SPACE2: Lesson[] = pick('dense-rocket-stars', 'm2-planets');
