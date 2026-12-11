// Helpers for the coverage-gap units of the Foundation Phase (maths-50…, life-50…), ages 6–8.
// (No hyphen in the file name on purpose: the deep loader only reads files named <course>-<n>.ts.)
import { B, type Ask, type CapsRef, type Diagram, type Page, type Unit } from './kit';

/** [Afrikaans, English] */
export type P = [string, string];
/** a text that is the same in both languages (numbers, amounts) or a pair */
export type S = string | P;
const p2 = (s: S): P => (typeof s === 'string' ? [s, s] : s);
const b = (s: S) => B(...p2(s));

/** one question: hardness, question, right answer, three wrong answers, why, optional picture */
export const A = (hard: Ask['hard'], q: S, a: S, w: [S, S, S], why: S, pic?: string): Ask => ({
  hard,
  q: b(q),
  a: b(a),
  wrong: [b(w[0]), b(w[1]), b(w[2])],
  why: b(why),
  ...(pic ? { pic } : {}),
});

/** a page */
export const pg = (title: P, text: P, pic?: string, fun?: P, diagram?: Diagram): Page => ({
  title: B(...title),
  text: B(...text),
  ...(pic ? { pic } : {}),
  ...(diagram ? { diagram } : {}),
  ...(fun ? { fun: B(...fun) } : {}),
});

/** a diagram part */
export const part = (id: string, x: number, y: number, name: P, info: P) => ({ id, x, y, name: B(...name), info: B(...info) });

/** a CAPS reference */
export const cap = (subject: string, grade: number, term: 1 | 2 | 3 | 4 | undefined, topic: string): CapsRef => ({ grade, ...(term ? { term } : {}), subject, topic });
export const maths = (grade: number, term: 1 | 2 | 3 | 4 | undefined, topic: string) => cap('Mathematics', grade, term, topic);
export const life = (grade: number, term: 1 | 2 | 3 | 4 | undefined, topic: string) => cap('Life Skills', grade, term, topic);

export const unit = (id: string, title: P, blurb: P, pic: string, caps: CapsRef[], pages: Page[], asks: Ask[]): Unit => ({
  id,
  title: B(...title),
  blurb: B(...blurb),
  pic,
  ages: ['6-8'],
  caps,
  pages,
  asks,
});

// ---- SVG helpers (400 × 300 space, flat pastel colours, stroke #333 width 2) ----
export const BLUE = '#cfe8ff';
export const YEL = '#ffe7a8';
export const GRN = '#d3f0d3';
export const ORG = '#ffd2a1';
export const PINK = '#ffd6e0';
export const GREY = '#e6e6e6';
export const RED = '#e0453a';
const st = (extra: string) => `stroke="${/ stroke="([^"]+)"/.exec(' ' + extra)?.[1] ?? '#333'}" stroke-width="${/stroke-width="([^"]+)"/.exec(extra)?.[1] ?? '2'}"`;
const rest = (extra: string) => extra.replace(/\s?stroke(-width)?="[^"]*"/g, '');
export const rect = (x: number, y: number, w: number, h: number, fill: string, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${st(extra)} ${rest(extra)}/>`;
export const circ = (x: number, y: number, r: number, fill: string, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${st(extra)} ${rest(extra)}/>`;
export const ell = (x: number, y: number, rx: number, ry: number, fill: string, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${st(extra)} ${rest(extra)}/>`;
export const line = (x1: number, y1: number, x2: number, y2: number, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${st(extra)} ${rest(extra)}/>`;
export const poly = (pts: string, fill: string, extra = '') => `<polygon points="${pts}" fill="${fill}" ${st(extra)} stroke-linejoin="round" ${rest(extra)}/>`;
export const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${fill}" ${st(extra)} stroke-linejoin="round" ${rest(extra)}/>`;

/** a number line from `from` to `to` (≤ 21 ticks) in the 400 space; returns the svg and the x of a value */
export function numberLine(from: number, to: number, hop?: [number, number]) {
  const x0 = 30, x1 = 370, y = 170;
  const n = to - from;
  const xo = (v: number) => x0 + ((v - from) / n) * (x1 - x0);
  let s = line(x0 - 10, y, x1 + 10, y, 'stroke-width="3"');
  for (let v = from; v <= to; v++) s += line(xo(v), y - 12, xo(v), y + 12);
  if (hop) {
    const [a, c] = hop;
    const mx = (xo(a) + xo(c)) / 2;
    s += path(`M${xo(a)} ${y - 14} Q${mx} ${y - 80} ${xo(c)} ${y - 14}`, 'none', `stroke="${RED}" stroke-width="4"`);
    s += circ(xo(a), y, 7, YEL) + circ(xo(c), y, 7, ORG);
  }
  return { svg: s, x: xo, y };
}

/** a ruler strip with centimetre marks (0…cm) and a pencil lying along it from 0 to `pencil` cm */
export function ruler(cm: number, pencil: number) {
  const x0 = 30, w = 340, y = 190;
  const unitW = w / cm;
  const xo = (v: number) => x0 + v * unitW;
  let s = rect(x0 - 10, y, w + 20, 50, YEL, 'rx="6"');
  for (let v = 0; v <= cm; v++) s += line(xo(v), y, xo(v), y + (v % 5 === 0 ? 30 : 20));
  s += rect(xo(0), y - 36, pencil * unitW, 28, '#ffd24d');
  s += poly(`${xo(pencil)},${y - 36} ${xo(pencil) + 22},${y - 22} ${xo(pencil)},${y - 8}`, '#f3d9b1');
  s += rect(xo(0) - 14, y - 36, 14, 28, PINK);
  return { svg: s, x: xo, y };
}

/** an analogue clock face (no numbers: the dots in the parts carry the names); hands for h:m */
export function clock(h: number, m: number) {
  const cx = 200, cy = 150, r = 110;
  let s = circ(cx, cy, r, '#fffdf2', 'stroke-width="4"');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const l = i % 3 === 0 ? 16 : 9;
    s += line(cx + (r - 4) * Math.sin(a), cy - (r - 4) * Math.cos(a), cx + (r - 4 - l) * Math.sin(a), cy - (r - 4 - l) * Math.cos(a), `stroke-width="${i % 3 === 0 ? 4 : 2}"`);
  }
  const ha = (((h % 12) + m / 60) * Math.PI) / 6;
  const ma = (m * Math.PI) / 30;
  s += line(cx, cy, cx + 55 * Math.sin(ha), cy - 55 * Math.cos(ha), 'stroke-width="8" stroke-linecap="round"');
  s += line(cx, cy, cx + 85 * Math.sin(ma), cy - 85 * Math.cos(ma), `stroke="${RED}" stroke-width="5" stroke-linecap="round"`);
  s += circ(cx, cy, 7, '#333');
  return { svg: s, tip: (a: number, len: number) => [Math.round(cx + len * Math.sin(a)), Math.round(cy - len * Math.cos(a))] as [number, number], cx, cy, ha, ma };
}

/** a bar of n equal parts with k shaded (fraction bar) */
export function fractionBar(n: number, k: number, x = 40, y = 110, w = 320, h = 80, fill = ORG) {
  let s = '';
  for (let i = 0; i < n; i++) s += rect(x + (i * w) / n, y, w / n, h, i < k ? fill : '#fffdf2');
  return s;
}

/** a row of equal dots (counters) */
export function dots(n: number, x: number, y: number, gap: number, r: number, fill: string) {
  let s = '';
  for (let i = 0; i < n; i++) s += circ(x + i * gap, y, r, fill);
  return s;
}

/** bar chart: values in a list, bars on a baseline at y = 250 */
export function bars(vals: number[], colours: string[], unitH = 22, x0 = 60, gap = 70, w = 44) {
  let s = line(40, 250, 380, 250, 'stroke-width="3"') + line(40, 250, 40, 40, 'stroke-width="3"');
  for (let v = 1; v <= 9; v++) s += line(36, 250 - v * unitH, 44, 250 - v * unitH);
  vals.forEach((v, i) => (s += rect(x0 + i * gap, 250 - v * unitH, w, v * unitH, colours[i % colours.length])));
  return s;
}

export const D = (svg: string, parts: ReturnType<typeof part>[]): Diagram => ({ svg, parts });

/** a half-circle dial (bathroom scale): marks 0…max, needle at `value`; the tip is returned for the dot */
export function dial(value: number, max: number, every = 1) {
  const cx = 200, cy = 240, r = 150;
  const ang = (v: number) => Math.PI - (v / max) * Math.PI;
  let s = path(`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} Z`, '#fffdf2', 'stroke-width="4"');
  for (let v = 0; v <= max; v += every) {
    const a = ang(v), big = v % (every * 5) === 0;
    s += line(cx + (r - 6) * Math.cos(a), cy - (r - 6) * Math.sin(a), cx + (r - (big ? 28 : 16)) * Math.cos(a), cy - (r - (big ? 28 : 16)) * Math.sin(a), `stroke-width="${big ? 4 : 2}"`);
  }
  const a = ang(value);
  s += line(cx, cy, cx + 112 * Math.cos(a), cy - 112 * Math.sin(a), `stroke="${RED}" stroke-width="6" stroke-linecap="round"`);
  s += circ(cx, cy, 10, '#333');
  const at = (v: number, len: number): [number, number] => [Math.round(cx + len * Math.cos(ang(v))), Math.round(cy - len * Math.sin(ang(v)))];
  return { svg: s, at };
}

/** a measuring jug with `max` equal marks and water up to `level` */
export function jug(level: number, max: number) {
  const top = 50, bottom = 260, h = bottom - top;
  const y = (v: number) => bottom - (v / max) * h;
  let s = rect(130, y(level), 140, bottom - y(level), '#9fd3ff', 'stroke-width="0"');
  s += path('M115 50 L285 50 L270 260 L130 260 Z', 'none', 'stroke-width="4"');
  s += path('M285 80 Q335 80 335 130 Q335 180 275 190', 'none', 'stroke-width="5"');
  for (let v = 1; v <= max; v++) s += line(130, y(v), 160, y(v), 'stroke-width="3"');
  return { svg: s, y };
}

// ---- compact text form for the Life Skills units: 'Afrikaans | English' (no bar: the same in both) ----
const T2 = (s: string): P => {
  const i = s.indexOf('|');
  return i < 0 ? [s.trim(), s.trim()] : [s.slice(0, i).trim(), s.slice(i + 1).trim()];
};
/** a question: hardness, 'af | en' question, right answer, three wrong answers, why, optional picture */
export const Q = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => A(hard, T2(q), T2(a), [T2(w[0]), T2(w[1]), T2(w[2])], T2(why), pic);
/** a page: title, text, optional picture, optional fun fact, optional diagram (all text as 'af | en') */
export const G = (title: string, text: string, pic?: string, fun?: string, diagram?: Diagram): Page => pg(T2(title), T2(text), pic, fun ? T2(fun) : undefined, diagram);
/** a diagram part: id, x, y, name, info (text as 'af | en') */
export const dp = (id: string, x: number, y: number, name: string, info: string) => part(id, x, y, T2(name), T2(info));
/** a unit with titles and blurbs as 'af | en' */
export const U = (id: string, title: string, blurb: string, pic: string, caps: CapsRef[], pages: Page[], asks: Ask[]): Unit => unit(id, T2(title), T2(blurb), pic, caps, pages, asks);
