import { describe, expect, it } from 'vitest';
import { ALPHABET, judge, readLetter, segment, type Stroke } from '../src/games/recognize';
import { GLYPH_BY_CHAR } from '../src/games/trace/glyphs';
import { WORD_GAP } from '../src/games/trace/glyphs';
import { flatten, resample } from '../src/games/trace/path';

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** A child's version of a letter: shaken, a little slanted, bigger or smaller, somewhere on the board. */
function written(ch: string, rnd: () => number, at = 0, wobble = 1): Stroke[] {
  const g = GLYPH_BY_CHAR.get(ch)!;
  const scale = 0.75 + rnd() * 0.5;
  const slant = (rnd() - 0.5) * 0.35;
  const ox = at + (rnd() - 0.5) * 6;
  const oy = (rnd() - 0.5) * 10;
  const shake = 2.2 * wobble;
  return g.strokes.map((d) =>
    resample(flatten(d), 5).map((p) => {
      const x = p.x * scale + (100 - p.y) * slant * scale;
      return { x: ox + x + (rnd() - 0.5) * shake, y: 100 + (p.y - 100) * scale + oy + (rnd() - 0.5) * shake };
    }),
  );
}

describe('reading handwriting', () => {
  it('reads every small letter, written a little untidily, as itself (most of the time first, nearly always among the first two)', () => {
    const rnd = seeded(3);
    let first = 0, second = 0, total = 0;
    const wrong: string[] = [];
    for (const ch of ALPHABET) {
      for (let i = 0; i < 30; i++) {
        const r = readLetter(written(ch, rnd));
        total++;
        if (r.ranked[0] === ch) first++;
        else wrong.push(`${ch}→${r.ranked[0]}`);
        if (r.ranked.slice(0, 2).includes(ch)) second++;
      }
    }
    expect(first / total, wrong.slice(0, 20).join(' ')).toBeGreaterThan(0.9);
    expect(second / total).toBeGreaterThan(0.97);
  });

  it('judging a single letter written untidily accepts it nearly always, and does not accept another letter', () => {
    const rnd = seeded(31);
    let accepted = 0, total = 0, mistaken = 0, tried = 0;
    for (const ch of ALPHABET) {
      for (let i = 0; i < 20; i++) {
        total++;
        if (judge(written(ch, rnd), ch).right) accepted++;
        const other = ALPHABET[(ALPHABET.indexOf(ch) + 1 + Math.floor(rnd() * 25)) % 26];
        tried++;
        if (judge(written(ch, rnd), other).right) mistaken++;
      }
    }
    expect(accepted / total).toBeGreaterThan(0.93);
    expect(mistaken / tried).toBeLessThan(0.08);
  });

  it('the strokes of a letter in a different order, or the other way round, are the same letter', () => {
    const rnd = seeded(9);
    for (const ch of ['t', 'f', 'k', 'x', 'i']) {
      const strokes = written(ch, rnd);
      const flipped = strokes.slice().reverse().map((s) => s.slice().reverse());
      expect(readLetter(flipped).ranked[0]).toBe(readLetter(strokes).ranked[0]);
    }
  });

  it('puts the strokes of one letter together and splits a line of writing into letters', () => {
    const rnd = seeded(4);
    const letters = 'bike'.split('');
    let x = 0;
    const strokes: Stroke[] = [];
    for (const ch of letters) {
      strokes.push(...written(ch, rnd, x));
      x += GLYPH_BY_CHAR.get(ch)!.width + WORD_GAP + 14;
    }
    expect(segment(strokes)).toHaveLength(4);
    // the dot of the i and the strokes of the k stay with their letters
    expect(segment(strokes).map((g) => g.length)).toEqual([written('b', rnd).length, 2, 2, 1]);
  });

  it('a word written freehand is judged right, and a wrong letter is pointed out', () => {
    const rnd = seeded(12);
    const write = (word: string): Stroke[] => {
      let x = 0;
      const out: Stroke[] = [];
      for (const ch of word) {
        out.push(...written(ch, rnd, x, 0.6));
        x += GLYPH_BY_CHAR.get(ch)!.width + WORD_GAP + 18;
      }
      return out;
    };
    let right = 0;
    const words = ['kat', 'hond', 'boom', 'vis', 'sun', 'frog', 'tree', 'lamp'];
    for (const w of words) if (judge(write(w), w).right) right++;
    expect(right).toBeGreaterThanOrEqual(7);
    // "kat" asked, "kim" written: the second and third letters are wrong
    const j = judge(write('kim'), 'kat');
    expect(j.right).toBe(false);
    expect(j.marks.map((m) => m.ok)).toEqual([true, false, false]);
    // too few letters
    expect(judge(write('ka'), 'kat').right).toBe(false);
  });
});
