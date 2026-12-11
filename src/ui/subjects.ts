// The parents' report by subject: for each school subject how much was played,
// how it goes, and a short suggestion; and a summary to copy. All on the device.
import type { Profile, RoundRecord } from '../db';
import { game as gameOf } from '../games/registry';
import { lang, t, ui } from '../i18n';
import { GRADE_LABEL } from '../levels';
import { minutesText } from '../playtime';
import type { Report } from '../progress';
import { SUBJECT_NAME, subjectLines, suggestion, summaryText } from '../subjects-text';
import { subjectReport, type SubjectStat } from '../subjects';
import { button, h, icon, pic } from './dom';

const SUBJECT_PIC: Record<string, string> = {
  reading: 'open-book', english: 'speech-balloon', afrikaans: 'books', zulu: 'handshake', maths: 'abacus', science: 'test-tube', biology: 'seedling', technology: 'gear', geography: 'compass', history: 'classical-building',
  social: 'mountain', life: 'soap', creative: 'artist-palette', thinking: 'brain', bible: 'open-book',
};

export function subjectCard(p: Profile, rounds: RoundRecord[], r: Report, now: number): HTMLElement {
  const stats = subjectReport(rounds, now, {
    island: (id) => gameOf(id)?.island,
    fun: (id) => !!gameOf(id)?.fun,
  });
  const steps = new Map<string, { now: number; min: number; max: number }>();
  for (const i of r.islands) for (const g of i.games) if (g.step) steps.set(g.game, g.step);
  const gameName = (id: string) => t(gameOf(id)?.title ?? 'gameSums');
  const ctx = { name: p.name, l: lang(), gameName, step: (id: string) => steps.get(id), minutes: minutesText };

  const card = h('section', { class: 'card subjects-card', 'data-subjects': stats.length }, h('h2', {}, ui('bySubject')), h('small', {}, ui('bySubjectHint')));
  if (stats.length === 0) card.append(h('p', { class: 'empty' }, ui('nothingYet')));
  for (const s of stats) card.append(oneSubject(s, ctx, p));

  const text = summaryText(stats, {
    ...ctx,
    age: GRADE_LABEL[p.age],
    date: new Date(now).toLocaleDateString(lang() === 'af' ? 'af-ZA' : 'en-ZA', { day: 'numeric', month: 'long', year: 'numeric' }),
    rounds: r.rounds,
    time: minutesText(r.seconds),
    days: r.days,
  });
  const box = h('textarea', { class: 'summary-text', readonly: true, rows: 8, 'aria-label': ui('copySummary') });
  box.value = text;
  box.hidden = true;
  const note = h('p', { class: 'note copy-note', role: 'status' });
  const copy = button('primary copy-summary', async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      box.hidden = false;
      box.focus();
      box.select();
      try {
        ok = document.execCommand('copy');
      } catch { /* the parent copies by hand */ }
    }
    note.textContent = ok ? ui('copied') : ui('copyFailed');
    if (!ok) box.hidden = false;
  }, icon('check'), ui('copySummary'));
  const print = button('plain print-summary', () => {
    document.body.classList.add('printing-summary');
    box.hidden = false;
    window.print();
    document.body.classList.remove('printing-summary');
  }, ui('printSummary'));
  card.append(
    h('div', { class: 'summary-actions' }, copy, print),
    note,
    box,
    h('details', { class: 'caps-note' }, h('summary', {}, ui('capsTitle')), h('p', {}, ui('capsNote'))),
  );
  return card;
}

function oneSubject(s: SubjectStat, ctx: Parameters<typeof subjectLines>[1], p: Profile): HTMLElement {
  const lines = subjectLines(s, ctx);
  const el = h('div', { class: 'subject', 'data-subject': s.subject, 'data-rounds': s.rounds, 'data-trend': s.trend ?? '' },
    h('h3', {}, pic(SUBJECT_PIC[s.subject], 'subject-pic'), ui(SUBJECT_NAME[s.subject])),
    h('ul', { class: 'subject-lines' }, ...lines.map((l) => h('li', {}, l))),
    h('p', { class: 'subject-tip' }, h('strong', {}, `${ui('subjectTip')}: `), suggestion(s, p.name, ctx.gameName, ctx.l)));
  return el;
}
