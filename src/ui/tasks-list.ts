// The list of offline tasks in the parents' area: for every child, what waits for a mark, what the child has
// open now on each subject island, and everything that has been marked, with a filter by child and by subject.
import { parentIsUnlocked, replace, state, unlockParent, type Screen } from '../app';
import type { Profile } from '../db';
import { lang, ui } from '../i18n';
import { taskById, tasksFor, type OfflineTask } from '../content/offline-tasks';
import { MARK_SUBJECTS, MARK_SUBJECT_NAME, type MarkSubject } from '../marks/subjects';
import { activeTask, loadTaskStore, saveTaskStore, withMark, type TaskStore } from '../marks/tasks';
import { childProfiles } from '../testmode';
import { button, h, pic } from './dom';
import { topBar } from './common';
import { rubricForm } from './offline-tasks';

type Status = 'waiting' | 'open' | 'marked';

interface Row {
  child: Profile;
  task: OfflineTask;
  status: Status;
  /** when it was shown or marked */
  at: number;
}

/** What each child has: tasks waiting for a mark, the task now open on each subject, and the marked ones. */
export function taskRows(children: readonly Profile[], stores: ReadonlyMap<string, TaskStore>): Row[] {
  const rows: Row[] = [];
  for (const child of children) {
    const store = stores.get(child.id);
    if (!store || child.age === '3-5') continue;
    for (const [id, at] of Object.entries(store.shown)) {
      const task = taskById(id);
      if (task && !(id in store.marked)) rows.push({ child, task, status: 'waiting', at });
    }
    for (const subject of MARK_SUBJECTS) {
      const task = activeTask(subject, child.age, store);
      if (task && !(task.id in store.shown)) rows.push({ child, task, status: 'open', at: 0 });
    }
    for (const [id, m] of Object.entries(store.marked)) {
      const task = taskById(id);
      if (task) rows.push({ child, task, status: 'marked', at: m.at });
    }
  }
  return rows;
}

export async function tasksListScreen(): Promise<Screen> {
  if (!parentIsUnlocked()) {
    replace('/parents');
    return { el: h('main', {}) };
  }
  unlockParent();
  const children = childProfiles(state.profiles).filter((p) => p.age !== '3-5');
  const stores = new Map<string, TaskStore>();
  await Promise.all(children.map(async (p) => stores.set(p.id, await loadTaskStore(p.id))));
  const l = lang();
  let childId = '';
  let subject: MarkSubject | '' = '';
  let open: string | null = null;

  const childChips = h('div', { class: 'island-filter task-filter', role: 'group', 'aria-label': ui('tasksFilterChild'), 'data-filter': 'child' });
  const subjectChips = h('div', { class: 'island-filter task-filter', role: 'group', 'aria-label': ui('tasksFilterSubject'), 'data-filter': 'subject' });
  const lists = h('div', { class: 'task-lists' });
  const keyOf = (r: Row) => `${r.child.id}|${r.task.id}`;

  const rowEl = (r: Row): HTMLElement => {
    const store = stores.get(r.child.id)!;
    const el = h('div', { class: 'task-row', 'data-task': r.task.id, 'data-child': r.child.id, 'data-subject': r.task.subject, 'data-status': r.status });
    if (open === keyOf(r)) {
      el.append(h('strong', {}, r.task.title[l]), h('small', {}, r.task.say[l]), rubricForm(r.task, store, async (scores) => {
        const next = withMark(store, r.task, scores, Date.now());
        stores.set(r.child.id, next);
        await saveTaskStore(r.child.id, next);
        open = null;
        draw();
      }, () => {
        open = null;
        draw();
      }));
      return el;
    }
    const marked = store.marked[r.task.id];
    const mark = button(r.status === 'marked' ? 'plain task-mark' : 'primary task-mark', () => {
      open = keyOf(r);
      draw();
    }, ui(r.status === 'marked' ? 'tasksMarkAgain' : 'tasksMark'));
    mark.dataset.action = 'mark-task';
    el.append(
      pic(r.task.pic, 'task-pic'),
      h('div', { class: 'task-text' },
        h('strong', {}, r.task.title[l]),
        h('small', {}, `${r.child.name} · ${MARK_SUBJECT_NAME[r.task.subject][l]}`),
        h('small', {}, r.task.say[l]),
        r.status === 'marked' && marked ? h('small', { class: 'task-score' }, `${ui('tasksMarkedAs', { n: marked.percent })} · ${ui('markByParent')}`) : null,
        r.status === 'waiting' ? h('small', { class: 'task-shown' }, ui('tasksShownByChild')) : null),
      mark);
    return el;
  };

  const section = (title: string, rows: Row[], empty: string, key: string): HTMLElement =>
    h('section', { class: 'card task-group', 'data-group': key, 'data-count': rows.length },
      h('h2', {}, `${title} (${rows.length})`),
      rows.length === 0 ? h('p', { class: 'empty' }, empty) : h('div', { class: 'task-list' }, ...rows.map(rowEl)));

  const chips = (host: HTMLElement, items: Array<[string, string]>, current: string, pick: (id: string) => void) => {
    host.replaceChildren(...items.map(([id, label]) => {
      const b = button(id === current ? 'plain on' : 'plain', () => pick(id), label);
      b.dataset.value = id;
      b.dataset.action = 'task-filter';
      return b;
    }));
  };

  const draw = () => {
    chips(childChips, [['', ui('tasksFilterAll')], ...children.map((p): [string, string] => [p.id, p.name])], childId, (id) => {
      childId = id;
      draw();
    });
    const rows = taskRows(children, stores);
    chips(subjectChips, [['', ui('tasksFilterAll')], ...MARK_SUBJECTS.filter((s) => tasksFor(s, '6-8').length + tasksFor(s, '9-11').length > 0).map((s): [string, string] => [s, MARK_SUBJECT_NAME[s][l]])], subject, (id) => {
      subject = id as MarkSubject | '';
      draw();
    });
    const shown = rows.filter((r) => (!childId || r.child.id === childId) && (!subject || r.task.subject === subject));
    const by = (s: Status) => shown.filter((r) => r.status === s);
    lists.replaceChildren(
      section(ui('tasksWaiting'), by('waiting').sort((a, b) => a.at - b.at), ui('tasksNoneWaiting'), 'waiting'),
      section(ui('tasksOpenNow'), by('open'), ui('tasksNoneOpen'), 'open'),
      section(ui('tasksMarkedList'), by('marked').sort((a, b) => b.at - a.at), ui('tasksNoneMarked'), 'marked'));
  };
  draw();

  const el = h('main', { class: 'screen parents progress tasks-screen' },
    topBar({ title: ui('tasksAllTitle') }),
    h('div', { class: 'parents-body' },
      h('section', { class: 'card' },
        h('small', {}, ui('tasksAllIntro')),
        h('h3', {}, ui('tasksFilterChild')), childChips,
        h('h3', {}, ui('tasksFilterSubject')), subjectChips),
      lists));
  return { el };
}
