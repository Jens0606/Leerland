// The games grouped into school subjects, for the parents' report. A subject
// follows the South African CAPS learning areas as closely as a play app can.
// Nothing here knows about the screen.
import type { RoundRecord } from './db';
import { CHALLENGES, levelRank, type Challenge } from './levels';

export type SubjectId = 'reading' | 'afrikaans' | 'english' | 'zulu' | 'maths' | 'science' | 'social' | 'life' | 'creative' | 'thinking' | 'bible';

export const SUBJECTS: SubjectId[] = ['reading', 'english', 'afrikaans', 'zulu', 'maths', 'science', 'social', 'life', 'creative', 'thinking', 'bible'];

const MATHS = ['drill', 'wordsum', 'measureit', 'graphs', 'digits', 'count', 'compare', 'plus', 'patterns', 'sums', 'tables', 'fractions', 'clock', 'money', 'stories', 'puzzles', 'measure', 'shapes3d'];
const SCIENCE = ['science', 'animals', 'earth', 'body', 'nature', 'space', 'cars'];
const SOCIAL = ['sa', 'history', 'culture', 'geo', 'maps'];
const READING = ['letters', 'first', 'search', 'last', 'build', 'common', 'freehand', 'write', 'hear', 'read', 'cursive', 'joinwrite', 'penpattern'];
/** the language games of the World Island are in the language the child plays in */
const LANGUAGE_PLAY = ['language', 'words'];

/** The deep courses of the Learning Island, each in its subject. */
const DEEP: Record<string, SubjectId> = {
  'deep-body': 'science', 'deep-space': 'science', 'deep-earth': 'science', 'deep-science': 'science', 'deep-tech': 'science',
  'deep-sa': 'social', 'deep-history': 'social', 'deep-geography': 'social',
  'deep-maths': 'maths', 'deep-english': 'english', 'deep-afrikaans': 'afrikaans', 'deep-life': 'life',
};

/** The subject of a game (and of one round of it, where the language it was played in counts). Null for games that are only for fun. */
export function subjectOf(game: string, island: string, lang: 'af' | 'en'): SubjectId | null {
  const deep = DEEP[game];
  if (deep) return deep;
  if (LANGUAGE_PLAY.includes(game)) return lang === 'af' ? 'afrikaans' : 'english';
  if (island === 'english') return 'english';
  if (game === 'zulu') return 'zulu';
  if (game === 'bible' || island === 'bible') return 'bible';
  if (island === 'thinking') return 'thinking';
  if (island === 'drawing' || game === 'music' || game === 'art') return 'creative';
  if (game === 'life') return 'life';
  if (MATHS.includes(game)) return 'maths';
  if (SCIENCE.includes(game)) return 'science';
  if (SOCIAL.includes(game)) return 'social';
  if (READING.includes(game)) return 'reading';
  return null;
}

/** The subject that a game is mostly in (for the daily challenge and for naming the weakest game). */
export const subjectOfGame = (game: string, island: string, lang: 'af' | 'en'): SubjectId | null => subjectOf(game, island, lang);

export interface GameStat {
  game: string;
  rounds: number;
  seconds: number;
  /** questions answered right at the first try, 0 to 1 (null when the game has no questions) */
  accuracy: number | null;
  stars: number;
}

export interface SubjectStat {
  subject: SubjectId;
  rounds: number;
  seconds: number;
  stars: number;
  /** the share right at the first try in the last 7 and the last 30 days, and in the 7 days before those 7 */
  last7: number | null;
  last30: number | null;
  before7: number | null;
  /** 'up', 'down' or 'flat' (null when there is too little to compare) */
  trend: 'up' | 'down' | 'flat' | null;
  strongest?: GameStat;
  weakest?: GameStat;
  games: GameStat[];
  /** the hardest setting that was played, and the step of difficulty reached as a part of the games' steps (0 to 1) */
  hardest?: Challenge;
  /** for the times tables: the tables that went worst, worst first */
  weakTables: number[];
  lastAt: number;
}

const DAY = 86_400_000;

const accuracyOf = (rs: RoundRecord[]): number | null => {
  const total = rs.reduce((n, r) => n + r.total, 0);
  return total > 0 ? rs.reduce((n, r) => n + Math.min(r.firstTry, r.total), 0) / total : null;
};

/** How far the two shares have to differ before it counts as a change. */
export const TREND_STEP = 0.08;

export function trendOf(now: number | null, before: number | null): 'up' | 'down' | 'flat' | null {
  if (now === null || before === null) return null;
  return now - before >= TREND_STEP ? 'up' : before - now >= TREND_STEP ? 'down' : 'flat';
}

/** Rounds needed before a game can be called the strongest or the weakest. */
export const MIN_ROUNDS = 2;

export interface Lookup {
  island(game: string): string | undefined;
  /** games that are only for fun are left out */
  fun(game: string): boolean;
}

export function subjectReport(rounds: RoundRecord[], now: number, lookup: Lookup): SubjectStat[] {
  const by = new Map<SubjectId, RoundRecord[]>();
  for (const r of rounds) {
    const island = lookup.island(r.game);
    if (island === undefined || lookup.fun(r.game)) continue;
    const s = subjectOf(r.game, island, r.lang);
    if (!s) continue;
    by.set(s, [...(by.get(s) ?? []), r]);
  }
  const out: SubjectStat[] = [];
  for (const subject of SUBJECTS) {
    const rs = (by.get(subject) ?? []).slice().sort((a, b) => a.at - b.at);
    if (rs.length === 0) continue;
    const games = new Map<string, RoundRecord[]>();
    for (const r of rs) games.set(r.game, [...(games.get(r.game) ?? []), r]);
    const stats: GameStat[] = [...games.entries()].map(([game, g]) => ({
      game,
      rounds: g.length,
      seconds: Math.round(g.reduce((n, r) => n + r.duration, 0) / 1000),
      accuracy: accuracyOf(g.slice(-5)),
      stars: g.reduce((n, r) => n + r.stars, 0),
    }));
    const judged = stats.filter((g) => g.rounds >= MIN_ROUNDS && g.accuracy !== null);
    judged.sort((a, b) => b.accuracy! - a.accuracy! || b.rounds - a.rounds);
    const strongest = judged[0];
    const weakest = judged.length > 1 && judged[judged.length - 1].accuracy! < judged[0].accuracy! ? judged[judged.length - 1] : undefined;
    const within = (from: number, to: number) => rs.filter((r) => r.at > now - to * DAY && r.at <= now - from * DAY);
    const last7 = accuracyOf(within(0, 7));
    const before7 = accuracyOf(within(7, 14));
    const hardestRank = Math.max(...rs.map((r) => levelRank(r.challenge)));
    // the times tables: the table that went worst
    const tables = new Map<number, RoundRecord[]>();
    for (const r of rs) if (r.game === 'tables' && /^\d+$/.test(r.item)) tables.set(Number(r.item), [...(tables.get(Number(r.item)) ?? []), r]);
    const weakTables = [...tables.entries()]
      .map(([n, g]) => ({ n, a: accuracyOf(g.slice(-3)), rounds: g.length }))
      .filter((x) => x.a !== null && x.a < 0.75)
      .sort((a, b) => a.a! - b.a!)
      .slice(0, 3)
      .map((x) => x.n)
      .sort((a, b) => a - b);
    out.push({
      subject,
      rounds: rs.length,
      seconds: stats.reduce((n, g) => n + g.seconds, 0),
      stars: stats.reduce((n, g) => n + g.stars, 0),
      last7,
      last30: accuracyOf(within(0, 30)),
      before7,
      trend: trendOf(last7, before7),
      strongest,
      weakest,
      games: stats.sort((a, b) => b.rounds - a.rounds),
      hardest: hardestRank >= 0 ? CHALLENGES[hardestRank] : undefined,
      weakTables,
      lastAt: rs[rs.length - 1].at,
    });
  }
  return out;
}
