// The report card in the parents' area: a term-style report for one child, with a mark and a CAPS code
// for every subject, the topics behind each mark, how much of the school curriculum is covered, and the
// offline tasks that a parent marks. It can be printed or copied as text; nothing leaves the device.
import { back, parentIsUnlocked, replace, state, unlockParent, type Screen } from '../app';
import { lang, ui } from '../i18n';
import { GRADE_LABEL } from '../levels';
import { minutesText } from '../playtime';
import { CAPS_BANDS, capsBand } from '../marks/caps';
import { capsSubjectName, type CoverageSubject } from '../marks/coverage';
import { loadReportData, markedTasks, type ReportData } from '../marks/data';
import { periodReport, type PeriodReport, type ReportRow } from '../marks/report';
import { MARK_SUBJECT_NAME, MARK_SUBJECT_PIC } from '../marks/subjects';
import { periodsAt, type Period, type PeriodId } from '../marks/terms';
import { levelsLine, reportText, tasksLine, tipFor, trendArrow, trendWord } from '../marks/text';
import type { TaskStore } from '../marks/tasks';
import { avatar, topBar } from './common';
import { button, h, pic } from './dom';
import { tasksSection } from './offline-tasks';
import '../marks/marks.css';

const periodName = (p: Period): string => (p.id === 'all' ? ui('periodAll') : p.term ? `${ui(p.id === 'term' ? 'periodTerm' : 'periodLast')} (${ui('termName', { n: p.term.term, year: p.term.year })})` : '');

function subjectRow(row: ReportRow, data: ReportData): HTMLElement {
  const l = lang();
  const m = row.mark;
  const empty = !m;
  const percent = m?.percent ?? null;
  const code = m?.code ?? null;
  const played = !!m && (m.rounds > 0 || m.tasks > 0);
  const el = h('details', { class: `rc-subject${empty ? ' empty' : ''}`, 'data-subject': row.subject, 'data-percent': percent ?? '', 'data-code': code ?? '', 'data-rounds': m?.rounds ?? 0 });
  const bar = h('span', { class: 'rc-bar', role: 'img', 'aria-label': percent === null ? ui('reportNoMark') : `${percent}%` }, h('i', { style: `width:${percent ?? 0}%`, class: code ? `code-${code}` : '' }));
  el.append(h('summary', {},
    h('span', { class: 'rc-name' }, pic(MARK_SUBJECT_PIC[row.subject], 'rc-pic'), MARK_SUBJECT_NAME[row.subject][l]),
    h('span', { class: 'rc-mark' }, percent === null ? (played ? ui('reportNoMark') : '–') : `${percent}%`),
    h('span', { class: `rc-code ${code ? `code-${code}` : 'none'}`, title: code ? capsBand(code).name[l] : '' }, code ? String(code) : '–'),
    h('span', { class: `rc-trend ${m?.trend ?? 'none'}`, title: trendWord(m?.trend ?? null, l) }, trendArrow(m?.trend ?? null)),
    bar,
    h('span', { class: 'rc-meta' }, played ? `${minutesText(m!.seconds)} · ${ui(m!.rounds === 1 ? 'roundsOne' : 'roundsN', { n: m!.rounds })}` : '')));
  const detail = h('div', { class: 'rc-detail' });
  if (code) detail.append(h('p', { class: 'rc-band' }, h('strong', {}, `${code} ${capsBand(code).name[l]}: `), capsBand(code).say[l]));
  const tl = tasksLine(row, l);
  if (tl) detail.append(h('p', { class: 'rc-parent-note' }, h('span', { class: 'by-parent' }, ui('markByParent')), ` ${tl}`));
  detail.append(h('p', { class: 'rc-levels' }, levelsLine(row, l)));
  if (row.progress.unitsTotal) detail.append(h('p', { class: 'rc-units' }, ui('courseUnits', { a: row.progress.unitsDone, b: row.progress.unitsTotal })));
  if (m?.strongest?.percent != null) detail.append(h('p', { class: 'rc-strong' }, ui('topicStrongest', { topic: data.topicLabel(m.strongest.key), n: m.strongest.percent })));
  if (m?.weakest?.percent != null) detail.append(h('p', { class: 'rc-weak' }, ui('topicWeakest', { topic: data.topicLabel(m.weakest.key), n: m.weakest.percent })));
  detail.append(h('p', { class: 'subject-tip rc-tip' }, tipFor(row, data.topicLabel, l)));
  const topics = h('ul', { class: 'rc-topics' });
  for (const tp of m?.topics ?? []) {
    topics.append(h('li', { class: 'rc-topic', 'data-topic': tp.key, 'data-percent': tp.percent ?? '' },
      h('span', { class: 'rc-topic-name' }, data.topicLabel(tp.key), tp.byParent ? h('span', { class: 'by-parent' }, ui('markByParent')) : null),
      h('span', { class: 'rc-topic-mark' }, tp.percent === null ? ui('reportNoMark') : `${tp.percent}%`),
      tp.code ? h('span', { class: `rc-code small code-${tp.code}` }, String(tp.code)) : null,
      h('small', {}, tp.byParent ? ui('topicMarkTask') : ui('topicQuestions', { n: tp.questions }))));
  }
  detail.append(h('h4', {}, ui('topicsTitle')), m?.topics.length ? topics : h('p', { class: 'empty' }, ui('topicsNone')));
  el.append(detail);
  return el;
}

function coverageCard(cov: CoverageSubject[]): HTMLElement {
  const l = lang();
  const card = h('section', { class: 'card rc-coverage', 'data-section': 'coverage' }, h('h2', {}, ui('coverTitle')), h('small', {}, ui('coverHint')));
  if (cov.length === 0) card.append(h('p', { class: 'empty' }, ui('coverNone')));
  for (const s of cov) {
    const pct = s.total ? Math.round((100 * s.covered) / s.total) : 0;
    const det = h('details', { class: 'rc-cover-subject', 'data-subject': s.subject, 'data-covered': s.covered, 'data-total': s.total },
      h('summary', {}, h('span', { class: 'rc-name' }, capsSubjectName(s.subject, l)), h('span', { class: 'rc-cover-count' }, ui('coverOf', { a: s.covered, b: s.total, c: s.total - s.covered })),
        h('span', { class: 'rc-bar' }, h('i', { style: `width:${pct}%` }))));
    for (const g of s.grades) {
      det.append(h('h4', {}, `${ui('coverGrade', { n: g.grade })} · ${g.covered}/${g.total}`));
      for (const t of g.terms) {
        det.append(h('p', { class: 'rc-term' }, t.term ? ui('coverTerm', { n: t.term }) : ui('coverNoTerm')),
          h('ul', { class: 'rc-cover-topics' }, ...t.topics.map((x) => h('li', { class: x.covered ? 'covered' : 'todo', 'data-covered': String(x.covered) }, h('span', { class: 'mark' }, x.covered ? '✓' : '○'), x.topic, h('small', {}, ` ${x.covered ? ui('coverDone') : ui('coverTodo')}`)))));
      }
    }
    card.append(det);
  }
  return card;
}

/** "1 sterre" becomes "1 ster": the one-of-a-kind words of the zoo lines (the templates are written for many). */
const ONES: Array<[RegExp, string]> = [[/\b1 sterre\b/g, '1 ster'], [/\b1 stars\b/g, '1 star'], [/\b1 soorte diere\b/g, '1 soort dier'], [/\b1 kinds of animals\b/g, '1 kind of animal'], [/\b1 gaste\b/g, '1 gas'], [/\b1 guests\b/g, '1 guest'], [/\b1 dae oop\b/g, '1 dag oop'], [/\b1 days open\b/g, '1 day open'], [/\b1 soorte ooit\b/g, '1 soort ooit'], [/\b1 kinds ever\b/g, '1 kind ever']];
export const ones = (text: string): string => ONES.reduce((t, [re, to]) => t.replace(re, to), text);
export async function reportScreen(args: string[]): Promise<Screen> {
  const p = state.profiles.find((x) => x.id === args[0]);
  if (!parentIsUnlocked() || !p) {
    replace('/parents');
    return { el: h('main', {}) };
  }
  unlockParent();
  const now = Date.now();
  const data = await loadReportData(p);
  const zoo = await import('../zoo/state').then((m) => m.loadZoo(p.id)).catch(() => null);
  const zooStarted = Boolean(zoo && (zoo.animals.length > 0 || zoo.stats.guestsTotal > 0 || zoo.stats.rounds > 0));
  const zooLine = !zoo ? '' : zooStarted ? ones(ui('reportZooLine', { stars: zoo.bestStars || zoo.stars, species: new Set(zoo.animals.map((a) => a.sp)).size, guests: zoo.stats.guestsTotal })) : ui('reportZooNone');
  // the farm: how much water learning brought, and the small daily tasks (only what a grown-up wants to know, in one line)
  const farm = await import('../farm/store').then((m) => m.loadFarm(p.id)).catch(() => null);
  const farmLevel = farm ? (await import('../farm/logic').catch(() => null))?.farmLevel : undefined;
  const farmLine = !farm || !farmLevel ? '' : farm.welcomed ? ui('reportFarmLine', { level: farmLevel(farm), water: farm.life?.learned ?? 0, tasks: farm.life?.tasks ?? 0, days: farm.life?.allDays ?? 0 }) : ui('reportFarmNone');
  const periods = periodsAt(now);
  let current: PeriodId = 'term';
  let store: TaskStore = data.store;

  const body = h('div', { class: 'rc-body' });
  const tabs = h('div', { class: 'segmented rc-periods', role: 'tablist' });
  const note = h('p', { class: 'note copy-note', role: 'status' });
  const box = h('textarea', { class: 'summary-text rc-text', readonly: true, rows: 10, 'aria-label': ui('reportCopy') });
  box.hidden = true;
  let text = '';

  // (a mark that was just saved is later than the moment the screen opened, so the clock is read again)
  const reportOf = (period: Period): PeriodReport => periodReport(data.rounds, markedTasks(store), data.ctx, Math.max(now, Date.now()), period, data.progress);

  const draw = () => {
    const period = periods.find((x) => x.id === current)!;
    const r = reportOf(period);
    text = reportText(r, {
      name: p.name,
      age: GRADE_LABEL[p.age],
      date: new Date(now).toLocaleDateString(lang() === 'af' ? 'af-ZA' : 'en-ZA', { day: 'numeric', month: 'long', year: 'numeric' }),
      periodName: periodName(period),
      l: lang(),
      topicLabel: data.topicLabel,
      minutes: minutesText,
      coverage: data.coverageFor(store),
    });
    if (farm) text += `\n${ui('reportFarm')}: ${farmLine}\n`;
    if (zoo) text += `\n${ui('reportZoo')}: ${zooLine}\n`;
    if (zoo && zooStarted) text += `${ones(ui('reportZooStats', { days: zoo.day, best: zoo.stats.bestDay, peak: zoo.stats.peakGuests, kinds: new Set(zoo.everKept).size }))}\n${ui('reportZooMore', { animals: zoo.stats.animalsBought, healed: zoo.stats.healed, shows: zoo.stats.shows, goals: zoo.goals.length, missions: zoo.missions.length })}\n`;
    box.value = text;
    tabs.replaceChildren(...periods.map((x) => {
      const b = button(x.id === current ? 'seg on' : 'seg', () => {
        current = x.id;
        draw();
      }, x.id === 'all' ? ui('periodAll') : ui(x.id === 'term' ? 'periodTerm' : 'periodLast'));
      b.dataset.period = x.id;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(x.id === current));
      return b;
    }));
    const card = h('section', { class: 'card rc-card', 'data-period': period.id, 'data-rounds': r.rounds },
      h('h2', {}, ui('reportFor', { name: p.name })),
      h('p', { class: 'rc-period' }, `${periodName(period)} · ${GRADE_LABEL[p.age]}`),
      r.overall ? h('p', { class: 'rc-overall', 'data-percent': r.overall.percent, 'data-code': r.overall.code }, ui('reportOverall', { n: r.overall.percent, code: r.overall.code, name: capsBand(r.overall.code).name[lang()] })) : null,
      r.rounds === 0 && r.rows.every((x) => !x.mark) ? h('p', { class: 'empty' }, ui('reportNothing')) : null,
      h('div', { class: 'rc-rows' }, ...r.rows.map((x) => subjectRow(x, data))),
      farm ? h('p', { class: 'rc-farm', 'data-water': farm.life?.learned ?? 0, 'data-tasks': farm.life?.tasks ?? 0 }, h('strong', {}, `${ui('reportFarm')}: `), farmLine) : null,
      zoo ? h('p', { class: 'rc-zoo', 'data-started': zooStarted ? 1 : 0, 'data-stars': zoo.bestStars || zoo.stars }, h('strong', {}, `${ui('reportZoo')}: `), zooLine) : null,
      zoo && zooStarted ? h('div', { class: 'rc-zoo-stats' },
        zoo.name ? h('p', {}, `${ui('reportZooName')}: ${zoo.name}`) : null,
        h('p', {}, ones(ui('reportZooStats', { days: zoo.day, best: zoo.stats.bestDay, peak: zoo.stats.peakGuests, kinds: new Set(zoo.everKept).size }))),
        h('p', {}, ui('reportZooMore', { animals: zoo.stats.animalsBought, healed: zoo.stats.healed, shows: zoo.stats.shows, goals: zoo.goals.length, missions: zoo.missions.length }))) : null,
      h('small', {}, ui('reportHint')));
    const scale = h('details', { class: 'caps-note rc-scale' }, h('summary', {}, ui('scaleTitle')),
      h('ul', { class: 'rc-scale-list' }, ...CAPS_BANDS.map((b) => h('li', {}, h('span', { class: `rc-code small code-${b.code}` }, String(b.code)), ` ${b.name[lang()]} ${b.from}–${b.to}%`))),
      h('p', {}, ui('reportMethod')));
    body.replaceChildren(card, coverageCard(data.coverageFor(store)), scale);
    // the tasks are drawn once (they keep an open form while the period changes)
    body.append(tasksHost);
  };

  const tasksHost = h('div', { class: 'rc-tasks-host' });
  const drawTasks = () => {
    tasksHost.replaceChildren(tasksSection(p, store, (s) => {
      store = s;
      draw();
    }));
  };

  const copy = button('primary copy-report', async () => {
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
  }, ui('reportCopy'));
  copy.dataset.action = 'copy-report';
  const print = button('plain print-report', () => {
    const opened = [...document.querySelectorAll<HTMLDetailsElement>('.report-screen details')];
    const was = opened.map((d) => d.open);
    opened.forEach((d) => (d.open = true));
    document.body.classList.add('printing-report');
    window.print();
    document.body.classList.remove('printing-report');
    opened.forEach((d, i) => (d.open = was[i]));
  }, ui('reportPrint'));
  print.dataset.action = 'print-report';

  draw();
  drawTasks();
  const el = h('main', { class: 'screen parents progress report-screen', 'data-profile': p.id },
    topBar({ title: ui('reportCard'), back }),
    h('div', { class: 'parents-body' },
      h('section', { class: 'card child-head rc-head' }, avatar(p, 'big'), h('div', { class: 'child-head-text' }, h('h2', {}, p.name), h('p', {}, `${GRADE_LABEL[p.age]} · ${lang().toUpperCase()}`))),
      tabs,
      body,
      h('div', { class: 'summary-actions rc-actions' }, copy, print),
      note,
      box),
  );
  return { el };
}
