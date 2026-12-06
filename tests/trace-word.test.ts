import { describe, expect, it } from 'vitest';
import { composeWord, glyph, shiftPath, WORD_GAP } from '../src/games/trace/glyphs';
import { flatten, resample } from '../src/games/trace/path';

describe('how letters are written', () => {
  it('capital A is one stroke from the bottom left up to the point and down to the right, then the bar', () => {
    const a = glyph('A');
    expect(a.strokes).toHaveLength(2);
    expect(a.strokes[0]).toBe('M 0 100 L 35 0 L 70 100');
    expect(a.strokes[1].startsWith('M 14 62')).toBe(true);
  });

  it('moves a path to the right, arcs included', () => {
    expect(shiftPath('M 0 100 L 35 0', 10)).toBe('M 10 100 L 45 0');
    expect(shiftPath('M 5 5 A 25 25 0 1 0 50 80', 100)).toBe('M 105 5 A 25 25 0 1 0 150 80');
    expect(shiftPath('M 1 2 C 3 4 5 6 7 8', 10)).toBe('M 11 2 C 13 4 15 6 17 8');
  });

  it('puts the letters of a word side by side, in order, each with its own strokes', () => {
    const w = composeWord('kat');
    expect(w.letters.map((l) => l.ch).join('')).toBe('kat');
    expect(w.strokes).toHaveLength(w.letters.reduce((n, l) => n + l.strokes, 0));
    expect(w.width).toBe(glyph('k').width + glyph('a').width + glyph('t').width + 2 * WORD_GAP);
    // the second letter starts to the right of the first one
    const firstEnd = Math.max(...resample(flatten(w.strokes[1]), 3).map((p) => p.x));
    const secondStart = Math.min(...resample(flatten(w.strokes[2]), 3).map((p) => p.x));
    expect(secondStart).toBeGreaterThan(firstEnd - 1);
  });
});
