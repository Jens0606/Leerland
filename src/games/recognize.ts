// Reads handwriting: which small letters were written, from the pen strokes.
// Nothing leaves the tablet. A letter is compared with how every letter is
// taught (the same pen strokes the tracing game uses) by laying the two
// shapes on top of each other, whatever the order or direction of the strokes.
import { GLYPH_BY_CHAR } from './trace/glyphs';
import { flatten, pathLength, resample, type Point } from './trace/path';

export type Stroke = Point[];

export const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('');

/** Points taken along a shape, as many as this. */
const N = 44;

interface Shape {
  pts: Point[];
  /** width divided by height */
  aspect: number;
  strokes: number;
}

const bounds = (pts: Point[]) => {
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  return { x0, x1, y0, y1, w: x1 - x0, h: y1 - y0 };
};

/** The strokes of one letter as a cloud of evenly spread points, scaled into a unit box. */
function shapeOf(strokes: Stroke[]): Shape | null {
  const live = strokes.filter((s) => s.length > 0);
  if (live.length === 0) return null;
  const lengths = live.map((s) => pathLength(s));
  const total = lengths.reduce((a, b) => a + b, 0);
  const spacing = Math.max(0.5, total / N);
  const pts: Point[] = [];
  live.forEach((s, i) => {
    if (lengths[i] < 1) {
      // a dot
      pts.push(s[0], s[0], s[0]);
      return;
    }
    pts.push(...resample(s, spacing));
  });
  const b = bounds(pts);
  // a tiny scribble is as big as a small letter at least, so a dot does not grow into a letter
  const size = Math.max(b.w, b.h, 28);
  const cx = (b.x0 + b.x1) / 2;
  const cy = (b.y0 + b.y1) / 2;
  return {
    pts: pts.map((p) => ({ x: (p.x - cx) / size, y: (p.y - cy) / size })),
    aspect: Math.max(14, b.w) / Math.max(14, b.h),
    strokes: live.length,
  };
}

const TEMPLATES: Map<string, Shape> = new Map();
function templates(): Map<string, Shape> {
  if (TEMPLATES.size === 0) {
    for (const ch of ALPHABET) {
      const g = GLYPH_BY_CHAR.get(ch)!;
      const shape = shapeOf(g.strokes.map((d) => flatten(d)));
      if (shape) TEMPLATES.set(ch, shape);
    }
  }
  return TEMPLATES;
}

/** How far apart two clouds are: each point to the nearest point of the other, on average. */
function distance(a: Point[], b: Point[]): number {
  const oneWay = (from: Point[], to: Point[]) => {
    let sum = 0;
    for (const p of from) {
      let best = Infinity;
      for (const q of to) {
        const d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
        if (d < best) best = d;
      }
      sum += Math.sqrt(best);
    }
    return sum / from.length;
  };
  // the worse of the two ways: a plain stroke is not "close" to a letter that has a bar as well
  const x = oneWay(a, b), y = oneWay(b, a);
  return Math.max(x, y) * 0.7 + Math.min(x, y) * 0.3;
}

export interface Reading {
  /** letters from the most to the least likely */
  ranked: string[];
  /** the distance of each of them (smaller is closer) */
  scores: number[];
}

/** Reads the strokes of one letter. */
export function readLetter(strokes: Stroke[]): Reading {
  const shape = shapeOf(strokes);
  if (!shape) return { ranked: [], scores: [] };
  const scored = [...templates()].map(([ch, t]) => {
    const aspectPenalty = Math.abs(Math.log(shape.aspect / t.aspect)) * 0.035;
    const strokePenalty = Math.min(3, Math.abs(shape.strokes - t.strokes)) * 0.012;
    return { ch, score: distance(shape.pts, t.pts) + aspectPenalty + strokePenalty };
  });
  scored.sort((x, y) => x.score - y.score);
  return { ranked: scored.map((x) => x.ch), scores: scored.map((x) => x.score) };
}

/**
 * Sorts the strokes of a line of writing into letters: strokes that lie over
 * the same stretch of the line belong together (the dot over an i, the bar of a t).
 * The letters come out from left to right.
 */
export function segment(strokes: Stroke[], margin = 6): Stroke[][] {
  interface Group { x0: number; x1: number; strokes: Stroke[] }
  const groups: Group[] = [];
  for (const s of strokes) {
    if (s.length === 0) continue;
    const b = bounds(s);
    const hit = groups.filter((g) => b.x0 <= g.x1 + margin && b.x1 >= g.x0 - margin);
    if (hit.length === 0) {
      groups.push({ x0: b.x0, x1: b.x1, strokes: [s] });
      continue;
    }
    const first = hit[0];
    first.strokes.push(s);
    first.x0 = Math.min(first.x0, b.x0);
    first.x1 = Math.max(first.x1, b.x1);
    for (const g of hit.slice(1)) {
      first.strokes.push(...g.strokes);
      first.x0 = Math.min(first.x0, g.x0);
      first.x1 = Math.max(first.x1, g.x1);
      groups.splice(groups.indexOf(g), 1);
    }
  }
  return groups.sort((a, b) => a.x0 - b.x0).map((g) => g.strokes);
}

export interface WordReading {
  /** the best reading of each letter written */
  letters: string[];
  /** for each letter: the more likely candidates */
  candidates: string[][];
}

export function readWord(strokes: Stroke[]): WordReading {
  const groups = segment(strokes);
  const readings = groups.map((g) => readLetter(g));
  return { letters: readings.map((r) => r.ranked[0] ?? '?'), candidates: readings.map((r) => r.ranked.slice(0, 3)) };
}

/** Letters that look so alike when written by a child that either is accepted for the other. */
const ALIKE: Record<string, string> = { i: 'jl', l: 'i', n: 'hr', r: 'n', u: 'v', v: 'u', q: 'g', g: 'q', c: 'e', e: 'c', s: 'z', z: 's', k: 'x', x: 'k' };

export interface Judgement {
  /** true when the word written is the word asked for */
  right: boolean;
  /** for each letter written: whether it is the letter that should be there (and the wanted letter, if it is not) */
  marks: Array<{ ok: boolean; wanted: string | null; read: string }>;
}

/**
 * Judges what was written against the word asked for. A letter counts when it
 * is the first reading, or a close second; the strokes must make as many letters as
 * the word has.
 */
export function judge(strokes: Stroke[], wanted: string): Judgement {
  const groups = segment(strokes);
  const readings = groups.map((g) => readLetter(g));
  const marks = readings.map((r, i) => {
    const want = wanted[i] ?? null;
    const read = r.ranked[0] ?? '?';
    const near = want !== null && r.ranked[1] === want && r.scores[1] - r.scores[0] < 0.02;
    const ok = want !== null && (read === want || near || (ALIKE[want]?.includes(read) === true && r.ranked.indexOf(want) < 3 && r.scores[r.ranked.indexOf(want)] - r.scores[0] < 0.03));
    return { ok, wanted: ok ? null : want, read };
  });
  return { right: groups.length === wanted.length && marks.every((m) => m.ok), marks };
}
