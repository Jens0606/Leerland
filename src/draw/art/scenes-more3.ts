// @ts-nocheck -- art code: shapes are checked by looking at them (contact sheets) and by the picture tests
// Third batch: ornate birds, insects, sea creatures, still lifes. Built with kit2 like the others.
import type { Lesson } from '../lessons';
import { Pic, at, band, bz, circ, circles, curve, ell, fill, inset, lazyPic, leaf, mirror, nest, petal, poly, rays, ringDots, rr, rep, spots, star, turn, xf, lace } from './kit2';
import { cloud, flower, grass, hill, sparkles, rng } from './scenery2';

const rad = (a) => (a * Math.PI) / 180;
const mir = (d, cx = 200) => ({ ...d, d: mirror(d.d, cx), ...(d.within ? { within: mirror(d.within, cx) } : {}) });
function sym(p, outline, details = [], o = {}) {
  const mk = (d) => (typeof details === 'function' ? details(d) : details).flat();
  p.layer(outline, mk(outline), { w: o.w });
  const m = mirror(outline, 200);
  p.layer(m, typeof details === 'function' ? details(m) : details.flat().map((x) => mir(x)), { w: o.w });
}
/** A round backdrop of petals, arches and lace between r0 and r1. */
function halo(p, cx, cy, r0, r1, n = 24) {
  p.layer(circ(cx, cy, r1), [], { w: 1.6 });
  const m = (r1 - r0) / 3;
  p.layer(null, [circles(cx, cy, [r0, r0 + m, r0 + 2 * m], 0.8), band(cx, cy, r0, r0 + m, n, 'petal', [0.6], {}), band(cx, cy, r0 + m, r0 + 2 * m, n, 'arch', [0.55], { start: 180 / n, fw: 0.7 }), band(cx, cy, r0 + 2 * m, r1 - 2, n * 2, 'tri', [0.5], {}), ringDots(cx, cy, r0 + m * 1.5, n, 1.6, true, -90 + 180 / n)]);
}

// ---------------------------------------------------------------------------------------------------- peacock
function peacock(p) {
  const px = 200, py = 300;
  const feather = (ang, len, w, eyeAt) => {
    const sh = at(petal(len, w), px, py, 1, ang);
    const a = rad(ang);
    const P = (t, off = 0) => [px + Math.sin(a) * len * t + Math.cos(a) * off, py - Math.cos(a) * len * t + Math.sin(a) * off];
    const [ex, ey] = P(eyeAt);
    const spine = at(`M0 -${len * 0.08} V-${len * 0.98}`, px, py, 1, ang);
    const barbs = [];
    for (let t = 0.12; t < 0.95; t += 0.045) {
      const wd = w * 0.8 * Math.sin(Math.PI * Math.pow(t, 0.8)) * 0.9;
      const [x0, y0] = P(t);
      const [xl, yl] = P(t + 0.05, -wd);
      const [xr, yr] = P(t + 0.05, wd);
      barbs.push(`M${x0.toFixed(1)} ${y0.toFixed(1)} L${xl.toFixed(1)} ${yl.toFixed(1)} M${x0.toFixed(1)} ${y0.toFixed(1)} L${xr.toFixed(1)} ${yr.toFixed(1)}`);
    }
    p.layer(sh, [{ d: spine, w: 0.7 }, { d: barbs.join(' '), w: 0.5 }, nest(sh, [0.9], 0.6)], { w: 1.2 });
    const er = w * 0.55;
    const ey0 = ell(ex, ey, er, er * 1.35, ang);
    p.layer(ey0, [{ d: ell(ex, ey, er * 0.72, er * 0.95, ang) + ' ' + ell(ex, ey, er * 0.42, er * 0.58, ang), w: 0.7 }, { d: ell(ex, ey, er * 0.2, er * 0.28, ang), w: 1, dot: true }], { w: 1 });
  };
  // two rows of tail feathers, the outer ones first
  for (let k = 0; k < 15; k++) feather(-98 + k * (196 / 14), 188, 25, 0.8);
  for (let k = 0; k < 12; k++) feather(-90 + 8 + k * (164 / 11), 150, 22, 0.76);
  // body, neck and head
  const body = bz([[200, 224], [214, 236], [222, 270], [240, 316], [244, 360], [222, 392], [200, 396], [178, 392], [156, 360], [160, 316], [178, 270], [186, 236]]);
  p.layer(body, [fill(body, 'scales', 8, 0, 0.55), nest(body, [0.9], 0.7)], { w: 1.5 });
  const breast = bz([[200, 250], [216, 290], [220, 340], [200, 380], [180, 340], [184, 290]]);
  p.layer(breast, [fill(breast, 'feathers', 8, 0, 0.5)], { w: 1 });
  for (const s of [-1, 1]) {
    const wing = bz([[200 + s * 22, 290], [200 + s * 50, 320], [200 + s * 52, 368], [200 + s * 30, 388], [200 + s * 22, 340]]);
    p.layer(wing, [fill(wing, 'feathers', 7, 0, 0.5), nest(wing, [0.85], 0.6)], { w: 1.1 });
  }
  // legs
  p.layer(null, [{ d: 'M188 394 V416 M180 416 H196 M212 394 V416 M204 416 H220', w: 1.6 }]);
  // head and crest
  const head = circ(200, 214, 17);
  p.layer(head, [circles(200, 214, [12], 0.5)], { w: 1.4 });
  for (let k = 0; k < 7; k++) {
    const a = -60 + k * 20;
    const [x, y] = [200 + Math.sin(rad(a)) * 17, 214 - Math.cos(rad(a)) * 17];
    p.layer(null, [{ d: `M${x.toFixed(1)} ${y.toFixed(1)} L${(x + Math.sin(rad(a)) * 20).toFixed(1)} ${(y - Math.cos(rad(a)) * 22).toFixed(1)}`, w: 1 }, { d: circ(x + Math.sin(rad(a)) * 23, y - Math.cos(rad(a)) * 25, 3.2), w: 0.9 }]);
  }
  p.layer(poly([[193, 222], [207, 222], [200, 236]]), [], { w: 1.1 });
  p.layer(circ(193, 210, 2.6), [], { w: 0.9 }); p.layer(circ(207, 210, 2.6), [], { w: 0.9 });
  p.layer(null, [{ d: 'M190 196 Q200 190 210 196', w: 0.8 }]);
}

// ---------------------------------------------------------------------------------------------------- dragonfly
function dragonfly(p) {
  halo(p, 200, 200, 138, 194, 28);
  const cell = (d, a) => [fill(d, 'diamonds', a, 0, 0.5), nest(d, [0.9, 0.78], 0.6)];
  const wing = (up, long) => {
    const y = up ? 150 : 215;
    const d = bz([[212, y], [250, y + (up ? -34 : -10)], [318, y + (up ? -60 : -26) + (long ? 0 : 10)], [356, y + (up ? -34 : 16)], [330, y + (up ? 4 : 52)], [270, y + (up ? 26 : 64)], [216, y + (up ? 28 : 30)]]);
    return d;
  };
  for (const up of [true, false]) {
    const w = wing(up, up);
    sym(p, w, (d) => [fill(d, 'diamonds', up ? 14 : 16, 30, 0.5), nest(d, [0.92, 0.8], 0.6)], { w: 1.4 });
    // wing vein and the dark spot near the tip
    const t = up ? [330, 120] : [336, 200];
    p.layer(circ(t[0], t[1], 0.1), [], { w: 0 });
  }
  for (const [x, y] of [[326, 118], [326, 190]]) {
    sym(p, poly([[x - 12, y], [x + 12, y - 3], [x + 12, y + 4], [x - 12, y + 6]]), [], { w: 1 });
  }
  // body: head, thorax, a long ringed tail
  const thorax = ell(200, 188, 20, 34);
  p.layer(thorax, [fill(thorax, 'chevron', 7, 0, 0.5), nest(thorax, [0.85], 0.6)], { w: 1.5 });
  const tail = bz([[190, 218], [194, 300], [197, 350], [200, 372], [203, 350], [206, 300], [210, 218]], 0.6);
  p.layer(tail, [{ d: Array.from({ length: 16 }, (_, k) => `M${191 + k * 0.3} ${228 + k * 9} H${209 - k * 0.3}`).join(' '), w: 0.8 }, ringDots(200, 0, 0, 0, 0)].filter(Boolean), { w: 1.4 });
  p.layer(null, [{ d: Array.from({ length: 16 }, (_, k) => circ(200, 232 + k * 9, 1.4)).join(' '), dot: true }]);
  p.layer(circ(200, 140, 15), [circles(200, 140, [9], 0.6)], { w: 1.4 });
  for (const s of [-1, 1]) p.layer(circ(200 + s * 11, 134, 9), [circles(200 + s * 11, 134, [5.5, 2.5], 0.6)], { w: 1.2 });
  // legs and antennae
  p.layer(null, [{ d: 'M186 172 Q168 166 160 178 M214 172 Q232 166 240 178 M184 186 Q164 186 156 200 M216 186 Q236 186 244 200 M186 200 Q170 210 166 226 M214 200 Q230 210 234 226 M194 126 Q184 108 170 104 M206 126 Q216 108 230 104', w: 1 }]);
}

// ---------------------------------------------------------------------------------------------------- seahorse
function seahorse(p) {
  p.layer(circ(200, 200, 194), [], { w: 1.8 });
  // water rings and bubbles
  p.layer(null, [circles(200, 200, [182, 170], 0.7), band(200, 200, 170, 182, 36, 'round', [0.5]), ...[[60, 80, 14], [336, 110, 10], [330, 300, 16], [74, 280, 9], [110, 130, 6], [300, 200, 7]].map(([x, y, r]) => ({ d: circ(x, y, r) + ' ' + circ(x - r * 0.3, y - r * 0.3, r * 0.25), w: 0.8 }))]);
  const body = bz([[196, 70], [234, 70], [262, 96], [262, 130], [246, 160], [250, 196], [262, 236], [250, 282], [226, 316], [226, 346], [250, 356], [268, 340], [276, 312], [284, 332], [274, 366], [242, 378], [206, 360], [196, 322], [210, 284], [214, 244], [196, 210], [176, 170], [186, 140], [196, 118], [176, 100]], 0.9);
  p.layer(body, [fill(body, 'scales', 9, 0, 0.6), nest(body, [0.93], 0.8)], { w: 1.8 });
  // belly rings
  const rings = [];
  for (let k = 0; k < 11; k++) { const y = 160 + k * 15; rings.push(`M${200 + (k % 3) * 2} ${y} Q${222} ${y + 7} ${250 - k * 0.8} ${y + 2}`); }
  p.layer(null, [{ d: rings.join(' '), w: 1 }]);
  // snout and head crown
  const snout = bz([[190, 92], [150, 94], [122, 104], [122, 112], [150, 118], [190, 118]], 0.6);
  p.layer(snout, [{ d: 'M126 108 H186 M146 96 V116 M160 96 V116 M174 94 V118', w: 0.6 }], { w: 1.4 });
  const crown = [];
  for (let k = 0; k < 5; k++) crown.push(at(petal(26 - k * 2, 6), 198 + k * 11, 70 + k * 2, 1, -10 + k * 14));
  p.layer(null, crown.map((c) => ({ d: c, w: 1.2 })));
  p.layer(circ(196, 100, 12), [circles(196, 100, [8, 4], 0.7)], { w: 1.3 });
  // fin
  const fin = bz([[262, 190], [304, 170], [318, 210], [300, 250], [262, 240]], 0.8);
  p.layer(fin, [{ d: Array.from({ length: 9 }, (_, k) => `M262 ${200 + k * 5} Q${290} ${190 + k * 7} ${312 - Math.abs(k - 4) * 3} ${200 + k * 6}`).join(' '), w: 0.8 }], { w: 1.3 });
  // dorsal spines
  p.layer(null, [{ d: Array.from({ length: 8 }, (_, k) => at(petal(14, 5), 248 + (k > 3 ? 8 : 0) - k * 0.6, 120 + k * 16, 1, 90 + k * 3)).join(' '), w: 1 }]);
  // curled tail rings
  p.layer(null, [{ d: 'M262 330 Q270 322 276 334 M254 346 Q262 338 270 346', w: 0.8 }]);
  // seaweed: leafy fronds
  for (const [x, h, sg] of [[70, 130, 1], [104, 96, -1], [304, 110, 1], [336, 150, -1]]) {
    for (let j = 0; j < 5; j++) p.layer(at(leaf(34, 9), x + sg * 4, 352 - j * (h / 5), 1, -90 + sg * (30 + j * 8) * (j % 2 ? 1 : -1)), [{ d: at('M0 0 L34 0', x + sg * 4, 352 - j * (h / 5), 1, -90 + sg * (30 + j * 8) * (j % 2 ? 1 : -1)), w: 0.6 }], { w: 1.1 });
    p.layer(`M${x} 360 Q${x + sg * 8} ${360 - h / 2} ${x} ${352 - h}`, [], { w: 1.2, hide: false });
  }
}

// ---------------------------------------------------------------------------------------------------- fish bowl
function fishBowl(p) {
  const bowl = bz([[96, 90], [304, 90], [354, 160], [364, 250], [330, 330], [262, 372], [138, 372], [70, 330], [36, 250], [46, 160]], 0.95);
  p.layer(bowl, [], { w: 1.8 });
  // water, gravel and weed
  const water = bz([[84, 130], [316, 130], [348, 250], [322, 324], [260, 362], [140, 362], [78, 324], [52, 250]], 0.95);
  p.layer(water, [{ d: 'M70 130 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0', w: 1 }, fill(water, 'waves', 22, 0, 0.45)], { w: 0 });
  const gravel = 'M80 336 Q200 312 320 336 L262 372 H138Z';
  p.layer(gravel, [fill(gravel, 'rings', 9, 0, 0.6)], { w: 1.2 });
  const r = rng(9);
  for (const [x, h, s] of [[110, 170, 1], [136, 130, -1], [280, 180, -1], [306, 120, 1], [250, 100, 1]]) {
    for (let j = 0; j < 3; j++) {
      const pts = [[x + j * 7, 326]]; for (let k = 1; k <= 7; k++) pts.push([x + j * 7 + Math.sin(k * 0.9 + j) * 10 * s, 326 - (h / 7) * k * (0.8 + j * 0.1)]);
      p.layer(curve(pts), [], { w: 1.3 });
    }
  }
  // two fish
  const fish = (x, y, s, flip, pat) => {
    const body = xf(bz([[0, 0, 1], [30, -22], [74, -20], [100, 0], [74, 20], [30, 22]], 1), x, y, s, 0, flip);
    const tail = xf(bz([[100, 0, 1], [132, -30], [138, 0, 1], [132, 30]], 0.7), x, y, s, 0, flip);
    const top = xf(bz([[40, -20, 1], [58, -44], [82, -34], [74, -19, 1]], 0.7), x, y, s, 0, flip);
    const bot = xf(bz([[50, 20, 1], [58, 38], [72, 34], [70, 19, 1]], 0.7), x, y, s, 0, flip);
    p.layer(tail, [fill(tail, 'hatch', 3.5, 90, 0.5)], { w: 1.2 });
    p.layer(top, [fill(top, 'hatch', 3.5, 60, 0.5)], { w: 1.1 });
    p.layer(bot, [fill(bot, 'hatch', 3.5, 120, 0.5)], { w: 1.1 });
    p.layer(body, [fill(body, pat, 7 * s, 0, 0.55), nest(body, [0.86], 0.6)], { w: 1.5 });
    const eye = xf(circ(20, -4, 5), x, y, s, 0, flip);
    p.layer(eye, [{ d: xf(circ(20, -4, 2), x, y, s, 0, flip), dot: true }], { w: 1 });
    p.layer(null, [{ d: xf('M32 -18 Q38 0 32 18', x, y, s, 0, flip), w: 1 }]);
  };
  fish(110, 262, 1.1, false, 'scales');
  fish(296, 190, 0.85, true, 'diamonds');
  fish(86, 168, 0.6, false, 'chevron');
  // bubbles
  p.layer(null, [...[[160, 180, 8], [172, 156, 5], [150, 140, 4], [270, 240, 7], [258, 214, 4], [236, 262, 5]].map(([x, y, rr_]) => ({ d: circ(x, y, rr_) + ' ' + circ(x - rr_ * 0.3, y - rr_ * 0.3, rr_ * 0.25), w: 0.8 }))]);
  // table and rim
  const rim = rr(88, 76, 224, 16, 8);
  p.layer(rim, [{ d: 'M100 84 H300', w: 0.6 }], { w: 1.4 });
  const table = rr(40, 372, 320, 22, 6);
  p.layer(table, [fill(table, 'hatch', 5, 90, 0.5)], { w: 1.4 });
}

// ---------------------------------------------------------------------------------------------------- shells
function shells(p) {
  const cells = [[100, 100], [300, 100], [100, 300], [300, 300], [200, 200]];
  p.layer(rr(8, 8, 384, 384, 16), [nest(rr(8, 8, 384, 384, 16), [0.96], 0.7)], { w: 1.6 });
  // scallop
  const scallop = (cx, cy, s) => {
    const n = 11;
    const pts = [];
    pts.push([cx - 56 * s, cy + 36 * s, 1], [cx - 70 * s, cy + 4 * s]);
    for (let k = 0; k <= n; k++) { const a = rad(-180 + (180 / n) * k); pts.push([cx + Math.cos(a) * 72 * s, cy + 6 * s + Math.sin(a) * (62 + (k % 2 ? -5 : 4)) * s]); }
    pts.push([cx + 70 * s, cy + 4 * s], [cx + 56 * s, cy + 36 * s, 1]);
    const d = bz(pts, 0.6);
    p.layer(d, [rays(cx, cy + 34 * s, 10 * s, 66 * s, 18, -170, 0.7), { d: Array.from({ length: 6 }, (_, k) => `M${cx - 62 * s + k * 3} ${cy + 20 * s - k * 11 * s} Q${cx} ${cy - 5 * s - k * 12 * s} ${cx + 62 * s - k * 3} ${cy + 20 * s - k * 11 * s}`).join(' '), w: 0.5 }], { w: 1.4 });
    const hinge = poly([[cx - 30 * s, cy + 52 * s], [cx + 30 * s, cy + 52 * s], [cx + 22 * s, cy + 34 * s], [cx - 22 * s, cy + 34 * s]]);
    p.layer(hinge, [{ d: Array.from({ length: 6 }, (_, k) => `M${cx - 22 * s + k * 9 * s} ${cy + 36 * s} V${cy + 50 * s}`).join(' '), w: 0.6 }], { w: 1.2 });
  };
  // spiral snail shell
  const spiral = (cx, cy, s) => {
    const pts = [];
    for (let k = 0; k <= 40; k++) { const a = rad(k * 30); const r = (6 + k * 1.6) * s; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    const body = circ(cx, cy, 68 * s);
    p.layer(body, [{ d: curve(pts), w: 1.1 }, ...Array.from({ length: 9 }, (_, k) => ({ d: `M${cx} ${cy} L${(cx + Math.cos(rad(k * 40)) * 68 * s).toFixed(1)} ${(cy + Math.sin(rad(k * 40)) * 68 * s).toFixed(1)}`, w: 0.45 })), ringDots(cx, cy, 58 * s, 24, 1.4 * s, true)], { w: 1.5 });
    p.layer(circ(cx, cy, 12 * s), [circles(cx, cy, [6 * s], 0.7)], { w: 1.2 });
  };
  // conch
  const conch = (cx, cy, s) => {
    const body = xf(bz([[0, -64, 1], [34, -44], [58, -10], [66, 24], [40, 54], [4, 66], [-34, 46], [-62, 10], [-40, -34], [-18, -52]], 0.9), cx, cy, s);
    p.layer(body, [fill(body, 'waves', 9 * s, 0, 0.55), nest(body, [0.9, 0.7, 0.5, 0.3], 0.6)], { w: 1.6 });
    const spire = xf(bz([[-18, -52, 1], [-6, -78], [4, -96], [8, -78], [18, -52, 1]], 0.7), cx, cy, s);
    p.layer(spire, [{ d: xf('M-14 -58 H14 M-11 -68 H11 M-7 -80 H7', cx, cy, s), w: 0.8 }], { w: 1.3 });
    p.layer(xf(bz([[30, 40, 1], [46, 26], [40, 12], [18, 24]], 0.8), cx, cy, s), [], { w: 1.1 });
    p.layer(null, [{ d: Array.from({ length: 7 }, (_, k) => xf(petal(14, 5), cx, cy, s, 1 && 90 + k * 10).replace(/^/, '')).join(' '), w: 0.01 }].slice(0, 0));
  };
  const star1 = (cx, cy, s) => {
    const d = star(cx, cy, 62 * s, 26 * s, 5);
    p.layer(d, [rays(cx, cy, 6 * s, 56 * s, 5, -90, 0.9), ringDots(cx, cy, 16 * s, 5, 1.4, true, -90), ringDots(cx, cy, 34 * s, 5, 1.2, true, -90), ringDots(cx, cy, 46 * s, 5, 1.2, true, -90), ringDots(cx, cy, 26 * s, 5, 1.2, true, -54), ringDots(cx, cy, 40 * s, 5, 1.2, true, -54), circles(cx, cy, [6 * s], 0.7)], { w: 1.5 });
  };
  const urchin = (cx, cy, s) => {
    p.layer(null, [{ d: Array.from({ length: 36 }, (_, k) => { const a = rad(k * 10); return `M${(cx + Math.cos(a) * 44 * s).toFixed(1)} ${(cy + Math.sin(a) * 44 * s).toFixed(1)} L${(cx + Math.cos(a) * 62 * s).toFixed(1)} ${(cy + Math.sin(a) * 62 * s).toFixed(1)}`; }).join(' '), w: 1.1 }]);
    p.layer(circ(cx, cy, 46 * s), [circles(cx, cy, [34 * s, 22 * s], 0.7), rays(cx, cy, 4 * s, 46 * s, 10, -90, 0.7), ringDots(cx, cy, 40 * s, 40, 1.2 * s, true), ringDots(cx, cy, 28 * s, 20, 1.2 * s, true, -81)], { w: 1.5 });
    p.layer(circ(cx, cy, 8 * s), [], { w: 1 });
  };
  scallop(100, 82, 1);
  spiral(300, 100, 1);
  conch(100, 306, 0.9);
  star1(300, 296, 1);
  urchin(200, 200, 0.62);
  // fillers: small pearls, bubbles, dots
  p.layer(null, [ringDots(200, 200, 0, 1, 0), ...[[200, 58, 7], [200, 342, 7], [48, 200, 7], [352, 200, 7]].map(([x, y, r]) => ({ d: circ(x, y, r) + ' ' + circ(x, y, r * 0.45), w: 0.8 }))]);
}

// ---------------------------------------------------------------------------------------------------- teapot still life
function teapot(p) {
  p.layer(rr(8, 8, 384, 384, 16), [nest(rr(8, 8, 384, 384, 16), [0.96], 0.7)], { w: 1.6 });
  // tablecloth
  const cloth = 'M14 300 H386 V386 H14Z';
  p.layer(cloth, [fill(cloth, 'diamonds', 16, 0, 0.6), { d: 'M8 316 H392', w: 0.8 }], { w: 1.2 });
  // saucer-less cups, pot
  const pot = bz([[116, 190], [150, 170], [236, 170], [276, 190], [290, 240], [276, 290], [236, 304], [150, 304], [116, 290], [102, 240]], 0.95);
  const spout = bz([[96, 240, 1], [66, 238], [46, 200], [36, 176], [52, 180], [72, 206], [100, 214]], 0.7);
  const handle = bz([[284, 202], [334, 196], [344, 250], [318, 290], [282, 282]], 0.9);
  const handle2 = bz([[284, 220], [318, 218], [322, 250], [306, 270], [284, 266]], 0.9);
  p.layer(spout, [fill(spout, 'hatch', 5, 60, 0.5)], { w: 1.5 });
  p.layer(handle, [], { w: 1.5 });
  p.layer(handle2, [], { w: 1.2 });
  p.layer(pot, [fill(pot, 'lotus', 18, 0, 0.55), nest(pot, [0.92], 0.8)], { w: 1.8 });
  // belt and flowers
  p.layer(null, [{ d: 'M106 222 Q196 236 284 222 M104 262 Q196 278 286 262', w: 1.2 }, band(196, 244, 0, 0, 0, 'petal')]);
  for (const [x, y] of [[150, 242], [196, 246], [242, 242]]) p.layer(null, [band(x, y, 6, 20, 6, 'petal', [0.5], {}), circles(x, y, [5], 0.8)]);
  // lid
  const lid = bz([[134, 172], [150, 146], [196, 134], [242, 146], [258, 172]], 0.9);
  p.layer(lid, [fill(lid, 'scales', 8, 0, 0.5)], { w: 1.6 });
  p.layer(circ(196, 124, 11), [circles(196, 124, [5], 0.7)], { w: 1.5 });
  p.layer(rr(130, 168, 130, 8, 4), [], { w: 1.4 });
  // cups
  const cup = (x, y, s) => {
    const c = xf(bz([[0, 0, 1], [60, 0, 1], [56, 36], [30, 54], [4, 36]], 0.9), x, y, s);
    const h = xf(bz([[58, 8], [80, 8], [82, 30], [50, 34]], 0.9), x, y, s);
    const saucer = xf(bz([[-10, 56, 1], [70, 56, 1], [58, 68], [2, 68]], 0.6), x, y, s);
    p.layer(h, [], { w: 1.3 });
    p.layer(saucer, [{ d: xf('M4 62 H56', x, y, s), w: 0.6 }], { w: 1.3 });
    p.layer(c, [fill(c, 'dots', 9 * s, 1.3, 0.5), { d: xf('M4 14 H58', x, y, s), w: 0.7 }], { w: 1.5 });
  };
  cup(300, 292, 0.8);
  // fruit and cake on the table
  const plate = xf('M0 0 H110 Q104 14 55 14 Q6 14 0 0Z', 58, 300, 1);
  const cake = bz([[70, 296, 1], [74, 268], [100, 258], [126, 268], [130, 296, 1]], 0.6);
  p.layer(plate, [{ d: xf('M10 6 H100', 58, 300), w: 0.6 }], { w: 1.4 });
  p.layer(cake, [fill(cake, 'diamonds', 7, 0, 0.5)], { w: 1.4 });
  p.layer(circ(100, 254, 7), [{ d: circ(100, 254, 3), w: 0.6 }], { w: 1.2 });
  // steam and sparkles
  p.layer(null, [{ d: 'M60 140 Q50 120 66 106 Q80 92 64 72 M92 150 Q84 130 98 116 Q112 102 98 84', w: 1 }]);
  sparkles(p, [[320, 90, 7], [344, 130, 5], [60, 60, 5], [250, 60, 6]]);
  // wallpaper frieze on top
  p.layer(null, [{ d: Array.from({ length: 12 }, (_, k) => at(petal(32, 9), 22 + k * 32.5, 66, 1, 0)).join(' '), w: 1 }, { d: Array.from({ length: 12 }, (_, k) => circ(22 + k * 32.5, 40, 4)).join(' '), w: 0.8 }]);
}
const lace0 = () => 'M0 0Z';

export const MORE3: Lesson[] = [
  lazyPic('m3-peacock', 'Pronkende pou', 'Peacock in full display', peacock),
  lazyPic('m3-dragonfly', 'Naaldekoker', 'Dragonfly over the reeds', dragonfly),
  lazyPic('m3-seahorse', 'Seeperdjie', 'Seahorse', seahorse),
  lazyPic('m3-fishbowl', 'Vissie in \'n bak', 'Fish bowl', fishBowl),
  lazyPic('m3-teapot', 'Teepot en koppies', 'Teapot and cups', teapot),
];
