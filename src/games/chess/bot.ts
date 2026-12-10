// The eight bots: from a sleepy one that moves almost at random to an owl that
// thinks several moves ahead. A level is a recipe: how deep to look, whether to
// finish captures, how long to think at most, and how often to make a small
// deliberate mistake.
import { F_CAPTURE, Position, VALUE, moveFlags, moveFrom, moveTo, uci, type Move } from './engine';
import { Searcher, type SearchOptions } from './search';

export type Rnd = () => number;

export interface BotLevel {
  n: number;
  /** how many moves ahead (0: no looking ahead at all) */
  depth: number;
  quiesce: boolean;
  pst: boolean;
  /** most thinking time in milliseconds */
  ms: number;
  /** how often a move is picked that is a little worse than the best */
  mistake: number;
  /** how much worse (in hundredths of a pawn) such a move may be */
  margin: number;
}

export const BOT_LEVELS: BotLevel[] = [
  { n: 1, depth: 0, quiesce: false, pst: false, ms: 300, mistake: 1, margin: 0 },
  { n: 2, depth: 1, quiesce: false, pst: false, ms: 300, mistake: 0.35, margin: 400 },
  { n: 3, depth: 2, quiesce: false, pst: true, ms: 400, mistake: 0.22, margin: 300 },
  { n: 4, depth: 2, quiesce: true, pst: true, ms: 500, mistake: 0.12, margin: 250 },
  { n: 5, depth: 3, quiesce: true, pst: true, ms: 700, mistake: 0.07, margin: 200 },
  { n: 6, depth: 4, quiesce: true, pst: true, ms: 1000, mistake: 0.03, margin: 120 },
  { n: 7, depth: 4, quiesce: true, pst: true, ms: 1200, mistake: 0.01, margin: 80 },
  { n: 8, depth: 10, quiesce: true, pst: true, ms: 2000, mistake: 0, margin: 0 },
];

export interface Tuning {
  /** a steady limit on the positions looked at, in place of time (for the tests) */
  maxNodes?: number;
  /** shortens (or lengthens) the time */
  timeScale?: number;
}

export function levelOf(n: number): BotLevel {
  return BOT_LEVELS[Math.max(1, Math.min(8, Math.round(n))) - 1];
}

/** A position after a list of moves ("e2e4", ...) from a start position, so that repetitions can be seen. */
export function positionAfter(startFen: string, moves: string[]): Position {
  const pos = Position.fromFen(startFen);
  for (const text of moves) {
    const m = pos.parseUci(text);
    if (m === undefined) break;
    pos.make(m);
  }
  return pos;
}

/** A capture of a piece that is not guarded, or of one worth more than the capturer. */
function goodCapture(pos: Position, m: Move): boolean {
  if (!(moveFlags(m) & F_CAPTURE)) return false;
  const victim = Math.abs(pos.board[moveTo(m)]) || 1;
  const attacker = Math.abs(pos.board[moveFrom(m)]);
  pos.make(m);
  const guarded = pos.attacked(moveTo(m), pos.turn);
  pos.unmake();
  return !guarded || VALUE[victim] >= VALUE[attacker] + 150;
}

/** Level 1: any legal move, but a piece left hanging is usually taken. */
function randomMove(pos: Position, rnd: Rnd): Move {
  const moves = pos.legalMoves();
  const good = moves.filter((m) => goodCapture(pos, m));
  if (good.length && rnd() < 0.7) return good[Math.floor(rnd() * good.length)];
  return moves[Math.floor(rnd() * moves.length)];
}

export interface Thinking {
  /** works a little (about `slice` ms); true when the bot has made up its mind */
  step(slice: number): boolean;
  /** the chosen move (once step has said it is done) */
  move(): Move;
}

/** Starts thinking about a move for a level. */
export function think(pos: Position, level: number, rnd: Rnd = Math.random, tune: Tuning = {}): Thinking {
  const lv = levelOf(level);
  if (lv.depth === 0) {
    const m = randomMove(pos, rnd);
    return { step: () => true, move: () => m };
  }
  const opts: SearchOptions = {
    maxDepth: lv.depth,
    ms: Math.round(lv.ms * (tune.timeScale ?? 1)),
    maxNodes: tune.maxNodes,
    quiesce: lv.quiesce,
    pst: lv.pst,
    exact: lv.mistake > 0,
  };
  const s = new Searcher(pos.clone(), opts);
  let chosen: Move | undefined;
  const pick = (): Move => {
    const r = s.result();
    if (!r.roots.length) return r.move;
    let m = r.move;
    if (lv.mistake > 0 && rnd() < lv.mistake) {
      const best = r.roots[0].score;
      const near = r.roots.filter((x) => x.score >= best - lv.margin && x.move !== r.move);
      if (near.length) m = near[Math.floor(rnd() * near.length)].move;
    }
    return m;
  };
  return {
    step: (slice) => {
      const done = s.iterate(slice);
      if (done) chosen ??= pick();
      return done;
    },
    move: () => (chosen ??= pick()),
  };
}

/** Thinks in one go and gives the move. */
export function chooseMove(pos: Position, level: number, rnd: Rnd = Math.random, tune: Tuning = {}): Move {
  const t = think(pos, level, rnd, tune);
  while (!t.step(Infinity));
  return t.move();
}

export { uci };
