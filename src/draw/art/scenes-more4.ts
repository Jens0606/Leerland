// @ts-nocheck -- art code: shapes are checked by looking at them (contact sheets) and by the picture tests
// Fourth batch: balloons, tractor, biplane, gingerbread house, vegetable basket, an ornate clock.
import type { Lesson } from '../lessons';
import { Pic, at, band, bz, circ, circles, curve, ell, fill, gear, inset, lazyPic, leaf, nest, petal, poly, rays, ringDots, rr, spots, star, turn, xf, lace, rivets } from './kit2';
import { cloud, flower, grass, hill, sparkles, rng, roundTree, sun } from './scenery2';

const rad = (a) => (a * Math.PI) / 180;

// ---------------------------------------------------------------------------------------------------- hot-air balloons
function balloon(p, cx, top, W, H, kinds, bandsAt = [0.42, 0.5]) {
  const pw = (t) => (t < 0.62 ? W * Math.pow(Math.sin((t / 0.62) * (Math.PI / 2)), 0.75) : W * (1 - ((t - 0.62) / 0.38) * 0.72));
  const P = (t, u) => [cx + u * pw(t), top + t * H];
  const n = kinds.length;
  const gore = (a, b) => {
    const pts = [];
    for (let i = 0; i <= 14; i++) pts.push(P(i / 14, a));
    for (let i = 14; i >= 0; i--) pts.push(P(i / 14, b));
    return poly(pts);
  };
  const env = [];
  for (let i = 0; i <= 14; i++) env.push(P(i / 14, -1));
  for (let i = 14; i >= 0; i--) env.push(P(i / 14, 1));
  p.layer(poly(env), [], { w: 1.7 });
  for (let k = 0; k < n; k++) {
    const g = gore(-1 + (2 * k) / n, -1 + (2 * (k + 1)) / n);
    const f = kinds[k];
    p.layer(g, [f ? fill(g, f[0], f[1], f[2] ?? 0, 0.5) : null, nest(g, [0.88], 0.5)], { w: 1.1 });
  }
  // ribbons across
  for (const t of bandsAt) {
    const pts = []; for (let i = 0; i <= 16; i++) pts.push(P(t, -1 + (2 * i) / 16));
    const pts2 = pts.map(([x, y]) => [x, y + H * 0.05]);
    p.layer(null, [{ d: curve(pts, 0.8) + ' ' + curve(pts2, 0.8), w: 1.1 }, { d: curve(pts.map(([x, y]) => [x, y + H * 0.025]), 0.8), w: 0.5 }]);
  }
  // neck, ropes and basket
  const [nx0, ny] = P(1, -1), [nx1] = P(1, 1);
  const bw = W * 0.34, by = top + H + H * 0.2, bh = H * 0.14;
  p.layer(null, [{ d: `M${nx0} ${ny} L${cx - bw} ${by} M${nx1} ${ny} L${cx + bw} ${by} M${cx - W * 0.1} ${ny} L${cx - bw * 0.4} ${by} M${cx + W * 0.1} ${ny} L${cx + bw * 0.4} ${by}`, w: 0.8 }]);
  p.layer(poly([[nx0, ny], [nx1, ny], [nx1 - 1, ny + 5], [nx0 + 1, ny + 5]]), [], { w: 1 });
  const bas = rr(cx - bw, by, bw * 2, bh, 4);
  p.layer(bas, [fill(bas, 'grid', 5, 0, 0.5), { d: `M${cx - bw} ${by + bh * 0.2} H${cx + bw}`, w: 0.8 }], { w: 1.3 });
}
function balloons(p) {
  p.layer(null, []);
  // sky: sun and clouds
  sun(p, 330, 70, 24, 18);
  cloud(p, 70, 60, 1.2); cloud(p, 170, 140, 0.8); cloud(p, 340, 270, 1.1); cloud(p, 50, 310, 0.9);
  // distant hills with fields
  const h1 = bz([[-20, 404], [-20, 350], [60, 322], [150, 340], [240, 312], [330, 336], [420, 318], [420, 404]], 0.9);
  p.layer(h1, [fill(h1, 'bricks', 14, 7, 0.5)], { w: 1.2 });
  const h2 = bz([[-20, 404], [-20, 376], [90, 360], [200, 380], [310, 358], [420, 376], [420, 404]], 0.9);
  p.layer(h2, [fill(h2, 'waves', 12, 8, 0.5)], { w: 1.3 });
  const A = [['zig', 8], ['dots', 8, 1.4], ['hatch', 5, 70], ['diamonds', 8], ['stripes', 7], ['chevron', 8]];
  balloon(p, 262, 96, 74, 150, [A[0], A[1], A[2], A[3], A[4], A[5], A[0], A[1]]);
  balloon(p, 92, 170, 56, 112, [A[3], A[2], A[5], A[1], A[0], A[4]]);
  balloon(p, 356, 60, 30, 64, [A[4], A[0], A[3], A[1]], [0.45]);
  grass(p, 0, 400, 396, 16, 12);
  roundTree(p, 30, 392, 0.8); roundTree(p, 372, 392, 0.7);
}

// ---------------------------------------------------------------------------------------------------- tractor
function tractor(p) {
  sun(p, 322, 66, 26, 20);
  cloud(p, 80, 70, 1.2); cloud(p, 200, 40, 0.8); cloud(p, 340, 150, 0.9);
  const far = bz([[-20, 250], [60, 226], [150, 244], [250, 220], [340, 240], [420, 226], [420, 300], [-20, 300]], 0.9);
  p.layer(far, [fill(far, 'hatch', 5, 80, 0.5)], { w: 1.2 });
  roundTree(p, 330, 262, 0.9); roundTree(p, 36, 262, 0.7);
  // field in rows
  const field = 'M-10 290 H410 V404 H-10Z';
  const rows = Array.from({ length: 11 }, (_, k) => `M-10 ${296 + k * k * 0.9 + k * 6} Q200 ${288 + k * k * 0.9 + k * 6 + 6} 410 ${296 + k * k * 0.9 + k * 6}`).join(' ');
  p.layer(field, [{ d: rows, w: 0.9 }, fill(field, 'zig', 7, 0, 0.45)], { w: 1.2 });
  // the tractor
  const wheel = (x, y, R, tread) => {
    p.layer(circ(x, y, R), [circles(x, y, [R * 0.86, R * 0.58, R * 0.2], 0.8), rays(x, y, R * 0.2, R * 0.58, 8, -90, 1), ringDots(x, y, R * 0.39, 8, R * 0.045, true), band(x, y, R * 0.86, R, tread, 'tri', [0.5], { fw: 0.5 }), ringDots(x, y, R * 0.72, 16, R * 0.04, true)], { w: 1.8 });
  };
  const exhaust = rr(236, 134, 12, 62, 3);
  p.layer(exhaust, [{ d: 'M236 144 H248', w: 0.6 }], { w: 1.3 });
  p.layer(rr(232, 124, 20, 12, 3), [], { w: 1.3 });
  const hood = bz([[100, 210, 1], [102, 176], [124, 164], [250, 164], [270, 178], [270, 250, 1], [102, 250, 1]], 0.2);
  p.layer(hood, [{ d: Array.from({ length: 7 }, (_, k) => `M${112 + k * 6} 190 V232`).join(' '), w: 0.9 }, { d: 'M138 168 V246 M262 176 V248', w: 0.8 }, nest(hood, [0.92], 0.5)], { w: 1.7 });
  p.layer(circ(116, 178, 6), [], { w: 1 });
  const cab = poly([[270, 250], [270, 130], [286, 112], [382, 112], [392, 130], [392, 250]]);
  p.layer(cab, [], { w: 1.7 });
  const win = poly([[282, 144], [286, 124], [378, 124], [382, 144], [382, 222], [282, 222]]);
  p.layer(win, [{ d: 'M332 124 V222 M282 172 H382', w: 0.9 }, fill(win, 'diamonds', 10, 0, 0.4)], { w: 1.2 });
  p.layer(rr(268, 104, 126, 10, 4), [fill(rr(268, 104, 126, 10, 4), 'hatch', 4, 90, 0.4)], { w: 1.3 });
  p.layer(rr(268, 232, 126, 22, 3), [{ d: 'M280 243 H382', w: 0.7 }, ...Array.from({ length: 5 }, (_, k) => ({ d: circ(290 + k * 22, 243, 3), w: 0.7 }))].slice(0, 6), { w: 1.4 });
  wheel(316, 262, 62, 30);
  wheel(146, 292, 38, 20);
  // mudguard
  const guard = bz([[250, 214, 1], [274, 190], [330, 184], [378, 206], [384, 214]], 0.9);
  p.layer(guard, [], { w: 1.4 });
  // light, seat, hitch
  p.layer(circ(108, 206, 8), [circles(108, 206, [4], 0.6)], { w: 1.3 });
  p.layer(null, [{ d: 'M392 250 H410 M398 240 V262', w: 1.4 }]);
  // flowers & fence
  grass(p, 0, 400, 396, 14, 12);
  for (const x of [22, 70, 360]) flower(p, x, 398, 1, 6, 30);
  // crows
  p.layer(null, [{ d: 'M60 120 q6 -8 12 0 q6 -8 12 0 M110 96 q5 -7 10 0 q5 -7 10 0', w: 1 }]);
}

// ---------------------------------------------------------------------------------------------------- biplane
function biplane(p) {
  sun(p, 80, 70, 24, 20);
  cloud(p, 300, 56, 1.2); cloud(p, 70, 180, 1); cloud(p, 340, 140, 0.8);
  // patchwork fields below
  const fields = [[0, 300, 120, 340, 'stripes', 7], [120, 296, 250, 336, 'bricks', 12], [250, 292, 410, 330, 'hatch', 5], [-10, 336, 150, 404, 'dots', 9], [150, 330, 280, 404, 'zig', 7], [280, 326, 410, 404, 'cross', 9]];
  for (const [x0, y0, x1, y1, k, a] of fields) { const d = poly([[x0, y0], [x1, y0 - 4], [x1 + 6, y1], [x0 - 6, y1 + 4]]); p.layer(d, [fill(d, k, a, 40, 0.5)], { w: 1.4 }); }
  // plane (flying right, slightly tilted)
  const T = (d) => xf(d, 0, 0, 1, 0);
  // far wing and struts
  const wingU = rr(110, 120, 200, 22, 10), wingL = rr(118, 190, 190, 20, 10);
  // tail
  const fin = bz([[78, 168, 1], [66, 116], [92, 112], [112, 160]], 0.5);
  const stab = bz([[70, 176, 1], [40, 164], [40, 188], [78, 190, 1]], 0.5);
  p.layer(stab, [{ d: 'M46 172 L74 180', w: 0.8 }], { w: 1.3 });
  p.layer(fin, [{ d: 'M80 150 L86 120', w: 0.8 }], { w: 1.3 });
  // struts
  p.layer(null, [{ d: 'M140 142 L150 190 M170 142 L160 190 M270 142 L280 190 M300 142 L290 190 M150 142 L280 190 M280 142 L150 190', w: 1.3 }]);
  // lower wing
  p.layer(wingL, [{ d: Array.from({ length: 14 }, (_, k) => `M${128 + k * 13} 190 V210`).join(' '), w: 0.8 }, { d: 'M126 200 H300', w: 0.5 }], { w: 1.6 });
  // wheels and legs
  p.layer(null, [{ d: 'M196 232 L180 270 M240 232 L256 270 M176 272 H262', w: 1.5 }]);
  for (const x of [180, 258]) p.layer(circ(x, 276, 16), [circles(x, 276, [10, 4], 0.8), rays(x, 276, 4, 10, 8, -90, 0.6)], { w: 1.6 });
  // fuselage
  const body = bz([[352, 168, 1], [340, 148], [290, 136], [210, 138], [130, 150], [84, 170], [84, 180], [130, 196], [210, 208], [290, 210], [340, 196]], 0.9);
  p.layer(body, [fill(body, 'chevron', 14, 0, 0.5), { d: 'M110 170 H340 M110 178 H330', w: 0.7 }, nest(body, [0.9], 0.5)], { w: 1.8 });
  // cockpit
  p.layer(bz([[190, 140, 1], [200, 116], [238, 116], [250, 138, 1]], 0.7), [{ d: 'M220 118 V138', w: 0.8 }], { w: 1.4 });
  p.layer(circ(168, 160, 14), [circles(168, 160, [9, 4], 0.7), ringDots(168, 160, 11.5, 8, 1, true)], { w: 1.3 });
  // roundel and number
  p.layer(circ(280, 174, 16), [circles(280, 174, [11, 5], 0.7)], { w: 1.2 });
  // upper wing in front of the cockpit
  p.layer(wingU, [{ d: Array.from({ length: 15 }, (_, k) => `M${120 + k * 13} 120 V142`).join(' '), w: 0.8 }, { d: 'M118 131 H302', w: 0.5 }], { w: 1.6 });
  // engine cowl and propeller
  const cowl = bz([[352, 150, 1], [372, 156], [376, 176], [372, 192], [352, 198, 1]], 0.6);
  p.layer(cowl, [{ d: 'M362 154 V194', w: 0.8 }, ringDots(364, 174, 10, 6, 1.4, true, -90)], { w: 1.6 });
  p.layer(circ(380, 174, 5), [], { w: 1.3 });
  p.layer(bz([[378, 118, 1], [384, 140], [382, 174], [378, 208, 1], [374, 174], [374, 140]], 0.5), [], { w: 1.3 });
  p.layer(null, [{ d: 'M384 130 Q392 174 384 218', w: 0.7 }]);
  // swirl marks
  p.layer(null, [{ d: 'M30 140 H70 M20 150 H56 M44 210 H84', w: 1 }]);
}

// ---------------------------------------------------------------------------------------------------- gingerbread house
function gingerbread(p) {
  // sky, hills of snow and trees
  sparkles(p, [[60, 60, 6], [340, 50, 7], [300, 110, 5], [110, 120, 5], [200, 40, 5]]);
  const moon = circ(330, 90, 24);
  p.layer(moon, [circles(330, 90, [18, 10], 0.6)], { w: 1.2 });
  const snow = bz([[-20, 404], [-20, 330], [80, 316], [200, 330], [320, 312], [420, 326], [420, 404]], 0.9);
  p.layer(snow, [], { w: 1.4 });
  // house body
  const wall = rr(90, 190, 220, 140, 6);
  p.layer(wall, [fill(wall, 'bricks', 14, 7, 0.5), nest(wall, [0.96], 0.6)], { w: 1.8 });
  // snow roof
  const roof = poly([[70, 196], [200, 80], [330, 196]]);
  p.layer(roof, [fill(roof, 'shingles', 14, 10, 0.55)], { w: 1.8 });
  const icing = bz([[70, 196, 1], [90, 210], [112, 196], [134, 212], [156, 196], [178, 212], [200, 196], [222, 212], [244, 196], [266, 212], [288, 196], [310, 210], [330, 196, 1]], 0.9);
  p.layer(icing, [], { w: 1.5 });
  // candy on the roof
  p.layer(null, [...[[160, 158], [200, 132], [240, 158], [200, 176]].map(([x, y]) => ({ d: circ(x, y, 7) + ' ' + circ(x, y, 3), w: 0.8 })), { d: 'M168 126 L200 100 L232 126', w: 1.6 }]);
  // chimney
  const chim = rr(256, 84, 30, 60, 3);
  p.layer(chim, [fill(chim, 'bricks', 8, 4, 0.5)], { w: 1.5 });
  p.layer(bz([[252, 86, 1], [262, 74], [280, 74], [290, 86, 1]], 0.5), [], { w: 1.3 });
  // door
  const door = bz([[170, 330, 1], [170, 268], [186, 252], [214, 252], [230, 268], [230, 330, 1]], 0.4);
  p.layer(door, [{ d: 'M200 252 V330 M176 280 H224 M176 306 H224', w: 0.8 }, circles(218, 300, [4], 0.8)], { w: 1.7 });
  // windows with icing frames and shutters
  for (const x of [118, 252]) {
    const w = rr(x, 220, 40, 44, 4);
    p.layer(w, [{ d: `M${x + 20} 220 V264 M${x} 242 H${x + 40}`, w: 1 }, fill(w, 'diamonds', 8, 0, 0.4)], { w: 1.5 });
    p.layer(rr(x - 10, 220, 10, 44, 2), [{ d: `M${x - 10} 230 H${x}  M${x - 10} 242 H${x} M${x - 10} 254 H${x}`, w: 0.6 }], { w: 1.1 });
    p.layer(rr(x + 40, 220, 10, 44, 2), [{ d: `M${x + 40} 230 H${x + 50} M${x + 40} 242 H${x + 50} M${x + 40} 254 H${x + 50}`, w: 0.6 }], { w: 1.1 });
  }
  // candy canes beside the door and gumdrop path
  const cane = (x) => { p.layer(`M${x} 330 V268 Q${x} 246 ${x + 14} 246 Q${x + 28} 246 ${x + 28} 262 L${x + 20} 262 Q${x + 20} 254 ${x + 14} 254 Q${x + 8} 254 ${x + 8} 268 V330Z`, [{ d: Array.from({ length: 7 }, (_, k) => `M${x} ${322 - k * 10} L${x + 8} ${314 - k * 10}`).join(' '), w: 0.8 }], { w: 1.3 }); };
  cane(140); cane(246);
  p.layer(null, [...[[130, 350, 9], [170, 346, 8], [210, 352, 9], [252, 346, 8], [292, 352, 9]].map(([x, y, r]) => ({ d: ell(x, y, r * 1.3, r), w: 0.9 })), ...[[130, 350], [210, 352], [292, 352]].map(([x, y]) => ({ d: ell(x - 2, y - 2, 4, 2.4), w: 0.5 }))]);
  // fence
  const gx = [];
  for (let k = 0; k < 6; k++) gx.push(`M${20 + k * 14} 340 V310 L${27 + k * 14} 300 L${34 + k * 14} 310 V340Z`);
  for (let k = 0; k < 6; k++) gx.push(`M${318 + k * 14} 340 V310 L${325 + k * 14} 300 L${332 + k * 14} 310 V340Z`);
  p.layer(null, [{ d: gx.join(' '), w: 1.1 }, { d: 'M20 322 H104 M318 322 H402', w: 0.9 }]);
  // snow trees
  for (const [x, y, s] of [[40, 300, 1.1], [366, 296, 1], [330, 240, 0.7]]) {
    for (let k = 0; k < 4; k++) {
      const yb = y - k * 24 * s, w = (34 - k * 7) * s;
      p.layer(poly([[x - w, yb], [x, yb - 34 * s], [x + w, yb]]), [fill(poly([[x - w, yb], [x, yb - 34 * s], [x + w, yb]]), 'hatch', 4, 70, 0.45)], { w: 1.3 });
    }
  }
}

// ---------------------------------------------------------------------------------------------------- vegetable basket
function veg(p) {
  const r = rng(5);
  p.layer(rr(8, 8, 384, 384, 16), [nest(rr(8, 8, 384, 384, 16), [0.96], 0.7)], { w: 1.6 });
  const items = [];
  // behind: corn, leeks, carrots
  const carrot = (x, y, a, s) => { const d = at(bz([[0, 0, 1], [10, -8], [14, -60], [0, -110, 1], [-14, -60], [-10, -8]], 0.7), x, y, s, a); p.layer(d, [{ d: at(Array.from({ length: 8 }, (_, k) => `M-${10 - k} ${-16 - k * 11} H${10 - k}`).join(' '), x, y, s, a), w: 0.8 }], { w: 1.4 }); p.layer(null, [{ d: at('M0 0 Q-10 12 -16 24 M0 0 Q0 14 0 28 M0 0 Q10 12 16 24 M0 0 Q-20 8 -30 12 M0 0 Q20 8 30 12', x + Math.sin(rad(a)) * 0, y, s, a + 180), w: 0 }].slice(0, 0)); const lf = []; for (const k of [-24, -8, 8, 24]) lf.push(at(leaf(46, 7), x, y, s, a - 90 + k + 0)); };
  const leafTop = (x, y, a, s) => { for (const k of [-26, 0, 26]) { const d = at(petal(50, 8), x, y, s, a + k); p.layer(d, [{ d: at('M0 -4 V-46', x, y, s, a + k), w: 0.6 }], { w: 1.2 }); } };
  leafTop(150, 150, -12, 1); leafTop(222, 140, 4, 1.1); leafTop(290, 150, 14, 1);
  carrot(168, 160, 174, 1.0); carrot(226, 150, 180, 1.1); carrot(278, 160, -174, 1.0);
  // cabbage, tomatoes, peas, radishes
  const cabbage = (x, y, R) => { p.layer(circ(x, y, R), [band(x, y, R * 0.25, R, 9, 'leaf', [0.7], { fw: 1.3 }), circles(x, y, [R * 0.55, R * 0.25], 0.7)], { w: 1.7 }); };
  const tomato = (x, y, R) => { p.layer(circ(x, y, R), [{ d: `M${x - R * 0.7} ${y - R * 0.2} Q${x} ${y + R * 0.2} ${x + R * 0.7} ${y - R * 0.2}`, w: 0.6 }, { d: ell(x - R * 0.4, y - R * 0.3, R * 0.2, R * 0.1, -30), w: 0.7 }], { w: 1.6 }); p.layer(star(x, y - R * 0.8, R * 0.36, R * 0.12, 5, -90), [], { w: 1.1 }); };
  const radish = (x, y, R) => { p.layer(bz([[x, y + R * 1.7, 1], [x + R, y + R * 0.4], [x + R * 0.8, y - R * 0.4], [x, y - R], [x - R * 0.8, y - R * 0.4], [x - R, y + R * 0.4]], 0.9), [{ d: `M${x} ${y + R * 1.7} q3 8 -2 16`, w: 0.7 }, nest(bz([[x, y + R * 1.7, 1], [x + R, y + R * 0.4], [x + R * 0.8, y - R * 0.4], [x, y - R], [x - R * 0.8, y - R * 0.4], [x - R, y + R * 0.4]], 0.9), [0.7], 0.5)], { w: 1.4 }); for (const a of [-20, 0, 20]) p.layer(at(petal(32, 6), x, y - R * 0.9, 1, a), [], { w: 1.1 }); };
  cabbage(112, 220, 44);
  tomato(190, 236, 30); tomato(250, 232, 28); tomato(222, 200, 26);
  radish(300, 210, 18); radish(326, 222, 16);
  // peas pod
  const pod = bz([[60, 236, 1], [100, 214], [150, 250], [100, 264]], 0.7);
  // basket
  const bas = bz([[40, 270, 1], [360, 270, 1], [340, 372], [60, 372]], 0.2);
  p.layer(bas, [fill(bas, 'bricks', 22, 8, 0.7), { d: Array.from({ length: 7 }, (_, k) => `M${60 + k * 46} 270 L${70 + k * 42} 372`).join(' '), w: 0.7 }, nest(bas, [0.96], 0.6)], { w: 1.8 });
  const rim = rr(30, 258, 340, 22, 11);
  p.layer(rim, [{ d: Array.from({ length: 30 }, (_, k) => `M${44 + k * 11} 258 L${40 + k * 11} 280`).join(' '), w: 0.7 }], { w: 1.7 });
  // leaves and flowers decorating
  for (const [x, y, a] of [[44, 340, -30], [356, 340, 30]]) p.layer(at(leaf(40, 10), x, y, 1, a - 90), [], { w: 1.1 });
  sparkles(p, [[40, 50, 6], [360, 50, 6]]);
}

// ---------------------------------------------------------------------------------------------------- clock
function clock(p) {
  const cx = 200, cy = 210;
  // wall panel with scrolls
  p.layer(rr(8, 8, 384, 384, 16), [nest(rr(8, 8, 384, 384, 16), [0.96], 0.7)], { w: 1.6 });
  // outer ring of leaves and petals
  p.layer(circ(cx, cy, 178), [circles(cx, cy, [170], 0.7)], { w: 1.8 });
  p.layer(null, [band(cx, cy, 150, 168, 48, 'petal', [0.5], {}), circles(cx, cy, [150], 1), ringDots(cx, cy, 160, 48, 1, true, -90 + 3.75)]);
  p.layer(circ(cx, cy, 140), [circles(cx, cy, [134, 112, 104], 0.8)], { w: 1.5 });
  // numerals as bold ornaments and minute ticks
  const ticks = [];
  for (let k = 0; k < 60; k++) { const a = rad(-90 + k * 6); const r0 = k % 5 === 0 ? 112 : 124; ticks.push(`M${(cx + Math.cos(a) * r0).toFixed(1)} ${(cy + Math.sin(a) * r0).toFixed(1)} L${(cx + Math.cos(a) * 132).toFixed(1)} ${(cy + Math.sin(a) * 132).toFixed(1)}`); }
  p.layer(null, [{ d: ticks.join(' '), w: 0.9 }]);
  for (let k = 0; k < 12; k++) {
    const a = -90 + k * 30; const x = cx + Math.cos(rad(a)) * 90, y = cy + Math.sin(rad(a)) * 90;
    p.layer(circ(x, y, 12), [circles(x, y, [8], 0.7), band(x, y, 0, 0, 0, 'petal')].slice(0, 2), { w: 1.2 });
  }
  // sunburst centre
  p.layer(circ(cx, cy, 70), [band(cx, cy, 20, 70, 24, 'petal', [0.6, 0.3], {}), circles(cx, cy, [20], 0.8)], { w: 1.4 });
  // hands
  const hand = (len, w, a, tail) => { const d = at(bz([[0, 22, 1], [w, 6], [w * 0.5, -len * 0.5], [0, -len, 1], [-w * 0.5, -len * 0.5], [-w, 6]], 0.6), cx, cy, 1, a); p.layer(d, [{ d: at(`M0 14 V${-len * 0.8}`, cx, cy, 1, a), w: 0.6 }], { w: 1.6 }); };
  hand(78, 9, 300); hand(112, 6, 60);
  p.layer(circ(cx, cy, 10), [circles(cx, cy, [4], 0.7)], { w: 1.6 });
  p.layer(circ(cx, 20, 9), [circles(cx, 20, [4], 0.6)], { w: 1.4 });
  // pendulum case under the dial
  const cs = bz([[140, 382, 1], [150, 360], [250, 360], [260, 382, 1]], 0.4);
  p.layer(cs, [{ d: 'M170 372 H230', w: 0.7 }], { w: 1.4 });
}

export const MORE4: Lesson[] = [
  lazyPic('m4-balloons', 'Lugballonne', 'Hot-air balloons', balloons),
  lazyPic('m4-tractor', 'Trekker in die land', 'Tractor in the field', tractor),
  lazyPic('m4-gingerbread', 'Peperkoekhuis', 'Gingerbread house', gingerbread),
  lazyPic('m4-clock', 'Pronkhorlosie', 'Ornate clock', clock),
];
