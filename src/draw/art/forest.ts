// Detailed forest pictures (see owl.ts for how a picture is made).
import { ellipsePath, fur, hatch, leaves, scales, waves } from '../pattern';
import type { Lesson, Piece } from '../lessons';

const f = (n: number): string => String(Math.round(n * 10) / 10);
const dot = (x: number, y: number, r: number): Piece => ({ d: `M${f(x - r)} ${y} A${r} ${r} 0 1 0 ${f(x + r)} ${y} A${r} ${r} 0 1 0 ${f(x - r)} ${y}Z`, dot: true });
const E = (cx: number, cy: number, rx: number, ry: number): Piece => ({ d: ellipsePath(cx, cy, rx, ry) });
const P = (d: string, w?: number): Piece => (w ? { d, w } : { d });
/** A clockwise ellipse (for the holes of behind()). */
const cwE = (cx: number, cy: number, rx: number, ry: number): string => `M${f(cx - rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 1 ${f(cx + rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 1 ${f(cx - rx)} ${f(cy)}Z`;
/** A rock (clockwise). */
const rock = (x: number, y: number, w: number, h: number): string => `M${f(x - w)} ${f(y)} Q${f(x - w)} ${f(y - h)} ${f(x)} ${f(y - h)} Q${f(x + w)} ${f(y - h)} ${f(x + w)} ${f(y)}Z`;
/** Lines that lie behind shapes: the clip is the whole square with holes where the (clockwise) silhouettes are. */
const RECT = 'M0 0 V200 H200 V0Z';
const behind = (d: string, sils: string[], w?: number): Piece => ({ d, clip: `${RECT} ${sils.join(' ')}`, w });
/** A pine tree: tiers of branches and a trunk, one closed outline (clockwise). */
const pine = (x: number, base: number, h: number, w: number, n = 4): string => {
  const top = base - h;
  const yb = base - h * 0.1;
  const tw = Math.max(1.5, w * 0.12);
  const ys: number[] = [];
  const ws: number[] = [];
  for (let i = 0; i < n; i++) {
    ys.push(top + ((yb - top) * (i + 1)) / n);
    ws.push(w * (0.35 + (0.65 * (i + 1)) / n));
  }
  let d = `M${f(x)} ${f(top)}`;
  for (let i = 0; i < n; i++) {
    d += ` L${f(x + ws[i])} ${f(ys[i])}`;
    if (i < n - 1) d += ` L${f(x + ws[i] * 0.4)} ${f(ys[i])}`;
  }
  d += ` L${f(x + tw)} ${f(yb)} V${f(base)} H${f(x - tw)} V${f(yb)}`;
  for (let i = n - 1; i >= 0; i--) {
    d += ` L${f(x - ws[i])} ${f(ys[i])}`;
    if (i > 0) d += ` L${f(x - ws[i - 1] * 0.4)} ${f(ys[i - 1])}`;
  }
  return d + 'Z';
};
/** The curved lines that divide a pine into its tiers (they end on the outline of pine()). */
const pineTiers = (x: number, base: number, h: number, w: number, n = 4): string => {
  const top = base - h;
  const yb = base - h * 0.1;
  let d = '';
  for (let i = 0; i < n - 1; i++) {
    const y = top + ((yb - top) * (i + 1)) / n;
    const a = w * (0.35 + (0.65 * (i + 1)) / n) * 0.4;
    d += ` M${f(x - a)} ${f(y)} Q${f(x)} ${f(y + 4)} ${f(x + a)} ${f(y)}`;
  }
  return d.trim();
};
/** A maple leaf (closed outline) and its veins; (x, y) is the middle, s the half-height, rot in degrees. */
const maple = (x: number, y: number, s: number, rot = 0): Piece[] => {
  const a = (rot * Math.PI) / 180;
  const T = (px: number, py: number): string => `${f(x + s * (px * Math.cos(a) - py * Math.sin(a)))} ${f(y + s * (px * Math.sin(a) + py * Math.cos(a)))}`;
  const R: number[][] = [[0.2, -0.6], [0.55, -0.75], [0.45, -0.3], [0.95, -0.25], [0.6, 0.05], [0.8, 0.5], [0.3, 0.4]];
  let d = `M${T(0, -1)}`;
  for (const [px, py] of R) d += ` L${T(px, py)}`;
  d += ` L${T(0, 0.6)}`;
  for (let i = R.length - 1; i >= 0; i--) d += ` L${T(-R[i][0], R[i][1])}`;
  const v = `M${T(0, 0.95)} L${T(0, -0.85)} M${T(0, 0.3)} L${T(0.5, -0.6)} M${T(0, 0.3)} L${T(-0.5, -0.6)} M${T(0, 0.35)} L${T(0.8, -0.2)} M${T(0, 0.35)} L${T(-0.8, -0.2)}`;
  return [P(d + 'Z'), P(v, 0.55)];
};
/** A simple pointed leaf with a middle vein (birch, beech). */
const leaf = (x: number, y: number, l: number, w: number, rot = 0): Piece[] => {
  const a = (rot * Math.PI) / 180;
  const T = (px: number, py: number): string => `${f(x + px * Math.cos(a) - py * Math.sin(a))} ${f(y + px * Math.sin(a) + py * Math.cos(a))}`;
  return [P(`M${T(0, -l)} Q${T(w, -l * 0.2)} ${T(0, l * 0.8)} Q${T(-w, -l * 0.2)} ${T(0, -l)}Z`), P(`M${T(0, l * 1.15)} L${T(0, -l * 0.7)} M${T(0, l * 0.3)} L${T(w * 0.6, -l * 0.1)} M${T(0, l * 0.3)} L${T(-w * 0.6, -l * 0.1)}`, 0.55)];
};
type Pt = [number, number];
/** A smooth curve through points (Catmull-Rom), sampled. */
const spline = (pts: Pt[], n = 6): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)) as Pt);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
/** A branch (antler, twig, tail ...): a closed outline round a smooth curve, thick (half width a) to thin (b). Always clockwise. */
const tube = (pts: Pt[], a: number, b: number, round = false): string => {
  const c = spline(pts);
  const L: Pt[] = [];
  const R: Pt[] = [];
  c.forEach((p, i) => {
    const q = c[Math.min(c.length - 1, i + 1)];
    const o = c[Math.max(0, i - 1)];
    let tx = q[0] - o[0];
    let ty = q[1] - o[1];
    const m = Math.hypot(tx, ty) || 1;
    tx /= m;
    ty /= m;
    const hw = a + ((b - a) * i) / (c.length - 1);
    L.push([p[0] - ty * hw, p[1] + tx * hw]);
    R.push([p[0] + ty * hw, p[1] - tx * hw]);
  });
  const last = c[c.length - 1];
  const prev = c[c.length - 2];
  const tl = Math.hypot(last[0] - prev[0], last[1] - prev[1]) || 1;
  const tip: Pt = [last[0] + ((last[0] - prev[0]) / tl) * b * 1.2, last[1] + ((last[1] - prev[1]) / tl) * b * 1.2];
  const cap: Pt[] = [];
  if (round) {
    const tx = (last[0] - prev[0]) / tl;
    const ty = (last[1] - prev[1]) / tl;
    for (let k = 1; k < 6; k++) {
      const th = (k * Math.PI) / 6;
      cap.push([last[0] + b * (-ty * Math.cos(th) + tx * Math.sin(th)), last[1] + b * (tx * Math.cos(th) + ty * Math.sin(th))]);
    }
  }
  let poly: Pt[] = [...L, ...(round ? cap : [tip]), ...R.reverse()];
  let area = 0;
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length];
    area += p[0] * q[1] - q[0] * p[1];
  });
  if (area < 0) poly = poly.reverse();
  return 'M' + poly.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L') + 'Z';
};
/** A fern frond: one closed outline with teeth, and its middle rib. (x, y) is the foot. */
const frond = (x: number, y: number, len: number, deg: number, w: number, n = 7): Piece[] => {
  const a = (deg * Math.PI) / 180;
  const dx = Math.sin(a);
  const dy = -Math.cos(a);
  const at = (t: number, off: number): string => `${f(x + dx * len * t - dy * off)} ${f(y + dy * len * t + dx * off)}`;
  let d = `M${at(0, 0)}`;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    d += ` L${at(t + 0.5 / n, w * (1 - t) * 0.45)} L${at(t + 0.85 / n, w * (1 - t))} L${at(t + 1 / n, w * (1 - t) * 0.3)}`;
  }
  d += ` L${at(1, 0)}`;
  for (let i = n - 1; i >= 0; i--) {
    const t = i / n;
    d += ` L${at(t + 1 / n, -w * (1 - t) * 0.3)} L${at(t + 0.85 / n, -w * (1 - t))} L${at(t + 0.5 / n, -w * (1 - t) * 0.45)}`;
  }
  return [P(d + 'Z'), P(`M${at(0, 0)} L${at(0.95, 0)}`, 0.55)];
};
/** A little flower: five round petals round a centre. */
const flower = (x: number, y: number, k = 1): Piece => {
  let d = ellipsePath(x, y, 2.2 * k, 2.2 * k);
  for (let i = 0; i < 5; i++) {
    const a = (-90 + 72 * i) * (Math.PI / 180);
    d += ' ' + ellipsePath(x + Math.cos(a) * 4.8 * k, y + Math.sin(a) * 4.8 * k, 2.6 * k, 2.6 * k);
  }
  return P(d, 0.8);
};
/** A four-pointed twinkling star. */
const star = (x: number, y: number, r: number): Piece => P(`M${f(x)} ${f(y - r)} Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)} Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)} Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, 0.9);

// ---------------------------------------------------------------- 1. wolf
const WOLF = 'M135 17 Q143 17 143 24 Q143 30 139 34 L138 43 Q132 52 123 57 L118 61 L126 65 L115 69 L120 76 Q114 78 121 84 L127 88 L121 92 L129 100 L122 103 L128 112 L121 114 L124 124 Q123 132 119 140 L119 168 Q125 181 113 181 L60 181 L36 182 Q14 184 6 168 Q2 154 8 140 Q18 150 20 162 Q26 170 38 166 Q36 150 42 132 Q54 108 76 96 Q90 88 90 72 Q92 66 90 58 L87 44 L84 22 L102 33 Q108 29 118 26 Z';
const W_PINE_L = pine(14, 140, 84, 22);
const W_PINE_R = pine(184, 168, 92, 22);
const W_PINE_S = pine(146, 152, 62, 13, 3);
const W_SIL = [WOLF, W_PINE_L, W_PINE_R, W_PINE_S];
const wb = (d: string, w?: number): Piece => behind(d, W_SIL, w);
const MOON = ellipsePath(168, 42, 25, 25);
const RIDGE = 'M0 112 L18 98 L26 102 L44 78 L60 100 L70 94 L96 116 L112 100 L134 82 L150 98 L164 90 L184 108 L200 96';

const wolf: Lesson = {
  id: 'forest-wolf', af: 'Wolf wat tjank', en: 'Wolf howling at the moon', level: 4, size: 200,
  steps: [
    [P(WOLF)],
    [P('M52 117 Q96 106 99 150 Q101 170 94 181'), P('M70 181 Q70 172 82 171 Q94 172 94 181')],
    [P('M104 136 V172 Q104 178 104 181'), P('M109 181 Q109 176 111 173 M114 181 Q114 176 116 173')],
    [P('M89 32 L96 39 L90 47 Z', 0.8), P('M92 60 Q104 66 114 62 M96 70 Q106 72 112 70', 0.7)],
    [P('M101 47 Q107 41 114 44 Q108 50 101 47Z'), E(107.6, 45.8, 3, 3), dot(108.3, 46.8, 1.9)],
    [{ d: 'M139 34 Q127 42 114 55 Q128 52 137 42 Z', dot: true, w: 0.6 }, dot(139, 24, 2.6), P('M122 33 Q125 35 127 33 M118 38 Q121 40 123 38', 0.6)],
    [P('M108 72 L114 82 L110 90 L116 98 L112 108 L115 120', 0.8), P('M100 82 Q104 102 102 128', 0.7)],
    [fur(WOLF, { x: 30, y: 98, w: 100, h: 84 }, 7, 18, 0.55)],
    [P('M8 140 Q14 150 14 164 M20 162 Q22 152 16 146', 0.7), fur('M8 140 Q18 150 20 162 Q26 170 38 166 L40 182 Q14 184 6 168 Q2 154 8 140Z', { x: 0, y: 138, w: 42, h: 48 }, 6, -35, 0.55)],
    [P(MOON), E(168, 42, 29, 29), E(160, 33, 6, 5), E(176, 48, 7, 6), E(163, 52, 3, 2.6), P('M172 30 Q177 32 178 37', 0.7)],
    [star(20, 18, 4.5), star(52, 30, 3.5), star(68, 12, 4), star(104, 12, 3.2), dot(8, 40, 1.1), dot(40, 46, 1.1), dot(70, 40, 1.1), dot(150, 70, 1.1), dot(196, 20, 1.1), dot(124, 8, 1.1)],
    [P('M28 60 Q30 52 38 54 Q42 46 52 50 Q60 48 62 56 Q66 58 64 62 L28 62 Z', 0.9)],
    [wb(RIDGE), wb('M35 90 L40 87 L44 93 L49 87 L53 90 M122 92 L127 89 L132 95 L138 89 L144 92', 0.9)],
    [P(W_PINE_R), P(W_PINE_L), P(W_PINE_S), P(pineTiers(184, 168, 92, 22)), P(pineTiers(14, 140, 84, 22)), P(pineTiers(146, 152, 62, 13, 3))],
    [{ ...hatch(W_PINE_R, { x: 150, y: 70, w: 52, h: 100 }, 65, 4.2, 0.45) }, hatch(W_PINE_L, { x: -10, y: 50, w: 50, h: 95 }, 65, 4.2, 0.45), hatch(W_PINE_S, { x: 130, y: 88, w: 32, h: 66 }, 65, 4.2, 0.45)],
    [wb('M0 138 Q30 126 62 136 Q100 148 140 140 Q172 132 200 142'), wb('M0 166 Q40 156 90 164 Q140 172 200 158')],
    [wb('M0 192 Q50 186 100 190 Q150 195 200 188'), wb('M24 176 Q34 172 44 175 M120 176 Q134 172 146 176 M150 150 Q160 146 170 150', 0.7)],
    [P('M128 188 Q130 178 142 177 Q154 177 156 188Z'), P('M164 190 Q166 183 174 182 Q182 183 184 190Z'), P('M134 182 L140 180 L146 183 M169 186 L174 185', 0.7)],
    [wb('M20 190 Q18 182 14 178 M20 190 Q21 181 22 175 M20 190 Q24 183 28 180', 0.8), wb('M60 190 Q58 184 55 181 M60 190 Q62 184 64 181', 0.8), wb('M196 190 Q192 183 190 178 M196 190 Q197 183 199 178', 0.8)],
  ],
};

// ---------------------------------------------------------------- 2. fox
const FOX = 'M40 73 Q41 69 46 68 Q56 62 62 54 L62 46 L66 18 L80 42 Q84 42 86 44 L96 20 L100 48 Q104 56 100 66 Q112 80 120 100 Q132 116 138 138 Q150 112 176 124 Q198 140 184 168 Q174 184 148 182 L62 182 Q46 182 43 166 Q58 158 72 160 L72 130 Q66 112 70 96 Q74 88 80 84 L82 80 Q64 82 46 77 Z';
const FOX_TREE_L = 'M-4 -4 H54 Q58 10 52 22 Q58 36 46 46 Q44 58 34 58 L34 134 Q36 142 42 142 H12 Q18 142 20 134 L20 58 Q4 60 2 48 Q-6 36 -4 22 Z';
const FOX_CAN_L = 'M-4 -4 H54 Q58 10 52 22 Q58 36 46 46 Q44 58 34 58 L20 58 Q4 60 2 48 Q-6 36 -4 22 Z';
const FOX_TREE_R = 'M148 -4 H204 V30 Q204 50 192 60 Q190 70 182 70 L182 138 Q184 144 190 144 H160 Q166 144 168 138 L168 70 Q152 70 152 56 Q144 44 150 30 Q144 14 148 -4 Z';
const FOX_CAN_R = 'M148 -4 H204 V30 Q204 50 192 60 Q190 70 182 70 L168 70 Q152 70 152 56 Q144 44 150 30 Q144 14 148 -4 Z';
const FOX_SIL = [FOX, FOX_TREE_L, FOX_TREE_R];
const fb = (d: string, w?: number): Piece => behind(d, FOX_SIL, w);
let hedge = 'M0 124';
for (let x = 0; x < 200; x += 20) hedge += ` Q${x + 10} 108 ${x + 20} 124`;

const fox: Lesson = {
  id: 'forest-fox', af: 'Jakkals in die herfs', en: 'Fox in autumn', level: 4, size: 200,
  steps: [
    [P(FOX)],
    [P('M66 28 L75 41 L65 46 Z', 0.8), P('M96 30 L98 45 L90 44 Z', 0.8), P('M86 44 L84 52 L88 58', 0.7)],
    [P('M62 56 Q68 52 76 56 Q70 62 62 56Z'), E(68.6, 56.6, 3, 3), dot(68, 57.4, 1.8)],
    [dot(41.5, 71.5, 2.4), P('M46 77 Q58 76 66 70 M52 72 Q58 74 62 72', 0.8), P('M47 72 L35 67 M47 74 L34 74 M47 76 L36 81', 0.5)],
    [P('M78 70 L84 76 L80 80 L88 85 L84 90 L92 94 L87 99', 0.8), P('M80 84 Q88 104 86 124 Q84 142 76 160')],
    [P('M118 100 Q96 124 100 140 Q101 146 104.5 149.5'), P('M72 160 Q104 150 138 138'), P('M57.7 160.5 Q61 172 56 182'), P('M92 132 L90 154', 0.7)],
    [fur('M100 68 Q112 80 118 100 Q130 114 134 136 L106 152 L90 150 L90 112 L88 90Z', { x: 84, y: 64, w: 60, h: 90 }, 6.5, 20, 0.55)],
    [fur('M43 166 Q58 158 72 160 Q104 150 138 138 Q150 112 176 124 Q198 140 184 168 Q174 184 148 182 L62 182 Q46 182 43 166Z', { x: 44, y: 120, w: 150, h: 66 }, 7, -25, 0.55)],
    [fb('M0 132 Q40 126 80 132 Q130 138 200 128'), fb(hedge)],
    [behind(FOX_TREE_L, [FOX]), behind(FOX_TREE_R, [FOX]), P('M24 70 L26 100 M30 78 Q28 90 30 104 M24 112 L25 130', 0.6), P('M172 80 L174 110 M178 90 Q176 104 178 120 M172 122 L173 138', 0.6)],
    [leaves(FOX_CAN_L, { x: -6, y: -4, w: 62, h: 66 }, 10, 0.55), leaves(FOX_CAN_R, { x: 146, y: -4, w: 60, h: 78 }, 10, 0.55)],
    [...maple(134, 54, 6, 20), ...maple(190, 118, 6, -30)],
    [...maple(120, 30, 6, 15), ...leaf(150, 92, 6, 3, 30), ...leaf(46, 100, 6, 3, -40), ...maple(188, 96, 6, 60)],
    [...maple(14, 160, 7, 10), ...leaf(30, 175, 6, 3, 70), ...maple(14, 190, 6, -30), ...leaf(56, 192, 6, 3, 100), ...maple(80, 194, 6, 40)],
    [...maple(112, 192, 6, -20), ...leaf(136, 194, 5, 2.6, 60), ...maple(162, 194, 6, 20), ...leaf(188, 190, 6, 3, -50)],
    [P('M38 148 Q38 137 49 137 Q60 137 60 148 Z'), P('M45 148 L44 160 H54 L53 148'), P('M28 158 Q28 150 36 150 Q44 150 44 158 Z'), P('M33 158 L32 166 H40 L39 158'), dot(44, 142, 1.5), dot(53, 144, 1.3)],
    [P('M108 14 Q112 8 120 10 Q126 4 134 10 Q142 10 142 16 Z', 0.9)],
  ],
};

// ---------------------------------------------------------------- 3. stag
const STAG = 'M34 73 Q33 69 38 68 Q50 62 58 54 L62 50 L66 50 L88 46 L74 58 Q82 60 88 68 Q94 78 98 86 Q124 82 152 88 Q162 90 165 100 Q168 114 162 126 Q158 138 160 150 L157 160 L157.5 176 L159 178 H149 L150.5 176 L151.5 160 Q150 150 147 142 L143 138 L140.5 158 L140.5 176 L142 178 H132 L133.5 176 L134.5 158 Q134 146 128 134 Q112 136 103 132 L103.5 160 L104 176 L105 178 H96 L97 176 L97.5 160 L95 140 L93 138 L90.5 150 L90 176 L91 178 H82 L83 176 L83.5 158 Q80 146 78 132 Q74 118 76 106 L72 100 L78 94 L70 88 L74 82 L66 78 Q60 80 50 80 Q40 80 36 78 Q33 76 34 73 Z';
// near antler: beam and tines
const A1: Pt[] = [[65, 50], [60, 40], [62, 29], [70, 20], [82, 15], [94, 17]];
const A1T: Pt[][] = [[[61, 44], [55, 43], [48, 40], [44, 33]], [[61, 35], [54, 33], [47, 28], [44, 20]], [[68, 22], [65, 14], [64, 8]], [[84, 15], [85, 9], [88, 5]]];
const A2: Pt[] = [[69, 50], [76, 40], [84, 30], [96, 25], [108, 26], [118, 31]];
const A2T: Pt[][] = [[[76, 40], [73, 32], [73, 24]], [[84, 31], [82, 23], [84, 16]], [[98, 25], [100, 17], [104, 12]], [[110, 26], [113, 20], [118, 18]]];
const A1B = tube(A1, 2.6, 1.2);
const A1TS = A1T.map((t) => tube(t, 2, 0.8));
const A2B = tube(A2, 2.4, 1.1);
const A2TS = A2T.map((t) => tube(t, 1.9, 0.8));
const BIRCH1 = 'M5 -2 H21 L20 134 Q20 138 16 138 H10 Q6 138 6 134Z';
const BIRCH2 = 'M27 -2 H35 L34 130 H28Z';
const OAK = 'M150 -2 H204 V30 Q200 44 188 46 Q186 52 186 60 L188 126 Q190 140 198 144 H160 Q168 140 170 126 L172 60 Q172 50 168 46 Q154 46 150 32 Q144 14 150 -2 Z';
const OAKC = 'M150 -2 H204 V30 Q200 44 188 46 L168 46 Q154 46 150 32 Q144 14 150 -2 Z';
const STAG_TREES = [BIRCH1, BIRCH2, OAK];
const sb = (d: string, w?: number): Piece => behind(d, [STAG, ...STAG_TREES], w);
const stagPines: string[] = [];
for (const x of [102, 118, 134, 150, 164]) stagPines.push(pine(x, 100, 34, 7.5, 3));
const drop = (x: number, y: number, k = 1): string => `M${f(x)} ${f(y)} Q${f(x - 3 * k)} ${f(y + 4 * k)} ${f(x)} ${f(y + 6 * k)} Q${f(x + 3 * k)} ${f(y + 4 * k)} ${f(x)} ${f(y)}Z`;
const tuft = (x: number, y: number): string => `M${x} ${y} Q${x - 2} ${y - 6} ${x - 4} ${y - 10} M${x} ${y} Q${x} ${y - 7} ${x + 1} ${y - 12} M${x} ${y} Q${x + 3} ${y - 6} ${x + 6} ${y - 9}`;

const stag: Lesson = {
  id: 'forest-stag', af: 'Takbok in die oopte', en: 'Stag in a forest clearing', level: 4, size: 200,
  steps: [
    [P(STAG)],
    [P(A1B), ...A1TS.map((t) => behind(t, [A1B, STAG]))],
    [behind(A2B, [STAG, A1B, ...A1TS]), ...A2TS.map((t) => behind(t, [A2B, STAG, A1B, ...A1TS]))],
    [P('M71 52.5 L82 49 L75.5 56 Z', 0.8), P('M53 63 Q58 59 63 62 Q58 67 53 63Z'), E(58.2, 63, 2.8, 2.8), dot(58.4, 63.3, 1.7), dot(37, 72, 2), P('M37 77 Q48 76 58 73 M62 56 Q70 64 68 72', 0.8)],
    [P('M98 87 Q86 104 92 122 Q96 130 103 133'), P('M146 88 Q130 108 136 128 Q138 134 143 138'), P('M157.4 90 Q147 108 162 126')],
    [P('M97.2 168 H104.3 M83.5 168 H90.2 M151 168 H157.5 M133.5 168 H140.5', 0.9), P('M100 150 Q101 158 100 164 M154 150 Q155 156 154 162', 0.6)],
    [fur('M74 60 L90 66 L97 85 L92 100 L80 104 L76 98 L72 88 L68 78Z', { x: 64, y: 56, w: 40, h: 54 }, 6, -20, 0.55)],
    [fur('M98 88 Q124 84 152 90 Q162 92 164 102 Q166 114 160 126 L146 130 L128 130 L104 130 L96 112Z', { x: 94, y: 84, w: 74, h: 50 }, 7, 15, 0.55)],
    [E(140, 46, 9, 9), P('M140 31 V35 M140 57 V61 M125 46 H129 M151 46 H155 M129.4 35.4 L132.2 38.2 M150.6 35.4 L147.8 38.2 M129.4 56.6 L132.2 53.8 M150.6 56.6 L147.8 53.8', 0.8)],
    [...stagPines.map((d) => sb(d))],
    [P(BIRCH1), P(BIRCH2), P('M6 22 H13 M14 42 H20 M7 66 H12 M13 88 H20 M7 110 H12 M28 30 H34 M29 70 H33 M28 104 H34', 1.3)],
    [P(OAK), P('M176 58 Q174 92 178 128 M183 62 Q185 96 183 130', 0.6), E(179.5, 90, 3, 4.6)],
    [leaves(OAKC, { x: 146, y: -4, w: 60, h: 52 }, 10, 0.55)],
    [sb('M0 108 Q50 102 100 108 Q150 112 200 104'), sb('M0 172 Q50 168 100 172 Q150 176 200 170'), sb('M0 142 Q60 136 110 142 Q160 148 200 140', 0.8)],
    [...frond(16, 198, 44, -10, 14, 8), ...frond(48, 198, 38, 14, 13, 8)],
    [flower(118, 162, 1.2), flower(114, 178, 1), flower(172, 158, 1.2), flower(186, 170, 1), flower(50, 140, 1.1), flower(40, 160, 1), flower(66, 168, 0.9)],
    [P('M126 190 Q124 186 130 185 L184 185 Q196 185 196 192 Q196 199 184 199 L130 199 Q124 199 126 190Z'), E(187, 192, 4.5, 6), P('M134 190 H156 M142 195 H172', 0.6)],
    [sb(tuft(30, 172), 0.8), sb(tuft(62, 150), 0.8), sb(tuft(168, 172), 0.8), sb(tuft(190, 170), 0.8)],
  ],
};

// ---------------------------------------------------------------- 4. bear
const mx = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [200 - x, y] as Pt);
const BEAR = 'M118 64 Q134 66 140 82 Q148 100 148 124 Q150 140 144 152 L145 166 Q145 171 136 171 L112 171 Q105 171 105 164 L104 156 Q101 148 100 148 Q99 148 96 156 L95 164 Q95 171 88 171 L64 171 Q55 171 55 166 L56 152 Q50 140 52 124 Q52 100 60 82 Q66 66 82 64Z';
const BHEAD = cwE(100, 48, 25, 22);
const PAWL = tube([[62, 96], [72, 108], [84, 116], [91, 119]], 7.5, 7, true);
const PAWR = tube(mx([[62, 96], [72, 108], [84, 116], [91, 119]]), 7.5, 7, true);
const BFISH = 'M54 128 Q66 114 90 112 Q112 110 130 114 L148 104 L142 116 L150 130 L130 122 Q110 134 88 134 Q66 138 54 128Z';
const BR = [rock(22, 182, 18, 18), rock(176, 186, 20, 16), rock(100, 198, 26, 12)];
const BPINE_L = pine(20, 148, 84, 22);
const BPINE_R = pine(182, 148, 76, 21);
const WATER = 'M0 152 V200 H200 V152Z';
/** behind the bear (and the fish, the head, the paws) */
const bb = (d: string, w?: number): Piece => behind(d, [BEAR, BHEAD, BFISH, PAWL, PAWR], w);
const bg = (d: string, w?: number): Piece => behind(d, [BEAR, BHEAD, BPINE_L, BPINE_R], w);

const bear: Lesson = {
  id: 'forest-bear', af: 'Bruin beer vang vis', en: 'Brown bear catching a fish', level: 4, size: 200,
  steps: [
    [behind(BEAR, [BHEAD])],
    [P(BHEAD), behind(cwE(78, 30, 8.5, 8.5), [BHEAD]), behind(cwE(122, 30, 8.5, 8.5), [BHEAD]), behind(cwE(78, 30, 4.2, 4.2), [BHEAD], 0.8), behind(cwE(122, 30, 4.2, 4.2), [BHEAD], 0.8)],
    [P(ellipsePath(100, 60, 12, 9.5)), { d: 'M94 54 Q100 51 106 54 Q106 59 100 61 Q94 59 94 54Z', dot: true }, P('M100 61 V64 M92 67 Q96 69 100 64 Q104 69 108 67', 0.9)],
    [P('M84 45 Q89 41 94 45 Q89 49 84 45Z', 0.8), P('M106 45 Q111 41 116 45 Q111 49 106 45Z', 0.8), E(89, 45.5, 2.6, 2.6), E(111, 45.5, 2.6, 2.6), dot(89, 46.8, 1.6), dot(111, 46.8, 1.6), P('M82 39 Q88 36 94 39 M106 39 Q112 36 118 39', 0.8)],
    [P('M77 52 L82 55 L78 58 L83 61 L80 64 M123 52 L118 55 L122 58 L117 61 L120 64', 0.8), P('M92 30 L96 36 M100 28 V35 M108 30 L104 36', 0.7)],
    [behind(PAWL, [PAWR]), behind(PAWR, [PAWL])],
    [P('M66 80 Q56 94 62 100 M134 80 Q144 94 138 100', 0.8), P('M92 114 L96 117 M91 119 L96 121 M92 124 L96 125 M108 114 L104 117 M109 119 L104 121 M108 124 L104 125', 0.7)],
    [behind(BFISH, [PAWL, PAWR])],
    [P('M64 126 Q62 122 66 120 Q69 124 66 128Z', 0.8), dot(64, 124, 1.5), P('M72 116 Q78 126 72 134 M80 114 Q85 124 80 134', 0.7), P('M88 112 L94 104 L106 112', 0.8), P('M96 134 L102 142 L110 130', 0.8)],
    [{ ...scales(BFISH, { x: 54, y: 108, w: 26, h: 32 }, 4, 0.5), clip: `${RECT} ${PAWL} ${PAWR}` }, scales(BFISH, { x: 120, y: 104, w: 34, h: 36 }, 4, 0.5), P('M142 108 L134 118 M144 116 L136 120 M144 124 L136 122', 0.6)],
    [fur(BEAR, { x: 50, y: 78, w: 100, h: 20 }, 7, 15, 0.55), fur(BEAR, { x: 50, y: 134, w: 100, h: 36 }, 7, 10, 0.55)],
    [P('M66 171 V163 M76 171 V163 M86 171 V163 M114 171 V163 M124 171 V163 M134 171 V163', 0.9), P('M58 150 Q55 160 58 168 M142 150 Q145 160 142 168', 0.6)],
    [bg('M0 150 Q50 146 100 151 Q150 156 200 148'), bg('M0 118 Q50 110 100 118 Q150 124 200 112', 0.9)],
    [bg('M0 94 L16 80 L28 88 L46 62 L62 86 L72 80 L96 100 L114 90 L150 96 L168 70 L186 92 L200 84'), bg('M43 68 L47 66 L50 71 L54 66 L58 73 M161 80 L165 77 L168 83 L172 77 L176 80', 0.9)],
    [P(BPINE_L), P(BPINE_R), P(pineTiers(20, 148, 84, 22)), P(pineTiers(182, 148, 76, 21)), hatch(BPINE_L, { x: -4, y: 60, w: 52, h: 92 }, 65, 4.2, 0.45), hatch(BPINE_R, { x: 158, y: 70, w: 48, h: 82 }, 65, 4.2, 0.45)],
    [E(160, 30, 11, 11), P('M160 12 V16 M160 44 V48 M142 30 H146 M174 30 H178 M147 17 L150 20 M173 17 L170 20 M147 43 L150 40 M173 43 L170 40', 0.8), P('M16 34 Q20 26 30 28 Q36 20 46 28 Q56 28 56 34 L16 34Z', 0.9)],
    [P('M78 12 Q82 8 86 12 M86 12 Q90 8 94 12', 0.9), P('M110 6 Q114 2 118 6 M118 6 Q122 2 126 6', 0.9)],
    [bb(ellipsePath(75, 174, 25, 5), 0.8), bb(ellipsePath(125, 174, 25, 5), 0.8), bb(ellipsePath(75, 174, 15, 3), 0.7), bb(ellipsePath(125, 174, 15, 3), 0.7)],
    [{ ...waves(WATER, { x: 0, y: 154, w: 200, h: 46 }, 11, 7, 0.55), clip: `M0 152 V200 H200 V152Z ${BEAR} ${BR.join(' ')} ${cwE(75, 174, 25, 5)} ${cwE(125, 174, 25, 5)}` }],
    [P(BR[0]), P(BR[1]), P(BR[2]), P('M10 176 Q14 170 22 170 M164 180 Q170 174 178 174 M86 194 Q94 190 104 190', 0.7)],
    [P(drop(40, 142), 0.8), P(drop(30, 152, 0.8), 0.8), P(drop(160, 140), 0.8), P(drop(168, 150, 0.8), 0.8)],
    [bg('M30 160 Q28 154 24 150 M30 160 Q31 153 33 148', 0.8), bg('M170 160 Q168 154 164 150 M170 160 Q171 153 173 148', 0.8)],
  ],
};

// ---------------------------------------------------------------- 5. hedgehog
/** The points of a row of spikes round the top of an ellipse (from angle a0 to a1, clockwise). */
const spikeArc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, len: number): string => {
  let d = '';
  const rd = Math.PI / 180;
  for (let i = 0; i < n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const m = a0 + ((a1 - a0) * (i + 0.5)) / n;
    d += ` L${f(cx + rx * Math.cos(a * rd))} ${f(cy + ry * Math.sin(a * rd))} L${f((cx + (rx + len) * Math.cos(m * rd)))} ${f(cy + (ry + len) * Math.sin(m * rd))}`;
  }
  return d + ` L${f(cx + rx * Math.cos(a1 * rd))} ${f(cy + ry * Math.sin(a1 * rd))}`;
};
/** Short strokes that point out and back from the middle of a dome: spines. */
const spineStrokes = (cx: number, cy: number, rx: number, ry: number, rings: number[], gap: number, len: number, span = 180): string => {
  const rd = Math.PI / 180;
  let d = '';
  for (const r of rings) {
    const n = Math.max(6, Math.round(((Math.PI * r * (rx + ry) * span) / 180 / 2) / gap));
    for (let i = 0; i <= n; i++) {
      const a = (180 + (span * i) / n + ((r * 40) % 7)) * rd;
      const px = cx + r * rx * Math.cos(a);
      const py = cy + r * ry * Math.sin(a);
      const b = a + 28 * rd;
      d += `M${f(px)} ${f(py)} L${f(px + len * Math.cos(b))} ${f(py + len * Math.sin(b))} `;
    }
  }
  return d.trim();
};
const mushroom = (x: number, y: number, r: number): Piece[] => [
  P(`M${f(x - r)} ${f(y)} Q${f(x - r)} ${f(y - r * 1.05)} ${f(x)} ${f(y - r * 1.05)} Q${f(x + r)} ${f(y - r * 1.05)} ${f(x + r)} ${f(y)} Q${f(x)} ${f(y + r * 0.5)} ${f(x - r)} ${f(y)}Z`),
  P(`M${f(x - r * 0.28)} ${f(y + r * 0.23)} L${f(x - r * 0.36)} ${f(y + r * 1.2)} Q${f(x)} ${f(y + r * 1.45)} ${f(x + r * 0.36)} ${f(y + r * 1.2)} L${f(x + r * 0.28)} ${f(y + r * 0.23)}`),
  P(`M${f(x - r * 0.31)} ${f(y + r * 0.6)} Q${f(x)} ${f(y + r * 0.8)} ${f(x + r * 0.31)} ${f(y + r * 0.6)}`, 0.7),
];
const spots = (x: number, y: number, r: number, list: number[][]): Piece => P(list.map(([dx, dy, k]) => ellipsePath(x + dx * r, y + dy * r, k * r * 0.2, k * r * 0.2)).join(' '), 0.8);
const acorn = (x: number, y: number, s: number): Piece[] => [
  P(`M${f(x - 4 * s)} ${f(y)} Q${f(x - 4 * s)} ${f(y + 9 * s)} ${f(x)} ${f(y + 11 * s)} Q${f(x + 4 * s)} ${f(y + 9 * s)} ${f(x + 4 * s)} ${f(y)}Z`),
  P(`M${f(x - 5 * s)} ${f(y)} Q${f(x - 5 * s)} ${f(y - 6 * s)} ${f(x)} ${f(y - 6 * s)} Q${f(x + 5 * s)} ${f(y - 6 * s)} ${f(x + 5 * s)} ${f(y)} Q${f(x)} ${f(y + 1.5 * s)} ${f(x - 5 * s)} ${f(y)}Z`),
  P(`M${f(x)} ${f(y - 6 * s)} L${f(x + 1 * s)} ${f(y - 9 * s)}`, 1.2),
];

/** A tree trunk (clockwise), a little wider at the foot. */
const trunk = (x: number, top: number, bot: number, w: number, flare: number): string => `M${f(x - w / 2)} ${f(top)} H${f(x + w / 2)} Q${f(x + w / 2 - 1)} ${f((top + bot) / 2)} ${f(x + w / 2 + 1)} ${f(bot - 10)} Q${f(x + w / 2 + 1)} ${f(bot - 3)} ${f(x + w / 2 + flare)} ${f(bot)} H${f(x - w / 2 - flare)} Q${f(x - w / 2 - 1)} ${f(bot - 3)} ${f(x - w / 2 - 1)} ${f(bot - 10)} Q${f(x - w / 2 + 1)} ${f((top + bot) / 2)} ${f(x - w / 2)} ${f(top)}Z`;
const HEDGE = `M30 146 Q30 140 36 139 Q42 133 46 120${spikeArc(108, 120, 62, 46, 180, 400, 36, 7)} L158 152 Q164 156 166 164 H146 L146 158 Q136 158 124 160 Q112 162 100 160 L100 164 H72 L72 156 Q60 156 50 152 Q40 152 34 150 Q30 150 30 146Z`;
const HEDGE_BACK = 'M46 120 Q60 106 78 114 Q84 132 80 152 L155.5 149.6 A62 46 0 1 0 46 120Z';
const HEDGE_FACE = 'M30 146 Q30 140 36 139 Q42 133 46 120 Q60 106 78 114 Q84 132 80 152 Q60 156 50 152 Q40 152 34 150Z';
const H_TREE_L = trunk(8, 30, 140, 22, 5);
const H_TREE_R = trunk(194, 30, 140, 22, 5);
const hb = (d: string, w?: number): Piece => behind(d, [HEDGE, H_TREE_L, H_TREE_R], w);
let bushes = 'M0 114';
for (let x = 0; x < 200; x += 25) bushes += ` Q${x + 12.5} 94 ${x + 25} 114`;
const CANOPY = 'M0 0 H200 V26 Q192 36 184 28 Q176 40 166 28 Q156 38 146 28 Q136 38 126 28 Q116 38 106 28 Q96 38 86 28 Q76 38 66 28 Q56 38 46 28 Q36 38 26 28 Q16 38 8 28 Q4 30 0 26Z';

const hedgehog: Lesson = {
  id: 'forest-hedgehog', af: 'Krimpvarkie tussen die blare', en: 'Hedgehog among leaves and mushrooms', level: 4, size: 200,
  steps: [
    [P(HEDGE)],
    [P('M46 120 Q60 106 78 114 Q84 132 80 152'), P('M56 121 Q58 113 66 114 Q70 120 66 126 Q60 128 56 121Z', 0.8)],
    [P('M46 130 Q52 125 58 129 Q52 134 46 130Z', 0.9), E(52, 129.6, 3, 3), dot(52.4, 130.2, 1.9), dot(31.5, 144.5, 3.2), P('M36 151 Q44 151 49 146', 0.9), P('M36 147 L24 145 M36 149 L25 152', 0.5)],
    [P('M80 164 V158 M88 164 V158 M96 164 V158 M150 164 V158 M157 164 V158 M164 164 V158', 0.9)],
    [{ d: spineStrokes(108, 120, 62, 46, [0.94, 0.85, 0.76, 0.67, 0.58, 0.49, 0.4, 0.31, 0.22], 5.5, 6, 220), clip: HEDGE_BACK, w: 0.6 }],
    [fur(HEDGE_FACE, { x: 28, y: 104, w: 56, h: 52 }, 6, -35, 0.45)],
    [...mushroom(30, 178, 13), spots(30, 178, 13, [[-0.4, -0.55, 1.3], [0.35, -0.5, 1], [0.05, -0.2, 0.8]]), ...mushroom(52, 188, 8), spots(52, 188, 8, [[-0.2, -0.5, 1.2], [0.4, -0.3, 0.9]])],
    [...mushroom(162, 182, 15), spots(162, 182, 15, [[-0.45, -0.55, 1.3], [0.4, -0.55, 1.1], [0, -0.2, 0.9]]), ...mushroom(188, 190, 8), spots(188, 190, 8, [[-0.3, -0.5, 1.2], [0.35, -0.3, 0.9]])],
    [...acorn(110, 178, 1.2), ...acorn(128, 186, 1)],
    [...maple(80, 184, 7, 20), ...maple(100, 194, 6, -40), ...leaf(142, 196, 6, 3, 70), ...maple(188, 150, 6, 30), ...leaf(192, 170, 6, 3, -30)],
    [...frond(6, 200, 26, 12, 9, 7)],
    [P(CANOPY), leaves(CANOPY, { x: -4, y: -4, w: 208, h: 40 }, 9, 0.5)],
    [P(H_TREE_L), P(H_TREE_R), P('M2 40 Q1 80 4 120 M9 44 Q11 80 8 124 M15 60 Q16 90 14 110', 0.6), P('M187 40 Q186 80 189 122 M194 44 Q196 80 193 124 M199 60 Q200 90 198 110', 0.6)],
    [hb('M92 28 L78 112 M102 28 L90 112 M112 28 L104 112 M120 28 L114 112', 0.7), hb(bushes, 0.9)],
    [hb('M0 114 Q50 110 100 115 Q150 119 200 112'), hb('M0 126 Q50 120 100 126 Q150 132 200 124', 0.7), hb('M0 168 Q40 166 80 168 Q130 170 200 166')],
    [hb('M12 150 Q10 144 8 140 M12 150 Q13 143 15 139 M12 150 Q16 144 20 142', 0.8), hb('M184 130 Q182 124 180 120 M184 130 Q185 123 187 119', 0.8)],
  ],
};

// ---------------------------------------------------------------- 6. squirrel
/** An oak leaf with round lobes and its veins; (x, y) is the foot of the stalk, l the length, rot in degrees (0 = up). */
const oakLeaf = (x: number, y: number, l: number, rot = 0): Piece[] => {
  const a = (rot * Math.PI) / 180;
  const T = (px: number, py: number): string => `${f(x + l * (px * Math.cos(a) - py * Math.sin(a)))} ${f(y + l * (px * Math.sin(a) + py * Math.cos(a)))}`;
  const w = [0.5, 0.58, 0.46, 0.28];
  let d = `M${T(0, 0)}`;
  for (let i = 0; i < 4; i++) d += ` Q${T(w[i], -0.2 * i - 0.12)} ${T(0.12, -0.2 * (i + 1))}`;
  d += ` L${T(0, -1)}`;
  for (let i = 3; i >= 0; i--) d += ` Q${T(-w[i], -0.2 * i - 0.12)} ${T(-0.12, -0.2 * i)}`;
  const v = `M${T(0, 0.15)} L${T(0, -0.85)} M${T(0, -0.15)} L${T(0.3, -0.22)} M${T(0, -0.35)} L${T(0.34, -0.42)} M${T(0, -0.55)} L${T(0.3, -0.62)} M${T(0, -0.15)} L${T(-0.3, -0.22)} M${T(0, -0.35)} L${T(-0.34, -0.42)} M${T(0, -0.55)} L${T(-0.3, -0.62)}`;
  return [P(d + 'Z'), P(v, 0.55)];
};
const SQ = 'M44 78 Q44 74 49 73 Q56 66 60 58 L64 52 L65 36 L72 46 L76 34 L80 52 Q86 58 88 68 Q94 82 104 92 Q120 104 126 122 Q132 138 132 150 Q132 158 140 162 L150 164 H110 Q104 164 104 158 Q108 152 114 150 L110 150 Q98 150 92 140 Q84 134 80 120 Q76 108 72 100 Q66 94 62 88 L52 84 Q46 82 44 78Z';
const SQ_TAIL = 'M78 20 L88 12 L92 17 L104 7 L110 12 L122 8 L124 14 L136 16 L134 22 L146 30 L142 36 L152 48 L148 54 L156 66 L150 72 L156 86 L150 92 L156 106 L152 112 L158 126 L152 132 L158 146 L154 152 L156 160 L150 164 L140 162 Q132 158 132 150 Q132 138 126 122 Q120 104 104 92 Q98 76 98 56 Q98 38 78 20Z';
const SQ_BRANCH = 'M172 -2 H204 V202 H172 V186 Q120 190 60 184 Q20 182 -2 184 L-2 170 Q20 168 60 164 Q120 158 172 160 Z';
const SQ_ACORN_NUT = 'M45 98 Q45 110 52 114 Q59 110 59 98 Z';
const SQ_ACORN_CAP = 'M43 98 Q43 88 52 88 Q61 88 61 98 Q52 101 43 98Z';
const SQ_ARM = tube([[82, 112], [72, 106], [63, 101]], 5, 4.2, true);
const sqg = (d: string, w?: number): Piece => behind(d, [SQ, SQ_TAIL, SQ_BRANCH], w);
let crowns = 'M0 140';
for (let x = 0; x < 200; x += 22) crowns += ` Q${x + 11} 122 ${x + 22} 140`;
let crowns2 = 'M0 196';
for (let x = 0; x < 200; x += 20) crowns2 += ` Q${x + 10} 186 ${x + 20} 196`;

const squirrel: Lesson = {
  id: 'forest-squirrel', af: 'Eekhoring met akkerboom', en: 'Squirrel with an acorn on an oak branch', level: 4, size: 200,
  steps: [
    [{ d: SQ, clip: `${RECT} ${SQ_ARM} ${SQ_ACORN_CAP} ${SQ_ACORN_NUT}` }],
    [P(SQ_TAIL)],
    [P('M66 40 L68 48 L72 50', 0.7), P('M52 66 Q56 61 62 63 Q64 69 58 71 Q52 71 52 66Z', 0.9), E(58, 66.5, 3.2, 3.2), dot(57.4, 67.4, 2), dot(45.2, 77, 2.2), P('M48 82 Q52 84 56 82', 0.8)],
    [P('M50 79 L33 73 M50 80 L31 80 M50 82 L35 89', 0.5), P('M62 74 Q68 82 66 90', 0.7)],
    [P('M63 89.5 Q72 108 84 120 Q89 132 92 140'), P('M100 122 Q106 110 118 114 Q128 122 126 138 Q122 150 112 152 Q102 152 100 140 Q98 128 100 122Z')],
    [P('M118 164 V157 M124 164 V157 M130 164 V157', 0.9)],
    [P(SQ_ACORN_NUT), P(SQ_ACORN_CAP), P('M52 88 L53 84', 1.2), P('M45 94 L59 94 M44 91 L60 91', 0.5)],
    [P(SQ_ARM), P('M62 98 L58 100 M63 103 L59 104', 0.7)],
    [P('M126 122 Q136 134 140 150', 0.7)],
    [fur(SQ_TAIL, { x: 84, y: 4, w: 78, h: 162 }, 9, 12, 0.55)],
    [fur('M56 60 L80 54 L88 68 Q94 80 102 90 Q118 102 124 120 L100 122 L84 120 L72 100 L62 88Z', { x: 50, y: 50, w: 80, h: 80 }, 5, 20, 0.45)],
    [P(SQ_BRANCH), P('M20 176 Q60 174 100 178 M110 176 Q150 172 168 174 M30 182 Q70 180 90 183', 0.6), E(40, 176, 6, 3), hatch(SQ_BRANCH, { x: 0, y: 168, w: 172, h: 20 }, 80, 7, 0.4)],
    [P('M178 20 Q176 70 180 120 Q178 150 182 190 M188 10 Q186 70 190 110 Q188 150 192 196 M198 20 Q196 80 199 130', 0.6), E(188, 90, 4, 6)],
    [P(tube([[30, 168], [26, 150], [32, 132], [24, 112]], 3, 1.4)), P(tube([[26, 148], [14, 136], [6, 122]], 2.2, 1))],
    [...oakLeaf(24, 112, 20, -25), ...oakLeaf(6, 122, 18, -60), ...oakLeaf(32, 132, 14, 70)],
    [...acorn(66, 154, 1), ...acorn(86, 157, 0.9)],
    [...oakLeaf(120, 182, 12, 200), ...oakLeaf(150, 182, 11, 120), P('M36 12 Q40 4 50 6 Q56 0 64 6 Q70 6 70 12 Z', 0.9)],
    [sqg(crowns), sqg('M0 150 Q50 146 100 152 Q150 156 200 148', 0.7), behind(crowns2, [SQ_BRANCH], 0.9)],
    [E(22, 18, 9, 9), P('M22 4 V7 M22 29 V32 M8 18 H11 M33 18 H36 M12 8 L14 10 M32 8 L30 10 M12 28 L14 26 M32 28 L30 26', 0.8)],
    [P(tube([[-2, 62], [20, 54], [42, 42], [58, 32]], 3, 1.2)), ...oakLeaf(58, 32, 16, 40), ...oakLeaf(42, 42, 15, -35), ...oakLeaf(20, 54, 14, -80), ...acorn(30, 56, 1)],
  ],
};
/** A step never has more than six lines: a long step is cut into equal parts. */
const split = (l: Lesson): Lesson => ({
  ...l,
  steps: l.steps.flatMap((st) => {
    if (st.length <= 6) return [st];
    const parts = Math.ceil(st.length / 6);
    const size = Math.ceil(st.length / parts);
    return Array.from({ length: parts }, (_, i) => st.slice(i * size, (i + 1) * size));
  }),
});
export const FOREST: Lesson[] = [wolf, fox, stag, bear, hedgehog, squirrel].map(split);
