// How a child's line is judged against the model line: gently. The start, the
// direction and the rough shape count; a wobble does not. Nothing here is
// harsh: even a poor try is worth a star, and the game only asks for another
// go (with a hint) when the line is really not the letter.
import { evenly, length, type Pt } from './curve';

export interface ScoreOptions {
  /** how far from the line still counts as on the line (page units: 100 is the height of a small letter's two lines) */
  tol: number;
  /** how far from the start dot the pen may come down */
  startTol?: number;
}

export type Hint = 'start' | 'direction' | 'short' | 'shape';

export interface StrokeScore {
  /** 0 to 1 */
  score: number;
  /** the pen came down at the start dot (or close enough) */
  start: boolean;
  /** the line goes the way the model goes */
  direction: boolean;
  /** how like the model the line is, whatever its start and direction, 0 to 1 */
  shape: number;
  /** good enough to go on to the next stroke */
  pass: boolean;
  stars: 1 | 2 | 3;
  /** what to show the child when it did not pass */
  hint: Hint | null;
}

export const PASS = 0.6;
export const STARS_THREE = 0.85;
export const STARS_TWO = 0.72;

const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

function toLine(p: Pt, line: readonly Pt[]): number {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1];
    const b = line[i];
    const vx = b.x - a.x;
    const vy = b.y - a.y;
    const len2 = vx * vx + vy * vy;
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / len2));
    const d = Math.hypot(p.x - (a.x + vx * t), p.y - (a.y + vy * t));
    if (d < best) best = d;
  }
  return line.length === 1 ? dist(p, line[0]) : best;
}

/** 1 up to 0.4 of the tolerance, falling to 0 at 1.6 times it. */
const soft = (d: number, tol: number): number => Math.max(0, Math.min(1, 1 - (d - tol * 0.4) / (tol * 1.2)));

/** The average distance between two lines walked in step (the order of the points counts, the speed does not). */
function walked(a: readonly Pt[], b: readonly Pt[]): number {
  const n = a.length;
  const m = b.length;
  const INF = 1e9;
  let prev = new Float64Array(m).fill(INF);
  let cur = new Float64Array(m).fill(INF);
  const steps = new Uint16Array(m);
  let prevSteps = new Uint16Array(m);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const c = dist(a[i], b[j]);
      let best = INF;
      let bestSteps = 0;
      if (i === 0 && j === 0) {
        best = 0;
        bestSteps = 0;
      } else {
        if (i > 0 && prev[j] < best) { best = prev[j]; bestSteps = prevSteps[j]; }
        if (j > 0 && cur[j - 1] < best) { best = cur[j - 1]; bestSteps = steps[j - 1]; }
        if (i > 0 && j > 0 && prev[j - 1] < best) { best = prev[j - 1]; bestSteps = prevSteps[j - 1]; }
      }
      cur[j] = best + c;
      steps[j] = bestSteps + 1;
    }
    [prev, cur] = [cur, prev];
    prevSteps = steps.slice();
  }
  return prev[m - 1] / Math.max(1, prevSteps[m - 1]);
}

/** A dot (the dot of an i): the pen only has to come down close to it. */
function scoreDot(model: readonly Pt[], pieces: readonly (readonly Pt[])[], o: ScoreOptions): StrokeScore {
  const pts = pieces.flat();
  const d = pts.length ? Math.min(...pts.map((p) => dist(p, model[0]))) : Infinity;
  const score = soft(d, o.tol * 1.6);
  const pass = score >= PASS;
  return { score, start: pass, direction: true, shape: score, pass, stars: pass ? (score >= STARS_THREE ? 3 : score >= STARS_TWO ? 2 : 1) : 1, hint: pass ? null : 'start' };
}

/**
 * Judges the line a child wrote (in one or more pieces, when the pen was lifted on the way) against a model stroke.
 * All the points are in the same page units.
 */
export function scoreStroke(modelLine: readonly Pt[], pieces: readonly (readonly Pt[])[], o: ScoreOptions): StrokeScore {
  const tol = o.tol;
  const startTol = o.startTol ?? tol * 1.7;
  if (length(modelLine) < 8) return scoreDot(modelLine, pieces, o);
  const live = pieces.filter((p) => p.length > 0);
  if (!live.length) return { score: 0, start: false, direction: false, shape: 0, pass: false, stars: 1, hint: 'short' };
  const model = evenly(modelLine, 5);
  const ink = live.flatMap((p) => (p.length > 1 ? evenly(p, 5) : p));
  const inkLen = live.reduce((n, p) => n + length(p), 0);
  const modelLen = length(modelLine);

  // how much of the model is covered, and how much of the line is on the model
  const coverage = model.reduce((s, p) => s + soft(Math.min(...live.map((q) => toLine(p, q.length > 1 ? q : [q[0], q[0]]))), tol), 0) / model.length;
  const precision = ink.reduce((s, p) => s + soft(toLine(p, model), tol), 0) / ink.length;
  // the lines walked in step, the right way round and backwards
  const modelSmall = evenly(modelLine, Math.max(5, modelLen / 70));
  const inkSmall = ink.length > 70 ? evenly(ink, Math.max(5, inkLen / 70)) : ink;
  const forward = walked(inkSmall, modelSmall);
  const backward = walked(inkSmall, [...modelSmall].reverse());
  const fit = soft(forward, tol);
  const shape = 0.4 * fit + 0.3 * coverage + 0.3 * precision;

  const first = live[0][0];
  const startAway = dist(first, modelLine[0]);
  const start = startAway <= startTol;
  const direction = forward <= backward * 1.05;
  const startScore = soft(startAway, startTol * 0.7);

  let score = shape * 0.75 + startScore * 0.1 + (direction ? 0.15 : 0);
  // an upside-down or backwards line, or one that starts far away, is asked for again (kindly)
  if (!direction) score = Math.min(score, PASS - 0.1);
  if (!start) score = Math.min(score, PASS - 0.05);
  if (inkLen < modelLen * 0.35) score = Math.min(score, 0.3);
  score = Math.max(0, Math.min(1, score));

  const pass = score >= PASS;
  let hint: Hint | null = null;
  if (!pass) hint = inkLen < modelLen * 0.35 ? 'short' : !direction ? 'direction' : !start ? 'start' : 'shape';
  return { score, start, direction, shape, pass, stars: score >= STARS_THREE ? 3 : score >= STARS_TWO ? 2 : 1, hint };
}

/** The stars for a whole letter or word: the average of what its strokes got. */
export function starsFor(scores: readonly number[]): 1 | 2 | 3 {
  if (!scores.length) return 1;
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  return avg >= STARS_THREE ? 3 : avg >= STARS_TWO ? 2 : 1;
}
