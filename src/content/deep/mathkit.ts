// Helpers for the maths coverage units (maths-30 …): question builders whose numeric answers are COMPUTED from an
// expression (so a number in a right answer can never be a typing slip), page builders and small SVG helpers.
// Decimal comma, numbers with a gap (1 250), rand as R12,50.
import { B, type Ask, type Both, type Page } from './kit';

export type P = [string, string];
export type H = 1 | 2 | 3 | 4 | 5;
type L = string | P;

/** keeps "1 250" together on one line (no-break space between the groups of three digits) */
export const nb = (s: string): string => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ');
const both = (x: L): Both => B(nb(typeof x === 'string' ? x : x[0]), nb(typeof x === 'string' ? x : x[1]));

// ---------------------------------------------------------------------------------------------------------
// Evaluating the arithmetic written in the display notation: 1 250 + 3,5 × (4 − 1) ÷ 2, powers as 7²
// ---------------------------------------------------------------------------------------------------------
const NUMBER = String.raw`\d+(?:[  ]\d{3})*(?:,\d+)?`;
export const NUM_RE = new RegExp(NUMBER, 'g');

/** Evaluates an expression in display notation. Throws on anything that is not arithmetic. */
export function evalMath(expr: string, vars: Record<string, number> = {}): number {
  let s = expr.replace(/ /g, ' ');
  for (const [name, v] of Object.entries(vars)) s = s.replace(new RegExp(`\\b${name}\\b`, 'g'), `(${v})`);
  // thousands gaps: "1 250" -> "1250" (repeat for 1 234 567)
  for (let i = 0; i < 4; i++) s = s.replace(/(\d) (\d{3})(?!\d)/g, '$1$2');
  s = s.replace(/(\d+(?:,\d+)?|\([^()]*\))²/g, '($1**2)').replace(/(\d+(?:,\d+)?|\([^()]*\))³/g, '($1**3)');
  s = s.replace(/,/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/');
  if (!/^[\d+\-*/().\s]+$/.test(s.replace(/\*\*/g, '*'))) throw new Error(`not arithmetic: ${expr}`);
  const v = Function(`"use strict"; return (${s});`)() as number;
  if (!Number.isFinite(v)) throw new Error(`not finite: ${expr}`);
  return Math.round(v * 1e9) / 1e9;
}

/** the number in display notation: gaps for thousands, a comma for decimals; `dp` forces that many decimals */
export function fmtNum(x: number, dp?: number): string {
  const neg = x < 0;
  let s = Math.abs(x).toFixed(dp ?? 9);
  if (dp === undefined) s = s.replace(/\.?0+$/, '');
  const [i, f] = s.split('.');
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + g + (f ? ',' + f : '');
}

/** "R#:2" = rand with exactly 2 decimals; "# cm²" = number then unit; "#" = plain number */
export function applySpec(x: number, spec: string): string {
  // times: x is a number of minutes. 'clock' = 24-hour clock time (wraps after midnight), 'dur' = "2 h 35 min"
  if (spec === 'clock') {
    const m = ((Math.round(x) % 1440) + 1440) % 1440;
    return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  }
  if (spec === 'dur') {
    const h = Math.floor(x / 60), m = Math.round(x % 60);
    return h && m ? `${h} h ${m} min` : h ? `${h} h` : `${m} min`;
  }
  const [pat, dp] = spec.split(':');
  return pat.replace('#', fmtNum(x, dp === undefined ? undefined : Number(dp)));
}

// the registry used by tests/deep-maths30.test.ts: asks whose right answer was computed
export const CALC = new WeakMap<Ask, { expr: string; spec: string }>();

/** one question with free text answers: hardness, [af, en] question, right answer, three wrong answers, why */
export const k = (hard: H, q: P, a: L, w: [L, L, L], why: P, pic?: string): Ask => ({
  hard,
  q: both(q),
  a: both(a),
  wrong: [both(w[0]), both(w[1]), both(w[2])],
  why: both(why),
  ...(pic ? { pic } : {}),
});

/**
 * a question whose right answer is the VALUE of `expr` (display notation) written with `spec` ("R#:2", "# cm", "#").
 * Wrong answers: '=A−10' is an expression in the right answer A (same spec); '#4,5' is a number put into the spec;
 * anything else is used as it is.
 */
export const c = (hard: H, q: P, expr: string, spec: string, w: [string, string, string], why: P, pic?: string): Ask => {
  const A = evalMath(expr);
  const make = (x: string): string => {
    if (x.startsWith('=')) return applySpec(evalMath(x.slice(1), { A }), spec);
    if (x.startsWith('#')) return spec === 'clock' || spec === 'dur' ? x.slice(1) : spec.split(':')[0].replace('#', x.slice(1));
    return x;
  };
  const ask = k(hard, q, applySpec(A, spec), [make(w[0]), make(w[1]), make(w[2])], why, pic);
  CALC.set(ask, { expr, spec });
  return ask;
};

export const pg = (title: P, text: P, o: { pic?: string; diagram?: Page['diagram']; fun?: P } = {}): Page => ({
  title: B(title[0], title[1]),
  text: both(text),
  ...(o.pic ? { pic: o.pic } : {}),
  ...(o.diagram ? { diagram: o.diagram } : {}),
  ...(o.fun ? { fun: both(o.fun) } : {}),
});
export const part = (id: string, x: number, y: number, n: P, i: P) => ({ id, x, y, name: B(n[0], n[1]), info: B(nb(i[0]), nb(i[1])) });
export const titleOf = (af: string, en: string): Both => B(af, en);

// ---- small SVG helpers (400 × 300 space, flat pastel fills, stroke #333 width 2) ----
export const S = 'stroke="#333" stroke-width="2"';
export const COL = { blue: '#cfe8ff', yel: '#ffe7a8', grn: '#d3f0d3', pnk: '#ffd3d3', pur: '#e5d6ff', org: '#ffd2a1', grey: '#eeeeee', white: '#ffffff' };
export const rect = (x: number, y: number, w: number, h: number, f: string, rx = 0, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${S} ${extra}/>`;
export const circ = (x: number, y: number, r: number, f: string, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${S} ${extra}/>`;
export const line = (x1: number, y1: number, x2: number, y2: number, w = 2, col = '#333', extra = '') =>
  `<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
export const poly = (pts: Array<[number, number]>, f: string, extra = '') =>
  `<polygon points="${pts.map((p) => p.map((n) => +n.toFixed(1)).join(',')).join(' ')}" fill="${f}" ${S} stroke-linejoin="round" ${extra}/>`;
export const path = (d: string, f: string, extra = '') => `<path d="${d}" fill="${f}" ${S} stroke-linejoin="round" ${extra}/>`;
export const at = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
