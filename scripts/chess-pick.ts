// Assembles the puzzle file from the candidates that chess-gen.ts found, adds the
// endgames, works out the solution lines, and writes src/games/chess/puzzles-data.ts.
// (npx vite-node scripts/chess-pick.ts <candidates.json>...)
import { readFileSync, writeFileSync } from 'node:fs';
import { BLACK, KING, Position, QUEEN, ROOK, PAWN, WHITE, movePromo, uci, type Move } from '../src/games/chess/engine';
import { chooseMove } from '../src/games/chess/bot';
import { Searcher, mateIn, mateMoves } from '../src/games/chess/search';

let state = 99;
const rnd = (): number => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
const rint = (n: number): number => Math.floor(rnd() * n);

interface Cand {
  theme: string;
  fen: string;
  uci: string;
  pieces: number;
  legal: number;
}

const files = process.argv.slice(2);
const byTheme: Record<string, Cand[]> = {};
const seenBoards = new Set<string>();
for (const f of files) {
  const d = JSON.parse(readFileSync(f, 'utf8')) as Record<string, Cand[]>;
  for (const [theme, list] of Object.entries(d)) {
    for (const c of list) {
      const key = c.fen.split(' ')[0];
      if (seenBoards.has(key)) continue;
      seenBoards.add(key);
      (byTheme[theme] ??= []).push(c);
    }
  }
}

const difficulty = (c: Cand): number => c.pieces * 2 + c.legal;
/** n evenly spread out of the list, easiest first */
function spread(list: Cand[], n: number): Cand[] {
  const sorted = list.slice().sort((a, b) => difficulty(a) - difficulty(b));
  if (sorted.length <= n) return sorted;
  const out: Cand[] = [];
  for (let i = 0; i < n; i++) out.push(sorted[Math.floor((i * (sorted.length - 1)) / (n - 1))]);
  return [...new Set(out)];
}

export interface Out {
  pack: string;
  theme: string;
  fen: string;
  line: string[];
  mate: number;
}
const out: Out[] = [];

/** The best reply and follow-up, by search. */
function principal(fen: string, first: string, plies: number): string[] {
  const pos = Position.fromFen(fen);
  const line: string[] = [];
  let m: Move | undefined = pos.parseUci(first);
  if (m === undefined) throw new Error(`bad first move ${first} in ${fen}`);
  while (m !== undefined && line.length < plies) {
    line.push(uci(m));
    pos.make(m);
    if (!pos.hasLegalMove()) break;
    m = new Searcher(pos.clone(), { maxDepth: 5, ms: 20000, quiesce: true, pst: true, exact: false }).run().move;
  }
  return line;
}

function mateLine(fen: string, first: string, n: number): string[] {
  const pos = Position.fromFen(fen);
  const line = [first];
  pos.make(pos.parseUci(first)!);
  for (let k = n - 1; k >= 1; k--) {
    // the defender plays the reply that lasts longest (the bot's choice), then we mate
    const reply = chooseMove(pos.clone(), 4, rnd, { maxNodes: 4000 });
    line.push(uci(reply));
    pos.make(reply);
    const next = mateMoves(pos, k);
    line.push(uci(next[0]));
    pos.make(next[0]);
  }
  return line;
}

const take = (theme: string, n: number): Cand[] => spread(byTheme[theme] ?? [], n);
const add = (pack: string, theme: string, c: Cand, mate: number): void => {
  const line = mate ? mateLine(c.fen, c.uci, mate) : principal(c.fen, c.uci, 4);
  out.push({ pack, theme, fen: c.fen, line, mate });
};

for (const c of take('mate1', 40)) add('m1', 'mate1', c, 1);
for (const c of take('hanging', 12)) add('hang', 'hanging', c, 0);
for (const c of take('fork', 12)) add('fork', 'fork', c, 0);
for (const c of take('backrank', 12)) add('back', 'backrank', c, 1);
for (const c of take('pin', 12)) add('pin', 'pin', c, 0);
for (const c of take('skewer', 12)) add('skew', 'skewer', c, 0);
for (const c of take('discovered', 12)) add('disc', 'discovered', c, 0);
for (const c of take('mate2', 40)) add('m2', 'mate2', c, 2);

// ----- simple endgames -----

const flipFen = (fen: string): string => {
  const [board, turn] = fen.split(' ');
  const rows = board.split('/').reverse().map((r) => r.split('').map((ch) => (/[a-z]/.test(ch) ? ch.toUpperCase() : /[A-Z]/.test(ch) ? ch.toLowerCase() : ch)).join(''));
  return `${rows.join('/')} ${turn === 'w' ? 'b' : 'w'} - - 0 1`;
};

function place(squares: Array<[number, number]>): Position | null {
  // [piece, square] pairs on an empty board, white to move
  const p = Position.fromFen('8/8/8/8/8/8/8/8 w - - 0 1');
  const used = new Set<number>();
  for (const [pc, sq] of squares) {
    if (used.has(sq)) return null;
    used.add(sq);
    p.board[sq] = pc;
  }
  p.kings = [squares.find(([pc]) => pc === KING)![1], squares.find(([pc]) => pc === -KING)![1]];
  return Position.fromFen(p.fen());
}
const rsq = (): number => (rint(8) * 16) + rint(8);
const adjacent = (a: number, b: number): boolean => Math.abs((a >> 4) - (b >> 4)) <= 1 && Math.abs((a & 7) - (b & 7)) <= 1;

function lone(piece: number, want: Array<[number, number]>): Cand[] {
  const found: Cand[] = [];
  const need = new Map(want.map(([n, k]) => [n, k]));
  const have = new Map<number, number>();
  for (let tries = 0; tries < 200000; tries++) {
    const wk = rsq();
    const wp = rsq();
    const bk = rsq();
    if (adjacent(wk, bk)) continue;
    const pos = place([[KING, wk], [piece, wp], [-KING, bk]]);
    if (!pos || pos.inCheck(BLACK)) continue;
    // keep the black king near the edge, so that the mate is short
    const n = mateIn(pos, 2);
    if (!n || (need.get(n) ?? 0) <= (have.get(n) ?? 0)) continue;
    const m = mateMoves(pos, n)[0];
    have.set(n, (have.get(n) ?? 0) + 1);
    found.push({ theme: 'lone', fen: pos.fen(), uci: uci(m), pieces: n, legal: 0 });
    if ([...need].every(([k, v]) => (have.get(k) ?? 0) >= v)) break;
  }
  return found;
}

const endgames: Out[] = [];
for (const [piece, want] of [[QUEEN, [[1, 3], [2, 3]]], [ROOK, [[1, 3], [2, 3]]]] as Array<[number, Array<[number, number]>]>) {
  for (const c of lone(piece, want).sort((a, b) => a.pieces - b.pieces)) {
    const flip = rnd() < 0.5;
    const fen = flip ? flipFen(c.fen) : c.fen;
    const first = flip ? uci(Position.fromFen(fen).legalMoves().find((m) => mateMoves(Position.fromFen(fen), c.pieces).includes(m))!) : c.uci;
    endgames.push({ pack: 'end', theme: 'lone', fen, line: mateLine(fen, first, c.pieces), mate: c.pieces });
  }
}

// pawn races: the first move wins the race to the last rank (the pawn becomes a queen)
function races(count: number): Out[] {
  const found: Out[] = [];
  const seen = new Set<string>();
  for (let tries = 0; tries < 400000 && found.length < count; tries++) {
    const kind = found.length % 2;
    const squares: Array<[number, number]> = [[KING, rsq()], [-KING, rsq()]];
    const pf = rint(8);
    squares.push([PAWN, (3 + rint(3)) * 16 + pf]);
    if (kind === 1) squares.push([-PAWN, (1 + rint(3)) * 16 + ((pf + 3 + rint(3)) % 8)]);
    const pos = place(squares);
    if (!pos || pos.inCheck(BLACK)) continue;
    const key = pos.fen().split(' ')[0];
    if (seen.has(key)) continue;
    const s = new Searcher(pos.clone(), { maxDepth: 9, ms: 30000, quiesce: true, pst: false, exact: true }).run();
    const best = s.roots[0];
    const second = s.roots[1];
    const base = pos.material(WHITE) - pos.material(BLACK);
    if (best.score - base < 700 || best.score - (second?.score ?? -1e5) < 400) continue;
    const line = principal(pos.fen(), uci(best.move), 12);
    const check = Position.fromFen(pos.fen());
    let promoted = false;
    for (const t of line) {
      const m = check.parseUci(t)!;
      if (movePromo(m)) promoted = true;
      check.make(m);
    }
    if (!promoted) continue;
    seen.add(key);
    found.push({ pack: 'end', theme: 'race', fen: pos.fen(), line: line.slice(0, 8), mate: 0 });
  }
  return found;
}
endgames.push(...races(8));
out.push(...endgames);

const counts: Record<string, number> = {};
for (const o of out) counts[o.pack] = (counts[o.pack] ?? 0) + 1;
console.log(counts, out.length);
const rows = out.map((o) => `  ['${o.pack}', '${o.theme}', '${o.fen}', '${o.line.join(' ')}', ${o.mate}],`);
writeFileSync(
  'src/games/chess/puzzles-data.ts',
  `// The chess challenges, composed with our own engine (scripts/chess-gen.ts and scripts/chess-pick.ts) and proved again by tests/chess-puzzles.test.ts.
// Each is [pack, theme, position (FEN), solution line (the first move is the one to find), mate in n (0: win material)].
export type RawPuzzle = [pack: string, theme: string, fen: string, line: string, mate: number];

export const PUZZLE_DATA: RawPuzzle[] = [
${rows.join('\n')}
];
`,
);
