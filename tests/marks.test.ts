import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import { capsBand, capsCode, CAPS_BANDS } from '../src/marks/caps';
import { termOf, termRange, periodsAt, previousTerm } from '../src/marks/terms';
import {
  BEST_ROUNDS, computeMarks, levelWeight, MIN_TOPIC_QUESTIONS, recencyWeight, settingWeight, topicMark, type MarkedTask, type MarkRound, type MarksContext,
} from '../src/marks/model';
import { capsCoverage, unitStates } from '../src/marks/coverage';
import { courseProgress } from '../src/marks/course';
import { isMarkSubject, markSubjectOf, MARK_SUBJECTS, subjectOfIsland } from '../src/marks/subjects';
import { taskRows } from '../src/ui/tasks-list';
import { periodReport } from '../src/marks/report';
import { activeTask, emptyStore, loadTaskStore, markedTasks, saveTaskStore, taskCoverage, taskPercent, waitingTasks, withMark, withShown } from '../src/marks/tasks';
import { TASKS, offlineTaskClips, taskById, tasksFor } from '../src/content/offline-tasks';
import { allPhrases } from '../src/voice/phrases';
import { deleteProfile, listRounds, newProfileId, resetDbForTests, saveProfile, saveRound, type Profile } from '../src/db';
import { reportText } from '../src/marks/text';

const DAY = 86_400_000;
const NOW = new Date(2026, 4, 20, 12).getTime();

const round = (o: Partial<MarkRound> = {}): MarkRound => ({ game: 'plus', lang: 'af', challenge: 'gentle', total: 10, firstTry: 10, duration: 60_000, at: NOW, ...o });
const ctx: MarksContext = { subjectOf: (r) => markSubjectOf(r.game, undefined, r.lang), topicOf: (r) => `game:${r.game}` };

describe('the CAPS scale', () => {
  it('has the seven bands with the right edges', () => {
    expect(CAPS_BANDS.map((b) => [b.code, b.from, b.to])).toEqual([[1, 0, 29], [2, 30, 39], [3, 40, 49], [4, 50, 59], [5, 60, 69], [6, 70, 79], [7, 80, 100]]);
    for (const [pct, code] of [[0, 1], [29, 1], [30, 2], [39, 2], [40, 3], [49, 3], [50, 4], [59, 4], [60, 5], [69, 5], [70, 6], [79, 6], [80, 7], [100, 7]] as const) expect(capsCode(pct), `${pct}%`).toBe(code);
  });
  it('rounds the mark the way it is shown, and keeps to 0..100', () => {
    expect(capsCode(29.4)).toBe(1);
    expect(capsCode(29.5)).toBe(2);
    expect(capsCode(79.6)).toBe(7);
    expect(capsCode(-5)).toBe(1);
    expect(capsCode(140)).toBe(7);
  });
  it('names every band in Afrikaans and English', () => {
    expect(capsBand(7).name).toEqual({ af: 'Uitmuntend', en: 'Outstanding' });
    expect(capsBand(1).name.en).toBe('Not achieved');
    for (const b of CAPS_BANDS) expect(b.say.af.length + b.say.en.length).toBeGreaterThan(20);
  });
});

describe('the school terms', () => {
  it('finds the term of a date, holidays going to the term before', () => {
    expect(termOf(new Date(2026, 0, 14).getTime())).toEqual({ year: 2026, term: 1 });
    expect(termOf(new Date(2026, 0, 13, 23, 59).getTime())).toEqual({ year: 2025, term: 4 });
    expect(termOf(new Date(2026, 3, 7, 23, 59).getTime())).toEqual({ year: 2026, term: 1 });
    expect(termOf(new Date(2026, 3, 8).getTime())).toEqual({ year: 2026, term: 2 });
    expect(termOf(new Date(2026, 6, 20).getTime())).toEqual({ year: 2026, term: 2 });
    expect(termOf(new Date(2026, 6, 21).getTime())).toEqual({ year: 2026, term: 3 });
    expect(termOf(new Date(2026, 9, 13).getTime())).toEqual({ year: 2026, term: 4 });
    expect(termOf(new Date(2026, 11, 31).getTime())).toEqual({ year: 2026, term: 4 });
    expect(termOf(new Date(2027, 0, 5).getTime())).toEqual({ year: 2026, term: 4 });
  });
  it('gives ranges that follow each other without a gap', () => {
    for (const t of [{ year: 2026, term: 1 }, { year: 2026, term: 4 }] as const) {
      const r = termRange(t);
      const next = termRange(t.term === 4 ? { year: t.year + 1, term: 1 } : { year: t.year, term: (t.term + 1) as 2 });
      expect(r.to).toBe(next.from);
      expect(termOf(r.from)).toEqual(t);
      expect(termOf(r.to - 1)).toEqual(t);
    }
    expect(previousTerm({ year: 2026, term: 1 })).toEqual({ year: 2025, term: 4 });
  });
  it('makes this term, last term and all time', () => {
    const [a, b, c] = periodsAt(NOW);
    expect([a.id, b.id, c.id]).toEqual(['term', 'last', 'all']);
    expect(a.term).toEqual({ year: 2026, term: 2 });
    expect(b.term).toEqual({ year: 2026, term: 1 });
    expect(a.from).toBe(b.to);
    expect(NOW >= a.from && NOW < a.to).toBe(true);
    expect(c.to).toBe(Infinity);
  });
});

describe('the marks maths', () => {
  it('is right at the first try over asked, in percent', () => {
    expect(topicMark([round({ total: 10, firstTry: 7 })], NOW).percent).toBe(70);
    expect(topicMark([round({ total: 7, firstTry: 5 }), round({ total: 7, firstTry: 6 })], NOW).percent).toBe(79);
  });
  it('shows no mark before enough questions were asked', () => {
    expect(topicMark([round({ total: MIN_TOPIC_QUESTIONS - 1, firstTry: 7 })], NOW).percent).toBeNull();
    expect(topicMark([round({ total: MIN_TOPIC_QUESTIONS, firstTry: 8 })], NOW).percent).toBe(100);
    expect(topicMark([], NOW).percent).toBeNull();
  });
  it('never counts more right than asked, and skips rounds without questions', () => {
    expect(topicMark([round({ total: 10, firstTry: 14 })], NOW).percent).toBe(100);
    expect(topicMark([round({ total: 0, firstTry: 0 }), round({ total: 10, firstTry: 5 })], NOW).percent).toBe(50);
  });
  it('counts harder settings and levels more', () => {
    expect(settingWeight('hard')).toBeGreaterThan(settingWeight('normal'));
    expect(settingWeight('normal')).toBeGreaterThan(settingWeight('gentle'));
    expect(settingWeight('mystery')).toBe(1);
    expect(levelWeight(100)).toBeGreaterThan(levelWeight(1));
    expect(levelWeight(undefined)).toBe(1);
    // an easy 100 % and a hard 50 %: the mark leans to the hard round
    const easy = round({ challenge: 'gentle', total: 10, firstTry: 10 });
    const hard = round({ challenge: 'hard', total: 10, firstTry: 5 });
    const mixed = topicMark([easy, hard], NOW).percent!;
    expect(mixed).toBeLessThan(75);
    expect(mixed).toBeGreaterThan(50);
  });
  it('counts only the best three of the recent rounds', () => {
    const rs = [100, 90, 80, 10, 0].map((pct, i) => round({ firstTry: pct / 10, at: NOW - i * 60_000 }));
    expect(BEST_ROUNDS).toBe(3);
    expect(topicMark(rs, NOW).percent).toBe(90);
    // an old bad round outside the six most recent does not matter; neither does a very old good one
    const many = [...Array(6)].map((_, i) => round({ firstTry: 6, at: NOW - i * 1000 }));
    expect(topicMark([...many, round({ firstTry: 10, at: NOW - 100 * DAY })], NOW).percent).toBe(60);
  });
  it('lets recent work count more than old work', () => {
    expect(recencyWeight(NOW, NOW)).toBe(1);
    expect(recencyWeight(NOW - 30 * DAY, NOW)).toBeCloseTo(0.5, 5);
    expect(recencyWeight(NOW - 999 * DAY, NOW)).toBe(0.25);
    const recentGood = [round({ firstTry: 10, at: NOW }), round({ firstTry: 4, at: NOW - 60 * DAY })];
    const recentBad = [round({ firstTry: 4, at: NOW }), round({ firstTry: 10, at: NOW - 60 * DAY })];
    expect(topicMark(recentGood, NOW).percent!).toBeGreaterThan(topicMark(recentBad, NOW).percent!);
  });
  it('makes a subject mark from its topics and names the strongest and the weakest', () => {
    const rs = [round({ game: 'plus', firstTry: 9 }), round({ game: 'plus', firstTry: 9, at: NOW - 1000 }), round({ game: 'clock', firstTry: 3 }), round({ game: 'clock', firstTry: 4, at: NOW - 1000 })];
    const [m] = computeMarks(rs, [], ctx, NOW);
    expect(m.subject).toBe('maths');
    expect(m.topics.length).toBe(2);
    expect(m.strongest?.key).toBe('game:plus');
    expect(m.weakest?.key).toBe('game:clock');
    expect(m.percent).toBeGreaterThan(m.weakest!.percent!);
    expect(m.percent).toBeLessThan(m.strongest!.percent!);
    expect(m.code).toBe(capsCode(m.percent!));
    expect(m.rounds).toBe(4);
    expect(m.seconds).toBe(240);
  });
  it('skips games without a subject and keeps the subjects apart', () => {
    const rs = [round({ game: 'plus' }), round({ game: 'nothing-known' }), round({ game: 'spell' }), round({ game: 'deep-body' })];
    const marks = computeMarks(rs, [], ctx, NOW);
    expect(marks.map((m) => m.subject).sort()).toEqual(['biology', 'english', 'maths']);
  });
  it('only counts what falls in the period', () => {
    const rs = [round({ at: NOW - 40 * DAY, firstTry: 2 }), round({ at: NOW - DAY, firstTry: 9 })];
    const win = { from: NOW - 10 * DAY, to: Infinity };
    expect(computeMarks(rs, [], ctx, NOW, win)[0].percent).toBe(90);
    expect(computeMarks(rs, [], ctx, NOW, { from: 0, to: NOW - 20 * DAY })[0].percent).toBe(20);
    expect(computeMarks(rs, [], ctx, NOW, { from: NOW + DAY, to: Infinity })).toEqual([]);
  });
  it('sees a trend against a fortnight before', () => {
    const better = [round({ firstTry: 4, at: NOW - 20 * DAY }), round({ firstTry: 9, at: NOW - DAY })];
    expect(computeMarks(better, [], ctx, NOW)[0].trend).toBe('up');
    const worse = [round({ firstTry: 9, at: NOW - 20 * DAY }), round({ firstTry: 3, at: NOW - 1000 })];
    expect(computeMarks(worse, [], ctx, NOW)[0].trend).toBe('down');
    const same = [round({ firstTry: 7, at: NOW - 20 * DAY }), round({ firstTry: 7, at: NOW - 1000 })];
    expect(computeMarks(same, [], ctx, NOW)[0].trend).toBe('flat');
    expect(computeMarks([round()], [], ctx, NOW)[0].trend).toBeNull();
  });
  it('counts a task marked by the parent in its subject, with its own label', () => {
    const rs = [round({ game: 'plus', firstTry: 10 })];
    const task: MarkedTask = { id: 'maths-1', subject: 'maths', percent: 50, at: NOW };
    const [m] = computeMarks(rs, [task], ctx, NOW);
    expect(m.percent).toBe(75);
    expect(m.tasks).toBe(1);
    expect(m.taskPercent).toBe(50);
    expect(m.topics.find((x) => x.byParent)?.key).toBe('task:maths-1');
    // a subject with only a task has a mark too
    const only = computeMarks([], [task], ctx, NOW)[0];
    expect(only.percent).toBe(50);
    expect(only.rounds).toBe(0);
  });
});

describe('coverage of the curriculum', () => {
  const units = [
    { id: 'u1', caps: [{ grade: 4, term: 1 as const, subject: 'Mathematics', topic: 'Whole numbers' }] },
    { id: 'u2', caps: [{ grade: 4, term: 1 as const, subject: 'Mathematics', topic: 'Fractions' }, { grade: 5, term: 2 as const, subject: 'Mathematics', topic: 'Fractions' }] },
    { id: 'u3', caps: [{ grade: 4, subject: 'Social Sciences', topic: 'Maps' }] },
    { id: 'u4' },
    { id: 'u5', caps: [{ grade: 4, term: 1 as const, subject: 'Mathematics', topic: 'Fractions' }] },
  ];
  const ranges = (course: string, age: string) => (course === 'maths' && age === '9-11' ? [{ id: 'u1', from: 1, to: 25 }, { id: 'u2', from: 26, to: 50 }, { id: 'u5', from: 51, to: 100 }] : []);

  it('finds the units that have a level passed, and those finished', () => {
    const st = unitStates({ 'deep-maths:9-11': { setting: 'gentle', reached: { gentle: 26 } }, 'plus:9-11': { setting: 'gentle', reached: { gentle: 90 } } }, ranges);
    expect(st.get('u1')).toEqual({ covered: true, completed: true });
    expect(st.get('u2')).toEqual({ covered: false, completed: false });
    // levels reached 27 means 26 were passed: one in unit 2
    const st2 = unitStates({ 'deep-maths:9-11': { setting: 'gentle', reached: { gentle: 27 } } }, ranges);
    expect(st2.get('u2')).toEqual({ covered: true, completed: false });
    // the best of the settings counts
    const st3 = unitStates({ 'deep-maths:9-11': { setting: 'hard', reached: { gentle: 1, hard: 51 } } }, ranges);
    expect(st3.get('u2')?.completed).toBe(true);
    expect(st3.get('u5')?.covered).toBe(false);
    expect(unitStates({}, ranges).size).toBe(0);
  });
  it('counts topics covered and to do, by subject, grade and term', () => {
    const st = unitStates({ 'deep-maths:9-11': { setting: 'gentle', reached: { gentle: 26 } } }, ranges);
    const cov = capsCoverage(units, st);
    const maths = cov.find((s) => s.subject === 'Mathematics')!;
    expect(maths.total).toBe(3);
    expect(maths.covered).toBe(1);
    expect(maths.grades.map((g) => [g.grade, g.total, g.covered])).toEqual([[4, 2, 1], [5, 1, 0]]);
    expect(maths.grades[0].terms[0]).toMatchObject({ term: 1 });
    expect(maths.grades[0].terms[0].topics).toEqual([{ topic: 'Whole numbers', covered: true }, { topic: 'Fractions', covered: false }]);
    const social = cov.find((s) => s.subject === 'Social Sciences')!;
    expect(social.grades[0].terms[0].term).toBe(0);
    expect(social.covered).toBe(0);
  });
  it('covers a topic when any unit that carries it is covered', () => {
    const st = new Map([['u5', { covered: true, completed: false }]]);
    const maths = capsCoverage(units, st).find((s) => s.subject === 'Mathematics')!;
    expect(maths.grades[0].terms[0].topics.find((t) => t.topic === 'Fractions')?.covered).toBe(true);
  });
  it('is empty when no unit carries a reference', () => {
    expect(capsCoverage([{ id: 'x' }], new Map())).toEqual([]);
  });
});

describe('the progress through a course', () => {
  it('gives the levels passed in each tier, out of 100, and the units finished', () => {
    const levels = { 'deep-maths:9-11': { setting: 'hard' as const, reached: { gentle: 101, normal: 31, hard: 4 } }, 'deep-maths:6-8': { setting: 'gentle' as const, reached: { gentle: 11 } }, 'plus:9-11': { setting: 'gentle' as const, reached: { gentle: 5 } } };
    const states = new Map([['a', { covered: true, completed: true }], ['b', { covered: true, completed: false }]]);
    const p = courseProgress(levels, (g) => markSubjectOf(g, undefined, 'af'), (s) => (s === 'maths' ? ['a', 'b', 'c'] : []), states, MARK_SUBJECTS);
    expect(p.get('maths')).toEqual({ tiers: { gentle: 100, normal: 30, hard: 3 }, unitsDone: 1, unitsTotal: 3 });
    expect(p.get('english')?.tiers).toEqual({ gentle: 0, normal: 0, hard: 0 });
  });
});

describe('subjects of games', () => {
  it('knows the deep courses, games, home language, and the subject islands by name', () => {
    expect(markSubjectOf('deep-body', 'learn', 'af')).toBe('biology');
    expect(markSubjectOf('deep-earth', 'learn', 'af')).toBe('science');
    expect(markSubjectOf('deep-tech', 'learn', 'af')).toBe('technology');
    expect(markSubjectOf('deep-life', 'learn', 'af')).toBe('lifeskills');
    expect(markSubjectOf('plus', 'numbers', 'en')).toBe('maths');
    expect(markSubjectOf('first', 'letters', 'af')).toBe('afrikaans');
    expect(markSubjectOf('first', 'reading', 'en')).toBe('english');
    expect(markSubjectOf('zulu', 'world', 'en')).toBe('zulu');
    expect(markSubjectOf('maze', 'thinking', 'en')).toBe('thinking');
    expect(markSubjectOf('somenewgame', 'geography', 'en')).toBe('geography');
    expect(markSubjectOf('somenewgame', 'lifeskills', 'en')).toBe('lifeskills');
    expect(markSubjectOf('somenewgame', 'together', 'en')).toBeNull();
    expect(markSubjectOf('somenewgame', undefined, 'en')).toBeNull();
    expect(subjectOfIsland('arts')).toBe('arts');
    expect(subjectOfIsland('numbers')).toBe('maths');
    expect(subjectOfIsland('letters')).toBeNull();
  });
});

describe('the report of a period', () => {
  const rs = [round({ game: 'plus', firstTry: 8, at: NOW - DAY }), round({ game: 'plus', firstTry: 6, at: NOW - 100 * DAY })];
  it('has a row for every subject and an overall mark', () => {
    const [term, last, all] = periodsAt(NOW);
    const r = periodReport(rs, [], ctx, NOW, term, new Map());
    expect(r.rows.map((x) => x.subject)).toEqual([...MARK_SUBJECTS]);
    expect(r.rows.find((x) => x.subject === 'maths')?.mark?.percent).toBe(80);
    expect(r.rows.find((x) => x.subject === 'bible')?.mark).toBeNull();
    expect(r.overall).toEqual({ percent: 80, code: 7 });
    expect(r.rounds).toBe(1);
    expect(periodReport(rs, [], ctx, NOW, last, new Map()).rounds).toBe(1);
    expect(periodReport(rs, [], ctx, NOW, last, new Map()).rows.find((x) => x.subject === 'maths')?.mark?.percent).toBe(60);
    expect(periodReport(rs, [], ctx, NOW, all, new Map()).rounds).toBe(2);
    expect(periodReport([], [], ctx, NOW, term, new Map()).overall).toBeNull();
  });
  it('writes the report as text in both languages', () => {
    const [term] = periodsAt(NOW);
    const r = periodReport(rs, [{ id: 'maths-1', subject: 'maths', percent: 100, at: NOW }], ctx, NOW, term, new Map());
    for (const l of ['af', 'en'] as const) {
      const text = reportText(r, { name: 'Anna', age: '6–8', date: '20 May 2026', periodName: 'x', l, topicLabel: (k) => k, minutes: (s) => `${Math.round(s / 60)} min` });
      expect(text).toContain('Anna');
      expect(text).toContain(l === 'af' ? 'WISKUNDE' : 'MATHEMATICS');
      expect(text).toMatch(/\d+%/);
      expect(text).toContain(l === 'af' ? 'Uitmuntend' : 'Outstanding');
    }
  });
});

describe('offline tasks', () => {
  it('has at least five tasks for each subject and each age band, with a rubric of three to five criteria', () => {
    for (const s of MARK_SUBJECTS) for (const age of ['6-8', '9-11']) expect(tasksFor(s, age).length, `${s} ${age}`).toBeGreaterThanOrEqual(5);
    const ids = new Set<string>();
    for (const x of TASKS) {
      expect(ids.has(x.id), x.id).toBe(false);
      ids.add(x.id);
      expect(isMarkSubject(x.subject), `${x.id} subject`).toBe(true);
      expect(x.ages.length, x.id).toBeGreaterThan(0);
      for (const a of x.ages) expect(['6-8', '9-11']).toContain(a);
      expect(x.grade, x.id).toBeGreaterThanOrEqual(1);
      expect(x.grade, x.id).toBeLessThanOrEqual(6);
      // the band follows the grade: grades 1 to 3 are 6–8, grades 4 to 6 are 9–11
      if (x.caps.length > 0) expect(x.ages.includes('6-8'), `${x.id} band`).toBe(x.grade <= 3);
      expect(x.rubric.length, x.id).toBeGreaterThanOrEqual(3);
      expect(x.rubric.length, x.id).toBeLessThanOrEqual(5);
      expect(new Set(x.rubric.map((c) => c.id)).size).toBe(x.rubric.length);
      for (const text of [x.title, x.say, ...x.rubric.map((c) => c.text)]) {
        expect(text.af.trim().length, x.id).toBeGreaterThan(2);
        expect(text.en.trim().length, x.id).toBeGreaterThan(2);
      }
      expect(x.say.af.length, `${x.id} instruction is short`).toBeLessThanOrEqual(330);
      expect(x.say.en.length, `${x.id} instruction is short`).toBeLessThanOrEqual(330);
      for (const c of x.caps) {
        expect(c.grade, x.id).toBe(x.grade);
        expect(c.subject.length, x.id).toBeGreaterThan(3);
        expect(c.topic.length, x.id).toBeGreaterThan(5);
        if (x.term) expect(c.term, x.id).toBe(x.term);
      }
    }
  });
  it('has the tasks of the coverage audits as well as the first 84', () => {
    expect(TASKS.length).toBeGreaterThanOrEqual(240);
    expect(TASKS.filter((x) => x.caps.length === 0).length).toBe(84);
    for (const s of ['afrikaans', 'english', 'maths', 'science', 'biology', 'technology', 'geography', 'history', 'social', 'lifeskills', 'arts'] as const) {
      expect(TASKS.filter((x) => x.subject === s && x.caps.length > 0).length, s).toBeGreaterThanOrEqual(5);
    }
  });
  it('has no two tasks with the same title in a subject', () => {
    const titles = new Set<string>();
    for (const x of TASKS) {
      expect(titles.has(x.title.en + '|' + x.subject), x.id).toBe(false);
      titles.add(x.title.en + '|' + x.subject);
    }
  });
  it('gives a child every task of a subject once, the grades taking turns, before any repeats', () => {
    for (const age of ['6-8', '9-11']) {
      let store = emptyStore();
      const seen: string[] = [];
      for (let i = 0; i < 200; i++) {
        const next = activeTask('afrikaans', age, store);
        if (!next) break;
        seen.push(next.id);
        store = withMark(withShown(store, next.id, i), next, Object.fromEntries(next.rubric.map((c) => [c.id, 2 as const])), i + 1);
      }
      expect(seen.length, age).toBe(tasksFor('afrikaans', age).length);
      expect(new Set(seen).size, age).toBe(seen.length);
      // the grades of the band take turns: the first tasks are not all from one grade
      const grades = seen.slice(0, 4).map((id) => taskById(id)!.grade);
      expect(new Set(grades).size, `${age} ${grades}`).toBeGreaterThan(1);
      expect(activeTask('afrikaans', age, store)).toBeUndefined();
    }
  });
  it('counts the CAPS topics of a marked task as covered', () => {
    const t = TASKS.find((x) => x.caps.length > 0)!;
    const none = taskCoverage(emptyStore());
    expect(none.units.length).toBeGreaterThan(150);
    expect(none.states.get(`task:${t.id}`)?.covered).toBe(false);
    const done = withMark(emptyStore(), t, Object.fromEntries(t.rubric.map((c) => [c.id, 2 as const])), 1);
    expect(taskCoverage(done).states.get(`task:${t.id}`)?.covered).toBe(true);
    const low = withMark(emptyStore(), t, Object.fromEntries(t.rubric.map((c) => [c.id, 0 as const])), 1);
    expect(taskCoverage(low).states.get(`task:${t.id}`)?.covered).toBe(false);
    const cov = capsCoverage(taskCoverage(done).units, taskCoverage(done).states);
    expect(cov.reduce((n, s) => n + s.covered, 0)).toBe(1);
  });
  it('lists open, waiting and marked tasks of each child for the parents, and filters are possible by child and subject', () => {
    const kid = (id: string, age: Profile['age']) => ({ id, name: id, age } as Profile);
    const a = kid('a', '2-3');
    const b = kid('b', '4-5');
    const task = tasksFor('maths', '2-3')[0];
    let sa = withShown(emptyStore(), task.id, 5);
    const marked = tasksFor('science', '2-3')[0];
    sa = withMark(sa, marked, Object.fromEntries(marked.rubric.map((c) => [c.id, 1 as const])), 9);
    const rows = taskRows([a, b, kid('c', '1')], new Map([['a', sa], ['b', emptyStore()], ['c', emptyStore()]]));
    expect(rows.filter((r) => r.status === 'waiting').map((r) => `${r.child.id}:${r.task.id}`)).toEqual([`a:${task.id}`]);
    expect(rows.filter((r) => r.status === 'marked').map((r) => `${r.child.id}:${r.task.id}`)).toEqual([`a:${marked.id}`]);
    // one open task for each subject that has tasks for the band
    expect(rows.filter((r) => r.status === 'open' && r.child.id === 'b').length).toBe(MARK_SUBJECTS.filter((s) => tasksFor(s, '4-5').length > 0).length);
    // Grade 1 meets only the tasks made for Grade 1
    expect(rows.filter((r) => r.child.id === 'c').every((r) => r.task.grade <= 1)).toBe(true);
    expect(rows.filter((r) => r.child.id === 'a' && r.task.subject === 'maths').map((r) => r.status)).toEqual(['waiting']);
  });
  it('uses pictures of the set', () => {
    const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
    for (const x of TASKS) expect(icons[x.pic], `${x.id}: ${x.pic}`).toBeTruthy();
  });
  it('is spoken by the recorded voice: every title and instruction is a clip', () => {
    const phrases = allPhrases();
    for (const lang of ['af', 'en'] as const) {
      const keys = new Set(phrases[lang].map((p) => p.key));
      for (const clip of offlineTaskClips(lang)) expect(keys.has(clip), clip).toBe(true);
    }
  });
  it('turns the parent’s ticks into a mark', () => {
    const t = taskById('afrikaans-1')!;
    expect(t.rubric.length).toBe(4);
    expect(taskPercent(t, { c1: 2, c2: 2, c3: 2, c4: 2 })).toBe(100);
    expect(taskPercent(t, { c1: 0, c2: 0, c3: 0, c4: 0 })).toBe(0);
    expect(taskPercent(t, { c1: 2, c2: 1, c3: 0, c4: 1 })).toBe(50);
    expect(taskPercent(t, { c1: 2, c2: 2, c3: 2 })).toBeNull();
  });
  it('makes a task done only when the parent has marked it', () => {
    let store = emptyStore();
    const first = activeTask('maths', '2-3', store)!;
    expect(first.id).toBe(tasksFor('maths', '2-3')[0].id);
    store = withShown(store, first.id, 1000);
    expect(activeTask('maths', '2-3', store)?.id).toBe(first.id);
    expect(waitingTasks(store, taskById).map((x) => x.id)).toEqual([first.id]);
    // an unfinished rubric changes nothing
    expect(withMark(store, first, { c1: 2 }, 2000)).toBe(store);
    store = withMark(store, first, Object.fromEntries(first.rubric.map((c) => [c.id, 2 as const])), 2000);
    expect(store.marked[first.id].percent).toBe(100);
    expect(waitingTasks(store, taskById)).toEqual([]);
    expect(activeTask('maths', '2-3', store)?.id).not.toBe(first.id);
    expect(markedTasks(store)).toEqual([{ id: first.id, subject: 'maths', percent: 100, at: 2000 }]);
    // Grade 1 meets only the tasks made for Grade 1
    expect(tasksFor('maths', '1').every((x) => x.grade <= 1)).toBe(true);
  });
});

describe('storing marks', () => {
  beforeEach(() => {
    globalThis.indexedDB = new IDBFactory();
    resetDbForTests();
  });
  const child = (): Profile => ({ id: newProfileId(), name: 'Anna', animal: 'lion', colour: '#ffd166', lang: 'af', age: '2-3', challenge: 'normal', stars: 0, spent: 0, createdAt: 1 });

  it('keeps the level of a round, and old rounds without it still load', async () => {
    const p = child();
    await saveProfile(p);
    const rec = { age: '2-3' as const, challenge: 'normal' as const, lang: 'af' as const, tier: 1, total: 7, firstTry: 5, duration: 1000 };
    await saveRound({ profileId: p.id, game: 'deep-maths', item: '2-3', stars: 2, level: 12, record: rec });
    await saveRound({ profileId: p.id, game: 'plus', item: '2-3', stars: 2, record: rec });
    const rounds = await listRounds(p.id);
    expect(rounds.find((r) => r.game === 'deep-maths')?.level).toBe(12);
    expect(rounds.find((r) => r.game === 'plus')?.level).toBeUndefined();
    expect('level' in rounds.find((r) => r.game === 'plus')!).toBe(false);
  });
  it('stores the task marks of a child and removes them with the child', async () => {
    const p = child();
    await saveProfile(p);
    expect(await loadTaskStore(p.id)).toEqual({ shown: {}, marked: {} });
    const t = taskById('maths-1')!;
    const store = withMark(withShown(emptyStore(), t.id, 5), t, Object.fromEntries(t.rubric.map((c) => [c.id, 1 as const])), 9);
    await saveTaskStore(p.id, store);
    expect((await loadTaskStore(p.id)).marked['maths-1'].percent).toBe(50);
    await deleteProfile(p.id);
    expect(await loadTaskStore(p.id)).toEqual({ shown: {}, marked: {} });
  });
});
