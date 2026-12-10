// What the handwriting games share: turning a letter, a word or a sentence into
// the lines of a page, and the settings of each step of difficulty.
import { composeCursive, type Composed, type Written } from './glyphs';
import type { BoardLine, BoardMode, BoardOptions } from './board';
import type { SayKey } from '../../i18n';

export interface Step {
  mode: BoardMode;
  /** strength of the faint line under the pen when tracing */
  guide: number;
  startDot: boolean;
  arrow: boolean;
  /** the tolerance of the judging, in page units */
  tol: number;
}

/** Page units across for a letter (so that a single letter is big on the screen). */
export const MIN_WIDTH = 150;

export const ASK: Record<BoardMode, SayKey> = { trace: 'writeTrace', copy: 'writeCopy', memory: 'writeMemory' };

/** Puts writing in the middle of a page that is at least `min` wide. */
export function centred(c: Composed, min = MIN_WIDTH): { strokes: Written[]; width: number } {
  const width = Math.max(min, c.width + 8);
  const dx = (width - c.width) / 2;
  return { width, strokes: c.strokes.map((s) => ({ kind: s.kind, pts: s.pts.map((p) => ({ x: p.x + dx, y: p.y })) })) };
}

/** The widest a line of a sentence may be, in page units: a tablet takes a whole sentence on a line, a phone two lines. */
export const lineWidth = (): number => (typeof window !== 'undefined' && window.innerWidth < 700 ? 480 : 900);

/** Breaks a sentence into lines of writing that fit the page; null when it will not fit in `maxLines`. */
export function sentenceLines(text: string, maxLines = 2): string[] | null {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (line && composeCursive(next).width > lineWidth()) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines.length <= maxLines ? lines : null;
}

/** The options of a page for some writing (one or more lines of it). */
export function pageFor(lines: string[], step: Step, extra: Partial<BoardOptions> = {}): BoardOptions {
  const composed = lines.map((l) => composeCursive(l));
  const width = Math.max(MIN_WIDTH, ...composed.map((c) => c.width + 8));
  const boardLines: BoardLine[] = composed.map((c) => {
    const dx = (width - c.width) / 2;
    return { strokes: c.strokes.map((s) => ({ kind: s.kind, pts: s.pts.map((p) => ({ x: p.x + dx, y: p.y })) })) };
  });
  const multi = boardLines.some((l) => l.strokes.filter((s) => s.kind === 'main').length > 1) || composed.some((c) => c.strokes.length > 1);
  return {
    lines: boardLines,
    width,
    mode: step.mode,
    ruled: true,
    guide: step.guide,
    startDot: step.startDot,
    arrow: step.arrow,
    numbers: multi && lines.join('').length <= 2,
    tol: step.tol,
    peek: step.mode === 'memory',
    ...extra,
  };
}
