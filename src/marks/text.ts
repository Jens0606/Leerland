// The words of the report card: the tip for a subject, and the text a parent can copy or print. Pure.
import { ui, type Lang } from '../i18n';
import { CAPS_BANDS, capsBand } from './caps';
import { capsSubjectName, type CoverageSubject } from './coverage';
import { MARK_SUBJECT_NAME } from './subjects';
import type { PeriodReport, ReportRow } from './report';
import type { TopicMark } from './model';
import { TIER_IDS } from './course';

export type TopicLabel = (key: string) => string;

/** A plain sentence for the parent about what to do next in a subject. */
export function tipFor(row: ReportRow, topicLabel: TopicLabel, l: Lang): string {
  const m = row.mark;
  const subject = MARK_SUBJECT_NAME[row.subject][l];
  if (!m || m.percent === null) return ui('tipNone', { subject }, l);
  const target: TopicMark | undefined = m.weakest ?? m.strongest;
  const topic = target ? topicLabel(target.key) : subject;
  const p = target?.percent ?? m.percent;
  return ui(p < 50 ? 'tipLow' : p < 70 ? 'tipMid' : 'tipHigh', { topic }, l);
}

export const trendWord = (t: 'up' | 'down' | 'flat' | null, l: Lang): string =>
  t === 'up' ? ui('rcTrendUp', undefined, l) : t === 'down' ? ui('rcTrendDown', undefined, l) : t === 'flat' ? ui('rcTrendFlat', undefined, l) : ui('rcTrendNone', undefined, l);

export const trendArrow = (t: 'up' | 'down' | 'flat' | null): string => (t === 'up' ? '↑' : t === 'down' ? '↓' : t === 'flat' ? '→' : '·');

export function levelsLine(row: ReportRow, l: Lang): string {
  const [easy, medium, hard] = TIER_IDS.map((t) => row.progress.tiers[t]);
  return ui('courseLevels', { easy, medium, hard }, l);
}

export function tasksLine(row: ReportRow, l: Lang): string | null {
  const n = row.mark?.tasks ?? 0;
  return n === 0 ? null : ui(n === 1 ? 'includesTasks' : 'includesTasksN', { n }, l);
}

export interface TextContext {
  name: string;
  age: string;
  date: string;
  periodName: string;
  l: Lang;
  topicLabel: TopicLabel;
  minutes: (seconds: number) => string;
  coverage?: CoverageSubject[];
}

/** The report card as plain text for a message or a note. Nothing leaves the device until the parent sends it. */
export function reportText(r: PeriodReport, c: TextContext): string {
  const { l } = c;
  const out: string[] = [ui('reportTextHeading', { name: c.name, age: c.age, period: c.periodName }, l), ui('reportDate', { date: c.date }, l)];
  if (r.overall) out.push(ui('reportOverall', { n: r.overall.percent, code: r.overall.code, name: capsBand(r.overall.code).name[l] }, l));
  out.push('');
  for (const row of r.rows) {
    const m = row.mark;
    const head = MARK_SUBJECT_NAME[row.subject][l].toUpperCase();
    if (!m || (m.rounds === 0 && m.tasks === 0 && row.progress.tiers.gentle + row.progress.tiers.normal + row.progress.tiers.hard === 0)) continue;
    const mark = m.percent === null ? ui('reportNoMark', undefined, l) : `${m.percent}%, ${ui('reportCode', undefined, l)} ${m.code} ${capsBand(m.code!).name[l]}`;
    out.push(`${head}: ${mark}`);
    out.push(`- ${trendWord(m.trend, l)}; ${c.minutes(m.seconds)}; ${ui(m.rounds === 1 ? 'roundsOne' : 'roundsN', { n: m.rounds }, l)}`);
    const t = tasksLine(row, l);
    if (t) out.push(`- ${t}`);
    out.push(`- ${levelsLine(row, l)}`);
    if (row.progress.unitsTotal) out.push(`- ${ui('courseUnits', { a: row.progress.unitsDone, b: row.progress.unitsTotal }, l)}`);
    if (m.strongest?.percent != null) out.push(`- ${ui('topicStrongest', { topic: c.topicLabel(m.strongest.key), n: m.strongest.percent }, l)}`);
    if (m.weakest?.percent != null) out.push(`- ${ui('topicWeakest', { topic: c.topicLabel(m.weakest.key), n: m.weakest.percent }, l)}`);
    out.push(`- ${tipFor(row, c.topicLabel, l)}`);
    out.push('');
  }
  if (c.coverage?.length) {
    out.push(ui('coverTitle', undefined, l).toUpperCase());
    for (const s of c.coverage) out.push(`- ${capsSubjectName(s.subject, l)}: ${ui('coverOf', { a: s.covered, b: s.total, c: s.total - s.covered }, l)}`);
    out.push('');
  }
  out.push(ui('scaleTitle', undefined, l));
  for (const b of CAPS_BANDS) out.push(`${b.code} ${b.name[l]} ${b.from}–${b.to}%`);
  out.push('', ui('reportMethod', undefined, l));
  return out.join('\n');
}
