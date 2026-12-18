// What is remembered about chess for each child: which bots they have played and
// beaten, and which challenges they have solved. Kept on the device with the
// other things of the profile (see db.ts). The rules for the stars are here too.
import type { Challenge } from '../../levels';
import { getValue, setValue } from '../../db';

export type Result = 'won' | 'drawn' | 'lost';

export interface BotRecord {
  won: number;
  drawn: number;
  lost: number;
  /** the best stars of a game against this bot (1 to 3) */
  stars: number;
}

export interface ChessProgress {
  bots: Record<string, BotRecord>;
  /** puzzle id -> best stars (1 to 3) */
  puzzles: Record<string, number>;
  /** what the child chose last time */
  last?: { level: number; colour: 'white' | 'black' | 'random' };
}

export const emptyProgress = (): ChessProgress => ({ bots: {}, puzzles: {} });

export const chessKey = (profileId: string): string => `chess:${profileId}`;

export async function loadChess(profileId: string): Promise<ChessProgress> {
  const stored = await getValue<ChessProgress>(chessKey(profileId));
  const rec = (v: unknown): Record<string, never> => (typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, never>) : {});
  return { ...emptyProgress(), ...(stored ?? {}), bots: rec(stored?.bots), puzzles: rec(stored?.puzzles) };
}

export async function saveChess(profileId: string, p: ChessProgress): Promise<void> {
  await setValue(chessKey(profileId), p);
}

/** Notes a finished game against a bot level. */
export function recordGame(p: ChessProgress, level: number, result: Result, stars: number): void {
  const r = (p.bots[level] ??= { won: 0, drawn: 0, lost: 0, stars: 0 });
  if (result === 'won') r.won++;
  else if (result === 'drawn') r.drawn++;
  else r.lost++;
  r.stars = Math.max(r.stars, stars);
}

/** Notes a solved puzzle; true when it was solved for the first time. */
export function recordPuzzle(p: ChessProgress, id: string, stars: number): boolean {
  const first = !(p.puzzles[id] > 0);
  p.puzzles[id] = Math.max(p.puzzles[id] ?? 0, stars);
  return first;
}

/** The highest level of bot that was beaten (0 when none). */
export function highestBeaten(p: ChessProgress): number {
  let top = 0;
  for (const [level, r] of Object.entries(p.bots)) if (r.won > 0) top = Math.max(top, Number(level));
  return top;
}

/** The setting a game against this level is paid as: the harder the bot, the bigger the bonus (see wallet.ts). */
export const BOT_SETTING: Challenge[] = ['gentle', 'gentle', 'normal', 'normal', 'hard', 'hard', 'hard', 'hard'];
export const settingOfBot = (level: number): Challenge => BOT_SETTING[Math.max(1, Math.min(8, level)) - 1];

/** A game that ends before this many moves of the child is too short to be paid much. */
export const SHORT_GAME = 5;
/** A game that is given up before this many moves is not paid at all. */
export const NO_PAY_BEFORE = 4;

export interface GameStats {
  result: Result;
  /** moves the child made */
  moves: number;
  hints: number;
  /** the child gave up */
  resigned?: boolean;
}

/**
 * The stars for a finished game: a win is three, a draw two, a game lost one (for having played it).
 * The first hint is free; more of them take a star off a win. A game that was over very quickly,
 * or given up at once, is worth little or nothing, so that it does not pay to click through games.
 */
export function gameStars(s: GameStats): number {
  if (s.resigned && s.moves < NO_PAY_BEFORE) return 0;
  let stars = s.result === 'won' ? 3 : s.result === 'drawn' ? 2 : 1;
  if (s.result === 'won') {
    if (s.hints >= 2) stars--;
    if (s.hints >= 5) stars--;
  }
  if (s.moves < SHORT_GAME) stars = Math.min(stars, 1);
  return Math.max(0, stars);
}

export interface PuzzleStats {
  /** wrong moves tried */
  misses: number;
  hints: number;
}

/** Three stars for finding it at once, two with a little help or a second try, one otherwise. */
export function puzzleStars(s: PuzzleStats): number {
  if (s.misses === 0 && s.hints === 0) return 3;
  if (s.misses <= 2 && s.hints <= 1) return 2;
  return 1;
}
