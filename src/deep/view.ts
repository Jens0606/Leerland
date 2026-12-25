// Playing a deep course: its map is the usual map of a hundred levels (src/ui/levelmap.ts); the first
// level of a unit opens the lesson (which can be skipped), and every level asks questions of the unit.
import { replace, state, type Screen } from '../app';
import { getValue, setValue } from '../db';
import { contentLangOf, gameOfCourse, loadDeep, loadedUnits, tapPrompt } from '../content/deep';
import type { Ask, Unit } from '../content/deep/kit';
import { hook as testHook } from '../hook';
import { lang, ui, type Lang } from '../i18n';
import { inLang } from '../voice/player';
import type { Challenge, GradeBand, TierBands } from '../levels';
import { setPlayContext, takePlayContext, type PlayContext } from '../games/levelplay';
import { quizScreen, type Question, type QuizSpec, type Rnd } from '../games/quiz';
import { Recent } from '../games/recent';
import { button, h, pic, shuffle } from '../ui/dom';
import { diagramView } from './diagram';
import { lessonView } from './lesson';
import { hardnessOf, itemsOf, opensLesson, pickItem, roundSize, spotOf, unitRanges, type Item, type Spot } from './plan';
import { openUnitVoice } from './voice';

/** (only used for the parents' view: the questions of a level are chosen by src/deep/plan.ts) */
export const DEEP_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 5], '9-11': [1, 5] };

// ----- what the child has done with the lessons (kept per child) -----

type Seen = Record<string, 'seen' | 'skipped'>;
const lessonsKey = (profileId: string) => `deep-lessons:${profileId}`;

export async function lessonStatus(profileId: string): Promise<Seen> {
  return (await getValue<Seen>(lessonsKey(profileId))) ?? {};
}

async function markLesson(profileId: string, unit: string, how: 'seen' | 'skipped'): Promise<void> {
  const all = await lessonStatus(profileId);
  all[unit] = how;
  await setValue(lessonsKey(profileId), all);
}

// ----- the map: which unit a level belongs to -----

/** What the map says about a level of a course: its unit, and whether it opens with the lesson. */
export function levelInfo(courseId: string, age: GradeBand, level: number): { label: string; lesson: boolean } | undefined {
  const units = loadedUnits(courseId, age);
  const spot = spotOf(units.length, level);
  if (!spot) return undefined;
  const u = units[spot.unit];
  return { label: ui('deepUnitOf', { n: spot.unit + 1, m: Math.min(units.length, 100), title: u.title[lang()] }), lesson: opensLesson(spot) };
}

export { unitRanges };

// ----- the questions -----

/** An ask, ready to show: the answers mixed. */
export interface AskView {
  q: string;
  answers: string[];
  correct: number;
  why: string | null;
}

export function askView(ask: Ask, l: Lang, rnd: Rnd): AskView {
  const answers = shuffle([ask.a[l], ...ask.wrong.map((w) => w[l])], rnd);
  return { q: ask.q[l], answers, correct: answers.indexOf(ask.a[l]), why: ask.why?.[l] ?? null };
}

/** What has been asked lately in a unit, over rounds (so that the same level again is not the same questions). */
const lately = new Map<string, Recent<string>>();

const recentOf = (unit: string): Recent<string> => {
  if (!lately.has(unit)) lately.set(unit, new Recent<string>(10));
  return lately.get(unit)!;
};

export function forgetRecent(): void {
  lately.clear();
}

export interface DeepRound {
  unit: Unit;
  /** the language of the text of the course (the language of the app, or the course's own) */
  lang: Lang;
  spot: Spot;
  setting: Challenge;
  age: GradeBand;
  /** opens "read the lesson again" */
  reread: () => void;
}

export function deepSpec(game: string, r: DeepRound): QuizSpec {
  const items = itemsOf(r.unit);
  const target = hardnessOf(r.spot, r.setting, r.age);
  const size = Math.min(roundSize(r.age), items.length);
  const asked = new Set<string>();
  const recent = recentOf(r.unit.id);

  const rereadButton = () => {
    const b = button('pill deep-reread', r.reread, pic('open-book'), h('span', {}, ui('deepReread')));
    b.dataset.action = 'reread';
    return b;
  };
  const note = (right: boolean, why: string | null, answer: string): Node | null =>
    right && !why ? null : h('div', { class: 'deep-why' }, h('strong', {}, right ? ui('deepWhyRight') : ui('deepWhyWrong', { a: answer })), why ? h('p', {}, why) : null);

  function make(item: Item, rnd: Rnd): Question {
    const l = r.lang;
    const clip = (text: string) => inLang(l, text);
    if (item.ask) {
      const v = askView(item.ask, l, rnd);
      const pictured = item.ask.pic;
      return {
        show(host) {
          testHook().deepQ = { id: item.id, hard: item.hard, kind: 'ask' };
          host.append(h('div', { class: 'deep-q', 'data-item': item.id, 'data-hard': item.hard },
            pictured ? pic(pictured, 'deep-q-pic') : null,
            h('p', { class: 'deep-ask' }, v.q),
            rereadButton()));
        },
        say: [clip(v.q)],
        answer: { kind: 'choice', options: v.answers.map((text) => ({ text, read: clip(text) })), correct: v.correct, cls: 'deep-options' },
        note: (right) => note(right, v.why, v.answers[v.correct]),
      };
    }
    // "tap the part called ...", made from a diagram of the lesson
    const page = r.unit.pages[item.tap!.page];
    const part = page.diagram!.parts.find((x) => x.id === item.tap!.part)!;
    const prompt = tapPrompt(l, part.name[l]);
    return {
      show(host) {
        testHook().deepQ = { id: item.id, hard: item.hard, kind: 'tap', part: part.id };
        host.append(h('div', { class: 'deep-q tap', 'data-item': item.id, 'data-hard': item.hard }, h('p', { class: 'deep-ask' }, prompt), rereadButton()));
      },
      say: [clip(prompt)],
      answer: {
        kind: 'custom',
        key: item.id,
        mount(host, ctl) {
          const view = diagramView(page.diagram!, {
            mode: 'pick',
            label: (i) => ui('deepPart', { n: i }),
            onTap: (id) => {
              if (ctl.locked) return;
              view.mark(id, id === part.id ? 'right' : 'wrong');
              if (id === part.id) ctl.right();
              else ctl.wrong();
            },
          });
          host.append(view.el);
          return { reveal: () => view.mark(part.id, 'right', 'shown') };
        },
      },
      note: (right) => note(right, part.info[l], part.name[l]),
    };
  }

  return {
    game,
    bands: DEEP_BANDS,
    length: () => size,
    untimed: true,
    oneTry: true,
    make(_tier, rnd) {
      const item = pickItem(items, target, rnd, new Set([...asked, ...recent.items]), asked);
      asked.add(item.id);
      recent.add(item.id);
      return make(item, rnd);
    },
  };
}

// ----- the way in -----

/** A level of a course: the lesson first (the first level of a unit, unless it was seen or skipped), then the questions. */
export async function openDeep(courseId: string): Promise<Screen> {
  const p = state.profile!;
  await loadDeep();
  const units = loadedUnits(courseId, p.age);
  const cl = contentLangOf(courseId) ?? lang();
  const gid = gameOfCourse(courseId);
  const ctx: PlayContext = takePlayContext(gid) ?? { game: gid, setting: p.challenge, level: 1 };
  const spot = spotOf(units.length, ctx.level);
  if (!spot) {
    replace('/map');
    return { el: h('main', {}) };
  }
  const unit = units[spot.unit];
  void openUnitVoice(unit, cl);
  const status = await lessonStatus(p.id);

  const host = h('div', { class: 'deep-host' });
  let shown: Screen | null = null;
  let overlay: { el: HTMLElement; dispose: () => void } | null = null;
  let gone = false;
  const mount = (s: Screen) => {
    shown?.dispose?.();
    shown = s;
    host.replaceChildren(s.el);
    if (overlay) host.append(overlay.el);
  };
  const setHook = (phase: string) => {
    testHook().deep = { course: courseId, unit: unit.id, level: ctx.level, setting: ctx.setting, k: spot.k, len: spot.len, phase, lessonFirst: opensLesson(spot) };
  };
  const closeOverlay = () => {
    overlay?.dispose();
    overlay?.el.remove();
    overlay = null;
  };
  const reread = () => {
    if (overlay) return;
    overlay = lessonView({ unit, lang: cl, mode: 'overlay', onDone: closeOverlay, onSkip: closeOverlay });
    host.append(overlay.el);
  };
  const quiz = async () => {
    setPlayContext(ctx);
    setHook('quiz');
    // the lesson is let go of before the first question is asked: letting go of it stops the voice, which would cut the question off
    shown?.dispose?.();
    shown = null;
    const s = await quizScreen(deepSpec(gid, { unit, lang: cl, spot, setting: ctx.setting, age: p.age, reread }));
    if (!gone) mount(s);
  };

  if (opensLesson(spot) && !status[unit.id]) {
    setHook('lesson');
    const lesson = lessonView({
      unit,
      lang: cl,
      mode: 'screen',
      onDone: () => {
        void markLesson(p.id, unit.id, 'seen');
        void quiz();
      },
      onSkip: () => {
        void markLesson(p.id, unit.id, 'skipped');
        void quiz();
      },
    });
    mount(lesson);
  } else {
    await quiz();
  }
  return {
    el: host,
    dispose() {
      gone = true;
      closeOverlay();
      shown?.dispose?.();
      testHook().deep = null;
    },
  };
}
