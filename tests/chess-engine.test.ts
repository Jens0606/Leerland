import { describe, expect, it } from 'vitest';
import { BLACK, Game, Position, START_FEN, WHITE, moveFlags, parseSquare, perft, san, uci, F_CASTLE, F_EP, movePromo } from '../src/games/chess/engine';

const KIWIPETE = 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1';

describe('chess engine: counting positions (perft)', () => {
  it('the start position: 20, 400, 8902, 197281', () => {
    const p = Position.start();
    expect([1, 2, 3, 4].map((d) => perft(p, d))).toEqual([20, 400, 8902, 197281]);
  });
  it('Kiwipete: 48, 2039, 97862', () => {
    const p = Position.fromFen(KIWIPETE);
    expect([1, 2, 3].map((d) => perft(p, d))).toEqual([48, 2039, 97862]);
  });
  it('position 3 (en passant and pins): 14, 191, 2812, 43238', () => {
    const p = Position.fromFen('8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1');
    expect([1, 2, 3, 4].map((d) => perft(p, d))).toEqual([14, 191, 2812, 43238]);
  });
  it('position 4 (castling and promotion): 6, 264, 9467', () => {
    const p = Position.fromFen('r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1');
    expect([1, 2, 3].map((d) => perft(p, d))).toEqual([6, 264, 9467]);
  });
  it('position 5: 44, 1486, 62379', () => {
    const p = Position.fromFen('rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8');
    expect([1, 2, 3].map((d) => perft(p, d))).toEqual([44, 1486, 62379]);
  });
  it('make and unmake leave the position as it was', () => {
    const p = Position.fromFen(KIWIPETE);
    const before = p.fen();
    const h = [p.h1, p.h2];
    perft(p, 2);
    expect(p.fen()).toBe(before);
    expect([p.h1, p.h2]).toEqual(h);
  });
});

describe('FEN', () => {
  it('reads and writes the start position and others', () => {
    for (const fen of [START_FEN, KIWIPETE, '8/8/8/4k3/8/8/4P3/4K3 b - e3 0 1', 'r3k2r/8/8/8/8/8/8/R3K2R b Kq - 12 40']) {
      expect(Position.fromFen(fen).fen()).toBe(fen);
    }
  });
  it('refuses text that is not a position', () => {
    expect(() => Position.fromFen('hello')).toThrow();
    expect(() => Position.fromFen('8/8/8/8/8/8/8 w - - 0 1')).toThrow();
    expect(() => Position.fromFen('9/8/8/8/8/8/8/8 w - - 0 1')).toThrow();
  });
  it('drops castling rights that cannot be', () => {
    expect(Position.fromFen('4k3/8/8/8/8/8/8/4K3 w KQkq - 0 1').fen()).toContain(' - - ');
  });
});

describe('special moves', () => {
  it('castles on both sides, and not through check or out of it', () => {
    const p = Position.fromFen('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
    const castles = p.legalMoves().filter((m) => moveFlags(m) & F_CASTLE).map(uci);
    expect(castles.sort()).toEqual(['e1c1', 'e1g1']);
    const through = Position.fromFen('r3k2r/8/8/8/8/5r2/8/R3K2R w KQkq - 0 1');
    expect(through.legalMoves().filter((m) => moveFlags(m) & F_CASTLE).map(uci)).toEqual(['e1c1']);
    const inCheck = Position.fromFen('r3k2r/8/8/8/8/4r3/8/R3K2R w KQkq - 0 1');
    expect(inCheck.legalMoves().some((m) => moveFlags(m) & F_CASTLE)).toBe(false);
  });
  it('moving the king or a rook loses the castling right', () => {
    const p = Position.fromFen('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
    p.make(p.parseUci('h1h2')!);
    expect(p.fen().split(' ')[2]).toBe('Qkq');
    p.make(p.parseUci('e8e7')!);
    p.make(p.parseUci('e1e2')!);
    expect(p.fen().split(' ')[2]).toBe('-');
  });
  it('captures en passant, only on the very next move', () => {
    const g = new Game('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    for (const m of ['e2e4', 'a7a6', 'e4e5', 'd7d5']) expect(g.play(g.pos.parseUci(m)!)).toBe(true);
    const ep = g.pos.parseUci('e5d6')!;
    expect(moveFlags(ep) & F_EP).toBeTruthy();
    expect(san(g.pos, ep)).toBe('exd6');
    g.play(ep);
    expect(g.pos.board[parseSquare('d5')]).toBe(0);
    expect(g.played[g.played.length - 1].captured).toBe(-1);
    g.undo();
    expect(g.pos.board[parseSquare('d5')]).toBe(-1);
    // had white played something else first, the right is gone
    const h = new Game();
    for (const m of ['e2e4', 'a7a6', 'e4e5', 'd7d5', 'h2h3', 'h7h6']) h.play(h.pos.parseUci(m)!);
    expect(h.pos.parseUci('e5d6')).toBeUndefined();
  });
  it('promotes to four pieces', () => {
    const p = Position.fromFen('8/P6k/8/8/8/8/8/K7 w - - 0 1');
    const list = p.legalMoves().filter((m) => movePromo(m));
    expect(list.map(uci).sort()).toEqual(['a7a8b', 'a7a8n', 'a7a8q', 'a7a8r']);
    expect(san(p, p.parseUci('a7a8q')!)).toBe('a8=Q');
    p.make(p.parseUci('a7a8n')!);
    expect(p.board[parseSquare('a8')]).toBe(2);
    p.unmake();
    expect(p.board[parseSquare('a7')]).toBe(1);
  });
  it('a pinned piece cannot move off the line', () => {
    const p = Position.fromFen('4k3/8/8/8/4r3/8/4N3/4K3 w - - 0 1');
    expect(p.legalMovesFrom(parseSquare('e2'))).toHaveLength(0);
  });
  it('findMove picks a queen when no piece is named', () => {
    const p = Position.fromFen('8/P6k/8/8/8/8/8/K7 w - - 0 1');
    expect(movePromo(p.findMove(parseSquare('a7'), parseSquare('a8'))!)).toBe(5);
    expect(movePromo(p.findMove(parseSquare('a7'), parseSquare('a8'), 2)!)).toBe(2);
  });
});

describe('the end of a game', () => {
  const status = (fen: string) => new Game(fen).status();
  it('finds checkmate (fool\'s mate) and says who won', () => {
    const g = new Game();
    for (const m of ['f2f3', 'e7e5', 'g2g4', 'd8h4']) g.play(g.pos.parseUci(m)!);
    expect(g.status()).toEqual({ state: 'checkmate', winner: BLACK });
    expect(g.played.map((x) => x.san)).toEqual(['f3', 'e5', 'g4', 'Qh4#']);
    expect(g.moveText()).toBe('1. f3 e5 2. g4 Qh4#');
  });
  it('finds a back-rank mate for white', () => {
    expect(status('6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1').state).toBe('playing');
    const g = new Game('6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1');
    g.play(g.pos.parseUci('a1a8')!);
    expect(g.status()).toEqual({ state: 'checkmate', winner: WHITE });
  });
  it('finds stalemate', () => {
    expect(status('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1')).toEqual({ state: 'draw', reason: 'stalemate' });
  });
  it('says check', () => {
    expect(status('4k3/8/8/8/8/8/4R3/4K3 b - - 0 1')).toEqual({ state: 'playing', check: true });
  });
  it('draws when nobody can mate', () => {
    for (const fen of ['8/8/8/4k3/8/8/8/4K3 w - - 0 1', '8/8/8/4k3/8/8/3N4/4K3 w - - 0 1', '8/8/8/4k3/8/8/3B4/4K3 b - - 0 1', '8/8/3b4/4k3/8/8/3B4/4K3 w - - 0 1']) {
      expect(status(fen), fen).toEqual({ state: 'draw', reason: 'insufficient' });
    }
    // two bishops on different colours, a rook, a pawn: play goes on
    for (const fen of ['8/8/8/4k3/8/8/2BB4/4K3 w - - 0 1', '8/8/8/4k3/8/8/3R4/4K3 w - - 0 1', '8/8/8/4k3/8/8/3P4/4K3 w - - 0 1', '8/8/8/4k3/8/8/2NN4/4K3 w - - 0 1', '8/8/4b3/4k3/8/8/3B4/4K3 w - - 0 1']) {
      expect(status(fen).state, fen).toBe('playing');
    }
  });
  it('draws on the fifty-move rule', () => {
    expect(status('8/8/8/4k3/8/8/3R4/4K3 w - - 99 80').state).toBe('playing');
    expect(status('8/8/8/4k3/8/8/3R4/4K3 w - - 100 80')).toEqual({ state: 'draw', reason: 'fifty' });
    // a pawn move or capture starts the count again
    const g = new Game('8/8/8/4k3/8/8/P2R4/4K3 w - - 99 80');
    g.play(g.pos.parseUci('a2a3')!);
    expect(g.status().state).toBe('playing');
  });
  it('draws when the same position comes three times', () => {
    const g = new Game();
    const shuffle = ['g1f3', 'g8f6', 'f3g1', 'f6g8'];
    for (const m of shuffle) g.play(g.pos.parseUci(m)!);
    expect(g.repetitions()).toBe(2);
    expect(g.status().state).toBe('playing');
    for (const m of shuffle) g.play(g.pos.parseUci(m)!);
    expect(g.repetitions()).toBe(3);
    expect(g.status()).toEqual({ state: 'draw', reason: 'repetition' });
    g.undo();
    expect(g.status().state).toBe('playing');
  });
  it('does not count a position again when the castling right is different', () => {
    const g = new Game('r3k3/8/8/8/8/8/8/R3K3 w Qq - 0 1');
    const key = g.pos.repetitionKey();
    for (const m of ['a1b1', 'a8b8', 'b1a1', 'b8a8']) g.play(g.pos.parseUci(m)!);
    expect(g.pos.repetitionKey()).not.toBe(key);
  });
  it('a search can see a repetition by hash', () => {
    const p = Position.start();
    for (const m of ['g1f3', 'g8f6', 'f3g1', 'f6g8']) p.make(p.parseUci(m)!);
    expect(p.repeated(2)).toBe(true);
    expect(Position.start().repeated(2)).toBe(false);
  });
});

describe('move text (SAN)', () => {
  const text = (fen: string, move: string) => {
    const p = Position.fromFen(fen);
    return san(p, p.parseUci(move)!);
  };
  it('writes pieces, captures, castling and checks', () => {
    expect(text(START_FEN, 'e2e4')).toBe('e4');
    expect(text(START_FEN, 'g1f3')).toBe('Nf3');
    expect(text('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1g1')).toBe('O-O');
    expect(text('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1c1')).toBe('O-O-O');
    expect(text('4k3/8/8/8/8/8/4R3/4K3 w - - 0 1', 'e2e7')).toBe('Re7+');
    expect(text('rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', 'e4d5')).toBe('exd5');
  });
  it('tells two pieces that can go to the same square apart', () => {
    expect(text('4k3/8/8/8/8/4K3/8/R6R w - - 0 1', 'a1d1')).toBe('Rad1');
    expect(text('4k3/8/8/R7/8/8/8/R3K3 w - - 0 1', 'a1a3')).toBe('R1a3');
    expect(text('4k3/8/8/8/8/2N3N1/8/4K3 w - - 0 1', 'c3e4')).toBe('Nce4');
  });
});

describe('the game keeps track', () => {
  it('undoes moves one at a time, back to the start', () => {
    const g = new Game();
    const moves = ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1b5'];
    for (const m of moves) g.play(g.pos.parseUci(m)!);
    expect(g.moveText()).toBe('1. e4 e5 2. Nf3 Nc6 3. Bb5');
    while (g.undo());
    expect(g.pos.fen()).toBe(START_FEN);
    expect(g.undo()).toBeUndefined();
  });
  it('refuses an illegal move', () => {
    const g = new Game();
    const illegal = Position.start().generate().length; // pseudo-legal of start are all legal; use a move from another position
    expect(illegal).toBe(20);
    const other = Position.fromFen('4k3/8/8/8/8/8/8/4K2R w K - 0 1').parseUci('h1h8')!;
    expect(g.play(other)).toBe(false);
  });
  it('remembers what was captured', () => {
    const g = new Game('4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1');
    g.play(g.pos.parseUci('e4d5')!);
    expect(g.played[0]).toMatchObject({ piece: WHITE, captured: -1, san: 'exd5' });
  });
  it('a board without kings works for the tutorial', () => {
    const p = Position.fromFen('8/8/8/3N4/8/8/8/8 w - - 0 1');
    expect(p.legalMoves()).toHaveLength(8);
    expect(p.inCheck()).toBe(false);
  });
});
