// Vehicles: a steam locomotive, a galleon, a biplane, a vintage car, a space rocket and a hot-air balloon.
// Every picture is a Lesson on a square of 200 x 200 (level 4); see owl.ts for the idea.
// Parts that are in front of other parts are drawn whole; what lies behind them is drawn with a clip
// that leaves out the front shapes (outside), so that no hidden lines are drawn.
import { bricks, circleRing, ellipsePath, fur, hatch, scales, spokes, waves, dots, leaves, grid } from '../pattern';
import type { Lesson, Piece } from '../lessons';

const f = (n: number): string => String(Math.round(n * 10) / 10);
type Pt = [number, number] | [number, number, number];

/** Smooth curve through points (a 3rd number 1 makes a sharp corner). */
function sm(pts: Pt[], closed = true, tension = 1): string {
  const n = pts.length;
  const at = (i: number): Pt => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const k1 = p1[2] ? 0 : tension / 6;
    const k2 = p2[2] ? 0 : tension / 6;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) * k1)} ${f(p1[1] + (p2[1] - p0[1]) * k1)} ${f(p2[0] - (p3[0] - p1[0]) * k2)} ${f(p2[1] - (p3[1] - p1[1]) * k2)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
const poly = (pts: Pt[], closed = true): string => `M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L')}${closed ? 'Z' : ''}`;
/** An ellipse as four curves (clockwise on the screen). */
function ell(cx: number, cy: number, rx: number, ry: number): string {
  const k = 0.5523;
  const P = (x: number, y: number): string => `${f(cx + x)} ${f(cy + y)}`;
  return `M${P(rx, 0)} C${P(rx, ry * k)} ${P(rx * k, ry)} ${P(0, ry)} C${P(-rx * k, ry)} ${P(-rx, ry * k)} ${P(-rx, 0)} C${P(-rx, -ry * k)} ${P(-rx * k, -ry)} ${P(0, -ry)} C${P(rx * k, -ry)} ${P(rx, -ry * k)} ${P(rx, 0)}Z`;
}
/** A closed shape drawn from a list of points and curves: a rect. */
const rect = (x: number, y: number, w: number, h: number): string => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);

// --- reading a path (only M L Q C Z, all absolute) to find which way round it goes, and to turn it round ---
interface Sub { pts: number[][]; kinds: string[] }
function parse(d: string): Sub {
  const toks = d.match(/[MLQCZ]|-?\d*\.?\d+/g) ?? [];
  const sub: Sub = { pts: [], kinds: [] };
  let i = 0;
  const num = (): number => parseFloat(toks[i++]);
  while (i < toks.length) {
    const c = toks[i++];
    if (c === 'M') sub.pts.push([num(), num()]);
    else if (c === 'L') { sub.kinds.push('L'); sub.pts.push([num(), num()]); }
    else if (c === 'Q') { sub.kinds.push('Q'); sub.pts.push([num(), num()], [num(), num()]); }
    else if (c === 'C') { sub.kinds.push('C'); sub.pts.push([num(), num()], [num(), num()], [num(), num()]); }
  }
  return sub;
}
function area(d: string): number {
  const p = parse(d).pts;
  let a = 0;
  for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; }
  return a / 2;
}
function reverse(d: string): string {
  const s = parse(d);
  let idx = s.pts.length - 1;
  const out: string[] = [`M${f(s.pts[idx][0])} ${f(s.pts[idx][1])}`];
  for (let k = s.kinds.length - 1; k >= 0; k--) {
    const kind = s.kinds[k];
    const n = kind === 'L' ? 1 : kind === 'Q' ? 2 : 3;
    const ctr = s.pts.slice(idx - n + 1, idx).reverse();
    const target = s.pts[idx - n];
    out.push(`${kind}${[...ctr, target].map((p) => `${f(p[0])} ${f(p[1])}`).join(' ')}`);
    idx -= n;
  }
  return out.join(' ') + 'Z';
}
const RECT = 'M0 0 L200 0 L200 200 L0 200Z';
const turn = (d: string, positive: boolean): string => ((area(d) > 0) === positive ? d : reverse(d));
/** The clip that leaves out the fronts (they must not overlap each other). */
const outside = (...fronts: string[]): string => `${RECT} ${fronts.map((x) => turn(x, false)).join(' ')}`;
/** A line (or lines) that must not show where the front shapes are. */
const behind = (d: string, fronts: string[], w = 1): Piece => ({ d, clip: outside(...fronts), ...(w !== 1 ? { w } : {}) });
const line = (d: string, w = 1): Piece => (w === 1 ? { d } : { d, w });
const P = line;
const spot = (x: number, y: number, r = 1): Piece => ({ d: ell(x, y, r, r), dot: true });
/** A flat-bottomed cloud with round bumps on the top. */
function cloud(x: number, y: number, w: number, h: number, n = 4, seed = 0): string {
  const s = w / n;
  let d = `M${f(x)} ${f(y + h * 0.8)}`;
  let px = x, py = y + h * 0.8;
  for (let i = 0; i < n; i++) {
    const peak = y + h * (0.06 + 0.3 * (((i + seed) * 7) % 3) / 2);
    const nx = x + s * (i + 1);
    const ny = i === n - 1 ? y + h * 0.8 : y + h * 0.62;
    const t = (Math.max(py, ny) - peak) * 1.2;
    d += ` C${f(px - s * 0.3)} ${f(py - t)} ${f(nx + s * 0.3)} ${f(ny - t)} ${f(nx)} ${f(ny)}`;
    px = nx; py = ny;
  }
  return d + ` Q${f(x + w / 2)} ${f(y + h * 1.25)} ${f(x)} ${f(y + h * 0.8)}Z`;
}
const stars = (pts: [number, number][], r = 2.4): Piece => ({ d: pts.map(([x, y]) => `M${f(x)} ${f(y - r)} L${f(x + r * 0.3)} ${f(y - r * 0.3)} L${f(x + r)} ${f(y)} L${f(x + r * 0.3)} ${f(y + r * 0.3)} L${f(x)} ${f(y + r)} L${f(x - r * 0.3)} ${f(y + r * 0.3)} L${f(x - r)} ${f(y)} L${f(x - r * 0.3)} ${f(y - r * 0.3)}Z`).join(' ') });
const bird = (x: number, y: number, s = 1): string => `M${f(x - 5 * s)} ${f(y)} Q${f(x - 2.5 * s)} ${f(y - 3.5 * s)} ${f(x)} ${f(y)} Q${f(x + 2.5 * s)} ${f(y - 3.5 * s)} ${f(x + 5 * s)} ${f(y)}`;
/** Wheel pieces: tire ring, hub ring, spokes. */
const wheelRing = (cx: number, cy: number, r: number): Piece => P(ell(cx, cy, r, r));

// ================= 1. steam locomotive =================
const WX = [70, 98, 126];
const SMOKEBOX = 'M58 88 L46 88 Q36 88 36 98 L36 116 L58 116Z';
const BOILER = poly([[58, 88], [123, 88], [123, 116], [58, 116]]);
const CHIMNEY = poly([[45, 88], [46.5, 73], [41, 66], [57, 66], [52, 73], [53, 88]]);
const CHIM_CAP = poly([[40, 62], [58, 62], [57, 66], [41, 66]]);
const DOME = 'M69 88 C69 70 87 70 87 88Z';
const SAND = 'M98 88 C98 77 109 77 109 88Z';
const WHISTLE = poly([[113, 88], [113, 79], [117, 79], [117, 88]]);
const CAB_ROOF = 'M119 82 L119 77 Q137 70 155 77 L155 82Z';
const CAB = poly([[123, 82], [151, 82], [151, 130], [123, 130]]);
const TENDER = poly([[156, 100], [192, 100], [192, 138], [156, 138]]);
const T_RIM = poly([[154, 96], [194, 96], [194, 100], [154, 100]]);
const COAL = poly([[157, 96], [160, 90], [164, 88], [168, 83], [173, 86], [177, 81], [182, 85], [186, 88], [190, 92], [191, 96]]);
const RUNB = poly([[36, 116], [123, 116], [123, 121], [36, 121]]);
const CYL = poly([[36, 121], [68, 121], [68, 136], [36, 136]]);
const FRAME = poly([[68, 130], [151, 130], [151, 136], [68, 136]]);
const BEAM = poly([[30, 118], [36, 118], [36, 138], [30, 138]]);
const PILOT = poly([[30, 138], [40, 138], [40, 164], [16, 164]]);
const T_FRAME = poly([[158, 138], [190, 138], [190, 144], [158, 144]]);
const WHEELS = [...WX.map((x) => ell(x, 150, 14, 14)), ell(54, 156, 8, 8), ell(166, 156, 8, 8), ell(182, 156, 8, 8)];
const LOCO = [SMOKEBOX, BOILER, CHIMNEY, CHIM_CAP, DOME, SAND, WHISTLE, CAB_ROOF, CAB, TENDER, T_RIM, COAL, RUNB, CYL, FRAME, BEAM, PILOT, T_FRAME, ...WHEELS];
const SMOKE = [cloud(36, 43.5, 34, 18, 3), cloud(64, 31, 38, 20, 3, 1), cloud(96, 19, 42, 22, 4, 2), cloud(128, 9, 38, 18, 4, 1)];
const smokeLines = (): Piece[] => SMOKE.map((c, i) => (i === 0 ? P(c) : { d: c, clip: outside(SMOKE[i - 1]) }));
const FAR = sm([[-2, 78], [20, 62], [38, 48, 1], [60, 64], [84, 50, 1], [108, 40, 1], [134, 60], [158, 48, 1], [182, 62], [202, 56]], false);
const NEAR = sm([[-2, 100], [14, 90], [32, 84], [58, 78], [86, 84], [112, 76], [138, 74], [162, 78], [186, 72], [202, 80]], false);
const RAIL = poly([[-2, 164], [202, 164], [202, 167], [-2, 167]]);
const SLEEPERS = Array.from({ length: 17 }, (_, k) => rect(3 + 12 * k, 167, 8, 5)).join(' ');
const ARCHES = [25, 75, 125, 175];
const FRONTS = [...LOCO, ...SMOKE];
const WALL = (() => {
  let d = 'M-2 172 L202 172 L202 198';
  for (const cx of [175, 125, 75, 25]) d += ` L${cx + 14} 198 L${cx + 14} 192 C${cx + 14} 186 ${cx + 8} 183 ${cx} 183 C${cx - 8} 183 ${cx - 14} 186 ${cx - 14} 192 L${cx - 14} 198`;
  return d + ' L-2 198Z';
})();
const ARCH = (cx: number): string => `M${cx - 14} 198 L${cx - 14} 192 C${cx - 14} 186 ${cx - 8} 183 ${cx} 183 C${cx + 8} 183 ${cx + 14} 186 ${cx + 14} 192 L${cx + 14} 198Z`;
const tree = (cx: number, cy: number, r: number): Piece[] => [P(poly([[cx - 1.5, cy + r * 0.7], [cx + 1.5, cy + r * 0.7], [cx + 2, cy + r + 14], [cx - 2, cy + r + 14]])), P(sm([[cx - r, cy], [cx - r * 0.6, cy - r * 0.8], [cx + r * 0.2, cy - r], [cx + r * 0.9, cy - r * 0.5], [cx + r, cy + r * 0.2], [cx + r * 0.4, cy + r * 0.9], [cx - r * 0.5, cy + r * 0.8]]))];
const treeFull = (cx: number, cy: number, r: number): Piece[] => { const [t, c] = tree(cx, cy, r); return [{ d: t.d, clip: outside(c.d) }, c]; };
const rivets = (x: number, y0: number, y1: number, step = 4.5): Piece => ({ d: Array.from({ length: Math.floor((y1 - y0) / step) + 1 }, (_, k) => { const y = y0 + k * step; return `M${f(x - 0.5)} ${f(y)} A0.5 0.5 0 1 0 ${f(x + 0.5)} ${f(y)} A0.5 0.5 0 1 0 ${f(x - 0.5)} ${f(y)}Z`; }).join(' '), dot: true });

export const LOCOMOTIVE: Lesson = {
  id: 'vehicles-steam-train', af: 'Stoomlokomotief', en: 'Steam locomotive', level: 4, size: 200,
  steps: [
    [P(SMOKEBOX), P(BOILER)],
    [P(CAB), P(TENDER), P(CAB_ROOF), P(T_RIM), P(COAL)],
    [P(CHIMNEY), P(CHIM_CAP), P(DOME), P(SAND), P(WHISTLE)],
    [P(RUNB), P(CYL), P(FRAME), P(BEAM), P(PILOT), P(T_FRAME)],
    [...WX.map((x) => wheelRing(x, 150, 14))],
    [wheelRing(54, 156, 8), wheelRing(166, 156, 8), wheelRing(182, 156, 8)],
    [...WX.map((x) => wheelRing(x, 150, 11.5)), P(ell(54, 156, 6, 6)), P(ell(166, 156, 6, 6)), P(ell(182, 156, 6, 6))],
    [...WX.map((x) => ({ ...spokes(x, 150, 3.5, 11.5, 10, -90), w: 0.9 })), spokes(54, 156, 2, 6, 6), spokes(166, 156, 2, 6, 6), spokes(182, 156, 2, 6, 6)],
    [...WX.map((x) => P(ell(x, 150, 3.5, 3.5))), spot(54, 156, 1.6), spot(166, 156, 1.6), spot(182, 156, 1.6)],
    [P('M99 157.5 L69 157.5 M127 157.5 L99 157.5', 1.6), P('M68 125.5 L86 125.5', 1.4), P(rect(84, 123, 6, 5)), P('M87 126 L98 157.5', 1.6), spot(70, 157.5, 1.6), spot(98, 157.5, 1.6), spot(126, 157.5, 1.6)],
    [P('M74 88 V116'), P('M90 88 V116'), P('M106 88 V116'), P('M40 92 V116'), P('M36 100 H58', 0.7)],
    [rivets(72, 91, 113), rivets(76, 91, 113), rivets(88, 91, 113), rivets(92, 91, 113), rivets(104, 91, 113), rivets(108, 91, 113), P('M58 95 H123', 0.8)],
    [P('M129 108 L129 96 Q129 90 135 90 L139 90 Q145 90 145 96 L145 108Z'), P(rect(127, 114, 20, 12)), P('M123 112 H151', 0.8), P('M76 82 Q78 78 80 82', 0.7), P('M69 82 H87', 0.8)],
    [P(rect(164, 106, 22, 11)), P('M156 124 H192', 0.8), rivets(159, 103, 135, 5), rivets(189, 103, 135, 5), P('M168 111 H182', 0.6), { d: dots(COAL, { x: 156, y: 81, w: 36, h: 16 }, 5, 0.9).d, dot: true, clip: COAL }, P('M162 94 Q170 90 176 94 M178 92 Q184 89 188 93', 0.6)],
    [...smokeLines()],
    [P(RAIL), P(SLEEPERS)],
    [P(WALL), P('M-2 177 L202 177')],
    [{ d: ARCHES.map((c) => `M${c - 14} 198 L${c + 14} 198`).join(' ') }],
    [bricks(WALL, { x: 0, y: 177, w: 200, h: 21 }, 14, 5.25, 0.6), ...ARCHES.map((c) => ({ ...waves(ARCH(c), { x: c - 14, y: 186, w: 28, h: 12 }, 4, 3.5, 0.6), clip: ARCH(c) }))],
    [behind(FAR, FRONTS)],
    [behind('M38 50 Q34 58 36 66 M84 52 Q80 60 82 68 M108 42 Q103 54 106 64 M158 50 Q153 58 155 66 M20 62 Q18 68 19 74', FRONTS, 0.7), behind(NEAR, FRONTS)],
    [...treeFull(10, 112, 9), ...treeFull(24.5, 122, 5.5)],
    [{ ...leaves(ellipsePath(10, 112, 9, 9), { x: 0, y: 100, w: 20, h: 22 }, 5, 0.5), clip: tree(10, 112, 9)[1].d }, { ...fur(outside(...LOCO), { x: 0, y: 134, w: 30, h: 28 }, 3.2, 8, 0.6) }],
    [{ d: 'M166 24 L176 24 M188 24 L198 24 M182 8 V18 M182 40 V50 M170 12 L176 18 M194 12 L188 18 M170 36 L176 30 M194 36 L188 30' }, P(ell(182, 28, 8, 8)), P(cloud(4, 14, 30, 14, 3)), P(bird(16, 44)), P(bird(26, 38, 0.8)), P(bird(160, 66, 0.9))],
  ],
};

// ================= 2. galleon =================
const gx = (k: number): number => 14 + 16 * k;
const gctl = (k: number): number => 150 + (k & 1 ? -3.2 : 3.2);
const SEA_TOP = (() => { let d = 'M-2 150'; for (let k = -1; k <= 11; k++) d += ` Q${f(gx(k) + 8)} ${f(gctl(k))} ${f(gx(k + 1))} 150`; return d; })();
const SEA = `${SEA_TOP} L206 198 L-2 198Z`;
const HULL = (() => {
  let d = 'M30 94 L72 94 L76 118 L146 118 L148 108 L184 108 Q184 134 158 150';
  for (let k = 9; k >= 2; k--) d += ` Q${f(gx(k) + 8)} ${f(gctl(k))} ${f(gx(k))} 150`;
  return d + ' Q26 128 30 94Z';
})();
const sail = (cx: number, y0: number, w: number, h: number, b = 3): string => {
  const x0 = cx - w / 2, x1 = cx + w / 2, y1 = y0 + h;
  return `M${f(x0)} ${f(y0)} L${f(x1)} ${f(y0)} Q${f(x1 + b * 0.7)} ${f(y0 + h / 2)} ${f(x1 - 1)} ${f(y1)} Q${f(cx)} ${f(y1 + b)} ${f(x0 + 1)} ${f(y1)} Q${f(x0 - b * 0.7)} ${f(y0 + h / 2)} ${f(x0)} ${f(y0)}Z`;
};
const SAILS_DEF: [number, number, number, number][] = [[110, 14, 24, 16], [110, 34, 32, 22], [110, 62, 44, 38], [152, 44, 26, 20], [152, 68, 34, 28], [58, 44, 20, 16], [58, 64, 28, 20]];
const SAILS = SAILS_DEF.map(([cx, y0, w, h]) => sail(cx, y0, w, h));
const JIB = 'M176 106 L199 93 Q187 100 178 68 Q180 90 176 106Z';
const NEST = poly([[102, 56], [118, 56], [116, 62], [104, 62]]);
const RAIL_Q = rect(30, 88, 42, 6);
const RAIL_W = rect(76, 112, 70, 6);
const RAIL_F = rect(148, 102, 26, 6);
const GFRONTS = [...SAILS, JIB, NEST, HULL, RAIL_Q, RAIL_W, RAIL_F];
const fan = (mx: number, my: number, bx1: number, bx2: number, by: number, ys: number[]): string => {
  let d = `M${mx} ${my} L${bx1} ${by} M${mx} ${my} L${bx2} ${by}`;
  for (const y of ys) { const t = (y - my) / (by - my); d += ` M${f(mx + (bx1 - mx) * t)} ${f(y)} L${f(mx + (bx2 - mx) * t)} ${f(y)}`; }
  return d;
};
const flag = (x: number, y: number, dir: number): string => `M${x} ${y} Q${x + 8 * dir} ${y - 4} ${x + 16 * dir} ${y + 1} Q${x + 8 * dir} ${y + 1} ${x} ${y + 6}Z`;
const gport = (x: number): string => rect(x, 125, 8, 6);

export const GALLEON: Lesson = {
  id: 'vehicles-galleon', af: 'Galjoen', en: 'Galleon', level: 4, size: 200,
  steps: [
    [P(HULL)],
    [P(RAIL_Q), P(RAIL_W), P(RAIL_F)],
    [P('M58 38 V94'), P('M110 6 V118'), P('M152 34 V108')].map((p) => behind(p.d, GFRONTS, 1.3)),
    [P(SAILS[0]), P(SAILS[1]), P(SAILS[2]), P(NEST)],
    [P(SAILS[3]), P(SAILS[4]), P(SAILS[5]), P(SAILS[6])],
    [P('M176 106 L199 93', 1.5), P(JIB)],
    [P('M95 14 H125 M91 34 H129 M85 62 H135 M134 44 H170 M132 68 H172 M46 44 H70 M42 64 H74', 1.3)],
    [{ d: 'M104 17 V28 M116 17 V28 M102 37 V54 M118 37 V54 M110 65 V98', clip: SAILS[0] }, ...SAILS_DEF.map(([cx, y0, w, h], i) => ({ d: [-1, 1].map((k) => `M${f(cx + k * w * 0.18)} ${y0} V${y0 + h + 4}`).join(' ') + ` M${cx - w / 2} ${y0 + 4.5} H${cx + w / 2}`, clip: SAILS[i], w: 0.6 }))].slice(1),
    [P(flag(110, 6, 1)), P(flag(152, 34, 1)), P(flag(58, 38, 1))],
    [behind(fan(110, 64, 82, 92, 112, [100, 104, 108]) + ' ' + fan(110, 64, 138, 128, 112, [100, 104, 108]), GFRONTS, 0.7)],
    [behind(fan(58, 50, 36, 46, 88, [76, 80, 84]) + ' ' + fan(152, 70, 134, 142, 112, [102, 106]), GFRONTS, 0.7), behind('M110 6 L152 34 M110 6 L58 38 M152 34 L199 93 M58 38 L30 88', GFRONTS, 0.7)],
    [{ d: 'M26 118 Q100 126 186 114', clip: HULL }, { d: 'M26 122 Q100 130 186 118', clip: HULL }],
    [P(gport(80)), P(gport(96)), P(gport(112)), P(gport(128)), P(gport(144)), P(gport(160))],
    [bricks(HULL, { x: 30, y: 134, w: 160, h: 18 }, 20, 5.5, 0.6)],
    [P('M36 110 V102 Q40 98 44 102 V110Z'), P('M48 110 V102 Q52 98 56 102 V110Z'), P('M60 110 V102 Q64 98 68 102 V110Z')],
    [{ d: Array.from({ length: 7 }, (_, k) => `M${33 + 6 * k} 88 V94`).join(' ') + Array.from({ length: 11 }, (_, k) => ` M${80 + 6.2 * k} 112 V118`).join(' ') + Array.from({ length: 4 }, (_, k) => ` M${154 + 6 * k} 102 V108`).join(' '), w: 0.8 }],
    [P(SEA_TOP), { ...waves(SEA, { x: 0, y: 157, w: 200, h: 42 }, 9, 7, 0.6) }],
    [behind('M-2 112 L206 112', GFRONTS, 1)],
    [P(ell(184, 26, 9, 9)), { d: 'M184 10 V6 M184 42 V46 M168 26 H164 M200 26 H196 M172 14 L169 11 M196 14 L199 11 M172 38 L169 41 M196 38 L199 41' }, P(cloud(4, 14, 34, 14, 3)), P(cloud(138, 3, 24, 9, 3, 1))],
    [P(bird(12, 56)), P(bird(24, 46, 0.8)), P(bird(86, 26)), P(bird(80, 36, 0.8)), P(bird(188, 70, 0.8))],
  ],
};

// ================= 3. biplane =================
const FUSE = 'M140 78 L98 80 Q70 84 34 92 L30 96 L34 99 Q70 106 100 112 Q122 115 140 108Z';
const COWL = 'M140 78 Q160 78 161 93 Q160 108 140 108Z';
const UPPER = 'M66 52 L156 52 Q164 52 164 57 Q164 62 156 62 L66 62 Q60 62 60 57 Q60 52 66 52Z';
const LOWER = 'M72 104 L146 104 Q154 104 154 109 Q154 114 146 114 L72 114 Q66 114 66 109 Q66 104 72 104Z';
const TAILP = 'M18 96 Q40 90 68 94 Q42 103 18 96Z';
const FIN = 'M30 94 L22 64 Q36 58 48 66 L62 90Z';
const SPINNER = 'M161 84 Q169 88 172 93 Q169 98 161 102Z';
const WHEEL = ell(118, 140, 11, 11);
const BP_FRONTS = [LOWER, TAILP];
const strut = (x0: number, x1: number): string => poly([[x0 - 1.8, 62], [x0 + 1.8, 62], [x1 + 1.8, 104], [x1 - 1.8, 104]]);
const CAB1 = poly([[122, 82], [126, 80], [128, 62], [124, 62]]);
const CAB2 = poly([[92, 82], [96, 82], [98, 62], [94, 62]]);
const WIND = poly([[114, 80], [118, 73], [121, 74], [120, 80]]);
const PHEAD = ell(106, 72, 6.5, 6.5);
const TORSO = poly([[99, 81], [100, 76], [112, 76], [114, 81]]);
const SCARF = poly([[100, 79], [92, 75], [84, 76], [78, 74], [80, 78], [76, 80], [86, 81], [100, 82]]);
const BC = cloud(-10, 176, 224, 24, 9, 2);
const CA = cloud(-6, 144, 92, 40, 6, 0);
const CB = cloud(88, 156, 116, 36, 7, 1);
const ribs = (x0: number, x1: number, y0: number, y1: number, step: number, clip: string): Piece => ({ d: Array.from({ length: Math.floor((x1 - x0) / step) + 1 }, (_, k) => `M${f(x0 + k * step)} ${y0} V${y1}`).join(' '), clip, w: 0.6 });
const swirl = (x: number, y: number, r: number): string => `M${f(x)} ${f(y)} Q${f(x + r * 0.5)} ${f(y - r)} ${f(x + r)} ${f(y)} Q${f(x + r * 1.5)} ${f(y - r * 0.4)} ${f(x + r * 1.6)} ${f(y + r * 0.1)}`;

export const BIPLANE: Lesson = {
  id: 'vehicles-biplane', af: 'Dubbeldekker', en: 'Vintage biplane', level: 4, size: 200,
  steps: [
    [behind(FUSE, BP_FRONTS), P(COWL)],
    [P(UPPER), P(LOWER)],
    [P(TAILP), behind(FIN, [FUSE, TAILP])],
    [behind(strut(88, 90), [UPPER, LOWER]), behind(strut(134, 132), [UPPER, LOWER]), behind(CAB1, [UPPER, FUSE]), behind(CAB2, [UPPER, FUSE])],
    [behind('M104 114 L116 138 M132 114 L120 138 M116 138 H120 M42 98 L36 112', [WHEEL, LOWER], 1.5), P(WHEEL)],
    [P(ell(118, 140, 8, 8)), P(ell(118, 140, 2.6, 2.6)), { ...spokes(118, 140, 2.6, 8, 8), w: 0.9 }],
    [P(SPINNER), behind('M172 91 Q170 74 175 56 Q179 74 178 91Z', [SPINNER]), behind('M172 95 Q170 112 175 130 Q179 112 178 95Z', [SPINNER])],
    [behind(TORSO.replace('Z', 'Z'), [PHEAD]), P(PHEAD), P('M99.8 71 Q99.5 64 106 64 Q112.5 64 112.2 71 Q106 69 99.8 71Z')],
    [P(ell(109.5, 72.5, 2.6, 2.6)), P('M99.8 72 Q104 73 107 72.5'), P('M109 77 Q111 78 112.4 76'), P(SCARF)],
    [P(WIND), behind('M90 63 L134 103 M132 63 L88 103', [UPPER, LOWER, CAB1, CAB2], 0.6)],
    [ribs(66, 158, 52, 62, 7, UPPER), ribs(72, 150, 104, 114, 7, LOWER)],
    [P(ell(76, 94, 7, 7)), P(ell(76, 94, 4.2, 4.2)), P(ell(76, 94, 1.6, 1.6))],
    [{ d: 'M54 88 V100 M59 87 V101', clip: FUSE }, { d: 'M62 87 V102 M104 80 V112 M118 79 V110', clip: FUSE, w: 0.7 }, { d: 'M140 94 H161', clip: COWL, w: 0.7 }],
    [{ d: 'M148 78 Q152 93 148 108 M144 78 Q148 93 144 108', clip: COWL, w: 0.8 }, { d: Array.from({ length: 5 }, (_, k) => `M${82 + k * 10} 99 h0.1`).join(' '), w: 1.6 }],
    [{ d: 'M26 80 L44 84 M24 72 L42 75 M46 66 L58 86', clip: FIN, w: 0.7 }, { d: 'M20 96 L66 95', clip: TAILP, w: 0.7 }],
    [behind(CA, [BC]), behind(CB, [BC]), P(BC)],
    [{ d: swirl(8, 160, 8) + ' ' + swirl(40, 156, 9) + ' ' + swirl(110, 170, 8) + ' ' + swirl(150, 168, 10) + ' ' + swirl(20, 188, 8) + ' ' + swirl(90, 190, 9) + ' ' + swirl(160, 190, 8), clip: outside(), w: 0.7 }],
    [P(cloud(122, 16, 62, 22, 4, 1)), P(cloud(2, 40, 32, 13, 3, 2)), P(ell(34, 20, 9, 9)), { d: 'M34 6 V2 M34 34 V38 M20 20 H16 M48 20 H52 M24 10 L21 7 M44 10 L47 7 M24 30 L21 33 M44 30 L47 33' }],
    [P(bird(80, 30)), P(bird(92, 22, 0.8)), P(bird(172, 62)), P('M176 70 Q182 92 176 116', 0.6), P('M180 74 Q186 92 180 112', 0.6)],
  ],
};

// ================= 4. vintage car =================
const CBODY = 'M26 124 Q26 108 36 108 L160 108 L160 138 L157 138 C157 116 111 116 111 138 L79 138 C79 116 33 116 33 138 L26 138Z';
const CCAB = 'M44 108 L46 84 Q47 74 60 72 L104 72 Q112 72 116 78 L132 108Z';
const CRAD = 'M160 106 L172 106 Q178 108 178 114 L178 136 L160 136Z';
const CBUMP = poly([[160, 136], [186, 136], [186, 141], [160, 141]]);
const CRUN = poly([[79, 138], [111, 138], [111, 142], [79, 142]]);
const CLAMP = ell(152, 100, 7, 7.5);
const CW = [ell(56, 144, 16, 16), ell(134, 144, 16, 16)];
const CFRONTS = [CBODY, CCAB, CRAD, CBUMP, CRUN, CLAMP, ...CW];
const fenderArc = (cx: number): string => `M${cx - 26} 138 C${cx - 26} 108 ${cx + 26} 108 ${cx + 26} 138`;
const WIN1 = 'M52 104 L53 85 Q54 78 62 78 L81 78 L81 104Z';
const WIN2 = 'M89 78 L106 78 Q111 78 114 82 L126 104 L89 104Z';
const DOOR = 'M86 112 L104 112 L104 134 L86 134Z';
const rd = (x: number, y: number): string => rect(x, y, 14, 4);
const flower = (x: number, y: number): Piece[] => [{ ...circleRing(x, y, 3, 5, 2.2) }, P(ell(x, y, 1.3, 1.3))];
const poplar = (cx: number, cy: number, rx: number, ry: number): string => sm([[cx, cy - ry], [cx + rx, cy - ry * 0.4], [cx + rx, cy + ry * 0.4], [cx, cy + ry], [cx - rx, cy + ry * 0.4], [cx - rx, cy - ry * 0.4]]);
const CTREE1 = sm([[0, 112], [3, 102], [12, 98], [22, 103], [24, 113], [18, 123], [6, 122]]);
const CTREE2 = poplar(193, 106, 7.5, 26);

export const CAR: Lesson = {
  id: 'vehicles-vintage-car', af: 'Ou motor', en: 'Vintage car', level: 4, size: 200,
  steps: [
    [P(CBODY)],
    [P(CCAB)],
    [P(CW[0]), P(CW[1])],
    [P(CRAD), P(CBUMP), P(CRUN)],
    [P(WIN1), P(WIN2), P('M82 78 V104 M85 78 V104', 0.8)],
    [P(CLAMP), P(ell(152, 100, 4.6, 4.8)), P(ell(150.5, 98.5, 1.4, 1.4))],
    [{ d: fenderArc(56) + ' ' + fenderArc(134), clip: CBODY }],
    [P(ell(56, 144, 13, 13)), P(ell(134, 144, 13, 13)), P(ell(56, 144, 10.5, 10.5)), P(ell(134, 144, 10.5, 10.5))],
    [{ ...spokes(56, 144, 3.8, 10.5, 12), w: 0.8 }, { ...spokes(134, 144, 3.8, 10.5, 12), w: 0.8 }, P(ell(56, 144, 3.8, 3.8)), P(ell(134, 144, 3.8, 3.8))],
    [P(DOOR), P('M98 120 H102', 1.2), P('M132 112 H160', 0.8), { d: 'M162 112 V134 M165 112 V134 M168 112 V134 M171 112 V134 M174 112 V134', clip: CRAD, w: 0.8 }],
    [P(poly([[165, 102], [171, 102], [170, 106], [166, 106]])), P(ell(30, 118, 2.6, 2.6)), P('M28 126 H34', 0.8)],
    [P(poly([[-2, 160], [202, 160], [202, 180], [-2, 180]])), P(Array.from({ length: 8 }, (_, k) => rd(8 + 27 * k, 168)).join(' '))],
    [behind(sm([[-2, 76], [28, 60], [60, 72], [96, 52], [134, 66], [170, 48], [202, 62]], false), CFRONTS), behind('M28 60 Q24 70 26 78 M96 52 Q90 64 92 74 M170 48 Q166 60 168 72', CFRONTS, 0.7)],
    [behind(sm([[-2, 102], [24, 90], [58, 96], [96, 84], [130, 92], [170, 80], [202, 92]], false), CFRONTS), behind('M-2 150 L202 150 M-2 156 L202 156', CFRONTS, 0.8), behind(Array.from({ length: 15 }, (_, k) => `M${4 + 14 * k} 146 V159`).join(' '), CFRONTS, 0.9)],
    [P(CTREE1), P(CTREE2), P('M11 123 V158 M13 123 V158 M192 130 V158 M194 130 V158', 1.2)].map((p) => p),
    [{ ...leaves(CTREE1, { x: 0, y: 98, w: 26, h: 26 }, 5, 0.5), clip: CTREE1 }, { ...leaves(CTREE2, { x: 184, y: 78, w: 18, h: 56 }, 5, 0.5), clip: CTREE2 }],
    [P(ell(160, 26, 10, 10)), { d: 'M160 8 V12 M160 40 V44 M142 26 H146 M174 26 H178 M147 13 L150 16 M173 13 L170 16 M147 39 L150 36 M173 39 L170 36' }, P(cloud(20, 14, 46, 16, 4, 1)), P(cloud(96, 6, 36, 12, 3, 2)), P(bird(80, 44)), P(bird(90, 36, 0.8))],
    [...flower(14, 190), ...flower(60, 186), ...flower(112, 192)],
    [...flower(150, 187), ...flower(186, 191)],
    [{ d: 'M30 184 l2 -5 l1 5 M80 190 l2 -5 l1 5 M130 185 l2 -5 l1 5 M170 195 l2 -5 l1 5 M44 196 l2 -5 l1 5 M100 183 l2 -5 l1 5', w: 0.9 }, P('M-2 184 Q50 181 100 184 T202 183', 0.8)],
  ],
};

// ================= 5. rocket launch =================
const NOSE = 'M94 50 Q94 30 112 10 Q130 30 130 50 Q112 54 94 50Z';
const RBODY = 'M94 50 Q112 54 130 50 L130 112 L94 112Z';
const BL = 'M80 66 Q80 54 87 48 Q94 54 94 66 L94 108 L80 108Z';
const BR = 'M130 66 Q130 54 137 48 Q144 54 144 66 L144 108 L130 108Z';
const FINL = poly([[80, 84], [64, 112], [64, 122], [80, 108]]);
const FINR = poly([[144, 84], [160, 112], [160, 122], [144, 108]]);
const NOZ = poly([[100, 112], [124, 112], [128, 124], [96, 124]]);
const NOZL = poly([[82, 108], [92, 108], [94, 118], [80, 118]]);
const NOZR = poly([[132, 108], [142, 108], [144, 118], [130, 118]]);
const FLAME = sm([[98, 124, 1], [95, 134], [102, 142], [112, 152], [122, 142], [129, 134], [126, 124, 1]]);
const FLAME2 = sm([[104, 124, 1], [102, 132], [108, 140], [112, 148], [116, 140], [122, 132], [120, 124, 1]]);
const FLAME3 = sm([[108, 124, 1], [107, 130], [112, 138], [117, 130], [116, 124, 1]]);
const FLAMEL = sm([[82, 118, 1], [81, 126], [86, 136], [92, 126], [92, 118, 1]]);
const FLAMER = sm([[132, 118, 1], [132, 126], [138, 136], [143, 126], [142, 118, 1]]);
const SMKL = cloud(4, 150, 84, 30, 5, 0);
const SMKR = cloud(134, 152, 62, 28, 4, 1);
const PAD = poly([[70, 154], [150, 154], [156, 184], [64, 184]]);
const TOWER = rect(28, 36, 24, 126);
const RFRONTS = [SMKL, SMKR, PAD, FLAME, FLAMEL, FLAMER];
const towerFloors = Array.from({ length: 8 }, (_, k) => 36 + 18 * k);
const porthole = (y: number): Piece[] => [P(ell(112, y, 8, 8)), P(ell(112, y, 5.6, 5.6)), P(`M108 ${y - 1} Q109 ${y - 4} 112 ${y - 4}`, 0.7)];

export const ROCKET: Lesson = {
  id: 'vehicles-rocket-launch', af: 'Vuurpyllansering', en: 'Rocket launch', level: 4, size: 200,
  steps: [
    [P(NOSE), P(RBODY)],
    [P(BL), P(BR)],
    [P(FINL), P(FINR), P(NOZ), P(NOZL), P(NOZR)],
    [...porthole(72), ...porthole(94)],
    [P('M94 62 H130'), P('M94 102 H130'), P('M94 106 H130', 0.8), P('M80 66 H94'), P('M130 66 H144')],
    [P('M80 80 H94 M80 96 H94 M130 80 H144 M130 96 H144', 0.8), P(Array.from({ length: 5 }, (_, k) => `M98 ${66 + 9 * k} h0.1 M126 ${66 + 9 * k} h0.1`).join(' '), 1.6), P('M64 112 H80 M144 112 H160', 0.7)],
    [P(FLAME), P(FLAMEL), P(FLAMER)],
    [P(FLAME2), P(FLAME3), P('M86 124 L88 130 M139 124 L137 130', 0.7)],
    [P(SMKL), P(SMKR)],
    [behind(PAD, [SMKL, SMKR]), behind('M-2 184 L202 184', [SMKL, SMKR, PAD])],
    [behind(TOWER, [SMKL]), behind(towerFloors.map((y) => `M28 ${y} H52`).join(' '), [SMKL])],
    [behind(towerFloors.slice(0, -1).map((y) => `M28 ${y} L52 ${y + 18} M52 ${y} L28 ${y + 18}`).join(' '), [SMKL], 0.7), P(rect(52, 56, 28, 6)), P(rect(52, 74, 28, 6))],
    [P(poly([[26, 32], [54, 32], [52, 36], [28, 36]])), P('M40 32 V18'), P(ell(40, 15.5, 2.5, 2.5))],
    [behind(sm([[-2, 146], [20, 134], [60, 142], [100, 130], [140, 138], [176, 128], [202, 140]], false), [...RFRONTS, TOWER]), behind('M20 134 Q22 142 20 148 M176 128 Q178 136 176 144', [...RFRONTS, TOWER], 0.7)],
    [stars([[20, 16], [70, 12], [150, 10], [178, 70], [14, 80], [182, 104], [96, 28], [66, 52]], 3), P('M158 20 A24 24 0 1 0 182 50 A18 18 0 1 1 158 20Z')],
    [{ ...hatch(NOSE, { x: 94, y: 8, w: 36, h: 46 }, 45, 5, 0.5), clip: NOSE }, behind('M67 164 H153 M66 174 H154 M110 154 V184', [SMKL, SMKR], 0.6)],
    [{ d: 'M12 164 Q20 158 28 164 M34 172 Q42 166 50 172 M56 160 Q64 154 72 160', clip: SMKL, w: 0.7 }, { d: 'M146 166 Q154 160 162 166 M168 172 Q176 166 184 172', clip: SMKR, w: 0.7 }, { d: 'M10 190 l2 -5 l1 5 M40 194 l2 -5 l1 5 M80 190 l2 -5 l1 5 M120 195 l2 -5 l1 5 M160 190 l2 -5 l1 5 M190 194 l2 -5 l1 5', w: 0.9 }],
  ],
};

// ================= 6. hot-air balloon =================
const mer = (u: number): [string, string, string] => [`${f(100 + u * 60)} 20`, `${f(100 + u * 56)} 96`, `${f(100 + u * 12)} 114`];
const ENV = 'M100 12 C160 20 156 96 112 114 L88 114 C44 96 40 20 100 12Z';
const gore = (ua: number, ub: number): string => { const a = mer(ua), b = mer(ub); return `M100 12 C${a[0]} ${a[1]} ${a[2]} L${b[2]} C${b[1]} ${b[0]} 100 12Z`; };
const GU = [-1, -0.6, -0.2, 0.2, 0.6, 1];
const GORES = GU.slice(0, -1).map((u, i) => gore(u, GU[i + 1]));
const SKIRT = poly([[88, 114], [112, 114], [110, 124], [90, 124]]);
const BRIM = poly([[82, 134], [118, 134], [118, 139], [82, 139]]);
const BASKET = poly([[84, 139], [116, 139], [112, 158], [88, 158]]);
const HEAD1 = ell(94, 130, 5, 5);
const HEAD2 = ell(106, 129, 5, 5);
const BFRONTS = [ENV, SKIRT, BRIM, BASKET, HEAD1, HEAD2];
const bandY = (y0: number, x: number): number => { const t = (x - 40) / 120; return y0 + 28 * t * (1 - t); };
const BAND_A = 'M40 42 Q100 70 160 42';
const BAND_B = 'M40 58 Q100 86 160 58';
const ZIG = (() => { const pts: string[] = []; for (let x = 40, k = 0; x <= 160; x += 6, k++) pts.push(`${f(x)} ${f(bandY(k % 2 ? 58 : 42, x))}`); return `M${pts.join(' L')}`; })();
const FIELDS: string[] = [poly([[-2, 172], [34, 172], [16, 200], [-2, 200]]), poly([[34, 172], [76, 172], [72, 200], [16, 200]]), poly([[76, 172], [122, 172], [132, 200], [72, 200]]), poly([[122, 172], [166, 172], [182, 200], [132, 200]]), poly([[166, 172], [202, 172], [202, 200], [182, 200]])];
const house = (x: number, y: number): Piece[] => [P(rect(x, y, 12, 8)), P(poly([[x - 1.5, y], [x + 6, y - 6], [x + 13.5, y]])), P(rect(x + 4.5, y + 3, 3.5, 5)), P(rect(x + 9, y - 6, 2, 4))];
const smallTree = (x: number, y: number): Piece[] => [P(ell(x, y, 5, 5.5)), P(`M${x} ${y + 5.5} V${y + 10}`, 1.2)];

export const BALLOON: Lesson = {
  id: 'vehicles-hot-air-balloon', af: 'Warmlugballon', en: 'Hot-air balloon', level: 4, size: 200,
  steps: [
    [P(ENV)],
    [P(SKIRT), P(BRIM), P(BASKET)],
    [behind('M90 124 L84 134 M110 124 L116 134 M96 124 L94 134 M104 124 L106 134', [HEAD1, HEAD2], 1)],
    [P('M100 12 C' + mer(-0.6).join(' ')), P('M100 12 C' + mer(-0.2).join(' ')), P('M100 12 C' + mer(0.2).join(' ')), P('M100 12 C' + mer(0.6).join(' '))],
    [{ d: BAND_A, clip: ENV }, { d: BAND_B, clip: ENV }],
    [{ d: ZIG, clip: ENV, w: 0.9 }],
    [{ ...hatch(GORES[1], { x: 60, y: 12, w: 40, h: 28 }, 60, 5, 0.5), clip: GORES[1] }, { ...hatch(GORES[3], { x: 100, y: 12, w: 40, h: 28 }, 120, 5, 0.5), clip: GORES[3] }],
    [{ ...scales(GORES[0], { x: 40, y: 68, w: 40, h: 46 }, 5, 0.55), clip: GORES[0] }, { ...dots(GORES[2], { x: 80, y: 70, w: 40, h: 44 }, 7, 0.8), clip: GORES[2] }, { ...scales(GORES[4], { x: 120, y: 68, w: 40, h: 46 }, 5, 0.55), clip: GORES[4] }],
    [{ ...grid(BASKET, { x: 80, y: 139, w: 40, h: 20 }, 5, 0.6, 45), clip: BASKET }, P('M100 123 Q95 119 100 115 Q105 119 100 123Z')],
    [P(HEAD1), P(HEAD2), P('M89 128 Q94 122 99 128 M101 127 Q106 121 111 127', 0.8), P('M111 133 L119 122', 1.3)],
    [behind(sm([[-2, 136], [26, 122], [58, 134], [96, 118], [140, 130], [174, 120], [202, 132]], false), BFRONTS), behind('M-2 172 L202 172', BFRONTS)],
    [behind(sm([[-2, 160], [40, 146], [90, 158], [140, 142], [202, 158]], false), BFRONTS)],
    [...house(12, 158), ...house(30, 162)],
    [...smallTree(166, 158), ...smallTree(182, 156)],
    [P('M34 172 L16 200 M76 172 L72 200 M122 172 L132 200 M166 172 L182 200')],
    [{ ...hatch(FIELDS[0], { x: -2, y: 172, w: 36, h: 28 }, 0, 4, 0.55), clip: FIELDS[0] }, { ...hatch(FIELDS[2], { x: 72, y: 172, w: 60, h: 28 }, 90, 5, 0.55), clip: FIELDS[2] }, { ...hatch(FIELDS[4], { x: 166, y: 172, w: 36, h: 28 }, 20, 4, 0.55), clip: FIELDS[4] }, { ...dots(FIELDS[1], { x: 16, y: 172, w: 60, h: 28 }, 8, 1.1), clip: FIELDS[1] }],
    [P(ell(26, 16, 7, 7)), { d: 'M26 3 V6 M26 26 V29 M13 16 H16 M36 16 H39 M17 7 L19 9 M35 7 L33 9 M17 25 L19 23 M35 25 L33 23' }, P(cloud(2, 36, 32, 13, 3, 1)), P(cloud(152, 18, 40, 14, 3, 2))],
    [P(bird(60, 14)), P(bird(50, 24, 0.8)), P(bird(160, 98)), P(bird(150, 108, 0.8)), P('M172 62 C164 62 164 74 172 78 C180 74 180 62 172 62Z'), P('M172 78 V82 M170 82 H174', 0.8)],
  ],
};

export const VEHICLES: Lesson[] = [LOCOMOTIVE, GALLEON, BIPLANE, CAR, ROCKET, BALLOON];
