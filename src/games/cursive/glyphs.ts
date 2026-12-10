// The joined-up ("cursive") letters, a–z and A–Z, designed for Leerland in the
// plain looped style that South African primary schools teach: every small
// letter starts on the line with a little run-in from the bottom left, ends
// with an exit stroke, and the next letter carries on from that exit, so a
// word is written in one flowing line. o, v, w and b leave from the top (a
// bridge across at the x-height); all the others leave from the line.
// Capital letters stand alone (they are not joined to the letter after them).
//
// The page is the same as everywhere on Letter Island: the top line (where
// the tall letters reach) is y = 0, the dashed middle line y = 50, the line the
// letters stand on y = 100, and tails hang down to y = 150. The letters are
// designed upright (x is the width) and slanted forward by SLANT afterwards.
import { smooth, type Knot, type Pt } from './curve';

/** How far the top of a line leans to the right for every unit of height (0.2 is about 11 degrees). */
export const SLANT = 0.2;
export const BASE_Y = 100;
export const MID_Y = 50;
/** The height at which a bridge from the top of a letter runs. */
const HIGH = 54;

export interface CGlyph {
  ch: string;
  /** how wide the letter is, from where it starts to where its exit ends */
  w: number;
  /** the run-in from the line, up to where the letter itself begins (small letters) */
  entry: Knot[];
  /** the letter, with its exit stroke at the end */
  body: Knot[];
  /** where the exit leaves: from the line, from the top, or nowhere (it does not join) */
  exit: 'low' | 'high' | 'none';
  /** strokes lifted and added afterwards: the dot of an i, the bar of a t */
  marks: Knot[][];
  capital: boolean;
}

const lower = (ch: string, entry: Knot[], body: Knot[], exit: 'low' | 'high' | 'none', marks: Knot[][] = []): CGlyph => ({
  ch, entry, body, exit, marks, capital: false, w: body[body.length - 1][0],
});
const upper = (ch: string, body: Knot[], marks: Knot[][] = []): CGlyph => ({
  ch, entry: [], body, exit: 'none', marks, capital: true, w: Math.max(...[body, ...marks].flat().map((k) => k[0])),
});

/** the run-in most letters start with: from the line to just below where the letter begins */
const RUN: Knot[] = [[0, 100], [9, 90]];
const RUN_TALL: Knot[] = [[0, 100], [10, 76], [20, 40]];

/** the bowl of a, d, g and q, from its top right round to the right side again */
const RUN_OVAL: Knot[] = [[0, 100], [10, 95], [24, 80], [36, 66]];
const sh = (ks: readonly Knot[], dx: number): Knot[] => ks.map(([x, y]) => [x + dx, y] as Knot);
const BOWL: Knot[] = [[30, 51], [19, 50], [9, 58], [4, 74], [8, 91], [19, 99], [31, 95], [38, 82], [41, 62]];

export const GLYPHS: CGlyph[] = [
  // ----- small letters -----
  lower('a', RUN_OVAL, [[45, 58], ...sh(BOWL, 10), [53, 51], [55, 53], [55, 75], [55, 93], [60, 99], [68, 100]], 'low'),
  lower('b', [...RUN_TALL, [27, 12]], [[30, 2], [26, 0], [20, 8], [20, 30], [22, 62], [24, 99], [36, 98], [46, 84], [45, 64], [37, 53], [44, 51], [54, 54]], 'high'),
  lower('c', [[0, 100], [10, 95], [24, 82], [36, 70]], [[43, 60], [39, 52], [29, 50], [19, 57], [14, 74], [19, 91], [29, 99], [41, 98], [47, 99], [54, 100]], 'low'),
  lower('d', RUN_OVAL, [[45, 58], ...sh(BOWL, 10), [53, 38], [55, 12], [57, 1], [60, 3], [60, 30], [60, 70], [60, 93], [65, 99], [73, 100]], 'low'),
  lower('e', [[0, 100], [8, 88], [16, 70]], [[22, 56], [27, 50], [26, 46], [19, 49], [14, 60], [12, 78], [15, 92], [24, 99], [32, 98], [38, 99], [45, 100]], 'low'),
  lower('f', [[0, 100], [12, 66], [24, 28]], [[30, 6], [26, 0], [19, 6], [21, 40], [24, 80], [24, 120], [19, 142], [9, 150], [1, 142], [7, 128], [22, 112], [34, 101], [44, 100]], 'low', [[[8, 52], [38, 52]]]),
  lower('g', RUN_OVAL, [[45, 58], ...sh(BOWL, 10), [53, 51], [55, 53], [56, 80], [56, 112], [51, 138], [37, 150], [23, 144], [24, 130], [37, 118], [51, 107], [61, 101], [68, 100]], 'low'),
  lower('h', [...RUN_TALL, [27, 12]], [[30, 2], [26, 0], [20, 8], [20, 30], [21, 70], [21, 98], [21, 82], [24, 64], [33, 52], [43, 54], [47, 66], [47, 88], [50, 98], [58, 100]], 'low'),
  lower('i', [[0, 100], [8, 86]], [[14, 54], [15, 52], [17, 56], [17, 82], [18, 94], [23, 99], [30, 100]], 'low', [[[15, 28], [16, 28]]]),
  lower('j', [[0, 100], [8, 86]], [[14, 54], [15, 52], [17, 56], [18, 92], [18, 120], [14, 142], [4, 150], [-3, 142], [3, 128], [18, 112], [30, 100]], 'low', [[[15, 28], [16, 28]]]),
  lower('k', [...RUN_TALL, [27, 12]], [[30, 2], [26, 0], [20, 8], [20, 30], [21, 70], [21, 99], [21, 84], [26, 70], [36, 57], [42, 52], [43, 58], [34, 66], [26, 74], [31, 87], [41, 98], [50, 100]], 'low'),
  lower('l', [...RUN_TALL, [27, 12]], [[30, 2], [26, 0], [20, 8], [20, 30], [21, 72], [22, 94], [27, 99], [36, 100]], 'low'),
  lower('m', [...RUN, [12, 68]], [[14, 52], [15, 56], [16, 97], [16, 84], [19, 62], [27, 52], [34, 56], [35, 84], [35, 97], [35, 84], [38, 62], [46, 52], [53, 56], [54, 84], [55, 94], [60, 99], [68, 100]], 'low'),
  lower('n', [...RUN, [12, 68]], [[14, 52], [15, 56], [16, 97], [16, 84], [19, 62], [27, 52], [35, 56], [36, 84], [37, 94], [42, 99], [50, 100]], 'low'),
  lower('o', [[0, 100], [10, 95], [22, 84]], [[34, 60], [30, 52], [22, 51], [14, 60], [11, 76], [15, 92], [25, 99], [37, 96], [43, 82], [43, 66], [38, 55], [45, 51], [55, 53], [63, HIGH]], 'high'),
  lower('p', [...RUN, [13, 70]], [[16, 52], [17, 56], [17, 100], [17, 148], [17, 120], [18, 84], [22, 62], [34, 52], [46, 62], [47, 80], [40, 94], [29, 98], [38, 100], [46, 100]], 'low'),
  lower('q', RUN_OVAL, [[45, 58], ...sh(BOWL, 10), [53, 51], [55, 53], [56, 90], [56, 140], [60, 149], [68, 147]], 'none'),
  lower('r', [...RUN, [12, 68]], [[14, 52], [15, 56], [16, 97], [16, 84], [19, 66], [26, 55], [34, 52], [43, 54], [52, HIGH]], 'high'),
  lower('s', [...RUN, [16, 64]], [[24, 52], [29, 51], [32, 55], [27, 68], [21, 78], [20, 90], [28, 98], [38, 100], [46, 100]], 'low'),
  lower('t', [[0, 100], [8, 84], [14, 52]], [[18, 24], [20, 18], [22, 24], [22, 70], [23, 92], [28, 99], [37, 100]], 'low', [[[6, 52], [36, 52]]]),
  lower('u', [...RUN, [12, 66]], [[14, 52], [15, 56], [16, 80], [19, 94], [26, 100], [33, 94], [37, 76], [38, 58], [39, 52], [41, 55], [41, 80], [42, 94], [47, 99], [55, 100]], 'low'),
  lower('v', [...RUN, [12, 66]], [[14, 52], [15, 56], [18, 80], [24, 98], [30, 90], [36, 68], [40, 54], [47, 51], [55, 53], [62, HIGH]], 'high'),
  lower('w', [...RUN, [12, 66]], [[14, 52], [15, 56], [19, 86], [24, 99], [29, 90], [32, 64], [34, 54], [36, 62], [39, 88], [44, 99], [49, 90], [53, 66], [56, 53], [63, 51], [71, HIGH]], 'high'),
  lower('x', [...RUN, [14, 64]], [[16, 52], [21, 62], [30, 82], [38, 98], [43, 99], [51, 100]], 'low', [[[40, 52], [26, 76], [12, 100]]]),
  lower('y', [...RUN, [12, 66]], [[14, 52], [15, 56], [16, 80], [19, 94], [26, 100], [33, 94], [37, 76], [39, 54], [40, 80], [40, 104], [37, 132], [27, 148], [13, 148], [9, 138], [17, 126], [31, 113], [45, 101], [53, 100]], 'low'),
  lower('z', [...RUN, [14, 66]], [[17, 52], [27, 50], [39, 52], [30, 68], [18, 86], [14, 98], [22, 101], [34, 98], [41, 99], [48, 100]], 'low'),
  // ----- capital letters: one flowing line (a second short stroke where the pen has to lift) -----
  upper('A', [[58, 24], [44, 4], [26, 2], [10, 18], [4, 48], [10, 80], [26, 98], [42, 92], [54, 62], [58, 28], [60, 3], [61, 40], [61, 92], [66, 99], [75, 100]]),
  upper('B', [[8, 0], [7, 50], [6, 100], [8, 70], [10, 8], [30, 0], [46, 8], [48, 26], [36, 42], [14, 48], [36, 50], [54, 62], [54, 86], [40, 99], [18, 100], [8, 92]]),
  upper('C', [[56, 14], [42, 2], [22, 4], [8, 26], [5, 60], [16, 90], [36, 100], [54, 92]]),
  upper('D', [[8, 0], [7, 50], [6, 100], [8, 60], [10, 8], [36, 6], [58, 30], [60, 66], [44, 94], [14, 100]]),
  upper('E', [[48, 16], [38, 3], [22, 3], [14, 14], [24, 28], [38, 34], [20, 40], [10, 52], [10, 76], [22, 96], [40, 100], [54, 90]]),
  upper('F', [[54, 12], [44, 1], [30, 2], [22, 18], [20, 50], [18, 98], [14, 100]], [[[4, 46], [44, 46]]]),
  upper('G', [[56, 14], [42, 2], [22, 4], [8, 26], [5, 60], [16, 90], [36, 100], [54, 90], [60, 66], [60, 58], [42, 58]]),
  upper('H', [[8, 0], [8, 50], [8, 100]], [[[54, 0], [54, 50], [54, 100]], [[8, 50], [30, 50], [54, 50]]]),
  upper('I', [[34, 6], [24, 0], [16, 8], [18, 50], [20, 92], [24, 100]]),
  upper('J', [[36, 4], [26, 0], [20, 10], [24, 50], [26, 100], [22, 130], [12, 146], [0, 140], [6, 126], [20, 112], [40, 100]]),
  upper('K', [[8, 0], [8, 50], [8, 100]], [[[50, 2], [30, 30], [10, 56], [30, 78], [54, 100]]]),
  upper('L', [[30, 10], [20, 1], [12, 10], [14, 50], [16, 96], [30, 100], [50, 100]]),
  upper('M', [[6, 100], [8, 60], [12, 10], [20, 2], [26, 30], [32, 70], [38, 30], [46, 2], [54, 10], [56, 60], [58, 98], [64, 100]]),
  upper('N', [[6, 100], [8, 50], [10, 4], [26, 40], [42, 80], [50, 96], [52, 60], [54, 4], [60, 0]]),
  upper('O', [[40, 4], [20, 6], [6, 30], [6, 70], [20, 96], [42, 96], [54, 70], [54, 30], [42, 8], [34, 6]]),
  upper('P', [[8, 0], [8, 50], [8, 100], [9, 60], [12, 6], [34, 2], [50, 14], [48, 34], [32, 46], [12, 48]]),
  upper('Q', [[40, 4], [20, 6], [6, 30], [6, 70], [20, 96], [42, 96], [54, 70], [54, 30], [42, 8], [34, 6]], [[[34, 76], [58, 100]]]),
  upper('R', [[8, 0], [8, 50], [8, 100], [9, 60], [12, 6], [34, 2], [50, 14], [48, 34], [32, 46], [14, 50], [30, 56], [42, 74], [52, 100]]),
  upper('S', [[46, 14], [32, 2], [14, 6], [12, 26], [30, 42], [46, 58], [46, 82], [30, 98], [10, 94], [4, 80]]),
  upper('T', [[6, 12], [18, 2], [34, 0], [52, 4]], [[[30, 2], [30, 50], [30, 98]]]),
  upper('U', [[6, 2], [8, 50], [14, 90], [26, 100], [40, 90], [48, 50], [50, 2], [52, 50], [52, 98], [58, 100]]),
  upper('V', [[4, 2], [14, 50], [30, 100], [44, 50], [56, 2], [60, 0]]),
  upper('W', [[4, 2], [14, 50], [22, 100], [34, 50], [40, 6], [48, 50], [58, 100], [70, 50], [78, 2]]),
  upper('X', [[6, 4], [30, 50], [56, 100]], [[[56, 4], [30, 50], [6, 100]]]),
  upper('Y', [[6, 2], [18, 40], [30, 64], [42, 40], [54, 2]], [[[30, 64], [30, 110], [26, 140], [14, 148], [4, 138]]]),
  upper('Z', [[8, 6], [26, 2], [48, 4], [36, 30], [16, 66], [8, 92], [24, 100], [46, 96]]),
];

const BY_CHAR: ReadonlyMap<string, CGlyph> = new Map(GLYPHS.map((g) => [g.ch, g]));
export const CURSIVE_LOWER = 'abcdefghijklmnopqrstuvwxyz'.split('');
export const CURSIVE_UPPER = CURSIVE_LOWER.map((c) => c.toUpperCase());

export function cursiveGlyph(ch: string): CGlyph {
  const g = BY_CHAR.get(ch);
  if (!g) throw new Error(`No cursive letter for "${ch}"`);
  return g;
}

export type StrokeKind = 'main' | 'mark' | 'dot';

export interface Written {
  kind: StrokeKind;
  pts: Pt[];
}

export interface Composed {
  /** the strokes in the order they are written: each joined run first, a word's dots and bars after it */
  strokes: Written[];
  /** width needed, in page units (a little room at both sides included) */
  width: number;
  /** the letter or word each stroke belongs to, for the numbering */
  text: string;
}

const PAD = 16;
const SPACE = 44;
const AFTER_CAPITAL = 8;

const lean = (p: Pt): Pt => ({ x: p.x + (BASE_Y - p.y) * SLANT, y: p.y });
const shift = (ks: readonly Knot[], dx: number): Knot[] => ks.map(([x, y]) => [x + dx, y] as Knot);

/**
 * Writes a letter, a word or a short sentence (letters, spaces and a full stop). The small letters of a
 * word are joined into one line; a capital letter stands alone.
 */
export function composeCursive(text: string): Composed {
  const mains: Array<{ kind: StrokeKind; knots: Knot[] }> = [];
  /** dots and bars of the word being written, added when the word is done */
  let pending: Array<{ kind: StrokeKind; knots: Knot[] }> = [];
  const flush = () => {
    mains.push(...pending);
    pending = [];
  };
  let x = 0;
  let run: Knot[] | null = null;
  let last: CGlyph | null = null;
  const endRun = () => {
    if (run) mains.push({ kind: 'main', knots: run });
    run = null;
    last = null;
  };
  const dotKind = (ks: Knot[]): StrokeKind => (ks.length <= 2 && Math.hypot(ks[1][0] - ks[0][0], ks[1][1] - ks[0][1]) < 3 ? 'dot' : 'mark');
  for (const ch of text) {
    if (ch === ' ') {
      endRun();
      flush();
      x += SPACE;
      continue;
    }
    if (ch === '.') {
      endRun();
      flush();
      x += 6;
      mains.push({ kind: 'dot', knots: [[x, 98], [x + 0.5, 99]] });
      x += 14;
      continue;
    }
    const g = cursiveGlyph(ch);
    if (g.capital) {
      endRun();
      flush();
      mains.push({ kind: 'main', knots: shift(g.body, x) });
      for (const m of g.marks) mains.push({ kind: dotKind(m), knots: shift(m, x) });
      x += g.w + AFTER_CAPITAL;
      continue;
    }
    const joined = run !== null && last !== null && last.exit !== 'none';
    const entry = joined && last!.exit === 'high' ? ([[0, HIGH]] as Knot[]) : g.entry;
    const knots = [...entry, ...g.body];
    const placed = shift(knots, x);
    if (joined) run = [...run!, ...placed.slice(1)];
    else {
      endRun();
      run = placed;
    }
    for (const m of g.marks) pending.push({ kind: dotKind(m), knots: shift(m, x) });
    last = g;
    x += g.w;
    if (g.exit === 'none') endRun();
  }
  endRun();
  flush();
  const strokes: Written[] = mains.map((m) => ({ kind: m.kind, pts: m.kind === 'dot' ? dotPoints(m.knots) : smooth(m.knots).map(lean) }));
  const all = strokes.flatMap((s) => s.pts);
  const minX = Math.min(...all.map((p) => p.x));
  const maxX = Math.max(...all.map((p) => p.x));
  const dx = PAD - minX;
  for (const s of strokes) s.pts = s.pts.map((p) => ({ x: p.x + dx, y: p.y }));
  return { strokes, width: Math.round(maxX - minX + 2 * PAD), text };
}

function dotPoints(knots: Knot[]): Pt[] {
  return knots.map(([x, y]) => lean({ x, y }));
}
