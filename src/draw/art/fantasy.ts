// Fantasy and prehistoric pictures: dragon, unicorn, phoenix, monarch butterfly, T-rex, triceratops.
import { ellipsePath, scales, hatch, crosshatch, fur, dots, feathers, leaves, petals } from '../pattern';
import type { Lesson, Piece } from '../lessons';

type Pt = [number, number];
const r1 = (n: number): number => Math.round(n * 10) / 10;
const qp = (p0: Pt, c: Pt, p1: Pt, t: number): Pt => [
  r1((1 - t) * (1 - t) * p0[0] + 2 * t * (1 - t) * c[0] + t * t * p1[0]),
  r1((1 - t) * (1 - t) * p0[1] + 2 * t * (1 - t) * c[1] + t * t * p1[1]),
];
const qt = (p0: Pt, c: Pt, p1: Pt, t: number): Pt => [2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]), 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1])];
/** A row of spikes standing on the quadratic curve p0-c-p1 (bases lie exactly on the curve). */
const spikes = (p0: Pt, c: Pt, p1: Pt, n: number, h: number, t0 = 0.05, t1 = 0.95, lean = 0.3, flip = 1): string => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    const a = qp(p0, c, p1, t);
    d += `${i ? ' L' : 'M'}${a[0]} ${a[1]}`;
    if (i < n) {
      const tm = t0 + ((t1 - t0) * (i + 0.5)) / n;
      const m = qp(p0, c, p1, tm);
      const tg = qt(p0, c, p1, tm);
      const len = Math.hypot(tg[0], tg[1]) || 1;
      const nx = (-tg[1] / len) * flip;
      const ny = (tg[0] / len) * flip;
      d += ` L${r1(m[0] + nx * h + (tg[0] / len) * h * lean)} ${r1(m[1] + ny * h + (tg[1] / len) * h * lean)}`;
    }
  }
  return d;
};
const dot = (x: number, y: number, r: number): Piece => ({ d: `M${r1(x - r)} ${y} A${r} ${r} 0 1 0 ${r1(x + r)} ${y} A${r} ${r} 0 1 0 ${r1(x - r)} ${y}Z`, dot: true });
const star = (x: number, y: number, s: number): Piece => ({ d: `M${x} ${y - s} L${r1(x + s * 0.3)} ${r1(y - s * 0.3)} L${x + s} ${y} L${r1(x + s * 0.3)} ${r1(y + s * 0.3)} L${x} ${y + s} L${r1(x - s * 0.3)} ${r1(y + s * 0.3)} L${x - s} ${y} L${r1(x - s * 0.3)} ${r1(y - s * 0.3)}Z` });
const cloud = (x: number, y: number, s = 1): Piece => ({
  d: `M${x} ${y} Q${x - 2 * s} ${y - 6 * s} ${x + 6 * s} ${y - 6 * s} Q${x + 8 * s} ${y - 13 * s} ${x + 16 * s} ${y - 9 * s} Q${x + 24 * s} ${y - 13 * s} ${x + 28 * s} ${y - 5 * s} Q${x + 36 * s} ${y - 5 * s} ${x + 34 * s} ${y} Z`,
});
const box = (x: number, y: number, w: number, h: number) => ({ x, y, w, h });

const ARITY: Record<string, number> = { M: 2, L: 2, T: 2, Q: 4, S: 4, C: 6, A: 7, H: 1, V: 1, Z: 0 };
/** Scale and move a picture drawn in its own coordinates (absolute path commands only). */
const xf = (d: string, s: number, tx: number, ty: number): string =>
  d.replace(/([MLTQSCAHVZ])([^MLTQSCAHVZ]*)/g, (_m, c: string, rest: string) => {
    const n = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    const out: number[] = [];
    const ar = ARITY[c];
    for (let i = 0; i < n.length; i++) {
      const k = i % (ar || 1);
      let v = n[i];
      if (c === 'A') {
        if (k === 0 || k === 1) v *= s; else if (k === 5) v = v * s + tx; else if (k === 6) v = v * s + ty;
      } else if (c === 'H') v = v * s + tx;
      else if (c === 'V') v = v * s + ty;
      else v = k % 2 === 0 ? v * s + tx : v * s + ty;
      out.push(r1(v));
    }
    return c + out.join(' ');
  });
const mapPiece = (p: Piece, s: number, tx: number, ty: number): Piece => ({ ...p, d: xf(p.d, s, tx, ty), ...(p.clip ? { clip: xf(p.clip, s, tx, ty) } : {}) });
const mapSteps = (steps: Piece[][], s: number, tx: number, ty: number): Piece[][] => steps.map((st) => st.map((p) => mapPiece(p, s, tx, ty)));

// ---------------------------------------------------------------- 1. dragon
// The dragon is drawn in its own coordinates, then scaled by 1.1 onto the scene.
const D_NB: [Pt, Pt, Pt] = [[135, 47], [128, 62], [114, 70]];
const D_TAIL: [Pt, Pt, Pt] = [[54, 92], [38, 104], [18, 119]];
const D_BODYCLIP = 'M135 47 Q128 62 114 70 Q102 74 90 76 Q68 80 54 92 Q38 104 20 119 L19 126 Q40 129 54 124 L92 124 L112 122 L127 126 Q120 106 124 90 Q132 70 150 58 Z';
const D_WING = 'M102 73.5 Q104 52 96 30 Q76 20 50 15 Q46 36 28 42 Q40 54 36 68 Q50 72 70 82 Q86 80 102 73.5Z';
const dragonBody: Piece[][] = [
  [{ d: 'M135 47 Q137 38 144 34 Q152 32 158 38 Q168 40 172 48 Q170 54 168 54 Q162 58 150 58' }],
  [{ d: 'M135 47 Q128 62 114 70 Q102 74 90 76' }, { d: 'M150 58 Q144 64 138 72 Q124 86 130 98 Q134 110 126 121' }],
  [{ d: 'M90 76 Q68 80 54 92 Q38 104 18 119 L12 112 L2 124 L14 130 L19 126 Q40 129 54 124' }],
  [{ d: 'M126 121 Q127 124 130 124 Q137 124 137 128 Q137 131 130 131 L112 131 L112 122 Q104 118 92 124 Q99 124 99 128 Q99 131 92 131 L54 131 L54 124' }],
  [{ d: 'M150.1 33.7 Q148 18 130 8 Q138 22 144 34' }, { d: 'M136.7 42.1 Q124 38 110 28 Q126 30 140.8 36.3' }],
  [{ d: 'M146 44 Q153 38 160 44 Q153 50 146 44Z' }, { d: 'M145 39 Q153 33 163 41', w: 0.9 }],
  [dot(153, 44, 3), { d: 'M153 41.6 A2.4 2.4 0 1 0 153 46.4 A2.4 2.4 0 1 0 153 41.6Z', w: 0.6 }, dot(154.3, 42.6, 0.9)],
  [dot(167, 45, 1.3), { d: 'M171 50 Q160 54 152 52 Q150 54 152 56', w: 0.9 }, { d: 'M163 55 Q158 57 154 56', w: 0.6 }],
  [{ d: D_WING }],
  [{ d: 'M96 30 Q62 30 28 42' }, { d: 'M96 30 Q66 52 36 68' }],
  [hatch(D_WING, box(26, 14, 80, 70), 60, 5, 0.5)],
  [{ d: spikes(...D_NB, 5, 7, 0.12, 0.9, 0.35) }, { d: spikes(...D_TAIL, 5, 6, 0.1, 0.8, 0.35) }, { d: 'M137 38 L141 31 M132 55 L127 50', w: 0.5 }],
  [{ d: 'M150 58 Q132 70 124 90 Q120 106 127 126' }, { d: 'M143 64 Q134 66 131 62 M136 74 Q127 76 124 72 M131 84 Q122 86 120 82 M127 94 Q119 98 116 94 M127 104 Q119 108 118 104 M128 114 Q121 118 122 124', w: 0.7 }],
  [scales(D_BODYCLIP, box(20, 40, 125, 90), 4.2, 0.55)],
  [{ d: 'M52 100 Q68 90 84 100 Q96 112 92 124' }, { d: 'M112 106 Q121 111 128 108' }, { d: 'M58 125 L60 131 M70 125 L71 131 M82 125 L83 131 M123 125 Q124 128 123 131 M130 124.5 Q131 128 130 131', w: 0.7 }],
  [{ d: 'M98 125 L105 126.5 L98.5 128.3Z M98.5 128.8 L104.5 130.5 L98 131Z M137 125 L143 126.8 L137 128.2Z M137 128.8 L142.5 130.6 L136.8 131Z', dot: true }],
];

const MOUNT = 'M2 200 L2 174 Q12 162 30 156 L44 150 L150 150 L158 151 Q172 153 182 164 Q190 170 198 172 L198 200 Z';
const CAVE = 'M148 200 Q146 176 170 173 Q194 176 192 200 Z';
const CAVEIN = 'M156 200 Q156 182 170 179 Q184 182 184 200 Z';
const ROCKS = [
  'M20 182 Q24 170 38 170 Q50 172 50 184 Q44 192 28 192 Z',
  'M60 170 Q66 160 80 162 Q92 166 90 178 Q80 186 66 182 Z',
  'M100 162 Q108 156 120 158 Q130 164 126 174 Q114 178 104 174 Z',
  'M60 192 Q72 184 88 188 Q96 196 84 200 L64 200 Z',
  'M104 186 Q114 180 128 184 Q134 192 128 200 L108 200 Q100 194 104 186 Z',
  'M132 160 Q142 158 144 166 Q140 172 132 170 Z',
  'M6 186 Q14 178 20 188 Q16 198 8 198 Z',
];
const HILL = 'M158 151 L166 130 L174 138 L186 114 L198 128 L198 172 Q190 170 182 164 Q172 153 158 151 Z';

export const DRAGON: Lesson = {
  id: 'fantasy-dragon', af: 'Vriendelike draak', en: 'Friendly dragon', level: 4, size: 200,
  steps: [
    ...mapSteps(dragonBody, 1.1, 2, 5.9),
    [{ d: MOUNT }],
    [{ d: ROCKS[0] }, { d: ROCKS[1] }, { d: ROCKS[2] }, { d: ROCKS[3] }, { d: ROCKS[4] }, { d: ROCKS[5] }, { d: ROCKS[6] }],
    [hatch(ROCKS[1], box(60, 160, 32, 26), 50, 4, 0.45), hatch(ROCKS[2], box(100, 156, 30, 22), 50, 4, 0.45), hatch(ROCKS[4], box(100, 180, 34, 20), 50, 4, 0.45), hatch(ROCKS[0], box(18, 168, 34, 26), 50, 4, 0.45)],
    [{ d: CAVE }, { d: CAVEIN }],
    [hatch(CAVEIN, box(154, 176, 32, 26), 60, 3.5, 0.6), dots('M158 200 Q166 187 174 191 Q182 185 184 200Z', box(156, 184, 30, 18), 4, 1.2)],
    [{ d: HILL }, { d: 'M181 124 L186 114 L192.9 122 L189 125 L186 122 L184 126Z' }, { d: 'M150 150 L149 144 M152 150 L154 143 M155 150 L158 146 M42 151 L41 145 M45 151 L47 144 M48 151 L51 147', w: 0.8 }],
    [cloud(4, 22, 0.9), cloud(84, 12, 0.7), { d: ellipsePath(176, 22, 8, 8) }, { d: 'M176 8 V11 M176 33 V36 M162 22 H165 M187 22 H190 M166 12 L168 14 M186 12 L184 14 M166 32 L168 30 M186 32 L184 30', w: 0.9 }, { d: 'M120 6 Q122 3 124 6 Q126 3 128 6' }, { d: 'M60 8 Q62 5 64 8 Q66 5 68 8' }],
  ],
};

// ---------------------------------------------------------------- 2. unicorn
/** Flame-like locks standing on a curve (a mane): each lock a curly tongue, bases on the curve. */
const locks = (p0: Pt, c: Pt, p1: Pt, n: number, len: number, t0 = 0, t1 = 1, flip = 1, drift = 0.8): string => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    const a = qp(p0, c, p1, t);
    if (i === 0) d += `M${a[0]} ${a[1]}`;
    if (i < n) {
      const tm = t0 + ((t1 - t0) * (i + 0.5)) / n;
      const m = qp(p0, c, p1, tm);
      const tg = qt(p0, c, p1, tm);
      const l = Math.hypot(tg[0], tg[1]) || 1;
      const ox = (-tg[1] / l) * flip;
      const oy = (tg[0] / l) * flip;
      const tip: Pt = [r1(m[0] + ox * len + (tg[0] / l) * len * drift), r1(m[1] + oy * len + (tg[1] / l) * len * drift)];
      const nx = qp(p0, c, p1, t0 + ((t1 - t0) * (i + 1)) / n);
      const c1: Pt = [r1(a[0] + ox * len * 0.9), r1(a[1] + oy * len * 0.9)];
      const c2: Pt = [r1((tip[0] + nx[0]) / 2 + ox * len * 0.1 - (tg[0] / l) * 1.5), r1((tip[1] + nx[1]) / 2 + oy * len * 0.1 - (tg[1] / l) * 1.5)];
      d += ` Q${c1[0]} ${c1[1]} ${tip[0]} ${tip[1]} Q${c2[0]} ${c2[1]} ${nx[0]} ${nx[1]}`;
    }
  }
  return d;
};
/** A flower from above: a scalloped outline of n petals plus its middle. */
const flower = (cx: number, cy: number, R: number, n = 5): Piece[] => {
  const pts: string[] = [];
  const R0 = R * 0.78;
  const rho = R * 0.52;
  for (let k = 0; k <= n; k++) {
    const a = ((-90 + (360 * k) / n) * Math.PI) / 180;
    pts.push(`${r1(cx + R0 * Math.cos(a))} ${r1(cy + R0 * Math.sin(a))}`);
  }
  let d = `M${pts[0]}`;
  for (let k = 1; k <= n; k++) d += ` A${r1(rho)} ${r1(rho)} 0 0 1 ${pts[k]}`;
  return [{ d: d + 'Z' }, { d: ellipsePath(cx, cy, R * 0.28, R * 0.28) }];
};
const stemLeaf = (x: number, top: number, bottom: number, side = 1): Piece => ({
  d: `M${x} ${top} V${bottom} M${x} ${r1(top + (bottom - top) * 0.45)} Q${x + 7 * side} ${r1(top + (bottom - top) * 0.45 - 6)} ${x + 12 * side} ${r1(top + (bottom - top) * 0.45 - 3)} Q${x + 7 * side} ${r1(top + (bottom - top) * 0.45 + 2)} ${x} ${r1(top + (bottom - top) * 0.45 + 3)}`,
  w: 0.9,
});

const U_SIL = 'M56 26 Q46 30 40 40 Q34 46 30 54 Q27 58 31 61 Q36 62 42 58 Q50 56 58 50 Q60 62 62 72 Q60 82 66 90 Q52 90 40 93 Q34 96 34 102 Q32 110 29 117 L27 123 Q31 126 37 124 L38 117 Q40 110 43 107 Q48 103 54 105 Q62 108 68 106 Q80 122 100 118 Q107 130 109 138 Q114 142 115 148 L114 158 L112 165 L127 165 L124 158 Q124 150 128 142 Q136 134 134 124 Q138 106 128 97 Q110 70 92 66 Q86 60 82 52 Q74 30 56 26 Z';
const U_FARF = 'M70.5 109.1 Q64 118 58 124 Q53 130 55 138 L53 144 Q58 147 62 145 L61 138 Q62 130 66 126 Q74 122 78.9 115.7 Z';
const U_FARH = 'M92.3 118.7 Q91 130 90 140 L89 158 L87 165 L99 165 L98 157 Q98 147 99.5 141 Q103 135 104.8 127 Z';
const U_TAILH = 'M134.5 108.3 Q140 110 144 118 Q150 130 143 146 Q140 156 152 162 Q150 156 154 150 Q170 130 160 108 Q150 88 128 97 Z';
const U_HOLES = `M0 0 H200 V200 H0 Z ${U_SIL} ${U_FARF} ${U_FARH} ${U_TAILH}`;
const U_HORN = 'M44 32 Q34 18 26 3 Q40 14 49.5 27.9 Z';
const U_GROUND = 'M2 200 L2 172 Q30 164 60 165 L198 165 L198 200 Z';
const hornStripes = (): string => {
  const base: Pt = [46.7, 30];
  const tip: Pt = [26, 3];
  let d = '';
  for (let i = 1; i <= 6; i++) {
    const t = i / 7.2;
    const cx = base[0] + (tip[0] - base[0]) * t;
    const cy = base[1] + (tip[1] - base[1]) * t;
    d += `M${r1(cx - 7)} ${r1(cy + 1.5)} L${r1(cx + 7)} ${r1(cy - 3)} `;
  }
  return d;
};
const rainbow = (): Piece[] => {
  const arcs = [54, 49, 44, 39, 34, 29].map((r) => `M${144 - r} 165 A${r} ${r} 0 0 1 ${144 + r} 165`);
  return arcs.map((d) => ({ d, clip: U_HOLES }));
};

export const UNICORN: Lesson = {
  id: 'fantasy-unicorn', af: 'Eenhoring op sy agterpote', en: 'Rearing unicorn', level: 4, size: 200,
  steps: [
    [{ d: 'M56 26 Q46 30 40 40 Q34 46 30 54 Q27 58 31 61 Q36 62 42 58 Q50 56 58 50' }],
    [{ d: 'M56 26 Q74 30 82 52 Q86 60 92 66' }, { d: 'M58 50 Q60 62 62 72 Q60 82 66 90' }],
    [{ d: 'M92 66 Q110 70 128 97 Q138 106 134 124 Q136 134 128 142 Q124 150 124 158 L127 165 L112 165 L114 158 L115 148 Q114 142 109 138 Q107 130 100 118 Q80 122 68 106' }],
    [{ d: 'M66 90 Q52 90 40 93 Q34 96 34 102 Q32 110 29 117 L27 123 Q31 126 37 124 L38 117 Q40 110 43 107 Q48 103 54 105 Q62 108 68 106' }],
    [{ d: U_FARF }, { d: U_FARH }],
    [{ d: U_HORN }, { d: 'M56 26 Q54 15 59 9 Q62.5 17 59.5 27' }],
    [{ d: hornStripes(), clip: U_HORN, w: 0.8 }],
    [{ d: 'M42 38 Q47 33 52 39 Q47 43 42 38Z' }, dot(47, 38, 2.6), dot(47.8, 37, 0.8), { d: 'M41 36 L38 33 M43 34 L41 30 M46 33 L45 29', w: 0.7 }],
    [{ d: 'M31.5 51 Q34.5 49.5 36.5 52', w: 0.9 }, { d: 'M31 58 Q38 58 44 53', w: 0.9 }, { d: 'M50 44 Q55 49 53 55', w: 0.7 }],
    [{ d: locks([56, 26], [74, 30], [82, 52], 4, 15, 0.04, 1, -1, 0.9) + ' ' + locks([82, 52], [86, 60], [92, 66], 2, 14, 0, 1, -1, 0.9).replace(/^M[\d. ]+/, '') }],
    [{ d: 'M47 31 Q50 26 55 27 Q52 31 47 31Z' }, { d: 'M62 30 Q70 36 74 48 M66 28 Q76 34 80 46 M70 30 Q78 38 82 50', w: 0.6 }],
    [{ d: U_TAILH }],
    [{ d: 'M132 102 Q152 100 158 122 Q164 140 152 156 M137 112 Q150 114 151 130 Q152 142 146 152', w: 0.7 }],
    [{ d: 'M78 68 Q70 84 74 98 Q78 104 84 106', w: 0.8 }, { d: 'M118 104 Q128 118 118 134', w: 0.8 }, { d: 'M62 92 Q58 100 64 106 M104 100 L106 96 L109 100 L113 100 L110 103 L111 107 L106 105 L102 107 L103 103 L99 100Z', w: 0.7 }],
    [{ d: 'M36 118 L38 117 M28 120 L38 121 M115 150 L124 150 M114 156 L125 156 M90 150 L98 150 M89 156 L99 156 M54 140 L62 140', w: 0.7 }],
    [hatch('M68 106 Q80 122 100 118 L100 112 Q80 114 68 100Z', box(66, 100, 36, 24), 70, 3, 0.45), fur('M58 50 Q60 62 62 72 Q60 82 66 90 L78 86 L72 60Z', box(56, 50, 24, 42), 5, 70, 0.5)],
    [{ d: U_GROUND }],
    [...rainbow()],
    [{ d: 'M30 168 L28 160 M33 168 L35 161 M37 168 L40 163 M64 165 L62 158 M68 165 L70 159 M72 165 L75 160', w: 0.8 }],
    [...flower(16, 182, 9), stemLeaf(16, 191, 199), ...flower(44, 188, 7), stemLeaf(44, 195, 199, -1)],
    [...flower(76, 180, 8), stemLeaf(76, 188, 199), ...flower(150, 184, 9), stemLeaf(150, 193, 199, -1), ...flower(180, 178, 8), stemLeaf(180, 186, 199)],
    [cloud(100, 22, 1), cloud(150, 52, 0.8), { d: ellipsePath(178, 20, 9, 9) }, { d: 'M178 5 V8 M178 32 V35 M163 20 H166 M190 20 H193 M168 10 L170 12 M188 10 L186 12 M168 30 L170 28 M188 30 L186 28', w: 0.9 }],
    [star(12, 22, 4), star(16, 52, 3), star(76, 12, 3)],
  ],
};

// ---------------------------------------------------------------- 3. phoenix
interface Fan {
  S: Pt;
  angles: number[];
  r0: number;
  rays: number[];
  extra: number;
  bend: (th: number, r: number) => number;
  mirror?: boolean;
  b?: number;
  curl?: number;
}
const fanPt = (f: Fan, th: number, r: number): Pt => {
  const a = ((th + f.bend(th, r)) * Math.PI) / 180;
  const x = f.S[0] + r * Math.cos(a);
  return [r1(f.mirror ? 200 - x : x), r1(f.S[1] + r * Math.sin(a))];
};
const perpCtrl = (a: Pt, c: Pt, k: number): Pt => {
  const dx = c[0] - a[0];
  const dy = c[1] - a[1];
  return [r1((a[0] + c[0]) / 2 + -dy * k), r1((a[1] + c[1]) / 2 + dx * k)];
};
/** The blades of a fan: each one closed, clockwise on the screen. Also their middle lines. */
const fan = (f: Fan): { blades: string[]; veins: string[]; tips: Pt[] } => {
  const blades: string[] = [];
  const veins: string[] = [];
  const tips: Pt[] = [];
  const kb = f.b ?? 0.28;
  for (let i = 0; i < f.angles.length - 1; i++) {
    const th0 = f.angles[i];
    const th1 = f.angles[i + 1];
    const A = fanPt(f, th0, f.r0);
    const B = fanPt(f, th1, f.r0);
    const A2 = fanPt(f, th0, f.rays[i]);
    const B2 = fanPt(f, th1, f.rays[i + 1]);
    const thm = (th0 + th1) / 2 + (f.curl ?? 6);
    const T = fanPt(f, thm, Math.max(f.rays[i], f.rays[i + 1]) + f.extra);
    const c1 = perpCtrl(A2, T, f.mirror ? kb : -kb);
    const c2 = perpCtrl(T, B2, f.mirror ? -kb : kb);
    const fwd = `M${A[0]} ${A[1]} L${A2[0]} ${A2[1]} Q${c1[0]} ${c1[1]} ${T[0]} ${T[1]} Q${c2[0]} ${c2[1]} ${B2[0]} ${B2[1]} L${B[0]} ${B[1]}Z`;
    const rev = `M${B[0]} ${B[1]} L${B2[0]} ${B2[1]} Q${c2[0]} ${c2[1]} ${T[0]} ${T[1]} Q${c1[0]} ${c1[1]} ${A2[0]} ${A2[1]} L${A[0]} ${A[1]}Z`;
    blades.push(f.mirror ? rev : fwd);
    const m0 = fanPt(f, (th0 + th1) / 2, f.r0 + 3);
    const m1: Pt = [r1(m0[0] + (T[0] - m0[0]) * 0.72), r1(m0[1] + (T[1] - m0[1]) * 0.72)];
    veins.push(`M${m0[0]} ${m0[1]} L${m1[0]} ${m1[1]}`);
    tips.push(T);
  }
  return { blades, veins, tips };
};
const fanCore = (f: Fan, r: number): string => {
  const pts = f.angles.map((a) => fanPt(f, a, r));
  const S: Pt = [f.mirror ? 200 - f.S[0] : f.S[0], f.S[1]];
  const list = (f.mirror ? [...pts].reverse() : pts).map((q) => `L${q[0]} ${q[1]}`).join(' ');
  return `M${S[0]} ${S[1]} ${list}Z`;
};
const wingBend = (_th: number, r: number): number => 0.06 * r;
const tailBend = (th: number, r: number): number => (th - 90) * 0.003 * r;
const mkWing = (mirror: boolean): Fan => ({ S: [85, 84], angles: [160, 174, 188, 202, 216, 230, 244], r0: 54, rays: [50, 58, 68, 76, 74, 66, 56], extra: 12, bend: wingBend, mirror });
const tailFans: Fan[] = [
  { S: [100, 118], angles: [62, 73, 84, 96, 107, 118], r0: 46, rays: [56, 62, 66, 66, 62, 56], extra: 12, bend: tailBend, curl: 5 },
];
/** A ring-shaped sector between radius ra and rb (a closed shape, used as the clip of a pattern). */
const fanRing = (f: Fan, ra: number, rb: number): string => {
  const outer = f.angles.map((a) => fanPt(f, a, rb));
  const inner = f.angles.map((a) => fanPt(f, a, ra)).reverse();
  const all = [...outer, ...inner];
  return `M${all[0][0]} ${all[0][1]} ${all.slice(1).map((q) => `L${q[0]} ${q[1]}`).join(' ')}Z`;
};
const PH_BODY = 'M90 44 Q94 41 100 41 Q110 48 108 58 Q108 68 114 80 Q122 98 112 114 Q106 128 100 138 Q94 128 88 114 Q78 98 86 80 Q92 68 98 62 Q93 61 90 56 Q86 56 82 58 Q80 56 82 52 Q84 46 90 44Z';
const PH_TORSO = 'M98 62 Q92 68 86 80 Q78 98 88 114 Q94 128 100 138 Q106 128 112 114 Q122 98 114 80 Q108 68 108 58Z';
const lw = mkWing(false);
const rw = mkWing(true);
const LF = fan(lw);
const RF = fan(rw);
const TF = tailFans.map(fan);
const WING_CORE_L = fanCore(lw, 54);
const WING_CORE_R = fanCore(rw, 54);
const TAIL_RING = fanRing(tailFans[0], 18, 46);
const flameTongue = (x: number, w: number, h: number, lean: number): string => `M${x} 199 C${x - 5} ${r1(199 - h * 0.35)} ${r1(x + lean * 0.3 - 3)} ${r1(199 - h * 0.7)} ${x + lean} ${199 - h} C${x + lean + 3} ${r1(199 - h * 0.6)} ${x + w + 3} ${r1(199 - h * 0.4)} ${x + w} 199Z`;
const flameIn = (x: number, w: number, h: number, lean: number): string => `M${r1(x + w * 0.22)} 199 Q${r1(x + w * 0.1)} ${r1(199 - h * 0.35)} ${r1(x + lean * 0.7 + w * 0.15)} ${r1(199 - h * 0.62)} Q${r1(x + w * 0.62)} ${r1(199 - h * 0.3)} ${r1(x + w * 0.78)} 199Z`;
const FL: [number, number, number, number][] = [[4, 12, 34, 6], [16, 12, 50, -6], [28, 12, 40, 6], [40, 12, 28, -5], [150, 12, 30, 5], [162, 12, 44, -6], [174, 12, 54, 6], [186, 12, 32, -5]];
const PH_HOLES = `M0 0 V200 H200 V0 Z ${PH_BODY} ${[LF, RF, ...TF].flatMap((x) => x.blades).join(' ')} ${WING_CORE_L} ${WING_CORE_R} ${TAIL_RING} ${FL.map(([x, w, h, l]) => flameTongue(x, w, h, l)).join(' ')}`;
const halo = (): Piece[] => {
  let d = '';
  for (let k = 0; k < 32; k++) {
    const an = (k * 360) / 32;
    const c = Math.cos((an * Math.PI) / 180);
    const sn = Math.sin((an * Math.PI) / 180);
    const r0 = k % 2 ? 72 : 68;
    const r2 = k % 2 ? 84 : 96;
    d += `M${r1(100 + c * r0)} ${r1(88 + sn * r0)} L${r1(100 + c * r2)} ${r1(88 + sn * r2)} `;
  }
  return [{ d: ellipsePath(100, 88, 62, 62), clip: PH_HOLES }, { d: ellipsePath(100, 88, 54, 54), clip: PH_HOLES, w: 0.7 }, { d, clip: PH_HOLES, w: 0.8 }];
};
const plume = (a: Pt, b: Pt, t: Pt, k = 0.25): string => {
  const c1 = perpCtrl(a, t, -k);
  const c2 = perpCtrl(t, b, k);
  return `M${a[0]} ${a[1]} Q${c1[0]} ${c1[1]} ${t[0]} ${t[1]} Q${c2[0]} ${c2[1]} ${b[0]} ${b[1]}`;
};

export const PHOENIX: Lesson = {
  id: 'fantasy-phoenix', af: 'Feniks wat opstyg', en: 'Rising phoenix', level: 4, size: 200,
  steps: [
    [{ d: PH_BODY }],
    [{ d: 'M95 50 Q98 47 102 50 Q98 53 95 50Z' }, dot(98.5, 50, 1.9), dot(99.2, 49.3, 0.6), { d: 'M82.5 55.5 Q86 55 90 56.5', w: 0.8 }, dot(85.5, 51, 0.9)],
    [{ d: plume([94.5, 41.75], [100, 41], [108, 14]) }, { d: plume([100, 41], [105.5, 46.2], [124, 24]) }, { d: plume([105.5, 46.2], [108.1, 52.3], [128, 42]) }],
    [feathers(PH_TORSO, box(80, 58, 40, 80), 8, 0.6)],
    [{ d: WING_CORE_L }, { d: WING_CORE_R }],
    [feathers(WING_CORE_L, box(20, 30, 70, 60), 8, 0.6), feathers(WING_CORE_R, box(110, 30, 70, 60), 8, 0.6)],
    [...LF.blades.map((d) => ({ d }))],
    [...RF.blades.map((d) => ({ d }))],
    [{ d: TAIL_RING }, feathers(TAIL_RING, box(60, 130, 80, 40), 8, 0.6)],
    [...TF[0].blades.map((d) => ({ d }))],
    [{ d: LF.veins.join(' '), w: 0.7 }, { d: RF.veins.join(' '), w: 0.7 }, { d: TF[0].veins.join(' '), w: 0.7 }],
    [...FL.slice(0, 4).map(([x, w, h, l]) => ({ d: flameTongue(x, w, h, l) }))],
    [...FL.slice(4).map(([x, w, h, l]) => ({ d: flameTongue(x, w, h, l) }))],
    [...FL.map(([x, w, h, l]) => ({ d: flameIn(x, w, h, l), w: 0.9 }))],
    [...halo()],
    [star(20, 12, 4), star(182, 14, 4), star(60, 6, 3), star(146, 6, 3)],
    [...[[30, 104], [172, 108], [14, 138], [186, 134], [62, 156], [140, 150], [50, 118], [150, 122]].map(([x, y]) => ({ d: `M${x} ${y - 4.5} Q${x + 3.2} ${y} ${x} ${y + 3} Q${x - 3.2} ${y} ${x} ${y - 4.5}Z` }))],
  ],
};

// ---------------------------------------------------------------- 4. monarch butterfly
const mirrorX = (d: string): string =>
  d.replace(/([MLTQSCAHVZ])([^MLTQSCAHVZ]*)/g, (_m, c: string, rest: string) => {
    const n = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    const ar = ARITY[c];
    const out = n.map((v, i) => {
      const k = i % (ar || 1);
      if (c === 'A') return k === 5 ? r1(200 - v) : k === 4 ? 1 - v : v;
      if (c === 'H') return r1(200 - v);
      if (c === 'V') return v;
      return k % 2 === 0 ? r1(200 - v) : v;
    });
    return c + out.join(' ');
  });
/** Reverse the direction of a single closed or open path made of M, L, Q, C. */
const revPath = (d: string): string => {
  const toks = [...d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)].map((m) => ({ c: m[1], n: (m[2].match(/-?\d*\.?\d+/g) ?? []).map(Number) }));
  const closed = toks.some((t) => t.c === 'Z');
  const segs = toks.filter((t) => t.c !== 'M' && t.c !== 'Z');
  const start = toks[0].n;
  const ends: number[][] = [start, ...segs.map((sg) => sg.n.slice(-2))];
  let out = `M${ends[ends.length - 1].join(' ')}`;
  for (let i = segs.length - 1; i >= 0; i--) {
    const ctrls: number[] = [];
    for (let k = segs[i].n.length - 4; k >= 0; k -= 2) ctrls.push(segs[i].n[k], segs[i].n[k + 1]);
    out += ` ${segs[i].c}${[...ctrls, ...ends[i]].join(' ')}`;
  }
  return out + (closed ? 'Z' : '');
};
const both = (d: string, w?: number): Piece[] => [{ d, ...(w ? { w } : {}) }, { d: mirrorX(d), ...(w ? { w } : {}) }];
const petalsRing = (cx: number, cy: number, r0: number, r1: number, n: number): string => petals(cx, cy, r0, r1, n, 0.5, true).d;
const m_FORE = 'M95.6 82.6 Q70 40 24 30 Q12 56 40 92 Q66 98 96.1 92.8';
const m_HIND = 'M96.1 92.8 Q66 98 40 92 Q28 108 36 126 Q50 146 72 142 Q92 136 97.4 111.8';
const m_BODY = 'M100 65 Q104.5 66 104.5 71 Q102 74 104.2 78 Q105 90 102.8 98 Q103.4 116 100 130 Q96.6 116 97.2 98 Q95 90 95.8 78 Q98 74 95.5 71 Q95.5 66 100 65Z';
const m_INNERF: [Pt, Pt, Pt] = [[37.4, 33.8], [30, 60], [50.5, 94]];
const m_INNERH = ['M50.5 94 Q42 110 46 122 Q58 134 76 130 Q84 128 88.35 131.45'];
const m_HOLES = `M0 0 H200 V200 H0 Z ${m_BODY.replace('Z', '')} ${revPath(m_BODY)} ${m_FORE}Z ${m_HIND}Z ${revPath(mirrorX(m_FORE) + 'Z')} ${revPath(mirrorX(m_HIND) + 'Z')}`;
const inner = (t: number): Pt => qp(m_INNERF[0], m_INNERF[1], m_INNERF[2], t);
const circ = (x: number, y: number, r: number): Piece => ({ d: ellipsePath(x, y, r, r), w: 0.8 });
const lineTo = (a: Pt, c: Pt, b: Pt): string => `M${a[0]} ${a[1]} Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`;

export const MONARCH: Lesson = {
  id: 'fantasy-monarch', af: 'Monarkvlinder op \u2019n blom', en: 'Monarch butterfly on a flower', level: 4, size: 200,
  steps: [
    [{ d: m_BODY }, { d: 'M98.4 67.5 A1.2 1.2 0 1 0 98.4 67.6Z', dot: true, w: 0.5 }, { d: 'M101.6 67.5 A1.2 1.2 0 1 0 101.6 67.6Z', dot: true, w: 0.5 }],
    [...both(m_FORE)],
    [...both(m_HIND)],
    [...both(lineTo([37.4, 33.8], [30, 60], [50.5, 94]))],
    [...both(m_INNERH[0])],
    [...both(`${lineTo([95.8, 83.5], [70, 60], inner(0.12))} ${lineTo([95.9, 85.8], [66, 72], inner(0.32))} ${lineTo([96, 88], [66, 84], inner(0.52))} ${lineTo([96, 90.5], [70, 94], inner(0.74))}`, 0.8)],
    [...both(`${lineTo([96.3, 94.2], [76, 102], [45.1, 110])} ${lineTo([96.6, 99], [70, 112], [46, 122])} ${lineTo([96.9, 103], [78, 122], [59.5, 130])} ${lineTo([97.2, 108], [90, 124], [78, 129.4])}`, 0.8)],
    [...both('M92 87 Q80 74 70 76 Q68 86 82 90 Q90 90 92 87Z', 0.8)],
    [...both('M92 98 Q78 98 70 108 Q80 116 90 108Z', 0.7)],
    [...[[28, 44], [28.3, 52], [29.5, 62], [33.5, 72], [40.5, 84]].flatMap(([x, y]) => [circ(x, y, 1.8), circ(200 - x, y, 1.8)])],
    [...[[39, 108], [41, 124], [56, 136], [68, 137], [80, 134]].flatMap(([x, y]) => [circ(x, y, 1.8), circ(200 - x, y, 1.8)])],
    [{ d: 'M98 66.5 Q90 52 80 48 M102 66.5 Q110 52 120 48', w: 0.9 }, { d: ellipsePath(79, 47.5, 3, 2) }, { d: ellipsePath(121, 47.5, 3, 2) }],
    [{ d: 'M97.5 102 Q100 103.5 102.5 102 M97.2 108 Q100 109.6 102.8 108 M97.6 114 Q100 115.6 102.4 114 M98 120 Q100 121.4 102 120 M98.8 125 Q100 126 101.2 125', w: 0.7 }, dot(98.6, 80, 0.8), dot(101.4, 80, 0.8), dot(98.8, 84, 0.8), dot(101.2, 84, 0.8)],
    [{ d: petalsRing(100, 150, 14, 38, 14), clip: m_HOLES }],
    [{ d: ellipsePath(100, 150, 13, 13) }, { d: ellipsePath(100, 150, 8, 8) }],
    [dots(ellipsePath(100, 150, 8, 8), box(90, 140, 20, 20), 3.6, 0.9)],
    [{ d: 'M100 188 V200 M100 194 Q88 190 82 196 Q90 200 100 198 M100 192 Q112 188 120 194 Q112 198 100 196', w: 0.9 }],
    [...flower(24, 148, 11), stemLeaf(24, 159, 199), ...flower(176, 142, 11), stemLeaf(176, 153, 199, -1)],
    [...flower(46, 178, 8), stemLeaf(46, 186, 199, -1), ...flower(152, 180, 8), stemLeaf(152, 188, 199), ...flower(8, 186, 6), ...flower(192, 188, 6)],
    [{ d: 'M60 200 L58 192 M64 200 L67 193 M134 200 L131 193 M138 200 L141 191 M14 200 L12 194 M184 200 L186 193', w: 0.8 }],
    [{ d: ellipsePath(184, 13, 7, 7) }, { d: 'M184 2 V4 M184 22 V24 M173 13 H175 M193 13 H195 M176 5 L177.5 6.5 M192 5 L190.5 6.5', w: 0.9 }, cloud(2, 14, 0.7)],
  ],
};

// ---------------------------------------------------------------- 5. T-rex
/** Turn a closed path so that it runs counter-clockwise on the screen (a hole for a clip). */
const asHole = (d: string): string => {
  const pts = [...d.matchAll(/(-?\d*\.?\d+)[ ,](-?\d*\.?\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const q = pts[(i + 1) % pts.length];
    a += pts[i][0] * q[1] - q[0] * pts[i][1];
  }
  return a > 0 ? revPath(d) : d;
};
const RECT = 'M0 0 H200 V200 H0 Z';
/** A fern frond: a curved stem with pairs of leaflets (each leaflet a closed lens). */
const frond = (base: Pt, ctrl: Pt, tip: Pt, n: number, L: number): { stem: string; leaves: string[] } => {
  const leaves: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = 0.1 + (0.86 * i) / (n - 1);
    const p = qp(base, ctrl, tip, t);
    const tg = qt(base, ctrl, tip, t);
    const l = Math.hypot(tg[0], tg[1]) || 1;
    const u: Pt = [tg[0] / l, tg[1] / l];
    const nrm: Pt = [-u[1], u[0]];
    const Lt = L * (1 - 0.62 * t);
    for (const side of [1, -1]) {
      const T: Pt = [r1(p[0] + nrm[0] * side * Lt * 0.82 + u[0] * Lt * 0.5), r1(p[1] + nrm[1] * side * Lt * 0.82 + u[1] * Lt * 0.5)];
      const dx = T[0] - p[0];
      const dy = T[1] - p[1];
      const w = 0.2;
      const c1: Pt = [r1(p[0] + dx * 0.5 - dy * w), r1(p[1] + dy * 0.5 + dx * w)];
      const c2: Pt = [r1(p[0] + dx * 0.5 + dy * w), r1(p[1] + dy * 0.5 - dx * w)];
      leaves.push(`M${p[0]} ${p[1]} Q${c1[0]} ${c1[1]} ${T[0]} ${T[1]} Q${c2[0]} ${c2[1]} ${p[0]} ${p[1]}Z`);
    }
  }
  return { stem: `M${base[0]} ${base[1]} Q${ctrl[0]} ${ctrl[1]} ${tip[0]} ${tip[1]}`, leaves };
};
const TR_A = 'M12 62 Q14 54 26 51 Q40 47 52 44 Q62 42 70 48 Q80 52 90 62 Q108 70 130 64';
const TR_B = 'M130 64 Q162 58 190 84 Q197 90 196 94 Q168 90 140 100 Q156 114 150 128 Q146 140 138 146 Q134 152 136 160 L138 166 L100 166';
const TR_C = 'M100 166 L100 156 Q110 156 118 152 Q116 146 110 138 Q100 128 98 116 Q96 108 92 106 Q78 112 68 100 Q62 90 64 80 Q62 74 64 70 Q40 76 18 72 Q10 70 12 62';
const TR_SIL = `${TR_A} ${TR_B.replace(/^M[\d. ]+/, '')} ${TR_C.replace(/^M[\d. ]+/, '')}Z`;
const TR_SIL_HOLE = revPath(TR_SIL);
const TR_FAR = asHole('M138 108 Q160 116 158 134 Q156 146 150 152 L154 160 L160 166 L120 166 L120 150 L130 140 Z');
const TR_ARM = 'M80 82 Q88 82 90 90 Q88 98 80 104 Q76 106 74 104 Q74 98 78 92 Q76 88 80 82Z';
const TR_BODYTEX = `M70 48 Q80 52 90 62 Q108 70 130 64 ${TR_B.replace(/^M[\d. ]+/, '')} ${TR_C.replace(/^M[\d. ]+/, '').split(' Q62 74 64 70')[0]} Q76 66 70 48Z`;
const TR_TEX = `${TR_BODYTEX} ${asHole(TR_ARM)}`;
const FERNS = [
  frond([22, 199], [12, 170], [38, 134], 9, 13),
  frond([22, 199], [34, 178], [70, 164], 8, 12),
  frond([20, 199], [0, 182], [6, 150], 7, 11),
  frond([178, 199], [190, 168], [170, 132], 9, 13),
  frond([178, 199], [164, 180], [140, 172], 6, 11),
  frond([178, 199], [200, 184], [194, 150], 7, 11),
];
const FERN_HOLES = FERNS.flatMap((f) => f.leaves.map(asHole)).join(' ');
const BG1 = `${RECT} ${TR_SIL_HOLE} ${TR_FAR}`;
const BG2 = `${BG1} ${FERN_HOLES}`;
const VOLC = 'M96 124 Q132 104 146 38 Q158 30 170 38 Q184 104 200 126 Z';
const TR_LAVA = 'M156.8 40 Q150 60 158 74 Q164 90 154 108 Q166 106 170 98 Q172 84 166 74 Q170 58 162.8 39.3 Z';

export const TREX: Lesson = {
  id: 'fantasy-trex', af: 'Tiranosourus tussen die varings', en: 'T-rex among the ferns', level: 4, size: 200,
  steps: [
    [{ d: TR_A }],
    [{ d: TR_B }],
    [{ d: TR_C }],
    [{ d: 'M43 53 Q50 46 57 52 Q50 59 43 53Z' }, { d: ellipsePath(50, 53, 3.3, 3.3) }, { d: 'M50 50.5 V55.5', w: 0.9 }, dot(51.2, 51.8, 0.9), { d: 'M40 49 Q50 41 60 49', w: 0.9 }, dot(20, 56, 1.4)],
    [{ d: 'M13 66 Q30 69 48 66 Q58 66 64 70' }, { d: 'M26 70 Q40 73 56 70', w: 0.6 }, { d: 'M66 58 Q70 62 68 66 M70 54 Q75 58 73 62', w: 0.7 }],
    [{ d: TR_ARM }, { d: 'M75 104 L71 109 L77 106Z M79 105 L77 111 L82 106Z', w: 0.8 }],
    [{ d: 'M64 80 Q76 66 70 48', w: 0.9 }, { d: 'M66 90 Q72 94 76 100 M88 96 Q96 92 98 104', w: 0.6 }],
    [{ d: 'M138 108 Q160 116 158 134 Q156 146 150 152 L154 160 L160 166 L120 166 L120 150 L130 140 Z', clip: `${RECT} ${TR_SIL_HOLE}` }],
    [{ d: 'M106 166 L108 155.4 M114 166 L116 153 M100 157.5 L92.5 158.5 L100 160.5 Z M100 161 L92.5 162.5 L100 164 Z M100 164.2 L93 166 L100 166 Z', w: 0.9 }, { d: 'M126 104 Q146 112 138 140 M118 112 Q110 124 118 144', w: 0.8 }],
    [scales(TR_TEX, box(10, 40, 195, 130), 4.2, 0.45)],
    [{ d: 'M2 166 H198 V200 H2 Z', clip: BG2 }],
    [{ d: VOLC, clip: BG1 }],
    [{ d: 'M146 36 Q158 28 170 36 Q158 44 146 36Z' }, { d: TR_LAVA, clip: BG1 }],
    [hatch('M141 58 Q144 48 146 38 L150 40 L150 58Z', box(140, 38, 12, 22), 40, 3, 0.5)],
    [cloud(140, 20, 1.1), cloud(158, 8, 0.8)],
    [{ d: 'M2 130 Q24 114 48 126 Q62 132 80 126 Q92 122 100 126', clip: BG1 }],
    [{ d: 'M30 128 Q32 112 28 94', clip: BG1 }, { d: 'M28 94 Q16 88 8 96 Q18 94 28 94 Q14 82 6 82 Q20 86 28 94 Q34 80 46 82 Q36 86 28 94 Q42 90 50 98 Q40 92 28 94', clip: BG1, w: 0.9 }],
    [{ d: FERNS[0].stem, w: 0.9 }, { d: FERNS[0].leaves.join(' ') }],
    [{ d: FERNS[1].stem, w: 0.9 }, { d: FERNS[1].leaves.join(' ') }, { d: FERNS[2].stem, w: 0.9 }, { d: FERNS[2].leaves.join(' ') }],
    [{ d: FERNS[3].stem, w: 0.9 }, { d: FERNS[3].leaves.join(' ') }],
    [{ d: FERNS[4].stem, w: 0.9 }, { d: FERNS[4].leaves.join(' ') }, { d: FERNS[5].stem, w: 0.9 }, { d: FERNS[5].leaves.join(' ') }],
    [{ d: 'M70 184 Q74 176 84 177 Q92 180 90 188 Q82 192 72 190Z' }, { d: 'M102 188 Q106 182 116 184 Q122 190 116 196 Q106 196 102 188Z' }, { d: 'M46 174 L50 166 M120 176 L124 168', w: 0.7 }],
    [{ d: ellipsePath(26, 18, 9, 9) }, { d: 'M26 4 V7 M26 29 V32 M12 18 H15 M37 18 H40 M16 8 L18 10 M36 8 L34 10 M16 28 L18 26 M36 28 L34 26', w: 0.9 }, { d: 'M84 18 Q92 10 100 14 Q104 10 108 12 Q104 16 100 18 Q92 20 84 18Z' }],
  ],
};

// ---------------------------------------------------------------- 6. triceratops
const frillPt = (deg: number, k = 1): Pt => [r1(78 + 30 * k * Math.cos((deg * Math.PI) / 180)), r1(56 + 34 * k * Math.sin((deg * Math.PI) / 180))];
const FRILL_N = 11;
const frillAngles = Array.from({ length: FRILL_N + 1 }, (_, k) => 160 + (210 * k) / FRILL_N);
const frillEdge = (): string => {
  let d = '';
  for (let k = 1; k <= FRILL_N; k++) {
    const q = frillPt(frillAngles[k]);
    d += ` A6.4 6.4 0 0 1 ${q[0]} ${q[1]}`;
  }
  return d;
};
const FP0 = frillPt(160);
const TC_A = `M14 96 Q10 90 16 86 Q22 82 32 80 Q40 74 ${FP0[0]} ${FP0[1]}${frillEdge()} Q110 70 104 80`;
const TC_B = 'M104 80 Q126 70 152 74 Q178 76 188 94 Q192 104 198 116 Q194 118 190 114 Q184 112 178 112 Q182 130 176 144 L178 160 L180 166 L148 166 Q146 162 150 158 L152 144 Q150 130 148 128';
const TC_C = 'M148 128 Q130 136 114 128 Q116 150 118 160 L118 166 L90 166 Q88 162 92 158 L94 146 Q92 134 96 124 Q90 112 84 100 Q70 102 54 100 Q36 102 22 100 Q14 100 14 96';
const TC_SIL = `${TC_A} ${TC_B.replace(/^M[\d. ]+/, '')} ${TC_C.replace(/^M[\d. ]+/, '')}Z`;
const TC_HOLE = revPath(TC_SIL);
const TC_FARF = asHole('M118 124 L120 146 L122 160 Q122 166 124 166 L136 166 L136 150 Q134 136 132 124 Z');
const TC_FARH = asHole('M134 124 L138 146 L138 160 Q138 166 140 166 L152 166 L152 150 Q150 136 148 124 Z');
const TC_BG = `${RECT} ${TC_HOLE} ${TC_FARF} ${TC_FARH}`;
const TC_BODY = 'M104 80 Q126 70 152 74 Q178 76 188 94 Q192 104 198 116 Q194 118 190 114 Q184 112 178 112 Q182 130 176 144 L178 160 L180 166 L148 166 Q146 162 150 158 L152 144 Q150 130 148 128 Q130 136 114 128 Q116 150 118 160 L118 166 L90 166 Q88 162 92 158 L94 146 Q92 134 96 124 Q90 112 84 100 Q96 92 104 80Z';
const crown = (cx: number, cy: number, n: number, L: number, a0: number, a1: number): { leaves: string[]; ribs: string } => {
  const leaves: string[] = [];
  let ribs = '';
  for (let i = 0; i < n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180;
    const l = L * (0.75 + 0.25 * Math.sin((i / (n - 1)) * Math.PI));
    const T: Pt = [r1(cx + Math.cos(a) * l), r1(cy + Math.sin(a) * l + l * 0.25)];
    const m: Pt = [r1(cx + Math.cos(a) * l * 0.55), r1(cy + Math.sin(a) * l * 0.55 - l * 0.12)];
    const nx = -Math.sin(a) * l * 0.13;
    const ny = Math.cos(a) * l * 0.13;
    leaves.push(`M${cx} ${cy} Q${r1(m[0] + nx)} ${r1(m[1] + ny)} ${T[0]} ${T[1]} Q${r1(m[0] - nx)} ${r1(m[1] - ny)} ${cx} ${cy}Z`);
    ribs += `M${cx} ${cy} Q${m[0]} ${m[1]} ${r1(T[0] * 0.9 + cx * 0.1)} ${r1(T[1] * 0.9 + cy * 0.1)} `;
  }
  return { leaves, ribs };
};
const PALM_L = crown(22, 124, 5, 30, -165, -15);
const PALM_R = crown(190, 138, 4, 20, -160, -20);
const FERNS2 = [
  frond([10, 199], [8, 182], [34, 170], 7, 11),
  frond([58, 199], [52, 184], [74, 172], 6, 10),
  frond([168, 199], [176, 182], [150, 172], 6, 10),
  frond([194, 199], [190, 182], [168, 178], 7, 11),
];
const TC_FERNHOLES = FERNS2.flatMap((f) => f.leaves.map(asHole)).join(' ');
const TC_BG2 = `${TC_BG} ${TC_FERNHOLES}`;

export const TRICERATOPS: Lesson = {
  id: 'fantasy-triceratops', af: 'Driehoringdinosourus in die oertyd', en: 'Triceratops in the prehistoric land', level: 4, size: 200,
  steps: [
    [{ d: TC_A }],
    [{ d: TC_B }],
    [{ d: TC_C }],
    [{ d: TC_FARF, clip: `${RECT} ${TC_HOLE}` }, { d: TC_FARH, clip: `${RECT} ${TC_HOLE}` }],
    [{ d: `M${qp([16, 86], [22, 82], [32, 80], 0.2)[0]} ${qp([16, 86], [22, 82], [32, 80], 0.2)[1]} Q18 74 10 66 Q24 74 ${qp([16, 86], [22, 82], [32, 80], 0.7)[0]} ${qp([16, 86], [22, 82], [32, 80], 0.7)[1]}` }, { d: `M${qp([32, 80], [40, 74], FP0, 0.4)[0]} ${qp([32, 80], [40, 74], FP0, 0.4)[1]} Q30 56 10 42 Q36 52 ${qp([32, 80], [40, 74], FP0, 0.95)[0]} ${qp([32, 80], [40, 74], FP0, 0.95)[1]}` }, { d: 'M44 70 Q44 50 28 32 Q54 50 56 66 Z', clip: `${RECT} ${TC_HOLE}` }],
    [{ d: 'M36 83 Q43 77 50 83 Q43 89 36 83Z' }, { d: ellipsePath(43, 83, 3.2, 3.2) }, dot(43, 83, 1.8), dot(44, 82, 0.7), { d: 'M34 79 Q43 72 52 79', w: 0.9 }, dot(23, 88, 1.3)],
    [{ d: 'M15 93 Q38 98 62 95 Q72 94 80 98', w: 0.9 }, { d: 'M20 100 Q40 104 60 101', w: 0.6 }, { d: 'M66 92 L72 86 L74 94 Z' }],
    [{ d: `M${FP0[0]} ${FP0[1]} Q70 82 104 80`, w: 0.9 }, { d: ellipsePath(78, 56, 16, 18.7) }],
    [{ d: frillAngles.slice(1, -1).map((a) => `M${frillPt(a, 0.55)[0]} ${frillPt(a, 0.55)[1]} L${frillPt(a)[0]} ${frillPt(a)[1]}`).join(' '), w: 0.9 }],
    [dots(ellipsePath(78, 56, 16, 18.7), box(60, 36, 36, 40), 5, 1.2)],
    [{ d: 'M84 100 Q96 92 104 80', w: 0.9 }, scales(TC_BODY, box(80, 70, 125, 100), 5, 0.5)],
    [{ d: 'M112 100 Q102 118 112 134 M104 112 Q112 112 118 122', w: 0.8 }, { d: 'M156 96 Q170 104 160 128 M170 118 Q164 134 160 146', w: 0.8 }],
    [{ d: 'M99 166 L99 160 M107 166 L107 161 M153 166 L153 160 M161 166 L161 161 M169 166 L169 160', w: 0.8 }, { d: 'M96 150 Q104 154 112 150 M156 148 Q166 152 174 148', w: 0.6 }],
    [{ d: spikes([104, 80], [126, 70], [152, 74], 4, 5, 0.1, 0.95, 0.3), w: 0.9 }, { d: spikes([152, 74], [178, 76], [188, 94], 4, 5, 0.1, 0.95, 0.3), w: 0.9 }],
    [{ d: 'M2 166 H198 V200 H2 Z', clip: TC_BG2 }],
    [{ d: ellipsePath(86, 187, 6.5, 8.5) }, { d: ellipsePath(100, 190, 6.5, 8.5) }, { d: ellipsePath(114, 187, 6.5, 8.5) }],
    [{ d: 'M72 184 Q74 198 100 199 Q126 198 128 184', w: 0.9 }],
    [{ d: 'M2 166 L24 124 L36 136 L56 100 L76 140 L90 128 L112 166Z', clip: TC_BG }, { d: 'M108 166 L124 100 L134 112 L150 56 L166 104 L178 82 L198 120 L198 166Z', clip: TC_BG }],
    [{ d: 'M22 166 Q24 146 22 124', clip: TC_BG }, ...PALM_L.leaves.map((d) => ({ d, clip: TC_BG })), { d: PALM_L.ribs, clip: TC_BG, w: 0.6 }],
    [{ d: 'M190 166 Q188 152 190 138', clip: TC_BG }, ...PALM_R.leaves.map((d) => ({ d, clip: TC_BG })), { d: PALM_R.ribs, clip: TC_BG, w: 0.6 }],
    [...FERNS2.slice(0, 2).flatMap((f) => [{ d: f.stem, w: 0.9 }, { d: f.leaves.join(' ') }])],
    [...FERNS2.slice(2).flatMap((f) => [{ d: f.stem, w: 0.9 }, { d: f.leaves.join(' ') }])],
    [{ d: ellipsePath(168, 22, 9, 9) }, { d: 'M168 8 V11 M168 33 V36 M154 22 H157 M179 22 H182 M158 12 L160 14 M178 12 L176 14 M158 32 L160 30 M178 32 L176 30', w: 0.9 }, cloud(100, 22, 1), { d: 'M44 18 Q50 12 58 16 Q62 12 66 14 Q62 18 58 20 Q50 22 44 18Z' }],
  ],
};

export const FANTASY: Lesson[] = [DRAGON, UNICORN, PHOENIX, MONARCH, TREX, TRICERATOPS];
// keep unused helpers referenced
void [star, crosshatch, fur, feathers, leaves, dots];
