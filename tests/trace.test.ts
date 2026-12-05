import { describe, expect, it } from 'vitest';
import { GLYPHS, glyph } from '../src/games/trace/glyphs';
import { distanceToLine, flatten, pathLength, resample, type Point } from '../src/games/trace/path';
import { Tracer, traceStars } from '../src/games/trace/tracer';

const strokesOf = (ch: string, spacing = 3) => glyph(ch).strokes.map((d) => resample(flatten(d), spacing));

/** Writes along the given points as a child would, with an optional wobble. */
function write(tracer: Tracer, pts: Point[], wobble = 0) {
  tracer.penDown({ x: pts[0].x + wobble, y: pts[0].y });
  pts.forEach((p, i) => tracer.penMove({ x: p.x + (i % 2 ? wobble : -wobble), y: p.y + (i % 3 ? wobble : 0) }));
  tracer.penUp();
}

describe('paths', () => {
  it('flattens lines, curves and arcs', () => {
    expect(flatten('M 0 0 L 0 100')).toEqual([{ x: 0, y: 0 }, { x: 0, y: 100 }]);
    const half = flatten('M 0 0 A 50 50 0 0 1 100 0');
    expect(pathLength(half)).toBeCloseTo(Math.PI * 50, 0);
    // clockwise on the screen from left to right goes over the top
    expect(Math.min(...half.map((p) => p.y))).toBeCloseTo(-50, 0);
    const under = flatten('M 0 0 A 50 50 0 0 0 100 0');
    expect(Math.max(...under.map((p) => p.y))).toBeCloseTo(50, 0);
    const big = flatten('M 48 64 A 25 25 0 1 0 50 80');
    expect(Math.min(...big.map((p) => p.x))).toBeLessThan(2); // the bowl reaches the left side
    const q = flatten('M 0 0 Q 50 100 100 0');
    expect(q[q.length - 1]).toEqual({ x: 100, y: 0 });
    expect(Math.max(...q.map((p) => p.y))).toBeCloseTo(50, 0);
  });
  it('resamples evenly and keeps both ends', () => {
    const pts = resample(flatten('M 0 0 L 0 100'), 3);
    expect(pts[0]).toEqual({ x: 0, y: 0 });
    expect(pts[pts.length - 1]).toEqual({ x: 0, y: 100 });
    expect(pts.length).toBe(34);
    expect(distanceToLine({ x: 5, y: 50 }, pts)).toBeCloseTo(5);
  });
  it('rejects a stroke with a jump in it', () => {
    expect(() => flatten('M 0 0 L 1 1 M 5 5 L 6 6')).toThrow();
  });
});

describe('letter and number shapes', () => {
  it('exist for the whole alphabet (small and capital) and all digits', () => {
    for (const ch of 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789') expect(() => glyph(ch), ch).not.toThrow();
    expect(GLYPHS.length).toBe(62);
  });
  it('stay inside their box and on the writing lines', () => {
    for (const g of GLYPHS) {
      const pts = g.strokes.flatMap((d) => flatten(d));
      const xs = pts.map((p) => p.x);
      const ys = pts.map((p) => p.y);
      expect(Math.min(...xs), `${g.ch} left`).toBeGreaterThanOrEqual(-1.5);
      expect(Math.max(...xs), `${g.ch} right`).toBeLessThanOrEqual(g.width + 1.5);
      expect(Math.min(...ys), `${g.ch} top`).toBeGreaterThanOrEqual(-6);
      const tail = 'gjpqy'.includes(g.ch);
      expect(Math.max(...ys), `${g.ch} bottom`).toBeLessThanOrEqual(tail ? 156 : g.ch === 'Q' ? 106 : 103);
      if (/[A-Z0-9bdfhklt]/.test(g.ch)) expect(Math.min(...ys), `${g.ch} is tall`).toBeLessThan(20);
      else expect(Math.min(...ys), `${g.ch} is small`).toBeGreaterThan(g.ch === 'i' || g.ch === 'j' ? 20 : 44);
    }
  });
  it('can each be written by following their strokes, at every tolerance', () => {
    for (const tolerance of [8, 11, 15, 18]) {
      for (const g of GLYPHS) {
        const strokes = strokesOf(g.ch);
        const tracer = new Tracer(strokes, { tolerance });
        for (const s of strokes) write(tracer, s);
        expect(tracer.done, `${g.ch} at ${tolerance}`).toBe(true);
        expect(tracer.accuracy, `${g.ch} at ${tolerance}`).toBeGreaterThan(0.97);
      }
    }
  });
  it('can be written with a wobbly hand too', () => {
    for (const g of GLYPHS) {
      const strokes = strokesOf(g.ch);
      const tracer = new Tracer(strokes, { tolerance: 11 });
      for (const s of strokes) write(tracer, s, 4);
      expect(tracer.done, g.ch).toBe(true);
    }
  });
});

describe('tracing rules', () => {
  it('does not accept a stroke written backwards', () => {
    const strokes = strokesOf('l');
    const tracer = new Tracer(strokes, { tolerance: 11 });
    write(tracer, [...strokes[0]].reverse());
    expect(tracer.done).toBe(false);
    expect(tracer.strokeProgress).toBeLessThan(0.3);
  });
  it('does not accept strokes in the wrong order', () => {
    const strokes = strokesOf('t');
    const tracer = new Tracer(strokes, { tolerance: 8 });
    write(tracer, strokes[1]); // the bar before the stem
    expect(tracer.stroke).toBe(0);
    write(tracer, strokes[0]);
    expect(tracer.stroke).toBe(1);
    write(tracer, strokes[1]);
    expect(tracer.done).toBe(true);
  });
  it('does not let a circle be skipped by staying at its start', () => {
    const strokes = strokesOf('o');
    const tracer = new Tracer(strokes, { tolerance: 15 });
    tracer.penDown(strokes[0][0]);
    for (let i = 0; i < 20; i++) tracer.penMove(strokes[0][0]);
    tracer.penUp();
    expect(tracer.done).toBe(false);
    expect(tracer.strokeProgress).toBeLessThan(0.3);
  });
  it('lets a child lift the pen and carry on, unless strict', () => {
    const strokes = strokesOf('l');
    const half = strokes[0].slice(0, 17);
    const rest = strokes[0].slice(15);
    const gentle = new Tracer(strokes, { tolerance: 11 });
    write(gentle, half);
    expect(gentle.done).toBe(false);
    write(gentle, rest);
    expect(gentle.done).toBe(true);
    const strict = new Tracer(strokes, { tolerance: 11, strict: true });
    write(strict, half);
    write(strict, rest);
    expect(strict.done).toBe(false);
    write(strict, strokes[0]);
    expect(strict.done).toBe(true);
  });
  it('treats the dot of an i as a tap', () => {
    const strokes = strokesOf('i');
    const tracer = new Tracer(strokes, { tolerance: 11 });
    write(tracer, strokes[0]);
    expect(tracer.stroke).toBe(1);
    tracer.penDown({ x: 30, y: 80 }); // a tap far away does nothing
    tracer.penUp();
    expect(tracer.done).toBe(false);
    tracer.penDown({ x: 9, y: 30 });
    tracer.penUp();
    expect(tracer.done).toBe(true);
  });
  it('gives fewer stars for scribbling beside the line', () => {
    const strokes = strokesOf('l');
    const tracer = new Tracer(strokes, { tolerance: 8 });
    tracer.penDown(strokes[0][0]);
    for (const p of strokes[0]) {
      tracer.penMove({ x: p.x + 30, y: p.y }); // far off to the side
      tracer.penMove(p);
    }
    tracer.penUp();
    expect(tracer.done).toBe(true);
    expect(tracer.accuracy).toBeLessThan(0.65);
    expect(traceStars(tracer.accuracy)).toBe(1);
    expect(traceStars(0.9)).toBe(3);
    expect(traceStars(0.7)).toBe(2);
  });
});
