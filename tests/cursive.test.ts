import { describe, expect, it } from 'vitest';
import { composeCursive, cursiveGlyph, CURSIVE_LOWER, CURSIVE_UPPER, SLANT } from '../src/games/cursive/glyphs';
import { evenly, length, smooth, type Pt } from '../src/games/cursive/curve';
import { PASS, scoreStroke, starsFor } from '../src/games/cursive/score';

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A child's line along the model: `jitter` is shaky fingers, `wander` a slow drift off the line. */
function traced(model: Pt[], rnd: () => number, jitter: number, wander: number): Pt[] {
  const line = evenly(model, 3 + rnd() * 2);
  const phase = [rnd() * 6, rnd() * 6];
  const freq = 2 + rnd() * 2;
  return line.map((p, i) => {
    const t = i / Math.max(1, line.length - 1);
    return {
      x: p.x + wander * Math.sin(freq * Math.PI * 2 * t + phase[0]) + (rnd() - 0.5) * 2 * jitter,
      y: p.y + wander * Math.sin(freq * Math.PI * 2 * t + phase[1]) + (rnd() - 0.5) * 2 * jitter,
    };
  });
}
const OPTS = { tol: 9 };
const strokeOf = (text: string) => composeCursive(text).strokes[0].pts;

describe('the cursive letters', () => {
  it('has all 52 letters, each a smooth line with room to write it', () => {
    for (const ch of [...CURSIVE_LOWER, ...CURSIVE_UPPER]) {
      const c = composeCursive(ch);
      expect(c.strokes.length, ch).toBeGreaterThanOrEqual(1);
      expect(c.strokes[0].kind).toBe('main');
      const main = c.strokes[0].pts;
      expect(length(main), ch).toBeGreaterThan(40);
      // smooth: no sudden jump between neighbouring points
      for (let i = 1; i < main.length; i++) expect(Math.hypot(main[i].x - main[i - 1].x, main[i].y - main[i - 1].y), `${ch} point ${i}`).toBeLessThan(12);
      // stays on the page: between the line above the tall letters and below the tails
      for (const s of c.strokes) for (const p of s.pts) {
        expect(p.y, ch).toBeGreaterThanOrEqual(-6);
        expect(p.y, ch).toBeLessThanOrEqual(158);
        expect(p.x, ch).toBeGreaterThanOrEqual(0);
        expect(p.x, ch).toBeLessThanOrEqual(c.width);
      }
    }
  });

  it('starts every small letter on the line at the bottom left, and capitals at the top or the bowl', () => {
    for (const ch of CURSIVE_LOWER) {
      const first = composeCursive(ch).strokes[0].pts[0];
      expect(first.y, ch).toBeCloseTo(100, 0);
    }
    for (const ch of CURSIVE_UPPER) expect(composeCursive(ch).strokes[0].pts[0].y, ch).toBeLessThan(110);
  });

  it('keeps small letters upright-with-a-lean: the tall ones reach the top line, the small ones the middle line, tails go below', () => {
    const top = (ch: string) => Math.min(...composeCursive(ch).strokes[0].pts.map((p) => p.y));
    const bottom = (ch: string) => Math.max(...composeCursive(ch).strokes[0].pts.map((p) => p.y));
    for (const ch of 'bdfhkl') expect(top(ch), ch).toBeLessThan(10);
    for (const ch of 'aceimnorsuvwxz') expect(top(ch), ch).toBeGreaterThan(40);
    for (const ch of 'fgjpqy') expect(bottom(ch), ch).toBeGreaterThan(120);
    for (const ch of 'abcdehiklmnorstuvwxz') expect(bottom(ch), ch).toBeLessThan(106);
    expect(SLANT).toBeGreaterThan(0);
  });

  it('puts the dots and bars after the word, and joins the small letters of a word into one line', () => {
    const w = composeCursive('knip');
    expect(w.strokes.map((s) => s.kind)).toEqual(['main', 'dot']);
    const t = composeCursive('tot');
    expect(t.strokes.map((s) => s.kind)).toEqual(['main', 'mark', 'mark']);
    // the joined line is one long line: it is far longer than a single letter
    expect(length(w.strokes[0].pts)).toBeGreaterThan(3 * length(composeCursive('n').strokes[0].pts) * 0.8);
    // the dot of the i is above the letter, left to right in the order of the word
    expect(w.strokes[1].pts[0].y).toBeLessThan(40);
  });

  it('does not join a capital to the letter after it, nor letters across a space', () => {
    expect(composeCursive('Anna').strokes.filter((s) => s.kind === 'main')).toHaveLength(2);
    expect(composeCursive('ek is').strokes.filter((s) => s.kind === 'main')).toHaveLength(2);
    const stop = composeCursive('ja.');
    expect(stop.strokes[stop.strokes.length - 1].kind).toBe('dot');
  });

  it('a join starts where the last letter ended', () => {
    // every small letter that ends on the line is followed by a run-in that starts on the line
    for (const a of CURSIVE_LOWER) {
      if (cursiveGlyph(a).exit === 'none') continue;
      for (const b of ['a', 'n', 'o', 'l']) {
        const main = composeCursive(a + b).strokes[0];
        expect(main.kind).toBe('main');
        // one piece: it holds both letters
        expect(length(main.pts), a + b).toBeGreaterThan(length(composeCursive(a).strokes[0].pts));
        const gap = main.pts.reduce((m, p, i) => (i ? Math.max(m, Math.hypot(p.x - main.pts[i - 1].x, p.y - main.pts[i - 1].y)) : m), 0);
        expect(gap, a + b).toBeLessThan(12);
      }
    }
  });
});

describe('the curve through the knots', () => {
  it('goes through the first and last knot', () => {
    const pts = smooth([[0, 0], [10, 10], [20, 0], [30, 10]]);
    expect(pts[0]).toEqual({ x: 0, y: 0 });
    expect(pts[pts.length - 1]).toEqual({ x: 30, y: 10 });
  });
});

describe('judging what a child wrote', () => {
  const rnd = seeded(7);
  const letters = ['a', 'b', 'e', 'g', 'k', 'm', 'o', 's', 't', 'y', 'A', 'M', 'S'];
  const words = ['cat', 'sun', 'huis', 'boom', 'ship'];

  it('gives a neat trace three stars', () => {
    for (const text of [...letters, ...words]) {
      const model = strokeOf(text);
      for (let k = 0; k < 8; k++) {
        const r = scoreStroke(model, [traced(model, rnd, 2, 2)], OPTS);
        expect(r.pass, `${text}: ${r.score}`).toBe(true);
        expect(r.stars, `${text}: ${r.score}`).toBe(3);
        expect(r.start && r.direction).toBe(true);
      }
    }
  });

  it('forgives a wobbly trace: it passes, with fewer stars', () => {
    let two = 0;
    for (const text of [...letters, ...words]) {
      const model = strokeOf(text);
      for (let k = 0; k < 8; k++) {
        const r = scoreStroke(model, [traced(model, rnd, 4, 6)], OPTS);
        expect(r.pass, `${text}: ${r.score}`).toBe(true);
        expect(r.stars).toBeGreaterThanOrEqual(1);
        if (r.stars < 3) two++;
      }
    }
    expect(two).toBeGreaterThan(0);
  });

  it('forgives lifting the pen on the way (the line comes in pieces)', () => {
    for (const text of ['cat', 'huis', 'boom', 'g']) {
      const model = strokeOf(text);
      const line = traced(model, rnd, 3, 3);
      const cut = Math.floor(line.length / 2);
      const r = scoreStroke(model, [line.slice(0, cut), line.slice(cut)], OPTS);
      expect(r.pass, `${text}: ${r.score}`).toBe(true);
    }
  });

  it('is gentle: a poor trace is not thrown out, but a wrong letter is asked for again', () => {
    for (const text of ['a', 'm', 'g', 'o', 'cat']) {
      const model = strokeOf(text);
      for (const other of ['W', 'Z', 'X', 'M', 'boom']) {
        if (other === text) continue;
        const wrong = traced(strokeOf(other), rnd, 2, 2);
        const r = scoreStroke(model, [wrong], OPTS);
        expect(r.pass, `${other} for ${text}: ${r.score}`).toBe(false);
        expect(r.stars).toBe(1);
        expect(r.score).toBeLessThan(PASS);
        expect(r.hint).not.toBeNull();
      }
    }
  });

  it('notices a line written the wrong way round', () => {
    for (const text of ['a', 'b', 'n', 'g', 'cat', 'huis']) {
      const model = strokeOf(text);
      const r = scoreStroke(model, [traced([...model].reverse(), rnd, 2, 2)], OPTS);
      expect(r.direction, text).toBe(false);
      expect(r.pass, `${text}: ${r.score}`).toBe(false);
      expect(r.hint).toBeTruthy();
    }
  });

  it('notices a start in the wrong place, but not a start a little off', () => {
    const model = strokeOf('huis');
    const line = traced(model, rnd, 2, 2);
    const late = line.slice(Math.floor(line.length * 0.35));
    const r = scoreStroke(model, [late], OPTS);
    expect(r.start).toBe(false);
    expect(r.pass).toBe(false);
    expect(r.hint === 'start' || r.hint === 'short' || r.hint === 'shape').toBe(true);
    const near = line.map((p, i) => (i === 0 ? { x: p.x + 12, y: p.y - 8 } : p));
    expect(scoreStroke(model, [near], OPTS).start).toBe(true);
  });

  it('does not take a scribble, a short line or nothing for the letter', () => {
    const model = strokeOf('boom');
    const scribble: Pt[] = Array.from({ length: 80 }, (_, i) => ({ x: 20 + ((i * 37) % 200), y: 50 + ((i * 53) % 80) }));
    expect(scoreStroke(model, [scribble], OPTS).pass).toBe(false);
    expect(scoreStroke(model, [model.slice(0, 6)], OPTS).pass).toBe(false);
    expect(scoreStroke(model, [], OPTS).pass).toBe(false);
    expect(scoreStroke(model, [[{ x: 5, y: 5 }]], OPTS).pass).toBe(false);
  });

  it('accepts a dot that is touched near enough, and not one that is far away', () => {
    const dot = [{ x: 20, y: 28 }, { x: 20.5, y: 28 }];
    expect(scoreStroke(dot, [[{ x: 26, y: 34 }]], OPTS).pass).toBe(true);
    expect(scoreStroke(dot, [[{ x: 90, y: 100 }]], OPTS).pass).toBe(false);
  });

  it('is a little more forgiving with a bigger tolerance (the younger writers)', () => {
    const model = strokeOf('m');
    const shaky = traced(model, rnd, 9, 12);
    const tight = scoreStroke(model, [shaky], { tol: 12 }).score;
    const loose = scoreStroke(model, [shaky], { tol: 22 }).score;
    expect(loose).toBeGreaterThanOrEqual(tight);
  });

  it('gives stars for a whole word from the average of its strokes', () => {
    expect(starsFor([0.95, 0.9])).toBe(3);
    expect(starsFor([0.8, 0.7])).toBe(2);
    expect(starsFor([0.65, 0.61])).toBe(1);
    expect(starsFor([])).toBe(1);
  });
});
