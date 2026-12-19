// @ts-nocheck -- art code: shapes are checked by looking at them (contact sheets) and by the picture tests
// Cars, trucks, trams, trains, motorbikes and ships, side on, in front of a scene (built with kit2.ts).
import type { Lesson } from '../lessons';
import { Pic, at, band, bz, circ, circles, curve, ell, fill, gear, inset, lazyPic, mirror, nest, petal, poly, radial, rays, ringDots, rivets, rr, rep, seam, spots, rings, star, turn, xf, leaf, sector, bumps } from './kit2';
import { cloud, fence, flower, grass, ground, hill, palm, pine, roundTree, skyline, sparkles, sun, windows } from './scenery2';

/** A wheel seen from the side: tyre with tread, rim with spokes or slots, hub with bolts. */
function wheel(p: Pic, cx: number, cy: number, R: number, kind: 'wire' | 'alloy' | 'disc' | 'spoke8' = 'wire'): void {
  p.layer(circ(cx, cy, R), [circles(cx, cy, [R * 0.86], 0.9), rays(cx, cy, R * 0.86, R, Math.round(R * 0.8), -90, 0.8)], { w: 1.3 });
  const rim = circ(cx, cy, R * 0.72);
  const det = [circles(cx, cy, [R * 0.66, R * 0.2, R * 0.1], 0.8)];
  if (kind === 'wire') det.push(rays(cx, cy, R * 0.2, R * 0.66, 32, -90, 0.5), rays(cx, cy, R * 0.2, R * 0.66, 32, -78.75, 0.5));
  else if (kind === 'alloy') det.push(band(cx, cy, R * 0.26, R * 0.62, 6, 'petal', [], { fw: 0.55 }), band(cx, cy, R * 0.26, R * 0.62, 6, 'petal', [0.55], { fw: 0.55, start: 30 }), ringDots(cx, cy, R * 0.16, 5, R * 0.035, true));
  else if (kind === 'spoke8') det.push(band(cx, cy, R * 0.2, R * 0.66, 8, 'round', [0.5], { fw: 0.6 }), ringDots(cx, cy, R * 0.14, 6, R * 0.03, true));
  else det.push(band(cx, cy, R * 0.22, R * 0.64, 12, 'tri', [0.5], { fw: 0.9 }), ringDots(cx, cy, R * 0.4, 12, R * 0.03, true));
  p.layer(rim, det, { w: 1 });
}

/** A fender: a crescent over a wheel. */
const fender = (cx: number, cy: number, R: number, w = 8): string =>
  `M${cx - R - 8} ${cy + R * 0.35} Q${cx - R - 10} ${cy - R - 8} ${cx} ${cy - R - 8} Q${cx + R + 10} ${cy - R - 8} ${cx + R + 8} ${cy + R * 0.35} L${cx + R + 8 - w} ${cy + R * 0.35} Q${cx + R + 6 - w} ${cy - R + 2} ${cx} ${cy - R + 2} Q${cx - R - 6 + w} ${cy - R + 2} ${cx - R - 8 + w} ${cy + R * 0.35}Z`;

function backdrop(p: Pic, o: { roadY: number; sunAt?: [number, number]; hills?: boolean; palms?: boolean } = { roadY: 300 }): void {
  if (o.sunAt) sun(p, o.sunAt[0], o.sunAt[1], 22);
  cloud(p, 110, 56, 0.9);
  cloud(p, 300, 40, 0.7);
  if (o.hills !== false) {
    hill(p, [[-30, 200], [40, 130], [110, 120], [190, 170], [210, 210], [100, 230]], 'hatch', 9, 60);
    hill(p, [[170, 220], [250, 150], [330, 128], [430, 170], [430, 240], [250, 250]], 'hatch', 9, -60);
    pine(p, 60, 210, 0.9, 4);
    pine(p, 100, 220, 0.7, 3);
    pine(p, 335, 224, 0.9, 4);
    pine(p, 372, 232, 0.7, 3);
  }
}

function roadAndFront(p: Pic, y: number): void {
  const road = `M-4 ${y} H404 V${y + 52} H-4Z`;
  p.layer(road, [fill(road, 'bricks', 22, 9, 0.6), { d: Array.from({ length: 9 }, (_, k) => `M${-10 + k * 50} ${y + 26} h28`).join(' '), w: 1 }], { w: 1 });
  const verge = `M-4 ${y + 52} H404 V404 H-4Z`;
  p.layer(verge, [fill(verge, 'fur', 8, 15, 0.5)], { w: 1 });
  fence(p, 6, 396, y + 96, 26, 13);
}

function vintageCar(p: Pic): void {
  const gy = 298;
  backdrop(p, { roadY: gy, sunAt: [330, 80] });
  roadAndFront(p, gy);
  // spare wheel and body
  wheel(p, 52, 236, 24, 'wire');
  const folded = bz([[68, 200], [74, 164], [104, 152], [136, 164], [140, 200]]);
  p.layer(folded, [fill(folded, 'hatch', 4, 30, 0.5), nest(folded, [0.7], 0.7)]);
  const body = bz([[64, 256, 1], [60, 218], [76, 198], [150, 196], [168, 190], [176, 202], [286, 204], [300, 214], [304, 240], [298, 256, 1], [180, 262], [120, 264]], 1);
  p.layer(body, [
    { d: 'M66 226 H296', w: 0.9 }, { d: 'M66 232 H294', w: 0.6 },
    { d: 'M176 204 V258 M96 200 V256 M96 226 H176', w: 0.9 },
    rings([[168, 238]], 3), rivets('M70 250 H296', 12, 1.2),
    fill(rr(180, 208, 100, 14, 3), 'hatch', 3, 80, 0.5),
    { d: 'M184 214 H276 M184 218 H276', w: 0.7 },
  ]);
  // seats
  p.layer(rr(104, 172, 56, 24, 8), [nest(rr(104, 172, 56, 24, 8), [0.8, 0.6], 0.7), fill(rr(104, 172, 56, 24, 8), 'diamonds', 7, 0, 0.5)]);
  // windscreen + steering wheel
  p.layer(poly([[170, 196], [176, 150], [190, 148], [186, 196]]), [{ d: 'M174 190 L180 154', w: 0.7 }]);
  p.layer(ell(158, 184, 12, 4, -30), [rays(158, 184, 2, 12, 8, 0, 0.6)], { w: 0.9 });
  // radiator, headlamp, hood details
  const rad = rr(288, 196, 24, 60, 6);
  p.layer(rad, [fill(rad, 'hatch', 3.5, 90, 0.5), nest(rad, [0.85], 0.7), rr(288, 190, 24, 8, 3)]);
  const lamp = circ(318, 204, 16);
  p.layer(lamp, [circles(318, 204, [12, 8, 3], 0.7), rays(318, 204, 3, 12, 16, 0, 0.5)], { w: 1.1 });
  p.layer(rr(310, 188, 16, 6, 3), []);
  p.layer(rr(292, 262, 46, 8, 4), [rivets('M296 266 H334', 7, 1)]);
  // louvres and exhaust
  p.layer(null, [{ d: Array.from({ length: 9 }, (_, k) => `M${196 + k * 10} 212 V222`).join(' '), w: 1 }]);
  p.layer(rr(190, 238, 96, 8, 4), [rivets('M196 242 H280', 10, 1.2)], { w: 1 });
  // wheels and fenders
  wheel(p, 112, 268, 34, 'wire');
  wheel(p, 256, 268, 34, 'wire');
  for (const cx of [112, 256]) p.layer(fender(cx, 268, 34), [seam(`M${cx - 36} 240 Q${cx} 222 ${cx + 36} 240`, 8, 3)], { w: 1.1 });
  p.layer(rr(150, 258, 70, 8, 3), [fill(rr(150, 258, 70, 8, 3), 'hatch', 3, 90, 0.5)]);
  grass(p, 0, 400, gy + 52, 18, 14);
  for (const x of [30, 90, 250, 340]) flower(p, x, 380, 0.9, 6, 34);
  sparkles(p, [[210, 110], [250, 90, 4], [60, 120, 4]]);
}


function raceCar(p: Pic): void {
  const gy = 292;
  // grandstand and flags
  const stand = `M-4 ${gy - 60} H404 V${gy} H-4Z`;
  p.layer(stand, [fill(stand, 'grid', 10, 0, 0.5)], { w: 1 });
  p.layer(null, [{ d: Array.from({ length: 20 }, (_, k) => `M${10 + k * 20} ${gy - 60} V${gy - 90} L${24 + k * 20} ${gy - 84} L${10 + k * 20} ${gy - 78}`).join(' '), w: 0.8 }]);
  sun(p, 70, 60, 20); cloud(p, 250, 50, 0.9); cloud(p, 360, 90, 0.6);
  skyline(p, 0, 400, gy - 60, 30, 70, 7);
  const track = `M-4 ${gy} H404 V404 H-4Z`;
  p.layer(track, [fill(track, 'bricks', 24, 12, 0.5)], { w: 1 });
  p.layer(null, [{ d: Array.from({ length: 9 }, (_, k) => `M${k * 46 - 6} ${gy + 12} h26 v6 h-26Z`).join(' '), w: 0.9 }]);
  // car: a long cigar-shaped racer, facing right
  const body = bz([[44, 262, 1], [40, 226], [62, 206], [104, 196], [140, 194], [176, 182], [212, 184], [236, 196], [286, 208], [350, 228], [372, 246, 1], [352, 262, 1], [200, 268]], 1);
  p.layer(body, [
    { d: 'M62 232 Q140 218 230 226 Q300 232 360 244', w: 0.9 },
    { d: 'M58 240 Q140 228 230 236 Q300 242 358 252', w: 0.6 },
    fill(rr(250, 214, 84, 20, 8), 'hatch', 4, 20, 0.5),
    rivets('M50 258 Q200 264 350 258', 9, 1.1),
    fill(bz([[44, 262], [40, 226], [62, 206], [96, 198], [96, 262]]), 'dots', 6, 1.1),
  ]);
  const cock = bz([[142, 196], [156, 170], [186, 160], [212, 168], [222, 192]]);
  p.layer(cock, [nest(cock, [0.76], 0.8), { d: 'M150 190 H216', w: 0.8 }]);
  p.layer(circ(184, 160, 15), [nest(circ(184, 160, 15), [0.72, 0.5], 0.8), { d: 'M172 160 H198', w: 0.8 }], { w: 1 });
  p.layer(poly([[216, 190], [228, 164], [236, 166], [230, 194]]), [{ d: 'M222 186 L231 168', w: 0.7 }]);
  p.layer(circ(256, 234, 18), [circles(256, 234, [14], 0.8), { d: 'M251 226 V242 M251 226 H259 Q262 230 259 234 H251', w: 1 }], { w: 1 });
  p.layer(ell(352, 238, 10, 12), [fill(ell(352, 238, 10, 12), 'hatch', 3, 90, 0.5)], { w: 1 });
  // exhausts
  p.layer(rr(96, 232, 70, 6, 3), [rivets('M102 235 H160', 8, 1)]);
  p.layer(rr(96, 242, 70, 6, 3), [rivets('M102 245 H160', 8, 1)]);
  // wings
  const rwing = poly([[28, 190], [66, 184], [70, 200], [32, 206]]);
  p.layer(rr(46, 198, 5, 34, 2), []);
  p.layer(rwing, [fill(rwing, 'hatch', 4, 80, 0.5)]);
  const fwing = poly([[352, 276], [398, 272], [398, 286], [356, 290]]);
  p.layer(fwing, [fill(fwing, 'hatch', 4, 80, 0.5)]);
  wheel(p, 112, 262, 38, 'alloy');
  wheel(p, 306, 268, 30, 'alloy');
  p.layer(rr(226, 268, 50, 6, 3), []);
  const pit = `M-4 ${gy + 40} H404 V404 H-4Z`;
  p.layer(pit, [fill(pit, 'diamonds', 16, 0, 0.5)]);
  p.layer(null, [{ d: `M0 ${gy + 40} H400`, w: 1.2 }]);
}

function truck(p: Pic): void {
  const gy = 290;
  backdrop(p, { roadY: gy, hills: true });
  roadAndFront(p, gy);
  // load bed with barrels and crates
  const bed = rr(40, 178, 190, 78, 4);
  p.layer(bed, [fill(bed, 'hatch', 7, 90, 0.7), rr(40, 178, 190, 8, 2), rivets('M46 250 H224', 12, 1.3)], { w: 1.2 });
  for (const [bx, by] of [[60, 150], [100, 150], [140, 150]] as const) {
    const bar = rr(bx, by, 32, 30, 5);
    p.layer(bar, [{ d: `M${bx} ${by + 8} H${bx + 32} M${bx} ${by + 22} H${bx + 32}`, w: 0.8 }, fill(bar, 'hatch', 3.5, 90, 0.4)]);
  }
  const crate = rr(172, 140, 50, 42, 2);
  p.layer(crate, [{ d: 'M172 140 L222 182 M222 140 L172 182', w: 0.8 }, nest(crate, [0.8], 0.8)]);
  // cab, hood
  const cab = bz([[236, 260, 1], [236, 160, 1], [256, 150, 1], [306, 150, 1], [326, 176], [336, 200], [388, 206, 1], [390, 256, 1]], 0.6);
  p.layer(cab, [rivets('M240 254 H386', 11, 1.2)]);
  p.layer(bz([[246, 160, 1], [252, 158], [298, 158], [314, 178], [318, 200, 1], [246, 200, 1]], 0.6), [{ d: 'M280 160 V198', w: 0.8 }, fill(rr(250, 164, 28, 32, 3), 'hatch', 6, 60, 0.4), fill(rr(284, 168, 26, 28, 3), 'hatch', 6, 60, 0.4)]);
  const grille = rr(350, 212, 36, 40, 4);
  p.layer(grille, [fill(grille, 'hatch', 3.4, 0, 0.6), nest(grille, [0.85], 0.8)]);
  p.layer(circ(342, 222, 8), [circles(342, 222, [5], 0.7)], { w: 1 });
  p.layer(rr(330, 260, 66, 10, 4), [rivets('M336 265 H390', 8, 1.2)]);
  p.layer(rr(236, 262, 150, 14, 3), [fill(rr(236, 262, 150, 14, 3), 'hatch', 4, 60, 0.5)]);
  p.layer(rr(268, 208, 38, 7, 3), []);
  p.layer(rr(300, 178, 8, 12, 2), []);
  wheel(p, 90, 276, 34, 'disc'); wheel(p, 168, 276, 34, 'disc'); wheel(p, 334, 276, 34, 'disc');
  for (const cx of [90, 168, 334]) p.layer(fender(cx, 276, 34, 7), [], { w: 1.1 });
  grass(p, 0, 400, gy + 52, 18, 14);
  for (const x of [40, 120, 270, 350]) flower(p, x, 384, 0.9, 5, 30);
}


/** A band of waves across the page: rows of scalloped crests (closed lens shapes between rows). */
function sea(p: Pic, y0: number, y1: number, gap = 12, seed = 0): void {
  const d = `M-4 ${y0} H404 V${y1} H-4Z`;
  p.layer(d, [fill(d, 'scales', gap * 0.6, 0, 0.7)], { w: 1 });
}

function tram(p: Pic): void {
  const gy = 300;
  sun(p, 330, 70, 20); cloud(p, 110, 50, 0.8);
  skyline(p, 0, 400, 250, 70, 150, 11);
  skyline(p, 10, 400, 262, 40, 90, 23);
  const st = `M-4 ${gy - 24} H404 V404 H-4Z`;
  p.layer(st, [fill(st, 'bricks', 18, 9, 0.5)], { w: 1 });
  // rails
  p.layer(null, [{ d: `M-4 ${gy + 30} H404 M-4 ${gy + 36} H404`, w: 1 }, { d: Array.from({ length: 30 }, (_, k) => `M${k * 14 - 4} ${gy + 36} l-4 12 h-6`).join(' '), w: 0.6 }]);
  // wires and pole
  p.layer(null, [{ d: 'M-4 60 Q200 80 404 60 M-4 70 Q200 90 404 70', w: 0.8 }]);
  p.layer(rr(18, 40, 7, 270, 2), [rivets('M21.5 50 V300', 18, 1.2)]);
  // body
  const body = rr(36, 136, 328, 138, 22);
  p.layer(body, [
    { d: 'M36 228 H364 M36 238 H364', w: 1 },
    fill(rr(36, 228, 328, 10, 0), 'hatch', 4, 45, 0.5),
    rivets('M50 250 H350', 12, 1.3),
  ], { w: 1.3 });
  const roof = rr(46, 122, 308, 20, 8);
  p.layer(roof, [fill(roof, 'hatch', 5, 90, 0.5)]);
  // pantograph
  p.layer(null, [{ d: 'M200 122 L170 82 L230 82 Z M170 82 L230 82 M180 70 H220 M200 82 L200 70 M185 96 L215 96', w: 0.9 }, { d: 'M170 82 L200 122 M230 82 L200 122', w: 0.9 }]);
  p.layer(rr(176, 62, 48, 8, 3), []);
  // destination board
  p.layer(rr(130, 142, 140, 22, 4), [{ d: 'M146 153 H254', w: 1.3 }, rivets('M134 144 H266', 10, 1)]);
  // windows
  const w1 = windows(50, 168, 300, 50, 6, 1, 0.82, true, true);
  p.layer(null, [w1]);
  // doors
  for (const x of [112, 262]) { const d = rr(x, 160, 36, 108, 6); p.layer(d, [{ d: `M${x + 18} 160 V268`, w: 0.9 }, fill(rr(x + 3, 164, 12, 52, 3), 'hatch', 4, 60, 0.4), fill(rr(x + 21, 164, 12, 52, 3), 'hatch', 4, 60, 0.4)], { w: 1.1 }); }
  p.layer(circ(60, 262, 6), [circles(60, 262, [3], 0.6)]);
  p.layer(circ(340, 262, 6), [circles(340, 262, [3], 0.6)]);
  for (const cx of [86, 126, 274, 314]) wheel(p, cx, gy + 22, 17, 'disc');
  p.layer(rr(76, 270, 62, 8, 3), []); p.layer(rr(262, 270, 62, 8, 3), []);
  grass(p, 0, 400, 404, 16, 12);
}

function locomotive(p: Pic): void {
  const gy = 280;
  sun(p, 336, 60, 20);
  hill(p, [[-30, 230], [40, 150], [120, 140], [210, 190], [200, 240], [90, 250]], 'hatch', 9, 60);
  hill(p, [[190, 240], [280, 160], [360, 150], [440, 200], [430, 260], [290, 270]], 'hatch', 9, -60);
  // viaduct
  const via = `M-4 ${gy - 36} H404 V${gy + 80} H-4Z`;
  p.layer(via, [fill(via, 'bricks', 16, 8, 0.5)], { w: 1.2 });
  for (let k = 0; k < 4; k++) { const x0 = 18 + k * 100; p.layer(`M${x0} ${gy + 80} V${gy + 24} A38 38 0 0 1 ${x0 + 76} ${gy + 24} V${gy + 80}Z`, [fill(`M${x0} ${gy + 80} V${gy + 24} A38 38 0 0 1 ${x0 + 76} ${gy + 24} V${gy + 80}Z`, 'hatch', 6, 80, 0.5)]); }
  p.layer(null, [{ d: `M-4 ${gy + 2} H404`, w: 1.4 }, { d: Array.from({ length: 28 }, (_, k) => `M${k * 15 - 4} ${gy + 2} v-6`).join(' '), w: 1 }]);
  // smoke
  cloud(p, 300, 108, 1.0, true); cloud(p, 250, 80, 0.7); cloud(p, 360, 130, 0.6);
  // tender (left) and engine facing right
  const tender = rr(24, 180, 90, 74, 4);
  p.layer(tender, [fill(tender, 'bricks', 16, 9, 0.6), rivets('M30 248 H108', 10, 1.2)], { w: 1.2 });
  p.layer(bz([[26, 182], [40, 160], [70, 150], [100, 158], [112, 182]]), [fill(bz([[26, 182], [40, 160], [70, 150], [100, 158], [112, 182]]), 'dots', 5, 1.3)]);
  const cab = rr(118, 140, 60, 114, 4);
  p.layer(cab, [rivets('M122 248 H174', 9, 1.2)], { w: 1.2 });
  p.layer(rr(112, 128, 72, 16, 3), [fill(rr(112, 128, 72, 16, 3), 'hatch', 4, 80, 0.5)]);
  p.layer(rr(130, 154, 36, 34, 14), [nest(rr(130, 154, 36, 34, 14), [0.7], 0.8), { d: 'M148 154 V188 M130 171 H166', w: 0.6 }], { w: 1 });
  const boiler = rr(178, 168, 170, 70, 14);
  p.layer(boiler, [{ d: 'M214 168 V238 M262 168 V238 M310 168 V238', w: 1.2 }, rivets('M220 172 H258', 7, 1), rivets('M268 172 H306', 7, 1), fill(rr(178, 196, 170, 10, 0), 'hatch', 4, 90, 0.5), rivets('M184 234 H342', 10, 1.2)], { w: 1.3 });
  const front = bz([[340, 168], [370, 172], [376, 200], [370, 232], [340, 238]]);
  p.layer(front, [nest(front, [0.8], 0.8), circles(356, 203, [10, 6, 2], 0.8), rivets('M344 172 Q370 180 372 200', 7, 1)], { w: 1.2 });
  p.layer(poly([[350, 170], [344, 140], [372, 140], [366, 170]]), [fill(poly([[350, 170], [344, 140], [372, 140], [366, 170]]), 'hatch', 4, 90, 0.5)]);
  p.layer(bz([[338, 140, 1], [342, 128], [378, 128], [382, 140, 1]]), []);
  const dome = bz([[236, 168, 1], [240, 148], [260, 140], [280, 148], [284, 168, 1]]);
  p.layer(dome, [nest(dome, [0.7], 0.8)]);
  p.layer(bz([[300, 168, 1], [304, 150], [322, 150], [326, 168, 1]]), []);
  p.layer(poly([[352, 228], [398, 266], [352, 266]]), [fill(poly([[352, 228], [398, 266], [352, 266]]), 'hatch', 4, 60, 0.5)]);
  p.layer(circ(384, 196, 0.1), []);
  p.layer(rr(374, 184, 14, 20, 4), [circles(381, 194, [4], 0.7)]);
  // underframe, wheels, rods
  p.layer(rr(112, 252, 250, 12, 2), [rivets('M120 258 H356', 10, 1.2)]);
  for (const cx of [210, 270, 330]) wheel(p, cx, 262, 30, 'spoke8');
  for (const cx of [136, 74]) wheel(p, cx, 268, 22, 'spoke8');
  p.layer(null, [{ d: 'M210 262 H330', w: 2.0 }]);
  p.layer(rr(288, 238, 48, 10, 4), []);
  grass(p, 0, 400, gy + 90, 20, 14);
  for (const x of [30, 100, 170, 260, 340]) flower(p, x, 392, 0.9, 6, 34);
}

function motorbike(p: Pic): void {
  const gy = 300;
  sun(p, 100, 80, 24); cloud(p, 300, 60, 0.9);
  hill(p, [[-30, 250], [30, 190], [110, 150], [170, 190], [200, 250], [80, 270]], 'hatch', 8, 70);
  hill(p, [[160, 260], [240, 180], [300, 130], [370, 170], [440, 240], [300, 275]], 'hatch', 8, -70);
  // cacti
  for (const [x, y, s] of [[54, 280, 1], [356, 284, 0.9]] as const) {
    const c = bz([[x - 7 * s, y, 1], [x - 8 * s, y - 50 * s], [x, y - 66 * s], [x + 8 * s, y - 50 * s], [x + 7 * s, y, 1]]);
    p.layer(c, [{ d: `M${x} ${y} V${y - 62 * s} M${x - 4 * s} ${y} V${y - 56 * s} M${x + 4 * s} ${y} V${y - 56 * s}`, w: 0.6 }]);
    const arm = bz([[x + 7 * s, y - 28 * s], [x + 22 * s, y - 30 * s], [x + 24 * s, y - 52 * s], [x + 17 * s, y - 52 * s], [x + 16 * s, y - 36 * s], [x + 7 * s, y - 36 * s]]);
    p.layer(arm, []);
  }
  const road = `M-4 ${gy} H404 V404 H-4Z`;
  p.layer(road, [fill(road, 'dots', 9, 1.2), { d: Array.from({ length: 6 }, (_, k) => `M${k * 80} 360 h40`).join(' '), w: 1.6 }], { w: 1.2 });
  p.layer(null, [{ d: 'M-4 340 H404', w: 1.2 }]);
  // bike: wheels
  wheel(p, 98, 286, 50, 'wire');
  wheel(p, 306, 286, 50, 'wire');
  // frame, engine, tank
  p.layer(null, [{ d: 'M98 286 L150 226 L222 224 L272 196 M150 226 L170 286 L224 286 L222 224 M306 286 L282 206 M98 286 L130 250', w: 2.2 }], { });
  const eng = rr(160, 232, 70, 54, 6);
  p.layer(eng, [fill(rr(166, 240, 58, 14, 0), 'hatch', 3.5, 0, 0.6), nest(eng, [0.88], 0.8), rivets('M166 280 H224', 8, 1.2), circles(195, 268, [8, 4], 0.8)], { w: 1.2 });
  p.layer(rr(170, 214, 50, 20, 3), [fill(rr(170, 214, 50, 20, 3), 'hatch', 4, 90, 0.5)]);
  const tank = bz([[170, 196, 1], [200, 168], [248, 172], [270, 196], [262, 216], [200, 222]], 1);
  p.layer(tank, [{ d: 'M184 200 Q220 184 256 200', w: 0.9 }, nest(tank, [0.74], 0.8), fill(bz([[170, 196, 1], [200, 168], [248, 172], [270, 196], [262, 216], [200, 222]]), 'hatch', 5, 70, 0.4)], { w: 1.2 });
  const seat = bz([[104, 214], [122, 196], [170, 198], [176, 216], [130, 226]]);
  p.layer(seat, [nest(seat, [0.7], 0.7), fill(seat, 'diamonds', 7, 0, 0.4)], { w: 1.2 });
  // fork, handlebar, headlamp, fender
  p.layer(poly([[272, 196], [284, 194], [316, 280], [304, 284]]), [{ d: 'M278 198 L308 282', w: 0.8 }]);
  p.layer(null, [{ d: 'M270 196 L262 168 L284 160 M262 168 H248', w: 2.0 }]);
  p.layer(circ(306, 226, 20), [circles(306, 226, [15, 9, 4], 0.8), rays(306, 226, 4, 15, 18, 0, 0.5)], { w: 1.1 });
  const fe = `M268 270 Q306 214 346 270 L340 270 Q306 228 274 270Z`;
  p.layer(fe, []);
  const fer = `M52 270 Q98 214 144 262 L138 266 Q98 226 58 272Z`;
  p.layer(fer, []);
  // exhaust
  p.layer(bz([[172, 286], [150, 296], [70, 300], [60, 290], [76, 284], [150, 288]]), [fill(bz([[172, 286], [150, 296], [70, 300], [60, 290], [76, 284], [150, 288]]), 'hatch', 4, 90, 0.5)], { w: 1.1 });
  p.layer(poly([[50, 244], [70, 238], [74, 250], [54, 256]]), [fill(poly([[50, 244], [70, 238], [74, 250], [54, 256]]), 'hatch', 3, 80, 0.5)]);
  grass(p, 0, 400, 404, 22, 14);
}

function galleon(p: Pic): void {
  sun(p, 330, 60, 22); cloud(p, 90, 50, 0.9); cloud(p, 230, 36, 0.6);
  p.layer(null, [{ d: 'M40 100 q8 -8 16 0 q8 -8 16 0 M300 120 q6 -6 12 0 q6 -6 12 0', w: 1 }]);
  sea(p, 300, 404, 12);
  // masts
  p.layer(null, [{ d: 'M200 70 V270 M120 110 V270 M290 120 V270', w: 2.2 }]);
  // sails
  const sail = (x0: number, x1: number, y0: number, y1: number, bulge: number): string => `M${x0} ${y0} Q${(x0 + x1) / 2} ${y0 + bulge} ${x1} ${y0} L${x1 - 4} ${y1} Q${(x0 + x1) / 2} ${y1 - bulge * 0.6} ${x0 + 4} ${y1}Z`;
  const sails = [sail(150, 250, 80, 150, 12), sail(138, 262, 154, 220, 14), sail(80, 160, 118, 176, 10), sail(250, 330, 128, 186, 10), sail(96, 144, 180, 226, 8), sail(262, 322, 192, 232, 8)];
  sails.forEach((d, i) => p.layer(d, [fill(d, i % 2 ? 'hatch' : 'grid', 7, i % 2 ? 80 : 0, 0.5), nest(d, [0.9], 0.7)], { w: 1.1 }));
  p.layer(poly([[200, 70], [232, 78], [200, 88]]), [fill(poly([[200, 70], [232, 78], [200, 88]]), 'hatch', 3, 60, 0.5)]);
  p.layer(poly([[120, 110], [146, 114], [120, 122]]), []);
  p.layer(poly([[290, 120], [316, 124], [290, 132]]), []);
  p.layer(rr(188, 62, 24, 10, 3), []);
  // rigging
  p.layer(null, [{ d: 'M200 90 L60 262 M200 90 L340 262 M120 130 L40 262 M290 140 L360 262 M200 76 L200 76', w: 0.6 }]);
  // hull
  const hull = bz([[28, 232, 1], [64, 276], [140, 296], [250, 296], [330, 276], [372, 232, 1], [352, 226], [300, 226], [260, 214], [140, 214], [100, 226], [44, 226]], 0.9);
  p.layer(hull, [fill(hull, 'hatch', 6, 3, 0.7), { d: 'M36 238 Q200 262 366 238 M48 254 Q200 280 354 254', w: 1 }], { w: 1.4 });
  const castle = bz([[300, 226, 1], [304, 190, 1], [366, 190, 1], [372, 232, 1]], 0.2);
  p.layer(castle, [fill(castle, 'bricks', 10, 6, 0.5), ...windows(310, 198, 50, 24, 4, 1, 0.5, true, false)], { w: 1.1 });
  p.layer(rr(300, 184, 68, 8, 1), [fill(rr(300, 184, 68, 8, 1), 'hatch', 4, 90, 0.5)]);
  const fcast = bz([[28, 232, 1], [32, 204, 1], [90, 204, 1], [100, 226, 1]], 0.2);
  p.layer(fcast, [fill(fcast, 'bricks', 10, 6, 0.5)], { w: 1.1 });
  p.layer(null, [rings([[60, 256], [90, 262], [120, 266], [150, 268], [180, 268], [210, 268], [240, 266], [270, 262], [300, 256], [330, 250]], 5.5)]);
  p.layer(null, [rings([[60, 256], [90, 262], [120, 266], [150, 268], [180, 268], [210, 268], [240, 266], [270, 262], [300, 256], [330, 250]], 2.5)]);
  // bowsprit and figurehead
  p.layer(poly([[28, 228], [-2, 208], [-2, 214], [30, 238]]), []);
  // waves in front
  const w1 = `M-4 296 q22 -22 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 V330 H-4Z`;
  p.layer(w1, [fill(w1, 'waves', 8, 6, 0.6)], { w: 1.1 });
  const w2 = `M-4 340 q22 -22 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 V404 H-4Z`;
  p.layer(w2, [fill(w2, 'scales', 8, 0, 0.6)], { w: 1.1 });
}

function sailboat(p: Pic, x: number, y: number, s: number, stripe: number): void {
  const hull = bz([[x - 50 * s, y, 1], [x - 36 * s, y + 18 * s], [x + 30 * s, y + 18 * s], [x + 54 * s, y, 1]], 0.8);
  p.layer(hull, [{ d: `M${x - 44 * s} ${y + 6 * s} H${x + 48 * s}`, w: 0.8 }, fill(hull, 'hatch', 4 * s, 90, 0.5)], { w: 1.2 });
  p.layer(`M${x} ${y} V${y - 120 * s}`, [], { w: 1.5 });
  const j = poly([[x + 4 * s, y - 4 * s], [x + 4 * s, y - 116 * s], [x + 46 * s, y - 8 * s]]);
  p.layer(j, [fill(j, stripe ? 'stripes' : 'hatch', 7 * s, stripe ? 60 : 90, 0.5), nest(j, [0.8], 0.8)], { w: 1.1 });
  const m = poly([[x - 4 * s, y - 4 * s], [x - 4 * s, y - 100 * s], [x - 42 * s, y - 8 * s]]);
  p.layer(m, [fill(m, 'hatch', 6 * s, 20, 0.5), nest(m, [0.8], 0.8)], { w: 1.1 });
  p.layer(poly([[x, y - 120 * s], [x + 16 * s, y - 116 * s], [x, y - 110 * s]]), []);
}

function regatta(p: Pic): void {
  sun(p, 80, 70, 24);
  cloud(p, 250, 60, 1.0); cloud(p, 360, 100, 0.6);
  // lighthouse far
  const lh = bz([[326, 200, 1], [332, 130, 1], [350, 130, 1], [356, 200, 1]], 0.1);
  p.layer(lh, [fill(lh, 'stripes', 12, 0, 0.6), { d: 'M330 160 H352 M328 180 H354', w: 0.8 }]);
  p.layer(rr(328, 118, 24, 12, 2), [{ d: 'M334 118 V130 M340 118 V130 M346 118 V130', w: 0.7 }]);
  p.layer(poly([[326, 118], [340, 100], [354, 118]]), []);
  sea(p, 200, 230, 10);
  const rows: Array<[number, number]> = [[200, 222], [230, 246]];
  void rows;
  const bands: Array<[number, number, string]> = [[200, 236, 'scales'], [236, 280, 'waves'], [280, 340, 'scales'], [340, 404, 'waves']];
  for (const [a, b, k] of bands) {
    const d = `M-4 ${a} q22 -${k === 'waves' ? 12 : 8} 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 V${b} H-4Z`;
    p.layer(d, [fill(d, k, k === 'waves' ? 8 : 7, k === 'waves' ? 6 : 0, 0.6)], { w: 1.1 });
    if (a === 200) { sailboat(p, 90, 232, 0.8, 1); sailboat(p, 230, 244, 0.9, 0); }
    if (a === 236) { sailboat(p, 300, 290, 1.0, 1); }
    if (a === 280) { sailboat(p, 130, 336, 1.2, 0); }
  }
  p.layer(null, [{ d: 'M30 60 q8 -8 16 0 q8 -8 16 0 M190 110 q6 -6 12 0 q6 -6 12 0 M330 50 q6 -6 12 0 q6 -6 12 0', w: 1 }]);
}

export const VEHICLES2: Lesson[] = [
  lazyPic('v2-vintage-car', 'Ou motor in die land', 'Vintage car in the country', vintageCar),
  lazyPic('v2-race-car', 'Renmotor', 'Racing car', raceCar),
  lazyPic('v2-truck', 'Gelaaide trok', 'Loaded truck', truck),
  lazyPic('v2-tram', 'Stadstram', 'City tram', tram),
  lazyPic('v2-loco', 'Stoomlokomotief op die brug', 'Steam locomotive on the viaduct', locomotive),
  lazyPic('v2-motorbike', 'Motorfiets in die woestyn', 'Motorbike in the desert', motorbike),
  lazyPic('v2-galleon', 'Seilskip', 'Sailing galleon', galleon),
  lazyPic('v2-regatta', 'Seilbootwedvaart', 'Sailing regatta', regatta),
];
