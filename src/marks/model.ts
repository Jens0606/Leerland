// The marks model: from the finished rounds (and the tasks a parent has marked) to a mark in
// percent and a CAPS code for each subject, and for each topic in it. Pure: no screen, no storage.
//
// How a mark is made:
//  - a TOPIC is a unit of a deep course, or a game (the context says which a round belongs to);
//  - of the last RECENT_ROUNDS rounds of a topic that asked questions, the BEST_ROUNDS best ones count;
//  - each counted round gives "right at the first try" and "asked", both multiplied by a weight:
//      weight = how hard (the setting, and the level on the map) × how recent (half-life 30 days);
//    so the mark is  sum(weight × right) / sum(weight × asked);
//  - a topic shows a mark only when the counted rounds asked at least MIN_TOPIC_QUESTIONS questions;
//  - the mark of a SUBJECT is the mean of its topic marks, each weighted by the questions it counted
//    (at most SUBJECT_CAP, so that one topic cannot drown the others); a task marked by the parent
//    is a topic of its own that weighs TASK_WEIGHT questions; a subject shows a mark from MIN_SUBJECT_QUESTIONS.
import { capsCode, wholePercent, type CapsCode } from './caps';
import type { MarkSubject } from './subjects';

export const RECENT_ROUNDS = 6;
export const BEST_ROUNDS = 3;
export const MIN_TOPIC_QUESTIONS = 8;
export const MIN_SUBJECT_QUESTIONS = 10;
export const SUBJECT_CAP = 30;
/** A task marked by a parent weighs as much as this many questions. */
export const TASK_WEIGHT = 10;
export const HALF_LIFE_DAYS = 30;
/** Least weight of an old round. */
export const MIN_RECENCY = 0.25;
/** A change of this many points in a fortnight is a trend. */
export const TREND_POINTS = 5;
export const TREND_DAYS = 14;
const DAY = 86_400_000;

/** The part of a finished round that a mark needs (a RoundRecord fits). */
export interface MarkRound {
  game: string;
  item?: string;
  lang: 'af' | 'en';
  /** the age band the round was played at */
  age?: string;
  /** the setting (the tier): gentle, normal, hard (older records also have veryhard and extreme) */
  challenge: string;
  /** the level of the map that was played, when known */
  level?: number;
  total: number;
  firstTry: number;
  /** milliseconds */
  duration: number;
  at: number;
}

/** A task that a parent has marked, as the model needs it. */
export interface MarkedTask {
  id: string;
  subject: MarkSubject;
  /** 0 to 100 */
  percent: number;
  at: number;
}

export interface MarksContext {
  subjectOf(r: MarkRound): MarkSubject | null;
  /** the topic key of a round: "unit:<id>" or "game:<id>" */
  topicOf(r: MarkRound): string;
}

/** The weight of a setting: the harder it is, the more it counts (older settings are kept for old records). */
export function settingWeight(challenge: string): number {
  const w: Record<string, number> = { gentle: 1, normal: 1.25, hard: 1.5, veryhard: 1.75, extreme: 2 };
  return w[challenge] ?? 1;
}

/** The weight of a level of the map (1 to 100): up to a quarter more at the top. */
export function levelWeight(level: number | undefined): number {
  if (level === undefined || !(level >= 1)) return 1;
  return 1 + (0.25 * (Math.min(100, level) - 1)) / 99;
}

export function recencyWeight(at: number, asOf: number): number {
  const days = Math.max(0, (asOf - at) / DAY);
  return Math.max(MIN_RECENCY, Math.pow(0.5, days / HALF_LIFE_DAYS));
}

export const roundWeight = (r: MarkRound, asOf: number): number => settingWeight(r.challenge) * levelWeight(r.level) * recencyWeight(r.at, asOf);

const right = (r: MarkRound) => Math.max(0, Math.min(r.firstTry, r.total));

export interface TopicMark {
  key: string;
  subject: MarkSubject;
  /** the mark, 0 to 100, whole; null when too little was asked */
  percent: number | null;
  code: CapsCode | null;
  /** questions that counted */
  questions: number;
  /** all rounds of the topic in the period, and the time they took (seconds) */
  rounds: number;
  seconds: number;
  lastAt: number;
  /** a task that a parent marked (the mark is the parent's) */
  byParent: boolean;
}

/** The mark of one topic from its rounds (any order), as it stood at `asOf`. */
export function topicMark(rs: readonly MarkRound[], asOf: number): { percent: number | null; questions: number } {
  const asked = rs.filter((r) => r.total > 0 && r.at <= asOf).sort((a, b) => b.at - a.at).slice(0, RECENT_ROUNDS);
  const best = asked
    .map((r) => ({ r, score: right(r) / r.total }))
    .sort((a, b) => b.score - a.score || b.r.at - a.r.at)
    .slice(0, BEST_ROUNDS)
    .map((x) => x.r);
  const questions = best.reduce((n, r) => n + r.total, 0);
  if (questions < MIN_TOPIC_QUESTIONS) return { percent: null, questions };
  let num = 0;
  let den = 0;
  for (const r of best) {
    const w = roundWeight(r, asOf);
    num += w * right(r);
    den += w * r.total;
  }
  return { percent: den > 0 ? wholePercent((100 * num) / den) : null, questions };
}

export interface SubjectMark {
  subject: MarkSubject;
  /** the mark, 0 to 100, whole; null when too little was asked */
  percent: number | null;
  code: CapsCode | null;
  rounds: number;
  seconds: number;
  /** rounds with questions, and the questions that counted */
  questions: number;
  topics: TopicMark[];
  strongest?: TopicMark;
  weakest?: TopicMark;
  trend: 'up' | 'down' | 'flat' | null;
  /** how many tasks a parent marked, and their mean mark */
  tasks: number;
  taskPercent: number | null;
  lastAt: number;
}

export interface Window {
  from: number;
  to: number;
}

const inWindow = (at: number, w: Window) => at >= w.from && at < w.to;

/** Marks of the subjects that have rounds or tasks in the window. `now` is where recency is counted from (not past the end of the window). */
export function computeMarks(rounds: readonly MarkRound[], tasks: readonly MarkedTask[], ctx: MarksContext, now: number, w: Window = { from: 0, to: Infinity }): SubjectMark[] {
  const asOf = Math.min(now, w.to - 1);
  return buildMarks(rounds, tasks, ctx, w, asOf, true);
}

function buildMarks(rounds: readonly MarkRound[], tasks: readonly MarkedTask[], ctx: MarksContext, w: Window, asOf: number, withTrend: boolean): SubjectMark[] {
  const bySubject = new Map<MarkSubject, Map<string, MarkRound[]>>();
  const mine: MarkRound[] = [];
  for (const r of rounds) {
    if (!inWindow(r.at, w) || r.at > asOf) continue;
    const s = ctx.subjectOf(r);
    if (!s) continue;
    mine.push(r);
    const topics = bySubject.get(s) ?? new Map<string, MarkRound[]>();
    const key = ctx.topicOf(r);
    topics.set(key, [...(topics.get(key) ?? []), r]);
    bySubject.set(s, topics);
  }
  const taskBy = new Map<MarkSubject, MarkedTask[]>();
  for (const t of tasks) if (inWindow(t.at, w) && t.at <= asOf) taskBy.set(t.subject, [...(taskBy.get(t.subject) ?? []), t]);

  const out: SubjectMark[] = [];
  const subjects = new Set<MarkSubject>([...bySubject.keys(), ...taskBy.keys()]);
  for (const subject of subjects) {
    const topics: TopicMark[] = [];
    for (const [key, rs] of bySubject.get(subject) ?? []) {
      const m = topicMark(rs, asOf);
      topics.push({
        key,
        subject,
        percent: m.percent,
        code: m.percent === null ? null : capsCode(m.percent),
        questions: m.questions,
        rounds: rs.length,
        seconds: Math.round(rs.reduce((n, r) => n + Math.max(0, r.duration), 0) / 1000),
        lastAt: Math.max(...rs.map((r) => r.at)),
        byParent: false,
      });
    }
    const ts = taskBy.get(subject) ?? [];
    for (const t of ts) {
      const percent = wholePercent(t.percent);
      topics.push({ key: `task:${t.id}`, subject, percent, code: capsCode(percent), questions: TASK_WEIGHT, rounds: 0, seconds: 0, lastAt: t.at, byParent: true });
    }
    let num = 0;
    let den = 0;
    for (const tp of topics) {
      if (tp.percent === null) continue;
      const wt = Math.min(tp.questions, tp.byParent ? TASK_WEIGHT : SUBJECT_CAP);
      num += wt * tp.percent;
      den += wt;
    }
    const counted = topics.reduce((n, tp) => (tp.percent === null ? n : n + tp.questions), 0);
    const percent = den > 0 && counted >= MIN_SUBJECT_QUESTIONS ? wholePercent(num / den) : null;
    const marked = topics.filter((x) => x.percent !== null);
    const sorted = marked.slice().sort((a, b) => b.percent! - a.percent! || b.questions - a.questions);
    const strongest = sorted[0];
    const weakest = sorted.length > 1 && sorted[sorted.length - 1].percent! < sorted[0].percent! ? sorted[sorted.length - 1] : undefined;
    let trend: SubjectMark['trend'] = null;
    if (withTrend && percent !== null) {
      const earlier = asOf - TREND_DAYS * DAY;
      const before = buildMarks(rounds, tasks, ctx, w, earlier, false).find((x) => x.subject === subject)?.percent ?? null;
      if (before !== null) trend = percent - before >= TREND_POINTS ? 'up' : before - percent >= TREND_POINTS ? 'down' : 'flat';
    }
    const subjectRounds = bySubject.get(subject) ? [...bySubject.get(subject)!.values()].flat() : [];
    out.push({
      subject,
      percent,
      code: percent === null ? null : capsCode(percent),
      rounds: subjectRounds.length,
      seconds: topics.reduce((n, tp) => n + tp.seconds, 0),
      questions: counted,
      topics: topics.sort((a, b) => b.lastAt - a.lastAt),
      strongest,
      weakest,
      trend,
      tasks: ts.length,
      taskPercent: ts.length ? wholePercent(ts.reduce((n, t) => n + t.percent, 0) / ts.length) : null,
      lastAt: Math.max(0, ...topics.map((x) => x.lastAt)),
    });
  }
  return out;
}
