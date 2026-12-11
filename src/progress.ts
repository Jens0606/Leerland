// What the parents' area shows about a child: how much they have played,
// which games go well and which could use more practice. Nothing here knows
// about the screen; it only sums up the rounds that were stored.
import type { Progress, RoundRecord } from './db';
import { bandRange, normGrade, type TierBands } from './levels';

/** What the summary needs to know about a game. */
export interface GameInfo {
  id: string;
  island: string;
  /** games made of many small things (a letter, a number, a word, a times table): these are counted */
  picker?: boolean;
  /** the steps of difficulty for each old age band (the grade band's steps are derived from them), where a game has them */
  bands?: TierBands;
  /** a game for two: winning or losing against a brother or sister says nothing about how the learning goes */
  fun?: boolean;
}

/** How a game goes: not played enough to tell, going well, going along, or still hard. "fun" is for the games for two, which are not judged. */
export type Mood = 'new' | 'well' | 'steady' | 'practice' | 'fun';

export interface GameReport {
  game: string;
  island: string;
  rounds: number;
  /** seconds spent in finished rounds */
  seconds: number;
  /** stars earned in this game, all rounds together */
  stars: number;
  /** when it was played last (ms) */
  lastAt: number;
  /** the part answered right at the first try over the last rounds, 0 to 1; null when unknown */
  accuracy: number | null;
  mood: Mood;
  /** the step of difficulty of the last round, and the steps of that grade band */
  step?: { now: number; min: number; max: number };
  /** for such games: how many different letters, numbers, words or tables were done */
  items?: number;
}

export interface IslandReport {
  island: string;
  rounds: number;
  seconds: number;
  stars: number;
  games: GameReport[];
}

export interface Report {
  rounds: number;
  seconds: number;
  stars: number;
  /** different days with at least one finished round */
  days: number;
  lastAt: number;
  islands: IslandReport[];
  /** the games that go well, best first (at most three) */
  strong: string[];
  /** the games that could use practice, hardest first (at most three) */
  practise: string[];
}

/** The last rounds that count for "how does it go". */
export const RECENT = 5;
/** Fewer rounds than this, and it is too early to tell. */
export const ENOUGH = 2;

const dayKey = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/** A number for how the last rounds went, 0 to 1. Questions count; where there are none (writing), the stars do. */
export function recentScore(rounds: RoundRecord[]): number | null {
  const last = rounds.slice(-RECENT);
  const asked = last.reduce((sum, r) => sum + r.total, 0);
  if (asked > 0) return last.reduce((sum, r) => sum + Math.min(r.firstTry, r.total), 0) / asked;
  if (last.length === 0) return null;
  // one star is "finished with help", three is "all by yourself"
  return last.reduce((sum, r) => sum + (r.stars - 1) / 2, 0) / last.length;
}

export function moodOf(rounds: number, score: number | null): Mood {
  if (rounds < ENOUGH || score === null) return 'new';
  return score >= 0.8 ? 'well' : score < 0.55 ? 'practice' : 'steady';
}

/**
 * Sums up a child's rounds. `games` gives the order of the islands and of the
 * games on them; games that were never played are left out.
 */
export function report(rounds: RoundRecord[], progress: Progress[], games: GameInfo[]): Report {
  const sorted = rounds.slice().sort((a, b) => a.at - b.at);
  const byGame = new Map<string, RoundRecord[]>();
  for (const r of sorted) {
    if (!byGame.has(r.game)) byGame.set(r.game, []);
    byGame.get(r.game)!.push(r);
  }
  const islands: IslandReport[] = [];
  const all: GameReport[] = [];
  for (const g of games) {
    const mine = byGame.get(g.id);
    if (!mine || mine.length === 0) continue;
    const last = mine[mine.length - 1];
    const accuracy = g.fun ? null : recentScore(mine);
    const one: GameReport = {
      game: g.id,
      island: g.island,
      rounds: mine.length,
      seconds: Math.round(mine.reduce((sum, r) => sum + Math.max(0, r.duration), 0) / 1000),
      stars: mine.reduce((sum, r) => sum + r.stars, 0),
      lastAt: last.at,
      accuracy,
      mood: g.fun ? 'fun' : moodOf(mine.length, accuracy),
    };
    const band = g.bands ? bandRange(g.bands, normGrade(last.age)) : undefined;
    if (band && !g.picker) one.step = { now: Math.min(band[1], Math.max(band[0], Math.round(last.tier))), min: band[0], max: band[1] };
    if (g.picker && !g.fun) one.items = new Set([...progress.filter((p) => p.game === g.id).map((p) => p.item), ...mine.map((r) => r.item)]).size;
    let island = islands.find((i) => i.island === g.island);
    if (!island) {
      island = { island: g.island, rounds: 0, seconds: 0, stars: 0, games: [] };
      islands.push(island);
    }
    island.games.push(one);
    island.rounds += one.rounds;
    island.seconds += one.seconds;
    island.stars += one.stars;
    all.push(one);
  }
  const score = (g: GameReport) => g.accuracy ?? 0;
  return {
    rounds: all.reduce((sum, g) => sum + g.rounds, 0),
    seconds: all.reduce((sum, g) => sum + g.seconds, 0),
    stars: all.reduce((sum, g) => sum + g.stars, 0),
    days: new Set(sorted.map((r) => dayKey(r.at))).size,
    lastAt: sorted.length ? sorted[sorted.length - 1].at : 0,
    islands,
    strong: all.filter((g) => g.mood === 'well').sort((a, b) => score(b) - score(a) || b.rounds - a.rounds).slice(0, 3).map((g) => g.game),
    practise: all.filter((g) => g.mood === 'practice').sort((a, b) => score(a) - score(b) || b.lastAt - a.lastAt).slice(0, 3).map((g) => g.game),
  };
}
