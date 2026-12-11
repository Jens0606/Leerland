// The words of the parents' report by subject: the plain-language suggestion
// for each subject, and the summary a parent can copy. No screen in here.
import { ui, type Lang, type UiKey } from './i18n';
import { CHALLENGE_SAY } from './levels';
import { SAY } from './i18n';
import type { SubjectId, SubjectStat } from './subjects';

export const SUBJECT_NAME: Record<SubjectId, UiKey> = {
  reading: 'subjectReading', english: 'subjectEnglish', afrikaans: 'subjectAfrikaans', zulu: 'subjectZulu', maths: 'subjectMaths',
  science: 'subjectScience', biology: 'subjectBiology', technology: 'subjectTechnology', geography: 'subjectGeography', history: 'subjectHistory', social: 'subjectSocial', life: 'subjectLife', creative: 'subjectCreative', thinking: 'subjectThinking', bible: 'subjectBible',
};

export const SUBJECT_TIP: Record<SubjectId, UiKey> = {
  reading: 'tipReading', english: 'tipEnglish', afrikaans: 'tipAfrikaans', zulu: 'tipZulu', maths: 'tipMaths',
  science: 'tipScience', biology: 'tipBiology', technology: 'tipTechnology', geography: 'tipGeography', history: 'tipHistory', social: 'tipSocial', life: 'tipLife', creative: 'tipCreative', thinking: 'tipThinking', bible: 'tipBible',
};

/** Below this share right, a game is one to practise; from this share up, it goes well. */
export const PRACTISE_BELOW = 0.6;
export const WELL_FROM = 0.8;
/** Fewer rounds than this in a subject: too early to say much. */
export const FEW_ROUNDS = 3;

const pct = (x: number) => Math.round(x * 100);

/** "6 and 7", "6, 7 and 9" */
function listOf(numbers: number[], l: Lang): string {
  if (numbers.length <= 1) return numbers.join('');
  const and = l === 'af' ? 'en' : 'and';
  return `${numbers.slice(0, -1).join(', ')} ${and} ${numbers[numbers.length - 1]}`;
}

/** One or two short sentences for the parent: what to do together next. */
export function suggestion(s: SubjectStat, name: string, gameName: (id: string) => string, l: Lang): string {
  const tip = ui(SUBJECT_TIP[s.subject], undefined, l);
  if (s.weakTables.length) return ui('suggTables', { tables: listOf(s.weakTables, l) }, l);
  if (s.rounds < FEW_ROUNDS) return ui('suggFew', { tip }, l);
  if (s.weakest && s.weakest.accuracy !== null && s.weakest.accuracy < PRACTISE_BELOW) return ui('suggPractice', { game: gameName(s.weakest.game), name, tip }, l);
  if (s.trend === 'down') return ui('suggDown', { tip }, l);
  const overall = s.last30 ?? s.last7;
  if (overall !== null && overall >= WELL_FROM) return ui('suggWell', { name, tip }, l);
  return ui('suggSteady', { tip }, l);
}

export interface SummaryContext {
  name: string;
  age: string;
  /** shown in the heading, like "14 March 2026" */
  date: string;
  rounds: number;
  time: string;
  days: number;
  l: Lang;
  gameName: (id: string) => string;
  /** the highest step of difficulty reached in a game, where the game has steps */
  step: (id: string) => { now: number; min: number; max: number } | undefined;
}

/** The lines of one subject (also shown on the screen). */
export function subjectLines(s: SubjectStat, c: Pick<SummaryContext, 'name' | 'l' | 'gameName' | 'step'> & { minutes: (seconds: number) => string }): string[] {
  const { l } = c;
  const lines: string[] = [];
  lines.push(`${ui(s.rounds === 1 ? 'roundsOne' : 'roundsN', { n: s.rounds }, l)}, ${c.minutes(s.seconds)}`);
  const trend = s.trend === 'up' ? ui('trendUp', undefined, l) : s.trend === 'down' ? ui('trendDown', undefined, l) : s.trend === 'flat' ? ui('trendFlat', undefined, l) : '';
  lines.push(s.last7 === null ? `${ui('subjectLast7', { n: '–' }, l)}` : `${ui('subjectLast7', { n: pct(s.last7) }, l)}${trend ? ` (${trend})` : ''}`);
  lines.push(s.last30 === null ? ui('subjectLast30', { n: '–' }, l) : ui('subjectLast30', { n: pct(s.last30) }, l));
  if (s.strongest?.accuracy != null) lines.push(ui('subjectStrongest', { game: c.gameName(s.strongest.game), n: pct(s.strongest.accuracy) }, l));
  if (s.weakest?.accuracy != null) lines.push(ui('subjectWeakest', { game: c.gameName(s.weakest.game), n: pct(s.weakest.accuracy) }, l));
  if (s.hardest) lines.push(ui('subjectHardest', { name: SAY[CHALLENGE_SAY[s.hardest]][l] }, l));
  let far: { game: string; a: number; b: number; part: number } | undefined;
  for (const g of s.games) {
    const st = c.step(g.game);
    if (!st || st.max === st.min) continue;
    const part = (st.now - st.min) / (st.max - st.min);
    if (!far || part > far.part) far = { game: g.game, a: st.now, b: st.max, part };
  }
  if (far) lines.push(ui('subjectFurthest', { game: c.gameName(far.game), a: far.a, b: far.b }, l));
  return lines;
}

/** Plain text for a message or a note: everything stays on the device until the parent sends it. */
export function summaryText(stats: SubjectStat[], c: SummaryContext & { minutes: (seconds: number) => string }): string {
  const out: string[] = [ui('summaryHeading', { name: c.name, age: c.age, date: c.date }, c.l), ui('summaryTotals', { rounds: c.rounds, time: c.time, days: c.days }, c.l), ''];
  for (const s of stats) {
    out.push(ui(SUBJECT_NAME[s.subject], undefined, c.l).toUpperCase());
    for (const line of subjectLines(s, c)) out.push(`- ${line}`);
    out.push(`- ${ui('subjectTip', undefined, c.l)}: ${suggestion(s, c.name, c.gameName, c.l)}`);
    out.push('');
  }
  out.push(ui('capsNote', undefined, c.l), '', ui('summaryFooter', undefined, c.l));
  return out.join('\n');
}
