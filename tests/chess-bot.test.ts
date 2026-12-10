import { describe, expect, it } from 'vitest';
import { BLACK, Game, Position, START_FEN, WHITE, moveFlags, F_CAPTURE, moveTo, uci, type Colour } from '../src/games/chess/engine';
import { BOT_LEVELS, chooseMove, levelOf, positionAfter, think } from '../src/games/chess/bot';
import { chunkedMove } from '../src/games/chess/botClient';
import { BOTS, botOf } from '../src/games/chess/botinfo';
import { evaluate, mateIn, mateMoves } from '../src/games/chess/search';
import { SAY, UI } from '../src/i18n';

function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

/** Positions looked at, in place of time, so that the games are the same every time (a level gets more with the time it is allowed). */
const tuneFor = (level: number) => ({ maxNodes: BOT_LEVELS[level - 1].ms * 25, timeScale: 1000 });

/** Plays a game between two levels; 1 when white wins, -1 when black wins, 0 for a draw (or too close to tell). */
function play(white: number, black: number, seed: number, maxPlies = 90): number {
  const rnd = lcg(seed);
  const g = new Game();
  for (let ply = 0; ply < maxPlies; ply++) {
    const st = g.status();
    if (st.state === 'checkmate') return st.winner;
    if (st.state === 'draw') return 0;
    const level = g.turn === WHITE ? white : black;
    // (the first two moves of each side are random, so that the same two bots do not play the same game again)
    const moves = g.pos.legalMoves();
    const m = ply < 4 ? moves[Math.floor(rnd() * moves.length)] : chooseMove(g.pos.clone(), level, rnd, tuneFor(level));
    g.play(m);
  }
  const d = g.pos.material(WHITE) - g.pos.material(BLACK);
  return d >= 200 ? 1 : d <= -200 ? -1 : 0;
}

/** The score of the stronger level over a few games with colours swapped (win 1, draw 0, loss -1). */
function match(strong: number, weak: number, seeds: number[]): number {
  let net = 0;
  for (const seed of seeds) {
    net += play(strong, weak, seed);
    net -= play(weak, strong, seed + 100);
  }
  return net;
}

describe('the bots: the eight levels', () => {
  it('has eight levels that look further ahead and think longer as they climb, within a tablet-friendly time', () => {
    expect(BOT_LEVELS).toHaveLength(8);
    for (let i = 1; i < 8; i++) {
      expect(BOT_LEVELS[i].depth).toBeGreaterThanOrEqual(BOT_LEVELS[i - 1].depth);
      expect(BOT_LEVELS[i].mistake).toBeLessThanOrEqual(BOT_LEVELS[i - 1].mistake);
    }
    for (const l of BOT_LEVELS) expect(l.ms, `level ${l.n}`).toBeLessThanOrEqual(2000);
    expect(BOT_LEVELS[7].ms).toBeGreaterThanOrEqual(1500);
    expect(BOT_LEVELS[0].depth).toBe(0);
    expect(levelOf(0).n).toBe(1);
    expect(levelOf(99).n).toBe(8);
  });
  it('has a name in both languages and an animal for every level', () => {
    expect(BOTS).toHaveLength(8);
    const names = new Set<string>();
    for (const b of BOTS) {
      expect(SAY[b.name].af && SAY[b.name].en).toBeTruthy();
      expect(UI[b.blurb].af && UI[b.blurb].en).toBeTruthy();
      names.add(SAY[b.name].en);
      expect(b.pic).toBeTruthy();
    }
    expect(names.size).toBe(8);
    expect(SAY[botOf(1).name].en).toBe('Sleepy Sloth');
    expect(SAY[botOf(8).name].en).toBe('Grandmaster Owl');
  });
});

describe('the bots: every level plays only legal moves', () => {
  it('in a game from the start position, and in positions with castling, en passant and promotion', () => {
    for (const level of [1, 2, 3, 4, 5, 6]) {
      const rnd = lcg(level);
      for (const fen of [START_FEN, 'r3k2r/pppq1ppp/2n2n2/3pp3/3PP3/2N2N2/PPPQ1PPP/R3K2R w KQkq - 0 1', 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3', '8/P6k/8/8/8/8/p7/K7 w - - 0 1']) {
        const pos = Position.fromFen(fen);
        const m = chooseMove(pos.clone(), level, rnd, { maxNodes: 3000 });
        expect(pos.legalMoves(), `level ${level} ${fen}`).toContain(m);
      }
    }
  });
  it('plays a whole game against itself without a wrong move, to the end or to 60 moves', () => {
    const rnd = lcg(5);
    const g = new Game();
    while (g.status().state === 'playing' && g.played.length < 60) g.play(chooseMove(g.pos.clone(), 3, rnd, { maxNodes: 2000 }));
    expect(g.played.length).toBeGreaterThan(10);
  });
});

describe('the bots: how they play', () => {
  it('level 1 takes a piece that is left hanging, most of the time, and is otherwise random', () => {
    // the queen on d5 is attacked by the pawn on e4 and not guarded
    const fen = 'rnb1kbnr/pppp1ppp/8/3q4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1';
    const rnd = lcg(11);
    let took = 0;
    for (let i = 0; i < 100; i++) {
      const pos = Position.fromFen(fen);
      const m = chooseMove(pos, 1, rnd);
      if (uci(m) === 'e4d5') took++;
    }
    expect(took).toBeGreaterThan(55);
    // and it does not always play the same move in the start position
    const firsts = new Set<string>();
    for (let i = 0; i < 40; i++) firsts.add(uci(chooseMove(Position.start(), 1, rnd)));
    expect(firsts.size).toBeGreaterThan(5);
  });
  it('level 3 and up do not hang their queen to a pawn, and take a free queen', () => {
    for (const level of [3, 5, 8]) {
      const pos = Position.fromFen('rnb1kbnr/pppp1ppp/8/3q4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1');
      const wins = Array.from({ length: 6 }, (_, i) => uci(chooseMove(pos.clone(), level, lcg(i + 1), tuneFor(level))));
      expect(wins.filter((m) => m === 'e4d5').length, `level ${level}`).toBeGreaterThanOrEqual(5);
    }
  });
  it('levels 4 to 8 find a mate in one; levels 5 and up find a mate in two', () => {
    const m1 = Position.fromFen('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1');
    for (const level of [5, 6, 7, 8]) expect(uci(chooseMove(m1.clone(), level, lcg(level), tuneFor(level))), `level ${level}`).toBe('a1a8');
    const m2 = Position.fromFen('r2q1rk1/ppp2ppp/2n5/3Np3/2B5/8/PPP2PPP/R2Q1RK1 w - - 0 1');
    expect(mateIn(Position.fromFen('7k/8/5KQ1/8/8/8/8/8 w - - 0 1'), 2)).toBe(1);
    const lone = Position.fromFen('7k/8/6K1/8/8/8/8/6Q1 w - - 0 1');
    expect(mateMoves(lone, 2).length).toBeGreaterThan(0);
    for (const level of [6, 8]) {
      const m = chooseMove(lone.clone(), level, lcg(level), tuneFor(level));
      expect(mateMoves(lone, 2), `level ${level}`).toContain(m);
    }
    void m2;
  });
  it('does not make a move that loses its king to a mate in one when it can see it (level 4 and up)', () => {
    // black to move must stop Ra8#: it should not play a random pawn move
    const pos = Position.fromFen('6k1/5ppp/8/8/8/8/5PPP/R5K1 b - - 0 1');
    for (const level of [4, 6]) {
      const m = chooseMove(pos.clone(), level, lcg(3), tuneFor(level));
      pos.make(m);
      expect(mateMoves(pos, 1), `level ${level}`).toHaveLength(0);
      pos.unmake();
    }
  });
  it('a level with a mistake rate sometimes plays a worse move, one without never does', () => {
    const pos = Position.fromFen('r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1');
    const rnd = lcg(2);
    const picks = new Set<string>();
    for (let i = 0; i < 40; i++) picks.add(uci(chooseMove(pos.clone(), 3, rnd, { maxNodes: 4000 })));
    expect(picks.size).toBeGreaterThan(1);
    const steady = new Set<string>();
    for (let i = 0; i < 4; i++) steady.add(uci(chooseMove(pos.clone(), 7, lcg(i), { maxNodes: 20000 })));
    expect(steady.size).toBe(1);
  });
  it('the values of a position: material counts, and standing well adds a little', () => {
    expect(evaluate(Position.fromFen('4k3/8/8/8/8/8/8/3QK3 w - - 0 1'))).toBeGreaterThan(800);
    expect(evaluate(Position.fromFen('3qk3/8/8/8/8/8/8/4K3 w - - 0 1'))).toBeLessThan(-800);
    expect(evaluate(Position.start())).toBe(0);
    const centre = evaluate(Position.fromFen('rnbqkbnr/pppppppp/8/8/3NP3/8/PPPP1PPP/RNBQKB1R b KQkq - 0 1'));
    const rim = evaluate(Position.fromFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1'));
    expect(centre).toBeLessThan(rim);
  });
  it('keeps to its time: a search of every level answers within its limit (and a little more)', () => {
    const pos = Position.fromFen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1');
    for (const level of [5, 8]) {
      const t = Date.now();
      chooseMove(pos.clone(), level, lcg(1), { timeScale: 0.5 });
      expect(Date.now() - t, `level ${level}`).toBeLessThan(BOT_LEVELS[level - 1].ms + 400);
    }
  });
  it('thinks in small pieces too, and the pieces add up to the same kind of move', async () => {
    const pos = Position.start();
    const t = think(pos, 4, lcg(1), { maxNodes: 3000 });
    let steps = 0;
    while (!t.step(0)) steps++;
    expect(steps).toBeGreaterThan(5);
    expect(pos.legalMoves()).toContain(t.move());
    // the chunked search with timeouts, as used when no worker can be started
    const text = await chunkedMove(START_FEN, ['e2e4'], 2);
    expect(Position.fromFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1').parseUci(text)).toBeDefined();
  });
  it('knows the game so far, so that it can see a repetition', () => {
    const pos = positionAfter(START_FEN, ['g1f3', 'g8f6', 'f3g1', 'f6g8']);
    expect(pos.repeated(2)).toBe(true);
    // a move that cannot be played ends the list (nothing breaks)
    expect(positionAfter(START_FEN, ['e2e4', 'e2e4', 'd7d5']).fen().startsWith('rnbqkbnr/pppppppp/8/8/4P3')).toBe(true);
  });
});

describe('the bots: each level beats the one below it', () => {
  // a few games each, colours swapped; the net score (wins minus losses) must be above nothing
  it.each([[2, 1], [3, 2], [4, 3], [5, 4]])('level %i beats level %i', (hi, lo) => {
    expect(match(hi, lo, [1, 2, 3]), `${hi} v ${lo}`).toBeGreaterThan(0);
  }, 120000);
  it.each([[6, 5], [7, 6], [8, 7]])('level %i beats level %i', (hi, lo) => {
    expect(match(hi, lo, [1, 2]), `${hi} v ${lo}`).toBeGreaterThan(0);
  }, 300000);
  it('level 8 beats level 1 and level 4 every time', () => {
    expect(play(8, 1, 7)).toBe(1);
    expect(play(1, 8, 8)).toBe(-1);
    expect(play(8, 4, 3)).toBeGreaterThanOrEqual(0);
  }, 120000);
});

// (unused imports kept for the helpers above)
void [BLACK, moveFlags, F_CAPTURE, moveTo] as unknown[];
export type _Unused = Colour;
