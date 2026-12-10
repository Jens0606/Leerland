import { describe, expect, it } from 'vitest';
import { BLACK, Position, WHITE, ROOK, QUEEN, movePromo, rankOf, uci, type Colour } from '../src/games/chess/engine';
import { Searcher, mateIn, mateMoves } from '../src/games/chess/search';
import { PACKS, PUZZLES, PuzzleRun, goalKey, packOf, puzzlesOf, solverColour, whyKey, type Puzzle } from '../src/games/chess/puzzles';
import { UI } from '../src/i18n';

const balance = (pos: Position): number => pos.material(pos.turn) - pos.material((pos.turn === WHITE ? BLACK : WHITE) as Colour);

/** The best first move by search (material only), with how far ahead of the next move it is. */
function bestBySearch(p: Puzzle, depth: number) {
  const pos = Position.fromFen(p.fen);
  const r = new Searcher(pos.clone(), { maxDepth: depth, ms: 60000, quiesce: true, pst: false, exact: true }).run();
  return { best: uci(r.roots[0].move), gain: r.roots[0].score - balance(pos), margin: r.roots[0].score - (r.roots[1]?.score ?? -1e5) };
}

describe('the challenges: what there is', () => {
  it('has at least 150 puzzles in packs of increasing difficulty', () => {
    expect(PUZZLES.length).toBeGreaterThanOrEqual(150);
    expect(puzzlesOf('m1')).toHaveLength(40);
    expect(puzzlesOf('m2')).toHaveLength(40);
    const tactics = (['hang', 'fork', 'back', 'pin', 'skew', 'disc'] as const).flatMap((id) => puzzlesOf(id));
    expect(tactics.length).toBeGreaterThanOrEqual(70);
    for (const id of ['hang', 'fork', 'back', 'pin', 'skew', 'disc'] as const) expect(puzzlesOf(id).length, id).toBeGreaterThanOrEqual(10);
    expect(puzzlesOf('end').length).toBeGreaterThanOrEqual(15);
    // the packs come in order of difficulty: what they pay never goes down
    const order = ['gentle', 'normal', 'hard', 'veryhard', 'extreme'];
    PACKS.reduce((prev, p) => {
      expect(order.indexOf(p.setting)).toBeGreaterThanOrEqual(prev);
      return order.indexOf(p.setting);
    }, 0);
  });
  it('has endgames of every kind: queen and rook against a lone king, and pawn races', () => {
    const end = puzzlesOf('end');
    expect(end.some((p) => p.theme === 'lone' && /Q/i.test(p.fen.split(' ')[0].replace(/[^Qq]/g, '')))).toBe(true);
    expect(end.some((p) => p.theme === 'lone' && /R/i.test(p.fen.split(' ')[0].replace(/[^Rr]/g, '')))).toBe(true);
    expect(end.filter((p) => p.theme === 'race').length).toBeGreaterThanOrEqual(6);
  });
  it('has both sides to move, no repeated positions, and an id for each', () => {
    expect(new Set(PUZZLES.map((p) => p.id)).size).toBe(PUZZLES.length);
    expect(new Set(PUZZLES.map((p) => p.fen.split(' ')[0])).size).toBe(PUZZLES.length);
    expect(PUZZLES.some((p) => solverColour(p) === WHITE)).toBe(true);
    expect(PUZZLES.some((p) => solverColour(p) === BLACK)).toBe(true);
  });
  it('every pack has its words in both languages', () => {
    for (const p of PACKS) for (const k of [p.title, p.goal, p.why]) expect(UI[k].af.length && UI[k].en.length, k).toBeGreaterThan(0);
    for (const p of PUZZLES) {
      expect(UI[goalKey(p)].en).toBeTruthy();
      expect(UI[whyKey(p)].af).toBeTruthy();
      expect(packOf(p.pack)).toBeTruthy();
    }
  });
});

describe('every puzzle is a real position with a solution that works', () => {
  it('is a legal position, and its line is legal move by move', () => {
    for (const p of PUZZLES) {
      const pos = Position.fromFen(p.fen);
      // the side that is not to move must not be in check
      expect(pos.inCheck((pos.turn === WHITE ? BLACK : WHITE) as Colour), `${p.id} opponent in check`).toBe(false);
      expect(pos.kings[0] >= 0 && pos.kings[1] >= 0, `${p.id} kings`).toBe(true);
      expect(pos.hasLegalMove(), `${p.id} has moves`).toBe(true);
      for (const text of p.line) {
        const m = pos.parseUci(text);
        expect(m, `${p.id} line ${text}`).toBeDefined();
        pos.make(m!);
      }
    }
  });

  it('mate puzzles: a solver proves the mate, and there is no quicker one', () => {
    for (const p of PUZZLES.filter((x) => x.mate > 0)) {
      const pos = Position.fromFen(p.fen);
      const first = pos.parseUci(p.line[0])!;
      expect(mateMoves(pos, p.mate), `${p.id} mate in ${p.mate}`).toContain(first);
      if (p.mate > 1) expect(mateMoves(pos, p.mate - 1), `${p.id} no quicker mate`).toHaveLength(0);
      else if (p.pack !== 'end') expect(mateMoves(pos, 1).length, `${p.id} few mates`).toBeLessThanOrEqual(2);
      expect(p.line, `${p.id} line length`).toHaveLength(2 * p.mate - 1);
      // playing the whole line ends in checkmate
      for (const text of p.line) pos.make(pos.parseUci(text)!);
      expect(pos.isCheckmate(), `${p.id} ends in mate`).toBe(true);
    }
  });

  it('mate in 2 puzzles have exactly one first move that works (they are not guesses)', () => {
    for (const p of puzzlesOf('m2')) expect(mateMoves(Position.fromFen(p.fen), 2), p.id).toHaveLength(1);
  });

  it('back-rank mates: the king stands on its back rank and the mate is by a rook or queen', () => {
    for (const p of puzzlesOf('back')) {
      const pos = Position.fromFen(p.fen);
      const them = pos.turn === WHITE ? BLACK : WHITE;
      const king = pos.kings[them === WHITE ? 0 : 1];
      expect(rankOf(king), p.id).toBe(them === WHITE ? 0 : 7);
      const mover = Math.abs(pos.board[pos.parseUci(p.line[0])!.valueOf() & 127]);
      expect([ROOK, QUEEN], p.id).toContain(mover);
    }
  });

  it('tactics: the first move of the line wins material by depth 4, and no other move comes close', () => {
    for (const p of PUZZLES.filter((x) => x.mate === 0 && x.theme !== 'race')) {
      const r = bestBySearch(p, 4);
      expect(r.best, `${p.id} (${p.theme}) best move`).toBe(p.line[0]);
      expect(r.gain, `${p.id} (${p.theme}) gain`).toBeGreaterThanOrEqual(p.theme === 'hanging' ? 280 : 250);
      expect(r.margin, `${p.id} (${p.theme}) margin`).toBeGreaterThanOrEqual(150);
    }
  });

  it('pawn races: the first move wins the race and the line ends with a new queen', () => {
    for (const p of puzzlesOf('end').filter((x) => x.theme === 'race')) {
      const r = bestBySearch(p, 9);
      expect(r.best, p.id).toBe(p.line[0]);
      expect(r.gain, p.id).toBeGreaterThanOrEqual(700);
      expect(r.margin, p.id).toBeGreaterThanOrEqual(400);
      const pos = Position.fromFen(p.fen);
      let promoted = false;
      for (const text of p.line) {
        const m = pos.parseUci(text)!;
        if (movePromo(m)) promoted = true;
        pos.make(m);
      }
      expect(promoted, `${p.id} promotes`).toBe(true);
    }
  });

  it('mate puzzles of the endgame pack are shortest mates (found with mateIn)', () => {
    for (const p of puzzlesOf('end').filter((x) => x.theme === 'lone')) expect(mateIn(Position.fromFen(p.fen), 3), p.id).toBe(p.mate);
  });
});

describe('trying a puzzle', () => {
  it('a mate in 1: the mating move solves it, another move is a miss and nothing is played', () => {
    const p = puzzlesOf('m1')[0];
    const run = new PuzzleRun(p);
    const pos = run.pos;
    const wrong = pos.legalMoves().find((m) => !mateMoves(pos, 1).includes(m))!;
    expect(run.try(wrong)).toEqual({ kind: 'wrong' });
    expect(run.misses).toBe(1);
    expect(run.pos.fen()).toBe(p.fen);
    expect(run.try(pos.parseUci(p.line[0])!).kind).toBe('solved');
    expect(run.solved).toBe(true);
  });
  it('a mate in 2: the first move is answered by the opponent, then the mate solves it', () => {
    const p = puzzlesOf('m2')[3];
    const run = new PuzzleRun(p);
    const v = run.try(run.pos.parseUci(p.line[0])!);
    expect(v.kind).toBe('step');
    expect(run.left).toBe(1);
    expect(run.try(mateMoves(run.pos, 1)[0]).kind).toBe('solved');
  });
  it('a mate in 2 accepts a different second try only if it mates', () => {
    const p = puzzlesOf('m2')[0];
    const run = new PuzzleRun(p);
    run.try(run.pos.parseUci(p.line[0])!);
    const other = run.pos.legalMoves().find((m) => !mateMoves(run.pos, 1).includes(m))!;
    expect(run.try(other).kind).toBe('wrong');
  });
  it('a tactic: only the key move is right, and the rest of the line can be shown', () => {
    const p = puzzlesOf('fork')[0];
    const run = new PuzzleRun(p);
    const wrong = run.pos.legalMoves().find((m) => uci(m) !== p.line[0])!;
    expect(run.try(wrong).kind).toBe('wrong');
    expect(run.try(run.pos.parseUci(p.line[0])!).kind).toBe('solved');
    expect(run.followUp().length).toBe(p.line.length - 1);
  });
  it('a hint is the right move, and counts', () => {
    const p = puzzlesOf('pin')[0];
    const run = new PuzzleRun(p);
    expect(uci(run.hintMove())).toBe(p.line[0]);
    expect(run.hints).toBe(1);
  });
});
