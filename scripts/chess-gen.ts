// Composes chess puzzles with our own engine (run: npx vite-node scripts/chess-gen.ts [seed]).
// Positions come from games the bots play against each other; each candidate is
// proved by the solver (mate in 1 or 2) or by search (a tactic that wins material),
// sorted into themes, and written to src/games/chess/puzzles-data.ts.
// The unit tests prove every puzzle in that file again.
import { writeFileSync } from 'node:fs';
import { BISHOP, BLACK, F_CAPTURE, Game, KING, KNIGHT, PAWN, Position, QUEEN, ROOK, VALUE, WHITE, moveFlags, moveFrom, moveTo, rankOf, uci, type Move } from '../src/games/chess/engine';
import { chooseMove } from '../src/games/chess/bot';
import { Searcher, mateMoves } from '../src/games/chess/search';

const seed = Number(process.argv[2] ?? 7);
let state = seed >>> 0;
const rnd = (): number => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
const pickOne = <T>(a: T[]): T => a[Math.floor(rnd() * a.length)];

export interface Cand {
  theme: string;
  fen: string;
  first: Move;
  pieces: number;
  legal: number;
}

const val = (pc: number): number => (Math.abs(pc) === KING ? 10000 : VALUE[Math.abs(pc)]);
const KN = [33, 31, 18, 14, -33, -31, -18, -14];
const KG = [17, 15, -17, -15, 16, -16, 1, -1];
const DIAG = [17, 15, -17, -15];
const ORTH = [16, -16, 1, -1];
const on = (s: number) => (s & 0x88) === 0;

function attackSquares(pos: Position, sq: number): number[] {
  const pc = pos.board[sq];
  const type = Math.abs(pc);
  const out: number[] = [];
  if (type === PAWN) {
    const d = pc > 0 ? 16 : -16;
    for (const x of [sq + d - 1, sq + d + 1]) if (on(x)) out.push(x);
  } else if (type === KNIGHT || type === KING) {
    for (const d of type === KNIGHT ? KN : KG) if (on(sq + d)) out.push(sq + d);
  } else {
    for (const d of type === BISHOP ? DIAG : type === ROOK ? ORTH : KG) {
      let s = sq + d;
      while (on(s)) {
        out.push(s);
        if (pos.board[s]) break;
        s += d;
      }
    }
  }
  return out;
}

const count = (pos: Position): number => {
  let n = 0;
  for (let s = 0; s < 128; s++) if (!(s & 0x88) && pos.board[s]) n++;
  return n;
};

/** After the move (us has moved): the forks, pins and skewers the moved piece makes. */
function motifs(pos: Position, m: Move): string[] {
  const us = pos.turn;
  const them = -us;
  const before = pos.clone();
  pos.make(m);
  const out: string[] = [];
  const to = moveTo(m);
  const p = pos.board[to];
  const type = Math.abs(p);
  const safe = !(pos.attacked(to, them as 1 | -1) && !pos.attacked(to, us));
  if (safe) {
    // fork: two things attacked that are worth more than the attacker, or are not guarded
    const targets = attackSquares(pos, to).filter((s) => pos.board[s] * them > 0 && (val(pos.board[s]) > val(p) || !pos.attacked(s, them as 1 | -1)) && Math.abs(pos.board[s]) !== PAWN);
    if (targets.length >= 2) out.push('fork');
    if (type === BISHOP || type === ROOK || type === QUEEN) {
      for (const d of type === BISHOP ? DIAG : type === ROOK ? ORTH : KG) {
        // a queen along a line that a bishop or rook could also use: all lines count
        let s = to + d;
        let a = -1;
        while (on(s)) {
          const x = pos.board[s];
          if (x) {
            if (x * them < 0) break;
            if (a < 0) a = s;
            else {
              const A = pos.board[a];
              const B = x;
              if (Math.abs(B) === KING || val(B) > val(A)) out.push('pin');
              else if ((Math.abs(A) === KING || val(A) > val(B)) && val(B) >= 300) out.push('skewer');
              break;
            }
          }
          s += d;
        }
      }
    }
  }
  // discovered attack: a friendly slider now sees something it did not see before
  const was = (sq: number) => before.board[sq];
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) continue;
    const x = pos.board[s];
    if (!x || x * us < 0 || s === to) continue;
    const t = Math.abs(x);
    if (t !== BISHOP && t !== ROOK && t !== QUEEN) continue;
    const old = new Set(attackSquares(before, s));
    for (const a of attackSquares(pos, s)) {
      if (old.has(a) || pos.board[a] * them <= 0) continue;
      if (Math.abs(was(a)) >= 0 && (val(pos.board[a]) >= 300)) out.push('discovered');
    }
  }
  pos.unmake();
  return [...new Set(out)];
}

function hangingCapture(pos: Position, m: Move): boolean {
  if (!(moveFlags(m) & F_CAPTURE)) return false;
  const victim = pos.board[moveTo(m)];
  if (Math.abs(victim) < KNIGHT) return false;
  const them = -pos.turn;
  pos.make(m);
  const guarded = pos.attacked(moveTo(m), them as 1 | -1);
  pos.unmake();
  return !guarded;
}

function backRank(pos: Position, m: Move): boolean {
  // the mated king stands on its back rank, boxed in by its own pieces, and the mate is given along that rank
  const them = -pos.turn;
  const k = pos.kings[them === WHITE ? 0 : 1];
  const back = them === WHITE ? 0 : 7;
  if (rankOf(k) !== back || rankOf(moveTo(m)) !== back) return false;
  const type = Math.abs(pos.board[moveFrom(m)]);
  return type === ROOK || type === QUEEN;
}

function rawBalance(pos: Position): number {
  return pos.material(pos.turn) - pos.material((pos.turn === WHITE ? BLACK : WHITE));
}

/** Searches every first move to depth 4 and checks that the given move is the one that wins material. */
function wins(pos: Position, m: Move, need: number): boolean {
  const s = new Searcher(pos.clone(), { maxDepth: 4, ms: 20000, quiesce: true, pst: false, exact: true });
  const r = s.run();
  if (r.roots[0].move !== m) return false;
  const second = r.roots[1]?.score ?? -1e5;
  return r.roots[0].score - rawBalance(pos) >= need && r.roots[0].score - second >= 150;
}

function analyse(fen: string, afterCapture: boolean, wanted: Set<string>): Cand[] {
  const pos = Position.fromFen(fen);
  const out: Cand[] = [];
  const pieces = count(pos);
  const legal = pos.legalMoves();
  if (pieces > 18 || legal.length > 45) return out;
  const check = pos.inCheck();
  const m1 = mateMoves(pos, 1);
  if (m1.length >= 1 && m1.length <= 2 && pieces <= 16) {
    out.push({ theme: backRank(pos, m1[0]) ? 'backrank' : 'mate1', fen, first: m1[0], pieces, legal: legal.length });
    return out;
  }
  if (m1.length === 0 && wanted.has('mate2') && pieces <= 12 && !check) {
    const m2 = mateMoves(pos, 2);
    if (m2.length === 1) out.push({ theme: 'mate2', fen, first: m2[0], pieces, legal: legal.length });
  }
  if (afterCapture || check || m1.length > 0) return out;
  for (const m of legal) {
    if (hangingCapture(pos, m)) {
      if (wanted.has('hanging') && wins(pos, m, 280)) out.push({ theme: 'hanging', fen, first: m, pieces, legal: legal.length });
      continue;
    }
    if (moveFlags(m) & F_CAPTURE) continue;
    const found = motifs(pos, m).filter((x) => wanted.has(x));
    if (found.length && wins(pos, m, 250)) out.push({ theme: found[0], fen, first: m, pieces, legal: legal.length });
  }
  return out;
}

function selfPlay(): Array<{ fen: string; capture: boolean }> {
  const g = new Game();
  const levels = [pickOne([2, 3, 4]), pickOne([2, 3, 4])];
  const out: Array<{ fen: string; capture: boolean }> = [];
  for (let ply = 0; ply < 140; ply++) {
    if (g.status().state !== 'playing') break;
    const moves = g.pos.legalMoves();
    const m = ply < 4 || rnd() < 0.12 ? pickOne(moves) : chooseMove(g.pos.clone(), levels[ply & 1], rnd, { timeScale: 0.1 });
    g.play(m);
    if (ply >= 7) out.push({ fen: g.pos.fen(), capture: g.played[g.played.length - 1].captured !== 0 });
  }
  return out;
}

const all: Record<string, number> = { mate1: 55, backrank: 30, mate2: 55, hanging: 25, fork: 25, pin: 25, skewer: 25, discovered: 25 };
const only = (process.argv[4] ?? Object.keys(all).join(',')).split(',');
const want: Record<string, number> = Object.fromEntries(only.map((k) => [k, all[k]]));
const found: Record<string, Cand[]> = {};
function save(): void {
  writeFileSync(`/tmp/claude-0/s/147329495020/scratchpad/cands-${seed}.json`, JSON.stringify(Object.fromEntries(Object.entries(found).map(([k, v]) => [k, v.map((c) => ({ ...c, uci: uci(c.first) }))]))));
}
const seen = new Set<string>();
const t0 = Date.now();
const budget = Number(process.argv[3] ?? 900) * 1000;
let games = 0;
while (Date.now() - t0 < budget) {
  const open = new Set(Object.keys(want).filter((k) => (found[k]?.length ?? 0) < want[k]));
  if (open.size === 0) break;
  games++;
  const positions = selfPlay();
  for (const p of positions) {
    const key = p.fen.split(' ')[0];
    if (seen.has(key)) continue;
    seen.add(key);
    for (const c of analyse(p.fen, p.capture, open)) {
      if (!open.has(c.theme)) continue;
      (found[c.theme] ??= []).push(c);
    }
  }
  if (games % 20 === 0) {
    console.log(games, Object.entries(found).map(([k, v]) => `${k}:${v.length}`).join(' '));
    save();
  }
}
save();
console.log('done', games, Object.entries(found).map(([k, v]) => `${k}:${v.length}`).join(' '));

