// Sea pictures: dolphin, whale, shark, turtle, octopus, seahorse (detailed, level 4).
import { ellipsePath, hatch, scales, dots, fur, waves } from '../pattern';
import type { Lesson, Piece } from '../lessons';

const n1 = (n: number): string => String(Math.round(n * 10) / 10);
type Map2 = (x: number, y: number) => [number, number];

/** Moves every point of a path (absolute M L C Q A Z only) through a mapping; arc radii are scaled by sc. */
function xf(d: string, m: Map2, sc = 1, rotDeg = 0): string {
  return d.replace(/([MLCQAZ])([^MLCQAZ]*)/g, (_s, c: string, rest: string) => {
    const v = rest.trim().length ? rest.trim().split(/[\s,]+/).map(Number) : [];
    if (c === 'Z') return 'Z';
    if (c === 'A') {
      const [rx, ry, rot, la, sw, x, y] = v;
      const [X, Y] = m(x, y);
      return `A${n1(rx * sc)} ${n1(ry * sc)} ${n1(rot + rotDeg)} ${la} ${sw} ${n1(X)} ${n1(Y)}`;
    }
    const out: string[] = [];
    for (let i = 0; i < v.length; i += 2) {
      const [X, Y] = m(v[i], v[i + 1]);
      out.push(`${n1(X)} ${n1(Y)}`);
    }
    return c + out.join(' ');
  });
}
const xp = (p: Piece, m: Map2, sc = 1, rotDeg = 0): Piece => ({ ...p, d: xf(p.d, m, sc, rotDeg), ...(p.clip ? { clip: xf(p.clip, m, sc, rotDeg) } : {}) });
/** Rotation (degrees), scale, shift and an optional bend (local y grows with x squared). */
const mapper = (rot: number, sc: number, tx: number, ty: number, bend = 0, sy = 1): Map2 => {
  const c = Math.cos((rot * Math.PI) / 180);
  const s = Math.sin((rot * Math.PI) / 180);
  return (x, y) => {
    const y2 = y * sy + bend * x * x;
    return [tx + sc * (x * c - y2 * s), ty + sc * (x * s + y2 * c)];
  };
};

const circ = (x: number, y: number, r: number, w?: number): Piece => ({ d: ellipsePath(x, y, r, r), ...(w ? { w } : {}) });
const drop = (x: number, y: number, s: number): Piece => ({ d: `M${n1(x)} ${n1(y - 3 * s)} Q${n1(x + 2.6 * s)} ${n1(y)} ${n1(x)} ${n1(y + 2.2 * s)} Q${n1(x - 2.6 * s)} ${n1(y)} ${n1(x)} ${n1(y - 3 * s)}Z` });
/** An open wavy line across, from x0 to x1, round the height y. */
function wl(y: number, amp: number, per: number, x0 = 0, x1 = 200, ph = 0): string {
  let d = `M${n1(x0)} ${n1(y)}`;
  let up = true;
  for (let x = x0 + ph; x < x1; x += per) {
    const xe = Math.min(x + per, x1);
    d += ` Q${n1((x + xe) / 2)} ${n1(y + (up ? -amp : amp) * 2)} ${n1(xe)} ${n1(y)}`;
    up = !up;
  }
  return d;
}
/** Water: a closed shape from a wavy top down to the bottom of the picture. */
const water = (y: number, amp: number, per: number, ph = 0): string => `${wl(y, amp, per, 0, 200, ph)} L200 200 L0 200Z`;
/** The air above a wavy line (for clipping what goes under water). */
const air = (y: number, amp: number, per: number, ph = 0): string => `${wl(y, amp, per, 0, 200, ph)} L200 0 L0 0Z`;
/** A cloud with its flat bottom at y, left edge x, width w. */
const cloud = (x: number, y: number, w: number): string => {
  const k = w / 80;
  const p = (a: number, b: number): string => `${n1(x + a * k)} ${n1(y + b * k)}`;
  return `M${p(0, 0)} Q${p(-8, -10)} ${p(10, -13)} Q${p(12, -30)} ${p(32, -23)} Q${p(42, -38)} ${p(58, -24)} Q${p(80, -28)} ${p(78, -9)} Q${p(88, -3)} ${p(78, 0)}Z`;
};
/** A sun: a circle and its rays (rays as separate short lines). */
const rays = (cx: number, cy: number, r0: number, r1: number, k: number, start = 0): string => {
  const parts: string[] = [];
  for (let i = 0; i < k; i++) {
    const a = start + (i * 2 * Math.PI) / k;
    parts.push(`M${n1(cx + r0 * Math.cos(a))} ${n1(cy + r0 * Math.sin(a))} L${n1(cx + r1 * Math.cos(a))} ${n1(cy + r1 * Math.sin(a))}`);
  }
  return parts.join(' ');
};


/** A little fish (closed outline) facing dir (1 right, -1 left) at x, y, size s, with an eye. */
const fish = (x: number, y: number, s: number, dir = 1): Piece[] => {
  const m: Map2 = (a, b) => [x + dir * s * a, y + s * b];
  return [
    { d: xf('M9 0 Q4 -6 -5 -4 L-12 -7 L-10 0 L-12 7 L-5 4 Q4 6 9 0Z', m) },
    { d: xf('M3 -4 Q1 0 3 4', m), w: 0.6 },
    { d: xf('M6 -1.2 L6.2 -1.2', m), w: 1.6 },
  ];
};
const bubble = (x: number, y: number, r: number): Piece => ({ d: ellipsePath(x, y, r, r), w: 0.8 });

// ================= DOLPHIN =================
const DM = mapper(-24, 0.94, 106, 80, 0.0004, 1.2);
const dl = (d: string): string => xf(d, DM);
const D_BODY_L = 'M84 3 C80 1 74 0 70 -3 C65 -7 63 -12 58 -18 C52 -26 42 -29 32 -29 C22 -29 12 -28 2 -27 C-4 -27 -6 -28 -8 -28 C-10 -32 -18 -37 -30 -39 C-30 -32 -34 -28 -40 -25 C-56 -21 -72 -12 -88 -3 L-88 4 C-66 9 -46 17 -20 23 C-8 26 4 27 14 26 C8 34 2 42 -2 46 C16 42 32 36 40 22 C48 16 56 12 64 10 C72 8 80 6 84 3Z';
const D_FLUKE_L = 'M-88 -3 C-94 -8 -102 -16 -112 -20 C-108 -10 -104 -2 -100 1 C-104 6 -108 14 -112 22 C-100 18 -92 12 -88 5Z';
const D_AIR = air(156, 4, 22, 6);
const DB = dl(D_BODY_L);
const DF = dl(D_FLUKE_L);
const D_BACK_L = 'M84 3 C72 6 60 6 46 4 C20 9 -40 8 -88 1 L-88 -3 C-70 -12 -52 -21 -40 -25 C-34 -28 -30 -32 -30 -39 C-18 -37 -10 -32 -8 -28 C-6 -28 -4 -27 2 -27 C12 -28 22 -29 32 -29 C42 -29 52 -26 58 -18 C63 -12 65 -7 70 -3 C74 0 80 1 84 3Z';

export const DOLPHIN: Lesson = {
  id: 'sea-dolphin', af: 'Dolfyn wat spring', en: 'Leaping dolphin', level: 4, size: 200,
  steps: [
    [{ d: DB, clip: D_AIR, w: 1.3 }],
    [{ d: DF, clip: D_AIR }],
    [{ d: dl('M84 3 C72 6 60 6 46 4 C20 9 -40 8 -88 1'), clip: D_AIR }],
    [xp({ d: ellipsePath(48, -6, 5.2, 4.4) }, DM, 1)],
    [xp({ d: ellipsePath(48.5, -6, 2.7, 2.7), dot: true }, DM, 1), xp({ d: ellipsePath(46.5, -7.4, 1, 1), dot: true }, DM, 1)],
    [{ d: dl('M28 -26 Q34 -29 40 -26'), w: 0.8 }, { d: dl('M46 4 Q42 6 40 2'), w: 0.7 }, { d: dl('M-28 -35 C-26 -33 -28 -30 -32 -28'), w: 0.6 }, { d: dl('M36 26 C28 32 16 40 4 44'), w: 0.6 }],
    [{ d: dl('M-100 1 L-88 1') }],
    [xp(hatch(D_BACK_L, { x: -95, y: -50, w: 190, h: 34 }, 64, 6, 0.4), DM)],
    [xp(fur(D_BACK_L, { x: -80, y: -2, w: 100, h: 10 }, 4, 70, 0.5), DM)],
    // sun and sky
    [{ d: ellipsePath(32, 32, 14, 14) }, { d: rays(32, 32, 18, 27, 14), w: 0.9 }],
    [{ d: cloud(95, 26, 55) }],
    [{ d: cloud(4, 74, 36) }],
    [{ d: water(158, 3, 22, 6), w: 1.2 }],
    [{ d: water(172, 3, 22, 6), w: 1.2 }],
    [{ d: water(186, 3, 22, 6), w: 1.2 }],
    [{ d: wl(165, 1.5, 12, 20, 60, 3), w: 0.7 }, { d: wl(179, 1.5, 12, 110, 170, 3), w: 0.7 }, { d: wl(193, 1.5, 12, 30, 90, 3), w: 0.7 }],
    [drop(50, 128, 2.2), drop(36, 138, 1.8), drop(64, 142, 1.8), drop(26, 124, 1.6), drop(78, 130, 1.6)],
    [drop(150, 118, 2), drop(160, 100, 1.7), drop(168, 120, 1.6), drop(142, 96, 1.5)],
  ],
};


// ================= WHALE =================
const WM = mapper(55, 0.8, 100, 98, 0, 1);
const wh = (d: string): string => xf(d, WM);
const W_BODY_L = 'M84 4 C78 -6 66 -12 52 -16 C30 -22 10 -24 -8 -22 C-12 -26 -18 -30 -24 -29 C-30 -26 -34 -22 -40 -18 C-52 -12 -62 -8 -76 -6 L-76 3 C-62 6 -50 14 -34 22 C-14 32 0 34 8 33 C0 46 -12 62 -22 76 C-6 70 22 54 34 32 C50 30 68 24 78 16 C82 12 84 8 84 4Z';
const W_FLUKE_L = (() => {
  const up: [number, number][] = [[-106, -44], [-102, -35], [-99, -27], [-96, -19], [-93, -10], [-91, -2]];
  let d = 'M-76 -5 C-80 -16 -92 -32 -106 -44';
  for (let i = 0; i < up.length - 1; i++) d += ` Q${n1((up[i][0] + up[i + 1][0]) / 2 - 3)} ${n1((up[i][1] + up[i + 1][1]) / 2)} ${up[i + 1][0]} ${up[i + 1][1]}`;
  for (let i = up.length - 1; i > 0; i--) d += ` Q${n1((up[i][0] + up[i - 1][0]) / 2 - 3)} ${n1(-(up[i][1] + up[i - 1][1]) / 2)} ${up[i - 1][0]} ${-up[i - 1][1]}`;
  return d + ' C-92 32 -80 16 -76 4Z';
})();
const W_BACK_L = 'M84 4 C78 -6 66 -12 52 -16 C30 -22 10 -24 -8 -22 C-12 -26 -18 -30 -24 -29 C-30 -26 -34 -22 -40 -18 C-52 -12 -62 -8 -76 -6 L-76 -2 C-50 -6 -10 -8 30 -6 C60 -4 76 2 84 4Z';
const W_SURF = air(58, 3, 20, 4);
const W_WATER = water(58, 3, 20, 4);
const WB = wh(W_BODY_L);
const wpts = (arr: [number, number][], r: number): Piece[] => arr.map(([a, b]) => xp(circ(a, b, r, 0.7), WM, 0.8));

export const WHALE: Lesson = {
  id: 'sea-whale', af: 'Bultrug duik', en: 'Diving humpback whale', level: 4, size: 200,
  steps: [
    [{ d: WB, w: 1.3 }],
    [{ d: wh(W_FLUKE_L) }],
    [{ d: wh('M84 6 C70 12 56 18 40 18 C34 18 31 16 29 13'), w: 1 }],
    [xp({ d: ellipsePath(36, 9, 4, 3.4) }, WM, 0.8), xp({ d: ellipsePath(36.5, 9, 2, 2), dot: true }, WM, 0.8)],
    [...wpts([[74, -3], [66, -7], [58, -10], [50, -13], [42, -15], [34, -17]], 1.6), ...wpts([[76, 9], [68, 13], [60, 16]], 1.4)],
    [{ d: wh('M26 -20 Q30 -24 34 -21'), w: 0.8 }, { d: wh('M20 -21 Q24 -25 28 -22'), w: 0.8 }, { d: wh('M-14 -24 Q-17 -27 -20 -27'), w: 0.6 }],
    [{ d: wh('M68 22 C50 29 30 31 8 28 M62 25 C46 31 28 33 6 31 M72 19 C56 25 40 27 20 26 M52 28 C38 33 24 34 10 33'), clip: W_BODY_L ? wh(W_BODY_L) : '', w: 0.6 }],
    [{ d: wh('M-76 -1 L-95 -1'), w: 1 }, { d: wh('M-86 -3 C-96 -6 -100 -14 -100 -24 M-86 4 C-96 8 -100 14 -100 24'), w: 0.6 }],
    [{ d: wh('M20 30 C14 44 4 58 -12 68'), w: 0.6 }, { d: wh('M26 30 C22 42 14 52 6 58'), w: 0.6 }],
    [xp(hatch(W_BACK_L, { x: -80, y: -34, w: 170, h: 30 }, 70, 5, 0.4), WM, 0.8)],
    [{ d: ellipsePath(168, 22, 12, 12) }, { d: rays(168, 22, 16, 24, 12), w: 0.9 }],
    [{ d: cloud(100, 30, 44) }, { d: cloud(6, 24, 40) }],
    [{ d: W_WATER, w: 1.2 }],
    [{ d: water(180, 3, 20, 10), w: 1.2 }],
    [...fish(150, 82, 1.0, -1), ...fish(168, 96, 0.8, -1), ...fish(40, 140, 1.0, 1)],
    [bubble(150, 114, 2.2), bubble(154, 106, 1.6), bubble(148, 98, 1.2), bubble(28, 118, 2), bubble(32, 108, 1.4), bubble(26, 100, 1.1)],
    [{ d: wl(70, 1.5, 12, 150, 195, 3), w: 0.7 }, { d: wl(166, 1.5, 12, 110, 190, 3), w: 0.7 }, { d: wl(190, 1.5, 12, 30, 100, 3), w: 0.7 }],
  ],
};
void W_SURF;


// ================= SHARK =================
const SM = mapper(-3, 0.78, 104, 80, 0, 1);
const sh = (d: string): string => xf(d, SM);
const S_BODY_L = 'M86 6 C78 -6 64 -14 46 -18 C30 -22 14 -24 4 -24 C-2 -34 -8 -46 -14 -52 C-12 -42 -20 -30 -28 -21 C-44 -17 -60 -13 -72 -9 C-70 -22 -86 -42 -104 -56 C-98 -42 -90 -26 -86 -12 C-85 -6 -84 -2 -84 2 C-84 8 -90 18 -98 30 C-88 28 -78 20 -72 9 C-62 11 -54 14 -52 15 C-46 18 -38 20 -30 23 C-36 29 -42 35 -48 40 C-40 36 -30 30 -22 25 C-12 27 8 29 20 28 C14 36 6 48 -4 58 C16 56 34 40 44 26 C58 22 74 16 86 6Z';
const S_BACK_L = 'M86 6 C78 -6 64 -14 46 -18 C30 -22 14 -24 4 -24 C-2 -34 -8 -46 -14 -52 C-12 -42 -20 -30 -28 -21 C-44 -17 -60 -13 -72 -9 L-72 9 C-62 11 -54 14 -52 15 C-20 14 20 12 42 12 C56 18 74 15 86 6Z';
const SB = sh(S_BODY_L);
const SURF = 26;
const S_RING = (cx: number, top: number, rx: number): Piece[] => [
  { d: ellipsePath(cx, top, rx, 3) },
  { d: ellipsePath(cx, top + 0.3, rx - 2.2, 1.6), w: 0.7 },
];
const tube = (x0: number, x1: number, top: number, base: number): Piece[] => {
  const cx = (x0 + x1) / 2;
  return [...S_RING(cx, top, (x1 - x0) / 2), { d: `M${x0} ${top} V${base}` }, { d: `M${x1} ${top} V${base}` }];
};
const FAN_C = { x: 146, y: 156 };
const fanPath = (cx: number, cy: number, R: number, base: number): string => {
  const pts: [number, number][] = [];
  const N = 8;
  for (let i = 0; i <= N; i++) {
    const a = ((200 + (140 * i) / N) * Math.PI) / 180;
    pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
  }
  let d = `M${cx - 4} ${base} L${cx - 3} ${cy} L${n1(pts[0][0])} ${n1(pts[0][1])}`;
  for (let i = 0; i < N; i++) {
    const a = ((200 + (140 * (i + 0.5)) / N) * Math.PI) / 180;
    d += ` Q${n1(cx + R * 1.22 * Math.cos(a))} ${n1(cy + R * 1.22 * Math.sin(a))} ${n1(pts[i + 1][0])} ${n1(pts[i + 1][1])}`;
  }
  return `${d} L${cx + 3} ${cy} L${cx + 4} ${base}Z`;
};
const fanLines = (cx: number, cy: number, R: number): Piece[] => {
  const parts: string[] = [];
  for (let i = 0; i <= 8; i++) {
    const a = ((200 + (140 * i) / 8) * Math.PI) / 180;
    parts.push(`M${cx} ${cy} L${n1(cx + R * 1.3 * Math.cos(a))} ${n1(cy + R * 1.3 * Math.sin(a))}`);
  }
  for (const r of [0.38, 0.68]) parts.push(`M${n1(cx + R * r * Math.cos((200 * Math.PI) / 180))} ${n1(cy + R * r * Math.sin((200 * Math.PI) / 180))} A${n1(R * r)} ${n1(R * r)} 0 0 1 ${n1(cx + R * r * Math.cos((340 * Math.PI) / 180))} ${n1(cy + R * r * Math.sin((340 * Math.PI) / 180))}`);
  return [{ d: parts.join(' '), clip: fanPath(cx, cy, R, 176), w: 0.55 }];
};
/** A comb of rounded fingers standing on the line y = base (one closed outline). */
const fingers = (xs: [number, number, number][], base: number, notch: number): string => {
  // xs: [centre, top, half width]
  let d = `M${xs[0][0] - xs[0][2]} ${base}`;
  xs.forEach(([c, top, hw], i) => {
    d += ` L${c - hw} ${top + hw} Q${c - hw} ${top} ${c} ${top} Q${c + hw} ${top} ${c + hw} ${top + hw}`;
    if (i < xs.length - 1) {
      const nx = xs[i + 1];
      d += ` L${c + hw + (nx[0] - nx[2] - c - hw) / 2} ${notch} L${nx[0] - nx[2]} ${nx[1] + nx[2]}`;
    }
  });
  const last = xs[xs.length - 1];
  return `${d} L${last[0] + last[2]} ${base}Z`;
};
const seaweed = (x: number, top: number, base: number, lean: number): Piece => ({ d: `M${x} ${base} C${x - 8 + lean} ${base - (base - top) * 0.35} ${x + 8 + lean} ${base - (base - top) * 0.65} ${x + lean} ${top} C${x + 12 + lean} ${base - (base - top) * 0.62} ${x + 2 + lean} ${base - (base - top) * 0.3} ${x + 7} ${base}Z` });
const star = (cx: number, cy: number, R: number, r: number): string => {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 ? r : R;
    pts.push(`${n1(cx + rr * Math.cos(a))} ${n1(cy + rr * Math.sin(a))}`);
  }
  return `M${pts.join(' L')}Z`;
};
const DOME = 'M56 176 A26 24 0 0 1 108 176Z';
const FAN = fanPath(FAN_C.x, FAN_C.y, 26, 176);
const BR = fingers([[181, 150, 4], [189, 140, 4], [196, 156, 3.5]], 176, 164);

export const SHARK: Lesson = {
  id: 'sea-shark', af: 'Vriendelike haai', en: 'Friendly shark', level: 4, size: 200,
  steps: [
    [{ d: SB, w: 1.3 }],
    [{ d: sh('M38 8 Q40 11 42 12 C56 18 74 15 86 6'), w: 1 }, { d: sh('M42 12 C20 12 -20 14 -52 15'), w: 0.9 }],
    [xp({ d: ellipsePath(62, -4, 5.5, 5) }, SM, 0.78)],
    [xp({ d: ellipsePath(62.5, -4, 3.2, 3.2), w: 0.8 }, SM, 0.78), xp({ d: ellipsePath(63, -4, 2, 2), dot: true }, SM, 0.78), xp({ d: ellipsePath(61.2, -5.4, 0.9, 0.9) }, SM, 0.78)],
    [{ d: sh('M32 -8 Q28 2 31 12 M27 -8 Q23 2 26 12 M22 -8 Q18 2 21 12 M17 -8 Q13 2 16 12 M12 -8 Q8 2 11 12'), w: 0.9 }],
    [{ d: sh('M80 -2 Q83 0 80 2'), w: 0.8 }, { d: sh('M66 12 Q69 15 72 14'), w: 0.5 }, { d: sh('M16 32 C14 40 8 50 0 56 M26 31 C24 38 20 44 14 48'), w: 0.6 }],
    [{ d: sh('M-76 -4 C-84 -14 -92 -30 -98 -44 M-76 4 C-82 10 -88 18 -92 26'), w: 0.6 }, { d: sh('M-8 -42 C-8 -36 -14 -28 -22 -23'), w: 0.6 }],
    [xp(dots(S_BACK_L, { x: -72, y: -52, w: 160, h: 70 }, 10, 0.9), SM, 0.78)],
    [{ d: wl(SURF, 2, 14, 0, 200, 0), w: 1.2 }, { d: `M0 ${SURF} L200 ${SURF}`, w: 0.01 }],
    [{ d: ellipsePath(30, 8, 8, 8) }, { d: rays(30, 8, 11, 16, 9, 0.4), w: 0.9 }, { d: cloud(120, 16, 34) }],
    [{ d: 'M0 176 L200 176', w: 1.2 }, { d: wl(182, 1.2, 10, 8, 60, 0), w: 0.6 }, { d: wl(195, 1.2, 10, 8, 70, 0), w: 0.6 }, { d: wl(182, 1.2, 10, 110, 180, 0), w: 0.6 }, { d: wl(196, 1.2, 10, 100, 190, 0), w: 0.6 }],
    [...tube(8, 20, 150, 176), ...tube(24, 38, 138, 176), ...tube(42, 52, 156, 176)],
    [{ d: DOME, w: 1.1 }, waves(DOME, { x: 56, y: 152, w: 52, h: 24 }, 5, 4, 0.55)],
    [{ d: FAN, w: 1.1 }, ...fanLines(FAN_C.x, FAN_C.y, 26)],
    [{ d: BR, w: 1.1 }, dots(BR, { x: 176, y: 136, w: 24, h: 40 }, 6, 0.9)],
    [seaweed(111, 132, 176, -4), seaweed(119, 148, 176, 2)],
    [{ d: star(86, 188, 8.5, 3.6) }, dots(star(86, 188, 8.5, 3.6), { x: 76, y: 178, w: 20, h: 20 }, 4, 0.6), { d: star(148, 190, 6, 2.6) }],
    [...fish(30, 120, 0.9, 1), ...fish(46, 128, 0.7, 1), ...fish(60, 116, 0.8, 1)],
    [bubble(172, 66, 2.6), bubble(176, 56, 2), bubble(172, 47, 1.5), bubble(178, 38, 2.2), bubble(176, 31, 1.4)],
  ],
};


// ================= TURTLE =================
const TM = mapper(-14, 0.88, 102, 112, 0, 1);
const tp = (p: Piece): Piece => xp(p, TM, 0.88, -14);
const T_SHELL = ellipsePath(0, 0, 46, 36);
const T_INNER = ellipsePath(0, 0, 37, 28.5);
const T_HEAD = 'M44.9 -8 C52 -9 56 -13 64 -12 C72 -11 78 -5 78 0 C78 5 72 11 64 12 C56 13 52 9 44.9 8';
const T_FF_U = 'M34 -24.3 C46 -44 30 -62 6 -72 C6 -56 -2 -44 -10 -35.1';
const T_FF_D = 'M34 24.3 C46 44 30 62 6 72 C6 56 -2 44 -10 35.1';
const T_RF_U = 'M-36 -22.4 C-44 -36 -58 -42 -68 -40 C-64 -34 -56 -22 -44 -10.5';
const T_RF_D = 'M-36 22.4 C-44 36 -58 42 -68 40 C-64 34 -56 22 -44 10.5';
const T_STRIP = 'M-30 0 L-24 -8 L24 -8 L30 0 L24 8 L-24 8Z';
const T_FF_U_CLIP = `${T_FF_U} L-10 -35.1 A46 36 0 0 1 34 -24.3Z`;
const T_FF_D_CLIP = `${T_FF_D} L-10 35.1 A46 36 0 0 0 34 24.3Z`;
const marg = (): string => {
  const parts: string[] = [];
  for (let k = 0; k < 20; k++) {
    const a = (k * 18 + 9) * Math.PI / 180;
    parts.push(`M${n1(37 * Math.cos(a))} ${n1(28.5 * Math.sin(a))} L${n1(46 * Math.cos(a))} ${n1(36 * Math.sin(a))}`);
  }
  return parts.join(' ');
};
const rayBeam = (x: number, w: number, tx: number, ty: number): Piece => ({ d: `M${x} 12 L${x + w} 12 L${tx} ${ty}Z`, w: 0.9 });

export const TURTLE: Lesson = {
  id: 'sea-turtle', af: 'Seeskilpad swem', en: 'Swimming sea turtle', level: 4, size: 200,
  steps: [
    [tp({ d: T_SHELL, w: 1.3 })],
    [tp({ d: T_HEAD }), tp({ d: 'M62 -12.5 M62 12.5' })],
    [tp({ d: T_FF_U }), tp({ d: T_FF_D })],
    [tp({ d: T_RF_U }), tp({ d: T_RF_D }), tp({ d: 'M-45.8 -3 L-58 0 L-45.8 3' })],
    [tp({ d: T_INNER })],
    [tp({ d: T_STRIP }), tp({ d: 'M-18 -8 L-18 8 M-6 -8 L-6 8 M6 -8 L6 8 M18 -8 L18 8' })],
    [tp({ d: 'M-24 -8 L-32.4 -34 M-8 -8 L-10.8 -34 M8 -8 L10.8 -34 M24 -8 L32.4 -34', clip: T_INNER }), tp({ d: 'M-24 8 L-32.4 34 M-8 8 L-10.8 34 M8 8 L10.8 34 M24 8 L32.4 34', clip: T_INNER })],
    [tp({ d: marg() })],
    [tp({ d: ellipsePath(61, -7.5, 1.9, 1.9), dot: true }), tp({ d: ellipsePath(61, 7.5, 1.9, 1.9), dot: true }), tp({ d: 'M74 -2.4 L75 -2.4 M74 2.4 L75 2.4', w: 1.8 }), tp({ d: 'M77 -3 Q79.5 0 77 3', w: 0.7 })],
    [tp({ d: 'M52 -6 Q56 0 52 6 M58 -3 Q60 0 58 3', w: 0.6 })],
    [tp(scales(T_FF_U_CLIP, { x: -10, y: -75, w: 50, h: 45 }, 4, 0.5)), tp(scales(T_FF_D_CLIP, { x: -10, y: 30, w: 50, h: 45 }, 4, 0.5))],
    // sea
    [{ d: wl(10, 2, 14, 0, 200, 0), w: 1.2 }],
    [rayBeam(4, 16, 28, 90), rayBeam(30, 12, 46, 62), rayBeam(120, 12, 112, 40), rayBeam(150, 14, 170, 66), rayBeam(178, 14, 188, 78)],
    [{ d: 'M0 184 L50 184 Q70 176 90 182 T130 184 L200 184 L200 200 L0 200Z', w: 1.2 }],
    [seaweed(12, 130, 184, 3), seaweed(22, 148, 184, -3), seaweed(180, 134, 184, 3), seaweed(190, 150, 184, -2)],
    [...fish(20, 124, 0.9, 1), ...fish(170, 112, 0.8, -1), ...fish(186, 128, 0.7, -1)],
    [{ d: star(120, 192, 5, 2.2) }, circ(70, 192, 3.5, 0.8), bubble(100, 30, 2), bubble(104, 22, 1.4)],
  ],
};

// ================= OCTOPUS =================
const OM: Map2 = (x, y) => [100 + 0.88 * (x - 100), 16 + 0.88 * (y - 14)];
const O_HEAD = 'M54 78 C44 56 46 22 76 14 C92 10 110 10 126 16 C152 26 156 58 146 78 A46 14 0 0 1 54 78Z';
const O_RIDGE = 'M0 158 Q10 148 24 154 Q36 144 50 152 Q62 162 80 160 Q96 166 112 160 Q128 156 142 158 Q154 148 168 154 Q182 144 200 152';
const O_CLIP = `${O_RIDGE} L200 0 L0 0Z`;
/** Catmull-Rom curve through the points. */
function spline(pts: [number, number][], per = 8): [number, number][] {
  const out: [number, number][] = [];
  const P = [pts[0], ...pts, pts[pts.length - 1]];
  for (let i = 1; i < P.length - 2; i++) {
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number): number => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(P[i - 1][0], P[i][0], P[i + 1][0], P[i + 2][0]), f(P[i - 1][1], P[i][1], P[i + 1][1], P[i + 2][1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const rootPt = (i: number): [number, number] => {
  const a = Math.PI - (i * Math.PI) / 8;
  return [100 + 46 * Math.cos(a), 78 + 14 * Math.sin(a)];
};
const TENT: [number, number][][] = [
  [[40, 104], [24, 126], [18, 150], [28, 170], [40, 180]],
  [[54, 112], [42, 138], [44, 160], [56, 166], [64, 154]],
  [[80, 118], [72, 146], [78, 172], [90, 182]],
  [[94, 122], [92, 150], [98, 182]],
  [[108, 122], [112, 150], [106, 182]],
  [[124, 118], [132, 146], [126, 172], [114, 182]],
  [[146, 112], [160, 138], [158, 160], [146, 166], [138, 154]],
  [[160, 104], [176, 126], [182, 150], [172, 170], [160, 180]],
];
function tentacle(i: number): { outline: Piece; suckers: Piece } {
  const a = rootPt(i);
  const b = rootPt(i + 1);
  const mid: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const w0 = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const sp = spline([mid, ...TENT[i]], 8);
  const N = sp.length;
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  const circles: string[] = [];
  let sign = 1;
  for (let k = 0; k < N; k++) {
    const p = sp[k];
    const q = sp[Math.min(N - 1, k + 1)];
    const o = sp[Math.max(0, k - 1)];
    let tx = q[0] - o[0];
    let ty = q[1] - o[1];
    const L = Math.hypot(tx, ty) || 1;
    tx /= L; ty /= L;
    const nx = -ty;
    const ny = tx;
    if (k === 0) sign = (mid[0] + nx * 1 - a[0]) ** 2 + (mid[1] + ny - a[1]) ** 2 < (mid[0] - nx - a[0]) ** 2 + (mid[1] - ny - a[1]) ** 2 ? 1 : -1;
    const t = k / (N - 1);
    const h = (w0 / 2) * Math.pow(1 - t, 0.85) + 0.5;
    if (k === 0) { left.push(a); right.push(b); } else {
      left.push([p[0] + sign * nx * h, p[1] + sign * ny * h]);
      right.push([p[0] - sign * nx * h, p[1] - sign * ny * h]);
    }
  }
  const tip = sp[N - 1];
  const pm = (q: [number, number]): string => { const [X, Y] = OM(q[0], q[1]); return `${n1(X)} ${n1(Y)}`; };
  const d = `M${pm(left[0])} ${left.slice(1).map((q) => `L${pm(q)}`).join(' ')} L${pm(tip)} ${right.slice().reverse().map((q) => `L${pm(q)}`).join(' ')}Z`;
  // suckers: along the middle
  let acc = 0;
  let nextAt = 7;
  for (let k = 1; k < N - 1; k++) {
    acc += Math.hypot(sp[k][0] - sp[k - 1][0], sp[k][1] - sp[k - 1][1]);
    const t = k / (N - 1);
    const h = (w0 / 2) * Math.pow(1 - t, 0.85);
    const r = h * 0.5;
    if (acc >= nextAt && r >= 1.9) {
      const [X, Y] = OM(sp[k][0], sp[k][1]);
      circles.push(ellipsePath(X, Y, r * 0.88, r * 0.88));
      nextAt = acc + r * 2 + 2.5;
    }
  }
  return { outline: { d, clip: O_CLIP }, suckers: { d: circles.join(' '), clip: O_CLIP, w: 0.7 } };
}
const TENTS = TENT.map((_, i) => tentacle(i));
const oe = (d: string): string => xf(d, OM, 0.88);
const ridge = (extra: string): string => `${O_RIDGE} ${extra}`;

export const OCTOPUS: Lesson = {
  id: 'sea-octopus', af: 'Seekat', en: 'Octopus', level: 4, size: 200,
  steps: [
    [{ d: oe(O_HEAD), w: 1.3 }],
    [TENTS[3].outline, TENTS[4].outline],
    [TENTS[2].outline, TENTS[5].outline],
    [TENTS[1].outline, TENTS[6].outline],
    [TENTS[0].outline, TENTS[7].outline],
    [{ d: oe(ellipsePath(80, 66, 11, 10)) }, { d: oe(ellipsePath(120, 66, 11, 10)) }],
    [{ d: oe(ellipsePath(80, 66, 7.4, 7.4)), w: 0.8 }, { d: oe(ellipsePath(120, 66, 7.4, 7.4)), w: 0.8 }],
    [{ d: oe(ellipsePath(80, 66, 5.4, 2.6)), dot: true }, { d: oe(ellipsePath(120, 66, 5.4, 2.6)), dot: true }, { d: oe(ellipsePath(77, 62.6, 1.5, 1.5)), dot: true }, { d: oe(ellipsePath(117, 62.6, 1.5, 1.5)), dot: true }],
    [{ d: oe('M66 58 Q80 44 94 56 M106 56 Q120 44 134 58'), w: 0.9 }, { d: oe('M96 74 Q100 80 104 74'), w: 0.7 }],
    [{ d: oe(ellipsePath(100, 26, 7, 5)), w: 0.8 }, { d: oe(ellipsePath(82, 33, 5, 3.6)), w: 0.8 }, { d: oe(ellipsePath(120, 31, 5.4, 4)), w: 0.8 }, { d: oe(ellipsePath(68, 46, 3.8, 3)), w: 0.8 }, { d: oe(ellipsePath(134, 46, 3.8, 3)), w: 0.8 }, { d: oe(ellipsePath(94, 43, 3.4, 2.6)), w: 0.8 }, { d: oe(ellipsePath(110, 44, 3.6, 2.8)), w: 0.8 }],
    [TENTS[0].suckers, TENTS[1].suckers, TENTS[2].suckers, TENTS[3].suckers],
    [TENTS[4].suckers, TENTS[5].suckers, TENTS[6].suckers, TENTS[7].suckers],
    [{ d: ridge('L200 200 L0 200Z'), w: 1.2 }],
    [{ d: ellipsePath(30, 180, 10, 6) }, { d: ellipsePath(60, 188, 8, 5) }, { d: ellipsePath(92, 180, 11, 6) }, { d: ellipsePath(126, 187, 9, 5) }, { d: ellipsePath(152, 178, 12, 7) }, { d: ellipsePath(182, 186, 10, 6) }, { d: ellipsePath(12, 193, 9, 4.5) }, { d: ellipsePath(110, 195, 10, 4) }],
    [hatch(ellipsePath(92, 180, 11, 6), { x: 80, y: 172, w: 24, h: 16 }, 60, 3, 0.4), hatch(ellipsePath(152, 178, 12, 7), { x: 140, y: 170, w: 26, h: 18 }, 60, 3, 0.4), hatch(ellipsePath(30, 180, 10, 6), { x: 20, y: 172, w: 22, h: 16 }, 60, 3, 0.4), hatch(ellipsePath(182, 186, 10, 6), { x: 172, y: 178, w: 22, h: 16 }, 60, 3, 0.4)],
    [{ ...seaweed(4, 60, 172, 3), clip: O_CLIP }, { ...seaweed(13, 84, 172, -3), clip: O_CLIP }],
    [{ ...seaweed(181, 70, 172, 3), clip: O_CLIP }, { ...seaweed(190, 92, 172, -3), clip: O_CLIP }],
    [{ d: wl(7, 1.5, 14, 0, 200, 0), w: 1.2 }, ...fish(28, 36, 1, 1), ...fish(172, 44, 0.9, -1)],
    [bubble(44, 62, 2.2), bubble(40, 54, 1.6), bubble(156, 70, 2.4), bubble(160, 62, 1.5), bubble(155, 54, 1.2)],
    [{ d: star(40, 166, 6, 2.6) }, { d: star(160, 168, 5, 2.2) }],
  ],
};

// ================= SEAHORSE =================
const HM: Map2 = (x, y) => [100 + 0.92 * (x - 100), 16 + 0.92 * (y - 17)];
const hp = (p: Piece): Piece => xp(p, HM, 0.92);
const H_TAIL: [number, number][] = [[105, 150], [111, 164], [107, 178], [95, 185], [83, 180], [78, 168], [84, 158], [94, 158], [98, 166], [94, 172]];
function hseahorseTail(): { outline: string; ticks: string } {
  const TB: [number, number] = [113, 148];
  const TF: [number, number] = [97, 152];
  const sp = spline(H_TAIL, 7);
  const N = sp.length;
  const A: [number, number][] = [];
  const B: [number, number][] = [];
  const ticks: string[] = [];
  let sign = 1;
  for (let k = 0; k < N; k++) {
    const q = sp[Math.min(N - 1, k + 1)];
    const o = sp[Math.max(0, k - 1)];
    let tx = q[0] - o[0];
    let ty = q[1] - o[1];
    const L = Math.hypot(tx, ty) || 1;
    tx /= L; ty /= L;
    const nx = -ty;
    const ny = tx;
    if (k === 0) sign = (sp[0][0] + nx - TB[0]) ** 2 + (sp[0][1] + ny - TB[1]) ** 2 < (sp[0][0] - nx - TB[0]) ** 2 + (sp[0][1] - ny - TB[1]) ** 2 ? 1 : -1;
    const t = k / (N - 1);
    const h = 8 * Math.pow(1 - t, 0.9) + 1.2;
    if (k === 0) { A.push(TB); B.push(TF); } else {
      A.push([sp[k][0] + sign * nx * h, sp[k][1] + sign * ny * h]);
      B.push([sp[k][0] - sign * nx * h, sp[k][1] - sign * ny * h]);
    }
    if (k > 3 && k % 6 === 0 && h > 3) ticks.push(`M${n1(sp[k][0] + sign * nx * h * 1.2)} ${n1(sp[k][1] + sign * ny * h * 1.2)} L${n1(sp[k][0] - sign * nx * h * 1.2)} ${n1(sp[k][1] - sign * ny * h * 1.2)}`);
  }
  const f = (q: [number, number]): string => `${n1(q[0])} ${n1(q[1])}`;
  return { outline: `${A.slice(1).map((q) => `L${f(q)}`).join(' ')} ${B.slice().reverse().map((q) => `L${f(q)}`).join(' ')}`, ticks: ticks.join(' ') };
}
const HT = hseahorseTail();
const H_BODY = `M50 60 Q64 52 78 51 C80 45 82 38 88 32 L87 20 L93 27 L97 15 L102 25 L107 16 L109 29 C118 33 123 45 119 57 L123 62 L117 64 L121 70 L115 72 L119 78 L113 84 C120 82 134 84 136 98 C136 110 130 116 120 118 C121 128 120 138 113 148 ${HT.outline} C90 140 78 132 74 116 C70 100 74 88 82 80 C88 74 90 68 86 62 Q70 66 50 60Z`;
const H_FIN_SHAPE = 'M113 84 C120 82 134 84 136 98 C136 110 130 116 120 118Z';
const H_FIN_BASE = 'M113 84 C116 98 118 108 120 118';
const finRibs = (): string => {
  const parts: string[] = [];
  const base: [number, number][] = [[113.6, 88], [115, 94], [116.4, 100], [117.8, 106], [119, 112]];
  base.forEach(([bx, by], k) => parts.push(`M${bx} ${by} L${n1(137)} ${n1(86 + k * 6)}`));
  return parts.join(' ');
};
const rings = (): string => {
  const parts: string[] = [];
  for (let y = 78; y <= 142; y += 8) parts.push(`M60 ${y + 8} Q96 ${y + 16} 136 ${y - 4}`);
  return parts.join(' ');
};
const H_FAN_C = { x: 172, y: 150 };
const H_FAN = fanPath(H_FAN_C.x, H_FAN_C.y, 24, 176);
const H_FING = fingers([[18, 136, 5], [29, 122, 5], [40, 138, 4.5], [50, 150, 4]], 176, 156);

export const SEAHORSE: Lesson = {
  id: 'sea-seahorse', af: 'Seeperdjie', en: 'Seahorse', level: 4, size: 200,
  steps: [
    [hp({ d: H_BODY, w: 1.3 })],
    [hp({ d: H_FIN_BASE })],
    [hp({ d: finRibs(), clip: H_FIN_SHAPE, w: 0.6 })],
    [hp({ d: 'M100 74 C106 66 114 66 116 74 C112 82 104 82 100 74Z' }), hp({ d: 'M102 74 L113 73 M103 77 L112 77.5', w: 0.5 })],
    [hp({ d: ellipsePath(95, 44, 5.6, 5.6) })],
    [hp({ d: ellipsePath(95.5, 44, 3.6, 3.6), dot: true }), hp({ d: ellipsePath(94, 42.2, 1.3, 1.3), dot: true }), hp({ d: 'M87 37 Q95 31 103 38', w: 0.9 })],
    [hp({ d: 'M51 60 L62 60.5 M64 55.5 L66 55.5', w: 1 }), hp({ d: 'M72 50 Q74 57 72 64 M80 50 Q81 57 80 63', clip: H_BODY, w: 0.6 }), hp({ d: 'M92 56 Q104 58 106 66', w: 0.8 })],
    [hp({ d: rings(), clip: H_BODY, w: 0.8 })],
    [hp({ d: HT.ticks, clip: H_BODY, w: 0.7 })],
    [hp(dots(H_BODY, { x: 80, y: 120, w: 30, h: 20 }, 7, 0.8))],
    [{ d: 'M0 176 L200 176', w: 1.2 }, { d: wl(184, 1.2, 10, 10, 80, 0), w: 0.6 }, { d: wl(192, 1.2, 10, 90, 190, 0), w: 0.6 }],
    [{ d: H_FING, w: 1.1 }, dots(H_FING, { x: 12, y: 116, w: 44, h: 60 }, 7, 0.8)],
    [{ d: H_FAN, w: 1.1 }, ...fanLines(H_FAN_C.x, H_FAN_C.y, 24).map((q) => ({ ...q, clip: H_FAN }))],
    [seaweed(56, 112, 176, 3), seaweed(63, 132, 176, -3)],
    [seaweed(130, 118, 176, 4), seaweed(138, 140, 176, -2), seaweed(194, 100, 176, -3)],
    [{ d: wl(8, 1.5, 14, 0, 200, 0), w: 1.2 }, bubble(56, 28, 2.4), bubble(50, 20, 1.6), bubble(60, 16, 1.2)],
    [bubble(150, 46, 2.2), bubble(156, 38, 1.6), bubble(148, 30, 1.3), ...fish(166, 66, 0.8, -1)],
    [{ d: star(110, 186, 6, 2.6) }, { d: ellipsePath(30, 186, 8, 4.5) }, { d: ellipsePath(150, 188, 7, 4) }],
  ],
};

export const SEA: Lesson[] = [DOLPHIN, WHALE, SHARK, TURTLE, OCTOPUS, SEAHORSE];
