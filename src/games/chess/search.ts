// The thinking of the bot: a value for a position (material and where the
// pieces stand), and an alpha-beta search with quiescence, move ordering, a
// small transposition table and a time limit. The search can be run in one go
// (in a Web Worker) or one first move at a time (when no worker can be started,
// so that the screen never freezes). Nothing here touches the screen.
import { BISHOP, F_CAPTURE, F_EP, KING, KNIGHT, PAWN, Position, QUEEN, ROOK, VALUE, WHITE, movePromo, moveFlags, moveFrom, moveTo, type Move } from './engine';

// ----- the value of a position -----

// Where the pieces like to stand (from white's side, rank 8 at the top).
// These are the well-known "simplified evaluation" tables.
const PST: Record<number, number[]> = {
  [PAWN]: [
    0, 0, 0, 0, 0, 0, 0, 0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
    5, 5, 10, 25, 25, 10, 5, 5,
    0, 0, 0, 20, 20, 0, 0, 0,
    5, -5, -10, 0, 0, -10, -5, 5,
    5, 10, 10, -20, -20, 10, 10, 5,
    0, 0, 0, 0, 0, 0, 0, 0,
  ],
  [KNIGHT]: [
    -50, -40, -30, -30, -30, -30, -40, -50,
    -40, -20, 0, 0, 0, 0, -20, -40,
    -30, 0, 10, 15, 15, 10, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30,
    -30, 5, 10, 15, 15, 10, 5, -30,
    -40, -20, 0, 5, 5, 0, -20, -40,
    -50, -40, -30, -30, -30, -30, -40, -50,
  ],
  [BISHOP]: [
    -20, -10, -10, -10, -10, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10,
    -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10,
    -20, -10, -10, -10, -10, -10, -10, -20,
  ],
  [ROOK]: [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, 10, 10, 10, 10, 5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    0, 0, 0, 5, 5, 0, 0, 0,
  ],
  [QUEEN]: [
    -20, -10, -10, -5, -5, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5,
    -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10,
    -20, -10, -10, -5, -5, -10, -10, -20,
  ],
  [KING]: [
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20,
    -10, -20, -20, -20, -20, -20, -20, -10,
    20, 20, 0, 0, 0, 0, 20, 20,
    20, 30, 10, 0, 0, 10, 30, 20,
  ],
};
const KING_END = [
  -50, -40, -30, -20, -20, -30, -40, -50,
  -30, -20, -10, 0, 0, -10, -20, -30,
  -30, -10, 20, 30, 30, 20, -10, -30,
  -30, -10, 30, 40, 40, 30, -10, -30,
  -30, -10, 30, 40, 40, 30, -10, -30,
  -30, -10, 20, 30, 30, 20, -10, -30,
  -30, -30, 0, 0, 0, 0, -30, -30,
  -50, -30, -30, -30, -30, -30, -30, -50,
];

/** Where a piece of this kind stands on a table: white reads it from the top, black from the bottom. */
const tableIndex = (sq: number, white: boolean): number => (white ? (7 - (sq >> 4)) * 8 + (sq & 7) : (sq >> 4) * 8 + (sq & 7));

/** The value of a position in hundredths of a pawn, for the side to move. */
export function evaluate(pos: Position, usePst = true): number {
  const b = pos.board;
  let score = 0;
  let nonPawn = 0;
  let bishopsW = 0;
  let bishopsB = 0;
  for (let sq = 0; sq < 128; sq++) {
    if (sq & 0x88) {
      sq += 7;
      continue;
    }
    const pc = b[sq];
    if (!pc) continue;
    const type = pc > 0 ? pc : -pc;
    if (type !== PAWN && type !== KING) nonPawn += VALUE[type];
  }
  const endgame = nonPawn <= 2600;
  for (let sq = 0; sq < 128; sq++) {
    if (sq & 0x88) {
      sq += 7;
      continue;
    }
    const pc = b[sq];
    if (!pc) continue;
    const white = pc > 0;
    const type = white ? pc : -pc;
    let v = VALUE[type];
    if (usePst) v += type === KING && endgame ? KING_END[tableIndex(sq, white)] : PST[type][tableIndex(sq, white)];
    if (type === BISHOP) {
      if (white) bishopsW++;
      else bishopsB++;
    }
    score += white ? v : -v;
  }
  if (bishopsW >= 2) score += 30;
  if (bishopsB >= 2) score -= 30;
  return pos.turn === WHITE ? score : -score;
}

// ----- the search -----

export const MATE = 30000;
const INF = 32000;
const MAX_PLY = 64;

export interface SearchOptions {
  /** the deepest the search goes (in moves of one side) */
  maxDepth: number;
  /** the time it may take, in milliseconds */
  ms: number;
  /** stop after this many positions (the tests use this to be steady); 0 for no limit */
  maxNodes?: number;
  /** look at captures to the end, so that a trade is not stopped halfway */
  quiesce: boolean;
  /** use the tables of good squares */
  pst: boolean;
  /** work out the value of every first move exactly (needed to pick a mistake) */
  exact: boolean;
}

export interface SearchResult {
  move: Move;
  score: number;
  depth: number;
  nodes: number;
  /** every first move with its value from the last full depth */
  roots: Array<{ move: Move; score: number }>;
}

const TT_SIZE = 1 << 17;

const mvvLva = (pos: Position, m: Move): number => {
  const flags = moveFlags(m);
  let s = 0;
  if (flags & F_CAPTURE) {
    const victim = flags & F_EP ? PAWN : Math.abs(pos.board[moveTo(m)]);
    s = 10000 + victim * 100 - Math.abs(pos.board[moveFrom(m)]);
  }
  if (movePromo(m)) s += 9000 + movePromo(m);
  return s;
};

export class Searcher {
  private nodes = 0;
  private aborted = false;
  private deadline: number;
  private killers = new Int32Array(MAX_PLY * 2);
  private history = new Int32Array(2 * 128 * 128);
  private ttKey = new Int32Array(TT_SIZE);
  private ttCheck = new Int32Array(TT_SIZE);
  private ttMove = new Int32Array(TT_SIZE);
  private ttScore = new Int16Array(TT_SIZE);
  private ttInfo = new Int8Array(TT_SIZE); // depth * 4 + flag (1 exact, 2 lower, 3 upper); 0 empty
  private depth = 0;
  private idx = 0;
  private roots: Array<{ move: Move; score: number }> = [];
  private done = false;
  private last: SearchResult | null = null;
  private current: Array<{ move: Move; score: number }> = [];
  private alpha = -INF;
  private startedDepth = false;

  constructor(private pos: Position, private o: SearchOptions) {
    this.deadline = Date.now() + o.ms;
    const legal = pos.legalMoves();
    this.roots = legal.map((move) => ({ move, score: 0 }));
    if (legal.length === 0) this.done = true;
    if (legal.length === 1) this.done = true;
    if (legal.length) this.last = { move: legal[0], score: 0, depth: 0, nodes: 0, roots: this.roots };
  }

  get finished(): boolean {
    return this.done;
  }

  /**
   * Works on the search. With `slice` set, stops after the first move of a depth that was done when the time
   * of the slice is up (so a caller can let the screen breathe between calls). Returns true when the search is over.
   */
  iterate(slice = Infinity): boolean {
    const until = Date.now() + slice;
    while (!this.done) {
      if (!this.startedDepth) {
        this.depth++;
        this.idx = 0;
        this.current = [];
        this.alpha = -INF;
        this.startedDepth = true;
        // the best move of the depth before is tried first
        if (this.last && this.last.depth > 0) {
          const best = this.last.move;
          this.roots.sort((a, b) => (b.move === best ? 1 : 0) - (a.move === best ? 1 : 0) || b.score - a.score);
        } else this.roots.sort((a, b) => mvvLva(this.pos, b.move) - mvvLva(this.pos, a.move));
      }
      const r = this.roots[this.idx];
      const pos = this.pos;
      pos.make(r.move);
      const full = this.o.exact || this.idx === 0;
      let score = -this.search(this.depth - 1, full ? -INF : -this.alpha - 1, full ? INF : -this.alpha, 1);
      // (a move that beat the best one is looked at again with the full window)
      if (!full && score > this.alpha && !this.aborted) score = -this.search(this.depth - 1, -INF, -this.alpha, 1);
      pos.unmake();
      if (this.aborted && this.depth > 1) {
        // a depth that was not finished is dropped, but a move that was found better than the earlier best is kept
        this.finish();
        return true;
      }
      this.current.push({ move: r.move, score });
      if (score > this.alpha) this.alpha = score;
      this.idx++;
      if (this.idx >= this.roots.length) {
        this.completeDepth();
        if (this.done) return true;
      }
      if (Date.now() >= until && this.startedDepth) return false;
    }
    return true;
  }

  private completeDepth(): void {
    const sorted = this.current.slice().sort((a, b) => b.score - a.score);
    this.last = { move: sorted[0].move, score: sorted[0].score, depth: this.depth, nodes: this.nodes, roots: sorted };
    this.roots = sorted.map((x) => ({ ...x }));
    this.startedDepth = false;
    const mated = Math.abs(sorted[0].score) > MATE - 100;
    if (this.depth >= this.o.maxDepth || Date.now() >= this.deadline || mated || (this.o.maxNodes && this.nodes >= this.o.maxNodes)) this.done = true;
  }

  private finish(): void {
    this.done = true;
  }

  result(): SearchResult {
    this.done = true;
    return this.last ?? { move: 0, score: 0, depth: 0, nodes: this.nodes, roots: [] };
  }

  /** Runs the whole search. */
  run(): SearchResult {
    this.iterate();
    return this.result();
  }

  private stop(): boolean {
    if (this.aborted) return true;
    if ((this.nodes & 1023) === 0 && (Date.now() > this.deadline || (this.o.maxNodes && this.nodes > this.o.maxNodes))) {
      // (the first depths are always finished)
      if (this.depth > 1) this.aborted = true;
    }
    return this.aborted;
  }

  private search(depth: number, alpha: number, beta: number, ply: number): number {
    const pos = this.pos;
    this.nodes++;
    if (this.stop()) return 0;
    if (pos.repeated(2) || pos.halfmove >= 100) return 0;
    const inCheck = pos.inCheck();
    if (inCheck && ply < MAX_PLY - 8) depth++;
    if (depth <= 0) return this.o.quiesce ? this.quiesce(alpha, beta, ply) : evaluate(pos, this.o.pst);
    if (ply >= MAX_PLY - 2) return evaluate(pos, this.o.pst);

    const origAlpha = alpha;
    const slot = pos.h1 & (TT_SIZE - 1);
    let ttMove = 0;
    if (this.ttInfo[slot] !== 0 && this.ttKey[slot] === pos.h1 && this.ttCheck[slot] === pos.h2) {
      const info = this.ttInfo[slot];
      ttMove = this.ttMove[slot];
      if (info >> 2 >= depth) {
        let s = this.ttScore[slot];
        if (s > MATE - 200) s -= ply;
        else if (s < -MATE + 200) s += ply;
        const flag = info & 3;
        if (flag === 1) return s;
        if (flag === 2 && s > alpha) alpha = s;
        else if (flag === 3 && s < beta) beta = s;
        if (alpha >= beta) return s;
      }
    }

    const moves = pos.generate();
    const scores = new Array<number>(moves.length);
    const side = pos.turn === WHITE ? 0 : 1;
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      let s = mvvLva(pos, m);
      if (m === ttMove) s = 1_000_000;
      else if (s === 0) {
        if (m === this.killers[ply * 2]) s = 8000;
        else if (m === this.killers[ply * 2 + 1]) s = 7000;
        else s = this.history[side * 16384 + moveFrom(m) * 128 + moveTo(m)];
      }
      scores[i] = s;
    }
    let best = -INF;
    let bestMove = 0;
    let legal = 0;
    const us = pos.turn;
    for (let i = 0; i < moves.length; i++) {
      // pick the best that is left
      let k = i;
      for (let j = i + 1; j < moves.length; j++) if (scores[j] > scores[k]) k = j;
      if (k !== i) {
        [moves[i], moves[k]] = [moves[k], moves[i]];
        [scores[i], scores[k]] = [scores[k], scores[i]];
      }
      const m = moves[i];
      pos.make(m);
      const king = pos.kings[us === WHITE ? 0 : 1];
      if (king >= 0 && pos.attacked(king, pos.turn)) {
        pos.unmake();
        continue;
      }
      legal++;
      const score = -this.search(depth - 1, -beta, -alpha, ply + 1);
      pos.unmake();
      if (this.aborted) return 0;
      if (score > best) {
        best = score;
        bestMove = m;
        if (score > alpha) alpha = score;
        if (alpha >= beta) {
          if (!(moveFlags(m) & F_CAPTURE)) {
            if (this.killers[ply * 2] !== m) {
              this.killers[ply * 2 + 1] = this.killers[ply * 2];
              this.killers[ply * 2] = m;
            }
            this.history[side * 16384 + moveFrom(m) * 128 + moveTo(m)] += depth * depth;
          }
          break;
        }
      }
    }
    if (legal === 0) return inCheck ? -MATE + ply : 0;
    const flag = best <= origAlpha ? 3 : best >= beta ? 2 : 1;
    let stored = best;
    if (stored > MATE - 200) stored += ply;
    else if (stored < -MATE + 200) stored -= ply;
    if (depth < 31) {
      this.ttKey[slot] = pos.h1;
      this.ttCheck[slot] = pos.h2;
      this.ttMove[slot] = bestMove;
      this.ttScore[slot] = stored;
      this.ttInfo[slot] = depth * 4 + flag;
    }
    return best;
  }

  private quiesce(alpha: number, beta: number, ply: number): number {
    const pos = this.pos;
    this.nodes++;
    if (this.stop()) return 0;
    const stand = evaluate(pos, this.o.pst);
    if (stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    if (ply >= MAX_PLY - 2) return stand;
    const moves = pos.generate(true);
    const scores = moves.map((m) => mvvLva(pos, m));
    const us = pos.turn;
    for (let i = 0; i < moves.length; i++) {
      let k = i;
      for (let j = i + 1; j < moves.length; j++) if (scores[j] > scores[k]) k = j;
      if (k !== i) {
        [moves[i], moves[k]] = [moves[k], moves[i]];
        [scores[i], scores[k]] = [scores[k], scores[i]];
      }
      const m = moves[i];
      // (a capture that cannot make up the gap, even with a free pawn on top, is left)
      const gain = moveFlags(m) & F_CAPTURE ? VALUE[moveFlags(m) & F_EP ? PAWN : Math.abs(pos.board[moveTo(m)])] : 0;
      if (stand + gain + 200 + (movePromo(m) ? 800 : 0) < alpha) continue;
      pos.make(m);
      const king = pos.kings[us === WHITE ? 0 : 1];
      if (king >= 0 && pos.attacked(king, pos.turn)) {
        pos.unmake();
        continue;
      }
      const score = -this.quiesce(-beta, -alpha, ply + 1);
      pos.unmake();
      if (this.aborted) return 0;
      if (score >= beta) return score;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }
}

/** Finds a forced mate in at most `n` moves for the side to move; returns the first moves that do it (an empty list when there is none). */
export function mateMoves(pos: Position, n: number): Move[] {
  const out: Move[] = [];
  for (const m of pos.legalMoves()) {
    pos.make(m);
    if (forcedMate(pos, n - 1)) out.push(m);
    pos.unmake();
  }
  return out;
}

/** After our move: does the side to move get mated within `n` more moves of ours? */
function forcedMate(pos: Position, n: number): boolean {
  const moves = pos.legalMoves();
  if (moves.length === 0) return pos.inCheck();
  if (n <= 0) return false;
  for (const reply of moves) {
    pos.make(reply);
    let found = false;
    for (const m of pos.legalMoves()) {
      pos.make(m);
      const ok = forcedMate(pos, n - 1);
      pos.unmake();
      if (ok) {
        found = true;
        break;
      }
    }
    pos.unmake();
    if (!found) return false;
  }
  return true;
}

/** The smallest n (up to `max`) for which the side to move can force mate in n moves; 0 when it cannot. */
export function mateIn(pos: Position, max: number): number {
  for (let n = 1; n <= max; n++) if (mateMoves(pos, n).length) return n;
  return 0;
}
