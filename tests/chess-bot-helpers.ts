// Shared by chess-bot.test.ts and the chess-bot-match-*.test.ts files (the games between the levels are split over
// files so that vitest runs them on different cores: together they took 3 minutes in one file).
import { BLACK, Game, WHITE } from '../src/games/chess/engine';
import { BOT_LEVELS, chooseMove } from '../src/games/chess/bot';

export function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

/** Positions looked at, in place of time, so that the games are the same every time (a level gets more with the time it is allowed). */
export const tuneFor = (level: number) => ({ maxNodes: BOT_LEVELS[level - 1].ms * (level >= 7 ? 50 : 25), timeScale: 1000 });

/** Plays a game between two levels; 1 when white wins, -1 when black wins, 0 for a draw (or too close to tell). */
export function play(white: number, black: number, seed: number, maxPlies = 90): number {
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
export function match(strong: number, weak: number, seeds: number[]): number {
  let net = 0;
  for (const seed of seeds) {
    net += play(strong, weak, seed);
    net -= play(weak, strong, seed + 100);
  }
  return net;
}
