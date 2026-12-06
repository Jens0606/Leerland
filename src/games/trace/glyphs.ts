// How each letter and number is written: its pen strokes, in the order and
// direction a child is taught (plain print, as in Grade 1).
//
// Each stroke is an SVG path on writing lines where the top line is y = 0,
// the middle (dashed) line is y = 50, the line the letters stand on is
// y = 100 and tails hang down to y = 150. A very short stroke is a dot.

export interface Glyph {
  /** the character */
  ch: string;
  /** how wide the character is, in the same units */
  width: number;
  strokes: string[];
}

const G = (ch: string, width: number, ...strokes: string[]): Glyph => ({ ch, width, strokes });

const BOWL = 'A 25 25 0 1 0 50 80'; // from the top right of a round letter, around to the right again

export const GLYPHS: Glyph[] = [
  // ----- small letters -----
  G('a', 50, `M 48 64 ${BOWL} L 50 50 L 50 100`),
  G('b', 50, 'M 0 0 L 0 100 L 0 75 A 25 25 0 0 1 50 75 A 25 25 0 0 1 0 75'),
  G('c', 50, 'M 46 61 A 25 25 0 1 0 46 89'),
  G('d', 50, `M 48 64 ${BOWL} L 50 0 L 50 100`),
  G('e', 50, 'M 1 73 L 49 73 A 25 25 0 1 0 45 91'),
  G('f', 36, 'M 36 8 C 28 -3 12 -1 12 18 L 12 100', 'M 0 50 L 28 50'),
  G('g', 50, `M 48 64 ${BOWL} L 50 50 L 50 126 C 50 152 14 156 5 138`),
  G('h', 46, 'M 0 0 L 0 100 L 0 72 A 23 23 0 0 1 46 72 L 46 100'),
  G('i', 14, 'M 7 50 L 7 100', 'M 7 27 L 7 31'),
  G('j', 28, 'M 24 50 L 24 126 C 24 152 4 154 0 136', 'M 24 27 L 24 31'),
  G('k', 44, 'M 0 0 L 0 100', 'M 40 50 L 2 78 L 42 100'),
  G('l', 14, 'M 7 0 L 7 100'),
  G('m', 76, 'M 0 50 L 0 100 L 0 70 A 19 19 0 0 1 38 70 L 38 100 L 38 70 A 19 19 0 0 1 76 70 L 76 100'),
  G('n', 46, 'M 0 50 L 0 100 L 0 72 A 23 23 0 0 1 46 72 L 46 100'),
  G('o', 50, 'M 25 50 A 25 25 0 0 0 25 100 A 25 25 0 0 0 25 50'),
  G('p', 50, 'M 0 50 L 0 150 L 0 75 A 25 25 0 0 1 50 75 A 25 25 0 0 1 0 75'),
  G('q', 50, `M 48 64 ${BOWL} L 50 50 L 50 150`),
  G('r', 34, 'M 0 50 L 0 100 L 0 70 C 2 54 18 46 34 56'),
  G('s', 40, 'M 37 60 C 32 48 6 46 4 62 C 3 74 37 76 37 88 C 36 104 8 104 2 90'),
  G('t', 36, 'M 14 14 L 14 86 C 14 100 26 102 34 94', 'M 0 50 L 30 50'),
  G('u', 46, 'M 0 50 L 0 78 A 23 23 0 0 0 46 78 L 46 50 L 46 100'),
  G('v', 44, 'M 0 50 L 22 100 L 44 50'),
  G('w', 68, 'M 0 50 L 17 100 L 34 55 L 51 100 L 68 50'),
  G('x', 40, 'M 0 50 L 40 100', 'M 40 50 L 0 100'),
  G('y', 44, 'M 0 50 L 22 100', 'M 44 50 L 4 146'),
  G('z', 40, 'M 0 50 L 40 50 L 0 100 L 40 100'),
  // ----- capital letters -----
  // one stroke up to the point and down again, then the bar across
  G('A', 70, 'M 0 100 L 35 0 L 70 100', 'M 14 62 L 56 62'),
  G('B', 56, 'M 0 0 L 0 100', 'M 0 0 L 28 0 A 24 24 0 0 1 28 48 L 0 48 L 30 48 A 26 26 0 0 1 30 100 L 0 100'),
  G('C', 78, 'M 70 16 A 40 50 0 1 0 70 84'),
  G('D', 64, 'M 0 0 L 0 100', 'M 0 0 L 14 0 A 50 50 0 0 1 14 100 L 0 100'),
  G('E', 50, 'M 0 0 L 0 100', 'M 0 0 L 50 0', 'M 0 50 L 40 50', 'M 0 100 L 50 100'),
  G('F', 48, 'M 0 0 L 0 100', 'M 0 0 L 48 0', 'M 0 50 L 38 50'),
  G('G', 80, 'M 70 16 A 40 50 0 1 0 80 56 L 46 56'),
  G('H', 60, 'M 0 0 L 0 100', 'M 60 0 L 60 100', 'M 0 50 L 60 50'),
  G('I', 30, 'M 15 0 L 15 100', 'M 0 0 L 30 0', 'M 0 100 L 30 100'),
  G('J', 44, 'M 44 0 L 44 72 A 22 28 0 0 1 0 72'),
  G('K', 56, 'M 0 0 L 0 100', 'M 52 0 L 2 56 L 56 100'),
  G('L', 46, 'M 0 0 L 0 100 L 46 100'),
  G('M', 80, 'M 0 0 L 0 100', 'M 0 0 L 40 70 L 80 0 L 80 100'),
  G('N', 60, 'M 0 0 L 0 100', 'M 0 0 L 60 100 L 60 0'),
  G('O', 80, 'M 40 0 A 40 50 0 0 0 40 100 A 40 50 0 0 0 40 0'),
  G('P', 54, 'M 0 0 L 0 100', 'M 0 0 L 28 0 A 26 26 0 0 1 28 52 L 0 52'),
  G('Q', 84, 'M 40 0 A 40 50 0 0 0 40 100 A 40 50 0 0 0 40 0', 'M 50 72 L 84 104'),
  G('R', 58, 'M 0 0 L 0 100', 'M 0 0 L 28 0 A 26 26 0 0 1 28 52 L 0 52 L 56 100'),
  G('S', 60, 'M 55 20 C 48 -4 8 -6 6 24 C 4 48 56 50 56 76 C 56 106 10 106 2 80'),
  G('T', 60, 'M 30 0 L 30 100', 'M 0 0 L 60 0'),
  G('U', 60, 'M 0 0 L 0 70 A 30 30 0 0 0 60 70 L 60 0'),
  G('V', 64, 'M 0 0 L 32 100 L 64 0'),
  G('W', 96, 'M 0 0 L 24 100 L 48 10 L 72 100 L 96 0'),
  G('X', 60, 'M 0 0 L 60 100', 'M 60 0 L 0 100'),
  G('Y', 60, 'M 0 0 L 30 50', 'M 60 0 L 30 50 L 30 100'),
  G('Z', 60, 'M 0 0 L 60 0 L 0 100 L 60 100'),
  // ----- numbers -----
  G('0', 56, 'M 28 0 A 28 50 0 0 0 28 100 A 28 50 0 0 0 28 0'),
  G('1', 30, 'M 4 24 L 26 0 L 26 100'),
  G('2', 56, 'M 4 26 C 6 -6 52 -8 52 26 C 52 46 20 74 2 100 L 56 100'),
  G('3', 54, 'M 4 14 C 14 -6 50 -4 50 24 C 50 40 36 48 22 48 C 40 48 54 58 54 74 C 54 104 12 106 2 84'),
  G('4', 60, 'M 42 0 L 0 68 L 58 68', 'M 42 0 L 42 100'),
  G('5', 54, 'M 8 0 L 6 42 C 20 32 54 34 54 66 C 54 104 14 106 2 86', 'M 8 0 L 50 0'),
  G('6', 54, 'M 46 2 C 18 10 2 42 2 70 A 26 30 0 0 0 54 70 A 26 30 0 0 0 2 70'),
  G('7', 54, 'M 0 0 L 54 0 L 18 100'),
  G('8', 52, 'M 44 18 C 40 -4 8 -4 8 22 C 8 42 46 52 46 76 C 46 106 6 106 6 76 C 6 52 44 42 44 18'),
  G('9', 54, 'M 50 20 A 25 28 0 1 0 52 36 L 52 100'),
];

export const GLYPH_BY_CHAR: ReadonlyMap<string, Glyph> = new Map(GLYPHS.map((g) => [g.ch, g]));

export function glyph(ch: string): Glyph {
  const g = GLYPH_BY_CHAR.get(ch);
  if (!g) throw new Error(`No strokes for "${ch}"`);
  return g;
}

/** Moves every point of a path to the right by `dx` (all the commands used here are absolute). */
export function shiftPath(d: string, dx: number): string {
  const parts = d.match(/[A-Za-z]|-?\d*\.?\d+/g) ?? [];
  const out: string[] = [];
  let cmd = '';
  let i = 0;
  let arg = 0;
  for (const tok of parts) {
    if (/[A-Za-z]/.test(tok)) {
      cmd = tok;
      arg = 0;
      out.push(tok);
      continue;
    }
    const n = Number(tok);
    // x is every second number, except for an arc, where x is the sixth of seven
    const isX = cmd === 'A' ? arg % 7 === 5 : arg % 2 === 0;
    out.push(String(isX ? Math.round((n + dx) * 100) / 100 : n));
    arg++;
    i++;
  }
  return out.join(' ');
}

/** The space left between the letters of a written word. */
export const WORD_GAP = 22;

/** Letters side by side as one piece of writing (the strokes of each in its own order, one letter after the other). */
export function composeWord(text: string): Glyph & { letters: Array<{ ch: string; strokes: number }> } {
  let x = 0;
  const strokes: string[] = [];
  const letters: Array<{ ch: string; strokes: number }> = [];
  for (const ch of text) {
    const g = glyph(ch);
    for (const d of g.strokes) strokes.push(shiftPath(d, x));
    letters.push({ ch, strokes: g.strokes.length });
    x += g.width + WORD_GAP;
  }
  return { ch: text, width: Math.max(0, x - WORD_GAP), strokes, letters };
}
