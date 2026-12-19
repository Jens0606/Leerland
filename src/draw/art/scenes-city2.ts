// @ts-nocheck -- art code: shapes are checked by looking at them (contact sheets) and by the picture tests
// Streets, rows of houses, towers, castles, lighthouses and pagodas (built with kit2.ts).
import type { Lesson } from '../lessons';
import { Pic, at, bz, circ, circles, curve, ell, fill, inset, lazyPic, nest, petal, poly, radial, rays, ringDots, rivets, rr, rep, seam, spots, rings, star, turn, xf, leaf, bumps } from './kit2';
import { cloud, fence, flower, grass, ground, hill, palm, pine, rng, roundTree, skyline, sparkles, sun, windows } from './scenery2';

type Opt = { roof?: 'gable' | 'stepped' | 'bell' | 'flat' | 'tower'; wall?: 'bricks' | 'hatch' | 'plain' | 'planks'; floors?: number; cols?: number; door?: boolean; seed?: number; shop?: boolean };

/** One house: wall, roof, door, windows, chimney, flower boxes. x is the left edge, y the ground. */
function house(p: Pic, x: number, y: number, w: number, h: number, o: Opt = {}): void {
  const r = rng(o.seed ?? Math.round(x * 7 + y));
  const roofK = o.roof ?? (['gable', 'stepped', 'bell', 'flat'] as const)[Math.floor(r() * 4)];
  const wallK = o.wall ?? (['bricks', 'hatch', 'planks'] as const)[Math.floor(r() * 3)];
  const floors = o.floors ?? Math.max(2, Math.round(h / 30));
  const cols = o.cols ?? Math.max(2, Math.round(w / 22));
  const wall = rr(x, y - h, w, h, 0);
  const det: any[] = [];
  if (wallK === 'bricks') det.push(fill(wall, 'bricks', 9, 5, 0.45));
  else if (wallK === 'hatch') det.push(fill(wall, 'hatch', 4.5, 90, 0.45));
  else det.push(fill(wall, 'hatch', 6, 0, 0.5));
  p.layer(wall, det, { w: 1.1 });
  // roof
  const rh = Math.min(w * 0.55, 44);
  let roof: string;
  if (roofK === 'gable') roof = poly([[x - 4, y - h], [x + w / 2, y - h - rh], [x + w + 4, y - h]]);
  else if (roofK === 'stepped') {
    const n = 4;
    const pts: Array<[number, number]> = [[x, y - h]];
    for (let k = 0; k < n; k++) {
      const yy = y - h - (rh / n) * (k + 1) * 1.1;
      const xl = x + ((w / 2) / n) * (k + 1);
      pts.push([xl - w / 2 / n, yy + rh / n * 1.1], [xl - w / 2 / n, yy], [xl, yy]);
    }
    for (let k = n - 1; k >= 0; k--) {
      const yy = y - h - (rh / n) * (k + 1) * 1.1;
      const xr = x + w - ((w / 2) / n) * (k + 1);
      pts.push([xr, yy], [xr + w / 2 / n, yy], [xr + w / 2 / n, yy + rh / n * 1.1]);
    }
    pts.push([x + w, y - h]);
    roof = poly(pts);
  } else if (roofK === 'bell') roof = bz([[x, y - h, 1], [x + 2, y - h - rh * 0.4], [x + w * 0.3, y - h - rh * 0.55], [x + w / 2, y - h - rh, 1], [x + w * 0.7, y - h - rh * 0.55], [x + w - 2, y - h - rh * 0.4], [x + w, y - h, 1]], 0.8);
  else roof = rr(x - 3, y - h - 8, w + 6, 8, 1);
  p.layer(roof, [fill(roof, roofK === 'gable' || roofK === 'bell' ? 'shingles' : 'hatch', roofK === 'gable' || roofK === 'bell' ? 7 : 3.5, roofK === 'gable' || roofK === 'bell' ? 6 : 90, 0.5), ...(roofK === 'gable' || roofK === 'bell' || roofK === 'stepped' ? [{ d: circ(x + w / 2, y - h - rh * 0.4, Math.min(6, w * 0.12)), w: 0.8 }] : [])], { w: 1.1 });
  if (roofK !== 'flat' && r() < 0.6) {
    const cx = x + w * (r() < 0.5 ? 0.22 : 0.74);
    p.layer(rr(cx - 4, y - h - rh * 0.8, 9, rh * 0.6, 1), [fill(rr(cx - 4, y - h - rh * 0.8, 9, rh * 0.6, 1), 'bricks', 4.5, 3, 0.4)]);
    p.layer(rr(cx - 6, y - h - rh * 0.8 - 3, 13, 4, 1), []);
  }
  // windows, per floor, door at the bottom
  const doorW = Math.min(18, w * 0.34);
  const doorX = x + w * (0.3 + 0.4 * r());
  for (let j = 0; j < floors; j++) {
    const yy = y - h + 6 + j * ((h - 10) / floors);
    const hh = (h - 10) / floors - 6;
    for (let i = 0; i < cols; i++) {
      const cw = w / cols;
      const wx = x + cw * i + cw * 0.2;
      const ww = cw * 0.6;
      if (j === floors - 1 && wx + ww > doorX - 2 && wx < doorX + doorW + 2) continue;
      const wy = yy;
      const wh = Math.min(hh, ww * 1.6);
      const arched = r() < 0.4;
      const win = arched ? `M${wx} ${wy + wh} V${wy + ww / 2} A${ww / 2} ${ww / 2} 0 0 1 ${wx + ww} ${wy + ww / 2} V${wy + wh}Z` : rr(wx, wy, ww, wh, 1);
      p.layer(win, [{ d: `M${wx + ww / 2} ${wy} V${wy + wh} M${wx} ${wy + wh * 0.5} H${wx + ww}`, w: 0.5 }, nest(win, [0.82], 0.5)], { w: 0.9 });
      if (r() < 0.5) p.layer(rr(wx - 2, wy + wh, ww + 4, 4, 1), [spots([[wx + ww * 0.25, wy + wh + 2], [wx + ww * 0.5, wy + wh + 2], [wx + ww * 0.75, wy + wh + 2]], 0.9)], { w: 0.8 });
    }
  }
  const door = `M${doorX} ${y} V${y - 22} A${doorW / 2} ${doorW / 2} 0 0 1 ${doorX + doorW} ${y - 22} V${y}Z`;
  p.layer(door, [{ d: `M${doorX + doorW / 2} ${y - 22 - doorW / 2} V${y}`, w: 0.6 }, nest(door, [0.7], 0.6), spots([[doorX + doorW * 0.8, y - 10]], 1.1)], { w: 1 });
  p.layer(rr(doorX - 3, y - 2, doorW + 6, 3, 0), []);
}

/** A cobbled street / canal bank at the foot of a scene. */
function cobbles(p: Pic, y: number, y1 = 404): void {
  const d = `M-4 ${y} H404 V${y1} H-4Z`;
  p.layer(d, [fill(d, 'scales', 9, 0, 0.55)], { w: 1.1 });
}

function canalHouses(p: Pic): void {
  sun(p, 340, 54, 20); cloud(p, 90, 46, 0.8); cloud(p, 230, 30, 0.6);
  const widths = [52, 44, 58, 46, 54, 46, 56];
  const heights = [150, 176, 160, 186, 154, 170, 148];
  let x = -6;
  widths.forEach((w, i) => {
    house(p, x, 262, w, heights[i], { roof: (['stepped', 'bell', 'gable', 'stepped', 'bell', 'gable', 'stepped'] as const)[i], wall: (['bricks', 'hatch', 'bricks', 'planks', 'bricks', 'hatch', 'bricks'] as const)[i], seed: 100 + i, floors: Math.round(heights[i] / 42), cols: 2 });
    x += w + 1;
  });
  // quay, canal with waves, bridge rail
  p.layer(rr(-4, 262, 408, 10, 0), [rivets('M0 267 H400', 14, 1.2)], { w: 1.2 });
  const quay = `M-4 272 H404 V300 H-4Z`;
  p.layer(quay, [fill(quay, 'bricks', 16, 7, 0.5)], { w: 1.1 });
  const water = `M-4 300 H404 V404 H-4Z`;
  p.layer(water, [fill(water, 'waves', 9, 8, 0.55)], { w: 1.1 });
  // little boat and bicycle
  const hull = bz([[90, 330, 1], [104, 348], [180, 348], [196, 330, 1]], 0.8);
  p.layer(hull, [fill(hull, 'hatch', 4, 90, 0.5)], { w: 1.2 });
  p.layer(rr(120, 312, 36, 18, 3), [...windows(124, 315, 28, 12, 3, 1, 0.6, false, false)], { w: 1 });
  p.layer(poly([[96, 330], [190, 330], [186, 322], [100, 322]]), []);
  p.layer(rr(146, 296, 6, 18, 1), []);
  const hull2 = bz([[250, 356, 1], [262, 374], [340, 374], [354, 356, 1]], 0.8);
  p.layer(hull2, [fill(hull2, 'hatch', 4, 90, 0.5)], { w: 1.2 });
  p.layer(null, [{ d: 'M300 356 V320 M300 322 L336 354 L300 354Z', w: 1 }]);
  for (const bx of [44, 340]) {
    wheelBike(p, bx, 258);
  }
  // trees on the quay
  for (const tx of [150, 232]) roundTree(p, tx, 268, 0.62, 'scales');
}

function wheelBike(p: Pic, x: number, y: number): void {
  const r = 14;
  p.layer(circ(x, y - 4, r), [circles(x, y - 4, [r * 0.85, 3], 0.6), rays(x, y - 4, 3, r * 0.85, 16, -90, 0.4)], { w: 1 });
  p.layer(circ(x + 34, y - 4, r), [circles(x + 34, y - 4, [r * 0.85, 3], 0.6), rays(x + 34, y - 4, 3, r * 0.85, 16, -90, 0.4)], { w: 1 });
  p.layer(null, [{ d: `M${x} ${y - 4} L${x + 14} ${y - 22} H${x + 28} M${x + 14} ${y - 22} L${x + 18} ${y - 4} H${x} M${x + 18} ${y - 4} L${x + 28} ${y - 22} L${x + 34} ${y - 4} M${x + 28} ${y - 22} L${x + 26} ${y - 30} H${x + 32} M${x + 10} ${y - 24} H${x + 18}`, w: 1.4 }]);
}

function oldTown(p: Pic): void {
  sun(p, 60, 50, 18); cloud(p, 200, 40, 0.7); cloud(p, 330, 70, 0.6);
  // three rows from the back
  const r = rng(5);
  for (const [y, lo, hi, base] of [[170, 56, 86, 100], [236, 70, 100, 200], [304, 80, 110, 300]] as const) {
    let x = -14 + (y % 17);
    let k = 0;
    while (x < 400) {
      const w = 44 + r() * 26;
      const h = lo + r() * (hi - lo);
      house(p, x, y, w, h, { seed: base + k * 3 + y });
      x += w - 4 + r() * 8;
      k++;
    }
  }
  const st = `M-4 336 H404 V404 H-4Z`;
  p.layer(st, [fill(st, 'scales', 9, 0, 0.55)], { w: 1.1 });
  p.layer(null, [{ d: 'M60 360 q30 -10 60 0 M180 372 q30 -10 60 0 M290 356 q30 -10 60 0', w: 0.8 }]);
  for (const tx of [30, 360]) roundTree(p, tx, 392, 0.85, 'scales');
  sparkles(p, [[120, 20, 4], [300, 24, 4]]);
}


/** Crenellations: a battlement strip above a wall top. */
function battlement(x0: number, x1: number, y: number, mw = 8, mh = 7): string {
  let d = `M${x0} ${y}`;
  let x = x0;
  let up = true;
  while (x < x1) {
    const nx = Math.min(x1, x + mw);
    d += up ? ` V${y - mh} H${nx} V${y}` : ` H${nx}`;
    up = !up;
    x = nx;
  }
  return `${d} V${y + 1} H${x0}Z`;
}

/** A round castle tower with battlements, or a cone roof, windows. */
function tower(p: Pic, x: number, y: number, w: number, h: number, cone: boolean, seed = 1): void {
  const wall = rr(x, y - h, w, h, 0);
  p.layer(wall, [fill(wall, 'bricks', 9, 5, 0.45), ...windows(x + w * 0.25, y - h + 14, w * 0.5, h - 40, 1, Math.max(2, Math.round(h / 44)), 0.5, true, false)], { w: 1.2 });
  if (cone) {
    const roof = poly([[x - 6, y - h], [x + w / 2, y - h - w * 1.05], [x + w + 6, y - h]]);
    p.layer(roof, [fill(roof, 'shingles', 6, 5, 0.5), nest(roof, [0.0001], 0.1)], { w: 1.1 });
    p.layer(`M${x + w / 2} ${y - h - w * 1.05} V${y - h - w * 1.05 - 20} L${x + w / 2 + 14} ${y - h - w * 1.05 - 14} L${x + w / 2} ${y - h - w * 1.05 - 8}`, [], { w: 1 });
  } else {
    p.layer(rr(x - 4, y - h - 4, w + 8, 8, 1), [rivets(`M${x} ${y - h}H${x + w}`, 6, 1)], { w: 1 });
    const bt = battlement(x - 4, x + w + 4, y - h - 4, 7, 7);
    p.layer(bt, [fill(bt, 'bricks', 7, 4, 0.4)], { w: 1.1 });
  }
}

function fairyCastle(p: Pic): void {
  sun(p, 60, 56, 20); cloud(p, 330, 50, 0.9); cloud(p, 170, 28, 0.6);
  hill(p, [[-40, 330], [-10, 240], [60, 200], [120, 230], [140, 330]], 'hatch', 8, 60);
  hill(p, [[260, 330], [300, 220], [380, 190], [450, 240], [440, 330]], 'hatch', 8, -60);
  // back towers, curtain wall, keep
  tower(p, 138, 290, 36, 130, true);
  tower(p, 226, 290, 36, 130, true);
  const wall = rr(90, 210, 220, 80, 0);
  p.layer(wall, [fill(wall, 'bricks', 10, 6, 0.45)], { w: 1.2 });
  const bt = battlement(90, 310, 210, 11, 9);
  p.layer(bt, [fill(bt, 'bricks', 8, 5, 0.4)], { w: 1.1 });
  const keep = rr(160, 130, 80, 160, 0);
  p.layer(keep, [fill(keep, 'bricks', 10, 6, 0.45), ...windows(172, 148, 56, 100, 2, 3, 0.55, true, true)], { w: 1.3 });
  const kroof = poly([[152, 130], [200, 70], [248, 130]]);
  p.layer(kroof, [fill(kroof, 'shingles', 8, 6, 0.5), circles(200, 112, [7, 3], 0.7)], { w: 1.2 });
  p.layer(`M200 70 V40 L226 50 L200 60`, [], { w: 1 });
  tower(p, 62, 304, 44, 150, true);
  tower(p, 294, 304, 44, 150, true);
  tower(p, 100, 320, 30, 90, false);
  tower(p, 270, 320, 30, 90, false);
  // gate with portcullis, drawbridge, moat
  const gate = `M172 330 V282 A28 28 0 0 1 228 282 V330Z`;
  const gb = rr(130, 290, 140, 40, 0);
  p.layer(gb, [fill(gb, 'bricks', 10, 6, 0.45)], { w: 1.2 });
  p.layer(gate, [fill(gate, 'grid', 8, 0, 0.6), nest(gate, [0.88], 0.8)], { w: 1.3 });
  const moat = `M-4 330 H404 V370 H-4Z`;
  p.layer(moat, [fill(moat, 'waves', 8, 8, 0.55)], { w: 1.1 });
  const bridge = poly([[172, 330], [228, 330], [240, 372], [160, 372]]);
  p.layer(bridge, [fill(bridge, 'hatch', 6, 0, 0.6)], { w: 1.2 });
  p.layer(null, [{ d: 'M172 330 L150 296 M228 330 L250 296', w: 1.2 }]);
  const lawn = `M-4 372 H404 V404 H-4Z`;
  p.layer(lawn, [fill(lawn, 'fur', 8, 10, 0.5)], { w: 1.1 });
  for (const x of [30, 90, 250, 330, 380]) flower(p, x, 400, 0.9, 6, 20);
  roundTree(p, 30, 372, 0.8, 'scales'); roundTree(p, 372, 372, 0.8, 'scales');
  sparkles(p, [[110, 90, 4], [270, 78, 4], [30, 150, 4]]);
}

function lighthouse(p: Pic): void {
  sun(p, 322, 120, 30); cloud(p, 80, 56, 0.9); cloud(p, 330, 36, 0.6);
  // sea behind
  const bands: Array<[number, number, string]> = [[236, 280, 'scales'], [280, 330, 'waves']];
  for (const [a0, b0, k] of bands) { const d = `M-4 ${a0} q22 -8 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 V${b0} H-4Z`; p.layer(d, [fill(d, k, k === 'waves' ? 8 : 7, k === 'waves' ? 6 : 0, 0.6)], { w: 1.1 }); }
  // light beams: wedges that widen
  for (const sx of [-1, 1]) { const d = poly([[200 + sx * 16, 60], [200 + sx * 220, 4], [200 + sx * 220, 124]]); p.layer(d, [fill(d, 'hatch', 6, 0, 0.4)], { w: 0.9 }); }
  const lx = (y: number): number => 172 - (y - 110) * 0.105;
  const rx = (y: number): number => 228 + (y - 110) * 0.105;
  const ys = [110, 170, 230, 290, 340];
  for (let k = 0; k < ys.length - 1; k++) {
    const d = poly([[lx(ys[k]), ys[k]], [rx(ys[k]), ys[k]], [rx(ys[k + 1]), ys[k + 1]], [lx(ys[k + 1]), ys[k + 1]]]);
    const cx = 200; const wy = ys[k] + 16;
    p.layer(d, [k % 2 ? fill(d, 'hatch', 5, 0, 0.45) : fill(d, 'bricks', 12, 7, 0.4), ...windows(cx - 9, wy, 18, 26, 1, 1, 1, true, true)], { w: 1.3 });
  }
  p.layer(rr(150, 100, 100, 12, 2), [rivets('M154 106 H246', 8, 1.3)], { w: 1.3 });
  p.layer(rr(150, 82, 100, 18, 0), [{ d: Array.from({ length: 13 }, (_, k) => `M${156 + k * 7.5} 82 V100`).join(' '), w: 0.8 }, { d: 'M150 91 H250', w: 0.9 }], { w: 1 });
  const lant = rr(168, 40, 64, 42, 4);
  p.layer(lant, [...windows(172, 44, 56, 34, 4, 1, 0.8, true, true)], { w: 1.4 });
  const dome = bz([[160, 40, 1], [170, 20], [200, 8], [230, 20], [240, 40, 1]], 0.9);
  p.layer(dome, [fill(dome, 'scales', 6, 0, 0.5)], { w: 1.3 });
  p.layer(circ(200, 6, 4), [], { w: 1 });
  const door = `M186 340 V316 A14 14 0 0 1 214 316 V340Z`;
  p.layer(door, [nest(door, [0.7], 0.7), { d: 'M200 302 V340', w: 0.6 }], { w: 1.2 });
  // rocks, waves in front
  const r1 = bz([[84, 366], [100, 334], [160, 340], [200, 334], [250, 342], [304, 336], [330, 366], [300, 392], [160, 398]]);
  p.layer(r1, [fill(r1, 'bricks', 22, 12, 0.5), fill(r1, 'scales', 10, 0, 0.4)], { w: 1.5 });
  const r2 = bz([[-10, 392], [20, 362], [76, 362], [104, 392], [100, 410], [-10, 410]]);
  p.layer(r2, [fill(r2, 'hatch', 7, 50, 0.45)], { w: 1.3 });
  const r3 = bz([[300, 396], [330, 366], [380, 362], [410, 380], [410, 410], [300, 410]]);
  p.layer(r3, [fill(r3, 'hatch', 7, -50, 0.45)], { w: 1.3 });
  const w3 = `M-4 372 q22 -14 44 0 t44 0 t44 0 t44 0 t44 0 V410 H-4Z`;
  p.layer(w3, [fill(w3, 'waves', 6, 5, 0.5)], { w: 1.2, hide: false });
  p.layer(null, [{ d: 'M60 150 q8 -8 16 0 q8 -8 16 0 M310 190 q6 -6 12 0 q6 -6 12 0 M120 190 q6 -6 12 0 q6 -6 12 0', w: 1.1 }]);
  sparkles(p, [[44, 110, 4], [360, 70, 4]]);
}

/** A pagoda tier: a curved roof with upturned corners, a body with windows. */
function tier(p: Pic, cx: number, y: number, w: number, bodyH: number, k: number): void {
  const body = rr(cx - w * 0.36, y - bodyH, w * 0.72, bodyH, 0);
  p.layer(body, [fill(body, 'hatch', 4, 90, 0.45), ...windows(cx - w * 0.3, y - bodyH + 6, w * 0.6, bodyH - 10, 3, 1, 0.6, true, true)], { w: 1.1 });
  const roof = bz([[cx - w * 0.62, y - bodyH + 4, 1], [cx - w * 0.5, y - bodyH + 14], [cx - w * 0.22, y - bodyH + 4], [cx, y - bodyH - 12], [cx + w * 0.22, y - bodyH + 4], [cx + w * 0.5, y - bodyH + 14], [cx + w * 0.62, y - bodyH + 4, 1], [cx + w * 0.3, y - bodyH + 20], [cx - w * 0.3, y - bodyH + 20]], 0.9);
  p.layer(roof, [fill(roof, 'shingles', 6, 5, 0.5), rings([[cx - w * 0.6, y - bodyH + 8], [cx + w * 0.6, y - bodyH + 8]], 2)], { w: 1.2 });
  void k;
}

function pagoda(p: Pic): void {
  sun(p, 330, 70, 26); cloud(p, 70, 60, 0.9);
  // Mount Fuji
  const fuji = poly([[-20, 250], [160, 110], [240, 110], [420, 250]]);
  p.layer(fuji, [fill(fuji, 'hatch', 8, 70, 0.5)], { w: 1.2 });
  const cap = poly([[160, 110], [240, 110], [262, 132], [244, 126], [226, 140], [210, 126], [190, 142], [172, 126], [150, 134], [138, 132]]);
  p.layer(cap, [fill(cap, 'dots', 7, 1.2)], { w: 1.2 });
  hill(p, [[-40, 300], [30, 240], [120, 230], [200, 290], [190, 330], [60, 330]], 'scales', 9, 0);
  hill(p, [[220, 300], [300, 232], [390, 236], [440, 300], [430, 340], [260, 340]], 'scales', 9, 0);
  // pagoda tiers from the top
  const cx = 200;
  p.layer(`M${cx} 40 V70`, [], { w: 1.4 });
  for (let k = 0; k < 4; k++) p.layer(circ(cx, 46 + k * 5, 6 - k * 1.0 + 2), [], { w: 0.9 });
  const ys = [118, 164, 214, 268, 322];
  const ws = [60, 84, 108, 132, 160];
  for (let k = 0; k < 5; k++) tier(p, cx, ys[k] + 0, ws[k], 32, k);
  const base = rr(cx - 90, 322, 180, 18, 0);
  p.layer(base, [fill(base, 'bricks', 14, 6, 0.45)], { w: 1.2 });
  const steps = poly([[cx - 40, 340], [cx + 40, 340], [cx + 56, 372], [cx - 56, 372]]);
  p.layer(steps, [fill(steps, 'hatch', 6, 0, 0.6)], { w: 1.2 });
  const pond = `M-4 372 H404 V404 H-4Z`;
  p.layer(pond, [fill(pond, 'waves', 7, 8, 0.5)], { w: 1.1 });
  // cherry trees
  for (const [tx, ty, s] of [[40, 372, 1.0], [340, 372, 1.1], [100, 344, 0.7]] as const) {
    p.layer(bz([[tx - 6 * s, ty, 1], [tx - 4 * s, ty - 40 * s], [tx - 18 * s, ty - 62 * s], [tx + 18 * s, ty - 66 * s], [tx + 6 * s, ty - 40 * s], [tx + 7 * s, ty, 1]], 0.7), [{ d: `M${tx} ${ty} V${ty - 36 * s}`, w: 0.6 }], { w: 1.2 });
    const crown = bz([[tx - 46 * s, ty - 78 * s], [tx - 30 * s, ty - 112 * s], [tx + 4 * s, ty - 124 * s], [tx + 40 * s, ty - 108 * s], [tx + 52 * s, ty - 76 * s], [tx + 24 * s, ty - 54 * s], [tx - 22 * s, ty - 56 * s]]);
    p.layer(crown, [fill(crown, 'rings', 5.5 * s, 0, 0.7), nest(crown, [0.8], 0.6)], { w: 1.2 });
  }
  sparkles(p, [[110, 90, 4], [270, 150, 3]]);
}

/** Iso projection: (x, y, z) on the ground grid to the page. */
const ISO = (ox: number, oy: number) => (x: number, y: number, z = 0): [number, number] => [ox + (x - y) * 0.866, oy + (x + y) * 0.5 - z];

function isoBox(p: Pic, o: [number, number], x: number, y: number, w: number, d: number, h: number, seed: number, wallK: string): void {
  const P = ISO(o[0], o[1]);
  const r = rng(seed);
  // left face (y = y + d): spans x..x+w
  const L = poly([P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)]);
  const R = poly([P(x + w, y, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x + w, y, h)]);
  const T = poly([P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)]);
  const winsOn = (face: 'L' | 'R'): string[] => {
    const out: string[] = [];
    const cols = Math.max(2, Math.round((face === 'L' ? w : d) / 14));
    const rows = Math.max(2, Math.round(h / 16));
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const u0 = ((i + 0.2) / cols) * (face === 'L' ? w : d);
      const u1 = ((i + 0.8) / cols) * (face === 'L' ? w : d);
      const v0 = ((j + 0.2) / rows) * h;
      const v1 = ((j + 0.75) / rows) * h;
      const f = (u: number, v: number): [number, number] => (face === 'L' ? P(x + u, y + d, v) : P(x + w, y + u, v));
      if (j === 0 && i === 0 && face === 'L' && r() < 0.8) continue;
      out.push(poly([f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1)]));
    }
    return out;
  };
  p.layer(L, [fill(L, wallK === 'bricks' ? 'bricks' : 'hatch', wallK === 'bricks' ? 8 : 5, 60, 0.35), { d: winsOn('L').join(' '), w: 0.8 }], { w: 1.2 });
  p.layer(R, [fill(R, 'hatch', 4.5, -60, 0.35), { d: winsOn('R').join(' '), w: 0.8 }], { w: 1.2 });
  p.layer(T, [fill(T, 'diamonds', 7, 0, 0.4), nest(T, [0.8], 0.8)], { w: 1.2 });
  // roof hut / tank
  if (r() < 0.7) {
    const hx = x + w * 0.2; const hy = y + d * 0.2;
    const hw = w * 0.35; const hd = d * 0.35; const hh = 8;
    const hl = poly([P(hx, hy + hd, h), P(hx + hw, hy + hd, h), P(hx + hw, hy + hd, h + hh), P(hx, hy + hd, h + hh)]);
    const hr = poly([P(hx + hw, hy, h), P(hx + hw, hy + hd, h), P(hx + hw, hy + hd, h + hh), P(hx + hw, hy, h + hh)]);
    const ht = poly([P(hx, hy, h + hh), P(hx + hw, hy, h + hh), P(hx + hw, hy + hd, h + hh), P(hx, hy + hd, h + hh)]);
    p.layer(hl, [], { w: 1 }); p.layer(hr, [fill(hr, 'hatch', 3, -60, 0.4)], { w: 1 }); p.layer(ht, [], { w: 1 });
  }
}

function isoCity(p: Pic): void {
  const o: [number, number] = [200, 70];
  const P = ISO(o[0], o[1]);
  // ground tile with roads
  const G = poly([P(0, 0), P(300, 0), P(300, 300), P(0, 300)]);
  p.layer(G, [fill(G, 'dots', 12, 1.0)], { w: 1.4 });
  const road = (a: [number, number], b: [number, number], c: [number, number], d2: [number, number]) => { const q = poly([a, b, c, d2]); p.layer(q, [fill(q, 'hatch', 6, 30, 0.3)], { w: 0.9 }); };
  road(P(0, 140), P(300, 140), P(300, 160), P(0, 160));
  road(P(140, 0), P(160, 0), P(160, 300), P(140, 300));
  p.layer(null, [{ d: `M${P(0, 150).join(' ')} L${P(300, 150).join(' ')} M${P(150, 0).join(' ')} L${P(150, 300).join(' ')}`, w: 0.8 }, { d: Array.from({ length: 8 }, (_, k) => `M${P(130 + 0, 142 + 0).join(' ')}`).slice(0, 0).join(' '), w: 0.5 }]);
  // crosswalks
  const zebra: string[] = [];
  for (let k = 0; k < 6; k++) zebra.push(poly([P(112, 142 + k * 3.3), P(132, 142 + k * 3.3), P(132, 144 + k * 3.3), P(112, 144 + k * 3.3)]));
  for (let k = 0; k < 6; k++) zebra.push(poly([P(142 + k * 3.3, 112), P(144 + k * 3.3, 112), P(144 + k * 3.3, 132), P(142 + k * 3.3, 132)]));
  p.layer(null, [{ d: zebra.join(' '), w: 0.8 }]);
  // blocks, back (small x+y) to front
  const lots: Array<[number, number, number, number, number, string]> = [
    [10, 10, 60, 50, 90, 'bricks'], [75, 12, 50, 55, 130, 'hatch'], [14, 78, 54, 50, 60, 'hatch'], [78, 80, 44, 48, 100, 'bricks'],
    [172, 14, 56, 54, 70, 'hatch'], [236, 12, 50, 60, 110, 'bricks'], [172, 80, 52, 48, 120, 'bricks'], [234, 82, 52, 52, 56, 'hatch'],
    [14, 172, 56, 54, 100, 'hatch'], [78, 176, 46, 50, 70, 'bricks'], [14, 238, 52, 50, 50, 'bricks'], [78, 240, 44, 48, 140, 'hatch'],
    [172, 172, 52, 54, 84, 'bricks'], [234, 176, 50, 50, 64, 'hatch'], [174, 238, 50, 50, 120, 'hatch'], [236, 240, 48, 46, 76, 'bricks'],
  ];
  lots.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  lots.forEach(([x, y, w, d, h, k], i) => isoBox(p, o, x, y, w, d, h, 50 + i, k));
  // trees in the street
  for (const [tx, ty] of [[72, 150], [128, 152], [150, 70], [150, 200], [150, 260], [74, 150]] as Array<[number, number]>) {
    const [sx, sy] = P(tx, ty);
    p.layer(rr(sx - 2, sy - 14, 4, 14, 1), []);
    const c = circ(sx, sy - 26, 13);
    p.layer(c, [fill(c, 'scales', 5, 0, 0.5)], { w: 1 });
  }
  cloud(p, 70, 40, 0.6); cloud(p, 340, 36, 0.5);
}

function bakery(p: Pic): void {
  cloud(p, 70, 36, 0.6); cloud(p, 340, 40, 0.6);
  house(p, -10, 250, 90, 190, { roof: 'bell', wall: 'bricks', seed: 3, floors: 4, cols: 2 });
  house(p, 320, 250, 90, 170, { roof: 'stepped', wall: 'hatch', seed: 4, floors: 4, cols: 2 });
  // the shop
  const wall = rr(78, 100, 246, 150, 0);
  p.layer(wall, [fill(wall, 'bricks', 10, 6, 0.45), ...windows(96, 112, 210, 38, 5, 1, 0.55, true, true)], { w: 1.3 });
  const sign = rr(110, 160, 180, 26, 6);
  p.layer(sign, [nest(sign, [0.88], 0.8), { d: 'M130 173 H168 M176 166 V180 M186 173 H224 M232 166 V180 M242 173 H270', w: 1.6 }], { w: 1.3 });
  // striped awning
  const aw = bz([[84, 192, 1], [90, 190], [316, 190], [318, 192, 1], [320, 210], [300, 218], [280, 210], [260, 218], [240, 210], [220, 218], [200, 210], [180, 218], [160, 210], [140, 218], [120, 210], [100, 218], [80, 210]], 0.35);
  p.layer(aw, [fill(aw, 'stripes', 20, 90, 0.7)], { w: 1.3 });
  // shop window and door
  const win = rr(94, 222, 130, 28, 2);
  p.layer(win, [fill(win, 'diamonds', 10, 0, 0.35)], { w: 1.1 });
  const door = rr(252, 214, 44, 36, 2);
  p.layer(door, [nest(door, [0.8], 0.6), { d: 'M274 214 V250', w: 0.7 }], { w: 1.1 });
  // loaves in window
  for (let k = 0; k < 5; k++) { const bx = 112 + k * 22; const b = ell(bx, 240, 10, 5, 0); p.layer(b, [{ d: `M${bx - 6} 238 l3 5 M${bx - 1} 237 l3 6 M${bx + 4} 238 l3 5`, w: 0.7 }], { w: 0.9 }); }
  // shop sign and flowers
  p.layer(null, [{ d: 'M70 120 H78 M324 120 H332', w: 1 }]);
  for (const [bx, k] of [[84, 0], [300, 1]] as Array<[number, number]>) { void k; p.layer(rr(bx, 244, 30, 14, 2), [fill(rr(bx, 244, 30, 14, 2), 'hatch', 4, 60, 0.4)], { w: 1 }); flower(p, bx + 8, 244, 0.6, 5, 12); flower(p, bx + 22, 244, 0.6, 5, 14); }
  cobbles(p, 258);
  const bike = (x: number): void => wheelBike(p, x, 296);
  bike(130);
  p.layer(rr(200, 276, 52, 30, 3), [fill(rr(200, 276, 52, 30, 3), 'hatch', 5, 90, 0.5), { d: 'M200 286 H252', w: 0.8 }], { w: 1.1 });
  roundTree(p, 360, 262, 0.7, 'scales');
  sparkles(p, [[200, 60, 4], [140, 30, 3], [260, 70, 3]]);
  p.layer(null, [{ d: 'M60 340 q30 -10 60 0 M200 360 q30 -10 60 0 M300 340 q30 -10 60 0', w: 0.8 }]);
}

function cabin(p: Pic): void {
  // winter: snowy cabin, trees, snowflakes
  cloud(p, 80, 40, 0.7); cloud(p, 330, 54, 0.8);
  hill(p, [[-40, 260], [30, 190], [110, 150], [190, 200], [200, 270], [80, 280]], 'hatch', 9, 60);
  hill(p, [[180, 270], [260, 180], [340, 140], [440, 200], [440, 280], [280, 290]], 'hatch', 9, -60);
  const snow = bz([[-30, 290], [60, 270], [160, 280], [260, 268], [380, 280], [440, 290], [440, 404], [-30, 404]], 0.8);
  p.layer(snow, [fill(snow, 'dots', 10, 1.0)], { w: 1.3 });
  for (const [x, y, s] of [[40, 300, 1.2], [90, 310, 0.8], [350, 300, 1.1], [390, 312, 0.8]] as Array<[number, number, number]>) pine(p, x, y, s, 4);
  // log cabin
  const wall = rr(110, 200, 180, 100, 0);
  p.layer(wall, [fill(wall, 'hatch', 7, 0, 0.9), { d: Array.from({ length: 12 }, (_, k) => `M110 ${206 + k * 8} H290`).join(' '), w: 0.4 }, ...windows(124, 218, 60, 50, 2, 1, 0.7, false, true)], { w: 1.4 });
  const roof = poly([[96, 200], [200, 128], [304, 200]]);
  p.layer(roof, [fill(roof, 'shingles', 10, 7, 0.55), { d: 'M110 190 Q200 124 290 190', w: 1.5 }], { w: 1.4 });
  const snowRoof = bz([[96, 200, 1], [120, 186], [160, 160], [200, 128, 1], [240, 160], [280, 186], [304, 200, 1], [290, 206], [260, 196], [230, 206], [200, 196], [170, 206], [140, 196], [110, 206]], 0.6);
  p.layer(snowRoof, [fill(snowRoof, 'dots', 7, 1.0)], { w: 1.4 });
  p.layer(rr(238, 112, 20, 42, 1), [fill(rr(238, 112, 20, 42, 1), 'bricks', 7, 4, 0.4)], { w: 1.2 });
  p.layer(rr(234, 106, 28, 8, 2), [], { w: 1.2 });
  const door = `M214 300 V248 A18 18 0 0 1 250 248 V300Z`;
  p.layer(door, [nest(door, [0.7], 0.7), { d: 'M232 230 V300', w: 0.7 }, spots([[244, 276]], 1.2)], { w: 1.3 });
  p.layer(poly([[96, 200], [200, 128], [304, 200], [296, 204], [200, 136], [104, 204]]), []);
  for (const [x, y] of [[64, 214], [338, 230]] as Array<[number, number]>) void x, void y;
  // shutters, wreath, woodpile, snowman, lamp
  for (const x of [118, 160]) for (const sx of [-1, 1]) p.layer(rr(sx < 0 ? x - 6 : x + 26, 216, 8, 30, 1), [{ d: `M${sx < 0 ? x - 4 : x + 28} 220 V242`, w: 0.5 }], { w: 0.9 });
  p.layer(circ(232, 262, 13), [nest(circ(232, 262, 13), [0.6], 0.6), spots([[226, 256], [238, 258], [230, 268]], 1.6)], { w: 1.1 });
  for (let k = 0; k < 4; k++) for (let j = 0; j <= k; j++) { const x = 118 + (j - k / 2) * 17 + 140; const y = 296 - k * 15; p.layer(circ(x, y, 8), [circles(x, y, [5, 2], 0.5)], { w: 0.9 }); }
  // snowman
  p.layer(circ(64, 332, 22), [spots([[64, 326], [64, 336], [64, 346]], 1.6)], { w: 1.2 });
  p.layer(circ(64, 296, 15), [spots([[59, 293], [69, 293]], 1.4)], { w: 1.1 });
  p.layer(poly([[64, 297], [78, 300], [64, 302]]), [], { w: 1 });
  p.layer(rr(52, 278, 24, 6, 1), [], { w: 1 }); p.layer(rr(56, 266, 16, 13, 1), [fill(rr(56, 266, 16, 13, 1), 'hatch', 3, 80, 0.4)], { w: 1.1 });
  p.layer(null, [{ d: 'M42 318 L20 304 M86 318 L108 304', w: 1.5 }]);
  p.layer(rr(332, 308, 5, 50, 1), []); p.layer(circ(334.5, 308, 10), [circles(334.5, 308, [5], 0.7)], { w: 1.1 });
  // chimney smoke
  cloud(p, 262, 88, 0.45, false); cloud(p, 290, 60, 0.36, false);
  // fence and snowflakes
  fence(p, 20, 380, 360, 34, 14);
  const flakes: string[] = [];
  const r = rng(9);
  for (let k = 0; k < 34; k++) { const x = r() * 400; const y = r() * 260; const s = 5 + r() * 5; flakes.push(...Array.from({ length: 3 }, (_, j) => `M${x - s * Math.cos(j * 1.0472)} ${y - s * Math.sin(j * 1.0472)} L${x + s * Math.cos(j * 1.0472)} ${y + s * Math.sin(j * 1.0472)}`)); }
  p.layer(null, [{ d: flakes.join(' '), w: 0.6 }]);
  const lamp = (x: number): void => { p.layer(rr(x - 2, 300, 4, 54, 1), []); p.layer(rr(x - 8, 284, 16, 18, 3), [circles(x, 293, [4], 0.7)], { w: 1 }); };
  lamp(60);
}

function nightCity(p: Pic): void {
  // night: moon, stars, towers with lit windows, a bridge and water
  const moon = circ(320, 70, 34);
  p.layer(moon, [circles(320, 70, [26], 0.6), spots([[308, 60], [330, 78], [316, 84], [334, 56]], 2.5)], { w: 1.3 });
  const r = rng(77);
  const stars = [] as Array<[number, number, number]>;
  for (let k = 0; k < 18; k++) stars.push([r() * 260 + 10, r() * 110 + 10, 3 + r() * 3]);
  sparkles(p, stars);
  skyline(p, 0, 400, 300, 90, 190, 31);
  skyline(p, 0, 400, 310, 60, 120, 4);
  const spire = poly([[190, 310], [194, 130], [200, 90], [206, 130], [210, 310]]);
  p.layer(spire, [fill(spire, 'hatch', 5, 0, 0.5), { d: 'M194 160 H206 M193 200 H207 M192 240 H208', w: 0.8 }], { w: 1.2 });
  p.layer(null, [{ d: 'M200 90 V60', w: 1.4 }]);
  p.layer(circ(200, 58, 4), [], { w: 1 });
  // bridge
  p.layer(null, [{ d: 'M-4 320 H404', w: 1.4 }]);
  const deck = rr(-4, 320, 408, 12, 0);
  p.layer(deck, [rivets('M0 326 H400', 10, 1.3)], { w: 1.3 });
  for (let k = 0; k < 6; k++) { const x = 30 + k * 70; p.layer(rr(x - 5, 332, 10, 40, 1), [fill(rr(x - 5, 332, 10, 40, 1), 'hatch', 4, 90, 0.5)]); }
  p.layer(null, [{ d: 'M-4 280 Q100 300 200 280 Q300 300 404 280 M30 320 V292 M100 320 V296 M170 320 V284 M230 320 V284 M300 320 V296 M370 320 V292', w: 0.9 }]);
  const water = `M-4 372 H404 V404 H-4Z`;
  p.layer(water, [fill(water, 'waves', 7, 8, 0.5)], { w: 1.2 });
}

export const CITY2: Lesson[] = [
  lazyPic('c2-canal', 'Grachtehuise', 'Canal houses', canalHouses),
  lazyPic('c2-oldtown', 'Ou dorpie', 'Old town rows', oldTown),
  lazyPic('c2-castle', 'Towerkasteel', 'Fairy-tale castle', fairyCastle),
  lazyPic('c2-lighthouse', 'Vuurtoring', 'Lighthouse on the rocks', lighthouse),
  lazyPic('c2-pagoda', 'Pagode', 'Pagoda and cherry blossom', pagoda),
  lazyPic('c2-iso', 'Isometriese stad', 'Isometric city', isoCity),
  lazyPic('c2-bakery', 'Bakkery', 'The bakery', bakery),
  lazyPic('c2-cabin', 'Hut in die sneeu', 'Snowy cabin', cabin),
];
