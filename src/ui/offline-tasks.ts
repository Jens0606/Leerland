// Offline tasks on screen: the card a child sees on the island of a subject, and the part of the
// report card where a parent marks a task against its rubric.
import { state } from '../app';
import type { Profile } from '../db';
import { lang, t, ui } from '../i18n';
import { taskById, tasksFor, type OfflineTask } from '../content/offline-tasks';
import { MARK_SUBJECTS, MARK_SUBJECT_NAME, subjectOfIsland, type MarkSubject } from '../marks/subjects';
import { activeTask, loadTaskStore, saveTaskStore, taskPercent, waitingTasks, withMark, withShown, type RubricScore, type TaskStore } from '../marks/tasks';
import { say } from '../voice/player';
import { button, h, pic } from './dom';
import { speaker } from './common';
import '../marks/marks.css';

/** The card on an island: the task of that island's subject, "Show it to your parent". Null when the island has none. */
export async function offlineCard(islandId: string, p: Profile = state.profile!): Promise<HTMLElement | null> {
  // the reading island is for the child's home language: it offers that language's tasks
  const subject = islandId === 'reading' ? (p.lang === 'af' ? 'afrikaans' : 'english') : subjectOfIsland(islandId);
  if (!subject) return null;
  const store = await loadTaskStore(p.id);
  const task = activeTask(subject, p.age, store);
  if (!task) {
    if (tasksFor(subject, p.age).length === 0) return null;
    return h('section', { class: 'offline-card done', 'data-subject': subject, 'data-state': 'alldone' }, pic('check-mark-button'), h('p', {}, t('offlineAllDone')));
  }
  const l = lang();
  const waiting = task.id in store.shown;
  const card = h('section', { class: 'offline-card', 'data-subject': subject, 'data-task': task.id, 'data-state': waiting ? 'waiting' : 'open' });
  const draw = (isWaiting: boolean) => {
    card.dataset.state = isWaiting ? 'waiting' : 'open';
    card.replaceChildren(
      pic(task.pic, 'offline-pic'),
      h('div', { class: 'offline-text' },
        h('small', { class: 'offline-kind' }, t('offlineTask')),
        h('h3', {}, task.title[l]),
        h('p', { class: 'offline-say' }, task.say[l]),
        h('p', { class: 'offline-show' }, h('strong', {}, isWaiting ? t('offlineWaiting') : t('offlineShow')))),
      h('div', { class: 'offline-actions' },
        speaker(() => [task.title[l], task.say[l]]),
        isWaiting ? null : (() => {
          const b = button('primary offline-done', async () => {
            void say(t('offlineShow'));
            await saveTaskStore(p.id, withShown(await loadTaskStore(p.id), task.id, Date.now()));
            draw(true);
          }, t('offlineDone'));
          b.dataset.action = 'offline-done';
          return b;
        })()));
  };
  draw(waiting);
  return card;
}

// ----- the parent's side -----

const SCORE_TEXT: Record<RubricScore, 'rubricNot' | 'rubricAlmost' | 'rubricYes'> = { 0: 'rubricNot', 1: 'rubricAlmost', 2: 'rubricYes' };

export function rubricForm(task: OfflineTask, store: TaskStore, onSave: (scores: Record<string, RubricScore>) => void, onCancel: () => void): HTMLElement {
  const l = lang();
  const scores: Record<string, RubricScore | undefined> = { ...(store.marked[task.id]?.scores ?? {}) };
  const note = h('p', { class: 'note rubric-note', role: 'status' });
  const preview = h('strong', { class: 'rubric-preview' });
  const showPreview = () => {
    const p = taskPercent(task, scores);
    preview.textContent = p === null ? '' : ui('tasksMarkedAs', { n: p });
  };
  const form = h('div', { class: 'rubric', 'data-task': task.id });
  for (const c of task.rubric) {
    const group = h('div', { class: 'rubric-scores', role: 'group', 'aria-label': c.text[l] });
    for (const s of [0, 1, 2] as RubricScore[]) {
      const b = h('button', { class: `rubric-score s${s}${scores[c.id] === s ? ' on' : ''}`, type: 'button', 'aria-pressed': String(scores[c.id] === s), 'data-score': s }, ui(SCORE_TEXT[s]));
      b.addEventListener('click', () => {
        scores[c.id] = s;
        for (const x of group.children) {
          const on = (x as HTMLElement).dataset.score === String(s);
          x.classList.toggle('on', on);
          x.setAttribute('aria-pressed', String(on));
        }
        note.textContent = '';
        showPreview();
      });
      group.append(b);
    }
    form.append(h('div', { class: 'rubric-row', 'data-criterion': c.id }, h('span', { class: 'rubric-text' }, c.text[l]), group));
  }
  const save = button('primary rubric-save', () => {
    if (taskPercent(task, scores) === null) {
      note.textContent = ui('tasksAnswerAll');
      return;
    }
    onSave(scores as Record<string, RubricScore>);
  }, ui('tasksSave'));
  form.append(preview, note, h('div', { class: 'rubric-actions' }, save, button('plain rubric-cancel', onCancel, ui('tasksCancel'))));
  showPreview();
  return form;
}

/** The "Offline tasks" part of the report card: what waits for a mark, and the tasks of every subject. `onChange` is called after a mark is saved. */
export function tasksSection(p: Profile, initial: TaskStore, onChange: (store: TaskStore) => void): HTMLElement {
  let store = initial;
  const l = lang();
  const card = h('section', { class: 'card rc-tasks', 'data-section': 'tasks' });
  let open: string | null = null;

  const taskRow = (task: OfflineTask, inWaiting: boolean): HTMLElement => {
    // (a task that waits for a mark is in both lists: its form opens in the first one only)
    const isWaiting = task.id in store.shown && !(task.id in store.marked);
    const row = h('div', { class: 'task-row', 'data-task': task.id, 'data-done': String(task.id in store.marked), 'data-waiting': String(task.id in store.shown && !(task.id in store.marked)) });
    if (open === task.id && (inWaiting || !isWaiting)) {
      row.append(h('strong', {}, task.title[l]), h('small', {}, task.say[l]), rubricForm(task, store, async (scores) => {
        store = withMark(store, task, scores, Date.now());
        await saveTaskStore(p.id, store);
        open = null;
        onChange(store);
        draw();
      }, () => {
        open = null;
        draw();
      }));
      return row;
    }
    const marked = store.marked[task.id];
    const mark = button(marked ? 'plain task-mark' : 'primary task-mark', () => {
      open = task.id;
      draw();
    }, ui(marked ? 'tasksMarkAgain' : 'tasksMark'));
    mark.dataset.action = 'mark-task';
    row.append(
      pic(task.pic, 'task-pic'),
      h('div', { class: 'task-text' }, h('strong', {}, task.title[l]), h('small', {}, task.say[l]),
        marked ? h('small', { class: 'task-score' }, `${ui('tasksMarkedAs', { n: marked.percent })} · ${ui('markByParent')}`) : null,
        task.id in store.shown && !marked ? h('small', { class: 'task-shown' }, ui('tasksShownByChild')) : null),
      mark);
    return row;
  };

  const draw = () => {
    const waiting = waitingTasks(store, taskById);
    const wait = h('div', { class: 'task-list waiting', 'data-count': waiting.length });
    if (waiting.length === 0) wait.append(h('p', { class: 'empty' }, ui('tasksNoneWaiting')));
    for (const x of waiting) wait.append(taskRow(x, true));
    const subjects = h('div', { class: 'task-subjects' });
    for (const s of MARK_SUBJECTS) {
      const list = tasksFor(s, p.age);
      if (list.length === 0) continue;
      const done = list.filter((x) => x.id in store.marked).length;
      const det = h('details', { class: 'task-subject', 'data-subject': s, open: list.some((x) => x.id === open && !(x.id in store.shown && !(x.id in store.marked))) },
        h('summary', {}, `${MARK_SUBJECT_NAME[s as MarkSubject][l]} · ${done}/${list.length}`),
        h('div', { class: 'task-list' }, ...list.map((x) => taskRow(x, false))));
      subjects.append(det);
    }
    card.replaceChildren(h('h2', {}, ui('tasksTitle')), h('small', {}, ui('tasksIntro')), h('h3', {}, ui('tasksWaiting')), wait, subjects);
  };
  draw();
  return card;
}
