// The report card of one child for one period: a row for every subject. Pure.
import { capsCode, type CapsCode } from './caps';
import { computeMarks, type MarkedTask, type MarkRound, type MarksContext, type SubjectMark } from './model';
import { emptyProgress, type CourseProgress } from './course';
import { MARK_SUBJECTS, type MarkSubject } from './subjects';
import type { Period } from './terms';

export interface ReportRow {
  subject: MarkSubject;
  /** null when nothing was played or marked in the period */
  mark: SubjectMark | null;
  progress: CourseProgress;
}

export interface PeriodReport {
  period: Period;
  rows: ReportRow[];
  rounds: number;
  seconds: number;
  /** the mean of the subject marks that exist */
  overall: { percent: number; code: CapsCode } | null;
}

export function periodReport(
  rounds: readonly MarkRound[],
  tasks: readonly MarkedTask[],
  ctx: MarksContext,
  now: number,
  period: Period,
  progress: ReadonlyMap<MarkSubject, CourseProgress>,
): PeriodReport {
  const marks = computeMarks(rounds, tasks, ctx, now, { from: period.from, to: period.to });
  const rows: ReportRow[] = MARK_SUBJECTS.map((subject) => ({ subject, mark: marks.find((m) => m.subject === subject) ?? null, progress: progress.get(subject) ?? emptyProgress() }));
  const marked = rows.map((r) => r.mark?.percent).filter((x): x is number => typeof x === 'number');
  const percent = marked.length ? Math.round(marked.reduce((n, x) => n + x, 0) / marked.length) : null;
  return {
    period,
    rows,
    rounds: rows.reduce((n, r) => n + (r.mark?.rounds ?? 0), 0),
    seconds: rows.reduce((n, r) => n + (r.mark?.seconds ?? 0), 0),
    overall: percent === null ? null : { percent, code: capsCode(percent) },
  };
}
